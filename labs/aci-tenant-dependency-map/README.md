# Cisco ACI Tenant Dependency Map Lab

> **Simulated evidence (Device tested: 0):** Tenant, VRF (`fvCtx`), Bridge Domain (`fvBD`), subnet (`fvSubnet`), Application Profile (`fvAp`), and EPG (`fvAEPg`) objects are synthetic offline fixtures modeling `DC-ALPHA-EUROFORGE`.

## Objective

Construct the full Cisco ACI tenant logical dependency graph (`fvTenant -> fvCtx -> fvBD -> fvSubnet -> fvAp -> fvAEPg`) and detect broken or incomplete policy relationships:

1. **`MISSING_VRF_LINK`:** Bridge Domains with `fvRsCtx=null` or referencing a non-existent VRF (`fvCtx`).
2. **`ORPHANED_EPG`:** EPGs with `fvRsBd=null` or referencing a missing Bridge Domain (`fvBD`).
3. **`ORPHANED_BD` / `UNUSED_VRF` / `EMPTY_APP_PROFILE`:** Unreferenced Bridge Domains, VRFs, or Application Profiles.
4. **`MISSING_GATEWAY`:** Routed Bridge Domains (`unicast_routing=true`) serving active EPGs with zero `fvSubnet` gateways.
5. **`common` Tenant Resolution & Fail-Closed Telemetry:** Supports resolving `fvRsCtx` / `fvRsBd` to the `common` tenant while surfacing `null` telemetry as `INSUFFICIENT_EVIDENCE` and conflicting `unicast_routing=false` + `public`/`shared` subnets as `CONTRADICTORY_BD_ROUTING`.

## Files

- `map_tenant_dependencies.py` — Offline tenant dependency graph mapper and gap detector (Python 3.11+ stdlib only)
- `sample_input.json` — EuroForge `DC-ALPHA` synthetic fixture (`common`, `TEN-PRODUCTION`, `TEN-SHARED`)
- `test_tenant_dependencies.py` — Unit tests (`unittest`, 9 test cases)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric` | `string` | No | Fabric name (default `"DC-ALPHA-EUROFORGE"`) |
| `tenants` | `object[]` | Yes | Non-empty array of `fvTenant` objects (`name`, `vrfs[]`, `bridge_domains[]`, `app_profiles[]`) |

Each `bridge_domains[]` entry includes `name`, `vrf` (`string | null`), `unicast_routing` (`boolean | null`), and `subnets` (`{ip, scope}[] | null`). Each `app_profiles[]` entry includes `name` and `epgs[]` (`name`, `bd`, `domains`).

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/aci-tenant-dependency-map -v
python -B labs/aci-tenant-dependency-map/map_tenant_dependencies.py --input labs/aci-tenant-dependency-map/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/aci-tenant-dependency-map -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/aci-tenant-dependency-map/map_tenant_dependencies.py --input labs/aci-tenant-dependency-map/sample_input.json
```

## Expected / Documented Output (`Simulated evidence · Device tested: 0`)

Running `map_tenant_dependencies.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `tenants`: `3`, `vrfs`: `3`, `bridge_domains`: `5`, `subnets`: `3`, `app_profiles`: `2`, `epgs`: `4`, `edge_count`: `19`
- `missing_vrf_links`: `1` (`TEN-PRODUCTION/BD-BROKEN-VRF` -> `VRF-MISSING-99`)
- `orphaned_epgs`: `1` (`TEN-PRODUCTION/AP-ERP-3TIER/EPG-DB-ORPHAN` -> `BD-NONEXISTENT`)
- `orphaned_bds`: `2` (`BD-BROKEN-VRF`, `BD-LEGACY-ORPHAN`)
- `missing_gateways`: `1` (`TEN-PRODUCTION/BD-APP-102` has `unicast_routing=true`, active `EPG-APP`, and `subnets=[]`)
- `insufficient_evidence`: `1` (`TEN-SHARED/BD-SHARED-DNS-AD` has `subnets=null`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — Complete logical graph with zero structural breaks, orphans, or missing telemetry |
| `1` | `WARN` — Only unused objects (`ORPHANED_BD`, `UNUSED_VRF`) or `INSUFFICIENT_EVIDENCE` |
| `2` | `FAIL` or `ERROR` — Any `MISSING_VRF_LINK`, `ORPHANED_EPG`, `MISSING_GATEWAY`, contradiction, or malformed input |

## Practical Engineering Interpretation

1. **`fvRsCtx` & `fvRsBd` Integrity:** An EPG without a valid BD (`ORPHANED_EPG`) or a BD without a valid VRF (`MISSING_VRF_LINK`) never programs functional L3 forwarding in policy CAM/hardware.
2. **Silent Blackholing from Missing Subnets:** When `unicast_routing=true` is left enabled on a BD with active EPGs and zero `fvSubnet` gateways, hosts lack an anycast pervasive SVI gateway for inter-subnet routing.
3. **`common` Tenant Fallback:** ACI allows tenant BDs and EPGs to resolve VRFs/BDs in `common`, which must be modeled explicitly to avoid false-positive missing-link alerts.
