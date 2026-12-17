# Pre/Post Maintenance Change Gate Validation Lab

**NetDevOps & Change Safety Lab · 25 minutes · Offline Python 3.11+ validation**

## Business Objective

Eliminate manual "eyeballing" of CLI outputs during high-risk maintenance windows by enforcing deterministic **Maintenance Change Gates**. `validator.py` compares structured pre-change and post-change operational state (`BGP` Established peers, `OSPF` Full adjacencies, `LACP` bundled member counts, optical `Rx dBm` power budget, and `STP` Root Bridge ID invariance) across Cisco IOS-XE, Aruba AOS-CX, PAN-OS, and FortiOS devices, emitting an explicit **`GO`** or **`ROLLBACK_ABORT`** decision with machine-readable JSON diff and operator Markdown tables.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `dataclasses`, `json`, `logging`, `pathlib`, `sys`, `unittest`).
- **Offline Lab Data**: All snapshots (`pre_state.json`, `post_state.json`) use synthetic RFC 5737 IPs (`192.0.2.0/24`, `198.51.100.0/24`) and synthetic metrics (`Simulated evidence`).

## File Manifest

| File | Purpose |
| --- | --- |
| `validator.py` | Maintenance gate evaluator checking BGP, OSPF, LACP, optical dBm budgets, and STP Root Bridge invariance. |
| `pre_state.json` | Synthetic baseline before change `CHG-2026-1217-CORE-OPTIC` across 4 multi-vendor nodes. |
| `post_state.json` | Synthetic post-change telemetry showing optical warning (`-13.4 dBm`), optical abort (`-19.2 dBm`), LACP loss, OSPF drop, BGP drop, and STP root shift. |
| `test_validation.py` | `unittest` suite covering clean `GO`, boundary optical `-12.0`/`-18.0 dBm` gates, protocol drops, malformed JSON, and CLI exit codes. |
| `README.md` | Lab documentation, usage commands, failure handling, deterministic rollback, and exercises. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the Markdown Maintenance Gate report against bundled fixtures (returns exit code `2` -> `ROLLBACK_ABORT`):
   ```sh
   python3 labs/pre-post-validation/validator.py
   ```
   (On Windows with Python 3.15 installed side-by-side, use `python3.15 labs/pre-post-validation/validator.py`.)

2. Emit pure JSON diff on stdout and write both JSON and Markdown artifacts:
   ```sh
   python3 labs/pre-post-validation/validator.py --format json --json-out /tmp/gate_diff.json --md-out /tmp/gate_report.md
   ```

3. Escalate optical warnings (`-12.0 dBm` to `-18.0 dBm`) to abort with `--strict-warnings`:
   ```sh
   python3 labs/pre-post-validation/validator.py --strict-warnings
   ```

4. Run the unit test suite:
   ```sh
   python3 labs/pre-post-validation/test_validation.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- **Gate Decision**: `ROLLBACK_ABORT` (`Devices Checked: 4`, `PASS=15`, `WARN=1`, `ABORT=5`).
- `dc1-core-sw-01` (`cisco_iosxe`): `WARN` on `TenGigabitEthernet1/0/12` (`Rx=-13.4 dBm`, breaches `-12.0 dBm` warning).
- `dc1-dist-sw-02` (`aruba_aoscx`): `ABORT` on `OSPF_FULL_NEIGHBORS` (`6 -> 5`), `LACP_BUNDLED_MEMBERS` (`lag10` `4 -> 3`), and `STP_ROOT_BRIDGE` (`MSTP-0` root bridge changed).
- `dc1-edge-fw-01` (`pan_os`): `ABORT` on `BGP_ESTABLISHED_PEERS` (`8 -> 6`) and `OPTICAL_RX_POWER` (`ethernet1/1` `-19.2 dBm <= -18.0 dBm`).
- `dc1-wan-fw-02` (`fortios`): All checks `PASS`.

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `GO` decision (no `ABORT` triggers; and zero warnings if `--strict-warnings` is set). |
| `1` | Input file unreadable, malformed JSON, missing required keys, invalid non-integer counts, or invalid dBm threshold ordering (`abort >= warn`). |
| `2` | `ROLLBACK_ABORT` triggered (or `GO` with optical warnings when `--strict-warnings` is enabled). |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Honor Abort Triggers Immediately:** Attempting to "debug forward" past a `-18.0 dBm` optical drop, LACP member loss, or STP Root Bridge shift risks cascading ECMP blackholing and spanning-tree TCN storms.

1. **Preconditions before the change window:**
   - Capture `pre_state.json` only while the network is steady-state (`0` active alarms).
   - Ensure pre-change rollback snapshots exist on every touched platform.
2. **Deterministic Rollback Procedure on `ROLLBACK_ABORT`:**
   - **Physical Layer / Optics:** Re-seat or revert patch fiber/transceiver to the pre-change module and confirm `Rx > -12.0 dBm` before re-enabling LACP port members.
   - **Cisco IOS-XE:** `configure replace flash:pre-chg-backup.cfg force`.
   - **Aruba AOS-CX:** `checkpoint rollback pre-chg`.
   - **PAN-OS / FortiOS:** `load config version <pre-chg>` + `commit` (PAN-OS) / `execute restore config` (FortiOS), then re-run `validator.py` to confirm `GO`.

## Practical Assignment (Step-by-Step)

1. Run `python3 labs/pre-post-validation/validator.py --format json` and inspect each item in `abort_reasons`.
2. Copy `post_state.json` to a temporary file and restore `dc1-dist-sw-02` (`ospf=6`, `lag10 bundled_members=4`, original `root_bridge_id`) and `dc1-edge-fw-01` (`bgp=8`, `ethernet1/1 rx_dbm=-8.1`), leaving `dc1-core-sw-01` at `-13.4 dBm`.
3. Re-run `validator.py --post <your_copy.json>` and observe `decision=GO` with `warning_count=1` and exit code `0`.
4. Re-run with `--strict-warnings` to confirm exit code switches to `2`.

## Extension Exercises

1. **Asymmetric LACP Threshold Policy:** Add support for per-bundle `min_required_members` so a 4-member LAG losing 1 member triggers `WARN` if `min_required_members=3`, or `ABORT` if `bundled_members < min_required_members`.
2. **Optical Delta-Drop Detection:** Flag a `WARN` whenever `delta_db <= -3.0 dB` between pre-change and post-change even if absolute `post_rx` remains above `-12.0 dBm` (early detection of dirty fiber endfaces or bent patch cords).
