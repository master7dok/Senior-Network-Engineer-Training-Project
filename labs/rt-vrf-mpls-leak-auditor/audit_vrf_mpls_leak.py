#!/usr/bin/env python3
"""MPLS L3VPN VRF Route-Target Leak, RD Uniqueness, PHP EXP QoS & LDP-IGP Auditor (stdlib only).

Validates:
- RFC 4364 VRF Route Distinguisher (RD) syntax and per-PE / cross-VRF uniqueness
- Prohibited Route-Target (RT) cross-zone leaks (e.g., GUEST/IOT importing PCI/CORP)
- MPLS Penultimate Hop Popping (explicit-null vs implicit-null) QoS EXP preservation
- LDP / targeted-LDP session health against exact /32 IGP loopback reachability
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

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("rt_vrf_mpls_leak_auditor")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
ASN_COLON_NUM_RE = re.compile(r"^(\d+):(\d+)$")
VALID_PHP_MODES = frozenset({"explicit-null", "implicit-null"})
VALID_QOS_MODES = frozenset({"uniform", "pipe", "short-pipe"})

DEFAULT_PROHIBITED_ZONE_PAIRS: frozenset[tuple[str, str]] = frozenset({
    ("GUEST", "PCI"),
    ("GUEST", "CORP"),
    ("GUEST", "PROD"),
    ("IOT", "PCI"),
    ("IOT", "CORP"),
    ("IOT", "PROD"),
    ("PCI", "CORP"),
    ("PCI", "GUEST"),
    ("PCI", "IOT"),
    ("CORP", "GUEST"),
    ("CORP", "IOT"),
})


class VrfMplsInputError(ValueError):
    """Raised when VRF/MPLS snapshot input fails file or schema validation."""


@dataclass(frozen=True)
class VrfMplsFinding:
    """Single VRF RD, Route-Target leak, PHP QoS, or LDP/IGP finding."""

    severity: str
    category: str
    scope: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class VrfSummary:
    """Evaluated summary for one PE VRF instance."""

    pe_router: str
    vrf_name: str
    security_zone: str
    rd: str
    status: str
    export_rts: list[str]
    import_rts: list[str]
    route_utilization_pct: float | None


@dataclass(frozen=True)
class LdpSummary:
    """Evaluated summary for one LDP / targeted-LDP session."""

    session_key: str
    session_type: str
    ldp_state: str
    igp_rib_prefix: str
    igp_reachable: bool
    ldp_igp_sync_enabled: bool
    status: str


@dataclass(frozen=True)
class VrfMplsAuditReport:
    """Aggregated VRF RD/RT, MPLS PHP QoS, and LDP/IGP audit report."""

    site: str
    collected_utc: str
    status: str
    exit_code: int
    vrfs_evaluated: int
    php_nodes_evaluated: int
    ldp_sessions_evaluated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    vrf_summaries: list[VrfSummary]
    ldp_summaries: list[LdpSummary]
    findings: list[VrfMplsFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _is_valid_rd_or_rt(value: str) -> bool:
    raw = value.strip()
    if ":" not in raw:
        return False
    left, right = raw.split(":", 1)
    if not right.isdigit():
        return False
    num = int(right)
    if left.isdigit():
        asn = int(left)
        # Type 0 (2-byte ASN : 4-byte num) or Type 2 (4-byte ASN : 2-byte num)
        if asn <= 65535 and num <= 4294967295:
            return True
        if asn <= 4294967295 and num <= 65535:
            return True
        return False
    try:
        ipaddress.IPv4Address(left)
        return num <= 65535
    except ipaddress.AddressValueError:
        return False


def _require_int(value: Any, field_name: str, minimum: int | None = None, maximum: int | None = None) -> int:
    if isinstance(value, bool) or not isinstance(value, int):
        raise VrfMplsInputError(f"Field '{field_name}' must be an integer, got {type(value).__name__}.")
    if minimum is not None and value < minimum:
        raise VrfMplsInputError(f"Field '{field_name}' must be >= {minimum}, got {value}.")
    if maximum is not None and value > maximum:
        raise VrfMplsInputError(f"Field '{field_name}' must be <= {maximum}, got {value}.")
    return value


def _validate_vrf(vrf: Any, idx: int) -> dict[str, Any]:
    if not isinstance(vrf, dict):
        raise VrfMplsInputError(f"vrfs[{idx}] must be a JSON object.")
    pe = str(vrf.get("pe_router", "")).strip()
    name = str(vrf.get("vrf_name", "")).strip()
    zone = str(vrf.get("security_zone", "")).strip().upper()
    rd = str(vrf.get("rd", "")).strip()
    if not pe or not name or not zone or not rd:
        raise VrfMplsInputError(f"vrfs[{idx}] requires non-empty 'pe_router', 'vrf_name', 'security_zone', and 'rd'.")
    if not isinstance(vrf.get("export_rts", []), list) or not isinstance(vrf.get("import_rts", []), list):
        raise VrfMplsInputError(f"VRF {pe}:{name} 'export_rts' and 'import_rts' must be lists.")
    if vrf.get("max_routes") is not None:
        _require_int(vrf["max_routes"], f"{pe}:{name}.max_routes", minimum=1)
    if vrf.get("current_routes") is not None:
        _require_int(vrf["current_routes"], f"{pe}:{name}.current_routes", minimum=0)
    return vrf


def _validate_php(node: Any, idx: int) -> dict[str, Any]:
    if not isinstance(node, dict):
        raise VrfMplsInputError(f"mpls_php_qos[{idx}] must be a JSON object.")
    pe = str(node.get("pe_router", "")).strip()
    php = str(node.get("php_mode", "")).strip().lower()
    qos = str(node.get("pipe_or_short_pipe_qos_mode", "short-pipe")).strip().lower()
    if not pe:
        raise VrfMplsInputError(f"mpls_php_qos[{idx}] missing 'pe_router'.")
    if php not in VALID_PHP_MODES:
        raise VrfMplsInputError(f"mpls_php_qos[{idx}] ({pe}) invalid php_mode '{php}'; expected one of {sorted(VALID_PHP_MODES)}.")
    if qos not in VALID_QOS_MODES:
        raise VrfMplsInputError(f"mpls_php_qos[{idx}] ({pe}) invalid QoS mode '{qos}'.")
    return node


def _validate_ldp(sess: Any, idx: int) -> dict[str, Any]:
    if not isinstance(sess, dict):
        raise VrfMplsInputError(f"ldp_sessions[{idx}] must be a JSON object.")
    l_rtr = str(sess.get("local_router", "")).strip()
    p_rtr = str(sess.get("peer_router", "")).strip()
    if not l_rtr or not p_rtr:
        raise VrfMplsInputError(f"ldp_sessions[{idx}] requires 'local_router' and 'peer_router'.")
    for fld in ("local_lsr_id", "peer_lsr_id"):
        if sess.get(fld) is not None:
            try:
                ipaddress.IPv4Address(str(sess[fld]).strip())
            except ipaddress.AddressValueError as exc:
                raise VrfMplsInputError(f"ldp_sessions[{idx}] invalid IPv4 '{fld}': {exc}") from exc
    pref = str(sess.get("igp_rib_prefix", "")).strip()
    if pref:
        try:
            ipaddress.IPv4Network(pref, strict=False)
        except (ipaddress.AddressValueError, ipaddress.NetmaskValueError) as exc:
            raise VrfMplsInputError(f"ldp_sessions[{idx}] invalid 'igp_rib_prefix' '{pref}': {exc}") from exc
    if sess.get("igp_prefix_length") is not None:
        _require_int(sess["igp_prefix_length"], f"ldp_sessions[{idx}].igp_prefix_length", minimum=0, maximum=32)
    return sess


def load_input(path: Path) -> dict[str, Any]:
    """Load and strictly validate VRF/MPLS audit JSON snapshot."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise VrfMplsInputError(f"Unable to read '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise VrfMplsInputError(f"Malformed JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise VrfMplsInputError("Snapshot root must be a JSON object.")

    vrfs = doc.get("vrfs", [])
    phps = doc.get("mpls_php_qos", [])
    ldps = doc.get("ldp_sessions", [])
    if not isinstance(vrfs, list) or not isinstance(phps, list) or not isinstance(ldps, list):
        raise VrfMplsInputError("Fields 'vrfs', 'mpls_php_qos', and 'ldp_sessions' must be lists.")
    if not vrfs and not phps and not ldps:
        raise VrfMplsInputError("Snapshot must contain at least one VRF, PHP QoS, or LDP entry.")

    return {
        "metadata": doc.get("metadata") if isinstance(doc.get("metadata"), dict) else {},
        "prohibited_zone_pairs": doc.get("prohibited_zone_pairs"),
        "vrfs": [_validate_vrf(v, i) for i, v in enumerate(vrfs)],
        "mpls_php_qos": [_validate_php(p, i) for i, p in enumerate(phps)],
        "ldp_sessions": [_validate_ldp(l, i) for i, l in enumerate(ldps)],
    }


