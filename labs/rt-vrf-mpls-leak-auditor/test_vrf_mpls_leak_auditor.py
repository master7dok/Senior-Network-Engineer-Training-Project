#!/usr/bin/env python3
"""Unit tests for MPLS L3VPN VRF Route-Target Leak, RD, PHP EXP QoS & LDP Auditor."""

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

import audit_vrf_mpls_leak as av  # noqa: E402


def make_clean_vrf_mpls() -> dict:
    """Create a compliant VRF + MPLS PHP + LDP snapshot."""
    return {
        "metadata": {"site": "test-mpls", "collected_utc": "2026-12-18T19:15:00Z"},
        "vrfs": [
            {
                "pe_router": "pe-01",
                "vrf_name": "PCI-PROD",
                "security_zone": "PCI",
                "rd": "10.255.0.1:101",
                "export_rts": ["65100:101"],
                "import_rts": ["65100:101"],
                "max_routes": 5000,
                "current_routes": 500,
            },
            {
                "pe_router": "pe-02",
                "vrf_name": "GUEST-WIFI",
                "security_zone": "GUEST",
                "rd": "10.255.0.2:300",
                "export_rts": ["65100:300"],
                "import_rts": ["65100:300"],
                "max_routes": 5000,
                "current_routes": 300,
            },
        ],
        "mpls_php_qos": [
            {
                "pe_router": "pe-01",
                "php_mode": "explicit-null",
                "qos_exp_preservation_required": True,
                "pipe_or_short_pipe_qos_mode": "short-pipe",
            }
        ],
        "ldp_sessions": [
            {
                "local_router": "pe-01",
                "peer_router": "pe-02",
                "local_lsr_id": "10.255.0.1",
                "peer_lsr_id": "10.255.0.2",
                "session_type": "targeted",
                "ldp_state": "Operational",
                "igp_rib_prefix": "10.255.0.2/32",
                "igp_prefix_length": 32,
                "igp_reachable": True,
                "ldp_igp_sync_enabled": True,
                "session_protection_enabled": True,
            }
        ],
    }


class TestVrfMplsLeakAuditor(unittest.TestCase):
    """Verify RD uniqueness, RT cross-zone isolation, PHP QoS EXP, and LDP/IGP /32 checks."""

    def test_clean_vrf_mpls_exits_zero(self) -> None:
        report = av.audit_vrf_mpls_leak(make_clean_vrf_mpls())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])

    def test_detects_prohibited_guest_to_pci_rt_leak_and_duplicate_rd(self) -> None:
        doc = make_clean_vrf_mpls()
        doc["vrfs"][1]["import_rts"].append("65100:101")  # GUEST imports PCI!
        doc["vrfs"].append(
            {
                "pe_router": "pe-01",
                "vrf_name": "IOT-TEST",
                "security_zone": "IOT",
                "rd": "10.255.0.1:101",  # dup RD on pe-01 AND across different VRFs!
                "export_rts": ["65100:400"],
                "import_rts": ["65100:400"],
            }
        )
        report = av.audit_vrf_mpls_leak(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue(
            {
                "PROHIBITED_VRF_RT_CROSS_ZONE_LEAK",
                "VRF_DUPLICATE_RD_ON_PE",
                "VRF_RD_COLLISION_ACROSS_DIFFERENT_VRFS",
            }.issubset(cats)
        )

    def test_implicit_null_php_breaks_exp_qos_preservation(self) -> None:
        doc = make_clean_vrf_mpls()
        doc["mpls_php_qos"][0]["php_mode"] = "implicit-null"
        report = av.audit_vrf_mpls_leak(doc)
        self.assertEqual(report.exit_code, 2)
        self.assertEqual([f.category for f in report.findings], ["MPLS_IMPLICIT_NULL_PHP_BREAKS_EXP_QOS"])

    def test_ldp_igp_summary_route_not_slash32_and_unreachable(self) -> None:
        doc = make_clean_vrf_mpls()
        doc["ldp_sessions"][0]["igp_rib_prefix"] = "10.255.0.0/24"
        doc["ldp_sessions"][0]["igp_prefix_length"] = 24
        doc["ldp_sessions"][0]["ldp_state"] = "Down"
        report = av.audit_vrf_mpls_leak(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("LDP_IGP_LOOPBACK_NOT_SLASH_32", cats)
        self.assertIn("LDP_SESSION_DOWN", cats)

        doc2 = make_clean_vrf_mpls()
        doc2["ldp_sessions"][0]["igp_reachable"] = False
        self.assertIn("LDP_PEER_LOOPBACK_UNREACHABLE_IN_IGP", {f.category for f in av.audit_vrf_mpls_leak(doc2).findings})

    def test_warnings_only_shared_rd_route_util_and_ldp_sync(self) -> None:
        doc = make_clean_vrf_mpls()
        doc["vrfs"].append(
            {
                "pe_router": "pe-02",
                "vrf_name": "PCI-PROD",
                "security_zone": "PCI",
                "rd": "10.255.0.1:101",  # shared RD across PEs for same VRF
                "export_rts": ["65100:101"],
                "import_rts": ["65100:101"],
                "max_routes": 1000,
                "current_routes": 900,
            }
        )
        doc["ldp_sessions"][0]["ldp_igp_sync_enabled"] = False
        doc["ldp_sessions"][0]["session_protection_enabled"] = False
        report = av.audit_vrf_mpls_leak(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        cats = {f.category for f in report.findings}
        self.assertTrue(
            {
                "VRF_SHARED_RD_HIDES_MULTIPATH_PATHS",
                "VRF_MAXIMUM_ROUTES_NEAR_LIMIT",
                "LDP_IGP_SYNC_DISABLED_BLACKHOLE_RISK",
                "LDP_SESSION_PROTECTION_DISABLED",
            }.issubset(cats)
        )

    def test_bundled_fixture_evaluates_healthy_warn_critical(self) -> None:
        doc = av.load_input(LAB_DIR / "sample_input.json")
        report = av.audit_vrf_mpls_leak(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue(
            {
                "PROHIBITED_VRF_RT_CROSS_ZONE_LEAK",
                "VRF_DUPLICATE_RD_ON_PE",
                "MPLS_IMPLICIT_NULL_PHP_BREAKS_EXP_QOS",
                "LDP_IGP_LOOPBACK_NOT_SLASH_32",
                "LDP_SESSION_DOWN",
            }.issubset(cats)
        )

    def test_invalid_inputs_and_cli_formats(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text('{"mpls_php_qos":[{"pe_router":"pe-01","php_mode":"bogus"}]}', encoding="utf-8")
            with self.assertRaises(av.VrfMplsInputError):
                av.load_input(bad)

            proc_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_vrf_mpls_leak.py"), "--input", str(bad)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_bad.returncode, 2)

            out_md = Path(tmp) / "vrf_mpls.md"
            proc_md = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_vrf_mpls_leak.py"), "--format", "md", "--out", str(out_md)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_md.returncode, 2)
            self.assertIn("PROHIBITED_VRF_RT_CROSS_ZONE_LEAK", out_md.read_text(encoding="utf-8"))

            clean = Path(tmp) / "clean.json"
            clean.write_text(json.dumps(make_clean_vrf_mpls()), encoding="utf-8")
            proc_ok = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_vrf_mpls_leak.py"), "--input", str(clean), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_ok.returncode, 0)
            self.assertEqual(json.loads(proc_ok.stdout)["status"], "HEALTHY")


if __name__ == "__main__":
    unittest.main()
