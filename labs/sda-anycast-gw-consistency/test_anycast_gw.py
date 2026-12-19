#!/usr/bin/env python3
"""Unit tests for SD-Access Anycast Gateway SVI Consistency Checker."""

from __future__ import annotations

import io
import json
import sys
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import check_anycast_gw as mod


def _clean_payload() -> dict:
    return {
        "fabric_name": "CLEAN-ANYCAST",
        "edge_svis": [
            {
                "node": "EDGE-01",
                "vlan_id": 1020,
                "vn_name": "VN_CORP",
                "vrf": "VN_CORP",
                "gateway_ip_cidr": "10.10.20.1/24",
                "virtual_mac": "0000.0c9f.f001",
                "dhcp_relays": ["10.250.0.11", "10.250.0.10"],
                "dhcp_required": True,
                "mtu": 9100,
            },
            {
                "node": "EDGE-02",
                "vlan_id": 1020,
                "vn_name": "VN_CORP",
                "vrf": "VN_CORP",
                "gateway_ip_cidr": "10.10.20.1/24",
                "virtual_mac": "00:00:0C:9F:F0:01",
                "dhcp_relays": ["10.250.0.10", "10.250.0.11"],
                "dhcp_required": True,
                "mtu": 9100,
            },
        ],
    }


class TestAnycastGatewayConsistency(unittest.TestCase):
    def test_clean_fabric_normalizes_mac_and_relays(self) -> None:
        report = mod.analyze_anycast_gateways(_clean_payload())
        self.assertEqual(report["status"], "HEALTHY")
        self.assertEqual(report["findings"], [])
        self.assertEqual(report["evidence_status"], "Simulated evidence (Device tested: 0)")

    def test_sample_detects_all_mismatches_and_overlap(self) -> None:
        payload = json.loads((LAB_DIR / "sample_input.json").read_text(encoding="utf-8"))
        report = mod.analyze_anycast_gateways(payload)
        codes = {f["code"] for f in report["findings"]}
        self.assertEqual(report["status"], "CRITICAL")
        self.assertIn("ANYCAST_VIRTUAL_MAC_MISMATCH", codes)
        self.assertIn("ANYCAST_GATEWAY_IP_MISMATCH", codes)
        self.assertIn("ANYCAST_VRF_MAPPING_MISMATCH", codes)
        self.assertIn("ANYCAST_VLAN_ID_MISMATCH", codes)
        self.assertIn("ANYCAST_DHCP_RELAY_MISMATCH", codes)
        self.assertIn("ANYCAST_DHCP_RELAY_MISSING", codes)
        self.assertIn("DUPLICATE_SUBNET_OVERLAP", codes)

    def test_dhcp_only_mismatch_returns_warn_exit_1(self) -> None:
        payload = _clean_payload()
        payload["edge_svis"][1]["dhcp_relays"] = ["10.250.0.10"]
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "warn.json"
            p.write_text(json.dumps(payload), encoding="utf-8")
            stdout = io.StringIO()
            with redirect_stdout(stdout):
                rc = mod.main(["--input", str(p), "--format", "json"])
        self.assertEqual(rc, 1)
        report = json.loads(stdout.getvalue())
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["findings"][0]["code"], "ANYCAST_DHCP_RELAY_MISMATCH")

    def test_duplicate_subnet_overlap_detection(self) -> None:
        payload = _clean_payload()
        payload["edge_svis"].append(
            {
                "node": "EDGE-03",
                "vlan_id": 1099,
                "vn_name": "VN_CORP",
                "vrf": "VN_CORP",
                "gateway_ip_cidr": "10.10.20.129/25",
                "virtual_mac": "00:00:0c:9f:f0:01",
                "dhcp_relays": ["10.250.0.10"],
            }
        )
        report = mod.analyze_anycast_gateways(payload)
        self.assertEqual(report["status"], "CRITICAL")
        self.assertEqual(report["summary"]["overlapping_subnet_pairs"], 1)

    def test_invalid_mac_rejected(self) -> None:
        payload = _clean_payload()
        payload["edge_svis"][0]["virtual_mac"] = "zzzz.1234"
        with self.assertRaises(ValueError):
            mod.analyze_anycast_gateways(payload)

    def test_malformed_json_exit_2(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text("[broken", encoding="utf-8")
            stderr = io.StringIO()
            with redirect_stderr(stderr):
                rc = mod.main(["--input", str(bad)])
        self.assertEqual(rc, 2)
        self.assertIn("Malformed JSON", stderr.getvalue())

    def test_missing_file_exit_2(self) -> None:
        stderr = io.StringIO()
        with redirect_stderr(stderr):
            rc = mod.main(["--input", str(LAB_DIR / "missing.json")])
        self.assertEqual(rc, 2)
        self.assertIn("Input file not found", stderr.getvalue())

    def test_cli_json_sample_exit_2(self) -> None:
        stdout = io.StringIO()
        with redirect_stdout(stdout):
            rc = mod.main(["--input", str(LAB_DIR / "sample_input.json"), "--format", "json"])
        self.assertEqual(rc, 2)
        report = json.loads(stdout.getvalue())
        self.assertGreaterEqual(report["summary"]["critical_findings"], 5)


if __name__ == "__main__":
    unittest.main()
