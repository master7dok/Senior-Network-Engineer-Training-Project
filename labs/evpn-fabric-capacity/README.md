# EVPN Clos Fabric Capacity Planner Lab

> **Simulated evidence (Device tested: 0):** All topology parameters, failure scenarios, and growth projections are synthetic offline calculations.

## Objective

Model a Spine-Leaf Clos EVPN fabric before procurement or leaf expansion to verify:

- **Per-leaf & Fabric Bandwidth**: Access downlink capacity vs spine-facing uplink capacity
- **Oversubscription Ratios**: Normal, growth-adjusted, failure-state (`failed_spines` + `failed_uplinks_per_leaf`), and combined degraded growth ratios
- **Redundancy Semantics**: `standalone`, `vpc-anycast` (even leaf count >= 2), and `evpn-esi` (any leaf count >= 2)
- **Forwarding & ECMP Physics**: Normal vs degraded ECMP width and 5-tuple single-flow throughput ceiling
- **Strict Input Validation**: Rejects negative, zero, and contradictory parameters (e.g., `failed_spines >= spine_count`, odd leaf count in `vpc-anycast`)

## Files

- `plan_evpn_fabric.py` — Offline Spine-Leaf Clos capacity planner CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic 4-spine / 8-leaf 100G/25G EVPN-ESI fabric scenario
- `test_evpn_fabric.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, schema, commands, expected output, and engineering notes

## Input Schema

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Fabric identifier (default `"EVPN-CLOS-FABRIC"`) |
| `spine_count` | `integer >= 1` | Yes | Total spine switches |
| `leaf_count` | `integer >= 1` | Yes | Total leaf switches |
| `uplinks_per_leaf_per_spine` | `integer >= 1` | Yes | Parallel links from each leaf to each spine |
| `uplink_speed_gbps` | `number > 0` | Yes | Speed per spine-facing uplink (Gbps) |
| `server_ports_per_leaf` | `integer >= 1` | Yes | Server access ports per leaf |
| `server_port_speed_gbps` | `number > 0` | Yes | Speed per server access port (Gbps) |
| `redundancy_mode` | `"standalone"` \| `"vpc-anycast"` \| `"evpn-esi"` | Yes | Leaf multihoming architecture |
| `growth_pct` | `number >= 0` | No | Projected access demand growth percentage (default `0`) |
| `failed_spines` | `integer >= 0` | No | Simulated spine failures (`< spine_count`) |
| `failed_uplinks_per_leaf` | `integer >= 0` | No | Additional per-leaf uplink failures toward surviving spines |
| `max_oversubscription_ratio` | `number > 0` | No | Normal oversubscription threshold (default `3.0`) |
| `max_degraded_oversubscription_ratio` | `number > 0` | No | Failure-state oversubscription threshold (default `4.0`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/evpn-fabric-capacity -v
python -B labs/evpn-fabric-capacity/plan_evpn_fabric.py --input labs/evpn-fabric-capacity/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/evpn-fabric-capacity -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/evpn-fabric-capacity/plan_evpn_fabric.py --input labs/evpn-fabric-capacity/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `plan_evpn_fabric.py` against `sample_input.json` returns `"status": "WARN"` (exit code `1`):

- `per_leaf_access_bw_gbps`: `1200.0`, `per_leaf_uplink_bw_gbps`: `800.0`, `degraded_leaf_uplink_bw_gbps`: `500.0`
- `normal_ratio`: `1.5`, `growth_adjusted_ratio`: `2.1`, `degraded_failure_ratio`: `2.4`, `degraded_growth_ratio`: `3.36`
- `normal_ecmp_width`: `8`, `degraded_ecmp_width`: `5`, `single_flow_ceiling_gbps`: `25.0`
- Warnings: `GROWTH_NORMAL_OVERSUBSCRIPTION_RISK` (`2.1:1 > 2.0:1`) and `GROWTH_DEGRADED_OVERSUBSCRIPTION_RISK` (`3.36:1 > 3.0:1`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — Normal, degraded, and growth-adjusted ratios are all within thresholds |
| `1` | `WARN` — Current normal and degraded ratios pass, but `growth_pct` breaches threshold |
| `2` | `FAIL` or `ERROR` — Current normal or failure-state oversubscription exceeds threshold, or invalid/contradictory input |

## Practical Engineering Interpretation

1. **ECMP Width Does Not Multiply Single-Flow Speed:** Even across an 8-way ECMP Clos fabric, 5-tuple hashing (and outer VXLAN UDP source-port entropy) maps each TCP/UDP elephant flow to exactly one uplink—capping it at `min(server_port_speed, uplink_speed)`.
2. **Design for Degraded N-1/N-2 States, Not Sunny-Day Ratios:** A fabric that looks safe at 1.5:1 normally can cross 3:1 during simultaneous spine maintenance and single-transceiver failure.
