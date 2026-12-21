# ACI VLAN Pool & Encapsulation Auditor Lab

> **Simulated evidence · Device tested: 0:** All VLAN pools, domain bindings, and EPG encapsulations are synthetic offline fixtures based on EuroForge ACI policies.

## Objective

Audit Cisco ACI VLAN pools (`fvnsVlanInstP` / `fvnsEncapBlk`) and EPG encapsulations before binding physical, VMM, or L3Out domains:

- **Static vs Dynamic Allocation Hygiene**: Validates pool and block allocation modes (`static` vs `dynamic`) against EPG binding modes (`static` path vs `dynamic` VMM)
- **Overlap Detection**: Detects intra-pool range overlaps, cross-pool overlaps within the same domain, and cross-pool overlaps across distinct domains
- **Infra VLAN Collision Prevention**: Flags any pool block or EPG encapsulation colliding with the fabric Infra VLAN (`3967` default)
- **Boundary & Range Integrity**: Rejects out-of-range (`< 1` or `> 4094`) and inverted (`from_vlan > to_vlan`) VLAN blocks, and warns on edge VLANs `1` / `4094`
- **Encapsulation Membership**: Verifies every EPG VLAN belongs to a pool bound to the EPG's target domain

## Files

- `audit_vlan_pools.py` — Offline ACI VLAN pool & encapsulation auditor CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic EuroForge `VP-PHYS-STATIC`, `VP-VMM-DYN`, and `VP-L3OUT-STATIC` baseline
- `test_vlan_pools.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering notes

## Input Schema

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `infra_vlan` | `integer (1..4094)` | No | Fabric Infra VLAN (default `3967`) |
| `disallow_cross_domain_overlap` | `boolean` | No | If `true`, overlapping ranges across distinct domains return `FAIL` instead of `WARN` (default `false`) |
| `vlan_pools` | `array[object]` | Yes | Non-empty list of `{pool_name, alloc_mode: "static"\|"dynamic", domains: [...], ranges: [{from_vlan, to_vlan, alloc_mode?}]}` |
| `epg_encaps` | `array[object]` | No | List of `{epg, domain, vlan, binding_mode: "static"\|"dynamic"}` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -m unittest discover -s labs/aci-vlan-pool-auditor -v
python labs/aci-vlan-pool-auditor/audit_vlan_pools.py --input labs/aci-vlan-pool-auditor/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -m unittest discover -s labs/aci-vlan-pool-auditor -v
PYTHONDONTWRITEBYTECODE=1 python3 labs/aci-vlan-pool-auditor/audit_vlan_pools.py --input labs/aci-vlan-pool-auditor/sample_input.json
```

## Expected Output (`Simulated evidence · Device tested: 0`)

Running `audit_vlan_pools.py` against `sample_input.json` returns `"status": "PASS"` (exit code `0`):

- `infra_vlan: 3967`, `pool_count: 3`, `domain_count: 3`
- `encaps_checked: 4`, `encaps_valid: 4`
- `findings: []`

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All VLAN pools valid, disjoint, clear of Infra VLAN `3967`, and all encapsulations matched |
| `1` | `WARN` — Mixed block mode, edge VLAN `1`/`4094`, or cross-distinct-domain overlap (non-strict) |
| `2` | `FAIL` or `ERROR` — Shared-domain overlap, Infra VLAN collision, out-of-range VLAN, missing encap, or invalid input |

## Practical Engineering Interpretation

1. **Static Path Bindings Fail on Dynamic Pools (and Vice Versa):** Binding an EPG static port (`fvRsPathAtt`) with a VLAN residing only in a `dynamic` pool—or attaching VMM port-groups to a `static` pool—triggers deployment faults (`F0467` / `invalid-vlan`).
2. **Avoid Cross-Domain Overlap on Shared Leaves:** Even when two VLAN pools serve different domains, attaching both domains via AEPs to the same leaf creates hardware encap ambiguity unless per-port VLAN scope is explicitly enforced.
