#!/usr/bin/env python3
"""Offline Cisco Catalyst SD-WAN TLOC consistency checker.

Simulated evidence (Device tested: 0). Uses Python stdlib only.
"""
from __future__ import annotations

import argparse
from collections import defaultdict
import ipaddress
import json
from pathlib import Path
import sys
from typing import Any

VALID_COLORS = {
    "default",
    "mpls",
    "metro-ethernet",
    "biz-internet",
    "public-internet",
    "lte",
    "3g",
    "red",
    "green",
    "blue",
    "gold",
    "silver",
    "bronze",
    "custom1",
    "custom2",
    "custom3",
    "private1",
    "private2",
    "private3",
    "private4",
    "private5",
    "private6",
}
VALID_ENCAPS = {"ipsec", "gre"}
ACTIVE_STATUSES = {"installed", "chosen", "valid"}


def _valid_ipv4(value: Any) -> bool:
    try:
        ipaddress.IPv4Address(str(value))
        return True
    except (ipaddress.AddressValueError, TypeError):
        return False


def _valid_port(value: Any) -> bool:
    if isinstance(value, bool) or not isinstance(value, int):
        return False
    return 1 <= value <= 65535


def check_tlocs(payload: dict[str, Any]) -> dict[str, Any]:
    """Validate TLOC tuple uniqueness, color/encap standards, ports, and status."""
    if not isinstance(payload, dict):
        raise ValueError("Payload must be a JSON object.")

    tlocs = payload.get("tlocs")
    if not isinstance(tlocs, list):
        raise ValueError("Payload field 'tlocs' must be a list.")

    findings: list[dict[str, str]] = []
    tuple_map: dict[tuple[str, str, str], list[dict[str, Any]]] = defaultdict(list)

    for idx, tloc in enumerate(tlocs):
        if not isinstance(tloc, dict):
            findings.append({
                "severity": "critical",
                "category": "schema_error",
                "tloc": f"index:{idx}",
                "message": "TLOC record must be a JSON object.",
            })
            continue

        hostname = str(tloc.get("hostname") or f"index:{idx}")
        sys_ip = str(tloc.get("system_ip", ""))
        color = str(tloc.get("color", "")).strip().lower()
        encap = str(tloc.get("encap", "")).strip().lower()
        status = str(tloc.get("status", "unknown")).strip().lower()
        label = f"{hostname} ({sys_ip}, {color}, {encap})"

        if not _valid_ipv4(sys_ip):
            findings.append({
                "severity": "critical",
                "category": "invalid_system_ip",
                "tloc": label,
                "message": f"Invalid IPv4 system_ip '{sys_ip}'.",
            })
        if not _valid_ipv4(tloc.get("private_ip")) or not _valid_ipv4(tloc.get("public_ip")):
            findings.append({
                "severity": "critical",
                "category": "invalid_endpoint_ip",
                "tloc": label,
                "message": "Invalid IPv4 private_ip or public_ip.",
            })
        if color not in VALID_COLORS:
            findings.append({
                "severity": "high",
                "category": "invalid_color",
                "tloc": label,
                "message": f"Unsupported SD-WAN color '{color}'.",
            })
        if encap not in VALID_ENCAPS:
            findings.append({
                "severity": "critical",
                "category": "invalid_encap",
                "tloc": label,
                "message": f"Unsupported encapsulation '{encap}'; expected ipsec or gre.",
            })
        if not _valid_port(tloc.get("private_port")) or not _valid_port(tloc.get("public_port")):
            findings.append({
                "severity": "high",
                "category": "invalid_port",
                "tloc": label,
                "message": "private_port and public_port must be integers in 1..65535.",
            })
        if status not in ACTIVE_STATUSES:
            findings.append({
                "severity": "high",
                "category": "inactive_tloc",
                "tloc": label,
                "message": f"TLOC status is '{status}' (expected one of {sorted(ACTIVE_STATUSES)}).",
            })

        key = (sys_ip, color, encap)
        tuple_map[key].append(tloc)

    for key, entries in sorted(tuple_map.items()):
        if len(entries) > 1:
            hosts = ", ".join(sorted(str(e.get("hostname", "unknown")) for e in entries))
            findings.append({
                "severity": "critical",
                "category": "duplicate_tloc_tuple",
                "tloc": f"({key[0]}, {key[1]}, {key[2]})",
                "message": f"Duplicate TLOC tuple shared by: {hosts}.",
            })

    critical_count = sum(1 for item in findings if item["severity"] == "critical")
    return {
        "evidence": "Simulated evidence (Device tested: 0)",
        "summary": {
            "total_tlocs": len(tlocs),
            "unique_tuples": len(tuple_map),
            "findings_total": len(findings),
            "critical_findings": critical_count,
            "consistent": len(findings) == 0,
        },
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Check simulated Catalyst SD-WAN TLOC consistency.")
    parser.add_argument("--input", required=True, help="Path to TLOC fixture JSON.")
    parser.add_argument("--no-fail-on-findings", action="store_true", help="Exit 0 even if critical findings exist.")
    args = parser.parse_args(argv)

    input_path = Path(args.input)
    if not input_path.is_file():
        print(f"ERROR: input file not found: {input_path}", file=sys.stderr)
        return 1

    try:
        with input_path.open("r", encoding="utf-8") as handle:
            payload = json.load(handle)
        report = check_tlocs(payload)
    except (ValueError, json.JSONDecodeError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    print(json.dumps(report, indent=2))
    if not args.no_fail_on_findings and report["summary"]["critical_findings"] > 0:
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
