# Cisco ACI Endpoint Mobility, Duplicate-IP & Rogue-EP Lab

> **Simulated evidence (Device tested: 0):** All ACI EPM events, `epLoopProtectPol` / `rogueEpContPol` policy profiles, and VMM attachments are synthetic offline fixtures modeling `DC-ALPHA-ACI`.

## Objective

Analyze chronological Cisco ACI Endpoint Manager (EPM) mobility events across leaf switches (`Node 111..114`) to distinguish legitimate VMware VMM workload mobility from data-plane loops, duplicate-IP conflicts, rogue flapping, contradictory telemetry, and clock regressions:

- **`CLEAN_VMOTION`**: Endpoint moves cleanly between VMM-attached nodes/interfaces below `epLoopProtectPol` and `rogueEpContPol` thresholds.
- **`DUPLICATE_IP_FLAP`**: Two distinct MAC addresses claim the same IP within a `(VRF, BD)` scope (e.g., passive NIC teaming misconfiguration or IP conflict).
- **`EP_LOOP_DETECTED`**: Endpoint moves reach `epLoopProtectPol.loop_detect_mult` within `loop_detect_intvl_sec`, triggering `bd-learn-disable` or `port-disable`.
- **`ROGUE_EP_DETECTED`**: Rapid endpoint moves reach `rogueEpContPol.rogue_ep_detect_mult` within `rogue_ep_detect_intvl_sec`, triggering quarantine for `hold_interval_sec`.
- **`CONTRADICTORY_EVENT`**: Static endpoint moves across nodes, `vmotion` reported without `vmm_domain`, or `loop` flag emitted with `epLoopProtectPol` disabled.
- **`TIMESTAMP_ANOMALY`**: Missing (`null`), malformed, or non-monotonic timestamp regression.

## Files

- `detect_ep_mobility.py` — Offline ACI endpoint mobility & rogue-EP analyzer (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic `DC-ALPHA-ACI` fixture covering clean vMotion (`EPM-02`), duplicate IP (`EPM-04`), `epLoopProtectPol` trigger (`EPM-09`), `rogueEpContPol` trigger (`EPM-10`), and timestamp regression (`EPM-11`)
- `test_ep_mobility.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | ACI fabric identifier (default `"DC-ALPHA-ACI"`) |
| `policy` | `object` | No | `epLoopProtectPol` (`enabled`, `loop_detect_mult`, `loop_detect_intvl_sec`, `action`), `rogueEpContPol` (`enabled`, `rogue_ep_detect_mult`, `rogue_ep_detect_intvl_sec`, `hold_interval_sec`), `require_monotonic_timestamps` |
| `events` | `object[]` | Yes | Non-empty list of EPM events (`event_id`, `tenant`, `vrf`, `bd`, `epg`, `mac`, `ip`, `node_id`, `interface`, `encap`, `timestamp`, `move_type`, `vmm_domain`, `ep_flags`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/aci-mac-movement -v
python -B labs/aci-mac-movement/detect_ep_mobility.py --input labs/aci-mac-movement/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/aci-mac-movement -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/aci-mac-movement/detect_ep_mobility.py --input labs/aci-mac-movement/sample_input.json
```

## Expected / Documented Output (`Simulated evidence · Device tested: 0`)

Running `detect_ep_mobility.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `events_evaluated`: `11`, `unique_endpoints_tracked`: `5`
- `EPM-02` (`EPG-APP`, `00:50:56:aa:10:01`): `CLEAN_VMOTION` (`Node 111` -> `Node 113` under `VMM-DOM-VMWARE`)
- `EPM-04` (`EPG-WEB`, `10.101.1.40`): `DUPLICATE_IP_FLAP` (`00:50:56:bb:20:01` vs `00:50:56:bb:20:02`)
- `EPM-09` (`EPG-ERP-MFG`, `00:11:22:33:44:55`): `EP_LOOP_DETECTED` (`4` moves in `20s`, action `bd-learn-disable`)
- `EPM-10` (`EPG-ERP-MFG`, `00:11:22:33:44:55`): `ROGUE_EP_DETECTED` (`5` moves in `25s`, action `quarantine-hold-1800s`)
- `EPM-11` (`EPG-DB`): `TIMESTAMP_ANOMALY` (`10:01:50Z` precedes `10:02:25Z`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — Only initial learns, refreshes, and clean vMotion events |
| `1` | `WARN` — Timestamp anomalies, unexpected physical moves, or disabled loop/rogue policies without critical failures |
| `2` | `FAIL` or `ERROR` — Duplicate-IP flaps, EP loop protection triggers, rogue EP detections, contradictory events, or invalid input |

## Practical Engineering Interpretation

1. **Duplicate IP vs MAC Move:** When two servers share an IP in `BD-WEB-101` (e.g., cloned VM or misconfigured active/standby NIC), ACI COOP/EPM bounces IP-to-MAC bindings without necessarily tripping MAC loop counters—checking IP ownership per `(VRF, BD)` catches silent packet loss immediately.
2. **Coordinate `epLoopProtectPol` with `rogueEpContPol`:** Aggressive `bd-learn-disable` stops an L2 loop fast but freezes legitimate learning across the entire Bridge Domain; `rogueEpContPol` isolates only the offending MAC/IP while preserving healthy workloads.
