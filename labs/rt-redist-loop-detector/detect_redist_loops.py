#!/usr/bin/env python3
"""Dual/Multi-ASBR Mutual Redistribution Loop & AD Inversion Detector (stdlib only).

Models multi-ASBR mutual redistribution graphs (EIGRP 90/170 <-> OSPF 110,
BGP 20/200, ISIS 115, RIP 120), detects steady-state and N-1 ASBR-failure
Administrative Distance (AD) inversion loops (e.g., OSPF 110 < EIGRP 170 or
OSPF 110 < iBGP 200), verifies defensive route-map tag-deny barriers across
ASBR pairs, checks distance ospf external / summary-metric overrides, and
validates IOS-XE subnets / seed-metric prerequisites.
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

LOGGER = logging.getLogger("rt_redist_loop_detector")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}

DEFAULT_AD: dict[str, int] = {
    "ebgp": 20,
    "eigrp_internal": 90,
    "igrp": 100,
    "ospf_intra": 110,
    "ospf_inter": 110,
    "ospf_external": 110,
    "isis": 115,
    "rip": 120,
    "eigrp_external": 170,
    "ibgp": 200,
}

VALID_PROTOCOLS = frozenset({"eigrp", "ospf", "bgp", "isis", "rip"})
VALID_SUBTYPES = frozenset(DEFAULT_AD.keys())


class RedistInputError(ValueError):
    """Raised when redistribution topology JSON fails file or schema validation."""


@dataclass(frozen=True)
class RedistFinding:
    """Single redistribution loop, tag-gap, or AD-inversion finding."""

    severity: str
    category: str
    topology: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class PrefixSimulationResult:
    """Steady-state and N-1 primary-ASBR-failure loop simulation for one prefix."""

    topology: str
    prefix: str
    origin_domain: str
    origin_subtype: str
    native_ad: int
    returned_ad: int | None
    steady_state_ad_inversion: bool
    tag_barrier_intact: bool
    loop_risk_on_failure: bool
    outcome: str


@dataclass(frozen=True)
class TopologySummary:
    """Aggregated evaluation summary for one redistribution topology."""

    topology_name: str
    status: str
    asbr_count: int
    rule_count: int
    cycles_detected: int
    prefixes_simulated: int
    critical_count: int
    warn_count: int


@dataclass(frozen=True)
class RedistReport:
    """Complete redistribution loop and AD inversion audit report."""

    site: str
    collected_utc: str
    status: str
    exit_code: int
    topologies_evaluated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    topology_summaries: list[TopologySummary]
    prefix_simulations: list[PrefixSimulationResult]
    findings: list[RedistFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_int(val: Any, field: str, ctx: str, minimum: int = 0, maximum: int = 255) -> int:
    if isinstance(val, bool) or not isinstance(val, int):
        raise RedistInputError(f"{ctx}: field '{field}' must be an integer.")
    if val < minimum or val > maximum:
        raise RedistInputError(f"{ctx}: field '{field}'={val} out of range [{minimum}..{maximum}].")
    return val


def _require_bool(val: Any, field: str, ctx: str) -> bool:
    if not isinstance(val, bool):
        raise RedistInputError(f"{ctx}: field '{field}' must be a boolean.")
    return val


def _validate_topology(topo: Any, idx: int) -> dict[str, Any]:
    ctx = f"topology[{idx}]"
    if not isinstance(topo, dict):
        raise RedistInputError(f"{ctx} must be a JSON object.")
    tname = str(topo.get("topology_name", "")).strip()
    if not tname:
        raise RedistInputError(f"{ctx}: missing non-empty 'topology_name'.")

    asbrs = topo.get("asbrs")
    if not isinstance(asbrs, list) or not asbrs:
        raise RedistInputError(f"topology '{tname}': 'asbrs' must be a non-empty list.")

    seen_hosts: set[str] = set()
    for a_i, asbr in enumerate(asbrs):
        actx = f"topology '{tname}' asbr[{a_i}]"
        if not isinstance(asbr, dict):
            raise RedistInputError(f"{actx} must be a JSON object.")
        host = str(asbr.get("hostname", "")).strip()
        if not host:
            raise RedistInputError(f"{actx}: missing non-empty 'hostname'.")
        if host in seen_hosts:
            raise RedistInputError(f"{actx}: duplicate ASBR hostname '{host}'.")
        seen_hosts.add(host)

        rid = str(asbr.get("router_id", "")).strip()
        try:
            ipaddress.IPv4Address(rid)
        except ipaddress.AddressValueError as exc:
            raise RedistInputError(f"{actx}: invalid router_id '{rid}'.") from exc

        ad_ov = asbr.get("ad_overrides", {})
        if not isinstance(ad_ov, dict):
            raise RedistInputError(f"{actx}: 'ad_overrides' must be an object.")
        for k, v in ad_ov.items():
            if k not in VALID_SUBTYPES:
                raise RedistInputError(f"{actx}: unknown ad_overrides key '{k}'.")
            _require_int(v, f"ad_overrides.{k}", actx, minimum=1, maximum=255)

        _require_bool(asbr.get("bgp_redistribute_internal", False), "bgp_redistribute_internal", actx)

        rules = asbr.get("redistributions", [])
        if not isinstance(rules, list):
            raise RedistInputError(f"{actx}: 'redistributions' must be a list.")
        for r_i, rule in enumerate(rules):
            rctx = f"{actx} rule[{r_i}]"
            if not isinstance(rule, dict):
                raise RedistInputError(f"{rctx} must be an object.")
            sp = str(rule.get("source_protocol", "")).strip().lower()
            tp = str(rule.get("target_protocol", "")).strip().lower()
            if sp not in VALID_PROTOCOLS or tp not in VALID_PROTOCOLS:
                raise RedistInputError(f"{rctx}: invalid source/target protocol '{sp}' -> '{tp}'.")
            if sp == tp:
                raise RedistInputError(f"{rctx}: source_protocol and target_protocol cannot match ('{sp}').")
            _require_bool(rule.get("subnets_keyword", True), "subnets_keyword", rctx)
            _require_bool(rule.get("seed_metric_configured", True), "seed_metric_configured", rctx)

            rm = rule.get("route_map")
            if rm is not None:
                if not isinstance(rm, dict):
                    raise RedistInputError(f"{rctx}: 'route_map' must be an object or null.")
                if rm.get("set_tag") is not None:
                    _require_int(rm["set_tag"], "route_map.set_tag", rctx, minimum=1, maximum=4294967295)
                deny_tags = rm.get("deny_tags", [])
                if not isinstance(deny_tags, list):
                    raise RedistInputError(f"{rctx}: 'route_map.deny_tags' must be a list.")
                for dt in deny_tags:
                    _require_int(dt, "route_map.deny_tags[]", rctx, minimum=1, maximum=4294967295)

        for s_i, sm in enumerate(asbr.get("summary_metrics", [])):
            sctx = f"{actx} summary_metrics[{s_i}]"
            if not isinstance(sm, dict):
                raise RedistInputError(f"{sctx} must be an object.")
            try:
                ipaddress.ip_network(str(sm.get("prefix", "")).strip(), strict=False)
            except ValueError as exc:
                raise RedistInputError(f"{sctx}: invalid prefix.") from exc
            _require_int(sm.get("null0_ad", 5), "null0_ad", sctx, minimum=1, maximum=255)

    for p_i, pfx in enumerate(topo.get("tracked_prefixes", [])):
        pctx = f"topology '{tname}' tracked_prefixes[{p_i}]"
        if not isinstance(pfx, dict):
            raise RedistInputError(f"{pctx} must be an object.")
        try:
            ipaddress.ip_network(str(pfx.get("prefix", "")).strip(), strict=False)
        except ValueError as exc:
            raise RedistInputError(f"{pctx}: invalid prefix.") from exc
        od = str(pfx.get("origin_domain", "")).strip().lower()
        osub = str(pfx.get("origin_subtype", "")).strip().lower()
        if od not in VALID_PROTOCOLS:
            raise RedistInputError(f"{pctx}: invalid origin_domain '{od}'.")
        if osub not in VALID_SUBTYPES:
            raise RedistInputError(f"{pctx}: invalid origin_subtype '{osub}'.")
        oasbr = str(pfx.get("origin_asbr", "")).strip()
        if oasbr not in seen_hosts:
            raise RedistInputError(f"{pctx}: origin_asbr '{oasbr}' not found in ASBRs.")

    return topo


def load_input(path: Path) -> dict[str, Any]:
    """Load and strictly validate redistribution topology JSON."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise RedistInputError(f"Unable to read '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise RedistInputError(f"Malformed JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise RedistInputError("Redistribution snapshot root must be a JSON object.")
    if not isinstance(doc.get("topologies"), list) or not doc["topologies"]:
        raise RedistInputError("Field 'topologies' must be a non-empty list.")

    meta = doc.get("metadata") if isinstance(doc.get("metadata"), dict) else {}
    topologies = [_validate_topology(t, i) for i, t in enumerate(doc["topologies"])]
    return {"metadata": meta, "topologies": topologies}


