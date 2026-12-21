# Cisco ACI 3-Layer Configuration Drift & Fault-Override Lab

> **Simulated evidence (Device tested: 0):** All MIT JSON models, APIC snapshots, leaf concrete operational states, and `faultInst` objects are synthetic offline fixtures modeling `DC-ALPHA-ACI` / `TEN-PRODUCTION`.

## Objective

Reconcile three distinct ACI policy and hardware realization planes per Managed Object (`dn`) rather than trusting APIC configuration alone:

1. **Intended MIT Model** (`intended_mit`) — Desired GitOps/NDO state and `expected_nodes`
2. **APIC Snapshot** (`apic_snapshot`) — Current controller MIT attributes (`mod_ts`, `uid`)
3. **Leaf Concrete State** (`leaf_concrete_state`) — Hardware deployment (`deployed`), operational status (`oper_state`), encapsulation (`encap`), and concrete attributes on each Leaf
4. **Active `faultInst` Overrides** (`faults`) — Controller/leaf deployment faults (`F0467`, `F1543`) on the DN or child paths

Detects:
- **`MANUAL_APIC_EDIT`** / **`MISSING_FROM_APIC`** / **`UNMANAGED_APIC_OBJECT`**
- **`UNDEPLOYED_ON_LEAF`** (APIC matches intent, yet `Node 112` has `deployed=false`)
- **`CONCRETE_OPER_DRIFT`** (concrete encap or leaf attributes diverge from intent)
- **`FAULT_INST_OVERRIDE`** (active critical/major `faultInst` such as `F0467` invalid-path invalidating an otherwise clean APIC snapshot)

## Files

- `detect_aci_drift.py` — Offline 3-layer ACI drift & fault-override detector (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic `TEN-PRODUCTION` fixture with clean `EPG-WEB`, manually edited `BD-BD-WEB-101`, undeployed `EPG-DB` on `Node 112`, `F0467` fault override on `EPG-ERP-MFG`, and unmanaged `CON-TEMP-BYPASS`
- `test_aci_drift.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Fabric identifier (default `"DC-ALPHA-ACI"`) |
| `intended_mit` | `object[]` | Yes | Desired MOs (`dn`, `mo_class`, `attributes`, `expected_nodes`) |
| `apic_snapshot` | `object[]` | Yes | APIC MIT MOs (`dn`, `mo_class`, `attributes`, `mod_ts`, `uid`) |
| `leaf_concrete_state` | `object[]` | Yes | Per-node leaf state (`dn`, `node_id`, `deployed`, `oper_state`, `encap`, `attributes`) |
| `faults` | `object[]` | No | Active `faultInst` items (`code`, `dn`, `severity`, `cause`, `descr`, `ack`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/aci-config-drift -v
python -B labs/aci-config-drift/detect_aci_drift.py --input labs/aci-config-drift/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/aci-config-drift -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/aci-config-drift/detect_aci_drift.py --input labs/aci-config-drift/sample_input.json
```

## Expected / Documented Output (`Simulated evidence · Device tested: 0`)

Running `detect_aci_drift.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `intended_objects`: `4`, `apic_objects`: `5`, `unmanaged_apic_objects`: `1` (`brc-CON-TEMP-BYPASS`)
- `clean_aligned_count`: `1` (`EPG-WEB`)
- `BD-BD-WEB-101`: `MANUAL_APIC_EDIT` (`unkMacUcastAct: flood`, `arpFlood: yes` modified out-of-band)
- `EPG-DB`: `UNDEPLOYED_ON_LEAF` (`Node 112` `deployed=false`, `oper_state=down`)
- `EPG-ERP-MFG`: `FAULT_INST_OVERRIDE` (`F0467` `port-config-failure` on `vlan-104`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All 3 layers aligned with zero unmanaged MOs and zero active faults |
| `1` | `WARN` — Only minor or acknowledged faults present |
| `2` | `FAIL` or `ERROR` — Manual APIC edits, missing/unmanaged MOs, undeployed leaf objects, concrete drift, or critical/major `faultInst` overrides |

## Practical Engineering Interpretation

1. **APIC Policy Acceptance != Leaf Hardware Programming:** APIC frequently accepts an `fvAEPg` or `rspathAtt` commit into the MIT even when the AEP, Physical Domain, or VLAN Pool lacks the encapsulation (`F0467`). Diffing only `intended_mit` vs `apic_snapshot` produces a false green.
2. **Track Unmanaged Out-of-Band Objects:** Temporary bypass contracts (`CON-TEMP-BYPASS`) created in APIC GUI during incidents bypass GitOps and permanently weaken tenant microsegmentation if not flagged.
