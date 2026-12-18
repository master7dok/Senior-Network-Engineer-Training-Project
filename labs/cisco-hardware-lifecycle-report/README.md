# Enterprise Cisco Hardware Lifecycle & Wave Upgrade Audit Lab

**Fleet Governance & Program Engineering Lab · 35 minutes · Offline Python 3.11+ validation**

## Business Objective

Synthesize 50-site / 2,000-switch multinational Catalyst inventories (JSON or CSV) across plants, offices, R&D campuses, canary hubs, and labs to quantify platform distribution, IOS-XE compliance gaps, past-LDoS/approaching-LDoS replacement queues, pre-upgrade remediation backlogs (`Bundle` mode, single-PSU, missing OOB, `< 1.6 GB` flash), wave ordering (`Lab -> Canary -> Office & R&D -> Critical Manufacturing`), and rollback-window staffing capacity.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `csv`, `dataclasses`, `datetime`, `json`, `logging`, `math`, `pathlib`, `re`, `sys`, `unittest`). Zero pip packages and zero network calls.
- **Bundled Scale Fixtures**:
  - `sample_input.json`: 50 synthetic global sites, 2,000 Catalyst switches (`C9200`, `C9300`, `C9400`, `C9500`, `C9600`, and `Legacy Catalyst` `WS-C2960X`/`3650`/`3850`/`4507R`).
  - `sample_fleet.csv`: 200-switch CSV slice covering all 50 sites for testing CSV ingestion.

## File Manifest

| File | Purpose |
| --- | --- |
| `audit_lifecycle_report.py` | Multi-format (`JSON`/`CSV`) fleet lifecycle synthesizer, wave sequencer, and rollback-window capacity estimator. |
| `sample_input.json` | 50-site / 2,000-switch multinational enterprise fixture with golden release & maintenance-window policy. |
| `sample_fleet.csv` | 50-site / 200-switch CSV fixture demonstrating CSV inventory ingestion. |
| `test_lifecycle_report.py` | `unittest` suite verifying 2,000-switch JSON + CSV loading, platform/EoS classifiers, remediation queues, window math, bad inputs, and CLI exit codes. |
| `README.md` | Lab documentation, usage commands, expected results, failure modes, and program governance guardrails. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run Markdown audit against the bundled 50-site / 2,000-switch fleet (exits `2` on `CRITICAL` lifecycle/compliance exposures):
   ```sh
   python3 -B labs/cisco-hardware-lifecycle-report/audit_lifecycle_report.py
   ```
   (On Windows with multiple Python installs, invoke `python3.15 -B labs/cisco-hardware-lifecycle-report/audit_lifecycle_report.py`.)

2. Output pure JSON, ingest CSV, or simulate tighter rollback windows:
   ```sh
   python3 -B labs/cisco-hardware-lifecycle-report/audit_lifecycle_report.py --format json
   python3 -B labs/cisco-hardware-lifecycle-report/audit_lifecycle_report.py --input labs/cisco-hardware-lifecycle-report/sample_fleet.csv
   python3 -B labs/cisco-hardware-lifecycle-report/audit_lifecycle_report.py --window-minutes 180 --rollback-buffer-minutes 60 --teams 6
   ```

3. Run unit tests:
   ```sh
   python3 -B -m unittest discover -s labs/cisco-hardware-lifecycle-report -v
   ```

### Expected Output Summary (`Simulated evidence` — `sample_input.json`)

- **Fleet**: `50` sites · `2,000` switches (`C9200`: `565`, `C9300`: `728`, `C9400`: `123`, `C9500`: `80`, `C9600`: `120`, `Legacy Catalyst`: `384`).
- **Compliance & Lifecycle**: `COMPLIANT`: `695`, `NON_COMPLIANT_UPGRADEABLE`: `921`, `LEGACY_HW_REFRESH_REQUIRED`: `384` (`272` `PAST_LDOS`, `112` `APPROACHING_LDOS`).
- **Pre-Upgrade Remediation Queues**: `bundle_mode_switches`: `148`, `single_psu_switches`: `116`, `missing_oob_switches`: `104`, `insufficient_flash_switches`: `125`.
- **Waves & Rollback-Window Capacity** (`240 min - 45 min rollback buffer = 195 min usable`, `36 switches/window` across `4` teams):
  - `Wave 1: Lab`: `2` sites / `12` upgradeable (`1` window)
  - `Wave 2: Canary`: `3` sites / `36` upgradeable (`1` window)
  - `Wave 3: Office & R&D`: `25` sites / `468` upgradeable (`13` windows)
  - `Wave 4: Critical Manufacturing`: `20` sites / `405` upgradeable (`12` windows)

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Fleet compliant across lifecycle, IOS-XE release, and capacity checks, or findings fall below `--fail-on`. |
| `1` | Unreadable file, malformed JSON/CSV, invalid ISO date (`hw_ldos_date < hw_eos_date`), or invalid CLI override. |
| `2` | Detected lifecycle, compliance, OOB/PSU remediation, or window capacity risk meets `--fail-on` (`critical` default, `warn`, or `info`). |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Push Manufacturing Plant Waves Without Lab/Canary Sign-Off and OOB Coverage:** Attempting unattended remote IOS-XE upgrades on sites lacking OOB console access or single-PSU redundancy leaves plants vulnerable to extended line stoppages if a boot failure occurs.

1. **Preconditions before scheduling Wave 3/4 maintenance windows:**
   - Drain `bundle_mode_switches`, `insufficient_flash_switches` (`install remove inactive`), and `missing_oob_switches` remediation queues prior to change dispatch.
   - Exclude `PAST_LDOS` / `Legacy Catalyst` chassis from IOS-XE 17.x upgrade playbooks and track them in the capital refresh queue.
2. **Deterministic Rollback Procedure:**
   - Enforce a hard stop-gate at `T - 45 min` (`rollback_buffer_min`) in every maintenance window; if post-upgrade validation fails or peers fail to re-converge, execute `install rollback to committed` and escalate hardware replacement if needed.
