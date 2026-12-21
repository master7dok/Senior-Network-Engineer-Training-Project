/**
 * Batch 5D.2B VXLAN & BGP EVPN Expert Masterclass — Module D (14 Topics):
 * - Subcategory: evpn-bgp-controlplane (14 topics, IDs evpn5d2b-cp-*)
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
    icon: '🕸️',
    summary: 'Deep-dive VXLAN data plane, BGP EVPN control plane internals, Route Types 1-5, Symmetric IRB, Anycast Gateway, vPC VTEP redundancy, external DCI/border routing, and NX-OS 10.4(x) troubleshooting.'
  };

  const SUB_CP = {
    id: 'evpn-bgp-controlplane',
    name: 'BGP EVPN Control Plane Internals',
    summary: 'MP-BGP AFI 25 / SAFI 70 negotiation, EVPN NLRI framing, RD vs RT separation, Extended Communities, L2VNI/L3VNI import-export policy, iBGP Spine RR vs eBGP overlay designs, underlay/overlay decoupling, recursive next-hop resolution, L2RIB-to-BGP propagation, policy traps, FIB installation mechanics, and convergence triage.'
  };

  const REFS = {
    nxVxlanEvpn: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    nxVxlanOverview: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_overview_of_vxlan_bgp_evpn.html',
    nxBgpGuide: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/unicast/configuration/guide/b-cisco-nexus-9000-series-nx-os-unicast-routing-config-guide-104x/l_configuring_advanced_bgp.html',
    rfc7432: 'https://www.rfc-editor.org/rfc/rfc7432',
    rfc8365: 'https://www.rfc-editor.org/rfc/rfc8365',
    rfc4760: 'https://www.rfc-editor.org/rfc/rfc4760',
    rfc4360: 'https://www.rfc-editor.org/rfc/rfc4360',
    rfc4456: 'https://www.rfc-editor.org/rfc/rfc4456'
  };

  // =========================================================================
  // 1. evpn5d2b-cp-mpbgp-afi25-safi70
  // =========================================================================
  addTopic(cisco, CAT, SUB_CP, {
    id: 'evpn5d2b-cp-mpbgp-afi25-safi70',
    title: 'MP-BGP EVPN Foundations: RFC 4760 Capabilities, AFI 25 / SAFI 70 & nv overlay evpn',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Understand how Multiprotocol BGP negotiates the L2VPN EVPN address family (AFI 25 / SAFI 70) during BGP OPEN exchange, and what the NX-OS nv overlay evpn control knob activates inside the Nexus control plane.',
    tags: ['MP-BGP', 'RFC 4760', 'AFI 25', 'SAFI 70', 'nv overlay evpn', 'NX-OS'],
    overview: 'BGP EVPN replaces classical flood-and-learn VXLAN with an explicit control plane carried over **Multiprotocol BGP (RFC 4760)**. During BGP session establishment, peers exchange **Capability Code 1 (Multiprotocol Extensions)** advertising **AFI = 25 (L2VPN)** and **SAFI = 70 (EVPN)** inside the BGP OPEN message. On Cisco NX-OS, enabling `feature nv overlay` activates the VXLAN NVE data-plane subsystem, `feature bgp` enables the BGP process, and the global knob `nv overlay evpn` unlocks the `address-family l2vpn evpn` parser and binds BGP to the L2RIB (`l2route`) infrastructure. If either peer omits `address-family l2vpn evpn` or `send-community extended`, the TCP session may still reach `Established` for IPv4 Unicast while silently failing to negotiate or exchange EVPN NLRI.',
    keyConcepts: [
      { term: 'RFC 4760 Multiprotocol Capability Negotiation', detail: 'BGP OPEN messages carry Optional Parameter Type 2 (Capabilities). Capability Code 1 encodes a 4-byte tuple `{AFI=25, Reserved=0, SAFI=70}`. Both sides must advertise and accept this tuple; otherwise `MP_REACH_NLRI` (Attr 14) and `MP_UNREACH_NLRI` (Attr 15) for EVPN are rejected with a BGP NOTIFICATION or never sent.' },
      { term: 'NX-OS Feature Activation Chain', detail: 'NX-OS separates control-plane and data-plane initialization: `feature bgp` starts the BGP daemon, `feature nv overlay` activates VXLAN NVE interfaces, `nv overlay evpn` unlocks L2VPN EVPN address-family and L2RIB integration, and `feature vn-segment-vlan-based` maps 802.1Q VLANs to 24-bit VNIs.' },
      { term: 'Per-Neighbor Address-Family Separation', detail: 'An overlay BGP neighbor typically disables `address-family ipv4 unicast` and activates only `address-family l2vpn evpn` with `send-community extended` (or `both`). Mixing underlay IPv4 unicast and overlay L2VPN EVPN on the same session risks accidental policy leakage or teardown during underlay maintenance.' }
    ],
    architectureDetails: [
      { term: 'BGP OPEN & Capability Reset Behavior', title: 'BGP OPEN & Capability Reset Behavior', detail: 'Because BGP capabilities are negotiated only during the OPEN exchange, adding `address-family l2vpn evpn` to an already `Established` IPv4 neighbor forces NX-OS to tear down and re-establish the TCP/BGP session (unless Dynamic Capability is supported and negotiated) so both peers agree on AFI 25 / SAFI 70.' },
      { term: 'Mandatory Extended Community Capability', title: 'Mandatory Extended Community Capability', detail: 'EVPN relies on Extended Communities (Route Targets, VXLAN Encapsulation Type 8, Router MAC, MAC Mobility) on every UPDATE. Activating `address-family l2vpn evpn` under a neighbor without `send-community extended` strips RTs and prevents any remote leaf from importing routes.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never add `address-family l2vpn evpn` to a live production IPv4 BGP session during peak traffic expecting zero disruption. Unless Dynamic Capability exchange succeeds cleanly on both ends, BGP resets the existing neighbor session, dropping all IPv4 routes carried over that session.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture a `checkpoint pre-evpn-af` snapshot before modifying BGP neighbor templates. If EVPN capability negotiation stalls in `Active` or tears down adjacent IPv4 sessions, remove the new peer-template/neighbor stanza or execute `rollback running-config checkpoint pre-evpn-af`.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS 10.4(x) EVPN Feature Prerequisites & Neighbor AFI 25 / SAFI 70 Activation (Simulated evidence)',
        label: 'NX-OS 10.4(x) EVPN Feature Prerequisites & Neighbor AFI 25 / SAFI 70 Activation (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
feature bgp
feature nv overlay
feature vn-segment-vlan-based
nv overlay evpn
!
router bgp 65100
  router-id 10.255.0.11
  neighbor 10.255.0.101
    remote-as 65100
    update-source loopback0
    address-family l2vpn evpn
      send-community extended`
      },
      {
        title: 'Verifying MP-BGP AFI 25 / SAFI 70 Capability & EVPN Session State (Simulated evidence)',
        label: 'Verifying MP-BGP AFI 25 / SAFI 70 Capability & EVPN Session State (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show feature | egrep "bgp|nv overlay|vn-segment"
show running-config | include "nv overlay evpn"
show bgp l2vpn evpn summary
show bgp l2vpn evpn neighbors 10.255.0.101 | section "Neighbor capabilities"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary` displays neighbor `10.255.0.101` in `Established` state (numeric `PfxRcd` rather than `Idle`/`Active`), and `show bgp l2vpn evpn neighbors 10.255.0.101` confirms `L2VPN EVPN: advertised and received` plus `Extended community attribute: advertised and received`.',
    comparisonTable: {
      title: 'BGP Address Family Comparison: IPv4 Unicast vs L2VPN EVPN',
      headers: ['Attribute', 'IPv4 Unicast (AFI 1 / SAFI 1)', 'L2VPN EVPN (AFI 25 / SAFI 70)'],
      rows: [
        ['RFC Baseline', 'RFC 4271 (with RFC 4760 optional)', 'RFC 4760 + RFC 7432 + RFC 8365'],
        ['NLRI Encoding', 'IPv4 prefix length + prefix bytes', 'Route Type (1B) + Length (1B) + Type-specific EVPN NLRI'],
        ['NX-OS Activation', 'feature bgp -> address-family ipv4 unicast', 'feature bgp + nv overlay evpn -> address-family l2vpn evpn'],
        ['Extended Communities', 'Optional (policy / MPLS VPN)', 'Mandatory (Route Target, Encap=8, Router MAC, Mobility)'],
        ['Primary Overlay Role', 'Underlay loopback/link reachability', 'MAC, MAC/IP, IMET BUM, ES, and IP Prefix advertisement']
      ]
    },
    troubleshooting: [
      {
        symptom: 'CLI rejects `address-family l2vpn evpn` under `router bgp` with invalid command or parser error',
        causes: [
          'Global command `nv overlay evpn` was omitted even though `feature bgp` and `feature nv overlay` are enabled.',
          'System is missing `feature vn-segment-vlan-based` or running an NX-OS image/license without EVPN support.'
        ],
        resolution: [
          'Configure `nv overlay evpn` in global configuration mode and verify with `show running-config | include "nv overlay evpn"`.',
          'Confirm `feature bgp` and `feature nv overlay` appear enabled in `show feature`.'
        ]
      },
      {
        symptom: 'BGP neighbor is Established in IPv4 Unicast, but `show bgp l2vpn evpn summary` shows zero neighbors or `No such neighbor`',
        causes: [
          'Neighbor stanza activates `address-family ipv4 unicast` only; `address-family l2vpn evpn` was omitted on one or both ends.',
          'Mismatched AFI/SAFI capabilities caused BGP to negotiate only IPv4 Unicast during OPEN.'
        ],
        resolution: [
          'Add `address-family l2vpn evpn` and `send-community extended` under the overlay neighbor on both Leaf and Spine RR.',
          'Inspect `show bgp neighbors <ip>` under `Neighbor capabilities` to confirm `L2VPN EVPN` is both `advertised` and `received`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Activating and Verifying AFI 25 / SAFI 70 Capabilities on NX-OS',
      objectives: [
        'Enable the exact NX-OS feature chain required for BGP EVPN control-plane operation',
        'Inspect BGP OPEN capability negotiation for AFI 25 / SAFI 70 and Extended Communities'
      ],
      steps: [
        'Configure `feature bgp`, `feature nv overlay`, `feature vn-segment-vlan-based`, and `nv overlay evpn` on a Leaf and Spine.',
        'Configure an iBGP session between `10.255.0.11` (Leaf) and `10.255.0.101` (Spine) with `address-family l2vpn evpn` and `send-community extended`.',
        'Verify with `show bgp l2vpn evpn neighbors 10.255.0.101` that both `L2VPN EVPN` and `Extended community` capabilities show `advertised and received`.'
      ]
    },
    interviewQA: [
      { q: 'What AFI and SAFI values does MP-BGP negotiate for EVPN, and how are they carried during session startup?', a: 'B1-B2: BGP EVPN uses AFI 25 and SAFI 70, advertised when two BGP peers open their connection. Senior Detail: Per RFC 4760 and RFC 7432, peers exchange Capability Code 1 (Multiprotocol Extensions) inside the BGP OPEN message containing AFI=25 (L2VPN) and SAFI=70 (EVPN). Both speakers must advertise and accept this capability; otherwise, EVPN NLRI cannot be exchanged even if TCP port 179 connects.', difficulty: 'Foundation' },
      { q: 'What is the specific difference between `feature nv overlay` and `nv overlay evpn` in Cisco NX-OS?', a: 'B1-B2: `feature nv overlay` turns on VXLAN interfaces, while `nv overlay evpn` turns on the BGP EVPN control plane. Senior Detail: `feature nv overlay` instantiates the NVE data-plane tunnel infrastructure (originally capable of flood-and-learn multicast). The global `nv overlay evpn` command binds the BGP EVPN control plane to L2RIB (`l2route`) and unlocks `address-family l2vpn evpn` in both BGP and `evpn` VNI contexts.', difficulty: 'Intermediate' },
      { q: 'Why does adding `address-family l2vpn evpn` to an existing IPv4 Unicast peer often bounce the BGP session?', a: 'B1-B2: BGP negotiates supported address families only when the session first opens, so adding a new one resets the peer. Senior Detail: Capabilities are exchanged in the initial BGP OPEN message. Adding AFI 25 / SAFI 70 dynamically requires either BGP Dynamic Capability support on both peers or a hard session reset (`CEASE / Configuration Change`) to re-advertise OPEN capabilities—making shared underlay/overlay sessions risky in production.', difficulty: 'Senior' },
      { q: 'If `show bgp l2vpn evpn summary` shows `Established` with `PfxRcd = 0`, which capability or community check do you run first?', a: 'B1-B2: Check whether both sides negotiated `L2VPN EVPN` and `Extended community` capabilities, and whether Route Targets match. Senior Detail: Verify `show bgp l2vpn evpn neighbors <ip>` for `L2VPN EVPN: advertised and received` and `Extended community attribute: advertised and received`. Next confirm `send-community extended` is enabled on both peers and RRs, and check `retain route-target all` on Route Reflectors that do not hold local VRFs.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 4760: Multiprotocol Extensions for BGP-4', url: REFS.rfc4760 },
      { label: 'RFC 7432: BGP MPLS-Based Ethernet VPN', url: REFS.rfc7432 },
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn }
    ]
  });

  // =========================================================================
  // 2. evpn5d2b-cp-evpn-nlri-structure
  // =========================================================================
  addTopic(cisco, CAT, SUB_CP, {
    id: 'evpn5d2b-cp-evpn-nlri-structure',
    title: 'EVPN NLRI Structure: Route Type Byte, Length Byte, Payload & Path Attributes',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Dissect the wire-level framing of EVPN Network Layer Reachability Information inside MP_REACH_NLRI and understand how NLRI uniqueness differs from BGP Path Attributes and Next-Hop.',
    tags: ['EVPN NLRI', 'MP_REACH_NLRI', 'Route Types', 'RFC 7432', 'Control Plane'],
    overview: 'Unlike IPv4 Unicast where NLRI is simply `{Prefix Length, Prefix}`, RFC 7432 defines a polymorphic **EVPN NLRI** carried inside `MP_REACH_NLRI` (Path Attribute 14) and `MP_UNREACH_NLRI` (Path Attribute 15). Every EVPN NLRI record begins with a **1-octet Route Type**, followed by a **1-octet Length** field (in bytes), followed by the **Route-Type-specific NLRI payload**. Understanding the exact boundary between what sits **inside the NLRI** (which defines BGP route-table key uniqueness) versus what sits **outside in Path Attributes** (Next-Hop, AS_PATH, MED, Local-Pref, Extended Communities) is essential for predicting BGP bestpath selection, ECMP multipath eligibility, and route withdrawal behavior.',
    keyConcepts: [
      { term: 'Polymorphic TLV Framing (Type + Length + Value)', detail: 'Each EVPN NLRI entry starts with `Route Type` (1 byte: `1`=Ethernet Auto-Discovery, `2`=MAC/IP Advertisement, `3`=Inclusive Multicast Ethernet Tag, `4`=Ethernet Segment, `5`=IP Prefix) and `Length` (1 byte indicating payload octets). Unknown route types are preserved or ignored cleanly by length.' },
      { term: 'NLRI Key Uniqueness vs Path Attributes', detail: 'Two BGP updates represent the **exact same BGP route** (causing overwrite/replacement) only when their entire NLRI byte string matches—including the **Route Distinguisher (RD)**, Ethernet Tag, MAC/IP lengths, and addresses. If two leaves advertise the same host MAC with **different per-VTEP RDs**, BGP treats them as **two distinct NLRIs** rather than competing paths for bestpath.' },
      { term: 'MP_REACH_NLRI Next-Hop Field', detail: 'Inside `MP_REACH_NLRI`, the Next-Hop is encoded separately from the NLRI list (typically the advertising VTEP NVE loopback `/32` IPv4 address, length 4). In NX-OS EVPN, traffic encapsulation uses this BGP Next-Hop as the VXLAN outer destination IP—unless overridden by policy or eBGP missing `next-hop-unchanged`.' }
    ],
    architectureDetails: [
      { term: 'Route Type 2 vs Type 3 vs Type 5 NLRI Fields', title: 'Route Type 2 vs Type 3 vs Type 5 NLRI Fields', detail: 'Type 2 carries `[RD(8B), ESI(10B), EthTag(4B), MACLen(1B), MAC(6B), IPLen(1B), IP(0/4/16B), MPLS/VNI Label1(3B), Label2(0/3B)]`. Type 3 carries `[RD(8B), EthTag(4B), IPLen(1B), OriginatingRouterIP(4/16B)]`. Type 5 carries `[RD(8B), ESI(10B), EthTag(4B), IPLen(1B), IPPrefix, GWIP, Label(3B)]`.' },
      { term: 'Why VNI Sits in NLRI Label Field (Right-Shifted / Encoded)', title: 'Why VNI Sits in NLRI Label Field', detail: 'RFC 7432 reuses a 3-octet (24-bit) Label field inside Type 2 and Type 5 NLRI (and PMSI Tunnel Attribute for Type 3). For VXLAN (Encap=8), RFC 8365 places the 24-bit VNI directly into those 3 octets (without MPLS BoS shifting on the wire when VXLAN encap is negotiated), which NX-OS displays in brackets such as `[2]:[0]:[0]:[48]:[aabb.cc00.0100]:[32]:[10.10.10.5]/216`.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never assume two EVPN updates for the same host MAC or subnet prefix will trigger BGP multipath if they carry different RDs. Per-VTEP unique RDs (`rd auto` = `RID:VNI`) intentionally make every leaf’s NLRI unique in the RR table so the RR reflects **all** paths without hiding backup VTEPs behind BGP bestpath selection.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When modifying RD schemes or EVPN label/VNI mappings during migration, verify RR path count before and after (`show bgp l2vpn evpn` prefix count) and retain a pre-change `checkpoint` so `rollback running-config checkpoint <name>` restores original NLRI keys immediately.' }
    ],
    cliConfigs: [
      {
        title: 'Inspecting Decoded EVPN NLRI Keys in NX-OS BGP Table (Simulated evidence)',
        label: 'Inspecting Decoded EVPN NLRI Keys in NX-OS BGP Table (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn
! Example decoded NLRI notation:
! Route Distinguisher: 10.255.0.11:32867 (VNI 10010 / VLAN 10)
! *>i[2]:[0]:[0]:[48]:[0050.5689.1101]:[32]:[10.10.10.5]/272
!     10.255.0.11   0   100   0 i
show bgp l2vpn evpn route-type 2
show bgp l2vpn evpn route-type 3
show bgp l2vpn evpn route-type 5`
      },
      {
        title: 'Inspecting Full Path Attributes & Extended Communities on an EVPN NLRI (Simulated evidence)',
        label: 'Inspecting Full Path Attributes & Extended Communities on an EVPN NLRI (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn 10.10.10.5
show bgp l2vpn evpn route-type 2 mac 0050.5689.1101 detail
! Inspect:
! - RD (inside NLRI) vs RT (Extended Community attribute)
! - MP_REACH_NLRI Next-Hop (remote VTEP NVE loopback IP)
! - Encapsulation type, Router MAC, and L2VNI/L3VNI labels`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn` displays bracketed NLRI tuples prefixed by `[2]:`, `[3]:`, or `[5]:` grouped under each `Route Distinguisher`, while `detail` output reveals Path Attributes (`Origin`, `AS_PATH`, `Next-Hop`, `Extcommunity: RT:... ENCAP:8 Router MAC:...`) stored outside the NLRI.',
    comparisonTable: {
      title: 'EVPN Control-Plane Information Placement: Inside NLRI vs Path Attributes',
      headers: ['Component', 'Location in BGP UPDATE', 'Primary Control-Plane Role'],
      rows: [
        ['Route Type & Length (2B)', 'MP_REACH_NLRI / MP_UNREACH_NLRI header', 'Identifies EVPN route format (Types 1–5) and byte length'],
        ['Route Distinguisher (8B)', 'Inside EVPN NLRI payload', 'Disambiguates overlapping MAC/IP prefixes across tenants/VTEPs'],
        ['MAC / IP / ESI / EthTag / VNI Label', 'Inside EVPN NLRI payload', 'Defines exact route identity and VNI forwarding context'],
        ['VTEP Next-Hop (4B/16B)', 'MP_REACH_NLRI Next-Hop field', 'Identifies outer VXLAN destination VTEP IP in underlay'],
        ['RT, Encap=8, Router MAC, Mobility', 'BGP Extended Communities (Attr 16)', 'Controls VRF/VNI import, VXLAN encap, IRB MAC, and move seq']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Host MAC exists in two places or two Leaf VTEPs advertise the same vPC/anycast prefix, yet Spine RR reflects only one route or drops a path',
        causes: [
          'Both Leaf switches were manually configured with an identical static `rd` on the same VNI or VRF, collapsing two VTEPs into one identical NLRI key on the RR.',
          'Without `maximum-paths` or unique per-VTEP RDs, the RR runs bestpath and suppresses the non-best path.'
        ],
        resolution: [
          'Use `rd auto` (deriving `<Router-ID>:<32767+VLAN>` or `<Router-ID>:<VRF-ID>`) so every VTEP generates a globally unique RD.',
          'Confirm on the Spine RR with `show bgp l2vpn evpn` that each VTEP’s advertisement sits under its own distinct `Route Distinguisher`.'
        ]
      },
      {
        symptom: 'Type 2 MAC-only route is present (`IPLen = 0`) without a MAC/IP entry, breaking distributed ARP suppression',
        causes: [
          'Host sent L2 frames before generating ARP/GARP, or SVI/ARP suppression was not configured on the source Leaf VLAN.',
          'Control-plane inspection filtered only for `IP` length 32 instead of checking MAC-only Type 2 NLRI (`/216`).'
        ],
        resolution: [
          'Run `show bgp l2vpn evpn route-type 2 mac <mac>` to verify whether both `/216` (MAC-only) and `/272` (MAC+IPv4) NLRIs exist.',
          'Verify `ip arp suppress-cache` under `interface vlan <id>` (with `member vni <l2vni> suppress-arp` under `interface nve1`) and trigger host ARP.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Decoding EVPN Type 2, Type 3, and Type 5 NLRI vs Path Attributes',
      objectives: [
        'Parse NX-OS bracketed EVPN NLRI notation into RFC 7432 wire fields',
        'Verify which fields govern BGP NLRI uniqueness versus Path Attribute policy'
      ],
      steps: [
        'Run `show bgp l2vpn evpn` on a Leaf and record one Type 2 MAC-only NLRI, one Type 2 MAC/IP NLRI, one Type 3 IMET NLRI, and one Type 5 IP Prefix NLRI.',
        'Run `detail` on the Type 2 MAC/IP NLRI and map every field to either `MP_REACH_NLRI` (RD, ESI, EthTag, MAC, IP, L2VNI, L3VNI) or `Path Attributes` (Next-Hop, RT, ENCAP:8, Router MAC).',
        'Verify why a vPC pair using `rd auto` produces two separate NLRIs on the Spine RR for the same anycast VIP.'
      ]
    },
    interviewQA: [
      { q: 'What are the first two bytes of every EVPN NLRI, and why does that matter for BGP extensibility?', a: 'B1-B2: Every EVPN route starts with a 1-byte Route Type and a 1-byte Length so BGP can carry multiple EVPN route formats in one address family. Senior Detail: Per RFC 7432, `MP_REACH_NLRI` encodes `{Route Type (1B), Length (1B), Type-Specific NLRI}`. This TLV-like framing lets AFI 25 / SAFI 70 carry MAC/IP advertisements (Type 2), BUM flooding tables (Type 3), IP prefixes (Type 5), and future route types over a single BGP session.', difficulty: 'Foundation' },
      { q: 'Why does NX-OS display `[2]:[0]:[0]:[48]:[...]:[32]:[...]/272` in `show bgp l2vpn evpn`?', a: 'B1-B2: Those brackets show the parsed fields inside a Route Type 2 MAC/IP advertisement, and `/272` is the total bit length of the NLRI key. Senior Detail: The bracketed segments map to `[Route Type=2]:[EthTag=0]:[ESI/Prefix? -> EthTag]:[MACLen=48]:[MAC]:[IPLen=32]:[IPv4]`. Note that in NX-OS display format, the RD is shown as the header line above the paths, and the trailing `/272` or `/216` reflects the bit length of the NLRI key components.', difficulty: 'Intermediate' },
      { q: 'Which fields belong inside the EVPN NLRI versus Path Attributes, and how does this affect BGP bestpath?', a: 'B1-B2: The RD, MAC, IP, and VNI label sit inside the NLRI to identify the route, while Next-Hop and Route Targets sit in Path Attributes. Senior Detail: BGP runs bestpath only across updates with **identical** NLRI bytes. Because the 8-byte RD is inside the NLRI, two VTEPs using unique RDs create two completely separate BGP routes—allowing a Route Reflector to reflect both VTEPs rather than suppressing one.', difficulty: 'Senior' },
      { q: 'In Type 2 MAC/IP routes under Symmetric IRB, why can two VNI labels appear inside the NLRI?', a: 'B1-B2: One label carries the L2VNI for bridged traffic to that MAC, and the second carries the L3VNI for routed traffic to that IP. Senior Detail: RFC 7432 defines `MPLS Label1` (mandatory 3 bytes) and `MPLS Label2` (optional 3 bytes) in Type 2 NLRI. Under RFC 8365 Symmetric IRB, Label1 holds the L2VNI for intra-subnet L2 bridging, while Label2 holds the tenant L3VNI so remote leaves can install the `/32` host route into the tenant VRF without needing a separate Type 5 advertisement.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7432: BGP MPLS-Based Ethernet VPN (Section 7 EVPN NLRI)', url: REFS.rfc7432 },
      { label: 'RFC 8365: A Network Virtualization Overlay Solution Using EVPN', url: REFS.rfc8365 },
      { label: 'Cisco NX-OS 10.4(x) VXLAN BGP EVPN Overview', url: REFS.nxVxlanOverview }
    ]
  });

  // =========================================================================
  // 3. evpn5d2b-cp-rd-vs-rt-separation
  // =========================================================================
  addTopic(cisco, CAT, SUB_CP, {
    id: 'evpn5d2b-cp-rd-vs-rt-separation',
    title: 'Route Distinguisher (RD) Uniqueness vs Route Target (RT) Policy Separation',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Eliminate the #1 EVPN/MPLS mental trap: understand why RD only guarantees NLRI uniqueness in BGP while RT Extended Communities exclusively govern L2VNI/VRF import and export.',
    tags: ['Route Distinguisher', 'Route Target', 'rd auto', 'EVPN', 'NX-OS'],
    overview: 'One of the most pervasive misconceptions among engineers learning BGP EVPN is believing that matching **Route Distinguishers (RDs)** causes routes to be imported into a VLAN/VNI or VRF, or that mismatched RDs block communication. In reality, **RD and RT perform completely orthogonal jobs**: the 8-byte **RD** is prepended inside the NLRI solely to make identical MAC or IP prefixes globally unique inside the BGP table, whereas the 8-byte **Route Target (RT)** is a BGP Extended Community attribute attached outside the NLRI that dictates **which local L2VNIs or L3 VRFs import or export the route**. Two leaves **should** have **different RDs** (`rd auto`) and **matching RTs** (`route-target both auto`).',
    keyConcepts: [
      { term: 'RD = NLRI Disambiguator (Unique Per VTEP + VNI/VRF)', detail: 'An 8-byte Route Distinguisher (`Type 0`: ASN:number, `Type 1`: IPv4:number, `Type 2`: 4-byte ASN:number) ensures that `10.10.10.0/24` in Tenant A and `10.10.10.0/24` in Tenant B—or the same anycast MAC/VIP advertised by VTEP-1 and VTEP-2—do not collide inside the Spine Route Reflector BGP table.' },
      { term: 'RT = Import/Export Policy Filter (Shared Across Fabric)', detail: 'A Route Target (`Extcommunity Type 0x0002`) is carried as a BGP Extended Community. On export, a leaf tags the update with its configured `route-target export` value. On import, receiving leaves compare the update’s RT list against every local L2VNI and VRF `route-target import` list; RD plays zero role in this match.' },
      { term: 'NX-OS `auto` Derivation Mechanics', detail: 'Under `evpn -> vni <l2vni> l2` and `vrf context <name>`, `rd auto` derives `BGP-Router-ID : (32767 + VLAN)` for L2VNI or `BGP-Router-ID : VRF-ID` for L3VNI (globally unique per switch). By contrast, `route-target both auto` derives `BGP-ASN : VNI` (shared identically across all leaves in the same AS).' }
    ],
    architectureDetails: [
      { term: 'Why Identical RDs Break Route Reflection & ECMP', title: 'Why Identical RDs Break Route Reflection & ECMP', detail: 'If Leaf-1 and Leaf-2 both hardcode `rd 65100:10010` for an anycast gateway or dual-homed host, the Spine RR sees identical NLRIs, runs BGP bestpath, and reflects **only one leaf’s route** to the rest of the fabric—silently killing multipath ECMP and delaying failover until BGP withdraws the winner.' },
      { term: 'Why `route-target both auto` Breaks in eBGP Multi-AS', title: 'Why `route-target both auto` Breaks in eBGP Multi-AS', detail: 'Because `route-target auto` uses `Local-ASN : VNI` (e.g., `65101:10010` on Leaf-1 vs `65102:10010` on Leaf-2), an eBGP unique-AS design causes RTs to mismatch across leaves! Multi-AS fabrics must configure explicit matching RTs (e.g., `route-target both 65000:10010` or `auto` only in single-AS iBGP).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never assign the same manual RD to multiple VTEPs for the same VNI/VRF, and never rely on `route-target both auto` across leaves running different BGP ASNs or heterogeneous vendor fabrics (e.g., Nexus + Arista/Juniper) without verifying exact RT encoding.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Changing an RD or RT triggers BGP withdraw + re-advertisement across all peers for that VNI/VRF. Before standardizing RDs/RTs, snapshot `checkpoint pre-rd-rt`, apply changes per tenant in a maintenance window, and keep `rollback running-config checkpoint pre-rd-rt` ready.' }
    ],
    cliConfigs: [
      {
        title: 'iBGP Single-AS Auto RD (Per-Leaf Unique) vs Auto RT (Fabric Shared) (Simulated evidence)',
        label: 'iBGP Single-AS Auto RD (Per-Leaf Unique) vs Auto RT (Fabric Shared) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
vrf context TENANT-PROD
  vni 50001
  rd auto
  address-family ipv4 unicast
    route-target both auto
    route-target both auto evpn
!
evpn
  vni 10010 l2
    rd auto
    route-target import auto
    route-target export auto`
      },
      {
        title: 'Verifying Derived RD vs Imported RT on NX-OS EVPN (Simulated evidence)',
        label: 'Verifying Derived RD vs Imported RT on NX-OS EVPN (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn summary
show bgp l2vpn evpn vni-id 10010
show bgp vrf TENANT-PROD ipv4 unicast
show l2route evpn mac-ip all
! Check: Leaf-1 RD = 10.255.0.11:32777, Leaf-2 RD = 10.255.0.12:32777
! Check: Both export/import RT = 65100:10010`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Leaf-1 and Leaf-2 display distinct `Route Distinguisher` values (`10.255.0.11:...` vs `10.255.0.12:...`) in `show bgp l2vpn evpn`, while sharing identical `RT:65100:10010` Extended Communities so routes from both leaves are imported into local VNI `10010` and VRF `TENANT-PROD`.',
    comparisonTable: {
      title: 'Route Distinguisher (RD) vs Route Target (RT) in BGP EVPN',
      headers: ['Dimension', 'Route Distinguisher (RD)', 'Route Target (RT)'],
      rows: [
        ['Wire Location', '8 bytes prepended inside EVPN NLRI', '8 bytes inside BGP Extended Communities (Attr 16)'],
        ['Core Purpose', 'Make overlapping MAC/IP prefixes unique in BGP', 'Control which VNI or VRF imports/exports a route'],
        ['Should Leaves Match?', 'NO — must be unique per VTEP (`rd auto`)', 'YES — must match across leaves sharing L2VNI/L3VNI'],
        ['NX-OS `auto` Formula', '`BGP-RID : (32767+VLAN)` or `BGP-RID : VRF-ID`', '`Local-BGP-ASN : VNI`'],
        ['Failure if Misconfigured', 'Hidden backup paths on RR / lost ECMP', 'Route received in BGP table but never imported into VNI/VRF']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Remote Type 2 / Type 5 routes appear in `show bgp l2vpn evpn`, yet are absent from `show bgp vrf <vrf>` or `show l2route evpn mac all`',
        causes: [
          'Leaves run different BGP ASNs (eBGP unique-AS) while using `route-target both auto`, producing mismatched RTs (`65101:50001` vs `65102:50001`).',
          'Missing `route-target both auto evpn` under `vrf context -> address-family ipv4 unicast` (only non-EVPN RT was configured).'
        ],
        resolution: [
          'Inspect `show bgp l2vpn evpn <prefix>` for the exact `Extcommunity: RT:...` attached by the sender.',
          'Configure explicit matching `route-target both 65000:<vni>` (for multi-AS) or add `route-target both auto evpn` on all leaves.'
        ]
      },
      {
        symptom: 'Host behind vPC pair loses active-active ECMP or experiences 30s+ blackhole during one vPC leaf reload',
        causes: [
          'Engineer configured identical manual `rd 65100:10010` on both vPC leaves instead of `rd auto`.',
          'Spine RR merged both paths under one NLRI and advertised only the bestpath leaf to remote VTEPs.'
        ],
        resolution: [
          'Replace static shared RDs with `rd auto` (or unique `<loopback-ip>:<vni>` per switch) under both `evpn -> vni` and `vrf context`.',
          'Verify on Spine RR that `show bgp l2vpn evpn` shows two distinct RD entries for the vPC host or prefix.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Proving RD vs RT Independence on NX-OS',
      objectives: [
        'Observe how per-VTEP unique RDs preserve dual paths on Spine RRs',
        'Verify that RT matching—not RD matching—controls VRF and L2VNI route import'
      ],
      steps: [
        'Configure `rd auto` and `route-target both auto` on Leaf-1 (`RID 10.255.0.11`) and Leaf-2 (`RID 10.255.0.12`) in AS `65100` for VNI `10010`.',
        'Verify that Leaf-1’s Type 2 route has RD `10.255.0.11:32777` and RT `65100:10010`, and confirms import into Leaf-2’s VNI `10010` despite different RDs.',
        'Temporarily change Leaf-2’s export/import RT to `65100:99999` and observe the route remaining in `show bgp l2vpn evpn` on Leaf-1 while disappearing from `l2route`.'
      ]
    },
    interviewQA: [
      { q: 'If Leaf-1 has RD `10.255.0.11:32777` and Leaf-2 has RD `10.255.0.12:32777` for VLAN 10, will they still exchange L2 traffic?', a: 'B1-B2: Yes—RDs are supposed to be different per switch; Route Targets are what must match for them to exchange routes. Senior Detail: The RD sits inside the NLRI purely to keep BGP entries globally unique per originating VTEP. Leaf-1 and Leaf-2 import each other’s Type 2 and Type 3 routes solely because both carry the matching Route Target Extended Community (such as `65100:10010`).', difficulty: 'Foundation' },
      { q: 'Why does `rd auto` use the BGP Router-ID while `route-target both auto` uses the BGP ASN in NX-OS?', a: 'B1-B2: `rd auto` needs a unique number per switch, while `route-target auto` needs the same number across all switches in a fabric. Senior Detail: Because every VTEP has a unique `router-id`, `<RID>:<32767+VLAN>` or `<RID>:<VRF-ID>` guarantees unique NLRIs across the fabric so RRs reflect all paths. Conversely, in a single-AS iBGP fabric every leaf shares one ASN, so `<ASN>:<VNI>` produces identical RTs everywhere.', difficulty: 'Intermediate' },
      { q: 'What breaks if you copy `route-target both auto` from an iBGP fabric into an eBGP fabric where every leaf has its own ASN?', a: 'B1-B2: Every leaf generates a different Route Target using its own ASN, so leaves reject each other’s EVPN routes. Senior Detail: Leaf-1 (AS 65101) exports `RT:65101:10010` while Leaf-2 (AS 65102) only imports `RT:65102:10010`. The routes arrive in the BGP EVPN table (`show bgp l2vpn evpn`) but fail RT import and never reach `l2route` or the VRF RIB—requiring explicit fabric-wide RTs like `65000:10010`.', difficulty: 'Senior' },
      { q: 'Under `vrf context`, why does NX-OS have both `route-target both auto` and `route-target both auto evpn`?', a: 'B1-B2: One applies to traditional VPNv4/VPNv6, and the `evpn` keyword applies specifically to the L2VPN EVPN address family. Senior Detail: Without `route-target both auto evpn`, NX-OS generates RTs only for IPv4/IPv6 VPN families (`VPNv4`/`VPNv6`), leaving EVPN Type 2 host `/32` routes and Type 5 IP prefix routes without EVPN import/export RTs—causing silent L3VNI routing failure even when L2VNI bridging works.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7432: BGP MPLS-Based Ethernet VPN', url: REFS.rfc7432 },
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn }
    ]
  });

  // =========================================================================
  // 4. evpn5d2b-cp-extended-communities
  // =========================================================================
  addTopic(cisco, CAT, SUB_CP, {
    id: 'evpn5d2b-cp-extended-communities',
    title: 'EVPN Extended Communities: RT, Encapsulation (0x030c=8), Router MAC, Mobility & ESI Label',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Decode the mandatory BGP Extended Communities that drive EVPN VXLAN encapsulation, Symmetric IRB inner-MAC rewriting, MAC mobility sequence resolution, and split-horizon ESI labels.',
    tags: ['Extended Communities', 'Router MAC', 'MAC Mobility', 'Encap 8', 'ESI Label', 'RFC 8365'],
    overview: 'In BGP EVPN, **Path Attribute 16 (Extended Communities)** carries far more than Route Targets—it conveys the exact data-plane metadata required to encapsulate packets and resolve topology events. Per **RFC 4360, RFC 7432, RFC 8365, and RFC 9012**, NX-OS attaches **Route Target (`0x0002` / `0x0202`)**, **BGP Encapsulation (`0x030c` = `8` for VXLAN)**, **Router’s MAC (`0x0603`)** for Symmetric IRB L3 routing, **MAC Mobility (`0x0600`)** with sticky flags and sequence counters for VM vMotion, and **ESI Label (`0x0601`)** for EVPN multihoming split-horizon/aliasing. Stripping or corrupting Extended Communities on any hop breaks VXLAN forwarding immediately.',
    keyConcepts: [
      { term: 'BGP Encapsulation Extended Community (`0x030c`, Value `8`)', detail: 'Tells the receiving VTEP how to encapsulate packets toward the BGP Next-Hop. Type `0x03`, Sub-Type `0x0c` carrying Tunnel Type `8` designates **VXLAN** (RFC 8365). If stripped or mismatched (e.g., MPLS vs VXLAN), NX-OS will not program a VXLAN NVE adjacency for that route.' },
      { term: 'Router’s MAC Extended Community (`0x0603`)', detail: 'Essential for **Symmetric IRB (Type 2 `/32` and Type 5 prefixes)**. Carries the 48-bit system/NVE Router MAC (`RMAC`) of the advertising egress VTEP. When an ingress leaf routes traffic into the tenant L3VNI, it rewrites the **inner Ethernet destination MAC** to the remote leaf’s advertised Router MAC so the egress leaf accepts the packet into its VRF routing pipeline.' },
      { term: 'MAC Mobility (`0x0600`) & ESI Label (`0x0601`)', detail: 'When a VM moves from Leaf-1 to Leaf-2, Leaf-2 increments the 32-bit **MAC Mobility sequence number** (`seq 1`, `seq 2`, ...) and sets bit `S=1` for static/sticky MACs. For EVPN multihoming (Type 1/4), **ESI Label (`0x0601`)** distributes the split-horizon label/single-active flag.' }
    ],
    architectureDetails: [
      { term: 'Symmetric IRB Inner-MAC Rewrite Dependence', title: 'Symmetric IRB Inner-MAC Rewrite Dependence', detail: 'In Symmetric IRB, a VXLAN-encapsulated L3 packet uses outer IP = remote VTEP loopback, VNI = L3VNI, and **inner DMAC = remote VTEP Router MAC** (from Extended Community `0x0603`). If a route-map drops `0x0603` or an eBGP peer rewrites Next-Hop without preserving RMAC, packets are dropped at the egress VTEP L2 parser.' },
      { term: 'MAC Move Dampening & Duplicate Detection', title: 'MAC Move Dampening & Duplicate Detection', detail: 'If two leaves detect the same MAC rapidly bouncing (e.g., a physical L2 loop or misconfigured active-active NIC team without LACP), sequence numbers climb (`0 -> 1 -> 2 -> ...`). NX-OS triggers **Duplicate MAC Detection** (default: 5 moves in 180 seconds) and freezes the MAC locally to protect the BGP control plane.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never attach an outbound or inbound `set extcommunity ...` clause in a BGP route-map **without** the `additive` keyword on an EVPN neighbor—doing so overwrites `ENCAP:8`, `Router MAC`, and `MAC Mobility`, causing silent L2/L3 blackholing.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before deploying any community-tagging route-map on an EVPN peer, verify full extended community preservation on a test prefix (`show bgp l2vpn evpn <ip> detail`) and retain `checkpoint pre-extcomm` for instant `rollback running-config checkpoint pre-extcomm`.' }
    ],
    cliConfigs: [
      {
        title: 'Inspecting EVPN Extended Communities (RT, ENCAP:8, Router MAC, Mobility) (Simulated evidence)',
        label: 'Inspecting EVPN Extended Communities (RT, ENCAP:8, Router MAC, Mobility) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn 10.10.20.10
! Expected Extended Community line in detail output:
! Extcommunity:
!   RT:65100:50001
!   RT:65100:10020
!   ENCAP:8
!   Router MAC:5000.0002.0007
!   MAC Mobility:0x1 (Seq:1)
show nve vni 50001 detail
show forwarding distribution l2rib-vni`
      },
      {
        title: 'Verifying MAC Mobility Duplicate Detection & Router MAC Hardware Table (Simulated evidence)',
        label: 'Verifying MAC Mobility Duplicate Detection & Router MAC Hardware Table (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show l2route evpn mac-ip all detail
show l2route evpn mac all | include Seq
show system internal l2fm l2dbg macdb address 0050.5689.1101
show bgp l2vpn evpn route-type 5`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.20.10` displays `ENCAP:8`, `Router MAC:<mac>`, and `RT:<asn>:<vni>` in `Extcommunity`, and `show l2route evpn mac-ip all detail` shows consistent sequence numbers without `Duplicate` freeze flags.',
    comparisonTable: {
      title: 'Key BGP EVPN Extended Communities (Type/Sub-Type & Data-Plane Effect)',
      headers: ['Extended Community', 'Type / Sub-Type', 'RFC Source', 'Forwarding Plane Effect'],
      rows: [
        ['Route Target (RT)', '0x0002 / 0x0202', 'RFC 4360', 'Matches local L2VNI or VRF import policy'],
        ['Encapsulation Type', '0x030c (Value 8)', 'RFC 9012 / 8365', 'Selects VXLAN encapsulation toward BGP Next-Hop'],
        ['Router’s MAC (RMAC)', '0x0603', 'RFC 9135 / 8365', 'Supplies inner DMAC for Symmetric IRB L3VNI routing'],
        ['MAC Mobility', '0x0600 (Flags + Seq)', 'RFC 7432', 'Resolves VM moves and flags sticky/duplicate MACs'],
        ['ESI Label', '0x0601', 'RFC 7432', 'Supports multihoming split-horizon and Single-Active flag']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Intra-subnet L2 traffic works across VXLAN, but inter-subnet L3 routing across L3VNI drops at the egress VTEP',
        causes: [
          'Egress leaf’s `Router MAC` Extended Community (`0x0603`) is missing on Type 2/Type 5 routes due to missing `send-community extended` or destructive `set extcommunity` without `additive`.',
          'Route Reflector or eBGP Spine reset `next-hop-self` without generating/updating the corresponding Router MAC.'
        ],
        resolution: [
          'Run `show bgp l2vpn evpn <remote-prefix>` and confirm both `ENCAP:8` and `Router MAC:<egress-rmac>` appear.',
          'Ensure `send-community extended` and `next-hop-unchanged` (for eBGP) are active and replace destructive `set extcommunity` with `additive`.'
        ]
      },
      {
        symptom: 'A host MAC becomes unreachable or pinned on an old leaf with `Duplicate` warnings in syslog',
        causes: [
          'Two servers share an identical MAC (or an unmanaged loop / non-LACP server bond flaps between two non-vPC ports), driving MAC Mobility sequence numbers above the duplicate threshold.',
          'NX-OS froze the MAC locally to prevent control-plane oscillation.'
        ],
        resolution: [
          'Inspect `show l2route evpn mac all` and `show system internal l2fm l2dbg` for rapidly incrementing `Seq` counters and duplicate flags.',
          'Fix the L2 loop or server NIC teaming mismatch, then clear the frozen MAC with `clear mac address-table dynamic` or `fabric forwarding` / `l2route` recovery.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing EVPN Extended Communities and VM Mobility Sequence Counters',
      objectives: [
        'Verify RT, ENCAP:8, and Router MAC Extended Communities on live EVPN Type 2 and Type 5 routes',
        'Observe MAC Mobility sequence number increments during a simulated VM migration'
      ],
      steps: [
        'Inspect a Type 2 MAC/IP route for a host in VRF `TENANT-PROD` and verify it carries both L2VNI and L3VNI Route Targets plus `ENCAP:8` and `Router MAC`.',
        'Move the test host MAC from Leaf-1 to Leaf-2 and verify `Seq: 1` (and `Seq: 2` on return) in `show bgp l2vpn evpn route-type 2` and `show l2route evpn mac all`.',
        'Verify that Leaf-1 withdraws its stale Type 2 route once it receives Leaf-2’s higher sequence number.'
      ]
    },
    interviewQA: [
      { q: 'Which BGP Extended Community tells a Nexus VTEP to encapsulate traffic with VXLAN instead of MPLS?', a: 'B1-B2: The BGP Encapsulation Extended Community with value `8` (`ENCAP:8`) specifies VXLAN. Senior Detail: Defined under RFC 9012 and RFC 8365, Sub-Type `0x030c` encodes the tunnel encapsulation type. Value `8` stands for VXLAN. If `ENCAP:8` is absent or stripped by a misconfigured BGP policy, NX-OS cannot resolve the NVE tunnel encapsulation for that EVPN route.', difficulty: 'Foundation' },
      { q: 'Why does Symmetric IRB require the `Router MAC` Extended Community (`0x0603`) on Type 2 and Type 5 routes?', a: 'B1-B2: The ingress leaf needs the egress leaf’s Router MAC to build the inner Ethernet header for routed VXLAN packets. Senior Detail: When Leaf-1 routes a packet over an L3VNI to Leaf-2, the VXLAN header carries the L3VNI, and the inner Ethernet frame’s destination MAC must be set to Leaf-2’s NVE/system Router MAC (`0x0603`). Without it, Leaf-2’s hardware bridge/router pipeline drops the decapsulated frame.', difficulty: 'Intermediate' },
      { q: 'How does the MAC Mobility Extended Community (`0x0600`) prevent stale-MAC loops during a VM vMotion?', a: 'B1-B2: Each time a VM moves to a new leaf, that leaf increments the sequence number so the old leaf knows to withdraw its older route. Senior Detail: When Leaf-2 locally learns a MAC that was previously known remotely from Leaf-1 at `Seq=N`, Leaf-2 advertises the Type 2 route with `Seq=N+1`. Leaf-1 sees the higher sequence number, deletes its stale local/remote pointer, and withdraws its lower-sequence NLRI—while `Sticky (S=1)` protects static/gateway MACs from being overwritten.', difficulty: 'Senior' },
      { q: 'What happens if an engineer writes `set extcommunity rt 65100:50001` (without `additive`) on an outbound EVPN route-map?', a: 'B1-B2: It wipes out all existing Extended Communities—including `ENCAP:8`, `Router MAC`, and `MAC Mobility`—breaking VXLAN forwarding. Senior Detail: In BGP route-maps, `set extcommunity` without `additive` replaces the entire Path Attribute 16 list. Even though the RT matches, the peer receives an EVPN route lacking `ENCAP:8` and `Router MAC`, preventing NVE hardware programming or breaking MAC move resolution.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 4360: BGP Extended Communities Attribute', url: REFS.rfc4360 },
      { label: 'RFC 8365: A Network Virtualization Overlay Solution Using EVPN', url: REFS.rfc8365 },
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn }
    ]
  });

  // =========================================================================
  // 5. evpn5d2b-cp-import-export-policy
  // =========================================================================
  addTopic(cisco, CAT, SUB_CP, {
    id: 'evpn5d2b-cp-import-export-policy',
    title: 'EVPN Import & Export Mechanics: Per-VNI L2 Context vs Per-VRF L3 EVPN Policy',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace how NX-OS separates Layer 2 VNI (`evpn -> vni <id> l2`) import/export rules from Layer 3 VRF (`vrf context`) EVPN import/export rules, and how RT leaks work safely without cross-tenant contamination.',
    tags: ['L2VNI', 'L3VNI', 'Import Policy', 'Export Policy', 'VRF Context', 'NX-OS'],
    overview: 'In a Cisco NX-OS EVPN leaf, BGP maintains one global `l2vpn evpn` RIB alongside per-L2VNI and per-VRF local tables. **Two separate policy blocks** govern how routes move between BGP and forwarding tables: the global `evpn` hierarchy (`evpn -> vni <l2vni> l2`) controls **Type 2 MAC-only, Type 2 MAC/IP (L2 part), and Type 3 IMET** import/export for bridged VLANs, whereas `vrf context <name> -> address-family ipv4/ipv6 unicast` controls **Type 2 `/32` host IP routes (with L3VNI RT) and Type 5 IP Prefixes**. Understanding this dual-policy split explains why a host’s L2 MAC can appear in `show mac address-table` while its `/32` route is missing from `show ip route vrf <name>`—or vice versa.',
    keyConcepts: [
      { term: 'L2VNI Policy (`evpn -> vni <id> l2`)', detail: 'Each Layer 2 VNI configured on a leaf needs an `evpn` block defining its `rd` and `route-target import/export`. This policy determines which Type 3 IMET tunnels are added to the NVE ingress-replication list and which Type 2 MACs enter `l2route` and the hardware MAC table for the mapped VLAN.' },
      { term: 'L3VNI Policy (`vrf context <name>`)', detail: 'Every tenant VRF maps to one L3VNI (`vni <l3vni>`). Inside `address-family ipv4 unicast` (and `ipv6 unicast`), `route-target both <val> evpn` attaches the L3VNI RT to exported Type 2 `/32` and Type 5 routes, and imports remote Type 2 `/32` and Type 5 prefixes into the VRF BGP table.' },
      { term: 'Dual-RT Attachment on Type 2 MAC/IP Routes', detail: 'When an ARP entry is learned on an Anycast Gateway SVI bound to `vrf TENANT-A` and `L2VNI 10010` (with `L3VNI 50001`), NX-OS exports **both** `RT:65100:10010` (L2VNI) and `RT:65100:50001` (L3VNI) on the same Type 2 NLRI! A remote leaf **without** VLAN 10/L2VNI 10010 still imports the `/32` host route via `RT:65100:50001`.' }
    ],
    architectureDetails: [
      { term: 'Silent Asymmetric L2 vs L3 Import Failures', title: 'Silent Asymmetric L2 vs L3 Import Failures', detail: 'Consider Leaf-1 with VLAN 10 (`L2VNI 10010`) and Leaf-2 with VLAN 20 (`L2VNI 10020`), both in `VRF TENANT-A` (`L3VNI 50001`). Leaf-2 drops the L2VNI RT `10010` (because VLAN 10 does not exist locally on Leaf-2) yet **imports** the `/32` host IP into `VRF TENANT-A` via `RT:65100:50001`—enabling pure Symmetric IRB inter-VLAN routing without stretching every VLAN everywhere.' },
      { term: 'Route-Map Filtering at VRF Import (`import map`)', title: 'Route-Map Filtering at VRF Import (`import map`)', detail: 'When leaking routes between a tenant VRF and a Shared Services VRF using EVPN RTs, always pair `route-target import <shared-rt> evpn` with an explicit `import map <prefix-filter>` on `vrf context` so only approved `/32` or VIP prefixes cross VRF boundaries—never leak an entire tenant table accidentally.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never assign overlapping `route-target` values between two distinct tenants’ L2VNIs or L3VRFs, and never reuse an L2VNI ID as an L3VNI ID. Overlapping RTs cause silent cross-tenant MAC/IP leakage into the wrong VRF RIB.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before modifying `route-target` or `import map` policies under `vrf context` or `evpn -> vni`, capture `checkpoint pre-rt-policy`, verify active route counts in `show bgp vrf <vrf> ipv4 unicast`, and keep `rollback running-config checkpoint pre-rt-policy` ready.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS Dual-Policy Configuration: Per-VRF L3VNI & Per-VNI L2VNI (Simulated evidence)',
        label: 'NX-OS Dual-Policy Configuration: Per-VRF L3VNI & Per-VRF L2VNI (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
vrf context TENANT-A
  vni 50001
  rd auto
  address-family ipv4 unicast
    route-target both auto
    route-target both auto evpn
    import map SHARED-SVC-IN
!
evpn
  vni 10010 l2
    rd auto
    route-target import auto
    route-target export auto`
      },
      {
        title: 'Inspecting Imported EVPN Routes in L2RIB vs VRF BGP Table (Simulated evidence)',
        label: 'Inspecting Imported EVPN Routes in L2RIB vs VRF BGP Table (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn vni-id 10010
show bgp vrf TENANT-A ipv4 unicast
show ip route vrf TENANT-A 10.10.10.5
show l2route evpn mac-ip all | include 10.10.10.5`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Leaf-2 without L2VNI `10010` shows `10.10.10.5/32` imported into `show bgp vrf TENANT-A ipv4 unicast` and `show ip route vrf TENANT-A` via `RT:65100:50001`, while `l2route` ignores the L2 MAC entry for non-local VLAN 10.',
    comparisonTable: {
      title: 'NX-OS EVPN Policy Blocks: `evpn -> vni <id> l2` vs `vrf context`',
      headers: ['Policy Parameter', 'L2VNI Context (`evpn -> vni <id> l2`)', 'L3VNI Context (`vrf context <name>`)'],
      rows: [
        ['EVPN Route Types Governed', 'Type 2 (MAC & MAC/IP L2), Type 3 (IMET)', 'Type 2 (host `/32` IP), Type 5 (IP Prefix)'],
        ['Target Control-Plane Table', 'L2RIB (`l2route`) -> VLAN MAC / NVE IMET', 'VRF BGP Table -> VRF RIB / FIB'],
        ['Required EVPN Keyword', 'None (`route-target import/export auto`)', '`evpn` (`route-target both auto evpn`)'],
        ['Local Leaf Requirement', 'Only needed where that L2 VLAN exists', 'Needed on all leaves hosting that tenant VRF'],
        ['Missing Config Symptom', 'BUM fails / remote MACs never learned', 'L2 works locally, inter-subnet routing fails']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Symmetric IRB host `/32` routes are visible in `show bgp l2vpn evpn` with two RTs, yet missing from `show ip route vrf <tenant>`',
        causes: [
          'Under `vrf context <tenant> -> address-family ipv4 unicast`, `route-target both auto evpn` was omitted (only `route-target both auto` was configured).',
          'The VRF L3VNI (`vni 50001`) or `interface vlan 500` (`ip forward`) is not active on the receiving leaf.'
        ],
        resolution: [
          'Add `route-target both auto evpn` (or explicit matching EVPN RTs) inside `vrf context <tenant>` -> `address-family ipv4 unicast`.',
          'Confirm `vni <l3vni>` is mapped under both `vrf context` and `interface nve1` with `associate-vrf`.'
        ]
      },
      {
        symptom: 'Host MAC learned on Leaf-1 appears in `show bgp l2vpn evpn` on Leaf-2, but Leaf-2 never programs it in `show mac address-table`',
        causes: [
          'VLAN/L2VNI is configured locally on Leaf-2, yet its `evpn -> vni <l2vni> l2` stanza is missing `route-target import` (or `evpn` block altogether).',
          'RT mismatch between Leaf-1 export RT and Leaf-2 import RT.'
        ],
        resolution: [
          'Inspect `show running-config section evpn` on Leaf-2 and add `vni <l2vni> l2` with `rd auto` and `route-target import/export`.',
          'Verify `show bgp l2vpn evpn vni-id <l2vni>` shows matching RT extended communities.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Dual-RT Import Across L2VNI and L3VNI Boundaries',
      objectives: [
        'Observe a single Type 2 MAC/IP route carrying both L2VNI and L3VNI Route Targets',
        'Verify selective import on a leaf that hosts the Tenant VRF without hosting the source VLAN'
      ],
      steps: [
        'Configure Leaf-1 with VLAN 10 (`L2VNI 10010`) and VRF `TENANT-A` (`L3VNI 50001`); configure Leaf-2 with VLAN 20 (`L2VNI 10020`) and VRF `TENANT-A` (`L3VNI 50001`), omitting VLAN 10 on Leaf-2.',
        'Trigger ARP for host `10.10.10.5` on Leaf-1 and inspect the exported Type 2 route on Leaf-2: verify both `RT:65100:10010` and `RT:65100:50001` appear.',
        'Confirm `10.10.10.5/32` appears in `show ip route vrf TENANT-A` on Leaf-2 while `0050.5689.1101` is absent from Leaf-2’s `show mac address-table`.'
      ]
    },
    interviewQA: [
      { q: 'Why does NX-OS require `evpn -> vni <id> l2` in addition to `vn-segment <id>` under the VLAN?', a: 'B1-B2: `vn-segment` maps the VLAN to a VXLAN ID in the data plane, while `evpn -> vni <id> l2` creates the BGP RD and Route Targets for the control plane. Senior Detail: Without the `evpn` VNI stanza, NX-OS has no RD or import/export RT for that L2VNI, so Type 2 MAC and Type 3 IMET routes are neither exported to BGP nor imported from remote peers.', difficulty: 'Foundation' },
      { q: 'How does a Type 2 MAC/IP route serve both L2 bridging and L3 routing across the fabric simultaneously?', a: 'B1-B2: NX-OS attaches two Route Targets and two VNI labels to the Type 2 route—one pair for L2 and one pair for L3. Senior Detail: When an SVI generates an ARP entry, BGP exports Type 2 carrying `[L2VNI, L3VNI]` plus `RT:<asn>:<L2VNI>` and `RT:<asn>:<L3VNI>`. Leaves stretching VLAN 10 import via the L2VNI RT; leaves hosting only other VLANs in the same VRF import the `/32` host IP via the L3VNI RT.', difficulty: 'Intermediate' },
      { q: 'What happens on a leaf if you configure `route-target both auto` in a VRF without the `evpn` suffix?', a: 'B1-B2: EVPN routes are ignored by the VRF because `route-target both auto` without `evpn` only applies to VPNv4/VPNv6, not L2VPN EVPN. Senior Detail: Under `vrf context`, NX-OS separates classic MPLS VPN RTs from EVPN RTs. Omitting `route-target both auto evpn` causes Type 2 `/32` host routes and Type 5 prefixes to sit un-imported in `show bgp l2vpn evpn` while `show ip route vrf` remains empty.', difficulty: 'Senior' },
      { q: 'How do you safely share a common firewall or DNS subnet between two tenant VRFs using EVPN RTs without leaking all tenant routes?', a: 'B1-B2: Use explicit Route Targets combined with an inbound `import map` on each VRF so only specific allowed prefixes are imported. Senior Detail: Configure dedicated import/export RTs for the shared services VRF and attach an `import map` under `vrf context <tenant> -> address-family ipv4 unicast` matching only the exact shared-services prefix-list (never raw `route-target import` alone), ensuring non-shared tenant subnets remain strictly isolated.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn },
      { label: 'RFC 7432: BGP MPLS-Based Ethernet VPN', url: REFS.rfc7432 }
    ]
  });

  // =========================================================================
  // 6. evpn5d2b-cp-ibgp-spine-rr
  // =========================================================================
  addTopic(cisco, CAT, SUB_CP, {
    id: 'evpn5d2b-cp-ibgp-spine-rr',
    title: 'iBGP EVPN Spine Route Reflectors: retain route-target all & send-community extended',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master why Spine switches acting as pure iBGP EVPN Route Reflectors drop every EVPN route by default unless retain route-target all is configured, and verify RR reflection attributes.',
    tags: ['Route Reflector', 'iBGP EVPN', 'retain route-target all', 'send-community extended', 'Spine'],
    overview: 'In a Spine-Leaf Clos fabric running iBGP EVPN, **Spine switches act solely as stateless IP underlay routers and BGP Route Reflectors (RRs)**—they do **not** terminate VXLAN tunnels (`no interface nve1`) and hold **zero tenant VRFs or L2VNIs**. Because BGP’s **Automatic Route Filtering (RFC 4684 / RFC 4364)** discards any VPN/EVPN update whose Route Targets do not match at least one locally configured VRF or L2VNI import list, an un-tuned Spine RR silently drops **100% of incoming EVPN routes**! Adding `retain route-target all` under `address-family l2vpn evpn` on the Spine RR disables this default filter, while `route-reflector-client` and `send-community extended` ensure reflected updates carry all RTs, Router MACs, and ENCAP:8 intact.',
    keyConcepts: [
      { term: 'Default RT Filtering on BGP Speakers Without Local VRFs', detail: 'A BGP speaker only retains received EVPN/VPN routes if a local VRF or L2VNI explicitly imports the route’s RT—or if the speaker is configured with `retain route-target all` (or receives RT-Constraint AFI 1 / SAFI 132). Spines have no tenant VNIs, so `retain route-target all` is mandatory.' },
      { term: 'Spine RR `route-reflector-client` & `send-community extended`', detail: 'Under `router bgp <asn> -> neighbor <leaf> -> address-family l2vpn evpn`, the Spine configures `route-reflector-client` and `send-community extended` (or `both`). Even though iBGP normally preserves Next-Hop and communities, NX-OS requires explicit `send-community extended` on EVPN neighbors to transmit Extended Communities.' },
      { term: 'Pure Control-Plane Role of iBGP Spines', detail: 'In iBGP EVPN, Spine RRs never modify `NEXT_HOP`, `Router MAC`, or `ENCAP:8`. They simply prepend `ORIGINATOR_ID` and append their `CLUSTER_ID` into `CLUSTER_LIST`, reflecting Leaf-1’s NLRI directly to Leaf-2..N so data-plane VXLAN traffic flows Leaf-to-Leaf over ECMP.' }
    ],
    architectureDetails: [
      { term: 'Peer-Template Scaling on Spine RRs', title: 'Peer-Template Scaling on Spine RRs', detail: 'Production Spines use a `template peer EVPN-LEAF-CLIENTS` containing `remote-as <asn>`, `update-source loopback0`, and `address-family l2vpn evpn` with `send-community extended` and `route-reflector-client`. Adding a new leaf requires just one `inherit peer EVPN-LEAF-CLIENTS` line, eliminating per-neighbor omission errors.' },
      { term: 'Why Spines Should NOT Hold `interface nve1` or `set next-hop-self`', title: 'Why Spines Should NOT Hold `interface nve1` or `set next-hop-self`', detail: 'Never enable `next-hop-self` on a Spine RR for `l2vpn evpn`. Rewriting Next-Hop to the Spine’s loopback forces VTEPs to encapsulate VXLAN frames toward the Spine—which either lacks NVE/VNI state (blackhole) or breaks scale by turning lean Spines into VTEPs.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Forgetting `retain route-target all` on a Spine RR produces zero syslog errors while `show bgp l2vpn evpn summary` displays `Established` sessions with `PfxRcd = 0`—an entire fabric fails to learn remote MACs or prefixes.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before modifying RR templates on a live Spine, verify dual-RR redundancy so Leaf switches keep full EVPN reachability via Spine-2 while Spine-1 is updated, snapshot `checkpoint pre-rr-edit`, and verify prefix counts recover before touching Spine-2.' },
          'Rollback: Restore prior BGP L2VPN EVPN Route-Reflector neighbor template or route-reflector-client configuration via NX-OS rollback-patch without resetting unrelated IPv4 underlay peers.'
        ],
    cliConfigs: [
      {
        title: 'Spine iBGP EVPN Route Reflector Configuration with Peer Template (Simulated evidence)',
        label: 'Spine iBGP EVPN Route Reflector Configuration with Peer Template (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
feature bgp
nv overlay evpn
!
router bgp 65100
  router-id 10.255.0.101
  address-family l2vpn evpn
    retain route-target all
  template peer EVPN-LEAF-CLIENTS
    remote-as 65100
    update-source loopback0
    address-family l2vpn evpn
      send-community extended
      route-reflector-client
  neighbor 10.255.0.11
    inherit peer EVPN-LEAF-CLIENTS
  neighbor 10.255.0.12
    inherit peer EVPN-LEAF-CLIENTS`
      },
      {
        title: 'Verifying Spine RR Retention, Reflection & Client Attributes (Simulated evidence)',
        label: 'Verifying Spine RR Retention, Reflection & Client Attributes (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn summary
show bgp l2vpn evpn neighbors 10.255.0.11 | egrep "Route-Reflector|Extended community|Prefixes"
show bgp l2vpn evpn
! Confirm Spine stores routes despite having zero local VRFs or L2VNIs`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary` on the Spine RR displays non-zero `PfxRcd` counts for every connected Leaf client, and `show bgp l2vpn evpn` lists all fabric Type 2/3/5 NLRIs with untouched Leaf VTEP Next-Hops and Extended Communities.',
    comparisonTable: {
      title: 'Spine RR Mandatory vs Forbidden Knobs in iBGP EVPN',
      headers: ['Configuration Knob', 'Status on Spine RR', 'Reason / Behavioral Impact'],
      rows: [
        ['`retain route-target all` (AF l2vpn evpn)', 'Mandatory', 'Prevents Spine without local VRFs from discarding all EVPN updates'],
        ['`send-community extended` (per-neighbor AF)', 'Mandatory', 'Preserves RT, ENCAP:8, Router MAC, and MAC Mobility across reflection'],
        ['`route-reflector-client` (per-neighbor AF)', 'Mandatory', 'Overrides iBGP split-horizon so Leaf-1 updates reflect to Leaf-2..N'],
        ['`next-hop-self`', 'Forbidden', 'Would falsely point VXLAN tunnels at the non-VTEP Spine'],
        ['`interface nve1` / tenant VRFs', 'Not used on lean Spine', 'Keeps Spine failure domain minimal and stateless for overlay']
      ]
    },
    troubleshooting: [
      {
        symptom: 'All Leaf-to-Spine iBGP EVPN sessions are `Established`, yet Spine `show bgp l2vpn evpn` is completely empty (`PfxRcd = 0`)',
        causes: [
          '`retain route-target all` is missing under `router bgp <asn> -> address-family l2vpn evpn` on the Spine RR.',
          'All leaves forgot `send-community extended` so incoming updates lack Route Targets.'
        ],
        resolution: [
          'Add `retain route-target all` under `address-family l2vpn evpn` on every Spine RR and trigger `clear bgp l2vpn evpn * soft in`.',
          'Verify `send-community extended` is present on both Leaf neighbors and Spine RR templates.'
        ]
      },
      {
        symptom: 'Spine RR receives EVPN routes from Leaf-1 (`PfxRcd > 0`), yet Leaf-2 receives nothing from the Spine RR',
        causes: [
          '`route-reflector-client` is missing on Leaf-1 or Leaf-2 under `address-family l2vpn evpn` on the Spine.',
          '`send-community extended` was omitted on the Spine’s outbound neighbor/template toward Leaf-2.'
        ],
        resolution: [
          'Check `show bgp l2vpn evpn neighbors <leaf-ip>` on the Spine to verify `Route-Reflector Client` is active for `L2VPN EVPN`.',
          'Apply `route-reflector-client` and `send-community extended` uniformly via a shared `template peer`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Spine Route Reflector Failure & Recovery (retain route-target all)',
      objectives: [
        'Observe silent route discard on a VRF-less Spine RR when `retain route-target all` is absent',
        'Verify proper reflection attributes (`Originator`, `Cluster list`, preserved Next-Hop) once enabled'
      ],
      steps: [
        'Configure Spine-1 as an iBGP RR with `route-reflector-client` and `send-community extended`, intentionally omitting `retain route-target all`.',
        'Confirm `show bgp l2vpn evpn summary` shows `Established` sessions with `0` prefixes received on Spine-1.',
        'Add `retain route-target all` under `address-family l2vpn evpn`, run `clear bgp l2vpn evpn * soft in`, and verify Leaf-1 routes now reflect to Leaf-2 with Leaf-1’s Loopback as Next-Hop.'
      ]
    },
    interviewQA: [
      { q: 'Why does a Spine iBGP Route Reflector drop all EVPN routes unless `retain route-target all` is configured?', a: 'B1-B2: Because Spines do not configure tenant VRFs or L2VNIs, BGP assumes it has no use for those Route Targets and discards them. Senior Detail: Per RFC 4364 automatic route filtering, a BGP speaker drops incoming VPN/EVPN routes whose RT does not match any locally configured import RT. Since lean Spines hold no tenant VRFs/L2VNIs, `retain route-target all` disables that filter so the RR accepts and reflects every tenant’s EVPN NLRI.', difficulty: 'Foundation' },
      { q: 'Why must `send-community extended` be configured on BOTH the Leaf and the Spine RR for EVPN?', a: 'B1-B2: NX-OS does not send Extended Communities by default, and EVPN breaks if RTs or Encapsulation attributes are missing at either hop. Senior Detail: If a Leaf omits `send-community extended`, the Spine receives routes stripped of RT, ENCAP:8, and Router MAC. If the Spine RR omits it, the Spine strips those communities when reflecting to remote leaves—so both sides of every iBGP EVPN session require it.', difficulty: 'Intermediate' },
      { q: 'Why should a Spine Route Reflector never run `next-hop-self` on `address-family l2vpn evpn`?', a: 'B1-B2: Rewriting the Next-Hop to the Spine makes leaves try to send VXLAN traffic to the Spine instead of directly to the remote leaf VTEP. Senior Detail: In EVPN, the BGP Next-Hop equals the VXLAN outer destination IP. Pure Spines are stateless IP underlay routers without NVE VTEP termination; setting `next-hop-self` redirects VXLAN tunnels into a non-existent VTEP and breaks end-to-end forwarding.', difficulty: 'Senior' },
      { q: 'How can an engineer verify in seconds on a Spine RR whether `PfxRcd = 0` is caused by missing `retain route-target all` vs missing `send-community extended` on the Leaf?', a: 'B1-B2: Check `show bgp l2vpn evpn neighbors <leaf>` capabilities and run a `debug bgp updates` or check the Leaf’s advertised routes (`show bgp l2vpn evpn neighbors <spine> advertised-routes`). Senior Detail: On the Leaf, `show bgp l2vpn evpn neighbors <spine> advertised-routes` shows what the Leaf actually sends (revealing if `RT`/`ENCAP:8` are present). If the Leaf advertises full Extended Communities and the Spine still holds 0 prefixes with no local VRFs, `retain route-target all` is missing on the Spine.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 4456: BGP Route Reflection', url: REFS.rfc4456 },
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn }
    ]
  });

  // =========================================================================
  // 7. evpn5d2b-cp-rr-redundancy-cluster
  // =========================================================================
  addTopic(cisco, CAT, SUB_CP, {
    id: 'evpn5d2b-cp-rr-redundancy-cluster',
    title: 'Route Reflector Redundancy: Multiple Spine RRs, Cluster-ID & ECMP Preservation',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Design fault-tolerant multi-Spine Route Reflector topologies with distinct vs shared Cluster-IDs, understand RFC 4456 loop prevention, and preserve multi-path VTEP ECMP across diverse RRs.',
    tags: ['Cluster-ID', 'Originator-ID', 'Route Reflector', 'RFC 4456', 'ECMP', 'Redundancy'],
    overview: 'Single Spine Route Reflectors are a control-plane single point of failure; enterprise Clos fabrics deploy **2 or 4 Spine RRs** in parallel, with every Leaf peering to at least two (often all) Spine RRs. Under **RFC 4456**, RRs use two non-transitive loop-prevention attributes: `ORIGINATOR_ID` (the BGP Router-ID of the originating client, e.g. Leaf-1) and `CLUSTER_LIST` (a list of `CLUSTER_ID`s traversed). The critical architectural decision in EVPN fabrics is whether Spine RRs use **distinct Cluster-IDs** (the NX-OS default, equal to each Spine’s `router-id`) or a **shared Cluster-ID**—and how that choice interacts with Spine-to-Spine peering, control-plane memory, and VTEP ECMP.',
    keyConcepts: [
      { term: 'RFC 4456 Loop Prevention (`ORIGINATOR_ID` & `CLUSTER_LIST`)', detail: 'When Spine-1 reflects a route from Leaf-1, it sets `ORIGINATOR_ID = Leaf-1 RID` and prepends its `CLUSTER_ID` to `CLUSTER_LIST`. If Leaf-1 receives a reflected route carrying its own `router-id` in `ORIGINATOR_ID`, it discards it. If a Spine RR receives an update containing its **own `CLUSTER_ID`** in `CLUSTER_LIST`, it discards it.' },
      { term: 'Distinct Cluster-IDs (Default) vs Shared Cluster-ID', detail: 'In a symmetric Spine-Leaf fabric where Spines do **not** peer with each other in EVPN (no Spine-to-Spine iBGP), distinct Cluster-IDs let each Leaf learn redundant copies from Spine-1 and Spine-2. If Spines **do** peer with each other (hierarchical or partially connected RRs), a **shared `bgp cluster-id`** saves memory by dropping redundant cross-RR copies—but **never** use a shared Cluster-ID if any Leaf peers with only Spine-1 and another Leaf peers with only Spine-2!' },
      { term: 'Why Unique Per-VTEP RDs Preserve ECMP Across RRs', detail: 'Because Leaf-A and Leaf-B use `rd auto` (distinct RDs), Spine-1 and Spine-2 both receive and reflect **both** NLRI keys cleanly. On receiving Leaf-C, both Spine-1 and Spine-2 deliver identical copies of Leaf-A’s NLRI and Leaf-B’s NLRI—Leaf-C runs bestpath per RD (picking Spine-1 or Spine-2 copy) and installs both Leaf-A and Leaf-B into VRF/L2RIB ECMP.' }
    ],
    architectureDetails: [
      { term: 'Spine-to-Spine EVPN Peering Decision', title: 'Spine-to-Spine EVPN Peering Decision', detail: 'In standard 2-tier Clos fabrics where **every Leaf connects to every Spine RR**, Spines do **not** need a Spine-to-Spine iBGP mesh. Adding a Spine-to-Spine mesh with distinct Cluster-IDs doubles reflected route memory (`N` copies per Spine). Only peer RRs together if Leaves split across Spine pods (partial mesh), in which case distinct Cluster-IDs are mandatory so Pod-1 routes cross to Pod-2.' },
      { term: 'iBGP `maximum-paths` & `bgp additional-paths`', title: 'iBGP `maximum-paths` & `bgp additional-paths`', detail: 'For Type 5 prefixes originated with an identical RD (rare outside static shared-RD designs or external border routers), a Spine RR reflects only one bestpath unless `additional-paths` is enabled. With NX-OS `rd auto` (unique RD per VTEP/Border), every VTEP’s Type 5 or Type 2 route is a unique NLRI, and `maximum-paths ibgp <N>` on the receiving Leaf installs all VTEPs into hardware ECMP.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never assign a **shared `bgp cluster-id`** to Spine-1 and Spine-2 if they peer with each other to bridge leaves that are not dual-homed to both RRs—each Spine will drop updates carrying the shared Cluster-ID, creating permanent control-plane partitioning.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Modify `bgp cluster-id` on only one Spine RR at a time while Leaves remain converged on the standby Spine RR, snapshot `checkpoint pre-cluster-id`, and verify `show bgp l2vpn evpn` route counts on all Leaves before proceeding.' },
          'Rollback: Remove the staged Route-Reflector cluster-id change and re-verify redundant spine reflection tables and unchanged EVPN path selection before proceeding.'
        ],
    cliConfigs: [
      {
        title: 'Redundant Multi-Spine RR Design with Explicit Cluster-ID & Leaf Multi-RR Peering (Simulated evidence)',
        label: 'Redundant Multi-Spine RR Design with Explicit Cluster-ID & Leaf Multi-RR Peering (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Spine-1 (RR1) - distinct default cluster-id = router-id 10.255.0.101
router bgp 65100
  router-id 10.255.0.101
  address-family l2vpn evpn
    retain route-target all
!
! Leaf-1 peers with both Spine-1 and Spine-2 RRs; enables iBGP ECMP
router bgp 65100
  router-id 10.255.0.11
  template peer EVPN-SPINE-RR
    remote-as 65100
    update-source loopback0
    address-family l2vpn evpn
      send-community extended
  neighbor 10.255.0.101
    inherit peer EVPN-SPINE-RR
  neighbor 10.255.0.102
    inherit peer EVPN-SPINE-RR`
      },
      {
        title: 'Inspecting Originator-ID, Cluster-List & Multiple RR Paths on a Leaf (Simulated evidence)',
        label: 'Inspecting Originator-ID, Cluster-List & Multiple RR Paths on a Leaf (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn 10.10.10.5
! Verify two paths received for the same remote RD (one via RR 10.255.0.101, one via RR 10.255.0.102):
!   Originator: 10.255.0.12, Cluster list: 10.255.0.101
!   Originator: 10.255.0.12, Cluster list: 10.255.0.102
show bgp vrf TENANT-A ipv4 unicast 10.10.10.0/24`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.10.5` on Leaf-1 shows two redundant BGP paths for Leaf-2’s NLRI—one carrying `Cluster list: 10.255.0.101` and one carrying `Cluster list: 10.255.0.102`, both listing `Originator: 10.255.0.12`—so losing either Spine RR leaves forwarding untouched.',
    comparisonTable: {
      title: 'Spine RR Cluster-ID Topologies in NX-OS EVPN',
      headers: ['Design Choice', 'Spine-to-Spine EVPN Peering', 'Cluster-ID Setting', 'Trade-Off / Safety Rule'],
      rows: [
        ['Full-Mesh Leaf-to-RR (Standard)', 'None required', 'Distinct (default = RID)', 'Zero RR-to-RR loops; 1 copy per RR on each Leaf'],
        ['Full-Mesh Leaf-to-RR + Shared Cluster', 'Optional (peer-to-peer)', 'Shared (`bgp cluster-id X`)', 'Risky if any Leaf loses 1 RR link; drops cross-RR updates'],
        ['Pod-Split / Hierarchical RR', 'Required between RRs', 'Distinct per RR / pod', 'Mandatory distinct Cluster-IDs so routes traverse RRs'],
        ['4-Spine Fabric (2 Active RRs + 2 Non-RR)', 'None', 'Distinct on the 2 RRs', 'Reduces BGP session count & memory on Leaves by 50%']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Leaf-3 loses all routes from Leaf-1 during Spine-1 maintenance even though Spine-2 is healthy and Leaf-3 peers with Spine-2',
        causes: [
          'Leaf-1 was missing a BGP peering to Spine-2 (only peered with Spine-1), and Spine-1/Spine-2 shared the same `bgp cluster-id` while peered to each other.',
          'Because of the shared Cluster-ID, Spine-2 rejected Leaf-1 routes reflected via Spine-1.'
        ],
        resolution: [
          'Remove the shared `bgp cluster-id` (revert to distinct default `router-id` Cluster-IDs) and ensure every Leaf peers directly with **all** Spine RRs.',
          'Verify `show bgp l2vpn evpn summary` on every Leaf shows `Established` to both `10.255.0.101` and `10.255.0.102`.'
        ]
      },
      {
        symptom: 'BGP memory spikes on Spine RRs and Leaves due to excessive duplicate path copies across 4 Spines',
        causes: [
          'All 4 Spines were configured as RRs **and** meshed with each other using distinct Cluster-IDs, multiplying reflected paths unnecessarily.',
          'Every Leaf receives `4x` copies of every EVPN prefix.'
        ],
        resolution: [
          'Remove unnecessary Spine-to-Spine EVPN peerings when every Leaf already peers directly with the Spine RRs.',
          'In 4-Spine or 8-Spine topologies, designate 2 (or 3) Spines as EVPN Route Reflectors and keep the remaining Spines underlay-only.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating Multi-RR Redundancy and Cluster-ID Loop Prevention',
      objectives: [
        'Inspect `Originator-ID` and `Cluster list` across dual Spine RRs',
        'Verify zero data-plane or control-plane interruption when one Spine RR shuts down'
      ],
      steps: [
        'Peer Leaf-1 and Leaf-2 with both Spine-1 (`RID 10.255.0.101`) and Spine-2 (`RID 10.255.0.102`) without Spine-to-Spine EVPN peering.',
        'Inspect a remote Type 2 route on Leaf-1 (`show bgp l2vpn evpn <ip>`) and confirm two identical NLRIs arrive from the two distinct Cluster-IDs.',
        'Shut down BGP on Spine-1 (`shutdown` under `router bgp`) and confirm Leaf-1 immediately uses the remaining Spine-2 path without flushing L2RIB or VRF FIB.'
      ]
    },
    interviewQA: [
      { q: 'How do `ORIGINATOR_ID` and `CLUSTER_LIST` prevent BGP routing loops in a multi-Route-Reflector EVPN fabric?', a: 'B1-B2: Every RR stamps the originating leaf’s Router-ID and its own Cluster-ID on reflected routes so any router seeing its own ID drops the loop. Senior Detail: Per RFC 4456, the first RR sets `ORIGINATOR_ID` to the advertising client’s `router-id` and prepends its `CLUSTER_ID` to `CLUSTER_LIST`. If a Leaf receives its own `ORIGINATOR_ID`, or an RR sees its own `CLUSTER_ID` anywhere in `CLUSTER_LIST`, the update is silently discarded.', difficulty: 'Foundation' },
      { q: 'In a 4-Spine Clos fabric, should all 4 Spines be BGP EVPN Route Reflectors?', a: 'B1-B2: Usually no—2 or 3 Spine RRs provide full redundancy while keeping BGP memory and session counts lower on every leaf. Senior Detail: All 4 Spines participate equally in underlay ECMP forwarding, because EVPN control-plane sessions do not carry data traffic. Running EVPN RRs on 2 (or 3 for N+2 resilience) Spines halves BGP session count and duplicate update processing on every Leaf compared to 4 RRs.', difficulty: 'Intermediate' },
      { q: 'When is configuring a shared `bgp cluster-id` across two Spine RRs dangerous in an EVPN fabric?', a: 'B1-B2: It is dangerous whenever any leaf connects to only one RR, because the second RR will drop routes forwarded between RRs. Senior Detail: If Leaf-A only peers with RR1 and Leaf-B only peers with RR2 (whether by design or during a link failure), RR1 and RR2 must exchange routes over an RR-to-RR iBGP link. With a shared Cluster-ID, RR2 sees the shared ID in `CLUSTER_LIST` and drops RR1’s routes—partitioning the fabric.', difficulty: 'Senior' },
      { q: 'How do dual-homed vPC leaves maintain active-active ECMP across two Spine RRs without `bgp additional-paths`?', a: 'B1-B2: Because each vPC leaf uses `rd auto`, each leaf generates a different RD so the Spine RRs reflect both routes as separate entries. Senior Detail: BGP `additional-paths` is only needed when multiple paths share the **exact same NLRI** (identical RD). With NX-OS `rd auto` (`RID:VNI`), vPC Leaf-1 and Leaf-2 produce two distinct NLRIs on both Spine-1 and Spine-2; receiving leaves install both into VRF `maximum-paths` or L2RIB ECMP.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 4456: BGP Route Reflection (Originator & Cluster List)', url: REFS.rfc4456 },
      { label: 'Cisco NX-OS 10.4(x) VXLAN BGP EVPN Overview', url: REFS.nxVxlanOverview }
    ]
  });

  // =========================================================================
  // 8. evpn5d2b-cp-ebgp-evpn-designs
  // =========================================================================
  addTopic(cisco, CAT, SUB_CP, {
    id: 'evpn5d2b-cp-ebgp-evpn-designs',
    title: 'eBGP EVPN Designs: Shared-AS vs Unique-AS, next-hop-unchanged & AS-Path Loop Caveats',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Compare iBGP vs eBGP EVPN overlay architectures on NX-OS, mastering the mandatory eBGP Spine knobs: retain route-target all, next-hop-unchanged, and disable-peer-as-check / allowas-in caveats.',
    tags: ['eBGP EVPN', 'next-hop-unchanged', 'disable-peer-as-check', 'allowas-in', 'AS-Path', 'NX-OS'],
    overview: 'Large web-scale and multi-pod fabrics often run **eBGP** for both underlay and overlay—either with **unique ASNs per Leaf** (and a shared Spine ASN) or **shared Leaf ASNs** (e.g., Leaf AS `65100`, Spine AS `65200`). Unlike iBGP, eBGP **rewrites the BGP Next-Hop to itself by default**, **prepends its own ASN to `AS_PATH`**, and **rejects routes whose `AS_PATH` already contains its local ASN**. Consequently, an eBGP Spine acting as a pure EVPN transit node breaks VXLAN forwarding unless you configure **three critical mechanisms**: `retain route-target all` on the Spine, `next-hop-unchanged` on the Spine’s outbound EVPN neighbor policy (so VXLAN Next-Hop remains the source Leaf VTEP), and explicit **AS-path loop handling** (`disable-peer-as-check` on Spine or `allowas-in` on Leaves when Leaves share one ASN) plus explicit non-`auto` Route Targets when Leaves have unique ASNs!',
    keyConcepts: [
      { term: 'Mandatory `next-hop-unchanged` on eBGP Spines', detail: 'Standard eBGP sets `NEXT_HOP` to the Spine’s peering IP on every outbound UPDATE. For EVPN VXLAN, that points every leaf’s VXLAN tunnel at the Spine instead of the remote Leaf VTEP (and mismatches the egress Leaf’s `Router MAC`!). Configuring `next-hop-unchanged` under `address-family l2vpn evpn` on the Spine keeps the source Leaf’s loopback IP intact.' },
      { term: 'Shared Leaf-AS (AS 65100 Leaves / AS 65200 Spines) Caveat', detail: 'When all Leaves share `AS 65100`, an update from Leaf-1 passes through Spine (`AS 65200`) to Leaf-2 with `AS_PATH = [65200, 65100]`. Two protections fire: (1) Spine blocks sending to `65100` if `disable-peer-as-check` is missing (in some NX-OS checks), and (2) Leaf-2 **drops** the update because its own AS `65100` is in `AS_PATH`—requiring `allowas-in` on Leaves!' },
      { term: 'Unique Leaf-AS (Leaf-1 AS 65101, Leaf-2 AS 65102) Caveat', detail: 'Unique Leaf ASNs eliminate `AS_PATH` self-loops naturally (no `allowas-in` needed), **but** break `route-target both auto` because `auto` embeds the Leaf’s local ASN (`65101:10010` != `65102:10010`). Unique-AS eBGP fabrics **must** hardcode matching explicit RTs (e.g., `65000:10010`) or use `route-map` normalization.' }
    ],
    architectureDetails: [
      { term: 'eBGP `ebgp-multihop` on Loopback Overlay Sessions', title: 'eBGP `ebgp-multihop` on Loopback Overlay Sessions', detail: 'When underlay eBGP runs on physical `/30` or `/31` links and overlay eBGP EVPN runs between Loopback0s, the overlay session requires `update-source loopback0` and `ebgp-multihop 2` (or higher in 5-stage Clos). Alternatively, if overlay eBGP peers over directly connected `/31` links, `ebgp-multihop` is avoided—at the cost of losing session survival on single-link failure.' },
      { term: 'eBGP Path-Hunting & `allowas-in` Loop Guard', title: 'eBGP Path-Hunting & `allowas-in` Loop Guard', detail: 'Enabling `allowas-in` on Leaves weakens BGP’s primary AS-path loop check. Never combine `allowas-in` with unrestricted Spine-to-Spine EVPN peering or multi-site DCI without explicit AS-path filters or SoO/Route-Tag protections; otherwise an external route can bounce infinitely across pods.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Forgetting `next-hop-unchanged` on an eBGP EVPN Spine breaks every single VXLAN tunnel across the fabric even though `show bgp l2vpn evpn` looks populated—every route points to the Spine’s IP, which has no `interface nve1` or matching `Router MAC`.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Test eBGP EVPN policy changes on a canary Leaf/Spine pair first, verify `show bgp l2vpn evpn` Next-Hops match remote Leaf Loopbacks (`10.255.0.11`, `10.255.0.12`), and preserve `checkpoint pre-ebgp-evpn` for instant `rollback running-config checkpoint pre-ebgp-evpn`.' }
    ],
    cliConfigs: [
      {
        title: 'eBGP EVPN Spine Configuration (Shared Spine AS 65200, Unique Leaf ASNs) (Simulated evidence)',
        label: 'eBGP EVPN Spine Configuration (Shared Spine AS 65200, Unique Leaf ASNs) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
feature bgp
nv overlay evpn
!
router bgp 65200
  router-id 10.255.0.101
  address-family l2vpn evpn
    retain route-target all
  neighbor 10.255.0.11
    remote-as 65101
    update-source loopback0
    ebgp-multihop 2
    address-family l2vpn evpn
      send-community extended
      next-hop-unchanged
  neighbor 10.255.0.12
    remote-as 65102
    update-source loopback0
    ebgp-multihop 2
    address-family l2vpn evpn
      send-community extended
      next-hop-unchanged`
      },
      {
        title: 'Unique-AS Leaf Explicit RT & Shared-AS Leaf allowas-in Comparison (Simulated evidence)',
        label: 'Unique-AS Leaf Explicit RT & Shared-AS Leaf allowas-in Comparison (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Option A: Unique Leaf AS (65101) -> Must use explicit shared RT (NOT auto!)
evpn
  vni 10010 l2
    rd auto
    route-target import 65000:10010
    route-target export 65000:10010
!
! Option B: Shared Leaf AS (65100) -> Requires allowas-in on Leaf + disable-peer-as-check on Spine
router bgp 65100
  neighbor 10.255.0.101
    remote-as 65200
    update-source loopback0
    ebgp-multihop 2
    address-family l2vpn evpn
      send-community extended
      allowas-in 1`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn` on Leaf-2 (`AS 65102`) displays Leaf-1’s (`AS 65101`) routes with `Next-Hop 10.255.0.11` (NOT `10.255.0.101`) and `RT:65000:10010`, installing directly into `l2route` and VRF FIB.',
    comparisonTable: {
      title: 'EVPN Overlay Control-Plane Models: iBGP RR vs eBGP Shared-AS vs eBGP Unique-AS',
      headers: ['Design Property', 'iBGP EVPN (Spine RR)', 'eBGP Shared-Leaf-AS', 'eBGP Unique-Leaf-AS'],
      rows: [
        ['Leaf ASN Layout', 'Single fabric ASN (e.g. 65100)', 'Leaves=65100, Spines=65200', 'Unique ASN per Leaf, Spines=65200'],
        ['Spine Next-Hop Rule', 'Preserved by default', 'Must set `next-hop-unchanged`', 'Must set `next-hop-unchanged`'],
        ['Spine RT Retention', '`retain route-target all`', '`retain route-target all`', '`retain route-target all`'],
        ['AS-Path Loop Override', 'Not applicable (iBGP)', 'Mandatory `allowas-in` (+ `disable-peer-as-check`)', 'Not needed (unique ASNs)'],
        ['`route-target auto` Support', 'Works natively (`ASN:VNI`)', 'Works across Leaves (same ASN)', 'Breaks! Must use explicit shared RT']
      ]
    },
    troubleshooting: [
      {
        symptom: 'eBGP EVPN routes arrive at remote Leaf with the Spine’s Loopback as BGP Next-Hop, causing total VXLAN blackholing',
        causes: [
          'Spine eBGP neighbor under `address-family l2vpn evpn` is missing `next-hop-unchanged`.',
          'Outbound route-map on Spine explicitly set `ip next-hop self` or `peer-address`.'
        ],
        resolution: [
          'Configure `next-hop-unchanged` under `address-family l2vpn evpn` on all Spine eBGP neighbor stanzas/templates.',
          'Run `clear bgp l2vpn evpn * soft out` on the Spine and confirm `Next-Hop` reverts to Leaf NVE Loopbacks.'
        ]
      },
      {
        symptom: 'In a Shared-Leaf-AS eBGP fabric, Spine shows `PfxRcd > 0` from Leaf-1, yet Leaf-2 receives 0 routes from Spine',
        causes: [
          'Spine suppresses outbound advertisement to `AS 65100` without `disable-peer-as-check`, or Leaf-2 rejects the update due to its own ASN `65100` appearing in `AS_PATH`.',
          '`send-community extended` was omitted on Spine-to-Leaf eBGP session.'
        ],
        resolution: [
          'Configure `disable-peer-as-check` on the Spine EVPN neighbor AF and `allowas-in 1` on the Leaf EVPN neighbor AF.',
          'Confirm `show bgp l2vpn evpn neighbors <ip> advertised-routes` on the Spine lists updates toward Leaf-2.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Building an eBGP EVPN Overlay and Verifying `next-hop-unchanged`',
      objectives: [
        'Compare Unique-AS eBGP (explicit RTs) against iBGP RR behavior',
        'Observe and fix eBGP default Next-Hop rewriting on a Spine switch'
      ],
      steps: [
        'Configure Spine-1 in AS `65200`, Leaf-1 in AS `65101`, and Leaf-2 in AS `65102` with `ebgp-multihop 2` on Loopback0s and `retain route-target all` on Spine-1.',
        'Configure explicit `route-target both 65000:10010` on both Leaves; inspect Leaf-2 before adding `next-hop-unchanged` and verify why Next-Hop `10.255.0.101` fails VXLAN reachability.',
        'Add `next-hop-unchanged` on Spine-1, refresh BGP, and confirm Leaf-2 installs Leaf-1’s MAC/IP with Next-Hop `10.255.0.11`.'
      ]
    },
    interviewQA: [
      { q: 'Why does standard eBGP break VXLAN EVPN on a Spine unless `next-hop-unchanged` is configured?', a: 'B1-B2: Standard eBGP changes the BGP Next-Hop to the Spine’s own IP address, which causes leaves to send VXLAN traffic to the Spine instead of the remote leaf VTEP. Senior Detail: In EVPN, the BGP Next-Hop defines the outer VXLAN destination VTEP IP, while the `Router MAC` Extended Community belongs to the originating leaf. Without `next-hop-unchanged` on the eBGP Spine, leaves encapsulate packets toward a Spine that neither hosts `interface nve1` nor owns that Router MAC.', difficulty: 'Foundation' },
      { q: 'Why do unique-AS eBGP fabrics break `route-target both auto` in NX-OS?', a: 'B1-B2: `route-target auto` builds the Route Target using the local switch’s BGP ASN, so leaves in different ASNs generate mismatched RTs. Senior Detail: Leaf-1 in AS `65101` derives `RT:65101:10010`, while Leaf-2 in AS `65102` derives `RT:65102:10010`. Because RT matching requires exact equality, leaves discard each other’s updates in BGP—requiring explicit fabric-wide RTs like `65000:10010`.', difficulty: 'Intermediate' },
      { q: 'What two BGP knobs are required when all Leaves share one eBGP ASN (`65100`) and Spines share another (`65200`)?', a: 'B1-B2: The Spine needs `disable-peer-as-check`, and the Leaves need `allowas-in` so they accept routes containing their own ASN. Senior Detail: Because every update from Leaf-1 enters AS `65200` with `65100` in its `AS_PATH`, the Spine can suppress sending to another `AS 65100` peer unless `disable-peer-as-check` is set, and receiving Leaves drop their own ASN by default unless `allowas-in 1` is configured under `address-family l2vpn evpn`.', difficulty: 'Senior' },
      { q: 'When comparing iBGP EVPN over OSPF/IS-IS vs eBGP EVPN over eBGP underlay, what operational trade-off drives large enterprises to choose iBGP vs eBGP?', a: 'B1-B2: iBGP EVPN keeps `auto` RTs, zero `allowas-in`, and clean Spine RRs, whereas eBGP EVPN appeals to teams standardizing on one protocol (BGP) across underlay and overlay. Senior Detail: iBGP EVPN over OSPF/IS-IS avoids explicit RT management (`auto` works cleanly), avoids `next-hop-unchanged` and `allowas-in` traps, and isolates underlay fast-reroute from overlay sessions. eBGP EVPN eliminates IGP licensing/state completely, at the cost of explicit RT templates (unique-AS) or `allowas-in` loop-control discipline (shared-AS).', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn },
      { label: 'RFC 7938: Use of BGP for Routing in Large-Scale Data Centers', url: 'https://www.rfc-editor.org/rfc/rfc7938' }
    ]
  });

  // =========================================================================
  // 9. evpn5d2b-cp-underlay-vs-overlay-bgp
  // =========================================================================
  addTopic(cisco, CAT, SUB_CP, {
    id: 'evpn5d2b-cp-underlay-vs-overlay-bgp',
    title: 'Underlay vs Overlay BGP Decoupling: Loopback Peering, Single-Failure Resilience & ECMP',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Understand why EVPN overlay BGP sessions MUST source from Loopback0 rather than physical Spine-Leaf links, and how underlay-overlay separation prevents single-link flaps from resetting thousands of EVPN routes.',
    tags: ['Underlay', 'Overlay', 'Loopback0', 'ebgp-multihop', 'BFD', 'Clos'],
    overview: 'A foundational rule of VXLAN BGP EVPN architecture is **strict decoupling between the IP underlay and the MP-BGP EVPN overlay**. The underlay (OSPF, IS-IS, or eBGP on `/31` point-to-point links) exists for one job: advertising Leaf/Spine `/32` Loopback reachability and enabling symmetric **ECMP** across all Spine uplinks. The EVPN overlay session **always** peers between `Loopback0` on the Leaf and `Loopback0` on the Spine (using `update-source loopback0`, plus `ebgp-multihop 2` if overlay uses eBGP). When a Leaf-to-Spine physical link fails, the underlay removes that `/31` path in milliseconds while **Loopback0 remains reachable via the remaining Spine uplinks**—or for a direct single-link eBGP peer, the BGP session itself stays up as long as any underlay path exists between the two Loopbacks (or cleanly tears down only if that specific Spine becomes completely isolated).',
    keyConcepts: [
      { term: 'Why Overlay Sessions Never Use Physical `/31` Interfaces', detail: 'In a multi-link Leaf-to-Spine fabric (e.g., 2x 100G per Spine or ECMP via Spine-2), peering EVPN over a physical `/31` interface ties the entire BGP EVPN session to a single optic/cable. A fiber bump drops the EVPN session and forces full RIB withdraw/re-learn, even when parallel paths exist.' },
      { term: 'Two-VTEP Separation: Control-Plane Loopback vs NVE Loopback', detail: 'Best practice uses **Loopback0** (`/32`) for BGP Router-ID and EVPN peering, and **Loopback1** (`/32`, plus secondary anycast VIP for vPC) as the NVE `source-interface`. Separating them keeps control-plane peering independent from data-plane VTEP anycast/vPC mechanics.' },
      { term: 'Preventing Underlay-Overlay Circular Dependencies', detail: 'Overlay BGP peers over Loopback0 reachability learned from the underlay (`OSPF`/`IS-IS` or `underlay eBGP IPv4`). Never advertise Loopback0/Loopback1 inside EVPN Type 5, and never run `redistribute` between EVPN and the underlay IGP—doing so causes recursive routing loops (`%BGP-4-RECURSION`)!' }
    ],
    architectureDetails: [
      { term: 'Underlay eBGP + Overlay eBGP vs Underlay IGP + Overlay iBGP', title: 'Underlay eBGP + Overlay eBGP vs Underlay IGP + Overlay iBGP', detail: 'When using **Underlay eBGP** on `/31` links alongside **Overlay eBGP** on Loopback0s, the same BGP process carries `address-family ipv4 unicast` on `/31` physical neighbors and `address-family l2vpn evpn` on `Loopback0` neighbors (`ebgp-multihop 2`). Keeping the two neighbor sets completely separate ensures `/31` flaps do not reset EVPN if alternate ECMP paths reach the Spine Loopback.' },
      { term: 'BFD Tuning Without Overlay Oscillation', title: 'BFD Tuning Without Overlay Oscillation', detail: 'Run aggressive **BFD** (e.g., `50ms x 3`) on physical underlay links (or IGP interfaces) to trigger sub-second underlay convergence. Avoid overly tight BFD timers on multi-hop overlay Loopback sessions if underlay re-convergence momentarily shifts traffic—let underlay BFD heal the path while overlay BGP stays `Established`!' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never configure `network` or `redistribute` statements that leak `Loopback0`/`Loopback1` into a tenant VRF or EVPN Type 5, and never install static `/32` underlay routes overriding IGP/eBGP for Loopbacks—static pinning breaks ECMP failover and can blackhole VTEPs.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Migrate EVPN sessions to `Loopback0` one Spine at a time so the redundant Spine maintains full EVPN state throughout; record `checkpoint pre-loopback-peering` before altering `update-source` or `ebgp-multihop`.' },
          'Rollback: Revert only the modified overlay L2VPN EVPN peer-policy or ASN setting so underlay IPv4 unicast eBGP/IGP reachability remains uninterrupted.'
        ],
    cliConfigs: [
      {
        title: 'Clean Underlay OSPF + Loopback0 Overlay iBGP Decoupling on NX-OS (Simulated evidence)',
        label: 'Clean Underlay OSPF + Loopback0 Overlay iBGP Decoupling on NX-OS (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface loopback0
  description BGP Router-ID and EVPN Control-Plane Peering
  ip address 10.255.0.11/32
  ip router ospf UNDERLAY area 0.0.0.0
!
interface loopback1
  description NVE VTEP Source Interface
  ip address 10.255.1.11/32
  ip router ospf UNDERLAY area 0.0.0.0
!
router bgp 65100
  router-id 10.255.0.11
  neighbor 10.255.0.101
    remote-as 65100
    update-source loopback0
    address-family l2vpn evpn
      send-community extended`
      },
      {
        title: 'Verifying Underlay ECMP Reachability to Overlay Peer & NVE VTEP Loopbacks (Simulated evidence)',
        label: 'Verifying Underlay ECMP Reachability to Overlay Peer & NVE VTEP Loopbacks (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip route 10.255.0.101
show ip route 10.255.1.12
show bgp l2vpn evpn summary
show nve peers
! Confirm BGP Next-Hop uses NVE Loopback1 (10.255.1.x), resolved via Underlay ECMP`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route 10.255.0.101` and `show ip route 10.255.1.12` display multiple equal-cost underlay paths (`ubest/mbest`), while `show bgp l2vpn evpn summary` maintains `Established` uptime across individual physical link flaps.',
    comparisonTable: {
      title: 'Physical-Interface EVPN Peering vs Loopback0 Decoupled Peering',
      headers: ['Operational Scenario', 'Physical `/31` EVPN Peering', 'Loopback0 EVPN Peering (Recommended)'],
      rows: [
        ['Parallel Leaf-Spine Links (2x100G)', 'One link drop kills BGP session', 'Session survives seamlessly on 2nd link'],
        ['eBGP Multihop Requirement', 'Not required (`TTL=1`)', 'Required for eBGP (`ebgp-multihop 2`)'],
        ['Separate NVE VTEP (`lo1`)', 'Often mixed with interface IPs', 'Cleanly separated (`lo0` BGP vs `lo1` VTEP)'],
        ['BFD Interaction', 'Link flap immediately resets EVPN', 'Underlay BFD reroutes without EVPN churn'],
        ['Scale & Operational Consistency', 'Inconsistent across multi-link pods', 'Uniform template across all Leaves & Spines']
      ]
    },
    troubleshooting: [
      {
        symptom: 'eBGP EVPN session between Leaf `Loopback0` and Spine `Loopback0` stays stuck in `Idle` or `Active` despite ping working between Loopbacks',
        causes: [
          'Missing `ebgp-multihop 2` (default eBGP TTL=1 drops packets routed to Loopback0, or connected-check fails without `ebgp-multihop`).',
          '`update-source loopback0` was omitted on one end, causing BGP TCP SYN to source from a physical `/31` IP.'
        ],
        resolution: [
          'Configure both `update-source loopback0` and `ebgp-multihop 2` (or `disable-connected-check` for direct 1-hop) on both ends.',
          'Verify reachability with `ping 10.255.0.101 source-interface loopback0` and check `show bgp l2vpn evpn neighbors`.'
        ]
      },
      {
        symptom: 'EVPN BGP session flaps every time one of two parallel 100G links to Spine-1 goes down',
        causes: [
          'Overlay BGP neighbor was configured against the physical `/31` link IP rather than `Loopback0`.',
          'Underlay lacked ECMP path to `Loopback0` across the second physical link.'
        ],
        resolution: [
          'Migrate overlay EVPN peering exclusively to `Loopback0` addresses advertised into the underlay.',
          'Verify `show ip route <spine-lo0>` shows multiple ECMP next-hops (`maximum-paths 4` or higher).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Proving Overlay Survival During Single-Link Underlay Failure',
      objectives: [
        'Configure separate Loopback0 (BGP) and Loopback1 (NVE VTEP) interfaces in the underlay',
        'Verify that shutting down one parallel Leaf-to-Spine link leaves EVPN BGP `Established`'
      ],
      steps: [
        'Configure Leaf-1 with two parallel links (`Eth1/49`, `Eth1/50`) to Spine-1 in OSPF area 0, plus `Loopback0` (`10.255.0.11/32`) and `Loopback1` (`10.255.1.11/32`).',
        'Establish iBGP EVPN between Leaf-1 `Loopback0` and Spine-1 `Loopback0`, and verify `show ip route 10.255.0.101` shows 2 ECMP paths.',
        'Shut down `Eth1/49`, observe OSPF remove the path immediately, and confirm `show bgp l2vpn evpn summary` shows zero BGP session reset (`Up/Down` counter unchanged).'
      ]
    },
    interviewQA: [
      { q: 'Why should BGP EVPN overlay sessions peer using `Loopback0` rather than physical `/31` Leaf-Spine interfaces?', a: 'B1-B2: Loopbacks stay up as long as any physical path reaches the switch, preventing one link failure from resetting the entire EVPN session. Senior Detail: With parallel Leaf-Spine uplinks or alternate ECMP routes, `Loopback0` remains reachable via the underlay during a single link or optic failure. Physical-interface peering ties all tenant MAC/IP routes to one cable, triggering avoidable BGP flaps and convergence churn.', difficulty: 'Foundation' },
      { q: 'Why do production Nexus EVPN designs separate `Loopback0` (BGP RID/peering) from `Loopback1` (NVE VTEP source)?', a: 'B1-B2: Keeping BGP and NVE on separate loopbacks prevents vPC anycast VTEP requirements from interfering with unique BGP peering IPs. Senior Detail: Every switch needs a globally unique BGP `router-id` and peering IP (`Loopback0`), whereas vPC leaf pairs share an identical secondary Anycast VTEP IP on `Loopback1` (`interface nve1 -> source-interface loopback1`). Separating them keeps BGP sessions uniquely addressable per switch.', difficulty: 'Intermediate' },
      { q: 'What breaks if you accidentally redistribute `Loopback1` (NVE VTEP IP) into the overlay tenant VRF or EVPN Type 5?', a: 'B1-B2: It creates a recursive routing loop because the VTEP tries to reach its own VXLAN tunnel destination inside the tunnel itself. Senior Detail: VTEP `/32` loopbacks must exist **strictly in the global/default underlay routing table**. If a tenant VRF or EVPN Type 5 learns the remote VTEP IP and recursive lookup resolves via the tunnel, traffic enters a self-encapsulating loop and drops immediately.', difficulty: 'Senior' },
      { q: 'In an eBGP-underlay + eBGP-overlay fabric, how do you stop a single-link BFD failure from tearing down the overlay BGP session?', a: 'B1-B2: Run BFD on the underlay `/31` sessions only, and keep overlay EVPN sessions on `Loopback0` without aggressive BFD timers. Senior Detail: Underlay BFD fires in ~150 ms to remove a dead `/31` next-hop while the `ebgp-multihop` Loopback0 overlay session continues riding the surviving parallel/ECMP paths. Only if **all** underlay paths to that Spine fail should the overlay session time out or reset via `fall-over`.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn },
      { label: 'Cisco NX-OS 10.4(x) VXLAN BGP EVPN Overview', url: REFS.nxVxlanOverview }
    ]
  });

  // =========================================================================
  // 10. evpn5d2b-cp-nexthop-recursive
  // =========================================================================
  addTopic(cisco, CAT, SUB_CP, {
    id: 'evpn5d2b-cp-nexthop-recursive',
    title: 'EVPN BGP Next-Hop Behavior, Recursive VTEP Lookup & Adj-RIB-In vs Bestpath Failure',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace how NX-OS validates the EVPN BGP Next-Hop in the default/underlay RIB, why unreachable VTEP `/32` addresses invalidate Adj-RIB-In bestpath selection, and how recursive NVE resolution maps into hardware ECMP.',
    tags: ['BGP Next-Hop', 'Recursive Lookup', 'Adj-RIB-In', 'Bestpath', 'VTEP', 'NX-OS'],
    overview: 'Every EVPN route (Types 1, 2, 3, and 5) carries a BGP Next-Hop pointing to the originating leaf’s **NVE VTEP `/32` IP** (typically `Loopback1`). Before NX-OS BGP can ever select a path as `best` (`*>`), import it into `l2route` or a tenant VRF, or program a VXLAN NVE peer adjacency, BGP performs a **Next-Hop Reachability Check against the global/underlay routing table (`default` VRF RIB)**. If the remote VTEP `/32` is missing from OSPF, IS-IS, or underlay eBGP—or if `bgp next-hop` validation fails—the route sits silently in BGP `Adj-RIB-In` marked **inaccessible** (missing `>` best flag), and **never** enters forwarding!',
    keyConcepts: [
      { term: 'Step 1 of BGP Bestpath: Next-Hop Reachability', detail: 'In BGP bestpath selection, the very first eligibility rule requires the BGP `NEXT_HOP` to be reachable in the underlay RIB (`default` VRF). An EVPN route whose VTEP IP is missing from `show ip route <vtep-ip>` appears in `show bgp l2vpn evpn` without `>` (`inaccessible`) and is completely ineligible for import or reflection.' },
      { term: 'Recursive Lookup to Underlay ECMP', detail: 'When a leaf installs `10.10.20.0/24` (Type 5) via Next-Hop `10.255.1.12` (remote VTEP Loopback1), the VRF FIB stores a recursive pointer to `10.255.1.12` in the `default` underlay table. Hardware programming resolves `10.255.1.12` across all active Spine underlay ECMP next-hops automatically.' },
      { term: 'Control-Plane Reachability vs Data-Plane VTEP Reachability', detail: 'Because `Loopback0` (BGP peering) and `Loopback1` (NVE VTEP source) are two separate `/32` prefixes, a leaf can have a completely healthy `Established` BGP session to the Spine (`Loopback0`) while missing `Loopback1` reachability to a remote Leaf—resulting in received routes that all fail Next-Hop check!' }
    ],
    architectureDetails: [
      { term: 'Why Unreachable Next-Hop Blocks Route Reflection Too', title: 'Why Unreachable Next-Hop Blocks Route Reflection Too', detail: 'Even a Spine Route Reflector checks Next-Hop reachability before marking a path `best` and reflecting it! If a Spine loses its underlay route to Leaf-1’s `Loopback1` (`10.255.1.11`)—for instance, `Loopback1` was never placed in OSPF—the Spine receives Leaf-1’s routes into `Adj-RIB-In` as inaccessible and **refuses to reflect them** to Leaf-2!' },
      { term: 'NVE Peer Creation (`show nve peers`) Trigger', title: 'NVE Peer Creation (`show nve peers`) Trigger', detail: 'NX-OS instantiates an `nve1` peer entry for `10.255.1.12` only after an EVPN Type 3 (IMET) or Type 2/5 route with valid `ENCAP:8` and reachable Next-Hop `10.255.1.12` passes import. Unreachable Next-Hop leaves `show nve peers` empty even when BGP is `Established`.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never filter `/32` Loopbacks with overly narrow underlay prefix-lists or summarize `Loopback1` ranges into a coarse `/24` without verifying VTEP-to-VTEP `/32` reachability and NVE peer creation—summarization can blackhole asymmetric failures and break vPC anycast VIP `/32` routing.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When adjusting underlay prefix-lists or IGP passive-interface rules on `Loopback1`, verify `show ip route <vtep-ip>` on every Spine and Leaf immediately; keep `checkpoint pre-underlay-lo1` so `rollback running-config checkpoint pre-underlay-lo1` restores `/32` advertisement.' }
    ],
    cliConfigs: [
      {
        title: 'Diagnosing Unreachable Next-Hop in EVPN Adj-RIB-In (Simulated evidence)',
        label: 'Diagnosing Unreachable Next-Hop in EVPN Adj-RIB-In (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn 10.10.20.10
! Look for "(inaccessible)" next to Next-Hop:
!   10.255.1.12 (inaccessible) from 10.255.0.101 (10.255.0.101)
!
show ip route 10.255.1.12
show bgp l2vpn evpn summary
show nve peers`
      },
      {
        title: 'Fixing Missing NVE Loopback1 Underlay Advertisement (Simulated evidence)',
        label: 'Fixing Missing NVE Loopback1 Underlay Advertisement (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! On Leaf-2 where Loopback1 (10.255.1.12/32) was missing from underlay OSPF/BGP:
interface loopback1
  ip address 10.255.1.12/32
  ip router ospf UNDERLAY area 0.0.0.0
!
! Re-verify on Spine RR & Leaf-1:
show ip route 10.255.1.12
show bgp l2vpn evpn 10.10.20.10
! Next-Hop now resolves with metric > 0 and "*>i" bestpath flag returns`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Once `10.255.1.12/32` is advertised into the underlay, `show bgp l2vpn evpn 10.10.20.10` transitions from `(inaccessible)` to `*>i` with valid IGP/underlay metric, and `show nve peers` brings up peer `10.255.1.12` in state `Up`.',
    troubleshooting: [
      {
        symptom: 'EVPN routes exist in `show bgp l2vpn evpn` without `>` (`*>i`), showing `(inaccessible)` next to the remote VTEP IP',
        causes: [
          'Remote Leaf’s NVE `Loopback1` `/32` was never advertised into the underlay OSPF/IS-IS/eBGP process.',
          'Underlay prefix-list or `distribute-list` blocked `/32` host routes between pods.'
        ],
        resolution: [
          'Verify `show ip route <remote-vtep-ip>` in the `default` VRF on both the Spine RR and the receiving Leaf.',
          'Add `Loopback1` (and any secondary vPC Anycast VTEP IP) into the underlay routing protocol and confirm `*>` bestpath returns.'
        ]
      },
      {
        symptom: 'Leaf-1 advertises routes fine to Spine RR, yet Spine RR reflects 0 routes from Leaf-1 to Leaf-2',
        causes: [
          'Spine RR itself lacks an underlay route to Leaf-1’s `Loopback1` (`NVE` Next-Hop), so the Spine marks Leaf-1’s routes `inaccessible` and never selects them as bestpath for reflection.',
          'An aggressive route-map on Spine RR blocked `10.255.1.0/24` underlay routes while allowing `10.255.0.0/24` (`Loopback0`).'
        ],
        resolution: [
          'Run `show bgp l2vpn evpn` on the Spine RR and check whether Leaf-1’s entries lack `>` and display `(inaccessible)`.',
          'Restore underlay reachability from the Spine RR to all Leaf `Loopback1` NVE IPs.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing EVPN Inaccessible Next-Hop and Recursive ECMP Resolution',
      objectives: [
        'Observe how missing `Loopback1` underlay reachability invalidates EVPN routes despite `Established` BGP',
        'Trace recursive hardware resolution from VRF FIB -> NVE VTEP -> Underlay ECMP'
      ],
      steps: [
        'Remove `ip router ospf UNDERLAY area 0.0.0.0` from `Loopback1` (`10.255.1.12/32`) on Leaf-2 while keeping `Loopback0` in OSPF.',
        'Inspect `show bgp l2vpn evpn` on Spine-1 and Leaf-1: confirm BGP stays `Established`, while Leaf-2 routes appear `(inaccessible)` without `>` and disappear from `l2route` and VRF RIB.',
        'Restore `Loopback1` in OSPF, verify `show ip route 10.255.1.12` shows Spine ECMP paths, and confirm `show nve peers` shows `10.255.1.12 Up`.'
      ]
    },
    interviewQA: [
      { q: 'Why can an EVPN route appear in `show bgp l2vpn evpn` yet never be installed in the VRF RIB or `l2route`?', a: 'B1-B2: If BGP cannot reach the remote VTEP Next-Hop IP in the underlay routing table, the route is marked inaccessible and never wins bestpath. Senior Detail: BGP requires the `MP_REACH_NLRI` Next-Hop (`Loopback1` NVE IP) to resolve in the `default` VRF RIB before a path becomes eligible for bestpath (`>`). Even if `Loopback0` BGP peering is healthy, missing `Loopback1` in OSPF/IS-IS/eBGP leaves the route stuck in `Adj-RIB-In` as `(inaccessible)`.', difficulty: 'Foundation' },
      { q: 'Does a Spine Route Reflector also reject EVPN routes for reflection if it lacks an underlay route to the Leaf’s `Loopback1`?', a: 'B1-B2: Yes—a Route Reflector only reflects its own best paths, and an unreachable Next-Hop fails bestpath on the Spine too. Senior Detail: RFC 4456 route reflection operates strictly on best paths in the RR’s Adj-RIB-In / Loc-RIB. If the Spine RR lacks a `default` RIB route to the Leaf’s NVE VTEP IP, the Spine marks those routes `(inaccessible)` and refuses to reflect them to any other leaf.', difficulty: 'Intermediate' },
      { q: 'How does recursive Next-Hop lookup enable VXLAN ECMP without changing EVPN control-plane routes when a Spine link flaps?', a: 'B1-B2: EVPN points routes at the remote VTEP’s `/32` Loopback, and the underlay dynamically spreads that `/32` across all working Spine links. Senior Detail: In NX-OS, EVPN programs a recursive adjacency (`Prefix -> VTEP /32 -> Underlay ECMP Group`). When one Spine link fails, the underlay updates the ECMP group for `VTEP /32` locally in milliseconds while BGP EVPN control-plane routes remain untouched.', difficulty: 'Senior' },
      { q: 'What happens in a vPC Anycast VTEP pair if the secondary shared IP on `Loopback1` is missing from OSPF while the primary `Loopback1` IP is present?', a: 'B1-B2: Local/vPC routes advertised with the shared secondary Anycast VTEP Next-Hop become inaccessible across the entire fabric. Senior Detail: Under vPC EVPN, Type 2/Type 3/Type 5 routes for vPC-attached hosts use the shared secondary Anycast VTEP `/32` as BGP Next-Hop. If an underlay prefix-list allows primary `Loopback1` IPs (`10.255.1.11/32`) but filters the shared VIP (`10.255.1.99/32`), remote leaves keep orphan-port reachability while blackholing every vPC-attached host.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn },
      { label: 'Cisco NX-OS 10.4(x) Unicast Routing Guide (Advanced BGP)', url: REFS.nxBgpGuide }
    ]
  });

  // =========================================================================
  // 11. evpn5d2b-cp-local-learn-to-evpn
  // =========================================================================
  addTopic(cisco, CAT, SUB_CP, {
    id: 'evpn5d2b-cp-local-learn-to-evpn',
    title: 'End-to-End Propagation Chain: Host MAC/ARP -> L2FM -> L2RIB -> BGP EVPN -> Remote FIB',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace the exact intra-switch and inter-switch NX-OS daemon pipeline from initial host frame or ARP arrival through L2FM, ARP/HMM, L2RIB (l2route), BGP EVPN, and remote VTEP hardware programming.',
    tags: ['L2FM', 'L2RIB', 'l2route', 'HMM', 'ARP', 'BGP EVPN', 'NX-OS'],
    overview: 'Troubleshooting complex EVPN blackholes requires knowing **which NX-OS internal process owns each step** of the MAC/IP propagation chain. On the originating Leaf, an incoming Ethernet frame or ARP packet triggers hardware MAC learning into **L2FM (Layer 2 Forwarding Manager)** and IP/ARP resolution into **ARP / HMM (Host Mobility Manager)**. Both local producers publish structured Layer-2/Host records into **L2RIB (`l2route`)**, the central NX-OS broker sitting between data-plane managers and BGP. BGP EVPN consumes local routes from L2RIB, encodes them as **Type 2 NLRIs** with RDs/RTs/Extended Communities, and distributes them via Spine RRs to remote Leaves—where remote BGP imports them back into **remote L2RIB**, **L2FM/ARP**, and **VRF ULIB/FIB/NVE** hardware tables.',
    keyConcepts: [
      { term: 'L2FM & HMM -> L2RIB Local Export', detail: 'When a server sends a frame in VLAN 10, `L2FM` learns `{MAC, Eth1/10, VLAN 10}` and injects a local MAC entry into `l2route` (`Prod: Local`). When the server ARPs for its gateway, `ARP`/`HMM` binds `{IP, MAC, SVI 10}` and pushes a local MAC-IP record (`Prod: HMM` or `Local`) into `l2route`.' },
      { term: 'L2RIB (`l2route`) as Control-Plane Broker', detail: 'BGP never talks directly to hardware MAC tables or `L2FM`. `l2route` decouples forwarding daemons from BGP, tracks sequence numbers (`Seq`), resolves local-vs-BGP conflicts (freezing duplicate MACs), and supplies BGP with clean `{VNI, MAC, IP, Seq}` triggers.' },
      { term: 'Remote Leaf Reverse Pipeline (BGP -> L2RIB / VRF RIB -> Hardware)', detail: 'On a remote Leaf, BGP validates Next-Hop and RT import. For L2VNI match, BGP pushes the remote `{MAC, Remote-VTEP-IP, L2VNI}` into `l2route` (`Prod: BGP`), which programs `L2FM` (`mac address-table`) and `NVE`. For L3VNI match, BGP pushes `{IP/32, Remote-VTEP-IP, Router-MAC, L3VNI}` into the **VRF BGP/URIB/FIB**.' }
    ],
    architectureDetails: [
      { term: 'Why MAC Exists in `show mac address-table` Yet Is Missing in `l2route`', title: 'Why MAC Exists in `show mac address-table` Yet Is Missing in `l2route`', detail: 'If a VLAN lacks `vn-segment <l2vni>`, or `interface nve1` lacks `member vni <l2vni>`, or `evpn -> vni <l2vni> l2` is missing, `L2FM` learns the MAC locally in the VLAN table while `l2route` never registers it for EVPN export—isolating the host to that single leaf.' },
      { term: 'Host Mobility Manager (`HMM`) and Anycast Gateway `fabric forwarding`', title: 'Host Mobility Manager (`HMM`) and Anycast Gateway `fabric forwarding`', detail: 'Under `interface vlan 10`, configuring `fabric forwarding mode anycast-gateway` registers the SVI with `HMM`. Without `fabric forwarding mode anycast-gateway` (or `feature fabric forwarding`), `HMM` fails to track host `/32` mobility and silent/stale `/32` entries linger after VM moves.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never clear `l2route` or restart `l2fm`/`bgp` blindly in production to force re-learning—doing so flushes active VM MAC/IP bindings across the leaf and triggers fabric-wide Type 2 withdrawals and unknown-unicast flooding.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Pinpoint the exact broken stage (`L2FM` -> `HMM` -> `L2RIB` -> `BGP` -> `Remote L2RIB/FIB`) using read-only `show` commands before changing any config; capture `checkpoint pre-l2rib-fix` prior to enabling missing `fabric forwarding` or `member vni` statements.' },
          'Rollback: Revert access-port or NVE suppression changes and restore the pre-change baseline checkpoint while confirming L2RIB sync on peer VTEPs.'
        ],
    cliConfigs: [
      {
        title: 'Tracing Origin Leaf Pipeline: L2FM -> ARP/HMM -> L2RIB -> BGP Advertised (Simulated evidence)',
        label: 'Tracing Origin Leaf Pipeline: L2FM -> ARP/HMM -> L2RIB -> BGP Advertised (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Step 1: L2FM MAC learn & ARP/HMM host binding
show mac address-table address 0050.5689.1101
show ip arp 10.10.10.5 vrf TENANT-A
! Step 2: L2RIB (l2route) local producer check
show l2route evpn mac-ip all | include 10.10.10.5
show l2route evpn mac all | include 0050.5689.1101
! Step 3: BGP EVPN origination & advertisement to Spine RR
show bgp l2vpn evpn neighbors 10.255.0.101 advertised-routes`
      },
      {
        title: 'Tracing Remote Leaf Pipeline: BGP Received -> L2RIB / VRF RIB -> Hardware NVE (Simulated evidence)',
        label: 'Tracing Remote Leaf Pipeline: BGP Received -> L2RIB / VRF RIB -> Hardware NVE (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Step 4: Remote BGP EVPN import & Next-Hop validation
show bgp l2vpn evpn 10.10.10.5
! Step 5: Remote L2RIB (L2VNI) & VRF RIB/FIB (L3VNI) installation
show l2route evpn mac all | include 0050.5689.1101
show mac address-table address 0050.5689.1101
show ip route vrf TENANT-A 10.10.10.5
show forwarding ipv4 route 10.10.10.5 vrf TENANT-A`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On the origin leaf, `show l2route evpn mac-ip all` shows `Prod: HMM` (or `Local`) and `show bgp l2vpn evpn neighbors ... advertised-routes` includes the Type 2 NLRI; on the remote leaf, `show l2route evpn mac all` shows `Prod: BGP` pointing to `10.255.1.11` and `show ip route vrf TENANT-A 10.10.10.5` points to `10.255.1.11` via `VNI 50001`.',
    comparisonTable: {
      title: 'NX-OS EVPN Control-Plane Propagation Pipeline (Stage-by-Stage Ownership)',
      headers: ['Stage', 'NX-OS Subsystem / Table', 'Key Diagnostic Command', 'Common Breakage Cause'],
      rows: [
        ['1. Local L2 Learn', 'L2FM (`mac address-table`)', '`show mac address-table`', 'Access port down / wrong VLAN / STP blocking'],
        ['2. Local L3 Bind', 'ARP & HMM (`fabric forwarding`)', '`show ip arp` / `show hmm`', 'Missing `fabric forwarding mode anycast-gateway` or silent host'],
        ['3. Local Broker', 'L2RIB (`l2route`)', '`show l2route evpn mac-ip all`', 'Missing `vn-segment`, `member vni`, or `evpn -> vni`'],
        ['4. Fabric Transit', 'BGP EVPN (`l2vpn evpn`)', '`show bgp l2vpn evpn`', 'Missing `send-community extended` or Spine `retain route-target all`'],
        ['5. Remote Install', 'Remote L2RIB / URIB / FIB', '`show ip route vrf` / `show forwarding`', 'RT mismatch, `(inaccessible)` Next-Hop, or missing L3VNI']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Host MAC appears in `show mac address-table` on Leaf-1, yet never appears in `show l2route evpn mac all`',
        causes: [
          'VLAN 10 on Leaf-1 lacks `vn-segment 10010`, or `interface nve1` is missing `member vni 10010` (or `nve1` is `admin down`).',
          '`evpn -> vni 10010 l2` stanza was omitted on Leaf-1.'
        ],
        resolution: [
          'Verify `show nve vni 10010` shows state `Up` and `vlan 10` shows `vn-segment 10010`.',
          'Ensure `evpn -> vni 10010 l2` has `rd auto` and `route-target export/import`, then confirm entry appears in `show l2route evpn mac all`.'
        ]
      },
      {
        symptom: 'L2 MAC propagates to remote leaves, yet the `/32` MAC-IP host route never originates in `l2route evpn mac-ip all`',
        causes: [
          'Host only sent L2 traffic (no ARP/ND seen by SVI), or SVI `interface vlan 10` is `shutdown` / lacks `fabric forwarding mode anycast-gateway`.',
          'SVI lacks an IP address in the host’s subnet so ARP is ignored.'
        ],
        resolution: [
          'Verify `show interface vlan 10` is `up/up` and includes `fabric forwarding mode anycast-gateway` under `show running-config interface vlan 10`.',
          'Confirm `show ip arp vrf TENANT-A` holds the host entry, or ping the host from the Leaf SVI to populate ARP/HMM.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Step-by-Step Pipeline Trace from Host ARP to Remote VRF FIB',
      objectives: [
        'Follow a single host MAC/IP across all 5 NX-OS subsystems',
        'Practice isolating a broken stage by testing each table sequentially'
      ],
      steps: [
        'Generate a ping from Host-A (`10.10.10.5`) to its Anycast Gateway on Leaf-1 and verify `show mac address-table` and `show ip arp vrf TENANT-A`.',
        'Verify `show l2route evpn mac-ip all` on Leaf-1 shows `Prod: HMM` and confirm Leaf-1 advertises the Type 2 route to Spine-1.',
        'On Leaf-2, trace the route from `show bgp l2vpn evpn 10.10.10.5` -> `show l2route evpn mac all` -> `show ip route vrf TENANT-A 10.10.10.5` -> `show forwarding ipv4 route 10.10.10.5 vrf TENANT-A`.'
      ]
    },
    interviewQA: [
      { q: 'What is the role of `L2RIB` (`l2route`) in Cisco NX-OS BGP EVPN?', a: 'B1-B2: `L2RIB` is the internal NX-OS table that passes MAC and MAC/IP updates between switching processes (`L2FM`/`HMM`) and BGP EVPN. Senior Detail: Rather than having BGP inspect hardware ASIC tables directly, `L2FM` and `HMM` publish local MAC and MAC/IP bindings into `l2route`. BGP reads from `l2route` to advertise Type 2 routes, and writes imported remote Type 2 routes back into `l2route` for `L2FM`/`NVE` programming.', difficulty: 'Foundation' },
      { q: 'If a host MAC is in `show mac address-table` on Leaf-1 but missing from `show l2route evpn mac all`, where is the fault?', a: 'B1-B2: The fault is local to Leaf-1—usually a missing `vn-segment` on the VLAN, a down/unconfigured `interface nve1`, or a missing `evpn -> vni` stanza. Senior Detail: Because `L2FM` feeds `l2route` only for VXLAN-enabled VNIs that are bound to an active NVE interface and EVPN VNI context, any gap in `vlan -> vn-segment`, `nve1 -> member vni`, or `evpn -> vni <id> l2` stops propagation before BGP ever sees the MAC.', difficulty: 'Intermediate' },
      { q: 'Why can a silent L2-only host appear in `l2route evpn mac all` (Type 2 MAC-only) without generating a `/32` host route in remote VRFs?', a: 'B1-B2: Until the host sends an ARP or IP packet to its gateway SVI, `HMM` has no IP-to-MAC binding to export. Senior Detail: `L2FM` only learns the Layer-2 MAC, generating a Type 2 MAC-only route (`IPLen=0`). Only when `ARP`/`HMM` resolves the host IP on an active Anycast Gateway SVI (`fabric forwarding mode anycast-gateway`) does `l2route` emit a MAC+IP Type 2 record carrying both L2VNI and L3VNI RTs.', difficulty: 'Senior' },
      { q: 'During an EVPN outage where Host-A cannot ping Host-B across leaves, in what exact order should an expert check Leaf-1, Spine, and Leaf-2 tables?', a: 'B1-B2: Trace forward from Host-A’s local MAC/ARP -> `l2route` -> Leaf-1 BGP advertised -> Spine BGP -> Leaf-2 BGP received -> Leaf-2 `l2route`/VRF RIB/FIB. Senior Detail: Checking `L2FM`/`ARP` -> `l2route` -> `show bgp l2vpn evpn neighbors ... advertised-routes` on the source Leaf, then `show bgp l2vpn evpn` on the Spine RR, then `show bgp l2vpn evpn` -> `show ip route vrf` / `show nve peers` on the destination Leaf isolates whether the break is local L2/HMM, BGP export, RR reflection, Next-Hop reachability, or RT import in under two minutes.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn },
      { label: 'Cisco NX-OS 10.4(x) VXLAN BGP EVPN Overview', url: REFS.nxVxlanOverview }
    ]
  });

  // =========================================================================
  // 12. evpn5d2b-cp-policy-filtering-traps
  // =========================================================================
  addTopic(cisco, CAT, SUB_CP, {
    id: 'evpn5d2b-cp-policy-filtering-traps',
    title: 'BGP Route-Map & Policy Traps on NX-OS EVPN: Extcommunities, NH Rewrites & Prefix Limits',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Identify the subtle NX-OS BGP policy mistakes that silently cripple EVPN control planes—dropping extended communities, accidental next-hop rewrites, soft-reconfiguration memory bloat, and maximum-prefix teardowns.',
    tags: ['Route-Map', 'Extended Community', 'next-hop-self', 'soft-reconfiguration', 'maximum-prefix', 'NX-OS'],
    overview: 'Standard IPv4 BGP operational habits frequently cause catastrophic silent failures when applied to `address-family l2vpn evpn` on NX-OS. Because EVPN carries heterogeneous route types (Type 2 MACs, Type 3 IMET, Type 5 IP prefixes) plus critical forwarding metadata in Extended Communities and `MP_REACH_NLRI` Next-Hops, generic `route-map` clauses—such as matching an IP prefix-list without accommodating Type 2/Type 3 NLRIs, omitting `permit` fallback sequences, setting `extcommunity` without `additive`, or applying `next-hop-self` on transit nodes—drop MAC/BUM forwarding silently. Similarly, enabling `soft-reconfiguration inbound` or overly tight `maximum-prefix` limits on Spine RRs can exhaust BGP memory or tear down an entire leaf.',
    keyConcepts: [
      { term: 'Prefix-List Match Trap on Polymorphic EVPN NLRIs', detail: 'Applying an inbound/outbound `route-map` matching `ip address prefix-list` under `address-family l2vpn evpn` is dangerous: Type 2 and Type 3 NLRIs are not simple IP prefixes! Depending on NX-OS evaluation, a naive `route-map` with `match ip address prefix-list` and an implicit trailing `deny` can drop **all Type 2 MACs and Type 3 IMET** routes while passing only Type 5 prefixes.' },
      { term: 'Overwriting Extended Communities (`set extcommunity` without `additive`)', detail: 'In NX-OS, `set extcommunity rt 65100:50001` without `additive` strips existing `ENCAP:8`, `Router MAC`, `MAC Mobility`, and secondary L2VNI RTs from the EVPN route—keeping the route visible in BGP while completely breaking VXLAN forwarding.' },
      { term: '`soft-reconfiguration inbound` vs Route-Refresh (`RFC 2918`)', detail: 'Modern NX-OS BGP peers negotiate **Route-Refresh** automatically during OPEN. Configuring `soft-reconfiguration inbound` forces BGP to store a second uncompressed copy of every neighbor’s unfiltered Adj-RIB-In in RAM—doubling Spine RR memory usage for zero benefit.' }
    ],
    architectureDetails: [
      { term: 'Safe EVPN Policy Anchoring (`route-type` Matching & VRF Boundaries)', title: 'Safe EVPN Policy Anchoring (`route-type` Matching & VRF Boundaries)', detail: 'Filter tenant IP prefixes using `vrf context` `import map` / `export map` or `redistribute` route-maps rather than applying IP prefix-lists directly to `address-family l2vpn evpn` Spine/Leaf neighbors. If a policy **must** run on `l2vpn evpn`, explicitly match `match evpn route-type 5` (or permit `1`/`2`/`3`/`4` unconditionally) before filtering IP prefixes.' },
      { term: '`maximum-prefix` Calibration for EVPN Scale', title: '`maximum-prefix` Calibration for EVPN Scale', detail: 'Every VM generates at least one Type 2 MAC/IP route (times the number of RRs/vPC peers) plus Type 3 IMET routes per `{Leaf, L2VNI}`. A tight `maximum-prefix` inherited from a campus IPv4 template will tear down a Leaf’s EVPN session during a large VMware cluster vMotion or VLAN rollout. Always use `warning-only` first or size thresholds with 2x headroom.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never attach an untried `route-map` to `address-family l2vpn evpn` on a Spine RR template—an implicit `deny` on Type 2/Type 3 routes immediately blackholes every tenant across the entire data center.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Validate any EVPN `route-map` in a lab or single non-critical Leaf first (`show bgp l2vpn evpn route-type 2` and `route-type 3` counts before/after), create `checkpoint pre-evpn-pol`, and keep `rollback running-config checkpoint pre-evpn-pol` ready.' }
    ],
    cliConfigs: [
      {
        title: 'Safe vs Dangerous EVPN Route-Map Patterns on NX-OS 10.4(x) (Simulated evidence)',
        label: 'Safe vs Dangerous EVPN Route-Map Patterns on NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! BAD: Drops Type 2 & Type 3 and strips ENCAP:8 / Router MAC!
! route-map BROKEN-EVPN permit 10
!   match ip address prefix-list TENANT-NETS
!   set extcommunity rt 65100:50001
!
! SAFE: Match route-type explicitly, preserve non-Type-5 routes, use additive!
route-map SAFE-EVPN-OUT permit 10
  match evpn route-type 1
route-map SAFE-EVPN-OUT permit 20
  match evpn route-type 2
route-map SAFE-EVPN-OUT permit 30
  match evpn route-type 3
route-map SAFE-EVPN-OUT permit 40
  match evpn route-type 5
  match ip address prefix-list TENANT-NETS
  set extcommunity rt 65100:50001 additive`
      },
      {
        title: 'Auditing Route-Refresh, Memory & Maximum-Prefix on EVPN Peers (Simulated evidence)',
        label: 'Auditing Route-Refresh, Memory & Maximum-Prefix on EVPN Peers (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn neighbors 10.255.0.101 | egrep "Route refresh|Soft-reconfig|Maximum|Extcommunity"
show bgp l2vpn evpn summary
show processes memory | include bgp
! Verify Route-Refresh is negotiated and soft-reconfiguration inbound is NOT configured`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn neighbors` confirms `Route refresh capability: advertised and received`, zero `soft-reconfiguration inbound` bloat, and `SAFE-EVPN-OUT` preserves Type 1/2/3 routes plus `ENCAP:8`/`Router MAC` communities on Type 5 routes.',
    troubleshooting: [
      {
        symptom: 'After applying a prefix-filtering route-map on `address-family l2vpn evpn`, Type 5 prefixes still work while all L2 bridging and BUM replication break',
        causes: [
          'Route-map matched `ip address prefix-list` without matching or permitting `evpn route-type 2` and `route-type 3`, causing the implicit trailing `deny` to drop all MAC and IMET routes.',
          'Outbound neighbor `route-map` stripped `ENCAP:8` and `Router MAC` via `set extcommunity` without `additive`.'
        ],
        resolution: [
          'Move IP prefix filtering to `vrf context` `import map` / `export map` or `redistribute` policies rather than the `l2vpn evpn` neighbor session.',
          'If neighbor-level filtering is required (e.g., DCI border), add explicit `permit` clauses for `match evpn route-type 2` and `3`, and always use `additive` on `set extcommunity`.'
        ]
      },
      {
        symptom: 'Leaf BGP EVPN session drops unexpectedly with `%BGP-3-MAXPFXEXCEED` during VM workload migration or new VLAN deployment',
        causes: [
          '`maximum-prefix` limit was copied from a small IPv4 session and triggered hard teardown when Type 2 MAC/IP + Type 3 IMET routes scaled up.',
          'Multiple RRs and vPC dual-RD entries doubled or tripled the total NLRI count compared to unique IP subnets.'
        ],
        resolution: [
          'Check `show bgp l2vpn evpn summary` and `show bgp l2vpn evpn neighbors` for current `PfxRcd` vs configured `maximum-prefix`.',
          'Raise `maximum-prefix` to cover `(Max_MACs + Max_IPs + VNI*Leaves) * RR_Count * 2` and configure `warning-only` during scale validation.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Catching and Fixing EVPN Policy Filtering Traps',
      objectives: [
        'Verify how a naive IP prefix-list route-map drops EVPN Type 2/3 routes and how `additive` protects Extended Communities',
        'Verify Route-Refresh negotiation vs `soft-reconfiguration inbound`'
      ],
      steps: [
        'Inspect `show bgp l2vpn evpn` baseline counts for Type 2, Type 3, and Type 5 routes on Leaf-1.',
        'Apply a test outbound `route-map` matching only an IP prefix-list (without `route-type` permits) on a test lab peer and observe Type 2/3 routes vanish.',
        'Replace it with `match evpn route-type` explicit permits (or VRF-level `import map`) and `additive`, run `clear bgp l2vpn evpn * soft`, and confirm all Type 2/3/5 counts and Extended Communities recover.'
      ]
    },
    interviewQA: [
      { q: 'Why is applying an IP `prefix-list` route-map directly on `address-family l2vpn evpn` a common NX-OS trap?', a: 'B1-B2: Type 2 MAC and Type 3 IMET routes are not plain IP prefixes, so an IP prefix-list route-map accidentally drops L2 forwarding and BUM replication. Senior Detail: EVPN mixes Type 2 MAC/MAC-IP, Type 3 IMET, and Type 5 IP Prefix routes in one address family. A standard `route-map` matching `ip address prefix-list` fails to match Type 2/3 NLRIs cleanly and hits the implicit trailing `deny`—unless you explicitly match `evpn route-type` or filter inside `vrf context`.', difficulty: 'Foundation' },
      { q: 'Why should you avoid `soft-reconfiguration inbound` on Spine Route Reflectors in large EVPN fabrics?', a: 'B1-B2: It forces the switch to store an extra full copy of every peer’s routes in memory, even though modern NX-OS already supports Route Refresh. Senior Detail: `soft-reconfiguration inbound` keeps an un-filtered pre-policy copy of Adj-RIB-In per neighbor in BGP RAM, multiplying memory pressure across dozens of leaves and thousands of Type 2 routes. Because NX-OS negotiates BGP Route Refresh (RFC 2918), `clear bgp l2vpn evpn * soft in` works dynamically with zero memory penalty.', difficulty: 'Intermediate' },
      { q: 'Why do `maximum-prefix` thresholds calculated from IPv4 routing tables routinely cause outages when reused for EVPN?', a: 'B1-B2: EVPN carries a separate route for every host MAC, host `/32` IP, and VNI tunnel across multiple RRs, multiplying prefix counts dramatically. Senior Detail: A fabric with 5,000 hosts across 100 L2VNIs and 20 Leaves on 2 RRs generates MAC-only Type 2, MAC+IP Type 2, and `100 * 20` Type 3 IMET entries per RR copy—easily exceeding naive 5,000-prefix IPv4 limits and triggering hard session drops.', difficulty: 'Senior' },
      { q: 'Where should tenant IP prefix filtering be enforced in an EVPN fabric—on Spine RR sessions, Leaf `l2vpn evpn` sessions, or inside `vrf context`?', a: 'B1-B2: Enforce tenant IP filtering inside `vrf context` (`import map`/`export map` or `redistribute` route-maps) or on DCI border peers—never on fabric-internal Spine RR links. Senior Detail: Filtering at the VRF boundary isolates policy per tenant, protects Type 2/Type 3 L2 bridging and BUM replication from accidental drops, and keeps Spine RRs completely policy-free and stateless.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Unicast Routing Guide (Advanced BGP)', url: REFS.nxBgpGuide },
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn }
    ]
  });

  // =========================================================================
  // 13. evpn5d2b-cp-received-vs-forwarding
  // =========================================================================
  addTopic(cisco, CAT, SUB_CP, {
    id: 'evpn5d2b-cp-received-vs-forwarding',
    title: 'Received != Imported != Best != Installed in FIB: Worked NX-OS Failure Scenarios',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master the four-stage EVPN route lifecycle (Received in BGP EVPN -> Bestpath Eligible -> Imported to VRF/L2RIB -> Installed in RIB/FIB/Hardware) with worked NX-OS failure cases.',
    tags: ['Adj-RIB-In', 'Bestpath', 'RT Import', 'FIB', 'L3VNI', 'Troubleshooting', 'NX-OS'],
    overview: 'One of the sharpest skills separating a Principal Nexus engineer from a generalist is refusing to stop troubleshooting after seeing a route in `show bgp l2vpn evpn`. In NX-OS EVPN, a route must pass **four distinct gates** before a single packet forwards: **(1) Received** in BGP `l2vpn evpn` Adj-RIB-In, **(2) Validated as Bestpath (`*>`)** (passing Next-Hop reachability, AS-path, Originator/Cluster checks), **(3) Imported** by a local L2VNI or VRF matching RT (plus passing any `import map`), and **(4) Installed** into `l2route` / VRF URIB / Hardware FIB (`show forwarding`) with a valid NVE peer and L3VNI/Router-MAC adjacency. A failure at any gate produces a completely distinct NX-OS signature.',
    keyConcepts: [
      { term: 'Gate 1 -> 2: Received (`*`) vs Best (`*>`)', detail: 'If a prefix appears in `show bgp l2vpn evpn` **without `>`** (often flagged `(inaccessible)`), BGP received it at Gate 1 but rejected it at Gate 2—typically because the remote VTEP `/32` Next-Hop is absent from the `default` underlay RIB, or `ORIGINATOR_ID` / `CLUSTER_LIST` / `AS_PATH` rejected it.' },
      { term: 'Gate 2 -> 3: Best in `l2vpn evpn` vs Imported in `vrf` / `l2route`', detail: 'A route marked `*>` in `show bgp l2vpn evpn` can still be completely absent from `show bgp vrf <name>` and `show l2route evpn mac all`. This Gate 3 failure occurs when local `route-target import` does not match, `route-target both auto evpn` is missing, or a VRF `import map` denied the prefix.' },
      { term: 'Gate 3 -> 4: Imported in VRF BGP vs Installed in URIB / Hardware FIB', detail: 'Even when a prefix enters `show bgp vrf <name>`, NX-OS cannot program it into the hardware FIB (`show forwarding ipv4 route`) if the tenant’s L3VNI `interface vlan <l3vni>` is down/missing `ip forward`, `nve1` lacks `member vni <l3vni> associate-vrf`, `Router MAC` is missing, or TCAM/LPM hardware tables are exhausted.' }
    ],
    architectureDetails: [
      { term: 'Worked Case A: RT Mismatch (Best in EVPN, Missing in VRF/L2RIB)', title: 'Worked Case A: RT Mismatch (Best in EVPN, Missing in VRF/L2RIB)', detail: '`show bgp l2vpn evpn` shows `*>i` with valid Next-Hop `10.255.1.12`, yet `show bgp vrf TENANT-A ipv4 unicast` has zero entry. Cause: sender exported `RT:65101:50001` (`auto` in eBGP) while receiver imports `RT:65102:50001` (or omitted `route-target both auto evpn`).' },
      { term: 'Worked Case B: Next-Hop Unreachable (Received in EVPN, Not Best)', title: 'Worked Case B: Next-Hop Unreachable (Received in EVPN, Not Best)', detail: '`show bgp l2vpn evpn` shows `* i` (missing `>`) and `10.255.1.12 (inaccessible)`. Cause: BGP `Loopback0` peering works, but NVE `Loopback1` (`10.255.1.12/32`) is not reachable in `show ip route 10.255.1.12`.' },
      { term: 'Worked Case C: Missing L3VNI SVI / NVE Binding (In VRF BGP, Missing in FIB/Traffic Drops)', title: 'Worked Case C: Missing L3VNI SVI / NVE Binding (In VRF BGP, Missing in FIB/Traffic Drops)', detail: 'VRF BGP table shows the route, yet `show ip route vrf TENANT-A` or `show forwarding ipv4 route` fails to install a VXLAN adjacency (or drops egress packets) because `vlan 500 -> vn-segment 50001`, `interface vlan 500 -> ip forward`, or `interface nve1 -> member vni 50001 associate-vrf` is down/missing.' },
      { term: 'Precondition, Risk & Deterministic Rollback', title: 'Precondition, Risk & Deterministic Rollback', detail: 'Never bounce BGP or reload a leaf because a prefix appears in `show bgp l2vpn evpn` yet fails to ping. Walk the four gates read-only first; before editing VRF L3VNI SVIs or RTs, snapshot `checkpoint pre-gate-fix` so `rollback running-config checkpoint pre-gate-fix` restores cleanly.' }
    ],
    cliConfigs: [
      {
        title: 'Four-Gate NX-OS Diagnostic Ladder (Received -> Best -> Imported -> FIB) (Simulated evidence)',
        label: 'Four-Gate NX-OS Diagnostic Ladder (Received -> Best -> Imported -> FIB) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Gate 1 & 2: Received & Bestpath (*>) in global EVPN table
show bgp l2vpn evpn 10.10.20.0/24
! Gate 3: Imported into tenant VRF BGP & L2RIB
show bgp vrf TENANT-A ipv4 unicast 10.10.20.0/24
show l2route evpn mac-ip all | include 10.10.20
! Gate 4: Installed in URIB, Hardware FIB & NVE L3VNI
show ip route vrf TENANT-A 10.10.20.0/24
show forwarding ipv4 route 10.10.20.0/24 vrf TENANT-A
show nve vni 50001`
      },
      {
        title: 'Validating Missing L3VNI SVI & NVE associate-vrf Configuration (Simulated evidence)',
        label: 'Validating Missing L3VNI SVI & NVE associate-vrf Configuration (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
vlan 500
  vn-segment 50001
interface vlan 500
  no shutdown
  vrf member TENANT-A
  ip forward
interface nve1
  member vni 50001 associate-vrf
! Verify: show nve vni 50001 shows State = Up, Type = L3 [TENANT-A]`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): All four gates align—`show bgp l2vpn evpn` shows `*>i`, `show bgp vrf TENANT-A` shows `*>`, `show ip route vrf TENANT-A` shows `segid: 50001 tunnelid: 0x0aff010c encap: VXLAN`, and `show forwarding ipv4 route` confirms hardware VXLAN adjacency programmed.',
    comparisonTable: {
      title: 'EVPN Four-Gate Symptom-to-Root-Cause Matrix',
      headers: ['Gate Status', 'Observed NX-OS Output', 'Exact Root Cause', 'Remediation Action'],
      rows: [
        ['Gate 1 Fail', 'Not in `show bgp l2vpn evpn`', 'Session down, missing AF, or Spine `retain route-target all` missing', 'Fix AF / RR retention / `send-community extended`'],
        ['Gate 2 Fail', 'In `l2vpn evpn` without `>` (`inaccessible`)', 'Underlay missing remote VTEP `/32` (`Loopback1`) or AS/Cluster loop', 'Advertise `Loopback1` in underlay / check `ebgp-multihop`'],
        ['Gate 3 Fail', '`*>` in `l2vpn evpn`, missing in `bgp vrf` / `l2route`', 'RT mismatch, missing `auto evpn`, or `import map` deny', 'Align RTs, add `route-target both auto evpn`, check `import map`'],
        ['Gate 4 Fail', 'In `bgp vrf`, missing in `ip route` / `forwarding`', 'L3VNI SVI down, missing `ip forward`, missing `associate-vrf`, or missing `Router MAC`', 'Enable `vlan`/`svi` `ip forward`, `member vni associate-vrf`, verify RMAC']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Type 5 route `10.10.20.0/24` is `*>i` in `show bgp l2vpn evpn` and present in `show bgp vrf TENANT-A`, yet `show ip route vrf TENANT-A` lacks the route',
        causes: [
          'L3VNI SVI (`interface vlan 500`) is `shutdown`, lacks `ip forward`, or is bound to the wrong VRF.',
          '`interface nve1` is missing `member vni 50001 associate-vrf` (or `Router MAC` / `ENCAP:8` was stripped).'
        ],
        resolution: [
          'Run `show nve vni 50001` and `show interface vlan 500` to ensure L3VNI state is `Up` with `ip forward` and `vrf member TENANT-A`.',
          'Inspect `show bgp l2vpn evpn 10.10.20.0/24` to confirm `ENCAP:8` and `Router MAC` are intact.'
        ]
      },
      {
        symptom: 'Route appears in `show ip route vrf TENANT-A` with `segid: 50001`, yet data traffic drops and `show forwarding ipv4 route` shows incomplete/drop adjacency',
        causes: [
          'TCAM/LPM hardware table exhaustion on Nexus 9300-EX/FX platform (`%IPFIB-2-FIB_ADJ_CREATE_FAIL`), or NVE peer `10.255.1.12` is `Down`.',
          'Missing `Router MAC` on the egress Type 5 advertisement or underlay MTU/drop toward remote VTEP.'
        ],
        resolution: [
          'Check `show hardware capacity forwarding` and `show nve peers` for NVE peer state and hardware table utilization.',
          'Check `show forwarding adjacency` and verify `Router MAC` exists in `show bgp l2vpn evpn <prefix>`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Four-Gate Fault Injection & Diagnosis on NX-OS EVPN',
      objectives: [
        'Distinguish Gate 2 (Next-Hop), Gate 3 (RT Import), and Gate 4 (L3VNI SVI) failures using exact NX-OS commands',
        'Build a repeatable 4-command verification checklist'
      ],
      steps: [
        'Inject Gate 3 failure: remove `route-target both auto evpn` from `vrf TENANT-A` on Leaf-2 and verify the route stays `*>` in `show bgp l2vpn evpn` while vanishing from `show bgp vrf TENANT-A`.',
        'Restore Gate 3 and inject Gate 4 failure: shut down `interface vlan 500` (L3VNI SVI) on Leaf-2 and observe `show nve vni 50001` and `show ip route vrf TENANT-A` behavior.',
        'Restore `no shutdown` on `interface vlan 500` and verify all 4 diagnostic commands show full VXLAN forwarding readiness.'
      ]
    },
    interviewQA: [
      { q: 'What is the difference between a route appearing in `show bgp l2vpn evpn` versus `show bgp vrf <name> ipv4 unicast`?', a: 'B1-B2: `show bgp l2vpn evpn` shows all EVPN routes received from peers, while `show bgp vrf` shows only the routes whose Route Targets matched and were imported into that tenant VRF. Senior Detail: Gate 1/2 (`l2vpn evpn`) holds the global fabric EVPN table. Only routes passing Gate 2 bestpath (`*>`) **and** Gate 3 RT import (`vrf context` RT match + `import map`) cross into the per-VRF BGP table (`show bgp vrf`).', difficulty: 'Foundation' },
      { q: 'If a prefix is `*>` in `show bgp l2vpn evpn` and absent from `show bgp vrf TENANT-A`, what two configuration items do you inspect immediately?', a: 'B1-B2: Check the Route Targets (`route-target import ... evpn`) and any `import map` configured on `vrf TENANT-A`. Senior Detail: Compare the `Extcommunity: RT:...` printed in `show bgp l2vpn evpn <prefix>` against `show running-config vrf TENANT-A`. Most often either `route-target both auto evpn` was omitted, ASNs differ in eBGP (`auto` mismatch), or an `import map` denied the prefix.', difficulty: 'Intermediate' },
      { q: 'Why can a route exist in `show bgp vrf TENANT-A` yet fail to install a working VXLAN adjacency in `show ip route vrf TENANT-A` and `show forwarding`?', a: 'B1-B2: The tenant’s L3VNI interface or `nve1` VRF binding is broken, or Extended Communities (`ENCAP:8` / `Router MAC`) are missing. Senior Detail: Installing a VXLAN route into URIB/FIB (Gate 4) requires an `Up` L3VNI SVI (`ip forward`, `vrf member TENANT-A`), `member vni <l3vni> associate-vrf` on `nve1`, `ENCAP:8`, and the egress `Router MAC`. Missing any of these leaves the route stuck in BGP without a hardware VXLAN adjacency.', difficulty: 'Senior' },
      { q: 'During an incident where `show bgp l2vpn evpn` shows `(inaccessible)` next to all remote leaf prefixes, why does checking `Loopback0` ping fool junior engineers?', a: 'B1-B2: Because BGP runs over `Loopback0`, while EVPN Next-Hops point to `Loopback1` (`NVE`), so `Loopback0` can work while `Loopback1` is broken. Senior Detail: Engineers ping `10.255.0.12` (`Loopback0`), see 0% loss and an `Established` BGP session, and assume underlay health. Meanwhile, `10.255.1.12` (`Loopback1` NVE VTEP) is missing from OSPF/eBGP—invalidating every EVPN Next-Hop at Gate 2.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn },
      { label: 'Cisco NX-OS 10.4(x) Unicast Routing Guide (Advanced BGP)', url: REFS.nxBgpGuide }
    ]
  });

  // =========================================================================
  // 14. evpn5d2b-cp-convergence-session-triage
  // =========================================================================
  addTopic(cisco, CAT, SUB_CP, {
    id: 'evpn5d2b-cp-convergence-session-triage',
    title: 'EVPN Convergence, Peer-Template Scaling & Control-Plane Session Triage',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Optimize large-scale NX-OS EVPN convergence using BGP peer templates, update-groups, graceful restart, and BGP PIC/NHT, and run deterministic triage on missing RR routes, empty Established sessions, and stalled imports.',
    tags: ['Convergence', 'Peer-Template', 'Update-Group', 'Graceful Restart', 'Triage', 'NX-OS'],
    overview: 'At enterprise scale (hundreds of leaves, thousands of VNIs, tens of thousands of Type 2 MAC/IPs), control-plane convergence speed and CPU stability depend on **BGP Update-Group packing** and **Peer-Template uniformity**. On Cisco NX-OS, neighbors sharing identical outbound EVPN policy via `template peer` are grouped into a single **BGP Update-Group**, formatting each NLRI once instead of once per neighbor. Pairing peer templates with **BGP Next-Hop Tracking (NHT)**, **Graceful Restart**, and **NVE hold-down / host-reachability timers** prevents control-plane storms during Spine RR upgrades—and gives operators a deterministic triage runbook for the three classic EVPN failure modes: (1) missing routes on RR, (2) `Established` session with zero prefixes, and (3) routes stuck prior to forwarding.',
    keyConcepts: [
      { term: 'Peer Templates & BGP Update-Group Packing', detail: 'Every unique outbound `route-map`, `send-community`, or `next-hop` setting splits a neighbor into a separate BGP Update-Group, forcing the Spine RR CPU to re-serialize thousands of updates per group. Standardizing every Leaf under one `template peer EVPN-CLIENTS` maximizes packing efficiency and cuts convergence time.' },
      { term: 'Event-Driven Next-Hop Tracking (NHT) & BGP PIC', detail: 'Instead of waiting 60 seconds for the legacy BGP scanner, NX-OS BGP registers all EVPN Next-Hops (`Loopback1` `/32`s) with **URIB Next-Hop Tracking**. When an underlay VTEP fails completely, URIB notifies BGP immediately, triggering sub-second withdrawal or failover to a backup vPC/Border path.' },
      { term: 'Graceful Restart & `graceful-shutdown` During Spine Maintenance', detail: 'Before reloading or upgrading a Spine RR, ensure `graceful-restart` is active (or leverage the second Spine RR without session drop). For graceful Leaf maintenance, `graceful-shutdown` (RFC 8326, `GSHUT` community) or `isolate` drains traffic cleanly before removing `nve1`.' }
    ],
    architectureDetails: [
      { term: 'Triage Playbook 1: RR Missing Routes', title: 'Triage Playbook 1: RR Missing Routes', detail: 'Check `show bgp l2vpn evpn summary` on Spine RR -> if `PfxRcd = 0`: verify `retain route-target all` on Spine, then check Leaf `show bgp l2vpn evpn neighbors <rr> advertised-routes` to verify Leaf actually exported routes (`l2route` populated, `send-community extended` active).' },
      { term: 'Triage Playbook 2: Established Session Without Prefixes', title: 'Triage Playbook 2: Established Session Without Prefixes', detail: 'Verify `address-family l2vpn evpn` is active on **both** peers (`show bgp l2vpn evpn neighbors <ip>` capabilities). An IPv4-only session shows `Established` in `show bgp summary` while `show bgp l2vpn evpn summary` shows `No neighbor` or `0` prefixes!' },
      { term: 'Triage Playbook 3: Scale Convergence Bottlenecks', title: 'Triage Playbook 3: Scale Convergence Bottlenecks', detail: 'Watch `show bgp l2vpn evpn update-group` and `show bgp process` for `InQ` / `OutQ` backlogs and fragmented update-groups caused by per-neighbor custom `route-map` overrides on Spine RRs.' },
      { term: 'Precondition, Risk & Deterministic Rollback', title: 'Precondition, Risk & Deterministic Rollback', detail: 'Never run `clear bgp *` (hard reset) on a Spine RR in production—it tears down every Leaf session simultaneously. Always target a single neighbor (`clear bgp l2vpn evpn <ip> soft`) and snapshot `checkpoint pre-bgp-scale` before tuning templates or timers.' }
    ],
    cliConfigs: [
      {
        title: 'Scalable Spine RR Peer-Template, Update-Group Optimization & Graceful Restart (Simulated evidence)',
        label: 'Scalable Spine RR Peer-Template, Update-Group Optimization & Graceful Restart (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
router bgp 65100
  router-id 10.255.0.101
  graceful-restart
  log-neighbor-changes
  address-family l2vpn evpn
    retain route-target all
  template peer EVPN-LEAF-CLIENTS
    remote-as 65100
    update-source loopback0
    timers 10 30
    address-family l2vpn evpn
      send-community extended
      route-reflector-client`
      },
      {
        title: 'Control-Plane Convergence & Triage Verification Suite (Simulated evidence)',
        label: 'Control-Plane Convergence & Triage Verification Suite (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn summary
show bgp l2vpn evpn update-group
show bgp l2vpn evpn neighbors 10.255.0.11 | egrep "BGP state|capabilities|InQ|OutQ|Prefixes"
show bgp l2vpn evpn statistics
! Confirm 1 unified Update-Group for all Leaves, InQ/OutQ = 0, and uniform PfxRcd`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn update-group` places all Leaf clients inside one shared Update-Group, `InQ` and `OutQ` sit at `0`, `graceful-restart` capability shows `advertised and received`, and Spine RR CPU stays low during fabric-wide MAC churn.',
    troubleshooting: [
      {
        symptom: 'Control-plane convergence after a Spine RR reload or mass VM boot takes minutes, with high `bgpd` CPU',
        causes: [
          'Every Leaf neighbor on the Spine RR was configured individually with slight policy differences, fracturing BGP into dozens of single-peer Update-Groups.',
          '`soft-reconfiguration inbound` or excessive BGP debugs remain active on the Spine RR.'
        ],
        resolution: [
          'Inspect `show bgp l2vpn evpn update-group` and consolidate all Leaves onto one identical `template peer`.',
          'Remove `soft-reconfiguration inbound` and disable any lingering `debug bgp` sessions.'
        ]
      },
      {
        symptom: 'BGP neighbor is `Established`, yet `show bgp l2vpn evpn summary` shows `0` prefixes exchanged or neighbor missing from EVPN summary',
        causes: [
          'Session only negotiated `ipv4 unicast` because `address-family l2vpn evpn` was missing on one side, or `retain route-target all` was omitted on the Spine RR.',
          'All Leaves lack active `evpn -> vni` or `vrf` EVPN RT export configuration, so `l2route` pushes zero routes to BGP.'
        ],
        resolution: [
          'Verify `L2VPN EVPN` and `Extended community` capabilities in `show bgp neighbors <ip>`.',
          'Walk the 3-step triage: check Spine `retain route-target all` -> check Leaf `advertised-routes` -> check Leaf `show l2route evpn mac all`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Optimizing BGP Update-Groups and Executing EVPN Session Triage',
      objectives: [
        'Verify Update-Group consolidation using `template peer` on a Spine RR',
        'Execute a structured 3-scenario control-plane triage (missing RR routes, empty Established session, stalled import)'
      ],
      steps: [
        'Configure Leaf-1 and Leaf-2 on Spine-1 using `template peer EVPN-LEAF-CLIENTS` and verify `show bgp l2vpn evpn update-group` places both peers in the same Update-Group.',
        'Temporarily attach an outbound dummy `route-map` to Leaf-2 only on Spine-1 and observe `update-group` split into two groups; remove it to restore unified packing.',
        'Run `show bgp l2vpn evpn summary`, `show bgp l2vpn evpn statistics`, and `show bgp l2vpn evpn neighbors <ip>` to build a baseline health checklist.'
      ]
    },
    interviewQA: [
      { q: 'How do BGP `template peer` policies speed up EVPN convergence on a Spine Route Reflector?', a: 'B1-B2: Grouping leaves under one identical peer template lets BGP build each routing update once and copy it to all leaves in the same Update-Group. Senior Detail: BGP packs neighbors with identical outbound policies into one Update-Group (`show bgp l2vpn evpn update-group`). Instead of formatting 50,000 EVPN updates separately for 64 leaves, the Spine RR serializes the update once per Update-Group, cutting CPU load and convergence time dramatically.', difficulty: 'Foundation' },
      { q: 'Why must you NEVER run `clear bgp *` (hard reset) on a Spine RR during an EVPN troubleshooting session?', a: 'B1-B2: A hard reset disconnects every Leaf in the data center at once and triggers a massive control-plane storm when all sessions reconnect. Senior Detail: Use `clear bgp l2vpn evpn <specific-peer-ip> soft in` or `soft out` (leveraging Route Refresh) so TCP port 179 stays `Established` and only policy re-evaluation occurs on the targeted peer.', difficulty: 'Intermediate' },
      { q: 'How does BGP Next-Hop Tracking (NHT) improve EVPN failover when a remote Leaf VTEP completely loses all uplinks?', a: 'B1-B2: Instead of waiting up to 60 seconds for a periodic BGP scan, NHT tells BGP right away when the underlay route to that VTEP disappears. Senior Detail: BGP registers every EVPN Next-Hop (`Loopback1` `/32`) with URIB. The instant OSPF/IS-IS/underlay-eBGP removes the `/32` route for a failed Leaf or Border VTEP, URIB notifies BGP immediately so BGP invalidates the failed Next-Hop and fails over to a backup vPC/Border path in sub-seconds.', difficulty: 'Senior' },
      { q: 'Walk through your exact triage workflow when a newly racked Leaf shows `Established` to both Spine RRs with `PfxRcd = 0`.', a: 'B1-B2: Confirm `L2VPN EVPN` capability negotiated on both ends, check `retain route-target all` on the Spines, and verify local VNIs/VRFs exist on the Leaves. Senior Detail: (1) Run `show bgp l2vpn evpn neighbors <rr>` to confirm `L2VPN EVPN` and `Extended community` are both `advertised and received`. (2) On Spine RR, verify `retain route-target all` and check `advertised-routes` toward the new Leaf. (3) On the new Leaf, verify `evpn -> vni` / `vrf` RTs exist and `show bgp l2vpn evpn` is not dropping routes for `(inaccessible)` `Loopback1` Next-Hops.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Unicast Routing Guide (Advanced BGP)', url: REFS.nxBgpGuide },
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn }
    ]
  });
})();
