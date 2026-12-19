#!/usr/bin/env python3
"""Non-Destructive Catalyst Center <-> NetBox Reconciliation Tool."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


def reconcile_systems(netbox_devices: list[dict[str, Any]], catc_devices: list[dict[str, Any]]) -> dict[str, Any]:
    if not isinstance(netbox_devices, list) or not isinstance(catc_devices, list):
        raise ValueError("Expected list inputs for netbox_devices and catc_devices")

    nb_groups: dict[str, list[dict[str, Any]]] = {}
    for d in netbox_devices:
        if isinstance(d, dict) and d.get("hostname"):
            nb_groups.setdefault(str(d["hostname"]).strip(), []).append(d)
    cc_groups: dict[str, list[dict[str, Any]]] = {}
    for d in catc_devices:
        if isinstance(d, dict) and d.get("hostname"):
            cc_groups.setdefault(str(d["hostname"]).strip(), []).append(d)

    report: dict[str, list[Any]] = {
        "reconciled": [],
        "planned_not_live": [],
        "active_missing_from_catc": [],
        "unrecorded_in_netbox": [],
        "partial_collection_hold": [],
        "duplicate_identities": [],
        "serial_mismatches": [],
        "site_mismatches": [],
    }

    for host, nb_list in nb_groups.items():
        cc_list = cc_groups.get(host, [])
        if len(nb_list) > 1 or len(cc_list) > 1:
            report["duplicate_identities"].append({"hostname": host, "netbox_count": len(nb_list), "catc_count": len(cc_list)})
            continue
        nb = nb_list[0]
        if not cc_list:
            if nb.get("status") in ("planned", "staged"):
                report["planned_not_live"].append(host)
            else:
                report["active_missing_from_catc"].append(host)
            continue

        cc = cc_list[0]
        if cc.get("collectionStatus") != "Managed":
            report["partial_collection_hold"].append({"hostname": host, "status": cc.get("collectionStatus")})
            continue

        cc_serials = {s.strip().upper() for s in str(cc.get("serialNumber") or "").split(",") if s.strip()}
        nb_serial = str(nb.get("serial") or "").strip().upper()
        if not nb_serial or nb_serial not in cc_serials:
            report["serial_mismatches"].append({"hostname": host, "netbox_serial": nb_serial, "catc_serials": sorted(cc_serials)})
        elif nb.get("siteCode") and cc.get("siteCode") and nb["siteCode"] != cc["siteCode"]:
            report["site_mismatches"].append({"hostname": host, "netbox_site": nb["siteCode"], "catc_site": cc["siteCode"]})
        else:
            report["reconciled"].append(host)

    for host, cc_list in cc_groups.items():
        if host not in nb_groups:
            if len(cc_list) > 1:
                report["duplicate_identities"].append({"hostname": host, "netbox_count": 0, "catc_count": len(cc_list)})
            else:
                report["unrecorded_in_netbox"].append(host)

    conflicts = sum(len(report[k]) for k in ("active_missing_from_catc", "unrecorded_in_netbox", "partial_collection_hold", "duplicate_identities", "serial_mismatches", "site_mismatches"))
    return {"auto_delete_performed": False, "conflict_count": conflicts, "summary": {k: len(v) for k, v in report.items()}, "details": report}


def main() -> int:
    ap = argparse.ArgumentParser(description="Catalyst Center & NetBox Reconciler")
    ap.add_argument("--input", default="sample_input.json")
    args = ap.parse_args()
    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        res = reconcile_systems(data.get("netbox"), data.get("catalyst_center"))
        print(json.dumps(res, indent=2))
        return 1 if res["conflict_count"] > 0 else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