def audit_vrf_mpls_leak(doc: dict[str, Any]) -> VrfMplsAuditReport:
    """Audit VRF RD uniqueness, cross-zone RT leaks, MPLS PHP EXP QoS, and LDP/IGP parity."""
    findings: list[VrfMplsFinding] = []
    vrfs: list[dict[str, Any]] = doc["vrfs"]

    custom_pairs = doc.get("prohibited_zone_pairs")
    if isinstance(custom_pairs, list):
        prohibited_pairs = {
            (str(pair[0]).upper(), str(pair[1]).upper())
            for pair in custom_pairs
            if isinstance(pair, list) and len(pair) == 2
        }
    else:
        prohibited_pairs = set(DEFAULT_PROHIBITED_ZONE_PAIRS)

    # Index RDs and exported RTs
    pe_rd_map: dict[tuple[str, str], list[str]] = defaultdict(list)
    global_rd_vrfs: dict[str, set[str]] = defaultdict(set)
    global_rd_pes: dict[str, list[tuple[str, str]]] = defaultdict(list)
    rt_exporters: dict[str, list[tuple[str, str, str]]] = defaultdict(list)

    for vrf in vrfs:
        pe = str(vrf["pe_router"]).strip()
        vname = str(vrf["vrf_name"]).strip()
        zone = str(vrf["security_zone"]).strip().upper()
        rd = str(vrf["rd"]).strip()

        if not _is_valid_rd_or_rt(rd):
            findings.append(
                VrfMplsFinding(
                    severity="CRITICAL",
                    category="VRF_MALFORMED_RD",
                    scope=f"{pe}:{vname}",
                    subject="rd",
                    observed=rd,
                    expected="RFC 4364 ASN:NN or IPv4:NN",
                    message=f"VRF {pe}:{vname} uses invalid Route Distinguisher '{rd}'.",
                    remediation="Configure `rd <loopback-ip>:<vrf-id>` or `<asn>:<vrf-id>`.",
                )
            )
        else:
            pe_rd_map[(pe, rd)].append(vname)
            global_rd_vrfs[rd].add(vname)
            global_rd_pes[rd].append((pe, vname))

        for rt in vrf.get("export_rts", []):
            rt_s = str(rt).strip()
            if not _is_valid_rd_or_rt(rt_s):
                findings.append(
                    VrfMplsFinding(
                        severity="CRITICAL",
                        category="VRF_MALFORMED_ROUTE_TARGET",
                        scope=f"{pe}:{vname}",
                        subject=f"export-rt-{rt_s}",
                        observed=rt_s,
                        expected="RFC 4364 ASN:NN or IPv4:NN",
                        message=f"Malformed export Route-Target '{rt_s}' on {pe}:{vname}.",
                        remediation="Correct `route-target export` format.",
                    )
                )
            else:
                rt_exporters[rt_s].append((pe, vname, zone))

    # RD uniqueness rules
    for (pe, rd), vnames in sorted(pe_rd_map.items()):
        if len(vnames) > 1:
            findings.append(
                VrfMplsFinding(
                    severity="CRITICAL",
                    category="VRF_DUPLICATE_RD_ON_PE",
                    scope=pe,
                    subject=f"rd-{rd}",
                    observed=vnames,
                    expected="1 VRF per RD per PE router",
                    message=f"PE '{pe}' assigns identical RD '{rd}' to multiple local VRFs {vnames}; VPNv4 prefix space collides.",
                    remediation="Assign a unique RD per VRF per PE (`<pe-loopback>:<vrf-id>`).",
                )
            )

    for rd, vset in sorted(global_rd_vrfs.items()):
        if len(vset) > 1:
            findings.append(
                VrfMplsFinding(
                    severity="CRITICAL",
                    category="VRF_RD_COLLISION_ACROSS_DIFFERENT_VRFS",
                    scope="vpnv4-global",
                    subject=f"rd-{rd}",
                    observed=sorted(vset),
                    expected="distinct RD per distinct VRF tenant",
                    message=f"RD '{rd}' is reused across distinct VRFs {sorted(vset)}, causing MP-BGP RR path-selection cross-contamination.",
                    remediation="Allocate non-overlapping RDs per tenant and per PE.",
                )
            )
        elif len(global_rd_pes[rd]) > 1:
            pes = [p for p, _ in global_rd_pes[rd]]
            vname = next(iter(vset))
            findings.append(
                VrfMplsFinding(
                    severity="WARN",
                    category="VRF_SHARED_RD_HIDES_MULTIPATH_PATHS",
                    scope=f"vrf-{vname}",
                    subject=f"rd-{rd}",
                    observed=f"shared across PEs {pes}",
                    expected="unique per-PE RD (<pe-loopback>:<id>) for BGP PIC / multipath",
                    message=f"VRF '{vname}' shares identical RD '{rd}' across PEs {pes}; Route Reflectors hide secondary PE paths unless Add-Path is active.",
                    remediation="Use per-PE unique RDs (`<loopback_ip>:<vrf_num>`) to enable BGP PIC Edge and eiBGP multipath.",
                )
            )

    # Cross-zone RT leak & route limits
    for vrf in vrfs:
        pe = str(vrf["pe_router"]).strip()
        vname = str(vrf["vrf_name"]).strip()
        zone = str(vrf["security_zone"]).strip().upper()
        approved_leak = bool(vrf.get("approved_firewall_leak", False))
        import_map = str(vrf.get("import_map", "") or "").strip()

        for rt in vrf.get("import_rts", []):
            rt_s = str(rt).strip()
            if not _is_valid_rd_or_rt(rt_s):
                findings.append(
                    VrfMplsFinding(
                        severity="CRITICAL",
                        category="VRF_MALFORMED_ROUTE_TARGET",
                        scope=f"{pe}:{vname}",
                        subject=f"import-rt-{rt_s}",
                        observed=rt_s,
                        expected="RFC 4364 ASN:NN or IPv4:NN",
                        message=f"Malformed import Route-Target '{rt_s}' on {pe}:{vname}.",
                        remediation="Correct `route-target import` format.",
                    )
                )
                continue

            for exp_pe, exp_vrf, exp_zone in rt_exporters.get(rt_s, []):
                if exp_zone == zone:
                    continue
                is_prohibited = (zone, exp_zone) in prohibited_pairs or (exp_zone, zone) in prohibited_pairs
                if is_prohibited and not approved_leak:
                    findings.append(
                        VrfMplsFinding(
                            severity="CRITICAL",
                            category="PROHIBITED_VRF_RT_CROSS_ZONE_LEAK",
                            scope=f"{pe}:{vname}",
                            subject=f"import-rt-{rt_s}",
                            observed=f"zone={zone} imports RT {rt_s} from {exp_pe}:{exp_vrf} (zone={exp_zone})",
                            expected=f"strict isolation between {zone} and {exp_zone}",
                            message=(
                                f"VRF {pe}:{vname} ({zone}) imports Route-Target {rt_s} exported by {exp_pe}:{exp_vrf} ({exp_zone}), "
                                "bypassing firewall segmentation."
                            ),
                            remediation=f"Remove `route-target import {rt_s}` from VRF {vname} and inspect VPNv4 table via `show bgp vpnv4 unicast vrf {vname}`.",
                        )
                    )
                elif approved_leak and not import_map:
                    findings.append(
                        VrfMplsFinding(
                            severity="WARN",
                            category="VRF_UNFILTERED_APPROVED_ROUTE_LEAK",
                            scope=f"{pe}:{vname}",
                            subject=f"import-rt-{rt_s}",
                            observed=f"approved_leak=True, import_map=none (from {exp_zone})",
                            expected="explicit `import map <prefix-filtered-rm>`",
                            message=f"Approved cross-zone RT import {rt_s} from {exp_zone} lacks an `import map` prefix filter.",
                            remediation="Attach a strict prefix-list `import map` allowing only intended service VIPs.",
                        )
                    )

        max_r = vrf.get("max_routes")
        cur_r = vrf.get("current_routes")
        if max_r is not None and cur_r is not None:
            pct = (float(cur_r) / float(max_r)) * 100.0
            if pct >= 100.0:
                findings.append(
                    VrfMplsFinding(
                        severity="CRITICAL",
                        category="VRF_MAXIMUM_ROUTES_EXCEEDED",
                        scope=f"{pe}:{vname}",
                        subject="maximum-routes",
                        observed=f"{cur_r}/{max_r} ({pct:.1f}%)",
                        expected="< 85% of maximum-routes limit",
                        message=f"VRF {pe}:{vname} exceeded `maximum routes` ({cur_r}/{max_r}); new VPNv4 prefixes are dropped.",
                        remediation="Inspect leaked prefixes or raise `maximum routes` after capacity review.",
                    )
                )
            elif pct >= 85.0:
                findings.append(
                    VrfMplsFinding(
                        severity="WARN",
                        category="VRF_MAXIMUM_ROUTES_NEAR_LIMIT",
                        scope=f"{pe}:{vname}",
                        subject="maximum-routes",
                        observed=f"{cur_r}/{max_r} ({pct:.1f}%)",
                        expected="< 85% of maximum-routes limit",
                        message=f"VRF {pe}:{vname} reached {pct:.1f}% of `maximum routes` threshold.",
                        remediation="Audit prefix growth and adjust warning/max thresholds proactively.",
                    )
                )

    # MPLS PHP EXP QoS rules
    for php_node in doc["mpls_php_qos"]:
        pe = str(php_node["pe_router"]).strip()
        php_mode = str(php_node["php_mode"]).strip().lower()
        qos_req = bool(php_node.get("qos_exp_preservation_required", False))
        qos_mode = str(php_node.get("pipe_or_short_pipe_qos_mode", "short-pipe")).strip().lower()

        if qos_req and php_mode == "implicit-null":
            findings.append(
                VrfMplsFinding(
                    severity="CRITICAL",
                    category="MPLS_IMPLICIT_NULL_PHP_BREAKS_EXP_QOS",
                    scope=pe,
                    subject="php-qos",
                    observed=f"php_mode=implicit-null, qos_exp_required=True, qos_mode={qos_mode}",
                    expected="mpls ldp explicit-null for end-to-end EXP QoS preservation",
                    message=(
                        f"PE '{pe}' uses `implicit-null` PHP while Pipe/Short-Pipe EXP QoS preservation is required; "
                        "penultimate P router pops the transport label and discards core EXP class markings before egress PE queueing."
                    ),
                    remediation="Enable `mpls ldp explicit-null` (label 0) on egress PEs so core EXP bits survive to egress PE QoS.",
                )
            )
        elif php_mode == "explicit-null" and qos_mode == "uniform":
            findings.append(
                VrfMplsFinding(
                    severity="WARN",
                    category="MPLS_EXPLICIT_NULL_QOS_MODE_REVIEW",
                    scope=pe,
                    subject="php-qos",
                    observed="php_mode=explicit-null, qos_mode=uniform",
                    expected="pipe/short-pipe QoS with explicit-null or implicit-null with uniform",
                    message=f"PE '{pe}' advertises `explicit-null` while using `uniform` QoS model; verify whether EXP->DSCP rewrite makes label 0 redundant.",
                    remediation="Confirm egress queueing policy expects Short-Pipe/Pipe or Uniform DiffServ tunneling.",
                )
            )

    # LDP / Targeted-LDP vs IGP /32 Loopback reachability
    ldp_summaries: list[LdpSummary] = []
    for sess in doc["ldp_sessions"]:
        l_rtr = str(sess["local_router"]).strip()
        p_rtr = str(sess["peer_router"]).strip()
        s_type = str(sess.get("session_type", "direct")).strip().lower()
        state = str(sess.get("ldp_state", "Operational")).strip()
        prefix = str(sess.get("igp_rib_prefix", f"{sess.get('peer_lsr_id', '0.0.0.0')}/32")).strip()
        plen = int(sess.get("igp_prefix_length", ipaddress.IPv4Network(prefix, strict=False).prefixlen))
        igp_ok = bool(sess.get("igp_reachable", True))
        sync_ok = bool(sess.get("ldp_igp_sync_enabled", True))
        prot_ok = bool(sess.get("session_protection_enabled", True))
        key = f"{l_rtr}<->{p_rtr}"
        sess_findings: list[VrfMplsFinding] = []

        if not igp_ok:
            sess_findings.append(
                VrfMplsFinding(
                    severity="CRITICAL",
                    category="LDP_PEER_LOOPBACK_UNREACHABLE_IN_IGP",
                    scope=key,
                    subject="igp-reachability",
                    observed=f"igp_reachable=False ({prefix})",
                    expected=f"IGP reachable /32 for {prefix}",
                    message=f"LDP peer loopback {prefix} is unreachable in the IGP RIB; targeted/LDP session and LSP forwarding blackhole.",
                    remediation="Advertise PE Loopback0 `/32` in OSPF/IS-IS and verify `show ip route <peer-lsr-id>`.",
                )
            )
        elif plen != 32:
            sess_findings.append(
                VrfMplsFinding(
                    severity="CRITICAL",
                    category="LDP_IGP_LOOPBACK_NOT_SLASH_32",
                    scope=key,
                    subject="igp-prefix-length",
                    observed=f"igp_rib={prefix} (/{plen})",
                    expected="exact /32 host route in IGP RIB",
                    message=(
                        f"IGP RIB learns peer LSR ID via /{plen} ({prefix}) instead of exact `/32`; "
                        "LDP binds FECs for `/32` while FIB has a summary/non-32 mask, breaking MPLS label imposition."
                    ),
                    remediation="Set `ip ospf network point-to-point` on Loopback0 or stop summarizing `/32` PE loopbacks across areas.",
                )
            )

        if state != "Operational":
            sess_findings.append(
                VrfMplsFinding(
                    severity="CRITICAL",
                    category="LDP_SESSION_DOWN",
                    scope=key,
                    subject="ldp-state",
                    observed=state,
                    expected="Operational",
                    message=f"LDP ({s_type}) session {key} is '{state}'; MPLS VPN traffic drops at label lookup.",
                    remediation="Check TCP/646 connectivity, `mpls ldp router-id Loopback0 force`, and MD5 auth.",
                )
            )

        if not sync_ok:
            sess_findings.append(
                VrfMplsFinding(
                    severity="WARN",
                    category="LDP_IGP_SYNC_DISABLED_BLACKHOLE_RISK",
                    scope=key,
                    subject="ldp-igp-sync",
                    observed="ldp_igp_sync=False",
                    expected="ldp_igp_sync=True",
                    message=f"LDP-IGP Synchronization is disabled on {key}; IGP reconvergence before LDP label binding blackholes L3VPN flows.",
                    remediation="Configure `mpls ldp sync` under OSPF/IS-IS.",
                )
            )

        if not prot_ok:
            sess_findings.append(
                VrfMplsFinding(
                    severity="WARN",
                    category="LDP_SESSION_PROTECTION_DISABLED",
                    scope=key,
                    subject="session-protection",
                    observed="session_protection=False",
                    expected="mpls ldp session protection enabled",
                    message=f"LDP session protection is disabled on {key}; brief link flaps purge remote label bindings.",
                    remediation="Enable `mpls ldp session protection` for faster post-flap label retention.",
                )
            )

        findings.extend(sess_findings)
        sc = Counter(f.severity for f in sess_findings)
        s_status = "CRITICAL" if sc.get("CRITICAL", 0) > 0 else ("WARN" if sc.get("WARN", 0) > 0 else "HEALTHY")
        ldp_summaries.append(
            LdpSummary(
                session_key=key,
                session_type=s_type,
                ldp_state=state,
                igp_rib_prefix=prefix,
                igp_reachable=igp_ok,
                ldp_igp_sync_enabled=sync_ok,
                status=s_status,
            )
        )

    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.scope, f.category, f.subject))

    vrf_summaries: list[VrfSummary] = []
    for vrf in vrfs:
        pe = str(vrf["pe_router"]).strip()
        vname = str(vrf["vrf_name"]).strip()
        zone = str(vrf["security_zone"]).strip().upper()
        rd = str(vrf["rd"]).strip()
        scope_id = f"{pe}:{vname}"
        rel = [
            f for f in findings
            if f.scope in (scope_id, pe, f"vrf-{vname}", "vpnv4-global")
        ]
        vc = Counter(f.severity for f in rel)
        v_status = "CRITICAL" if vc.get("CRITICAL", 0) > 0 else ("WARN" if vc.get("WARN", 0) > 0 else "HEALTHY")
        max_r = vrf.get("max_routes")
        cur_r = vrf.get("current_routes")
        util = round((float(cur_r) / float(max_r)) * 100.0, 1) if (max_r is not None and cur_r is not None) else None
        vrf_summaries.append(
            VrfSummary(
                pe_router=pe,
                vrf_name=vname,
                security_zone=zone,
                rd=rd,
                status=v_status,
                export_rts=[str(x) for x in vrf.get("export_rts", [])],
                import_rts=[str(x) for x in vrf.get("import_rts", [])],
                route_utilization_pct=util,
            )
        )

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
    return VrfMplsAuditReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        status=status,
        exit_code=exit_code,
        vrfs_evaluated=len(vrf_summaries),
        php_nodes_evaluated=len(doc["mpls_php_qos"]),
        ldp_sessions_evaluated=len(ldp_summaries),
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        vrf_summaries=vrf_summaries,
        ldp_summaries=ldp_summaries,
        findings=findings,
    )


