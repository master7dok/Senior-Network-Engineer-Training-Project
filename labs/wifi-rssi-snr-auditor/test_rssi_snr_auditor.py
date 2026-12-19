#!/usr/bin/env python3
"""Unit tests for Wi-Fi RSSI/SNR & Asymmetric Link Margin Auditor."""
from __future__ import annotations

import json
import tempfile
import unittest
from pathlib import Path

from audit_rssi_snr import audit_rssi_snr, main


class TestRssiSnrAuditor(unittest.TestCase):
    def test_healthy_primary_secondary_symmetric_point(self) -> None:
        payload = {
            "measurements": [
                {
                    "point_id": "P1",
                    "zone": "Z1",
                    "band": "5GHz",
                    "ap_readings": [
                        {"ap_name": "AP-2", "dl_rssi_dbm": -67, "ul_rssi_dbm": -70, "noise_floor_dbm": -95},
                        {"ap_name": "AP-1", "dl_rssi_dbm": -60, "ul_rssi_dbm": -63, "noise_floor_dbm": -95},
                    ],
                }
            ]
        }
        report = audit_rssi_snr(payload)
        self.assertEqual(report["summary"]["pass_count"], 1)
        self.assertEqual(report["points"][0]["primary"]["ap_name"], "AP-1")
        self.assertEqual(report["points"][0]["secondary"]["ap_name"], "AP-2")
        self.assertEqual(report["zone_summary"]["Z1"]["all_pass_pct"], 100.0)

    def test_missing_secondary_and_low_snr(self) -> None:
        payload = {
            "measurements": [
                {
                    "point_id": "P-NOISE",
                    "zone": "FACTORY",
                    "ap_readings": [
                        {"ap_name": "AP-1", "dl_rssi_dbm": -65, "noise_floor_dbm": -88}  # SNR=23 < 25
                    ],
                }
            ]
        }
        report = audit_rssi_snr(payload)
        flags = set(report["points"][0]["flags"])
        self.assertIn("LOW_SNR", flags)
        self.assertIn("SECONDARY_COVERAGE_MISSING", flags)

    def test_primary_and_secondary_coverage_gaps(self) -> None:
        payload = {
            "measurements": [
                {
                    "point_id": "P-GAP",
                    "zone": "STAIR",
                    "ap_readings": [
                        {"ap_name": "AP-1", "dl_rssi_dbm": -72, "noise_floor_dbm": -98},
                        {"ap_name": "AP-2", "dl_rssi_dbm": -75, "noise_floor_dbm": -98},
                    ],
                }
            ]
        }
        report = audit_rssi_snr(payload)
        flags = set(report["points"][0]["flags"])
        self.assertIn("PRIMARY_COVERAGE_GAP", flags)
        self.assertIn("SECONDARY_COVERAGE_GAP", flags)
        self.assertNotIn("LOW_SNR", flags)  # SNR = 26

    def test_asymmetric_link_margin_and_uplink_starved(self) -> None:
        payload = {
            "measurements": [
                {
                    "point_id": "P-ASYM",
                    "zone": "OFFICE",
                    "ap_readings": [
                        {
                            "ap_name": "AP-1",
                            "dl_rssi_dbm": -62,
                            "ul_rssi_dbm": -74,
                            "noise_floor_dbm": -95,
                            "ap_tx_dbm": 23,
                            "client_tx_dbm": 11,
                        },
                        {"ap_name": "AP-2", "dl_rssi_dbm": -69, "noise_floor_dbm": -95},
                    ],
                }
            ]
        }
        report = audit_rssi_snr(payload)
        flags = set(report["points"][0]["flags"])
        self.assertIn("ASYMMETRIC_LINK_MARGIN", flags)
        self.assertIn("UPLINK_STARVED", flags)
        self.assertEqual(report["points"][0]["primary"]["link_asymmetry_db"], 12.0)
        self.assertEqual(report["points"][0]["primary"]["tx_power_delta_db"], 12.0)

    def test_exact_boundary_thresholds(self) -> None:
        payload = {
            "measurements": [
                {
                    "point_id": "P-BOUND",
                    "zone": "Z1",
                    "ap_readings": [
                        {"ap_name": "AP-1", "dl_rssi_dbm": -67, "ul_rssi_dbm": -72, "noise_floor_dbm": -92},
                        {"ap_name": "AP-2", "dl_rssi_dbm": -70, "noise_floor_dbm": -95},
                    ],
                }
            ]
        }
        # SNR = 25, primary = -67, secondary = -70, asym = 5 <= 6, ul = -72 >= -72
        report = audit_rssi_snr(payload)
        self.assertEqual(report["summary"]["fail_count"], 0)

    def test_malformed_inputs(self) -> None:
        with self.assertRaises(ValueError):
            audit_rssi_snr({"measurements": "bad"})
        with self.assertRaises(ValueError):
            audit_rssi_snr({"measurements": [{"point_id": "P1", "ap_readings": []}]})
        with self.assertRaises(ValueError):
            audit_rssi_snr({"measurements": [{"point_id": "P1", "ap_readings": [{"ap_name": "AP", "dl_rssi_dbm": 5}]}]})
        with self.assertRaises(ValueError):
            audit_rssi_snr({"measurements": [{"point_id": "P1", "ap_readings": [{"ap_name": "AP", "dl_rssi_dbm": float("nan")}]}]})
        with self.assertRaises(ValueError):
            audit_rssi_snr({"measurements": [{"point_id": "P1", "ap_readings": [{"ap_name": "AP", "dl_rssi_dbm": -60, "noise_floor_dbm": 2}]}]})

    def test_cli_exit_codes(self) -> None:
        sample = Path(__file__).parent / "sample_input.json"
        self.assertEqual(main(["--input", str(sample)]), 1)
        with tempfile.TemporaryDirectory() as tmp:
            clean = Path(tmp) / "clean.json"
            clean.write_text(
                json.dumps({
                    "measurements": [
                        {
                            "point_id": "OK",
                            "zone": "Z",
                            "ap_readings": [
                                {"ap_name": "A1", "dl_rssi_dbm": -60, "ul_rssi_dbm": -63},
                                {"ap_name": "A2", "dl_rssi_dbm": -67},
                            ],
                        }
                    ]
                }),
                encoding="utf-8",
            )
            self.assertEqual(main(["--input", str(clean)]), 0)
            self.assertEqual(main(["--input", str(Path(tmp) / "missing.json")]), 2)


if __name__ == "__main__":
    unittest.main()
