# ACI DN Hierarchy & Relationship (`tDn`) Validator Lab

> **Simulated evidence · Device tested: 0:** All MIT objects, `dn`/`rn` hierarchies, and `tDn` target references are synthetic offline fixtures.

## Objective

Verify structural and referential integrity across Cisco ACI Managed Object trees before deploying tenant or policy changes:

- **`dn` / `rn` Hierarchy Integrity**: Confirms trailing `rn` matches `dn`, nested child DNs match their parent MO, `rn` prefixes match their MIT class, and no orphan MOs exist without a parent
- **Duplicate DN Detection**: Flags colliding DNs across exported MIT snapshots
- **Target Reference (`tDn`) Resolution**: Verifies `fvRsCtx` (`fvCtx`), `fvRsBd` (`fvBD`), `fvRsDomAtt` (`physDomP` / `vmmDomP` / `l3extDomP` / `fcDomP`), `fvRsProv` (`vzBrCP`), and `fvRsCons` (`vzBrCP`)
- **Contradiction Detection**: Flags `state: "formed"` when the target `tDn` is missing or wrong class, and warns on unintended non-`common` cross-tenant `fvRsCtx` / `fvRsBd` references

## Files

- `validate_dn_relations.py` — Offline ACI DN & `tDn` relationship validator CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic EuroForge `TEN-PRODUCTION` policy graph (`BD-WEB-101`, `EPG-WEB`, `EPG-APP`, `CON-WEB-TO-APP`)
- `test_dn_relations.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering notes

## Input Schema

Accepts either standard APIC `imdata` trees or a flat `managed_objects` list:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `imdata` | `array[object]` | Alternative | Standard APIC MIT JSON list `{<moClass>: {"attributes": {"dn", "rn"?, "tDn"?, "state"?}, "children"?: [...]}}` |
| `managed_objects` | `array[object]` | Alternative | Flat list of `{class, dn, rn?, tDn?, state?}` |
| `require_uni_root` | `boolean` | No | If `true`, requires explicit `polUni` (`uni`) root MO in snapshot (default `false`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -m unittest discover -s labs/aci-dn-relationship-validator -v
python labs/aci-dn-relationship-validator/validate_dn_relations.py --input labs/aci-dn-relationship-validator/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -m unittest discover -s labs/aci-dn-relationship-validator -v
PYTHONDONTWRITEBYTECODE=1 python3 labs/aci-dn-relationship-validator/validate_dn_relations.py --input labs/aci-dn-relationship-validator/sample_input.json
```

## Expected Output (`Simulated evidence · Device tested: 0`)

Running `validate_dn_relations.py` against `sample_input.json` returns `"status": "PASS"` (exit code `0`):

- `total_mos_validated: 18`, `unique_dns: 18`, `orphan_mo_count: 0`
- `relationships_checked: 7`, `dangling_or_broken_relationships: 0`
- `findings: []`

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All DN/RN hierarchies valid and all `tDn` references resolved |
| `1` | `WARN` — Non-fatal warnings (e.g., cross-non-common tenant BD/VRF reference) |
| `2` | `FAIL` or `ERROR` — Orphan MOs, dangling `tDn`, wrong target class, duplicate DN, or invalid input |

## Practical Engineering Interpretation

1. **Dangling `tDn` Objects Fail Silently in Partial Migrations:** Exporting a tenant without its target `physDomP` / `vmmDomP` or `common` VRF/BD produces `missing-target` faults (`F0467` / `F0479`) and drops traffic until the target object exists.
2. **Never Trust `state` Without Verifying the Target:** Checking both relationship `state` and actual target MO presence catches stale cached exports and wrong-class `tDn` typos before import.
