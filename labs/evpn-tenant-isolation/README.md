# EVPN Multi-Tenant VRF Isolation Auditor Lab

> **Simulated evidence (Device tested: 0):** Multi-tenant VRF configs and shared-service leak policies are synthetic offline fixtures.

## Objective

Verify strict L3 multi-tenant isolation in an EVPN-VXLAN symmetric IRB fabric while allowing explicitly documented shared-service leaks:

- **Per-VRF L3VNI Validation (`MISSING_L3VNI` / `DUPLICATE_L3VNI`):** Every tenant VRF must define a unique `vni <L3VNI>` (`1..16777215`).
- **Distinct Route Distinguishers (`DUPLICATE_RD`):** Every VRF must have a unique RD so BGP EVPN VPN prefixes remain isolated across tenants.
- **RT Isolation & Shared Services (`CROSS_TENANT_RT_OVERLAP`):** Cross-tenant export/import RT intersections are blocked unless explicitly covered by `shared_service_policies[]`.
- **Policy Drift (`POLICY_WARNING`):** Flags shared-service policies whose declared VRFs or RTs do not match the VRF RT configuration.

## Files

- `audit_tenant_isolation.py` — Offline EVPN tenant isolation auditor CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic 4-VRF fabric fixture with an authorized shared-service leak alongside duplicate RD, duplicate L3VNI, and unauthorized cross-tenant RT overlap
- `test_tenant_isolation.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Fabric identifier (default `"EVPN-FABRIC"`) |
| `vrfs` | `object[]` | Yes | Non-empty array of VRF definitions |
| `shared_service_policies` | `object[]` | No | Authorized cross-tenant shared-service leak policies |

Each object in `vrfs[]`:

| Field | Type | Description |
| --- | --- | --- |
| `vrf_name` | `string` | Unique VRF name |
| `tenant` | `string` | Tenant identifier (defaults to `vrf_name`) |
| `is_shared_service` | `boolean` | Optional flag identifying shared-infrastructure VRFs |
| `rd` | `string` | Unique Route Distinguisher (`ASN:NN` or `IPv4:NN`) |
| `l3vni` | `integer \| null` | Unique VXLAN L3VNI (`1..16777215`) |
| `export_rts` | `string[]` | Exported Route Targets |
| `import_rts` | `string[]` | Imported Route Targets |

Each object in `shared_service_policies[]`:

| Field | Type | Description |
| --- | --- | --- |
| `policy_id` | `string` | Policy identifier |
| `provider_vrf` | `string` | Shared-service provider VRF |
| `consumer_vrf` | `string` | Tenant consumer VRF |
| `rt` | `string` | Route Target exported by `provider_vrf` and imported by `consumer_vrf` |
| `return_rt` | `string` | Optional return Route Target exported by `consumer_vrf` and imported by `provider_vrf` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/evpn-tenant-isolation -v
python -B labs/evpn-tenant-isolation/audit_tenant_isolation.py --input labs/evpn-tenant-isolation/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/evpn-tenant-isolation -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/evpn-tenant-isolation/audit_tenant_isolation.py --input labs/evpn-tenant-isolation/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `audit_tenant_isolation.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `authorized_shared_leaks`: `2` (`POL-FIN-SHARED-DNS` permits `VRF-SHARED-SVC -> VRF-FINANCE` via `65000:900` and return via `65000:101`)
- `DUPLICATE_RD` (`1`): `192.0.2.11:101` reused on `VRF-FINANCE` and `VRF-HR`
- `DUPLICATE_L3VNI` (`1`): `50102` reused on `VRF-HR` and `VRF-DEVOPS`
- `CROSS_TENANT_RT_OVERLAP` (`1`): `VRF-FINANCE` exports `65000:101` which is imported by `VRF-HR` without an authorized policy

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — Full RD, L3VNI, and RT isolation (only explicitly authorized shared-service leaks present) |
| `1` | `WARN` — Zero isolation failures, but `POLICY_WARNING` present |
| `2` | `FAIL` or `ERROR` — Any `DUPLICATE_RD`, `DUPLICATE_L3VNI`, `MISSING_L3VNI`, `MISSING_RT`, `CROSS_TENANT_RT_OVERLAP`, or malformed input |

## Practical Engineering Interpretation

1. **L3VNI Reuse Breaks Data-Plane Segmentation:** Even if control-plane RTs are distinct, assigning the same `vni 50102` to `VRF-HR` and `VRF-DEVOPS` causes receiving VTEPs to decapsulate VXLAN packets into the wrong VRF routing table.
2. **Authorized Leaks Must Be Explicit and Asymmetric-Aware:** In EVPN shared-service designs, permitting `VRF-FINANCE` to import `65000:900` without an explicit return path (`65000:101` into `VRF-SHARED-SVC`)—or accidentally permitting `VRF-HR` to import `65000:101`—violates zero-trust tenant boundaries.
