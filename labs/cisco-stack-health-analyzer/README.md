# Catalyst 9200/9300 StackWise & StackPower Health Analyzer Lab

**Campus Access High-Availability Lab · 30 minutes · Offline Python 3.11+ validation**

## Business Objective

Automate pre-change and post-incident auditing of **Cisco Catalyst 9200/9300 StackWise** access closets using either structured JSON inventories or raw Cisco IOS-XE CLI output (`show switch`, `show switch stack-ports summary`, `show stack-power`). Detect unpredictable default-priority (`1`) elections, half-ring cable faults before a second failure splits the stack, full stack partitions (`SPLIT`), IOS-XE `V-Mismatch` / `L-Mismatch` / `Provisioned` drift, and Catalyst 9300 `StackPower` ring/headroom/PSU risks.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `re`, `sys`, `unittest`). Zero third-party packages and zero network connections.
- **Offline Synthetic Data**: All stack names (`idf-c9300-01`..`03`, `idf-c9200-04`), MAC addresses (`0200.*`), and power metrics are offline synthetic lab fixtures.

## File Manifest

| File | Purpose |
| --- | --- |
| `analyze_stack.py` | Catalyst 9200/9300 StackWise & StackPower health analyzer supporting JSON inventories and raw IOS-XE CLI text parsing, with CLI/JSON/Markdown output. |
| `sample_input.json` | 4-stack synthetic campus inventory containing 1 healthy stack, 2 degraded/warning stacks, and 1 critical mismatch/partitioned stack. |
| `sample_cli.txt` | Raw Cisco IOS-XE `show switch`, `show switch stack-ports summary`, and `show stack-power` capture fixture demonstrating half-ring detection. |
| `test_stack_health.py` | `unittest` suite (8 tests) verifying healthy rings, half-ring warnings, stack partitions, `V-Mismatch`/`L-Mismatch`, StackPower pools, raw CLI parsing, corrupt inputs, and exit codes. |
| `README.md` | Lab documentation, commands, expected findings, failure modes, rollback safety, and exercises. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the default CLI summary against `sample_input.json` (exits `2` on `CRITICAL` faults):
   ```sh
   python3 -B labs/cisco-stack-health-analyzer/analyze_stack.py
   ```
   (On Windows with Python 3.15 installed side-by-side, invoke `python3.15 -B labs/cisco-stack-health-analyzer/analyze_stack.py`.)

2. Analyze raw IOS-XE CLI captures or emit JSON/Markdown reports:
   ```sh
   python3 -B labs/cisco-stack-health-analyzer/analyze_stack.py labs/cisco-stack-health-analyzer/sample_cli.txt --format md
   python3 -B labs/cisco-stack-health-analyzer/analyze_stack.py --format json --out /tmp/stack_report.json
   ```

3. Run the unit test suite (zero `__pycache__`):
   ```sh
   PYTHONDONTWRITEBYTECODE=1 python3 -B labs/cisco-stack-health-analyzer/test_stack_health.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `idf-c9300-01` (`C9300`): `HEALTHY` (`3/3 Ready`, Active=`Sw1` prio `15`, Standby=`Sw2` prio `14`, `FULL_RING`, `PowerStack-IDF1` Ring `1430W` free).
- `idf-c9300-02` (`C9300`): `WARN` (`DEFAULT_PRIORITY_RISK` prio `1`, `STACK_HALF_RING_DEGRADED` on `Sw1/Port1` and `Sw3/Port2`, `STACK_PORT_FLAPPING`, `PowerStack-IDF2` `Chain` topology + low headroom + `2 PSUs / 3 switches`).
- `idf-c9300-03` (`C9300`): `CRITICAL` (`VERSION_MISMATCH` on Sw3 + `BOOT_MODE_MISMATCH`, `LICENSE_MISMATCH` on Sw4, `STACK_SPLIT_PARTITION` isolating Sw3 and Sw4).
- `idf-c9200-04` (`C9200`): `WARN` (`PROVISIONED_SWITCH_MISSING` on Sw3).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Healthy (`HEALTHY`): full StackWise ring, deterministic priorities (`15`/`14`), matching IOS-XE/licenses, and healthy StackPower. |
| `1` | Warning / Degraded (`WARN`): half-ring daisy-chain, default priority `1`, provisioned switch offline, or degraded StackPower headroom/topology. |
| `2` | Critical / Split / Error (`CRITICAL`): stack split partition, `V-Mismatch`/`L-Mismatch`, missing Standby SSO, exhausted StackPower, or unreadable/malformed input. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Power-Cycle or Recable a Half-Ring Stack Without Verifying Priorities & Active Role:** Pulling a second StackWise cable on a half-ring stack immediately partitions the control plane into two Active switches (split-brain), creating duplicate SVIs and MAC tables.

1. **Preconditions before stack remediation:**
   - Capture `show switch detail`, `show switch stack-ports summary`, and `show stack-power` before touching rear StackWise/StackPower cables.
   - Save running configuration (`copy running-config startup-config`) and verify `software auto-upgrade enable` before joining replacement members.
2. **Deterministic Rollback Procedure:**
   - **Priority Changes:** Setting `switch <id> priority 15` / `14` takes effect cleanly on next reload without traffic hit; revert with `switch <id> priority <old>` before rebooting if needed.
   - **Mismatched Replacement Member:** If a newly cabled replacement shows `V-Mismatch` or `L-Mismatch`, power down ONLY that replacement member (`Sw3`/`Sw4`), align IOS-XE Install mode / `license boot level` out-of-band, then reconnect.

## Practical Assignment (Step-by-Step)

1. Run `analyze_stack.py --format json` and inspect `stack_summaries` and `findings`.
2. Copy `sample_input.json` to a temporary file, fix `idf-c9300-03` (`Sw3`/`Sw4` Ready + `17.15.2` + `network-advantage` + `INSTALL` + closed ring cabling), and verify exit code drops from `2` to `1`.
3. Fix `idf-c9300-02` priorities (`15`/`14`), closed ring cabling, `StackPower` Ring + 3 PSUs, and clear `idf-c9200-04` stale `Provisioned` Sw3 to confirm exit code `0` (`HEALTHY`).

## Extension Exercises

1. **StackWise Cable Length & Bandwidth Enforcement:** Extend `analyze_stack.py` to verify `C9300X` StackWise-1T port speed parity and warn on `3m` cable tension risks.
2. **CSV Fleet Export:** Add a `--csv-out` flag outputting per-stack summary rows for campus IDF upgrade readiness tracking.
