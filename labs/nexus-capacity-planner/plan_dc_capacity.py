#!/usr/bin/env python3
"""Offline Data Center Leaf-Spine Capacity & Oversubscription Planner.

Evaluates synthetic Nexus leaf-spine rack designs for:
- Server-facing vs uplink bandwidth and nominal oversubscription ratio
- Degraded N-1 spine failure capacity and oversubscription
- N+1 maintenance capacity against projected demand
- Growth + headroom shortfall (nominal and N-1)
- Single-flow 5-tuple ECMP pinning / bandwidth ceiling warnings

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import math
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
VALID_NIC_MODELS = {"active-active", "active-standby"}
VALID_REDUNDANCY = {"dual-leaf", "single-leaf"}


def _require_number(value: Any, field: str, context: str, *, min_val: float = 0.0, strictly_positive: bool = False) -> float:
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise ValueError(f"Field '{field}' in {context} must be a number, got {type(value).__name__}.")
    num = float(value)
    if math.isnan(num) or math.isinf(num):
        raise ValueError(f"Field '{field}' in {context} must be finite.")
    if strictly_positive and num <= 0.0:
        raise ValueError(f"Field '{field}' in {context} must be > 0.")
    if not strictly_positive and num < min_val:
        raise ValueError(f"Field '{field}' in {context} must be >= {min_val}.")
    return num


def _require_int(value: Any, field: str, context: str, *, min_val: int = 0) -> int:
    if isinstance(value, bool) or not isinstance(value, int):
        raise ValueError(f"Field '{field}' in {context} must be an integer, got {type(value).__name__}.")
    if value < min_val:
        raise ValueError(f"Field '{field}' in {context} must be >= {min_val}.")
    return value


def evaluate_capacity(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate leaf-spine fabric capacity, N-1 resilience, and ECMP flow risk."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    for required_key in ("spine_count", "uplink_speed_gbps", "racks"):
        if required_key not in data:
            raise ValueError(f"Missing required top-level key: '{required_key}'.")

    fabric_name = str(data.get("fabric_name", "UNKNOWN-FABRIC")).strip() or "UNKNOWN-FABRIC"
    spine_count = _require_int(data["spine_count"], "spine_count", "fabric", min_val=1)
    uplink_speed_gbps = _require_number(data["uplink_speed_gbps"], "uplink_speed_gbps", "fabric", strictly_positive=True)
    max_oversub = _require_number(
        data.get("max_oversubscription_ratio", 3.0),
        "max_oversubscription_ratio",
        "fabric",
        strictly_positive=True,
    )
    growth_pct = _require_number(data.get("growth_pct", 0.0), "growth_pct", "fabric", min_val=0.0)
    headroom_pct = _require_number(data.get("headroom_pct", 0.0), "headroom_pct", "fabric", min_val=0.0)

    racks = data["racks"]
    if not isinstance(racks, list) or len(racks) == 0:
        raise ValueError("Field 'racks' must be a non-empty list.")

    growth_multiplier = (1.0 + growth_pct / 100.0) * (1.0 + headroom_pct / 100.0)

    fabric_findings: list[dict[str, Any]] = []
    if spine_count < 2:
        fabric_findings.append({
            "severity": "CRITICAL",
            "code": "NO_SPINE_REDUNDANCY",
            "message": f"Fabric '{fabric_name}' has only {spine_count} spine(s); N-1 spine failure causes total inter-rack outage.",
        })

    rack_reports: list[dict[str, Any]] = []
    seen_rack_ids: set[str] = set()
    total_server_gbps = 0.0
    total_uplink_gbps = 0.0
    total_n_minus_1_gbps = 0.0
    total_projected_demand_gbps = 0.0

    for idx, rack in enumerate(racks):
        if not isinstance(rack, dict):
            raise ValueError(f"Rack entry at index {idx} must be a JSON object.")
        rack_id = str(rack.get("rack_id", "")).strip()
        if not rack_id:
            raise ValueError(f"Rack entry at index {idx} is missing non-empty 'rack_id'.")
        if rack_id in seen_rack_ids:
            raise ValueError(f"Duplicate rack_id '{rack_id}'.")
        seen_rack_ids.add(rack_id)

        ctx = f"rack '{rack_id}'"
        for req_rack_key in ("server_count", "server_nic_speed_gbps", "leaf_uplinks_total", "peak_traffic_gbps"):
            if req_rack_key not in rack:
                raise ValueError(f"Missing required field '{req_rack_key}' in {ctx}.")

        server_count = _require_int(rack["server_count"], "server_count", ctx, min_val=0)
        nic_speed_gbps = _require_number(rack["server_nic_speed_gbps"], "server_nic_speed_gbps", ctx, strictly_positive=True)
        nics_per_server = _require_int(rack.get("nics_per_server", 2), "nics_per_server", ctx, min_val=1)
        active_nic_model = str(rack.get("active_nic_model", "active-active")).strip().lower()
        if active_nic_model not in VALID_NIC_MODELS:
            raise ValueError(f"Invalid active_nic_model '{active_nic_model}' in {ctx}; expected one of {sorted(VALID_NIC_MODELS)}.")

        leaf_redundancy = str(rack.get("leaf_redundancy", "dual-leaf")).strip().lower()
        if leaf_redundancy not in VALID_REDUNDANCY:
            raise ValueError(f"Invalid leaf_redundancy '{leaf_redundancy}' in {ctx}; expected one of {sorted(VALID_REDUNDANCY)}.")

        leaf_uplinks_total = _require_int(rack["leaf_uplinks_total"], "leaf_uplinks_total", ctx, min_val=0)
        peak_traffic_gbps = _require_number(rack["peak_traffic_gbps"], "peak_traffic_gbps", ctx, min_val=0.0)
        single_flow_gbps = _require_number(rack.get("single_flow_gbps", 0.0), "single_flow_gbps", ctx, min_val=0.0)

        if active_nic_model == "active-active" and leaf_redundancy == "single-leaf" and nics_per_server < 1:
            raise ValueError(f"Contradictory NIC/leaf configuration in {ctx}.")
        if single_flow_gbps > peak_traffic_gbps and peak_traffic_gbps > 0.0:
            raise ValueError(f"Contradictory input in {ctx}: single_flow_gbps ({single_flow_gbps}) exceeds peak_traffic_gbps ({peak_traffic_gbps}).")

        effective_nics = 1 if active_nic_model == "active-standby" else nics_per_server
        server_facing_gbps = round(server_count * effective_nics * nic_speed_gbps, 2)
        uplink_nominal_gbps = round(leaf_uplinks_total * uplink_speed_gbps, 2)
        projected_demand_gbps = round(peak_traffic_gbps * growth_multiplier, 2)

        # Worst-case single spine loss removes ceil(leaf_uplinks_total / spine_count) uplinks
        lost_uplinks_on_spine_fail = math.ceil(leaf_uplinks_total / spine_count) if leaf_uplinks_total > 0 else 0
        n_minus_1_uplinks = max(0, leaf_uplinks_total - lost_uplinks_on_spine_fail)
        n_minus_1_gbps = round(n_minus_1_uplinks * uplink_speed_gbps, 2)

        oversub_nominal = round(server_facing_gbps / uplink_nominal_gbps, 2) if uplink_nominal_gbps > 0 else None
        oversub_n_minus_1 = round(server_facing_gbps / n_minus_1_gbps, 2) if n_minus_1_gbps > 0 else None

        nominal_shortfall_gbps = round(max(0.0, projected_demand_gbps - uplink_nominal_gbps), 2)
        n_minus_1_shortfall_gbps = round(max(0.0, projected_demand_gbps - n_minus_1_gbps), 2)
        n_plus_1_maintenance_ok = n_minus_1_gbps >= projected_demand_gbps and n_minus_1_gbps > 0

        findings: list[dict[str, str]] = []

        if leaf_uplinks_total == 0 or uplink_nominal_gbps == 0:
            findings.append({
                "severity": "CRITICAL",
                "code": "ZERO_UPLINK_CAPACITY",
                "message": "Rack has 0 leaf-to-spine uplinks; inter-rack forwarding is impossible.",
            })
        elif leaf_uplinks_total < spine_count:
            findings.append({
                "severity": "WARN",
                "code": "INCOMPLETE_SPINE_MESH",
                "message": f"Rack has {leaf_uplinks_total} uplinks across {spine_count} spines; not dual-homed to every spine.",
            })
        elif leaf_uplinks_total % spine_count != 0:
            findings.append({
                "severity": "WARN",
                "code": "ASYMMETRIC_SPINE_UPLINKS",
                "message": f"{leaf_uplinks_total} uplinks do not divide evenly across {spine_count} spines, creating uneven N-1 loss.",
            })

        if leaf_redundancy == "single-leaf":
            findings.append({
                "severity": "WARN",
                "code": "SINGLE_LEAF_SPOF",
                "message": "Single Top-of-Rack leaf creates a leaf hardware/upgrade single point of failure.",
            })

        if oversub_nominal is not None and oversub_nominal > max_oversub:
            findings.append({
                "severity": "CRITICAL",
                "code": "NOMINAL_OVERSUBSCRIPTION_EXCEEDED",
                "message": f"Nominal oversubscription {oversub_nominal}:1 exceeds policy target {max_oversub}:1.",
            })
        elif oversub_n_minus_1 is not None and oversub_n_minus_1 > max_oversub:
            findings.append({
                "severity": "WARN",
                "code": "N_MINUS_1_OVERSUBSCRIPTION_EXCEEDED",
                "message": f"Degraded N-1 oversubscription {oversub_n_minus_1}:1 exceeds policy target {max_oversub}:1.",
            })

        if nominal_shortfall_gbps > 0:
            findings.append({
                "severity": "CRITICAL",
                "code": "GROWTH_HEADROOM_SHORTFALL",
                "message": f"Projected demand {projected_demand_gbps} Gbps exceeds nominal uplink {uplink_nominal_gbps} Gbps by {nominal_shortfall_gbps} Gbps.",
            })
        elif n_minus_1_shortfall_gbps > 0:
            findings.append({
                "severity": "WARN",
                "code": "N_PLUS_1_MAINTENANCE_SHORTFALL",
                "message": f"Projected demand {projected_demand_gbps} Gbps exceeds N-1 spine capacity {n_minus_1_gbps} Gbps by {n_minus_1_shortfall_gbps} Gbps.",
            })

        if single_flow_gbps > uplink_speed_gbps:
            findings.append({
                "severity": "CRITICAL",
                "code": "SINGLE_FLOW_EXCEEDS_UPLINK_SPEED",
                "message": f"Single 5-tuple flow ({single_flow_gbps} Gbps) exceeds physical uplink link speed ({uplink_speed_gbps} Gbps); ECMP cannot split one flow across links.",
            })
        elif single_flow_gbps >= 0.8 * uplink_speed_gbps and single_flow_gbps > 0:
            findings.append({
                "severity": "WARN",
                "code": "SINGLE_FLOW_5TUPLE_ECMP_PINNING",
                "message": f"Single 5-tuple flow ({single_flow_gbps} Gbps) reaches >=80% of one {uplink_speed_gbps} Gbps uplink; 5-tuple ECMP pins elephant flows to one spine path.",
            })

        severities = {f["severity"] for f in findings}
        if "CRITICAL" in severities:
            rack_status = "CRITICAL"
        elif "WARN" in severities:
            rack_status = "WARN"
        else:
            rack_status = "PASS"

        total_server_gbps += server_facing_gbps
        total_uplink_gbps += uplink_nominal_gbps
        total_n_minus_1_gbps += n_minus_1_gbps
        total_projected_demand_gbps += projected_demand_gbps

        rack_reports.append({
            "rack_id": rack_id,
            "status": rack_status,
            "server_facing_gbps": server_facing_gbps,
            "uplink_nominal_gbps": uplink_nominal_gbps,
            "n_minus_1_gbps": n_minus_1_gbps,
            "oversubscription_nominal": oversub_nominal,
            "oversubscription_n_minus_1": oversub_n_minus_1,
            "peak_traffic_gbps": peak_traffic_gbps,
            "projected_demand_gbps": projected_demand_gbps,
            "nominal_shortfall_gbps": nominal_shortfall_gbps,
            "n_minus_1_shortfall_gbps": n_minus_1_shortfall_gbps,
            "n_plus_1_maintenance_ok": n_plus_1_maintenance_ok,
            "single_flow_gbps": single_flow_gbps,
            "findings": findings,
        })

    all_severities = {f["severity"] for f in fabric_findings} | {r["status"] for r in rack_reports}
    if "CRITICAL" in all_severities:
        overall_status = "CRITICAL"
    elif "WARN" in all_severities:
        overall_status = "WARN"
    else:
        overall_status = "PASS"

    return {
        "tool": "nexus-capacity-planner",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": fabric_name,
        "status": overall_status,
        "parameters": {
            "spine_count": spine_count,
            "uplink_speed_gbps": uplink_speed_gbps,
            "max_oversubscription_ratio": max_oversub,
            "growth_pct": growth_pct,
            "headroom_pct": headroom_pct,
            "compound_multiplier": round(growth_multiplier, 4),
        },
        "fabric_summary": {
            "rack_count": len(rack_reports),
            "total_server_facing_gbps": round(total_server_gbps, 2),
            "total_uplink_nominal_gbps": round(total_uplink_gbps, 2),
            "total_n_minus_1_gbps": round(total_n_minus_1_gbps, 2),
            "total_projected_demand_gbps": round(total_projected_demand_gbps, 2),
            "fabric_oversubscription_nominal": round(total_server_gbps / total_uplink_gbps, 2) if total_uplink_gbps > 0 else None,
            "fabric_oversubscription_n_minus_1": round(total_server_gbps / total_n_minus_1_gbps, 2) if total_n_minus_1_gbps > 0 else None,
            "n_plus_1_all_racks_ok": all(r["n_plus_1_maintenance_ok"] for r in rack_reports) and spine_count >= 2,
        },
        "fabric_findings": fabric_findings,
        "racks": rack_reports,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Nexus Leaf-Spine DC Capacity Planner (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON capacity input")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = evaluate_capacity(data)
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
