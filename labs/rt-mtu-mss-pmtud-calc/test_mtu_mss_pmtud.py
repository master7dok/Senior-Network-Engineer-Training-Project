#!/usr/bin/env python3
"""Unit tests for Encapsulation Path MTU, TCP MSS Clamping, PMTUD & OSPF MTU Auditor."""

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

import audit_mtu_mss as am  # noqa: E402


def make_clean_mtu() -> dict:
    """Create a compliant overlay path + OSPF MTU snapshot."""
    return {
        "metadata": {"site": "test-mtu", "collected_utc": "2026-12-18T19:20:00Z"},
        "overlay_paths": [
            {
                "path_name": "wan-gre-ipsec",
                "encap_type": "GRE_OVER_IPSEC",
                "outer_ip_version": 4,
                "inner_ip_version": 4,
                "nat_t_enabled": False,
                "underlay_l3_mtu": 1500,
                "underlay_min_hop_mtu": 1500,
                "tunnel_ip_mtu": 1424,
                "configured_tcp_mss": 1360,
                "df_bit_set": True,
                "icmp_ptb_blocked": False,
            }
        ],
        "ospf_links": [
            {
                "link_name": "leaf1-spine1",
                "a_router": "leaf1",
                "b_router": "spine1",
                "a_l3_mtu": 9000,
                "b_l3_mtu": 9000,
                "a_mtu_ignore": False,
                "b_mtu_ignore": False,
                "ospf_state": "FULL",
            }
        ],
    }


