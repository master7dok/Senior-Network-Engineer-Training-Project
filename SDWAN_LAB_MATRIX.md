# Cisco Catalyst SD-WAN Practical Laboratory Topology Matrix (`SDWAN_LAB_MATRIX.md`)

> **Date:** 2026-12-20
> **Evidence Status:** Topology specifications `01–14` below are **`DOCUMENTATION-ONLY`** (`Device tested: 0`, `Emulator tested: 0`). They do **not** distribute Cisco images and do **not** connect to Proxmox or live hardware. Generic FRRouting does **not** implement proprietary Cisco OMP.
> **Separate executable resources** include the 15 Python packages listed below and the browser workbench at `#/academy/sdwan`. Their tests provide no device evidence for these guides.

## 1. Practical Network Topology Specifications (`14` Specs)

| ID | Topology | Devices & Addressing (Synthetic RFC 1918 / RFC 5737) | Key VPNs / Routing | Status / Requirements | Verification Commands (Simulated) |
|---|---|---|---|---|---|
| [`sdwan-topo-01`](labs/sdwan-topo-01/README.md) | Single Branch, Dual Transports | `C8300-BR1` (`10.10.1.1`), `Gi0/0/0` MPLS (`192.0.2.2/30`), `Gi0/0/1` Biz-Internet (`198.51.100.2/30`) | VPN 0 (dual TLOC), VPN 512 OOB, VPN 10 Corp (`10.11.0.0/24`) | `DOCUMENTATION-ONLY` · Requires CML/EVE-NG + C8000V image + Cisco license | `show sdwan bfd sessions`, `show sdwan control connections` |
| [`sdwan-topo-02`](labs/sdwan-topo-02/README.md) | Dual WAN Edge with TLOC Extension | `BR2-EDGE1` (`10.10.2.1`) + `BR2-EDGE2` (`10.10.2.2`), L3 cross-link `172.16.254.0/30` | VPN 0 TLOC-Ext, VRRP on VPN 10 (`10.12.0.1/24`), `restrict` tested | `DOCUMENTATION-ONLY` · Requires emulator + 2× C8000V + license | `show sdwan tunnel statistics`, `show vrrp brief` |
| [`sdwan-topo-03`](labs/sdwan-topo-03/README.md) | Controller Onboarding (PKI/PnP) | `Manager` (`192.0.2.10`), `Validator` (`192.0.2.11`), `Controller` (`192.0.2.12`), `BR3-EDGE1` | VPN 0 DTLS UDP 12346 / TLS TCP 23456, Org match, NTP sync | `DOCUMENTATION-ONLY` · Requires 3 controller VMs + Root CA + hardware/VM RAM | `show sdwan control local-properties`, `show sdwan certificate installed` |
| [`sdwan-topo-04`](labs/sdwan-topo-04/README.md) | OMP Route Selection Lab | `HUB1` (`10.10.100.1`), `HUB2` (`10.10.100.2`), `BR4` (`10.10.4.1`), prefix `10.50.0.0/16` | AD 250/251, OMP `preference`, `tloc-preference`, origin codes, ECMP | `DOCUMENTATION-ONLY` (mirrors `#/academy/sdwan` Tab 3 + `labs/sdwan-omp-reconciler`) | `show sdwan omp routes 10.50.0.0/16 detail` |
| [`sdwan-topo-05`](labs/sdwan-topo-05/README.md) | BGP & OMP Mutual Redistribution | `DC-EDGE1/2` (`AS 65100`) ↔ `DC-CORE` (`AS 65001`), VPN 10 | `omp-tag`, `site-of-origin`, `overlay-as`, loop prevention | `DOCUMENTATION-ONLY` (mirrors `labs/sdwan-loop-prevention`) | `show bgp vpnv4 unicast all`, `show sdwan omp routes` |
| [`sdwan-topo-06`](labs/sdwan-topo-06/README.md) | Hub-and-Spoke Control Policy | `HUB1/2` (`site-id 100/200`), `BR6-A/B` (`site-id 601/602`) | Centralized Control Policy filtering branch TLOCs on Controller | `DOCUMENTATION-ONLY` (mirrors `#/academy/sdwan` Tab 6) | `show sdwan policy from-vsmart`, `show sdwan omp tlocs` |
| [`sdwan-topo-07`](labs/sdwan-topo-07/README.md) | Application-Aware Routing (AAR) | `BR7` ↔ `HUB1`, WANem/netem impairment on `mpls` vs `biz-internet` | SLA class Voice (`<80ms`, `<1% loss`, `<25ms jitter`), `app-route-multiplier` | `DOCUMENTATION-ONLY` (mirrors `#/academy/sdwan` Tab 5 + `labs/sdwan-aar-selector`) | `show sdwan app-route stats`, `show sdwan bfd history` |
| [`sdwan-topo-08`](labs/sdwan-topo-08/README.md) | Direct Internet Access (DIA) | `BR8` VPN 10/99 → `nat vpn 0` on `biz-internet`, DNS split | Local NAT overload, ZBFW inspection, default fallback | `DOCUMENTATION-ONLY` · Requires emulator + C8000V | `show ip nat translations`, `show zone-pair security` |
| [`sdwan-topo-09`](labs/sdwan-topo-09/README.md) | Service VPN Segmentation | `VPN 10` Corp, `VPN 20` Voice, `VPN 30` OT/SCADA, `VPN 99` Guest | Macro isolation, controlled Shared Services via FW/extranet | `DOCUMENTATION-ONLY` (mirrors `labs/sdwan-vpn-segmentation`) | `show ip route vrf 30`, `show sdwan omp routes vpn 30` |
| [`sdwan-topo-10`](labs/sdwan-topo-10/README.md) | Transport Degradation & Failover | `BR10` dual-ISP + LTE backup, simulated brownout & blackout | BFD timer vs AAR rolling window, non-strict fallback | `DOCUMENTATION-ONLY` (mirrors `labs/sdwan-bfd-analyzer` + `labs/sdwan-sla-monitor`) | `show sdwan bfd summary`, `show sdwan app-route sla-class` |
| [`sdwan-topo-11`](labs/sdwan-topo-11/README.md) | MPLS-to-SD-WAN Coexistence | Legacy CE (`10.254.0.1`) ↔ New `C8300` ↔ MPLS PE (`192.0.2.254`) | Parallel overlay, BGP preference, staged cutover & rollback | `DOCUMENTATION-ONLY` (mirrors `labs/sdwan-migration-readiness`) | `show ip bgp summary`, `show sdwan omp summary` |
| [`sdwan-topo-12`](labs/sdwan-topo-12/README.md) | Multi-Region Fabric (MRF) | Region 1 (`EU`), Region 2 (`US`), Core/Border routers | Access/Core/Border hierarchy, regional isolation | `DOCUMENTATION-ONLY` · High RAM/CPU emulator required | `show sdwan omp tlocs region-id`, `show sdwan bfd sessions` |
| [`sdwan-topo-13`](labs/sdwan-topo-13/README.md) | Cloud OnRamp (AWS / Azure) | `C8000V` pair in AWS TGW Connect / Azure vWAN Hub | eBGP peering over GRE/IPsec, Service VPN propagation | `DOCUMENTATION-ONLY` · Requires cloud account / BYOL license | `show ip bgp neighbors`, `show sdwan control connections` |
| [`sdwan-topo-14`](labs/sdwan-topo-14/README.md) | Multi-Fault Enterprise Incident | `PLANT-14` with MTU drop + stale cert + asymmetric FW return | End-to-end 4-layer triage (Underlay → Control → OMP → App) | `DOCUMENTATION-ONLY` (mirrors `#/academy/sdwan` Tab 10) | `show platform hardware qfp active feature sdwan`, `show sdwan control connections` |

