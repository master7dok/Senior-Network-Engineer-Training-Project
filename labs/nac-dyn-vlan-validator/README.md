# ISE Dynamic VLAN & TrustSec SGT Switch Validator Lab

**Campus Switching & TrustSec Integration Lab · 25 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent the #1 post-802.1X deployment outage: **Access-Accept Blackholes**, where Cisco ISE successfully authenticates an endpoint (`Access-Accept`) and assigns a dynamic VLAN or Security Group Tag (`SGT`), but the access switch lacks that VLAN locally, fails a case-sensitive VLAN-name lookup, prunes the VLAN off its uplink trunk, or lacks TrustSec CTS support. `validate_dyn_vlans.py` cross-checks every ISE AuthZ profile against Catalyst switch VLAN DBs, uplink `allowed_vlans`, and CTS tables.

## Execution Status & Offline Notice

- **Runtime:** Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `ipaddress`, `json`, `logging`, `pathlib`, `sys`, `unittest`).
- **Synthetic Data Notice (`Device tested: 0`):** All ISE AuthZ profiles and Catalyst switch VLAN/trunk snapshots in `sample_input.json` are synthetic offline fixtures (`Simulated evidence`).

## File Manifest

| File | Purpose |
| --- | --- |
| `validate_dyn_vlans.py` | Offline ISE dynamic VLAN & SGT vs switch VLAN DB / trunk auditor (`--input`, `--json-out`, `--md-out`). |
| `sample_input.json` | Offline fixture spanning `HEALTHY`, `WARN`, and `CRITICAL` Catalyst 9300/9200 NADs. |
| `test_nac_dyn_vlan_validator.py` | `unittest` suite (7 tests) verifying missing VLANs, case-sensitive name mismatches, trunk pruning, SGTs, and CLI flags. |
| `README.md` | Lab guide, simulated evidence summary, exit codes, risk warnings, and deterministic rollback. |

## Usage Commands

```sh
python3.15 -B labs/nac-dyn-vlan-validator/validate_dyn_vlans.py --input labs/nac-dyn-vlan-validator/sample_input.json
python3.15 -B labs/nac-dyn-vlan-validator/validate_dyn_vlans.py --input labs/nac-dyn-vlan-validator/sample_input.json --json-out /tmp/dvlan.json --md-out /tmp/dvlan.md
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest labs/nac-dyn-vlan-validator/test_nac_dyn_vlan_validator.py -v
```

### Expected Output Summary (`Simulated evidence`)

- `c9300-bldg1-ok`: `HEALTHY` (`VLAN 100` / `CORP_USERS` and `IOT_PRINTERS` active + trunked, CTS + inline/SXP active).
- `c9300-bldg2-warn`: `WARN` (`SGT_PROPAGATION_NOT_ENABLED`, `SGT_NOT_IN_SWITCH_ENV_DATA`).
- `c9200-bldg3-blackhole`: `CRITICAL` (`UPLINK_TRUNK_PRUNED_DYNAMIC_VLAN` for VLAN 100, `DYNAMIC_VLAN_NAME_MISMATCH_BLACKHOLE` `Iot_Printers` vs `IOT_PRINTERS`, `SGT_RETURNED_TO_NON_CTS_SWITCH`).

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — Every dynamic VLAN ID/name exists active and trunked on all matching switches; CTS/SGT intact. |
| `1` | `WARN` — Dynamic VLAN matches trunk native VLAN, SXP/inline tagging disabled, or SGT missing from CTS environment-data. |
| `2` | `CRITICAL` / Error — Missing/suspended local VLAN, case-sensitive name mismatch, trunk pruning blackhole, SGT pushed to non-CTS switch, or invalid JSON. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Trunk Pruning & VTP/VLAN Deletion Risk:** Removing a dynamic VLAN or replacing `switchport trunk allowed vlan` without using the `add` keyword immediately drops all authenticated endpoints mapped to that VLAN.

1. **Preconditions:** Always run `show vlan brief`, `show interfaces trunk`, and `show cts environment-data` before assigning new ISE dynamic VLANs or SGTs.
2. **Deterministic Rollback:** Re-add missing VLANs via `switchport trunk allowed vlan add <id>` (never overwrite!), or temporarily switch the ISE AuthZ profile from dynamic VLAN name to the verified fallback static/numeric VLAN and trigger CoA reauth.

## References

- [Cisco Catalyst 9300 IEEE 802.1X & IBNS 2.0 Configuration Guide (IOS-XE 17.15)](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html)
- [Cisco ISE 3.4 Administrator Guide — Distributed Deployment & High Availability](https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html)
