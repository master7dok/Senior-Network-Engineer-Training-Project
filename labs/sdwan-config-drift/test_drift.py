#!/usr/bin/env python3
"""Unit tests for sdwan-config-drift."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import detect_drift  # noqa: E402


def _clean_fixture() -> dict:
    return {
        "golden_baseline": {
            "template_version": "v2.4.0",
            "global_settings": {
                "omp_graceful_restart": True,
                "bfd_multiplier": 3,
                "syslog_servers": ["203.0.113.50"],
            },
            "device_templates": {
                "CEDGE-1": {
                    "variables": {"system_ip": "192.0.2.1", "site_id": 100},
                }
            },
        },
        "live_snapshots": {
            "devices": {
                "CEDGE-1": {
                    "template_version": "v2.4.0",
                    "attached_mode": "vmanage",
                    "variables": {"system_ip": "192.0.2.1", "site_id": 100},
                    "settings": {
                        "omp_graceful_restart": True,
                        "bfd_multiplier": 3,
                        "syslog_servers": ["203.0.113.50"],
                    },
                }
            }
        },
    }


class TestConfigDrift(unittest.TestCase):
    def test_compliant_fleet_passes(self) -> None:
        report = detect_drift.detect_drift(_clean_fixture())
        self.assertEqual(report["status"], "COMPLIANT")
        self.assertEqual(report["summary"]["compliance_score_pct"], 100.0)
        self.assertTrue(report["simulated_evidence"])

    def test_cli_mode_override_and_version_mismatch(self) -> None:
        data = _clean_fixture()
        data["live_snapshots"]["devices"]["CEDGE-1"]["attached_mode"] = "cli"
        data["live_snapshots"]["devices"]["CEDGE-1"]["template_version"] = "v2.3.0"
        report = detect_drift.detect_drift(data)
        codes = {f["code"] for f in report["findings"]}
        self.assertEqual(report["status"], "DRIFT_DETECTED")
        self.assertIn("CLI_MODE_OVERRIDE", codes)
        self.assertIn("TEMPLATE_VERSION_MISMATCH", codes)

    def test_variable_and_global_setting_drift(self) -> None:
        data = _clean_fixture()
        data["live_snapshots"]["devices"]["CEDGE-1"]["variables"]["site_id"] = 999
        data["live_snapshots"]["devices"]["CEDGE-1"]["settings"]["bfd_multiplier"] = 7
        report = detect_drift.detect_drift(data)
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("VARIABLE_DRIFT", codes)
        self.assertIn("GLOBAL_SETTING_DRIFT", codes)

    def test_missing_and_rogue_devices(self) -> None:
        data = _clean_fixture()
        data["golden_baseline"]["device_templates"]["CEDGE-2"] = {"variables": {}}
        data["live_snapshots"]["devices"]["CEDGE-ROGUE"] = {"variables": {}, "settings": {}}
        report = detect_drift.detect_drift(data)
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("MISSING_DEVICE_IN_SNAPSHOT", codes)
        self.assertIn("UNMANAGED_ROGUE_DEVICE", codes)

    def test_invalid_input_raises(self) -> None:
        with self.assertRaises(ValueError):
            detect_drift.detect_drift({"golden_baseline": {}})

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "detect_drift.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 1)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "DRIFT_DETECTED")
        self.assertEqual(payload["device_tested"], 0)


if __name__ == "__main__":
    unittest.main()
