#!/usr/bin/env python3
"""Unit tests for multisite-return-path."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import verify_return_path  # noqa: E402


def _clean_fixture() -> dict:
    return {
        "msd_fabric": "MSD-EUROFORGE",
        "ndfc_cluster": "ND-CLUSTER-01",
        "firewalls": [
            {"fw_id": "FW-ALPHA-HA", "site": "FAB-ALPHA", "stateful": True, "state_sync_peers": []},
            {"fw_id": "FW-BETA-HA", "site": "FAB-BETA", "stateful": True, "state_sync_peers": []},
        ],
        "sites": [
            {
                "site_id": "FAB-ALPHA",
                "bgw_node": "ALPHA-BGW",
                "bgw_vip": "10.255.1.100",
                "vrf_type5_routes": {
                    "TENANT-ERP": [
                        {
                            "prefix": "10.10.20.0/24",
                            "next_hop": "10.255.2.100",
                            "egress_bgw": "ALPHA-BGW",
                            "via_firewall": None,
                            "fib_installed": True,
                            "next_hop_reachable": True,
                        }
                    ]
                },
            },
            {
                "site_id": "FAB-BETA",
                "bgw_node": "BETA-BGW",
                "bgw_vip": "10.255.2.100",
                "vrf_type5_routes": {
                    "TENANT-ERP": [
                        {
                            "prefix": "10.10.10.0/24",
                            "next_hop": "10.255.1.100",
                            "egress_bgw": "BETA-BGW",
                            "via_firewall": None,
                            "fib_installed": True,
                            "next_hop_reachable": True,
                        }
                    ]
                },
            },
        ],
        "flows": [
            {
                "flow_id": "F-SYM",
                "tenant": "TENANT-ERP",
                "src_site": "FAB-ALPHA",
                "src_vrf": "TENANT-ERP",
                "src_prefix": "10.10.10.10/32",
                "dst_site": "FAB-BETA",
                "dst_vrf": "TENANT-ERP",
                "dst_prefix": "10.10.20.20/32",
                "stateful_required": True,
            }
        ],
    }


class TestMultisiteReturnPath(unittest.TestCase):
    def test_symmetric_intra_vrf_passes(self) -> None:
        report = verify_return_path.verify_return_path(_clean_fixture())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["flow_results"][0]["verdict"], "SYMMETRIC_OK")

    def test_forward_alpha_bgw_return_fw_beta_asymmetric_drop(self) -> None:
        data = _clean_fixture()
        data["sites"][0]["vrf_type5_routes"]["TENANT-ERP"][0]["via_firewall"] = "FW-ALPHA-HA"
        data["sites"][1]["vrf_type5_routes"]["TENANT-ERP"][0]["via_firewall"] = "FW-BETA-HA"
        report = verify_return_path.verify_return_path(data)
        self.assertEqual(report["status"], "FAIL")
        res = report["flow_results"][0]
        self.assertEqual(res["verdict"], "ASYMMETRIC_FIREWALL_DROP")
        self.assertEqual(res["forward_path"]["egress_bgw"], "ALPHA-BGW")
        self.assertEqual(res["forward_path"]["via_firewall"], "FW-ALPHA-HA")
        self.assertEqual(res["return_path"]["via_firewall"], "FW-BETA-HA")

    def test_lpm_prefers_more_specific_asymmetric_fw_beta_route(self) -> None:
        data = _clean_fixture()
        data["sites"][0]["vrf_type5_routes"]["TENANT-ERP"][0]["via_firewall"] = "FW-ALPHA-HA"
        # Broad /16 points via FW-ALPHA-HA, but specific /24 leaks via FW-BETA-HA
        data["sites"][1]["vrf_type5_routes"]["TENANT-ERP"] = [
            {
                "prefix": "10.10.0.0/16",
                "next_hop": "10.255.1.100",
                "via_firewall": "FW-ALPHA-HA",
                "fib_installed": True,
                "next_hop_reachable": True,
                "local_pref": 200,
            },
            {
                "prefix": "10.10.10.0/24",
                "next_hop": "10.100.2.10",
                "via_firewall": "FW-BETA-HA",
                "fib_installed": True,
                "next_hop_reachable": True,
                "local_pref": 50,
            },
        ]
        report = verify_return_path.verify_return_path(data)
        self.assertEqual(report["flow_results"][0]["verdict"], "ASYMMETRIC_FIREWALL_DROP")
        self.assertEqual(report["flow_results"][0]["return_path"]["matched_prefix"], "10.10.10.0/24")

    def test_missing_reverse_type5_route_fails(self) -> None:
        data = _clean_fixture()
        data["sites"][1]["vrf_type5_routes"]["TENANT-ERP"] = []
        report = verify_return_path.verify_return_path(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["flow_results"][0]["verdict"], "MISSING_REVERSE_TYPE5")

    def test_reverse_type5_in_bgp_without_fib_usability_fails(self) -> None:
        data = _clean_fixture()
        data["sites"][1]["vrf_type5_routes"]["TENANT-ERP"][0]["fib_installed"] = False
        report = verify_return_path.verify_return_path(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["flow_results"][0]["verdict"], "RETURN_PATH_UNUSABLE")

    def test_symmetric_trombone_warns_and_synced_fws_pass(self) -> None:
        data = _clean_fixture()
        data["sites"][0]["vrf_type5_routes"]["TENANT-ERP"][0]["via_firewall"] = "FW-ALPHA-HA"
        data["sites"][1]["vrf_type5_routes"]["TENANT-ERP"][0]["via_firewall"] = "FW-ALPHA-HA"
        report = verify_return_path.verify_return_path(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["flow_results"][0]["verdict"], "SYMMETRIC_TROMBONE")

        # Now test synced HA firewalls across sites
        data["sites"][1]["vrf_type5_routes"]["TENANT-ERP"][0]["via_firewall"] = "FW-BETA-HA"
        data["firewalls"][0]["state_sync_peers"] = ["FW-BETA-HA"]
        data["firewalls"][1]["state_sync_peers"] = ["FW-ALPHA-HA"]
        report_synced = verify_return_path.verify_return_path(data)
        self.assertEqual(report_synced["status"], "PASS")
        self.assertEqual(report_synced["flow_results"][0]["verdict"], "SYMMETRIC_OK")

    def test_missing_and_contradictory_evidence_handled(self) -> None:
        missing = _clean_fixture()
        missing["sites"][1]["vrf_type5_routes"]["TENANT-ERP"][0]["fib_installed"] = None
        report_warn = verify_return_path.verify_return_path(missing)
        self.assertEqual(report_warn["status"], "WARN")
        self.assertEqual(report_warn["flow_results"][0]["verdict"], "INSUFFICIENT_EVIDENCE")

        contra = _clean_fixture()
        contra["sites"][0]["vrf_type5_routes"]["TENANT-ERP"][0]["via_firewall"] = "FW-ALPHA-HA"
        contra["flows"][0]["observed_forward_fw"] = "FW-BETA-HA"
        report_contra = verify_return_path.verify_return_path(contra)
        self.assertEqual(report_contra["status"], "FAIL")
        self.assertEqual(report_contra["flow_results"][0]["verdict"], "INSUFFICIENT_EVIDENCE")
        self.assertGreater(len(report_contra["flow_results"][0]["contradictions"]), 0)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "verify_return_path.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        verdicts = {r["flow_id"]: r["verdict"] for r in payload["flow_results"]}
        self.assertEqual(verdicts["FLOW-ERP-SHARED-ASYM-FW"], "ASYMMETRIC_FIREWALL_DROP")
        self.assertEqual(verdicts["FLOW-OTWMS-MISSING-REV-T5"], "MISSING_REVERSE_TYPE5")
        self.assertEqual(verdicts["FLOW-ERP-INTRA-VRF-SYMMETRIC"], "SYMMETRIC_OK")
        self.assertEqual(verdicts["FLOW-SHARED-TROMBONE-WARN"], "SYMMETRIC_TROMBONE")


if __name__ == "__main__":
    unittest.main()
