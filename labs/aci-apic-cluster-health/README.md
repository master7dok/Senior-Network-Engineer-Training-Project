# ACI APIC Cluster Health & Quorum Validator (`acidiag avread`) Lab

> **Simulated evidence · Device tested: 0:** All APIC cluster views, database sharding states, NTP clocks, and TLS certificate expiry timestamps are synthetic offline snapshots.

## Objective

Evaluate Cisco APIC cluster health using `acidiag avread` semantics before upgrades, controller replacements, or policy deployments:

- **Quorum & Minority Read-Only Enforcement**: Computes `(cluster_target_size // 2) + 1`, identifies minority partitions, and flags dangerous split-safety contradictions (`read_only: false` on a minority node)
- **Split-Brain Detection**: Compares `cluster_view` arrays across all reachable APICs to detect asymmetric partitions
- **Data-Layer Divergence**: Flags `data-layer-partially-diverged`, `data-layer-completely-diverged`, or unsynced sharding
- **NTP & Pairwise Clock Skew**: Detects unsynced NTP and computes max pairwise UTC skew against `max_skew_seconds`
- **TLS Certificate Expiry**: Checks `apic_cert_not_after_utc` against `reference_time_utc` and `cert_warn_days`

## Files

- `check_apic_cluster.py` — Offline APIC cluster health & quorum validator CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic EuroForge 3-node `APIC-ALPHA-01/02/03` healthy quorum snapshot
- `test_apic_cluster.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering notes

## Input Schema

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cluster_name` | `string` | No | Cluster label (default `"EUROFORGE-APIC-CLUSTER"`) |
| `cluster_target_size` | `integer >= 1` | Yes | Intended APIC cluster size (typically `3` or `5`) |
| `reference_time_utc` | `ISO-8601 UTC` | Yes | Deterministic evaluation timestamp (`Z` or `+00:00`) |
| `max_skew_seconds` | `number >= 0` | Yes | Maximum allowed pairwise APIC clock skew in seconds |
| `cert_warn_days` | `integer >= 1` | Yes | Warning threshold before APIC certificate expiration |
| `apics` | `array[object]` | Yes | List of `{apic_id, node_name, operational_state, health_state, cluster_view, read_only, ntp_synced, database_sharding_synced, clock_utc, apic_cert_not_after_utc}` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -m unittest discover -s labs/aci-apic-cluster-health -v
python labs/aci-apic-cluster-health/check_apic_cluster.py --input labs/aci-apic-cluster-health/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -m unittest discover -s labs/aci-apic-cluster-health -v
PYTHONDONTWRITEBYTECODE=1 python3 labs/aci-apic-cluster-health/check_apic_cluster.py --input labs/aci-apic-cluster-health/sample_input.json
```

## Expected Output (`Simulated evidence · Device tested: 0`)

Running `check_apic_cluster.py` against `sample_input.json` returns `"status": "PASS"` (exit code `0`):

- `cluster_target_size: 3`, `quorum_threshold: 2`, `healthy_fully_fit_count: 3`, `quorum_met: true`
- `split_brain_detected: false`, `max_observed_skew_seconds: 2.0`
- `findings: []`

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — Unified APIC quorum met, shards synced, NTP & certs healthy |
| `1` | `WARN` — Non-fatal warnings (e.g. NTP unsynced, moderate clock skew, cert expiring within `cert_warn_days`) |
| `2` | `FAIL` or `ERROR` — Quorum lost, split-brain, diverged data layer, expired cert, or invalid input |

## Practical Engineering Interpretation

1. **Split Controller Recovery Order:** Always confirm which partition holds majority (`>= (N // 2) + 1`) via `acidiag avread`. Never wipe or recommission the surviving majority; isolate and recover the minority node after verifying underlay/OOB reachability and NTP sync.
2. **Clock Skew Breaks Cluster Convergence:** Large time drift between APICs corrupts REST/intra-cluster tokens, delays policy shard replication, and complicates fault timestamp correlation.
