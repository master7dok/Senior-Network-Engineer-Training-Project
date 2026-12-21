# Multi-Site NDFC Async Task Monitor & Reconciliation Lab

> **Simulated evidence (Device tested: 0):** All NDFC async polling timelines, per-switch deployment outcomes, idempotency metadata, and intent-vs-running reconciliation snapshots are synthetic offline fixtures.

## Objective

Model and audit **Nexus Dashboard Fabric Controller (NDFC)** asynchronous multi-switch deployment workflows:

1. **Async Job Polling & Timeout Detection** — Validate monotonic poll histories and flag jobs stuck in `RUNNING`/`IN_PROGRESS` or exceeding `max_poll_seconds`.
2. **Partial Multi-Switch Failure & Peer-Group Split Detection** — Catch asymmetric deployments where one vPC or Border Gateway (`BGW`) peer succeeds while its pair fails or times out.
3. **Contradiction Detection** — Reject `COMPLETED`/`SUCCESS` poll summaries that contradict per-switch outcomes or post-deploy drift.
4. **Idempotent Retry Safety** — Enforce `idempotency_key`, in-flight lock absence, retry budget limits, and pre-retry reconciliation before permitting `SAFE_RETRY_FAILED_ONLY`.
5. **Post-Deploy Reconciliation** — Verify fresh `checked=true` intent-vs-running parity, zero pending intents, and `intent_hash == deployed_hash`.

## Files

- `monitor_ndfc_tasks.py` — Offline NDFC async job polling, partial-failure, reconciliation, and retry-safety CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic multi-site VRF/BGW deployment hitting a 315s timeout, split `site1-bgw-pair` and `site2-vpc-01` partial failures, and post-deploy drift
- `test_ndfc_tasks.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Fabric identifier |
| `task_id` | `string` | Yes | NDFC async task identifier |
| `operation` | `string` | No | Deployment operation name (default `config-deploy`) |
| `policy` | `object` | No | `max_poll_seconds` (default `300`), `max_retries` (default `2`), `max_reconciliation_age_minutes` (default `30`), `require_post_deploy_reconciliation` (default `true`) |
| `poll_history` | `array` | Yes | Monotonic polling snapshots (`poll_index`, `elapsed_seconds`, `state`, `completed_switches`, `total_switches`) |
| `switch_deployments` | `array` | Yes | Per-switch statuses (`SUCCESS`, `FAILED`, `TIMED_OUT`, `PENDING`, `SKIPPED`), optional `peer_group`, `intent_hash`, `deployed_hash` |
| `retry_context` | `object` | No | `attempt_number`, `idempotency_key`, `mutating_state_in_flight`, `duplicate_task_detected` |
| `reconciliation` | `object` | Yes | `checked`, `evidence_age_minutes`, `out_of_sync_switches`, `pending_intents`, `drift_detected` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/multisite-ndfc-task-monitor -v
python -B labs/multisite-ndfc-task-monitor/monitor_ndfc_tasks.py --input labs/multisite-ndfc-task-monitor/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/multisite-ndfc-task-monitor -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/multisite-ndfc-task-monitor/monitor_ndfc_tasks.py --input labs/multisite-ndfc-task-monitor/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `monitor_ndfc_tasks.py` against `sample_input.json` returns `"status": "FAIL"`, `"outcome": "PARTIAL_FAILURE"` (exit code `2`):

- `polling.timed_out`: `true` (`315s` > `max_poll_seconds=300s`)
- `switch_summary.split_peer_groups`: detects asymmetric splits on `site1-bgw-pair` (`site1-bgw-01` vs `site1-bgw-02`) and `site2-vpc-01` (`site2-leaf-01` vs `site2-leaf-02`)
- `reconciliation.status`: `"DRIFT_DETECTED"` (2 out-of-sync switches, 2 pending intents)
- `retry_safety`: `safe_to_retry=true`, `action="SAFE_RETRY_FAILED_ONLY"`, targeting `["site2-leaf-02", "site1-bgw-02"]`

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` (`COMPLETED_RECONCILED`) — All switches succeeded, polling completed within timeout, and post-deploy reconciliation passed |
| `2` | `FAIL` or `ERROR` — Timeout, partial/full switch failure, drift, contradictory evidence, missing evidence, or invalid input |

## Practical Engineering Interpretation

1. **Never Blindly Re-Push Whole Fabrics on Partial Failure:** When an NDFC task times out on one BGW or leaf while its peer succeeded, re-running a non-idempotent full deployment without reconciliation can overwrite active state or cause lock contention.
2. **Enforce Idempotency & Reconciliation Before Retry:** Verifying an `idempotency_key`, confirming no lock/task remains in-flight, and reconciling running config hashes ensures retries target only incomplete switches safely.
