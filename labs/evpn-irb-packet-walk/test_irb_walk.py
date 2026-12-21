#!/usr/bin/env python3
"""Unit tests for evpn-irb-packet-walk."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import simulate_irb_walk  # noqa: E402


def _symmetric_ready_topology(mode: str = "symmetric") -> dict:
    return {
        "fabric_name": "TEST-EVPN",
        "mode": mode,
        "tenant_vrf": "VRF-A",
        "l3vni": 50001,
        "source": {
            "leaf": "leaf-1",
            "interface": "Eth1/1",
            "vlan": 10,
            "l2vni": 10010,
            "ip": "10.1.10.10",
            "mac": "02:00:00:00:10:10",
        },
        "destination": {
            "leaf": "leaf-2",
            "interface": "Eth1/2",
            "vlan": 20,
            "l2vni": 10020,
            "ip": "10.1.20.20",
            "mac": "02:00:00:00:20:20",
        },
        "leaves": [
            {
                "hostname": "leaf-1",
                "vtep_ip": "192.0.2.1",
                "nve_up": True,
                "rmac": "02:00:00:00:00:01",
                "l2vnis": {
                    "10010": {
                        "vlan": 10,
                        "vrf": "VRF-A",
                        "anycast_gw_mac": "02:00:00:ff:ff:01",
                        "svi_up": True,
                    }
                },
                "l3vnis": {
                    "50001": {
                        "vrf": "VRF-A",
                        "associate_vrf": True,
                        "vrf_route_installed": True,
                    }
                },
            },
            {
                "hostname": "leaf-2",
                "vtep_ip": "192.0.2.2",
                "nve_up": True,
                "rmac": "02:00:00:00:00:02",
                "l2vnis": {
                    "10020": {
                        "vlan": 20,
                        "vrf": "VRF-A",
                        "anycast_gw_mac": "02:00:00:ff:ff:01",
                        "svi_up": True,
                    }
                },
                "l3vnis": {
                    "50001": {
                        "vrf": "VRF-A",
                        "associate_vrf": True,
                        "vrf_route_installed": True,
                    }
                },
            },
        ],
    }


class TestIrbPacketWalk(unittest.TestCase):
    def test_symmetric_irb_passes_without_nonlocal_l2vnis(self) -> None:
        data = _symmetric_ready_topology("symmetric")
        report = simulate_irb_walk.simulate_irb_walk(data)
        self.assertEqual(report["status"], "PASS")
        walk = report["walks"]["symmetric"]
        self.assertTrue(walk["forward_path_ok"])
        self.assertTrue(walk["return_path_ready"])
        self.assertEqual(walk["encapsulation"]["vni_type"], "L3VNI")
        self.assertEqual(walk["encapsulation"]["vni"], 50001)
        self.assertEqual(walk["encapsulation"]["inner_src_mac"], "02:00:00:00:00:01")
        self.assertEqual(walk["encapsulation"]["inner_dst_mac"], "02:00:00:00:00:02")
        self.assertEqual(walk["encapsulation"]["outer_vtep_src"], "192.0.2.1")
        self.assertEqual(walk["encapsulation"]["outer_vtep_dst"], "192.0.2.2")

    def test_asymmetric_irb_passes_when_both_leaves_have_all_l2vnis(self) -> None:
        data = _symmetric_ready_topology("asymmetric")
        data["leaves"][0]["l2vnis"]["10020"] = {
            "vlan": 20,
            "vrf": "VRF-A",
            "anycast_gw_mac": "02:00:00:ff:ff:01",
            "svi_up": True,
        }
        data["leaves"][1]["l2vnis"]["10010"] = {
            "vlan": 10,
            "vrf": "VRF-A",
            "anycast_gw_mac": "02:00:00:ff:ff:01",
            "svi_up": True,
        }
        report = simulate_irb_walk.simulate_irb_walk(data)
        self.assertEqual(report["status"], "PASS")
        walk = report["walks"]["asymmetric"]
        self.assertEqual(walk["encapsulation"]["vni_type"], "L2VNI")
        self.assertEqual(walk["encapsulation"]["vni"], 10020)
        self.assertEqual(walk["encapsulation"]["inner_src_mac"], "02:00:00:ff:ff:01")
        self.assertEqual(walk["encapsulation"]["inner_dst_mac"], "02:00:00:00:20:20")
        self.assertTrue(walk["return_path_ready"])

    def test_asymmetric_fails_if_remote_leaf_lacks_dst_l2vni(self) -> None:
        data = _symmetric_ready_topology("asymmetric")
        # Give ingress leaf dst L2VNI, but remove dst L2VNI from remote leaf
        data["leaves"][0]["l2vnis"]["10020"] = {
            "vlan": 20,
            "vrf": "VRF-A",
            "anycast_gw_mac": "02:00:00:ff:ff:01",
            "svi_up": True,
        }
        del data["leaves"][1]["l2vnis"]["10020"]
        report = simulate_irb_walk.simulate_irb_walk(data)
        self.assertEqual(report["status"], "FAIL")
        codes = [f["code"] for f in report["walks"]["asymmetric"]["failures"]]
        self.assertIn("MISSING_REMOTE_L2VNI", codes)

    def test_asymmetric_warns_when_return_path_lacks_src_l2vni_on_remote_leaf(self) -> None:
        data = _symmetric_ready_topology("asymmetric")
        # Ingress leaf has both L2VNIs, remote leaf only has dst L2VNI 10020 (not 10010)
        data["leaves"][0]["l2vnis"]["10020"] = {
            "vlan": 20,
            "vrf": "VRF-A",
            "anycast_gw_mac": "02:00:00:ff:ff:01",
            "svi_up": True,
        }
        report = simulate_irb_walk.simulate_irb_walk(data)
        self.assertEqual(report["status"], "WARN")
        walk = report["walks"]["asymmetric"]
        self.assertTrue(walk["forward_path_ok"])
        self.assertFalse(walk["return_path_ready"])
        self.assertTrue(walk["return_path"]["issues"])

    def test_symmetric_fails_if_remote_leaf_lacks_associate_vrf(self) -> None:
        data = _symmetric_ready_topology("symmetric")
        data["leaves"][1]["l3vnis"]["50001"]["associate_vrf"] = False
        report = simulate_irb_walk.simulate_irb_walk(data)
        self.assertEqual(report["status"], "FAIL")
        codes = [f["code"] for f in report["walks"]["symmetric"]["failures"]]
        self.assertIn("MISSING_ASSOCIATE_VRF", codes)

    def test_symmetric_fails_if_remote_leaf_lacks_l3vni_or_rmac(self) -> None:
        data = _symmetric_ready_topology("symmetric")
        del data["leaves"][1]["l3vnis"]["50001"]
        data["leaves"][1]["rmac"] = ""
        report = simulate_irb_walk.simulate_irb_walk(data)
        self.assertEqual(report["status"], "FAIL")
        codes = [f["code"] for f in report["walks"]["symmetric"]["failures"]]
        self.assertIn("MISSING_REMOTE_L3VNI", codes)
        self.assertIn("MISSING_RMAC", codes)

    def test_same_leaf_irb_warns_no_vxlan_encap_and_dot_mac_normalization(self) -> None:
        data = _symmetric_ready_topology("symmetric")
        data["destination"]["leaf"] = "leaf-1"
        data["source"]["mac"] = "0200.0000.1010"
        data["leaves"][0]["l2vnis"]["10020"] = {
            "vlan": 20,
            "vrf": "VRF-A",
            "anycast_gw_mac": "0200.00ff.ff01",
            "svi_up": True,
        }
        report = simulate_irb_walk.simulate_irb_walk(data)
        self.assertEqual(report["status"], "WARN")
        walk = report["walks"]["symmetric"]
        self.assertFalse(walk["encapsulation"]["encapsulated"])
        self.assertEqual(walk["ingress"]["src_mac"], "02:00:00:00:10:10")
        self.assertEqual(walk["ingress"]["anycast_gw_mac"], "02:00:00:ff:ff:01")

    def test_invalid_inputs_raise_value_error(self) -> None:
        bad_mode = _symmetric_ready_topology("invalid-mode")
        with self.assertRaises(ValueError):
            simulate_irb_walk.simulate_irb_walk(bad_mode)

        bad_ip = _symmetric_ready_topology("symmetric")
        bad_ip["leaves"][0]["vtep_ip"] = "999.999.1.1"
        with self.assertRaises(ValueError):
            simulate_irb_walk.simulate_irb_walk(bad_ip)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "simulate_irb_walk.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        # sample_input.json runs both symmetric (PASS) and asymmetric (FAIL) on sparse-L2VNI topology
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        self.assertEqual(payload["walks"]["symmetric"]["status"], "PASS")
        self.assertEqual(payload["walks"]["asymmetric"]["status"], "FAIL")


if __name__ == "__main__":
    unittest.main()
