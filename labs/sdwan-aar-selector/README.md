# SD-WAN AAR Path Selector (`sdwan-aar-selector`)

> **Simulated evidence (Device tested: 0)**: All application flows, preferred/backup color policies, SLA classes, and path telemetry in `sample_input.json` are synthetic RFC 1918 / RFC 5737 documentation data. No live Catalyst SD-WAN routers are contacted.

## Purpose

Simulates deterministic Catalyst SD-WAN Application-Aware Routing (AAR) path selection for each application flow:

1. Evaluates candidate `up` tunnels against the flow's `sla_class` (`max_latency_ms`, `max_jitter_ms`, `max_loss_pct`).
2. Prefers compliant tunnels matching `preferred_colors` (in order).
3. Falls back to compliant tunnels matching `backup_colors` (in order).
4. If no preferred or backup tunnel meets SLA, applies the policy `fallback_action`:
   - `strict-drop`: drops traffic (`action: "drop"`).
   - `best-of-worst`: picks the lowest-scoring degraded `up` tunnel (`action: "forward-degraded"`).
   - `last-resort` (default): picks the lowest-latency `up` tunnel (`action: "forward-last-resort"`).

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python3.15 -B labs\sdwan-aar-selector\select_aar_path.py --input labs\sdwan-aar-selector\sample_input.json
python3.15 -B -m unittest discover -s labs\sdwan-aar-selector -v
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/sdwan-aar-selector/select_aar_path.py --input labs/sdwan-aar-selector/sample_input.json
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/sdwan-aar-selector -v
```

## Expected Output Summary

- Returns exit code `0` for valid deterministic decisions (or `--fail-on-degraded` returns `2` if any flow is dropped or degraded).
- Prints deterministic JSON containing `evidence`, `summary`, and `decisions`.
