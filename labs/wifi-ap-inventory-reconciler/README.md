# Wi-Fi AP Inventory Reconciler (`labs/wifi-ap-inventory-reconciler`)

Deterministic **Python 3.11+ stdlib-only** reconciler comparing expected AP records (NetBox/CMDB source of truth) against observed WLC/Catalyst Center inventory using exact serial and base-MAC matching, duplicate detection, drift reporting, and strict **zero auto-delete** governance.

> **Offline Simulation Only:** Uses synthetic RFC 5737 IPs and locally administered lab MAC addresses (`sample_input.json`). Zero live controller queries, zero credentials.

## Business Problem
Enterprise wireless migrations, RMAs, and bulk AP refreshes frequently create drift between the CMDB/NetBox and live WLC operational tables. Blindly reconciling by hostname or auto-deleting "missing" APs destroys asset audit history, deletes temporarily powered-down APs, and obscures swapped chassis after RMA.

## Input Schema
JSON object with two required arrays:
- `expected_aps[]`: `{ap_name, serial, base_mac, model?, site?, mgmt_ip?}`
- `observed_aps[]`: `{ap_name, serial, base_mac, model?, site?, mgmt_ip?}`

MAC formats accepted: `aa:bb:cc:dd:ee:ff`, `AA-BB-CC-DD-EE-FF`, `aabb.ccdd.eeff`, `aabbccddeeff`.

## Expected Output
JSON report containing:
- `policy`: `{auto_delete_enabled: false, deleted_count: 0, matching_order: ["exact_serial", "exact_base_mac"]}`
- `summary`: counts (`expected_count`, `observed_count`, `exact_match_count`, `attribute_drift_count`, `missing_from_observed_count`, `unregistered_observed_count`, `anomaly_count`, `reconciliation_rate_pct`)
- `matches[]`, `missing_from_observed[]`, `unregistered_observed[]`, `anomalies[]`

### Exit Codes
- `0`: Zero anomalies (clean reconciliation)
- `1`: One or more mismatches, duplicates, drift items, missing APs, unregistered APs, or invalid records
- `2`: Malformed JSON or missing root keys

## Engineering Decisions
- **Exact Serial First, Base MAC Second:** Serial numbers remain immutable across VLAN/radio changes; falling back to base MAC safely catches chassis swaps while flagging `MAC_MATCH_SERIAL_MISMATCH`.
- **Zero Auto-Delete Invariant:** Records absent on the WLC are emitted with `action: "REVIEW_ONLY_NO_AUTO_DELETE"` so maintenance windows or unplugged APs never trigger destructive CMDB deletions.
- **Duplicate Quarantine:** Duplicate serials or base MACs are excluded from auto-matching so ambiguous records cannot silently pair with the wrong asset.

## Known Limitations
- Compares base Ethernet MAC only; BSSID radio MAC offsets (e.g., `+0x00..0x0f`) are outside scope.
- Single-snapshot reconciliation; does not track multi-day "offline aging" windows.
- `sample_input.json` is synthetic and not pulled from a live C9800/Catalyst Center instance.

## Portfolio Presentation Guidance
Highlight how this lab prevents destructive CMDB automation during wireless refreshes: show the exit code `1` triage output on `sample_input.json`, point out the zero-auto-delete invariant, and walk through the two-pass serial/MAC matching algorithm during technical interviews.

## Usage
```bash
python3.15 -B reconcile_ap_inventory.py --input sample_input.json
python3.15 -B -m unittest discover -s . -v
```
