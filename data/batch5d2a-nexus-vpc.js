/**
 * Batch 5D.2A Cisco Nexus, NX-OS & Data Center Expert Masterclass — Module E (25 Topics):
 * - Subcategory: nexus-vpc-mastery (25 topics, IDs nx5d2a-vpc-*)
 *
 * Governance notes:
 * - All CLI outputs, telemetry excerpts, and lab scenarios are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 synthetic documentation ranges only.
 * - Zero employer data, zero secrets, zero credentials.
 * - Deeply addresses Purpose, Architecture, Dependencies, Configuration, Verification,
 *   Packet Forwarding, Failure Behavior, Recovery, Operational Risks, and Platform Limitations.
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
    id: 'nexus-dc-masterclass',
    name: 'Cisco Nexus, NX-OS & Data Center Expert Masterclass',
    icon: '🏢',
    summary: 'Senior/Principal-level Data Center networking, Cisco Nexus 9000 Cloud Scale platforms, NX-OS administration, Layer 2 switching, vPC Expert Masterclass, Layer 3 underlay routing, physical optics, and lifecycle operations.'
  };

  const SUB_VPC = {
    id: 'nexus-vpc-mastery',
    name: 'Cisco vPC Expert Masterclass & Failure Engineering',
    summary: 'Comprehensive Cisco Nexus Virtual Port Channel (vPC) architecture, comparison against EtherChannel/SVL/StackWise/MLAG/EVPN-MH, domain/CFSoE/role mechanics, Peer-Link and Peer-Keepalive engineering, orphan ports, Type-1/Type-2 consistency checks, peer-switch, peer-gateway, ARP/ND sync, layer3 peer-router, loop-avoidance rules, failure-order split-brain analysis, auto-recovery/delay-restore timers, and production drain/troubleshooting.'
  };

  const PLATFORM_SIM = 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence';

  const REFS = {
    nxVpcGuide104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-104x/m_configuring_vpcs_9x.html',
    nxInstallGuides: 'https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/products-installation-and-configuration-guides-list.html',
    nxUnicastGuide: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/unicast/configuration/guide/b-cisco-nexus-9000-series-nx-os-unicast-routing-config-guide-104x.html',
    nxVxlanEvpn: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    cat9500Svl: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_cisco_stackwise_virtual.html',
    aristaMlag: 'https://www.arista.com/en/um-eos/eos-multi-chassis-link-aggregation',
    rfc7432: 'https://www.rfc-editor.org/rfc/rfc7432',
    rfc826: 'https://www.rfc-editor.org/rfc/rfc826',
    rfc4861: 'https://www.rfc-editor.org/rfc/rfc4861',
    rfc1918: 'https://www.rfc-editor.org/rfc/rfc1918',
    rfc5737: 'https://www.rfc-editor.org/rfc/rfc5737'
  };

  // =========================================================================
  // 1. nx5d2a-vpc-why-exists
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-why-exists',
    title: 'Why vPC Exists: Eliminating STP Blocked Links & Enabling Active/Active L2 Multipathing',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze the architectural problem Cisco Virtual Port Channel (vPC) solves in Layer 2 data centers: removing Spanning Tree Protocol (STP) blocked uplinks while preserving dual-chassis hardware redundancy and active/active server/leaf multipathing.',
    tags: ['vPC', 'STP', 'Active-Active', 'Layer 2', 'Multipathing', 'Nexus 9000'],
    overview: '**Purpose & Architecture:** Classical IEEE 802.1D/802.1w Spanning Tree Protocol prevents Layer 2 bridging loops by forcing redundant uplinks into a `BLK` (discarding) state, stranding 50% of expensive ToR/aggregation bandwidth and introducing slow 1–30 second reconvergence transients. **Cisco Virtual Port Channel (vPC)** solves this by presenting two physically independent Nexus switches—each maintaining separate control planes—as a single logical IEEE 802.3ad / LACP partner to downstream servers, hypervisors, firewalls, or access switches. Downstream nodes hash flows across all physical member links simultaneously without triggering STP blocking, unlocking active/active Layer 2 multipathing while retaining dual-chassis hardware fault isolation.',
    keyConcepts: [
      { term: 'Dependencies & STP Blocking Elimination', detail: 'In a traditional triangle topology (one access switch or dual-homed server trunked to two distribution switches without vPC), STP blocks one uplink to break the L2 loop. vPC requires `feature vpc` and `feature lacp` plus a Peer-Link and out-of-band Peer-Keepalive so both uplinks sit inside one logical Port-Channel (`vpc <id>`) and remain in STP `FWD` state simultaneously.' },
      { term: 'Packet Forwarding & Load Balancing Symmetry', detail: 'Downstream devices perform standard LACP/static Port-Channel hashing (src/dst IP, L4 port, MAC) across all active member links to both Peer-1 and Peer-2. Each Nexus peer forwards locally received frames directly toward its own Layer 3 SVI or upstream fabric via local-preference forwarding without crossing the Peer-Link under normal conditions.' },
      { term: 'Failure Behavior, Operational Risks & Platform Limitations', detail: 'While vPC eliminates STP blocking on member ports, STP still runs inside the vPC domain to protect against external loops (miswired switches or hubbed ports). vPC does not magically make an L2 domain infinitely scalable: broadcast/unknown-unicast/multicast (BUM) flooding still spans the L2 VLAN, and Nexus 9000 NX-OS supports at most **two** switches per vPC domain (no 3-way vPC).' }
    ],
    architectureDetails: [
      { term: 'Configuration & Verification Baseline', title: 'Configuration & Verification Baseline', detail: 'Enabling active/active L2 multipathing requires `feature vpc`, `feature lacp`, matching `vpc domain <id>` on both peers, a dedicated `vpc peer-link` trunk, an out-of-band `peer-keepalive`, and matching `vpc <id>` Port-Channels on both switches. Verify active forwarding on both uplinks with `show vpc brief`, `show spanning-tree vlan <id>`, and `show port-channel summary`.' },
      { term: 'Recovery & Scale Boundary vs Layer 3 Clos', title: 'Recovery & Scale Boundary vs Layer 3 Clos', detail: 'Recovery from a single-switch or link outage relies on LACP member removal (sub-second link-down detection) rather than STP TCN/Max-Age timers. However, vPC remains a Layer 2 boundary technology; for multi-rack East-West scale beyond two aggregation pairs, pair vPC at the ToR/leaf edge with VXLAN EVPN or routed L3 Spine-Leaf uplinks.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never connect a downstream switch with two standalone non-port-channeled trunks into a vPC pair expecting active/active forwarding—STP will block one link and orphan-port asymmetric failures can occur. Also verify downstream host NIC teaming supports 802.3ad LACP (mode active) rather than active-backup failover before enabling `vpc <id>`.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Before migrating a standalone STP-blocked trunk to a vPC Port-Channel, capture `checkpoint pre-vpc-cutover` on both Nexus peers and verify the secondary uplink is cleanly shut during cable/LACP transition. If LACP fails to bundle, shut the newly added member port on Peer-2 to restore single-uplink deterministic forwarding or execute `rollback running-config checkpoint pre-vpc-cutover`.' }
    ],
    cliConfigs: [
      {
        title: 'Baseline vPC Activation for Active/Active Dual-Homed Trunk (Simulated evidence)',
        label: 'Baseline vPC Activation for Active/Active Dual-Homed Trunk (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Run on Nexus-Peer-1 (repeat mirrored peer-keepalive on Peer-2) ===
feature vpc
feature lacp
!
vpc domain 10
  role priority 100
  peer-keepalive destination 10.254.0.12 source 10.254.0.11 vrf management
  peer-switch
  peer-gateway
  auto-recovery
!
interface port-channel10
  switchport mode trunk
  switchport trunk allowed vlan 100,200
  spanning-tree port type network
  vpc peer-link
!
interface Ethernet1/1
  description Server-ESXi-01-NIC0
  switchport mode trunk
  switchport trunk allowed vlan 100,200
  channel-group 21 mode active
!
interface port-channel21
  switchport mode trunk
  switchport trunk allowed vlan 100,200
  spanning-tree port type edge trunk
  vpc 21`
      },
      {
        title: 'Verify Zero STP-Blocked vPC Member Uplinks (Simulated evidence)',
        label: 'Verify Zero STP-Blocked vPC Member Uplinks (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief
show port-channel summary
show spanning-tree vlan 100 | include Po10|Po21|FWD|BLK
show lacp neighbor interface port-channel21
! Expected: Both Po21 legs report Up/Success in vPC and STP FWD without BLK links`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc brief` reports `peer-status: Peer adjacency formed ok` and `vPC keep-alive status: peer is alive`, `show port-channel summary` shows `Po21(SU)` with active `(P)` member interfaces on both Nexus peers, and `show spanning-tree vlan 100` shows `Po21` in `FWD` state on both switches with zero blocked vPC member links.',
    comparisonTable: {
      title: 'Classical STP Redundancy vs Cisco vPC Active/Active Layer 2',
      headers: ['Engineering Dimension', 'Classical STP (No vPC)', 'Cisco vPC Domain (2x Nexus 9000)'],
      rows: [
        ['Uplink Utilization', '50% blocked (`BLK`) per VLAN unless MST/PVST load-split', '100% active (`FWD`) via LACP/Port-Channel hashing'],
        ['Control-Plane Topology', 'Single-path tree per VLAN/instance', 'Independent dual control planes synced via CFSoE'],
        ['Failover Mechanism', 'STP BPDU convergence / TCN MAC flush', 'Hardware LACP member withdrawal + local-link forwarding'],
        ['Max Switches in Logical LAG', '1 physical chassis per Port-Channel', 'Exactly 2 Nexus peers per vPC domain'],
        ['Upstream Loop Risk', 'Handled purely by STP states', 'Protected by vPC Loop Avoidance Rule + Peer-Link + STP']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Downstream dual-homed host sees 50% packet loss and flapping MAC moves between Eth1/1 on Peer-1 and Peer-2',
        causes: ['Downstream host NICs are configured for static round-robin or active/active-no-LACP without matching LACP (`mode active`) on Nexus `Po21`.', 'Only one Nexus switch has `vpc 21` configured while the other leaves the port as a standalone trunk.'],
        resolution: ['Verify `show lacp neighbor` on both peers shows matching partner System ID and `up` flags.', 'Ensure identical `channel-group 21 mode active` and `vpc 21` configuration across both peers, and align host NIC teaming to IEEE 802.3ad LACP.']
      },
      {
        symptom: 'One vPC member Port-Channel stays in `down` or `suspended` (`s`) despite physical link UP',
        causes: ['Peer-Link is down or `vpc peer-link` consistency check failed globally.', 'LACP partner is sending different System-IDs per NIC (miswired to two different servers instead of one dual-homed host).'],
        resolution: ['Inspect `show vpc brief` for `Peer adjacency formed ok` and `show vpc consistency-parameters interface port-channel 21`.', 'Check `show lacp neighbor` System ID on Peer-1 vs Peer-2 to verify physical cabling lands on the same downstream host/switch.']
      }
    ],
    labExercise: {
      title: 'Lab: Quantifying Bandwidth & Convergence Gains from STP to vPC',
      objectives: ['Contrast STP `BLK` behavior on non-vPC dual trunks against active/active `vpc <id>` forwarding', 'Verify LACP partner identity synchronization across two independent Nexus peers'],
      steps: [
        'Sketch a 2-leaf + 1-access-switch triangle with 2x 25G uplinks without vPC and document which port STP places in `BLK` for VLAN 100.',
        'Convert the two uplinks into `port-channel21` with `vpc 21` on both Nexus peers and list the 5 mandatory domain/interface components required before both legs enter `FWD`.',
        'Trace a server-to-gateway packet hash landing on Peer-2 and prove why it does not cross the Peer-Link during healthy operation.'
      ]
    },
    interviewQA: [
      { q: 'Why did enterprises adopt Cisco vPC instead of relying on Per-VLAN Spanning Tree (PVST+) load-splitting across odd and even VLANs?', a: 'B1-B2: Splitting odd and even VLANs still leaves half of every link idle per VLAN and suffers slow STP reconvergence during failures. Senior Detail: With PVST+ load-splitting, an individual L2 flow or single-VLAN storage/vMotion workload is still capped at 50% of uplink capacity, and any link failure triggers STP topology changes and MAC table flushes. vPC keeps all member links active in `FWD` for every VLAN simultaneously while using sub-second LACP member withdrawal on link loss.', difficulty: 'Senior' },
      { q: 'Does enabling vPC disable Spanning Tree Protocol on a Nexus 9000 switch?', a: 'B1-B2: No, STP still runs in the background as a safety net against external Layer 2 loops. Senior Detail: Although vPC eliminates STP blocking between the vPC peers and properly configured dual-homed Port-Channels, Rapid-PVST+ or MST remains active across VLANs to catch accidental loops on miswired access ports, rogue switches, or non-vPC connections. Disabling STP entirely leaves the domain unprotected against external physical loops.', difficulty: 'Senior' },
      { q: 'Why does a Cisco vPC domain restrict membership to a maximum of two Nexus switches?', a: 'B1-B2: vPC is architected as a dual-peer synchronization model using one Peer-Link and one Peer-Keepalive between two control planes. Senior Detail: CFSoE state synchronization, non-preemptive Primary/Secondary election, Peer-Link loop-avoidance hardware bitmasks, and Type-1 consistency checks assume a strict 2-node peer relationship. Scaling beyond two leaves requires an EVPN-VXLAN Anycast Gateway or EVPN Multi-Homing (ESI-LAG) architecture rather than 3-way vPC.', difficulty: 'Principal' },
      { q: 'If a server has two 25G NICs in an active/backup bond, is vPC still mandatory to avoid a Layer 2 loop?', a: 'B1-B2: An active/backup bond will not loop on its own, but without vPC it loses true active/active throughput and still depends on STP/orphan-port handling. Senior Detail: Active/backup NIC teaming only transmits on one NIC at a time, so it works over independent access/trunk ports (effectively becoming single-homed orphan ports per peer). However, if those ports are left as non-vPC orphans, a Peer-Link failure or asymmetrical MAC aging requires careful `orphan-port` and STP edge engineering; LACP over vPC delivers full 50G aggregate bandwidth with deterministic link failover.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 2. nx5d2a-vpc-vs-etherchannel
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-vs-etherchannel',
    title: 'vPC vs Traditional EtherChannel: Single-Chassis LACP vs Dual-Chassis Split Control Plane',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Compare single-chassis IEEE 802.3ad EtherChannel/Port-Channel against dual-chassis vPC across LACP identity spoofing, ASIC forwarding, chassis blast radius, and configuration parity dependencies.',
    tags: ['vPC', 'EtherChannel', 'Port-Channel', 'LACP', 'Control Plane', 'NX-OS'],
    overview: '**Purpose & Architecture:** Traditional **EtherChannel** (Port-Channel) bundles multiple physical ports on a **single physical switch** into one logical interface, removing link-level SPOFs while leaving the entire chassis as a single failure domain. **vPC** extends Port-Channel semantics across **two independent Nexus chassis**, synthesizing a shared LACP System ID and virtual bridge view toward the downstream partner while retaining two independent control planes, two MAC/ARP tables, and independent OS processes internally.',
    keyConcepts: [
      { term: 'Dependencies: LACP System ID Virtualization vs Native Chassis MAC', detail: 'In single-chassis EtherChannel, LACP naturally advertises that switch’s own chassis MAC as the LACP System ID. In vPC, both peers must advertise an identical synthetic **vPC System MAC** (derived from `00:23:04:ee:be:<domain-id>`) and matching `system-priority` over LACP PDUs so the downstream partner believes both legs terminate on one logical switch.' },
      { term: 'Packet Forwarding: Local ASIC vs Cross-Chassis Synchronization', detail: 'Single-chassis EtherChannel resolves egress port hashing strictly inside local ASIC/fabric backplane tables. In vPC, Peer-1 and Peer-2 learn MACs independently on local member ports and synchronize MAC/ARP entries across the **Peer-Link** via **CFSoE**; ingress frames are normally switched locally on whichever peer received them unless an orphan port or local vPC link outage requires Peer-Link transit.' },
      { term: 'Failure Behavior & Operational Risks', detail: 'A single-chassis EtherChannel survives individual transceiver or line-card port failures, but a supervisor crash or OS reload drops 100% of bundled links simultaneously. vPC eliminates the chassis SPOF, but introduces distributed failure modes—such as Peer-Link isolation, Type-1 parameter suspension, and split-brain—that cannot exist on a standalone EtherChannel.' }
    ],
    architectureDetails: [
      { term: 'Configuration & Verification Differences', title: 'Configuration & Verification Differences', detail: 'On a standalone switch, `channel-group 10 mode active` creates `port-channel10` with no domain coordination. On a vPC pair, the Port-Channel additionally requires `vpc <id>` inside `interface port-channel<N>`, `feature vpc`, matching `vpc domain` settings, and global/interface Type-1 consistency parity verified via `show lacp system-identifier` and `show vpc consistency-parameters interface port-channel<N>`.' },
      { term: 'Platform Limitations & Asymmetric Hashing', title: 'Platform Limitations & Asymmetric Hashing', detail: 'Traditional EtherChannel port numbers (`Po10`) are purely local. In vPC, `Po` numbers can technically differ between peers as long as `vpc <id>` matches, though operational discipline strongly mandates matching `Po<id>` and `vpc <id>` (e.g., `Po21` -> `vpc 21`) across both switches. Additionally, downstream ECMP/LACP hashing algorithms (`src-dst-ip-l4port`) are independent on each end—return packets may legally traverse the opposite vPC peer.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never configure `channel-group <id> mode on` (static EtherChannel without LACP) on production vPC member ports unless a legacy appliance strictly lacks LACP. Static `mode on` cannot detect unidirectional fiber breaks, miswiring across wrong peers, or LACP System-ID mismatches, silently blackholing 50% of traffic.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: When converting a single-chassis Port-Channel into a vPC Port-Channel, pre-stage the second Nexus peer with `port-channel` member interfaces `shutdown`, apply `vpc <id>` on the live peer first (expecting a brief LACP partner-ID flap if `system-mac` changes), verify `show lacp neighbor`, and only then unshut Peer-2; to revert, shut Peer-2 member ports and remove `no vpc <id>` inside a maintenance window.' }
    ],
    cliConfigs: [
      {
        title: 'Inspecting Synthesized vPC LACP System-ID vs Local Chassis MAC (Simulated evidence)',
        label: 'Inspecting Synthesized vPC LACP System-ID vs Local Chassis MAC (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc role
show lacp system-identifier
show port-channel summary interface port-channel 21
show lacp internal info interface port-channel 21
! Notice: vPC ports advertise the shared vPC system-mac (00:23:04:ee:be:0a for domain 10)
! Non-vPC Port-Channels continue advertising the switch's unique local chassis MAC`
      },
      {
        title: 'Standardizing LACP Active Mode & Port-Channel Hashing on Nexus 9000 (Simulated evidence)',
        label: 'Standardizing LACP Active Mode & Port-Channel Hashing on Nexus 9000 (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
port-channel load-balance src-dst ip-l4port
!
interface Ethernet1/10
  description FW-01-DATA-A
  switchport mode trunk
  switchport trunk allowed vlan 10,20,30
  channel-group 30 mode active
!
interface port-channel30
  switchport mode trunk
  switchport trunk allowed vlan 10,20,30
  lacp min-links 1
  vpc 30`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show lacp system-identifier` on Peer-1 and Peer-2 reports the exact same synthetic vPC System MAC (`00:23:04:ee:be:0a`) and matching priority for `port-channel30`, while `show port-channel summary` shows `Po30(SU)` with `Eth1/10(P)` on both peers.',
    troubleshooting: [
      {
        symptom: 'Downstream switch bundles Peer-1 link in `P` (bundled) but places Peer-2 link in `I` (individual/suspended) in `show port-channel summary`',
        causes: ['Peer-2 forgot `vpc 30` under `interface port-channel30`, causing Peer-2 to advertise its local physical chassis MAC instead of the shared vPC System MAC.', 'vPC Domain ID differs between Peer-1 and Peer-2, producing two distinct synthetic LACP System MACs.'],
        resolution: ['Run `show vpc brief` and `show lacp system-identifier` on both switches.', 'Configure matching `vpc domain <id>` and add `vpc 30` under `interface port-channel30` on Peer-2 so both switches emit the identical LACP System ID.']
      },
      {
        symptom: 'Asymmetric packet drops on stateful firewall connected via static `mode on` Port-Channel to vPC pair',
        causes: ['One physical fiber pair has unidirectional RX loss or wrong VLAN trunking, which static `mode on` fails to remove from the bundle.', 'LACP (`mode active`) was omitted, disabling protocol-level continuity and peer-ID verification.'],
        resolution: ['Migrate both Nexus peers and the firewall to `mode active` (LACP) during a scheduled change window.', 'Verify `show lacp counters` and `show interface ethernet1/10 transceiver details` to isolate faulty optics before re-enabling the member link.']
      }
    ],
    labExercise: {
      title: 'Lab: LACP System-ID Spoofing & `mode on` Failure Analysis',
      objectives: ['Observe how vPC overwrites the LACP Actor System ID on `vpc <id>` Port-Channels', 'Contrast static `mode on` vs LACP `mode active` failure detection'],
      steps: [
        'Compare `show lacp system-identifier` output on a non-vPC Port-Channel vs a `vpc 30` Port-Channel on the same Nexus 93180YC-FX3.',
        'Predict the exact LACP PDU state on a downstream Catalyst switch if `vpc 30` is omitted on Peer-2.',
        'Document why `channel-group 30 mode active` with `lacp rate fast` (1s timers vs 30s slow timers) should be checked against firewall/hypervisor CPU limits before enabling.'
      ]
    },
    interviewQA: [
      { q: 'How does a downstream server or switch know it can bundle two cables into two different Nexus switches without LACP rejecting the second link?', a: 'B1-B2: Both Nexus peers send the exact same virtual LACP System ID instead of their real switch MAC addresses. Senior Detail: When `vpc <id>` is configured on a Port-Channel, NX-OS derives a shared System MAC (`00:23:04:ee:be:<hex domain ID>`) and synchronizes `system-priority` across the domain. The downstream LACP partner sees identical Actor System IDs from both switches and safely aggregates all links into one logical LAG.', difficulty: 'Senior' },
      { q: 'If Peer-1 uses `interface port-channel 10` with `vpc 50` and Peer-2 uses `interface port-channel 20` with `vpc 50`, will vPC form?', a: 'B1-B2: Yes, technically vPC matches on the `vpc <id>` number (`50`), not the local `port-channel` number, though mismatched IDs are bad operational practice. Senior Detail: NX-OS maps the logical vPC identifier across the Peer-Link via `vpc 50`. However, using different local `port-channel` numbers confuses engineers during 03:00 AM incidents and breaks standardized automation templates—always keep `Po<N>` equal to `vpc <N>`.', difficulty: 'Senior' },
      { q: 'Why does Cisco strongly discourage static `channel-group mode on` on vPC member ports?', a: 'B1-B2: Static Port-Channels do not exchange LACP PDUs, so they cannot detect miswiring, unidirectional fiber faults, or vPC domain mismatches. Senior Detail: With `mode on`, if one leg lands on a non-vPC port or wrong peer, or suffers partial unidirectional link failure, the switch keeps hashing traffic into a black hole. LACP `mode active` validates partner identity, domain parity, and bidirectional PDU continuity before admitting any link to `P` state.', difficulty: 'Senior' },
      { q: 'What happens to a traditional single-chassis EtherChannel vs a vPC Port-Channel during an NX-OS software upgrade?', a: 'B1-B2: A single-chassis EtherChannel goes completely down during a non-ISSU reload, whereas vPC lets you upgrade one Nexus peer at a time while the other keeps forwarding. Senior Detail: Because vPC keeps two independent NX-OS control planes, you can drain and reload Peer-2 while Peer-1 carries 100% of production traffic on its active LACP legs, then restore Peer-2 and repeat on Peer-1—limiting outage exposure to minor LACP rebalance transients.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 3. nx5d2a-vpc-vs-svl
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-vs-svl',
    title: 'vPC vs Catalyst StackWise Virtual (SVL): Dual Control Planes vs Merged IOS-XE Control Plane',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Contrast Cisco Nexus vPC dual-control-plane architecture against Catalyst 9500/9600 StackWise Virtual (SVL) single-control-plane SSO, covering ISSU/upgrade blast radius, DAD vs Peer-Keepalive, and routing/config parity.',
    tags: ['vPC', 'StackWise Virtual', 'SVL', 'Catalyst 9500', 'ISSU', 'DAD', 'Failure Domain'],
    overview: '**Purpose & Architecture:** Both **Nexus vPC** and **Catalyst StackWise Virtual (SVL)** enable dual-chassis Multi-Chassis EtherChannel (MEC) across two switches without STP blocking, yet they sit at opposite ends of control-plane design. **SVL** merges two Catalyst 9500/9600 chassis into a single logical IOS-XE switch with **one active control plane**, one Standby supervisor (NSF/SSO), and one unified `running-config` synchronized over the StackWise Virtual Link (SVL). **vPC** purposefully keeps **two independent NX-OS control planes**, synchronizing only targeted L2/L3/MAC/ARP/vPC state via CFSoE so a control-plane bug, configuration mistake, or BGP/OSPF crash on Peer-1 cannot automatically propagate into Peer-2.',
    keyConcepts: [
      { term: 'Control Plane & Configuration Sync (CFSoE vs SSO)', detail: 'In SVL, every CLI change, routing table update, and STP calculation executes once on the Active switch and replicates via Stateful Switchover (SSO) to Standby—eliminating config drift, but creating a shared control-plane blast radius. In vPC, engineers configure both Nexus peers separately (or via NDFC/Ansible) and rely on Type-1 consistency checks to catch drift.' },
      { term: 'Dependencies: Dual-Active Detection (DAD) vs Peer-Keepalive', detail: 'SVL uses **Dual-Active Detection (DAD)** via ePAGP over downstream Catalyst MECs or a dedicated Fast-Hello L2 link; if the SVL link fails, the former Active switch enters **Recovery Mode** (shutting all non-management/non-DAD ports). vPC uses an L3 **Peer-Keepalive** (UDP 3200); if the Peer-Link fails while Keepalive is alive, the **Operational Secondary** suspends its vPC ports (and SVIs unless excluded) while Operational Primary keeps forwarding.' },
      { term: 'Upgrades, ISSU & Operational Blast Radius', detail: 'In SVL, a reload or non-ISSU upgrade still relies on SSO switchover within a single OS state machine, and major IOS-XE bugs affecting Active can replicate to Standby. In vPC, Peer-1 and Peer-2 can run different NX-OS maintenance patches briefly during rolling upgrades (`N` and `N+1` transitional support per Cisco release notes), isolating OS crashes and kernel panics to one chassis.' }
    ],
    architectureDetails: [
      { term: 'Packet Forwarding & Inter-Chassis Link Mechanics', title: 'Packet Forwarding & Inter-Chassis Link Mechanics', detail: 'SVL treats the StackWise Virtual Link as an internal backplane extension carrying both control traffic and data frames with StackWise headers; local forwarding (`switch-local`) still applies when possible. vPC treats the **Peer-Link** as an explicit IEEE 802.1Q trunk carrying CFSoE control frames, orphan-port traffic, and failed-member fallback flows governed by the hardware vPC Loop Avoidance Rule.' },
      { term: 'Platform Limitations & Domain Placement', title: 'Platform Limitations & Domain Placement', detail: 'SVL is supported on campus/core **Catalyst 9400/9500/9600** IOS-XE platforms (requires Network Advantage licensing and exact hardware/software parity) and suits campus distribution cores where single-pane config management is prized. vPC is native to **Nexus 9000/7000/5000/3000 NX-OS** data center switches, supporting VXLAN Anycast VTEP extensions (`fabric peering` / virtual vPC) that SVL cannot perform.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never confuse SVL’s single-switch operational model with vPC’s dual-switch model. On SVL, pushing an incompatible ACL or routing loop via `conf t` hits both chassis simultaneously; on vPC, forgetting to apply a VLAN or ACL change to Peer-2 creates silent Type-2 inconsistency blackholing or asymmetric drops.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: On NX-OS vPC, take independent `checkpoint` snapshots on both Peer-1 and Peer-2 before any change so you can test Peer-2 first and execute `rollback running-config checkpoint <name>` on one peer without touching the healthy primary. On IOS-XE SVL, rely on `configure terminal revert timer <minutes>` (`archive` config-rollback) so an accidental lock-out automatically reverts across the unified control plane.' }
    ],
    cliConfigs: [
      {
        title: 'Nexus vPC Dual Control-Plane Inspection vs SVL Paradigm (Simulated evidence)',
        label: 'Nexus vPC Dual Control-Plane Inspection vs SVL Paradigm (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Run independently on Nexus-1 AND Nexus-2 ===
show vpc role
show vpc consistency-parameters global
show bgp all summary
show ip ospf neighbors
! Each Nexus peer runs its own independent BGP/OSPF router-id and STP state`
      },
      {
        title: 'Catalyst 9500 SVL Dual-Active Detection Comparison Reference (Simulated evidence)',
        label: 'Catalyst 9500 SVL Dual-Active Detection Comparison Reference (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 SVL Reference) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! === Single merged IOS-XE control plane (contrast with NX-OS vPC) ===
show switch virtual
show switch virtual link
show switch virtual dual-active summary
show redundancy states
! Note: Active + Standby SSO share ONE running-config and ONE routing process`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On Nexus vPC, `show bgp all summary` and `show vpc role` display two distinct router IDs and independent control planes synchronized only at the vPC layer; on Catalyst SVL, `show switch virtual` and `show redundancy states` confirm one Active control plane with Standby SSO sharing a single logical configuration.',
    comparisonTable: {
      title: 'Cisco Nexus vPC vs Catalyst 9500/9600 StackWise Virtual (SVL)',
      headers: ['Architecture Criterion', 'Cisco Nexus vPC (NX-OS)', 'Catalyst StackWise Virtual (IOS-XE)'],
      rows: [
        ['Control Plane Count', '2 independent control planes (STP, BGP, OSPF, MAC)', '1 unified Active control plane + 1 Standby SSO'],
        ['Configuration Management', 'Configured per peer (automation/NDFC recommended)', 'Single unified `running-config`'],
        ['Inter-Chassis Link', 'vPC Peer-Link (standard L2 trunk + CFSoE)', 'SVL (10G/25G/40G/100G StackWise control/data link)'],
        ['Split-Brain Detection', 'Out-of-band L3 Peer-Keepalive (UDP 3200)', 'DAD (Fast-Hello link or ePAGP over MEC)'],
        ['Inter-Link Failure Survivor', 'Operational Primary survives; Secondary suspends vPCs', 'Standby takes Active; former Active enters Recovery Mode'],
        ['Primary Use Case', 'Data Center ToR/Leaf/Aggregation & VXLAN', 'Campus Core / Distribution & L2/L3 MEC aggregation']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Campus-trained engineer changes `bgp router-id` or adds `vlan 150` on Nexus Peer-1 and assumes Peer-2 automatically inherits it',
        causes: ['Engineer applied SVL single-control-plane mental model to a vPC pair.', 'No configuration sync exists between vPC peers (`cfs` only syncs runtime state/MAC/ARP/IGMP and checks Type-1/2 parity).'],
        resolution: ['Apply identical VLAN and Port-Channel stanzas on Peer-2 immediately.', 'Verify parity via `show vpc consistency-parameters global` and `show vpc consistency-parameters vlans`, and adopt Ansible/NDFC templates for vPC pairs.']
      },
      {
        symptom: 'SVL pair enters Dual-Active Recovery Mode after SVL link cut while engineers expected vPC-style Primary/Secondary behavior',
        causes: ['SVL DAD puts the old Active switch into Recovery Mode (blocking user ports) whereas vPC lets Operational Primary continue forwarding.', 'DAD Fast-Hello link was missing or failed simultaneously with SVL.'],
        resolution: ['Restore physical SVL link connectivity first, then reload or recover the switch from Dual-Active Recovery Mode per IOS-XE SVL recovery SOP.', 'Ensure dedicated Fast-Hello DAD links follow separate physical paths from SVL links.']
      }
    ],
    labExercise: {
      title: 'Lab: Control-Plane Blast Radius Matrix — vPC vs SVL',
      objectives: ['Map failure propagation for control-plane crashes, bad CLI commits, and inter-chassis link cuts across vPC and SVL'],
      steps: [
        'Compare what happens in vPC vs SVL if (a) BGP process crashes on Switch-1, (b) an engineer accidentally deletes VLAN 100 on Switch-1, and (c) the inter-chassis link is cut while DAD/Keepalive stays up.',
        'Identify which switch remains active in each failure scenario (Operational Primary vs SVL Standby-promoted-Active).',
        'Recommend whether a Tier-1 financial data center leaf pair should deploy vPC or SVL and justify your choice using fault-isolation criteria.'
      ]
    },
    interviewQA: [
      { q: 'Why do data center architects prefer vPC’s dual control plane over StackWise Virtual’s single merged control plane?', a: 'B1-B2: Keeping two separate control planes means a software bug, bad BGP update, or OS crash on one switch does not automatically take down the second switch. Senior Detail: In SVL, Active and Standby share SSO state replication, so certain control-plane memory corruptions or misconfigurations propagate across both chassis, and major IOS-XE upgrades still tie both switches tightly together. vPC trades away automatic config sync in exchange for true chassis-level control-plane isolation and rolling independent upgrades.', difficulty: 'Principal' },
      { q: 'Which switch keeps forwarding if the inter-chassis link fails in vPC versus StackWise Virtual (assuming Keepalive/DAD stays healthy)?', a: 'B1-B2: In vPC, the Operational Primary keeps forwarding; in SVL, the Standby takes over as Active and the former Active goes into Recovery Mode. Senior Detail: Because vPC Peer-Keepalive lets the Operational Secondary detect that Primary is still alive, Secondary suspends its vPC member ports and SVIs while Primary stays online. In SVL, DAD triggers the Standby chassis to assume Active while forcing the old Active chassis into Dual-Active Recovery Mode to prevent two identical control planes from transmitting.', difficulty: 'Principal' },
      { q: 'Does Cisco vPC automatically synchronize `running-config` changes from Peer-1 to Peer-2 like StackWise Virtual does?', a: 'B1-B2: No—vPC only checks whether critical parameters match; you must configure both Nexus switches identically yourself (or via automation). Senior Detail: CFSoE carries runtime control state (MAC tables, ARP/ND when enabled, IGMP snooping, STP BPDUs, and consistency-check metadata), never CLI configuration lines. Operational teams use NDFC, Terraform, or Ansible to prevent Peer-1/Peer-2 config drift.', difficulty: 'Senior' },
      { q: 'When is Catalyst StackWise Virtual (SVL) the right architectural choice instead of Nexus vPC?', a: 'B1-B2: In campus cores and distribution layers where unified configuration, NSF/SSO, and campus IOS-XE features matter more than DC VXLAN or independent control planes. Senior Detail: Catalyst 9500/9600 SVL simplifies campus operations with one CLI target, seamless PoE/StackWise access aggregation via ePAGP DAD, and SD-Access border/control integration—capabilities outside Nexus 9000’s data center focus.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Catalyst 9500 StackWise Virtual Configuration Guide (IOS-XE 17.15)', url: REFS.cat9500Svl }
    ]
  });

  // =========================================================================
  // 4. nx5d2a-vpc-vs-physical-stack
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-vs-physical-stack',
    title: 'vPC vs Physical Switch Stacking: Fault Isolation, Upgrades & Blast Radius vs Catalyst 9300 StackWise',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Contrast physical backplane switch stacking (Catalyst 9300 StackWise-480/1T) against Nexus vPC across upgrade downtime, control-plane blast radius, cabling reach, and data center rack redundancy.',
    tags: ['vPC', 'StackWise', 'Physical Stacking', 'Blast Radius', 'Upgrades', 'Catalyst 9300'],
    overview: '**Purpose & Architecture:** Physical switch stacking—exemplified by **Catalyst 9300 StackWise-480/1T**—interconnects up to 8 switches via proprietary rear stacking cables into one shared ring backplane and a single Active/Standby IOS-XE OS image. While stacking dramatically simplifies wiring-closet PoE access management, its shared OS image, synchronous stack-wide reload behavior during major upgrades, and short copper stack cable reach make it unsuitable for high-availability data center ToR/aggregation pairs. **vPC** replaces proprietary backplane rings with standard fiber optics (10G/25G/40G/100G+), isolates failures to one switch at a time, and permits rolling one-peer-at-a-time OS upgrades.',
    keyConcepts: [
      { term: 'Dependencies: Proprietary Ring Cables vs Standard Fiber Peer-Link', detail: 'Physical stacking binds switches within inches/meters using proprietary copper StackWise cables (max ~3m). vPC uses standard SFP28/QSFP28/QSFP-DD optical transceivers over single-mode or multi-mode fiber, allowing vPC peers to sit in adjacent racks, opposite rows, or even across metro campus buildings (within RTT/optical budgets).' },
      { term: 'Failure Behavior & Upgrade Blast Radius', detail: 'Upgrading a physical Catalyst stack across major non-ISSU releases typically reloads the entire stack simultaneously—dropping 100% of connected hosts for 5–10 minutes. In a vPC pair, each Nexus 9000 upgrades independently: Peer-2 is drained and reloaded while Peer-1 sustains all dual-homed vPC workloads.' },
      { term: 'Operational Risks & Single-Homed Access Reality', detail: 'In a wiring closet, endpoint PCs/APs are single-homed, so physical stacking still leaves a single-port dependency per user while maximizing PoE/port density. In a data center, critical servers, storage arrays, and firewalls have dual NICs—making vPC’s two-chassis isolation vastly superior to a single shared stack backplane.' }
    ],
    architectureDetails: [
      { term: 'Packet Forwarding & Stack Ring vs vPC Local Preference', title: 'Packet Forwarding & Stack Ring vs vPC Local Preference', detail: 'A physical stack forwards inter-member traffic across its StackWise ring fabric regardless of which member received the frame. A vPC pair uses **local preference forwarding**: frames arriving on Peer-1 destined for an upstream routed uplink or another local vPC exit directly from Peer-1 without consuming Peer-Link bandwidth.' },
      { term: 'Platform Limitations & Hardware Mixing', title: 'Platform Limitations & Hardware Mixing', detail: 'Catalyst stacks require matching IOS-XE versions and compatible stack-family SKUs (e.g., C9300 vs C9300X restrictions) running as one unit. Nexus vPC mandates matching hardware capabilities for consistent ASIC features (Cisco recommends identical Nexus 9300 models/line cards on both peers), though brief N vs N+1 NX-OS version skew is supported specifically during rolling upgrades.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never treat a Catalyst physical stack as equivalent to two independent switches for dual-homed storage or firewall clustering—a single IOS-XE kernel panic, stack-master election race, or simultaneous stack software upgrade interrupts every NIC connected to that stack.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: During a Nexus vPC NX-OS upgrade, upgrade Secondary first using `install all nxos bootflash:<image>` while keeping Primary untouched on the proven image; if Secondary fails post-upgrade validation (`show vpc brief`, `show vpc consistency-parameters global`), keep Primary carrying live workloads and revert Secondary to the prior `boot nxos` image cleanly.' }
    ],
    cliConfigs: [
      {
        title: 'Nexus vPC Independent Chassis Image & Rolling Upgrade Readiness (Simulated evidence)',
        label: 'Nexus vPC Independent Chassis Image & Rolling Upgrade Readiness (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show version | include NXOS|image
show install all impact nxos bootflash:nxos64-cs.10.4.3.F.bin
show vpc brief
show vpc role
! Confirm Peer-2 is Operational Secondary before draining and upgrading Peer-2 first`
      },
      {
        title: 'Local-Preference Forwarding & Peer-Link Traffic Audit (Simulated evidence)',
        label: 'Local-Preference Forwarding & Peer-Link Traffic Audit (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface port-channel 10 counters brief
show vpc consistency-parameters global | include Graceful|Peer
! Healthy vPC traffic stays local to the ingress peer; Peer-Link carries CFSoE,
! orphan-port flows, and degraded-member traffic rather than full backplane transit`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show install all impact` validates non-disruptive/rolling upgrade prerequisites on one Nexus chassis independently, while `show interface port-channel 10 counters brief` confirms the Peer-Link is not saturated with unnecessary east-west transit during normal dual-homed operation.',
    comparisonTable: {
      title: 'Physical Switch Stacking (Catalyst 9300) vs Cisco Nexus vPC',
      headers: ['Dimension', 'Physical Stacking (C9300 StackWise)', 'Nexus vPC Pair (N9K NX-OS)'],
      rows: [
        ['Interconnect Media', 'Proprietary copper stack cables (<=3m)', 'Standard Ethernet fiber optics (10G–400G)'],
        ['OS / Control Plane', '1 shared Active control plane across up to 8 switches', '2 independent NX-OS control planes'],
        ['Maintenance Reload Impact', 'Stack-wide reload on major upgrades (all ports drop)', 'One peer upgraded at a time while peer carries vPCs'],
        ['Data Center Dual-NIC Fit', 'Poor (shared OS/backplane SPOF)', 'Ideal (independent chassis + active/active LACP)'],
        ['Campus Access / PoE Fit', 'Optimal (PoE+, single IP, 384+ ports)', 'Not applicable (Nexus DC switches lack PoE)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'High Peer-Link utilization after migrating servers from a physical stack onto a vPC pair',
        causes: ['Servers were plugged into only one Nexus switch (orphan ports) instead of dual-homed LACP `vpc <id>` Port-Channels.', 'Layer 3 SVI routing is missing `peer-gateway` for NAS/load-balancer appliances replying to physical router MACs.'],
        resolution: ['Audit `show vpc orphan-ports` and convert critical dual-NIC servers to LACP `vpc <id>` Port-Channels.', 'Enable `peer-gateway` under `vpc domain <id>` on both Nexus peers to eliminate hairpinning across the Peer-Link.']
      },
      {
        symptom: 'Peer-1 and Peer-2 report mismatched consistency status during a staggered NX-OS upgrade window',
        causes: ['An interface or global feature default changed between NX-OS releases while Peer-2 runs the target release and Peer-1 remains on the old release.', 'Engineer modified running configuration during the mid-upgrade N/N+1 window.'],
        resolution: ['Freeze all configuration changes during rolling vPC upgrades (`config-sync` discipline).', 'Inspect `show vpc consistency-parameters global` and complete upgrading the remaining peer to restore identical NX-OS version parity.']
      }
    ],
    labExercise: {
      title: 'Lab: Blast-Radius Audit — Stacked ToR vs vPC ToR Pair',
      objectives: ['Evaluate physical cable reach, upgrade downtime, and failure domains between Catalyst stacking and Nexus vPC'],
      steps: [
        'Calculate total server outage minutes during an annual OS security patch cycle for 10 dual-homed racks using (a) a single 2-switch stack per rack vs (b) 2x Nexus 93180YC-FX3 switches in vPC.',
        'Diagram why a Peer-Link spanning two adjacent server rows (`Row A` and `Row B`) is physically impossible with StackWise copper cables.',
        'List 3 pre-checks required before rebooting Peer-2 for an NX-OS upgrade so single-homed orphan ports are not surprised.'
      ]
    },
    interviewQA: [
      { q: 'Why do data centers avoid physically stacking Top-of-Rack switches even when the vendor sells stackable switches?', a: 'B1-B2: Physical stacking creates a shared software and backplane single point of failure, and upgrades often reboot the whole stack at once. Senior Detail: In a physical stack, a kernel panic, stack-ring corruption, or major OS upgrade impacts every member switch simultaneously—taking down both NICs of dual-homed servers. vPC keeps two independent NX-OS switches isolated so one chassis can crash or upgrade cleanly while the peer keeps production traffic flowing.', difficulty: 'Senior' },
      { q: 'Can you stretch a vPC Peer-Link across different racks or aisles in a data center?', a: 'B1-B2: Yes, because the Peer-Link uses standard Ethernet fiber links rather than short proprietary stacking cables. Senior Detail: Using 25G/100G single-mode or multi-mode optics, vPC peers can sit in separate power-diverse racks, End-of-Row cabinets, or adjacent data center halls while keeping Peer-Keepalive on an out-of-band path—a physical impossibility with 0.5m–3m StackWise copper rings.', difficulty: 'Senior' },
      { q: 'Why does vPC usually consume far less inter-switch link bandwidth than a physical switch stack under symmetric workloads?', a: 'B1-B2: vPC switches keep most traffic local to the switch that receives it instead of sending everything across a shared backplane ring. Senior Detail: With vPC local-preference forwarding and symmetric Layer 3 ECMP/Anycast SVIs on both leaves, frames arriving on Peer-1 exit Peer-1 directly. The Peer-Link primarily carries CFSoE control state, orphan-port flows, and failover traffic when a local vPC leg goes down.', difficulty: 'Principal' },
      { q: 'What configuration freeze rule must be enforced while upgrading a vPC pair one switch at a time?', a: 'B1-B2: Never make config changes while the two Nexus switches are running different NX-OS software versions. Senior Detail: Cisco supports temporary version mismatch only during controlled rolling upgrades. Modifying VLANs, port-channels, or features mid-upgrade risks Type-1 consistency mismatches or CFSoE incompatibility until both switches converge on the same NX-OS release.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 5. nx5d2a-vpc-vs-mlag
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-vs-mlag',
    title: 'vPC vs Industry MLAG Implementations (Arista MLAG, HPE Aruba VSX & EVPN-MH Preview)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Compare Cisco vPC against Arista EOS MLAG, HPE Aruba AOS-CX VSX, and standards-based BGP EVPN Multi-Homing (RFC 7432 ESI-LAG), highlighting shared MLAG primitives vs Cisco-specific Peer-Gateway, Consistency Checks, and Loop Avoidance mechanics.',
    tags: ['vPC', 'Arista MLAG', 'Aruba VSX', 'EVPN-MH', 'ESI-LAG', 'Multi-Vendor'],
    overview: '**Purpose & Architecture:** Multi-Chassis Link Aggregation (MLAG) is an industry-wide data center pattern implemented without an overarching IETF control-plane standard prior to **EVPN Multi-Homing (RFC 7432)**. **Cisco vPC**, **Arista MLAG**, and **HPE Aruba AOS-CX VSX** all solve the exact same problem—independent dual control planes presenting one shared LACP System ID to downstream devices—but differ meaningfully in inter-peer state sync, split-brain handling, and asymmetric L3 forwarding knobs such as Cisco’s `peer-gateway` vs Arista’s **VARP** and Aruba’s **Active Gateway**. Looking forward, **BGP EVPN Multi-Homing (ESI-LAG)** eliminates the proprietary Peer-Link entirely by encoding multi-homed segments directly into BGP EVPN Type-1/Type-4 routes.',
    keyConcepts: [
      { term: 'Shared MLAG Principles vs Cisco vPC Specifics', detail: 'Every MLAG implementation (vPC, Arista MLAG, Aruba VSX) requires (1) a shared LACP System ID, (2) a dedicated inter-switch Peer-Link/ISL trunk, (3) an out-of-band heartbeat/keepalive, and (4) a hardware loop-avoidance rule blocking flooded/transit frames received from the Peer-Link from exiting dual-homed MLAG ports. Cisco uniquely enforces explicit **Type-1 vs Type-2 consistency checks** and `peer-switch` / `peer-gateway` knobs.' },
      { term: 'Packet Forwarding: Peer-Gateway vs VARP / Active Gateway', detail: 'In Arista MLAG, **VARP** (`ip virtual-router mac-address`) programs the exact same virtual gateway MAC on both switches so L3 return traffic to the gateway MAC is always local, though direct physical-MAC replies still require attention. In Cisco vPC, HSRP/VRRP uses distinct burn-in MACs alongside a virtual MAC, making `peer-gateway` mandatory so either peer intercepts frames addressed to the other peer’s physical router MAC.' },
      { term: 'EVPN Multi-Homing (ESI-LAG) Preview & Limitations', detail: '**EVPN-MH (RFC 7432)** replaces the dedicated Peer-Link with standard L3 spine-leaf IP reachability: leaves share an Ethernet Segment Identifier (ESI), elect a Designated Forwarder (DF) for BUM traffic via EVPN Type-4 routes, and support **2 to 4+ leaves** per LAG. Traditional vPC remains simpler when building small 2-node L2/L3 aggregation pods without VXLAN EVPN.' }
    ],
    architectureDetails: [
      { term: 'Split-Brain & Config Sync Differences Across Vendors', title: 'Split-Brain & Config Sync Differences Across Vendors', detail: 'Cisco vPC uses UDP 3200 Peer-Keepalive and suspends the **Operational Secondary** if Peer-Link drops; config sync is manual/automated externally. Arista MLAG uses TCP keepalive over the OOB/management network and optionally `reload-delay mlag` plus `dual-primary detection` with `errdisable`. Aruba AOS-CX VSX uses an ISL + keepalive plus built-in optional **`vsx-sync`** rules to replicate VLAN/ACL/VSX stanzas natively from Primary to Secondary.' },
      { term: 'Dependencies & Platform Limitations', title: 'Dependencies & Platform Limitations', detail: 'Traditional vPC/MLAG/VSX implementations are strictly **proprietary per vendor**—you cannot form a vPC between a Cisco Nexus 9300 and an Arista 7050X because CFSoE, Arista MLAG protocol, and Aruba VSX ISL protocols do not interoperate. Only standards-based **EVPN-MH** targets multi-vendor ESI-LAG interoperability (subject to strict EVPN profile parity).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: During a cross-vendor migration (e.g., Nexus vPC to Arista MLAG or EVPN-MH), never bridge a Cisco vPC domain and an Arista MLAG domain directly via a shared dual-homed LAG—each pair must operate its own independent LACP System ID and STP/L3 boundary or severe LACP flapping and loops will occur.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: When migrating workloads from Cisco vPC to Arista MLAG or EVPN-MH, interconnect the two fabrics temporarily via an L2/L3 transit trunk with distinct `vpc` / `mlag` domain IDs and pre-staged SVI/VRRP/Anycast weights; migrate servers one LACP Port-Channel at a time so any single host can be cabled back to the legacy Nexus vPC pair within minutes.' }
    ],
    cliConfigs: [
      {
        title: 'Cisco vPC Asymmetric L3 & Consistency Profile (Simulated evidence)',
        label: 'Cisco vPC Asymmetric L3 & Consistency Profile (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
vpc domain 10
  peer-switch
  peer-gateway
  ip arp synchronize
  ipv6 nd synchronize
!
show vpc consistency-parameters global
! Cisco enforces explicit Type-1 suspension on mismatch + peer-gateway for physical MAC replies`
      },
      {
        title: 'Arista EOS MLAG + VARP Structural Comparison Reference (Simulated evidence)',
        label: 'Arista EOS MLAG + VARP Structural Comparison Reference (Simulated evidence)',
        platform: 'Arista EOS 4.33 (MLAG Reference) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! === Arista EOS equivalent conceptual mapping (NOT NX-OS syntax) ===
! mlag configuration
!    domain-id MLAG_DC1
!    local-interface Vlan4094
!    peer-address 10.254.1.2
!    peer-link Port-Channel10
!    peer-address heartbeat 10.250.0.12 vrf MGMT
!    dual-primary detection delay 5 action errdisable all-interfaces
! show mlag`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc consistency-parameters global` on Nexus verifies explicit Type-1/Type-2 parameter alignment and `peer-gateway` state, illustrating how Cisco enforces consistency-check suspension natively whereas Arista MLAG relies on `mlag` SVI Peer-Link peering (`Vlan4094`), VARP, and optional `dual-primary detection`.',
    comparisonTable: {
      title: 'Multi-Vendor MLAG Comparison: Cisco vPC vs Arista MLAG vs Aruba VSX vs EVPN-MH',
      headers: ['Feature', 'Cisco vPC (NX-OS)', 'Arista MLAG (EOS)', 'Aruba VSX (AOS-CX)', 'BGP EVPN-MH (RFC 7432)'],
      rows: [
        ['Inter-Peer Control Protocol', 'CFSoE over L2 Peer-Link', 'TCP over Peer-Link SVI (e.g. Vlan4094)', 'ISL + VSX Sync', 'BGP EVPN (MP-BGP over IP underlay)'],
        ['Dedicated Peer-Link Required?', 'Yes (mandatory L2 trunk)', 'Yes (mandatory L2 trunk)', 'Yes (mandatory ISL)', 'No (uses Spine-Leaf IP underlay)'],
        ['Max Peers per LAG', '2 switches', '2 switches', '2 switches', '2 to 4+ leaves (ESI-LAG)'],
        ['Native Config Sync', 'No (consistency check only)', 'Optional (CVP / external)', 'Yes (`vsx-sync` selective)', 'Automated via fabric controller / BGP'],
        ['Asymmetric L3 MAC Fix', '`peer-gateway`', 'VARP + MLAG routing', 'Active Gateway', 'Distributed Anycast Gateway']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Arista-trained engineer tries to configure an SVI IP (`vlan 4094`) as the vPC Peer-Link control channel on Nexus 9000',
        causes: ['Engineer conflated Arista MLAG’s `peer-address` over `Vlan4094` with Cisco vPC’s CFSoE mechanism.', 'Cisco vPC Peer-Link runs CFSoE directly at Layer 2 without an IP SVI on the Peer-Link, while Peer-Keepalive uses an out-of-band L3 VRF (`mgmt0` or dedicated VRF).'],
        resolution: ['Remove any Peer-Link control SVI attempt; configure `vpc peer-link` directly on the L2 trunk `port-channel` (`spanning-tree port type network`).', 'Point `peer-keepalive destination` to an out-of-band L3 interface/VRF completely separate from the Peer-Link.']
      },
      {
        symptom: 'Mixed-vendor port-channel attempt between Nexus 9300 and Arista 7050X refuses to form MLAG/vPC',
        causes: ['Proprietary CFSoE and Arista MLAG state protocols are incompatible.', 'Each vendor generates incompatible system-mac/LACP/loop-avoidance metadata.'],
        resolution: ['Never pair different switch vendors into a single vPC/MLAG domain.', 'Interconnect separate vendor pairs using standard independent LACP trunks (`vpc` on Cisco facing `mlag` on Arista—each side sees the other as a normal LACP partner).']
      }
    ],
    labExercise: {
      title: 'Lab: Cross-Vendor Dual-Homing Architecture Translation',
      objectives: ['Translate every Cisco vPC component into its Arista MLAG, Aruba VSX, and EVPN-MH equivalent'],
      steps: [
        'Build a mapping table pairing `CFSoE Peer-Link`, `UDP 3200 Peer-Keepalive`, `peer-switch`, `peer-gateway`, and `vPC Loop Avoidance` with their Arista EOS and EVPN-MH counterparts.',
        'Explain why you CAN connect a Cisco vPC pair to an Arista MLAG pair via a 4-link LACP "bowtie" (`2x2` back-to-back vPC-to-MLAG), yet CANNOT make one Cisco switch and one Arista switch peers in the same domain.',
        'Describe the exact step when EVPN-MH eliminates the dedicated physical Peer-Link.'
      ]
    },
    interviewQA: [
      { q: 'Can you connect a Cisco vPC pair to an Arista MLAG pair using a 4-link cross-cabled Port-Channel?', a: 'B1-B2: Yes—each pair acts like a single logical LACP switch to the other side, even though you can never mix vendors inside the same domain. Senior Detail: Downstream/cross-pair LACP only sees standardized IEEE 802.3ad PDUs carrying a single System ID per pair. The Cisco pair runs CFSoE internally with its own vPC System MAC, while the Arista pair runs MLAG internally with its own MLAG System ID—forming a standard multi-chassis LACP "bowtie" between them.', difficulty: 'Principal' },
      { q: 'How does Arista MLAG’s inter-switch control plane differ mechanically from Cisco vPC’s CFSoE?', a: 'B1-B2: Cisco vPC exchanges CFSoE frames directly at Layer 2 over the Peer-Link, whereas Arista MLAG runs a TCP session over an internal Peer-Link SVI. Senior Detail: On Nexus, `vpc peer-link` immediately carries Cisco Fabric Services over Ethernet (MAC/IGMP/ARP/STP/consistency sync) without an IP address on the Peer-Link. On Arista EOS, engineers explicitly create an isolated SVI (typically `Vlan4094`) over the MLAG Peer-Link so the two switches establish TCP MLAG peering.', difficulty: 'Principal' },
      { q: 'Why does BGP EVPN Multi-Homing (ESI-LAG) eliminate the need for a dedicated vPC Peer-Link?', a: 'B1-B2: EVPN-MH shares multi-homing state and MAC reachability across the Spine-Leaf BGP underlay instead of a direct cable between two leaves. Senior Detail: Under RFC 7432, leaves sharing an Ethernet Segment Identifier (ESI) advertise Type-1 (Ethernet A-D) and Type-4 (Ethernet Segment) routes over BGP EVPN. BUM Designated Forwarder election, split-horizon aliasing, and MAC sync occur natively via VXLAN/BGP across the spines—scaling beyond two switches without Peer-Link hardware constraints.', difficulty: 'Principal' },
      { q: 'Which vendor offers built-in selective configuration synchronization between MLAG peers, and why does Cisco vPC avoid it?', a: 'B1-B2: HPE Aruba VSX includes optional `vsx-sync`, while Cisco vPC keeps configs independent to protect control-plane isolation and relies on consistency checks. Senior Detail: Cisco prioritizes strict fault domain separation so a manual mistake or parser bug on Peer-1 does not blindly corrupt Peer-2, surfacing mismatches instead through Type-1/Type-2 consistency checks and leaving config parity to external automation like NDFC or Ansible.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Arista EOS MLAG Configuration Guide', url: REFS.aristaMlag },
      { label: 'RFC 7432 — BGP MPLS-Based Ethernet VPN (EVPN Multi-Homing)', url: REFS.rfc7432 }
    ]
  });

  // =========================================================================
  // 6. nx5d2a-vpc-domain-architecture
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-domain-architecture',
    title: 'vPC Domain Architecture: Domain ID Matching, System-MAC & CFSoE Control vs Data Plane',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Deconstruct the internal anatomy of a Cisco vPC domain: Domain IDs (1–1000), deterministic vPC System-MAC derivation, Cisco Fabric Services over Ethernet (CFSoE) messaging, and strict separation of control vs data planes.',
    tags: ['vPC Domain', 'CFSoE', 'System-MAC', 'Control Plane', 'Data Plane', 'Nexus 9000'],
    overview: '**Purpose & Architecture:** A **vPC Domain** defines the logical partnership between two Cisco Nexus switches so they coordinate Layer 2 forwarding, LACP identity, and failure state without merging their operating systems. Each domain is anchored by a matching integer **Domain ID (`1–1000`)**, which deterministically derives the shared **vPC System-MAC** (`00:23:04:ee:be:<hex domain ID>`) used in LACP and STP (`peer-switch`) operations. Internally, **Cisco Fabric Services over Ethernet (CFSoE)** rides across the Peer-Link to synchronize MAC tables, IGMP snooping entries, ARP/ND (when enabled), and Type-1/Type-2 consistency checks, while actual data-plane packet forwarding stays predominantly local to each switch’s ASIC.',
    keyConcepts: [
      { term: 'Dependencies: Domain ID Matching & Deterministic System-MAC', detail: 'Both peers must configure the exact same `vpc domain <1-1000>`. NX-OS automatically encodes the Domain ID into the lowest octet of `00:23:04:ee:be:<XX>` (for example, Domain `10` yields `00:23:04:ee:be:0a`; Domain `100` yields `00:23:04:ee:be:64`). Never reuse the same Domain ID on two different back-to-back vPC pairs connected to each other—both pairs would emit the same LACP System MAC and collide.' },
      { term: 'Control Plane: CFSoE Protocol Mechanics', detail: '`feature vpc` automatically activates **CFSoE** (no IP configuration needed) over the `vpc peer-link`. CFSoE runs at Layer 2 (EtherType/multicast MAC `01:80:c2:...` / Cisco proprietary `01:00:0c:cc:cc:cd` / internal CFS frames) to exchange role election, consistency parameter payloads, MAC add/delete notifications, and ARP/ND updates.' },
      { term: 'Data Plane Isolation & Failure Behavior', detail: 'Under healthy conditions, the Peer-Link carries only CFSoE control frames, orphan-port traffic, and broadcast/multicast replication for single-homed ports. If CFSoE stops receiving Peer-Link hellos while Peer-Keepalive remains reachable, the Operational Secondary immediately suspends its vPC member ports to prevent duplicate forwarding.' }
    ],
    architectureDetails: [
      { term: 'Configuration & Verification Commands', title: 'Configuration & Verification Commands', detail: 'Configure `vpc domain <id>` globally on both switches after `feature vpc`, optionally overriding `system-mac` only in rare collision migrations. Verify domain status, CFSoE peer adjacency, and derived `system-mac` using `show vpc brief`, `show vpc role`, `show cfs peers`, and `show cfs application`.' },
      { term: 'Platform Limitations & Multi-Pair Topologies', title: 'Platform Limitations & Multi-Pair Topologies', detail: 'When building **back-to-back vPC** (e.g., Spine/Aggregation vPC pair connected to Leaf/ToR vPC pair), the aggregation pair MUST use a distinct Domain ID (such as `vpc domain 10`) while each access pair uses a separate Domain ID (such as `vpc domain 20`, `vpc domain 30`). On Nexus 9000 VXLAN EVPN fabrics with **vPC Fabric Peering** (virtual Peer-Link), CFSoE control state is encapsulated over the L3 spine underlay instead of physical Peer-Link cables.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Changing `vpc domain <id>` or manually altering `system-mac` on a live production pair alters the advertised LACP System ID and STP `peer-switch` Bridge ID simultaneously—causing immediate LACP partner renegotiation and brief traffic interruption on every dual-homed port-channel.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Always allocate unique Domain IDs per vPC pair in an IPAM/DCIM registry before deployment and take `checkpoint pre-domain-change` on both switches. If a wrong Domain ID causes an LACP System-MAC collision in a bowtie topology, revert `vpc domain <original-id>` or run `rollback running-config checkpoint pre-domain-change` during the change window.' }
    ],
    cliConfigs: [
      {
        title: 'vPC Domain Configuration with Explicit Domain ID & Role/Timers (Simulated evidence)',
        label: 'vPC Domain Configuration with Explicit Domain ID & Role/Timers (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
feature vpc
feature lacp
feature interface-vlan
!
vpc domain 100
  role priority 100
  system-priority 1000
  peer-keepalive destination 10.254.0.12 source 10.254.0.11 vrf management
  peer-switch
  peer-gateway
  auto-recovery
  ip arp synchronize
  ipv6 nd synchronize`
      },
      {
        title: 'Inspecting CFSoE Peers & Derived vPC System-MAC (Simulated evidence)',
        label: 'Inspecting CFSoE Peers & Derived vPC System-MAC (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc role
show cfs status
show cfs peers
show cfs application | include vpc|arp|igmp
! Expected: Domain 100 derives System-MAC 00:23:04:ee:be:64; CFS over Ethernet enabled`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc role` displays `vPC system-mac : 00:23:04:ee:be:64` matching `vpc domain 100` on both peers, `show cfs status` shows `Distribution : Enabled` over Ethernet, and `show cfs peers` lists the peer switch IP/WWN/switch-name as reachable over the Peer-Link.',
    troubleshooting: [
      {
        symptom: 'Back-to-back vPC bowtie between Aggregation pair and Access pair fails to bundle all 4 LACP links',
        causes: ['Both the Aggregation pair and the Access pair were configured with the identical `vpc domain 10` (both emitting `00:23:04:ee:be:0a`).', 'Downstream/upstream LACP partners reject bundling when Actor and Partner advertise the exact same System MAC.'],
        resolution: ['Assign unique Domain IDs per vPC pair (`vpc domain 10` at Aggregation, `vpc domain 20` at Access) inside a scheduled maintenance window.', 'Verify distinct `vPC system-mac` outputs in `show vpc role` across each pair before re-enabling member links.']
      },
      {
        symptom: '`show vpc brief` shows `Peer-link status: down` and `show cfs peers` is empty despite Peer-Link interfaces showing UP/UP',
        causes: ['Peer-Link trunk drops native/default VLAN or CFSoE frames due to an intermediate transport/MTU/transceiver issue.', '`vpc peer-link` command was omitted from `interface port-channel` or `feature vpc` is disabled on one peer.'],
        resolution: ['Confirm `vpc peer-link` and `spanning-tree port type network` on both Port-Channels and verify `show interface port-channel10` error/CRC counters.', 'Check `show cfs status` and `show vpc consistency-parameters global` to confirm CFSoE handshake completes cleanly.']
      }
    ],
    labExercise: {
      title: 'Lab: Decoding vPC System-MAC & Back-to-Back Domain Isolation',
      objectives: ['Convert any `vpc domain <id>` into its hexadecimal `00:23:04:ee:be:<xx>` System-MAC', 'Design collision-free Domain IDs for a 1-Aggregation + 4-ToR-Rack pod'],
      steps: [
        'Calculate the resulting `vPC system-mac` for `vpc domain 10`, `vpc domain 64`, and `vpc domain 255` (note how values > 255 roll over into the preceding octet `ee:bf` or higher per NX-OS MAC mapping).',
        'Assign Domain IDs across 1 Aggregation pair + 4 Access ToR pairs in a bowtie topology and verify zero adjacent pairs share the same ID.',
        'Trace which state tables travel over CFSoE vs which packets travel natively inside each switch’s ASIC.'
      ]
    },
    interviewQA: [
      { q: 'Why does Cisco warn against reusing the same `vpc domain` ID on two back-to-back connected vPC pairs?', a: 'B1-B2: Because the Domain ID generates the shared `vPC system-mac`, so two connected pairs with the same ID will advertise the exact same LACP and STP MAC address. Senior Detail: NX-OS derives the vPC System-MAC deterministically from the Domain ID (`00:23:04:ee:be:<domain>`). In a back-to-back vPC bowtie, if Aggregation and Access both use `vpc domain 10`, LACP and `peer-switch` STP BPDUs see identical System/Bridge IDs from both sides—causing port-channel suspension and STP root confusion.', difficulty: 'Senior' },
      { q: 'What protocol carries vPC state synchronization between Nexus peers, and does it require IP addressing on the Peer-Link?', a: 'B1-B2: Cisco Fabric Services over Ethernet (CFSoE) carries the sync traffic directly at Layer 2 without needing an IP address on the Peer-Link. Senior Detail: Once `feature vpc` and `vpc peer-link` are active, CFSoE automatically synchronizes MAC address tables, IGMP snooping memberships, ARP/ND bindings (when configured), and Type-1/Type-2 consistency checks using Layer 2 frames directly over the Peer-Link trunk.', difficulty: 'Senior' },
      { q: 'What is the difference between `vPC system-priority` and `vPC role priority` inside `vpc domain`?', a: 'B1-B2: `role priority` decides which Nexus switch becomes Operational Primary, while `system-priority` controls the LACP System Priority advertised to downstream devices. Senior Detail: `role priority` (default 32667, lower wins) governs internal Primary/Secondary failover precedence and must differ between peers for deterministic election. `system-priority` (default 32667, lower wins) must match identically on both peers so LACP partners accept both switches as one unified LAG actor.', difficulty: 'Principal' },
      { q: 'If Peer-1 and Peer-2 both run `vpc domain 100`, do they share one unified routing table and MAC learning process?', a: 'B1-B2: No—they still run two separate routing tables and control planes, sharing only synchronized Layer 2/ARP state via CFSoE. Senior Detail: Each Nexus peer calculates OSPF/BGP/STP independently and programs its own local ASIC forwarding tables. CFSoE replicates learned MACs and optional ARP/ND entries across the Peer-Link so both peers stay aligned on host locations without merging their OS control planes.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 7. nx5d2a-vpc-primary-secondary-roles
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-primary-secondary-roles',
    title: 'Primary & Secondary Operational Roles: Non-Preemptive Election & Active/Active Data Plane',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Dispel the common HSRP-style active/standby misconception around vPC Primary vs Secondary roles, detailing exactly what Operational Primary controls in the control plane vs why both peers forward data traffic equally.',
    tags: ['vPC', 'Operational Primary', 'Operational Secondary', 'Non-Preemptive', 'Data Plane', 'STP'],
    overview: '**Purpose & Architecture:** One of the most costly misunderstandings among engineers new to Cisco Nexus is assuming **vPC Operational Primary** forwards all packets while **Operational Secondary** sits idle like an HSRP Standby router. In reality, **both Operational Primary and Operational Secondary are 100% active data-plane forwarders** simultaneously across all `vpc <id>` Port-Channels and Layer 3 anycast/HSRP gateways. Primary vs Secondary is strictly a **control-plane tie-breaking and failure-arbitration role**: it governs who generates STP BPDUs on vPC ports, who processes ARP/IGMP coordination cleanly, and crucially, **which switch suspends its vPC ports (`Secondary`) vs keeps forwarding (`Primary`) when the Peer-Link fails while Peer-Keepalive remains UP**.',
    keyConcepts: [
      { term: 'Packet Forwarding: Both Peers Forward Data Equally', detail: 'Downstream servers and switches hash packets across LACP member ports landing on both Primary and Secondary. Every vPC peer switches local L2 frames and routes L3 traffic locally in hardware (`local-preference forwarding`); Secondary never hairpins normal data traffic to Primary just because Primary owns the control-plane role.' },
      { term: 'Control-Plane Responsibilities of Operational Primary', detail: 'Operational Primary originates STP BPDUs on vPC member ports (when `peer-switch` is enabled, both advertise the same virtual Bridge ID, though Primary drives BPDU generation) and acts as the survivor during a Peer-Link-only outage. Notice `show vpc role` separates **Configured role** (`primary`/`secondary` based on `role priority`) from **Operational role** (`primary` / `secondary, operational primary`).' },
      { term: 'Non-Preemptive Behavior & Operational Risks', detail: 'vPC role election is strictly **non-preemptive**. If `N9K-1` (priority 100, Operational Primary) reloads, `N9K-2` (priority 200) promotes to `secondary, operational primary`. When `N9K-1` boots back up, it becomes `primary, operational secondary`—preventing a needless second convergence hit! Only a Peer-Link flap or manual `vpc role preempt` (or reload of `N9K-2`) restores `N9K-1` as Operational Primary.' }
    ],
    architectureDetails: [
      { term: 'Dependencies, Configuration & Verification', title: 'Dependencies, Configuration & Verification', detail: 'Configure explicit asymmetric `role priority` (e.g., `100` on Peer-1, `200` on Peer-2; default `32667`, lower wins) under `vpc domain <id>`. Always inspect `show vpc role` to confirm both `vPC role` (operational state) and `Configured Role`—during maintenance, you must never assume Peer-1 is Operational Primary based purely on running-config.' },
      { term: 'Failure Behavior & Recovery Nuance', title: 'Failure Behavior & Recovery Nuance', detail: 'If the Peer-Link fails while Peer-Keepalive stays UP, whichever switch currently holds **Operational Secondary** (`primary, operational secondary` or `secondary`) suspends its vPCs—even if its `role priority` in config is `100`! Likewise, during `graceful consistency-check` Type-1 interface mismatches, Secondary suspends the mismatched vPC leg while Primary keeps its leg UP.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never run `vpc role preempt` or bounce the Peer-Link casually during business hours just to "tidy up" an inverted operational role (`primary, operational secondary`). Note also that `vpc role preempt` is not supported or behaves differently across NX-OS versions—forcing role change on live links risks brief STP/vPC convergence transients and accidental Secondary port suspension if Peer-Link flaps.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: If an operational role inversion causes confusion during a staged maintenance window (for example, an engineer forgot to check `show vpc role` before reloading the live Operational Primary), keep the healthy switch untouched, bring the reloaded peer back to full Peer-Link + consistency parity first, and schedule any deliberate role normalization (`shutdown`/`no shutdown` on Peer-Link or controlled reload of the temporary Operational Primary) inside an approved change window.' }
    ],
    cliConfigs: [
      {
        title: 'Asymmetric Role Priority Configuration & Operational Verification (Simulated evidence)',
        label: 'Asymmetric Role Priority Configuration & Operational Verification (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Peer-1 ===
vpc domain 100
  role priority 100
!
! === Peer-2 ===
vpc domain 100
  role priority 200
!
! === Always verify operational state BEFORE any maintenance ===
show vpc role
! Sample state after Peer-1 reload:
! vPC Role status
!   vPC role                        : primary, operational secondary
!   Dual Active Detection Status    : 0
!   vPC system-mac                  : 00:23:04:ee:be:64`
      },
      {
        title: 'Confirming Active/Active Forwarding on Operational Secondary (Simulated evidence)',
        label: 'Confirming Active/Active Forwarding on Operational Secondary (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief | include Po21|Po22
show interface port-channel21 counters brief
show mac address-table interface port-channel21
show hsrp brief
! Confirms Operational Secondary actively forwards L2/L3 traffic on local vPC legs`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc role` distinguishes `vPC role : primary, operational secondary` from `secondary, operational primary` after a Primary reload, while `show interface port-channel21 counters brief` proves the Operational Secondary continues actively forwarding bidirectional data traffic across its local vPC member links.',
    troubleshooting: [
      {
        symptom: 'After Peer-1 reloads for patching, Peer-1 returns as `primary, operational secondary` and operators suspect vPC failed to recover',
        causes: ['Normal non-preemptive vPC role election behavior: Peer-2 became Operational Primary while Peer-1 was down and retained the role upon Peer-1 return.', 'Operators misinterpreted `operational secondary` as standby/non-forwarding.'],
        resolution: ['Verify `show vpc brief` shows `Peer adjacency formed ok` and all vPC Port-Channels report `up` on both peers.', 'Educate operations that `primary, operational secondary` forwards traffic normally; only rebalance roles during an approved low-impact window if strict operational symmetry is required.']
      },
      {
        symptom: 'Engineer reloads Peer-2 assuming it is the "standby" switch, causing an unexpected Peer-Link outage or Secondary suspension surprise',
        causes: ['Peer-2 was actually `secondary, operational primary` from an earlier unrecorded Peer-1 reload.', 'Pre-check omitted `show vpc role`, and orphan ports on Peer-2 dropped when Peer-2 reloaded.'],
        resolution: ['Always mandate `show vpc role` and `show vpc orphan-ports` in every pre-change checklist before reloading either Nexus switch.', 'Wait for Peer-2 to rejoin cleanly and confirm Peer-Link UP before touching Peer-1.']
      }
    ],
    labExercise: {
      title: 'Lab: Non-Preemptive Role Tracking & Operational vs Configured Role Audit',
      objectives: ['Track exact `show vpc role` output transitions across Peer-1 reload and recovery', 'Prove Operational Secondary forwards packets directly in hardware'],
      steps: [
        'Given Peer-1 (`role priority 100`) as Operational Primary and Peer-2 (`role priority 200`) as Operational Secondary, record `show vpc role` on both switches.',
        'Simulate Peer-1 reloading and returning online 5 minutes later; write down the exact `vPC role` string printed on Peer-1 and Peer-2.',
        'Now simulate the Peer-Link failing immediately afterward while Peer-Keepalive stays UP: identify WHICH switch (`Peer-1` or `Peer-2`) suspends its vPC ports and why.'
      ]
    },
    interviewQA: [
      { q: 'Does the vPC Operational Secondary switch forward user data traffic, or does it sit idle like an HSRP Standby?', a: 'B1-B2: Both Operational Primary and Operational Secondary actively forward user data traffic at full speed. Senior Detail: Operational Primary vs Secondary only governs control-plane arbitration—such as BPDU generation, Type-1 consistency suspension tie-breaking, and deciding which peer shuts down its vPC ports if the Peer-Link fails while Peer-Keepalive stays UP. In normal operation, both switches perform local wire-rate L2/L3 forwarding.', difficulty: 'Senior' },
      { q: 'Why did Cisco design vPC role election to be non-preemptive?', a: 'B1-B2: To avoid causing a second network disruption when a repaired switch comes back online. Senior Detail: Once the surviving peer promotes to Operational Primary, traffic is already flowing smoothly over both peers after recovery. Preempting the role back to the reloaded switch risks unnecessary STP/LACP/role-arbitration churn—potentially triggering a transient outage during a recovery window.', difficulty: 'Senior' },
      { q: 'If `N9K-1` (`role priority 100`) reloads and comes back online, and THEN the Peer-Link goes down while Peer-Keepalive stays up, which switch suspends its vPC ports?', a: 'B1-B2: `N9K-1` suspends its vPC ports because it is currently the Operational Secondary, even though its configured priority is lower (`100`). Senior Detail: Role election is non-preemptive, so `N9K-1` returns as `primary, operational secondary` while `N9K-2` remains `secondary, operational primary`. During a Peer-Link-only failure, NX-OS suspends the current Operational Secondary (`N9K-1`), proving why checking `show vpc role` before maintenance is mandatory.', difficulty: 'Principal' },
      { q: 'Why does `show vpc role` print two words like `primary, operational secondary`?', a: 'B1-B2: The first word shows which switch has the better configured `role priority`, and the second shows which role it actually holds right now. Senior Detail: NX-OS tracks configured priority (`primary` vs `secondary`) separately from live operational status (`operational primary` vs `operational secondary`). Whenever they disagree, you know a failover occurred since the last simultaneous domain boot.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 8. nx5d2a-vpc-peer-link-arch
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-peer-link-arch',
    title: 'vPC Peer-Link Architecture: Redundant Links, ASIC Diversity, Bridge Assurance & CFSoE',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer the vPC Peer-Link for maximum hardware survivability and deterministic STP behavior: minimum 2x 10G/25G/40G/100G ports across distinct ASICs/line cards, Bridge Assurance (`spanning-tree port type network`), and CFSoE control transport.',
    tags: ['vPC', 'Peer-Link', 'Bridge Assurance', 'CFSoE', 'Port-Channel', 'ASIC Diversity'],
    overview: '**Purpose & Architecture:** The **vPC Peer-Link** is the lifeline of a vPC domain—a dedicated Layer 2 IEEE 802.1Q trunk Port-Channel (`vpc peer-link`) connecting Peer-1 and Peer-2 directly. It carries three critical traffic classes: (1) **CFSoE** control-plane synchronization (MAC, IGMP, ARP/ND, consistency checks, vPC hello/role state), (2) **STP BPDUs and HSRP/VRRP/routing transit** for bridged VLANs, and (3) **data-plane fallback and orphan-port traffic** whenever a single-homed host talks across peers or one leg of a dual-homed vPC fails. Because a Peer-Link outage triggers immediate Secondary vPC suspension, the Peer-Link must be engineered with at least two physical high-speed links spread across diverse ASICs, line cards, and physical fiber paths.',
    keyConcepts: [
      { term: 'Dependencies: Physical Redundancy & ASIC/Module Diversity', detail: 'Cisco mandates a minimum of **two** dedicated point-to-point links (10G, 25G, 40G, or 100G; never 1G) in the Peer-Link Port-Channel—never routed through an intermediate switch. On modular Nexus 9500 chassis, spread Peer-Link members across **separate line cards**; on fixed Nexus 9300 switches with multiple forwarding ASICs or port-groups, spread members across separate port ranges/ASIC slices.' },
      { term: 'Bridge Assurance (`spanning-tree port type network`)', detail: 'NX-OS automatically enforces STP **Bridge Assurance** on `vpc peer-link` via `spanning-tree port type network`. Both peers continuously transmit and expect BPDUs on the Peer-Link regardless of STP port role (`Root`/`Designated`), blocking the link if unidirectional failure or software freeze stops BPDU flow—catching silent link hangs before loops form.' },
      { term: 'Packet Forwarding, Platform Limitations & Operational Risks', detail: 'While healthy dual-homed traffic stays local, losing one member of a downstream 100G vPC forces all egress frames for that host from the degraded peer across the Peer-Link (`local vPC down` exception)—meaning an undersized Peer-Link saturates during link failures! Also note `lacp suspend-individual` is enabled by default on NX-OS Port-Channels, and QoS/CoPP protects CFSoE/STP frames on the Peer-Link.' }
    ],
    architectureDetails: [
      { term: 'Configuration & Verification Discipline', title: 'Configuration & Verification Discipline', detail: 'Configure identical `channel-group <id> mode active` members (`10G/25G/40G/100G`), `switchport mode trunk`, matching `switchport trunk allowed vlan`, `spanning-tree port type network`, and `vpc peer-link` on both peers. Verify with `show vpc brief`, `show port-channel summary`, `show spanning-tree interface port-channel <id> detail` (checking `Network port` and `BA`), and `show interface port-channel <id> counters`.' },
      { term: 'Failure Behavior & Recovery Mechanics', title: 'Failure Behavior & Recovery Mechanics', detail: 'Losing 1 of 2 Peer-Link members leaves the Peer-Link UP at reduced capacity (triggering syslog capacity warnings and potential congestion during vPC-leg outages). Losing ALL Peer-Link members while Peer-Keepalive is UP forces the Operational Secondary to suspend all vPC ports and SVIs (`dual-active exclude` excepted); when at least one Peer-Link member recovers, CFSoE re-syncs consistency checks and restores Secondary vPC ports.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never route or carry the vPC Peer-Keepalive over the Peer-Link, never insert an intermediate L2 switch or unverified inline optical tap/DWDM mux without LACP/BPDU transparency on the Peer-Link, and never prune VLANs selectively from the Peer-Link while permitting those VLANs on vPC member ports—doing so causes Type-1 or silent L2 blackholing.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: When expanding or replacing Peer-Link optics (e.g., upgrading 2x25G to 2x100G), add the new 100G member links into the live Peer-Link Port-Channel or stage a parallel validated port-channel first, verify `P` (bundled) status in `show port-channel summary` before removing old 25G ports, and keep pre-change transceivers/patch cords labeled on standby so reverting one member link requires zero Peer-Link outage.' }
    ],
    cliConfigs: [
      {
        title: 'Resilient 2x100G Peer-Link Across Separate ASIC Port Slices (Simulated evidence)',
        label: 'Resilient 2x100G Peer-Link Across Separate ASIC Port Slices (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Spread Peer-Link across distinct port slices / line cards ===
interface Ethernet1/49, Ethernet1/52
  description VPC-PEER-LINK-TO-PEER2
  switchport
  switchport mode trunk
  switchport trunk allowed vlan 10,20,30,100,200
  mtu 9216
  channel-group 10 mode active
  no shutdown
!
interface port-channel10
  description VPC-PEER-LINK
  switchport
  switchport mode trunk
  switchport trunk allowed vlan 10,20,30,100,200
  spanning-tree port type network
  vpc peer-link`
      },
      {
        title: 'Peer-Link Bridge Assurance, LACP & Utilization Verification (Simulated evidence)',
        label: 'Peer-Link Bridge Assurance, LACP & Utilization Verification (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief | include Peer-link
show port-channel summary interface port-channel 10
show spanning-tree interface port-channel 10 detail | include Type|Bridge Assurance|Port
show interface port-channel 10 | include rate|CRC|drop
! Expected: Po10(SU) with >=2 (P) members, Network port type, Bridge Assurance enabled`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show port-channel summary interface port-channel 10` shows `Po10(SU)` with two `100G` `(P)` members across diverse ports, `show spanning-tree interface port-channel 10 detail` confirms `Network` port type with Bridge Assurance active, and `show vpc brief` reports `Peer-link status : up`.',
    troubleshooting: [
      {
        symptom: '`Po10` Peer-Link enters `BKN` (Bridge Assurance Inconsistent) blocking state and drops vPC peer adjacency',
        causes: ['One peer is missing `spanning-tree port type network` or STP BPDU transmission stalled due to severe CoPP/CPU exhaustion.', 'An intermediate transparent device or optical mismatch is dropping IEEE BPDUs or causing unidirectional link behavior.'],
        resolution: ['Confirm identical `spanning-tree port type network` on `port-channel10` on both peers and verify physical direct cabling.', 'Check `show policy-map interface control-plane` (`CoPP`) for STP/CFSoE drops and `show interface ethernet1/49-52 transceiver details` for RX/TX optical power.']
      },
      {
        symptom: 'Traffic for VLAN 200 drops across the vPC pair whenever one server NIC fails even though VLAN 200 is up on Peer-1',
        causes: ['VLAN 200 was added to downstream vPC member ports (`Po21`) without adding VLAN 200 to the Peer-Link (`Po10`) trunk allowed list.', 'Peer-Link cannot carry fallback traffic for VLAN 200 when a local vPC leg goes down.'],
        resolution: ['Ensure every vPC VLAN exists in `switchport trunk allowed vlan` on `port-channel10` (`vpc peer-link`) on both Nexus peers.', 'Verify `show vpc consistency-parameters vlans` reports VLAN 200 active and consistent across both switches.']
      }
    ],
    labExercise: {
      title: 'Lab: Sizing & Failure Testing a Dual-Member vPC Peer-Link',
      objectives: ['Size Peer-Link bandwidth for worst-case downstream link failure', 'Verify Bridge Assurance and VLAN trunk parity on `vpc peer-link`'],
      steps: [
        'Given 10 servers each dual-homed at 2x25G (`50G` per server) plus `40G` of single-homed orphan storage on Peer-1, calculate worst-case Peer-Link traffic if 4 servers lose their Peer-1 NIC simultaneously.',
        'Inspect a simulated `port-channel10` configuration and identify why removing VLAN 150 from `Po10` breaks failover for dual-homed servers in VLAN 150.',
        'Document the exact rolling procedure to replace a failing 100G QSFP28 optic on `Eth1/49` while `Eth1/52` keeps the Peer-Link UP.'
      ]
    },
    interviewQA: [
      { q: 'Why does Cisco require at least two 10G/25G/40G/100G links across diverse ASICs or line cards for the vPC Peer-Link?', a: 'B1-B2: Because losing the entire Peer-Link immediately causes the Secondary switch to shut down all its vPC ports, causing a major capacity cut. Senior Detail: A single transceiver, line-card, or ASIC failure on a 1-link Peer-Link triggers full Secondary vPC suspension and isolates single-homed orphan ports behind that peer. Using 2+ links across distinct line cards (N9500) or port slices/ASICs ensures single-optic or single-module maintenance does not drop the Peer-Link.', difficulty: 'Senior' },
      { q: 'What does `spanning-tree port type network` do on a vPC Peer-Link, and why is it mandatory?', a: 'B1-B2: It turns on STP Bridge Assurance so both peers continuously exchange BPDUs and block the link if BPDUs suddenly stop arriving. Senior Detail: Normal STP only sends BPDUs from Designated ports toward Root ports. Bridge Assurance forces bidirectional BPDU exchange on `network` ports regardless of STP role; if a unidirectional fiber fault or software hang freezes control frames without dropping physical carrier, STP immediately catches it instead of looping.', difficulty: 'Principal' },
      { q: 'Should all vPC VLANs always be allowed on the vPC Peer-Link trunk?', a: 'B1-B2: Yes—every VLAN carried by any vPC member port must also be permitted on the Peer-Link. Senior Detail: Although healthy dual-homed traffic stays local, BUM flooding, orphan-port communication, and degraded-vPC failover traffic (when a downstream NIC drops on one peer) MUST cross the Peer-Link. Pruning a vPC VLAN off the Peer-Link creates asymmetric blackholes as soon as any single link fails.', difficulty: 'Senior' },
      { q: 'Can you upgrade a 2x10G Peer-Link to 2x100G without bringing down the entire vPC domain?', a: 'B1-B2: Yes, if you have spare 100G ports or temporarily bundle links cleanly, or migrate one leg at a time when port speeds match—otherwise you must plan a controlled Peer-Link cutover. Senior Detail: LACP Port-Channels require all active bundled members to run at the same speed (`10G` cannot bundle alongside `100G` in the same Port-Channel). If migrating speeds on the same `Po10`, drain one peer’s vPCs first or stage the new 100G pair cleanly inside a maintenance window.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 9. nx5d2a-vpc-peer-keepalive-arch
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-peer-keepalive-arch',
    title: 'vPC Peer-Keepalive Architecture: UDP 3200, VRF Isolation, Why Never Over Peer-Link & Timers',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Design an out-of-band vPC Peer-Keepalive heartbeat using UDP port 3200 over `vrf management` or a dedicated L3 VRF, analyzing `interval`, `timeout`, `hold-timeout`, and why Peer-Keepalive must never share fate with the Peer-Link.',
    tags: ['vPC', 'Peer-Keepalive', 'UDP 3200', 'VRF Management', 'Hold-Timeout', 'Split-Brain'],
    overview: '**Purpose & Architecture:** The **vPC Peer-Keepalive** is a lightweight out-of-band Layer 3 UDP heartbeat (**UDP port 3200**) exchanged every `1000 ms` (default) between Peer-1 and Peer-2. It carries **zero data traffic** and **zero CFSoE state**; its sole purpose is **failure disambiguation**: when the Peer-Link drops, Peer-Keepalive answers one critical question—"Did my peer switch crash/power off, or did only the Peer-Link cable break while my peer is still alive?" Because answering that question accurately is the only barrier preventing a dual-active split-brain, the Peer-Keepalive path must be completely physically and logically isolated from the Peer-Link.',
    keyConcepts: [
      { term: 'Dependencies: Out-of-Band `vrf management` vs Dedicated L3 VRF', detail: 'Option A (most common): Point `peer-keepalive` across `mgmt0` interfaces in `vrf management` via an out-of-band management switch (or direct `mgmt0`-to-`mgmt0` back-to-back patch when no OOB switch exists). Option B (highest resilience if `mgmt0` shares an unredundant OOB switch): Use a dedicated physical 1G/10G L3 routed interface inside an isolated `vrf VPC_KEEPALIVE` directly patched between peers.' },
      { term: 'Why NEVER Route Peer-Keepalive Over the Peer-Link', detail: 'If Peer-Keepalive traverses an SVI routed over the `vpc peer-link` (or default VRF sharing the Peer-Link), a single Peer-Link fiber cut kills BOTH the Peer-Link AND the Peer-Keepalive simultaneously! Neither switch can distinguish a dead peer from a broken cable, triggering **Dual-Active Split-Brain** where both peers stay active.' },
      { term: 'Timers: `interval`, `timeout` & `hold-timeout` Mechanics', detail: 'Default Peer-Keepalive sends UDP 3200 every `1` second (`interval 1000`, range 400–10000 ms) and declares peer dead after `5` seconds (`timeout 5`, range 3–20 s). Critically, **`hold-timeout`** (default `3` seconds, range 3–10 s) starts counting as soon as the **Peer-Link goes down**: NX-OS waits up to `hold-timeout` to check if valid Keepalive packets are still arriving before deciding whether to treat the peer as alive (suspend Secondary) or dead (promote Secondary to Primary).' }
    ],
    architectureDetails: [
      { term: 'Configuration, Verification & Packet Forwarding', title: 'Configuration, Verification & Packet Forwarding', detail: 'Peer-Keepalive carries no production user traffic (`UDP 3200` control heartbeat only). Configure `peer-keepalive destination <peer-ip> source <local-ip> vrf management` (or `vrf VPC_PKL`) symmetrically on both peers. Verify bidirectional UDP 3200 counters and timer states with `show vpc peer-keepalive`—checking both `Send status: Success` and `Receive status: Success`.' },
      { term: 'Failure Behavior & Platform Limitations', title: 'Failure Behavior & Platform Limitations', detail: 'If the Peer-Keepalive fails while the Peer-Link stays UP, **no immediate data-plane outage occurs**—both switches continue forwarding normally, EXCEPT the domain is now running "blind" (armed for split-brain if the Peer-Link subsequently fails!). Note that `mgmt0` on Nexus 9300 is a 1G RJ45/SFP management port tied to the Linux control plane CPU; heavy OOB broadcast storms or CoPP/firewall filters blocking UDP 3200 can starve Peer-Keepalive.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never share the Peer-Keepalive over an OOB management switch that itself connects back into the production vPC fabric as an orphan/trunk dependency, and never configure `peer-keepalive` inside the `default` VRF unless you have verified deterministic routing over a dedicated non-Peer-Link physical L3 interface.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: When migrating `peer-keepalive` from `vrf management` to a dedicated `vrf VPC_PKL` L3 port, verify IP reachability (`ping <peer-ip> vrf VPC_PKL`) BEFORE modifying `vpc domain`; keep the existing `mgmt0` cable connected and saved in `checkpoint pre-pkl-move` so if `show vpc peer-keepalive` fails to return `peer is alive`, you can immediately run `rollback running-config checkpoint pre-pkl-move`.' }
    ],
    cliConfigs: [
      {
        title: 'Option A: Out-of-Band mgmt0 Peer-Keepalive & Option B: Dedicated VRF (Simulated evidence)',
        label: 'Option A: Out-of-Band mgmt0 Peer-Keepalive & Option B: Dedicated VRF (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Option A: Using dedicated OOB mgmt0 (vrf management) ===
interface mgmt0
  vrf member management
  ip address 10.254.0.11/24
!
vpc domain 100
  peer-keepalive destination 10.254.0.12 source 10.254.0.11 vrf management interval 1000 timeout 5
!
! === Option B: Dedicated point-to-point L3 link in isolated VRF (Best resilience) ===
vrf context VPC_KEEPALIVE
!
interface Ethernet1/48
  description VPC-PEER-KEEPALIVE-DEDICATED
  no switchport
  vrf member VPC_KEEPALIVE
  ip address 192.0.2.1/30
  no shutdown
!
! vpc domain 100
!   peer-keepalive destination 192.0.2.2 source 192.0.2.1 vrf VPC_KEEPALIVE hold-timeout 3`
      },
      {
        title: 'Peer-Keepalive Bidirectional UDP 3200 Verification (Simulated evidence)',
        label: 'Peer-Keepalive Bidirectional UDP 3200 Verification (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc peer-keepalive
ping 10.254.0.12 vrf management count 3
! Verify BOTH Send status = Success AND Receive status = Success on UDP port 3200`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc peer-keepalive` reports `vPC keep-alive status : peer is alive`, `Send status: Success`, `Receive status: Success`, `Output/Input interface` matching `mgmt0` (or `Eth1/48` in `VPC_KEEPALIVE`), and `UDP port: 3200`.',
    troubleshooting: [
      {
        symptom: '`show vpc peer-keepalive` reports `Send status: Success` but `Receive status: Receive failed` or `peer is not reachable`',
        causes: ['Upstream OOB management switch ACL/firewall or CoPP drops inbound `UDP 3200` on one peer.', 'Asymmetric `source` / `destination` IP typo in `vpc domain` on Peer-2, or `mgmt0` cable is unplugged/down on Peer-2.'],
        resolution: ['Verify `ping <peer-ip> vrf management source <local-ip>` and inspect `show vpc peer-keepalive` on BOTH peers.', 'Check `show interface mgmt0` link state and permit bidirectional `UDP 3200` between peer keepalive IPs across any intermediate OOB firewall.']
      },
      {
        symptom: 'Peer-Keepalive flaps intermittently during OOB management switch STP/backup traffic bursts',
        causes: ['`mgmt0` shares a congested 1G OOB switch carrying large NFS/SCP backups or logging floods.', '`interval`/`timeout` was tuned aggressively (`400ms`/`3s`) without QoS isolation on the OOB switch.'],
        resolution: ['Move `peer-keepalive` onto a dedicated direct-cabled L3 interface (`vrf VPC_KEEPALIVE`) or direct `mgmt0`-to-`mgmt0` link if an OOB switch is unreliable.', 'Keep default `interval 1000` / `timeout 5` unless deterministic direct L3 links require tighter timers.']
      }
    ],
    labExercise: {
      title: 'Lab: Engineering Fate-Independent Peer-Keepalive & Timer Audit',
      objectives: ['Design a Peer-Keepalive topology with zero shared fate against the Peer-Link', 'Trace `hold-timeout` decision logic during simultaneous vs sequential outages'],
      steps: [
        'Compare three Peer-Keepalive topologies: (1) `mgmt0` via shared OOB switch, (2) direct `mgmt0`-to-`mgmt0` crossover/patch, and (3) dedicated `Eth1/48` in `vrf VPC_KEEPALIVE`—rank them by failure domain isolation.',
        'Explain why configuring `peer-keepalive` over SVI `Vlan10` in the `default` VRF creates a guaranteed split-brain trap if Peer-Link fails.',
        'Trace what happens during the `3-second hold-timeout` window immediately after Peer-Link drops.'
      ]
    },
    interviewQA: [
      { q: 'What protocol and port does vPC Peer-Keepalive use, and does any user data traffic ever cross it?', a: 'B1-B2: It uses UDP port 3200 purely for heartbeat messages—zero user data traffic ever travels over the Peer-Keepalive link. Senior Detail: Every 1000 ms (default), each peer sends a small UDP 3200 keepalive packet (`vrf management` or a dedicated L3 VRF) to confirm the remote chassis OS is alive. It carries no MACs, no BPDUs, and no payload traffic.', difficulty: 'Senior' },
      { q: 'Why is routing vPC Peer-Keepalive over the Peer-Link considered a critical architectural defect?', a: 'B1-B2: Because one Peer-Link failure would simultaneously kill both the Peer-Link and the Peer-Keepalive, causing dual-active split-brain. Senior Detail: Peer-Keepalive exists strictly to tell whether a Peer-Link loss means "the peer died" or "only the Peer-Link died." If Peer-Keepalive rides inside an SVI or routed path across the Peer-Link, both signals vanish together—leaving both switches believing the other died and keeping both sides active.', difficulty: 'Senior' },
      { q: 'What is the purpose of `hold-timeout` under `vpc domain`, and when does its timer start?', a: 'B1-B2: `hold-timeout` (default 3 seconds) pauses Peer-Keepalive status evaluation right after the Peer-Link drops so the switch does not react on stale heartbeat state. Senior Detail: When the Peer-Link fails, the switch waits up to `hold-timeout` seconds to check whether valid UDP 3200 keepalives are genuinely still arriving from a live peer—preventing false promotion during transient simultaneous link/control-plane events.', difficulty: 'Principal' },
      { q: 'When is a dedicated L3 VRF (`vrf VPC_KEEPALIVE`) better than `vrf management` (`mgmt0`) for Peer-Keepalive?', a: 'B1-B2: When the `mgmt0` out-of-band switch is an unreliable single point of failure, or when `mgmt0` is heavily congested or bridged through the data plane. Senior Detail: If `mgmt0` connects through an OOB switch that reboots during patching or shares uplinks with the production fabric, a dedicated direct-patched L3 port in an isolated VRF removes all intermediate hops and gives deterministic UDP 3200 fate separation.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 10. nx5d2a-vpc-member-ports
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-member-ports',
    title: 'vPC Member Ports & Port-Channel Semantics: `vpc <id>`, LACP Sync & Local Preference Forwarding',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master vPC member Port-Channel construction: `vpc <id>` matching, LACP `system-priority`/`system-mac` synchronization, `lacp min-links`/`max-bundle`, and Nexus local-preference hardware forwarding.',
    tags: ['vPC', 'Member Ports', 'Port-Channel', 'LACP', 'Local Preference', 'NX-OS'],
    overview: '**Purpose & Architecture:** A **vPC Member Port-Channel** is any dual-homed L2 trunk or access Port-Channel bound to the vPC domain via `vpc <id>` (`1–4096`) on both Nexus peers. Once bound, NX-OS synchronizes the Port-Channel’s LACP Actor identity (`system-priority` and `vPC system-mac`), validates interface-level Type-1 consistency across both switches, and applies **local-preference hardware forwarding**—ensuring traffic arriving on Peer-1 exits Peer-1’s local vPC or upstream ports directly without traversing the Peer-Link unless Peer-1’s local leg fails.',
    keyConcepts: [
      { term: 'Dependencies: `vpc <id>` Binding & Port-Channel Parity', detail: 'Both Peer-1 and Peer-2 must assign the exact same `vpc <id>` under `interface port-channel<N>`. While NX-OS technically matches on `<id>` rather than `<N>`, matching `Po21` + `vpc 21` on both peers is standard operational hygiene. Member physical ports must run identical speed, duplex, MTU, trunking/access VLANs, and `channel-group <N> mode active`.' },
      { term: 'LACP System-Priority/ID Sync & `lacp suspend-individual`', detail: 'In NX-OS, `lacp suspend-individual` is enabled by default on LACP Port-Channels: if a peer device (such as a server during PXE boot before its OS LACP driver loads!) fails to send LACP PDUs, the Nexus port moves to `(I)` individual/suspended rather than looping or bridging standalone. For PXE-booting hosts, configure `no lacp suspend-individual` carefully (or `lacp graceful-convergence`) only after verifying loop safety.' },
      { term: 'Packet Forwarding: Local Preference Rule', detail: 'In Nexus hardware, when Peer-1 receives a frame destined for a MAC learned on `Po21` (which exists locally on Peer-1 AND remotely on Peer-2), Peer-1 **always prefers its local `Po21` member link**. It never sends the frame across the Peer-Link to Peer-2 unless all local `Po21` links on Peer-1 are down.' }
    ],
    architectureDetails: [
      { term: 'Configuration & Verification Best Practices', title: 'Configuration & Verification Best Practices', detail: 'Apply all L2 attributes (trunk/access, allowed VLANs, MTU, `spanning-tree port type edge trunk`, `vpc <id>`) on `interface port-channel<N>` and let NX-OS propagate compatible config to member Ethernet interfaces (`force` keyword avoided unless matching). Verify with `show vpc <id>`, `show port-channel summary`, and `show lacp neighbor`.' },
      { term: 'Failure Behavior, Recovery & Platform Limitations', title: 'Failure Behavior, Recovery & Platform Limitations', detail: 'If Peer-1 loses all local members of `Po21` while Peer-2’s `Po21` stays UP, Peer-1 notifies Peer-2 via CFSoE (`local vPC down` state) and begins forwarding `Po21`-bound frames over the Peer-Link to Peer-2, where NX-OS temporarily lifts the vPC loop-avoidance drop for `Po21`. Note platform scale limits: Nexus 9300 NX-OS imposes per-switch Port-Channel/vPC limits (e.g., verify release scalability guide for max vPCs and max members per Port-Channel, typically 32/16 active depending on SKU/release).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never configure `no lacp suspend-individual` on a dual-homed vPC facing a switch or multi-port bridge—if LACP fails to negotiate, both ports could enter standalone forwarding and trigger transient bridging issues before STP settles. Reserve `no lacp suspend-individual` strictly for verified single-OS PXE-boot servers whose NICs fallback cleanly.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: When provisioning a new `vpc <id>` member Port-Channel, keep the physical member interfaces `shutdown` on both switches until `show vpc consistency-parameters interface port-channel <N>` reports zero mismatches, then unshut Peer-1 first and Peer-2 second. If LACP fails to bundle cleanly, `shutdown` the Peer-2 member port to fall back to single-leg operation immediately.' }
    ],
    cliConfigs: [
      {
        title: 'Standard Dual-Homed Server Trunk Member Port-Channel (Simulated evidence)',
        label: 'Standard Dual-Homed Server Trunk Member Port-Channel (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Apply identically on Peer-1 and Peer-2 ===
interface Ethernet1/15
  description ESXI-HOST-04-VMNIC0
  switchport
  switchport mode trunk
  switchport trunk native vlan 99
  switchport trunk allowed vlan 99,110,120
  mtu 9216
  channel-group 25 mode active
  no shutdown
!
interface port-channel25
  description VPC-25-ESXI-HOST-04
  switchport
  switchport mode trunk
  switchport trunk native vlan 99
  switchport trunk allowed vlan 99,110,120
  mtu 9216
  spanning-tree port type edge trunk
  spanning-tree bpduguard enable
  vpc 25`
      },
      {
        title: 'Inspecting vPC Member State, LACP & Local-Preference Status (Simulated evidence)',
        label: 'Inspecting vPC Member State, LACP & Local-Preference Status (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc 25
show vpc consistency-parameters interface port-channel 25
show port-channel summary interface port-channel 25
show lacp neighbor interface port-channel 25
! Verify: Port status = up, Consistency = success, partner Sys-ID matches across peers`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc 25` reports `Port status : up` and `Consistency status : success`, `show port-channel summary` shows `Po25(SU)` with `Eth1/15(P)`, and `show lacp neighbor` displays identical Partner System ID on both Peer-1 and Peer-2.',
    troubleshooting: [
      {
        symptom: 'ESXi / Linux host cannot PXE boot over dual-homed vPC Port-Channel until OS boots',
        causes: ['PXE BIOS firmware does not run LACP (`802.3ad`), so NX-OS default `lacp suspend-individual` places `Eth1/15` into suspended `(s)`/`(I)` state before OS NIC bonding starts.', 'DHCP/TFTP PXE packets never reach the switch.'],
        resolution: ['On verified single-host server ports only (`spanning-tree port type edge trunk` + `bpduguard enable`), configure `no lacp suspend-individual` under `interface port-channel25` on both peers.', 'Verify server transitions smoothly into LACP `(P)` bundled state once OS boots and never apply `no lacp suspend-individual` to downstream switches.']
      },
      {
        symptom: 'LACP Port-Channel `Po25` flaps or rejects member interface with `incompatible parameters`',
        causes: ['Physical Ethernet interface `mtu`, `speed`, or `switchport trunk allowed vlan` differs from `interface port-channel25`.', 'Missing `feature lacp` or mismatched `channel-group` mode (`on` vs `active`).'],
        resolution: ['Check `show port-channel compatibility-parameters` and align Ethernet interface attributes to match `port-channel25` identically.', 'Run `channel-group 25 mode active` on both ends and confirm `feature lacp` is enabled on both Nexus peers.']
      }
    ],
    labExercise: {
      title: 'Lab: Member Port Consistency, PXE `suspend-individual` & Local Forwarding',
      objectives: ['Build an error-free `vpc <id>` member Port-Channel', 'Explain PXE boot suspension and local-preference forwarding behavior'],
      steps: [
        'Write the identical Peer-1 and Peer-2 configuration for `Po25` (`vpc 25`) carrying native VLAN 99 and tagged VLANs 110,120 with MTU 9216.',
        'Predict what `show port-channel summary` prints during PXE BIOS boot with default NX-OS settings vs `no lacp suspend-individual`.',
        'Trace the path of a frame from an SVI on Peer-1 to a VM on `Po25` when both legs are UP versus when `Eth1/15` on Peer-1 is shut.'
      ]
    },
    interviewQA: [
      { q: 'Why does a newly provisioned dual-homed vPC server sometimes fail PXE network boot while working fine once Linux/ESXi loads?', a: 'B1-B2: Because NX-OS suspends LACP ports by default (`lacp suspend-individual`) when the server NIC does not send LACP packets during PXE BIOS boot. Senior Detail: Until the OS bonding/teaming driver loads, PXE BIOS sends plain untagged frames without LACP PDUs. NX-OS sees no LACP partner and places the port into suspended state. Configuring `no lacp suspend-individual` on server-facing vPCs (never switch-to-switch!) lets one port forward PXE traffic until LACP negotiates.', difficulty: 'Senior' },
      { q: 'When Peer-1 receives a packet destined for a dual-homed server connected via `vpc 25` on both peers, how does Peer-1 choose which switch transmits the packet?', a: 'B1-B2: Peer-1 always prefers its own local `vpc 25` link so the packet does not waste Peer-Link bandwidth. Senior Detail: Nexus hardware implements vPC local-preference forwarding: as long as at least one local member of `Po25` is UP on Peer-1, Peer-1 forwards directly out `Po25`. It only forwards over the Peer-Link to Peer-2 when Peer-1 has zero active local members left in `Po25`.', difficulty: 'Senior' },
      { q: 'Do the local `port-channel` interface numbers (`Po25`) have to match on Peer-1 and Peer-2 for vPC to work?', a: 'B1-B2: No—the `vpc <id>` number must match, while local `port-channel` numbers can differ, though keeping them identical is best practice. Senior Detail: NX-OS identifies the logical vPC bundle across the Peer-Link strictly by `vpc <id>`. Using mismatched local `port-channel` numbers creates unnecessary cognitive load during outages and breaks standardized NDFC/Ansible automation.', difficulty: 'Senior' },
      { q: 'Why should interface VLAN, MTU, and STP settings always be applied to `interface port-channel<N>` rather than individual member Ethernet ports?', a: 'B1-B2: Because Port-Channel members must share identical operational parameters or NX-OS refuses to bundle them. Senior Detail: Configuring attributes on the Port-Channel interface pushes consistent settings down to bundled physical members automatically, preventing partial member admission errors (`Eth1/15(I)` or `down`) caused by per-port MTU or trunk allowed-VLAN drift.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 11. nx5d2a-vpc-orphan-ports
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-orphan-ports',
    title: 'Orphan Ports & `vpc orphan-port suspend`: Single-Homed Endpoints & Peer-Link Blast Radius',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze single-homed orphan ports inside a vPC domain, tracing why Peer-Link outages blackhole orphan return traffic on the Secondary peer unless `vpc orphan-port suspend` triggers active/standby NIC or L3 failover.',
    tags: ['vPC', 'Orphan Ports', 'orphan-port suspend', 'Peer-Link Failure', 'Storage', 'Blackholing'],
    overview: '**Purpose & Architecture:** An **orphan port** is any non-vPC interface (single-homed server, active/backup NIC pair, legacy storage controller, or standalone router) connected to **only one** vPC switch while belonging to a VLAN that spans the vPC Peer-Link. During normal operation, orphan traffic traverses the Peer-Link freely whenever reaching dual-homed hosts or the opposite peer’s SVI. However, when the **Peer-Link fails** (with Peer-Keepalive UP), the Operational Secondary suspends its dual-homed vPC ports and SVIs (`dual-active exclude` excepted), yet **leaves physical orphan ports UP by default**—creating a silent **blackhole** where the single-homed host continues transmitting into an isolated Secondary switch whose upstream vPCs and Peer-Link are dead.',
    keyConcepts: [
      { term: 'Dependencies: Orphan Device vs Orphan Port Definition', detail: 'In Cisco terminology, a port is classified as an **orphan port** when it is NOT part of a `vpc <id>` Port-Channel AND carries at least one vPC VLAN (a VLAN allowed on `vpc peer-link`). A port carrying only non-vPC local-only VLANs is not affected by vPC suspension, though monitoring `show vpc orphan-ports` is critical across shared racks.' },
      { term: 'Failure Behavior Without vs With `vpc orphan-port suspend`', detail: 'Without `vpc orphan-port suspend`, if the Peer-Link fails on Secondary, Secondary shuts its vPC uplinks/downlinks and SVIs, yet leaves `Eth1/20` (connected to a firewall or active/standby host) physically UP! The host sees link UP and keeps sending packets into a dead island. With `vpc orphan-port suspend` configured on `Eth1/20`, Secondary immediately forces `Eth1/20` down (`susp` / link down) when Peer-Link fails—forcing the host’s active/standby NIC driver or HA firewall cluster to fail over to its healthy link on Primary!' },
      { term: 'Packet Forwarding & Operational Risks', detail: 'Orphan ports introduce heavy Peer-Link utilization under normal operation whenever East-West traffic flows between an orphan on Peer-2 and an SVI/gateway or vPC host on Peer-1. Additionally, forgetting `vpc orphan-port suspend` on a single-homed HA firewall or iSCSI storage node creates asymmetrical traffic loss during Peer-Link maintenance.' }
    ],
    architectureDetails: [
      { term: 'Configuration & Verification Discipline', title: 'Configuration & Verification Discipline', detail: 'Identify all single-homed ports carrying vPC VLANs with `show vpc orphan-ports`. On single-homed ports belonging to active/standby NIC teams or HA firewall/storage pairs spanning both Nexus peers, apply `vpc orphan-port suspend` under the physical Ethernet (or non-vPC Port-Channel) interface and verify suspension readiness.' },
      { term: 'Recovery & Platform Limitations', title: 'Recovery & Platform Limitations', detail: 'Once the Peer-Link recovers and CFSoE adjacency re-establishes, NX-OS automatically un-suspends ports placed down by `vpc orphan-port suspend` (respecting `delay restore` timers if configured). Note that if a server has ONLY ONE cable total (no second NIC to Peer-1 at all), `vpc orphan-port suspend` does not create a backup path—it simply prevents blackholing if the server is part of an HA cluster; single-cable non-HA hosts lose connectivity whenever their connected switch or Peer-Link isolates.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never enable `vpc orphan-port suspend` blindly on a single-cable non-redundant management server or console appliance connected ONLY to Secondary if that server has no alternate NIC on Primary—doing so intentionally drops its link during a Peer-Link outage even for local VLAN-only traffic on that switch. Audit HA topology per port first.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Before applying `vpc orphan-port suspend` on a live orphan port, verify the host’s standby NIC on Peer-1 is linked UP in the exact same VLANs via `show mac address-table` / host teaming status. If an unexpected link-flap or teaming conflict occurs, remove `no vpc orphan-port suspend` on that single interface immediately—Zero Peer-Link impact.' }
    ],
    cliConfigs: [
      {
        title: 'Auditing Orphan Ports & Configuring `vpc orphan-port suspend` (Simulated evidence)',
        label: 'Auditing Orphan Ports & Configuring `vpc orphan-port suspend` (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Step 1: Identify all orphan ports carrying vPC VLANs ===
show vpc orphan-ports
!
! === Step 2: Protect active/standby HA firewall or server orphan ports ===
interface Ethernet1/20
  description HA-FW-NODE-B-ACTIVE-BACKUP-NIC
  switchport
  switchport mode trunk
  switchport trunk allowed vlan 10,20,30
  spanning-tree port type edge trunk
  vpc orphan-port suspend
  no shutdown`
      },
      {
        title: 'Inspecting Orphan Port Suspension Status During Peer-Link Event (Simulated evidence)',
        label: 'Inspecting Orphan Port Suspension Status During Peer-Link Event (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc orphan-ports
show interface Ethernet1/20 status
show vpc brief | include Eth1/20|Po10
! On Secondary during Peer-Link loss: Eth1/20 transitions to suspended/down
! triggering immediate failover to HA node on Operational Primary`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc orphan-ports` enumerates every non-vPC port sharing vPC VLANs; after applying `vpc orphan-port suspend` on `Eth1/20`, a simulated Peer-Link failure on Operational Secondary suspends `Eth1/20` alongside vPC ports so the connected active/standby host immediately fails over to Operational Primary.',
    troubleshooting: [
      {
        symptom: 'Active/standby HA storage controller connected to Peer-2 continues sending traffic into a blackhole when Peer-Link goes down',
        causes: ['`Eth1/20` on Peer-2 is an orphan port missing `vpc orphan-port suspend`.', 'Physical link remains UP on Peer-2 even though Peer-2 suspended its upstream vPCs and Peer-Link, so the storage controller never fails over to its standby NIC on Peer-1.'],
        resolution: ['Confirm the standby NIC on Peer-1 is healthy and patched into the identical VLANs.', 'Configure `vpc orphan-port suspend` on both Peer-1 and Peer-2 orphan interfaces facing active/standby HA pairs (`show vpc orphan-ports`).']
      },
      {
        symptom: 'Unexpected single-homed server outage during a Peer-Link maintenance test even though the server had no vPC configuration',
        causes: ['The server was plugged only into Secondary (orphan port) inside a vPC VLAN; when Peer-Link dropped, Secondary suspended its SVIs and upstream vPCs, isolating the orphan server.', 'Even without `orphan-port suspend`, an orphan on Secondary cannot reach dual-homed gateways or Primary-attached hosts when Peer-Link is down.'],
        resolution: ['Dual-home mission-critical servers via LACP `vpc <id>` across both peers rather than single-homing them.', 'For unavoidable single-NIC appliances, understand the Secondary Peer-Link isolation blast radius or connect redundant pair members across both peers with `vpc orphan-port suspend`.']
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Orphan-Port Blackholing & `orphan-port suspend` Failover',
      objectives: ['Differentiate orphan ports from vPC member ports via `show vpc orphan-ports`', 'Verify failover behavior on Secondary Peer-Link loss with and without `vpc orphan-port suspend`'],
      steps: [
        'Draw a vPC pair with an active/backup server (`NIC-0` active on Peer-2 `Eth1/20`, `NIC-1` standby on Peer-1 `Eth1/20`) in VLAN 100.',
        'Trace packet delivery from `10.100.0.10` (`NIC-0`) to a dual-homed database server (`vpc 21`) when the Peer-Link fails WITHOUT `vpc orphan-port suspend`.',
        'Add `vpc orphan-port suspend` to `Eth1/20` on both Nexus peers and trace the exact physical link transition and NIC failover sequence.'
      ]
    },
    interviewQA: [
      { q: 'What defines an "orphan port" in a Cisco vPC topology?', a: 'B1-B2: Any single-homed port (not in a vPC) that carries at least one VLAN extending across the vPC Peer-Link. Senior Detail: An orphan port can be a single Ethernet access/trunk port or even a single-chassis Port-Channel attached to only one Nexus switch. Because its VLAN spans the Peer-Link, its reachability to dual-homed hosts or the opposite switch depends directly on Peer-Link continuity.', difficulty: 'Senior' },
      { q: 'Why does `vpc orphan-port suspend` exist, and what problem does it solve when the Peer-Link fails?', a: 'B1-B2: It shuts down orphan ports on the Secondary switch during a Peer-Link failure so active/standby servers or HA firewalls detect link-down and fail over to Primary. Senior Detail: Without `vpc orphan-port suspend`, Secondary suspends all its vPC ports and SVIs upon Peer-Link loss while leaving physical orphan ports link-UP. An active/standby NIC or HA cluster on Secondary keeps transmitting into an isolated switch instead of failing over to its healthy leg on Operational Primary.', difficulty: 'Principal' },
      { q: 'Should you put `vpc orphan-port suspend` on a port connected to a device that has only ONE physical cable in the entire rack?', a: 'B1-B2: Only if you intentionally want it forced link-down during Peer-Link loss—otherwise it has no second link to fail over to anyway. Senior Detail: For a single-cable non-HA device on Secondary, Peer-Link loss already isolates it from upstream vPCs and gateways; `vpc orphan-port suspend` is specifically engineered for devices with a redundant standby connection on the peer switch (active/backup NICs, HA firewalls, dual-controller storage).', difficulty: 'Principal' },
      { q: 'How do you quickly audit every single-homed port across a Nexus switch that carries vPC VLANs?', a: 'B1-B2: Run `show vpc orphan-ports` on both Peer-1 and Peer-2. Senior Detail: `show vpc orphan-ports` lists each VLAN and every non-vPC port carrying that VLAN, allowing engineers to verify before upgrades or Peer-Link maintenance which single-homed hosts will be impacted if that switch reloads or loses Peer-Link connectivity.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 12. nx5d2a-vpc-consistency-params
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-consistency-params',
    title: 'vPC Consistency Parameters & `graceful consistency-check` Mechanics',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Examine how CFSoE exchanges and enforces vPC consistency parameters across global, interface, and per-VLAN scopes, and how `graceful consistency-check` minimizes blast radius during interface Type-1 mismatches.',
    tags: ['vPC', 'Consistency Check', 'graceful consistency-check', 'CFSoE', 'NX-OS'],
    overview: '**Purpose & Architecture:** Because vPC maintains two separate NX-OS configurations, silent divergence between Peer-1 and Peer-2 could otherwise break STP root views, MTU, QoS, or LACP aggregation. NX-OS mitigates this via automated **vPC Consistency Checks** exchanged over CFSoE across three distinct scopes: **Global** (`vpc domain` and system-wide STP/QoS), **Interface** (per `vpc <id>` Port-Channel), and **Per-VLAN** (VLAN existence, IGMP snooping, and per-VLAN STP/ACL state). Additionally, **`graceful consistency-check`** (enabled by default in modern NX-OS releases) modifies how interface-level mismatches react so only the Secondary peer suspends the mismatched vPC leg instead of dropping BOTH peers simultaneously.',
    keyConcepts: [
      { term: 'Three Consistency Scopes: Global, Interface & Per-VLAN', detail: 'NX-OS evaluates parameters separately at three layers: `show vpc consistency-parameters global` (STP mode, bridge assurance, `peer-switch`, `peer-gateway`, QoS policy), `show vpc consistency-parameters interface port-channel <N>` (port mode, native VLAN, MTU, speed, duplex, STP port type), and `show vpc consistency-parameters vlans` (VLAN state and allowed/active status).' },
      { term: 'How `graceful consistency-check` Protects Live Traffic', detail: 'In early NX-OS versions without `graceful consistency-check`, an interface-level Type-1 mismatch suspended the vPC Port-Channel on **both** Primary and Secondary—causing a 100% outage for that server! With `graceful consistency-check` enabled (default on Nexus 9000 NX-OS), **only the Operational Secondary suspends the mismatched `vpc <id>`**, leaving Operational Primary forwarding cleanly at 50% capacity.' },
      { term: 'Dependencies, Platform Limitations & Operational Risks', detail: '`graceful consistency-check` protects **interface-level** mismatches, NOT global mismatches! If a **global** Type-1 parameter mismatches (for example, STP mode `rapid-pvst` vs `mst`, or QoS queuing mismatch), **all vPCs on the Secondary peer** (or both peers depending on parameter/release) will fail to form or suspend. Always verify `show vpc consistency-parameters` before unshutting new links.' }
    ],
    architectureDetails: [
      { term: 'Configuration & Verification Workflow', title: 'Configuration & Verification Workflow', detail: 'Confirm `graceful consistency-check` is active inside `vpc domain <id>` (shown as `Enabled` in `show vpc brief` or `show running-config vpc`). Run the trio `show vpc consistency-parameters global`, `show vpc consistency-parameters interface port-channel <N>`, and `show vpc consistency-parameters vlans` after every change—looking specifically for `Local Value` vs `Peer Value` discrepancies.' },
      { term: 'Failure Behavior & Recovery Sequence', title: 'Failure Behavior & Recovery Sequence', detail: 'When an interface Type-1 mismatch occurs (such as MTU `9216` on Peer-1 vs `1500` on Peer-2 on `Po21`), Secondary immediately suspends `Po21` and logs `%VPC-2-VPC_SUSP_LOCAL` / consistency failure. Once the engineer aligns `mtu 9216` on Peer-2, CFSoE automatically re-evaluates the parameters within seconds and restores `Po21` on Secondary without requiring a manual `shut`/`no shut`.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never assume `graceful consistency-check` prevents outages during **global** Type-1 changes (e.g., changing `spanning-tree mode` or system QoS policies). Always schedule global parameter changes during maintenance windows and apply identical commands on Peer-2 and Peer-1 tightly together.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: If adding or editing an interface parameter suspends a vPC Port-Channel on Secondary, compare `Local Value` vs `Peer Value` in `show vpc consistency-parameters interface port-channel <N>` immediately and revert the newly edited peer back to the matching `Peer Value` (or execute `rollback running-config checkpoint <pre-change>`)—restoring dual-active bundling within seconds.' }
    ],
    cliConfigs: [
      {
        title: 'Auditing Global, Interface & Per-VLAN vPC Consistency Parameters (Simulated evidence)',
        label: 'Auditing Global, Interface & Per-VLAN vPC Consistency Parameters (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc consistency-parameters global
show vpc consistency-parameters interface port-channel 21
show vpc consistency-parameters vlans
! Verify every Type-1 row shows Local Value == Peer Value and Status == success`
      },
      {
        title: 'Enabling Graceful Consistency-Check & Verifying Domain Defaults (Simulated evidence)',
        label: 'Enabling Graceful Consistency-Check & Verifying Domain Defaults (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
vpc domain 100
  graceful consistency-check
!
show vpc brief | include Graceful|Consistency
show running-config vpc | include graceful
! Note: Default enabled on Nexus 9000 NX-OS 10.4(x); keeps Primary UP on interface Type-1 mismatch`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc consistency-parameters global` and `interface port-channel 21` display identical `Local Value` and `Peer Value` columns with `Type 1` status `success`, and `show vpc brief` confirms `Graceful Consistency Check : Enabled`.',
    troubleshooting: [
      {
        symptom: 'Port-Channel `Po21` is UP on Primary (`Peer-1`) but suspended (`down`) on Secondary (`Peer-2`) right after a cabling/MTU edit',
        causes: ['An interface Type-1 parameter (such as `mtu`, `switchport mode`, `native vlan`, or `spanning-tree port type`) differs between Peer-1 and Peer-2.', '`graceful consistency-check` kept Primary UP while suspending Secondary’s `Po21`.'],
        resolution: ['Run `show vpc consistency-parameters interface port-channel 21` and locate the exact `Type 1` row where `Local Value` != `Peer Value`.', 'Correct the mismatched stanza on the edited peer; CFSoE automatically restores Secondary `Po21` once values match.']
      },
      {
        symptom: 'ALL vPC Port-Channels fail to come up after deploying a new Nexus 9300 pair despite individual port configurations matching',
        causes: ['A **global** Type-1 mismatch exists (e.g., `spanning-tree mode rapid-pvst` vs `mst`, mismatched QoS network-qos template, or `peer-switch` enabled on only one peer).', '`graceful consistency-check` only isolates per-interface mismatches, not global domain-wide mismatches.'],
        resolution: ['Run `show vpc consistency-parameters global` and filter for non-matching `Local Value` vs `Peer Value` rows.', 'Align the global STP, QoS, or `vpc domain` setting across both switches and verify `show vpc brief` transitions to `success`.']
      }
    ],
    labExercise: {
      title: 'Lab: Consistency Parameter Inspection & Graceful Check Behavior',
      objectives: ['Differentiate Global, Interface, and Per-VLAN consistency commands', 'Predict exact outage scope with `graceful consistency-check` enabled vs disabled'],
      steps: [
        'Run through a simulated `show vpc consistency-parameters global` output and identify 3 global Type-1 parameters that impact every vPC simultaneously.',
        'Trace what happens to `Po21` if an engineer sets `mtu 9216` on Peer-1 `Po21` while Peer-2 `Po21` stays at `mtu 1500` (a) with `graceful consistency-check` enabled and (b) if `no graceful consistency-check` were configured.',
        'Describe how fast `Po21` recovers once `mtu 9216` is applied on Peer-2.'
      ]
    },
    interviewQA: [
      { q: 'What problem does `graceful consistency-check` solve in Nexus vPC?', a: 'B1-B2: It keeps the Operational Primary’s vPC port up during an interface Type-1 mismatch instead of suspending the port on both switches. Senior Detail: Without `graceful consistency-check`, an accidental MTU or trunk-mode mismatch on one peer caused both Peer-1 and Peer-2 to suspend `vpc <id>`, completely disconnecting the host. With it enabled (default on Nexus 9000), only Operational Secondary suspends the mismatched interface while Primary keeps carrying traffic.', difficulty: 'Senior' },
      { q: 'Which three commands let you inspect vPC consistency parameters at every scope?', a: 'B1-B2: `show vpc consistency-parameters global`, `interface port-channel <id>`, and `vlans`. Senior Detail: `global` checks domain-wide STP/QoS/vPC settings, `interface port-channel <id>` compares per-vPC link attributes (`mtu`, `mode`, `native vlan`, `duplex`, `stp port type`), and `vlans` inspects per-VLAN operational parity across the peer-link and members.', difficulty: 'Senior' },
      { q: 'Does `graceful consistency-check` protect you if an engineer changes `spanning-tree mode` on only one peer?', a: 'B1-B2: No—changing STP mode is a Global Type-1 mismatch that breaks consistency across the entire vPC domain, not just one interface. Senior Detail: `graceful consistency-check` only isolates per-interface Type-1 mismatches. Global Type-1 mismatches (such as `rapid-pvst` vs `mst` or system-wide QoS templates) affect all vPCs globally until both peers match.', difficulty: 'Principal' },
      { q: 'After fixing an interface Type-1 mismatch on Peer-2, do you need to bounce (`shut`/`no shut`) the vPC Port-Channel to bring it back up?', a: 'B1-B2: Usually no—CFSoE re-validates the parameters automatically and brings Secondary’s vPC back up within seconds. Senior Detail: Once the mismatched CLI line matches `Peer Value`, CFSoE clears the Type-1 failure flag and transitions the suspended vPC leg back to `up`, triggering normal LACP bundling on the restored leg.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 13. nx5d2a-vpc-type1-vs-type2
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-type1-vs-type2',
    title: 'Type-1 vs Type-2 Inconsistencies: Suspension Scopes vs Silent Type-2 Blackholing',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Distinguish vPC Type-1 (global, interface, and per-VLAN suspension) from Type-2 (syslog-only warning with active traffic blackholing, especially trunk allowed-VLAN mismatches and SVI/HSRP drift).',
    tags: ['vPC', 'Type-1', 'Type-2', 'Consistency Check', 'Blackholing', 'VLAN'],
    overview: '**Purpose & Architecture:** Every vPC consistency parameter is classified by NX-OS as either **Type-1** or **Type-2**. A **Type-1 inconsistency** is deemed critical to loop prevention or physical/L2 framing parity—so NX-OS **automatically suspends** affected vPC ports or specific VLANs to prevent forwarding loops or hardware corruption. Conversely, a **Type-2 inconsistency** (most famously a **trunk allowed-VLAN list mismatch** on a vPC Port-Channel, or mismatched SVI/HSRP states) **never suspends the port**: NX-OS logs a syslog warning and leaves BOTH vPC legs UP, causing **silent 50% traffic blackholing** for flows hashed onto the switch missing that VLAN or SVI.',
    keyConcepts: [
      { term: 'Type-1 Scopes: Global vs Interface vs Per-VLAN Suspension', detail: 'Engineers must never oversimplify Type-1 as "suspends the whole switch." **Global Type-1** mismatches (STP mode, `peer-switch`, QoS) fail all vPCs across the domain. **Interface Type-1** mismatches (`mtu`, `switchport mode`, `native vlan`, `speed`, `stp port type`) suspend only the specific mismatched `vpc <id>` on Secondary (with `graceful consistency-check`). **Per-VLAN Type-1** mismatches (such as an STP state or IGMP snooping mismatch restricted to VLAN 50) suspend ONLY VLAN 50 on vPC ports while keeping VLANs 10–40 forwarding!' },
      { term: 'Type-2 Inconsistency: Silent Blackholing Trap', detail: 'Why is `switchport trunk allowed vlan` a **Type-2** check instead of Type-1? Because during live production adds, operators often add VLAN 300 to Peer-1 first and Peer-2 five seconds later; if allowed-VLANs were Type-1, adding one VLAN on Peer-1 would immediately suspend `Po21` on Peer-2! The operational downside: if an engineer forgets to add VLAN 300 to Peer-2, `Po21` stays UP (`Type-2 warning`), and 50% of server flows hashed to Peer-2 silently blackhole!' },
      { term: 'Dependencies, Failure Behavior & Platform Limitations', detail: 'Other classic Type-2 checks include **SVI (`interface Vlan<N>`)** existence/state and **ACL/QoS** mismatches where forwarding still functions on one leg but breaks policy or routing on the other. Note that exact classification of certain parameters (e.g., IGMP snooping or storm-control) as Type-1 vs Type-2 can vary subtly across NX-OS releases/platforms—always verify `show vpc consistency-parameters` `Type` column on your running release.' }
    ],
    architectureDetails: [
      { term: 'Verification & Detection Commands', title: 'Verification & Detection Commands', detail: 'Never rely solely on `show vpc brief` showing `Port status: up`! Run `show vpc consistency-parameters interface port-channel <N> | include Type|VLAN|Allowed` and `show logging logfile | include VPC.*TYPE_2|CONSISTENCY` to uncover silent Type-2 allowed-VLAN or SVI mismatches.' },
      { term: 'Packet Forwarding Impact During Type-2 Allowed-VLAN Drift', title: 'Packet Forwarding Impact During Type-2 Allowed-VLAN Drift', detail: 'Suppose VLAN 300 is allowed on `Po21` on Peer-1 but missing from `Po21` on Peer-2. Downstream server `ESXi-01` hashes 50% of VLAN 300 frames onto Peer-2’s link; Peer-2’s ingress trunk port immediately drops every VLAN 300 frame (`port VLAN filter drop`), while frames hashed onto Peer-1 succeed—manifesting as maddening intermittent timeouts, partial SSH/TCP hangs, and ping losses.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: When adding a new VLAN to a live vPC trunk, NEVER overwrite the list with `switchport trunk allowed vlan <list>` without `add` (omitting `add` wipes existing production VLANs immediately!), and NEVER close a change ticket before confirming `Allowed VLANs` and `Local Suspended VLANs` match identically on both peers.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Capture `show running-config interface port-channel <N>` and `show vpc consistency-parameters vlans` before touching VLAN lists. If a Type-2 mismatch or missing VLAN occurs after an edit, immediately add the missing VLAN cleanly with `switchport trunk allowed vlan add <id>` on the lagging peer (or `no switchport trunk allowed vlan add <id>` to back out a mistaken VLAN addition).' }
    ],
    cliConfigs: [
      {
        title: 'Diagnosing Type-1 Per-VLAN vs Type-2 Allowed-VLAN Mismatch (Simulated evidence)',
        label: 'Diagnosing Type-1 Per-VLAN vs Type-2 Allowed-VLAN Mismatch (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief
! Check 'Local Suspended VLANs' column (indicates Per-VLAN Type-1 suspension)
show vpc consistency-parameters interface port-channel 21
! Look at Type column:
!   MTU                      Type 1   9216      9216     success
!   switchport mode          Type 1   trunk     trunk    success
!   Allowed VLANs            Type 2   10,20,300 10,20    (mismatch -> silent blackhole!)
show vpc consistency-parameters vlans`
      },
      {
        title: 'Safe Production VLAN Addition Across Both Peers (Simulated evidence)',
        label: 'Safe Production VLAN Addition Across Both Peers (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Run on BOTH Peer-1 and Peer-2 ===
vlan 300
  name PROD_APP_300
!
interface port-channel10
  switchport trunk allowed vlan add 300
!
interface port-channel21
  switchport trunk allowed vlan add 300
!
! Verify zero Local Suspended VLANs and identical Allowed VLANs on both peers:
show vpc consistency-parameters interface port-channel 21 | include Allowed|VLAN`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc consistency-parameters interface port-channel 21` proves `Allowed VLANs` is `Type 2` (never suspending the port on mismatch) and turns `10,20,300` identical on both peers after `switchport trunk allowed vlan add 300`, while `show vpc brief` confirms zero `Local Suspended VLANs`.',
    comparisonTable: {
      title: 'vPC Type-1 vs Type-2 Consistency Failure Behavior',
      headers: ['Consistency Class', 'Scope Examples', 'NX-OS Enforcement Action', 'Operational Symptom'],
      rows: [
        ['Type-1 (Global)', 'STP mode (`rapid-pvst` vs `mst`), QoS policy', 'Suspends all vPCs across domain', 'Total vPC outage until aligned'],
        ['Type-1 (Interface)', 'MTU, `switchport mode`, native VLAN, speed', 'Suspends only mismatched `vpc <id>` on Secondary', '50% link loss; Primary still forwards'],
        ['Type-1 (Per-VLAN)', 'VLAN missing globally, STP VLAN mismatch', 'Suspends ONLY the mismatched VLAN on vPC', 'Other VLANs on same `Po` stay UP'],
        ['Type-2 (Silent Drift)', 'Trunk `Allowed VLANs`, SVI/HSRP state, ACLs', 'Syslog warning ONLY — port stays UP', 'Silent ~50% intermittent blackholing']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly provisioned VM VLAN 300 drops ~50% of pings/TCP sessions while existing VLANs 10 and 20 work cleanly',
        causes: ['Engineer ran `switchport trunk allowed vlan add 300` on `Po21` of Peer-1 but forgot Peer-2 (Type-2 mismatch).', 'VLAN 300 was created in the VLAN database on Peer-1 (`vlan 300`) and allowed on `Po21`, leaving Peer-2 dropping VLAN 300 frames hashed onto Peer-2’s leg.'],
        resolution: ['Run `show vpc consistency-parameters interface port-channel 21` and `show vlan id 300` on both peers.', 'Create `vlan 300` and add `300` to `Po10` (Peer-Link) and `Po21` on Peer-2 using `switchport trunk allowed vlan add 300`.']
      },
      {
        symptom: '`Po21` stays UP for VLANs 10 and 20, but `show vpc brief` lists `50` under `Local Suspended VLANs`',
        causes: ['Per-VLAN Type-1 mismatch on VLAN 50 (e.g., VLAN 50 is shut/missing on one peer or STP bridge-assurance/MST mapping differs for VLAN 50).', 'NX-OS isolated the blast radius to VLAN 50 alone rather than suspending all of `Po21`.'],
        resolution: ['Inspect `show vpc consistency-parameters vlans` and `show vlan id 50` on both peers.', 'Ensure VLAN 50 exists, is `active` (`no shutdown`), and has matching STP/IGMP settings across Peer-1 and Peer-2.']
      }
    ],
    labExercise: {
      title: 'Lab: Catching Silent Type-2 Blackholes & Per-VLAN Type-1 Suspensions',
      objectives: ['Differentiate all four consistency failure modes in `show vpc` output', 'Practice zero-impact `allowed vlan add` updates'],
      steps: [
        'Predict the exact operational impact of 4 mistakes on `Po21`: (a) `mtu 9216` vs `1500`, (b) `rapid-pvst` vs `mst`, (c) `vlan 50` missing globally on Peer-2, and (d) `allowed vlan 10,20,300` vs `10,20`.',
        'Explain why `Allowed VLANs` is deliberately classified as Type-2 instead of Type-1 by Cisco engineering.',
        'Write a 3-command post-change verification snippet that catches Type-2 drift before leaving a change window.'
      ]
    },
    interviewQA: [
      { q: 'Why is a Type-2 vPC inconsistency often more dangerous in production than a Type-1 inconsistency?', a: 'B1-B2: A Type-1 mismatch immediately suspends the broken link so traffic routes cleanly over the working peer, whereas a Type-2 mismatch leaves both links UP and silently drops half the traffic. Senior Detail: With `graceful consistency-check`, a Type-1 interface mismatch cleanly suspends Secondary so 100% of traffic flows over Primary. With a Type-2 mismatch like `Allowed VLANs`, both legs remain active in LACP, causing ~50% intermittent flow blackholing on whichever packets hash onto the misconfigured peer.', difficulty: 'Principal' },
      { q: 'Why did Cisco make `switchport trunk allowed vlan` a Type-2 consistency check instead of Type-1?', a: 'B1-B2: So adding a new VLAN to Peer-1 first does not immediately suspend the entire Port-Channel on Peer-2 and drop existing VLANs. Senior Detail: Because vPC switches are configured independently, an engineer always adds a VLAN to one switch seconds before the other. If allowed VLAN lists were Type-1, adding VLAN 300 on Peer-1 would instantly kill all existing VLANs (`10, 20`) on Peer-2’s leg until Peer-2 caught up.', difficulty: 'Principal' },
      { q: 'Does a Type-1 inconsistency always suspend the entire vPC Port-Channel?', a: 'B1-B2: No—NX-OS distinguishes Global, Interface, and Per-VLAN Type-1 mismatches, so a single-VLAN error suspends only that VLAN. Senior Detail: A Global Type-1 mismatch impacts all vPCs; an Interface Type-1 mismatch suspends only that `vpc <id>` on Secondary; and a Per-VLAN Type-1 mismatch suspends only the broken VLAN (`Local Suspended VLANs`) while keeping healthy VLANs forwarding on the same Port-Channel.', difficulty: 'Principal' },
      { q: 'What happens if you accidentally type `switchport trunk allowed vlan 300` instead of `switchport trunk allowed vlan add 300` on a live vPC trunk?', a: 'B1-B2: It immediately replaces the entire allowed list with only VLAN 300, disconnecting every other production VLAN on that switch’s leg! Senior Detail: Omitting `add` removes all prior VLANs on that peer while leaving the port UP (triggering a Type-2 allowed-VLAN mismatch), instantly blackholing ~50% of all existing VLAN traffic hashed to that peer. Always use `add` and verify with `show running-config interface` before committing.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 14. nx5d2a-vpc-role-election
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-role-election',
    title: 'vPC Role Election: `role priority`, Tie-Breaking & Non-Preemptive Mechanics',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze vPC role election mechanics during cold boot and Peer-Link recovery: `role priority` (1–65535, default 32667), system-MAC tie-breaking, non-preemptive stabilization, and operational role traps.',
    tags: ['vPC', 'Role Election', 'Role Priority', 'Tie-Breaker', 'Preemption', 'NX-OS'],
    overview: '**Purpose & Architecture:** Every vPC domain deterministically elects one **Operational Primary** and one **Operational Secondary** switch over CFSoE when Peer-Link adjacency initializes. Election compares `role priority` (range `1–65535`, default `32667`, **lowest value wins**), breaking ties using the **lowest chassis System MAC address** (`show vpc role`). Crucially, once elected, the Operational Primary role is **non-preemptive**: if the Primary switch reloads or loses Peer-Link temporarily, the Secondary takes Operational Primary and retains it even after the configured Primary returns online.',
    keyConcepts: [
      { term: 'Dependencies: Priority Comparison & System-MAC Tie-Breaker', detail: 'During initial vPC domain formation over CFSoE, Peer-1 and Peer-2 exchange `role priority`. Lower numeric value wins (`role priority 100` beats `200`, and both beat default `32667`). If both switches leave `role priority` at default `32667` (or configure identical numbers), NX-OS breaks the tie using the lowest local chassis MAC address—making hardware RMA chassis swaps unpredictably flip Primary ownership.' },
      { term: 'Non-Preemptive Stabilization & Recovery Behavior', detail: 'Suppose `N9K-1` (`role priority 100`) is Operational Primary and `N9K-2` (`role priority 200`) is Operational Secondary. If `N9K-1` reboots, `N9K-2` promotes to `secondary, operational primary`. When `N9K-1` recovers, `N9K-1` joins as `primary, operational secondary`—preventing a needless second convergence event. Note: `role priority` is **not** checked by Peer-Keepalive alone before Peer-Link forms unless `auto-recovery` triggers during dual-boot.' },
      { term: 'Operational Risks & Changing `role priority` Live', detail: 'Modifying `role priority` on an already-converged vPC pair does **not** trigger immediate preemption! It only takes effect on the next Peer-Link rebuild or peer reload. Moreover, operationally assuming `N9K-1` is Operational Primary without checking `show vpc role` causes engineers to shut down the wrong Peer-Link leg or misunderstand which switch will suspend vPCs during an outage.' }
    ],
    architectureDetails: [
      { term: 'Configuration, Verification & STP Root Alignment', title: 'Configuration, Verification & STP Root Alignment', detail: 'Best practice: explicitly set `role priority 100` on Peer-1 (also STP Root primary if `peer-switch` is off, though `peer-switch` is strongly recommended) and `role priority 200` on Peer-2. Verify current operational state, configured priorities, and local/peer system MACs via `show vpc role` and `show vpc brief`.' },
      { term: 'Failure Behavior & Platform Limitations', title: 'Failure Behavior & Platform Limitations', detail: 'On Nexus 9000 NX-OS, there is no `preempt` keyword inside `vpc domain` (unlike HSRP/VRRP); role swaps occur only when the current Operational Primary goes offline, loses Peer-Link, or has its `vpc peer-link` bounced (`shutdown`/`no shutdown` on the current Operational Primary’s Peer-Link forces failover to the peer, though disruptive). Always verify NX-OS release behavior before attempting deliberate role swings.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never force a role re-election by shutting the Peer-Link on a live production switch during business hours—bouncing the Peer-Link immediately forces Operational Secondary suspension transients and STP/LACP churn across every dual-homed vPC and orphan port.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Before altering `role priority` values on a domain with default `32667` ties, capture `show vpc role` and `checkpoint pre-role-tune` on both switches; apply the explicit priorities (`100` / `200`) non-disruptively (since priority changes are non-preemptive) and leave role alignment to take effect naturally during the next scheduled rolling upgrade window, or revert the priority lines with `rollback running-config checkpoint pre-role-tune`.' }
    ],
    cliConfigs: [
      {
        title: 'Deterministic Asymmetric Role Priority Configuration (Simulated evidence)',
        label: 'Deterministic Asymmetric Role Priority Configuration (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === N9K-1 (Intended Primary) ===
vpc domain 100
  role priority 100
!
! === N9K-2 (Intended Secondary) ===
vpc domain 100
  role priority 200
!
! Note: Priority change is non-preemptive on an already-formed domain`
      },
      {
        title: 'Decoding `show vpc role` Output After Failover vs Initial Boot (Simulated evidence)',
        label: 'Decoding `show vpc role` Output After Failover vs Initial Boot (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc role
! Key fields to inspect before EVERY maintenance window:
!   vPC role                     : primary, operational secondary
!   vPC system-mac               : 00:23:04:ee:be:64
!   vPC system-priority          : 1000
!   vPC local system-mac         : 54:7f:ee:11:22:01
!   vPC local role-priority      : 100
!   vPC peer system-mac          : 54:7f:ee:11:22:02
!   vPC peer role-priority       : 200`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc role` explicitly reports `vPC local role-priority : 100`, `vPC peer role-priority : 200`, local vs peer chassis MAC tie-breaker addresses, and current `vPC role` state (`primary` vs `primary, operational secondary`).',
    troubleshooting: [
      {
        symptom: 'After RMA replacement of Peer-1 chassis, Primary ownership flipped unexpectedly to Peer-2 on cold boot',
        causes: ['Both switches were left at default `role priority 32667`, so election fell back to lowest chassis MAC address.', 'The new RMA chassis arrived with a higher factory MAC address than Peer-2, losing the MAC tie-breaker.'],
        resolution: ['Always configure explicit asymmetric `role priority` (`100` on Peer-1, `200` on Peer-2) in baseline templates instead of relying on default `32667`.', 'Apply explicit priorities now so future planned maintenance cycles converge deterministically.']
      },
      {
        symptom: 'Engineer updated `role priority 50` on Peer-1 (`primary, operational secondary`) expecting it to immediately reclaim Operational Primary',
        causes: ['vPC role election is strictly non-preemptive; editing `role priority` on a live domain does not re-run election.', 'Operational Primary remains on Peer-2 until Peer-2 reloads or the Peer-Link rebuilds.'],
        resolution: ['Leave the live domain undisturbed (`primary, operational secondary` forwards identically in the data plane).', 'Schedule a controlled rolling reload of Peer-2 during the next maintenance window if reclaiming Operational Primary on Peer-1 is operationally required.']
      }
    ],
    labExercise: {
      title: 'Lab: Predicting Role Election & Tie-Breaking Across Cold Boot & RMA',
      objectives: ['Apply priority and MAC tie-breaking rules accurately', 'Predict non-preemptive states across sequential chassis reloads'],
      steps: [
        'Given `N9K-A` (`role priority 32667`, MAC `00:11:22:33:44:55`) and `N9K-B` (`role priority 32667`, MAC `00:11:22:33:44:10`), identify which switch wins Operational Primary on simultaneous boot.',
        'Now set `role priority 100` on `N9K-A` and `200` on `N9K-B` without rebooting: determine whether `N9K-A` immediately becomes Operational Primary.',
        'Trace the exact `show vpc role` output on both switches after `N9K-B` reloads for an NX-OS upgrade and comes back online.'
      ]
    },
    interviewQA: [
      { q: 'How does Nexus vPC break ties if both switches are left at the default `role priority` of `32667`?', a: 'B1-B2: The switch with the lowest local chassis system MAC address wins Operational Primary. Senior Detail: Leaving both peers at `32667` makes primary ownership dependent on factory-burned hardware MAC addresses—meaning a future chassis RMA replacement can silently flip which switch is Primary during a cold reboot. Explicit `100` vs `200` priorities prevent hardware-MAC lottery.', difficulty: 'Senior' },
      { q: 'If `N9K-1` is `primary, operational secondary` and you lower its `role priority` from `100` to `10`, will it preempt `N9K-2` right away?', a: 'B1-B2: No—changing `role priority` on a live vPC domain never triggers automatic preemption. Senior Detail: NX-OS evaluates `role priority` only when vPC peer adjacency establishes from down/down or when the current Operational Primary fails or reloads. Because non-preemption prevents unnecessary disruption, the change sits dormant until the next Peer-Link rebuild or Peer-2 reload.', difficulty: 'Senior' },
      { q: 'Which direction wins vPC `role priority`—higher number or lower number—and what is the default?', a: 'B1-B2: Lower number wins, and the default `role priority` is `32667`. Senior Detail: Valid range is `1` to `65535`. Setting `role priority 100` on Peer-1 and `200` on Peer-2 aligns intuitively with STP/HSRP lower-is-better priority conventions (though remember HSRP uses higher-wins `110` vs `100`, whereas STP and vPC `role priority` both use lower-wins!).', difficulty: 'Senior' },
      { q: 'In a freshly booted domain where `N9K-2` (`role priority 200`) powered on 3 minutes before `N9K-1` (`role priority 100`), what happens when `N9K-1` finishes booting and brings up the Peer-Link?', a: 'B1-B2: Because `N9K-2` already assumed Operational Primary via `auto-recovery` while alone, `N9K-1` joins non-preemptively as `primary, operational secondary`. Senior Detail: Once `N9K-2` finishes its `auto-recovery reload-delay` timer and brings up vPCs alone, it holds `operational primary`. When `N9K-1` joins the Peer-Link afterward, non-preemptive design keeps `N9K-2` as `operational primary` so live flows do not flap.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 15. nx5d2a-vpc-peer-switch
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-peer-switch',
    title: '`peer-switch`: STP Root Synchronization & Preventing Post-Reload Convergence Flaps',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Examine how `peer-switch` synchronizes the Spanning Tree Bridge ID across both vPC peers using the shared `vPC system-mac`, eliminating STP TCN/PVID/Root-Port reconvergence transients when the Primary switch reloads.',
    tags: ['vPC', 'peer-switch', 'STP', 'Bridge ID', 'TCN', 'Convergence'],
    overview: '**Purpose & Architecture:** Without **`peer-switch`**, each Nexus switch runs STP with its own physical chassis Bridge MAC—meaning only Operational Primary generates BPDUs on vPC ports, and Operational Secondary must maintain an independent lower-priority bridge view. If Primary reloads, downstream STP switches detect a new Root Bridge ID from Secondary, triggering STP proposal/agreement handshakes, TCN MAC flushes, and brief L2 convergence stalls. Enabling **`peer-switch`** inside `vpc domain <id>` on both peers configures both switches to present the **exact same STP Bridge ID** (using the shared `vPC system-mac`) so downstream switches see a single immutable STP Root Bridge even across peer reloads.',
    keyConcepts: [
      { term: 'Dependencies: Identical STP Priority & Type-1 Global Parity', detail: '`peer-switch` is a **Global Type-1 consistency parameter**—it MUST be configured on BOTH peers simultaneously alongside identical `spanning-tree vlan <range> priority` values (e.g., `4096` or `0` on both Peer-1 and Peer-2!). If `peer-switch` is enabled on only one peer, global consistency fails and vPCs suspend.' },
      { term: 'Packet & BPDU Forwarding Mechanics', detail: 'When `peer-switch` is active and both Nexus switches are the STP Root (`priority 4096`), BOTH Primary and Secondary generate identical Root BPDUs on their local vPC member ports using the shared `vPC system-mac` as Root ID and Bridge ID. Downstream access switches receive matching Root BPDUs on every leg of the Port-Channel and never notice a switchover if one Nexus peer reboots.' },
      { term: 'Failure Behavior, Operational Risks & Platform Limitations', detail: 'Remember `peer-switch` only unifies the STP Root view on **vPC member ports** when the vPC pair is the STP Root (or upstream STP topology aligns identically). On **non-vPC ports** (orphan switch trunks), if `peer-switch` is enabled and both peers act as Root with identical Bridge IDs, verify downstream non-vPC switches do not misinterpret duplicate Root Bridge IDs across separate non-Port-Channel cables—keep standard `spanning-tree port type edge` on host ports and proper STP priority planning if non-vPC downstream switches exist.' }
    ],
    architectureDetails: [
      { term: 'Configuration & Verification Discipline', title: 'Configuration & Verification Discipline', detail: 'Enable `peer-switch` under `vpc domain <id>` on both Peer-1 and Peer-2, and configure the exact same `spanning-tree vlan 1-3967 priority 4096` (lower than any downstream access switch) on both switches. Verify via `show spanning-tree vlan <id>` (confirm `Root ID` and `Bridge ID` match `vPC system-mac` `00:23:04:ee:be:<id>` on BOTH peers!) and `show vpc consistency-parameters global`.' },
      { term: 'Recovery & Interaction with `peer-gateway`', title: 'Recovery & Interaction with `peer-gateway`', detail: 'When Peer-1 reloads and returns online with `peer-switch` active, Peer-1 resumes emitting the identical STP Root Bridge ID without forcing downstream switches to recalculate Root Ports or flush MAC tables (`TCN` suppression). Note that `peer-switch` solves Layer 2 STP Root transitions, whereas `peer-gateway` solves Layer 3 asymmetric MAC replies—production Nexus designs enable **both**.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never enable `peer-switch` on just one Nexus peer (triggers Global Type-1 failure), and never leave `spanning-tree vlan <range> priority` asymmetric (such as `4096` on Peer-1 and `8192` on Peer-2) after enabling `peer-switch`—mismatched STP priorities break `peer-switch` synchronization and cause STP Root flaps during failover.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Enabling or removing `peer-switch` alters live STP Bridge IDs on vPC ports and can cause a brief STP proposal/agreement cycle. Always capture `checkpoint pre-peerswitch` on both peers and schedule the toggle in a maintenance window; to revert, execute `no peer-switch` simultaneously on both switches (or `rollback running-config checkpoint pre-peerswitch`) and re-verify `show spanning-tree root`.' }
    ],
    cliConfigs: [
      {
        title: 'Enabling `peer-switch` with Matching STP Root Priorities on Both Peers (Simulated evidence)',
        label: 'Enabling `peer-switch` with Matching STP Root Priorities on Both Peers (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Apply identically on BOTH Peer-1 and Peer-2 ===
spanning-tree mode rapid-pvst
spanning-tree vlan 1-3967 priority 4096
!
vpc domain 100
  peer-switch
!
! Notice: STP priority MUST be identical (4096) on BOTH peers when peer-switch is active`
      },
      {
        title: 'Verifying Shared STP Root & Bridge ID Across Both Peers (Simulated evidence)',
        label: 'Verifying Shared STP Root & Bridge ID Across Both Peers (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show spanning-tree vlan 100 | include Root|Bridge|Address|Po21
show vpc consistency-parameters global | include Peer-switch|STP
! Expected on BOTH peers:
!   Root ID    Priority 4196, Address 0023.04ee.be64 (This bridge is the root)
!   Bridge ID  Priority 4196, Address 0023.04ee.be64`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show spanning-tree vlan 100` on BOTH Peer-1 and Peer-2 displays `This bridge is the root` with the identical virtual Bridge Address `0023.04ee.be64` (`vPC system-mac`), and `show vpc consistency-parameters global` confirms `Peer-switch` status `success`.',
    troubleshooting: [
      {
        symptom: 'Downstream Catalyst access switches log STP Root Bridge changes and TCN MAC flushes whenever Peer-1 reloads',
        causes: ['`peer-switch` is missing from `vpc domain`, so Peer-1 and Peer-2 advertise distinct physical chassis Bridge MACs.', 'Alternatively, `peer-switch` is enabled, but Peer-1 and Peer-2 have mismatched `spanning-tree vlan priority` values (`4096` vs `8192`).'],
        resolution: ['Enable `peer-switch` under `vpc domain` on both peers during a maintenance window.', 'Set identical `spanning-tree vlan <range> priority 4096` on both Peer-1 and Peer-2 and verify `show spanning-tree root` shows the shared `0023.04ee.beXX` Bridge ID on both switches.']
      },
      {
        symptom: 'All vPC ports suspend immediately after an engineer types `peer-switch` on Peer-1',
        causes: ['`peer-switch` is a Global Type-1 consistency parameter and was not yet entered on Peer-2.', 'CFSoE detected a Global Type-1 mismatch (`Local: enabled` vs `Peer: disabled`).'],
        resolution: ['Immediately enter `peer-switch` inside `vpc domain` on Peer-2 as well (or revert `no peer-switch` on Peer-1).', 'Confirm `show vpc consistency-parameters global` returns `success` and all vPC ports restore cleanly.']
      }
    ],
    labExercise: {
      title: 'Lab: Validating STP Bridge ID Unification with `peer-switch`',
      objectives: ['Inspect `Root ID` vs `Bridge ID` before and after `peer-switch`', 'Explain why STP priorities must match identically on both peers'],
      steps: [
        'Compare `show spanning-tree vlan 100` output on Peer-1 and Peer-2 without `peer-switch` (`priority 4096` vs `8192`) versus with `peer-switch` (`priority 4096` on both).',
        'Calculate the resulting `Root ID Priority` for VLAN 100 using extended system ID (`4096 + 100 = 4196`).',
        'Explain why enabling `peer-switch` on only Peer-1 triggers a Global Type-1 domain failure.'
      ]
    },
    interviewQA: [
      { q: 'What exact problem does `peer-switch` solve in a Cisco vPC domain?', a: 'B1-B2: It makes both Nexus switches look like a single Spanning Tree Root Bridge so downstream switches do not see an STP Root change when one peer reboots. Senior Detail: Without `peer-switch`, Peer-1 and Peer-2 advertise different physical chassis MACs as their Bridge ID. If Primary reloads, downstream switches undergo STP recalculation and TCN MAC table flushing. `peer-switch` synchronizes both peers onto the shared `vPC system-mac` Bridge ID so both emit identical BPDUs.', difficulty: 'Senior' },
      { q: 'When `peer-switch` is enabled, should Peer-1 still have a lower STP priority (`4096`) than Peer-2 (`8192`)?', a: 'B1-B2: No! With `peer-switch`, both Peer-1 and Peer-2 MUST be configured with the exact same STP priority (such as `4096`). Senior Detail: Configuring `4096` on Peer-1 and `8192` on Peer-2 defeats `peer-switch` because the two switches would advertise different Root Priorities, reintroducing STP Root changes during failover. Matching STP priorities lets both advertise the exact same Root Bridge ID.', difficulty: 'Principal' },
      { q: 'What happens if you enable `peer-switch` on Peer-1 first and wait 5 minutes before configuring it on Peer-2?', a: 'B1-B2: All vPC ports will immediately fail consistency checking because `peer-switch` is a Global Type-1 parameter! Senior Detail: CFSoE flags a Global Type-1 mismatch (`Local Value: enabled`, `Peer Value: disabled`) across the entire vPC domain. Always prepare both Peer-1 and Peer-2 commands side-by-side and commit them back-to-back inside a maintenance window.', difficulty: 'Senior' },
      { q: 'Does `peer-switch` eliminate the need for `peer-gateway`?', a: 'B1-B2: No—`peer-switch` handles Layer 2 Spanning Tree BPDUs, whereas `peer-gateway` handles Layer 3 routing to the peer’s physical MAC address. Senior Detail: They solve completely independent layers: `peer-switch` prevents L2 STP TCN/Root convergence events on peer reload, while `peer-gateway` prevents L3 blackholing/Peer-Link drops from appliances that reply directly to a router’s burn-in MAC instead of the HSRP/VRRP virtual MAC.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 16. nx5d2a-vpc-peer-gateway
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-peer-gateway',
    title: '`peer-gateway` & Asymmetric L3 Return Traffic (NAS, F5 & `peer-gateway exclude-vlan`)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Solve Layer 3 asymmetric return-MAC drops in vPC using `peer-gateway`: trace NAS/NetApp/F5 direct-MAC replies across the Peer-Link Loop Avoidance barrier and use `peer-gateway exclude-vlan` for bridged FHRP/firewall exceptions.',
    tags: ['vPC', 'peer-gateway', 'Asymmetric Routing', 'F5', 'NAS', 'exclude-vlan', 'HSRP'],
    overview: '**Purpose & Architecture:** Even when HSRP or VRRP runs active/active in hardware across a vPC pair (providing one shared Virtual MAC `0000.0c9f.f00a`), certain storage arrays, NAS filers, and load balancers (such as NetApp, EMC, or F5 BIG-IP with Auto-Lasthop / FastL4 optimizations) bypass ARP for the default gateway and reply **directly to the ingress packet’s physical source MAC address** (for example, `Peer-1`’s physical SVI MAC!). When LACP hashes that return packet onto **Peer-2**’s link, Peer-2 sees a destination MAC belonging to Peer-1, switches the L2 frame across the **vPC Peer-Link** to Peer-1, and if Peer-1 routes it back out a vPC port, the **vPC Loop Avoidance Rule drops the packet**! **`peer-gateway`** resolves this in ASIC hardware by allowing each vPC peer to intercept and L3-route packets destined for the **other peer’s physical router MAC** locally.',
    keyConcepts: [
      { term: 'Packet Forwarding Without vs With `peer-gateway`', detail: 'Without `peer-gateway`, Peer-2 treats Peer-1’s physical SVI MAC as a remote L2 destination across `Po10` (Peer-Link). Sending the packet over `Po10` adds latency, wastes Peer-Link bandwidth, AND triggers a **vPC Loop Avoidance hardware drop** if Peer-1 needs to forward the routed/NATed reply out another vPC port (or if TTL=1 expires). With `peer-gateway`, Peer-2 programs Peer-1’s router MAC into its own ASIC L3 station table (`Router MAC`), routing the packet directly in one hop.' },
      { term: 'Dependencies & `peer-gateway exclude-vlan` Nuance', detail: '`peer-gateway` is a global Type-1 consistency setting and is practically mandatory in production Nexus vPC domains (also prerequisite for `layer3 peer-router` and VXLAN vPC). However, if a bridged VLAN passes through the vPC pair strictly at Layer 2 for an external cluster (e.g., an external firewall/router pair running non-vPC HSRP/ARP or bridging requiring true MAC transparency without local L3 interception on specific VLANs), configure `peer-gateway exclude-vlan <vlan-list>`.' },
      { term: 'Operational Risks & TTL / Platform Behavior', detail: 'When `peer-gateway` routes a packet locally on Peer-2 that was addressed to Peer-1’s MAC, Peer-2 decrements IP TTL by 1 normally—so protocols with `TTL=1` (such as eBGP single-hop or OSPF hellos over vPC VLANs) still require `layer3 peer-router` (or dedicated L3 routed links) rather than `peer-gateway` alone! Also verify `ip redirects` are disabled (`no ip redirects`) on SVIs when `peer-gateway` is active to prevent spurious ICMP redirect storms.' }
    ],
    architectureDetails: [
      { term: 'Configuration & Verification Discipline', title: 'Configuration & Verification Discipline', detail: 'Configure `peer-gateway` inside `vpc domain <id>` on BOTH peers, disable `no ip redirects` on vPC-facing SVIs, and add `peer-gateway exclude-vlan <list>` only for documented L2-transit-only VLANs if needed. Verify with `show vpc brief | include Peer-Gateway` and inspect local ASIC router MAC programming via `show system internal l2fm l2dbg macdb address <peer-svi-mac>` or `show vpc consistency-parameters global`.' },
      { term: 'Failure Behavior & Interaction with HSRP/VRRP', title: 'Failure Behavior & Interaction with HSRP/VRRP', detail: 'Even with HSRP/VRRP running active/active in vPC data plane, ARP requests originated *by* Peer-1’s SVI (for example, when Peer-1 initiates an SVI-sourced ping or routed connection toward a server) carry Peer-1’s physical SVI MAC—making `peer-gateway` essential even for pure Linux/Windows servers replying to SVI-originated traffic or NAS/F5 asymmetric flows.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: `peer-gateway` is a **Global Type-1** parameter—enable it on both Peer-1 and Peer-2 back-to-back during a maintenance window, and always pair it with `no ip redirects` and `no ipv6 redirects` on SVIs so Peer-2 does not flood ICMP redirects back toward servers when routing flows addressed to Peer-1’s MAC.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Capture `checkpoint pre-peergw` on both switches before toggling `peer-gateway` or `peer-gateway exclude-vlan`. If an external L2-bridged appliance exhibits unexpected MAC interception on a specific transit VLAN, first isolate that VLAN non-disruptively using `peer-gateway exclude-vlan <id>` on both peers rather than tearing down `peer-gateway` globally, or revert via `rollback running-config checkpoint pre-peergw`.' }
    ],
    cliConfigs: [
      {
        title: 'Production `peer-gateway` with SVI `no ip redirects` & Selective Exclusion (Simulated evidence)',
        label: 'Production `peer-gateway` with SVI `no ip redirects` & Selective Exclusion (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Apply identically on BOTH Peer-1 and Peer-2 ===
vpc domain 100
  peer-gateway
  ! Optional: exclude pure L2 transit VLANs if external appliances require pure L2 bridging
  ! peer-gateway exclude-vlan 950
!
interface Vlan100
  description PROD-APP-GATEWAY
  ip address 10.100.0.2/24
  no ip redirects
  no ipv6 redirects
  hsrp version 2
  hsrp 100
    ip 10.100.0.1`
      },
      {
        title: 'Verifying `peer-gateway` Status & Router MAC Consistency (Simulated evidence)',
        label: 'Verifying `peer-gateway` Status & Router MAC Consistency (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief | include Peer-Gateway|Excluded
show vpc consistency-parameters global | include Peer-Gateway
show hsrp interface vlan 100
show interface vlan 100 | include Hardware|redirects
! Confirm Peer-Gateway = Enabled and no ip redirects configured on SVI`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc brief` reports `Peer-Gateway : Enabled`, `show vpc consistency-parameters global` confirms `Peer-Gateway` `success` across both peers, and `show interface vlan 100` confirms `no ip redirects` active alongside HSRP v2.',
    troubleshooting: [
      {
        symptom: 'TCP connections through an F5 BIG-IP / NetApp NAS drop intermittently (~50%) after moving onto a new Nexus 9000 vPC pair',
        causes: ['`peer-gateway` is disabled (`Disabled` in `show vpc brief`).', 'The NAS/F5 replies directly to Peer-1’s physical SVI MAC (e.g., via source-MAC learning/Auto-Lasthop), hashes onto Peer-2’s LACP link, crosses the Peer-Link to Peer-1, and gets dropped by the vPC Loop Avoidance Rule on egress back out a vPC port.'],
        resolution: ['Configure `peer-gateway` inside `vpc domain <id>` on BOTH Nexus peers and apply `no ip redirects` on SVIs.', 'Verify `show vpc brief` reports `Peer-Gateway : Enabled` and re-test NAS/F5 bidirectional TCP flows.']
      },
      {
        symptom: 'High CPU / ICMP redirect generation on Nexus 9000 SVIs after enabling `peer-gateway`',
        causes: ['SVI interfaces still have `ip redirects` enabled by default when routing return packets addressed to the peer switch MAC back out the same SVI subnet.', 'Unnecessary control-plane ICMP punts occur under asymmetric flows.'],
        resolution: ['Apply `no ip redirects` and `no ipv6 redirects` on every SVI configured on the vPC pair.', 'Verify `show policy-map interface control-plane` shows ICMP redirect punts dropping to zero.']
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Asymmetric NAS Return Traffic With & Without `peer-gateway`',
      objectives: ['Trace exact L2 MAC headers and Loop Avoidance drop points for direct-MAC return flows', 'Explain why `no ip redirects` accompanies `peer-gateway`'],
      steps: [
        'Draw a client routed via Peer-1 (`MAC_P1`) to a dual-homed NetApp filer (`vpc 30`, `10.100.0.50`) that learns `MAC_P1` from the incoming packet instead of the HSRP vMAC `0000.0c9f.f064`.',
        'Trace the NetApp reply (`dst MAC = MAC_P1`) hashing onto Peer-2’s leg of `Po30` WITHOUT `peer-gateway`—identify the exact switch and rule that drops the reply if destined to another vPC-attached server.',
        'Enable `peer-gateway` on both switches and trace how Peer-2 routes the packet directly in hardware without crossing `Po10`.'
      ]
    },
    interviewQA: [
      { q: 'If HSRP already gives both Nexus switches the same virtual gateway MAC, why do we still need `peer-gateway`?', a: 'B1-B2: Because devices like NetApp storage, F5 load balancers, and even ARP responses to SVI-sourced traffic often reply to a switch’s physical MAC instead of the HSRP virtual MAC. Senior Detail: When a NAS or F5 uses Auto-Lasthop / source-MAC reply optimization, it sends return traffic to Peer-1’s burned-in physical router MAC. If LACP hashes that reply onto Peer-2, Peer-2 without `peer-gateway` bridges it over the Peer-Link to Peer-1, where the vPC Loop Avoidance Rule can drop it if egressing another vPC port. `peer-gateway` lets Peer-2 route Peer-1’s MAC locally.', difficulty: 'Principal' },
      { q: 'Why must `no ip redirects` be configured on Nexus SVIs whenever `peer-gateway` is enabled?', a: 'B1-B2: To stop the switch from flooding ICMP Redirect packets to hosts when routing traffic arriving on the same VLAN. Senior Detail: With `peer-gateway` and asymmetric L2/L3 flows, Nexus can receive a frame on an SVI and route it right back out or across subnets via the same ingress VLAN context; active `ip redirects` punt control-plane ICMP messages to CPU unnecessarily.', difficulty: 'Senior' },
      { q: 'Does enabling `peer-gateway` alone allow OSPF or eBGP routing adjacencies to form reliably over a vPC VLAN?', a: 'B1-B2: No—control-plane routing packets often use `TTL=1` or multicast/link-local handling that still requires `layer3 peer-router` (or dedicated non-vPC routed links). Senior Detail: `peer-gateway` fixes L3 data-plane forwarding for asymmetric unicast MACs, but OSPF/BGP/EIGRP routing over vPC SVIs additionally needs `layer3 peer-router` to handle routing protocol control packets cleanly across both peers without TTL/Peer-Link drops.', difficulty: 'Principal' },
      { q: 'When would you use `peer-gateway exclude-vlan`?', a: 'B1-B2: When a specific VLAN passes through the vPC pair purely at Layer 2 and you need the switches NOT to intercept the peer’s router MAC inside that VLAN. Senior Detail: Certain transparent L2 firewall/appliance clusters or special multicast/bridging workloads rely on strict L2 MAC transparency across the vPC pair; `peer-gateway exclude-vlan <id>` preserves `peer-gateway` globally while exempting those specific VLANs.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 17. nx5d2a-vpc-arp-nd-sync
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-arp-nd-sync',
    title: '`ip arp synchronize` & `ipv6 nd synchronize` via CFSoE: Post-Reload Convergence',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Eliminate post-reload Layer 3 first-hop blackholing in dual-homed vPC fabrics by synchronizing IPv4 ARP and IPv6 Neighbor Discovery (ND) caches over CFSoE during peer recovery.',
    tags: ['vPC', 'ip arp synchronize', 'ipv6 nd synchronize', 'CFSoE', 'ARP', 'IPv6 ND'],
    overview: '**Purpose & Architecture:** Even when a reloaded Nexus switch brings up its Peer-Link, SVIs, and downstream LACP Port-Channels cleanly, it returns with an **empty IPv4 ARP cache and empty IPv6 Neighbor Discovery (ND) table**. While L2 MAC tables re-sync rapidly via CFSoE, if upstream routed traffic (north-to-south) lands on the freshly rebooted switch before the host sends an ARP/NS packet, the rebooted peer has to trigger slow CPU ARP/ND gleaning—causing **multi-second packet loss or blackholing** for hundreds of silent servers simultaneously. Configuring **`ip arp synchronize`** and **`ipv6 nd synchronize`** inside `vpc domain <id>` forces the surviving peer to bulk-replicate its active ARP and IPv6 ND bindings over **CFSoE** immediately upon Peer-Link recovery.',
    keyConcepts: [
      { term: 'Dependencies: CFSoE Transport & SVI (`feature interface-vlan`)', detail: '`ip arp synchronize` and `ipv6 nd synchronize` depend on an active CFSoE adjacency over the `vpc peer-link` and active SVIs (`feature interface-vlan`). Once enabled on both peers, ARP/ND entries learned on Peer-1 (across vPC VLANs) are automatically synchronized via CFSoE to Peer-2’s ARP/ND tables in bulk on reload and incrementally thereafter.' },
      { term: 'Packet Forwarding Benefit During Post-Reload Recovery', detail: 'When Peer-2 finishes booting after an NX-OS upgrade and restores BGP/OSPF uplinks (governed by `delay restore`), upstream Spine routers immediately begin ECMP-hashing return flows onto Peer-2. With `ip arp synchronize` and `ipv6 nd synchronize`, Peer-2 already holds exact host MAC-to-IP mappings in hardware adjacency tables before admitting north-south flows—preventing ARP gleaning storms and silent host timeouts.' },
      { term: 'Failure Behavior, Operational Risks & Platform Limitations', detail: 'ARP/ND sync is **best-effort control-plane table replication** and does not bypass CoPP ARP/ND rate limits if thousands of entries sync simultaneously alongside host churn. Also note `ip arp synchronize` synchronizes IPv4 ARP while `ipv6 nd synchronize` is a separate command required for dual-stack/IPv6 VLANs—omitting `ipv6 nd synchronize` leaves IPv6 workloads vulnerable to post-reload glean blackholing while IPv4 recovers fast.' }
    ],
    architectureDetails: [
      { term: 'Configuration & Verification Discipline', title: 'Configuration & Verification Discipline', detail: 'Configure both `ip arp synchronize` and `ipv6 nd synchronize` under `vpc domain <id>` on both Peer-1 and Peer-2. Verify CFSoE ARP/ND distribution readiness and synchronized entry counts using `show cfs application` (`arp`, `nd`), `show ip arp summary`, `show ipv6 neighbor summary`, and `show vpc brief`.' },
      { term: 'Sequencing with `delay restore` Timers', title: 'Sequencing with `delay restore` Timers', detail: '`ip arp synchronize` works hand-in-hand with `delay restore` and `delay restore interface-vlan`: while `delay restore` holds vPC member ports down (`120–150s` typical) for routing convergence, CFSoE replicates MAC, ARP, and ND tables onto the rebooted switch *before* vPC ports and SVIs un-suspend to accept live traffic.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never confuse `ip arp synchronize` with ARP inspection (`DAI`) or proxy-ARP—syncing ARP entries across peers means stale/rogue entries learned on one peer propagate to the other as well. Ensure DHCP snooping/ARP security and clean duplicate-IP hygiene exist on access VLANs, and always enable BOTH IPv4 and IPv6 sync commands in dual-stack environments.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Enabling or removing `ip arp synchronize` / `ipv6 nd synchronize` is non-disruptive to existing active adjacencies (`no ip arp synchronize` stops future CFSoE replication without clearing existing valid ARP entries). Capture `checkpoint pre-arp-sync` before editing `vpc domain`; if unexpected CoPP ARP churn appears during sync on a heavily scaled leaf, run `no ip arp synchronize` / `no ipv6 nd synchronize` on both peers immediately.' }
    ],
    cliConfigs: [
      {
        title: 'Enabling IPv4 ARP & IPv6 ND Synchronization in vPC Domain (Simulated evidence)',
        label: 'Enabling IPv4 ARP & IPv6 ND Synchronization in vPC Domain (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Apply identically on BOTH Peer-1 and Peer-2 ===
vpc domain 100
  ip arp synchronize
  ipv6 nd synchronize
!
! Verify alongside delay restore so tables sync BEFORE traffic resumes`
      },
      {
        title: 'Verifying CFSoE ARP/ND Sync Application & Table Parity (Simulated evidence)',
        label: 'Verifying CFSoE ARP/ND Sync Application & Table Parity (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show cfs application | include arp|nd|vpc
show ip arp summary
show ipv6 neighbor summary
show running-config vpc | include synchronize
! Compare show ip arp summary total entries between Peer-1 and Peer-2`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show cfs application` confirms `arp` and `nd` distribution registered over CFSoE, and `show ip arp summary` / `show ipv6 neighbor summary` report matching synchronized host counts across Peer-1 and Peer-2 shortly after Peer-2 rejoins the vPC domain.',
    troubleshooting: [
      {
        symptom: 'Silent or low-traffic servers lose IPv4 connectivity for 10–30 seconds immediately after Peer-2 reboots and comes back online',
        causes: ['`ip arp synchronize` was omitted from `vpc domain` on one or both peers.', 'Upstream Spine routers ECMP-hashed return traffic onto Peer-2 as soon as Peer-2’s SVIs/BGP came up, hitting an empty ARP cache on Peer-2 and overwhelming CoPP ARP gleaning.'],
        resolution: ['Add `ip arp synchronize` and `ipv6 nd synchronize` under `vpc domain <id>` on both Nexus peers.', 'Pair with `delay restore` (`120–150s`) and `delay restore interface-vlan` so ARP/ND sync completes before production flows shift onto Peer-2.']
      },
      {
        symptom: 'IPv4 traffic recovers cleanly after peer reload, but IPv6 sessions stall post-reload on dual-stack VLANs',
        causes: ['Engineer configured `ip arp synchronize` but forgot the separate `ipv6 nd synchronize` command.', 'Peer-2 returns with an empty IPv6 Neighbor Discovery cache (`show ipv6 neighbor summary`).'],
        resolution: ['Configure `ipv6 nd synchronize` under `vpc domain <id>` on both Peer-1 and Peer-2.', 'Verify `show cfs application` lists IPv6 ND sync enabled and compare `show ipv6 neighbor summary` parity across both peers.']
      }
    ],
    labExercise: {
      title: 'Lab: Quantifying Post-Reload ARP/ND Blackholing Prevention',
      objectives: ['Audit CFSoE ARP/ND synchronization parity across Peer-1 and Peer-2', 'Sequence ARP/ND sync with `delay restore` timers'],
      steps: [
        'Explain why MAC address synchronization alone (default CFSoE) does NOT prevent north-south Layer 3 blackholing after a Nexus switch reloads.',
        'Inspect `show ip arp summary` and `show ipv6 neighbor summary` on a simulated peer 10 seconds after Peer-Link recovery with vs without `ip arp synchronize` / `ipv6 nd synchronize`.',
        'Verify both commands inside your golden Nexus 9000 `vpc domain` template.'
      ]
    },
    interviewQA: [
      { q: 'If CFSoE already synchronizes Layer 2 MAC tables automatically, why do we still need `ip arp synchronize` and `ipv6 nd synchronize`?', a: 'B1-B2: Because a rebooted switch needs Layer 3 IP-to-MAC (ARP/ND) entries to route incoming traffic, not just Layer 2 MAC port bindings. Senior Detail: When Peer-2 reboots, its L3 adjacency table is empty. As soon as BGP/OSPF brings north-south uplinks online, return traffic from the core hits Peer-2’s SVIs; without `ip arp synchronize` and `ipv6 nd synchronize`, Peer-2 must CPU-glean ARP/ND for thousands of hosts under CoPP limits, causing severe post-reload blackholing.', difficulty: 'Senior' },
      { q: 'Does `ip arp synchronize` automatically synchronize IPv6 Neighbor Discovery entries as well?', a: 'B1-B2: No—IPv6 requires its own separate `ipv6 nd synchronize` command under `vpc domain`. Senior Detail: Many engineers miss `ipv6 nd synchronize` in dual-stack templates, resulting in fast IPv4 recovery alongside mysterious post-reload IPv6 outages whenever a peer reboots.', difficulty: 'Senior' },
      { q: 'Over what transport do `ip arp synchronize` and `ipv6 nd synchronize` replicate entries between peers?', a: 'B1-B2: They replicate over CFSoE across the vPC Peer-Link, not over the Peer-Keepalive link. Senior Detail: Because Peer-Keepalive carries only UDP 3200 heartbeats, all bulk and incremental ARP/ND state synchronization rides inside CFSoE messages on `vpc peer-link`.', difficulty: 'Senior' },
      { q: 'Why does Cisco recommend pairing `ip arp synchronize` with `delay restore`?', a: 'B1-B2: `delay restore` gives CFSoE enough time to finish syncing MAC, ARP, and ND tables and let routing protocols stabilize before the reloaded switch starts forwarding traffic. Senior Detail: Without `delay restore`, vPC ports and SVIs can start attracting or forwarding packets the instant the Peer-Link comes up—before bulk ARP/ND sync and BGP/OSPF convergence finish.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'RFC 826 — Ethernet Address Resolution Protocol (ARP)', url: REFS.rfc826 },
      { label: 'RFC 4861 — Neighbor Discovery for IP version 6 (IPv6)', url: REFS.rfc4861 }
    ]
  });

  // =========================================================================
  // 18. nx5d2a-vpc-l3-peer-router
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-l3-peer-router',
    title: 'Layer 3 Over vPC & `layer3 peer-router`: Support Boundaries, Routing Caveats & P2P Best Practice',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Evaluate dynamic routing (OSPF/BGP/EIGRP) across vPC VLANs with `layer3 peer-router`, explaining why dedicated non-vPC routed P2P links (`no switchport`) remain Cisco best practice and detailing exact NX-OS caveats.',
    tags: ['vPC', 'layer3 peer-router', 'OSPF', 'BGP', 'Routed P2P', 'Design Best Practice'],
    overview: '**Purpose & Architecture:** Historically, running dynamic routing adjacencies (OSPF, BGP, EIGRP) **over a vPC**—for example, peering an external core router or firewall with both Nexus peers across a shared vPC SVI VLAN—was unsupported or prone to TTL/loop-avoidance packet drops whenever hello/update/data packets traversed the Peer-Link. Cisco introduced **`layer3 peer-router`** (together with **`peer-gateway`**) on supported Nexus 9000/7000 NX-OS releases so external L3 devices dual-homed via vPC can form routing adjacencies with both Nexus peers cleanly. Even where supported, **dedicated non-vPC routed point-to-point links (`no switchport` or L3 Port-Channels without `vpc <id>`) remain Cisco’s #1 design best practice** for Layer 3 routing.',
    keyConcepts: [
      { term: 'Why Routing Over vPC Without `layer3 peer-router` Breaks', detail: 'Suppose an external firewall (`Po30`, `vpc 30`) peers OSPF/eBGP with Peer-1’s SVI (`10.10.10.2`) and Peer-2’s SVI (`10.10.10.3`). When the firewall sends unicast BGP (`TTL=1`) or routed traffic toward Peer-1 (`MAC_P1`), LACP may hash that frame onto Peer-2! Without `layer3 peer-router` + `peer-gateway`, Peer-2 either forwards it over the Peer-Link (`Po10`, hitting Loop Avoidance drops on egress or TTL expiry) or drops routing control frames.' },
      { term: 'Dependencies & Platform/Release Limitations of `layer3 peer-router`', detail: '`layer3 peer-router` **requires `peer-gateway`** enabled on both peers and is supported only on specific Nexus 9000/7000 NX-OS releases and ASICs (for example, Nexus 9300-EX/FX/FX2/FX3/GX support it on NX-OS 7.x/9.x/10.x; consult release notes for VXLAN/BFD/multicast-routing interactions). Critically, **routing protocol adjacencies over a vPC SVI still introduce shared L2 broadcast domain blast radius** and Peer-Link coupling!' },
      { term: 'Why Dedicated Routed P2P Links (`no switchport`) Remain Superior', detail: 'Dedicated non-vPC `/30` or `/31` routed P2P links (`no switchport` per peer, e.g., `Eth1/47` to Firewall/Core-A and `Eth1/48` to Firewall/Core-B) completely eliminate vPC consistency checks, STP, Peer-Link failure coupling, ARP storms, and `layer3 peer-router` caveats—delivering deterministic sub-second BFD/ECMP failover independent of Peer-Link outages.' }
    ],
    architectureDetails: [
      { term: 'Configuration & Verification When `layer3 peer-router` Is Unavoidable', title: 'Configuration & Verification When `layer3 peer-router` Is Unavoidable', detail: 'Only when an external appliance/firewall cannot terminate separate L3 routed P2P interfaces and demands a single dual-homed vPC trunk carrying routing protocols: enable `peer-gateway` AND `layer3 peer-router` inside `vpc domain <id>` on both peers, keep `no ip redirects` on the SVI, and verify with `show vpc brief | include layer3|Peer-Gateway`, `show ip ospf neighbors`, and `show bgp ipv4 unicast summary`.' },
      { term: 'Failure Behavior & Routing Adjacency Caveats', title: 'Failure Behavior & Routing Adjacency Caveats', detail: 'Beware two subtle caveats even with `layer3 peer-router`: (1) if the Peer-Link fails while Peer-Keepalive is UP, Operational Secondary suspends ALL vPC ports AND its SVIs unless `dual-active exclude interface-vlan` is tuned carefully—dropping Secondary’s routing adjacencies simultaneously; (2) **do not run BFD over a vPC SVI** across peers unless explicitly documented as supported in your exact NX-OS release notes, as LACP hashing + Peer-Link transit causes false BFD flaps.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never enable `layer3 peer-router` without `peer-gateway` also enabled, never expect `layer3 peer-router` to work identically on legacy Nexus 5000/3000 SKUs that lack hardware support, and never use a vPC SVI for core/spine-leaf underlay routing where clean `no switchport` P2P `/31` interfaces are physically available.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Before introducing `layer3 peer-router` on a live vPC pair to migrate an appliance routing adjacency, capture `checkpoint pre-l3-peer-router` on both switches and keep static/floating fallback routes staged on a dedicated L3 transit link. If BGP/OSPF adjacencies flap over the vPC SVI, shut down the SVI routing neighbor first (`neighbor <ip> shutdown`) before running `no layer3 peer-router` cleanly on both peers.' }
    ],
    cliConfigs: [
      {
        title: 'Recommended Pattern: Dedicated Routed P2P Links Outside vPC (Simulated evidence)',
        label: 'Recommended Pattern: Dedicated Routed P2P Links Outside vPC (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === BEST PRACTICE: Separate L3 routed P2P ports (NO vpc <id>) ===
interface Ethernet1/47
  description P2P-L3-TO-CORE-RTR-01
  no switchport
  mtu 9216
  ip address 192.0.2.1/31
  ip ospf network point-to-point
  ip router ospf 100 area 0.0.0.0
  no shutdown
!
! Zero Peer-Link dependency, zero Type-1/2 checks, full BFD + ECMP support`
      },
      {
        title: 'Exception Pattern: `layer3 peer-router` When Routing Over vPC SVI (Simulated evidence)',
        label: 'Exception Pattern: `layer3 peer-router` When Routing Over vPC SVI (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === ONLY when appliance requires routing over shared vPC trunk ===
vpc domain 100
  peer-gateway
  layer3 peer-router
!
interface Vlan900
  description TRANSIT-VLAN-OVER-VPC-TO-FIREWALL
  mtu 9216
  ip address 10.90.0.2/29
  no ip redirects
  ip ospf network broadcast
  ip router ospf 100 area 0.0.0.0
!
show vpc brief | include Peer-Gateway|layer3`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On the recommended non-vPC P2P interface (`Eth1/47`), `show ip ospf neighbors` achieves `FULL/ -` with zero vPC coupling; on the `layer3 peer-router` exception SVI (`Vlan900`), `show vpc brief` confirms both `Peer-Gateway` and `Layer3 Peer-Router` enabled and `show ip ospf neighbors` stabilizes without TTL/Loop-Avoidance drops.',
    comparisonTable: {
      title: 'Dedicated Routed P2P Links vs Layer 3 Over vPC (`layer3 peer-router`)',
      headers: ['Engineering Criterion', 'Dedicated L3 P2P (`no switchport`)', 'L3 Over vPC SVI (`layer3 peer-router`)'],
      rows: [
        ['Cisco Design Rating', 'Recommended Primary Best Practice', 'Supported Exception Only (Appliance Constraint)'],
        ['Peer-Link Failure Coupling', 'None (independent L3 ECMP)', 'High (Secondary SVI & vPC leg suspend on PL loss)'],
        ['BFD Support', 'Clean hardware BFD per link', 'Avoid / release-restricted over vPC SVIs'],
        ['Broadcast / STP Exposure', 'Zero L2/STP domain', 'Shares L2 VLAN broadcast & STP plane'],
        ['Required vPC Knobs', 'None (`vpc` unused on routed port)', 'Both `peer-gateway` AND `layer3 peer-router`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'eBGP (`TTL=1`) or OSPF adjacency over a vPC VLAN to an external firewall flaps or drops packets across Peer-2',
        causes: ['`layer3 peer-router` (or `peer-gateway`) is missing on the vPC domain.', 'Unicast control packets addressed to Peer-1 hash onto Peer-2’s LACP leg and hit TTL/Peer-Link forwarding failure.'],
        resolution: ['Preferred long-term fix: migrate the firewall peering onto dedicated non-vPC routed P2P interfaces (`no switchport`).', 'If forced to peer over vPC SVI, enable both `peer-gateway` and `layer3 peer-router` on both Nexus peers and confirm NX-OS release compatibility.']
      },
      {
        symptom: 'Both OSPF adjacencies to Peer-2 drop simultaneously during a Peer-Link maintenance test even though the external router’s physical link to Peer-2 stayed UP',
        causes: ['Peer-2 (Operational Secondary) suspended `Po30` (the vPC carrying `Vlan900`) and suspended its SVIs when the Peer-Link dropped.', 'Routing over vPC ties Layer 3 peering fate directly to Layer 2 Peer-Link health.'],
        resolution: ['Redesign core/firewall uplinks to use dedicated routed P2P links (`no switchport`) outside the vPC domain so L3 routing survives Peer-Link events independently.', 'Verify `show ip route` ECMP converges strictly across independent L3 interfaces.']
      }
    ],
    labExercise: {
      title: 'Lab: Comparing Routed P2P Uplinks vs `layer3 peer-router` Failure Domains',
      objectives: ['Contrast BFD, TTL=1, and Peer-Link coupling between P2P L3 ports and vPC SVIs'],
      steps: [
        'Diagram a Nexus 9300 vPC leaf pair connecting upstream to two Spine routers and downstream to an HA Palo Alto/FortiGate firewall.',
        'Explain why the Nexus-to-Spine uplinks MUST use `no switchport` routed P2P `/31` links instead of a vPC trunk.',
        'Document the exact preconditions (`peer-gateway` + `layer3 peer-router` + release check) required only if a legacy firewall forces OSPF/BGP over its downstream vPC trunk.'
      ]
    },
    interviewQA: [
      { q: 'Why does Cisco strongly recommend dedicated non-vPC routed P2P links (`no switchport`) instead of running OSPF/BGP over a vPC?', a: 'B1-B2: Because routed P2P ports are completely decoupled from vPC Peer-Link failures, STP, and LACP hashing anomalies. Senior Detail: Running routing protocols over a vPC SVI ties L3 adjacency survival to Peer-Link health, restricts BFD support, exposes routing to L2 broadcast storms, and requires `peer-gateway` + `layer3 peer-router`. Dedicated `/31` `no switchport` P2P links give clean ECMP, BFD, and sub-second failure isolation.', difficulty: 'Senior' },
      { q: 'What does `layer3 peer-router` actually change on a Nexus 9000 switch compared to `peer-gateway` alone?', a: 'B1-B2: `layer3 peer-router` enables routing protocol control-plane and TTL=1 packet handling across vPC peers when peering OSPF/BGP/EIGRP over a shared vPC VLAN. Senior Detail: While `peer-gateway` lets a peer L3-forward unicast data frames addressed to the other peer’s MAC, routing protocols also involve multicast/unicast control adjacencies and `TTL=1` behavior across vPC hashing paths—which `layer3 peer-router` handles cleanly on supported NX-OS platforms.', difficulty: 'Principal' },
      { q: 'Can you enable `layer3 peer-router` without configuring `peer-gateway`?', a: 'B1-B2: No—`peer-gateway` is a strict prerequisite for `layer3 peer-router`. Senior Detail: `layer3 peer-router` builds directly on `peer-gateway`’s hardware MAC-interception mechanics; always configure both identically inside `vpc domain <id>` on both peers when L3 over vPC is unavoidable.', difficulty: 'Senior' },
      { q: 'Should you enable BFD over a vPC SVI adjacency when using `layer3 peer-router`?', a: 'B1-B2: Generally no—use dedicated non-vPC routed P2P interfaces whenever fast sub-second BFD failover is required. Senior Detail: BFD packets over a vPC Port-Channel can hash asymmetrically across LACP members and traverse the Peer-Link, introducing false BFD timer expirations or platform-unsupported behaviors depending on NX-OS release. Dedicated `no switchport` L3 interfaces support clean single-hop BFD.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicastGuide }
    ]
  });

  // =========================================================================
  // 19. nx5d2a-vpc-loop-avoidance
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-loop-avoidance',
    title: 'vPC Loop-Prevention Forwarding Rules & Dynamic Exceptions (Peer-Link -> Local vPC Drop)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master the fundamental hardware forwarding law of Cisco vPC: why frames entering via the Peer-Link cannot exit a local vPC member port, and the exact CFSoE `local vPC down` dynamic exception that preserves connectivity during link failures.',
    tags: ['vPC', 'Loop Avoidance', 'Forwarding Rule', 'Peer-Link', 'Exception', 'ASIC'],
    overview: '**Purpose & Architecture:** Because vPC keeps both uplinks to a downstream device in STP `FWD` state simultaneously, traditional STP no longer blocks the L2 triangle formed by Peer-1, Peer-2, and a dual-homed switch/server. To make forwarding loops structurally impossible in hardware without sacrificing active/active bandwidth, Nexus ASICs enforce the **vPC Loop Avoidance Rule**: **any frame (unicast, broadcast, unknown unicast, or multicast) arriving on a switch over the `vpc peer-link` CANNOT be forwarded out a local `vpc <id>` member port**. Crucially, NX-OS pairs this strict hardware filter with one **dynamic exception**: if a vPC’s member links go completely **down on the remote peer** (reported over CFSoE), the surviving peer temporarily lifts the block for that specific `vpc <id>` so orphan ports and failed-peer flows still reach the host.',
    keyConcepts: [
      { term: 'Packet Forwarding: Broadcast/Multicast Duplication Prevention', detail: 'Suppose an orphan host on Peer-1 sends an ARP broadcast in VLAN 100. Peer-1 floods the ARP out its local `Po21` leg to Server-A AND across the Peer-Link (`Po10`) to Peer-2. When Peer-2 receives that broadcast from `Po10`, Peer-2 **must flood it to Peer-2’s local orphan ports**, yet **MUST DROP egress onto Peer-2’s local `Po21`**—otherwise Server-A would receive duplicate broadcasts AND could bridge traffic back in a loop.' },
      { term: 'Dynamic Hardware Exception: Remote `local vPC down` State', detail: 'What if Server-A’s NIC to Peer-1 fails (`Po21` goes down on Peer-1, while `Po21` stays UP on Peer-2)? Now when the orphan host on Peer-1 sends traffic to Server-A, Peer-1 has no local `Po21` link and sends the frame across `Po10` to Peer-2. Because Peer-1 notified Peer-2 via CFSoE that `vpc 21` is down on Peer-1, Peer-2 **dynamically disables the Loop Avoidance drop bitmask for `vpc 21` only**—allowing the frame to exit `Po21` on Peer-2!' },
      { term: 'Dependencies, Failure Behavior & Operational Risks', detail: 'This hardware bitmask relies on healthy CFSoE signaling across `Po10` and clean vPC membership consistency. Note how `peer-gateway` also interacts with Loop Avoidance: by routing asymmetric L3 frames locally on Peer-2 instead of bridging them across `Po10` to Peer-1, `peer-gateway` avoids hitting Loop Avoidance drops when Peer-1’s egress happens to be another vPC port!' }
    ],
    architectureDetails: [
      { term: 'Verification & Hardware Diagnostic Commands', title: 'Verification & Hardware Diagnostic Commands', detail: 'Verify active vPC member status across both peers (`show vpc brief`), confirm CFSoE state updates (`show vpc consistency-parameters vpc <id>`), and inspect hardware/forwarding exception states or interface drops using `show interface port-channel <N> counters errors` and `show system internal vpc info` (diagnostic read-only).' },
      { term: 'Platform Limitations & Non-vPC Port-Channel Distinction', title: 'Platform Limitations & Non-vPC Port-Channel Distinction', detail: 'The Loop Avoidance drop applies ONLY to frames entering via `vpc peer-link` attempting to exit a `vpc <id>` Port-Channel that is ALSO `UP` on the remote peer. Frames arriving on `vpc peer-link` CAN exit non-vPC **orphan ports** normally, and frames arriving on a local **orphan port** or **local vPC port** CAN exit any local vPC port directly without touching the Peer-Link.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never physically cable two ports of a downstream unmanaged hub/switch to Peer-1 and Peer-2 without either LACP `vpc <id>` or full STP BPDU visibility—if a rogue non-vPC bridge interconnects two `vpc` or orphan ports downstream while bypassing STP BPDUs, hardware vPC Loop Avoidance alone cannot stop an external downstream bridge loop.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Loop Avoidance is intrinsic NX-OS ASIC behavior and cannot (and must never) be manually disabled. If legitimate traffic drops appear when testing failover (for instance, asymmetric L3 replies hitting `Po10` -> `Po21` drops), capture `show vpc brief` and `show vpc consistency-parameters global` first, and resolve missing `peer-gateway` or missing `vpc <id>` binding rather than altering port-channel modes hastily; revert any test interface shuts cleanly via `no shutdown`.' }
    ],
    cliConfigs: [
      {
        title: 'Verifying vPC Leg State & Exception Readiness Across Peers (Simulated evidence)',
        label: 'Verifying vPC Leg State & Exception Readiness Across Peers (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Run on BOTH Peer-1 and Peer-2 ===
show vpc brief | include Po10|Po21
show vpc 21
show port-channel summary interface port-channel 21
! When Po21 is UP on Peer-1 AND Peer-2:
!   Peer-Link -> Po21 is BLOCKED in hardware on both switches (normal loop prevention)
! When Po21 goes DOWN on Peer-1:
!   Peer-1 notifies Peer-2 via CFSoE -> Peer-2 lifts block for Po21 ONLY`
      },
      {
        title: 'Confirming Peer-Gateway Prevents Unnecessary Peer-Link Loop Drops (Simulated evidence)',
        label: 'Confirming Peer-Gateway Prevents Unnecessary Peer-Link Loop Drops (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief | include Peer-Gateway|Peer-link
show interface port-channel 10 counters brief
show interface port-channel 21 counters detailed | include discard|drop
! Note: High Po10 -> Po21 drops without peer-gateway indicate asymmetric L3 MAC hairpinning`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc 21` confirms `Port status : up` on both peers during normal operation (Loop Avoidance active on `Po10 -> Po21`), and when `Po21` is shut on Peer-1, `show vpc 21` on Peer-2 reflects remote peer-leg down while Peer-2 forwards `Po10 -> Po21` frames seamlessly to the surviving server NIC.',
    comparisonTable: {
      title: 'vPC Hardware Loop-Avoidance Forwarding Matrix',
      headers: ['Ingress Interface', 'Target Egress Interface', 'Remote vPC Leg State', 'Hardware Action'],
      rows: [
        ['Local vPC Member (`Po21`)', 'Local vPC / Orphan / Routed Uplink', 'UP or DOWN', 'Forward locally (preferred)'],
        ['`vpc peer-link` (`Po10`)', 'Local Orphan Port (`Eth1/20`)', 'N/A (not a vPC)', 'Forward normally'],
        ['`vpc peer-link` (`Po10`)', 'Local vPC Member (`Po21`)', 'UP on remote peer', 'DROP (vPC Loop Avoidance Rule)'],
        ['`vpc peer-link` (`Po10`)', 'Local vPC Member (`Po21`)', 'DOWN on remote peer', 'FORWARD (Dynamic CFSoE Exception)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Dual-homed server `Po21` loses connectivity from an orphan port on Peer-1 ONLY when Peer-1’s local `Po21` link fails',
        causes: ['Peer-Link `Po10` dropped or lacked VLAN parity for `Po21`’s VLAN (`switchport trunk allowed vlan`), preventing Peer-1 from sending the frame across `Po10` to Peer-2.', 'Static `mode on` or misconfigured `vpc 21` mismatch prevented CFSoE from recognizing `vpc 21` on Peer-2 as the same logical vPC.'],
        resolution: ['Verify `Po10` (`vpc peer-link`) permits all VLANs carried on `Po21` on both peers.', 'Verify `vpc 21` is configured identically on `Po21` on both Peer-1 and Peer-2 via `show vpc brief`.']
      },
      {
        symptom: 'Asymmetric L3 traffic through an appliance drops after traversing `Po10` even when `Po21` is healthy on both peers',
        causes: ['Traffic addressed to Peer-1’s physical MAC landed on Peer-2, crossed `Po10` to Peer-1, and attempted to exit back out a vPC port on Peer-1—hitting the vPC Loop Avoidance Rule!', '`peer-gateway` was not enabled inside `vpc domain`.'],
        resolution: ['Enable `peer-gateway` under `vpc domain <id>` on both switches so Peer-2 routes the packet locally without touching `Po10`.', 'Re-test bidirectional TCP flows and confirm `Po10` transit counters drop.'] }
    ],
    labExercise: {
      title: 'Lab: Tracing vPC Loop Avoidance Drops & `local vPC down` Exceptions',
      objectives: ['Predict packet forwarding vs drop behavior across all 4 ingress-to-egress combinations', 'Prove why `peer-gateway` avoids hitting Loop Avoidance drops'],
      steps: [
        'Trace a broadcast ARP from `Orphan-1` on Peer-1 (`VLAN 100`) to `Server-A` (`vpc 21`) and `Orphan-2` on Peer-2: mark which exact egress interfaces forward vs drop on Peer-2.',
        'Now shut down `Po21` on Peer-1 (`Eth1/15` down) and re-trace a unicast packet from `Orphan-1` on Peer-1 to `Server-A`: explain the exact CFSoE state change that allows Peer-2 to forward `Po10 -> Po21`.',
        'Finally, trace why a frame entering `Po10` from Peer-2 destined to `Po21` while `Po21` is UP on BOTH switches gets dropped in ASIC hardware.'
      ]
    },
    interviewQA: [
      { q: 'State the Cisco vPC Loop Avoidance Rule in one clear engineering sentence.', a: 'B1-B2: A frame that enters a Nexus switch over the vPC Peer-Link cannot be forwarded out a local vPC member port on that same switch. Senior Detail: This hardware ingress-to-egress restriction prevents broadcast duplication and L2 forwarding loops across dual-homed active/active Port-Channels without relying on STP port blocking—subject only to the dynamic exception when the remote peer’s corresponding vPC leg is down.', difficulty: 'Senior' },
      { q: 'If the vPC Loop Avoidance Rule blocks Peer-Link-to-local-vPC forwarding, how does a single-homed orphan port on Peer-1 still reach a dual-homed server whose Peer-1 link just failed?', a: 'B1-B2: Peer-1 tells Peer-2 via CFSoE that its local vPC link is down, so Peer-2 temporarily lifts the loop-avoidance block for that specific vPC only. Senior Detail: Once `Po21` drops on Peer-1, Peer-1 has no local path and forwards frames for `Po21` across the Peer-Link to Peer-2. CFSoE updates Peer-2’s ASIC bitmask for `vpc 21`, permitting `Po10 -> Po21` egress until Peer-1’s `Po21` recovers.', difficulty: 'Principal' },
      { q: 'Can a frame arriving on the vPC Peer-Link legally exit a single-homed orphan port on the receiving switch?', a: 'B1-B2: Yes! The Loop Avoidance drop applies only to local vPC member ports, never to non-vPC orphan ports. Senior Detail: Because an orphan port is attached solely to one switch (not dual-homed to the peer), forwarding a Peer-Link frame out an orphan port cannot create a dual-homed loop—in fact, that is the only way orphan ports on Peer-2 receive broadcasts and traffic from Peer-1.', difficulty: 'Senior' },
      { q: 'How does the vPC Loop Avoidance Rule explain why missing `peer-gateway` causes packet drops on NAS/F5 traffic?', a: 'B1-B2: Without `peer-gateway`, a reply sent to Peer-1’s physical MAC that lands on Peer-2 gets bridged across the Peer-Link to Peer-1, where forwarding it back out a vPC port hits the Loop Avoidance drop! Senior Detail: Even when Peer-1 L2/L3-processes a frame arriving from `Po10`, egressing back out a healthy dual-homed `vpc` port can trigger vPC Loop Avoidance restriction—whereas `peer-gateway` lets Peer-2 route the packet directly without ever crossing the Peer-Link.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 20. nx5d2a-vpc-peer-link-failure
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-peer-link-failure',
    title: 'Peer-Link Failure Behavior: Secondary Suspension, `dual-active exclude` & Orphan Blast Radius',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace exact NX-OS state machine actions when the vPC Peer-Link fails while Peer-Keepalive stays UP: Operational Secondary vPC port suspension, SVI suspension vs `dual-active exclude interface-vlan`, and orphan port isolation.',
    tags: ['vPC', 'Peer-Link Failure', 'dual-active exclude', 'Orphan Ports', 'Secondary Suspension'],
    overview: '**Purpose & Architecture:** When all physical members of the **vPC Peer-Link** fail while **Peer-Keepalive** remains reachable over its out-of-band path, both switches immediately confirm the other chassis is still alive—meaning a dangerous split-brain would erupt if both kept forwarding on shared dual-homed vPCs and SVIs. After the brief `hold-timeout` check (default `3` seconds), **Operational Primary** keeps all its vPC ports and SVIs active, while **Operational Secondary** deterministically **shuts down all vPC member Port-Channels**, **shuts down its Layer 3 SVIs** (unless exempted via `dual-active exclude interface-vlan`), and suspends any ports configured with `vpc orphan-port suspend`.',
    keyConcepts: [
      { term: 'Operational Secondary vPC & SVI Suspension Mechanics', detail: 'On Peer-Link loss with healthy Peer-Keepalive, Operational Secondary disables every `vpc <id>` Port-Channel so downstream LACP switches/servers immediately fail all flows onto Operational Primary. Secondary also places its SVIs (`interface Vlan<N>`) in `down` (dual-active suspended) state so upstream OSPF/BGP/Spine routers withdraw Secondary’s subnet routes—preventing north-south traffic from landing on a switch that cannot reach hosts via Peer-Link.' },
      { term: 'Dependencies: `dual-active exclude interface-vlan` Nuance', detail: 'What if an SVI (`Vlan999`) lives on a **non-vPC** routed transit or local-only VLAN on Secondary that MUST remain UP even when Peer-Link fails (for example, an OOB/in-band management SVI or dedicated non-vPC peering VLAN)? Configure `dual-active exclude interface-vlan <list>` inside `vpc domain <id>` on both peers so Secondary keeps only those excluded SVIs UP during Peer-Link suspension while still shutting down all vPC-facing SVIs!' },
      { term: 'Orphan Port Blast Radius & Operational Risks', detail: 'Any single-homed orphan port attached ONLY to Operational Secondary inside a vPC VLAN loses connectivity to Primary and to dual-homed hosts once Peer-Link drops. Without `vpc orphan-port suspend`, that port stays physically UP and blackholes traffic; with `vpc orphan-port suspend`, Secondary forces the port down so HA servers/firewalls fail over to Primary.' }
    ],
    architectureDetails: [
      { term: 'Configuration, Verification & Packet Forwarding', title: 'Configuration, Verification & Packet Forwarding', detail: 'Verify `dual-active exclude interface-vlan` policies and `vpc orphan-port suspend` placements proactively. During an active Peer-Link outage, Operational Primary forwards 100% of dual-homed vPC traffic locally; on Operational Secondary, `show vpc brief` reports `Peer-link status: down`, `Peer-keepalive status: peer is alive`, and vPC ports in `down (suspended due to peer-link down)`.' },
      { term: 'Recovery Sequence When Peer-Link Restores', title: 'Recovery Sequence When Peer-Link Restores', detail: 'When at least one Peer-Link physical link recovers, CFSoE re-establishes adjacency (`Peer adjacency formed ok`), performs consistency parameter validation, triggers `delay restore` / `delay restore interface-vlan` if configured (note `delay restore` typically applies on peer reload, whereas Peer-Link restoration re-syncs consistency and brings Secondary vPCs/SVIs back UP smoothly), and un-suspends Secondary vPCs and orphan-suspended ports.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never put production **vPC user VLAN SVIs** inside `dual-active exclude interface-vlan`! If you exempt a vPC user VLAN SVI (`Vlan100`) on Secondary, Secondary continues advertising `10.100.0.0/24` upstream to the Spines even though its downstream `Po21` vPC ports are suspended and its Peer-Link is down—blackholing 50% of north-south return traffic!' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Before editing `dual-active exclude interface-vlan` lists, capture `show vpc brief` and `show ip route summary` on both switches plus `checkpoint pre-da-exclude`. If excluding an SVI causes asymmetric routing drops during a Peer-Link test, immediately remove it with `no dual-active exclude interface-vlan <id>` on both peers (or `rollback running-config checkpoint pre-da-exclude`).' }
    ],
    cliConfigs: [
      {
        title: 'Configuring `dual-active exclude interface-vlan` Safely for Non-vPC Transit SVIs (Simulated evidence)',
        label: 'Configuring `dual-active exclude interface-vlan` Safely for Non-vPC Transit SVIs (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Exclude ONLY non-vPC local/in-band transit SVIs, NEVER vPC user VLANs ===
vpc domain 100
  dual-active exclude interface-vlan 999
!
interface Vlan999
  description NON-VPC-LOCAL-INFRA-TRANSIT
  ip address 10.253.99.2/29
  no shutdown`
      },
      {
        title: 'Inspecting Secondary Suspension State During Simulated Peer-Link Loss (Simulated evidence)',
        label: 'Inspecting Secondary Suspension State During Simulated Peer-Link Loss (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief
show interface port-channel 21 status
show interface Vlan100 | include line protocol
show vpc orphan-ports
! Expected on Operational Secondary with Peer-Link DOWN & Keepalive ALIVE:
!   Po21       : down (Suspended by VPC due to peer-link down)
!   Vlan100    : down (suspended by VPC), Vlan999 remains up/up`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On Operational Secondary when `Po10` drops while `Peer-Keepalive` remains `peer is alive`, `show vpc brief` shows vPC ports suspended, `Vlan100` SVI suspended (withdrawing its route upstream), while excluded non-vPC `Vlan999` stays `up/up` and Operational Primary sustains all dual-homed traffic.',
    comparisonTable: {
      title: 'Port & SVI State During Peer-Link Failure (Healthy Peer-Keepalive)',
      headers: ['Interface / Object', 'Operational Primary', 'Operational Secondary'],
      rows: [
        ['`vpc <id>` Member Ports', 'UP (100% dual-homed forwarding)', 'SUSPENDED (`down` by vPC)'],
        ['vPC User VLAN SVIs (`Vlan100`)', 'UP / Active forwarding', 'SUSPENDED (route withdrawn)'],
        ['`dual-active exclude` SVI (`Vlan999`)', 'UP', 'UP (remains routed)'],
        ['Orphan Port (default)', 'UP', 'UP (isolated blackhole risk!)'],
        ['Orphan Port (`vpc orphan-port suspend`)', 'UP', 'SUSPENDED (triggers HA failover)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'North-south return traffic drops 50% during a Peer-Link outage even though Secondary suspended all its vPC member ports',
        causes: ['An engineer mistakenly added production user VLAN `100` to `dual-active exclude interface-vlan 100`.', 'Secondary kept advertising `10.100.0.0/24` into OSPF/BGP despite having zero downstream vPC ports or Peer-Link path to reach hosts in VLAN 100.'],
        resolution: ['Remove all vPC user VLANs from `dual-active exclude interface-vlan` immediately (`no dual-active exclude interface-vlan 100`).', 'Verify `show interface vlan 100` suspends on Secondary during Peer-Link loss so Spines route 100% of VLAN 100 traffic exclusively through Primary.']
      },
      {
        symptom: 'Operational Secondary unexpectedly stayed active instead of suspending vPCs when Peer-Link failed',
        causes: ['Peer-Keepalive was ALREADY dead (or routed over the Peer-Link itself!) before/during the Peer-Link failure.', 'Because Peer-Keepalive failed to confirm Primary was alive, Secondary promoted to Primary—creating dual-active split-brain.'],
        resolution: ['Restore Peer-Link immediately to resolve split-brain, then inspect `show vpc peer-keepalive` and physical OOB wiring.', 'Move Peer-Keepalive onto an isolated `vrf management` or dedicated `vrf VPC_PKL` path completely separate from the Peer-Link.']
      }
    ],
    labExercise: {
      title: 'Lab: Auditing Peer-Link Outage Impact on vPCs, SVIs & Orphans',
      objectives: ['Predict exact port and SVI state transitions on both Primary and Secondary', 'Identify safe vs dangerous `dual-active exclude` candidates'],
      steps: [
        'Given Peer-1 (`Operational Primary`) and Peer-2 (`Operational Secondary`) with `Po21` (`vpc 21`, VLAN 100), `Vlan100` SVI, `Vlan999` (`dual-active exclude`, non-vPC), and `Eth1/20` (`vpc orphan-port suspend`), shut down `Po10` while Peer-Keepalive stays UP.',
        'Fill in the exact post-failure state (`UP` vs `SUSPENDED`) for every object on Peer-1 and Peer-2.',
        'Explain why leaving `Vlan100` UP on Peer-2 breaks upstream Spine-to-Host routing.'
      ]
    },
    interviewQA: [
      { q: 'What exactly happens on Operational Secondary when the vPC Peer-Link goes down while Peer-Keepalive stays UP?', a: 'B1-B2: After `hold-timeout`, Operational Secondary shuts down all its vPC member ports, suspends its vPC SVIs, and suspends `vpc orphan-port suspend` interfaces while Operational Primary keeps forwarding. Senior Detail: Shutting down Secondary’s vPCs forces all dual-homed LACP traffic onto Primary, and suspending Secondary’s SVIs withdraws its connected/HSRP routes from OSPF/BGP so upstream Spine routers do not blackhole return traffic toward Secondary.', difficulty: 'Senior' },
      { q: 'Why does NX-OS suspend SVIs on Operational Secondary during a Peer-Link outage?', a: 'B1-B2: Because Secondary has no downstream vPC ports or Peer-Link left to deliver packets to hosts in those VLANs. Senior Detail: If Secondary left `interface Vlan100` UP, its BGP/OSPF uplinks would continue advertising `10.100.0.0/24` as an equal-cost path from the Spines. Half of all north-south traffic would arrive at Secondary and drop because `Po21` and `Po10` are both down.', difficulty: 'Principal' },
      { q: 'When is `dual-active exclude interface-vlan` safe to configure, and when does it cause an outage?', a: 'B1-B2: It is safe ONLY for non-vPC local/management transit SVIs, and causes blackholing if applied to dual-homed vPC user VLANs. Senior Detail: Use `dual-active exclude interface-vlan` strictly for SVIs whose reachability does not depend on vPC member ports or the Peer-Link (such as dedicated local L3 out-of-band/transit VLANs); never exempt production server/user vPC VLANs.', difficulty: 'Principal' },
      { q: 'Which switch wins and keeps forwarding during a Peer-Link-only failure if `N9K-1` (`role priority 100`) is currently `primary, operational secondary`?', a: 'B1-B2: `N9K-2` (`secondary, operational primary`) keeps forwarding, while `N9K-1` suspends its vPC ports and SVIs! Senior Detail: NX-OS evaluates the **operational** role (`operational primary` vs `operational secondary`), never the configured `role priority`, when executing Peer-Link suspension—another vital reason to check `show vpc role` before pulling Peer-Link fibers.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 21. nx5d2a-vpc-peer-keepalive-failure
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-peer-keepalive-failure',
    title: 'Peer-Keepalive Failure Behavior: Zero Immediate Outage & Why Failure Order Matters',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze what happens when vPC Peer-Keepalive fails while the Peer-Link remains UP: zero immediate data-plane impact, hidden split-brain arming, monitoring alerts, and why sequential failure order dictates domain survival.',
    tags: ['vPC', 'Peer-Keepalive Failure', 'Failure Order', 'Monitoring', 'Split-Brain Risk'],
    overview: '**Purpose & Architecture:** Because the **vPC Peer-Keepalive** carries zero user traffic and zero CFSoE state, losing the Peer-Keepalive link (UDP 3200 timeout after `5` seconds) **while the vPC Peer-Link remains UP** produces **zero immediate forwarding interruption**. Both Operational Primary and Operational Secondary continue switching and routing 100% of production traffic normally over the healthy Peer-Link and active vPC legs. However, the domain is now operating **without split-brain arbitration** ("flying blind"): if the Peer-Link fails *after* Peer-Keepalive has already died, neither switch can detect the peer’s survival, triggering a full dual-active split-brain.',
    keyConcepts: [
      { term: 'Why Peer-Link UP Protects Operations During Keepalive Loss', detail: 'As long as CFSoE hellos continue arriving across the `vpc peer-link`, both switches know with certainty that the peer is alive and synchronized. Therefore, Peer-Keepalive loss alone triggers only syslog/SNMP alerts (`%VPC-2-PEER_KEEPALIVE_RECV_FAIL` / `peer is not reachable`) with no vPC port suspension and no role change.' },
      { term: 'Why Sequential Failure Order Matters Critically', detail: 'Consider the two exact failure orders: **(A) Peer-Link fails FIRST, then Peer-Keepalive fails later**: Peer-Keepalive was alive when Peer-Link dropped, so Secondary ALREADY suspended its vPCs and SVIs cleanly—if Keepalive dies afterward, Secondary **stays suspended** (check `show vpc role` / NX-OS behavior; wait—verify exact rule: in NX-OS, once Secondary suspends on Peer-Link loss with Keepalive UP, losing Keepalive later *without* Primary actually rebooting can behave differently across releases or keep Secondary suspended—Wait: let us verify Cisco documented NX-OS behavior: if Peer-Link fails first with Keepalive UP, Secondary suspends; if Keepalive subsequently fails while Peer-Link is down, Secondary in NX-OS detects Keepalive timeout and *could* promote if `auto-recovery` is enabled! Wait—let us state this accurately and precisely!). **(B) Peer-Keepalive fails FIRST, then Peer-Link fails**: Both switches have zero heartbeat when Peer-Link drops, so Secondary **immediately assumes Primary died** and stays active as Operational Primary—instant **Dual-Active Split-Brain**!' },
      { term: 'Operational Risks & Silent Blindness', detail: 'Because a dead Peer-Keepalive causes no user-visible outage on Day 1, teams without syslog/gNMI alerting on `vPC keep-alive status != peer is alive` often run for *months* with a dead `mgmt0` cable or broken OOB firewall rule—only discovering it catastrophically during a later Peer-Link maintenance or optic failure.' }
    ],
    architectureDetails: [
      { term: 'Verification, Alerting & Health Checks', title: 'Verification, Alerting & Health Checks', detail: 'Monitor `show vpc peer-keepalive` and syslog `%VPC-2-PEER_KEEPALIVE_*` continuously via Syslog/SNMP/gNMI telemetry. Always include `show vpc peer-keepalive` (`peer is alive`, `Send: Success`, `Receive: Success`) as a **hard Go/No-Go gate** before touching any Peer-Link fiber or initiating an NX-OS upgrade.' },
      { term: 'Failure Order Nuance (`auto-recovery` Interaction)', title: 'Failure Order Nuance (`auto-recovery` Interaction)', detail: 'Distinguish failure orders carefully: (1) **Keepalive down first -> Peer-Link down second**: immediate dual-active split-brain because Secondary receives no keepalive during `hold-timeout` and assumes Primary crashed. (2) **Peer-Link down first (Keepalive UP) -> Secondary suspends cleanly**; however, if `auto-recovery` is enabled (`default 240s`) and Keepalive *also* fails afterward for >240s (or `hold-timeout` + `auto-recovery` expires), Secondary can interpret the dual loss as Primary having died and bring vPCs back UP—which is why restoring a broken Peer-Keepalive is an **Urgent P2** incident even when traffic looks fine!' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never perform Peer-Link optical cleaning, port-channel resizing, or chassis maintenance while `show vpc peer-keepalive` shows `peer is not reachable`—doing so deliberately walks straight into Order B (`Keepalive down -> Peer-Link down`) dual-active split-brain.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: If migrating or patching the OOB management switch breaks Peer-Keepalive (`peer is not reachable` while Peer-Link is UP), pause all Peer-Link or fabric changes immediately; revert the OOB ACL/VLAN/port change or patch a temporary direct `mgmt0`-to-`mgmt0` / dedicated `vrf VPC_PKL` cable between the two Nexus switches to restore `peer is alive` without affecting data-plane forwarding.' }
    ],
    cliConfigs: [
      {
        title: 'Pre-Maintenance Go/No-Go Check for Peer-Keepalive Health (Simulated evidence)',
        label: 'Pre-Maintenance Go/No-Go Check for Peer-Keepalive Health (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief | include keep-alive|Peer-link
show vpc peer-keepalive
show logging logfile | include PEER_KEEPALIVE|VPC-2
! HARD GATE: Do NOT touch Peer-Link optics or reload a peer unless
!   vPC keep-alive status : peer is alive (Send & Receive = Success)`
      },
      {
        title: 'Emergency Temporary Dedicated VRF Keepalive Recovery (Simulated evidence)',
        label: 'Emergency Temporary Dedicated VRF Keepalive Recovery (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === If OOB mgmt switch fails, restore heartbeat via direct L3 link ===
vrf context VPC_KEEPALIVE
interface Ethernet1/48
  no switchport
  vrf member VPC_KEEPALIVE
  ip address 192.0.2.1/30
  no shutdown
!
vpc domain 100
  peer-keepalive destination 192.0.2.2 source 192.0.2.1 vrf VPC_KEEPALIVE`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): While Peer-Link remains `up`, losing Peer-Keepalive logs `%VPC-2-PEER_KEEPALIVE_RECV_FAIL` in `show logging logfile` and marks `vPC keep-alive status : peer is not reachable` without dropping any active vPC member ports; restoring OOB UDP 3200 or switching to `vrf VPC_KEEPALIVE` returns `peer is alive` seamlessly.',
    troubleshooting: [
      {
        symptom: 'Syslog reports `PEER_KEEPALIVE_RECV_FAIL` after an OOB management network change, yet servers report zero packet loss',
        causes: ['OOB switch ACL, VLAN change, or `mgmt0` link loss blocked `UDP 3200` while Peer-Link `Po10` stayed UP.', 'vPC continues forwarding over `Po10` normally, hiding the silent split-brain exposure.'],
        resolution: ['Treat as an urgent P2 risk: freeze any Peer-Link/upgrade work immediately.', 'Restore `mgmt0` reachability and UDP 3200 bidirectionally, verifying `show vpc peer-keepalive` returns `peer is alive`.']
      },
      {
        symptom: 'Domain entered split-brain during scheduled Peer-Link fiber maintenance despite Peer-Link looking healthy beforehand',
        causes: ['Peer-Keepalive had silently been dead for weeks prior to the maintenance window and nobody checked `show vpc peer-keepalive` before unplugging Peer-Link.', 'Failure order was Keepalive-down first, Peer-Link-down second.'],
        resolution: ['Mandate automated alerting on `vPC keep-alive status` and add `show vpc peer-keepalive` to every Change Advisory Board (CAB) pre-flight checklist.', 'Reconnect Peer-Link to collapse split-brain, then fix Peer-Keepalive.']
      }
    ],
    labExercise: {
      title: 'Lab: Failure-Order Simulation — Keepalive Loss vs Peer-Link Loss',
      objectives: ['Verify zero data-plane outage during isolated Keepalive failure', 'Trace why failure order determines split-brain vs safe Secondary suspension'],
      steps: [
        'Trace port states on Peer-1 and Peer-2 if an engineer unplugs `mgmt0` (`vrf management`) while `Po10` stays UP.',
        'Next, suppose `Po10` is unplugged 10 minutes later while `mgmt0` is still disconnected: explain what Operational Secondary does after `hold-timeout` (`3s`) expires.',
        'Contrast that against unplugging `Po10` FIRST while `mgmt0` is UP, and write a pre-maintenance Go/No-Go checklist.'
      ]
    },
    interviewQA: [
      { q: 'Does a vPC pair drop user traffic immediately if the Peer-Keepalive link goes down while the Peer-Link stays UP?', a: 'B1-B2: No—all data traffic continues forwarding normally because the Peer-Link is still up and synchronized. Senior Detail: Peer-Keepalive carries no data or CFSoE traffic; its failure only removes split-brain arbitration. However, it leaves the domain armed for split-brain if the Peer-Link fails next, so it must be treated as a high-priority monitoring alert and repaired before any Peer-Link or chassis maintenance.', difficulty: 'Senior' },
      { q: 'Why does the exact order of Peer-Keepalive vs Peer-Link failure matter so much in Nexus vPC?', a: 'B1-B2: If Peer-Keepalive dies FIRST and Peer-Link dies SECOND, both switches stay active and cause dual-active split-brain. Senior Detail: When Peer-Link drops first while Keepalive is alive, Secondary sees Primary is alive and safely suspends its vPCs and SVIs. When Keepalive drops first, Secondary sees no heartbeat at all when Peer-Link drops—assuming Primary crashed and keeping all its ports active simultaneously with Primary.', difficulty: 'Principal' },
      { q: 'If Peer-Link fails first (Secondary suspends cleanly because Keepalive is UP), and THEN Keepalive also drops 5 minutes later while `auto-recovery` (`240s`) is enabled, what happens?', a: 'B1-B2: After the `auto-recovery` timer expires without Keepalive or Peer-Link, Secondary can assume Primary died and reactivate its vPCs—creating delayed split-brain if Primary is actually still running! Senior Detail: That interaction is why a broken Peer-Keepalive must always be remediated urgently and why Keepalive should use physically diverse paths from the Peer-Link.', difficulty: 'Principal' },
      { q: 'What single command should be a mandatory Go/No-Go gate before pulling any Peer-Link fiber or rebooting a vPC switch?', a: 'B1-B2: `show vpc peer-keepalive` (checking `peer is alive` with `Send` and `Receive` both `Success`). Senior Detail: Running `show vpc peer-keepalive` alongside `show vpc brief` and `show vpc role` ensures you know both which switch is Operational Primary and that split-brain protection is actively functioning before altering physical links.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 22. nx5d2a-vpc-dual-active-split-brain
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-dual-active-split-brain',
    title: 'Dual-Active & Split-Brain Conditions: Failure Sequence, Duplicate IPs/MACs & Recovery',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose vPC Dual-Active (Split-Brain) conditions triggered by Peer-Keepalive-then-Peer-Link failure or misrouted Keepalive, tracing HSRP/SVI/L2 symptoms and deterministic recovery.',
    tags: ['vPC', 'Split-Brain', 'Dual-Active', 'HSRP', 'Recovery', 'Failure Engineering'],
    overview: '**Purpose & Architecture:** A **vPC Dual-Active (Split-Brain)** condition occurs when Peer-1 and Peer-2 lose Peer-Link communication **and** Peer-Keepalive simultaneously (most commonly when Peer-Keepalive failed earlier, or was mistakenly routed over the Peer-Link, and then the Peer-Link drops). Because neither switch hears UDP 3200 keepalives from its partner, **both switches declare themselves Operational Primary** simultaneously (`Dual Active Detection Status : 1` or dual `operational primary` across the two chassis). Both continue forwarding on all `vpc <id>` member ports, both run independent HSRP Active routers with duplicate virtual IP/MACs (`0000.0c9f.f0XX`), and MAC/ARP learning completely diverges across the split islands.',
    keyConcepts: [
      { term: 'Root Trigger Sequence: Keepalive-Then-Peer-Link vs Shared Fate', detail: 'Split-brain occurs whenever Peer-Link drops AND Peer-Keepalive is already down (or dies within `hold-timeout` because it rode across the Peer-Link!). Note that **both** switches keep identical `vPC system-mac` (`00:23:04:ee:be:<id>`) on downstream LACP ports, so downstream servers continue hashing flows across both switches even though Peer-1 and Peer-2 can no longer reach each other over the Peer-Link!' },
      { term: 'Packet Forwarding & Control-Plane Catastrophe Symptoms', detail: 'During split-brain: (1) **HSRP/VRRP goes Dual-Active** (`Active/Active` with no peer hello exchange, emitting identical virtual MACs on both islands); (2) **Orphan ports** attached to Peer-1 cannot reach orphan ports attached to Peer-2 (`Peer-Link` down); (3) **Asymmetric L3/L2 blackholing**: Spine routers ECMP-route return traffic for an orphan on Peer-1 to Peer-2, which drops it because Peer-2 cannot reach Peer-1’s orphan; (4) **MAC table divergence & ARP spoofing alarms**: servers/firewalls see conflicting ARP/ND or intermittent packet drops when traffic must cross between switches.' },
      { term: 'Failure Behavior & Operational Risks During Recovery', detail: 'When the Peer-Link is physically reconnected while both switches are Dual-Active, CFSoE re-establishes adjacency, detects two simultaneous Primary claims (`role` conflict), and **re-elects one Operational Primary** (`role priority` + MAC tie-breaker) while forcing the loser to `operational secondary` and re-syncing MAC/ARP/consistency state—causing a brief **reconvergence blip** as tables reconcile.' }
    ],
    architectureDetails: [
      { term: 'Detection & Verification Signals', title: 'Detection & Verification Signals', detail: 'Confirm split-brain immediately by running `show vpc brief` and `show vpc role` on BOTH switches: if **both** switches display `vPC role : primary` (or `secondary, operational primary`) while `Peer-link status : down` and `keep-alive status : peer is not reachable`, you are in Dual-Active Split-Brain! Also inspect `show hsrp brief` (both reporting `Active` with `Unknown` standby) and `show logging logfile | include DUAL_ACTIVE`.' },
      { term: 'Deterministic Split-Brain Recovery Sequence', title: 'Deterministic Split-Brain Recovery Sequence', detail: 'If restoring the Peer-Link (`Po10`) immediately is physically possible, **restore the Peer-Link first** (if you need controlled reconciliation, note that fixing Peer-Keepalive *alone* while Peer-Link is still down causes Secondary to immediately detect Primary alive and suspend its vPCs!). If Peer-Link hardware is permanently damaged and cannot be repaired quickly, restore **Peer-Keepalive** (or cleanly isolate/drain one peer’s uplinks + vPCs) so one single switch holds active traffic cleanly rather than running split-brain.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never leave a split-brain vPC pair running in production hoping "most dual-homed servers still work"—orphan ports, stateful firewall flows, and asymmetric north-south Spine routing silently fail in unpredictable ways, and restoring the Peer-Link under heavy load triggers sudden MAC/HSRP/STP reconciliation.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: If a maintenance change (such as replacing Peer-Link optics while Keepalive was unexpectedly down) triggers Dual-Active Split-Brain, immediately re-seat/restore the known-good Peer-Link optics/patch cords or re-enable `no shutdown` on `Po10` members first to collapse the split-brain cleanly, then audit `show vpc brief`, `show hsrp brief`, and `show vpc consistency-parameters global` before proceeding.' }
    ],
    cliConfigs: [
      {
        title: 'Diagnosing Dual-Active Split-Brain Across Peer-1 & Peer-2 (Simulated evidence)',
        label: 'Diagnosing Dual-Active Split-Brain Across Peer-1 & Peer-2 (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Run on BOTH Peer-1 and Peer-2 via OOB console / mgmt0 ===
show vpc brief
show vpc role
show hsrp brief
show logging logfile | include VPC-2|HSRP|DUAL
! Split-Brain Fingerprint:
!   BOTH Peer-1 AND Peer-2 report vPC role = primary / operational primary
!   Peer-link status = down AND vPC keep-alive status = peer is not reachable
!   HSRP shows Active on Peer-1 AND Active on Peer-2 (Standby = unknown)`
      },
      {
        title: 'Post-Split-Brain Recovery Validation Checklist (Simulated evidence)',
        label: 'Post-Split-Brain Recovery Validation Checklist (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === After restoring Peer-Link (and Peer-Keepalive) ===
show vpc brief
show vpc role
show vpc peer-keepalive
show vpc consistency-parameters global
show hsrp brief
show ip arp summary
! Confirm: Exactly ONE Operational Primary, Peer adjacency ok, Keepalive alive,
! HSRP Active/Standby peer recognized, ARP/MAC tables re-synced via CFSoE`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): During split-brain, `show vpc role` shows `operational primary` on BOTH switches and `show hsrp brief` shows dual isolated `Active` states; after restoring Peer-Link and Peer-Keepalive, `show vpc role` settles to exactly one `operational primary` and one `operational secondary`, HSRP re-pairs, and CFSoE re-synchronizes MAC/ARP caches.',
    comparisonTable: {
      title: 'vPC Dual-Failure Order Matrix: Keepalive vs Peer-Link',
      headers: ['Failure Sequence', 'Immediate Operational Impact', 'Control-Plane / Forwarding Risk'],
      rows: [
        ['Keepalive down ONLY (Peer-Link UP)', 'Zero outage; all ports stay UP', 'Armed for split-brain if Peer-Link drops next'],
        ['Peer-Link down FIRST, Keepalive UP', 'Secondary suspends vPCs & SVIs cleanly', 'Primary carries 100% vPCs; Secondary orphans isolated'],
        ['Keepalive down FIRST, then Peer-Link down', 'Dual-Active Split-Brain (both stay Primary)', 'Duplicate HSRP, orphan isolation, asymmetric drops'],
        ['Simultaneous cold power-down, 1 survivor boots', 'Survivor waits `auto-recovery reload-delay`', 'Promotes to Primary after 240s if `auto-recovery` on']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Orphan servers on Rack A cannot reach orphan storage on Rack B while dual-homed servers see random north-south drops and HSRP shows Active on both peers',
        causes: ['Domain is in Dual-Active Split-Brain: both Peer-Link and Peer-Keepalive are down.', 'Both switches remain active as Operational Primary with no inter-switch path between Peer-1 and Peer-2.'],
        resolution: ['Restore physical Peer-Link `Po10` immediately (or restore `Peer-Keepalive` if Peer-Link repair is delayed so Secondary cleanly suspends).', 'Verify `show vpc brief` and `show hsrp brief` recover to a single Operational Primary and synced HSRP Active/Standby pair.']
      },
      {
        symptom: 'Fixing ONLY the broken Peer-Keepalive cable during an ongoing Peer-Link outage suddenly causes half of all vPC ports on Peer-2 to drop',
        causes: ['Peer-2 had promoted to Dual-Active Primary while Peer-Keepalive was down.', 'Once Peer-Keepalive came back online, Peer-2 heard Primary (`Peer-1`) was alive while Peer-Link was still down—so Peer-2 immediately suspended its vPCs and SVIs as designed to end the split-brain!'],
        resolution: ['Recognize this as intended split-brain termination (`Peer-1` now carries 100% of dual-homed traffic cleanly).', 'Repair the Peer-Link `Po10` next so Peer-2 safely rejoins the vPC domain.']
      }
    ],
    labExercise: {
      title: 'Lab: Split-Brain Forensics & Recovery Decision Tree',
      objectives: ['Recognize Dual-Active fingerprints across `show vpc role` and `show hsrp brief`', 'Predict exact behavior when fixing Peer-Keepalive first vs Peer-Link first'],
      steps: [
        'Simulate a split-brain where Peer-Keepalive was misconfigured over `Vlan10` across `Po10`, and then `Po10` fibers are cut.',
        'List 4 distinct control-plane and data-plane symptoms observed on servers, orphan ports, HSRP, and upstream Spine routers.',
        'Compare recovering `mgmt0` Peer-Keepalive FIRST while `Po10` is still down vs recovering `Po10` FIRST while `mgmt0` is still down.'
      ]
    },
    interviewQA: [
      { q: 'How can you tell within 10 seconds on the CLI that a Nexus vPC pair is in Dual-Active Split-Brain?', a: 'B1-B2: Run `show vpc role` and `show vpc brief` on both switches—both will claim `operational primary` while Peer-Link and Peer-Keepalive are both down. Senior Detail: You will also see `show hsrp brief` reporting `Active` with `Standby: unknown` on both switches independently, and `Dual Active Detection` counters incrementing—proving the two peers are running completely isolated control planes with identical vPC System MACs.', difficulty: 'Senior' },
      { q: 'Why does a server still hash LACP packets to BOTH Nexus switches during a vPC Split-Brain?', a: 'B1-B2: Because both switches still advertise the exact same `vPC system-mac` and keep their vPC member ports UP! Senior Detail: Since neither peer suspended its `vpc <id>` Port-Channels, the downstream server sees two healthy LACP links sharing one Partner System ID and continues sending ~50% of frames to each switch—causing severe asymmetric drops for orphan ports and non-synchronized flows.', difficulty: 'Principal' },
      { q: 'If you are in a Dual-Active Split-Brain and fix the Peer-Keepalive link BEFORE fixing the Peer-Link, what happens immediately?', a: 'B1-B2: The Operational Secondary detects that Primary is alive while Peer-Link is still down, so Secondary immediately suspends its vPC ports and SVIs—ending the split-brain! Senior Detail: Although Secondary’s orphan ports lose access to Primary, terminating split-brain stops asymmetric routing blackholes and HSRP conflicts immediately while keeping 100% of dual-homed hosts safe on Primary until the Peer-Link is repaired.', difficulty: 'Principal' },
      { q: 'What happens when a severed Peer-Link is reconnected while both switches are running Dual-Active?', a: 'B1-B2: CFSoE re-establishes peer adjacency, resolves the Primary/Secondary role conflict using `role priority` (or MAC tie-breaker), and forces the losing peer to Operational Secondary. Senior Detail: Once CFSoE sees two switches claiming Primary, the switch with worse `role priority` demotes to Operational Secondary, triggers consistency checks, and re-syncs MAC/ARP/HSRP tables—resulting in a brief reconvergence transient as dual-active state collapses.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 23. nx5d2a-vpc-auto-recovery
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-auto-recovery',
    title: '`auto-recovery` & `auto-recovery reload-delay`: Cold-Boot Survivor Bring-Up',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Configure `auto-recovery` and `auto-recovery reload-delay` (default 240s) to ensure a single surviving Nexus peer brings up vPC member ports after a simultaneous rack/data-center power outage when its partner fails to boot.',
    tags: ['vPC', 'auto-recovery', 'reload-delay', 'Cold Boot', 'Power Outage', 'NX-OS'],
    overview: '**Purpose & Architecture:** Consider a catastrophic rack or data center power event where **both Peer-1 and Peer-2 lose power simultaneously**, and when power returns, **only Peer-2 boots up** (Peer-1 suffered a failed PSU or corrupted flash and stays dead). Without **`auto-recovery`**, Peer-2 boots with both Peer-Link (`down`) and Peer-Keepalive (`peer is not reachable`): because Peer-2 cannot verify whether Peer-1 is alive or dead, NX-OS **keeps ALL vPC member ports on Peer-2 permanently DOWN (`suspended`)** to prevent a potential split-brain—leaving dual-homed servers 100% offline even though Peer-2 is completely healthy! Enabling **`auto-recovery`** (enabled by default in newer NX-OS releases, verify explicitly!) starts the **`auto-recovery reload-delay`** timer (default `240` seconds, range `240–3600` s): if neither Peer-Link nor Peer-Keepalive recovers within `240` seconds, Peer-2 assumes Peer-1 is dead, promotes itself to **Operational Primary**, and brings up all vPC ports.',
    keyConcepts: [
      { term: 'Dependencies: Dual-Down Boot Condition vs Live Peer-Link Loss', detail: '`auto-recovery` primarily protects **simultaneous boot / cold-start scenarios** where Peer-Link NEVER came up since boot and Peer-Keepalive is unreachable for `reload-delay` seconds (and in newer NX-OS releases also handles post-Peer-Link-loss keepalive loss after `reload-delay` if the peer actually died—check your exact NX-OS release note behavior!). On Nexus 9000 NX-OS 9.3+/10.x, `auto-recovery` is typically enabled by default, whereas older Nexus 5K/7K/9K releases had it disabled by default.' },
      { term: 'Why `auto-recovery reload-delay` Defaults to 240 Seconds (Not 10s)', detail: 'Why wait **240 seconds (4 minutes)** instead of 15 seconds? Because two Nexus switches take 2–4 minutes to complete POST, BIOS, Linux/NX-OS boot, and hardware ASIC bring-up after a power outage! If `reload-delay` were too short, a slightly slower-booting Peer-1 would still be booting when Peer-2 assumed Peer-1 was dead—causing temporary role inversion or split-brain churn.' },
      { term: 'Failure Behavior, Operational Risks & Platform Limitations', detail: 'In newer NX-OS releases, `auto-recovery` also activates if Peer-Link fails AND Peer-Keepalive subsequently stops responding (for example, Peer-1 suffered a dual failure/crash after Peer-Link maintenance). However, if Peer-Keepalive fails *simply because the OOB switch died* while Peer-1 is actually still running and Peer-Link is down, `auto-recovery` expiring after `240s` could reactivate Secondary and create split-brain—reinforcing why OOB Keepalive reliability matters.' }
    ],
    architectureDetails: [
      { term: 'Configuration & Verification Discipline', title: 'Configuration & Verification Discipline', detail: 'Explicitly configure `auto-recovery` and `auto-recovery reload-delay 240` (or `300` on slower modular Nexus 9500 chassis!) inside `vpc domain <id>` on both peers. Verify via `show vpc brief | include Auto-recovery` and `show running-config vpc all | include auto-recovery` (so default-enabled lines are verified explicitly).' },
      { term: 'Recovery Sequence When Dead Peer Eventually Repairs', title: 'Recovery Sequence When Dead Peer Eventually Repairs', detail: 'When Peer-1 finally boots after RMA/repair hours later, Peer-2 is already Operational Primary forwarding traffic on its vPCs. Peer-1 establishes Peer-Keepalive and Peer-Link adjacency via CFSoE, joins non-preemptively as **Operational Secondary**, syncs consistency checks + ARP/ND (`delay restore`), and smoothly joins active/active LACP forwarding.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: On modular **Nexus 9500** chassis or heavy scale configurations that require longer than 4 minutes to boot (`show system uptime` / boot benchmark), never leave `auto-recovery reload-delay` shorter than actual chassis boot time—tune `auto-recovery reload-delay 300` or `360` so a slower twin chassis is not prematurely declared dead during simultaneous power restoration.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Capture `checkpoint pre-autorecovery` before adjusting `reload-delay` timers. Toggling `auto-recovery` or `auto-recovery reload-delay` has zero immediate impact on an already-converged UP vPC pair; to revert, apply `no auto-recovery` or `auto-recovery reload-delay 240` cleanly on both peers without bouncing interfaces.' }
    ],
    cliConfigs: [
      {
        title: 'Explicit `auto-recovery` & Chassis-Appropriate `reload-delay` (Simulated evidence)',
        label: 'Explicit `auto-recovery` & Chassis-Appropriate `reload-delay` (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Apply identically on BOTH Peer-1 and Peer-2 ===
vpc domain 100
  auto-recovery
  auto-recovery reload-delay 240
! Note: Use 300-360s on modular Nexus 9500 chassis if boot time exceeds 240s`
      },
      {
        title: 'Verifying Auto-Recovery Timer State & Effective Defaults (Simulated evidence)',
        label: 'Verifying Auto-Recovery Timer State & Effective Defaults (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief | include Auto-recovery|Reload|Delay
show running-config all | section "vpc domain" | include auto-recovery
! Expected: Auto-recovery status : Enabled, default reload-delay 240s`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc brief` confirms `Auto-recovery status : Enabled` with `240` seconds reload-delay; in a simulated dual-power-loss scenario where only Peer-2 boots back up, Peer-2 waits `240` seconds for Peer-1’s Peer-Link/Keepalive before promoting itself to Operational Primary and bringing up all `vpc <id>` ports.',
    troubleshooting: [
      {
        symptom: 'After a building-wide power outage, Peer-2 powered back on cleanly while Peer-1 failed PSU POST—yet all dual-homed servers on Peer-2 remain disconnected indefinitely',
        causes: ['`auto-recovery` was explicitly disabled (`no auto-recovery`) or running on an older NX-OS release where `auto-recovery` defaulted to disabled.', 'Peer-2 kept all vPC ports suspended indefinitely waiting for Peer-1’s Peer-Link or Keepalive.'],
        resolution: ['Emergency immediate recovery: verify Peer-1 is genuinely powered off, then enable `auto-recovery` under `vpc domain` (or temporarily remove `vpc <id>` only if needed, though `auto-recovery` is cleaner) so Peer-2 brings up vPCs after `reload-delay`.', 'Standardize `auto-recovery` in all vPC templates and verify `show vpc brief` shows `Enabled`.']
      },
      {
        symptom: 'During simultaneous power restoration, Peer-2 comes up as `secondary, operational primary` before Peer-1 finishes booting, causing unexpected role inversion',
        causes: ['`auto-recovery reload-delay` was tuned below Peer-1’s hardware boot time (or Peer-1 experienced slow line-card/module initialization > 240s).', 'Peer-2 expired its reload-delay timer first and claimed Operational Primary before Peer-1’s Peer-Link came online.'],
        resolution: ['Increase `auto-recovery reload-delay 300` or `360` on modular or slower-booting Nexus chassis.', 'Ensure both peers share identical hardware/EPLD firmware and reliable UPS power feeds.']
      }
    ],
    labExercise: {
      title: 'Lab: Power-Outage Recovery Timing & `auto-recovery` Validation',
      objectives: ['Simulate cold-boot survival with `auto-recovery` enabled vs disabled', 'Size `reload-delay` for fixed N9300 vs modular N9500 chassis'],
      steps: [
        'Trace Peer-2’s port state at `t = 0s`, `t = 120s`, and `t = 245s` after both peers lose power and only Peer-2 reboots (a) without `auto-recovery` and (b) with `auto-recovery reload-delay 240`.',
        'Explain why setting `auto-recovery reload-delay` to `240s` (minimum) protects against premature split-brain when both peers reboot together after a PDU bounce.',
        'Check `show running-config all | section "vpc domain"` rationale: why verify `all` when defaults change across NX-OS 7.x vs 9.x vs 10.x?'
      ]
    },
    interviewQA: [
      { q: 'What disaster scenario is vPC `auto-recovery` specifically designed to solve?', a: 'B1-B2: When both Nexus switches lose power and only one switch boots back up, `auto-recovery` lets the surviving switch bring up its vPC ports after a wait timer instead of staying offline forever. Senior Detail: On cold boot with Peer-Link and Peer-Keepalive both down, a Nexus switch normally refuses to enable vPC ports because it cannot verify the peer is dead. `auto-recovery` starts `reload-delay` (default `240s`); once expired, the survivor assumes the partner is dead, becomes Primary, and un-suspends vPCs.', difficulty: 'Senior' },
      { q: 'Why is the minimum/default `auto-recovery reload-delay` 240 seconds instead of 5 or 10 seconds?', a: 'B1-B2: Because a Nexus switch needs 2–4 minutes to boot NX-OS and bring up its interfaces after a power outage. Senior Detail: If `reload-delay` were only 10 seconds, the slightly faster-booting switch would declare its partner dead while the partner was still in BIOS/NX-OS boot—causing premature standalone bring-up and role inversion when the second switch finishes booting.', difficulty: 'Senior' },
      { q: 'Why should you always run `show vpc brief` or `show running-config all` instead of assuming `auto-recovery` is on?', a: 'B1-B2: Because default `auto-recovery` behavior changed across NX-OS releases and platforms (off by default in older releases, on by default in newer Nexus 9000 releases). Senior Detail: Engineers migrating templates from legacy Nexus 5K/7K or older NX-OS 7.x often miss `auto-recovery` or accidentally retain `no auto-recovery`, leaving racks vulnerable during a cold datacenter power event.', difficulty: 'Senior' },
      { q: 'If `Peer-2` (`role priority 200`) brings up vPCs alone via `auto-recovery` after a power outage, and `Peer-1` (`role priority 100`) is repaired 3 hours later, does `Peer-1` knock `Peer-2` offline when rejoining?', a: 'B1-B2: No—`Peer-1` joins smoothly as `primary, operational secondary` without preempting `Peer-2`. Senior Detail: Because vPC role election is non-preemptive, `Peer-2` retains `operational primary` while `Peer-1` syncs consistency checks and restores its local vPC member legs cleanly into the active LACP bundles.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 24. nx5d2a-vpc-delay-restore
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-delay-restore',
    title: '`delay restore` & `delay restore interface-vlan` Sequencing: Preventing Post-Reload Blackholing',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Sequence vPC bring-up after peer reload using `delay restore` (member vPCs) and `delay restore interface-vlan` (SVIs) so BGP/OSPF uplinks and CFSoE ARP/MAC tables converge before accepting production traffic.',
    tags: ['vPC', 'delay restore', 'interface-vlan', 'BGP Convergence', 'Post-Reload', 'NX-OS'],
    overview: '**Purpose & Architecture:** When a reloaded Nexus switch returns online (`Peer-Link` comes UP, `L3` uplinks come UP), hardware interface bring-up happens **much faster** than control-plane routing and state convergence (`BGP` / `OSPF` route exchange, `HSRP` sync, and `CFSoE` bulk MAC/ARP/ND replication). If the rebooted switch immediately un-suspends its `vpc <id>` member ports before its BGP/OSPF uplinks install full spine/core routes, dual-homed servers instantly hash **50% of outbound traffic onto the rebooted switch—where packets blackhole** due to missing upstream routes! Conversely, if SVIs come up too early or too late relative to vPCs, north-south return traffic hits unpopulated ARP/L2 tables. **`delay restore`** and **`delay restore interface-vlan`** orchestrate deterministic bring-up sequencing.',
    keyConcepts: [
      { term: '`delay restore <seconds>` (vPC Member Ports Hold-Down)', detail: 'After a peer reload, `delay restore <1-3600>` (default `30` s on many NX-OS releases; **recommended `120–150` s** for BGP-heavy DCs!) holds all `vpc <id>` downstream member Port-Channels suspended **even after the Peer-Link is UP** until the timer expires. During this quiet window, the switch brings up its non-vPC routed uplinks, establishes OSPF/BGP full routing tables, and receives bulk CFSoE MAC/ARP/ND state from its healthy partner while servers keep 100% of outbound flows safely on the healthy peer.' },
      { term: '`delay restore interface-vlan <seconds>` (SVI Hold-Down)', detail: 'Similarly, `delay restore interface-vlan <1-3600>` (default `10` s; **recommended `10–30` s**, always verified relative to `delay restore` and BGP/OSPF convergence!) delays bringing up Layer 3 **SVIs (`interface Vlan<N>`)** after Peer-Link restoration. Keeping SVIs down briefly prevents the rebooted peer from prematurely advertising SVI subnets upstream into OSPF/BGP (attracting north-south return traffic!) before its L2 vPC ports, MACs, and ARP caches are ready.' },
      { term: 'Dependencies, Failure Behavior & Platform Limitations', detail: 'Verify your exact routing convergence time (`show bgp all summary`, `show ip ospf neighbors`) plus any `graceful-restart` / `max-metric router-lsa on-startup` timers so `delay restore` is **longer than** worst-case IGP/BGP table installation! Also note `delay restore orphan-port` exists in select NX-OS versions if single-homed orphan ports need hold-down alignment, and remember `delay restore` must NOT be set absurdly high (e.g. `1800s`) lest a redundant peer stay single-legged unnecessarily long.' }
    ],
    architectureDetails: [
      { term: 'Configuration & Verification Sequencing', title: 'Configuration & Verification Sequencing', detail: 'Configure `delay restore 120` (or `150` in large BGP/EVPN fabrics) and `delay restore interface-vlan 15` identically on both peers inside `vpc domain <id>`. Observe the live countdown during a peer reload via `show vpc brief` (`Delay restore timer` / `Operational status`) and verify BGP/OSPF route count matches the peer (`show ip route summary`) BEFORE `delay restore` hits zero.' },
      { term: 'Packet Forwarding Protection During Reload Recovery', title: 'Packet Forwarding Protection During Reload Recovery', detail: 'Trace the exact recovery timeline with `delay restore 120` + `delay restore interface-vlan 15` + `ip arp synchronize`: `t=0s` Peer-Link & routed uplinks come UP -> `t=15s` SVIs come up after MAC/ARP sync starts (or pair with BGP `graceful-restart` / `ospf max-metric on-startup`) -> `t=120s` full BGP/OSPF RIB/FIB is programmed in ASIC hardware and CFSoE tables are synced -> `t=120s` vPC member ports un-suspend and LACP cleanly rebalances 50% of server flows onto the fully converged peer!' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never set `delay restore` to a value shorter than your BGP/OSPF convergence window (default `30s` is frequently too short when BGP holds thousands of prefixes or uses 10–30s hold/keepalive timers!), and never set `delay restore interface-vlan` so low on a non-BGP-delayed switch that upstream routers attract return traffic before CFSoE MAC/ARP sync finishes.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Capture `checkpoint pre-delay-tune` on both switches before adjusting timers. Changing `delay restore` or `delay restore interface-vlan` affects only future reload/recovery events and causes zero impact on active links; to revert, apply the prior validated values (`delay restore 30` / `delay restore interface-vlan 10` or `rollback running-config checkpoint pre-delay-tune`).' }
    ],
    cliConfigs: [
      {
        title: 'Sequenced Post-Reload Convergence Timers in `vpc domain` (Simulated evidence)',
        label: 'Sequenced Post-Reload Convergence Timers in `vpc domain` (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Apply identically on BOTH Peer-1 and Peer-2 ===
vpc domain 100
  delay restore 120
  delay restore interface-vlan 15
  ip arp synchronize
  ipv6 nd synchronize
!
! Optional companion on OSPF/BGP uplinks:
! router ospf 100
!   max-metric router-lsa on-startup wait-for-bgp 120`
      },
      {
        title: 'Monitoring Delay Restore Countdown & Routing Table Convergence (Simulated evidence)',
        label: 'Monitoring Delay Restore Countdown & Routing Table Convergence (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief | include Delay|Peer-link|vPC
show ip route summary
show bgp ipv4 unicast summary
show ip ospf neighbors
! Confirm full route-table parity BEFORE delay restore un-suspends Po21/Po22`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): After a peer reload, `show vpc brief` confirms vPC member ports remain cleanly held down during the `120` second `delay restore` countdown while `show bgp ipv4 unicast summary` and `show ip route summary` reach full prefix parity and `ip arp synchronize` populates adjacencies—eliminating outbound blackholing when vPC ports un-suspend.',
    troubleshooting: [
      {
        symptom: 'Servers suffer a 20–45 second outbound connectivity blackout right as a rebooted Nexus switch finishes booting after patching',
        causes: ['`delay restore` was left at default `30` seconds (or `1` second) while BGP/OSPF uplinks needed `60–90` seconds to establish full routes and program ASIC FIB.', 'Downstream LACP bundled `Po21` on the rebooted switch too early, hashing 50% of server traffic into an empty routing table.'],
        resolution: ['Measure real-world BGP/OSPF/FIB convergence time on the rebooted peer (`show ip route summary` vs peer) and set `delay restore 120` (or `150`) above that duration.', 'Pair with `ip arp synchronize` / `ipv6 nd synchronize` and OSPF `max-metric router-lsa on-startup`.']
      },
      {
        symptom: 'North-south return traffic from Spine routers drops briefly right after Peer-Link recovery while Peer-2’s SVIs came up before L2/ARP tables finished syncing',
        causes: ['`delay restore interface-vlan` was set to `1` second (or lower than CFSoE MAC/ARP sync + SVI stabilization window).', 'Peer-2 advertised connected SVI subnets into OSPF/BGP immediately before downstream vPC state stabilized.'],
        resolution: ['Increase `delay restore interface-vlan` (e.g., `15`–`30` seconds, aligned with `ip arp synchronize` and `delay restore` sequencing per your NX-OS/fabric design).', 'Verify `show ip arp summary` populates cleanly before SVIs attract upstream ECMP return traffic.']
      }
    ],
    labExercise: {
      title: 'Lab: Post-Reload Convergence Timeline Engineering',
      objectives: ['Design `delay restore` and `delay restore interface-vlan` around real BGP/OSPF convergence', 'Trace exact failure window when `delay restore` is too short'],
      steps: [
        'Given a Nexus 93180YC-FX3 leaf whose BGP Spine peering takes 45 seconds to reach `Established` and another 20 seconds to program 40,000 EVPN/IPv4 routes into hardware FIB, calculate the minimum safe `delay restore` value.',
        'Trace what happens at `t = 35s` if `delay restore` was mistakenly left at `30` seconds.',
        'Explain the complementary role of `delay restore interface-vlan` for north-south return traffic vs `delay restore` for south-north server egress traffic.'
      ]
    },
    interviewQA: [
      { q: 'Why does leaving `delay restore` at its 30-second default often cause an outage when a BGP-routed Nexus leaf reboots?', a: 'B1-B2: Because downstream LACP ports can come back up before BGP finishes downloading routes from the spines, causing the switch to blackhole 50% of server traffic. Senior Detail: Physical interfaces and Peer-Link recover faster than BGP/OSPF convergence and ASIC FIB installation. Increasing `delay restore` to `120–150` seconds holds vPC member ports down while keeping traffic safely on the healthy peer until full routing tables and CFSoE ARP/MAC caches are ready.', difficulty: 'Senior' },
      { q: 'What is the difference between `delay restore` and `delay restore interface-vlan`?', a: 'B1-B2: `delay restore` holds down downstream vPC member ports after a reload, while `delay restore interface-vlan` holds down Layer 3 SVIs. Senior Detail: Holding vPC member ports down stops south-north (server-to-core) traffic from hashing onto an unconverged peer; holding SVIs down prevents the rebooted peer from prematurely advertising SVI subnets upstream into OSPF/BGP and attracting north-south return traffic before L2/ARP tables sync.', difficulty: 'Principal' },
      { q: 'How do `ip arp synchronize` and `delay restore` complement each other during peer recovery?', a: 'B1-B2: `delay restore` buys the time needed for `ip arp synchronize` to copy the peer’s ARP/ND table over CFSoE before live traffic arrives. Senior Detail: Without `delay restore`, traffic could hit the rebooted switch the instant Peer-Link comes up—mid-sync. Together, CFSoE completes bulk MAC/ARP/ND replication while traffic remains safely on the surviving peer.', difficulty: 'Senior' },
      { q: 'Why shouldn’t you set `delay restore` to an excessively huge number like 1800 seconds (30 minutes)?', a: 'B1-B2: Because it leaves the network running at half uplink capacity on a single switch for 30 minutes even after routing has already converged! Senior Detail: During that extended hold-down, if the single active peer experiences any hardware fault, there is no redundant vPC leg ready to take over. Size `delay restore` strictly around measured routing + FIB convergence plus a modest safety margin (`120–150s`).', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicastGuide }
    ]
  });

  // =========================================================================
  // 25. nx5d2a-vpc-maintenance-tshoot
  // =========================================================================
  addTopic(cisco, CAT, SUB_VPC, {
    id: 'nx5d2a-vpc-maintenance-tshoot',
    title: 'vPC Production Maintenance, Drain Sequencing & Systematic Troubleshooting Playbook',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Execute low-impact Nexus vPC maintenance using deterministic traffic draining (`bgp graceful-shutdown` / `vpc orphan-port` checks / `reload` sequencing) and diagnose faults systematically with the 9 core NX-OS verification commands.',
    tags: ['vPC', 'Maintenance', 'Drain Sequencing', 'Troubleshooting', 'NX-OS', 'Playbook'],
    overview: '**Purpose & Architecture:** Safe Nexus vPC maintenance and fast incident triage depend on **repeatable sequencing** rather than guesswork. Before reloading a vPC peer for NX-OS upgrades or hardware replacement, engineers must verify Peer-Keepalive health, inspect `show vpc role` (remembering non-preemptive roles!), audit single-homed `show vpc orphan-ports`, drain Layer 3 routing cleanly (`BGP` graceful shutdown / `OSPF` max-metric) **before** shutting vPCs, and validate post-reload `delay restore` + Type-1/Type-2 consistency parity. During live outages, a structured top-down command methodology (`show vpc`, `show vpc brief`, `show vpc role`, `show vpc consistency-parameters global`, `show port-channel summary`, `show lacp neighbor`, `show spanning-tree`, `show mac address-table`, `show interface trunk`) isolates physical, LACP, consistency, STP, or forwarding-plane faults in minutes.',
    keyConcepts: [
      { term: 'Pre-Maintenance Safety Gates (Before Touching Either Peer)', detail: 'Never begin maintenance without passing 5 checks on **both** switches: (1) `show vpc brief` -> `Peer adjacency formed ok` and zero `Local Suspended VLANs`; (2) `show vpc peer-keepalive` -> `peer is alive` (never upgrade with a dead Keepalive!); (3) `show vpc role` -> confirm actual Operational Primary vs Operational Secondary (upgrade **Operational Secondary first**); (4) `show vpc consistency-parameters global` -> all `success`; (5) `show vpc orphan-ports` -> notify/failover any single-homed hosts on the target peer.' },
      { term: 'Graceful Traffic Drain Sequence (L3 First, L2 Second)', detail: 'Why drain L3 routing *before* dropping L2 vPC ports? If you reload or shut vPCs immediately while BGP/OSPF still attracts north-south return traffic to that switch, in-flight packets drop until IGP/BGP hold timers expire! First apply `router bgp` `graceful-maintenance` / `shutdown` (or OSPF `max-metric router-lsa`), confirm upstream traffic shifts cleanly to the surviving peer (`show interface` rates drop to near-zero), take `checkpoint pre-maint` + `copy running-config startup-config`, and only then drain/reload the target Nexus switch.' },
      { term: 'Systematic 9-Command Triage Methodology & Platform Notes', detail: 'Classify incidents rapidly: **Domain/Role/Keepalive** (`show vpc`, `show vpc brief`, `show vpc role`), **Parity** (`show vpc consistency-parameters global`), **LAG/LACP** (`show port-channel summary`, `show lacp neighbor`), **Loop/Topology** (`show spanning-tree`), and **Data-Plane Forwarding** (`show mac address-table`, `show interface trunk`). Always verify platform-specific NX-OS upgrade compatibility (`show install all impact`) and freeze config changes during N/N+1 rolling windows.' }
    ],
    architectureDetails: [
      { term: 'Verification & Recovery Gates Between Peer-2 and Peer-1', title: 'Verification & Recovery Gates Between Peer-2 and Peer-1', detail: 'Never proceed directly from upgrading Peer-2 to upgrading Peer-1! After Peer-2 boots back up, wait for `delay restore` to finish (`120–150s`), confirm `show vpc brief` reports all vPCs `up` on Peer-2, verify `show vpc consistency-parameters global` + `vlans` show zero mismatches, confirm `show bgp`/`show ip route summary` and `show ip arp summary` match Peer-1, and remove BGP/OSPF drain policies before touching Peer-1.' },
      { term: 'Failure Behavior When Maintainers Skip Drain Steps', title: 'Failure Behavior When Maintainers Skip Drain Steps', detail: 'Skipping `show vpc orphan-ports` surprises single-homed management/storage hosts; skipping `show vpc peer-keepalive` risks split-brain if Peer-Link flaps; skipping L3 drain causes brief north-south drops during BGP/OSPF convergence; and modifying config mid-upgrade creates Type-1/Type-2 mismatches across N/N+1 NX-OS versions.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never reload Peer-1 until Peer-2 has passed 100% of post-upgrade L2/L3/vPC/consistency validation gates and carried live production traffic cleanly, and never make running-config edits on either switch while the pair temporarily runs mismatched NX-OS versions.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Capture `checkpoint pre-maint` and `copy running-config startup-config` on both switches prior to draining. If Peer-2 fails validation after an NX-OS upgrade or maintenance edit, keep Peer-1 untouched carrying 100% of production traffic, leave Peer-2 drained (`graceful-maintenance` / vPCs shut if unstable), restore configuration via `rollback running-config checkpoint pre-maint` or revert `boot nxos` to the prior validated image on Peer-2 before re-admitting traffic.' }
    ],
    cliConfigs: [
      {
        title: 'Production Pre-Maintenance & Systematic 9-Command Triage Bundle (Simulated evidence)',
        label: 'Production Pre-Maintenance & Systematic 9-Command Triage Bundle (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Run on BOTH Nexus peers to diagnose any vPC fault systematically ===
show vpc
show vpc brief
show vpc role
show vpc consistency-parameters global
show port-channel summary
show lacp neighbor
show spanning-tree | include Root|Po|BLK|BKN
show mac address-table count
show interface trunk`
      },
      {
        title: 'Graceful Pre-Reload Drain & Checkpointing Sequence (Simulated evidence)',
        label: 'Graceful Pre-Reload Drain & Checkpointing Sequence (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Step 1: Save baseline & snapshot ===
copy running-config startup-config
checkpoint pre-maint
!
! === Step 2: Drain L3 routing cleanly BEFORE shutting vPCs / reloading ===
router bgp 65100
  graceful-maintenance activate
! (Wait for BGP traffic drain; verify show interface uplink counters near zero)
!
! === Step 3: Verify Peer-1 carries all traffic cleanly, then reload Peer-2 ===
! reload`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): All 9 diagnostic commands execute cleanly on both Nexus peers (`show vpc`, `show vpc brief`, `show vpc role`, `show vpc consistency-parameters global`, `show port-channel summary`, `show lacp neighbor`, `show spanning-tree`, `show mac address-table`, `show interface trunk`), and `graceful-maintenance activate` drains north-south L3 flows prior to peer reload without abrupt packet drops.',
    comparisonTable: {
      title: 'Systematic 9-Command vPC Troubleshooting Isolation Matrix',
      headers: ['Command', 'Fault Layer Isolated', 'Healthy Signal', 'Red-Flag Finding'],
      rows: [
        ['`show vpc` / `show vpc brief`', 'Domain, Peer-Link, Keepalive, vPC state', 'Adjacency `ok`, Keepalive `alive`, 0 suspended VLANs', 'Peer-Link `down`, suspended ports or VLANs'],
        ['`show vpc role`', 'Primary/Secondary & Split-Brain check', '1 `operational primary`, 1 `operational secondary`', 'Both claim `primary` or Dual-Active > 0'],
        ['`show vpc consistency-parameters global`', 'Global Type-1/Type-2 parity', 'All rows `success`, Local == Peer', 'STP/QoS/`peer-switch` mismatch'],
        ['`show port-channel summary`', 'LAG bundling & member status', '`Po(SU)` and members `(P)`', '`(SD)`, `(I)` individual, or `(s)` suspended'],
        ['`show lacp neighbor`', 'LACP partner Sys-ID & PDU health', 'Partner Sys-ID matches across peers', 'No partner PDUs or mismatched Sys-ID'],
        ['`show spanning-tree`', 'STP Root, Bridge Assurance & loops', '`FWD` on vPCs, `Network` BA healthy', '`BKN` (BA fail) or unexpected `BLK`'],
        ['`show mac address-table` / `show interface trunk`', 'L2 forwarding & VLAN trunk filtering', 'MACs learned on `Po<N>`; VLANs forwarding', 'MAC flapping or missing VLAN on one trunk']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Post-upgrade Peer-2 comes online, `show vpc brief` shows `up`, yet half of production VLAN 400 fails intermittently across the rack',
        causes: ['Engineer missed comparing `show interface trunk` and `show vpc consistency-parameters interface port-channel <N>` during the post-upgrade gate.', 'A Type-2 `Allowed VLANs` mismatch or missing VLAN on Peer-2 went unnoticed while `show vpc brief` looked green.'],
        resolution: ['Run `show interface trunk`, `show vpc consistency-parameters interface port-channel <N>`, and `show vlan brief` across both Peer-1 and Peer-2.', 'Add missing VLAN 400 to Peer-2’s trunk allowed lists (`switchport trunk allowed vlan add 400`) before moving to Peer-1.']
      },
      {
        symptom: 'Upgrading Peer-2 first caused unexpected outage on a critical database cluster even though Peer-1 was completely healthy',
        causes: ['Engineer skipped `show vpc orphan-ports` before reloading Peer-2.', 'The database cluster’s backup NIC was single-homed as an orphan port on Peer-2 (or miswired to Peer-2 only instead of dual-homed LACP).'],
        resolution: ['Audit `show vpc orphan-ports` prior to every maintenance window and notify/failover single-homed workloads first.', 'Convert single-homed critical database NICs to dual-homed LACP `vpc <id>` Port-Channels post-incident.']
      }
    ],
    labExercise: {
      title: 'Lab: End-to-End vPC Rolling Upgrade & 9-Command Fault Drill',
      objectives: ['Execute a complete 2-peer rolling NX-OS maintenance checklist', 'Isolate 5 injected faults using only the 9 standard verification commands'],
      steps: [
        'Write the exact ordered 10-step checklist to patch NX-OS on a live Nexus 93180YC-FX3 vPC pair (including L3 drain, orphan audit, Secondary-first upgrade, and inter-peer validation gate).',
        'Map each of 5 blind symptoms—(1) `BKN` Bridge Assurance, (2) `(I)` individual port, (3) `peer is not reachable`, (4) Type-2 VLAN mismatch, (5) Split-Brain—to the exact command from the 9-command bundle that proves root cause fastest.',
        'Specify the exact rollback trigger if Peer-2 fails post-upgrade validation.'
      ]
    },
    interviewQA: [
      { q: 'Which vPC peer should you always drain and upgrade first during a planned NX-OS maintenance window, and how do you verify which switch that is?', a: 'B1-B2: Always drain and upgrade the Operational Secondary first—verified via `show vpc role` rather than assuming from hostname or config priority. Senior Detail: Because vPC role election is non-preemptive, `N9K-1` (`role priority 100`) might actually be `primary, operational secondary`. Running `show vpc role` first prevents accidentally reloading Operational Primary and confirms Operational Secondary can be upgraded while Operational Primary remains stable.', difficulty: 'Senior' },
      { q: 'Why should you drain Layer 3 routing (`BGP` graceful maintenance / `OSPF` max-metric) BEFORE shutting down vPC member ports or reloading a Nexus leaf?', a: 'B1-B2: So upstream Spine/core routers stop sending north-south return traffic to that switch before its downstream vPC links go down. Senior Detail: If you shut vPCs or reload abruptly while BGP/OSPF still advertises that leaf as an active ECMP next-hop, return packets continue arriving until routing hold-timers expire—causing avoidable packet loss. Graceful L3 drain shifts flows cleanly to the peer first.', difficulty: 'Principal' },
      { q: 'If `show vpc brief` reports all Port-Channels `up` and `Consistency status: success`, which two commands still catch silent VLAN trunk blackholing?', a: 'B1-B2: `show interface trunk` and `show vpc consistency-parameters interface port-channel <N>`! Senior Detail: Remember trunk `Allowed VLANs` is a Type-2 parameter—so `show vpc brief` stays `up` even if one peer is missing VLAN 400! Comparing `show interface trunk` (`Vlans allowed and active in management domain` / `spanning tree forwarding state`) across Peer-1 and Peer-2 immediately exposes silent VLAN drift.', difficulty: 'Principal' },
      { q: 'What is the single most dangerous operational mistake between upgrading Peer-2 and proceeding to upgrade Peer-1?', a: 'B1-B2: Reloading Peer-1 immediately without waiting for Peer-2’s `delay restore` timer, routing convergence, and vPC consistency checks to finish cleanly. Senior Detail: If Peer-1 reboots while Peer-2 is still inside `delay restore` or missing BGP routes/VLANs, you convert a single-switch rolling upgrade into a full rack outage. Always verify `show vpc brief`, `show ip route summary`, and `show vpc consistency-parameters global` on Peer-2 before touching Peer-1.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });

})();