def _effective_ad(asbr: dict[str, Any], subtype: str) -> int:
    ov = asbr.get("ad_overrides", {})
    if subtype in ov:
        return int(ov[subtype])
    return DEFAULT_AD[subtype]


def _target_external_subtype(target_protocol: str) -> str:
    return {
        "eigrp": "eigrp_external",
        "ospf": "ospf_external",
        "bgp": "ibgp",
        "isis": "isis",
        "rip": "rip",
    }[target_protocol]


def _find_protocol_cycles(edges: list[tuple[str, str, str, dict[str, Any]]]) -> list[tuple[str, ...]]:
    """Find elementary directed cycles among routing protocols."""
    adj: dict[str, set[str]] = defaultdict(set)
    nodes: set[str] = set()
    for _, src, dst, _ in edges:
        adj[src].add(dst)
        nodes.add(src)
        nodes.add(dst)

    cycles: set[tuple[str, ...]] = set()

    def dfs(start: str, cur: str, path: list[str], seen: set[str]) -> None:
        for nxt in sorted(adj.get(cur, set())):
            if nxt == start and len(path) >= 2:
                min_idx = path.index(min(path))
                canon = tuple(path[min_idx:] + path[:min_idx])
                cycles.add(canon)
            elif nxt not in seen:
                seen.add(nxt)
                dfs(start, nxt, path + [nxt], seen)
                seen.remove(nxt)

    for n in sorted(nodes):
        dfs(n, n, [n], {n})
    return sorted(cycles)


