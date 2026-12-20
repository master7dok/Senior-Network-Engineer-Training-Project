# SD-WAN QoS Planner Lab

> **Simulated evidence (Device tested: 0):** All circuit bandwidths, queue profiles, and DSCP mappings are synthetic offline planning data.

## Objective

Plan and validate Cisco Catalyst SD-WAN multi-queue QoS policies (`LLQ`/`CBWFQ`) across WAN transports with encapsulation overhead awareness:

- Calculate effective usable bandwidth after shaping percentage and IPsec/GRE encapsulation overhead
- Compute per-queue allocation (kbps/Mbps) and strict-priority LLQ burst size (`bc = rate * 10ms / 8`)
- Detect total bandwidth over-allocation (`> 100%`)
- Enforce strict-priority (`LLQ`) ceiling (default `<= 30%`)
- Check concurrent voice call capacity against reserved priority bandwidth
- Detect missing control/routing queue, duplicate DSCP mappings, and missing `class-default`

## Files

- `plan_qos.py` — Offline SD-WAN QoS planner CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic WAN circuits and queue profile
- `test_qos.py` — Unit tests (`unittest`)

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/sdwan-qos-planner -v
python -B labs/sdwan-qos-planner/plan_qos.py --input labs/sdwan-qos-planner/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/sdwan-qos-planner -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/sdwan-qos-planner/plan_qos.py --input labs/sdwan-qos-planner/sample_input.json
```

## Expected Output Summary

- Returns JSON report with `simulated_evidence: true`, `device_tested: 0`, `status` (`PASS`/`FAIL`), per-circuit queue bandwidth plans, and validation findings.
- Exit code `0` = PASS, `1` = FAIL (CRITICAL/HIGH findings), `2` = input error.
