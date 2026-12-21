#!/usr/bin/env python3
"""Offline Multi-Site DCI SRLG Path Diversity & Hidden SPOF Auditor.

Models EuroForge DCI links mapped to Shared Risk Link Groups (SRLGs).
Simulates single-SRLG and single-carrier failures by removing all links sharing
that failure domain, detecting both graph partitions and hidden single-SRLG
single points of failure (SPOFs) on corridors with link_count >= 2.

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from collections import deque
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")


def _require_nonempty_str(data: dict[str, Any], key: str) -> str:
    val = data.get(key)
    if not isinstance(val, str) or not val.strip():
        raise ValueError(f"Field '{key}' must be a non-empty string.")
    if val.strip().lower() == "unknown":
        raise ValueError(f"Field '{key}' cannot be 'unknown' (insufficient evidence).")
    return val.strip()


def _require_int(data: dict[str, Any], key: str, minimum: int) -> int:
    val = data.get(key)
    if isinstance(val, bool) or not isinstance(val, int) or val < minimum:
        raise ValueError(f"Field '{key}' must be an integer >= {minimum}.")
    return val


def _require_number(
    data: dict[str, Any],
    key: str,
    minimum: float,
    *,
    exclusive_min: bool = False,
) -> float:
    val = data.get(key)
    if isinstance(val, bool) or not isinstance(val, (int, float)):
        raise ValueError(f"Field '{key}' must be a numeric value.")
    num = float(val)
    if (exclusive_min and num <= minimum) or (not exclusive_min and num < minimum):
        op = ">" if exclusive_min else ">="
        raise ValueError(f"Field '{key}' must be {op} {minimum}.")
    return num


def _require_bool(data: dict[str, Any], key: str, default: bool | None = None) -> bool:
    if key not in data:
        if default is not None:
            return default
        raise ValueError(f"Missing required boolean field '{key}'.")
    val = data[key]
    if not isinstance(val, bool):
        raise ValueError(f"Field '{key}' must be a boolean.")
    return val


def _connected_components(site_names: list[str], active_links: list[dict[str, Any]]) -> list[list[str]]:
    adj: dict[str, set[str]] = {s: set() for s in site_names}
    for link in active_links:
        adj[link["site_a"]].add(link["site_b"])
        adj[link["site_b"]].add(link["site_a"])

    visited: set[str] = set()
    components: list[list[str]] = []
    for start in site_names:
        if start in visited:
            continue
        comp: list[str] = []
        queue = deque([start])
        visited.add(start)
        while queue:
            cur = queue.popleft()
            comp.append(cur)
            for nxt in sorted(adj[cur]):
                if nxt not in visited:
                    visited.add(nxt)
                    queue.append(nxt)
        components.append(sorted(comp))
    return components


def audit_srlg_diversity(data: dict[str, Any]) -> dict[str, Any]:
    """Audit DCI link graph against SRLG and carrier single points of failure."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    fabric_name = str(data.get("fabric_name", "EUROFORGE-DCI-MESH")).strip() or "EUROFORGE-DCI-MESH"
    require_corridor_disjoint = _require_bool(data, "require_srlg_disjoint_per_corridor", default=True)
    require_carrier_diversity = _require_bool(data, "require_carrier_diversity", default=False)
    min_surviving_total_gbps = (
        _require_number(data, "min_surviving_total_capacity_gbps", 0.0)
        if "min_surviving_total_capacity_gbps" in data
        else 0.0
    )

    raw_sites = data.get("sites")
    if not isinstance(raw_sites, list) or len(raw_sites) < 2:
        raise ValueError("Field 'sites' must be a list of at least 2 site objects.")

    site_names: list[str] = []
    seen_site_ids: set[int] = set()
    sites_meta: dict[str, dict[str, Any]] = {}
    for idx, entry in enumerate(raw_sites):
        if not isinstance(entry, dict):
            raise ValueError(f"sites[{idx}] must be an object.")
        site_name = _require_nonempty_str(entry, "site_name")
        site_id = _require_int(entry, "site_id", 1)
        if site_name in sites_meta:
            raise ValueError(f"Contradictory topology: duplicate site_name '{site_name}'.")
        if site_id in seen_site_ids:
            raise ValueError(f"Contradictory topology: duplicate site_id '{site_id}'.")
        seen_site_ids.add(site_id)
        site_names.append(site_name)
        sites_meta[site_name] = {"site_name": site_name, "site_id": site_id}

    raw_links = data.get("links")
    if not isinstance(raw_links, list) or not raw_links:
        raise ValueError("Field 'links' must be a non-empty list of DCI link objects.")

    links: list[dict[str, Any]] = []
    seen_link_ids: set[str] = set()
    for idx, entry in enumerate(raw_links):
        if not isinstance(entry, dict):
            raise ValueError(f"links[{idx}] must be an object.")
        link_id = _require_nonempty_str(entry, "link_id")
        if link_id in seen_link_ids:
            raise ValueError(f"Contradictory topology: duplicate link_id '{link_id}'.")
        seen_link_ids.add(link_id)

        site_a = _require_nonempty_str(entry, "site_a")
        site_b = _require_nonempty_str(entry, "site_b")
        if site_a not in sites_meta or site_b not in sites_meta:
            raise ValueError(f"Link '{link_id}' references unknown site ('{site_a}' <-> '{site_b}').")
        if site_a == site_b:
            raise ValueError(f"Contradictory link '{link_id}': site_a and site_b cannot be identical ('{site_a}').")

        carrier = _require_nonempty_str(entry, "carrier")
        raw_srlgs = entry.get("srlgs")
        if not isinstance(raw_srlgs, list) or not raw_srlgs:
            raise ValueError(f"Link '{link_id}' must define a non-empty 'srlgs' list (missing SRLG evidence).")
        srlgs: list[str] = []
        for s_item in raw_srlgs:
            if not isinstance(s_item, str) or not s_item.strip() or s_item.strip().lower() == "unknown":
                raise ValueError(f"Link '{link_id}' contains invalid or 'unknown' SRLG entry.")
            if s_item.strip() not in srlgs:
                srlgs.append(s_item.strip())

        capacity_gbps = _require_number(entry, "capacity_gbps", 0.0, exclusive_min=True)
        admin_up = _require_bool(entry, "admin_up", default=True)
        bgw_a = str(entry["bgw_a"]).strip() if entry.get("bgw_a") is not None else None
        bgw_b = str(entry["bgw_b"]).strip() if entry.get("bgw_b") is not None else None

        links.append(
            {
                "link_id": link_id,
                "site_a": site_a,
                "site_b": site_b,
                "carrier": carrier,
                "srlgs": srlgs,
                "capacity_gbps": capacity_gbps,
                "admin_up": admin_up,
                "bgw_a": bgw_a,
                "bgw_b": bgw_b,
            }
        )

    active_links = [lnk for lnk in links if lnk["admin_up"]]
    if not active_links:
        raise ValueError("Contradictory topology: zero admin-up DCI links present.")

    baseline_components = _connected_components(site_names, active_links)
    baseline_connected = len(baseline_components) == 1

    # Corridor analysis
    corridors: dict[tuple[str, str], list[dict[str, Any]]] = {}
    for lnk in active_links:
        pair = tuple(sorted((lnk["site_a"], lnk["site_b"])))
        corridors.setdefault(pair, []).append(lnk)

    corridor_reports: list[dict[str, Any]] = []
    findings: list[dict[str, Any]] = []

    if not baseline_connected:
        findings.append(
            {
                "severity": "FAIL",
                "code": "BASELINE_TOPOLOGY_DISCONNECTED",
                "detail": f"Active links do not connect all sites; components={baseline_components}.",
            }
        )

    for (s_a, s_b), clinks in sorted(corridors.items()):
        corridor_name = f"{s_a} <-> {s_b}"
        carriers = sorted({lnk["carrier"] for lnk in clinks})
        srlg_sets = [set(lnk["srlgs"]) for lnk in clinks]
        common_srlgs = sorted(set.intersection(*srlg_sets)) if srlg_sets else []
        all_srlgs = sorted(set.union(*srlg_sets)) if srlg_sets else []
        total_cap = round(sum(lnk["capacity_gbps"] for lnk in clinks), 4)
        hidden_spof = len(clinks) >= 2 and len(common_srlgs) > 0

        if hidden_spof:
            findings.append(
                {
                    "severity": "FAIL" if require_corridor_disjoint else "WARN",
                    "code": "CORRIDOR_HIDDEN_SINGLE_SRLG_SPOF",
                    "detail": (
                        f"Corridor '{corridor_name}' has {len(clinks)} active links across {len(carriers)} carrier(s) "
                        f"({carriers}), but ALL links share SRLG(s) {common_srlgs}; a single cut drops direct capacity to 0 Gbps."
                    ),
                }
            )
        elif len(clinks) == 1:
            findings.append(
                {
                    "severity": "WARN",
                    "code": "CORRIDOR_SINGLE_LINK",
                    "detail": f"Corridor '{corridor_name}' has only 1 active link ({clinks[0]['link_id']}).",
                }
            )

        if len(clinks) >= 2 and len(carriers) == 1:
            findings.append(
                {
                    "severity": "FAIL" if require_carrier_diversity else "WARN",
                    "code": "CORRIDOR_SINGLE_CARRIER",
                    "detail": f"Corridor '{corridor_name}' has {len(clinks)} links all on single carrier '{carriers[0]}'.",
                }
            )

        corridor_reports.append(
            {
                "corridor": corridor_name,
                "active_link_count": len(clinks),
                "link_ids": [lnk["link_id"] for lnk in clinks],
                "total_capacity_gbps": total_cap,
                "carriers": carriers,
                "all_srlgs": all_srlgs,
                "common_srlgs_across_all_links": common_srlgs,
                "hidden_single_srlg_spof": hidden_spof,
            }
        )

    # Global single-SRLG failure simulation
    unique_srlgs = sorted({s for lnk in active_links for s in lnk["srlgs"]})
    srlg_simulations: list[dict[str, Any]] = []
    for srlg in unique_srlgs:
        failed = [lnk for lnk in active_links if srlg in lnk["srlgs"]]
        surviving = [lnk for lnk in active_links if srlg not in lnk["srlgs"]]
        comps = _connected_components(site_names, surviving)
        connected = len(comps) == 1
        surviving_cap = round(sum(lnk["capacity_gbps"] for lnk in surviving), 4)
        lost_cap = round(sum(lnk["capacity_gbps"] for lnk in failed), 4)

        if baseline_connected and not connected:
            findings.append(
                {
                    "severity": "FAIL",
                    "code": "GLOBAL_SRLG_PARTITION_SPOF",
                    "detail": (
                        f"Failing single SRLG '{srlg}' removes {len(failed)} link(s) ({[l['link_id'] for l in failed]}) "
                        f"and partitions the EuroForge site graph into {comps}."
                    ),
                }
            )
        elif surviving_cap < min_surviving_total_gbps:
            findings.append(
                {
                    "severity": "FAIL",
                    "code": "SRLG_SURVIVING_CAPACITY_BELOW_MIN",
                    "detail": (
                        f"Failing SRLG '{srlg}' leaves {surviving_cap} Gbps < required minimum "
                        f"{min_surviving_total_gbps} Gbps."
                    ),
                }
            )

        srlg_simulations.append(
            {
                "srlg": srlg,
                "failed_link_ids": [lnk["link_id"] for lnk in failed],
                "surviving_link_count": len(surviving),
                "lost_capacity_gbps": lost_cap,
                "surviving_capacity_gbps": surviving_cap,
                "site_graph_connected": connected,
                "components": comps,
            }
        )

    # Global single-carrier failure simulation
    unique_carriers = sorted({lnk["carrier"] for lnk in active_links})
    carrier_simulations: list[dict[str, Any]] = []
    for carrier in unique_carriers:
        failed = [lnk for lnk in active_links if lnk["carrier"] == carrier]
        surviving = [lnk for lnk in active_links if lnk["carrier"] != carrier]
        comps = _connected_components(site_names, surviving)
        connected = len(comps) == 1
        if baseline_connected and not connected:
            findings.append(
                {
                    "severity": "FAIL" if require_carrier_diversity else "WARN",
                    "code": "SINGLE_CARRIER_PARTITION_SPOF",
                    "detail": (
                        f"Failing carrier '{carrier}' removes {len(failed)} link(s) and partitions site graph into {comps}."
                    ),
                }
            )
        carrier_simulations.append(
            {
                "carrier": carrier,
                "failed_link_ids": [lnk["link_id"] for lnk in failed],
                "surviving_link_count": len(surviving),
                "surviving_capacity_gbps": round(sum(lnk["capacity_gbps"] for lnk in surviving), 4),
                "site_graph_connected": connected,
                "components": comps,
            }
        )

    if any(f["severity"] == "FAIL" for f in findings):
        status = "FAIL"
    elif any(f["severity"] == "WARN" for f in findings):
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "multisite-path-diversity",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": fabric_name,
        "status": status,
        "summary": {
            "site_count": len(site_names),
            "active_link_count": len(active_links),
            "inactive_link_count": len(links) - len(active_links),
            "baseline_connected": baseline_connected,
            "baseline_components": baseline_components,
            "unique_srlgs": unique_srlgs,
            "unique_carriers": unique_carriers,
        },
        "corridors": corridor_reports,
        "srlg_failure_simulations": srlg_simulations,
        "carrier_failure_simulations": carrier_simulations,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Multi-Site DCI SRLG Path Diversity & SPOF Auditor (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON SRLG topology input")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = audit_srlg_diversity(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    if report["status"] == "PASS":
        return 0
    if report["status"] == "WARN":
        return 1
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
