#!/usr/bin/env python3
"""Offline Cisco Catalyst SD-WAN certificate expiry auditor.

Simulated evidence (Device tested: 0). Uses Python stdlib only.
"""
from __future__ import annotations

import argparse
from collections import defaultdict
from datetime import datetime, timezone
import json
from pathlib import Path
import sys
from typing import Any


def parse_iso_utc(raw: str) -> datetime:
    """Parse an ISO-8601 timestamp and normalize it to UTC."""
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError("Timestamp must be a non-empty ISO-8601 string.")
    normalized = raw.strip().replace("Z", "+00:00")
    dt = datetime.fromisoformat(normalized)
    if dt.tzinfo is None:
        return dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


def audit_certificates(payload: dict[str, Any]) -> dict[str, Any]:
    """Evaluate certificate expiration, validity window, revocation, and serial uniqueness."""
    if not isinstance(payload, dict):
        raise ValueError("Payload must be a JSON object.")

    certs = payload.get("certificates")
    if not isinstance(certs, list):
        raise ValueError("Payload field 'certificates' must be a list.")

    ref_raw = payload.get("reference_date")
    ref_dt = parse_iso_utc(ref_raw) if ref_raw else datetime.now(timezone.utc)

    thresholds = payload.get("thresholds") or {}
    warning_days = int(thresholds.get("warning_days", 45))
    critical_days = int(thresholds.get("critical_days", 15))
    if warning_days < critical_days or critical_days < 0:
        raise ValueError("Thresholds must satisfy warning_days >= critical_days >= 0.")

    results: list[dict[str, Any]] = []
    findings: list[dict[str, str]] = []
    serial_map: dict[str, list[str]] = defaultdict(list)

    for idx, cert in enumerate(certs):
        if not isinstance(cert, dict):
            findings.append({
                "severity": "critical",
                "category": "schema_error",
                "device": f"index:{idx}",
                "message": "Certificate record must be a JSON object.",
            })
            continue

        hostname = str(cert.get("hostname") or f"index:{idx}")
        serial = str(cert.get("serial") or "").strip().upper()
        status = str(cert.get("status") or "installed").lower()

        if serial:
            serial_map[serial].append(hostname)

        try:
            not_after = parse_iso_utc(str(cert.get("not_after", "")))
            not_before = parse_iso_utc(str(cert.get("not_before", ""))) if cert.get("not_before") else None
        except ValueError as exc:
            findings.append({
                "severity": "critical",
                "category": "invalid_date",
                "device": hostname,
                "message": f"Invalid certificate timestamp: {exc}",
            })
            results.append({"hostname": hostname, "state": "invalid", "days_remaining": None})
            continue

        days_remaining = (not_after - ref_dt).days

        if status == "revoked":
            state = "revoked"
            findings.append({
                "severity": "critical",
                "category": "cert_revoked",
                "device": hostname,
                "message": f"Certificate serial {serial or 'unknown'} is revoked.",
            })
        elif not_before is not None and ref_dt < not_before:
            state = "not_yet_valid"
            findings.append({
                "severity": "high",
                "category": "cert_not_yet_valid",
                "device": hostname,
                "message": f"Certificate is not valid until {not_before.isoformat()}.",
            })
        elif not_after < ref_dt:
            state = "expired"
            findings.append({
                "severity": "critical",
                "category": "cert_expired",
                "device": hostname,
                "message": f"Certificate expired {abs(days_remaining)} day(s) ago ({not_after.date()}).",
            })
        elif days_remaining <= critical_days:
            state = "critical"
            findings.append({
                "severity": "critical",
                "category": "cert_expiring_critical",
                "device": hostname,
                "message": f"Certificate expires in {days_remaining} day(s) (<= {critical_days}d).",
            })
        elif days_remaining <= warning_days:
            state = "warning"
            findings.append({
                "severity": "medium",
                "category": "cert_expiring_warning",
                "device": hostname,
                "message": f"Certificate expires in {days_remaining} day(s) (<= {warning_days}d).",
            })
        else:
            state = "ok"

        results.append({
            "hostname": hostname,
            "serial": serial,
            "days_remaining": days_remaining,
            "state": state,
        })

    for serial, hosts in sorted(serial_map.items()):
        if len(hosts) > 1:
            findings.append({
                "severity": "critical",
                "category": "duplicate_serial",
                "device": ", ".join(sorted(hosts)),
                "message": f"Duplicate certificate serial {serial} found on {', '.join(sorted(hosts))}.",
            })

    critical_count = sum(1 for item in findings if item["severity"] == "critical")
    return {
        "evidence": "Simulated evidence (Device tested: 0)",
        "reference_date": ref_dt.isoformat(),
        "summary": {
            "total_certificates": len(certs),
            "expired": sum(1 for r in results if r["state"] == "expired"),
            "critical": sum(1 for r in results if r["state"] == "critical"),
            "warning": sum(1 for r in results if r["state"] == "warning"),
            "ok": sum(1 for r in results if r["state"] == "ok"),
            "critical_findings": critical_count,
        },
        "certificates": results,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Audit simulated Catalyst SD-WAN certificate expiry.")
    parser.add_argument("--input", required=True, help="Path to certificates JSON file.")
    parser.add_argument("--no-fail-on-findings", action="store_true", help="Exit 0 even if critical findings exist.")
    args = parser.parse_args(argv)

    input_path = Path(args.input)
    if not input_path.is_file():
        print(f"ERROR: input file not found: {input_path}", file=sys.stderr)
        return 1

    try:
        with input_path.open("r", encoding="utf-8") as handle:
            payload = json.load(handle)
        report = audit_certificates(payload)
    except (ValueError, json.JSONDecodeError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    print(json.dumps(report, indent=2))
    if not args.no_fail_on_findings and report["summary"]["critical_findings"] > 0:
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
