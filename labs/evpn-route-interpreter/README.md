# EVPN Route Type 1–5 NLRI Interpreter Lab

> **Simulated evidence (Device tested: 0):** All EVPN NLRI records, RDs, RTs, RMACs, and VTEP next-hop tables are synthetic offline fixtures.

## Objective

Parse and evaluate BGP EVPN Route Types 1 through 5 while explicitly separating **BGP control-plane receipt** (`bgp_received`) from **data-plane FIB usability** (`fib_usable`):

- **Type 1 (EAD)** & **Type 4 (ES)**: Enforces non-zero 10-byte ESI, EthTag / originating IP, RD, RT, and `Encap=8` (VXLAN).
- **Type 2 (MAC/IP)**: Evaluates MAC-48 formatting, L2VNI presence, MAC mobility `seq` progression (`STALE_MOBILITY_SEQ`), and duplicate MAC conflicts vs valid All-Active ESI multihoming (`DUPLICATE_MAC_MOBILITY`).
- **Type 3 (IMET)**: Validates BUM replication endpoint originating IP, L2VNI, and VTEP next-hop reachability.
- **Type 5 (IP Prefix)**: Requires valid `ip_prefix`, `l3vni`, and Router's MAC (`rmac`) extended community.

## Files

- `interpret_evpn_routes.py` — Offline EVPN Route Type 1–5 interpreter CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic 7-route table covering Route Types 1–5, mobility sequence updates, unreachable next-hops, missing L3VNI, and incomplete NLRI
- `test_evpn_routes.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, schema, commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `node_name` | `string` | No | Evaluating leaf hostname (default `"leaf-01"`) |
| `local_import_rts` | `string[]` | No | Local VRF/EVI import Route Targets |
| `reachable_vtep_nexthops` | `string[]` | Yes | Underlay-reachable remote VTEP IPv4 addresses |
| `configured_l2vnis` | `integer[]` | No | Locally instantiated L2VNIs (`1..16777215`) |
| `configured_l3vnis` | `integer[]` | No | Locally instantiated L3VNIs (`1..16777215`) |
| `routes` | `array` | Yes | EVPN NLRI records (`route_type` `1..5`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/evpn-route-interpreter -v
python -B labs/evpn-route-interpreter/interpret_evpn_routes.py --input labs/evpn-route-interpreter/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/evpn-route-interpreter -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/evpn-route-interpreter/interpret_evpn_routes.py --input labs/evpn-route-interpreter/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `interpret_evpn_routes.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `routes_evaluated`: `7`, `bgp_received_count`: `6`, `fib_usable_count`: `3`, `bgp_received_but_not_fib_usable`: `3`
- `R1-TYPE1-EAD`, `R3-TYPE2-MAC-CURRENT` (`seq=2`), and `R5-TYPE4-ES` are `USABLE`
- `R2-TYPE2-MAC-OLDER` (`seq=1`) is BGP-received but `SUPPRESSED` (`STALE_MOBILITY_SEQ`)
- `R4-TYPE3-IMET-UNREACHABLE-NH` is BGP-received but `SUPPRESSED` (`UNREACHABLE_NEXTHOP`)
- `R6-TYPE5-MISSING-L3VNI` is BGP-received but `SUPPRESSED` (`MISSING_L3VNI`)
- `R7-TYPE2-INCOMPLETE` fails BGP NLRI validation (`INVALID`, missing `mac`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All routes BGP-received and FIB-usable |
| `1` | `WARN` — All routes valid, with non-blocking suppressions (`STALE_MOBILITY_SEQ`, `RT_NOT_IMPORTED`) |
| `2` | `FAIL` or `ERROR` — Incomplete NLRI, unreachable next-hop, missing L2/L3VNI, bad encap, duplicate MAC conflict, or malformed input |

## Practical Engineering Interpretation

1. **"Received in `show bgp l2vpn evpn`" != "Installed in Hardware FIB":** A route can sit cleanly in BGP EVPN Adj-RIB-In yet drop traffic if its VTEP `/32` next-hop is missing from the underlay RIB, its `Encap` is not `8`, or its `l3vni`/`rmac` is missing.
2. **Distinguish Duplicate MACs from All-Active ESI Multihoming:** Two leaves advertising the same MAC at equal `seq` with identical non-zero `esi` is healthy EVPN multihoming; differing ESIs (or zero ESI) at equal `seq` indicates a bridged loop or duplicate MAC address.