class TestMtuMssPmtudCalc(unittest.TestCase):
    """Verify exact encapsulation overhead, MSS clamping margins, PMTUD, and OSPF MTU checks."""

    def test_exact_overhead_math_ipv4_and_ipv6(self) -> None:
        self.assertEqual(am.compute_encap_overhead("GRE", 4), 24)
        self.assertEqual(am.compute_encap_overhead("VXLAN", 4), 50)
        self.assertEqual(am.compute_encap_overhead("IPSEC_AES_GCM", 4), 56)
        self.assertEqual(am.compute_encap_overhead("GRE_OVER_IPSEC", 4), 76)
        self.assertEqual(am.compute_encap_overhead("GRE", 6), 44)
        self.assertEqual(am.compute_encap_overhead("VXLAN", 6), 70)
        self.assertEqual(am.compute_encap_overhead("IPSEC_AES_GCM", 6), 76)
        self.assertEqual(am.compute_encap_overhead("GRE_OVER_IPSEC", 6), 96)
        self.assertEqual(am.compute_encap_overhead("IPSEC_AES_GCM", 4, nat_t_enabled=True), 64)

    def test_clean_snapshot_exits_zero(self) -> None:
        report = am.audit_mtu_mss(make_clean_mtu())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])
        p = report.path_summaries[0]
        self.assertEqual(p.encap_overhead_bytes, 76)
        self.assertEqual(p.calculated_inner_pmtu, 1424)
        self.assertEqual(p.max_safe_tcp_mss, 1384)
        self.assertEqual(p.mss_margin_bytes, 24)

    def test_mss_exceeds_pmtu_and_icmp_ptb_blocked_exit_two(self) -> None:
        doc = make_clean_mtu()
        p = doc["overlay_paths"][0]
        p["outer_ip_version"] = 6
        p["inner_ip_version"] = 6  # 1500 - 96 = 1404 PMTU; max_safe_mss = 1404 - 60 = 1344
        p["tunnel_ip_mtu"] = 1424  # > 1404!
        p["configured_tcp_mss"] = 1360  # > 1344!
        p["icmp_ptb_blocked"] = True

        report = am.audit_mtu_mss(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue(
            {
                "TUNNEL_MTU_EXCEEDS_UNDERLAY_CAPACITY",
                "TCP_MSS_EXCEEDS_PATH_MTU_BLACKHOLE",
                "ICMP_PTB_BLOCKED_BREAKS_PMTUD",
            }.issubset(cats)
        )

    def test_vxlan_underlay_below_1550_and_ospf_mtu_ignore_mismatch(self) -> None:
        doc = make_clean_mtu()
        doc["overlay_paths"][0] = {
            "path_name": "vxlan-1500",
            "encap_type": "VXLAN",
            "outer_ip_version": 4,
            "inner_ip_version": 4,
            "underlay_l3_mtu": 1500,
            "underlay_min_hop_mtu": 1500,
            "tunnel_ip_mtu": 1450,
            "configured_tcp_mss": 1400,
        }
        doc["ospf_links"][0]["b_l3_mtu"] = 1500
        doc["ospf_links"][0]["a_mtu_ignore"] = True
        report = am.audit_mtu_mss(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("VXLAN_UNDERLAY_BELOW_JUMBO_MINIMUM", cats)
        self.assertIn("OSPF_MTU_IGNORE_HIDES_UNDERLAY_MISMATCH", cats)

    def test_warnings_only_tight_mss_margin_and_unnecessary_mtu_ignore(self) -> None:
        doc = make_clean_mtu()
        # GRE_OVER_IPSEC v4 max_safe_mss = 1384; 1380 leaves only 4B margin (<12B)
        doc["overlay_paths"][0]["configured_tcp_mss"] = 1380
        doc["ospf_links"][0]["a_mtu_ignore"] = True
        report = am.audit_mtu_mss(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        cats = {f.category for f in report.findings}
        self.assertEqual(
            cats,
            {"TCP_MSS_CLAMP_MARGIN_TIGHT", "OSPF_MTU_IGNORE_CONFIGURED_UNNECESSARILY"},
        )

    def test_boundary_exact_12_byte_margin_is_healthy(self) -> None:
        doc = make_clean_mtu()
        # max_safe_mss = 1384; 1384 - 12 = 1372 -> exact 12B margin is HEALTHY!
        doc["overlay_paths"][0]["configured_tcp_mss"] = 1372
        report = am.audit_mtu_mss(doc)
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)

    def test_bundled_fixture_evaluates_healthy_warn_critical(self) -> None:
        doc = am.load_input(LAB_DIR / "sample_input.json")
        report = am.audit_mtu_mss(doc)
        self.assertEqual(report.exit_code, 2)
        by_path = {p.path_name: p for p in report.path_summaries}
        self.assertEqual(by_path["wan-gre-ipsec-v4"].status, "HEALTHY")
        self.assertEqual(by_path["dc-vxlan-jumbo-v4"].status, "HEALTHY")
        self.assertEqual(by_path["branch-gre-tight-mss"].status, "WARN")
        self.assertEqual(by_path["ipv6-ipsec-faulty"].status, "CRITICAL")
        self.assertEqual(by_path["dc-vxlan-1500-underlay"].status, "CRITICAL")

    def test_invalid_inputs_and_cli_outputs(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text('{"overlay_paths":[{"path_name":"p1","encap_type":"UNKNOWN","underlay_l3_mtu":1500}]}', encoding="utf-8")
            with self.assertRaises(am.MtuMssInputError):
                am.load_input(bad)

            proc_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_mtu_mss.py"), str(bad)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_bad.returncode, 2)

            out_md = Path(tmp) / "mtu.md"
            proc_md = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_mtu_mss.py"), "--format", "md", "--out", str(out_md)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_md.returncode, 2)
            self.assertIn("OSPF_L3_MTU_MISMATCH_EXSTART_STALL", out_md.read_text(encoding="utf-8"))

            clean = Path(tmp) / "clean.json"
            clean.write_text(json.dumps(make_clean_mtu()), encoding="utf-8")
            proc_ok = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_mtu_mss.py"), "--input", str(clean), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_ok.returncode, 0)
            self.assertEqual(json.loads(proc_ok.stdout)["status"], "HEALTHY")


if __name__ == "__main__":
    unittest.main()
