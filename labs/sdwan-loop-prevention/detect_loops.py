#!/usr/bin/env python3
"""Offline Cisco Catalyst SD-WAN routing loop prevention analyzer.

Simulated evidence (Device tested: 0). Stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


REQUIRED_TOP_KEYS = ("sites", "edges", "redistribution_rules", "prefixes")
VALID_PROTOCOLS = {"omp", "bgp", "ospf", "eigrp"}


def validate_input(data: Any) -> list[str]:
    """Validate input JSON structure and return a list of validation errors."""
    errors: list[str] = []
    if not isinstance(data, dict):
        return ["Top-level JSON must be an object."]
    for key in REQUIRED_TOP_KEYS:
        if key not in data or not isinstance(data[key], list):
            errors.append(f"Missing or invalid list field: '{key}'.")
    return errors


def _make_finding(
    code: str,
    severity: str,
    site_id: int | None,
    resource: str,
    message: str,
    remediation: str,
) -> dict[str, Any]:
    return {
        "code": code,
        "severity": severity,
        "site_id": site_id,
        "resource": resource,
        "message": message,
        "remediation": remediation,
    }


def _find_cycles(edges: list[tuple[str, str]]) -> list[list[str]]:
    """Find directed cycles using deterministic DFS."""
    graph: dict[str, list[str]] = {}
    for src, dst in edges:
        graph.setdefault(src, []).append(dst)
    for node in graph:
        graph[node].sort()

    cycles: list[list[str]] = []
    seen_canonical: set[tuple[str, ...]] = set()
    state: dict[str, int] = {}  # 0=unvisited, 1=visiting, 2=done
    stack: list[str] = []

    def dfs(node: str) -> None:
        state[node] = 1
        stack.append(node)
        for nxt in graph.get(node, []):
            nxt_state = state.get(nxt, 0)
            if nxt_state == 0:
                dfs(nxt)
            elif nxt_state == 1:
                idx = stack.index(nxt)
                cycle = stack[idx:] + [nxt]
                core = cycle[:-1]
                min_i = min(range(len(core)), key=lambda i: core[i])
                canonical = tuple(core[min_i:] + core[:min_i])
                if canonical not in seen_canonical:
                    seen_canonical.add(canonical)
                    cycles.append(cycle)
        stack.pop()
        state[node] = 2

    for node in sorted(graph):
        if state.get(node, 0) == 0:
            dfs(node)
    return cycles


def analyze_loops(data: dict[str, Any]) -> dict[str, Any]:
    """Analyze SD-WAN topology, redistribution, and prefix paths for loop risks."""
    errors = validate_input(data)
    if errors:
        raise ValueError("; ".join(errors))

    findings: list[dict[str, Any]] = []
    sites: list[dict[str, Any]] = data["sites"]
    edges: list[dict[str, Any]] = data["edges"]
    rules: list[dict[str, Any]] = data["redistribution_rules"]
    prefixes: list[dict[str, Any]] = data["prefixes"]
    adv_hops: list[dict[str, Any]] = data.get("advertisement_graph", [])

    # 1. Duplicate site_id across distinct site names
    site_id_map: dict[int, list[str]] = {}
    for site in sites:
        sid = int(site["site_id"])
        name = str(site["name"])
        site_id_map.setdefault(sid, []).append(name)
    for sid, names in sorted(site_id_map.items()):
        if len(set(names)) > 1:
            findings.append(
                _make_finding(
                    code="DUPLICATE_SITE_ID",
                    severity="HIGH",
                    site_id=sid,
                    resource=f"site_id:{sid}",
                    message=f"Site ID {sid} is shared by distinct sites: {', '.join(sorted(set(names)))}.",
                    remediation="Assign a unique site-id per branch or verify intentional shared-site full-mesh design.",
                )
            )

    # 2. Edge-level checks (OMP tag / BGP as-override / OSPF loop checks)
    edges_by_site: dict[int, list[dict[str, Any]]] = {}
    for edge in edges:
        sid = int(edge["site_id"])
        sys_ip = str(edge.get("system_ip", "unknown"))
        edges_by_site.setdefault(sid, []).append(edge)

        if edge.get("bgp_as_override") and not edge.get("bgp_soo_enabled"):
            findings.append(
                _make_finding(
                    code="BGP_AS_OVERRIDE_WITHOUT_SOO",
                    severity="HIGH",
                    site_id=sid,
                    resource=sys_ip,
                    message=f"Edge {sys_ip} uses BGP as-override without Site-of-Origin (SoO).",
                    remediation="Enable BGP SoO extended community on CE-facing neighbors to prevent dual-homed loops.",
                )
            )

        if edge.get("ospf_redistributed") and not edge.get("ospf_tag_filter"):
            findings.append(
                _make_finding(
                    code="OSPF_MISSING_TAG_FILTER",
                    severity="HIGH",
                    site_id=sid,
                    resource=sys_ip,
                    message=f"Edge {sys_ip} redistributes OSPF without route-tag filtering.",
                    remediation="Apply matching OSPF route-tag or rely on DN-bit/domain-id consistency across dual-homed edges.",
                )
            )

    # 3. Mutual redistribution check per site
    rules_by_site: dict[int, list[dict[str, Any]]] = {}
    for rule in rules:
        sid = int(rule["site_id"])
        src = str(rule.get("from_protocol", "")).lower()
        dst = str(rule.get("to_protocol", "")).lower()
        if src not in VALID_PROTOCOLS or dst not in VALID_PROTOCOLS:
            raise ValueError(f"Unsupported protocol pair {src}->{dst} on site {sid}.")
        rules_by_site.setdefault(sid, []).append(rule)

    for sid, site_rules in sorted(rules_by_site.items()):
        pairs: dict[tuple[str, str], dict[str, Any]] = {}
        for r in site_rules:
            pair = (str(r["from_protocol"]).lower(), str(r["to_protocol"]).lower())
            pairs[pair] = r
        checked: set[tuple[str, str]] = set()
        for (src, dst), r_fwd in sorted(pairs.items()):
            rev = (dst, src)
            canonical = tuple(sorted((src, dst)))
            if rev in pairs and canonical not in checked:
                checked.add(canonical)
                r_rev = pairs[rev]
                fwd_protected = bool(r_fwd.get("tag_filter_enabled")) and bool(r_fwd.get("omp_tag"))
                rev_protected = bool(r_rev.get("tag_filter_enabled")) and bool(r_rev.get("omp_tag"))
                if not (fwd_protected and rev_protected):
                    findings.append(
                        _make_finding(
                            code="MUTUAL_REDISTRIBUTION_NO_TAG",
                            severity="CRITICAL",
                            site_id=sid,
                            resource=f"{src}<->{dst}",
                            message=f"Site {sid} performs mutual redistribution ({src}<->{dst}) without bidirectional omp-tag filtering.",
                            remediation="Configure deterministic omp-tag values and inbound deny route-maps on both redistribution directions.",
                        )
                    )

    # 4. Prefix origin reflection check
    for pfx in prefixes:
        prefix_str = str(pfx["prefix"])
        origin_site = int(pfx["origin_site"])
        origin_ip = str(pfx.get("origin_system_ip", ""))
        seen_on = pfx.get("seen_on", [])
        for obs in seen_on:
            obs_site = int(obs["site_id"])
            obs_ip = str(obs.get("system_ip", ""))
            source_proto = str(obs.get("learned_from", "")).lower()
            via_site = obs.get("via_site_id")
            if obs_site == origin_site and via_site is not None and int(via_site) != origin_site:
                findings.append(
                    _make_finding(
                        code="OMP_ORIGIN_LOOP_REFLECTION",
                        severity="CRITICAL",
                        site_id=origin_site,
                        resource=prefix_str,
                        message=(
                            f"Prefix {prefix_str} originated at site {origin_site} ({origin_ip}) "
                            f"was re-learned on {obs_ip} via external site {via_site} ({source_proto})."
                        ),
                        remediation="Filter originated prefixes at the peer hub/site using OMP tag, SoO, or site-id policies.",
                    )
                )

    # 5. Directed advertisement cycle detection
    dir_edges: list[tuple[str, str]] = []
    for hop in adv_hops:
        src = str(hop["from"])
        dst = str(hop["to"])
        dir_edges.append((src, dst))
    cycles = _find_cycles(dir_edges)
    for cyc in cycles:
        findings.append(
            _make_finding(
                code="ADVERTISEMENT_CYCLE_DETECTED",
                severity="CRITICAL",
                site_id=None,
                resource=" -> ".join(cyc),
                message=f"Directed route advertisement cycle detected: {' -> '.join(cyc)}.",
                remediation="Break the redistribution or peering feedback loop with route-tag filtering or local preference policy.",
            )
        )

    severity_counts = {"CRITICAL": 0, "HIGH": 0, "MEDIUM": 0, "LOW": 0}
    for f in findings:
        sev = f["severity"]
        severity_counts[sev] = severity_counts.get(sev, 0) + 1

    has_blocking = severity_counts["CRITICAL"] > 0 or severity_counts["HIGH"] > 0
    return {
        "tool": "sdwan-loop-prevention",
        "simulated_evidence": True,
        "device_tested": 0,
        "status": "FAIL" if has_blocking else "PASS",
        "summary": {
            "sites_analyzed": len(sites),
            "edges_analyzed": len(edges),
            "redistribution_rules": len(rules),
            "prefixes_checked": len(prefixes),
            "cycles_found": len(cycles),
            "total_findings": len(findings),
            "severity_counts": severity_counts,
        },
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="SD-WAN Routing Loop Prevention Analyzer (offline)")
    parser.add_argument("--input", required=True, help="Path to JSON input fixture")
    args = parser.parse_args(argv)

    input_path = Path(args.input)
    try:
        raw = json.loads(input_path.read_text(encoding="utf-8"))
        report = analyze_loops(raw)
    except (OSError, json.JSONDecodeError, KeyError, ValueError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    return 0 if report["status"] == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
