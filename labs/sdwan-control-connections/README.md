# SD-WAN Control Connections Checker (`sdwan-control-connections`)

> **Simulated evidence (Device tested: 0)**: All control-plane session records, system IPs, public/private endpoints, and peer types in `sample_input.json` are synthetic RFC 1918 / RFC 5737 documentation data. No live `show sdwan control connections` commands are executed.

## Purpose

Evaluates simulated Catalyst SD-WAN control-plane DTLS/TLS sessions from edge routers (`vedge`) and controllers (`vsmart`, `vmanage`, `vbond`) against expected redundancy policy:

- Verifies active (`state == "up"`) connections to required minimum numbers of `vsmart` and `vmanage` controllers.
- Flags sessions stuck in transient states (`challenge`, `connect`, `handshake`, `down`).
- Detects missing protocol encryption expectations (e.g., unexpected unencrypted or unknown transport protocol) and expired/unverified peer states.
- Reports `last_error` root-cause hints (e.g., `CRTVERFL`, `BIDNVERFL`, `NO-CTRL-CONN`, `TMO-EXP`).

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python3.15 -B labs\sdwan-control-connections\check_control.py --input labs\sdwan-control-connections\sample_input.json
python3.15 -B -m unittest discover -s labs\sdwan-control-connections -v
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/sdwan-control-connections/check_control.py --input labs/sdwan-control-connections/sample_input.json
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/sdwan-control-connections -v
```

## Expected Output Summary

- Returns exit code `0` when every device meets minimum `vsmart`/`vmanage` `up` session thresholds and has no down/error sessions; exit code `2` when critical control-plane degradation is found.
- Emits deterministic JSON containing `evidence`, `summary`, `device_reports`, and `findings`.
