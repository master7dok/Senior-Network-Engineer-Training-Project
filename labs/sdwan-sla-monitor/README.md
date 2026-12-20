# SD-WAN SLA Monitor (`sdwan-sla-monitor`)

> **Simulated evidence (Device tested: 0)**: All latency, jitter, packet loss, and tunnel probe samples in `sample_input.json` are synthetic RFC 1918 / RFC 5737 documentation data. No live `show sdwan app-route stats` commands are executed.

## Purpose

Evaluates simulated Catalyst SD-WAN application-aware routing (AAR) SLA class telemetry per tunnel against named SLA thresholds (`max_latency_ms`, `max_jitter_ms`, `max_loss_pct`):

- Reports per-tunnel compliance (`compliant` vs `violated`) for each referenced SLA class (e.g., `voice`, `video`, `critical-data`).
- Lists exact breached metrics and measured deltas.
- Validates negative or out-of-range metrics (e.g., loss outside `0..100%`) safely.

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python3.15 -B labs\sdwan-sla-monitor\evaluate_sla.py --input labs\sdwan-sla-monitor\sample_input.json
python3.15 -B -m unittest discover -s labs\sdwan-sla-monitor -v
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/sdwan-sla-monitor/evaluate_sla.py --input labs/sdwan-sla-monitor/sample_input.json
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/sdwan-sla-monitor -v
```

## Expected Output Summary

- Returns exit code `0` when all tunnel probes satisfy every SLA class (or `--no-fail-on-breach` is supplied), and exit code `2` when one or more SLA breaches are detected.
- Prints deterministic JSON containing `evidence`, `summary`, and `evaluations`.
