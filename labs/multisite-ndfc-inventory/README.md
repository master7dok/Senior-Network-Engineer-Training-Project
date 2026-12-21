# Multi-Site NDFC Inventory Reconciliation Auditor Lab

> **Simulated evidence (Device tested: 0):** Source-of-Truth device lists and NDFC inventory records are synthetic offline fixtures modeling `ND-CLUSTER-01` and `MSD-EUROFORGE`.

## Objective

Reconcile Nexus Dashboard Fabric Controller (`ND-CLUSTER-01`) inventory for `MSD-EUROFORGE` (`FAB-ALPHA`, `FAB-BETA`, `FAB-GAMMA`, `FW-ALPHA-HA`, `FW-BETA-HA`) against Source-of-Truth (SoT) expectations:

- **Presence & Orphan Detection:** Identify missing SoT devices (`MISSING_IN_NDFC`) and unmanaged orphan entries (`UNEXPECTED_ORPHAN_DEVICE`).
- **Identity & Topology Parity:** Verify fabric membership, MSD inclusion, device role (`spine`, `leaf`, `border_gateway`, `firewall`), serial number, management IP, BGP ASN, and BGW anycast VIP, plus duplicate serial/IP detection.
- **Health & Telemetry Integrity:** Flag unreachable devices (`DEVICE_UNREACHABLE`), stale inventory sync (`STALE_INVENTORY`), NX-OS baseline drift (`IMAGE_VERSION_DRIFT`), missing telemetry (`INSUFFICIENT_EVIDENCE`), and contradictory states (`Reachable` with `discovery_status != "ok"`).

## Files

- `audit_ndfc_inventory.py` — Offline NDFC inventory reconciliation CLI (Python 3.11+ stdlib only)
- `sample_input.json` — EuroForge fixture across `FAB-ALPHA`, `FAB-BETA`, `FAB-GAMMA`, `FW-ALPHA-HA`, and `FW-BETA-HA`
- `test_ndfc_inventory.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ndfc_cluster` | `string` | No | Nexus Dashboard cluster ID (default `"ND-CLUSTER-01"`) |
| `msd_fabric` | `string` | No | MSD fabric name (default `"MSD-EUROFORGE"`) |
| `max_sync_age_minutes` | `integer` | No | Freshness threshold in minutes (default `60`) |
| `fabrics` | `object[]` | Yes | Fabric baselines (`fabric_name`, `msd_member`, `expected_asn`, `target_nxos_version`) |
| `expected_devices` | `object[]` | Yes | Source-of-Truth device inventory |
| `ndfc_inventory` | `object[]` | Yes | Observed NDFC device records |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/multisite-ndfc-inventory -v
python -B labs/multisite-ndfc-inventory/audit_ndfc_inventory.py --input labs/multisite-ndfc-inventory/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/multisite-ndfc-inventory -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/multisite-ndfc-inventory/audit_ndfc_inventory.py --input labs/multisite-ndfc-inventory/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `audit_ndfc_inventory.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `expected_devices`: `7`, `ndfc_inventory_records`: `7`, `reconciled_clean`: `3` (`ALPHA-BGW-01`, `ALPHA-LEAF-01`, `FW-ALPHA-HA`)
- `BETA-BGW-01`: `WARN` (`STALE_INVENTORY` 240m > 60m, `IMAGE_VERSION_DRIFT` `10.3(3)` != `10.3(4a)`)
- `BETA-LEAF-02`: `MISSING` (`MISSING_IN_NDFC`)
- `GAMMA-BGW-01`: `DRIFTED` (`ROLE_MISMATCH`, `SERIAL_MISMATCH`)
- `FW-BETA-HA`: `DRIFTED` (`DEVICE_UNREACHABLE`)
- `orphan_devices`: `["GAMMA-ORPHAN-99"]`

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — 100% of expected devices reconciled with zero orphans or drift |
| `1` | `WARN` — Stale inventory, image drift, orphan devices, or missing telemetry without hard failures |
| `2` | `FAIL` or `ERROR` — Missing/unreachable devices, identity/role/VIP mismatches, duplicates, contradictions, or malformed input |

## Practical Engineering Interpretation

1. **RMA & Role Verification Prevents Silent Fabric Breaks:** A BGW replaced via RMA (`SERIAL_MISMATCH`) or misclassified as a `leaf` (`ROLE_MISMATCH`) breaks Multi-Site EVPN re-origination even if management reachability shows green.
2. **Stale NDFC Sync Masks Drift:** When `sync_age_minutes` exceeds policy, downstream NDFC compliance dashboards reflect outdated snapshots rather than live switch state.
