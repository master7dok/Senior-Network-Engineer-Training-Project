#!/usr/bin/env python3
"""Unit tests for multisite-dr-dependencies."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import evaluate_dr_dependencies  # noqa: E402


def _clean_dr_input() -> dict:
    return {
        "dr_plan_id": "DR-CLEAN-01",
        "policy": {"max_evidence_age_minutes": 30},
        "dependencies": {
            "network": {
                "status": "UP",
                "bgp_evpn_sessions_up": True,
                "dci_rtt_ms": 5.0,
                "max_dci_rtt_ms": 20.0,
                "packet_loss_pct": 0.0,
                "max_packet_loss_pct": 0.1,
                "evidence_age_minutes": 5,
            },
            "stateful_firewall": {
                "failover_state": "ACTIVE_STANDBY_READY",
                "session_table_synced": True,
                "nat_policy_parity": True,
                "asymmetric_drop_risk": False,
                "evidence_age_minutes": 5,
            },
            "storage_replication": {
                "mode": "sync",
                "replication_state": "IN_SYNC",
                "rpo_lag_seconds": 0,
                "max_allowed_lag_seconds": 5,
                "split_brain_detected": False,
                "dr_volume_writable": True,
                "evidence_age_minutes": 5,
            },
            "db_readiness": {
                "cluster_role": "STANDBY_READY",
                "redo_apply_lag_seconds": 2,
                "max_redo_lag_seconds": 15,
                "quorum_healthy": True,
                "backup_consistent": True,
                "evidence_age_minutes": 5,
            },
            "app_validation": {
                "canary_probes_passed": True,
                "synthetic_tx_success_pct": 99.9,
                "min_tx_success_pct": 99.0,
                "secret_kms_reachable": True,
                "evidence_age_minutes": 5,
            },
            "dns_gslb": {
                "gslb_pool_status": "HEALTHY",
                "health_monitors_passing": True,
                "ttl_seconds": 30,
                "max_ttl_seconds": 60,
                "authoritative_records_synced": True,
                "evidence_age_minutes": 5,
            },
        },
    }


class TestDrDependencies(unittest.TestCase):
    def test_all_6_layers_healthy_returns_ready(self) -> None:
        report = evaluate_dr_dependencies.evaluate_dr_dependencies(_clean_dr_input())
        self.assertEqual(report["decision"], "READY")
        self.assertTrue(report["safe_to_failover"])
        self.assertTrue(report["network_up"])
        self.assertFalse(report["network_up_only_illusion"])

    def test_network_up_alone_yields_hold_when_db_or_storage_lacks_evidence(self) -> None:
        missing_db = _clean_dr_input()
        del missing_db["dependencies"]["db_readiness"]
        r1 = evaluate_dr_dependencies.evaluate_dr_dependencies(missing_db)
        self.assertEqual(r1["decision"], "HOLD")
        self.assertTrue(r1["network_up"])
        self.assertTrue(r1["network_up_only_illusion"])
        self.assertEqual(r1["summary"]["hold_layers"], ["db_readiness"])

        stale_storage = _clean_dr_input()
        stale_storage["dependencies"]["storage_replication"]["evidence_age_minutes"] = 31
        r2 = evaluate_dr_dependencies.evaluate_dr_dependencies(stale_storage)
        self.assertEqual(r2["decision"], "HOLD")
        self.assertTrue(r2["network_up_only_illusion"])

    def test_network_up_alone_yields_blocked_when_storage_db_or_dns_fails(self) -> None:
        split_storage = _clean_dr_input()
        split_storage["dependencies"]["storage_replication"]["replication_state"] = "BROKEN"
        split_storage["dependencies"]["storage_replication"]["split_brain_detected"] = True
        r1 = evaluate_dr_dependencies.evaluate_dr_dependencies(split_storage)
        self.assertEqual(r1["decision"], "BLOCKED")
        self.assertTrue(r1["network_up_only_illusion"])

        bad_db = _clean_dr_input()
        bad_db["dependencies"]["db_readiness"]["cluster_role"] = "DOWN"
        bad_db["dependencies"]["db_readiness"]["quorum_healthy"] = False
        r2 = evaluate_dr_dependencies.evaluate_dr_dependencies(bad_db)
        self.assertEqual(r2["decision"], "BLOCKED")
        self.assertTrue(r2["network_up_only_illusion"])

        bad_dns = _clean_dr_input()
        bad_dns["dependencies"]["dns_gslb"]["gslb_pool_status"] = "FAILED"
        bad_dns["dependencies"]["dns_gslb"]["health_monitors_passing"] = False
        r3 = evaluate_dr_dependencies.evaluate_dr_dependencies(bad_dns)
        self.assertEqual(r3["decision"], "BLOCKED")
        self.assertTrue(r3["network_up_only_illusion"])

    def test_stateful_firewall_syncing_holds_and_asymmetric_drop_blocks(self) -> None:
        syncing = _clean_dr_input()
        syncing["dependencies"]["stateful_firewall"]["failover_state"] = "SYNCING"
        syncing["dependencies"]["stateful_firewall"]["session_table_synced"] = False
        r1 = evaluate_dr_dependencies.evaluate_dr_dependencies(syncing)
        self.assertEqual(r1["decision"], "HOLD")
        self.assertTrue(r1["network_up_only_illusion"])

        asym = _clean_dr_input()
        asym["dependencies"]["stateful_firewall"]["failover_state"] = "FAILED"
        asym["dependencies"]["stateful_firewall"]["asymmetric_drop_risk"] = True
        r2 = evaluate_dr_dependencies.evaluate_dr_dependencies(asym)
        self.assertEqual(r2["decision"], "BLOCKED")

    def test_app_validation_kms_unreachable_blocks_even_when_network_up(self) -> None:
        data = _clean_dr_input()
        data["dependencies"]["app_validation"]["canary_probes_passed"] = False
        data["dependencies"]["app_validation"]["secret_kms_reachable"] = False
        report = evaluate_dr_dependencies.evaluate_dr_dependencies(data)
        self.assertEqual(report["decision"], "BLOCKED")
        self.assertTrue(report["network_up_only_illusion"])
        self.assertEqual(report["summary"]["blocked_layers"], ["app_validation"])

    def test_contradictory_network_and_dns_evidence_blocks(self) -> None:
        data = _clean_dr_input()
        data["dependencies"]["network"]["bgp_evpn_sessions_up"] = False  # status=UP contradicts False
        data["dependencies"]["dns_gslb"]["ttl_seconds"] = 300  # HEALTHY contradicts ttl > max_ttl=60
        report = evaluate_dr_dependencies.evaluate_dr_dependencies(data)
        self.assertEqual(report["decision"], "BLOCKED")
        self.assertFalse(report["network_up"])
        self.assertFalse(report["network_up_only_illusion"])

    def test_freshness_boundary_30_minutes_ready(self) -> None:
        data = _clean_dr_input()
        data["dependencies"]["dns_gslb"]["evidence_age_minutes"] = 30
        self.assertEqual(evaluate_dr_dependencies.evaluate_dr_dependencies(data)["decision"], "READY")

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "evaluate_dr_dependencies.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["decision"], "BLOCKED")
        self.assertTrue(payload["network_up"])
        self.assertTrue(payload["network_up_only_illusion"])
        self.assertEqual(payload["device_tested"], 0)
        self.assertEqual(payload["summary"]["hold_layers"], ["db_readiness"])
        self.assertEqual(
            payload["summary"]["blocked_layers"],
            ["stateful_firewall", "storage_replication", "dns_gslb"],
        )


if __name__ == "__main__":
    unittest.main()
