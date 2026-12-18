#!/usr/bin/env python3
"""OSPF LSDB Dijkstra SPF, Area 0 Topology, Cost Compression & FA Analyzer (stdlib only).

Models OSPF area link graphs, runs Dijkstra SPF, checks Area 0 backbone
connectivity and partitioning, flags auto-cost reference-bandwidth 100 Mbps
cost compression (comparing effective SPF against high-speed reference SPF),
detects MTU/EXSTART, network-type, timer, and unidirectional LSA faults, and
verifies Type-5/Type-7 External LSA Forwarding Address (FA) reachability.
"""

from __future__ import annotations

import argparse
from collections import Counter, defaultdict, deque
from dataclasses import asdict, dataclass
import heapq
import ipaddress
import json
import logging
from pathlib import Path
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("rt_ospf_lsdb_analyzer")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
VALID_AREA_TYPES = frozenset({"normal", "stub", "totally_stub", "nssa", "totally_nssa"})
VALID_NET_TYPES = frozenset({"point-to-point", "broadcast", "non-broadcast", "point-to-multipoint"})
VALID_INT_LSA_TYPES = frozenset({"intra_area", "inter_area", "external"})


class OspfInputError(ValueError):
    """Raised when OSPF LSDB snapshot fails file or schema validation."""


@dataclass(frozen=True)
class OspfFinding:
    """Single OSPF LSDB, adjacency, or SPF finding."""

    severity: str
    category: str
    domain: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class SpfPathResult:
    """Shortest-path result from spf_source_router to a destination router."""

    domain: str
    source_router: str
    dest_router: str
    reachable: bool
    effective_cost: int | None
    ideal_cost: int | None
    effective_path: list[str]
    ideal_path: list[str]
    suboptimal_due_to_cost_compression: bool


@dataclass(frozen=True)
class DomainSummary:
    """Aggregated evaluation summary for one OSPF domain."""

    domain_name: str
    status: str
    routers_count: int
    links_count: int
    active_links_count: int
    area0_components: int
    external_lsas_checked: int
    unreachable_routers: int
    critical_count: int
    warn_count: int


