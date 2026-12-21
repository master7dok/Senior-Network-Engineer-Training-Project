#!/usr/bin/env python3
"""Unit tests for multisite-maintenance-readiness."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import check_gir_readiness  # noqa: E402


def _clean_gir_input() -> dict:
    return {
        "policy": {
            "max_evidence_age_minutes": 60,
            "warn_post_drain_utilization_pct": 70,
            "max_post_drain_utilization_pct": 80,
        },
        "device_profile": {
            "hostname": "site1-bgw-02",
            "model": "N9K-C93180YC-FX3",
            "role": "border-gateway",
            "os_version": "10.3(4a)",
            "gir_supported": True,
        },
        "evidence": {
            "backup": {
                "verified": True,
                "checkpoint_created": True,
                "remote_archive_synced": True,
                "checksum_verified": True,
                "evidence_age_minutes": 10,
            },
            "redundancy": {
                "dual_homed_verified": True,
                "single_homed_hosts": 0,
                "redundant_uplinks_available": 2,
                "evidence_age_minutes": 10,
            },
            "post_drain_capacity": {
                "capacity_ok": True,
                "pre_drain_utilization_pct": 30.0,
                "peer_current_utilization_pct": 28.0,
                "projected_post_drain_utilization_pct": 58.0,
                "evidence_age_minutes": 10,
            },
            "compatibility_matrix": {
                "matrix_verified": True,
                "target_os_version": "10.3(4a)",
                "gir_compatible": True,
                "known_critical_bugs": 0,
                "evidence_age_minutes": 10,
            },
            "vpc_bgw_peer_health": {
                "peer_node": "site1-bgw-01",
                "vpc_domain_status": "up",
                "peer_link_up": True,
                "keepalive_up": True,
                "bgw_evpn_sessions_established": True,
                "peer_healthy": True,
                "evidence_age_minutes": 10,
            },
        },
        "operational_window": {
            "change_ticket": "CHG-1001",
            "window_approved": True,
            "bgp_graceful_shutdown_configured": True,
            "minor_warnings": 0,
            "evidence_age_minutes": 10,
        },
    }


class TestGirReadiness(unittest.TestCase):
    def test_clean_supported_node_returns_go(self) -> None:
        report = check_gir_readiness.check_gir_readiness(_clean_gir_input())
        self.assertEqual(report["decision"], "GO")
        self.assertTrue(report["safe_to_enter_gir"])
        self.assertEqual(report["summary"]["mandatory_gates_passed"], 5)

    def test_unsupported_or_unknown_model_returns_unsupported_model(self) -> None:
        legacy = _clean_gir_input()
        legacy["device_profile"]["model"] = "N3K-C3064PQ"
        self.assertEqual(check_gir_readiness.check_gir_readiness(legacy)["decision"], "UNSUPPORTED_MODEL")

        unknown = _clean_gir_input()
        unknown["device_profile"]["model"] = "VENDOR-X-999"
        r2 = check_gir_readiness.check_gir_readiness(unknown)
        self.assertEqual(r2["decision"], "UNSUPPORTED_MODEL")
        self.assertFalse(r2["safe_to_enter_gir"])

    def test_missing_or_stale_mandatory_evidence_never_returns_go(self) -> None:
        for gate in check_gir_readiness.MANDATORY_GATES:
            missing = _clean_gir_input()
            del missing["evidence"][gate]
            r_miss = check_gir_readiness.check_gir_readiness(missing)
            self.assertEqual(r_miss["decision"], "INSUFFICIENT_EVIDENCE")
            self.assertFalse(r_miss["safe_to_enter_gir"])

            stale = _clean_gir_input()
            stale["evidence"][gate]["evidence_age_minutes"] = 61
            r_stale = check_gir_readiness.check_gir_readiness(stale)
            self.assertEqual(r_stale["decision"], "INSUFFICIENT_EVIDENCE")
            self.assertFalse(r_stale["safe_to_enter_gir"])

    def test_freshness_boundary_60_minutes_is_go(self) -> None:
        data = _clean_gir_input()
        data["evidence"]["backup"]["evidence_age_minutes"] = 60
        self.assertEqual(check_gir_readiness.check_gir_readiness(data)["decision"], "GO")

    def test_contradictory_evidence_returns_no_go(self) -> None:
        d1 = _clean_gir_input()
        d1["evidence"]["backup"]["checksum_verified"] = False  # verified=True contradicts checksum=False
        self.assertEqual(check_gir_readiness.check_gir_readiness(d1)["decision"], "NO_GO")

        d2 = _clean_gir_input()
        d2["evidence"]["redundancy"]["single_homed_hosts"] = 4  # dual_homed_verified=True contradicts 4 single-homed
        self.assertEqual(check_gir_readiness.check_gir_readiness(d2)["decision"], "NO_GO")

        d3 = _clean_gir_input()
        d3["evidence"]["compatibility_matrix"]["known_critical_bugs"] = 1
        self.assertEqual(check_gir_readiness.check_gir_readiness(d3)["decision"], "NO_GO")

        d4 = _clean_gir_input()
        d4["evidence"]["vpc_bgw_peer_health"]["bgw_evpn_sessions_established"] = False
        self.assertEqual(check_gir_readiness.check_gir_readiness(d4)["decision"], "NO_GO")

    def test_capacity_warning_band_or_unapproved_window_returns_hold(self) -> None:
        cap_warn = _clean_gir_input()
        cap_warn["evidence"]["post_drain_capacity"]["projected_post_drain_utilization_pct"] = 75.0
        r1 = check_gir_readiness.check_gir_readiness(cap_warn)
        self.assertEqual(r1["decision"], "HOLD")
        self.assertFalse(r1["safe_to_enter_gir"])

        unapproved = _clean_gir_input()
        unapproved["operational_window"]["window_approved"] = False
        r2 = check_gir_readiness.check_gir_readiness(unapproved)
        self.assertEqual(r2["decision"], "HOLD")

    def test_impossible_projected_capacity_below_peer_current_returns_no_go(self) -> None:
        data = _clean_gir_input()
        data["evidence"]["post_drain_capacity"]["peer_current_utilization_pct"] = 50.0
        data["evidence"]["post_drain_capacity"]["projected_post_drain_utilization_pct"] = 40.0
        self.assertEqual(check_gir_readiness.check_gir_readiness(data)["decision"], "NO_GO")

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "check_gir_readiness.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["decision"], "NO_GO")
        self.assertFalse(payload["safe_to_enter_gir"])
        self.assertEqual(payload["device_tested"], 0)
        self.assertEqual(
            payload["summary"]["blocking_sources"],
            ["backup", "post_drain_capacity", "vpc_bgw_peer_health"],
        )


if __name__ == "__main__":
    unittest.main()
