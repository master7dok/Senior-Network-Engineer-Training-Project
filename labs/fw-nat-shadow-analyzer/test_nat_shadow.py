#!/usr/bin/env python3
"""Unit tests for Firewall NAT & Shadow Policy Analyzer."""

from __future__ import annotations

import copy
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

import analyze_nat_shadow as ans  # noqa: E402


class FwNatShadowTests(unittest.TestCase):
    def setUp(self) -> None:
        self.clean_doc = json.loads((LAB_DIR / "fw_policies.json").read_text(encoding="utf-8"))

    def test_clean_panos_policy_passes(self) -> None:
        findings = ans.audit_policies(self.clean_doc)
        self.assertEqual(findings, [])
        self.assertEqual(ans.exit_code_for(findings), 0)

    def test_detects_panos_wrong_postnat_zone_and_postnat_ip(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["security_rules"][0]["dst_zone"] = "UNTRUST"
        codes = {f.code for f in ans.audit_policies(doc)}
        self.assertIn("PANOS_DNAT_WRONG_DST_ZONE", codes)

        doc2 = copy.deepcopy(self.clean_doc)
        doc2["security_rules"][0]["dst"] = "172.16.40.25/32"
        codes2 = {f.code for f in ans.audit_policies(doc2)}
        self.assertIn("SECURITY_RULE_USED_POSTNAT_IP", codes2)

    def test_detects_checkpoint_manual_nat_missing_proxy_arp(self) -> None:
        doc = {
            "vendor": "checkpoint_r82",
            "nat_entries": [
                {
                    "id": "nat-manual-1",
                    "type": "static_nat",
                    "mode": "manual",
                    "orig_dst": "198.51.100.77/32",
                    "trans_dst": "172.16.40.25/32",
                    "proxy_arp_configured": False,
                }
            ],
            "security_rules": [],
        }
        codes = {f.code for f in ans.audit_policies(doc)}
        self.assertIn("CP_MANUAL_NAT_MISSING_PROXY_ARP", codes)

    def test_detects_shadowed_rule_and_unlogged_cleanup(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["security_rules"].insert(
            0,
            {
                "id": "broad-deny-dmz",
                "enabled": True,
                "src_zone": "UNTRUST",
                "dst_zone": "DMZ",
                "src": "0.0.0.0/0",
                "dst": "198.51.100.0/24",
                "ports": ["any"],
                "action": "deny",
                "log": True,
            },
        )
        doc["security_rules"][-1]["log"] = False
        codes = {f.code for f in ans.audit_policies(doc)}
        self.assertIn("SHADOWED_SECURITY_RULE", codes)
        self.assertIn("CLEANUP_DROP_UNLOGGED", codes)

    def test_cli_exit_codes(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "analyze_nat_shadow.py"), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)
        broken = copy.deepcopy(self.clean_doc)
        broken["security_rules"][0]["dst_zone"] = "UNTRUST"
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as tf:
            json.dump(broken, tf)
            tmp_path = tf.name
        try:
            proc2 = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "analyze_nat_shadow.py"), tmp_path, "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc2.returncode, 2)
        finally:
            Path(tmp_path).unlink(missing_ok=True)


if __name__ == "__main__":
    unittest.main()
