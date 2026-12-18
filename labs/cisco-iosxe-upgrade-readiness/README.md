# Cisco IOS-XE Catalyst 9K Upgrade Pre-Flight Readiness Validator Lab

**Campus & Core Upgrade Engineering Lab · 35 minutes · Offline Python 3.11+ validation**

## Business Objective

Eliminate failed IOS-XE upgrades, ROMMON halts (`MANUAL_BOOT=yes` / Bundle mode `.bin` boot), flash-exhaustion aborts (`< 1.6 GB` free), unsupported `ISSU` attempts on Catalyst 9200/9300, `802.1D` STP `xFSU` blockers, LACP `fast` port-channel flaps during switchover windows, and blind upgrades onto degraded OSPF/BGP or StackWise/SVL hardware.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `sys`, `unittest`). Zero pip packages and zero network calls.
- **Covered Platforms**: `C9200`, `C9300`, `C9400`, `C9500`, and `C9600`.
- **Key Guardrails Enforced**:
  - `Install` mode required (`Bundle` mode blocks).
  - `boot system flash:packages.conf` (`C9200`/`C9300`) or `bootflash:packages.conf` (`C9400`/`C9500`/`C9600`), `manual_boot == false`.
  - Free flash headroom `>= 1.6 GB` on **every** stack member / supervisor.
  - `xFSU` (`show xfsu eligibility`): `C9300` Install mode, `RSTP`/`MSTP` passes vs `802.1D` blocker, FPGA upgrade triggers cold-reload notice.
  - `ISSU`: Dual-SUP / SVL (`C9400`/`C9500`/`C9600` ONLY — blocks whenever requested on `C9200`/`C9300`).
  - LACP `fast` timer warning, StackWise half-ring / SVL link & DAD health, PSU redundancy, and OSPF/BGP pre-snapshot parity.

## File Manifest

| File | Purpose |
| --- | --- |
| `check_upgrade_readiness.py` | Pre-flight readiness validator producing `PASS`/`WARN`/`BLOCK` verdicts, exact IOS-XE CLI checklists, and JSON/Markdown reports. |
| `sample_input.json` | 6 synthetic Catalyst 9000 upgrades covering clean `xFSU`/`ISSU`, `802.1D` + FPGA xFSU issues, `Bundle` + low flash + illegal `ISSU` on `C9300`, OSPF/BGP deficit, and `LACP fast` warning. |
| `test_upgrade_readiness.py` | `unittest` suite verifying Install/Bundle checks, `1.6 GB` flash gate, xFSU vs ISSU rules, SVL/routing parity, bad inputs, and CLI exit codes. |
| `README.md` | Lab documentation, usage commands, expected results, failure modes, and rollback safety. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run Markdown pre-flight report against bundled `sample_input.json` (exits `2` on `BLOCK`):
   ```sh
   python3 -B labs/cisco-iosxe-upgrade-readiness/check_upgrade_readiness.py
   ```
   (On Windows with multiple Python installs, invoke `python3.15 -B labs/cisco-iosxe-upgrade-readiness/check_upgrade_readiness.py`.)

2. Output pure JSON or export Markdown checklist to a file:
   ```sh
   python3 -B labs/cisco-iosxe-upgrade-readiness/check_upgrade_readiness.py --format json
   python3 -B labs/cisco-iosxe-upgrade-readiness/check_upgrade_readiness.py --format md --fail-on none --out /tmp/iosxe_readiness.md
   ```

3. Run unit tests:
   ```sh
   python3 -B -m unittest discover -s labs/cisco-iosxe-upgrade-readiness -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `idf-9300-clean-xfsu` & `core-9500-svl-clean-issu`: `PASS`.
- `idf-9300-xfsu-8021d-fpga`: `BLOCK` (`XFSU_STP_802_1D_BLOCKER`, `XFSU_INELIGIBLE`, `XFSU_FPGA_COLD_RELOAD_FORCED`, `LACP_FAST_TIMER_RELOAD_RISK`).
- `acc-9300-bad-issu-bundle-flash`: `BLOCK` (`BUNDLE_MODE_BLOCKER`, `INVALID_BOOT_VARIABLE`, `MANUAL_BOOT_ENABLED`, `INSUFFICIENT_FLASH_HEADROOM`, `ISSU_UNSUPPORTED_PLATFORM`, `STACKWISE_HALF_RING_BROKEN`, `PSU_FAULT_DETECTED`).
- `dist-9407r-routing-block`: `BLOCK` (`ROUTING_PRE_CHECK_PARITY_FAILURE` on OSPF & BGP).
- `lab-9200-warn-lacp`: `WARN` (`LACP_FAST_TIMER_RELOAD_RISK`, `PSU_NO_REDUNDANCY_DURING_UPGRADE`, `PRE_SNAPSHOT_MISSING`).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | All switches pass pre-flight checks, or findings fall below `--fail-on` (`block` default). |
| `1` | Unreadable file, malformed JSON, unsupported Catalyst family, or negative flash/neighbor counts. |
| `2` | Detected pre-flight blocker or warning meets `--fail-on` (`block` default, `warn`, or `info`). |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Execute `install activate commit` Without Boot Verification and Inactive Cleanup:** Running an upgrade in `Bundle` mode, with `< 1.6 GB` free flash, or with `MANUAL_BOOT=yes` risks dropping switches into ROMMON mid-maintenance.

1. **Preconditions before staging IOS-XE packages:**
   - Capture pre-change snapshots (`show ip route summary`, `show ip ospf neighbor`, `show bgp all summary`, `show mac address-table count`).
   - Run `install remove inactive` and confirm `dir flash:` / `dir bootflash:` shows `>= 1.6 GB` free on **all** stack members / standby SUPs.
   - Verify `show boot` shows `packages.conf` and `MANUAL_BOOT=no` (or `no boot manual`).
2. **Deterministic Rollback Procedure:**
   - Before `install commit`, abort uncommitted software activation via `install abort` (or `install abort issu` / `install abort xfsu`).
   - After commit (or if post-check parity fails), revert via `install rollback to committed` (or `install activate file <previous_pkg>`).
