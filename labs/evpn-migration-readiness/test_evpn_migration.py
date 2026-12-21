#!/usr/bin/env python3
"""Unit tests for evpn-migration-readiness."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import check_evpn_migration  # noqa: E402


def _clean_migration_input() -> dict:
    return {
        "fabric_name": "CLEAN-MIGRATION",
        "policy": {
            "max_evidence_age_minutes": 60,
            "min_rollback_window_minutes": 45,
            "max_pilot_vlans": 5,
        },
        "gates": {
            "prechecks": {
                "passed": True,
                "critical_alarms": 0,
                "stp_disputes": 0,
                "vpc_suspended_ports": 0,
                "evidence_age_minutes": 5,
            },
            "checkpoint_backup": {
                "verified": True,
                "devices_backed_up": 6,
                "devices_expected": 6,
                "checksum_verified": True,
                "evidence_age_minutes": 10,
            },
            "underlay_mtu_9216": {
                "compliant": True,
                "min_observed_mtu": 9216,
                "interfaces_checked": 24,
                "evidence_age_minutes": 10,
            },
            "retain_route_target_all": {
                "enabled_on_all_spines": True,
                "spine_rr_states": {"spine-01": True, "spine-02": True},
                "evidence_age_minutes": 10,
            },
            "bum_mode_match": {
                "consistent": True,
                "expected_mode": "ingress-replication",
                "leaf_modes": {"leaf-01": "ingress-replication", "leaf-02": "ingress-replication"},
                "evidence_age_minutes": 10,
            },
            "anycast_gw_mac_parity": {
                "parity_ok": True,
                "expected_mac": "02:00:00:01:00:01",
                "leaf_macs": {"leaf-01": "0200.0001.0001", "leaf-02": "02:00:00:01:00:01"},
                "evidence_age_minutes": 10,
            },
            "advertise_pip_vpc_borders": {
                "enabled_on_all_vpc_borders": True,
                "vpc_border_leaves": {"border-01a": True, "border-01b": True},
                "evidence_age_minutes": 10,
            },
            "rollback_window": {
                "approved": True,
                "change_ticket": "CHG-1001",
                "window_minutes": 90,
                "estimated_rollback_minutes": 20,
                "rollback_tested": True,
                "evidence_age_minutes": 15,
            },
            "pilot_wave": {
                "defined": True,
                "pilot_vlans": [101, 102],
                "pilot_leaves": ["leaf-01", "leaf-02"],
                "canary_checks_defined": True,
                "evidence_age_minutes": 5,
            },
        },
    }


class TestEvpnMigrationReadiness(unittest.TestCase):
    def test_all_9_fresh_consistent_gates_return_go(self) -> None:
        report = check_evpn_migration.check_evpn_migration(_clean_migration_input())
        self.assertEqual(report["decision"], "GO")
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["passed_gates"], 9)
        self.assertEqual(report["abort_gates"]["pre_cutover_blockers"], [])
        self.assertEqual(len(report["abort_gates"]["runtime_abort_triggers"]), 4)

    def test_missing_gate_or_missing_age_blocks_with_missing_evidence(self) -> None:
        data = _clean_migration_input()
        del data["gates"]["pilot_wave"]
        del data["gates"]["prechecks"]["evidence_age_minutes"]
        report = check_evpn_migration.check_evpn_migration(data)
        self.assertEqual(report["decision"], "NO_GO")
        self.assertEqual(report["summary"]["classifications"]["MISSING_EVIDENCE"], 2)

    def test_stale_evidence_boundary_blocks(self) -> None:
        data = _clean_migration_input()
        data["gates"]["checkpoint_backup"]["evidence_age_minutes"] = 60  # exact boundary -> fresh
        ok_report = check_evpn_migration.check_evpn_migration(data)
        self.assertEqual(ok_report["decision"], "GO")

        data["gates"]["checkpoint_backup"]["evidence_age_minutes"] = 61  # > 60 -> stale
        stale_report = check_evpn_migration.check_evpn_migration(data)
        self.assertEqual(stale_report["decision"], "NO_GO")
        self.assertEqual(stale_report["summary"]["classifications"]["STALE_EVIDENCE"], 1)

    def test_contradictory_prechecks_mtu_and_anycast_mac_block(self) -> None:
        data = _clean_migration_input()
        data["gates"]["prechecks"]["stp_disputes"] = 2  # passed=True contradicts disputes=2
        data["gates"]["underlay_mtu_9216"]["min_observed_mtu"] = 1500  # compliant=True contradicts 1500
        data["gates"]["anycast_gw_mac_parity"]["leaf_macs"]["leaf-02"] = "02:00:00:01:00:99"  # parity_ok=True contradicts mismatch
        report = check_evpn_migration.check_evpn_migration(data)
        self.assertEqual(report["decision"], "NO_GO")
        self.assertEqual(report["summary"]["classifications"]["CONTRADICTORY_EVIDENCE"], 3)

    def test_contradictory_retain_rt_and_advertise_pip_block(self) -> None:
        data = _clean_migration_input()
        data["gates"]["retain_route_target_all"]["spine_rr_states"]["spine-02"] = False
        data["gates"]["advertise_pip_vpc_borders"]["vpc_border_leaves"]["border-01b"] = False
        report = check_evpn_migration.check_evpn_migration(data)
        self.assertEqual(report["decision"], "NO_GO")
        self.assertEqual(report["summary"]["classifications"]["CONTRADICTORY_EVIDENCE"], 2)

    def test_bum_mode_mismatch_fails_gate(self) -> None:
        data = _clean_migration_input()
        data["gates"]["bum_mode_match"]["consistent"] = False
        data["gates"]["bum_mode_match"]["leaf_modes"]["leaf-02"] = "multicast"
        report = check_evpn_migration.check_evpn_migration(data)
        self.assertEqual(report["decision"], "NO_GO")
        self.assertIn("bum_mode_match", report["summary"]["blocking_gate_names"])

    def test_rollback_window_below_minimum_and_oversized_pilot_wave_block(self) -> None:
        data = _clean_migration_input()
        data["gates"]["rollback_window"]["approved"] = False
        data["gates"]["rollback_window"]["window_minutes"] = 30
        data["gates"]["pilot_wave"]["pilot_vlans"] = [10, 20, 30, 40, 50, 60]  # > max_pilot_vlans=5
        report = check_evpn_migration.check_evpn_migration(data)
        self.assertEqual(report["decision"], "NO_GO")
        self.assertIn("rollback_window", report["summary"]["blocking_gate_names"])
        self.assertIn("pilot_wave", report["summary"]["blocking_gate_names"])

    def test_invalid_bum_mode_raises_value_error(self) -> None:
        data = _clean_migration_input()
        data["gates"]["bum_mode_match"]["expected_mode"] = "broadcast-flood"
        with self.assertRaises(ValueError):
            check_evpn_migration.check_evpn_migration(data)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "check_evpn_migration.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["decision"], "NO_GO")
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        self.assertEqual(payload["summary"]["total_gates"], 9)
        self.assertEqual(payload["summary"]["failed_gates"], 4)
        self.assertEqual(
            payload["summary"]["blocking_gate_names"],
            ["retain_route_target_all", "bum_mode_match", "advertise_pip_vpc_borders", "rollback_window"],
        )


if __name__ == "__main__":
    unittest.main()
