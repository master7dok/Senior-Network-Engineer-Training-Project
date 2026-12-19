#!/usr/bin/env python3
"""Offline SD-Access Border & Fusion VRF-Lite / eBGP Route Checker.

Pure Python 3.11+ standard library only. Zero network calls.
All fixtures and CLI examples represent Simulated evidence (Device tested: 0).

Exit codes:
    0: HEALTHY (no WARN or CRITICAL findings)
    1: WARN (warning findings only, no CRITICAL findings)
    2: CRITICAL (critical findings, missing file, malformed JSON, or invalid schema)
"""

from __future__ import annotations

import argparse
import ipaddress
import json
import sys
from collections import defaultdict
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Any


@dataclass(frozen=True)
class Finding:
    severity: str  # CRITICAL | WARN
    code: str
    vrf: str
    node: str
    prefix: str
    message: str


def _norm_prefix(value: str) -> str:
    return str(ipaddress.ip_network(value, strict=False))


def _norm_ip(value: str) -> str:
    return str(ipaddress.ip_address(value))


def _load_json(path: Path) -> dict[str, Any]:
    if not path.is_file():
        raise FileNotFoundError(f"Input file not found: {path}")
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise ValueError(f"Malformed JSON in {path}: {exc}") from exc
    if not isinstance(data, dict):
        raise ValueError("Root JSON payload must be an object.")
    return data


def _route_covers(route_prefix: str, target_prefix: str) -> bool:
    route_net = ipaddress.ip_network(route_prefix, strict=False)
    target_net = ipaddress.ip_network(target_prefix, strict=False)
    return route_net.version == target_net.version and (
        route_net == target_net or target_net.subnet_of(route_net)
    )


def _best_route(routes: list[dict[str, Any]]) -> dict[str, Any]:
    """Select best eBGP-style route: highest local_pref, shortest as_path_len, lowest med."""
    return max(
        routes,
        key=lambda r: (
            r["local_pref"],
            -r["as_path_len"],
            -r["med"],
            r["next_hop"],
        ),
    )


