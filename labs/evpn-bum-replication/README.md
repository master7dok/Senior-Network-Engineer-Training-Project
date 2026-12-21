# EVPN BUM Replication & Fan-Out Analyzer Lab

> **Simulated evidence (Device tested: 0):** L2VNI replication modes, Type-3 IMET peer lists, and PIM OIF counts are synthetic offline fixtures.

## Objective

Model and audit EVPN Broadcast, Unknown Unicast, and Multicast (BUM) replication across L2VNIs, comparing **Ingress Replication** (BGP EVPN Type-3 IMET) against **Underlay Multicast** (`mcast-group` + PIM OIF):

- **`SILENT_BUM_BLACKHOLE`**: Expected NVE VNI peer missing from Type-3 IMET list (Ingress Replication), missing `mcast_group`, `pim_oif_count == 0` with remote peers, or missing multicast receiver VTEPs.
- **`ORPHAN_PEER_MISS`**: Stale/extra peers present in Type-3 IMET or multicast receiver lists that are not part of active NVE VNI membership, or unexpected head-end packet fan-out amplification.
- **`MCAST_GROUP_MISMATCH`**: Remote VTEPs on the same L2VNI configured with conflicting `mcast-group` addresses.
- **Strict Input Guardrails:** Rejects unsupported negative counts (`bum_pps`, `pim_oif_count`, `observed_headend_fanout_packets`) and non-multicast group IPs.

## Files

- `analyze_bum_replication.py` — Offline EVPN BUM replication analyzer CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic 3-L2VNI fixture covering Ingress Replication missing/orphan IMET peers, healthy Underlay Multicast bandwidth savings, and broken PIM OIF / group mismatch
- `test_bum_replication.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Fabric identifier (default `"EVPN-FABRIC"`) |
| `source_vtep` | `string` | No | Local VTEP IP (default `"192.0.2.11"`) |
| `l2vnis` | `object[]` | Yes | Non-empty array of L2VNI replication objects |

Each object in `l2vnis[]`:

| Field | Type | Description |
| --- | --- | --- |
| `vni` | `integer (1..16777215)` | Unique Layer-2 VNI |
| `mode` | `"ingress-replication"` \| `"underlay-multicast"` | EVPN BUM replication method |
| `expected_nve_peers` | `string[]` | Authoritative remote NVE peers hosting this L2VNI |
| `imet_peers` | `string[]` | Type-3 IMET peers (used in `ingress-replication`) |
| `mcast_group` | `string \| null` | IPv4/IPv6 multicast group (used in `underlay-multicast`) |
| `pim_oif_count` | `integer (>= 0)` | Local PIM outgoing interface count (used in `underlay-multicast`) |
| `multicast_receivers` | `string[]` | Optional verified receiver VTEPs joined to `mcast_group` |
| `peer_mcast_groups` | `object` | Optional map of `peer_ip -> mcast_group` to detect group drift |
| `bum_pps` | `number (>= 0)` | Synthetic BUM traffic rate in packets per second |
| `observed_headend_fanout_packets` | `integer (>= 0)` | Optional observed head-end copies per BUM frame |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/evpn-bum-replication -v
python -B labs/evpn-bum-replication/analyze_bum_replication.py --input labs/evpn-bum-replication/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/evpn-bum-replication -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/evpn-bum-replication/analyze_bum_replication.py --input labs/evpn-bum-replication/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `analyze_bum_replication.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `L2VNI 10010` (`ingress-replication`): missing peer `192.0.2.14` triggers `SILENT_BUM_BLACKHOLE`; extra peer `192.0.2.99` triggers `ORPHAN_PEER_MISS`
- `L2VNI 10020` (`underlay-multicast`): healthy `239.1.1.20` with `pim_oif_count=2` delivers `75.0%` head-end PPS reduction (`500 pps` vs `2000 pps` IR baseline)
- `L2VNI 10030` (`underlay-multicast`): `pim_oif_count=0` triggers `SILENT_BUM_BLACKHOLE`, and `192.0.2.13` mapped to `239.1.1.31` triggers `MCAST_GROUP_MISMATCH`

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — Full peer coverage with zero blackholes, orphan misses, or group mismatches |
| `1` | `WARN` — `ORPHAN_PEER_MISS` only (wasted replication, no BUM blackholes) |
| `2` | `FAIL` or `ERROR` — Any `SILENT_BUM_BLACKHOLE`, `MCAST_GROUP_MISMATCH`, or negative/invalid input |

## Practical Engineering Interpretation

1. **Ingress Replication Scales Linearly at the Head-End Leaf:** A leaf hosting 4 remote peers sends 4 unicast-encapsulated copies per ARP broadcast (`2000 pps` at `500 pps` BUM), whereas underlay multicast sends `1` copy into the spine PIM tree (`75%` head-end bandwidth savings).
2. **Type-3 IMET and PIM OIF Blackholes Break ARP Silently:** Unicast forwarding between known hosts can continue working while newly booted VMs fail ARP resolution whenever a single peer is missing from Type-3 IMET or a VNI has `pim_oif_count=0`.
