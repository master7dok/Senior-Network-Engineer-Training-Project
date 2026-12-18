#!/usr/bin/env python3
"""IS-IS ISO NET, System-ID, Metric-Style, P2P/DIS, Overload-Bit & L2->L1 Leak Auditor (stdlib only).

Validates:
- ISO NET / NSAP syntax (e.g. 49.0001.1921.6800.1001.00) and NSEL=00 invariant
- Global System-ID uniqueness across the IS-IS routing domain
- metric-style wide consistency (rejects mixed narrow/wide blackholes)
- L1/L2 broadcast DIS vs point-to-point network-type, CLNS MTU (>=1497), and hello mismatches
- Sticky set-overload-bit and expired on-startup overload timers
- L2->L1 route leaking RFC 5302 Up/Down bit loop prevention
"""

from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
import re
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("rt_isis_area_leak_checker")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
NET_DOTTED_RE = re.compile(r"^[0-9a-fA-F]{2}(?:\.[0-9a-fA-F]{4})+\.[0-9a-fA-F]{2}$")
VALID_METRIC_STYLES = frozenset({"wide", "narrow", "transition"})
VALID_CIRCUIT_TYPES = frozenset({"level-1", "level-2", "level-1-2"})
VALID_NET_TYPES = frozenset({"point-to-point", "broadcast"})


class IsisInputError(ValueError):
    """Raised when IS-IS snapshot input fails file or schema validation."""


@dataclass(frozen=True)
class IsisFinding:
    """Single IS-IS topology, NET, adjacency, or L2->L1 leak finding."""

    severity: str
    category: str
    scope: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class IsisRouterSummary:
    """Evaluated summary for one IS-IS router."""

    router_name: str
    net: str
    area_id: str | None
    system_id: str | None
    level_capability: str
    metric_style: str
    overload_bit_mode: str
    status: str
    interfaces_checked: int
    leaks_checked: int


