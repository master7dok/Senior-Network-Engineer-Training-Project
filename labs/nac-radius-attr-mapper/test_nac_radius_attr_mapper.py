#!/usr/bin/env python3
"""Unit tests for Cisco ISE <-> ClearPass RADIUS Attribute Mapper & Linter."""

from __future__ import annotations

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

import map_radius_attrs as mra  # noqa: E402


def make_clean_mapper() -> dict:
    """Create a compliant dual-vendor ISE + ClearPass profile fixture."""
    return {
        "metadata": {"site": "test-mapper", "collected_utc": "2026-12-18T20:30:00Z"},
        "ise_profiles": [
            {
                "name": "Corp_Data",
                "vlan": 100,
                "dacl_name": "DACL_CORP",
                "dacl_lines": [
                    "permit tcp any 10.200.0.0 0.0.255.255 eq 443",
                    "deny ip any 10.250.0.0 0.0.255.255",
                ],
                "av_pairs": [
                    "cts:security-group-tag=000a-01",
                    "url-redirect-acl=ACL_POSTURE",
                    "url-redirect=https://ise.ise.lab.internal:8443/portal",
                ],
                "url_redirect_acl": "ACL_POSTURE",
                "url_redirect_url": "https://ise.ise.lab.internal:8443/portal",
                "reauth_timer_sec": 28800,
            }
        ],
        "clearpass_profiles": [
            {
                "name": "CPPM_Corp_DUR",
                "vlan": 100,
                "aruba_user_role": "CORP_USER_DUR",
                "downloadable_user_role": True,
                "dur_class_rules": ["permit tcp any 10.200.0.0/16 eq 443", "deny ip any any"],
                "filter_id": "",
                "session_timeout_sec": 28800,
            }
        ],
    }


class TestRadiusAttrMapper(unittest.TestCase):
    """Verify dACL linting, AVPair validation, ClearPass DUR checks, and translation."""

    def test_clean_ise_and_clearpass_exits_zero(self) -> None:
        report = mra.map_radius_attrs(make_clean_mapper())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])
        self.assertEqual(len(report.translations), 2)
        self.assertEqual(report.translations[0].translated_attributes["Aruba-User-Role"], "DUR_CORP_DATA")

    def test_dacl_non_any_source_and_direction_keyword_exit_two(self) -> None:
        doc = make_clean_mapper()
        doc["ise_profiles"][0]["dacl_lines"] = [
            "permit ip 10.1.1.0 0.0.0.255 any",
            "deny ip any any in",
        ]
        report = mra.map_radius_attrs(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("DACL_NON_ANY_SOURCE_SYNTAX_ERROR", cats)
        self.assertIn("DACL_DIRECTION_KEYWORD_UNSUPPORTED", cats)

    def test_invalid_cts_sgt_and_incomplete_url_redirect_exit_two(self) -> None:
        doc = make_clean_mapper()
        doc["ise_profiles"][0]["av_pairs"] = ["cts:security-group-tag=ZZZ", "url-redirect-acl=ACL_CWA"]
        doc["ise_profiles"][0].pop("url_redirect_url", None)
        report = mra.map_radius_attrs(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("INVALID_CTS_SGT_AVPAIR", cats)
        self.assertIn("INCOMPLETE_URL_REDIRECT_PAIR", cats)

    def test_clearpass_empty_dur_and_overlong_filter_id_exit_two(self) -> None:
        doc = make_clean_mapper()
        doc["clearpass_profiles"][0]["dur_class_rules"] = []
        doc["clearpass_profiles"][0]["filter_id"] = "A" * 70
        report = mra.map_radius_attrs(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("EMPTY_DUR_CLASS_RULES", cats)
        self.assertIn("FILTER_ID_EXCEEDS_LENGTH", cats)

    def test_warn_only_http_redirect_unscoped_permit_and_static_filter_id_exit_one(self) -> None:
        doc = make_clean_mapper()
        doc["ise_profiles"][0]["dacl_lines"] = ["permit ip any any"]
        doc["ise_profiles"][0]["av_pairs"] = ["cts:security-group-tag=000a-01"]
        doc["ise_profiles"][0]["url_redirect_url"] = "http://guest.corp.example/portal"
        doc["clearpass_profiles"][0]["downloadable_user_role"] = False
        doc["clearpass_profiles"][0]["filter_id"] = "ACL_STATIC"
        doc["clearpass_profiles"][0]["vlan"] = None
        report = mra.map_radius_attrs(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        self.assertEqual(
            {f.category for f in report.findings},
            {"DACL_UNSCOPED_PERMIT_ANY", "INSECURE_HTTP_URL_REDIRECT", "STATIC_FILTER_ID_FALLBACK_WARNING"},
        )

    def test_bundled_fixture_statuses(self) -> None:
        doc = mra.load_input(LAB_DIR / "sample_input.json")
        report = mra.map_radius_attrs(doc)
        self.assertEqual(report.exit_code, 2)
        by_src = {t.source_name: t for t in report.translations}
        self.assertEqual(by_src["Corp_Workstation_SGT10"].status, "HEALTHY")
        self.assertEqual(by_src["Guest_CWA_Warn"].status, "WARN")
        self.assertEqual(by_src["Broken_dACL_Fault"].status, "CRITICAL")
        self.assertEqual(by_src["CPPM_Printer_DUR_OK"].status, "HEALTHY")
        self.assertEqual(by_src["CPPM_Legacy_Filter_Warn"].status, "WARN")
        self.assertEqual(by_src["CPPM_Empty_DUR_Fault"].status, "CRITICAL")

    def test_cli_outputs_and_invalid_schema(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tp = Path(tmp)
            clean_p = tp / "clean.json"
            clean_p.write_text(json.dumps(make_clean_mapper()), encoding="utf-8")
            j_out = tp / "map.json"
            m_out = tp / "map.md"
            res = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "map_radius_attrs.py"), "--input", str(clean_p), "--json-out", str(j_out), "--md-out", str(m_out)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res.returncode, 0)
            self.assertEqual(json.loads(j_out.read_text(encoding="utf-8"))["status"], "HEALTHY")
            self.assertIn("Cisco ISE <-> ClearPass RADIUS Attribute Mapper", m_out.read_text(encoding="utf-8"))

            bad_p = tp / "bad.json"
            bad_p.write_text('{"ise_profiles":[],"clearpass_profiles":[]}', encoding="utf-8")
            res_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "map_radius_attrs.py"), "--input", str(bad_p)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_bad.returncode, 2)


if __name__ == "__main__":
    unittest.main()
