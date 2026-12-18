# Catalyst 9500/9600 StackWise Virtual (SVL) Redundancy Validator Lab

**Campus Core High-Availability Lab · 35 minutes · Offline Python 3.11+ validation**

## Business Objective

Eliminate hidden split-brain traps and east-west bottlenecks in **Cisco Catalyst 9500/9600 StackWise Virtual (SVL)** core and distribution pairs. `validate_svl.py` enforces Cisco IOS-XE 17.x hardware and protocol invariants: `>= 2` SVL links across diverse slots/ASIC cores/conduits, strict rejection of unsupported `1G` / `SFP-10G-T-X` / breakout SVL ports, valid Dual-Active Detection (`Fast Hello` direct L2 links and/or `ePAgP`), rejection of unsupported `BFD DAD` on Catalyst 9000 and indirect switch DAD claims, `Recovery Reload` policy awareness, hardware/IOS-XE/license/SDM parity, and orphan-port east-west capacity ratios.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `re`, `sys`, `unittest`).
- **Offline Synthetic Data**: All SVL pairs (`core-svl-01`, `dist-svl-02`, `core-svl-03`) and telemetry in `sample_input.json` are synthetic offline lab snapshots.

## File Manifest

| File | Purpose |
| --- | --- |
| `validate_svl.py` | Catalyst 9500/9600 SVL redundancy, media, DAD, parity, and orphan-bandwidth validator with CLI/JSON/Markdown output. |
| `sample_input.json` | 3-pair SVL snapshot containing `core-svl-01` (healthy), `dist-svl-02` (warnings), and `core-svl-03` (critical defects). |
| `test_svl_redundancy.py` | `unittest` suite (7 tests) verifying clean compliance, unsupported media rejection, BFD/indirect DAD rejection, recovery reload warnings, orphan ratios, corrupt inputs, and exit codes. |
| `README.md` | Lab documentation, usage commands, expected output, exit codes, operational guardrails, and exercises. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the default CLI summary against `sample_input.json` (exits `2` on `CRITICAL` violations):
   ```sh
   python3 -B labs/cisco-svl-redundancy-validator/validate_svl.py
   ```
   (On Windows with Python 3.15 installed side-by-side, invoke `python3.15 -B labs/cisco-svl-redundancy-validator/validate_svl.py`.)

2. Generate machine-readable JSON or export a Markdown report:
   ```sh
   python3 -B labs/cisco-svl-redundancy-validator/validate_svl.py --format json
   python3 -B labs/cisco-svl-redundancy-validator/validate_svl.py --format md --out /tmp/svl_report.md
   ```

3. Run the unit test suite:
   ```sh
   PYTHONDONTWRITEBYTECODE=1 python3 -B labs/cisco-svl-redundancy-validator/test_svl_redundancy.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `core-svl-01` (`C9600`): `HEALTHY` (`2/2` 100G SVL across `slot1/asic0` + `slot2/asic1` and diverse fiber conduits, `2` direct Fast Hello links + `ePAgP` DAD, `40G` orphan traffic vs `200G` SVL = `0.2` ratio).
- `dist-svl-02` (`C9500`): `WARN` (`SVL_PRIORITY_SUBOPTIMAL` `1/1`, `SVL_LACK_OF_SLOT_ASIC_DIVERSITY`, `SVL_SHARED_CONDUIT_RISK`, `SINGLE_DAD_PATH_RISK`, `RECOVERY_RELOAD_DISABLED_UNACKNOWLEDGED`, and `SVL_BANDWIDTH_UNDERSIZED` orphan ratio `0.6`).
- `core-svl-03` (`C9500`): `CRITICAL` (`UNSUPPORTED_SFP_10G_T_X`, `UNSUPPORTED_BREAKOUT_SVL`, `SVL_SPEED_MISMATCH` 10G/25G, `UNSUPPORTED_BFD_DAD_CAT9K`, `INDIRECT_FAST_HELLO_UNSUPPORTED`, `SVL_VERSION_MISMATCH`, `SVL_LICENSE_INCOMPATIBLE`, `SVL_SDM_TEMPLATE_MISMATCH`, `SVL_MTU_MISMATCH`, `SVL_IPC_VLAN_4094_COLLISION`, and `ORPHAN_EAST_WEST_EXCEEDS_SVL` `60G > 35G`).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Healthy (`HEALTHY`): `>= 2` diverse supported SVL links, redundant valid DAD, full parity, and balanced orphan bandwidth. |
| `1` | Warning / Degraded (`WARN`): single DAD path, shared slot/ASIC/conduit, suboptimal `1/1` priority, or unacknowledged `recovery-reload-disable`. |
| `2` | Critical / Invalid (`CRITICAL`): unsupported `1G`/`SFP-10G-T-X`/breakout/BFD DAD/indirect link, missing DAD, version/license/SDM mismatch, recovery mode active, or malformed input. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Enable `no shutdown` Manually on Dual-Active Recovery Ports:** If a Catalyst 9500/9600 enters Dual-Active Recovery Mode (`%STACKMGR-1-DUAL_ACTIVE_RECOVERY`), un-shutting interfaces manually creates an immediate dual-Active split-brain routing outage.

1. **Preconditions before altering SVL or DAD links:**
   - Capture `show stackwise-virtual`, `show stackwise-virtual link`, `show stackwise-virtual dual-active-detection`, and `copy running-config flash:pre-svl-baseline.cfg`.
   - Remember that changing `stackwise-virtual` domain or link assignments requires `write memory` and reload.
2. **Deterministic Rollback Procedure:**
   - **Degraded New SVL Member:** Shut down only the newly added port (`shutdown`), verify surviving SVL members remain `Up`, and remove `stackwise-virtual link 1` from the faulty port.
   - **Recovery-Mode Chassis:** Restore physical SVL links FIRST; with default Recovery Reload enabled, the isolated chassis reloads automatically as `STANDBY HOT` (`redundancy reload peer` manually if `recovery-reload-disable` is set).

## Practical Assignment (Step-by-Step)

1. Run `validate_svl.py --format json` and inspect `pair_summaries` (`orphan_to_svl_ratio` and `svl_to_uplink_ratio`).
2. Copy `sample_input.json` to a temporary file, remediate all `CRITICAL` violations on `core-svl-03`, and verify the exit code drops from `2` to `1`.
3. Remediate `dist-svl-02` priorities (`15`/`14`), hardware/conduit diversity, second Fast Hello DAD path, and `recovery_reload_disabled: false` to achieve `HEALTHY` (exit `0`).

## Extension Exercises

1. **IOS-XE Config Parser:** Add a `parse_svl_running_config()` helper that extracts `stackwise-virtual`, `stackwise-virtual link 1`, `dual-active detection pagp trust`, and `dual-active recovery-reload-disable` directly from IOS-XE text configs.
2. **Multi-Chassis Uplink Asymmetric Failure Model:** Simulate losing all uplinks on Switch 1 (`svl_active_gbps` vs `single_chassis_uplink_gbps + orphan_port_gbps`) to verify zero SVL congestion during single-chassis uplink isolation.
