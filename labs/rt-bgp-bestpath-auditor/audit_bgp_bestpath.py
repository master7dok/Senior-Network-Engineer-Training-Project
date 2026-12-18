#!/usr/bin/env python3
"""BGP Policy Hygiene & Cisco Steps 0-13 Best-Path Auditor (stdlib only).

Evaluates BGP neighbor policy hygiene (next-hop-self, maximum-prefix, GTSM vs
ebgp-multihop, TCP-AO/MD5 transport authentication, RFC 8212 inbound/outbound
prefix filters, and RPKI ROV state) and executes a faithful Cisco IOS-XE Steps
0-13 BGP Best-Path selection engine including always-compare-med,
deterministic-med order-inversion detection, next-hop reachability gates, and
RIB-Failure detection.
"""

from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from dataclasses import asdict, dataclass
import ipaddress
import json
import logging
from pathlib import Path
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("rt_bgp_bestpath_auditor")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
ORIGIN_RANK = {"IGP": 0, "EGP": 1, "INCOMPLETE": 2}
ORIGINATION_RANK = {"network": 2, "aggregate": 2, "redistribute": 1, "learned": 0}
PATH_TYPE_RANK = {"local": 3, "ebgp": 2, "confed-ebgp": 1, "ibgp": 1}
VALID_SESSION_TYPES = frozenset({"ebgp", "ibgp", "rr_client"})
VALID_ROLES = frozenset({"edge_asbr", "route_reflector", "internal_core"})
VALID_MAXPFX_ACTIONS = frozenset({"teardown", "restart", "warning-only"})
VALID_RPKI_STATES = frozenset({"valid", "not_found", "invalid"})
MAX_UINT32_MED = 4294967294


class BgpAuditInputError(ValueError):
    """Raised when BGP audit snapshot input fails file or schema validation."""


@dataclass(frozen=True)
class BgpFinding:
    """Single BGP policy hygiene or best-path selection finding."""

    severity: str
    category: str
    router: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class BestPathDecision:
    """Result of Cisco Steps 0-13 best-path evaluation for one prefix."""

    router: str
    prefix: str
    winning_path_id: str | None
    winning_step_number: int | None
    winning_step_name: str
    candidate_count: int
    eligible_count: int
    ecmp_multipath_count: int
    nondeterministic_med_risk: bool
    rib_failure: bool
    skipped_paths: dict[str, str]
    loser_reasons: dict[str, str]


@dataclass(frozen=True)
class RouterSummary:
    """Aggregated BGP audit summary for a single router."""

    hostname: str
    router_id: str
    role: str
    local_asn: int
    status: str
    neighbors_audited: int
    prefixes_evaluated: int
    critical_count: int
    warn_count: int


