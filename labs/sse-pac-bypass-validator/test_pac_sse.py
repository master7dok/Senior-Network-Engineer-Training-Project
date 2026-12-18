#!/usr/bin/env python3
"""Unit tests for SSE PAC & Bypass Validator."""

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

import validate_pac_sse as vps  # noqa: E402


class SsePacValidatorTests(unittest.TestCase):
    def setUp(self) -> None:
        self.clean_doc = json.loads((LAB_DIR / "sse_steering_bundle.json").read_text(encoding="utf-8"))

    def test_clean_bundle_passes(self) -> None:
        findings = vps.audit_sse_bundle(self.clean_doc)
        self.assertEqual(findings, [])
        self.assertEqual(vps.exit_code_for(findings), 0)

    def test_detects_missing_10064_direct_and_vpn_bypass(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["pac_routes"][1]["action"] = "PROXY"
        doc["tunnel2_bypass_ips"] = []
        codes = {f.code for f in vps.audit_sse_bundle(doc)}
        self.assertIn("ZPA_CGNAT_NOT_DIRECT_IN_PAC", codes)
        self.assertIn("VPN_HEADEND_MISSING_FROM_BYPASS", codes)

    def test_detects_doh_bypass_and_split_exclude_shadow(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["browser_doh_gpo_disabled"] = False
        doc["split_tunnel_exclude_cidrs"].append("10.0.0.0/8")
        codes = {f.code for f in vps.audit_sse_bundle(doc)}
        self.assertIn("BROWSER_DOH_BYPASS_RISK", codes)
        self.assertIn("PRIVATE_CIDR_SHADOWED_BY_SPLIT_EXCLUDE", codes)

    def test_warning_exit_1_for_udp443_and_wildcard_overlap(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["udp_443_permitted"] = False
        doc["ztna_app_segments"].append("*.corp.internal")
        findings = vps.audit_sse_bundle(doc)
        self.assertEqual(vps.exit_code_for(findings), 1)
        codes = {f.code for f in findings}
        self.assertIn("UDP_443_BLOCKED_TLS_FALLBACK", codes)
        self.assertIn("OVERLAPPING_ZTNA_WILDCARD_SEGMENT", codes)

    def test_cli_exit_codes(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "validate_pac_sse.py"), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)

        broken = copy.deepcopy(self.clean_doc)
        broken["pac_raw"] = "broken{"
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as tf:
            json.dump(broken, tf)
            tmp_path = tf.name
        try:
            proc2 = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "validate_pac_sse.py"), tmp_path, "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc2.returncode, 2)
        finally:
            Path(tmp_path).unlink(missing_ok=True)


if __name__ == "__main__":
    unittest.main()
