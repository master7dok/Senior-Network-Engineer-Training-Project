#!/usr/bin/env python3
"""Unit tests for enterprise Cisco hardware lifecycle and wave capacity auditor."""

from __future__ import annotations

import sys

sys.dont_write_bytecode = True

import json
from pathlib import Path
import subprocess
import tempfile
import unittest

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import audit_lifecycle_report as alr  # noqa: E402


def make_compliant_fleet_doc() -> dict:
    """Create a 4-wave fully compliant Catalyst 9K fleet."""
    return {
        "policy": {
            "fleet_id": "clean-fleet-test",
            "reference_date": "2026-12-18",
            "approved_iosxe_versions": ["17.12.4", "17.9.5"],
            "min_flash_gb": 1.6,
            "eol_horizon_days": 365,
            "window_duration_min": 240,
            "rollback_buffer_min": 45,
            "avg_upgrade_min_per_switch": 20,
            "engineer_teams": 4,
            "max_windows_warn": 15,
        },
        "switches": [
            {
                "hostname": "lab-sw-01",
                "site_id": "lab-01",
                "site_tier": "lab",
                "model": "C9300-48U",
                "ios_version": "17.12.4",
                "boot_mode": "Install",
                "psu_count": 2,
                "oob_management": True,
                "flash_free_gb": 2.4,
                "hw_eos_date": "2028-10-31",
                "hw_ldos_date": "2033-10-31",
            },
            {
                "hostname": "canary-sw-01",
                "site_id": "canary-01",
                "site_tier": "canary",
                "model": "C9200L-48P-4G",
                "ios_version": "17.9.5",
                "boot_mode": "Install",
                "psu_count": 2,
                "oob_management": True,
                "flash_free_gb": 2.1,
                "hw_eos_date": "2028-04-30",
                "hw_ldos_date": "2033-04-30",
            },
            {
                "hostname": "office-sw-01",
                "site_id": "office-01",
                "site_tier": "office",
                "model": "C9407R",
                "ios_version": "17.12.4",
                "boot_mode": "Install",
                "psu_count": 2,
                "oob_management": True,
                "flash_free_gb": 4.0,
                "hw_eos_date": "2028-12-31",
                "hw_ldos_date": "2033-12-31",
            },
            {
                "hostname": "plant-sw-01",
                "site_id": "plant-01",
                "site_tier": "manufacturing",
                "model": "C9500-48Y4C",
                "ios_version": "17.12.4",
                "boot_mode": "Install",
                "psu_count": 2,
                "oob_management": True,
                "flash_free_gb": 3.5,
                "hw_eos_date": "2029-04-30",
                "hw_ldos_date": "2034-04-30",
            },
        ],
    }


