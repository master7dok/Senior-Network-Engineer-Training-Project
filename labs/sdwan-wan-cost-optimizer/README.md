# SD-WAN WAN Cost Optimizer Lab

> **Simulated evidence (Device tested: 0):** All circuit pricing, SLA measurements, and application profiles are synthetic offline planning data.

## Objective

Evaluate MPLS, Business Internet (DIA), and LTE/5G transport circuits across sites against application SLA requirements (`latency`, `jitter`, `loss`) and monthly bandwidth budgets to recommend cost-optimal primary/backup assignments:

- Matches each application to the lowest cost-per-Mbps SLA-compliant circuit with available capacity
- Identifies secondary backup transport for `critical` applications (flags single-point-of-failure if unavailable)
- Calculates `baseline_monthly_usd`, `optimized_monthly_usd`, `monthly_savings_usd`, and `savings_pct`
- Flags applications with no SLA-compliant transport circuit

## Files

- `optimize_wan_cost.py` — Offline WAN cost optimizer CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic multi-site transport pricing and app SLAs
- `test_cost.py` — Unit tests (`unittest`)

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/sdwan-wan-cost-optimizer -v
python -B labs/sdwan-wan-cost-optimizer/optimize_wan_cost.py --input labs/sdwan-wan-cost-optimizer/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/sdwan-wan-cost-optimizer -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/sdwan-wan-cost-optimizer/optimize_wan_cost.py --input labs/sdwan-wan-cost-optimizer/sample_input.json
```

## Expected Output Summary

- Prints JSON report with `simulated_evidence: true`, `device_tested: 0`, `status` (`OPTIMIZED`/`WARNINGS`), cost savings summary, per-site app assignments, and findings.
- Exit code `0` = all SLAs satisfied, `1` = SLA violation or critical SPOF detected, `2` = input error.
