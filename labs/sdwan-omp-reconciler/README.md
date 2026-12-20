# SD-WAN OMP Route Reconciler (`sdwan-omp-reconciler`)

> **Simulated evidence (Device tested: 0)**: All VPNs, prefixes, TLOCs, and OMP route statuses in `sample_input.json` are synthetic RFC 1918 / RFC 5737 documentation data. No live `show sdwan omp routes` outputs are fetched.

## Purpose

Reconciles simulated OMP route tables between a `vsmart` controller and a target edge router (`vedge`) per `(vpn, prefix, tloc_ip, color)`:

- Identifies routes advertised by `vsmart` as valid/best that are **missing** on the edge.
- Identifies routes present on the edge as **stale/extra** (not advertised by `vsmart`).
- Detects **status mismatches** (e.g., `installed` vs `invalid` / `rejected` or missing `chosen`/`best` flag) and **origin mismatches**.
- Flags invalid CIDR prefixes or non-integer VPN IDs safely.

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python3.15 -B labs\sdwan-omp-reconciler\reconcile_omp.py --input labs\sdwan-omp-reconciler\sample_input.json
python3.15 -B -m unittest discover -s labs\sdwan-omp-reconciler -v
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/sdwan-omp-reconciler/reconcile_omp.py --input labs/sdwan-omp-reconciler/sample_input.json
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/sdwan-omp-reconciler -v
```

## Expected Output Summary

- Returns exit code `0` when controller and edge OMP views are reconciled cleanly, and exit code `2` when missing routes, stale routes, or status mismatches exist.
- Prints deterministic JSON containing `evidence`, `summary`, `missing_on_edge`, `extra_on_edge`, `status_mismatches`, and `errors`.
