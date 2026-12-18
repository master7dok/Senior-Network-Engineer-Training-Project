#!/usr/bin/env python3
"""Unit tests for Catalyst 9300/9300X PoE & StackPower budget planner."""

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

import plan_poe_budget as ppb  # noqa: E402


def make_clean_stackpower_doc() -> dict:
    """Create a compliant 2-switch C9300-48U StackPower pool with A/B UPS feeds."""
    return {
        "site_id": "clean-poe-lab",
        "switches": [
            {
                "switch_id": "sw-01",
                "model": "C9300-48U",
                "stackpower_pool": "sp-clean",
                "psus": [
                    {"model": "PWR-C1-1100WAC-P", "voltage_v": 230, "circuit": "A"},
                    {"model": "PWR-C1-1100WAC-P", "voltage_v": 230, "circuit": "B"},
                ],
                "poe_loads": [{"poe_class": "802.3at", "port_count": 20}],
            },
            {
                "switch_id": "sw-02",
                "model": "C9300-48U",
                "stackpower_pool": "sp-clean",
                "psus": [
                    {"model": "PWR-C1-1100WAC-P", "voltage_v": 230, "circuit": "A"},
                    {"model": "PWR-C1-1100WAC-P", "voltage_v": 230, "circuit": "B"},
                ],
                "poe_loads": [{"poe_class": "UPOE", "port_count": 10}],
            },
        ],
    }


