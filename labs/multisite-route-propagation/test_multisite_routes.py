#!/usr/bin/env python3
"""Unit tests for multisite-route-propagation."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import trace_multisite_routes  # noqa: E402


def _clean_fixture() -> dict:
    return {
        "msd_fabric": "MSD-EUROFORGE",
        "ndfc_cluster": "ND-CLUSTER-01",
        "sites": [
            {
                "site_id": "FAB-ALPHA",
                "bgw_vip": "10.255.1.100",
                "reachable_next_hops": ["10.255.2.100"],
            },
            {
                "site_id": "FAB-BETA",
                "bgw_vip": "10.255.2.100",
                "reachable_next_hops": ["10.255.1.100"],
            },
        ],
        "route_traces": [
            {
                "trace_id": "T-CLEAN",
                "tenant": "TENANT-ERP",
                "vrf": "TENANT-ERP",
                "route_type": "type-5",
                "prefix": "10.10.10.0/24",
                "l3vni": 50100,
                "source_site": "FAB-ALPHA",
                "target_site": "FAB-BETA",
                "stages": {
                    "local": {"present": True},
                    "bgw_reorigination": {"reoriginated": True, "bgw_vip": "10.255.1.100", "dci_peer_up": True},
                    "remote_bgp": {
                        "received": True,
                        "received_next_hop": "10.255.1.100",
                        "received_rts": ["65100:50100"],
                        "as_path_loop_blocked": False,
                    },
                    "vrf_import": {
                        "imported": True,
                        "target_vrf_import_rts": ["65100:50100"],
                        "target_l3vni": 50100,
                    },
                    "fib": {
                        "installed": True,
                        "resolved_next_hop": "10.255.1.100",
                        "next_hop_reachable": True,
                        "encap_vni": 50100,
                    },
                },
            }
        ],
    }


class TestMultisiteRoutePropagation(unittest.TestCase):
    def test_clean_five_stage_propagation_passes(self) -> None:
        report = trace_multisite_routes.trace_multisite_routes(_clean_fixture())
        self.assertEqual(report["status"], "PASS")
        trace = report["traces"][0]
        self.assertEqual(trace["highest_verified_stage"], "INSTALLED_IN_FIB")
        self.assertTrue(trace["forwarding_usable"])
        self.assertEqual(trace["verdict"], "INSTALLED_IN_FIB")

    def test_bgp_received_and_imported_without_fib_is_unusable(self) -> None:
        data = _clean_fixture()
        data["route_traces"][0]["stages"]["fib"] = {
            "installed": False,
            "resolved_next_hop": "10.255.1.250",
            "next_hop_reachable": False,
            "encap_vni": 50100,
        }
        report = trace_multisite_routes.trace_multisite_routes(data)
        self.assertEqual(report["status"], "FAIL")
        trace = report["traces"][0]
        self.assertTrue(trace["bgp_route_present"])
        self.assertEqual(trace["highest_verified_stage"], "IMPORTED")
        self.assertFalse(trace["forwarding_usable"])
        self.assertEqual(trace["verdict"], "UNUSABLE")
        self.assertEqual(report["summary"]["bgp_present_but_not_usable_count"], 1)

    def test_bgp_received_but_rt_mismatch_prevents_import(self) -> None:
        data = _clean_fixture()
        data["route_traces"][0]["stages"]["vrf_import"]["imported"] = False
        data["route_traces"][0]["stages"]["vrf_import"]["target_vrf_import_rts"] = ["65100:99999"]
        data["route_traces"][0]["stages"]["fib"]["installed"] = False
        report = trace_multisite_routes.trace_multisite_routes(data)
        self.assertEqual(report["status"], "FAIL")
        trace = report["traces"][0]
        self.assertTrue(trace["bgp_route_present"])
        self.assertEqual(trace["highest_verified_stage"], "RECEIVED")
        self.assertFalse(trace["forwarding_usable"])
        self.assertEqual(trace["verdict"], "UNUSABLE")

    def test_bgw_reorigination_failure_stops_at_locally_available(self) -> None:
        data = _clean_fixture()
        data["route_traces"][0]["stages"]["bgw_reorigination"]["reoriginated"] = False
        data["route_traces"][0]["stages"]["remote_bgp"] = {"received": False}
        data["route_traces"][0]["stages"]["vrf_import"] = {"imported": False}
        data["route_traces"][0]["stages"]["fib"] = {"installed": False}
        report = trace_multisite_routes.trace_multisite_routes(data)
        self.assertEqual(report["status"], "FAIL")
        trace = report["traces"][0]
        self.assertEqual(trace["highest_verified_stage"], "LOCALLY_AVAILABLE")
        self.assertFalse(trace["bgp_route_present"])
        self.assertEqual(trace["verdict"], "UNUSABLE")

    def test_missing_fib_evidence_returns_insufficient_evidence_warn(self) -> None:
        data = _clean_fixture()
        data["route_traces"][0]["stages"]["fib"] = {
            "installed": None,
            "resolved_next_hop": "10.255.1.100",
            "next_hop_reachable": None,
        }
        report = trace_multisite_routes.trace_multisite_routes(data)
        self.assertEqual(report["status"], "WARN")
        trace = report["traces"][0]
        self.assertEqual(trace["highest_verified_stage"], "IMPORTED")
        self.assertFalse(trace["forwarding_usable"])
        self.assertEqual(trace["verdict"], "INSUFFICIENT_EVIDENCE")

    def test_contradictory_fib_without_bgp_reception_fails_as_insufficient_evidence(self) -> None:
        data = _clean_fixture()
        data["route_traces"][0]["stages"]["remote_bgp"] = {"received": False}
        data["route_traces"][0]["stages"]["vrf_import"] = {"imported": False}
        report = trace_multisite_routes.trace_multisite_routes(data)
        self.assertEqual(report["status"], "FAIL")
        trace = report["traces"][0]
        self.assertEqual(trace["verdict"], "INSUFFICIENT_EVIDENCE")
        self.assertGreater(len(trace["contradictions"]), 0)
        self.assertEqual(report["summary"]["contradiction_count"], 1)

    def test_boundary_type2_vni_mismatch_and_invalid_inputs(self) -> None:
        data = _clean_fixture()
        data["route_traces"][0]["route_type"] = "type-2"
        data["route_traces"][0]["prefix"] = "10.10.11.25"
        data["route_traces"][0]["l2vni"] = 10110
        data["route_traces"][0]["stages"]["fib"]["encap_vni"] = 10999
        report = trace_multisite_routes.trace_multisite_routes(data)
        self.assertEqual(report["traces"][0]["verdict"], "UNUSABLE")

        bad = _clean_fixture()
        bad["route_traces"][0]["route_type"] = "type-2"
        with self.assertRaises(ValueError):
            trace_multisite_routes.trace_multisite_routes(bad)

        same_site = _clean_fixture()
        same_site["route_traces"][0]["target_site"] = "FAB-ALPHA"
        with self.assertRaises(ValueError):
            trace_multisite_routes.trace_multisite_routes(same_site)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "trace_multisite_routes.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["msd_fabric"], "MSD-EUROFORGE")
        self.assertEqual(payload["summary"]["verdict_counts"]["INSTALLED_IN_FIB"], 2)
        self.assertEqual(payload["summary"]["verdict_counts"]["UNUSABLE"], 3)
        self.assertEqual(payload["summary"]["verdict_counts"]["INSUFFICIENT_EVIDENCE"], 2)
        self.assertEqual(payload["summary"]["bgp_present_but_not_usable_count"], 3)


if __name__ == "__main__":
    unittest.main()
