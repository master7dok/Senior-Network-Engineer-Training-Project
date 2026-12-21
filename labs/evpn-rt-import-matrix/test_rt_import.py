#!/usr/bin/env python3
"""Unit tests for evpn-rt-import-matrix."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import evaluate_rt_import  # noqa: E402


def _clean_matrix() -> dict:
    return {
        "fabric_name": "CLEAN-FABRIC",
        "reachable_vteps": ["192.0.2.11", "192.0.2.12"],
        "vrfs": [
            {
                "vrf_name": "VRF-A",
                "tenant": "TENANT-A",
                "rd": "192.0.2.11:100",
                "l3vni": 50100,
                "export_rts": ["65000:100"],
                "import_rts": ["65000:100"],
            },
            {
                "vrf_name": "VRF-B",
                "tenant": "TENANT-B",
                "rd": "192.0.2.12:200",
                "l3vni": 50200,
                "export_rts": ["65000:200"],
                "import_rts": ["65000:200"],
            },
        ],
        "routes": [
            {
                "route_id": "R-A",
                "prefix": "10.10.0.0/24",
                "rd": "192.0.2.11:100",
                "route_targets": ["target:65000:100"],
                "next_hop": "192.0.2.11",
                "l3vni": 50100,
                "source_tenant": "TENANT-A",
            }
        ],
    }


def _cell(report: dict, route_id: str, vrf_name: str) -> dict:
    for item in report["matrix"]:
        if item["route_id"] == route_id and item["vrf_name"] == vrf_name:
            return item
    raise AssertionError(f"Matrix cell ({route_id}, {vrf_name}) not found")


class TestRtImportMatrix(unittest.TestCase):
    def test_clean_import_and_normal_rt_rejection_passes(self) -> None:
        report = evaluate_rt_import.evaluate_rt_import(_clean_matrix())
        self.assertEqual(report["status"], "PASS")
        cell_a = _cell(report, "R-A", "VRF-A")
        cell_b = _cell(report, "R-A", "VRF-B")
        self.assertEqual(cell_a["import_decision"], "IMPORTED")
        self.assertEqual(cell_a["forwarding_status"], "USABLE")
        self.assertEqual(cell_b["import_decision"], "REJECTED_NO_RT_MATCH")
        self.assertEqual(cell_b["forwarding_status"], "NOT_IMPORTED")

    def test_rd_equality_never_triggers_import(self) -> None:
        data = _clean_matrix()
        data["routes"] = [
            {
                "route_id": "R-SAME-RD",
                "prefix": "10.99.0.0/24",
                "rd": "192.0.2.11:100",
                "route_targets": ["65000:999"],
                "next_hop": "192.0.2.11",
                "source_tenant": "TENANT-A",
            }
        ]
        report = evaluate_rt_import.evaluate_rt_import(data)
        self.assertEqual(report["status"], "PASS")
        cell = _cell(report, "R-SAME-RD", "VRF-A")
        self.assertTrue(cell["rd_equals_vrf_rd"])
        self.assertEqual(cell["import_decision"], "REJECTED_NO_RT_MATCH")
        self.assertEqual(cell["forwarding_status"], "NOT_IMPORTED")
        self.assertEqual(report["summary"]["rd_match_without_rt_rejections"], 1)

    def test_unintended_leak_warning_without_drops_returns_warn(self) -> None:
        data = _clean_matrix()
        data["vrfs"][0]["import_rts"].append("65000:200")
        data["routes"].append({
            "route_id": "R-B",
            "prefix": "10.20.0.0/24",
            "rd": "192.0.2.12:200",
            "route_targets": ["65000:200"],
            "next_hop": "192.0.2.12",
            "l3vni": 50200,
            "source_tenant": "TENANT-B",
        })
        report = evaluate_rt_import.evaluate_rt_import(data)
        self.assertEqual(report["status"], "WARN")
        cell = _cell(report, "R-B", "VRF-A")
        self.assertEqual(cell["import_decision"], "UNINTENDED_LEAK_WARNING")
        self.assertEqual(cell["forwarding_status"], "USABLE")

    def test_drop_nh_unreachable_separates_control_and_data_plane(self) -> None:
        data = _clean_matrix()
        data["routes"][0]["next_hop"] = "192.0.2.99"
        report = evaluate_rt_import.evaluate_rt_import(data)
        self.assertEqual(report["status"], "FAIL")
        cell = _cell(report, "R-A", "VRF-A")
        self.assertEqual(cell["import_decision"], "IMPORTED")
        self.assertEqual(cell["forwarding_status"], "DROP_NH_UNREACHABLE")

    def test_drop_missing_l3vni_on_vrf_or_route(self) -> None:
        data = _clean_matrix()
        data["vrfs"][0]["l3vni"] = None
        report = evaluate_rt_import.evaluate_rt_import(data)
        self.assertEqual(report["status"], "FAIL")
        cell = _cell(report, "R-A", "VRF-A")
        self.assertEqual(cell["import_decision"], "IMPORTED")
        self.assertEqual(cell["forwarding_status"], "DROP_MISSING_L3VNI")

    def test_overlapping_vrf_rd_and_l3vni_conflicts_flagged(self) -> None:
        data = _clean_matrix()
        data["vrfs"][1]["rd"] = "192.0.2.11:100"
        data["vrfs"][1]["l3vni"] = 50100
        report = evaluate_rt_import.evaluate_rt_import(data)
        self.assertEqual(report["status"], "FAIL")
        categories = {c["category"] for c in report["vrf_conflicts"]}
        self.assertIn("VRF_RD_CONFLICT", categories)
        self.assertIn("VRF_L3VNI_CONFLICT", categories)

    def test_invalid_formats_raise_value_error(self) -> None:
        bad_rd = _clean_matrix()
        bad_rd["vrfs"][0]["rd"] = "target:65000:100"
        with self.assertRaises(ValueError):
            evaluate_rt_import.evaluate_rt_import(bad_rd)

        bad_rt = _clean_matrix()
        bad_rt["routes"][0]["route_targets"] = ["not-an-rt"]
        with self.assertRaises(ValueError):
            evaluate_rt_import.evaluate_rt_import(bad_rt)

        bad_prefix = _clean_matrix()
        bad_prefix["routes"][0]["prefix"] = "10.10.0.5/24"  # host bits set
        with self.assertRaises(ValueError):
            evaluate_rt_import.evaluate_rt_import(bad_prefix)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "evaluate_rt_import.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        self.assertEqual(payload["summary"]["rd_match_without_rt_rejections"], 1)
        self.assertEqual(payload["summary"]["import_decision_counts"]["UNINTENDED_LEAK_WARNING"], 1)
        self.assertEqual(payload["summary"]["forwarding_status_counts"]["DROP_NH_UNREACHABLE"], 1)
        self.assertEqual(payload["summary"]["forwarding_status_counts"]["DROP_MISSING_L3VNI"], 1)


if __name__ == "__main__":
    unittest.main()