class TestPoeBudgetPlanner(unittest.TestCase):
    """Validate Cisco datasheet PoE budgets, derating, N+1, incompatibilities, and CLI."""

    def test_datasheet_base_budgets_and_clean_stackpower_pool(self) -> None:
        # C9300-48P default 1x715W => 437W; C9300-48U 1x1100W => 822W; C9300X-48HX 1x1900W@230V => 1390W
        single_doc = {
            "site_id": "datasheet-verify",
            "switches": [
                {
                    "switch_id": "p48",
                    "model": "C9300-48P",
                    "psus": [{"model": "PWR-C1-715WAC-P", "voltage_v": 230, "circuit": "A"}],
                    "poe_loads": [],
                },
                {
                    "switch_id": "u48",
                    "model": "C9300-48U",
                    "psus": [{"model": "PWR-C1-1100WAC-P", "voltage_v": 230, "circuit": "A"}],
                    "poe_loads": [],
                },
                {
                    "switch_id": "hx48",
                    "model": "C9300X-48HX",
                    "psus": [{"model": "PWR-C1-1900WAC-P", "voltage_v": 230, "circuit": "A"}],
                    "poe_loads": [],
                },
            ],
        }
        ds_report = ppb.evaluate_poe_budget(single_doc)
        by_id = {s.switch_id: s for s in ds_report.switches}
        self.assertEqual(by_id["p48"].standalone_nominal_poe_w, 437)
        self.assertEqual(by_id["u48"].standalone_nominal_poe_w, 822)
        self.assertEqual(by_id["hx48"].standalone_nominal_poe_w, 1390)

        clean_report = ppb.evaluate_poe_budget(make_clean_stackpower_doc())
        self.assertEqual(clean_report.status, "PASS")
        self.assertEqual(clean_report.total_poe_demand_w, 1200.0)
        self.assertEqual(clean_report.stackpower_pools[0].nominal_poe_budget_w, 3844)
        self.assertEqual(clean_report.stackpower_pools[0].n_plus_1_poe_budget_w, 2744)
        self.assertEqual(clean_report.findings, [])

    def test_1900w_115v_derating_and_fast_perpetual_poe_surge(self) -> None:
        doc = {
            "site_id": "derate-test",
            "switches": [
                {
                    "switch_id": "hx-115v",
                    "model": "C9300X-48HX",
                    "line_voltage_v": 115,
                    "psus": [
                        {"model": "PWR-C1-1900WAC-P", "circuit": "A"},
                        {"model": "PWR-C1-1900WAC-P", "circuit": "B"},
                    ],
                    "poe_loads": [{"poe_class": "802.3bt Class 8", "port_count": 20}],
                    "perpetual_poe": True,
                    "fast_poe": True,
                }
            ],
        }
        report = ppb.evaluate_poe_budget(doc)
        sw = report.switches[0]
        # 2 * 1500W (derated) = 3000W; 3000 - 510 = 2490W nominal; N+1 = 1500 - 510 = 990W
        self.assertEqual(sw.installed_psu_watts, 3000)
        self.assertEqual(sw.standalone_nominal_poe_w, 2490)
        self.assertEqual(sw.standalone_n_plus_1_poe_w, 990)
        cats = {f.category for f in report.findings}
        self.assertIn("PSU_115V_DERATING", cats)
        self.assertIn("N_PLUS_1_REDUNDANCY_DEFICIT", cats)
        self.assertIn("PERPETUAL_FAST_POE_SURGE_RISK", cats)

    def test_c9300lm_psu_mismatch_and_c9300l_stackpower_rejection(self) -> None:
        doc = {
            "site_id": "compat-test",
            "switches": [
                {
                    "switch_id": "lm-01",
                    "model": "C9300LM-48U-4Y",
                    "stackpower_enabled": True,
                    "psus": [{"model": "PWR-C1-1100WAC-P", "voltage_v": 230, "circuit": "A"}],
                    "poe_loads": [{"poe_class": "802.3at", "port_count": 5}],
                },
                {
                    "switch_id": "l-01",
                    "model": "C9300L-48P-4X",
                    "stackpower_pool": "bad-pool",
                    "psus": [
                        {"model": "PWR-C1-715WAC-P", "voltage_v": 230, "circuit": "A"},
                        {"model": "PWR-C1-715WAC-P", "voltage_v": 230, "circuit": "B"},
                    ],
                    "poe_loads": [{"poe_class": "802.3af", "port_count": 10}],
                },
            ],
        }
        report = ppb.evaluate_poe_budget(doc)
        self.assertEqual(report.status, "CRITICAL")
        cats = {f.category for f in report.findings}
        self.assertIn("INCOMPATIBLE_PSU_FAMILY", cats)
        self.assertIn("STACKPOWER_UNSUPPORTED_PLATFORM", cats)

    def test_port_class_capability_and_ups_circuit_failure(self) -> None:
        doc = {
            "site_id": "circuit-test",
            "switches": [
                {
                    "switch_id": "p48-bad-class",
                    "model": "C9300-48P",
                    "psus": [
                        {"model": "PWR-C1-1100WAC-P", "voltage_v": 230, "circuit": "A"},
                        {"model": "PWR-C1-1100WAC-P", "voltage_v": 230, "circuit": "A"},
                    ],
                    "poe_loads": [{"poe_class": "802.3bt Class 8", "port_count": 2}],
                }
            ],
        }
        report = ppb.evaluate_poe_budget(doc)
        cats = {f.category for f in report.findings}
        self.assertIn("PORT_CLASS_EXCEEDS_SWITCH_CAPABILITY", cats)
        self.assertIn("SINGLE_UPS_CIRCUIT_EXPOSURE", cats)

    def test_stackpower_ring_limit_and_bundled_sample_fixture(self) -> None:
        over_ring = make_clean_stackpower_doc()
        for i in range(3, 6):
            over_ring["switches"].append({
                "switch_id": f"sw-0{i}",
                "model": "C9300-48U",
                "stackpower_pool": "sp-clean",
                "psus": [
                    {"model": "PWR-C1-1100WAC-P", "voltage_v": 230, "circuit": "A"},
                    {"model": "PWR-C1-1100WAC-P", "voltage_v": 230, "circuit": "B"},
                ],
                "poe_loads": [],
            })
        ring_rep = ppb.evaluate_poe_budget(over_ring)
        self.assertIn("STACKPOWER_RING_SIZE_EXCEEDED", {f.category for f in ring_rep.findings})

        sample = ppb.load_poe_input(LAB_DIR / "sample_input.json")
        sample_rep = ppb.evaluate_poe_budget(sample)
        self.assertEqual(sample_rep.switches_evaluated, 7)
        self.assertEqual(sample_rep.status, "CRITICAL")
        pools = {p.pool_id: p for p in sample_rep.stackpower_pools}
        self.assertEqual(pools["sp-floor1"].status, "PASS")
        self.assertEqual(pools["sp-floor2-115v"].status, "CRITICAL")

    def test_bad_inputs_raise_validation_error(self) -> None:
        with tempfile.TemporaryDirectory() as tmpdir:
            bad = Path(tmpdir) / "bad.json"
            bad.write_text("{bad", encoding="utf-8")
            with self.assertRaises(ppb.PoeBudgetInputError):
                ppb.load_poe_input(bad)

            bad_model = Path(tmpdir) / "model.json"
            doc = make_clean_stackpower_doc()
            doc["switches"][0]["model"] = "C2960-FAKE"
            bad_model.write_text(json.dumps(doc), encoding="utf-8")
            with self.assertRaises(ppb.PoeBudgetInputError):
                ppb.load_poe_input(bad_model)

            three_psus = Path(tmpdir) / "psus.json"
            doc2 = make_clean_stackpower_doc()
            doc2["switches"][0]["psus"].append({"model": "PWR-C1-715WAC-P"})
            three_psus.write_text(json.dumps(doc2), encoding="utf-8")
            with self.assertRaises(ppb.PoeBudgetInputError):
                ppb.load_poe_input(three_psus)

    def test_cli_exit_codes_and_json_markdown_output(self) -> None:
        script = LAB_DIR / "plan_poe_budget.py"
        crit = subprocess.run(
            [sys.executable, "-B", str(script), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(crit.returncode, 2)
        self.assertEqual(json.loads(crit.stdout)["status"], "CRITICAL")

        with tempfile.TemporaryDirectory() as tmpdir:
            clean_file = Path(tmpdir) / "clean.json"
            out_md = Path(tmpdir) / "poe_report.md"
            clean_file.write_text(json.dumps(make_clean_stackpower_doc()), encoding="utf-8")
            ok = subprocess.run(
                [sys.executable, "-B", str(script), "--input", str(clean_file), "--format", "md", "--out", str(out_md)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(ok.returncode, 0)
            self.assertIn("`PASS`", out_md.read_text(encoding="utf-8"))

        err = subprocess.run(
            [sys.executable, "-B", str(script), "--input", str(LAB_DIR / "missing.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(err.returncode, 1)


if __name__ == "__main__":
    unittest.main()