def analyze_border_fusion(data: dict[str, Any]) -> dict[str, Any]:
    """Audit synthetic Border/Fusion VRF-Lite peering, default export, symmetry, and leaks."""
    for key in ("vrf_policies", "bgp_peers", "routes"):
        if key not in data or not isinstance(data[key], list):
            raise ValueError(f"Missing or invalid list field: '{key}'")

    shared_services_leaks = data.get("shared_services_leaks", [])
    if not isinstance(shared_services_leaks, list):
        raise ValueError("Field 'shared_services_leaks' must be a list when present.")

    border_nodes_raw = data.get("border_nodes", [])
    if not isinstance(border_nodes_raw, list):
        raise ValueError("Field 'border_nodes' must be a list when present.")
    border_nodes = {str(n).strip() for n in border_nodes_raw if str(n).strip()}

    findings: list[Finding] = []

    # 1. Inspect eBGP peers for Idle / non-Established states
    bgp_peers: list[dict[str, Any]] = data["bgp_peers"]
    for idx, peer in enumerate(bgp_peers):
        if not isinstance(peer, dict):
            raise ValueError(f"bgp_peers[{idx}] must be an object.")
        try:
            node = str(peer["node"]).strip()
            peer_ip = _norm_ip(str(peer["peer_ip"]))
            vrf = str(peer["vrf"]).strip()
            state = str(peer["state"]).strip()
            remote_as = int(peer["remote_as"])
            if not node or not vrf or not state or remote_as <= 0:
                raise ValueError("node, vrf, state must be non-empty and remote_as > 0")
            if isinstance(peer["remote_as"], bool):
                raise ValueError("remote_as cannot be boolean")
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid bgp_peers[{idx}]: {exc}") from exc

        state_l = state.lower()
        if state_l == "idle":
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="BGP_PEER_IDLE",
                    vrf=vrf,
                    node=node,
                    prefix="n/a",
                    message=(
                        f"eBGP peer {peer_ip} (AS {remote_as}) on {node} in VRF '{vrf}' "
                        "is stuck in Idle state."
                    ),
                )
            )
        elif state_l != "established":
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="BGP_PEER_NOT_ESTABLISHED",
                    vrf=vrf,
                    node=node,
                    prefix="n/a",
                    message=(
                        f"eBGP peer {peer_ip} (AS {remote_as}) on {node} in VRF '{vrf}' "
                        f"is in non-Established state '{state}'."
                    ),
                )
            )

    # 2. Index normalized routes by (role, node, vrf) and (vrf)
    routes: list[dict[str, Any]] = []
    for idx, rt in enumerate(data["routes"]):
        if not isinstance(rt, dict):
            raise ValueError(f"routes[{idx}] must be an object.")
        try:
            node = str(rt["node"]).strip()
            role = str(rt.get("role", "border")).strip().lower()
            vrf = str(rt["vrf"]).strip()
            prefix = _norm_prefix(str(rt["prefix"]))
            next_hop = _norm_ip(str(rt["next_hop"]))
            via_node = str(rt.get("via_node", "")).strip()
            local_pref = int(rt.get("local_pref", 100))
            as_path_len = int(rt.get("as_path_len", 1))
            med = int(rt.get("med", 0))
            if role not in {"border", "fusion"}:
                raise ValueError(f"Unsupported role '{role}' (expected 'border' or 'fusion')")
            if not node or not vrf:
                raise ValueError("node and vrf must be non-empty")
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid routes[{idx}]: {exc}") from exc

        if role == "border":
            border_nodes.add(node)
        routes.append(
            {
                "node": node,
                "role": role,
                "vrf": vrf,
                "prefix": prefix,
                "next_hop": next_hop,
                "via_node": via_node,
                "local_pref": local_pref,
                "as_path_len": as_path_len,
                "med": med,
                "origin_vrf": str(rt.get("origin_vrf", vrf)).strip(),
            }
        )

    routes_by_role_vrf: dict[tuple[str, str], list[dict[str, Any]]] = defaultdict(list)
    for rt in routes:
        routes_by_role_vrf[(rt["role"], rt["vrf"])].append(rt)

    # 3. Inspect VRF policies: missing default export & dual-border return path symmetry
    missing_defaults = 0
    asymmetric_paths = 0
    for idx, pol in enumerate(data["vrf_policies"]):
        if not isinstance(pol, dict):
            raise ValueError(f"vrf_policies[{idx}] must be an object.")
        try:
            vrf = str(pol["vrf"]).strip()
            if not vrf:
                raise ValueError("vrf must be non-empty")
            require_default = bool(pol.get("require_default_export", True))
            summary_prefixes = [_norm_prefix(str(p)) for p in pol.get("summary_prefixes", [])]
            stateful_fw = bool(pol.get("stateful_firewall", True))
            expected_border = str(pol.get("expected_primary_border", "")).strip()
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid vrf_policies[{idx}]: {exc}") from exc

        border_vrf_routes = routes_by_role_vrf.get(("border", vrf), [])
        fusion_vrf_routes = routes_by_role_vrf.get(("fusion", vrf), [])

        # Check 0.0.0.0/0 default route export on border nodes
        default_routes = [r for r in border_vrf_routes if r["prefix"] == "0.0.0.0/0"]
        if require_default:
            if not default_routes:
                missing_defaults += 1
                findings.append(
                    Finding(
                        severity="CRITICAL",
                        code="MISSING_DEFAULT_EXPORT",
                        vrf=vrf,
                        node="ALL_BORDERS",
                        prefix="0.0.0.0/0",
                        message=(
                            f"VRF '{vrf}' has no 0.0.0.0/0 default route exported from Fusion "
                            "to any Fabric Border node."
                        ),
                    )
                )
            elif expected_border and expected_border not in {r["node"] for r in default_routes}:
                missing_defaults += 1
                findings.append(
                    Finding(
                        severity="CRITICAL",
                        code="MISSING_DEFAULT_EXPORT",
                        vrf=vrf,
                        node=expected_border,
                        prefix="0.0.0.0/0",
                        message=(
                            f"Expected primary border {expected_border} is missing 0.0.0.0/0 "
                            f"in VRF '{vrf}'."
                        ),
                    )
                )

        # Check dual-border egress vs Fusion ingress return path symmetry
        if default_routes and summary_prefixes:
            egress_best = _best_route(default_routes)
            egress_border = egress_best["node"]
            for sp in summary_prefixes:
                matching_return = [r for r in fusion_vrf_routes if r["prefix"] == sp]
                if not matching_return:
                    findings.append(
                        Finding(
                            severity="CRITICAL",
                            code="MISSING_RETURN_SUMMARY",
                            vrf=vrf,
                            node="FUSION",
                            prefix=sp,
                            message=(
                                f"Fusion lacks summary return route {sp} for VRF '{vrf}'."
                            ),
                        )
                    )
                    continue
                ingress_best = _best_route(matching_return)
                ingress_border = ingress_best["via_node"]
                if ingress_border and ingress_border != egress_border:
                    asymmetric_paths += 1
                    findings.append(
                        Finding(
                            severity="CRITICAL" if stateful_fw else "WARN",
                            code="ASYMMETRIC_DUAL_BORDER_PATH",
                            vrf=vrf,
                            node=f"{egress_border}<->{ingress_border}",
                            prefix=sp,
                            message=(
                                f"VRF '{vrf}' egress prefers {egress_border} (LP={egress_best['local_pref']}) "
                                f"while Fusion return path for {sp} prefers {ingress_border} "
                                f"(LP={ingress_best['local_pref']})."
                                + (
                                    " Stateful firewall in transit will drop asymmetric sessions."
                                    if stateful_fw
                                    else " No stateful firewall declared; monitor ECMP/convergence."
                                )
                            ),
                        )
                    )

    # 4. Inspect Shared Services VRF leaks for one-way leaks
    one_way_leaks = 0
    for idx, leak in enumerate(shared_services_leaks):
        if not isinstance(leak, dict):
            raise ValueError(f"shared_services_leaks[{idx}] must be an object.")
        try:
            consumer_vrf = str(leak["consumer_vrf"]).strip()
            shared_vrf = str(leak["shared_vrf"]).strip()
            shared_prefix = _norm_prefix(str(leak["shared_prefix"]))
            consumer_prefix = _norm_prefix(str(leak["consumer_prefix"]))
            if not consumer_vrf or not shared_vrf:
                raise ValueError("consumer_vrf and shared_vrf must be non-empty")
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid shared_services_leaks[{idx}]: {exc}") from exc

        consumer_table = routes_by_role_vrf.get(("fusion", consumer_vrf), []) + routes_by_role_vrf.get(
            ("border", consumer_vrf), []
        )
        shared_table = routes_by_role_vrf.get(("fusion", shared_vrf), []) + routes_by_role_vrf.get(
            ("border", shared_vrf), []
        )

        forward_ok = any(_route_covers(r["prefix"], shared_prefix) for r in consumer_table)
        reverse_ok = any(_route_covers(r["prefix"], consumer_prefix) for r in shared_table)

        if forward_ok and not reverse_ok:
            one_way_leaks += 1
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ONE_WAY_SHARED_SERVICES_LEAK",
                    vrf=f"{consumer_vrf}->{shared_vrf}",
                    node="FUSION",
                    prefix=f"{consumer_prefix}->{shared_prefix}",
                    message=(
                        f"VRF '{consumer_vrf}' reaches shared service {shared_prefix}, "
                        f"but '{shared_vrf}' is missing return leak for {consumer_prefix}."
                    ),
                )
            )
        elif reverse_ok and not forward_ok:
            one_way_leaks += 1
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ONE_WAY_SHARED_SERVICES_LEAK",
                    vrf=f"{shared_vrf}->{consumer_vrf}",
                    node="FUSION",
                    prefix=f"{shared_prefix}->{consumer_prefix}",
                    message=(
                        f"VRF '{shared_vrf}' leaks return route {consumer_prefix}, "
                        f"but '{consumer_vrf}' is missing forward route to {shared_prefix}."
                    ),
                )
            )
        elif not forward_ok and not reverse_ok:
            one_way_leaks += 1
            findings.append(
                Finding(
                    severity="WARN",
                    code="MISSING_SHARED_SERVICES_LEAK",
                    vrf=f"{consumer_vrf}<->{shared_vrf}",
                    node="FUSION",
                    prefix=f"{consumer_prefix}<->{shared_prefix}",
                    message=(
                        f"Neither direction of shared services leak between '{consumer_vrf}' "
                        f"and '{shared_vrf}' is present."
                    ),
                )
            )

    critical_count = sum(1 for f in findings if f.severity == "CRITICAL")
    warn_count = sum(1 for f in findings if f.severity == "WARN")
    idle_peers = sum(1 for f in findings if f.code == "BGP_PEER_IDLE")
    status = "CRITICAL" if critical_count else ("WARN" if warn_count else "HEALTHY")

    return {
        "evidence_status": "Simulated evidence (Device tested: 0)",
        "fabric_name": str(data.get("fabric_name", "unnamed-sda-fabric")),
        "status": status,
        "summary": {
            "vrf_policies_checked": len(data["vrf_policies"]),
            "bgp_peers_checked": len(bgp_peers),
            "routes_checked": len(routes),
            "shared_services_leaks_checked": len(shared_services_leaks),
            "missing_default_exports": missing_defaults,
            "asymmetric_dual_border_paths": asymmetric_paths,
            "bgp_idle_peers": idle_peers,
            "one_way_shared_services_leaks": one_way_leaks,
            "critical_findings": critical_count,
            "warn_findings": warn_count,
        },
        "findings": [asdict(f) for f in findings],
    }


