#!/usr/bin/env python3
"""Overlay Path MTU, TCP MSS Clamping, PMTUD & OSPF Underlay MTU Auditor (stdlib only).

Computes exact encapsulation overhead across IPv4 and IPv6 outer transports:
- NONE: 0B (IPv4) / +20B delta if outer IPv6
- GRE: 24B (IPv4) / 44B (IPv6)
- VXLAN: 50B (IPv4) / 70B (IPv6)
- IPSEC_AES_GCM: 56B (IPv4) / 76B (IPv6) (+8B if NAT-T UDP/4500)
- GRE_OVER_IPSEC (Transport-mode AES-GCM): 76B (IPv4) / 96B (IPv6) (+8B if NAT-T)

Audits `ip tcp adjust-mss` clamping margins, ICMP Packet-Too-Big (PMTUD) reachability,
VXLAN underlay jumbo readiness, and OSPF L3 MTU / `mtu-ignore` mismatches.
"""

from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("rt_mtu_mss_pmtud_calc")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}

BASE_ENCAP_OVERHEAD_IPV4: dict[str, int] = {
    "NONE": 0,
    "GRE": 24,
    "VXLAN": 50,
    "IPSEC_AES_GCM": 56,
    "GRE_OVER_IPSEC": 76,
}


class MtuMssInputError(ValueError):
    """Raised when MTU/MSS snapshot input fails file or schema validation."""


@dataclass(frozen=True)
class MtuFinding:
    """Single path MTU, TCP MSS, PMTUD, or OSPF MTU finding."""

    severity: str
    category: str
    scope: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class PathMtuSummary:
    """Exact calculated encapsulation MTU and TCP MSS headroom for one path."""

    path_name: str
    encap_type: str
    outer_ip_version: int
    inner_ip_version: int
    effective_underlay_mtu: int
    encap_overhead_bytes: int
    calculated_inner_pmtu: int
    max_safe_tcp_mss: int
    configured_tcp_mss: int | None
    mss_margin_bytes: int | None
    status: str


@dataclass(frozen=True)
class OspfLinkMtuSummary:
    """Evaluated OSPF underlay L3 MTU symmetry summary."""

    link_name: str
    a_router: str
    b_router: str
    a_l3_mtu: int
    b_l3_mtu: int
    mtu_ignore_any: bool
    ospf_state: str
    status: str