def _evaluate_topology(topo: dict[str, Any]) -> tuple[TopologySummary, list[PrefixSimulationResult], list[RedistFinding]]:
    findings: list[RedistFinding] = []
    tname = str(topo["topology_name"])
    asbrs: dict[str, dict[str, Any]] = {str(a["hostname"]): a for a in topo["asbrs"]}

    # Flatten directional redistribution edges: (asbr_name, src_proto, dst_proto, rule_dict)
    edges: list[tuple[str, str, str, dict[str, Any]]] = []
    for host, asbr in asbrs.items():
        for rule in asbr.get("redistributions", []):
            edges.append((host, str(rule["source_protocol"]).lower(), str(rule["target_protocol"]).lower(), rule))

        if bool(asbr.get("bgp_redistribute_internal", False)):
            if any(str(r["source_protocol"]).lower() == "bgp" for r in asbr.get("redistributions", [])):
                findings.append(
                    RedistFinding(
                        severity="CRITICAL",
                        category="REDIST_BGP_INTERNAL_ENABLED",
                        topology=tname,
                        subject=host,
                        observed="bgp_redistribute_internal=True",
                        expected="bgp_redistribute_internal=False (or strict IGP/BGP boundary)",
                        message="ASBR enables 'bgp redistribute-internal' into IGP; iBGP lacks eBGP loop guards and AD 200 inversions cause routing loops.",
                        remediation="Remove 'bgp redistribute-internal' and keep transit prefixes inside BGP/MPLS.",
                    )
                )

        for sm in asbr.get("summary_metrics", []):
            if int(sm.get("null0_ad", 5)) == 255 and not bool(sm.get("tagged_deny", False)):
                findings.append(
                    RedistFinding(
                        severity="WARN",
                        category="REDIST_SUMMARY_NULL0_DISABLED",
                        topology=tname,
                        subject=f"{host} ({sm['prefix']})",
                        observed="null0_ad=255, tagged_deny=False",
                        expected="Null0 AD 5 retained or strict tag-deny filtering",
                        message="Summary Null0 discard AD raised to 255 without tag protection, weakening loop suppression during aggregate failover.",
                        remediation="Preserve default Null0 summary discard AD (5) or enforce inbound tag-deny route-maps.",
                    )
                )

    # Check AD override consistency across multiple ASBRs
    if len(asbrs) > 1:
        for subtype in ("ospf_external", "eigrp_external", "eigrp_internal", "ibgp"):
            vals = {host: _effective_ad(a, subtype) for host, a in asbrs.items()}
            if len(set(vals.values())) > 1:
                findings.append(
                    RedistFinding(
                        severity="WARN",
                        category="REDIST_INCONSISTENT_AD_OVERRIDE",
                        topology=tname,
                        subject=f"ad_overrides.{subtype}",
                        observed=vals,
                        expected="uniform AD settings across all peer ASBRs",
                        message=f"Peer ASBRs configure conflicting AD values for {subtype}, creating asymmetric failover and loop risk.",
                        remediation=f"Align 'distance' overrides for {subtype} identically across all ASBRs.",
                    )
                )

    cycles = _find_protocol_cycles(edges)
    cycle_edges: set[tuple[str, str]] = set()
    for cyc in cycles:
        for i in range(len(cyc)):
            cycle_edges.add((cyc[i], cyc[(i + 1) % len(cyc)]))

    # Check IOS-XE redistribution prerequisites and route-map tag hygiene on cyclic edges
    outbound_tags_by_edge: dict[tuple[str, str], list[tuple[str, int]]] = defaultdict(list)
    for host, src, dst, rule in edges:
        rid = str(rule.get("rule_id") or f"{src}->{dst}")
        subj = f"{host}:{rid} ({src}->{dst})"
        in_cycle = (src, dst) in cycle_edges

        if dst == "ospf" and not bool(rule.get("subnets_keyword", True)):
            findings.append(
                RedistFinding(
                    severity="CRITICAL",
                    category="REDIST_OSPF_MISSING_SUBNETS",
                    topology=tname,
                    subject=subj,
                    observed="subnets_keyword=False",
                    expected="redistribute ... subnets",
                    message="OSPF redistribution omits 'subnets' keyword; IOS-XE silently drops all classless CIDR prefixes.",
                    remediation="Append 'subnets' to OSPF 'redistribute' configuration.",
                )
            )

        if dst == "eigrp" and not bool(rule.get("seed_metric_configured", True)):
            findings.append(
                RedistFinding(
                    severity="CRITICAL",
                    category="REDIST_EIGRP_MISSING_SEED_METRIC",
                    topology=tname,
                    subject=subj,
                    observed="seed_metric_configured=False",
                    expected="default-metric or route-map set metric",
                    message="EIGRP redistribution lacks seed metric ('default-metric' or 'set metric'); EIGRP silently discards redistributed routes.",
                    remediation="Configure 'default-metric <bw> <delay> 255 1 1500' or 'set metric' in route-map.",
                )
            )

        rm = rule.get("route_map")
        if rm is None:
            if in_cycle:
                findings.append(
                    RedistFinding(
                        severity="CRITICAL",
                        category="REDIST_MISSING_ROUTE_MAP",
                        topology=tname,
                        subject=subj,
                        observed="route_map=None",
                        expected="route-map with deny tag + set tag",
                        message="Mutual redistribution rule has no route-map; zero tag-based loop prevention exists.",
                        remediation="Attach a defensive route-map denying peer-domain tags and setting a domain-origin tag.",
                    )
                )
            continue

        set_tag = rm.get("set_tag")
        deny_tags = set(int(t) for t in rm.get("deny_tags", []))
        if in_cycle:
            if set_tag is None:
                findings.append(
                    RedistFinding(
                        severity="CRITICAL",
                        category="REDIST_MISSING_SET_TAG",
                        topology=tname,
                        subject=subj,
                        observed=f"route_map={rm.get('name', 'unnamed')}, set_tag=None",
                        expected="explicit 'set tag <N>' on redistributed routes",
                        message="Mutual redistribution route-map fails to stamp an egress tag; downstream ASBRs cannot identify feedback loops.",
                        remediation="Add 'set tag <domain_tag>' in the outbound permit sequence of the route-map.",
                    )
                )
            else:
                outbound_tags_by_edge[(src, dst)].append((host, int(set_tag)))

            if not deny_tags:
                findings.append(
                    RedistFinding(
                        severity="CRITICAL",
                        category="REDIST_MISSING_TAG_DENY_GUARD",
                        topology=tname,
                        subject=subj,
                        observed=f"route_map={rm.get('name', 'unnamed')}, deny_tags=[]",
                        expected="explicit deny sequence matching peer ASBR tag(s)",
                        message="Mutual redistribution route-map has no tag-deny clause, permitting re-injection of routes returning from the other domain.",
                        remediation="Add sequence 10 'deny' matching tags injected by peer ASBRs.",
                    )
                )

    # Verify cross-ASBR tag-barrier closure for every cycle edge (A -> B must be denied by B -> ... -> A)
    for host_b, src_b, dst_b, rule_b in edges:
        if (src_b, dst_b) not in cycle_edges:
            continue
        rm_b = rule_b.get("route_map")
        if not rm_b:
            continue
        deny_b = set(int(t) for t in rm_b.get("deny_tags", []))
        # Check all upstream tags entering src_b from protocols in cycles with dst_b
        for (u_src, u_dst), tag_list in outbound_tags_by_edge.items():
            if u_dst == src_b and (u_src == dst_b or (dst_b, u_src) in cycle_edges or any(u_src in c and src_b in c and dst_b in c for c in cycles)):
                for host_a, tag_a in tag_list:
                    if tag_a not in deny_b:
                        findings.append(
                            RedistFinding(
                                severity="CRITICAL",
                                category="REDIST_TAG_DENY_GAP_LOOP_RISK",
                                topology=tname,
                                subject=f"{host_b}:{rule_b.get('rule_id', src_b + '->' + dst_b)}",
                                observed=f"{host_a} sets tag {tag_a} ({u_src}->{u_dst}), {host_b} denies {sorted(deny_b)}",
                                expected=f"{host_b} deny_tags includes {tag_a}",
                                message=f"Tag mismatch across ASBR pair: '{host_a}' stamps tag {tag_a} into {src_b}, but '{host_b}' does not deny tag {tag_a} when redistributing back into {dst_b}.",
                                remediation=f"Add 'match tag {tag_a}' in a 'deny' sequence on {host_b}'s {src_b}->{dst_b} route-map.",
                            )
                        )

    # Simulate tracked prefixes across steady state and N-1 primary ASBR failure
    simulations: list[PrefixSimulationResult] = []
    for pfx_cfg in topo.get("tracked_prefixes", []):
        pfx = str(ipaddress.ip_network(str(pfx_cfg["prefix"]), strict=False))
        o_dom = str(pfx_cfg["origin_domain"]).lower()
        o_sub = str(pfx_cfg["origin_subtype"]).lower()
        o_asbr = str(pfx_cfg["origin_asbr"])
        test_fail = bool(pfx_cfg.get("primary_asbr_failure_test", True))

        native_ad_origin = _effective_ad(asbrs[o_asbr], o_sub)

        # Trace propagation out of origin_domain via origin_asbr (or any ASBR)
        out_rules = [
            (h, s, d, r) for h, s, d, r in edges
            if s == o_dom and h == o_asbr
            and not (d == "ospf" and not bool(r.get("subnets_keyword", True)))
            and not (d == "eigrp" and not bool(r.get("seed_metric_configured", True)))
        ]

        worst_returned_ad: int | None = None
        any_steady_inv = False
        all_barriers_intact = True
        any_failure_loop = False

        for _, _, target_dom, out_rule in out_rules:
            out_rm = out_rule.get("route_map")
            out_tag = int(out_rm["set_tag"]) if (out_rm and out_rm.get("set_tag") is not None) else None
            target_sub = _target_external_subtype(target_dom)

            # Check return rules target_dom -> o_dom on peer ASBRs (or any ASBR)
            return_rules = [(h, s, d, r) for h, s, d, r in edges if s == target_dom and d == o_dom]
            for peer_h, _, _, ret_rule in return_rules:
                peer_obj = asbrs[peer_h]
                peer_native_ad = _effective_ad(peer_obj, o_sub)
                peer_returned_ad = _effective_ad(peer_obj, target_sub)
                if worst_returned_ad is None or peer_returned_ad < worst_returned_ad:
                    worst_returned_ad = peer_returned_ad

                ret_rm = ret_rule.get("route_map")
                ret_deny = set(int(t) for t in ret_rm.get("deny_tags", [])) if ret_rm else set()
                tag_blocked = out_tag is not None and out_tag in ret_deny
                if not tag_blocked:
                    all_barriers_intact = False

                steady_inv = peer_returned_ad < peer_native_ad
                if steady_inv:
                    any_steady_inv = True
                    if not tag_blocked:
                        any_failure_loop = True
                        findings.append(
                            RedistFinding(
                                severity="CRITICAL",
                                category="REDIST_STEADY_STATE_AD_INVERSION_LOOP",
                                topology=tname,
                                subject=f"{pfx} ({o_dom}->{target_dom}->{o_dom} via {peer_h})",
                                observed=f"returned_ad={peer_returned_ad} ({target_sub}) < native_ad={peer_native_ad} ({o_sub}), tag_blocked=False",
                                expected="tag deny barrier AND returned_ad > native_ad (e.g., distance ospf external 175)",
                                message=f"Steady-state AD inversion on {peer_h}: {target_sub} (AD {peer_returned_ad}) beats {o_sub} (AD {peer_native_ad}) without tag blocking, causing immediate re-redistribution loop.",
                                remediation=f"Add tag deny filtering and adjust 'distance' so {target_sub} AD exceeds {peer_native_ad}.",
                            )
                        )
                    else:
                        findings.append(
                            RedistFinding(
                                severity="WARN",
                                category="REDIST_SUBOPTIMAL_AD_INVERSION",
                                topology=tname,
                                subject=f"{pfx} ({peer_h})",
                                observed=f"returned_ad={peer_returned_ad} ({target_sub}) < native_ad={peer_native_ad} ({o_sub}), tag_blocked=True",
                                expected=f"returned_ad > native_ad (e.g., distance ospf external > {peer_native_ad})",
                                message=f"Tag barrier prevents loop back into {o_dom}, but {peer_h} still prefers {target_sub} (AD {peer_returned_ad}) over native {o_sub} (AD {peer_native_ad}), causing suboptimal detouring.",
                                remediation=f"Raise {target_sub} AD (e.g., 'distance ospf external {peer_native_ad + 5}') on all ASBRs.",
                            )
                        )

                # N-1 failure test: primary ASBR loses native route, checks if feedback survives via peer
                if test_fail and not tag_blocked and not steady_inv:
                    # Wait: if origin_asbr loses native route, or peer learns via target_dom and origin_asbr
                    # loses native 90 -> origin_asbr installs target_dom (AD 110) and re-injects or peer injects EIGRP ext 170!
                    any_failure_loop = True
                    findings.append(
                        RedistFinding(
                            severity="CRITICAL",
                            category="REDIST_AD_INVERSION_LOOP_ON_FAILURE",
                            topology=tname,
                            subject=f"{pfx} (N-1 failure of {o_asbr})",
                            observed=f"tag_blocked=False when {o_asbr} drops native {o_sub} (AD {native_ad_origin}) vs {target_sub} (AD {peer_returned_ad})",
                            expected="tag-deny barrier blocks re-injection during primary ASBR failover",
                            message=f"When primary ASBR {o_asbr} loses native {pfx}, {peer_h} lacks tag blocking and feeds {target_sub} (AD {peer_returned_ad}) back into {o_dom} (external AD {DEFAULT_AD.get(o_dom + '_external', native_ad_origin)}), sustaining a control-plane loop.",
                            remediation="Implement bidirectional route-map tag-deny guards and align external ADs across all ASBRs.",
                        )
                    )

        outcome = "LOOP_DETECTED" if any_failure_loop else ("SUBOPTIMAL_AD_DETOUR" if any_steady_inv else "LOOP_FREE")
        simulations.append(
            PrefixSimulationResult(
                topology=tname,
                prefix=pfx,
                origin_domain=o_dom,
                origin_subtype=o_sub,
                native_ad=native_ad_origin,
                returned_ad=worst_returned_ad,
                steady_state_ad_inversion=any_steady_inv,
                tag_barrier_intact=all_barriers_intact,
                loop_risk_on_failure=any_failure_loop,
                outcome=outcome,
            )
        )

    sev_cnt = Counter(f.severity for f in findings)
    crit, warn = sev_cnt.get("CRITICAL", 0), sev_cnt.get("WARN", 0)
    status = "CRITICAL" if crit > 0 else ("WARN" if warn > 0 else "HEALTHY")
    summary = TopologySummary(
        topology_name=tname,
        status=status,
        asbr_count=len(asbrs),
        rule_count=len(edges),
        cycles_detected=len(cycles),
        prefixes_simulated=len(simulations),
        critical_count=crit,
        warn_count=warn,
    )
    return summary, simulations, findings


