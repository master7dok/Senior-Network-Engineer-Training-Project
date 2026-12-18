# Enterprise NAC Migration Readiness Assessor Lab

**50-Site Rollout Governance Lab · 30 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent campus-wide production outages when advancing Cisco IBNS 2.0 switch ports from **Monitor** -> **Low-Impact** -> **Closed** mode. `assess_nac_migration.py` evaluates 50-site rollout telemetry (`2,000` switches / `40,000` endpoints in the bundled fixture) across profiling certainty %, Unknown endpoint ratios, Critical-Auth `authorize` actions, SVI `ip helper-address`, Voice CDP/LLDP-MED + `multi-domain`, pre-auth ACLs, OT exclusion sign-off, and tested rollback plans.

## Execution Status & Offline Notice

- **Runtime:** Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `sys`, `unittest`).
- **Synthetic Data Notice (`Device tested: 0`):** All 50 sites and metrics in `sample_input.json` are offline synthetic enterprise rollout fixtures (`Simulated evidence`).

## File Manifest

| File | Purpose |
| --- | --- |
| `assess_nac_migration.py` | Offline 50-site Monitor -> Low-Impact -> Closed readiness gate assessor (`--input`, `--json-out`, `--md-out`). |
| `sample_input.json` | Synthetic 50-site, 2,000-switch, 40,000-endpoint enterprise NAC migration snapshot. |
| `test_nac_migration_readiness.py` | `unittest` suite (7 tests) verifying phase-skip blocking, Critical-Auth, OT sign-off, 50-site totals, and CLI output. |
| `README.md` | Lab guide, simulated evidence summary, exit codes, risk warnings, and deterministic rollback. |

## Usage Commands

```sh
python3.15 -B labs/nac-migration-readiness/assess_nac_migration.py --input labs/nac-migration-readiness/sample_input.json
python3.15 -B labs/nac-migration-readiness/assess_nac_migration.py --input labs/nac-migration-readiness/sample_input.json --json-out /tmp/migration.json --md-out /tmp/migration.md
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest labs/nac-migration-readiness/test_nac_migration_readiness.py -v
```

### Expected Output Summary (`Simulated evidence`)

- **Portfolio Totals:** `50` sites, `2,000` switches, `40,000` endpoints (`48 GO`, `1 CONDITIONAL_GO`, `1 BLOCKED`).
- `site-02-eu-waw`: `CONDITIONAL_GO` (`WARN`: profiling certainty `93.2% < 95%`, Unknown `0.8% > 0.5%`).
- `site-03-plant-fault`: `BLOCKED` (`CRITICAL`: unsafe direct `Monitor -> Closed` jump, missing `ip helper-address`, missing Voice `multi-domain`, missing Critical-Auth, unapproved OT exclusions, untested rollback).

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — Every site passes all phase-transition readiness gates (`GO`). |
| `1` | `WARN` — Sites meet hard floors but exhibit soft warnings (`CONDITIONAL_GO`). |
| `2` | `CRITICAL` / Error — At least one site is `BLOCKED` by hard safety gates, or invalid input JSON. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Premature Closed Mode Cutover Risk:** Dropping `authentication open` (Low-Impact -> Closed) before resolving active MnT failures or approving OT PLC exceptions immediately severs non-supplicant production hosts and plant equipment.

1. **Preconditions:** Confirm `0` `BLOCKED` sites, validate SVI `ip helper-address` + Voice `multi-domain`, and execute a dry-run rollback template on a canary switch.
2. **Deterministic Rollback:** Re-apply `authentication open` (Low-Impact / Monitor) + pre-auth ACL across the affected access switch group via Ansible/Netmiko/Catalyst Center and run `clear authentication sessions` on stalled ports.

## References

- [Cisco Catalyst 9300 IEEE 802.1X & IBNS 2.0 Configuration Guide (IOS-XE 17.15)](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html)
- [Cisco ISE 3.4 Administrator Guide — Distributed Deployment & High Availability](https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html)
