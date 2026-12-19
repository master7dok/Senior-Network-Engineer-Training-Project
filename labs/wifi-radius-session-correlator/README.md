# Wireless 802.1X / RADIUS / DHCP / CoA Session Correlator

**Offline Python 3.11+ stdlib-only troubleshooting correlator (`Simulated evidence`)**

## Business Problem

Helpdesk and Wi-Fi operations teams routinely receive vague tickets ("Wi-Fi keeps dropping" or "can't connect"). Without correlating wireless controller events, RADIUS exchanges, 4-way handshakes, DHCP leases, and CoA bounces into a single timeline, engineers waste hours guessing whether the fault sits in client certificates/ISE policy, UDP 1812 reachability, RF key exchange, or VLAN/DHCP infrastructure.

## Input Schema

JSON object containing:
- `site` *(optional string)*: Site label for reporting.
- `events` *(required non-empty array)*:
  - `timestamp` *(required ISO-8601 string)*: UTC or offset-aware timestamp.
  - `client_mac` *(required string)*: MAC address in colon, hyphen, or bare hex format.
  - `event_type` *(required enum)*: `DOT1X_START`, `EAP_IDENTITY`, `RADIUS_ACCESS_REQUEST`, `RADIUS_ACCESS_CHALLENGE`, `RADIUS_ACCESS_ACCEPT`, `RADIUS_ACCESS_REJECT`, `RADIUS_TIMEOUT`, `EAP_SUCCESS`, `EAP_FAILURE`, `FOUR_WAY_HANDSHAKE_OK`, `FOUR_WAY_HANDSHAKE_FAIL`, `DHCP_DISCOVER`, `DHCP_OFFER`, `DHCP_REQUEST`, `DHCP_ACK`, `DHCP_NAK`, `COA_DISCONNECT_REQ`, `COA_DISCONNECT_ACK`, `COA_CHANGE_AUTH_REQ`, `COA_CHANGE_AUTH_ACK`, `COA_NAK`, `SESSION_DEAUTH`.
  - `session_id` *(optional string)*: Explicit correlation key (falls back to `auto-<mac>-<ap_name>`).
  - `ap_name`, `ssid`, `radius_server`, `nas_ip`, `assigned_ip`, `reason` *(optional strings)*.
  - `vlan` *(optional int 1..4094)*.

## Usage & Expected Output (`Simulated evidence`)

```powershell
python3.15 -B labs/wifi-radius-session-correlator/correlate_radius_sessions.py --format md
python3.15 -B labs/wifi-radius-session-correlator/correlate_radius_sessions.py --format json --fail-on none
python3.15 -B -m unittest discover -s labs/wifi-radius-session-correlator -v
```

Bundled `sample_input.json` (RFC 5737 / `02:xx` synthetic data; `Device tested: 0`) classifies 5 sessions:
- `sess-ok-01`: `HEALTHY_CONNECTED` (`OK`, RADIUS RTT `70.0 ms`, DHCP `210.0 ms`)
- `sess-eap-fail-02`: `EAP_AUTH_FAILURE` (`CRITICAL`, expired EAP-TLS certificate)
- `sess-rad-to-03`: `RADIUS_TIMEOUT` (`CRITICAL`, UDP 1812 no response)
- `sess-dhcp-fail-04`: `DHCP_FAILURE` (`CRITICAL`, Discover without ACK)
- `sess-coa-05`: `COA_DISRUPTED` (`WARN`, posture quarantine CoA disconnect)

Exit codes: `0` (clean / below `--fail-on`), `1` (bad file/JSON/schema), `2` (severity threshold hit).

## Engineering Decisions

- **Pure stdlib & offline-safe**: Runs directly in locked-down jump hosts without `pip install` or live controller API access.
- **Clock-skew awareness**: Preserves arrival order to flag out-of-order timestamps (`clock_skew_detected`) while sorting deterministically by `(timestamp, seq)` before verdict classification.
- **Strict input validation**: Rejects malformed MACs, out-of-range VLANs, invalid ISO-8601 timestamps, and unknown event types rather than silently guessing.

## Known Limitations

- Single-session correlation by `session_id` (or `auto-<mac>-<ap_name>`); roaming across APs without a shared `session_id` splits timelines.
- Does not decode raw `.pcapng` frames directly — expects pre-extracted normalized JSON events from WLC RadioActive traces, Aruba debugs, or SIEM/Syslog exports.
- Latency threshold (`--timeout-ms`, default `5000 ms`) is a configurable operational assumption, not a universal SLA.

## Portfolio Presentation Guidance

Present this tool as a **Tier-2/Tier-3 MTTR reducer**: show how one deterministic script turns heterogeneous WLC/ISE/DHCP logs into unambiguous failure domains (`802.1X_AUTH` vs `RADIUS_TRANSPORT` vs `4WAY_HANDSHAKE` vs `DHCP_L3` vs `COA_POSTURE`) with concrete remediation steps and machine-readable JSON output for ticket enrichment.
