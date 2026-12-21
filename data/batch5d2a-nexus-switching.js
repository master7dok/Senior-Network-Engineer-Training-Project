/**
 * Batch 5D.2A Cisco Nexus, NX-OS & Data Center Expert Masterclass — Module D (12 Topics):
 * - Subcategory: nexus-l2-switching (12 topics, IDs nx5d2a-l2-*)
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
    id: 'nexus-dc-masterclass',
    name: 'Cisco Nexus, NX-OS & Data Center Expert Masterclass',
    icon: '🏢',
    summary: 'Senior/Principal-level Data Center networking, Cisco Nexus 9000 Cloud Scale platforms, NX-OS administration, Layer 2 switching, vPC Expert Masterclass, Layer 3 underlay routing, physical optics, and lifecycle operations.'
  };

  const SUB_L2 = {
    id: 'nexus-l2-switching',
    name: 'Data Center Layer 2 Switching, STP & LACP Engineering',
    summary: 'NX-OS VLAN architecture and vn-segment mapping, server/storage access ports, IEEE 802.1Q trunking, PVID/allowed-VLAN mismatch triage, Bridge Assurance, Rapid PVST+ vs MST scale, deterministic STP root/guard enforcement, LACP Actor/Partner states, port-channel hashing polarization, MAC move/storm control, and cross-layer L2 isolation.'
  };

  const REFS = {
    nxInstallGuides: 'https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/products-installation-and-configuration-guides-list.html',
    nxSysMgmt104x: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/104x/system_management/configuration/guide/b-cisco-nexus-9000-series-nx-os-system-management-configuration-guide-104x.html',
    rfc1918: 'https://www.rfc-editor.org/rfc/rfc1918',
    rfc5737: 'https://www.rfc-editor.org/rfc/rfc5737'
  };

  // =========================================================================
  // 1. nx5d2a-l2-vlan-arch-states
  // =========================================================================
  addTopic(cisco, CAT, SUB_L2, {
    id: 'nx5d2a-l2-vlan-arch-states',
    title: 'VLAN Architecture & Operational States on NX-OS',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer deterministic Layer 2 broadcast domains on Cisco Nexus 9000 switches using NX-OS VLAN lifecycle states, reserved internal ranges, and VXLAN vn-segment mappings without silent forwarding drops.',
    tags: ['Nexus 9000', 'NX-OS', 'VLAN', 'vn-segment', 'Broadcast Domain', 'Layer 2'],
    overview: 'On **Cisco NX-OS**, VLAN creation, activation, and hardware allocation differ significantly from campus IOS-XE defaults. NX-OS stores VLAN definitions directly in `running-config` rather than a legacy `vlan.dat` database, enforces strict `state active` versus `state suspend` operational controls, reserves an internal VLAN block (default `3968–4094`) for routed subinterfaces and hardware functions, and supports **VXLAN** bridging via explicit `vn-segment <vni>` bindings inside VLAN definitions.',
    keyConcepts: [
      { term: 'Operational States: active vs suspend & shutdown', detail: 'In NX-OS, `state suspend` keeps the VLAN configured in the database while shutting down Layer 2 forwarding for that VLAN across the switch, whereas `shutdown` under `vlan <id>` disables both L2 bridging and associated SVI operations locally. Crucially, `no state suspend` or `no shutdown` must be verified during provisioning because suspended VLANs appear in `show running-config` yet drop all frames in hardware.' },
      { term: 'Reserved Internal VLAN Allocation', detail: 'NX-OS reserves 128 contiguous VLANs (default `3968–4094` on Nexus 9000) for internal Layer 3 routed ports, port-channel subinterfaces, and diagnostics. If an enterprise migrates legacy VLAN IDs in the `3968–4047` range onto Nexus leaves, `system vlan <start-vlan> reserve` must relocate the internal block before provisioning conflicting user VLANs.' },
      { term: 'VLAN-to-VNI Mapping with vn-segment', detail: 'When `feature vn-segment-vlan-based` is enabled for VXLAN fabrics, each customer VLAN maps 1:1 to a 24-bit **VXLAN Network Identifier (VNI)** via `vn-segment <vni>` under `vlan <id>`. Separating local leaf VLAN IDs from fabric-wide VNI identifiers decouples rack-local 802.1Q tags from spine-leaf overlay segmentation.' }
    ],
    architectureDetails: [
      { term: 'NX-OS VLAN Configuration Persistence', title: 'NX-OS VLAN Configuration Persistence', detail: 'Unlike legacy Catalyst switches that depended on `vlan.dat` and VTP synchronization, Nexus 9000 leaves run VTP in `off` or `transparent` mode in production data centers and store all VLANs, names, and `vn-segment` bindings inside `startup-config`. Every leaf switch requires explicit VLAN provisioning via Ansible, Terraform, NDFC, or dual-peer change templates.' },
      { term: 'Hardware Forwarding & SVI Dependency', title: 'Hardware Forwarding & SVI Dependency', detail: 'An SVI (`interface Vlan<id>`) on NX-OS remains in `line protocol down (Autostate)` until the VLAN exists in `active` state and at least one forwarding port (access, trunk, or vPC peer-link carrying that VLAN) is `up/up` in STP forwarding state. Creating an SVI before creating the underlying `vlan <id>` causes silent gateway reachability failure.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition: Audit `system vlan` reservations and active `feature vn-segment-vlan-based` requirements before allocating VLANs above `3967`. Operational risk: Issuing `state suspend` or `shutdown` on a live production VLAN immediately blackholes all host and SVI traffic in that broadcast domain across the local Nexus switch, and relocating `system vlan` reserve requires a switch reload or clean port teardown.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture a pre-change NX-OS checkpoint (`checkpoint pre-vlan-chg`) and baseline `show vlan brief` output before modifying VLAN states or `vn-segment` mappings. If host connectivity degrades, restore the prior active state with `no shutdown` / `state active` under `vlan <id>` or execute `rollback running-config checkpoint pre-vlan-chg`.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS VLAN Provisioning, VXLAN vn-segment & Internal Reserve Check (Simulated evidence)',
        label: 'NX-OS VLAN Provisioning, VXLAN vn-segment & Internal Reserve Check (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
feature interface-vlan
feature vn-segment-vlan-based

vlan 110
  name APP_TIER_PROD
  vn-segment 10110
  state active
  no shutdown

vlan 120
  name DB_TIER_PROD
  vn-segment 10120
  state active
  no shutdown

interface Vlan110
  description PROD_APP_GW
  no shutdown
  ip address 10.110.0.1/24`
      },
      {
        title: 'Operational VLAN State & Internal Allocation Verification (Simulated evidence)',
        label: 'Operational VLAN State & Internal Allocation Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vlan brief
show vlan id 110,120
show system internal vlan info
show interface Vlan110 brief
! Confirm Status is 'active' (not 'suspend' or 'act/lshut') and ports are assigned`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vlan brief` lists VLANs `110` and `120` with `active` status and mapped member interfaces; `show system internal vlan info` confirms non-overlapping internal VLANs (`3968–4094`), and `show interface Vlan110 brief` reports `up/up` once at least one active forwarding port carries VLAN `110`.',
    comparisonTable: {
      title: 'NX-OS VLAN Operational States & Behavioral Impact',
      headers: ['NX-OS State / Command', 'show vlan brief Status', 'L2 Bridging State', 'SVI L3 State', 'Primary Use Case'],
      rows: [
        ['state active + no shutdown', 'active', 'Forwarding on active STP ports', 'Up (if active port in VLAN)', 'Normal production bridging & routing'],
        ['state suspend', 'suspend', 'Disabled across switch', 'Down', 'Temporary L2 isolation while keeping config'],
        ['shutdown (under vlan)', 'act/lshut', 'Disabled locally', 'Down (Autostate)', 'Maintenance drain of local VLAN + SVI'],
        ['VLAN missing from DB', 'Not listed', 'Frames dropped on ingress', 'Admin/Line down', 'Misconfigured trunk or access port']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly provisioned server NIC cannot reach default gateway on Vlan110 despite switchport link showing up/up',
        causes: [
          'VLAN 110 was assigned to the interface before `vlan 110` was created globally, or `vlan 110` was left in `state suspend` / `shutdown`.',
          'VXLAN `vn-segment 10110` was configured without `feature vn-segment-vlan-based` or NVE peer mapping, breaking hardware flood-list programming.'
        ],
        resolution: [
          'Run `show vlan id 110` and verify status reads `active` rather than `suspend` or `act/lshut`.',
          'Configure `vlan 110` with `state active` and `no shutdown`, then confirm `show interface Vlan110` transitions to `up/up`.'
        ]
      },
      {
        symptom: 'NX-OS rejects creation of legacy VLAN 3990 during campus-to-Nexus migration',
        causes: [
          'VLAN 3990 falls inside the default Nexus 9000 reserved internal VLAN block (`3968–4094`) used for L3 routed interfaces.',
          'Existing routed subinterfaces or ports already hold dynamic internal VLAN IDs in that range.'
        ],
        resolution: [
          'Check `show vlan internal usage` to identify allocated internal VLANs.',
          'Either renumber the migrated VLAN outside `3968–4094` or run `system vlan <new-base> reserve` during a planned reload window.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: NX-OS VLAN State Transitions & Reserved Range Audit',
      objectives: [
        'Validate `state active`, `state suspend`, and `shutdown` effects on L2 bridging and SVI autostate',
        'Verify `vn-segment` binding syntax and internal reserved VLAN boundaries on Nexus 9300'
      ],
      steps: [
        'Create VLANs `110` and `120` with names and `vn-segment` IDs `10110` and `10120`, verifying `show vlan brief`.',
        'Toggle `state suspend` on VLAN `120`, record the status change in `show vlan id 120` and `show interface Vlan120`, then restore `state active`.',
        'Inspect `show system internal vlan info` and document the exact command needed if VLAN `4000` were required for an external migration.'
      ]
    },
    interviewQA: [
      { q: 'What is the operational difference between `state suspend` and `shutdown` under an NX-OS VLAN definition?', a: 'B1-B2: Both stop traffic on the VLAN, but `state suspend` marks the VLAN suspended in the L2 database while `shutdown` administratively disables the local VLAN instance. Senior Detail: In `show vlan brief`, `state suspend` displays `suspend` and halts L2 switching across the switch, whereas `shutdown` shows `act/lshut` (active/local shutdown) and keeps the VLAN definition active conceptually while blocking local forwarding and driving the corresponding SVI down via Autostate.', difficulty: 'Senior' },
      { q: 'Why does Nexus 9000 reject creating VLAN 4000 out of the box, and how do you resolve it safely?', a: 'B1-B2: Nexus reserves the top 128 VLAN IDs by default for internal routed ports. Senior Detail: NX-OS uses VLANs `3968–4094` internally for L3 routed interfaces (`no switchport`) and port-channel subinterfaces. You resolve conflicts by either translating/renumbering the legacy VLAN or relocating the block with `system vlan <start> reserve`, keeping in mind that changing reserved ranges impacts live internal allocations and requires a clean maintenance window.', difficulty: 'Senior' },
      { q: 'How does `vn-segment` relate to a traditional IEEE 802.1Q VLAN on a Nexus 9000 leaf?', a: 'B1-B2: The VLAN ID stays local to the rack ports while `vn-segment` assigns the fabric-wide VXLAN ID. Senior Detail: With `feature vn-segment-vlan-based`, the 12-bit 802.1Q VLAN (`1–4094`) classifies local access/trunk frames on the leaf, and `vn-segment <vni>` maps that bridge domain into a 24-bit VXLAN VNI (`1–16777214`) encapsulated toward the spine underlay.', difficulty: 'Senior' },
      { q: 'Why can an SVI on NX-OS stay `down` even after you execute `no shutdown` on `interface Vlan110`?', a: 'B1-B2: NX-OS Autostate keeps the SVI down until the underlying VLAN exists and has at least one active forwarding port. Senior Detail: Unlike router loopback interfaces, an SVI requires VLAN `110` to be created, in `state active` / `no shutdown`, and present on at least one `up/up` access, trunk, or vPC peer-link port in STP forwarding state (unless `no autostate` is explicitly configured).', difficulty: 'Intermediate' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Installation and Configuration Guides', url: REFS.nxInstallGuides },
      { label: 'Cisco Nexus 9000 NX-OS System Management Configuration Guide 10.4(x)', url: REFS.nxSysMgmt104x }
    ]
  });

  // =========================================================================
  // 2. nx5d2a-l2-access-port-design
  // =========================================================================
  addTopic(cisco, CAT, SUB_L2, {
    id: 'nx5d2a-l2-access-port-design',
    title: 'Access Port Design, Server NIC & Dual-Homed Storage Connections',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Standardize Nexus 9000 edge access interfaces for bare-metal servers, iSCSI/NAS storage arrays, and management appliances using STP edge hardening, jumbo MTU 9216, and hardware storm-control.',
    tags: ['Access Port', 'Nexus 9000', 'MTU 9216', 'Storm Control', 'Storage', 'PortFast'],
    overview: 'Data center access ports connecting bare-metal compute nodes, out-of-band BMC/iLO interfaces, and dual-homed NAS/iSCSI storage targets cannot rely on default campus switchport behavior. On **Cisco Nexus 9000**, leaving a server access port in default `normal` STP mode delays link forwarding by 30 seconds during PXE boot or NIC failover, while omitting `mtu 9216` silently drops jumbo storage frames and leaving broadcast/multicast thresholds unbounded risks fabric saturation during NIC driver storms.',
    keyConcepts: [
      { term: 'STP Edge Transition & PXE/NIC Failover', detail: 'Configuring `spanning-tree port type edge` (the NX-OS equivalent of PortFast) transitions server and storage links directly to STP forwarding without 30-second Listening/Learning delays. This prevents DHCP/PXE timeouts and iSCSI path-failover stalls during server reboots or active-standby NIC driver swaps.' },
      { term: 'Jumbo Frame MTU 9216 Engineering', detail: 'Nexus 9000 Cloud Scale platforms enforce a system jumbo MTU (`system jumbomtu 9216` default on NX-OS) and per-interface `mtu 9216` configuration. Every hop in an iSCSI, NFS, or vMotion L2 path—server NIC, access port, port-channel, and vPC peer-link—must match `mtu 9216` (or >=9000 end-to-end) to prevent silent jumbo frame drops.' },
      { term: 'Hardware Storm-Control & Dual-Homed Storage', detail: 'Hardware `storm-control broadcast level` and `storm-control multicast level` protect shared leaf buffers from malfunctioning NICs or virtual-switch loops. For dual-homed storage controllers using active-passive MPIO/multipathing across two ToR switches without LACP, access ports carry independent L3/iSCSI VLANs per fabric A/B rather than bridging storage subnets across leaves.' }
    ],
    architectureDetails: [
      { term: 'NX-OS Speed, FEC & Breakout Considerations', title: 'NX-OS Speed, FEC & Breakout Considerations', detail: 'Modern 25G SFP28 server links on Nexus 9300-FX3/GX2 require explicit **Forward Error Correction (FEC)** alignment (`fec rs-fec` vs `fec cl91` vs `auto`) with server ConnectX/E810 NICs when using twinax DAC or SR optics. Mismatched FEC leaves physical link `sfpAbsent` or `linkFlapErrDisabled` before Layer 2 ever comes up.' },
      { term: 'Dedicated Storage vs Converged Access Ports', title: 'Dedicated Storage vs Converged Access Ports', detail: 'Enterprise iSCSI/NVMe-TCP designs separate storage traffic onto dedicated non-routed VLANs (air-gapped Fabric A and Fabric B) using single-VLAN access ports, avoiding STP convergence exposure on storage paths. Converged hypervisor ports instead use trunking with strict VLAN pruning.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition: Confirm that host NICs, vSwitches, and upstream vPC peer-links already support `mtu 9216` before enabling jumbo frames on storage arrays, and verify the endpoint is non-bridging before applying `spanning-tree port type edge`. Operational risk: Enabling `spanning-tree port type edge` paired with BPDU Filter on a port connected to a hidden switch or misconfigured hypervisor vSwitch creates an immediate L2 forwarding loop.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Apply standardized interface templates per port role and save `checkpoint pre-access-std` prior to cutover. If a server NIC fails negotiation or experiences drops after jumbo MTU or storm-control changes, revert the single interface via `default interface Ethernet1/12` followed by restoring the known-good baseline port configuration or `rollback running-config checkpoint pre-access-std`.' }
    ],
    cliConfigs: [
      {
        title: 'Nexus 9300 Hardened Bare-Metal & iSCSI Storage Access Port Profile (Simulated evidence)',
        label: 'Nexus 9300 Hardened Bare-Metal & iSCSI Storage Access Port Profile (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
vlan 130
  name ISCSI_FABRIC_A
  state active

interface Ethernet1/12
  description SRV-DB01_NIC1_ISCSI_A
  switchport
  switchport mode access
  switchport access vlan 130
  spanning-tree port type edge
  spanning-tree bpduguard enable
  mtu 9216
  storm-control broadcast level 1.00
  storm-control multicast level 2.00
  no shutdown`
      },
      {
        title: 'Access Port Link, MTU, FEC & Storm-Control Verification (Simulated evidence)',
        label: 'Access Port Link, MTU, FEC & Storm-Control Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show interface Ethernet1/12
show interface Ethernet1/12 capabilities | include Model|Speed|FEC
show spanning-tree interface Ethernet1/12 detail
show interface Ethernet1/12 counters storm-control
! Verify MTU is 9216, Port Type is Edge, BPDU Guard is enabled, and 0 storm drops`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface Ethernet1/12` confirms `connected`, `MTU 9216 bytes`, and `FEC` aligned; `show spanning-tree interface Ethernet1/12 detail` confirms `Port Type: Edge` and `Bpdu guard is enabled`; `show interface Ethernet1/12 counters storm-control` confirms zero dropped broadcast/multicast packets under steady load.',
    comparisonTable: {
      title: 'Server & Storage Access Port Profiles on Nexus 9000',
      headers: ['Port Role', 'Switchport Mode', 'STP Port Type', 'MTU', 'Storm-Control & Notes'],
      rows: [
        ['Bare-Metal / iSCSI Storage NIC', 'access (single VLAN)', 'edge + bpduguard', '9216', 'Broadcast 1%, Multicast 2%; air-gapped Fabric A/B'],
        ['OOB BMC / iDRAC / iLO Port', 'access (MGMT VLAN)', 'edge + bpduguard', '1500', '1G copper/SFP; strict ACL on management SVI'],
        ['Unknown / Staging Lab Port', 'shutdown by default', 'normal', '1500', 'No edge optimization until device role verified']
      ]
    },
    troubleshooting: [
      {
        symptom: 'iSCSI storage initiator connects at 1G/25G and pings with 1472-byte ICMP, but storage mount hangs under I/O',
        causes: [
          'Server NIC is configured for 9000-byte jumbo frames while the Nexus access port remains at default `mtu 1500` (or vice versa on an intermediate trunk/peer-link).',
          'Asymmetric Path MTU causes silent L2 frame discards at the switch ingress buffer without ICMP Fragmentation Needed.'
        ],
        resolution: [
          'Verify `show interface Ethernet1/12 | include MTU` shows `MTU 9216 bytes` on every L2 port in the storage path.',
          'Test end-to-end jumbo framing from the server (`ping -M do -s 8972 10.130.0.20` on Linux) after matching `mtu 9216` on the Nexus interface.'
        ]
      },
      {
        symptom: '25G SFP28 server access port stays down/notconnect after cabling despite clean optical power levels',
        causes: [
          'Forward Error Correction mismatch between Nexus 9300 (`rs-fec` vs `fc-fec` / `off`) and the server NIC firmware.',
          'Copper DAC cable length or unsupported third-party transceiver rejected without approved optical handling.'
        ],
        resolution: [
          'Inspect `show interface Ethernet1/12 transceiver details` and `show interface Ethernet1/12 capabilities`.',
          'Align `fec rs-fec` or `fec off` explicitly to match the server NIC specification on 25G/100G links.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Hardened Server & Storage Access Port Standardization',
      objectives: [
        'Configure an NX-OS access interface with `spanning-tree port type edge`, `bpduguard`, `mtu 9216`, and `storm-control`',
        'Verify STP edge status and MTU consistency across the L2 path'
      ],
      steps: [
        'Provision VLAN `130` (`ISCSI_FABRIC_A`) and apply the hardened access profile to `Ethernet1/12`.',
        'Run `show interface Ethernet1/12` and `show spanning-tree interface Ethernet1/12 detail` to confirm immediate edge forwarding and jumbo MTU.',
        'Simulate a storm-control threshold breach review by checking `show interface Ethernet1/12 counters storm-control` and documenting safe thresholds for 25G vs 1G interfaces.'
      ]
    },
    interviewQA: [
      { q: 'Why does `mtu 9216` failure on a Layer 2 iSCSI path often look like random application hangs rather than a clean ICMP error?', a: 'B1-B2: Layer 2 switches drop oversized frames silently instead of sending ICMP "Fragmentation Needed" messages back to the server. Senior Detail: Small control-plane packets (ARP, TCP SYN, small pings) fit under 1500 bytes and succeed, giving a false impression of reachability, while 4 KB–64 KB storage reads/writes hit the 1500-byte interface limit and are discarded at ingress. Always validate jumbo L2 paths with DF-bit (`-M do -s 8972`) pings.', difficulty: 'Senior' },
      { q: 'Why do storage architects often prefer separate access-port fabrics (Fabric A / Fabric B) over LACP trunks for dual-homed iSCSI arrays?', a: 'B1-B2: Separate air-gapped VLANs let storage multipathing (MPIO) handle failover directly without cross-switch STP or LACP state dependencies. Senior Detail: In dual-fabric iSCSI designs, NIC1 connects to Leaf A in VLAN 130 and NIC2 connects to Leaf B in VLAN 131 with independent subnets. That removes L2 peer-link traversal, eliminates STP/LACP convergence coupling, and provides clean deterministic failover via host MPIO.', difficulty: 'Principal' },
      { q: 'What happens during bare-metal PXE boot if a Nexus access port lacks `spanning-tree port type edge`?', a: 'B1-B2: The port sits in STP listening and learning for 30 seconds while the server DHCP/PXE client gives up. Senior Detail: When a server powers on or reloads its NIC driver, the physical link bounces. Without `spanning-tree port type edge`, RPVST+/MST runs the 2 × Forward Delay (30 s) timer before forwarding frames, causing DHCPDISCOVER and PXE TFTP timeouts.', difficulty: 'Intermediate' },
      { q: 'Why should `storm-control` percentages on a 25G Nexus port differ from a 1G management port?', a: 'B1-B2: One percent of 25 Gbps is 250 Mbps of broadcast traffic, which is huge compared to 10 Mbps on a 1G port. Senior Detail: Percentage-based storm-control scales linearly with link bandwidth. A `1.00%` broadcast cap on a 100G or 25G port still permits hundreds of megabits per second of BUM traffic toward CPU/control-plane queues unless tuned lower (e.g., `0.20%`–`0.50%`) or paired with CoPP rate-limiting.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Installation and Configuration Guides', url: REFS.nxInstallGuides },
      { label: 'RFC 1918 — Address Allocation for Private Internets', url: REFS.rfc1918 }
    ]
  });

  // =========================================================================
  // 3. nx5d2a-l2-8021q-trunking
  // =========================================================================
  addTopic(cisco, CAT, SUB_L2, {
    id: 'nx5d2a-l2-8021q-trunking',
    title: 'IEEE 802.1Q Trunking, Pruning & VLAN Consistency',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer pruned IEEE 802.1Q trunks on Nexus 9000 switches for VMware ESXi clusters and HA firewall pairs while preventing accidental VLAN overwrites with strict `add`/`remove` operations.',
    tags: ['802.1Q', 'Trunking', 'VLAN Pruning', 'VMware ESXi', 'Firewall HA', 'NX-OS'],
    overview: 'In Nexus data centers, **IEEE 802.1Q** trunks carry multiple segmented workloads toward hypervisor hosts (VMware ESXi/NSX, Linux KVM), blade chassis interconnects, and active/standby firewall clusters. Unlike legacy campus switches that default to `allowed vlan 1-4094` and rely on VTP pruning, Nexus 9000 operations mandate explicit **manual VLAN pruning**, non-default native VLAN hygiene, and strict `switchport trunk allowed vlan add/remove` syntax to avoid wiping production VLANs during routine changes.',
    keyConcepts: [
      { term: 'Explicit Manual Pruning vs `allowed vlan 1-4094`', detail: 'Every VLAN allowed on a trunk builds STP logical ports (`VLAN × port`) and receives BUM flooding. Pruning trunks down to only the VLANs required by the connected ESXi cluster or firewall reduces STP CPU state, shrinks BUM blast radius, and keeps Nexus 9000 within STP logical-port scale limits.' },
      { term: 'Safe Incremental Edits: `add` and `remove`', detail: 'Running `switchport trunk allowed vlan 210` without the `add` keyword **overwrites** the entire existing allowed list on that interface or port-channel, causing an immediate outage for every other VLAN on the trunk. Senior engineers mandate `switchport trunk allowed vlan add <id>` and `remove <id>` in all change templates.' },
      { term: 'Hypervisor & Firewall Cluster Trunk Profiles', detail: 'ESXi hosts require `spanning-tree port type edge trunk` (PortFast trunk) because hypervisor vSwitches do not participate in STP, whereas downstream L2 switches or transparent firewalls that pass BPDUs must stay `port type normal` (or `network` between Nexus peers with Bridge Assurance).' }
    ],
    architectureDetails: [
      { term: 'VLAN Pruning & vPC Type-1 Consistency', title: 'VLAN Pruning & vPC Type-1 Consistency', detail: 'When trunking to a dual-homed ESXi host or firewall pair over **vPC**, the `allowed vlan` list is a vPC consistency parameter: if Peer 1 allows VLAN `210` and Peer 2 omits it, vPC suspends VLAN `210` (or the member port depending on graceful consistency settings). Both Nexus peers must receive identical pruned VLAN lists.' },
      { term: 'DTP Absence & Explicit Trunk Mode', title: 'DTP Absence & Explicit Trunk Mode', detail: 'NX-OS does **not** support Cisco Dynamic Trunking Protocol (DTP). Every trunk interface must be explicitly configured with `switchport mode trunk`. Note that NX-OS also omits `switchport trunk encapsulation dot1q` because Nexus 9000 only speaks IEEE 802.1Q (ISL is unsupported).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition: Inspect `show interface <intf> trunk` on both vPC peers before editing any trunk VLAN list, and verify `vlan <id>` already exists in `active` state. Operational risk: Omitting `add` on `switchport trunk allowed vlan <id>` instantly drops every existing production VLAN on that trunk (including VMware vMotion, vSAN, or firewall inside/outside subinterfaces).' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Record `show running-config interface <intf>` and create an NX-OS checkpoint (`checkpoint pre-trunk-edit`) before altering trunk allowed lists. If an outage occurs due to an accidental overwrite, immediately re-apply the exact saved `switchport trunk allowed vlan ...` line or execute `rollback running-config checkpoint pre-trunk-edit`.' }
    ],
    cliConfigs: [
      {
        title: 'Pruned IEEE 802.1Q Trunk for VMware ESXi Host on NX-OS (Simulated evidence)',
        label: 'Pruned IEEE 802.1Q Trunk for VMware ESXi Host on NX-OS (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
vlan 200,210,220,999
  state active

interface Ethernet1/15
  description ESXI-HOST01_vmnic0
  switchport
  switchport mode trunk
  switchport trunk native vlan 999
  switchport trunk allowed vlan 200,210,220
  spanning-tree port type edge trunk
  spanning-tree bpduguard enable
  mtu 9216
  no shutdown`
      },
      {
        title: 'Safe Incremental VLAN Addition & Trunk State Verification (Simulated evidence)',
        label: 'Safe Incremental VLAN Addition & Trunk State Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Always use 'add' to preserve existing VLANs 200,210,220
configure terminal
  vlan 230
    name VM_PROD_APP2
    state active
  interface Ethernet1/15
    switchport trunk allowed vlan add 230
    end

show interface Ethernet1/15 trunk
show interface Ethernet1/15 switchport | include Mode|Native|Trunking
! Confirm VLANs 200,210,220,230 are Forwarding in STP and Native VLAN is 999`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface Ethernet1/15 trunk` displays `200,210,220,230` in `Vlans allowed on trunk` and `Vlans in spanning tree forwarding state and not pruned`, with `Native vlan` set to `999` and zero accidental removal of existing VLANs.',
    comparisonTable: {
      title: 'Trunking Behavior: Catalyst IOS-XE vs Nexus NX-OS',
      headers: ['Trunk Attribute', 'Catalyst 9000 (IOS-XE)', 'Nexus 9000 (NX-OS)'],
      rows: [
        ['Encapsulation Command', '`switchport trunk encap dot1q` (legacy) / dot1q native', '802.1Q only; no encapsulation command required'],
        ['DTP Negotiation', 'Supported (`dynamic desirable/auto`)', 'Not supported; explicit `switchport mode trunk` required'],
        ['Edge Trunk Command', '`spanning-tree portfast trunk`', '`spanning-tree port type edge trunk`'],
        ['Default Allowed VLANs', '1–4094', '1–4094 (must be manually pruned in production)'],
        ['Dynamic Pruning', 'VTP Pruning (campus)', 'Manual pruning + VXLAN/vPC consistency checks']
      ]
    },
    troubleshooting: [
      {
        symptom: 'All existing VMs on an ESXi host lose network connectivity immediately after adding a new VLAN to its trunk port',
        causes: [
          'Engineer executed `switchport trunk allowed vlan 230` instead of `switchport trunk allowed vlan add 230`, overwriting the previous allowed list.',
          'Change was applied to only one vPC leaf or without verifying the pre-change allowed list.'
        ],
        resolution: [
          'Check `show accounting log` or pre-change backup to recover the exact prior `allowed vlan` list.',
          'Restore all required VLANs (`switchport trunk allowed vlan 200,210,220,230`) on both vPC peers and verify `show interface <intf> trunk`.'
        ]
      },
      {
        symptom: 'New VLAN 230 is added to `allowed vlan` on trunk Ethernet1/15, yet VMs on portgroup 230 cannot pass traffic',
        causes: [
          'VLAN 230 was permitted on the trunk interface, but `vlan 230` does not exist or is in `suspend` state in the switch VLAN database.',
          'Upstream vPC peer-link or firewall trunk interface was omitted from the `add 230` change.'
        ],
        resolution: [
          'Run `show interface Ethernet1/15 trunk` and compare `Vlans allowed` vs `Vlans allowed and active in management domain` and `Vlans in spanning tree forwarding state`.',
          'Create `vlan 230` (`state active`) locally and add `230` to all upstream trunks and vPC peer-links.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Pruned 802.1Q Trunk Provisioning & Incremental VLAN Expansion',
      objectives: [
        'Configure a pruned 802.1Q trunk with non-default native VLAN `999` and `port type edge trunk`',
        'Verify that `allowed vlan add` preserves existing active VLANs without interrupting forwarding'
      ],
      steps: [
        'Create VLANs `200`, `210`, `220`, and `999` (`NATIVE_UNUSED`) in `active` state.',
        'Configure `Ethernet1/15` as `switchport mode trunk` with native VLAN `999` and allowed VLANs `200,210,220`.',
        'Add VLAN `230` using `switchport trunk allowed vlan add 230` and verify via `show interface Ethernet1/15 trunk` that all four VLANs are listed and forwarding.'
      ]
    },
    interviewQA: [
      { q: 'Why is `switchport trunk allowed vlan <id>` without `add` one of the most dangerous CLI mistakes in NX-OS operations?', a: 'B1-B2: Leaving out `add` replaces the entire list of permitted VLANs on the trunk instead of appending to it. Senior Detail: On a trunk carrying dozens of hypervisor portgroups or firewall subinterfaces, typing `switchport trunk allowed vlan 230` immediately removes every other VLAN from hardware forwarding tables—causing an instant multi-VLAN outage across all connected workloads.', difficulty: 'Intermediate' },
      { q: 'What is the difference between the three sections shown by `show interface <intf> trunk` in NX-OS?', a: 'B1-B2: They distinguish what is configured on the port, what actually exists on the switch, and what STP is actively forwarding. Senior Detail: Section 1 (`Vlans allowed on trunk`) reflects the CLI filter; Section 2 (`Vlans allowed and active`) intersects the CLI list with existing non-suspended VLANs in the switch database; Section 3 (`Vlans in spanning tree forwarding state and not pruned`) confirms active L2 forwarding after STP and vPC consistency.', difficulty: 'Senior' },
      { q: 'Why does NX-OS use `spanning-tree port type edge trunk` for VMware ESXi trunks but NOT for firewall clusters passing BPDUs?', a: 'B1-B2: ESXi vSwitches do not run Spanning Tree, whereas transparent firewalls or downstream switches might forward BPDUs. Senior Detail: ESXi standard/distributed vSwitches never originate STP BPDUs and rely on loop-free uplink pinning, so `edge trunk` eliminates the 30-second forwarding delay on link-up. If a firewall in transparent mode forwards BPDUs into a `bpduguard`-enabled `edge trunk` port, the port immediately err-disables.', difficulty: 'Senior' },
      { q: 'Does Nexus 9000 support DTP (`switchport mode dynamic desirable`), and how does that affect Catalyst-to-Nexus uplinks?', a: 'B1-B2: NX-OS does not support DTP, so trunks must be statically forced on both sides. Senior Detail: Because Nexus 9000 disables DTP completely, leaving a connected Catalyst port at `dynamic auto` or `dynamic desirable` results in an access port instead of a trunk. Always hardcode `switchport mode trunk` and `switchport nonegotiate` on the Catalyst side.', difficulty: 'Intermediate' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Installation and Configuration Guides', url: REFS.nxInstallGuides },
      { label: 'Cisco Nexus 9000 NX-OS System Management Configuration Guide 10.4(x)', url: REFS.nxSysMgmt104x }
    ]
  });

  // =========================================================================
  // 4. nx5d2a-l2-native-allowed-mismatch
  // =========================================================================
  addTopic(cisco, CAT, SUB_L2, {
    id: 'nx5d2a-l2-native-allowed-mismatch',
    title: 'Native VLAN & Allowed VLAN Mismatches: PVID Inconsistencies & Hopping Mitigation',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose and eliminate native VLAN PVID inconsistencies, asymmetric allowed-VLAN blackholing, and double-tagging VLAN hopping vectors across NX-OS trunks and vPC interconnects.',
    tags: ['Native VLAN', 'PVID', 'STP', 'CDP', 'VLAN Hopping', 'Security', 'NX-OS'],
    overview: 'A **native VLAN mismatch** or **asymmetric allowed VLAN list** across an 802.1Q trunk creates subtle failure modes ranging from STP **PVID_Inconsistent** port blocking to silent unidirectional traffic blackholing and Layer 2 security exposure. While **CDP** warns of native VLAN mismatches when enabled, **Rapid PVST+**, **MST**, and **vPC** apply strict control-plane actions when untagged BPDUs or per-VLAN instances diverge across a link.',
    keyConcepts: [
      { term: 'Untagged Frames & STP PVID_Inconsistent Blocking', detail: 'An 802.1Q trunk transmits frames belonging to the `native vlan` without an 802.1Q tag. When Switch A uses native VLAN `1` and Switch B uses native VLAN `999`, untagged frames leak from VLAN `1` into VLAN `999`. In Rapid PVST+, per-VLAN BPDUs carry the sender VLAN ID TLV; detecting a mismatch places both the mismatched native VLAN and the peer native VLAN into **PVID_Inconsistent** (`BLK`) state.' },
      { term: 'Silent Blackholing from Allowed-VLAN Asymmetry', detail: 'If Switch A permits VLAN `210` on a trunk while Switch B omits `210`, no CDP error fires because native VLANs still match. However, frames from VLAN `210` transmitted by Switch A are silently dropped on ingress at Switch B—producing asymmetric routing or one-way ARP blackholing across L2 domains.' },
      { term: 'VLAN Hopping Mitigation (`dot1q tag native`)', detail: 'Double-tagging VLAN hopping exploits a trunk whose native VLAN equals an attacker’s access VLAN, allowing an outer tag to be stripped at the first trunk hop. Hardening data center switches with a dedicated unused native VLAN (`999`), disabling unused ports, and enabling `vlan dot1q tag native` globally eliminates untagged frame ambiguity across switch-to-switch trunks.' }
    ],
    architectureDetails: [
      { term: 'Rapid PVST+ vs MST Behavior on Native Mismatch', title: 'Rapid PVST+ vs MST Behavior on Native Mismatch', detail: 'In **Rapid PVST+**, VLAN 1 BPDUs go untagged while non-1 VLANs go tagged; Cisco’s proprietary PVID TLV detects native mismatch and blocks the conflicting VLANs (`PVID_Inc`). In **MST**, standard IEEE 802.1Q BPDUs go untagged on the IST (`vlan 1`/native) without per-VLAN PVID TLVs—meaning MST may keep forwarding across a native VLAN mismatch unless CDP/LLDP or vPC consistency catches it, creating a dangerous traffic-leaking loop.' },
      { term: 'Hypervisor Untagged Portgroup Interaction', title: 'Hypervisor Untagged Portgroup Interaction', detail: 'When connecting to VMware ESXi or Linux KVM hosts, if the hypervisor expects management or PXE traffic untagged (VLAN 0 in vSwitch) while the Nexus trunk uses `native vlan 999`, management frames land in the blackhole VLAN `999`. Either tag the hypervisor VMkernel portgroup (`VLAN 10`) or align the trunk’s `native vlan` deliberately to the PXE onboarding VLAN only during provisioning.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition: Audit native VLANs, `vlan dot1q tag native` support on partner switches/firewalls, and hypervisor VMkernel tagging before enforcing global native-VLAN tagging. Operational risk: Enabling `vlan dot1q tag native` globally on a Nexus 9000 affects **every** 802.1Q trunk on the box simultaneously and immediately breaks untagged management or PXE/LLDP workflows that depend on untagged native frames.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Test native VLAN alignment on a single non-critical trunk first and snapshot `checkpoint pre-native-align`. If CDP/STP or host management drops after altering `switchport trunk native vlan` or `vlan dot1q tag native`, restore the previous trunk setting (`no vlan dot1q tag native` or prior `native vlan <id>`) or run `rollback running-config checkpoint pre-native-align`.' }
    ],
    cliConfigs: [
      {
        title: 'Nexus 9300 Native VLAN Hardening & Global Dot1q Tagging (Simulated evidence)',
        label: 'Nexus 9300 Native VLAN Hardening & Global Dot1q Tagging (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
vlan 999
  name NATIVE_BLACKHOLE
  state active

! Enforce tagging even on native VLAN for switch-to-switch fabric trunks
vlan dot1q tag native

interface Ethernet1/48
  description UPLINK_TO_DIST01
  switchport
  switchport mode trunk
  switchport trunk native vlan 999
  switchport trunk allowed vlan 110,120,200,210
  no shutdown`
      },
      {
        title: 'Detecting PVID_Inconsistent STP Blocks & CDP Mismatches (Simulated evidence)',
        label: 'Detecting PVID_Inconsistent STP Blocks & CDP Mismatches (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show spanning-tree inconsistentports
show logging logfile | include CDP-4-NATIVE_VLAN_MISMATCH|PVID_INC
show cdp neighbors Ethernet1/48 detail
show interface Ethernet1/48 trunk
! Check for *PVID_Inc flags and compare remote vs local native/allowed VLANs`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show spanning-tree inconsistentports` returns empty output (zero `PVID_Inc` blocked ports), `show logging logfile` shows no `CDP-4-NATIVE_VLAN_MISMATCH` alerts, and `show interface Ethernet1/48 trunk` confirms identical native and allowed VLAN sets across both ends.',
    troubleshooting: [
      {
        symptom: 'Port Ethernet1/48 shows VLAN 1 and VLAN 999 blocked with `*PVID_Inc` in `show spanning-tree`',
        causes: [
          'One side of the trunk uses default `native vlan 1` while the Nexus peer is configured with `switchport trunk native vlan 999`.',
          'One side enabled `vlan dot1q tag native` while the peer still sends untagged native frames.'
        ],
        resolution: [
          'Run `show spanning-tree inconsistentports` and `show cdp neighbors Ethernet1/48 detail` to identify the peer’s advertised native VLAN.',
          'Align `switchport trunk native vlan 999` and `vlan dot1q tag native` state symmetrically on both ends; STP clears `PVID_Inc` automatically once consistent BPDUs arrive.'
        ]
      },
      {
        symptom: 'VMs in VLAN 210 on Leaf-A cannot ARP for gateway on Leaf-B despite trunk link being up/up with zero STP blocks',
        causes: [
          'VLAN 210 is present in `allowed vlan` on Leaf-A’s trunk/uplink, but omitted from `allowed vlan` on the remote switch interface.',
          'Because native VLAN matches, CDP stays silent while tagged VLAN 210 frames are dropped on ingress at Leaf-B.'
        ],
        resolution: [
          'Compare `show interface <trunk> trunk` output across both endpoints of every inter-switch link.',
          'Run `switchport trunk allowed vlan add 210` on the missing side and verify bidirectional MAC learning via `show mac address-table vlan 210`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Native VLAN Mismatch Detection & Dot1q Native Tagging Audit',
      objectives: [
        'Observe Rapid PVST+ `PVID_Inc` inconsistency behavior when native VLANs diverge',
        'Verify mitigation of untagged frame leakage via dedicated native VLAN `999` and `vlan dot1q tag native`'
      ],
      steps: [
        'Configure `vlan 999` (`NATIVE_BLACKHOLE`) and set `switchport trunk native vlan 999` on an inter-switch trunk.',
        'Inspect `show spanning-tree inconsistentports` and `show logging logfile` while intentionally testing mismatched native VLANs in a lab.',
        'Enable `vlan dot1q tag native` symmetrically on both lab switches and verify untagged VLAN hopping exposure is eliminated.'
      ]
    },
    interviewQA: [
      { q: 'Why is an allowed-VLAN mismatch often harder to notice than a native VLAN mismatch?', a: 'B1-B2: Native VLAN mismatches trigger loud CDP warnings and STP PVID blocking, whereas an allowed-VLAN mismatch fails silently. Senior Detail: When Switch A allows VLAN 210 and Switch B omits it, CDP and native-VLAN checks pass cleanly. Switch A forwards tagged VLAN 210 frames across the wire, and Switch B silently drops them in hardware ingress ACL/VLAN filtering—resulting in one-way ARP or silent blackholing without syslog alarms.', difficulty: 'Senior' },
      { q: 'How does `spanning-tree` react differently to a native VLAN mismatch under Rapid PVST+ versus MST?', a: 'B1-B2: Rapid PVST+ detects the mismatch and blocks the affected VLANs, while MST can keep forwarding and leak traffic between VLANs. Senior Detail: Cisco Rapid PVST+ embeds the originating VLAN ID in tagged BPDUs, allowing the receiver to detect a mismatch and place both native VLANs in `*PVID_Inc` blocking state. Standard IEEE 802.1s MST sends untagged IST BPDUs without per-VLAN PVID tags, so MST often fails to block the mismatch.', difficulty: 'Principal' },
      { q: 'How does setting an unused native VLAN like `999` or enabling `vlan dot1q tag native` stop double-tagging VLAN hopping?', a: 'B1-B2: It prevents an attacker on an access port from matching the trunk’s untagged native VLAN. Senior Detail: Double-tagging only works when the first trunk hop strips an outer tag matching its native VLAN. Assigning a blackhole native VLAN (`999`) with no access ports—or forcing every frame including the native VLAN to carry an 802.1Q tag via `vlan dot1q tag native`—breaks the stripping step.', difficulty: 'Senior' },
      { q: 'Why does `vlan dot1q tag native` require careful checking before enabling on a Nexus 9000 connecting to ESXi servers?', a: 'B1-B2: It changes behavior globally for all trunk ports on the switch, which can break hosts expecting untagged packets. Senior Detail: Because `vlan dot1q tag native` is a global NX-OS setting, any ESXi host, blade switch, or legacy AP relying on untagged PXE/management frames on a trunk’s native VLAN will lose connectivity unless its portgroup is explicitly tagged or moved to an access port.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Installation and Configuration Guides', url: REFS.nxInstallGuides },
      { label: 'Cisco Nexus 9000 NX-OS System Management Configuration Guide 10.4(x)', url: REFS.nxSysMgmt104x }
    ]
  });

  // =========================================================================
  // 5. nx5d2a-l2-stp-dc-environments
  // =========================================================================
  addTopic(cisco, CAT, SUB_L2, {
    id: 'nx5d2a-l2-stp-dc-environments',
    title: 'Spanning Tree in Data Center Environments: Edge, Network & Bridge Assurance',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Apply NX-OS Spanning Tree port types (`edge`, `network`, `normal`) intentionally across Nexus 9000 topologies while avoiding unintended Bridge Assurance blocking on non-Nexus peers.',
    tags: ['STP', 'Bridge Assurance', 'Port Type Network', 'NX-OS', 'Nexus 9000', 'Layer 2'],
    overview: 'Even in modern Spine-Leaf data centers built around Layer 3 VXLAN EVPN or vPC pairs, **Spanning Tree Protocol (STP)** remains active inside rack-local Layer 2 domains as the final safeguard against physical cabling errors and misconfigured hypervisor bridges. Unlike Catalyst IOS-XE, **Cisco NX-OS** introduces three explicit STP port classifications—`edge`, `network`, and `normal`—with **Bridge Assurance** tied directly to `port type network` to detect unidirectional link failures.',
    keyConcepts: [
      { term: 'Three NX-OS STP Port Types (`edge`, `network`, `normal`)', detail: '`edge` (`edge trunk` for trunks) bypasses Listening/Learning for host-facing ports; `network` enables **Bridge Assurance** strictly for switch-to-switch links where both ends transmit BPDUs every Hello interval; `normal` follows standard RPVST+/MST state machines without Bridge Assurance.' },
      { term: 'Bridge Assurance Mechanics & Unidirectional Protection', detail: 'When `spanning-tree port type network` is active (globally via `spanning-tree port type network default` or per-interface), both ends **must** transmit and receive BPDUs continuously—even on Blocking/Alternate ports. If a link stops receiving BPDUs due to fiber RX failure or software hang, Bridge Assurance transitions the port to `BA_Inc` (`BLK`) rather than letting a silent unidirectional loop form.' },
      { term: 'Bridge Assurance Interoperability Caveat', detail: 'Bridge Assurance is a Cisco Nexus/IOS-XE switch-to-switch feature that requires **symmetric configuration** on both ends. If you configure `port type network` on a Nexus port facing a third-party switch, firewall cluster, or non-BA peer that stops sending BPDUs on non-designated ports, the Nexus port blocks traffic in `BA_Inc` state.' }
    ],
    architectureDetails: [
      { term: 'vPC Peer-Link & Bridge Assurance Default', title: 'vPC Peer-Link & Bridge Assurance Default', detail: 'On Nexus 9000, the **vPC peer-link** automatically operates with `spanning-tree port type network` (Bridge Assurance enabled) and should never have Bridge Assurance disabled unless explicitly mandated by Cisco TAC during special migration caveats. In contrast, vPC member ports toward servers or downstream switches use `edge` or `normal`, never `network` unless the downstream switch explicitly runs Bridge Assurance.' },
      { term: 'Global Default vs Explicit Per-Port Typing', title: 'Global Default vs Explicit Per-Port Typing', detail: 'Enabling `spanning-tree port type network default` globally protects inter-switch links automatically, but turns every unconfigured port into a Bridge Assurance trap when engineers plug in servers or third-party appliances without adding `spanning-tree port type edge`. Most production Nexus designs keep `normal` as the global default and apply `port type network` explicitly on vPC peer-links and Nexus-to-Nexus trunks.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition: Verify that the remote peer switch supports and enables Cisco Bridge Assurance (`spanning-tree port type network`) before applying `port type network` on any inter-switch trunk. Operational risk: Turning on `spanning-tree port type network default` globally or placing `port type network` on a port facing a Catalyst running standard RPVST+ or an ESXi host immediately triggers `BA_Inc` blocking and isolates attached workloads.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Snapshot `checkpoint pre-stp-porttype` and capture `show spanning-tree inconsistentports` before altering global or interface STP port types. If `BA_Inc` blocks an uplink unexpectedly, immediately execute `spanning-tree port type normal` on the affected interface (or `no spanning-tree port type network default` globally) or run `rollback running-config checkpoint pre-stp-porttype`.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS Explicit STP Port Type Configuration (vPC Peer-Link vs Downlink) (Simulated evidence)',
        label: 'NX-OS Explicit STP Port Type Configuration (vPC Peer-Link vs Downlink) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Keep global default normal; apply explicit port types per role
interface port-channel10
  description VPC_PEER_LINK_TO_N9K2
  switchport mode trunk
  switchport trunk allowed vlan 110,120,200,210
  spanning-tree port type network
  vpc peer-link

interface Ethernet1/20
  description DOWNLINK_THIRD_PARTY_TOR
  switchport mode trunk
  switchport trunk allowed vlan 200,210
  spanning-tree port type normal`
      },
      {
        title: 'Bridge Assurance State & Inconsistency Audit (Simulated evidence)',
        label: 'Bridge Assurance State & Inconsistency Audit (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show spanning-tree summary | include Bridge|Port
show spanning-tree interface port-channel10 detail
show spanning-tree interface Ethernet1/20 detail
show spanning-tree inconsistentports
! Confirm port-channel10 shows 'Port Type: Network' without BA_Inc blocks`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show spanning-tree interface port-channel10 detail` confirms `Port Type: Network` and `Bridge Assurance` active with `FWD` state, `Ethernet1/20` reports `Port Type: Normal`, and `show spanning-tree inconsistentports` lists zero `BA_Inc` entries.',
    comparisonTable: {
      title: 'NX-OS Spanning Tree Port Types & Bridge Assurance Matrix',
      headers: ['STP Port Type', 'Bridge Assurance', 'Immediate Forwarding', 'Target Connection', 'Misuse Failure Mode'],
      rows: [
        ['`edge` / `edge trunk`', 'Disabled', 'Yes (skips Listening/Learning)', 'Servers, ESXi hosts, storage NICs', 'Loop if attached to L2 bridge without BPDU Guard'],
        ['`network`', 'Enabled (both sides must send BPDUs)', 'No (standard RSTP/MST negotiation)', 'vPC peer-links, Nexus-to-Nexus trunks', 'Blocks in `BA_Inc` if peer does not send BPDUs'],
        ['`normal`', 'Disabled', 'No (standard RSTP/MST negotiation)', 'Legacy Catalyst, 3rd-party switches, L2 firewalls', 'Slower link-up if used on bare-metal server ports']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Trunk uplink to a third-party access switch or firewall stays in `*BA_Inc` blocking state right after cutover',
        causes: [
          'Global `spanning-tree port type network default` is enabled, or `spanning-tree port type network` was copied onto a non-Nexus interface.',
          'Remote peer does not run Bridge Assurance and stops transmitting BPDUs when it places its port in Alternate/Blocking or non-STP transparent mode.'
        ],
        resolution: [
          'Confirm `*BA_Inc` via `show spanning-tree inconsistentports` and `show spanning-tree interface <intf> detail`.',
          'Reconfigure the interface to `spanning-tree port type normal` (or `edge trunk` if facing a non-bridging host) and verify immediate transition out of `BA_Inc`.'
        ]
      },
      {
        symptom: 'Bridge Assurance triggers intermittent `BA_Inc` flaps on a Nexus-to-Nexus fiber trunk during high traffic bursts',
        causes: [
          'Aggressive CoPP or physical fiber RX optical degradation drops incoming STP Hello BPDUs for 3× Hello intervals (6 seconds).',
          'SFP transceiver RX power below threshold on one strand causes unidirectional BPDU loss.'
        ],
        resolution: [
          'Check `show interface <intf> transceiver details` for RX optical power and `show policy-map interface control-plane` for STP class drops.',
          'Replace degraded fiber patch/optic; Bridge Assurance intentionally blocked the port to prevent a unidirectional STP loop.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: STP Port Type Differentiation & Bridge Assurance Validation',
      objectives: [
        'Verify `port type network` Bridge Assurance operation on an inter-Nexus trunk vs `port type normal` on a heterogeneous switch link',
        'Practice diagnosing and clearing a `BA_Inc` inconsistent state cleanly'
      ],
      steps: [
        'Inspect `show spanning-tree summary` and confirm the global default STP port type.',
        'Configure `port-channel10` with `spanning-tree port type network` and `Ethernet1/20` with `spanning-tree port type normal`.',
        'Verify `show spanning-tree interface <intf> detail` and `show spanning-tree inconsistentports` to confirm zero `BA_Inc` faults.'
      ]
    },
    interviewQA: [
      { q: 'How does Bridge Assurance (`spanning-tree port type network`) differ from standard RSTP/Rapid PVST+ BPDU behavior?', a: 'B1-B2: Standard RSTP only sends BPDUs from designated ports, whereas Bridge Assurance sends BPDUs from both ends of a link continuously. Senior Detail: On a normal RSTP link, a blocking/alternate port only listens for BPDUs; if unidirectional failure or peer control-plane freeze occurs, Loop Guard handles the listening side, but Bridge Assurance turns every `network` port—including Root and Alternate ports—into an active BPDU transmitter. Missing BPDUs from either direction places the port into `BA_Inc` blocking.', difficulty: 'Senior' },
      { q: 'Why do many senior Nexus engineers avoid `spanning-tree port type network default` globally on ToR leaves?', a: 'B1-B2: Making `network` the global default causes any port plugged into a firewall, storage appliance, or non-Nexus switch to block unless someone overrides it. Senior Detail: With global `port type network default`, every interface defaults to requiring bidirectional Bridge Assurance BPDUs. A forgotten port connected to a Linux bridge or third-party ToR silently enters `BA_Inc`. Keeping `normal` as the global default and reserving `port type network` for vPC peer-links and Nexus trunks prevents surprise outages.', difficulty: 'Senior' },
      { q: 'What happens if you connect an ESXi host to a Nexus port configured with `spanning-tree port type network`?', a: 'B1-B2: The port blocks traffic in `BA_Inc` state because the ESXi vSwitch never sends STP BPDUs. Senior Detail: ESXi vSwitches do not run STP and transmit zero BPDUs. The Nexus port times out waiting for peer Bridge Assurance BPDUs and transitions into `BA_Inc` (`BLK`), completely isolating the hypervisor uplink until changed to `spanning-tree port type edge trunk`.', difficulty: 'Intermediate' },
      { q: 'Should Bridge Assurance be disabled on a Nexus vPC peer-link to avoid false positives?', a: 'B1-B2: No—Cisco requires Bridge Assurance on the vPC peer-link as a core protection against unidirectional failures between the two peers. Senior Detail: Because the vPC peer-link carries synchronized control and orphan-port traffic between two Nexus chassis, unidirectional link failure could split-brain STP forwarding. NX-OS enables `port type network` on the peer-link automatically and expects it to stay active.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Installation and Configuration Guides', url: REFS.nxInstallGuides },
      { label: 'Cisco Nexus 9000 NX-OS System Management Configuration Guide 10.4(x)', url: REFS.nxSysMgmt104x }
    ]
  });

  // =========================================================================
  // 6. nx5d2a-l2-rpvst-vs-mst
  // =========================================================================
  addTopic(cisco, CAT, SUB_L2, {
    id: 'nx5d2a-l2-rpvst-vs-mst',
    title: 'Rapid PVST+ vs MST Operational Considerations on Nexus 9000',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Choose and migrate safely between Rapid PVST+ and IEEE 802.1s MST on Nexus 9000 switches by evaluating STP logical-port scale limits, MST region digest synchronization, and Catalyst interoperability.',
    tags: ['Rapid PVST+', 'MST', '802.1s', 'STP Scale', 'Nexus 9000', 'Catalyst Interop'],
    overview: 'Cisco Nexus 9000 switches support **Rapid PVST+** (default) and **Multiple Spanning Tree (MST, IEEE 802.1s)**. While Rapid PVST+ provides straightforward per-VLAN root placement for small-to-medium Layer 2 pods, scaling hundreds of VLANs across dozens of trunk ports quickly hits NX-OS **STP logical-port limits** (`active VLANs × trunk ports`). Migrating to MST collapses hundreds of VLANs into 1–3 spanning-tree instances, yet demands strict region configuration parity (`name`, `revision`, `vlan-to-instance` map) to avoid boundary partitioning.',
    keyConcepts: [
      { term: 'STP Logical-Port Scale Math (`VLANs × Trunk Ports`)', detail: 'Every VLAN allowed on a trunk port creates one STP logical port in the NX-OS `stp` control-plane process. For example, 300 active VLANs allowed across 40 trunk ports equals `12,000` logical ports—approaching or exceeding platform rapid-pvst recommended limits (which vary by Nexus 9300/9500 NX-OS release, typically ~10,000–16,000 logical ports under RPVST+ vs much higher effective VLAN coverage under MST).' },
      { term: 'MST Region Digest Synchronization (MD5)', detail: 'Two switches belong to the same **MST Region** only when three attributes match byte-for-byte: `name`, `revision` number, and the complete `vlan-to-instance` mapping table (summarized in an MD5 configuration digest inside MST BPDUs). Any mismatch splits the switches into separate regions interacting only via the **Common and Internal Spanning Tree (CIST / Instance 0)**.' },
      { term: 'Rapid PVST+ to MST Boundary & Catalyst Interop', detail: 'When connecting a Nexus MST pod to a legacy Catalyst Rapid PVST+ domain, the MST boundary switch simulates RPVST+ BPDUs on every VLAN at the boundary port. Critically, the MST IST (Instance 0) root priority must be strictly better (or deterministic) relative to **all** per-VLAN RPVST+ priorities at the boundary, otherwise PVST Simulation triggers `PVST_Sim_Inc` blocking.' }
    ],
    architectureDetails: [
      { term: 'Why Unpruned Trunks Exhaust Rapid PVST+ CPU', title: 'Why Unpruned Trunks Exhaust Rapid PVST+ CPU', detail: 'Even when traffic is light, Rapid PVST+ generates and processes a separate BPDU every 2 seconds per active VLAN per trunk port. Leaving `allowed vlan 1-4094` on 48 trunks with 500 VLANs generates 24,000 logical ports and 12,000 BPDUs/sec—leading to CoPP drops, sluggish convergence, and STP syslog scale warnings.' },
      { term: 'Multi-Instance Load Sharing in MST vs Simplicity', title: 'Multi-Instance Load Sharing in MST vs Simplicity', detail: 'MST allows splitting even/odd VLANs between `instance 1` and `instance 2` on dual distribution uplinks, or mapping all production VLANs to a single instance inside a vPC/Clos pod where LACP/vPC already handles link utilization. In vPC pairs, using a single MST instance alongside IST often maximizes operational predictability.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition: Audit `show spanning-tree summary` logical-port counts on every switch and ensure identical MST region `name`, `revision`, and `instance` mappings exist in automation templates before switching `spanning-tree mode mst`. Operational risk: Changing `spanning-tree mode` between `rapid-pvst` and `mst`—or modifying MST VLAN-to-instance tables on a live switch—recomputes the entire L2 forwarding tree simultaneously and causes a brief fabric-wide MAC flush and reconvergence outage.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Execute MST cutovers inside a scheduled maintenance window after saving `checkpoint pre-mst-mig`. Keep one switch at a time staged if testing at a boundary, and verify `PVST_Sim` compatibility first; if boundary ports lock in `PVST_Sim_Inc` or loops occur, restore `spanning-tree mode rapid-pvst` across the pod or execute `rollback running-config checkpoint pre-mst-mig`.' }
    ],
    cliConfigs: [
      {
        title: 'Nexus 9300 MST Region Configuration & Logical-Port Scale Audit (Simulated evidence)',
        label: 'Nexus 9300 MST Region Configuration & Logical-Port Scale Audit (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
spanning-tree mode mst
spanning-tree mst configuration
  name DC1_CORE_REGION
  revision 10
  instance 1 vlan 100-199
  instance 2 vlan 200-299
  exit

! Deterministic root placement for IST (0) and MST instances
spanning-tree mst 0,1 priority 4096
spanning-tree mst 2 priority 8192`
      },
      {
        title: 'MST Digest, Logical Port Count & PVST Simulation Verification (Simulated evidence)',
        label: 'MST Digest, Logical Port Count & PVST Simulation Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show spanning-tree summary
show spanning-tree mst configuration
show spanning-tree mst 0
show spanning-tree inconsistentports
! Verify Configuration Digest matches identically across all Nexus peers in region`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show spanning-tree mst configuration` outputs identical `Name [DC1_CORE_REGION]`, `Revision 10`, and 16-byte MD5 `Configuration Digest` across all region switches; `show spanning-tree summary` reports reduced logical port counts and zero `PVST_Sim_Inc` inconsistencies.',
    comparisonTable: {
      title: 'Rapid PVST+ vs MST on Cisco Nexus 9000',
      headers: ['Engineering Factor', 'Rapid PVST+ (Default)', 'MST (IEEE 802.1s)'],
      rows: [
        ['STP Instances', '1 per active VLAN', '1 IST (0) + up to 64 configured MSTIs'],
        ['Control-Plane Scale', 'Bounded by `VLANs × Trunks` logical ports', 'Scales thousands of VLANs across few instances'],
        ['Per-VLAN Root Granularity', 'Full per-VLAN root tuning', 'Grouped per MST instance (`instance 1 vlan ...`)'],
        ['Config Sensitivity', 'Low (no region digest required)', 'High (name + revision + full VLAN map must match)'],
        ['Catalyst Interop', 'Native 1:1 per-VLAN interop', 'Requires PVST Simulation & strict IST root priority rules']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Boundary trunk between Nexus MST pod and Catalyst Rapid PVST+ core enters `*PVST_Sim_Inc` blocking state',
        causes: [
          'A non-IST VLAN on the Catalyst RPVST+ side has a lower (better) bridge priority than the MST region’s IST (Instance 0) root, or vice versa, violating PVST Simulation consistency.',
          'The MST boundary port cannot reconcile differing per-VLAN root paths inside RPVST+ BPDUs.'
        ],
        resolution: [
          'Run `show spanning-tree inconsistentports` and `show spanning-tree interface <intf> detail` to see which VLAN triggered `PVST_Sim_Inc`.',
          'Ensure the MST region’s IST (`mst 0`) is unambiguously the root for all VLANs (e.g., `spanning-tree mst 0 priority 4096` vs higher priorities on Catalyst, or make Catalyst core unambiguously root for all VLANs including VLAN 1).'
        ]
      },
      {
        symptom: 'Two adjacent Nexus switches in the same rack fail to load-share MST instances and fall back to IST (Instance 0) only',
        causes: [
          'MST `revision` number or a single VLAN range in `instance 1 vlan ...` differs by one VLAN between Leaf-1 and Leaf-2.',
          'Differing MD5 configuration digests cause NX-OS to treat Leaf-1 and Leaf-2 as separate MST regions.'
        ],
        resolution: [
          'Compare `show spanning-tree mst configuration` Digest hex string on both switches.',
          'Synchronize `name`, `revision`, and every `instance` mapping identically across both leaves until digests match.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Rapid PVST+ Logical Port Audit & MST Region Digest Verification',
      objectives: [
        'Calculate STP logical-port consumption on an unpruned vs pruned Rapid PVST+ Nexus leaf',
        'Configure an identical MST region (`name`, `revision`, `instances`) and verify MD5 digest parity'
      ],
      steps: [
        'Run `show spanning-tree summary` before migration to record total Rapid PVST+ logical ports.',
        'Configure `spanning-tree mode mst` with `name DC1_CORE_REGION`, `revision 10`, and two instances (`100-199`, `200-299`) on two lab switches.',
        'Verify `show spanning-tree mst configuration` shows the exact same Configuration Digest on both switches.'
      ]
    },
    interviewQA: [
      { q: 'How do you calculate STP logical-port usage on a Nexus 9000 running Rapid PVST+, and why does it matter?', a: 'B1-B2: Multiply active VLANs by the number of trunk ports carrying them; exceeding platform limits risks STP CPU starvation and instability. Senior Detail: In Rapid PVST+, every active VLAN on every trunk interface creates a distinct STP state machine instance (`logical port`). Allowing 400 VLANs on 48 ports creates 19,200 logical ports generating ~9,600 BPDUs/sec—requiring trunk pruning or migrating to MST.', difficulty: 'Senior' },
      { q: 'What exact three items determine whether two Nexus switches belong to the same MST region?', a: 'B1-B2: Region name, revision number, and the complete VLAN-to-instance mapping table. Senior Detail: Switches do not exchange the full VLAN-to-instance table in BPDUs; instead, they hash those three attributes into a 16-byte MD5 **Configuration Digest**. Even if `name` and `revision` match, forgetting a single VLAN in `instance 1` changes the digest and splits the switches at an MST region boundary.', difficulty: 'Senior' },
      { q: 'What causes a `PVST_Sim_Inc` error at the boundary between an MST pod and a Rapid PVST+ switch?', a: 'B1-B2: The RPVST+ side has inconsistent root bridge placement across VLANs compared to the MST IST root. Senior Detail: The MST boundary switch sends identical root information across all simulated RPVST+ VLANs. If the external RPVST+ switch claims root for VLAN 10 while deferring to the MST IST for VLAN 1, PVST Simulation detects contradictory root beliefs and blocks the port in `PVST_Sim_Inc`.', difficulty: 'Principal' },
      { q: 'Why does adding a single VLAN to an existing MST instance disrupt traffic if done carelessly in production?', a: 'B1-B2: Changing the MST VLAN map changes the region digest and forces a region-wide STP recalculation. Senior Detail: Updating `instance 1 vlan add 250` alters the MD5 digest on the edited switch before peers receive the update. Until all switches in the region share the identical `revision` and mapping, the edited switch temporarily drops out of the region boundary and triggers TCN MAC flushes.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Installation and Configuration Guides', url: REFS.nxInstallGuides },
      { label: 'Cisco Nexus 9000 NX-OS System Management Configuration Guide 10.4(x)', url: REFS.nxSysMgmt104x }
    ]
  });

  // =========================================================================
  // 7. nx5d2a-l2-stp-root-topology-ctrl
  // =========================================================================
  addTopic(cisco, CAT, SUB_L2, {
    id: 'nx5d2a-l2-stp-root-topology-ctrl',
    title: 'STP Root Placement, Topology Control & Root Guard',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Guarantee deterministic Layer 2 forwarding trees aligned with HSRP/VRRP active gateways by enforcing explicit primary/secondary root priorities and boundary `spanning-tree guard root`.',
    tags: ['STP Root', 'Root Guard', 'HSRP Alignment', 'Bridge Priority', 'NX-OS', 'Topology Control'],
    overview: 'Leaving Spanning Tree root election to default priority `32768` + lowest base MAC address is a classic Layer 2 operational hazard: an older access switch or newly added leaf with a lower MAC address can hijack the **STP Root Bridge**, pulling east-west and north-south traffic through narrow access uplinks or creating asymmetric paths away from the **active FHRP (HSRP/VRRP) gateway**. Deterministic root placement sets explicit `priority 4096` / `8192` on core/distribution peers and locks down downstream/customer boundaries with **Root Guard**.',
    keyConcepts: [
      { term: 'Deterministic Priority (`4096` / `8192`) vs `root primary` Macro', detail: 'In Cisco NX-OS, `spanning-tree vlan <range> root primary` is a one-time macro that probes the current root priority and sets a lower value (often `24576` or `current - 4096`) at config time. Senior engineers instead configure explicit numeric priorities (`priority 4096` on Primary Core/vPC Primary, `priority 8192` on Secondary Core) so priorities remain immutable and predictable regardless of reboot order.' },
      { term: 'Aligning STP Root with Active HSRP/VRRP Gateway', detail: 'In traditional distribution-core L2 topologies (non-anycast-gateway), keeping the STP Root Bridge on the **same switch** as the active HSRP/VRRP router prevents hosts from traversing the inter-switch link twice—first toward the STP root and then across the trunk to reach the active Layer 3 gateway.' },
      { term: 'Root Guard Enforcement (`spanning-tree guard root`)', detail: 'Configured per-interface on ports facing downstream access racks, partner pods, or customer handoffs, **Root Guard** listens for superior BPDUs (lower Bridge ID). If an unauthorized switch claims a lower priority, Root Guard immediately moves that interface (or VLAN instance) into **`ROOT_Inc`** (`BLK`) state rather than relinquishing root control.' }
    ],
    architectureDetails: [
      { term: 'vPC Peer-Switch & Identical Root Priorities', title: 'vPC Peer-Switch & Identical Root Priorities', detail: 'In a Nexus **vPC** pair acting as the L2 root, enabling `peer-switch` under `vpc domain <id>` allows both Peer 1 and Peer 2 to advertise the **exact same virtual STP Bridge ID** using `spanning-tree vlan 1-3967 priority 4096` on both switches. Without `peer-switch`, one vPC peer has priority `4096` and the other `8192`, causing STP reconvergence flaps during primary peer reload.' },
      { term: 'Path Cost Selection (`short` vs `long`) for 25G/100G', title: 'Path Cost Selection (`short` vs `long`) for 25G/100G', detail: 'Legacy 16-bit `short` path costs compress 10G, 25G, 40G, and 100G links into tiny indistinguishable values (`2` or `1`), causing STP to treat a 10G uplink equally with a 100G uplink. Configuring `spanning-tree pathcost method long` (32-bit values: 10G=`2000`, 25G=`800`, 100G=`200`) preserves bandwidth-aware root-port tie-breaking.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition: Audit existing root bridge IDs (`show spanning-tree root`) and FHRP active states across all VLANs before lowering priorities or changing `pathcost method long`. Operational risk: Applying `spanning-tree guard root` on an **uplink** toward the real root bridge immediately places that uplink into `ROOT_Inc` and blackholes the rack; similarly, flipping `pathcost method long` mid-day without matching peers can shift root ports unexpectedly.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Create an NX-OS checkpoint (`checkpoint pre-stp-root`) and record current `show spanning-tree root` output before priority or Root Guard edits. If `ROOT_Inc` isolates a downstream switch or path selection shifts adversely, immediately issue `no spanning-tree guard root` on the blocked port or execute `rollback running-config checkpoint pre-stp-root`.' }
    ],
    cliConfigs: [
      {
        title: 'Deterministic STP Root Priority, Long Pathcost & Root Guard (Simulated evidence)',
        label: 'Deterministic STP Root Priority, Long Pathcost & Root Guard (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Core/Distribution Primary (vPC Peer 1 with peer-switch enabled)
spanning-tree pathcost method long
spanning-tree vlan 100-299 priority 4096

! Downstream pod handoff protected by Root Guard
interface Ethernet1/30
  description POD_B_DOWNSTREAM_TRUNK
  switchport
  switchport mode trunk
  switchport trunk allowed vlan 100-199
  spanning-tree port type normal
  spanning-tree guard root
  no shutdown`
      },
      {
        title: 'STP Root Placement & ROOT_Inc Verification (Simulated evidence)',
        label: 'STP Root Placement & ROOT_Inc Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show spanning-tree root
show spanning-tree vlan 110
show spanning-tree inconsistentports
show hsrp brief
! Confirm STP Root ID matches the core switch (priority 4096) and aligns with HSRP Active`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show spanning-tree root` confirms the core switch holds `Priority 4096` as root across VLANs `100–299` matching the active HSRP gateway, `show spanning-tree interface Ethernet1/30 detail` shows `Root guard is enabled`, and `show spanning-tree inconsistentports` confirms zero `ROOT_Inc` blocks.',
    troubleshooting: [
      {
        symptom: 'Downstream customer or lab switch trunk blocks immediately with `ROOT_Inc` after connecting to Ethernet1/30',
        causes: [
          'Connected downstream switch is configured with `spanning-tree vlan 110 priority 0` or `4096` (equal/better than core) and transmits superior BPDUs.',
          'Root Guard on `Ethernet1/30` intercepted the superior BPDU and placed the affected VLAN(s) into `ROOT_Inc` (`BLK`).'
        ],
        resolution: [
          'Inspect `show spanning-tree inconsistentports` and `show logging logfile | include ROOTGUARD` to identify the exact VLAN and superior Bridge ID.',
          'Raise the downstream switch priority to `32768` (or `61440`); `ROOT_Inc` clears automatically once superior BPDUs cease.'
        ]
      },
      {
        symptom: 'A 10G backup link is chosen as STP Root Port over a 100G primary spine/core trunk',
        causes: [
          'Switches are running default `short` (16-bit) STP path costs, where 10G (`2`) and 100G (`1` or `2` depending on port-channel/legacy mapping) fail to differentiate 25G/40G/100G speeds cleanly.',
          'Manual `spanning-tree cost` override on the 100G link or mismatched port-channel bundle cost.'
        ],
        resolution: [
          'Check `show spanning-tree vlan 110` for `Cost` and `Pathcost method`.',
          'Standardize `spanning-tree pathcost method long` across all switches in the L2 domain during a maintenance window.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Deterministic Root Bridge Placement & Root Guard Enforcement',
      objectives: [
        'Configure explicit primary (`4096`) and secondary (`8192`) STP priorities instead of relying on `32768` defaults',
        'Verify `spanning-tree guard root` isolates superior BPDUs in `ROOT_Inc` and auto-recovers once removed'
      ],
      steps: [
        'Set `spanning-tree pathcost method long` and `spanning-tree vlan 100-299 priority 4096` on Core-1 (`8192` on Core-2).',
        'Apply `spanning-tree guard root` on downstream trunk `Ethernet1/30`.',
        'Verify `show spanning-tree root` confirms Core-1 is Root Bridge and validate `show spanning-tree inconsistentports` remains clean.'
      ]
    },
    interviewQA: [
      { q: 'Why do production data center designs prefer explicit `priority 4096` / `8192` over `spanning-tree vlan X root primary`?', a: 'B1-B2: `root primary` is just a one-time CLI macro that picks a priority relative to whoever happens to be root at that moment, whereas explicit priorities are fixed and predictable. Senior Detail: If a switch already has priority `20480` when you run `root primary`, NX-OS sets `16384`; later, a new switch configured via template with `12288` silently steals root. Explicit `4096` (primary) and `8192` (secondary) in IaC templates stay deterministic across reloads and hardware replacements.', difficulty: 'Senior' },
      { q: 'Where should `spanning-tree guard root` be placed, and what happens if an engineer enables it on an uplink by mistake?', a: 'B1-B2: Root Guard belongs on downstream/boundary trunks facing non-core switches, never on uplinks toward the real root bridge. Senior Detail: When `guard root` receives a superior BPDU on an uplink pointing toward the legitimate root bridge, it blocks that uplink in `ROOT_Inc`—isolating the switch from the core until removed.', difficulty: 'Intermediate' },
      { q: 'Why does `spanning-tree pathcost method long` matter on modern 25G/100G Nexus 9000 networks?', a: 'B1-B2: Legacy 16-bit short costs cannot tell modern 10G, 25G, 40G, and 100G speeds apart accurately. Senior Detail: Short path costs saturate at `2` or `1` for 10G+ speeds, causing STP tie-breakers to fall back to port IDs instead of actual link bandwidth. Switching to 32-bit `long` path costs (`2000` for 10G, `800` for 25G, `200` for 100G) restores bandwidth-accurate Root Port selection.', difficulty: 'Senior' },
      { q: 'How does `peer-switch` under `vpc domain` interact with STP root priorities on a Nexus vPC pair?', a: 'B1-B2: `peer-switch` lets both vPC peers act as a single logical STP root so traffic does not bounce unnecessarily across the peer-link. Senior Detail: When `peer-switch` is enabled, both vPC peers must share the **identical** STP priority (`4096`) and advertise a shared vPC system MAC as the Root Bridge ID—eliminating TCN/root reconvergence disruptions when the primary vPC peer reloads.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Installation and Configuration Guides', url: REFS.nxInstallGuides },
      { label: 'Cisco Nexus 9000 NX-OS System Management Configuration Guide 10.4(x)', url: REFS.nxSysMgmt104x }
    ]
  });

  // =========================================================================
  // 8. nx5d2a-l2-edge-bpdu-loop-guards
  // =========================================================================
  addTopic(cisco, CAT, SUB_L2, {
    id: 'nx5d2a-l2-edge-bpdu-loop-guards',
    title: 'Edge Ports, BPDU Guard, BPDU Filter & Loop Prevention',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Protect Nexus 9000 edge and non-designated inter-switch links against accidental loops, rogue switches, and unidirectional BPDU loss using BPDU Guard, Loop Guard, and controlled errdisable recovery—while avoiding dangerous per-interface BPDU Filter mistakes.',
    tags: ['BPDU Guard', 'BPDU Filter', 'Loop Guard', 'Errdisable', 'STP Security', 'NX-OS'],
    overview: 'Even a brief Layer 2 forwarding loop across 25G/100G Nexus interfaces can saturate leaf buffers and exhaust control-plane CPU within milliseconds. **BPDU Guard**, **Loop Guard**, and **BPDU Filter** serve very different operational roles: BPDU Guard shuts down (`errdisable`) edge ports if any BPDU arrives, Loop Guard blocks non-designated switch ports when expected BPDUs vanish on unidirectional links, and **per-interface BPDU Filter** suppresses BPDUs blindly—creating severe loop risk if misused.',
    keyConcepts: [
      { term: 'BPDU Guard (`bpduguard enable`) vs Edge Ports', detail: 'Every `spanning-tree port type edge` (or `edge trunk`) port bypasses STP Listening/Learning. Pairing edge ports with **BPDU Guard** (globally via `spanning-tree port type edge bpduguard default` or per-interface) ensures that if someone plugs a rogue switch or loops two rack ports together, the first received BPDU puts the port into **`err-disabled`** immediately.' },
      { term: 'Loop Guard (`guard loop`) vs Bridge Assurance', detail: 'On `port type normal` inter-switch links (for example, to a Catalyst switch or non-Nexus partner where Bridge Assurance is disabled), **Loop Guard** protects Alternate/Root ports. If BPDUs stop arriving due to a unidirectional fiber fault or peer CPU stall, Loop Guard puts the port into **`LOOP_Inc`** (`BLK`) instead of aging `MaxAge` and transitioning it to Designated Forwarding.' },
      { term: 'Global vs Interface BPDU Filter Hazard', detail: 'Enabling `spanning-tree port type edge bpdufilter default` globally causes edge ports to send a few initial BPDUs and silently revert to normal STP if a BPDU arrives. In contrast, **`spanning-tree bpdufilter enable` on an interface** suppresses **both** sending and receiving BPDUs unconditionally—effectively disabling STP on that port and permitting undetected loops.' }
    ],
    architectureDetails: [
      { term: 'Mutually Exclusive Guard Rules on NX-OS', title: 'Mutually Exclusive Guard Rules on NX-OS', detail: 'Root Guard and Loop Guard cannot be active simultaneously on the same interface (`guard root` vs `guard loop`), and BPDU Guard should never be placed on inter-switch trunks that legitimately exchange BPDUs. Clean Nexus templates apply `bpduguard` strictly to `edge`/`edge trunk` host ports and `guard loop` (or `port type network`) strictly to inter-switch trunks.' },
      { term: 'Controlled `errdisable recovery` Tuning', title: 'Controlled `errdisable recovery` Tuning', detail: 'When BPDU Guard err-disables a port, manual `shutdown` / `no shutdown` recovery prevents flapping loops. If automated recovery is enabled (`errdisable recovery cause bpduguard` with `errdisable recovery interval 300`), set the interval >= 300 seconds and trigger syslog/SNMP alerts so operations teams inspect the physical port rather than masking a recurring loop.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition: Audit every port role (`edge` vs `normal` inter-switch) before applying global `bpduguard default` or `loopguard default`, and prohibit interface-level `bpdufilter enable` in standard change templates. Operational risk: Placing `bpdufilter enable` directly on an interface disables loop detection completely on that link; conversely, enabling `bpduguard default` when legitimate L2 switches sit on unconfigured `edge` ports will err-disable live switch uplinks.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture `checkpoint pre-stp-guards` and verify `show interface status err-disabled` before enabling global STP guards. If a legitimate trunk err-disables due to `bpduguard` or locks in `LOOP_Inc`, immediately run `no spanning-tree port type edge` + `spanning-tree port type normal` followed by `shutdown` / `no shutdown` on the interface, or run `rollback running-config checkpoint pre-stp-guards`.' }
    ],
    cliConfigs: [
      {
        title: 'Global STP Edge BPDU Guard, Loop Guard & Errdisable Policy on NX-OS (Simulated evidence)',
        label: 'Global STP Edge BPDU Guard, Loop Guard & Errdisable Policy on NX-OS (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Recommended global defaults for host-edge protection and non-BA trunks
spanning-tree port type edge bpduguard default
spanning-tree loopguard default

! Controlled auto-recovery with syslog notification (300s cooldown)
errdisable recovery cause bpduguard
errdisable recovery interval 300

! Host-facing edge trunk inherits bpduguard automatically
interface Ethernet1/16
  description KVM_HOST04_TRUNK
  switchport
  switchport mode trunk
  switchport trunk allowed vlan 200,210
  spanning-tree port type edge trunk
  no shutdown`
      },
      {
        title: 'BPDU Guard Errdisable & Loop Guard Diagnostics (Simulated evidence)',
        label: 'BPDU Guard Errdisable & Loop Guard Diagnostics (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show spanning-tree summary | include Bpdu|Loop|Filter
show interface status err-disabled
show spanning-tree inconsistentports
show errdisable recovery
show logging logfile | include BPDU_GUARD|LOOPGUARD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show spanning-tree summary` confirms global `Bpdu Guard` and `Loop Guard` defaults are active without per-interface `bpdufilter enable`, `show interface status err-disabled` reports zero unintended shutdowns, and `show errdisable recovery` confirms a `300`-second timer for `bpduguard`.',
    comparisonTable: {
      title: 'STP Loop & Rogue-Switch Prevention Mechanisms on NX-OS',
      headers: ['Feature', 'Configured Scope', 'Trigger Condition', 'Action Taken', 'Primary Use Case'],
      rows: [
        ['BPDU Guard', 'Global (`edge bpduguard default`) or Edge port', 'Any BPDU received on Edge port', 'Places port in `err-disabled`', 'Servers, ESXi hosts, storage, user ports'],
        ['BPDU Filter (Interface)', 'Per-interface (`bpdufilter enable`)', 'Always active', 'Drops inbound & outbound BPDUs', 'Avoid in DC; extreme special cases only'],
        ['BPDU Filter (Global)', '`edge bpdufilter default`', 'BPDU received on Edge port', 'Reverts port to normal STP', 'Optional host port silencing (still pair with guard)'],
        ['Loop Guard', 'Global (`loopguard default`) or Inter-switch port', 'BPDUs cease on Root/Alternate port', 'Blocks port in `LOOP_Inc`', 'Non-BA `normal` switch-to-switch trunks'],
        ['Bridge Assurance', 'Global (`network default`) or `port type network`', 'BPDUs cease on ANY `network` port', 'Blocks port in `BA_Inc`', 'vPC peer-link & Nexus-to-Nexus trunks']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly patched server port immediately transitions to `err-disabled` with reason `BPDU Guard` in `show interface status`',
        causes: [
          'Patch cable was accidentally connected to another switch port or a server running an unmanaged Linux bridge/Docker bridge forwarding STP BPDUs.',
          'An upstream switch port was mislabeled as a server port while configured with `spanning-tree port type edge` + `bpduguard`.'
        ],
        resolution: [
          'Verify physical cabling via `show cdp neighbors` / `show lldp neighbors` and inspect `show logging logfile | include BPDU_GUARD`.',
          'If a legitimate switch is connected, change port type to `normal` (removing `edge`); if it is a server/loop, fix the server bridge or physical loop, then bounce `shutdown` / `no shutdown`.'
        ]
      },
      {
        symptom: 'Redundant non-vPC trunk uplink enters `*LOOP_Inc` blocking state while physical link stays up/up',
        causes: [
          'Remote switch stopped sending BPDUs due to high CPU, CoPP drop, or unidirectional fiber failure.',
          'Loop Guard intercepted the missing BPDU timeout after `MaxAge` and prevented the Alternate port from falsely becoming Designated Forwarding.'
        ],
        resolution: [
          'Check `show spanning-tree inconsistentports` and `show interface <intf> transceiver details` for RX optical loss or interface CRC errors.',
          'Restore bidirectional BPDU flow by fixing the remote switch or fiber path; Loop Guard clears `*LOOP_Inc` automatically once valid BPDUs resume.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Edge BPDU Guard, Loop Guard & Errdisable Recovery Validation',
      objectives: [
        'Enable global `edge bpduguard default` and `loopguard default` safely on NX-OS',
        'Verify `errdisable` trigger inspection and recovery timer auditing'
      ],
      steps: [
        'Configure `spanning-tree port type edge bpduguard default`, `spanning-tree loopguard default`, and `errdisable recovery cause bpduguard` (`interval 300`).',
        'Verify `show spanning-tree summary` and `show errdisable recovery` reflect the configured protection.',
        'Document why `spanning-tree bpdufilter enable` on an interface is prohibited in standard edge templates.'
      ]
    },
    interviewQA: [
      { q: 'Why is per-interface `spanning-tree bpdufilter enable` dangerous compared to global `spanning-tree port type edge bpdufilter default`?', a: 'B1-B2: Interface-level BPDU Filter completely blinds STP by dropping all incoming and outgoing BPDUs, whereas global edge BPDU Filter falls back to normal STP if a BPDU arrives. Senior Detail: Per-interface `bpdufilter enable` forces the switch to neither transmit nor process BPDUs unconditionally—if two ports are accidentally patched together or into a downstream switch, a full broadcast storm loop forms silently. Global `edge bpdufilter default` instead strips Edge status and runs standard STP upon hearing any BPDU.', difficulty: 'Senior' },
      { q: 'When do you use Loop Guard (`guard loop`) if Nexus 9000 already has Bridge Assurance (`port type network`)?', a: 'B1-B2: Loop Guard protects links to non-Nexus switches or firewalls that do not support Cisco Bridge Assurance. Senior Detail: Bridge Assurance requires both ends of the link to send BPDUs continuously, so it only works on `port type network` between supported Nexus/IOS-XE peers. On `port type normal` links toward third-party switches, Loop Guard protects Root and Alternate ports against unidirectional BPDU loss.', difficulty: 'Senior' },
      { q: 'What happens if you connect an ESXi host running a standard vSwitch vs a nested virtual lab bridge to a port with `bpduguard enable`?', a: 'B1-B2: A normal ESXi vSwitch never sends BPDUs so the port stays up, while a nested virtual bridge sending BPDUs will immediately err-disable the port. Senior Detail: Standard ESXi vSwitches and vDS suppress loop behavior internally without STP; however, if an engineer enables STP inside a nested KVM/EVE-NG/Linux bridge VM mapped to that trunk, outbound BPDUs hit the Nexus leaf and trigger immediate `BPDU Guard` err-disable.', difficulty: 'Intermediate' },
      { q: 'Why should `errdisable recovery interval` for `bpduguard` be set carefully (e.g., 300s) rather than aggressive 30s timers?', a: 'B1-B2: Recovering too fast on an unresolved physical loop creates repeated 30-second broadcast storm bursts. Senior Detail: While `errdisable recovery` restores service automatically after transient human cabling fixes, a persistent loop or rogue bridge will re-trigger storm loops every recovery cycle. A 300-second timer paired with syslog/telemetry alerting gives NOC/automation time to isolate the fault without repeated micro-outages.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Installation and Configuration Guides', url: REFS.nxInstallGuides },
      { label: 'Cisco Nexus 9000 NX-OS System Management Configuration Guide 10.4(x)', url: REFS.nxSysMgmt104x }
    ]
  });

  // =========================================================================
  // 9. nx5d2a-l2-lacp-port-channel
  // =========================================================================
  addTopic(cisco, CAT, SUB_L2, {
    id: 'nx5d2a-l2-lacp-port-channel',
    title: 'LACP Negotiation & Port-Channel Formation on NX-OS',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer resilient IEEE 802.3ad/802.1AX LACP bundles on Nexus 9000 switches by decoding Actor/Partner flags, mode compatibility, Individual (`I`) vs Suspended (`s`) states, and PXE `suspend-individual` behavior.',
    tags: ['LACP', 'Port-Channel', '802.3ad', 'PXE', 'NX-OS', 'Suspend-Individual'],
    overview: 'In data center fabrics, **Link Aggregation Control Protocol (LACP, IEEE 802.1AX)** replaces static `mode on` bundles to detect cross-cabling, unidirectional link breaks, and mismatched peer memberships before forwarding frames. On **Cisco NX-OS**, `feature lacp` must be explicitly enabled, member interfaces inherit settings cleanly from the `port-channel` parent, and engineers must understand LACP **Actor/Partner** flags, `(P)` bundled vs `(s)` suspended vs `(I)` **Individual** states, and when `no lacp suspend-individual` is required for PXE/kickstart server builds.',
    keyConcepts: [
      { term: 'LACP Modes (`active`, `passive`, `on`) & Mismatch Traps', detail: '`active` initiates LACPDU negotiation; `passive` responds only when spoken to; `on` disables LACP entirely and forces a static EtherChannel. `passive` + `passive` never forms a bundle, and `active` + `on` leaves the LACP side suspended—requiring `channel-group <id> mode active` on both switch and server/Linux bonding (`802.3ad`).' },
      { term: 'Actor/Partner LACPDU Flags (`SA`, `FA`, `CD`, `DEF`)', detail: 'In `show lacp internal` and `show lacp neighbor`, each member port tracks **Actor** (local) and **Partner** (remote) System ID, Key, and Activity/Synchronization/Collecting/Distributing flags (`0x3d` / `0x3f` healthy). If Partner System ID differs across two bundle members (excluding vPC), NX-OS suspends the rogue member `(s)` instead of creating a split-brain loop.' },
      { term: 'Individual (`I`) vs Suspended (`s`) & `no lacp suspend-individual`', detail: 'By default, NX-OS enables **`lacp suspend-individual`** on port-channels: if a server fails to send LACPDUs (for instance during BIOS/PXE boot before OS NIC drivers load), NX-OS suspends the port `(s)` rather than letting it forward standalone. Adding `no lacp suspend-individual` lets one member enter **Individual (`I`)** standalone mode during PXE provisioning—then seamlessly transition back to `(P)` once the OS bonding driver starts LACP.' }
    ],
    architectureDetails: [
      { term: 'LACP Rate (`fast` 1s vs `normal` 30s) & Min-Links', title: 'LACP Rate (`fast` 1s vs `normal` 30s) & Min-Links', detail: 'NX-OS supports `lacp rate fast` (1-second LACPDU timeout, 3-second detection) on physical member interfaces vs default `normal` (30-second interval, 90-second timeout). Pairing `lacp rate fast` on Linux/VMware/switch links speeds brownout detection when physical carrier stays up during software NIC hangs, while `lacp min-links 2` tears down a partial bundle if capacity drops below threshold.' },
      { term: 'Port-Channel Configuration Inheritance (`force` Caveat)', title: 'Port-Channel Configuration Inheritance (`force` Caveat)', detail: 'In NX-OS, trunk/VLAN/MTU/STP changes should be applied to `interface port-channel<id>` so all members stay synchronized. Using `channel-group <id> force mode active` copies the port-channel profile onto a mismatched member port during onboarding, whereas mismatched speed/duplex/FEC still blocks bundling (`hot-standby` or `down`).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition: Verify `feature lacp` is active (`show feature | include lacp`), match speed/duplex/MTU/FEC across all member ports, and confirm whether endpoints require PXE boot before disabling `lacp suspend-individual`. Operational risk: Applying `no lacp suspend-individual` on a **multi-VLAN server bundle** where the OS never starts LACP or misconfigures `mode=0` (round-robin) causes two independent forwarding paths without loop protection or triggers duplicate/dropped frames.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Save `checkpoint pre-lacp-chg` and record `show port-channel summary` before altering `lacp suspend-individual`, `lacp min-links`, or LACP modes. If a server loses PXE or bundle sync during deployment, immediately revert `lacp suspend-individual` (or `default interface port-channel<id>` / member `mode`) or run `rollback running-config checkpoint pre-lacp-chg`.' }
    ],
    cliConfigs: [
      {
        title: 'Nexus 9300 LACP Active Port-Channel with PXE Individual Support (Simulated evidence)',
        label: 'Nexus 9300 LACP Active Port-Channel with PXE Individual Support (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
feature lacp

interface port-channel20
  description KVM_NODE02_LACP_BOND
  switchport
  switchport mode trunk
  switchport trunk native vlan 999
  switchport trunk allowed vlan 200,210
  spanning-tree port type edge trunk
  no lacp suspend-individual
  lacp min-links 1
  mtu 9216
  no shutdown

interface Ethernet1/17, Ethernet1/18
  description KVM_NODE02_NIC1_2
  switchport
  switchport mode trunk
  switchport trunk native vlan 999
  switchport trunk allowed vlan 200,210
  lacp rate fast
  mtu 9216
  channel-group 20 mode active
  no shutdown`
      },
      {
        title: 'LACP Bundle State, Actor/Partner Flags & Counters Audit (Simulated evidence)',
        label: 'LACP Bundle State, Actor/Partner Flags & Counters Audit (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show port-channel summary
show lacp neighbors interface port-channel20
show lacp counters interface port-channel20
show port-channel compatibility-parameters
! Confirm Po20 flags show (SU) and members Eth1/17, Eth1/18 show (P)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show port-channel summary` shows `Po20(SU)` (`S`=Layer 2, `U`=in use) with members `Eth1/17(P)` and `Eth1/18(P)`; `show lacp neighbors` confirms identical Partner System ID and `Sync/Collecting/Distributing` flags across both links, and `show lacp counters` increments Rx/Tx LACPDUs cleanly.',
    comparisonTable: {
      title: 'NX-OS Port-Channel Member States & Diagnostic Meaning',
      headers: ['Flag in `show port-channel summary`', 'State Name', 'Forwarding Status', 'Root Cause / Meaning'],
      rows: [
        ['`(P)`', 'Up in port-channel', 'Forwarding in bundle', 'Healthy Actor/Partner LACP sync and matching port params'],
        ['`(I)`', 'Individual (standalone)', 'Forwarding as single port', '`no lacp suspend-individual` set and peer sends zero LACPDUs (e.g., PXE)'],
        ['`(s)`', 'Suspended', 'Blocked (no forwarding)', 'Default `lacp suspend-individual` with no peer LACPDUs, or partner mismatch'],
        ['`(H)`', 'Hot-standby', 'Standby (not forwarding)', 'Exceeds `lacp max-bundle` limit (e.g., 9th member or active-standby pair)'],
        ['`(D)`', 'Down', 'Link down', 'Physical layer down, SFP absent, or admin shutdown']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Port-channel Po20 stays `(SD)` and both members show `(s)` suspended while cabling to a newly racked Linux server',
        causes: [
          'Server is in BIOS/PXE installation phase and sends zero LACPDUs while NX-OS enforces default `lacp suspend-individual`.',
          'Linux host was configured with `bond0` mode `active-backup` (`mode=1`) or `balance-rr` (`mode=0`) instead of `802.3ad` (`mode=4`).'
        ],
        resolution: [
          'Check `show lacp counters interface port-channel20` to confirm `LACPDU Rx` is `0`.',
          'For PXE-booted LACP hosts, configure `no lacp suspend-individual` on `port-channel20` (after shutting down secondary member during install if needed), or switch the OS bond to `802.3ad` (`mode=4`).'
        ]
      },
      {
        symptom: 'One member `Eth1/18` shows `(s)` suspended while `Eth1/17` is `(P)` inside the same LACP bundle',
        causes: [
          '`Eth1/18` is accidentally patched to a different peer switch or a different Partner System Key/NIC port outside the host bond.',
          'Speed/FEC or `allowed vlan` parameter mismatch between `Eth1/18` and `port-channel20`.'
        ],
        resolution: [
          'Run `show lacp neighbors interface port-channel20` and compare Partner System ID and Partner Port Key between `Eth1/17` and `Eth1/18`.',
          'Run `show port-channel compatibility-parameters` and `show cdp/lldp neighbors` to fix cross-cabling or align interface parameters.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: LACP Negotiation, Partner Flag Inspection & PXE Individual Mode',
      objectives: [
        'Configure an `active` LACP port-channel with `lacp rate fast` and inspect Actor/Partner flags',
        'Observe the operational difference between `(s)` suspended and `(I)` individual when LACPDU Rx stops'
      ],
      steps: [
        'Enable `feature lacp` and configure `port-channel20` with `Ethernet1/17-18` in `mode active`.',
        'Verify `show port-channel summary` (`(P)`) and `show lacp neighbors interface port-channel20` Partner System ID.',
        'Review `no lacp suspend-individual` behavior and verify why `lacp min-links 1` vs `2` changes partial-failure handling.'
      ]
    },
    interviewQA: [
      { q: 'Why does NX-OS default to `lacp suspend-individual` on port-channels, and when should you configure `no lacp suspend-individual`?', a: 'B1-B2: Suspending unresponsive ports prevents partial loops or packet drops when LACP breaks, while `no lacp suspend-individual` is needed so servers can PXE boot before their OS LACP driver loads. Senior Detail: With default `lacp suspend-individual`, a link receiving zero LACPDUs transitions to `(s)` suspended. During bare-metal PXE/kickstart provisioning, the NIC firmware does not speak LACP—`no lacp suspend-individual` allows one port into `(I)` Individual mode for DHCP/TFTP boot, then restores `(P)` bundling once Linux/ESXi starts `802.3ad`.', difficulty: 'Senior' },
      { q: 'What happens if Switch A is `channel-group 20 mode active` and Switch B is `channel-group 20 mode on`?', a: 'B1-B2: The bundle will fail to form because `mode on` sends zero LACPDUs while `active` expects LACP negotiation. Senior Detail: Switch A waits for LACPDUs and places its member ports into `(s)` suspended (or `(I)` Individual if `no lacp suspend-individual` is set, causing split forwarding!). Switch B forces its ports up unconditionally in `mode on`, creating asymmetric blackholing or loops. Both sides must agree on LACP (`active`/`passive`) or static (`on`).', difficulty: 'Intermediate' },
      { q: 'In `show lacp neighbors`, how do you prove a member port is patched to the wrong server or switch?', a: 'B1-B2: Check the Partner System ID MAC address—all links in one bundle must report the exact same partner MAC. Senior Detail: Every LACP peer advertises its chassis/NIC System ID (`System ID` + priority) and Operational Key. If `Eth1/17` shows Partner System ID `0050.56xx.1111` and `Eth1/18` shows `0050.56xx.2222`, `Eth1/18` is cabled to a different host/switch and NX-OS suspends it to prevent bridging loops.', difficulty: 'Senior' },
      { q: 'Why is `lacp rate fast` (1-second interval) applied on physical member interfaces rather than `interface port-channel` in NX-OS?', a: 'B1-B2: LACP PDU transmission timers are per-link physical protocol settings, so NX-OS configures `lacp rate fast` on the Ethernet member ports. Senior Detail: Setting `lacp rate fast` instructs the peer to transmit LACPDUs every 1 second (3-second timeout) instead of 30 seconds (90-second timeout), detecting silent software/hypervisor LACP hangs 30× faster without waiting for physical optical carrier loss.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Installation and Configuration Guides', url: REFS.nxInstallGuides },
      { label: 'Cisco Nexus 9000 NX-OS System Management Configuration Guide 10.4(x)', url: REFS.nxSysMgmt104x }
    ]
  });

  // =========================================================================
  // 10. nx5d2a-l2-port-channel-hashing
  // =========================================================================
  addTopic(cisco, CAT, SUB_L2, {
    id: 'nx5d2a-l2-port-channel-hashing',
    title: 'Port-Channel Hashing, Polarization & Traffic Distribution',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Eliminate elephant-flow bottlenecks and multi-hop link polarization across Nexus 9000 port-channels by tuning L2/L3/L4 `port-channel load-balance` hashes and aligning Linux/VMware host bonding policies.',
    tags: ['Port-Channel Hashing', 'Load Balancing', 'Polarization', 'LACP', 'VMware', 'Linux Bonding'],
    overview: 'A 2×25G LACP port-channel never gives a single TCP flow 50 Gbps—it distributes **flows** deterministically across member links using a stateless hardware hash over packet header fields. On **Cisco Nexus 9000**, poor hash field selection (such as `source-dest-mac` behind a router gateway) or identical hash seeds across sequential switch tiers causes **link polarization**, leaving one 25G member pinned at 100% saturation while its sibling sits idle.',
    keyConcepts: [
      { term: 'Stateless Per-Flow Hashing & In-Order Delivery', detail: 'Port-channel hashing computes a deterministic modulo index from header tuples (MACs, IPs, L4 ports, plus Cloud Scale ASIC `rotate`/seed) so every packet of a given flow takes the **same physical link**, preserving TCP packet ordering. Single high-throughput storage replication or backup flows remain capped by one member’s line rate.' },
      { term: 'L2 vs L3/L4 Hash Tuples (`src-dst ip-l4port`)', detail: 'Hashing purely on `source-dest-mac` collapses **all** routed traffic crossing an SVI or firewall interface onto a single member link because every routed packet shares the same gateway MAC pair. Enabling `port-channel load-balance src-dst ip-l4port` (default on many modern NX-OS releases, verify per platform) incorporates source/destination IP and TCP/UDP ports to spread flows evenly.' },
      { term: 'Hash Polarization Across Cascaded Tiers & Host Bonding', detail: 'If Switch Tier 1 and Switch Tier 2 compute the exact same modulo hash function over the same tuples, Tier 1 sends only even-hashed flows down Link A to Tier 2, where Tier 2’s identical hash maps all even hashes onto a single uplink—starving half the bundle. Similarly, Linux `xmit_hash_policy=layer3+4` and VMware `Route based on IP hash` / LACP `src-dst-ip-tcp-udp-port` must align symmetrically with the Nexus switch.' }
    ],
    architectureDetails: [
      { term: 'VMware ESXi & Linux Bonding Mode Alignment', title: 'VMware ESXi & Linux Bonding Mode Alignment', detail: 'Linux `mode=1` (`active-backup`) uses only one NIC at a time without switch LACP (`port-channel` not used); `mode=4` (`802.3ad`) requires LACP on Nexus with `xmit_hash_policy=layer3+4`. On VMware vSphere, standard vSwitch `Route based on originating virtual port` works on independent non-LACP access/trunk ports, whereas `Route based on IP hash` or vDS LACP requires matching Nexus port-channel/vPC.' },
      { term: 'Testing Exact Flow Selection in NX-OS Hardware', title: 'Testing Exact Flow Selection in NX-OS Hardware', detail: 'NX-OS provides `show port-channel load-balance forwarding-path interface port-channel <id> ...` to query the **actual ASIC hash calculation** for a synthetic src/dst MAC, IP, and L4 port tuple before traffic hits the wire—allowing architects to prove diversity across member ports.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition: Audit `show port-channel load-balance` and verify whether VXLAN/GRE inner headers (`include-l4port` / `symmetric` / `resilient`) are present before changing global hashing modes. Operational risk: Changing global `port-channel load-balance` on a live Nexus 9000 momentarily re-maps active flows across different physical links, causing brief out-of-order TCP packet arrivals during the transition.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture baseline `show port-channel load-balance` and `show interface counters` utilization skew plus `checkpoint pre-hash-tune` prior to modifying hashing algorithms. If polarization worsens or VXLAN inner-flow skew appears, immediately restore the prior `port-channel load-balance src-dst ...` command or execute `rollback running-config checkpoint pre-hash-tune`.' }
    ],
    cliConfigs: [
      {
        title: 'Nexus 9300 L3/L4 Symmetric Hashing & Polarization Avoidance (Simulated evidence)',
        label: 'Nexus 9300 L3/L4 Symmetric Hashing & Polarization Avoidance (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Configure global 5-tuple hashing with ASIC hash-offset/rotate for multi-tier fabrics
port-channel load-balance src-dst ip-l4port
! Optional hardware seed/rotate tuning per tier when cascading L2 port-channels
! port-channel load-balance src-dst ip-l4port rotate 4`
      },
      {
        title: 'Verify Global Hash Policy, Link Skew & Per-Flow ASIC Path (Simulated evidence)',
        label: 'Verify Global Hash Policy, Link Skew & Per-Flow ASIC Path (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show port-channel load-balance
show port-channel traffic
show port-channel load-balance forwarding-path interface port-channel20 vlan 200 src-ip 10.200.0.10 dst-ip 10.210.0.50 l4-src-port 49152 l4-dst-port 443
show interface Ethernet1/17, Ethernet1/18 | include Ethernet|rate`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show port-channel load-balance` reports `Non-IP: src-dst mac` and `IPv4: src-dst ip-l4port`, `show port-channel traffic` confirms balanced Tx/Rx percentage across `Eth1/17` and `Eth1/18` across diverse 5-tuple flows, and `forwarding-path` maps test flows deterministically to specific member ports.',
    comparisonTable: {
      title: 'Host NIC Teaming / Bonding vs Nexus 9000 Port-Channel Requirements',
      headers: ['Host Bonding / Teaming Mode', 'Nexus Switch Config', 'Hash / Distribution Scope', 'Key Caveat'],
      rows: [
        ['Linux `mode=4` (`802.3ad`)', 'LACP `mode active` + vPC/Port-Channel', 'L2/L3/L4 (`layer3+4` recommended)', 'Default Linux `layer2` ignores IPs/ports behind gateways'],
        ['Linux `mode=1` (`active-backup`)', 'Independent switchports (NO port-channel)', 'Active NIC only (failover backup)', 'Putting `mode=1` on a switch port-channel breaks Rx/Tx'],
        ['VMware vDS LACP (Enhanced)', 'LACP `mode active` + vPC/Port-Channel', 'Configurable up to L3/L4 5-tuple', 'All uplinks in LAG must share identical speed/VLANs'],
        ['VMware Standard vSwitch `Orig Port`', 'Independent switchports (NO port-channel)', 'Static VM-to-vmnic pinning', 'Simpler ops; no vPC needed, single VM capped at 1 NIC']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Port-channel Po20 shows Ethernet1/17 at 92% Tx utilization while Ethernet1/18 sits at 4% across hundreds of client sessions',
        causes: [
          'Global hash is set to `src-dst mac` while all flows cross a single router SVI or firewall MAC address.',
          'All flows share identical L3/L4 tuples (e.g., a single encapsulated GRE/IPsec/NFSv3 TCP socket).'
        ],
        resolution: [
          'Run `show port-channel load-balance` and `show port-channel traffic` to confirm hash mode and per-member byte skew.',
          'Upgrade global hash to `port-channel load-balance src-dst ip-l4port` (or enable multi-connection NFSv4.1 nconnect/SMB Multichannel for single-socket elephant flows).'
        ]
      },
      {
        symptom: '50% packet loss and intermittent MAC flapping when Linux server runs `mode=1` (`active-backup`) connected to an active LACP/static port-channel',
        causes: [
          'Switch expects both links in a static `mode on` port-channel to receive/transmit hashed return traffic, while Linux `mode=1` drops frames arriving on the standby slave NIC.',
          'Mixed switch `mode on` with host `active-backup` creates unidirectional return blackholing.'
        ],
        resolution: [
          'Remove `channel-group` from both switch ports if using Linux `mode=1` (`active-backup`), leaving independent access/trunk ports.',
          'Alternatively, switch Linux bonding to `mode=4` (`802.3ad`, `xmit_hash_policy=layer3+4`) to match Nexus LACP `mode active`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: ASIC Port-Channel Hash Verification & Polarization Mitigation',
      objectives: [
        'Inspect global `port-channel load-balance` settings and test ASIC path selection across multiple 5-tuple flows',
        'Verify proper pairing between Linux/VMware teaming modes and Nexus port-channel topologies'
      ],
      steps: [
        'Verify `show port-channel load-balance` on the Nexus 9300 and configure `src-dst ip-l4port`.',
        'Run `show port-channel load-balance forwarding-path interface port-channel20 ...` with 4 different `l4-src-port` values and verify links alternate across members.',
        'Compare `show port-channel traffic` and document why a single TCP iperf stream uses only one member link.'
      ]
    },
    interviewQA: [
      { q: 'Why does changing `port-channel load-balance` from `src-dst mac` to `src-dst ip-l4port` fix skew behind a default gateway?', a: 'B1-B2: Traffic crossing a router or firewall all uses the same gateway MAC address, so MAC-only hashing puts every flow on one link. Senior Detail: Between a server rack and an upstream router/firewall SVI, thousands of client sessions share the exact same source and destination MAC pair. Including L3 IP and L4 TCP/UDP port tuples (`src-dst ip-l4port`) restores entropy across all bundle members.', difficulty: 'Senior' },
      { q: 'What is port-channel hash polarization, and how does Nexus 9000 mitigate it across two cascaded L2 switch tiers?', a: 'B1-B2: Polarization happens when two switches in a row use the exact same hash math, causing the second switch to send all incoming flows down just half its uplinks. Senior Detail: When Switch A hashes flows onto Link 1 (say even hash results), Switch B receives only even-hashed flows on that ingress port; if Switch B uses the identical hash function and seed, every flow hashes to the same egress bucket on Switch B. Nexus Cloud Scale switches apply unique per-switch hash offsets (`rotate`) or different tuple weights to break correlation.', difficulty: 'Principal' },
      { q: 'Why must you NEVER configure a switch port-channel (`mode on`) facing a Linux `mode=1` (`active-backup`) bond?', a: 'B1-B2: The switch will hash return packets onto the Linux backup NIC, which drops all incoming traffic on the passive slave. Senior Detail: In Linux `mode=1`, only one slave NIC is active while the backup slave ignores ingress frames. If the Nexus side runs a static `mode on` port-channel, half the return flows hash onto the passive NIC and vanish silently. Use independent switchports for `mode=1`, or LACP `mode=4` + `channel-group mode active`.', difficulty: 'Senior' },
      { q: 'If a 2×25G LACP port-channel carries one 25 Gbps storage replication flow, why can you not achieve 50 Gbps on that single socket?', a: 'B1-B2: LACP hashes per flow so all packets of a single TCP socket stay on one physical cable to avoid out-of-order delivery. Senior Detail: Hardware EtherChannel hashing deliberately binds a single 5-tuple flow to one egress link so packets arrive in sequence. Scaling past 25 Gbps requires multiple concurrent TCP sockets (such as SMB Multichannel, NFS `nconnect`, or iSCSI MPIO sessions) or upgrading to 100G links.', difficulty: 'Intermediate' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Installation and Configuration Guides', url: REFS.nxInstallGuides },
      { label: 'Cisco Nexus 9000 NX-OS System Management Configuration Guide 10.4(x)', url: REFS.nxSysMgmt104x }
    ]
  });

  // =========================================================================
  // 11. nx5d2a-l2-mac-learning-movement
  // =========================================================================
  addTopic(cisco, CAT, SUB_L2, {
    id: 'nx5d2a-l2-mac-learning-movement',
    title: 'MAC Learning, Aging, Movement & Flooding on NX-OS',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose Layer 2 MAC table flaps, asymmetric ARP/MAC aging mismatches, unknown-unicast flooding storms, and Cloud Scale hardware MAC learning limits on Cisco Nexus 9000 switches.',
    tags: ['MAC Table', 'MAC Move', 'ARP Aging', 'Unknown Unicast', 'Storm Control', 'NX-OS'],
    overview: 'Every Layer 2 bridge forwards frames based on its hardware **MAC address table (CAM/L2FM)**. On **Cisco Nexus 9000**, understanding how `l2fm` learns, ages (default `1800` seconds vs Catalyst `300` seconds!), detects rapid **MAC movement**, and handles **unknown unicast**, **broadcast**, and **multicast (BUM)** flooding is critical—especially because NX-OS’s longer 30-minute MAC aging vs shorter 1500s/300s ARP timers can trigger unexpected **unicast flooding** when mismatched.',
    keyConcepts: [
      { term: 'MAC Aging (1800s NX-OS Default) vs ARP Timeout Asymmetry', detail: 'Cisco NX-OS defaults to **`mac address-table aging-time 1800`** seconds (30 minutes), whereas IOS/IOS-XE defaults to 300s and NX-OS default `ip arp timeout` is `1500` seconds (25 minutes). If an upstream router’s ARP cache (`14400s` default on IOS-XE) outlives the Nexus switch’s MAC aging timer (`1800s`) during asymmetric routing, the router skips ARP and sends unicast packets whose destination MAC has aged out—triggering continuous **unknown unicast flooding** across the entire VLAN.' },
      { term: 'MAC Move Detection (`L2FM-4-L2FM_MAC_MOVE`)', detail: 'When the same source MAC address appears on two different interfaces within milliseconds, NX-OS logs `%L2FM-4-L2FM_MAC_MOVE` notifications. Legitimate single moves occur during VMware vMotion or active-standby firewall failover (using gratuitous ARP); rapid continuous oscillating moves between two ports signal a **bridging loop**, misconfigured VMware `Route based on IP hash` without port-channel, or duplicate virtual MACs.' },
      { term: 'Unknown Unicast Flooding & Storm-Control Protection', detail: 'When a switch receives a frame for an unknown unicast destination MAC, it floods the frame out every forwarding port in that VLAN. Beyond `storm-control broadcast` and `multicast`, NX-OS supports `storm-control unicast level` on access ports and `mac address-table notification mac-move` telemetry to catch silent loops or unicast flooding before leaf buffers congest.' }
    ],
    architectureDetails: [
      { term: 'L2FM Hardware Table Synchronization in vPC & Switches', title: 'L2FM Hardware Table Synchronization in vPC & Switches', detail: 'In standalone Nexus switches, MAC learning happens in Cloud Scale hardware ASIC pipelines and updates the software `l2fm` table asynchronously. In vPC pairs, `cfs` (Cisco Fabric Services) distributes MAC learning updates over the vPC peer-link so both switches know local and remote MACs consistently; if a silent host stops sending while asymmetric return traffic arrives, tuning `arp timeout` <= `mac aging-time` prevents flooding.' },
      { term: 'MAC Port-Security & Move Loop Mitigation', title: 'MAC Port-Security & Move Loop Mitigation', detail: 'Unlike campus access ports running 802.1X/MAB with `max-mac 1`, data center hypervisor trunks host dozens or hundreds of dynamic VM MACs. Instead of tight `port-security maximum` limits that break vMotion, DC engineers rely on `mac address-table notification mac-move`, STP BPDU Guard, and `storm-control` thresholds to detect loops without blocking valid VM migrations.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition: Check upstream router ARP timeouts (`show ip arp` / `ip arp timeout`) and silent-host workloads (load balancers, passive standby NICs) before lowering `mac address-table aging-time` below `1800` seconds. Operational risk: Setting `storm-control unicast` too aggressively on a trunk during asymmetric flooding or configuring overly tight `port-security` on a hypervisor port drops legitimate VM production flows.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture `checkpoint pre-mac-tuning` and baseline `show mac address-table count` before adjusting MAC aging or storm-control policies. If unicast flooding or false port-security drops occur, restore `mac address-table aging-time 1800` (default) or remove the tight storm-control/security stanza, or execute `rollback running-config checkpoint pre-mac-tuning`.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS MAC Aging Alignment, Mac-Move Notification & Storm Control (Simulated evidence)',
        label: 'NX-OS MAC Aging Alignment, Mac-Move Notification & Storm Control (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Keep MAC aging >= ARP timeout to prevent asymmetric unknown-unicast flooding
mac address-table aging-time 1800
mac address-table notification mac-move

interface Vlan200
  ip arp timeout 1500

interface Ethernet1/19
  description APP_HOST_UNIFORM_STORM_CTL
  switchport
  switchport mode access
  switchport access vlan 200
  storm-control broadcast level 0.50
  storm-control multicast level 1.00
  storm-control unicast level 5.00
  no shutdown`
      },
      {
        title: 'MAC Table Audit, Mac-Move Log & Flooding Counters (Simulated evidence)',
        label: 'MAC Table Audit, Mac-Move Log & Flooding Counters (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show mac address-table count
show mac address-table dynamic vlan 200
show mac address-table notification mac-move
show logging logfile | include L2FM_MAC_MOVE
show interface Ethernet1/19 counters storm-control`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show mac address-table count` displays dynamic MAC entries within hardware capacity, `show mac address-table notification mac-move` is enabled (`Notifications enabled: TRUE`), and `show logging logfile` shows zero rapid oscillating `L2FM_MAC_MOVE` flaps.',
    troubleshooting: [
      {
        symptom: 'Continuous `%L2FM-4-L2FM_MAC_MOVE` syslog warnings oscillating between Ethernet1/15 and Ethernet1/16 every second',
        causes: [
          'Connected ESXi host uses `Route based on IP hash` or Linux `balance-alb`/`balance-rr` across two unbundled switchports (`Eth1/15` and `Eth1/16` not in a port-channel).',
          'Undetected downstream L2 loop (for example, an unmanaged switch or misconfigured VM virtual switch bridging two uplinks).'
        ],
        resolution: [
          'Run `show mac address-table address <mac>` and `show logging logfile | include L2FM_MAC_MOVE` to identify the flapping MAC OUI and exact ports.',
          'Configure LACP `channel-group` if the host intends link aggregation, or change ESXi to `Route based on originating virtual port` / shut the looped port immediately.'
        ]
      },
      {
        symptom: 'All hosts in VLAN 200 receive high sustained bursts of unicast traffic destined to a silent passive-standby server IP',
        causes: [
          'Upstream router or firewall holds a long ARP entry (`14400s` default on IOS-XE) for the silent server while the Nexus switch aged the MAC entry out after `1800s`.',
          'Because the router never re-ARPs, every inbound packet toward that MAC becomes unknown unicast flooded across VLAN 200.'
        ],
        resolution: [
          'Verify `show mac address-table address <server-mac>` is absent on the Nexus switch while `show ip arp <server-ip>` remains cached on the L3 gateway.',
          'Align `ip arp timeout` on the L3 SVI/gateway strictly below `mac address-table aging-time` (e.g., `1500s` vs `1800s` or `300s` vs `600s`).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: MAC Aging Alignment, Mac-Move Telemetry & Flooding Audit',
      objectives: [
        'Enable `mac address-table notification mac-move` and inspect dynamic MAC counts in NX-OS',
        'Verify ARP timeout vs MAC aging-time alignment to prevent asymmetric unknown-unicast flooding'
      ],
      steps: [
        'Verify default `show mac address-table aging-time` (`1800` s) and configure `mac address-table notification mac-move`.',
        'Verify `ip arp timeout 1500` on `interface Vlan200` and document what occurs if an external router sets ARP timeout to `14400` s.',
        'Inspect `show mac address-table count` and `show interface counters storm-control`.'
      ]
    },
    interviewQA: [
      { q: 'Why does Cisco recommend keeping L3 gateway `ip arp timeout` shorter than Layer 2 `mac address-table aging-time`?', a: 'B1-B2: If the switch forgets a MAC address before the router forgets the IP-to-MAC ARP entry, the router sends packets that the switch must flood to every port in the VLAN. Senior Detail: On IOS-XE, default ARP timeout is 4 hours (`14400` s) while MAC aging is `300` s; on NX-OS, MAC aging is `1800` s and ARP timeout is `1500` s specifically to avoid this trap. When a silent standby appliance stops talking for 30 minutes, keeping ARP <= MAC aging forces the gateway to re-ARP and refresh the CAM table instead of flooding unicast streams.', difficulty: 'Senior' },
      { q: 'What is the most common cause of rapid `L2FM_MAC_MOVE` flaps on two access/trunk ports connected to a single hypervisor?', a: 'B1-B2: The hypervisor is load-balancing its VM MACs or transmitting frames across two ports that the switch treats as separate unbundled interfaces. Senior Detail: Classic causes include configuring VMware `Route based on IP hash` or Linux `mode=0`/`mode=6` (`balance-alb`) without an LACP/static port-channel on the Nexus switch, or bridging two physical NICs inside a guest VM. The switch sees the same source MAC flip between `Eth1/15` and `Eth1/16` continuously.', difficulty: 'Senior' },
      { q: 'Why does NX-OS default MAC aging to `1800` seconds instead of Catalyst’s `300` seconds?', a: 'B1-B2: Data centers have asymmetric traffic and standby appliances that need longer CAM retention to prevent unknown unicast flooding. Senior Detail: In server clusters and firewall HA pairs, standby nodes or asymmetric return paths may go silent for minutes at a time; 1800 seconds (30 minutes) paired with NX-OS’s 1500-second ARP timeout dramatically reduces unicast flooding without exhausting Nexus 9000’s large hardware MAC tables.', difficulty: 'Intermediate' },
      { q: 'How can `storm-control unicast` help in a data center, and why must its threshold be higher than `broadcast`?', a: 'B1-B2: `storm-control unicast` caps unknown-unicast flooding storms, but because known unicast or transient floods can be legitimate bursts, its percentage needs headroom. Senior Detail: On NX-OS, `storm-control unicast` applies specifically to **unknown unicast** (DLF) traffic, not known-destination unicast. Setting `broadcast` around `0.5%–1%` and `unicast` around `5%` protects leaf buffers during asymmetric flooding or MAC-table exhaustion without dropping normal traffic spikes.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Installation and Configuration Guides', url: REFS.nxInstallGuides },
      { label: 'Cisco Nexus 9000 NX-OS System Management Configuration Guide 10.4(x)', url: REFS.nxSysMgmt104x }
    ]
  });

  // =========================================================================
  // 12. nx5d2a-l2-tshoot-isolation
  // =========================================================================
  addTopic(cisco, CAT, SUB_L2, {
    id: 'nx5d2a-l2-tshoot-isolation',
    title: 'Layer 2 Failure Isolation & Cross-Layer Troubleshooting Workflow',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Systematically isolate multi-layer data center outages across physical transceivers, LACP bundles, STP states, CAM/ARP tables, hypervisor vSwitches, and HA firewalls using deterministic Nexus NX-OS evidence.',
    tags: ['Troubleshooting', 'Layer 2', 'NX-OS', 'CAM', 'STP', 'LACP', 'Firewall HA'],
    overview: 'When an application team reports "the VLAN is down" between a VM, a firewall cluster, and a Nexus 9000 leaf, guessing blindly across teams wastes hours. Principal data center engineers execute a **bottom-up deterministic isolation pipeline**: physical optic/FEC & error counters -> LACP/port-channel state -> 802.1Q VLAN/trunk consistency -> STP port state (`FWD` vs `BLK`/`*Inc`) -> MAC/ARP/SVI tables -> hypervisor/firewall virtual-MAC behavior.',
    keyConcepts: [
      { term: 'Bottom-Up 6-Layer NX-OS Isolation Pipeline', detail: 'Never jump straight to ACLs or BGP before validating L1–L2 primitives: (1) `show interface` / `transceiver` / `err-disabled`; (2) `show port-channel summary` & `lacp neighbors`; (3) `show vlan id` (`active`!) & `show interface trunk`; (4) `show spanning-tree vlan <id>` & `inconsistentports`; (5) `show mac address-table` & `show ip arp`; (6) `ethanalyzer` control-plane packet capture.' },
      { term: 'Firewall HA Cluster Virtual MAC & GARP Interactions', detail: 'Active/standby firewall pairs (Palo Alto, FortiGate, ASA/FTD) share a floating **virtual MAC (vMAC)** or send **Gratuitous ARP (GARP)** upon failover. If a Nexus leaf ignores GARP or runs an old MAC on the failed port due to port-channel misconfiguration or stale LACP `(s)` state, traffic keeps blackholing toward the dead firewall unit.' },
      { term: 'Control-Plane Capture with `ethanalyzer` on NX-OS', detail: 'Built into NX-OS, **`ethanalyzer local interface inband`** captures packets reaching the Nexus CPU (ARP, LACP, STP BPDUs, CDP/LLDP, HSRP) without needing an external SPAN tap. Note the critical distinction: `ethanalyzer` sees **control-plane / punted CPU traffic**, not hardware-switched transit data-plane frames (which require SPAN/ERSPAN).' }
    ],
    architectureDetails: [
      { term: 'Hypervisor vSwitch vs Physical Switch Boundary Proof', title: 'Hypervisor vSwitch vs Physical Switch Boundary Proof', detail: 'Proving whether a drop occurs inside ESXi/KVM or on the Nexus switch relies on checking ingress/egress `show mac address-table dynamic vlan <id>` and `show interface <intf> counters detailed`. If the VM’s source MAC is learned on the Nexus leaf and ARP replies exit toward the ESXi uplink, the fault sits inside the hypervisor portgroup tagging or guest OS firewall rather than the Nexus fabric.' },
      { term: 'Hardware Forwarding Verification (`system internal l2fwder`)', title: 'Hardware Forwarding Verification (`system internal l2fwder`)', detail: 'In rare cases of software-to-ASIC state desynchronization, `show mac address-table` (software `l2fm`) and hardware ASIC tables can diverge. Comparing `show mac address-table` against `show system internal l2fwder mac` (and checking `show hardware internal errors`) separates software display state from actual Cloud Scale forwarding tables.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition: Always run read-only diagnostic commands (`show ...`, bounded `ethanalyzer ... limit-captured-frames 50`) before clearing MAC/ARP tables or bouncing ports. Operational risk: Running unbuffered `ethanalyzer` without `limit-captured-frames` or clearing `mac address-table dynamic` fabric-wide during peak load spikes Nexus CPU and causes transient fabric-wide unknown-unicast flooding.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Snapshot `checkpoint pre-tshoot-fix` before applying any remediation (such as modifying `allowed vlan`, `port type`, or LACP `suspend-individual`). Verify end-to-end ARP, MAC learning, and bidirectional ping after each single-variable change so you can revert immediately with `rollback running-config checkpoint pre-tshoot-fix` if symptoms worsen.' }
    ],
    cliConfigs: [
      {
        title: 'Nexus 9300 Bottom-Up L1/L2 Triage Command Sequence (Simulated evidence)',
        label: 'Nexus 9300 Bottom-Up L1/L2 Triage Command Sequence (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Step 1-2: Physical, Errdisable & LACP Bundle Health
show interface Ethernet1/21, Ethernet1/22 status
show interface Ethernet1/21 counters errors
show port-channel summary | include Po21|Eth1/21|Eth1/22
show lacp neighbors interface port-channel21

! Step 3-5: VLAN State, Trunk Forwarding, STP & MAC/ARP
show vlan id 240
show interface port-channel21 trunk
show spanning-tree vlan 240
show spanning-tree inconsistentports
show mac address-table vlan 240
show ip arp vrf PROD_VRF 10.240.0.10`
      },
      {
        title: 'Bounded Control-Plane Capture (ARP/LACP/STP) via Ethanlyzer (Simulated evidence)',
        label: 'Bounded Control-Plane Capture (ARP/LACP/STP) via Ethanlyzer (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Capture bounded control-plane ARP/LACP/STP frames punted to CPU (read-only)
ethanalyzer local interface inband capture-filter "arp or ether proto 0x8809 or stp" limit-captured-frames 25
! Reminder: Transit L2 unicast frames forwarded in hardware ASIC require SPAN/ERSPAN, not ethanalyzer`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): The 6-layer triage sequence cleanly isolates the failing layer—confirming `Po21(SU)` with `(P)` members, VLAN `240` `active`, STP `FWD`, and verifying via bounded `ethanalyzer` whether ARP requests/replies or LACPDUs are arriving at the Nexus control plane.',
    comparisonTable: {
      title: 'Cross-Layer L2 Outage Symptom-to-Evidence Isolation Matrix',
      headers: ['Observed Symptom', 'Suspected Layer', 'Primary NX-OS Verification Command', 'Confirming Fault Signature'],
      rows: [
        ['Port `notconnect` or flapping CRC', 'L1 Optics / FEC', '`show interface transceiver details` / `counters errors`', 'Low RX dBm, `FEC` mismatch, rising `FCS-Err`'],
        ['Bundle partial or `Po` down', 'LACP / Channel', '`show port-channel summary` / `show lacp neighbors`', 'Member in `(s)`, `(I)`, or differing Partner Sys-ID'],
        ['Link up, zero traffic on VLAN', 'VLAN DB / Trunk', '`show vlan id <x>` / `show interface <p> trunk`', 'VLAN `suspend` or omitted from `allowed vlan`'],
        ['Traffic blocked after topology change', 'STP / Guard', '`show spanning-tree inconsistentports` / `status err-disabled`', '`*BA_Inc`, `*ROOT_Inc`, `*PVID_Inc`, or `BPDU Guard`'],
        ['One-way drops or stale FW failover', 'MAC / ARP / Hypervisor', '`show mac address-table` / `ethanalyzer`', 'MAC absent/flapping or GARP never received on leaf']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Traffic to firewall cluster VIP drops for 15 minutes after HA failover while Nexus links stay up/up',
        causes: [
          'Standby firewall became Active without sending Gratuitous ARP (or GARP was dropped by an ACL/port-channel hash/suspended member), leaving the old MAC location cached in Nexus CAM.',
          'Standby firewall port was sitting in STP Listening/Learning (`port type normal` instead of `edge`) during failover link transition.'
        ],
        resolution: [
          'Check `show mac address-table address <fw-vmac>` to see which Nexus port holds the firewall vMAC, and trace with `ethanalyzer ... "arp"` during failover.',
          'Ensure firewall HA interfaces use `spanning-tree port type edge trunk` (when firewall does not bridge BPDUs) and verify GARP propagation across both vPC/leaf ports.'
        ]
      },
      {
        symptom: 'Engineer runs `ethanalyzer` to trace an ICMP ping across a Nexus 9300 L2 VLAN and sees zero ICMP packets despite ping succeeding',
        causes: [
          'ICMP transit traffic between two VMs in VLAN 240 is forwarded entirely in the Cloud Scale ASIC hardware pipeline and never punted to the NX-OS CPU.',
          '`ethanalyzer local interface inband` only captures control-plane packets destined to or punted to the supervisor CPU.'
        ],
        resolution: [
          'Use `ethanalyzer` strictly for ARP, STP, LACP, CDP, HSRP, and BGP/OSPF control-plane debugging.',
          'Configure a local `monitor session` (SPAN) or ERSPAN toward a packet analyzer VM when inspecting hardware-switched L2/L3 transit flows.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Cross-Layer L2 Triage Playbook & Ethanlyzer Boundaries',
      objectives: [
        'Execute the 6-layer NX-OS diagnostic checklist to isolate a simulated L2 outage across VLAN, Trunk, STP, LACP, and CAM layers',
        'Practice bounded `ethanalyzer` filtering for ARP/LACP/STP without overloading CPU'
      ],
      steps: [
        'Run the 6-step read-only verification sequence on a multi-VLAN LACP trunk carrying VLAN `240`.',
        'Execute a bounded `ethanalyzer local interface inband` filter for `arp or ether proto 0x8809` (`limit-captured-frames 25`) and identify Actor/Partner or ARP frames.',
        'Document why transit VM-to-VM data traffic requires SPAN/ERSPAN instead of `ethanalyzer`.'
      ]
    },
    interviewQA: [
      { q: 'Why does `ethanalyzer local interface inband` on a Nexus 9000 show ARP and STP BPDUs, yet miss VM-to-VM HTTP traffic?', a: 'B1-B2: `ethanalyzer` only sees packets sent to the switch CPU, while normal VM traffic is forwarded directly by the hardware ASIC. Senior Detail: On Cloud Scale Nexus switches, `inband` taps the CPU-bound punt queue (ARP, LACP, STP, CDP, routing protocols, glean/TTL-expired packets). Hardware-switched transit frames never touch the CPU; inspecting transit data requires configuring a SPAN or ERSPAN `monitor session`.', difficulty: 'Senior' },
      { q: 'In what order do you triage an outage where two VMs on the same VLAN cannot ping each other across two Nexus leaves?', a: 'B1-B2: Work strictly bottom-up: physical links/optics, LACP bundle state, VLAN/trunk membership, STP forwarding state, and finally MAC/ARP tables. Senior Detail: First confirm `show interface status` and optics/errors; second verify `show port-channel summary` (`(P)` not `(s)` or `(D)`); third check `show vlan id` (`active`) and `show interface trunk` (`allowed` and `forwarding`); fourth inspect `show spanning-tree vlan` / `inconsistentports`; fifth trace `show mac address-table` across both leaves and peer-link to prove where the MAC disappears.', difficulty: 'Senior' },
      { q: 'How can an active/standby firewall failover expose an STP `port type normal` mistake on a Nexus leaf?', a: 'B1-B2: If the firewall bounces its interface on failover and the Nexus port lacks `edge`, STP blocks the port for 30 seconds right when the new active firewall needs to send GARP. Senior Detail: When an HA firewall toggles link state or sends GARP from a newly active port without `spanning-tree port type edge` (assuming the firewall is L3 routed and non-bridging), the 30-second Listening/Learning delay discards the failover GARP, leaving upstream switches pointing to the dead firewall unit until MAC aging expires.', difficulty: 'Principal' },
      { q: 'How do you prove to a virtualization team that a VM connectivity issue is inside ESXi rather than the Nexus 9000 leaf?', a: 'B1-B2: Show that the Nexus port is up, LACP is bundled, VLAN is allowed and STP forwarding, and check whether the VM’s MAC address is even arriving on the leaf port. Senior Detail: Present `show port-channel summary` (`(P)`), `show interface trunk` (VLAN in forwarding state), `show mac address-table dynamic interface po21` (showing whether the VM MAC was ever learned on ingress), and `ethanalyzer` showing ARP requests leaving toward ESXi with zero ARP reply returning from the vSwitch.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Installation and Configuration Guides', url: REFS.nxInstallGuides },
      { label: 'Cisco Nexus 9000 NX-OS System Management Configuration Guide 10.4(x)', url: REFS.nxSysMgmt104x }
    ]
  });
})();