## 2. Standard Controlled Fault / Reset / Interview Pattern
For every topology (`01–14`):
- **Prerequisites:** Isolated lab VLANs/bridges only; never attach to production enterprise WANs.
- **Reset Procedure:** Revert saved `day0-baseline.cfg` (or emulator snapshot), clear test impairments (`tc qdisc del`), and confirm `show sdwan control connections` returns `up`.
- **Honesty Constraint:** No topology above is executable from a bare browser or Windows laptop without licensed vendor images and sufficient RAM/CPU.

The linked packages use independent addressing and virtual interfaces. The sketches above are design variants. Use each README and topology.json together, without mixing addresses or assuming release support. Lab 13 models transit routing only.

## 3. Executable Offline Python SD-WAN Labs (`15` Directories, `97/97` PASS)
The following 15 Python packages are registered in `data/lab-registry.js` and tested by `python-test.cjs`:
`sdwan-device-inventory`, `sdwan-control-connections`, `sdwan-cert-expiry`, `sdwan-omp-reconciler`, `sdwan-tloc-consistency`, `sdwan-bfd-analyzer`, `sdwan-sla-monitor`, `sdwan-aar-selector`, `sdwan-loop-prevention`, `sdwan-policy-consistency`, `sdwan-vpn-segmentation`, `sdwan-qos-planner`, `sdwan-wan-cost-optimizer`, `sdwan-migration-readiness`, `sdwan-config-drift`.
