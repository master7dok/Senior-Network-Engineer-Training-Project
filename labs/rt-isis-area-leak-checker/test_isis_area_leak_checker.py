#!/usr/bin/env python3
"""Unit tests for IS-IS ISO NET, System-ID, Metric-Style, Overload & L2->L1 Leak Checker."""

from __future__ import annotations

import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import check_isis_area_leak as ci  # noqa: E402


def make_clean_isis() -> dict:
    """Create a compliant wide-metric IS-IS L1/L2 topology."""
    return {
        "metadata": {"site": "test-isis", "collected_utc": "2026-12-18T19:10:00Z"},
        "routers": [
            {
                "router_name": "core-l2",
                "net": "49.0001.1921.6800.1001.00",
                "level_capability": "level-2",
                "metric_style": "wide",
                "overload_bit_set": False,
                "overload_bit_mode": "none",
                "interfaces": [
                    {
                        "intf_name": "Gi0/0",
                        "peer_router": "abr-01",
                        "peer_intf": "Gi0/0",
                        "circuit_type": "level-2",
                        "network_type": "point-to-point",
                        "clns_mtu": 9000,
                        "hello_interval_sec": 10,
                        "hello_multiplier": 3,
                        "adjacency_state": "Up",
                    }
                ],
                "route_leaking": [],
            },
            {
                "router_name": "abr-01",
                "net": "49.0010.1921.6800.1002.00",
                "level_capability": "level-1-2",
                "metric_style": "wide",
                "overload_bit_set": False,
                "overload_bit_mode": "none",
                "interfaces": [
                    {
                        "intf_name": "Gi0/0",
                        "peer_router": "core-l2",
                        "peer_intf": "Gi0/0",
                        "circuit_type": "level-2",
                        "network_type": "point-to-point",
                        "clns_mtu": 9000,
                        "hello_interval_sec": 10,
                        "hello_multiplier": 3,
                        "adjacency_state": "Up",
                    },
                    {
                        "intf_name": "Gi0/1",
                        "peer_router": "l1-leaf",
                        "peer_intf": "Gi0/1",
                        "circuit_type": "level-1",
                        "network_type": "point-to-point",
                        "clns_mtu": 1500,
                        "hello_interval_sec": 10,
                        "hello_multiplier": 3,
                        "adjacency_state": "Up",
                    },
                ],
                "route_leaking": [
                    {
                        "prefix": "10.255.0.0/24",
                        "source_level": "L2",
                        "target_level": "L1",
                        "up_down_bit_set": True,
                        "leaked_back_to_l2": False,
                        "filter_policy_name": "RM-L2-TO-L1-LOOPBACKS",
                    }
                ],
            },
            {
                "router_name": "l1-leaf",
                "net": "49.0010.1921.6800.1003.00",
                "level_capability": "level-1",
                "metric_style": "wide",
                "overload_bit_set": False,
                "overload_bit_mode": "none",
                "interfaces": [
                    {
                        "intf_name": "Gi0/1",
                        "peer_router": "abr-01",
                        "peer_intf": "Gi0/1",
                        "circuit_type": "level-1",
                        "network_type": "point-to-point",
                        "clns_mtu": 1500,
                        "hello_interval_sec": 10,
                        "hello_multiplier": 3,
                        "adjacency_state": "Up",
                    }
                ],
                "route_leaking": [],
            },
        ],
    }


