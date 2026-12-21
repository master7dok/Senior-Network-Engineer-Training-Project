/**
 * Batch 5D.2B VXLAN & BGP EVPN Expert Masterclass — Module A (12 Topics):
 * - Category: evpn-vxlan-masterclass
 * - Subcategory: evpn-fabric-architecture (12 topics, IDs evpn5d2b-arch-*)
 *
 * Governance notes:
 * - All CLI outputs and verification snippets are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 synthetic documentation ranges only.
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
    icon: '🌐',
    summary: 'Principal-grade VXLAN & MP-BGP EVPN fabric engineering on Cisco Nexus 9000 NX-OS 10.4(x): Clos architecture, underlay/overlay separation, control-plane vs data-plane mechanics, multi-tenancy, failure domains, and enterprise migration strategy.'
  };

  const SUB_ARCH = {
    id: 'evpn-fabric-architecture',
    name: 'Fabric Architecture & VXLAN Fundamentals',
    summary: 'STP limits, routed Folded Clos math, ECMP 5-tuple path diversity, underlay/overlay isolation, RFC 7348/7432/8365 split, VTEP/NVE/IRB/RMAC lexicon, VLAN-to-VNI scale, tenancy, failure domains, SD-Access vs EVPN, flood-and-learn vs EVPN, and architecture selection.'
  };

  const REFS = {
    nxVxlanBook104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x.html',
    nxVxlanEvpn104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    nxUnicast104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/unicast/configuration/guide/b-cisco-nexus-9000-series-nx-os-unicast-routing-config-guide-104x.html',
    nxVpcGuide104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-104x/m_configuring_vpcs_9x.html',
    nxInstallGuides: 'https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/products-installation-and-configuration-guides-list.html',
    rfc7348: 'https://www.rfc-editor.org/rfc/rfc7348',
    rfc7432: 'https://www.rfc-editor.org/rfc/rfc7432',
    rfc8365: 'https://www.rfc-editor.org/rfc/rfc8365',
    rfc6830: 'https://www.rfc-editor.org/rfc/rfc6830',
    rfc1918: 'https://www.rfc-editor.org/rfc/rfc1918',
    rfc5737: 'https://www.rfc-editor.org/rfc/rfc5737'
  };

  // =========================================================================
  // 1. evpn5d2b-arch-l2-stp-limitations
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'evpn5d2b-arch-l2-stp-limitations',
    title: 'Traditional L2 Data Center Designs: STP Blocking, Flooding Blast Radius vs Routed Fabrics',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Deconstruct why Spanning Tree Protocol fails modern East-West server virtualization, quantify stranded link capacity and TCN flooding storms, and contrast legacy bridged trees with Layer 3 routed Clos fabrics.',
    tags: ['STP', 'RSTP', 'MST', 'Flooding', 'Broadcast Domain', 'Routed Fabric'],
    overview: 'Legacy three-tier data center networks extended Layer 2 VLANs across dozens of access racks so hypervisors could vMotion virtual machines without re-IPing. Because Ethernet headers lack a time-to-live (TTL) field, IEEE 802.1D/802.1w/802.1s **Spanning Tree Protocol (STP)** had to prune redundant uplinks into a loop-free tree, discarding half of paid fiber capacity while forcing East-West flows through suboptimal root bridges. Worse, every Topology Change Notification (TCN) or unknown-unicast burst echoed across the entire bridged domain, turning minor link flaps into fabric-wide MAC flushes and ARP floods.',
    keyConcepts: [
      { term: 'Zero-TTL Ethernet Framing & Active-Standby Port Blocking', detail: 'Ethernet frames carry no hop-limit counter, so a single bridging loop saturates 10G/25G/100G ASICs within milliseconds. STP prevents loops by placing redundant inter-switch links into **Discarding (Blocking)** state, leaving 50% or more of aggregate bisection bandwidth idle under normal operation.' },
      { term: 'TCN MAC Flush & Unknown-Unicast Flooding Amplification', detail: 'When an access switch without `portfast` experiences a port transition, it emits an STP **TCN (Topology Change Notification)** that shortens the CAM aging timer from 300 seconds to `Forward Delay` (15 seconds). MAC entries age out prematurely, causing unicast server flows to flood across all trunked uplinks.' },
      { term: 'Root Bridge Suboptimal Tromboning', detail: 'Traffic between adjacent ToR switches in different STP regions or branches must traverse whichever aggregation switch holds the STP Root Bridge role, even if a shorter physical path exists, inflating East-West serialization latency and oversubscribing core cross-connects.' },
      { term: 'Why Routed Fabrics Replace Spanning Trees', detail: 'Replacing inter-rack Layer 2 trunks with point-to-point Layer 3 routed links uses IP TTL decrementing to bound forwarding loops, activates **all** Spine-Leaf uplinks via ECMP, and isolates broadcast/ARP/TCN events to a single rack or virtual overlay control plane.' }
    ],
    architectureDetails: [
      {
        term: 'Legacy STP Tree vs Routed Spine-Leaf Topology',
        title: 'Legacy STP Tree vs Routed Spine-Leaf Topology',
        detail: 'ASCII Forwarding Comparison:\n```\nLegacy STP Bridged Aggregation          Routed Spine-Leaf (All Links Active)\n  [Core-A (Root)]---[Core-B]               [Spine-1]           [Spine-2]\n     |       \\       /   |                   |   \\           /   |\n     |     (BLK)  (BLK)  |                   |  ECMP       ECMP  |\n     v         \\   /     v                   v     \\       /     v\n  [Access-1]         [Access-2]            [Leaf-1]           [Leaf-2]\n  (50% uplinks blocked; TCN floods all)    (100% links active; L3 TTL = loop cap)\n```'
      },
      {
        term: 'vPC / MLAG Transitional Mitigation Limits',
        title: 'vPC / MLAG Transitional Mitigation Limits',
        detail: 'Multi-chassis Link Aggregation (**vPC** on Nexus) removes STP blocking between a ToR switch and a pair of aggregation peers, yet still shares a single Layer 2 failure domain per VLAN. A broadcast storm, rogue BPDU, or STP dispute on VLAN 120 propagates across every vPC-connected leaf sharing that VLAN.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'When auditing a legacy STP data center prior to a VXLAN EVPN migration, never disable STP (`no spanning-tree vlan`) on trunks that still have physical Layer 2 loops, and never convert an uplink from `switchport` to `no switchport` until confirming both ends are cut over simultaneously; half-routed links trigger silent blackholing or STP root disputes.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Maintain an explicit NX-OS `checkpoint pre-l3-migration` snapshot before converting aggregation trunks to routed L3 links, keep legacy SVIs administratively `shutdown` on the target EVPN leaves until host migration completes, and retain an out-of-band console path to restore `switchport` trunks within 60 seconds via `rollback running-config checkpoint pre-l3-migration`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit STP Blocked Ports, TCN Counters & MAC Churn on Legacy NX-OS (Simulated evidence)',
        label: 'Audit STP Blocked Ports, TCN Counters & MAC Churn on Legacy NX-OS (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Inspect blocked ports, root placement, and recent topology change churn
show spanning-tree summary
show spanning-tree detail | include Topology|changed|from
show spanning-tree blockedports
show mac address-table count`
      },
      {
        title: 'Hardening Edge STP Before Migrating to Routed Leaf-Spine Underlay (Simulated evidence)',
        label: 'Hardening Edge STP Before Migrating to Routed Leaf-Spine Underlay (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  spanning-tree mode rapid-pvst
  spanning-tree port type edge bpduguard default
  spanning-tree port type edge bpdufilter default
  interface Ethernet1/10
    description Server-NIC-Edge-Port
    switchport
    switchport mode access
    switchport access vlan 110
    spanning-tree port type edge
! Edge ports skip 30s Listening/Learning and never emit TCNs on host reboot`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show spanning-tree blockedports` exposes redundant `Altn BLK` trunks consuming 50% of uplink ports, `show spanning-tree detail` reveals non-zero `Topology change count` spikes tied to server reboots without `port type edge`, and `bpduguard default` isolates rogue downstream switches without disrupting routed underlay links.',
    comparisonTable: {
      title: 'Legacy STP Bridged Aggregation vs Routed Leaf-Spine VXLAN Fabric',
      headers: ['Engineering Criterion', 'Traditional STP / Bridged L2 DC', 'Routed Leaf-Spine + VXLAN EVPN'],
      rows: [
        ['Uplink Utilization', '50%+ links blocked (Discarding) per VLAN tree', '100% Spine-Leaf links active via L3 ECMP'],
        ['Loop Prevention Mechanism', 'Control-plane port blocking (802.1w/802.1s)', 'IPv4 TTL decrement + RPF/split-horizon on VTEPs'],
        ['Broadcast & TCN Blast Radius', 'Entire L2 VLAN domain across all trunked racks', 'Bounded to single rack/VTEP; EVPN suppresses ARP'],
        ['Convergence Speed', 'Hundreds of ms to 30s (if legacy timers/TCN)', 'Sub-second IGP/BGP + BFD local ECMP hash update'],
        ['Workload Mobility Boundary', 'Constrained to L2 trunking footprint', 'Any Leaf in fabric via BGP EVPN MAC/IP host routes']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Periodic 15-second packet loss and high CPU on legacy distribution switches during server patching',
        causes: [
          'Server access ports lack `spanning-tree port type edge`, causing every NIC link flap during OS reboot to emit an STP TCN.',
          'TCN reduces MAC table aging from 300s to 15s, flushing valid VM MAC addresses and flooding unicast flows across all trunks.'
        ],
        resolution: [
          'Apply `spanning-tree port type edge` on all host-facing ports alongside `spanning-tree port type edge bpduguard default`.',
          'Verify `show spanning-tree detail` shows static `Topology change count` during subsequent host reboots.'
        ]
      },
      {
        symptom: 'East-West VM storage replication traffic saturates one aggregation switch while peer links sit idle',
        causes: [
          'Per-VLAN STP Root Bridge is pinned to Aggregation-A for all production VLANs, forcing traffic to trombone through one chassis.',
          'Redundant paths to Aggregation-B remain in `Altn BLK` state due to default STP port costs.'
        ],
        resolution: [
          'Short-term: split STP root priorities (`vlan 1-100 priority 4096` vs `vlan 101-200`) or migrate to vPC on access trunks.',
          'Long-term: migrate racks to L3 routed Leaf-Spine underlay with VXLAN EVPN so every uplink carries traffic via ECMP.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Quantifying STP Stranded Bandwidth & TCN Blast Radius',
      objectives: ['Measure blocked uplink capacity in a 4-switch STP triangle', 'Observe MAC table flush behavior during TCN events vs edge port isolation'],
      steps: [
        'In a virtual lab or paper topology with 2 distribution switches and 4 ToR switches dual-homed at 25G, calculate active vs blocked capacity under RSTP vs L3 ECMP.',
        'Trigger a link flap on a non-edge access port and record `show spanning-tree detail` TCN counters and `show mac address-table` flush behavior.',
        'Enable `spanning-tree port type edge` and `bpduguard default`, repeat the host flap, and confirm zero TCN increment.'
      ]
    },
    interviewQA: [
      { q: 'Why does Ethernet require Spanning Tree Protocol in bridged data centers, and what bandwidth penalty does it impose?', a: 'B1-B2: Ethernet frames lack a TTL field, so loops crash the network unless STP blocks backup links. Senior Detail: Because IEEE 802.3 frames have no hop counter, any physical loop replicates BUM frames indefinitely. STP breaks cycles by forcing redundant uplinks into Discarding state, stranding 50% or more of paid fiber bandwidth. Follow-up: How does vPC mitigate this, and what limitation remains? vPC removes uplink blocking but still preserves a shared L2 broadcast/failure domain.', difficulty: 'Foundation' },
      { q: 'How does an STP Topology Change Notification (TCN) degrade East-West unicast performance across a large L2 pod?', a: 'B1-B2: A single port flap triggers a TCN that shortens MAC timers and causes temporary flooding everywhere. Senior Detail: Upon receiving a TCN, switches set the CAM aging timer to Forward Delay (15 seconds), purging learned server MACs across the VLAN. Active unicast flows immediately convert into unknown-unicast floods across all non-blocked trunks until re-learned. Follow-up: Which two NX-OS commands stop server reboots from emitting TCNs? `spanning-tree port type edge` and `bpduguard default`.', difficulty: 'Intermediate' },
      { q: 'When migrating a three-tier STP core to a routed Clos fabric, why can you not simply run OSPF on SVIs over existing L2 trunks?', a: 'B1-B2: Running routing over L2 trunks still leaves STP active underneath, so loops and flooding remain. Senior Detail: An SVI-over-trunk underlay relies on STP to block redundant physical paths, meaning ECMP never sees multiple independent L3 next-hops on separate physical links, and an L2 broadcast storm can starve OSPF Hellos. True Clos fabrics use dedicated `no switchport` routed P2P links. Follow-up: What MTU adjustment is required once you move to VXLAN over those routed links? Increase physical/L3 MTU to at least 9216 (or >=1550 minimum) to carry the 50-54 byte VXLAN overhead.', difficulty: 'Senior' },
      { q: 'A financial enterprise insists on keeping a 40-rack stretched L2 STP pod for legacy database clustering rather than moving to VXLAN EVPN. How do you quantify the architectural risk?', a: 'B1-B2: One bad NIC, loop, or TCN storm in a 40-rack VLAN can bring down every database cluster at once. Senior Detail: Quantify three failure metrics: (1) 50% stranded uplink capacity, (2) a single blast radius where an ARP flood or rogue BPDU impacts all 40 racks simultaneously, and (3) root-bridge tromboning adding unpredictable tail latency. Propose bounded L2VNI overlays over a routed Clos underlay so clustering retains L2 adjacency without STP. Follow-up: What happens if two VTEPs fail to suppress ARP in that stretched L2VNI? BUM replication handles it safely without STP loops because VXLAN uses split-horizon forwarding.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 }
    ]
  });

  // =========================================================================
  // 2. evpn5d2b-arch-routed-clos-principles
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'evpn5d2b-arch-routed-clos-principles',
    title: 'Routed Leaf-Spine Clos Principles: Folded Clos Math & Non-Blocking Scaling',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Apply Charles Clos 3-stage folded topology equations to Leaf-Spine Nexus 9000 fabrics, calculate exact oversubscription ratios, and size Spine radix for horizontal scale-out.',
    tags: ['Clos', 'Spine-Leaf', 'Oversubscription', 'Non-Blocking', 'Radix', 'Scale-Out'],
    overview: 'Originally formulated by Charles Clos in 1953 for multi-stage telephone crossbars, the **Folded Clos** topology maps directly onto modern **Leaf-Spine** data center fabrics. Every Leaf switch connects to every Spine switch over pure Layer 3 point-to-point links, guaranteeing a fixed two-hop maximum distance (Leaf -> Spine -> Leaf) between any two racks. Unlike legacy modular chassis that scale vertically until backplane slots run out, a Clos fabric scales horizontally: adding Leaf switches expands server port count, while adding Spine switches (up to the uplink port count of each Leaf) linearly multiplies bisection bandwidth.',
    keyConcepts: [
      { term: '3-Stage Folded Clos Topology (Leaf-Spine)', detail: 'In a classic 3-stage Clos (`Ingress -> Middle -> Egress`), folding ingress and egress onto the same **Leaf** layer turns the Middle stage into the **Spine** layer. Every server-to-server flow between different racks traverses exactly `Leaf -> Spine -> Leaf` with uniform latency.' },
      { term: 'Non-Blocking vs Oversubscription Ratio Math', detail: 'Oversubscription is `(Total Downlink Server Bandwidth) : (Total Uplink Spine Bandwidth)` on a Leaf. For example, 48 x 25G server ports (`1200 Gbps`) connected to 4 Spines via 100G uplinks (`400 Gbps`) yields a **3:1 oversubscription** (`1200 / 400`), whereas 12 x 100G uplinks (`1200 Gbps`) achieves **1:1 non-blocking**.' },
      { term: 'Spine Port Radix & Maximum Leaf Scale', detail: 'The maximum number of Leaf switches in a 2-tier Clos equals the **port count (radix)** of a single Spine switch. A 32-port 100G/400G Spine supports up to 32 Leaf switches (1x100G per Leaf-Spine pair) or 16 Leaf switches if dual-100G links per Spine are required.' },
      { term: 'Scale-Out (Horizontal) vs Scale-Up (Vertical)', detail: 'Legacy networks scaled vertically by buying bigger modular chassis (Nexus 7700/9500) with expensive supervisor/fabric modules. Clos fabrics scale horizontally using fixed-form-factor 1RU/2RU Leaf switches (Nexus 93180YC-FX3 / 9364C-GX2) so single-device failures affect only one rack or one Spine slice.' }
    ],
    architectureDetails: [
      {
        term: 'Folded 3-Stage Clos Bisection & Port Math',
        title: 'Folded 3-Stage Clos Bisection & Port Math',
        detail: 'ASCII Folded Clos Blueprint:\n```\n   [Spine-1 (32x100G)]   [Spine-2]   [Spine-3]   [Spine-4]\n      |   |   |   |        |   |       |   |       |   |\n   ---+---+- -+---+--------+---+-------+---+-------+---+---\n   [Leaf-1] (4x100G up = 400G)   ...   [Leaf-32]\n   48x25G down = 1200G  =>  1200G : 400G = 3:1 Oversubscription\n   *Never* connect Leaf-to-Leaf or Spine-to-Spine directly!\n```'
      },
      {
        term: 'Prohibition of Leaf-to-Leaf & Spine-to-Spine Links',
        title: 'Prohibition of Leaf-to-Leaf & Spine-to-Spine Links',
        detail: 'A strict Clos fabric forbids direct Leaf-to-Leaf cross-links (except dedicated vPC peer-links on a leaf pair) and Spine-to-Spine links. Breaking Clos symmetry creates asymmetric hop counts, uneven ECMP path utilization, and routing transit through Leaf switches during underlay link flaps.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never add a Spine switch into production with an asymmetrical link count (e.g., connected to only 12 of 16 Leaves) or mismatched uplink speeds (40G alongside 100G) without weighted BGP/IGP adjustments. Standard equal-cost ECMP will still hash flows across partial Spines, silently blackholing or congesting traffic to unconnected Leaves.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'When expanding Spine capacity from 2 to 4 Spines, pre-stage the new Spines with `bgp graceful-shutdown` or interface `shutdown` until all physical fiber runs pass LLDP/DOM validation, then enable one Spine at a time while monitoring ECMP route installation (`show ip route summary`). Roll back instantly by shutting down the new Spine P2P links.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Routed Leaf-Spine P2P Links, LLDP Topology & ECMP Width (Simulated evidence)',
        label: 'Verify Routed Leaf-Spine P2P Links, LLDP Topology & ECMP Width (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Confirm pure L3 routed uplinks, LLDP Spine adjacency, and equal ECMP paths
show interface brief | include Eth1/4[9-9]|Eth1/5[0-4]
show lldp neighbors
show ip route 10.10.255.0/24
show ip ospf neighbors`
      },
      {
        title: 'Configuring Strict L3 P2P Leaf Uplinks with MTU 9216 & BFD (Simulated evidence)',
        label: 'Configuring Strict L3 P2P Leaf Uplinks with MTU 9216 & BFD (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  feature ospf
  feature bfd
  interface Ethernet1/49-52
    description TO-SPINES-1-4-ROUTED-P2P
    no switchport
    mtu 9216
    ip address 10.10.1.1/30
    ! Assign distinct /31 or /30 subnets per uplink in production
    ip ospf network point-to-point
    ip ospf bfd
    no shutdown`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show lldp neighbors` shows 100% symmetric `Eth1/49..Eth1/52` connections to `Spine-1..Spine-4`, `show ip route` displays 4 equal-cost next-hops toward remote VTEP loopbacks, and `mtu 9216` accommodates VXLAN headers without fragmentation.',
    comparisonTable: {
      title: 'Clos Oversubscription Profiles for Enterprise Nexus 9000 Leaf Designs',
      headers: ['Leaf Model / Profile', 'Server Downlinks', 'Spine Uplinks (4 Spines)', 'Oversubscription', 'Recommended Workload Fit'],
      rows: [
        ['N9K-C93180YC-FX3 (Low Density)', '48 x 10G (480G)', '4 x 100G (400G)', '1.2 : 1 (Near Non-Blocking)', 'Low-latency trading, HCI storage, NVMe/TCP'],
        ['N9K-C93180YC-FX3 (Standard 25G)', '48 x 25G (1200G)', '4 x 100G (400G)', '3 : 1 (Enterprise Sweet Spot)', 'General VMware/KVM, Kubernetes, enterprise apps'],
        ['N9K-C93180YC-FX3 (High Density)', '48 x 25G (1200G)', '2 x 100G (200G)', '6 : 1 (Constrained)', 'North-South web tiers, archival/backup pods'],
        ['N9K-C9364C-GX2 (AI/High-Radix)', '32 x 100G (3200G)', '32 x 100G or 8 x 400G (3200G)', '1 : 1 (Strictly Non-Blocking)', 'AI/ML GPU clusters, RoCEv2 lossless fabrics']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Asymmetric throughput and sub-optimal paths between Leaf-5 and Leaf-8 after adding Spine-3',
        causes: [
          'Spine-3 fiber patch to Leaf-8 failed optical light-level check, leaving Spine-3 missing the P2P adjacency to Leaf-8.',
          'Spine-3 still advertises reachability to other Leaves, or OSPF/BGP lacks full mesh, creating transit/blackhole anomalies.'
        ],
        resolution: [
          'Check `show lldp neighbors` and `show interface transceiver details` on Spine-3 across all Leaf-facing ports.',
          'Place Spine-3 in maintenance/drain (`shutdown` or BGP overload) until physical optics to Leaf-8 are repaired and adjacency stabilizes.'
        ]
      },
      {
        symptom: 'Large VXLAN encapsulated packets drop silently across Leaf-Spine uplinks despite ping working',
        causes: [
          'Default L3 MTU of 1500 bytes remains configured on one or more `no switchport` P2P interfaces.',
          'DF-bit set on VXLAN outer IPv4 header causes Spine/Leaf to drop 1550-byte encapsulated jumbo frames.'
        ],
        resolution: [
          'Verify end-to-end MTU using `ping <remote-vtep-ip> df-bit packet-size 9000 source loopback0`.',
          'Standardize `mtu 9216` on all physical routed interfaces and `system jumbomtu 9216` globally across every Leaf and Spine.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Sizing a 24-Rack Folded Clos Fabric & Verifying Non-Blocking Math',
      objectives: ['Compute Spine port radix and Leaf oversubscription for a 24-rack rollout', 'Audit MTU 9216 and point-to-point OSPF timers on Nexus Leaf uplinks'],
      steps: [
        'Given 24 racks each using dual 48x25G Leaf switches (24 racks x 2 = 48 Leaves) and 4 Spines, calculate the minimum port radix required per Spine and the resulting oversubscription with 100G vs 400G uplinks.',
        'Draft the `no switchport` P2P interface template with `/31` addressing (RFC 3021), `mtu 9216`, and `ip ospf network point-to-point`.',
        'Calculate remaining bisection bandwidth when 1 of 4 Spines is drained for an NX-OS 10.4(x) upgrade.'
      ]
    },
    interviewQA: [
      { q: 'What is the maximum number of Leaf switches a 2-tier Folded Clos fabric can support, and what physical metric caps it?', a: 'B1-B2: The maximum Leaf count equals the number of ports on a single Spine switch. Senior Detail: Because every Leaf must connect to every Spine for uniform two-hop reachability, a 32-port Spine supports up to 32 single-linked Leaves (or 16 dual-linked Leaves). Beyond that radix, architects must deploy higher-radix 64-port/128-port Spines or move to a 5-stage Super-Spine pod architecture. Follow-up: What happens if you connect two Leaves directly to bypass Spine radix limits? You violate Clos symmetry and risk transit congestion through Leaf ASICs.', difficulty: 'Foundation' },
      { q: 'How do you compute the oversubscription ratio of a Nexus 93180YC-FX3 Leaf with 40 active 25G server ports and 4 x 100G Spine uplinks?', a: 'B1-B2: Divide 1000 Gbps of server capacity by 400 Gbps of uplinks to get 2.5:1 oversubscription. Senior Detail: Active server ingress is `40 x 25 Gbps = 1000 Gbps`, while Spine uplink capacity is `4 x 100 Gbps = 400 Gbps`, yielding `2.5:1` during steady state—and `3.33:1` (`1000 / 300`) during an N-1 Spine failure or maintenance window. Follow-up: Why size for N-1 Spine capacity rather than N? Because planned ISSU/maintenance takes one Spine offline.', difficulty: 'Intermediate' },
      { q: 'Why does a Clos underlay prohibit connecting Spine switches directly to each other or Leaf switches directly to each other (outside vPC peer-links)?', a: 'B1-B2: Cross-links break equal two-hop paths and can turn Leaves into unintended transit routers. Senior Detail: Under equal-cost routing, Leaf-to-Leaf or Spine-to-Spine links create variable hop counts (`1-hop` vs `2-hop` vs `3-hop`), causing ECMP instability and potentially pulling Spine-bound traffic onto lower-buffered Leaf switches during a link flap. Follow-up: Why is a vPC peer-link an exception? A vPC peer-link carries synchronized L2/orphan traffic strictly between a paired Leaf couple, never general underlay transit.', difficulty: 'Senior' },
      { q: 'An AI/HPC team requests a 1:1 non-blocking fabric across 64 Nexus Leaf switches using 400G uplinks. Walk through the Spine sizing trade-off.', a: 'B1-B2: Each Spine needs at least 64 x 400G ports, or you must partition into pods with a Super-Spine tier. Senior Detail: If each 64-port Leaf presents `12.8 Tbps` of server bandwidth (`32 x 400G`), 1:1 non-blocking requires `32 x 400G` uplinks per Leaf across 32 Spines, each needing 64 ports (`64-port 400G` modular or `64x400G` fixed Spine). If only 32-port Spines exist, you build two 32-Leaf Pods linked via a 5-stage Super-Spine layer, accepting higher hop latency (`4 hops`) for cross-pod flows. Follow-up: Which routing protocol scales 5-stage Super-Spine pods cleanest? Multi-AS eBGP.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 3. evpn5d2b-arch-ecmp-path-diversity
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'evpn5d2b-arch-ecmp-path-diversity',
    title: 'ECMP 5-Tuple Hashing, Path Diversity, Polarization Risks & Deterministic Forwarding',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer VXLAN outer UDP entropy, Cloud Scale ASIC hash seeds, and resilient ECMP forwarding so elephant flows avoid link polarization and multi-tier hashing collisions.',
    tags: ['ECMP', '5-Tuple Hash', 'Polarization', 'UDP Source Port', 'Elephant Flow', 'Resilient Hashing'],
    overview: 'Equal-Cost Multi-Path (**ECMP**) routing unlocks all parallel Spine uplinks in a Clos fabric, yet poor hash entropy quickly creates congestion on a single link while sibling links remain 10% utilized. Because **VXLAN** encapsulates original tenant Layer 2/Layer 3 packets inside an outer IP/UDP header between the same two **VTEP** IP addresses, naive outer-header hashing would collapse every VM flow between Leaf-1 and Leaf-2 onto one Spine link. RFC 7348 solves this by having the ingress VTEP hash the *inner* 5-tuple into the outer **UDP source port**, restoring full Spine path diversity while preserving per-flow packet ordering.',
    keyConcepts: [
      { term: 'Outer UDP Source Port Entropy (RFC 7348)', detail: 'All VXLAN traffic uses destination UDP port `4789`, while the outer source/destination IPs are static VTEP loopbacks. The ingress VTEP computes a hash over the **inner Ethernet/IP/L4 5-tuple** and writes that entropy into the **outer UDP source port** (typically ephemeral range `49152–65535`), enabling Spines to load-balance without deep packet inspection.' },
      { term: 'Hash Polarization Across Fabric Tiers', detail: 'If Leaf switches and Spine switches compute the exact same hash algorithm with identical polynomial seeds over the same fields, flows that collide onto Uplink-1 at Tier 1 also collide onto the same downstream port at Tier 2. Nexus Cloud Scale ASICs randomize **hash offsets/rotations** per switch or tier (`ip load-sharing address source-destination port` + `rotate`) to prevent polarization.' },
      { term: 'Elephant Flows vs Mice Flows', detail: 'ECMP performs **per-flow** load balancing (never per-packet, which would cause TCP out-of-order delivery). Consequently, a single 25G/40G backup or iSCSI **elephant flow** cannot exceed the bandwidth of a single Spine uplink (e.g. 25G/100G) and can saturate one member while 1000 small **mice flows** distribute evenly.' },
      { term: 'Resilient Hashing (Consistent Hashing)', detail: 'Classic modulo-N ECMP (`hash % N`) reshuffles **every** active flow across all remaining uplinks whenever one Spine link flaps. **Resilient Hashing** maps flows onto a larger virtual bucket ring so when 1 of 4 links fails, only the ~25% of flows on the failed link move, leaving the other 75% untouched.' }
    ],
    architectureDetails: [
      {
        term: 'Inner 5-Tuple to Outer UDP Source Port Mapping',
        title: 'Inner 5-Tuple to Outer UDP Source Port Mapping',
        detail: 'ASCII VXLAN ECMP Entropy Flow:\n```\nInner Flow A (10.20.1.5:51200 -> 10.20.2.8:443)  ==> Outer UDP Src Port 54112 ==> Spine-1\nInner Flow B (10.20.1.5:51201 -> 10.20.2.8:443)  ==> Outer UDP Src Port 61904 ==> Spine-3\n  [Outer Src IP: 10.10.255.1]  [Outer Dst IP: 10.10.255.2]  [Outer UDP Dst: 4789]\n  (Spines hash on Outer Src/Dst IP + Outer UDP Src/Dst Port -> Full ECMP diversity!)\n```'
      },
      {
        term: 'Per-Flow Ordering Guarantee vs Packet Spraying',
        title: 'Per-Flow Ordering Guarantee vs Packet Spraying',
        detail: 'Deterministic 5-tuple hashing guarantees every packet of a given TCP/QUIC session traverses the exact same Spine path, preventing out-of-order TCP duplicate ACKs. Adaptive/dynamic load balancing (DLB) or flowlet switching exists on newer Cloud Scale platforms for AI/RoCE workloads, but standard TCP enterprise fabrics rely on static 5-tuple + Resilient ECMP.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never configure `ip load-sharing address source-destination` (3-tuple/L3-only) globally on a Spine switch carrying VXLAN traffic! Stripping L4 UDP source port from the Spine ECMP hash ignores the VXLAN entropy port and pins 100% of traffic between any two VTEPs onto a single Spine-to-Leaf link.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before modifying global `port-channel load-balance` or `ip load-sharing` hash polynomials in NX-OS, capture a `checkpoint pre-ecmp-hash` and baseline `show interface counters` per Spine uplink. If hash polarization increases on a specific uplink, revert immediately via `rollback running-config checkpoint pre-ecmp-hash` with zero session drops beyond a brief hardware hash reprogram.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit ECMP Maximum-Paths, Load-Sharing Mode & Resilient Hashing on NX-OS (Simulated evidence)',
        label: 'Audit ECMP Maximum-Paths, Load-Sharing Mode & Resilient Hashing on NX-OS (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify L3 ECMP hashing includes L4 ports (essential for VXLAN outer UDP src-port)
show ip load-sharing
show routing ipv4 ecmp-resilient
show port-channel load-balance
! Check traffic balance across Spine uplinks
show interface Eth1/49-52 counters`
      },
      {
        title: 'Configure L4-Inclusive ECMP, Hash Rotation & Resilient ECMP (Simulated evidence)',
        label: 'Configure L4-Inclusive ECMP, Hash Rotation & Resilient ECMP (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  ! Include L3 IPs + L4 Ports + unique switch hash rotation to prevent polarization
  ip load-sharing address source-destination port universal-id 17
  hardware ecmp resilient
  router ospf UNDERLAY
    maximum-paths 16
  router bgp 65001
    address-family ipv4 unicast
      maximum-paths 16`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip load-sharing` confirms `source-destination port` with non-default `universal-id` rotation, `show routing ipv4 ecmp-resilient` displays resilient hashing active, and `show interface Eth1/49-52 counters` reports balanced Tx/Rx utilization within +/-10% across all Spines.',
    troubleshooting: [
      {
        symptom: 'All VXLAN traffic between Leaf-1 and Leaf-2 traverses only Spine-1 while Spine-2/3/4 carry zero encapsulated bytes',
        causes: [
          'Spine or intermediate transit router has ECMP hashing restricted to `source-destination` IP only (excluding L4 UDP source port).',
          'Ingress VTEP has `maximum-paths 1` configured in OSPF/BGP underlay, preventing installation of multiple Spine next-hops.'
        ],
        resolution: [
          'Inspect `show ip route <remote-vtep-ip>` on Leaf-1 and verify all 4 Spine next-hops appear in the FIB.',
          'Configure `ip load-sharing address source-destination port` on all Spines and `maximum-paths 16` in the underlay routing process.'
        ]
      },
      {
        symptom: 'Single 100G Spine uplink hits 95% saturation and drops tail packets while sibling Spine links run at 20%',
        causes: [
          'An elephant flow (single TCP replication stream or un-multiplexed backup job) exceeds single-flow capacity.',
          'Hash polarization between Leaf and Spine tiers due to identical hash seed/polynomial settings.'
        ],
        resolution: [
          'Check `show interface Eth1/49-52` rates and use `show hardware internal` or NetFlow/Tetration to identify single large TCP flows.',
          'Apply unique `universal-id` / `rotate` values per tier for polarization, and enable multi-stream TCP/SMB/iSCSI sessions at the host layer for elephant flows.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating VXLAN Outer UDP Entropy & Anti-Polarization Hashing',
      objectives: ['Observe how VXLAN outer UDP source port distributes flows across 4 Spines', 'Test resilient hashing behavior during a simulated Spine uplink failure'],
      steps: [
        'Generate 10 distinct TCP flows between two VMs on different Leaves (`10.20.1.10` and `10.20.2.20`) using incrementing source ports.',
        'Capture or inspect the outer VXLAN packet headers on a Spine transit interface and record the distinct outer UDP source ports (`49152–65535`).',
        'Shut down one Spine uplink (`Eth1/49`) and compare flow disruption with and without `hardware ecmp resilient`.'
      ]
    },
    interviewQA: [
      { q: 'Why would VXLAN traffic fail to load-balance across multiple Spine switches if Spines only hashed on outer IP addresses?', a: 'B1-B2: Every VXLAN packet between two Leaves uses the exact same outer VTEP IP addresses, so IP-only hashing sends everything to one Spine. Senior Detail: Between Leaf-1 (`10.10.255.1`) and Leaf-2 (`10.10.255.2`), the outer source/destination IPs and destination UDP port (`4789`) are constant across thousands of tenant VMs. Only the outer **UDP source port**, derived from the inner 5-tuple, varies per flow. Follow-up: What NX-OS Spine CLI setting exposes that entropy? `ip load-sharing address source-destination port`.', difficulty: 'Foundation' },
      { q: 'How does hash polarization occur in a multi-tier Clos fabric, and how do Nexus ASICs eliminate it?', a: 'B1-B2: Polarization happens when two switch layers use the same hash math, funneling flows onto the same subset of links. Senior Detail: If a Leaf picks Uplink-1 using hash bit-slice `[0:1]`, and the Spine uses the exact same hash function and bit-slice, every flow arriving from Uplink-1 shares identical lower hash bits and collides on the same egress port. Rotating hash offsets or setting distinct `universal-id` seeds per switch tier breaks the correlation. Follow-up: Should every switch in the same tier share the same seed? Leaves can share a seed distinct from Spines, or each switch can use a unique seed.', difficulty: 'Intermediate' },
      { q: 'What problem does Resilient ECMP Hashing solve when a Spine link flaps in a high-throughput VXLAN fabric?', a: 'B1-B2: Resilient hashing keeps unaffected flows on their existing links when one Spine link goes down. Senior Detail: Standard modulo-N hashing (`hash % N`) changes the modulus from `4` to `3` on a single link failure, remapping up to 75% of all active flows simultaneously and causing transient out-of-order packets or micro-drops. Resilient hashing uses a fixed virtual bucket table so only the ~25% of buckets belonging to the failed path are reassigned. Follow-up: Is there any TCAM/hardware table trade-off? Yes, resilient ECMP consumes additional hardware ECMP group entries.', difficulty: 'Senior' },
      { q: 'An NVMe/TCP storage cluster experiences microburst drops on Spine-2 even though total Spine utilization averages 35%. Diagnose why ECMP did not save it.', a: 'B1-B2: ECMP balances per flow, not per byte, so two big storage flows can collide onto one uplink while other links sit quiet. Senior Detail: Because ECMP hashes deterministically on the 5-tuple to preserve packet ordering, two 25G elephant storage sessions can randomly hash onto the exact same 40G/100G Spine link, triggering shared-buffer microbursts. Mitigations include increasing NVMe/TCP queue/connection parallelism (more 5-tuples), upgrading Spine uplink speed, or enabling Dynamic Load Balancing (DLB) where supported. Follow-up: Why not switch to per-packet round-robin? Per-packet spraying induces severe TCP out-of-order retransmissions.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7348 — VXLAN: A Framework for Overlaying Virtualized L2 Networks over L3', url: REFS.rfc7348 },
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 }
    ]
  });

  // =========================================================================
  // 4. evpn5d2b-arch-underlay-vs-overlay
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'evpn5d2b-arch-underlay-vs-overlay',
    title: 'Strict Separation of Underlay IP Transport vs Overlay Virtual Networks',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Isolate physical Clos IP transport (Underlay) from tenant MAC/IP virtual networks (Overlay), engineer VTEP loopback reachability, and enforce strict fate-sharing boundaries.',
    tags: ['Underlay', 'Overlay', 'Loopback', 'OSPF', 'eBGP', 'Failure Isolation'],
    overview: 'The defining architectural breakthrough of modern VXLAN EVPN fabrics is the **strict separation of Underlay and Overlay**. The **Underlay** is a lean, boring, ultra-resilient Layer 3 IP transport network whose sole job is advertising Leaf and Spine loopback `/32` reachability across point-to-point links—never tenant subnets, never host MACs. The **Overlay** rides invisibly across those loopbacks via VXLAN tunnels, carrying all tenant VRFs, VLANs, Anycast Gateways, and thousands of `/32` or `/128` host routes inside MP-BGP EVPN without exposing Spine switches to tenant routing state.',
    keyConcepts: [
      { term: 'Underlay Responsibility: Loopback-Only IP Reachability', detail: 'The underlay routing protocol (OSPF, IS-IS, or eBGP IPv4 Unicast) runs strictly in the `default` VRF. It advertises only P2P transit links (or just `Loopback0`/`Loopback1` VTEP `/32`s) so every Leaf can reach every other Leaf VTEP IP over ECMP.' },
      { term: 'Overlay Responsibility: Tenant Abstraction & Host Mobility', detail: 'Tenant IP subnets, default gateways, VRFs, and MAC addresses live strictly in the **Overlay** (Leaf VTEPs). Spine switches act as lean **BGP EVPN Route Reflectors** (or eBGP transit) and never instantiate tenant SVIs, tenant VRFs, or VXLAN encapsulation.' },
      { term: 'Spine Statelessness in the Data Plane', detail: 'Because Spines only forward outer IP packets addressed from `Src VTEP` to `Dst VTEP`, a Spine ASIC never parses the inner tenant Ethernet/IP frame or learns a single tenant MAC address. Tenant scale can grow to 500,000+ MAC/IP routes without expanding Spine hardware MAC/ARP tables.' },
      { term: 'Independent Control-Plane Fate Isolation', detail: 'If a tenant experiences an ARP storm, misconfigured duplicate IP, or BGP VRF route leak, the underlay OSPF/IS-IS/BGP session between Leaf and Spine remains completely insulated and unaffected.' }
    ],
    architectureDetails: [
      {
        term: 'Underlay vs Overlay Protocol & State Stack',
        title: 'Underlay vs Overlay Protocol & State Stack',
        detail: 'ASCII Layer Separation:\n```\nOVERLAY  : [Tenant VRF-A / L2VNI 10010] <=== MP-BGP EVPN (iBGP/eBGP) ===> [Tenant VRF-A]\n             (MACs, /32 Host IPs, Anycast GW — exists ONLY on Leaf VTEPs!)\n=========================================================================================\nUNDERLAY : [Leaf-1 Lo0: 10.10.255.1] ---> [Spine IP Routing] ---> [Leaf-2 Lo0: 10.10.255.2]\n             (P2P /31 Links, OSPF/IS-IS/eBGP, MTU 9216, Multicast/BUM Transport)\n```'
      },
      {
        term: 'Dual-Loopback Design: Router-ID vs NVE VTEP Source',
        title: 'Dual-Loopback Design: Router-ID vs NVE VTEP Source',
        detail: 'Best practice separates `Loopback0` (BGP/OSPF Router-ID and MP-BGP EVPN peering IP) from `Loopback1` (the `nve1` VTEP source IP). On **vPC VTEP** pairs, both Leafs share an identical secondary Anycast VTEP IP on `Loopback1`, while `Loopback0` remains globally unique per physical Leaf.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never redistribute tenant overlay routes into the underlay IGP (`redistribute bgp` into OSPF/IS-IS) and never use a tenant VRF interface as a BGP EVPN peering source. Mixing underlay and overlay routing tables collapses Spine statelessness, creates recursive tunnel routing loops (tunnel destination learned via the tunnel itself), and causes total fabric meltdown.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Validate the underlay completely (`ping <all-VTEP-Lo1> df-bit packet-size 9000` and full ECMP route convergence) *before* configuring `interface nve1` or `l2vpn evpn`. If an overlay change destabilizes a Leaf, shut down `interface nve1` cleanly while keeping the underlay routing table untouched so management and sibling VTEPs stay reachable.'
      },
          'Rollback: Remove any temporary overlay peering or NVE binding in reverse order and confirm clean underlay IGP ECMP before restoring prior traffic paths.'
        ],
    cliConfigs: [
      {
        title: 'Dual-Loopback Underlay Separation on NX-OS Leaf (Simulated evidence)',
        label: 'Dual-Loopback Underlay Separation on NX-OS Leaf (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  interface loopback0
    description UNDERLAY-ROUTER-ID-AND-EVPN-PEERING
    ip address 10.10.254.11/32
    ip router ospf UNDERLAY area 0.0.0.0
  interface loopback1
    description NVE-VTEP-SOURCE-ONLY
    ip address 10.10.255.11/32
    ip router ospf UNDERLAY area 0.0.0.0
  router ospf UNDERLAY
    router-id 10.10.254.11
    log-adjacency-changes`
      },
      {
        title: 'Verify Underlay Isolation & Recursive-Loop Freedom (Simulated evidence)',
        label: 'Verify Underlay Isolation & Recursive-Loop Freedom (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Confirm default VRF contains ONLY P2P and Loopback prefixes (zero tenant subnets)
show ip route vrf default
! Confirm Spine has zero tenant VRFs and zero NVE interfaces
show vrf
show nve peers
ping 10.10.255.12 source 10.10.255.11 df-bit packet-size 9000`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route vrf default` on both Leaf and Spine displays exclusively `/31` transit links and `/32` `Loopback0`/`Loopback1` addresses, `ping ... df-bit packet-size 9000` succeeds with zero fragmentation, and Spines report zero tenant VRFs.',
    comparisonTable: {
      title: 'Underlay IP Transport vs Overlay Virtual Network Boundaries',
      headers: ['Attribute', 'Underlay (Physical IP Transport)', 'Overlay (Virtual VXLAN/EVPN Fabric)'],
      rows: [
        ['VRF Context', 'Global `default` VRF only', 'Tenant VRFs (`VRF-PROD`, `VRF-DEV`) + L2VNIs'],
        ['Protocols Used', 'OSPF, IS-IS, or eBGP IPv4 Unicast (+ PIM if mcast)', 'MP-BGP `l2vpn evpn` + VXLAN UDP/4789'],
        ['Prefixes Carried', 'P2P `/31` links + `/32` Loopback0/Loopback1', 'EVPN Type-2 (MAC/IP), Type-3 (IMET), Type-5 (IP Prefix)'],
        ['Spine Involvement', 'L3 IP packet forwarding + Route Reflector', 'Data-plane unaware of tenant MACs/VRFs'],
        ['Target Convergence', 'Sub-second link failure via BFD + ECMP', 'Graceful VM/IP move via EVPN MAC Mobility']
      ]
    },
    troubleshooting: [
      {
        symptom: 'VXLAN tunnel flaps continuously (`NVE peer down/up` every few seconds) after advertising a supernet',
        causes: [
          'Remote VTEP `/32` loopback address was accidentally learned through an EVPN Type-5 overlay route or summary rather than the underlay.',
          'Recursive routing loop: encapsulating traffic to VTEP IP tries to resolve VTEP IP back into `nve1`.'
        ],
        resolution: [
          'Run `show ip route <remote-vtep-ip>` in `default` VRF and confirm next-hop resolves directly to physical P2P Spine interfaces, never to a VXLAN/IRB path.',
          'Add route-maps blocking `10.10.254.0/23` underlay loopback space from ever being advertised into tenant EVPN Type-5 tables.'
        ]
      },
      {
        symptom: 'Spine switch runs out of TCAM or LPM entries after onboarding 20 enterprise tenants',
        causes: [
          'Engineer mistakenly configured tenant SVIs and `vrf context` directly on Spine switches instead of Border Leafs.',
          'Tenant routes leaked into the underlay OSPF/BGP table.'
        ],
        resolution: [
          'Audit Spine `show vrf` and `show ip route summary`; remove all tenant VRFs from Spines and relocate external peering to dedicated Border Leafs.',
          'Enforce prefix-list filtering on Spine-Leaf underlay sessions permitting only underlay loopbacks and P2P subnets.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Underlay-First Commissioning & Loopback Isolation Verification',
      objectives: ['Build a clean dual-loopback underlay before enabling NVE', 'Prove Spine statelessness by checking Spine MAC and tenant VRF tables'],
      steps: [
        'Configure `Loopback0` (`10.10.254.x/32`) and `Loopback1` (`10.10.255.x/32`) on two Leafs and one Spine using OSPF area 0.',
        'Verify full VTEP-to-VTEP reachability with `ping 10.10.255.12 source 10.10.255.11 df-bit packet-size 9000`.',
        'Confirm on the Spine that `show mac address-table` contains zero tenant VM MACs and `show vrf` contains only `default` and `management`.'
      ]
    },
    interviewQA: [
      { q: 'Why do Nexus VXLAN EVPN fabrics allocate separate Loopback0 and Loopback1 interfaces on Leaf switches?', a: 'B1-B2: Loopback0 identifies the switch for BGP peering, while Loopback1 serves as the VXLAN VTEP tunnel endpoint. Senior Detail: Separating BGP Router-ID (`Loopback0`) from NVE source (`Loopback1`) is mandatory for **vPC Anycast VTEP**: both vPC Leaves keep unique `Loopback0` IPs for independent BGP EVPN sessions while sharing an identical secondary `/32` IP on `Loopback1`. Follow-up: What breaks if you advertise `Loopback1` only via summary routes? Remote VTEPs lose exact `/32` NVE peer resolution if an Anycast pair splits.', difficulty: 'Foundation' },
      { q: 'What does "Spine statelessness" mean in an Underlay/Overlay architecture, and how does it improve scaling?', a: 'B1-B2: Spines only route outer IP packets between VTEPs and never learn tenant MACs or VRFs. Senior Detail: Spine switches operate strictly on outer IPv4 headers (`Loopback1` to `Loopback1`) and host an MP-BGP EVPN Route Reflector control plane without installing tenant routes in hardware FIB/MAC tables. Thus Spine ASIC memory scales with switch count, not VM count. Follow-up: Where should external firewall or WAN peering attach if Spines are stateless? Dedicated **Border Leaf** (or Border Spine) nodes.', difficulty: 'Intermediate' },
      { q: 'Explain what happens if a Leaf switch learns a remote VTEP Loopback1 IP via the overlay instead of the underlay.', a: 'B1-B2: The switch creates a recursive routing loop and immediately drops the VXLAN tunnel. Senior Detail: To send a VXLAN packet to `10.10.255.12`, the Leaf looks up `10.10.255.12`; if that next-hop points back through an overlay VRF or SVI into `nve1`, encapsulation recurses infinitely and NX-OS tears down the NVE adjacency. Follow-up: How do you prevent this permanently? Filter underlay loopback ranges out of all tenant redistribution and EVPN Type-5 route-maps.', difficulty: 'Senior' },
      { q: 'Compare OSPF, IS-IS, and eBGP as the underlay routing protocol for a 64-Leaf Nexus 9000 VXLAN fabric.', a: 'B1-B2: OSPF and IS-IS are simple IGPs for loopbacks, while eBGP uses one unified protocol for both underlay and overlay. Senior Detail: OSPF is familiar and fast with `point-to-point` + BFD; IS-IS avoids IP dependency and scales larger L1/L2 areas; two-AS or multi-AS **eBGP** eliminates running two separate protocols (IGP + BGP) and isolates fault domains per rack via AS boundaries—at the cost of slightly more complex `next-hop-unchanged` and `retain route-target all` Spine rules for EVPN. Follow-up: Which underlay does Cisco NDFC (Nexus Dashboard Fabric Controller) support natively? OSPF, IS-IS, and eBGP.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 8365 — Network Virtualization Overlay Using EVPN', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 5. evpn5d2b-arch-vxlan-vs-evpn-split
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'evpn5d2b-arch-vxlan-vs-evpn-split',
    title: 'RFC 7348 VXLAN Data Plane vs RFC 7432/8365 MP-BGP EVPN Control Plane',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Dissect the exact packet encapsulation boundary of RFC 7348 VXLAN (MAC-in-UDP) from the RFC 7432/8365 MP-BGP EVPN control-plane signaling layer and map every 50-byte header overhead field.',
    tags: ['RFC 7348', 'RFC 7432', 'RFC 8365', 'VXLAN', 'MP-BGP EVPN', 'Encapsulation'],
    overview: 'Engineers frequently conflate **VXLAN** and **EVPN** as a single protocol, yet they operate on completely decoupled planes. **VXLAN (RFC 7348)** is purely a *data-plane* encapsulation format—wrapping an entire inner Ethernet frame inside UDP port `4789` and an outer IP header—with zero built-in control plane. **MP-BGP EVPN (RFC 7432 and RFC 8365)** is purely a *control-plane* protocol (Address Family `L2VPN` / `EVPN`, AFI 25 / SAFI 70) that distributes MAC, IP, and multicast reachability across VTEPs so forwarding tables populate proactively before packets ever cross the wire.',
    keyConcepts: [
      { term: 'VXLAN Encapsulation (RFC 7348) — 50-Byte IPv4 Overhead', detail: 'VXLAN prepends: Outer Ethernet (`14B`, or `18B` with 802.1Q tag) + Outer IPv4 (`20B`, Protocol `17` UDP) + Outer UDP (`8B`, Dst Port `4789`) + **VXLAN Header** (`8B`, Flags `0x08` + 24-bit **VNI**) = **50 bytes** untagged (**54 bytes** tagged) ahead of the original inner Ethernet frame.' },
      { term: 'MP-BGP EVPN Control Plane (RFC 7432 / RFC 8365)', detail: 'Originally designed for MPLS PBB/L2VPN in RFC 7432 and adapted to IP NVO3 encapsulations (VXLAN, NVGRE, MPLS-over-GRE) in RFC 8365. EVPN defines standardized NLRI route types—Type-2 (MAC/IP), Type-3 (Inclusive Multicast), Type-5 (IP Prefix)—carried over standard MP-BGP sessions.' },
      { term: 'Decoupled Transport Flexibility', detail: 'Because EVPN signals *intent* (`MAC M1 / IP I1 sits behind VTEP V1 on VNI X`) via BGP Extended Communities (`encap:vxlan`), the exact same EVPN control plane can drive VXLAN today, SRv6 or MPLS over DCI tomorrow, without changing endpoint semantics.' },
      { term: 'Data-Plane Hardware Offload on Cloud Scale ASICs', detail: 'In NX-OS 10.4(x), `nv overlay evpn` couples the BGP EVPN RIB/L2RIB control plane to the Cloud Scale ASIC VXLAN encap/decap pipeline, programming local MAC/IP adjacencies and remote VTEP next-hops directly into hardware forwarding tables at line rate.' }
    ],
    architectureDetails: [
      {
        term: 'RFC 7348 VXLAN Frame Byte-by-Byte Layout',
        title: 'RFC 7348 VXLAN Frame Byte-by-Byte Layout',
        detail: 'ASCII VXLAN Packet Format (+50B Overhead):\n```\n+----------------+------------+---------+--------------+-----------------------+\n| Outer Eth (14B)| Outer IPv4 | Outer   | VXLAN (8B)   | Original Inner Frame  |\n| Dst/Src MAC    | (20B)      | UDP (8B)| Flags: 0x08  | Inner Eth + Payload   |\n| Type: 0x0800   | Proto: 17  | Dst:4789| VNI (24-bit) | (1500B+ -> 1550B tot) |\n+----------------+------------+---------+--------------+-----------------------+\n| <----------------- 50 Bytes Outer Encapsulation -----------------> | (No Inner FCS)\n```'
      },
      {
        term: 'EVPN AFI/SAFI Control-Plane Plane Separation',
        title: 'EVPN AFI/SAFI Control-Plane Plane Separation',
        detail: 'BGP EVPN (`address-family l2vpn evpn`) uses AFI `25` and SAFI `70`. Nexus leaves run `nv overlay evpn` globally alongside `feature nv overlay` and `feature bgp`, separating control-plane route reflection (on Spines) from hardware VXLAN tunnel termination (exclusively on `interface nve1` at Leaves).'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never enable `address-family l2vpn evpn` in BGP without first enabling `nv overlay evpn` globally and configuring `send-community extended` on every EVPN neighbor! Omitting `send-community extended` strips Route Targets and VXLAN encapsulation communities (`Encap:8`), causing BGP to receive EVPN routes that are silently ignored and never imported into L2RIB or NVE.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before activating `l2vpn evpn` peering on a production Leaf, verify neighbor capabilities via `show bgp l2vpn evpn summary` in a maintenance window and capture `checkpoint pre-evpn-peering`. If missing extended communities or malformed Route Targets pollute tables, `soft-reset` or `rollback running-config checkpoint pre-evpn-peering` cleanly purges L2RIB.'
      }
    ],
    cliConfigs: [
      {
        title: 'Enable VXLAN Data Plane & MP-BGP EVPN Control Plane on NX-OS 10.4(x) (Simulated evidence)',
        label: 'Enable VXLAN Data Plane & MP-BGP EVPN Control Plane on NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  feature bgp
  feature nv overlay
  nv overlay evpn
  !
  router bgp 65001
    router-id 10.10.254.11
    neighbor 10.10.254.101 remote-as 65001
      description SPINE-1-RR
      update-source loopback0
      address-family l2vpn evpn
        send-community
        send-community extended`
      },
      {
        title: 'Inspect EVPN Control Plane vs VXLAN Data Plane Tables (Simulated evidence)',
        label: 'Inspect EVPN Control Plane vs VXLAN Data Plane Tables (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Control-plane verification (MP-BGP -> L2RIB)
show bgp l2vpn evpn summary
show l2route evpn mac all
! Data-plane verification (NVE VXLAN peers & encap counters)
show nve interface nve1 detail
show nve peers`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary` shows `Established` peering with `State/PfxRcd` populated, `show l2route evpn mac all` displays local and remote MAC-to-VTEP bindings, and `show nve peers` confirms hardware-programmed VXLAN peers in `UP` state.',
    comparisonTable: {
      title: 'Plane-by-Plane Separation: RFC 7348 VXLAN vs RFC 7432/8365 EVPN',
      headers: ['Dimension', 'VXLAN (RFC 7348)', 'MP-BGP EVPN (RFC 7432 / RFC 8365)'],
      rows: [
        ['Architectural Plane', 'Data Plane (packet encapsulation & forwarding)', 'Control Plane (signaling MAC/IP/VTEP state)'],
        ['Header / Wire Format', 'Outer Eth + IP + UDP/4789 + 8B VXLAN (24-bit VNI)', 'TCP/179 BGP AFI=25 SAFI=70 NLRI + Ext Communities'],
        ['How Remote MACs Are Learned', 'Without EVPN: multicast flood-and-learn only', 'Proactive control-plane BGP Type-2 advertisements'],
        ['Loop & Split-Horizon', 'VTEP never reflects VXLAN ingress back to VXLAN', 'BGP AS-Path / Cluster-ID + EVPN ESI Split-Horizon'],
        ['MTU Impact', '+50 bytes IPv4 (+54B if outer 802.1Q) per frame', 'Control plane only (TCP MSS independent of data MTU)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'BGP EVPN routes appear in `show bgp l2vpn evpn` but never populate `show l2route evpn mac all` or `show mac address-table`',
        causes: [
          '`send-community extended` is missing on the Leaf or Spine Route Reflector BGP session, stripping Route Targets and VXLAN encapsulation communities.',
          'Route-Target import mismatch between the originating Leaf and receiving Leaf `evpn` VNI configuration.'
        ],
        resolution: [
          'Inspect `show bgp l2vpn evpn <prefix>` and check for `Extended Community: RT:... ENCAP:8`.',
          'Add `send-community extended` under `address-family l2vpn evpn` on all Leafs and Spine RRs, then run `clear bgp l2vpn evpn * soft in`.'
        ]
      },
      {
        symptom: 'TCP traffic inside VXLAN hangs on large HTTP/TLS payloads while ICMP pings at 1400 bytes succeed',
        causes: [
          'Host NIC sends 1500-byte TCP segments with DF bit; adding 50 bytes of VXLAN overhead creates 1550-byte frames that exceed a 1500-byte underlay link.',
          'Path MTU Discovery (PMTUD) ICMP Frag-Needed messages fail to traverse firewall or underlay ACLs.'
        ],
        resolution: [
          'Test underlay jumbo reachability with `ping <remote-vtep> df-bit packet-size 1550` and `9000`.',
          'Enforce `mtu 9216` on every physical underlay interface across all Leafs and Spines.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing EVPN Control-Plane Routes into NVE Hardware Data Plane',
      objectives: ['Differentiate BGP EVPN RIB (`show bgp l2vpn evpn`) from L2RIB (`show l2route`) and NVE peers', 'Verify the 50-byte VXLAN header overhead in packet captures'],
      steps: [
        'Enable `feature nv overlay`, `nv overlay evpn`, and `address-family l2vpn evpn` with `send-community extended`.',
        'Verify a remote VM MAC in `show bgp l2vpn evpn`, trace its import into `show l2route evpn mac all`, and confirm the VTEP peer in `show nve peers`.',
        'Calculate exact MTU required on an underlay link carrying inner 9000-byte jumbo VM frames over tagged outer VXLAN (`9000 + 14 + 54 = 9068 bytes`).'
      ]
    },
    interviewQA: [
      { q: 'What is the exact byte overhead of RFC 7348 VXLAN over IPv4, and which header fields make up that total?', a: 'B1-B2: Standard VXLAN over IPv4 adds 50 bytes (or 54 bytes if the outer Ethernet link uses an 802.1Q VLAN tag). Senior Detail: The overhead comprises 14B Outer Ethernet + 20B Outer IPv4 + 8B Outer UDP (dst port 4789) + 8B VXLAN Header (Flags + 24-bit VNI) = 50B, noting the inner Ethernet FCS is stripped before encapsulation. Follow-up: What minimum MTU must underlay links support for standard 1500B tenant frames? 1550 bytes (1554B if outer tagged), though 9216 bytes is standard DC practice.', difficulty: 'Foundation' },
      { q: 'Why must `send-community extended` be explicitly configured under `address-family l2vpn evpn` on Nexus NX-OS?', a: 'B1-B2: EVPN depends on BGP Extended Communities to carry Route Targets, Encapsulation Type, and Router MACs. Senior Detail: Without `send-community extended`, NX-OS strips Extended Communities across iBGP/eBGP boundaries, removing the RT needed for VNI/VRF import, the `ENCAP:8` VXLAN flag, and the `Router MAC` needed for L3 asymmetric/symmetric IRB forwarding. Follow-up: What CLI command confirms communities are arriving? `show bgp l2vpn evpn vni <vni>`.', difficulty: 'Intermediate' },
      { q: 'Explain the relationship between MP-BGP EVPN, L2RIB, and `interface nve1` inside NX-OS 10.4(x).', a: 'B1-B2: BGP learns routes from the fabric, L2RIB brokers them, and NVE1 programs the VXLAN tunnels in hardware. Senior Detail: BGP `l2vpn evpn` exchanges NLRIs with Spines/peers and passes valid MAC/IP routes into the **Layer 2 Routing Information Base (L2RIB)** (`show l2route`). L2RIB arbitrates local vs remote MAC mobility and pushes winning VTEP bindings to `nve` and `ufdm`/ASIC hardware tables. Follow-up: Which CLI verifies if BGP learned a MAC that L2RIB rejected? Compare `show bgp l2vpn evpn` against `show l2route evpn mac all`.', difficulty: 'Senior' },
      { q: 'Why does RFC 8365 separate EVPN signaling from VXLAN encapsulation, and how does this benefit future migration to IPv6 underlays or SRv6?', a: 'B1-B2: Separating control plane from data plane lets you swap the tunnel format without redesigning BGP EVPN routing. Senior Detail: Because RFC 8365 treats VXLAN as just one encapsulation attribute (`Encap Type 8`) inside BGP Extended Communities, migrating from IPv4 VXLAN to IPv6 VXLAN or SRv6 alters the outer transport and encap community while keeping Type-2/Type-5 EVPN workflows, tenant VRFs, and automation models intact. Follow-up: Does NX-OS require `nv overlay evpn` before `router bgp` EVPN AF activates? Yes, `nv overlay evpn` unlocks the EVPN control-plane glue.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7348 — VXLAN Encapsulation Specification', url: REFS.rfc7348 },
      { label: 'RFC 7432 — BGP MPLS-Based Ethernet VPN', url: REFS.rfc7432 },
      { label: 'RFC 8365 — Network Virtualization Overlay Using EVPN', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 6. evpn5d2b-arch-vtep-nve-terminology
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'evpn5d2b-arch-vtep-nve-terminology',
    title: 'Foundational EVPN Lexicon: VTEP, NVE Logical Interface, VNID, IRB, RMAC & Tenant VRF',
    level: 'Foundation',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master the exact NX-OS object model linking VLANs, VNIDs, NVE1 logical tunnel interfaces, Distributed Anycast Gateways (IRB), System Router MACs (RMAC), and Tenant L3VNI VRFs.',
    tags: ['VTEP', 'NVE', 'VNID', 'IRB', 'Router MAC', 'L3VNI', 'VRF'],
    overview: 'Operational fluency in VXLAN BGP EVPN starts with mapping abstract RFC terms onto concrete **Cisco NX-OS** configuration objects. A **VTEP (VXLAN Tunnel Endpoint)** is the switch role that originates and terminates tunnels; in NX-OS, that endpoint is instantiated as the logical **`interface nve1`** bound to a loopback source IP. Every tenant broadcast domain maps to an **L2VNI (VNID)**, every routed tenant VRF maps to an **L3VNI**, SVI gateways perform **Integrated Routing and Bridging (IRB)**, and every VTEP stamps its **Router MAC (RMAC)** into EVPN Type-2/Type-5 routes for symmetric L3 VXLAN forwarding.',
    keyConcepts: [
      { term: 'VTEP vs NVE Logical Interface (`nve1`)', detail: 'A **VTEP** is the architectural entity (hardware Leaf ASIC or virtual hypervisor vSwitch) performing VXLAN encapsulation/decapsulation. On Nexus 9000, the VTEP is configured via a single logical **`interface nve1`** using `source-interface loopback1` and `host-reachability protocol bgp`.' },
      { term: 'VNID / VNI: L2VNI vs L3VNI', detail: 'The 24-bit **VXLAN Network Identifier (VNID)** tags inner frames. An **L2VNI** maps 1:1 to a local VLAN (`vn-segment`) for Layer 2 bridging across Leaves; an **L3VNI** maps 1:1 to a **Tenant VRF** (`vni 50001` + `associate-vrf`) solely to carry routed inter-subnet traffic between VTEPs.' },
      { term: 'IRB (Integrated Routing and Bridging) & Anycast Gateway', detail: '**IRB** allows a Leaf to both bridge within a VLAN/L2VNI and route between VLANs via an SVI (`interface Vlan10`). Configuring the exact same IP and `fabric forwarding anycast-gateway-mac` on every Leaf gives VMs an always-local **Distributed Anycast Gateway**.' },
      { term: 'System Router MAC (RMAC)', detail: 'Each VTEP possesses a unique **Router MAC** (its system/VDC MAC, advertised in BGP Extended Community `Router MAC`). During Symmetric IRB routing, the ingress VTEP rewrites the inner destination MAC to the egress VTEP’s RMAC over the **L3VNI** so the egress VTEP immediately knows to perform an L3 VRF lookup rather than an L2 bridge.' }
    ],
    architectureDetails: [
      {
        term: 'NX-OS Object Binding Chain (VLAN -> L2VNI -> NVE -> VRF -> L3VNI)',
        title: 'NX-OS Object Binding Chain (VLAN -> L2VNI -> NVE -> VRF -> L3VNI)',
        detail: 'ASCII Object Binding Map:\n```\n[Host VLAN 10] --vn-segment 10010--> [nve1: member vni 10010] (L2VNI)\n      |\n[interface Vlan10] (Anycast GW IP + anycast-gateway-mac)\n      |--vrf member TENANT-A--> [vrf context TENANT-A: vni 50001]\n                                       |\n                     [interface Vlan500: vn-segment 50001] (L3VNI SVI)\n                                       |\n                     [nve1: member vni 50001 associate-vrf]\n```'
      },
      {
        term: 'Symmetric IRB Forwarding Sequence Using RMAC',
        title: 'Symmetric IRB Forwarding Sequence Using RMAC',
        detail: 'When VM-A (VLAN 10, Leaf-1) pings VM-B (VLAN 20, Leaf-2) in `TENANT-A`, Leaf-1 routes locally from VLAN 10 to `VRF TENANT-A`, encapsulates inside **L3VNI 50001** with inner `Dst-MAC = Leaf-2 RMAC`, and sends to Leaf-2. Leaf-2 recognizes its own RMAC + L3VNI 50001, routes to VLAN 20, and bridges to VM-B.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never reuse an L2VNI number as an L3VNI, and never forget `ip forward` (or `ipv6 forward`) on the L3VNI SVI (`interface Vlan500`). Without `ip forward` on the transit L3VNI SVI, NX-OS skips IP routing on decapsulated L3VNI packets and drops all inter-subnet routed tenant traffic silently.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Verify `fabric forwarding anycast-gateway-mac` consistency across every Leaf before instantiating tenant SVIs, and capture `checkpoint pre-vni-binding`. If a mis-mapped `vn-segment` causes cross-VLAN leakage, immediately `shutdown` the affected `member vni` under `interface nve1` or roll back via `rollback running-config checkpoint pre-vni-binding`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Core NX-OS VTEP, L2VNI, L3VNI, IRB & Anycast Gateway Bindings (Simulated evidence)',
        label: 'Core NX-OS VTEP, L2VNI, L3VNI, IRB & Anycast Gateway Bindings (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  feature interface-vlan
  feature vn-segment-vlan-based
  fabric forwarding anycast-gateway-mac 0000.2222.3333
  ! L2VNI + Tenant L3VNI VLAN definitions
  vlan 10
    vn-segment 10010
  vlan 500
    name L3VNI-TENANT-A
    vn-segment 50001
  ! Tenant VRF bound to L3VNI
  vrf context TENANT-A
    vni 50001
    rd auto
    address-family ipv4 unicast
      route-target both auto evpn
  ! L3VNI Transit SVI & Anycast IRB Gateway SVI
  interface Vlan500
    no shutdown
    vrf member TENANT-A
    ip forward
  interface Vlan10
    no shutdown
    vrf member TENANT-A
    ip address 10.20.10.1/24
    fabric forwarding mode anycast-gateway
  ! Logical NVE1 VTEP interface
  interface nve1
    no shutdown
    host-reachability protocol bgp
    source-interface loopback1
    member vni 10010
      ingress-replication protocol bgp
    member vni 50001 associate-vrf`
      },
      {
        title: 'Inspect VTEP RMAC, NVE VNI State & Anycast Gateway Bindings (Simulated evidence)',
        label: 'Inspect VTEP RMAC, NVE VNI State & Anycast Gateway Bindings (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve interface nve1 detail
show nve vni
show fabric forwarding anycast-gateway-mac
show vrf TENANT-A detail`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve interface nve1 detail` lists `Source-If: loopback1`, `Host-Reach-Proto: BGP`, and a valid `Router-Mac`, while `show nve vni` displays `10010` (`L2`, `CP`, `UP`) and `50001` (`L3 [TENANT-A]`, `CP`, `UP`).',
    troubleshooting: [
      {
        symptom: 'Intra-VLAN L2 bridging across Leafs works on VNI 10010, but inter-VLAN L3 routing across Leafs fails completely',
        causes: [
          'Transit L3VNI SVI (`interface Vlan500`) is missing `ip forward` or is administratively down.',
          'Missing `member vni 50001 associate-vrf` under `interface nve1`, or `vni 50001` omitted inside `vrf context TENANT-A`.'
        ],
        resolution: [
          'Verify `show nve vni` confirms `50001` appears as `Type: L3 [TENANT-A]` and `State: Up`.',
          'Ensure `interface Vlan500` is `no shutdown`, bound to `vrf member TENANT-A`, and configured with `ip forward`.'
        ]
      },
      {
        symptom: 'VMs fail to reach their default gateway after vMotion from Leaf-1 to Leaf-2',
        causes: [
          'Global `fabric forwarding anycast-gateway-mac` differs between Leaf-1 and Leaf-2, breaking host ARP cache after vMotion.',
          'Leaf-2 lacks `fabric forwarding mode anycast-gateway` on `interface Vlan10`.'
        ],
        resolution: [
          'Run `show fabric forwarding anycast-gateway-mac` on all Leaves and enforce identical virtual MAC (`0000.2222.3333`).',
          'Verify `show ip interface Vlan10` confirms `Anycast Gateway` enabled on every Leaf hosting VLAN 10.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Constructing the Complete NX-OS VTEP & IRB Object Chain',
      objectives: ['Bind VLAN -> L2VNI -> NVE1 and VRF -> L3VNI -> SVI -> NVE1 without missing directives', 'Verify Router MAC advertisement in EVPN Type-2/Type-5 routes'],
      steps: [
        'Configure `fabric forwarding anycast-gateway-mac 0000.2222.3333` and create VLAN 10 (`vn-segment 10010`) plus VLAN 500 (`vn-segment 50001`).',
        'Bind `vrf context TENANT-A` to `vni 50001`, create `interface Vlan500` with `ip forward`, and create `interface Vlan10` with `fabric forwarding mode anycast-gateway`.',
        'Inspect `show nve interface nve1 detail` and `show bgp l2vpn evpn` to trace how `Router-Mac` appears on exported routes.'
      ]
    },
    interviewQA: [
      { q: 'What is the difference between a VTEP and `interface nve1` in Cisco NX-OS?', a: 'B1-B2: VTEP is the architectural role of a VXLAN tunnel switch, and `nve1` is the logical NX-OS interface that creates it. Senior Detail: Any switch or hypervisor performing VXLAN encapsulation/decapsulation is a VTEP. On Nexus 9000, NX-OS instantiates that VTEP as one logical `interface nve1` anchored to `source-interface loopback1`, binding L2VNIs and L3VNIs. Follow-up: Can a single Nexus 9300 carry multiple `nve` interfaces? No, NX-OS supports a single `nve1` instance per switch.', difficulty: 'Foundation' },
      { q: 'Why does Symmetric IRB require an L3VNI SVI with `ip forward` even though no hosts ever reside in that L3VNI VLAN?', a: 'B1-B2: The L3VNI SVI provides the internal routing hook NX-OS needs to route decapsulated tenant VRF packets. Senior Detail: Even though L3VNI VLAN 500 carries zero access ports or IP addresses, NX-OS requires `interface Vlan500` with `vrf member TENANT-A` and `ip forward` so the ASIC associates decapsulated L3VNI frames (addressed to its Router MAC) with the tenant VRF FIB table. Follow-up: What happens if `ip forward` is missing? Inter-VTEP L3 routing silently drops.', difficulty: 'Intermediate' },
      { q: 'How does the System Router MAC (RMAC) tell an egress VTEP whether to bridge or route an incoming VXLAN packet?', a: 'B1-B2: If the inner destination MAC equals the egress VTEP’s Router MAC inside an L3VNI, the switch routes the packet instead of bridging it. Senior Detail: In Symmetric IRB, Leaf-1 sets the inner destination MAC to Leaf-2’s RMAC (learned via BGP EVPN Extended Community) and tags the outer VXLAN header with the tenant’s L3VNI. Leaf-2 sees its own RMAC + L3VNI, performs an L3 VRF lookup toward the destination VM, and rewrites L2 headers cleanly. Follow-up: Why must RMAC be unique per Leaf (or shared per vPC VTEP pair)? To identify the exact egress routing engine.', difficulty: 'Senior' },
      { q: 'Explain why `fabric forwarding anycast-gateway-mac` must be globally identical on every Leaf hosting an EVPN Distributed Anycast Gateway.', a: 'B1-B2: So a VM moving between racks keeps using the exact same gateway MAC address without waiting for ARP to time out. Senior Detail: Every Leaf instantiates the same gateway IP (`10.20.10.1/24`) and virtual MAC (`0000.2222.3333`) locally. When a VM live-migrates from Leaf-1 to Leaf-2, its OS ARP cache still maps `10.20.10.1 -> 0000.2222.3333`; if Leaf-2 used a different hardware MAC, return or outbound frames would fail until ARP expires. Follow-up: Why doesn’t having identical gateway MACs on 50 Leaves cause MAC flapping? Because EVPN does not flood/advertise the Anycast Gateway MAC as a host route across NVE.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 8365 — Network Virtualization Overlay Using EVPN', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 7. evpn5d2b-arch-vlan-vs-vni
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'evpn5d2b-arch-vlan-vs-vni',
    title: 'VLAN vs VNI Scaling: 12-Bit 4094 Limits vs 24-Bit 16M Fabric-Wide Segmentation',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Contrast IEEE 802.1Q 12-bit switch-local VLAN significance against VXLAN 24-bit 16-million VNI global namespace scaling, port-local VLAN translation, and NX-OS hardware scale ceilings.',
    tags: ['VLAN', 'VNI', '802.1Q', '16 Million', 'Port-Local VLAN', 'Scale'],
    overview: 'Traditional multi-tenant clouds collided brutally with IEEE 802.1Q’s **12-bit VLAN header**, which caps an entire bridged fabric at **4,094 usable VLANs** (minus reserved internal ranges). VXLAN resolves this bottleneck with a **24-bit VXLAN Network Identifier (VNI)** supporting **16,777,216 (`16M`) logical segments** across the fabric. Crucially, while a VNID is fabric-wide, VLAN IDs on a VXLAN Leaf switch can revert to **per-switch or even per-port local significance**, allowing two independent tenants on different racks to reuse local VLAN 100 while encapsulating into completely isolated VNIs (`10100` vs `20100`).',
    keyConcepts: [
      { term: '12-Bit IEEE 802.1Q (~4K) vs 24-Bit VXLAN (16M)', detail: '802.1Q reserves 12 bits (`0–4095`, with `0` and `4095` reserved, leaving `1–4094`, plus NX-OS `system vlan` reservations). VXLAN embeds a 24-bit VNI (`0` to `16,777,215`), enabling cloud providers and large enterprises to assign deterministic, non-overlapping segment IDs across thousands of tenants.' },
      { term: 'Fabric-Wide VNI vs Switch-Local VLAN Significance', detail: 'In a VXLAN EVPN fabric, the **VNI** is the global currency on the wire (`VNI 10010` means Tenant-A Web on every Leaf). Local **VLAN IDs** only map host ports to VNIs inside each Leaf (`vlan 10 -> vn-segment 10010` on Leaf-1, or `vlan 50 -> vn-segment 10010` on Leaf-2 if asymmetric mapping is needed).' },
      { term: 'Per-Port VLAN Significance (`port-local vlan`)', detail: 'If two customers on the *same* Leaf switch both send 802.1Q VLAN 100 tags on separate physical ports, NX-OS **VLAN translation (`switchport vlan mapping`)** translates Port Eth1/1 VLAN 100 -> internal VLAN 2001 (`VNI 10100`) and Port Eth1/2 VLAN 100 -> internal VLAN 2002 (`VNI 20100`).' },
      { term: 'Hardware ASIC Table Realities vs Theoretical 16M Limit', detail: 'Although the VXLAN header carries 24 bits (16M VNIs), no single physical Leaf ASIC supports 16M simultaneous local SVIs or bridge domains. A Nexus 9300-FX3 typically scales to ~2,000–4,000 active local VNIs per switch, while the *fabric overall* scales well beyond 4,094 unique VNIs across hundreds of Leaves.' }
    ],
    architectureDetails: [
      {
        term: 'Per-Port VLAN Mapping to Distinct Global VNIs',
        title: 'Per-Port VLAN Mapping to Distinct Global VNIs',
        detail: 'ASCII VLAN-to-VNI Decoupling:\n```\nCustomer A (Port Eth1/1, Tag 100) --vlan mapping 100->2001--> [VNI 10100] ==>\nCustomer B (Port Eth1/2, Tag 100) --vlan mapping 100->2002--> [VNI 20100] ==>\n  (Same wire tag 100 on both ports, zero cross-talk in fabric!)\n  Note: Keep internal VLANs 3968-4094 free (NX-OS system reserved range).\n```'
      },
      {
        term: 'Deterministic VLAN-to-VNI Numbering Convention',
        title: 'Deterministic VLAN-to-VNI Numbering Convention',
        detail: 'Most enterprises adopt a predictable mapping formula such as `L2VNI = 10000 + VLAN_ID` (VLAN 25 -> VNI 10025) and `L3VNI = 50000 + VRF_ID` when total segments stay under 4,000, switching to tenant-prefixed VNI blocks (`100000+`) only when per-port VLAN translation or multi-pod segment reuse is required.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Before configuring `switchport vlan mapping` on Nexus 9000 Cloud Scale switches, verify hardware compatibility (`Nexus 9300-EX/FX/FX2/FX3/GX`) and ensure `system vlan` internal reserved ranges (`3968–4094` by default) are never used as mapped internal VLANs. Also never mismatch VLAN-to-VNI bindings unintentionally across a vPC peer pair—every vPC member VLAN must map to the identical VNI on both peers.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Capture `checkpoint pre-vlan-vni-map` and verify `show system internal vlan` before altering `vn-segment` or `switchport vlan mapping` assignments. Removing or changing a `vn-segment` on an active VLAN briefly interrupts bridging; restore via `rollback running-config checkpoint pre-vlan-vni-map`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Standard 1:1 VLAN-to-VNI vs Per-Port VLAN Translation on NX-OS 10.4(x) (Simulated evidence)',
        label: 'Standard 1:1 VLAN-to-VNI vs Per-Port VLAN Translation on NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  ! Internal VLANs mapped to distinct global VNIs
  vlan 2001
    name CUST-A-WEB
    vn-segment 10100
  vlan 2002
    name CUST-B-WEB
    vn-segment 20100
  ! Per-port VLAN translation allowing both customers to send VLAN 100
  interface Ethernet1/1
    description CUSTOMER-A-TAG-100
    switchport
    switchport mode trunk
    switchport vlan mapping enable
    switchport vlan mapping 100 2001
    switchport trunk allowed vlan 2001
  interface Ethernet1/2
    description CUSTOMER-B-TAG-100
    switchport
    switchport mode trunk
    switchport vlan mapping enable
    switchport vlan mapping 100 2002
    switchport trunk allowed vlan 2002`
      },
      {
        title: 'Audit VLAN-to-VNI Bindings, Reserved VLANs & Hardware Scale (Simulated evidence)',
        label: 'Audit VLAN-to-VNI Bindings, Reserved VLANs & Hardware Scale (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vlan vn-segment
show interface Ethernet1/1 vlan mapping
show system vlan reserved
show system internal platform capacity`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vlan vn-segment` lists `2001 -> 10100` and `2002 -> 20100`, `show interface Ethernet1/1 vlan mapping` confirms ingress tag `100` translated to `2001`, and `show system vlan reserved` verifies `3968–4094` remains untouched.',
    comparisonTable: {
      title: 'IEEE 802.1Q VLAN vs VXLAN 24-Bit VNI Architecture',
      headers: ['Parameter', 'IEEE 802.1Q VLAN', 'VXLAN VNI (VNID)'],
      rows: [
        ['Header Bit Width', '12 bits (`4,096` total; `~3,967` usable on NX-OS)', '24 bits (`16,777,216` total segments)'],
        ['Scope of Significance', 'Fabric-wide in STP; switch/port-local in VXLAN', 'Strictly fabric-wide across all VTEPs'],
        ['Overlapping ID Support', 'Impossible across shared L2 trunks', 'Supported via Leaf `switchport vlan mapping`'],
        ['Hardware Bottleneck', 'STP instances + global VLAN table (~4K)', 'Per-Leaf local BD/SVI count (~2K–4K), fabric-wide >4K']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Customer B traffic on `Eth1/2` VLAN 100 drops after enabling `switchport vlan mapping 100 2002`',
        causes: [
          'Engineer forgot to include the translated internal VLAN `2002` in `switchport trunk allowed vlan 2002` (kept `100` instead).',
          'Missing `switchport vlan mapping enable` on the physical or port-channel interface.'
        ],
        resolution: [
          'Check `show interface Ethernet1/2 vlan mapping` and `show interface Ethernet1/2 trunk`.',
          'Ensure `switchport trunk allowed vlan` permits the *translated* internal VLAN (`2002`), not the customer wire tag (`100`).'
        ]
      },
      {
        symptom: 'Cross-Leaf vPC traffic fails for one VLAN after expanding VNI space',
        causes: [
          'Leaf-1 mapped VLAN 2001 to VNI `10100` while vPC partner Leaf-2 mapped VLAN 2001 to VNI `10101` (or omitted `vn-segment`).',
          'vPC consistency check fails or silently drops mismatched VNI encapsulations.'
        ],
        resolution: [
          'Run `show vlan vn-segment` and `show vpc consistency-parameters vlans` on both vPC peers.',
          'Align identical `vn-segment` values on both vPC Leaves for all shared vPC VLANs.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Overlapping Customer VLAN 100 Translation into Distinct VNIs',
      objectives: ['Configure per-port VLAN translation on NX-OS', 'Verify that global VNI scale transcends the 4094 VLAN limit across multiple Leaves'],
      steps: [
        'Configure VLAN 2001 (`vn-segment 10100`) and VLAN 2002 (`vn-segment 20100`) on Leaf-1.',
        'Enable `switchport vlan mapping` on two trunk ports so external tag `100` maps to `2001` on `Eth1/1` and `2002` on `Eth1/2`.',
        'Verify with `show vlan vn-segment` and explain why Leaf-2 can map `Eth1/5` VLAN `100` directly to `vlan 100 -> vn-segment 10100` without needing VLAN `2001`.'
      ]
    },
    interviewQA: [
      { q: 'How many usable segments does VXLAN support compared to IEEE 802.1Q, and where does that 24-bit identifier sit?', a: 'B1-B2: VXLAN supports 16 million segments via a 24-bit VNI, compared to 4,094 VLANs in 12-bit 802.1Q. Senior Detail: The 24-bit VNI occupies bytes 4–6 of the 8-byte VXLAN header (`0` to `16,777,215`), overcoming the 4,094 VLAN limit of Ethernet trunks across multi-tenant clouds. Follow-up: What VLAN range does NX-OS reserve internally by default? VLANs `3968–4094`.', difficulty: 'Foundation' },
      { q: 'If two Leaves assign different local VLAN IDs (`VLAN 10` on Leaf-1, `VLAN 50` on Leaf-2) to the same `vn-segment 10010`, can VMs communicate?', a: 'B1-B2: Yes, because the inner 802.1Q tag is stripped before VXLAN encapsulation and only the VNI travels across the fabric. Senior Detail: Ingress Leaf-1 strips local VLAN 10, encapsulates into `VNI 10010`, and egress Leaf-2 maps `VNI 10010` into its local `VLAN 50` bridge domain. Local VLAN IDs only need to match between a vPC pair sharing dual-homed hosts. Follow-up: Why do most enterprises still keep VLAN-to-VNI mappings uniform across Leaves? Operational simplicity and automation readability.', difficulty: 'Intermediate' },
      { q: 'A multi-tenant colocation provider has 6,000 customer networks across 100 Nexus Leaves, even though each Leaf ASIC only supports ~3,000 local VNIs. Is this valid?', a: 'B1-B2: Yes, because not every Leaf hosts every customer, so fabric-wide VNIs can exceed single-switch limits. Senior Detail: Each Leaf only instantiates the VNIs (`member vni`) required by tenants physically attached to that rack, staying under its ~2K–4K local hardware BD limit while the overall fabric and BGP Route Reflectors seamlessly carry 6,000+ VNIs. Follow-up: Which feature helps avoid allocating every VNI on every Leaf? BGP EVPN Route-Target Constraint (`retain route-target all` disabled on Leaves; automatic RT filtering).', difficulty: 'Senior' },
      { q: 'On a Nexus 93180YC-FX3, two tenants connect to separate ports on the same Leaf and both require 802.1Q tag 100. Walk through the exact NX-OS translation mechanics and gotchas.', a: 'B1-B2: Use per-port VLAN mapping (`switchport vlan mapping`) to translate external tag 100 into two unique internal VLANs bound to separate VNIs. Senior Detail: Enable `switchport vlan mapping enable` and map `100 -> 2001` (`VNI 10100`) on `Eth1/1` and `100 -> 2002` (`VNI 20100`) on `Eth1/2`, ensuring `trunk allowed vlan` permits the **internal** VLANs (`2001`, `2002`), not `100`. Gotcha: If `Eth1/1` is part of a vPC, both vPC peers must mirror the exact internal VLAN and mapping. Follow-up: Does VLAN translation consume extra TCAM? Yes, ingress/egress VLAN translation table entries.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7348 — VXLAN Encapsulation Specification', url: REFS.rfc7348 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlanBook104 }
    ]
  });

  // =========================================================================
  // 8. evpn5d2b-arch-network-virt-tenancy
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'evpn5d2b-arch-network-virt-tenancy',
    title: 'Network Virtualization & Multi-Tenancy: L2VNI/L3VNI Isolation & Enterprise Segmentation',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Design end-to-end multi-tenant VXLAN EVPN segmentation using VRFs, L3VNIs, Route Targets, overlapping RFC 1918 IP spaces, and controlled Border-Leaf firewall stitching.',
    tags: ['Multi-Tenancy', 'VRF', 'L2VNI', 'L3VNI', 'Segmentation', 'Overlapping IP'],
    overview: 'Before VXLAN EVPN, achieving strict multi-tenant Layer 2 and Layer 3 isolation required **VRF-Lite**—painfully configuring separate sub-interfaces and routing adjacencies on every single hop across the network. **Network Virtualization** over VXLAN EVPN collapses multi-hop VRF-Lite into edge-only provisioning: Spines remain completely tenant-agnostic while each tenant receives a private **VRF**, dedicated **L3VNI** for routed isolation, private **L2VNIs** for bridged tiers, and BGP **Route Targets (RT)** that support overlapping `10.0.0.0/8` RFC 1918 subnets across tenants with zero cross-talk.',
    keyConcepts: [
      { term: 'Edge-Only Multi-Tenancy vs Hop-by-Hop VRF-Lite', detail: 'In VRF-Lite, adding one new tenant required touching every access, aggregation, and core switch with new VLAN sub-interfaces and OSPF/BGP peers. With VXLAN EVPN, only the Leaf switches hosting that tenant (plus Border Leafs) instantiate the VRF and L3VNI.' },
      { term: 'Overlapping RFC 1918 IP Support via RD + L3VNI', detail: 'Tenants `CORP-PROD` and `ACQUISITION-LAB` can both deploy `10.20.10.0/24` simultaneously. Each tenant VRF uses a distinct **Route Distinguisher (RD)** (`rd auto` generates `Router-ID:VRF-ID`) inside MP-BGP EVPN and encapsulates packets into distinct **L3VNIs** (`50001` vs `50002`), isolating both control and data planes.' },
      { term: 'Enterprise Segmentation Models: Macro vs Micro', detail: '**Macro-segmentation** separates environments (`PROD`, `PCI-CDE`, `DEV`, `DMZ`) into isolated EVPN Tenant VRFs where inter-VRF traffic must hairpin through an external NGFW attached to a Border Leaf. **Micro-segmentation** restricts east-west flows *within* a single VRF/VLAN via VLAN ACLs (VACLs), Cisco Security Group Tags (SGTs), or host-based hypervisor/eBPF firewalls.' },
      { term: 'Route Target Leak vs Firewall Inspection Boundary', detail: 'While BGP EVPN allows direct inter-VRF route leaking (`route-target import` / `export` maps on Border Leafs) for shared services like DNS/AD, regulated zones (`PCI`, `OT`) prohibit direct VRF leaking and force inter-tenant traffic through a stateful firewall connected via per-VRF Border Leaf sub-interfaces.' }
    ],
    architectureDetails: [
      {
        term: 'Multi-Tenant Overlapping IP & Border-Leaf Firewall Hairpin',
        title: 'Multi-Tenant Overlapping IP & Border-Leaf Firewall Hairpin',
        detail: 'ASCII Multi-Tenant Isolation Model:\n```\n  [Tenant-A: 10.20.10.0/24]  --L3VNI 50001-->  [Border Leaf] ---> VRF-A Sub-If ---> [NGFW]\n                                                                                       |\n  [Tenant-B: 10.20.10.0/24]  <--L3VNI 50002--  [Border Leaf] <--- VRF-B Sub-If <-------+\n  (Overlapping IPs coexist safely; inter-tenant traffic inspected by stateful NGFW)\n```'
      },
      {
        term: 'Automatic vs Explicit RD / Route-Target Engineering',
        title: 'Automatic vs Explicit RD / Route-Target Engineering',
        detail: 'NX-OS `rd auto` and `route-target both auto evpn` derive unique RDs (`BGP-RID:VRF-ID` / `VNI`) and RTs (`AS:VNI`). In multi-AS eBGP underlays where `AS` differs per Leaf, `auto` RT generation produces mismatched RTs unless `route-target` is configured explicitly (`65000:50001`) across all Leafs.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never enable direct inter-VRF route leaking (`import map` / shared `route-target`) between two tenants that contain overlapping RFC 1918 subnets (`10.20.0.0/16`), and never bypass the Border-Leaf firewall policy for a regulated PCI/HIPAA VRF. Overlapping route leaks trigger silent cross-tenant hijacking.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Maintain a pre-change `checkpoint pre-tenant-onboard` prior to introducing new Route Targets or VRF leak policies. If unintended prefixes appear across VRFs (`show ip route vrf <name>`), remove the offending `route-target import` statement or restore `rollback running-config checkpoint pre-tenant-onboard`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Provision Two Isolated Tenants with Overlapping Subnets on NX-OS 10.4(x) (Simulated evidence)',
        label: 'Provision Two Isolated Tenants with Overlapping Subnets on NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  ! Tenant A (L3VNI 50001) & Tenant B (L3VNI 50002)
  vrf context TENANT-A
    vni 50001
    rd auto
    address-family ipv4 unicast
      route-target both 65000:50001 evpn
  vrf context TENANT-B
    vni 50002
    rd auto
    address-family ipv4 unicast
      route-target both 65000:50002 evpn
  ! Both tenants safely instantiate identical 10.20.10.1/24 Anycast Gateways
  interface Vlan10
    vrf member TENANT-A
    ip address 10.20.10.1/24
    fabric forwarding mode anycast-gateway
    no shutdown
  interface Vlan20
    vrf member TENANT-B
    ip address 10.20.10.1/24
    fabric forwarding mode anycast-gateway
    no shutdown`
      },
      {
        title: 'Audit Multi-Tenant VRF Isolation, RDs & Imported EVPN Routes (Simulated evidence)',
        label: 'Audit Multi-Tenant VRF Isolation, RDs & Imported EVPN Routes (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn vrf TENANT-A
show bgp l2vpn evpn vrf TENANT-B
show ip route vrf TENANT-A
show ip route vrf TENANT-B`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route vrf TENANT-A` and `TENANT-B` each hold `10.20.10.0/24` isolated inside separate hardware VRF tables, and `show bgp l2vpn evpn` distinguishes overlapping prefixes by unique RDs (`10.10.254.11:32768` vs `10.10.254.11:32769`) and separate Route Targets (`65000:50001` vs `65000:50002`).',
    troubleshooting: [
      {
        symptom: 'In a multi-AS eBGP EVPN fabric, Tenant-A VMs on Leaf-1 cannot reach Tenant-A VMs on Leaf-2 across L3VNI 50001',
        causes: [
          'Configuration used `route-target both auto evpn`, which derives RT from each Leaf’s local BGP ASN (`65101:50001` vs `65102:50001`), preventing route import.',
          'Spine Route Reflectors/eBGP peers lack `retain route-target all`.'
        ],
        resolution: [
          'Replace `route-target both auto evpn` with an explicit fabric-wide RT such as `route-target both 65000:50001 evpn`.',
          'Ensure Spine eBGP EVPN sessions configure `retain route-target all` under `address-family l2vpn evpn`.'
        ]
      },
      {
        symptom: 'Shared-service VRF-SHARED prefixes leak unintentionally into isolated VRF-PCI after route-target edit',
        causes: [
          'Overly broad `import` route-map omitted a `prefix-list` filter, importing all routes from `VRF-SHARED` including default `0.0.0.0/0` or upstream transit.',
          'Symmetric return route-target omitted on one side, creating asymmetric bypass.'
        ],
        resolution: [
          'Inspect `show ip route vrf VRF-PCI` and `show bgp ipv4 unicast vrf VRF-PCI` to identify unexpected imported prefixes.',
          'Apply strict prefix-list filtering inside the `import map` or remove VRF leaking entirely and route inter-VRF traffic through a stateful Border-Leaf firewall.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Deploying Overlapping RFC 1918 Subnets Across Two EVPN Tenants',
      objectives: ['Instantiate identical `10.20.10.0/24` subnets in `TENANT-A` and `TENANT-B`', 'Verify RD uniqueness and VRF isolation in MP-BGP EVPN'],
      steps: [
        'Create `TENANT-A` (`L3VNI 50001`) and `TENANT-B` (`L3VNI 50002`) with explicit Route Targets `65000:50001` and `65000:50002`.',
        'Assign `10.20.10.1/24` Anycast Gateways to VLAN 10 (`TENANT-A`) and VLAN 20 (`TENANT-B`).',
        'Inspect `show bgp l2vpn evpn` and confirm both `10.20.10.10/32` host routes coexist in Spine BGP tables with different RDs and RTs without overwriting each other.'
      ]
    },
    interviewQA: [
      { q: 'Why does VXLAN EVPN scale multi-tenancy dramatically better than traditional VRF-Lite across a data center?', a: 'B1-B2: VRF-Lite requires configuring every tenant on every switch hop, while EVPN only configures tenants on the edge Leafs where hosts live. Senior Detail: VRF-Lite forces hop-by-hop 802.1Q sub-interfaces and per-VRF OSPF/BGP sessions across every Spine and Leaf. EVPN virtualizes all tenant VRFs inside L3VNIs over one shared underlay, leaving Spines completely unaware of tenant VRFs. Follow-up: What happens if a new tenant only connects to Rack 3 and Rack 9? Only Leaf-3 and Leaf-9 (plus Border Leafs) instantiate that VRF.', difficulty: 'Foundation' },
      { q: 'How can two enterprise tenants run the exact same `10.20.10.0/24` subnet inside one VXLAN EVPN fabric without IP conflicts?', a: 'B1-B2: Distinct Route Distinguishers keep the routes separate in BGP, and distinct L3VNIs keep packets separate on the wire. Senior Detail: In the control plane, each VRF prepends a unique 8-byte **Route Distinguisher (RD)** to create distinct VPN-EVPN NLRIs (`RD1:10.20.10.10` vs `RD2:10.20.10.10`) imported via distinct Route Targets. In the data plane, packets are encapsulated inside different 24-bit L3VNIs (`50001` vs `50002`). Follow-up: What if both tenants need to reach the same shared firewall? The firewall NATs or terminates separate VRF sub-interfaces.', difficulty: 'Intermediate' },
      { q: 'Why does `route-target both auto evpn` fail in a multi-AS eBGP EVPN fabric, and what is the deterministic fix?', a: 'B1-B2: `auto` generates Route Targets using each Leaf’s local BGP AS number, so different ASNs produce non-matching RTs. Senior Detail: In iBGP (single AS `65001`), `auto` derives `65001:<VNI>` identically across all Leafs. In multi-AS eBGP where Leaf-1 is AS `65101` and Leaf-2 is AS `65102`, `auto` generates `65101:50001` vs `65102:50001`, causing routes to be dropped on import. Explicitly configure `route-target both 65000:<VNI> evpn` (or 4-byte/common RT). Follow-up: Does `rd auto` also break in eBGP? No—RDs are *meant* to be unique per VTEP (`RID:VRF-ID`).', difficulty: 'Senior' },
      { q: 'When an enterprise asks for micro-segmentation inside a single VXLAN tenant VRF, why can L3VNI VRFs alone not satisfy east-west intra-VLAN isolation?', a: 'B1-B2: VRFs only isolate traffic between different L3 routing domains, not between two VMs sitting in the same VLAN/L2VNI. Senior Detail: Intra-L2VNI traffic is bridged directly between VMs without entering the L3VNI VRF router. Enforcing zero-trust isolation inside an L2VNI requires Leaf VACLs/RACLs, Private VLANs, Cisco TrustSec SGTs (with VXLAN-GPO on supported platforms), or host-level/hypervisor distributed firewalls (e.g., NSX/Calico/Cilium). Follow-up: What is the TCAM risk of enforcing thousands of Leaf VACLs? Exhausting ingress ACL TCAM slices on Nexus 9300.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 1918 — Address Allocation for Private Internets', url: REFS.rfc1918 }
    ]
  });

  // =========================================================================
  // 9. evpn5d2b-arch-failure-domains
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'evpn5d2b-arch-failure-domains',
    title: 'Fabric Failure Domains: Spine, Leaf, vPC/ESI Pairs, Power Pods & Blast-Radius Bounding',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze N-1 hardware, control-plane, and power failure domains across Spine RRs, Border Leafs, vPC Anycast VTEPs, and EVPN ESI pairs to eliminate single points of failure.',
    tags: ['Failure Domain', 'Blast Radius', 'Route Reflector', 'Border Leaf', 'vPC VTEP', 'ESI'],
    overview: 'Designing a resilient VXLAN EVPN fabric requires mapping every **failure domain**—the exact blast radius triggered by a single optic burn, software panic, BGP Route Reflector reload, or PDU outage. Unlike legacy monolithic cores where one chassis failure drops multiple rows, a properly engineered Spine-Leaf fabric bounds every hardware, control-plane, and power fault: losing one **Spine** costs only `1/N` uplink capacity; losing one **Leaf** in a vPC or ESI-MH pair impacts zero dual-homed servers; and splitting **Border Leafs** and **BGP Route Reflectors** across separate power/cooling pods prevents correlated outages.',
    keyConcepts: [
      { term: 'Spine Failure Domain (Data Plane vs RR Control Plane)', detail: 'In a 4-Spine fabric, losing Spine-1 removes only `25%` of bisection bandwidth while ECMP reconverges in sub-seconds. However, if Spine-1 also hosted the sole BGP EVPN **Route Reflector (RR)**, the entire fabric loses dynamic MAC/IP updates—hence at least **two redundant Spine RRs** (`Spine-1`, `Spine-2`) are mandatory.' },
      { term: 'Leaf Pair Failure Domain (vPC Anycast VTEP vs EVPN ESI-MH)', detail: 'Single-homed hosts on a non-redundant Leaf lose connectivity if that Leaf reloads. Dual-homed servers connected to a **vPC Leaf Pair** or **EVPN Multihoming (ESI-MH)** pair survive full single-Leaf loss with sub-second LACP/EVPN convergence, provided no single-homed **orphan ports** sit on a single switch.' },
      { term: 'Border Leaf Failure Domain (North-South Bottleneck)', detail: 'Because Spines avoid external routing state, all North-South WAN, Internet, and Core Firewall traffic exits via **Border Leafs**. Placing both Border Leafs in the same rack or on the same UPS/PDU turns a localized power fault into a total data-center isolation event.' },
      { term: 'Multi-Pod / Availability Zone Fault Isolation', detail: 'Very large fabrics (>64–128 Leafs) or multi-hall data centers partition failure domains into **Pods** or **Sites** linked via **EVPN Multi-Site** Border Gateways (BGWs). A BUM flood, BGP storm, or misconfigured underlay OSPF change in Pod A stops cleanly at the BGW boundary.' }
    ],
    architectureDetails: [
      {
        term: 'Failure Domain Blast-Radius Matrix Across Fabric Roles',
        title: 'Failure Domain Blast-Radius Matrix Across Fabric Roles',
        detail: 'ASCII Fault Isolation Map:\n```\n[Pod/Power Feed A]                       [Pod/Power Feed B]\n  Spine-1 (RR-1)      Spine-3              Spine-2 (RR-2)      Spine-4\n  Border-Leaf-1       Leaf-1A ==vPC== Leaf-1B              Border-Leaf-2\n    (PDU-A)           (PDU-A)         (PDU-B)                (PDU-B)\n  *Loss of PDU-A leaves RR-2, Spine-2/4, Leaf-1B, and Border-Leaf-2 100% operational*\n```'
      },
      {
        term: 'vPC Peer-Link & Peer-Keepalive Split-Brain Risk',
        title: 'vPC Peer-Link & Peer-Keepalive Split-Brain Risk',
        detail: 'On vPC Anycast VTEP Leaves, the **peer-keepalive** MUST traverse a separate out-of-band management network or dedicated L3 path—never the peer-link! If both peer-link and keepalive fail simultaneously, both Leaves assume primary VTEP status and advertise identical Anycast VTEP IPs (`Loopback1`), splitting return traffic unpredictably.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never place both BGP EVPN Route Reflectors on the same UPS feed, never route the vPC peer-keepalive across the peer-link, and never deploy only one Border Leaf for North-South egress. Also avoid `vpc orphan-port suspend` misconfigurations on hosts that do not realize one NIC is single-homed.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before taking any Spine, Border Leaf, or vPC Peer offline for NX-OS 10.4(x) patching, execute graceful BGP drain (`router bgp <asn> -> graceful-shutdown` or `isolate` / GIR `system mode maintenance`), verify zero active forwarding drops via `show bgp l2vpn evpn summary`, and maintain a pre-upgrade `checkpoint` + rollback image.'
      }
    ],
    cliConfigs: [
      {
        title: 'Configure Graceful Insertion & Removal (GIR) Maintenance Mode on NX-OS (Simulated evidence)',
        label: 'Configure Graceful Insertion & Removal (GIR) Maintenance Mode on NX-OS (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  ! Safely drain underlay + BGP EVPN before reloading a Spine or Leaf
  configure maintenance profile maintenance-mode
    router bgp 65001
      isolate
    router ospf UNDERLAY
      isolate
  ! Trigger graceful drain prior to upgrade:
  ! system mode maintenance`
      },
      {
        title: 'Audit Redundant Route Reflectors, Border Leafs & vPC Dual-Homed State (Simulated evidence)',
        label: 'Audit Redundant Route Reflectors, Border Leafs & vPC Dual-Homed State (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn summary
show vpc brief
show vpc orphan-ports
show system mode`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary` confirms every Leaf peers with at least two independent Spine Route Reflectors, `show vpc orphan-ports` flags any non-redundant single-homed server NICs, and `system mode maintenance` cleanly isolates a node via OSPF max-metric + BGP g-shut without blackholing.',
    comparisonTable: {
      title: 'Blast-Radius Comparison Across VXLAN EVPN Fabric Components',
      headers: ['Failed Component', 'Without Redundancy', 'Engineered N-1 Design', 'Expected Impact When Properly Engineered'],
      rows: [
        ['Single Spine Switch', '100% inter-rack outage if 1 Spine', '4+ Spines + 2+ Spine RRs', 'Loss of 1/N bisection BW; 0 dropped BGP sessions'],
        ['Leaf Switch (Host ToR)', 'All rack servers down', 'vPC Leaf Pair or EVPN ESI-MH + Dual NICs', 'Zero server outage; sub-second LACP/EVPN failover'],
        ['Border Leaf Switch', 'All WAN/Internet/FW egress lost', '2+ Border Leafs on diverse PDUs/racks', 'Sub-second ECMP/BGP failover for North-South traffic'],
        ['Control-Plane RR Bug', 'Fabric-wide route freeze', '2-3 Diverse Spine RRs (different code/pods optional)', 'Surviving RRs maintain 100% EVPN control plane'],
        ['Entire DC Hall / Pod', 'Multi-hall L2/L3 storm propagation', 'EVPN Multi-Site BGWs per Hall/Site', 'BUM & IGP faults strictly contained inside failed Hall']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Dual-homed vPC server loses 50% of traffic during Leaf-1A reboot despite LACP active on Leaf-1B',
        causes: [
          'vPC peer-link failed earlier or was misconfigured, leaving Leaf-1A and Leaf-1B operating independently.',
          'Server NIC uses active/standby teaming or lacks LACP, or one port was flagged in `show vpc orphan-ports` without secondary path.'
        ],
        resolution: [
          'Verify `show vpc brief` reports `peer-link status: up` and `keepalive status: peer is alive` before any maintenance.',
          'Run `show vpc orphan-ports` and confirm zero critical production servers sit on single-homed orphan ports.'
        ]
      },
      {
        symptom: 'Blackhole of inter-rack traffic for 15–30 seconds when pulling fiber on a Spine switch during maintenance',
        causes: [
          'Engineer pulled physical optics abruptly without entering `system mode maintenance` or enabling BFD.',
          'OSPF/BGP held stale routes until dead-timer expiration because physical carrier stayed up through optical transport gear.'
        ],
        resolution: [
          'Enable `bfd` on all Spine-Leaf P2P links and BGP sessions for sub-second detection even across DWDM/patch panels.',
          'Always execute `system mode maintenance` (GIR) before reloading or disconnecting a fabric node.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Failure-Domain Blast-Radius Audit & GIR Graceful Drain Drill',
      objectives: ['Audit Route Reflector, Border Leaf, and vPC orphan-port redundancy', 'Execute a zero-loss GIR maintenance drain on a Spine or Leaf'],
      steps: [
        'Inspect a Leaf topology and verify dual BGP EVPN sessions to `Spine-1 (RR-1)` and `Spine-2 (RR-2)`.',
        'Run `show vpc orphan-ports` on a vPC Leaf pair and document which hosts face single-switch failure risk.',
        'Configure a `maintenance profile` with `isolate` for OSPF and BGP, trigger `system mode maintenance`, and verify traffic drains smoothly before shutdown.'
      ]
    },
    interviewQA: [
      { q: 'Why must a VXLAN EVPN fabric always deploy at least two Spine BGP Route Reflectors even if a single Spine handles the control-plane CPU easily?', a: 'B1-B2: Losing the only Route Reflector freezes all new VM MAC/IP learning and mobility updates across the entire fabric. Senior Detail: While existing data-plane FIB entries might stay up briefly, any VM vMotion, new container spin-up, or Leaf reboot fails to converge without an active RR. Two (or three) RRs on separate power feeds keep EVPN signaling live through any single Spine failure or upgrade. Follow-up: Should Spine RRs peer with each other? Yes, or operate as a redundant RR cluster with matching Cluster-ID (or unique Cluster-IDs for redundancy—unique is standard).', difficulty: 'Foundation' },
      { q: 'What happens in a vPC Anycast VTEP pair if the vPC peer-link goes down while the out-of-band peer-keepalive stays alive?', a: 'B1-B2: The vPC Secondary switch suspends its vPC member ports and shuts down its Anycast VTEP so the Primary owns all traffic cleanly. Senior Detail: Because the keepalive confirms the Primary is still alive, the Secondary avoids split-brain by disabling its vPC links and NVE Anycast VTEP, redirecting dual-homed server traffic exclusively through the Primary. Follow-up: What happens if the *keepalive* fails first and *then* the peer-link fails? Both switches enter dual-active split-brain, advertising identical Anycast VTEP IPs!', difficulty: 'Intermediate' },
      { q: 'How does NX-OS Graceful Insertion and Removal (GIR) reduce packet loss compared to immediately issuing `reload` on a Spine switch?', a: 'B1-B2: GIR politely signals neighbors to stop sending traffic *before* links drop or processes stop. Senior Detail: `system mode maintenance` automatically applies OSPF max-metric (`isolate`) and BGP graceful-shutdown (`g-shut` / `AS_PATH` prepending / local-pref reduction), allowing every Leaf to shift ECMP paths onto surviving Spines cleanly before the Spine reloads. Follow-up: How do you return the switch to service after upgrade? `no system mode maintenance`.', difficulty: 'Senior' },
      { q: 'An enterprise plans to stretch one 2-tier EVPN fabric across two separate data center buildings 15 km apart over dark fiber. Why should you argue for EVPN Multi-Site instead?', a: 'B1-B2: Stretching one fabric across buildings shares every IGP flap, BUM storm, and Route Reflector issue across both sites. Senior Detail: A single stretched fabric exposes Building A to Building B’s underlay IGP instability, multicast RP/BUM flooding, and potential DCI dark-fiber brownouts. **EVPN Multi-Site** terminates local underlays, BUM domains, and RRs inside each building at redundant **Border Gateways (BGWs)**, bounding catastrophic failures strictly to one site. Follow-up: What header field preserves loop-free Multi-Site DCI forwarding? BGW Anycast VIP (`multisite border-gateway interface`) and BGP site-of-origin/DF election.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'Cisco Nexus 9000 NX-OS vPC Configuration Guide 10.4(x)', url: REFS.nxVpcGuide104 }
    ]
  });

  // =========================================================================
  // 10. evpn5d2b-arch-campus-sda-vs-evpn
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'evpn5d2b-arch-campus-sda-vs-evpn',
    title: 'Campus vs DC Fabric: Cisco SD-Access (LISP + VXLAN-GPO) vs Nexus VXLAN BGP EVPN',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Debunk the misconception that shared VXLAN data-plane encapsulation makes Cisco SD-Access and Nexus EVPN interchangeable; contrast LISP Pub/Sub + VXLAN-GPO (SGTs) against MP-BGP EVPN.',
    tags: ['SD-Access', 'LISP', 'VXLAN-GPO', 'SGT', 'BGP EVPN', 'Campus vs DC'],
    overview: 'A classic architectural trap occurs when engineers notice that both **Cisco SD-Access (Catalyst 9000 Campus)** and **Cisco Nexus 9000 Data Center** fabrics encapsulate frames in **VXLAN** and assume they are interoperable or share the same control plane. In reality, shared VXLAN encapsulation does **not** mean identical control planes or wire semantics! SD-Access combines an IS-IS underlay with a **LISP (RFC 6830) pull/pub-sub** control plane and **VXLAN-GPO (Group Policy Option)** carrying Cisco **Scalable Group Tags (SGTs)** for 802.1X user identity—whereas Nexus 9000 uses **MP-BGP EVPN** push signaling and standard RFC 7348 **L2VNI/L3VNI** headers.',
    keyConcepts: [
      { term: 'LISP Control Plane (SD-Access) vs MP-BGP EVPN (Nexus DC)', detail: 'Campus **SD-Access** runs **LISP** (Edge Nodes register endpoint IP/MAC EIDs to Control Plane Map-Server/Map-Resolver nodes, resolving destinations on demand or via LISP Pub/Sub). **Nexus DC** runs **MP-BGP EVPN**, proactively pushing every Type-2/Type-5 route from all Leaves via Spine Route Reflectors.' },
      { term: 'VXLAN-GPO (SGT Field) vs Standard RFC 7348 VXLAN', detail: 'SD-Access encodes the 16-bit **Scalable Group Tag (SGT)** and Policy-Applied bits inside the reserved flag bits of the VXLAN-GPO header (using UDP port `4789` with GPO bit `0x80` set). Standard Nexus 9000 EVPN uses pure RFC 7348 VXLAN (`0x08` I-bit only) and routes strictly by VNI + VRF.' },
      { term: 'Design Goals: User Identity & NAC vs Server Throughput & Multi-Tenancy', detail: 'Campus fabrics solve **who** is plugging in (802.1X/ISE authentication, PoE wireless APs, pervasive SGT micro-segmentation across 10,000 roaming employees). Data center fabrics solve **scale and speed** (headless servers, vPC/ESI dual-homing, Anycast Gateways, 100G/400G East-West storage).' },
      { term: 'Why Direct VXLAN Stitching Between Campus & DC Fails', detail: 'You cannot terminate an SD-Access LISP/VXLAN-GPO tunnel directly on a Nexus 9000 `interface nve1`. The two fabrics **must** hand off at their respective **Borders** (SD-Access Fusion Router / Border Node <-> Nexus Border Leaf) using clean IPv4/VRF-Lite or eBGP, optionally preserving SGTs over SXP or inline TrustSec CMD.' }
    ],
    architectureDetails: [
      {
        term: 'SD-Access Campus vs Nexus EVPN DC Boundary Handoff',
        title: 'SD-Access Campus vs Nexus EVPN DC Boundary Handoff',
        detail: 'ASCII Two-Fabric Interconnection:\n```\n[Catalyst 9300 Edge] ===(VXLAN-GPO + SGT + LISP)===> [Cat 9500 SDA Border]\n                                                             |\n                                            (VRF-Lite / eBGP + SXP or Inline CMD)\n                                                             |\n[Nexus 9300 Leaf]   <===(RFC 7348 VXLAN + MP-BGP EVPN)== [Nexus Border Leaf]\n  *NO direct VXLAN tunnel crosses between Catalyst SDA and Nexus EVPN!*\n```'
      },
      {
        term: 'Pull-Model (LISP) vs Push-Model (EVPN) Scaling Dynamics',
        title: 'Pull-Model (LISP) vs Push-Model (EVPN) Scaling Dynamics',
        detail: 'Campus access switches (e.g., 48-port Catalyst 9200/9300) have smaller TCAMs than DC switches and do not need to learn all 100,000 campus endpoints upfront; LISP Map-Cache pulls routes only for active conversations. Nexus 9000 Cloud Scale ASICs hold hundreds of thousands of routes, letting BGP EVPN push full reachability immediately for zero first-packet lookup penalty.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never attempt to peer a Catalyst 9500 SD-Access Control Plane / Border directly into a Nexus 9000 BGP EVPN Spine Route Reflector expecting shared VXLAN tunnels, and never connect a Catalyst 9300 directly to a Nexus VTEP as an extended VXLAN member. Mismatched VXLAN-GPO flags and missing LISP EID registrations cause immediate packet drops.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'When integrating Campus VRFs (`VNs` in Catalyst Center) to DC Tenant VRFs on Nexus Border Leafs, bring up one dedicated VRF-Lite eBGP peering per Virtual Network behind an explicit `prefix-list` and `as-path` filter. Snapshot both Catalyst Border and Nexus Border Leaf (`checkpoint pre-campus-handoff`) so any policy loop rolls back cleanly.'
      }
    ],
    cliConfigs: [
      {
        title: 'Nexus Border Leaf Clean VRF-Lite eBGP Handoff to Campus SD-Access Border (Simulated evidence)',
        label: 'Nexus Border Leaf Clean VRF-Lite eBGP Handoff to Campus SD-Access Border (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300 Border Leaf) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  ! Decapsulated EVPN Tenant-A hands off to SD-Access Border via pure IPv4 VRF-Lite
  interface Ethernet1/40.100
    description HANDOFF-TO-CAT9500-SDA-BORDER-VN-CORP
    encapsulation dot1q 100
    vrf member TENANT-A
    ip address 172.16.250.1/30
    mtu 9100
    no shutdown
  router bgp 65001
    vrf TENANT-A
      neighbor 172.16.250.2 remote-as 65200
        description CAT9500-SDA-BORDER
        address-family ipv4 unicast
          maximum-prefix 20000 80`
      },
      {
        title: 'Verify Border Leaf EVPN-to-VRF-Lite Route Translation (Simulated evidence)',
        label: 'Verify Border Leaf EVPN-to-VRF-Lite Route Translation (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300 Border Leaf) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp ipv4 unicast vrf TENANT-A summary
show bgp l2vpn evpn vrf TENANT-A
show ip route vrf TENANT-A 172.16.250.0/30
show nve interface nve1 detail`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast vrf TENANT-A summary` confirms clean IPv4 eBGP adjacency (`172.16.250.2`) to the Catalyst SD-Access Border, while Nexus Border Leaf automatically re-originates received campus prefixes as EVPN Type-5 routes into `l2vpn evpn`.',
    comparisonTable: {
      title: 'Cisco SD-Access (Campus) vs Cisco Nexus VXLAN BGP EVPN (Data Center)',
      headers: ['Architectural Dimension', 'Cisco SD-Access (Catalyst 9000)', 'Nexus VXLAN BGP EVPN (Nexus 9000)'],
      rows: [
        ['Control Plane Protocol', 'LISP (RFC 6830) Map-Server / Pub-Sub', 'MP-BGP EVPN (RFC 7432 / RFC 8365)'],
        ['Data Plane Header', 'VXLAN-GPO (carries 16-bit SGT + VNI)', 'Standard RFC 7348 VXLAN (L2VNI / L3VNI)'],
        ['Route Population Model', 'On-demand Pull / Pub-Sub (saves Edge TCAM)', 'Proactive Push to all VTEPs via Spine RRs'],
        ['Underlay Automation', 'IS-IS via Catalyst Center (LAN Automation)', 'OSPF / IS-IS / eBGP (CLI, Ansible, or NDFC)'],
        ['Identity & Segmentation', 'ISE 802.1X + SGTs (Macro VN + Micro SGT)', 'Tenant VRFs + L2VNI/L3VNI + Border Firewalls'],
        ['Typical Interconnect', 'VRF-Lite eBGP / Fusion Router at Border', 'VRF-Lite eBGP / DCI BGW at Border Leaf']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Campus SD-Access users cannot reach DC servers on Nexus EVPN after connecting a Catalyst 9500 Border directly to a Nexus Spine',
        causes: [
          'Architect wired SD-Access Border into a Nexus Spine instead of a Nexus Border Leaf, breaking Spine statelessness and lacking VRF/L3VNI termination.',
          'Attempted to configure VXLAN peering directly between IOS-XE and NX-OS NVE.'
        ],
        resolution: [
          'Relocate the Campus-to-DC interconnection ports to dedicated **Nexus Border Leafs**.',
          'Terminate VXLAN-GPO on the Catalyst Border and VXLAN EVPN on the Nexus Border Leaf, bridging them with clean VRF-Lite eBGP IPv4/IPv6 sub-interfaces.'
        ]
      },
      {
        symptom: 'Nexus Border Leaf learns campus prefixes over eBGP VRF-Lite, but remote DC Compute Leafs never receive them',
        causes: [
          'Border Leaf lacks `redistribute` or `advertise l2vpn evpn` under `router bgp -> vrf TENANT-A -> address-family ipv4 unicast`.',
          'Missing `import`/`export` EVPN Route Targets on the Border Leaf VRF definition.'
        ],
        resolution: [
          'Verify `advertise l2vpn evpn` is configured under `vrf TENANT-A -> address-family ipv4 unicast` on the Border Leaf.',
          'Run `show bgp l2vpn evpn` on the Border Leaf and confirm Type-5 (`[5]:[0]:[...]` prefix) routes are generated for campus subnets.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Designing the Campus SD-Access to DC EVPN Border Handoff',
      objectives: ['Differentiate VXLAN-GPO + LISP from RFC 7348 VXLAN + MP-BGP EVPN', 'Configure EVPN Type-5 re-origination on a Nexus Border Leaf for campus prefixes'],
      steps: [
        'Inspect a VXLAN-GPO header specification and identify the reserved flag bit (`G-bit`) and 16-bit SGT field absent in standard RFC 7348 VXLAN.',
        'Configure a Nexus Border Leaf VRF-Lite sub-interface (`Eth1/40.100`) peering via eBGP with a simulated Catalyst Border.',
        'Enable `advertise l2vpn evpn` under the VRF IPv4 address-family and verify Type-5 prefix generation toward the Spine Route Reflectors.'
      ]
    },
    interviewQA: [
      { q: 'Both Cisco SD-Access and Nexus DC fabrics use VXLAN encapsulation. Why can they not form direct VXLAN tunnels with each other?', a: 'B1-B2: They use incompatible control planes (LISP vs BGP EVPN) and different VXLAN header extensions (VXLAN-GPO with SGTs vs standard RFC 7348). Senior Detail: SD-Access relies on LISP EID registration and embeds 16-bit TrustSec SGTs inside VXLAN-GPO headers, whereas Nexus EVPN exchanges BGP Type-2/3/5 routes using standard VXLAN headers without SGT GPO bits. Consequently, each fabric must terminate its own VXLAN tunnels at its Border and interconnect via VRF-Lite IP routing. Follow-up: How can SGT policy still span from Campus into the Data Center? Using Cisco ISE SXP or inline TrustSec CMD across the Border link.', difficulty: 'Foundation' },
      { q: 'Why does Cisco SD-Access favor a LISP pull/pub-sub control plane while Nexus EVPN favors a BGP push control plane?', a: 'B1-B2: Campus access switches have smaller forwarding tables, whereas Nexus DC switches hold full fabric state for instant server reachability. Senior Detail: A campus may have 50,000 roaming laptops across hundreds of small 1G/mGig closets; LISP lets Edge switches cache only active flows on demand. In a data center, Nexus Cloud Scale ASICs hold hundreds of thousands of MAC/IP entries, and BGP EVPN pushes all routes proactively to eliminate first-packet LISP map-resolution delay. Follow-up: What feature modernized LISP beyond pure pull-on-miss in Catalyst 9000? LISP Pub/Sub (Publish/Subscribe).', difficulty: 'Intermediate' },
      { q: 'If an enterprise already runs BGP EVPN in the data center, why do most architects avoid deploying BGP EVPN down to campus access closets?', a: 'B1-B2: Campus access closets need PoE, wireless integration, and per-user 802.1X/SGT policy rather than data-center VRF/Anycast-GW scale. Senior Detail: While Catalyst 9000 supports BGP EVPN in IOS-XE, managing pervasive 802.1X/ISE SGT micro-segmentation, Fabric-Enabled Wireless (WLC integration), and thousands of roaming user endpoints is natively automated by SD-Access LISP + VXLAN-GPO in Catalyst Center. Follow-up: What happens at the Border if a Campus VN maps to a DC Tenant VRF? Sub-interface 802.1Q VRF-Lite + eBGP translates between domains.', difficulty: 'Senior' },
      { q: 'Trace a packet from an 802.1X-authenticated employee laptop (`VLAN 100`, `SGT 10`) on a Catalyst 9300 SD-Access Edge to a database VM (`VNI 10020`, `TENANT-A`) on a Nexus 93180YC-FX3.', a: 'B1-B2: The packet travels over VXLAN-GPO to the Catalyst Border, crosses a plain VRF-Lite link to the Nexus Border Leaf, and travels over EVPN VXLAN to the Compute Leaf. Senior Detail: Cat9300 encapsulates into VXLAN-GPO (`VNID` + `SGT 10`) to the Cat9500 Border; Cat9500 decapsulates VXLAN-GPO, enforces/strips SGT (or passes inline CMD/SXP), and routes over VRF-Lite eBGP to the Nexus Border Leaf. Nexus Border Leaf maps the route via EVPN Type-5 (`L3VNI 50001`), encapsulates into RFC 7348 VXLAN to the Compute Leaf, which delivers to the DB VM. Follow-up: Where is `SGT 10` typically enforced against DC subnets? At the Campus Border, a DC Firewall, or via SXP-to-Nexus dynamic ACLs.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 6830 — The Locator/ID Separation Protocol (LISP)', url: REFS.rfc6830 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 }
    ]
  });

  // =========================================================================
  // 11. evpn5d2b-arch-flood-learn-vs-evpn
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'evpn5d2b-arch-flood-learn-vs-evpn',
    title: 'Multicast Flood-and-Learn VXLAN vs MP-BGP EVPN Control-Plane Learning & ARP Suppression',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Contrast legacy RFC 7348 data-plane flood-and-learn VXLAN (requiring underlay PIM multicast) against MP-BGP EVPN control-plane learning, Ingress Replication, and local ARP/ND suppression.',
    tags: ['Flood-and-Learn', 'PIM Multicast', 'Ingress Replication', 'ARP Suppression', 'Type-2', 'Type-3'],
    overview: 'Original RFC 7348 VXLAN deployments operated without any control plane—relying on **Multicast Flood-and-Learn**, where unknown unicast, broadcast, and ARP requests had to flood over underlay **PIM-ASM / PIM-Bidir** multicast trees so remote VTEPs could dynamically learn source MAC-to-VTEP mappings from the data plane. **MP-BGP EVPN** replaces blind data-plane guessing with deterministic **control-plane learning**: the moment a VM sends an initial packet or Gratuitous ARP, its local Leaf advertises an **EVPN Type-2 (MAC/IP)** route across the fabric and populates an **ARP suppression cache** on every Leaf, slashing BUM flooding by over 90%.',
    keyConcepts: [
      { term: 'Data-Plane Flood-and-Learn (Legacy VXLAN)', detail: 'Without EVPN (`host-reachability protocol bgp` absent), VTEPs map each L2VNI to an underlay **IP Multicast group**. Unknown-unicast and ARP broadcasts flood across PIM trees to *all* VTEPs subscribed to that group, exposing the data center to multicast RP complexity and silent unknown-unicast flooding.' },
      { term: 'EVPN Control-Plane Learning (Type-2 MAC & MAC/IP)', detail: 'With `host-reachability protocol bgp`, the first local MAC/ARP learning event triggers the Leaf to originate a BGP **EVPN Type-2** route binding `{MAC, IP, L2VNI, Next-Hop VTEP}`. Every remote Leaf pre-installs that MAC in CAM before sending a single data-plane packet.' },
      { term: 'ARP Suppression (`suppress-arp`) Mechanics', detail: 'When EVPN Type-2 routes carry both MAC and IP, each Leaf builds a local **ARP Suppression Cache**. When VM-A sends an ARP Request for VM-B, Leaf-1 intercepts the broadcast and replies locally via **Proxy ARP** on behalf of VM-B—never flooding the ARP across the fabric.' },
      { term: 'BUM Replication Options Under EVPN: Multicast vs Ingress Replication', detail: 'Even with EVPN eliminating unknown-unicast and ARP flooding, residual Broadcast/Multicast (DHCP, cluster heartbeats, VRRP) still needs transport: either **Underlay Multicast** (`mcast-group`) for optimal Spine replication or **Head-End / Ingress Replication (`ingress-replication protocol bgp`)** via EVPN **Type-3 (IMET)** routes for zero-PIM simplicity.' }
    ],
    architectureDetails: [
      {
        term: 'Flood-and-Learn vs EVPN + ARP Suppression Packet Flow',
        title: 'Flood-and-Learn vs EVPN + ARP Suppression Packet Flow',
        detail: 'ASCII ARP Handling Comparison:\n```\nFlood-and-Learn: [VM-A] --ARP Who-Has VM-B?--> [Leaf-1] ==PIM Multicast Flood==> [ALL Leaves]\nEVPN Suppress  : [VM-A] --ARP Who-Has VM-B?--> [Leaf-1: Lookup ARP Cache (Type-2 Hit!)]\n                 [VM-A] <--Local Proxy ARP Reply-- [Leaf-1]   (0 BUM packets sent to fabric!)\n```'
      },
      {
        term: 'Hardware Prerequisites for NX-OS ARP Suppression',
        title: 'Hardware Prerequisites for NX-OS ARP Suppression',
        detail: 'Enabling `suppress-arp` on Nexus 9300-EX/FX/FX2/FX3/GX requires carving the hardware **ARP-Ether TCAM** (`hardware access-list tcam region arp-ether 256 double-wide` on earlier generations or verified default allocation on NX-OS 10.4(x) FX3/GX) and configuring `ip arp gratuitous-update` / distributed Anycast Gateway or ARP learning.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never enable `suppress-arp` on a VNI until confirming sufficient `arp-ether` TCAM is allocated (`show hardware access-list tcam region`) and **never** use Flood-and-Learn mode in a modern multi-tenant EVPN fabric. If `arp-ether` TCAM is zero on an N9K platform requiring carving, NX-OS rejects `suppress-arp` or requires a reload after TCAM re-carving.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Roll out `suppress-arp` per VNI inside a staged maintenance window using a `checkpoint pre-arp-suppress` baseline. If a legacy appliance relies on raw L2 broadcast ARP probes reaching every peer (e.g., non-standard clustering), immediately disable `no suppress-arp` under `member vni <id>` with zero NVE session reset.'
      }
    ],
    cliConfigs: [
      {
        title: 'Configure EVPN Control-Plane Learning, Ingress Replication & ARP Suppression (Simulated evidence)',
        label: 'Configure EVPN Control-Plane Learning, Ingress Replication & ARP Suppression (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  ! Verify TCAM carving before enabling suppress-arp (reload required only if changed)
  ! hardware access-list tcam region arp-ether 256 double-wide
  !
  interface nve1
    no shutdown
    host-reachability protocol bgp
    source-interface loopback1
    member vni 10010
      suppress-arp
      ingress-replication protocol bgp
  evpn
    vni 10010 l2
      rd auto
      route-target import auto
      route-target export auto`
      },
      {
        title: 'Verify ARP Suppression Cache, EVPN Type-2/Type-3 & BUM Counters (Simulated evidence)',
        label: 'Verify ARP Suppression Cache, EVPN Type-2/Type-3 & BUM Counters (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip arp suppression-cache detail
show l2route evpn mac-ip all
show bgp l2vpn evpn route-type 3
show hardware access-list tcam region | include arp-ether`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip arp suppression-cache detail` displays remote VM `{IP, MAC, Remote-VTEP}` bindings populated via Type-2 routes, `show bgp l2vpn evpn route-type 3` lists IMET Ingress Replication peers, and `arp-ether` TCAM confirms active allocation.',
    comparisonTable: {
      title: 'Multicast Flood-and-Learn VXLAN vs MP-BGP EVPN Control Plane',
      headers: ['Operational Dimension', 'Flood-and-Learn VXLAN (RFC 7348 Only)', 'MP-BGP EVPN VXLAN (RFC 7432 / 8365)'],
      rows: [
        ['MAC Learning Mechanism', 'Data-plane reactive learning from flooded frames', 'Proactive BGP EVPN Type-2 control-plane push'],
        ['Underlay Multicast Requirement', 'Mandatory (PIM-ASM/Bidir + RP across underlay)', 'Optional (supports PIM OR zero-PIM Ingress Replication)'],
        ['ARP Broadcast Behavior', 'Every ARP Who-Has floods across all VTEPs', 'Local `suppress-arp` Proxy-ARP intercepts on ingress Leaf'],
        ['Unknown Unicast Flooding', 'Flooded to every VTEP in multicast group', 'Eliminated for known hosts; only silent hosts flood'],
        ['Silent Host / VM Mobility', 'Stale MACs until 300s CAM timeout', 'Instant BGP EVPN MAC Mobility sequence numbers']
      ]
    },
    troubleshooting: [
      {
        symptom: 'NX-OS rejects `suppress-arp` under `interface nve1 -> member vni 10010` with TCAM error',
        causes: [
          'Hardware `arp-ether` TCAM region is set to `0` on the Nexus 9300 switch.',
          'Adjacent TCAM region lacks free slices to carve `arp-ether` without shrinking an unused region.'
        ],
        resolution: [
          'Check `show hardware access-list tcam region` to inspect `arp-ether` and total TCAM utilization.',
          'Shrink an unused region (e.g., `span` or `racl`), carve `hardware access-list tcam region arp-ether 256 double-wide`, `copy running-config startup-config`, and schedule a switch reload.'
        ]
      },
      {
        symptom: 'ARP Requests still flood across the fabric despite `suppress-arp` enabled on Leaf-1',
        causes: [
          'Remote VM is a silent host or has not sent an ARP/IP packet yet, so Leaf-2 only generated a MAC-only Type-2 route (no IP in suppression cache).',
          'VLAN 10 lacks an SVI (`interface Vlan10`) on Leaf-2 when using non-L3 or pure L2-only VNI without IP learning.'
        ],
        resolution: [
          'Run `show ip arp suppression-cache detail` and verify whether the target VM IP appears.',
          'Ensure an SVI or ARP-learning mechanism is active on Leafs hosting the VNI, or trigger a Gratuitous ARP from the silent endpoint.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Measuring ARP Suppression Efficiency & EVPN Type-2/Type-3 Tables',
      objectives: ['Observe Type-2 MAC-IP vs Type-3 IMET routes in `show bgp l2vpn evpn`', 'Confirm zero fabric ARP flooding when `suppress-arp` hits the local cache'],
      steps: [
        'Enable `host-reachability protocol bgp`, `ingress-replication protocol bgp`, and `suppress-arp` on VNI 10010.',
        'Trigger traffic from VM-A on Leaf-1 to VM-B on Leaf-2 and inspect `show ip arp suppression-cache detail` on Leaf-1.',
        'Clear VM-A’s local ARP table (`arp -d`), ping VM-B again, and verify via counters on the Spine that zero outer VXLAN broadcast/IMET packets crossed the Spine for the ARP resolution.'
      ]
    },
    interviewQA: [
      { q: 'Why did early Flood-and-Learn VXLAN networks require PIM multicast in the underlay, whereas MP-BGP EVPN does not?', a: 'B1-B2: Flood-and-Learn needed multicast to flood unknown MACs and ARPs across VTEPs, while EVPN shares MACs via BGP and can use unicast Ingress Replication for remaining BUM traffic. Senior Detail: Without a control plane, Flood-and-Learn VTEPs had no choice but to replicate unknown-unicast and broadcast frames over underlay PIM multicast trees to discover remote MACs. EVPN learns MACs in BGP Type-2 and uses Type-3 IMET routes for unicast Head-End Replication if PIM is unwanted. Follow-up: When is underlay PIM multicast still preferred even with EVPN? Large fabrics with heavy live multicast/BUM video or storage traffic.', difficulty: 'Foundation' },
      { q: 'Explain step-by-step how `suppress-arp` on a Nexus 9000 Leaf prevents ARP broadcast storms across the fabric.', a: 'B1-B2: The ingress Leaf catches the VM’s ARP broadcast and answers it locally using its BGP-learned ARP suppression cache. Senior Detail: When Leaf-2 learns VM-B’s MAC and IP via local ARP, it advertises an EVPN Type-2 MAC+IP route to Leaf-1, which programs `{VM-B IP -> VM-B MAC}` into its `arp-ether` TCAM suppression cache. When VM-A broadcasts `Who has VM-B?`, Leaf-1 traps the ARP in hardware and responds directly with VM-B’s MAC. Follow-up: What happens if `VM-B` has never spoken yet? On a cache miss, Leaf-1 safely falls back to BUM replication via Type-3 IMET.', difficulty: 'Intermediate' },
      { q: 'What is the difference between an EVPN Type-2 route and an EVPN Type-3 route in `show bgp l2vpn evpn`?', a: 'B1-B2: Type-2 advertises individual host MAC and IP addresses, while Type-3 builds the flooding list for broadcast/multicast traffic per VNI. Senior Detail: Type-2 (`MAC/IP Advertisement`) carries `{MAC, optional IP, L2VNI, optional L3VNI, RMAC}` for unicast bridging/routing and ARP suppression. Type-3 (`Inclusive Multicast Ethernet Tag - IMET`) announces `{Originating VTEP IP, L2VNI}` so every Leaf knows which remote VTEPs participate in VNI X for Ingress Replication. Follow-up: Why do you see Type-3 routes even before any VM powers on? Because NVE brings up each configured `member vni` immediately.', difficulty: 'Senior' },
      { q: 'Why might a silent standby cluster appliance (which never transmits traffic until failover) fail to respond under strict EVPN `suppress-arp`, and how do you handle it?', a: 'B1-B2: If the appliance never sends a packet or ARP, its local Leaf never learns its IP/MAC to advertise via Type-2, though normal fallback floods should still reach it unless something blocks BUM. Senior Detail: During a silent failover or cold boot, the Leaf has no Type-2 MAC+IP entry in the suppression cache; normally, an ARP cache miss floods via Type-3 IMET to locate it. However, if a virtual VIP moves without sending a Gratuitous ARP (GARP), stale Type-2 entries on remote Leafs cause `suppress-arp` to keep answering with the *old* MAC/VTEP until ARP ages! Mitigate via GARP on VIP failover or lowered ARP aging timers. Follow-up: How does EVPN MAC Mobility handle GARPs? Increments the `MAC Mobility` sequence number extended community.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 7432 — BGP MPLS-Based Ethernet VPN', url: REFS.rfc7432 }
    ]
  });

  // =========================================================================
  // 12. evpn5d2b-arch-standalone-vs-aci-mlag
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'evpn5d2b-arch-standalone-vs-aci-mlag',
    title: 'Architecture Selection: Standalone NX-OS EVPN vs Cisco ACI vs Legacy MLAG/vPC vs EVPN-MH',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Evaluate Standalone NX-OS EVPN (CLI/NDFC), Cisco ACI (APIC Policy/COOP/OpFlex), Legacy MLAG/vPC, and Standards-Based EVPN Multihoming (ESI-MH) across real multi-workload enterprise criteria.',
    tags: ['Cisco ACI', 'Standalone NX-OS', 'NDFC', 'vPC', 'ESI Multihoming', 'Architecture Selection'],
    overview: 'Selecting a data center fabric architecture is an organizational and operational decision as much as a packet-forwarding one. Architects choosing among **Standalone NX-OS VXLAN EVPN** (managed via CLI/Ansible/NDFC), **Cisco ACI** (APIC controller-driven policy with COOP/IS-IS), **Traditional L2/L3 vPC/MLAG**, and **Standards-Based EVPN Multihoming (ESI-MH)** must balance team skillsets, multi-vendor interoperability, day-2 troubleshooting transparency, scale targets, and workload diversity—from deterministic VMware/Kubernetes clusters to zero-loss AI/RoCEv2 pods and brownfield legacy appliances.',
    keyConcepts: [
      { term: 'Standalone NX-OS EVPN (CLI / Ansible / NDFC)', detail: 'Open standards-based RFC 7348/7432/8365 fabric running on NX-OS 10.4(x). Offers full CLI transparency, clean Ansible/Terraform automation or optional **NDFC** GUI orchestration, and native multi-vendor BGP EVPN peering with Arista/Juniper/SONiC.' },
      { term: 'Cisco ACI (APIC Controller, COOP & EPG Contract Model)', detail: 'Proprietary intent-based fabric running custom ACI OS on Nexus 9000 hardware managed strictly via **APIC** controllers. Uses IS-IS + COOP (not BGP EVPN internally) with a whitelist **EPG + Contract** security model; powerful for centralized policy automation, yet abstracts CLI debugging and locks fabric hardware to Cisco ACI.' },
      { term: 'Legacy vPC / MLAG Pod (Non-EVPN)', detail: 'Simple 2-tier or collapsed-core Nexus pair carrying traditional VLANs and HSRP/OSPF without VXLAN. Ideal for small 2–6 rack footprints, edge colocation cages, or fixed legacy workloads where VXLAN EVPN operational overhead adds zero business value.' },
      { term: 'vPC Anycast VTEP vs EVPN Multihoming (ESI-MH, Type-1 & Type-4)', detail: 'Within NX-OS EVPN, **vPC Anycast VTEP** uses a dedicated peer-link + Anycast `Loopback1` (proven, mature, zero ESI config). **EVPN Multihoming (ESI-MH)** eliminates the physical peer-link completely using 10-byte Ethernet Segment Identifiers (`ESI`) and EVPN Type-1/Type-4 routes—enabling active/active 3-way/4-way host bonding and multi-vendor Leaf pairs.' }
    ],
    architectureDetails: [
      {
        term: 'Enterprise Multi-Workload Decision Framework',
        title: 'Enterprise Multi-Workload Decision Framework',
        detail: 'ASCII Workload Fit Spectrum:\n```\n[2-4 Racks / Simple SMB]      --> Legacy NX-OS vPC Collapsed Core (Lowest complexity)\n[10-200 Racks / Open/Multi-DC]--> Standalone NX-OS EVPN + NDFC/IaC (vPC or ESI-MH)\n[Strict Whitelist App/SecOps] --> Cisco ACI (APIC EPG/Contracts, centralized GUI)\n[Multi-Vendor / No Peer-Link] --> Standards EVPN ESI-MH (Type-1/4, zero vPC link)\n```'
      },
      {
        term: 'Realistic Enterprise Workload Mapping (VMware, K8s, Storage, AI)',
        title: 'Realistic Enterprise Workload Mapping (VMware, K8s, Storage, AI)',
        detail: '1) **Enterprise VMware/OpenShift Multi-Tenant Cloud**: Standalone NX-OS EVPN with vPC Anycast VTEPs (simple LACP host bonding, rapid vMotion via EVPN Type-2, NDFC automation). 2) **Kubernetes BGP MetalLB / Cilium**: Standalone NX-OS EVPN Type-5 + Border Leafs peering BGP directly to worker nodes. 3) **Multi-Vendor / Cloud-Native Scale-Out**: EVPN ESI-MH avoiding proprietary MLAG peer-links.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never deploy Cisco ACI without dedicating trained staff to APIC operational lifecycle, EPG/Bridge-Domain policy hygiene, and `vzAny`/contract TCAM budgeting—converting an ACI fabric back to Standalone NX-OS requires a full disruptive switch wipe and re-imaging. Conversely, never force EVPN VXLAN onto a tiny 2-switch remote branch closet where plain vPC satisfies all requirements in 50 lines of config.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'For brownfield migrations from Legacy vPC to NX-OS EVPN, deploy the new EVPN Spine-Leaf pod in parallel, bridge VLANs temporarily over a controlled L2/L3 migration border link (or Border Leaf) one rack at a time, and keep existing vPC SVIs on standby as an instant `no shutdown` fallback until all workloads validate on the EVPN Anycast Gateways.'
      }
    ],
    cliConfigs: [
      {
        title: 'Compare NX-OS vPC VTEP vs Standards-Based EVPN ESI Multihoming Config (Simulated evidence)',
        label: 'Compare NX-OS vPC VTEP vs Standards-Based EVPN ESI Multihoming Config (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Option A: NX-OS vPC Anycast VTEP (Uses shared secondary IP on Loopback1 + peer-link)
interface loopback1
  ip address 10.10.255.11/32
  ip address 10.10.255.100/32 secondary
!
! Option B: Standards EVPN Multihoming (NO vPC peer-link required; uses ESI)
! feature evpn-mh (or evpn esi multihoming per NX-OS 10.4 syntax)
evpn esi multihoming
interface port-channel10
  description DUAL-HOMED-SERVER-ESI-10
  switchport mode trunk
  evpn multihoming system-mac 0000.1111.2222
  ethernet-segment 10
    system-mac 0000.1111.2222`
      },
      {
        title: 'Audit EVPN Multihoming Type-1/Type-4 Routes & DF Election State (Simulated evidence)',
        label: 'Audit EVPN Multihoming Type-1/Type-4 Routes & DF Election State (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn route-type 1
show bgp l2vpn evpn route-type 4
show evpn ethernet-segment detail
show nve ethernet-segment`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 1` and `route-type 4` display Ethernet Auto-Discovery and Ethernet Segment routes across Leaf peers without any vPC peer-link, while `show evpn ethernet-segment detail` confirms Designated Forwarder (DF) election for BUM traffic.',
    comparisonTable: {
      title: 'Data Center Architecture Comparison: Legacy vPC vs Standalone EVPN vs ESI-MH vs Cisco ACI',
      headers: ['Criterion', 'Legacy NX-OS vPC (No VXLAN)', 'NX-OS EVPN + vPC VTEP', 'NX-OS EVPN + ESI-MH', 'Cisco ACI (APIC Fabric)'],
      rows: [
        ['Multi-Vendor Interop', 'Proprietary MLAG per pair', 'Open EVPN fabric; vPC local', '100% Open Standards (RFC 7432)', 'Closed Cisco ACI ecosystem'],
        ['Peer-Link Cabling', 'Mandatory physical peer-link', 'Mandatory physical peer-link', 'Zero peer-link (uses Spine fabric)', 'Zero peer-link (APIC/COOP)'],
        ['Max Scale / Rack Count', '2–8 racks (STP/L2 bounded)', '100+ racks (Clos L3 + EVPN)', '100+ racks + 3/4-way host LAG', '200+ racks (APIC pod scale)'],
        ['CLI Debugging & IaC', 'Native NX-OS CLI / Ansible', 'Native NX-OS CLI / Ansible / NDFC', 'Native NX-OS CLI / Ansible / NDFC', 'APIC GUI / REST / Moquery'],
        ['Built-in Micro-Seg', 'VACLs / external FW only', 'VRFs + VACLs / external FW', 'VRFs + VACLs / external FW', 'Native EPG + Contract whitelist']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Dual-homed server on EVPN ESI-MH experiences duplicate BUM packets or one-way BUM drops',
        causes: [
          'LACP `system-mac` or 10-byte `ESI` value differs slightly between Leaf-1 and Leaf-2, preventing Type-4 Designated Forwarder (DF) election.',
          'Server LACP bonds failed to negotiate matching system-ID, treating links as separate hosts.'
        ],
        resolution: [
          'Inspect `show evpn ethernet-segment detail` and confirm identical ESI and `DF` status (`Designated` on one Leaf, `Non-Designated` on peer).',
          'Align identical `system-mac` and `ethernet-segment` IDs across both multihomed Leaves.'
        ]
      },
      {
        symptom: 'Brownfield vPC-to-EVPN migration causes intermittent duplicate-gateway ARP storms during cutover',
        causes: [
          'Both Legacy vPC HSRP/SVI and new EVPN Anycast Gateway SVI remained active (`no shutdown`) simultaneously across a bridged L2 migration trunk.',
          'VRRP/HSRP virtual MAC conflicts or loops over the temporary migration link.'
        ],
        resolution: [
          'Place temporary migration L2 link under strict `storm-control`, filter FHRP packets (`HSRP/VRRP`) across the migration border, or migrate one VLAN/subnet atomically.',
          'Keep target EVPN Anycast SVI `shutdown` until legacy HSRP SVI is shut down during the cutover step.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Architecture Trade-Off Evaluation & ESI-MH vs vPC Comparison',
      objectives: ['Design an architecture recommendation for three distinct enterprise workloads', 'Verify EVPN Type-1/Type-4 Designated Forwarder state in ESI-MH'],
      steps: [
        'Write a 1-page architecture decision record (ADR) selecting among Legacy vPC, Standalone NX-OS EVPN (vPC VTEP), EVPN ESI-MH, and Cisco ACI for: (a) a 3-rack branch colocation cage, (b) a 40-rack multi-vendor K8s/VMware cloud, and (c) a compliance-heavy banking core demanding centralized contract whitelists.',
        'Draft the NX-OS `evpn esi multihoming` config for a dual-homed Linux server (`port-channel 10`) and trace how Type-1 (Aliasing) and Type-4 (DF Election) replace the vPC peer-link.',
        'Document the atomic cutover and rollback procedure for migrating VLAN 10 from legacy HSRP to an EVPN Distributed Anycast Gateway.'
      ]
    },
    interviewQA: [
      { q: 'When is a simple Legacy NX-OS vPC design actually a better engineering choice than VXLAN BGP EVPN?', a: 'B1-B2: For small 2–6 rack environments with minimal tenancy, plain vPC avoids unnecessary VXLAN/BGP complexity. Senior Detail: Deploying OSPF/BGP underlays, Spine Route Reflectors, L2VNI/L3VNI mappings, and jumbo MTU tuning for a 2-switch colocation cage adds operational overhead without solving a real scaling bottleneck. A clean vPC pair with SVI/OSPF suffices unless multi-tenancy, >4K VLANs, or Spine-Leaf horizontal growth is planned. Follow-up: What is the upgrade path later? Add Spines and migrate Leafs to EVPN incrementally.', difficulty: 'Foundation' },
      { q: 'What key architectural advantage does EVPN Multihoming (ESI-MH) offer over vPC Anycast VTEP, and what operational trade-off comes with it?', a: 'B1-B2: ESI-MH removes the physical vPC peer-link and allows multi-vendor or 3+ way active-active server bonding, at the cost of extra Type-1/Type-4 BGP state. Senior Detail: With vPC, dual-homed Leafs must be identical Cisco Nexus models cabled with a dedicated 100G/400G peer-link and restricted to 2-way pairs. ESI-MH uses Type-1 (mass withdrawal + aliasing) and Type-4 (DF election) routes across Spines with zero peer-link—supporting multi-vendor pairs and 3/4-way LAGs, though orphan-to-orphan traffic inside a rack must traverse a Spine. Follow-up: Which option is more mature in enterprise Cisco Nexus deployments? vPC Anycast VTEP remains the most widely deployed.', difficulty: 'Intermediate' },
      { q: 'Compare Cisco ACI against Standalone NX-OS VXLAN EVPN for an organization prioritizing NetDevOps GitOps automation and multi-vendor openness.', a: 'B1-B2: Standalone NX-OS EVPN fits GitOps and multi-vendor gear natively, whereas ACI locks you into Cisco APIC controllers and proprietary policy models. Senior Detail: Standalone NX-OS uses open RFC 7348/7432/8365 EVPN, letting teams automate with Terraform/Ansible/NDFC, inspect standard BGP/L2RIB tables, and peer seamlessly with Arista or Juniper switches. ACI delivers powerful centralized EPG/Contract micro-segmentation via APIC, but uses proprietary COOP/OpFlex internals and prevents mixed-vendor Leaf/Spine hardware. Follow-up: Can ACI switches be converted to NX-OS later? Yes, via clean boot/re-image during downtime.', difficulty: 'Senior' },
      { q: 'An enterprise operates a legacy 6-rack vPC data center and must migrate 80 VLANs to a new 24-rack NX-OS VXLAN EVPN fabric without re-IPing VMs. Design the cutover and rollback.', a: 'B1-B2: Interconnect the old and new fabrics via a temporary migration link, filter HSRP between them, and cut over gateways one VLAN at a time. Senior Detail: Build the new EVPN fabric completely in parallel with identical VLAN IDs and target Anycast Gateway SVIs left `shutdown`. Trunk the migrating VLANs over a temporary L2 border link (with HSRP/BPDU guard filtering so legacy HSRP stays isolated), live-vMotion VMs to EVPN racks, then atomically `shutdown` the legacy HSRP SVI and `no shutdown` the EVPN Anycast SVI per VLAN. Keep the legacy SVI ready for instant `no shutdown` rollback. Follow-up: Why never leave both HSRP and EVPN Anycast GW active simultaneously on the same bridged VLAN? Causes severe MAC/ARP thrashing and asymmetric return drops.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'Cisco Nexus 9000 NX-OS vPC Configuration Guide 10.4(x)', url: REFS.nxVpcGuide104 },
      { label: 'RFC 7432 — BGP MPLS-Based Ethernet VPN', url: REFS.rfc7432 }
    ]
  });
})();
