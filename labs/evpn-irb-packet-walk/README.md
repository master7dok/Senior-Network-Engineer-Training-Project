# EVPN Symmetric vs Asymmetric IRB Packet Walk Lab

> **Simulated evidence (Device tested: 0):** All leaf VTEP, L2VNI, L3VNI, RMAC, and host MAC/IP definitions are synthetic offline fixtures.

## Objective

Simulate and compare **Symmetric IRB** and **Asymmetric IRB** inter-subnet packet walks across an identical EVPN VXLAN leaf/tenant topology:

- Trace **Ingress** interface, VLAN, source MAC/IP, and ingress anycast gateway MAC
- Determine the encapsulated **VNI** (`L3VNI` for Symmetric IRB; destination `L2VNI` for Asymmetric IRB)
- Trace **RMAC / inner MAC rewrites** and outer **VTEP** source/destination encapsulation
- Trace **Egress** decapsulation, VRF/VLAN lookup, egress interface path, and **return-path readiness**
- Fail explicitly when a remote leaf lacks the destination `L2VNI` in Asymmetric mode, or lacks `L3VNI` / `associate-vrf` / RMAC in Symmetric mode

## Files

- `simulate_irb_walk.py` — Offline Symmetric vs Asymmetric EVPN IRB packet walk simulator (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic dual-leaf tenant topology contrasting Symmetric IRB (`PASS`) vs Asymmetric IRB (`FAIL`) when only local L2VNIs exist per leaf
- `test_irb_walk.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Fabric label (default `"EVPN-FABRIC"`) |
| `mode` | `"symmetric"` \| `"asymmetric"` \| `"both"` | No | Simulation mode (default `"both"`) |
| `tenant_vrf` | `string` | Yes | Tenant VRF name |
| `l3vni` | `integer (1..16777215)` | Yes | Tenant L3VNI |
| `source` | `object` | Yes | `leaf`, `interface`, `vlan`, `l2vni`, `ip`, `mac` |
| `destination` | `object` | Yes | `leaf`, `interface`, `vlan`, `l2vni`, `ip`, `mac` |
| `leaves` | `object[]` | Yes | Leaf nodes (`hostname`, `vtep_ip`, `nve_up`, `rmac`, `l2vnis{}`, `l3vnis{}`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/evpn-irb-packet-walk -v
python -B labs/evpn-irb-packet-walk/simulate_irb_walk.py --input labs/evpn-irb-packet-walk/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/evpn-irb-packet-walk -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/evpn-irb-packet-walk/simulate_irb_walk.py --input labs/evpn-irb-packet-walk/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `simulate_irb_walk.py` against `sample_input.json` (`mode: "both"`) evaluates the identical sparse-L2VNI topology (`leaf-01` has VLAN 10 / L2VNI `10010`; `leaf-02` has VLAN 20 / L2VNI `10020`; both have L3VNI `50000` with `associate_vrf: true`):

- **`symmetric` walk**: `"status": "PASS"` — Ingress leaf routes into `L3VNI 50000` (`inner_src_mac=02:00:00:00:01:01`, `inner_dst_mac=02:00:00:00:02:02`, outer VTEP `192.0.2.11 -> 192.0.2.12`); egress leaf decapsulates, routes in `TENANT-PROD`, and bridges out `Eth1/20` (`VLAN 20`) with `return_path_ready: true`.
- **`asymmetric` walk**: `"status": "FAIL"` — Fails with `MISSING_INGRESS_DST_L2VNI` because `leaf-01` cannot route locally into destination L2VNI `10020`, and reports a return-path gap on `leaf-02` (`10010` missing). Overall exit code is `2`.

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All evaluated mode(s) succeed on both forward and return paths |
| `1` | `WARN` — Forward path succeeds, but return-path readiness issue or non-blocking warning exists |
| `2` | `FAIL` or `ERROR` — Any forwarding requirement missing/down or invalid input |

## Practical Engineering Interpretation

1. **Why Symmetric IRB Scales Better:** In Asymmetric IRB, every leaf hosting *any* tenant VLAN must instantiate *all* tenant L2VNIs (and ARP/MAC entries for remote subnets), exhausting TCAM/VNI scale. Symmetric IRB confines L2VNIs to the leaves that actually attach those VLANs, using a single shared `L3VNI` (`associate-vrf`) for inter-subnet transit.
2. **Classic Symmetric IRB Misconfiguration:** Forgetting `vrf context <VRF> -> vni <L3VNI>` or `interface Vlan<X> -> vrf member <VRF>` (`associate-vrf`) on a remote leaf causes EVPN Type-2/Type-5 routes with the L3VNI extended community to be silently dropped or unroutable on decapsulation.
