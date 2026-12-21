#!/usr/bin/env python3
"""Unit tests for evpn-route-interpreter."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import interpret_evpn_routes  # noqa: E402


def _clean_all_five_types() -> dict:
    return {
        "node_name": "leaf-01",
        "local_import_rts": ["65001:10010", "65001:50001", "65001:1"],
        "reachable_vtep_nexthops": ["10.255.0.2", "10.255.0.3"],
        "configured_l2vnis": [10010],
        "configured_l3vnis": [50001],
        "routes": [
            {
                "route_id": "T1", "route_type": 1, "rd": "10.255.0.2:10010",
                "esi": "00:11:22:33:44:55:66:77:88:99", "eth_tag": 0,
                "rt": ["65001:10010"], "encap": 8, "next_hop": "10.255.0.2",
            },
            {
                "route_id": "T2", "route_type": 2, "rd": "10.255.0.2:10010",
                "esi": "00:00:00:00:00:00:00:00:00:00", "eth_tag": 0,
                "mac": "02:11:22:33:44:55", "l2vni": 10010,
                "rt": ["65001:10010"], "encap": 8, "next_hop": "10.255.0.2", "seq": 0,
            },
            {
                "route_id": "T3", "route_type": 3, "rd": "10.255.0.2:10010",
                "eth_tag": 0, "originating_ip": "10.255.0.2", "l2vni": 10010,
                "rt": ["65001:10010"], "encap": 8, "next_hop": "10.255.0.2",
            },
            {
                "route_id": "T4", "route_type": 4, "rd": "10.255.0.2:1",
                "esi": "00:11:22:33:44:55:66:77:88:99", "originating_ip": "10.255.0.2",
                "rt": ["65001:1"], "encap": 8, "next_hop": "10.255.0.2",
            },
            {
                "route_id": "T5", "route_type": 5, "rd": "10.255.0.2:50001",
                "eth_tag": 0, "ip_prefix": "192.0.2.0/24", "l3vni": 50001,
                "rmac": "02:00:00:00:02:02", "rt": ["65001:50001"],
                "encap": 8, "next_hop": "10.255.0.2",
            },
        ],
    }


class TestEvpnRouteInterpreter(unittest.TestCase):
    def test_all_five_route_types_pass_when_valid_and_usable(self) -> None:
        report = interpret_evpn_routes.interpret_evpn_routes(_clean_all_five_types())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["bgp_received_count"], 5)
        self.assertEqual(report["summary"]["fib_usable_count"], 5)
        self.assertEqual(report["summary"]["bgp_received_but_not_fib_usable"], 0)

    def test_unreachable_nexthop_separates_bgp_receipt_from_fib_usability(self) -> None:
        data = _clean_all_five_types()
        data["routes"][2]["next_hop"] = "10.255.0.250"
        report = interpret_evpn_routes.interpret_evpn_routes(data)
        self.assertEqual(report["status"], "FAIL")
        t3 = report["routes"][2]
        self.assertTrue(t3["bgp_received"])
        self.assertFalse(t3["fib_usable"])
        self.assertEqual(t3["status"], "SUPPRESSED")
        self.assertEqual(t3["issues"][0]["code"], "UNREACHABLE_NEXTHOP")

    def test_type5_missing_l3vni_or_rmac_flagged(self) -> None:
        data = _clean_all_five_types()
        del data["routes"][4]["l3vni"]
        del data["routes"][4]["rmac"]
        report = interpret_evpn_routes.interpret_evpn_routes(data)
        self.assertEqual(report["status"], "FAIL")
        t5 = report["routes"][4]
        self.assertTrue(t5["bgp_received"])
        self.assertFalse(t5["fib_usable"])
        self.assertEqual([i["code"] for i in t5["issues"]], ["MISSING_L3VNI", "MISSING_L3VNI"])

    def test_mac_mobility_stale_seq_warns_and_suppresses_older_route(self) -> None:
        data = _clean_all_five_types()
        data["routes"] = [
            data["routes"][1],
            {
                **data["routes"][1],
                "route_id": "T2-MOVED",
                "rd": "10.255.0.3:10010",
                "next_hop": "10.255.0.3",
                "seq": 3,
            },
        ]
        report = interpret_evpn_routes.interpret_evpn_routes(data)
        self.assertEqual(report["status"], "WARN")
        self.assertFalse(report["routes"][0]["fib_usable"])
        self.assertTrue(report["routes"][1]["fib_usable"])
        self.assertEqual(report["routes"][0]["issues"][0]["code"], "STALE_MOBILITY_SEQ")

    def test_duplicate_mac_same_seq_fails_unless_same_nonzero_esi(self) -> None:
        conflict = _clean_all_five_types()
        conflict["routes"] = [
            conflict["routes"][1],
            {
                **conflict["routes"][1],
                "route_id": "T2-CONFLICT",
                "rd": "10.255.0.3:10010",
                "next_hop": "10.255.0.3",
                "seq": 0,
            },
        ]
        rep_fail = interpret_evpn_routes.interpret_evpn_routes(conflict)
        self.assertEqual(rep_fail["status"], "FAIL")
        self.assertEqual(rep_fail["routes"][0]["issues"][0]["code"], "DUPLICATE_MAC_MOBILITY")

        esi_aa = _clean_all_five_types()
        esi_aa["routes"] = [
            {**esi_aa["routes"][1], "esi": "00:aa:bb:cc:dd:ee:ff:00:11:22"},
            {
                **esi_aa["routes"][1],
                "route_id": "T2-ESI-PEER",
                "rd": "10.255.0.3:10010",
                "esi": "00:aa:bb:cc:dd:ee:ff:00:11:22",
                "next_hop": "10.255.0.3",
            },
        ]
        rep_pass = interpret_evpn_routes.interpret_evpn_routes(esi_aa)
        self.assertEqual(rep_pass["status"], "PASS")

    def test_non_vxlan_encap_and_incomplete_nlri_fail(self) -> None:
        data = _clean_all_five_types()
        data["routes"][0]["encap"] = 10  # Not Encap=8 (VXLAN)
        del data["routes"][1]["mac"]
        report = interpret_evpn_routes.interpret_evpn_routes(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["routes"][0]["issues"][0]["code"], "UNSUPPORTED_ENCAP")
        self.assertFalse(report["routes"][1]["bgp_received"])
        self.assertEqual(report["routes"][1]["status"], "INVALID")

    def test_invalid_route_type_raises_value_error(self) -> None:
        data = _clean_all_five_types()
        data["routes"][0]["route_type"] = 9
        with self.assertRaises(ValueError):
            interpret_evpn_routes.interpret_evpn_routes(data)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "interpret_evpn_routes.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        self.assertEqual(payload["summary"]["routes_evaluated"], 7)
        self.assertEqual(payload["summary"]["bgp_received_count"], 6)
        self.assertEqual(payload["summary"]["fib_usable_count"], 3)
        self.assertEqual(payload["summary"]["bgp_received_but_not_fib_usable"], 3)


if __name__ == "__main__":
    unittest.main()
