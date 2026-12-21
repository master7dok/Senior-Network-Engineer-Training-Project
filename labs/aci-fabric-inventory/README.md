# ACI Fabric Inventory, TEP, Infra VLAN & Quorum Validator Lab

> **Simulated evidence · Device tested: 0:** All Pod TEP pools, switch Node IDs, Infra VLANs, and APIC quorum states are synthetic offline checks based on EuroForge ACI reference data.

## Objective

Validate foundational Cisco ACI fabric physical/logical addressing and control-plane vs data-plane resilience before deploying tenants or Multi-Pod extensions:

- **Pod & TEP Pool Integrity**: Validates IPv4 CIDR syntax, detects Pod ID collisions, and rejects overlapping TEP pools across Pods
- **Node ID & TEP IP Uniqueness**: Detects duplicate switch Node IDs, APIC/switch ID collisions, reserved Node IDs (`< 101`), and TEP IPs outside their Pod's TEP subnet
- **Infra VLAN Consistency**: Enforces valid range (`1..4094`), Multi-Pod Infra VLAN uniformity (`3967` standard), and zero overlap with workload VLAN pools
- **APIC Quorum vs Headless Forwarding**: Explicitly separates control-plane policy mutability (`QUORUM_WRITABLE` vs `HEADLESS_READ_ONLY`) from data-plane forwarding (`FORWARDING_OPERATIONAL` vs `DEGRADED_OR_UNVERIFIED`)

## Files

- `audit_fabric_inventory.py` — Offline ACI fabric inventory & quorum validator CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic EuroForge Multi-Pod (`DC-ALPHA Pod 1`, `DC-BETA Pod 2`) baseline inventory
- `test_fabric_inventory.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, schema, run commands, expected output, and engineering notes

## Input Schema

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Fabric identifier (default `"EUROFORGE-ACI-FABRIC"`) |
| `expected_apic_cluster_size` | `integer >= 1` | No | Target APIC cluster size (defaults to `len(apics)`) |
| `pods` | `array[object]` | Yes | Non-empty list of `{pod_id, pod_name, tep_pool, infra_vlan}` |
| `workload_vlan_ranges` | `array[object]` | No | Optional `[{pool_name, from_vlan, to_vlan}]` checked against `infra_vlan` |
| `apics` | `array[object]` | Yes | Non-empty list of `{apic_id, node_name, pod_id, tep_ip, cluster_state}` |
| `switches` | `array[object]` | Yes | Non-empty list of `{node_id, node_name, role, pod_id, model, tep_ip, fabric_state, forwarding_operational?}` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -m unittest discover -s labs/aci-fabric-inventory -v
python labs/aci-fabric-inventory/audit_fabric_inventory.py --input labs/aci-fabric-inventory/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -m unittest discover -s labs/aci-fabric-inventory -v
PYTHONDONTWRITEBYTECODE=1 python3 labs/aci-fabric-inventory/audit_fabric_inventory.py --input labs/aci-fabric-inventory/sample_input.json
```

## Expected Output (`Simulated evidence · Device tested: 0`)

Running `audit_fabric_inventory.py` against `sample_input.json` returns `"status": "PASS"` (exit code `0`):

- `pod_count: 2` (`10.0.0.0/16`, `10.1.0.0/16`), `infra_vlans: [3967]`
- `apic_healthy: 3` of `3` (`apic_quorum_required: 2`, `apic_quorum_met: true`)
- `control_plane_state: "QUORUM_WRITABLE"`, `data_plane_state: "FORWARDING_OPERATIONAL"`
- `total_switches: 9`, `active_switches: 9`, `findings: []`

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — No collisions, valid TEPs/Infra VLAN, APIC quorum met, forwarding operational |
| `1` | `WARN` — Non-fatal warnings (e.g. non-standard Infra VLAN, single-spine pod, missing forwarding telemetry) |
| `2` | `FAIL` or `ERROR` — ID/TEP/VLAN collision, quorum lost, switch down, or malformed input |

## Practical Engineering Interpretation

1. **APIC Quorum Loss Does Not Drop Existing Traffic:** When fewer than `(N // 2) + 1` APICs are healthy, ACI enters **headless mode**: policy writes and new endpoint/fabric provisioning are blocked (`HEADLESS_READ_ONLY`), while leaf/spine switches continue forwarding existing programmed flows (`FORWARDING_OPERATIONAL`).
2. **Infra VLAN `3967` Collisions Are Fabric-Wide Hazards:** Overlapping a user static/VMM VLAN pool with the Pod's Infra VLAN (`3967`) breaks VXLAN/control-plane isolation on leaf ports and causes severe fabric instability.
