# Nexus Interface Error, DOM & FEC Fault Classifier Lab

**Data Center L1/Queue Telemetry Lab · Offline Python 3.11+ standard-library validation**

## Objective

Distinguish physical-layer optical/cabling degradation from egress microburst congestion and clean baseline interfaces using synthetic Cisco NX-OS interface counter, DOM, and RS-FEC/FC-FEC snapshots:
- **`L1_OPTICAL_CABLING_FAULT`**: Non-zero `crc_fcs`, `uncorrected_fec`, unexplained `input_errors`, or out-of-range optical `rx_power_dbm`.
- **`MICROBURST_CONGESTION`**: Clean L1/DOM/FEC paired with `output_discards` (VoQ/buffer tail drops) or `pause_frames` (802.3x / PFC backpressure).
- **`COMPOUND_L1_AND_CONGESTION`**: Both L1 corruption and egress buffer/flow-control congestion present simultaneously.
- **`CLEAN_BASELINE`**: Zero error/discard/FEC counters and healthy DOM Rx power.

Zero external packages, zero SSH/SNMP/API calls, and zero credentials are used.

## Input Schema (`sample_input.json`)

Top-level JSON object:
- `snapshot_id` *(string, optional)*: Snapshot identifier.
- `thresholds` *(object, optional)*: Overrides for `rx_low_crit_dbm` (`-14.0`), `rx_low_warn_dbm` (`-11.5`), `rx_high_crit_dbm` (`1.0`), `output_discards_crit` (`100`), `pause_frames_crit` (`5000`).
- `interfaces` *(non-empty list of objects, required)*:
  - `device`, `interface` *(non-empty strings, unique pair, required)*
  - `media_type` *(optional `"optical"` | `"copper"`, default `"optical"`)*
  - `admin_state`, `oper_state` *(optional `"up"` | `"down"`, default `"up"`)*
  - `crc_fcs`, `input_errors`, `output_discards`, `pause_frames`, `uncorrected_fec` *(integers >= 0, required)*
  - `rx_power_dbm` *(finite number or `null` for copper/down ports, required key)*
  - `stomped_crc`, `corrected_fec` *(integers >= 0, optional)*

## Usage Instructions

### Windows PowerShell
```powershell
$env:PYTHONDONTWRITEBYTECODE='1'; python -B labs/nexus-interface-errors/analyze_interface_errors.py
$env:PYTHONDONTWRITEBYTECODE='1'; python -B labs/nexus-interface-errors/analyze_interface_errors.py --format json
$env:PYTHONDONTWRITEBYTECODE='1'; python -B -m unittest discover -s labs/nexus-interface-errors -v
```

### Linux / macOS
```sh
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/nexus-interface-errors/analyze_interface_errors.py
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/nexus-interface-errors/analyze_interface_errors.py --format json
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/nexus-interface-errors -v
```

## Expected / Documented Output (`Simulated evidence`)

Running against bundled `sample_input.json` exits `2` (`CRITICAL`) with:
- `n9k-leaf-01:Ethernet1/49`: `CLEAN_BASELINE` (`OK`; corrected FEC `14` with `0` uncorrected FEC and `-3.10 dBm` Rx is healthy).
- `n9k-leaf-01:Ethernet1/50`: `L1_OPTICAL_CABLING_FAULT` (`CRITICAL`; `crc_fcs=184`, `uncorrected_fec=42`, `rx_power_dbm=-16.80 dBm`).
- `n9k-leaf-02:Ethernet1/12`: `MICROBURST_CONGESTION` (`CRITICAL`; `output_discards=1450`, `pause_frames=380`, clean L1 & `-2.40 dBm` Rx).
- `n9k-leaf-02:Ethernet1/18` (`copper`): `MICROBURST_CONGESTION` (`WARN`; `output_discards=64 < 100`).
- `n9k-spine-01:Ethernet1/3`: `COMPOUND_L1_AND_CONGESTION` (`CRITICAL`; `crc_fcs=27`, `rx_power_dbm=-12.60 dBm` low margin + `output_discards=520`, `pause_frames=110`).

| Exit Code | Meaning |
| --- | --- |
| `0` | All interfaces `CLEAN_BASELINE` without alerts (or below `--fail-on` threshold). |
| `1` | Input validation error (missing keys, negative counters, non-finite `rx_power_dbm`, duplicate interface). |
| `2` | Findings meet or exceed `--fail-on` (`critical` default, `warn`, or `none`). |

## Practical Engineering Interpretation

- **Corrected vs Uncorrected FEC**: Pre-FEC bit errors corrected by RS-FEC (`corrected_fec > 0`, `uncorrected_fec == 0`) do not drop frames, whereas any `uncorrected_fec > 0` guarantees corrupted packets reaching the MAC/PCS layer.
- **L1 vs Microburst Triage**: Never adjust QoS buffer/PFC thresholds to "fix" `output_discards` until L1 CRC/FEC faults are ruled out; conversely, cleaning fiber will never eliminate `output_discards` on a clean-L1 `100G->25G` fan-in port.
- **Preconditions & Deterministic Rollback**: Capture `show interface <if> counters errors`, `show interface <if> transceiver details`, and `show queuing interface <if>` before clearing counters or swapping optics. Record port/cable labeling and QoS policy baselines (`checkpoint pre-l1-qos-change`) so any optical/QoS change can be rolled back immediately.
