#!/usr/bin/env python3
"""Unit tests for NAC Endpoint Profiler vs CMDB Reconciliation Auditor."""

from __future__ import annotations

import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import reconcile_nac_endpoints as rne  # noqa: E402


def make_clean_recon() -> dict:
    """Create a clean NAC + CMDB + approved OT PLC fixture."""
    return {
        "metadata": {"site": "test-recon", "collected_utc": "2026-12-18T20:20:00Z"},
        "oui_vendor_map": {
            "005056": {"vendor": "VMware", "allowed_classes": ["Corp-Workstation"], "allowed_os_tokens": ["windows"]},
            "0000BC": {"vendor": "Rockwell", "allowed_classes": ["OT-PLC"], "allowed_os_tokens": ["rockwell", "plc"]},
        },
        "nac_endpoints": [
            {
                "mac_address": "0050.5610.0001",
                "ip_address": "10.10.1.10",
                "site": "hq",
                "switch_port": "sw1:Gi1/0/1",
                "ise_profile": "Microsoft-Workstation",
                "profile_certainty": 90,
                "auth_method": "EAP-TLS",
                "user_agent_or_os_hint": "Windows 11",
            },
            {
                "mac_address": "00:00:BC:01:02:03",
                "ip_address": "10.90.1.10",
                "site": "plant",
                "switch_port": "ie1:Gi1/1",
                "ise_profile": "Rockwell-PLC",
                "profile_certainty": 85,
                "auth_method": "MAB",
                "user_agent_or_os_hint": "Rockwell PLC",
            },
        ],
        "cmdb_assets": [
            {
                "asset_tag": "PC-01",
                "hostname": "pc-01.corp.example",
                "mac_address": "00:50:56:10:00:01",
                "asset_class": "Corp-Workstation",
                "expected_os": "Windows 11",
                "ot_exception_approved": False,
            },
            {
                "asset_tag": "PLC-01",
                "hostname": "plc-01",
                "mac_address": "00:00:BC:01:02:03",
                "asset_class": "OT-PLC",
                "expected_os": "Rockwell PLC",
                "ot_exception_approved": True,
            },
        ],
    }


class TestNacEndpointRecon(unittest.TestCase):
    """Verify LAA detection, profile drift, OUI spoofing, and OT PLC exception logic."""

    def test_clean_with_approved_ot_exception_exits_zero(self) -> None:
        report = rne.reconcile_nac_endpoints(make_clean_recon())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.ot_exceptions_validated, 1)
        self.assertEqual(report.findings, [])

    def test_laa_bit_detection_and_mac_normalization(self) -> None:
        self.assertTrue(rne.is_laa_mac("02:50:56:00:00:01"))
        self.assertTrue(rne.is_laa_mac("DA:A1:19:00:00:01"))
        self.assertFalse(rne.is_laa_mac("00:50:56:00:00:01"))
        self.assertEqual(rne.normalize_mac("0050.56aa.bbcc", "mac"), "00:50:56:AA:BB:CC")

    def test_oui_spoofing_and_unapproved_ot_plc_exit_two(self) -> None:
        doc = make_clean_recon()
        doc["nac_endpoints"][0]["user_agent_or_os_hint"] = "Apple iOS"
        doc["cmdb_assets"][1]["ot_exception_approved"] = False
        report = rne.reconcile_nac_endpoints(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("OUI_TO_OS_SPOOFING_MISMATCH", cats)
        self.assertIn("UNAPPROVED_OT_PLC_MAB_BYPASS", cats)

    def test_laa_on_mab_and_rogue_unmanaged_host_exit_two(self) -> None:
        doc = make_clean_recon()
        doc["nac_endpoints"].append({
            "mac_address": "02:AA:BB:CC:DD:EE",
            "ip_address": "10.10.1.99",
            "site": "hq",
            "switch_port": "sw1:Gi1/0/48",
            "ise_profile": "Unknown",
            "profile_certainty": 5,
            "auth_method": "MAB",
            "user_agent_or_os_hint": "",
        })
        report = rne.reconcile_nac_endpoints(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue({"LAA_MAC_ON_STATIC_OR_MAB_ENDPOINT", "ROGUE_MAB_UNMANAGED_HOST", "UNPROFILED_MAB_ENDPOINT"}.issubset(cats))

    def test_warn_only_laa_eap_tls_and_unknown_drift_exit_one(self) -> None:
        doc = make_clean_recon()
        doc["nac_endpoints"][0]["mac_address"] = "02:50:56:10:00:01"
        doc["cmdb_assets"][0]["mac_address"] = "02:50:56:10:00:01"
        doc["nac_endpoints"][0]["ise_profile"] = "Unknown"
        doc["nac_endpoints"][0]["profile_certainty"] = 15
        report = rne.reconcile_nac_endpoints(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        self.assertEqual({f.category for f in report.findings}, {"LAA_RANDOMIZED_MAC_DETECTED", "UNKNOWN_PROFILE_DRIFT"})

    def test_bundled_fixture_statuses(self) -> None:
        doc = rne.load_input(LAB_DIR / "sample_input.json")
        report = rne.reconcile_nac_endpoints(doc)
        self.assertEqual(report.exit_code, 2)
        by_mac = {e.mac_address: e for e in report.endpoint_summaries}
        self.assertEqual(by_mac["00:50:56:10:00:01"].status, "HEALTHY")
        self.assertEqual(by_mac["00:00:BC:44:55:01"].status, "HEALTHY")
        self.assertEqual(by_mac["02:50:56:20:00:02"].status, "WARN")
        self.assertEqual(by_mac["B8:27:EB:99:88:01"].status, "CRITICAL")
        self.assertEqual(by_mac["00:00:BC:44:55:99"].status, "CRITICAL")

    def test_cli_outputs_and_invalid_mac(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tp = Path(tmp)
            clean_p = tp / "clean.json"
            clean_p.write_text(json.dumps(make_clean_recon()), encoding="utf-8")
            j_out = tp / "recon.json"
            m_out = tp / "recon.md"
            res = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "reconcile_nac_endpoints.py"), "--input", str(clean_p), "--json-out", str(j_out), "--md-out", str(m_out)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res.returncode, 0)
            self.assertEqual(json.loads(j_out.read_text(encoding="utf-8"))["status"], "HEALTHY")
            self.assertIn("NAC Endpoint Profiler vs CMDB Reconciliation", m_out.read_text(encoding="utf-8"))

            bad = make_clean_recon()
            bad["nac_endpoints"][0]["mac_address"] = "NOT-A-MAC"
            bad_p = tp / "bad.json"
            bad_p.write_text(json.dumps(bad), encoding="utf-8")
            res_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "reconcile_nac_endpoints.py"), "--input", str(bad_p)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_bad.returncode, 2)


if __name__ == "__main__":
    unittest.main()
