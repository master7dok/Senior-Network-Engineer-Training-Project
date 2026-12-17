#!/usr/bin/env python3
"""Unit tests for GitOps multi-vendor configuration drift detector."""

from __future__ import annotations

import copy
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import drift_checker as dc  # noqa: E402


def make_clean_pair() -> tuple[dict, dict]:
    """Create a compliant 2-device synthetic baseline and matching snapshot pair."""
    section_template = {
        "ntp": {"servers": ["192.0.2.10", "192.0.2.11"], "auth_enabled": True, "timezone": "UTC"},
        "syslog": {"servers": ["192.0.2.50"], "severity": "informational", "facility": "local6"},
        "aaa": {"auth_order": ["tacacs_plus", "local"], "tacacs_servers": ["192.0.2.40"], "accounting_enabled": True},
        "acl": {"policy_name": "MGMT-IN", "permitted_subnets": ["192.0.2.0/24"], "implicit_deny_log": True},
        "bgp": {"local_asn": 65101, "export_filter": "RM-EXPORT-V1", "export_prefixes": ["198.51.100.0/24"]},
    }
    baseline = {
        "metadata": {"baseline_id": "test-baseline-1"},
        "devices": [
            {
                "hostname": "rtr-01",
                "vendor": "cisco_iosxe",
                "site": "lab-1",
                "intended": copy.deepcopy(section_template),
            },
            {
                "hostname": "fw-01",
                "vendor": "pan_os",
                "site": "lab-1",
                "intended": copy.deepcopy(section_template),
            },
        ],
    }
    snapshots = {
        "snapshots": [
            {"hostname": "rtr-01", "collection_status": "ok", "config": copy.deepcopy(section_template)},
            {"hostname": "fw-01", "collection_status": "ok", "config": copy.deepcopy(section_template)},
        ]
    }
    return baseline, snapshots


