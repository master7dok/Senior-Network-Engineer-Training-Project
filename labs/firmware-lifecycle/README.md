# Multi-Vendor Firmware Lifecycle & Wave Upgrade Planner Lab

**Infrastructure Lifecycle & Change Safety Lab · 30 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent catastrophic simultaneous HA pair reboots and mid-upgrade flash exhaustion across multi-vendor core switches and security appliances. `firmware_planner.py` correlates fleet inventory (`fleet_inventory.json`) with vendor EoS/EoL and PSIRT advisories (`eos_matrix.json`), enforces free-flash and `in-sync` HA peer preconditions, guarantees that **no two peers of a Cisco Catalyst SVL, HPE Aruba AOS-CX VSX, Palo Alto PAN-OS HA, or Fortinet FGCP HA pair ever land in the same upgrade wave**, schedules secondary/standby members strictly before primary/active peers, and outputs deterministic per-wave stop-gate and rollback checklists.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `datetime`, `json`, `logging`, `pathlib`, `sys`, `unittest`).
- **Offline Lab Data**: All fleet inventory and CVE IDs (`CVE-2026-*-SYN`) are synthetic offline fixtures (`Simulated evidence`).

## File Manifest

| File | Purpose |
| --- | --- |
| `firmware_planner.py` | Precondition validator, EoS/PSIRT prioritizer, HA-safe wave scheduler, and JSON/Markdown report generator. |
| `fleet_inventory.json` | 10-device multi-vendor fleet covering Catalyst 9300/9500 SVL, AOS-CX 8325 VSX, PAN-OS PA-3420 HA, and FortiGate FG-200F HA. |
| `eos_matrix.json` | Synthetic lifecycle matrix containing EoS/EoL dates, PSIRT CVSS scores, flash requirements, stop-gate checks, and rollback commands. |
| `test_firmware_lifecycle.py` | `unittest` suite verifying peer-separation invariants, flash/HA blocking, wave capacity limits, malformed JSON, and CLI exit codes. |
| `README.md` | Lab guide, usage commands, failure handling, rollback playbook, practical assignment, and extension exercises. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Generate the Markdown upgrade wave plan against the bundled fleet (exits `2` because 3 devices fail flash/HA preconditions):
   ```sh
   python3 labs/firmware-lifecycle/firmware_planner.py
   ```
   (On Windows with Python 3.15 installed side-by-side, invoke `python3.15 labs/firmware-lifecycle/firmware_planner.py`.)

2. Emit pure JSON schedule and export Markdown + JSON simultaneously with `--allow-blocked` (exits `0`):
   ```sh
   python3 labs/firmware-lifecycle/firmware_planner.py --format json --allow-blocked --json-out /tmp/waves.json --md-out /tmp/waves.md
   ```

3. Constrain batch concurrency (`--max-per-wave 1`) and verify peer separation still holds:
   ```sh
   python3 labs/firmware-lifecycle/firmware_planner.py --max-per-wave 1 --allow-blocked
   ```

4. Execute the unit test suite:
   ```sh
   python3 labs/firmware-lifecycle/test_firmware_lifecycle.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- **Wave 1 (Secondary / Standby)**: `waw-c9500-svl-02`, `waw-aruba-vsx-02`, `fra-pan-fw-02`.
- **Wave 2 (Active / Primary)**: `waw-c9500-svl-01`, `waw-aruba-vsx-01`, `fra-pan-fw-01`.
- **Blocked Devices (`3`)**:
  - `waw-c9300-acc-01`: `INSUFFICIENT_FLASH` (`950 MB` free < `1800 MB` required).
  - `fra-fg-fw-01` & `fra-fg-fw-02`: `HA_NOT_IN_SYNC` (`config_sync=out-of-sync`).
- **Compliant Devices (`1`)**: `de-ber-c9300-01` (`17.12.4`).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | All devices scheduled cleanly or compliant (or `--allow-blocked` specified). |
| `1` | File read/write error, malformed JSON, invalid ISO date, missing EoS track, or `--max-per-wave <= 0`. |
| `2` | One or more devices `BLOCKED` by insufficient flash or HA/VSX/SVL health preconditions. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Advance Past a Failed Stop-Gate:** Upgrading an active HA primary before confirming standby traffic takeover and config/state synchronization causes full site outages.

1. **Preconditions before executing Wave 1:**
   - Reclaim inactive packages on low-flash Catalyst switches (`install remove inactive`) and restore HA `in-sync` status (`diagnose sys ha checksum recalculate` / `exec ha synchronize config`).
   - Pre-stage verified checksum firmware images onto both peers during non-impacting hours.
2. **Deterministic Rollback Procedure:**
   - **Cisco IOS-XE:** `install rollback to committed` (or boot previous golden image) and `configure replace flash:pre-upgrade-backup.cfg force`.
   - **Aruba AOS-CX VSX:** Reboot to backup partition (`boot system secondary`) and restore `checkpoint rollback pre-upgrade`.
   - **PAN-OS HA:** Revert software on standby first (`request system software install version 10.2.7`), restore `load config version pre-upgrade-snap`, then fail back.
   - **FortiOS FGCP HA:** `execute set-next-reboot-partition secondary` + `execute reboot` + `execute restore config`.

## Practical Assignment (Step-by-Step)

1. Run `python3 labs/firmware-lifecycle/firmware_planner.py --format json` and inspect `blocked_devices`.
2. Copy `fleet_inventory.json` to a temporary file, increase `waw-c9300-acc-01.flash_free_mb` to `2500`, and set `config_sync: "in-sync"` on `fra-fg-fw-01` and `fra-fg-fw-02`.
3. Re-run `firmware_planner.py --inventory <your_copy.json>` and verify `status` transitions to `READY` (`exit code 0`), `waw-c9300-acc-01` and `fra-fg-fw-02` join Wave 1, and `fra-fg-fw-01` joins Wave 2.
4. Change `--reference-date 2027-01-15` and observe how upcoming EoS tracks escalate in priority.

## Extension Exercises

1. **Site-Concurrency Blast-Radius Limit:** Add a `--max-per-site` constraint so Wave 1 never upgrades devices from more than 1 site simultaneously during global change freezes.
2. **ISSU / Reboot-Required Flag:** Extend `eos_matrix.json` with `requires_reboot: bool` and compute total estimated downtime minutes per wave.
