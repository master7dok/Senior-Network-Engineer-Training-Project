# Catalyst Center and NetBox Reconciliation Tool (`labs/catc-netbox-reconciler`)

Offline **Python 3.11+ stdlib-only** reconciliation engine comparing Intended NetBox CMDB inventory against Observed Catalyst Center records—supporting lifecycle states (`planned`, `staged`, `active`), stack serial matching, site drift detection, and strictly **non-destructive** conflict classification.

> **Offline Simulation Only:** Evaluates `sample_input.json` (zero live API writes).

## Learning Objectives
1. Never auto-delete `planned` or `staged` NetBox assets absent from live controller polling.
2. Expand comma-separated stack serials cleanly so NetBox hardware matches Catalyst stacks 1:N.
3. Quarantine `Partial Collection Failure` observations so stale cache data never corrupts CMDB.

## Usage
```bash
python3 -B reconcile_catc_netbox.py --input sample_input.json
python3 -B -m unittest test_catc_netbox_reconciler.py
```
