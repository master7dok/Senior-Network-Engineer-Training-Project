#!/usr/bin/env python3
"""Enterprise SWIM & Maintenance Change Evidence Report Generator."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


def evaluate_change_evidence(data: dict[str, Any]) -> dict[str, Any]:
    pre = data.get("pre_snapshots")
    post = data.get("post_snapshots")
    if not isinstance(pre, list) or not isinstance(post, list):
        raise ValueError("Requires list 'pre_snapshots' and 'post_snapshots'")

    post_map = {p["hostname"]: p for p in post if isinstance(p, dict) and p.get("hostname")}
    regressions = []
    verified = []

    for b in pre:
        host = b.get("hostname")
        if not host:
            continue
        a = post_map.get(host)
        if not a:
            regressions.append({"hostname": host, "issue": "MISSING_POST_SNAPSHOT"})
            continue
        errs = []
        if a.get("targetVersion") and a.get("softwareVersion") != a["targetVersion"]:
            errs.append(f"Version {a.get('softwareVersion')} != target {a['targetVersion']}")
        if int(a.get("ospfFull", 0)) < int(b.get("ospfFull", 0)):
            errs.append(f"OSPF FULL dropped {b.get('ospfFull')}->{a.get('ospfFull')}")
        if int(a.get("bgpEstablished", 0)) < int(b.get("bgpEstablished", 0)):
            errs.append(f"BGP Established dropped {b.get('bgpEstablished')}->{a.get('bgpEstablished')}")
        if int(a.get("lacpBundled", 0)) < int(b.get("lacpBundled", 0)):
            errs.append(f"LACP links dropped {b.get('lacpBundled')}->{a.get('lacpBundled')}")
        if errs:
            regressions.append({"hostname": host, "issues": errs})
        else:
            verified.append(host)

    return {
        "change_id": data.get("change_id", "CHG-SIM-001"),
        "gate_decision": "ROLLBACK_REQUIRED" if regressions else "CHANGE_VERIFIED_COMPLETE",
        "verified_count": len(verified),
        "regression_count": len(regressions),
        "regressions": regressions,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Generate Change Evidence Report")
    ap.add_argument("--input", default="sample_input.json")
    args = ap.parse_args()
    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        res = evaluate_change_evidence(data)
        print(json.dumps(res, indent=2))
        return 1 if res["regression_count"] > 0 else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
