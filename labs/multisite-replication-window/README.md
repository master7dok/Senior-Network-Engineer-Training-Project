# Multi-Site Replication Window & BDP/RPO Calculator Lab

> **Simulated evidence (Device tested: 0):** All DCI goodputs, RTTs, change rates, and TCP window profiles are synthetic offline inputs.

## Objective

Verify whether EuroForge inter-site replication workloads meet initial seeding, periodic RPO cycles, and post-outage catch-up convergence:

- **BDP & TCP Window Physics**: Computes Bandwidth-Delay Product (`BDP = Goodput * RTT`) and flags when small `tcp_window_kib * parallel_streams` throttles a high-speed DCI circuit
- **Initial Seed vs Incremental RPO**: Separates multi-terabyte full seeding from compressed incremental delta cycles (`daily_change_pct / compression_ratio / cycles_per_day`)
- **Outage Catch-Up Convergence**: Calculates dirty backlog accumulation during `outage_hours` and detects divergent backlogs when `dirty_rate >= effective_goodput`
- **Degraded Path Checks**: Evaluates incremental RPO resilience when DCI goodput drops to `degraded_goodput_mbps`
- **Unit & DR Honesty**: Reports both decimal `GB (10^9 B)` and binary `GiB (2^30 B)` and notes that replication speed alone does not guarantee application DR recovery

## Files

- `calc_replication_window.py` — Offline replication window & BDP/RPO engine CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic EuroForge scenario (`EUROFORGE-ERP-DR` on `ALPHA-TO-GAMMA-DCI` vs `EUROFORGE-VM-METRO` on `ALPHA-TO-BETA-DCI`)
- `test_replication_window.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering notes

## Input Schema

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `scenario_name` | `string` | No | Scenario identifier (default `"EUROFORGE-REPLICATION-WINDOW"`) |
| `strict_initial_seed` | `boolean` | No | If `true`, initial seed overruns return `FAIL`; if `false` (default), `WARN` |
| `paths` | `array[object]` | Yes | Non-empty list of `{path_id, source_site, target_site, available_goodput_mbps, rtt_ms, degraded_goodput_mbps?}` |
| `workloads` | `array[object]` | Yes | Non-empty list of workloads referencing `path_id`, `dataset_size`, `dataset_unit`, `daily_change_pct`, `rpo_target_minutes`, `initial_seed_window_hours`, `tcp_window_kib`, `parallel_streams`, plus optional `compression_ratio`, `cycles_per_day`, `outage_hours`, `bandwidth_share_pct` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/multisite-replication-window -v
python -B labs/multisite-replication-window/calc_replication_window.py --input labs/multisite-replication-window/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/multisite-replication-window -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/multisite-replication-window/calc_replication_window.py --input labs/multisite-replication-window/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `calc_replication_window.py` against `sample_input.json` returns `"status": "WARN"` (exit code `1`):

- `EUROFORGE-ERP-DR` (`4 TiB` over `2000 Mbps`, `25 ms` RTT, `64 KiB` TCP window x `4` streams):
  - `tcp_aggregate_cap_mbps: 83.89` (`4.19%` of path capacity -> `TCP_WINDOW_BDP_BOTTLENECK`)
  - `incremental_cycle_minutes: 5.83` (`<= 15.0 min` RPO -> passes), but `initial_seed_hours: 116.51h` exceeds `6.0h` (`INITIAL_SEED_WINDOW_EXCEEDED`)
- `EUROFORGE-VM-METRO` (`2 TiB` over `5000 Mbps`, `8 ms` RTT, `1024 KiB` TCP window x `8` streams):
  - `PATH_GOODPUT` bound at `5000.0 Mbps`; initial seed (`0.98h`), RPO (`0.24 min`), and catch-up (`0.0017h`) all pass

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All initial seeds, RPO cycles, catch-up timelines, and BDP utilization checks pass |
| `1` | `WARN` — Incremental RPO passes normally, but BDP throttling, degraded-path RPO, or non-strict seed overrun detected |
| `2` | `FAIL` or `ERROR` — Incremental RPO missed, divergent outage backlog, strict seed failure, or invalid input |

## Practical Engineering Interpretation

1. **64 KiB Default TCP Windows Starve Long-Haul 10G DCI:** Over a `25 ms` DCI link (`DC-ALPHA` to `DR-GAMMA`), a `64 KiB` TCP window caps a single flow at `20.97 Mbps` regardless of circuit speed. Enable RFC 7323 window scaling (`>= 1024 KiB`) or use multi-stream replication engines.
2. **Steady-State RPO Hides Catch-Up Fragility:** A link that barely meets incremental RPO can still fail after a 2-hour carrier cut if surplus bandwidth is insufficient to drain the dirty backlog before the next change burst.
