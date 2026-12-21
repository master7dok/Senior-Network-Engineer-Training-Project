# Multi-Site EVPN Route Propagation Tracer Lab

> **Simulated evidence (Device tested: 0):** Site definitions, BGP EVPN stage observations, and FIB states are synthetic offline fixtures modeling `MSD-EUROFORGE` (`ND-CLUSTER-01`).

## Objective

Trace EVPN Type-2 and Type-5 route propagation across VXLAN Multi-Site fabrics (`FAB-ALPHA`, `FAB-BETA`, `FAB-GAMMA`) through five explicit, ordered verification stages:

1. `LOCALLY_AVAILABLE` — Route exists in the source-site leaf/VTEP VRF/EVPN table.
2. `REORIGINATED_BY_BGW` — Source-site Border Gateway (BGW) re-originated the route toward DCI with its site VIP.
3. `RECEIVED` — Target-site BGW/leaf received the EVPN NLRI in the BGP L2VPN EVPN table.
4. `IMPORTED` — Target VRF imported the route (Route Target intersection and VNI alignment).
5. `INSTALLED_IN_FIB` — Target FIB installed the prefix with a reachable underlay next-hop and valid VNI encapsulation.

Crucially, control-plane presence (`RECEIVED` or `IMPORTED`) **never** implies forwarding usability:

- `UNUSABLE`: Concrete failure prevents end-to-end forwarding (e.g., BGW DCI down, RT mismatch, unreachable next-hop, or missing FIB entry).
- `INSUFFICIENT_EVIDENCE`: Required stage telemetry is `null`/missing or internally contradictory (e.g., `fib.installed: true` while `remote_bgp.received: false`).

## Files

- `trace_multisite_routes.py` — Offline 5-stage EVPN Multi-Site route propagation tracer (Python 3.11+ stdlib only)
- `sample_input.json` — EuroForge synthetic fixture (`TENANT-ERP` L3VNI `50100` / stretched L2VNI `10110`, `TENANT-OT-WMS` L3VNI `50200`, `TENANT-SHARED` L3VNI `50900`)
- `test_multisite_routes.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `msd_fabric` | `string` | No | MSD fabric name (default `"MSD-EUROFORGE"`) |
| `ndfc_cluster` | `string` | No | Nexus Dashboard cluster ID (default `"ND-CLUSTER-01"`) |
| `sites` | `object[]` | Yes | Non-empty array of child site objects |
| `route_traces` | `object[]` | Yes | Non-empty array of multi-site route trace records |

Each object in `sites[]`:

| Field | Type | Description |
| --- | --- | --- |
| `site_id` | `string` | Unique site identifier (e.g., `FAB-ALPHA`) |
| `bgw_vip` | `string \| null` | BGW anycast/site VIP IP |
| `reachable_next_hops` | `string[] \| null` | Underlay-reachable BGW VIPs / VTEPs from this site |

Each object in `route_traces[]`:

| Field | Type | Description |
| --- | --- | --- |
| `trace_id` | `string` | Unique trace identifier |
| `tenant` | `string` | Tenant identifier (`TENANT-ERP`, `TENANT-OT-WMS`, `TENANT-SHARED`) |
| `vrf` | `string` | VRF name |
| `route_type` | `string` | `"type-2"` or `"type-5"` |
| `prefix` | `string` | Strict CIDR prefix or host IP |
| `l3vni` | `integer` | Expected L3VNI (`1..16777215`) |
| `l2vni` | `integer \| null` | Required L2VNI for `"type-2"` routes |
| `source_site` | `string` | Originating child site ID |
| `target_site` | `string` | Receiving child site ID (must differ from `source_site`) |
| `stages` | `object` | Nested stage objects: `local`, `bgw_reorigination`, `remote_bgp`, `vrf_import`, `fib` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/multisite-route-propagation -v
python -B labs/multisite-route-propagation/trace_multisite_routes.py --input labs/multisite-route-propagation/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/multisite-route-propagation -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/multisite-route-propagation/trace_multisite_routes.py --input labs/multisite-route-propagation/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `trace_multisite_routes.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `traces_evaluated`: `7`
- `verdict_counts`: `INSTALLED_IN_FIB: 2`, `UNUSABLE: 3`, `INSUFFICIENT_EVIDENCE: 2`
- `bgp_present_but_not_usable_count`: `3` (`TRACE-OTWMS-RECEIVED-NO-IMPORT` stopped at `RECEIVED`, `TRACE-SHARED-IMPORTED-NH-UNREACH` stopped at `IMPORTED` due to unreachable next-hop `10.255.2.250`, and `TRACE-OTWMS-MISSING-FIB-EVIDENCE` reached `IMPORTED` with missing FIB telemetry)
- `contradiction_count`: `1` (`TRACE-ERP-CONTRADICTORY-FIB` claims `fib.installed: true` while `remote_bgp.received: false`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All traces verified through `INSTALLED_IN_FIB` with zero contradictions |
| `1` | `WARN` — One or more traces are `INSUFFICIENT_EVIDENCE` (missing telemetry) without `UNUSABLE` or contradictions |
| `2` | `FAIL` or `ERROR` — Any `UNUSABLE` trace, contradictory telemetry, or malformed input |

## Practical Engineering Interpretation

1. **BGW Re-Origination Boundary:** A route present on a source leaf (`LOCALLY_AVAILABLE`) is invisible to remote sites unless the source BGW re-originates it with the site VIP over an active DCI EVPN peering.
2. **BGP Presence Does Not Equal Forwarding:** Routes sitting in `show bgp l2vpn evpn` (`RECEIVED`) or even imported into a VRF (`IMPORTED`) still blackhole traffic if the remote BGW VIP is unreachable in the underlay or FIB programming fails.
3. **Fail Closed on Missing or Contradictory State:** Missing FIB verification cannot be upgraded to healthy; it is explicitly surfaced as `INSUFFICIENT_EVIDENCE`.
