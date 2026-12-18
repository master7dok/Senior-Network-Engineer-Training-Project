# NAC Policy Set & Authorization Rule Consistency Checker Lab

**Enterprise NAC Policy Architecture Lab · 30 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent unreachable authorization rules, silent switch `AuthZ Failed` outages caused by dangling dACL/VLAN references, overly broad MAB wildcards, and missing Critical-Auth outage fallbacks before pushing Cisco ISE policy exports to production. `check_nac_policies.py` performs deterministic rank-ordered rule subsumption analysis, Policy Set shadowing checks, catalog integrity validation, and IBNS 2.0 Critical-Auth enforcement verification.

## Execution Status & Offline Notice

- **Runtime:** Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `sys`, `unittest`).
- **Synthetic Data Notice (`Device tested: 0`):** All policy sets and catalog definitions in `sample_input.json` are synthetic offline lab exports (`Simulated evidence`). Zero live Cisco ISE PAN/PSN appliances are queried.

## File Manifest

| File | Purpose |
| --- | --- |
| `check_nac_policies.py` | Offline NAC policy-set and authorization rule auditor (`--input`, `--json-out`, `--md-out`, `--format`). |
| `sample_input.json` | Offline policy export covering `HEALTHY`, `WARN`, and `CRITICAL` rule sets. |
| `test_nac_policy_consistency.py` | `unittest` suite (7 tests) verifying shadowing, dangling refs, wildcards, Critical-Auth, and CLI outputs. |
| `README.md` | Lab guide, simulated evidence summary, exit codes, risk warnings, and deterministic rollback. |

## Usage Commands

```sh
python3.15 -B labs/nac-policy-consistency-checker/check_nac_policies.py --input labs/nac-policy-consistency-checker/sample_input.json
python3.15 -B labs/nac-policy-consistency-checker/check_nac_policies.py --input labs/nac-policy-consistency-checker/sample_input.json --json-out /tmp/policies.json --md-out /tmp/policies.md
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest labs/nac-policy-consistency-checker/test_nac_policy_consistency.py -v
```

### Expected Output Summary (`Simulated evidence`)

- `PS_WIRED_CORP`: `HEALTHY` (scoped EAP-TLS rule, verified `CRITICAL_DATA_TMPL` Critical-Auth fallback, explicit Default Deny).
- `PS_WIRELESS_CORP_WARN`: `WARN` (`BROAD_PERMISSIVE_RULE` on `PERMIT_ALL_TRAFFIC`, `MISSING_DEFAULT_DENY_RULE`).
- `PS_IOT_FAULTY`: `CRITICAL` (`OVERLY_PERMISSIVE_WILDCARD_RULE` on `I1_MAB_WILDCARD`, `UNREACHABLE_SHADOWED_RULE` shadowing `I2_PRINTER_SHADOWED`, `DANGLING_POLICY_ARTIFACT_REF` for `DACL_MISSING_PRINTER` and SGT `999`, and `MISSING_CRITICAL_AUTH_FALLBACK`).

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — Zero shadowed rules, valid catalog references, scoped least-privilege rules, Critical-Auth + Default Deny present. |
| `1` | `WARN` — Scoped broad permit-any rule, overly broad Critical-Auth, or missing explicit Default Deny rule. |
| `2` | `CRITICAL` / Error — Shadowed rules/Policy Sets, dangling dACL/VLAN/SGT refs, MAB/unconditional permit-any, missing Critical-Auth, or invalid input JSON. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Live Policy Reordering Blast Radius:** Reordering a broad authorization rule or pushing an uncreated dACL name immediately changes matching across thousands of active switch ports upon reauthentication or CoA.

1. **Preconditions:** Export a full Cisco ISE Configuration Backup (`Administration > System > Backup & Restore`) and export Policy Set JSON/XML snapshots prior to rule promotion.
2. **Deterministic Rollback:** Re-import the pre-change ISE Policy Set export (or restore the backed-up configuration snapshot) and issue CoA reauthentication to a single canary NAD before broad rollout.

## References

- [Cisco ISE 3.4 Administrator Guide — Distributed Deployment & High Availability](https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html)
- [Cisco Catalyst 9300 IEEE 802.1X & IBNS 2.0 Configuration Guide (IOS-XE 17.15)](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html)
