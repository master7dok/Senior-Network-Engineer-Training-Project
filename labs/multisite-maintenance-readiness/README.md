# Multi-Site Maintenance (GIR) Readiness Lab

> **Simulated evidence (Device tested: 0):** All hardware profiles, checkpoint backups, redundancy audits, capacity projections, compatibility matrix checks, and vPC/BGW peer states are synthetic offline fixtures.

## Objective

Enforce a fail-closed **Graceful Insertion and Removal (GIR)** maintenance readiness audit returning explicit deterministic decisions:

- `GO` (exit `0`) — Supported model, all 5 mandatory gates fresh and consistent, operational window ready
- `HOLD` (exit `2`) — Mandatory gates pass, but soft/operational conditions require waiting (warning-band post-drain utilization, unapproved window, unconfigured graceful shutdown, or minor warnings)
- `NO_GO` (exit `2`) — Hard gate failure or contradictory evidence
- `INSUFFICIENT_EVIDENCE` (exit `2`) — Missing or stale mandatory evidence (`backup`, `redundancy`, `post_drain_capacity`, `compatibility_matrix`, `vpc_bgw_peer_health`)
- `UNSUPPORTED_MODEL` (exit `2`) — Platform model unrecognized or GIR not supported

`check_gir_readiness.py` **never** returns `GO` when any mandatory evidence block is missing, stale, or contradictory.

## Files

- `check_gir_readiness.py` — Offline GIR maintenance readiness validator (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic `site1-bgw-02` (`N9K-C93180YC-FX3`) fixture with stale backup, contradictory capacity (`capacity_ok=true` at `92%`), and failed vPC keepalive
- `test_gir_readiness.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `policy` | `object` | No | `max_evidence_age_minutes` (default `60`), `warn_post_drain_utilization_pct` (default `70`), `max_post_drain_utilization_pct` (default `80`) |
| `device_profile` | `object` | Yes | `hostname`, `model`, `role`, `os_version`, optional `gir_supported` |
| `evidence` | `object` | Yes | Mandatory blocks: `backup`, `redundancy`, `post_drain_capacity`, `compatibility_matrix`, `vpc_bgw_peer_health`, each with `evidence_age_minutes` |
| `operational_window` | `object` | No | `change_ticket`, `window_approved`, `bgp_graceful_shutdown_configured`, `minor_warnings`, `evidence_age_minutes` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/multisite-maintenance-readiness -v
python -B labs/multisite-maintenance-readiness/check_gir_readiness.py --input labs/multisite-maintenance-readiness/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/multisite-maintenance-readiness -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/multisite-maintenance-readiness/check_gir_readiness.py --input labs/multisite-maintenance-readiness/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `check_gir_readiness.py` against `sample_input.json` returns `"decision": "NO_GO"`, `"safe_to_enter_gir": false` (exit code `2`) with 3 blocking sources:

- `backup`: `STALE_EVIDENCE` (`95m` > `60m` max age)
- `post_drain_capacity`: `CONTRADICTORY_EVIDENCE` (`capacity_ok=true` contradicts `92.0%` > `80%` max)
- `vpc_bgw_peer_health`: `CONTRADICTORY_EVIDENCE` (`peer_healthy=true` contradicts `keepalive_up=false`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `GO` — All mandatory evidence verified fresh, consistent, supported, and zero hold conditions |
| `2` | `HOLD`, `NO_GO`, `INSUFFICIENT_EVIDENCE`, `UNSUPPORTED_MODEL`, or `ERROR` |

## Practical Engineering Interpretation

1. **Stale Backups & Contradictory Peer Health Cause Catastrophic Outages:** Isolating a BGW or vPC peer via GIR when keepalive is down or post-drain capacity exceeds 80% creates split-brain forwarding and packet drops on the surviving peer.
2. **Distinguish `HOLD` from `NO_GO`:** Warning-band utilization (`70–80%`) or pending change approval merits a `HOLD` until off-peak, whereas broken redundancy, contradictory evidence, or compatibility defects require a hard `NO_GO`.
