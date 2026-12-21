# EVPN 13-Layer Overlay Health Gate Lab

> **Simulated evidence (Device tested: 0):** All 13 overlay layer states and troubleshooting context are synthetic offline fixtures.

## Objective

Run an end-to-end, fail-closed **13-layer EVPN overlay gate assessment** in strict bottom-up dependency order, isolating the lowest root-cause layer and emitting targeted verification commands:

1. `physicalLink`
2. `underlayAdjacency`
3. `vtepReachability`
4. `bgpSession`
5. `nvePeer`
6. `vniState`
7. `vrfState`
8. `routeImport`
9. `macLearning`
10. `arpResolution`
11. `fibInstall`
12. `returnPath`
13. `externalFirewall`

Missing, `null`, or `"unknown"` evidence is never treated as healthy and is flagged as `INSUFFICIENT_EVIDENCE` (exit code `2`).

## Files

- `assess_overlay_health.py` — Offline 13-layer EVPN overlay gate engine CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic EVPN flow snapshot demonstrating `vrfState` (`associate_vrf: false`) cascading into `routeImport` and `fibInstall`
- `test_overlay_health.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Fabric identifier |
| `flow_description` | `string` | No | Flow being audited |
| `context` | `object` | No | `remote_vtep`, `tenant_vrf`, `l2vni`, `l3vni`, `src_ip`, `dst_ip` for `show` commands |
| `layers` | `object` | Yes | Object containing all 13 layer objects (`physicalLink` .. `externalFirewall`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/evpn-overlay-health -v
python -B labs/evpn-overlay-health/assess_overlay_health.py --input labs/evpn-overlay-health/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/evpn-overlay-health -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/evpn-overlay-health/assess_overlay_health.py --input labs/evpn-overlay-health/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `assess_overlay_health.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- Layers `1..6` (`physicalLink` through `nvePeer`) report `PASS`
- Layer `7` (`vrfState`) fails (`associate_vrf: false`) -> isolated as `root_cause_layer: "vrfState"` (`root_cause_order: 7`)
- Layers `8` (`routeImport`) and `11` (`fibInstall`) fail downstream -> reported in `cascading_impact_layers`
- Emits prioritized `show` commands: `show vrf TENANT-PROD detail`, `show nve vni 50000`

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All 13 layers verified healthy |
| `1` | `WARN` — All 13 layers verified, with non-blocking redundancy/sync warnings |
| `2` | `FAIL`, `INSUFFICIENT_EVIDENCE`, or `ERROR` — Any layer failed, omitted, or `"unknown"` |

## Practical Engineering Interpretation

1. **Bottom-Up Triage Prevents Wild Goose Chases:** A missing hardware FIB entry (`fibInstall`) is frequently a downstream symptom of an unassociated L3VNI (`vrfState`) or filtered route-target (`routeImport`). Isolating the lowest failing layer directs immediate remediation (`vrf context -> vni 50000`) instead of debugging ASIC programming first.
2. **Never Assume Unchecked Layers Are Green:** Omitting `externalFirewall` or `returnPath` during an outage review hides asymmetric stateful firewall drops or missing reverse Type-5 routes; fail-closed `INSUFFICIENT_EVIDENCE` forces explicit verification of all 13 gates.
