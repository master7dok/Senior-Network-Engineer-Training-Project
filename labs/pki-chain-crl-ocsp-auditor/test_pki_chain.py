#!/usr/bin/env python3
"""Unit tests for Enterprise PKI Chain & CRL/OCSP Auditor."""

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

import audit_pki_chain as apc  # noqa: E402


class PkiAuditorTests(unittest.TestCase):
    def setUp(self) -> None:
        self.clean_doc = json.loads((LAB_DIR / "pki_inventory.json").read_text(encoding="utf-8"))

    def test_clean_47d_and_radius_inventory_passes(self) -> None:
        # Notice api.corp.example is a 47-day cert (12-01 -> 01-17) with >60% left, zero false 30-day alert!
        findings = apc.audit_pki_inventory(self.clean_doc)
        self.assertEqual(findings, [])
        self.assertEqual(apc.exit_code_for(findings), 0)

    def test_detects_missing_intermediate_san_and_eku(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["certificates"][0]["presented_chain"] = ["leaf"]
        doc["certificates"][0]["sans"] = []
        doc["certificates"][0]["eku"] = ["codeSigning"]
        codes = {f.code for f in apc.audit_pki_inventory(doc)}
        self.assertIn("MISSING_INTERMEDIATE_SUBCA", codes)
        self.assertIn("MISSING_SAN_EXTENSION", codes)
        self.assertIn("MISSING_REQUIRED_EKU", codes)

    def test_detects_expired_root_crl_and_https_cdp(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["crls"][0]["next_update"] = "2026-12-18T00:00:00Z"
        doc["crls"][1]["url"] = "https://pki.corp.example/sub.crl"
        codes = {f.code for f in apc.audit_pki_inventory(doc)}
        self.assertIn("CRL_EXPIRED", codes)
        self.assertIn("CIRCULAR_HTTPS_CDP_AIA_URL", codes)

    def test_detects_apple_397_day_radius_and_proxy_subca_pathlen(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["certificates"][1]["not_after"] = "2028-09-01T00:00:00Z"
        doc["certificates"][2]["pathlen"] = 2
        codes = {f.code for f in apc.audit_pki_inventory(doc)}
        self.assertIn("APPLE_397_DAY_RADIUS_VIOLATION", codes)
        self.assertIn("UNSAFE_PROXY_SUBCA_CONSTRAINTS", codes)

    def test_proportional_33pct_warning_exit_1(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        # 47-day cert with ~12 days remaining (~25%) triggers warning, NOT critical!
        doc["reference_now"] = "2027-01-05T00:00:00Z"
        doc["crls"][1]["next_update"] = "2027-02-01T00:00:00Z"
        findings = apc.audit_pki_inventory(doc)
        self.assertEqual(apc.exit_code_for(findings), 1)
        self.assertIn("CERT_LIFETIME_BELOW_33_PCT", {f.code for f in findings})

    def test_cli_json_and_exit_codes(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "audit_pki_chain.py"), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)

        broken = copy.deepcopy(self.clean_doc)
        broken["crls"][0]["next_update"] = "2026-12-01T00:00:00Z"
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as tf:
            json.dump(broken, tf)
            tmp_path = tf.name
        try:
            proc2 = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_pki_chain.py"), tmp_path, "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc2.returncode, 2)
        finally:
            Path(tmp_path).unlink(missing_ok=True)


if __name__ == "__main__":
    unittest.main()