@dataclass(frozen=True)
class BgpAuditReport:
    """Complete BGP policy hygiene and best-path audit report."""

    site: str
    collected_utc: str
    status: str
    exit_code: int
    routers_audited: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    router_summaries: list[RouterSummary]
    bestpath_decisions: list[BestPathDecision]
    findings: list[BgpFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_bool(val: Any, field: str, ctx: str, default: bool | None = None) -> bool:
    if val is None and default is not None:
        return default
    if not isinstance(val, bool):
        raise BgpAuditInputError(f"{ctx}: field '{field}' must be a boolean.")
    return val


def _require_int(
    val: Any,
    field: str,
    ctx: str,
    minimum: int | None = None,
    maximum: int | None = None,
) -> int:
    if isinstance(val, bool) or not isinstance(val, int):
        raise BgpAuditInputError(f"{ctx}: field '{field}' must be an integer.")
    if minimum is not None and val < minimum:
        raise BgpAuditInputError(f"{ctx}: field '{field}'={val} must be >= {minimum}.")
    if maximum is not None and val > maximum:
        raise BgpAuditInputError(f"{ctx}: field '{field}'={val} must be <= {maximum}.")
    return val


def _require_ipv4(val: Any, field: str, ctx: str) -> ipaddress.IPv4Address:
    if not isinstance(val, str) or not val.strip():
        raise BgpAuditInputError(f"{ctx}: field '{field}' must be a valid IPv4 string.")
    try:
        return ipaddress.IPv4Address(val.strip())
    except ipaddress.AddressValueError as exc:
        raise BgpAuditInputError(f"{ctx}: invalid IPv4 address '{val}' in '{field}'.") from exc


def _require_ip_network(val: Any, field: str, ctx: str) -> str:
    if not isinstance(val, str) or not val.strip():
        raise BgpAuditInputError(f"{ctx}: field '{field}' must be a CIDR prefix string.")
    try:
        net = ipaddress.ip_network(val.strip(), strict=False)
    except ValueError as exc:
        raise BgpAuditInputError(f"{ctx}: invalid prefix '{val}' in '{field}'.") from exc
    return str(net)


def _validate_neighbor(nb: Any, rtr_name: str, idx: int) -> dict[str, Any]:
    ctx = f"router '{rtr_name}' neighbor[{idx}]"
    if not isinstance(nb, dict):
        raise BgpAuditInputError(f"{ctx} must be a JSON object.")
    _require_ipv4(nb.get("peer_ip"), "peer_ip", ctx)
    _require_int(nb.get("peer_asn"), "peer_asn", ctx, minimum=1, maximum=4294967295)
    stype = str(nb.get("session_type", "")).strip().lower()
    if stype not in VALID_SESSION_TYPES:
        raise BgpAuditInputError(f"{ctx}: session_type '{stype}' not in {sorted(VALID_SESSION_TYPES)}.")

    max_pfx = nb.get("maximum_prefix")
    if max_pfx is not None:
        _require_int(max_pfx, "maximum_prefix", ctx, minimum=1)
    _require_int(nb.get("active_prefixes", 0), "active_prefixes", ctx, minimum=0)
    _require_int(nb.get("maximum_prefix_threshold_pct", 80), "maximum_prefix_threshold_pct", ctx, minimum=1, maximum=100)
    action = str(nb.get("maximum_prefix_action", "teardown")).strip().lower()
    if action not in VALID_MAXPFX_ACTIONS:
        raise BgpAuditInputError(f"{ctx}: maximum_prefix_action '{action}' invalid.")

    _require_bool(nb.get("ebgp_multihop", False), "ebgp_multihop", ctx)
    if nb.get("ttl_security_hops") is not None:
        _require_int(nb.get("ttl_security_hops"), "ttl_security_hops", ctx, minimum=1, maximum=254)
    _require_bool(nb.get("next_hop_self", False), "next_hop_self", ctx)
    _require_bool(nb.get("next_hop_self_all", False), "next_hop_self_all", ctx)
    return nb


def _validate_path(path: Any, prefix: str, ctx: str, idx: int) -> dict[str, Any]:
    pctx = f"{ctx} prefix '{prefix}' path[{idx}]"
    if not isinstance(path, dict):
        raise BgpAuditInputError(f"{pctx} must be a JSON object.")
    pid = str(path.get("path_id", "")).strip()
    if not pid:
        raise BgpAuditInputError(f"{pctx}: missing non-empty 'path_id'.")
    _require_ipv4(path.get("peer_ip"), "peer_ip", pctx)
    _require_ipv4(path.get("peer_router_id"), "peer_router_id", pctx)
    if path.get("originator_id") is not None:
        _require_ipv4(path.get("originator_id"), "originator_id", pctx)

    ptype = str(path.get("path_type", "")).strip().lower()
    if ptype not in PATH_TYPE_RANK:
        raise BgpAuditInputError(f"{pctx}: invalid path_type '{ptype}'.")
    _require_bool(path.get("next_hop_reachable", True), "next_hop_reachable", pctx)
    _require_int(path.get("weight", 0), "weight", pctx, minimum=0, maximum=65535)
    _require_int(path.get("local_pref", 100), "local_pref", pctx, minimum=0)
    origination = str(path.get("origination", "learned")).strip().lower()
    if origination not in ORIGINATION_RANK:
        raise BgpAuditInputError(f"{pctx}: invalid origination '{origination}'.")
    as_path = path.get("as_path", [])
    if not isinstance(as_path, list):
        raise BgpAuditInputError(f"{pctx}: 'as_path' must be a list.")
    for asn in as_path:
        _require_int(asn, "as_path[]", pctx, minimum=1, maximum=4294967295)

    origin = str(path.get("origin", "IGP")).strip().upper()
    if origin not in ORIGIN_RANK:
        raise BgpAuditInputError(f"{pctx}: invalid origin '{origin}'.")
    if path.get("med") is not None:
        _require_int(path.get("med"), "med", pctx, minimum=0, maximum=4294967295)
    _require_int(path.get("igp_metric_to_next_hop", 0), "igp_metric_to_next_hop", pctx, minimum=0)
    _require_int(path.get("age_seconds", 0), "age_seconds", pctx, minimum=0)
    rpki = str(path.get("rpki_state", "not_found")).strip().lower()
    if rpki not in VALID_RPKI_STATES:
        raise BgpAuditInputError(f"{pctx}: invalid rpki_state '{rpki}'.")
    _require_bool(path.get("rib_failure", False), "rib_failure", pctx)
    if not isinstance(path.get("cluster_list", []), list):
        raise BgpAuditInputError(f"{pctx}: 'cluster_list' must be a list.")
    return path


def _validate_router(rtr: Any, idx: int) -> dict[str, Any]:
    ctx = f"router[{idx}]"
    if not isinstance(rtr, dict):
        raise BgpAuditInputError(f"{ctx} must be a JSON object.")
    name = str(rtr.get("hostname", "")).strip()
    if not name:
        raise BgpAuditInputError(f"{ctx}: missing non-empty 'hostname'.")
    _require_ipv4(rtr.get("router_id"), "router_id", f"router '{name}'")
    _require_int(rtr.get("local_asn"), "local_asn", f"router '{name}'", minimum=1, maximum=4294967295)
    role = str(rtr.get("role", "edge_asbr")).strip().lower()
    if role not in VALID_ROLES:
        raise BgpAuditInputError(f"router '{name}': role '{role}' not in {sorted(VALID_ROLES)}.")

    if not isinstance(rtr.get("bgp_config", {}), dict):
        raise BgpAuditInputError(f"router '{name}': 'bgp_config' must be an object.")
    neighbors = rtr.get("neighbors", [])
    if not isinstance(neighbors, list):
        raise BgpAuditInputError(f"router '{name}': 'neighbors' must be a list.")
    for i, nb in enumerate(neighbors):
        _validate_neighbor(nb, name, i)

    evals = rtr.get("bestpath_evaluations", [])
    if not isinstance(evals, list):
        raise BgpAuditInputError(f"router '{name}': 'bestpath_evaluations' must be a list.")
    for e_idx, ev in enumerate(evals):
        ectx = f"router '{name}' bestpath_evaluations[{e_idx}]"
        if not isinstance(ev, dict):
            raise BgpAuditInputError(f"{ectx} must be an object.")
        pfx = _require_ip_network(ev.get("prefix"), "prefix", ectx)
        paths = ev.get("paths")
        if not isinstance(paths, list) or not paths:
            raise BgpAuditInputError(f"{ectx}: 'paths' must be a non-empty list.")
        seen_ids: set[str] = set()
        for p_idx, p in enumerate(paths):
            _validate_path(p, pfx, f"router '{name}'", p_idx)
            pid = str(p["path_id"]).strip()
            if pid in seen_ids:
                raise BgpAuditInputError(f"{ectx}: duplicate path_id '{pid}'.")
            seen_ids.add(pid)
    return rtr


def load_input(path: Path) -> dict[str, Any]:
    """Load and strictly validate BGP audit JSON input."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise BgpAuditInputError(f"Unable to read '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise BgpAuditInputError(f"Malformed JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise BgpAuditInputError("BGP audit snapshot root must be a JSON object.")
    if not isinstance(doc.get("routers"), list) or not doc["routers"]:
        raise BgpAuditInputError("Field 'routers' must be a non-empty list.")

    meta = doc.get("metadata") if isinstance(doc.get("metadata"), dict) else {}
    routers = [_validate_router(r, i) for i, r in enumerate(doc["routers"])]
    return {"metadata": meta, "routers": routers}


def _neighbor_as(path: dict[str, Any]) -> int | str:
    as_path = path.get("as_path", [])
    return as_path[0] if as_path else "LOCAL"


def _effective_med(path: dict[str, Any], med_missing_as_worst: bool) -> int:
    med = path.get("med")
    if med is None:
        return MAX_UINT32_MED if med_missing_as_worst else 0
    return int(med)


def _compare_two_paths(
    p1: dict[str, Any],
    p2: dict[str, Any],
    cfg: dict[str, Any],
    *,
    force_skip_med: bool = False,
) -> tuple[dict[str, Any], int, str]:
    """Compare two eligible BGP paths using Cisco Steps 1-13.

    Returns (winner_path, winning_step_number, step_name).
    """
    ignore_as_path = bool(cfg.get("bestpath_as_path_ignore", False))
    always_med = bool(cfg.get("always_compare_med", False))
    med_worst = bool(cfg.get("med_missing_as_worst", False))
    compare_rid = bool(cfg.get("bestpath_compare_routerid", False))

    # Step 1: Highest Weight
    w1, w2 = int(p1.get("weight", 0)), int(p2.get("weight", 0))
    if w1 != w2:
        return (p1 if w1 > w2 else p2), 1, "Highest Weight"

    # Step 2: Highest Local Preference
    lp1, lp2 = int(p1.get("local_pref", 100)), int(p2.get("local_pref", 100))
    if lp1 != lp2:
        return (p1 if lp1 > lp2 else p2), 2, "Highest Local Preference"

    # Step 3: Locally Originated (network/aggregate > redistribute > learned)
    o1 = ORIGINATION_RANK[str(p1.get("origination", "learned")).lower()]
    o2 = ORIGINATION_RANK[str(p2.get("origination", "learned")).lower()]
    if o1 != o2:
        return (p1 if o1 > o2 else p2), 3, "Locally Originated Preference"

    # Step 4: Shortest AS_PATH
    if not ignore_as_path:
        len1 = len(p1.get("as_path", []))
        len2 = len(p2.get("as_path", []))
        if len1 != len2:
            return (p1 if len1 < len2 else p2), 4, "Shortest AS_PATH"

    # Step 5: Lowest Origin Type (IGP < EGP < INCOMPLETE)
    or1 = ORIGIN_RANK[str(p1.get("origin", "IGP")).upper()]
    or2 = ORIGIN_RANK[str(p2.get("origin", "IGP")).upper()]
    if or1 != or2:
        return (p1 if or1 < or2 else p2), 5, "Lowest Origin Code"

    # Step 6: Lowest MED (same neighbor AS unless always_compare_med)
    if not force_skip_med:
        same_as = _neighbor_as(p1) == _neighbor_as(p2)
        if always_med or same_as:
            m1 = _effective_med(p1, med_worst)
            m2 = _effective_med(p2, med_worst)
            if m1 != m2:
                return (p1 if m1 < m2 else p2), 6, "Lowest MED"

    # Step 7: eBGP over iBGP / Confederation eBGP
    pt1 = PATH_TYPE_RANK[str(p1["path_type"]).lower()]
    pt2 = PATH_TYPE_RANK[str(p2["path_type"]).lower()]
    if pt1 != pt2:
        return (p1 if pt1 > pt2 else p2), 7, "eBGP over iBGP"

    # Step 8: Lowest IGP metric to BGP next-hop
    igp1 = int(p1.get("igp_metric_to_next_hop", 0))
    igp2 = int(p2.get("igp_metric_to_next_hop", 0))
    if igp1 != igp2:
        return (p1 if igp1 < igp2 else p2), 8, "Lowest IGP Metric to Next-Hop"

    # Step 10: Oldest eBGP path (if both are eBGP and compare-routerid is off)
    both_ebgp = str(p1["path_type"]).lower() == "ebgp" and str(p2["path_type"]).lower() == "ebgp"
    if both_ebgp and not compare_rid:
        age1 = int(p1.get("age_seconds", 0))
        age2 = int(p2.get("age_seconds", 0))
        if age1 != age2:
            return (p1 if age1 > age2 else p2), 10, "Oldest eBGP Path"

    # Step 11: Lowest Originator ID (if reflected) or BGP Router ID
    rid1 = ipaddress.IPv4Address(p1.get("originator_id") or p1["peer_router_id"])
    rid2 = ipaddress.IPv4Address(p2.get("originator_id") or p2["peer_router_id"])
    if rid1 != rid2:
        return (p1 if rid1 < rid2 else p2), 11, "Lowest Originator/Router ID"

    # Step 12: Minimum Cluster List length
    cl1 = len(p1.get("cluster_list", []))
    cl2 = len(p2.get("cluster_list", []))
    if cl1 != cl2:
        return (p1 if cl1 < cl2 else p2), 12, "Shortest Cluster-List"

    # Step 13: Lowest Neighbor Peer IP
    pip1 = ipaddress.IPv4Address(p1["peer_ip"])
    pip2 = ipaddress.IPv4Address(p2["peer_ip"])
    if pip1 != pip2:
        return (p1 if pip1 < pip2 else p2), 13, "Lowest Neighbor IP"

    return p1, 13, "Tie-Break Preserved"


def _run_ordered_tournament(
    ordered_paths: list[dict[str, Any]],
    cfg: dict[str, Any],
    *,
    force_skip_med: bool = False,
) -> dict[str, Any]:
    winner = ordered_paths[0]
    for challenger in ordered_paths[1:]:
        winner, _, _ = _compare_two_paths(winner, challenger, cfg, force_skip_med=force_skip_med)
    return winner


def _select_best_path(
    eligible: list[dict[str, Any]],
    cfg: dict[str, Any],
) -> tuple[dict[str, Any], int, str, bool]:
    """Select best path and detect non-deterministic MED order inversions.

    Returns (winner, deciding_step_num, deciding_step_name, nondeterministic_flip).
    """
    always_med = bool(cfg.get("always_compare_med", False))
    det_med = bool(cfg.get("deterministic_med", False))

    if len(eligible) == 1:
        return eligible[0], 0, "Sole Eligible Path", False

    if always_med:
        winner = _run_ordered_tournament(eligible, cfg)
        nondet = False
    elif det_med:
        grouped: dict[int | str, list[dict[str, Any]]] = defaultdict(list)
        for p in eligible:
            grouped[_neighbor_as(p)].append(p)
        group_winners = [_run_ordered_tournament(grp, cfg) for grp in grouped.values()]
        winner = _run_ordered_tournament(group_winners, cfg, force_skip_med=True)
        nondet = False
    else:
        # Without deterministic-med, IOS scans paths newest-to-oldest (descending arrival_order)
        newest_first = sorted(
            eligible,
            key=lambda p: (int(p.get("arrival_order", 0)), p["path_id"]),
            reverse=True,
        )
        oldest_first = list(reversed(newest_first))
        winner = _run_ordered_tournament(newest_first, cfg)
        alt_winner = _run_ordered_tournament(oldest_first, cfg)

        # Also check deterministic grouped winner to catch subtle order inversions
        grouped_alt: dict[int | str, list[dict[str, Any]]] = defaultdict(list)
        for p in eligible:
            grouped_alt[_neighbor_as(p)].append(p)
        det_winner = _run_ordered_tournament(
            [_run_ordered_tournament(grp, cfg) for grp in grouped_alt.values()],
            cfg,
            force_skip_med=True,
        )
        nondet = len({winner["path_id"], alt_winner["path_id"], det_winner["path_id"]}) > 1

    # Determine primary deciding step against runner-up(s)
    deciding_steps: list[tuple[int, str]] = []
    for p in eligible:
        if p["path_id"] == winner["path_id"]:
            continue
        force_skip = (not always_med) and (_neighbor_as(winner) != _neighbor_as(p))
        _, step_num, step_name = _compare_two_paths(winner, p, cfg, force_skip_med=force_skip)
        deciding_steps.append((step_num, step_name))

    # Pick lowest decisive step number (if winner beats different losers at different steps,
    # the highest step needed to break the tightest challenger represents the tie-break depth)
    tightest = max(deciding_steps, key=lambda x: x[0]) if deciding_steps else (0, "Sole Eligible Path")
    return winner, tightest[0], tightest[1], nondet


def _count_ecmp_multipaths(
    winner: dict[str, Any],
    eligible: list[dict[str, Any]],
    cfg: dict[str, Any],
) -> int:
    """Count Step 9 ECMP candidates tying Steps 1-8 with identical AS_PATH."""
    w_type = str(winner["path_type"]).lower()
    max_paths = int(cfg.get("maximum_paths_ebgp", 1) if w_type == "ebgp" else cfg.get("maximum_paths_ibgp", 1))
    if max_paths <= 1:
        return 1
    med_worst = bool(cfg.get("med_missing_as_worst", False))
    always_med = bool(cfg.get("always_compare_med", False))

    ecmp = 0
    for p in eligible:
        if p["path_id"] == winner["path_id"]:
            ecmp += 1
            continue
        if (
            int(p.get("weight", 0)) == int(winner.get("weight", 0))
            and int(p.get("local_pref", 100)) == int(winner.get("local_pref", 100))
            and ORIGINATION_RANK[str(p.get("origination", "learned")).lower()]
            == ORIGINATION_RANK[str(winner.get("origination", "learned")).lower()]
            and p.get("as_path", []) == winner.get("as_path", [])
            and ORIGIN_RANK[str(p.get("origin", "IGP")).upper()]
            == ORIGIN_RANK[str(winner.get("origin", "IGP")).upper()]
            and str(p["path_type"]).lower() == w_type
            and int(p.get("igp_metric_to_next_hop", 0)) == int(winner.get("igp_metric_to_next_hop", 0))
        ):
            same_as = _neighbor_as(p) == _neighbor_as(winner)
            if (not always_med and not same_as) or _effective_med(p, med_worst) == _effective_med(winner, med_worst):
                ecmp += 1
    return min(ecmp, max_paths)


def _audit_neighbors(rtr: dict[str, Any]) -> list[BgpFinding]:
    findings: list[BgpFinding] = []
    name = str(rtr["hostname"])
    role = str(rtr.get("role", "edge_asbr")).lower()
    cfg = rtr.get("bgp_config", {})
    ebgp_nh_in_igp = bool(cfg.get("ebgp_next_hop_in_igp", False))
    prefer_tcp_ao = bool(cfg.get("prefer_tcp_ao", True))
    has_ebgp_peers = any(str(n["session_type"]).lower() == "ebgp" for n in rtr.get("neighbors", []))

    for nb in rtr.get("neighbors", []):
        peer_ip = str(nb["peer_ip"])
        stype = str(nb["session_type"]).lower()
        subj = f"{peer_ip} ({stype}, AS{nb['peer_asn']})"

        # 1. Next-Hop-Self hygiene
        nhs = bool(nb.get("next_hop_self", False))
        nhs_all = bool(nb.get("next_hop_self_all", False))
        if stype in {"ibgp", "rr_client"}:
            if role == "route_reflector" and stype == "rr_client" and nhs_all:
                findings.append(
                    BgpFinding(
                        severity="CRITICAL",
                        category="BGP_RR_NEXT_HOP_SELF_ALL_TRAP",
                        router=name,
                        subject=subj,
                        observed="next-hop-self all on RR client",
                        expected="preserve iBGP next-hop on RR (omit 'all')",
                        message="Out-of-band Route Reflector sets 'next-hop-self all' on RR client, forcing transit data-plane traffic through the control-plane RR.",
                        remediation=f"Replace 'neighbor {peer_ip} next-hop-self all' with standard reflection or inline data-plane design.",
                    )
                )
            elif role == "edge_asbr" and has_ebgp_peers and not nhs:
                sev = "WARN" if ebgp_nh_in_igp else "CRITICAL"
                findings.append(
                    BgpFinding(
                        severity=sev,
                        category="BGP_MISSING_NEXT_HOP_SELF",
                        router=name,
                        subject=subj,
                        observed=f"next_hop_self=False (ebgp_nh_in_igp={ebgp_nh_in_igp})",
                        expected="next_hop_self=True on edge ASBR iBGP peering",
                        message="Edge ASBR does not rewrite eBGP next-hop to self for iBGP neighbor; internal routers risk unreachable next-hop and silent best-path skipping.",
                        remediation=f"Configure 'neighbor {peer_ip} next-hop-self' under address-family ipv4 unicast.",
                    )
                )

        # 2. Maximum-Prefix checks
        max_pfx = nb.get("maximum_prefix")
        active_pfx = int(nb.get("active_prefixes", 0))
        thresh_pct = int(nb.get("maximum_prefix_threshold_pct", 80))
        action = str(nb.get("maximum_prefix_action", "teardown")).lower()
        if max_pfx is None:
            findings.append(
                BgpFinding(
                    severity="CRITICAL" if stype == "ebgp" else "WARN",
                    category="BGP_MISSING_MAX_PREFIX",
                    router=name,
                    subject=subj,
                    observed="maximum-prefix=none",
                    expected="bounded maximum-prefix limit",
                    message=f"Peer '{peer_ip}' lacks 'maximum-prefix' protection against accidental full-table leak or RIB memory exhaustion.",
                    remediation=f"Apply 'neighbor {peer_ip} maximum-prefix <limit> {thresh_pct} restart 15'.",
                )
            )
        else:
            ratio_pct = (active_pfx / max_pfx) * 100.0
            if active_pfx >= max_pfx:
                findings.append(
                    BgpFinding(
                        severity="CRITICAL",
                        category="BGP_MAX_PREFIX_EXCEEDED",
                        router=name,
                        subject=subj,
                        observed=f"{active_pfx}/{max_pfx} ({ratio_pct:.1f}%)",
                        expected=f"< {max_pfx} prefixes",
                        message="Active received prefix count meets or exceeds maximum-prefix limit; session teardown/drop imminent or active.",
                        remediation="Verify peer advertisement filters before raising maximum-prefix limit.",
                    )
                )
            elif ratio_pct >= thresh_pct:
                findings.append(
                    BgpFinding(
                        severity="WARN",
                        category="BGP_MAX_PREFIX_THRESHOLD_NEAR",
                        router=name,
                        subject=subj,
                        observed=f"{active_pfx}/{max_pfx} ({ratio_pct:.1f}%)",
                        expected=f"< {thresh_pct}% threshold",
                        message="Active received prefixes crossed the warning threshold of maximum-prefix limit.",
                        remediation="Audit peer route growth and adjust baseline or enforce stricter inbound prefix limits.",
                    )
                )
            if stype == "ebgp" and action == "warning-only":
                findings.append(
                    BgpFinding(
                        severity="WARN",
                        category="BGP_MAX_PREFIX_WARNING_ONLY",
                        router=name,
                        subject=subj,
                        observed="action=warning-only",
                        expected="action=teardown or restart",
                        message="eBGP peer uses 'warning-only' maximum-prefix mode; runaway route floods will still exhaust router RIB/FIB memory.",
                        remediation=f"Change to 'neighbor {peer_ip} maximum-prefix {max_pfx} {thresh_pct} restart 15'.",
                    )
                )

        # 3. GTSM (ttl-security) vs ebgp-multihop & Transport Auth (TCP-AO / MD5)
        multihop = bool(nb.get("ebgp_multihop", False))
        ttl_sec = nb.get("ttl_security_hops")
        if multihop and ttl_sec is not None:
            findings.append(
                BgpFinding(
                    severity="CRITICAL",
                    category="BGP_GTSM_MULTIHOP_CONFLICT",
                    router=name,
                    subject=subj,
                    observed=f"ebgp_multihop=True & ttl_security_hops={ttl_sec}",
                    expected="mutually exclusive (use ttl-security hops OR ebgp-multihop)",
                    message="Both 'ebgp-multihop' and 'ttl-security' are defined simultaneously; IOS-XE rejects conflicting TTL expectations.",
                    remediation=f"Remove 'neighbor {peer_ip} ebgp-multihop' and keep 'ttl-security hops <N>' for GTSM protection.",
                )
            )
        elif stype == "ebgp" and not multihop and ttl_sec is None:
            findings.append(
                BgpFinding(
                    severity="WARN",
                    category="BGP_GTSM_MISSING",
                    router=name,
                    subject=subj,
                    observed="ttl_security_hops=none",
                    expected="ttl-security hops 1 (or 2 for direct loopback)",
                    message="Direct eBGP session lacks RFC 5082 GTSM ('ttl-security hops'), leaving TCP control plane exposed to off-path spoofed packets.",
                    remediation=f"Enable 'neighbor {peer_ip} ttl-security hops 1' (coordinate with peer).",
                )
            )

        tcp_ao = nb.get("tcp_ao_keychain")
        md5_auth = bool(nb.get("md5_auth", False))
        if stype == "ebgp" and not tcp_ao and not md5_auth:
            findings.append(
                BgpFinding(
                    severity="WARN",
                    category="BGP_TRANSPORT_AUTH_MISSING",
                    router=name,
                    subject=subj,
                    observed="tcp_ao=none, md5=False",
                    expected="TCP-AO keychain (RFC 5925) or MD5 fallback",
                    message="eBGP neighbor lacks TCP-AO or MD5 transport session authentication.",
                    remediation=f"Configure 'neighbor {peer_ip} ao <keychain>' (preferred) or 'password' with peer.",
                )
            )
        elif stype == "ebgp" and prefer_tcp_ao and md5_auth and not tcp_ao:
            findings.append(
                BgpFinding(
                    severity="WARN",
                    category="BGP_LEGACY_MD5_INSTEAD_OF_TCP_AO",
                    router=name,
                    subject=subj,
                    observed="md5_auth=True, tcp_ao=none",
                    expected="TCP-AO (HMAC-SHA-256) keychain",
                    message="eBGP peer relies on legacy TCP MD5 instead of RFC 5925 TCP-AO.",
                    remediation="Plan migration to TCP-AO keychains for stronger crypto and hitless key rollover.",
                )
            )

        # 4. Inbound / Outbound Filters (RFC 8212) & RPKI ROV
        if stype == "ebgp":
            in_flt = nb.get("inbound_filter")
            out_flt = nb.get("outbound_filter")
            if not in_flt:
                findings.append(
                    BgpFinding(
                        severity="CRITICAL",
                        category="RFC8212_MISSING_INBOUND_FILTER",
                        router=name,
                        subject=subj,
                        observed="inbound_filter=none",
                        expected="explicit inbound route-map / prefix-list",
                        message="eBGP session has no inbound policy; IOS-XE/RFC 8212 compliance requires explicit import filtering.",
                        remediation=f"Attach 'neighbor {peer_ip} route-map RM-INBOUND in' rejecting bogons and RPKI invalid routes.",
                    )
                )
            if not out_flt:
                findings.append(
                    BgpFinding(
                        severity="CRITICAL",
                        category="RFC8212_MISSING_OUTBOUND_FILTER",
                        router=name,
                        subject=subj,
                        observed="outbound_filter=none",
                        expected="explicit outbound route-map / prefix-list",
                        message="eBGP session has no outbound policy, creating acute route-leak and transit-hijack risk.",
                        remediation=f"Attach 'neighbor {peer_ip} route-map RM-OUTBOUND out' permitting only owned prefixes.",
                    )
                )
            if bool(nb.get("inbound_filter_permissive", False)) or bool(nb.get("outbound_filter_permissive", False)):
                findings.append(
                    BgpFinding(
                        severity="CRITICAL",
                        category="BGP_PERMISSIVE_ANY_FILTER",
                        router=name,
                        subject=subj,
                        observed="permissive permit-any policy",
                        expected="explicit bounded prefix-list / AS-path filter",
                        message="eBGP neighbor filter contains an unguarded permit-any statement, defeating route-leak protection.",
                        remediation="Replace permit-any with explicit prefix-list/AS-path bounds.",
                    )
                )
            if not bool(cfg.get("rpki_rov_enabled", False)) or not bool(nb.get("rpki_rov_applied", False)):
                findings.append(
                    BgpFinding(
                        severity="WARN",
                        category="BGP_RPKI_ROV_DISABLED",
                        router=name,
                        subject=subj,
                        observed=f"global_rpki={cfg.get('rpki_rov_enabled', False)}, peer_rpki={nb.get('rpki_rov_applied', False)}",
                        expected="RPKI ROV enabled and invalid routes dropped",
                        message="RPKI Route Origin Validation (ROV) is not enforced on eBGP peering.",
                        remediation="Configure 'bgp rpki server tcp ...' and drop 'rpki invalid' in inbound route-map.",
                    )
                )

    return findings


def _audit_bestpath_evaluations(rtr: dict[str, Any]) -> tuple[list[BestPathDecision], list[BgpFinding]]:
    decisions: list[BestPathDecision] = []
    findings: list[BgpFinding] = []
    name = str(rtr["hostname"])
    cfg = rtr.get("bgp_config", {})
    drop_invalid = bool(cfg.get("rpki_rov_drop_invalid", True))
    suppress_inactive = bool(cfg.get("suppress_inactive", False))
    always_med = bool(cfg.get("always_compare_med", False))
    det_med = bool(cfg.get("deterministic_med", False))

    for ev in rtr.get("bestpath_evaluations", []):
        prefix = str(ipaddress.ip_network(str(ev["prefix"]), strict=False))
        paths: list[dict[str, Any]] = ev["paths"]
        skipped: dict[str, str] = {}
        eligible: list[dict[str, Any]] = []

        for p in paths:
            pid = str(p["path_id"])
            rpki_state = str(p.get("rpki_state", "not_found")).lower()
            if not bool(p.get("next_hop_reachable", True)):
                skipped[pid] = "NEXT_HOP_UNREACHABLE"
                continue
            if rpki_state == "invalid":
                if drop_invalid:
                    skipped[pid] = "RPKI_INVALID_DROPPED"
                    continue
                findings.append(
                    BgpFinding(
                        severity="CRITICAL",
                        category="RPKI_INVALID_ROUTE_ACCEPTED",
                        router=name,
                        subject=f"{prefix} ({pid})",
                        observed="rpki_state=invalid, rpki_rov_drop_invalid=False",
                        expected="RPKI invalid route rejected",
                        message=f"RPKI-invalid path '{pid}' for {prefix} enters BGP best-path selection instead of being dropped.",
                        remediation="Enable RPKI ROV invalid-route filtering ('deny' rpki invalid in inbound route-map).",
                    )
                )
            eligible.append(p)

        if any(reason == "NEXT_HOP_UNREACHABLE" for reason in skipped.values()):
            sev = "CRITICAL" if not eligible else "WARN"
            cat = "BGP_NO_REACHABLE_PATH" if not eligible else "BGP_NEXTHOP_UNREACHABLE_SKIPPED"
            findings.append(
                BgpFinding(
                    severity=sev,
                    category=cat,
                    router=name,
                    subject=prefix,
                    observed=f"unreachable={sum(1 for r in skipped.values() if r == 'NEXT_HOP_UNREACHABLE')}/{len(paths)}",
                    expected="all candidate BGP next-hops reachable via IGP/connected",
                    message=f"BGP next-hop reachability gate disqualified path(s) for {prefix}.",
                    remediation="Verify 'next-hop-self' on border ASBRs and confirm IGP/LDP reachability to BGP next-hops.",
                )
            )

        if not eligible:
            decisions.append(
                BestPathDecision(
                    router=name,
                    prefix=prefix,
                    winning_path_id=None,
                    winning_step_number=None,
                    winning_step_name="NO_ELIGIBLE_PATH",
                    candidate_count=len(paths),
                    eligible_count=0,
                    ecmp_multipath_count=0,
                    nondeterministic_med_risk=False,
                    rib_failure=False,
                    skipped_paths=skipped,
                    loser_reasons={},
                )
            )
            continue

        winner, step_num, step_name, nondet_flip = _select_best_path(eligible, cfg)
        ecmp_count = _count_ecmp_multipaths(winner, eligible, cfg)

        losers: dict[str, str] = {}
        for p in eligible:
            if p["path_id"] == winner["path_id"]:
                continue
            force_skip = (not always_med) and (_neighbor_as(winner) != _neighbor_as(p))
            _, l_step, l_name = _compare_two_paths(winner, p, cfg, force_skip_med=force_skip)
            losers[str(p["path_id"])] = f"Step {l_step}: {l_name}"

        distinct_as = {_neighbor_as(p) for p in eligible}
        if nondet_flip:
            findings.append(
                BgpFinding(
                    severity="CRITICAL",
                    category="BGP_NONDETERMINISTIC_MED_ORDER",
                    router=name,
                    subject=prefix,
                    observed=f"deterministic_med={det_med}, winner={winner['path_id']} (arrival-order dependent)",
                    expected="bgp deterministic-med enabled",
                    message=f"Without 'bgp deterministic-med', best-path for {prefix} flips across arrival permutations due to multi-AS MED comparison order.",
                    remediation="Configure 'bgp deterministic-med' globally across all routers in the AS.",
                )
            )
        elif not det_med and not always_med and len(distinct_as) > 1:
            findings.append(
                BgpFinding(
                    severity="WARN",
                    category="BGP_DETERMINISTIC_MED_DISABLED",
                    router=name,
                    subject=prefix,
                    observed="deterministic_med=False across multiple neighbor ASes",
                    expected="bgp deterministic-med enabled",
                    message=f"Router evaluates {prefix} from multiple neighbor ASes with 'bgp deterministic-med' disabled.",
                    remediation="Enable 'bgp deterministic-med' during a maintenance window to eliminate order-dependent MED oscillation.",
                )
            )

        rib_fail = bool(winner.get("rib_failure", False))
        if rib_fail:
            sev = "CRITICAL" if not suppress_inactive else "WARN"
            cat = "BGP_RIB_FAILURE_ADVERTISED_UNINSTALLED" if not suppress_inactive else "BGP_RIB_FAILURE_ACTIVE"
            findings.append(
                BgpFinding(
                    severity=sev,
                    category=cat,
                    router=name,
                    subject=f"{prefix} ({winner['path_id']})",
                    observed=f"rib_failure=True, suppress_inactive={suppress_inactive}",
                    expected="installed best-path or bgp suppress-inactive enabled",
                    message=(
                        f"Winning path '{winner['path_id']}' for {prefix} hit RIB-Failure "
                        f"({winner.get('rib_failure_reason') or 'lower AD route exists'}); "
                        + ("advertising uninstalled path without 'bgp suppress-inactive'." if not suppress_inactive else "suppressed from downstream export.")
                    ),
                    remediation="Resolve AD conflict (static/IGP vs BGP) or enable 'bgp suppress-inactive' to prevent blackholing downstream peers.",
                )
            )

        observed_best = ev.get("observed_best_path_id")
        if observed_best is not None and str(observed_best) != str(winner["path_id"]):
            findings.append(
                BgpFinding(
                    severity="WARN",
                    category="BGP_BESTPATH_DRIFT",
                    router=name,
                    subject=prefix,
                    observed=f"observed={observed_best}",
                    expected=f"computed={winner['path_id']} ({step_name})",
                    message=f"Observed best-path '{observed_best}' differs from deterministic Cisco Steps 0-13 result '{winner['path_id']}'.",
                    remediation="Check hidden policy/dampening/next-hop tracking or non-deterministic MED ordering on live router.",
                )
            )

        decisions.append(
            BestPathDecision(
                router=name,
                prefix=prefix,
                winning_path_id=str(winner["path_id"]),
                winning_step_number=step_num,
                winning_step_name=step_name,
                candidate_count=len(paths),
                eligible_count=len(eligible),
                ecmp_multipath_count=ecmp_count,
                nondeterministic_med_risk=nondet_flip,
                rib_failure=rib_fail,
                skipped_paths=skipped,
                loser_reasons=losers,
            )
        )

    return decisions, findings


def audit_bgp_bestpath(doc: dict[str, Any]) -> BgpAuditReport:
    """Run full BGP neighbor hygiene and Cisco Steps 0-13 best-path audit."""
    all_findings: list[BgpFinding] = []
    all_decisions: list[BestPathDecision] = []
    summaries: list[RouterSummary] = []

    for rtr in doc["routers"]:
        nb_findings = _audit_neighbors(rtr)
        bp_decisions, bp_findings = _audit_bestpath_evaluations(rtr)
        r_findings = nb_findings + bp_findings
        all_findings.extend(r_findings)
        all_decisions.extend(bp_decisions)

        sev_cnt = Counter(f.severity for f in r_findings)
        crit = sev_cnt.get("CRITICAL", 0)
        warn = sev_cnt.get("WARN", 0)
        r_status = "CRITICAL" if crit > 0 else ("WARN" if warn > 0 else "HEALTHY")
        summaries.append(
            RouterSummary(
                hostname=str(rtr["hostname"]),
                router_id=str(rtr["router_id"]),
                role=str(rtr.get("role", "edge_asbr")),
                local_asn=int(rtr["local_asn"]),
                status=r_status,
                neighbors_audited=len(rtr.get("neighbors", [])),
                prefixes_evaluated=len(bp_decisions),
                critical_count=crit,
                warn_count=warn,
            )
        )

    all_findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.router, f.category, f.subject))
    sev_counts = Counter(f.severity for f in all_findings)
    cat_counts = Counter(f.category for f in all_findings)

    if sev_counts.get("CRITICAL", 0) > 0:
        status, exit_code = "CRITICAL", 2
    elif sev_counts.get("WARN", 0) > 0:
        status, exit_code = "WARN", 1
    else:
        status, exit_code = "HEALTHY", 0

    meta = doc.get("metadata") or {}
    return BgpAuditReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        status=status,
        exit_code=exit_code,
        routers_audited=len(summaries),
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        router_summaries=summaries,
        bestpath_decisions=all_decisions,
        findings=all_findings,
    )


def render_json(report: BgpAuditReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: BgpAuditReport) -> str:
    """Render Markdown audit report."""
    lines = [
        f"# BGP Policy Hygiene & Best-Path Audit (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        f"- **Routers Audited:** {report.routers_audited}",
        f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, WARN={report.counts_by_severity.get('WARN', 0)}",
        "",
        "## Router Summary",
        "",
        "| Router | Router-ID | Role | ASN | Status | Neighbors | Prefixes | Critical | Warn |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for r in report.router_summaries:
        lines.append(
            f"| `{r.hostname}` | `{r.router_id}` | `{r.role}` | {r.local_asn} | `{r.status}` | "
            f"{r.neighbors_audited} | {r.prefixes_evaluated} | {r.critical_count} | {r.warn_count} |"
        )

    if report.bestpath_decisions:
        lines.extend([
            "",
            "## Cisco Steps 0-13 Best-Path Decisions",
            "",
            "| Router | Prefix | Winner | Deciding Step | Eligible/Total | ECMP | NonDet MED | RIB-Failure |",
            "| --- | --- | --- | --- | --- | --- | --- | --- |",
        ])
        for d in report.bestpath_decisions:
            step_txt = f"Step {d.winning_step_number}: {d.winning_step_name}" if d.winning_step_number is not None else d.winning_step_name
            lines.append(
                f"| `{d.router}` | `{d.prefix}` | `{d.winning_path_id or 'NONE'}` | {step_txt} | "
                f"{d.eligible_count}/{d.candidate_count} | {d.ecmp_multipath_count} | "
                f"{d.nondeterministic_med_risk} | {d.rib_failure} |"
            )

    if not report.findings:
        lines.extend(["", "All BGP routers passed neighbor policy hygiene and Cisco Steps 0-13 best-path checks."])
        return "\n".join(lines)

    lines.extend([
        "",
        "## Findings",
        "",
        "| Severity | Router | Subject | Category | Observed | Expected | Message |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for f in report.findings:
        lines.append(
            f"| `{f.severity}` | `{f.router}` | `{f.subject}` | `{f.category}` | "
            f"`{f.observed}` | `{f.expected}` | {f.message} |"
        )
    return "\n".join(lines)


def render_cli(report: BgpAuditReport) -> str:
    """Render concise terminal summary."""
    lines = [
        f"BGP Policy & Best-Path Auditor | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"Routers: {report.routers_audited} | CRITICAL={report.counts_by_severity.get('CRITICAL', 0)} | WARN={report.counts_by_severity.get('WARN', 0)}",
        "-" * 96,
    ]
    for r in report.router_summaries:
        lines.append(
            f"  [{r.status:<8}] {r.hostname:<18} id={r.router_id:<15} asn={r.local_asn} "
            f"role={r.role:<15} peers={r.neighbors_audited} prefixes={r.prefixes_evaluated}"
        )
    if report.bestpath_decisions:
        lines.append("-" * 96)
        for d in report.bestpath_decisions:
            lines.append(
                f"  BESTPATH {d.router:<16} {d.prefix:<18} winner={d.winning_path_id or 'NONE':<6} "
                f"step={d.winning_step_number} ({d.winning_step_name}) ecmp={d.ecmp_multipath_count} "
                f"rib_fail={d.rib_failure}"
            )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.router} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All BGP policy hygiene and best-path evaluations passed.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Audit BGP neighbor policy hygiene and run Cisco Steps 0-13 Best-Path selection."
    )
    parser.add_argument("input_pos", nargs="?", type=Path, help="Optional positional path to BGP JSON snapshot.")
    parser.add_argument(
        "-i",
        "--input",
        dest="input_opt",
        type=Path,
        help=f"Path to BGP JSON snapshot (default: {base_dir / 'sample_input.json'}).",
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
    except BgpAuditInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = audit_bgp_bestpath(doc)
    LOGGER.info("Audited %d routers -> status=%s exit=%d", report.routers_audited, report.status, report.exit_code)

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
