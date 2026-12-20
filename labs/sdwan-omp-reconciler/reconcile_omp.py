#!/usr/bin/env python3
"""Offline Cisco Catalyst SD-WAN OMP route reconciler.

Simulated evidence (Device tested: 0). Uses Python stdlib only.
"""
from __future__ import annotations

import argparse
import ipaddress
import json
from pathlib import Path
import sys
from typing import Any

HEALTHY_EDGE_STATUSES = {"installed", "chosen", "valid"}


def _index_routes(routes: list[Any], source: str) -> tuple[dict[tuple[int, str, str, str], dict[str, Any]], list[str]]:
    indexed: dict[tuple[int, str, str, str], dict[str, Any]] = {}
    errors: list[str] = []

    for idx, route in enumerate(routes):
        if not isinstance(route, dict):
            errors.append(f"{source}[{idx}]: route must be an object.")
            continue

        vpn = route.get("vpn")
        if isinstance(vpn, bool) or not isinstance(vpn, int) or vpn < 0:
            errors.append(f"{source}[{idx}]: invalid VPN '{vpn}'.")
            continue

        raw_prefix = str(route.get("prefix", ""))
        try:
            prefix = str(ipaddress.ip_network(raw_prefix, strict=False))
        except ValueError:
            errors.append(f"{source}[{idx}]: invalid CIDR prefix '{raw_prefix}'.")
            continue

        raw_tloc = str(route.get("tloc_ip", ""))
        try:
            tloc_ip = str(ipaddress.IPv4Address(raw_tloc))
        except ValueError:
            errors.append(f"{source}[{idx}]: invalid tloc_ip '{raw_tloc}'.")
            continue

        color = str(route.get("color", "")).strip().lower()
        if not color:
            errors.append(f"{source}[{idx}]: missing color.")
            continue

        key = (vpn, prefix, tloc_ip, color)
        indexed[key] = {
            "vpn": vpn,
            "prefix": prefix,
            "tloc_ip": tloc_ip,
            "color": color,
            "encap": str(route.get("encap", "ipsec")).lower(),
            "status": str(route.get("status", "unknown")).lower(),
            "origin": str(route.get("origin", "unknown")).lower(),
        }

    return indexed, errors


def reconcile_omp(payload: dict[str, Any]) -> dict[str, Any]:
    """Compare vSmart OMP routes against edge OMP routes and report drift."""
    if not isinstance(payload, dict):
        raise ValueError("Payload must be a JSON object.")

    vsmart_raw = payload.get("vsmart_routes")
    edge_raw = payload.get("edge_routes")
    if not isinstance(vsmart_raw, list) or not isinstance(edge_raw, list):
        raise ValueError("Fields 'vsmart_routes' and 'edge_routes' must be lists.")

    vsmart_idx, err_vs = _index_routes(vsmart_raw, "vsmart_routes")
    edge_idx, err_ed = _index_routes(edge_raw, "edge_routes")
    errors = err_vs + err_ed

    missing_on_edge: list[dict[str, Any]] = []
    extra_on_edge: list[dict[str, Any]] = []
    status_mismatches: list[dict[str, Any]] = []

    for key in sorted(vsmart_idx.keys()):
        vs_route = vsmart_idx[key]
        if key not in edge_idx:
            missing_on_edge.append(vs_route)
            continue
        ed_route = edge_idx[key]
        if ed_route["status"] not in HEALTHY_EDGE_STATUSES or vs_route["origin"] != ed_route["origin"]:
            status_mismatches.append({
                "vpn": vs_route["vpn"],
                "prefix": vs_route["prefix"],
                "tloc_ip": vs_route["tloc_ip"],
                "color": vs_route["color"],
                "vsmart_status": vs_route["status"],
                "edge_status": ed_route["status"],
                "vsmart_origin": vs_route["origin"],
                "edge_origin": ed_route["origin"],
            })

    for key in sorted(edge_idx.keys()):
        if key not in vsmart_idx:
            extra_on_edge.append(edge_idx[key])

    drift_total = len(missing_on_edge) + len(extra_on_edge) + len(status_mismatches) + len(errors)
    return {
        "evidence": "Simulated evidence (Device tested: 0)",
        "summary": {
            "vsmart_route_count": len(vsmart_idx),
            "edge_route_count": len(edge_idx),
            "missing_on_edge": len(missing_on_edge),
            "extra_on_edge": len(extra_on_edge),
            "status_mismatches": len(status_mismatches),
            "errors": len(errors),
            "in_sync": drift_total == 0,
        },
        "missing_on_edge": missing_on_edge,
        "extra_on_edge": extra_on_edge,
        "status_mismatches": status_mismatches,
        "errors": errors,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Reconcile simulated Catalyst SD-WAN OMP routes.")
    parser.add_argument("--input", required=True, help="Path to OMP route fixture JSON.")
    parser.add_argument("--no-fail-on-drift", action="store_true", help="Exit 0 even if drift exists.")
    args = parser.parse_args(argv)

    input_path = Path(args.input)
    if not input_path.is_file():
        print(f"ERROR: input file not found: {input_path}", file=sys.stderr)
        return 1

    try:
        with input_path.open("r", encoding="utf-8") as handle:
            payload = json.load(handle)
        report = reconcile_omp(payload)
    except (ValueError, json.JSONDecodeError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    print(json.dumps(report, indent=2))
    if not args.no_fail_on_drift and not report["summary"]["in_sync"]:
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
