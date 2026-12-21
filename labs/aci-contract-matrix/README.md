# Cisco ACI Contract Policy Matrix Evaluator Lab

> **Simulated evidence (Device tested: 0):** VRFs (`fvCtx`), EPGs (`fvAEPg` / `l3extInstP`), contracts (`vzBrCP`), subjects (`vzSubj`), filters (`vzFilter`), and flow queries are synthetic offline fixtures modeling `DC-ALPHA-EUROFORGE`.

## Objective

Evaluate consumer-to-provider Cisco ACI contract policy authorization (`vzBrCP`) and distinguish concrete authorization from unsupported policy combinations and missing telemetry:

1. **VRF Enforcement & Preferred Group:** Evaluate `enforced` vs `unenforced` VRFs and `prefGrp` (`include` / `exclude`) membership.
2. **Contract Scopes:** Enforce `app-profile`, `context` (VRF), `tenant`, and `global` scope boundaries.
3. **Directionality & `reverseFilterPorts`:** Evaluate forward (`consumer -> provider`) and reverse (`provider -> consumer`) flows, including `apply_both_directions`, `reverse_filter_ports` port swapping, and TCP `established` (`est`) ACK/RST checks.
4. **Strict Verdict Separation & Reachability Disclaimer:** Return `POLICY_PERMITTED`, `POLICY_DENIED`, `UNSUPPORTED_COMBINATION`, or `INSUFFICIENT_EVIDENCE`, while explicitly warning that **`POLICY_PERMITTED` does NOT guarantee end-to-end reachability**.

## Files

- `evaluate_contract_matrix.py` — Offline ACI contract matrix evaluator (Python 3.11+ stdlib only)
- `sample_input.json` — EuroForge `DC-ALPHA` synthetic fixture (`VRF-PROD`, `VRF-DEV`, `VRF-SHARED`, `EXTEPG-CORP-WAN`)
- `test_contract_matrix.py` — Unit tests (`unittest`, 9 test cases)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric` | `string` | No | Fabric name (default `"DC-ALPHA-EUROFORGE"`) |
| `vrfs` | `object` | Yes | Map of VRF ID -> `{tenant, enforcement, pref_grp_enabled}` |
| `epgs` | `object` | Yes | Map of EPG/ExtEPg ID -> `{tenant, app_profile, vrf, pref_grp_member, is_l3out_extepg, consumes, provides}` |
| `filters` | `object` | Yes | Map of Filter name -> `{entries: [{name, proto, s_from_port, s_to_port, d_from_port, d_to_port, tcp_rules}]}` |
| `contracts` | `object` | Yes | Map of Contract name -> `{tenant, scope, subjects: [{name, apply_both_directions, reverse_filter_ports, filters}]}` |
| `queries` | `object[]` | Yes | Traffic queries (`query_id`, `consumer_epg`, `provider_epg`, `proto`, `src_port`, `dst_port`, `direction`, `tcp_flags`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/aci-contract-matrix -v
python -B labs/aci-contract-matrix/evaluate_contract_matrix.py --input labs/aci-contract-matrix/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/aci-contract-matrix -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/aci-contract-matrix/evaluate_contract_matrix.py --input labs/aci-contract-matrix/sample_input.json
```

## Expected / Documented Output (`Simulated evidence · Device tested: 0`)

Running `evaluate_contract_matrix.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `queries_evaluated`: `6`
- `verdict_counts`: `POLICY_PERMITTED: 2`, `POLICY_DENIED: 2`, `INSUFFICIENT_EVIDENCE: 1`, `UNSUPPORTED_COMBINATION: 1`
- `Q-WEB-TO-APP-FWD` / `Q-WEB-TO-APP-REV`: `POLICY_PERMITTED` via `CON-WEB-TO-APP` (includes reachability warning)
- `Q-APP-TO-DB-REV-TRAP`: `POLICY_DENIED` (`reverse_filter_ports=false` drops provider-to-consumer return traffic)
- `Q-DEV-TO-APP-CONTEXT-SCOPE-DENIED`: `POLICY_DENIED` (`context`-scoped contract does not span `VRF-DEV` -> `VRF-PROD`)
- `Q-WEB-TO-DNS-MISSING-SUBJ-DIR`: `INSUFFICIENT_EVIDENCE` (`SUBJ-DNS.apply_both_directions` is `null`)
- `Q-EXTEPG-TO-EXTEPG-UNSUPPORTED`: `UNSUPPORTED_COMBINATION` (`EXTEPG-CORP-WAN` -> `EXTEPG-PARTNER-WAN`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All queries resolved to `POLICY_PERMITTED` or `POLICY_DENIED` with complete telemetry |
| `1` | `WARN` — One or more `INSUFFICIENT_EVIDENCE` queries without `UNSUPPORTED_COMBINATION` |
| `2` | `FAIL` or `ERROR` — Any `UNSUPPORTED_COMBINATION` or malformed input |

## Practical Engineering Interpretation

1. **Policy != Reachability:** A `POLICY_PERMITTED` zoning-rule match does not prove packets will arrive; BD `unicastRouting`, `fvSubnet` leaking, COOP/EPM state, and L3Out routing must still hold.
2. **`reverseFilterPorts` Trap:** Disabling `reverse_filter_ports` on a bidirectional subject reuses `dPort` as destination on the reverse direction, breaking standard client-to-server return flows.
3. **Scope Hygiene:** Cross-VRF contracts require `tenant` (intra-tenant) or `global` (cross-tenant) scope plus `shared` `fvSubnet` configuration—`context` scope stays strictly within one VRF.
