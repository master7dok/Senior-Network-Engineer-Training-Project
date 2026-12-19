#!/usr/bin/env python3
"""Unit tests for SD-Access Industrial IE-3400 Extended Node Auditor."""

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

import audit_extended_nodes as mod


def _clean_payload() -> dict:
    return {
        "site_name": "CLEAN-PLANT-OT",
        "thresholds": {"poe_warn_pct": 80.0},
        "parent_edges": [
            {
                "node": "EDGE-OT-01",
                "permitted_vlans": [1030, 1031],
                "bound_extended_nodes": ["IE3400-01", "IE3400-02"],
            }
        ],
        "extended_nodes": [
            {
                "node": "IE3400-01",
                "model": "IE-3400-8P2S-A",
                "parent_edge": "EDGE-OT-01",
                "uplink_trunk_vlans": [1030, 1031],
                "poe_budget_watts": 240.0,
                "poe_drawn_watts": 120.0,
                "ios_xe_install_mode": True,
                "rep": {
                    "segment_id": 10,
                    "ring_state": "closed",
                    "alt_port_present": True,
                    "edge_role": True,
                },
                "connected_endpoints": [
                    {
                        "name": "PLC-SAFETY-01",
                        "safety_plc": True,
                        "wired_only": True,
                        "wireless_allowed": False,
                        "vlan": 1031,
                    }
                ],
            },
            {
                "node": "IE3400-02",
                "model": "IE-3400-8P2S-A",
                "parent_edge": "EDGE-OT-01",
                "uplink_trunk_vlans": [1030, 1031],
                "poe_budget_watts": 240.0,
                "poe_drawn_watts": 100.0,
                "ios_xe_install_mode": True,
                "rep": {
                    "segment_id": 10,
                    "ring_state": "closed",
                    "alt_port_present": False,
                    "edge_role": False,
                },
                "connected_endpoints": [],
            },
        ],
    }


class TestExtendedNodeAuditor(unittest.TestCase):
    def test_clean_rep_ring_healthy(self) -> None:
        report = mod.audit_extended_nodes(_clean_payload())
        self.assertEqual(report["status"], "HEALTHY")
        self.assertEqual(report["findings"], [])
        self.assertEqual(report["evidence_status"], "Simulated evidence (Device tested: 0)")

    def test_sample_detects_all_violations(self) -> None:
        payload = json.loads((LAB_DIR / "sample_input.json").read_text(encoding="utf-8"))
        report = mod.audit_extended_nodes(payload)
        codes = {f["code"] for f in report["findings"]}
        self.assertEqual(report["status"], "CRITICAL")
        self.assertIn("EXTENDED_NODE_TRUNK_VLAN_MISMATCH", codes)
        self.assertIn("EXTENDED_NODE_MISSING_PARENT_BINDING", codes)
        self.assertIn("EXTENDED_NODE_POE_OVER_BUDGET", codes)
        self.assertIn("EXTENDED_NODE_POE_HIGH_UTIL", codes)
        self.assertIn("REP_RING_OPEN", codes)
        self.assertIn("REP_NO_ALT_PORT", codes)
        self.assertIn("SAFETY_PLC_WIRED_POLICY_VIOLATION", codes)
        self.assertIn("EXTENDED_NODE_BUNDLE_MODE", codes)

    def test_poe_warn_only_exit_1(self) -> None:
        payload = _clean_payload()
        payload["extended_nodes"][0]["poe_drawn_watts"] = 200.0  # 83.3%
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "warn.json"
            p.write_text(json.dumps(payload), encoding="utf-8")
            stdout = io.StringIO()
            with redirect_stdout(stdout):
                rc = mod.main(["--input", str(p), "--format", "json"])
        self.assertEqual(rc, 1)
        report = json.loads(stdout.getvalue())
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["findings"][0]["code"], "EXTENDED_NODE_POE_HIGH_UTIL")

    def test_multiple_alt_ports_detected(self) -> None:
        payload = _clean_payload()
        payload["extended_nodes"][1]["rep"]["alt_port_present"] = True
        report = mod.audit_extended_nodes(payload)
        self.assertEqual(report["status"], "CRITICAL")
        self.assertEqual(report["findings"][0]["code"], "REP_MULTIPLE_ALT_PORTS")

    def test_safety_plc_vlan_missing_from_trunk_flagged(self) -> None:
        payload = _clean_payload()
        payload["extended_nodes"][0]["connected_endpoints"][0]["vlan"] = 1099
        report = mod.audit_extended_nodes(payload)
        self.assertEqual(report["summary"]["safety_policy_violations"], 1)
        self.assertEqual(report["findings"][0]["code"], "SAFETY_PLC_WIRED_POLICY_VIOLATION")

    def test_malformed_json_exit_2(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text("{bad json", encoding="utf-8")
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
        self.assertEqual(json.loads(stdout.getvalue())["summary"]["safety_policy_violations"], 1)


if __name__ == "__main__":
    unittest.main()
