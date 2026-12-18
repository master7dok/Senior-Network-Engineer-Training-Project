#!/usr/bin/env python3
"""Unit tests for ZTNA Posture & SCIM Reconciler."""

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

import reconcile_ztna_scim as rzs  # noqa: E402


class ZtnaScimReconcilerTests(unittest.TestCase):
    def setUp(self) -> None:
        self.clean_doc = json.loads((LAB_DIR / "idp_ztna_state.json").read_text(encoding="utf-8"))

    def test_clean_state_passes(self) -> None:
        findings = rzs.reconcile_ztna(self.clean_doc)
        self.assertEqual(findings, [])
        self.assertEqual(rzs.exit_code_for(findings), 0)

    def test_detects_saml_overage_and_disabled_user_session(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["idp_users"][1]["scoped_saml_filter"] = False
        doc["idp_users"][0]["idp_status"] = "disabled"
        codes = {f.code for f in rzs.reconcile_ztna(doc)}
        self.assertIn("SAML_GROUP_OVERAGE_TRUNCATION", codes)
        self.assertIn("STALE_DISABLED_USER_SESSION", codes)

    def test_detects_publisher_fw_gap_and_missing_posture_warning(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["private_app_segments"][0]["edr_posture_required"] = False
        warn_findings = rzs.reconcile_ztna(doc)
        self.assertEqual(rzs.exit_code_for(warn_findings), 1)

        doc["private_app_segments"][0]["publisher_backend_fw_permitted"] = False
        fail_findings = rzs.reconcile_ztna(doc)
        self.assertEqual(rzs.exit_code_for(fail_findings), 2)
        self.assertIn("PUBLISHER_BACKEND_FW_MISSING", {f.code for f in fail_findings})

    def test_cli_json_and_exit_codes(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "reconcile_ztna_scim.py"), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)

        broken = copy.deepcopy(self.clean_doc)
        broken["private_app_segments"][0]["publisher_dns_reachable"] = False
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as tf:
            json.dump(broken, tf)
            tmp_path = tf.name
        try:
            proc2 = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "reconcile_ztna_scim.py"), tmp_path, "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc2.returncode, 2)
        finally:
            Path(tmp_path).unlink(missing_ok=True)


if __name__ == "__main__":
    unittest.main()