def _exit_code_for_status(status: str) -> int:
    if status == "CRITICAL":
        return 2
    if status == "WARN":
        return 1
    return 0


def _format_text(report: dict[str, Any]) -> str:
    s = report["summary"]
    lines = [
        f"SD-Access Border/Fusion Route Check: {report['fabric_name']} [{report['status']}]",
        f"Evidence: {report['evidence_status']}",
        (
            f"Checked: {s['vrf_policies_checked']} VRF policies, {s['bgp_peers_checked']} BGP peers, "
            f"{s['routes_checked']} routes, {s['shared_services_leaks_checked']} shared-service leaks | "
            f"CRITICAL={s['critical_findings']} WARN={s['warn_findings']}"
        ),
    ]
    for item in report["findings"]:
        lines.append(
            f"  [{item['severity']}] {item['code']} (VRF {item['vrf']}, {item['node']}, "
            f"{item['prefix']}): {item['message']}"
        )
    if not report["findings"]:
        lines.append("  No Border/Fusion anomalies detected.")
    return "\n".join(lines)


def build_parser() -> argparse.ArgumentParser:
    default_input = Path(__file__).resolve().parent / "sample_input.json"
    parser = argparse.ArgumentParser(
        description="Inspect synthetic SD-Access Border/Fusion VRF-Lite and eBGP route tables."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=default_input,
        help="Path to input JSON file (default: sample_input.json).",
    )
    parser.add_argument(
        "--format",
        choices=("text", "json"),
        default="text",
        help="Output format (default: text).",
    )
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    try:
        payload = _load_json(args.input)
        report = analyze_border_fusion(payload)
    except (FileNotFoundError, ValueError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2

    if args.format == "json":
        print(json.dumps(report, indent=2))
    else:
        print(_format_text(report))
    return _exit_code_for_status(report["status"])


if __name__ == "__main__":
    raise SystemExit(main())
