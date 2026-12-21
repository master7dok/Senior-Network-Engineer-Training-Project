#!/usr/bin/env python3
"""Unit tests for evpn-ecmp-health."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import check_evpn_ecmp  # noqa: E402


def _healthy_4spine_route() -> dict:
    return {
        "source_leaf": "leaf-01",
        "target_vtep_prefix": "192.0.2.99/32",
        "expected_spines": ["spine-1", "spine-2", "spine-3", "spine-4"],
        "current_per_spine_utilization_pct": 40.0,
        "thresholds": {
            "max_skew_pct": 15.0,
            "max_packet_loss_pct": 0.1,
            "max_crc_errors": 0,
            "max_n_minus_1_utilization_pct": 80.0,
        },
        "paths": [
            {
                "spine": f"spine-{i}",
                "rib_present": True,
                "fib_installed": True,
                "bfd_state": "up",
                "link_up": True,
                "packet_loss_pct": 0.0,
                "crc_errors": 0,
                "observed_flow_pct": 25.0,
            }
            for i in range(1, 5)
        ],
    }


class TestEvpnEcmpHealth(unittest.TestCase):
    def test_healthy_4spine_ecmp_passes_and_computes_n_minus_1(self) -> None:
        report = check_evpn_ecmp.evaluate_evpn_ecmp(_healthy_4spine_route())
        self.assertEqual(report["status"], "PASS")
        route = report["routes"][0]
        self.assertTrue(route["ecmp_symmetry"]["symmetrical"])
        self.assertEqual(route["flow_distribution"]["baseline_per_spine_pct"], 25.0)
        self.assertEqual(route["n_minus_1_analysis"]["remaining_spines_under_n1"], 3)
        self.assertEqual(route["n_minus_1_analysis"]["n_minus_1_share_per_spine_pct"], 33.33)
        self.assertEqual(route["n_minus_1_analysis"]["n_minus_1_load_increase_pct"], 33.33)
        self.assertEqual(route["n_minus_1_analysis"]["projected_n_minus_1_utilization_pct"], 53.33)
        self.assertFalse(route["n_minus_1_analysis"]["exceeds_utilization_target"])

    def test_missing_spine_path_fails(self) -> None:
        data = _healthy_4spine_route()
        data["paths"].pop()  # remove spine-4
        report = check_evpn_ecmp.evaluate_evpn_ecmp(data)
        self.assertEqual(report["status"], "FAIL")
        categories = [f["category"] for f in report["routes"][0]["findings"]]
        self.assertIn("MISSING_SPINE_PATH", categories)

    def test_rib_present_but_fib_missing_fails(self) -> None:
        data = _healthy_4spine_route()
        data["paths"][2]["fib_installed"] = False
        report = check_evpn_ecmp.evaluate_evpn_ecmp(data)
        self.assertEqual(report["status"], "FAIL")
        categories = [f["category"] for f in report["routes"][0]["findings"]]
        self.assertIn("FIB_NEXTHOP_MISSING", categories)
        self.assertEqual(report["routes"][0]["ecmp_symmetry"]["fib_installed_count"], 3)

    def test_asymmetric_bfd_and_single_defective_path_brownout(self) -> None:
        data = _healthy_4spine_route()
        data["paths"][1]["bfd_state"] = "down"
        data["paths"][1]["packet_loss_pct"] = 5.0
        data["paths"][1]["crc_errors"] = 12
        report = check_evpn_ecmp.evaluate_evpn_ecmp(data)
        self.assertEqual(report["status"], "FAIL")
        route = report["routes"][0]
        categories = [f["category"] for f in route["findings"]]
        self.assertIn("ASYMMETRIC_BFD_STATE", categories)
        self.assertIn("DEFECTIVE_PATH_BROWNOUT", categories)
        self.assertEqual(route["flow_distribution"]["brownout_impacted_traffic_pct"], 25.0)

    def test_ecmp_polarization_skew_detected(self) -> None:
        data = _healthy_4spine_route()
        data["paths"][0]["observed_flow_pct"] = 60.0
        data["paths"][1]["observed_flow_pct"] = 15.0
        data["paths"][2]["observed_flow_pct"] = 15.0
        data["paths"][3]["observed_flow_pct"] = 10.0
        report = check_evpn_ecmp.evaluate_evpn_ecmp(data)
        self.assertEqual(report["status"], "FAIL")
        route = report["routes"][0]
        self.assertEqual(route["flow_distribution"]["observed_skew_pct"], 50.0)
        categories = [f["category"] for f in route["findings"]]
        self.assertIn("ECMP_POLARIZATION", categories)

    def test_n_minus_1_utilization_exceeds_target_warns(self) -> None:
        data = _healthy_4spine_route()
        data["current_per_spine_utilization_pct"] = 65.0  # 65 * 4/3 = 86.67% > 80%
        report = check_evpn_ecmp.evaluate_evpn_ecmp(data)
        self.assertEqual(report["status"], "WARN")
        self.assertTrue(report["routes"][0]["n_minus_1_analysis"]["exceeds_utilization_target"])

    def test_missing_evidence_field_fails_closed(self) -> None:
        data = _healthy_4spine_route()
        data["paths"][0]["bfd_state"] = None
        report = check_evpn_ecmp.evaluate_evpn_ecmp(data)
        self.assertEqual(report["status"], "FAIL")
        categories = [f["category"] for f in report["routes"][0]["findings"]]
        self.assertIn("MISSING_EVIDENCE", categories)

    def test_invalid_non_host_vtep_prefix_raises_value_error(self) -> None:
        data = _healthy_4spine_route()
        data["target_vtep_prefix"] = "192.0.2.0/24"
        with self.assertRaises(ValueError):
            check_evpn_ecmp.evaluate_evpn_ecmp(data)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "check_evpn_ecmp.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        self.assertEqual(payload["summary"]["vtep_routes_evaluated"], 2)
        self.assertEqual(payload["summary"]["pass_count"], 1)
        self.assertEqual(payload["summary"]["fail_count"], 1)


if __name__ == "__main__":
    unittest.main()