@dataclass(frozen=True)
class OspfAnalysisReport:
    """Complete OSPF LSDB and SPF analysis report."""

    site: str
    collected_utc: str
    status: str
    exit_code: int
    domains_analyzed: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    domain_summaries: list[DomainSummary]
    spf_results: list[SpfPathResult]
    findings: list[OspfFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _normalize_area(val: Any, ctx: str) -> str:
    if isinstance(val, int) and not isinstance(val, bool) and val >= 0:
        return str(ipaddress.IPv4Address(val))
    if isinstance(val, str) and val.strip():
        s = val.strip()
        if s.isdigit():
            return str(ipaddress.IPv4Address(int(s)))
        try:
            return str(ipaddress.IPv4Address(s))
        except ipaddress.AddressValueError as exc:
            raise OspfInputError(f"{ctx}: invalid OSPF area ID '{val}'.") from exc
    raise OspfInputError(f"{ctx}: area_id must be an integer or IPv4 area string.")


def _require_ipv4(val: Any, field: str, ctx: str) -> str:
    if not isinstance(val, str) or not val.strip():
        raise OspfInputError(f"{ctx}: field '{field}' must be a valid IPv4 string.")
    try:
        return str(ipaddress.IPv4Address(val.strip()))
    except ipaddress.AddressValueError as exc:
        raise OspfInputError(f"{ctx}: invalid IPv4 address '{val}' in '{field}'.") from exc


def _require_int(val: Any, field: str, ctx: str, minimum: int | None = None) -> int:
    if isinstance(val, bool) or not isinstance(val, int):
        raise OspfInputError(f"{ctx}: field '{field}' must be an integer.")
    if minimum is not None and val < minimum:
        raise OspfInputError(f"{ctx}: field '{field}'={val} must be >= {minimum}.")
    return val


def _require_bool(val: Any, field: str, ctx: str) -> bool:
    if not isinstance(val, bool):
        raise OspfInputError(f"{ctx}: field '{field}' must be a boolean.")
    return val


def _validate_domain(dom: Any, idx: int) -> dict[str, Any]:
    ctx = f"domain[{idx}]"
    if not isinstance(dom, dict):
        raise OspfInputError(f"{ctx} must be a JSON object.")
    name = str(dom.get("domain_name", "")).strip()
    if not name:
        raise OspfInputError(f"{ctx}: missing non-empty 'domain_name'.")

    _require_ipv4(dom.get("spf_source_router"), "spf_source_router", f"domain '{name}'")
    _require_int(dom.get("target_reference_bandwidth_mbps", 100000), "target_reference_bandwidth_mbps", f"domain '{name}'", minimum=1)

    routers = dom.get("routers")
    if not isinstance(routers, list) or not routers:
        raise OspfInputError(f"domain '{name}': 'routers' must be a non-empty list.")
    router_ids: set[str] = set()
    for r_i, r in enumerate(routers):
        rctx = f"domain '{name}' router[{r_i}]"
        if not isinstance(r, dict):
            raise OspfInputError(f"{rctx} must be a JSON object.")
        rid = _require_ipv4(r.get("router_id"), "router_id", rctx)
        if rid in router_ids:
            raise OspfInputError(f"{rctx}: duplicate router_id '{rid}'.")
        router_ids.add(rid)
        _require_int(r.get("reference_bandwidth_mbps", 100), "reference_bandwidth_mbps", rctx, minimum=1)
        areas = r.get("areas")
        if not isinstance(areas, list) or not areas:
            raise OspfInputError(f"{rctx}: 'areas' must be a non-empty list.")
        r["areas"] = [_normalize_area(a, rctx) for a in areas]
        r["router_id"] = rid

    if str(ipaddress.IPv4Address(str(dom["spf_source_router"]).strip())) not in router_ids:
        raise OspfInputError(f"domain '{name}': spf_source_router '{dom['spf_source_router']}' not in domain routers.")

    areas_cfg = dom.get("areas", [])
    if not isinstance(areas_cfg, list):
        raise OspfInputError(f"domain '{name}': 'areas' must be a list.")
    for a_i, ac in enumerate(areas_cfg):
        actx = f"domain '{name}' area[{a_i}]"
        if not isinstance(ac, dict):
            raise OspfInputError(f"{actx} must be an object.")
        ac["area_id"] = _normalize_area(ac.get("area_id"), actx)
        atype = str(ac.get("area_type", "normal")).strip().lower()
        if atype not in VALID_AREA_TYPES:
            raise OspfInputError(f"{actx}: invalid area_type '{atype}'.")

    links = dom.get("links")
    if not isinstance(links, list):
        raise OspfInputError(f"domain '{name}': 'links' must be a list.")
    for l_i, lnk in enumerate(links):
        lctx = f"domain '{name}' link[{l_i}]"
        if not isinstance(lnk, dict):
            raise OspfInputError(f"{lctx} must be an object.")
        lnk["area_id"] = _normalize_area(lnk.get("area_id"), lctx)
        lnk["src_router_id"] = _require_ipv4(lnk.get("src_router_id"), "src_router_id", lctx)
        lnk["dst_router_id"] = _require_ipv4(lnk.get("dst_router_id"), "dst_router_id", lctx)
        _require_int(lnk.get("speed_mbps"), "speed_mbps", lctx, minimum=1)
        if lnk.get("explicit_cost") is not None:
            _require_int(lnk.get("explicit_cost"), "explicit_cost", lctx, minimum=1, maximum=65535)
        _require_int(lnk.get("src_mtu", 1500), "src_mtu", lctx, minimum=576)
        _require_int(lnk.get("dst_mtu", 1500), "dst_mtu", lctx, minimum=576)
        _require_bool(lnk.get("src_mtu_ignore", False), "src_mtu_ignore", lctx)
        _require_bool(lnk.get("dst_mtu_ignore", False), "dst_mtu_ignore", lctx)
        for side in ("src_network_type", "dst_network_type"):
            nt = str(lnk.get(side, "point-to-point")).strip().lower()
            if nt not in VALID_NET_TYPES:
                raise OspfInputError(f"{lctx}: invalid {side} '{nt}'.")
        _require_int(lnk.get("src_hello_sec", 10), "src_hello_sec", lctx, minimum=1)
        _require_int(lnk.get("dst_hello_sec", 10), "dst_hello_sec", lctx, minimum=1)
        _require_int(lnk.get("src_dead_sec", 40), "src_dead_sec", lctx, minimum=1)
        _require_int(lnk.get("dst_dead_sec", 40), "dst_dead_sec", lctx, minimum=1)

    for p_i, pfx in enumerate(dom.get("internal_prefixes", [])):
        pctx = f"domain '{name}' internal_prefixes[{p_i}]"
        if not isinstance(pfx, dict):
            raise OspfInputError(f"{pctx} must be an object.")
        try:
            ipaddress.IPv4Network(str(pfx.get("prefix", "")).strip(), strict=False)
        except ValueError as exc:
            raise OspfInputError(f"{pctx}: invalid IPv4 prefix.") from exc
        lt = str(pfx.get("lsa_type", "intra_area")).strip().lower()
        if lt not in VALID_INT_LSA_TYPES:
            raise OspfInputError(f"{pctx}: invalid lsa_type '{lt}'.")

    for e_i, ext in enumerate(dom.get("external_lsas", [])):
        ectx = f"domain '{name}' external_lsas[{e_i}]"
        if not isinstance(ext, dict):
            raise OspfInputError(f"{ectx} must be an object.")
        try:
            ipaddress.IPv4Network(str(ext.get("prefix", "")).strip(), strict=False)
        except ValueError as exc:
            raise OspfInputError(f"{ectx}: invalid IPv4 prefix.") from exc
        _require_int(ext.get("lsa_type", 5), "lsa_type", ectx, minimum=5)
        if int(ext.get("lsa_type", 5)) not in {5, 7}:
            raise OspfInputError(f"{ectx}: lsa_type must be 5 or 7.")
        _require_ipv4(ext.get("advertising_router"), "advertising_router", ectx)
        _require_ipv4(ext.get("forwarding_address", "0.0.0.0"), "forwarding_address", ectx)
        _require_bool(ext.get("p_bit", True), "p_bit", ectx)

    for v_i, vl in enumerate(dom.get("virtual_links", [])):
        vctx = f"domain '{name}' virtual_links[{v_i}]"
        if not isinstance(vl, dict):
            raise OspfInputError(f"{vctx} must be an object.")
        vl["router_a"] = _require_ipv4(vl.get("router_a"), "router_a", vctx)
        vl["router_b"] = _require_ipv4(vl.get("router_b"), "router_b", vctx)
        vl["transit_area"] = _normalize_area(vl.get("transit_area"), vctx)

    return dom


def load_input(path: Path) -> dict[str, Any]:
    """Load and strictly validate OSPF LSDB JSON snapshot."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise OspfInputError(f"Unable to read '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise OspfInputError(f"Malformed JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise OspfInputError("OSPF snapshot root must be a JSON object.")
    if not isinstance(doc.get("domains"), list) or not doc["domains"]:
        raise OspfInputError("Field 'domains' must be a non-empty list.")

    meta = doc.get("metadata") if isinstance(doc.get("metadata"), dict) else {}
    domains = [_validate_domain(d, i) for i, d in enumerate(doc["domains"])]
    return {"metadata": meta, "domains": domains}


def _dijkstra(
    nodes: set[str],
    adj: dict[str, list[tuple[str, int]]],
    source: str,
) -> tuple[dict[str, int], dict[str, list[str]]]:
    """Compute shortest OSPF path costs and deterministic paths using Dijkstra."""
    dist: dict[str, int] = {source: 0}
    paths: dict[str, list[str]] = {source: [source]}
    heap: list[tuple[int, str, list[str]]] = [(0, source, [source])]

    while heap:
        cur_cost, u, cur_path = heapq.heappop(heap)
        if cur_cost > dist.get(u, float("inf")):
            continue
        for v, weight in sorted(adj.get(u, []), key=lambda item: (item[1], item[0])):
            if v not in nodes:
                continue
            new_cost = cur_cost + weight
            new_path = cur_path + [v]
            if new_cost < dist.get(v, float("inf")) or (
                new_cost == dist.get(v, float("inf")) and new_path < paths.get(v, [])
            ):
                dist[v] = new_cost
                paths[v] = new_path
                heapq.heappush(heap, (new_cost, v, new_path))
    return dist, paths


def _connected_components(nodes: set[str], adj: dict[str, set[str]]) -> list[set[str]]:
    """Count and return connected components for an undirected node graph."""
    visited: set[str] = set()
    components: list[set[str]] = []
    for start in sorted(nodes):
        if start in visited:
            continue
        comp: set[str] = set()
        queue: deque[str] = deque([start])
        visited.add(start)
        while queue:
            u = queue.popleft()
            comp.add(u)
            for v in adj.get(u, set()):
                if v in nodes and v not in visited:
                    visited.add(v)
                    queue.append(v)
        components.append(comp)
    return components


def _evaluate_domain(dom: dict[str, Any]) -> tuple[DomainSummary, list[SpfPathResult], list[OspfFinding]]:
    findings: list[OspfFinding] = []
    dname = str(dom["domain_name"])
    target_ref_bw = int(dom.get("target_reference_bandwidth_mbps", 100000))
    routers: dict[str, dict[str, Any]] = {r["router_id"]: r for r in dom["routers"]}
    area_types: dict[str, str] = {a["area_id"]: str(a.get("area_type", "normal")).lower() for a in dom.get("areas", [])}

    # 1. Reference bandwidth domain consistency & cost compression checks
    ref_bws = {int(r.get("reference_bandwidth_mbps", 100)) for r in routers.values()}
    if len(ref_bws) > 1:
        findings.append(
            OspfFinding(
                severity="CRITICAL",
                category="OSPF_REF_BW_DOMAIN_MISMATCH",
                domain=dname,
                subject="reference-bandwidth",
                observed=f"distinct_ref_bws={sorted(ref_bws)}",
                expected=f"uniform auto-cost reference-bandwidth {target_ref_bw}",
                message="Routers in the OSPF domain use inconsistent 'auto-cost reference-bandwidth' values, causing asymmetric SPF calculations.",
                remediation=f"Standardize 'auto-cost reference-bandwidth {target_ref_bw}' on all routers in the domain.",
            )
        )

    domain_ref_bw = min(ref_bws)
    up_speeds = {int(lnk["speed_mbps"]) for lnk in dom["links"] if str(lnk.get("status", "up")).lower() == "up" and lnk.get("explicit_cost") is None}
    compressed_tiers = sorted({spd for spd in up_speeds if max(1, domain_ref_bw // spd) == 1})
    if domain_ref_bw <= 100 or len(compressed_tiers) > 1:
        findings.append(
            OspfFinding(
                severity="WARN",
                category="OSPF_REF_BW_COST_COMPRESSION",
                domain=dname,
                subject="auto-cost",
                observed=f"ref_bw={domain_ref_bw} Mbps, speeds_cost_1={compressed_tiers}",
                expected=f"reference-bandwidth >= {max(up_speeds or [target_ref_bw])}",
                message=f"OSPF reference bandwidth ({domain_ref_bw} Mbps) compresses multiple link speeds ({compressed_tiers} Mbps) to identical cost 1.",
                remediation=f"Configure 'auto-cost reference-bandwidth {target_ref_bw}' consistently on every router.",
            )
        )

    # 2. Link adjacency, MTU, network-type, timer, and LSA bidirectionality checks
    eff_adj: dict[str, list[tuple[str, int]]] = defaultdict(list)
    ideal_adj: dict[str, list[tuple[str, int]]] = defaultdict(list)
    area_graph: dict[str, dict[str, set[str]]] = defaultdict(lambda: defaultdict(set))
    active_links = 0

    for idx, lnk in enumerate(dom["links"]):
        lid = str(lnk.get("link_id") or f"link-{idx}")
        u = str(lnk["src_router_id"])
        v = str(lnk["dst_router_id"])
        area = str(lnk["area_id"])
        subj = f"{lid} ({u}<->{v}, area {area})"
        status = str(lnk.get("status", "up")).lower()
        bidir = bool(lnk.get("bidirectional_lsa", True))

        if not bidir:
            findings.append(
                OspfFinding(
                    severity="CRITICAL",
                    category="OSPF_UNIDIRECTIONAL_LSA_LINK",
                    domain=dname,
                    subject=subj,
                    observed="bidirectional_lsa=False",
                    expected="bidirectional Type-1/Type-2 LSA symmetry",
                    message="Link fails OSPF two-way/LSDB back-link check and is ignored by SPF.",
                    remediation="Investigate asymmetric packet drop, ACL, or missing OSPF passive/network statement on peer.",
                )
            )

        src_mtu, dst_mtu = int(lnk.get("src_mtu", 1500)), int(lnk.get("dst_mtu", 1500))
        src_ign, dst_ign = bool(lnk.get("src_mtu_ignore", False)), bool(lnk.get("dst_mtu_ignore", False))
        mtu_blocks_adj = False
        if src_mtu != dst_mtu:
            if src_ign and dst_ign:
                findings.append(
                    OspfFinding(
                        severity="WARN",
                        category="OSPF_MTU_IGNORE_MASKS_MISMATCH",
                        domain=dname,
                        subject=subj,
                        observed=f"src_mtu={src_mtu}, dst_mtu={dst_mtu}, mtu_ignore=True",
                        expected="matching interface MTUs without mtu-ignore",
                        message="Mismatched link MTUs masked by 'ip ospf mtu-ignore'; adjacency reaches FULL but risks jumbo/LSA blackholing.",
                        remediation="Align physical/L3 MTU on both ends and remove 'ip ospf mtu-ignore'.",
                    )
                )
            else:
                mtu_blocks_adj = True
                findings.append(
                    OspfFinding(
                        severity="CRITICAL",
                        category="OSPF_MTU_MISMATCH_EXSTART",
                        domain=dname,
                        subject=subj,
                        observed=f"src_mtu={src_mtu}, dst_mtu={dst_mtu}, mtu_ignore=({src_ign}/{dst_ign})",
                        expected=f"identical MTU ({max(src_mtu, dst_mtu)}) on both ends",
                        message="OSPF MTU mismatch traps neighbor adjacency in EXSTART/EXCHANGE, excluding link from SPF.",
                        remediation="Align 'ip mtu' / system MTU on both endpoints (avoid permanent mtu-ignore workarounds).",
                    )
                )

        src_nt = str(lnk.get("src_network_type", "point-to-point")).lower()
        dst_nt = str(lnk.get("dst_network_type", "point-to-point")).lower()
        nt_blocks_spf = src_nt != dst_nt
        if nt_blocks_spf:
            findings.append(
                OspfFinding(
                    severity="CRITICAL",
                    category="OSPF_NETWORK_TYPE_MISMATCH",
                    domain=dname,
                    subject=subj,
                    observed=f"src={src_nt}, dst={dst_nt}",
                    expected="matching OSPF network type (point-to-point on P2P links)",
                    message="OSPF network-type mismatch (e.g., broadcast vs point-to-point) breaks Type-1/Type-2 LSA SPF linkage despite neighbor adjacency.",
                    remediation="Configure 'ip ospf network point-to-point' consistently on both ends.",
                )
            )
        elif src_nt == "broadcast" and bool(lnk.get("is_p2p_subnet", False)):
            findings.append(
                OspfFinding(
                    severity="WARN",
                    category="OSPF_SUBOPTIMAL_BROADCAST_ON_P2P",
                    domain=dname,
                    subject=subj,
                    observed="network_type=broadcast on P2P subnet",
                    expected="ip ospf network point-to-point",
                    message="Point-to-point Ethernet link uses default 'broadcast' mode, incurring 40s DR Wait convergence delay and unnecessary Type-2 Network LSAs.",
                    remediation="Configure 'ip ospf network point-to-point' on /30 or /31 routed interfaces.",
                )
            )

        timer_blocks = (
            int(lnk.get("src_hello_sec", 10)) != int(lnk.get("dst_hello_sec", 10))
            or int(lnk.get("src_dead_sec", 40)) != int(lnk.get("dst_dead_sec", 40))
        )
        if timer_blocks:
            findings.append(
                OspfFinding(
                    severity="CRITICAL",
                    category="OSPF_TIMER_MISMATCH",
                    domain=dname,
                    subject=subj,
                    observed=f"src={lnk.get('src_hello_sec')}/{lnk.get('src_dead_sec')}, dst={lnk.get('dst_hello_sec')}/{lnk.get('dst_dead_sec')}",
                    expected="identical Hello/Dead timers",
                    message="OSPF Hello/Dead timer mismatch prevents neighbor formation.",
                    remediation="Align 'ip ospf hello-interval' and 'ip ospf dead-interval' across the link.",
                )
            )

        src_at = str(lnk.get("src_area_type", area_types.get(area, "normal"))).lower()
        dst_at = str(lnk.get("dst_area_type", area_types.get(area, "normal"))).lower()
        area_blocks = src_at != dst_at
        if area_blocks:
            findings.append(
                OspfFinding(
                    severity="CRITICAL",
                    category="OSPF_AREA_TYPE_MISMATCH",
                    domain=dname,
                    subject=subj,
                    observed=f"src_area_type={src_at}, dst_area_type={dst_at}",
                    expected="identical area stub/NSSA flags (E/N-bit)",
                    message="OSPF area type mismatch (E-bit / N-bit Hello mismatch) prevents adjacency formation.",
                    remediation=f"Align 'area {area} stub/nssa' definitions across all routers attached to the area.",
                )
            )

        if status != "up" or not bidir or mtu_blocks_adj or nt_blocks_spf or timer_blocks or area_blocks:
            continue

        active_links += 1
        src_ref = int(routers[u].get("reference_bandwidth_mbps", 100)) if u in routers else domain_ref_bw
        dst_ref = int(routers[v].get("reference_bandwidth_mbps", 100)) if v in routers else domain_ref_bw
        spd = int(lnk["speed_mbps"])
        explicit = lnk.get("explicit_cost")
        cost_uv = int(explicit) if explicit is not None else max(1, src_ref // spd)
        cost_vu = int(explicit) if explicit is not None else max(1, dst_ref // spd)
        ideal_cost = int(explicit) if explicit is not None else max(1, target_ref_bw // spd)

        eff_adj[u].append((v, cost_uv))
        eff_adj[v].append((u, cost_vu))
        ideal_adj[u].append((v, ideal_cost))
        ideal_adj[v].append((u, ideal_cost))
        area_graph[area][u].add(v)
        area_graph[area][v].add(u)

    # 3. Area 0 connectivity, partitioning, and virtual-link checks
    area_nodes: dict[str, set[str]] = defaultdict(set)
    for rid, rdata in routers.items():
        for a in rdata["areas"]:
            area_nodes[a].add(rid)

    area0_nodes = area_nodes.get("0.0.0.0", set())
    area0_adj: dict[str, set[str]] = {u: set(vs) for u, vs in area_graph.get("0.0.0.0", {}).items()}
    vlink_abrs: set[str] = set()

    for vl in dom.get("virtual_links", []):
        ra, rb, t_area = vl["router_a"], vl["router_b"], vl["transit_area"]
        t_type = area_types.get(t_area, "normal")
        if t_area == "0.0.0.0" or t_type != "normal":
            findings.append(
                OspfFinding(
                    severity="CRITICAL",
                    category="OSPF_VLINK_INVALID_TRANSIT_AREA",
                    domain=dname,
                    subject=f"virtual-link {ra}<->{rb} via {t_area}",
                    observed=f"transit_area={t_area} (type={t_type})",
                    expected="non-backbone 'normal' transit area",
                    message=f"OSPF virtual link cannot traverse area {t_area} (type '{t_type}').",
                    remediation="Terminate virtual link only across a normal non-backbone transit area.",
                )
            )
            continue
        # Verify transit area connects ra and rb
        t_comps = _connected_components(area_nodes.get(t_area, set()), area_graph.get(t_area, {}))
        connected_via_transit = any(ra in comp and rb in comp for comp in t_comps)
        if connected_via_transit:
            area0_adj.setdefault(ra, set()).add(rb)
            area0_adj.setdefault(rb, set()).add(ra)
            if ra in area0_nodes:
                vlink_abrs.add(rb)
            if rb in area0_nodes:
                vlink_abrs.add(ra)

    area0_comps = _connected_components(area0_nodes, area0_adj) if area0_nodes else []
    if len(area0_comps) > 1:
        findings.append(
            OspfFinding(
                severity="CRITICAL",
                category="OSPF_AREA0_PARTITIONED",
                domain=dname,
                subject="0.0.0.0",
                observed=f"components={len(area0_comps)} ({[sorted(c) for c in area0_comps]})",
                expected="single contiguous Area 0 backbone (1 component)",
                message="OSPF Area 0 backbone is partitioned into multiple disconnected components; inter-area traffic will blackhole.",
                remediation="Restore physical Area 0 adjacency or add a valid temporary OSPF virtual-link across a normal transit area.",
            )
        )

    for area_id, nodes in sorted(area_nodes.items()):
        if area_id == "0.0.0.0":
            continue
        comps = _connected_components(nodes, area_graph.get(area_id, {}))
        if len(comps) > 1:
            findings.append(
                OspfFinding(
                    severity="CRITICAL",
                    category="OSPF_AREA_PARTITIONED",
                    domain=dname,
                    subject=area_id,
                    observed=f"components={len(comps)}",
                    expected="1 connected component per area",
                    message=f"OSPF area {area_id} is partitioned internally.",
                    remediation="Repair intra-area adjacency so all routers share a unified LSDB view.",
                )
            )
        if not any((r in area0_nodes) or (r in vlink_abrs) for r in nodes):
            findings.append(
                OspfFinding(
                    severity="CRITICAL",
                    category="OSPF_AREA_ISOLATED_FROM_BACKBONE",
                    domain=dname,
                    subject=area_id,
                    observed="no ABR attached to Area 0.0.0.0",
                    expected="at least one active ABR connected to Area 0.0.0.0",
                    message=f"Non-backbone area {area_id} has no connection to Area 0.0.0.0; Type-3 inter-area summaries cannot propagate.",
                    remediation=f"Connect an ABR in area {area_id} to Area 0.0.0.0 (or configure a valid virtual link).",
                )
            )

    # 4. Dijkstra SPF execution & cost-compression path-inversion detection
    spf_src = str(ipaddress.IPv4Address(str(dom["spf_source_router"]).strip()))
    all_rids = set(routers.keys())
    eff_dist, eff_paths = _dijkstra(all_rids, eff_adj, spf_src)
    ideal_dist, ideal_paths = _dijkstra(all_rids, ideal_adj, spf_src)

    # Build speed lookup for path comparison
    edge_min_speed: dict[tuple[str, str], int] = {}
    for lnk in dom["links"]:
        u, v = lnk["src_router_id"], lnk["dst_router_id"]
        spd = int(lnk["speed_mbps"])
        for a, b in ((u, v), (v, u)):
            if (a, b) not in edge_min_speed or spd > edge_min_speed[(a, b)]:
                edge_min_speed[(a, b)] = spd

    def _bottleneck_mbps(path: list[str]) -> int:
        if len(path) < 2:
            return 0
        return min(edge_min_speed.get((path[i], path[i + 1]), 0) for i in range(len(path) - 1))

    spf_results: list[SpfPathResult] = []
    unreach_cnt = 0
    for dst in sorted(all_rids):
        if dst == spf_src:
            continue
        reachable = dst in eff_dist
        if not reachable:
            unreach_cnt += 1
            findings.append(
                OspfFinding(
                    severity="CRITICAL",
                    category="OSPF_UNREACHABLE_ROUTER",
                    domain=dname,
                    subject=f"{spf_src}->{dst}",
                    observed="unreachable in SPF graph",
                    expected="reachable via active OSPF adjacencies",
                    message=f"Router {dst} is unreachable from SPF root {spf_src} due to broken/mismatched OSPF links.",
                    remediation="Resolve upstream adjacency/MTU/network-type or partition failures.",
                )
            )
            spf_results.append(
                SpfPathResult(
                    domain=dname,
                    source_router=spf_src,
                    dest_router=dst,
                    reachable=False,
                    effective_cost=None,
                    ideal_cost=None,
                    effective_path=[],
                    ideal_path=[],
                    suboptimal_due_to_cost_compression=False,
                )
            )
            continue

        epath = eff_paths[dst]
        ipath = ideal_paths.get(dst, [])
        suboptimal = False
        if ipath and epath != ipath and _bottleneck_mbps(ipath) > _bottleneck_mbps(epath):
            suboptimal = True
            findings.append(
                OspfFinding(
                    severity="CRITICAL",
                    category="OSPF_COST_COMPRESSION_SUBOPTIMAL_PATH",
                    domain=dname,
                    subject=f"{spf_src}->{dst}",
                    observed=f"selected={epath} (cost={eff_dist[dst]}, bottleneck={_bottleneck_mbps(epath)}M)",
                    expected=f"ideal={ipath} (ideal_cost={ideal_dist[dst]}, bottleneck={_bottleneck_mbps(ipath)}M)",
                    message=f"Reference bandwidth {domain_ref_bw} Mbps cost compression causes SPF to route {spf_src}->{dst} over lower-speed link ({_bottleneck_mbps(epath)}M vs {_bottleneck_mbps(ipath)}M).",
                    remediation=f"Raise 'auto-cost reference-bandwidth {target_ref_bw}' across all routers so 10G/100G links beat 1G backup links.",
                )
            )

        spf_results.append(
            SpfPathResult(
                domain=dname,
                source_router=spf_src,
                dest_router=dst,
                reachable=True,
                effective_cost=eff_dist[dst],
                ideal_cost=ideal_dist.get(dst),
                effective_path=epath,
                ideal_path=ipath,
                suboptimal_due_to_cost_compression=suboptimal,
            )
        )

    # 5. Type-5 / Type-7 Forwarding Address (FA) Reachability
    internal_nets: list[tuple[ipaddress.IPv4Network, str]] = [
        (ipaddress.IPv4Network(str(p["prefix"]), strict=False), str(p.get("lsa_type", "intra_area")).lower())
        for p in dom.get("internal_prefixes", [])
    ]
    ext_lsas = dom.get("external_lsas", [])
    for ext in ext_lsas:
        pfx = str(ipaddress.IPv4Network(str(ext["prefix"]), strict=False))
        ltype = int(ext.get("lsa_type", 5))
        fa = str(ext.get("forwarding_address", "0.0.0.0"))
        p_bit = bool(ext.get("p_bit", True))
        adv_rtr = str(ext["advertising_router"])

        if ltype == 7 and not p_bit:
            findings.append(
                OspfFinding(
                    severity="WARN",
                    category="OSPF_NSSA_TYPE7_PBIT_CLEAR",
                    domain=dname,
                    subject=f"Type-7 {pfx} (adv={adv_rtr})",
                    observed="P-bit=False",
                    expected="P-bit=True for Type-7->Type-5 NSSA translation",
                    message=f"Type-7 LSA {pfx} has Propagate (P) bit cleared; NSSA ABR will not translate it into Type-5 for Area 0.",
                    remediation="Ensure NSSA ASBR does not set 'nssa translate type7 suppress-fa' improperly or verify ABR election.",
                )
            )

        if fa != "0.0.0.0":
            fa_addr = ipaddress.IPv4Address(fa)
            matches = [(net, lt) for net, lt in internal_nets if fa_addr in net]
            matches.sort(key=lambda item: item[0].prefixlen, reverse=True)
            best_match = matches[0] if matches else None
            # RFC 2328 / 3101: FA must be reachable via OSPF intra-area or inter-area route (not external / default / missing)
            valid_fa = (
                best_match is not None
                and best_match[1] in {"intra_area", "inter_area"}
                and best_match[0].prefixlen > 0
            )
            if not valid_fa:
                obs_reason = f"matched {best_match[0]} ({best_match[1]})" if best_match else "no OSPF intra/inter-area route to FA"
                findings.append(
                    OspfFinding(
                        severity="CRITICAL",
                        category="OSPF_UNREACHABLE_FORWARDING_ADDRESS",
                        domain=dname,
                        subject=f"Type-{ltype} {pfx} FA={fa}",
                        observed=obs_reason,
                        expected="intra_area or inter_area OSPF prefix covering Forwarding Address",
                        message=f"Type-{ltype} external LSA {pfx} specifies non-zero Forwarding Address {fa} without valid OSPF intra/inter-area reachability; routers silently skip RIB installation.",
                        remediation="Include the ASBR next-hop interface subnet in OSPF (passive-interface) or configure 'area <id> nssa translate type7 suppress-fa' where appropriate.",
                    )
                )

    sev_cnt = Counter(f.severity for f in findings)
    crit, warn = sev_cnt.get("CRITICAL", 0), sev_cnt.get("WARN", 0)
    status = "CRITICAL" if crit > 0 else ("WARN" if warn > 0 else "HEALTHY")
    summary = DomainSummary(
        domain_name=dname,
        status=status,
        routers_count=len(routers),
        links_count=len(dom["links"]),
        active_links_count=active_links,
        area0_components=len(area0_comps),
        external_lsas_checked=len(ext_lsas),
        unreachable_routers=unreach_cnt,
        critical_count=crit,
        warn_count=warn,
    )
    return summary, spf_results, findings


def analyze_ospf_lsdb(doc: dict[str, Any]) -> OspfAnalysisReport:
    """Analyze all OSPF domains in snapshot and return consolidated report."""
    summaries: list[DomainSummary] = []
    spf_all: list[SpfPathResult] = []
    findings_all: list[OspfFinding] = []

    for dom in doc["domains"]:
        s, spfs, fnds = _evaluate_domain(dom)
        summaries.append(s)
        spf_all.extend(spfs)
        findings_all.extend(fnds)

    findings_all.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.domain, f.category, f.subject))
    sev_counts = Counter(f.severity for f in findings_all)
    cat_counts = Counter(f.category for f in findings_all)

    if sev_counts.get("CRITICAL", 0) > 0:
        status, exit_code = "CRITICAL", 2
    elif sev_counts.get("WARN", 0) > 0:
        status, exit_code = "WARN", 1
    else:
        status, exit_code = "HEALTHY", 0

    meta = doc.get("metadata") or {}
    return OspfAnalysisReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        status=status,
        exit_code=exit_code,
        domains_analyzed=len(summaries),
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        domain_summaries=summaries,
        spf_results=spf_all,
        findings=findings_all,
    )


def render_json(report: OspfAnalysisReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: OspfAnalysisReport) -> str:
    """Render Markdown OSPF LSDB & SPF analysis report."""
    lines = [
        f"# OSPF LSDB, SPF & Forwarding Address Analysis (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        f"- **Domains Analyzed:** {report.domains_analyzed}",
        f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, WARN={report.counts_by_severity.get('WARN', 0)}",
        "",
        "## OSPF Domain Summary",
        "",
        "| Domain | Status | Routers | Active/Total Links | Area 0 Comps | Unreachable | Ext LSAs |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ]
    for s in report.domain_summaries:
        lines.append(
            f"| `{s.domain_name}` | `{s.status}` | {s.routers_count} | {s.active_links_count}/{s.links_count} | "
            f"{s.area0_components} | {s.unreachable_routers} | {s.external_lsas_checked} |"
        )

    if report.spf_results:
        lines.extend([
            "",
            "## Dijkstra SPF Paths",
            "",
            "| Domain | Src -> Dst | Reachable | Eff Cost | Ideal Cost | Effective Path | Cost-Compression Inversion |",
            "| --- | --- | --- | --- | --- | --- | --- |",
        ])
        for spf in report.spf_results:
            ep = " -> ".join(spf.effective_path) if spf.effective_path else "UNREACHABLE"
            lines.append(
                f"| `{spf.domain}` | `{spf.source_router}->{spf.dest_router}` | {spf.reachable} | "
                f"{spf.effective_cost} | {spf.ideal_cost} | `{ep}` | {spf.suboptimal_due_to_cost_compression} |"
            )

    if not report.findings:
        lines.extend(["", "All OSPF domains passed Area 0 connectivity, reference-bandwidth, adjacency, SPF, and FA checks."])
        return "\n".join(lines)

    lines.extend([
        "",
        "## Findings",
        "",
        "| Severity | Domain | Subject | Category | Observed | Expected | Message |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for f in report.findings:
        lines.append(
            f"| `{f.severity}` | `{f.domain}` | `{f.subject}` | `{f.category}` | "
            f"`{f.observed}` | `{f.expected}` | {f.message} |"
        )
    return "\n".join(lines)


def render_cli(report: OspfAnalysisReport) -> str:
    """Render concise terminal CLI report."""
    lines = [
        f"OSPF LSDB & SPF Analyzer | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"Domains: {report.domains_analyzed} | CRITICAL={report.counts_by_severity.get('CRITICAL', 0)} | WARN={report.counts_by_severity.get('WARN', 0)}",
        "-" * 96,
    ]
    for s in report.domain_summaries:
        lines.append(
            f"  [{s.status:<8}] {s.domain_name:<22} routers={s.routers_count} active_links={s.active_links_count}/{s.links_count} "
            f"area0_comps={s.area0_components} unreach={s.unreachable_routers} ext_lsas={s.external_lsas_checked}"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.domain} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All OSPF domains passed LSDB, SPF, reference-bandwidth, and FA reachability checks.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Analyze OSPF LSDB graphs, Dijkstra SPF, Area 0 partitions, cost compression, and Type-5/7 FA reachability."
    )
    parser.add_argument("input_pos", nargs="?", type=Path, help="Optional positional path to OSPF LSDB JSON.")
    parser.add_argument(
        "-i",
        "--input",
        dest="input_opt",
        type=Path,
        help=f"Path to OSPF LSDB JSON (default: {base_dir / 'sample_input.json'}).",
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
    except OspfInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = analyze_ospf_lsdb(doc)
    LOGGER.info("Analyzed %d OSPF domains -> status=%s exit=%d", report.domains_analyzed, report.status, report.exit_code)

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
