# Multi-Site Tenant L3VNI & Stretched L2VNI Extension Auditor Lab

> **Simulated evidence (Device tested: 0):** Tenant policies, VRF/L3VNI attachments, and stretched L2VNI site states are synthetic offline fixtures modeling `MSD-EUROFORGE` (`ND-CLUSTER-01`).

## Objective

Audit VXLAN EVPN Multi-Site tenant extension consistency across `FAB-ALPHA`, `FAB-BETA`, and `FAB-GAMMA`:

- **L3VNI & VRF Parity:** Verify that `TENANT-ERP` (`50100`), `TENANT-OT-WMS` (`50200`), and `TENANT-SHARED` (`50900`) are deployed only on their `intended_sites`, with matching L3VNIs, BGW deployment, NVE `associate-vrf` attachment, and inter-site Route Target policies.
- **Stretched L2VNI Consistency:** Verify stretched L2VNI `10110` (`TENANT-ERP`) across intended sites for VRF binding, VLAN mapping, identical Anycast Gateway IP/MAC, ARP suppression parity, and BGW `multisite ingress-replication`.
- **Boundary & Collision Detection:** Detect unintended site extensions (e.g., `TENANT-OT-WMS` leaking into `FAB-GAMMA`), cross-tenant VNI collisions, duplicate per-site RDs, and incomplete site telemetry (`INSUFFICIENT_EVIDENCE`).

## Files

- `audit_tenant_extension.py` — Offline multi-site tenant extension auditor CLI (Python 3.11+ stdlib only)
- `sample_input.json` — EuroForge synthetic fixture with `TENANT-ERP` (L2VNI `10110` MAC/IR drift), `TENANT-OT-WMS` (unintended `FAB-GAMMA` deployment + missing NVE attachment), and healthy `TENANT-SHARED`
- `test_tenant_extension.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `msd_fabric` | `string` | No | MSD fabric name (default `"MSD-EUROFORGE"`) |
| `ndfc_cluster` | `string` | No | Nexus Dashboard cluster ID (default `"ND-CLUSTER-01"`) |
| `member_sites` | `string[]` | Yes | Non-empty array of child site IDs |
| `tenants` | `object[]` | Yes | Non-empty array of tenant extension definitions |

Each object in `tenants[]`:

| Field | Type | Description |
| --- | --- | --- |
| `tenant` | `string` | Unique tenant name |
| `vrf_name` | `string` | VRF name |
| `expected_l3vni` | `integer` | Expected L3VNI (`1..16777215`) |
| `intended_sites` | `string[]` | Allowed member sites for this tenant |
| `expected_inter_site_rts` | `string[]` | Required inter-site Route Targets |
| `stretched_l2vnis` | `object[]` | Optional list of stretched L2VNI policies (`l2vni`, `vlan_id`, `intended_sites`, `expected_anycast_gw_ip`, `expected_anycast_gw_mac`, `require_multisite_ir`) |
| `site_deployments` | `object` | Per-site observed VRF, L3VNI, NVE, RT, and `l2vnis` state map |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/multisite-tenant-extension -v
python -B labs/multisite-tenant-extension/audit_tenant_extension.py --input labs/multisite-tenant-extension/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/multisite-tenant-extension -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/multisite-tenant-extension/audit_tenant_extension.py --input labs/multisite-tenant-extension/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `audit_tenant_extension.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `tenants_audited`: `3`
- `TENANT-ERP`: `DRIFTED` (`FAB-BETA` L2VNI `10110` has `ANYCAST_GW_MAC_MISMATCH` `2020.0000.00bb` != `20:20:00:00:00:aa` and `MULTISITE_IR_DISABLED`)
- `TENANT-OT-WMS`: `DRIFTED` (`NVE_L3VNI_UNATTACHED` on `FAB-BETA` and `UNINTENDED_SITE_EXTENSION` on `FAB-GAMMA`)
- `TENANT-SHARED`: `ALIGNED` across `FAB-ALPHA`, `FAB-BETA`, and `FAB-GAMMA`

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All tenants and stretched L2VNIs aligned with zero findings |
| `1` | `WARN` — Non-blocking drift (`L2VNI_VLAN_DRIFT`, `DUPLICATE_SITE_RD`, `ARP_SUPPRESSION_DRIFT`) or `INSUFFICIENT_EVIDENCE` without hard failures |
| `2` | `FAIL` or `ERROR` — Hard tenant/L2VNI drift, unintended site extension, VNI collision, or malformed input |

## Practical Engineering Interpretation

1. **Distributed Anycast Gateway Must Be Identical Everywhere:** Mismatched `fabric forwarding anycast-gateway-mac` or gateway IP across stretched sites causes intermittent ARP/ND blackholing and asymmetric L3/L2 transitions as workloads move or communicate across sites.
2. **Enforce Scope Boundaries Explicitly:** Extending an OT/WMS tenant VRF onto an unintended site (`FAB-GAMMA`) breaks segmentation even when underlay and BGP EVPN appear healthy.
