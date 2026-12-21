# Multi-Site DCI Capacity & Backup Window Planner Lab

> **Simulated evidence (Device tested: 0):** All link capacities, overhead percentages, competing production traffic, and SRLG failure scenarios are synthetic offline calculations.

## Objective

Model EuroForge Multi-Site DCI bandwidth before committing backup or DR replication schedules to verify:

- **Strict Unit Separation**: Distinguishes **bits vs bytes**, **decimal GB (`10^9 B`) vs binary GiB (`2^30 B`)**, and **Mbps vs Gbps** (`1 Gbps = 1,000 Mbps = 125 MB/s`)
- **Effective Goodput Budget**: Accounts for additive `protocol_overhead_pct + encryption_overhead_pct`, safety `headroom_pct`, and `competing_prod_traffic_gbps`
- **Normal vs Failure-State Capacity**: Evaluates surviving bandwidth and backup window feasibility under `failed_srlgs` / `failed_link_ids`
- **Shortfall Quantification**: Reports exact Gbps/Mbps deficit and estimated transfer hours
- **DR Reality Boundary**: Explicitly records that network bandwidth feasibility does **not** prove application DR recovery

## Files

- `plan_dci_capacity.py` — Offline Multi-Site DCI capacity planner CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic EuroForge `DC-ALPHA (Site 100)` to `DR-GAMMA (Site 300)` dual-carrier scenario (`18 TiB` in `4.0h`)
- `test_dci_capacity.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering notes

## Input Schema

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `scenario_name` | `string` | No | Scenario identifier (default `"EUROFORGE-DCI-CAPACITY"`) |
| `source_site` | `string` | No | Source site label (default `"DC-ALPHA (Site 100)"`) |
| `target_site` | `string` | No | Target site label (default `"DR-GAMMA (Site 300)"`) |
| `dci_links` | `array[object]` | Yes | Non-empty list of `{link_id, carrier, srlg, capacity_gbps}` |
| `dataset_size` | `number > 0` | Yes | Dataset volume to replicate within the window |
| `dataset_unit` | `"GB" \| "GiB" \| "TB" \| "TiB"` | Yes | Explicit decimal (`10^9`/`10^12`) vs binary (`2^30`/`2^40`) unit |
| `backup_window_hours` | `number > 0` | Yes | Target backup/replication window in hours |
| `protocol_overhead_pct` | `0 <= number < 100` | Yes | Encapsulation/transport overhead percentage |
| `encryption_overhead_pct` | `0 <= number < 100` | Yes | IPsec/MACsec overhead percentage (sum with protocol `< 100`) |
| `headroom_pct` | `0 <= number < 100` | Yes | Reserved capacity headroom percentage |
| `competing_prod_traffic_gbps` | `number >= 0` | Yes | Production payload traffic sharing the DCI during the window |
| `failed_srlgs` | `array[string]` | No | Simulated SRLGs failed (must match known SRLGs) |
| `failed_link_ids` | `array[string]` | No | Simulated individual link IDs failed |
| `require_failure_state_feasibility` | `boolean` | No | If `true` (default), failure-state shortfall returns `FAIL`; if `false`, returns `WARN` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/multisite-dci-capacity -v
python -B labs/multisite-dci-capacity/plan_dci_capacity.py --input labs/multisite-dci-capacity/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/multisite-dci-capacity -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/multisite-dci-capacity/plan_dci_capacity.py --input labs/multisite-dci-capacity/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `plan_dci_capacity.py` against `sample_input.json` returns `"status": "WARN"` (exit code `1`):

- `18 TiB` converts to `19,791.2093 GB` (decimal) vs `18,432.0 GiB` (binary), requiring `10.9951 Gbps` (`10,995.12 Mbps`) goodput over `4.0h`
- **Normal state** (`20.0 Gbps` wire -> `16.0 Gbps` after `20%` overhead -> `14.4 Gbps` after `10%` headroom -> `11.9 Gbps` after `2.5 Gbps` prod): **feasible** (`3.6958h <= 4.0h`)
- **Failure state** (`SRLG-FIBER-NORTH` down -> `10.0 Gbps` wire -> `4.7 Gbps` remaining): **infeasible** (`9.3574h > 4.0h`, `shortfall_gbps: 6.2951`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — Normal and simulated failure states both fit within the backup window |
| `1` | `WARN` — Normal state fits, but failure state breaches window with `require_failure_state_feasibility: false` |
| `2` | `FAIL` or `ERROR` — Normal state infeasible, failure state infeasible under strict mode, or invalid/missing input |

## Practical Engineering Interpretation

1. **GB vs GiB & Bits vs Bytes Skew Sizing by ~10% Before Overhead:** `18 TiB` (`2^40`) is `9.95%` larger than `18 TB` (`10^12`). Mixing binary storage sizes with decimal carrier Mbps causes silent window overruns even before IPsec/VXLAN overhead (`~20%`) is subtracted.
2. **Bandwidth != Application DR Recovery:** Completing block replication within 4 hours only proves transport capacity. Validated DR requires storage IOPS headroom, consistent database checkpoints/replay, DNS/GSLB convergence, and periodic failover drills.
