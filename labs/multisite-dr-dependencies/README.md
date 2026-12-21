# Multi-Site DR Cross-Domain Dependency Lab

> **Simulated evidence (Device tested: 0):** All network transport, stateful firewall, storage replication, database standby, application canary, and DNS/GSLB snapshots are synthetic offline fixtures.

## Objective

Model a **6-layer cross-domain Disaster Recovery (DR) dependency chain** to eliminate the **"Network is UP, so DR must work"** fallacy:

1. `network` — BGP EVPN control plane, DCI RTT, and packet loss within SLA
2. `stateful_firewall` — Failover state, session-table sync, NAT policy parity, and asymmetric drop risk
3. `storage_replication` — Sync/async replication state, RPO lag, split-brain check, and DR volume writability
4. `db_readiness` — Standby promotability, redo apply lag, cluster quorum, and backup consistency
5. `app_validation` — Synthetic transaction probes and KMS/secret reachability
6. `dns_gslb` — GSLB pool health, monitor status, authoritative sync, and failover TTL compliance

Whenever `network` is `UP` (`PASS`) while any non-network dependency is `HOLD` (missing/stale/degraded) or `BLOCKED` (failed/contradictory), the evaluator flags `network_up_only_illusion: true` and blocks failover (`READY` is never returned).

## Files

- `evaluate_dr_dependencies.py` — Offline 6-layer DR dependency validator (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic DR cutover snapshot where `network` and `app_validation` are green, `db_readiness` lacks quorum evidence (`HOLD`), and `stateful_firewall`, `storage_replication`, and `dns_gslb` fail/contradict (`BLOCKED`)
- `test_dr_dependencies.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `dr_plan_id` | `string` | No | DR plan identifier |
| `policy` | `object` | No | `max_evidence_age_minutes` (default `30`) |
| `dependencies` | `object` | Yes | Object containing all 6 dependency layers (`network`, `stateful_firewall`, `storage_replication`, `db_readiness`, `app_validation`, `dns_gslb`), each with `evidence_age_minutes` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/multisite-dr-dependencies -v
python -B labs/multisite-dr-dependencies/evaluate_dr_dependencies.py --input labs/multisite-dr-dependencies/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/multisite-dr-dependencies -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/multisite-dr-dependencies/evaluate_dr_dependencies.py --input labs/multisite-dr-dependencies/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `evaluate_dr_dependencies.py` against `sample_input.json` returns `"decision": "BLOCKED"`, `"safe_to_failover": false` (exit code `2`):

- `network_up`: `true`
- `network_up_only_illusion`: `true`
- `summary.hold_layers`: `["db_readiness"]` (`quorum_healthy: null`)
- `summary.blocked_layers`: `["stateful_firewall", "storage_replication", "dns_gslb"]`

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `READY` — All 6 dependency layers verified fresh and consistent |
| `2` | `HOLD`, `BLOCKED`, or `ERROR` — Any non-network or network dependency failed, degraded, missing, stale, or contradictory |

## Practical Engineering Interpretation

1. **Network Reachability Is Necessary, Never Sufficient:** Green BGP EVPN sessions over DCI do not protect against split-brain storage volumes, stale firewall NAT state tables, missing DB quorum, or 3600-second DNS caches.
2. **Fail Closed on Missing Upper-Layer Evidence:** A `null` quorum check (`db_readiness`) forces `HOLD` even when latency and packet loss look clean.
