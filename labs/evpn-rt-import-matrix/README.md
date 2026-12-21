# EVPN RD vs Route Target Import/Export Matrix Lab

> **Simulated evidence (Device tested: 0):** VRF definitions, EVPN routes, and reachable VTEP sets are synthetic offline fixtures.

## Objective

Evaluate BGP EVPN control-plane route import decisions independently from data-plane forwarding usability across tenant VRFs:

- **RD vs RT Separation:** Prove that Route Distinguisher (`rd`) equality **never** triggers VRF import; only Route Target (`route_targets` vs `import_rts`) intersection governs import.
- **Control-Plane Import Decisions:**
  - `IMPORTED`: Route Target matches `import_rts` and source tenant is permitted.
  - `REJECTED_NO_RT_MATCH`: No RT intersection (even when `route.rd == vrf.rd`).
  - `UNINTENDED_LEAK_WARNING`: RT matches, but `source_tenant` is outside `allowed_source_tenants`.
- **Data-Plane Forwarding Decisions (for imported routes):**
  - `USABLE`: Next-hop VTEP is reachable and L3VNI is configured.
  - `DROP_NH_UNREACHABLE`: Imported into VRF RIB, but next-hop VTEP is missing/unreachable in underlay.
  - `DROP_MISSING_L3VNI`: Imported into VRF RIB, but VRF or route lacks a valid L3VNI.
- **VRF & Format Integrity:** Detects `VRF_RD_CONFLICT`, `VRF_L3VNI_CONFLICT`, `VRF_RT_OVERLAP`, and rejects malformed RDs, RTs, CIDR prefixes, and IP addresses.

## Files

- `evaluate_rt_import.py` — Offline EVPN RD/RT matrix evaluator CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic multi-VRF fixture exercising valid imports, RD-trap rejections, unintended RT leaks, unreachable next-hops, missing L3VNI drops, and VRF RD conflicts
- `test_rt_import.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Fabric identifier (default `"EVPN-FABRIC"`) |
| `reachable_vteps` | `string[]` | No | Underlay-reachable VTEP loopback IPs |
| `vrfs` | `object[]` | Yes | Non-empty array of VRF definitions |
| `routes` | `object[]` | Yes | Array of advertised EVPN routes |

Each object in `vrfs[]`:

| Field | Type | Description |
| --- | --- | --- |
| `vrf_name` | `string` | Unique VRF identifier |
| `tenant` | `string` | Tenant owner name (defaults to `vrf_name`) |
| `rd` | `string` | Route Distinguisher (`ASN:NN` or `IPv4:NN`, no `target:` prefix) |
| `l3vni` | `integer \| null` | L3VNI (`1..16777215`) or `null` |
| `export_rts` | `string[]` | Exported Route Targets |
| `import_rts` | `string[]` | Imported Route Targets |
| `allowed_source_tenants` | `string[]` | Optional list of permitted source tenants beyond `tenant` |

Each object in `routes[]`:

| Field | Type | Description |
| --- | --- | --- |
| `route_id` | `string` | Route identifier |
| `prefix` | `string` | Strict CIDR prefix (`10.10.10.0/24`) |
| `rd` | `string` | Route Distinguisher (`ASN:NN` or `IPv4:NN`) |
| `route_targets` | `string[]` | Extended community Route Targets (`65000:100` or `target:65000:100`) |
| `next_hop` | `string` | Advertising VTEP IP |
| `next_hop_reachable` | `boolean` | Optional override flag (ANDed with `reachable_vteps` if provided) |
| `l3vni` | `integer \| null` | Optional EVPN encapsulated L3VNI |
| `source_tenant` | `string` | Originating tenant identifier for leak detection |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/evpn-rt-import-matrix -v
python -B labs/evpn-rt-import-matrix/evaluate_rt_import.py --input labs/evpn-rt-import-matrix/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/evpn-rt-import-matrix -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/evpn-rt-import-matrix/evaluate_rt_import.py --input labs/evpn-rt-import-matrix/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `evaluate_rt_import.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `vrfs_evaluated`: `3`, `routes_evaluated`: `5`, `matrix_cells`: `15`
- `rd_match_without_rt_rejections`: `1` (`R2-SAME-RD-NO-RT-MATCH` shares RD `192.0.2.11:100` with `VRF-ALPHA` yet is `REJECTED_NO_RT_MATCH`)
- `IMPORTED`: `3` (`R1-ALPHA-VALID` -> `USABLE`, `R4-BETA-NH-UNREACHABLE` -> `DROP_NH_UNREACHABLE`, `R5-GAMMA-MISSING-L3VNI` -> `DROP_MISSING_L3VNI`)
- `UNINTENDED_LEAK_WARNING`: `1` (`R3-LEAK-VIA-RT-900` from `BETA` imported into `VRF-ALPHA` via `65000:900`)
- `VRF_RD_CONFLICT`: `1` (`192.0.2.12:200` shared by `VRF-BETA` and `VRF-GAMMA-NO-L3VNI`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — Zero drops, zero leak warnings, zero VRF conflicts |
| `1` | `WARN` — `UNINTENDED_LEAK_WARNING` or `VRF_RT_OVERLAP` warning present without drops or hard RD/L3VNI conflicts |
| `2` | `FAIL` or `ERROR` — Any `DROP_NH_UNREACHABLE`, `DROP_MISSING_L3VNI`, `VRF_RD_CONFLICT`, `VRF_L3VNI_CONFLICT`, or malformed input |

## Practical Engineering Interpretation

1. **RD Makes Prefixes Unique; RT Controls Import:** Two VRFs using different RDs (`192.0.2.11:100` vs `192.0.2.12:100`) still import each other's routes whenever their `route-target` extended communities match. Conversely, identical RDs with non-matching RTs never import.
2. **RIB Import Does Not Guarantee Forwarding:** A route shown in `show bgp l2vpn evpn` and imported into the VRF RIB still blackholes traffic if the underlay VTEP next-hop is unreachable (`DROP_NH_UNREACHABLE`) or if the VRF lacks a valid symmetric IRB `vni <L3VNI>` (`DROP_MISSING_L3VNI`).
