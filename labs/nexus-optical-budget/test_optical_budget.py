#!/usr/bin/env python3
"""Unit tests for Nexus Optical Link Budget Calculator."""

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

import calc_optical_budget as cob  # noqa: E402


def make_base_link(**overrides: object) -> dict:
    """Return a clean 10GBASE-LR link dict with optional overrides."""
    link: dict = {
        "link_id": "test-lr-link",
        "optic_type": "10GBASE-LR",
        "tx_min_dbm": -8.2,
        "tx_max_dbm": 0.5,
        "rx_sensitivity_dbm": -14.4,
        "rx_overload_dbm": 0.5,
        "distance_km": 2.0,
        "attenuation_db_per_km": 0.35,
        "connectors": 2,
        "splices": 2,
        "margin_db": 3.0,
    }
    link.update(overrides)
    return link


class TestNexusOpticalBudget(unittest.TestCase):
    """Tests covering negative dBm math, overload/attenuation/margin flags, bad ranges, and CLI."""

    def test_positive_negative_dbm_arithmetic_and_pass(self) -> None:
        # loss = 2.0*0.35 + 2*0.5 + 2*0.1 = 0.7 + 1.0 + 0.2 = 1.9 dB
        # worst_rx = -8.2 - 1.9 = -10.1 dBm; best_rx = 0.5 - 1.9 = -1.4 dBm
        # raw_margin = -10.1 - (-14.4) = 4.3 dB; net_margin = 4.3 - 3.0 = 1.3 dB
        report = cob.evaluate_optical_budget({"links": [make_base_link()]})
        self.assertEqual(report.status, "PASS")
        res = report.links[0]
        self.assertAlmostEqual(res.total_loss_db, 1.9, places=3)
        self.assertAlmostEqual(res.worst_case_rx_dbm, -10.1, places=3)
        self.assertAlmostEqual(res.best_case_rx_dbm, -1.4, places=3)
        self.assertAlmostEqual(res.raw_margin_db, 4.3, places=3)
        self.assertAlmostEqual(res.net_margin_db, 1.3, places=3)
        self.assertEqual(res.flags, [])
        self.assertEqual(cob.determine_exit_code(report, "critical"), 0)

    def test_negative_fail_overload_flags_and_attenuator_recommendation(self) -> None:
        # 10GBASE-ZR on 0.1 km patch: loss = 0.025 + 1.0 = 1.025 dB
        # best_rx = 4.0 - 1.025 = +2.975 dBm > -7.0 dBm overload -> FAIL_OVERLOAD
        link = make_base_link(
            link_id="zr-short",
            tx_min_dbm=0.0,
            tx_max_dbm=4.0,
            rx_sensitivity_dbm=-24.0,
            rx_overload_dbm=-7.0,
            distance_km=0.1,
            attenuation_db_per_km=0.25,
            connectors=2,
            splices=0,
        )
        report = cob.evaluate_optical_budget({"links": [link]})
        res = report.links[0]
        self.assertEqual(res.status, "FAIL_OVERLOAD")
        self.assertIn("FAIL_OVERLOAD", res.flags)
        self.assertGreaterEqual(res.recommended_attenuator_db or 0.0, 10.0)
        self.assertEqual(cob.determine_exit_code(report, "critical"), 2)

    def test_negative_fail_attenuation_and_warn_low_margin(self) -> None:
        # Attenuation fail: loss = 15*0.35 + 4*0.5 = 7.25 -> worst_rx = -8.2 - 7.25 = -15.45 < -14.4
        fail_link = make_base_link(link_id="too-long", distance_km=15.0, connectors=4, splices=0)
        # Low margin warn: loss = 10*0.35 + 2*0.5 = 4.5 -> worst_rx = -12.7; raw_margin = 1.7 < 3.0
        warn_link = make_base_link(link_id="tight-margin", distance_km=10.0, connectors=2, splices=0)

        report = cob.evaluate_optical_budget({"links": [fail_link, warn_link]})
        self.assertEqual(report.links[0].status, "FAIL_ATTENUATION")
        self.assertEqual(report.links[1].status, "WARN_LOW_MARGIN")
        self.assertEqual(report.fail_count, 1)
        self.assertEqual(report.warn_count, 1)

    def test_contradictory_simultaneous_overload_and_attenuation_fail(self) -> None:
        # Wide Tx swing (tx_min=-15, tx_max=+2) into narrow Rx window (sens=-14, over=-8)
        link = make_base_link(
            link_id="impossible-dynamic-range",
            tx_min_dbm=-15.0,
            tx_max_dbm=2.0,
            rx_sensitivity_dbm=-14.0,
            rx_overload_dbm=-8.0,
            distance_km=1.0,
            attenuation_db_per_km=0.5,
            connectors=2,
            splices=0,
        )
        # loss = 1.5 dB -> worst_rx = -16.5 (< -14.0) AND best_rx = +0.5 (> -8.0)
        report = cob.evaluate_optical_budget({"links": [link]})
        res = report.links[0]
        self.assertEqual(set(res.flags), {"FAIL_OVERLOAD", "FAIL_ATTENUATION"})
        self.assertEqual(res.severity, "CRITICAL")

    def test_reject_invalid_ranges_and_missing_fields(self) -> None:
        # tx_min > tx_max
        with self.assertRaises(cob.OpticalBudgetInputError):
            cob.evaluate_optical_budget({"links": [make_base_link(tx_min_dbm=1.0, tx_max_dbm=0.0)]})

        # rx_sensitivity == rx_overload (must be rejected: rxSens >= rxOverload)
        with self.assertRaises(cob.OpticalBudgetInputError):
            cob.evaluate_optical_budget(
                {"links": [make_base_link(rx_sensitivity_dbm=-5.0, rx_overload_dbm=-5.0)]}
            )

        # rx_sensitivity > rx_overload
        with self.assertRaises(cob.OpticalBudgetInputError):
            cob.evaluate_optical_budget(
                {"links": [make_base_link(rx_sensitivity_dbm=-2.0, rx_overload_dbm=-5.0)]}
            )

        # negative distance
        with self.assertRaises(cob.OpticalBudgetInputError):
            cob.evaluate_optical_budget({"links": [make_base_link(distance_km=-0.1)]})

        # missing required field
        incomplete = make_base_link()
        del incomplete["margin_db"]
        with self.assertRaises(cob.OpticalBudgetInputError):
            cob.evaluate_optical_budget({"links": [incomplete]})

    def test_boundary_exact_margin_and_exact_overload_pass(self) -> None:
        # tx_min = -8.2, tx_max = -2.0, rx_sens = -14.4, rx_over = -4.0, margin = 3.0
        # Let loss = 3.2 dB -> worst_rx = -11.4 (raw_margin = 3.0 == margin_db -> net_margin = 0.0 -> PASS)
        # best_rx = -5.2 (< -4.0). Also test exact overload: tx_max = -0.8 -> best_rx = -4.0 == rx_over -> PASS
        link = make_base_link(
            link_id="exact-boundary",
            tx_min_dbm=-8.2,
            tx_max_dbm=-0.8,
            rx_sensitivity_dbm=-14.4,
            rx_overload_dbm=-4.0,
            distance_km=6.4,
            attenuation_db_per_km=0.5,
            connectors=0,
            splices=0,
            margin_db=3.0,
        )
        report = cob.evaluate_optical_budget({"links": [link]})
        res = report.links[0]
        self.assertEqual(res.status, "PASS")
        self.assertEqual(res.flags, [])
        self.assertAlmostEqual(res.net_margin_db, 0.0, places=6)
        self.assertAlmostEqual(res.overload_headroom_db, 0.0, places=6)

    def test_cli_execution_against_sample_input_json(self) -> None:
        script = LAB_DIR / "calc_optical_budget.py"
        sample = LAB_DIR / "sample_input.json"
        proc = subprocess.run(
            [sys.executable, "-B", str(script), "--input", str(sample), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2, proc.stderr)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["links_evaluated"], 5)
        by_id = {lk["link_id"]: lk for lk in payload["links"]}
        self.assertEqual(by_id["spine01-leaf01-100g-lr4"]["status"], "PASS")
        self.assertEqual(by_id["dci-short-patch-zr-overload"]["status"], "FAIL_OVERLOAD")
        self.assertEqual(by_id["campus-bldg-c-25g-lr-low-margin"]["status"], "WARN_LOW_MARGIN")
        self.assertEqual(by_id["remote-pod-10g-lr-excess-loss"]["status"], "FAIL_ATTENUATION")
        self.assertEqual(by_id["dci-zr-with-12db-attenuator"]["status"], "PASS")


if __name__ == "__main__":
    unittest.main()
