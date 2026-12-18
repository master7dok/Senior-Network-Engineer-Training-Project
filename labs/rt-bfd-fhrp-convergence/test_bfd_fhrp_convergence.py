#!/usr/bin/env python3
"""Unit tests for Asymmetric RFC 5880 BFD & HSRPv2/VRRPv3 Convergence Auditor."""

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

import audit_bfd_fhrp as ab  # noqa: E402


def make_clean_convergence() -> dict:
    """Create a compliant BFD + FHRP convergence fixture."""
    return {
        "metadata": {"site": "test-conv", "collected_utc": "2026-12-18T19:05:00Z"},
        "bfd_sessions": [
            {
                "session_name": "core-hw-bfd",
                "platform": "ASR1002-HX",
                "offload_mode": "hardware_offload",
                "state": "Up",
                "local_desired_min_tx_ms": 50,
                "local_required_min_rx_ms": 50,
                "local_detect_mult": 3,
                "remote_desired_min_tx_ms": 100,
                "remote_required_min_rx_ms": 75,
                "remote_detect_mult": 3,
                "c_bit_set": True,
                "peer_c_bit_set": True,
                "graceful_restart_or_xfsu_enabled": True,
                "igp_dead_timer_ms": 40000,
            }
        ],
        "fhrp_groups": [
            {
                "router_name": "gw-01",
                "interface": "Vlan100",
                "protocol": "VRRPv3",
                "group_id": 10,
                "vip_version": "ipv6",
                "role": "Master",
                "intended_primary": True,
                "preempt": True,
                "preempt_delay_min_sec": 120,
                "igp_bgp_convergence_sec": 45,
                "hello_ms": 1000,
                "hold_ms": 3000,
                "tracked_uplinks_configured": True,
                "fhrp_offloaded": True,
            }
        ],
    }


