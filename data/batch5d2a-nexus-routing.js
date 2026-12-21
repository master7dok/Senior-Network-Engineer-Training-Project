/**
 * Batch 5D.2A Cisco Nexus, NX-OS & Data Center Expert Masterclass — Module F (12 Topics):
 * - Subcategory: nexus-l3-underlay (12 topics, IDs nx5d2a-l3-*)
 *
 * Governance notes:
 * - All CLI outputs, telemetry excerpts, and lab scenarios are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 synthetic documentation ranges only.
 * - Zero employer data, zero secrets, zero credentials.
 * - Covers NX-OS Layer 3 routed ports/SVIs/subinterfaces, VRF/VRF-Lite, static/recursive resolution,
 *   OSPF/BGP Spine-Leaf underlay, ECMP hardware forwarding, HSRP & FHRP-in-vPC, BFD operational caveats,
 *   /30 /31 & Loopback underlay addressing readiness, and RIB-to-ASIC L3 troubleshooting.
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

  const SUB_L3 = {
    id: 'nexus-l3-underlay',
    name: 'Data Center Layer 3 & Underlay Routing Engineering',
    summary: 'NX-OS Layer 3 architecture: routed ports vs SVIs and subinterfaces, VRF/VRF-Lite isolation, static and recursive next-hop resolution, OSPF and eBGP/iBGP Spine-Leaf underlay, ECMP hardware forwarding, HSRP and dual-active FHRP in vPC, BFD operational caveats, /30//31 and Loopback underlay addressing, and RIB-to-ASIC troubleshooting.'
  };

  const PLATFORM_SIM = 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence';

  const REFS = {
    nxUnicast104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/unicast/configuration/guide/b-cisco-nexus-9000-series-nx-os-unicast-routing-config-guide-104x.html',
    nxInterfaces104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-104x.html',
    nxVpcGuide104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-104x/m_configuring_vpcs_9x.html',
    nxVxlan104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    nxInstallGuides: 'https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/products-installation-and-configuration-guides-list.html',
    rfc826: 'https://www.rfc-editor.org/rfc/rfc826',
    rfc2281: 'https://www.rfc-editor.org/rfc/rfc2281',
    rfc2328: 'https://www.rfc-editor.org/rfc/rfc2328',
    rfc3021: 'https://www.rfc-editor.org/rfc/rfc3021',
    rfc4271: 'https://www.rfc-editor.org/rfc/rfc4271',
    rfc5880: 'https://www.rfc-editor.org/rfc/rfc5880',
    rfc5881: 'https://www.rfc-editor.org/rfc/rfc5881',
    rfc7938: 'https://www.rfc-editor.org/rfc/rfc7938'
  };

  // =========================================================================
  // 1. nx5d2a-l3-routed-vs-switched-ports
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3, {
    id: 'nx5d2a-l3-routed-vs-switched-ports',
    title: 'Routed Ports (no switchport) vs Switched Ports & Subinterfaces on NX-OS',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Evaluate Layer 3 interface models on Cisco NX-OS—dedicated routed ports (no switchport), dot1Q Layer 3 subinterfaces, and switched trunk ports paired with SVIs—across internal VLAN allocation, STP isolation, and ASIC forwarding.',
    tags: ['NX-OS', 'no switchport', 'Subinterface', 'Routed Port', 'Internal VLAN', 'Nexus 9000'],
    overview: 'On **Cisco NX-OS**, Nexus 9000 ports default to Layer 2 `switchport` mode unless explicitly converted via `no switchport` or configured globally with `system default switchport` disabled. Selecting between a dedicated **routed physical/Port-Channel interface**, an IEEE 802.1Q **Layer 3 subinterface** (`Ethernet1/x.y`), or a Layer 2 trunk coupled to an **SVI** (`interface Vlan<N>`) directly governs STP failure domains, internal VLAN consumption (`3968–4094`), MAC/ARP scale, and whether traffic can leak across broadcast domains.',
    keyConcepts: [
      { term: 'Internal VLAN Allocation for Routed Ports', detail: 'Even when an interface operates as a pure Layer 3 port via `no switchport`, Nexus Cloud Scale ASICs internally bind it to a hidden VLAN from the reserved pool (default `3968–4094`). Operators must avoid allocating user VLANs in that range unless `system vlan <start> reserve` was changed during initial provisioning.' },
      { term: 'STP Isolation & Broadcast Domain Boundary', detail: 'A routed port (`no switchport`) or routed subinterface (`encapsulation dot1q <vid>`) never runs Spanning Tree Protocol and never floods Layer 2 BUM traffic across the link. By contrast, an L2 trunk + SVI still participates in STP for every allowed VLAN and exposes the SVI to L2 broadcast storms.' },
      { term: 'Subinterface Tagging & Port-Channel Scaling', detail: 'Layer 3 subinterfaces (`interface Ethernet1/1.100` or `port-channel10.100`) require `no switchport` on the parent interface and `encapsulation dot1q <vid>` on each subinterface, allowing clean VRF-Lite separation over a single 100G uplink without creating switchwide L2 VLANs.' }
    ],
    architectureDetails: [
      { term: 'Parent Interface & MTU Inheritance', title: 'Parent Interface & MTU Inheritance', detail: 'On NX-OS, Jumbo MTU (`mtu 9216`) configured on a parent routed interface is inherited by child subinterfaces unless overridden within the parent maximum. Verify hardware programming and internal VLAN assignment with `show interface Ethernet1/1`, `show vlan internal usage`, and `show ip interface brief`.' },
      { term: 'Routed Port-Channels vs L2 Trunks', title: 'Routed Port-Channels vs L2 Trunks', detail: 'When bundling multiple spine uplinks into a routed Port-Channel, apply `no switchport` on the member ports before `channel-group <id> mode active` and mirror `no switchport` on `interface port-channel<id>`. Mixing L2 `switchport` and L3 `no switchport` members inside one Port-Channel triggers immediate hardware bundling rejection.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Converting an active port between `switchport` and `no switchport` immediately flushes all Layer 2 VLAN/trunk or Layer 3 IP/OSPF/BGP statements on that interface and triggers a brief link flap. Before applying `no switchport` on a production uplink, verify `show vlan internal usage` has free slots and confirm no SVI depends on that port as its sole forwarding trunk.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Capture `checkpoint pre-l3-port-chg` and record `show running-config interface Ethernet1/1` before switching port modes. If routing fails to establish after converting to `no switchport` or adding subinterfaces, restore the prior Layer 2/3 state atomically via `rollback running-config checkpoint pre-l3-port-chg` or shut down the migrated subinterface and re-apply `switchport`.' }
    ],
    cliConfigs: [
      {
        title: 'Routed Spine Uplink & 802.1Q L3 Subinterface on NX-OS (Simulated evidence)',
        label: 'Routed Spine Uplink & 802.1Q L3 Subinterface on NX-OS (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
interface Ethernet1/49
  description P2P-TO-SPINE-01
  no switchport
  mtu 9216
  ip address 10.255.1.0/31
  no shutdown
!
interface Ethernet1/50
  description VRF-LITE-PARENT-TO-FW01
  no switchport
  mtu 9216
  no shutdown
!
interface Ethernet1/50.101
  description TENANT-PROD-TRANSIT
  encapsulation dot1q 101
  ip address 172.16.101.1/30
  no shutdown`
      },
      {
        title: 'Verify Internal VLAN Usage, Port Mode & L3 Encapsulation (Simulated evidence)',
        label: 'Verify Internal VLAN Usage, Port Mode & L3 Encapsulation (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface Ethernet1/49 switchport
show vlan internal usage
show ip interface brief vrf all
show interface Ethernet1/50.101 | include line|MTU|Encapsulation`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface Ethernet1/49 switchport` confirms `Switchport: Disabled` (routed mode), `show vlan internal usage` maps `Ethernet1/49` to an internal VLAN inside `3968–4094`, and `show ip interface brief` shows `Ethernet1/49` (`10.255.1.0/31`) and `Ethernet1/50.101` (`172.16.101.1/30`) in `protocol-up/link-up/admin-up`.',
    comparisonTable: {
      title: 'NX-OS Layer 3 Interface Models Comparison',
      headers: ['Engineering Criterion', 'Routed Port (no switchport)', 'L3 Subinterface (Eth1/x.y)', 'Switched Trunk + SVI (VlanN)'],
      rows: [
        ['STP Participation', 'None (pure L3 P2P boundary)', 'None (dot1Q L3 encapsulation)', 'Full Rapid-PVST+/MST per VLAN'],
        ['Internal VLAN Consumption', 'Consumes 1 internal VLAN from 3968–4094', 'Consumes 1 internal VLAN per subinterface', 'Uses explicit user VLAN ID (1–3967)'],
        ['Multi-Host L2 Bridging', 'No (single P2P L3 adjacency)', 'No (per-VLAN L3 adjacency only)', 'Yes (multiple access/trunk hosts)'],
        ['VRF-Lite Scalability', '1 VRF per physical link/LAG', 'High (many VRFs over 1 physical uplink)', 'Requires switchwide VLAN + SVI'],
        ['Failure Blast Radius', 'Isolated to single L3 link', 'Isolated to subinterface / parent link', 'Spans L2 broadcast domain']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Subinterface Ethernet1/50.101 remains down/down or rejects IP configuration after creation',
        causes: ['Parent interface Ethernet1/50 is still in default `switchport` mode or administratively `shutdown`.', 'Encapsulation VLAN ID 101 conflicts with an already-configured global Layer 2 `vlan 101` carrying switched traffic on the same port.'],
        resolution: ['Verify `show interface Ethernet1/50 switchport` reports disabled (`no switchport`) and parent link is `up/up`.', 'Ensure `encapsulation dot1q 101` is not overlapping an active L2 trunk VLAN on the same physical port; move conflicting L2 VLANs off the routed parent.']
      },
      {
        symptom: 'Creating a routed port or subinterface fails with internal VLAN exhaustion error',
        causes: ['Too many routed ports/subinterfaces exceeded the default 128 internal VLAN block (`3968–4094`).', 'Enterprise migrated user VLANs inside `3968–4094` or reserved block overlaps manual VLAN definitions.'],
        resolution: ['Inspect `show vlan internal usage` to count allocated internal VLANs and reclaim unused subinterfaces.', 'If >128 routed interfaces or custom ranges are required, plan a maintenance window to relocate the pool via `system vlan <start> reserve`.']
      }
    ],
    labExercise: {
      title: 'Lab: Routed Spine Uplink vs L3 Subinterface Provisioning',
      objectives: ['Differentiate internal VLAN allocation for `no switchport` interfaces versus explicit user VLANs', 'Configure a routed `/31` P2P interface and an 802.1Q L3 subinterface cleanly'],
      steps: [
        'Inspect `show system internal vlan` / `show vlan internal usage` before adding any L3 interfaces to establish baseline internal VLAN consumption.',
        'Configure `Ethernet1/49` with `no switchport`, `mtu 9216`, and `10.255.1.0/31`; verify STP does not list `Eth1/49`.',
        'Configure `Ethernet1/50` as a routed parent with `Ethernet1/50.101` (`encapsulation dot1q 101`) and observe the new internal VLAN ID assigned.'
      ]
    },
    interviewQA: [
      { q: 'Why does a Cisco Nexus 9000 routed port (`no switchport`) still appear in `show vlan internal usage`?', a: 'B1-B2: The switch hardware uses an internal VLAN ID behind the scenes to represent every Layer 3 routed interface in its ASIC forwarding tables. Senior Detail: Cloud Scale forwarding pipelines unify Layer 2 and Layer 3 lookups around internal bridge-domain/VLAN descriptors. NX-OS automatically allocates an ID from the reserved `3968–4094` pool whenever `no switchport` or a subinterface is created, without exposing STP or L2 flooding externally.', difficulty: 'Senior' },
      { q: 'When should you prefer an 802.1Q Layer 3 subinterface over a switched trunk + SVI on NX-OS?', a: 'B1-B2: Use L3 subinterfaces for point-to-point VRF-Lite uplinks to firewalls or WAN routers where no Layer 2 bridging is needed. Senior Detail: Subinterfaces eliminate STP state machines, MAC-table learning across the link, and switchwide VLAN database sprawl. SVIs should be reserved for multi-host L2 segments (servers/hypervisors) or vPC-connected peer topologies.', difficulty: 'Senior' },
      { q: 'What happens to existing configuration if you execute `no switchport` on an interface that previously carried trunk commands?', a: 'B1-B2: NX-OS strips the Layer 2 switchport and trunk commands from that interface immediately. Senior Detail: Changing between L2 and L3 modes is destructive at the interface stanza level—`switchport trunk allowed vlan` and STP settings are removed, and any reverse change (`switchport`) removes `ip address` and routing subcommands. Always checkpoint before mode transitions.', difficulty: 'Senior' },
      { q: 'Why does NX-OS reject adding a `no switchport` physical interface into an existing Layer 2 Port-Channel?', a: 'B1-B2: All physical member ports in a Port-Channel must share the exact same Layer 2 or Layer 3 mode as the Port-Channel interface. Senior Detail: NX-OS validates `switchport` parity before bundling members into hardware LAG tables; mixing routed and switched members causes an immediate type-mismatch suspension and prevents LACP bundle formation.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x)', url: REFS.nxInterfaces104 },
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 }
    ]
  });

  // =========================================================================
  // 2. nx5d2a-l3-svi-architecture
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3, {
    id: 'nx5d2a-l3-svi-architecture',
    title: 'SVI Architecture: feature interface-vlan, ip redirects, no autostate & Hardware ARP Adjacency',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master NX-OS Switch Virtual Interface (SVI) activation lifecycle, autostate suppression, ICMP redirect mitigation, and Cloud Scale ASIC ARP/adjacency programming for multi-host server subnets.',
    tags: ['NX-OS', 'SVI', 'interface-vlan', 'Autostate', 'ICMP Redirects', 'ARP Adjacency'],
    overview: 'A **Switch Virtual Interface (SVI)** (`interface Vlan<N>`) provides the Layer 3 default gateway and inter-VLAN routing boundary for bridged workloads inside a Nexus VLAN. Unlike campus IOS switches where `interface Vlan` commands exist natively, NX-OS gates SVI creation behind `feature interface-vlan`, enforces strict **Autostate** liveness rules, relies on hardware **ARP-to-Adjacency** programming inside the Cloud Scale ASIC, and requires disabling **ICMP redirects** (`no ip redirects`) to protect the supervisor CPU (CoPP) and prevent asymmetric gateway anomalies.',
    keyConcepts: [
      { term: 'feature interface-vlan & Autostate State Machine', detail: 'Without `feature interface-vlan`, NX-OS rejects `interface Vlan<N>` CLI syntax. Once created, an SVI stays `line protocol down (Autostate)` unless `vlan <N>` exists in `active` state and at least one port carrying that VLAN is in STP `FWD` state. Configuring `no autostate` forces the SVI `up/up` even when all member access/trunk ports are down (useful for loopback-like reachability or pre-staging), provided the VLAN itself is active.' },
      { term: 'Disabling ip redirects on Data Center SVIs', detail: 'When a host sends traffic to an SVI that routes out the *same* SVI subnet (common with firewalls, load balancers, or dual-router hops), `ip redirects` instructs the control plane to generate ICMP Redirect messages (`Type 5`). In modern data centers, Cisco recommends `no ip redirects` on SVIs to prevent CoPP CPU spikes, host route-cache poisoning, and FHRP/vPC confusion.' },
      { term: 'Hardware Forwarding & ARP Adjacency Programming', detail: 'When an SVI resolves an attached host via ARP (`RFC 826`), NX-OS programs a `/32` host adjacency entry directly into the Cloud Scale ASIC L3 host/adjacency table (`show ip arp` + `show forwarding adjacency`). Subsequent packets switch at wire rate in hardware without punting to the CPU unless ARP ages out or needs gleaning.' }
    ],
    architectureDetails: [
      { term: 'SVI Creation Order & MAC Assignment', title: 'SVI Creation Order & MAC Assignment', detail: 'All SVIs on a Nexus switch share the chassis system MAC (`show interface Vlan100 | include Hardware`) unless customized via `mac-address` or synthesized via FHRP/Anycast Gateway. Always define `vlan <N>` (`state active`, `no shutdown`) before or alongside `interface Vlan<N>` so hardware VLAN tables allocate cleanly.' },
      { term: 'MTU Alignment Across L2 & L3', title: 'MTU Alignment Across L2 & L3', detail: 'An SVI’s `mtu` (default `1500`) must align with physical L2 ports (`mtu 9216`) when jumbo frames are routed between server VLANs. If `interface Vlan100` remains at `1500` while hosts send `9000`-byte frames across subnets, NX-OS fragments or drops `DF=1` packets in CPU/hardware with ICMP `Frag Needed`.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Applying `no autostate` on an SVI connected to an isolated ToR keeps its `/24` connected route advertised into OSPF/BGP even when every downstream server port is down, blackholing inbound traffic if the host is dual-homed elsewhere. Additionally, disabling `feature interface-vlan` deletes every `interface Vlan<N>` stanza on the switch.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Capture `checkpoint pre-svi-chg` before altering `no autostate`, `mtu`, or `ip redirects` on live SVIs. If downstream hosts lose gateway reachability or routing advertises a blackholed SVI prefix, re-enable `autostate` under `interface Vlan<N>` or execute `rollback running-config checkpoint pre-svi-chg`.' }
    ],
    cliConfigs: [
      {
        title: 'Hardened Data Center SVI Provisioning on NX-OS (Simulated evidence)',
        label: 'Hardened Data Center SVI Provisioning on NX-OS (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
feature interface-vlan
!
vlan 100
  name APP_TIER_PROD
  state active
  no shutdown
!
interface Vlan100
  description GW-APP-TIER-PROD
  no shutdown
  mtu 9216
  no ip redirects
  ip address 10.100.10.2/24`
      },
      {
        title: 'Verify SVI Liveness, Autostate & Hardware ARP Adjacency (Simulated evidence)',
        label: 'Verify SVI Liveness, Autostate & Hardware ARP Adjacency (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface Vlan100
show ip interface Vlan100
show ip arp interface Vlan100
show forwarding adjacency interface Vlan100`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface Vlan100` reports `Vlan100 is up, line protocol is up` with `MTU 9216`, `show ip interface Vlan100` shows `IP redirects: disabled`, and `show ip arp` + `show forwarding adjacency` display resolved host MAC entries programmed into hardware.',
    comparisonTable: {
      title: 'NX-OS SVI Autostate Modes & Operational Impact',
      headers: ['Setting', 'SVI Up Condition', 'IGP/BGP Advertisement Impact', 'Recommended DC Use Case'],
      rows: [
        ['autostate (Default)', 'VLAN active + >=1 forwarding port in STP FWD', 'Route withdrawn automatically if all VLAN ports fail', 'Standard server/access VLAN gateways'],
        ['no autostate', 'VLAN exists and is active/no shutdown (even with 0 FWD ports)', 'Route remains advertised in RIB/IGP/BGP', 'Loopback-like SVI test or isolated transit handoff with care']
      ]
    },
    troubleshooting: [
      {
        symptom: 'SVI interface Vlan100 shows admin up but line protocol down (Autostate) despite server ports connected',
        causes: ['VLAN 100 is missing from `vlan` database, set to `state suspend`, or shut down (`shutdown` under `vlan 100`).', 'All trunk/access ports carrying VLAN 100 are in STP `BLK` state or exclude VLAN 100 from `switchport trunk allowed vlan`.'],
        resolution: ['Run `show vlan id 100` to confirm `active` status and verify at least one forwarding port is listed.', 'Verify `show spanning-tree vlan 100` shows at least one port in `FWD`; ensure `no shutdown` is configured on both `vlan 100` and `interface Vlan100`.']
      },
      {
        symptom: 'High CoPP glean/redirect CPU drops and intermittent latency when routing between firewall and servers on the same SVI',
        causes: ['`ip redirects` is enabled on the SVI, forcing NX-OS to punt traffic and generate ICMP Redirect packets via CPU.', 'Unresolved host IPs inside the `/24` trigger continuous ARP gleaning against CoPP rate limiters.'],
        resolution: ['Apply `no ip redirects` on all data center SVIs (`interface Vlan<N>`).', 'Inspect `show policy-map interface control-plane` for `glean` or `redirect` drops and clean up stale/unreachable destination scans.']
      }
    ],
    labExercise: {
      title: 'Lab: SVI Autostate Verification & ARP Hardware Adjacency Inspection',
      objectives: ['Observe SVI transition from `down (Autostate)` to `up/up` when a forwarding port enters STP `FWD`', 'Inspect hardware adjacency installation for an attached host ARP entry'],
      steps: [
        'Enable `feature interface-vlan`, create `vlan 100`, and create `interface Vlan100` with no active ports; record `show interface Vlan100` state.',
        'Bring up an access port in `vlan 100` (or unshut a trunk carrying `100`) and verify `Vlan100` transitions to `up/up`.',
        'Configure `no ip redirects`, ping a connected host (`10.100.10.50`), and compare `show ip arp` against `show forwarding adjacency`.'
      ]
    },
    interviewQA: [
      { q: 'Why does an NX-OS SVI stay `line protocol down` even after `no shutdown` and `ip address` are configured?', a: 'B1-B2: By default, NX-OS Autostate keeps the SVI down until at least one port in that VLAN is actively forwarding traffic. Senior Detail: To prevent advertising an unreachable subnet into OSPF or BGP, the SVI requires `vlan <N>` to exist in `active` state plus at least one physical/Port-Channel interface (or vPC peer-link carrying that VLAN) in STP `FWD` state—unless `no autostate` explicitly overrides this behavior.', difficulty: 'Senior' },
      { q: 'Why is `no ip redirects` standard practice on Nexus Data Center SVIs?', a: 'B1-B2: Sending ICMP redirects punts transit traffic to the switch CPU and can confuse hosts or firewalls on shared segments. Senior Detail: When traffic enters and exits the same SVI subnet (such as hairpinning through an inline appliance), ICMP Redirect generation hits CoPP CPU limits, leaks topology details, and conflicts with FHRP/vPC virtual MAC forwarding semantics.', difficulty: 'Senior' },
      { q: 'What happens to existing SVIs if an engineer accidentally executes `no feature interface-vlan`?', a: 'B1-B2: NX-OS immediately removes every `interface Vlan` configuration and drops all SVI routing on the switch. Senior Detail: Disabling an NX-OS `feature` tears down all associated daemon state and configuration stanzas without preserving them in `running-config`. Recovery requires re-enabling `feature interface-vlan` and rolling back to a saved checkpoint.', difficulty: 'Senior' },
      { q: 'How does the Nexus Cloud Scale ASIC avoid sending every routed packet to the CPU after the first ARP resolution?', a: 'B1-B2: Once ARP resolves the host MAC, NX-OS programs a hardware adjacency entry into the ASIC forwarding table. Senior Detail: The initial packet to an unknown connected host hits a `glean` adjacency that punts to the CPU ARP process (`RFC 826`). As soon as the ARP reply arrives, NX-OS installs the L2 rewrite header (dst-MAC, src-MAC, VLAN) into the ASIC `forwarding adjacency` table for line-rate hardware routing.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x)', url: REFS.nxInterfaces104 },
      { label: 'RFC 826 — An Ethernet Address Resolution Protocol (ARP)', url: REFS.rfc826 }
    ]
  });

  // =========================================================================
  // 3. nx5d2a-l3-vrf-vrflite
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3, {
    id: 'nx5d2a-l3-vrf-vrflite',
    title: 'VRF & VRF-Lite on NX-OS: vrf context, Management vs Tenant VRFs & Route-Leaking Risks',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Design multi-tenant Layer 3 table isolation on Nexus 9000 using vrf context, management VRF separation, VRF-Lite 802.1Q trunking, and controlled route-leaking guardrails.',
    tags: ['NX-OS', 'VRF', 'VRF-Lite', 'vrf context', 'management VRF', 'Route Leaking'],
    overview: '**Virtual Routing and Forwarding (VRF)** partitions a single physical Nexus switch into multiple independent Layer 3 routing tables (RIBs), FIBs, and ARP caches. NX-OS ships with two built-in tables—`default` (for global data-plane routing) and `management` (dedicated exclusively to the out-of-band `mgmt0` interface)—and uses `vrf context <name>` to instantiate tenant **VRF-Lite** domains without requiring MPLS labels across campus or data center cores.',
    keyConcepts: [
      { term: 'NX-OS vrf context & Mandatory Configuration Ordering', detail: 'In NX-OS, VRFs are defined via `vrf context <NAME>` rather than IOS `ip vrf` or `vrf definition`. Crucially, applying `vrf member <NAME>` to a routed port, subinterface, or SVI **immediately deletes any existing `ip address`** on that interface—always bind `vrf member` *before* assigning IP addresses.' },
      { term: 'management VRF vs default & Tenant VRFs', detail: 'The `mgmt0` out-of-band Ethernet port sits permanently inside `vrf context management`, preventing management SSH/TACACS+/Syslog/SNMP traffic from leaking into production data-plane forwarding tables (`default` or tenant VRFs). Routing protocols like BGP/OSPF do not cross between `management` and data VRFs.' },
      { term: 'VRF-Lite & Inter-VRF Route-Leaking Risks', detail: 'VRF-Lite extends VRFs hop-by-hop across `802.1Q` subinterfaces (`Eth1/1.10` in VRF-A, `Eth1/1.20` in VRF-B) toward firewalls or upstream PE routers. Leaking routes internally between VRFs (via BGP `route-target` import/export or `ip route ... vrf`) bypasses external firewall inspection and introduces severe **asymmetric routing** and overlapping-IP collision risks.' }
    ],
    architectureDetails: [
      { term: 'Protocol & Service VRF Awareness', title: 'Protocol & Service VRF Awareness', detail: 'Every operational tool and routing process on NX-OS is VRF-scoped: `ping <ip> vrf <name>`, `traceroute <ip> vrf <name>`, `show ip route vrf <name>`, `router ospf <tag> -> vrf <name>`, and `router bgp <asn> -> vrf <name>`. Omitting `vrf <name>` queries `default` and frequently misleads engineers during troubleshooting.' },
      { term: 'Hardware VRF Table Partitioning', title: 'Hardware VRF Table Partitioning', detail: 'Each `vrf context` receives a unique hardware VRF ID inside the Cloud Scale ASIC LPM/host tables, allowing identical RFC 1918 subnets (e.g., `10.10.0.0/24`) to coexist concurrently in `VRF-TENANT-A` and `VRF-TENANT-B` without cross-table packet forwarding.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never apply `vrf member <name>` to a live SVI or routed uplink during production hours expecting the existing IP configuration to stay intact—NX-OS purges the IPv4/IPv6 addresses upon VRF binding, causing an instant L3 outage. Similarly, never configure direct NX-OS inter-VRF route leaking between DMZ and Internal VRFs if policy requires stateful firewall traversal.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Record `show running-config interface <intf>` and create `checkpoint pre-vrf-chg` before binding `vrf member` or adding BGP `import`/`export` route-maps. If tenant isolation breaks or an interface loses its IP, re-apply the captured IP/protocol stanza in the target VRF or execute `rollback running-config checkpoint pre-vrf-chg`.' }
    ],
    cliConfigs: [
      {
        title: 'Tenant VRF-Lite Context & Ordered Interface Binding (Simulated evidence)',
        label: 'Tenant VRF-Lite Context & Ordered Interface Binding (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
vrf context TENANT_FINANCE
  ip route 0.0.0.0/0 172.16.200.2
!
interface Ethernet1/50.200
  description VRF-LITE-FINANCE-TO-FW
  encapsulation dot1q 200
  vrf member TENANT_FINANCE
  ip address 172.16.200.1/30
  no shutdown
!
interface Vlan210
  description FIN-APP-GW
  vrf member TENANT_FINANCE
  no ip redirects
  ip address 10.210.10.1/24
  no shutdown`
      },
      {
        title: 'Verify VRF Table Isolation & Management VRF Separation (Simulated evidence)',
        label: 'Verify VRF Table Isolation & Management VRF Separation (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vrf
show vrf interface
show ip route vrf TENANT_FINANCE
show ip route vrf management
ping 172.16.200.2 vrf TENANT_FINANCE`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vrf` displays `default`, `management`, and `TENANT_FINANCE` in `Up` state; `show vrf interface` confirms `Ethernet1/50.200` and `Vlan210` belong to `TENANT_FINANCE` while `mgmt0` remains isolated in `management`; `show ip route vrf TENANT_FINANCE` shows `0.0.0.0/0` via `172.16.200.2` and `10.210.10.0/24` connected.',
    comparisonTable: {
      title: 'NX-OS VRF Table Types & Operational Boundaries',
      headers: ['VRF Table', 'Primary Purpose', 'Interfaces Allowed', 'Cross-VRF Forwarding Behavior'],
      rows: [
        ['default', 'Global underlay / non-segmented L3 routing', 'Routed ports, subinterfaces, SVIs, Loopbacks', 'Isolated from tenant and management VRFs'],
        ['management', 'Dedicated out-of-band control/management plane', 'mgmt0 physical OOB port only', 'Strictly isolated; never routes data-plane traffic'],
        ['vrf context <TENANT>', 'Multi-tenant or security-zone L3 segmentation', 'Any L3 port, subinterface, SVI, Loopback', 'Isolated unless explicit route-leaking or external FW hairpins']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Interface lost its IP address and dropped from OSPF/BGP immediately after VRF assignment',
        causes: ['An engineer executed `vrf member <name>` on an interface that already had an `ip address` configured.', 'Automation template applied `ip address` before `vrf member`, causing NX-OS to purge the IP on the subsequent line.'],
        resolution: ['Always order `vrf member <name>` strictly before `ip address` and routing interface parameters in CLI and templates.', 'Re-apply `ip address` and interface routing commands (`ip router ospf` / `hsrp`) and verify with `show ip interface brief vrf <name>`.']
      },
      {
        symptom: 'Ping to tenant gateway fails with "Network is unreachable" despite SVI Vlan210 showing up/up',
        causes: ['Operator ran `ping 10.210.10.1` without specifying `vrf TENANT_FINANCE`, querying the `default` routing table.', 'Static or BGP return route is missing inside `vrf context TENANT_FINANCE`.'],
        resolution: ['Always include `vrf TENANT_FINANCE` in `ping`, `traceroute`, and `show ip route` commands.', 'Verify end-to-end prefix presence in `show ip route vrf TENANT_FINANCE` and confirm the next-hop firewall/router points back into the matching VRF-Lite subinterface.']
      }
    ],
    labExercise: {
      title: 'Lab: VRF-Lite Multi-Tenant Isolation & Management VRF Verification',
      objectives: ['Prove strict IP/RIB isolation between `default`, `management`, and a custom `vrf context`', 'Validate NX-OS `vrf member` configuration ordering rules'],
      steps: [
        'Create `vrf context TENANT_FINANCE` and verify `show vrf` assigns a distinct VRF-ID alongside `default` and `management`.',
        'Bind `interface Vlan210` and `Ethernet1/50.200` to `TENANT_FINANCE` using `vrf member` before `ip address`, and verify `show ip interface brief` vs `show ip interface brief vrf TENANT_FINANCE`.',
        'Confirm `show ip route vrf management` contains only OOB `mgmt0` subnets and zero `TENANT_FINANCE` prefixes.'
      ]
    },
    interviewQA: [
      { q: 'Why does NX-OS remove an interface’s IP address when you enter `vrf member <name>`?', a: 'B1-B2: Changing an interface’s VRF moves it to a completely different routing table, so NX-OS clears the old IP to prevent conflicts. Senior Detail: Because different VRFs can legitimately reuse overlapping RFC 1918 subnets, leaving an old `default`-VRF address intact while moving the interface into a tenant VRF could corrupt RIB/FIB entries or leak traffic. Therefore `vrf member` must always precede `ip address`.', difficulty: 'Senior' },
      { q: 'Why does Cisco Nexus keep `mgmt0` inside a dedicated `management` VRF?', a: 'B1-B2: It separates out-of-band SSH, AAA, and telemetry traffic from production data-plane routing tables. Senior Detail: Isolating `mgmt0` in `vrf context management` ensures a BGP/OSPF outage, default-route hijack, or tenant loop in the data plane cannot blackhole OOB management access, and management packets never accidentally transit production ASIC uplinks.', difficulty: 'Senior' },
      { q: 'What architectural risks arise when you leak routes directly between two VRFs on a Nexus leaf instead of hair-pinning through a firewall?', a: 'B1-B2: Direct switch-level route leaking bypasses stateful security inspection and can cause asymmetric routing drops. Senior Detail: Inter-VRF route leaking (`import`/`export` via BGP VPNv4 or static cross-VRF routes) forwards packets at wire rate inside the ASIC without ACL/stateful firewall enforcement, breaks if both VRFs hold overlapping IP ranges, and easily creates asymmetric paths if return traffic takes a firewall while forward traffic leaks directly.', difficulty: 'Principal' },
      { q: 'How does VRF-Lite maintain isolation across multiple hops without running MPLS?', a: 'B1-B2: It maps each VRF to a separate IEEE 802.1Q VLAN tag or subinterface on every link between switches and routers. Senior Detail: Without MPLS VPN labels to distinguish tenants on a single wire, VRF-Lite uses per-VRF `encapsulation dot1q <vid>` subinterfaces (or dedicated physical links) at every hop so each device places incoming frames directly into the matching local VRF table.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 },
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x)', url: REFS.nxInterfaces104 }
    ]
  });

  // =========================================================================
  // 4. nx5d2a-l3-static-nexthop-res
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3, {
    id: 'nx5d2a-l3-static-nexthop-res',
    title: 'Static Routing, Floating Static & Recursive Next-Hop Resolution on NX-OS',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer deterministic static routes, administrative-distance floating backups, Null0 loop prevention, and recursive next-hop resolution across NX-OS RIB and hardware FIB tables.',
    tags: ['NX-OS', 'Static Routing', 'Floating Static', 'Recursive Lookup', 'RIB vs FIB', 'Null0'],
    overview: 'Even in dynamic Spine-Leaf fabrics, **static routing** remains essential on NX-OS for `management` VRF gateways, out-of-band jump hosts, `Null0` aggregate blackholes, and backup **floating static** paths. Understanding how NX-OS configures static routes inside `vrf context` blocks, evaluates **Administrative Distance (AD)**, resolves **recursive next-hops** through IGP/BGP routes, and translates RIB entries into `show forwarding ipv4 route` prevents silent blackholing and routing loops.',
    keyConcepts: [
      { term: 'VRF-Scoped ip route Syntax & Administrative Distance', detail: 'In NX-OS, static routes for `default` VRF sit in global config, whereas tenant or `management` static routes sit *inside* `vrf context <name>`. Appending an explicit AD (`1–255`, default `1`) creates a **floating static** route (e.g., AD `210` behind OSPF AD `110` or eBGP AD `20`) that stays dormant in the RIB until the dynamic route withdraws.' },
      { term: 'Recursive Next-Hop Resolution & Proxy-ARP Pitfalls', detail: 'When a static route specifies only a next-hop IP (`ip route 10.50.0.0/16 10.255.1.5`) that is *not* directly connected, NX-OS performs a **recursive lookup** in the RIB to locate the outgoing interface toward `10.255.1.5`. Avoid pointing static routes to a bare multi-access interface without a next-hop IP (e.g., `Ethernet1/1`), which forces Proxy-ARP and bloats host ARP caches.' },
      { term: 'Null0 Summary Blackholing & Object Tracking', detail: 'Pairing an aggregate summary static route to `Null0` prevents packet ping-pong loops when only partial child subnets exist. For Ethernet WAN/firewall static routes where the physical port stays `up` during upstream failures, bind `track <obj-id>` (`ip route ... track 10`) so IP SLA or interface tracking withdraws the static route automatically.' }
    ],
    architectureDetails: [
      { term: 'RIB vs FIB Forwarding Verification', title: 'RIB vs FIB Forwarding Verification', detail: 'The **URIB** (`show ip route`) holds the winning control-plane prefix and recursive next-hop chain, while the **UFIB** (`show forwarding ipv4 route`) holds the flattened hardware egress adjacency used by the Cloud Scale ASIC. Always confirm recursive resolution succeeded in both tables before declaring a static path operational.' },
      { term: 'Permanent Static Routes vs Dynamic Withdrawal', title: 'Permanent Static Routes vs Dynamic Withdrawal', detail: 'By default, NX-OS withdraws a static route when its recursive next-hop becomes unreachable or its exit interface goes down. Adding the `permanent` keyword forces installation regardless of link state—useful only for specific lab/monitoring stubs, and dangerous in production failover designs.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never configure a floating static route with an Administrative Distance equal to or lower than the primary routing protocol (`AD <= 20` against eBGP or `AD <= 110` against OSPF), or the static route will preempt dynamic routing immediately. Additionally, ensure recursive next-hops cannot resolve via a default route `0.0.0.0/0` (`no ip route ...` loop) unless intended.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Capture `checkpoint pre-static-route` before adding or re-weighting static routes in `default` or tenant VRFs. If traffic blackholes or loops via recursive resolution, remove the new statement with `no ip route <prefix> <mask> <nh>` inside the matching `vrf context` or run `rollback running-config checkpoint pre-static-route`.' }
    ],
    cliConfigs: [
      {
        title: 'Floating Static, Recursive Next-Hop & Null0 Blackhole (Simulated evidence)',
        label: 'Floating Static, Recursive Next-Hop & Null0 Blackhole (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Default VRF aggregate Null0 & tracked floating static ===
ip route 10.50.0.0/16 Null0 250
ip route 10.60.0.0/16 10.255.1.1 210 name BACKUP-VIA-SPINE01
!
! === Management VRF default gateway ===
vrf context management
  ip route 0.0.0.0/0 10.254.0.1
!
! === Tenant VRF tracked primary + floating backup ===
track 10 ip route 172.16.10.0/30 reachability
vrf context TENANT_APP
  ip route 0.0.0.0/0 172.16.10.2 track 10
  ip route 0.0.0.0/0 172.16.20.2 220`
      },
      {
        title: 'Verify RIB Recursive Resolution vs Hardware FIB Installation (Simulated evidence)',
        label: 'Verify RIB Recursive Resolution vs Hardware FIB Installation (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show ip route static
show ip route 10.60.0.0/16 detail
show forwarding ipv4 route 10.60.0.0/16
show ip route vrf TENANT_APP 0.0.0.0/0`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route 10.60.0.0/16 detail` shows recursive resolution of `10.255.1.1` through its connected/IGP path only if no lower-AD route exists, `show forwarding ipv4 route` displays the flattened egress interface and adjacency, and `show ip route vrf TENANT_APP` shows `172.16.10.2` active while `172.16.20.2` (`AD 220`) stays in standby until `track 10` goes `Down`.',
    troubleshooting: [
      {
        symptom: 'Floating static route with AD 210 never appears in RIB even though primary OSPF path failed',
        causes: ['Next-hop IP of the floating static route is unreachable (no connected or IGP route covers the next-hop).', 'Bound `track` object is in `Down` state, suppressing installation even during backup need.'],
        resolution: ['Verify `show ip route <next-hop>` resolves cleanly and `show track <id>` reports `UP`.', 'Use `show ip static-route` to inspect inactive static routes and their exact suppression reason (e.g., `NH unreachable` or `Track down`).']
      },
      {
        symptom: 'Static route configured on global prompt fails to route `mgmt0` or tenant VRF traffic',
        causes: ['Static route was entered in global `default` VRF instead of inside `vrf context management` or `vrf context <tenant>`.'],
        resolution: ['Remove the misplaced global route (`no ip route ...`) and re-enter it under `vrf context management` or the intended tenant VRF.', 'Verify installation with `show ip route vrf management` and test reachability with `ping <dst> vrf management`.']
      }
    ],
    labExercise: {
      title: 'Lab: Recursive Next-Hop Resolution & Tracked Floating Static Failover',
      objectives: ['Observe how NX-OS flattens a recursive static route from URIB into UFIB', 'Test automatic failover from a tracked primary static route to an AD-220 floating static'],
      steps: [
        'Configure a static route pointing to a remote loopback (`10.255.255.1`) learned via OSPF and inspect `show ip route <prefix> detail` vs `show forwarding ipv4 route <prefix>`.',
        'Configure a `track` object monitoring a primary firewall transit prefix and bind a primary static route (`AD 1`) plus a backup static (`AD 220`) in `vrf context TENANT_APP`.',
        'Shut down the primary transit interface, verify `show track` transitions to `Down`, and confirm the `AD 220` route installs into URIB and UFIB.'
      ]
    },
    interviewQA: [
      { q: 'What is the difference between `show ip route` and `show forwarding ipv4 route` on NX-OS?', a: 'B1-B2: `show ip route` displays the control-plane Routing Information Base (RIB), whereas `show forwarding ipv4 route` shows the flattened Forwarding Information Base (FIB) used to program hardware. Senior Detail: In the URIB, a route may point recursively to an indirect next-hop IP. The UFIB resolves that recursion down to the concrete egress interface(s), L2 rewrite adjacency, and ECMP hash buckets that the Cloud Scale ASIC uses at line rate.', difficulty: 'Senior' },
      { q: 'Why should you avoid configuring an Ethernet static route using only an egress interface (`ip route 10.0.0.0/8 Ethernet1/1`) without a next-hop IP?', a: 'B1-B2: Without a next-hop IP on a broadcast Ethernet interface, the switch treats the whole destination prefix as directly attached and relies on Proxy-ARP. Senior Detail: Every unique destination IP inside `10.0.0.0/8` triggers an ARP request on `Ethernet1/1`; if the upstream device answers via Proxy-ARP, the Nexus switch caches thousands of `/32` ARP and host-adjacency entries, exhausting hardware ARP/host tables and hammering CoPP.', difficulty: 'Principal' },
      { q: 'How does NX-OS prevent a floating static route from accidentally overriding eBGP or OSPF during normal operation?', a: 'B1-B2: By assigning the floating static route an Administrative Distance higher than the dynamic protocol’s AD. Senior Detail: On NX-OS, eBGP uses AD `20`, OSPF uses `110`, and iBGP uses `200`, while static routes default to `1`. Setting the backup static route to `210` or `220` keeps it inactive in the RIB until the dynamic route disappears.', difficulty: 'Senior' },
      { q: 'Why does a static route with a `track` object solve silent Ethernet blackholing better than interface link-down detection alone?', a: 'B1-B2: An Ethernet port connected through a switch or optical transport can remain physically `up` even when the remote next-hop router has failed. Senior Detail: Binding `track <id>` (monitoring reachability via IP SLA or a specific transit route) forces NX-OS to withdraw the static route from URIB/UFIB whenever logical end-to-end reachability fails, allowing a floating backup path to take over.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });


  // =========================================================================
  // 5. nx5d2a-l3-ospf-nxos
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3, {
    id: 'nx5d2a-l3-ospf-nxos',
    title: 'OSPF on NX-OS: feature ospf, Point-to-Point Links, BFD, Graceful-Restart & RIB vs FIB',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Architect OSPFv2 underlays on Cisco NX-OS using interface-level area bindings, network point-to-point optimization, BFD fast failure detection, graceful-restart, and RIB-to-FIB convergence checks.',
    tags: ['NX-OS', 'OSPF', 'RFC 2328', 'Point-to-Point', 'Graceful Restart', 'BFD'],
    overview: 'Unlike classic IOS where `network <ip> <wildcard> area <id>` matches interfaces implicitly, **OSPFv2 on Cisco NX-OS** (`RFC 2328`) requires `feature ospf` and uses an **interface-first activation model** (`ip router ospf <tag> area <area>`). In Spine-Leaf data center underlays, pairing `ip ospf network point-to-point` with `passive-interface default`, hardware-assisted **BFD**, and **Graceful Restart (NSF)** removes unnecessary DR/BDR elections, shrinks LSDB Type-2 overhead, and accelerates RIB/FIB convergence during link or supervisor events.',
    keyConcepts: [
      { term: 'Interface-Driven OSPF Activation & Passive Default', detail: 'Under `router ospf UNDERLAY`, NX-OS recommends setting `passive-interface default` globally so server-facing SVIs advertise subnets without forming rogue adjacencies, then selectively applying `no ip ospf passive-interface` and `ip router ospf UNDERLAY area 0.0.0.0` on spine/leaf uplinks.' },
      { term: 'ip ospf network point-to-point Optimization', detail: 'Ethernet ports default to OSPF `BROADCAST` network type, triggering a 40-second Wait timer for DR/BDR election and generating Type-2 Network LSAs on every P2P link. Setting `ip ospf network point-to-point` on routed spine/leaf `/31` links eliminates DR/BDR election and halves LSDB churn.' },
      { term: 'Graceful Restart (RFC 3623) & BFD Integration', detail: 'Enabling `graceful-restart` (enabled by default in many NX-OS releases) preserves hardware FIB forwarding entries across a planned supervisor switchover or ISSU while the OSPF process restarts and re-syncs LSAs via Grace-LSAs. Meanwhile, `ip ospf bfd` detects physical/optical brownouts in milliseconds without waiting for 40-second Dead intervals.' }
    ],
    architectureDetails: [
      { term: 'Explicit Router-ID & Reference Bandwidth', title: 'Explicit Router-ID & Reference Bandwidth', detail: 'NX-OS defaults OSPF `auto-cost reference-bandwidth` to `40 Gbps` (40000 Mbps) on Nexus platforms—meaning 100G and 400G spine uplinks tie at cost `1` unless raised (e.g., `auto-cost reference-bandwidth 400000` in Mbps or `400 Gbps`). Always pin `router-id` to Loopback0 so router-ID never flaps with interface states.' },
      { term: 'OSPF RIB vs Hardware FIB Convergence', title: 'OSPF RIB vs Hardware FIB Convergence', detail: 'After SPF calculation completes (`show ip ospf spf-runs`), OSPF installs best and ECMP paths into URIB (`show ip route ospf`), which UFIB (`show forwarding ipv4 route`) programs into ASIC adjacency groups. Tune `timers throttle spf` and `timers lsa-arrival` conservatively to prevent micro-loops during flapping links.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Both ends of a Spine-Leaf OSPF link must share identical `mtu` (e.g., `mtu 9216`), `network` type (`point-to-point` vs `broadcast`), area ID, and authentication before forming `FULL` state; an MTU mismatch stalls adjacencies permanently in `EXSTART`/`EXCHANGE`. Also verify BFD is supported and healthy on both peers before enabling `ip ospf bfd` in production.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Capture `checkpoint pre-ospf-chg` and record `show ip ospf neighbors` before modifying `network point-to-point`, `reference-bandwidth`, or `bfd` on live fabric links. If an adjacency drops into `EXSTART` or `INIT`, revert the interface parameter (`no ip ospf network point-to-point` or `no ip ospf bfd`) or execute `rollback running-config checkpoint pre-ospf-chg`.' }
    ],
    cliConfigs: [
      {
        title: 'OSPFv2 Spine-Leaf Underlay Configuration on NX-OS (Simulated evidence)',
        label: 'OSPFv2 Spine-Leaf Underlay Configuration on NX-OS (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
feature ospf
feature bfd
!
router ospf UNDERLAY
  router-id 10.255.255.11
  auto-cost reference-bandwidth 400 Gbps
  passive-interface default
  maximum-paths 8
  graceful-restart
  bfd
!
interface loopback0
  ip address 10.255.255.11/32
  ip router ospf UNDERLAY area 0.0.0.0
!
interface Ethernet1/49
  description P2P-TO-SPINE01
  no switchport
  mtu 9216
  ip address 10.255.1.0/31
  ip ospf network point-to-point
  no ip ospf passive-interface
  ip router ospf UNDERLAY area 0.0.0.0
  no shutdown`
      },
      {
        title: 'Verify OSPF Neighbors, Interface Network Type, RIB & FIB (Simulated evidence)',
        label: 'Verify OSPF Neighbors, Interface Network Type, RIB & FIB (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show ip ospf neighbors detail
show ip ospf interface Ethernet1/49
show ip ospf database router self-originate
show ip route ospf
show forwarding ipv4 route 10.255.255.12/32`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip ospf neighbors` displays `FULL/ -` (no DR/BDR dash), `show ip ospf interface Ethernet1/49` confirms `Network Type POINT_TO_POINT`, `Cost: 4` (for 100G vs 400G ref-bw), `BFD is enabled`, and `show forwarding ipv4 route` shows matching ECMP hardware paths for remote Loopback0 `/32` prefixes.',
    comparisonTable: {
      title: 'OSPF Broadcast vs Point-to-Point Network Type on Nexus Spine-Leaf Links',
      headers: ['Parameter', 'Broadcast (NX-OS Default)', 'Point-to-Point (Recommended P2P)'],
      rows: [
        ['DR / BDR Election', 'Yes (Wait timer + DR/BDR roles)', 'None (`FULL/ -`)'],
        ['Type-2 Network LSAs', 'Generated per transit subnet', 'Eliminated (Type-1 Router LSAs only)'],
        ['Convergence Speed', 'Slower due to DR/BDR election/sync', 'Faster SPF & reduced LSDB churn'],
        ['Mismatch Risk', 'Must match on both ends or routes fail SPF', 'Must match on both ends (`ip ospf network point-to-point`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'OSPF adjacency stuck in EXSTART or EXCHANGE state between Nexus leaf and spine',
        causes: ['MTU mismatch on the link (e.g., Leaf `mtu 9216` vs Spine default `1500`) causing DBD packets to drop or fail MTU check.', 'Unidirectional jumbo frame drop across intermediate optical/transport gear.'],
        resolution: ['Compare `show interface Ethernet1/49 | include MTU` on both peers and align to `mtu 9216` end-to-end.', 'Validate jumbo reachability with `ping <peer-ip> df-bit packet-size 9188` before restarting OSPF peering (`clear ip ospf neighbor`).']
      },
      {
        symptom: 'OSPF neighbor reaches FULL state, but Loopback0 prefixes fail to install in SPF/RIB',
        causes: ['One side configured `ip ospf network point-to-point` while the peer remained `BROADCAST` (Type-1 vs Type-2 LSA topology mismatch).', 'Duplicate `router-id` configured on two leaves in the same area.'],
        resolution: ['Run `show ip ospf interface` on both neighbors and ensure identical `Network Type POINT_TO_POINT`.', 'Verify `show ip ospf` Router ID is globally unique per switch (`Loopback0` IP).']
      }
    ],
    labExercise: {
      title: 'Lab: Interface-Driven OSPFv2 Spine-Leaf Underlay with Point-to-Point & BFD',
      objectives: ['Configure `feature ospf` with `passive-interface default` and explicit `router-id`', 'Contrast LSDB Type-2 LSAs before and after setting `ip ospf network point-to-point`'],
      steps: [
        'Establish an OSPF adjacency between Leaf-1 and Spine-1 with default `BROADCAST` mode and capture `show ip ospf database network`.',
        'Apply `ip ospf network point-to-point` on both sides, verify neighbors transition to `FULL/ -`, and confirm Type-2 Network LSAs disappear.',
        'Enable `auto-cost reference-bandwidth 400 Gbps` on both devices and confirm `show ip route ospf` updates path costs consistently.'
      ]
    },
    interviewQA: [
      { q: 'Why do Spine-Leaf OSPF designs on NX-OS configure `ip ospf network point-to-point` on every routed Ethernet link?', a: 'B1-B2: It skips DR/BDR election and removes unnecessary Type-2 Network LSAs from the OSPF database. Senior Detail: On a point-to-point `/31` Ethernet link, only two routers exist. Leaving the default `BROADCAST` mode wastes time on Wait timers and creates extra Type-2 LSAs per link; `point-to-point` reduces LSDB size, simplifies SPF graph edges, and speeds convergence.', difficulty: 'Senior' },
      { q: 'What happens if one end of an OSPF link uses `network point-to-point` and the other end stays at `network broadcast`?', a: 'B1-B2: The neighbors still form a `FULL` adjacency, so the problem looks hidden, yet OSPF routes fail to install into the routing table. Senior Detail: The `BROADCAST` peer expects a Type-2 Network LSA from a DR to complete SPF link validation, while the `point-to-point` peer omits Type-2 LSAs and advertises only a Type-1 stub + point-to-point link. SPF fails bidirectional link checking and drops the paths from URIB.', difficulty: 'Principal' },
      { q: 'Why must `auto-cost reference-bandwidth` be adjusted from the NX-OS default on 100G/400G fabrics?', a: 'B1-B2: The default 40 Gbps reference bandwidth gives 40G, 100G, and 400G links the exact same OSPF cost of 1. Senior Detail: Because OSPF interface cost equals `reference-bandwidth / interface-bandwidth` with a minimum integer cost of `1`, leaving `40 Gbps` prevents OSPF from preferring a 400G spine uplink over a 40G link. Setting `400 Gbps` (or higher consistently across every router) restores accurate metric differentiation.', difficulty: 'Senior' },
      { q: 'How does OSPF Graceful Restart avoid dropping data traffic during a Nexus supervisor switchover?', a: 'B1-B2: The restarting switch asks its OSPF neighbors to keep routing through it temporarily while its control plane reloads. Senior Detail: The restarting supervisor sends Grace-LSAs (`RFC 3623`), preserves existing hardware UFIB/ASIC adjacency tables during the switchover window, and rebuilds LSDB adjacency silently—provided neighbors are Grace-Helper capable and topology stays stable during the grace period.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 },
      { label: 'RFC 2328 — OSPF Version 2', url: REFS.rfc2328 }
    ]
  });

  // =========================================================================
  // 6. nx5d2a-l3-bgp-nxos
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3, {
    id: 'nx5d2a-l3-bgp-nxos',
    title: 'BGP on NX-OS: eBGP/iBGP Spine-Leaf Underlay, maximum-paths, Route-Maps & soft-reconfiguration',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer RFC 7938 eBGP and iBGP Spine-Leaf underlays on Nexus 9000 with NX-OS explicit eBGP route-map enforcement, ECMP maximum-paths, and non-disruptive Route Refresh vs soft-reconfiguration.',
    tags: ['NX-OS', 'BGP', 'RFC 7938', 'eBGP', 'Route-Map', 'maximum-paths'],
    overview: 'Large-scale data centers increasingly adopt **eBGP** (`RFC 7938`) as the sole Spine-Leaf underlay protocol—eliminating dual-protocol IGP+BGP dependencies—or pair **iBGP** with Spine Route Reflectors atop an OSPF/IS-IS underlay. On **Cisco NX-OS**, `feature bgp` enforces critical operational rules distinct from IOS: eBGP peers reject all prefixes by default unless an explicit **inbound/outbound `route-map`** is attached (`RFC 8212` alignment), ECMP requires `maximum-paths`, and policy refreshes favor **Route Refresh** (`RFC 2918`) over memory-heavy `soft-reconfiguration inbound`.',
    keyConcepts: [
      { term: 'NX-OS Default eBGP Route-Map Policy (RFC 8212)', detail: 'Starting in modern NX-OS releases, configuring an eBGP neighbor (`remote-as` != local ASN) without `route-map <name> in` and `route-map <name> out` under `address-family ipv4 unicast` blocks prefix exchange by default (`ebgp-requires-policy`). Always attach explicit prefix-list-backed route-maps to enforce strict Spine-Leaf prefix hygiene.' },
      { term: 'eBGP Spine-Leaf ASN Architecture (RFC 7938)', detail: 'In a classic RFC 7938 eBGP underlay, every Leaf switch uses a unique 2-byte/4-byte private ASN (`65101`, `65102`, ...) while all Spines share one common Spine ASN (`65000`). Note that `allowas-in` or distinct Leaf ASNs are required if Leafs ever transit through Spines toward another Leaf sharing an ASN—so unique per-Leaf ASNs remain standard.' },
      { term: 'maximum-paths ECMP & soft-reconfiguration Tradeoffs', detail: 'By default, BGP installs only 1 best path. Configuring `maximum-paths 8` (and `maximum-paths ibgp 8` for iBGP) under `address-family ipv4 unicast` unlocks Spine ECMP. Avoid enabling `soft-reconfiguration inbound` unnecessarily on high-scale peers because it stores a duplicate unfiltered Adj-RIB-In in RAM; modern NX-OS peers negotiate Route Refresh automatically (`clear ip bgp * soft in`).' }
    ],
    architectureDetails: [
      { term: 'eBGP Direct P2P vs iBGP Loopback Peering', title: 'eBGP Direct P2P vs iBGP Loopback Peering', detail: 'eBGP underlay sessions normally peer directly over `/31` physical P2P interfaces so link loss triggers immediate `fast-external-fallover` without `ebgp-multihop`. Conversely, iBGP sessions peer between Loopback0 `/32` addresses via `update-source loopback0` so sessions survive single spine-link outages over IGP ECMP.' },
      { term: 'BGP Path Hunting & bestpath as-path multipath-relax', title: 'BGP Path Hunting & bestpath as-path multipath-relax', detail: 'In non-standard multi-tier Clos designs where paths arrive via equal AS-Path length but differing AS numbers, `bestpath as-path multipath-relax` allows ECMP installation across distinct Spine ASNs. Without it, BGP requires identical AS-Path sequences for ECMP.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never clear an active BGP session with hard `clear bgp *` (or `clear ip bgp *`) in production—it tears down TCP sessions and drops all transit traffic across the leaf. Also remember that omitting `route-map ... in/out` on NX-OS eBGP neighbors leaves sessions `Established` with `0` prefixes exchanged, mimicking a silent routing outage.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Before modifying BGP `route-map` policies, `prefix-list` filters, or `maximum-paths`, save `checkpoint pre-bgp-chg` and record `show bgp ipv4 unicast summary`. If a route-map filters unintended prefixes, restore the prior policy and trigger a non-disruptive `clear bgp ipv4 unicast <peer-ip> soft in` / `soft out` (or `rollback running-config checkpoint pre-bgp-chg`).' }
    ],
    cliConfigs: [
      {
        title: 'RFC 7938 eBGP Leaf Underlay with Explicit Route-Maps & ECMP (Simulated evidence)',
        label: 'RFC 7938 eBGP Leaf Underlay with Explicit Route-Maps & ECMP (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
feature bgp
!
ip prefix-list PL-UNDERLAY-LOOPBACKS seq 10 permit 10.255.255.0/24 eq 32
!
route-map RM-EBGP-UNDERLAY-IN permit 10
  match ip address prefix-list PL-UNDERLAY-LOOPBACKS
!
route-map RM-EBGP-UNDERLAY-OUT permit 10
  match ip address prefix-list PL-UNDERLAY-LOOPBACKS
!
router bgp 65101
  router-id 10.255.255.11
  log-neighbor-changes
  address-family ipv4 unicast
    network 10.255.255.11/32
    maximum-paths 8
  neighbor 10.255.1.1
    remote-as 65000
    description SPINE-01-EBGP
    bfd
    address-family ipv4 unicast
      route-map RM-EBGP-UNDERLAY-IN in
      route-map RM-EBGP-UNDERLAY-OUT out`
      },
      {
        title: 'Verify BGP Session State, Received/Advertised Prefixes & ECMP (Simulated evidence)',
        label: 'Verify BGP Session State, Received/Advertised Prefixes & ECMP (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show bgp ipv4 unicast summary
show bgp ipv4 unicast neighbors 10.255.1.1 | include state|Route-Refresh|Policy|BFD
show bgp ipv4 unicast neighbors 10.255.1.1 advertised-routes
show bgp ipv4 unicast 10.255.255.12/32`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast summary` shows Spine peers in `Established` state with `PfxRcd > 0`, `show bgp ipv4 unicast neighbors` confirms `Route-Refresh` capability negotiated without needing `soft-reconfiguration inbound`, and `show bgp ipv4 unicast 10.255.255.12/32` displays `multipath` best paths up to `maximum-paths 8`.',
    comparisonTable: {
      title: 'eBGP Spine-Leaf Underlay vs OSPF + iBGP Underlay on Nexus 9000',
      headers: ['Dimension', 'Pure eBGP Underlay (RFC 7938)', 'OSPF Underlay + iBGP Route-Reflector'],
      rows: [
        ['Protocol Count', 'Single protocol (BGP only)', 'Two protocols (OSPF for Loopbacks + iBGP)'],
        ['AS-Path Loop Prevention', 'Built-in AS-Path check (`AS 65000` shared spines)', 'Requires Cluster-ID / Originator-ID RR rules'],
        ['Policy Granularity', 'Native prefix-lists & route-maps per link', 'OSPF flat link-state; policy primarily in iBGP'],
        ['ECMP Activation', 'Requires `maximum-paths` (+ `multipath-relax` if multi-AS)', 'OSPF native ECMP + `maximum-paths ibgp`'],
        ['NX-OS Gotcha', 'Mandatory inbound/outbound eBGP route-maps', 'MTU & network-type parity on OSPF P2P links']
      ]
    },
    troubleshooting: [
      {
        symptom: 'eBGP session is Established in `show bgp summary` yet 0 prefixes are received or advertised',
        causes: ['NX-OS default `ebgp-requires-policy` is active and the neighbor lacks `route-map ... in` and `route-map ... out` under `address-family ipv4 unicast`.', 'Prefix-list attached to `RM-EBGP-UNDERLAY` rejects `/32` Loopbacks due to missing `eq 32` or `le 32`.'],
        resolution: ['Inspect `show bgp ipv4 unicast neighbors <ip>` for `Inbound/Outbound route-map` absence or policy denial.', 'Attach explicit `route-map ... in` and `out` permitting the `/32` underlay pool and refresh softly via `clear bgp ipv4 unicast <ip> soft`.']
      },
      {
        symptom: 'BGP receives multiple Spine paths for remote Leaf Loopback, yet only 1 next-hop installs in RIB/FIB',
        causes: ['`maximum-paths <N>` is omitted under `address-family ipv4 unicast` (default is 1).', 'Attributes differ (e.g., unequal AS-Path length, MED, or differing Spine ASNs without `bestpath as-path multipath-relax`).'],
        resolution: ['Configure `maximum-paths 8` (and `maximum-paths ibgp 8` if iBGP) under `address-family ipv4 unicast`.', 'Run `show bgp ipv4 unicast <prefix>` to see why non-best paths were marked non-multipath (e.g., `AS path length` or `MED`).']
      }
    ],
    labExercise: {
      title: 'Lab: RFC 7938 eBGP Spine-Leaf Underlay with Policy & ECMP',
      objectives: ['Observe NX-OS eBGP default policy enforcement when route-maps are omitted', 'Enable multi-spine ECMP and verify non-disruptive Route Refresh policy updates'],
      steps: [
        'Peer Leaf-1 (`AS 65101`) to Spine-1 (`AS 65000`) and Spine-2 (`AS 65000`) without route-maps and verify `0` prefixes are exchanged despite `Established` state.',
        'Apply `RM-EBGP-UNDERLAY-IN` and `RM-EBGP-UNDERLAY-OUT` matching `10.255.255.0/24 eq 32`, run `clear bgp ipv4 unicast * soft`, and confirm Leaf-2 `/32` appears.',
        'Add `maximum-paths 8` and inspect `show ip route 10.255.255.12/32` to verify both Spine next-hops install concurrently.'
      ]
    },
    interviewQA: [
      { q: 'Why does an eBGP session on modern NX-OS come up as `Established` while exchanging zero routes if you forget `route-map`?', a: 'B1-B2: NX-OS enforces `RFC 8212` by default, requiring explicit inbound and outbound route-maps on eBGP peers before accepting or advertising prefixes. Senior Detail: Unlike legacy IOS that silently permitted all eBGP prefixes without filters, NX-OS blocks unpolicied eBGP neighbors to prevent accidental route leaks. Every eBGP neighbor requires `route-map ... in` and `route-map ... out` under the address-family.', difficulty: 'Senior' },
      { q: 'Why is `soft-reconfiguration inbound` usually unnecessary and discouraged at scale on NX-OS BGP?', a: 'B1-B2: It doubles BGP table memory usage by storing an unfiltered copy of received routes, whereas modern BGP uses Route Refresh instead. Senior Detail: When both peers negotiate the `Route-Refresh` capability (`RFC 2918`), `clear bgp ipv4 unicast <ip> soft in` asks the peer to re-send its Adj-RIB-Out on demand without consuming extra supervisor DRAM for an extra Adj-RIB-In table.', difficulty: 'Senior' },
      { q: 'In an RFC 7938 eBGP Clos fabric where all Spines share `AS 65000`, why must every Leaf have a unique ASN?', a: 'B1-B2: If two Leaves shared the same ASN, BGP’s AS-Path loop prevention would drop routes from the other Leaf when crossing the Spine. Senior Detail: When Leaf-1 (`AS 65101`) advertises a prefix to Spine (`AS 65000`), the Spine prepends `65000` and sends it to Leaf-2. If Leaf-2 also ran `AS 65101`, it would see its own ASN in the AS-Path and reject the route unless dangerous `allowas-in` workarounds were added.', difficulty: 'Principal' },
      { q: 'Why do eBGP Spine-Leaf underlays avoid `ebgp-multihop` and peer directly over `/31` physical interface IPs?', a: 'B1-B2: Direct interface peering drops immediately when the physical link goes down and avoids recursive routing loops. Senior Detail: With direct `/31` eBGP peering, link-down events trigger `fast-external-fallover` immediately without waiting for BGP Hold Timers or depending on an underlying IGP to resolve Loopback reachability.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'RFC 7938 — Use of BGP for Routing in Large-Scale Data Centers', url: REFS.rfc7938 },
      { label: 'RFC 4271 — A Border Gateway Protocol 4 (BGP-4)', url: REFS.rfc4271 },
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 }
    ]
  });

  // =========================================================================
  // 7. nx5d2a-l3-ecmp-forwarding
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3, {
    id: 'nx5d2a-l3-ecmp-forwarding',
    title: 'ECMP Forwarding, Path Diversity & Hardware Route Installation on Nexus 9000',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer hardware ECMP path diversity on Nexus Cloud Scale ASICs, eliminate multi-tier hash polarization, inspect forwarding adjacency groups, and manage resilient ECMP link drain/failover.',
    tags: ['NX-OS', 'ECMP', 'Hash Polarization', 'Forwarding Adjacency', 'Load Sharing', 'Cloud Scale ASIC'],
    overview: 'Equal-Cost Multi-Path (**ECMP**) routing unlocks horizontal bandwidth scaling across Spine-Leaf Clos fabrics by spraying flows across up to 8, 16, 32, or 64 equal-cost next-hops directly inside the Nexus **Cloud Scale ASIC**. However, control-plane `maximum-paths` alone does not prevent **ECMP hash polarization** (where downstream switches systematically leave half of all spine uplinks idle), nor does it automatically ensure graceful re-hashing when a single spine member drops.',
    keyConcepts: [
      { term: 'Hardware ECMP Adjacency Groups (show forwarding adjacency)', detail: 'When URIB installs multiple equal-cost next-hops for a prefix, UFIB builds a single shared **hardware ECMP adjacency group** (`show forwarding ipv4 route` -> `show forwarding adjacency`) pointing to each resolved egress interface and L2 rewrite MAC. All prefixes sharing the exact same set of Spine next-hops reuse one ECMP hardware group to conserve ASIC table entries.' },
      { term: 'ECMP Hash Polarization Across Spine-Leaf Tiers', detail: 'If every Leaf and Spine runs the identical deterministic 5-tuple hash function and seed, a subset of flows routed to Spine-1 arrives at Spine-1 with entropy already pre-filtered—causing Spine-1 to pick only a narrow subset of downlinks (**hash polarization**). NX-OS mitigates this using unique per-switch `ip load-sharing` `universal-id <seed>` and symmetric `source-destination port` tuple selection.' },
      { term: 'ECMP Resilience vs Re-Hash Churn', detail: 'In standard modulo-N ECMP hashing (`hash % N`), losing 1 out of 4 spine uplinks (`N=4 -> 3`) re-hashes *all* active TCP flows across the remaining 3 links, causing minor out-of-order packets. Cloud Scale platforms support **ECMP resilient hashing** (consistent hashing for supported groups) or BGP/OSPF graceful maintenance (`graceful-shutdown` / `max-metric`) to shift flows predictably before maintenance.' }
    ],
    architectureDetails: [
      { term: 'Symmetric L3 + L4 Load-Sharing Tuple', title: 'Symmetric L3 + L4 Load-Sharing Tuple', detail: 'Configure `ip load-sharing address source-destination port universal-id <1-4294967295>` globally on NX-OS. Assigning distinct `universal-id` values per tier/switch breaks polarization, while including L4 `port` distributes high-bandwidth elephant flows between identical server IP pairs (e.g., storage or backup streams with multiple TCP sockets).' },
      { term: 'Port-Channel + ECMP Combined Hashing', title: 'Port-Channel + ECMP Combined Hashing', detail: 'When an ECMP next-hop is itself a L3 Port-Channel (`Po49`), traffic undergoes two independent hash stages: Layer 3 ECMP selection among routing next-hops, followed by `port-channel load-balance` member selection. Keep L3 ECMP and L2/L3 Port-Channel hash algorithms distinct or uniquely seeded to avoid coupled polarization.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Changing global `ip load-sharing address ...` or `universal-id` rewrites hardware hash registers across the ASIC and can briefly reorder in-flight packets on active TCP flows. Perform hash-seed standardization during a planned maintenance window and verify hardware ECMP group limits before expanding `maximum-paths` beyond 16.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Record `show ip load-sharing` and `checkpoint pre-ecmp-tune` prior to altering hash tuples, `universal-id`, or `maximum-paths`. If uneven link utilization worsens or hardware ECMP group exhaustion alerts appear, restore the previous hash command (`ip load-sharing address source-destination port`) or execute `rollback running-config checkpoint pre-ecmp-tune`.' }
    ],
    cliConfigs: [
      {
        title: 'De-Polarized ECMP Load-Sharing & Multi-Path Tuning (Simulated evidence)',
        label: 'De-Polarized ECMP Load-Sharing & Multi-Path Tuning (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Configure unique hash seed per switch to prevent Spine-Leaf polarization ===
ip load-sharing address source-destination port universal-id 1011
!
! === Enable consistent 8-way ECMP in BGP & OSPF ===
router ospf UNDERLAY
  maximum-paths 8
!
router bgp 65101
  address-family ipv4 unicast
    maximum-paths 8`
      },
      {
        title: 'Inspect Hardware ECMP Route, Adjacency & Load-Sharing Hash (Simulated evidence)',
        label: 'Inspect Hardware ECMP Route, Adjacency & Load-Sharing Hash (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show ip load-sharing
show forwarding ipv4 route 10.255.255.12/32 detail
show forwarding adjacency
show interface Ethernet1/49-52 counters brief`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip load-sharing` confirms `source-destination port` with unique `universal-id 1011`, `show forwarding ipv4 route 10.255.255.12/32 detail` lists all 4 Spine next-hops and their adjacency handles, and `show interface counters brief` demonstrates balanced Tx/Rx utilization across `Eth1/49–52`.',
    troubleshooting: [
      {
        symptom: 'All 4 Spine uplinks appear in `show ip route`, yet 90% of traffic uses only 1 or 2 uplinks',
        causes: ['Hash polarization: Leaf and Spine switches share the exact same default hash algorithm and `universal-id`, or `ip load-sharing` hashes on `destination` IP only without L4 ports.', 'Elephant flow (single TCP/VXLAN stream with fixed 5-tuple) naturally pins to a single ECMP leg.'],
        resolution: ['Verify `show ip load-sharing` includes `source-destination port` and set distinct `universal-id` per switch.', 'Use `show forwarding internal` / traffic capture to distinguish true hash polarization (many 5-tuples using 1 link) from a single high-rate elephant TCP flow.']
      },
      {
        symptom: 'ECMP path count in `show forwarding ipv4 route` is smaller than configured `maximum-paths`',
        causes: ['One Spine peer lacks an ARP/adjacency resolution (`incomplete` or `down`) in UFIB.', 'Hardware ECMP adjacency table reached platform capacity (`hardware profile` limits) or protocol paths had unequal metric/AS-Path.'],
        resolution: ['Check `show ip arp` on the missing P2P uplink and `show forwarding adjacency` for unresolved next-hops.', 'Confirm protocol metrics match identically in `show ip route <prefix>` and check `show hardware capacity forwarding` for ECMP group headroom.']
      }
    ],
    labExercise: {
      title: 'Lab: Hardware ECMP Adjacency Verification & Hash Seed De-Polarization',
      objectives: ['Trace an ECMP prefix from URIB into UFIB and hardware adjacency handles', 'Verify `ip load-sharing` tuple inclusion and unique `universal-id` seeding'],
      steps: [
        'Configure 4 parallel P2P paths between Leaf-1 and Spines 1–4 and enable `maximum-paths 8` in OSPF/BGP.',
        'Compare `show ip route <remote-loopback>` against `show forwarding ipv4 route <remote-loopback> detail` and map each next-hop to its adjacency entry in `show forwarding adjacency`.',
        'Set unique `ip load-sharing address source-destination port universal-id <id>` per switch and verify via `show ip load-sharing`.'
      ]
    },
    interviewQA: [
      { q: 'What is ECMP hash polarization in a Spine-Leaf fabric, and how do you eliminate it on NX-OS?', a: 'B1-B2: Hash polarization occurs when multiple switches in sequence run the exact same hash seed, causing certain downstream links to stay mostly empty. Senior Detail: When Leaf-1 picks Spine-1 using `hash(5-tuple) mod 4 == 0`, Spine-1 receives only flows whose hash mod 4 equals 0. If Spine-1 uses the identical hash function and seed, it disproportionately hashes those flows onto a single downlink. Configuring unique per-switch `ip load-sharing ... universal-id <seed>` breaks this correlation.', difficulty: 'Principal' },
      { q: 'Why does changing from modulo-N ECMP to consistent/resilient hashing reduce disruption when one spine link fails?', a: 'B1-B2: Standard modulo hashing reshuffles almost every active flow when the number of links changes, whereas resilient hashing only moves flows from the failed link. Senior Detail: With `hash % N`, dropping from 4 to 3 paths changes the bucket mapping for ~75% of active flows, creating transient out-of-order TCP bursts. Resilient ECMP maps only the failed bucket entries onto surviving links while keeping healthy flows pinned.', difficulty: 'Principal' },
      { q: 'Why can a single 40 Gbps storage backup stream still saturate one 25G spine link despite 4x25G ECMP?', a: 'B1-B2: Standard ECMP hashes per flow (5-tuple) rather than per packet to avoid out-of-order TCP delivery. Senior Detail: Per-packet round-robin spraying introduces severe TCP reordering and spurious retransmissions. Because one TCP socket has a constant source/destination IP and L4 port pair, it stays pinned to a single physical uplink; scaling beyond single-link speed requires multi-stream TCP or larger link speeds (100G/400G).', difficulty: 'Senior' },
      { q: 'How does the Nexus ASIC conserve hardware ECMP table space when thousands of prefixes point to the same 4 Spines?', a: 'B1-B2: All prefixes sharing the exact same set of next-hops point to a single shared ECMP adjacency group in hardware. Senior Detail: Rather than duplicating 4 adjacency pointers for every `/24` or `/32` prefix in LPM memory, UFIB allocates one reusable multipath adjacency object and links every matching prefix route to that single group ID.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 },
      { label: 'RFC 7938 — Use of BGP for Routing in Large-Scale Data Centers', url: REFS.rfc7938 }
    ]
  });

  // =========================================================================
  // 8. nx5d2a-l3-hsrp-nxos
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3, {
    id: 'nx5d2a-l3-hsrp-nxos',
    title: 'HSRP Operation on NX-OS: feature hsrp, HSRPv2, Timers, Tracking & Control vs Data Plane',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Configure Hot Standby Router Protocol (HSRPv2) on Nexus 9000 SVIs with deterministic preemption, uplink object tracking, BFD/millisecond timers, and clear separation between control-plane states and vPC L3 forwarding.',
    tags: ['NX-OS', 'HSRP', 'HSRPv2', 'FHRP', 'RFC 2281', 'Tracking'],
    overview: '**Hot Standby Router Protocol (HSRP)** (`RFC 2281`) provides first-hop default-gateway redundancy across paired Nexus distribution/leaf SVIs via a shared Virtual IP (VIP) and Virtual MAC (vMAC). On **Cisco NX-OS**, HSRP requires `feature hsrp`, supports **HSRPv2** (`version 2`) for 0–4095 group numbering and IPv6, integrates with `track` objects for uplink-failure preemption, and exhibits a crucial behavioral distinction in **vPC** topologies: control-plane Active/Standby roles govern ARP replies, whereas **both vPC peers forward L3 traffic simultaneously in hardware**. ',
    keyConcepts: [
      { term: 'HSRPv1 vs HSRPv2 on NX-OS', detail: 'HSRPv1 limits groups to `0–255` (vMAC `0000.0c07.acXX`, multicast `224.0.0.2`), colliding easily when matching 4-digit VLAN IDs (`Vlan1000`). **HSRPv2** (`version 2`) expands group IDs to `0–4095` (vMAC `0000.0c9f.fXXX`, multicast `224.0.0.102`), adds a 6-byte identifier for faster mismatch detection, and supports IPv6—making HSRPv2 mandatory in modern Nexus designs.' },
      { term: 'Preemption Delay & Object Tracking', detail: 'Without `preempt`, an original primary gateway remains Standby after rebooting. Always pair `preempt delay minimum <sec>` (e.g., `60`–`120` seconds) with `track <id> decrement <val>` on upstream routing/core ports so a recovering Nexus switch waits for OSPF/BGP convergence before reclaiming the HSRP Active role.' },
      { term: 'Active/Standby Control vs Dual-Active vPC L3 Forwarding', detail: 'On standalone non-vPC switches, only the HSRP Active router forwards packets addressed to the HSRP vMAC; the Standby stays passive. Inside a **vPC domain**, NX-OS elevates the Standby peer’s local SVI hardware entry with the `G` (Gateway) flag so *both* vPC peers route packets addressed to the HSRP vMAC locally without crossing the Peer-Link.' }
    ],
    architectureDetails: [
      { term: 'Timers, BFD & CoPP Scaling', title: 'Timers, BFD & CoPP Scaling', detail: 'Default HSRP timers (`3s` hello / `10s` hold) are fine when vPC dual-active forwarding handles local link loss, because LACP withdraws failed uplinks immediately. If sub-second HSRP control failover is required across dozens of SVIs, bind HSRP to **BFD** (`hsrp bfd` globally or per-interface) rather than tuning millisecond timers (`timers msec 250 750`) across 200+ VLANs, which strains supervisor CPU/CoPP.' },
      { term: 'Alignment Between STP Root, vPC Primary & HSRP Active', title: 'Alignment Between STP Root, vPC Primary & HSRP Active', detail: 'On standard non-vPC STP triangles, align HSRP Active with the STP Root Bridge so hosts do not traverse blocked/suboptimal L2 paths to reach the gateway. In vPC with `peer-switch`, both peers share a single logical STP root and dual-active L3 forwarding removes control-plane hairpin penalties.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Both HSRP peers must run matching HSRP `version` (`2` vs `1`), group ID, virtual IP, and authentication; mismatching `version 2` on one peer and `version 1` on the other causes **dual-Active split-brain** where both switches claim Active with distinct vMACs (`0000.0c07.acXX` vs `0000.0c9f.fXXX`). Also avoid aggressive `timers msec` across hundreds of SVIs without checking `show policy-map interface control-plane`.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Capture `checkpoint pre-hsrp-chg` and `show hsrp brief` before changing `version 2`, `priority`, `preempt`, or `timers`. If ARP/gateway flaps occur during a version or timer cutover, revert the SVI `hsrp` block (`no version 2` or restore prior timers) or execute `rollback running-config checkpoint pre-hsrp-chg`.' }
    ],
    cliConfigs: [
      {
        title: 'HSRPv2 with Preempt Delay & Uplink Tracking on NX-OS SVI (Simulated evidence)',
        label: 'HSRPv2 with Preempt Delay & Uplink Tracking on NX-OS SVI (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
feature interface-vlan
feature hsrp
!
track 1 interface Ethernet1/49 line-protocol
!
interface Vlan100
  description GW-APP-TIER-PROD
  no shutdown
  mtu 9216
  no ip redirects
  ip address 10.100.10.2/24
  hsrp version 2
  hsrp 100
    preempt delay minimum 60
    priority 120
    timers 1 3
    ip 10.100.10.1
    track 1 decrement 30`
      },
      {
        title: 'Verify HSRPv2 State, Timers, Track Status & vMAC (Simulated evidence)',
        label: 'Verify HSRPv2 State, Timers, Track Status & vMAC (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show hsrp brief
show hsrp interface Vlan100
show track 1
show hsrp delay`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show hsrp brief` displays `Vlan100 Grp 100 v2 Prio 120 P Active` with VIP `10.100.10.1` on Peer-1 (`Standby` prio `100` on Peer-2), `show hsrp interface Vlan100` confirms vMAC `0000.0c9f.f064` and `Track object 1 state Up decrement 30`.',
    comparisonTable: {
      title: 'HSRPv1 vs HSRPv2 on Cisco NX-OS',
      headers: ['Attribute', 'HSRPv1 (Legacy)', 'HSRPv2 (NX-OS Recommended)'],
      rows: [
        ['Group Number Range', '0–255', '0–4095 (matches 12-bit 802.1Q VLAN IDs)'],
        ['Virtual MAC Prefix', '0000.0c07.acXX', '0000.0c9f.fXXX'],
        ['Multicast Hello IP', '224.0.0.2', '224.0.0.102'],
        ['IPv6 Support', 'No', 'Yes (`hsrp <grp> ipv6`)'],
        ['Interoperability with v1', 'Incompatible on same VLAN', 'Must match `hsrp version 2` on both peers']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Both Nexus peers report HSRP `Active` simultaneously for VLAN 100 (`Active router is local`)',
        causes: ['One peer is configured with `hsrp version 2` (`224.0.0.102`) while the other defaults to `version 1` (`224.0.0.2`).', 'VLAN 100 is missing or pruned from the trunk/vPC Peer-Link between peers, blocking HSRP Hello multicasts.'],
        resolution: ['Verify `show hsrp interface Vlan100` shows identical HSRP version (`v2`) and group ID on both switches.', 'Confirm VLAN 100 is `active` and permitted on the Peer-Link / inter-switch trunk (`show vpc brief` and `show interface port-channel10 trunk`).']
      },
      {
        symptom: 'Primary Nexus regains HSRP Active immediately after reload and blackholes traffic for 30 seconds',
        causes: ['`preempt` is enabled without `delay minimum`, causing HSRP to take over before OSPF/BGP routes finish converging.', 'Missing `track` object on upstream core links, so a switch with dead uplinks still claims Active.'],
        resolution: ['Add `preempt delay minimum 60` (or match IGP/BGP convergence window) under `hsrp <grp>`.', 'Configure `track <id>` monitoring core uplinks/BGP summary and `track <id> decrement 30` so priority drops below the Standby peer (`100`) on uplink loss.']
      }
    ],
    labExercise: {
      title: 'Lab: HSRPv2 Migration & Uplink-Tracked Preemption on NX-OS',
      objectives: ['Configure `hsrp version 2` matching VLAN 100 (`Grp 100`) with delayed preemption', 'Test priority decrement failover when the primary uplink fails'],
      steps: [
        'Enable `feature hsrp` on both Nexus switches, configure `Vlan100` (`10.100.10.2/24` and `.3/24`), and bring up `hsrp version 2` group `100` with VIP `10.100.10.1`.',
        'Verify `show hsrp interface Vlan100` computes vMAC `0000.0c9f.f064` (hex `064` = `100`) and Peer-1 becomes `Active` (`Prio 120`).',
        'Shut `Ethernet1/49` on Peer-1, verify `track 1` drops priority from `120` to `90`, and confirm Peer-2 (`Prio 100`) preempts to `Active`.'
      ]
    },
    interviewQA: [
      { q: 'Why should data center Nexus switches use `hsrp version 2` instead of default HSRPv1?', a: 'B1-B2: HSRPv2 supports group numbers up to 4095, allowing a clean 1:1 match with VLAN IDs above 255, and adds IPv6 support. Senior Detail: HSRPv1 restricts groups to `0–255`, forcing awkward group reuse or arbitrary numbering on large VLAN fabrics. HSRPv2 uses `0000.0c9f.fXXX` vMACs, `224.0.0.102` multicasts, and a 6-byte sender ID TLV that speeds conflict diagnostics.', difficulty: 'Senior' },
      { q: 'What happens if you enable `preempt` on HSRP without configuring `preempt delay minimum`?', a: 'B1-B2: After a switch reboots, it can immediately reclaim the HSRP Active role before its routing protocols finish converging, blackholing traffic. Senior Detail: When an SVI comes up before OSPF/BGP adjacencies establish and install upstream routes, immediate preemption attracts server return traffic onto a switch that still lacks a valid northbound forwarding path. Setting `preempt delay minimum 60` gives the control plane time to stabilize.', difficulty: 'Senior' },
      { q: 'Why is `hsrp bfd` preferred over setting aggressive millisecond `timers msec` on 200+ SVIs?', a: 'B1-B2: Running sub-second HSRP hellos in software across hundreds of SVIs overloads the switch CPU and CoPP queues. Senior Detail: HSRP control packets are handled by the supervisor CPU, whereas BFD can be offloaded to hardware ASICs (`feature bfd`). Binding HSRP to one shared BFD session detects peer failure in milliseconds without flooding 200+ independent software timers.', difficulty: 'Principal' },
      { q: 'How does an HSRP Standby switch behave differently inside a vPC domain compared to a standalone non-vPC switch pair?', a: 'B1-B2: In a standalone pair, only the HSRP Active switch routes packets sent to the virtual MAC, whereas in vPC both Active and Standby peers route locally in hardware. Senior Detail: Outside vPC, the Standby peer ignores frames sent to the HSRP vMAC and forwards them at Layer 2 toward the Active switch. Inside vPC, NX-OS programs the HSRP vMAC into both peers’ ASIC L3 gateway tables (`G` flag) so neither peer sends L3-bound frames across the Peer-Link.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 },
      { label: 'RFC 2281 — Cisco Hot Standby Router Protocol (HSRP)', url: REFS.rfc2281 }
    ]
  });


  // =========================================================================
  // 9. nx5d2a-l3-fhrp-in-vpc
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3, {
    id: 'nx5d2a-l3-fhrp-in-vpc',
    title: 'First-Hop Redundancy in vPC Designs: Dual-Active L3 Forwarding & peer-gateway Interplay',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze how Nexus vPC transforms HSRP/VRRP from single-active forwarding into dual-active hardware routing without Peer-Link traversal, including peer-gateway and layer3 peer-router interactions.',
    tags: ['NX-OS', 'vPC', 'FHRP', 'HSRP', 'peer-gateway', 'Dual-Active L3'],
    overview: 'In traditional non-vPC networks, traffic hashed onto the HSRP Standby switch must cross an inter-switch link at Layer 2 to reach the HSRP Active router before being routed—wasting cross-chassis bandwidth. Inside a **Cisco Nexus vPC domain**, NX-OS automatically enables **dual-active Layer 3 forwarding**: both the HSRP Active and HSRP Standby peers program the HSRP virtual MAC (`G` flag) in their local ASIC router MAC tables so neither peer crosses the **vPC Peer-Link** for default-gateway traffic. Understanding how this interacts with `peer-gateway` and `layer3 peer-router` prevents subtle NAS/firewall drops.',
    keyConcepts: [
      { term: 'Dual-Active HSRP Gateway Forwarding (G-Flag)', detail: 'In a vPC pair, only the HSRP Active peer answers ARP requests for the VIP (`10.100.10.1`) with the HSRP vMAC (`0000.0c9f.f064`). However, NX-OS programs that exact HSRP vMAC into the hardware L3 router-MAC table on **both** Peer-1 and Peer-2 (`G` / Gateway flag in `show mac address-table` / `show hsrp`), allowing whichever peer receives a host frame via LACP to route it directly northbound.' },
      { term: 'peer-gateway for Broken NAS/Firewall Src-MAC Replies', detail: 'Certain storage filers, load balancers, and firewalls ignore ARP for the HSRP VIP and send return packets directly to the **physical SVI MAC** of the switch that last forwarded an ARP/routed packet to them. If that return packet hashes onto the *other* vPC peer, it normally traverses the Peer-Link and gets dropped by the vPC loop-avoidance rule—unless `peer-gateway` is enabled under `vpc domain`, letting each peer also intercept its partner’s physical router MAC locally.' },
      { term: 'Control-Plane Peering & layer3 peer-router Caveats', detail: 'While `peer-gateway` solves host-to-VIP/physical-MAC routing for end hosts, routing protocols (OSPF/BGP) running over vPC SVIs require `layer3 peer-router` (plus `peer-gateway`) so a vPC peer receiving an OSPF/BGP control or transit packet addressed to its partner’s router MAC does not silently blackhole or loop across the Peer-Link.' }
    ],
    architectureDetails: [
      { term: 'Why FHRP Traffic Never Crosses the Peer-Link', title: 'Why FHRP Traffic Never Crosses the Peer-Link', detail: 'Under vPC loop-avoidance rules, any frame crossing the `vpc peer-link` cannot exit a `vpc <id>` member port. Because both peers perform local Layer 3 routing for the HSRP vMAC (`G` flag) and `peer-gateway` router MACs, northbound and east-west routed flows leave via local L3 uplinks without touching the Peer-Link—preserving Peer-Link capacity strictly for CFSoE sync and orphan ports.' },
      { term: 'Verification of Dual-Active Router MACs', title: 'Verification of Dual-Active Router MACs', detail: 'Inspect `show vpc brief` (`Peer-gateway: Enabled`), `show hsrp interface Vlan100` (check Standby still routes in hardware), and `show mac address-table static | include G|Vlan100` to confirm both the HSRP vMAC and the remote peer’s physical router MAC carry the `G` (Gateway) L3-intercept flag.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Always configure `peer-gateway` identically on *both* vPC peers (`vpc domain <id>`)—enabling it on only one peer creates asymmetric L3 blackholing when NAS/firewall flows hash onto the unconfigured peer. Additionally, ensure `no ip redirects` is applied on every vPC SVI when `peer-gateway` is enabled so switches do not emit spurious ICMP redirects.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Capture `checkpoint pre-fhrp-vpc` and `show vpc brief` before enabling `peer-gateway` or `layer3 peer-router`. Note that `peer-gateway` is non-disruptive in normal operation, and if an unexpected routing anomaly occurs with dynamic protocols over vPC SVIs, revert via `no layer3 peer-router` / `no peer-gateway` or `rollback running-config checkpoint pre-fhrp-vpc`.' }
    ],
    cliConfigs: [
      {
        title: 'Dual-Active HSRP in vPC with peer-gateway & Hardened SVI (Simulated evidence)',
        label: 'Dual-Active HSRP in vPC with peer-gateway & Hardened SVI (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
feature vpc
feature interface-vlan
feature hsrp
!
vpc domain 10
  peer-switch
  peer-gateway
  ip arp synchronize
!
interface Vlan100
  description VPC-DUAL-ACTIVE-GW
  no shutdown
  mtu 9216
  no ip redirects
  ip address 10.100.10.2/24
  hsrp version 2
  hsrp 100
    preempt delay minimum 60
    priority 120
    ip 10.100.10.1`
      },
      {
        title: 'Verify Dual-Active Gateway MAC Programming & vPC Peer-Gateway (Simulated evidence)',
        label: 'Verify Dual-Active Gateway MAC Programming & vPC Peer-Gateway (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief | include Peer-gateway|Peer-switch|status
show hsrp interface Vlan100
show mac address-table static interface Vlan100
show forwarding adjacency interface Vlan100`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc brief` reports `Peer-gateway: Enabled` and `Peer adjacency formed ok`; `show mac address-table static` on both Peer-1 and Peer-2 lists the HSRP vMAC (`0000.0c9f.f064`) and the peer’s physical SVI MAC flagged with `G` (Gateway), confirming both peers route default-gateway frames locally without Peer-Link traversal.',
    troubleshooting: [
      {
        symptom: 'Storage array behind vPC experiences 50% packet loss when communicating across subnets despite HSRP Up',
        causes: ['Storage OS caches the physical MAC of Peer-1’s SVI from incoming routed packets instead of using HSRP vMAC, and `peer-gateway` is disabled under `vpc domain 10`.', 'Return traffic hashed onto Peer-2 crosses the Peer-Link to Peer-1 and hits vPC loop-avoidance drop if egressing back to a vPC port.'],
        resolution: ['Enable `peer-gateway` identically under `vpc domain 10` on both Peer-1 and Peer-2.', 'Add `no ip redirects` on all vPC SVIs and verify `show mac address-table static` shows the peer physical MAC with the `G` flag on both switches.']
      },
      {
        symptom: 'vPC Standby peer forwards ARP correctly for VIP yet drops routed traffic when Peer-Link is intact',
        causes: ['HSRP configuration mismatch (different `version 2` or group number) prevents the Standby peer from recognizing the shared HSRP vMAC.', 'Northbound L3 routes are missing on Peer-2 because OSPF/BGP uplinks on Peer-2 are down or asymmetric.'],
        resolution: ['Run `show hsrp brief` on both peers and verify identical VIP, version (`v2`), and group number (`100`).', 'Verify northbound routing symmetry on Peer-2 via `show ip route` and `show forwarding ipv4 route` independently of Peer-1.']
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Dual-Active HSRP & peer-gateway Hardware MAC Programming in vPC',
      objectives: ['Prove that an HSRP Standby vPC peer routes packets addressed to the HSRP vMAC locally', 'Observe the `G` flag addition in the MAC table before and after `peer-gateway`'],
      steps: [
        'Verify `show mac address-table static` on the HSRP Standby vPC peer and confirm the HSRP vMAC (`0000.0c9f.f064`) carries the `G` flag even while HSRP state is `Standby`.',
        'Inspect `show mac address-table static` before and after applying `peer-gateway` under `vpc domain 10` on both peers, noting the partner SVI physical MAC gaining the `G` flag.',
        'Trace a packet from a dual-homed server hashed to Peer-2 (`Standby`) toward a northbound subnet and confirm zero Peer-Link counters increment.'
      ]
    },
    interviewQA: [
      { q: 'How can an HSRP Standby vPC peer route traffic for the HSRP Virtual IP without causing duplicate ARP replies or L2 loops?', a: 'B1-B2: Only the HSRP Active peer answers ARP requests for the VIP, while NX-OS programs the HSRP vMAC into both peers’ hardware forwarding tables so both can route incoming packets locally. Senior Detail: Because vPC peers synchronize ARP entries over CFSoE (`ip arp synchronize`) and run independent northbound routing tables, letting the Standby peer install the HSRP vMAC with the ASIC `G` (Gateway) intercept flag avoids bridging every L3-bound packet across the Peer-Link.', difficulty: 'Principal' },
      { q: 'What problem does `peer-gateway` solve in a vPC domain, and why is `no ip redirects` paired with it?', a: 'B1-B2: `peer-gateway` allows each vPC switch to route packets sent to its partner’s physical SVI MAC, preventing drops for appliances that ignore HSRP vMACs. Senior Detail: NAS filers and firewalls sometimes reply directly to the source MAC of an incoming packet (a switch’s physical SVI MAC) rather than the HSRP vMAC. Without `peer-gateway`, if that reply hashes onto the other vPC peer, it crosses the Peer-Link and risks vPC loop-avoidance drops. `no ip redirects` prevents the intercepting switch from generating confusing ICMP redirects.', difficulty: 'Principal' },
      { q: 'When is `layer3 peer-router` required in addition to `peer-gateway` on Nexus 9000 vPC peers?', a: 'B1-B2: `layer3 peer-router` is required when external routers or firewalls form dynamic routing adjacencies (OSPF/BGP) directly over vPC SVIs. Senior Detail: Standard `peer-gateway` excludes TTL=1 routing-protocol control packets and certain dynamic-routing next-hop interactions across vPC VLANs. Enabling `layer3 peer-router` enables clean L3 routing protocol peering across vPC Port-Channels without blackholing or Peer-Link TTL drops.', difficulty: 'Principal' },
      { q: 'What happens to a dual-homed host’s default-gateway traffic if the HSRP Active vPC peer loses all northbound spine uplinks while the Peer-Link stays up?', a: 'B1-B2: If HSRP `track` decrements priority, the Standby peer becomes Active; meanwhile, packets arriving on the uplink-less peer still cross the Peer-Link or fail unless local routing or object tracking redirects them. Senior Detail: In vPC, Peer-1 still sees Peer-2’s northbound routes via the Peer-Link L3 SVI (if an IGP runs across the Peer-Link) or via tracked HSRP/vPC `track` object suspension. Best practice pairs HSRP uplink tracking with an IGP/BGP adjacency over a dedicated L3 backup or Peer-Link transit VLAN (when supported) so neither peer blackholes locally received flows.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x) — Configuring vPCs', url: REFS.nxVpcGuide104 },
      { label: 'RFC 2281 — Cisco Hot Standby Router Protocol (HSRP)', url: REFS.rfc2281 }
    ]
  });

  // =========================================================================
  // 10. nx5d2a-l3-bfd-considerations
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3, {
    id: 'nx5d2a-l3-bfd-considerations',
    title: 'BFD Operational Considerations on NX-OS: Echo Interface, Hardware Offload, CoPP & ISSU Caveats',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Deploy Bidirectional Forwarding Detection (BFD) safely on Nexus 9000 platforms, balancing sub-second routing convergence against hardware offload limits, bfd echo-interface requirements, CoPP rate-limiting, and ISSU/vPC caveats.',
    tags: ['NX-OS', 'BFD', 'RFC 5880', 'bfd echo-interface', 'CoPP', 'ISSU'],
    overview: '**Bidirectional Forwarding Detection (BFD)** (`RFC 5880` / `RFC 5881`) provides uniform, sub-second forwarding-plane liveness detection independent of routing protocol hello timers (OSPF/BGP/HSRP). On **Cisco NX-OS**, however, BFD introduces critical platform-specific caveats: Echo mode requires an explicit **`bfd echo-interface loopback<N>`**, control-plane sessions interact closely with **CoPP** (`copp-system-p-class-bfd`), and **ISSU** / **vPC Port-Channel** micro-BFD behavior varies by Nexus 9000 ASIC generation.',
    keyConcepts: [
      { term: 'Asynchronous vs Echo Mode & bfd echo-interface', detail: 'In **Asynchronous mode**, both peers exchange BFD UDP `3784` control packets at negotiated `min_tx`/`min_rx` intervals. In **Echo mode** (`UDP 3785`), the local switch transmits Echo packets looped back by the neighbor’s forwarding ASIC—requiring a dedicated `bfd echo-interface loopback<N>` (distinct from `Loopback0` in some topologies or matching platform guidelines) as the Echo source address so NX-OS does not drop spoofed self-addressed packets.' },
      { term: 'Hardware BFD Offload vs CPU/CoPP Sensitivity', detail: 'Nexus 9000 Cloud Scale switches offload single-hop BFD timers to hardware ASIC engines where supported, keeping sub-second jitter immune to supervisor CPU load. However, **multihop BFD** (`UDP 4784`), high-scale SVI BFD, or CPU-punted BFD control packets pass through **CoPP** (`class-map copp-system-p-class-bfd`); if a DDoS or route-churn storm saturates CoPP, BFD sessions can false-flap and cascade routing outages.' },
      { term: 'ISSU, Port-Channel Per-Link & vPC Caveats', detail: 'In-Service Software Upgrade (**ISSU**) imposes strict minimum BFD timer ceilings (frequently requiring >= `300ms` TX/RX and multiplier `3`, or `900ms+` detection) so sessions survive supervisor switchovers without tearing down BGP/OSPF. Furthermore, running BFD over a vPC SVI or L3 Port-Channel requires validating single-session vs **BFD per-link** (`bfd per-link`) support so one member flap does not drop the entire LAG session prematurely.' }
    ],
    architectureDetails: [
      { term: 'Recommended Production BFD Timers', title: 'Recommended Production BFD Timers', detail: 'Avoid blindly setting ultra-aggressive `50ms x 3 = 150ms` timers across dozens of Spine-Leaf sessions unless optical links and ISSU requirements explicitly permit them. A resilient enterprise data center baseline (`bfd interval 250 min_rx 250 multiplier 3` = `750ms` detection, or `300ms x 3` for ISSU) delivers sub-second failover while surviving transient CPU/ISSU micro-stalls.' },
      { term: 'Protocol Integration Verification', title: 'Protocol Integration Verification', detail: 'Enabling `feature bfd` alone starts zero sessions; protocols must subscribe (`bfd` under `router bgp`/`neighbor` or `router ospf`/`ip ospf bfd` or `hsrp bfd`). Verify active clients, hardware offload status, and TX/RX intervals with `show bfd neighbors details` and `show policy-map interface control-plane | include bfd`.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never enable BFD Echo mode without configuring `bfd echo-interface loopback<N>` and ensuring upstream ACLs/uRPF do not drop Echo packets (`UDP 3785`) sourced from that loopback. Additionally, never run aggressive `<100ms` BFD timers over WAN/dark-fiber DWDM links or during non-graceful ISSU upgrades without verifying platform ISSU BFD timer compatibility, or a minor transient will tear down every BGP/OSPF adjacency simultaneously.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Capture `checkpoint pre-bfd-chg` and `show bfd neighbors` before tuning `bfd interval` or binding protocols to BFD. If false-positive BFD flaps destabilize OSPF or BGP, immediately remove protocol BFD binding (`no bfd` on the neighbor/interface) or widen timers (`bfd interval 500 min_rx 500 multiplier 3`) without bouncing the underlying routing session—or execute `rollback running-config checkpoint pre-bfd-chg`.' }
    ],
    cliConfigs: [
      {
        title: 'BFD Global Echo Interface & Conservative Spine-Leaf Timers (Simulated evidence)',
        label: 'BFD Global Echo Interface & Conservative Spine-Leaf Timers (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
feature bfd
!
interface loopback10
  description BFD-ECHO-SOURCE
  ip address 10.255.254.11/32
!
bfd interval 250 min_rx 250 multiplier 3
bfd echo-interface loopback10
!
interface Ethernet1/49
  description P2P-TO-SPINE01
  no switchport
  ip address 10.255.1.0/31
  bfd interval 250 min_rx 250 multiplier 3
  ip ospf bfd`
      },
      {
        title: 'Verify BFD Session State, Clients, Timers & CoPP Counters (Simulated evidence)',
        label: 'Verify BFD Session State, Clients, Timers & CoPP Counters (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show bfd neighbors details
show bfd neighbors interface Ethernet1/49
show policy-map interface control-plane | section bfd
show copp status`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bfd neighbors details` reports `State: Up` with negotiated `MinTxInt: 250000`, `MinRxInt: 250000`, `Multiplier: 3`, registered client `ospf-UNDERLAY` (or `bgp-65101`), and zero CoPP drops in `copp-system-p-class-bfd`.',
    comparisonTable: {
      title: 'NX-OS BFD Operating Modes & Operational Caveats',
      headers: ['Mode / Feature', 'Packet Path & UDP Port', 'NX-OS Prerequisite', 'Primary Caveat'],
      rows: [
        ['BFD Asynchronous', 'Control packets UDP 3784 between peer CPUs/ASICs', '`feature bfd` + `bfd` on protocol/intf', 'Must match CoPP capacity & ISSU min timers'],
        ['BFD Echo Mode', 'Loopback-sourced UDP 3785 looped by peer ASIC', '`bfd echo-interface loopback<N>` required', 'Blocked if uRPF or strict ACLs filter self-sourced loop'],
        ['Multihop BFD', 'Routed UDP 4784 across >=2 L3 hops', '`bfd multihop interval ...` + `update-source`', 'Typically CPU-processed; higher jitter sensitivity']
      ]
    },
    troubleshooting: [
      {
        symptom: 'BFD neighbor session stays `Down` or `Init` while underlying OSPF/BGP session is `Up`',
        causes: ['Missing `bfd echo-interface loopback<N>` when Echo mode is active on the interface.', 'Strict ACL or CoPP rate-limit dropping UDP `3784`/`3785` packets between peers.'],
        resolution: ['Configure `bfd echo-interface loopback10` globally (or test `no bfd echo` temporarily to isolate Echo vs Async).', 'Inspect `show policy-map interface control-plane | section bfd` and interface ACL hit counters for `UDP 3784`/`3785` drops.']
      },
      {
        symptom: 'All BFD-protected BGP/OSPF sessions flap simultaneously during control-plane CPU spike or ISSU',
        causes: ['BFD timers set too aggressively (e.g., `50ms x 3`) below ISSU or software-punt survival thresholds.', 'CoPP `copp-system-p-class-bfd` violated by unrelated control-plane burst or multicast/broadcast storm.'],
        resolution: ['Relax timers to `250ms–300ms x 3` (`>= 750ms–900ms` detection) aligned with Nexus ISSU guidelines.', 'Verify `show bfd neighbors details` shows hardware offload (`HW` / platform support) where expected and raise CoPP BFD class CIR if justified.']
      }
    ],
    labExercise: {
      title: 'Lab: BFD Echo Configuration, Protocol Binding & CoPP Verification',
      objectives: ['Configure `feature bfd` with `bfd echo-interface` and conservative `250ms x 3` timers', 'Verify protocol client registration and CoPP zero-drop operation'],
      steps: [
        'Enable `feature bfd`, create `loopback10` (`10.255.254.11/32`), and bind `bfd echo-interface loopback10`.',
        'Enable `ip ospf bfd` (or `neighbor ... bfd`) on `Ethernet1/49` and verify `show bfd neighbors details` shows `State: Up` and client registration.',
        'Check `show policy-map interface control-plane | section bfd` before and after simulated link flap to confirm clean CoPP handling.'
      ]
    },
    interviewQA: [
      { q: 'Why does NX-OS require `bfd echo-interface loopback<N>` when BFD Echo mode is enabled?', a: 'B1-B2: BFD Echo packets must be sent with a valid local loopback source IP so the remote switch’s forwarding plane can cleanly route them right back. Senior Detail: In Echo mode (`UDP 3785`), the peer switch forwards the packet using its hardware routing table back to the sender’s IP without processing it in its BFD daemon. Providing a dedicated `bfd echo-interface` gives NX-OS a stable `/32` source IP and avoids uRPF or self-source spoofing drops.', difficulty: 'Principal' },
      { q: 'What happens to BGP or OSPF if a Nexus switch has a BFD session flap due to CoPP exhaustion rather than a real link failure?', a: 'B1-B2: BFD immediately tells BGP or OSPF that the neighbor is dead, tearing down healthy routing sessions unnecessarily. Senior Detail: Because BFD clients act on BFD Down notifications instantly, CoPP drops on `copp-system-p-class-bfd` (for non-offloaded or multihop BFD) mimic a fiber cut and force full routing reconvergence across healthy links.', difficulty: 'Principal' },
      { q: 'Why do Nexus ISSU upgrade procedures specify minimum BFD timer values before starting an in-service upgrade?', a: 'B1-B2: During ISSU control-plane reload/switchover, non-offloaded timers or state handoffs can pause briefly, causing ultra-fast BFD timers to expire. Senior Detail: Even with hardware offload or Graceful Restart, NX-OS ISSU guidelines require timers high enough (often `>= 300ms` with multiplier `3`) to absorb control-plane quiesce windows without triggering false routing teardowns.', difficulty: 'Senior' },
      { q: 'How does BFD behave over a Layer 3 Port-Channel (`port-channel49`) if only one of two physical member links fails?', a: 'B1-B2: With standard single-session BFD over a Port-Channel, traffic keeps flowing on the surviving member link; with `bfd per-link`, BFD monitors each physical member independently. Senior Detail: Standard BFD runs one logical session hashed onto a single member link—if that member dies and LACP withdraws it fast enough, BFD survives on the remaining link. `bfd per-link` (`RFC 7130` micro-BFD) binds an independent BFD session to every member port so silent optical brownouts pull only the broken member.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 },
      { label: 'RFC 5880 — Bidirectional Forwarding Detection (BFD)', url: REFS.rfc5880 },
      { label: 'RFC 5881 — BFD for IPv4 and IPv6 (Single Hop)', url: REFS.rfc5881 }
    ]
  });

  // =========================================================================
  // 11. nx5d2a-l3-loopback-p2p-underlay
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3, {
    id: 'nx5d2a-l3-loopback-p2p-underlay',
    title: 'Loopback & Point-to-Point /30 vs /31 Underlay Addressing (VXLAN/EVPN Readiness)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Design deterministic Loopback0 (/32) and point-to-point /31 (RFC 3021) vs /30 underlay IP addressing schemas on NX-OS to establish clean routing reachability readiness for future overlay/VXLAN fabrics.',
    tags: ['NX-OS', 'Loopback0', 'RFC 3021', '/31 Subnet', 'Underlay Addressing', 'Spine-Leaf'],
    overview: 'Every resilient Spine-Leaf Layer 3 underlay starts with a disciplined IP addressing plan separating **node identity Loopbacks (`/32`)** from **point-to-point transit links (`/31` or `/30`)**. By pinning OSPF/BGP router-IDs and future overlay endpoint reachability strictly to **Loopback0** (`/32`)—and standardizing link subnets on **`/31` (`RFC 3021`)**—engineers halve transit IP waste, eliminate broadcast-storm vectors on P2P links, and establish clean underlay readiness before later **VXLAN/EVPN** overlay modules are introduced.',
    keyConcepts: [
      { term: 'Loopback0 (/32) Stability & Underlay Readiness', detail: 'Physical interface IPs go down whenever a transceiver or fiber link flaps. Assigning a dedicated `interface loopback0` (`/32`) from a contiguous summary block (e.g., `10.255.255.0/24`) provides an always-up Router-ID, iBGP/management anchor, and future VTEP/overlay transport target reachable over any surviving ECMP spine path.' },
      { term: 'Point-to-Point /31 (RFC 3021) vs /30 Addressing', detail: 'A traditional `/30` subnet allocates 4 IPs per P2P link (network, 2 hosts, broadcast), wasting 50% of address space across hundreds of Spine-Leaf cables. **RFC 3021 `/31`** uses both addresses (`x.y.z.0` and `x.y.z.1`) as valid host endpoints on point-to-point links with zero broadcast address—doubling link density per `/24` transit block.' },
      { term: 'ip unnumbered Loopback0 vs Explicit /31 Observability', detail: 'NX-OS supports `ip unnumbered loopback0` on P2P underlay links (borrowing Loopback0’s IP to save transit subnets entirely), which pairs well with OSPF `point-to-point` or BGP unnumbered (IPv6 link-local). However, explicit `/31` addressing remains widely favored in enterprises for unambiguous `traceroute` hop identification, SNMP interface polling, and per-link ACL/telemetry debugging.' }
    ],
    architectureDetails: [
      { term: 'Deterministic Pod/Spine/Leaf IP Encoding', title: 'Deterministic Pod/Spine/Leaf IP Encoding', detail: 'Encode topology directly into IP octets: e.g., `10.255.255.1–10` for Spine Loopback0s, `10.255.255.11–99` for Leaf Loopback0s, and `10.255.<spine-id>.<leaf-pair>/31` for P2P uplinks. Summarizable blocks simplify prefix-list filters (`10.255.255.0/24 eq 32`) and prevent accidental overlap with tenant server VLANs (`10.100.x.x`).' },
      { term: 'Scope Boundary: Underlay Readiness Only', title: 'Scope Boundary: Underlay Readiness Only', detail: 'At this Layer 3 underlay stage, Loopback0 reachability is verified purely via OSPF or eBGP/iBGP unicast IPv4 routing (`ping <remote-lo0> source loopback0`). Dedicated VXLAN NVE interfaces, Anycast VTEP Loopbacks (`Loopback1`), and MP-BGP EVPN L2VPN address-families build directly atop this `/32` underlay foundation in subsequent fabric modules.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never share a `/31` P2P transit link across an intermediate Layer 2 switch or shared broadcast VLAN—`/31` (`RFC 3021`) assumes strictly two endpoints on a point-to-point wire (`no switchport`). Also ensure monitoring tools, firewalls, and legacy peer appliances support `/31` masks before deploying `/31` outside the Spine-Leaf core.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Capture `checkpoint pre-addr-chg` and verify zero overlapping subnets in `show ip route` before renumbering P2P links from `/30` to `/31`. If an older peer appliance rejects `.0` or `.1` host assignment on a `/31`, revert that specific boundary link to a dedicated `/30` (`rollback running-config checkpoint pre-addr-chg`) while keeping `/31` inside the Nexus fabric.' }
    ],
    cliConfigs: [
      {
        title: 'Loopback0 & RFC 3021 /31 Spine-Leaf Underlay Addressing (Simulated evidence)',
        label: 'Loopback0 & RFC 3021 /31 Spine-Leaf Underlay Addressing (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
interface loopback0
  description UNDERLAY-ROUTER-ID-VTEP-READY
  ip address 10.255.255.11/32
!
interface Ethernet1/49
  description TO-SPINE01-ETH1-1
  no switchport
  mtu 9216
  ip address 10.255.1.0/31
  no shutdown
!
interface Ethernet1/50
  description TO-SPINE02-ETH1-1
  no switchport
  mtu 9216
  ip address 10.255.2.0/31
  no shutdown`
      },
      {
        title: 'Verify /31 Subnets, Loopback0 Connectivity & Route Table Hygiene (Simulated evidence)',
        label: 'Verify /31 Subnets, Loopback0 Connectivity & Route Table Hygiene (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show ip interface brief
show ip route connected
ping 10.255.255.12 source 10.255.255.11 count 5
traceroute 10.255.255.12 source 10.255.255.11`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip interface brief` shows `Lo0` (`10.255.255.11/32`), `Eth1/49` (`10.255.1.0/31`), and `Eth1/50` (`10.255.2.0/31`) all `up/up`, and `ping 10.255.255.12 source 10.255.255.11 count 5` succeeds across ECMP spine paths with 5/5 ICMP echo replies.',
    comparisonTable: {
      title: 'Spine-Leaf P2P Underlay Addressing Options (/30 vs /31 vs Unnumbered)',
      headers: ['Criterion', '/30 Subnet (4 IPs)', '/31 RFC 3021 (2 IPs)', 'ip unnumbered Loopback0'],
      rows: [
        ['Usable Host IPs per Link', '2 out of 4 (50% waste)', '2 out of 2 (100% efficient)', '0 transit IPs consumed'],
        ['Traceroute Hop Clarity', 'Explicit per-interface hop IP', 'Explicit per-interface hop IP', 'All hops report Loopback0 IP (harder link ID)'],
        ['Legacy Peer Compatibility', 'Universal across all devices', 'Supported on NX-OS/IOS/EOS/Junos; check old firewalls', 'Requires OSPF P2P or BGP unnumbered'],
        ['Recommended DC Role', 'External WAN/legacy firewall handoffs', 'Standard Spine-Leaf internal P2P underlay', 'Massive Clos fabrics optimizing IP exhaustion']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Firewall or legacy appliance rejects `.0` or `.1` IP configuration on a `/31` transit link',
        causes: ['External third-party appliance or legacy management stack does not implement RFC 3021 `/31` host assignment.', 'Link traverses a switched L2 VLAN SVI rather than a true `no switchport` P2P interface.'],
        resolution: ['Reserve `/31` addressing for `no switchport` P2P links between modern routers/Nexus switches.', 'Use `/30` subnets (`255.255.255.252`) strictly on external boundary handoffs to legacy appliances or multi-access SVIs.']
      },
      {
        symptom: 'Loopback0 ping succeeds between adjacent leaves, but fails with `MTU` or source-address mismatch when testing jumbo underlay readiness',
        causes: ['Operator ran `ping 10.255.255.12` without `source 10.255.255.11`, causing egress P2P `/31` IP to be used instead of Loopback0 (testing transit prefix rather than `/32` Loopback route).', 'Transit link MTU was left at `1500` instead of `9216`, blocking future VXLAN-ready jumbo tests (`df-bit packet-size 9000`).'],
        resolution: ['Always verify Loopback-to-Loopback reachability explicitly via `ping <remote-lo0> source <local-lo0> df-bit packet-size 9000`.', 'Standardize `mtu 9216` across all spine and leaf routed uplinks before moving to overlay provisioning.']
      }
    ],
    labExercise: {
      title: 'Lab: RFC 3021 /31 Underlay Subnetting & Loopback0 Reachability Readiness',
      objectives: ['Provision a contiguous Loopback0 `/32` block and `/31` P2P links on Nexus leaves/spines', 'Validate bidirectional Loopback-to-Loopback jumbo underlay readiness'],
      steps: [
        'Allocate `10.255.255.0/24` for Loopback0 `/32` IDs and `10.255.1.0/24` + `10.255.2.0/24` in `/31` slices for Spine-1 and Spine-2 P2P uplinks.',
        'Configure `Loopback0` and `Ethernet1/49–50` (`no switchport`, `mtu 9216`) and advertise Loopback0 `/32` via OSPF or eBGP.',
        'Run `ping 10.255.255.12 source 10.255.255.11 df-bit packet-size 9000` and confirm 100% success as an underlay readiness gate.'
      ]
    },
    interviewQA: [
      { q: 'Why do data center Spine-Leaf underlays standardize on `/31` subnets instead of `/30` subnets on internal P2P links?', a: 'B1-B2: `/31` (`RFC 3021`) uses only two IP addresses per point-to-point link instead of four, doubling the number of links per `/24` block. Senior Detail: Because a point-to-point Ethernet link (`no switchport`) has no broadcast domain needing a network or directed-broadcast address, `/31` assigns `.0` and `.1` directly to the two routers—allowing 128 P2P links per `/24` instead of 64.', difficulty: 'Senior' },
      { q: 'Why must overlay control planes and future VXLAN VTEPs anchor to `Loopback0` (`/32`) rather than a physical uplink IP?', a: 'B1-B2: Physical interface IPs go down if a single cable fails, whereas Loopback0 stays up as long as any spine path survives. Senior Detail: Loopback0 is a virtual interface decoupled from physical optics. Advertising Loopback0 `/32` across ECMP spine paths lets BGP sessions and future VTEP tunnels reroute seamlessly around failed uplinks without tearing down endpoints.', difficulty: 'Senior' },
      { q: 'Why do many operators still prefer explicit `/31` addressing over `ip unnumbered loopback0` in enterprise Spine-Leaf networks?', a: 'B1-B2: Explicit `/31` IPs make `traceroute`, SNMP monitoring, and per-link troubleshooting much clearer because every physical link has unique IPs. Senior Detail: While `ip unnumbered` saves transit IP space, every hop in `traceroute` reports the identical Loopback0 IP, hiding which specific spine cable or line-card dropped packets or spiked CRC errors.', difficulty: 'Principal' },
      { q: 'Why must underlay P2P links be validated at jumbo MTU (`9216`) during Loopback reachability testing before any overlay is built?', a: 'B1-B2: Future overlay encapsulations like VXLAN add 50+ bytes of outer header overhead, so the physical underlay must carry >1500-byte frames without fragmentation. Senior Detail: Verifying `ping <remote-lo0> source <local-lo0> df-bit packet-size 9000` at the underlay stage catches mismatched port MTUs (`1500` vs `9216`) immediately, before VXLAN encapsulation turns silent jumbo drops into hard-to-diagnose application stalls.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'RFC 3021 — Using 31-Bit Prefixes on IPv4 Point-to-Point Links', url: REFS.rfc3021 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x) (Underlay Prerequisites)', url: REFS.nxVxlan104 },
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 }
    ]
  });

  // =========================================================================
  // 12. nx5d2a-l3-tshoot-underlay
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3, {
    id: 'nx5d2a-l3-tshoot-underlay',
    title: 'Layer 3 Troubleshooting & Underlay Validation: RIB vs FIB vs Hardware Adjacency & E2E Path',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Execute a structured 5-stage NX-OS Layer 3 triage methodology bridging control-plane protocol state, URIB, UFIB, hardware ASIC adjacency/ARP programming, and CoPP/MTU end-to-end validation.',
    tags: ['NX-OS', 'Troubleshooting', 'RIB vs FIB', 'Adjacency', 'Hardware Forwarding', 'CoPP'],
    overview: 'A route visible in `show ip route` does **not** prove packets will forward in Nexus hardware. Effective senior Layer 3 troubleshooting on **Cisco NX-OS** isolates faults systematically across five distinct pipeline stages: **(1) Protocol Control Plane** (OSPF/BGP neighbor state), **(2) URIB** (`show ip route`), **(3) UFIB** (`show forwarding ipv4 route`), **(4) Hardware Adjacency & ARP** (`show forwarding adjacency`, `show ip arp`, Cloud Scale ASIC tables), and **(5) End-to-End Datapath & CoPP** (`ping df-bit`, `traceroute`, `show policy-map interface control-plane`).',
    keyConcepts: [
      { term: 'Stage 1–2: Control Plane vs URIB Winning Path', detail: 'A prefix received in `show bgp ipv4 unicast` or `show ip ospf database` can still fail to enter URIB (`show ip route vrf <name>`) due to an inaccessible BGP next-hop (`inaccessible`), higher Administrative Distance (`AD`), or `route-map` denial. Never jump to hardware checks before verifying the prefix is marked `*best` in the target VRF’s URIB.' },
      { term: 'Stage 3–4: UFIB & Hardware Adjacency Sync', detail: 'UFIB (`show forwarding ipv4 route`) translates URIB paths into ASIC next-hop pointers. If `show forwarding ipv4 route` shows `Drop` or `Null` or misses an ECMP leg present in URIB, inspect `show forwarding adjacency` and `show ip arp`—missing ARP resolution (`incomplete`), TCAM/LPM exhaustion (`show hardware capacity forwarding`), or stale hardware programming will silently drop traffic despite a healthy URIB.' },
      { term: 'Stage 5: MTU, Asymmetric Return Path & CoPP Triage', detail: 'Even when forward URIB/UFIB/ASIC entries are perfect, end-to-end traffic can fail if the remote node lacks a return route, an intermediate link drops `DF=1` jumbo frames (`ping ... df-bit packet-size 9000`), or **CoPP** drops ARP/BFD/OSPF control packets under rate-limiting (`show policy-map interface control-plane`).' }
    ],
    architectureDetails: [
      { term: 'Hardware Internal Forwarding Inspection', title: 'Hardware Internal Forwarding Inspection', detail: 'On Nexus 9000 Cloud Scale platforms, `show hardware internal forwarding l3 routes` (or `show system internal forwarding ipv4 route`) and `show consistency-checker l3-interface` / `show consistency-checker forwarding ipv4` expose rare software-to-ASIC programming desynchronizations where UFIB displays a valid route that ASIC memory omitted.' },
      { term: 'VRF-Aware & Source-Pinned E2E Probes', title: 'VRF-Aware & Source-Pinned E2E Probes', detail: 'Always run `ping <dst> vrf <vrf> source <src-lo0> packet-size <size> df-bit` and `traceroute` symmetrically from *both* endpoints. A bare `ping <dst>` uses the egress `/31` interface IP and `64`-byte MTU in `default` VRF—masking `/32` Loopback advertisement gaps, tenant VRF leaks, and MTU blackholes.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Never run invasive `clear ip route *` or `clear bgp *` across a production spine/leaf to "fix" suspected RIB/FIB staleness—doing so triggers a fabric-wide forwarding outage. Always diagnose using read-only `show` and `consistency-checker` commands first, and avoid unthrottled CPU `debug` commands without `debug-filter` or ACL scoping.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: Capture `show tech-support routing` / `checkpoint pre-tshoot-fix` before applying any corrective route-map, MTU, or static-route remediation. If a single-link drain (`ip ospf shutdown` or `router bgp -> neighbor <ip> shutdown`) reveals hardware adjacency corruption on one uplink, keep that uplink isolated and restore traffic via surviving ECMP paths while opening a clean maintenance window or rollback (`rollback running-config checkpoint pre-tshoot-fix`).' }
    ],
    cliConfigs: [
      {
        title: '5-Stage Underlay RIB -> FIB -> Adjacency -> Hardware Pipeline Check (Simulated evidence)',
        label: '5-Stage Underlay RIB -> FIB -> Adjacency -> Hardware Pipeline Check (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! === Stage 1 & 2: Protocol & URIB ===
show bgp ipv4 unicast 10.255.255.12/32
show ip route 10.255.255.12/32 detail
!
! === Stage 3 & 4: UFIB, Adjacency & Hardware Capacity ===
show forwarding ipv4 route 10.255.255.12/32 detail
show forwarding adjacency
show ip arp 10.255.1.1
show hardware capacity forwarding | include LPM|Host|ECMP`
      },
      {
        title: 'Stage 5: MTU, CoPP Drops & Consistency Checker Validation (Simulated evidence)',
        label: 'Stage 5: MTU, CoPP Drops & Consistency Checker Validation (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
ping 10.255.255.12 source 10.255.255.11 packet-size 9000 df-bit count 5
traceroute 10.255.255.12 source 10.255.255.11
show policy-map interface control-plane | include class-map|dropped
show consistency-checker forwarding ipv4`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route` and `show forwarding ipv4 route` match identical next-hops (`10.255.1.1`, `10.255.2.1`), `show forwarding adjacency` resolves concrete MAC/interface pointers, `show hardware capacity forwarding` shows ample LPM/ECMP headroom, `ping ... df-bit packet-size 9000` achieves 5/5 replies, and `show consistency-checker forwarding ipv4` reports `PASSED`.',
    troubleshooting: [
      {
        symptom: 'Prefix exists in `show ip route` (URIB) yet transit traffic drops silently across the Nexus leaf',
        causes: ['UFIB or hardware ASIC table failed to install the route due to LPM/Host table exhaustion or stale adjacency (`show hardware capacity forwarding`).', 'Next-hop ARP entry is stuck `INCOMPLETE` in `show ip arp`, leaving `show forwarding adjacency` unresolved.'],
        resolution: ['Compare `show ip route <prefix> detail` against `show forwarding ipv4 route <prefix> detail` and `show consistency-checker forwarding ipv4`.', 'Verify `show ip arp <next-hop>` resolves a valid MAC on the egress interface and inspect `show hardware capacity forwarding` for exhausted TCAM/ASIC regions.']
      },
      {
        symptom: 'Small ICMP pings succeed (`64 bytes`) between Loopbacks, while large application/overlay flows stall',
        causes: ['One Spine-Leaf link in an ECMP bundle has default `mtu 1500` instead of `9216`, silently dropping jumbo `DF=1` flows hashed onto that specific leg.', 'Upstream Path MTU Discovery (`ICMP Type 3 Code 4`) is blocked by an interface ACL or CoPP rate limiter.'],
        resolution: ['Run `ping <remote-lo0> source <local-lo0> packet-size 9000 df-bit` across each individual P2P link IP to isolate the misconfigured `1500`-byte port.', 'Align `mtu 9216` across all spine/leaf routed interfaces (`show interface | include Ethernet|MTU`) and permit ICMP Unreachable/Frag-Needed.']
      }
    ],
    labExercise: {
      title: 'Lab: End-to-End RIB-to-ASIC Layer 3 Underlay Fault Isolation',
      objectives: ['Correlate a single `/32` destination across BGP/OSPF, URIB, UFIB, ARP/Adjacency, and hardware consistency checks', 'Diagnose a hidden single-leg MTU mismatch inside an ECMP Spine-Leaf bundle'],
      steps: [
        'Trace `10.255.255.12/32` through `show ip route`, `show forwarding ipv4 route`, and `show forwarding adjacency` to document healthy baseline pointers.',
        'Simulate a hidden MTU discrepancy (`mtu 1500` on `Ethernet1/50`) and observe why `64`-byte `ping` succeeds while `packet-size 9000 df-bit` fails selectively on one ECMP hash.',
        'Inspect `show policy-map interface control-plane` and `show consistency-checker forwarding ipv4` to confirm clean CoPP and hardware table sync after remediation.'
      ]
    },
    interviewQA: [
      { q: 'Why is checking `show ip route` alone insufficient to prove a Nexus 9000 switch will forward packets to a destination?', a: 'B1-B2: `show ip route` only shows the software control-plane table (URIB); packets are actually forwarded by the hardware FIB and ASIC adjacency tables. Senior Detail: If UFIB fails to flatten a recursive route, if ARP for the next-hop is unresolved (`incomplete`), or if ASIC LPM/ECMP hardware tables are full or out of sync, the Nexus switch will drop packets in hardware despite `show ip route` looking completely normal.', difficulty: 'Principal' },
      { q: 'Why do small `ping` tests often pass across a Spine-Leaf fabric while production TCP/database transfers stall?', a: 'B1-B2: Default `64`-byte pings fit inside a `1500`-byte MTU and may hash onto a healthy ECMP path, hiding jumbo-frame drops on one misconfigured spine link. Senior Detail: When one of four ECMP uplinks is left at `mtu 1500` instead of `9216`, standard `64`-byte ICMP succeeds 100%, while `DF=1` jumbo frames or encapsulated flows hashed onto that broken leg drop silently—caught immediately by `ping ... packet-size 9000 df-bit`.', difficulty: 'Senior' },
      { q: 'What command checks whether the Nexus control-plane RIB/FIB state actually matches the Cloud Scale ASIC hardware tables?', a: 'B1-B2: NX-OS provides built-in `show consistency-checker` commands (`show consistency-checker forwarding ipv4`) alongside `show forwarding ipv4 route`. Senior Detail: `show consistency-checker forwarding ipv4` (and `l3-interface`) audits software UFIB records directly against ASIC hardware programming, surfacing silent hardware programming skews without disrupting forwarding traffic.', difficulty: 'Principal' },
      { q: 'Why should you always specify `vrf` and `source loopback0` when running `ping` and `traceroute` to validate underlay readiness?', a: 'B1-B2: Omitting `vrf` tests the `default` table instead of a tenant VRF, and omitting `source loopback0` uses the physical port IP instead of testing `/32` Loopback routing. Senior Detail: Using the egress `/31` IP only tests whether the remote node can reach that transit link—not whether the remote node holds a valid `/32` Loopback0 route and symmetric return path back to your Loopback0.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 },
      { label: 'Cisco Nexus 9000 Series Configuration Guides Index', url: REFS.nxInstallGuides }
    ]
  });
})();
