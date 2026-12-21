# Nexus 9300/9500 Hardware, Airflow, Lifecycle & TCAM Inventory Auditor Lab

> **Simulated evidence (`device_tested=0`):** All Nexus hardware, PSU, fan, and TCAM records in `sample_input.json` are synthetic offline lab telemetry. Zero SSH/SNMP/NX-API calls are executed.

## Objective

Audit Cisco Nexus 9300/9500 data-center switch inventories before hardware expansion, maintenance windows, or NX-OS upgrades:

- **Airflow Consistency (`PSI` vs `PSE`)**: Detect mismatched port-side intake (`PSI`) and port-side exhaust (`PSE`) PSUs/fans and contradictory SKU suffixes (`-PI` vs `-PE`).
- **EoS / EoL Lifecycle Governance**: Flag past-LDoS (`CRITICAL`), approaching-LDoS (`<= 365 days`, `WARNING`), and past-EoS (`WARNING`) chassis and modular cards.
- **ASIC / SKU Mixing Detection**: Catch mixed `-EX`, `-FX`, `-FX3`, and `-GX2` modules inside Nexus 9500 chassis and mixed SKU generations within vPC peer groups.
- **N+1 PSU & Fan Redundancy**: Enforce N+1 healthy PSU/fan counts and post-failure power budget headroom.
- **TCAM Utilization Thresholds**: Alert on hardware TCAM region exhaustion (`>= 75%` `WARNING`, `>= 90%` `CRITICAL`).

## File Manifest

| File | Purpose |
| --- | --- |
| `audit_nexus_inventory.py` | Offline Nexus 9300/9500 hardware inventory auditor (`json` and `md` reports). |
| `sample_input.json` | 3 synthetic Nexus switches (`dc1-leaf-01` clean FX3, `dc1-leaf-02` mixed EX/air/fan/TCAM, `dc1-core-9508` past-LDoS + mixed LC + N+1 PSU loss). |
| `test_nexus_inventory.py` | 7 `unittest` tests covering positive, negative, contradictory, missing-data, boundary, and CLI cases. |
| `README.md` | Schema guide, CLI instructions, expected output, and engineering interpretation. |

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `audit_id` | `string` | No | Audit run identifier. |
| `audit_date` | `string` (ISO `YYYY-MM-DD`) | No | Reference date for EoS/LDoS evaluation (default `2026-06-01`). |
| `policy` | `object` | No | Optional `{tcam_warn_pct, tcam_critical_pct}`. |
| `devices` | `list[object]` | Yes | Non-empty list of Nexus 9300/9500 switch snapshots. |

Per-device fields inside `devices[]`:

- `hostname`, `model` (`N9K-C93*` / `N9K-C95*`), `peer_group`, `expected_airflow` (`"PSI"` or `"PSE"`).
- `eos_date`, `ldos_date` (ISO dates; `ldos_date >= eos_date`).
- `min_psus_for_power`, `min_fans_required`, `power_draw_watts`.
- `modules[]`: `{slot, model, type, status, eos_date?, ldos_date?}` (for modular N9500 chassis).
- `psus[]`: `{slot, model, status, airflow, wattage}`.
- `fans[]`: `{slot, model, status, airflow}`.
- `tcam_regions[]`: `{region, used, total}`.

## Run Commands

### Windows PowerShell

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'; python -B -m unittest discover -s labs/nexus-hardware-inventory -v
$env:PYTHONDONTWRITEBYTECODE='1'; python -B labs/nexus-hardware-inventory/audit_nexus_inventory.py --input labs/nexus-hardware-inventory/sample_input.json --format json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/nexus-hardware-inventory -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/nexus-hardware-inventory/audit_nexus_inventory.py --input labs/nexus-hardware-inventory/sample_input.json --format json
```

## Expected / Documented Output (`Simulated evidence`)

Running against `sample_input.json` returns exit code `2` (`overall_status: "CRITICAL"`, `devices_evaluated: 3`, `healthy_devices: 0`, `critical_devices: 3`):

- `dc1-leaf-01`: `CRITICAL` (`0` local hardware faults, `1` cross-device `SKU_GENERATION_MIXING_VPC` because peer `dc1-leaf-02` in `vpc-rack-01` is `-EX` while `dc1-leaf-01` is `-FX3`).
- `dc1-leaf-02`: `CRITICAL` (`HARDWARE_PAST_EOS`, `AIRFLOW_MISMATCH` on PS2 `PSE` vs `PSI`, `FAN_FAULT_DETECTED` + `FAN_N_PLUS_1_MISSING` on Fan4, `TCAM_THRESHOLD_CRITICAL` at `91.8%` on `ing-racl`, plus `SKU_GENERATION_MIXING_VPC`).
- `dc1-core-9508`: `CRITICAL` (`HARDWARE_PAST_EOL`, `CHASSIS_MODULE_GENERATION_MIX` mixing `-FX` and `-EX` line cards, `PSU_FAULT_DETECTED` + `PSU_N_PLUS_1_MISSING` on absent PS3, and `TCAM_THRESHOLD_WARNING` at `78.12%` on `ing-ifacl`).

Exit codes: `0` (healthy / below `--fail-on`), `1` (invalid JSON/schema/date), `2` (findings meet `--fail-on`, default `critical`).

## Practical Engineering Interpretation

1. **PSI vs PSE Mixing**: Mixing port-side intake and exhaust modules in the same Nexus chassis creates hot-air recirculation and fan speed oscillation. Never rely solely on software output if physical handle color (`Blue`=PSI, `Burgundy`=PSE) contradicts SKU suffixes.
2. **EX / FX3 / GX2 Mixing**: Pairing `-EX` and `-FX3` switches in the same vPC domain introduces asymmetric TCAM capacities, buffer architectures, and NX-OS release/ISSU support matrices.
3. **Preconditions & Rollback**: Never pull a PSU or fan tray without confirming N+1 status (`show environment power`, `show environment fan`). Before re-carving TCAM (`hardware access-list tcam region ...`), take a config checkpoint (`checkpoint pre-tcam`) as TCAM carving requires a switch reload on Nexus 9000.
