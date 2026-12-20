# SD-WAN TLOC Consistency Checker (`sdwan-tloc-consistency`)

> **Simulated evidence (Device tested: 0)**: All TLOC tuples, public/private IPv4 endpoints, colors, and encapsulations in `sample_input.json` are synthetic RFC 1918 / RFC 5737 documentation data. No live device or controller queries are performed.

## Purpose

Validates simulated Catalyst SD-WAN TLOC announcements (`system_ip`, `color`, `encap`, `public_ip`, `private_ip`, `public_port`, `private_port`, `site_id`, `status`) for:

- Duplicate `(system_ip, color, encap)` TLOC tuple collisions across distinct sites or devices.
- Invalid SD-WAN color names or unsupported encapsulation types (valid: `ipsec`, `gre`).
- Asymmetric or invalid UDP port numbers (`1..65535`).
- Inactive TLOCs (`status != "installed"` / `"chosen"`) and missing RFC 1918 / RFC 5737 IPv4 syntax.
- `restrict` flag inconsistencies across dual-color branches.

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python3.15 -B labs\sdwan-tloc-consistency\check_tloc.py --input labs\sdwan-tloc-consistency\sample_input.json
python3.15 -B -m unittest discover -s labs\sdwan-tloc-consistency -v
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/sdwan-tloc-consistency/check_tloc.py --input labs/sdwan-tloc-consistency/sample_input.json
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/sdwan-tloc-consistency -v
```

## Expected Output Summary

- Returns exit code `0` when all TLOC definitions are valid and consistent, and exit code `2` when critical conflicts or invalid TLOCs exist.
- Outputs deterministic JSON with `evidence`, `summary`, and `findings`.
