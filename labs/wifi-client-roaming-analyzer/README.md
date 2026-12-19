# Wi-Fi Client Roaming Analyzer (`labs/wifi-client-roaming-analyzer`)

Deterministic **Python 3.11+ stdlib-only** analyzer evaluating wireless client roam duration deltas, sticky client behavior, ping-pong oscillations, failed roams, and VoIP/AGV SLA compliance.

> **Offline Simulation Only:** Uses synthetic roaming events (`sample_input.json`). Default SLA and sticky/ping-pong thresholds are configurable lab assumptions, **not** universal vendor mandates.

## Business Problem
Real-time endpoints (VoIP handsets, warehouse AGVs, scanners) drop calls or halt when roams exceed jitter budgets, clients cling to distant APs ("sticky"), or AP pairs oscillate ("ping-pong"). Manual syslog review cannot reliably correlate out-of-order roam timestamps across thousands of events.

## Input Schema
- `events[]`: `{client_mac, device_class ("voip"|"agv"|"standard"), timestamp_ms, from_ap, to_ap, from_rssi_dbm, to_rssi_dbm, roam_duration_ms, auth_method?, ft_80211r?, status ("SUCCESS"|"FAILED"|"DEAUTH")}`
- `config` (optional): override `sla_max_roam_ms`, `sticky_from_rssi_max_dbm`, `sticky_rssi_delta_min_db`, `ping_pong_window_ms`.

## Expected Output
- `assumptions`: active config and statistical method note (`p95_nearest_rank`).
- `summary`: fleet counts (`client_count`, `event_count`, `sla_breach_count`, `sticky_event_count`, `ping_pong_count`, `failed_roam_count`, `total_findings_count`).
- `clients[]`: per-client stats (`min`, `avg`, `median`, `p95_nearest_rank`, `max`) and counters.
- `findings[]`: itemized `SLA_BREACH`, `STICKY_CLIENT`, `PING_PONG`, and `ROAM_FAILURE` entries.

### Exit Codes
- `0`: Zero findings across all clients.
- `1`: One or more SLA, sticky, ping-pong, or failure findings.
- `2`: Malformed JSON or invalid event values.

## Engineering Decisions
- **Deterministic Sorting:** Out-of-order events are sorted per client by `timestamp_ms` before ping-pong detection.
- **Explicit FT (802.11r) Context:** Annotates VoIP/AGV SLA breaches when `ft_80211r` is disabled so operators immediately check Fast Transition/OKC configuration.
- **Configurable Class SLAs:** Differentiates latency-sensitive classes (default lab targets: AGV `100 ms`, VoIP `150 ms`, standard `500 ms`).

## Known Limitations
- Single-band view; does not track band-steering transitions between 2.4/5/6 GHz separately.
- Does not correlate roam failures against RADIUS/ISE server latency logs.

## Portfolio Presentation Guidance
Demonstrate how `sample_input.json` surfaces three distinct enterprise roaming failure modes in one pass: non-FT VoIP SLA breach, AGV ping-pong with failed roam, and a sticky standard client (`-84 dBm -> -62 dBm`, +22 dB jump).

## Usage
```bash
python3.15 -B analyze_roaming.py --input sample_input.json
python3.15 -B -m unittest discover -s . -v
```
