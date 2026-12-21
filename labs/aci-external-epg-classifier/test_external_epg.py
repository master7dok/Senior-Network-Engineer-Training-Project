#!/usr/bin/env python3
"""Unit tests for aci-external-epg-classifier."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import classify_external_epg  # noqa: E402


def _clean_ext_epg_fixture() -> dict:
    return {
        "tenant": "TEN-PRODUCTION",
        "vrf": "VRF-PROD",
        "l3out": "L3OUT-WAN-BGP",
        "contracts": [
            {
                "name": "CON-WAN-TO-WEB",
                "scope": "context",
                "consumers": ["EXTEPG-CORP-WAN"],
                "providers": ["EPG-WEB"],
                "filters": ["TCP-443"],
            }
        ],
        "external_epgs": [
            {
                "name": "EXTEPG-CORP-WAN",
                "pcTag": 16386,
                "subnets": [
                    {"cidr": "172.16.0.0/12", "scopes": ["import-security", "import-rtctrl"]},
                ],
                "consumed_contracts": ["CON-WAN-TO-WEB"],
                "provided_contracts": [],
            }
        ],
        "test_flows": [
            {
                "flow_id": "F1",
                "src_ip": "172.16.5.20",
                "dst_ip": "10.101.1.10",
                "direction": "inbound",
                "target_epg": "EPG-WEB",
                "expected_ext_epg": "EXTEPG-CORP-WAN",
            }
        ],
    }


class TestAciExternalEpgClassifier(unittest.TestCase):
    def test_clean_lpm_with_valid_contract_passes(self) -> None:
        report = classify_external_epg.classify_external_epg(_clean_ext_epg_fixture())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["flows"][0]["classified_ext_epg"], "EXTEPG-CORP-WAN")
        self.assertEqual(report["flows"][0]["verdict"], "PERMIT")

    def test_lpm_selects_slash25_over_default_route(self) -> None:
        data = _clean_ext_epg_fixture()
        data["external_epgs"][0]["subnets"] = [{"cidr": "0.0.0.0/0", "scopes": ["import-security"]}]
        data["contracts"].append(
            {
                "name": "CON-DMZ-TO-WEB",
                "scope": "context",
                "consumers": ["EXTEPG-DMZ"],
                "providers": ["EPG-WEB"],
                "filters": ["TCP-443"],
            }
        )
        data["external_epgs"].append(
            {
                "name": "EXTEPG-DMZ",
                "pcTag": 16387,
                "subnets": [{"cidr": "172.16.10.0/25", "scopes": ["import-security"]}],
                "consumed_contracts": ["CON-DMZ-TO-WEB"],
                "provided_contracts": [],
            }
        )
        data["test_flows"][0]["src_ip"] = "172.16.10.50"
        data["test_flows"][0]["expected_ext_epg"] = "EXTEPG-DMZ"
        report = classify_external_epg.classify_external_epg(data)
        self.assertEqual(report["status"], "WARN")  # shadow overlap warning, flow permitted
        self.assertEqual(report["flows"][0]["classified_ext_epg"], "EXTEPG-DMZ")
        self.assertEqual(report["flows"][0]["matched_cidr"], "172.16.10.0/25")
        self.assertEqual(report["flows"][0]["verdict"], "PERMIT")

    def test_route_control_only_subnet_does_not_classify_traffic(self) -> None:
        data = _clean_ext_epg_fixture()
        data["external_epgs"][0]["subnets"][0]["scopes"] = ["export-rtctrl"]
        report = classify_external_epg.classify_external_epg(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["flows"][0]["verdict"], "UNCLASSIFIED_DROP")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("UNCLASSIFIABLE_EXTEPG", codes)
        self.assertIn("UNCLASSIFIED_TRAFFIC", codes)

    def test_route_ctrl_slash25_falls_back_to_default_route_extepg(self) -> None:
        data = _clean_ext_epg_fixture()
        data["external_epgs"][0]["subnets"] = [{"cidr": "0.0.0.0/0", "scopes": ["import-security"]}]
        data["external_epgs"].append(
            {
                "name": "EXTEPG-PARTNER",
                "subnets": [{"cidr": "172.16.20.0/25", "scopes": ["export-rtctrl"]}],
                "consumed_contracts": ["CON-WAN-TO-WEB"],
                "provided_contracts": [],
            }
        )
        data["test_flows"][0]["src_ip"] = "172.16.20.10"
        data["test_flows"][0]["expected_ext_epg"] = "EXTEPG-PARTNER"
        report = classify_external_epg.classify_external_epg(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["flows"][0]["classified_ext_epg"], "EXTEPG-CORP-WAN")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("ROUTE_CTRL_SHADOW_FALLBACK", codes)
        self.assertIn("EXPECTED_EXTEPG_MISMATCH", codes)

    def test_duplicate_import_security_cidr_across_extepgs_fails(self) -> None:
        data = _clean_ext_epg_fixture()
        data["external_epgs"].append(
            {
                "name": "EXTEPG-DUP",
                "subnets": [{"cidr": "172.16.0.0/12", "scopes": ["import-security"]}],
                "consumed_contracts": ["CON-WAN-TO-WEB"],
                "provided_contracts": [],
            }
        )
        report = classify_external_epg.classify_external_epg(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["flows"][0]["verdict"], "AMBIGUOUS_CONFLICT")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("AMBIGUOUS_DUPLICATE_PREFIX", codes)

    def test_missing_contract_causes_deny(self) -> None:
        data = _clean_ext_epg_fixture()
        data["external_epgs"][0]["consumed_contracts"] = []
        report = classify_external_epg.classify_external_epg(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["flows"][0]["verdict"], "DENY_MISSING_CONTRACT")

    def test_outbound_direction_matches_dst_ip(self) -> None:
        data = _clean_ext_epg_fixture()
        data["test_flows"][0] = {
            "flow_id": "F-OUT",
            "src_ip": "10.101.1.10",
            "dst_ip": "172.16.8.40",
            "direction": "outbound",
            "target_epg": "EPG-WEB",
            "expected_ext_epg": "EXTEPG-CORP-WAN",
        }
        report = classify_external_epg.classify_external_epg(data)
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["flows"][0]["lookup_ip"], "172.16.8.40")

    def test_invalid_scope_or_cidr_raises_value_error(self) -> None:
        bad_scope = _clean_ext_epg_fixture()
        bad_scope["external_epgs"][0]["subnets"][0]["scopes"] = ["bogus-flag"]
        with self.assertRaises(ValueError):
            classify_external_epg.classify_external_epg(bad_scope)

        bad_cidr = _clean_ext_epg_fixture()
        bad_cidr["external_epgs"][0]["subnets"][0]["cidr"] = "not-a-cidr"
        with self.assertRaises(ValueError):
            classify_external_epg.classify_external_epg(bad_cidr)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "classify_external_epg.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        verdicts = {f["flow_id"]: f["verdict"] for f in payload["flows"]}
        self.assertEqual(verdicts["FLOW-01-WAN-WEB"], "PERMIT")
        self.assertEqual(verdicts["FLOW-02-SHADOW-OVERRIDE"], "SHADOW_OVERRIDE_MISMATCH")
        self.assertEqual(verdicts["FLOW-03-RTCTRL-FALLBACK"], "SHADOW_OVERRIDE_MISMATCH")
        self.assertEqual(verdicts["FLOW-04-MISSING-CONTRACT"], "DENY_MISSING_CONTRACT")


if __name__ == "__main__":
    unittest.main()
