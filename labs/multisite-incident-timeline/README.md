# Multi-Site NTP-Skewed Incident Timeline Correlator Lab

> **Simulated evidence (Device tested: 0):** All controller alerts, syslog entries, gNMI telemetry events, BGP state transitions, and NTP clock offsets are synthetic offline fixtures.

## Objective

Reconstruct true chronological causality across unsynchronized multi-site log sources (`controller`, `syslog`, `telemetry`, `bgp`):

1. **NTP Clock-Skew Normalization** — Correct each event timestamp using `normalized_utc = raw_timestamp - offset_ms` (`offset_ms = local_clock - true_utc`) and flag raw-vs-normalized chronological inversions.
2. **Root-Cause Transition Identification** — Pinpoint the true earliest fault transition (`ROOT_CAUSE_TRANSITION`) rather than trusting skewed local timestamps.
3. **Correlated Symptom Grouping** — Link downstream BFD, BGP EVPN, and data-plane faults occurring within `correlation_window_seconds`.
4. **False-Green Alert Detection** — Identify misleading `OK`/`HEALTHY` signals (`CONTROLLER_HEALTH_OK`, `BGP_LOOPBACK_IBGP_UP`) emitted on unaffected planes while faulted planes remain down.

## Files

- `correlate_incident_timeline.py` — Offline NTP-skewed timeline correlator & false-green detector (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic DCI brownout fixture with `+18.5s` / `-12.4s` NTP skew across BGWs, chronological inversions, and 2 false-green alerts
- `test_incident_timeline.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `incident_id` | `string` | No | Incident identifier |
| `fabric_name` | `string` | No | Fabric identifier |
| `policy` | `object` | No | `max_ntp_skew_warning_ms` (default `500`), `correlation_window_seconds` (default `60`), `require_complete_clock_offsets` (default `true`) |
| `clock_offsets` | `object` | Yes | Per-device `{"offset_ms": number, "ntp_synced": boolean}` |
| `events` | `array` | Yes | Multi-source events (`event_id`, `source_type`, `device`, `timestamp`, `severity`, `category`, `plane`, `state_transition`, `message`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/multisite-incident-timeline -v
python -B labs/multisite-incident-timeline/correlate_incident_timeline.py --input labs/multisite-incident-timeline/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/multisite-incident-timeline -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/multisite-incident-timeline/correlate_incident_timeline.py --input labs/multisite-incident-timeline/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `correlate_incident_timeline.py` against `sample_input.json` returns `"status": "CORRELATED"` (exit code `0`):

- `root_cause_transition`: `EVT-01` (`site2-bgw-01` `OPTICAL_RX_LOW` at normalized `10:00:12.400Z`, ahead of `site1-bgw-01` BFD down at `10:00:15.500Z` despite raw timestamp `10:00:00.000Z` vs `10:00:34.000Z`)
- `clock_skew_audit.skewed_devices`: `site1-bgw-01` (`+18500ms`), `site2-bgw-01` (`-12400ms`)
- `clock_skew_audit.chronological_inversions_count`: `4`
- `false_green_alerts`: `EVT-04` (`CONTROLLER_HEALTH_OK` on `mgmt-plane`) and `EVT-05` (`BGP_LOOPBACK_IBGP_UP` on `control-plane`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `CORRELATED` or `NO_FAULT_DETECTED` |
| `2` | `INCOMPLETE_CLOCK_EVIDENCE` (when `require_complete_clock_offsets=true`) or `ERROR` |

## Practical Engineering Interpretation

1. **Clock Skew Reverses Cause and Effect:** A `+18.5s` vs `-12.4s` NTP drift makes downstream BFD/BGP teardown logs appear 34 seconds after the optical drop or before unrelated events; normalizing to UTC exposes the true physical trigger.
2. **OOB Management & Intra-Site iBGP Are Classic False Greens:** Out-of-band NDFC health checks and intra-site loopback sessions stay `UP` even during a 100% DCI data-plane blackout.
