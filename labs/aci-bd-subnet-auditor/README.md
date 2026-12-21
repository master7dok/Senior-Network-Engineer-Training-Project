# Cisco ACI Bridge Domain & Subnet Scope Auditor Lab

> **Simulated evidence (Device tested: 0):** Bridge Domain (`fvBD`) forwarding flags, `fvSubnet` gateways/scopes, and shared-service expectations are synthetic offline fixtures modeling `DC-ALPHA-EUROFORGE`.

## Objective

Audit Cisco ACI Bridge Domain forwarding flags (`unicastRouting`, `unkMacUcastAct`, `arpFlood`, `limitIpLearnToSubnet`) and `fvSubnet` scopes (`private`, `public`, `shared`) to catch forwarding, routing, and security misconfigurations:

1. **Overlapping CIDRs:** Detect overlapping `fvSubnet` networks within the same VRF (`OVERLAPPING_SUBNET_IN_VRF`) and across shared-service VRFs (`SHARED_SUBNET_OVERLAP`).
2. **Routing & Proxy Mismatches:** Flag `unicastRouting=false` when `fvSubnet` gateways exist (`UNICAST_ROUTING_DISABLED_WITH_GATEWAY`) or when `unkMacUcastAct="proxy"` is configured (`PROXY_WITHOUT_UNICAST_ROUTING`).
3. **Scope & L3Out / Shared-Service Gaps:** Flag mutually exclusive `private` + `public` scopes (`CONTRADICTORY_SUBNET_SCOPE`), L3Out-attached BDs lacking `public` subnets (`L3OUT_WITH_PRIVATE_ONLY_SUBNET`), and missing `shared` scopes on expected cross-VRF shared services (`SHARED_SERVICE_LEAK_GAP`).
4. **Security & BUM Hygiene:** Warn on `limitIpLearnToSubnet=false` (`UNBOUNDED_IP_LEARNING`) and `arpFlood=true` on routed BDs (`ARP_FLOOD_ON_ROUTED_BD`), and fail closed (`INSUFFICIENT_EVIDENCE`) on `null` flags or missing subnet telemetry.

## Files

- `audit_bd_subnets.py` — Offline BD & `fvSubnet` scope auditor (Python 3.11+ stdlib only)
- `sample_input.json` — EuroForge `DC-ALPHA` synthetic fixture (`TEN-PRODUCTION`, `TEN-SHARED`, `TEN-DEVELOPMENT`)
- `test_bd_subnets.py` — Unit tests (`unittest`, 10 test cases)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric` | `string` | No | Fabric name (default `"DC-ALPHA-EUROFORGE"`) |
| `bridge_domains` | `object[]` | Yes | Array of `fvBD` records (`tenant`, `name`, `vrf`, `unicastRouting`, `unkMacUcastAct`, `arpFlood`, `limitIpLearnToSubnet`, `associated_l3outs`, `subnets`) |
| `shared_service_expectations` | `object[]` | No | Expected cross-VRF shared subnets (`consumer_vrf`, `provider_bd`, `provider_cidr`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/aci-bd-subnet-auditor -v
python -B labs/aci-bd-subnet-auditor/audit_bd_subnets.py --input labs/aci-bd-subnet-auditor/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/aci-bd-subnet-auditor -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/aci-bd-subnet-auditor/audit_bd_subnets.py --input labs/aci-bd-subnet-auditor/sample_input.json
```

## Expected / Documented Output (`Simulated evidence · Device tested: 0`)

Running `audit_bd_subnets.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `bridge_domains_audited`: `5` (`BD-WEB-101`: `PASS`, `BD-APP-102`: `FAIL`, `BD-DB-103`: `WARN`, `BD-SHARED-DNS-AD`: `PASS`, `BD-DEV-201`: `INSUFFICIENT_EVIDENCE`)
- `fail_findings`: `4` (`PROXY_WITHOUT_UNICAST_ROUTING`, `UNICAST_ROUTING_DISABLED_WITH_GATEWAY`, `OVERLAPPING_SUBNET_IN_VRF`, `SHARED_SERVICE_LEAK_GAP`)
- `warn_findings`: `1` (`UNBOUNDED_IP_LEARNING` on `BD-DB-103`)
- `overlapping_subnet_count`: `1` (`10.102.1.1/24` vs `10.102.1.129/25` in `VRF-PROD`)
- `shared_service_leak_gap_count`: `1` (`TEN-SHARED/BD-SHARED-DNS-AD` `10.90.0.1/24` lacks `shared` scope for `VRF-DEV`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All BDs and subnets pass with complete telemetry |
| `1` | `WARN` — Non-fatal warnings (`UNBOUNDED_IP_LEARNING`, `ARP_FLOOD_ON_ROUTED_BD`) or `INSUFFICIENT_EVIDENCE` |
| `2` | `FAIL` or `ERROR` — Any overlapping CIDR, routing/gateway conflict, shared-service gap, or malformed input |

## Practical Engineering Interpretation

1. **`unicastRouting` Gateways & Proxy:** Disabling `unicastRouting` suppresses pervasive SVI creation and breaks `unkMacUcastAct="proxy"` L3 COOP lookups.
2. **Subnet Scope Precision:** `public` advertises the BD subnet out L3Outs, `private` keeps it VRF-internal, and `shared` enables cross-VRF route leaking; `private` and `public` are mutually exclusive.
3. **Endpoint Learning Guardrails:** Keeping `limitIpLearnToSubnet=true` prevents rogue or misconfigured secondary IPs from polluting the leaf EPM and Spine COOP tables.
