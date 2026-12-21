# VXLAN & BGP EVPN Senior Interview Preparation Guide (`EVPN_INTERVIEW_GUIDE.md`)

> **Date:** 2026-12-21 · **Panels:** `12` (`evpn-panel-99` through `evpn-panel-110` in `data/batch5d2b-evpn-projects.js`) · **Languages:** EN, UK, PL
> **Coaching Rule:** Model answers use natural `B1–B2` conversational structure paired with `Senior Detail` defense and read-only CLI evidence (`show bgp l2vpn evpn`, `show nve peers`, `show l2route evpn mac-ip all`) tailored to engineers transitioning from Campus Catalyst SVL / Nexus vPC into EVPN VXLAN fabrics. Never fabricate live hardware production claims.

## 1. Panel Map (`evpn-panel-99` .. `evpn-panel-110`)

| Panel ID | Focus Area | Linked `evpn5d2b-*` Topics | Core Reasoning / Failure Tested |
|---|---|---|---|
| `evpn-panel-99` | VXLAN Fundamentals | `evpn5d2b-arch-l2-stp-limitations`, `evpn5d2b-arch-underlay-vs-overlay`, `evpn5d2b-arch-vxlan-vs-evpn-split`, `evpn5d2b-arch-vlan-vs-vni` | What problem BGP EVPN solves over VXLAN flood-and-learn; VNI vs VLAN scope |
| `evpn-panel-100` | Underlay Design | `evpn5d2b-ul-p2p-31-addressing`, `evpn5d2b-ul-loopback-vtep-rid`, `evpn5d2b-ul-ospf-underlay`, `evpn5d2b-ul-ebgp-underlay` | Why `/32` VTEP loopbacks are never summarized; OSPF+iBGP vs eBGP trade-offs |
| `evpn-panel-101` | VXLAN Encapsulation | `evpn5d2b-dp-vxlan-header-vni`, `evpn5d2b-dp-udp-entropy-port`, `evpn5d2b-dp-exact-mtu-overhead`, `evpn5d2b-dp-df-pmtud-blackholes` | IPv4 (`50B`) vs IPv6 (`70B`) + dot1q/FCS overhead math; UDP src-port ECMP entropy; `DF=1` drops |
| `evpn-panel-102` | BGP EVPN Control Plane | `evpn5d2b-cp-mpbgp-afi25-safi70`, `evpn5d2b-cp-ibgp-spine-rr`, `evpn5d2b-cp-ebgp-evpn-designs`, `evpn5d2b-cp-received-vs-forwarding` | Why `retain route-target all` & `next-hop-unchanged` matter; why BGP receipt != forwarding |
| `evpn-panel-103` | EVPN Route Types | `evpn5d2b-rt-route-types-applicability`, `evpn5d2b-rt-type2-mac-ip-host`, `evpn5d2b-rt-type3-imet`, `evpn5d2b-rt-type5-ip-prefix` | When Type 2 contains MAC+IP, why Type 3 gaps break IR BUM, why Type 5 != universal Type 2 replacement |
| `evpn-panel-104` | RD and RT | `evpn5d2b-cp-rd-vs-rt-separation`, `evpn5d2b-cp-extended-communities`, `evpn5d2b-cp-import-export-policy`, `evpn5d2b-rt-nlri-decoding` | Why matching RD never triggers VRF import; decoding RMAC (`0x0603`) and Encap (`0x030c`) |
| `evpn-panel-105` | Symmetric & Asymmetric IRB | `evpn5d2b-irb-l3vni-associate-vrf`, `evpn5d2b-irb-distributed-anycast-gw`, `evpn5d2b-irb-asymmetric-irb-mechanics`, `evpn5d2b-irb-sym-vs-asym-head-to-head` | Why Symmetric IRB shrinks per-Leaf VLAN sprawl via L3VNI vs Asymmetric IRB |
| `evpn-panel-106` | ARP Suppression & BUM | `evpn5d2b-bum-ingress-replication`, `evpn5d2b-bum-multicast-underlay`, `evpn5d2b-bum-arp-suppression`, `evpn5d2b-bum-unknown-unicast-policies` | IMET Ingress Replication vs PIM Anycast-RP; local `suppress-arp` cache vs silent-host blackholes |
| `evpn-panel-107` | MAC Mobility | `evpn5d2b-bum-control-vs-data-learning`, `evpn5d2b-bum-vm-mobility-sequence`, `evpn5d2b-bum-duplicate-detection`, `evpn5d2b-rt-mac-mobility-sticky` | Tracking vMotion sequence numbers (`0x0600`) vs false duplicate-MAC freeze |
| `evpn-panel-108` | vPC & EVPN Redundancy | `evpn5d2b-red-vpc-anycast-vtep`, `evpn5d2b-red-pip-vip-rmac`, `evpn5d2b-red-esi-lag-fundamentals`, `evpn5d2b-red-arch-comparison-matrix` | vPC Anycast VTEP + `advertise-pip` / `virtual-rmac` vs RFC 7432/8584 ESI-LAG |
| `evpn-panel-109` | Border Leaf & External | `evpn5d2b-bl-border-leaf-vs-spine`, `evpn5d2b-bl-vrf-lite-ebgp-handoff`, `evpn5d2b-bl-stateful-ngfw-integration`, `evpn5d2b-bl-return-path-ecmp-symmetry` | Avoiding asymmetric NGFW inspection drops across dual Border Leafs |
| `evpn-panel-110` | Senior Architect Final | `evpn5d2b-irb-symmetric-irb-mechanics`, `evpn5d2b-red-25case-failure-matrix-p1`, `evpn5d2b-bl-external-outage-triage`, `evpn5d2b-bum-stale-silent-hosts` | Defending VXLAN EVPN business value to leadership; end-to-end fault isolation |
