# StackWise and SVL Inventory Validator (`labs/catc-stack-svl-validator`)

Offline **Python 3.11+ stdlib-only** inspector auditing Catalyst 9300 StackWise rings and Catalyst 9500/9600 StackWise Virtual pairs collected from Catalyst Center / Command Runner for open-ring risks, missing Dual-Active Detection (`DAD`) Fast Hello links, version mismatches (`V-Mismatch`), and single-leg SVLs.

## Usage
```bash
python3 -B validate_stack_svl.py --input sample_input.json
python3 -B -m unittest test_stack_svl_validator.py
```
