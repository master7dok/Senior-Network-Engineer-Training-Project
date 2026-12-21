#!/usr/bin/env python3
"""Offline Spine-Leaf Clos EVPN Fabric Capacity Planner.

Calculates per-leaf and fabric-wide access bandwidth, uplink bandwidth, normal
oversubscription ratio, growth-adjusted oversubscription ratio, failure-state
degraded oversubscription ratio, ECMP path width, and 5-tuple single-flow
throughput ceiling. Validates negative, zero, and contradictory inputs.

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
VALID_REDUNDANCY_MODES = {"standalone", "vpc-anycast", "evpn-esi"}


def _require_int(data: dict[str, Any], key: str, minimum: int) -> int:
    val = data.get(key)
    if isinstance(val, bool) or not isinstance(val, int) or val < minimum:
        raise ValueError(f"Field '{key}' must be an integer >= {minimum}.")
    return val


def _require_number(data: dict[str, Any], key: str, minimum: float, exclusive_min: bool = False) -> float:
    val = data.get(key)
    if isinstance(val, bool) or not isinstance(val, (int, float)):
        raise ValueError(f"Field '{key}' must be a numeric value.")
    num = float(val)
    if (exclusive_min and num <= minimum) or (not exclusive_min and num < minimum):
        op = ">" if exclusive_min else ">="
        raise ValueError(f"Field '{key}' must be {op} {minimum}.")
    return num


def plan_evpn_fabric(data: dict[str, Any]) -> dict[str, Any]:
    """Compute Clos EVPN capacity metrics and validate topology constraints."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    fabric_name = str(data.get("fabric_name", "EVPN-CLOS-FABRIC")).strip() or "EVPN-CLOS-FABRIC"
    spine_count = _require_int(data, "spine_count", 1)
    leaf_count = _require_int(data, "leaf_count", 1)
    uplinks_per_leaf_per_spine = _require_int(data, "uplinks_per_leaf_per_spine", 1)
    uplink_speed_gbps = _require_number(data, "uplink_speed_gbps", 0.0, exclusive_min=True)
    server_ports_per_leaf = _require_int(data, "server_ports_per_leaf", 1)
    server_port_speed_gbps = _require_number(data, "server_port_speed_gbps", 0.0, exclusive_min=True)

    raw_mode = data.get("redundancy_mode")
    if not isinstance(raw_mode, str) or raw_mode.strip().lower() not in VALID_REDUNDANCY_MODES:
        raise ValueError(f"Field 'redundancy_mode' must be one of {sorted(VALID_REDUNDANCY_MODES)}.")
    redundancy_mode = raw_mode.strip().lower()

    if redundancy_mode == "vpc-anycast":
        if leaf_count < 2 or leaf_count % 2 != 0:
            raise ValueError(
                f"Contradictory topology: 'vpc-anycast' requires an even leaf_count >= 2 (got {leaf_count})."
            )
    elif redundancy_mode == "evpn-esi" and leaf_count < 2:
        raise ValueError(
            f"Contradictory topology: 'evpn-esi' requires leaf_count >= 2 for multihoming (got {leaf_count})."
        )

    growth_pct = _require_number(data, "growth_pct", 0.0) if "growth_pct" in data else 0.0
    failed_spines = _require_int(data, "failed_spines", 0) if "failed_spines" in data else 0
    failed_uplinks_per_leaf = (
        _require_int(data, "failed_uplinks_per_leaf", 0) if "failed_uplinks_per_leaf" in data else 0
    )

    max_normal_ratio = (
        _require_number(data, "max_oversubscription_ratio", 0.0, exclusive_min=True)
        if "max_oversubscription_ratio" in data
        else 3.0
    )
    max_degraded_ratio = (
        _require_number(data, "max_degraded_oversubscription_ratio", 0.0, exclusive_min=True)
        if "max_degraded_oversubscription_ratio" in data
        else 4.0
    )
    if max_degraded_ratio < max_normal_ratio:
        raise ValueError(
            "Contradictory thresholds: 'max_degraded_oversubscription_ratio' cannot be less than 'max_oversubscription_ratio'."
        )

    if failed_spines >= spine_count:
        raise ValueError(
            f"Contradictory failure scenario: failed_spines ({failed_spines}) >= spine_count ({spine_count}) leaves zero active spines."
        )

    total_uplinks_per_leaf = spine_count * uplinks_per_leaf_per_spine
    surviving_spines = spine_count - failed_spines
    uplinks_after_spine_loss = surviving_spines * uplinks_per_leaf_per_spine
    if failed_uplinks_per_leaf >= uplinks_after_spine_loss:
        raise ValueError(
            f"Contradictory failure scenario: failed_uplinks_per_leaf ({failed_uplinks_per_leaf}) exhausts all {uplinks_after_spine_loss} remaining uplinks after spine loss."
        )

    degraded_uplinks_per_leaf = uplinks_after_spine_loss - failed_uplinks_per_leaf

    per_leaf_access_bw_gbps = round(server_ports_per_leaf * server_port_speed_gbps, 4)
    per_leaf_uplink_bw_gbps = round(total_uplinks_per_leaf * uplink_speed_gbps, 4)
    degraded_leaf_uplink_bw_gbps = round(degraded_uplinks_per_leaf * uplink_speed_gbps, 4)

    fabric_access_bw_gbps = round(per_leaf_access_bw_gbps * leaf_count, 4)
    fabric_uplink_bw_gbps = round(per_leaf_uplink_bw_gbps * leaf_count, 4)

    growth_factor = 1.0 + (growth_pct / 100.0)
    growth_adjusted_access_bw_gbps = round(per_leaf_access_bw_gbps * growth_factor, 4)

    normal_os = round(per_leaf_access_bw_gbps / per_leaf_uplink_bw_gbps, 4)
    growth_os = round(growth_adjusted_access_bw_gbps / per_leaf_uplink_bw_gbps, 4)
    degraded_os = round(per_leaf_access_bw_gbps / degraded_leaf_uplink_bw_gbps, 4)
    degraded_growth_os = round(growth_adjusted_access_bw_gbps / degraded_leaf_uplink_bw_gbps, 4)

    single_flow_ceiling_gbps = round(min(server_port_speed_gbps, uplink_speed_gbps), 4)

    redundancy_notes = {
        "standalone": "Single-homed access per leaf; leaf failure isolates attached hosts without dual-homing.",
        "vpc-anycast": (
            f"{leaf_count // 2} vPC leaf pair(s) sharing Anycast VTEP VIPs; requires vPC peer-link sizing "
            "and symmetric VLAN/VNI consistency to avoid orphan-port blackholing."
        ),
        "evpn-esi": (
            f"EVPN Type-1/Type-4 ESI all-active multihoming across {leaf_count} leaves; no vPC peer-link "
            "required and supports arbitrary (>= 2) leaf counts with per-flow ECMP aliasing."
        ),
    }[redundancy_mode]

    findings: list[dict[str, Any]] = []
    if normal_os > max_normal_ratio:
        findings.append({
            "severity": "FAIL",
            "code": "NORMAL_OVERSUBSCRIPTION_EXCEEDED",
            "detail": f"Normal oversubscription {normal_os}:1 exceeds max_oversubscription_ratio {max_normal_ratio}:1.",
        })
    if degraded_os > max_degraded_ratio:
        findings.append({
            "severity": "FAIL",
            "code": "DEGRADED_OVERSUBSCRIPTION_EXCEEDED",
            "detail": f"Failure-state oversubscription {degraded_os}:1 exceeds max_degraded_oversubscription_ratio {max_degraded_ratio}:1.",
        })
    if normal_os <= max_normal_ratio and growth_os > max_normal_ratio:
        findings.append({
            "severity": "WARN",
            "code": "GROWTH_NORMAL_OVERSUBSCRIPTION_RISK",
            "detail": f"Growth-adjusted (+{growth_pct}%) oversubscription {growth_os}:1 exceeds normal target {max_normal_ratio}:1.",
        })
    if degraded_os <= max_degraded_ratio and degraded_growth_os > max_degraded_ratio:
        findings.append({
            "severity": "WARN",
            "code": "GROWTH_DEGRADED_OVERSUBSCRIPTION_RISK",
            "detail": f"Growth-adjusted failure-state oversubscription {degraded_growth_os}:1 exceeds degraded target {max_degraded_ratio}:1.",
        })

    if any(f["severity"] == "FAIL" for f in findings):
        status = "FAIL"
    elif any(f["severity"] == "WARN" for f in findings):
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "evpn-fabric-capacity",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": fabric_name,
        "status": status,
        "topology": {
            "spine_count": spine_count,
            "leaf_count": leaf_count,
            "uplinks_per_leaf_per_spine": uplinks_per_leaf_per_spine,
            "total_uplinks_per_leaf": total_uplinks_per_leaf,
            "redundancy_mode": redundancy_mode,
            "redundancy_note": redundancy_notes,
        },
        "capacity_gbps": {
            "per_leaf_access_bw_gbps": per_leaf_access_bw_gbps,
            "per_leaf_growth_access_bw_gbps": growth_adjusted_access_bw_gbps,
            "per_leaf_uplink_bw_gbps": per_leaf_uplink_bw_gbps,
            "degraded_leaf_uplink_bw_gbps": degraded_leaf_uplink_bw_gbps,
            "fabric_access_bw_gbps": fabric_access_bw_gbps,
            "fabric_uplink_bw_gbps": fabric_uplink_bw_gbps,
        },
        "oversubscription": {
            "normal_ratio": normal_os,
            "growth_adjusted_ratio": growth_os,
            "degraded_failure_ratio": degraded_os,
            "degraded_growth_ratio": degraded_growth_os,
            "thresholds": {
                "max_normal_ratio": max_normal_ratio,
                "max_degraded_ratio": max_degraded_ratio,
            },
        },
        "forwarding": {
            "normal_ecmp_width": total_uplinks_per_leaf,
            "degraded_ecmp_width": degraded_uplinks_per_leaf,
            "surviving_spines": surviving_spines,
            "single_flow_ceiling_gbps": single_flow_ceiling_gbps,
            "single_flow_note": (
                f"5-tuple ECMP hashing (plus VXLAN outer UDP source-port entropy) pins any single flow "
                f"to one physical link, capping single-flow throughput at {single_flow_ceiling_gbps} Gbps "
                f"even with {total_uplinks_per_leaf}-way ECMP."
            ),
        },
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Spine-Leaf Clos EVPN Fabric Capacity Planner (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON fabric capacity input")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = plan_evpn_fabric(data)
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
