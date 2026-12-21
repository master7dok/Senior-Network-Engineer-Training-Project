# Cisco ACI L3Out Routing, Route-Control & Return-Path Auditor Lab

> **Simulated evidence (Device tested: 0):** All L3Out node/interface profiles, BGP/OSPF peerings, Bridge Domain subnets, and return-path probes are synthetic offline fixtures modeling `TEN-PRODUCTION` / `VRF-PROD`.

## Objective

Audit Cisco ACI L3Out connectivity (`L3OUT-WAN-BGP`, `L3OUT-FW-OSPF`) across Border Leaves `Node 115/116` to catch production outages before deployment:

1. **Logical Node & Interface Profiles** — Validates `l3extLNodeP`, router IDs, `l3extRsL3DomAtt`, `l3extLIfP` node alignment, and interface MTU vs peer MTU parity.
2. **BGP / OSPF Peering & BFD Health** — Verifies BGP `Established` / OSPF `Full` states, ASN/area configuration, BFD enablement, and dual border leaf prefix advertisement symmetry.
3. **BD -> L3Out & Public Subnet Scope** — Flags Bridge Domains associated to an L3Out whose subnets remain `private` (`BD_SUBNET_NOT_PUBLIC`), and warns on orphan `public` BDs.
4. **Transit Loop & `0.0.0.0/0` Export Trap** — Detects `export-rtctrl` on `0.0.0.0/0` / `::/0`, `default_route_originate`, empty `import-rtctrl` prefixes, and multi-L3Out transit re-advertisement risk.
5. **Return-Path Symmetry** — Flags asymmetric egress/ingress L3Out paths risking stateful firewall RPF or asymmetric session drops.

## Files

- `audit_l3out_routing.py` — Offline ACI L3Out routing auditor CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic `TEN-PRODUCTION` fixture containing a `0.0.0.0/0` `export-rtctrl` trap, `MTU 9000` vs `1500` OSPF mismatch, `BD-ERP-104` private subnet trap, and asymmetric return path
- `test_l3out_routing.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `tenant` | `string` | Yes | ACI tenant name (e.g., `"TEN-PRODUCTION"`) |
| `vrf` | `string` | Yes | Target VRF (`"VRF-PROD"`) |
| `l3outs` | `object[]` | Yes | L3Outs with `logical_node_profiles`, `logical_interface_profiles`, `peers`, `export_route_control`, `import_route_control`, `external_epgs` |
| `bridge_domains` | `object[]` | Yes | Bridge domains with `subnets[].scope` and `associated_l3outs` |
| `return_path_probes` | `object[]` | No | Synthetic egress vs ingress path probes per BD/destination |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/aci-l3out-routing -v
python -B labs/aci-l3out-routing/audit_l3out_routing.py --input labs/aci-l3out-routing/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/aci-l3out-routing -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/aci-l3out-routing/audit_l3out_routing.py --input labs/aci-l3out-routing/sample_input.json
```

## Expected / Documented Output (`Simulated evidence · Device tested: 0`)

Running `audit_l3out_routing.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `DEFAULT_ROUTE_EXPORT_TRAP`: `EXTEPG-CORP-WAN` sets `export-rtctrl` on `0.0.0.0/0`
- `BORDER_ADVERTISEMENT_ASYMMETRY`: `L3OUT-WAN-BGP` advertises `2` prefixes on `Node 115` vs `0` on `Node 116`
- `INTERFACE_MTU_MISMATCH`: `L3OUT-FW-OSPF` `Node 115` `Eth1/45` MTU `9000` vs peer MTU `1500`
- `PEERING_DOWN`: `FW-ALPHA-HA` OSPF neighbor stuck in `Init`
- `BD_SUBNET_NOT_PUBLIC`: `BD-ERP-104` associated to `L3OUT-WAN-BGP` without `public` subnet scope
- `ASYMMETRIC_RETURN_PATH`: `BD-WEB-101 -> 172.16.20.0/24` egresses `L3OUT-WAN-BGP` and returns via `L3OUT-FW-OSPF`

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All L3Out peerings up, BD scopes aligned, zero transit traps, symmetric paths |
| `1` | `WARN` — Non-critical warnings only (e.g., BFD disabled, single border leaf, orphan public BD) |
| `2` | `FAIL` or `ERROR` — Any `CRITICAL`/`HIGH` routing risk or invalid input |

## Practical Engineering Interpretation

1. **Never Mix Up `import-security` and `export-rtctrl` on `0.0.0.0/0`:** Checking `Export Route Control` on a `0.0.0.0/0` External EPG subnet instructs the Border Leaf to advertise external routes back out that L3Out—if a second L3Out exists in `VRF-PROD`, ACI becomes an unintended WAN transit fabric.
2. **Three-Way BD Advertisement Lock:** For an ACI Bridge Domain subnet to appear on `WAN-RTR-01/02`, all three must align: BD `unicastRoute`, BD subnet `public` scope, and BD `fvRsBDToOut` association matching the L3Out's export route-control policy.
