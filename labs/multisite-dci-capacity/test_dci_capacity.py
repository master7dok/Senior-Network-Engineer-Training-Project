#!/usr/bin/env python3
"""Unit tests for multisite-dci-capacity."""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import plan_dci_capacity  # noqa: E402


def _baseline_input() -> dict:
    return {
        "scenario_name": "UNIT-EUROFORGE-DCI",
        "source_site": "DC-ALPHA (Site 100)",
        "target_site": "DR-GAMMA (Site 300)",
        "dci_links": [
            {
                "link_id": "DCI-ALPHA-GAMMA-01",
                "carrier": "DCI-CARRIER-A",
                "srlg": "SRLG-FIBER-NORTH",
                "capacity_gbps": 10.0,
            },
            {
                "link_id": "DCI-ALPHA-GAMMA-02",
                "carrier": "DCI-CARRIER-B",
                "srlg": "SRLG-FIBER-SOUTH",
                "capacity_gbps": 10.0,
            },
        ],
        "dataset_size": 8,
        "dataset_unit": "TiB",
        "backup_window_hours": 5.0,
        "protocol_overhead_pct": 8.0,
        "encryption_overhead_pct": 12.0,
        "headroom_pct": 10.0,
        "competing_prod_traffic_gbps": 1.5,
        "failed_srlgs": ["SRLG-FIBER-NORTH"],
        "failed_link_ids": [],
        "require_failure_state_feasibility": True,
    }


class TestMultisiteDciCapacity(unittest.TestCase):
    def test_baseline_passes_normal_and_srlg_failure(self) -> None:
        report = plan_dci_capacity.plan_dci_capacity(_baseline_input())
        self.assertEqual(report["status"], "PASS")
        self.assertTrue(report["normal_state"]["backup_window_feasible"])
        self.assertTrue(report["failure_state"]["backup_window_feasible"])
        self.assertEqual(report["normal_state"]["wire_capacity_gbps"], 20.0)
        self.assertEqual(report["normal_state"]["wire_capacity_mbps"], 20000.0)
        self.assertEqual(report["failure_state"]["wire_capacity_gbps"], 10.0)
        self.assertEqual(report["failure_state"]["shortfall_gbps"], 0.0)
        self.assertIn("do NOT imply application DR recovery", report["dr_recovery_disclaimer"])

    def test_decimal_gb_vs_binary_gib_and_bits_separation(self) -> None:
        data = _baseline_input()
        data["dataset_size"] = 1000
        data["dataset_unit"] = "GB"
        gb_report = plan_dci_capacity.plan_dci_capacity(data)

        data["dataset_unit"] = "GiB"
        gib_report = plan_dci_capacity.plan_dci_capacity(data)

        self.assertEqual(gb_report["unit_conversions"]["dataset_bytes"], 10**12)
        self.assertEqual(gb_report["unit_conversions"]["dataset_bits"], 8 * 10**12)
        self.assertEqual(gib_report["unit_conversions"]["dataset_bytes"], 1000 * (2**30))
        self.assertGreater(
            gib_report["workload_requirement"]["required_goodput_gbps"],
            gb_report["workload_requirement"]["required_goodput_gbps"],
        )

    def test_failure_shortfall_warns_when_non_strict_and_fails_when_strict(self) -> None:
        data = _baseline_input()
        data["dataset_size"] = 18
        data["backup_window_hours"] = 4.0
        data["competing_prod_traffic_gbps"] = 2.5
        data["require_failure_state_feasibility"] = False

        warn_report = plan_dci_capacity.plan_dci_capacity(data)
        self.assertEqual(warn_report["status"], "WARN")
        self.assertTrue(warn_report["normal_state"]["backup_window_feasible"])
        self.assertFalse(warn_report["failure_state"]["backup_window_feasible"])
        self.assertGreater(warn_report["failure_state"]["shortfall_gbps"], 6.0)

        data["require_failure_state_feasibility"] = True
        fail_report = plan_dci_capacity.plan_dci_capacity(data)
        self.assertEqual(fail_report["status"], "FAIL")

    def test_competing_prod_traffic_saturating_links_fails(self) -> None:
        data = _baseline_input()
        data["competing_prod_traffic_gbps"] = 15.0
        report = plan_dci_capacity.plan_dci_capacity(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("PROD_TRAFFIC_EXCEEDS_USABLE_CAPACITY", codes)
        self.assertEqual(report["normal_state"]["remaining_for_backup_gbps"], 0.0)
        self.assertIsNone(report["normal_state"]["estimated_transfer_hours"])

    def test_boundary_zero_overhead_headroom_and_exact_fit(self) -> None:
        data = _baseline_input()
        data["dci_links"] = [
            {
                "link_id": "DCI-ONLY-01",
                "carrier": "DCI-CARRIER-A",
                "srlg": "SRLG-FIBER-NORTH",
                "capacity_gbps": 8.0,
            }
        ]
        data["failed_srlgs"] = []
        data["protocol_overhead_pct"] = 0.0
        data["encryption_overhead_pct"] = 0.0
        data["headroom_pct"] = 0.0
        data["competing_prod_traffic_gbps"] = 0.0
        # 3600 GB = 3.6e12 B = 28.8e12 bits -> over 1 hour (3600s) requires exact 8.0 Gbps
        data["dataset_size"] = 3600
        data["dataset_unit"] = "GB"
        data["backup_window_hours"] = 1.0
        report = plan_dci_capacity.plan_dci_capacity(data)
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["normal_state"]["shortfall_gbps"], 0.0)

    def test_missing_or_unknown_evidence_rejected(self) -> None:
        for mutator in (
            lambda d: d.pop("competing_prod_traffic_gbps"),
            lambda d: d.pop("encryption_overhead_pct"),
            lambda d: d["dci_links"][0].update({"srlg": "unknown"}),
            lambda d: d.update({"dataset_unit": ""}),
        ):
            data = _baseline_input()
            mutator(data)
            with self.assertRaises(ValueError):
                plan_dci_capacity.plan_dci_capacity(data)

    def test_contradictory_and_negative_inputs_rejected(self) -> None:
        bad_cases = [
            lambda d: d.update({"protocol_overhead_pct": 60.0, "encryption_overhead_pct": 40.0}),
            lambda d: d.update({"headroom_pct": 100.0}),
            lambda d: d.update({"backup_window_hours": 0}),
            lambda d: d.update({"dataset_size": -5}),
            lambda d: d.update({"failed_srlgs": ["SRLG-NONEXISTENT"]}),
            lambda d: d.update({"failed_link_ids": ["DCI-UNKNOWN-99"]}),
            lambda d: d["dci_links"].append(dict(d["dci_links"][0])),  # duplicate link_id
            lambda d: d.update({"require_failure_state_feasibility": "yes"}),  # non-bool
        ]
        for mutator in bad_cases:
            data = _baseline_input()
            mutator(data)
            with self.assertRaises(ValueError):
                plan_dci_capacity.plan_dci_capacity(data)

    def test_cli_sample_input_and_error_exit_code(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "plan_dci_capacity.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 1)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "WARN")
        self.assertEqual(payload["device_tested"], 0)

        with tempfile.TemporaryDirectory() as tmpdir:
            bad_file = Path(tmpdir) / "bad.json"
            bad_file.write_text('{"dci_links": []}', encoding="utf-8")
            err_proc = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "plan_dci_capacity.py"), "--input", str(bad_file)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(err_proc.returncode, 2)
            self.assertEqual(json.loads(err_proc.stderr)["status"], "ERROR")


if __name__ == "__main__":
    unittest.main()
