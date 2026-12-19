# Multi-Site Firmware Compliance Analyzer (`labs/catc-swim-compliance-analyzer`)

Stdlib-only **Python 3.11+** analyzer evaluating Catalyst Center multi-site Golden Image compliance across 5 hardware families (`C9200L`, `C9300`, `C9500`, `C9606R`, `IE-3400`), respecting explicit OT manufacturing exceptions and flagging `Partial Collection Failure` stale software entries.

> **Offline Simulation Only:** Evaluates `sample_input.json` (zero live API access).

## Learning Objectives
1. Compare observed `softwareVersion` against family-specific and site-exception Golden Catalog versions.
2. Quarantine devices in `Partial Collection Failure` / `Unreachable` so stale cached versions don’t distort compliance scores.
3. Produce per-site and per-country upgrade backlogs for wave planners.

## Exit Codes
- `0`: 100% of trusted managed devices match approved Golden / site-exception images.
- `1`: Non-compliant versions or untrusted stale collection rows detected.
- `2`: Invalid JSON or missing Golden Catalog entries.

## Production Limitations & Extension Exercises
- Does not verify ROMMON FPGA sub-version requirements automatically; cross-check IOS-XE Release Notes before wave scheduling.
- **Extension:** Export CSV list ordered by site criticality (`manufacturing-plant` first vs `office`).

## Usage
```bash
python3 -B analyze_swim_compliance.py --input sample_input.json
python3 -B -m unittest test_swim_compliance_analyzer.py
```
