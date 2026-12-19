#!/usr/bin/env python3
"""Catalyst Center + Aruba Central Multi-Vendor Inventory Normalizer."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


def normalize_inventories(catc_rows: list[Any], aruba_rows: list[Any]) -> dict[str, Any]:
    if not isinstance(catc_rows, list) or not isinstance(aruba_rows, list):
        raise ValueError("Inputs must be lists")

    normalized: list[dict[str, Any]] = []
    warnings: list[str] = []

    for r in catc_rows:
        if not isinstance(r, dict) or not r.get("hostname"):
            warnings.append("Skipped malformed Catalyst Center row")
            continue
        serials = [s.strip() for s in str(r.get("serialNumber") or "").split(",") if s.strip()]
        normalized.append({
            "vendor": "cisco",
            "hostname": r["hostname"],
            "mgmt_ip": r.get("managementIpAddress") or "",
            "model": str(r.get("platformId") or "UNKNOWN").split(",")[0].strip(),
            "serials": serials,
            "physical_chassis": max(1, len(serials)) if serials else 1,
            "os_version": r.get("softwareVersion") or "UNKNOWN",
            "site_code": r.get("siteCode") or "UNASSIGNED",
            "status": "online" if r.get("collectionStatus") == "Managed" else "degraded",
        })

    for a in aruba_rows:
        if not isinstance(a, dict) or not a.get("name"):
            warnings.append("Skipped malformed Aruba Central row")
            continue
        sn = a.get("serial")
        serials = [str(sn).strip()] if sn else []
        normalized.append({
            "vendor": "aruba",
            "hostname": a["name"],
            "mgmt_ip": a.get("ip_address") or "",
            "model": a.get("model") or "UNKNOWN",
            "serials": serials,
            "physical_chassis": 1,
            "os_version": a.get("firmware_version") or "UNKNOWN",
            "site_code": a.get("site") or "UNASSIGNED",
            "status": "online" if a.get("status") == "Up" else "offline",
        })

    return {
        "logical_total": len(normalized),
        "physical_chassis_total": sum(x["physical_chassis"] for x in normalized),
        "cisco_count": sum(1 for x in normalized if x["vendor"] == "cisco"),
        "aruba_count": sum(1 for x in normalized if x["vendor"] == "aruba"),
        "warning_count": len(warnings),
        "warnings": warnings,
        "records": normalized,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Normalize CatC & Aruba Central Inventory")
    ap.add_argument("--input", default="sample_input.json")
    args = ap.parse_args()
    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        res = normalize_inventories(data.get("catalyst_center"), data.get("aruba_central"))
        print(json.dumps({k: v for k, v in res.items() if k != "records"}, indent=2))
        return 1 if res["warning_count"] > 0 else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