class TestDriftChecker(unittest.TestCase):
    """Test GitOps drift classification, edge cases, malformed inputs, and CLI exit codes."""

    def test_clean_baseline_returns_compliant(self) -> None:
        baseline, snapshots = make_clean_pair()
        report = dc.evaluate_drift(baseline, snapshots)
        self.assertEqual(report.status, "COMPLIANT")
        self.assertEqual(report.devices_evaluated, 2)
        self.assertEqual(report.missing_snapshots, [])
        self.assertEqual(report.findings, [])

    def test_warn_only_for_syslog_and_ntp_cosmetic_drift(self) -> None:
        baseline, snapshots = make_clean_pair()
        snapshots["snapshots"][0]["config"]["syslog"]["severity"] = "debugging"
        snapshots["snapshots"][0]["config"]["ntp"]["timezone"] = "CET"

        report = dc.evaluate_drift(baseline, snapshots)
        self.assertEqual(report.status, "WARN_DRIFT")
        self.assertEqual(report.counts_by_severity, {"WARN": 2})
        self.assertEqual({f.section for f in report.findings}, {"syslog", "ntp"})

    def test_critical_for_acl_aaa_bgp_and_ntp_auth_downgrade(self) -> None:
        baseline, snapshots = make_clean_pair()
        snapshots["snapshots"][0]["config"]["bgp"]["local_asn"] = 65999
        snapshots["snapshots"][0]["config"]["bgp"]["export_filter"] = "NONE"
        snapshots["snapshots"][1]["config"]["acl"]["permitted_subnets"].append("0.0.0.0/0")
        snapshots["snapshots"][1]["config"]["aaa"]["accounting_enabled"] = False
        snapshots["snapshots"][1]["config"]["ntp"]["auth_enabled"] = False

        report = dc.evaluate_drift(baseline, snapshots)
        self.assertEqual(report.status, "CRITICAL_DRIFT")
        self.assertEqual(report.counts_by_severity.get("CRITICAL"), 5)
        self.assertTrue(all(f.severity == "CRITICAL" for f in report.findings))

    def test_missing_and_failed_snapshots_handled_cleanly(self) -> None:
        baseline, snapshots = make_clean_pair()
        snapshots["snapshots"].pop(1)  # fw-01 missing completely
        snapshots["snapshots"][0] = {
            "hostname": "rtr-01",
            "collection_status": "timeout",
            "error": "NETCONF read timeout after 10s",
        }
        # Also include an unmanaged extra device snapshot
        snapshots["snapshots"].append(
            {"hostname": "rogue-sw-99", "collection_status": "ok", "config": {}}
        )

        report = dc.evaluate_drift(baseline, snapshots)
        self.assertEqual(report.status, "CRITICAL_DRIFT")
        self.assertEqual(report.devices_evaluated, 0)
        self.assertEqual(report.missing_snapshots, ["fw-01", "rtr-01"])
        self.assertEqual(report.unmanaged_snapshots, ["rogue-sw-99"])
        categories = {f.category for f in report.findings}
        self.assertEqual(categories, {"MISSING_SNAPSHOT", "SNAPSHOT_COLLECTION_ERROR", "UNMANAGED_DEVICE"})

    def test_bundled_fixtures_detect_seeded_multi_vendor_drift(self) -> None:
        baseline = dc.load_baseline(LAB_DIR / "intended_baseline.json")
        snapshots = dc.load_snapshots(LAB_DIR / "live_snapshots.json")
        report = dc.evaluate_drift(baseline, snapshots)

        self.assertEqual(report.status, "CRITICAL_DRIFT")
        self.assertEqual(report.devices_intended, 6)
        self.assertEqual(report.devices_evaluated, 5)
        self.assertEqual(report.missing_snapshots, ["fra-oob-sw-01"])
        self.assertGreaterEqual(report.counts_by_severity.get("CRITICAL", 0), 7)
        self.assertGreaterEqual(report.counts_by_severity.get("WARN", 0), 4)
        # Ensure waw-core-rtr-01 has zero findings
        self.assertFalse(any(f.hostname == "waw-core-rtr-01" for f in report.findings))

    def test_malformed_json_and_missing_keys_raise_validation_error(self) -> None:
        with tempfile.TemporaryDirectory() as tmpdir:
            bad_json = Path(tmpdir) / "bad.json"
            bad_json.write_text("{invalid json", encoding="utf-8")
            with self.assertRaises(dc.ValidationError):
                dc.load_baseline(bad_json)

            missing_key = Path(tmpdir) / "missing.json"
            missing_key.write_text(json.dumps({"devices": [{"hostname": "only-host"}]}), encoding="utf-8")
            with self.assertRaises(dc.ValidationError):
                dc.load_baseline(missing_key)

    def test_cli_subprocess_exit_codes_and_output_files(self) -> None:
        script = LAB_DIR / "drift_checker.py"
        # Bundled fixtures contain CRITICAL drift -> exit code 2
        res_fail = subprocess.run(
            [sys.executable, str(script), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_fail.returncode, 2)
        parsed = json.loads(res_fail.stdout)
        self.assertEqual(parsed["status"], "CRITICAL_DRIFT")

        # Non-existent file -> exit code 1
        res_err = subprocess.run(
            [sys.executable, str(script), "--baseline", str(LAB_DIR / "does_not_exist.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_err.returncode, 1)

        # Clean baseline -> exit code 0; WARN-only -> 0 under critical, 2 under warn
        baseline, snapshots = make_clean_pair()
        with tempfile.TemporaryDirectory() as tmpdir:
            b_path = Path(tmpdir) / "base.json"
            s_path = Path(tmpdir) / "snap.json"
            md_path = Path(tmpdir) / "report.md"
            b_path.write_text(json.dumps(baseline), encoding="utf-8")
            s_path.write_text(json.dumps(snapshots), encoding="utf-8")

            res_ok = subprocess.run(
                [
                    sys.executable,
                    str(script),
                    "--baseline",
                    str(b_path),
                    "--snapshots",
                    str(s_path),
                    "--md-out",
                    str(md_path),
                ],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_ok.returncode, 0)
            self.assertIn("# GitOps Configuration Drift Report", md_path.read_text(encoding="utf-8"))

            snapshots["snapshots"][0]["config"]["syslog"]["severity"] = "debugging"
            s_path.write_text(json.dumps(snapshots), encoding="utf-8")
            res_warn_pass = subprocess.run(
                [sys.executable, str(script), "--baseline", str(b_path), "--snapshots", str(s_path), "--fail-on", "critical"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_warn_pass.returncode, 0)

            res_warn_strict = subprocess.run(
                [sys.executable, str(script), "--baseline", str(b_path), "--snapshots", str(s_path), "--fail-on", "warn"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_warn_strict.returncode, 2)


if __name__ == "__main__":
    unittest.main(verbosity=2)
