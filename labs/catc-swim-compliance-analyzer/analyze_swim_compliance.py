#!/usr/bin/env python3
"""Multi-Site Firmware Compliance Analyzer for Catalyst Center."""
from __future__ import annotations

import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path
from typing import Any


def analyze_firmware_compliance(data: dict[str, Any]) -> dict[str, Any]:
    golden_catalog = data.get("golden_catalog")
    site_exceptions = data.get("site_exceptions") or {}
    devices = data.get("devices")
    if not isinstance(golden_catalog, dict) or not isinstance(devices, list):
        raise ValueError("Input requires dict 'golden_catalog' and list 'devices'")

    compliant, non_compliant, stale_hold, unknown_pid = [], [], [], []
    by_site = defaultdict(lambda: {"compliant": 0, "non_compliant": 0, "stale": 0})

    for d in devices:
        if not isinstance(d, dict) or not d.get("hostname"):
            continue
        host = d["hostname"]
        site = d.get("siteCode") or "UNASSIGNED"
        pid = (d.get("platformId") or "").split(",")[0].strip()
        ver = d.get("softwareVersion")
        col = d.get("collectionStatus")

        if col != "Managed" or not ver:
            stale_hold.append({"hostname": host, "site": site, "status": col})
            by_site[site]["stale"] += 1
            continue

        target = site_exceptions.get(f"{site}:{pid}") or golden_catalog.get(pid)
        if not target:
            unknown_pid.append({"hostname": host, "pid": pid})
            continue

        if ver == target:
            compliant.append(host)
            by_site[site]["compliant"] += 1
        else:
            non_compliant.append({"hostname": host, "site": site, "pid": pid, "current": ver, "target": target})
            by_site[site]["non_compliant"] += 1

    return {
        "total": len(devices),
        "compliant_count": len(compliant),
        "non_compliant_count": len(non_compliant),
        "stale_hold_count": len(stale_hold),
        "unknown_pid_count": len(unknown_pid),
        "non_compliant": non_compliant,
        "stale_hold": stale_hold,
        "by_site": dict(by_site),
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Multi-Site Firmware Compliance Analyzer")
    ap.add_argument("--input", default="sample_input.json")
    args = ap.parse_args()
    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        res = analyze_firmware_compliance(data)
        print(json.dumps({k: v for k, v in res.items() if k not in ("non_compliant", "stale_hold")}, indent=2))
        return 1 if (res["non_compliant_count"] or res["stale_hold_count"] or res["unknown_pid_count"]) else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
