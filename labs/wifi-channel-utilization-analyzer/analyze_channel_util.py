#!/usr/bin/env python3
"""Wi-Fi Channel Utilization & Interference Analyzer.

Offline stdlib-only analyzer scoring CCI, ACI, non-Wi-Fi utilization, and DFS
radar impact across 2.4 GHz, 5 GHz, and 6 GHz radio telemetry snapshots.

Note: Weightings and thresholds are configurable engineering heuristics for
triage prioritization, NOT universal wireless design guarantees.
"""
from __future__ import annotations

import argparse
import json
import math
import sys
from collections import defaultdict
from pathlib import Path
from typing import Any

VALID_BANDS = {"2.4GHz", "5GHz", "6GHz"}

DEFAULT_THRESHOLDS: dict[str, Any] = {
    "watch_score": 35.0,
    "congested_score": 60.0,
    "critical_score": 80.0,
    "util_sum_tolerance_pct": 10.0,
    "dfs_radar_watch_events": 1,
    "dfs_radar_high_events": 3,
    "dfs_changes_high": 4,
    "weights": {
        "cci": 1.0,
        "aci": 1.2,
        "non_wifi": 1.5,
        "dfs_event_penalty": 8.0,
    },
}


def _require_pct(record: dict[str, Any], key: str) -> float:
    val = record.get(key)
    if isinstance(val, bool) or not isinstance(val, (int, float)):
        raise ValueError(f"'{key}' must be a numeric percentage")
    fval = float(val)
    if not math.isfinite(fval) or fval < 0.0 or fval > 100.0:
        raise ValueError(f"'{key}' must be within [0, 100], got {val}")
    return fval


def _require_nonneg_int(record: dict[str, Any], key: str, default: int = 0) -> int:
    val = record.get(key, default)
    if isinstance(val, bool) or not isinstance(val, int) or val < 0:
        raise ValueError(f"'{key}' must be a non-negative integer, got {val}")
    return val


def _score_radio(radio: dict[str, Any], thresholds: dict[str, Any]) -> dict[str, Any]:
    if not isinstance(radio, dict):
        raise ValueError("each radio record must be a JSON object")

    ap_name = str(radio.get("ap_name") or "").strip()
    if not ap_name:
        raise ValueError("radio record missing 'ap_name'")

    band = str(radio.get("band") or "").strip()
    if band not in VALID_BANDS:
        raise ValueError(f"invalid band '{band}' (expected one of {sorted(VALID_BANDS)})")

    channel = radio.get("channel")
    if isinstance(channel, bool) or not isinstance(channel, int) or channel <= 0:
        raise ValueError(f"invalid channel '{channel}'")

    width = radio.get("channel_width_mhz")
    if isinstance(width, bool) or not isinstance(width, int) or width not in {20, 40, 80, 160, 320}:
        raise ValueError(f"invalid channel_width_mhz '{width}'")

    is_dfs = bool(radio.get("is_dfs", False))
    total_util = _require_pct(radio, "total_util_pct")
    tx_util = _require_pct(radio, "tx_util_pct")
    rx_own = _require_pct(radio, "rx_own_pct")
    cci = _require_pct(radio, "cci_pct")
    aci = _require_pct(radio, "aci_pct")
    non_wifi = _require_pct(radio, "non_wifi_pct")

    noise_floor = radio.get("noise_floor_dbm", -95.0)
    if isinstance(noise_floor, bool) or not isinstance(noise_floor, (int, float)) or not math.isfinite(float(noise_floor)):
        raise ValueError(f"invalid noise_floor_dbm '{noise_floor}'")

    radar_events = _require_nonneg_int(radio, "dfs_radar_events_24h", 0)
    dfs_changes = _require_nonneg_int(radio, "dfs_channel_changes_24h", 0)
    client_count = _require_nonneg_int(radio, "client_count", 0)

    weights = thresholds["weights"]
    dfs_penalty = (radar_events * weights["dfs_event_penalty"]) if (is_dfs or radar_events > 0) else 0.0
    raw_score = (
        cci * weights["cci"]
        + aci * weights["aci"]
        + non_wifi * weights["non_wifi"]
        + dfs_penalty
    )
    score = round(min(100.0, raw_score), 2)

    if score >= thresholds["critical_score"]:
        severity = "CRITICAL"
    elif score >= thresholds["congested_score"]:
        severity = "CONGESTED"
    elif score >= thresholds["watch_score"]:
        severity = "WATCH"
    else:
        severity = "OK"

    if (is_dfs or radar_events > 0) and (
        radar_events >= thresholds["dfs_radar_high_events"]
        or dfs_changes >= thresholds["dfs_changes_high"]
    ):
        dfs_impact = "HIGH_CAC_DISRUPTION"
    elif (is_dfs or radar_events > 0) and (
        radar_events >= thresholds["dfs_radar_watch_events"] or dfs_changes >= 1
    ):
        dfs_impact = "MODERATE"
    else:
        dfs_impact = "NONE"

    drivers = {
        "OWN_TRAFFIC": tx_util + rx_own,
        "CCI": cci * weights["cci"],
        "ACI": aci * weights["aci"],
        "NON_WIFI": non_wifi * weights["non_wifi"],
        "DFS_INSTABILITY": dfs_penalty,
    }
    dominant_driver = max(drivers, key=drivers.get) if max(drivers.values()) > 0 else "IDLE"

    warnings: list[str] = []
    comp_sum = round(tx_util + rx_own + cci + aci + non_wifi, 2)
    if abs(comp_sum - total_util) > thresholds["util_sum_tolerance_pct"]:
        warnings.append(
            f"utilization component sum ({comp_sum}%) diverges from total_util_pct ({total_util}%)"
        )
    if not is_dfs and (radar_events > 0 or dfs_changes > 0):
        warnings.append("DFS counters present on radio marked is_dfs=false")

    return {
        "ap_name": ap_name,
        "band": band,
        "channel": channel,
        "channel_width_mhz": width,
        "is_dfs": is_dfs,
        "client_count": client_count,
        "noise_floor_dbm": float(noise_floor),
        "utilization": {
            "total_pct": total_util,
            "tx_own_pct": tx_util,
            "rx_own_pct": rx_own,
            "cci_pct": cci,
            "aci_pct": aci,
            "non_wifi_pct": non_wifi,
            "component_sum_pct": comp_sum,
        },
        "dfs": {
            "radar_events_24h": radar_events,
            "channel_changes_24h": dfs_changes,
            "impact": dfs_impact,
        },
        "interference_score": score,
        "severity": severity,
        "dominant_driver": dominant_driver,
        "warnings": warnings,
    }


