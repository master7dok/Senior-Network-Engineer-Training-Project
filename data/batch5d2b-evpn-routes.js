/**
 * Batch 5D.2B VXLAN & BGP EVPN Expert Masterclass — Module E (15 Topics):
 * - Category: evpn-vxlan-masterclass
 * - Subcategory: evpn-route-types (15 topics, IDs evpn5d2b-rt-*)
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

  const SUB_RT = {
    id: 'evpn-route-types',
    name: 'EVPN Route Types & Route Interpretation',
    summary: 'Principal-grade mastery of EVPN Route Types 1–5 (RFC 7432/8365/9136/8584), NLRI decoding, MAC Mobility, Router MAC & Encapsulation extended communities, NX-OS vs RFC nuances, BGP/L2RIB table reading, missing/unimported/stale triage, and multi-route interpretation drills.'
  };

  const REFS = {
    nxVxlanEvpn104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    nxVxlanOverview104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_overview_of_vxlan_bgp_evpn.html',
    nxVxlanMultihome104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_evpn_multihoming.html',
    nxVxlanExternal104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_external_routing_connections_vxlan.html',
    nxVxlanVerif104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_verifying_vxlan_bgp_evpn.html',
    rfc7432: 'https://www.rfc-editor.org/rfc/rfc7432',
    rfc8365: 'https://www.rfc-editor.org/rfc/rfc8365',
    rfc9136: 'https://www.rfc-editor.org/rfc/rfc9136',
    rfc8584: 'https://www.rfc-editor.org/rfc/rfc8584'
  };

  // =========================================================================
  // 1. evpn5d2b-rt-route-types-applicability
  // =========================================================================
  addTopic(cisco, CAT, SUB_RT, {
    id: 'evpn5d2b-rt-route-types-applicability',
    title: 'EVPN Route Types 1–5 Applicability: Why Healthy Fabrics Never Need Every Route Type',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Build an architectural applicability matrix across RFC 7432 and RFC 9136 Route Types 1–5 so you know instantly which route types must exist for a given NX-OS topology and which ones are intentionally absent.',
    tags: ['EVPN', 'Route Types 1-5', 'RFC 7432', 'RFC 9136', 'NX-OS 10.4', 'vPC Anycast VTEP'],
    overview: 'One of the most common diagnostic mistakes senior engineers make when first inspecting `show bgp l2vpn evpn` on a Cisco Nexus 9000 fabric is assuming that a healthy EVPN control plane must contain all five Route Types (1 through 5). In reality, **EVPN Route Types are feature-driven, not universally mandatory**. A standard **vPC Anycast VTEP** Symmetric IRB fabric running **Ingress Replication** or **Underlay Multicast BUM** operates completely normally with **Route Types 2, 3, and 5** (or even just Types 2 and 3 in pure L2-only fabrics), while **Route Types 1 and 4 are completely absent** because vPC replaces 10-byte Ethernet Segment Identifiers (ESI) with a shared secondary Anycast VTEP IP and Peer-Link synchronization. Conversely, an **EVPN Multi-Homing (ESI-LAG)** fabric generates Types 1 and 4 for every multi-homed port-channel, whereas a pure L2 stretched fabric without IRB or external Border routing may have zero Type 5 routes. Knowing the exact applicability conditions prevents wasted troubleshooting and exposes genuine control-plane gaps.',
    keyConcepts: [
      { term: 'L2-Only vs Symmetric IRB vs External Border Matrix', detail: 'A Layer 2-only VXLAN EVPN fabric (no SVI/L3VNI) requires **Type 2 (MAC-only)** for unicast bridging and **Type 3 (IMET)** when using Ingress Replication (or underlay multicast signaling). Enabling Symmetric IRB adds **Type 2 (MAC/IP)** for host `/32`/`/128` routing; adding external L3Out/Border peering or subnet advertisement adds **Type 5 (IP Prefix)**.' },
      { term: 'Why Route Types 1 & 4 Are Absent in Cisco vPC Anycast VTEP', detail: 'RFC 7432 defines Route Type 1 (Ethernet A-D) and Route Type 4 (Ethernet Segment) specifically for **ESI-based multi-homing** (aliasing, mass withdrawal, and DF election). In Cisco NX-OS **vPC Anycast VTEP**, both vPC peers share one logical NVE secondary IP (`10.255.254.1`) and synchronize MAC/ARP/BUM split-horizon over the vPC Peer-Link—so ESI stays `0` and Types 1/4 are never originated.' },
      { term: 'Type 3 IMET Presence Under Multicast vs Ingress Replication', detail: 'In Cisco NX-OS 10.4(x), configuring `ingress-replication protocol bgp` under an L2VNI forces every VTEP to originate a **Type 3 IMET** route carrying the PMSI Tunnel Attribute (Ingress Replication). Under **Underlay ASM/Bidir Multicast (`mcast-group`)**, NX-OS uses PIM/IGMP in the underlay to build the BUM distribution tree; Type 3 is typically not required for data-plane BUM replication unless explicitly configured/hybridized.' }
    ],
    architectureDetails: [
      { term: 'Architectural Applicability Baseline', title: 'Architectural Applicability Baseline', detail: 'Before declaring a route "missing," classify the fabric along four axes: (1) Redundancy mode (vPC Anycast VTEP vs EVPN ESI Multi-Homing vs standalone Leaf), (2) Forwarding scope (L2-only VNI vs Symmetric IRB L3VNI), (3) BUM replication mode (Ingress Replication vs Underlay Multicast), and (4) External connectivity (Border Leaf L3Out / DCI).' },
      { term: 'Single-Homed Leaf vs Multi-Homed Leaf Expectations', title: 'Single-Homed Leaf vs Multi-Homed Leaf Expectations', detail: 'Even in an EVPN ESI Multi-Homing fabric (`evpn esi multihoming`), standalone single-attached server ports keep `ESI = 0000.0000.0000.0000.0000` and do not originate Type 1 or Type 4 routes—only port-channels assigned a non-zero `ethernet-segment` ESI originate them.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never enable `evpn esi multihoming` on a leaf running `feature vpc` to "force" Type 1/4 routes into BGP. NX-OS treats vPC Anycast VTEP and EVPN ESI Multi-Homing as mutually exclusive multi-homing control planes on the same leaf pair; mixing them causes NVE/port-channel rejection or severe BUM loops.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Always capture `checkpoint pre-evpn-rt-audit` and baseline `show bgp l2vpn evpn summary` / `show nve peers` counts before altering `member vni` replication modes (`ingress-replication` vs `mcast-group`) or `evpn` VNI RTs; restore via `rollback running-config checkpoint pre-evpn-rt-audit` if BUM or L3 reachability degrades.' }
    ],
    cliConfigs: [
      {
        title: 'Route-Type Presence Audit Across BGP EVPN & NVE Modes (Simulated evidence)',
        label: 'Route-Type Presence Audit Across BGP EVPN & NVE Modes (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify active VTEP mode (vPC Anycast vs standalone), BUM mode, and EVPN route-type counts
show bgp l2vpn evpn summary
show bgp l2vpn evpn | include "^\\*>|^\\* i" | count
show bgp l2vpn evpn route-type 1
show bgp l2vpn evpn route-type 2
show bgp l2vpn evpn route-type 3
show bgp l2vpn evpn route-type 4
show bgp l2vpn evpn route-type 5
show nve interface nve 1 detail
show nve vni`
      },
      {
        title: 'Verifying Why Types 1/4 Are Absent on a Healthy vPC Anycast Leaf (Simulated evidence)',
        label: 'Verifying Why Types 1/4 Are Absent on a Healthy vPC Anycast Leaf (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief
show running-config interface nve1
! Expected on vPC Anycast VTEP: primary-ip (PIP) + secondary-ip (VIP) on loopback1
! Expected in BGP EVPN: Types 2, 3 (if IR), and 5 present; Types 1 and 4 = 0 entries
show bgp l2vpn evpn route-type 2 | head lines 15
show bgp l2vpn evpn route-type 5 | head lines 15`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On a healthy Cisco NX-OS 10.4(x) vPC Anycast VTEP fabric using Ingress Replication and Symmetric IRB, `show bgp l2vpn evpn route-type 2`, `route-type 3`, and `route-type 5` return populated NLRI entries, while `route-type 1` and `route-type 4` legitimately return zero entries without impacting forwarding or failover.',
    comparisonTable: {
      title: 'EVPN Route Types 1–5 Applicability Matrix (Cisco NX-OS 10.4(x))',
      headers: ['Route Type', 'RFC Name', 'Required in vPC Anycast VTEP?', 'Required in EVPN ESI-MH?', 'Primary Forwarding / Control Role'],
      rows: [
        ['Type 1', 'Ethernet Auto-Discovery (per-ESI / per-EVI)', 'No (0 routes expected)', 'Yes (per multi-homed ESI)', 'Aliasing ECMP, Mass Withdrawal, Split-Horizon'],
        ['Type 2 (MAC)', 'MAC/IP Advertisement (IP len = 0)', 'Yes (all L2VNIs)', 'Yes (all L2VNIs)', 'Remote L2 MAC reachability via L2VNI'],
        ['Type 2 (MAC/IP)', 'MAC/IP Advertisement (IP len = 32/128)', 'Yes (with IRB + ARP suppression)', 'Yes (with IRB + ARP suppression)', 'Host /32 or /128 L3 reachability + ARP suppression cache'],
        ['Type 3', 'Inclusive Multicast Ethernet Tag (IMET)', 'Yes with Ingress Replication; No with ASM/Bidir', 'Yes with Ingress Replication', 'Auto-discovers remote VTEPs for BUM replication list'],
        ['Type 4', 'Ethernet Segment (ES)', 'No (0 routes expected)', 'Yes (per multi-homed ESI)', 'ESI discovery & Designated Forwarder (DF) election'],
        ['Type 5', 'IP Prefix Route (RFC 9136)', 'Yes (external/subnet prefixes in L3VNI)', 'Yes (external/subnet prefixes in L3VNI)', 'IPv4/IPv6 subnet & external L3Out routing over L3VNI']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Operations team escalates P1 ticket claiming "BGP EVPN is broken because Route Type 1 and Type 4 tables are empty"',
        causes: [
          'Fabric is deployed in Cisco vPC Anycast VTEP mode (`interface nve1` backed by `loopback1` with secondary Anycast IP), which never uses ESI or Types 1/4.',
          'Runbook copied from an EVPN ESI Multi-Homing or Junos/Arista ESI-LAG environment without accounting for NX-OS vPC architecture.'
        ],
        resolution: [
          'Confirm `show vpc brief` and `show nve interface nve 1 detail` show vPC Anycast VIP operation.',
          'Verify active traffic via `route-type 2`, `route-type 3` (if IR), `route-type 5`, and `show nve peers` rather than hunting for Type 1/4.'
        ]
      },
      {
        symptom: 'Leaf in Ingress Replication fabric receives zero BUM traffic across L2VNI 10010 despite healthy BGP EVPN session',
        causes: [
          'L2VNI 10010 was configured with `mcast-group` on some leaves and `ingress-replication protocol bgp` on others, causing mismatched Type 3 IMET origination.',
          'Type 3 IMET route was filtered by an outbound/inbound route-map or missing L2VNI `route-target`.'
        ],
        resolution: [
          'Standardize BUM mode across all VTEPs for VNI 10010 (`show nve vni 10010 detail`).',
          'Check `show bgp l2vpn evpn route-type 3` to verify every participating VTEP originates and imports a `[3]:[0]:[32]:[<VTEP-IP>]` route.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Classifying Route-Type Expectations Across Four Fabric Profiles',
      objectives: [
        'Map four real-world NX-OS fabric profiles to the exact subset of Route Types 1–5 expected in BGP',
        'Distinguish intentional absence of Type 1/4/3/5 from true control-plane failures'
      ],
      steps: [
        'Profile A (vPC Anycast VTEP + Underlay ASM Multicast + L2-only): list expected Route Types and explain why Types 1, 3, 4, and 5 are absent.',
        'Profile B (vPC Anycast VTEP + Ingress Replication + Symmetric IRB + Border Leaf L3Out): verify Types 2, 3, and 5 are mandatory.',
        'Profile C (EVPN ESI Multi-Homing + Ingress Replication + Symmetric IRB): verify all five Route Types 1–5 appear and document which physical trigger creates each.'
      ]
    },
    interviewQA: [
      { q: 'Why does a healthy Cisco Nexus 9000 vPC EVPN fabric typically show zero Route Type 1 and Route Type 4 entries?', a: 'B1-B2: Because Cisco vPC uses a shared Anycast VTEP IP and Peer-Link instead of ESI multi-homing, so Types 1 and 4 are not needed. Senior Detail: RFC 7432 Route Types 1 and 4 exist to manage 10-byte Ethernet Segment Identifiers (ESI) for aliasing, mass withdrawal, and Designated Forwarder election. In NX-OS vPC Anycast VTEP, both vPC peers share one secondary NVE IP and synchronize MAC/ARP/BUM split-horizon via CFS over the vPC Peer-Link, leaving ESI at 0.', difficulty: 'Foundation' },
      { q: 'Under what exact fabric design can a healthy VXLAN EVPN leaf have Route Type 2 without Route Type 3 or Route Type 5?', a: 'B1-B2: An L2-only fabric using underlay multicast for BUM traffic and no L3VNI or external routing only needs Route Type 2. Senior Detail: When `member vni 10010` uses `mcast-group 239.1.1.10` rather than `ingress-replication protocol bgp`, BUM replication relies on underlay PIM/IGMP trees rather than Type 3 IMET routes; if there is no SVI/L3VNI or Border L3Out, neither Type 2 MAC/IP host routes nor Type 5 IP Prefix routes are generated.', difficulty: 'Intermediate' },
      { q: 'Why would an engineer see Route Type 2 MAC-only entries for a VLAN while Route Type 2 MAC/IP entries are missing?', a: 'B1-B2: Either the VLAN has no active L3 Anycast Gateway SVI/ARP suppression, or hosts are silent at Layer 3. Senior Detail: MAC-only Type 2 is triggered as soon as a bridge domain learns a source MAC in L2RIB. Generating the combined MAC/IP Type 2 route requires an L3 SVI (with `fabric forwarding mode anycast-gateway`) or ARP suppression cache entry (`host-reachability protocol bgp` + `suppress-arp`) observing an ARP/ND exchange for that IP.', difficulty: 'Senior' },
      { q: 'How do you prevent a junior NOC engineer from misdiagnosing an absent Route Type in an automated health check?', a: 'B1-B2: Build validation checks around the fabric profile instead of blindly requiring all five EVPN route types. Senior Detail: Encode topology intent into pre/post-change assertions: assert Type 1/4 only on nodes configured with non-zero ESIs, assert Type 3 only on VNIs configured with `ingress-replication protocol bgp`, assert Type 5 only in VRFs exporting subnets or Border prefixes, and always validate L2VNI/L3VNI RT import parity.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) VXLAN BGP EVPN Overview', url: REFS.nxVxlanOverview104 },
      { label: 'RFC 7432 — BGP MPLS-Based Ethernet VPN', url: REFS.rfc7432 },
      { label: 'RFC 9136 — IP Prefix Advertisement in EVPN', url: REFS.rfc9136 }
    ]
  });

  // =========================================================================
  // 2. evpn5d2b-rt-type1-ethernet-ad
  // =========================================================================
  addTopic(cisco, CAT, SUB_RT, {
    id: 'evpn5d2b-rt-type1-ethernet-ad',
    title: 'Route Type 1 (Ethernet Auto-Discovery): Per-ESI & Per-EVI, Aliasing, Mass Withdrawal & vPC Boundary',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master all 13 operational dimensions of EVPN Route Type 1—separating Ethernet A-D per-ESI (Mass Withdrawal & Split-Horizon ESI Label) from Ethernet A-D per-EVI (All-Active Aliasing) and contrasting ESI-LAG against NX-OS vPC.',
    tags: ['Route Type 1', 'Ethernet A-D', 'Aliasing', 'Mass Withdrawal', 'Split-Horizon', 'ESI-LAG'],
    overview: 'RFC 7432 **Route Type 1 (Ethernet Auto-Discovery / Ethernet A-D)** solves three critical multi-homing problems on **ESI-based multi-homed Ethernet Segments** (non-vPC): (1) **All-Active Aliasing**—allowing a remote VTEP to load-balance traffic across all multi-homed PEs attached to an ESI even if only one PE learned the host MAC; (2) **Fast Mass Withdrawal**—withdrawing a single per-ESI Type 1 route upon port-channel failure instead of flushing thousands of individual Type 2 MAC routes; and (3) **Split-Horizon filtering**—signaling an **ESI Label (`0x0601`)** so BUM frames bounced back to a peer PE on the same ES are dropped. Critically, Type 1 comes in **two distinct subtypes** differentiated by the **Ethernet Tag ID** (`0xFFFFFFFF` MAX-ET for per-ESI; `0` or VLAN/VNI tag for per-EVI).',
    keyConcepts: [
      { term: 'Dimensions 1–3: Purpose, Generating Device & Conditions', detail: '**Purpose**: Enable All-Active ECMP Aliasing, Mass Withdrawal, and Split-Horizon signaling across multi-homed PEs. **Generating device**: Each PE/Leaf participating in a non-zero 10-byte Ethernet Segment (`ESI != 0`)—specifically **EVPN ESI Multi-Homing** leaves (`evpn esi multihoming`), NOT vPC Anycast VTEPs. **Conditions**: Non-zero ESI configured on an active LACP port-channel (`evpn multihoming` / `ethernet-segment`), port-channel operational UP, and at least one active L2VNI/EVI bound to that trunk.' },
      { term: 'Dimensions 4–7: NLRI Fields, RD, RT & Next-Hop', detail: '**NLRI fields**: `RD (8B) | ESI (10B) | Ethernet Tag ID (4B) | MPLS Label/VNI (3B)`. For **Ethernet A-D per-ESI**, `Eth Tag = 0xFFFFFFFF` (`4294967295`) and Label is 0 (carries `ESI Label Extended Community 0x0601` for split-horizon). For **Ethernet A-D per-EVI**, `Eth Tag = 0` (VLAN-based) or VLAN ID (VLAN-aware bundle) and Label = L2VNI. **RD**: Per-ES/chassis RD (per-ESI) or L2VNI EVI RD (per-EVI). **RT**: All L2VNI RTs associated with the ES (per-ESI) or the specific L2VNI RT (per-EVI). **Next-hop**: Unique VTEP Primary IP (PIP) of the originating Leaf (never a shared Anycast VIP).' },
      { term: 'Dimensions 8–9: Forwarding-Plane Tie & Receiving-Device Interpretation', detail: '**Forwarding-plane tie**: Remote VTEP builds an ECMP overlay adjacency list per `{ESI, L2VNI}` pointing to every VTEP advertising valid per-EVI + per-ESI Type 1 for that ESI, binding Type 2 MACs pointing to that ESI into an ECMP NVE next-hop group. **Receiving-device interpretation**: When Leaf-3 receives a Type 2 MAC with `ESI = 0001...0001` only from Leaf-1, but holds Type 1 per-EVI and per-ESI routes for `ESI = 0001...0001` from both Leaf-1 and Leaf-2, Leaf-3 **aliases** (ECMP hashes) unicast flows to both Leaf-1 and Leaf-2. If Leaf-1 withdraws its per-ESI Type 1 route, Leaf-3 immediately removes Leaf-1 from the ESI ECMP bucket without waiting for thousands of Type 2 withdrawals.' }
    ],
    architectureDetails: [
      { term: 'Dimensions 10–12: Absence Symptoms, Evidence & Troubleshooting', title: 'Dimensions 10–12: Absence Symptoms, Evidence & Troubleshooting', detail: '**Failure symptoms when absent** (in an ESI-MH fabric): Traffic toward a dual-homed server flows single-path to whichever leaf learned the MAC (Aliasing broken), link failure causes multi-second blackholing while Type 2 MACs withdraw one-by-one (Mass Withdrawal broken), or BUM traffic loops back onto the dual-homed server if per-ESI split-horizon fails. **Expected evidence**: `show bgp l2vpn evpn route-type 1` displays both `[1]:[esi]:[4294967295]` (per-ESI) and `[1]:[esi]:[0]` (per-EVI) from each ESI peer. **Troubleshooting**: Inspect `show nve ethernet-segment`, confirm matching 10-byte ESI across peers, verify `evpn esi multihoming` is active, and verify L2VNI RT import parity.' },
      { term: 'Dimension 13: Platform & NX-OS 10.4(x) Release Limits', title: 'Dimension 13: Platform & NX-OS Release Limits', detail: '**Platform/NX-OS release limits**: Cisco NX-OS supports EVPN ESI Multi-Homing (`evpn esi multihoming`) on Nexus 9300-EX/FX/FX2/FX3/GX Cloud Scale switches (typically NX-OS 9.3(5)+ / 10.x), requires **Ingress Replication** for BUM (no multicast underlay BUM with ESI-MH on NX-OS), and is **mutually exclusive with `feature vpc`** on the same switch. Most enterprise Nexus 9000 deployments instead use **vPC Anycast VTEP**, where Type 1 is deliberately omitted.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never assign identical non-zero ESI values to unrelated servers across different leaf pairs, and never configure `evpn esi multihoming` on a switch with active vPC domains. Duplicate ESIs across unrelated segments cause catastrophic false Aliasing and blackhole traffic to wrong racks.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture `checkpoint pre-esi-type1` before assigning or modifying `evpn multihoming` / `ethernet-segment` ESIs on port-channels. If Aliasing or DF election destabilizes host reachability, shut down the newly added ES member port-channel or roll back via `rollback running-config checkpoint pre-esi-type1`.' }
    ],
    cliConfigs: [
      {
        title: 'EVPN ESI Multi-Homing Type 1 Configuration on Non-vPC Nexus Leaf (Simulated evidence)',
        label: 'EVPN ESI Multi-Homing Type 1 Configuration on Non-vPC Nexus Leaf (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2, Non-vPC ESI-MH) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Mutually exclusive with 'feature vpc' on the same leaf
evpn esi multihoming
!
interface port-channel10
  switchport mode trunk
  switchport trunk allowed vlan 10,20
  lacp suspend-individual
  evpn multihoming
    ethernet-segment 0001.0001.0001.0001.0010`
      },
      {
        title: 'Inspecting Route Type 1 Per-ESI & Per-EVI in BGP & L2RIB (Simulated evidence)',
        label: 'Inspecting Route Type 1 Per-ESI & Per-EVI in BGP & L2RIB (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn route-type 1
show bgp l2vpn evpn 0001.0001.0001.0001.0010
show nve ethernet-segment esi 0001.0001.0001.0001.0010
show l2route evpn ead-es all
show l2route evpn ead-evi all`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On an active EVPN ESI-MH leaf pair (`10.255.1.11` and `10.255.1.12`) sharing ESI `0001.0001.0001.0001.0010`, `show bgp l2vpn evpn route-type 1` displays per-ESI routes with Ethernet Tag `4294967295` (`0xFFFFFFFF`) carrying `ESI Label` and per-EVI routes with Ethernet Tag `0` carrying L2VNI `10010`, enabling remote VTEPs to ECMP-alias traffic to both leaves.',
    comparisonTable: {
      title: 'Route Type 1 Subtypes: Ethernet A-D per-ESI vs Ethernet A-D per-EVI',
      headers: ['Dimension', 'Ethernet A-D per-ESI', 'Ethernet A-D per-EVI'],
      rows: [
        ['Ethernet Tag ID', '0xFFFFFFFF (4294967295 / MAX-ET)', '0 (VLAN-based) or VLAN ID (VLAN-aware)'],
        ['NLRI Label / VNI Field', '0 (carries ESI Label in ExtComm 0x0601)', 'L2VNI (e.g., 10010)'],
        ['Route Targets Attached', 'List of RTs for all EVIs/L2VNIs on the ES', 'Single RT of that specific EVI/L2VNI'],
        ['Primary Operational Role', 'Mass Withdrawal + Split-Horizon (single-active/BUM)', 'All-Active Aliasing ECMP across multi-homed PEs'],
        ['Absent Impact in ESI-MH', 'Slow per-MAC teardown on link fail; BUM loop risk', 'Traffic pinned to single PE that learned MAC (no ECMP)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Remote Leaf sends all traffic for a dual-homed ESI-MH server to Leaf-1 only instead of ECMP load-balancing across Leaf-1 and Leaf-2',
        causes: [
          'Leaf-2 failed to originate Type 1 Ethernet A-D per-EVI (e.g., port-channel down, VLAN missing on trunk, or mismatched ESI bytes).',
          'Route Type 1 per-EVI was rejected by an inbound route-map or missing matching L2VNI Route Target.'
        ],
        resolution: [
          'Verify `show nve ethernet-segment` on both Leaf-1 and Leaf-2 shows identical 10-byte ESI and `State: Up`.',
          'Run `show bgp l2vpn evpn route-type 1` on the remote Leaf and confirm both `10.255.1.11` and `10.255.1.12` appear as valid next-hops for `[1]:[esi]:[0]`.'
        ]
      },
      {
        symptom: 'Port-channel link failure on an ESI-MH leaf causes 15–30 seconds of blackholing for 5,000 MACs behind the failed trunk',
        causes: [
          'Mass Withdrawal failed because per-ESI Type 1 (`Eth Tag = 4294967295`) was not present or was filtered on the Route Reflector.',
          'Peer leaf had `lacp suspend-individual` missing or link lingered logically UP despite server NIC failure.'
        ],
        resolution: [
          'Confirm per-ESI Type 1 routes (`[1]:[esi]:[4294967295]`) are advertised to and retained by all RRs and remote VTEPs.',
          'Configure `lacp suspend-individual` on ESI port-channels and test port shut to verify instantaneous per-ESI Type 1 withdrawal.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Decoding Type 1 Per-ESI vs Per-EVI for Aliasing & Mass Withdrawal',
      objectives: [
        'Differentiate `[1]:[esi]:[4294967295]` from `[1]:[esi]:[0]` in BGP EVPN outputs',
        'Trace how a single per-ESI withdrawal invalidates thousands of Type 2 MAC entries without per-MAC BGP updates'
      ],
      steps: [
        'Inspect a simulated `show bgp l2vpn evpn route-type 1` output containing two PEs sharing ESI `0001.0001.0001.0001.0010` across two L2VNIs (`10010`, `10020`).',
        'Identify which route carries the `0x0601` ESI Label Extended Community and explain why its `Eth Tag` is `4294967295`.',
        'Trace the remote VTEP forwarding decision when Leaf-1 loses its downstream trunk and withdraws only its per-ESI Type 1 route.'
      ]
    },
    interviewQA: [
      { q: 'What are the two subtypes of EVPN Route Type 1 and how do you tell them apart in a BGP table?', a: 'B1-B2: Route Type 1 has a per-ESI route and a per-EVI route, distinguished by their Ethernet Tag ID. Senior Detail: Ethernet A-D per-ESI sets `Ethernet Tag ID = 0xFFFFFFFF (4294967295)`, sets the NLRI label to `0`, and carries the ESI Label Extended Community (`0x0601`) plus RTs for all EVIs on that segment. Ethernet A-D per-EVI sets `Ethernet Tag ID = 0` (or VLAN ID) and encodes the L2VNI in the NLRI label.', difficulty: 'Foundation' },
      { q: 'How does EVPN Aliasing work using Route Type 1 per-EVI when only Leaf-1 has learned a server MAC?', a: 'B1-B2: Remote leaves see that both Leaf-1 and Leaf-2 advertise Type 1 for the same ESI, so they load-balance traffic to both leaves. Senior Detail: When Leaf-1 originates a Type 2 route with `ESI = X`, remote Leaf-3 checks its Type 1 table for `ESI = X`. Seeing valid per-EVI and per-ESI Type 1 routes from both Leaf-1 and Leaf-2, Leaf-3 builds an ECMP VXLAN adjacency across both VTEPs even though Leaf-2 never originated a Type 2 route for that MAC.', difficulty: 'Intermediate' },
      { q: 'How does Fast Mass Withdrawal eliminate per-MAC convergence delays during an ESI trunk outage?', a: 'B1-B2: Withdrawing one per-ESI Type 1 route tells all remote VTEPs to stop using that leaf for every MAC on that Ethernet Segment at once. Senior Detail: Instead of generating 10,000 BGP `MP_UNREACH_NLRI` Type 2 withdrawals, the failed PE immediately withdraws its single `[1]:[esi]:[4294967295]` per-ESI route. Remote VTEPs detect the missing per-ESI dependency and instantly prune that PE from the ECMP next-hop list for every Type 2 MAC matching that ESI.', difficulty: 'Senior' },
      { q: 'Why does Cisco NX-OS restrict EVPN ESI Multi-Homing (`evpn esi multihoming`) from coexisting with `feature vpc`?', a: 'B1-B2: Both technologies solve dual-homing differently—vPC uses a shared Anycast VTEP and Peer-Link, while ESI-MH uses BGP Types 1 and 4 and separate VTEP IPs. Senior Detail: vPC relies on a single Anycast VIP in `nve1` and Peer-Link CFS split-horizon (`feature vpc`), whereas ESI-MH requires unique PIP VTEP next-hops per PE, Type 1 ESI Label split-horizon, and Type 4 DF election over Ingress Replication. Running both on one leaf creates incompatible NVE/DF/split-horizon state.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN EVPN Multi-Homing', url: REFS.nxVxlanMultihome104 },
      { label: 'RFC 7432 — Section 7.1 Ethernet Auto-Discovery Route & Section 8.2/8.4', url: REFS.rfc7432 },
      { label: 'RFC 8365 — VXLAN EVPN Multi-Homing Encapsulation', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 3. evpn5d2b-rt-type2-mac-only
  // =========================================================================
  addTopic(cisco, CAT, SUB_RT, {
    id: 'evpn5d2b-rt-type2-mac-only',
    title: 'Route Type 2 (MAC-Only): L2VNI NLRI, L2RIB-to-BGP Generation & Unicast Bridging Tie',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Examine all 13 dimensions of EVPN Route Type 2 MAC-only advertisements—tracing how local bridge learning enters L2RIB, publishes into BGP EVPN with one L2VNI label and one RT, and programs remote VTEP MAC tables.',
    tags: ['Route Type 2', 'MAC-Only', 'L2VNI', 'L2RIB', 'BGP EVPN', 'VXLAN Bridging'],
    overview: 'EVPN **Route Type 2 (MAC/IP Advertisement)** operates in two forms: **MAC-only** (where IP Address Length = `0`) and **MAC/IP** (where IP Address Length = `32` or `128`). The **MAC-only** variant is the foundational Layer 2 control-plane record of BGP EVPN: it replaces classical VXLAN flood-and-learn data-plane source-MAC learning across the underlay with deterministic BGP advertisement. Every time a Nexus leaf learns a local host MAC in a VXLAN-mapped VLAN, hardware MAC learning (`mac address-table`) notifies **L2RIB (`l2route`)**, which injects a local MAC route into BGP `l2vpn evpn` tagged with **only one label (the L2VNI)** and **only one Route Target (the L2VNI RT)**.',
    keyConcepts: [
      { term: 'Dimensions 1–3: Purpose, Generating Device & Conditions', detail: '**Purpose**: Advertise Layer 2 MAC reachability across a stretched VXLAN L2VNI without flooding unknown unicast across the underlay. **Generating device**: The ingress VTEP Leaf (or vPC VTEP pair) that locally learns the host MAC on an access/trunk port. **Conditions**: `feature vn-segment-vlan-based`, `feature nv overlay`, `nv overlay evpn`, VLAN mapped to `vn-segment <L2VNI>`, `member vni <L2VNI>` active on `interface nve1`, `evpn -> vni <L2VNI> l2` configured with valid `rd`/`route-target`, and `host-reachability protocol bgp` enabled on `nve1`.' },
      { term: 'Dimensions 4–7: NLRI Fields, RD, RT & Next-Hop', detail: '**NLRI fields**: `RD (8B) | ESI (10B, 0 in vPC) | Ethernet Tag ID (4B, 0) | MAC Addr Len (1B, 48) | MAC Addr (6B) | IP Addr Len (1B, 0) | IP Addr (0B) | MPLS Label1 / L2VNI (3B)`. **RD**: L2VNI-specific Route Distinguisher (`evpn -> vni <L2VNI> l2 -> rd auto`, encoded as `<RouterID>:<32767+VLAN>` or `<VTEP-IP>:<VLAN>`). **RT**: Single L2VNI Route Target (`route-target export auto`, e.g., `<ASN>:<L2VNI>`). **Next-hop**: Originating VTEP Loopback IP (shared Anycast VIP for vPC VTEPs; PIP for single-homed leaves).' },
      { term: 'Dimensions 8–9: Forwarding-Plane Tie & Receiving-Device Interpretation', detail: '**Forwarding-plane tie**: Remote Leaf imports the route into its matching L2VNI, passes it from BGP -> L2RIB -> UFD/L2FM (`mac address-table`), and programs hardware with `{VLAN -> MAC -> VXLAN L2VNI + Outer Dest IP = Next-Hop VTEP + Outer DMAC = Underlay Spine}`. **Receiving-device interpretation**: Remote Leaf compares the L2VNI RT against its local `evpn -> vni <L2VNI> l2 -> route-target import` list; if matched, it installs the MAC as `NVE` (`nve1` peer IP) so intra-subnet Layer 2 frames encapsulate directly into VXLAN UDP/4789 without ARP/unknown-unicast flooding.' }
    ],
    architectureDetails: [
      { term: 'Dimensions 10–12: Absence Symptoms, Evidence & Troubleshooting', title: 'Dimensions 10–12: Absence Symptoms, Evidence & Troubleshooting', detail: '**Failure symptoms when absent**: Remote leaves never install the MAC in `show mac address-table`, forcing continuous unknown-unicast flooding over BUM (`Type 3`/multicast) or silent L2 drops if unknown-unicast flooding is suppressed. **Expected evidence**: `show bgp l2vpn evpn route-type 2` shows `[2]:[0]:[0]:[48]:[<mac>]:[0]:[0.0.0.0]/216` with one label (`<L2VNI>`) and one RT (`<ASN>:<L2VNI>`), and `show l2route evpn mac all` shows `Prod: BGP` on remote leaves. **Troubleshooting**: Confirm `host-reachability protocol bgp` on `nve1`, confirm `evpn -> vni <L2VNI> l2` exists, verify `show l2route evpn mac all` on the local leaf (`Prod: Local`), and check RT import/export parity.' },
      { term: 'Dimension 13: Platform & NX-OS 10.4(x) Release Limits', title: 'Dimension 13: Platform & NX-OS Release Limits', detail: '**Platform/NX-OS release limits**: Requires Nexus 9300/9500 Cloud Scale platforms supporting VXLAN BGP EVPN in NX-OS 10.4(x). Note that **both** `member vni <L2VNI>` under `interface nve1` **and** `vni <L2VNI> l2` under `evpn` are mandatory; if `evpn -> vni <L2VNI> l2` is missing, NVE may appear up for flood-and-learn, yet zero Type 2 MAC routes ever enter BGP. Also, `host-reachability protocol bgp` must not be omitted on `nve1`.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Do not assume a MAC visible in `show mac address-table` automatically exists in BGP EVPN. If `host-reachability protocol bgp` is absent on `nve1` or the VLAN lacks an `evpn vni l2` stanza, NX-OS silently operates in local-only bridging without advertising the MAC to remote VTEPs.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Snapshot `checkpoint pre-l2vni-type2` before editing `evpn -> vni <L2VNI> l2` RDs/RTs or `interface nve1` VNI bindings. If remote L2 bridging breaks after a policy change, restore immediately via `rollback running-config checkpoint pre-l2vni-type2`.' }
    ],
    cliConfigs: [
      {
        title: 'Minimum NX-OS 10.4(x) Config to Originate Type 2 MAC-Only Routes (Simulated evidence)',
        label: 'Minimum NX-OS 10.4(x) Config to Originate Type 2 MAC-Only Routes (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
vlan 10
  vn-segment 10010
!
interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback1
  member vni 10010
    ingress-replication protocol bgp
!
evpn
  vni 10010 l2
    rd auto
    route-target import auto
    route-target export auto`
      },
      {
        title: 'Tracing Type 2 MAC-Only Pipeline: MAC Table -> L2RIB -> BGP -> Remote NVE (Simulated evidence)',
        label: 'Tracing Type 2 MAC-Only Pipeline: MAC Table -> L2RIB -> BGP -> Remote NVE (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show mac address-table vlan 10
show l2route evpn mac evi 10
show bgp l2vpn evpn route-type 2 | section "0050.5689.1101"
! Verify single label (10010), IP length 0 (/216), Encap=VXLAN (0x030c), and L2VNI RT (65100:10010)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On the local leaf, `show l2route evpn mac evi 10` lists `0050.5689.1101` with `Prod: Local`, while `show bgp l2vpn evpn` shows `[2]:[0]:[0]:[48]:[0050.5689.1101]:[0]:[0.0.0.0]/216` carrying `Label: 10010`, `RT:65100:10010`, and `Encap:VXLAN`. On remote leaves, `show mac address-table vlan 10` installs `0050.5689.1101` pointing to `nve1` peer `10.255.254.1`.',
    comparisonTable: {
      title: 'Type 2 MAC-Only vs Type 2 MAC/IP Advertisement',
      headers: ['Attribute', 'Type 2 MAC-Only', 'Type 2 MAC/IP Host Route'],
      rows: [
        ['NLRI IP Length / Prefix Suffix', '0 (`/216` total EVPN prefix len)', '32 IPv4 (`/272`) or 128 IPv6 (`/368`)'],
        ['MPLS Label / VNI Count', '1 Label (`L2VNI`, e.g., `10010`)', '2 Labels (`L2VNI/L3VNI`, e.g., `10010/50001`)'],
        ['Route Targets Attached', '1 RT (L2VNI RT only)', '2 RTs (L2VNI RT + L3VNI L3VRF RT)'],
        ['Router MAC ExtComm (0x0603)', 'Not needed for L2 bridging', 'Mandatory (VTEP RMAC for L3VNI symmetric routing)'],
        ['Control-Plane Trigger', 'L2 MAC learn in VLAN/L2VNI', 'Local ARP/ND + L3 SVI / ARP Suppression']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Host MAC appears in `show mac address-table vlan 10` on Leaf-1, but `show bgp l2vpn evpn route-type 2` has zero entry for it',
        causes: [
          '`host-reachability protocol bgp` is missing under `interface nve1`, leaving NVE in data-plane flood-and-learn mode.',
          'The `evpn -> vni 10010 l2` block was omitted, so L2RIB has no EVPN RD/RT context to export the MAC into BGP.'
        ],
        resolution: [
          'Verify `show running-config interface nve1` includes `host-reachability protocol bgp`.',
          'Add `evpn -> vni 10010 l2` with `rd auto` and `route-target import/export auto`, then confirm `show l2route evpn mac evi 10` populates BGP.'
        ]
      },
      {
        symptom: 'Type 2 MAC-only route arrives in `show bgp l2vpn evpn` on remote Leaf-2, yet `show mac address-table vlan 10` on Leaf-2 does not install it',
        causes: [
          'Remote Leaf-2 uses a different VLAN-to-VNI mapping or lacks `evpn -> vni 10010 l2` with matching `route-target import`.',
          'BGP Next-Hop (originating VTEP IP) is unreachable in Leaf-2 default VRF routing table, marking the path invalid.'
        ],
        resolution: [
          'Run `show bgp l2vpn evpn <prefix>` on Leaf-2 to verify `Imported to` VNI and `valid, best` status (Next-Hop reachable).',
          'Ensure `vlan 10 -> vn-segment 10010` and `evpn -> vni 10010 l2` RTs match across all participating leaves.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Type 2 MAC-Only Propagation Without an L3 SVI',
      objectives: [
        'Verify that L2VNI bridging works purely with Type 2 MAC-only (`/216`) advertisements',
        'Inspect the exact L2FM -> L2RIB -> BGP -> Remote L2RIB -> Hardware MAC table pipeline'
      ],
      steps: [
        'Configure VLAN 10 -> VNI 10010 without creating `interface Vlan10`, and inject a silent L2 frame from MAC `0050.5689.1101`.',
        'Verify `show l2route evpn mac evi 10` shows `Prod: Local` on Leaf-1 and `show bgp l2vpn evpn` carries one label (`10010`) and IP length `0`.',
        'Verify Leaf-2 imports the route into L2VNI 10010 and programs `0050.5689.1101` via `nve1` without any L3VNI or RMAC community.'
      ]
    },
    interviewQA: [
      { q: 'What triggers a Cisco Nexus leaf to generate an EVPN Route Type 2 MAC-only advertisement?', a: 'B1-B2: Learning a local host MAC address inside a VXLAN-enabled VLAN triggers the leaf to advertise a MAC-only Type 2 route. Senior Detail: When hardware L2 learning (`l2fm`) records a dynamic or static MAC in a VLAN mapped to `vn-segment <L2VNI>`, L2RIB publishes it to BGP `l2vpn evpn` provided `host-reachability protocol bgp` is enabled on `nve1` and `evpn -> vni <L2VNI> l2` exists.', difficulty: 'Foundation' },
      { q: 'Why does a Route Type 2 MAC-only NLRI carry `/216` as its prefix length in `show bgp l2vpn evpn`, whereas MAC/IP IPv4 carries `/272`?', a: 'B1-B2: The prefix length reflects the exact byte count of the EVPN NLRI fields—MAC/IP adds both a 4-byte IPv4 address and a 3-byte L3VNI label. Senior Detail: In Cisco NX-OS BGP EVPN display (excluding the RD shown in the header), MAC-only counts 2B Type+Length + 10B ESI + 4B Eth Tag + 1B MAC Len + 6B MAC + 1B IP Len + 3B Label1 = 27 bytes (`/216`). Adding a 4B IPv4 address (+32 bits) and 3B L3VNI Label2 (+24 bits) totals 34 bytes (`/272`).', difficulty: 'Intermediate' },
      { q: 'If a Type 2 MAC-only route is visible in `show bgp l2vpn evpn` on a remote leaf, why might it still be absent from `show mac address-table`?', a: 'B1-B2: The route either failed Route Target import for that L2VNI or its VTEP Next-Hop is unreachable in the underlay. Senior Detail: BGP retains routes on a leaf only if imported by a configured `route-target import` in `evpn -> vni <L2VNI> l2` (or if `retain route-target all` is set) and only installs them into L2RIB/L2FM if the path is `best` with an underlay-reachable VTEP Next-Hop.', difficulty: 'Senior' },
      { q: 'What breaks if an engineer configures `member vni 10010` on `interface nve1` and forgets `evpn -> vni 10010 l2`?', a: 'B1-B2: BGP has no RD or Route Target for VNI 10010, so zero Type 2 routes are advertised or imported. Senior Detail: `interface nve1` handles data-plane encapsulation, whereas `evpn -> vni <L2VNI> l2` supplies the control-plane RD and import/export Route Targets to BGP and L2RIB. Without it, `show l2route evpn mac` remains empty for that EVI and remote leaves never learn the MAC via BGP.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 7432 — Section 7.2 MAC/IP Advertisement Route', url: REFS.rfc7432 },
      { label: 'RFC 8365 — Section 5.1 EVPN over VXLAN', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 4. evpn5d2b-rt-type2-mac-ip-host
  // =========================================================================
  addTopic(cisco, CAT, SUB_RT, {
    id: 'evpn5d2b-rt-type2-mac-ip-host',
    title: 'Route Type 2 (MAC/IP Host Route): Dual-Label L2VNI/L3VNI, Dual-RT Import, RMAC & ARP Suppression',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze all 13 dimensions of EVPN Route Type 2 MAC/IP host routes—explaining why one BGP UPDATE carries both L2VNI and L3VNI labels, two Route Targets, and Router MAC for Symmetric IRB and ARP Suppression.',
    tags: ['Route Type 2', 'MAC/IP', 'Symmetric IRB', 'L2VNI', 'L3VNI', 'ARP Suppression', 'RMAC'],
    overview: 'While MAC-only Type 2 enables Layer 2 bridging, **Route Type 2 MAC/IP** (`IP Length = 32` for IPv4 or `128` for IPv6) powers **Symmetric IRB host routing** and **distributed ARP/ND Suppression**. When a leaf with a tenant Anycast Gateway SVI (and `suppress-arp` or active ARP/ND learning) resolves a host’s IP-to-MAC binding, NX-OS originates a **single BGP EVPN Type 2 MAC/IP UPDATE** that simultaneously feeds two independent tables on remote leaves: (1) the **L2VNI MAC + ARP suppression cache** (using Label 1 = `L2VNI` and the L2VNI Route Target), and (2) the **L3VNI Tenant VRF RIB/FIB** as a `/32` (or `/128`) host route (using Label 2 = `L3VNI`, the L3VNI Route Target, and the **Router MAC Extended Community `0x0603`**).',
    keyConcepts: [
      { term: 'Dimensions 1–3: Purpose, Generating Device & Conditions', detail: '**Purpose**: Advertise `/32` IPv4 (`/128` IPv6) host reachability for Symmetric IRB inter-subnet routing and populate remote ARP/ND suppression caches. **Generating device**: The Leaf VTEP hosting the local host’s Layer 3 Anycast Gateway SVI (`interface Vlan<x>`) and ARP/ND entry. **Conditions**: `fabric forwarding anycast-gateway-mac` configured, tenant `vrf context` mapped to `L3VNI` (`vni <L3VNI>` + `route-target both auto evpn`), L2VNI SVI in that VRF (`ip forward` on L3VNI SVI, `fabric forwarding mode anycast-gateway` on host SVI), and an active local ARP/ND entry (or `suppress-arp` / `ipv6 nd suppress`).' },
      { term: 'Dimensions 4–7: NLRI Fields, RD, RT & Next-Hop', detail: '**NLRI fields**: `RD (8B) | ESI (10B) | Eth Tag (4B) | MAC Len (48) | MAC (6B) | IP Len (32 or 128) | IP Addr (4B/16B) | Label1=L2VNI (3B) | Label2=L3VNI (3B)`. **RD**: L2VNI RD (the route originates from the L2VNI MAC-IP table). **RT**: **Dual Route Targets** attached simultaneously—`L2VNI RT` (e.g., `65100:10010`) AND `L3VNI VRF RT` (e.g., `65100:50001`). **Next-hop**: Originating VTEP Loopback IP (Anycast VIP on vPC; PIP on single-homed).' },
      { term: 'Dimensions 8–9: Forwarding-Plane Tie & Receiving-Device Interpretation', detail: '**Forwarding-plane tie**: Programs both the L2VNI hardware MAC/ARP-suppression tables and the L3VNI tenant VRF FIB with `{VXLAN L3VNI 50001, Next-Hop VTEP, Inner DMAC = Router MAC (0x0603)}`. **Receiving-device interpretation**: A remote Leaf in the **same L2VNI** imports the route via the **L2VNI RT**, installing the MAC in `mac address-table` (VXLAN `L2VNI`) and the IP->MAC in the **ARP suppression cache**. A remote Leaf in a **different L2VNI of the same Tenant VRF** does NOT import the L2VNI RT, yet **imports the route via the L3VNI RT**, installing `10.10.10.50/32` into the tenant VRF FIB for Symmetric IRB!' }
    ],
    architectureDetails: [
      { term: 'Dimensions 10–12: Absence Symptoms, Evidence & Troubleshooting', title: 'Dimensions 10–12: Absence Symptoms, Evidence & Troubleshooting', detail: '**Failure symptoms when absent**: Intra-VLAN L2 works (MAC-only exists), ARP suppression falls back to flooding, and **inter-VLAN Symmetric IRB fails or sub-optimally falls back to a `/24` Type 5 route** (or blackholes if no Type 5 subnet exists). **Expected evidence**: `show bgp l2vpn evpn route-type 2` shows `[2]:[0]:[0]:[48]:[mac]:[32]:[ip]/272` with `Label: 10010/50001`, two RTs (`65100:10010 65100:50001`), and `Router MAC:<rmac>`. **Troubleshooting**: Check `show ip arp vlan <x>`, `show l2route evpn mac-ip all`, verify `vrf context` has `route-target both auto evpn`, and check `show ip route vrf <tenant>` for `/32`.' },
      { term: 'Dimension 13: Platform & NX-OS 10.4(x) Release Limits', title: 'Dimension 13: Platform & NX-OS Release Limits', detail: '**Platform/NX-OS release limits**: NX-OS 10.4(x) requires `system routing template-vxlan` or default Cloud Scale profile on Nexus 9300/9500, `suppress-arp` requires TCAM carving (`hardware access-list tcam region arp-ether <size> double-wide` on older 9300-EX/FX before 10.x defaults or non-default TCAM templates), and silent hosts that never send ARP/GARP will not generate Type 2 MAC/IP until probed.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Do not deploy `suppress-arp` without verifying `arp-ether` TCAM space (`show hardware access-list tcam region`); on Nexus 9300 switches with exhausted TCAM, enabling `suppress-arp` fails silently or drops ARP replies, breaking IP resolution across the entire L2VNI.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Take `checkpoint pre-macip-irb` before modifying `vrf context` EVPN RTs, `suppress-arp`, or L3VNI SVI bindings. If `/32` routes disappear from remote tenant VRFs or ARP fails, run `rollback running-config checkpoint pre-macip-irb`.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS 10.4(x) Symmetric IRB & Type 2 MAC/IP Dual-RT Config (Simulated evidence)',
        label: 'NX-OS 10.4(x) Symmetric IRB & Type 2 MAC/IP Dual-RT Config (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
vrf context TENANT-A
  vni 50001
  rd auto
  address-family ipv4 unicast
    route-target both auto
    route-target both auto evpn
!
vlan 999
  vn-segment 50001
interface Vlan999
  no shutdown
  vrf member TENANT-A
  ip forward
!
interface Vlan10
  no shutdown
  vrf member TENANT-A
  ip address 10.10.10.1/24
  fabric forwarding mode anycast-gateway
!
interface nve1
  member vni 10010
    suppress-arp
    ingress-replication protocol bgp
  member vni 50001 associate-vrf`
      },
      {
        title: 'Inspecting Dual Labels, Dual RTs, RMAC & Tenant /32 RIB Installation (Simulated evidence)',
        label: 'Inspecting Dual Labels, Dual RTs, RMAC & Tenant /32 RIB Installation (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip arp 10.10.10.50 vrf TENANT-A
show l2route evpn mac-ip all | include 10.10.10.50
show bgp l2vpn evpn 10.10.10.50
! Confirm Extended Community: RT:65100:10010 RT:65100:50001 EVPN Router MAC:<rmac> Encap:VXLAN
show ip route 10.10.10.50 vrf TENANT-A`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.10.50` displays `[2]:[0]:[0]:[48]:[0050.5689.1101]:[32]:[10.10.10.50]/272` with `Label: 10010/50001`, both RTs (`65100:10010` and `65100:50001`), and `Router MAC`. On remote Leaf-2 (even without VLAN 10 configured), `show ip route 10.10.10.50 vrf TENANT-A` installs `10.10.10.50/32` via `10.255.254.1 (segid: 50001, rmac: ...)` for Symmetric IRB.',
    comparisonTable: {
      title: 'How One Type 2 MAC/IP Route Feeds Two Distinct Forwarding Planes',
      headers: ['Consumer Plane', 'Triggering Route Target', 'Encoded Label Used', 'Programmed Table on Remote Leaf', 'Required Local Leaf Config'],
      rows: [
        ['L2 Bridging & ARP Suppression', 'L2VNI RT (e.g., 65100:10010)', 'Label 1 = L2VNI (10010)', 'L2 MAC table + NVE ARP suppression cache', 'VLAN 10 / `evpn vni 10010 l2` present locally'],
        ['L3 Symmetric IRB Host Routing', 'L3VNI EVPN RT (e.g., 65100:50001)', 'Label 2 = L3VNI (50001)', 'Tenant VRF RIB/FIB `/32` + RMAC (`0x0603`)', '`vrf context TENANT-A` + `member vni 50001 associate-vrf`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Host 10.10.10.50 is reachable inside VLAN 10, but remote Leaf-2 (hosting VLAN 20 in TENANT-A) has no `/32` route for `10.10.10.50`',
        causes: [
          'Originated Type 2 is MAC-only (`/216`) because Leaf-1 lacks an active `interface Vlan10` SVI or no ARP entry exists for `10.10.10.50` on Leaf-1.',
          '`route-target both auto evpn` was omitted under `vrf context TENANT-A -> address-family ipv4 unicast`, so BGP exported only the L2VNI RT and omitted the L3VNI RT + Label 2.'
        ],
        resolution: [
          'Confirm `show ip arp vrf TENANT-A` on Leaf-1 has an active entry for `10.10.10.50` (ping from local SVI if silent).',
          'Check `show bgp l2vpn evpn 10.10.10.50` for dual labels (`10010/50001`), `Router MAC`, and `RT:65100:50001`; add `route-target both auto evpn` and `member vni 50001 associate-vrf` if missing.'
        ]
      },
      {
        symptom: 'ARP Suppression fails or `suppress-arp` CLI throws TCAM resource error on Nexus 9300',
        causes: [
          '`arp-ether` TCAM region is set to `0` (insufficient double-wide ACL TCAM carved for ARP snooping redirection).',
          'VLAN lacks `ip address` SVI or `host-reachability protocol bgp` on `nve1`.'
        ],
        resolution: [
          'Inspect `show hardware access-list tcam region | include arp-ether` and carve `hardware access-list tcam region arp-ether 256 double-wide` (requires reload on some platforms).',
          'Confirm `show ip arp suppression-cache vlan 10` populates remote host IP-to-MAC entries.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing Dual-Label / Dual-RT Type 2 MAC/IP Import Behavior',
      objectives: [
        'Observe how a remote leaf without VLAN 10 still imports `10.10.10.50/32` into `vrf TENANT-A` via the L3VNI RT',
        'Verify the exact inner/outer header values programmed for Symmetric IRB'
      ],
      steps: [
        'Configure Leaf-1 with VLAN 10 (VNI 10010) and Leaf-2 with VLAN 20 (VNI 10020), both sharing `vrf context TENANT-A` (`L3VNI 50001`).',
        'Inspect `show bgp l2vpn evpn 10.10.10.50` on Leaf-2 and confirm the path is imported ONLY into `[VRF TENANT-A]` and NOT into any L2VNI on Leaf-2.',
        'Trace a packet from `10.10.20.60` (Leaf-2) to `10.10.10.50` (Leaf-1): verify outer VNI is `50001` and inner destination MAC is Leaf-1’s Router MAC.'
      ]
    },
    interviewQA: [
      { q: 'Why does an EVPN Route Type 2 MAC/IP route carry two VNI labels and two Route Targets?', a: 'B1-B2: One label and RT serve Layer 2 bridging within the VLAN, while the second label and RT serve Layer 3 routing across the tenant VRF. Senior Detail: Label 1 (`L2VNI`) + the L2VNI RT allow remote leaves sharing that VLAN to install the MAC and ARP suppression entry. Label 2 (`L3VNI`) + the L3VNI EVPN RT allow remote leaves in the same tenant VRF—even without that VLAN configured—to import the `/32` host route for Symmetric IRB.', difficulty: 'Foundation' },
      { q: 'What happens to a MAC/IP Type 2 route if you configure `route-target both auto` in `vrf context` but forget the `evpn` keyword (`route-target both auto evpn`)?', a: 'B1-B2: The VRF fails to export or import EVPN routes for the L3VNI, breaking inter-subnet routing. Senior Detail: Plain `route-target both auto` applies to VPNv4/VPNv6 address families, not L2VPN EVPN. Without `route-target both auto evpn`, BGP omits the L3VNI RT on Type 2 MAC/IP and Type 5 routes, and remote leaves cannot import `/32` routes into the tenant VRF.', difficulty: 'Intermediate' },
      { q: 'What is the difference between a host’s MAC address inside the Type 2 NLRI and the Router MAC Extended Community (`0x0603`)?', a: 'B1-B2: The NLRI MAC belongs to the server/VM, whereas the Router MAC belongs to the Nexus leaf VTEP itself. Senior Detail: During Symmetric IRB, the ingress leaf routes the frame and encapsulates it with `VNI = L3VNI`; it rewrites the inner destination MAC to the egress VTEP’s Router MAC (`0x0603`) so the egress VTEP recognizes the frame as destined for its own L3 router interface and performs the final VRF lookup toward the server’s MAC.', difficulty: 'Senior' },
      { q: 'How can a host be reachable on its local leaf and within its own L2VNI while remaining unreachable across L3VNI Symmetric IRB from another VLAN?', a: 'B1-B2: If the host never triggered ARP on its leaf SVI, only a MAC-only Type 2 route exists, so remote leaves lack a `/32` host route (unless a `/24` Type 5 fallback covers it). Senior Detail: Silent hosts configured with static IPs that haven’t ARPed against the Anycast Gateway, or leaves missing `ip forward` on the L3VNI SVI / `member vni <L3VNI> associate-vrf`, prevent dual-label MAC/IP propagation or VRF RIB installation even while L2 bridging succeeds.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN (Symmetric IRB & ARP Suppression)', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 7432 — Section 7.2 MAC/IP Advertisement Route', url: REFS.rfc7432 },
      { label: 'RFC 8365 — Section 5.1.1 & 5.2 Integrated Routing and Bridging', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 5. evpn5d2b-rt-type3-imet
  // =========================================================================
  addTopic(cisco, CAT, SUB_RT, {
    id: 'evpn5d2b-rt-type3-imet',
    title: 'Route Type 3 (IMET): PMSI Tunnel Attribute, Ingress Replication vs Underlay Multicast Interplay',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Cover all 13 dimensions of EVPN Route Type 3 (Inclusive Multicast Ethernet Tag), PMSI Tunnel Attribute flags and tunnel types, Ingress Replication head-end lists, and underlay multicast interactions.',
    tags: ['Route Type 3', 'IMET', 'PMSI', 'Ingress Replication', 'BUM Traffic', 'Underlay Multicast'],
    overview: 'EVPN **Route Type 3 (Inclusive Multicast Ethernet Tag / IMET)** automates discovery of all remote VTEPs participating in a given **L2VNI** so Broadcast, Unknown Unicast, and Multicast (**BUM**) frames can be replicated across the underlay. Instead of relying on static remote VTEP flood lists or PIM ASM/Bidir Rendezvous Points in the underlay, each leaf configured with **Ingress Replication (`ingress-replication protocol bgp`)** originates a Type 3 route carrying the **PMSI Tunnel Attribute (PTA, Path Attribute 22)** with Tunnel Type `6` (Ingress Replication) and its VTEP IP + L2VNI. Receiving leaves parse the PTA to dynamically build the `nve1` remote peer flood list for that VNI.',
    keyConcepts: [
      { term: 'Dimensions 1–3: Purpose, Generating Device & Conditions', detail: '**Purpose**: Auto-discover remote VTEPs per L2VNI and construct the head-end Ingress Replication (HER) BUM flood list. **Generating device**: Every Leaf VTEP configured with `ingress-replication protocol bgp` on `member vni <L2VNI>`. **Conditions**: `interface nve1` UP (`source-interface` loopback UP), `host-reachability protocol bgp`, `member vni <L2VNI> -> ingress-replication protocol bgp`, VLAN active, and matching `evpn -> vni <L2VNI> l2` RD/RT config.' },
      { term: 'Dimensions 4–7: NLRI Fields, RD, RT & Next-Hop', detail: '**NLRI fields**: `RD (8B) | Ethernet Tag ID (4B, 0) | IP Addr Len (1B, 32/128) | Originating Router IP (4B/16B)`. Plus **PMSI Tunnel Attribute (Attr 22)**: `Flags (1B) | Tunnel Type (1B, 6=Ingress Replication) | MPLS Label/L2VNI (3B) | Tunnel Identifier (4B VTEP IP)`. **RD**: L2VNI RD. **RT**: L2VNI RT (`route-target export auto`). **Next-hop**: Originating VTEP Loopback IP (shared Anycast VIP in vPC; PIP in standalone/ESI-MH).' },
      { term: 'Dimensions 8–9: Forwarding-Plane Tie & Receiving-Device Interpretation', detail: '**Forwarding-plane tie**: Receiving Leaf programs its hardware NVE Ingress Replication list (`show nve vni <vni> detail` / `show nve peers`) with `{L2VNI -> Remote VTEP IP}` extracted from the PTA Tunnel Identifier. **Receiving-device interpretation**: When Leaf-2 imports a Type 3 route matching `evpn -> vni <L2VNI> l2` RT and sees `Tunnel Type = Ingress Replication (6)`, it adds that Tunnel Identifier IP as a BUM replication target for that L2VNI (deduplicating identical Anycast VIPs from vPC peer pairs).' }
    ],
    architectureDetails: [
      { term: 'Dimensions 10–12: Absence Symptoms, Evidence & Troubleshooting', title: 'Dimensions 10–12: Absence Symptoms, Evidence & Troubleshooting', detail: '**Failure symptoms when absent** (in an IR fabric): Broadcast ARP, DHCP, and unknown-unicast frames are **silently dropped or never reach remote leaves**, even though BGP `Established` and Type 2 MAC routes work for already-known flows! **Expected evidence**: `show bgp l2vpn evpn route-type 3` shows `[3]:[0]:[32]:[<VTEP-IP>]/88` with `PMSI Tunnel: Type 6 (Ingress Replication), Label: <L2VNI>, Tunnel Id: <VTEP-IP>`. **Troubleshooting**: Check `show nve peers`, `show nve vni <vni> detail`, verify `ingress-replication protocol bgp` (not `static` or mismatched `mcast-group`), and confirm `nve1` `source-interface` is UP.' },
      { term: 'Dimension 13: Platform & NX-OS 10.4(x) Release Limits', title: 'Dimension 13: Platform & NX-OS Release Limits', detail: '**Platform/NX-OS release limits**: NX-OS 10.4(x) supports both `ingress-replication protocol bgp` (Type 3 IMET) and `mcast-group` (PIM ASM/Bidir underlay). When using `mcast-group`, NX-OS does NOT rely on Type 3 IMET for BUM forwarding; however, **EVPN ESI Multi-Homing strictly mandates `ingress-replication protocol bgp`** (Type 3). Note also head-end replication fan-out limits on Nexus 9300 Cloud Scale ASICs when scaling hundreds of VTEPs per VNI.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never mix `mcast-group` and `ingress-replication protocol bgp` for the same L2VNI across different leaves in a fabric: IR leaves send unicast VXLAN copies to peers discovered via Type 3, while multicast leaves wait on `(*,G)` / `(S,G)` trees and never originate Type 3, causing asymmetric BUM blackholing.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture `checkpoint pre-bum-mode` before migrating an L2VNI between `mcast-group` and `ingress-replication protocol bgp`. If broadcast/ARP stalls across racks, execute `rollback running-config checkpoint pre-bum-mode` immediately.' }
    ],
    cliConfigs: [
      {
        title: 'Inspecting Type 3 IMET & PMSI Tunnel Attribute (Type 6 IR) in NX-OS 10.4(x) (Simulated evidence)',
        label: 'Inspecting Type 3 IMET & PMSI Tunnel Attribute (Type 6 IR) in NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn route-type 3
show bgp l2vpn evpn [3]:[0]:[32]:[10.255.254.1]/88
! Expected detail:
!   PMSI Tunnel Attribute: flags 0x00, Tunnel type: Ingress Replication (6),
!   Label: 10010, Tunnel Id: 10.255.254.1
!   Extended Community: RT:65100:10010 ENCAP:8`
      },
      {
        title: 'Verifying NVE Head-End Replication Peer Programming from Type 3 (Simulated evidence)',
        label: 'Verifying NVE Head-End Replication Peer Programming from Type 3 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve vni 10010 detail
show nve peers
show nve replication-servers
! Confirm Mode: Control-Plane (CP), Type: L2, State: Up, and Peer-IP list matches Type 3 IMET`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 3` lists `[3]:[0]:[32]:[10.255.254.1]/88` and `[3]:[0]:[32]:[10.255.254.2]/88` with `PMSI Tunnel Attribute: Ingress Replication (6)` and `Label: 10010`, and `show nve peers` confirms remote peer VTEPs appear in `State: Up` learned via `CP` (Control Plane).',
    comparisonTable: {
      title: 'BUM Replication Models: Type 3 IMET Ingress Replication vs Underlay Multicast',
      headers: ['Dimension', 'Ingress Replication (Type 3 IMET)', 'Underlay Multicast (ASM / Bidir)'],
      rows: [
        ['BGP Type 3 Route Required?', 'Yes (mandatory per IR L2VNI)', 'No (underlay PIM/IGMP handles BUM tree)'],
        ['PMSI Tunnel Attribute', 'Tunnel Type 6 (Ingress Replication)', 'Not used in standard NX-OS mcast-group'],
        ['Underlay Complexity', 'Zero PIM/RP in spine/leaf underlay', 'Requires PIM, Anycast RP / Bidir RP across spines'],
        ['Replication Load', 'Ingress VTEP replicates N-1 unicast copies', 'Underlay spines replicate multicast once per hop'],
        ['NX-OS EVPN ESI-MH Support', 'Supported (Mandatory)', 'Unsupported for ESI-MH on NX-OS']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ARP broadcasts from hosts on Leaf-1 never reach hosts on Leaf-2 in VLAN 10, even though Spine underlay unicast is healthy',
        causes: [
          'Leaf-2 has `member vni 10010` set to `mcast-group 239.1.1.10` while Leaf-1 uses `ingress-replication protocol bgp`, so Leaf-2 originates no Type 3 route.',
          'Route-map on Spine RR or Leaf stripped Path Attribute 22 (PMSI) or dropped Type 3 routes.'
        ],
        resolution: [
          'Run `show nve vni 10010 detail` on both leaves to confirm identical replication mode (`Control-Plane` / `IR`).',
          'Inspect `show bgp l2vpn evpn route-type 3` on Leaf-1 to verify Leaf-2’s VTEP IP appears with a valid `PMSI Tunnel` attribute.'
        ]
      },
      {
        symptom: '`show bgp l2vpn evpn route-type 3` contains Leaf-2’s route, yet `show nve peers` on Leaf-1 stays empty',
        causes: [
          'NVE interface `nve1` on Leaf-1 is `admin down` or its `source-interface loopback1` is down.',
          'Underlay routing table lacks a `/32` reachability route to Leaf-2’s VTEP Tunnel Id (`10.255.254.2`), preventing NVE peer bring-up.'
        ],
        resolution: [
          'Verify `show interface nve1` and `show interface loopback1` are `up/up`.',
          'Check `show ip route 10.255.254.2` in the default VRF to verify ECMP underlay reachability.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Verifying Type 3 IMET PMSI Parsing & Dynamic NVE Peer Discovery',
      objectives: [
        'Decode the Type 3 NLRI `[3]:[0]:[32]:[<VTEP-IP>]/88` and PMSI Tunnel Attribute Type 6',
        'Observe how adding `ingress-replication protocol bgp` dynamically adds remote VTEPs to `show nve peers`'
      ],
      steps: [
        'Check `show nve peers` before configuring `member vni 10010` on Leaf-2 and confirm zero peers exist.',
        'Add `member vni 10010 -> ingress-replication protocol bgp` and `evpn -> vni 10010 l2` on Leaf-2.',
        'Inspect `show bgp l2vpn evpn route-type 3` on Leaf-1 to locate Leaf-2’s PMSI Tunnel Attribute (Type 6, Label 10010) and verify `show nve peers` transitions to `Up`.'
      ]
    },
    interviewQA: [
      { q: 'What problem does EVPN Route Type 3 (IMET) solve in a VXLAN fabric?', a: 'B1-B2: It automatically discovers all remote VTEPs belonging to an L2VNI so switches know where to send broadcast and multicast BUM traffic. Senior Detail: In Ingress Replication fabrics without underlay PIM multicast, each VTEP originates a Type 3 IMET route per L2VNI carrying its VTEP IP and L2VNI inside the PMSI Tunnel Attribute (Type 6). Remote VTEPs import matching RTs and populate their hardware head-end replication lists dynamically.', difficulty: 'Foundation' },
      { q: 'Which BGP path attribute inside Route Type 3 carries the Ingress Replication VTEP IP and VNI?', a: 'B1-B2: The PMSI Tunnel Attribute (Attribute 22) carries the Tunnel Type, VNI label, and VTEP Tunnel Identifier IP. Senior Detail: RFC 7432 uses the PMSI Tunnel Attribute with Tunnel Type = `6` (Ingress Replication), sets the 3-octet Label field to the L2VNI (e.g., `10010`), and sets the Tunnel Identifier to the originating VTEP’s loopback IP so receiving VTEPs know which outer IP to encapsulate BUM packets toward.', difficulty: 'Intermediate' },
      { q: 'What happens if a leaf receives a Type 3 IMET route with a matching L2VNI Route Target, but its underlay OSPF/eBGP lacks a route to the PMSI Tunnel Identifier?', a: 'B1-B2: BGP keeps the route as invalid/inaccessible, and the NVE interface will not add that VTEP to its peer flood list. Senior Detail: Because BGP Next-Hop and the PMSI Tunnel Id both resolve against the underlay default VRF RIB, an unreachable VTEP loopback stops the route from winning BGP best-path selection (`next-hop inaccessible`) and blocks NVE peer creation, silently dropping BUM traffic toward that leaf.', difficulty: 'Senior' },
      { q: 'Why do two vPC Anycast VTEP peers advertising Type 3 IMET for the same L2VNI not cause remote leaves to send duplicate BUM packets?', a: 'B1-B2: Both vPC peers advertise the exact same shared Anycast VTEP IP, so remote leaves collapse them into a single NVE destination. Senior Detail: Both vPC leaves set their BGP Next-Hop and PMSI Tunnel Identifier to their shared secondary loopback Anycast VIP (e.g., `10.255.254.1`). Remote leaves install one NVE peer (`10.255.254.1`) and send one VXLAN BUM copy, which the underlay ECMP-hashes to one vPC peer; that peer forwards it to local hosts and across the Peer-Link with vPC loop-avoidance rules.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN (Ingress Replication)', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 7432 — Section 7.3 Inclusive Multicast Ethernet Tag Route', url: REFS.rfc7432 },
      { label: 'RFC 8365 — Section 5.1.3 Multicast and Ingress Replication', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 6. evpn5d2b-rt-type4-ethernet-segment
  // =========================================================================
  addTopic(cisco, CAT, SUB_RT, {
    id: 'evpn5d2b-rt-type4-ethernet-segment',
    title: 'Route Type 4 (Ethernet Segment): 10-Byte ESI, ES-Import RT, DF Election & NX-OS Support Boundary',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Examine all 13 dimensions of EVPN Route Type 4—covering 10-byte ESI structures, ES-Import Route Target (0x0602) filtering, Designated Forwarder (DF) election mechanics (Modulus vs HRW), and NX-OS vPC vs ESI-MH boundaries.',
    tags: ['Route Type 4', 'Ethernet Segment', 'ESI', 'DF Election', 'ES-Import RT', 'RFC 8584'],
    overview: 'In **EVPN Multi-Homing** (non-vPC), when two or more Leaf switches attach to the same downstream server or switch over a shared LACP port-channel (**ESI-LAG**), only **one leaf per VLAN/EVI** may forward BUM traffic onto that segment—otherwise every broadcast frame sent to the fabric would be replicated back to the server twice. **RFC 7432 Route Type 4 (Ethernet Segment Route)** solves this by letting co-attached PEs automatically discover each other via a special **ES-Import Route Target (`0x0602`)** derived from the 10-byte ESI and run deterministic **Designated Forwarder (DF) election** without needing an inter-chassis Peer-Link or CFS protocol.',
    keyConcepts: [
      { term: 'Dimensions 1–3: Purpose, Generating Device & Conditions', detail: '**Purpose**: Discover all PEs attached to the same multi-homed Ethernet Segment and elect a single **Designated Forwarder (DF)** per EVI/VLAN to prevent duplicate BUM delivery onto the dual-homed trunk. **Generating device**: Each PE/Leaf configured with a non-zero 10-byte ESI in EVPN Multi-Homing mode (`evpn esi multihoming`). **Conditions**: Non-zero ESI configured on an operational port-channel (`ethernet-segment <10B-ESI>`), `interface nve1` UP with unique PIP VTEP IP, and BGP `l2vpn evpn` established.' },
      { term: 'Dimensions 4–7: NLRI Fields, RD, RT & Next-Hop', detail: '**NLRI fields**: `RD (8B) | ESI (10B) | IP Addr Len (1B, 32/128) | Originating Router IP (4B/16B)`. **RD**: Per-ES / chassis RD (automatically derived from router-id/loopback). **RT**: **ES-Import Route Target (`0x0602`)**—automatically computed from bytes 1–6 of the 10-byte ESI (MAC portion) so **only PEs sharing that exact ESI** import the Type 4 route! **Next-hop**: Unique VTEP Primary IP (PIP) of the originating Leaf.' },
      { term: 'Dimensions 8–9: Forwarding-Plane Tie & Receiving-Device Interpretation', detail: '**Forwarding-plane tie**: Each PE runs DF election over the ordered list of PEs discovered for that ESI and programs hardware port-channel egress BUM blocking on non-DF PEs per VLAN (`BUM-block` on non-DF; `DF=Forward` on winner). **Receiving-device interpretation**: Remote VTEPs that do not share that ESI **ignore/do not import** Type 4 (because they lack the `0x0602` ES-Import RT; Route Reflectors still reflect it if `retain route-target all` is enabled). Only co-attached PEs import Type 4, build the candidate PE list, wait the DF election timer (default 3 seconds), and elect the DF via `(V mod N)` service carving (RFC 7432) or **HRW (RFC 8584)**.' }
    ],
    architectureDetails: [
      { term: 'Dimensions 10–12: Absence Symptoms, Evidence & Troubleshooting', title: 'Dimensions 10–12: Absence Symptoms, Evidence & Troubleshooting', detail: '**Failure symptoms when absent** (in an ESI-MH fabric): Both Leaf-1 and Leaf-2 believe they are the sole PE for the ESI (`N=1`), so **both become DF**, causing **duplicate BUM frames** on the dual-homed server/switch (or total BUM drop if DF election stalls). **Expected evidence**: `show bgp l2vpn evpn route-type 4` shows `[4]:[0001.0001.0001.0001.0010]:[32]:[10.255.1.11]/280` with `ES-Import RT`, and `show nve ethernet-segment esi <esi>` confirms `DF: Yes` on one peer and `DF: No` on the other per VLAN. **Troubleshooting**: Verify `retain route-target all` on Spine RRs (critical—otherwise RRs drop Type 4 because RRs don’t have the ES-Import RT locally!), confirm identical 10-byte ESI, and check `show nve ethernet-segment`.' },
      { term: 'Dimension 13: Platform & NX-OS 10.4(x) Release Limits', title: 'Dimension 13: Platform & NX-OS Release Limits', detail: '**Platform/NX-OS release limits**: In Cisco NX-OS 10.4(x), Route Type 4 only exists on platforms running **EVPN ESI Multi-Homing** (`evpn esi multihoming`, Nexus 9300-EX/FX/FX2/FX3/GX, non-vPC). Standard enterprise **vPC Anycast VTEP** fabrics use vPC Peer-Link + CFS orphan/DF handling and **never generate Route Type 4**. Furthermore, NX-OS ESI-MH supports **Type 0 (manual 10-byte)** and **Type 3 (LACP-derived)** ESIs, and requires Spine RRs to configure `retain route-target all`.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never deploy EVPN ESI Multi-Homing across a Spine Route Reflector that lacks `retain route-target all` under `address-family l2vpn evpn`. Because Spine RRs have no access ports or ESIs configured, default Automatic Route Target Filtering on BGP RRs silently discards Type 4 ES-Import routes, leaving every ESI leaf thinking it is the sole DF!' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Snapshot `checkpoint pre-es-df` before altering ESI values, DF election timers, or RR retention policies. If dual-DF BUM duplication or BUM blackholing occurs on an ES trunk, shut the secondary ES port-channel or revert via `rollback running-config checkpoint pre-es-df`.' }
    ],
    cliConfigs: [
      {
        title: 'Spine RR RT-Retention & Leaf Type 4 Inspection in NX-OS 10.4(x) (Simulated evidence)',
        label: 'Spine RR RT-Retention & Leaf Type 4 Inspection in NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Mandatory on Spine Route Reflectors (which have no local ESIs) so Type 4 passes:
router bgp 65100
  address-family l2vpn evpn
    retain route-target all
!
! Verification on ESI-MH Leaf:
show bgp l2vpn evpn route-type 4
show nve ethernet-segment esi 0001.0001.0001.0001.0010 detail`
      },
      {
        title: 'Checking Designated Forwarder (DF) State & ESI Election List (Simulated evidence)',
        label: 'Checking Designated Forwarder (DF) State & ESI Election List (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve ethernet-segment
show nve ethernet-segment esi 0001.0001.0001.0001.0010 df
! Verify: ES-Import RT matches bytes 1..6 of ESI; DF election splits VLANs across 10.255.1.11 and 10.255.1.12`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 4` lists `[4]:[0001.0001.0001.0001.0010]:[32]:[10.255.1.11]/280` and `[4]:[0001.0001.0001.0001.0010]:[32]:[10.255.1.12]/280` carrying `ES-Import RT:0001:0001.0001`, and `show nve ethernet-segment` shows `DF` alternating cleanly by VLAN (`Vlan 10 -> Leaf-1 DF`, `Vlan 11 -> Leaf-2 DF`).',
    comparisonTable: {
      title: 'DF Election & BUM Prevention: EVPN Type 4 (ESI-MH) vs Cisco vPC Anycast VTEP',
      headers: ['Mechanism', 'EVPN ESI Multi-Homing (Type 4)', 'Cisco vPC Anycast VTEP'],
      rows: [
        ['Peer Discovery', 'BGP EVPN Route Type 4 + ES-Import RT (0x0602)', 'vPC Peer-Link + Peer-Keepalive'],
        ['BGP Type 4 Generated?', 'Yes (1 route per PE per active ESI)', 'No (0 Type 4 routes)'],
        ['DF Election Algorithm', '(V mod N) Service Carving (RFC 7432) or HRW (RFC 8584)', 'vPC Primary/Secondary role + Anycast ECMP'],
        ['Spine RR Dependency', 'Requires `retain route-target all` on RRs', 'N/A for DF (uses L2VNI/L3VNI RTs only)'],
        ['Inter-Peer Link Required?', 'No dedicated Peer-Link required', 'Mandatory dedicated vPC Peer-Link']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Dual-homed ESI-MH server receives duplicate broadcast ARP packets from both Leaf-1 and Leaf-2',
        causes: [
          'Spine Route Reflector lacks `retain route-target all`, so Type 4 routes with `ES-Import RT` are dropped at the RR and Leaf-1/Leaf-2 never discover each other.',
          'Typo in 10-byte ESI between Leaf-1 and Leaf-2 (`...0010` vs `...0011`), causing two separate ES-Import RTs and two independent DF elections.'
        ],
        resolution: [
          'Add `retain route-target all` under `address-family l2vpn evpn` on every Spine Route Reflector.',
          'Verify `show nve ethernet-segment` shows both `10.255.1.11` and `10.255.1.12` in the `Originator List` for the identical 10-byte ESI.'
        ]
      },
      {
        symptom: 'BUM traffic freezes for 3+ seconds whenever a new ESI-MH leaf joins or reboots',
        causes: [
          'Default RFC 7432 3-second DF election hold-down timer waits to collect Type 4 routes before unblocking BUM on the port-channel.',
          'Modulus `(V mod N)` carving reshuffles DF ownership across every VLAN whenever `N` changes.'
        ],
        resolution: [
          'Confirm expected 3-second DF peering timer in `show nve ethernet-segment detail` (normal RFC 7432 behavior).',
          'Where supported, evaluate Highest Random Weight (HRW, RFC 8584) DF election to minimize disruption to unrelated segments during peer changes.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing Type 4 ES-Import RT & DF Election Failure Modes',
      objectives: [
        'Explain why `ES-Import RT` (`0x0602`) isolates Type 4 visibility to co-attached ESI peers',
        'Diagnose the Spine RR `retain route-target all` failure trap'
      ],
      steps: [
        'Given ESI `0001.0001.0001.0001.0010`, derive which 6 bytes form the `ES-Import RT` (`0001.0001.0001` or bytes 1..6 depending on Type 0/Type 3 encoding).',
        'Trace what happens on a Spine Route Reflector without `retain route-target all` when Leaf-1 advertises Type 4.',
        'Verify `show nve ethernet-segment` candidate list and DF state on both Leaf-1 and Leaf-2 after enabling `retain route-target all`.'
      ]
    },
    interviewQA: [
      { q: 'What is the sole purpose of EVPN Route Type 4 and why do remote leaves ignore it?', a: 'B1-B2: Route Type 4 lets leaves attached to the same multi-homed port-channel find each other and elect one Designated Forwarder for BUM traffic; unrelated leaves ignore it via the ES-Import RT. Senior Detail: Type 4 carries a 10-byte ESI and an `ES-Import Route Target (0x0602)` auto-derived from the ESI. Only PEs sharing that exact ESI auto-import that RT to build the DF election peer list, keeping unrelated VTEPs free of unneeded Type 4 state.', difficulty: 'Foundation' },
      { q: 'Why does omitting `retain route-target all` on a Spine Route Reflector silently break Type 4 DF election while Type 2 still works if RTs match?', a: 'B1-B2: Route Reflectors discard routes whose Route Targets are not imported locally unless `retain route-target all` is enabled. Senior Detail: Spine RRs typically have no tenant VRFs, L2VNIs, or ESIs configured locally. Without `retain route-target all` under `address-family l2vpn evpn`, BGP Automatic Route Target Filtering rejects Type 4 (and Type 2/3/5) updates on the RR, leaving every ESI leaf thinking `N=1` and causing dual-DF BUM duplication.', difficulty: 'Intermediate' },
      { q: 'How does RFC 8584 HRW (Highest Random Weight) improve upon RFC 7432 `(V mod N)` DF election?', a: 'B1-B2: HRW prevents unrelated VLANs from changing their Designated Forwarder when a peer leaves or joins the segment. Senior Detail: Standard `(V mod N)` recalculates DF ownership for nearly all VLANs whenever `N` changes (e.g., 2 PEs -> 3 PEs or 3 -> 2). HRW computes a pseudo-random weight `W(V, IP_i)` per PE and picks the highest weight, so only VLANs owned by a failed PE move—eliminating mass BUM churn.', difficulty: 'Senior' },
      { q: 'When reading a Cisco NX-OS `show bgp l2vpn evpn` dump, how do you immediately recognize a Type 4 route vs a Type 1 route?', a: 'B1-B2: Type 4 starts with `[4]:[ESI]:[IP-len]:[IP]` and carries `ES-Import RT`, whereas Type 1 starts with `[1]:[ESI]:[Eth-Tag]` and carries L2VNI/ESI Label communities. Senior Detail: Type 4 NLRI contains only `{RD, 10B ESI, IP Len, Originating Router IP}` (no Ethernet Tag ID and no MPLS/VNI label) plus Extended Community `0x0602` (`ES-Import RT`), whereas Type 1 includes a 4-byte `Eth Tag` (`4294967295` or `0`) and 3-byte label field.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN EVPN Multi-Homing', url: REFS.nxVxlanMultihome104 },
      { label: 'RFC 7432 — Section 7.4 Ethernet Segment Route & Section 8.5 DF Election', url: REFS.rfc7432 },
      { label: 'RFC 8584 — Framework for EVPN DF Election Extensibility', url: REFS.rfc8584 }
    ]
  });

  // =========================================================================
  // 7. evpn5d2b-rt-type5-ip-prefix
  // =========================================================================
  addTopic(cisco, CAT, SUB_RT, {
    id: 'evpn5d2b-rt-type5-ip-prefix',
    title: 'Route Type 5 (IP Prefix / RFC 9136): Subnet & External Routes, GW IP vs Overlay Index, L3VNI & Why Type 5 Never Replaces Type 2',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master all 13 dimensions of RFC 9136 Route Type 5—including Border L3Out redistribution, IPv4/IPv6 NLRI fields, Gateway IP vs Overlay Index, `advertise-pip` Next-Hop behavior, and why Type 5 cannot replace Type 2.',
    tags: ['Route Type 5', 'RFC 9136', 'IP Prefix', 'L3VNI', 'Border Leaf', 'advertise-pip', 'Gateway IP'],
    overview: 'While Route Type 2 MAC/IP advertises individual `/32` and `/128` host routes bound to an L2VNI, **RFC 9136 Route Type 5 (IP Prefix Route)** decouples IP routing from MAC addresses entirely. It carries arbitrary IPv4/IPv6 subnets (`/0` default routes, `/24` connected/summary prefixes, or external WAN/firewall prefixes redistributed at Border Leaves) inside a tenant **L3VNI**. Crucially, **Type 5 does NOT universally replace Type 2**: Type 5 cannot carry Layer 2 MAC reachability, cannot populate ARP suppression caches, and cannot enable intra-subnet VXLAN bridging or seamless VM live-mobility across stretched L2VNIs—it works **alongside** Type 2 as the Layer 3 prefix & external-routing plane.',
    keyConcepts: [
      { term: 'Dimensions 1–3: Purpose, Generating Device & Conditions', detail: '**Purpose**: Advertise IPv4/IPv6 prefixes (external routes, default `0.0.0.0/0`, or local `/24` connected/summary subnets) across a tenant L3VNI without requiring a host MAC. **Generating device**: Border Leaves (redistributing eBGP/OSPF/static external L3Out routes into EVPN) and Compute Leaves configured with `advertise-evpn` / `redistribute direct` under `router bgp -> vrf <tenant> -> address-family ipv4 unicast -> advertise l2vpn evpn`. **Conditions**: Tenant VRF configured with `vni <L3VNI>`, `route-target both auto evpn`, `member vni <L3VNI> associate-vrf` on `nve1`, and `advertise l2vpn evpn` active under the BGP VRF AF.' },
      { term: 'Dimensions 4–7: NLRI Fields, RD, RT & Next-Hop', detail: '**NLRI fields**: `RD (8B) | ESI (10B, 0) | Eth Tag ID (4B, 0) | IP Prefix Len (1B) | IP Prefix (4B/16B) | GW IP Addr (4B/16B, 0 in Interface-less) | MPLS Label/L3VNI (3B)`. **RD**: Tenant VRF RD (`vrf context -> rd auto`). **RT**: Tenant L3VNI EVPN RT (`route-target both auto evpn`). **Next-hop**: Originating VTEP Loopback IP; on vPC Border Leaves, **`advertise-pip`** sets Next-Hop = Primary IP (PIP) and RMAC = System RMAC rather than shared vPC Anycast VIP so external return traffic never hits the wrong vPC peer.' },
      { term: 'Dimensions 8–9: Forwarding-Plane Tie & Receiving-Device Interpretation', detail: '**Forwarding-plane tie**: Receiving Leaf installs the IP prefix into the tenant VRF RIB/FIB pointing to `{VXLAN L3VNI, Next-Hop VTEP IP, Inner DMAC = Router MAC (0x0603)}` (Interface-less IP-VRF-to-IP-VRF model). If a non-zero `GW IP` or non-zero `ESI` Overlay Index is present (Interface-ful model), the receiver must recursively resolve that GW IP/MAC via Type 2 before forwarding. **Receiving-device interpretation**: Any leaf hosting that tenant VRF imports the Type 5 route via matching L3VNI RT and builds a single VXLAN L3 adjacency to the Border/advertising VTEP.' }
    ],
    architectureDetails: [
      { term: 'Dimensions 10–12: Absence Symptoms, Evidence & Troubleshooting', title: 'Dimensions 10–12: Absence Symptoms, Evidence & Troubleshooting', detail: '**Failure symptoms when absent**: Tenant VMs can ping each other inside the fabric (`/32` Type 2 works), yet **north-south traffic to WAN/firewalls/external networks fails** (`0.0.0.0/0` or external `/16` absent from tenant VRF), or silent/non-ARPed hosts inside `/24` subnets are unreachable if subnet Type 5 isn’t advertised. **Expected evidence**: `show bgp l2vpn evpn route-type 5` displays `[5]:[0]:[0]:[24]:[10.20.0.0]/224` with `Label: 50001`, `RT:65100:50001`, `Router MAC:<rmac>`, and `Encap:VXLAN`. **Troubleshooting**: Confirm `advertise l2vpn evpn` under `router bgp -> vrf <tenant> -> address-family ipv4 unicast`, check `redistribute` route-maps, verify `vrf` RT import/export, and inspect `show ip route vrf <tenant>`.' },
      { term: 'Dimension 13: Platform & NX-OS 10.4(x) Release Limits', title: 'Dimension 13: Platform & NX-OS Release Limits', detail: '**Platform/NX-OS release limits**: NX-OS 10.4(x) implements RFC 9136 **Interface-less IP-VRF-to-IP-VRF** (`GW IP = 0.0.0.0`, `ESI = 0`) using `L3VNI + Router MAC`. On vPC Border Leaves with `advertise-pip` (`interface nve1 -> advertise virtual-rmac` vs `router bgp -> address-family l2vpn evpn -> advertise-pip`), `advertise-pip` is critical for external L3Out / non-vPC peering so Type 5 uses PIP + System RMAC while Type 2 continues using Anycast VIP + Virtual RMAC.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never redistribute the entire BGP/OSPF external table into EVPN Type 5 without a strict prefix-list/route-map, and never omit `advertise-pip` on vPC Border Leaves peering with external L3 routers unless every external peering is symmetric vPC-attached—otherwise Type 5 uses the shared VIP and causes asymmetric blackholing across the peer-link.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture `checkpoint pre-type5-l3out` before activating `advertise l2vpn evpn` or modifying Border redistribution policies. If external reachability loops or overwhelms leaf TCAM, remove `advertise l2vpn evpn` or execute `rollback running-config checkpoint pre-type5-l3out`.' }
    ],
    cliConfigs: [
      {
        title: 'Border Leaf Type 5 Origination & vPC advertise-pip in NX-OS 10.4(x) (Simulated evidence)',
        label: 'Border Leaf Type 5 Origination & vPC advertise-pip in NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2 Border Leaf) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
router bgp 65100
  address-family l2vpn evpn
    advertise-pip
  vrf TENANT-A
    address-family ipv4 unicast
      advertise l2vpn evpn
      redistribute direct route-map RM-CONNECTED-SUBNETS
      neighbor 192.0.2.2
        remote-as 65200
        address-family ipv4 unicast`
      },
      {
        title: 'Inspecting Type 5 IP Prefix NLRI, GW IP, L3VNI & VRF RIB Installation (Simulated evidence)',
        label: 'Inspecting Type 5 IP Prefix NLRI, GW IP, L3VNI & VRF RIB Installation (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn route-type 5
show bgp l2vpn evpn [5]:[0]:[0]:[0]:[0.0.0.0]/224
! Expected: Label: 50001, GW IP: 0.0.0.0, Router MAC: <Border-System-RMAC>, RT: 65100:50001
show ip route 0.0.0.0/0 vrf TENANT-A`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 5` displays `[5]:[0]:[0]:[0]:[0.0.0.0]/224` with `Next Hop: 10.255.1.21` (Border PIP via `advertise-pip`), `Label: 50001`, `GW IP: 0.0.0.0`, `RT:65100:50001`, and `Router MAC`, installing `0.0.0.0/0` in `vrf TENANT-A` on all compute leaves.',
    comparisonTable: {
      title: 'Why Route Type 5 Does NOT Replace Route Type 2',
      headers: ['Capability', 'Route Type 2 (MAC & MAC/IP)', 'Route Type 5 (IP Prefix / RFC 9136)'],
      rows: [
        ['L2 Intra-Subnet VXLAN Bridging', 'Yes (carries host MAC + L2VNI)', 'No (zero MAC address in NLRI)'],
        ['Distributed ARP/ND Suppression', 'Yes (populates IP->MAC cache)', 'No'],
        ['Seamless VM vMotion Across Leaves', 'Yes (tracks /32 + MAC Mobility seq)', 'No (subnet prefix remains pinned to gateway)'],
        ['External / Default / Summary Prefixes', 'No (host /32 and /128 only)', 'Yes (any /0../32 or /0../128 IP prefix)'],
        ['Interface-less VXLAN Routing', 'Via L3VNI + RMAC (with L2VNI dual-label)', 'Via L3VNI + RMAC only (`GW IP = 0.0.0.0`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Border Leaf learns `0.0.0.0/0` via eBGP in `vrf TENANT-A`, but compute leaves never receive a Type 5 route',
        causes: [
          'Missing `advertise l2vpn evpn` under `router bgp -> vrf TENANT-A -> address-family ipv4 unicast`.',
          'Missing `vni 50001` or `route-target both auto evpn` in `vrf context TENANT-A`, leaving BGP with no L3VNI label or EVPN RT to attach.'
        ],
        resolution: [
          'Verify `show running-config bgp` under `vrf TENANT-A` includes `advertise l2vpn evpn`.',
          'Confirm `show bgp vrf TENANT-A ipv4 unicast` shows the external prefix as `best`, and verify `show bgp l2vpn evpn route-type 5` originates it with `Label: 50001`.'
        ]
      },
      {
        symptom: 'North-south external traffic fails intermittently on one vPC Border Leaf when one WAN uplink drops',
        causes: [
          'vPC Border Leaf lacks `advertise-pip`, so both Border peers advertise Type 5 using the shared vPC Anycast VIP (`10.255.254.21`) and Virtual RMAC.',
          'Compute leaf hashes return traffic to the peer whose local WAN uplink is down, forcing suboptimal Peer-Link hairpins or drops if `vrf` lacks Peer-Link L3 backup.'
        ],
        resolution: [
          'Configure `advertise-pip` under `router bgp -> address-family l2vpn evpn` on both vPC Border Leaves (with `advertise virtual-rmac` on `nve1` for Type 2).',
          'Verify `show bgp l2vpn evpn route-type 5` shows distinct PIP Next-Hops (`10.255.1.21` and `10.255.1.22`) so failure of Border-1 withdraws only Border-1’s Type 5 path.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Advertising External & Subnet Type 5 Routes with `advertise-pip`',
      objectives: [
        'Configure `advertise l2vpn evpn` in a tenant VRF on a Border Leaf',
        'Verify `GW IP = 0.0.0.0` Interface-less forwarding and distinct PIP Next-Hops on vPC Border peers'
      ],
      steps: [
        'Configure an external eBGP peer in `vrf TENANT-A` on Border-1 and Border-2 advertising `0.0.0.0/0` and `198.51.100.0/24`.',
        'Enable `advertise l2vpn evpn` in `vrf TENANT-A` and inspect `show bgp l2vpn evpn route-type 5` on Compute Leaf-1.',
        'Toggle `advertise-pip` on the vPC Border pair and observe the Type 5 Next-Hop switch from shared Anycast VIP to unique PIPs (`10.255.1.21` / `10.255.1.22`) while Type 2 remains on the Anycast VIP.'
      ]
    },
    interviewQA: [
      { q: 'Why can Route Type 5 not universally replace Route Type 2 in a VXLAN EVPN data center fabric?', a: 'B1-B2: Type 5 only advertises IP prefixes and carries no host MAC address, so it cannot handle Layer 2 bridging, ARP suppression, or live VM mobility. Senior Detail: Stretch VLANs, VM vMotion, and distributed ARP suppression depend on knowing the endpoint’s exact MAC address, L2VNI, and MAC Mobility sequence number—all exclusive to Route Type 2. Type 5 complements Type 2 by carrying external, summary, and L3-only subnet prefixes over the L3VNI.', difficulty: 'Foundation' },
      { q: 'In RFC 9136 Route Type 5, what does `Gateway IP = 0.0.0.0` signify in Cisco NX-OS?', a: 'B1-B2: It indicates the Interface-less IP-VRF-to-IP-VRF forwarding model using the L3VNI and Router MAC directly. Senior Detail: When `GW IP` and `ESI` are zero, the receiving VTEP does not perform a secondary recursive lookup against a Type 2 overlay index; it encapsulates directly to the advertising VTEP’s Next-Hop IP using `VNI = L3VNI` and inner DMAC = `Router MAC (0x0603)`.', difficulty: 'Intermediate' },
      { q: 'Why is `advertise-pip` essential on Cisco Nexus vPC Border Leaves originating Route Type 5?', a: 'B1-B2: It makes each Border Leaf advertise Type 5 with its own Primary IP so compute leaves avoid sending traffic to a Border peer whose external link is down. Senior Detail: Without `advertise-pip`, both vPC Border Leaves advertise Type 5 with their shared Anycast VIP and Virtual RMAC. If Border-1 loses its external L3Out link to the WAN, Compute Leaves still ECMP-hash to the Anycast VIP and hit Border-1, causing Peer-Link hairpinning or blackholing. `advertise-pip` ties Type 5 to unique PIPs + System RMAC while keeping Type 2 on the shared Anycast VIP.', difficulty: 'Senior' },
      { q: 'How does an Overlay Index (`Gateway IP != 0` or `ESI != 0`) in RFC 9136 differ from NX-OS’s default Interface-less Type 5 model?', a: 'B1-B2: An Overlay Index requires the receiving leaf to resolve an intermediate IP or MAC via Route Type 2 instead of forwarding straight to the BGP Next-Hop. Senior Detail: In RFC 9136 Interface-ful / Overlay Index scenarios (such as a multi-homed appliance or firewall SNAT gateway behind an L2VNI), Type 5 sets `GW IP` to the appliance IP (requiring recursive lookup to a Type 2 MAC/IP route for that GW IP to learn its VTEP and MAC). NX-OS defaults to Interface-less (`GW IP = 0`) for leaf-to-leaf/Border L3VNI routing.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring External Routing Connections (VXLAN)', url: REFS.nxVxlanExternal104 },
      { label: 'RFC 9136 — IP Prefix Advertisement in Ethernet VPN (EVPN)', url: REFS.rfc9136 }
    ]
  });

  // =========================================================================
  // 8. evpn5d2b-rt-type2-vs-type5-interplay
  // =========================================================================
  addTopic(cisco, CAT, SUB_RT, {
    id: 'evpn5d2b-rt-type2-vs-type5-interplay',
    title: 'Type 2 `/32` vs Type 5 `/24` Interplay: Longest-Prefix Precedence, Silent Hosts & Asymmetric Return Traps',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Resolve subtle forwarding interactions when both Type 2 `/32` host routes and Type 5 `/24` subnet routes coexist in the same tenant VRF—preventing Border trombone routing, silent-host drops, and asymmetric return loops.',
    tags: ['Type 2 vs Type 5', 'LPM', 'Longest Prefix Match', 'Silent Host', 'Asymmetric Routing', 'Border Leaf'],
    overview: 'In a multi-leaf VXLAN EVPN fabric where leaves advertise both **Type 2 `/32` MAC/IP host routes** and **Type 5 `/24` subnet routes** (for example, `redistribute direct` on compute leaves or Border Leaves summarizing/advertising `10.10.10.0/24`), both route types land in the **exact same tenant VRF RIB/FIB**. Normal IP **Longest-Prefix Match (LPM)** guarantees that the **`/32` Type 2 route always wins** over the `/24` Type 5 route for known, ARPed hosts—delivering direct Leaf-to-Leaf Symmetric IRB without hairpins. However, if a host is **silent** (no Type 2 `/32`), traffic falls back to the **`/24` Type 5 route**, which can land on an unintended leaf or Border node if subnet advertisement wasn’t engineered carefully.',
    keyConcepts: [
      { term: 'LPM Precedence: `/32` Type 2 Beats `/24` Type 5', detail: 'Suppose VLAN 10 (`10.10.10.0/24`) is stretched across Leaf-1, Leaf-2, and Border-1. Border-1 advertises `10.10.10.0/24` as **Type 5** toward remote/external fabrics, while Leaf-1 advertises `10.10.10.50/32` as **Type 2**. When Leaf-3 (VLAN 20) sends traffic to `10.10.10.50`, LPM matches `10.10.10.50/32` -> direct VXLAN L3VNI to Leaf-1, bypassing Border-1 completely.' },
      { term: 'The Silent Host & Anycast Gateway Trap', detail: 'If `10.10.10.99` is silent (never ARPed, so no `/32` Type 2 exists), Leaf-3’s packet hits the `/24` Type 5 route. If **all** leaves carrying `interface Vlan10` advertise `10.10.10.0/24` via `redistribute direct` + `advertise l2vpn evpn`, Leaf-3 might send the packet to **Leaf-2**, which owns no local host `10.10.10.99` and sends an ARP broadcast over L2VNI 10010 (or drops if ARP gleaning/glean rate-limiting triggers), creating a Border/remote-leaf hairpin!' },
      { term: 'Asymmetric Return & vPC Peer-Link Hairpins', detail: 'If Border-1 advertises `10.10.10.0/24` to an external firewall while omitting `/32` host specificity—or if external firewall return traffic hits Border-1 -> `/24` Type 5 -> Leaf-2 instead of Leaf-1—return traffic traverses extra VXLAN or L2 hops. Conversely, if Border-1 does NOT host VLAN 10 (`interface Vlan10` absent) and relies only on `/32` Type 2 routes from Compute Leaves, silent hosts become completely unreachable from outside the fabric unless at least one leaf/Border advertises the `/24` Type 5.' }
    ],
    architectureDetails: [
      { term: 'Design Pattern: Stretched VLAN Subnet Advertisement', title: 'Design Pattern: Stretched VLAN Subnet Advertisement', detail: 'Best practice in NX-OS 10.4(x): Do **not** blindly run `redistribute direct` for stretched `/24` Anycast SVIs into Type 5 unless needed for external reachability to silent hosts or non-EVPN summarization. When external networks require `10.10.10.0/24`, either advertise `/24` selectively from the **Border Leaf** (or aggregate at Border) so northbound external routers always reach the fabric, while intra-fabric Symmetric IRB uses `/32` Type 2 LPM.' },
      { term: 'vMotion Stale-Type-5 vs Fresh-Type-2 Recovery', title: 'vMotion Stale-Type-5 vs Fresh-Type-2 Recovery', detail: 'When VM `10.10.10.50` vMotions from Leaf-1 to Leaf-2, Leaf-2 immediately generates a higher-sequence Type 2 `/32` route (`seq+1`). Because `/32` always beats `/24` in LPM, all leaves re-point `10.10.10.50/32` to Leaf-2 regardless of which leaf holds the `/24` Type 5 summary.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never filter or disable Type 2 `/32` export thinking `/24` Type 5 covers the subnet on a stretched VLAN. Dropping Type 2 `/32` routes forces every inter-VLAN packet for that stretched VLAN to hairpin through whichever leaf advertised the `/24` Type 5, breaking distributed Leaf-to-Leaf Symmetric IRB and risking blackholes on non-stretched Border leaves.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture `checkpoint pre-t2t5-policy` before editing `redistribute direct` route-maps or `aggregate-address` statements under `router bgp -> vrf <tenant>`. If inter-VLAN traffic hairpins or silent hosts fail, execute `rollback running-config checkpoint pre-t2t5-policy`.' }
    ],
    cliConfigs: [
      {
        title: 'Selective `/24` Type 5 Summary at Border vs `/32` Type 2 Host Routing (Simulated evidence)',
        label: 'Selective `/24` Type 5 Summary at Border vs `/32` Type 2 Host Routing (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! On Border Leaf: aggregate/advertise /24 externally & as Type 5 fallback while preserving /32 Type 2 LPM
ip prefix-list PL-FABRIC-SUBNETS seq 10 permit 10.10.10.0/24
route-map RM-REDIST-DIRECT permit 10
  match ip address prefix-list PL-FABRIC-SUBNETS
!
router bgp 65100
  vrf TENANT-A
    address-family ipv4 unicast
      advertise l2vpn evpn
      redistribute direct route-map RM-REDIST-DIRECT`
      },
      {
        title: 'Verifying LPM Precedence (`/32` Type 2 Over `/24` Type 5) in Tenant VRF (Simulated evidence)',
        label: 'Verifying LPM Precedence (`/32` Type 2 Over `/24` Type 5) in Tenant VRF (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip route vrf TENANT-A 10.10.10.0/24 longer-prefixes
! Expected:
!   10.10.10.0/24, ubest/mbest: 1/0 -> via 10.255.1.21 (Border Type 5, segid: 50001)
!   10.10.10.50/32, ubest/mbest: 1/0 -> via 10.255.254.1 (Leaf-1 Type 2, segid: 50001)
show forwarding ipv4 route 10.10.10.50 vrf TENANT-A`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route vrf TENANT-A 10.10.10.0/24 longer-prefixes` displays both `10.10.10.0/24` (via Border Type 5) and `10.10.10.50/32` (via Leaf-1 Type 2). `show forwarding ipv4 route 10.10.10.50 vrf TENANT-A` confirms hardware FIB selects the `/32` Type 2 adjacency directly to `10.255.254.1`, avoiding Border hairpins.',
    comparisonTable: {
      title: 'Coexistence Matrix: Type 2 `/32` vs Type 5 `/24` in Tenant VRF FIB',
      headers: ['Traffic Scenario', 'FIB Prefix Matched', 'Route Origin', 'Forwarding Path', 'Operational Implication'],
      rows: [
        ['Active host `10.10.10.50` (ARPed)', '`10.10.10.50/32` (LPM wins)', 'Type 2 MAC/IP from Leaf-1', 'Direct Leaf-3 -> Leaf-1 (L3VNI)', 'Optimal Symmetric IRB; zero hairpin'],
        ['Silent host `10.10.10.99` (no ARP)', '`10.10.10.0/24` (fallback)', 'Type 5 IP Prefix', 'Leaf-3 -> Leaf/Border advertising /24', 'Triggers ARP gleaning on receiving leaf (1-hop hairpin if host is elsewhere)'],
        ['External WAN -> `10.10.10.50` via Border', '`10.10.10.50/32` (on Border)', 'Type 2 MAC/IP from Leaf-1', 'Border -> Leaf-1 (L3VNI)', 'Optimal external-to-host delivery'],
        ['External WAN -> silent `10.10.10.99`', '`10.10.10.0/24` (if Border has SVI)', 'Local connected / Type 5', 'Border ARPs across L2VNI 10010', 'Wakes silent host; fails if Border lacks VLAN 10 & no leaf advertises /24']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Inter-VLAN traffic to `10.10.10.50` works from Leaf-3, yet `traceroute` shows an unexpected extra hop through Border-1',
        causes: [
          'Type 2 `/32` for `10.10.10.50` is missing (host was silent or L3VNI RT missing on Type 2), so Leaf-3 matched Border-1’s `/24` Type 5 route.',
          'Border-1 has VLAN 10 locally, ARPed `10.10.10.50` across L2VNI 10010, and hairpinned the flow over L2.'
        ],
        resolution: [
          'Run `show ip route vrf TENANT-A 10.10.10.50` on Leaf-3; verify whether `/32` or `/24` matched.',
          'Inspect Leaf-1’s ARP table and BGP Type 2 advertisement for `10.10.10.50` (`Label: 10010/50001` + L3VNI RT) to restore direct `/32` Symmetric IRB.'
        ]
      },
      {
        symptom: 'Silent bare-metal IPMI host `10.10.10.99` cannot be reached from external WAN until someone pings it from inside the leaf CLI',
        causes: [
          'No leaf advertises `10.10.10.0/24` as Type 5 (and Border Leaf does not carry VLAN 10), so external router/Border has only `/32` Type 2 routes for active hosts.',
          'Until `10.10.10.99` responds to ARP, zero `/32` Type 2 exists in BGP EVPN.'
        ],
        resolution: [
          'Either stretch VLAN 10 to a designated Border/Services Leaf that advertises `10.10.10.0/24` and can glean ARP across L2VNI 10010, or redistribute `/24` Type 5 from a leaf hosting VLAN 10.',
          'Verify `show ip route vrf TENANT-A 10.10.10.0/24` exists on Border Leaves for silent-host wake-up.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Observing `/32` Type 2 Override of `/24` Type 5 & Silent-Host Gleaning',
      objectives: [
        'Prove LPM priority of Type 2 `/32` over Type 5 `/24` in `show ip route vrf`',
        'Trace silent-host wake-up when a `/24` Type 5 exists on a leaf with VLAN 10'
      ],
      steps: [
        'Advertise `10.10.10.0/24` via Type 5 from Border-1 (which also stretches VLAN 10 / L2VNI 10010).',
        'Clear ARP for `10.10.10.50` on Leaf-1 so Type 2 `/32` withdraws, and confirm Leaf-3 FIB falls back to `10.10.10.0/24` via Border-1.',
        'Send a packet from Leaf-3 to `10.10.10.50`: observe Border-1 gleaning ARP across L2VNI 10010, Leaf-1 answering and originating `/32` Type 2, and Leaf-3 FIB immediately snapping back to direct `/32` via Leaf-1.'
      ]
    },
    interviewQA: [
      { q: 'When both a Route Type 2 `/32` and a Route Type 5 `/24` for the same subnet exist in a tenant VRF, which one wins and why?', a: 'B1-B2: The Route Type 2 `/32` always wins because standard IP Longest-Prefix Match (LPM) prefers `/32` over `/24`. Senior Detail: BGP EVPN imports both `/32` Type 2 and `/24` Type 5 into the same tenant VRF RIB/FIB. Because `/32` is more specific than `/24`, hardware FIB always selects the direct `/32` VTEP adjacency for known hosts while reserving `/24` Type 5 as a fallback for silent hosts or external advertisement.', difficulty: 'Foundation' },
      { q: 'Why do silent hosts become unreachable from external networks if only `/32` Type 2 routes exist in the VRF?', a: 'B1-B2: If a host never sends an ARP or packet, no `/32` Type 2 route is created, so Border Leaves have no route to reach it. Senior Detail: Type 2 MAC/IP routes are reactive to ARP/ND state on the leaf SVI. Without a `/24` Type 5 subnet route (originated by a leaf/Border that holds the stretched L2VNI and can ARP-glean across the VXLAN fabric), inbound packets for a silent host hit a routing drop at the Border Leaf.', difficulty: 'Intermediate' },
      { q: 'What forwarding problem happens if you advertise `10.10.10.0/24` as Type 5 from 20 compute leaves simultaneously and a host `10.10.10.99` on Leaf-1 is silent?', a: 'B1-B2: Remote leaves may ECMP-send packets for the silent host to Leaf-14 instead of Leaf-1, causing extra L2 hairpins or ARP delays. Senior Detail: Every compute leaf advertising `/24` Type 5 creates 20-way ECMP for `10.10.10.0/24`. A remote VTEP hashes packets for silent `10.10.10.99` to an arbitrary compute leaf (e.g., Leaf-14), which must ARP across L2VNI 10010 and hairpin L2 frames over the fabric until Leaf-1 learns the ARP and injects `/32` Type 2.', difficulty: 'Senior' },
      { q: 'How does `advertise-pip` interact with Type 2 `/32` vs Type 5 `/24` on a vPC Border Leaf pair?', a: 'B1-B2: Type 2 `/32` still uses the shared Anycast VIP for local vPC servers, while Type 5 `/24` uses each Border Leaf’s unique Primary IP. Senior Detail: Under `advertise-pip`, Type 2 host routes for vPC-attached endpoints keep the shared Anycast VIP + Virtual RMAC so dual-homed hosts remain Active-Active across both vPC peers. Meanwhile, Type 5 external/subnet routes use each Border Leaf’s unique PIP + System RMAC so upstream/compute leaves never send external traffic to a peer whose WAN link failed.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) VXLAN External Routing & Type 5 Configuration', url: REFS.nxVxlanExternal104 },
      { label: 'RFC 9136 — IP Prefix Advertisement in EVPN (Section 4)', url: REFS.rfc9136 }
    ]
  });

  // =========================================================================
  // 9. evpn5d2b-rt-nlri-decoding
  // =========================================================================
  addTopic(cisco, CAT, SUB_RT, {
    id: 'evpn5d2b-rt-nlri-decoding',
    title: 'Field-by-Field EVPN NLRI Decoding: RD, ESI, Ethernet Tag ID, MAC/IP Lengths & Labels Across Types 1–5',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Decode every byte and bracketed NX-OS CLI token of EVPN Route Types 1 through 5—so you can read raw MP_REACH_NLRI wire captures and `show bgp l2vpn evpn` prefixes on sight.',
    tags: ['EVPN NLRI', 'RD', 'ESI', 'Ethernet Tag ID', 'BGP Decoding', 'NX-OS CLI'],
    overview: 'In MP-BGP (`AFI 25 / SAFI 70`), every EVPN route inside `MP_REACH_NLRI` starts with a **1-octet Route Type**, **1-octet Length**, and a **Route Type-specific NLRI payload**. While RFC 7432 and RFC 9136 encode the 8-byte Route Distinguisher (RD) inside the NLRI wire payload, Cisco NX-OS `show bgp l2vpn evpn` groups output under `Route Distinguisher: <rd>` headers and renders the remaining NLRI fields as colon-separated bracketed tokens `[Type]:[...]/<bits>`. Understanding the exact mapping between wire bytes and NX-OS bracket notation eliminates guesswork when distinguishing Route Types 1–5, VLAN-based vs VLAN-aware services, or single-label vs dual-label Type 2 entries.',
    keyConcepts: [
      { term: 'Common Wire Header & RD Scoping', detail: 'Every EVPN NLRI begins with `Type (1B)` + `Length (1B)` + `RD (8B)`. The RD ensures uniqueness across BGP Route Reflectors when two VTEPs advertise the same MAC or prefix (Type 1 Type-1 RD `IP:num` or Type-0 `ASN:num`). In NX-OS, `rd auto` builds `<Router-ID>:<32767+VLAN>` for L2VNIs and `<Router-ID>:<VRF-ID>` for L3VNIs.' },
      { term: 'Ethernet Tag ID (4B) Semantics Across Types 1, 2, 3, and 5', detail: 'In **VLAN-based service** (NX-OS default: 1 VLAN = 1 L2VNI = 1 EVI), `Ethernet Tag ID` is **`0`** in Type 1 per-EVI, Type 2, Type 3, and Type 5. In **VLAN-aware bundle service**, `Ethernet Tag ID` carries the customer VLAN ID. In **Type 1 per-ESI**, `Ethernet Tag ID` is always **`0xFFFFFFFF` (`4294967295`)**.' },
      { term: 'NX-OS Bracketed Prefix Notation & Bitlength Formula', detail: 'Excluding the 8-byte RD shown in the header, NX-OS counts `2B (Type+Len) + remaining NLRI fields`: Type 3 IPv4 `[3]:[0]:[32]:[10.255.254.1]/88` (`2+4+1+4=11B=88b`); Type 2 MAC-only `[2]:[0]:[0]:[48]:[mac]:[0]:[0.0.0.0]/216` (`27B`); Type 2 MAC/IP IPv4 `[2]:[0]:[0]:[48]:[mac]:[32]:[ip]/272` (`34B` including Label2); Type 5 IPv4 `[5]:[0]:[0]:[24]:[10.20.0.0]/224` (`28B`).' }
    ],
    architectureDetails: [
      { term: 'ESI (10B) & Label (3B) Placement Rules', title: 'ESI (10B) & Label (3B) Placement Rules', detail: 'Types 1, 2, 4, and 5 include a **10-byte ESI** (displayed as `0` in NX-OS when all zeros, as in vPC Anycast VTEP or single-homed ports). Type 3 omits ESI completely. In VXLAN EVPN (RFC 8365), the 3-octet MPLS Label fields carry the **24-bit VNI directly** (not shifted left by 4 bits as in MPLS labels) when Encapsulation = VXLAN (`0x030c`, Type 8).' },
      { term: 'MAC Length & IP Length Bit Counters', title: 'MAC Length & IP Length Bit Counters', detail: 'Type 2 always sets `MAC Addr Length = 48` (6-byte MAC); `IP Addr Length` is `0` (MAC-only, shown as `[0]:[0.0.0.0]`), `32` (IPv4), or `128` (IPv6). Type 5 sets `IP Prefix Length` (`0`..`32` or `0`..`128`) and encodes the 4-byte or 16-byte prefix plus 4-byte or 16-byte `GW IP`.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never assume `[0]` in `[2]:[0]:[0]:[48]:...` means "error" or "invalid ESI/VLAN": the first `[0]` is `ESI = 0` (normal for single-homed and vPC Anycast VTEP) and the second `[0]` is `Ethernet Tag ID = 0` (normal for VLAN-based EVPN).' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before changing `rd` formats (e.g., `rd auto` to manual `<ip>:<num>`) or switching between VLAN-based and VLAN-aware service templates, take `checkpoint pre-nlri-rd` so you can revert instantaneously via `rollback running-config checkpoint pre-nlri-rd`.' }
    ],
    cliConfigs: [
      {
        title: 'Inspecting Bracketed EVPN NLRI Formats Across Types 2, 3, and 5 (Simulated evidence)',
        label: 'Inspecting Bracketed EVPN NLRI Formats Across Types 2, 3, and 5 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn | include "Route Distinguisher:|\\*>"
! Type 2 MAC-only:  [2]:[0]:[0]:[48]:[0050.5689.1101]:[0]:[0.0.0.0]/216
! Type 2 MAC/IP v4: [2]:[0]:[0]:[48]:[0050.5689.1101]:[32]:[10.10.10.50]/272
! Type 3 IMET v4:   [3]:[0]:[32]:[10.255.254.1]/88
! Type 5 Prefix v4: [5]:[0]:[0]:[24]:[10.20.0.0]/224`
      },
      {
        title: 'Inspecting Detail View for RD, Labels, GW IP & Wire Attributes (Simulated evidence)',
        label: 'Inspecting Detail View for RD, Labels, GW IP & Wire Attributes (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn [2]:[0]:[0]:[48]:[0050.5689.1101]:[32]:[10.10.10.50]/272
show bgp l2vpn evpn [5]:[0]:[0]:[24]:[10.20.0.0]/224
! Note: 'show bgp l2vpn evpn' prints ESI/EthTag/Len/Addr; Label & GW IP appear inside route detail`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn` outputs clean bracketed prefixes under each L2VNI/VRF RD section (`/216` for MAC-only, `/272` for MAC/IP IPv4, `/88` for IMET IPv4, `/224` for Type 5 IPv4), and detail queries show `Label: 10010/50001` or `Label: 50001` and `GW IP: 0.0.0.0`.',
    comparisonTable: {
      title: 'Byte-by-Byte EVPN NLRI Layout Across Route Types 1–5 (IPv4)',
      headers: ['Route Type', 'RD (8B)', 'ESI (10B)', 'Eth Tag (4B)', 'MAC / IP Fields', 'Label / Tunnel Field'],
      rows: [
        ['Type 1 (per-ESI)', 'Yes', 'Non-zero ESI', '0xFFFFFFFF', 'None', 'Label=0 (ESI Label in ExtComm 0x0601)'],
        ['Type 1 (per-EVI)', 'Yes', 'Non-zero ESI', '0 (or VLAN)', 'None', 'Label1 = L2VNI (3B)'],
        ['Type 2 (MAC-only)', 'Yes', '0 or ESI', '0 (or VLAN)', 'MAC Len=48 + MAC (6B) + IP Len=0', 'Label1 = L2VNI (3B)'],
        ['Type 2 (MAC/IP v4)', 'Yes', '0 or ESI', '0 (or VLAN)', 'MAC (6B) + IP Len=32 + IPv4 (4B)', 'Label1=L2VNI (3B) + Label2=L3VNI (3B)'],
        ['Type 3 (IMET v4)', 'Yes', 'Omitted', '0 (or VLAN)', 'IP Len=32 + Originating VTEP IP (4B)', 'PMSI Attr 22 (Tunnel Id + L2VNI)'],
        ['Type 4 (ES v4)', 'Yes', 'Non-zero ESI', 'Omitted', 'IP Len=32 + Originating VTEP IP (4B)', 'None (ES-Import RT in ExtComm 0x0602)'],
        ['Type 5 (Prefix v4)', 'Yes', '0 (or ESI)', '0 (or VLAN)', 'Prefix Len + IPv4 (4B) + GW IP (4B)', 'Label = L3VNI (3B)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Engineer sees `[2]:[0]:[0]:[48]:[0050.5689.1101]:[0]:[0.0.0.0]/216` and suspects a `0.0.0.0` default-route leak into Layer 2',
        causes: [
          'Misreading the NX-OS Type 2 MAC-only notation where `[0]:[0.0.0.0]` represents `IP Address Length = 0` and an empty IP placeholder.',
          'Confusing Type 2 MAC-only syntax with Type 5 `[5]:[0]:[0]:[0]:[0.0.0.0]/224` (an actual IPv4 default route).'
        ],
        resolution: [
          'Check the leading Route Type bracket `[2]` vs `[5]` and prefix length `/216` vs `/224`.',
          'Explain that `[2]:...:[0]:[0.0.0.0]/216` is a completely normal L2 MAC-only route carrying zero IP information.'
        ]
      },
      {
        symptom: 'Two vPC peers fail to advertise distinct paths to a Spine RR, causing BGP path hiding when manual RDs match',
        causes: [
          'Operator manually configured identical `rd 65100:10010` on both Leaf-1 and Leaf-2 instead of `rd auto` or unique `<RouterID>:<VNI>` RDs.',
          'Spine RR reflects only its single best path because identical RD + NLRI collide into one BGP prefix.'
        ],
        resolution: [
          'Switch all leaves back to `rd auto` (which uses each switch’s unique BGP Router-ID) or assign unique per-leaf RDs `<Loopback0-IP>:<ID>`.',
          'Verify `show bgp l2vpn evpn` on Spine RR shows two distinct `Route Distinguisher:` blocks, one per leaf.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Decoding Raw EVPN Prefix Strings Without Checking Detail Output',
      objectives: [
        'Parse every bracketed field in `[1]`, `[2]`, `[3]`, `[4]`, and `[5]` prefixes on sight',
        'Identify service type (VLAN-based vs VLAN-aware), IPv4 vs IPv6, and MAC-only vs MAC/IP from bitlength alone'
      ],
      steps: [
        'Decode `[2]:[0]:[0]:[48]:[0050.5689.2202]:[128]:[2001:db8:10::50]/368`: identify Route Type, ESI, Eth Tag, MAC, IPv6 address, and verify why the bitlength is `/368` (`272 + 96` additional IPv6 bits).',
        'Decode `[5]:[0]:[0]:[24]:[198.51.100.0]/224`: explain why the prefix length is `/224` regardless of whether the mask is `/24` or `/8` (NLRI encodes a fixed 4B IPv4 prefix field + 4B GW IP field).',
        'Verify why `rd auto` prevents path hiding on Spine Route Reflectors.'
      ]
    },
    interviewQA: [
      { q: 'What do the two `[0]` tokens represent in `[2]:[0]:[0]:[48]:[0050.5689.1101]:[32]:[10.10.10.50]/272`?', a: 'B1-B2: The first `[0]` is a zero Ethernet Segment Identifier (ESI), and the second `[0]` is Ethernet Tag ID 0. Senior Detail: In NX-OS VLAN-based EVPN without ESI multi-homing (such as single-homed or vPC Anycast VTEP), ESI is all zeros (`[0]`) and Ethernet Tag ID is `0` (`[0]`), followed by `[48]` (MAC bitlength), the 6-byte MAC, `[32]` (IPv4 bitlength), and the IPv4 host address.', difficulty: 'Foundation' },
      { q: 'Why does a Route Type 5 prefix `[5]:[0]:[0]:[8]:[10.0.0.0]/224` have the exact same `/224` EVPN length as `[5]:[0]:[0]:[29]:[192.0.2.8]/224`?', a: 'B1-B2: Because RFC 9136 Route Type 5 uses a fixed-size 4-byte IPv4 prefix field and 4-byte GW IP field regardless of the subnet mask. Senior Detail: Unlike IPv4 Unicast NLRI (which packs variable prefix bytes), Type 5 IPv4 NLRI always allocates 4 octets for IP Prefix and 4 octets for GW IP (padding unused host bits with 0), yielding a constant 28-byte (`/224`) prefix length for all IPv4 masks `/0`–`/32`.', difficulty: 'Intermediate' },
      { q: 'Why does Cisco NX-OS require unique Route Distinguishers (`rd auto`) per VTEP even across a vPC Anycast VTEP pair?', a: 'B1-B2: Unique RDs prevent a Spine Route Reflector from hiding one leaf’s advertisement behind another leaf’s path. Senior Detail: Even when vPC Peer-1 and Peer-2 share the same Anycast VTEP Next-Hop, they need distinct RDs (`<Peer1-RID>:<id>` vs `<Peer2-RID>:<id>`) so the Spine RR treats their updates as distinct NLRIs and reflects both—preserving failover speed and debugging visibility if one peer loses its local link or withdraws a prefix.', difficulty: 'Senior' },
      { q: 'How does RFC 8365 encode the 24-bit VXLAN VNI inside the 3-byte EVPN MPLS Label field?', a: 'B1-B2: For VXLAN encapsulation, the 24-bit VNI is placed directly into the 3-octet label field without the 4-bit MPLS label shift. Senior Detail: Classical MPLS puts a 20-bit label in the upper 20 bits (`value << 4`, leaving 4 bits for TC/S). RFC 8365 Section 5.1 specifies that when BGP Encapsulation Extended Community (`0x030c`) indicates VXLAN (`Tunnel Type = 8`), the 3-octet Label1/Label2 fields encode the raw 24-bit VNI directly (`0x00271A` = VNI `10010`).', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Verifying VXLAN BGP EVPN', url: REFS.nxVxlanVerif104 },
      { label: 'RFC 7432 — Section 7 BGP EVPN NLRI', url: REFS.rfc7432 },
      { label: 'RFC 8365 — Section 5.1 VNI Encoding', url: REFS.rfc8365 },
      { label: 'RFC 9136 — Section 3 Type 5 NLRI Encoding', url: REFS.rfc9136 }
    ]
  });

  // =========================================================================
  // 10. evpn5d2b-rt-mac-mobility-sticky
  // =========================================================================
  addTopic(cisco, CAT, SUB_RT, {
    id: 'evpn5d2b-rt-mac-mobility-sticky',
    title: 'MAC Mobility Extended Community (`0x0600`): Sticky Flag (`S`), Sequence Arbitration & Duplicate-Freeze',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze RFC 7432 MAC Mobility arbitration—tracing sequence number increments during VM live migration, Static/Sticky (`S=1`) protection, and NX-OS duplicate-MAC freeze thresholds during L2 loops.',
    tags: ['MAC Mobility', '0x0600', 'Sticky MAC', 'Sequence Number', 'Duplicate MAC', 'vMotion'],
    overview: 'When a virtual machine live-migrates (**vMotion**) from Leaf-1 to Leaf-2, Leaf-1 may still hold the old ARP/MAC entry briefly while Leaf-2 learns the moved MAC immediately. Without deterministic arbitration, remote VTEPs could oscillate between Leaf-1 and Leaf-2 or prefer an older path via BGP MED/Router-ID. **RFC 7432 MAC Mobility Extended Community (`Type 0x06, Sub-Type 0x00`)** solves both **clean VM mobility** and **malicious/looped duplicate MAC detection** using two fields: a **1-bit Sticky (`S`) flag** and a **32-bit Sequence Number** (`seq`).',
    keyConcepts: [
      { term: 'Extended Community `0x0600` Wire Structure', detail: '8-byte EVPN Extended Community: `Type=0x06 | Sub-Type=0x00 | Flags (1B, bit 0 = Sticky S) | Reserved (1B) | Sequence Number (4B unsigned integer)`. Initial local MAC learns omit `0x0600` (implicit `seq = 0`, `S = 0`). When Leaf-2 learns a MAC already known remotely with `seq = N`, Leaf-2 originates Type 2 with **`seq = N + 1`**.' },
      { term: 'Sequence Arbitration Rule (Higher Seq Wins Before BGP Best-Path)', detail: 'In EVPN, **higher Sequence Number overrides standard BGP attributes** (Local-Pref, AS-Path, Router-ID). When Leaf-3 receives Leaf-2’s Type 2 with `seq = 1` alongside Leaf-1’s stale `seq = 0`, Leaf-3 immediately switches forwarding to Leaf-2, and Leaf-1 withdraws its stale `seq = 0` route upon seeing the higher sequence.' },
      { term: 'Sticky (`S = 1`) Flag & Duplicate-MAC Freeze Protection', detail: 'Statically configured MACs (or `mac-address-table static` / router gateway MACs / port-security static bindings) advertise **`S = 1` (Sticky)**, instructing remote leaves **never to allow dynamic mobility overrides** against that MAC. Conversely, if a dynamic MAC moves back and forth rapidly between two leaves (default NX-OS threshold: **5 moves within 180 seconds**), NX-OS flags a **Duplicate MAC**, freezes it on the local leaf, blocks BGP advertisement, and logs `%L2RIB-2-L2RIB_DUPLICATE_MAC`.' }
    ],
    architectureDetails: [
      { term: 'Duplicate Detection vs Legitimate Rapid vMotion', title: 'Duplicate Detection vs Legitimate Rapid vMotion', detail: 'In NX-OS 10.4(x), default duplicate-detection parameters (`evpn` -> `mac-move` or `l2route` defaults: 5 moves in 180s, auto-recovery after 3 attempts or manual `clear l2route evpn mac ...`) protect the fabric from L2 bridging loops or misconfigured Active-Active NIC teaming without `LACP` (which causes continuous MAC flapping between two leaves).' },
      { term: 'MAC Mobility Over-Increment Risk on vPC Peers', title: 'MAC Mobility Over-Increment Risk on vPC Peers', detail: 'In a vPC Anycast VTEP pair, Peer-1 and Peer-2 synchronize MACs via Peer-Link CFS and advertise the same Anycast VIP (`10.255.254.1`) with matching sequence numbers so normal port-channel hashing across vPC members does **not** increment the EVPN mobility sequence counter.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never configure non-LACP Active-Active NIC bonding (e.g., Linux `balance-rr` or ESXi Route-Based-on-Orig-PortID across two separate non-vPC leaves) with identical source MACs, and never disable duplicate-MAC detection globally without fixing the underlying L2 loop—unbounded `seq` storms can saturate BGP control planes across every leaf.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture `checkpoint pre-mac-mob` before tuning `l2route` / `evpn` duplicate-MAC timers or configuring static sticky MACs. If a valid host gets frozen or sticky conflicts occur, remove the static/tuning line or run `rollback running-config checkpoint pre-mac-mob`, then clear the frozen entry cleanly.' }
    ],
    cliConfigs: [
      {
        title: 'Inspecting Sequence Numbers, Sticky Flag & Duplicate-MAC State in NX-OS 10.4(x) (Simulated evidence)',
        label: 'Inspecting Sequence Numbers, Sticky Flag & Duplicate-MAC State in NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn 0050.5689.1101
! Look for: Extended Community: ... EVPN Mobility:Seq:1 (or Sticky)
show l2route evpn mac-ip all | include 0050.5689.1101
show l2route evpn fl all
show system internal l2rib event-history dup-mac`
      },
      {
        title: 'Tuning Duplicate-MAC Threshold & Clearing Frozen MACs (Simulated evidence)',
        label: 'Tuning Duplicate-MAC Threshold & Clearing Frozen MACs (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
evpn
  ! Optional non-default duplicate suppression tuning (use cautiously):
  ! mac-duplicate-detection move-count 5 move-interval 180
!
! Inspect and recover a frozen duplicate MAC after fixing the downstream L2 loop:
show l2route evpn mac evi 10 duplicate
clear l2route evpn mac 0050.5689.1101 evi 10`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): After a clean VM vMotion from Leaf-1 to Leaf-2, `show bgp l2vpn evpn 0050.5689.1101` shows `EVPN Mobility:Seq:1` from Leaf-2, Leaf-1 withdraws its `Seq:0` path, and `show l2route evpn mac evi 10` shows zero `Dup` flags.',
    comparisonTable: {
      title: 'MAC Mobility (`0x0600`) Scenarios & Control-Plane Outcomes',
      headers: ['Scenario', 'Seq / Sticky (`S`) Values', 'BGP & L2RIB Outcome', 'Root Cause / Action'],
      rows: [
        ['Initial MAC learn', 'No `0x0600` (implicit `Seq:0, S:0`)', 'Normal Type 2 installation', 'Healthy baseline'],
        ['Clean VM vMotion (Leaf-1 -> Leaf-2)', 'Leaf-2 advertises `Seq:1, S:0`', 'Remote leaves switch to Leaf-2; Leaf-1 withdraws `Seq:0`', 'Expected mobility convergence'],
        ['Static / Sticky MAC (`S=1`)', '`S:1` (`Sticky`) attached', 'Dynamic learns with higher `Seq` cannot hijack MAC', 'Protects static gateways / appliances'],
        ['L2 Loop / Split NIC Flap (5 moves / 180s)', 'Rapid `Seq` climb -> Freeze triggered', 'MAC marked `Dup` in L2RIB; BGP update suppressed', 'Isolate L2 loop / fix LACP before clearing']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Host loses connectivity after migrating or flapping across two racks; `show l2route evpn mac all` flags the MAC as `Duplicate`',
        causes: [
          'Downstream server NIC team is misconfigured as Active-Active without LACP across two independent non-vPC leaves, or a physical L2 bridging loop exists in VLAN 10.',
          'MAC moved >= 5 times in 180 seconds, triggering NX-OS duplicate-MAC freeze.'
        ],
        resolution: [
          'Inspect `show system internal l2rib event-history dup-mac` and syslog `%L2RIB-2-L2RIB_DUPLICATE_MAC` to identify the two conflicting leaf VTEPs/ports.',
          'Fix the downstream L2 loop or LACP port-channel first, then clear or wait for auto-recovery (`show l2route evpn mac evi 10 duplicate`).'
        ]
      },
      {
        symptom: 'VM vMotions to Leaf-2, yet remote Leaf-3 continues sending traffic to Leaf-1 for 30+ seconds',
        causes: [
          'Moved VM was silent after vMotion (did not emit GARP/RARP/traffic on the new host switch), so Leaf-2 hasn’t learned the MAC yet.',
          'Leaf-1 holds a Sticky (`S=1`) static MAC entry blocking dynamic override from Leaf-2.'
        ],
        resolution: [
          'Verify `show mac address-table address <mac> vlan 10` on Leaf-2 and check if Leaf-1 has a stale static entry (`S=1`).',
          'Trigger GARP from the VM hypervisor or remove stale static MAC binding on Leaf-1.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Sequence Number Increment & Duplicate-MAC Freeze',
      objectives: [
        'Observe `EVPN Mobility:Seq:N` incrementing across simulated VM moves',
        'Trigger and safely recover a frozen duplicate MAC in L2RIB'
      ],
      steps: [
        'Learn `0050.5689.1101` on Leaf-1 (`Seq:0`) and move it once to Leaf-2 (`Seq:1`): verify Leaf-1 withdraws its old path.',
        'Move the MAC rapidly back and forth 5+ times within 60 seconds between Leaf-1 and Leaf-2.',
        'Verify `show l2route evpn mac evi 10` marks the MAC `Duplicate`, inspect `event-history dup-mac`, stop the flap, and verify recovery.'
      ]
    },
    interviewQA: [
      { q: 'How does the EVPN MAC Mobility Extended Community (`0x0600`) prevent stale routes from beating a moved VM’s new location?', a: 'B1-B2: The new leaf increments the MAC Mobility Sequence Number, and EVPN always prefers the highest Sequence Number regardless of other BGP metrics. Senior Detail: When Leaf-2 learns a MAC already present from Leaf-1 at `Seq:0`, Leaf-2 attaches `0x0600` with `Seq:1`. Remote leaves evaluate the MAC Mobility Sequence Number ahead of Local-Pref, AS-Path, or Router-ID, immediately shifting forwarding to Leaf-2 while Leaf-1 withdraws the stale `Seq:0` route.', difficulty: 'Foundation' },
      { q: 'What does the Sticky (`S=1`) flag in Extended Community `0x0600` accomplish?', a: 'B1-B2: It marks a MAC as statically pinned to a leaf so dynamic learns elsewhere cannot move it. Senior Detail: Setting `S=1` tells receiving VTEPs that the MAC is administrative/sticky (e.g., static security MAC or pinned gateway). Any dynamic Type 2 learn from another leaf with `S=0`—even with a higher sequence number—is rejected or flagged as a duplicate violation rather than moving the MAC.', difficulty: 'Intermediate' },
      { q: 'What happens in Cisco NX-OS when a MAC triggers duplicate-MAC detection (`5 moves in 180 seconds`)?', a: 'B1-B2: NX-OS freezes the MAC locally, stops advertising new mobility updates into BGP, and logs a duplicate-MAC alert. Senior Detail: Freezing prevents an L2 loop or broken NIC team from causing an infinite BGP sequence-number storm across the Spine RRs. L2RIB marks the MAC as `Duplicate` (`show l2route evpn mac ... duplicate`), keeps forwarding pinned to the pre-freeze/local location, and requires loop remediation + timer expiry or manual clear.', difficulty: 'Senior' },
      { q: 'Why does normal vPC port-channel load-balancing between two vPC Nexus leaves NOT trigger MAC Mobility sequence increments?', a: 'B1-B2: Both vPC peers share MAC state over the Peer-Link and advertise the same Anycast VTEP Next-Hop rather than competing as separate VTEPs. Senior Detail: When server packets hash to vPC Peer-1 and Peer-2 alternatively, Peer-Link CFS synchronizes the MAC as a single logical vPC port-channel learn; both peers keep the same sequence number and shared Anycast VIP, avoiding false mobility flaps.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN (MAC Mobility & Duplicate Detection)', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 7432 — Section 7.7 MAC Mobility Extended Community & Section 15', url: REFS.rfc7432 }
    ]
  });

  // =========================================================================
  // 11. evpn5d2b-rt-rmac-encap-communities
  // =========================================================================
  addTopic(cisco, CAT, SUB_RT, {
    id: 'evpn5d2b-rt-rmac-encap-communities',
    title: 'Router MAC (`0x0603`) & VXLAN Encapsulation (`0x030c`) Communities: System RMAC vs vPC Virtual RMAC',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Examine how Router MAC (0x0603) drives inner Ethernet rewriting across Symmetric IRB L3VNIs, why VXLAN Encapsulation (0x030c, Type 8) is mandatory, and when NX-OS uses System RMAC vs vPC Virtual RMAC.',
    tags: ['Router MAC', '0x0603', '0x030c', 'Encapsulation', 'Virtual RMAC', 'vPC', 'Symmetric IRB'],
    overview: 'Every EVPN route that builds a Layer 3 VXLAN tunnel (**Type 2 MAC/IP** via L3VNI and **Type 5 IP Prefix**) or specifies VXLAN data-plane encapsulation relies on two BGP Extended Communities defined in **RFC 8365 / RFC 9012**: **BGP Encapsulation (`0x030c`, Tunnel Type = 8 for VXLAN)** and **EVPN Router’s MAC (`0x0603`)**. In Cisco NX-OS vPC topologies, a subtle hardware distinction separates **System RMAC** (unique per physical Nexus chassis) from **vPC Virtual RMAC** (shared between vPC Peer-1 and Peer-2 when `advertise virtual-rmac` is configured on `nve1`)—directly dictating whether Symmetric IRB decapsulation works cleanly across both vPC peers.',
    keyConcepts: [
      { term: 'VXLAN Encapsulation Extended Community (`0x030c`, Tunnel Type = 8)', detail: 'Opaque Extended Community `Type=0x03, Sub-Type=0x0c` carrying **Tunnel Type = 8 (VXLAN)**. If an inbound route-map strips extended communities (`send-community extended` missing) or receives a non-VXLAN tunnel type (e.g., MPLS=10 or NVGRE=9), NX-OS cannot program a VXLAN NVE hardware adjacency for that route.' },
      { term: 'Router’s MAC Extended Community (`0x0603`) in L3VNI Forwarding', detail: 'EVPN Extended Community `Type=0x06, Sub-Type=0x03` embeds a 6-byte MAC address inside the BGP UPDATE. When Ingress Leaf-3 routes a packet across `L3VNI 50001` toward Egress Leaf-1, Leaf-3 sets `Inner SMAC = Leaf-3 RMAC` and **`Inner DMAC = Leaf-1 RMAC (from 0x0603)`** so Leaf-1’s Cloud Scale ASIC recognizes the inner frame as an L3-routed packet belonging to its own L3VNI SVI (`Vlan999`) and performs the final tenant VRF lookup.' },
      { term: 'System RMAC vs vPC Virtual RMAC (`advertise virtual-rmac`)', detail: 'A standalone leaf advertises its chassis System RMAC (`0x0603`) alongside its PIP VTEP. On a **vPC Anycast VTEP**, both peers share one Anycast VIP (`10.255.254.1`), so underlay ECMP can deliver an L3VNI packet to **either** vPC peer. With **`advertise virtual-rmac`** on `interface nve1`, both peers advertise and program the **identical Virtual RMAC** (derived from `0200.<vip-hex>`) in hardware so whichever peer receives the VXLAN packet owns that RMAC and routes it directly without dropping it as an unknown unicast MAC!' }
    ],
    architectureDetails: [
      { term: 'Virtual RMAC + `advertise-pip` Split Behavior', title: 'Virtual RMAC + `advertise-pip` Split Behavior', detail: 'When both `advertise virtual-rmac` (under `interface nve1`) and `advertise-pip` (under `router bgp -> address-family l2vpn evpn`) are configured on a vPC Border Leaf: **Type 2 MAC/IP** uses `Anycast VIP + Virtual RMAC`, while **Type 5** uses `Primary IP (PIP) + System RMAC`. Inspecting `0x0603` immediately reveals which forwarding path a route uses!' },
      { term: 'Asymmetric RMAC Drop on vPC Without Virtual RMAC', title: 'Asymmetric RMAC Drop on vPC Without Virtual RMAC', detail: 'If a vPC peer advertises Anycast VIP with its **System RMAC** instead of Virtual RMAC (or if `advertise virtual-rmac` is configured on Peer-1 only), a packet encapsulated by a remote leaf to Anycast VIP with Peer-1’s System RMAC that hashes across the Spine to Peer-2 arrives at Peer-2 with an unfamiliar inner DMAC—causing silent hardware drops or Peer-Link flooding.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never enable `advertise virtual-rmac` on only one member of a vPC pair, and never apply a BGP `route-map` using `set extcommunity` without the `additive` keyword—overwriting extended communities strips `0x0603` (RMAC) and `0x030c` (VXLAN Encap), instantly breaking all L3VNI routing even while BGP routes appear `valid, best`.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Snapshot `checkpoint pre-rmac-policy` before modifying `advertise virtual-rmac`, `advertise-pip`, or BGP outbound/inbound extended-community route-maps. If L3VNI traffic fails after a policy edit, run `rollback running-config checkpoint pre-rmac-policy`.' }
    ],
    cliConfigs: [
      {
        title: 'vPC Virtual RMAC & `advertise-pip` Verification in NX-OS 10.4(x) (Simulated evidence)',
        label: 'vPC Virtual RMAC & `advertise-pip` Verification in NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface nve1
  advertise virtual-rmac
!
router bgp 65100
  address-family l2vpn evpn
    advertise-pip
!
show nve interface nve 1 detail | include "Router-Mac|Primary|Secondary"
show l2route evpn rmac all
show forwarding adjacency vxlan`
      },
      {
        title: 'Inspecting `0x0603` Router MAC & `0x030c` Encap=VXLAN in BGP Detail (Simulated evidence)',
        label: 'Inspecting `0x0603` Router MAC & `0x030c` Encap=VXLAN in BGP Detail (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn 10.10.10.50
! Confirm Extended Community line:
!   RT:65100:10010 RT:65100:50001 ENCAP:8 Router MAC:0200.0aff.fe01 (Virtual RMAC)
show bgp l2vpn evpn [5]:[0]:[0]:[0]:[0.0.0.0]/224
! Confirm with advertise-pip on Border:
!   Next Hop: 10.255.1.21 (PIP), ENCAP:8, Router MAC:<Border1-System-RMAC>`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` displays both `Router-Mac` (System) and `Virtual Router-Mac` (`0200.0aff.fe01`, derived from `10.255.254.1`), `show bgp l2vpn evpn` prints `ENCAP:8` and `Router MAC:0200.0aff.fe01` on Type 2 MAC/IP routes, and `show l2route evpn rmac all` confirms remote VTEP RMAC adjacencies are programmed.',
    comparisonTable: {
      title: 'System RMAC vs vPC Virtual RMAC on Cisco Nexus 9000',
      headers: ['Attribute', 'System RMAC', 'vPC Virtual RMAC (`advertise virtual-rmac`)'],
      rows: [
        ['Scope', 'Unique per physical chassis', 'Shared identically across vPC Peer-1 & Peer-2'],
        ['Typical MAC Value', 'Chassis backplane MAC (e.g., `5000.0001.0007`)', 'Derived from Anycast VIP (e.g., `0200.0aff.fe01`)'],
        ['Paired Next-Hop IP', 'Primary IP (PIP)', 'Secondary Anycast VIP (`10.255.254.1`)'],
        ['Used By (with `advertise-pip`)', 'Route Type 5 (Border/external L3 prefixes)', 'Route Type 2 MAC/IP (dual-homed vPC endpoints)'],
        ['Risk if Misconfigured', 'N/A on standalone; breaks vPC if paired with VIP', 'Asymmetric ECMP drops if enabled on only 1 peer']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Symmetric IRB pings to a dual-homed vPC server experience ~50% packet loss while L2 intra-VLAN pings succeed 100%',
        causes: [
          '`advertise virtual-rmac` is enabled on vPC Peer-1 but missing on vPC Peer-2 (or missing on both while advertising Anycast VIP).',
          'Half of the underlay ECMP flows hit Peer-2 carrying Peer-1’s RMAC as inner DMAC, which Peer-2 drops because it does not own Peer-1’s System RMAC.'
        ],
        resolution: [
          'Verify `show nve interface nve 1 detail` on **both** vPC peers shows identical `Virtual-RMac` and `Secondary IP`.',
          'Add `advertise virtual-rmac` under `interface nve1` on both vPC peers and verify `show bgp l2vpn evpn` updates `0x0603` to the Virtual RMAC.'
        ]
      },
      {
        symptom: 'Route Type 2 MAC/IP or Type 5 route sits in `show bgp l2vpn evpn` as `valid, best`, yet never installs into `show ip route vrf <tenant>`',
        causes: [
          'Outbound or inbound `route-map` used `set extcommunity ...` without `additive`, wiping `ENCAP:8 (0x030c)` or `Router MAC (0x0603)`.',
          'Upstream BGP peer omitted `send-community extended`, stripping `0x0603` and `0x030c`.'
        ],
        resolution: [
          'Inspect `show bgp l2vpn evpn <prefix>` and confirm **both** `ENCAP:8` and `Router MAC:<mac>` appear in `Extended Community:`.',
          'Add `additive` to any `set extcommunity` route-map clauses and ensure `send-community extended` is active on all EVPN neighbors.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing `0x0603` RMAC & `0x030c` Encap Extended Communities',
      objectives: [
        'Observe how Virtual RMAC (`0200.xxxx.xxxx`) prevents 50% ECMP blackholing on vPC Anycast VTEPs',
        'Test and recover from accidental `set extcommunity` overwrite stripping `0x0603`/`0x030c`'
      ],
      steps: [
        'Enable `advertise virtual-rmac` on vPC Leaf-1 and Leaf-2 with VIP `10.255.254.1`, and compute the derived Virtual RMAC (`0200.0aff.fe01`).',
        'Inspect `show bgp l2vpn evpn` on Leaf-3 and verify `ENCAP:8` and `Router MAC:0200.0aff.fe01` appear on Type 2 MAC/IP routes.',
        'Verify `show l2route evpn rmac all` on Leaf-3 maps `0200.0aff.fe01` to `10.255.254.1`.'
      ]
    },
    interviewQA: [
      { q: 'Why does Symmetric IRB over VXLAN L3VNI require the Router MAC Extended Community (`0x0603`)?', a: 'B1-B2: The ingress leaf needs to know the egress leaf’s router MAC address so the egress leaf recognizes and L3-routes the inner VXLAN packet. Senior Detail: Unlike L2VNI bridging (which preserves the destination host’s MAC), L3VNI routing requires the ingress VTEP to rewrite the inner DMAC to the egress VTEP’s RMAC (`0x0603`), triggering the egress ASIC to strip the inner L2 header and perform the tenant VRF lookup.', difficulty: 'Foundation' },
      { q: 'What breaks if a BGP route-map removes the `0x030c` Encapsulation (`ENCAP:8`) or `0x0603` Router MAC community?', a: 'B1-B2: The receiving leaf cannot build a VXLAN L3 adjacency and fails to install the route into the tenant VRF FIB. Senior Detail: Even if the Route Target matches and the route shows `valid, best` in BGP, NX-OS refuses to program a VXLAN L3VNI next-hop without knowing both the encapsulation type (`ENCAP:8 = VXLAN`) and the target VTEP’s RMAC (`0x0603`). Always use `additive` in `set extcommunity` policies.', difficulty: 'Intermediate' },
      { q: 'Why do Cisco Nexus vPC Anycast VTEPs require `advertise virtual-rmac` on `interface nve1`?', a: 'B1-B2: Both vPC leaves share the same Anycast VTEP IP, so they must also share the same Virtual RMAC to process ECMP traffic arriving on either peer. Senior Detail: Because Spine ECMP hashes incoming L3VNI packets across Peer-1 and Peer-2 for the shared Anycast VIP, Peer-2 could receive a packet carrying Peer-1’s System RMAC if Virtual RMAC isn’t used. `advertise virtual-rmac` derives a shared MAC (`0200.<vip-hex>`) owned by both peers so either chassis routes the frame cleanly.', difficulty: 'Senior' },
      { q: 'When `advertise virtual-rmac` and `advertise-pip` are both configured on a vPC Border Leaf, how can you tell from `show bgp l2vpn evpn` whether a route came from the Type 2 or Type 5 pipeline?', a: 'B1-B2: Type 2 routes carry the shared Anycast VIP and Virtual RMAC, whereas Type 5 routes carry the individual Border PIP and System RMAC. Senior Detail: Inspecting `Next Hop` and `Router MAC (0x0603)` shows Type 2 MAC/IP anchored to `VIP + 0200.<vip-hex>` (preserving vPC Active-Active server homing), while Type 5 external/subnet routes anchor to `PIP + chassis System RMAC` (preventing asymmetric WAN return loops).', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) VXLAN vPC & advertise-pip / virtual-rmac', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 8365 — Section 5.1.1 & 5.2 Router MAC & Encapsulation Extended Communities', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 12. evpn5d2b-rt-rfc-vs-nxos-nuances
  // =========================================================================
  addTopic(cisco, CAT, SUB_RT, {
    id: 'evpn5d2b-rt-rfc-vs-nxos-nuances',
    title: 'IETF RFC 7432/8365/9136 vs Cisco NX-OS 10.3/10.4 Nuances: `evpn -> vni l2`, `vrf context` & vPC vs EVPN MH',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Separate pure IETF RFC terminology (EVI, MAC-VRF, IP-VRF, ESI-LAG) from Cisco NX-OS 10.3/10.4 implementation mechanics (`evpn -> vni l2`, `vrf context`, vPC Anycast VTEP, and `rd/rt auto`).',
    tags: ['RFC vs NX-OS', 'EVI', 'MAC-VRF', 'IP-VRF', 'vPC Anycast', 'NX-OS 10.4'],
    overview: 'Engineers who study vendor-neutral EVPN RFCs (**RFC 7432, 8365, 9136**) alongside Cisco Nexus 9000 documentation frequently get tripped up by terminology and architectural divergence. RFCs speak in terms of **MAC-VRFs**, **IP-VRFs**, **EVIs**, and **10-byte ESI multi-homing**, whereas Cisco NX-OS 10.3/10.4 implements a pragmatic split across `vlan -> vn-segment`, `evpn -> vni <L2VNI> l2` (MAC-VRF), `vrf context` (IP-VRF), and **vPC Anycast VTEP** as the primary dual-homing architecture. Knowing exactly where NX-OS follows the RFC verbatim versus where Cisco uses proprietary vPC extensions is essential for multi-vendor DCI and senior architecture reviews.',
    keyConcepts: [
      { term: 'RFC MAC-VRF / EVI vs NX-OS `evpn -> vni <L2VNI> l2`', detail: 'RFC 7432 defines an **EVI (EVPN Instance)** / **MAC-VRF**; NX-OS defaults to **VLAN-based service** (1 VLAN = 1 Bridge Domain = 1 L2VNI = 1 `evpn vni <id> l2` block) with `Ethernet Tag ID = 0`—unlike Junos/IOS-XR which frequently use **VLAN-aware bundle** service (`Ethernet Tag ID = VLAN ID`).' },
      { term: 'RFC ESI Multi-Homing vs Cisco vPC Anycast VTEP', detail: 'RFC 7432 specifies **ESI-LAG (Types 1 & 4)** for Active-Active multi-homing. Cisco NX-OS predominantly deploys **vPC Anycast VTEP** (`feature vpc` + secondary IP on `nve1`), replacing Types 1 and 4 with Peer-Link CFS state sync and `advertise virtual-rmac`—keeping `ESI = 0` on all vPC Type 2 routes. (`evpn esi multihoming` exists separately on non-vPC N9K leaves.)' },
      { term: 'RFC `rd`/`rt` Derivation vs NX-OS `auto` (`32767+VLAN` & 2-Byte/4-Byte ASN)', detail: 'NX-OS `rd auto` builds `<BGP-Router-ID>:<32767+VLAN>` for L2VNIs and `<BGP-Router-ID>:<VRF-ID>` for L3VNIs. NX-OS `route-target both auto` builds `<ASN>:<VNI>` for 2-byte ASNs, or **`<4-byte-ASN>:<L2VNI>` / Type 2 RT** (note: in 4-byte ASN topologies where VNI > 65535, manual RTs or Type-2 Extended Communities are required because RFC 4360 4-byte-ASN RT only has a 2-byte Local Admin field!).' }
    ],
    architectureDetails: [
      { term: 'RFC 9136 Interface-less vs NX-OS Default `L3VNI + ip forward`', title: 'RFC 9136 Interface-less vs NX-OS Default `L3VNI + ip forward`', detail: 'NX-OS implements RFC 9136 Interface-less IP-VRF-to-IP-VRF routing by binding a dedicated **L3VNI VLAN** (`vlan 999 -> vn-segment 50001`) to an SVI configured with `vrf member <TENANT>` and `ip forward`, linked via `vrf context -> vni 50001` and `nve1 -> member vni 50001 associate-vrf`. Multi-vendor interop requires matching `GW IP = 0` Interface-less mode and matching VNI-to-RT mappings.' },
      { term: 'Type 3 IMET vs Underlay PIM Multicast BUM', title: 'Type 3 IMET vs Underlay PIM Multicast BUM', detail: 'While RFC 7432/8365 defines Type 3 PMSI for both Ingress Replication and P2MP/ASM multicast tunnels (`Tunnel Type 3/4/5`), NX-OS traditionally uses native underlay PIM/IGMP (`mcast-group`) without Type 3 IMET when underlay multicast is chosen, reserving Type 3 IMET for `ingress-replication protocol bgp`.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never rely on `route-target both auto` across multi-AS eBGP overlay fabrics or 4-byte ASN topologies (`AS > 65535`) with VNIs `> 65535`: in eBGP fabrics where Leaf-1 (`AS 65101`) and Leaf-2 (`AS 65102`) have different ASNs, `auto` generates mismatched RTs (`65101:10010` vs `65102:10010`), causing total silent import failure unless explicit RTs (e.g., `route-target both 65000:10010`) or `rewrite-evpn-rt-asn` are configured!' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Take `checkpoint pre-rt-interop` before switching from `route-target both auto` to explicit multi-vendor/eBGP RTs (`route-target import/export <ASN>:<VNI>`). Revert immediately via `rollback running-config checkpoint pre-rt-interop` if cross-vendor or cross-POD routes fail to import.' }
    ],
    cliConfigs: [
      {
        title: 'eBGP Multi-AS & Multi-Vendor Explicit RT vs `auto` in NX-OS 10.4(x) (Simulated evidence)',
        label: 'eBGP Multi-AS & Multi-Vendor Explicit RT vs `auto` in NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! In eBGP overlay (different ASNs per leaf/pod), 'auto' breaks unless explicit RT or rewrite-evpn-rt-asn is used:
evpn
  vni 10010 l2
    rd auto
    route-target import 65000:10010
    route-target export 65000:10010
!
vrf context TENANT-A
  vni 50001
  rd auto
  address-family ipv4 unicast
    route-target import 65000:50001 evpn
    route-target export 65000:50001 evpn`
      },
      {
        title: 'Auditing Auto-Derived RD/RT Values & Service Mode in NX-OS (Simulated evidence)',
        label: 'Auditing Auto-Derived RD/RT Values & Service Mode in NX-OS (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn vni 10010
show vrf TENANT-A detail
show running-config section "^evpn"
! Confirm exact auto-generated RD (<RID>:<32767+VLAN>) and RT (<ASN>:<VNI>)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn vni 10010` confirms `RD` is `<RouterID>:32777` (for VLAN 10) and `RT` is either `<ASN>:10010` (iBGP `auto`) or `65000:10010` (explicit multi-AS), ensuring seamless import across eBGP overlay peers or non-Cisco VTEPs.',
    comparisonTable: {
      title: 'IETF EVPN RFC Terminology vs Cisco NX-OS 10.4(x) Constructs',
      headers: ['IETF RFC 7432 / 8365 / 9136', 'Cisco NX-OS 10.4(x) Implementation', 'Key Interop / Operational Nuance'],
      rows: [
        ['EVI / MAC-VRF', '`vlan <id> -> vn-segment <L2VNI>` + `evpn -> vni <L2VNI> l2`', 'NX-OS defaults to VLAN-based (Eth Tag = 0)'],
        ['IP-VRF (Tenant L3)', '`vrf context <name>` + `vni <L3VNI>` + L3VNI SVI (`ip forward`)', 'Requires `route-target both ... evpn` (not plain VPNv4)'],
        ['Active-Active Multi-Homing', 'ESI-LAG + Route Types 1 & 4', 'vPC Anycast VTEP (Types 1 & 4 absent) or `evpn esi multihoming`'],
        ['RT Auto-Assignment', 'Operator policy / Type-0 or Type-2 RT', '`auto` uses local BGP ASN (`<ASN>:<VNI>`)—fails in eBGP without explicit RT'],
        ['BUM PMSI Tunnel', 'Type 3 IMET for IR or Multicast PMSI', 'Type 3 used for IR; underlay `mcast-group` omits Type 3']
      ]
    },
    troubleshooting: [
      {
        symptom: 'In an eBGP EVPN overlay fabric (unique ASN per leaf), all BGP EVPN sessions are Established, yet zero remote Type 2/3/5 routes import',
        causes: [
          'Every leaf uses `route-target both auto` / `auto evpn`, generating leaf-specific RTs (`65101:10010` vs `65102:10010`) that never match.',
          'Spine eBGP peers lack `retain route-target all` or `rewrite-evpn-rt-asn`.'
        ],
        resolution: [
          'Replace `auto` RTs with explicit fabric-wide RTs (`route-target import/export 65000:10010` and `65000:50001 evpn`) or configure `rewrite-evpn-rt-asn` where appropriate.',
          'Confirm Spine eBGP route-servers retain all RTs (`retain route-target all`).'
        ]
      },
      {
        symptom: 'Multi-vendor peering between Cisco NX-OS 10.4 and Arista/Junos VTEP fails to bridge VLAN 10 despite matching VNI 10010',
        causes: [
          'Peer vendor uses VLAN-aware bundle (`Ethernet Tag ID = 10`) while NX-OS uses VLAN-based (`Ethernet Tag ID = 0`).',
          'Peer vendor uses MPLS-over-UDP or shifted MPLS label encoding instead of RFC 8365 VXLAN raw 24-bit VNI.'
        ],
        resolution: [
          'Configure peer vendor for VLAN-based EVPN (`Ethernet Tag ID = 0`) and VXLAN encapsulation (`0x030c` Tunnel Type 8).',
          'Compare `show bgp l2vpn evpn` prefix `[2]:[0]:[0]:...` and `Label: 10010` on both sides.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Catching the eBGP `route-target both auto` Trap & Multi-Vendor Alignment',
      objectives: [
        'Explain why `route-target both auto` works in iBGP AS 65100 yet breaks silently in eBGP multi-AS overlays',
        'Verify NX-OS VLAN-based (`Eth Tag = 0`) vs VLAN-aware (`Eth Tag = VLAN`) wire expectations'
      ],
      steps: [
        'Inspect `evpn -> vni 10010 l2 -> route-target both auto` on Leaf-1 (`AS 65101`) vs Leaf-2 (`AS 65102`) and observe the generated `65101:10010` vs `65102:10010` RTs.',
        'Switch to explicit RTs `65000:10010` and `65000:50001 evpn` and confirm immediate route import across both ASNs.',
        'Check `show bgp l2vpn evpn` to verify `Ethernet Tag ID = 0` for VLAN-based NX-OS operation.'
      ]
    },
    interviewQA: [
      { q: 'Why does `route-target both auto` work seamlessly in an iBGP EVPN fabric yet silently fail in an eBGP per-leaf ASN overlay?', a: 'B1-B2: Because `auto` derives the Route Target from each switch’s local BGP AS number, which differs on every leaf in eBGP. Senior Detail: In iBGP (`AS 65100` everywhere), `auto` generates `65100:10010` uniformly. In eBGP where Leaf-1 is `AS 65101` and Leaf-2 is `AS 65102`, `auto` generates `65101:10010` vs `65102:10010`—so routes arrive at Spine/remote leaves and fail RT import unless explicit RTs or `rewrite-evpn-rt-asn` are configured.', difficulty: 'Foundation' },
      { q: 'What is the difference between VLAN-based EVPN (NX-OS default) and VLAN-aware bundle service in `show bgp l2vpn evpn`?', a: 'B1-B2: VLAN-based sets Ethernet Tag ID to 0 and uses one EVI per VLAN, while VLAN-aware puts the VLAN ID into Ethernet Tag ID. Senior Detail: In NX-OS, each VLAN maps to its own L2VNI and its own `evpn -> vni <L2VNI> l2` RD/RT instance, leaving `Eth Tag = 0`. In multi-vendor VLAN-aware bundles, multiple VLANs share one EVI RD/RT and disambiguate via non-zero `Eth Tag = <VLAN-ID>`.', difficulty: 'Intermediate' },
      { q: 'What happens in NX-OS if you use a 4-byte BGP ASN (`AS 4200000100`) together with `route-target both auto` and VNI `100010`?', a: 'B1-B2: A standard 4-byte ASN Route Target only leaves 2 bytes (0–65535) for the local value, so VNIs above 65535 cannot fit in `auto` 4-byte RTs. Senior Detail: RFC 4360 4-octet AS Extended Communities allocate 4 bytes for the ASN and only 2 bytes (`<= 65535`) for the Local Administrator field. NX-OS must either map to a 2-byte pseudo-ASN explicit RT (e.g., `65000:100010`) or use IPv4-address-specific RTs.', difficulty: 'Senior' },
      { q: 'Why does an NX-OS `vrf context` require an extra VLAN and `interface Vlan999` with `ip forward` for L3VNI operation?', a: 'B1-B2: NX-OS maps the L3VNI to a dedicated internal/transit VLAN and SVI (`ip forward`) so the Cloud Scale ASIC has an L3 router interface for VXLAN decapsulation. Senior Detail: Unlike some platforms that terminate L3VNI purely in software VRF abstraction, Nexus 9000 binds `vrf context -> vni 50001` to `vlan 999 -> vn-segment 50001` and `interface Vlan999 (vrf member + ip forward)` plus `nve1 -> member vni 50001 associate-vrf` to program hardware RMAC decap and VRF lookup.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN (eBGP & Multi-AS RTs)', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 7432 — Section 5 Service Interfaces', url: REFS.rfc7432 },
      { label: 'RFC 8365 — Network Virtualization Overlay Using EVPN', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 13. evpn5d2b-rt-reading-bgp-l2route
  // =========================================================================
  addTopic(cisco, CAT, SUB_RT, {
    id: 'evpn5d2b-rt-reading-bgp-l2route',
    title: 'Reading `show bgp l2vpn evpn` & `show l2route evpn` Tables: Local vs Remote & Imported vs Non-Imported',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Build fluent command-line literacy across `show bgp l2vpn evpn`, `show l2route evpn mac-ip all`, `show l2route evpn mac all`, and `show bgp l2vpn evpn vni` to separate local learns, remote imports, and unimported BGP state.',
    tags: ['show bgp l2vpn evpn', 'show l2route evpn', 'BGP Table', 'L2RIB', 'Route Import', 'NX-OS'],
    overview: 'Even experienced engineers frequently misread `show bgp l2vpn evpn` because NX-OS splits routes into **locally originated RD blocks**, **locally imported L2VNI/VRF RD blocks**, and (on Route Reflectors or `retain route-target all` nodes) **unimported BGP RIB entries**. Mastering the exact visual cues—status codes (`*>`, `*>i`, `* i`), Next-Hop (`0.0.0.0` vs local VTEP vs remote VTEP), `Imported to:` / `Import` markers, and **L2RIB (`show l2route evpn`)** `Prod` (`Local` vs `BGP` vs `VXLAN`) and `Next Hop (s)` fields—lets you trace any forwarding fault from BGP down to hardware programming in under 60 seconds.',
    keyConcepts: [
      { term: 'Local Origination vs Remote Import in `show bgp l2vpn evpn`', detail: 'A route originated by **this leaf** shows **`*>`** with Next-Hop equal to **this leaf’s NVE VTEP IP** (or `0.0.0.0` for locally redistributed Type 5 before NVE/VTEP rewrite) and Weight `32768`. A route learned from a remote leaf shows **`*>i`** (iBGP) or **`*>`** (eBGP) with Next-Hop = remote VTEP IP (`10.255.254.2`) and `Originator / Cluster-list` (if via Spine RR).' },
      { term: 'Imported vs Non-Imported Routes in `show bgp l2vpn evpn`', detail: 'Seeing a route in `show bgp l2vpn evpn` on a Route Reflector (`retain route-target all`) or a leaf with `retain` does **NOT** mean it is active in an L2VNI or VRF! You must check the **RD header** (`Route Distinguisher: 10.255.0.12:32777` original vs `Route Distinguisher: 10.255.0.11:32777 (L2VNI 10010)` imported) or run `show bgp l2vpn evpn <prefix>` to verify `Imported to: VNI 10010` / `[VRF TENANT-A]`.' },
      { term: 'Reading `show l2route evpn mac-ip all` & `mac all` (`Prod` & `Flags`)', detail: 'L2RIB (`l2route`) sits between BGP and hardware MAC/ARP tables. `Prod: Local` means learned on a local port/SVI (`Next Hop: Eth1/5` or `Po10`); `Prod: BGP` means imported from a remote VTEP (`Next Hop: 10.255.254.2`); `Flags: St` indicates Static/Sticky, `Dup` indicates duplicate freeze, and `R` / `L` indicate ARP/IP binding readiness.' }
    ],
    architectureDetails: [
      { term: 'Why `show bgp l2vpn evpn` Shows Two Copies of Imported Routes', title: 'Why `show bgp l2vpn evpn` Shows Two Copies of Imported Routes', detail: 'When Leaf-1 imports Leaf-2’s Type 2 route (`RD 10.255.0.12:32777`), NX-OS displays the received NLRI under Leaf-2’s RD **and** (when imported into L2VNI 10010 or VRF `TENANT-A`) displays an imported copy under Leaf-1’s local L2VNI/VRF RD section (`L2VNI 10010` / `VRF TENANT-A`). On a Spine RR with `retain route-target all`, only the originator’s RD appears—no local `(L2VNI ...)` section exists.' },
      { term: 'Correlation Chain: BGP -> L2RIB -> UFD/L2FM -> Hardware', title: 'Correlation Chain: BGP -> L2RIB -> UFD/L2FM -> Hardware', detail: 'Always read top-down: (1) `show bgp l2vpn evpn` (control-plane receipt & best-path), (2) `show bgp l2vpn evpn <prefix>` (RT import & `ENCAP:8`/`RMAC`), (3) `show l2route evpn mac-ip all` (L2RIB acceptance & `Dup` checks), and (4) `show mac address-table` / `show ip route vrf` (data-plane install).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never run unfiltered `show bgp l2vpn evpn` or `show l2route evpn mac-ip all` blindly on a leaf holding 100,000+ MAC/IP routes during a high-CPU control-plane event—always scope by `vni <vni>`, `evi <vlan>`, `route-type <n>`, or a specific MAC/IP prefix.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Verification commands are read-only; however, if an investigation leads to clearing BGP or L2RIB (`clear bgp l2vpn evpn` / `clear l2route`), capture `checkpoint pre-evpn-clear` and `show bgp l2vpn evpn summary` baselines first, and prefer targeted soft-reconfig (`soft in`) over hard session resets.' }
    ],
    cliConfigs: [
      {
        title: 'Scoped BGP EVPN Inspection: Local Origination vs Remote Import (Simulated evidence)',
        label: 'Scoped BGP EVPN Inspection: Local Origination vs Remote Import (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn vni-id 10010
! Local path example:
!   Route Distinguisher: 10.255.0.11:32777 (L2VNI 10010)
!   *>l[2]:[0]:[0]:[48]:[0050.5689.1101]:[32]:[10.10.10.50]/272
!       Next Hop: 10.255.254.1   Weight: 32768
! Remote imported path example:
!   *>i[2]:[0]:[0]:[48]:[0050.5689.2202]:[32]:[10.10.10.60]/272
!       Next Hop: 10.255.254.2   Metric: 0   LocPrf: 100`
      },
      {
        title: 'Correlating BGP EVPN with L2RIB (`show l2route evpn`) & Hardware Tables (Simulated evidence)',
        label: 'Correlating BGP EVPN with L2RIB (`show l2route evpn`) & Hardware Tables (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show l2route evpn mac evi 10
show l2route evpn mac-ip evi 10
! Expected output columns:
!   Topology | Mac Address    | Prod  | Flags | Seq No | Next-Hops
!   10       | 0050.5689.1101 | Local | L,    | 0      | Po10
!   10       | 0050.5689.2202 | BGP   | SplR  | 0      | 10.255.254.2
show mac address-table address 0050.5689.2202 vlan 10
show ip arp suppression-cache vlan 10`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn vni-id 10010` clearly separates `*>l` local entries (`Weight 32768`) from `*>i` remote entries (`LocPrf 100`), while `show l2route evpn mac-ip evi 10` confirms `0050.5689.1101` (`Prod: Local`, `Next-Hops: Po10`) and `0050.5689.2202` (`Prod: BGP`, `Next-Hops: 10.255.254.2`) are active and error-free.',
    comparisonTable: {
      title: 'Quick-Reference Decoder for `show bgp l2vpn evpn` & `show l2route evpn` Flags',
      headers: ['Command & Indicator', 'Meaning in NX-OS 10.4(x)', 'Forwarding Readiness'],
      rows: [
        ['BGP `*>l` / `Weight 32768`', 'Locally originated EVPN route on this VTEP', 'Exported toward Spine RR / remote peers'],
        ['BGP `*>i` / `LocPrf 100`', 'Remote iBGP EVPN route, valid & best', 'Eligible for L2RIB / VRF import if RT matches'],
        ['BGP `* i` (missing `>`)', 'Valid remote route, but NOT best path (or inaccessible NH)', 'Check `show bgp l2vpn evpn <prefix>` for NH or tie-break'],
        ['L2RIB `Prod: Local`', 'Learned from local switchport/port-channel/SVI', 'Exported into BGP EVPN'],
        ['L2RIB `Prod: BGP`', 'Imported from BGP EVPN into L2RIB', 'Programmed into hardware MAC / ARP suppression'],
        ['L2RIB `Flags: Dup`', 'Frozen due to duplicate MAC flaps', 'Suppressed from BGP / check downstream L2 loop']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A MAC/IP exists in `show bgp l2vpn evpn` on a leaf with `* i` (no `>`), and never appears in `show l2route evpn mac-ip all`',
        causes: [
          'Next-Hop VTEP IP is flagged `(inaccessible)` because the underlay OSPF/IS-IS/eBGP table lacks a `/32` route to it.',
          'Route was not imported into any local L2VNI/VRF (visible only if `retain route-target all` is set).'
        ],
        resolution: [
          'Run `show bgp l2vpn evpn <prefix>` and inspect the `Next Hop` line for `(inaccessible)` and the `Imported to:` section.',
          'Restore underlay reachability to the remote VTEP loopback IP or align local L2VNI/VRF `route-target import`.'
        ]
      },
      {
        symptom: 'Host is visible in `show l2route evpn mac evi 10` (`Prod: BGP`), yet `show ip arp suppression-cache vlan 10` is missing its IP',
        causes: [
          'Remote leaf originated only a Type 2 MAC-only route (`/216`) instead of MAC/IP (`/272`).',
          'Local leaf has `suppress-arp` disabled under `member vni 10010` on `interface nve1`.'
        ],
        resolution: [
          'Verify `show bgp l2vpn evpn` for that MAC shows `/272` (IPv4) rather than `/216` (MAC-only).',
          'Enable `suppress-arp` under `interface nve1 -> member vni 10010` on both leaves (after verifying `arp-ether` TCAM).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing One Host Across BGP, L2RIB, ARP Suppression & Hardware MAC',
      objectives: [
        'Distinguish local (`*>l`, `Prod: Local`) vs remote (`*>i`, `Prod: BGP`) entries in NX-OS tables',
        'Verify how `show bgp l2vpn evpn <prefix>` confirms exact `Imported to:` L2VNI and VRF targets'
      ],
      steps: [
        'Inspect `show l2route evpn mac-ip evi 10` on Leaf-1 for local host `10.10.10.50` and remote host `10.10.10.60`.',
        'Run `show bgp l2vpn evpn 10.10.10.60` on Leaf-1 and locate the `Route Distinguisher` header, `Next Hop`, `Extended Community`, and `Imported to:` lines.',
        'Verify `show mac address-table vlan 10` and `show ip arp suppression-cache vlan 10` match the L2RIB state.'
      ]
    },
    interviewQA: [
      { q: 'What is the difference between `show bgp l2vpn evpn` and `show l2route evpn mac-ip all`?', a: 'B1-B2: `show bgp l2vpn evpn` shows the BGP control-plane table, whereas `show l2route evpn` shows the L2RIB mediation table that feeds hardware MAC and ARP caches. Senior Detail: BGP receives and filters EVPN NLRIs based on Route Targets and best-path rules; only imported, best routes pass down into L2RIB (`l2route`), which arbitrates between `Local`, `BGP`, and `VXLAN` producers (handling mobility and duplicate freeze) before programming hardware L2FM/ARP tables.', difficulty: 'Foundation' },
      { q: 'When reading `show bgp l2vpn evpn` on a Spine Route Reflector, why can a prefix show `*>i` even though the Spine has no `L2VNI` or `VRF` configured?', a: 'B1-B2: Spine Route Reflectors retain and reflect routes with `retain route-target all` without importing them into any local forwarding table. Senior Detail: On a Spine RR with `retain route-target all`, BGP keeps valid EVPN NLRIs in the global `l2vpn evpn` table solely for reflection (`*>i`), with zero `Imported to:` local L2VNI or VRF consumer. On a Leaf, however, seeing a route only in global BGP without local import indicates an RT mismatch.', difficulty: 'Intermediate' },
      { q: 'In `show bgp l2vpn evpn`, what does the `l` in `*>l` tell you compared to `*>i`?', a: 'B1-B2: `*>l` marks a locally originated EVPN route on this switch, while `*>i` marks an iBGP-learned route from a remote VTEP. Senior Detail: Locally originated routes (`*>l`, `Weight 32768`) are injected by L2RIB or local VRF redistribution and exported to EVPN peers. Remote routes (`*>i`) arrive via Spine RR/eBGP peers and must pass RT import + underlay Next-Hop resolution before entering local L2RIB/VRF.', difficulty: 'Senior' },
      { q: 'If `show bgp l2vpn evpn` shows a remote Type 2 MAC/IP route as `*>i`, why might `show l2route evpn mac-ip all` still not contain it?', a: 'B1-B2: Either the route’s Route Target does not match any local L2VNI or VRF, or the route is only imported into the L3VNI VRF (not an L2VNI). Senior Detail: If Leaf-2 hosts `vrf TENANT-A` (`L3VNI 50001`) without `VLAN 10 / L2VNI 10010`, Leaf-2 imports the route into `TENANT-A`’s IP RIB (`/32`) via the L3VNI RT—so `show ip route vrf TENANT-A` has it while `show l2route evpn mac-ip evi 10` remains empty because VLAN 10 does not exist on Leaf-2.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Verifying VXLAN BGP EVPN', url: REFS.nxVxlanVerif104 },
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn104 }
    ]
  });

  // =========================================================================
  // 14. evpn5d2b-rt-missing-unimported-stale
  // =========================================================================
  addTopic(cisco, CAT, SUB_RT, {
    id: 'evpn5d2b-rt-missing-unimported-stale',
    title: 'Diagnosing Missing, Unimported & Stale EVPN Routes: RT Mismatches, Stale Seq Numbers & Invalid Next-Hops',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Apply a systematic four-quadrant triage framework to pinpoint why EVPN Type 2, Type 3, or Type 5 routes are missing at the source, unimported at the receiver, stuck with stale sequence numbers, or invalid due to underlay Next-Hop failures.',
    tags: ['EVPN Troubleshooting', 'Unimported Routes', 'Stale Sequence', 'Invalid Next-Hop', 'RT Mismatch', 'NX-OS'],
    overview: 'Real-world VXLAN EVPN outages rarely show "BGP Idle." Far more often, `show bgp l2vpn evpn summary` looks completely healthy (`Established`) while traffic silently blackholes because an EVPN route falls into one of four silent failure states: **(1) Never originated at the source** (missing `host-reachability protocol bgp`, `evpn vni l2`, or `advertise l2vpn evpn`), **(2) Dropped in transit or unimported at the receiver** (missing `retain route-target all` on Spine RR, missing `send-community extended`, or mismatched L2VNI/L3VNI RT), **(3) Invalid Next-Hop** (underlay loopback `/32` missing or filtered, producing `* i` without `>`), or **(4) Stale/Frozen state** (outdated MAC Mobility sequence number or L2RIB duplicate-MAC freeze).',
    keyConcepts: [
      { term: 'Failure Class 1 & 2: Missing Origination vs Unimported RT', detail: 'If the route is absent on the **originating leaf** (`show bgp l2vpn evpn` missing `*>l`), audit the local source trigger (`nve1`, `evpn vni l2`, SVI ARP, `vrf` `advertise l2vpn evpn`). If present on the source leaf and Spine RR (`*>i`) yet missing or unimported on the **remote leaf**, check `send-community extended`, Spine `retain route-target all`, and exact `route-target import` parity on both `evpn vni l2` and `vrf context`.' },
      { term: 'Failure Class 3: Invalid / Inaccessible BGP Next-Hop (`* i` Without `>`)', detail: 'When a remote leaf displays `* i` without the best-path `>` chevron, run `show bgp l2vpn evpn <prefix>` and inspect `Next Hop`. If it says `(inaccessible)`, BGP cannot recurse the VTEP IP (`10.255.254.2`) in the default VRF underlay routing table—commonly caused by a missing loopback advertisement in OSPF/IS-IS/eBGP underlay, or a Spine RR erroneously running `next-hop-self` on EVPN routes!' },
      { term: 'Failure Class 4: Stale Sequence Numbers & Duplicate Freeze', detail: 'If two leaves disagree on a host’s location, compare `EVPN Mobility:Seq` across both advertisements. A leaf stuck holding a stale local ARP/MAC (`Seq:0`) won’t blackhole traffic if a higher `Seq:1` exists, **unless** a route-map or frozen L2RIB `Dup` state suppresses the new `Seq:1` update—leaving remote leaves pinned to the dead `Seq:0` path.' }
    ],
    architectureDetails: [
      { term: 'The Spine RR `next-hop-self` Anti-Pattern', title: 'The Spine RR `next-hop-self` Anti-Pattern', detail: 'Configuring `next-hop-self` on a Spine Route Reflector under `address-family l2vpn evpn` rewrites the VTEP Next-Hop from the egress Leaf (`10.255.254.2`) to the Spine’s own loopback (`10.255.0.101`). Because Spines do not run `interface nve1` or host tenant VNIs, remote leaves either drop traffic or build VXLAN tunnels toward the Spine IP—breaking the fabric instantly.' },
      { term: 'Asymmetric `route-target import/export` Silent Drops', title: 'Asymmetric `route-target import/export` Silent Drops', detail: 'With BGP EVPN Automatic Route Target Filtering enabled by default on leaves, an unimported route doesn’t even appear in `show bgp l2vpn evpn` on the receiving leaf—it is discarded upon receipt (or never sent if ORF/RTC is active). Always verify exported RT on the source matches imported RT on the receiver.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never apply `next-hop-self` on Spine Route Reflectors or `disable-peer-as-check` blindly without checking `show bgp l2vpn evpn <prefix>` Next-Hop values; rewriting EVPN Next-Hop on a non-VTEP Spine corrupts data-plane encapsulation across every tenant VNI simultaneously.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture `checkpoint pre-evpn-tshoot` before modifying Spine RR templates, RT import/export policies, or underlay loopback redistribution. Restore via `rollback running-config checkpoint pre-evpn-tshoot` if unintended route churn occurs.' }
    ],
    cliConfigs: [
      {
        title: 'Four-Step Triage Commands for Missing / Unimported / Invalid EVPN Routes (Simulated evidence)',
        label: 'Four-Step Triage Commands for Missing / Unimported / Invalid EVPN Routes (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Step 1: Did source leaf originate it?
show bgp l2vpn evpn 10.10.10.50
! Step 2: Did Spine RR receive & reflect it (check retain route-target all & unchanged Next-Hop)?
show bgp l2vpn evpn neighbors 10.255.0.12 advertised-routes
! Step 3: On receiver, is Next-Hop reachable in underlay?
show ip route 10.255.254.2
! Step 4: On receiver, did L2RIB freeze it or VRF fail to import it?
show l2route evpn mac-ip all | include "10.10.10.50|Dup"`
      },
      {
        title: 'Checking Automated RT Filtering & Missing Extended Communities (Simulated evidence)',
        label: 'Checking Automated RT Filtering & Missing Extended Communities (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn neighbors 10.255.0.101 | include "Extended community|retain"
show running-config bgp | section "address-family l2vpn evpn"
! Confirm: send-community extended on leaves & spines; retain route-target all on Spine RRs; NO next-hop-self on Spines`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Walking the 4-step triage isolates the exact drop point—either missing local origination (`*>l`), stripped extended communities / missing RR `retain route-target all`, underlay Next-Hop `(inaccessible)` / erroneous Spine `next-hop-self`, or L2RIB `Dup` freeze.',
    comparisonTable: {
      title: 'EVPN Route Fault Triage Matrix',
      headers: ['Observed Symptom', 'Exact Root Cause', 'Diagnostic Proof Command', 'Fix'],
      rows: [
        ['Missing on source leaf BGP', 'Missing `evpn vni l2`, `nve1` `host-reachability`, or `advertise l2vpn evpn`', '`show l2route evpn mac` / `show nve vni`', 'Add missing `evpn` / `nve1` / `bgp vrf` stanza'],
        ['On source leaf, missing on Spine RR', 'Missing `retain route-target all` on Spine RR or `send-community extended`', '`show bgp l2vpn evpn` on Spine RR', 'Add `retain route-target all` & `send-community extended`'],
        ['On Spine RR, missing on remote leaf', 'Mismatched `route-target import` (e.g., eBGP `auto` ASN mismatch)', '`show bgp l2vpn evpn <prefix>` on source vs receiver', 'Align L2VNI/L3VNI import/export RTs'],
        ['On remote leaf as `* i` (no `>`)', 'VTEP Next-Hop `(inaccessible)` in default VRF or invalid Spine NH', '`show ip route <vtep-ip>`', 'Advertise VTEP loopback in underlay; remove Spine `next-hop-self`'],
        ['Traffic pinned to old leaf after move', 'New leaf froze MAC (`Dup`) or old leaf holds `Sticky (S=1)`', '`show l2route evpn mac ... duplicate` / `0x0600`', 'Clear loop / remove stale static MAC, then clear L2RIB']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Remote leaf shows `show bgp l2vpn evpn` routes with `Next Hop: 10.255.0.101` (the Spine RR loopback) instead of `10.255.254.2`',
        causes: [
          'Engineer accidentally configured `next-hop-self` under `address-family l2vpn evpn` on the Spine Route Reflector.',
          'All VXLAN encapsulated traffic is falsely sent toward the Spine RR, which has no NVE VTEP or tenant VRF.'
        ],
        resolution: [
          'Remove `next-hop-self` from all Spine RR `l2vpn evpn` neighbor/peer-template configs.',
          'Verify `show bgp l2vpn evpn` Next-Hop reverts to the originating leaf VTEP IPs (`10.255.254.x`).'
        ]
      },
      {
        symptom: 'Leaf-1 advertises `RT:65100:50001` on a Type 5 route, yet Leaf-2 never installs the prefix in `vrf TENANT-A`',
        causes: [
          'Leaf-2 configured `route-target both auto` (VPNv4) without `route-target both auto evpn` under `vrf context TENANT-A`.',
          'Leaf-2 lacks `member vni 50001 associate-vrf` on `interface nve1`, preventing L3VNI activation.'
        ],
        resolution: [
          'Verify `show vrf TENANT-A detail` on Leaf-2 lists `65100:50001` under EVPN import RTs.',
          'Add `route-target both auto evpn` and `member vni 50001 associate-vrf`, then verify `show ip route vrf TENANT-A`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Four-Defect EVPN Fault Injection & Systematic Triage',
      objectives: [
        'Isolate missing origination, RT mismatch, Spine `next-hop-self`, and L2RIB duplicate freeze in sequence',
        'Prove each defect using non-destructive read-only verification commands'
      ],
      steps: [
        'Defect A: Remove `retain route-target all` on Spine RR and observe Leaf-2 losing remote Type 2/3/5 routes while Leaf-1 still has `*>l`.',
        'Defect B: Enable `next-hop-self` on Spine RR and observe remote leaves trying to tunnel to Spine loopback.',
        'Defect C: Remove `evpn` keyword from `route-target both auto evpn` on Leaf-2 VRF and observe Type 2 MAC-only working while `/32` Symmetric IRB fails.'
      ]
    },
    interviewQA: [
      { q: 'Why does `next-hop-self` on a Spine Route Reflector break an EVPN VXLAN fabric?', a: 'B1-B2: It replaces the remote leaf VTEP IP with the Spine’s IP, causing leaves to send VXLAN traffic to a Spine that cannot decapsulate it. Senior Detail: Spine RRs act purely as control-plane reflectors and have no `nve1` VTEP or tenant VNIs. Overwriting `Next Hop` to the Spine loopback breaks VXLAN underlay tunnel destination mapping and breaks PMSI/RMAC adjacency coherence.', difficulty: 'Foundation' },
      { q: 'If a route is visible in `show bgp l2vpn evpn` as `* i` (valid, NOT best) with `(inaccessible)` Next-Hop, what is the immediate root cause?', a: 'B1-B2: The leaf has no IP route in its underlay default VRF to reach the advertising VTEP’s loopback IP. Senior Detail: BGP EVPN performs recursive Next-Hop validation against the default VRF routing table. If underlay OSPF/IS-IS/eBGP fails to advertise the VTEP loopback `/32` (e.g., passive-interface omitted or area/filter mismatch), BGP marks the EVPN path inaccessible and refuses to install it into L2RIB or tenant VRF.', difficulty: 'Intermediate' },
      { q: 'How do you distinguish an unimported EVPN route from a route that was never received by BGP on a Leaf?', a: 'B1-B2: Check `show bgp l2vpn evpn neighbors <rr> received-routes` (if soft-reconfig enabled) or inspect the Spine RR’s `advertised-routes` vs the Leaf’s `show bgp l2vpn evpn` RD blocks. Senior Detail: Because NX-OS drops unimported RTs automatically at the edge (unless `retain route-target all` is set), a missing route on the leaf despite being `advertised-routes` on the RR almost always points to an L2VNI/L3VNI RT import mismatch or missing `evpn vni` / `vrf` EVPN RT config.', difficulty: 'Senior' },
      { q: 'A host moved cleanly, yet traffic still blackholes toward the old leaf. What three control-plane checks pinpoint why?', a: 'B1-B2: Check the MAC Mobility sequence numbers on both leaves, check if the old leaf has a Sticky (`S=1`) static binding, and check L2RIB for `Duplicate` freeze on the new leaf. Senior Detail: Inspect `show bgp l2vpn evpn <mac>` for competing `EVPN Mobility:Seq` and `Sticky` flags, then run `show l2route evpn mac all | include <mac>` on the new leaf to verify it wasn’t suppressed by a `Dup` freeze from an active downstream L2 loop.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Verifying & Troubleshooting VXLAN BGP EVPN', url: REFS.nxVxlanVerif104 },
      { label: 'RFC 7432 — BGP MPLS-Based Ethernet VPN', url: REFS.rfc7432 }
    ]
  });

  // =========================================================================
  // 15. evpn5d2b-rt-senior-interpretation-drills
  // =========================================================================
  addTopic(cisco, CAT, SUB_RT, {
    id: 'evpn5d2b-rt-senior-interpretation-drills',
    title: 'Senior EVPN Table Interpretation Drills: Multi-Route Tenant Membership & Forwarding-Readiness Reasoning',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Synthesize everything in Module E with realistic multi-route `show bgp l2vpn evpn` + `show l2route evpn` interpretation drills requiring cross-table reasoning on tenant membership, VNI readiness, and exact forwarding paths.',
    tags: ['EVPN Drills', 'Route Interpretation', 'Multi-Route', 'Tenant Membership', 'Principal Engineering'],
    overview: 'In a Principal-level incident bridge or technical architecture panel, you are rarely asked "what is Route Type 3?"—you are handed a 25-line `show bgp l2vpn evpn` and `show l2route evpn` capture and asked: **Which tenants are healthy, which hosts can bridge at L2 vs route at L3, where is traffic actually going, and why is one flow failing?** This capstone topic trains rapid deductive reasoning across multi-route captures combining **Type 2 MAC-only (`/216`)**, **Type 2 MAC/IP (`/272`)**, **Type 3 IMET (`/88`)**, **Type 5 IP Prefix (`/224`)**, **`0x0600` Mobility**, **`0x0603` RMAC**, and **L2RIB flags**.',
    keyConcepts: [
      { term: 'Drill 1 Method: Reconstructing Topology & Tenancy from RTs & Labels', detail: 'Given a capture with `RT:65100:10010` + `RT:65100:50001` on `0050.5689.1101 / 10.10.10.50` (`Label: 10010/50001`), you immediately deduce: host belongs to **L2VNI 10010** inside **Tenant VRF L3VNI 50001**, ARP is resolved, Symmetric IRB `/32` routing is ready, and ARP suppression is populated. Meanwhile, `0050.5689.3303` showing `/216` with `Label: 10020` and `RT:65100:10020` **only** tells you L2 bridging in L2VNI 10020 works, but **zero L3 Symmetric IRB `/32` exists** for that host yet!' },
      { term: 'Drill 2 Method: Detecting Hidden Next-Hop, RMAC & `advertise-pip` Anomalies', detail: 'When comparing `Next Hop: 10.255.254.1` (`Router MAC: 0200.0aff.fe01`) on Type 2 vs `Next Hop: 10.255.1.21` (`Router MAC: 5000.0001.0021`) on Type 5 `[5]:[0]:[0]:[0]:[0.0.0.0]/224`, you deduce the fabric runs **vPC Anycast VTEP** (`10.255.254.1`) with **`advertise virtual-rmac`** for servers and **`advertise-pip`** on Border Leaf-1 (`10.255.1.21`) for default-route external egress.' },
      { term: 'Drill 3 Method: Isolating Split-Brain / Stale / Silent-Host Scenarios Across Tables', detail: 'If `10.10.10.50` shows `*>i` on Leaf-3 (`Label: 10010/50001`, `Next Hop: 10.255.254.1`) while `show ip route vrf TENANT-A 10.10.10.50` matches `10.10.10.0/24` via `10.255.1.21` instead of `/32`, you immediately know Leaf-3 either lacks `ENCAP:8`/`0x0603` on the Type 2 route, lacks `route-target import 65100:50001 evpn`, or lacks `member vni 50001 associate-vrf`!' }
    ],
    architectureDetails: [
      { term: 'Structured 5-Question Deduction Checklist', title: 'Structured 5-Question Deduction Checklist', detail: 'For every multi-route EVPN output, answer in order: (1) **What fabric mode?** (Types 1/4 absent = vPC/standalone; Types 1/4 present = ESI-MH); (2) **Which L2VNIs & L3VNIs exist?** (inspect Labels and RTs); (3) **Is BUM ready?** (Type 3 IMET `Tunnel Type 6` present per IR L2VNI); (4) **Is L3 Symmetric IRB ready?** (Type 2 `/272` dual-label + `0x0603` + `0x030c` + Type 5 external/default); (5) **Any path/mobility anomalies?** (`Seq`, `Dup`, `(inaccessible)`, missing `>`).' },
      { term: 'Forwarding-Readiness Sign-Off Criteria', title: 'Forwarding-Readiness Sign-Off Criteria', detail: 'Never declare an EVPN tenant migration "ready for cutover" on BGP `Established` alone: sign-off requires verified Type 2 `/272` dual-label + RMAC, Type 3 IMET peers in `show nve peers Up` (for IR), Type 5 default/WAN prefixes in `show ip route vrf`, and zero `Dup` or `(inaccessible)` entries.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never rely solely on `show bgp l2vpn evpn` summary counts (`PfxRcd`) for cutover verification—a leaf can receive 5,000 prefixes (`PfxRcd = 5000`) while 100% of a tenant’s routes are unimported or missing `0x0603` RMAC, causing complete tenant outage despite green neighbor counters.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Embed the 5-question verification script into pre-cutover and post-cutover change gates alongside `checkpoint pre-cutover`; if any tenant fails Type 2/3/5 readiness checks within the change window, execute `rollback running-config checkpoint pre-cutover` immediately.' }
    ],
    cliConfigs: [
      {
        title: 'Synthetic Multi-Route EVPN Capture for Principal Interpretation Drill (Simulated evidence)',
        label: 'Synthetic Multi-Route EVPN Capture for Principal Interpretation Drill (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Drill Capture on Compute Leaf-3 (VTEP 10.255.254.3, VRF TENANT-A L3VNI 50001):
! Route A: *>i[2]:[0]:[0]:[48]:[0050.5689.1101]:[32]:[10.10.10.50]/272
!          NH: 10.255.254.1 | Label: 10010/50001 | RT:65100:10010 RT:65100:50001 | ENCAP:8 | RMAC:0200.0aff.fe01 | Seq:1
! Route B: *>i[2]:[0]:[0]:[48]:[0050.5689.3303]:[0]:[0.0.0.0]/216
!          NH: 10.255.254.2 | Label: 10020       | RT:65100:10020                  | ENCAP:8
! Route C: *>i[3]:[0]:[32]:[10.255.254.1]/88
!          NH: 10.255.254.1 | PMSI: IR(6), Label: 10010, Tunnel: 10.255.254.1 | RT:65100:10010
! Route D: *>i[5]:[0]:[0]:[0]:[0.0.0.0]/224
!          NH: 10.255.1.21  | Label: 50001 | GW:0.0.0.0 | RT:65100:50001 | ENCAP:8 | RMAC:5000.0001.0021`
      },
      {
        title: 'Verification Commands to Confirm Hardware Readiness on Leaf-3 (Simulated evidence)',
        label: 'Verification Commands to Confirm Hardware Readiness on Leaf-3 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve peers
show nve vni
show l2route evpn mac-ip all
show ip route vrf TENANT-A
show forwarding ipv4 route vrf TENANT-A
! Confirm: 10.10.10.50/32 -> VNI 50001 via 10.255.254.1 (RMAC 0200.0aff.fe01);
!          0.0.0.0/0     -> VNI 50001 via 10.255.1.21  (RMAC 5000.0001.0021)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): From the 4-route drill capture, Leaf-3 is confirmed ready for Symmetric IRB to `10.10.10.50/32` (Route A, moved once `Seq:1`, vPC VIP `10.255.254.1`), ready for L2 BUM in VNI `10010` (Route C), ready for WAN egress via Border-1 PIP `10.255.1.21` (Route D), and limited to L2-only bridging for `0050.5689.3303` in VNI `10020` (Route B, no IP/L3VNI).',
    comparisonTable: {
      title: 'Drill Solution Key: Interpreting Routes A–D on Leaf-3',
      headers: ['Route', 'Type & Scope', 'Tenant / VNI Membership', 'Forwarding Readiness & Architectural Deduction'],
      rows: [
        ['Route A', 'Type 2 MAC/IP (`/272`)', 'L2VNI `10010` + VRF L3VNI `50001`', 'Ready for L2 + L3 `/32` Symmetric IRB; VM moved once (`Seq:1`) onto vPC Anycast VTEP (`0200.0aff.fe01`)'],
        ['Route B', 'Type 2 MAC-only (`/216`)', 'L2VNI `10020` only', 'L2 bridging ready only; zero IP/L3VNI advertised (host silent at L3 or VLAN 20 has no IRB SVI)'],
        ['Route C', 'Type 3 IMET (`/88`)', 'L2VNI `10010`', 'Ingress Replication BUM ready toward vPC Anycast VTEP `10.255.254.1`'],
        ['Route D', 'Type 5 IP Prefix (`/224`)', 'VRF L3VNI `50001` only', 'Default route `0.0.0.0/0` ready via Border-1 PIP (`10.255.1.21` + System RMAC, `advertise-pip` active)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'In a multi-route capture, Route A (`/272`) shows `NH: 10.255.254.1` and `Label: 10010/50001`, yet `0.0.0.0/0` Route D is `* i` (missing `>`)',
        causes: [
          'Border-1’s `advertise-pip` loopback (`10.255.1.21`) was omitted from underlay OSPF/IS-IS/eBGP advertisement while the Anycast VIP (`10.255.254.1`) was advertised.',
          'Leaf-3 reaches `10.255.254.1` cleanly (Route A works) but marks Route D `(inaccessible)` because `10.255.1.21` is missing from the default VRF RIB.'
        ],
        resolution: [
          'Run `show ip route 10.255.1.21` on Leaf-3 to verify underlay reachability to Border-1’s Primary IP.',
          'Ensure `loopback1` primary IP (`/32`) is advertised into the underlay IGP/BGP alongside the secondary Anycast VIP.'
        ]
      },
      {
        symptom: 'Host `0050.5689.3303` (Route B) can ping peers in VLAN 20 on Leaf-3, yet cannot reach `10.10.10.50` (Route A) in VLAN 10',
        causes: [
          'Route B is MAC-only (`/216`, single label `10020`, single RT `65100:10020`): VLAN 20 either lacks an Anycast Gateway SVI in `TENANT-A` or the host hasn’t ARPed its gateway.',
          'Even if Leaf-3 has VLAN 20 locally, `0050.5689.3303`’s own leaf cannot route it into L3VNI `50001` without a Tenant VRF SVI, or remote leaves lack a `/32` return route.'
        ],
        resolution: [
          'Verify `interface Vlan20` on the host’s leaf has `vrf member TENANT-A` and `fabric forwarding mode anycast-gateway`.',
          'Trigger ARP to the Anycast Gateway from the host and verify Route B upgrades to a dual-label `/272` MAC/IP route.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Timed 10-Minute Multi-Route EVPN Incident Drill',
      objectives: [
        'Deduce tenant topology, BUM mode, vPC vs ESI-MH, and `advertise-pip` purely from BGP/L2RIB outputs',
        'Identify hidden L3VNI, underlay PIP, and MAC-only breaks across four simultaneous routes'
      ],
      steps: [
        'Examine Routes A–D from the drill capture above and list every L2VNI, L3VNI, VTEP IP, and RMAC present.',
        'Predict what breaks if `10.255.1.21/32` is filtered from the underlay while `10.255.254.1/32` remains reachable.',
        'Predict what happens when `0050.5689.3303` sends an ARP request to `10.10.20.1` inside VLAN 20 (with `vrf TENANT-A` configured).'
      ]
    },
    interviewQA: [
      { q: 'When inspecting a `show bgp l2vpn evpn` output containing Routes A (`/272`, dual-label `10010/50001`) and B (`/216`, single-label `10020`), what immediate operational difference exists between the two endpoints?', a: 'B1-B2: Endpoint A has both Layer 2 and Layer 3 host reachability advertised for Symmetric IRB, whereas Endpoint B currently has only Layer 2 MAC bridging advertised. Senior Detail: Route A carries IP, dual labels (`10010/50001`), dual RTs, and Router MAC (`0x0603`), making it reachable across subnets in `L3VNI 50001`. Route B lacks an IP/L3VNI/RMAC, indicating either an L2-only VLAN without an IRB SVI or a host that has not yet ARPed its L3 gateway.', difficulty: 'Foundation' },
      { q: 'How can you tell from a single BGP EVPN table dump that a fabric uses vPC Anycast VTEP with `advertise-pip` on Border Leaves?', a: 'B1-B2: Type 2 routes use the shared Anycast VIP and Virtual RMAC (`0200.xxxx.xxxx`), Type 1/4 are absent, and Type 5 routes use unique Border PIPs and System RMACs. Senior Detail: Comparing Route A (`NH 10.255.254.1`, `RMAC 0200.0aff.fe01`) with Route D (`NH 10.255.1.21`, `RMAC 5000.0001.0021`) plus zero Type 1/4 routes uniquely identifies Cisco NX-OS vPC Anycast VTEP with `advertise virtual-rmac` and `advertise-pip`.', difficulty: 'Intermediate' },
      { q: 'In Drill Route C (`[3]:[0]:[32]:[10.255.254.1]/88`), why is there no Route Type 3 entry for VNI `10020` if host `0050.5689.3303` in VNI `10020` already appears in Route B?', a: 'B1-B2: Either VNI `10020` uses underlay multicast (`mcast-group`) instead of Ingress Replication, or its Type 3 route was filtered/omitted. Senior Detail: If VNI `10020` is configured for underlay PIM ASM/Bidir multicast (`mcast-group`), NX-OS learns BUM trees via PIM/IGMP and legitimately originates zero Type 3 IMET routes for `10020`, even while VNI `10010` uses `ingress-replication protocol bgp` and originates Route C.', difficulty: 'Senior' },
      { q: 'During a cutover review, `show bgp l2vpn evpn summary` shows `PfxRcd = 12,400`, yet application teams report zero inter-VLAN connectivity. What 3-command check proves forwarding readiness?', a: 'B1-B2: Check `show bgp l2vpn evpn <host-ip>` for imported L3VNI RTs and RMAC, `show ip route vrf <tenant>` for `/32` and external routes, and `show nve peers` for Up VTEP tunnels. Senior Detail: Neighbor prefix counts do not prove import or hardware adjacency. Verifying `Imported to: [VRF <tenant>]` + `ENCAP:8` + `Router MAC`, confirming `/32` + `/0` routes in `show ip route vrf`, and confirming `show nve peers` is `Up` proves end-to-end control-to-data-plane readiness.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Verifying VXLAN BGP EVPN', url: REFS.nxVxlanVerif104 },
      { label: 'RFC 7432 — BGP MPLS-Based Ethernet VPN', url: REFS.rfc7432 },
      { label: 'RFC 8365 — VXLAN BGP EVPN Overlay', url: REFS.rfc8365 },
      { label: 'RFC 9136 — IP Prefix Advertisement in EVPN', url: REFS.rfc9136 }
    ]
  });

})();
