#!/usr/bin/env python3
"""Unit tests for multi-vendor switch inventory compliance auditor."""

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

import audit_inventory as ai  # noqa: E402


def make_clean_baseline() -> dict:
    """Build a compliant synthetic Cisco IOS-XE + Aruba AOS-CX baseline fixture."""
    return {
        "policy": {
            "approved_vlans": [10, 20, 99, 999],
            "forbidden_native_vlans": [1],
            "required_native_vlan": 999,
            "eos_firmware": {
                "IOS-XE": {
                    "16.12.4": {
                        "eos_date": "2023-10-31",
                        "eol_date": "2026-10-31",
                        "recommended": "17.12.4",
                        "severity": "CRITICAL",
                        "advisory": "EOS/EOL IOS-XE release.",
                    }
                },
                "AOS-CX": {
                    "10.06.0110": {
                        "eos_date": "2023-12-31",
                        "eol_date": "2025-12-31",
                        "recommended": "10.13.1040",
                        "severity": "CRITICAL",
                        "advisory": "EOS/EOL AOS-CX release.",
                    }
                },
            },
        },
        "switches": [
            {
                "hostname": "sw-core-01",
                "site": "lab-site",
                "vendor": "cisco_iosxe",
                "model": "C9500-48Y4C",
                "os": "IOS-XE",
                "firmware": "17.12.4",
                "serial": "LAB-01",
                "mgmt_ip": "192.0.2.1",
                "configured_vlans": [10, 20, 99, 999],
                "trunks": [
                    {
                        "interface": "TenGigabitEthernet1/0/1",
                        "peer_hint": "sw-acc-01",
                        "native_vlan": 999,
                        "allowed_vlans": [10, 20, 99],
                    }
                ],
                "neighbors": [
                    {
                        "protocol": "LLDP",
                        "local_port": "TenGigabitEthernet1/0/1",
                        "remote_device": "sw-acc-01",
                        "remote_port": "1/1/49",
                        "remote_native_vlan": 999,
                    }
                ],
            },
            {
                "hostname": "sw-acc-01",
                "site": "lab-site",
                "vendor": "aruba_aoscx",
                "model": "JL661A-6300M-48G",
                "os": "AOS-CX",
                "firmware": "10.13.1040",
                "serial": "LAB-02",
                "mgmt_ip": "192.0.2.2",
                "configured_vlans": [10, 20, 99, 999],
                "trunks": [
                    {
                        "interface": "1/1/49",
                        "peer_hint": "sw-core-01",
                        "native_vlan": 999,
                        "allowed_vlans": [10, 20, 99],
                    }
                ],
                "neighbors": [
                    {
                        "protocol": "LLDP",
                        "local_port": "1/1/49",
                        "remote_device": "sw-core-01",
                        "remote_port": "TenGigabitEthernet1/0/1",
                        "remote_native_vlan": 999,
                    }
                ],
            },
        ],
    }


