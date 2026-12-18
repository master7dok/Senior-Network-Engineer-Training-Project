#!/usr/bin/env python3
"""Unit tests for Cisco ISE MnT RADIUS Failure Trend & Burst Analyzer."""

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

import analyze_ise_auth_trends as iat  # noqa: E402


def make_clean_mnt() -> dict:
    """Create a healthy multi-PSN MnT authentication fixture."""
    events = []
    for idx in range(1, 11):
        psn = "ise-psn-01" if idx <= 5 else "ise-psn-02"
        events.append({
            "event_id": f"ok-{idx}",
            "timestamp_utc": f"2026-12-18T20:0{idx % 10}:00Z",
            "psn_node": psn,
            "site": "hq-nyc",
            "nad_ip": "10.10.1.11",
            "mac_address": f"00:50:56:AA:00:{idx:02x}",
            "status": "PASS",
            "failure_reason_code": "",
            "failure_reason_text": "",
            "auth_method": "EAP-TLS",
        })
    return {
        "metadata": {"deployment": "test-ise", "collected_utc": "2026-12-18T20:15:00Z", "window_minutes": 15},
        "events": events,
    }


class TestIseAuthTrendAnalyzer(unittest.TestCase):
    """Verify MnT root-cause clustering, per-site anomaly ratios, and PSN isolation."""

    def test_clean_mnt_exits_zero(self) -> None:
        report = iat.analyze_ise_auth_trends(make_clean_mnt())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.total_failures, 0)
        self.assertEqual(report.findings, [])

    def test_crl_timeout_cluster_and_isolated_psn_spike_exit_two(self) -> None:
        doc = make_clean_mnt()
        for idx in range(5):
            doc["events"].append({
                "event_id": f"crl-{idx}",
                "timestamp_utc": f"2026-12-18T20:11:0{idx}Z",
                "psn_node": "ise-psn-03",
                "site": "dc-east",
                "nad_ip": "10.40.1.11",
                "mac_address": f"00:50:56:BB:00:{idx:02x}",
                "status": "FAIL",
                "failure_reason_code": "12516",
                "failure_reason_text": "CRL / OCSP responder timeout",
                "auth_method": "EAP-TLS",
            })
        report = iat.analyze_ise_auth_trends(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue({"SYSTEMIC_AUTH_FAILURE_CLUSTER", "SITE_AUTH_OUTAGE_BURST", "PSN_ISOLATED_FAILURE_SPIKE"}.issubset(cats))
        self.assertEqual(report.failure_clusters["CRL_OR_OCSP_TIMEOUT"], 5)

    def test_all_five_root_cause_signatures_classify_cleanly(self) -> None:
        self.assertEqual(iat.classify_failure_cluster("24408", "RPC down", "PEAP"), "AD_JOIN_OR_RPC_DOWN")
        self.assertEqual(iat.classify_failure_cluster("12516", "OCSP fail", "EAP-TLS"), "CRL_OR_OCSP_TIMEOUT")
        self.assertEqual(iat.classify_failure_cluster("11011", "Shared secret bad", "EAP-TLS"), "WRONG_SHARED_SECRET")
        self.assertEqual(iat.classify_failure_cluster("11007", "Unknown NAD", "MAB"), "UNKNOWN_NAD_IP")
        self.assertEqual(iat.classify_failure_cluster("24416", "Credential Guard", "PEAP-MSCHAPv2"), "CREDENTIAL_GUARD_MSCHAPV2")

    def test_warn_only_elevated_site_rate_and_credential_guard_exit_one(self) -> None:
        doc = make_clean_mnt()
        for idx in range(5):
            doc["events"].append({
                "event_id": f"cg-{idx}",
                "timestamp_utc": "2026-12-18T20:12:00Z",
                "psn_node": "ise-psn-01" if idx < 3 else "ise-psn-02",
                "site": "hq-nyc",
                "nad_ip": "10.10.1.11",
                "mac_address": f"00:50:56:CC:00:{idx:02x}",
                "status": "FAIL",
                "failure_reason_code": "24416",
                "failure_reason_text": "Windows Credential Guard rejected MSCHAPv2",
                "auth_method": "PEAP-MSCHAPv2",
            })
        # 5 fails / 15 total = 33% -> push total to 25 (5/25 = 20%, <25% crit, >=10% warn)
        for idx in range(10):
            doc["events"].append({
                "event_id": f"ok-extra-{idx}",
                "timestamp_utc": "2026-12-18T20:13:00Z",
                "psn_node": "ise-psn-01" if idx < 5 else "ise-psn-02",
                "site": "hq-nyc",
                "nad_ip": "10.10.1.11",
                "mac_address": f"00:50:56:DD:00:{idx:02x}",
                "status": "PASS",
                "failure_reason_code": "",
                "failure_reason_text": "",
                "auth_method": "EAP-TLS",
            })
        report = iat.analyze_ise_auth_trends(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        self.assertEqual({f.category for f in report.findings}, {"SITE_FAILURE_RATE_ELEVATED", "CLUSTERED_AUTH_FAILURE_WARNING"})

    def test_bundled_fixture_statuses(self) -> None:
        doc = iat.load_input(LAB_DIR / "sample_input.json")
        report = iat.analyze_ise_auth_trends(doc)
        self.assertEqual(report.exit_code, 2)
        by_site = {s.site: s for s in report.site_summaries}
        self.assertEqual(by_site["hq-nyc"].status, "HEALTHY")
        self.assertEqual(by_site["branch-waw"].status, "WARN")
        self.assertEqual(by_site["plant-kyiv"].status, "CRITICAL")

    def test_cli_json_md_out_and_invalid_ip(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tp = Path(tmp)
            clean_p = tp / "clean.json"
            clean_p.write_text(json.dumps(make_clean_mnt()), encoding="utf-8")
            j_out = tp / "trend.json"
            m_out = tp / "trend.md"
            res = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "analyze_ise_auth_trends.py"), "--input", str(clean_p), "--json-out", str(j_out), "--md-out", str(m_out)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res.returncode, 0)
            self.assertEqual(json.loads(j_out.read_text(encoding="utf-8"))["status"], "HEALTHY")
            self.assertIn("Cisco ISE MnT Auth Failure Trend Report", m_out.read_text(encoding="utf-8"))

            bad = make_clean_mnt()
            bad["events"][0]["nad_ip"] = "999.999.1.1"
            bad_p = tp / "bad.json"
            bad_p.write_text(json.dumps(bad), encoding="utf-8")
            res_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "analyze_ise_auth_trends.py"), "--input", str(bad_p)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_bad.returncode, 2)


if __name__ == "__main__":
    unittest.main()
