#!/usr/bin/env python3
"""Catalyst Center Network Device Lifecycle Report Generator."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


def evaluate_lifecycle(data: dict[str, Any]) -> dict[str, Any]:
    eol_table = data.get("eol_catalog")
    devices = data.get("devices")
    ref_year = int(data.get("reference_year", 2027))
    if not isinstance(eol_table, dict) or not isinstance(devices, list):
        raise ValueError("Requires dict 'eol_catalog' and list 'devices'")

    counts = {"SUPPORTED": 0, "EOSW_PLANNING": 0, "LDOS_CRITICAL": 0, "UNKNOWN_MODEL": 0}
    actions = []

    for d in devices:
        host = d.get("hostname")
        if not host:
            continue
        pids = [p.strip() for p in str(d.get("platformId") or "").split(",") if p.strip()]
        if not pids:
            counts["UNKNOWN_MODEL"] += 1
            actions.append({"hostname": host, "state": "UNKNOWN_MODEL"})
            continue
        worst_state = "SUPPORTED"
        for pid in pids:
            entry = eol_table.get(pid)
            if not entry:
                worst_state = "UNKNOWN_MODEL"
                break
            if int(entry["ldos_year"]) <= ref_year:
                worst_state = "LDOS_CRITICAL"
                break
            if int(entry["eosw_year"]) <= ref_year and worst_state == "SUPPORTED":
                worst_state = "EOSW_PLANNING"
        counts[worst_state] += 1
        if worst_state != "SUPPORTED":
            actions.append({"hostname": host, "site": d.get("siteCode", "UNASSIGNED"), "pids": pids, "state": worst_state})

    return {"reference_year": ref_year, "counts": counts, "action_items": actions}


def main() -> int:
    ap = argparse.ArgumentParser(description="Generate Hardware Lifecycle Report")
    ap.add_argument("--input", default="sample_input.json")
    args = ap.parse_args()
    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        res = evaluate_lifecycle(data)
        print(json.dumps(res, indent=2))
        return 1 if (res["counts"]["LDOS_CRITICAL"] > 0 or res["counts"]["UNKNOWN_MODEL"] > 0) else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