class TestInventoryCompliance(unittest.TestCase):
    """Verify clean baseline pass and exact anomaly detection across all 4 drift modes."""

    def test_clean_baseline_passes_with_zero_findings(self) -> None:
        baseline = make_clean_baseline()
        report = ai.audit_inventory(baseline)
        self.assertEqual(report.status, "PASS")
        self.assertEqual(report.switches_audited, 2)
        self.assertEqual(report.total_findings, 0)
        self.assertEqual(report.findings, [])

    def test_native_vlan_mismatch_detection(self) -> None:
        data = copy.deepcopy(make_clean_baseline())
        data["switches"][1]["trunks"][0]["native_vlan"] = 1
        data["switches"][0]["neighbors"][0]["remote_native_vlan"] = 1

        report = ai.audit_inventory(data)
        self.assertEqual(report.status, "FAIL")
        native_findings = [f for f in report.findings if f.category == "NATIVE_VLAN_MISMATCH"]
        self.assertGreaterEqual(len(native_findings), 2)
        self.assertTrue(any(f.severity == "CRITICAL" and f.device == "sw-core-01" for f in native_findings))
        self.assertTrue(any(f.device == "sw-acc-01" and "violating baseline policy" in f.message for f in native_findings))

    def test_unauthorized_vlan_drift_detection(self) -> None:
        data = copy.deepcopy(make_clean_baseline())
        data["switches"][0]["configured_vlans"].append(666)
        data["switches"][0]["trunks"][0]["allowed_vlans"].append(666)

        report = ai.audit_inventory(data)
        vlan_findings = [f for f in report.findings if f.category == "UNAUTHORIZED_VLAN_DRIFT"]
        self.assertEqual(len(vlan_findings), 2)
        self.assertTrue(all("666" in f.message for f in vlan_findings))

    def test_eos_eol_firmware_detection(self) -> None:
        data = copy.deepcopy(make_clean_baseline())
        data["switches"][0]["firmware"] = "16.12.4"
        data["switches"][1]["firmware"] = "10.06.0110"

        report = ai.audit_inventory(data)
        fw_findings = [f for f in report.findings if f.category == "EOS_EOL_FIRMWARE"]
        self.assertEqual(len(fw_findings), 2)
        self.assertEqual({f.device for f in fw_findings}, {"sw-core-01", "sw-acc-01"})

    def test_asymmetric_neighbor_and_port_mismatch_detection(self) -> None:
        data_missing = copy.deepcopy(make_clean_baseline())
        data_missing["switches"][1]["neighbors"] = []

        report_missing = ai.audit_inventory(data_missing)
        asym_missing = [f for f in report_missing.findings if f.category == "ASYMMETRIC_NEIGHBOR"]
        self.assertEqual(len(asym_missing), 1)
        self.assertEqual(asym_missing[0].device, "sw-core-01")
        self.assertIn("no reciprocal neighbor record", asym_missing[0].message)

        data_port_mismatch = copy.deepcopy(make_clean_baseline())
        data_port_mismatch["switches"][1]["neighbors"][0]["remote_port"] = "TenGigabitEthernet1/0/9"

        report_mismatch = ai.audit_inventory(data_port_mismatch)
        asym_mismatch = [f for f in report_mismatch.findings if f.category == "ASYMMETRIC_NEIGHBOR"]
        self.assertEqual(len(asym_mismatch), 2)
        self.assertTrue(any("port mapping discrepancy" in f.message for f in asym_mismatch))

    def test_bundled_sample_switches_fixture(self) -> None:
        sample_path = LAB_DIR / "sample_switches.json"
        data = ai.load_inventory(sample_path)
        report = ai.audit_inventory(data)
        self.assertEqual(report.status, "FAIL")
        self.assertEqual(report.switches_audited, 6)
        self.assertEqual(
            set(report.counts_by_category.keys()),
            {
                "ASYMMETRIC_NEIGHBOR",
                "EOS_EOL_FIRMWARE",
                "NATIVE_VLAN_MISMATCH",
                "UNAUTHORIZED_VLAN_DRIFT",
            },
        )
        # Verify JSON and Markdown outputs render cleanly
        parsed_json = json.loads(ai.render_json(report))
        self.assertEqual(parsed_json["total_findings"], report.total_findings)
        md = ai.render_markdown(report)
        self.assertIn("# Multi-Vendor Switch Inventory Compliance Report", md)
        self.assertIn("pl-krk-acc-01", md)

    def test_cli_exit_codes_and_clean_vs_drifted(self) -> None:
        script = LAB_DIR / "audit_inventory.py"
        sample_path = LAB_DIR / "sample_switches.json"

        res_default = subprocess.run(
            [sys.executable, str(script), str(sample_path), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_default.returncode, 0)
        self.assertEqual(json.loads(res_default.stdout)["status"], "FAIL")

        res_strict = subprocess.run(
            [sys.executable, str(script), str(sample_path), "--fail-on-findings"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_strict.returncode, 2)

        with tempfile.TemporaryDirectory() as tmpdir:
            clean_file = Path(tmpdir) / "clean.json"
            clean_file.write_text(json.dumps(make_clean_baseline()), encoding="utf-8")
            res_clean = subprocess.run(
                [sys.executable, str(script), str(clean_file), "--fail-on-findings", "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_clean.returncode, 0)
            self.assertEqual(json.loads(res_clean.stdout)["status"], "PASS")


if __name__ == "__main__":
    unittest.main(verbosity=2)