def analyze_channel_utilization(payload: dict[str, Any]) -> dict[str, Any]:
    if not isinstance(payload, dict):
        raise ValueError("input payload must be a JSON object")
    radios = payload.get("radios")
    if not isinstance(radios, list):
        raise ValueError("payload must contain a 'radios' list")

    thresholds = dict(DEFAULT_THRESHOLDS)
    user_th = payload.get("thresholds")
    if user_th is not None:
        if not isinstance(user_th, dict):
            raise ValueError("'thresholds' must be a JSON object")
        for k, v in user_th.items():
            if k == "weights" and isinstance(v, dict):
                merged_w = dict(DEFAULT_THRESHOLDS["weights"])
                merged_w.update(v)
                thresholds["weights"] = merged_w
            else:
                thresholds[k] = v

    results = [_score_radio(r, thresholds) for r in radios]

    severity_counts: dict[str, int] = defaultdict(int)
    band_scores: dict[str, list[float]] = defaultdict(list)
    channel_stats: dict[str, list[float]] = defaultdict(list)
    dfs_high_count = 0
    warning_count = 0

    for item in results:
        severity_counts[item["severity"]] += 1
        band_scores[item["band"]].append(item["interference_score"])
        ch_key = f"{item['band']}:ch{item['channel']}"
        channel_stats[ch_key].append(item["interference_score"])
        if item["dfs"]["impact"] == "HIGH_CAC_DISRUPTION":
            dfs_high_count += 1
        warning_count += len(item["warnings"])

    band_summary = {
        band: {
            "radio_count": len(scores),
            "avg_interference_score": round(sum(scores) / len(scores), 2),
            "max_interference_score": round(max(scores), 2),
        }
        for band, scores in sorted(band_scores.items())
    }
    channel_hotspots = sorted(
        [
            {
                "channel_key": ch_key,
                "radio_count": len(scores),
                "avg_interference_score": round(sum(scores) / len(scores), 2),
            }
            for ch_key, scores in channel_stats.items()
        ],
        key=lambda x: x["avg_interference_score"],
        reverse=True,
    )

    findings_count = (
        severity_counts["CONGESTED"]
        + severity_counts["CRITICAL"]
        + dfs_high_count
    )

    return {
        "assumptions": {
            "note": "Scores use configurable lab heuristics; validate thresholds against site SLA and client mix.",
            "thresholds": thresholds,
        },
        "summary": {
            "radio_count": len(results),
            "ok_count": severity_counts["OK"],
            "watch_count": severity_counts["WATCH"],
            "congested_count": severity_counts["CONGESTED"],
            "critical_count": severity_counts["CRITICAL"],
            "high_dfs_disruption_count": dfs_high_count,
            "data_warning_count": warning_count,
            "actionable_findings_count": findings_count,
        },
        "band_summary": band_summary,
        "channel_hotspots": channel_hotspots,
        "radios": results,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Offline Wi-Fi Channel Utilization & DFS Analyzer")
    parser.add_argument("--input", default="sample_input.json", help="Path to input JSON")
    parser.add_argument("--json-out", help="Optional path to write full JSON report")
    args = parser.parse_args(argv)

    try:
        payload = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = analyze_channel_utilization(payload)
        output = json.dumps(report, indent=2)
        if args.json_out:
            Path(args.json_out).write_text(output + "\n", encoding="utf-8")
        print(output)
        return 1 if report["summary"]["actionable_findings_count"] > 0 else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
