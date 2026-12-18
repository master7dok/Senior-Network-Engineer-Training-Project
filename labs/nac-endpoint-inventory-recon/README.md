# NAC Endpoint Inventory & CMDB Reconciliation Lab

**NAC Profiling & Asset Governance Lab · 25 minutes · Offline Python 3.11+ validation**

## Business Objective

Detect endpoint spoofing, MAC randomization drift, unmanaged MAB devices, and unapproved OT/ICS exceptions before transitioning access ports to Closed mode. `reconcile_nac_endpoints.py` normalizes MAC formats, checks IEEE 802 Locally Administered Address (LAA) bits, flags `Unknown` profile drift, correlates vendor OUIs against claimed OS/profile telemetry, and validates approved OT PLC MAB exceptions against CMDB records.

## Execution Status & Offline Notice

- **Runtime:** Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `re`, `sys`, `unittest`).
- **Synthetic Data Notice (`Device tested: 0`):** All endpoint profiler records, OUIs, and CMDB entries in `sample_input.json` are synthetic offline fixtures (`Simulated evidence`).

## File Manifest

| File | Purpose |
| --- | --- |
| `reconcile_nac_endpoints.py` | Offline NAC profiler vs CMDB reconciliation auditor (`--input`, `--json-out`, `--md-out`). |
| `sample_input.json` | Offline fixture spanning corporate PCs, approved/unapproved OT PLCs, LAA MACs, and spoofed OUIs. |
| `test_nac_endpoint_recon.py` | `unittest` suite (7 tests) verifying LAA bit checks, OUI spoofing, OT exception logic, and CLI output. |
| `README.md` | Lab guide, simulated evidence summary, exit codes, risk warnings, and deterministic rollback. |

## Usage Commands

```sh
python3.15 -B labs/nac-endpoint-inventory-recon/reconcile_nac_endpoints.py --input labs/nac-endpoint-inventory-recon/sample_input.json
python3.15 -B labs/nac-endpoint-inventory-recon/reconcile_nac_endpoints.py --input labs/nac-endpoint-inventory-recon/sample_input.json --json-out /tmp/recon.json --md-out /tmp/recon.md
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest labs/nac-endpoint-inventory-recon/test_nac_endpoint_recon.py -v
```

### Expected Output Summary (`Simulated evidence`)

- `00:50:56:10:00:01` (`AST-PC-1001`): `HEALTHY` (EAP-TLS, VMware Workstation OUI).
- `00:00:BC:44:55:01` (`AST-PLC-9001`): `HEALTHY` (validated approved OT-PLC MAB exception).
- `02:50:56:20:00:02` (`AST-PC-1002`): `WARN` (`LAA_RANDOMIZED_MAC_DETECTED`, `UNKNOWN_PROFILE_DRIFT`).
- `B8:27:EB:99:88:01` (`AST-PHONE-301`): `CRITICAL` (`OUI_TO_OS_SPOOFING_MISMATCH` — Raspberry Pi OUI claiming Cisco IP Phone).
- `00:00:BC:44:55:99` (`AST-PLC-9099`): `CRITICAL` (`UNAPPROVED_OT_PLC_MAB_BYPASS`, `UNPROFILED_MAB_ENDPOINT`).

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — Endpoints match CMDB, burned-in OUIs align with OS/profile, and OT exceptions are approved. |
| `1` | `WARN` — LAA MAC on 802.1X client, `Unknown` profile drift on authenticated client, or missing CMDB entry for 802.1X host. |
| `2` | `CRITICAL` / Error — OUI-to-OS spoofing mismatch, LAA MAC on MAB/static asset, unapproved OT PLC MAB, rogue MAB host, or invalid JSON/MAC. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Unplanned OT/ICS Port Bounce Risk:** Applying an ANC quarantine CoA or strict OUI-enforcement rule to an active manufacturing PLC or medical device without an approved maintenance window immediately halts physical plant operations.

1. **Preconditions:** Confirm OT asset owners approve `ot_exception_approved` lists and validate passive ISE profiling probes (`ip helper-address`, CDP/LLDP) before enabling enforcement.
2. **Deterministic Rollback:** Clear any test ANC policy (`Administration > Adaptive Network Control`) or restore the endpoint to its prior Endpoint Identity Group and issue CoA reauth.

## References

- [Cisco ISE 3.4 Administrator Guide — Endpoint Profiling & Asset Visibility](https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_asset_visibility.html)
- [Cisco Catalyst 9300 IEEE 802.1X & IBNS 2.0 Configuration Guide (IOS-XE 17.15)](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html)