def detect_redist_loops(doc: dict[str, Any]) -> RedistReport:
    """Evaluate all mutual redistribution topologies and return report."""
    summaries: list[TopologySummary] = []
    sims_all: list[PrefixSimulationResult] = []
    findings_all: list[RedistFinding] = []

    for topo in doc["topologies"]:
        s, sims, fnds = _evaluate_topology(topo)
        summaries.append(s)
        sims_all.extend(sims)
        findings_all.extend(fnds)

    findings_all.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.topology, f.category, f.subject))
    sev_counts = Counter(f.severity for f in findings_all)
    cat_counts = Counter(f.category for f in findings_all)

    if sev_counts.get("CRITICAL", 0) > 0:
        status, exit_code = "CRITICAL", 2
    elif sev_counts.get("WARN", 0) > 0:
        status, exit_code = "WARN", 1
    else:
        status, exit_code = "HEALTHY", 0

    meta = doc.get("metadata") or {}
    return RedistReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        status=status,
        exit_code=exit_code,
        topologies_evaluated=len(summaries),
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        topology_summaries=summaries,
        prefix_simulations=sims_all,
        findings=findings_all,
    )


def render_json(report: RedistReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: RedistReport) -> str:
    """Render Markdown redistribution loop & AD inversion report."""
    lines = [
        f"# Mutual Redistribution Loop & AD Inversion Report (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        f"- **Topologies Evaluated:** {report.topologies_evaluated}",
        f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, WARN={report.counts_by_severity.get('WARN', 0)}",
        "",
        "## Topology Summary",
        "",
        "| Topology | Status | ASBRs | Rules | Cycles | Prefixes | Critical | Warn |",
        "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for s in report.topology_summaries:
        lines.append(
            f"| `{s.topology_name}` | `{s.status}` | {s.asbr_count} | {s.rule_count} | "
            f"{s.cycles_detected} | {s.prefixes_simulated} | {s.critical_count} | {s.warn_count} |"
        )

    if report.prefix_simulations:
        lines.extend([
            "",
            "## Prefix AD & Failure Loop Simulation",
            "",
            "| Topology | Prefix | Origin | Native AD | Returned AD | Steady Inversion | Tag Barrier | Outcome |",
            "| --- | --- | --- | --- | --- | --- | --- | --- |",
        ])
        for p in report.prefix_simulations:
            lines.append(
                f"| `{p.topology}` | `{p.prefix}` | `{p.origin_subtype}` | {p.native_ad} | "
                f"{p.returned_ad} | {p.steady_state_ad_inversion} | {p.tag_barrier_intact} | `{p.outcome}` |"
            )

    if not report.findings:
        lines.extend(["", "All mutual redistribution topologies maintain closed tag-deny barriers and loop-free AD ordering."])
        return "\n".join(lines)

    lines.extend([
        "",
        "## Findings",
        "",
        "| Severity | Topology | Subject | Category | Observed | Expected | Message |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for f in report.findings:
        lines.append(
            f"| `{f.severity}` | `{f.topology}` | `{f.subject}` | `{f.category}` | "
            f"`{f.observed}` | `{f.expected}` | {f.message} |"
        )
    return "\n".join(lines)


def render_cli(report: RedistReport) -> str:
    """Render concise terminal summary."""
    lines = [
        f"Redistribution Loop Detector | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"Topologies: {report.topologies_evaluated} | CRITICAL={report.counts_by_severity.get('CRITICAL', 0)} | WARN={report.counts_by_severity.get('WARN', 0)}",
        "-" * 96,
    ]
    for s in report.topology_summaries:
        lines.append(
            f"  [{s.status:<8}] {s.topology_name:<26} asbrs={s.asbr_count} rules={s.rule_count} "
            f"cycles={s.cycles_detected} sims={s.prefixes_simulated}"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.topology} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All redistribution topologies passed tag-barrier, AD-inversion, and prerequisite checks.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Detect mutual redistribution AD inversion loops and verify route-map tag barriers."
    )
    parser.add_argument("input_pos", nargs="?", type=Path, help="Optional positional path to redistribution JSON.")
    parser.add_argument(
        "-i",
        "--input",
        dest="input_opt",
        type=Path,
        help=f"Path to redistribution JSON (default: {base_dir / 'sample_input.json'}).",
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
    except RedistInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = detect_redist_loops(doc)
    LOGGER.info("Evaluated %d topologies -> status=%s exit=%d", report.topologies_evaluated, report.status, report.exit_code)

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