class TestIsisAreaLeakChecker(unittest.TestCase):
    """Verify ISO NET parsing, System-ID uniqueness, wide metrics, DIS/P2P, overload, and Up/Down bit."""

    def test_clean_isis_domain_exits_zero(self) -> None:
        report = ci.check_isis_area_leak(make_clean_isis())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])

    def test_net_format_nsel_and_duplicate_system_id(self) -> None:
        doc = make_clean_isis()
        doc["routers"][0]["net"] = "49.0001.1921.6800.1001.01"  # bad NSEL
        doc["routers"][1]["net"] = "49.0010.1921.6800.1003.00"  # dup System-ID with l1-leaf!
        doc["routers"].append(
            {
                "router_name": "bad-net",
                "net": "not-an-nsap",
                "level_capability": "level-2",
                "metric_style": "wide",
                "interfaces": [],
                "route_leaking": [],
            }
        )
        report = ci.check_isis_area_leak(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue(
            {
                "ISIS_INVALID_NET_NSEL_NOT_ZERO",
                "ISIS_DUPLICATE_SYSTEM_ID",
                "ISIS_MALFORMED_NET_FORMAT",
            }.issubset(cats)
        )

    def test_p2p_vs_broadcast_dis_mtu_and_level_mismatch(self) -> None:
        doc = make_clean_isis()
        doc["routers"][0]["interfaces"][0]["network_type"] = "broadcast"
        doc["routers"][0]["interfaces"][0]["clns_mtu"] = 1480
        doc["routers"][2]["interfaces"][0]["circuit_type"] = "level-2"  # vs abr Gi0/1 level-1!
        report = ci.check_isis_area_leak(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue(
            {
                "ISIS_P2P_VS_BROADCAST_DIS_MISMATCH",
                "ISIS_MTU_BELOW_1497",
                "ISIS_CLNS_MTU_MISMATCH",
                "ISIS_LEVEL_MISMATCH",
            }.issubset(cats)
        )

    def test_sticky_overload_bit_and_missing_up_down_bit_loop(self) -> None:
        doc = make_clean_isis()
        doc["routers"][0]["overload_bit_set"] = True
        doc["routers"][0]["overload_bit_mode"] = "sticky_permanent"
        doc["routers"][1]["route_leaking"][0]["up_down_bit_set"] = False
        doc["routers"][1]["route_leaking"][0]["leaked_back_to_l2"] = True
        doc["routers"][2]["metric_style"] = "narrow"

        report = ci.check_isis_area_leak(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue(
            {
                "ISIS_STICKY_OVERLOAD_BIT_ACTIVE",
                "ISIS_L2_TO_L1_MISSING_UP_DOWN_BIT",
                "ISIS_L2_L1_REDISTRIBUTION_LOOP_DETECTED",
                "ISIS_METRIC_STYLE_MISMATCH",
            }.issubset(cats)
        )

    def test_warnings_only_exit_one_transition_startup_overload_and_unfiltered_leak(self) -> None:
        doc = make_clean_isis()
        doc["routers"][0]["metric_style"] = "transition"
        doc["routers"][1]["metric_style"] = "transition"
        doc["routers"][2]["metric_style"] = "transition"
        doc["routers"][1]["overload_bit_set"] = True
        doc["routers"][1]["overload_bit_mode"] = "on_startup"
        doc["routers"][1]["uptime_sec"] = 30
        doc["routers"][1]["overload_on_startup_sec"] = 120
        doc["routers"][1]["route_leaking"][0]["filter_policy_name"] = ""

        report = ci.check_isis_area_leak(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        cats = {f.category for f in report.findings}
        self.assertTrue(
            {
                "ISIS_METRIC_STYLE_TRANSITION_LEFT_ACTIVE",
                "ISIS_STARTUP_OVERLOAD_WAIT_ACTIVE",
                "ISIS_UNFILTERED_L2_TO_L1_LEAK",
            }.issubset(cats)
        )

    def test_bundled_fixture_evaluates_clean_and_faulty_routers(self) -> None:
        doc = ci.load_input(LAB_DIR / "sample_input.json")
        report = ci.check_isis_area_leak(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue(
            {
                "ISIS_DUPLICATE_SYSTEM_ID",
                "ISIS_METRIC_STYLE_MISMATCH",
                "ISIS_STICKY_OVERLOAD_BIT_ACTIVE",
                "ISIS_P2P_VS_BROADCAST_DIS_MISMATCH",
                "ISIS_L2_TO_L1_MISSING_UP_DOWN_BIT",
            }.issubset(cats)
        )

    def test_invalid_inputs_and_cli_outputs(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text('{"routers":[{"router_name":"r1","net":"49.0001.1921.6800.1001.00","metric_style":"bogus"}]}', encoding="utf-8")
            with self.assertRaises(ci.IsisInputError):
                ci.load_input(bad)

            proc_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "check_isis_area_leak.py"), "--input", str(bad)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_bad.returncode, 2)

            out_md = Path(tmp) / "isis.md"
            proc_md = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "check_isis_area_leak.py"), "--format", "md", "--out", str(out_md)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_md.returncode, 2)
            self.assertIn("ISIS_L2_TO_L1_MISSING_UP_DOWN_BIT", out_md.read_text(encoding="utf-8"))

            clean = Path(tmp) / "clean.json"
            clean.write_text(json.dumps(make_clean_isis()), encoding="utf-8")
            proc_ok = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "check_isis_area_leak.py"), "--input", str(clean), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_ok.returncode, 0)
            self.assertEqual(json.loads(proc_ok.stdout)["status"], "HEALTHY")


if __name__ == "__main__":
    unittest.main()
