# SD-WAN Migration Readiness Lab

> **Simulated evidence (Device tested: 0):** All pre-migration readiness gates and evidence states are synthetic offline examples.

## Objective

Evaluate fail-closed Go / Conditional-Go / No-Go migration readiness gates for transitioning legacy WAN branches to Cisco Catalyst SD-WAN (`cEdge`):

- Mandatory gates with `FAIL` or `UNKNOWN` status immediately return `NO_GO`
- Empty gate lists or topologies where **ALL gates are `NOT_APPLICABLE` NEVER return `GO`** — they fail closed with `NO_GO` (`INSUFFICIENT_EVIDENCE_ALL_NOT_APPLICABLE`)
- Valid `WARN` gates (or optional gate failures) return `CONDITIONAL_GO`
- Only when at least one mandatory gate is `PASS` and zero mandatory gates are `FAIL`/`UNKNOWN` (and zero `WARN`s) does the engine return `GO`

## Files

- `check_readiness.py` — Offline migration readiness gate engine CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic branch migration readiness assessment
- `test_readiness.py` — Unit tests (`unittest`)

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/sdwan-migration-readiness -v
python -B labs/sdwan-migration-readiness/check_readiness.py --input labs/sdwan-migration-readiness/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/sdwan-migration-readiness -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/sdwan-migration-readiness/check_readiness.py --input labs/sdwan-migration-readiness/sample_input.json
```

## Expected Output Summary

- Returns JSON report with `simulated_evidence: true`, `device_tested: 0`, `decision` (`GO` / `CONDITIONAL_GO` / `NO_GO`), `reason`, gate counts, `blocking_gates`, and `warning_gates`.
- Exit code `0` = `GO` or `CONDITIONAL_GO`, `1` = `NO_GO`, `2` = invalid input.
