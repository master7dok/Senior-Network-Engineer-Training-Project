#!/usr/bin/env python3
"""Offline Cisco Catalyst SD-WAN device inventory auditor.

Simulated evidence (Device tested: 0). Uses Python stdlib only.
"""
from __future__ import annotations

import argparse
from collections import Counter, defaultdict
import ipaddress
import json
from pathlib import Path
import re
import sys
from typing import Any

VALID_PERSONALITIES = {"vmanage", "vbond", "vsmart", "vedge"}
CONTROLLER_PERSONALITIES = {"vmanage", "vbond", "vsmart"}
REQUIRED_FIELDS = (
    "hostname",
    "personality",
    "system_ip",
    "site_id",
    "reachability",
    "config_status",
    "version",
)
VERSION_RE = re.compile(r"^(\d+)\.(\d+)\.(\d+)")


def parse_version(raw: str) -> tuple[int, int, int] | None:
    """Parse a semantic-like Cisco version string (major.minor.patch)."""
    if not isinstance(raw, str):
        return None
    match = VERSION_RE.match(raw.strip())
    if not match:
        return None
    return (int(match.group(1)), int(match.group(2)), int(match.group(3)))


def _is_valid_ipv4(value: str) -> bool:
    try:
        ipaddress.IPv4Address(value)
        return True
    except (ipaddress.AddressValueError, TypeError):
        return False


def audit_inventory(payload: dict[str, Any]) -> dict[str, Any]:
    """Audit SD-WAN device inventory records and return a structured report."""
    if not isinstance(payload, dict):
        raise ValueError("Inventory payload must be a JSON object.")

    devices = payload.get("devices")
    if not isinstance(devices, list):
        raise ValueError("Payload field 'devices' must be a list.")

    baseline = payload.get("baseline") or {}
    if not isinstance(baseline, dict):
        raise ValueError("Payload field 'baseline' must be a JSON object.")

    min_ctrl = parse_version(baseline.get("min_controller_version", "20.12.4"))
    min_edge = parse_version(baseline.get("min_edge_version", "17.12.3"))

    findings: list[dict[str, str]] = []
    counts: Counter[str] = Counter()
    system_ip_map: dict[str, list[str]] = defaultdict(list)
    seen_uuids: dict[str, list[str]] = defaultdict(list)

    for idx, dev in enumerate(devices):
        if not isinstance(dev, dict):
            findings.append({
                "severity": "critical",
                "category": "schema_error",
                "device": f"index:{idx}",
                "message": "Device entry must be a JSON object.",
            })
            continue

        hostname = str(dev.get("hostname") or f"index:{idx}")
        missing = [field for field in REQUIRED_FIELDS if field not in dev or dev[field] in (None, "")]
        if missing:
            findings.append({
                "severity": "critical",
                "category": "missing_fields",
                "device": hostname,
                "message": f"Missing required fields: {', '.join(missing)}.",
            })
            continue

        personality = str(dev["personality"]).lower()
        if personality not in VALID_PERSONALITIES:
            findings.append({
                "severity": "critical",
                "category": "invalid_personality",
                "device": hostname,
                "message": f"Unsupported personality '{dev['personality']}'.",
            })
            continue

        counts[personality] += 1

        sys_ip = str(dev["system_ip"])
        if not _is_valid_ipv4(sys_ip):
            findings.append({
                "severity": "critical",
                "category": "invalid_system_ip",
                "device": hostname,
                "message": f"Invalid IPv4 system_ip '{sys_ip}'.",
            })
        else:
            system_ip_map[sys_ip].append(hostname)

        site_id = dev["site_id"]
        if isinstance(site_id, bool) or not isinstance(site_id, int) or site_id <= 0:
            findings.append({
                "severity": "critical",
                "category": "invalid_site_id",
                "device": hostname,
                "message": f"Invalid site_id '{site_id}'; expected positive integer.",
            })

        uuid = dev.get("uuid")
        if uuid:
            seen_uuids[str(uuid)].append(hostname)

        reachability = str(dev["reachability"]).lower()
        if reachability != "reachable":
            sev = "critical" if personality in CONTROLLER_PERSONALITIES else "high"
            findings.append({
                "severity": sev,
                "category": "reachability",
                "device": hostname,
                "message": f"Device reachability is '{dev['reachability']}'.",
            })

        cfg_status = str(dev["config_status"]).strip()
        if cfg_status.lower() != "in sync":
            findings.append({
                "severity": "medium",
                "category": "config_drift",
                "device": hostname,
                "message": f"Config status is '{cfg_status}' (expected 'In Sync').",
            })

        dev_ver = parse_version(str(dev["version"]))
        min_ver = min_ctrl if personality in CONTROLLER_PERSONALITIES else min_edge
        if dev_ver is None:
            findings.append({
                "severity": "medium",
                "category": "invalid_version",
                "device": hostname,
                "message": f"Could not parse software version '{dev['version']}'.",
            })
        elif min_ver is not None and dev_ver < min_ver:
            findings.append({
                "severity": "high",
                "category": "version_below_baseline",
                "device": hostname,
                "message": f"Software version '{dev['version']}' is below baseline.",
            })

    for sys_ip, hosts in sorted(system_ip_map.items()):
        if len(hosts) > 1:
            findings.append({
                "severity": "critical",
                "category": "duplicate_system_ip",
                "device": ", ".join(sorted(hosts)),
                "message": f"Duplicate system_ip {sys_ip} shared by {', '.join(sorted(hosts))}.",
            })

    for uuid, hosts in sorted(seen_uuids.items()):
        if len(hosts) > 1:
            findings.append({
                "severity": "critical",
                "category": "duplicate_uuid",
                "device": ", ".join(sorted(hosts)),
                "message": f"Duplicate chassis UUID {uuid} shared by {', '.join(sorted(hosts))}.",
            })

    critical_count = sum(1 for item in findings if item["severity"] == "critical")
    return {
        "evidence": "Simulated evidence (Device tested: 0)",
        "summary": {
            "total_devices": len(devices),
            "findings_total": len(findings),
            "critical_findings": critical_count,
            "compliant": len(findings) == 0,
        },
        "counts_by_personality": dict(sorted(counts.items())),
        "findings": findings,
    }


def load_json(path: Path) -> dict[str, Any]:
    with path.open("r", encoding="utf-8") as handle:
        data = json.load(handle)
    if not isinstance(data, dict):
        raise ValueError("Input JSON root must be an object.")
    return data


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Audit simulated Catalyst SD-WAN device inventory.")
    parser.add_argument("--input", required=True, help="Path to inventory JSON file.")
    parser.add_argument("--no-fail-on-findings", action="store_true", help="Exit 0 even if critical findings exist.")
    args = parser.parse_args(argv)

    input_path = Path(args.input)
    if not input_path.is_file():
        print(f"ERROR: input file not found: {input_path}", file=sys.stderr)
        return 1

    try:
        payload = load_json(input_path)
        report = audit_inventory(payload)
    except (ValueError, json.JSONDecodeError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    print(json.dumps(report, indent=2))
    if not args.no_fail_on_findings and report["summary"]["critical_findings"] > 0:
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
