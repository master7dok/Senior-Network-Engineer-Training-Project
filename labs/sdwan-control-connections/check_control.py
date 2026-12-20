#!/usr/bin/env python3
"""Offline Cisco Catalyst SD-WAN control connections evaluator.

Simulated evidence (Device tested: 0). Uses Python stdlib only.
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import sys
from typing import Any

VALID_PEER_TYPES = {"vsmart", "vmanage", "vbond", "vedge"}


def check_control_connections(payload: dict[str, Any]) -> dict[str, Any]:
    """Evaluate simulated DTLS/TLS control connections per edge device."""
    if not isinstance(payload, dict):
        raise ValueError("Payload must be a JSON object.")

    devices = payload.get("devices")
    if not isinstance(devices, list):
        raise ValueError("Payload field 'devices' must be a list.")

    policy = payload.get("policy") or {}
    if not isinstance(policy, dict):
        raise ValueError("Payload field 'policy' must be a JSON object.")

    min_vsmart = int(policy.get("min_vsmart_up", 2))
    min_vmanage = int(policy.get("min_vmanage_up", 1))
    allowed_protocols = {str(p).lower() for p in policy.get("allowed_protocols", ["dtls", "tls"])}

    findings: list[dict[str, str]] = []
    device_reports: list[dict[str, Any]] = []

    for idx, dev in enumerate(devices):
        if not isinstance(dev, dict):
            findings.append({
                "severity": "critical",
                "category": "schema_error",
                "device": f"index:{idx}",
                "message": "Device record must be a JSON object.",
            })
            continue

        hostname = str(dev.get("hostname") or f"index:{idx}")
        connections = dev.get("connections")
        if not isinstance(connections, list):
            findings.append({
                "severity": "critical",
                "category": "schema_error",
                "device": hostname,
                "message": "Field 'connections' must be a list.",
            })
            continue

        vsmart_up: set[str] = set()
        vmanage_up: set[str] = set()
        down_or_transient = 0

        for conn in connections:
            if not isinstance(conn, dict):
                findings.append({
                    "severity": "critical",
                    "category": "schema_error",
                    "device": hostname,
                    "message": "Connection entry must be a JSON object.",
                })
                continue

            peer_type = str(conn.get("peer_type", "")).lower()
            peer_ip = str(conn.get("peer_system_ip", "unknown"))
            state = str(conn.get("state", "unknown")).lower()
            protocol = str(conn.get("protocol", "")).lower()
            last_error = str(conn.get("last_error", "")).strip()

            if peer_type not in VALID_PEER_TYPES:
                findings.append({
                    "severity": "medium",
                    "category": "invalid_peer_type",
                    "device": hostname,
                    "message": f"Unexpected peer_type '{peer_type}' for peer {peer_ip}.",
                })

            if protocol not in allowed_protocols:
                findings.append({
                    "severity": "high",
                    "category": "disallowed_protocol",
                    "device": hostname,
                    "message": f"Peer {peer_type} ({peer_ip}) uses disallowed protocol '{protocol}'.",
                })

            if state == "up":
                if peer_type == "vsmart":
                    vsmart_up.add(peer_ip)
                elif peer_type == "vmanage":
                    vmanage_up.add(peer_ip)
            else:
                down_or_transient += 1
                err_suffix = f" (last_error={last_error})" if last_error else ""
                findings.append({
                    "severity": "high" if peer_type in {"vsmart", "vmanage"} else "medium",
                    "category": "connection_not_up",
                    "device": hostname,
                    "message": f"Control connection to {peer_type} {peer_ip} is '{state}'{err_suffix}.",
                })

        if len(vsmart_up) < min_vsmart:
            findings.append({
                "severity": "critical",
                "category": "insufficient_vsmart",
                "device": hostname,
                "message": f"Only {len(vsmart_up)} unique vSmart controller(s) UP (minimum {min_vsmart}).",
            })

        if len(vmanage_up) < min_vmanage:
            findings.append({
                "severity": "critical",
                "category": "insufficient_vmanage",
                "device": hostname,
                "message": f"Only {len(vmanage_up)} unique vManage controller(s) UP (minimum {min_vmanage}).",
            })

        device_reports.append({
            "hostname": hostname,
            "unique_vsmart_up": len(vsmart_up),
            "unique_vmanage_up": len(vmanage_up),
            "non_up_sessions": down_or_transient,
            "healthy": (
                len(vsmart_up) >= min_vsmart
                and len(vmanage_up) >= min_vmanage
                and down_or_transient == 0
            ),
        })

    critical_count = sum(1 for item in findings if item["severity"] == "critical")
    return {
        "evidence": "Simulated evidence (Device tested: 0)",
        "summary": {
            "total_devices": len(devices),
            "healthy_devices": sum(1 for r in device_reports if r["healthy"]),
            "findings_total": len(findings),
            "critical_findings": critical_count,
        },
        "device_reports": device_reports,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Check simulated Catalyst SD-WAN control connections.")
    parser.add_argument("--input", required=True, help="Path to control connections JSON file.")
    parser.add_argument("--no-fail-on-findings", action="store_true", help="Exit 0 even if critical findings exist.")
    args = parser.parse_args(argv)

    input_path = Path(args.input)
    if not input_path.is_file():
        print(f"ERROR: input file not found: {input_path}", file=sys.stderr)
        return 1

    try:
        with input_path.open("r", encoding="utf-8") as handle:
            payload = json.load(handle)
        report = check_control_connections(payload)
    except (ValueError, json.JSONDecodeError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    print(json.dumps(report, indent=2))
    if not args.no_fail_on_findings and report["summary"]["critical_findings"] > 0:
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
