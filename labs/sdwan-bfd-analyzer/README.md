# SD-WAN BFD Session Analyzer (`sdwan-bfd-analyzer`)

> **Simulated evidence (Device tested: 0)**: All BFD session states, flap counts, RTT values, and peer system IPs in `sample_input.json` are synthetic RFC 1918 / RFC 5737 documentation fixtures. No live `show sdwan bfd sessions` commands are run.

## Purpose

Analyzes simulated Catalyst SD-WAN IPsec/GRE BFD mesh sessions for operational health and instability:

- Flags `down` and `init` / `admin-down` sessions.
- Flags flapping sessions exceeding `max_transitions` (default `3`).
- Detects aggressive or non-standard detection timers (`detect_multiplier`, `hello_interval_ms`).
- Summarizes health percentage per transport color (`local_color` -> `remote_color`) and overall mesh availability.

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python3.15 -B labs\sdwan-bfd-analyzer\analyze_bfd.py --input labs\sdwan-bfd-analyzer\sample_input.json
python3.15 -B -m unittest discover -s labs\sdwan-bfd-analyzer -v
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/sdwan-bfd-analyzer/analyze_bfd.py --input labs/sdwan-bfd-analyzer/sample_input.json
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/sdwan-bfd-analyzer -v
```

## Expected Output Summary

- Returns exit code `0` when all sessions are `up` and stable (or `--no-fail-on-findings` is supplied), and exit code `2` when critical down/flapping sessions exist.
- Prints deterministic JSON containing `evidence`, `summary`, `by_color`, and `findings`.
