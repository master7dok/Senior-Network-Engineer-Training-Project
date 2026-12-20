# SD-WAN Config Drift Detector Lab

> **Simulated evidence (Device tested: 0):** All golden templates and live device snapshots are synthetic offline fixtures using RFC 1918 / RFC 5737 ranges.

## Objective

Detect configuration drift between a Catalyst SD-WAN Manager (`vManage`) golden baseline and simulated device state snapshots across sites:

- CLI-mode overrides (`attached_mode != "vmanage"`)
- Template version mismatches
- Missing expected devices and unmanaged/rogue devices
- Recursive variable drift (expected vs actual template variables)
- Global operational setting drift (e.g., `omp_graceful_restart`, `bfd_multiplier`, `ntp_servers`, `syslog_servers`)
- Calculates fleet `compliance_score_pct` and severity breakdown

## Files

- `detect_drift.py` — Offline config drift detector CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic golden baseline and device snapshot
- `test_drift.py` — Unit tests (`unittest`)

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/sdwan-config-drift -v
python -B labs/sdwan-config-drift/detect_drift.py --input labs/sdwan-config-drift/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/sdwan-config-drift -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/sdwan-config-drift/detect_drift.py --input labs/sdwan-config-drift/sample_input.json
```

## Expected Output Summary

- Prints JSON report with `simulated_evidence: true`, `device_tested: 0`, `status` (`COMPLIANT`/`DRIFT_DETECTED`), `compliance_score_pct`, and detailed drift findings.
- Exit code `0` = compliant, `1` = drift detected, `2` = invalid input.
