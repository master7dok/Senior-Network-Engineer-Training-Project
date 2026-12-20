# SD-WAN Policy Consistency Lab

> **Simulated evidence (Device tested: 0):** All policy definitions, prefix lists, SLA classes, and site lists are synthetic offline examples using RFC 1918 / RFC 5737 documentation ranges.

## Objective

Audit Cisco Catalyst SD-WAN centralized and localized policies (`app-route`, `data`, `control`) for common misconfigurations before vSmart/Manager activation:

- Sequence rule shadowing (an earlier wildcard/broad rule hides a later specific rule)
- Duplicate sequence numbers within a policy
- Missing or unsafe `default_action`
- Undefined references (`sla_class`, `prefix_list`, `app_list`, `site_list`, `vpn_list`)
- Conflicting actions on identical match criteria
- Overlapping policy attachment (two policies of the same type applied to the same site list and VPN list)

## Files

- `audit_policy.py` — Offline policy consistency auditor CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic SD-WAN policy bundle
- `test_policy.py` — Unit tests (`unittest`)

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/sdwan-policy-consistency -v
python -B labs/sdwan-policy-consistency/audit_policy.py --input labs/sdwan-policy-consistency/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/sdwan-policy-consistency -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/sdwan-policy-consistency/audit_policy.py --input labs/sdwan-policy-consistency/sample_input.json
```

## Expected Output Summary

- Prints JSON report with `simulated_evidence: true`, `device_tested: 0`, `status` (`PASS`/`FAIL`), severity counts, and actionable findings.
- Exit code `0` = PASS, `1` = FAIL (CRITICAL/HIGH findings), `2` = input error.
