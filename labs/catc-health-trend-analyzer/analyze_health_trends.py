#!/usr/bin/env python3
"""Catalyst Center Device Health Trend & Telemetry Gap Analyzer."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


def analyze_health_trends(devices: list[Any], mem_alert_pct: float = 80.0) -> dict[str, Any]:
    if not isinstance(devices, list):
        raise ValueError("devices must be list")

    alerts: list[dict[str, Any]] = []
    for d in devices:
        host = d.get("hostname")
        samples = d.get("memory_pct_daily")
        if not host or not isinstance(samples, list) or not samples:
            alerts.append({"hostname": host or "UNKNOWN", "type": "MISSING_TELEMETRY_SAMPLES"})
            continue

        null_gaps = sum(1 for x in samples if x is None)
        valid = [float(x) for x in samples if isinstance(x, (int, float))]
        if null_gaps >= 2 or not valid:
            alerts.append({"hostname": host, "type": "TELEMETRY_NO_DATA_GAPS", "null_days": null_gaps})
            continue

        rising = sum(1 for a, b in zip(valid, valid[1:]) if b > a)
        if len(valid) >= 4 and rising >= len(valid) - 2 and valid[-1] >= mem_alert_pct:
            alerts.append({"hostname": host, "type": "MEMORY_LEAK_SLOPE", "start_pct": valid[0], "latest_pct": valid[-1]})

        crc = d.get("crc_daily") or []
        if len(crc) >= 2 and isinstance(crc[-1], int) and isinstance(crc[0], int) and (crc[-1] - crc[0]) >= 50:
            alerts.append({"hostname": host, "type": "CRC_GROWTH_SPIKE", "delta": crc[-1] - crc[0]})

    return {"device_count": len(devices), "alert_count": len(alerts), "alerts": alerts}


def main() -> int:
    ap = argparse.ArgumentParser(description="Analyze Assurance Health Trends")
    ap.add_argument("--input", default="sample_input.json")
    args = ap.parse_args()
    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        res = analyze_health_trends(data.get("devices"))
        print(json.dumps(res, indent=2))
        return 1 if res["alert_count"] > 0 else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
