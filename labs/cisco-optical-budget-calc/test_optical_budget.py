#!/usr/bin/env python3
"""Unit tests for multi-hop optical link budget calculator and DOM diagnostics."""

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

import calc_optical_budget as cob  # noqa: E402


def make_clean_lr_doc() -> dict:
    """Create a clean 10GBASE-LR optical link specification."""
    return {
        "project_id": "clean-optical-test",
        "links": [
            {
                "link_id": "clean-lr-01",
                "a_end": {
                    "device": "core-01",
                    "transceiver": "10GBASE-LR",
                    "dom": {"tx_dbm": -2.0, "rx_dbm": -4.6},
                },
                "b_end": {
                    "device": "dist-01",
                    "transceiver": "10GBASE-LR",
                    "dom": {"tx_dbm": -2.1, "rx_dbm": -4.5},
                },
                "spans": [
                    {
                        "name": "campus-smf",
                        "fiber_type": "SMF_1310",
                        "distance_km": 4.0,
                        "connector_pairs": 2,
                        "fusion_splices": 2,
                    }
                ],
            }
        ],
    }


class TestOpticalBudgetCalc(unittest.TestCase):
    """Validate optical loss math, RX overload, margin deficit, DOM asymmetry, and CLI."""

    def test_clean_multi_span_math_passes(self) -> None:
        doc = make_clean_lr_doc()
        # 4.0 * 0.35 (1.40) + 2 * 0.5 (1.00) + 2 * 0.1 (0.20) = 2.60 dB passive loss
        report = cob.evaluate_optical_links(doc)
        self.assertEqual(report.status, "PASS")
        link = report.links[0]
        self.assertAlmostEqual(link.total_passive_loss_db, 2.6, places=3)
        self.assertAlmostEqual(link.worst_case_rx_a_to_b_dbm, -10.8, places=2)
        self.assertAlmostEqual(link.net_margin_a_to_b_db, 0.6, places=2)
        self.assertEqual(report.findings, [])

    def test_rx_overload_detection_on_er_zr_and_attenuator_fix(self) -> None:
        doc = {
            "project_id": "rx-overload-test",
            "links": [
                {
                    "link_id": "zr-short-patch",
                    "transceiver": "10GBASE-ZR",
                    "spans": [
                        {
                            "name": "short-patch",
                            "fiber_type": "SMF_1550",
                            "distance_km": 0.04,
                            "connector_pairs": 2,
                        }
                    ],
                }
            ],
        }
        report = cob.evaluate_optical_links(doc)
        self.assertEqual(report.status, "CRITICAL")
        cats = {f.category for f in report.findings}
        self.assertIn("RX_OVERLOAD_SATURATION", cats)
        self.assertIsNotNone(report.links[0].recommended_attenuator_db)
        self.assertGreaterEqual(report.links[0].recommended_attenuator_db or 0.0, 10.0)

        # Adding recommended 10 dB inline attenuator resolves overload
        doc["links"][0]["spans"][0]["external_attenuator_db"] = 10.0
        fixed = cob.evaluate_optical_links(doc)
        self.assertEqual(fixed.status, "PASS")

    def test_low_rx_power_and_insufficient_safety_margin(self) -> None:
        doc = {
            "project_id": "margin-test",
            "links": [
                {
                    "link_id": "om4-deficit",
                    "transceiver": "10GBASE-SR",
                    "spans": [
                        {
                            "name": "long-mmf",
                            "fiber_type": "MMF_OM4",
                            "distance_km": 0.35,
                            "connector_pairs": 4,
                        }
                    ],
                },
                {
                    "link_id": "lr-tight-margin",
                    "transceiver": "25GBASE-LR",
                    "safety_margin_db": 3.0,
                    "spans": [
                        {
                            "name": "tight-smf",
                            "fiber_type": "SMF_1310",
                            "distance_km": 9.0,
                            "connector_pairs": 3,
                            "fusion_splices": 5,
                        }
                    ],
                },
            ],
        }
        report = cob.evaluate_optical_links(doc)
        by_id = {lk.link_id: lk for lk in report.links}
        self.assertEqual(by_id["om4-deficit"].status, "CRITICAL")
        self.assertIn("LOW_RX_POWER_BUDGET_DEFICIT", {f.category for f in by_id["om4-deficit"].findings})
        self.assertEqual(by_id["lr-tight-margin"].status, "WARN")
        self.assertIn("INSUFFICIENT_AGING_MARGIN", {f.category for f in by_id["lr-tight-margin"].findings})

    def test_asymmetric_dom_and_medium_mismatch(self) -> None:
        doc = make_clean_lr_doc()
        doc["links"][0]["a_end"]["dom"] = {"tx_dbm": -2.0, "rx_dbm": -11.5}
        doc["links"][0]["b_end"]["dom"] = {"tx_dbm": -2.0, "rx_dbm": -4.6}
        doc["links"].append({
            "link_id": "mismatch-01",
            "a_end": {"device": "sw-a", "transceiver": "10GBASE-SR"},
            "b_end": {"device": "sw-b", "transceiver": "10GBASE-LR"},
            "spans": [{"name": "s1", "fiber_type": "SMF_1310", "distance_km": 0.5, "connector_pairs": 2}],
        })
        report = cob.evaluate_optical_links(doc)
        cats = {f.category for f in report.findings}
        self.assertIn("DOM_ASYMMETRIC_LOSS", cats)
        self.assertIn("TRANSCEIVER_PRESET_MISMATCH", cats)
        self.assertIn("FIBER_MEDIUM_MISMATCH", cats)

    def test_custom_transceiver_and_bundled_sample_fixture(self) -> None:
        sample = cob.load_optical_input(LAB_DIR / "sample_input.json")
        report = cob.evaluate_optical_links(sample)
        self.assertEqual(report.links_evaluated, 6)
        self.assertEqual(report.status, "CRITICAL")
        by_id = {lk.link_id: lk for lk in report.links}
        self.assertEqual(by_id["campus-core-to-dc-lr"].status, "PASS")
        self.assertEqual(by_id["spine-100g-lr4-healthy"].status, "PASS")
        self.assertEqual(by_id["er-with-attenuator-fixed"].status, "PASS")
        self.assertEqual(by_id["metro-short-patch-zr-overload"].status, "CRITICAL")
        self.assertEqual(by_id["warehouse-om3-sr-excess-loss"].status, "CRITICAL")
        self.assertEqual(by_id["campus-east-lr-dirty-strand"].status, "CRITICAL")

    def test_bad_inputs_raise_validation_error(self) -> None:
        with tempfile.TemporaryDirectory() as tmpdir:
            bad_json = Path(tmpdir) / "bad.json"
            bad_json.write_text("{broken", encoding="utf-8")
            with self.assertRaises(cob.OpticalBudgetInputError):
                cob.load_optical_input(bad_json)

            neg_dist = Path(tmpdir) / "neg.json"
            doc = make_clean_lr_doc()
            doc["links"][0]["spans"][0]["distance_km"] = -1.5
            neg_dist.write_text(json.dumps(doc), encoding="utf-8")
            with self.assertRaises(cob.OpticalBudgetInputError):
                cob.load_optical_input(neg_dist)

            unknown_optic = Path(tmpdir) / "optic.json"
            doc2 = make_clean_lr_doc()
            doc2["links"][0]["a_end"]["transceiver"] = "800GBASE-IMAGINARY"
            unknown_optic.write_text(json.dumps(doc2), encoding="utf-8")
            with self.assertRaises(cob.OpticalBudgetInputError):
                cob.load_optical_input(unknown_optic)

    def test_cli_exit_codes_json_and_markdown_output(self) -> None:
        script = LAB_DIR / "calc_optical_budget.py"
        crit = subprocess.run(
            [sys.executable, "-B", str(script), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(crit.returncode, 2)
        payload = json.loads(crit.stdout)
        self.assertEqual(payload["status"], "CRITICAL")

        with tempfile.TemporaryDirectory() as tmpdir:
            clean_path = Path(tmpdir) / "clean.json"
            out_md = Path(tmpdir) / "optical_report.md"
            clean_path.write_text(json.dumps(make_clean_lr_doc()), encoding="utf-8")
            ok = subprocess.run(
                [sys.executable, "-B", str(script), "--input", str(clean_path), "--format", "md", "--out", str(out_md)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(ok.returncode, 0)
            self.assertIn("`PASS`", out_md.read_text(encoding="utf-8"))

        err = subprocess.run(
            [sys.executable, "-B", str(script), "--input", str(LAB_DIR / "does_not_exist.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(err.returncode, 1)


if __name__ == "__main__":
    unittest.main()
