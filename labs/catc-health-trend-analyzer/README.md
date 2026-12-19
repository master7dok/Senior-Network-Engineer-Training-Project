# Device Health Trend Analyzer (`labs/catc-health-trend-analyzer`)

Offline **Python 3.11+ stdlib-only** Assurance trend analyzer identifying chronic slow memory/CPU leaks (`monotonic rise >= threshold`), interface error growth rates, and `No Data` missing telemetry windows prior to unexpected hardware crashes.

## Usage
```bash
python3 -B analyze_health_trends.py --input sample_input.json
python3 -B -m unittest test_health_trend_analyzer.py
```
