# SD-WAN Loop Prevention Lab

> **Simulated evidence (Device tested: 0):** All topology fixtures, prefix advertisements, and redistribution tables in this lab are synthetic offline examples using RFC 1918 / RFC 5737 documentation ranges. No live routers or controllers are contacted.

## Objective

Detect routing loop risks in Cisco Catalyst SD-WAN multi-homed branch and hub topologies before deploying changes:

- Mutual redistribution (`omp` <-> `bgp` / `ospf` / `eigrp`) missing inbound/outbound tag filters
- OMP origin loop reflection (prefix re-advertised back to its originating `site_id` or `system_ip`)
- BGP `as-override` enabled without `SoO` (Site-of-Origin) protection
- OSPF missing down-bit / route-tag loop prevention on dual-homed sites
- Duplicate `site_id` collision across distinct branches
- Directed advertisement cycle detection via DFS

## Files

- `detect_loops.py` — Offline loop detector CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic multi-site topology fixture (RFC 1918 / RFC 5737)
- `test_loops.py` — Unit tests (`unittest`)

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/sdwan-loop-prevention -v
python -B labs/sdwan-loop-prevention/detect_loops.py --input labs/sdwan-loop-prevention/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/sdwan-loop-prevention -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/sdwan-loop-prevention/detect_loops.py --input labs/sdwan-loop-prevention/sample_input.json
```

## Expected Output Summary

- Returns structured JSON containing `simulated_evidence: true`, `device_tested: 0`, `status` (`PASS` or `FAIL`), `summary` counts by severity, and detailed `findings` with concrete remediation steps.
- Exits with `0` when no `CRITICAL`/`HIGH` loop risks exist, `1` when loop risks are detected, and `2` on invalid input.
