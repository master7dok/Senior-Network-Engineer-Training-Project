#!/usr/bin/env python3
"""Unit tests for SD-Access Border & Fusion VRF-Lite / eBGP Route Checker."""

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

import check_border_fusion as mod


def _clean_payload() -> dict:
    return {
        "fabric_name": "CLEAN-SDA-BORDER",
        "border_nodes": ["BDR-01", "BDR-02"],
        "vrf_policies": [
            {
                "vrf": "VN_CORP",
                "require_default_export": True,
                "summary_prefixes": ["10.10.0.0/16"],
                "stateful_firewall": True,
                "expected_primary_border": "BDR-01",
            }
        ],
        "bgp_peers": [
            {
                "node": "BDR-01",
                "peer_ip": "198.51.100.1",
                "vrf": "VN_CORP",
                "remote_as": 65100,
                "state": "Established",
            },
            {
                "node": "BDR-02",
                "peer_ip": "198.51.100.5",
                "vrf": "VN_CORP",
                "remote_as": 65100,
                "state": "Established",
            },
        ],
        "routes": [
            {
                "node": "BDR-01",
                "role": "border",
                "vrf": "VN_CORP",
                "prefix": "0.0.0.0/0",
                "next_hop": "198.51.100.1",
                "local_pref": 200,
                "as_path_len": 1,
                "med": 0,
            },
            {
                "node": "BDR-02",
                "role": "border",
                "vrf": "VN_CORP",
                "prefix": "0.0.0.0/0",
                "next_hop": "198.51.100.5",
                "local_pref": 100,
                "as_path_len": 1,
                "med": 0,
            },
            {
                "node": "FUS-01",
                "role": "fusion",
                "vrf": "VN_CORP",
                "prefix": "10.10.0.0/16",
                "next_hop": "198.51.100.2",
                "via_node": "BDR-01",
                "local_pref": 200,
                "as_path_len": 1,
                "med": 0,
            },
            {
                "node": "FUS-01",
                "role": "fusion",
                "vrf": "VN_CORP",
                "prefix": "10.250.0.0/24",
                "next_hop": "203.0.113.1",
                "via_node": "FUS-01",
                "local_pref": 150,
            },
            {
                "node": "FUS-01",
                "role": "fusion",
                "vrf": "VN_SHARED_SVCS",
                "prefix": "10.10.0.0/16",
                "next_hop": "198.51.100.2",
                "via_node": "BDR-01",
                "local_pref": 150,
            },
        ],
        "shared_services_leaks": [
            {
                "consumer_vrf": "VN_CORP",
                "shared_vrf": "VN_SHARED_SVCS",
                "consumer_prefix": "10.10.0.0/16",
                "shared_prefix": "10.250.0.0/24",
            }
        ],
    }


class TestBorderFusionRouteChecker(unittest.TestCase):
    def test_clean_topology_healthy(self) -> None:
        report = mod.analyze_border_fusion(_clean_payload())
        self.assertEqual(report["status"], "HEALTHY")
        self.assertEqual(report["findings"], [])
        self.assertEqual(report["evidence_status"], "Simulated evidence (Device tested: 0)")

    def test_sample_detects_all_anomalies(self) -> None:
        sample_path = LAB_DIR / "sample_input.json"
        payload = json.loads(sample_path.read_text(encoding="utf-8"))
        report = mod.analyze_border_fusion(payload)
        codes = {f["code"] for f in report["findings"]}
        self.assertEqual(report["status"], "CRITICAL")
        self.assertIn("MISSING_DEFAULT_EXPORT", codes)
        self.assertIn("ASYMMETRIC_DUAL_BORDER_PATH", codes)
        self.assertIn("BGP_PEER_IDLE", codes)
        self.assertIn("ONE_WAY_SHARED_SERVICES_LEAK", codes)

    def test_asymmetry_without_firewall_is_warn_exit_1(self) -> None:
        payload = _clean_payload()
        payload["vrf_policies"][0]["stateful_firewall"] = False
        payload["routes"][2]["via_node"] = "BDR-02"
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "warn.json"
            path.write_text(json.dumps(payload), encoding="utf-8")
            stdout = io.StringIO()
            with redirect_stdout(stdout):
                rc = mod.main(["--input", str(path), "--format", "json"])
        self.assertEqual(rc, 1)
        report = json.loads(stdout.getvalue())
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["findings"][0]["code"], "ASYMMETRIC_DUAL_BORDER_PATH")

    def test_bgp_active_state_flagged(self) -> None:
        payload = _clean_payload()
        payload["bgp_peers"][1]["state"] = "Active"
        report = mod.analyze_border_fusion(payload)
        self.assertEqual(report["status"], "CRITICAL")
        self.assertEqual(report["findings"][0]["code"], "BGP_PEER_NOT_ESTABLISHED")

    def test_missing_default_and_reverse_one_way_leak(self) -> None:
        payload = _clean_payload()
        # Remove border default routes and remove forward shared-service route
        payload["routes"] = [
            r for r in payload["routes"] if r["prefix"] not in {"0.0.0.0/0", "10.250.0.0/24"}
        ]
        report = mod.analyze_border_fusion(payload)
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("MISSING_DEFAULT_EXPORT", codes)
        self.assertIn("ONE_WAY_SHARED_SERVICES_LEAK", codes)

    def test_malformed_json_returns_exit_2(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text("{not-json", encoding="utf-8")
            stderr = io.StringIO()
            with redirect_stderr(stderr):
                rc = mod.main(["--input", str(bad)])
        self.assertEqual(rc, 2)
        self.assertIn("Malformed JSON", stderr.getvalue())

    def test_missing_file_returns_exit_2(self) -> None:
        stderr = io.StringIO()
        with redirect_stderr(stderr):
            rc = mod.main(["--input", str(LAB_DIR / "does_not_exist.json")])
        self.assertEqual(rc, 2)
        self.assertIn("Input file not found", stderr.getvalue())

    def test_cli_json_sample_exit_2_and_clean_exit_0(self) -> None:
        out_sample = io.StringIO()
        with redirect_stdout(out_sample):
            rc_sample = mod.main(["--input", str(LAB_DIR / "sample_input.json"), "--format", "json"])
        self.assertEqual(rc_sample, 2)
        self.assertEqual(json.loads(out_sample.getvalue())["summary"]["bgp_idle_peers"], 1)

        with tempfile.TemporaryDirectory() as tmp:
            clean = Path(tmp) / "clean.json"
            clean.write_text(json.dumps(_clean_payload()), encoding="utf-8")
            out_clean = io.StringIO()
            with redirect_stdout(out_clean):
                rc_clean = mod.main(["--input", str(clean), "--format", "text"])
        self.assertEqual(rc_clean, 0)
        self.assertIn("[HEALTHY]", out_clean.getvalue())


if __name__ == "__main__":
    unittest.main()
