# EVPN VTEP / NVE Inventory & Anycast VIP Auditor Lab

> **Simulated evidence (Device tested: 0):** NVE interface states, PIP/VIP bindings, peer statuses, and VNI memberships are synthetic offline snapshots.

## Objective

Audit leaf NVE/VTEP operational state across an EVPN fabric to catch underlay/overlay identity conflicts before traffic blackholing occurs:

- **NVE Interface & Source-Interface**: Verifies `nve1` is `up` and bound to `source-interface loopback0`.
- **Control-Plane Host Reachability**: Enforces `host-reachability protocol bgp` instead of `flood-and-learn`.
- **PIP vs Anycast VIP Hygiene**: Ensures Primary IPs (PIPs) are globally unique per leaf while vPC leaf pairs share an identical, collision-free Anycast VIP.
- **NVE Peer & VNI Completeness**: Flags `DOWN` NVE peers, self-peering loops, and missing/unexpected VNI bindings.

## Files

- `audit_vtep_inventory.py` — Offline VTEP / NVE inventory auditor CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic 4-leaf snapshot covering vPC and EVPN-ESI VTEP faults
- `test_vtep_inventory.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, schema, commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Fabric identifier (default `"EVPN-VTEP-INVENTORY"`) |
| `expected_vnis` | `integer[]` | No | Fabric-wide baseline VNIs (`1..16777215`) |
| `vteps` | `array` | Yes | Per-leaf NVE, PIP/VIP, VNI, and NVE peer snapshots |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/evpn-vtep-inventory -v
python -B labs/evpn-vtep-inventory/audit_vtep_inventory.py --input labs/evpn-vtep-inventory/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/evpn-vtep-inventory -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/evpn-vtep-inventory/audit_vtep_inventory.py --input labs/evpn-vtep-inventory/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `audit_vtep_inventory.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`) with 6 findings:

- `n9k-leaf-01b`: `source-interface` is `loopback1` instead of `loopback0`, missing VNI `10020`, and NVE peer `10.255.0.4` is `DOWN`
- `VPC-PAIR-01`: Anycast VIP mismatch (`10.255.255.1` vs `10.255.255.2`)
- `n9k-leaf-03`: `host-reachability protocol` is `flood-and-learn` instead of `bgp`
- `fabric`: Duplicate PIP `10.255.0.3` shared by `n9k-leaf-03` and `n9k-leaf-04`

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All VTEPs healthy, unique PIPs, paired VIPs, BGP reachability, and full VNI parity |
| `1` | `WARN` — Non-blocking anomalies only (e.g., extra VNI bindings or non-`nve1` interface name) |
| `2` | `FAIL` or `ERROR` — Blocking VTEP fault or malformed input |

## Practical Engineering Interpretation

1. **PIP Must Always Be Unique, Even in vPC Pairs:** vPC peers share a secondary Anycast VIP for dual-homed host reachability, but each leaf retains a distinct Primary IP (PIP) for orphan-port traffic, Type-3 IMET BUM replication, and underlay troubleshooting.
2. **Anycast VIP Mismatch Breaks Dual-Homed Symmetry:** If Peer-A and Peer-B advertise different VIPs (or one uses `loopback1`), remote leaves lose ECMP aliasing and blackhole return frames.
