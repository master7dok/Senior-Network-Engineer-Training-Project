#!/usr/bin/env python3
"""Unit tests for EU/ETSI Wi-Fi RF Profile Compliance Auditor."""
from __future__ import annotations

import json
import tempfile
import unittest
from pathlib import Path

from check_rf_profile import check_rf_profiles, main


class TestRfProfileCompliance(unittest.TestCase):
    def test_compliant_multiband_etsi_profiles(self) -> None:
        payload = {
            "profiles": [
                {"profile_name": "P24", "band": "2.4GHz", "channel_width_mhz": 20, "max_tx_eirp_dbm": 20, "min_mandatory_rate_mbps": 12, "channels": [1, 6, 11]},
                {"profile_name": "P5", "band": "5GHz", "channel_width_mhz": 40, "max_tx_eirp_dbm": 23, "min_mandatory_rate_mbps": 12, "channels": [36, 40, 52, 56], "dfs_enabled": True, "tpc_enabled": True, "deployment": "indoor"},
                {"profile_name": "P6", "band": "6GHz", "channel_width_mhz": 80, "max_tx_eirp_dbm": 23, "min_mandatory_rate_mbps": 12, "channels": [5, 21, 37], "device_class_6ghz": "LPI", "deployment": "indoor"},
            ]
        }
        report = check_rf_profiles(payload)
        self.assertEqual(report["summary"]["non_compliant_count"], 0)
        self.assertEqual(report["summary"]["regulatory_violation_count"], 0)

    def test_24ghz_violations(self) -> None:
        payload = {
            "profiles": [
                {"profile_name": "BAD24", "band": "2.4GHz", "channel_width_mhz": 40, "max_tx_eirp_dbm": 21, "min_mandatory_rate_mbps": 1, "channels": [2, 6, 11]}
            ]
        }
        report = check_rf_profiles(payload)
        rules = {f["rule_id"] for f in report["profiles"][0]["findings"]}
        self.assertEqual(rules, {"ETSI-24-EIRP", "ENT-24-WIDTH", "ENT-24-CHAN", "ENT-24-MINRATE"})

    def test_5ghz_dfs_tpc_and_srd_limits(self) -> None:
        payload = {
            "profiles": [
                {
                    "profile_name": "BAD5",
                    "band": "5GHz",
                    "channel_width_mhz": 80,
                    "max_tx_eirp_dbm": 28,
                    "min_mandatory_rate_mbps": 12,
                    "channels": [100, 120, 149],
                    "dfs_enabled": False,
                    "tpc_enabled": False,
                    "deployment": "indoor",
                }
            ]
        }
        report = check_rf_profiles(payload)
        rules = {f["rule_id"] for f in report["profiles"][0]["findings"]}
        self.assertIn("ETSI-5-DFS", rules)
        self.assertIn("ETSI-5-UNII2E-EIRP", rules)  # > 27 without TPC
        self.assertIn("ETSI-5-SRD-EIRP", rules)     # > 14 on 149
        self.assertIn("ENT-5-WIDTH", rules)         # > 40 policy cap
        self.assertIn("ETSI-5-WEATHER-CAC", rules)  # ch 120 advisory

    def test_tpc_boundary_stepdown(self) -> None:
        payload = {
            "profiles": [
                {"profile_name": "UNII2-OK", "band": "5GHz", "channel_width_mhz": 20, "max_tx_eirp_dbm": 20, "min_mandatory_rate_mbps": 12, "channels": [52], "dfs_enabled": True, "tpc_enabled": False},
                {"profile_name": "UNII2-OVER", "band": "5GHz", "channel_width_mhz": 20, "max_tx_eirp_dbm": 20.1, "min_mandatory_rate_mbps": 12, "channels": [52], "dfs_enabled": True, "tpc_enabled": False},
            ]
        }
        report = check_rf_profiles(payload)
        self.assertEqual(report["profiles"][0]["status"], "COMPLIANT")
        self.assertEqual(report["profiles"][1]["status"], "NON_COMPLIANT")

    def test_6ghz_lpi_outdoor_psd_and_psc(self) -> None:
        payload = {
            "profiles": [
                {
                    "profile_name": "BAD6",
                    "band": "6GHz",
                    "channel_width_mhz": 20,
                    "max_tx_eirp_dbm": 23.1,
                    "min_mandatory_rate_mbps": 6,
                    "channels": [1, 5, 97],
                    "device_class_6ghz": "LPI",
                    "deployment": "outdoor",
                }
            ]
        }
        report = check_rf_profiles(payload)
        rules = {f["rule_id"] for f in report["profiles"][0]["findings"]}
        self.assertIn("ETSI-6-OUTDOOR", rules)
        self.assertIn("ETSI-6-LPI-EIRP", rules)
        self.assertIn("ETSI-6-CHAN", rules)  # ch 97 out of lower band
        self.assertIn("ENT-6-PSC", rules)    # non-PSC advisory
        self.assertIn("ENT-6-MINRATE", rules)

    def test_malformed_inputs(self) -> None:
        with self.assertRaises(ValueError):
            check_rf_profiles({"profiles": "bad"})
        with self.assertRaises(ValueError):
            check_rf_profiles({"profiles": [{"profile_name": "X", "band": "9GHz", "channel_width_mhz": 20, "max_tx_eirp_dbm": 10, "min_mandatory_rate_mbps": 12, "channels": [1]}]})
        with self.assertRaises(ValueError):
            check_rf_profiles({"profiles": [{"profile_name": "X", "band": "2.4GHz", "channel_width_mhz": 20, "max_tx_eirp_dbm": 10, "min_mandatory_rate_mbps": 12, "channels": []}]})
        with self.assertRaises(ValueError):
            check_rf_profiles({"profiles": [{"profile_name": "X", "band": "2.4GHz", "channel_width_mhz": 25, "max_tx_eirp_dbm": 10, "min_mandatory_rate_mbps": 12, "channels": [1]}]})

    def test_cli_exit_codes(self) -> None:
        sample = Path(__file__).parent / "sample_input.json"
        self.assertEqual(main(["--input", str(sample)]), 1)
        with tempfile.TemporaryDirectory() as tmp:
            clean = Path(tmp) / "clean.json"
            clean.write_text(json.dumps({"profiles": [{"profile_name": "OK", "band": "2.4GHz", "channel_width_mhz": 20, "max_tx_eirp_dbm": 14, "min_mandatory_rate_mbps": 12, "channels": [1, 6, 11]}]}), encoding="utf-8")
            self.assertEqual(main(["--input", str(clean)]), 0)
            self.assertEqual(main(["--input", str(Path(tmp) / "missing.json")]), 2)


if __name__ == "__main__":
    unittest.main()
