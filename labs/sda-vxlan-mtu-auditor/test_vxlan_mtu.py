#!/usr/bin/env python3
"""Unit tests for audit_vxlan_mtu.py (stdlib unittest, offline)."""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
SCRIPT = LAB_DIR / "audit_vxlan_mtu.py"
SAMPLE = LAB_DIR / "sample_input.json"
sys.path.insert(0, str(LAB_DIR))

import audit_vxlan_mtu as mod  # noqa: E402


class TestVxlanMtuAuditor(unittest.TestCase):
    def test_exact_ipv4_and_ipv6_vxlan_gpo_overhead_math(self) -> None:
        v4 = mod.compute_overhead(
            {
                "inner_l3_mtu": 1500,
                "outer_ip_version": "ipv4",
                "inner_dot1q": False,
                "outer_dot1q": True,
                "cmd_enabled": False,
                "macsec_enabled": False,
                "ipsec_enabled": False,
            }
        )
        # L3 encap: inner_eth(14) + vxlan_gpo(8) + udp(8) + ipv4(20) = 50 -> req L3 = 1550
        # Outer wire: outer_eth(14) + dot1q(4) = 18 -> req L2 = 1568
        self.assertEqual(v4["l3_encap_overhead_bytes"], 50)
        self.assertEqual(v4["required_l3_mtu"], 1550)
        self.assertEqual(v4["required_l2_frame_mtu"], 1568)

        v6_full = mod.compute_overhead(
            {
                "inner_l3_mtu": 1500,
                "outer_ip_version": "ipv6",
                "inner_dot1q": True,
                "outer_dot1q": True,
                "cmd_enabled": True,
                "macsec_enabled": True,
                "ipsec_enabled": True,
                "ipsec_nat_t": True,
            }
        )
        # L3 encap: 14+4+8+8+8+40+(74+8) = 164 -> req L3 = 1664
        # Outer wire: 14+4+32 = 50 -> req L2 = 1714
        self.assertEqual(v6_full["l3_encap_overhead_bytes"], 164)
        self.assertEqual(v6_full["required_l3_mtu"], 1664)
        self.assertEqual(v6_full["required_l2_frame_mtu"], 1714)

    def test_clean_fabric_returns_exit_zero(self) -> None:
        payload = {
            "fabric_name": "clean-mtu-fabric",
            "recommended_l3_mtu": 9100,
            "encapsulation_profile": {"inner_l3_mtu": 1500, "outer_ip_version": "ipv4"},
            "links": [
                {"name": "core-to-edge-1", "configured_l3_mtu": 9100, "peer_l3_mtu": 9100, "configured_l2_mtu": 9216}
            ],
        }
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "clean.json"
            p.write_text(json.dumps(payload), encoding="utf-8")
            proc = subprocess.run(
                [sys.executable, "-B", str(SCRIPT), "--input", str(p), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
        self.assertEqual(proc.returncode, 0, proc.stderr)
        report = json.loads(proc.stdout)
        self.assertEqual(report["status"], "HEALTHY")
        self.assertEqual(report["links"][0]["safe_inner_l3_mtu"], 9050)

    def test_exact_boundary_mtu_passes_without_critical(self) -> None:
        payload = {
            "fabric_name": "boundary-test",
            "encapsulation_profile": {"inner_l3_mtu": 1500, "outer_ip_version": "ipv4", "outer_dot1q": True},
            "links": [
                {"name": "exact-1550", "configured_l3_mtu": 1550, "configured_l2_mtu": 1568}
            ],
        }
        report = mod.audit_vxlan_mtu(payload)
        self.assertEqual(report["status"], "HEALTHY")
        self.assertEqual(report["links"][0]["safe_inner_l3_mtu"], 1500)
        self.assertEqual(report["links"][0]["headroom_l3_bytes"], 0)

    def test_sample_detects_underprovisioned_asymmetry_and_warn(self) -> None:
        data = json.loads(SAMPLE.read_text(encoding="utf-8"))
        report = mod.audit_vxlan_mtu(data)
        codes = {f["code"] for f in report["findings"]}
        self.assertEqual(report["status"], "CRITICAL")
        self.assertIn("MTU_TRANSIT_L3_UNDERPROVISIONED", codes)
        self.assertIn("MTU_TRANSIT_L2_UNDERPROVISIONED", codes)
        self.assertIn("MTU_PEER_ASYMMETRY", codes)
        self.assertIn("MTU_BELOW_RECOMMENDED", codes)

    def test_malformed_json_exits_two(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text("{broken", encoding="utf-8")
            proc = subprocess.run(
                [sys.executable, "-B", str(SCRIPT), "--input", str(bad)],
                capture_output=True,
                text=True,
                check=False,
            )
        self.assertEqual(proc.returncode, 2)
        self.assertIn("Malformed JSON", proc.stderr)

    def test_missing_file_exits_two(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(SCRIPT), "--input", str(LAB_DIR / "missing.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        self.assertIn("not found", proc.stderr)

    def test_cli_sample_exits_two(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(SCRIPT), "--input", str(SAMPLE)],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        self.assertIn("CRITICAL", proc.stdout)


if __name__ == "__main__":
    unittest.main()
