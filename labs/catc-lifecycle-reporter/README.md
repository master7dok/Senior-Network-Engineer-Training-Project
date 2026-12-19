# Network Device Lifecycle Report Generator (`labs/catc-lifecycle-reporter`)

Stdlib-only **Python 3.11+** Catalyst Center lifecycle auditor mapping hardware PIDs (`platformId`) and OS releases against EoSW / LDOS horizons across 50 sites to drive hardware refresh budgets cleanly.

## Usage
```bash
python3 -B generate_lifecycle_report.py --input sample_input.json
python3 -B -m unittest test_lifecycle_reporter.py
```
