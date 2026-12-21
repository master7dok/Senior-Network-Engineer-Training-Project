# Cisco ACI External EPG (`l3extInstP`) LPM & Shadow Classifier Lab

> **Simulated evidence (Device tested: 0):** All External EPGs (`l3extInstP`), subnets (`l3extSubnet`), contracts (`vzBrCP`), and traffic flows are synthetic offline fixtures modeling `TEN-PRODUCTION` / `L3OUT-WAN-BGP`.

## Objective

Model Cisco ACI External EPG (`l3extInstP`) longest-prefix-match (LPM) security classification and expose common L3Out policy traps:

1. **Separate Security vs. Route-Control Flags** — Only `l3extSubnet` entries with `import-security` (*External Subnets for the External EPG*) assign a `pcTag` for traffic classification. Subnets configured solely with `export-rtctrl` or `import-rtctrl` never classify data-plane packets.
2. **Longest Prefix Match (`0.0.0.0/0` vs. `/25`) Shadowing** — Detect when a more-specific `/25` in another `l3extInstP` overrides `0.0.0.0/0`, or when a `/25` omits `import-security` and silently falls back into `0.0.0.0/0`.
3. **Duplicate `import-security` Prefix Detection** — Catch identical CIDRs configured across two External EPGs within the same VRF (`AMBIGUOUS_DUPLICATE_PREFIX`).
4. **Contract Enforcement Verification** — Verify the winning `l3extInstP` holds a valid consumer/provider contract (`CON-WAN-TO-WEB`, `CON-PARTNER-TO-ERP`) with `target_epg`.

## Files

- `classify_external_epg.py` — Offline ACI External EPG LPM classifier & shadow auditor (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic `L3OUT-WAN-BGP` fixture covering permitted LPM, `/25` shadow override against `0.0.0.0/0`, `export-rtctrl`-only fallback, and missing contract drop
- `test_external_epg.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `tenant` | `string` | Yes | Tenant name (`"TEN-PRODUCTION"`) |
| `vrf` | `string` | Yes | VRF name (`"VRF-PROD"`) |
| `l3out` | `string` | Yes | L3Out name (`"L3OUT-WAN-BGP"`) |
| `external_epgs` | `object[]` | Yes | `l3extInstP` definitions (`name`, `subnets[].cidr`, `subnets[].scopes`, `consumed_contracts`, `provided_contracts`) |
| `contracts` | `object[]` | No | Optional contract registry (`name`, `scope`, `consumers`, `providers`, `filters`) |
| `test_flows` | `object[]` | Yes | Test flows (`flow_id`, `src_ip`, `dst_ip`, `direction`, `target_epg`, `expected_ext_epg`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/aci-external-epg-classifier -v
python -B labs/aci-external-epg-classifier/classify_external_epg.py --input labs/aci-external-epg-classifier/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/aci-external-epg-classifier -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/aci-external-epg-classifier/classify_external_epg.py --input labs/aci-external-epg-classifier/sample_input.json
```

## Expected / Documented Output (`Simulated evidence · Device tested: 0`)

Running `classify_external_epg.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `FLOW-01-WAN-WEB` (`172.16.5.20`): `PERMIT` -> `EXTEPG-CORP-WAN` (`172.16.0.0/12`, `CON-WAN-TO-WEB`)
- `FLOW-02-SHADOW-OVERRIDE` (`172.16.10.50`): `SHADOW_OVERRIDE_MISMATCH` -> LPM matched `EXTEPG-PARTNER-DMZ` (`172.16.10.0/25`) instead of expected `EXTEPG-CORP-WAN`
- `FLOW-03-RTCTRL-FALLBACK` (`172.16.20.15`): `SHADOW_OVERRIDE_MISMATCH` -> `172.16.20.0/25` only has `export-rtctrl` (missing `import-security`), so traffic fell back to `EXTEPG-CORP-WAN` (`0.0.0.0/0`)
- `FLOW-04-MISSING-CONTRACT` (`172.16.30.12`): `DENY_MISSING_CONTRACT` -> `EXTEPG-TEMP-UNTRUSTED` has no contract to `EPG-WEB`

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All flows classified to expected `l3extInstP` with valid contracts and zero warnings |
| `1` | `WARN` — Shadow overlaps or unused route-control warnings with all flows permitted as expected |
| `2` | `FAIL` or `ERROR` — Unclassified drops, duplicate prefixes, missing contracts, shadow mismatches, or invalid input |

## Practical Engineering Interpretation

1. **The `import-security` Checkbox Trap:** Adding `172.16.20.0/25` with only `Export Route Control` (`export-rtctrl`) does **not** create an ACT/TCAM `pcTag` classification entry on Border Leaves `Node 115/116`. Packets silently match `0.0.0.0/0` in another External EPG or drop in an enforced VRF.
2. **Never Share `0.0.0.0/0` Blindly Across External EPGs:** Because `l3extInstP` classification is per-VRF LPM across all L3Outs in `VRF-PROD`, overlapping `0.0.0.0/0` and `/25` prefixes across `EXTEPG-*` objects changes contract enforcement dynamically whenever a more-specific subnet is added.
