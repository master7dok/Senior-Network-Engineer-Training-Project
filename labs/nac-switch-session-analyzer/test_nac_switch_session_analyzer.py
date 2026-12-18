#!/usr/bin/env python3
"""Unit tests for Catalyst IOS-XE IBNS 2.0 Access-Session Analyzer."""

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

import analyze_switch_sessions as ass  # noqa: E402


SAMPLE_CLI_TEXT = """
          Interface:  GigabitEthernet1/0/5
             IIF-ID:  0x154F2C05
        MAC Address:  0050.5610.0005
       IPv4 Address:  10.10.100.55
          User-Name:  alice@corp.example
             Status:  Authorized
             Domain:  DATA
     Oper host mode:  multi-domain
    Session timeout:  28800s (local), Remaining: 27400s
    Acct Session ID:  0x00005001
     Current Policy:  PM_CAMPUS_IBNS2
Server Policies:
         Vlan Group:  Vlan: 100
            ACS ACL:  xACSACLx-IP-DACL_CORP-65001122
 Security Group Tag:  000a-01 (10)
Method status list:
     Method           State
      dot1x           Authc Success
        mab           Stopped
"""


def make_clean_sessions() -> dict:
    """Create a compliant IBNS 2.0 switch access-session fixture."""
    return {
        "metadata": {"switch_name": "sw-test-01", "collected_utc": "2026-12-18T20:40:00Z"},
        "expect_dacl_on_authorized_data": True,
        "active_vlans": [100, 200],
        "sessions": [
            {
                "interface": "GigabitEthernet1/0/1",
                "mac_address": "0050.5610.0001",
                "ipv4_address": "10.10.100.11",
                "username": "alice@corp.example",
                "auth_status": "Authorized",
                "domain": "DATA",
                "oper_host_mode": "multi-domain",
                "acct_session_id": "0x00001001",
                "vlan_id": 100,
                "acs_acl": "xACSACLx-IP-DACL_CORP-65001122",
                "sgt": "000a-01",
                "remaining_sec": 27000,
                "dot1x_state": "Authc Success",
                "mab_state": "Stopped",
            },
            {
                "interface": "GigabitEthernet1/0/1",
                "mac_address": "001D.7E01.0001",
                "ipv4_address": "10.10.200.11",
                "username": "SEP001D7E010001",
                "auth_status": "Authorized",
                "domain": "VOICE",
                "oper_host_mode": "multi-domain",
                "acct_session_id": "0x00001002",
                "vlan_id": 200,
                "acs_acl": "",
                "sgt": "0014-01",
                "remaining_sec": 27000,
                "dot1x_state": "Stopped",
                "mab_state": "Authc Success",
            },
        ],
    }


class TestSwitchSessionAnalyzer(unittest.TestCase):
    """Verify IOS-XE show access-session parser and IBNS 2.0 session diagnostics."""

    def test_clean_multi_domain_data_and_voice_exits_zero(self) -> None:
        report = ass.analyze_switch_sessions(make_clean_sessions())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])

    def test_raw_iosxe_cli_text_parser_extracts_all_fields(self) -> None:
        parsed = ass.parse_show_access_session_text(SAMPLE_CLI_TEXT)
        self.assertEqual(len(parsed), 1)
        s = parsed[0]
        self.assertEqual(s["interface"], "GigabitEthernet1/0/5")
        self.assertEqual(s["mac_address"], "0050.5610.0005")
        self.assertEqual(s["vlan_id"], 100)
        self.assertEqual(s["acs_acl"], "xACSACLx-IP-DACL_CORP-65001122")
        self.assertEqual(s["dot1x_state"], "Authc Success")
        self.assertEqual(s["remaining_sec"], 27400)

    def test_authc_failed_missing_dacl_and_inactive_vlan_exit_two(self) -> None:
        doc = make_clean_sessions()
        doc["sessions"][0]["auth_status"] = "Unauthorized"
        doc["sessions"][0]["dot1x_state"] = "Authc Failed"
        doc["sessions"][0]["acs_acl"] = ""
        doc["sessions"][0]["vlan_id"] = 999
        report = ass.analyze_switch_sessions(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("IBNS2_AUTHC_FAILED", cats)
        self.assertIn("INACTIVE_SESSION_DOMAIN_VLAN", cats)

    def test_multi_domain_conflict_and_voice_in_data_domain_exit_two(self) -> None:
        doc = make_clean_sessions()
        doc["sessions"][1]["domain"] = "DATA"  # Voice phone placed into DATA alongside PC!
        report = ass.analyze_switch_sessions(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("MULTI_DOMAIN_HOST_CONFLICT", cats)
        self.assertIn("VOICE_DEVICE_IN_DATA_DOMAIN", cats)

    def test_warn_only_orphaned_unknown_ip_and_stale_timer_exit_one(self) -> None:
        doc = make_clean_sessions()
        doc["sessions"][0]["ipv4_address"] = "Unknown"
        doc["sessions"][0]["acct_session_id"] = "0x00000000"
        doc["sessions"][1]["remaining_sec"] = 0
        report = ass.analyze_switch_sessions(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        self.assertEqual({f.category for f in report.findings}, {"ORPHANED_OR_UNTRACKED_SESSION", "STALE_PENDING_SESSION"})

    def test_bundled_fixture_mixed_raw_cli_and_json_sessions(self) -> None:
        doc = ass.load_input(LAB_DIR / "sample_input.json")
        report = ass.analyze_switch_sessions(doc)
        self.assertEqual(report.exit_code, 2)
        self.assertEqual(report.sessions_evaluated, 6)
        by_iface = {f"{s.interface}:{s.mac_address}": s for s in report.session_summaries}
        self.assertEqual(by_iface["GigabitEthernet1/0/1:0050.5610.0001"].status_verdict, "HEALTHY")
        self.assertEqual(by_iface["GigabitEthernet1/0/2:0050.5610.0002"].status_verdict, "WARN")
        self.assertEqual(by_iface["GigabitEthernet1/0/10:0050.5610.0010"].status_verdict, "CRITICAL")
        self.assertEqual(by_iface["GigabitEthernet1/0/11:0050.5610.0011"].status_verdict, "CRITICAL")

    def test_cli_accepts_raw_txt_file_and_writes_json_md_and_rejects_bad_file(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tp = Path(tmp)
            txt_p = tp / "show_access_session.txt"
            txt_p.write_text(SAMPLE_CLI_TEXT, encoding="utf-8")
            j_out = tp / "sess.json"
            m_out = tp / "sess.md"
            res = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "analyze_switch_sessions.py"), "--input", str(txt_p), "--json-out", str(j_out), "--md-out", str(m_out)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res.returncode, 0)
            self.assertEqual(json.loads(j_out.read_text(encoding="utf-8"))["status"], "HEALTHY")
            self.assertIn("IOS-XE IBNS 2.0 Access-Session Audit", m_out.read_text(encoding="utf-8"))

            bad_p = tp / "garbage.txt"
            bad_p.write_text("not an ios-xe capture", encoding="utf-8")
            res_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "analyze_switch_sessions.py"), "--input", str(bad_p)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_bad.returncode, 2)


if __name__ == "__main__":
    unittest.main()
