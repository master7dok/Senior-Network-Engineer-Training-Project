# Enterprise Change Report Generator (`labs/catc-change-report-generator`)

Offline **Python 3.11+ stdlib-only** generator comparing pre-change and post-change Catalyst Center / IOS-XE verification snapshots (`softwareVersion`, OSPF peers, BGP peers, LACP bundled links, CRC errors) to output reproducible SOC2/CAB change evidence and trigger deterministic rollback abort on regressions.

## Usage
```bash
python3 -B generate_change_report.py --input sample_input.json
python3 -B -m unittest test_change_report_generator.py
```
