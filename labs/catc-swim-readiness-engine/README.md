# SWIM Upgrade Readiness Engine (`labs/catc-swim-readiness-engine`)

Deterministic **Python 3.11+ stdlib-only** pre-flight gate evaluating switch readiness before Catalyst Center SWIM staging/activation: asserts `>= 2.5x` free flash across EVERY StackWise member (`flash-1`..`flash-N`), verified saved `startup-config`, `Managed` collection status, clean `packages.conf` Install Mode, and healthy redundant HA/PSU state.

## Usage
```bash
python3 -B evaluate_swim_readiness.py --input sample_input.json
python3 -B -m unittest test_swim_readiness_engine.py
```
