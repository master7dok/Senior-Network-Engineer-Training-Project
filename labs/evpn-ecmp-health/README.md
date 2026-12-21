# EVPN Spine-Leaf ECMP Health & Polarization Lab

> **Simulated evidence (Device tested: 0):** All VTEP `/32` RIB/FIB, BFD, link error, and flow distribution snapshots are synthetic offline fixtures.

## Objective

Audit Spine-Leaf ECMP symmetry and hardware next-hop installation for EVPN VTEP `/32` (or `/128`) loopback routes:

- Detect **missing Spine paths** in control-plane RIB vs hardware FIB/CEF next-hop tables
- Detect **asymmetric or degraded BFD states** across ECMP uplinks
- Detect **single-defective-path brownouts** where an unhealthy link (packet loss, CRC errors, or BFD down) remains programmed in hardware FIB
- Detect **ECMP polarization** when flow distribution skew across installed paths exceeds threshold
- Calculate **N-1 spine/uplink failure** flow redistribution and projected utilization skew

## Files

- `check_evpn_ecmp.py` — Offline Spine-Leaf ECMP symmetry & brownout auditor CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic 2-route fixture (`192.0.2.12/32` healthy 4-way ECMP vs `192.0.2.15/32` missing spine, FIB gap, asymmetric BFD brownout, and polarization)
- `test_evpn_ecmp.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Supports either a single VTEP route object or `{ "fabric_name": "...", "vtep_routes": [ ... ] }`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `source_leaf` | `string` | Yes | Originating VTEP leaf hostname |
| `target_vtep_prefix` | `string` | Yes | Remote VTEP host route (`/32` IPv4 or `/128` IPv6) |
| `expected_spines` | `string[]` | Yes | Expected spine list (>= 2 unique names) |
| `current_per_spine_utilization_pct` | `number (0..100)` | No | Current nominal per-spine utilization (default `40.0`) |
| `thresholds` | `object` | No | `max_skew_pct`, `max_packet_loss_pct`, `max_crc_errors`, `max_n_minus_1_utilization_pct` |
| `paths` | `object[]` | Yes | Per-spine telemetry (`spine`, `rib_present`, `fib_installed`, `bfd_state`, `link_up`, `packet_loss_pct`, `crc_errors`, `observed_flow_pct`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/evpn-ecmp-health -v
python -B labs/evpn-ecmp-health/check_evpn_ecmp.py --input labs/evpn-ecmp-health/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/evpn-ecmp-health -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/evpn-ecmp-health/check_evpn_ecmp.py --input labs/evpn-ecmp-health/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `check_evpn_ecmp.py` against `sample_input.json` evaluates 2 VTEP `/32` routes (`status: "FAIL"`, exit code `2`):

1. `192.0.2.12/32`: `PASS` — All 4 spines present in RIB and FIB with `bfd_state="up"`, `observed_skew_pct: 1.0%`, and N-1 projected utilization `60.0%` (`<= 80.0%`).
2. `192.0.2.15/32`: `FAIL` — `spine-04` missing (`MISSING_SPINE_PATH`), `spine-03` missing from FIB (`FIB_NEXTHOP_MISSING`), `spine-02` causing a `33.0%` flow brownout (`DEFECTIVE_PATH_BROWNOUT`, `ASYMMETRIC_BFD_STATE`), `37.0%` hash polarization skew (`ECMP_POLARIZATION`), and N-1 utilization jumping from `62.0%` to `82.67%` (`N_MINUS_1_CAPACITY_RISK`).

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — Full RIB/FIB symmetry, BFD up on all paths, no brownouts or polarization, N-1 within target |
| `1` | `WARN` — Zero blocking failures, but N-1 utilization projection or flow share sum warning present |
| `2` | `FAIL` or `ERROR` — Missing spine, FIB omission, BFD/brownout defect, polarization, missing evidence, or invalid input |

## Practical Engineering Interpretation

1. **Why VXLAN Brownouts Are Hard to Spot:** VXLAN uses a static outer UDP source port hashed per inner 5-tuple, so a single bad spine link (`CRC` errors or stale FIB next-hop with dead BFD) silently breaks `1/N` (e.g. `25%` or `33%`) of tenant flows while ICMP ping from the leaf CPU may hash onto a healthy spine and report 0% loss.
2. **Always Verify N-1 Headroom Before Maintenance:** Draining 1 of 4 spines increases load on each remaining spine by `33.33%` (`4/3`); draining 1 of 2 spines doubles load (`+100%`). Verify N-1 projected utilization before isolating a spine.
