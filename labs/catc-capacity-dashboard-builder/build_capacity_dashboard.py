#!/usr/bin/env python3
"""Enterprise Catalyst Center Appliance & Campus Capacity Builder."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

PROFILE_CAPS = {
    "DN-SW-APL":    {"devices": 5000,  "ports": 48000,  "concurrent_ep": 25000,  "flows_sec": 30000},
    "DN3-HW-APL":   {"devices": 5000,  "ports": 48000,  "concurrent_ep": 25000,  "flows_sec": 30000},
    "DN3-HW-APL-L": {"devices": 8000,  "ports": 192000, "concurrent_ep": 40000,  "flows_sec": 48000},
    "DN3-HW-APL-XL":{"devices": 18000, "ports": 480000, "concurrent_ep": 100000, "flows_sec": 120000},
}


def build_capacity_metrics(data: dict[str, Any]) -> dict[str, Any]:
    sku = data.get("appliance_sku")
    caps = PROFILE_CAPS.get(str(sku))
    if not caps:
        raise ValueError(f"Unsupported appliance_sku={sku}")

    sites = data.get("sites")
    if not isinstance(sites, list):
        raise ValueError("sites must be list")

    tot_dev = sum(int(s.get("devices", 0)) for s in sites)
    tot_ports = sum(int(s.get("physical_ports", 0)) for s in sites)
    tot_ep = sum(int(s.get("concurrent_endpoints", 0)) for s in sites)
    tot_flows = sum(int(s.get("netflow_sec", 0)) for s in sites)

    breaches = []
    if tot_dev > caps["devices"]:
        breaches.append(f"Total devices {tot_dev} > {caps['devices']}")
    if tot_ports > caps["ports"]:
        breaches.append(f"Physical ports {tot_ports} > {caps['ports']}")
    if tot_ep > caps["concurrent_ep"]:
        breaches.append(f"Concurrent endpoints {tot_ep} > {caps['concurrent_ep']}")
    if tot_flows > caps["flows_sec"]:
        breaches.append(f"NetFlow {tot_flows}/s > {caps['flows_sec']}/s")

    low_poe_sites = [s.get("siteCode") for s in sites if float(s.get("poe_headroom_pct", 100)) < 15.0]
    return {
        "appliance_sku": sku,
        "totals": {"devices": tot_dev, "physical_ports": tot_ports, "concurrent_endpoints": tot_ep, "netflow_sec": tot_flows},
        "breaches": breaches,
        "low_poe_sites": low_poe_sites,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Build Catalyst Center Capacity Dashboard Metrics")
    ap.add_argument("--input", default="sample_input.json")
    args = ap.parse_args()
    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        res = build_capacity_metrics(data)
        print(json.dumps(res, indent=2))
        return 1 if (res["breaches"] or res["low_poe_sites"]) else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
