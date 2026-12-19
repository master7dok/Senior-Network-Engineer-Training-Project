#!/usr/bin/env python3
"""Unit tests for Wi-Fi AP Inventory Reconciler."""
from __future__ import annotations

import json
import tempfile
import unittest
from pathlib import Path

from reconcile_ap_inventory import main, normalize_mac, reconcile_ap_inventory


class TestApInventoryReconciler(unittest.TestCase):
    def test_clean_exact_match_and_mac_normalization(self) -> None:
        self.assertEqual(normalize_mac("0253.0001.00AA"), "02:53:00:01:00:aa")
        self.assertEqual(normalize_mac("02-53-00-01-00-AA"), "02:53:00:01:00:aa")
        self.assertIsNone(normalize_mac("02:53:00:01:00:ZZ"))

        payload = {
            "expected_aps": [
                {"ap_name": "AP-01", "serial": "labsn001", "base_mac": "02-53-00-00-00-01", "model": "C9136I-E", "site": "HQ"}
            ],
            "observed_aps": [
                {"ap_name": "AP-01", "serial": "LABSN001", "base_mac": "0253.0000.0001", "model": "C9136I-E", "site": "HQ"}
            ],
        }
        report = reconcile_ap_inventory(payload)
        self.assertEqual(report["summary"]["exact_match_count"], 1)
        self.assertEqual(report["summary"]["anomaly_count"], 0)
        self.assertEqual(report["summary"]["reconciliation_rate_pct"], 100.0)
        self.assertFalse(report["policy"]["auto_delete_enabled"])
        self.assertEqual(report["policy"]["deleted_count"], 0)

    def test_serial_mac_mismatch_and_attribute_drift(self) -> None:
        payload = {
            "expected_aps": [
                {"ap_name": "AP-01", "serial": "SN1", "base_mac": "02:53:00:00:00:01", "model": "C9136I-E", "site": "S1"},
                {"ap_name": "AP-02", "serial": "SN2", "base_mac": "02:53:00:00:00:02", "model": "C9120AXI-E", "site": "S1"},
                {"ap_name": "AP-03", "serial": "SN3", "base_mac": "02:53:00:00:00:03", "model": "C9120AXI-E", "site": "S1"},
            ],
            "observed_aps": [
                {"ap_name": "AP-01-RENAMED", "serial": "SN1", "base_mac": "02:53:00:00:00:01", "model": "C9136I-E", "site": "S1"},
                {"ap_name": "AP-02", "serial": "SN2", "base_mac": "02:53:00:00:00:99", "model": "C9120AXI-E", "site": "S1"},
                {"ap_name": "AP-03", "serial": "SN3-SWAP", "base_mac": "02:53:00:00:00:03", "model": "C9120AXI-E", "site": "S1"},
            ],
        }
        report = reconcile_ap_inventory(payload)
        types = {a["type"] for a in report["anomalies"]}
        self.assertIn("ATTRIBUTE_DRIFT", types)
        self.assertIn("SERIAL_MATCH_MAC_MISMATCH", types)
        self.assertIn("MAC_MATCH_SERIAL_MISMATCH", types)
        self.assertEqual(report["summary"]["attribute_drift_count"], 1)

    def test_duplicate_serial_and_mac_detection(self) -> None:
        payload = {
            "expected_aps": [
                {"ap_name": "EXP-1", "serial": "DUP-SN", "base_mac": "02:53:00:00:00:10"},
                {"ap_name": "EXP-2", "serial": "DUP-SN", "base_mac": "02:53:00:00:00:11"},
            ],
            "observed_aps": [
                {"ap_name": "OBS-1", "serial": "SN-A", "base_mac": "02:53:00:00:00:20"},
                {"ap_name": "OBS-2", "serial": "SN-B", "base_mac": "02:53:00:00:00:20"},
            ],
        }
        report = reconcile_ap_inventory(payload)
        types = {a["type"] for a in report["anomalies"]}
        self.assertIn("DUPLICATE_SERIAL_IN_EXPECTED", types)
        self.assertIn("DUPLICATE_MAC_IN_OBSERVED", types)
        self.assertEqual(report["summary"]["exact_match_count"], 0)
        self.assertEqual(report["policy"]["deleted_count"], 0)

    def test_missing_and_unregistered_never_auto_deleted(self) -> None:
        payload = {
            "expected_aps": [{"ap_name": "AP-OFFLINE", "serial": "SN-OFF", "base_mac": "02:53:00:00:00:50"}],
            "observed_aps": [{"ap_name": "AP-ROGUE", "serial": "SN-NEW", "base_mac": "02:53:00:00:00:51"}],
        }
        report = reconcile_ap_inventory(payload)
        self.assertEqual(report["summary"]["missing_from_observed_count"], 1)
        self.assertEqual(report["summary"]["unregistered_observed_count"], 1)
        self.assertEqual(report["missing_from_observed"][0]["action"], "REVIEW_ONLY_NO_AUTO_DELETE")
        self.assertFalse(report["policy"]["auto_delete_enabled"])
        self.assertEqual(report["policy"]["deleted_count"], 0)

    def test_malformed_records_and_invalid_payload(self) -> None:
        with self.assertRaises(ValueError):
            reconcile_ap_inventory([])  # type: ignore[arg-type]
        with self.assertRaises(ValueError):
            reconcile_ap_inventory({"expected_aps": []})
        with self.assertRaises(ValueError):
            reconcile_ap_inventory({"expected_aps": "bad", "observed_aps": []})

        report = reconcile_ap_inventory({
            "expected_aps": ["not-a-dict", {"ap_name": "EMPTY-AP", "base_mac": "bad-mac"}],
            "observed_aps": [{"ap_name": "NO-IDS", "serial": "   ", "base_mac": None}],
        })
        types = {a["type"] for a in report["anomalies"]}
        self.assertIn("INVALID_RECORD", types)
        self.assertIn("INVALID_MAC", types)

    def test_boundary_empty_lists(self) -> None:
        report = reconcile_ap_inventory({"expected_aps": [], "observed_aps": []})
        self.assertEqual(report["summary"]["anomaly_count"], 0)
        self.assertEqual(report["summary"]["reconciliation_rate_pct"], 100.0)

    def test_cli_exit_codes_and_sample_input(self) -> None:
        sample = Path(__file__).parent / "sample_input.json"
        self.assertEqual(main(["--input", str(sample)]), 1)

        with tempfile.TemporaryDirectory() as tmp:
            clean_path = Path(tmp) / "clean.json"
            clean_path.write_text(json.dumps({"expected_aps": [], "observed_aps": []}), encoding="utf-8")
            self.assertEqual(main(["--input", str(clean_path)]), 0)
            self.assertEqual(main(["--input", str(Path(tmp) / "missing.json")]), 2)


if __name__ == "__main__":
    unittest.main()
