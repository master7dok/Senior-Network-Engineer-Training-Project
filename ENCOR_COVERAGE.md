# Cisco ENCOR Coverage Audit (`Cisco Enterprise Network Core Technologies Course`)

- **Course directory:** `Cisco Enterprise Network Core Technologies Course/` (gitignored local mirror — **60 HTML lessons** across **8 modules**; proprietary Cisco HTML/JS/media assets are never committed or pushed to GitHub).
- **Audit date:** 2026-12-16
- **Coverage legend:**
  - `complete` — Core concepts, CLI/verification, troubleshooting, and interview competencies are thoroughly covered in the Academy.
  - `partial` — Core concepts are present, but deeper Cisco ENCOR mechanics, edge-case labs, or dedicated troubleshooting depth can still be expanded.
  - `missing` — Distinct course lesson concepts not yet represented as dedicated topics.
  - `obsolete` — Legacy technology retained only as historical context.

## Summary by Module (8 Modules · 60 Lessons)

| # | Course Module | Lessons | Complete | Partial | Missing | Primary Academy Topic IDs |
|---|---|---:|---:|---:|---:|---|
| 1 | `Routing/Explaining EIGRP` | 6 | 6 | 0 | 0 | `cisco-eigrp-dual-wide-metrics`, `xe-eigrp-dual`, `xe-stub-boundary` |
| 2 | `Switching/Building Redundant Switched Topology` | 10 | 9 | 1 | 0 | `stp-rstp-mstp-deep-dive`, `l2-loop-protection-guards`, `campus-stp-lacp-fhrp`, `c9300-mst-boundary`, `c9300-root-contract`, `c9300-loopguard-evidence`, `c9300-edge-boundary` |
| 3 | `Switching/Cisco Switching Paths` | 8 | 8 | 0 | 0 | `cisco-cef-cam-tcam-paths`, `cat9600-forwarding-contract`, `cat-supervisor-budget` |
| 4 | `Switching/Examining Cisco Enterprise Network Architecture` | 7 | 7 | 0 | 0 | `cisco-enterprise-arch-intervlan`, `routed-access-vs-l2-access`, `sda-lisp-vxlan-architecture` |
| 5 | `Switching/Implementing Campus LAN Connectivity` | 6 | 5 | 1 | 0 | `cisco-enterprise-arch-intervlan`, `vlans-8021q-qinq-fhrp`, `c9300-lacp-rehearsal` |
| 6 | `Switching/Implementing Layer 2 Port Aggregation` | 9 | 9 | 0 | 0 | `lacp-mlag-vpc-vsx`, `campus-stp-lacp-fhrp`, `c9300-lacp-rehearsal`, `cisco-pbr-fhrp-nsf-sso` |
| 7 | `Switching/Implementing Network Redundancy` | 8 | 8 | 0 | 0 | `cisco-pbr-fhrp-nsf-sso`, `ios-hsrp-tracking`, `xe-vrrp-families`, `stackwise-svl-dad`, `issu-xfsu-upgrades` |
| 8 | `Switching/Introducing QoS` | 6 | 5 | 1 | 0 | `cisco-iosxe-qos-mqc`, `qos-tbf`, `qos-netem`, `qos-fairness` |
| **Total** | **8 Modules** | **60** | **57** | **3** | **0** | **All 60 lessons mapped** |

---

## Lesson-by-Lesson Mapping (All 60 Lessons)

