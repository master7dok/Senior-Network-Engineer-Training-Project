# Wi-Fi RSSI/SNR & Asymmetric Link Margin Auditor (`labs/wifi-rssi-snr-auditor`)

Deterministic **Python 3.11+ stdlib-only** auditor evaluating survey and telemetry measurement points for primary coverage, secondary roaming redundancy, SNR margin, and downlink-vs-uplink link asymmetry.

> **Offline Simulation Only:** Processes synthetic survey points (`sample_input.json`). Default RSSI/SNR/asymmetry targets are configurable engineering examples, **not** universal guaranteed thresholds.

## Business Problem
Downlink-only heatmaps frequently pass acceptance even when client devices suffer one-way connectivity ("high AP TX power, low client TX power") or elevated noise floors slash SNR below reliable MCS rates. Missing secondary coverage breaks roaming before a client moves between cells.

## Input Schema
- `measurements[]`: `{point_id, zone?, band?, ap_readings: [{ap_name, dl_rssi_dbm, ul_rssi_dbm?, noise_floor_dbm?, ap_tx_dbm?, client_tx_dbm?}]}`
- `profile` (optional): override `primary_min_rssi_dbm`, `secondary_min_rssi_dbm`, `min_snr_db`, `max_link_asymmetry_db`, `min_uplink_rssi_db`, `default_noise_floor_dbm`.

## Expected Output
- `assumptions`: active target profile and disclaimer.
- `summary`: pass/fail point counts, total flags, and `flags_breakdown`.
- `zone_summary`: per-zone compliance percentages (`all_pass_pct`, `primary_pass_pct`, `secondary_pass_pct`, `snr_pass_pct`, `symmetry_pass_pct`).
- `points[]`: selected primary/secondary AP, DL/UL SNR, asymmetry delta, TX power delta, and flags (`PRIMARY_COVERAGE_GAP`, `SECONDARY_COVERAGE_MISSING`, `SECONDARY_COVERAGE_GAP`, `LOW_SNR`, `ASYMMETRIC_LINK_MARGIN`, `UPLINK_STARVED`).

### Exit Codes
- `0`: Every measurement point passes all active criteria.
- `1`: One or more coverage, SNR, or link-symmetry flags found.
- `2`: Malformed JSON or invalid dBm values.

## Engineering Decisions
- **Automatic Primary/Secondary Ranking:** Sorts `ap_readings` descending by `dl_rssi_dbm` regardless of input order.
- **Explicit Optionality:** Handles missing `ul_rssi_dbm` gracefully instead of fabricating uplink metrics, while evaluating full link asymmetry whenever UL measurements exist.
- **Zone Rollups:** Aggregates SLA pass percentages per floor/zone for acceptance sign-off packets.

## Known Limitations
- Does not model client antenna orientation loss or wall attenuation materials.
- Uses a single noise floor per AP reading rather than full spectrum-sweep PSD profiles.

## Portfolio Presentation Guidance
Contrast `OFFICE-P02` (passing DL RSSI `-64 dBm` but failing `ASYMMETRIC_LINK_MARGIN` / `UPLINK_STARVED` due to `23 dBm` AP TX vs `11 dBm` client TX) with `WH-AISLE-01` (adequate `-66 dBm` RSSI but `LOW_SNR` due to `-86 dBm` noise floor).

## Usage
```bash
python3.15 -B audit_rssi_snr.py --input sample_input.json
python3.15 -B -m unittest discover -s . -v
```
