#!/usr/bin/env python3
"""Offline Cisco Catalyst SD-WAN transport cost & SLA optimizer.

Simulated evidence (Device tested: 0). Stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


def _meets_sla(circuit: dict[str, Any], app: dict[str, Any]) -> bool:
    return (
        float(circuit["latency_ms"]) <= float(app["max_latency_ms"])
        and float(circuit["jitter_ms"]) <= float(app["max_jitter_ms"])
        and float(circuit["loss_pct"]) <= float(app["max_loss_pct"])
    )


def optimize_wan_cost(data: dict[str, Any]) -> dict[str, Any]:
    """Recommend lowest-cost SLA-compliant primary/backup circuits per app."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    for key in ("sites", "circuits"):
        if key not in data or not isinstance(data[key], list):
            raise ValueError(f"Missing or invalid list key: '{key}'.")

    circuits_by_site: dict[str, list[dict[str, Any]]] = {}
    for c in data["circuits"]:
        bw = float(c["bandwidth_mbps"])
        cost = float(c["monthly_cost_usd"])
        if bw <= 0 or cost < 0:
            raise ValueError(f"Invalid bandwidth/cost on circuit '{c.get('circuit_id')}'.")
        entry = dict(c)
        entry["cost_per_mbps"] = cost / bw
        entry["remaining_mbps"] = bw
        circuits_by_site.setdefault(str(c["site_id"]), []).append(entry)

    baseline_total = 0.0
    optimized_used_circuits: set[tuple[str, str]] = set()
    circuit_lookup: dict[tuple[str, str], dict[str, Any]] = {}
    for sid, clist in circuits_by_site.items():
        for c in clist:
            cid = str(c["circuit_id"])
            circuit_lookup[(sid, cid)] = c
            baseline_total += float(c["monthly_cost_usd"])

    site_results: list[dict[str, Any]] = []
    findings: list[dict[str, Any]] = []

    for site in data["sites"]:
        sid = str(site["site_id"])
        site_circuits = circuits_by_site.get(sid, [])
        apps = site.get("apps", [])
        assignments: list[dict[str, Any]] = []

        # Schedule highest criticality first, then highest bandwidth
        sorted_apps = sorted(
            apps,
            key=lambda a: (0 if str(a.get("criticality", "")).lower() == "critical" else 1, -float(a["bandwidth_mbps"])),
        )

        for app in sorted_apps:
            aname = str(app["name"])
            need_bw = float(app["bandwidth_mbps"])
            crit = str(app.get("criticality", "normal")).lower()

            compliant = [c for c in site_circuits if _meets_sla(c, app)]
            compliant_with_cap = [c for c in compliant if c["remaining_mbps"] >= need_bw]
            compliant_with_cap.sort(key=lambda c: (c["cost_per_mbps"], float(c["latency_ms"])))

            if not compliant_with_cap:
                reason = "no_sla_compliant_circuit" if not compliant else "insufficient_capacity"
                findings.append(
                    {
                        "code": "APP_SLA_UNSATISFIED",
                        "severity": "CRITICAL" if crit == "critical" else "HIGH",
                        "site_id": sid,
                        "app": aname,
                        "detail": f"App '{aname}' ({need_bw} Mbps) at site '{sid}' has no viable circuit ({reason}).",
                    }
                )
                assignments.append(
                    {
                        "app": aname,
                        "criticality": crit,
                        "bandwidth_mbps": need_bw,
                        "primary_circuit": None,
                        "backup_circuit": None,
                        "status": "UNSATISFIED",
                    }
                )
                continue

            primary = compliant_with_cap[0]
            primary["remaining_mbps"] -= need_bw
            optimized_used_circuits.add((sid, str(primary["circuit_id"])))

            backup_candidates = [
                c
                for c in compliant
                if str(c["circuit_id"]) != str(primary["circuit_id"]) and float(c["bandwidth_mbps"]) >= need_bw
            ]
            backup_candidates.sort(key=lambda c: (c["cost_per_mbps"], float(c["latency_ms"])))
            backup = backup_candidates[0] if backup_candidates else None
            if backup and crit == "critical":
                optimized_used_circuits.add((sid, str(backup["circuit_id"])))
            elif not backup and crit == "critical":
                findings.append(
                    {
                        "code": "CRITICAL_APP_SINGLE_CIRCUIT_SPOF",
                        "severity": "HIGH",
                        "site_id": sid,
                        "app": aname,
                        "detail": f"Critical app '{aname}' at site '{sid}' lacks an SLA-compliant backup circuit.",
                    }
                )

            assignments.append(
                {
                    "app": aname,
                    "criticality": crit,
                    "bandwidth_mbps": need_bw,
                    "primary_circuit": primary["circuit_id"],
                    "primary_color": primary["color"],
                    "backup_circuit": backup["circuit_id"] if backup else None,
                    "backup_color": backup["color"] if backup else None,
                    "status": "ASSIGNED",
                }
            )

        site_results.append({"site_id": sid, "assignments": assignments})

    optimized_total = sum(float(circuit_lookup[key]["monthly_cost_usd"]) for key in optimized_used_circuits)
    # Allow explicit baseline override if provided (e.g., current legacy MPLS bill)
    baseline_cost = float(data.get("baseline_monthly_cost_usd", baseline_total))
    savings = baseline_cost - optimized_total
    savings_pct = (savings / baseline_cost * 100.0) if baseline_cost > 0 else 0.0

    has_blocking = any(f["severity"] in ("CRITICAL", "HIGH") for f in findings)
    return {
        "tool": "sdwan-wan-cost-optimizer",
        "simulated_evidence": True,
        "device_tested": 0,
        "status": "WARNINGS" if has_blocking else "OPTIMIZED",
        "summary": {
            "sites_evaluated": len(data["sites"]),
            "circuits_evaluated": len(data["circuits"]),
            "baseline_monthly_usd": round(baseline_cost, 2),
            "optimized_monthly_usd": round(optimized_total, 2),
            "monthly_savings_usd": round(savings, 2),
            "savings_pct": round(savings_pct, 2),
            "used_circuits": sorted(f"{s}:{c}" for s, c in optimized_used_circuits),
            "total_findings": len(findings),
        },
        "site_results": site_results,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="SD-WAN WAN Cost Optimizer (offline)")
    parser.add_argument("--input", required=True, help="Path to JSON WAN cost fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = optimize_wan_cost(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    return 0 if report["status"] == "OPTIMIZED" else 1


if __name__ == "__main__":
    raise SystemExit(main())
