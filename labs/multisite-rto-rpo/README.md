# Multi-Site DR RTO & RPO Quantifier Lab

> **Simulated evidence (Device tested: 0):** All detection timers, network convergence timings, storage backlog metrics, database recovery durations, DNS TTLs, and replication lags are synthetic offline fixtures.

## Objective

Quantify actual end-to-end **Recovery Time Objective (RTO)** and **Recovery Point Objective (RPO)** against SLA targets across all 6 failover phases:

1. `detection` — Poll interval × consecutive failures + decision overhead
2. `network_convergence` — BGP/EVPN/BFD convergence & firewall state failover
3. `storage_resync` — Replication backlog drain (`backlog_mb × 8 / bandwidth_mbps`) + mount overhead
4. `db_recovery` — Redo log replay & standby promotion
5. `app_validation` — Service startup & synthetic canary verification
6. `dns_propagation` — GSLB health probe failover + DNS TTL + resolver cache drain

Identifies the primary RTO/RPO bottleneck, calculates SLA utilization and margins, flags warning-band `AT_RISK` conditions, and detects contradictory RPO/stage assertions.

## Files

- `calc_rto_rpo.py` — Offline RTO/RPO critical-path calculator & SLA validator (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic Tier-1 Payments DR scenario breaching a 300s RTO target (`697s`) and 60s RPO target (`95s`)
- `test_rto_rpo.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `workload_name` | `string` | No | Workload identifier |
| `policy` | `object` | No | `fail_on_at_risk` (boolean, default `false`) |
| `sla_targets` | `object` | Yes | `rto_target_seconds` (`> 0`), `rpo_target_seconds` (`>= 0`), `warn_utilization_ratio` (default `0.85`) |
| `rto_stages` | `object` | Yes | All 6 stages (`detection`, `network_convergence`, `storage_resync`, `db_recovery`, `app_validation`, `dns_propagation`) plus optional `parallel_overlap_seconds` |
| `rpo_components` | `object` | Yes | `replication_mode` (`sync`\|`async`), `replication_interval_seconds`, `replication_lag_seconds`, `journal_flush_window_seconds`, `fencing_exposure_seconds` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/multisite-rto-rpo -v
python -B labs/multisite-rto-rpo/calc_rto_rpo.py --input labs/multisite-rto-rpo/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/multisite-rto-rpo -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/multisite-rto-rpo/calc_rto_rpo.py --input labs/multisite-rto-rpo/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `calc_rto_rpo.py` against `sample_input.json` returns `"status": "SLA_BREACHED"`, `"sla_compliant": false` (exit code `2`):

- `rto.actual_rto_seconds`: `697.0` vs `target_rto_seconds: 300.0` (`margin_seconds: -397.0`)
- `rto.bottleneck_stage`: `"dns_propagation"` (`325.0s`, `46.63%` of RTO)
- `rpo.actual_rpo_seconds`: `95.0` vs `target_rpo_seconds: 60.0` (`margin_seconds: -35.0`)
- `rpo.bottleneck_component`: `"replication_interval"` (`60.0s`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `SLA_MET` (or `AT_RISK` when `policy.fail_on_at_risk` is `false`) |
| `2` | `SLA_BREACHED`, `CONTRADICTORY_EVIDENCE`, `AT_RISK` (with `fail_on_at_risk=true`), or `ERROR` |

## Practical Engineering Interpretation

1. **Fast Network Convergence Cannot Rescue High DNS TTLs:** Even with `18s` BGP/EVPN failover, a `300s` DNS TTL guarantees `> 5` minutes of stale client routing and breaches a 300s RTO SLA.
2. **True RPO Includes Interval + Transport Lag + Flush + Fencing:** Using replication lag alone underestimates actual data-loss exposure during multi-site failovers.
