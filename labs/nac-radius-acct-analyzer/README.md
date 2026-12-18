# RADIUS Accounting (`RFC 2866`) & CoA (`RFC 5176`) Telemetry Analyzer Lab

**Enterprise NAC Operations Lab · 30 minutes · Offline Python 3.11+ validation**

## Business Objective

Diagnose silent NAC accounting breakdowns before they poison Cisco ISE MnT session state, break CoA quarantine/reauth enforcement, or mask access-layer switch instability. `analyze_radius_acct.py` audits Start/Interim/Stop streams for duplicate `Acct-Session-Id` collisions, NAS-IP vs packet source-IP mismatches, abnormal `Acct-Terminate-Cause` disconnect spikes, stalled UDP/1700 CoA acknowledgments, and orphaned Interim-Update gaps.

## Execution Status & Offline Notice

- **Runtime:** Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `datetime`, `ipaddress`, `json`, `logging`, `pathlib`, `sys`, `unittest`).
- **Synthetic Data Notice (`Device tested: 0`):** All records in `sample_input.json` are synthetic offline lab telemetry (`Simulated evidence`). Zero live switches or ISE appliances are contacted.

## File Manifest

| File | Purpose |
| --- | --- |
| `analyze_radius_acct.py` | Offline RADIUS Accounting & CoA telemetry auditor supporting `--input`, `--json-out`, `--md-out`, and `--format`. |
| `sample_input.json` | Offline fixture containing `HEALTHY`, `WARN`, and `CRITICAL` NAD accounting and CoA streams. |
| `test_radius_acct_analyzer.py` | `unittest` suite (7 tests) verifying duplicate session IDs, NAS-IP mismatches, terminate-cause spikes, CoA timeouts, and CLI flags. |
| `README.md` | Lab guide, simulated evidence summary, exit codes, risk warnings, and deterministic rollback. |

## Usage Commands

```sh
python3.15 -B labs/nac-radius-acct-analyzer/analyze_radius_acct.py --input labs/nac-radius-acct-analyzer/sample_input.json
python3.15 -B labs/nac-radius-acct-analyzer/analyze_radius_acct.py --input labs/nac-radius-acct-analyzer/sample_input.json --json-out /tmp/acct.json --md-out /tmp/acct.md
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest labs/nac-radius-acct-analyzer/test_radius_acct_analyzer.py -v
```

### Expected Output Summary (`Simulated evidence`)

- `sw-acc-01` (`10.250.1.11`): `HEALTHY` (clean Start -> Interim -> Stop, `User-Request`, CoA `ACK` at `42ms`).
- `sw-acc-02-warn` (`10.250.1.12`): `WARN` (`ORPHANED_INTERIM_WITHOUT_START` and `COA_ACK_LATENCY_ELEVATED` at `1450ms`).
- `sw-acc-03-fault` (`10.250.1.13`): `CRITICAL` (`NAS_IP_SOURCE_INTERFACE_MISMATCH` vs `172.16.99.13`, `DUPLICATE_ACCT_SESSION_ID`, `ACCT_TERMINATE_CAUSE_SPIKE` `Lost-Carrier` `75%`, and `COA_ACK_TIMEOUT_STALL` `2/2`).

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — Clean RADIUS accounting lifecycle, matching NAS-IP/source-IP, healthy CoA ACK RTT. |
| `1` | `WARN` — Orphaned interim updates, stale interim gaps, isolated CoA NAK/timeout, or elevated CoA latency (`>= 1000ms`). |
| `2` | `CRITICAL` / Error — Duplicate `Acct-Session-Id`, NAS-IP mismatch, abnormal `Acct-Terminate-Cause` surge, CoA timeout stall, or invalid input JSON. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — CoA & Accounting Asymmetry Risk:** Changing `ip radius source-interface` or `radius-server attribute 4` mid-shift without updating ISE Network Device IP definitions immediately breaks RADIUS shared-secret matching and drops UDP/1700 CoA packets.

1. **Preconditions:** Capture `show running-config | include radius|aaa`, `show aaa servers`, and `show aaa dynamic-author statistics` before modifying RADIUS source interfaces or accounting interim timers.
2. **Deterministic Rollback:** Restore the prior `ip radius source-interface <old-if>` and `aaa accounting update periodic <old-sec>`, then run `clear authentication sessions` on a single canary port to confirm MnT Start/Interim/Stop delivery.

## References

- [Cisco ISE 3.4 Administrator Guide — Distributed Deployment & High Availability](https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html)
- [IETF RFC 5176 — Dynamic Authorization Extensions to RADIUS (CoA)](https://www.rfc-editor.org/info/rfc5176/)
