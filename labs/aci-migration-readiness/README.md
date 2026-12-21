# Cisco ACI Migration & Change Readiness Gate Lab

> **Simulated evidence (Device tested: 0):** All hardware profiles, VLAN/vPC mappings, VMM pools, L3Out/PBR checks, maintenance groups, APIC backups, and rollback timings are synthetic offline fixtures modeling `DC-ALPHA-ACI`.

## Objective

Enforce a fail-closed ACI migration and change readiness gate across `VLAN->ACI`, `vPC->ACI`, `VMware VMM`, `L3Out`, `Firewall PBR`, and `Maintenance Groups` returning explicit deterministic decisions:

- **`GO`** (exit `0`) — Supported CloudScale hardware, all 6 mandatory gates fresh and consistent, operational window ready
- **`HOLD`** (exit `2`) — Mandatory gates pass, but soft conditions require holding (TCAM warning band `70–80%`, `flood` BD mode, `on-demand` VMM immediacy, unapproved window, or unacknowledged minor warnings)
- **`NO_GO`** (exit `2`) — Hard gate failure or contradictory evidence
- **`INSUFFICIENT_EVIDENCE`** (exit `2`) — Missing or stale mandatory evidence (`> 60m` default)
- **`UNSUPPORTED_MODEL`** (exit `2`) — Legacy Gen-1 (`N9K-C9396PX`), non-ACI (`C9300-48T`), or unrecognized platform

Crucially, `backup_availability` and `rollback_feasibility` are evaluated **independently**: a verified APIC snapshot never guarantees a feasible rollback within the maintenance window.

## Files

- `check_aci_migration.py` — Offline fail-closed ACI migration readiness engine (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic `vmware_vmm` migration fixture where `backup_available=true`, yet `rollback_feasibility` fails due to untested DVS reversion, `55m > 45m` window, and stale `95m` evidence
- `test_aci_migration.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `policy` | `object` | No | `max_evidence_age_minutes` (default `60`), `warn_tcam_utilization_pct` (default `70`), `max_tcam_utilization_pct` (default `80`) |
| `change_scope` | `object` | Yes | `migration_type`, `fabric`, `change_ticket`, `target_nodes[]` (`node_id`, `model`, `apic_version`) |
| `evidence` | `object` | Yes | Mandatory blocks: `vlan_and_vpc_mapping`, `vmm_integration`, `l3out_and_pbr`, `maintenance_group`, `backup_availability`, `rollback_feasibility` |
| `operational_window` | `object` | No | `window_approved`, `noc_bridge_staffed`, `minor_warnings`, `evidence_age_minutes` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/aci-migration-readiness -v
python -B labs/aci-migration-readiness/check_aci_migration.py --input labs/aci-migration-readiness/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/aci-migration-readiness -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/aci-migration-readiness/check_aci_migration.py --input labs/aci-migration-readiness/sample_input.json
```

## Expected / Documented Output (`Simulated evidence · Device tested: 0`)

Running `check_aci_migration.py` against `sample_input.json` returns `"decision": "NO_GO"`, `"safe_to_proceed": false` (exit code `2`):

- `backup_available`: `true` (`backup_availability` passed)
- `rollback_feasible`: `false` (`rollback_feasibility` flagged `CONTRADICTORY_EVIDENCE` because `rollback_feasible=true` contradicts `dvs_portgroup_revert_tested=false`, `55m > 45m` window, and `95m > 60m` max evidence age)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `GO` — All mandatory gates verified fresh, consistent, supported, and zero hold conditions |
| `2` | `HOLD`, `NO_GO`, `INSUFFICIENT_EVIDENCE`, `UNSUPPORTED_MODEL`, or `ERROR` |

## Practical Engineering Interpretation

1. **Backups != Rollback Feasibility:** An encrypted APIC configuration export cannot instantaneously revert VMware DVS port-groups, STP root transitions, or external BGP route withdrawals if the revert procedure takes longer than the approved maintenance window.
2. **Fail-Closed on Stale Pre-Checks:** Pre-checks run >60 minutes before cutover miss new critical faults, TCAM exhaustion, or stale vCenter sessions; the gate blocks `GO` until fresh telemetry is captured.
