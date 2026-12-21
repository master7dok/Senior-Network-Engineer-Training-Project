# Cisco ACI EPG Static Binding Validator Lab

> **Simulated evidence (Device tested: 0):** Fabric nodes, VLAN pools, domains, interface paths, and `fvRsPathAtt` bindings are synthetic offline fixtures modeling `DC-ALPHA-EUROFORGE`.

## Objective

Validate Cisco ACI EPG static path bindings (`fvRsPathAtt`) across vPC, port-channel (PC), and single-access leaf ports before deploying or troubleshooting fabric changes:

1. **Path & Topology Verification:** Verify `tDn` existence, leaf role (rejecting spines), vPC dual-node peer-group alignment, and non-vPC single-node bounds.
2. **Access Policy Chain & `Fault F0467`:** Validate `EPG (fvRsDomAtt) -> Domain -> Static VLAN Pool -> AEP -> Path`, catching missing domain associations, out-of-pool VLAN encapsulations, and dynamic pools erroneously used for static `fvRsPathAtt` bindings.
3. **Encap & Leaf Conflicts:** Detect `SAME_PATH_ENCAP_CONFLICT`, `SAME_LEAF_ENCAP_CONFLICT` (unless `port_local_vlan` scope is enabled), `MULTIPLE_UNTAGGED_ON_PATH`, and `VPC_ASYMMETRIC_BINDING`.
4. **Fail-Closed Evidence Checking:** Separate concrete `FAULT_F0467` / `CONFLICT` errors from `INSUFFICIENT_EVIDENCE` when AEP, domain, or vPC peer telemetry is `null` or contradictory.

## Files

- `validate_epg_bindings.py` — Offline EPG static binding & `Fault F0467` validator (Python 3.11+ stdlib only)
- `sample_input.json` — EuroForge `DC-ALPHA` synthetic fixture (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `Node 111..114`)
- `test_epg_bindings.py` — Unit tests (`unittest`, 9 test cases)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric` | `string` | No | Fabric name (default `"DC-ALPHA-EUROFORGE"`) |
| `nodes` | `object[]` | Yes | Leaf/spine inventory (`node_id`, `role`, `vpc_peer_group`, `port_local_vlan`) |
| `vlan_pools` | `object[]` | No | VLAN pools (`pool_id`, `allocation_mode`: `"static"` \| `"dynamic"`, `ranges`) |
| `domains` | `object[]` | No | Physical/VMM domains (`domain_id`, `domain_type`, `vlan_pool`, `aeps`) |
| `paths` | `object[]` | Yes | Fabric paths (`tDn`, `path_type`: `"vpc"` \| `"pc"` \| `"access"`, `nodes`, `interface`, `aep`, `port_local_vlan`) |
| `epg_bindings` | `object[]` | Yes | `fvRsPathAtt` records (`binding_id`, `tenant`, `ap`, `epg`, `epg_domains`, `tDn`, `encap`, `mode`, `instrImedcy`, `fault_code`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/aci-epg-binding-validator -v
python -B labs/aci-epg-binding-validator/validate_epg_bindings.py --input labs/aci-epg-binding-validator/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/aci-epg-binding-validator -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/aci-epg-binding-validator/validate_epg_bindings.py --input labs/aci-epg-binding-validator/sample_input.json
```

## Expected / Documented Output (`Simulated evidence · Device tested: 0`)

Running `validate_epg_bindings.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `bindings_evaluated`: `6`
- `verdict_counts`: `VALID: 1`, `FAULT_F0467: 2`, `CONFLICT: 2`, `INSUFFICIENT_EVIDENCE: 1`
- `fabric_conflict_count`: `1` (`SAME_LEAF_ENCAP_CONFLICT` on `Node 113` for `vlan-101` shared between `EPG-WEB` and `EPG-DEV-APP`)
- `FAULT_F0467` findings:
  - `BIND-ERP-F0467-OUT-OF-POOL`: `vlan-150` outside static pool `VP-PHYS-STATIC` (`101-120`, `201-210`)
  - `BIND-APP-DYN-POOL-F0467`: `vlan-1105` resides in dynamic pool `VP-VMM-DYN`, which cannot back static `fvRsPathAtt`
- `INSUFFICIENT_EVIDENCE`: `BIND-LEAF114-MISSING-AEP` (`paths[...eth1/12].aep` is `null`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All static bindings valid with zero conflicts or missing evidence |
| `1` | `WARN` — `INSUFFICIENT_EVIDENCE` or non-fatal warnings without conflicts/faults |
| `2` | `FAIL` or `ERROR` — Any `FAULT_F0467`, `CONFLICT`, contradiction, or malformed input |

## Practical Engineering Interpretation

1. **`Fault F0467` Root Causes:** Most `F0467` faults trace back to a broken link in the `fvRsPathAtt -> AEP -> Domain -> Static VLAN Pool` chain rather than a physical port issue.
2. **Leaf-Wide vs Per-Port VLAN Scope:** Unless per-port VLAN scope (`port_local_vlan`) is enabled, reusing the same VLAN ID on two different ports of the same leaf for different EPGs triggers an encapsulation conflict.
3. **vPC Symmetry:** Binding an EPG to a vPC `protpaths` on one leg and a single `paths` interface on one of the same vPC member leaves creates asymmetric forwarding and STP/LACP blackholing risks.
