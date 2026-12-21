#!/usr/bin/env python3
"""Unit tests for multisite-ndfc-task-monitor."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import monitor_ndfc_tasks  # noqa: E402


def _clean_task_input() -> dict:
    return {
        "fabric_name": "CLEAN-MS-FABRIC",
        "task_id": "TASK-1001",
        "operation": "config-deploy",
        "policy": {
            "max_poll_seconds": 300,
            "max_retries": 2,
            "max_reconciliation_age_minutes": 30,
            "require_post_deploy_reconciliation": True,
        },
        "poll_history": [
            {"poll_index": 1, "elapsed_seconds": 10, "state": "RUNNING", "completed_switches": 1, "total_switches": 2},
            {"poll_index": 2, "elapsed_seconds": 45, "state": "COMPLETED", "completed_switches": 2, "total_switches": 2},
        ],
        "switch_deployments": [
            {
                "switch": "bgw-01",
                "peer_group": "bgw-pair",
                "status": "SUCCESS",
                "intent_hash": "h1",
                "deployed_hash": "h1",
            },
            {
                "switch": "bgw-02",
                "peer_group": "bgw-pair",
                "status": "SUCCESS",
                "intent_hash": "h2",
                "deployed_hash": "h2",
            },
        ],
        "retry_context": {
            "attempt_number": 0,
            "idempotency_key": "idem-1001",
            "mutating_state_in_flight": False,
            "duplicate_task_detected": False,
        },
        "reconciliation": {
            "checked": True,
            "evidence_age_minutes": 2,
            "out_of_sync_switches": [],
            "pending_intents": 0,
            "drift_detected": False,
        },
    }


class TestNdfcTaskMonitor(unittest.TestCase):
    def test_clean_completed_and_reconciled_returns_pass(self) -> None:
        report = monitor_ndfc_tasks.evaluate_ndfc_task(_clean_task_input())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["outcome"], "COMPLETED_RECONCILED")
        self.assertFalse(report["retry_safety"]["safe_to_retry"])
        self.assertEqual(report["retry_safety"]["action"], "NONE")

    def test_partial_failure_with_split_peer_group_and_safe_retry(self) -> None:
        data = _clean_task_input()
        data["poll_history"][-1]["state"] = "PARTIAL_FAILURE"
        data["poll_history"][-1]["completed_switches"] = 1
        data["switch_deployments"][1]["status"] = "FAILED"
        data["reconciliation"]["out_of_sync_switches"] = ["bgw-02"]
        data["reconciliation"]["pending_intents"] = 1
        data["reconciliation"]["drift_detected"] = True

        report = monitor_ndfc_tasks.evaluate_ndfc_task(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["outcome"], "PARTIAL_FAILURE")
        self.assertEqual(len(report["switch_summary"]["split_peer_groups"]), 1)
        self.assertTrue(report["retry_safety"]["safe_to_retry"])
        self.assertEqual(report["retry_safety"]["action"], "SAFE_RETRY_FAILED_ONLY")
        self.assertEqual(report["retry_safety"]["target_switches"], ["bgw-02"])

    def test_polling_timeout_boundary_and_exceeded(self) -> None:
        exact = _clean_task_input()
        exact["poll_history"][-1]["elapsed_seconds"] = 300
        self.assertEqual(monitor_ndfc_tasks.evaluate_ndfc_task(exact)["outcome"], "COMPLETED_RECONCILED")

        over = _clean_task_input()
        over["poll_history"][-1]["elapsed_seconds"] = 301
        over["poll_history"][-1]["state"] = "RUNNING"
        over["poll_history"][-1]["completed_switches"] = 0
        for sw in over["switch_deployments"]:
            sw["status"] = "PENDING"
        report = monitor_ndfc_tasks.evaluate_ndfc_task(over)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["outcome"], "TIMED_OUT")
        self.assertTrue(report["polling"]["timed_out"])

    def test_contradictory_completed_poll_vs_failed_switch_blocks(self) -> None:
        data = _clean_task_input()
        data["switch_deployments"][1]["status"] = "FAILED"
        report = monitor_ndfc_tasks.evaluate_ndfc_task(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["outcome"], "CONTRADICTORY_EVIDENCE")
        self.assertFalse(report["retry_safety"]["safe_to_retry"])

    def test_retry_blocked_when_in_flight_or_missing_idempotency_key_or_budget_exhausted(self) -> None:
        data = _clean_task_input()
        data["poll_history"][-1]["state"] = "FAILED"
        data["poll_history"][-1]["completed_switches"] = 0
        data["switch_deployments"][0]["status"] = "FAILED"
        data["switch_deployments"][1]["status"] = "FAILED"

        data["retry_context"]["idempotency_key"] = ""
        r1 = monitor_ndfc_tasks.evaluate_ndfc_task(data)
        self.assertFalse(r1["retry_safety"]["safe_to_retry"])

        data["retry_context"]["idempotency_key"] = "idem-1001"
        data["retry_context"]["mutating_state_in_flight"] = True
        r2 = monitor_ndfc_tasks.evaluate_ndfc_task(data)
        self.assertFalse(r2["retry_safety"]["safe_to_retry"])

        data["retry_context"]["mutating_state_in_flight"] = False
        data["retry_context"]["attempt_number"] = 2
        r3 = monitor_ndfc_tasks.evaluate_ndfc_task(data)
        self.assertFalse(r3["retry_safety"]["safe_to_retry"])
        self.assertEqual(r3["retry_safety"]["action"], "ESCALATE_MANUAL_ROLLBACK")

    def test_reconciliation_missing_or_hash_drift_fails(self) -> None:
        missing_recon = _clean_task_input()
        missing_recon["reconciliation"]["checked"] = False
        r1 = monitor_ndfc_tasks.evaluate_ndfc_task(missing_recon)
        self.assertEqual(r1["status"], "FAIL")
        self.assertEqual(r1["outcome"], "INSUFFICIENT_EVIDENCE")

        hash_drift = _clean_task_input()
        hash_drift["switch_deployments"][1]["deployed_hash"] = "h2-stale"
        hash_drift["reconciliation"]["drift_detected"] = True
        hash_drift["reconciliation"]["out_of_sync_switches"] = ["bgw-02"]
        r2 = monitor_ndfc_tasks.evaluate_ndfc_task(hash_drift)
        self.assertEqual(r2["status"], "FAIL")
        self.assertEqual(r2["outcome"], "RECONCILIATION_DRIFT")

        hash_contradiction = _clean_task_input()
        hash_contradiction["switch_deployments"][1]["deployed_hash"] = "h2-stale"
        r3 = monitor_ndfc_tasks.evaluate_ndfc_task(hash_contradiction)
        self.assertEqual(r3["status"], "FAIL")
        self.assertEqual(r3["outcome"], "CONTRADICTORY_EVIDENCE")

    def test_non_monotonic_poll_raises_value_error(self) -> None:
        data = _clean_task_input()
        data["poll_history"][1]["elapsed_seconds"] = 5
        with self.assertRaises(ValueError):
            monitor_ndfc_tasks.evaluate_ndfc_task(data)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "monitor_ndfc_tasks.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["outcome"], "PARTIAL_FAILURE")
        self.assertEqual(payload["device_tested"], 0)
        self.assertTrue(payload["polling"]["timed_out"])
        self.assertEqual(len(payload["switch_summary"]["split_peer_groups"]), 2)


if __name__ == "__main__":
    unittest.main()
