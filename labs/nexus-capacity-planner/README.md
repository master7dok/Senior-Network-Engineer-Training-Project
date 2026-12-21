# Nexus Data Center Leaf-Spine Capacity Planner Lab

> **Simulated evidence (Device tested: 0):** All fabric topologies, rack traffic figures, and oversubscription calculations are synthetic offline examples.

## Objective

Evaluate Cisco Nexus leaf-spine Clos fabric rack sizing, oversubscription, resilience, and flow-level bottlenecks before deploying workloads or scheduling spine maintenance:

- Compute server-facing bandwidth (`active-active` vs `active-standby` host NICs) vs total leaf-to-spine uplink bandwidth and nominal oversubscription ratio
- Model degraded **N-1 spine failure** capacity (`leaf_uplinks_total - ceil(leaf_uplinks_total / spine_count)`) and **N+1 maintenance** viability
- Calculate **compound growth + operational headroom** shortfalls (`peak_traffic_gbps * (1 + growth_pct/100) * (1 + headroom_pct/100)`)
- Emit **5-tuple ECMP single-flow warnings** when an elephant flow approaches (`>= 80%`) or exceeds a single physical uplink's speed

## Files

- `plan_dc_capacity.py` — Offline leaf-spine capacity planner CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic 3-rack, 4-spine Clos fabric fixture exercising healthy, ECMP-pinned, and oversubscribed/shortfall racks
- `test_capacity_planner.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Identifier for the fabric (default `UNKNOWN-FABRIC`) |
| `spine_count` | `integer >= 1` | Yes | Total spine switches in the Clos tier (`< 2` triggers `NO_SPINE_REDUNDANCY`) |
| `uplink_speed_gbps` | `number > 0` | Yes | Speed of each leaf-to-spine uplink in Gbps (e.g. `100` or `400`) |
| `max_oversubscription_ratio` | `number > 0` | No | Policy ceiling for server:uplink oversubscription (default `3.0`) |
| `growth_pct` | `number >= 0` | No | Projected workload growth percentage (default `0.0`) |
| `headroom_pct` | `number >= 0` | No | Operational headroom percentage (default `0.0`) |
| `racks` | `array` | Yes | Non-empty list of rack definitions |

Each object in `racks[]`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `rack_id` | `string` | Yes | Unique rack identifier |
| `server_count` | `integer >= 0` | Yes | Number of hosts in the rack |
| `server_nic_speed_gbps` | `number > 0` | Yes | Speed per server NIC in Gbps |
| `nics_per_server` | `integer >= 1` | No | NIC ports per server (default `2`) |
| `active_nic_model` | `"active-active"` \| `"active-standby"` | No | Host teaming model (default `"active-active"`) |
| `leaf_redundancy` | `"dual-leaf"` \| `"single-leaf"` | No | ToR leaf redundancy model (default `"dual-leaf"`) |
| `leaf_uplinks_total` | `integer >= 0` | Yes | Total rack leaf-to-spine uplinks across all ToRs in the rack |
| `peak_traffic_gbps` | `number >= 0` | Yes | Measured/estimated peak aggregate uplink demand in Gbps |
| `single_flow_gbps` | `number >= 0` | No | Largest single 5-tuple flow rate in Gbps (must not exceed `peak_traffic_gbps`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/nexus-capacity-planner -v
python -B labs/nexus-capacity-planner/plan_dc_capacity.py --input labs/nexus-capacity-planner/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/nexus-capacity-planner -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/nexus-capacity-planner/plan_dc_capacity.py --input labs/nexus-capacity-planner/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `plan_dc_capacity.py` on `sample_input.json` (`25%` growth, `15%` headroom -> `1.4375` compound multiplier, `4 x 100G` spines, `3.0:1` max oversubscription) produces JSON with `"status": "CRITICAL"` and exit code `2`:

- `RACK-A01-COMPUTE`: `PASS` — `1000 Gbps` server-facing / `800 Gbps` uplink (`1.25:1` nominal, `1.67:1` N-1), projected demand `460.0 Gbps` fits inside `600.0 Gbps` N-1 capacity (`n_plus_1_maintenance_ok: true`).
- `RACK-B02-ELEPHANT`: `WARN` — `800 Gbps` server-facing / `400 Gbps` uplink (`2.0:1` nominal, `2.67:1` N-1), projected demand `373.75 Gbps` exceeds `300.0 Gbps` N-1 capacity (`N_PLUS_1_MAINTENANCE_SHORTFALL` of `73.75 Gbps`), plus `SINGLE_FLOW_5TUPLE_ECMP_PINNING` at `85 Gbps` on a `100G` link.
- `RACK-C03-STORAGE`: `CRITICAL` — `2400 Gbps` server-facing / `400 Gbps` uplink (`6.0:1` nominal, `8.0:1` N-1), exceeding the `3.0:1` target (`NOMINAL_OVERSUBSCRIPTION_EXCEEDED`), and projected demand `503.12 Gbps` exceeds nominal `400.0 Gbps` (`GROWTH_HEADROOM_SHORTFALL` of `103.12 Gbps`).

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All racks meet oversubscription, N+1 maintenance, growth/headroom, and single-flow ECMP targets |
| `1` | `WARN` — Nominal capacity passes, but N+1 maintenance shortfall, asymmetric uplinks, single-leaf SPOF, or ECMP pinning warning exists |
| `2` | `CRITICAL` or `ERROR` — Nominal oversubscription/shortfall failure, `spine_count < 2`, `single_flow_gbps > uplink_speed_gbps`, or invalid JSON/schema |

## Practical Engineering Interpretation

1. **Aggregate ECMP vs. 5-Tuple Flow Pinning:** Adding more 100G spine uplinks increases aggregate rack capacity, not single-flow ceiling. Because Nexus hardware hashes flows using the 5-tuple (`src IP`, `dst IP`, `proto`, `src port`, `dst port`), an `85 Gbps` storage replication or RDMA stream pins to one `100G` spine link and can cause tail-drop microbursts even when average rack utilization is under `40%`.
2. **N+1 Spine Maintenance Gate:** Never approve a spine ISSU/reload window solely on nominal `N` utilization. Verify `n_plus_1_maintenance_ok: true` with growth and headroom applied before draining a spine via BGP/OSPF maintenance mode.
