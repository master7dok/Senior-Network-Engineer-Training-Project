#!/usr/bin/env python3
"""Multisite Configuration Compliance & Drift Checker (False-Positive Safe)."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


def normalize_cfg_lines(cfg_text: str) -> list[str]:
    out = []
    for raw in str(cfg_text or "").splitlines():
        s = raw.strip()
        if not s or s.startswith("!") or s.startswith("ntp clock-period"):
            continue
        out.append(s)
    return out


def audit_device_config(device: dict[str, Any], golden_rules: dict[str, Any]) -> dict[str, Any]:
    host = device.get("hostname") or "UNKNOWN"
    site = device.get("siteCode") or "UNASSIGNED"
    lines = normalize_cfg_lines(device.get("runningConfig") or "")
    joined = "\n".join(lines)

    missing, forbidden = [], []
    req_lines = list(golden_rules.get("global_required", [])) + list(golden_rules.get("site_required", {}).get(site, []))
    for req in req_lines:
        if req not in joined:
            missing.append(req)
    for bad in golden_rules.get("forbidden", []):
        if bad in joined:
            forbidden.append(bad)

    compliant = (len(missing) == 0 and len(forbidden) == 0 and bool(lines))
    return {"hostname": host, "siteCode": site, "compliant": compliant, "missing": missing, "forbidden": forbidden}


def audit_fleet(data: dict[str, Any]) -> dict[str, Any]:
    rules = data.get("golden_rules")
    devices = data.get("devices")
    if not isinstance(rules, dict) or not isinstance(devices, list):
        raise ValueError("Input requires 'golden_rules' dict and 'devices' list")
    results = [audit_device_config(d, rules) for d in devices]
    non_comp = [r for r in results if not r["compliant"]]
    return {"total": len(results), "compliant": len(results) - len(non_comp), "non_compliant": len(non_comp), "results": results}


def main() -> int:
    ap = argparse.ArgumentParser(description="Multisite Config Compliance Checker")
    ap.add_argument("--input", default="sample_input.json")
    args = ap.parse_args()
    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        res = audit_fleet(data)
        print(json.dumps(res, indent=2))
        return 1 if res["non_compliant"] > 0 else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
