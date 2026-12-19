#!/usr/bin/env python3
"""Catalyst Center SWIM Upgrade Readiness Engine."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


def assess_switch_readiness(sw: dict[str, Any]) -> dict[str, Any]:
    blockers: list[str] = []
    if not isinstance(sw, dict) or not sw.get("hostname"):
        return {"hostname": "UNKNOWN", "ready": False, "blockers": ["Malformed device record"]}

    if sw.get("collectionStatus") != "Managed":
        blockers.append(f"Untrusted collectionStatus={sw.get('collectionStatus')}")
    if not sw.get("installMode", False):
        blockers.append("Switch running legacy Bundle Mode (must convert to Install packages.conf)")
    if sw.get("manualBoot", False):
        blockers.append("manual boot enabled (would stall in ROMMON during unattended reload)")
    if sw.get("unsavedConfigDiff", False):
        blockers.append("Unsaved running-config changes detected")
    if sw.get("haDegraded", False):
        blockers.append("HA/SVL/Stack/PSU redundancy degraded")

    img_mb = float(sw.get("imageSizeMb") or 0)
    req_mb = img_mb * 2.5
    flash_map = sw.get("flashFreeMbByMember")
    if not isinstance(flash_map, dict) or not flash_map or img_mb <= 0:
        blockers.append("Missing member flash telemetry or imageSizeMb")
    else:
        for member, free in flash_map.items():
            if float(free) < req_mb:
                blockers.append(f"{member} flash {free}MB < required {req_mb:.0f}MB (2.5x)")

    return {"hostname": sw["hostname"], "ready": len(blockers) == 0, "blockers": blockers}


def evaluate_fleet_readiness(switches: list[Any]) -> dict[str, Any]:
    if not isinstance(switches, list):
        raise ValueError("switches must be list")
    results = [assess_switch_readiness(s) for s in switches]
    ready_count = sum(1 for r in results if r["ready"])
    return {"total": len(results), "ready_count": ready_count, "blocked_count": len(results) - ready_count, "results": results}


def main() -> int:
    ap = argparse.ArgumentParser(description="SWIM Upgrade Readiness Engine")
    ap.add_argument("--input", default="sample_input.json")
    args = ap.parse_args()
    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        res = evaluate_fleet_readiness(data.get("switches"))
        print(json.dumps(res, indent=2))
        return 1 if res["blocked_count"] > 0 else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