@dataclass(frozen=True)
class IsisAuditReport:
    """Aggregated IS-IS area, NET, adjacency, and L2->L1 leak report."""

    site: str
    collected_utc: str
    status: str
    exit_code: int
    routers_evaluated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    router_summaries: list[IsisRouterSummary]
    findings: list[IsisFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_int(value: Any, field_name: str, minimum: int | None = None) -> int:
    if isinstance(value, bool) or not isinstance(value, int):
        raise IsisInputError(f"Field '{field_name}' must be an integer, got {type(value).__name__}.")
    if minimum is not None and value < minimum:
        raise IsisInputError(f"Field '{field_name}' must be >= {minimum}, got {value}.")
    return value


def parse_iso_net(net_str: str) -> tuple[bool, str | None, str | None, str | None, str | None]:
    """Parse ISO NSAP/NET address into (syntax_ok, afi, area_id, system_id, nsel)."""
    raw = net_str.strip().lower()
    if not NET_DOTTED_RE.match(raw):
        return False, None, None, None, None
    hex_only = raw.replace(".", "")
    # ISO NSAP length is 8 to 20 bytes (16 to 40 hex chars)
    if len(hex_only) < 16 or len(hex_only) > 40 or len(hex_only) % 2 != 0:
        return False, None, None, None, None
    nsel = hex_only[-2:]
    sys_hex = hex_only[-14:-2]
    area_hex = hex_only[:-14]
    if len(area_hex) < 2:
        return False, None, None, None, None
    afi = area_hex[:2]
    sys_id = f"{sys_hex[0:4]}.{sys_hex[4:8]}.{sys_hex[8:12]}"
    rest_area = area_hex[2:]
    area_chunks = [rest_area[i:i + 4] for i in range(0, len(rest_area), 4)]
    area_id = f"{afi}.{'.'.join(area_chunks)}" if rest_area else afi
    return True, afi, area_id, sys_id, nsel


def _validate_router(rtr: Any, idx: int) -> dict[str, Any]:
    if not isinstance(rtr, dict):
        raise IsisInputError(f"routers[{idx}] must be a JSON object.")
    name = str(rtr.get("router_name", "")).strip()
    if not name:
        raise IsisInputError(f"routers[{idx}] missing non-empty 'router_name'.")
    if not isinstance(rtr.get("net"), str) or not rtr["net"].strip():
        raise IsisInputError(f"Router '{name}' missing non-empty string 'net'.")
    metric_style = str(rtr.get("metric_style", "")).strip().lower()
    if metric_style not in VALID_METRIC_STYLES:
        raise IsisInputError(f"Router '{name}' invalid metric_style '{metric_style}'; expected one of {sorted(VALID_METRIC_STYLES)}.")
    cap = str(rtr.get("level_capability", "level-1-2")).strip().lower()
    if cap not in VALID_CIRCUIT_TYPES:
        raise IsisInputError(f"Router '{name}' invalid level_capability '{cap}'.")

    intfs = rtr.get("interfaces", [])
    if not isinstance(intfs, list):
        raise IsisInputError(f"Router '{name}' field 'interfaces' must be a list.")
    for i_idx, intf in enumerate(intfs):
        if not isinstance(intf, dict):
            raise IsisInputError(f"Router '{name}' interfaces[{i_idx}] must be an object.")
        if not str(intf.get("intf_name", "")).strip():
            raise IsisInputError(f"Router '{name}' interfaces[{i_idx}] missing 'intf_name'.")
        nt = str(intf.get("network_type", "point-to-point")).strip().lower()
        if nt not in VALID_NET_TYPES:
            raise IsisInputError(f"Router '{name}' interfaces[{i_idx}] invalid network_type '{nt}'.")
        ct = str(intf.get("circuit_type", cap)).strip().lower()
        if ct not in VALID_CIRCUIT_TYPES:
            raise IsisInputError(f"Router '{name}' interfaces[{i_idx}] invalid circuit_type '{ct}'.")
        _require_int(intf.get("clns_mtu", 1497), f"{name}.interfaces[{i_idx}].clns_mtu", minimum=512)
        _require_int(intf.get("hello_interval_sec", 10), f"{name}.interfaces[{i_idx}].hello_interval_sec", minimum=1)
        _require_int(intf.get("hello_multiplier", 3), f"{name}.interfaces[{i_idx}].hello_multiplier", minimum=1)

    leaks = rtr.get("route_leaking", [])
    if not isinstance(leaks, list):
        raise IsisInputError(f"Router '{name}' field 'route_leaking' must be a list.")
    for l_idx, lk in enumerate(leaks):
        if not isinstance(lk, dict) or not str(lk.get("prefix", "")).strip():
            raise IsisInputError(f"Router '{name}' route_leaking[{l_idx}] must include 'prefix'.")

    return rtr


def load_input(path: Path) -> dict[str, Any]:
    """Load and strictly validate IS-IS snapshot JSON."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise IsisInputError(f"Unable to read '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise IsisInputError(f"Malformed JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise IsisInputError("Snapshot root must be a JSON object.")
    routers = doc.get("routers")
    if not isinstance(routers, list) or not routers:
        raise IsisInputError("Snapshot must include a non-empty 'routers' list.")

    return {
        "metadata": doc.get("metadata") if isinstance(doc.get("metadata"), dict) else {},
        "routers": [_validate_router(r, i) for i, r in enumerate(routers)],
    }


def _levels_compatible(c1: str, c2: str) -> bool:
    s1 = {1, 2} if c1 == "level-1-2" else ({1} if c1 == "level-1" else {2})
    s2 = {1, 2} if c2 == "level-1-2" else ({1} if c2 == "level-1" else {2})
    return bool(s1 & s2)


def check_isis_area_leak(doc: dict[str, Any]) -> IsisAuditReport:
    """Evaluate IS-IS NETs, System-IDs, wide metrics, P2P/DIS, overload bits, and L2->L1 leaks."""
    findings: list[IsisFinding] = []
    routers_by_name: dict[str, dict[str, Any]] = {}
    parsed_nets: dict[str, tuple[str | None, str | None]] = {}
    sys_id_owners: dict[str, list[str]] = defaultdict(list)
    metric_styles: set[str] = set()

    for rtr in doc["routers"]:
        name = str(rtr["router_name"])
        routers_by_name[name] = rtr
        net_str = str(rtr["net"]).strip()
        ok, afi, area_id, sys_id, nsel = parse_iso_net(net_str)
        parsed_nets[name] = (area_id, sys_id)
        metric_styles.add(str(rtr["metric_style"]).strip().lower())

        if not ok:
            findings.append(
                IsisFinding(
                    severity="CRITICAL",
                    category="ISIS_MALFORMED_NET_FORMAT",
                    scope=name,
                    subject="net",
                    observed=net_str,
                    expected="49.xxxx.xxxx.xxxx.xxxx.00 (8-20 byte ISO NSAP ending in .00)",
                    message=f"Router '{name}' NET '{net_str}' violates ISO 10589 NSAP dotted format.",
                    remediation="Configure canonical NET e.g. `net 49.0001.1921.6800.1001.00`.",
                )
            )
        else:
            if nsel != "00":
                findings.append(
                    IsisFinding(
                        severity="CRITICAL",
                        category="ISIS_INVALID_NET_NSEL_NOT_ZERO",
                        scope=name,
                        subject="net-nsel",
                        observed=f"NSEL={nsel}",
                        expected="NSEL=00",
                        message=f"Router '{name}' NET '{net_str}' ends in '.{nsel}' instead of '.00' (Network Entity Title requires NSEL=00).",
                        remediation="Change final NSEL byte to `.00`.",
                    )
                )
            if afi != "49":
                findings.append(
                    IsisFinding(
                        severity="WARN",
                        category="ISIS_NON_PRIVATE_AFI",
                        scope=name,
                        subject="net-afi",
                        observed=f"AFI={afi}",
                        expected="AFI=49 (private enterprise NSAP)",
                        message=f"Router '{name}' uses non-private ISO AFI '{afi}' instead of standard private AFI 49.",
                        remediation="Verify whether external SP NSAP allocation requires AFI != 49, otherwise standardize on `49`.",
                    )
                )
            if sys_id:
                sys_id_owners[sys_id].append(name)

    for sys_id, owners in sorted(sys_id_owners.items()):
        if len(owners) > 1:
            findings.append(
                IsisFinding(
                    severity="CRITICAL",
                    category="ISIS_DUPLICATE_SYSTEM_ID",
                    scope=",".join(owners),
                    subject=f"system-id-{sys_id}",
                    observed=owners,
                    expected="1 unique System-ID per IS-IS router",
                    message=f"Duplicate IS-IS System-ID '{sys_id}' configured on routers {owners}; causes continuous LSP purge/regeneration storms.",
                    remediation="Assign a unique 6-byte System-ID derived from each router's Loopback0 IP.",
                )
            )

    if len(metric_styles) > 1 or "narrow" in metric_styles:
        if "narrow" in metric_styles:
            findings.append(
                IsisFinding(
                    severity="CRITICAL",
                    category="ISIS_METRIC_STYLE_MISMATCH",
                    scope="domain-wide",
                    subject="metric-style",
                    observed=sorted(metric_styles),
                    expected="['wide'] consistently across all routers",
                    message=(
                        f"IS-IS domain contains legacy narrow metrics ({sorted(metric_styles)}); "
                        "narrow TLV 2/128 routers fail to install TLV 22/135 wide routes and break TE/SR/IPv6."
                    ),
                    remediation="Migrate all routers via `metric-style transition` then standardize on `metric-style wide`.",
                )
            )
    if "transition" in metric_styles and "narrow" not in metric_styles:
        findings.append(
            IsisFinding(
                severity="WARN",
                category="ISIS_METRIC_STYLE_TRANSITION_LEFT_ACTIVE",
                scope="domain-wide",
                subject="metric-style",
                observed=sorted(metric_styles),
                expected="['wide']",
                message="IS-IS `metric-style transition` remains active, doubling LSP reachability TLVs unnecessarily.",
                remediation="Once narrow routers are retired, switch all routers to `metric-style wide`.",
            )
        )

    # Evaluate per-router overload-bit, interfaces, and L2->L1 route leaking
    checked_links: set[tuple[tuple[str, str], tuple[str, str]]] = set()
    broadcast_segments: dict[str, list[tuple[str, dict[str, Any]]]] = defaultdict(list)

    for rtr in doc["routers"]:
        name = str(rtr["router_name"])
        m_style = str(rtr["metric_style"]).strip().lower()
        cap = str(rtr.get("level_capability", "level-1-2")).strip().lower()

        ol_set = bool(rtr.get("overload_bit_set", False))
        ol_mode = str(rtr.get("overload_bit_mode", "none")).strip().lower()
        uptime_sec = int(rtr.get("uptime_sec", 0))
        ol_startup_sec = int(rtr.get("overload_on_startup_sec", 0))

        if ol_set and ol_mode == "sticky_permanent":
            findings.append(
                IsisFinding(
                    severity="CRITICAL",
                    category="ISIS_STICKY_OVERLOAD_BIT_ACTIVE",
                    scope=name,
                    subject="set-overload-bit",
                    observed="overload_bit_set=True (sticky_permanent)",
                    expected="none or bounded on-startup wait-for-bgp",
                    message=f"Router '{name}' has sticky permanent `set-overload-bit`, diverting all transit traffic away permanently.",
                    remediation="Remove `set-overload-bit` after maintenance or switch to `set-overload-bit on-startup wait-for-bgp`.",
                )
            )
        elif ol_set and ol_mode == "on_startup":
            if ol_startup_sec > 0 and uptime_sec > ol_startup_sec:
                findings.append(
                    IsisFinding(
                        severity="CRITICAL",
                        category="ISIS_OVERLOAD_BIT_EXPIRED_TIMER_STILL_SET",
                        scope=name,
                        subject="set-overload-bit",
                        observed=f"uptime={uptime_sec}s > on_startup={ol_startup_sec}s, bit_still_set=True",
                        expected="overload bit cleared once startup timer expires",
                        message=f"Router '{name}' overload bit remained stuck after `on-startup {ol_startup_sec}s` expired (or BGP never signaled ready).",
                        remediation="Inspect BGP convergence / `wait-for-bgp` state and clear stuck overload condition.",
                    )
                )
            else:
                findings.append(
                    IsisFinding(
                        severity="WARN",
                        category="ISIS_STARTUP_OVERLOAD_WAIT_ACTIVE",
                        scope=name,
                        subject="set-overload-bit",
                        observed=f"uptime={uptime_sec}s / startup_timer={ol_startup_sec}s",
                        expected="transient startup convergence only",
                        message=f"Router '{name}' currently suppresses transit via startup overload bit during convergence.",
                        remediation="Verify overload bit clears cleanly once BGP/LDP finish converging.",
                    )
                )

        for intf in rtr.get("interfaces", []):
            iname = str(intf["intf_name"])
            mtu = int(intf.get("clns_mtu", 1497))
            adj_state = str(intf.get("adjacency_state", "Up"))
            nt = str(intf.get("network_type", "point-to-point")).strip().lower()
            ct = str(intf.get("circuit_type", cap)).strip().lower()

            if mtu < 1497:
                findings.append(
                    IsisFinding(
                        severity="CRITICAL",
                        category="ISIS_MTU_BELOW_1497",
                        scope=name,
                        subject=iname,
                        observed=f"clns_mtu={mtu}",
                        expected="clns_mtu >= 1497",
                        message=f"Interface {name}:{iname} CLNS MTU {mtu} < 1497 cannot carry padded IS-IS IIH hellos.",
                        remediation="Raise L3/CLNS MTU to >= 1500 (1497 CLNS) or jumbo 9000.",
                    )
                )

            if adj_state != "Up":
                findings.append(
                    IsisFinding(
                        severity="CRITICAL",
                        category="ISIS_ADJACENCY_DOWN",
                        scope=name,
                        subject=iname,
                        observed=adj_state,
                        expected="Up",
                        message=f"IS-IS adjacency on {name}:{iname} is in state '{adj_state}'.",
                        remediation="Check `show isis neighbors detail` / `show clns interface` for MTU, area, or authentication mismatches.",
                    )
                )

            if nt == "broadcast" and intf.get("lan_segment"):
                broadcast_segments[str(intf["lan_segment"])].append((name, intf))

            peer_name = intf.get("peer_router")
            peer_intf_name = intf.get("peer_intf")
            if peer_name and peer_intf_name and peer_name in routers_by_name:
                pair_key = tuple(sorted([(name, iname), (str(peer_name), str(peer_intf_name))]))
                if pair_key not in checked_links:
                    checked_links.add(pair_key)
                    peer_rtr = routers_by_name[str(peer_name)]
                    peer_intf = next((pi for pi in peer_rtr.get("interfaces", []) if str(pi.get("intf_name")) == str(peer_intf_name)), None)
                    if peer_intf:
                        p_nt = str(peer_intf.get("network_type", "point-to-point")).strip().lower()
                        p_ct = str(peer_intf.get("circuit_type", peer_rtr.get("level_capability", "level-1-2"))).strip().lower()
                        p_mtu = int(peer_intf.get("clns_mtu", 1497))
                        link_subj = f"{name}:{iname}<->{peer_name}:{peer_intf_name}"

                        if nt != p_nt:
                            findings.append(
                                IsisFinding(
                                    severity="CRITICAL",
                                    category="ISIS_P2P_VS_BROADCAST_DIS_MISMATCH",
                                    scope="link-check",
                                    subject=link_subj,
                                    observed=f"{name}={nt}, {peer_name}={p_nt}",
                                    expected="matching point-to-point or broadcast network-type",
                                    message=f"IS-IS network-type mismatch ({nt} vs {p_nt}) prevents P2P vs LAN DIS IIH adjacency.",
                                    remediation="Configure `isis network point-to-point` on both sides of point-to-point routed links.",
                                )
                            )

                        if mtu != p_mtu:
                            findings.append(
                                IsisFinding(
                                    severity="CRITICAL",
                                    category="ISIS_CLNS_MTU_MISMATCH",
                                    scope="link-check",
                                    subject=link_subj,
                                    observed=f"{name}={mtu}, {peer_name}={p_mtu}",
                                    expected="identical CLNS MTU on both endpoints",
                                    message=f"Asymmetric CLNS MTU ({mtu} vs {p_mtu}) breaks padded IS-IS hello formation.",
                                    remediation="Match L3 MTU / `clns mtu` across both link endpoints.",
                                )
                            )

                        if not _levels_compatible(ct, p_ct):
                            findings.append(
                                IsisFinding(
                                    severity="CRITICAL",
                                    category="ISIS_LEVEL_MISMATCH",
                                    scope="link-check",
                                    subject=link_subj,
                                    observed=f"{name}={ct}, {peer_name}={p_ct}",
                                    expected="overlapping IS-IS circuit level",
                                    message=f"Circuit levels ({ct} vs {p_ct}) have no common level to establish an adjacency.",
                                    remediation="Align `isis circuit-type` on both sides.",
                                )
                            )
                        elif ct == "level-1" and p_ct == "level-1":
                            a1, _ = parsed_nets.get(name, (None, None))
                            a2, _ = parsed_nets.get(str(peer_name), (None, None))
                            if a1 and a2 and a1 != a2:
                                findings.append(
                                    IsisFinding(
                                        severity="CRITICAL",
                                        category="ISIS_L1_CROSS_AREA_MISMATCH",
                                        scope="link-check",
                                        subject=link_subj,
                                        observed=f"{name}_area={a1}, {peer_name}_area={a2}",
                                        expected="same Area ID for Level-1 adjacency",
                                        message=f"Level-1-only link spans different Area IDs ({a1} vs {a2}); L1 adjacency cannot form.",
                                        remediation="Move interface to `level-2` across area boundaries or align Area IDs.",
                                    )
                                )

                        h1 = int(intf.get("hello_interval_sec", 10))
                        m1 = int(intf.get("hello_multiplier", 3))
                        h2 = int(peer_intf.get("hello_interval_sec", 10))
                        m2 = int(peer_intf.get("hello_multiplier", 3))
                        if nt == "broadcast" and (h1 != h2 or m1 != m2):
                            findings.append(
                                IsisFinding(
                                    severity="WARN",
                                    category="ISIS_HELLO_TIMER_ASYMMETRY",
                                    scope="link-check",
                                    subject=link_subj,
                                    observed=f"{name}={h1}s x{m1}, {peer_name}={h2}s x{m2}",
                                    expected="consistent LAN hello interval & multiplier",
                                    message="Asymmetric LAN IIH hello/multiplier timers risk premature DIS adjacency flapping.",
                                    remediation="Standardize `isis hello-interval` and `isis hello-multiplier` across the broadcast LAN.",
                                )
                            )

        for leak in rtr.get("route_leaking", []):
            prefix = str(leak["prefix"])
            src_lvl = str(leak.get("source_level", "L2")).upper()
            dst_lvl = str(leak.get("target_level", "L1")).upper()
            up_down = bool(leak.get("up_down_bit_set", True))
            leaked_back = bool(leak.get("leaked_back_to_l2", False))
            flt = str(leak.get("filter_policy_name", "") or "").strip()

            if src_lvl == "L2" and dst_lvl == "L1":
                if not up_down:
                    findings.append(
                        IsisFinding(
                            severity="CRITICAL",
                            category="ISIS_L2_TO_L1_MISSING_UP_DOWN_BIT",
                            scope=name,
                            subject=f"leak-{prefix}",
                            observed="up_down_bit_set=False",
                            expected="up_down_bit_set=True (RFC 5302/5305)",
                            message=f"L2->L1 leaked prefix {prefix} lacks RFC 5302 Up/Down bit; peer L1/L2 ABRs may re-inject it back into L2.",
                            remediation="Ensure RFC 5302/5305 wide metric TLV 135 Up/Down bit=1 is preserved during `redistribute isis ip level-2 into level-1`.",
                        )
                    )
                if leaked_back:
                    findings.append(
                        IsisFinding(
                            severity="CRITICAL",
                            category="ISIS_L2_L1_REDISTRIBUTION_LOOP_DETECTED",
                            scope=name,
                            subject=f"leak-{prefix}",
                            observed="leaked_back_to_l2=True",
                            expected="leaked_back_to_l2=False",
                            message=f"L2->L1 prefix {prefix} was re-advertised back into Level-2, creating a multi-ABR routing loop.",
                            remediation="Apply Up/Down bit checks and route-map filtering on all L1/L2 ABRs.",
                        )
                    )
                if m_style == "narrow":
                    findings.append(
                        IsisFinding(
                            severity="CRITICAL",
                            category="ISIS_WIDE_METRICS_REQUIRED_FOR_LEAKING",
                            scope=name,
                            subject=f"leak-{prefix}",
                            observed=f"metric_style={m_style}",
                            expected="metric_style=wide",
                            message=f"L2->L1 route leaking for {prefix} configured on router using narrow metrics; TLV 135 Up/Down signaling requires wide metrics.",
                            remediation="Configure `metric-style wide` on all L1/L2 ABRs and L1 routers.",
                        )
                    )
                if not flt:
                    findings.append(
                        IsisFinding(
                            severity="WARN",
                            category="ISIS_UNFILTERED_L2_TO_L1_LEAK",
                            scope=name,
                            subject=f"leak-{prefix}",
                            observed="filter_policy=none",
                            expected="named prefix-list/route-map filter",
                            message=f"L2->L1 leak for {prefix} has no named route-map/prefix-list filter, risking full L2 table bleed into L1.",
                            remediation="Attach a strict `route-map` or `distribute-list` to `redistribute isis ip level-2 into level-1`.",
                        )
                    )

    # Check broadcast LAN DIS multiplicity
    for seg_name, members in sorted(broadcast_segments.items()):
        dis_nodes = [f"{r}:{i['intf_name']}" for r, i in members if i.get("is_dis") is True]
        if len(dis_nodes) > 1:
            findings.append(
                IsisFinding(
                    severity="CRITICAL",
                    category="ISIS_DUAL_DIS_DETECTED",
                    scope=seg_name,
                    subject="dis-election",
                    observed=dis_nodes,
                    expected="exactly 1 DIS per broadcast LAN level",
                    message=f"Broadcast LAN '{seg_name}' reports multiple DIS routers ({dis_nodes}), indicating split LAN or hello/MTU filtering.",
                    remediation="Verify L2 multicast/CLNS reachability (0180.c200.0014 / 0180.c200.0015) across the segment.",
                )
            )

    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.scope, f.category, f.subject))

    summaries: list[IsisRouterSummary] = []
    for rtr in doc["routers"]:
        name = str(rtr["router_name"])
        area_id, sys_id = parsed_nets[name]
        r_findings = [f for f in findings if f.scope == name or name in f.scope.split(",") or (f.scope == "link-check" and f"{name}:" in f.subject) or f.scope == "domain-wide"]
        rc = Counter(f.severity for f in r_findings)
        r_status = "CRITICAL" if rc.get("CRITICAL", 0) > 0 else ("WARN" if rc.get("WARN", 0) > 0 else "HEALTHY")
        summaries.append(
            IsisRouterSummary(
                router_name=name,
                net=str(rtr["net"]),
                area_id=area_id,
                system_id=sys_id,
                level_capability=str(rtr.get("level_capability", "level-1-2")),
                metric_style=str(rtr["metric_style"]).lower(),
                overload_bit_mode=str(rtr.get("overload_bit_mode", "none")).lower() if rtr.get("overload_bit_set") else "none",
                status=r_status,
                interfaces_checked=len(rtr.get("interfaces", [])),
                leaks_checked=len(rtr.get("route_leaking", [])),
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
    return IsisAuditReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        status=status,
        exit_code=exit_code,
        routers_evaluated=len(summaries),
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        router_summaries=summaries,
        findings=findings,
    )


def render_json(report: IsisAuditReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: IsisAuditReport) -> str:
    """Render Markdown IS-IS audit report."""
    lines = [
        f"# IS-IS Area, NET, Adjacency & L2->L1 Leak Report (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        f"- **Routers Evaluated:** {report.routers_evaluated}",
        f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, WARN={report.counts_by_severity.get('WARN', 0)}",
        "",
        "## Router Summary",
        "",
        "| Router | NET | Area | System-ID | Level | Metric Style | Overload | Status |",
        "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for s in report.router_summaries:
        lines.append(
            f"| `{s.router_name}` | `{s.net}` | `{s.area_id}` | `{s.system_id}` | "
            f"`{s.level_capability}` | `{s.metric_style}` | `{s.overload_bit_mode}` | `{s.status}` |"
        )

    if not report.findings:
        lines.extend(["", "All IS-IS NETs, System-IDs, wide metrics, adjacencies, and L2->L1 Up/Down leaks passed."])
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


def render_cli(report: IsisAuditReport) -> str:
    """Render concise terminal CLI summary."""
    lines = [
        f"IS-IS Area & Leak Checker | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"Routers: {report.routers_evaluated} | CRITICAL={report.counts_by_severity.get('CRITICAL', 0)} | WARN={report.counts_by_severity.get('WARN', 0)}",
        "-" * 96,
    ]
    for s in report.router_summaries:
        lines.append(
            f"  [{s.status:<8}] {s.router_name:<18} sys={s.system_id or 'invalid':<15} area={s.area_id or 'invalid':<8} "
            f"style={s.metric_style:<10} ol={s.overload_bit_mode}"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.scope} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All IS-IS domain invariants passed.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Audit IS-IS ISO NET/System-ID uniqueness, wide metrics, P2P/DIS MTU/hello parity, overload-bit traps, and L2->L1 Up/Down leaks."
    )
    parser.add_argument("input_pos", nargs="?", type=Path, help="Optional positional path to JSON snapshot.")
    parser.add_argument(
        "-i",
        "--input",
        dest="input_opt",
        type=Path,
        help=f"Path to IS-IS JSON snapshot (default: {base_dir / 'sample_input.json'}).",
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
    except IsisInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = check_isis_area_leak(doc)
    LOGGER.info("Evaluated %d IS-IS routers -> status=%s exit=%d", report.routers_evaluated, report.status, report.exit_code)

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
