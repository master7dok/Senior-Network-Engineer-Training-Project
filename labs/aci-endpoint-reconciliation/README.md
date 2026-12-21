# Cisco ACI Endpoint Reconciliation Lab

> **Simulated evidence (Device tested: 0):** Leaf EPM tables, remote XR caches, Spine COOP oracle records, and APIC `fvCEp`/`fvIp` views are synthetic offline fixtures modeling `DC-ALPHA-EUROFORGE`.

## Objective

Cross-reconcile Cisco ACI endpoint state across the **Leaf EPM table**, **Spine COOP oracle**, and **APIC view** to diagnose elusive data-plane and learning discrepancies:

1. **`SILENT_HOST`:** Workload expected/known in APIC is absent from both Leaf EPM and Spine COOP (no GARP/ARP/traffic yet; unknown unicast drops when `unkMacUcastAct="proxy"` and `arpFlood=false`).
2. **`STALE_REMOTE_CACHE`:** Remote leaf XR endpoint cache points to an outdated TEP IP instead of the active local Leaf EPM / COOP TEP.
3. **`MISSING_IP_GLEANING`:** Leaf EPM learned the endpoint MAC (`local_present=true`), but the expected IP was never gleaned into EPM/COOP.
4. **`LIMIT_IP_LEARN_TO_SUBNET_DROP`:** Endpoint IP falls outside the Bridge Domain's configured `fvSubnet` prefixes while `limitIpLearnToSubnet=true`, causing the leaf to drop IP learning.
5. **`COOP_EPM_TEP_MISMATCH` & `APIC_EPM_DRIFT`:** Detect Spine COOP vs Leaf EPM TEP divergence, dampened COOP entries, and APIC `fvCEp`/`fvIp` drift.
6. **Fail-Closed Verification:** Flag `null` plane fields or impossible state (e.g., `local_present=false` with populated `learned_ips`) as `INSUFFICIENT_EVIDENCE` / contradictions.

## Files

- `reconcile_endpoints.py` — Offline 3-plane ACI endpoint reconciler (Python 3.11+ stdlib only)
- `sample_input.json` — EuroForge `DC-ALPHA` synthetic fixture (`ALPHA-LEAF-101..104`, 6 endpoints)
- `test_endpoint_reconciliation.py` — Unit tests (`unittest`, 10 test cases)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric` | `string` | No | Fabric name (default `"DC-ALPHA-EUROFORGE"`) |
| `leaf_teps` | `object` | No | Map of leaf name -> TEP IP (`ALPHA-LEAF-101`: `"10.0.0.111"`, etc.) |
| `endpoints` | `object[]` | Yes | Endpoint records (`endpoint_id`, `mac`, `expected_ip`, `tenant`, `bd`, `epg`, `bd_config`, `leaf_epm`, `coop`, `apic`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/aci-endpoint-reconciliation -v
python -B labs/aci-endpoint-reconciliation/reconcile_endpoints.py --input labs/aci-endpoint-reconciliation/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/aci-endpoint-reconciliation -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/aci-endpoint-reconciliation/reconcile_endpoints.py --input labs/aci-endpoint-reconciliation/sample_input.json
```

## Expected / Documented Output (`Simulated evidence · Device tested: 0`)

Running `reconcile_endpoints.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `endpoints_reconciled`: `6`
- `verdict_counts`: `RECONCILED: 1`, `DISCREPANCY: 4`, `INSUFFICIENT_EVIDENCE: 1`
- `discrepancy_type_counts`:
  - `SILENT_HOST: 1` (`EP-DB-02-SILENT-HOST`)
  - `STALE_REMOTE_CACHE: 1` (`EP-APP-03-STALE-XR-CACHE` on `ALPHA-LEAF-104` pointing to `10.0.0.111` instead of `10.0.0.112`)
  - `MISSING_IP_GLEANING: 1` (`EP-ERP-04-MISSING-IP-GLEANING`)
  - `LIMIT_IP_LEARN_TO_SUBNET_DROP: 1` (`EP-DEV-05-LIMIT-IP-SUBNET-DROP` IP `192.168.55.10` outside `10.201.1.0/24`)
- `INSUFFICIENT_EVIDENCE`: `EP-SHARED-06-MISSING-COOP-TELEMETRY` (`coop.present` is `null`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All endpoints reconciled across Leaf EPM, Spine COOP, and APIC |
| `1` | `WARN` — `INSUFFICIENT_EVIDENCE` (missing plane telemetry) without discrepancies or contradictions |
| `2` | `FAIL` or `ERROR` — Any endpoint discrepancy, contradictory telemetry, or malformed input |

## Practical Engineering Interpretation

1. **APIC `fvCEp` Is Not the Forwarding Plane:** An endpoint can appear in APIC inventory (`EP-DB-02-SILENT-HOST`) while being absent from Leaf EPM and Spine COOP if it has not transmitted frames since boot or vMotion.
2. **Remote XR Cache Blackholing:** Even when the local leaf and Spine COOP agree on a host's new TEP after a move, an un-flushed remote leaf XR cache still encapsulates packets toward the old leaf TEP.
3. **`limitIpLearnToSubnet` Diagnostics:** When a host's MAC learns in EPM without its IP, check whether the IP falls outside the BD's `fvSubnet` list (`limitIpLearnToSubnet=true`) before assuming ARP gleaning failure.
