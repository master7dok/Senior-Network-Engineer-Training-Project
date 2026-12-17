# Multi-Site Health Telemetry & CIS/NIS2 Compliance Reporting Lab

**SRE Observability & Security Compliance Lab · 30 minutes · Offline Python 3.11+ validation**

## Business Objective

Bridge executive governance and site-level network engineering by aggregating multi-vendor operational telemetry (`packet_drop_pct`, `cpu_pct`, `memory_pct`, `tls_cert_days_remaining`, `bgp_flaps_24h`, and SRE `error_budget_burn_rate`) with **CIS Network Benchmark** and **EU NIS2 Article 21** controls across **14 synthetic global sites**. `health_compliance.py` generates both executive KPI summaries and engineering drilldown tables in Markdown and JSON, enforcing automated CI/CD or cron failure thresholds.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `sys`, `unittest`).
- **Offline Lab Data**: All 14 regional sites in `telemetry_feed.json` are synthetic offline fixtures (`Simulated evidence`).

## File Manifest

| File | Purpose |
| --- | --- |
| `health_compliance.py` | Telemetry & CIS/NIS2 aggregator, SLO burn-rate evaluator, dual-audience report renderer, and threshold gate CLI. |
| `telemetry_feed.json` | 14-site synthetic telemetry and control status snapshot spanning EMEA, AMER, and APAC (`IOS-XE`, `AOS-CX`, `PAN-OS`, `FortiOS`). |
| `cis_policy.json` | Telemetry thresholds (`warn`/`critical`) and 6 CIS/NIS2 controls (`CIS-1.1` through `CIS-6.1`). |
| `test_health_compliance.py` | `unittest` suite validating 12-site clean pass, burn-rate & TLS thresholds, audience filtering, malformed JSON, and exit codes. |
| `README.md` | Lab documentation, usage commands, failure handling, remediation playbook, practical assignment, and extension exercises. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the unified Executive + Engineering Markdown compliance report (exits `2` due to `2` critical sites exceeding `max_critical_sites=0`):
   ```sh
   python3 labs/health-compliance-reporting/health_compliance.py
   ```
   (On Windows with Python 3.15 installed side-by-side, invoke `python3.15 labs/health-compliance-reporting/health_compliance.py`.)

2. Render an Executive-only briefing or export both JSON and Markdown artifacts without failing the shell (`--audit-only`):
   ```sh
   python3 labs/health-compliance-reporting/health_compliance.py --audience executive --audit-only --json-out /tmp/compliance.json --md-out /tmp/compliance.md
   ```

3. Override thresholds dynamically for canary relaxation (`--max-critical-sites 2 --min-compliance-pct 80.0`):
   ```sh
   python3 labs/health-compliance-reporting/health_compliance.py --max-critical-sites 2 --min-compliance-pct 80.0
   ```

4. Execute the unit test suite:
   ```sh
   python3 labs/health-compliance-reporting/test_health_compliance.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- **Gate Status**: `FAIL` (`14` sites audited: `10 HEALTHY`, `2 DEGRADED`, `2 CRITICAL`; `Fleet Compliance: 90.48%`, `Max Burn Rate: 8.2x`).
- **`it-mil-hub` (`CRITICAL`)**: `packet_drop_pct=1.85%`, `cpu_pct=95%`, `memory_pct=93%`, `tls_cert_days_remaining=10d`, `burn=8.2x`, failing `CIS-1.1`, `CIS-3.1`, `CIS-4.1`, `CIS-6.1`.
- **`de-ber-branch` (`CRITICAL`)**: expired TLS cert (`-2d`), `12` BGP flaps, `burn=7.4x`, failing `CIS-2.1` and `CIS-5.1`.
- **`fr-par-sales` & `us-sjc-cloud` (`DEGRADED`)**: elevated warning burn rate (`2.6x`, `2.3x`), TLS expiry warning (`28d`, `36d`), and syslog/backup gaps.

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Compliance gate `PASS` (`fleet_compliance_pct >= min` and `critical_sites <= max`), or `--audit-only` passed. |
| `1` | Unreadable file, malformed JSON, missing telemetry/control keys, out-of-range percentages (`> 100` or `< 0`), or invalid CLI thresholds. |
| `2` | Fleet compliance or critical-site threshold breached (`gate_status == "FAIL"`). |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Do Not Suppress Critical Telemetry to Pass Gates:** Lowering thresholds or enabling `--audit-only` in production CI hides active packet loss, TLS expiry outages, and NIS2 compliance exposure.

1. **Preconditions before remediating failing sites:**
   - Capture live CPU/buffer diagnostics (`show processes cpu sorted` / `diagnose sys top`) and interface drops before resetting BGP or swapping optics.
   - Verify CA trust distribution before rotating near-expiry TLS portal certificates (`de-ber-branch`, `it-mil-hub`).
2. **Deterministic Rollback Procedure:**
   - Any configuration remediation pushed to resolve `CIS-2.1` (disabling legacy TLS/Telnet) or `CIS-4.1` (tightening management ACLs) must use `configure terminal revert timer 5` (IOS-XE), `checkpoint rollback` (AOS-CX), `load config version` (PAN-OS), or revision rollback (FortiOS) if monitoring or AAA connectivity drops.

## Practical Assignment (Step-by-Step)

1. Run `python3 labs/health-compliance-reporting/health_compliance.py --format json` and inspect `executive_summary.control_failure_counts`.
2. Copy `telemetry_feed.json` to a temporary file and remediate `de-ber-branch` and `it-mil-hub` metrics and controls so every site is either `HEALTHY` or `DEGRADED`.
3. Re-run `health_compliance.py --telemetry <your_copy.json>` and confirm `gate_status` becomes `PASS` with exit code `0`.
4. Test failure boundary behavior by lowering `CIS-3.1` across 4 healthy sites and verifying exit code `2` due to `fleet_compliance_pct < 85.0%`.

## Extension Exercises

1. **Regional Rollup Breakdown:** Add an `executive_summary.by_region` dictionary grouping `EMEA`, `AMER`, and `APAC` site counts, average burn rate, and regional compliance percentage.
2. **Weighted NIS2 Risk Score:** Weight `CRITICAL` controls (`2x`) higher than `HIGH` controls (`1x`) and emit a normalized `0–100` NIS2 posture index alongside raw pass percentage.