@dataclass(frozen=True)
class MtuMssAuditReport:
    """Aggregated path MTU, TCP MSS clamping, and OSPF MTU audit report."""

    site: str
    collected_utc: str
    status: str
    exit_code: int
    paths_evaluated: int
    ospf_links_evaluated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    path_summaries: list[PathMtuSummary]
    ospf_summaries: list[OspfLinkMtuSummary]
    findings: list[MtuFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_int(value: Any, field_name: str, minimum: int | None = None, maximum: int | None = None) -> int:
    if isinstance(value, bool) or not isinstance(value, int):
        raise MtuMssInputError(f"Field '{field_name}' must be an integer, got {type(value).__name__}.")
    if minimum is not None and value < minimum:
        raise MtuMssInputError(f"Field '{field_name}' must be >= {minimum}, got {value}.")
    if maximum is not None and value > maximum:
        raise MtuMssInputError(f"Field '{field_name}' must be <= {maximum}, got {value}.")
    return value


def _validate_path(path_obj: Any, idx: int) -> dict[str, Any]:
    if not isinstance(path_obj, dict):
        raise MtuMssInputError(f"overlay_paths[{idx}] must be a JSON object.")
    name = str(path_obj.get("path_name", "")).strip()
    if not name:
        raise MtuMssInputError(f"overlay_paths[{idx}] missing non-empty 'path_name'.")
    encap = str(path_obj.get("encap_type", "")).strip().upper()
    if encap not in BASE_ENCAP_OVERHEAD_IPV4:
        raise MtuMssInputError(
            f"Path '{name}' invalid encap_type '{encap}'; expected one of {sorted(BASE_ENCAP_OVERHEAD_IPV4)}."
        )
    outer_v = _require_int(path_obj.get("outer_ip_version", 4), f"{name}.outer_ip_version")
    inner_v = _require_int(path_obj.get("inner_ip_version", 4), f"{name}.inner_ip_version")
    if outer_v not in (4, 6) or inner_v not in (4, 6):
        raise MtuMssInputError(f"Path '{name}' outer_ip_version and inner_ip_version must be 4 or 6.")
    _require_int(path_obj.get("underlay_l3_mtu"), f"{name}.underlay_l3_mtu", minimum=576, maximum=65535)
    _require_int(
        path_obj.get("underlay_min_hop_mtu", path_obj["underlay_l3_mtu"]),
        f"{name}.underlay_min_hop_mtu",
        minimum=576,
        maximum=65535,
    )
    if path_obj.get("tunnel_ip_mtu") is not None:
        _require_int(path_obj["tunnel_ip_mtu"], f"{name}.tunnel_ip_mtu", minimum=256, maximum=65535)
    if path_obj.get("configured_tcp_mss") is not None:
        _require_int(path_obj["configured_tcp_mss"], f"{name}.configured_tcp_mss", minimum=64, maximum=65535)
    return path_obj


def _validate_ospf_link(lnk: Any, idx: int) -> dict[str, Any]:
    if not isinstance(lnk, dict):
        raise MtuMssInputError(f"ospf_links[{idx}] must be a JSON object.")
    name = str(lnk.get("link_name", "")).strip()
    a_r = str(lnk.get("a_router", "")).strip()
    b_r = str(lnk.get("b_router", "")).strip()
    if not name or not a_r or not b_r:
        raise MtuMssInputError(f"ospf_links[{idx}] requires non-empty 'link_name', 'a_router', and 'b_router'.")
    _require_int(lnk.get("a_l3_mtu"), f"{name}.a_l3_mtu", minimum=576, maximum=65535)
    _require_int(lnk.get("b_l3_mtu"), f"{name}.b_l3_mtu", minimum=576, maximum=65535)
    return lnk


def load_input(path: Path) -> dict[str, Any]:
    """Load and strictly validate MTU/MSS JSON snapshot."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise MtuMssInputError(f"Unable to read '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise MtuMssInputError(f"Malformed JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise MtuMssInputError("Snapshot root must be a JSON object.")

    paths = doc.get("overlay_paths", [])
    ospf_links = doc.get("ospf_links", [])
    if not isinstance(paths, list) or not isinstance(ospf_links, list):
        raise MtuMssInputError("Fields 'overlay_paths' and 'ospf_links' must be lists.")
    if not paths and not ospf_links:
        raise MtuMssInputError("Snapshot must include at least one entry in 'overlay_paths' or 'ospf_links'.")

    return {
        "metadata": doc.get("metadata") if isinstance(doc.get("metadata"), dict) else {},
        "overlay_paths": [_validate_path(p, i) for i, p in enumerate(paths)],
        "ospf_links": [_validate_ospf_link(l, i) for i, l in enumerate(ospf_links)],
    }


def compute_encap_overhead(encap_type: str, outer_ip_version: int, nat_t_enabled: bool = False) -> int:
    """Return exact encapsulation header overhead in bytes."""
    encap = encap_type.strip().upper()
    base = BASE_ENCAP_OVERHEAD_IPV4[encap]
    outer_delta = 20 if (outer_ip_version == 6 and encap != "NONE") else 0
    nat_t_delta = 8 if (nat_t_enabled and "IPSEC" in encap) else 0
    return base + outer_delta + nat_t_delta


def _evaluate_path(p: dict[str, Any]) -> tuple[PathMtuSummary, list[MtuFinding]]:
    findings: list[MtuFinding] = []
    name = str(p["path_name"]).strip()
    encap = str(p["encap_type"]).strip().upper()
    outer_v = int(p.get("outer_ip_version", 4))
    inner_v = int(p.get("inner_ip_version", 4))
    nat_t = bool(p.get("nat_t_enabled", False))
    underlay_l3 = int(p["underlay_l3_mtu"])
    underlay_min = int(p.get("underlay_min_hop_mtu", underlay_l3))
    effective_underlay = min(underlay_l3, underlay_min)

    overhead = compute_encap_overhead(encap, outer_v, nat_t)
    calc_pmtu = effective_underlay - overhead
    tcp_ip_hdr = 60 if inner_v == 6 else 40
    max_safe_mss = calc_pmtu - tcp_ip_hdr
    cfg_mss = p.get("configured_tcp_mss")
    tun_mtu = p.get("tunnel_ip_mtu")
    df_set = bool(p.get("df_bit_set", True))
    ptb_blocked = bool(p.get("icmp_ptb_blocked", False))

    margin = (max_safe_mss - int(cfg_mss)) if cfg_mss is not None else None
    proto_min = 1280 if inner_v == 6 else 576

    if calc_pmtu < proto_min:
        findings.append(
            MtuFinding(
                severity="CRITICAL",
                category="PATH_MTU_BELOW_PROTOCOL_MINIMUM",
                scope=name,
                subject="inner-pmtu",
                observed=f"calc_pmtu={calc_pmtu}B (underlay={effective_underlay}B - overhead={overhead}B)",
                expected=f">= {proto_min}B for IPv{inner_v}",
                message=f"Calculated inner PMTU ({calc_pmtu}B) falls below IPv{inner_v} protocol minimum ({proto_min}B).",
                remediation="Increase underlay MTU or migrate away from low-MTU tunnel paths.",
            )
        )

    if tun_mtu is not None and int(tun_mtu) > calc_pmtu:
        findings.append(
            MtuFinding(
                severity="CRITICAL",
                category="TUNNEL_MTU_EXCEEDS_UNDERLAY_CAPACITY",
                scope=name,
                subject="ip-mtu",
                observed=f"tunnel_ip_mtu={tun_mtu}B > calc_pmtu={calc_pmtu}B",
                expected=f"ip mtu <= {calc_pmtu}B",
                message=(
                    f"Configured tunnel `ip mtu {tun_mtu}` exceeds calculated capacity ({calc_pmtu}B = {effective_underlay}B - {overhead}B), "
                    "causing outer fragmentation or silent DF=1 drops."
                ),
                remediation=f"Lower `ip mtu` on tunnel interface to {calc_pmtu} (or raise underlay MTU).",
            )
        )

    if cfg_mss is not None:
        mss_val = int(cfg_mss)
        if mss_val > max_safe_mss:
            findings.append(
                MtuFinding(
                    severity="CRITICAL",
                    category="TCP_MSS_EXCEEDS_PATH_MTU_BLACKHOLE",
                    scope=name,
                    subject="tcp-adjust-mss",
                    observed=f"configured_mss={mss_val}B > max_safe_mss={max_safe_mss}B",
                    expected=f"ip tcp adjust-mss <= {max_safe_mss - 12}B (hard max {max_safe_mss}B)",
                    message=(
                        f"Configured TCP MSS ({mss_val}B) exceeds maximum safe MSS ({max_safe_mss}B = {calc_pmtu}B - {tcp_ip_hdr}B IPv{inner_v}/TCP); "
                        "TCP bulk transfers will stall after SYN/ACK."
                    ),
                    remediation=f"Configure `ip tcp adjust-mss {max_safe_mss - 16}` to clear {encap} overhead plus TCP options.",
                )
            )
        elif mss_val > (max_safe_mss - 12):
            findings.append(
                MtuFinding(
                    severity="WARN",
                    category="TCP_MSS_CLAMP_MARGIN_TIGHT",
                    scope=name,
                    subject="tcp-adjust-mss",
                    observed=f"configured_mss={mss_val}B, margin={max_safe_mss - mss_val}B",
                    expected=f"margin >= 12B (<= {max_safe_mss - 12}B) for RFC 7323 TCP Timestamps",
                    message=(
                        f"TCP MSS clamp ({mss_val}B) leaves only {max_safe_mss - mss_val}B below hard ceiling ({max_safe_mss}B); "
                        "12B TCP Timestamp options or extra VLAN tags can still exceed PMTU."
                    ),
                    remediation=f"Lower `ip tcp adjust-mss` to <= {max_safe_mss - 16}B.",
                )
            )
    elif encap != "NONE" and calc_pmtu < 1500:
        if ptb_blocked:
            findings.append(
                MtuFinding(
                    severity="CRITICAL",
                    category="PMTUD_BLACKHOLE_NO_MSS_CLAMP_AND_ICMP_BLOCKED",
                    scope=name,
                    subject="pmtud-mss",
                    observed=f"calc_pmtu={calc_pmtu}B, tcp_mss=None, icmp_ptb_blocked=True",
                    expected="ip tcp adjust-mss configured AND ICMP Packet-Too-Big permitted",
                    message="Encapsulated path reduces MTU below 1500B with NO TCP MSS clamping while ICMP Packet-Too-Big is blocked — guaranteed TCP/TLS blackhole.",
                    remediation=f"Permit ICMP Type 3 Code 4 (IPv4) / Type 2 (IPv6) and configure `ip tcp adjust-mss {max_safe_mss - 16}`.",
                )
            )
        else:
            findings.append(
                MtuFinding(
                    severity="WARN",
                    category="NO_TCP_MSS_CLAMP_ON_ENCAPSULATED_PATH",
                    scope=name,
                    subject="tcp-adjust-mss",
                    observed=f"calc_pmtu={calc_pmtu}B, configured_tcp_mss=None",
                    expected=f"ip tcp adjust-mss <= {max_safe_mss - 12}B",
                    message=f"Encapsulated path ({encap}) lowers PMTU to {calc_pmtu}B without explicit `ip tcp adjust-mss` clamping.",
                    remediation=f"Apply `ip tcp adjust-mss {max_safe_mss - 16}` as belt-and-suspenders protection against broken internet PMTUD.",
                )
            )

    if ptb_blocked and df_set and not (cfg_mss is None and encap != "NONE" and calc_pmtu < 1500):
        findings.append(
            MtuFinding(
                severity="CRITICAL",
                category="ICMP_PTB_BLOCKED_BREAKS_PMTUD",
                scope=name,
                subject="icmp-ptb",
                observed="icmp_ptb_blocked=True, df_bit_set=True",
                expected="ICMP Type 3 Code 4 / ICMPv6 Type 2 permitted end-to-end",
                message="Firewall blocks ICMP Packet-Too-Big messages on a DF=1 path; QUIC/UDP and non-clamped flows silently blackhole.",
                remediation="Permit ICMP Type 3 Code 4 (IPv4) and ICMPv6 Type 2 Packet-Too-Big in edge/transit ACLs.",
            )
        )

    if encap == "VXLAN":
        min_vxlan_underlay = 1570 if outer_v == 6 else 1550
        if effective_underlay < min_vxlan_underlay:
            findings.append(
                MtuFinding(
                    severity="CRITICAL",
                    category="VXLAN_UNDERLAY_BELOW_JUMBO_MINIMUM",
                    scope=name,
                    subject="vxlan-underlay-mtu",
                    observed=f"effective_underlay_mtu={effective_underlay}B (outer IPv{outer_v})",
                    expected=f">= {min_vxlan_underlay}B (recommended >= 9000B jumbo)",
                    message=(
                        f"VXLAN outer IPv{outer_v} underlay MTU ({effective_underlay}B) cannot carry 1500B inner Ethernet tenant frames "
                        f"without breaching {min_vxlan_underlay}B."
                    ),
                    remediation="Enable end-to-end jumbo MTU (>= 9000 / 9216B) across all leaf-spine fabric ports.",
                )
            )
        elif effective_underlay < 1600:
            findings.append(
                MtuFinding(
                    severity="WARN",
                    category="VXLAN_UNDERLAY_JUMBO_HEADROOM_LOW",
                    scope=name,
                    subject="vxlan-underlay-mtu",
                    observed=f"effective_underlay_mtu={effective_underlay}B",
                    expected=">= 9000B jumbo fabric MTU",
                    message=f"VXLAN underlay MTU ({effective_underlay}B) barely covers 1500B frames and fails if tenants use QinQ/jumbo.",
                    remediation="Standardize fabric underlay interfaces on >= 9000B jumbo MTU.",
                )
            )

    sc = Counter(f.severity for f in findings)
    status = "CRITICAL" if sc.get("CRITICAL", 0) > 0 else ("WARN" if sc.get("WARN", 0) > 0 else "HEALTHY")
    summary = PathMtuSummary(
        path_name=name,
        encap_type=encap,
        outer_ip_version=outer_v,
        inner_ip_version=inner_v,
        effective_underlay_mtu=effective_underlay,
        encap_overhead_bytes=overhead,
        calculated_inner_pmtu=calc_pmtu,
        max_safe_tcp_mss=max_safe_mss,
        configured_tcp_mss=int(cfg_mss) if cfg_mss is not None else None,
        mss_margin_bytes=margin,
        status=status,
    )
    return summary, findings


def _evaluate_ospf_link(lnk: dict[str, Any]) -> tuple[OspfLinkMtuSummary, list[MtuFinding]]:
    findings: list[MtuFinding] = []
    name = str(lnk["link_name"]).strip()
    a_r = str(lnk["a_router"]).strip()
    b_r = str(lnk["b_router"]).strip()
    a_mtu = int(lnk["a_l3_mtu"])
    b_mtu = int(lnk["b_l3_mtu"])
    a_ign = bool(lnk.get("a_mtu_ignore", False))
    b_ign = bool(lnk.get("b_mtu_ignore", False))
    ign_any = a_ign or b_ign
    state = str(lnk.get("ospf_state", "FULL")).strip().upper()

    if a_mtu != b_mtu:
        if ign_any:
            findings.append(
                MtuFinding(
                    severity="CRITICAL",
                    category="OSPF_MTU_IGNORE_HIDES_UNDERLAY_MISMATCH",
                    scope=name,
                    subject="ospf-mtu-ignore",
                    observed=f"{a_r}={a_mtu}B, {b_r}={b_mtu}B, mtu_ignore=True",
                    expected="identical L3 MTU with mtu-ignore disabled",
                    message=(
                        f"OSPF link '{name}' masks L3 MTU mismatch ({a_mtu}B vs {b_mtu}B) via `ip ospf mtu-ignore`; "
                        "adjacency reaches FULL while large LSAs/jumbo VXLAN underlay packets silently drop."
                    ),
                    remediation=f"Align physical/SVI L3 MTU on {a_r} and {b_r} and remove `ip ospf mtu-ignore`.",
                )
            )
        else:
            findings.append(
                MtuFinding(
                    severity="CRITICAL",
                    category="OSPF_L3_MTU_MISMATCH_EXSTART_STALL",
                    scope=name,
                    subject="ospf-l3-mtu",
                    observed=f"{a_r}={a_mtu}B, {b_r}={b_mtu}B, state={state}",
                    expected="identical L3 MTU on both endpoints",
                    message=f"OSPF link '{name}' L3 MTU mismatch ({a_mtu}B vs {b_mtu}B) stalls DBD exchange in EXSTART/EXCHANGE.",
                    remediation=f"Match `mtu` / `ip mtu` on {a_r} and {b_r} (and verify jumbo frame L2 switch ports).",
                )
            )
    elif ign_any:
        findings.append(
            MtuFinding(
                severity="WARN",
                category="OSPF_MTU_IGNORE_CONFIGURED_UNNECESSARILY",
                scope=name,
                subject="ospf-mtu-ignore",
                observed=f"a_mtu={a_mtu}B == b_mtu={b_mtu}B, mtu_ignore=True",
                expected="no ip ospf mtu-ignore",
                message=f"OSPF link '{name}' enables `ip ospf mtu-ignore` despite matching {a_mtu}B MTU, masking future drift.",
                remediation="Remove `ip ospf mtu-ignore` so OSPF continues enforcing L3 MTU symmetry.",
            )
        )

    if state not in ("FULL", "2WAY"):
        findings.append(
            MtuFinding(
                severity="CRITICAL",
                category="OSPF_ADJACENCY_STALLED",
                scope=name,
                subject="ospf-state",
                observed=state,
                expected="FULL",
                message=f"OSPF adjacency on link '{name}' is stalled in '{state}'.",
                remediation="Inspect `show ip ospf neighbor` and `debug ip ospf adj`.",
            )
        )

    sc = Counter(f.severity for f in findings)
    status = "CRITICAL" if sc.get("CRITICAL", 0) > 0 else ("WARN" if sc.get("WARN", 0) > 0 else "HEALTHY")
    summary = OspfLinkMtuSummary(
        link_name=name,
        a_router=a_r,
        b_router=b_r,
        a_l3_mtu=a_mtu,
        b_l3_mtu=b_mtu,
        mtu_ignore_any=ign_any,
        ospf_state=state,
        status=status,
    )
    return summary, findings


def audit_mtu_mss(doc: dict[str, Any]) -> MtuMssAuditReport:
    """Evaluate all overlay path MTUs, TCP MSS clamping margins, and OSPF L3 MTUs."""
    path_summaries: list[PathMtuSummary] = []
    ospf_summaries: list[OspfLinkMtuSummary] = []
    findings: list[MtuFinding] = []

    for p in doc["overlay_paths"]:
        summary, p_findings = _evaluate_path(p)
        path_summaries.append(summary)
        findings.extend(p_findings)

    for lnk in doc["ospf_links"]:
        summary, l_findings = _evaluate_ospf_link(lnk)
        ospf_summaries.append(summary)
        findings.extend(l_findings)

    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.scope, f.category, f.subject))
    sev_counts = Counter(f.severity for f in findings)
    cat_counts = Counter(f.category for f in findings)

    if sev_counts.get("CRITICAL", 0) > 0:
        status = "CRITICAL"
        exit_code = 2
    elif sev_counts.get("WARN", 0) > 0:
        status = "WARN"
        exit_code = 1
    else:
        status = "HEALTHY"
        exit_code = 0

    meta = doc.get("metadata") or {}
    return MtuMssAuditReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        status=status,
        exit_code=exit_code,
        paths_evaluated=len(path_summaries),
        ospf_links_evaluated=len(ospf_summaries),
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        path_summaries=path_summaries,
        ospf_summaries=ospf_summaries,
        findings=findings,
    )


def render_json(report: MtuMssAuditReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: MtuMssAuditReport) -> str:
    """Render Markdown MTU/MSS/OSPF audit report."""
    lines = [
        f"# Encapsulation Path MTU, TCP MSS & OSPF L3 MTU Report (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        f"- **Overlay Paths:** {report.paths_evaluated} | **OSPF Underlay Links:** {report.ospf_links_evaluated}",
        f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, WARN={report.counts_by_severity.get('WARN', 0)}",
    ]
    if report.path_summaries:
        lines.extend([
            "",
            "## Overlay Path MTU & TCP MSS Summary",
            "",
            "| Path | Encap | Outer/Inner | Underlay MTU | Overhead | Inner PMTU | Max Safe MSS | Configured MSS | Margin | Status |",
            "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
        ])
        for p in report.path_summaries:
            lines.append(
                f"| `{p.path_name}` | `{p.encap_type}` | IPv{p.outer_ip_version}/IPv{p.inner_ip_version} | "
                f"{p.effective_underlay_mtu}B | {p.encap_overhead_bytes}B | {p.calculated_inner_pmtu}B | "
                f"{p.max_safe_tcp_mss}B | {p.configured_tcp_mss} | {p.mss_margin_bytes} | `{p.status}` |"
            )

    if report.ospf_summaries:
        lines.extend([
            "",
            "## OSPF Underlay MTU Summary",
            "",
            "| Link | Endpoints | A MTU | B MTU | mtu-ignore | State | Status |",
            "| --- | --- | --- | --- | --- | --- | --- |",
        ])
        for o in report.ospf_summaries:
            lines.append(
                f"| `{o.link_name}` | `{o.a_router}<->{o.b_router}` | {o.a_l3_mtu}B | {o.b_l3_mtu}B | "
                f"`{o.mtu_ignore_any}` | `{o.ospf_state}` | `{o.status}` |"
            )

    if not report.findings:
        lines.extend(["", "All overlay path MTUs, TCP MSS clamping margins, PMTUD rules, and OSPF L3 MTUs passed."])
        return "\n".join(lines)

    lines.extend([
        "",
        "## Findings",
        "",
        "| Severity | Scope | Subject | Category | Observed | Expected | Message |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for f in report.findings:
        lines.append(
            f"| `{f.severity}` | `{f.scope}` | `{f.subject}` | `{f.category}` | "
            f"`{f.observed}` | `{f.expected}` | {f.message} |"
        )
    return "\n".join(lines)


def render_cli(report: MtuMssAuditReport) -> str:
    """Render concise terminal CLI summary."""
    lines = [
        f"MTU/MSS/PMTUD & OSPF MTU Auditor | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"Paths: {report.paths_evaluated} | OSPF Links: {report.ospf_links_evaluated} | CRITICAL={report.counts_by_severity.get('CRITICAL', 0)} | WARN={report.counts_by_severity.get('WARN', 0)}",
        "-" * 96,
    ]
    for p in report.path_summaries:
        lines.append(
            f"  [{p.status:<8}] {p.path_name:<22} {p.encap_type:<14} (v{p.outer_ip_version}->v{p.inner_ip_version}) "
            f"underlay={p.effective_underlay_mtu} ovh={p.encap_overhead_bytes} pmtu={p.calculated_inner_pmtu} "
            f"max_mss={p.max_safe_tcp_mss} cfg_mss={p.configured_tcp_mss}"
        )
    for o in report.ospf_summaries:
        lines.append(
            f"  [{o.status:<8}] OSPF {o.link_name:<18} {o.a_l3_mtu} vs {o.b_l3_mtu} mtu_ignore={o.mtu_ignore_any} state={o.ospf_state}"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.scope} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All MTU, TCP MSS, PMTUD, and OSPF underlay MTU baselines passed.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Compute exact path MTU across GRE/VXLAN/IPsec/GRE-over-IPsec (IPv4/IPv6), audit TCP MSS margins, and flag OSPF L3 MTU mismatches."
    )
    parser.add_argument("input_pos", nargs="?", type=Path, help="Optional positional path to JSON snapshot.")
    parser.add_argument(
        "-i",
        "--input",
        dest="input_opt",
        type=Path,
        help=f"Path to MTU/MSS JSON snapshot (default: {base_dir / 'sample_input.json'}).",
    )
    parser.add_argument("--format", choices=("cli", "md", "json"), default="cli", help="Output format (default: cli).")
    parser.add_argument("--out", "--output", dest="out", type=Path, help="Optional output file path.")
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="WARNING",
        help="Structured stderr log level (default: WARNING).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)
    target = args.input_opt or args.input_pos or (Path(__file__).resolve().parent / "sample_input.json")

    try:
        doc = load_input(target)
    except MtuMssInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = audit_mtu_mss(doc)
    LOGGER.info("Evaluated %d overlay paths and %d OSPF links -> status=%s exit=%d", report.paths_evaluated, report.ospf_links_evaluated, report.status, report.exit_code)

    if args.format == "json":
        rendered = render_json(report)
    elif args.format == "md":
        rendered = render_markdown(report)
    else:
        rendered = render_cli(report)

    try:
        if args.out:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            args.out.write_text(rendered + "\n", encoding="utf-8")
        else:
            print(rendered)
    except OSError as exc:
        LOGGER.error("Failed writing report '%s': %s", args.out, exc)
        return 2

    return report.exit_code


if __name__ == "__main__":
    raise SystemExit(main())
