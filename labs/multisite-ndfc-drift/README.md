# Multi-Site NDFC 5-State Drift Detector Lab

> **Simulated evidence (Device tested: 0):** Five-state NDFC intent, rendered config, deployment compliance, running snapshots, and operational dataplane probes are synthetic offline fixtures modeling `ND-CLUSTER-01` and `MSD-EUROFORGE`.

## Objective

Explicitly model and reconcile five distinct NDFC Multi-Site states across `FAB-ALPHA`, `FAB-BETA`, and `FAB-GAMMA` (`TENANT-ERP`, `TENANT-OT-WMS`, `TENANT-SHARED`):

1. `intended` — Desired GitOps / Source-of-Truth intent hash
2. `generated` — NDFC rendered configuration & pending preview lines
3. `deployed` — NDFC deployment & compliance state (`In-Sync`, `Out-Of-Sync`, `Pending`, `Unknown`)
4. `running` — Live switch running-config snapshot hash and inventory age (`Stale`, `Drifted`, `Aligned`, `Unknown`)
5. `operational` — Live control-plane & data-plane probes (`bgp_evpn_up`, `nve_peer_up`, `vni_oper_up`, `fib_programmed`, `dataplane_verified` -> `Healthy`, `Degraded`, `Down`, `Unknown`)

Proves rigorously that `compliance === 'In-Sync'` **never** implies `operational === 'Healthy'` when stale inventory, out-of-band CLI drift, missing dataplane telemetry, or runtime failures exist.

## Files

- `detect_ndfc_drift.py` — Offline 5-state NDFC drift detector CLI (Python 3.11+ stdlib only)
- `sample_input.json` — EuroForge fixture proving `In-Sync` false-green states alongside clean and `Out-Of-Sync` scopes
- `test_ndfc_drift.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ndfc_cluster` | `string` | No | Nexus Dashboard cluster ID (default `"ND-CLUSTER-01"`) |
| `msd_fabric` | `string` | No | MSD fabric name (default `"MSD-EUROFORGE"`) |
| `max_inventory_age_minutes` | `integer` | No | Running-config freshness threshold in minutes (default `60`) |
| `items` | `object[]` | Yes | Non-empty array of audited items containing `intended`, `generated`, `deployed`, `running`, and `operational` objects |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/multisite-ndfc-drift -v
python -B labs/multisite-ndfc-drift/detect_ndfc_drift.py --input labs/multisite-ndfc-drift/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/multisite-ndfc-drift -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/multisite-ndfc-drift/detect_ndfc_drift.py --input labs/multisite-ndfc-drift/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `detect_ndfc_drift.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `compliance_in_sync_count`: `4`, `operational_healthy_count`: `2`, `false_green_in_sync_count`: `3`, `in_sync_implies_healthy`: `false`
- `DRIFT-ERP-ALPHA-CLEAN`: `CLEAN_IN_SYNC_HEALTHY` (`PASS`)
- `DRIFT-ERP-BETA-STALE-IN-SYNC`: `FALSE_GREEN_STALE_INVENTORY` (`In-Sync`, `running: Stale` 720m, `operational: Unknown`)
- `DRIFT-OTWMS-GAMMA-MISSING-DP-IN-SYNC`: `FALSE_GREEN_MISSING_DATAPLANE` (`In-Sync`, `operational: Unknown`)
- `DRIFT-SHARED-BETA-DATAPLANE-DOWN-IN-SYNC`: `FALSE_GREEN_OPERATIONAL_FAILURE` (`In-Sync`, `operational: Down`)
- `DRIFT-ERP-GAMMA-OUT-OF-SYNC`: `DEPLOY_PENDING_OUT_OF_SYNC` (`Out-Of-Sync`, `operational: Healthy`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All 5 states aligned and `operational == "Healthy"` across all items |
| `1` | `WARN` — Stale inventory, missing dataplane telemetry (`operational == "Unknown"`), or `INSUFFICIENT_EVIDENCE` without hard failures |
| `2` | `FAIL` or `ERROR` — Config drift, `Out-Of-Sync` deployment, `Down`/`Degraded` dataplane, contradictions, or malformed input |

## Practical Engineering Interpretation

1. **`In-Sync` Measures Controller Config State, Not Packet Forwarding:** NDFC can report `In-Sync` while NVE peers are down, VNI state is unverified, or cached running snapshots are hours old.
2. **Separate the 5 State Layers in Change Validation:** Post-change gates must verify `intended -> generated -> deployed -> running (fresh) -> operational (Healthy)` independently before declaring a Multi-Site change complete.
