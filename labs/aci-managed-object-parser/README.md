# ACI Managed Object (`imdata`) Parser, Pagination & Fault Correlator Lab

> **Simulated evidence · Device tested: 0:** All APIC REST `imdata` payloads, MIT trees, and `faultInst` objects are synthetic offline fixtures based on EuroForge ACI policy models.

## Objective

Safely parse APIC Management Information Tree (MIT) JSON responses (`imdata`) without falling into silent pagination truncation or unlinked fault blindness:

- **Core Policy Extraction**: Recursively extracts `fvTenant`, `fvCtx`, `fvBD`, `fvAp`, `fvAEPg`, `vzBrCP`, and `l3extOut` from nested or flat `imdata` responses
- **Pagination Completeness Verification**: Compares APIC `totalCount` against received top-level objects, validates multi-page sequence continuity, and flags truncated or contradictory responses
- **`faultInst` Correlation**: Extracts active and cleared `faultInst` objects, strips `/fault-F...` suffixes to identify the affected Managed Object DN and Tenant, and verifies whether the parent MO is present in the snapshot

## Files

- `parse_aci_mo.py` — Offline APIC MIT `imdata` parser & fault correlator CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic EuroForge `TEN-PRODUCTION` & `TEN-SHARED` MIT export with cleared `F0467`
- `test_aci_mo.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering notes

## Input Schema

Supports either a single-page APIC REST response or a paginated export bundle:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `totalCount` | `integer \| numeric string` | Yes (single-page) | Total matching MIT objects reported by APIC |
| `imdata` | `array[object]` | Yes (single-page) | List of `{<moClass>: {"attributes": {...}, "children"?: [...]}}` |
| `pages` | `array[object]` | Alternative | List of `{page, totalCount, imdata}` for paginated exports |
| `strict_pagination` | `boolean` | No | When `true` (default), incomplete pagination returns `FAIL`; when `false`, `WARN` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -m unittest discover -s labs/aci-managed-object-parser -v
python labs/aci-managed-object-parser/parse_aci_mo.py --input labs/aci-managed-object-parser/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -m unittest discover -s labs/aci-managed-object-parser -v
PYTHONDONTWRITEBYTECODE=1 python3 labs/aci-managed-object-parser/parse_aci_mo.py --input labs/aci-managed-object-parser/sample_input.json
```

## Expected Output (`Simulated evidence · Device tested: 0`)

Running `parse_aci_mo.py` against `sample_input.json` returns `"status": "PASS"` (exit code `0`):

- `pagination_complete: true` (`7` top-level objects matching `totalCount: "7"`, `14` total MOs indexed recursively)
- `class_counts`: `fvTenant: 1`, `fvCtx: 2`, `fvBD: 3`, `fvAp: 2`, `fvAEPg: 3`, `vzBrCP: 2`, `l3extOut: 1`
- `fault_summary`: `total_faults: 1`, `active_faults: 0` (cleared `F0467` correlated to `uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — Pagination complete and zero active faults |
| `1` | `WARN` — Active minor/warning faults or non-strict pagination truncation |
| `2` | `FAIL` or `ERROR` — Active critical/major faults, strict pagination truncation, page gaps, or invalid JSON |

## Practical Engineering Interpretation

1. **Always Check `totalCount` vs `len(imdata)`:** APIC REST API queries with `page-size` silently return a partial subset while `totalCount` holds the full match count. Automations that skip this check miss tenants, EPGs, or contracts during audits.
2. **Cleared Faults Still Appear in Queries:** Filtering `faultInst` without checking `lc` (`raised` vs `cleared`) and `severity` triggers false alarms on historical events.
