# EVPN Underlay Reachability, MTU & ECMP Auditor Lab

> **Simulated evidence (Device tested: 0):** All node loopback tables, `/31` links, BFD states, and ping probes are synthetic offline snapshots.

## Objective

Verify that an IP Clos underlay is genuinely ready for VXLAN EVPN encapsulation rather than relying on misleading standard 64-byte ICMP pings:

- **VTEP `/32` Loopback Advertisement**: Verifies every leaf defines a `/32` `vtep_loopback` and advertises it into OSPF/IS-IS/eBGP.
- **`/31` Point-to-Point Subnet Alignment**: Detects subnet mismatches, non-`/31` masks, and duplicate P2P interface IPs.
- **Adjacency & BFD Health**: Flags non-established IGP/eBGP sessions and `DOWN`/`MISSING` BFD sessions.
- **End-to-End Jumbo MTU Consistency**: Enforces symmetric link MTU >= `required_mtu` (default `9216`) and correlates DF-bit jumbo ping failures.
- **ICMP Ping vs True ECMP/MTU Health**: Separates VTEP pairs where standard ICMP passes (`icmp_standard_ok: true`) from pairs with full ECMP width and verified jumbo framing (`false_green_ping_pairs`).

## Files

- `audit_underlay_reachability.py` — Offline EVPN underlay auditor CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic 2-spine / 3-leaf OSPF underlay exhibiting MTU, BFD, adjacency, VTEP advertisement, and false-green ping faults
- `test_underlay_reachability.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, schema, commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Fabric identifier (default `"EVPN-UNDERLAY"`) |
| `required_mtu` | `integer (1500..9216)` | No | Minimum underlay MTU (default `9216`) |
| `bfd_required` | `boolean` | No | Whether `MISSING` BFD is `FAIL` (`true`) or `WARN` (`false`) |
| `nodes` | `array` | Yes | Spine and leaf node snapshots |
| `p2p_links` | `array` | Yes | `/31` spine-leaf link definitions and adjacency/BFD states |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/evpn-underlay-reachability -v
python -B labs/evpn-underlay-reachability/audit_underlay_reachability.py --input labs/evpn-underlay-reachability/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/evpn-underlay-reachability -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/evpn-underlay-reachability/audit_underlay_reachability.py --input labs/evpn-underlay-reachability/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `audit_underlay_reachability.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `leaf-03` VTEP `10.255.0.3/32` is not advertised (`VTEP_LOOPBACK_ADVERTISEMENT`) and cannot reach `10.255.0.2/32` (`VTEP_NEXTHOP_UNREACHABLE`).
- `leaf-02--spine-01` has an asymmetric `1500` vs `9216` MTU (`MTU_CONSISTENCY`).
- `leaf-02--spine-02` has OSPF `INIT` (`ADJACENCY_STATE`) and BFD `DOWN` (`BFD_STATE`).
- `icmp_vs_fabric_health` reports `icmp_standard_pass_count: 5`, `full_ecmp_and_jumbo_healthy_count: 3`, and `false_green_ping_count: 2` (`leaf-01->leaf-02` and `leaf-02->leaf-01` pass standard ICMP but fail DF-bit jumbo ping; `leaf-01->leaf-02` also has 1/2 ECMP paths).

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All VTEPs advertised, `/31` links healthy, full ECMP, BFD UP, MTU >= 9216 |
| `1` | `WARN` — Reachable underlay with non-blocking warnings (e.g., degraded ECMP width) |
| `2` | `FAIL` or `ERROR` — Any blocking underlay fault or malformed input |

## Practical Engineering Interpretation

1. **Why "Ping Works" Lies in VXLAN Fabrics:** Standard 64-byte ICMP packets bypass MTU drops (`1500` vs `9216`) and hash onto a single healthy ECMP leg. Once VXLAN adds 50+ bytes of outer UDP/IP/VXLAN headers to 1500-byte tenant frames, DF-bit drops silently break TCP/TLS sessions.
2. **Always Cross-Check RIB Next-Hop Count vs Spine Count:** A leaf with 1 surviving uplink out of 2 still pings remote VTEPs, masking single-link failure until congestion occurs.
