#!/usr/bin/env python3
"""Unit tests for F5 AS3 Policy Auditor."""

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

import audit_as3  # noqa: E402


class F5As3AuditorTests(unittest.TestCase):
    def setUp(self) -> None:
        self.clean_doc = json.loads((LAB_DIR / "as3_declaration.json").read_text(encoding="utf-8"))

    def test_clean_declaration_passes(self) -> None:
        findings = audit_as3.audit_declaration(self.clean_doc)
        self.assertEqual(findings, [])
        self.assertEqual(audit_as3.exit_code_for(findings), 0)

    def test_detects_common_partition_overwrite(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["declaration"]["Common"] = doc["declaration"].pop("Tenant_CorpPortal")
        codes = {f.code for f in audit_as3.audit_declaration(doc)}
        self.assertIn("COMMON_PARTITION_OVERWRITE", codes)

    def test_detects_global_tcl_cmp_demotion(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["declaration"]["Tenant_CorpPortal"]["App_WebPortal"]["irule_xff_safe"]["iRule"] = (
            "when HTTP_REQUEST { incr $::bad_counter }"
        )
        codes = {f.code for f in audit_as3.audit_declaration(doc)}
        self.assertIn("CMP_GLOBAL_VAR_DEMOTION", codes)

    def test_detects_http11_monitor_missing_host_and_onearm_snat(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        app = doc["declaration"]["Tenant_CorpPortal"]["App_WebPortal"]
        app["mon_portal_ecv"]["send"] = "GET /health HTTP/1.1\r\n\r\n"
        app["vs_portal_443"]["snat"] = "none"
        codes = {f.code for f in audit_as3.audit_declaration(doc)}
        self.assertIn("HTTP11_MONITOR_MISSING_HOST", codes)
        self.assertIn("ONEARM_MISSING_SNAT", codes)

    def test_cleartext_http_returns_warning_exit_1(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["declaration"]["Tenant_CorpPortal"]["App_WebPortal"]["vs_clear"] = {
            "class": "Service_HTTP",
            "snat": "auto",
            "virtualAddresses": ["192.0.2.101"],
            "virtualPort": 80,
        }
        findings = audit_as3.audit_declaration(doc)
        self.assertEqual(audit_as3.exit_code_for(findings), 1)

    def test_cli_json_and_exit_codes(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "audit_as3.py"), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "PASS")

        broken = copy.deepcopy(self.clean_doc)
        broken["declaration"]["Tenant_CorpPortal"]["App_WebPortal"]["pool_portal_8443"]["monitors"] = []
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as tf:
            json.dump(broken, tf)
            tmp_path = tf.name
        try:
            proc2 = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_as3.py"), tmp_path, "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc2.returncode, 2)
            self.assertEqual(json.loads(proc2.stdout)["status"], "FAIL")
        finally:
            Path(tmp_path).unlink(missing_ok=True)


if __name__ == "__main__":
    unittest.main()
