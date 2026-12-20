#!/usr/bin/env python3
"""Offline Cisco Catalyst SD-WAN configuration drift detector.

Simulated evidence (Device tested: 0). Stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


def _diff_dicts(expected: dict[str, Any], actual: dict[str, Any], prefix: str = "") -> list[dict[str, Any]]:
    """Recursively diff two dictionaries and return a list of field differences."""
    diffs: list[dict[str, Any]] = []
    all_keys = sorted(set(expected.keys()) | set(actual.keys()))
    for k in all_keys:
        path = f"{prefix}.{k}" if prefix else k
        if k not in actual:
            diffs.append({"field": path, "expected": expected[k], "actual": "<MISSING>"})
        elif k not in expected:
            diffs.append({"field": path, "expected": "<UNEXPECTED>", "actual": actual[k]})
        else:
            ev, av = expected[k], actual[k]
            if isinstance(ev, dict) and isinstance(av, dict):
                diffs.extend(_diff_dicts(ev, av, path))
            elif ev != av:
                diffs.append({"field": path, "expected": ev, "actual": av})
    return diffs


def detect_drift(data: dict[str, Any]) -> dict[str, Any]:
    """Compare golden SD-WAN baseline against live device snapshot."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    for key in ("golden_baseline", "live_snapshots"):
        if key not in data or not isinstance(data[key], dict):
            raise ValueError(f"Missing or invalid object key: '{key}'.")

    baseline = data["golden_baseline"]
    snapshots = data["live_snapshots"]
    expected_version = str(baseline.get("template_version", ""))
    global_settings = baseline.get("global_settings", {}) or {}
    expected_devices: dict[str, dict[str, Any]] = baseline.get("device_templates", {}) or {}
    live_devices: dict[str, dict[str, Any]] = snapshots.get("devices", {}) or {}

    findings: list[dict[str, Any]] = []
    drifted_devices: set[str] = set()

    # Check expected devices
    for dev_id, exp in sorted(expected_devices.items()):
        if dev_id not in live_devices:
            drifted_devices.add(dev_id)
            findings.append(
                {
                    "code": "MISSING_DEVICE_IN_SNAPSHOT",
                    "severity": "HIGH",
                    "device_id": dev_id,
                    "detail": f"Expected device '{dev_id}' is missing from live snapshot.",
                    "field": "device_presence",
                }
            )
            continue

        live = live_devices[dev_id]
        attached_mode = str(live.get("attached_mode", "unknown")).lower()
        if attached_mode != "vmanage":
            drifted_devices.add(dev_id)
            findings.append(
                {
                    "code": "CLI_MODE_OVERRIDE",
                    "severity": "HIGH",
                    "device_id": dev_id,
                    "detail": f"Device '{dev_id}' is in '{attached_mode}' mode instead of 'vmanage' template mode.",
                    "field": "attached_mode",
                }
            )

        live_version = str(live.get("template_version", ""))
        exp_dev_version = str(exp.get("template_version", expected_version))
        if exp_dev_version and live_version != exp_dev_version:
            drifted_devices.add(dev_id)
            findings.append(
                {
                    "code": "TEMPLATE_VERSION_MISMATCH",
                    "severity": "MEDIUM",
                    "device_id": dev_id,
                    "detail": f"Device '{dev_id}' runs template version '{live_version}' (expected '{exp_dev_version}').",
                    "field": "template_version",
                }
            )

        var_diffs = _diff_dicts(exp.get("variables", {}) or {}, live.get("variables", {}) or {})
        for d in var_diffs:
            drifted_devices.add(dev_id)
            findings.append(
                {
                    "code": "VARIABLE_DRIFT",
                    "severity": "MEDIUM",
                    "device_id": dev_id,
                    "field": d["field"],
                    "expected": d["expected"],
                    "actual": d["actual"],
                    "detail": f"Variable '{d['field']}' drifted on '{dev_id}': expected={d['expected']!r}, actual={d['actual']!r}.",
                }
            )

        setting_diffs = _diff_dicts(global_settings, live.get("settings", {}) or {})
        for d in setting_diffs:
            drifted_devices.add(dev_id)
            findings.append(
                {
                    "code": "GLOBAL_SETTING_DRIFT",
                    "severity": "HIGH" if d["field"] in ("omp_graceful_restart", "bfd_multiplier", "syslog_servers") else "MEDIUM",
                    "device_id": dev_id,
                    "field": d["field"],
                    "expected": d["expected"],
                    "actual": d["actual"],
                    "detail": f"Global setting '{d['field']}' drifted on '{dev_id}': expected={d['expected']!r}, actual={d['actual']!r}.",
                }
            )

    # Check unmanaged/rogue devices present in live snapshot
    for dev_id in sorted(set(live_devices.keys()) - set(expected_devices.keys())):
        drifted_devices.add(dev_id)
        findings.append(
            {
                "code": "UNMANAGED_ROGUE_DEVICE",
                "severity": "HIGH",
                "device_id": dev_id,
                "field": "device_presence",
                "detail": f"Device '{dev_id}' appears in live snapshot but is not in golden_baseline.",
            }
        )

    total_expected = len(expected_devices)
    compliant_count = sum(1 for d in expected_devices if d not in drifted_devices)
    compliance_score = (compliant_count / total_expected * 100.0) if total_expected > 0 else 0.0

    severity_counts = {"CRITICAL": 0, "HIGH": 0, "MEDIUM": 0, "LOW": 0}
    for f in findings:
        severity_counts[f["severity"]] = severity_counts.get(f["severity"], 0) + 1

    return {
        "tool": "sdwan-config-drift",
        "simulated_evidence": True,
        "device_tested": 0,
        "status": "DRIFT_DETECTED" if findings else "COMPLIANT",
        "summary": {
            "expected_devices": total_expected,
            "live_devices": len(live_devices),
            "compliant_devices": compliant_count,
            "drifted_devices": sorted(drifted_devices),
            "compliance_score_pct": round(compliance_score, 2),
            "total_findings": len(findings),
            "severity_counts": severity_counts,
        },
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="SD-WAN Config Drift Detector (offline)")
    parser.add_argument("--input", required=True, help="Path to JSON baseline/snapshot fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = detect_drift(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    return 0 if report["status"] == "COMPLIANT" else 1


if __name__ == "__main__":
    raise SystemExit(main())
