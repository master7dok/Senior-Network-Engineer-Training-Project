# Cisco ACI NTP-Skewed Fault, Audit & EPM Timeline Correlator Lab

> **Simulated evidence (Device tested: 0):** All `faultInst`, `aaaModLR`, `eventRecord`, `epmCounter`, and NTP clock offset telemetry are synthetic offline fixtures modeling `DC-ALPHA-ACI`.

## Objective

Reconstruct true chronological causality across NTP-skewed ACI telemetry sources (`faultInst`, `aaaModLR`, `eventRecord`, `epmCounter`):

1. **NTP Clock-Skew Normalization** — Compute `normalized_utc = raw_timestamp - offset_ms` (`offset_ms = local_clock - true_utc`), audit unsynchronized nodes, and count raw-vs-UTC chronological inversions.
2. **Root-Cause Trigger Identification** — Pinpoint the true earliest trigger (`ROOT_TRIGGER_CHANGE` for `aaaModLR` or `ROOT_CAUSE_EVENT`) rather than trusting unsynchronized leaf timestamps.
3. **Multi-Plane Symptom Correlation** — Link cascading `faultInst` alarms (`CASCADING_FAULT`), leaf hardware EPM counter spikes (`DATAPLANE_SYMPTOM`), and fabric events occurring within `correlation_window_seconds`.
4. **False-Green Detection** — Highlight misleading healthy signals (`apic-cluster-health-ok`) on the management plane during active data-plane loops or border faults.

## Files

- `correlate_aci_faults.py` — Offline ACI NTP-skewed fault & audit timeline correlator (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic `INC-ACI-2026-401` fixture with `-22.0s` / `+14.5s` leaf NTP skew hiding an `aaaModLR` BD flood change (`ACI-REC-02`) behind an earlier-looking `epmCounter` timestamp (`ACI-REC-03`)
- `test_aci_faults.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `incident_id` | `string` | No | Incident identifier (default `"INC-ACI-001"`) |
| `fabric_name` | `string` | No | Fabric identifier (default `"DC-ALPHA-ACI"`) |
| `policy` | `object` | No | `max_ntp_skew_warning_ms` (`500`), `correlation_window_seconds` (`90`), `require_complete_clock_offsets` (`true`), `epm_move_spike_threshold` (`50`) |
| `clock_offsets` | `object` | Yes | Per-node `{"offset_ms": number, "ntp_synced": boolean}` |
| `records` | `object[]` | Yes | Multi-source records (`faultInst`, `aaaModLR`, `eventRecord`, `epmCounter`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/aci-fault-timeline -v
python -B labs/aci-fault-timeline/correlate_aci_faults.py --input labs/aci-fault-timeline/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/aci-fault-timeline -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/aci-fault-timeline/correlate_aci_faults.py --input labs/aci-fault-timeline/sample_input.json
```

## Expected / Documented Output (`Simulated evidence · Device tested: 0`)

Running `correlate_aci_faults.py` against `sample_input.json` returns `"status": "CORRELATED"` (exit code `0`):

- `root_cause`: `ACI-REC-02` (`aaaModLR` on `APIC-ALPHA-01`, `14:00:10.000Z` UTC: `netops-automation` changed `BD-BD-ERP-104` `unkMacUcastAct: proxy -> flood, arpFlood: no -> yes`)
- `ACI-REC-03` (`epmCounter` on `ALPHA-LEAF-101`): Raw `13:59:55.000Z` normalizes with `-22000ms` offset to `14:00:17.000Z` (`+7.0s` after the BD flood change)
- `ACI-REC-04` (`eventRecord` on `ALPHA-LEAF-102`): Raw `14:00:34.000Z` normalizes with `+14500ms` offset to `14:00:19.500Z` (`+9.5s` after trigger)
- `ACI-REC-01` (`faultInst` `F1543` on `ALPHA-BL-105`): Normalized `14:00:24.970Z` (`+14.97s` after trigger)
- `false_green_alerts`: `ACI-REC-05` (`apic-cluster-health-ok` on `APIC-ALPHA-01`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `CORRELATED` or `NO_FAULT_DETECTED` |
| `2` | `INCOMPLETE_CLOCK_EVIDENCE` (missing node clock offsets when required) or `ERROR` |

## Practical Engineering Interpretation

1. **Un-Synced Leaf Clocks Invert `aaaModLR` vs. EPM Causality:** A `-22s` leaf NTP drift makes a hardware EPM storm appear 15 seconds *before* the `aaaModLR` BD flood modification that actually triggered it. Normalizing to UTC restores the real change-to-outage chain.
2. **APIC Quorum Health Does Not Validate Leaf Data-Plane:** `APIC-ALPHA-01` can emit `apic-cluster-health-ok` on the management plane while `ALPHA-LEAF-101/102` drop packets due to an L2 flood storm.
