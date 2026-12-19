#!/usr/bin/env python3
"""Logical Device & Physical Chassis (StackWise/SVL) Reconciler."""
from __future__ import annotations

import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path
from typing import Any


def expand_logical_inventory(devices: list[Any]) -> dict[str, Any]:
    if not isinstance(devices, list):
        raise ValueError("devices must be a list")

    chassis: list[dict[str, Any]] = []
    anomalies: list[dict[str, Any]] = []
    serial_owners: dict[str, list[str]] = defaultdict(list)

    for d in devices:
        if not isinstance(d, dict) or not d.get("hostname"):
            anomalies.append({"type": "CORRUPT_RECORD", "record": d})
            continue

        host = str(d["hostname"])
        raw_sn = d.get("serialNumber")
        raw_pid = d.get("platformId")
        serials = [s.strip() for s in str(raw_sn or "").split(",") if s.strip()]
        pids = [p.strip() for p in str(raw_pid or "").split(",") if p.strip()]

        if d.get("collectionStatus") != "Managed":
            anomalies.append({"type": "PARTIAL_OR_UNMANAGED", "hostname": host, "status": d.get("collectionStatus")})

        if not serials:
            anomalies.append({"type": "MISSING_SERIAL", "hostname": host})
            continue

        exp_members = d.get("expectedMemberCount")
        if isinstance(exp_members, int) and len(serials) != exp_members:
            anomalies.append({
                "type": "STACK_MEMBER_COUNT_MISMATCH",
                "hostname": host,
                "observed_serials": len(serials),
                "expected": exp_members,
            })

        for idx, sn in enumerate(serials, start=1):
            pid = pids[idx - 1] if idx - 1 < len(pids) else (pids[0] if pids else "UNKNOWN")
            serial_owners[sn].append(f"{host}#M{idx}")
            chassis.append({
                "hostname": host,
                "member": idx,
                "serial": sn,
                "platformId": pid,
                "siteCode": d.get("siteCode") or "UNASSIGNED",
            })

    for sn, owners in serial_owners.items():
        if len(owners) > 1:
            anomalies.append({"type": "DUPLICATE_SERIAL", "serial": sn, "owners": owners})

    return {
        "logical_count": len(devices),
        "physical_chassis_count": len(chassis),
        "anomaly_count": len(anomalies),
        "chassis": chassis,
        "anomalies": anomalies,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Catalyst Center Logical vs Physical Chassis Reconciler")
    ap.add_argument("--input", default="sample_input.json")
    args = ap.parse_args()
    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        res = expand_logical_inventory(data.get("devices"))
        print(json.dumps({k: v for k, v in res.items() if k != "chassis"}, indent=2))
        return 1 if res["anomaly_count"] > 0 else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
