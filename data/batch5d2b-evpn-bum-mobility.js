/**
 * Batch 5D.2B VXLAN & BGP EVPN Expert Masterclass — Module G (12 Topics):
 * - Category: evpn-vxlan-masterclass
 * - Subcategory: evpn-bum-arp-mobility (12 topics, IDs evpn5d2b-bum-*)
 *
 * Governance notes:
 * - All CLI outputs and verification snippets are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 / RFC 3849 / RFC 2365 synthetic documentation ranges only.
 * - Zero employer data, zero secrets, zero credentials.
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const cisco = vendors.find((v) => v.id === 'cisco');

  const ensureCategory = (vendor, catDef) => {
    if (!vendor) return null;
    let cat = vendor.categories.find((c) => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      vendor.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (vendor, catDef, subDef) => {
    const cat = ensureCategory(vendor, catDef);
    if (!cat) return null;
    let sub = cat.subcategories.find((s) => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (vendor, catDef, subDef, topic, hours = 2.0) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some((t) => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') vendor.estimatedHours += hours;
    }
  };

  const CAT = {
    id: 'evpn-vxlan-masterclass',
    name: 'VXLAN & BGP EVPN Expert Masterclass',
    icon: '🕸️',
    summary: 'Deep-dive VXLAN data plane, BGP EVPN control plane internals, Route Types 1-5, Symmetric IRB, Anycast Gateway, vPC VTEP redundancy, external DCI/border routing, and NX-OS 10.4(x) troubleshooting.'
  };

  const SUB_BUM = {
    id: 'evpn-bum-arp-mobility',
    name: 'BUM Replication, ARP Suppression & Endpoint Mobility',
    summary: 'EVPN overlay BUM handling, Head-End/Ingress Replication (Type-3 IMET), Underlay Multicast (ASM Anycast-RP vs BiDir PIM), RFC 9161 ARP & IPv6 ND suppression, control vs data learning separation, vMotion mobility sequences, duplicate MAC/IP detection freeze timers, stale/silent hosts, unknown unicast policies, and ESXi/Linux teaming troubleshooting.'
  };

  const REFS = {
    nxVxlanGuide104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x.html',
    nxVxlanEvpn104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    nxVxlanArpSupp104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_arp_suppression.html',
    rfc7348: 'https://www.rfc-editor.org/rfc/rfc7348',
    rfc7432: 'https://www.rfc-editor.org/rfc/rfc7432',
    rfc8365: 'https://www.rfc-editor.org/rfc/rfc8365',
    rfc9161: 'https://www.rfc-editor.org/rfc/rfc9161',
    rfc4861: 'https://www.rfc-editor.org/rfc/rfc4861',
    rfc5015: 'https://www.rfc-editor.org/rfc/rfc5015'
  };

  // =========================================================================
  // 1. evpn5d2b-bum-traffic-fundamentals
  // =========================================================================
  addTopic(cisco, CAT, SUB_BUM, {
    id: 'evpn5d2b-bum-traffic-fundamentals',
    title: 'BUM Traffic Inside an EVPN Overlay vs Traditional Layer 2 Flooding',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Contrast how Broadcast, Unknown Unicast, and Multicast (BUM) frames traverse an IP-routed BGP EVPN-VXLAN underlay versus a traditional STP/VLAN Layer 2 switching domain, and isolate why BUM suppression does not eliminate the need for deterministic replication.',
    tags: ['BUM', 'EVPN', 'VXLAN', 'Flooding', 'L2VNI', 'NX-OS'],
    overview: 'Even though **BGP EVPN** replaces data-plane MAC flood-and-learn for known unicast endpoints, Ethernet Layer 2 segments still generate **Broadcast, Unknown Unicast, and Multicast (BUM)** frames—such as DHCP Discover, ARP/ND requests for uncached hosts, clustering heartbeats, and link-local multicast applications. In a traditional Layer 2 network, switches flood BUM frames out every forwarding port in the VLAN across STP-active trunks, creating fabric-wide blast radii and TCN storms. In an EVPN-VXLAN overlay on **Cisco Nexus 9000**, BUM frames are encapsulated at the ingress VTEP with the segment **L2VNI** and replicated strictly across the IP underlay only to remote VTEPs that actively participate in that specific L2VNI.',
    keyConcepts: [
      { term: 'Three Distinct BUM Traffic Classes', detail: '**Broadcast** (`ff:ff:ff:ff:ff:ff`, e.g., ARP, DHCPv4, WoL), **Unknown Unicast** (frames destined to a non-local MAC absent from the ingress leaf MAC table), and **Layer 2 Multicast** (e.g., `01:00:5e:xx:xx:xx` IPv4 multicast or `33:33:xx:xx:xx:xx` IPv6 ND/multicast) share the VXLAN BUM replication pipeline on an L2VNI.' },
      { term: 'Scoped Per-L2VNI Replication Boundary', detail: 'Unlike classical 802.1Q trunks where mis-pruned VLANs leak BUM frames across core switches, EVPN binds BUM replication to VTEPs participating in the same **L2VNI**—either via EVPN Route Type 3 (Ingress Replication) or per-L2VNI underlay `mcast-group` subscriptions.' },
      { term: 'Split-Horizon Rule Across the VXLAN Core', detail: 'Every VTEP enforces RFC 7432/7348 split-horizon: a BUM frame received over a VXLAN NVE tunnel from a remote VTEP is decapsulated and flooded **only** to local access ports in that VLAN, never re-encapsulated back onto the NVE overlay toward other VTEPs.' }
    ],
    architectureDetails: [
      { term: 'Local Access vs Overlay Encapsulation Pipeline', title: 'Local Access vs Overlay Encapsulation Pipeline', detail: 'When an access port receives a BUM frame in VLAN 110 mapped to L2VNI 10110, the Nexus 9000 Cloud Scale ASIC floods locally across VLAN 110 access ports and simultaneously submits a copy to the NVE replication engine (either replicated unicast copies or a single outer multicast packet toward the L2VNI `mcast-group`).' },
      { term: 'vPC VTEP BUM Decapsulation & Peer-Link Rule', title: 'vPC VTEP BUM Decapsulation & Peer-Link Rule', detail: 'In a vPC VTEP pair sharing an Anycast VTEP loopback, an underlay multicast packet or unicast IR packet arrives at only one vPC peer (the elected decapsulator or ECMP target). That peer floods to local vPC orphan ports and across the peer-link, while the partner peer enforces the **vPC Peer-Link loop-avoidance rule** so dual-homed hosts do not receive duplicate BUM frames.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Enabling `suppress-arp` reduces ARP broadcasts but does **not** eliminate BUM traffic: DHCP, mDNS, VRRP/cluster heartbeats, unknown unicast, and IPv6 multicast still depend on working BUM replication. Deploying an L2VNI without configuring either `ingress-replication protocol bgp` or `mcast-group` silently drops all inter-leaf BUM traffic.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before changing BUM replication mode on a live L2VNI, stage a test VLAN/L2VNI (`vn-segment 10999`) across two leaves, verify `show nve peers` and `show nve vni` state, and retain a pre-change `checkpoint pre-bum-change` so `rollback running-config checkpoint pre-bum-change` restores the NVE replication binding cleanly.' }
    ],
    cliConfigs: [
      {
        title: 'Inspecting NVE L2VNI BUM Replication Mode & Peers (Simulated evidence)',
        label: 'Inspecting NVE L2VNI BUM Replication Mode & Peers (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify NVE interface status, per-L2VNI BUM mode (IR vs Multicast), and peer states
show nve interface nve 1 detail
show nve vni
show nve peers
show l2route evpn imet all`
      },
      {
        title: 'Checking L2VNI Access-to-NVE Flood Counters & Drops (Simulated evidence)',
        label: 'Checking L2VNI Access-to-NVE Flood Counters & Drops (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Inspect VNI packet statistics and verify split-horizon / BUM encapsulation counters
show nve vni 10110 counters
show interface nve 1 counters
show hardware internal tah l2 flood-domain vlan 110`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve vni` displays every active L2VNI in state `Up` with either a valid `Mcast-Group` (`239.1.1.10`) or `IR-BGP` mode, `show l2route evpn imet all` lists remote VTEP IPs (`10.255.0.11`, `10.255.0.12`) for L2VNI `10110`, and `show nve vni 10110 counters` confirms non-zero TX/RX multicast/broadcast encapsulations without drop increments.',
    comparisonTable: {
      title: 'Traditional Layer 2 Flooding vs BGP EVPN-VXLAN Overlay BUM Handling',
      headers: ['Dimension', 'Traditional 802.1Q / STP Switching', 'BGP EVPN-VXLAN Overlay'],
      rows: [
        ['MAC Learning Mechanism', 'Data-plane flood-and-learn on all links', 'Control-plane BGP Type-2 + scoped Type-3/Multicast BUM'],
        ['Loop Prevention', 'STP blocks redundant physical uplinks', 'Routed ECMP underlay + NVE split-horizon rule'],
        ['Flooding Scope', 'All STP-forwarding trunks carrying VLAN', 'Only VTEPs actively configured for that L2VNI'],
        ['ARP Broadcast Load', 'Flooded to every host and switch in VLAN', 'Locally intercepted by RFC 9161 ARP suppression cache'],
        ['Underlay Impact of TCN', 'MAC flush across entire L2 domain', 'Isolated to affected port/VTEP via BGP withdrawal']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ARP broadcasts and DHCP Discovers work on Leaf-1 local ports but never reach hosts on Leaf-2 in the same VLAN 110',
        causes: [
          'L2VNI 10110 under `interface nve1` is missing both `mcast-group` and `ingress-replication protocol bgp`.',
          'VLAN 110 lacks `vn-segment 10110` or is shut down/suspended on Leaf-2, preventing Type-3 IMET or multicast join.'
        ],
        resolution: [
          'Run `show nve vni 10110` on both leaves and confirm `Mode: L2` and an active replication mode (`IR-BGP` or `239.x.x.x`).',
          'Verify `vlan 110` has `vn-segment 10110`, `state active`, and at least one forwarding port or SVI bringing the VLAN UP.'
        ]
      },
      {
        symptom: 'Dual-homed vPC server receives duplicate BUM frames on every broadcast packet',
        causes: [
          'vPC peer-link is down or `peer-keepalive` split-brain occurred, disabling vPC loop-avoidance split-horizon filtering.',
          'Both vPC peers were misconfigured with unique NVE loopback IPs instead of the shared secondary Anycast VTEP IP.'
        ],
        resolution: [
          'Check `show vpc brief` and `show nve interface nve 1` to confirm the secondary Anycast VTEP IP is active and identical on both peers.',
          'Restore vPC peer-link integrity and verify `show vpc consistency-parameters global` shows `success`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing EVPN BUM Scope vs Classic STP Flooding',
      objectives: ['Map local VLAN BUM frames to L2VNI NVE replication groups', 'Verify split-horizon isolation across NVE tunnels and vPC peer-links'],
      steps: [
        'Inspect `show nve vni` and `show vlan id 110` on Leaf-1 and Leaf-3 where Leaf-3 does NOT host VLAN 110.',
        'Confirm Leaf-3 has zero IMET/multicast state for L2VNI 10110 and receives zero BUM traffic when Leaf-1 sends broadcast frames.',
        'Trigger a synthetic broadcast on Leaf-1 and verify `show nve vni 10110 counters` increments on Leaf-1 TX and Leaf-2 RX.'
      ]
    },
    interviewQA: [
      { q: 'Why does an EVPN-VXLAN fabric still need a BUM replication mechanism if BGP EVPN distributes MAC addresses in the control plane?', a: 'B1-B2: Applications still send broadcasts, multicast, and frames to unknown MACs that BGP cannot suppress completely. Senior Detail: EVPN Type-2 routes eliminate flood-and-learn for known unicast, but protocols like DHCP Discover, mDNS, cluster heartbeats, IPv6 Router/Neighbor Discovery, and silent-host unknown unicast still require Layer 2 BUM transport across every VTEP participating in the L2VNI.', difficulty: 'Foundation' },
      { q: 'How does the NVE split-horizon rule prevent Layer 2 forwarding loops in an EVPN-VXLAN overlay without Spanning Tree?', a: 'B1-B2: A switch never sends a packet received from a VXLAN tunnel back out to another VXLAN tunnel. Senior Detail: Because all VTEPs form a logical full-mesh over the routed IP underlay, forwarding a decapsulated NVE BUM frame back onto any NVE peer would loop endlessly. Cloud Scale ASICs tag tunnel-ingressed frames so they flood only to local Ethernet ports.', difficulty: 'Intermediate' },
      { q: 'What happens in a vPC VTEP pair when an underlay BUM frame arrives from a remote leaf?', a: 'B1-B2: Only one vPC switch receives the packet and forwards it carefully so dual-homed servers do not get duplicates. Senior Detail: Because both vPC leaves advertise the same Anycast VTEP IP, ECMP delivers the outer VXLAN packet to one peer. That peer forwards to local orphan ports, vPC member ports, and across the peer-link; the receiving partner peer blocks forwarding from the peer-link out any active vPC port.', difficulty: 'Senior' },
      { q: 'What common misconfiguration causes ARP suppression to mask a broken BUM replication plane until an application fails?', a: 'B1-B2: ARP suppression makes pings work, hiding the fact that broadcasts like DHCP are broken. Senior Detail: When `suppress-arp` answers ARP locally using Type-2 MAC-IP routes, basic unicast connectivity succeeds even if `mcast-group` PIM trees or Type-3 IMET replication are broken. The outage surfaces later when DHCP, cluster multicast, or silent-host unknown unicast fails.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) VXLAN BGP EVPN Configuration Guide', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 7432 — BGP MPLS-Based Ethernet VPN', url: REFS.rfc7432 },
      { label: 'RFC 7348 — Virtual eXtensible Local Area Network (VXLAN)', url: REFS.rfc7348 }
    ]
  });

  // =========================================================================
  // 2. evpn5d2b-bum-ingress-replication
  // =========================================================================
  addTopic(cisco, CAT, SUB_BUM, {
    id: 'evpn5d2b-bum-ingress-replication',
    title: 'Head-End / Ingress Replication via EVPN Type-3 IMET Routes & Fan-Out Cost',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Examine how EVPN Route Type 3 (Inclusive Multicast Ethernet Tag) dynamically builds VTEP Head-End Replication lists in NX-OS without underlay multicast routing, and quantify ASIC/uplink fan-out penalties.',
    tags: ['Ingress Replication', 'Type-3 IMET', 'PMSI', 'EVPN', 'Head-End', 'NX-OS'],
    overview: '**Ingress Replication (IR)**—also called Head-End Replication (HER)—eliminates PIM and multicast state from the IP underlay by making the ingress VTEP clone every BUM frame into separate unicast VXLAN-encapsulated packets, one for each remote VTEP participating in the same L2VNI. Rather than requiring static `peer-ip` lists like legacy flood-and-learn VXLAN, BGP EVPN automates discovery using **Route Type 3 (Inclusive Multicast Ethernet Tag / IMET)** carrying a **PMSI Tunnel Attribute (PTA)** with Tunnel Type 6 (`Ingress Replication`). Each leaf builds its per-L2VNI outgoing replication list directly from imported Type-3 routes.',
    keyConcepts: [
      { term: 'EVPN Route Type 3 (IMET) & PMSI Tunnel Attribute', detail: 'RFC 7432 Type-3 NLRI contains `RD + Ethernet Tag ID (0) + Originating Router IP`. Its **PMSI Tunnel Attribute (Attr 22)** encodes `Tunnel Type = 6 (Ingress Replication)`, `MPLS Label / VNI` (the L2VNI), and `Tunnel Identifier` (the VTEP Loopback IP) so remote leaves automatically populate their NVE replication list.' },
      { term: 'Zero Underlay Multicast Requirement', detail: 'Underlay spines and leaves run pure unicast IGP/eBGP ECMP without PIM Sparse Mode, Rendezvous Points, MSDP, or IGMP/PIM snooping—dramatically simplifying spine configuration and multi-vendor underlay interoperability.' },
      { term: 'Head-End Fan-Out & Link Amplification', detail: 'If 40 VTEPs share L2VNI 10110, a single 1 Gbps BUM stream arriving at Leaf-1 forces Leaf-1 ASIC replication logic to generate 39 unicast VXLAN copies, consuming 39 Gbps of Leaf-1 uplink egress bandwidth and multiplying spine-to-leaf traffic.' }
    ],
    architectureDetails: [
      { term: 'NX-OS Configuration & BGP RT Auto-Import', title: 'NX-OS Configuration & BGP RT Auto-Import', detail: 'Under `interface nve1`, each `member vni 10110` configured with `ingress-replication protocol bgp` triggers NX-OS `l2rib` to originate an EVPN Type-3 route tagged with the L2VNI export Route Target under `evpn -> vni 10110 l2`. Remote leaves importing that RT install the originating VTEP IP into their hardware NVE IR list.' },
      { term: 'Cloud Scale ASIC Loopback / Multi-Pass Replication', title: 'Cloud Scale ASIC Loopback / Multi-Pass Replication', detail: 'Modern Nexus 9300-EX/FX/GX Cloud Scale ASICs perform multi-copy replication in hardware via internal replication engines, avoiding CPU punt. However, very large VTEP counts per L2VNI (e.g., >128 peers) still consume hardware Met/OIF replication table entries and create uplink microbursts on the originating leaf.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never mix `ingress-replication protocol bgp` on one set of leaves with `mcast-group` on other leaves for the **same L2VNI**—the mismatch causes asymmetric or blackholed BUM delivery between IR-only and multicast-only VTEPs.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When migrating an L2VNI from IR to underlay multicast (or vice versa), execute the change during a maintenance window across all participating VTEPs simultaneously using automation or `checkpoint`, and verify `show bgp l2vpn evpn route-type 3` shows uniform PTA Tunnel Type across every leaf.' }
    ],
    cliConfigs: [
      {
        title: 'Configuring EVPN Type-3 Ingress Replication on NX-OS 10.4(x) (Simulated evidence)',
        label: 'Configuring EVPN Type-3 Ingress Replication on NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback1
  member vni 10110
    suppress-arp
    ingress-replication protocol bgp
!
evpn
  vni 10110 l2
    rd auto
    route-target import auto
    route-target export auto`
      },
      {
        title: 'Verifying Type-3 IMET NLRI, PMSI Tunnel Type 6 & IR Peer List (Simulated evidence)',
        label: 'Verifying Type-3 IMET NLRI, PMSI Tunnel Type 6 & IR Peer List (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn route-type 3 detail
show l2route evpn imet all
show nve replication-servers
show nve vni 10110 detail`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 3 detail` displays `PMSI Tunnel Attribute: Tunnel Type: Ingress Replication (6)` with VNI `10110` and remote VTEP IP `10.255.0.12`, while `show l2route evpn imet all` and `show nve peers` confirm every active leaf VTEP in VLAN 110 is programmed in the unicast IR replication list.',
    comparisonTable: {
      title: 'Ingress Replication (Type-3 IMET) Scaling Characteristics by Fabric Size',
      headers: ['VTEPs in Same L2VNI', 'Copies Sent by Source Leaf', 'Uplink Bandwidth per 100 Mbps BUM', 'Hardware & Operational Risk'],
      rows: [
        ['10 Leaves', '9 unicast VXLAN copies', '900 Mbps egress on source leaf', 'Negligible on 25G/100G uplinks'],
        ['32 Leaves', '31 unicast VXLAN copies', '3.1 Gbps egress on source leaf', 'Moderate microbursts during PXE/ARP storms'],
        ['64 Leaves', '63 unicast VXLAN copies', '6.3 Gbps egress on source leaf', 'Noticeable uplink head-of-line queuing under bursty multicast'],
        ['128+ Leaves', '127+ unicast VXLAN copies', '12.7+ Gbps egress on source leaf', 'High fan-out congestion; consider Underlay Multicast or VLAN scoping']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Remote VTEP appears in `show bgp l2vpn evpn route-type 3` but is absent from `show nve peers`',
        causes: [
          'Route Target mismatch on `evpn -> vni 10110 l2` prevents BGP EVPN from importing the Type-3 route into L2RIB.',
          'Remote VTEP IP in the PMSI Tunnel Attribute is unreachable in the underlay RIB (`show ip route <vtep-ip>`).'
        ],
        resolution: [
          'Run `show bgp l2vpn evpn route-type 3 detail` to verify imported RTs match local `vni 10110 l2` import RT policy.',
          'Confirm `/32` underlay reachability to the originating VTEP IP and verify `host-reachability protocol bgp` is configured on `interface nve1`.'
        ]
      },
      {
        symptom: 'High output discards on Leaf-1 spine-facing uplinks during OS image PXE multicast deployment across 60 leaves',
        causes: [
          'L2VNI uses `ingress-replication protocol bgp`, forcing Leaf-1 to clone every multicast frame 59 times across its uplinks.',
          'Single-flow outer UDP hash pins all replicated copies toward the same spine or exhausts egress buffer pools.'
        ],
        resolution: [
          'Verify `show interface ethernet1/49-54 counters errors` and `show nve vni <vni> counters` during the multicast transfer.',
          'Migrate high-fan-out multicast L2VNIs to underlay multicast (`mcast-group`) or segment the PXE/multicast VLAN onto fewer leaves.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Inspecting Type-3 IMET Routes & Replication Amplification',
      objectives: ['Verify PMSI Tunnel Type 6 attributes in NX-OS BGP EVPN', 'Validate automatic IR peer removal when an L2VNI is shut down on a leaf'],
      steps: [
        'Enable `ingress-replication protocol bgp` under `member vni 10110` on Leaf-1 and Leaf-2 and inspect `show bgp l2vpn evpn route-type 3 detail`.',
        'Verify the `PMSI Tunnel Attribute` encodes Tunnel Type `6`, VNI `10110`, and the NVE source loopback IP.',
        'Shut down VLAN 110 on Leaf-2 (`vlan 110 -> shutdown`) and observe Leaf-2 withdrawing its Type-3 IMET route and vanishing from Leaf-1 `show l2route evpn imet all`.'
      ]
    },
    interviewQA: [
      { q: 'How does BGP EVPN automatically build Ingress Replication peer lists without static VTEP configuration?', a: 'B1-B2: Each switch advertises a Type-3 BGP route announcing which VXLAN segments it hosts. Senior Detail: When an L2VNI becomes active with `ingress-replication protocol bgp`, NX-OS originates an EVPN Type-3 IMET route carrying a PMSI Tunnel Attribute (Tunnel Type 6) with its VTEP IP and L2VNI. Remote leaves importing the matching Route Target automatically add that VTEP IP to their hardware replication list.', difficulty: 'Foundation' },
      { q: 'Why does Ingress Replication fail if an engineer forgets `evpn -> vni <id> l2` even though `member vni` is configured under `interface nve1`?', a: 'B1-B2: Without the `evpn` VNI stanza, NX-OS has no Route Distinguishers or Route Targets to exchange Type-3 routes in BGP. Senior Detail: `interface nve1` controls the data-plane tunnel, whereas `evpn -> vni <id> l2` supplies the RD and RT policies that let L2RIB export and import Type-2 and Type-3 routes via MP-BGP. Missing the `evpn` block breaks dynamic peer discovery.', difficulty: 'Intermediate' },
      { q: 'Where does the replication bandwidth penalty occur in Head-End Replication, and how does ECMP interact with it?', a: 'B1-B2: The source leaf has to send a separate copy to every destination switch, multiplying traffic on its uplinks. Senior Detail: For N remote VTEPs in an L2VNI, the ingress leaf generates N unicast VXLAN packets; each copy uses a distinct outer destination VTEP IP, so ECMP can spread copies across spines, yet the ingress leaf uplinks still carry N times the original BUM rate.', difficulty: 'Senior' },
      { q: 'What happens if Leaf-1 runs `ingress-replication protocol bgp` while Leaf-2 uses `mcast-group 239.1.1.10` for the same L2VNI?', a: 'B1-B2: Broadcasts break in one or both directions because the two switches use incompatible replication planes. Senior Detail: Leaf-2 may still advertise a Type-3 IMET route without IR Tunnel Type 6 (or only join `239.1.1.10` via PIM) while Leaf-1 never joins the PIM multicast tree. Consequently, Leaf-2 BUM frames encapsulated to `239.1.1.10` never reach Leaf-1, causing silent asymmetric BUM failure.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 7432 — Section 7.3 & PMSI Tunnel Attribute', url: REFS.rfc7432 }
    ]
  });

  // =========================================================================
  // 3. evpn5d2b-bum-multicast-underlay
  // =========================================================================
  addTopic(cisco, CAT, SUB_BUM, {
    id: 'evpn5d2b-bum-multicast-underlay',
    title: 'Underlay Multicast Replication: PIM ASM + Anycast-RP vs BiDir PIM & VTEP OIF Lists',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master underlay multicast BUM replication on Nexus 9000: compare PIM ASM with Anycast-RP against BiDir PIM, examine how spines maintain shared/source trees for per-L2VNI `mcast-group` addresses, and inspect hardware VTEP OIF lists.',
    tags: ['PIM ASM', 'BiDir PIM', 'Anycast-RP', 'mcast-group', 'Underlay Multicast', 'NX-OS'],
    overview: 'Underlay Multicast Replication offloads BUM fan-out from the ingress leaf ASIC to the IP fabric spines. The ingress VTEP encapsulates a single VXLAN packet whose **outer destination IP** is the L2VNI `mcast-group` (for example `239.1.1.10`), and the spine switches replicate that packet natively in hardware down to only the leaves with active `(*,G)` or `(S,G)` joins. Cisco Nexus 9000 supports two primary underlay multicast control planes: **PIM Sparse Mode (ASM)** with **Anycast-RP** on the spines, and **Bidirectional PIM (BiDir PIM)** (RFC 5015), which eliminates `(S,G)` source-tree state entirely.',
    keyConcepts: [
      { term: 'Per-L2VNI `mcast-group` Mapping & Tree Efficiency', detail: 'Mapping a unique underlay multicast group (e.g., `239.1.1.10`–`239.1.1.99`) per L2VNI ensures only VTEPs hosting that specific VLAN join the group. Reusing one `mcast-group` across 200 L2VNIs reduces PIM state at the cost of delivering unwanted BUM packets to leaves that must drop them on decap.' },
      { term: 'PIM ASM with Anycast-RP (MSDP or PIM Anycast)', detail: 'In PIM ASM, all spines share an **Anycast-RP** IP (`10.255.255.1/32`) and synchronize active sources via PIM Register/Anycast-RP (`ip pim anycast-rp`). Leaves build `(*,G)` trees to the nearest spine RP, and sources trigger `(S,G)` SPT switchovers—requiring both `(*,G)` and `(S,G)` hardware MFIB entries.' },
      { term: 'BiDir PIM (RFC 5015) Shared-Tree Only Architecture', detail: 'BiDir PIM removes PIM Register messages, MSDP/Anycast-RP source sync, and `(S,G)` state completely. All VTEPs send BUM traffic directly up the **shared `(*,G)` tree** toward the **Phantom RP** (or spine RP), where the Designated Forwarder (DF) election prevents loops and spines replicate down to interested leaves.' }
    ],
    architectureDetails: [
      { term: 'Spine Anycast-RP vs BiDir Phantom RP', title: 'Spine Anycast-RP vs BiDir Phantom RP', detail: 'In **PIM ASM**, spines run `ip pim anycast-rp 10.255.255.1 10.255.0.1` and `10.255.0.2` so any spine can process PIM Joins and Registers. In **BiDir PIM**, spines advertise an RP address not owned by any single loopback (a `/30` or `/29` **Phantom RP** subnet with distinct prefix lengths on primary/secondary spines) so if Spine-1 fails, IGP convergence automatically elects Spine-2 as the active DF/RP.' },
      { term: 'VTEP OIF Lists & vPC NVE Loopback Nuance', title: 'VTEP OIF Lists & vPC NVE Loopback Nuance', detail: 'On a vPC VTEP pair, both peers share the secondary NVE loopback IP as the VXLAN source. With PIM ASM, the spine RP sees the same source IP from two paths; using **Anycast-RP** and ECMP/RPF consistency ensures PIM Registers and `(S,G)` trees do not flap. On the leaves, `show ip mroute` shows `nve1` (or internal NVE OIF) only when the L2VNI is active.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never mix PIM ASM and BiDir PIM within the same `group-list` range across leaves and spines, and verify hardware platform limits: some Nexus 9300/9500 linecards or older FEX/leaf combinations have distinct `(S,G)` vs `(*,G)` MFIB scale ceilings. Also ensure `ip pim sparse-mode` is enabled on **every** underlay routed interface including the NVE source loopback (`loopback1`).' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Stage underlay multicast with a dedicated synthetic test `mcast-group 239.255.255.10` before assigning production L2VNIs. Keep `ip pim spt-threshold infinity` considerations documented for ASM, and retain a pre-change `checkpoint` across spines and leaves so reverting to `ingress-replication protocol bgp` on `member vni` takes seconds.' }
    ],
    cliConfigs: [
      {
        title: 'Spine PIM ASM Anycast-RP & Leaf L2VNI Multicast Config (Simulated evidence)',
        label: 'Spine PIM ASM Anycast-RP & Leaf L2VNI Multicast Config (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9500 Spine / 9300 Leaf) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! === SPINE-1 Underlay PIM ASM + Anycast-RP ===
feature pim
ip pim rp-address 10.255.255.1 group-list 239.1.1.0/24
ip pim anycast-rp 10.255.255.1 10.255.0.1
ip pim anycast-rp 10.255.255.1 10.255.0.2
interface loopback255
  ip address 10.255.255.1/32
  ip router ospf UNDERLAY area 0.0.0.0
  ip pim sparse-mode
!
! === LEAF-1 NVE L2VNI Multicast Binding ===
interface loopback1
  ip pim sparse-mode
interface nve1
  member vni 10110
    suppress-arp
    mcast-group 239.1.1.10`
      },
      {
        title: 'Verifying Spine/Leaf PIM Neighbors, RPF, BiDir DF & MFIB OIFs (Simulated evidence)',
        label: 'Verifying Spine/Leaf PIM Neighbors, RPF, BiDir DF & MFIB OIFs (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip pim neighbor
show ip pim rp
show ip mroute 239.1.1.10
show ip fib distribution multicast route group 239.1.1.10
show forwarding distribution multicast route group 239.1.1.10`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip pim neighbor` lists all leaf-spine point-to-point links up, `show ip pim rp` resolves `239.1.1.10` to `10.255.255.1`, and `show ip mroute 239.1.1.10` on the spine displays an active `(*, 239.1.1.10/32)` entry whose Outgoing Interface List (OIF) contains **only** the spine links leading to leaves hosting VLAN 110.',
    comparisonTable: {
      title: 'Underlay Multicast Models: PIM ASM (Anycast-RP) vs BiDir PIM (Phantom RP)',
      headers: ['Attribute', 'PIM ASM + Anycast-RP', 'BiDir PIM (RFC 5015 + Phantom RP)'],
      rows: [
        ['Multicast Tree Types', '(*,G) shared tree + (S,G) SPT switchover', '(*,G) shared tree only; zero (S,G) state'],
        ['Control-Plane Overhead', 'PIM Registers + Anycast-RP source sync', 'No Registers, no MSDP/Anycast-RP sync'],
        ['Hardware MFIB Scale', 'O(VTEPs x Groups) for (S,G) entries', 'O(Groups) only—scales to very large VTEP counts'],
        ['RP Redundancy Mechanism', 'Anycast-RP IP on all spines', 'Phantom RP subnet (/29 vs /30) + DF election'],
        ['Operational Familiarity', 'Standard enterprise multicast model', 'Requires DF election & Phantom RP subnet design']
      ]
    },
    troubleshooting: [
      {
        symptom: 'BUM traffic fails across leaves configured with `mcast-group 239.1.1.10` even though Type-2 unicast pings work',
        causes: [
          'Underlay leaf-spine routed links or NVE `loopback1` are missing `ip pim sparse-mode`.',
          'Anycast-RP configuration on spines lacks `ip pim anycast-rp` peering to partner spines, leaving `(S,G)` unknown on secondary spines.'
        ],
        resolution: [
          'Verify `show ip pim neighbor` across every leaf-to-spine uplink and confirm `ip pim sparse-mode` on `loopback1`.',
          'Run `show ip mroute 239.1.1.10` on every spine to confirm both `(*,G)` OIFs and `(S,G)` source registration are populated.'
        ]
      },
      {
        symptom: 'Leaf-1 receives `(*, 239.1.1.10)` traffic but drops decapsulated frames or never triggers an IGMP/PIM join',
        causes: [
          'VLAN 110 is shut down or has zero active access ports / SVI, so NVE keeps L2VNI 10110 `Down` and never joins `239.1.1.10`.',
          'PIM RPF check toward the RP (`10.255.255.1`) fails due to missing `/32` RP route or asymmetric underlay metric.'
        ],
        resolution: [
          'Check `show nve vni 10110` to confirm VNI state is `Up` and verify `show ip pim rpf 10.255.255.1`.',
          'Confirm `show ip mroute 239.1.1.10` lists `nve1` (or loopback decap) on the leaf with `Incoming interface` pointing toward the active spine.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing PIM ASM Anycast-RP vs BiDir PIM OIF Lists',
      objectives: ['Trace `(S,G)` and `(*,G)` state creation when an L2VNI becomes active', 'Validate spine OIF pruning when an L2VNI has no participating local ports on a leaf'],
      steps: [
        'Configure `mcast-group 239.1.1.10` for L2VNI 10110 on Leaf-1 and Leaf-2 while leaving Leaf-3 unconfigured for VLAN 110.',
        'Inspect `show ip mroute 239.1.1.10` on Spine-1 and Spine-2 and confirm the OIF contains interfaces toward Leaf-1 and Leaf-2 only, excluding Leaf-3.',
        'Contrast `(S,G)` entry counts under PIM ASM against `(*,G)`-only scaling math for a 100-leaf, 500-L2VNI fabric.'
      ]
    },
    interviewQA: [
      { q: 'Why must `ip pim sparse-mode` be enabled on the NVE `source-interface loopback` in an underlay multicast EVPN fabric?', a: 'B1-B2: The NVE tunnel sources and receives multicast VXLAN packets through that loopback, so PIM needs it active for RPF and source registration. Senior Detail: When a leaf encapsulates a BUM frame into `239.1.1.10`, the outer source IP is the NVE loopback. NX-OS PIM uses that loopback interface to register the `(S,G)` source with the RP and validate RPF/OIF bindings.', difficulty: 'Foundation' },
      { q: 'Why does BiDir PIM scale significantly better than PIM ASM in a large multi-tenant Nexus EVPN fabric?', a: 'B1-B2: BiDir PIM eliminates per-source `(S,G)` entries, saving hardware table space and control-plane chatter. Senior Detail: In a 100-leaf fabric with 500 L2VNIs, PIM ASM can create up to 50,000 `(S,G)` entries across spines plus PIM Register overhead. BiDir PIM uses only shared `(*,G)` trees—just 500 entries regardless of leaf count—without Registers or MSDP/Anycast-RP state.', difficulty: 'Intermediate' },
      { q: 'How does the Phantom RP technique provide sub-second RP failover in a BiDir PIM underlay?', a: 'B1-B2: Spines advertise overlapping subnet masks for a virtual RP IP so routing naturally picks the healthy spine. Senior Detail: No interface owns the exact Phantom RP IP (e.g., `10.255.254.2`). Spine-1 advertises `10.255.254.0/30` while Spine-2 advertises `10.255.254.0/29`. Longest-prefix match sends all BiDir traffic to Spine-1; if Spine-1 fails, IGP withdraws `/30` and traffic immediately fails over to `/29` on Spine-2.', difficulty: 'Senior' },
      { q: 'What happens if an L2VNI `mcast-group` is shared across 50 VLANs when only 5 leaves host VLAN 50?', a: 'B1-B2: Leaves without VLAN 50 still receive the multicast VXLAN packets and waste bandwidth dropping them. Senior Detail: Because underlay spines replicate purely on the outer `mcast-group` IP, every leaf hosting any of the 50 VLANs joins that shared group. Leaves without VLAN 50 receive the VXLAN packet, inspect the inner VNI 10050, fail local VNI lookup, and drop it—trading MFIB state savings for wasted underlay/leaf bandwidth.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 5015 — Bidirectional Protocol Independent Multicast (BIDIR-PIM)', url: REFS.rfc5015 }
    ]
  });

  // =========================================================================
  // 4. evpn5d2b-bum-ir-vs-mcast-selection
  // =========================================================================
  addTopic(cisco, CAT, SUB_BUM, {
    id: 'evpn5d2b-bum-ir-vs-mcast-selection',
    title: 'Ingress Replication vs Underlay Multicast Selection: Small/Medium vs BUM-Heavy Fabrics',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Build a quantitative architectural decision framework to select between Head-End Ingress Replication, PIM ASM, BiDir PIM, or Hybrid per-VNI replication across enterprise, cloud, and media/cluster data centers.',
    tags: ['Design Selection', 'Ingress Replication', 'Multicast', 'Capacity Math', 'EVPN', 'NX-OS'],
    overview: 'Choosing between **Ingress Replication (IR)** and **Underlay Multicast** is one of the highest-impact day-one architectural decisions in an EVPN-VXLAN fabric—and one of the hardest to change globally after production onboarding without a maintenance window. Because Cisco NX-OS allows configuring replication mode **per L2VNI** under `interface nve1`, architects do not face a rigid binary choice: small/medium enterprise fabrics often standardize on pure Ingress Replication for operational simplicity, whereas large or BUM-heavy fabrics (PXE farms, financial market data, L2 clustering, or >48 leaves) benefit from Underlay Multicast or a **hybrid per-VNI** policy.',
    keyConcepts: [
      { term: 'Operational Simplicity vs Replication Efficiency Trade-Off', detail: 'Ingress Replication removes PIM, Anycast-RP/Phantom-RP, and MFIB state from every spine and leaf—cutting troubleshooting surface area by half—while Underlay Multicast keeps leaf uplink bandwidth constant regardless of fan-out scale.' },
      { term: 'Hybrid Per-L2VNI Replication Strategy', detail: 'NX-OS supports `ingress-replication protocol bgp` on low-BUM application VNIs alongside `mcast-group <ip>` on high-fan-out or multicast-heavy VNIs (such as VDI/PXE provisioning or IP multicast application segments) on the same `nve1` interface.' },
      { term: 'ARP Suppression Effect on the Decision Curve', detail: 'With `suppress-arp` and IPv6 ND suppression enabled, routine enterprise unicast VLANs generate far fewer broadcasts—often allowing Ingress Replication to scale cleanly up to 32–64 VTEPs unless heavy application multicast or frequent unknown unicast exists.' }
    ],
    architectureDetails: [
      { term: 'Quantitative Fan-Out Capacity Check', title: 'Quantitative Fan-Out Capacity Check', detail: 'Calculate worst-case leaf uplink BUM egress as `BUM_Rate x (VTEPs_per_VNI - 1)`. For a 20-leaf fabric with 20 Mbps of sustained L2 multicast on an L2VNI, IR demands `20 x 19 = 380 Mbps` (~1.5% of a 25G uplink). In a 100-leaf fabric with a 500 Mbps video/telemetry multicast L2VNI, IR demands `500 x 99 = 49.5 Gbps`, saturating 25G uplinks and mandating underlay multicast.' },
      { term: 'Multi-Vendor & Cloud Underlay Constraints', title: 'Multi-Vendor & Cloud Underlay Constraints', detail: 'If the underlay spans third-party routers, WAN/DCI circuits without multicast, or Cloud/Multi-Site border gateways where PIM across sites is prohibited, **Ingress Replication** (or EVPN Multi-Site IR between sites + local multicast inside each pod) is mandatory.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never underestimate boot-storm or cluster-heartbeat BUM bursts when sizing IR fabrics: 500 VMs booting simultaneously via PXE/DHCP or an L2 clustering multicast keepalive storm on a 64-leaf IR fabric can cause microburst buffer exhaustion on the originating leaf even if average 5-minute utilization looks low.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Document per-L2VNI replication standards in the fabric IPAM/automation source of truth (`mcast-group` pool vs `IR-BGP` flag). If an IR L2VNI experiences uplink congestion, pre-allocate an underlay `239.x.x.x` range on the spines during initial build so switching that single L2VNI to `mcast-group` requires zero spine outage.' }
    ],
    cliConfigs: [
      {
        title: 'Hybrid Per-L2VNI Configuration: IR for Standard Apps, Multicast for Heavy BUM (Simulated evidence)',
        label: 'Hybrid Per-L2VNI Configuration: IR for Standard Apps, Multicast for Heavy BUM (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback1
  ! Standard low-BUM enterprise server L2VNI using Ingress Replication
  member vni 10110
    suppress-arp
    ingress-replication protocol bgp
  ! High-fan-out PXE / Multicast telemetry L2VNI using Underlay Multicast
  member vni 10220
    suppress-arp
    mcast-group 239.1.2.20`
      },
      {
        title: 'Auditing Per-VNI Replication Modes, BUM Rates & Underlay Utilization (Simulated evidence)',
        label: 'Auditing Per-VNI Replication Modes, BUM Rates & Underlay Utilization (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve vni
show nve vni 10110 counters
show nve vni 10220 counters
show interface ethernet1/49-52 counters brief`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve vni` confirms `10110` operates in `IR-BGP` mode while `10220` binds to `239.1.2.20` on the same `nve1` interface; `show nve vni 10220 counters` confirms single-copy multicast encap egress regardless of remote VTEP count.',
    comparisonTable: {
      title: 'Architectural Selection Matrix: Ingress Replication vs PIM ASM vs BiDir PIM',
      headers: ['Fabric Profile', 'Recommended Mode', 'Key Engineering Justification'],
      rows: [
        ['Small/Medium DC (<= 24 leaves, ARP suppressed)', 'Ingress Replication (Type-3)', 'Zero PIM/RP complexity; trivial fan-out cost on 25G/100G uplinks'],
        ['Medium/Large DC (32–96 leaves, low L2 multicast)', 'IR or PIM ASM Anycast-RP', 'IR works if VLANs stay pod-scoped; ASM wins if L2VNIs span all leaves'],
        ['Large/Hyper-Scale DC (100+ leaves, wide L2VNIs)', 'BiDir PIM or PIM ASM', 'Prevents 100x leaf uplink amplification; BiDir avoids (S,G) scale limits'],
        ['BUM-Heavy Workload (PXE, market data, L2 cluster)', 'Underlay Multicast (or Hybrid VNI)', 'Hardware spine replication prevents ingress leaf uplink microburst drops'],
        ['Multi-Vendor Underlay / Cloud / DCI Span', 'Ingress Replication', 'No cross-vendor PIM/RP state required across underlay or DCI']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Engineering team debates why `show nve vni` lists both `IR-BGP` and `239.1.2.20` on the same leaf and suspects a conflict',
        causes: [
          'Hybrid per-VNI replication was intentionally configured so standard VLANs use IR while multicast-heavy VLANs use `mcast-group`.',
          'Partial migration left half of a single VNI range on IR and half on multicast, causing operational confusion.'
        ],
        resolution: [
          'Verify every leaf hosting VNI `10110` uses `IR-BGP` and every leaf hosting VNI `10220` uses `239.1.2.20` consistently.',
          'Document the hybrid VNI policy in automation templates so no single L2VNI ever mixes modes across leaves.'
        ]
      },
      {
        symptom: 'IR-based fabric suffers brief packet loss on storage/compute uplinks whenever an L2 cluster node fails over',
        causes: [
          'Failover triggers bursty multicast/unknown-unicast floods across a wide L2VNI spanning 50+ VTEPs, multiplying egress bursts on the source leaf.',
          'Microbursts hit shared ASIC buffer thresholds on 25G leaf uplinks.'
        ],
        resolution: [
          'Inspect `show queuing interface ethernet1/49` and `show nve vni <vni> counters` to correlate drops with BUM spikes.',
          'Either restrict the L2VNI scope to fewer leaves, migrate that VNI to `mcast-group`, or upgrade leaf-spine uplinks to 100G.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Sizing & Validating a Hybrid IR + Multicast EVPN Policy',
      objectives: ['Configure hybrid IR and `mcast-group` L2VNIs on the same `nve1` interface', 'Compute exact uplink fan-out overhead for a 48-leaf fabric scenario'],
      steps: [
        'Configure L2VNI `10110` with `ingress-replication protocol bgp` and L2VNI `10220` with `mcast-group 239.1.2.20` on Leaf-1 and Leaf-2.',
        'Verify `show nve vni` and `show bgp l2vpn evpn route-type 3` to contrast Type-3 PTA attributes between the two VNIs.',
        'Calculate the source leaf uplink traffic for a 250 Mbps BUM stream across 48 VTEPs under IR vs Underlay Multicast.'
      ]
    },
    interviewQA: [
      { q: 'When is Head-End Ingress Replication the better architectural choice than Underlay Multicast in a Nexus EVPN fabric?', a: 'B1-B2: In small-to-medium fabrics or environments where keeping the underlay free of PIM complexity matters most. Senior Detail: For fabrics up to ~24–48 leaves with `suppress-arp` active and bounded L2VNI spans, IR eliminates PIM, Anycast-RP, and MFIB troubleshooting while imposing minimal overhead on 25G/100G uplinks.', difficulty: 'Foundation' },
      { q: 'Can a Cisco Nexus 9000 run Ingress Replication and Underlay Multicast simultaneously on the same VTEP?', a: 'B1-B2: Yes, as long as different L2VNIs use different modes consistently across all leaves. Senior Detail: Replication mode is configured per `member vni` under `interface nve1`. A fabric can safely run IR on low-BUM application VNIs and `mcast-group` on high-fan-out multicast VNIs, provided every leaf participating in a given VNI uses the exact same mode.', difficulty: 'Intermediate' },
      { q: 'How does ARP suppression change the crossover point between Ingress Replication and Underlay Multicast?', a: 'B1-B2: ARP suppression removes most broadcast traffic, allowing Ingress Replication to scale to larger fabrics safely. Senior Detail: Because ARP requests are the dominant source of enterprise L2 broadcasts, RFC 9161 local ARP replies slash baseline BUM rates by 80–95%, pushing the IR crossover point higher unless application multicast or unknown unicast dominates.', difficulty: 'Senior' },
      { q: 'Why do architects still configure underlay multicast on spines day-one even if they start with Ingress Replication on initial VNIs?', a: 'B1-B2: Adding PIM to live production spines later is risky, whereas leaving it ready lets individual VNIs switch smoothly. Senior Detail: Enabling `feature pim` and Anycast-RP/BiDir on greenfield spines takes minutes before production traffic lands, giving operators a non-disruptive escape hatch to move a noisy VNI to `mcast-group` later without touching spine control planes.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) VXLAN BGP EVPN Configuration Guide', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 8365 — A Network Virtualization Overlay Solution Using EVPN', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 5. evpn5d2b-bum-arp-suppression
  // =========================================================================
  addTopic(cisco, CAT, SUB_BUM, {
    id: 'evpn5d2b-bum-arp-suppression',
    title: 'RFC 9161 & NX-OS suppress-arp: ARP Suppression Cache vs Proxy ARP & TCAM Carve Nuance',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze RFC 9161 EVPN ARP/ND optimization and NX-OS `suppress-arp`: differentiate local ARP Suppression cache lookup from Proxy ARP, understand TCAM `arp-ether` carving requirements on older Cloud Scale SKUs, and trace local reply vs glean/flood fallback.',
    tags: ['RFC 9161', 'ARP Suppression', 'suppress-arp', 'TCAM', 'arp-ether', 'NX-OS'],
    overview: 'In large Layer 2 segments, ARP broadcasts are the primary driver of fabric-wide BUM traffic and host CPU interrupts. **RFC 9161** defines how EVPN VTEPs intercept incoming ARP Requests at the ingress leaf and answer them locally on behalf of remote endpoints using **EVPN Route Type 2 (MAC/IP Advertisement)** data stored in the hardware **ARP suppression cache**. On Cisco Nexus 9000, enabling `suppress-arp` under `member vni` intercepts ARP Requests in hardware, performs an L2VNI ARP cache lookup, and either generates an immediate **local ARP Reply** using the remote host’s true MAC address or falls back to gleaning/flooding only on a cache miss.',
    keyConcepts: [
      { term: 'ARP Suppression vs Traditional Proxy ARP', detail: 'Traditional **Proxy ARP** replies with the **router’s own MAC address** so traffic routes through the gateway. **RFC 9161 ARP Suppression** replies using the **destination host’s actual MAC address** (learned from EVPN Type-2 `MAC+IP`), preserving direct Layer 2 switching across the overlay.' },
      { term: 'Cache Hit (Local Reply) vs Cache Miss (Flood/Glean)', detail: 'When Host A sends an ARP Request for Host B (`10.10.10.20`), Leaf-1 intercepts it. On a cache hit, Leaf-1 sends a unicast ARP Reply to Host A (`10.10.10.20 is-at 0050.56ab.0020`) and drops the broadcast. On a cache miss, Leaf-1 floods the ARP Request across the L2VNI BUM plane; Host B’s reply updates Leaf-2’s ARP/HMM table, which advertises Type-2 `MAC+IP` to all leaves.' },
      { term: 'TCAM `arp-ether` Carve Nuance on Older EX / Gen1 SKUs', detail: 'To intercept ARP packets in hardware before flooding, Nexus 9000 uses an ingress ACL TCAM region (`arp-ether`). On older **Nexus 9300-EX** or first-generation Cloud Scale platforms (and certain earlier NX-OS profiles), the `arp-ether` TCAM region defaults to **0 slices** and must be explicitly carved (`hardware access-list tcam region arp-ether 256 double-wide`) with a reload; newer **FX/FX2/FX3/GX** SKUs pre-carve it by default.' }
    ],
    architectureDetails: [
      { term: 'ARP Suppression Cache Population Path', title: 'ARP Suppression Cache Population Path', detail: 'On Leaf-2, local host ARP/GARP frames trigger SVI **HMM / ARP gleaning** (`ip arp` / `fabric forwarding anycast-gateway-mac`) even for L2-only switches when an SVI exists—or L2 ARP snooping on pure L2VNI leaves. NX-OS pushes `{VNI, IP, MAC, Encap-VTEP}` into `l2route` and BGP EVPN Type-2 `MAC/IP`, which remote leaves install into `show ip arp suppression-cache`.' },
      { term: 'Gratuitous ARP (GARP) & Probe Handling', title: 'Gratuitous ARP (GARP) & Probe Handling', detail: 'RFC 9161 specifies special care for **GARPs** (Sender IP == Target IP) and **ARP Probes** (`Sender IP == 0.0.0.0` used for IPv4 ACD/Duplicate Address Detection). NX-OS does **not** suppress GARP announcements (they must update/invalidate stale neighbors) and handles `0.0.0.0` probes carefully so duplicate-IP detection still works across the fabric.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Attempting to configure `suppress-arp` on a Nexus 9300-EX whose `arp-ether` TCAM region is size `0` fails immediately with an error requiring TCAM re-carving and a switch reload (`copy running-config startup-config; reload`). Also, never enable `suppress-arp` if a subnet’s hosts have identical/cloned active-standby VIPs without GARP/probe validation.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Audit `show hardware access-list tcam region | include arp-ether` across all leaf models before scheduling an enablement window. Removing `no suppress-arp` under `member vni` immediately restores transparent BUM ARP flooding without tearing down existing Type-2 MAC forwarding.' }
    ],
    cliConfigs: [
      {
        title: 'Auditing TCAM arp-ether Region & Enabling suppress-arp (Simulated evidence)',
        label: 'Auditing TCAM arp-ether Region & Enabling suppress-arp (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-EX/FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Step 1: Check TCAM allocation before enabling suppress-arp (critical on EX/Gen1 SKUs)
show hardware access-list tcam region | include arp-ether
! On EX/Gen1 if size is 0 (requires reducing another unused region + reload):
! hardware access-list tcam region racl 256
! hardware access-list tcam region arp-ether 256 double-wide
!
! Step 2: Enable suppress-arp per L2VNI
interface nve1
  member vni 10110
    suppress-arp`
      },
      {
        title: 'Inspecting Hardware ARP Suppression Cache & Cache Hit/Miss Stats (Simulated evidence)',
        label: 'Inspecting Hardware ARP Suppression Cache & Cache Hit/Miss Stats (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip arp suppression-cache detail
show ip arp suppression-cache vlan 110
show ip arp suppression-cache statistics
show l2route evpn mac-ip all`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show hardware access-list tcam region | include arp-ether` reports non-zero double-wide allocation (`256`), `show ip arp suppression-cache vlan 110` displays local (`L`) and remote (`R`) entries mapping `10.10.10.20` to `0050.56ab.0020` via `10.255.0.12`, and `show ip arp suppression-cache statistics` increments `Local Proxy Replies` on ARP Requests without incrementing `Flooded`.',
    comparisonTable: {
      title: 'RFC 9161 ARP Suppression vs Traditional Proxy ARP vs Standard Flooding',
      headers: ['Mechanism', 'MAC Returned in ARP Reply', 'Forwarding Path', 'BUM Broadcast Reduction'],
      rows: [
        ['Standard L2 ARP Flooding', 'Target host replies directly with its MAC', 'Direct L2 switching', 'None — every ARP floods entire L2VNI'],
        ['Traditional Proxy ARP', 'Gateway replies with Router/SVI MAC', 'L3 routed through gateway', 'Reduces off-subnet ARP; alters L2 domain'],
        ['EVPN ARP Suppression (RFC 9161)', 'Leaf replies with Target Host true MAC', 'Direct L2 VXLAN switching', 'High — answers locally on cache hit']
      ]
    },
    troubleshooting: [
      {
        symptom: 'CLI rejects `suppress-arp` under `member vni 10110` with TCAM allocation error on a Nexus 9300-EX leaf',
        causes: [
          'The `arp-ether` TCAM region is carved to `0` on the EX/Gen1 hardware profile.',
          'Insufficient free TCAM slices exist to allocate `256 double-wide` without shrinking an unused region.'
        ],
        resolution: [
          'Inspect `show hardware access-list tcam region` to identify an unused region (e.g., `span`, `racl`, or `ing-ifacl`) to shrink.',
          'Carve `hardware access-list tcam region arp-ether 256 double-wide`, save config, and reload the leaf cleanly during a maintenance window.'
        ]
      },
      {
        symptom: 'ARP Requests still flood across VTEPs even though `suppress-arp` is configured and remote host is alive',
        causes: [
          'Remote host has not sent ARP/GARP since boot, so its IP is absent from Leaf-2 `ip arp` / `hmm` and never advertised in EVPN Type-2 `MAC+IP`.',
          'Remote L2VNI lacks an SVI or ARP gleaning mechanism, or `suppress-arp` was only enabled on one leaf.'
        ],
        resolution: [
          'Check `show ip arp suppression-cache vlan 110` and `show bgp l2vpn evpn route-type 2` on both leaves for `MAC+IP` entries.',
          'Verify SVI/Anycast Gateway or L2 ARP snooping state and confirm `suppress-arp` is consistently enabled across all leaves in L2VNI 10110.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Verifying RFC 9161 ARP Suppression Cache Hit vs Miss Behavior',
      objectives: ['Audit `arp-ether` TCAM readiness', 'Trace cache miss flooding into Type-2 MAC+IP population and subsequent local ARP reply'],
      steps: [
        'Run `show hardware access-list tcam region | include arp-ether` and confirm non-zero allocation.',
        'Clear or inspect `show ip arp suppression-cache vlan 110` before Host A (`10.10.10.11`) pings an uncached Host B (`10.10.10.22`).',
        'Observe the initial cache miss flood, Host B Type-2 `MAC+IP` arrival in `show ip arp suppression-cache detail`, and `Local Proxy Replies` incrementing on subsequent ARP requests from Host C.'
      ]
    },
    interviewQA: [
      { q: 'What is the difference between EVPN ARP Suppression (`suppress-arp`) and classic Router Proxy ARP?', a: 'B1-B2: Proxy ARP answers with the router MAC, while ARP Suppression answers with the actual target server MAC. Senior Detail: Traditional Proxy ARP tricks the sender into sending packets to the gateway router MAC so it can route them. RFC 9161 ARP Suppression acts purely on behalf of the L2 segment, returning the remote host true MAC learned via EVPN Type-2 so traffic stays L2-bridged.', difficulty: 'Foundation' },
      { q: 'Why do older Nexus 9300-EX switches require a TCAM carve and reload before enabling `suppress-arp`, whereas newer FX3 switches do not?', a: 'B1-B2: Older EX switches set the `arp-ether` TCAM space to zero by default, so hardware cannot trap ARP packets until resized. Senior Detail: Hardware ARP interception requires a double-wide ingress TCAM match (`arp-ether`). On Gen1/EX platforms NX-OS shipped with `arp-ether` at 0 slices to conserve TCAM; reallocating slices requires rebooting the ASIC pipeline, whereas FX/FX2/FX3/GX platforms pre-allocate it out of the box.', difficulty: 'Intermediate' },
      { q: 'Why must an EVPN VTEP NOT suppress Gratuitous ARP (GARP) frames even when `suppress-arp` is enabled?', a: 'B1-B2: GARPs announce a host moved or changed MAC, so every switch and neighbor needs to hear them. Senior Detail: A GARP (`Sender IP == Target IP`) is not a query; it is an unsolicited update used during vMotion, NIC failover, or HA VIP moves to overwrite stale ARP caches across the L2 domain. Suppressing GARPs would leave neighbors stuck sending traffic to the old MAC.', difficulty: 'Senior' },
      { q: 'If ARP Suppression cache lookup misses on Leaf-1, how does Leaf-1 eventually learn the remote host IP for future suppression?', a: 'B1-B2: Leaf-1 floods that first ARP Request, and the remote leaf learns the reply and advertises it over BGP EVPN. Senior Detail: On a cache miss, Leaf-1 forwards the ARP Request over the L2VNI BUM plane. When Host B replies on Leaf-2, Leaf-2 intercepts/gleans `{MAC, IP}` into HMM/L2RIB and originates an EVPN Type-2 MAC+IP route, populating Leaf-1 suppression cache for all subsequent queries.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring ARP Suppression', url: REFS.nxVxlanArpSupp104 },
      { label: 'RFC 9161 — Operational Aspects of Proxy ARP/ND in EVPN', url: REFS.rfc9161 }
    ]
  });

  // =========================================================================
  // 6. evpn5d2b-bum-ipv6-nd-suppression
  // =========================================================================
  addTopic(cisco, CAT, SUB_BUM, {
    id: 'evpn5d2b-bum-ipv6-nd-suppression',
    title: 'IPv6 Neighbor Discovery Suppression: NS/NA Caching, DAD & Silent-IPv6 Edge Cases',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Examine how EVPN suppresses IPv6 Neighbor Solicitation (NS) multicast traffic via RFC 9161 / NX-OS ND suppression, while preserving Duplicate Address Detection (DAD) and navigating multi-address/silent-IPv6 host edge cases.',
    tags: ['IPv6', 'ND Suppression', 'DAD', 'Solicited-Node Multicast', 'RFC 9161', 'NX-OS'],
    overview: 'IPv6 eliminates IPv4 broadcast completely, replacing ARP with **ICMPv6 Neighbor Discovery (ND, RFC 4861)** sent to **Solicited-Node Multicast** addresses (`ff02::1:ffxx:xxxx`, Ethernet MAC `33:33:ff:xx:xx:xx`). Because each Solicited-Node Multicast group maps to the overlay’s L2VNI BUM plane, un-suppressed IPv6 NS traffic still floods every leaf in the L2VNI unless MLD snooping or **ND Suppression** is active. Under NX-OS `suppress-arp` (which governs both IPv4 ARP and IPv6 ND suppression on EVPN L2VNIs alongside `ipv6 nd` / `fabric forwarding`), the ingress VTEP intercepts Neighbor Solicitations and replies locally with a **Neighbor Advertisement (NA)** from EVPN Type-2 `MAC+IPv6` bindings.',
    keyConcepts: [
      { term: 'Solicited-Node Multicast Interception (`ff02::1:ff00:0/104`)', detail: 'Every IPv6 address automatically subscribes to a Solicited-Node Multicast group formed from its last 24 bits. Without ND suppression, Neighbor Solicitations trigger L2 multicast flooding across the L2VNI BUM tree; ND suppression traps ICMPv6 Type 135 (NS) in TCAM and responds locally with ICMPv6 Type 136 (NA).' },
      { term: 'Duplicate Address Detection (DAD) NS Exception (`::` Source)', detail: 'During stateless or DHCPv6 address assignment, a host sends a **DAD Neighbor Solicitation** with **Source IP `::` (unspecified)** before owning the address. Per RFC 9161, if the VTEP already holds a valid remote Type-2 entry for that target IPv6 address from a different MAC, it can answer (or flood DAD) so the host detects the collision—never falsely suppressing valid DAD checks.' },
      { term: 'Multiple IPv6 Addresses & Link-Local / Privacy Addresses', detail: 'Unlike IPv4 hosts (typically 1 IP per NIC), a single IPv6 interface simultaneously holds a **Link-Local (`fe80::/10`)**, one or more **Global/ULA (`2001:db8::/32`)** addresses, and temporary **RFC 8981 privacy addresses**—expanding Type-2 MAC+IPv6 RIB scale and increasing the chance of un-learned silent secondary IPs.' }
    ],
    architectureDetails: [
      { term: 'NX-OS Hardware Trap & NA Construction', title: 'NX-OS Hardware Trap & NA Construction', detail: 'On Nexus 9000 Cloud Scale ASICs, enabling `suppress-arp` on the `member vni` programs the `arp-ether` / ND suppression TCAM to punt IPv6 NS packets (`ICMPv6 Type 135`) to the local suppression engine. On a cache hit for `2001:db8:10::20`, NX-OS generates a unicast Neighbor Advertisement (`Target=2001:db8:10::20, TLLAO=0050.56ab.0020`, `Override=0/Solicited=1`) back to the requester.' },
      { term: 'Router Solicitation / Advertisement & Link-Local Scope', title: 'Router Solicitation / Advertisement & Link-Local Scope', detail: 'Router Solicitations (`ff02::2`) and Anycast Gateway Router Advertisements (`fe80::` SVI link-local MAC) are handled by the leaf’s local Anycast Gateway SVI (`ipv6 address` + `fabric forwarding mode anycast-gateway`), keeping default-gateway discovery local to each leaf rather than crossing the VXLAN core.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Watch host **ND cache scale** and **privacy-extension churn**: servers rotating temporary IPv6 addresses daily multiply EVPN Type-2 routes and ARP/ND suppression table entries. Additionally, if an SVI lacks `ipv6 address` or `ipv6 nd` processing on pure L2VNI deployments without proper IPv6 gleaning, secondary IPv6 addresses remain silent in Type-2.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before activating dual-stack EVPN ND suppression on large Linux/Kubernetes clusters, benchmark `show bgp l2vpn evpn summary` route counts and `show ipv6 nd suppression-cache` entries; keep `no suppress-arp` or per-VNI isolation ready if privacy-extension churn spikes BGP control-plane CPU.' },
          'Precondition & Risk: Ensure consistent DAD/NS suppression and identical Anycast Gateway link-local/VIP addressing across leaves before enabling ND suppression.'
        ],
    cliConfigs: [
      {
        title: 'Dual-Stack SVI Anycast Gateway & NVE ND Suppression Config (Simulated evidence)',
        label: 'Dual-Stack SVI Anycast Gateway & NVE ND Suppression Config (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface Vlan110
  no shutdown
  vrf member TENANT_A
  ip address 10.10.10.1/24
  ipv6 address 2001:db8:10::1/64
  fabric forwarding mode anycast-gateway
!
interface nve1
  member vni 10110
    suppress-arp
    ingress-replication protocol bgp`
      },
      {
        title: 'Verifying IPv6 ND Suppression Cache, Type-2 MAC+IPv6 & DAD Entries (Simulated evidence)',
        label: 'Verifying IPv6 ND Suppression Cache, Type-2 MAC+IPv6 & DAD Entries (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ipv6 nd suppression-cache detail
show ipv6 nd suppression-cache vlan 110
show ipv6 nd suppression-cache statistics
show bgp l2vpn evpn route-type 2 | include 2001:db8`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ipv6 nd suppression-cache vlan 110` displays `2001:db8:10::20` mapped to `0050.56ab.0020` with remote VTEP `10.255.0.12`, `show bgp l2vpn evpn route-type 2` shows 128-bit IPv6 NLRI entries (`[2]:[0]:[0]:[48]:[0050.56ab.0020]:[128]:[2001:db8:10::20]`), and `show ipv6 nd suppression-cache statistics` increments local NA replies.',
    comparisonTable: {
      title: 'IPv4 ARP Suppression vs IPv6 ND Suppression Mechanics',
      headers: ['Dimension', 'IPv4 ARP Suppression', 'IPv6 ND Suppression'],
      rows: [
        ['Intercepted Frame', 'Ethernet `0x0806` ARP Broadcast (`ff:ff:ff:ff:ff:ff`)', 'ICMPv6 Type 135 NS (`33:33:ff:xx:xx:xx`)'],
        ['Local Reply Frame', 'Unicast ARP Reply with target MAC', 'Unicast ICMPv6 Type 136 NA with TLLAO MAC'],
        ['Duplicate Detection', 'ARP Probe (`Sender IP = 0.0.0.0`)', 'DAD NS (`Source IP = ::`)'],
        ['Addresses per Host NIC', 'Typically 1 IPv4 address', 'Link-local + Global + SLAAC/Privacy (3–6+ IPs)'],
        ['EVPN Type-2 IP Length', '32-bit IPv4 (`[32]:[10.10.10.20]`)', '128-bit IPv6 (`[128]:[2001:db8:10::20]`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'IPv4 ARP suppression works on VLAN 110, but IPv6 Neighbor Solicitations still miss and fail for a newly added secondary IPv6 VIP',
        causes: [
          'Secondary IPv6 address was added silently inside the guest OS without emitting an unsolicited NA or DAD NS.',
          'Type-2 `MAC+IPv6` route was never originated by the remote leaf, or `ipv6` SVI / ND snooping is missing on the remote leaf.'
        ],
        resolution: [
          'Inspect `show ipv6 nd suppression-cache vlan 110` and `show ipv6 neighbor vlan 110` on the remote leaf where the host resides.',
          'Verify the host sends DAD/unsolicited NA on VIP assignment (or trigger an outbound NS/ping from the VIP) so HMM/L2RIB generates the Type-2 `MAC+IPv6` route.'
        ]
      },
      {
        symptom: 'Host fails IPv6 DAD (`Tentative` state hangs or flags false duplicate) after live VM migration',
        causes: [
          'Old leaf still holds the stale `MAC+IPv6` Type-2 entry while the VM re-runs DAD from the new leaf with the same MAC, or another leaf answers DAD falsely if MAC comparison fails.',
          'Stale Neighbor Cache entry remained in HMM during rapid vMotion before mobility sequence updated.'
        ],
        resolution: [
          'Check `show bgp l2vpn evpn route-type 2` for duplicate paths with different sequence numbers (`seq:`).',
          'Confirm both leaves run uniform NX-OS 10.4(x) ND suppression and verify the VM emits an unsolicited NA upon port move so mobility clears the old VTEP binding.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing IPv6 Solicited-Node Multicast & DAD Under ND Suppression',
      objectives: ['Inspect 128-bit EVPN Type-2 IPv6 NLRI encoding', 'Differentiate normal NS local replies from DAD (`::` source) handling'],
      steps: [
        'Enable dual-stack Anycast Gateway (`2001:db8:10::1/64`) and `suppress-arp` on VLAN 110 / L2VNI 10110.',
        'Assign `2001:db8:10::11` on Host A (Leaf-1) and `2001:db8:10::22` on Host B (Leaf-2) and inspect `show ipv6 nd suppression-cache detail`.',
        'Examine `show bgp l2vpn evpn route-type 2` to verify the `[128]:[2001:db8:10::22]` NLRI and watch `show ipv6 nd suppression-cache statistics` during Host A->B ping.'
      ]
    },
    interviewQA: [
      { q: 'Why does IPv6 Neighbor Discovery still generate BUM flooding in an EVPN fabric even though IPv6 has no broadcast?', a: 'B1-B2: Neighbor Solicitations use Solicited-Node Multicast, which VXLAN treats as L2 BUM traffic across the L2VNI. Senior Detail: IPv6 NS targets `ff02::1:ffxx:xxxx`, mapped to Ethernet multicast `33:33:ff:xx:xx:xx`. Without ND suppression or MLD snooping across NVE, every NS floods across the L2VNI BUM replication list just like an IPv4 ARP broadcast.', difficulty: 'Foundation' },
      { q: 'What is a DAD Neighbor Solicitation, and why must ND suppression handle it differently from a normal NS?', a: 'B1-B2: DAD uses source `::` to test if an IP is already taken; suppressing it blindly could hide an IP conflict. Senior Detail: RFC 4861 DAD sends an NS with source `::` before claiming an address. Under RFC 9161, if the suppression cache shows that IP already belongs to a **different** MAC, the VTEP responds (or allows DAD to fail); if it matches the same MAC during mobility, it must not block the host from bringing up its address.', difficulty: 'Intermediate' },
      { q: 'Why do dual-stack or IPv6-heavy servers place significantly higher scale pressure on EVPN Type-2 tables than IPv4-only servers?', a: 'B1-B2: Each IPv6 interface carries multiple addresses, creating multiple EVPN Type-2 routes for a single MAC. Senior Detail: A single server NIC commonly holds a link-local address, a primary global/ULA address, SLAAC/privacy addresses, and container/pod IPs—each generating a separate EVPN Type-2 `MAC+IPv6` route in BGP, L2RIB, and the ND suppression cache.', difficulty: 'Senior' },
      { q: 'How does NX-OS differentiate Neighbor Discovery for the Anycast Gateway vs Neighbor Discovery for another VM in the same subnet?', a: 'B1-B2: Requests for the Anycast Gateway IP are answered directly by the local leaf SVI, while requests for remote VMs hit the ND suppression cache. Senior Detail: Every leaf owns the Anycast Gateway `fe80::` / `2001:db8:10::1` IP and shared `anycast-gateway-mac`, so NS targeting the gateway terminates locally in the leaf SVI; NS targeting a remote VM (`2001:db8:10::20`) is intercepted by `suppress-arp` ND logic using Type-2 routes.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring ARP Suppression', url: REFS.nxVxlanArpSupp104 },
      { label: 'RFC 9161 — Operational Aspects of Proxy ARP/ND in EVPN', url: REFS.rfc9161 },
      { label: 'RFC 4861 — Neighbor Discovery for IP version 6 (IPv6)', url: REFS.rfc4861 }
    ]
  });

  // =========================================================================
  // 7. evpn5d2b-bum-control-vs-data-learning
  // =========================================================================
  addTopic(cisco, CAT, SUB_BUM, {
    id: 'evpn5d2b-bum-control-vs-data-learning',
    title: 'Control vs Data Learning Separation: Local MAC, Remote EVPN MAC, ARP/HMM, Suppression & BGP Tables',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Demystify the five distinct forwarding and control-plane tables inside a Cisco Nexus 9000 EVPN VTEP—local MAC, L2RIB remote EVPN MAC, ARP/HMM host table, ARP suppression cache, and BGP EVPN RIB—and trace how each updates during learning and aging.',
    tags: ['L2RIB', 'HMM', 'MAC Table', 'ARP Cache', 'BGP EVPN', 'NX-OS'],
    overview: 'One of the most frequent sources of misdiagnosis in EVPN-VXLAN troubleshooting is treating "the MAC table" and "the ARP table" as a single flat database. Inside **Cisco NX-OS**, an EVPN VTEP maintains **five distinct, loosely coupled tables** across hardware and software daemons: (1) the **Local L2FM MAC Address Table**, (2) the **L2RIB (`l2route`) Topology/EVPN Table**, (3) the **BGP L2VPN EVPN Table**, (4) the **Local ARP / Host Mobility Manager (HMM) Table**, and (5) the **ARP Suppression Cache**. Understanding which daemon owns each table—and in which direction updates flow—lets you pinpoint control-plane vs data-plane breakages in seconds.',
    keyConcepts: [
      { term: 'Data-Plane Local Learning vs Control-Plane Remote Learning', detail: 'On local Ethernet access ports, **L2FM (Layer 2 Forwarding Manager)** still learns source MACs in the **data plane** (`show mac address-table local`). On the `nve1` overlay side, NX-OS **disables data-plane source MAC learning** (`host-reachability protocol bgp`); remote MACs enter hardware strictly from **BGP EVPN -> L2RIB -> L2FM** (`show mac address-table` pointing to `nve1`).' },
      { term: 'HMM (Host Mobility Manager) & Local SVI ARP Table', detail: '**HMM** tracks locally attached Layer 3 host `/32` and `/128` reachability learned via the SVI ARP/ND table (`show ip arp`, `show hmm`). HMM feeds local `MAC+IP` bindings to L2RIB (to advertise Type-2 `MAC+IP` into BGP) and installs local host `/32` routes into the VRF **URIB/FIB** for Symmetric IRB.' },
      { term: 'L2RIB (`l2route`) as the Central Arbiter', detail: '**L2RIB** sits between local data/host managers (`L2FM`, `HMM`) and **BGP EVPN**. It deduplicates local vs remote paths, tracks **sequence numbers** for mobility, programs remote MACs into `L2FM` / NVE hardware, and pushes `MAC+IP` entries into the **ARP suppression cache**.' }
    ],
    architectureDetails: [
      { term: 'End-to-End Local-to-Remote Publication Pipeline', title: 'End-to-End Local-to-Remote Publication Pipeline', detail: '1) Host A sends an ARP on `Eth1/1` (VLAN 110). 2) ASIC learns `MAC-A` on `Eth1/1` in **L2FM** and punts ARP to **SVI ARP/HMM**. 3) **L2FM** notifies **L2RIB** of `{VLAN 110, MAC-A}`; **HMM** notifies **L2RIB** of `{VLAN 110, MAC-A, IP-A}`. 4) **L2RIB** instructs **BGP** to originate Type-2 (`MAC-only` or `MAC+IP`). 5) Remote Leaf-2 **BGP** imports Type-2 -> **L2RIB** -> **L2FM** (installs `MAC-A -> nve1 (peer 10.255.0.11)`), **ARP Suppression Cache**, and **URIB** (`/32` via L3VNI if IRB enabled).' },
      { term: 'Independent Aging Timers (Why Tables Drift)', title: 'Independent Aging Timers (Why Tables Drift)', detail: 'Local L2FM MAC aging defaults to **1800 seconds** (configurable, often lowered to match or stay below ARP aging), whereas NX-OS SVI ARP aging defaults to **1500 seconds** (`ip arp timeout`, with HMM proactive refresh). If a silent host stops transmitting L2 frames while ARP stays alive—or vice versa—the MAC-only and MAC+IP tables can age out asynchronously.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never assume clearing `clear mac address-table dynamic` clears BGP EVPN routes on remote peers immediately if HMM/ARP still holds the IP, or that clearing `clear ip arp` deletes the local L2 MAC entry. Each table must be audited independently during stale-entry troubleshooting.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Always capture all five views (`show mac address-table`, `show ip arp`, `show hmm`, `show l2route evpn mac-ip all`, `show bgp l2vpn evpn`) before clearing dynamic entries or modifying `mac-address-table aging-time` / `ip arp timeout` timers.' }
    ],
    cliConfigs: [
      {
        title: 'Inspecting All 5 Learning Tables on a Nexus 9000 Leaf (Simulated evidence)',
        label: 'Inspecting All 5 Learning Tables on a Nexus 9000 Leaf (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! 1. Local & Remote MAC Table (L2FM)
show mac address-table vlan 110
! 2. SVI ARP & Host Mobility Manager (HMM)
show ip arp vlan 110
show hmm ip route vrf TENANT_A
! 3. L2RIB (L2route) Arbiter State
show l2route evpn mac all
show l2route evpn mac-ip all
! 4. ARP Suppression Cache & 5. BGP EVPN RIB
show ip arp suppression-cache vlan 110
show bgp l2vpn evpn route-type 2`
      },
      {
        title: 'Aligning MAC Aging vs ARP Aging & Verifying L2FM Hardware Sync (Simulated evidence)',
        label: 'Aligning MAC Aging vs ARP Aging & Verifying L2FM Hardware Sync (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show mac address-table aging-time
show running-config interface Vlan110 | include arp
show system internal l2fm l2dbg macdb vlan 110
show forwarding distribution l2-routing mac-ip`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show mac address-table vlan 110` shows local ports (`Eth1/1`) vs remote overlay (`nve1(10.255.0.12)`), `show l2route evpn mac-ip all` displays `Prod: BGP` for remote hosts and `Prod: HMM` / `Local` for attached hosts, and `show bgp l2vpn evpn route-type 2` matches the exact L2VNI/L3VNI labels installed in hardware.',
    comparisonTable: {
      title: 'The Five Control & Data-Plane Tables in a Cisco NX-OS EVPN VTEP',
      headers: ['Table / Daemon', 'Primary CLI Command', 'Owner / Producer', 'Primary Role in EVPN'],
      rows: [
        ['Local MAC Table (L2FM)', '`show mac address-table local`', 'Data-plane ASIC learning on access ports', 'Drives local L2 switching & notifies L2RIB of new local MACs'],
        ['Remote MAC Table (L2FM)', '`show mac address-table` (`nve1`)', 'L2RIB -> L2FM (from BGP Type-2)', 'Hardware NVE encapsulation target (MAC -> Remote VTEP IP)'],
        ['ARP / HMM Table', '`show ip arp` / `show hmm`', 'SVI ARP/ND gleaning & HMM', 'Populates local `/32` URIB host routes & feeds Type-2 MAC+IP'],
        ['L2RIB (`l2route`)', '`show l2route evpn mac-ip all`', 'L2FM + HMM + BGP EVPN', 'Central arbiter resolving local vs remote best path & sequence #'],
        ['ARP Suppression Cache', '`show ip arp suppression-cache`', 'L2RIB -> NVE/ARP Suppression', 'Answers local ARP/ND queries without flooding L2VNI']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Host MAC appears in `show bgp l2vpn evpn route-type 2` on Leaf-1, yet `show mac address-table vlan 110` on Leaf-1 lacks the remote MAC',
        causes: [
          'BGP imported the route, but Route Target or VNI mapping between `evpn` and `vlan 110` (`vn-segment`) is broken, blocking L2RIB-to-L2FM installation.',
          'Underlay next-hop (`10.255.0.12`) is missing from `show nve peers` or unreachable in the default VRF RIB.'
        ],
        resolution: [
          'Inspect `show l2route evpn mac all` and `show l2route evpn mac-ip all` to check if the entry stalled between BGP and L2RIB (`Prod: BGP` vs `Invalid`).',
          'Confirm `show nve peers` lists `10.255.0.12` as `Up` and verify `vlan 110 -> vn-segment 10110` matches the Type-2 route L2VNI.'
        ]
      },
      {
        symptom: 'Host appears in `show mac address-table` on Leaf-2 (`Eth1/5`) and remote leaves can ping it at L2, but L3 Symmetric IRB fails',
        causes: [
          'Host sent L2 frames (populating L2FM -> Type-2 MAC-only) without sending ARP/IP traffic toward the SVI, so HMM never learned the `/32` IP.',
          'Type-2 MAC+IP route is absent from BGP EVPN, leaving remote leaves without a `/32` host route in the tenant VRF URIB.'
        ],
        resolution: [
          'Check `show ip arp vlan 110` and `show hmm ip route vrf TENANT_A` on Leaf-2 to see if the host IP is registered.',
          'Trigger an ARP/ICMP request from the SVI (`ping <host-ip> vrf TENANT_A`) to populate HMM and originate the Type-2 MAC+IP route.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing One Host Onboarding Event Across All 5 NX-OS Tables',
      objectives: ['Map exact data flow from L2FM/HMM through L2RIB into BGP EVPN', 'Distinguish MAC-only vs MAC+IP Type-2 entries in `l2route`'],
      steps: [
        'Connect a quiet host on Leaf-1 VLAN 110 that sends a single non-IP Ethernet frame; inspect `show mac address-table`, `show l2route evpn mac all`, and `show bgp l2vpn evpn route-type 2`.',
        'Observe that only a Type-2 MAC-only route exists and `show ip arp suppression-cache` has no IP entry for that host.',
        'Generate an ARP Request from the host and watch `show ip arp`, `show hmm`, `show l2route evpn mac-ip all`, and Leaf-2 `show ip arp suppression-cache` populate in sequence.'
      ]
    },
    interviewQA: [
      { q: 'Why is data-plane MAC learning disabled on the VXLAN `nve1` overlay interface when `host-reachability protocol bgp` is configured?', a: 'B1-B2: Remote MACs are learned from BGP EVPN control-plane updates rather than decapsulated data packets. Senior Detail: Disabling data-plane learning over NVE tunnels prevents classic flood-and-learn loops, enables immediate remote VTEP convergence via BGP Type-2 updates, and ensures L2RIB maintains authoritative mobility sequence numbers.', difficulty: 'Foundation' },
      { q: 'What is the specific role of L2RIB (`l2route`) inside Cisco NX-OS EVPN?', a: 'B1-B2: L2RIB acts as the central broker connecting local MAC/ARP learning to BGP EVPN. Senior Detail: L2FM (L2 MACs) and HMM (SVI ARP/ND host IPs) never speak BGP directly. They publish local endpoints to L2RIB, which assigns/increments EVPN mobility sequence numbers, arbitrates local vs remote winners, feeds BGP EVPN for advertisement, and programs winning remote entries back into L2FM and ARP suppression.', difficulty: 'Intermediate' },
      { q: 'How can a host be present in `show mac address-table` on every leaf while still missing from the ARP suppression cache and L3 VRF routing table?', a: 'B1-B2: If the host only sent Layer 2 frames without ARP or IP packets to the gateway, only a MAC-only Type-2 route exists. Senior Detail: L2FM learns the source MAC and triggers a Type-2 MAC-only route (`IP Length = 0`). Without an ARP/ND exchange or SVI gleaning, HMM never learns the host IP, so neither `MAC+IP` Type-2 nor `/32` VRF URIB routes are created.', difficulty: 'Senior' },
      { q: 'During troubleshooting, you see a remote MAC+IP in `show bgp l2vpn evpn route-type 2` on Leaf-1, but it is missing from `show ip route vrf TENANT_A`. Which table boundary failed?', a: 'B1-B2: Either the L3VNI Route Target import failed or the Type-2 route lacked the L3VNI Extended Community / Router MAC. Senior Detail: A Type-2 `MAC+IP` route populates the L3 VRF URIB **only** when it carries both the L2VNI label and the L3VNI label plus the originating VTEP **Router MAC** Extended Community, and the L3VNI RT matches `vrf context TENANT_A` import policy.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) VXLAN BGP EVPN Configuration Guide', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 7432 — Section 7.2 MAC/IP Advertisement Route', url: REFS.rfc7432 }
    ]
  });

  // =========================================================================
  // 8. evpn5d2b-bum-vm-mobility-sequence
  // =========================================================================
  addTopic(cisco, CAT, SUB_BUM, {
    id: 'evpn5d2b-bum-vm-mobility-sequence',
    title: 'VMware vMotion & Live Endpoint Mobility: GARP/RARP Triggers, HMM, L2RIB & Sequence Increment',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace the packet-by-packet and daemon-by-daemon control-plane sequence during live VM migration (vMotion/KVM live-migrate) across Nexus 9000 leaves, focusing on RARP/GARP triggers, MAC Mobility Extended Community sequence increments, and fast convergence.',
    tags: ['VM Mobility', 'vMotion', 'MAC Mobility', 'Sequence Number', 'GARP', 'RARP', 'NX-OS'],
    overview: 'When a virtual machine live-migrates (e.g., **VMware vMotion**, **Hyper-V Live Migration**, or **KVM/OpenStack**) from ESXi Host 1 on **Leaf-1** to ESXi Host 2 on **Leaf-2**, its MAC and IP addresses remain unchanged—only its physical attachment VTEP moves. In traditional STP/L2 networks, hypervisors send a **Reverse ARP (RARP)** or **Gratuitous ARP (GARP)** so switches update CAM tables. In **BGP EVPN**, **RFC 7432 Section 15** solves stale-vs-new path arbitration across asynchronous BGP updates using the **MAC Mobility Extended Community** (`0x0600`, carrying a 32-bit **Sequence Number**). Whichever Type-2 route carries the **highest sequence number** wins fabric-wide.',
    keyConcepts: [
      { term: 'Hypervisor RARP / GARP / Unsolicited NA Triggers', detail: 'Upon vMotion cutover on ESXi, the vSwitch emits a **RARP** broadcast (`0x8035`, `Sender MAC = Target MAC = VM MAC`) and/or **GARP** (`0x0806`) on the destination port. RARP updates **L2FM** immediately (even for silent L2 guests), while GARP updates both **L2FM** and **HMM/ARP**.' },
      { term: 'MAC Mobility Extended Community (`seq: N -> N+1`)', detail: 'When Leaf-2 learns `MAC-VM` locally while already holding a remote Type-2 route for `MAC-VM` with `seq: 0` (from Leaf-1), **L2RIB** increments the sequence number to `seq: 1` and instructs BGP to advertise the updated Type-2 route with `ENCAP:VXLAN` and `MAC Mobility: Seq 1`.' },
      { term: 'Old Leaf Withdrawal & Remote VTEP Convergence', detail: 'When Leaf-1 receives the `seq: 1` Type-2 update from Leaf-2 via the Spine RR, Leaf-1 recognizes a higher-sequence local/remote move, removes `MAC-VM` from its local L2FM/HMM tables (or sends an ARP probe if dual-attached), and **withdraws** its `seq: 0` Type-2 route. Leaf-3 immediately switches forwarding from Leaf-1 to Leaf-2.' }
    ],
    architectureDetails: [
      { term: 'Step-by-Step vMotion Control-Plane Timeline', title: 'Step-by-Step vMotion Control-Plane Timeline', detail: '1) VM pauses memory copy on Leaf-1 and resumes on Leaf-2. 2) ESXi vSwitch sends **RARP** (and guest OS/NSX sends **GARP/NA**) into Leaf-2 `Eth1/10`. 3) Leaf-2 **L2FM** learns `MAC-VM` locally; **HMM** learns `IP-VM` from GARP. 4) Leaf-2 **L2RIB** compares against cached remote entry from Leaf-1 (`seq: 0`), detects local move, and bumps sequence to **`seq: 1`**. 5) Leaf-2 **BGP** floods Type-2 (`seq: 1`) to Spine RR -> all leaves. 6) Leaf-1 processes `seq: 1`, deletes local `MAC-VM` / `IP-VM` (`HMM` withdraws local `/32`), and withdraws its old Type-2. 7) Traffic resumes seamlessly via Leaf-2 in sub-second time.' },
      { term: 'Sticky MAC (`Sticky bit = 1`) vs Dynamic Mobility', title: 'Sticky MAC (`Sticky bit = 1`) vs Dynamic Mobility', detail: 'RFC 7432 defines bit 0 of the MAC Mobility flags byte as the **Sticky bit** (`Static MAC`). Static MACs configured via `mac address-table static` advertise `Sticky = 1` (`seq: 0`) and **suppress mobility** so a dynamic port cannot steal a statically pinned service MAC.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'If the hypervisor is configured to suppress RARP/GARP notifications (`Net.NotifySwitch = 0` on ESXi), **Leaf-2 will not learn the VM immediately after migration** if the VM is silent or waiting on inbound TCP traffic—causing a multi-second to multi-minute traffic blackhole until the VM transmits a packet.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before live-migrating critical workloads, verify ESXi `Notify Switches = Yes` on all vSwitch/dVS port groups, confirm `show l2route evpn mac-ip` shows clean `seq` increments on a test VM migration, and preserve vMotion back to the source cluster host as the immediate operational rollback.' },
          'Precondition & Risk: Synchronize NTP clocks across leaves and avoid unbundled active/active VM teaming without LACP/ESI, which can trigger NX-OS duplicate-MAC freeze.'
        ],
    cliConfigs: [
      {
        title: 'Tracing EVPN MAC Mobility Sequence Numbers & L2RIB Move Logs (Simulated evidence)',
        label: 'Tracing EVPN MAC Mobility Sequence Numbers & L2RIB Move Logs (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Inspect MAC Mobility Extended Community (Seq number) before and after vMotion
show bgp l2vpn evpn route-type 2 detail | include "MAC Mobility|Route Distinguisher|Path"
show l2route evpn mac all | include 0050.56ab
show l2route evpn mac-ip all | include 0050.56ab
show l2route evpn fl-history`
      },
      {
        title: 'Monitoring HMM & L2FM Mobility Events During Live Migration (Simulated evidence)',
        label: 'Monitoring HMM & L2FM Mobility Events During Live Migration (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show system internal l2fm event-history mac-move
show hmm internal event-history host-move
show logging logfile | include "L2FM|L2RIB|HMM"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Immediately after vMotion from Leaf-1 to Leaf-2, `show bgp l2vpn evpn route-type 2 detail` on Leaf-2 and Leaf-3 shows `Extcommunity: ENCAP:8 MAC Mobility:0:1` (sequence incremented from `0` to `1`), `show l2route evpn mac all` displays `Seq: 1` pointing to `Eth1/10` on Leaf-2 and `10.255.0.12` on Leaf-3, and Leaf-1 withdraws its old local route.',
    comparisonTable: {
      title: 'Hypervisor Migration Triggers & NX-OS Table Reaction',
      headers: ['Frame Sent by Hypervisor / Guest', 'EtherType / Protocol', 'Updates Leaf-2 L2FM?', 'Updates Leaf-2 HMM / ARP?', 'Triggers Type-2 Sequence Bump?'],
      rows: [
        ['Reverse ARP (RARP)', '`0x8035` broadcast', 'Yes', 'No (no IP payload)', 'Yes (`MAC-only` seq++)'],
        ['Gratuitous ARP (GARP)', '`0x0806` broadcast', 'Yes', 'Yes (updates IPv4 ARP)', 'Yes (`MAC+IP` seq++)'],
        ['Unsolicited IPv6 NA', 'ICMPv6 Type 136 (`ff02::1`)', 'Yes', 'Yes (updates IPv6 ND)', 'Yes (`MAC+IPv6` seq++)'],
        ['Silent VM (`Notify Switches=No`)', 'None until guest TX', 'Delayed until TX', 'Delayed until TX/ARP', 'Delayed — causes post-move drop']
      ]
    },
    troubleshooting: [
      {
        symptom: 'VM loses network connectivity for 15–120 seconds right after vMotion even though `show bgp l2vpn evpn` is healthy',
        causes: [
          'ESXi port group has `Notify Switches` disabled, so no RARP/GARP frame triggers Leaf-2 L2FM learning on cutover.',
          'VM uses a custom MAC/IP pair that only sent RARP (MAC-only) while remote L3 traffic needed `MAC+IP` HMM update before Leaf-1 deleted `/32`.'
        ],
        resolution: [
          'Verify ESXi vSwitch / Distributed Switch security & teaming policy has `Notify Switches = Yes`.',
          'Run `show l2route evpn mac-ip all` on Leaf-1 and Leaf-2 immediately post-move to confirm both `MAC` and `IP` moved with `Seq: N+1`.'
        ]
      },
      {
        symptom: 'Leaf-1 still forwards L3 routed traffic locally to the migrated VM port after vMotion to Leaf-2',
        causes: [
          'VM sent RARP (moving L2 MAC) without GARP, leaving stale local ARP/HMM `/32` on Leaf-1 until HMM ARP probe times out.',
          'Type-2 `seq: 1` update was blocked or dropped by a BGP route-map or missing L3VNI RT import.'
        ],
        resolution: [
          'Check `show hmm ip route vrf TENANT_A` and `show ip arp <vm-ip>` on Leaf-1 to see if HMM still owns the local `/32`.',
          'Ensure `show bgp l2vpn evpn route-type 2` shows `MAC+IP` with `Seq: N+1` accepted on Leaf-1 and that HMM probes/clears stale entries promptly.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Capturing a Live MAC Mobility Sequence Increment (`Seq 0 -> 1`)',
      objectives: ['Observe L2FM, HMM, L2RIB, and BGP EVPN interactions during simulated VM migration', 'Verify old-VTEP withdrawal and remote VTEP path switchover'],
      steps: [
        'Attach test host (`MAC 0050.56ab.0099`, `10.10.10.99`) to Leaf-1 `Eth1/5` and confirm `Seq: 0` in `show l2route evpn mac-ip all` across Leaf-1, Leaf-2, and Leaf-3.',
        'Disconnect from Leaf-1, connect the same MAC/IP to Leaf-2 `Eth1/6`, and send one GARP frame.',
        'Inspect `show bgp l2vpn evpn route-type 2 detail` on Leaf-3 to confirm `MAC Mobility: Seq 1` points to Leaf-2 (`10.255.0.12`) and Leaf-1 no longer advertises `Seq 0`.'
      ]
    },
    interviewQA: [
      { q: 'Why does BGP EVPN need a MAC Mobility Sequence Number instead of relying solely on BGP timestamps or IGP metrics?', a: 'B1-B2: Route Reflectors and BGP paths converge at different speeds, so a sequence number guarantees every switch picks the newest location. Senior Detail: When a VM moves from Leaf-1 to Leaf-2, Leaf-3 might briefly hold both advertisements through different RRs. Standard BGP tie-breakers (AS_PATH, Router-ID) would randomly pick the older location. RFC 7432 MAC Mobility Sequence Number (`N+1`) deterministically overrides older paths fabric-wide.', difficulty: 'Foundation' },
      { q: 'What is the difference between RARP and GARP during an ESXi vMotion event in an EVPN fabric?', a: 'B1-B2: RARP updates the MAC location immediately, while GARP updates both the MAC and IP bindings. Senior Detail: ESXi sends a RARP frame carrying only the VM MAC (`0x8035`), which updates Leaf-2 L2FM and triggers a `MAC-only` Type-2 sequence bump. If an IP/L3 move is also needed (to refresh HMM `/32` and the ARP suppression cache), a GARP or IP packet is required so `MAC+IP` Type-2 increments as well.', difficulty: 'Intermediate' },
      { q: 'What does `Seq: 0` vs `Sticky = 1` mean in the EVPN MAC Mobility Extended Community?', a: 'B1-B2: `Seq: 0` is a normal initial dynamic learning event, whereas `Sticky = 1` locks a static MAC so it cannot move dynamically. Senior Detail: Every newly learned dynamic MAC starts at sequence 0 (`Flags: 0x00, Seq: 0`) and increments per migration. Setting `Sticky = 1` (`Flags: 0x01`) for static MACs instructs remote VTEPs never to preempt that MAC even if learned dynamically elsewhere.', difficulty: 'Senior' },
      { q: 'How does Leaf-1 know to remove its old local `/32` HMM entry when a VM migrates to Leaf-2?', a: 'B1-B2: Leaf-1 receives the higher-sequence Type-2 update from Leaf-2, triggering local MAC deletion and an HMM ARP probe/cleanup. Senior Detail: Upon receiving `Seq: N+1` from Leaf-2, L2RIB on Leaf-1 deletes the local MAC from L2FM and signals HMM; HMM sends a targeted unicast ARP probe on the old port (which fails because the VM is gone) and immediately withdraws the local `/32` host route.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7432 — Section 15 MAC Mobility & Section 7.7 Extended Community', url: REFS.rfc7432 },
      { label: 'Cisco NX-OS 10.4(x) VXLAN BGP EVPN Configuration Guide', url: REFS.nxVxlanEvpn104 }
    ]
  });

  // =========================================================================
  // 9. evpn5d2b-bum-duplicate-detection
  // =========================================================================
  addTopic(cisco, CAT, SUB_BUM, {
    id: 'evpn5d2b-bum-duplicate-detection',
    title: 'Duplicate MAC/IP Detection vs Normal Mobility: Hold-Down / Freeze Timers & Non-Freeze Triggers',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Distinguish legitimate live host migration from active-active MAC/IP flapping loops in NX-OS EVPN, examine default duplicate-detection thresholds (`5 moves in 180s`), and explain why not every mobility sequence bump triggers duplicate freeze.',
    tags: ['Duplicate Detection', 'MAC Freeze', 'Hold-Down', 'L2RIB', 'EVPN', 'NX-OS'],
    overview: 'While EVPN MAC Mobility allows a VM to move cleanly between leaves, a misconfigured active-active server bond, an accidental static MAC clone, or a downstream Layer 2 loop causes the **same MAC or IP** to bounce rapidly back and forth across two VTEPs (`Leaf-1 -> Leaf-2 -> Leaf-1 -> Leaf-2`). Left unchecked, these oscillations would bump the EVPN sequence number infinitely and saturate BGP control planes fabric-wide. To prevent control-plane meltdown, **RFC 7432** and **Cisco NX-OS** implement **Duplicate MAC/IP Detection** inside `l2route` (L2RIB): if a MAC or IP moves more than a configured threshold within a detection window (by default **5 moves within 180 seconds**), NX-OS freezes the duplicate entry for a hold-down period (default **30 seconds**; after **3 freezes**, permanently frozen until manual clear).',
    keyConcepts: [
      { term: 'Threshold & Freeze State Machine (`5 moves / 180s -> 30s freeze`)', detail: 'On Cisco NX-OS, `evpn` duplicate detection defaults to **5 moves in 180 seconds** (`duplicate-mac-detect` / `duplicate-ip-detect`). Once breached, L2RIB logs `%L2RIB-2-L2RIB_DUPLICATE_MAC`, **stops advertising** new local moves for **30 seconds** (hold-down), and after **3 consecutive freeze cycles** locks the MAC/IP **permanently frozen** until an operator runs `clear l2route evpn duplicate-mac`.' },
      { term: 'Why Normal Mobility & Asymmetric Triggers Do Not Freeze', detail: 'A single vMotion (`1 move`), a planned failback (`2 moves`), or even a brief dual-path migration stays well below 5 moves in 180 seconds. Furthermore, **internal local-port moves within the same leaf** (or same vPC pair sharing an Anycast VTEP) do **not** increment the EVPN VTEP-to-VTEP mobility counter—only cross-VTEP EVPN sequence bumps count toward EVPN duplicate detection.' },
      { term: 'Separate MAC vs IP Duplicate Detection', detail: 'NX-OS tracks **Duplicate MAC** (same MAC flapping across VTEPs) separately from **Duplicate IP** (two *different* MACs claiming the same IP address across the fabric—e.g., an IP conflict between two servers!). Duplicate IP detection uses HMM/L2RIB ARP probing before freezing.' }
    ],
    architectureDetails: [
      { term: 'What Happens to Data Traffic During Freeze?', title: 'What Happens to Data Traffic During Freeze?', detail: 'When Leaf-1 freezes a local MAC (`Frozen: Yes`), L2RIB stops originating Type-2 updates for that MAC to BGP EVPN while retaining the last valid local or remote state—or blackholing local conflict updates—protecting the rest of the fabric’s Spine RRs and unaffected VTEPs from BGP update storms.' },
      { term: 'Why Certain Mobility Events Never Trigger Freeze', title: 'Why Certain Mobility Events Never Trigger Freeze', detail: '1) **Same-leaf / same-vPC moves**: Switching `Eth1/1 -> Eth1/2` on Leaf-1 (or moving between vPC Peer A and Peer B sharing the same Anycast VTEP IP) updates local L2FM/vPC CFS without changing the originating VTEP IP in BGP, so EVPN `seq` never bumps. 2) **Slow moves (>180s apart)**: Hourly or multi-minute cluster shifts age out of the 180-second sliding window. 3) **ARP-only refresh from the current VTEP**: Re-learning the same IP+MAC on the same VTEP resets timers without moving VTEPs.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never globally disable duplicate detection (`no duplicate-detection` / raising thresholds to extremes) just to silence alerts caused by a broken ESXi active-active `Route Based on Originating Virtual Port` port-group without LACP! Silencing duplicate detection turns a local server NIC misconfiguration into a fabric-wide BGP EVPN CPU storm.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Fix the underlying Layer 2 loop or NIC teaming mismatch first, verify `show l2route evpn duplicate-mac` is empty (or run `clear l2route evpn duplicate-mac mac <addr>` / `clear l2route evpn duplicate-ip` only after isolating the rogue port), and keep default `5 moves / 180s` timers intact unless vendor-validated automation requires tuning.' }
    ],
    cliConfigs: [
      {
        title: 'Auditing Duplicate MAC & Duplicate IP Freeze States in L2RIB (Simulated evidence)',
        label: 'Auditing Duplicate MAC & Duplicate IP Freeze States in L2RIB (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show l2route evpn duplicate-mac
show l2route evpn duplicate-ip
show l2route evpn duplicate-detect
show logging logfile | include DUPLICATE`
      },
      {
        title: 'Tuning Duplicate-Detection Timers & Clearing Frozen Entries Post-Fix (Simulated evidence)',
        label: 'Tuning Duplicate-Detection Timers & Clearing Frozen Entries Post-Fix (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Inspect or tune under L2RIB / EVPN (defaults: 5 moves in 180s, freeze 30s)
l2route evpn duplicate-mac-detect-timer 180
l2route evpn duplicate-mac-detect-max-moves 5
!
! ONLY after fixing the rogue NIC bond / L2 loop:
clear l2route evpn duplicate-mac all
clear l2route evpn duplicate-ip all`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): During an active-active NIC misconfiguration across two non-vPC leaves, `show l2route evpn duplicate-mac` displays the offending MAC with `MoveCount: 5`, `FreezeState: Frozen`, and `FreezeCount: 1` (or `Permanent` after 3 freezes); after fixing the NIC bond and clearing, the list returns empty and `show l2route evpn mac all` stabilizes at a single sequence number.',
    comparisonTable: {
      title: 'Mobility Scenarios: EVPN Sequence Increment vs Duplicate Freeze Behavior',
      headers: ['Scenario', 'Changes VTEP IP in EVPN?', 'Increments Type-2 `Seq`?', 'Can Trigger Duplicate Freeze?'],
      rows: [
        ['Live vMotion Leaf-1 -> Leaf-2', 'Yes (`VTEP-1 -> VTEP-2`)', 'Yes (`Seq + 1`)', 'No (1 move < 5 moves/180s)'],
        ['Port Move on Same Leaf (`Eth1/1 -> Eth1/2`)', 'No (same VTEP IP)', 'No', 'No (local L2FM move only)'],
        ['Failover Between vPC Peer A & Peer B', 'No (shared Anycast VTEP)', 'No', 'No (vPC CFS sync only)'],
        ['Unbonded ESXi Active-Active Across 2 Leaves', 'Yes (oscillates rapidly)', 'Yes (rapid `Seq` bumps)', 'Yes (freezes at 5 moves/180s)'],
        ['Two Servers Claiming Same IP (`MAC-A` vs `MAC-B`)', 'Either same or different VTEP', 'Different MACs, same IP', 'Yes (triggers Duplicate IP freeze)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A server becomes completely unreachable after 3 intermittent flapping episodes, and `show l2route evpn duplicate-mac` shows `Permanent Freeze`',
        causes: [
          'Server NIC team or KVM bridge bounced a MAC across two leaves >5 times in 180 seconds, exhausting all 3 temporary 30-second freeze cycles.',
          'Operations fixed the server bond later, but NX-OS keeps a permanently frozen MAC suppressed until manually cleared.'
        ],
        resolution: [
          'Verify the physical NIC bond / vPC state is stable with zero L2 loops (`show mac address-table notification mac-move`).',
          'Clear the permanent freeze with `clear l2route evpn duplicate-mac mac <mac>` and verify fresh Type-2 advertisement.'
        ]
      },
      {
        symptom: '`%L2RIB-2-L2RIB_DUPLICATE_IP` alert fires even though no VM moved and all MACs are unique',
        causes: [
          'Two distinct hosts (different MAC addresses) were statically assigned the same IPv4/IPv6 address—or an HA cluster VIP failed over without proper GARP / VRRP virtual MAC isolation.',
          'A cloned VM template booted with a duplicate static IP.'
        ],
        resolution: [
          'Run `show l2route evpn duplicate-ip` and `show bgp l2vpn evpn route-type 2 | include <ip>` to identify both conflicting MAC addresses and their hosting leaves.',
          'Shut down or re-IP the duplicate host interface, then clear the duplicate-ip hold-down.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Differentiating Benign vMotion vs Duplicate-MAC Permanent Freeze',
      objectives: ['Observe non-freezing local/vPC moves vs cross-VTEP flap freeze', 'Practice safe post-remediation recovery from `Permanent Freeze`'],
      steps: [
        'Simulate 2 slow moves (Wait > 10s, or 1 round-trip `Leaf-1 -> Leaf-2 -> Leaf-1`) and verify `show l2route evpn duplicate-mac` remains empty.',
        'Simulate 6 rapid cross-leaf flaps within 60 seconds for MAC `0050.56ab.0077` and observe `show l2route evpn duplicate-mac` enter `Frozen` (30s hold-down).',
        'Verify that fixing the flap and running `clear l2route evpn duplicate-mac` restores normal Type-2 propagation.'
      ]
    },
    interviewQA: [
      { q: 'Why does EVPN Duplicate MAC Detection exist, and what are its default NX-OS thresholds?', a: 'B1-B2: It stops a looping or misconfigured host from flooding the whole BGP EVPN fabric with endless route updates. Senior Detail: By default in NX-OS L2RIB, if a MAC moves between VTEPs **5 times within 180 seconds**, it is frozen for a **30-second** hold-down timer. After **3 consecutive freezes**, NX-OS permanently freezes the MAC until an operator clears it manually.', difficulty: 'Foundation' },
      { q: 'Why does moving a host from `Eth1/1` to `Eth1/2` on the same Leaf (or between two vPC peers) NOT trigger EVPN duplicate MAC freeze?', a: 'B1-B2: The VTEP IP never changes, so BGP EVPN never sees a cross-switch route move. Senior Detail: EVPN duplicate detection tracks changes in the originating **VTEP IP** across Type-2 advertisements. Local port moves on one leaf or between vPC peers sharing an Anycast VTEP IP are handled locally by L2FM/vPC CFS without incrementing the EVPN mobility sequence.', difficulty: 'Intermediate' },
      { q: 'How does Duplicate IP Detection differ from Duplicate MAC Detection in NX-OS EVPN?', a: 'B1-B2: Duplicate MAC sees one MAC jumping between switches, while Duplicate IP sees two different MACs claiming the same IP address. Senior Detail: Duplicate MAC catches L2 loops or unbonded active-active NICs moving one MAC across VTEPs. Duplicate IP catches IP address conflicts (`IP-X` advertised with `MAC-A` and `MAC-B`) and triggers HMM/L2RIB probing before freezing the conflicting IP binding.', difficulty: 'Senior' },
      { q: 'Why is simply disabling duplicate-MAC detection (`max-moves 1000`) a dangerous workaround for ESXi teaming alerts?', a: 'B1-B2: Disabling the safety brake allows a broken NIC team to hammer BGP Spine Route Reflectors endlessly. Senior Detail: Unbonded active-active NICs or downstream L2 loops flip the originating VTEP on every outbound frame, causing continuous Type-2 withdrawals and sequence bumps across every leaf in the fabric—driving high BGP/L2RIB CPU and risking fabric-wide control-plane instability.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) VXLAN BGP EVPN Configuration Guide', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 7432 — Section 15.1 Duplicate MAC Detection', url: REFS.rfc7432 }
    ]
  });

  // =========================================================================
  // 10. evpn5d2b-bum-stale-silent-hosts
  // =========================================================================
  addTopic(cisco, CAT, SUB_BUM, {
    id: 'evpn5d2b-bum-stale-silent-hosts',
    title: 'Stale Remote MAC/ARP Entries, MAC vs IP Disagreement & Silent Hosts Behind Anycast GW',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose why MAC-only and MAC+IP EVPN advertisements diverge across aging cycles, how stale remote entries survive silent failovers, and why passive/silent hosts behind an Anycast Gateway experience asymmetric blackholing.',
    tags: ['Silent Host', 'Stale MAC', 'Stale ARP', 'Anycast Gateway', 'Aging', 'NX-OS'],
    overview: 'In a distributed **Anycast Gateway** EVPN fabric, every leaf shares the same SVI IP and virtual gateway MAC (`fabric forwarding anycast-gateway-mac`). Because routing is distributed, **Leaf-1** can only route traffic to a host behind **Leaf-2** if Leaf-2 knows both the host’s MAC and IP and has advertised them via EVPN Type-2. Two subtle failure modes arise in production: (1) **MAC vs IP Advertisement Disagreement**, where L2FM ages out a MAC before ARP/HMM ages out the IP (or vice versa), and (2) **Silent Hosts**—appliances, standby firewalls, or IPMI/BMC ports that rarely transmit packets—whose bindings vanish from Leaf-2 before Leaf-1 finishes trying to reach them.',
    keyConcepts: [
      { term: 'Why MAC and IP Advertisements Can Disagree', detail: 'In NX-OS, **L2FM MAC aging** (e.g., 1800s) is driven by Layer 2 source frames, while **ARP/HMM aging** (default 1500s) is refreshed by active unicast ARP probes before expiration. If a host responds only to local SVI ARP probes without sending regular data frames—or moves silently without GARP—a leaf can hold a valid ARP entry without L2FM MAC state, or a valid L2 MAC without HMM IP state.' },
      { term: 'Silent Host Behind Anycast Gateway Problem', detail: 'Suppose a passive backup appliance on Leaf-2 never talks first. After Leaf-2 reboots or its ARP/MAC timers expire, Leaf-2 has **no local MAC and no local `/32` HMM route**. When an external client on Border Leaf-3 sends routed IP traffic toward `10.10.10.50`, Border Leaf-3 looks up `10.10.10.50/32` in VRF `TENANT_A`, hits only the `/24` aggregate prefix (`10.10.10.0/24`), and either drops the packet or routes it to a random leaf that must **glean/ARP locally**!' },
      { term: 'HMM Proactive ARP Refresh & Sub-Subnet Gleaning', detail: 'To keep active hosts alive, NX-OS SVI ARP sends unicast refresh probes before `ip arp timeout` expires. For silent hosts missing from `/32` EVPN Type-2, when routed traffic hits an Anycast Gateway SVI on a leaf carrying `10.10.10.0/24`, that leaf triggers an **ARP Request** for `10.10.10.50` across the L2VNI—waking the silent host on Leaf-2 if BUM replication works.' }
    ],
    architectureDetails: [
      { term: 'Route-Type 5 Subnet Summary vs Type-2 `/32` Routing', title: 'Route-Type 5 Subnet Summary vs Type-2 `/32` Routing', detail: 'When Border Leaf-3 advertises an external default route and Leaf-1/Leaf-2 advertise **Type-5 `10.10.10.0/24`** (via `redistribute direct`), inbound traffic from the WAN lands on a leaf holding `10.10.10.0/24` locally. If `10.10.10.50` is silent and unknown, that leaf drops the first packet to CPU glean, originates an **ARP Broadcast** across the L2VNI BUM tree, and waits for Leaf-2’s silent host to answer.' },
      { term: 'Stale Entry Survival After Unclean Disconnect', title: 'Stale Entry Survival After Unclean Disconnect', detail: 'If a server on Leaf-1 is powered off behind a downstream blade switch (so `Eth1/1` on Leaf-1 stays physically **UP**), Leaf-1 does not withdraw `MAC-A` / `IP-A` immediately; remote leaves keep forwarding to Leaf-1 for up to 1500–1800 seconds until HMM ARP refresh fails 3 times and withdraws the Type-2 route.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never advertise `/24` Anycast SVI prefixes via Type-5 **only** from a subset of leaves that do not participate in the L2VNI BUM domain—if an inbound routed packet for a silent host hits a leaf that cannot flood an ARP Request into L2VNI 10110, **the silent host can never be woken up** and stays permanently blackholed!' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Tune `mac address-table aging-time` and `ip arp timeout` consistently across all leaves (typically keeping `ip arp timeout` <= MAC aging, e.g., `1500s` ARP vs `1800s` MAC, or using `arp-refresh` probes), and configure periodic low-rate keepalive pings or BFD from silent appliances if sub-second reachability after reboot is mandatory.' },
          'Rollback: Clear only the scoped stale host entry (`clear ip arp` / MAC refresh) or revert NVE ARP-suppression timers to defaults without flushing healthy tenant tables.'
        ],
    cliConfigs: [
      {
        title: 'Diagnosing Silent Host & Stale Type-2 MAC vs IP Disagreement (Simulated evidence)',
        label: 'Diagnosing Silent Host & Stale Type-2 MAC vs IP Disagreement (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Compare L2 MAC vs SVI ARP vs HMM vs BGP Type-2 for a suspected silent/stale host
show mac address-table address 0050.56ab.0050
show ip arp 10.10.10.50
show hmm ip route vrf TENANT_A 10.10.10.50/32
show bgp l2vpn evpn route-type 2 | include 10.10.10.50`
      },
      {
        title: 'Tuning ARP Timeout & Verifying SVI Glean / Broadcast Reachability (Simulated evidence)',
        label: 'Tuning ARP Timeout & Verifying SVI Glean / Broadcast Reachability (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface Vlan110
  vrf member TENANT_A
  ip address 10.10.10.1/24
  ip arp timeout 1500
  fabric forwarding mode anycast-gateway
!
! Trigger immediate glean / wake-up verification from leaf SVI
ping 10.10.10.50 vrf TENANT_A count 3`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On an active host, `show mac address-table`, `show ip arp`, and `show hmm ip route` agree on interface and age; for a silent host before gleaning, `show hmm ip route` returns no `/32` until `ping 10.10.10.50 vrf TENANT_A` triggers an L2VNI ARP broadcast that populates L2FM, HMM, and Type-2 `MAC+IP` fabric-wide.',
    comparisonTable: {
      title: 'MAC vs IP Table Divergence & Silent-Host Failure Scenarios',
      headers: ['Observed State on Owning Leaf', 'Why It Happened', 'Impact on Remote Leaves'],
      rows: [
        ['MAC present in L2FM, IP missing in HMM', 'Host uses L2-only traffic or aged ARP without probe', 'L2 switching works; L3 IRB hits `/24` glean'],
        ['IP present in HMM, MAC aged in L2FM', 'Aggressive MAC aging < ARP timeout on quiet L3 host', 'Remote L3 traffic arrives at leaf, triggers unknown-unicast flood'],
        ['Stale MAC+IP kept after host unplugged', 'Intermediate blade switch keeps leaf port UP', 'Remote traffic hairpins to old leaf until ARP probe fails'],
        ['Both MAC & IP absent (Silent Host)', 'Host never spoke since reboot or timer expiry', 'Needs `/24` Type-5 glean ARP flood over BUM to wake']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly booted passive storage target (`10.10.10.50`) behind Leaf-2 is unreachable from external WAN via Border Leaf-3 until someone pings it from Leaf-2',
        causes: [
          'Target is a silent host with zero outbound frames, so Leaf-2 never learned its MAC/IP or advertised a Type-2 `/32` route.',
          'Border Leaf-3 only holds external routes and lacks SVI `Vlan110`, or Leaf-1/Leaf-2 did not advertise Type-5 `10.10.10.0/24` with a working glean path.'
        ],
        resolution: [
          'Ensure `redistribute direct` exports `10.10.10.0/24` as EVPN Type-5 from leaves hosting `Vlan110` so Border Leaf-3 forwards unknown `/24` packets to a leaf with L2VNI `10110` SVI.',
          'Confirm BUM replication (`IR` or `mcast-group`) is operational so the leaf’s glean ARP Request reaches the silent host on Leaf-2.'
        ]
      },
      {
        symptom: 'Host moved behind a blade switch still pulls traffic to old Leaf-1 for 20+ minutes',
        causes: [
          'Downstream blade switch kept Leaf-1 port `UP`, preventing link-down Type-2 withdrawal.',
          'Migrated host remained silent behind Leaf-2 (no GARP/RARP sent through the blade switch), so Leaf-1 kept its stale ARP/MAC entry until timeout.'
        ],
        resolution: [
          'Verify `show ip arp 10.10.10.50` age and `show mac address-table` on Leaf-1.',
          'Lower `ip arp timeout` (e.g., 300–900s where appropriate) and enable GARP/RARP propagation on the blade switch / hypervisor.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Reproducing Silent-Host Gleaning vs Stale-Timer Asymmetry',
      objectives: ['Observe Type-5 `/24` fallback gleaning waking a silent host', 'Demonstrate how mismatched MAC vs ARP aging creates temporary L2/L3 split'],
      steps: [
        'Configure a passive host (`10.10.10.50`) on Leaf-2 that responds to ARP/ICMP only without initiating traffic; clear its entries on Leaf-2.',
        'Confirm `show bgp l2vpn evpn route-type 2` has zero `/32` route for `10.10.10.50`, while `route-type 5` advertises `10.10.10.0/24`.',
        'Send a routed packet from a remote VRF client through Border Leaf-3 -> Leaf-1, capture the ARP glean over BUM, and observe Leaf-2 advertising Type-2 `10.10.10.50/32`.'
      ]
    },
    interviewQA: [
      { q: 'What is a "silent host" in an EVPN-VXLAN Anycast Gateway fabric, and why is it harder to reach than in a classic L2 network?', a: 'B1-B2: A silent host never sends packets on its own, so the switch cannot learn its MAC or advertise its `/32` IP route in BGP EVPN. Senior Detail: In classic L2, an inbound routed packet hits the single central SVI router, which immediately broadcasts an ARP in the VLAN. In distributed EVPN, if external traffic lands on a Border Leaf that lacks the L2VNI SVI, there is no `/32` Type-2 route unless a leaf hosting the subnet `/24` (via Type-5) receives the packet and triggers an L2VNI ARP glean.', difficulty: 'Foundation' },
      { q: 'Why should `mac address-table aging-time` generally be equal to or slightly longer than `ip arp timeout` on NX-OS EVPN leaves?', a: 'B1-B2: If the MAC ages out before ARP, the switch forgets which port owns the host even though it still advertises the IP. Senior Detail: When `MAC aging < ARP timeout`, L2FM flushes the MAC while HMM still holds the `/32` ARP entry. Incoming routed traffic from remote leaves then lands on that leaf and must be flooded as unknown unicast rather than switched cleanly.', difficulty: 'Intermediate' },
      { q: 'Why does unplugging a server behind an intermediate blade switch delay EVPN convergence compared to direct ToR attachment?', a: 'B1-B2: The Nexus leaf port stays physically up, so NX-OS does not immediately flush the MAC and withdraw the BGP route. Senior Detail: Direct-attached server link-down triggers instant L2FM flush and Type-2 withdrawal. Behind an intermediate switch, Leaf-1 sees link-up and relies on ARP/MAC aging timers (or a higher-sequence Type-2 from the new location) before clearing the stale binding.', difficulty: 'Senior' },
      { q: 'How does advertising the subnet summary (`10.10.10.0/24`) as EVPN Type-5 solve silent-host reachability from Border Leaves?', a: 'B1-B2: It gives the Border Leaf a fallback path to send unknown-destination packets to a leaf that can ARP for the silent host. Senior Detail: When leaves hosting VLAN 110 export `10.10.10.0/24` via Type-5, Border Leaf-3 routes packets for unlearned `10.10.10.50` over the L3VNI to Leaf-1/Leaf-2. That leaf’s SVI sees no `/32` match, triggers an ARP Request across the L2VNI BUM plane, wakes the silent host on Leaf-2, and installs the Type-2 `/32` route.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) VXLAN BGP EVPN Configuration Guide', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 9161 — Operational Aspects of Proxy ARP/ND in EVPN', url: REFS.rfc9161 }
    ]
  });

  // =========================================================================
  // 11. evpn5d2b-bum-unknown-unicast-policies
  // =========================================================================
  addTopic(cisco, CAT, SUB_BUM, {
    id: 'evpn5d2b-bum-unknown-unicast-policies',
    title: 'Unknown Unicast Behavior in EVPN vs Silent-Host Blackholing When ARP Succeeds',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze unknown unicast forwarding vs suppression policies (`l2vpn evpn` / `suppress-unknown-unicast`) across EVPN fabrics, and solve the classic paradox where ARP succeeds via suppression or proxy while Layer 2 unicast traffic blackholes.',
    tags: ['Unknown Unicast', 'Flooding', 'Suppression', 'Silent Host', 'Blackhole', 'NX-OS'],
    overview: 'In a pure control-plane EVPN fabric, architects sometimes ask: *"If BGP EVPN learns all MACs in the control plane, shouldn’t we disable unknown unicast flooding completely to lock down the fabric?"* Enabling unknown unicast suppression (`suppress unknown-unicast` or dropping unknown unicast on L2VNIs) sounds attractive for security, yet it creates a notorious production trap: **even when ARP succeeds, silent or aged-MAC destinations can silently blackhole!** Understanding exactly when NX-OS floods unknown unicast across the L2VNI versus when it drops it is essential before altering default EVPN unknown-unicast policies.',
    keyConcepts: [
      { term: 'Default NX-OS Unknown Unicast Flooding on L2VNIs', detail: 'By default on Cisco Nexus 9000 EVPN, when an ingress leaf receives an L2 frame whose destination MAC is missing from L2FM (unknown unicast), it floods that frame locally in the VLAN **and** replicates it across the L2VNI BUM plane (`mcast-group` or `IR-BGP`) so silent or aged hosts can still be reached.' },
      { term: 'Unknown Unicast Suppression Risk (`ARP Succeeds, Data Drops!`)', detail: 'Consider a leaf where **ARP suppression** or **HMM** still caches `{IP-B, MAC-B}` (or `MAC-B` just aged out of L2FM on Leaf-2 while remaining in the ARP table). Host A on Leaf-1 gets an immediate local ARP reply (`MAC-B`) from Leaf-1’s suppression cache, then transmits unicast IP frames to `MAC-B`. If `MAC-B` is absent from Leaf-1’s L2FM table and **unknown unicast flooding is suppressed**, Leaf-1 **drops every data packet** even though ARP succeeded!' },
      { term: 'Asymmetric Timing Between L2FM Flush and Type-2 Withdrawal', detail: 'During transient link flaps, MAC aging mismatches (`MAC aging < ARP timeout`), or static/custom MAC setups where ARP responds using an SVI/VIP while application frames target a secondary MAC, dropping unknown unicast breaks connectivity without triggering any ICMP or ARP error.' }
    ],
    architectureDetails: [
      { term: 'Why Unknown Unicast Happens in Control-Plane EVPN', title: 'Why Unknown Unicast Happens in Control-Plane EVPN', detail: '1) **L2-only silent listeners** (receive-only monitoring/appliances that never transmit frames). 2) **Asymmetric MAC vs ARP aging** (`MAC` expires on Leaf-2 while `ARP suppression cache` still holds `IP->MAC`). 3) **Unidirectional traffic / multicast-MAC-to-unicast** asymmetric paths or **NVRAM/checkpoint reload** where BGP Type-2 converges seconds after access ports come up.' },
      { term: 'Per-Port Storm-Control vs Global Unknown Unicast Drop', title: 'Per-Port Storm-Control vs Global Unknown Unicast Drop', detail: 'Instead of globally dropping unknown unicast across the fabric—which risks blackholing valid silent/asymmetric hosts—best-practice NX-OS engineering leaves unknown unicast flooding enabled on the NVE BUM plane and bounds any rogue flooding on access ports using `storm-control unicast level <pct>`.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never enable unknown-unicast suppression on L2VNIs carrying load balancers (DSR / Direct Server Return), cluster heartbeats, passive taps, or environments with `ip arp timeout > mac aging-time`. Always verify `show mac address-table aging-time` is **greater than or equal to** `ip arp timeout` before even considering unknown-unicast filtering.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If unknown-unicast flooding spikes on a tenant VLAN, apply non-disruptive `storm-control unicast level` on suspected access interfaces first rather than dropping fabric-wide unknown unicast, and preserve instant removal of any `switchport block unicast` / flood-suppression policy via `checkpoint`.' }
    ],
    cliConfigs: [
      {
        title: 'Checking Unknown Unicast Flood Behavior, Storm-Control & Aging Alignment (Simulated evidence)',
        label: 'Checking Unknown Unicast Flood Behavior, Storm-Control & Aging Alignment (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Audit per-interface unicast storm control and unknown-unicast blocking
show interface ethernet1/10 switchport
show running-config interface ethernet1/10 | include "storm-control|block"
show mac address-table aging-time
show nve vni 10110 counters`
      },
      {
        title: 'Applying Bounded Access-Port Storm-Control Instead of Fabric Drop (Simulated evidence)',
        label: 'Applying Bounded Access-Port Storm-Control Instead of Fabric Drop (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface ethernet1/10
  description Server-A_L2VNI-10110
  switchport mode trunk
  switchport trunk allowed vlan 110
  storm-control broadcast level 5.00
  storm-control multicast level 10.00
  storm-control unicast level 10.00
!
! Verify counters and ensure no 'switchport block unicast' blackholes silent hosts
show storm-control interface ethernet1/10`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface ethernet1/10 switchport` confirms no unintended `Unknown unicast blocked` flag, `show mac address-table aging-time` (`1800s`) exceeds `ip arp timeout` (`1500s`), and `show storm-control interface ethernet1/10` enforces bounded protection against flooding loops without blackholing legitimate silent hosts.',
    comparisonTable: {
      title: 'Unknown Unicast Design Choices in BGP EVPN-VXLAN',
      headers: ['Policy Choice', 'Behavior on L2FM MAC Miss', 'Risk Profile', 'Recommended Use Case'],
      rows: [
        ['Default EVPN (Flood Unknown Unicast)', 'Replicates frame across L2VNI BUM plane', 'Safe for silent hosts; requires BUM health', 'Standard enterprise & cloud EVPN fabrics'],
        ['Access-Port `storm-control unicast`', 'Floods up to threshold, rate-limits excess', 'Protects uplinks without breaking silent hosts', 'Production Nexus 9000 access ports'],
        ['`switchport block unicast` / UU Drop', 'Drops unknown unicast frames silently', 'High risk: blackholes when ARP succeeds!', 'Strictly controlled, 100% active-speaking MACs only']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Host A resolves `10.10.10.20` (`arp -a` shows valid MAC `0050.56ab.0020`), yet `ping` and TCP SYN packets silently drop',
        causes: [
          'ARP Suppression answered Host A locally using a cached Type-2 entry, while `0050.56ab.0020` aged out of L2FM or is blocked by `switchport block unicast` / unknown-unicast drop.',
          'Type-2 MAC+IP was withdrawn on one leaf while ARP suppression cache still retained a stale entry briefly, or L2VNI BUM replication failed for unknown unicast.'
        ],
        resolution: [
          'Check `show mac address-table address 0050.56ab.0020` and `show ip arp suppression-cache vlan 110` on both source and destination leaves.',
          'Remove `switchport block unicast` / unknown-unicast suppression policies and verify L2VNI BUM counters increment when unknown unicast is sent.'
        ]
      },
      {
        symptom: 'High unknown-unicast traffic continuously floods across all leaves in VLAN 110',
        causes: [
          'Asymmetric routing or load-balancer Direct Server Return (DSR) sends return traffic from a MAC never learned on the ingress leaf.',
          'MAC table size or aggressive `mac address-table aging-time` expires active flows before packets return.'
        ],
        resolution: [
          'Identify the target MAC via Ethanalyzer (`ethanalyzer local interface inbound-hi` or SPAN) and verify why its source leaf never advertised Type-2.',
          'Increase `mac address-table aging-time` to match/exceed application idle gaps or bind DSR VIP MACs appropriately.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Reproducing the "ARP Succeeds, Data Blackholes" Unknown-Unicast Trap',
      objectives: ['Demonstrate why ARP suppression can mask missing L2FM MAC entries', 'Verify `storm-control unicast` protection without silent-host blackholing'],
      steps: [
        'Populate `show ip arp suppression-cache vlan 110` for Host B (`10.10.10.20`), then simulate L2FM MAC expiry or `switchport block unicast` on a test port.',
        'Trigger an ARP from Host A (`10.10.10.10`) and observe ARP succeeding locally via `suppress-arp`, while ICMP echo requests blackhole.',
        'Restore default unknown-unicast flooding with `storm-control unicast level 10.00` and verify ICMP traffic recovers immediately via BUM replication.'
      ]
    },
    interviewQA: [
      { q: 'How can ARP succeed between two VMs in an EVPN fabric while actual ICMP/TCP packets between them silently drop?', a: 'B1-B2: ARP suppression can answer using a cached IP-to-MAC entry even when the switch lacks the L2 MAC path or blocks unknown unicast. Senior Detail: When `suppress-arp` answers Host A locally, Host A sends unicast frames toward Host B’s MAC. If Host B’s MAC aged out of L2FM (while ARP remained) and unknown-unicast flooding is blocked or broken, Leaf-1 drops the data packets silently.', difficulty: 'Foundation' },
      { q: 'Why does NX-OS keep unknown-unicast flooding enabled across L2VNIs by default in BGP EVPN?', a: 'B1-B2: Control-plane learning does not guarantee every silent or asymmetrically routed MAC is always present in every leaf MAC table. Senior Detail: Receive-only hosts, DSR load-balancer flows, and transient aging mismatches between L2FM and ARP/HMM still produce legitimate unknown-unicast frames; default BUM flooding guarantees those frames reach the destination leaf.', difficulty: 'Intermediate' },
      { q: 'What is the operational advantage of `storm-control unicast` on access ports over disabling unknown-unicast flooding globally on an L2VNI?', a: 'B1-B2: Storm control limits runaway floods to a safe percentage without breaking normal silent-host discovery. Senior Detail: Global unknown-unicast suppression turns minor timer mismatches or L2-only appliances into hard blackholes. Access-port `storm-control unicast` allows normal low-rate unknown unicast and silent-host recovery while capping malicious or looping floods.', difficulty: 'Senior' },
      { q: 'In a Direct Server Return (DSR) load-balancer deployment on EVPN-VXLAN, why does unknown unicast frequently spike across the L2VNI?', a: 'B1-B2: Client requests enter through the load balancer, while server replies bypass the load balancer, leaving the VIP MAC unlearned on backend paths or vice versa. Senior Detail: Because DSR backend servers transmit with the VIP source IP/MAC directly—or receive flows destined to a VIP MAC that only one node owns—asymmetric pathing can leave certain leaves without a local/remote L2FM entry unless static/anycast VIP advertisements are configured.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) VXLAN BGP EVPN Configuration Guide', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 7432 — Section 12 Unknown Unicast Handling', url: REFS.rfc7432 }
    ]
  });

  // =========================================================================
  // 12. evpn5d2b-bum-virt-mobility-tshoot
  // =========================================================================
  addTopic(cisco, CAT, SUB_BUM, {
    id: 'evpn5d2b-bum-virt-mobility-tshoot',
    title: 'Troubleshooting ESXi/Linux Teaming Flaps, False Duplicate MAC Alerts, Missing Type-3 & Inconsistent ARP Suppression',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Execute a structured principal-level runbook to triage real-world virtualization/BUM incidents: ESXi/Linux NIC teaming MAC flaps across non-vPC leaves, false duplicate MAC freezes, missing Type-3 IMET peers, and half-enabled `suppress-arp` asymmetry.',
    tags: ['Troubleshooting', 'ESXi Teaming', 'LACP', 'Duplicate MAC', 'Type-3 IMET', 'ARP Suppression', 'NX-OS'],
    overview: 'Production EVPN-VXLAN outages rarely present as clean single-component failures—they typically surface as intermittent VM packet loss, cryptic `%L2RIB-2-L2RIB_DUPLICATE_MAC` syslogs, or partial reachability across specific racks. Four root-cause clusters dominate virtualization and BUM escalations on **Cisco Nexus 9000**: (1) **ESXi/Linux active-active NIC teaming** split across two non-vPC (or misconfigured vPC) leaves causing real MAC flapping, (2) **false duplicate MAC alerts** triggered by cloned VM MACs or hypervisor vSwitch loopbacks, (3) **missing EVPN Type-3 IMET peers** breaking DHCP/multicast while unicast works, and (4) **inconsistent `suppress-arp`** across leaves in the same L2VNI.',
    keyConcepts: [
      { term: 'ESXi / Linux Teaming Flaps Across Independent Leaves', detail: 'When an ESXi host uses **Route Based on Originating Virtual Port** (`active-active` across two uplinks) or Linux uses `balance-alb`/`balance-tlb` connected to two **non-vPC** Nexus leaves (or a broken vPC where one peer dropped LACP/vPC sync), one NIC may transmit VM traffic on Leaf-1 while failover/beacon probes or another flow transmit on Leaf-2—driving rapid cross-VTEP Type-2 flaps and L2RIB freeze.' },
      { term: 'False Duplicate MAC Alerts (Cloned MACs & Nested Hypervisors)', detail: 'Unlike real physical flaps, **false duplicate MACs** often stem from two VMs sharing a manually copied static MAC address, nested KVM/Docker bridges using identical virtual MACs on two different hosts, or vMotion failing mid-cutover and leaving the source VM powered on.' },
      { term: 'Inconsistent ARP Suppression & Half-Broken Type-3 IMET', detail: 'Enabling `suppress-arp` on Leaf-1/Leaf-2 while forgetting Leaf-3—or having Leaf-3 fail to export/import Type-3 IMET routes—creates rack-dependent blackholes: VMs on Leaf-1/Leaf-2 resolve ARP cleanly, while VMs on Leaf-3 fail DHCP/ARP or never receive BUM replies.' }
    ],
    architectureDetails: [
      { term: 'Structured 4-Step Triage Runbook', title: 'Structured 4-Step Triage Runbook', detail: '1) **Check Duplicate/Freeze State First**: `show l2route evpn duplicate-mac` and `show l2route evpn duplicate-ip` reveal whether L2RIB froze a flapping MAC/IP. 2) **Audit Originating VTEPs & Sequence Numbers**: `show bgp l2vpn evpn route-type 2 detail` identifies which two VTEPs (`10.255.0.11` vs `10.255.0.12`) are fighting over the MAC, pinning the fault to specific server uplinks. 3) **Verify BUM Replication Parity**: Compare `show nve vni <vni>` and `show l2route evpn imet all` across all leaves for missing Type-3 or `mcast-group` mismatches. 4) **Verify Suppression Consistency**: Compare `show running-config interface nve1` and `show ip arp suppression-cache statistics` across every leaf.' },
      { term: 'ESXi / Linux Dual-Homing Design Rule', title: 'ESXi / Linux Dual-Homing Design Rule', detail: 'When dual-homing a hypervisor to two Nexus leaves: if using **LACP (802.3ad)** / **Route Based on IP Hash**, both leaves **must** run a healthy **vPC** (sharing one Anycast VTEP IP). If dual-homing to **non-vPC independent leaves** (e.g., pure EVPN Active-Standby or ESI), each VM MAC must remain pinned to **one active uplink** (`active/standby` or `virtual port ID` pinning without cross-leaf MAC splitting).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never run `clear l2route evpn duplicate-mac all` repeatedly while the server-side teaming fault is still active—each clear lets the flapping host burst another 5 BGP Type-2 updates across the entire Spine RR plane before re-freezing.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'During an active MAC-flap outage, immediately `shutdown` one of the two offending server-facing leaf ports (forcing single-homed stability on the surviving uplink), verify `clear l2route evpn duplicate-mac` stabilizes `Seq` across all leaves, and re-enable the second uplink only after correcting vPC or hypervisor teaming policy.' },
          'Rollback: Re-enable the disabled duplicate-detection protection only after resolving the L2 loop and revert any temporary static MAC overrides via checkpoint.'
        ],
    cliConfigs: [
      {
        title: 'Rapid Triage Bundle: Duplicate MAC, BGP Type-2 Flaps & vPC State (Simulated evidence)',
        label: 'Rapid Triage Bundle: Duplicate MAC, BGP Type-2 Flaps & vPC State (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show l2route evpn duplicate-mac
show l2route evpn duplicate-ip
show bgp l2vpn evpn route-type 2 detail | include "MAC Mobility|Next Hop|0050.56ab"
show vpc brief
show port-channel summary`
      },
      {
        title: 'Cross-Leaf Parity Audit: Type-3 IMET, NVE VNI & ARP Suppression (Simulated evidence)',
        label: 'Cross-Leaf Parity Audit: Type-3 IMET, NVE VNI & ARP Suppression (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve vni 10110 detail
show l2route evpn imet all | include 10110
show ip arp suppression-cache vlan 110
show ip arp suppression-cache statistics
show system internal l2fm event-history mac-move`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show l2route evpn duplicate-mac` pinpoints the exact flapping MAC and freeze count; `show bgp l2vpn evpn route-type 2 detail` identifies the two competing VTEPs (`10.255.0.11`, `10.255.0.12`); and the cross-leaf parity audit confirms uniform `suppress-arp` and `IR-BGP` / `mcast-group` configuration across all L2VNI `10110` leaves.',
    comparisonTable: {
      title: 'Virtualization & BUM Incident Triage Matrix',
      headers: ['Primary Symptom', 'Most Probable Root Cause', 'Decisive Verification Command', 'Immediate Safe Remediation'],
      rows: [
        ['`%L2RIB-2-L2RIB_DUPLICATE_MAC` + intermittent loss', 'ESXi/Linux active-active teaming across non-vPC leaves or broken vPC', '`show l2route evpn duplicate-mac` + `show vpc`', 'Shut 1 uplink or fix vPC/LACP, then clear freeze'],
        ['Static/cloned MAC bouncing between 2 racks forever', 'Two VMs/containers sharing identical MAC address', '`show bgp l2vpn evpn route-type 2 detail`', 'Assign unique MAC on duplicate VM, clear freeze'],
        ['Unicast works, DHCP/multicast fails on Leaf-3', 'Missing Type-3 IMET import/export or missing `mcast-group`', '`show l2route evpn imet all` + `show nve vni`', 'Align `evpn vni` RT and NVE BUM mode on Leaf-3'],
        ['ARP fails only from specific leaf/VLAN pairs', 'Inconsistent `suppress-arp` or uncarved `arp-ether` TCAM', '`show nve vni` + `show hardware ... tcam`', 'Enable `suppress-arp` uniformly (carve EX TCAM if needed)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Linux KVM server running `mode=balance-alb` connected to Leaf-1 and Leaf-2 triggers continuous Duplicate MAC freezes',
        causes: [
          'Linux `balance-alb` / `balance-tlb` rewrites source MACs or shifts TX across NICs without LACP/vPC coordination, moving the same MAC between two non-vPC VTEPs.',
          'Each TX NIC shift triggers a cross-VTEP EVPN Type-2 sequence bump until L2RIB freezes the MAC.'
        ],
        resolution: [
          'Change Linux bonding to `mode=4 (802.3ad LACP)` over a properly configured Nexus **vPC** pair (sharing one Anycast VTEP), or `mode=1 (active-backup)` if connected to independent non-vPC leaves.',
          'Clear the freeze via `clear l2route evpn duplicate-mac` only after bonding change is verified.'
        ]
      },
      {
        symptom: 'VMs on Leaf-3 cannot obtain DHCP leases while existing statically configured VMs on Leaf-3 ping Leaf-1 VMs normally',
        causes: [
          'Leaf-3 is missing `ingress-replication protocol bgp` (or `mcast-group`) on `member vni 10110`, or Leaf-3 Type-3 IMET route was filtered by an EVPN route-map.',
          'Static VMs work via Type-2 unicast + `suppress-arp`, masking the broken Type-3 BUM replication path needed by DHCP Discover.'
        ],
        resolution: [
          'Compare `show nve vni 10110 detail` and `show l2route evpn imet all` on Leaf-1 vs Leaf-3.',
          'Configure matching BUM replication on Leaf-3 (`ingress-replication protocol bgp` or `mcast-group`) and verify Leaf-3 appears in Leaf-1’s `show nve peers`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Diagnosing & Isolating Multi-Symptom Virtualization + BUM Incidents',
      objectives: ['Differentiate real teaming flaps from cloned-MAC alerts using Type-2 sequence & VTEP evidence', 'Audit cross-leaf Type-3 IMET and `suppress-arp` consistency'],
      steps: [
        'Inspect `show l2route evpn duplicate-mac` and `show bgp l2vpn evpn route-type 2 detail` for a flapping MAC across `10.255.0.11` and `10.255.0.12`.',
        'Verify whether `10.255.0.11` and `10.255.0.12` represent separate non-vPC leaves vs a broken vPC Anycast VTEP (`show vpc brief`).',
        'Audit `show nve vni 10110 detail`, `show l2route evpn imet all`, and `show ip arp suppression-cache statistics` across all three leaves to confirm uniform BUM and suppression parity.'
      ]
    },
    interviewQA: [
      { q: 'Why do Linux `balance-alb` / `balance-tlb` or uncoordinated ESXi active-active NIC teams cause EVPN Duplicate MAC freezes?', a: 'B1-B2: They bounce the same VM MAC across two switches without vPC coordination, tripping the 5-moves-in-180s freeze limit. Senior Detail: On non-vPC leaves with separate VTEP IPs, each switchover between NIC-1 and NIC-2 changes the originating VTEP in BGP EVPN Type-2. Rapid shifts quickly hit 5 moves in 180 seconds, causing L2RIB to freeze the MAC.', difficulty: 'Foundation' },
      { q: 'How can you distinguish a physical server teaming flap from two cloned VMs sharing the same MAC address?', a: 'B1-B2: A cloned MAC stays permanently active on two separate ports simultaneously, while a teaming flap shifts back and forth on one server. Senior Detail: Check `show bgp l2vpn evpn route-type 2 detail`, `show mac address-table` on both leaves, and server LLDP/CDP neighbors. If two different physical servers (`Host-A` on Leaf-1 and `Host-B` on Leaf-2) continuously originate frames for the same MAC at the same time, it is a cloned/duplicate MAC rather than a single host teaming flap.', difficulty: 'Intermediate' },
      { q: 'Why do static-IP VMs often work fine while DHCP fails when Type-3 IMET routes are missing on one leaf?', a: 'B1-B2: Static-IP VMs rely on Type-2 routes and ARP suppression, while DHCP Discover needs Type-3 BUM flooding. Senior Detail: Static VMs learn remote MACs and IPs via BGP Type-2 (`MAC+IP`) and resolve ARP locally via `suppress-arp`. DHCP Discover broadcasts (`0.0.0.0 -> 255.255.255.255`) depend entirely on the Type-3 IMET or underlay multicast replication list; if Leaf-3 is absent from `l2route evpn imet`, DHCP packets never cross the fabric.', difficulty: 'Senior' },
      { q: 'What is the safest immediate containment step when a live ESXi host causes fabric-wide EVPN MAC flapping and permanent freezes?', a: 'B1-B2: Shut down one of the two server uplink ports on the leaf to stop the loop, then fix the NIC team and clear the freeze. Senior Detail: Clearing `duplicate-mac` without isolating one uplink lets the misconfigured host keep hammering Spine RRs. Admin-shutting one leaf port forces single-homed stability on the surviving uplink; once `Seq` stabilizes and vPC/LACP or active-backup is corrected, `clear l2route evpn duplicate-mac` safely restores both paths.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) VXLAN BGP EVPN Configuration Guide', url: REFS.nxVxlanEvpn104 },
      { label: 'Cisco NX-OS 10.4(x) Configuring ARP Suppression', url: REFS.nxVxlanArpSupp104 },
      { label: 'RFC 7432 — BGP MPLS-Based Ethernet VPN', url: REFS.rfc7432 }
    ]
  });
})();
