# EVPN VLAN-to-VNI & L3VNI Auditor Lab

> **Simulated evidence (Device tested: 0):** Leaf VLAN, L2VNI, and L3VNI mappings are synthetic offline snapshots.

## Objective

Audit Layer-2 VLAN-to-VNI (`vn-segment`) and Layer-3 VRF-to-L3VNI bindings across EVPN leaf switches before pushing configuration changes:

- **VLAN & VNI Bounds**: Enforces IEEE 802.1Q VLAN `1..4094` and 24-bit VNI `1..16777215`.
- **Reserved VLAN Guards**: Blocks platform/legacy reserved ranges (`1002-1005`, `3968-4094` by default) and warns on default VLAN `1` EVPN mapping.
- **`vn-segment` Collision Detection**: Flags duplicate L2VNI assignments across different VLANs (local or fabric-wide) and L2/L3 VNI overlaps.
- **Cross-Leaf Parity**: Detects inconsistent VLAN-to-L2VNI mappings or VRF-to-L3VNI drift between leaves.
- **L3VNI Uniqueness**: Ensures a strict 1:1 mapping between tenant VRFs and L3VNIs.

## Files

- `audit_vlan_vni.py` — Offline VLAN/VNI & L3VNI auditor CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic 2-leaf snapshot exercising reserved VLANs, `vn-segment` collisions, VLAN-to-VNI drift, and shared L3VNIs
- `test_vlan_vni.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, schema, commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Fabric identifier (default `"EVPN-VLAN-VNI"`) |
| `reserved_vlan_ranges` | `array` | No | Custom reserved ranges (`[[1002, 1005], [3968, 4094]]` default) |
| `leaves` | `array` | Yes | Leaf objects containing `hostname`, `l2_mappings[]`, and `l3_vnis[]` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/evpn-vlan-vni-auditor -v
python -B labs/evpn-vlan-vni-auditor/audit_vlan_vni.py --input labs/evpn-vlan-vni-auditor/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/evpn-vlan-vni-auditor -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/evpn-vlan-vni-auditor/audit_vlan_vni.py --input labs/evpn-vlan-vni-auditor/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `audit_vlan_vni.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `RESERVED_VLAN_GUARD`: `n9k-leaf-01` maps reserved VLAN `3968` to L2VNI `13968`
- `VLAN_TO_VNI_MISMATCH`: VLAN `20` maps to `10020` on `n9k-leaf-01` vs `10099` on `n9k-leaf-02`
- `VN_SEGMENT_COLLISION`: L2VNI `10010` is mapped to both VLAN `10` and VLAN `30`
- `L3VNI_UNIQUENESS`: L3VNI `50002` is shared across `DEV` (`n9k-leaf-01`) and `QA` (`n9k-leaf-02`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All VLAN-to-VNI and VRF-to-L3VNI mappings are collision-free and symmetric |
| `1` | `WARN` — Non-blocking warning only (e.g., VLAN `1` mapped to an L2VNI) |
| `2` | `FAIL` or `ERROR` — Any collision, reserved VLAN violation, cross-leaf drift, or malformed input |

## Practical Engineering Interpretation

1. **Why VLAN-to-VNI Drift Breaks Bridging:** VXLAN encapsulates frames using VNI, not the local dot1q VLAN tag. If Leaf-01 sends VLAN 20 frames on VNI `10020` while Leaf-02 expects VNI `10099`, hosts in the same subnet silently fail ARP and unicast communication.
2. **Never Share an L3VNI Across VRFs:** In Symmetric IRB, the L3VNI identifies the tenant VRF routing table on the egress VTEP; sharing an L3VNI leaks or misroutes traffic between tenants.
