#!/usr/bin/env python3
"""Catalyst Center StackWise & SVL Inventory Health Validator."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


def validate_stacks_and_svls(clusters: list[Any]) -> dict[str, Any]:
    if not isinstance(clusters, list):
        raise ValueError("clusters must be a list")

    findings: list[dict[str, Any]] = []
    for c in clusters:
        host = c.get("hostname") or "UNKNOWN"
        mode = c.get("mode")  # STACKWISE | SVL
        members = c.get("members") or []

        if not members:
            findings.append({"hostname": host, "issue": "EMPTY_MEMBER_LIST"})
            continue

        states = {m.get("state") for m in members}
        if "V-Mismatch" in states or any(m.get("state") != "Ready" for m in members):
            findings.append({"hostname": host, "issue": "MEMBER_NOT_READY_OR_VMISMATCH", "states": sorted(str(x) for x in states)})

        if mode == "STACKWISE":
            if len(members) > 1 and not c.get("ringClosed", False):
                findings.append({"hostname": host, "issue": "STACKWISE_OPEN_HALF_RING"})
        elif mode == "SVL":
            if len(members) != 2:
                findings.append({"hostname": host, "issue": "SVL_CHASSIS_COUNT_NOT_2"})
            if int(c.get("svlLinksUp", 0)) < 2:
                findings.append({"hostname": host, "issue": "SVL_INSUFFICIENT_LINKS_SPOF"})
            if int(c.get("dadLinksUp", 0)) < 1:
                findings.append({"hostname": host, "issue": "SVL_NO_DAD_FAST_HELLO"})
        else:
            findings.append({"hostname": host, "issue": f"UNKNOWN_STACK_MODE_{mode}"})

    return {"cluster_count": len(clusters), "finding_count": len(findings), "findings": findings}


def main() -> int:
    ap = argparse.ArgumentParser(description="Validate StackWise & SVL Integrity")
    ap.add_argument("--input", default="sample_input.json")
    args = ap.parse_args()
    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        res = validate_stacks_and_svls(data.get("clusters"))
        print(json.dumps(res, indent=2))
        return 1 if res["finding_count"] > 0 else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
