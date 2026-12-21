# NX-OS L3 Underlay, SVI, VRF, HSRP/vPC, ECMP & BFD Health Auditor Lab

> **Simulated evidence (`device_tested=0`):** All telemetry snapshots in `sample_input.json` are synthetic offline NX-OS fixtures using RFC 1918 / RFC 5737 addresses. Zero SSH/SNMP/NX-API calls are performed.

## Objective

Audit Cisco NX-OS L3 underlay, SVI, and VRF routing health deterministically offline before and after maintenance windows:

- **RIB vs FIB Installation Parity**: Verify `fib_prefixes == rib_prefixes`, catch missing hardware routes (TCAM/LPM exhaustion), stale/orphaned FIB entries (`fib > rib`), and `hw_programming_errors`.
- **OSPF & BGP Neighbor Health**: Enforce `FULL` adjacency (permitting `2WAY` strictly between `DROTHER` peers) and `Established` BGP sessions with prefix-receipt sanity checks.
- **HSRP + vPC `peer-gateway` Alignment**: Detect disabled `peer-gateway` on vPC switches, vPC peer-link down states, HSRP dual-active split-brain, VIP mismatches, and disabled `preempt`.
- **ECMP Path Symmetry**: Detect RIB/FIB path-count drops, single-path loss of redundancy, and mixed-speed ECMP bundles (e.g., `100G` + `25G`).
- **BFD Session State**: Flag `Down` BFD sessions and detect control-plane desynchronization when BGP remains `Established` while BFD is `Down`.

## File Manifest

| File | Purpose |
| --- | --- |
| `check_routing_health.py` | Stdlib-only NX-OS routing health auditor (`json` and `md` outputs). |
| `sample_input.json` | 3 synthetic Nexus 9000 switches (`dc1-leaf-01` healthy, `dc1-leaf-02` vPC/HSRP/BFD fault, `dc1-spine-01` RIB/FIB/OSPF/ECMP fault). |
| `test_routing_health.py` | 7 `unittest` tests covering positive, negative, contradictory, missing-data, boundary, and CLI cases. |
| `README.md` | Schema documentation, run instructions, expected output, and engineering interpretation. |

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `audit_id` | `string` | No | Identifier for the audit run. |
| `devices` | `list[object]` | Yes | Non-empty list of switch snapshots. |

Per-device fields inside `devices[]`:

| Field | Type | Description |
| --- | --- | --- |
| `hostname` | `string` | Unique switch name. |
| `platform` | `string` | Nexus model (e.g., `N9K-C93180YC-FX3`). |
| `role` | `string` | Fabric role (`vpc-leaf`, `spine`, etc.). |
| `vpc_enabled` | `bool` | Whether vPC domain is configured. |
| `vpc_peer_gateway` | `bool` | Whether `peer-gateway` is enabled under `vpc domain`. |
| `vpc_peer_link_up` | `bool` | Operational state of the vPC peer-link. |
| `vrfs[]` | `list[object]` | `{name, rib_prefixes, fib_prefixes, hw_programming_errors}`. |
| `svis[]` | `list[object]` | `{interface, vrf, admin_up, oper_up}`. |
| `ospf_neighbors[]` | `list[object]` | `{vrf, neighbor_id, interface, state, local_role, peer_role}`. |
| `bgp_neighbors[]` | `list[object]` | `{vrf, neighbor_ip, state, prefixes_received, expect_prefixes}`. |
| `hsrp_groups[]` | `list[object]` | `{interface, vrf, group, local_state, peer_state, preempt, virtual_ip, peer_virtual_ip}`. |
| `ecmp_groups[]` | `list[object]` | `{vrf, prefix, expected_paths, installed_rib_paths, installed_fib_paths, link_speeds_gbps}`. |
| `bfd_sessions[]` | `list[object]` | `{vrf, neighbor_ip, interface, client, state, tx_interval_ms, rx_interval_ms, multiplier}`. |

## Run Commands

### Windows PowerShell

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'; python -B -m unittest discover -s labs/nexus-routing-health -v
$env:PYTHONDONTWRITEBYTECODE='1'; python -B labs/nexus-routing-health/check_routing_health.py --input labs/nexus-routing-health/sample_input.json --format json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/nexus-routing-health -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/nexus-routing-health/check_routing_health.py --input labs/nexus-routing-health/sample_input.json --format json
```

## Expected / Documented Output (`Simulated evidence`)

Running against `sample_input.json` returns exit code `2` (`overall_status: "CRITICAL"`):

- `dc1-leaf-01`: `HEALTHY` (`0` critical, `0` warning).
- `dc1-leaf-02`: `CRITICAL` (`VPC_PEER_GATEWAY_DISABLED`, `HSRP_DUAL_ACTIVE`, `BFD_CONTROL_PLANE_DESYNC`).
- `dc1-spine-01`: `CRITICAL` (`FIB_HW_PROGRAMMING_ERROR`, `RIB_FIB_PARITY_MISMATCH`, `OSPF_NEIGHBOR_NOT_FULL`), `WARNING` (`BGP_ZERO_PREFIXES_RECEIVED`, `ECMP_PATH_ASYMMETRY`, `ECMP_BANDWIDTH_ASYMMETRY`).

Exit codes: `0` (healthy / below `--fail-on`), `1` (input/schema/IO error), `2` (findings meet `--fail-on`, default `critical`).

## Practical Engineering Interpretation

1. **vPC `peer-gateway` + HSRP**: In NX-OS vPC fabrics, disabling `peer-gateway` causes silent L3 drops when NAS/load-balancers reply to the peer's MAC instead of the HSRP virtual MAC. Dual-`ACTIVE` HSRP indicates peer-link VLAN or vPC consistency failure.
2. **RIB vs FIB Divergence**: Even 1–2 missing FIB entries or non-zero `hw_programming_errors` indicates ASIC table exhaustion or forwarding programming stalls — traffic will blackhole despite `show ip route` looking healthy.
3. **Preconditions & Rollback**: Always capture `checkpoint pre-l3-change` and `show ip route summary vrf all` before remediation; restore via `rollback running-config checkpoint pre-l3-change` if control-plane convergence degrades.
