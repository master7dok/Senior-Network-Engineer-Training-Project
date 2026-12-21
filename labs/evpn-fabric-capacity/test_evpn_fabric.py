#!/usr/bin/env python3
"""Unit tests for evpn-fabric-capacity."""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import plan_evpn_fabric  # noqa: E402


def _baseline_fabric() -> dict:
    return {
        "fabric_name": "UNIT-CLOS",
        "spine_count": 4,
        "leaf_count": 6,
        "uplinks_per_leaf_per_spine": 2,
        "uplink_speed_gbps": 100,
        "server_ports_per_leaf": 48,
        "server_port_speed_gbps": 25,
        "redundancy_mode": "evpn-esi",
        "growth_pct": 20,
        "failed_spines": 1,
        "failed_uplinks_per_leaf": 0,
        "max_oversubscription_ratio": 2.5,
        "max_degraded_oversubscription_ratio": 3.5,
    }


class TestEvpnFabricCapacity(unittest.TestCase):
    def test_baseline_passes_with_expected_bandwidth_and_ecmp(self) -> None:
        report = plan_evpn_fabric.plan_evpn_fabric(_baseline_fabric())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["capacity_gbps"]["per_leaf_access_bw_gbps"], 1200.0)
        self.assertEqual(report["capacity_gbps"]["per_leaf_uplink_bw_gbps"], 800.0)
        self.assertEqual(report["capacity_gbps"]["degraded_leaf_uplink_bw_gbps"], 600.0)
        self.assertEqual(report["oversubscription"]["normal_ratio"], 1.5)
        self.assertEqual(report["oversubscription"]["degraded_failure_ratio"], 2.0)
        self.assertEqual(report["forwarding"]["normal_ecmp_width"], 8)
        self.assertEqual(report["forwarding"]["degraded_ecmp_width"], 6)
        self.assertEqual(report["forwarding"]["single_flow_ceiling_gbps"], 25.0)

    def test_growth_pushes_into_warn_without_immediate_fail(self) -> None:
        data = _baseline_fabric()
        data["growth_pct"] = 75
        report = plan_evpn_fabric.plan_evpn_fabric(data)
        self.assertEqual(report["status"], "WARN")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("GROWTH_NORMAL_OVERSUBSCRIPTION_RISK", codes)

    def test_degraded_oversubscription_exceeded_fails(self) -> None:
        data = _baseline_fabric()
        data["failed_spines"] = 2
        data["failed_uplinks_per_leaf"] = 2
        # Surviving uplinks = 2*2 - 2 = 2 -> 200G uplink vs 1200G access = 6.0:1 > 3.5:1
        report = plan_evpn_fabric.plan_evpn_fabric(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["oversubscription"]["degraded_failure_ratio"], 6.0)
        self.assertEqual(report["forwarding"]["degraded_ecmp_width"], 2)

    def test_single_flow_ceiling_capped_by_uplink_when_slower_than_server_nic(self) -> None:
        data = _baseline_fabric()
        data["server_port_speed_gbps"] = 100
        data["uplink_speed_gbps"] = 40
        report = plan_evpn_fabric.plan_evpn_fabric(data)
        self.assertEqual(report["forwarding"]["single_flow_ceiling_gbps"], 40.0)

    def test_vpc_anycast_requires_even_leaf_count(self) -> None:
        data = _baseline_fabric()
        data["redundancy_mode"] = "vpc-anycast"
        data["leaf_count"] = 5
        with self.assertRaises(ValueError):
            plan_evpn_fabric.plan_evpn_fabric(data)

        data["leaf_count"] = 6
        report = plan_evpn_fabric.plan_evpn_fabric(data)
        self.assertEqual(report["topology"]["redundancy_mode"], "vpc-anycast")
        self.assertIn("3 vPC leaf pair", report["topology"]["redundancy_note"])

    def test_negative_zero_and_contradictory_inputs_rejected(self) -> None:
        for field, bad_val in (
            ("spine_count", 0),
            ("leaf_count", -2),
            ("uplink_speed_gbps", 0),
            ("server_port_speed_gbps", -25),
            ("growth_pct", -5),
            ("failed_spines", 4),
            ("failed_uplinks_per_leaf", 6),
        ):
            data = _baseline_fabric()
            data[field] = bad_val
            with self.subTest(field=field, bad_val=bad_val):
                with self.assertRaises(ValueError):
                    plan_evpn_fabric.plan_evpn_fabric(data)

    def test_standalone_and_esi_single_leaf_contradiction(self) -> None:
        esi_single = _baseline_fabric()
        esi_single["leaf_count"] = 1
        with self.assertRaises(ValueError):
            plan_evpn_fabric.plan_evpn_fabric(esi_single)

        standalone = _baseline_fabric()
        standalone["redundancy_mode"] = "standalone"
        standalone["leaf_count"] = 1
        report = plan_evpn_fabric.plan_evpn_fabric(standalone)
        self.assertEqual(report["status"], "PASS")

    def test_cli_sample_input_and_error_exit_code(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "plan_evpn_fabric.py"), "--input", str(LAB_DIR / "sample_input.json")],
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
            bad_file.write_text('{"spine_count": 0}', encoding="utf-8")
            err_proc = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "plan_evpn_fabric.py"), "--input", str(bad_file)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(err_proc.returncode, 2)
            self.assertEqual(json.loads(err_proc.stderr)["status"], "ERROR")


if __name__ == "__main__":
    unittest.main()