def render_json(report: VrfMplsAuditReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: VrfMplsAuditReport) -> str:
    """Render Markdown VRF & MPLS audit report."""
    lines = [
        f"# VRF Route-Target Leak, RD, MPLS PHP QoS & LDP Audit Report (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        f"- **VRFs:** {report.vrfs_evaluated} | **PHP Nodes:** {report.php_nodes_evaluated} | **LDP Sessions:** {report.ldp_sessions_evaluated}",
        f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, WARN={report.counts_by_severity.get('WARN', 0)}",
    ]
    if report.vrf_summaries:
        lines.extend([
            "",
            "## VRF Summary",
            "",
            "| PE | VRF | Zone | RD | Export RTs | Import RTs | Route Util | Status |",
            "| --- | --- | --- | --- | --- | --- | --- | --- |",
        ])
        for v in report.vrf_summaries:
            lines.append(
                f"| `{v.pe_router}` | `{v.vrf_name}` | `{v.security_zone}` | `{v.rd}` | "
                f"`{','.join(v.export_rts)}` | `{','.join(v.import_rts)}` | {v.route_utilization_pct}% | `{v.status}` |"
            )

    if report.ldp_summaries:
        lines.extend([
            "",
            "## LDP & IGP Loopback Summary",
            "",
            "| Session | Type | LDP State | IGP Prefix | Reachable | LDP-IGP Sync | Status |",
            "| --- | --- | --- | --- | --- | --- | --- |",
        ])
        for s in report.ldp_summaries:
            lines.append(
                f"| `{s.session_key}` | `{s.session_type}` | `{s.ldp_state}` | `{s.igp_rib_prefix}` | "
                f"`{s.igp_reachable}` | `{s.ldp_igp_sync_enabled}` | `{s.status}` |"
            )

    if not report.findings:
        lines.extend(["", "All VRF RD/RT boundaries, PHP EXP QoS policies, and LDP/IGP loopback checks passed."])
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


