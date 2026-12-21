# EVPN MAC/IP Mobility & Duplication Analyzer Lab

> **Simulated evidence (Device tested: 0):** EVPN Type-2 MAC/IP mobility event logs are synthetic offline fixtures.

## Objective

Classify chronological BGP EVPN MAC/IP mobility events across VTEPs to separate legitimate workload moves from L2 loops, stale caches, sticky MAC hijacks, and telemetry anomalies:

- **`NORMAL_VMOTION`**: Clean VTEP transition with strictly incrementing EVPN MAC Mobility sequence number (`seq > highest_seq`), optional `garp: true` update, below duplication freeze threshold.
- **`STALE_REMOTE_CACHE`**: Competing VTEP advertises a lower or non-incremented sequence number (`seq <= highest_seq`) after the MAC already moved.
- **`DUPLICATE_MAC_FREEZE`**: VTEP transitions meet or exceed `dup_move_threshold` (default `5`) within `dup_window_seconds` (default `180s`), triggering EVPN MAC duplication freeze.
- **`STICKY_CONFLICT`**: Static/sticky (`sticky: true`) MAC advertised or moved from a competing VTEP.
- **`TIMESTAMP_ANOMALY`**: Missing (`null`) or out-of-order timestamps handled gracefully without crashing.

## Files

- `analyze_mac_mobility.py` — Offline EVPN MAC/IP mobility analyzer CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic event fixture covering normal vMotion, stale remote cache, sticky MAC conflict, 5-move duplication freeze, and missing timestamp
- `test_mac_mobility.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Fabric identifier (default `"EVPN-FABRIC"`) |
| `policy` | `object` | No | `dup_move_threshold` (default `5`), `dup_window_seconds` (default `180`) |
| `events` | `object[]` | Yes | Non-empty array of EVPN MAC/IP mobility events |

Each object in `events[]`:

| Field | Type | Description |
| --- | --- | --- |
| `event_id` | `string` | Event identifier |
| `vni` | `integer (1..16777215)` | Layer-2 VNI |
| `mac` | `string` | MAC address (`aa:bb:cc:dd:ee:ff` or `aabb.ccdd.eeff`) |
| `ip` | `string \| null` | Optional associated host IP |
| `vtep` | `string` | Advertising VTEP IP |
| `seq` | `integer (>= 0)` | EVPN MAC Mobility extended community sequence number |
| `timestamp` | `string \| null` | ISO-8601 UTC/offset timestamp (or `null` to test missing timestamp handling) |
| `sticky` | `boolean` | Sticky/static MAC flag |
| `garp` | `boolean` | Whether Gratuitous ARP / RARP accelerated local learning |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/evpn-mac-mobility -v
python -B labs/evpn-mac-mobility/analyze_mac_mobility.py --input labs/evpn-mac-mobility/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/evpn-mac-mobility -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/evpn-mac-mobility/analyze_mac_mobility.py --input labs/evpn-mac-mobility/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `analyze_mac_mobility.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `events_evaluated`: `12`, `macs_tracked`: `4`
- `NORMAL_VMOTION`: `5` (1 clean vMotion on VNI `10010` + 4 initial moves on VNI `10020` before hitting threshold `5`)
- `STALE_REMOTE_CACHE`: `1` (`vm-03-stale` from `192.0.2.11` with `seq=0` after move to `192.0.2.12` at `seq=1`)
- `STICKY_CONFLICT`: `1` (`sticky-02-conflict` on `192.0.2.13` competing against sticky MAC on `192.0.2.11`)
- `DUPLICATE_MAC_FREEZE`: `1` (`flap-05-freeze` reaches 5 moves in 25 seconds on VNI `10020`)
- `timestamp_anomalies`: `1` (`ts-missing` on VNI `10030`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — Only initial learns, refreshes, and `NORMAL_VMOTION` events |
| `1` | `WARN` — `STALE_REMOTE_CACHE` or `TIMESTAMP_ANOMALY` present without freeze or sticky conflicts |
| `2` | `FAIL` or `ERROR` — Any `DUPLICATE_MAC_FREEZE`, `STICKY_CONFLICT`, or malformed input |

## Practical Engineering Interpretation

1. **Sequence Number + GARP Separates Live Moves from Loops:** A genuine vMotion increments `seq` once and sends GARP/RARP from the new leaf, whereas an L2 bridging loop bounces `seq` rapidly across VTEPs until the EVPN duplication timer (`5 moves in 180s`) freezes the MAC.
2. **Sticky MACs Protect Infrastructure VIPs:** Anycast/HSRP/cluster virtual MACs (`sticky: true`) should never migrate dynamically; a `STICKY_CONFLICT` signals rogue spoofing, misconfigured static MACs, or dual-active split-brain endpoints.
