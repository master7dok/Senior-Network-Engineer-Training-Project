# Cisco ISE MnT Auth Failure Trend & Burst Anomaly Analyzer Lab

**ISE Operations & Telemetry Triage Lab · 25 minutes · Offline Python 3.11+ validation**

## Business Objective

Rapidly isolate systemic NAC authentication outages from noisy client errors across distributed Policy Service Nodes (PSNs). `analyze_ise_auth_trends.py` clusters MnT RADIUS failure logs into actionable infrastructure root causes (`AD_JOIN_OR_RPC_DOWN`, `CRL_OR_OCSP_TIMEOUT`, `WRONG_SHARED_SECRET`, `UNKNOWN_NAD_IP`, and `CREDENTIAL_GUARD_MSCHAPV2`), compares per-site failure rates against enterprise baseline multiples, and detects isolated single-PSN failure spikes.

## Execution Status & Offline Notice

- **Runtime:** Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `ipaddress`, `json`, `logging`, `pathlib`, `statistics`, `sys`, `unittest`).
- **Synthetic Data Notice (`Device tested: 0`):** All MnT event logs in `sample_input.json` are offline synthetic lab telemetry (`Simulated evidence`).

## File Manifest

| File | Purpose |
| --- | --- |
| `analyze_ise_auth_trends.py` | Offline MnT RADIUS failure clustering and site/PSN anomaly analyzer (`--input`, `--json-out`, `--md-out`). |
| `sample_input.json` | Offline synthetic MnT log sample spanning `HEALTHY`, `WARN`, and `CRITICAL` sites/PSNs. |
| `test_ise_auth_trend_analyzer.py` | `unittest` suite (6 tests) checking all 5 failure clusters, PSN isolation, baseline ratios, and CLI flags. |
| `README.md` | Lab guide, simulated evidence summary, exit codes, risk warnings, and deterministic rollback. |

## Usage Commands

```sh
python3.15 -B labs/nac-ise-auth-trend-analyzer/analyze_ise_auth_trends.py --input labs/nac-ise-auth-trend-analyzer/sample_input.json
python3.15 -B labs/nac-ise-auth-trend-analyzer/analyze_ise_auth_trends.py --input labs/nac-ise-auth-trend-analyzer/sample_input.json --json-out /tmp/trends.json --md-out /tmp/trends.md
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest labs/nac-ise-auth-trend-analyzer/test_ise_auth_trend_analyzer.py -v
```

### Expected Output Summary (`Simulated evidence`)

- `hq-nyc` (`ise-psn-01`): `HEALTHY` (0% failure rate).
- `branch-waw` (`ise-psn-02`): `WARN` (`SITE_FAILURE_RATE_ELEVATED` 20% = 6.67x baseline driven by `CREDENTIAL_GUARD_MSCHAPV2`).
- `plant-kyiv` (`ise-psn-03-fault`): `CRITICAL` (`SYSTEMIC_AUTH_FAILURE_CLUSTER` `AD_JOIN_OR_RPC_DOWN`, `PSN_ISOLATED_FAILURE_SPIKE`, `SITE_AUTH_OUTAGE_BURST` 88.9%).

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — Site and PSN failure rates within baseline and zero clustered infrastructure failures. |
| `1` | `WARN` — Elevated site failure rate (`>= 10%`), Credential Guard spike, or minor `WRONG_SHARED_SECRET` / `UNKNOWN_NAD_IP` warning. |
| `2` | `CRITICAL` / Error — Systemic AD/CRL/secret/NAD failure burst, site outage (`>= 25%`), isolated PSN spike, or invalid input JSON. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Unverified PSN Drain Hazard:** Removing a PSN from NAD `aaa group server radius` before confirming capacity on surviving PSNs can push remaining PSNs past TPS limits and trigger campus-wide Critical-Auth.

1. **Preconditions:** Confirm surviving PSN CPU/TPS headroom and check `show application status ise` + AD diagnostic tool before isolating an impaired PSN.
2. **Deterministic Rollback:** Re-insert the repaired PSN into NAD `aaa group server radius` after validating AD RPC (`nltest`/ISE AD diagnostics) and CRL reachability, then run `test aaa group radius` against a test user.

## References

- [Cisco ISE 3.4 Administrator Guide — Distributed Deployment & High Availability](https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html)
- [Cisco ISE 3.4 Administrator Guide — Endpoint Profiling & Asset Visibility](https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_asset_visibility.html)
