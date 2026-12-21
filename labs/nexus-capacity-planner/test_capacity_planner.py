#!/usr/bin/env python3
"""Unit tests for nexus-capacity-planner."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import plan_dc_capacity  # noqa: E402


class TestNexusCapacityPlanner(unittest.TestCase):
    def test_healthy_balanced_fabric_passes(self) -> None:
        data = {
            "fabric_name": "CLEAN-CLOS",
            "spine_count": 4,
            "uplink_speed_gbps": 100,
            "max_oversubscription_ratio": 3.0,
            "growth_pct": 20.0,
            "headroom_pct": 10.0,
            "racks": [
                {
                    "rack_id": "R1",
                    "server_count": 16,
                    "server_nic_speed_gbps": 25,
                    "nics_per_server": 2,
                    "active_nic_model": "active-active",
                    "leaf_redundancy": "dual-leaf",
                    "leaf_uplinks_total": 8,
                    "peak_traffic_gbps": 300,
                    "single_flow_gbps": 25,
                }
            ],
        }
        report = plan_dc_capacity.evaluate_capacity(data)
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["racks"][0]["oversubscription_nominal"], 1.0)
        self.assertEqual(report["racks"][0]["n_minus_1_gbps"], 600.0)
        self.assertTrue(report["fabric_summary"]["n_plus_1_all_racks_ok"])

    def test_n_plus_1_maintenance_shortfall_warns(self) -> None:
        data = {
            "spine_count": 4,
            "uplink_speed_gbps": 100,
            "max_oversubscription_ratio": 4.0,
            "growth_pct": 20.0,
            "headroom_pct": 15.0,
            "racks": [
                {
                    "rack_id": "R-MAINT",
                    "server_count": 10,
                    "server_nic_speed_gbps": 25,
                    "nics_per_server": 2,
                    "leaf_uplinks_total": 4,
                    "peak_traffic_gbps": 250,
                }
            ],
        }
        report = plan_dc_capacity.evaluate_capacity(data)
        # Projected = 250 * 1.2 * 1.15 = 345 Gbps <= 400 nominal, > 300 N-1
        self.assertEqual(report["status"], "WARN")
        codes = {f["code"] for f in report["racks"][0]["findings"]}
        self.assertIn("N_PLUS_1_MAINTENANCE_SHORTFALL", codes)
        self.assertFalse(report["racks"][0]["n_plus_1_maintenance_ok"])

    def test_single_flow_5tuple_ecmp_boundary_warning_and_critical(self) -> None:
        base = {
            "spine_count": 4,
            "uplink_speed_gbps": 100,
            "max_oversubscription_ratio": 3.0,
            "racks": [
                {
                    "rack_id": "R-FLOW",
                    "server_count": 8,
                    "server_nic_speed_gbps": 25,
                    "nics_per_server": 2,
                    "leaf_uplinks_total": 8,
                    "peak_traffic_gbps": 200,
                    "single_flow_gbps": 80,
                }
            ],
        }
        warn_report = plan_dc_capacity.evaluate_capacity(base)
        self.assertEqual(warn_report["status"], "WARN")
        self.assertIn("SINGLE_FLOW_5TUPLE_ECMP_PINNING", {f["code"] for f in warn_report["racks"][0]["findings"]})

        base["racks"][0]["single_flow_gbps"] = 120
        crit_report = plan_dc_capacity.evaluate_capacity(base)
        self.assertEqual(crit_report["status"], "CRITICAL")
        self.assertIn("SINGLE_FLOW_EXCEEDS_UPLINK_SPEED", {f["code"] for f in crit_report["racks"][0]["findings"]})

    def test_zero_uplinks_and_single_spine_critical(self) -> None:
        data = {
            "spine_count": 1,
            "uplink_speed_gbps": 100,
            "racks": [
                {
                    "rack_id": "R-ISOLATED",
                    "server_count": 10,
                    "server_nic_speed_gbps": 25,
                    "leaf_uplinks_total": 0,
                    "peak_traffic_gbps": 50,
                }
            ],
        }
        report = plan_dc_capacity.evaluate_capacity(data)
        self.assertEqual(report["status"], "CRITICAL")
        self.assertIsNone(report["racks"][0]["oversubscription_nominal"])
        self.assertIn("NO_SPINE_REDUNDANCY", {f["code"] for f in report["fabric_findings"]})
        self.assertIn("ZERO_UPLINK_CAPACITY", {f["code"] for f in report["racks"][0]["findings"]})

    def test_active_standby_halves_effective_server_bandwidth(self) -> None:
        data = {
            "spine_count": 2,
            "uplink_speed_gbps": 100,
            "racks": [
                {
                    "rack_id": "R-AS",
                    "server_count": 12,
                    "server_nic_speed_gbps": 25,
                    "nics_per_server": 2,
                    "active_nic_model": "active-standby",
                    "leaf_uplinks_total": 4,
                    "peak_traffic_gbps": 100,
                }
            ],
        }
        report = plan_dc_capacity.evaluate_capacity(data)
        self.assertEqual(report["racks"][0]["server_facing_gbps"], 300.0)
        self.assertEqual(report["racks"][0]["oversubscription_nominal"], 0.75)

    def test_contradictory_and_missing_inputs_raise_value_error(self) -> None:
        with self.assertRaises(ValueError):
            plan_dc_capacity.evaluate_capacity({"spine_count": 2, "uplink_speed_gbps": 100, "racks": []})
        with self.assertRaises(ValueError):
            plan_dc_capacity.evaluate_capacity({
                "spine_count": True,
                "uplink_speed_gbps": 100,
                "racks": [{"rack_id": "R1", "server_count": 1, "server_nic_speed_gbps": 25, "leaf_uplinks_total": 2, "peak_traffic_gbps": 10}],
            })
        with self.assertRaises(ValueError):
            plan_dc_capacity.evaluate_capacity({
                "spine_count": 2,
                "uplink_speed_gbps": 100,
                "racks": [{
                    "rack_id": "R1",
                    "server_count": 4,
                    "server_nic_speed_gbps": 25,
                    "leaf_uplinks_total": 4,
                    "peak_traffic_gbps": 50,
                    "single_flow_gbps": 60,
                }],
            })

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "plan_dc_capacity.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "CRITICAL")
        self.assertEqual(payload["device_tested"], 0)
        self.assertTrue(payload["simulated_evidence"])
        self.assertEqual(payload["fabric_summary"]["rack_count"], 3)


if __name__ == "__main__":
    unittest.main()
