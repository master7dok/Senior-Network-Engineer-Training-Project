# Multisite Configuration Compliance Checker (`labs/catc-multisite-config-compliance`)

Offline **Python 3.11+ stdlib-only** configuration compliance engine checking Golden baselines (NTP, Syslog, SNMPv3, SSHv2, legacy insecure removals) per site region while filtering cosmetic `! comment` noise to prevent false-positive compliance alerts.

## Usage
```bash
python3 -B check_multisite_compliance.py --input sample_input.json
python3 -B -m unittest test_multisite_compliance.py
```
