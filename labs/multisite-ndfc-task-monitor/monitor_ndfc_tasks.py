#!/usr/bin/env python3
"""Offline NDFC Async Task Monitor, Partial-Failure & Idempotent Retry Evaluator.

Evaluates synthetic Nexus Dashboard Fabric Controller (NDFC) async deployment
polling histories, per-switch deployment outcomes, timeout handling, idempotent
retry safety, and post-deploy configuration reconciliation.

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
VALID_POLL_STATES = {"QUEUED", "RUNNING", "IN_PROGRESS", "COMPLETED", "SUCCESS", "FAILED", "TIMED_OUT", "PARTIAL_FAILURE"}
VALID_SWITCH_STATUSES = {"SUCCESS", "FAILED", "TIMED_OUT", "PENDING", "SKIPPED"}
DEFAULT_ALLOW_RETRY_STATES = ("FAILED", "TIMED_OUT", "PARTIAL_FAILURE")


def _is_int(value: Any) -> bool:
    return isinstance(value, int) and not isinstance(value, bool)


def _is_number(value: Any) -> bool:
    return isinstance(value, (int, float)) and not isinstance(value, bool)


def _require_non_neg_int(obj: dict[str, Any], key: str, ctx: str) -> int:
    val = obj.get(key)
    if not _is_int(val) or val < 0:
        raise ValueError(f"{ctx}.{key} must be a non-negative integer.")
    return int(val)


def _analyze_poll_history(poll_history: Any, max_poll_seconds: int) -> dict[str, Any]:
    if not isinstance(poll_history, list) or not poll_history:
        return {
            "status": "INSUFFICIENT_EVIDENCE",
            "timed_out": False,
            "final_state": None,
            "final_elapsed_seconds": None,
            "final_completed_switches": None,
            "final_total_switches": None,
            "reasons": ["poll_history is missing or empty."],
        }

    prev_elapsed = -1
    prev_index = 0
    reasons: list[str] = []

    for idx, entry in enumerate(poll_history, start=1):
        if not isinstance(entry, dict):
            raise ValueError(f"poll_history[{idx - 1}] must be an object.")
        poll_idx = _require_non_neg_int(entry, "poll_index", f"poll_history[{idx - 1}]")
        elapsed = _require_non_neg_int(entry, "elapsed_seconds", f"poll_history[{idx - 1}]")
        state = str(entry.get("state", "")).strip().upper()
        if state not in VALID_POLL_STATES:
            raise ValueError(f"poll_history[{idx - 1}].state '{state}' is invalid.")
        completed = _require_non_neg_int(entry, "completed_switches", f"poll_history[{idx - 1}]")
        total = _require_non_neg_int(entry, "total_switches", f"poll_history[{idx - 1}]")
        if total < 1 or completed > total:
            raise ValueError(f"poll_history[{idx - 1}] has invalid completed/total counts ({completed}/{total}).")
        if poll_idx <= prev_index:
            raise ValueError(f"poll_history[{idx - 1}].poll_index must be strictly increasing.")
        if elapsed < prev_elapsed:
            raise ValueError(f"poll_history[{idx - 1}].elapsed_seconds must be monotonically non-decreasing.")
        prev_index = poll_idx
        prev_elapsed = elapsed

    final = poll_history[-1]
    final_state = str(final["state"]).strip().upper()
    final_elapsed = int(final["elapsed_seconds"])
    timed_out = False

    if final_state == "TIMED_OUT":
        timed_out = True
        reasons.append(f"NDFC async task reported TIMED_OUT at {final_elapsed}s.")
    elif final_elapsed > max_poll_seconds:
        timed_out = True
        reasons.append(
            f"Polling elapsed {final_elapsed}s exceeded max_poll_seconds={max_poll_seconds}s "
            f"(final state={final_state})."
        )
    elif final_state in {"QUEUED", "RUNNING", "IN_PROGRESS"}:
        timed_out = True
        reasons.append(f"Async task remained non-terminal ({final_state}) at end of polling window ({final_elapsed}s).")

    return {
        "status": "TIMED_OUT" if timed_out else final_state,
        "timed_out": timed_out,
        "poll_count": len(poll_history),
        "final_state": final_state,
        "final_elapsed_seconds": final_elapsed,
        "final_completed_switches": int(final["completed_switches"]),
        "final_total_switches": int(final["total_switches"]),
        "reasons": reasons,
    }


def _analyze_switches(switch_deployments: Any) -> dict[str, Any]:
    if not isinstance(switch_deployments, list) or not switch_deployments:
        return {
            "status": "INSUFFICIENT_EVIDENCE",
            "total": 0,
            "counts": {},
            "succeeded_switches": [],
            "failed_switches": [],
            "timed_out_switches": [],
            "pending_switches": [],
            "hash_mismatches": [],
            "split_peer_groups": [],
            "reasons": ["switch_deployments is missing or empty."],
        }

    counts = {k: 0 for k in VALID_SWITCH_STATUSES}
    succeeded: list[str] = []
    failed: list[str] = []
    timed_out: list[str] = []
    pending: list[str] = []
    hash_mismatches: list[str] = []
    peer_groups: dict[str, dict[str, list[str]]] = {}
    seen_switches: set[str] = set()

    for idx, sw in enumerate(switch_deployments):
        if not isinstance(sw, dict):
            raise ValueError(f"switch_deployments[{idx}] must be an object.")
        name = str(sw.get("switch", "")).strip()
        if not name:
            raise ValueError(f"switch_deployments[{idx}].switch is required.")
        if name in seen_switches:
            raise ValueError(f"Duplicate switch entry '{name}' in switch_deployments.")
        seen_switches.add(name)

        status = str(sw.get("status", "")).strip().upper()
        if status not in VALID_SWITCH_STATUSES:
            raise ValueError(f"switch_deployments[{idx}].status '{status}' is invalid.")
        counts[status] += 1

        if status == "SUCCESS":
            succeeded.append(name)
        elif status == "FAILED":
            failed.append(name)
        elif status == "TIMED_OUT":
            timed_out.append(name)
        elif status in {"PENDING", "SKIPPED"}:
            pending.append(name)

        intent_hash = sw.get("intent_hash")
        deployed_hash = sw.get("deployed_hash")
        if intent_hash is not None and deployed_hash is not None:
            if str(intent_hash).strip() != str(deployed_hash).strip():
                hash_mismatches.append(name)

        pg = sw.get("peer_group")
        if isinstance(pg, str) and pg.strip():
            bucket = peer_groups.setdefault(pg.strip(), {"ok": [], "bad": []})
            if status == "SUCCESS":
                bucket["ok"].append(name)
            else:
                bucket["bad"].append(name)

    split_groups = [
        {"peer_group": pg, "succeeded": vals["ok"], "incomplete": vals["bad"]}
        for pg, vals in sorted(peer_groups.items())
        if vals["ok"] and vals["bad"]
    ]

    total = len(switch_deployments)
    incomplete_count = total - counts["SUCCESS"]
    reasons: list[str] = []

    if counts["SUCCESS"] == total and not hash_mismatches:
        agg_status = "SUCCESS"
    elif counts["SUCCESS"] > 0 and incomplete_count > 0:
        agg_status = "PARTIAL_FAILURE"
        reasons.append(
            f"Partial multi-switch failure: {counts['SUCCESS']}/{total} succeeded; "
            f"failed={failed}, timed_out={timed_out}, pending/skipped={pending}."
        )
    elif counts["TIMED_OUT"] == total:
        agg_status = "TIMED_OUT"
        reasons.append("All target switches timed out during NDFC deployment.")
    elif hash_mismatches:
        agg_status = "HASH_MISMATCH"
        reasons.append(f"Intent vs deployed config hash mismatch on switches: {hash_mismatches}.")
    else:
        agg_status = "FAILED"
        reasons.append(f"Deployment failed on all switches ({failed + timed_out + pending}).")

    if split_groups:
        reasons.append(
            "Asymmetric vPC/BGW peer-group state detected (one peer succeeded while peer failed): "
            + ", ".join(g["peer_group"] for g in split_groups)
        )

    return {
        "status": agg_status,
        "total": total,
        "counts": counts,
        "succeeded_switches": succeeded,
        "failed_switches": failed,
        "timed_out_switches": timed_out,
        "pending_switches": pending,
        "hash_mismatches": hash_mismatches,
        "split_peer_groups": split_groups,
        "reasons": reasons,
    }


def _evaluate_reconciliation(
    reconciliation: Any,
    switch_summary: dict[str, Any],
    max_age_minutes: float,
    require_reconciliation: bool,
) -> dict[str, Any]:
    if not isinstance(reconciliation, dict):
        return {
            "status": "MISSING_EVIDENCE" if require_reconciliation else "SKIPPED",
            "reconciled": not require_reconciliation,
            "reasons": ["reconciliation evidence block is missing."] if require_reconciliation else [],
        }

    checked = reconciliation.get("checked")
    if not isinstance(checked, bool):
        raise ValueError("reconciliation.checked must be a boolean.")

    age = reconciliation.get("evidence_age_minutes")
    if age is None or not _is_number(age) or age < 0:
        raise ValueError("reconciliation.evidence_age_minutes must be a non-negative number.")

    out_of_sync = reconciliation.get("out_of_sync_switches", [])
    if not isinstance(out_of_sync, list):
        raise ValueError("reconciliation.out_of_sync_switches must be a list.")

    pending_intents = _require_non_neg_int(reconciliation, "pending_intents", "reconciliation")
    drift_detected = reconciliation.get("drift_detected")
    if not isinstance(drift_detected, bool):
        raise ValueError("reconciliation.drift_detected must be a boolean.")

    reasons: list[str] = []
    if not checked:
        status = "MISSING_EVIDENCE"
        reasons.append("Post-deploy NDFC intent-vs-running reconciliation has not been executed (checked=false).")
    elif float(age) > max_age_minutes:
        status = "STALE_EVIDENCE"
        reasons.append(f"Reconciliation evidence age {age}m exceeds max {max_age_minutes}m.")
    elif drift_detected or out_of_sync or pending_intents > 0 or switch_summary["hash_mismatches"]:
        status = "DRIFT_DETECTED"
        if out_of_sync:
            reasons.append(f"Out-of-sync switches after deploy: {out_of_sync}.")
        if pending_intents > 0:
            reasons.append(f"Unresolved pending NDFC intents: {pending_intents}.")
        if drift_detected:
            reasons.append("Config drift flag reported true by NDFC reconciliation.")
        if switch_summary["hash_mismatches"]:
            reasons.append(f"Deployed hash mismatches on switches: {switch_summary['hash_mismatches']}.")
    else:
        status = "RECONCILED"

    return {
        "status": status,
        "reconciled": status == "RECONCILED",
        "checked": checked,
        "evidence_age_minutes": age,
        "out_of_sync_switches": out_of_sync,
        "pending_intents": pending_intents,
        "drift_detected": drift_detected,
        "reasons": reasons,
    }


def _evaluate_retry_safety(
    outcome: str,
    retry_context: Any,
    poll_summary: dict[str, Any],
    switch_summary: dict[str, Any],
    recon_summary: dict[str, Any],
    max_retries: int,
    allow_retry_states: set[str],
) -> dict[str, Any]:
    if outcome == "COMPLETED_RECONCILED":
        return {
            "safe_to_retry": False,
            "action": "NONE",
            "reasons": ["Task completed and reconciled cleanly; retry is unnecessary."],
        }

    if not isinstance(retry_context, dict):
        return {
            "safe_to_retry": False,
            "action": "ESCALATE_MANUAL_ROLLBACK",
            "reasons": ["retry_context is missing; cannot prove idempotency or in-flight lock safety."],
        }

    idem_key = str(retry_context.get("idempotency_key", "")).strip()
    attempt = _require_non_neg_int(retry_context, "attempt_number", "retry_context")
    in_flight = retry_context.get("mutating_state_in_flight")
    dup_detected = retry_context.get("duplicate_task_detected")
    if not isinstance(in_flight, bool) or not isinstance(dup_detected, bool):
        raise ValueError("retry_context.mutating_state_in_flight and duplicate_task_detected must be booleans.")

    blockers: list[str] = []
    if not idem_key:
        blockers.append("Missing non-empty idempotency_key; retry risks duplicate non-idempotent config push.")
    if in_flight or poll_summary.get("final_state") in {"QUEUED", "RUNNING", "IN_PROGRESS"}:
        blockers.append("Mutating NDFC task may still be in-flight; concurrent retry would race device locks.")
    if dup_detected:
        blockers.append("Duplicate active task detected for same fabric intent.")
    if attempt >= max_retries:
        blockers.append(f"Retry budget exhausted (attempt_number={attempt} >= max_retries={max_retries}).")
    if outcome == "CONTRADICTORY_EVIDENCE":
        blockers.append("Contradictory polling vs switch state must be audited before any automated retry.")
    if outcome not in allow_retry_states and outcome != "RECONCILIATION_DRIFT":
        blockers.append(f"Outcome '{outcome}' is outside policy allow_retry_states={sorted(allow_retry_states)}.")

    if blockers:
        return {
            "safe_to_retry": False,
            "action": "ESCALATE_MANUAL_ROLLBACK" if attempt >= max_retries or dup_detected else "RECONCILE_BEFORE_RETRY",
            "idempotency_key": idem_key or None,
            "attempt_number": attempt,
            "max_retries": max_retries,
            "reasons": blockers,
        }

    if not recon_summary.get("checked", False):
        return {
            "safe_to_retry": False,
            "action": "RECONCILE_BEFORE_RETRY",
            "idempotency_key": idem_key,
            "attempt_number": attempt,
            "max_retries": max_retries,
            "reasons": ["Run NDFC intent-vs-running reconciliation before retrying incomplete switches."],
        }

    if switch_summary["split_peer_groups"]:
        return {
            "safe_to_retry": True,
            "action": "SAFE_RETRY_FAILED_ONLY",
            "target_switches": switch_summary["failed_switches"] + switch_summary["timed_out_switches"] + switch_summary["pending_switches"],
            "idempotency_key": idem_key,
            "attempt_number": attempt,
            "max_retries": max_retries,
            "reasons": [
                "Idempotency key verified, no in-flight lock, and reconciliation checked; "
                "retry only incomplete switches to heal split vPC/BGW peer group."
            ],
        }

    return {
        "safe_to_retry": True,
        "action": "SAFE_RETRY_FAILED_ONLY",
        "target_switches": switch_summary["failed_switches"] + switch_summary["timed_out_switches"] + switch_summary["pending_switches"],
        "idempotency_key": idem_key,
        "attempt_number": attempt,
        "max_retries": max_retries,
        "reasons": ["Idempotent scoped retry cleared for incomplete target switches."],
    }


def evaluate_ndfc_task(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate NDFC async task polling, partial failures, reconciliation, and retry safety."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    task_id = str(data.get("task_id", "")).strip()
    if not task_id:
        raise ValueError("'task_id' is required and must be a non-empty string.")

    fabric_name = str(data.get("fabric_name", "MULTISITE-NDFC")).strip() or "MULTISITE-NDFC"
    operation = str(data.get("operation", "config-deploy")).strip() or "config-deploy"

    policy = data.get("policy", {})
    if not isinstance(policy, dict):
        raise ValueError("'policy' must be a JSON object if provided.")

    max_poll_seconds = policy.get("max_poll_seconds", 300)
    if not _is_int(max_poll_seconds) or max_poll_seconds <= 0:
        raise ValueError("policy.max_poll_seconds must be a positive integer.")

    max_retries = policy.get("max_retries", 2)
    if not _is_int(max_retries) or max_retries < 0:
        raise ValueError("policy.max_retries must be a non-negative integer.")

    max_recon_age = policy.get("max_reconciliation_age_minutes", 30)
    if not _is_number(max_recon_age) or max_recon_age <= 0:
        raise ValueError("policy.max_reconciliation_age_minutes must be > 0.")

    require_recon = policy.get("require_post_deploy_reconciliation", True)
    if not isinstance(require_recon, bool):
        raise ValueError("policy.require_post_deploy_reconciliation must be boolean.")

    raw_allow_states = policy.get("allow_retry_states", list(DEFAULT_ALLOW_RETRY_STATES))
    if not isinstance(raw_allow_states, list):
        raise ValueError("policy.allow_retry_states must be a list.")
    allow_retry_states = {str(s).strip().upper() for s in raw_allow_states}

    poll_summary = _analyze_poll_history(data.get("poll_history"), max_poll_seconds)
    switch_summary = _analyze_switches(data.get("switch_deployments"))
    recon_summary = _evaluate_reconciliation(
        data.get("reconciliation"), switch_summary, float(max_recon_age), require_recon
    )

    contradictions: list[str] = []
    if (
        poll_summary["status"] != "INSUFFICIENT_EVIDENCE"
        and switch_summary["status"] != "INSUFFICIENT_EVIDENCE"
    ):
        final_state = poll_summary["final_state"]
        ok_count = switch_summary["counts"].get("SUCCESS", 0)
        total_sw = switch_summary["total"]
        if poll_summary["final_total_switches"] != total_sw:
            contradictions.append(
                f"Poll total_switches={poll_summary['final_total_switches']} contradicts switch_deployments count={total_sw}."
            )
        if poll_summary["final_completed_switches"] != ok_count and final_state in {"COMPLETED", "SUCCESS"}:
            contradictions.append(
                f"Poll completed_switches={poll_summary['final_completed_switches']} contradicts switch SUCCESS count={ok_count}."
            )
        if final_state in {"COMPLETED", "SUCCESS"} and ok_count < total_sw:
            contradictions.append(
                f"Final poll state={final_state} contradicts incomplete switch_deployments ({ok_count}/{total_sw} SUCCESS)."
            )
        if (
            recon_summary.get("checked")
            and not recon_summary.get("drift_detected")
            and not recon_summary.get("out_of_sync_switches")
            and recon_summary.get("pending_intents", 0) == 0
            and switch_summary["hash_mismatches"]
        ):
            contradictions.append(
                f"Contradiction: reconciliation reported zero drift while intent/deployed hashes mismatch on {switch_summary['hash_mismatches']}."
            )

    if contradictions:
        outcome = "CONTRADICTORY_EVIDENCE"
    elif poll_summary["status"] == "INSUFFICIENT_EVIDENCE" or switch_summary["status"] == "INSUFFICIENT_EVIDENCE":
        outcome = "INSUFFICIENT_EVIDENCE"
    elif poll_summary["timed_out"] and switch_summary["counts"].get("SUCCESS", 0) > 0:
        outcome = "PARTIAL_FAILURE"
    elif poll_summary["timed_out"]:
        outcome = "TIMED_OUT"
    elif switch_summary["status"] in {"PARTIAL_FAILURE", "FAILED", "TIMED_OUT"}:
        outcome = switch_summary["status"]
    elif recon_summary["status"] in {"MISSING_EVIDENCE", "STALE_EVIDENCE"}:
        outcome = "INSUFFICIENT_EVIDENCE"
    elif recon_summary["status"] == "DRIFT_DETECTED" or switch_summary["status"] == "HASH_MISMATCH":
        outcome = "RECONCILIATION_DRIFT"
    else:
        outcome = "COMPLETED_RECONCILED"

    retry_safety = _evaluate_retry_safety(
        outcome,
        data.get("retry_context"),
        poll_summary,
        switch_summary,
        recon_summary,
        max_retries,
        allow_retry_states,
    )

    overall_status = "PASS" if outcome == "COMPLETED_RECONCILED" else "FAIL"
    all_reasons = contradictions + poll_summary["reasons"] + switch_summary["reasons"] + recon_summary["reasons"]

    return {
        "tool": "multisite-ndfc-task-monitor",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": fabric_name,
        "task_id": task_id,
        "operation": operation,
        "status": overall_status,
        "outcome": outcome,
        "reasons": all_reasons,
        "polling": poll_summary,
        "switch_summary": switch_summary,
        "reconciliation": recon_summary,
        "retry_safety": retry_safety,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="NDFC Async Task Monitor & Reconciliation Evaluator (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON NDFC async task snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = evaluate_ndfc_task(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    return 0 if report["status"] == "PASS" else 2


if __name__ == "__main__":
    raise SystemExit(main())
