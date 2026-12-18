#!/usr/bin/env python3
"""Kubernetes & CNI (Cilium/Calico) network connectivity evidence analyzer (stdlib only).

Correlates synthetic Kubernetes Services, EndpointSlices, Pods, Linux node
conntrack/sysctl/ip-route telemetry, CoreDNS ndots amplification metrics, and
Hubble policy drop verdicts to pinpoint blackholes and asymmetric drops.
"""

from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from dataclasses import asdict, dataclass
import ipaddress
import json
import logging
from pathlib import Path
import re
import sys
from typing import Any

LOGGER = logging.getLogger("k8s_connectivity_evidence")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}

CNI_OVERHEAD_BYTES = {
    "native": 0,
    "ipip": 20,
    "vxlan": 50,
    "geneve": 58,
}
WIREGUARD_OVERHEAD_BYTES = 60


class K8sEvidenceInputError(ValueError):
    """Raised when cluster_evidence.json fails schema or structural validation."""


@dataclass(frozen=True)
class K8sFinding:
    """Single Kubernetes/CNI/Linux node connectivity finding."""

    severity: str
    category: str
    scope: str
    resource: str
    metric: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class K8sConnectivityReport:
    """Aggregated Kubernetes network connectivity diagnostics report."""

    cluster_name: str
    cni: str
    status: str
    nodes_evaluated: int
    services_evaluated: int
    endpointslices_evaluated: int
    hubble_flows_evaluated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    findings: list[K8sFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging so stdout stays clean JSON/Markdown."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def load_cluster_evidence(path: Path) -> dict[str, Any]:
    """Load and validate cluster_evidence.json."""
    try:
        raw = path.read_text(encoding="utf-8")
        data = json.loads(raw)
    except OSError as exc:
        raise K8sEvidenceInputError(f"Unable to read evidence file '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise K8sEvidenceInputError(f"Malformed JSON in '{path}': {exc}") from exc

    if not isinstance(data, dict):
        raise K8sEvidenceInputError("Evidence root must be a JSON object.")
    for req in ("nodes", "services", "endpointslices"):
        if req not in data or not isinstance(data[req], list):
            raise K8sEvidenceInputError(f"Evidence JSON missing list key '{req}'.")
    if not data["nodes"]:
        raise K8sEvidenceInputError("Evidence JSON 'nodes' list must be non-empty.")

    seen_nodes: set[str] = set()
    for idx, node in enumerate(data["nodes"]):
        if not isinstance(node, dict) or not str(node.get("name", "")).strip():
            raise K8sEvidenceInputError(f"Node entry at index {idx} missing non-empty 'name'.")
        name = str(node["name"]).strip()
        if name in seen_nodes:
            raise K8sEvidenceInputError(f"Duplicate node name '{name}'.")
        seen_nodes.add(name)
        if node.get("pod_cidr"):
            try:
                ipaddress.ip_network(str(node["pod_cidr"]), strict=False)
            except ValueError as exc:
                raise K8sEvidenceInputError(f"Node '{name}' invalid pod_cidr '{node['pod_cidr']}': {exc}") from exc
    return data


def _evaluate_nodes(data: dict[str, Any]) -> list[K8sFinding]:
    """Evaluate Linux conntrack, rp_filter, CNI MTU overhead, and ip_route tables."""
    findings: list[K8sFinding] = []
    nodes = data["nodes"]
    all_pod_cidrs = {
        str(n["name"]): str(n["pod_cidr"])
        for n in nodes
        if n.get("pod_cidr") and n.get("ready", True)
    }

    nic_mtus: dict[str, int] = {}
    cni_mtus: dict[str, int] = {}

    for node in nodes:
        name = str(node["name"])
        cni = str(node.get("cni", (data.get("metadata") or {}).get("cni", "cilium"))).lower()
        encap = str(node.get("encap_mode", "vxlan")).lower()
        wg = bool(node.get("wireguard_enabled", False))

        # 1. nf_conntrack saturation
        ct = node.get("conntrack") or {}
        if isinstance(ct, dict) and ct.get("max"):
            ct_count = int(ct.get("count", 0))
            ct_max = int(ct["max"])
            ins_fail = int(ct.get("insert_failed_delta", 0))
            drop_delta = int(ct.get("drop_delta", 0))
            pct = round((ct_count / ct_max) * 100.0, 2) if ct_max > 0 else 0.0

            if pct >= 95.0 or ins_fail > 0 or drop_delta > 0:
                findings.append(
                    K8sFinding(
                        severity="CRITICAL",
                        category="CONNTRACK_EXHAUSTION_CRITICAL",
                        scope=f"node/{name}",
                        resource="nf_conntrack",
                        metric="conntrack_saturation_pct",
                        observed={"pct": pct, "count": ct_count, "max": ct_max, "insert_failed_delta": ins_fail, "drop_delta": drop_delta},
                        expected="< 85% and 0 drops",
                        message=f"Node {name} nf_conntrack saturated at {pct}% ({ct_count}/{ct_max}, insert_failed=+{ins_fail}, drops=+{drop_delta}).",
                        remediation="Raise net.netfilter.nf_conntrack_max, shorten TIME_WAIT/UDP timeouts, or migrate kube-proxy NAT to Cilium eBPF host-routing.",
                    )
                )
            elif pct >= 85.0:
                findings.append(
                    K8sFinding(
                        severity="WARN",
                        category="CONNTRACK_SATURATION_WARN",
                        scope=f"node/{name}",
                        resource="nf_conntrack",
                        metric="conntrack_saturation_pct",
                        observed={"pct": pct, "count": ct_count, "max": ct_max},
                        expected="< 85%",
                        message=f"Node {name} nf_conntrack reached {pct}% ({ct_count}/{ct_max}).",
                        remediation="Increase nf_conntrack_max before ephemeral port spikes trigger packet drops.",
                    )
                )

        # 2. rp_filter=1 asymmetric routing drops
        sysctl = node.get("sysctl") or {}
        if isinstance(sysctl, dict) and sysctl:
            rpf_values = {
                k: int(sysctl[k])
                for k in ("rp_filter_all", "rp_filter_default", "rp_filter_cni")
                if k in sysctl and sysctl[k] is not None
            }
            strict_keys = [k for k, v in rpf_values.items() if v == 1]
            asym_expected = bool(sysctl.get("asymmetric_routing_expected", encap == "native"))
            rpf_drops = int(sysctl.get("martian_or_rpf_drops_delta", 0))
            if strict_keys and (asym_expected or rpf_drops > 0):
                sev = "CRITICAL" if rpf_drops > 0 or asym_expected else "WARN"
                findings.append(
                    K8sFinding(
                        severity=sev,
                        category="RP_FILTER_ASYMMETRIC_DROP",
                        scope=f"node/{name}",
                        resource="linux_sysctl",
                        metric="rp_filter",
                        observed={"strict_keys": strict_keys, "rpf_drops_delta": rpf_drops},
                        expected="rp_filter=2 (loose) or 0 on CNI/BGP interfaces",
                        message=f"Node {name} enforces strict rp_filter=1 ({strict_keys}) with asymmetric routing ({cni}/{encap}, drops=+{rpf_drops}).",
                        remediation="Set net.ipv4.conf.*.rp_filter=2 (loose) or 0 for Cilium/Calico BGP/DSR interfaces.",
                    )
                )

        # 3. CNI overlay MTU check
        if node.get("nic_mtu") and node.get("cni_mtu"):
            nic_mtu = int(node["nic_mtu"])
            cni_mtu = int(node["cni_mtu"])
            nic_mtus[name] = nic_mtu
            cni_mtus[name] = cni_mtu
            overhead = CNI_OVERHEAD_BYTES.get(encap, 50) + (WIREGUARD_OVERHEAD_BYTES if wg else 0)
            max_safe_cni_mtu = nic_mtu - overhead
            if cni_mtu > max_safe_cni_mtu:
                findings.append(
                    K8sFinding(
                        severity="CRITICAL",
                        category="CNI_OVERLAY_MTU_VIOLATION",
                        scope=f"node/{name}",
                        resource=f"{cni}/{encap}",
                        metric="cni_mtu",
                        observed={"cni_mtu": cni_mtu, "nic_mtu": nic_mtu, "overhead": overhead},
                        expected=f"<= {max_safe_cni_mtu}",
                        message=f"Node {name} CNI MTU {cni_mtu} exceeds safe ceiling {max_safe_cni_mtu} (NIC {nic_mtu} - {overhead}B {encap}{'+wg' if wg else ''}); causes PMTUD blackholes.",
                        remediation=f"Lower CNI MTU to <= {max_safe_cni_mtu} or raise underlay NIC/switch MTU to >= {cni_mtu + overhead}.",
                    )
                )

        # 4. Linux ip route analysis
        routes = node.get("ip_routes") or []
        if isinstance(routes, list) and routes:
            route_text = "\n".join(str(r) for r in routes)
            for line in routes:
                line_s = str(line).strip()
                if re.match(r"^(blackhole|unreachable|prohibit)\s+", line_s, re.IGNORECASE):
                    findings.append(
                        K8sFinding(
                            severity="CRITICAL",
                            category="NODE_ROUTE_BLACKHOLE",
                            scope=f"node/{name}",
                            resource="ip_route",
                            metric="route_entry",
                            observed=line_s,
                            expected="valid next-hop/device route",
                            message=f"Node {name} routing table contains drop route '{line_s}'.",
                            remediation="Inspect CNI/BGP route reconciliation and remove stale blackhole route.",
                        )
                    )
            if node.get("verify_peer_pod_routes", False):
                for peer_name, peer_cidr in sorted(all_pod_cidrs.items()):
                    if peer_name == name:
                        continue
                    if peer_cidr not in route_text:
                        findings.append(
                            K8sFinding(
                                severity="CRITICAL",
                                category="POD_CIDR_ROUTE_MISSING",
                                scope=f"node/{name}",
                                resource=f"peer/{peer_name}",
                                metric="pod_cidr_route",
                                observed="missing",
                                expected=peer_cidr,
                                message=f"Node {name} Linux FIB lacks route to peer {peer_name} pod CIDR {peer_cidr}.",
                                remediation="Verify CNI agent (cilium-agent / calico-node) BGP or overlay tunnel health.",
                            )
                        )

    if len(set(cni_mtus.values())) > 1 or len(set(nic_mtus.values())) > 1:
        findings.append(
            K8sFinding(
                severity="WARN",
                category="CNI_CLUSTER_MTU_SKEW",
                scope="cluster",
                resource="node_mtus",
                metric="nic_mtu/cni_mtu",
                observed={"nic_mtus": nic_mtus, "cni_mtus": cni_mtus},
                expected="uniform NIC and CNI MTU across cluster nodes",
                message="Cluster nodes exhibit heterogeneous NIC or CNI MTUs, risking asymmetric fragmentation.",
                remediation="Standardize underlay NIC MTU and CNI MTU ConfigMap across all worker nodes.",
            )
        )
    return findings


def _evaluate_services_and_endpointslices(data: dict[str, Any]) -> list[K8sFinding]:
    """Check empty/NotReady EndpointSlices and externalTrafficPolicy: Local blackholes."""
    findings: list[K8sFinding] = []
    services = data["services"]
    slices = data["endpointslices"]
    pods = data.get("pods") or []
    ready_nodes = {str(n["name"]) for n in data["nodes"] if n.get("ready", True) and n.get("schedulable", True)}

    slices_by_svc: dict[tuple[str, str], list[dict[str, Any]]] = defaultdict(list)
    for es in slices:
        ns = str(es.get("namespace", "default"))
        svc = str(es.get("service_name", ""))
        slices_by_svc[(ns, svc)].append(es)

    pods_by_ns: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for pod in pods:
        pods_by_ns[str(pod.get("namespace", "default"))].append(pod)

    for svc in services:
        ns = str(svc.get("namespace", "default"))
        name = str(svc["name"])
        svc_type = str(svc.get("type", "ClusterIP"))
        etp = str(svc.get("external_traffic_policy", "Cluster"))
        selector = svc.get("selector") or {}
        matching_slices = slices_by_svc.get((ns, name), [])

        # Match pods by selector for root-cause detail
        matched_pods = [
            p for p in pods_by_ns.get(ns, [])
            if selector and all((p.get("labels") or {}).get(k) == v for k, v in selector.items())
        ]
        pod_reasons = [
            f"{p.get('name')}:{p.get('phase', 'Unknown')}/{p.get('reason', 'not_ready')}"
            for p in matched_pods
            if not p.get("ready", False)
        ]

        endpoints: list[dict[str, Any]] = []
        for es in matching_slices:
            endpoints.extend(es.get("endpoints") or [])

        total_ep = len(endpoints)
        ready_ep = [ep for ep in endpoints if ep.get("ready", False) and not ep.get("terminating", False)]

        if selector and total_ep == 0:
            findings.append(
                K8sFinding(
                    severity="CRITICAL",
                    category="ENDPOINTSLICE_EMPTY",
                    scope=f"{ns}/{name}",
                    resource=f"Service/{svc_type}",
                    metric="ready_endpoints",
                    observed={"total": 0, "unhealthy_pods": pod_reasons},
                    expected=">= 1 ready endpoint",
                    message=f"Service {ns}/{name} has 0 endpoints in EndpointSlice (unhealthy pods: {pod_reasons or 'none matched selector'}).",
                    remediation="Verify deployment replicas, label selector match, and pod startup/readinessProbe logs.",
                )
            )
            continue

        if total_ep > 0 and len(ready_ep) == 0:
            findings.append(
                K8sFinding(
                    severity="CRITICAL",
                    category="ENDPOINTSLICE_ALL_NOT_READY",
                    scope=f"{ns}/{name}",
                    resource=f"Service/{svc_type}",
                    metric="ready_endpoints",
                    observed={"ready": 0, "total": total_ep, "unhealthy_pods": pod_reasons},
                    expected=f"{total_ep} ready",
                    message=f"Service {ns}/{name} has {total_ep} endpoints but 0 Ready (all failing readiness/terminating).",
                    remediation="Inspect readinessProbe failure reasons and pod logs before traffic drops.",
                )
            )
        elif 0 < len(ready_ep) < total_ep:
            findings.append(
                K8sFinding(
                    severity="WARN",
                    category="ENDPOINTSLICE_PARTIAL_NOT_READY",
                    scope=f"{ns}/{name}",
                    resource=f"Service/{svc_type}",
                    metric="ready_endpoints",
                    observed={"ready": len(ready_ep), "total": total_ep, "unhealthy_pods": pod_reasons},
                    expected=f"{total_ep} ready",
                    message=f"Service {ns}/{name} has partial backend degradation ({len(ready_ep)}/{total_ep} Ready).",
                    remediation="Inspect failing pod readinessProbe or rollout surge state.",
                )
            )

        # externalTrafficPolicy: Local zero-pod blackhole detection
        if svc_type in {"LoadBalancer", "NodePort"} and etp == "Local":
            target_nodes = sorted(set(svc.get("lb_target_nodes") or ready_nodes))
            nodes_with_ready_pods = {str(ep["node"]) for ep in ready_ep if ep.get("node")}
            blackhole_nodes = [n for n in target_nodes if n not in nodes_with_ready_pods]
            if blackhole_nodes:
                findings.append(
                    K8sFinding(
                        severity="CRITICAL",
                        category="ETP_LOCAL_ZERO_POD_BLACKHOLE",
                        scope=f"{ns}/{name}",
                        resource=f"Service/{svc_type}(ETP=Local)",
                        metric="lb_nodes_without_local_pod",
                        observed={"blackhole_nodes": blackhole_nodes, "nodes_with_ready_pods": sorted(nodes_with_ready_pods)},
                        expected="all LB/NodePort target nodes host >= 1 Ready pod or healthCheckNodePort drains empty nodes",
                        message=f"Service {ns}/{name} uses externalTrafficPolicy=Local, blackholing ingress traffic arriving on {blackhole_nodes} (0 local Ready pods).",
                        remediation="Deploy DaemonSet/PodAntiAffinity, restrict LB target nodePool via MetalLB/Cilium BGP advertisement, or use externalTrafficPolicy=Cluster.",
                    )
                )
    return findings


def _evaluate_coredns_ndots(data: dict[str, Any]) -> list[K8sFinding]:
    """Detect CoreDNS ndots:5 search-list amplification and upstream timeout spikes."""
    findings: list[K8sFinding] = []
    coredns = data.get("coredns") or {}
    pods = data.get("pods") or []
    nxdomain_ratio = float(coredns.get("nxdomain_ratio", 0.0))
    servfail_delta = int(coredns.get("servfail_delta", 0))
    upstream_timeout_delta = int(coredns.get("upstream_timeout_delta", 0))

    amplified_pods: list[str] = []
    for pod in pods:
        ns = str(pod.get("namespace", "default"))
        name = str(pod["name"])
        dns_cfg = pod.get("dns_config") or {}
        ndots = int(dns_cfg.get("ndots", 5))
        searches = dns_cfg.get("searches") or ["svc.cluster.local", "cluster.local", "corp.internal"]
        ext_qps = float(pod.get("external_fqdn_qps", 0.0))
        if ndots >= 5 and len(searches) >= 3 and (ext_qps >= 50.0 or nxdomain_ratio >= 0.40):
            amplified_pods.append(f"{ns}/{name}(ndots={ndots},qps={ext_qps})")

    if amplified_pods or (nxdomain_ratio >= 0.45 and (servfail_delta > 0 or upstream_timeout_delta > 0)):
        is_crit = servfail_delta > 0 or upstream_timeout_delta > 0 or nxdomain_ratio >= 0.65
        findings.append(
            K8sFinding(
                severity="CRITICAL" if is_crit else "WARN",
                category="COREDNS_NDOTS_AMPLIFICATION",
                scope="kube-system/coredns",
                resource="CoreDNS",
                metric="nxdomain_ratio/ndots",
                observed={
                    "nxdomain_ratio": nxdomain_ratio,
                    "servfail_delta": servfail_delta,
                    "upstream_timeout_delta": upstream_timeout_delta,
                    "amplified_pods": amplified_pods,
                },
                expected="ndots<=2 for external workloads, nxdomain_ratio < 0.40, 0 SERVFAIL",
                message=(
                    f"CoreDNS ndots search-path amplification detected (NXDOMAIN ratio={nxdomain_ratio:.2f}, "
                    f"SERVFAIL=+{servfail_delta}, timeouts=+{upstream_timeout_delta}, pods={amplified_pods})."
                ),
                remediation="Set pod spec dnsConfig.options ndots='2' (or trailing dots on external FQDNs) and tune CoreDNS autopath/cache.",
            )
        )
    return findings


def _evaluate_hubble_flows(data: dict[str, Any]) -> list[K8sFinding]:
    """Classify Cilium Hubble / CNI policy drop verdicts."""
    findings: list[K8sFinding] = []
    flows = data.get("hubble_flows") or []
    critical_namespaces = {"kube-system", "ingress", "payments", "prod-checkout"}
    critical_reasons = {"CT_NO_MAP_FOUND", "AUTH_REQUIRED", "UNSUPPORTED_L3_PROTOCOL"}

    grouped: dict[tuple[str, str, int, str], int] = defaultdict(int)
    for flow in flows:
        if str(flow.get("verdict", "")).upper() != "DROPPED":
            continue
        ns = str(flow.get("namespace", "default"))
        dst_wl = str(flow.get("dst_workload", flow.get("dst_pod", "unknown")))
        port = int(flow.get("dst_port", 0))
        reason = str(flow.get("drop_reason", "POLICY_DENIED"))
        grouped[(ns, dst_wl, port, reason)] += int(flow.get("count", 1))

    for (ns, dst_wl, port, reason), count in sorted(grouped.items()):
        is_crit = count >= 100 or ns in critical_namespaces or reason in critical_reasons
        findings.append(
            K8sFinding(
                severity="CRITICAL" if is_crit else "WARN",
                category="HUBBLE_POLICY_DROP",
                scope=f"{ns}/{dst_wl}",
                resource=f"CiliumNetworkPolicy(port={port})",
                metric="dropped_packets",
                observed={"count": count, "drop_reason": reason, "dst_port": port},
                expected="0 unintended DROPPED verdicts",
                message=f"Hubble recorded {count} DROPPED flows to {ns}/{dst_wl}:{port} (reason={reason}).",
                remediation="Inspect 'hubble observe --verdict DROPPED' and whitelist legitimate L3/L4/L7 identity in CiliumNetworkPolicy.",
            )
        )
    return findings


def analyze_k8s_evidence(data: dict[str, Any]) -> K8sConnectivityReport:
    """Run all Kubernetes, CNI, Linux conntrack/route, CoreDNS, and Hubble checks."""
    findings: list[K8sFinding] = []
    findings.extend(_evaluate_nodes(data))
    findings.extend(_evaluate_services_and_endpointslices(data))
    findings.extend(_evaluate_coredns_ndots(data))
    findings.extend(_evaluate_hubble_flows(data))

    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.scope, f.category))
    sev_counts = Counter(f.severity for f in findings)
    cat_counts = Counter(f.category for f in findings)

    if sev_counts.get("CRITICAL", 0) > 0:
        status = "CRITICAL"
    elif sev_counts.get("WARN", 0) > 0:
        status = "WARN"
    elif sev_counts.get("INFO", 0) > 0:
        status = "INFO_ONLY"
    else:
        status = "HEALTHY"

    meta = data.get("metadata") or {}
    return K8sConnectivityReport(
        cluster_name=str(meta.get("cluster_name", "k8s-prod-cluster")),
        cni=str(meta.get("cni", "cilium")),
        status=status,
        nodes_evaluated=len(data["nodes"]),
        services_evaluated=len(data["services"]),
        endpointslices_evaluated=len(data["endpointslices"]),
        hubble_flows_evaluated=len(data.get("hubble_flows") or []),
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        findings=findings,
    )


