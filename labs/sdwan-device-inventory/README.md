# SD-WAN Device Inventory Auditor (`sdwan-device-inventory`)

> **Simulated evidence (Device tested: 0)**: All fixture data, system IPs, hostnames, serial numbers, and software versions in `sample_input.json` are synthetic RFC 1918 / RFC 5737 documentation examples. No live Catalyst SD-WAN Manager API calls are made.

## Purpose

Audits a simulated Cisco Catalyst SD-WAN Manager device inventory export (`vmanage` / `vbond` / `vsmart` / `vedge`) for:

- Duplicate `system_ip` or `site_id` collisions (where non-controller edge nodes share a `system_ip` or invalid `site_id` values occur).
- Reachability anomalies (`reachability != "reachable"`).
- Control-plane/data-plane template sync drift (`config_status != "In Sync"`).
- Unsupported or below-baseline software versions (configurable `min_edge_version` / `min_controller_version`).
- Invalid RFC 1918 / RFC 5737 `system_ip` syntax or missing required fields.

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python3.15 -B labs\sdwan-device-inventory\audit_inventory.py --input labs\sdwan-device-inventory\sample_input.json
python3.15 -B -m unittest discover -s labs\sdwan-device-inventory -v
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/sdwan-device-inventory/audit_inventory.py --input labs/sdwan-device-inventory/sample_input.json
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/sdwan-device-inventory -v
```

## Expected Output Summary

- Returns exit code `0` when no critical findings exist (or `--no-fail-on-findings` is supplied), and exit code `2` when critical findings (duplicate `system_ip`, unreachable controller, or invalid record) are detected.
- Prints a deterministic JSON audit report containing `summary`, `counts_by_personality`, and `findings` (`severity`, `category`, `device`, `message`).
