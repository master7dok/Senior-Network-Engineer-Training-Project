# Multi-Site DCI SRLG Path Diversity & SPOF Auditor Lab

> **Simulated evidence (Device tested: 0):** All site graphs, carrier circuits, and SRLG mappings are synthetic offline topology fixtures.

## Objective

Audit EuroForge DCI topologies for hidden physical layer shared-fate risks where redundant links or separate carriers collapse onto a single Shared Risk Link Group (SRLG):

- **SRLG Failure Simulation**: Removes all active links traversing each SRLG and verifies whether the EuroForge site graph (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) remains connected and above minimum surviving bandwidth
- **Hidden Single-SRLG SPOF Detection**: Flags corridors with `active_link_count >= 2` (even across distinct carriers `DCI-CARRIER-A` and `DCI-CARRIER-B`) when all links share a common SRLG
- **Carrier Diversity Analysis**: Simulates single-carrier failure impact across corridors and the full graph
- **Strict Fail-Closed Validation**: Rejects missing/`"unknown"` SRLGs, self-loops, duplicate IDs, or zero active links

## Files

- `audit_srlg_diversity.py` — Offline SRLG diversity & SPOF auditor CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic EuroForge 3-site mesh demonstrating a hidden dual-carrier single-SRLG SPOF on `DC-ALPHA <-> DR-GAMMA` and partition under `SRLG-FIBER-NORTH` cut
- `test_srlg_diversity.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering notes

## Input Schema

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Topology identifier (default `"EUROFORGE-DCI-MESH"`) |
| `require_srlg_disjoint_per_corridor` | `boolean` | No | If `true` (default), corridor shared SRLGs return `FAIL`; if `false`, `WARN` |
| `require_carrier_diversity` | `boolean` | No | If `true`, single-carrier SPOFs return `FAIL`; if `false` (default), `WARN` |
| `min_surviving_total_capacity_gbps` | `number >= 0` | No | Minimum aggregate surviving capacity required under any single-SRLG cut (default `0.0`) |
| `sites` | `array[object]` | Yes | At least 2 site objects (`{site_id, site_name}`) |
| `links` | `array[object]` | Yes | Non-empty list of `{link_id, site_a, site_b, carrier, srlgs[], capacity_gbps, admin_up?, bgw_a?, bgw_b?}` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/multisite-path-diversity -v
python -B labs/multisite-path-diversity/audit_srlg_diversity.py --input labs/multisite-path-diversity/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/multisite-path-diversity -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/multisite-path-diversity/audit_srlg_diversity.py --input labs/multisite-path-diversity/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `audit_srlg_diversity.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- Corridor `DC-ALPHA <-> DC-BETA`: `2` active links across `DCI-CARRIER-A` (`SRLG-FIBER-NORTH`) and `DCI-CARRIER-B` (`SRLG-FIBER-SOUTH`) -> SRLG-disjoint
- Corridor `DC-ALPHA <-> DR-GAMMA`: `2` active links across `DCI-CARRIER-A` and `DCI-CARRIER-B`, **but both traverse `SRLG-FIBER-NORTH`** -> `CORRIDOR_HIDDEN_SINGLE_SRLG_SPOF`
- Failing `SRLG-FIBER-NORTH` removes `4` of `5` links (`40.0 Gbps` lost, `10.0 Gbps < 20.0 Gbps` min), isolating `["DR-GAMMA"]` -> `GLOBAL_SRLG_PARTITION_SPOF`

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — Site graph survives all single-SRLG cuts with disjoint corridors and sufficient capacity |
| `1` | `WARN` — Graph survives SRLG cuts, with non-blocking single-link or single-carrier warnings |
| `2` | `FAIL` or `ERROR` — Hidden corridor SRLG SPOF, SRLG site partition, surviving capacity shortfall, or invalid input |

## Practical Engineering Interpretation

1. **Two Carriers != Two Fiber Paths:** Carrier B frequently leases dark fiber or metro conduit from Carrier A's right-of-way. Without explicit carrier KMZ/SRLG path audits, dual-carrier BGP/ECMP links collapse simultaneously during a single fiber dig.
2. **Audit Both Corridor-Level and Graph-Level Cuts:** Even if indirect transit via `DC-BETA` exists, losing direct `DC-ALPHA <-> DR-GAMMA` fibers reroutes DR replication over `ALPHA-BETA-GAMMA` links and can congest metro corridors unless transit paths are SRLG-disjoint and pre-sized.
