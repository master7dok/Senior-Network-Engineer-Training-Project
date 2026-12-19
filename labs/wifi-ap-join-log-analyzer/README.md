# Synthetic C9800 AP Join Log Analyzer (`labs/wifi-ap-join-log-analyzer`)

Deterministic **Python 3.11+ stdlib-only** triage parser classifying synthetic Cisco Catalyst 9800 / CAPWAP join failure logs into root-cause categories with precedence ordering and read-only verification command suggestions.

> **Offline Simulation Only:** All log lines in `sample_input.json` are synthetic/simulated signatures using RFC 5737 IPs and locally administered lab MACs. Zero live hardware captures.

## Business Problem
During campus AP rollouts or WLC upgrades, hundreds of APs can fail to join simultaneously, flooding syslog with cascaded downstream symptoms (such as `DTLS handshake failed`) caused by upstream issues (expired MIC certs from NTP skew, malformed Option 43, UDP 5246/5247 drops, or country mismatch).

## Input Schema
JSON object containing `logs[]` and/or `raw_lines[]`:
- `logs[]`: `{timestamp, message, ap_name?, ap_mac?}`
- `raw_lines[]`: synthetic text syslog lines (e.g., `"2026-12-19T02:00:00Z AP=AP-01 MAC=02:53:00:01:02:03: Option 43 missing"`)

## Expected Output
- `disclaimer`, `summary` (`total_events`, `ap_count`, `failing_ap_count`, `unclassified_event_count`, `actionable_count`, `category_counts`)
- `ap_summaries[]`: timeline (`first_seen`, `last_seen`), `primary_root_cause`, `severity`, `recovered`, `observed_categories[]`, `recommended_checks[]`
- `events[]`: fully retained classified events (unknown lines are kept explicitly as `UNKNOWN_UNCLASSIFIED`, never silently dropped)

### Exit Codes
- `0`: Zero failing APs and zero unclassified events.
- `1`: One or more failing APs or unrecognized log entries requiring operator review.
- `2`: Malformed JSON or invalid log schema.

## Engineering Decisions
- **Root-Cause Precedence Ranking:** Prioritizes upstream blockers (`CERTIFICATE_TRUST` -> `DHCP_OPTION43` -> `DNS_DISCOVERY` -> `REGULATORY_COUNTRY` -> `LICENSE_OR_CAPACITY` -> `IMAGE_DOWNLOAD`) ahead of downstream symptoms (`DTLS_HANDSHAKE` -> `CAPWAP_REACHABILITY`).
- **Explicit Recovery Tracking:** Marks an AP as `recovered: true` when its chronologically latest event transitions to `RUN` / `AP joined`.
- **No Silent Drops:** Unrecognized signatures remain visible under `UNKNOWN_UNCLASSIFIED` and trigger exit code `1`.

## Known Limitations
- Regex pattern matching targets representative synthetic C9800/AP messages; vendor IOS XE release wording varies across versions.
- Does not parse binary PCAP or live `ra-trace` bundles.

## Portfolio Presentation Guidance
Highlight `AP-BER-F1-10` in `sample_input.json` to demonstrate root-cause precedence: even though a `DTLS handshake failed` event appears after the expired MIC cert/NTP drift message, the analyzer correctly surfaces `CERTIFICATE_TRUST` as the primary cause with read-only C9800 verification commands.

## Usage
```bash
python3.15 -B analyze_ap_join_logs.py --input sample_input.json
python3.15 -B -m unittest discover -s . -v
```
