# Nexus vPC Consistency Parameter Auditor Lab

> **Simulated evidence (Device tested: 0):** Peer-A and Peer-B vPC parameter snapshots are synthetic offline fixtures.

## Objective

Audit Cisco Nexus vPC configuration parity across Peer-A and Peer-B before enabling or modifying vPC port-channels, preventing silent traffic blackholes and member-port suspension:

- **Global Type-1 (`TYPE1_GLOBAL`)**: `domain_id`, `stp_mode`, `stp_priority`, `lacp_system_priority`, `peer_switch`
- **Interface Type-1 (`TYPE1_INTERFACE`)**: `mtu`, `native_vlan`, `port_channel_mode`
- **VLAN Consistency (`TYPE1_VLAN`)**: `allowed_vlans` (supports both integer arrays and Cisco range strings such as `"10,20,30-32"`)
- **Type-2 Operational Warning (`TYPE2_WARNING`)**: `peer_gateway` asymmetry or disabled state
- **Missing / Unpaired Configuration (`MISSING_CONFIG`)**: omitted/null required parameters or vPC IDs defined on only one peer

## Files

- `audit_vpc_consistency.py` — Offline vPC consistency parameter auditor CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic Peer-A / Peer-B fixture exercising all five finding categories
- `test_vpc_consistency.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `vpc_pair_name` | `string` | No | Pair identifier (default `"VPC-PAIR"`) |
| `peer_a` | `object` | Yes | Peer-A config (`hostname`, `global`, `vpcs[]`) |
| `peer_b` | `object` | Yes | Peer-B config (`hostname`, `global`, `vpcs[]`) |

`peer_*.global`:

| Field | Type | Description |
| --- | --- | --- |
| `domain_id` | `integer (1..1000)` | vPC domain ID |
| `stp_mode` | `"rapid-pvst"` \| `"mst"` \| `"pvst"` | Spanning-Tree protocol mode |
| `stp_priority` | `integer (multiple of 4096, 0..61440)` | Spanning-Tree bridge priority |
| `lacp_system_priority` | `integer (1..65535)` | Global LACP system priority |
| `peer_switch` | `boolean` | vPC `peer-switch` STP root alignment |
| `peer_gateway` | `boolean` | vPC `peer-gateway` L3 MAC interception |

Each object in `peer_*.vpcs[]`:

| Field | Type | Description |
| --- | --- | --- |
| `vpc_id` | `integer (1..4096)` | Unique vPC identifier on that peer |
| `port_channel` | `string` | Port-channel label (e.g. `"Po10"`) |
| `mtu` | `integer (64..9216)` | Interface MTU |
| `native_vlan` | `integer (1..4094)` | Trunk native VLAN |
| `port_channel_mode` | `"active"` \| `"passive"` \| `"on"` | Channel-group mode |
| `allowed_vlans` | `integer[]` \| `string` | Allowed VLANs (array or Cisco range string) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/nexus-vpc-consistency -v
python -B labs/nexus-vpc-consistency/audit_vpc_consistency.py --input labs/nexus-vpc-consistency/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/nexus-vpc-consistency -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/nexus-vpc-consistency/audit_vpc_consistency.py --input labs/nexus-vpc-consistency/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `audit_vpc_consistency.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`) with 5 categorized findings across 3 vPCs:

- `TYPE1_GLOBAL` (`1`): `stp_priority` mismatch (`4096` on `n9k-leaf-01a` vs `8192` on `n9k-leaf-01b`)
- `TYPE2_WARNING` (`1`): `peer_gateway` mismatch (`true` vs `false`)
- `TYPE1_INTERFACE` (`1`): `vpc-10` `mtu` mismatch (`9216` vs `1500`)
- `TYPE1_VLAN` (`1`): `vpc-20` `allowed_vlans` mismatch (`[100, 101, 102]` vs `[100, 101]`; `only_peer_a=[102]`)
- `MISSING_CONFIG` (`1`): `vpc-30` defined on `n9k-leaf-01a` only (orphan port on Peer-A, missing on `n9k-leaf-01b`)

Note that `vpc-10` `allowed_vlans` (`"10,20,30-32"` vs `[10, 20, 30, 31, 32]`) normalizes to the identical VLAN set and produces no false positive.

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — Full global, interface, and VLAN parity across both peers |
| `1` | `WARN` — Zero Type-1 / missing findings, but `TYPE2_WARNING` present (`peer_gateway` mismatch or disabled) |
| `2` | `FAIL` or `ERROR` — Any `TYPE1_GLOBAL`, `TYPE1_INTERFACE`, `TYPE1_VLAN`, `MISSING_CONFIG`, or malformed input |

## Practical Engineering Interpretation

1. **Why Type-1 Mismatches Cause Outages:** NX-OS immediately suspends mismatched vPC member ports (or tears down the vPC peer-link on global Type-1 drift) rather than risking L2 loops or silent asymmetric drops. Even when `graceful consistency-check` is enabled, only the secondary peer's mismatched port-channel suspends instead of both—meaning half the bandwidth and orphan-port vulnerability still occur.
2. **Always Normalize VLAN Ranges Before Diffing:** Operational engineers frequently compare raw text lines (`10,20,30-32` vs `10,20,30,31,32`) and miss genuine single-VLAN omissions (`VLAN 102` missing on Peer-B in `vpc-20`), which cause silent unicast blackholing for flows hashed to Peer-B.