def render_json(report: K8sConnectivityReport) -> str:
    """Serialize report to deterministic JSON."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: K8sConnectivityReport) -> str:
    """Render concise Markdown K8s connectivity root-cause report."""
    lines = [
        f"# Kubernetes Network Connectivity Evidence Report (`{report.cluster_name}`)",
        "",
        f"- **Status:** `{report.status}` | **Primary CNI:** `{report.cni}`",
        (
            f"- **Inventory:** {report.nodes_evaluated} nodes | {report.services_evaluated} services | "
            f"{report.endpointslices_evaluated} EndpointSlices | {report.hubble_flows_evaluated} Hubble flow aggregates"
        ),
        (
            f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, "
            f"WARN={report.counts_by_severity.get('WARN', 0)}, "
            f"INFO={report.counts_by_severity.get('INFO', 0)}"
        ),
        "",
    ]
    if not report.findings:
        lines.append("All evaluated nodes, Services, EndpointSlices, CoreDNS metrics, and CNI policies are healthy.")
        return "\n".join(lines)

    lines.extend([
        "## Root-Cause Findings",
        "",
        "| Severity | Scope | Resource | Category | Expected | Observed | Message |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for item in report.findings:
        obs = json.dumps(item.observed) if isinstance(item.observed, (dict, list)) else str(item.observed)
        exp = json.dumps(item.expected) if isinstance(item.expected, (dict, list)) else str(item.expected)
        lines.append(
            f"| `{item.severity}` | `{item.scope}` | `{item.resource}` | `{item.category}` | "
            f"`{exp}` | `{obs}` | {item.message} |"
        )
    lines.extend([
        "",
        "## Pre-Remediation Guardrail",
        "",
        "> Before modifying `CiliumNetworkPolicy`, node `sysctl rp_filter`, or CNI MTU in production, validate policy verdicts with `cilium policy trace` / `hubble observe` and drain the target node (`kubectl cordon` + `kubectl drain`) when changing kernel network stack parameters.",
    ])
    return "\n".join(lines)


def should_fail(report: K8sConnectivityReport, fail_on: str) -> bool:
    """Return True when findings meet or exceed --fail-on threshold."""
    if fail_on == "none":
        return False
    min_level = SEVERITY_ORDER[fail_on.upper()]
    return any(SEVERITY_ORDER.get(f.severity, 0) >= min_level for f in report.findings)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Analyze Kubernetes Service/EndpointSlice/CNI/Linux conntrack/Hubble evidence."
    )
    parser.add_argument(
        "--evidence",
        type=Path,
        default=base_dir / "cluster_evidence.json",
        help="Path to cluster_evidence.json (default: bundled synthetic fixture).",
    )
    parser.add_argument(
        "--format",
        choices=("json", "md"),
        default="md",
        help="Output format (default: md).",
    )
    parser.add_argument(
        "--fail-on",
        choices=("critical", "warn", "info", "none"),
        default="critical",
        help="Minimum severity triggering exit code 2 (default: critical).",
    )
    parser.add_argument(
        "--out",
        "--output",
        dest="out",
        type=Path,
        help="Optional output file path (writes stdout if omitted).",
    )
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="INFO",
        help="Structured stderr log level (default: INFO).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)

    try:
        data = load_cluster_evidence(args.evidence)
    except K8sEvidenceInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    report = analyze_k8s_evidence(data)
    LOGGER.info(
        "Evaluated cluster '%s' (%d nodes, %d services) -> status=%s findings=%d",
        report.cluster_name,
        report.nodes_evaluated,
        report.services_evaluated,
        report.status,
        len(report.findings),
    )

    rendered = render_json(report) if args.format == "json" else render_markdown(report)
    try:
        if args.out:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            args.out.write_text(rendered + "\n", encoding="utf-8")
        else:
            print(rendered)
    except OSError as exc:
        LOGGER.error("Unable to write report '%s': %s", args.out, exc)
        return 1

    return 2 if should_fail(report, args.fail_on) else 0


if __name__ == "__main__":
    raise SystemExit(main())