class TestHardwareLifecycleReport(unittest.TestCase):
    """Verify platform distribution, lifecycle/EoS rules, remediation queues, waves, and CLI."""

    def test_compliant_fleet_returns_compliant_and_zero_findings(self) -> None:
        doc = make_compliant_fleet_doc()
        with tempfile.TemporaryDirectory() as tmpdir:
            p = Path(tmpdir) / "clean.json"
            p.write_text(json.dumps(doc), encoding="utf-8")
            policy, switches = alr.load_fleet_input(p)
        report = alr.audit_fleet_lifecycle(policy, switches)
        self.assertEqual(report.status, "COMPLIANT")
        self.assertEqual(report.total_sites, 4)
        self.assertEqual(report.total_switches, 4)
        self.assertEqual(report.findings, [])

    def test_platform_classification_eol_and_remediation_queues(self) -> None:
        doc = make_compliant_fleet_doc()
        # Add legacy LDoS switch, non-compliant bundle/low-flash/single-PSU/no-OOB manufacturing switch, C9600
        doc["switches"].extend([
            {
                "hostname": "legacy-2960-01",
                "site_id": "office-01",
                "site_tier": "office",
                "model": "WS-C2960X-48FPS-L",
                "ios_version": "15.2(7)E8",
                "boot_mode": "Bundle",
                "psu_count": 1,
                "oob_management": False,
                "flash_free_gb": 0.25,
                "hw_eos_date": "2021-10-31",
                "hw_ldos_date": "2026-10-31",
            },
            {
                "hostname": "plant-bad-9300",
                "site_id": "plant-01",
                "site_tier": "manufacturing",
                "model": "C9300X-48HX",
                "ios_version": "17.6.5",
                "boot_mode": "Bundle",
                "psu_count": 1,
                "oob_management": False,
                "flash_free_gb": 1.1,
                "hw_eos_date": "2030-06-30",
                "hw_ldos_date": "2035-06-30",
            },
            {
                "hostname": "rd-core-9600",
                "site_id": "rd-01",
                "site_tier": "rd_campus",
                "model": "C9606R",
                "ios_version": "17.9.4",
                "boot_mode": "Install",
                "psu_count": 2,
                "oob_management": True,
                "flash_free_gb": 3.0,
                "hw_eos_date": "2030-01-31",
                "hw_ldos_date": "2035-01-31",
            },
        ])
        with tempfile.TemporaryDirectory() as tmpdir:
            p = Path(tmpdir) / "mix.json"
            p.write_text(json.dumps(doc), encoding="utf-8")
            policy, switches = alr.load_fleet_input(p)

        report = alr.audit_fleet_lifecycle(policy, switches)
        self.assertEqual(report.status, "CRITICAL")
        self.assertEqual(report.platform_distribution["Legacy Catalyst"], 1)
        self.assertEqual(report.platform_distribution["C9600"], 1)
        self.assertEqual(report.remediation_queues["hardware_replacement_candidates"], 1)
        self.assertEqual(report.remediation_queues["iosxe_upgrade_candidates"], 2)
        self.assertEqual(report.remediation_queues["bundle_mode_switches"], 1)
        self.assertEqual(report.remediation_queues["insufficient_flash_switches"], 1)
        self.assertEqual(report.remediation_queues["single_psu_switches"], 2)
        self.assertEqual(report.remediation_queues["missing_oob_switches"], 2)

    def test_wave_priority_and_rollback_window_capacity_math(self) -> None:
        doc = make_compliant_fleet_doc()
        doc["switches"][0]["ios_version"] = "17.6.5"  # Wave 1 Lab: 1 upgradeable
        doc["switches"][2]["ios_version"] = "17.6.5"  # Wave 3 Office: 1 upgradeable
        doc["policy"]["window_duration_min"] = 180
        doc["policy"]["rollback_buffer_min"] = 60  # usable = 120m
        doc["policy"]["avg_upgrade_min_per_switch"] = 30  # 4/team/window
        doc["policy"]["engineer_teams"] = 2  # 8/window
        with tempfile.TemporaryDirectory() as tmpdir:
            p = Path(tmpdir) / "cap.json"
            p.write_text(json.dumps(doc), encoding="utf-8")
            policy, switches = alr.load_fleet_input(p)
        rep = alr.audit_fleet_lifecycle(policy, switches)
        self.assertEqual(rep.rollback_window_capacity["usable_upgrade_min"], 120)
        self.assertEqual(rep.rollback_window_capacity["fleet_capacity_per_window"], 8)
        self.assertEqual([w.wave_name for w in rep.waves], [
            "Wave 1: Lab",
            "Wave 2: Canary",
            "Wave 3: Office & R&D",
            "Wave 4: Critical Manufacturing",
        ])
        self.assertEqual(rep.waves[0].estimated_windows, 1)

        # Zero usable window capacity triggers ROLLBACK_WINDOW_ZERO_CAPACITY
        policy["rollback_buffer_min"] = 170  # usable = 10 < 30
        rep_zero = alr.audit_fleet_lifecycle(policy, switches)
        self.assertEqual(rep_zero.rollback_window_capacity["fleet_capacity_per_window"], 0)
        self.assertIn("ROLLBACK_WINDOW_ZERO_CAPACITY", {f.category for f in rep_zero.findings})

    def test_bundled_50_site_2000_switch_json_fixture(self) -> None:
        policy, switches = alr.load_fleet_input(LAB_DIR / "sample_input.json")
        report = alr.audit_fleet_lifecycle(policy, switches)
        self.assertEqual(report.total_sites, 50)
        self.assertEqual(report.total_switches, 2000)
        self.assertEqual(set(report.platform_distribution), {
            "C9200", "C9300", "C9400", "C9500", "C9600", "Legacy Catalyst"
        })
        self.assertEqual(report.status, "CRITICAL")
        self.assertEqual(report.rollback_window_capacity["fleet_capacity_per_window"], 36)
        self.assertGreater(report.remediation_queues["hardware_replacement_candidates"], 0)
        self.assertGreater(report.remediation_queues["iosxe_upgrade_candidates"], 0)

    def test_csv_input_loader_works_on_sample_fleet_csv(self) -> None:
        policy, switches = alr.load_fleet_input(LAB_DIR / "sample_fleet.csv")
        report = alr.audit_fleet_lifecycle(policy, switches)
        self.assertEqual(report.total_sites, 50)
        self.assertEqual(report.total_switches, 200)
        self.assertIn("Wave 4: Critical Manufacturing", [w.wave_name for w in report.waves])

    def test_bad_inputs_raise_validation_error(self) -> None:
        with tempfile.TemporaryDirectory() as tmpdir:
            bad = Path(tmpdir) / "bad.json"
            bad.write_text("{not_json", encoding="utf-8")
            with self.assertRaises(alr.LifecycleAuditInputError):
                alr.load_fleet_input(bad)

            bad_tier = Path(tmpdir) / "tier.json"
            doc = make_compliant_fleet_doc()
            doc["switches"][0]["site_tier"] = "mars_colony"
            bad_tier.write_text(json.dumps(doc), encoding="utf-8")
            with self.assertRaises(alr.LifecycleAuditInputError):
                alr.load_fleet_input(bad_tier)

            bad_date = Path(tmpdir) / "date.json"
            doc2 = make_compliant_fleet_doc()
            doc2["switches"][0]["hw_ldos_date"] = "2020-01-01"  # before hw_eos_date 2028-10-31
            bad_date.write_text(json.dumps(doc2), encoding="utf-8")
            with self.assertRaises(alr.LifecycleAuditInputError):
                alr.load_fleet_input(bad_date)

    def test_cli_exit_codes_json_markdown_and_overrides(self) -> None:
        script = LAB_DIR / "audit_lifecycle_report.py"
        crit = subprocess.run(
            [sys.executable, "-B", str(script), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(crit.returncode, 2)
        payload = json.loads(crit.stdout)
        self.assertEqual(payload["total_sites"], 50)
        self.assertEqual(payload["total_switches"], 2000)

        with tempfile.TemporaryDirectory() as tmpdir:
            clean_p = Path(tmpdir) / "clean.json"
            out_md = Path(tmpdir) / "lifecycle.md"
            clean_p.write_text(json.dumps(make_compliant_fleet_doc()), encoding="utf-8")
            ok = subprocess.run(
                [sys.executable, "-B", str(script), "--input", str(clean_p), "--format", "md", "--out", str(out_md)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(ok.returncode, 0)
            md_txt = out_md.read_text(encoding="utf-8")
            self.assertIn("Wave Prioritization & Rollback-Window Capacity", md_txt)
            self.assertIn("`COMPLIANT`", md_txt)

        err = subprocess.run(
            [sys.executable, "-B", str(script), "--input", str(LAB_DIR / "missing.csv")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(err.returncode, 1)


if __name__ == "__main__":
    unittest.main()
