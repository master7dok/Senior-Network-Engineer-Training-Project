# SD-WAN Certificate Expiry Auditor (`sdwan-cert-expiry`)

> **Simulated evidence (Device tested: 0)**: All certificate metadata, serial numbers, issuer names, and expiry timestamps in `sample_input.json` are synthetic documentation fixtures. No live PKI servers or SD-WAN devices are queried.

## Purpose

Checks simulated Catalyst SD-WAN controller and edge device certificate expiration dates against configurable warning and critical thresholds relative to an explicit `reference_date` (ISO-8601 UTC):

- `expired`: `not_after < reference_date`
- `critical`: `days_remaining <= critical_days` (default `15`)
- `warning`: `days_remaining <= warning_days` (default `45`)
- `ok`: `days_remaining > warning_days`
- Flags duplicate certificate serial numbers, missing/invalid dates, and `revoked` or `not_yet_valid` certificates.

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python3.15 -B labs\sdwan-cert-expiry\audit_certs.py --input labs\sdwan-cert-expiry\sample_input.json
python3.15 -B -m unittest discover -s labs\sdwan-cert-expiry -v
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/sdwan-cert-expiry/audit_certs.py --input labs/sdwan-cert-expiry/sample_input.json
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/sdwan-cert-expiry -v
```

## Expected Output Summary

- Returns exit code `0` when all certificates are `ok` (or `--no-fail-on-findings` is supplied), and exit code `2` when expired, revoked, critical, or duplicate-serial certificates are detected.
- Outputs deterministic JSON with `evidence`, `reference_date`, `summary`, `certificates`, and `findings`.
