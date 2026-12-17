# NetBox SoT & LLDP Reconciliation Lab (Paginated Mock API)

**NetDevOps Source-of-Truth Lab · 35 minutes · Offline Python 3.11+ validation**

## Business Objective

Keep NetBox DCIM synchronized with live multi-vendor infrastructure without corrupting production chassis serial numbers or overwriting documented patch cables. `reconcile_netbox.py` queries an in-process synthetic paginated NetBox REST API (`next` cursor traversal with simulated `429`/`504` fault injection), classifies duplicate serial numbers into **legitimate StackWise/SVL/VSX clusters** versus **conflicting duplicate serials**, deduplicates bidirectional LLDP links, detects missing interfaces/cables and termination mismatches, and outputs a non-destructive REST `convergence_plan` JSON/Markdown artifact without mutating source inputs.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `sys`, `time`, `urllib.parse`, `unittest`).
- **Offline Simulation**: Runs completely offline using `MockNetBoxServer` over `mock_netbox_api.json` and `discovered_lldp.json`. No live NetBox instance or API token is required.

## File Manifest

| File | Purpose |
| --- | --- |
| `reconcile_netbox.py` | Paginated REST client/simulator, duplicate serial classifier, LLDP cable reconciler, and convergence plan generator. |
| `mock_netbox_api.json` | Synthetic NetBox DCIM dataset (`8` devices, `6` interfaces, `2` cables) across IOS-XE, AOS-CX, PAN-OS, and FortiOS. |
| `discovered_lldp.json` | Synthetic LLDP and chassis discovery feed containing missing interfaces, missing cables, 1 cable mismatch, 2 legitimate Stack/SVL serials, and 1 duplicate serial conflict. |
| `test_reconciliation.py` | `unittest` suite testing pagination integrity, cursor loop protection, `429`/`504` retry recovery/exhaustion, serial classification, non-mutation, and CLI exit codes. |
| `README.md` | Documentation, commands, failure handling, rollback guidance, practical assignment, and extension exercises. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the Markdown reconciliation report with simulated transient HTTP `429`/`504` API faults enabled (recovers via backoff and returns exit code `2` due to `HOLD_CONFLICTS`):
   ```sh
   python3 labs/netbox-reconciliation/reconcile_netbox.py --simulate-transient-faults
   ```
   (On Windows with Python 3.15 installed side-by-side, invoke `python3.15 labs/netbox-reconciliation/reconcile_netbox.py --simulate-transient-faults`.)

2. Export the pure JSON convergence plan (`convergence_plan`) to stdout or disk without blocking CI (`--audit-only` exits `0` unless API/schema fails):
   ```sh
   python3 labs/netbox-reconciliation/reconcile_netbox.py --format json --audit-only --json-out /tmp/convergence_plan.json
   ```

3. Simulate API retry exhaustion (`--max-retries 0` with `--simulate-transient-faults`, exits `3`):
   ```sh
   python3 labs/netbox-reconciliation/reconcile_netbox.py --simulate-transient-faults --max-retries 0
   ```

4. Execute the unit test suite:
   ```sh
   python3 labs/netbox-reconciliation/test_reconciliation.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- **Status**: `HOLD_CONFLICTS` (`8` NetBox devices, `8` discovered devices, `1` in-sync cable).
- **Serial Reconciliation**:
  - `SYN-SVL-9500-A` (`pl-waw-core-svl-01`, `pl-waw-core-svl-02`): `LEGITIMATE_STACK_SVL_SERIAL` (`vc-waw-core-svl`, positions `[1, 2]`).
  - `SYN-STK-9300-B` (`pl-waw-acc-sw-01-m1`, `pl-waw-acc-sw-01-m2`): `LEGITIMATE_STACK_SVL_SERIAL` (`vc-waw-acc-01`, positions `[1, 2]`).
  - `SYN-PAN-DUP-9901` (`de-ber-fw-01`, `pl-waw-lab-fw-09`): `CONFLICTING_DUPLICATE_SERIAL` (`HOLD_SERIAL_CONFLICT`).
- **Missing Interfaces (`3`)**: `pl-waw-aruba-agg-01:1/1/51`, `de-ber-fw-01:ethernet1/4`, `fra-fg-fw-01:port5`.
- **Missing Cables (`2`)** and **Cable Mismatches (`1`)**: `pl-waw-core-svl-01:HundredGigE1/0/2 <-> pl-waw-aruba-agg-01:1/1/50` conflicts with NetBox `CAB-WAW-002-STALE` (`1/1/49`).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `CONVERGED` or `PROPOSALS_READY` (no `HOLD` conflicts), or `--audit-only` passed. |
| `1` | Unreadable file, malformed JSON, missing required schema keys, or `--page-size <= 0`. |
| `2` | `HOLD_CONFLICTS` detected (`CONFLICTING_DUPLICATE_SERIAL` or `CABLE_TERMINATION_MISMATCH`) blocking unattended apply. |
| `3` | `NetBoxApiError`: simulated `429`/`504` retries exhausted or pagination cursor loop / count mismatch detected. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Blindly Overwrite NetBox Cables or Duplicate Serials:** Auto-deleting mismatched NetBox cables can erase pre-staged migration designs, and auto-merging duplicate serials can corrupt asset/warranty tracking across physical branches.

1. **Preconditions before applying `convergence_plan` to live NetBox:**
   - Trigger a NetBox PostgreSQL snapshot or `django-admin dumpdata dcim` backup.
   - Verify all `requires_manual_approval: true` steps (`HOLD_*`) against physical rack elevations and asset tags.
2. **Deterministic Rollback Procedure:**
   - NetBox records all object mutations in **Change Logging** (`ObjectChange` journal). If an automated batch creates erroneous interfaces or cables, revert using the NetBox change-log snapshot / batch journal IDs (or restore the pre-sync PostgreSQL snapshot for bulk rollback), and re-run `reconcile_netbox.py` to confirm convergence state.

## Practical Assignment (Step-by-Step)

1. Run `python3 labs/netbox-reconciliation/reconcile_netbox.py --simulate-transient-faults --format json` and inspect `api_stats.pages_fetched` vs `--page-size 1` and `--page-size 4`.
2. Copy `mock_netbox_api.json` and `discovered_lldp.json` to a temporary directory.
3. Resolve the duplicate serial on `pl-waw-lab-fw-09` (`SYN-PAN-LAB-9902`) and update cable `5002` in your copied `mock_netbox_api.json` to `1/1/50`.
4. Re-run `reconcile_netbox.py` against your copies and verify `status` changes to `PROPOSALS_READY` (exit code `0`) containing only safe `POST` interface/cable proposals.

## Extension Exercises

1. **Idempotency Diff Check for Interface Types:** Extend interface reconciliation to compare `interface.type` (e.g., `10gbase-x-sfpp` vs `25gbase-x-sfp28`) and emit `PATCH /api/dcim/interfaces/{id}/` proposals when speed/form-factor drifted.
2. **NetBox Webhook / Circuit-Breaker Guardrail:** Add a `--max-delete-or-create-ratio` safety threshold that aborts (`HOLD`) if missing interfaces/cables exceed `30%` of total NetBox inventory (protecting against a broken LLDP collector producing empty discovery data).
