#!/usr/bin/env python3
"""Unit tests for aci-contract-matrix."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import evaluate_contract_matrix  # noqa: E402


def _clean_fixture() -> dict:
    return {
        "fabric": "DC-ALPHA-EUROFORGE",
        "vrfs": {
            "VRF-PROD": {"tenant": "TEN-PRODUCTION", "enforcement": "enforced", "pref_grp_enabled": True},
            "VRF-DEV": {"tenant": "TEN-DEVELOPMENT", "enforcement": "enforced", "pref_grp_enabled": False},
        },
        "epgs": {
            "EPG-WEB": {
                "tenant": "TEN-PRODUCTION",
                "app_profile": "AP-ERP-3TIER",
                "vrf": "VRF-PROD",
                "pref_grp_member": "exclude",
                "is_l3out_extepg": False,
                "consumes": ["CON-WEB-TO-APP"],
                "provides": [],
            },
            "EPG-APP": {
                "tenant": "TEN-PRODUCTION",
                "app_profile": "AP-ERP-3TIER",
                "vrf": "VRF-PROD",
                "pref_grp_member": "exclude",
                "is_l3out_extepg": False,
                "consumes": [],
                "provides": ["CON-WEB-TO-APP"],
            },
            "EPG-DEV-APP": {
                "tenant": "TEN-DEVELOPMENT",
                "app_profile": "AP-DEV-SANDBOX",
                "vrf": "VRF-DEV",
                "pref_grp_member": "exclude",
                "is_l3out_extepg": False,
                "consumes": ["CON-WEB-TO-APP"],
                "provides": [],
            },
        },
        "filters": {
            "FLT-HTTPS-8443": {
                "entries": [
                    {
                        "name": "tcp-8443",
                        "proto": "tcp",
                        "s_from_port": "unspecified",
                        "s_to_port": "unspecified",
                        "d_from_port": 8443,
                        "d_to_port": 8443,
                        "tcp_rules": ["est"],
                    }
                ]
            }
        },
        "contracts": {
            "CON-WEB-TO-APP": {
                "tenant": "TEN-PRODUCTION",
                "scope": "context",
                "subjects": [
                    {
                        "name": "SUBJ-8443",
                        "apply_both_directions": True,
                        "reverse_filter_ports": True,
                        "filters": ["FLT-HTTPS-8443"],
                    }
                ],
            }
        },
        "queries": [
            {
                "query_id": "Q1",
                "consumer_epg": "EPG-WEB",
                "provider_epg": "EPG-APP",
                "proto": "tcp",
                "src_port": 51000,
                "dst_port": 8443,
                "direction": "forward",
            }
        ],
    }


class TestAciContractMatrix(unittest.TestCase):
    def test_bidirectional_contract_permitted_with_reachability_warning(self) -> None:
        data = _clean_fixture()
        data["queries"].append(
            {
                "query_id": "Q2-REV",
                "consumer_epg": "EPG-WEB",
                "provider_epg": "EPG-APP",
                "proto": "tcp",
                "src_port": 8443,
                "dst_port": 51000,
                "tcp_flags": ["ack"],
                "direction": "reverse",
            }
        )
        report = evaluate_contract_matrix.evaluate_contract_matrix(data)
        self.assertEqual(report["status"], "PASS")
        self.assertIn("does NOT guarantee end-to-end reachability", report["policy_reachability_warning"])
        for ev in report["evaluations"]:
            self.assertEqual(ev["verdict"], "POLICY_PERMITTED")
            self.assertIn("does NOT guarantee end-to-end reachability", ev["policy_note"])

    def test_reverse_filter_ports_false_denies_return_traffic(self) -> None:
        data = _clean_fixture()
        data["contracts"]["CON-WEB-TO-APP"]["subjects"][0]["reverse_filter_ports"] = False
        data["queries"] = [
            {
                "query_id": "Q-REV-DROP",
                "consumer_epg": "EPG-WEB",
                "provider_epg": "EPG-APP",
                "proto": "tcp",
                "src_port": 8443,
                "dst_port": 51000,
                "direction": "reverse",
            }
        ]
        report = evaluate_contract_matrix.evaluate_contract_matrix(data)
        self.assertEqual(report["evaluations"][0]["verdict"], "POLICY_DENIED")

    def test_vrf_unenforced_and_preferred_group_permit_without_contract(self) -> None:
        data = _clean_fixture()
        data["epgs"]["EPG-WEB"]["consumes"] = []
        data["epgs"]["EPG-WEB"]["pref_grp_member"] = "include"
        data["epgs"]["EPG-APP"]["pref_grp_member"] = "include"
        report = evaluate_contract_matrix.evaluate_contract_matrix(data)
        self.assertEqual(report["evaluations"][0]["verdict"], "POLICY_PERMITTED")
        self.assertEqual(report["evaluations"][0]["matched_contract"], "VRF_PREFERRED_GROUP")

        data2 = _clean_fixture()
        data2["vrfs"]["VRF-PROD"]["enforcement"] = "unenforced"
        data2["vrfs"]["VRF-PROD"]["pref_grp_enabled"] = False
        data2["epgs"]["EPG-WEB"]["consumes"] = []
        report2 = evaluate_contract_matrix.evaluate_contract_matrix(data2)
        self.assertEqual(report2["evaluations"][0]["verdict"], "POLICY_PERMITTED")
        self.assertEqual(report2["evaluations"][0]["matched_contract"], "VRF_UNENFORCED")

    def test_context_scope_denies_cross_vrf_while_global_permits(self) -> None:
        data = _clean_fixture()
        data["queries"] = [
            {
                "query_id": "Q-CROSS-VRF",
                "consumer_epg": "EPG-DEV-APP",
                "provider_epg": "EPG-APP",
                "proto": "tcp",
                "src_port": 52000,
                "dst_port": 8443,
                "direction": "forward",
            }
        ]
        report_denied = evaluate_contract_matrix.evaluate_contract_matrix(data)
        self.assertEqual(report_denied["evaluations"][0]["verdict"], "POLICY_DENIED")

        data["contracts"]["CON-WEB-TO-APP"]["scope"] = "global"
        report_global = evaluate_contract_matrix.evaluate_contract_matrix(data)
        self.assertEqual(report_global["evaluations"][0]["verdict"], "POLICY_PERMITTED")

    def test_unsupported_combinations_return_unsupported_combination(self) -> None:
        data = _clean_fixture()
        data["filters"]["FLT-HTTPS-8443"]["entries"][0]["proto"] = "udp"
        report = evaluate_contract_matrix.evaluate_contract_matrix(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["evaluations"][0]["verdict"], "UNSUPPORTED_COMBINATION")

        data2 = _clean_fixture()
        data2["contracts"]["CON-WEB-TO-APP"]["subjects"][0]["apply_both_directions"] = False
        data2["contracts"]["CON-WEB-TO-APP"]["subjects"][0]["reverse_filter_ports"] = True
        report2 = evaluate_contract_matrix.evaluate_contract_matrix(data2)
        self.assertEqual(report2["evaluations"][0]["verdict"], "UNSUPPORTED_COMBINATION")

    def test_missing_telemetry_returns_insufficient_evidence_warn(self) -> None:
        data = _clean_fixture()
        data["vrfs"]["VRF-PROD"]["enforcement"] = None
        report = evaluate_contract_matrix.evaluate_contract_matrix(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["evaluations"][0]["verdict"], "INSUFFICIENT_EVIDENCE")

    def test_tcp_established_denies_unsolicited_syn_on_reverse_direction(self) -> None:
        data = _clean_fixture()
        data["queries"] = [
            {
                "query_id": "Q-REV-SYN",
                "consumer_epg": "EPG-WEB",
                "provider_epg": "EPG-APP",
                "proto": "tcp",
                "src_port": 8443,
                "dst_port": 51000,
                "tcp_flags": ["syn"],
                "direction": "reverse",
            }
        ]
        report = evaluate_contract_matrix.evaluate_contract_matrix(data)
        self.assertEqual(report["evaluations"][0]["verdict"], "POLICY_DENIED")

    def test_boundary_invalid_port_raises_value_error(self) -> None:
        bad = _clean_fixture()
        bad["queries"][0]["dst_port"] = 70000
        with self.assertRaises(ValueError):
            evaluate_contract_matrix.evaluate_contract_matrix(bad)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "evaluate_contract_matrix.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["summary"]["queries_evaluated"], 6)
        self.assertEqual(payload["summary"]["verdict_counts"]["POLICY_PERMITTED"], 2)
        self.assertEqual(payload["summary"]["verdict_counts"]["POLICY_DENIED"], 2)
        self.assertEqual(payload["summary"]["verdict_counts"]["INSUFFICIENT_EVIDENCE"], 1)
        self.assertEqual(payload["summary"]["verdict_counts"]["UNSUPPORTED_COMBINATION"], 1)


if __name__ == "__main__":
    unittest.main()
