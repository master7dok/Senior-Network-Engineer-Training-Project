# SD-WAN VPN Segmentation Lab

> **Simulated evidence (Device tested: 0):** All VPNs, prefixes, and leak tables are synthetic offline fixtures using RFC 1918 / RFC 5737 ranges.

## Objective

Audit Cisco Catalyst SD-WAN Service VPN isolation and inter-VPN route leaking policies using exact CIDR overlap analysis (`ipaddress` stdlib):

- Transport (`VPN 0`) or Management (`VPN 512`) leakage into Service VPNs (`CRITICAL`)
- Unauthorized inter-VPN route leaking outside the approved leak matrix (`CRITICAL`)
- Overbroad default route (`0.0.0.0/0` / `::/0`) leaks between Service VPNs (`CRITICAL`)
- Shared-service VPN leaks bypassing firewall inspection (`HIGH`)
- Overlapping RFC 1918 subnets across isolated Service VPNs (`MEDIUM`/`HIGH`)
- Out-of-range VPN IDs (`> 65530` or `< 0`)

## Files

- `audit_vpn_seg.py` — Offline VPN segmentation auditor CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic multi-VPN fixture
- `test_vpn_seg.py` — Unit tests (`unittest`)

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/sdwan-vpn-segmentation -v
python -B labs/sdwan-vpn-segmentation/audit_vpn_seg.py --input labs/sdwan-vpn-segmentation/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/sdwan-vpn-segmentation -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/sdwan-vpn-segmentation/audit_vpn_seg.py --input labs/sdwan-vpn-segmentation/sample_input.json
```

## Expected Output Summary

- Returns JSON report with `simulated_evidence: true`, `device_tested: 0`, `status` (`PASS`/`FAIL`), severity breakdown, and findings.
- Exit code `0` = PASS, `1` = FAIL, `2` = invalid input.