| # | Original Module | Original Lesson Title | Existing Academy Topic IDs | Status | Gaps / Recommended Improvements |
|---:|---|---|---|---|---|
| 1 | `Routing/Explaining EIGRP` | Introduction | `cisco-eigrp-dual-wide-metrics` | complete | — |
| 2 | `Routing/Explaining EIGRP` | EIGRP Features | `cisco-eigrp-dual-wide-metrics`, `xe-stub-boundary` | complete | Covers RTP, DUAL, Stub, Named Mode, and variance. |
| 3 | `Routing/Explaining EIGRP` | EIGRP Reliable Transport | `cisco-eigrp-dual-wide-metrics` | complete | Multicast `224.0.0.10`/`FF02::A`, unicast ACK/retransmission, SRTT/RTO covered. |
| 4 | `Routing/Explaining EIGRP` | Establishing EIGRP Neighbor Adjacency | `cisco-eigrp-dual-wide-metrics` | complete | AS/Named instance, K-values, primary subnet, HMAC-SHA-256 auth covered. |
| 5 | `Routing/Explaining EIGRP` | EIGRP Metrics | `cisco-eigrp-dual-wide-metrics` | complete | Classic 32-bit vs Wide 64-bit metrics and `metric rib-scale` verified & corrected. |
| 6 | `Routing/Explaining EIGRP` | EIGRP Path Selection | `cisco-eigrp-dual-wide-metrics`, `xe-eigrp-dual` | complete | `FD`, `RD/AD`, `RD < FD`, `variance`, and SIA covered + Python feasibility lab. |
| 7 | `Switching/Building Redundant Switched Topology` | Introduction | `stp-rstp-mstp-deep-dive` | complete | — |
| 8 | `Switching/Building Redundant Switched Topology` | STP Overview | `stp-rstp-mstp-deep-dive` | complete | — |
| 9 | `Switching/Building Redundant Switched Topology` | STP Operation | `stp-rstp-mstp-deep-dive`, `c9300-root-contract` | complete | Root bridge election, path cost, port roles/states covered. |
| 10 | `Switching/Building Redundant Switched Topology` | STP Types and Features | `stp-rstp-mstp-deep-dive`, `campus-stp-lacp-fhrp` | complete | PVST+, Rapid PVST+, MSTP compared. |
| 11 | `Switching/Building Redundant Switched Topology` | Tune STP and Configure RSTP | `stp-rstp-mstp-deep-dive`, `campus-stp-lacp-fhrp` | complete | Priority macros, timers, Proposal/Agreement handshake covered. |
| 12 | `Switching/Building Redundant Switched Topology` | Introducing MST | `stp-rstp-mstp-deep-dive`, `c9300-mst-boundary` | complete | Regions, revision number, VLAN-to-instance mapping, IST/CST covered. |
| 13 | `Switching/Building Redundant Switched Topology` | Configure Multiple STP | `campus-stp-lacp-fhrp`, `c9300-mst-boundary` | complete | Region mismatch troubleshooting lab included. |
| 14 | `Switching/Building Redundant Switched Topology` | PortFast and BPDU Guard | `l2-loop-protection-guards`, `c9300-edge-boundary` | complete | Global vs per-port PortFast, BPDU Guard, err-disable recovery covered. |
| 15 | `Switching/Building Redundant Switched Topology` | Enhance STP with Root Guard | `l2-loop-protection-guards`, `c9300-root-contract`, `c9300-loopguard-evidence` | complete | Root Guard, Loop Guard, UDLD covered. |
| 16 | `Switching/Building Redundant Switched Topology` | Summary | `stp-rstp-mstp-deep-dive` | partial | Add brief PVST Simulation / PVST-to-MST boundary BPDU check in future revision. |
| 17 | `Switching/Cisco Switching Paths` | Introduction | `cisco-cef-cam-tcam-paths` | complete | — |
| 18 | `Switching/Cisco Switching Paths` | Control Plane and Data Plane | `cisco-cef-cam-tcam-paths`, `cat-cpu-policer` | complete | Control/Data/Mgmt separation + UADP/FED CPU policer incident covered. |
| 19 | `Switching/Cisco Switching Paths` | Cisco Switching Mechanisms | `cisco-cef-cam-tcam-paths` | complete | Process switching vs Fast switching vs CEF compared. |
| 20 | `Switching/Cisco Switching Paths` | Layer 2 Switch Operation | `cisco-cef-cam-tcam-paths` | complete | MAC learning, flooding, aging, forwarding pipeline covered. |
| 21 | `Switching/Cisco Switching Paths` | Investigate the CAM | `cisco-cef-cam-tcam-paths` | complete | Binary CAM vs Ternary CAM (VMR Value/Mask/Result), SDM templates covered. |
| 22 | `Switching/Cisco Switching Paths` | Cisco Express Forwarding Overview | `cisco-cef-cam-tcam-paths` | complete | FIB + Adjacency Table (`Glean`, `Punt`, `Drop`, `Null`, `Rewrite`) covered. |
| 23 | `Switching/Cisco Switching Paths` | Analyze Cisco Express Forwarding | `cisco-cef-cam-tcam-paths`, `cat9600-forwarding-contract` | complete | `show ip cef exact-route`, `show adjacency detail`, ENCOR trace `#encor-trace` included. |
| 24 | `Switching/Cisco Switching Paths` | Summary | `cisco-cef-cam-tcam-paths` | complete | — |
| 25 | `Switching/Examining Cisco Enterprise Network Architecture` | Introduction | `cisco-enterprise-arch-intervlan` | complete | — |
| 26 | `Switching/Examining Cisco Enterprise Network Architecture` | Cisco Enterprise Architecture Model | `cisco-enterprise-arch-intervlan` | complete | Enterprise Campus, Enterprise Edge, SP Edge, modular building blocks covered. |
| 27 | `Switching/Examining Cisco Enterprise Network Architecture` | Campus LAN Design Fundamentals | `cisco-enterprise-arch-intervlan`, `routed-access-vs-l2-access` | complete | Broadcast domain sizing, failure isolation, deterministic convergence covered. |
| 28 | `Switching/Examining Cisco Enterprise Network Architecture` | Traditional Multilayer Campus Layer Design | `cisco-enterprise-arch-intervlan` | complete | 3-Tier (Core/Dist/Access) vs 2-Tier Collapsed Core design trade-offs covered. |
| 29 | `Switching/Examining Cisco Enterprise Network Architecture` | Campus Distribution Layer Design | `cisco-enterprise-arch-intervlan`, `routed-access-vs-l2-access` | complete | L2 vs L3 distribution boundary, SVI/routed uplinks covered. |
| 30 | `Switching/Examining Cisco Enterprise Network Architecture` | Fabric and Cloud Enterprise Design | `sda-lisp-vxlan-architecture`, `cisco-enterprise-arch-intervlan` | complete | SD-Access LISP/VXLAN/Anycast GW + Fabric-in-a-Box covered. |
| 31 | `Switching/Examining Cisco Enterprise Network Architecture` | Summary | `cisco-enterprise-arch-intervlan` | complete | — |
| 32 | `Switching/Implementing Campus LAN Connectivity` | Introduction | `cisco-enterprise-arch-intervlan` | complete | — |
| 33 | `Switching/Implementing Campus LAN Connectivity` | Creating a VLAN | `vlans-8021q-qinq-fhrp`, `cisco-enterprise-arch-intervlan` | complete | Normal vs extended VLANs (1006–4094), VTPv1/v2 risks vs VTPv3 / `vtp mode off`. |
| 34 | `Switching/Implementing Campus LAN Connectivity` | IEEE 802.1Q | `vlans-8021q-qinq-fhrp`, `cisco-enterprise-arch-intervlan` | complete | 4-byte 802.1Q tag, TPID `0x8100`, Native VLAN tagging, Q-in-Q covered. |
| 35 | `Switching/Implementing Campus LAN Connectivity` | Inter-VLAN Routing | `cisco-enterprise-arch-intervlan` | complete | Router-on-a-Stick vs L3 SVI vs Routed Switch Ports comparison table included. |
| 36 | `Switching/Implementing Campus LAN Connectivity` | Troubleshoot VLAN and Trunk Issues | `cisco-enterprise-arch-intervlan`, `c9300-lacp-rehearsal` | complete | DTP `nonegotiate`, Native VLAN mismatch, allowed-list pruning covered. |
| 37 | `Switching/Implementing Campus LAN Connectivity` | Summary | `cisco-enterprise-arch-intervlan` | partial | Could expand Private VLANs (Promiscuous/Isolated/Community) in a future Campus security note. |
| 38 | `Switching/Implementing Layer 2 Port Aggregation` | Need for EtherChannel | `lacp-mlag-vpc-vsx`, `cisco-enterprise-arch-intervlan` | complete | Bandwidth aggregation + link redundancy without STP blocking covered. |
| 39 | `Switching/Implementing Layer 2 Port Aggregation` | EtherChannel Mode Interactions | `cisco-enterprise-arch-intervlan` | complete | LACP (`active`/`passive`) vs PAgP (`desirable`/`auto`) vs Static `on` matrix included. |
| 40 | `Switching/Implementing Layer 2 Port Aggregation` | Layer 2 EtherChannel Configuration Guidelines | `campus-stp-lacp-fhrp`, `c9300-lacp-rehearsal` | complete | Speed/duplex/VLAN/STP consistency requirements covered. |
| 41 | `Switching/Implementing Layer 2 Port Aggregation` | EtherChannel Load-Balancing Options | `cisco-enterprise-arch-intervlan` | complete | XOR hashing (`src-dst-ip`, `src-dst-port`, `src-dst-mac`) & `test etherchannel load-balance`. |
| 42 | `Switching/Implementing Layer 2 Port Aggregation` | Troubleshoot EtherChannel | `c9300-lacp-rehearsal` | complete | Miswired ports, partner key mismatch, `S`/`U`/`P`/`I`/`s`/`D` flags covered. |
| 43 | `Switching/Implementing Layer 2 Port Aggregation` | Troubleshoot EtherChannel Issues | `c9300-lacp-rehearsal`, `cisco-enterprise-arch-intervlan` | complete | Member mismatch + single-flow hashing fallacy covered. |
| 44 | `Switching/Implementing Layer 2 Port Aggregation` | Describe Policy-Based Routing | `cisco-pbr-fhrp-nsf-sso` | complete | `route-map` PBR (`set ip next-hop` vs `set ip default next-hop`, IP SLA tracking, local PBR). |
| 45 | `Switching/Implementing Layer 2 Port Aggregation` | Introduction | `lacp-mlag-vpc-vsx` | complete | — |
| 46 | `Switching/Implementing Layer 2 Port Aggregation` | Summary | `cisco-enterprise-arch-intervlan` | complete | — |
| 47 | `Switching/Implementing Network Redundancy` | Introduction | `cisco-pbr-fhrp-nsf-sso` | complete | — |
| 48 | `Switching/Implementing Network Redundancy` | Need for Default Gateway Redundancy | `vlans-8021q-qinq-fhrp`, `cisco-pbr-fhrp-nsf-sso` | complete | Proxy ARP vs static GW failure vs FHRP virtual IP/MAC covered. |
| 49 | `Switching/Implementing Network Redundancy` | Define FHRP | `cisco-pbr-fhrp-nsf-sso` | complete | HSRP, VRRP, GLBP comparison table included. |
| 50 | `Switching/Implementing Network Redundancy` | Implement HSRP | `cisco-pbr-fhrp-nsf-sso`, `campus-stp-lacp-fhrp` | complete | HSRPv1 (`0000.0c07.acXX`) vs HSRPv2 (`0000.0c9f.fXXX`), timers, preempt covered. |
| 51 | `Switching/Implementing Network Redundancy` | HSRP Advanced Features | `cisco-pbr-fhrp-nsf-sso`, `ios-hsrp-tracking` | complete | Enhanced Object Tracking, IP SLA, MD5/SHA auth, BFD, preempt delay covered. |
| 52 | `Switching/Implementing Network Redundancy` | Configure VRRP | `cisco-pbr-fhrp-nsf-sso`, `xe-vrrp-families` | complete | VRRPv2/VRRPv3 (`0000.5e00.01XX`), dual-stack IPv4/IPv6 covered. |
| 53 | `Switching/Implementing Network Redundancy` | Cisco Switch High Availability Features | `cisco-pbr-fhrp-nsf-sso`, `stackwise-svl-dad`, `issu-xfsu-upgrades` | complete | RPR vs RPR+ vs SSO vs NSF/Graceful Restart covered. |
| 54 | `Switching/Implementing Network Redundancy` | Summary | `cisco-pbr-fhrp-nsf-sso` | complete | — |
| 55 | `Switching/Introducing QoS` | Introduction | `cisco-iosxe-qos-mqc` | complete | — |
| 56 | `Switching/Introducing QoS` | Understand the Impact of User Applications on the Network | `cisco-iosxe-qos-mqc` | complete | Voice/Video/Interactive SLA budgets (delay ≤150ms, jitter ≤30ms, loss ≤1%). |
| 57 | `Switching/Introducing QoS` | Need for QoS | `cisco-iosxe-qos-mqc` | complete | Bandwidth vs latency/jitter/loss contention during microbursts & WAN congestion. |
| 58 | `Switching/Introducing QoS` | Describe QoS Mechanisms | `cisco-iosxe-qos-mqc`, `qos-tbf`, `qos-netem` | complete | Classification/Marking, Trust Boundaries, CBWFQ/LLQ, WRED, Policing vs Shaping. |
| 59 | `Switching/Introducing QoS` | Define and Interpret a QoS Policy | `cisco-iosxe-qos-mqc` | complete | MQC (`class-map`, `policy-map`, `service-policy`), `show policy-map interface` covered. |
| 60 | `Switching/Introducing QoS` | Summary | `cisco-iosxe-qos-mqc` | partial | Add Catalyst 9300 AutoQoS / 2P6Q3T hardware queue mapping note in future deep-dive. |
