#!/usr/bin/env python3
"""Unit tests for CDN & WAF Origin Verifier."""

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

import verify_cdn_origin as vco  # noqa: E402


class CdnOriginVerifierTests(unittest.TestCase):
    def setUp(self) -> None:
        self.clean_doc = json.loads((LAB_DIR / "edge_zones.json").read_text(encoding="utf-8"))

    def test_clean_edge_config_passes(self) -> None:
        findings = vco.audit_edge_zones(self.clean_doc)
        self.assertEqual(findings, [])
        self.assertEqual(vco.exit_code_for(findings), 0)

    def test_detects_flexible_301_loop_and_waf_bypass(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        z = doc["cloudflare_zones"][0]
        z["ssl_mode"] = "flexible"
        z["origin_ip_restricted"] = False
        z["mtls_origin_pull"] = False
        codes = {f.code for f in vco.audit_edge_zones(doc)}
        self.assertIn("CLOUDFLARE_FLEXIBLE_301_LOOP", codes)
        self.assertIn("UNPROTECTED_ORIGIN_WAF_BYPASS", codes)

    def test_detects_non_http_proxy_and_terraform_wipe_risk(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        z = doc["cloudflare_zones"][0]
        z["dns_records"][1]["proxied"] = True
        z["unimported_manual_waf_rules"] = 14
        codes = {f.code for f in vco.audit_edge_zones(doc)}
        self.assertIn("NON_HTTP_PROXIED_DROP", codes)
        self.assertIn("TERRAFORM_RULESET_WIPE_RISK", codes)

    def test_detects_akamai_utm_fragmentation_and_missing_shield_warning(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["akamai_properties"][0]["tiered_distribution"] = False
        warn_findings = vco.audit_edge_zones(doc)
        self.assertEqual(vco.exit_code_for(warn_findings), 1)
        self.assertIn("AKAMAI_NO_ORIGIN_SHIELD", {f.code for f in warn_findings})

        doc["akamai_properties"][0]["cache_key_included_params"].append("utm_source")
        fail_findings = vco.audit_edge_zones(doc)
        self.assertEqual(vco.exit_code_for(fail_findings), 2)
        self.assertIn("AKAMAI_CACHE_KEY_FRAGMENTATION", {f.code for f in fail_findings})

    def test_cli_json_and_exit_codes(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "verify_cdn_origin.py"), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)

        broken = copy.deepcopy(self.clean_doc)
        broken["cloudflare_zones"][0]["ssl_mode"] = "flexible"
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as tf:
            json.dump(broken, tf)
            tmp_path = tf.name
        try:
            proc2 = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "verify_cdn_origin.py"), tmp_path, "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc2.returncode, 2)
        finally:
            Path(tmp_path).unlink(missing_ok=True)


if __name__ == "__main__":
    unittest.main()
