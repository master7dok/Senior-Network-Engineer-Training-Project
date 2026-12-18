# Multi-Vendor Interface Health & Optical DOM Analyzer Lab

**NetOps L1/L2 Diagnostics Lab · 35 minutes · Offline Python 3.11+ validation**

## Business Objective

Detect silent physical-layer degradation, optical transceiver aging, multi-lane QSFP28 attenuation skew, incrementing CRC bursts, duplex mismatches, speed downshifts, and broken LACP LAG bundles across heterogeneous campus and data-center switches (**Cisco IOS-XE**, **Juniper Junos**, **Arista EOS**, **Extreme Switch Engine / EXOS**, and **HPE Aruba AOS-CX**). Separating static historical counters (`INFO`) from active degradation (`WARN` / `CRITICAL`) prevents alert fatigue while catching packet-loss faults before BGP/IGP adjacencies flap.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `re`, `sys`, `unittest`). Zero third-party packages and zero live SSH/API calls.
- **Offline Synthetic Data**: All hostnames (`waw-core-sw-01`, `fra-edge-rtr-01`, `waw-leaf-01`, `ber-acc-sw-01`, `ams-dist-sw-01`, `waw-leaf-02`), interface counters, and DOM telemetry in `interface_snapshots.json` are synthetic lab fixtures.

## File Manifest

| File | Purpose |
| --- | --- |
| `analyze_interfaces.py` | Multi-vendor CLI interface health analyzer with structured `stderr` logging, raw CLI snippet parser, `INFO`/`WARN`/`CRITICAL` classification, and JSON/Markdown rendering. |
| `interface_snapshots.json` | Synthetic 6-device snapshot covering all 5 vendors (2 clean nodes + 4 nodes with optical, CRC, LACP, speed-downshift, and duplex faults). |
| `test_interface_health.py` | `unittest` suite covering clean snapshots, multi-fault classification, raw CLI regex parsing, malformed inputs, and CLI subprocess exit codes. |
| `README.md` | Lab manual, commands, expected findings, failure modes, rollback safety, and extension exercises. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the Markdown interface health report against the bundled synthetic fixture (returns exit code `2` due to `CRITICAL` findings):
   ```sh
   python3 labs/interface-health-analyzer/analyze_interfaces.py
   ```
   (On Windows with multiple Python installs, invoke `python3.15 -B labs/interface-health-analyzer/analyze_interfaces.py`.)

2. Emit pure machine-readable JSON on `stdout` (structured logs stay isolated on `stderr`) or write to a file with `--out`:
   ```sh
   python3 labs/interface-health-analyzer/analyze_interfaces.py --format json --out /tmp/iface_report.json
   ```

3. Run in non-blocking audit mode or tighten failure gate to `WARN`:
   ```sh
   python3 labs/interface-health-analyzer/analyze_interfaces.py --fail-on none
   python3 labs/interface-health-analyzer/analyze_interfaces.py --fail-on warn
   ```

4. Execute the unit test suite:
   ```sh
   python3 labs/interface-health-analyzer/test_interface_health.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `waw-core-sw-01` (`cisco_iosxe`): Healthy (`0` findings; clean 25G optical DOM and 2/2 LACP `Port-channel10`).
- `waw-leaf-02` (`arista_eos`): Healthy (`0` findings; parsed directly from authentic `raw_cli` text).
- `fra-edge-rtr-01` (`juniper_junos`): `CRITICAL` DOM Rx low (`-16.4 dBm` on `et-0/0/48` lane 2) + `13.3 dB` lane imbalance + `WARN` incrementing CRCs (`+3`) + `INFO` static historical CRCs (`xe-0/0/10`).
- `waw-leaf-01` (`arista_eos`): `CRITICAL` CRC burst (`+47`) and input errors (`+52`) + `WARN` carrier flaps (`+3`) on `Ethernet49/1`, plus `WARN` egress discards (`+320`) on `Ethernet50/1`.
- `ber-acc-sw-01` (`extreme_exos`): `CRITICAL` LACP partner-sync failure (`1:50` suspended, `1/2` active) + `WARN` LACP slow-timer mismatch + `CRITICAL` half-duplex (`100 Mbps`) and incrementing errors on `1:12`.
- `ams-dist-sw-01` (`aruba_aoscx`): `WARN` 25G->10G speed downshift and DOM Rx margin (`-11.2 dBm`) on `1/1/49` + `INFO` planned admin-down spare port `1/1/51`.

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Healthy snapshot or findings strictly below `--fail-on` severity threshold (or `--fail-on none`). |
| `1` | Missing file, unreadable path, malformed JSON, unsupported vendor, duplicate device/interface names, or invalid schema. |
| `2` | One or more findings meet or exceed `--fail-on` threshold (`critical` default, `warn`, or `info`). |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Bounce Uplinks or Force Speed/Duplex Blindly:** Hardcoding speed/duplex on one side of a 1G/10G copper or optical link without peer coordination often forces `half-duplex` or `link-down`, and resetting an active LACP/IGP member without traffic drain causes blackholing.

1. **Preconditions before physical/CLI remediation:**
   - Verify redundant ECMP/LACP capacity (`show lacp neighbor` / `show interfaces trunk` / `show port-channel summary`) before shutting a degraded member.
   - Check DOM temperature and laser bias current (`show interfaces diagnostics optics` / `show interfaces transceiver detail`) to distinguish dirty fiber from a failing optic.
   - Save pre-change interface configuration (`show running-config interface <name>`).
2. **Deterministic Rollback Procedure:**
   - **Cisco IOS-XE / Arista EOS:** Revert interface speed/duplex/shutdown inside a rollback session (`configure terminal revert timer 5` or `configure session` + `abort`).
   - **Juniper Junos:** Apply changes with `commit confirmed 5` so an unexpected link drop automatically rolls back in 5 minutes.
   - **Extreme EXOS / Aruba AOS-CX:** Restore `checkpoint` (`checkpoint rollback <name>`) or re-enable `auto-negotiation` / `no disable` immediately via out-of-band console.

## Practical Assignment (Step-by-Step)

1. Run `analyze_interfaces.py --format json` and verify `counts_by_vendor` and `counts_by_category`.
2. Copy `interface_snapshots.json` to a temporary file and resolve the `CRITICAL` faults on `fra-edge-rtr-01`, `waw-leaf-01`, and `ber-acc-sw-01`.
3. Re-run with `--snapshots <your_copy.json>` and confirm status transitions from `CRITICAL` to `WARN` (exit code `0` under `--fail-on critical`, exit code `2` under `--fail-on warn`).
4. Fix the `ams-dist-sw-01` speed downshift and DOM Rx power to verify `INFO_ONLY` (and `HEALTHY` if `1/1/51` is brought up or omitted).

## Extension Exercises

1. **FEC / PCS Error Telemetry:** Add `fec_uncorrectable_delta` parsing for 25G/100G NRZ/PAM4 optics and classify any non-zero uncorrectable FEC codeword delta as `CRITICAL`.
2. **CSV Bulk Export:** Add an optional `--csv-out` flag exporting flat per-finding rows using stdlib `csv.DictWriter` for NOC ticketing import.
