# Logical Device and Physical Chassis Reconciler (`labs/catc-logical-physical-reconciler`)

Deterministic **Python 3.11+ stdlib-only** reconciler expanding Catalyst Center logical switch records (`StackWise` / `StackWise Virtual` comma-delimited serial strings) into physical hardware chassis entries, identifying mixed-PID stacks, duplicate serials post-RMA, and stale member counts.

> **Offline Simulation Only:** Processes synthetic JSON (`sample_input.json`, zero real device calls or credentials).

## Learning Objectives
1. Expand 1 logical device record into N atomic physical chassis serials positionally paired with `platformId`.
2. Catch duplicate chassis serials across two distinct logical hostnames and flag null/uncollected serials cleanly.
3. Quantify exact ratio between logical control planes and physical hardware assets for SmartNet/NetBox accuracy.

## Important Functions
- `expand_logical_inventory()`: Normalizes comma-separated `serialNumber` / `platformId` strings safely when either is `null` or shorter than member length.
- `find_reconciliation_anomalies()`: Detects duplicate serials, serial count mismatches vs `expectedMemberCount`, and `Partial Collection Failure` stale blocks.

## Exit Codes
- `0` (`CLEAN`): Logical-to-physical expansion complete with zero duplicate serials and zero member mismatches.
- `1` (`ANOMALIES`): Duplicate RMA serials, member count mismatches, or partial collection holds found.
- `2` (`ERROR`): Malformed JSON or missing root `devices` list.

## Production Limitations & Extension Exercises
- Relies on `/network-device` string packing; multi-PID hybrid stacks should also verify `/physical-component` entity indexes.
- **Extension:** Export NetBox `dcim/virtual-chassis` payload structure via `--json-out`.

## Usage
```bash
python3 -B reconcile_logical_physical.py --input sample_input.json
python3 -B -m unittest test_logical_physical_reconciler.py
```
