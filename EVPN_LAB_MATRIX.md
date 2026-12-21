# Cisco Nexus VXLAN & BGP EVPN Practical Laboratory Matrix (`EVPN_LAB_MATRIX.md`)

> **Date:** 2026-12-21 · **Offline Execution Status:** `15` Python 3.11+ stdlib labs (`122/122` unit tests PASS, `0` `__pycache__`) + `#/academy/evpn` (`10` interactive tools, `180/180` Node tests PASS, incl. 3 independent JS-vs-Python cross-checks).
> **Evidence Separation Constraint:** `Device tested: 0`, `Emulator tested: 0`. All Python fixtures and NX-OS EVPN console outputs are synthetic offline engineering evidence with zero live SSH, SNMP, or REST/NX-API polling.

## 1. Executable Offline Python 3.11+ Stdlib Laboratories (`15` Packages, `122` Unit Tests)

| # | Lab Directory | Main Script | Test Suite (`unittest`) | Tests | Capabilities & Engineering Interpretation |
|---:|---|---|---|---:|---|
| 1 | [`labs/evpn-fabric-capacity`](labs/evpn-fabric-capacity/README.md) | `plan_evpn_fabric.py` | `test_evpn_fabric.py` | 8 | Spine-Leaf Clos bandwidth, normal vs N-1 failure oversubscription, ECMP width, 5-tuple single-flow ceiling |
| 2 | [`labs/evpn-underlay-reachability`](labs/evpn-underlay-reachability/README.md) | `audit_underlay_reachability.py` | `test_underlay_reachability.py` | 8 | VTEP `/32` loopback advertisement, `/31` P2P match, BFD, jumbo MTU `>=9216`, separates ping-works from healthy ECMP |
| 3 | [`labs/evpn-vtep-inventory`](labs/evpn-vtep-inventory/README.md) | `audit_vtep_inventory.py` | `test_vtep_inventory.py` | 8 | `nve1` `source-interface loopback0`, PIP vs Anycast VIP pairing, NVE peer states, VNI bindings, duplicate VTEP conflict check |
| 4 | [`labs/evpn-vlan-vni-auditor`](labs/evpn-vlan-vni-auditor/README.md) | `audit_vlan_vni.py` | `test_vlan_vni.py` | 8 | VLAN `1..4094` -> L2VNI `vn-segment` symmetry across leaves, per-VRF unique L3VNI, duplicate VNI collision detection |
| 5 | [`labs/evpn-route-interpreter`](labs/evpn-route-interpreter/README.md) | `interpret_evpn_routes.py` | `test_evpn_routes.py` | 8 | EVPN Type 1–5 NLRI decoding (RD, RT, ESI, EthTag, RMAC, Encap=8, NextHop, Seq), BGP receipt vs FIB usability |
| 6 | [`labs/evpn-rt-import-matrix`](labs/evpn-rt-import-matrix/README.md) | `evaluate_rt_import.py` | `test_rt_import.py` | 8 | RD uniqueness vs RT import policy, `IMPORTED` / `REJECTED_NO_RT_MATCH` / `UNINTENDED_LEAK_WARNING`, `DROP_NH_UNREACHABLE`, `DROP_MISSING_L3VNI` |
| 7 | [`labs/evpn-tenant-isolation`](labs/evpn-tenant-isolation/README.md) | `audit_tenant_isolation.py` | `test_tenant_isolation.py` | 8 | Per-VRF L3VNI & RD uniqueness, non-overlapping tenant RTs, authorized `shared_service_policies` leak validation |
| 8 | [`labs/evpn-mac-mobility`](labs/evpn-mac-mobility/README.md) | `analyze_mac_mobility.py` | `test_mac_mobility.py` | 8 | Chronological mobility events: `NORMAL_VMOTION`, `STALE_REMOTE_CACHE`, `DUPLICATE_MAC_FREEZE`, `STICKY_CONFLICT`, `TIMESTAMP_ANOMALY` |
| 9 | [`labs/evpn-bum-replication`](labs/evpn-bum-replication/README.md) | `analyze_bum_replication.py` | `test_bum_replication.py` | 7 | Type-3 IMET Ingress Replication vs PIM `mcast-group`, fan-out counts vs NVE peer VNIs, `SILENT_BUM_BLACKHOLE` |
| 10 | [`labs/evpn-arp-consistency`](labs/evpn-arp-consistency/README.md) | `audit_arp_consistency.py` | `test_arp_consistency.py` | 8 | Correlates `local_mac_table`, `arp_suppression_cache`, `l2rib_mac_ip`, remote Type-2, Anycast GW SVI symmetry |
| 11 | [`labs/evpn-irb-packet-walk`](labs/evpn-irb-packet-walk/README.md) | `simulate_irb_walk.py` | `test_irb_walk.py` | 9 | Symmetric vs Asymmetric IRB hop-by-hop walk on identical topology; catches missing remote L2VNI or missing `associate-vrf` L3VNI |
| 12 | [`labs/evpn-mtu-calculator`](labs/evpn-mtu-calculator/README.md) | `calc_vxlan_mtu.py` | `test_vxlan_mtu.py` | 8 | Exact IPv4 (`50B`) vs IPv6 (`70B`) + outer/inner 802.1Q + FCS + extra tunnel overhead, DF PMTUD blackhole & TCP MSS clamp |
| 13 | [`labs/evpn-ecmp-health`](labs/evpn-ecmp-health/README.md) | `check_evpn_ecmp.py` | `test_evpn_ecmp.py` | 9 | VTEP `/32` RIB vs FIB ECMP symmetry, missing spine paths, BFD mismatch, brownout & N-1 flow redistribution skew |
| 14 | [`labs/evpn-overlay-health`](labs/evpn-overlay-health/README.md) | `assess_overlay_health.py` | `test_overlay_health.py` | 8 | Fail-closed 13-layer overlay gate engine (`INSUFFICIENT_EVIDENCE` on unknown fields, lowest-layer root-cause isolation) |
| 15 | [`labs/evpn-migration-readiness`](labs/evpn-migration-readiness/README.md) | `check_evpn_migration.py` | `test_evpn_migration.py` | 9 | Fail-closed 9-gate brownfield-to-EVPN readiness engine (`GO`/`NO_GO` blocking on missing/stale/contradictory gates) |

## 2. Offline Execution Commands

- **Windows PowerShell (Zero `__pycache__`):**
  ```powershell
  $env:PYTHONDONTWRITEBYTECODE='1'
  python -B -m unittest discover -s labs/evpn-irb-packet-walk -v
  python -B labs/evpn-irb-packet-walk/simulate_irb_walk.py --input labs/evpn-irb-packet-walk/sample_input.json
  ```
- **Linux / macOS:**
  ```bash
  PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/evpn-irb-packet-walk -v
  ```
