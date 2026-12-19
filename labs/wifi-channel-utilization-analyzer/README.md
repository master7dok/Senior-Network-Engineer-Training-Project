# Wi-Fi Channel Utilization & DFS Analyzer (`labs/wifi-channel-utilization-analyzer`)

Deterministic **Python 3.11+ stdlib-only** analyzer separating total channel utilization into own traffic, Co-Channel Interference (CCI), Adjacent-Channel Interference (ACI), non-Wi-Fi energy, and DFS radar impact across 2.4 GHz, 5 GHz, and 6 GHz radios.

> **Offline Simulation Only:** Processes synthetic radio telemetry (`sample_input.json`). Score weights and thresholds are configurable engineering heuristics, **not** universal wireless SLA guarantees.

## Business Problem
Raw "channel utilization %" hides root cause: 70% utilization driven by own client throughput requires capacity scaling, whereas 70% driven by CCI, overlapping 2.4 GHz channels (ACI), microwave ovens (non-Wi-Fi), or DFS weather-radar churn each require completely different remediation.

## Input Schema
- `radios[]`: `{ap_name, band ("2.4GHz"|"5GHz"|"6GHz"), channel, channel_width_mhz, is_dfs, total_util_pct, tx_util_pct, rx_own_pct, cci_pct, aci_pct, non_wifi_pct, noise_floor_dbm?, dfs_radar_events_24h?, dfs_channel_changes_24h?, client_count?}`
- `thresholds` (optional): override `watch_score`, `congested_score`, `critical_score`, DFS event caps, and component weights.

## Expected Output
- `assumptions`: active thresholds and heuristic disclaimer.
- `summary`: counts by severity (`OK`, `WATCH`, `CONGESTED`, `CRITICAL`), `high_dfs_disruption_count`, `data_warning_count`, `actionable_findings_count`.
- `band_summary` and `channel_hotspots`: sorted worst-first.
- `radios[]`: itemized interference score (`0..100`), `dominant_driver`, DFS impact level, and telemetry consistency warnings.

### Exit Codes
- `0`: No `CONGESTED`, `CRITICAL`, or `HIGH_CAC_DISRUPTION` findings.
- `1`: One or more actionable congestion or DFS findings detected.
- `2`: Malformed JSON or invalid telemetry values.

## Engineering Decisions
- **Higher Weight on ACI & Non-Wi-Fi:** Non-Wi-Fi energy and overlapping ACI bypass 802.11 CSMA/CA politely, degrading airtime efficiency worse than clean OBSS CCI.
- **Data Consistency Guards:** Flags when component utilization sums diverge from `total_util_pct` or when DFS counters appear on a non-DFS radio.
- **Strict Numeric Validation:** Rejects booleans-as-integers, `NaN`/`Infinity`, and out-of-range percentages.

## Known Limitations
- Does not incorporate airtime fairness, PHY data rates, or retry ratios.
- Instantaneous/single-window snapshot; transient radar bursts may require 7-day trend analysis.

## Portfolio Presentation Guidance
Walk through `sample_input.json` showing how three 2.4 GHz APs with similar total utilization (`68%–82%`) yield three distinct root causes (`CCI`, `ACI`, `NON_WIFI`), plus a 5 GHz UNII-2e radio escalated for `HIGH_CAC_DISRUPTION`.

## Usage
```bash
python3.15 -B analyze_channel_util.py --input sample_input.json
python3.15 -B -m unittest discover -s . -v
```