def render_cli(report: VrfMplsAuditReport) -> str:
    """Render concise terminal CLI summary."""
    lines = [
        f"VRF & MPLS Leak Auditor | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"VRFs: {report.vrfs_evaluated} | PHP Nodes: {report.php_nodes_evaluated} | LDP: {report.ldp_sessions_evaluated} | CRITICAL={report.counts_by_severity.get('CRITICAL', 0)} | WARN={report.counts_by_severity.get('WARN', 0)}",
        "-" * 96,
    ]
    for v in report.vrf_summaries:
        lines.append(
            f"  [{v.status:<8}] VRF {v.pe_router}:{v.vrf_name:<12} zone={v.security_zone:<6} rd={v.rd:<16} util={v.route_utilization_pct}%"
        )
    for s in report.ldp_summaries:
        lines.append(
            f"  [{s.status:<8}] LDP {s.session_key:<20} type={s.session_type:<8} state={s.ldp_state:<11} igp={s.igp_rib_prefix}"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.scope} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All VRF RD/RT, MPLS PHP QoS, and LDP/IGP loopback baselines passed.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Audit VRF RD uniqueness, cross-zone Route-Target leaks, MPLS explicit/implicit-null EXP QoS, and LDP/IGP /32 parity."
    )
    parser.add_argument("input_pos", nargs="?", type=Path, help="Optional positional path to JSON snapshot.")
    parser.add_argument(
        "-i",
        "--input",
        dest="input_opt",
        type=Path,
        help=f"Path to VRF/MPLS JSON snapshot (default: {base_dir / 'sample_input.json'}).",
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
    except VrfMplsInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = audit_vrf_mpls_leak(doc)
    LOGGER.info("Evaluated %d VRFs and %d LDP sessions -> status=%s exit=%d", report.vrfs_evaluated, report.ldp_sessions_evaluated, report.status, report.exit_code)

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
