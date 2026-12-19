# Catalyst Center and Aruba Central Inventory Normalization (`labs/catc-aruba-central-normalizer`)

Offline **Python 3.11+ stdlib-only** multi-vendor normalizer combining Cisco Catalyst Center (`/network-device`) and HPE Aruba Central JSON records into one unified canonical schema reconciling StackWise/SVL vs VSF/VSX physical chassis counts and unifying `CC-SSS-TYP` site rollups.

## Usage
```bash
python3 -B normalize_catc_aruba.py --input sample_input.json
python3 -B -m unittest test_aruba_central_normalizer.py
```