class TestBfdFhrpConvergence(unittest.TestCase):
    """Verify asymmetric RFC 5880 BFD math, C-bit GR rules, and FHRP preempt delays."""

    def test_clean_asymmetric_math_and_exits_zero(self) -> None:
        doc = make_clean_convergence()
        report = ab.audit_bfd_fhrp(doc)
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])
        b = report.bfd_summaries[0]
        # l2r = max(50, 75) = 75ms; remote_detect = 3 * 75 = 225ms
        # r2l = max(100, 50) = 100ms; local_detect = 3 * 100 = 300ms
        self.assertEqual(b.local_to_remote_interval_ms, 75.0)
        self.assertEqual(b.remote_to_local_interval_ms, 100.0)
        self.assertEqual(b.remote_detect_ms, 225.0)
        self.assertEqual(b.local_detect_ms, 300.0)

    def test_software_punt_sub50ms_and_missing_c_bit_with_gr_exit_two(self) -> None:
        doc = make_clean_convergence()
        b = doc["bfd_sessions"][0]
        b["offload_mode"] = "software_punted"
        b["local_desired_min_tx_ms"] = 20
        b["remote_required_min_rx_ms"] = 20
        b["c_bit_set"] = False
        b["graceful_restart_or_xfsu_enabled"] = True

        report = ab.audit_bfd_fhrp(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("BFD_AGGRESSIVE_TIMER_ON_SOFTWARE_PUNT", cats)
        self.assertIn("BFD_MISSING_C_BIT_BREAKS_GR_XFSU", cats)

    def test_fhrp_preempt_delay_shorter_than_convergence_and_legacy_ipv6(self) -> None:
        doc = make_clean_convergence()
        g = doc["fhrp_groups"][0]
        g["protocol"] = "HSRPv1"
        g["vip_version"] = "ipv6"
        g["preempt_delay_min_sec"] = 20
        g["igp_bgp_convergence_sec"] = 45
        g["hold_ms"] = 2000

        report = ab.audit_bfd_fhrp(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue(
            {
                "FHRP_LEGACY_VERSION_UNSUPPORTED_FOR_IPV6",
                "FHRP_PREEMPT_DELAY_SHORTER_THAN_ROUTING_CONVERGENCE",
                "FHRP_HOLD_TIME_TOO_SHORT",
            }.issubset(cats)
        )

    def test_warnings_only_exit_one_on_tight_preempt_and_asymmetric_skew(self) -> None:
        doc = make_clean_convergence()
        b = doc["bfd_sessions"][0]
        b["local_detect_mult"] = 2
        b["remote_desired_min_tx_ms"] = 300
        b["remote_detect_mult"] = 5  # local_detect=1500ms vs remote_detect=150ms (10x skew!)
        g = doc["fhrp_groups"][0]
        g["preempt_delay_min_sec"] = 50  # >= 45s but < 1.5*45=67.5s
        g["tracked_uplinks_configured"] = False

        report = ab.audit_bfd_fhrp(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        cats = {f.category for f in report.findings}
        self.assertTrue(
            {
                "BFD_LOW_DETECT_MULTIPLIER",
                "BFD_ASYMMETRIC_DETECTION_SKEW",
                "FHRP_PREEMPT_DELAY_MARGIN_TIGHT",
                "FHRP_NO_UPLINK_OBJECT_TRACKING",
            }.issubset(cats)
        )

    def test_boundary_preempt_delay_exact_convergence_is_warn_not_critical(self) -> None:
        doc = make_clean_convergence()
        doc["fhrp_groups"][0]["preempt_delay_min_sec"] = 45
        doc["fhrp_groups"][0]["igp_bgp_convergence_sec"] = 45
        report = ab.audit_bfd_fhrp(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        self.assertEqual([f.category for f in report.findings], ["FHRP_PREEMPT_DELAY_MARGIN_TIGHT"])

    def test_rfc5880_asymmetric_detect_mult_regression_exact(self) -> None:
        doc = make_clean_convergence()
        doc["bfd_sessions"] = [
            {
                "session_name": "rfc5880-asym-exact",
                "offload_mode": "hardware_offload",
                "local_desired_min_tx_ms": 100,
                "local_required_min_rx_ms": 300,
                "local_detect_mult": 3,
                "remote_desired_min_tx_ms": 200,
                "remote_required_min_rx_ms": 50,
                "remote_detect_mult": 5,
                "graceful_restart_c_bit_preserved": True,
            }
        ]
        report = ab.audit_bfd_fhrp(doc)
        ev = report.bfd_summaries[0]
        # RFC 5880 Sec 6.8.4:
        # A detects B = B.detect_mult(5) * max(A.rx=300, B.tx=200) = 1500 ms
        # B detects A = A.detect_mult(3) * max(B.rx=50, A.tx=100) = 300 ms
        self.assertEqual(ev.local_detect_ms, 1500.0)
        self.assertEqual(ev.remote_detect_ms, 300.0)
        self.assertEqual(ev.remote_to_local_interval_ms, 300.0)
        self.assertEqual(ev.local_to_remote_interval_ms, 100.0)
        self.assertEqual(ev.local_detect_ms / ev.remote_detect_ms, 5.0)
        self.assertIn("BFD_ASYMMETRIC_DETECTION_SKEW", {f.category for f in report.findings})

    def test_bundled_fixture_evaluates_healthy_warn_critical(self) -> None:
        doc = ab.load_input(LAB_DIR / "sample_input.json")
        report = ab.audit_bfd_fhrp(doc)
        self.assertEqual(report.exit_code, 2)
        by_bfd = {b.session_name: b for b in report.bfd_summaries}
        self.assertEqual(by_bfd["wan-core-a-to-b"].status, "HEALTHY")
        self.assertEqual(by_bfd["branch-c8k-asym"].status, "WARN")
        self.assertEqual(by_bfd["c9300-svi-sub50ms-fault"].status, "CRITICAL")
        by_fhrp = {f.group_key: f for f in report.fhrp_summaries}
        self.assertEqual(by_fhrp["dist-01:Vlan100#100"].status, "HEALTHY")
        self.assertEqual(by_fhrp["dist-02:Vlan200#200"].status, "WARN")
        self.assertEqual(by_fhrp["edge-gw-03-faulty:Vlan300#300"].status, "CRITICAL")

    def test_invalid_inputs_and_cli_formats(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text('{"bfd_sessions":[{"session_name":"b1","offload_mode":"hardware_offload","local_desired_min_tx_ms":true,"local_required_min_rx_ms":50,"local_detect_mult":3}]}', encoding="utf-8")
            with self.assertRaises(ab.BfdFhrpInputError):
                ab.load_input(bad)

            proc_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_bfd_fhrp.py"), str(bad)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_bad.returncode, 2)

            out_md = Path(tmp) / "bfd_fhrp.md"
            proc_md = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_bfd_fhrp.py"), "--format", "md", "--out", str(out_md)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_md.returncode, 2)
            self.assertIn("BFD_MISSING_C_BIT_BREAKS_GR_XFSU", out_md.read_text(encoding="utf-8"))

            clean = Path(tmp) / "clean.json"
            clean.write_text(json.dumps(make_clean_convergence()), encoding="utf-8")
            proc_ok = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_bfd_fhrp.py"), "--input", str(clean), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_ok.returncode, 0)
            self.assertEqual(json.loads(proc_ok.stdout)["status"], "HEALTHY")


if __name__ == "__main__":
    unittest.main()
