#!/usr/bin/env python3
"""Unit tests for NX-OS Interface Counter, DOM & FEC Error Classifier."""

from __future__ import annotations

import json
from pathlib import Path
import subprocess
import sys
import unittest

sys.dont_write_bytecode = True

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import analyze_interface_errors as aie  # noqa: E402


def make_clean_iface(**overrides: object) -> dict:
    """Create a clean NX-OS interface snapshot entry with optional overrides."""
    entry: dict = {
        "device": "n9k-leaf-01",
        "interface": "Ethernet1/1",
        "media_type": "optical",
        "admin_state": "up",
        "oper_state": "up",
        "crc_fcs": 0,
        "input_errors": 0,
        "output_discards": 0,
        "pause_frames": 0,
        "uncorrected_fec": 0,
        "rx_power_dbm": -2.8,
    }
    entry.update(overrides)
    return entry


class TestNexusInterfaceErrors(unittest.TestCase):
    """Tests covering positive, negative, contradictory, missing-data, boundary, and CLI checks."""

    def test_positive_clean_baseline_returns_ok(self) -> None:
        report = aie.analyze_interface_errors({"interfaces": [make_clean_iface()]})
        self.assertEqual(report.status, "OK")
        self.assertEqual(report.interfaces[0].classification, "CLEAN_BASELINE")
        self.assertEqual(report.interfaces[0].signals, [])
        self.assertEqual(aie.determine_exit_code(report, "critical"), 0)

    def test_negative_l1_optical_cabling_fault_detection(self) -> None:
        iface = make_clean_iface(
            crc_fcs=35,
            input_errors=40,
            uncorrected_fec=12,
            rx_power_dbm=-16.5,
        )
        report = aie.analyze_interface_errors({"interfaces": [iface]})
        res = report.interfaces[0]
        self.assertEqual(res.classification, "L1_OPTICAL_CABLING_FAULT")
        self.assertEqual(res.severity, "CRITICAL")
        codes = {s.code for s in res.signals}
        self.assertTrue(
            {"CRC_FCS_ERRORS", "UNCORRECTED_FEC_CODEWORDS", "DOM_RX_POWER_CRITICAL_LOW"}.issubset(codes)
        )
        self.assertEqual(aie.determine_exit_code(report, "critical"), 2)

    def test_negative_microburst_congestion_without_l1_fault(self) -> None:
        iface = make_clean_iface(output_discards=250, pause_frames=40)
        report = aie.analyze_interface_errors({"interfaces": [iface]})
        res = report.interfaces[0]
        self.assertEqual(res.classification, "MICROBURST_CONGESTION")
        self.assertEqual(res.severity, "CRITICAL")
        codes = {s.code for s in res.signals}
        self.assertEqual(codes, {"EGRESS_OUTPUT_DISCARDS", "PAUSE_FLOW_CONTROL_FRAMES"})

    def test_contradictory_compound_fault_and_counter_integrity_anomalies(self) -> None:
        # Both L1 (crc_fcs=10) + congestion (output_discards=50) AND crc_fcs > input_errors + down state
        iface = make_clean_iface(
            oper_state="down",
            crc_fcs=10,
            input_errors=3,
            output_discards=50,
            pause_frames=5,
        )
        report = aie.analyze_interface_errors({"interfaces": [iface]})
        res = report.interfaces[0]
        self.assertEqual(res.classification, "COMPOUND_L1_AND_CONGESTION")
        codes = {s.code for s in res.signals}
        self.assertIn("CRC_EXCEEDS_INPUT_ERRORS", codes)
        self.assertIn("DOWN_PORT_NONZERO_COUNTERS", codes)

    def test_missing_data_and_invalid_counter_rejection(self) -> None:
        missing_key = make_clean_iface()
        del missing_key["uncorrected_fec"]
        with self.assertRaises(aie.InterfaceErrorInputError):
            aie.analyze_interface_errors({"interfaces": [missing_key]})

        with self.assertRaises(aie.InterfaceErrorInputError):
            aie.analyze_interface_errors({"interfaces": [make_clean_iface(crc_fcs=-1)]})

        with self.assertRaises(aie.InterfaceErrorInputError):
            aie.analyze_interface_errors({"interfaces": [make_clean_iface(rx_power_dbm=float("nan"))]})

    def test_boundary_thresholds_exact_rx_and_discard_values(self) -> None:
        # Exact rx_low_crit_dbm = -14.0 is NOT critical low (< -14.0), falls into WARN (< -11.5)
        # Exact rx_low_warn_dbm = -11.5 and output_discards = 99 (< 100 crit) -> WARN
        rx_exact_warn_boundary = make_clean_iface(interface="Ethernet1/2", rx_power_dbm=-11.5)
        report_clean = aie.analyze_interface_errors({"interfaces": [rx_exact_warn_boundary]})
        self.assertEqual(report_clean.interfaces[0].classification, "CLEAN_BASELINE")
        self.assertEqual(report_clean.status, "OK")

        # Exact output_discards = 100 triggers CRITICAL (>= 100), 99 stays WARN
        discards_99 = make_clean_iface(interface="Ethernet1/3", output_discards=99)
        discards_100 = make_clean_iface(interface="Ethernet1/4", output_discards=100)
        rep = aie.analyze_interface_errors({"interfaces": [discards_99, discards_100]})
        self.assertEqual(rep.interfaces[0].severity, "WARN")
        self.assertEqual(rep.interfaces[1].severity, "CRITICAL")

    def test_cli_execution_against_sample_input_json(self) -> None:
        script = LAB_DIR / "analyze_interface_errors.py"
        sample = LAB_DIR / "sample_input.json"
        proc = subprocess.run(
            [sys.executable, "-B", str(script), "--input", str(sample), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2, proc.stderr)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["interfaces_evaluated"], 5)
        by_key = {f"{i['device']}:{i['interface']}": i for i in payload["interfaces"]}
        self.assertEqual(by_key["n9k-leaf-01:Ethernet1/49"]["classification"], "CLEAN_BASELINE")
        self.assertEqual(by_key["n9k-leaf-01:Ethernet1/50"]["classification"], "L1_OPTICAL_CABLING_FAULT")
        self.assertEqual(by_key["n9k-leaf-02:Ethernet1/12"]["classification"], "MICROBURST_CONGESTION")
        self.assertEqual(by_key["n9k-leaf-02:Ethernet1/18"]["classification"], "MICROBURST_CONGESTION")
        self.assertEqual(by_key["n9k-spine-01:Ethernet1/3"]["classification"], "COMPOUND_L1_AND_CONGESTION")


if __name__ == "__main__":
    unittest.main()
