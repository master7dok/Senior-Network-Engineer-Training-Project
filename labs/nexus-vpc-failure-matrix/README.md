# Nexus Stateful vPC Failure Matrix Evaluator Lab

> **Simulated evidence (Device tested: 0):** All failure sequences, timer states, and recovery playbooks are synthetic offline simulations.

## Objective

Model how Cisco Nexus vPC behaves under ordered link failures, reloads, and timer configurations so engineers understand **why failure order changes outcomes** and avoid dangerous recovery mistakes:

- Contrast `KEEPALIVE_THEN_PEERLINK` (deterministic **dual-active split-brain**) against `PEERLINK_THEN_KEEPALIVE` (Secondary suspended, or **conditional** split-brain risk on `auto_recovery` timer expiry)
- Evaluate `PEER_RELOAD` (`primary` vs `secondary`), non-preemptive role stickiness, and `delay_restore_sec` L3 convergence protection (`0s` boundary warning)
- Model `orphan_port_suspend` (`vpc orphan-port suspend`) protection when Secondary suspends its vPC ports
- Emit `DETERMINISTIC` vs `CONDITIONAL` verdicts alongside safe, ordered operational recovery steps

## Files

- `evaluate_vpc_failures.py` — Offline stateful vPC failure matrix evaluator CLI (Python 3.11+ stdlib only)
- `sample_input.json` — 5-scenario matrix covering split-brain, conditional auto-recovery, unprotected orphan ports, safe Secondary reload, and `delay_restore=0` Primary reload
- `test_vpc_failures.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `vpc_pair_name` | `string` | No | Pair identifier (default `"VPC-PAIR"`) |
| `scenarios` | `array` | Yes | Non-empty list of scenario objects |

Each object in `scenarios[]`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `scenario_id` | `string` | Yes | Unique scenario identifier |
| `failure_order` | `string` | Yes | One of `NONE`, `PEERLINK_DOWN_ONLY`, `KEEPALIVE_DOWN_ONLY`, `KEEPALIVE_THEN_PEERLINK`, `PEERLINK_THEN_KEEPALIVE`, `PEER_RELOAD`, `COLD_BOOT_ISOLATED` |
| `peerlink_up` | `boolean` | No | Optional explicit state checked for contradictions against `failure_order` |
| `keepalive_up` | `boolean` | No | Optional explicit state checked for contradictions against `failure_order` |
| `reloaded_peer` | `"primary"` \| `"secondary"` | Conditional | Required when `failure_order` is `PEER_RELOAD` |
| `orphan_ports_present` | `boolean` | No | Whether single-homed orphan hosts exist on Secondary (default `false`) |
| `orphan_port_suspend` | `boolean` | No | Whether `vpc orphan-port suspend` is configured (default `false`) |
| `auto_recovery` | `boolean` | No | Whether vPC `auto-recovery` is enabled (default `true`) |
| `auto_recovery_reload_delay_sec` | `integer >= 1` | No | Auto-recovery reload-delay timer in seconds (default `240`) |
| `delay_restore_sec` | `integer >= 0` | No | vPC `delay restore` timer in seconds (default `30`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/nexus-vpc-failure-matrix -v
python -B labs/nexus-vpc-failure-matrix/evaluate_vpc_failures.py --input labs/nexus-vpc-failure-matrix/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/nexus-vpc-failure-matrix -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/nexus-vpc-failure-matrix/evaluate_vpc_failures.py --input labs/nexus-vpc-failure-matrix/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `evaluate_vpc_failures.py` against `sample_input.json` returns `"status": "CRITICAL"` (exit code `2`) across 5 scenarios (`3` deterministic, `2` conditional):

- `SC1-KEEPALIVE-THEN-PEERLINK`: `DETERMINISTIC` / `CRITICAL` — `DUAL_ACTIVE_SPLIT_BRAIN` (`secondary_vpc_state: "UP_DUAL_ACTIVE"`).
- `SC2-PEERLINK-THEN-KEEPALIVE-AUTORECOV`: `CONDITIONAL` / `HIGH` — `SECONDARY_SUSPENDED_PENDING_AUTO_RECOVERY` (Secondary initially suspends, but `auto_recovery=true` creates conditional split-brain risk after `240s` if Primary is actually alive).
- `SC3-PEERLINK-DOWN-ORPHAN-UNPROTECTED`: `DETERMINISTIC` / `HIGH` — `SECONDARY_VPCS_SUSPENDED_PRIMARY_ACTIVE` with `orphan_port_impact: "BLACKHOLE_RISK"`.
- `SC4-SECONDARY-RELOAD-SAFE`: `DETERMINISTIC` / `LOW` — `SECONDARY_RELOAD_CONTROLLED_FAILOVER` (`delay_restore_sec: 45`).
- `SC5-PRIMARY-RELOAD-NO-DELAY-RESTORE`: `CONDITIONAL` / `HIGH` — `PRIMARY_RELOAD_PREMATURE_RESTORE_RISK` (`delay_restore_sec: 0`).

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All scenarios are `DETERMINISTIC` with `LOW` severity |
| `1` | `WARN` — No `CRITICAL` split-brain, but `CONDITIONAL` verdict or `MEDIUM`/`HIGH` risk exists |
| `2` | `CRITICAL` or `ERROR` — Deterministic dual-active split-brain detected or invalid/contradictory input |

## Practical Engineering Interpretation

1. **Failure Order Determines Survival vs. Split-Brain:** Keepalive is the tiebreaker *only* when Peer-Link breaks first or while Keepalive is alive. If Keepalive fails silently and is left unmonitored for weeks, a subsequent Peer-Link flap triggers immediate Dual-Active Split-Brain.
2. **Never `no shutdown` or Reload Blindly During Split-Brain:** Recovering from `KEEPALIVE_THEN_PEERLINK` requires restoring Peer-Keepalive *before* Peer-Link (or isolating Secondary ports via OOB console) so role reconciliation occurs cleanly without simultaneous forwarding.
