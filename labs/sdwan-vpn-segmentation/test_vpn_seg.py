#!/usr/bin/env python3
"""Unit tests for sdwan-vpn-segmentation."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import audit_vpn_seg  # noqa: E402


def _clean_fixture() -> dict:
    return {
        "vpns": [
            {"id": 0, "name": "TRANSPORT", "role": "transport", "prefixes": ["192.0.2.0/24"]},
            {"id": 10, "name": "CORP", "role": "service", "prefixes": ["10.10.0.0/16"]},
            {"id": 20, "name": "GUEST", "role": "service", "prefixes": ["10.20.0.0/16"]},
            {"id": 100, "name": "SHARED", "role": "service", "prefixes": ["10.100.0.0/16"]},
        ],
        "leak_matrix": {
            "allowed_pairs": [[10, 100], [100, 10]],
            "shared_service_vpns": [100],
        },
        "route_leaks": [
            {"src_vpn": 10, "dst_vpn": 100, "prefix": "10.10.1.0/24", "firewall_inspected": True}
        ],
    }


class TestVpnSegmentation(unittest.TestCase):
    def test_clean_segmentation_passes(self) -> None:
        report = audit_vpn_seg.audit_vpn_segmentation(_clean_fixture())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["total_findings"], 0)

    def test_transport_mgmt_leak_critical(self) -> None:
        data = _clean_fixture()
        data["route_leaks"].append({"src_vpn": 0, "dst_vpn": 10, "prefix": "192.0.2.0/24", "firewall_inspected": True})
        report = audit_vpn_seg.audit_vpn_segmentation(data)
        self.assertIn("TRANSPORT_OR_MGMT_VPN_LEAK", {f["code"] for f in report["findings"]})

    def test_unauthorized_inter_vpn_leak(self) -> None:
        data = _clean_fixture()
        data["route_leaks"].append({"src_vpn": 20, "dst_vpn": 10, "prefix": "10.20.5.0/24", "firewall_inspected": True})
        report = audit_vpn_seg.audit_vpn_segmentation(data)
        self.assertIn("UNAUTHORIZED_INTER_VPN_LEAK", {f["code"] for f in report["findings"]})

    def test_uninspected_shared_service_leak(self) -> None:
        data = _clean_fixture()
        data["route_leaks"][0]["firewall_inspected"] = False
        report = audit_vpn_seg.audit_vpn_segmentation(data)
        self.assertIn("UNINSPECTED_SHARED_SERVICE_LEAK", {f["code"] for f in report["findings"]})

    def test_overlapping_prefix_and_default_leak(self) -> None:
        data = _clean_fixture()
        data["vpns"][2]["prefixes"] = ["10.10.20.0/24"]
        data["route_leaks"].append({"src_vpn": 10, "dst_vpn": 100, "prefix": "0.0.0.0/0", "firewall_inspected": True})
        report = audit_vpn_seg.audit_vpn_segmentation(data)
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("OVERLAPPING_SERVICE_VPN_PREFIX", codes)
        self.assertIn("OVERBROAD_DEFAULT_LEAK", codes)

    def test_invalid_vpn_id_and_bad_input(self) -> None:
        data = _clean_fixture()
        data["vpns"].append({"id": 70000, "name": "BAD", "role": "service", "prefixes": []})
        report = audit_vpn_seg.audit_vpn_segmentation(data)
        self.assertIn("INVALID_VPN_ID", {f["code"] for f in report["findings"]})
        with self.assertRaises(ValueError):
            audit_vpn_seg.audit_vpn_segmentation({})

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "audit_vpn_seg.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 1)
        payload = json.loads(proc.stdout)
        self.assertTrue(payload["simulated_evidence"])
        self.assertEqual(payload["device_tested"], 0)


if __name__ == "__main__":
    unittest.main()
