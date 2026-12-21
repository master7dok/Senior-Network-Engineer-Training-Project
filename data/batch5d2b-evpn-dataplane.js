/**
 * Batch 5D.2B Cisco EVPN-VXLAN Fabric Masterclass — Module C (12 Topics):
 * - Subcategory: evpn-vxlan-dataplane (12 topics, IDs evpn5d2b-dp-*)
 *
 * Governance notes:
 * - All CLI outputs, Wireshark dissections, and verification snippets are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 / RFC 3849 synthetic documentation ranges only.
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
    name: 'EVPN-VXLAN Fabric & Multi-Site Masterclass',
    icon: '🕸️',
    summary: 'Production BGP EVPN-VXLAN Spine-Leaf engineering on Cisco Nexus 9000: underlay design, VXLAN data plane & encapsulation, EVPN Route Types 2/3/5, Symmetric IRB, Anycast Gateway, Multi-Site DCI, and ASIC-level verification.'
  };

  const SUB_DP = {
    id: 'evpn-vxlan-dataplane',
    name: 'VXLAN Data Plane & Encapsulation',
    summary: 'Deep bit-level RFC 7348 VXLAN header anatomy, inner 802.1Q stripping, UDP entropy hashing, outer IP/Ethernet rewrites, Cloud Scale ASIC encap/decap pipelines, multi-scenario MTU overhead math, end-to-end L2/L3/external/BUM packet walks, synthetic Wireshark decoding, DF/PMTUD blackhole triage, and NX-OS data-plane diagnostics.'
  };

  const REFS = {
    rfc7348: 'https://www.rfc-editor.org/rfc/rfc7348',
    rfc8365: 'https://www.rfc-editor.org/rfc/rfc8365',
    rfc6936: 'https://www.rfc-editor.org/rfc/rfc6936',
    vxlanGpe: 'https://datatracker.ietf.org/doc/html/draft-ietf-nvo3-vxlan-gpe',
    nxVxlanGuide: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x.html',
    nxVxlanEvpn: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    nxVxlanMtu: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    nxEthanalyzer: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/system-management/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-104x/m_configuring_ethanalyzer.html'
  };

  // =========================================================================
  // 1. evpn5d2b-dp-vxlan-header-vni
  // =========================================================================
  addTopic(cisco, CAT, SUB_DP, {
    id: 'evpn5d2b-dp-vxlan-header-vni',
    title: 'RFC 7348 VXLAN Header Anatomy: 8-Byte Layout, I-Flag (0x08), 24-Bit VNI & GPO/GPE',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master the exact 64-bit (8-byte) RFC 7348 VXLAN header structure, bit-level flag semantics, 24-bit VNI namespace scale, reserved-bit hygiene, and how VXLAN-GPO/GPE extensions diverge from standard MAC-in-UDP encapsulation.',
    tags: ['VXLAN', 'RFC 7348', 'VNI', 'I-Flag', 'VXLAN-GPE', 'Data Plane'],
    overview: 'Virtual eXtensible Local Area Network (**VXLAN**, RFC 7348) encapsulates full Layer 2 Ethernet frames inside Layer 3 UDP/IP packets using an **8-byte (64-bit) shim header** immediately following the 8-byte UDP header. Unlike 802.1Q VLAN tags limited to a 12-bit space (4,094 usable IDs), VXLAN encodes a **24-bit VXLAN Network Identifier (VNI)** capable of isolating up to 16,777,216 logical segments across a shared IP underlay. Every bit of that 8-byte header has strict hardware validation rules on Cisco Nexus 9000 Cloud Scale ASICs.',
    keyConcepts: [
      { term: '8-Byte (64-Bit) RFC 7348 Header Structure', detail: 'Word 0 (bytes 0–3): **Flags (8 bits)** `[R|R|R|R|I|R|R|R]` followed by **Reserved (24 bits)** set to zero. Word 1 (bytes 4–7): **24-bit VNI** (bits 0–23 of word 1) followed by **Reserved (8 bits)** set to zero. Standard VXLAN has no Next Protocol field because the inner payload is always implicitly an Ethernet II/802.3 frame.' },
      { term: 'The I-Flag (Bit 3 = 0x08 / Word 0x08000000)', detail: 'In big-endian network bit numbering (`0` = MSB, `7` = LSB of byte 0), bit 3 (`0000 1000` = `0x08`) is the **I (VNI Valid) flag**. RFC 7348 requires the `I` bit to be set to `1` for a valid VNI; all seven `R` flag bits and both reserved fields (24-bit + 8-bit) MUST be `0` on transmit and ignored on receipt—except ASICs drop packets if `I = 0`.' },
      { term: '24-Bit VNI Scale & L2VNI vs L3VNI Semantics', detail: 'A 24-bit integer spans `0` to `16,777,215` (with `0` typically reserved). In BGP EVPN fabrics, the VXLAN header format is identical whether carrying Layer 2 bridged traffic (**L2VNI**, e.g. `10010`) or Layer 3 routed tenant traffic (**L3VNI**, e.g. `50001`); the receiving VTEP distinguishes bridging vs routing exclusively by looking up the VNI in its local `VNI -> BD/VRF` hardware table.' },
      { term: 'VXLAN-GPO / VXLAN-GPE Extensions Contrast', detail: 'Standard RFC 7348 cannot natively carry non-Ethernet payloads or security tags inside the header. **VXLAN-GPE** (Generic Protocol Extension) reuses reserved flag bits (`Ver`, `P` Next Protocol, `B`, `O` OAM) and repurposes the trailing 8-bit reserved field as a **Next Protocol** ID (`0x01` IPv4, `0x02` IPv6, `0x03` Ethernet, `0x04` NSH). **VXLAN-GPO** (Group Policy Option, used by Cisco ACI / microsegmentation) sets a `G`-bit (`0x80` in flags) and encodes a 16-bit **Source Group Tag (SGT/Policy ID)** in the upper reserved space—interoperable only when both endpoints support the extension.' }
    ],
    architectureDetails: [
      { term: 'Byte-by-Byte Wire Layout', title: 'Byte-by-Byte Wire Layout (RFC 7348 Section 5)', detail: 'Byte 0: `0x08` (`I=1`). Bytes 1–3: `0x000000`. Bytes 4–6: 24-bit VNI in big-endian (e.g., VNI `10010` = `0x00271A`). Byte 7: `0x00`. Consequently, the 8-byte VXLAN header for VNI `10010` on the wire is always `08 00 00 00 00 27 1a 00`. Immediately after byte 7 comes Byte 0 of the Inner Ethernet Destination MAC.' },
      { term: 'ASIC Strictness vs RFC Postel Law', title: 'ASIC Strictness vs RFC Postel Law', detail: 'RFC 7348 states reserved bits MUST be zero on transmission and ignored on receipt. However, security-hardened switches and Wireshark dissectors check `I=1` first; if `I=0`, hardware drops the frame as malformed VXLAN (`VXLAN_INVALID_FLAG`), and non-standard `GPO`/`GPE` bits sent to a standard NX-OS VTEP expecting RFC 7348 can trigger parser anomalies or unexpected drops.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never mix VXLAN-GPE/GPO-encapsulating hypervisors or ACI leaves directly with standard NX-OS EVPN VTEPs on the same VNI without verifying flag compatibility. Changing VNI numbering schemes across an active L2VNI/L3VNI domain causes immediate tenant blackholing until all NVE peers and BGP EVPN RT-2/RT-3/RT-5 updates converge.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture `checkpoint pre-vni-change` before editing `vn-segment` or `member vni` mappings on Nexus 9000. If packet inspection shows `I=0` or VNI mismatch drops after a policy/hypervisor change, revert the encapsulation profile on the edge VTEP or restore via `rollback running-config checkpoint pre-vni-change`.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS L2VNI & L3VNI Segment Binding Under NVE1 (Simulated evidence)',
        label: 'NX-OS L2VNI & L3VNI Segment Binding Under NVE1 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
feature nv overlay
feature vn-segment-vlan-based
nv overlay evpn
!
vlan 10
  name TENANT_APP_NET
  vn-segment 10010
vlan 901
  name TENANT_PROD_L3VNI
  vn-segment 50001
!
interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback1
  member vni 10010
    ingress-replication protocol bgp
  member vni 50001 associate-vrf`
      },
      {
        title: 'Verify VNI-to-VLAN/VRF Data-Plane Mapping (Simulated evidence)',
        label: 'Verify VNI-to-VLAN/VRF Data-Plane Mapping (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve vni
show vlan id 10,901 vn-segment
show system internal nve vni 10010
! Confirm VNI 10010 maps to BD/VLAN 10 (L2) and VNI 50001 maps to VRF (L3)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve vni` lists VNI `10010` as `Up` (`L2`, BD `10`, IR/Multicast mode) and VNI `50001` as `Up` (`L3`, VRF `TENANT_PROD`), confirming the Cloud Scale ASIC programs RFC 7348 `I=1` (`0x08`) headers with exact 24-bit VNIs `0x00271A` and `0x00C351`.',
    comparisonTable: {
      title: 'RFC 7348 Standard VXLAN vs VXLAN-GPE vs VXLAN-GPO',
      headers: ['Header Field / Capability', 'RFC 7348 VXLAN', 'VXLAN-GPE (Draft)', 'VXLAN-GPO (Policy Ext.)'],
      rows: [
        ['Flags Byte (Byte 0)', '0x08 (only I-bit = 1; R bits = 0)', 'Ver, I, P (Next Proto), B, O bits', 'G-bit (0x80) + I-bit (0x08) + policy bits'],
        ['Bytes 1–3 (Reserved)', '24 bits zeroed (0x000000)', '16-bit reserved + 8-bit Next Protocol (at Byte 7)', 'Encodes 16-bit Source Policy / SGT Group ID'],
        ['Inner Payload Types', 'Ethernet frame only (implicit)', 'Ethernet, IPv4, IPv6, NSH, MPLS', 'Ethernet frame + security group metadata'],
        ['NX-OS EVPN Interop', 'Native hardware default on Nexus 9000', 'Not used for standard NX-OS EVPN', 'Used in Cisco ACI / specialized policy edges']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Remote VTEP increments malformed VXLAN drop counters when receiving frames from a third-party software VTEP',
        causes: [
          'Software VTEP is transmitting VXLAN-GPE (`P`-bit set) or VXLAN-GPO (`G`-bit set) frames toward an NX-OS NVE interface expecting pure RFC 7348.',
          'Custom eBPF/DPDK encap code omitted the `I`-flag (`0x08` left as `0x00`), causing the ASIC parser to reject the VNI.'
        ],
        resolution: [
          'Capture frames with `ethanalyzer` or SPAN/mirror and inspect byte 0 of the 8-byte VXLAN header; confirm it equals `0x08`.',
          'Disable GPE/GPO extensions on the software VTEP/hypervisor port profile so it emits compliant RFC 7348 `0x08` headers.'
        ]
      },
      {
        symptom: 'Host traffic enters Leaf 1 on VLAN 10 but is silently dropped at Leaf 2 decap despite BGP EVPN routes appearing valid',
        causes: [
          '`vn-segment` mismatch between Leaf 1 (`vlan 10 -> vn-segment 10010`) and Leaf 2 (`vlan 10 -> vn-segment 10020` or missing `member vni 10010`).',
          'VNI `10010` created under `vlan 10` but omitted from `interface nve1`.'
        ],
        resolution: [
          'Run `show nve vni` and `show vlan vn-segment` on both leaves to verify identical VNI numbering across the L2 segment.',
          'Ensure `member vni 10010` is configured and operationally `Up` under `interface nve1` on both VTEPs.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: RFC 7348 8-Byte VXLAN Header Encoding & VNI Audit',
      objectives: ['Encode and decode 8-byte VXLAN headers in hexadecimal for arbitrary L2VNIs and L3VNIs', 'Verify NX-OS VLAN-to-VNI and VRF-to-L3VNI programming'],
      steps: [
        'Convert L2VNI `10010`, L2VNI `20480`, and L3VNI `50001` into exact 8-byte hexadecimal RFC 7348 VXLAN headers (`08 00 00 00 <3B VNI> 00`).',
        'Explain why two leaves in an EVPN fabric can use different local VLAN IDs (`VLAN 10` on Leaf 1, `VLAN 110` on Leaf 2) as long as both map to the same `vn-segment 10010` (when port-local VLAN significance is used).',
        'Verify with `show nve vni` that both L2VNI and L3VNI entries show `Up` status and expected encapsulation type.'
      ]
    },
    interviewQA: [
      { q: 'What is the exact byte size of the RFC 7348 VXLAN header and which bit must always be set to 1?', a: 'B1-B2: The VXLAN header is 8 bytes long, and the `I` flag bit must be set to 1 to mark the VNI as valid. Senior Detail: RFC 7348 defines an 8-byte (64-bit) header composed of an 8-bit Flags field (`RRRRIRRR` where bit 3 = `0x08` is the `I` bit), 24 reserved zero bits, a 24-bit VNI (`0`–`16,777,215`), and 8 trailing reserved zero bits. Any receiver checks `I=1` before parsing the 24-bit VNI.', difficulty: 'Foundation' },
      { q: 'How does the 24-bit VNI field differ from a 12-bit 802.1Q VLAN tag in multi-tenant data centers?', a: 'B1-B2: A VLAN tag only allows 4,094 IDs, while a 24-bit VNI supports over 16 million isolated segments. Senior Detail: 802.1Q provides a 12-bit VID (`1`–`4094`), creating hard tenant scaling ceilings and STP domain coupling. VXLAN’s 24-bit VNI decouples logical tenant identification from physical switch VLANs, enabling up to ~16.7M L2/L3 segments across an L3 Clos underlay without STP.', difficulty: 'Intermediate' },
      { q: 'Can an egress VTEP tell from the 8-byte VXLAN header alone whether a packet belongs to an L2VNI or an L3VNI?', a: 'B1-B2: No, the VXLAN header format is identical; the receiving switch checks its own VNI table to know whether to bridge or route. Senior Detail: Both L2VNI and L3VNI packets carry the exact same 8-byte RFC 7348 header (`0x08` + 24-bit VNI). The egress VTEP hashes the 24-bit VNI against its hardware VNI table: if mapped to a Bridge Domain (L2VNI), it executes inner DMAC bridging; if mapped to a VRF (`associate-vrf`, L3VNI) and inner DMAC matches its RMAC, it executes inner IP routing.', difficulty: 'Senior' },
      { q: 'Why do VXLAN-GPE and VXLAN-GPO cause interoperability failures with standard Nexus 9000 EVPN VTEPs?', a: 'B1-B2: They reuse reserved header bits for extra metadata or protocol IDs that standard VXLAN switches do not understand. Senior Detail: RFC 7348 has no Next Protocol field and mandates `0` in all reserved bits. VXLAN-GPE sets `P` and repurposes byte 7 for Next Protocol (IPv4/IPv6/NSH), while VXLAN-GPO sets `G=0x80` and places a 16-bit policy/SGT tag into bytes 1–3. Standard Cloud Scale VTEPs expecting pure RFC 7348 either drop packets with non-standard flags or misinterpret the reserved bytes.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7348 — VXLAN: A Framework for Overlaying Virtualized Layer 2 Networks over Layer 3 Networks', url: REFS.rfc7348 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN Configuration Guide', url: REFS.nxVxlanGuide },
      { label: 'IETF VXLAN-GPE Draft Specification', url: REFS.vxlanGpe }
    ]
  });

  // =========================================================================
  // 2. evpn5d2b-dp-inner-frame-vlan
  // =========================================================================
  addTopic(cisco, CAT, SUB_DP, {
    id: 'evpn5d2b-dp-inner-frame-vlan',
    title: 'Inner Ethernet Frame Anatomy & Why Ingress VTEPs Strip 802.1Q VLAN Tags by Default',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Examine every field of the encapsulated inner Ethernet frame (DMAC, SMAC, EtherType, payload, FCS stripping) and understand why 802.1Q tags are removed on ingress by default—plus when `dot1q` tunneling / Q-in-VNI preserves them.',
    tags: ['Inner Frame', '802.1Q', 'VLAN Stripping', 'Q-in-VNI', 'EtherType', 'VXLAN'],
    overview: 'Inside the VXLAN header sits the tenant\'s **Inner Ethernet Frame**: Inner Destination MAC (6B), Inner Source MAC (6B), Inner EtherType (2B, e.g. `0x0800` IPv4, `0x86DD` IPv6, `0x0806` ARP), and the Inner Payload (IP packet or ARP frame). Crucially, both the **inner 4-byte FCS** and the **ingress 4-byte 802.1Q tag** are stripped before encapsulation by default—meaning the VNI itself replaces the VLAN tag across the fabric.',
    keyConcepts: [
      { term: 'Default 802.1Q Tag Stripping on Ingress VTEP', detail: 'When an access or trunk port receives a frame in `VLAN 10`, the ingress Nexus leaf classifies the frame into Bridge Domain `10` (`vn-segment 10010`) and **strips the 4-byte 802.1Q header** (`0x8100` + PCP/DEI/VID) before VXLAN encapsulation. Why? Because VLAN IDs are **locally significant** to each leaf switch (`VLAN 10` on Leaf 1 can bridge into `VLAN 110` on Leaf 2 if both map to `VNI 10010`), and stripping saves 4 bytes of encap overhead per packet.' },
      { term: 'Egress VTEP Re-Tagging & Per-Port VLAN Translation', detail: 'When the remote egress VTEP decapsulates VNI `10010`, it maps `VNI 10010 -> local Bridge Domain` and forwards the untagged inner frame toward egress interfaces. If the egress port is an 802.1Q trunk (unless native VLAN), the egress ASIC **inserts a fresh 4-byte 802.1Q tag** matching that port\'s local VLAN ID; if an access port, it transmits untagged.' },
      { term: 'Inner FCS Stripping & Outer FCS Regeneration', detail: 'The ingress PHY validates the original Ethernet 4-byte CRC32 FCS on the incoming server frame and strips it. The inner frame stored inside VXLAN has **no inner FCS**; only the outer Ethernet frame on each physical hop carries a freshly computed 4-byte FCS. On decap, the egress PHY computes a new 4-byte FCS for the restored inner frame.' },
      { term: 'Exception: Q-in-VNI / 802.1Q Tunneling (`dot1q-tunnel`)', detail: 'When a service provider or multi-tenant fabric must carry customer C-VLAN tags transparently end-to-end (`switchport mode dot1q-tunnel` or `encapsulation dot1q` on VXLAN), the ingress VTEP keeps the customer\'s inner 4-byte 802.1Q tag inside the VXLAN payload and maps the outer S-VLAN to the VNI. This adds **+4 bytes** to the encapsulated payload (`54B` IPv4 overhead instead of `50B`).' }
    ],
    architectureDetails: [
      { term: 'Decoupling Local VLANs from Global VNIs', title: 'Decoupling Local VLANs from Global VNIs', detail: 'Stripping the 802.1Q tag at ingress turns the VLAN ID into a pure port-local attachment circuit identifier (or per-port VLAN translation via `switchport vlan mapping`), allowing brownfield racks with conflicting VLAN numbers (`VLAN 20` in Pod A vs `VLAN 200` in Pod B) to join a single EVPN L2VNI `10020` without renumbering hosts.' },
      { term: 'ARP, Broadcast, & Non-IP Inner EtherTypes', title: 'ARP, Broadcast, & Non-IP Inner EtherTypes', detail: 'Because VXLAN encapsulates Layer 2 Ethernet frames rather than just IP packets, it transparently transports ARP (`0x0806`), IPv6 Neighbor Discovery (`0x86DD`), LLDP/LACP (if explicitly bridged in tunnel mode), and legacy non-IP protocols inside the inner payload.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Enabling `dot1q-tunnel` (Q-in-VNI) without increasing underlay and access MTU by at least 4 extra bytes causes silent drops on full-size 1500B customer frames (`1500 + 18 inner Eth + 36 outer IPv4/UDP/VXLAN = 1554B`). Additionally, never run STP BPDUs across a Q-in-VNI tunnel without configuring explicit L2PT/BPDU filtering, or customer STP can disrupt fabric edge ports.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Snapshot port-level VLAN mapping or `dot1q-tunnel` transitions with `checkpoint pre-dot1q-change`. If customer C-VLAN traffic fails MTU or MAC learning validation, remove `switchport mode dot1q-tunnel` or restore via `rollback running-config checkpoint pre-dot1q-change`.' }
    ],
    cliConfigs: [
      {
        title: 'Standard VLAN-Based VNI vs Per-Port VLAN Mapping (Simulated evidence)',
        label: 'Standard VLAN-Based VNI vs Per-Port VLAN Mapping (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Leaf-1 maps local VLAN 10 to L2VNI 10010 (ingress 802.1Q tag stripped)
vlan 10
  vn-segment 10010
!
! Optional Per-Port VLAN Translation on Leaf-2 trunk (customer VLAN 110 -> BD VLAN 10)
interface Ethernet1/10
  switchport
  switchport mode trunk
  switchport vlan mapping enable
  switchport vlan mapping 110 10
  switchport trunk allowed vlan 10`
      },
      {
        title: 'Q-in-VNI (802.1Q Tunnel) Preserving Inner Customer Tag (Simulated evidence)',
        label: 'Q-in-VNI (802.1Q Tunnel) Preserving Inner Customer Tag (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Customer C-VLAN tags remain inside inner Ethernet frame across VNI 10999
vlan 999
  name QINQ_CUSTOMER_A
  vn-segment 10999
!
interface Ethernet1/12
  description CustA-QinVNI-Edge
  switchport
  switchport mode dot1q-tunnel
  switchport access vlan 999
  mtu 9216
! Verify with: show interface Ethernet1/12 switchport`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On standard trunks (`Ethernet1/10`), `show vlan id 10` confirms incoming `802.1Q` tags are stripped upon VNI `10010` encapsulation and re-tagged to `110` on egress. On `Ethernet1/12`, `show interface Ethernet1/12 switchport` reports `Operational Mode: tunnel` with `Access Mode VLAN: 999`, preserving inner C-VLAN tags inside VNI `10999`.',
    comparisonTable: {
      title: 'Standard VXLAN Bridging vs Q-in-VNI (802.1Q Tunneling)',
      headers: ['Attribute', 'Standard VLAN-to-VNI (Default)', 'Q-in-VNI (`dot1q-tunnel`)'],
      rows: [
        ['Inner 802.1Q Tag on Wire', 'Stripped at ingress VTEP (14B Inner Eth)', 'Preserved inside VXLAN (18B Inner Eth)'],
        ['Inner FCS on Wire', 'Stripped at ingress; regenerated at egress', 'Stripped at ingress; regenerated at egress'],
        ['IPv4 Encap Overhead (over 1500B IP)', '50 bytes (1550B Underlay IP MTU)', '54 bytes (1554B Underlay IP MTU)'],
        ['Per-VLAN MAC Isolation', '1 VNI per VLAN (S-VLAN)', 'All C-VLANs share 1 transport VNI'],
        ['Typical Use Case', 'Enterprise Spine-Leaf VXLAN EVPN', 'Carrier / Multi-tenant L2VPN transport']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Tagged server frames over Q-in-VNI pass small pings (`1400B`) but fail full `1500B` HTTP/TLS transfers',
        causes: [
          'Preserved inner 802.1Q tag increases encapsulated frame size by +4B (`1554B` outer IP / `1568B` outer L2) exceeding an unadjusted `1550B` underlay or `1500B` access port MTU.',
          'Access interface configured as `dot1q-tunnel` still sits at default `mtu 1500` instead of `mtu 9216`, dropping `1518B` double-tagged/tunneled frames.'
        ],
        resolution: [
          'Verify interface and underlay MTUs (`show interface Ethernet1/12` and underlay uplinks) and enforce `mtu 9216` end-to-end.',
          'Test with `ping <dst> df-bit packet-size 1472` across the Q-in-VNI circuit to confirm 1500B unfragmented delivery.'
        ]
      },
      {
        symptom: 'Hosts on two Nexus leaves map to the same VNI `10010` but cannot communicate after configuring `switchport vlan mapping`',
        causes: [
          '`switchport trunk allowed vlan` lists the customer external VLAN (`110`) instead of the internal translated VLAN (`10`), or vice versa.',
          'Native VLAN tag mismatch on the server trunk port causes untagged control frames to enter the wrong VLAN.'
        ],
        resolution: [
          'Inspect `show interface Ethernet1/10 vlan mapping` and confirm `switchport trunk allowed vlan` permits the internal BD VLAN (`10`).',
          'Verify `show mac address-table vlan 10` on both leaves to confirm MAC learning on the expected local port and remote NVE peer.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Inner Frame Dissection & VLAN Stripping vs Q-in-VNI',
      objectives: ['Trace byte offsets of an encapsulated inner Ethernet frame with and without 802.1Q tag preservation', 'Configure and verify local VLAN-to-VNI translation without renumbering hosts'],
      steps: [
        'Draw the inner Ethernet header bytes for a `1500B` IPv4 packet arriving on `VLAN 10` (`vn-segment 10010`) and show why the `0x8100 0x000A` tag disappears inside the VXLAN tunnel.',
        'Repeat the diagram for `switchport mode dot1q-tunnel` carrying C-VLAN `250` inside VNI `10999` and calculate the exact byte shift of Inner EtherType (`0x0800`).',
        'Verify with `show mac address-table` and `show system internal l2fm l2dbg macdb` that MAC learning tracks the internal BD/VLAN rather than the external C-VLAN.'
      ]
    },
    interviewQA: [
      { q: 'Why does a Nexus VTEP strip the 802.1Q VLAN tag from an incoming frame before VXLAN encapsulation?', a: 'B1-B2: Because the VNI already identifies the Layer 2 segment across the fabric, so keeping the local VLAN tag is redundant. Senior Detail: On standard VXLAN switches, 802.1Q VLANs are purely port-local attachment identifiers. Stripping the 4-byte tag saves wire overhead, allows different leaves to map different local VLAN numbers to the same global VNI, and keeps the inner Ethernet frame a clean 14-byte header.', difficulty: 'Foundation' },
      { q: 'What happens to the original Ethernet 4-byte FCS during VXLAN encapsulation and decapsulation?', a: 'B1-B2: The ingress switch checks and removes the inner FCS, and the egress switch generates a brand-new FCS when sending the frame out. Senior Detail: Carrying the inner FCS across the VXLAN tunnel wastes 4 bytes and is unnecessary because the outer Ethernet hop already carries its own CRC32 FCS protecting the encapsulated packet. The ingress PHY strips the inner FCS after validation, and the egress PHY recalculates a new FCS after decapsulation.', difficulty: 'Intermediate' },
      { q: 'Under what scenario is an 802.1Q tag kept inside the VXLAN inner Ethernet frame, and what data-plane side effect does it introduce?', a: 'B1-B2: When using Q-in-VNI (`dot1q-tunnel`) to carry customer VLAN tags transparently across the fabric, which adds 4 bytes to every packet. Senior Detail: Service-provider or multi-tenant L2VPN edges using `switchport mode dot1q-tunnel` preserve the customer C-VLAN inside the VXLAN payload while mapping the S-VLAN to the VNI. This grows the inner Ethernet header from 14B to 18B, requiring +4B additional MTU across both access ports and the IP underlay.', difficulty: 'Senior' },
      { q: 'How can two data center pods using conflicting local VLAN IDs (`VLAN 50` and `VLAN 150`) share one L2 segment over VXLAN without renumbering servers?', a: 'B1-B2: By mapping each pod’s local VLAN (or per-port translated VLAN) to the exact same VNI on the Nexus leaves. Senior Detail: Because VXLAN strips the ingress 802.1Q tag, Pod A’s leaf can map `VLAN 50` (or per-port `vlan mapping 50 150`) to `vn-segment 10050`, while Pod B’s leaf maps `VLAN 150` to `vn-segment 10050`. The VXLAN data plane carries only `VNI 10050`, and each egress leaf re-tags frames according to its local trunk port configuration.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7348 — VXLAN Frame Format & Encapsulation', url: REFS.rfc7348 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN Configuration Guide', url: REFS.nxVxlanGuide }
    ]
  });

  // =========================================================================
  // 3. evpn5d2b-dp-udp-entropy-port
  // =========================================================================
  addTopic(cisco, CAT, SUB_DP, {
    id: 'evpn5d2b-dp-udp-entropy-port',
    title: 'Outer UDP Header: Port 4789 vs Legacy Ports & 5-Tuple Source-Port ECMP Entropy',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze how VXLAN leverages the 8-byte outer UDP header for Spine ECMP load balancing via inner-flow source-port hashing, why UDP 4789 collides with legacy 8472 deployments, and IPv4 vs IPv6 UDP checksum rules.',
    tags: ['UDP 4789', 'ECMP Entropy', 'Source Port Hashing', 'RFC 7348', 'RFC 6936', 'VXLAN'],
    overview: 'Every VXLAN packet rides over an **8-byte outer UDP header** (`Source Port`, `Destination Port`, `Length`, `Checksum`). Beyond simple transport multiplexing, UDP solves a critical Clos fabric problem: if VXLAN encapsulated packets directly over IP with identical outer source/destination VTEP loopbacks, Spine routers hashing only outer IP 2-tuples would send **100% of traffic between two leaves down a single Spine uplink**. VXLAN solves this by encoding a **flow-entropy hash** of the inner packet into the **Outer UDP Source Port**.',
    keyConcepts: [
      { term: 'IANA Destination Port 4789 vs Legacy 8472', detail: 'RFC 7348 standardized **UDP Destination Port `4789`**. Before RFC 7348 finalized in 2014, early Linux kernels (`vxlan` module default prior to `dstport 4789`) and early VMware vCloud Networking / NSX implementations defaulted to **UDP `8472`** (or `48879` on some platforms). If a Linux/KVM host uses `8472` while Nexus 9000 listens on `4789`, encapsulated traffic is silently discarded at the VTEP.' },
      { term: 'Outer UDP Source Port = Inner-Flow ECMP Entropy', detail: 'RFC 7348 Section 5 recommends setting the **Outer UDP Source Port** in the dynamic/ephemeral range (**`49152–65535`**) using a hash of the inner packet\'s L2/L3/L4 headers (typically inner 5-tuple: Inner SIP, Inner DIP, Inner Proto, Inner Sport, Inner Dport; or L2 MACs for non-IP). Because every TCP/UDP microflow gets a constant UDP source port while distinct flows get different source ports, Spines hash on `(Outer SIP, Outer DIP, Proto=17, Outer Sport, Outer Dport=4789)` to spread flows evenly across all ECMP paths **without reordering packets inside any single flow**.' },
      { term: 'Outer UDP Length Field', detail: 'The 16-bit UDP Length covers the 8-byte UDP header + 8-byte VXLAN header + full Inner Ethernet frame (without inner FCS). Example: for a `1500B` inner IPv4 packet (`1514B` inner Eth), UDP Length = `8 + 8 + 1514 = 1530` bytes.' },
      { term: 'UDP Checksum: IPv4 Zero (`0x0000`) vs IPv6 (`RFC 6936`)', detail: 'For **IPv4 outer headers**, RFC 7348 specifies the Outer UDP Checksum SHOULD be transmitted as **`0x0000`** (optional in IPv4, avoiding expensive hardware inner-payload checksum recalculation, while inner TCP/UDP/Ethernet FCS already guarantees integrity). For **IPv6 outer headers**, RFC 2460/8200 normally mandates non-zero UDP checksums, requiring hardware UDP checksum computation or explicit RFC 6935/6936 zero-checksum mode only when supported end-to-end.' }
    ],
    architectureDetails: [
      { term: 'Spine ECMP Load-Balancing Mechanics', title: 'Spine ECMP Load-Balancing Mechanics', detail: 'On Cisco Nexus 9000 Spine switches (e.g., 9332D-GX2B / 9500-R), default IP L3 ECMP hashing evaluates the outer 5-tuple (`Src IP, Dst IP, Protocol, Src Port, Dst Port`). Because `Src IP`, `Dst IP`, `Protocol=17`, and `Dst Port=4789` are identical for all packets between Leaf 1 and Leaf 2, **100% of Spine ECMP polarization immunity relies on the ingress Leaf populating varied Outer UDP Source Ports**.' },
      { term: 'Nexus `vxlan udp port` Global Knob', title: 'Nexus `vxlan udp port` Global Knob', detail: 'NX-OS defaults to `4789` and permits global override via `vxlan udp port <port>` (e.g. `8472`) only for legacy interoperability. Every VTEP in the VXLAN domain—hardware leaves, software VTEPs, and firewall VTEPs—must agree on the exact same destination port.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never change `vxlan udp port` on a live production Nexus leaf without a coordinated fabric-wide maintenance window: modifying it immediately breaks decap on all NVE peers until every switch matches. Similarly, disabling L4 port hashing (`ip load-sharing address source-destination` instead of `source-destination port`) on Spines collapses all VXLAN traffic between two leaves onto a single Spine link!' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before testing ECMP hash algorithms or custom `vxlan udp port` values, record `show running-config | include "vxlan udp|load-sharing"` and save `checkpoint pre-udp-ecmp`. Rollback instantly restores default `4789` and L4 port hashing via `no vxlan udp port` or `rollback running-config checkpoint pre-udp-ecmp`.' }
    ],
    cliConfigs: [
      {
        title: 'Verify Spine L4 Port ECMP Hashing & VXLAN UDP Port (Simulated evidence)',
        label: 'Verify Spine L4 Port ECMP Hashing & VXLAN UDP Port (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500 Spine & Leaf) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Spine ECMP configuration ensuring 5-tuple (including UDP Sport) hashing
ip load-sharing address source-destination port universal-id 1
!
! Verify active VXLAN UDP destination port (default 4789) and ECMP hash state
show running-config all | include "vxlan udp port"
show ip load-sharing
show hardware profile status`
      },
      {
        title: 'Simulate / Verify ECMP Path Selection for Two VXLAN Microflows (Simulated evidence)',
        label: 'Simulate / Verify ECMP Path Selection for Two VXLAN Microflows (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Spine Switch) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Test how Spine hashes two flows between same Leaf-1 (10.255.0.11) and Leaf-2 (10.255.0.12)
! Flow A uses Outer UDP sport 51204; Flow B uses Outer UDP sport 60419
show routing hash 10.255.0.11 10.255.0.12 ip-proto 17 51204 4789
show routing hash 10.255.0.11 10.255.0.12 ip-proto 17 60419 4789
! Different outgoing Spine interfaces confirm UDP source-port entropy works`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show running-config all | include "vxlan udp port"` outputs `vxlan udp port 4789`, `show ip load-sharing` confirms `source-destination port` hashing is active, and `show routing hash` maps Outer UDP source ports `51204` and `60419` onto distinct Spine ECMP next-hops.',
    comparisonTable: {
      title: 'Outer UDP Header Mechanics: IPv4 Underlay vs IPv6 Underlay vs Legacy Linux',
      headers: ['Parameter', 'RFC 7348 NX-OS (IPv4)', 'NX-OS (IPv6 Underlay)', 'Legacy Linux / Pre-RFC VXLAN'],
      rows: [
        ['Destination UDP Port', '4789 (IANA standard)', '4789 (IANA standard)', '8472 (unless dstport 4789 set)'],
        ['Source UDP Port', '49152–65535 (hash of inner 5-tuple)', '49152–65535 (hash of inner 5-tuple)', 'Ephemeral hash of inner flow'],
        ['UDP Checksum', '0x0000 (optional on TX per RFC 7348)', 'Calculated or RFC 6936 zero-checksum', '0x0000 on IPv4; calculated on IPv6'],
        ['Spine ECMP Behavior', 'Hashes on Outer 5-tuple (sport varies)', 'Hashes on Outer 5-tuple / Flow Label', 'Fails if Spine hashes only L3 IP 2-tuple']
      ]
    },
    troubleshooting: [
      {
        symptom: 'All East-West VXLAN traffic between Leaf 1 and Leaf 2 saturates Spine 1 while Spines 2–4 carry near-zero traffic',
        causes: [
          'Spine switches are configured with L3-only ECMP hashing (`ip load-sharing address source-destination` without `port`), ignoring Outer UDP Source Port.',
          'Traffic consists of a single elephant flow (e.g., 1 TCP connection for storage replication) which intentionally maps to one UDP Source Port to avoid packet reordering.'
        ],
        resolution: [
          'Run `show ip load-sharing` on every Spine and restore `ip load-sharing address source-destination port` if `port` was omitted.',
          'Verify whether multiple inner 5-tuple flows exist; a single TCP stream cannot be split across Spines without risking out-of-order TCP delivery.'
        ]
      },
      {
        symptom: 'Bare-metal Linux KVM hypervisor VTEPs fail to establish VXLAN data plane with Nexus 9000 leaves despite BGP reachability',
        causes: [
          'Linux kernel `ip link add vxlan0 type vxlan` defaulted to legacy UDP port `8472` instead of RFC 7348 `dstport 4789`.',
          'Underlay firewall or ACL between VTEP subnets permits TCP/ICMP/BGP but blocks UDP `4789`.'
        ],
        resolution: [
          'Inspect `ip -d link show vxlan0` on the Linux host and recreate the interface with `dstport 4789`.',
          'Verify `ethanalyzer` or underlay ACL hit counters for `udp port 4789` packets in both directions.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Spine ECMP Entropy & UDP Port 4789 Verification',
      objectives: ['Demonstrate why Outer UDP Source Port hashing prevents Spine link polarization', 'Verify `show routing hash` across multiple Spine ECMP uplinks'],
      steps: [
        'Given Leaf 1 (`10.255.0.11`) and Leaf 2 (`10.255.0.12`) across 4 Spines, explain why hashing only `(Outer SIP, Outer DIP)` limits throughput to a single Spine link.',
        'Run `show routing hash` on a Spine simulator/CLI for 5 distinct Outer UDP source ports (`49200`–`49204`) with destination port `4789` and verify distribution across ECMP uplinks.',
        'Check `show running-config all | include vxlan udp port` and document the exact failure mode if one hypervisor VTEP sends to port `8472`.'
      ]
    },
    interviewQA: [
      { q: 'What is the standardized IANA UDP destination port for VXLAN, and which legacy port still causes interoperability bugs?', a: 'B1-B2: Standard VXLAN uses UDP destination port 4789, while older Linux and VMware stacks sometimes defaulted to port 8472. Senior Detail: RFC 7348 assigns IANA UDP `4789`. Pre-RFC implementations (early Linux `vxlan` drivers and early VMware vCNS) used `8472`. If a host VTEP sends to `8472` and a Nexus leaf listens on `4789`, packets are silently dropped without ICMP errors if no socket/listener exists or fail VTEP decap.', difficulty: 'Foundation' },
      { q: 'How does VXLAN achieve ECMP load balancing across multiple Spine switches when all packets share the same two VTEP IP addresses?', a: 'B1-B2: The ingress switch hashes the inner packet headers into the outer UDP source port so Spines see different 5-tuples for different flows. Senior Detail: Because all traffic between Leaf A and Leaf B shares identical `Outer SIP`, `Outer DIP`, `Proto=17`, and `Outer Dport=4789`, the ingress VTEP hashes the inner L2/L3/L4 headers into an ephemeral `Outer UDP Source Port` (`49152–65535`). Spines perform 5-tuple ECMP hashing, distributing different microflows across Spines while keeping packets of any single TCP flow ordered.', difficulty: 'Intermediate' },
      { q: 'Why does RFC 7348 recommend setting the outer IPv4 UDP checksum to `0x0000`, and what changes with an IPv6 underlay?', a: 'B1-B2: Zeroing the outer IPv4 UDP checksum saves hardware compute since the inner packet already has checksums, whereas IPv6 requires checksum handling. Senior Detail: Computing an outer UDP checksum over an entire encapsulated Ethernet frame requires double-pass ASIC buffering and adds zero real integrity beyond the outer Ethernet FCS and inner TCP/UDP/FCS checks; RFC 7348 allows `0x0000` for IPv4. IPv6 removed the IPv4 header checksum, so RFC 8200 mandates UDP checksums unless both VTEPs explicitly support RFC 6935/6936 zero-checksum mode.', difficulty: 'Senior' },
      { q: 'An application uses a single persistent 40 Gbps TCP backup stream between two servers on Leaf 1 and Leaf 2 over 4x25G Spines; will VXLAN UDP entropy spread it across all 4 Spines?', a: 'B1-B2: No—because a single TCP connection has only one 5-tuple, it gets one fixed outer UDP source port and stays on one Spine link. Senior Detail: VXLAN UDP entropy operates strictly per-flow to prevent TCP out-of-order segment drops. A single 40G TCP elephant flow hashes to a single 25G Spine uplink, saturating it at 25 Gbps. Resolving this requires multi-stream TCP/RDMA (e.g., multiple parallel backup streams) or adaptive/flowlet-aware fabric load balancing rather than static packet spraying.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7348 — VXLAN UDP Encapsulation & Source Port Entropy', url: REFS.rfc7348 },
      { label: 'RFC 6936 — Applicability Statement for the Use of IPv6 UDP Datagrams with Zero Checksums', url: REFS.rfc6936 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN Configuration Guide', url: REFS.nxVxlanGuide }
    ]
  });

  // =========================================================================
  // 4. evpn5d2b-dp-outer-ip-eth-rewrites
  // =========================================================================
  addTopic(cisco, CAT, SUB_DP, {
    id: 'evpn5d2b-dp-outer-ip-eth-rewrites',
    title: 'Outer IP (IPv4 vs IPv6) & Hop-by-Hop Outer Ethernet Rewrites vs Preserved Inner Packet',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace how Spine switches rewrite Outer Ethernet SMAC/DMAC and decrement Outer IP TTL at every routed underlay hop while leaving the inner packet untouched—and contrast outer IPv4 vs IPv6 VTEP encapsulations.',
    tags: ['Outer IP', 'Outer Ethernet', 'Hop-by-Hop Rewrite', 'VTEP', 'IPv6 Underlay', 'RMAC'],
    overview: 'To every Spine switch in a Clos underlay, a VXLAN packet is **just an ordinary routed UDP/IP packet**. Spines do not inspect the VXLAN header, do not learn tenant MACs, and do not maintain tenant VRFs. Instead, each Spine performs standard Layer 3 forwarding: rewriting the **Outer Ethernet SMAC/DMAC** and decrementing the **Outer IP TTL** at every hop while the **Outer IP SIP/DIP** remain anchored to the ingress and egress VTEPs and the **Inner frame** stays encapsulated inside.',
    keyConcepts: [
      { term: 'Outer Ethernet Hop-by-Hop Rewrite (Leaf -> Spine -> Leaf)', detail: 'Hop 1 (Leaf 1 -> Spine 1): Outer SMAC = Leaf 1 uplink interface MAC, Outer DMAC = Spine 1 port MAC. Hop 2 (Spine 1 -> Leaf 2): Spine 1 rewrites Outer SMAC = Spine 1 downlink MAC, Outer DMAC = Leaf 2 uplink MAC, and recalculates Outer FCS. Leaf 2 sees its own MAC as Outer DMAC and local NVE IP as Outer DIP, triggering VXLAN decapsulation.' },
      { term: 'Outer IPv4 (20B) vs Outer IPv6 (40B) Header Roles', detail: '**Outer SIP** = Ingress VTEP `loopback1` NVE IP (or vPC Anycast VIP when traffic enters via a vPC peer). **Outer DIP** = Egress VTEP NVE IP (unicast) or underlay multicast group `239.x.x.x` (BUM). Protocol = `17` (UDP) or IPv6 Next Header = `17`. Outer TTL starts at `255` (or `64`) and decrements by `1` per Spine hop (`255 -> 254`). Switching from IPv4 to IPv6 underlay doubles the outer IP header from **20 bytes to 40 bytes**.' },
      { term: 'Outer DSCP / QoS Preservation (Uniform vs Pipe)', detail: 'By default on Nexus 9000, the ingress VTEP copies the inner IP DSCP/IPP value into the **Outer IP DSCP/Traffic Class** field (`qos copy` behavior) so Spine queues honor tenant QoS (e.g., EF/CS3 storage/voice prioritization) without performing deep-packet inspection into VXLAN.' },
      { term: 'Preserved Inner Frame (L2VNI) vs RMAC Rewrite (L3VNI)', detail: 'Across the underlay, Spines **never touch the inner packet**. However, if the ingress VTEP performed **Symmetric IRB L3VNI** routing before encapsulating, the ingress VTEP already rewrote **Inner SMAC = Ingress VTEP RMAC**, **Inner DMAC = Egress VTEP RMAC**, and decremented **Inner IP TTL by 1** prior to adding the outer headers.' }
    ],
    architectureDetails: [
      { term: 'Why Spines Need Zero VXLAN State', title: 'Why Spines Need Zero VXLAN State', detail: 'Because Outer SIP and Outer DIP belong exclusively to Leaf VTEP loopbacks routed via underlay OSPF/IS-IS/eBGP, Spines only store underlay `/32` (or `/128`) loopbacks and physical `/30` or `/31` links. Adding 10,000 tenant MACs or 500 VRFs adds zero TCAM/RIB entries on the Spine layer.' },
      { term: 'vPC Anycast VTEP Outer SIP Behavior', title: 'vPC Anycast VTEP Outer SIP Behavior', detail: 'In a Nexus vPC VTEP pair, both peers share a secondary IP on `loopback1` (the **Anycast VTEP IP**). All traffic sourced from vPC-connected hosts uses that Anycast VIP as Outer SIP so remote VTEPs learn a single MAC->VTEP binding regardless of which vPC peer hashed the ingress LACP frame, while orphan ports can still use the Anycast VIP or primary IP per NX-OS design.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never advertise VTEP NVE loopback IPs behind an asymmetric NAT or firewall that alters Outer SIP/DIP or blocks `UDP/4789`, and never leak tenant IPs into the underlay routing table. If an underlay routing loop forms, Outer TTL (`255`) will decrement to `0` on Spines while Inner TTL stays untouched—and Spine ICMP Time Exceeded returns to the VTEP loopback, not the tenant host.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before changing NVE `source-interface` loopbacks, vPC secondary VIPs, or DSCP trust/copy QoS policies on `interface nve1`, capture `checkpoint pre-outer-ip` and verify BGP EVPN `next-hop` reachability from all leaves; revert cleanly via `rollback running-config checkpoint pre-outer-ip`.' }
    ],
    cliConfigs: [
      {
        title: 'NVE Source Loopback, vPC Anycast VIP & Underlay Inspection (Simulated evidence)',
        label: 'NVE Source Loopback, vPC Anycast VIP & Underlay Inspection (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3 Leaf) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface loopback1
  description NVE_VTEP_SOURCE
  ip address 10.255.0.11/32
  ip address 10.255.0.100/32 secondary
  ip router ospf UNDERLAY area 0.0.0.0
  ip pim sparse-mode
!
interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback1
! Verify outer VTEP IP & peer adjacency
show nve interface nve 1 detail
show nve peers`
      },
      {
        title: 'Verify Outer IP QoS DSCP Mapping & Spine Next-Hop MACs (Simulated evidence)',
        label: 'Verify Outer IP QoS DSCP Mapping & Spine Next-Hop MACs (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip route 10.255.0.12
show ip adjacency 10.254.1.0/31 detail
show system internal ipqos dscp-to-qos-map
! Confirms Outer IP SIP/DIP routing and Outer MAC next-hop rewrite targets`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` displays Primary IP `10.255.0.11` and Secondary (vPC Anycast) IP `10.255.0.100` in `Up` state, while `show ip route 10.255.0.12` and `show ip adjacency` show ECMP paths via Spine interface MACs where Outer SMAC/DMAC rewrites occur.',
    comparisonTable: {
      title: 'Header Mutation Per Hop: Leaf-1 -> Spine-1 -> Leaf-2 (Unicast VXLAN)',
      headers: ['Header Field', 'Ingress Leaf-1 TX', 'Spine-1 TX (Underlay Hop)', 'Egress Leaf-2 RX/Decap'],
      rows: [
        ['Outer Eth SMAC / DMAC', 'Leaf-1 Uplink / Spine-1 Port', 'Spine-1 Downlink / Leaf-2 Port', 'Stripped at Leaf-2 Decap'],
        ['Outer IP SIP / DIP', '10.255.0.11 / 10.255.0.12', 'Unchanged (10.255.0.11 / .12)', 'Validated as local NVE DIP'],
        ['Outer IP TTL', '255', 'Decremented to 254', 'Stripped at Leaf-2 Decap'],
        ['Inner Frame (L2VNI)', 'Host A MAC -> Host B MAC', 'Untouched inside UDP/VXLAN', 'Forwarded in BD to Host B'],
        ['Inner Frame (L3VNI)', 'Leaf-1 RMAC -> Leaf-2 RMAC (TTL -1)', 'Untouched inside UDP/VXLAN', 'Routed in VRF (TTL -1 again)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'NVE peers appear in `show bgp l2vpn evpn` control plane, but `show nve peers` stays empty or traffic blackholes on Spines',
        causes: [
          'Egress VTEP `loopback1` `/32` IP is missing from the underlay OSPF/IS-IS/eBGP routing table on Spine switches.',
          'Anycast secondary IP on vPC peers is mismatched or omitted from underlay advertisement.'
        ],
        resolution: [
          'Run `show ip route <remote-vtep-ip>` on both ingress Leaf and Spines to confirm a valid ECMP underlay path.',
          'Verify `ip router ospf` / `network` statements cover both primary and secondary (`Anycast VIP`) addresses on `loopback1`.'
        ]
      },
      {
        symptom: 'Latency-sensitive voice/storage DSCP EF traffic drops during Spine congestion despite QoS queuing policies',
        causes: [
          'Spine QoS policy matches only Outer IP DSCP, while an ingress software VTEP or misconfigured trust policy sets Outer IP DSCP to `0` (BE) instead of copying Inner DSCP.',
          'Egress Spine interface lacks queuing policy-map for the mapped traffic class.'
        ],
        resolution: [
          'Capture transit VXLAN frames and compare Inner IP DSCP against Outer IP DSCP.',
          'Verify QoS trust/DSCP-copy configuration on the ingress VTEP and confirm `show policy-map interface` hit counters on Spine uplinks.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Field-by-Field Outer IP & Ethernet Rewrite Matrix',
      objectives: ['Track exact Outer MAC, Outer IP, Outer TTL, and Inner MAC/TTL values across a 3-hop Leaf-Spine-Leaf path', 'Calculate the header impact of migrating from an IPv4 underlay to an IPv6 underlay'],
      steps: [
        'Trace a packet from Leaf-1 (`10.255.0.11`, MAC `0000.1111.0001`) via Spine-1 (uplink MAC `0000.9999.0001`, downlink MAC `0000.9999.0002`) to Leaf-2 (`10.255.0.12`, MAC `0000.2222.0001`). Write the exact Outer SMAC, Outer DMAC, Outer SIP, Outer DIP, and Outer TTL leaving Leaf-1 and leaving Spine-1.',
        'Repeat the trace assuming an IPv6 underlay (`2001:db8:255::11` -> `2001:db8:255::12`) and note how Hop Limit replaces IPv4 TTL and header length grows by 20 bytes.',
        'Explain why Spine-1 never learns Host A or Host B MAC addresses in its hardware MAC table.'
      ]
    },
    interviewQA: [
      { q: 'What happens to the Outer Ethernet MAC addresses and Outer IP addresses as a VXLAN packet crosses a Spine switch?', a: 'B1-B2: The Spine rewrites the Outer source and destination MAC addresses for the next hop, while the Outer VTEP IP addresses stay the same. Senior Detail: Spine switches treat VXLAN as ordinary L3 unicast/multicast IP traffic. On each Spine hop, the ASIC performs a standard L3 lookup on `Outer DIP`, decrements `Outer IP TTL`, rewrites `Outer SMAC/DMAC` to the next-hop adjacency, and leaves `Outer SIP/DIP` and the entire VXLAN payload untouched.', difficulty: 'Foundation' },
      { q: 'Why do Nexus vPC VTEPs configure a secondary Anycast IP address on `loopback1`?', a: 'B1-B2: So both switches in the vPC pair look like a single VTEP IP to the rest of the fabric. Senior Detail: Dual-homed servers hash LACP frames across Peer A and Peer B. By sourcing VXLAN traffic from a shared secondary Anycast VIP on `loopback1`, remote VTEPs learn every host MAC behind one unified next-hop VTEP IP instead of seeing constant MAC-flaps between Peer A’s and Peer B’s primary loopbacks.', difficulty: 'Intermediate' },
      { q: 'How does Spine QoS prioritize tenant voice or storage traffic if Spines do not inspect inside the VXLAN header?', a: 'B1-B2: The ingress VTEP copies the inner packet’s DSCP priority marking into the outer IP header so Spines can queue it normally. Senior Detail: Using uniform DSCP copy on VXLAN encapsulation, the ingress Leaf maps inner IP `ToS/DSCP` (or 802.1p CoS) onto the Outer IP `DSCP`/`Traffic Class` field. Spines run standard DiffServ QoS queuing purely on the Outer IP DSCP without parsing VXLAN.', difficulty: 'Senior' },
      { q: 'What data-plane and MTU trade-offs occur when transitioning a VXLAN underlay from IPv4 to IPv6 (`VXLAN over IPv6`)?', a: 'B1-B2: The outer IP header doubles from 20 bytes to 40 bytes, increasing packet overhead and requiring IPv6 UDP checksum handling. Senior Detail: IPv6 adds 20 extra bytes per packet (`70B` IP-level overhead vs `50B` for IPv4), removes the outer L3 header checksum, and triggers RFC 8200 UDP checksum enforcement (requiring ASIC checksum calculation or RFC 6936 zero-checksum negotiation). Hardware support must also be verified across all Leaf/Spine ASIC generations for IPv6 NVE encapsulation.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7348 — VXLAN Outer Header Forwarding', url: REFS.rfc7348 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN BGP EVPN Guide', url: REFS.nxVxlanEvpn }
    ]
  });

  // =========================================================================
  // 5. evpn5d2b-dp-encap-decap-pipeline
  // =========================================================================
  addTopic(cisco, CAT, SUB_DP, {
    id: 'evpn5d2b-dp-encap-decap-pipeline',
    title: 'Cloud Scale ASIC Encap/Decap Pipeline: Lookup Tables, RMAC Resolution & Hardware Drops',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Step inside the Cisco Nexus 9000 Cloud Scale ASIC forwarding pipeline: exact ingress encapsulation table sequence, egress decapsulation VNI->BD/VRF demultiplexing, RMAC validation, and internal hardware drop reasons.',
    tags: ['Cloud Scale ASIC', 'Encapsulation Pipeline', 'Decapsulation', 'RMAC', 'Hardware Drops', 'Tahoe'],
    overview: 'A Nexus 9300-FX3/GX2 **Cloud Scale ASIC** forwards VXLAN at full line rate (up to multi-terabit speeds) in a single pass—or recirculated pass on older/complex features—without touching the NX-OS CPU. Understanding the exact sequence of **hardware table lookups** during encapsulation and decapsulation transforms VXLAN troubleshooting from guesswork into deterministic pipeline isolation.',
    keyConcepts: [
      { term: 'Ingress Encapsulation Pipeline (Access -> Underlay)', detail: '1) **Port/VLAN Classification**: Maps `(Ingress Port, 802.1Q VID)` to local Bridge Domain (`BD`) and checks Ingress ACLs. 2) **L2/L3 Decision**: If `Inner DMAC` != local Anycast Gateway `vMAC`, perform **L2 MAC Lookup** in `BD` -> returns Remote `NVE Peer Adjacency` + `L2VNI`. If `Inner DMAC` == `vMAC`, perform **L3 VRF Route Lookup** -> returns Remote `NVE Peer` + `Egress RMAC` + `L3VNI` (and rewrites Inner SMAC/DMAC + TTL-1). 3) **Tunnel Rewrite & ECMP**: Prepends 8B VXLAN + 8B UDP (sport=inner hash, dport=4789) + 20B Outer IP + 14B Outer Eth via Spine ECMP adjacency.' },
      { term: 'Egress Decapsulation Pipeline (Underlay -> Access)', detail: '1) **Outer Validation**: Outer DMAC == Leaf physical MAC; Outer DIP == local `loopback1` IP (or subscribed mcast group); Outer Proto == `UDP 4789`; VXLAN `I`-bit == `1`. 2) **Tunnel Termination & Peer Check**: Verifies `Outer SIP` exists in valid NVE Peer table (unless multicast/allow-all check) and maps **24-bit VNI** in `VNI Table` -> returns either `BD` (L2VNI) or `VRF` (L3VNI). 3) **Inner Forwarding**: For **L2VNI**, strips outer headers and performs L2 MAC lookup in `BD` -> egress port/vPC. For **L3VNI**, verifies **Inner DMAC == Local RMAC**, strips outer headers, looks up Inner DIP in `VRF`, decrements Inner TTL, rewrites Inner SMAC=`vMAC`/DMAC=`Host MAC`, and sends out egress BD.' },
      { term: 'Why RMAC Verification Matters on L3VNI Decap', detail: 'Every VTEP advertises a **Router MAC (RMAC)** (typically the NVE/system MAC) in EVPN Type-2 and Type-5 BGP extended communities. On L3VNI decapsulation, the ASIC checks that `Inner DMAC == Local RMAC` before routing the packet inside the tenant VRF—preventing cross-VTEP spoofing or misrouted frames from leaking into the wrong L3 adjacency.' },
      { term: 'Top Cloud Scale ASIC VXLAN Drop Counters', detail: 'When hardware drops encapsulated or decapsulated traffic, counters increment in Tahoe/Cloud Scale registers: **Unknown VNI** (`VNI` not programmed on `nve1`), **Unknown NVE Peer / RPF Fail** (packet arrived from unlearned source VTEP IP or wrong underlay interface), **RMAC Mismatch** (L3VNI inner DMAC != local RMAC), **Invalid VXLAN Flag** (`I=0`), **Inner TTL <= 1** on L3 routing, or **MTU / TCAM / Split-Horizon** (never re-encapsulate a VXLAN-decap frame back onto an NVE tunnel!).' }
    ],
    architectureDetails: [
      { term: 'Split-Horizon & Loop Prevention in Hardware', title: 'Split-Horizon & Loop Prevention in Hardware', detail: 'VXLAN uses a strict **data-plane split-horizon rule**: a frame decapsulated from an NVE tunnel (`network-facing` virtual port) MUST NEVER be flooded or bridged back out toward another remote NVE peer on the same L2VNI (except specifically configured Multi-Site Border Gateways performing decapsulation/re-encapsulation across sites).' },
      { term: 'vPC Peer-Link vs NVE Decap Interactions', title: 'vPC Peer-Link vs NVE Decap Interactions', detail: 'On a Nexus vPC VTEP pair, if Peer A decapsulates a unicast packet for an orphan host attached only to Peer B, Peer A forwards it across the **vPC Peer-Link** (or uses EVPN **VXLAN Peer-Gateway** / direct routing on L3VNI). Conversely, BUM packets received over NVE must respect vPC split-horizon so Peer A does not duplicate them across the peer-link to hosts already reachable via Peer B.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'On older Nexus 9300-EX/FX platforms, enabling certain combinations of VXLAN + NAT/Policy-Based Redirect or non-default TCAM carving (`hardware access-list tcam region`) can exhaust `ing-racl` or `nve` tunnel termination TCAM slices, causing sudden data-plane blackholes or CPU punts. Always verify `show hardware access-list tcam region` before deploying new VXLAN features.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Record baseline `show system internal access-list globals` and `checkpoint pre-pipeline-tcam` before altering TCAM regions, RMAC modes, or `nve` bindings. TCAM carving requires a switch reload on NX-OS; drain BGP (`isolate` / `graceful-shutdown`) onto the redundant vPC/Clos peer before reloading or rolling back.' },
          'Rollback: Revert VXLAN NVE encapsulation policy or UDP port configuration from a saved NX-OS checkpoint while monitoring Spine interface Giants/drop counters.'
        ],
    cliConfigs: [
      {
        title: 'Inspect NVE VNI, Peers, RMAC & Hardware Tunnel Adjacencies (Simulated evidence)',
        label: 'Inspect NVE VNI, Peers, RMAC & Hardware Tunnel Adjacencies (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve vni
show nve peers detail
show l2route evpn mac-ip all
show forwarding nve-vtep-info
! Check programmed Router MAC (RMAC) per remote VTEP peer and VNI state`
      },
      {
        title: 'Check Cloud Scale ASIC VXLAN Counters & Drop Registers (Simulated evidence)',
        label: 'Check Cloud Scale ASIC VXLAN Counters & Drop Registers (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show interface nve 1 counters
show hardware internal tah counters asic 0 | include -i "vxlan|nve|drop|rmac"
show hardware internal tah interface nve1
! Verify RX/TX decap/encap counters and inspect non-zero hardware error drops`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve peers detail` displays each remote VTEP IP as `State: Up` with its exact learned `Router-MAC` (e.g., `00fe.c801.1234`), `show interface nve 1 counters` shows incrementing RX/TX unicast and multicast packet counters, and `show hardware internal tah counters` shows zero `VXLAN_DROP` / `RMAC_MISMATCH` errors.',
    comparisonTable: {
      title: 'Cloud Scale ASIC Pipeline: L2VNI Bridging vs L3VNI Symmetric IRB',
      headers: ['Pipeline Stage', 'L2VNI Encap / Decap', 'L3VNI Encap / Decap'],
      rows: [
        ['Ingress Trigger', 'Inner DMAC != Anycast vMAC', 'Inner DMAC == Anycast vMAC'],
        ['Ingress Lookup Table', 'BD + Inner DMAC -> Remote VTEP', 'VRF + Inner DIP -> Remote VTEP + RMAC'],
        ['Inner Header Mutation', '802.1Q stripped; MACs & TTL untouched', 'Inner SMAC=Local RMAC, DMAC=Remote RMAC, TTL-1'],
        ['Egress VNI Lookup', 'VNI -> Bridge Domain (BD)', 'VNI -> Tenant VRF (`associate-vrf`)'],
        ['Egress Validation & Action', 'BD MAC lookup -> Egress Port / vPC', 'Verify Inner DMAC == Local RMAC -> VRF lookup -> TTL-1']
      ]
    },
    troubleshooting: [
      {
        symptom: 'L2VNI traffic between Leaf 1 and Leaf 2 succeeds, but inter-subnet L3VNI traffic drops silently at Leaf 2',
        causes: [
          'Leaf 1 encapsulates L3VNI packets with an outdated or wrong `Inner DMAC` (RMAC mismatch) after a Leaf 2 replacement or vPC RMAC misconfiguration.',
          'L3VNI (`vlan 901` / `vn-segment 50001`) is missing `member vni 50001 associate-vrf` under `interface nve1` or `vni 50001 l3` under `vrf context` on Leaf 2.'
        ],
        resolution: [
          'Inspect `show nve peers detail` on Leaf 1 and compare the learned `Router-MAC` against `show nve interface nve 1 detail` on Leaf 2.',
          'Check `show bgp l2vpn evpn` for the Type-2/Type-5 `Router MAC` extended community and confirm `member vni 50001 associate-vrf` is `Up` on both leaves.'
        ]
      },
      {
        symptom: 'Egress VTEP drops incoming VXLAN packets from a new leaf with `NVE_PEER_NOT_FOUND` / peer validation failure',
        causes: [
          'Egress leaf has not received or installed the remote VTEP\'s BGP EVPN Type-3 (IMET) or Type-2/Type-5 route, so `Outer SIP` is absent from the hardware NVE peer table.',
          'Remote leaf is sourcing packets from its primary `loopback1` IP while EVPN advertises its secondary vPC Anycast VIP (or vice versa).'
        ],
        resolution: [
          'Run `show nve peers` on the receiving leaf to confirm the exact `Outer SIP` of the sender is listed as `Up`.',
          'Check `interface loopback1` and `bgp` EVPN next-hop attributes to verify consistent VTEP source IP advertisement.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Cloud Scale ASIC Encap/Decap & Hardware Drop Counters',
      objectives: ['Map every hardware lookup table traversed during L2VNI and L3VNI forwarding', 'Correlate `show nve peers detail` RMAC state with ASIC drop counters'],
      steps: [
        'Trace a packet entering Leaf-1 Ethernet1/1 (`VLAN 10`) destined to a host on Leaf-2 (`VLAN 20`) through all 5 hardware stages: classification, VRF lookup, RMAC rewrite, NVE encap, and Leaf-2 decap.',
        'Identify which hardware table fails and which counter increments for each fault: (a) missing `member vni 50001 associate-vrf`, (b) wrong `Router-MAC` in EVPN Type-5, (c) `I=0` flag.',
        'Verify with `show interface nve 1 counters` and `show nve peers detail` how a Nexus operator isolates encap vs decap faults.'
      ]
    },
    interviewQA: [
      { q: 'On a Cisco Nexus 9000 Cloud Scale ASIC, what triggers the hardware pipeline to perform L3VNI encapsulation instead of L2VNI encapsulation?', a: 'B1-B2: When the packet’s inner destination MAC matches the switch’s Anycast Gateway MAC, the ASIC routes it via L3VNI instead of bridging it via L2VNI. Senior Detail: During ingress classification, the ASIC compares the incoming frame’s `DMAC` against the SVI Anycast Gateway `vMAC` (and local interface MAC). A miss executes L2 MAC lookup in the Bridge Domain (`L2VNI`); a hit triggers L3 routing in the tenant VRF, resolving a remote next-hop VTEP, target `RMAC`, and `L3VNI`.', difficulty: 'Foundation' },
      { q: 'Why does the Cloud Scale ASIC check the incoming packet’s `Outer SIP` against its learned NVE peer table during VXLAN decapsulation?', a: 'B1-B2: To ensure only known fabric VTEPs can inject encapsulated traffic into tenant segments. Senior Detail: Validating `Outer SIP` against the hardware NVE peer table (populated by BGP EVPN Type-2/3/5 or static peer config) prevents rogue hosts or spoofing sources in the underlay from injecting arbitrary L2/L3 frames directly into a VNI; unrecognized source VTEPs increment hardware peer-miss drop counters.', difficulty: 'Intermediate' },
      { q: 'What is the exact role of the Router MAC (RMAC) during L3VNI decapsulation on the egress VTEP?', a: 'B1-B2: It proves the packet was routed to this VTEP for Layer 3 forwarding inside the tenant VRF. Senior Detail: When Leaf 1 routes a packet over an L3VNI, it sets `Inner SMAC = Leaf 1 RMAC` and `Inner DMAC = Leaf 2 RMAC` (learned from EVPN Type-2/5 extended communities). Upon decapsulating the L3VNI on Leaf 2, the ASIC verifies `Inner DMAC == Leaf 2 RMAC` before executing the tenant VRF IP lookup; any mismatch drops the frame in hardware.', difficulty: 'Senior' },
      { q: 'Why must a VXLAN-decapsulated frame obey split-horizon and never be re-encapsulated onto another NVE peer in a standard single-site EVPN fabric?', a: 'B1-B2: Re-encapsulating traffic received from the overlay back into the overlay would create infinite forwarding loops. Senior Detail: VXLAN lacks a full-mesh BGP/STP spanning tree in the overlay; it relies on a full-mesh VTEP underlay plus hardware split-horizon: frames arriving from an NVE tunnel port are marked so they can only exit local access/vPC ports, never remote NVE peers. Only dedicated Multi-Site Border Gateways deliberately terminate and re-originate VXLAN between separate fabrics with loop-prevention rules.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7348 — VXLAN Encapsulation & Decapsulation', url: REFS.rfc7348 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN BGP EVPN Guide', url: REFS.nxVxlanEvpn },
      { label: 'RFC 8365 — A Network Virtualization Overlay Solution Using EVPN', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 6. evpn5d2b-dp-exact-mtu-overhead
  // =========================================================================
  addTopic(cisco, CAT, SUB_DP, {
    id: 'evpn5d2b-dp-exact-mtu-overhead',
    title: 'Exact VXLAN Overhead & MTU Math: IPv4 vs IPv6, Inner/Outer 802.1Q, FCS & Ethernet vs IP MTU',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Eliminate the dangerous myth of a single universal VXLAN overhead number. Calculate exact byte budgets across IPv4 vs IPv6 underlays, stripped vs preserved inner 802.1Q, outer 802.1Q underlay tags, wire FCS, stacked IPsec/GRE, and Ethernet L2 MTU vs IP MTU.',
    tags: ['MTU', 'VXLAN Overhead', 'IP MTU', 'L2 MTU', 'IPv6 Overhead', '802.1Q', 'Jumbo Frames'],
    overview: 'Saying "VXLAN overhead is always 50 bytes" is an engineering shortcut that breaks production networks. The exact byte budget depends on **which encapsulation layers exist on the wire** and **whether you are measuring IP MTU (L3 payload) or Ethernet L2 frame size**. A `1500B` tenant IP packet requires **`1550B` IP MTU** over a standard untagged IPv4 underlay, **`1554B`** with an inner 802.1Q tag preserved, **`1570B`–`1574B`** over an IPv6 underlay, and even more when stacked with outer 802.1Q tags, FCS, GRE, or IPsec.',
    keyConcepts: [
      { term: 'Component-by-Component Byte Breakdown', detail: 'Count every header individually: **Outer Ethernet** = `14B` untagged (or `18B` with outer 802.1Q tag on an L3 subinterface); **Outer IP** = `20B` (IPv4, no options) vs `40B` (IPv6 base); **Outer UDP** = `8B`; **VXLAN** = `8B`; **Inner Ethernet** = `14B` (default stripped 802.1Q) or `18B` (`dot1q-tunnel` preserved C-VLAN); **Outer FCS** = `4B` (on physical wire, excluded from L3 IP MTU). Inner 4B FCS is stripped prior to encapsulation.' },
      { term: 'Standard IPv4 Underlay: 50B IP-MTU Overhead (54B/68B L2 Wire)', detail: 'For a `1500B` host IP packet (standard VLAN-to-VNI, IPv4 underlay): Encapsulated Inner Frame (no FCS) = `14B + 1500B = 1514B`. Add `8B` VXLAN + `8B` UDP + `20B` Outer IPv4 = **`1550B` Underlay IP MTU** (`+50B` over host `1500B` IP MTU). Add `14B` Outer Ethernet = **`1564B` L2 payload** (`1568B` with Outer `4B` 802.1Q tag; **`1572B`** on wire including `4B` Outer FCS). Wait: notice `50B` is `20 (Outer IPv4) + 8 (UDP) + 8 (VXLAN) + 14 (Inner Eth)`—the Outer Eth `14B` is outside IP MTU!' },
      { term: 'Outer IPv6 & Inner/Outer 802.1Q Variations (54B, 70B, 74B+)', detail: '1) **IPv4 + Inner 802.1Q (`dot1q-tunnel`)**: `20 + 8 + 8 + 18 = 54B` -> `1554B` Underlay IP MTU (`1568B` untagged L2 / `1572B` tagged L2 excl. FCS). 2) **IPv6 Underlay (stripped inner VLAN)**: `40 + 8 + 8 + 14 = 70B` -> `1570B` Underlay IP MTU (`1584B` L2 excl. FCS). 3) **IPv6 + Inner 802.1Q**: `40 + 8 + 8 + 18 = 74B` -> `1574B` Underlay IP MTU. 4) **Stacked DCI (VXLAN over GRE or IPsec ESP)**: add `4B`–`8B` (GRE) and typically `50B`–`73B` (IPsec ESP AES-GCM/HMAC + IV + padding + optional NAT-T UDP `8B`).' },
      { term: 'Ethernet MTU vs IP MTU on Cisco Nexus 9000', detail: '**Ethernet L2 MTU** governs the maximum Layer 2 frame payload (excluding 14B/18B Eth header and 4B FCS on some platforms, or total L2 frame size depending on vendor), while **IP MTU** governs the maximum L3 IP packet (`ip mtu`). On Nexus 9000, `system jumbomtu 9216` (default `9216` on N9K) enables jumbo switching globally, and `mtu 9216` on L3 routed underlay interfaces sets both L2 and IP MTU to `9216`—easily accommodating `9000B` tenant jumbo frames (`9000 + 50 = 9050B` IPv4 or `9070B` IPv6).' }
    ],
    architectureDetails: [
      { term: 'Why Underlay IP MTU Must Exceed Tenant IP MTU + Encap', title: 'Why Underlay IP MTU Must Exceed Tenant IP MTU + Encap', detail: 'Because VXLAN packets MUST NOT be fragmented (RFC 7348), every underlay L3 interface (leaf uplinks, spine downlinks, SVI/loopback/subinterfaces, and WAN/DCI circuits) must have an IP MTU >= `Tenant_Max_IP_MTU + Encap_Overhead`. For `1500B` tenants, minimum safe underlay IP MTU is `1600B` (or standard `9216B` inside DC); for `9000B` jumbo storage/vMotion tenants, minimum underlay IP MTU is `9050B` (IPv4) / `9070B` (IPv6) -> configure `9216B`.' },
      { term: 'Vendor MTU Accounting Traps (Cisco vs Juniper vs Linux)', title: 'Vendor MTU Accounting Traps (Cisco vs Juniper vs Linux)', detail: 'Cisco NX-OS `mtu 9216` on a routed port sets IP MTU `9216` (with L2 hardware frame headroom above it). On Linux NICs, `mtu 1500` excludes the 14B Ethernet header, whereas some WAN carriers quote L2 frame size (`1518` or `1522` including FCS). Always verify exact L3 IP MTU with `DF=1` pings (`ping <remote-vtep> packet-size 1550 df-bit` or `8972`/`9188`).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never enable `9000B` jumbo frames on tenant SVIs/servers while leaving underlay Spine-Leaf links or DCI WAN links at `1500B` or `1550B`. Similarly, adding `802.1Q` subinterfaces or `IPsec` encryption over an existing `1550B` DCI circuit silently drops full-size `1500B` tenant packets unless tenant TCP MSS or underlay MTU is adjusted.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before changing `system jumbomtu` or interface `mtu` across Spines and Leaves, save `checkpoint pre-mtu-change`. Note that changing MTU on an OSPF/IS-IS underlay link without matching both ends prevents adjacency (`OSPF MTU mismatch`); adjust and verify both peers in tandem or roll back via `rollback running-config checkpoint pre-mtu-change`.' }
    ],
    cliConfigs: [
      {
        title: 'Nexus 9000 Underlay & Tenant Jumbo MTU Configuration (Simulated evidence)',
        label: 'Nexus 9000 Underlay & Tenant Jumbo MTU Configuration (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
system jumbomtu 9216
!
! Underlay Leaf-to-Spine L3 link (handles 9000B tenant jumbo + VXLAN IPv4/IPv6 overhead)
interface Ethernet1/49
  description TO-SPINE-1
  no switchport
  mtu 9216
  ip address 10.254.1.0/31
  ip router ospf UNDERLAY area 0.0.0.0
!
! Verify configured IP MTU and L2 MTU across underlay and SVI
show interface Ethernet1/49 | include MTU
show system internal l2fm l2dbg mtu`
      },
      {
        title: 'Validate Exact Underlay Path MTU with DF-Bit Ping (Simulated evidence)',
        label: 'Validate Exact Underlay Path MTU with DF-Bit Ping (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Leaf VTEP) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify 1550B IPv4 VXLAN requirement (20B IP + 1530B ICMP = 1550B IP packet)
ping 10.255.0.12 source 10.255.0.11 packet-size 1550 df-bit
! Verify full 9216B underlay jumbo headroom (20B IP + 9196B payload = 9216B)
ping 10.255.0.12 source 10.255.0.11 packet-size 9216 df-bit`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface Ethernet1/49 | include MTU` reports `MTU 9216 bytes`, and `ping 10.255.0.12 source 10.255.0.11 packet-size 9216 df-bit` returns 5/5 replies, confirming end-to-end unfragmented capacity for `1500B` and `9000B` tenant frames across both IPv4 and IPv6 VXLAN encapsulations.',
    comparisonTable: {
      title: 'Exact VXLAN Overhead Matrix for a 1500B Host IP Packet (No Single Universal Number)',
      headers: ['Encapsulation Variant', 'Headers Added Above Inner IP', 'Min Underlay IP MTU', 'Min Outer L2 Size (Excl. / Incl. 4B FCS)'],
      rows: [
        ['IPv4 Underlay + Untagged Outer + Stripped Inner VLAN', '20 IP + 8 UDP + 8 VXLAN + 14 Inner Eth = +50B', '1550 B', '1564 B / 1568 B'],
        ['IPv4 Underlay + Outer 802.1Q + Stripped Inner VLAN', '20 IP + 8 UDP + 8 VXLAN + 14 Inner Eth = +50B IP (+4B Outer L2)', '1550 B', '1568 B / 1572 B'],
        ['IPv4 Underlay + Preserved Inner 802.1Q (`dot1q-tunnel`)', '20 IP + 8 UDP + 8 VXLAN + 18 Inner Eth = +54B', '1554 B', '1568 B (untagged outer) / 1576 B (outer 802.1Q + FCS)'],
        ['IPv6 Underlay + Untagged Outer + Stripped Inner VLAN', '40 IPv6 + 8 UDP + 8 VXLAN + 14 Inner Eth = +70B', '1570 B', '1584 B / 1588 B'],
        ['IPv6 Underlay + Preserved Inner 802.1Q (`dot1q-tunnel`)', '40 IPv6 + 8 UDP + 8 VXLAN + 18 Inner Eth = +74B', '1574 B', '1588 B / 1592 B'],
        ['IPv4 Underlay + VXLAN + IPsec ESP (AES-GCM-256 Tunnel)', '+50B VXLAN + ~50–64B ESP/Outer IP', '~1600–1614 B', '~1614–1632 B']
      ]
    },
    troubleshooting: [
      {
        symptom: 'DCI VXLAN link set to `ip mtu 1550` works for standard tenants until `dot1q-tunnel` or IPv6 underlay is enabled, then large packets drop',
        causes: [
          'Engineer treated `50B` as a fixed constant; preserving inner 802.1Q added `+4B` (`1554B` IP MTU) and IPv6 underlay added `+20B` (`1570B` IP MTU).',
          'Carrier Ethernet circuit capped at `1564B` L2 frame size drops `1568B` packets when an outer 802.1Q tag is added.'
        ],
        resolution: [
          'Recompute exact byte budget including outer IP version, inner/outer 802.1Q tags, and any IPsec/GRE headers.',
          'Raise underlay/DCI circuit MTU to `>= 1650` (or `9216` inside DC), or clamp tenant TCP MSS (`ip tcp adjust-mss`) if carrier WAN MTU is hard-capped at `1500B`.'
        ]
      },
      {
        symptom: 'OSPF adjacency between Leaf and Spine remains stuck in `EXSTART` after raising interface `mtu 9216` on only the Leaf side',
        causes: [
          'OSPF DBD packets exchange interface MTU; `9216` on the Leaf mismatches `1500` still configured on the Spine interface.',
          'Physical link carries an 802.1Q subinterface without matching parent port `mtu 9216`.'
        ],
        resolution: [
          'Configure identical `mtu 9216` on both ends of every Spine-Leaf P2P interface.',
          'Verify `show ip ospf neighbors detail` and `show interface | include MTU` across the entire underlay.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Multi-Scenario VXLAN MTU Budget Calculator',
      objectives: ['Compute exact Underlay IP MTU and Wire L2 Frame Size for 4 distinct VXLAN stacks', 'Verify underlay jumbo headroom with DF-bit ping probes'],
      steps: [
        'Calculate the minimum Underlay IP MTU and total wire bytes (including outer 4B FCS) for a `9000B` storage jumbo IP packet encapsulated with: (a) IPv4 + stripped VLAN, (b) IPv4 + `dot1q-tunnel`, and (c) IPv6 + stripped VLAN.',
        'Explain why setting an underlay L3 subinterface (`Ethernet1/49.10`) to `mtu 1550` can fail on a carrier L2 circuit capped at `1564B` L2 frame size (hint: count the 4B outer 802.1Q tag!).',
        'Execute `ping <remote-vtep> packet-size <size> df-bit` at `1550`, `1570`, and `9216` to verify real path headroom.'
      ]
    },
    interviewQA: [
      { q: 'Why is it inaccurate to claim "VXLAN overhead is always 50 bytes"?', a: 'B1-B2: Because 50 bytes only applies to IPv4 with stripped inner VLAN tags; IPv6, preserved 802.1Q tags, outer VLAN tags, and IPsec all increase overhead. Senior Detail: `50B` equals `20B Outer IPv4 + 8B UDP + 8B VXLAN + 14B Inner Eth`. Preserving an inner 802.1Q tag (`dot1q-tunnel`) makes it `54B` IP overhead; using an IPv6 underlay makes it `70B` (or `74B` with inner 802.1Q); adding an outer 802.1Q tag adds `4B` to L2 frame size; and stacking GRE/IPsec adds another `50B–73B`.', difficulty: 'Foundation' },
      { q: 'For a 1500-byte host IPv4 packet over standard VXLAN (IPv4 underlay, no inner/outer 802.1Q), what are the exact Underlay IP MTU and Outer L2 wire size (with FCS)?', a: 'B1-B2: The underlay needs at least a 1550-byte IP MTU, and the full wire Ethernet frame is 1568 bytes including FCS. Senior Detail: Inner frame (without inner FCS) is `1500 + 14 = 1514B`. Adding `8B VXLAN + 8B UDP + 20B Outer IPv4` yields a `1550B` Outer IP packet (`1550B` Underlay IP MTU). Adding `14B Outer Eth` produces `1564B` L2 payload, plus `4B Outer FCS` = `1568B` on the physical wire.', difficulty: 'Intermediate' },
      { q: 'What is the difference between Ethernet L2 MTU and IP MTU when sizing VXLAN links over an 802.1Q WAN handoff?', a: 'B1-B2: IP MTU limits the L3 IP packet, while Ethernet L2 MTU must also fit the outer Ethernet header and any 802.1Q tags. Senior Detail: On an 802.1Q L3 subinterface, a `1550B` Outer IP packet requires `1550B` IP MTU, but adding `14B` Outer Eth + `4B` Outer 802.1Q tag requires `1568B` L2 capability (`1572B` with FCS). If the carrier Ethernet transport enforces a `1564B` L2 ceiling, `1550B` IP packets get dropped on the wire despite passing an untagged `1550B` check.', difficulty: 'Senior' },
      { q: 'Why do Cisco Nexus 9000 Spine-Leaf designs standardize on `mtu 9216` instead of setting `mtu 1550` or `mtu 1600`?', a: 'B1-B2: Setting `mtu 9216` once supports both standard 1500B packets and 9000B jumbo frames with plenty of room for IPv6 or extra tunnel headers. Senior Detail: Cloud Scale ASICs support 9216B jumbo frames at line rate with zero performance penalty. Standardizing underlay ports on `9216` eliminates brittle byte-counting if an enterprise later enables `9000B` NFS/iSCSI/vMotion jumbo (`9050B` IPv4 / `9070B` IPv6), Q-in-VNI (`+4B`), or IPv6 underlays (`+20B`).', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7348 — VXLAN Fragmentation & MTU Considerations', url: REFS.rfc7348 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN BGP EVPN Guide', url: REFS.nxVxlanEvpn }
    ]
  });

  // =========================================================================
  // 7. evpn5d2b-dp-same-vni-flows
  // =========================================================================
  addTopic(cisco, CAT, SUB_DP, {
    id: 'evpn5d2b-dp-same-vni-flows',
    title: 'Packet Flow Walkthroughs: Same-VNI Local Leaf Switching vs Remote Leaf L2VNI Bridging',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace exact packet headers Before, In-Transit, and After for intra-subnet traffic on the Same VNI: both local Leaf switching (zero VXLAN) and remote Leaf VXLAN L2VNI bridging across Spines.',
    tags: ['L2VNI', 'Packet Flow', 'Local Switching', 'L2 Bridging', 'Same VNI', 'VXLAN'],
    overview: 'When Host A (`10.10.10.11/24`, `MAC-A`) sends traffic to Host B (`10.10.10.12/24`, `MAC-B`) in the **same subnet / same VLAN 10 (`L2VNI 10010`)**, the data plane executes pure **Layer 2 bridging**. If both hosts live on the **same Leaf** (or vPC pair), no VXLAN encapsulation occurs at all; if they live on **different Leaves**, Leaf 1 encapsulates the unchanged inner Ethernet frame into `L2VNI 10010` and Leaf 2 bridges it locally.',
    keyConcepts: [
      { term: 'Scenario 1: Same VNI + Same Leaf (Local L2 Switching)', detail: 'Host A (`Eth1/1`, `VLAN 10`) -> Host B (`Eth1/2`, `VLAN 10`) on Leaf 1. **Before (Ingress)**: `SMAC=MAC-A`, `DMAC=MAC-B`, `802.1Q=10` (if trunk), `SIP=10.10.10.11`, `DIP=10.10.10.12`, `TTL=64`. **Leaf-1 Pipeline**: Local BD `10` MAC lookup hits `Eth1/2`. **After (Egress)**: `SMAC=MAC-A`, `DMAC=MAC-B`, `TTL=64` (unchanged!). Zero VXLAN header, zero NVE involvement, zero Spine hops.' },
      { term: 'Scenario 2: Same VNI + Remote Leaf (L2VNI Bridging) — Ingress', detail: 'Host A (Leaf 1, `10.255.0.11`) -> Host B (Leaf 2, `10.255.0.12`) in `L2VNI 10010`. **Before (Ingress)**: `SMAC=MAC-A`, `DMAC=MAC-B`, `SIP=10.10.10.11`, `DIP=10.10.10.12`, `TTL=64`. Leaf 1 checks local BD `10` MAC table (`MAC-B` learned via EVPN Type-2 behind NVE peer `10.255.0.12`), strips 802.1Q and inner FCS, and encapsulates.' },
      { term: 'Scenario 2: In-Transit Across Spine (VXLAN L2VNI Packet)', detail: '**In-Transit (Leaf 1 -> Spine 1)**: `Outer Eth: Leaf1_MAC -> Spine1_MAC` | `Outer IP: 10.255.0.11 -> 10.255.0.12 (TTL 255, Proto 17)` | `Outer UDP: sport=53412 (inner hash), dport=4789` | `VXLAN: I=1 (0x08), VNI=10010` | `Inner Eth: MAC-A -> MAC-B` | `Inner IP: 10.10.10.11 -> 10.10.10.12 (TTL 64)`. Spine 1 rewrites Outer Eth (`Spine1_MAC -> Leaf2_MAC`) and decrements **Outer TTL (`255 -> 254`)**; Inner MACs and **Inner TTL (`64`) remain untouched**.' },
      { term: 'Scenario 2: Egress Decap & Delivery at Leaf 2', detail: '**After (Leaf 2 Egress)**: Leaf 2 verifies Outer DMAC == own MAC, Outer DIP == `10.255.0.12`, UDP `4789`, `I=1`, looks up `VNI 10010 -> BD 10`, strips Outer Eth/IP/UDP/VXLAN, looks up `MAC-B` in BD `10` -> `Eth1/5`, adds 802.1Q tag if trunk, computes new FCS, and delivers `SMAC=MAC-A`, `DMAC=MAC-B`, `TTL=64` to Host B.' }
    ],
    architectureDetails: [
      { term: 'Why Inner TTL Never Decrements in L2VNI Bridging', title: 'Why Inner TTL Never Decrements in L2VNI Bridging', detail: 'Even though the packet traversed two Leaf switches and one Spine router physically, from the tenant OS (`traceroute` / `ping`) perspective Host A and Host B are Layer 2 adjacent on the same broadcast domain. Only the **Outer IP TTL** decrements across the Spine; **Inner IP TTL** stays identical (`64 -> 64`).' },
      { term: 'Same-Leaf vPC Peer-to-Peer Optimization', title: 'Same-Leaf vPC Peer-to-Peer Optimization', detail: 'When Host A and Host B connect to the same **vPC pair** (Leaf 1A and Leaf 1B), traffic hashed onto Leaf 1A for a dual-homed Host B exits Leaf 1A directly via its own local vPC member port without crossing the vPC peer-link or encapsulating into VXLAN. Only if Host B is an orphan port exclusively on Leaf 1B does traffic cross the L2 vPC peer-link (still unencapsulated).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Verify that `MAC-B` is learned with the correct remote VTEP IP (`10.255.0.12`) in `show l2route evpn mac all` before assuming L2VNI unicast works; if `MAC-B` is unknown, the flow degrades into BUM flooding. Never enable local proxy-arp unintentionally on L2VNI SVIs unless microsegmentation specifically requires intercepting intra-VLAN traffic.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before modifying `vn-segment` or `l2` mac-learning parameters on an active L2VNI, snapshot `checkpoint pre-l2vni-flow` and verify baseline `show mac address-table vlan 10`. Roll back immediately via `rollback running-config checkpoint pre-l2vni-flow` if intra-subnet reachability drops.' }
    ],
    cliConfigs: [
      {
        title: 'Verify Same-VNI Local vs Remote MAC Forwarding State (Simulated evidence)',
        label: 'Verify Same-VNI Local vs Remote MAC Forwarding State (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3 Leaf-1) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Check local port vs NVE peer MAC entries for VLAN 10 (VNI 10010)
show mac address-table vlan 10
show l2route evpn mac evi 10
show system internal l2fm l2dbg macdb address 0050.5600.000b vlan 10
! Expected: local Host A on Eth1/1; remote Host B on nve1 (10.255.0.12)`
      },
      {
        title: 'Inspect L2VNI Adjacency & Hardware MAC Programming (Simulated evidence)',
        label: 'Inspect L2VNI Adjacency & Hardware MAC Programming (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3 Leaf-1) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve vni 10010 detail
show forwarding l2 mac-address 0050.5600.000b vlan 10
! Confirms unicast L2VNI encapsulation toward NVE peer 10.255.0.12 without L3 routing`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show mac address-table vlan 10` shows `MAC-A` on local `Eth1/1` (`dynamic`) and `MAC-B` pointing to `nve1(10.255.0.12)` (`static`/EVPN-learned). `show nve vni 10010 detail` confirms `Type: L2`, `State: Up`, and `BD: 10`.',
    comparisonTable: {
      title: 'Same-VNI Packet Walk: Local Leaf Switching vs Remote Leaf L2VNI Bridging',
      headers: ['Packet Field / Metric', 'Same VNI + Same Leaf (Local)', 'Same VNI + Remote Leaf (In-Transit -> Egress)'],
      rows: [
        ['VXLAN / UDP / Outer IP Added?', 'No (native L2 ASIC switching)', 'Yes (Outer Eth + IP + UDP 4789 + VNI 10010)'],
        ['Inner SMAC / DMAC', 'MAC-A -> MAC-B (unchanged)', 'MAC-A -> MAC-B (unchanged end-to-end)'],
        ['Inner IP TTL', '64 -> 64 (no decrement)', '64 -> 64 (no decrement)'],
        ['Outer IP TTL', 'N/A', '255 (Leaf-1) -> 254 (Spine-1) -> stripped (Leaf-2)'],
        ['802.1Q Tag Handling', 'Switched per local port mode', 'Stripped at Leaf-1; re-tagged if Leaf-2 port is trunk']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Host A on Leaf 1 can ping Host C on Leaf 1 (VLAN 10), but cannot ping Host B on Leaf 2 (VLAN 10)',
        causes: [
          'Host B MAC (`MAC-B`) is missing from Leaf 1 `show mac address-table vlan 10` (EVPN Type-2 route filtered or RT import mismatch).',
          'Underlay MTU or UDP `4789` blocking affects VXLAN-encapsulated remote flows while local switching never hits the underlay.'
        ],
        resolution: [
          'Check `show bgp l2vpn evpn route-type 2` and `show l2route evpn mac evi 10` on Leaf 1 for `MAC-B`.',
          'Verify `show nve peers` and run `ping <leaf2-vtep> source <leaf1-vtep> df-bit packet-size 1550`.'
        ]
      },
      {
        symptom: 'Symmetric ping works between Host A and Host B, yet `traceroute` confuses operators by showing zero intermediate hops',
        causes: [
          'Expected L2VNI bridging behavior: Spines decrement only Outer IP TTL, leaving Inner IP TTL unchanged.',
          'Operator assumed remote-leaf bridging behaves like L3 routing.'
        ],
        resolution: [
          'Confirm both hosts sit in the same subnet (`10.10.10.0/24`) and same `L2VNI 10010`.',
          'Explain that zero-hop TTL preservation is proof of pure Layer 2 VXLAN bridging; use `ping` / `show interface nve 1 counters` to verify overlay transit.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Field-by-Field L2VNI Packet Walk (Before / Transit / After)',
      objectives: ['Construct complete Before/In-Transit/After header tables for same-leaf and remote-leaf L2 flows', 'Verify EVPN Type-2 MAC programming in NX-OS'],
      steps: [
        'Host A (`10.10.10.11`, `0050.5600.000a`) on Leaf-1 (`Eth1/1`, `VLAN 10`) sends an ICMP Echo Request (`TTL=64`) to Host B (`10.10.10.12`, `0050.5600.000b`) on Leaf-2 (`Eth1/5`, `VLAN 10`). Write every header field at 4 checkpoints: (1) Host A TX, (2) Leaf-1 -> Spine-1, (3) Spine-1 -> Leaf-2, (4) Leaf-2 -> Host B.',
        'Mark which fields change at each checkpoint and which stay invariant.',
        'Compare `show mac address-table vlan 10` for Host C (local `Eth1/2`) vs Host B (`nve1 10.255.0.12`).'
      ]
    },
    interviewQA: [
      { q: 'Does VXLAN encapsulation happen when two servers in the same VLAN and same subnet communicate on the same Leaf switch?', a: 'B1-B2: No—the leaf switches the frame locally in hardware without ever encapsulating it into VXLAN. Senior Detail: When `MAC-A` and `MAC-B` both reside on local ports (or local vPC legs) of Leaf 1 in `VLAN 10`, the Cloud Scale ASIC resolves `DMAC=MAC-B` directly to the local egress interface in the Bridge Domain. NVE encapsulation is skipped completely.', difficulty: 'Foundation' },
      { q: 'What happens to the Inner Source MAC, Inner Destination MAC, and Inner IP TTL during remote-leaf L2VNI bridging?', a: 'B1-B2: All three remain completely unchanged from the source server to the destination server. Senior Detail: In L2VNI bridging, the Leaf-Spine-Leaf fabric acts as a virtual Ethernet wire. Leaf 1 strips the local 802.1Q tag, preserves `Inner SMAC=MAC-A`, `Inner DMAC=MAC-B`, and `Inner TTL=64`, and Spines only modify Outer Eth MACs and Outer IP TTL.', difficulty: 'Intermediate' },
      { q: 'How does Leaf 1 know which remote VTEP IP to place in `Outer DIP` for an intra-subnet unicast frame?', a: 'B1-B2: From its MAC address table, which BGP EVPN populated with the remote leaf’s VTEP IP. Senior Detail: Leaf 2 learns `MAC-B` locally and advertises an EVPN Route Type 2 (MAC/IP) containing `MAC-B`, the L2VNI, and BGP Next-Hop = Leaf 2 VTEP IP (`10.255.0.12`). Leaf 1 imports it into `L2RIB` (`l2route`) and programs `MAC-B -> nve1 (10.255.0.12)` in hardware.', difficulty: 'Senior' },
      { q: 'Why can two hosts in different vPC member racks appear to cross the vPC peer-link on rare occasions even though normal VXLAN flows go directly to the NVE uplink?', a: 'B1-B2: Only when the destination host is an orphan device connected to just one vPC switch rather than dual-homed to both. Senior Detail: If Host B is dual-homed, both vPC peers own a local leg and deliver directly. If Host B is a single-homed orphan on Leaf 1B, traffic arriving at Leaf 1A (local or decap) must traverse the vPC peer-link to reach Leaf 1B, or in L3VNI Symmetric IRB can be routed directly if peer-gateway/loopback routing is aligned.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7348 — VXLAN Bridging Behavior', url: REFS.rfc7348 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN BGP EVPN Guide', url: REFS.nxVxlanEvpn }
    ]
  });

  // =========================================================================
  // 8. evpn5d2b-dp-inter-vlan-flows
  // =========================================================================
  addTopic(cisco, CAT, SUB_DP, {
    id: 'evpn5d2b-dp-inter-vlan-flows',
    title: 'Packet Flow Walkthroughs: Local Anycast SVI IRB vs Remote Leaf Symmetric IRB (L3VNI)',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace exact MAC, VNI, and IP TTL transformations across both inter-VLAN routing paths: single-leaf Anycast Gateway SVI routing vs remote-leaf Symmetric IRB using L3VNI (explaining the double inner TTL decrement).',
    tags: ['Symmetric IRB', 'L3VNI', 'Anycast Gateway', 'RMAC', 'TTL Decrement', 'IRB'],
    overview: 'When Host A (`10.10.10.11/24`, `VLAN 10`, `L2VNI 10010`) communicates with Host D (`10.10.20.21/24`, `VLAN 20`, `L2VNI 10020`) in a **different subnet**, Host A ARPs for its default gateway and transmits the frame to the **Distributed Anycast Gateway MAC (`vMAC`)**. From there, the data plane diverges sharply depending on whether Host D sits on the **same Leaf** (pure local SVI routing) or a **remote Leaf** (Symmetric IRB via `L3VNI`).',
    keyConcepts: [
      { term: 'Scenario 1: Different VLANs + Same Leaf (Local Anycast SVI IRB)', detail: 'Host A (`VLAN 10`) -> Host D (`VLAN 20`) on Leaf 1. **Before**: `SMAC=MAC-A`, `DMAC=vMAC (0000.2222.3333)`, `SIP=10.10.10.11`, `DIP=10.10.20.21`, `TTL=64`. **Leaf-1 Pipeline**: `DMAC == vMAC` triggers lookup in tenant VRF `PROD` -> matches Host D `/32` (or connected `VLAN 20` ARP). **After**: `SMAC=vMAC`, `DMAC=MAC-D`, `TTL=63` (`-1`), `VLAN 20` egress. **Zero VXLAN encapsulation**.' },
      { term: 'Scenario 2: Different VLANs + Remote Leaf (Symmetric IRB) — Ingress Leaf 1', detail: 'Host A (`Leaf 1, VLAN 10`) -> Host D (`Leaf 2, VLAN 20`), Tenant VRF `PROD` (`L3VNI 50001`). **Before**: `SMAC=MAC-A`, `DMAC=vMAC`, `TTL=64`. Leaf 1 routes in VRF `PROD` toward Host D `/32` learned via EVPN Type-2 (`Next-Hop=10.255.0.12`, `RMAC=RMAC-L2`, `L3VNI=50001`). Leaf 1 **decrements Inner TTL (`64 -> 63`)**, rewrites **Inner SMAC=`RMAC-L1`**, **Inner DMAC=`RMAC-L2`**, and encapsulates with **L3VNI `50001`** (NOT `10010` or `10020`!).' },
      { term: 'Scenario 2: In-Transit Across Spine & Egress Leaf 2 (Symmetric IRB)', detail: '**In-Transit (Spine 1 TX)**: `Outer Eth: Spine1 -> Leaf2` | `Outer IP: 10.255.0.11 -> 10.255.0.12 (TTL 254)` | `UDP: sport=hash, dport=4789` | `VXLAN: I=1, VNI=50001 (L3VNI)` | `Inner Eth: RMAC-L1 -> RMAC-L2` | `Inner IP: 10.10.10.11 -> 10.10.20.21 (TTL 63)`. **Egress Leaf 2**: Decapsulates `VNI 50001` -> maps to VRF `PROD`, verifies `Inner DMAC == RMAC-L2`, looks up `10.10.20.21` in VRF `PROD` -> `SVI 20 / MAC-D`, **decrements Inner TTL again (`63 -> 62`)**, rewrites **Inner SMAC=`vMAC`**, **Inner DMAC=`MAC-D`**, and sends out `VLAN 20`!' },
      { term: 'Why Symmetric IRB Decrements Inner TTL Twice (64 -> 63 -> 62)', detail: 'In **Symmetric IRB** (Cisco NX-OS standard), routing happens **symmetrically at both leaves**: Ingress Leaf 1 routes from `VLAN 10 -> L3VNI 50001` (`TTL -1`), and Egress Leaf 2 routes from `L3VNI 50001 -> VLAN 20` (`TTL -1`). Thus `traceroute` sees **2 overlay hops** (Ingress Leaf SVI + Egress Leaf RMAC/SVI). Contrast with Asymmetric IRB (route once at ingress onto destination L2VNI `10020`, `TTL -1` only—which forces every leaf to hold every tenant VLAN/SVI!).' }
    ],
    architectureDetails: [
      { term: 'Same-Subnet vs Inter-Subnet Underlay VNI Selection', title: 'Same-Subnet vs Inter-Subnet Underlay VNI Selection', detail: 'Notice the crisp rule on Symmetric IRB fabrics: intra-subnet remote traffic ALWAYS travels inside the **L2VNI** (`10010` or `10020`), while inter-subnet remote traffic ALWAYS travels inside the tenant VRF\'s **L3VNI** (`50001`), even if Leaf 1 happens to have `VLAN 20` configured locally as well!' },
      { term: 'Distributed Anycast Gateway `vMAC` Requirement', title: 'Distributed Anycast Gateway `vMAC` Requirement', detail: 'All leaves hosting `SVI 10` and `SVI 20` share the exact same configured `fabric forwarding anycast-gateway-mac` (e.g., `0000.2222.3333`) and identical SVI IP (`10.10.10.1/24`). This guarantees VM vMotion between Leaf 1 and Leaf 2 needs zero ARP cache invalidation on the workload.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Every leaf participating in Symmetric IRB for VRF `PROD` MUST have the identical `L3VNI` (`vlan 901 / vn-segment 50001`, `vrf context PROD -> vni 50001`, `interface vlan 901 -> ip forward`, `interface nve1 -> member vni 50001 associate-vrf`). Missing `ip forward` on the L3VNI SVI or omitting `anycast-gateway-mac` silently breaks inter-subnet forwarding.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture `checkpoint pre-irb-change` before editing `fabric forwarding anycast-gateway-mac` or `vni <l3vni>` under a live tenant VRF. Changing `anycast-gateway-mac` disrupts every active tenant SVI on that switch; restore immediately via `rollback running-config checkpoint pre-irb-change` if gateway ARP/routing breaks.' },
          'Precondition & Risk: Verify consistent Router-MAC, L3VNI bindings, and >=9216B underlay MTU on both leaves before enabling inter-VLAN VXLAN traffic to prevent asymmetric blackholes.'
        ],
    cliConfigs: [
      {
        title: 'Nexus 9000 Symmetric IRB Configuration (Anycast GW + L3VNI) (Simulated evidence)',
        label: 'Nexus 9000 Symmetric IRB Configuration (Anycast GW + L3VNI) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
fabric forwarding anycast-gateway-mac 0000.2222.3333
!
vlan 901
  name TENANT_PROD_L3VNI
  vn-segment 50001
!
vrf context PROD
  vni 50001
  rd auto
  address-family ipv4 unicast
    route-target both auto evpn
!
interface vlan 901
  no shutdown
  vrf member PROD
  ip forward
!
interface vlan 10
  no shutdown
  vrf member PROD
  ip address 10.10.10.1/24
  fabric forwarding mode anycast-gateway`
      },
      {
        title: 'Verify L3VNI Routing, RMAC & Host /32 Adjacency in VRF (Simulated evidence)',
        label: 'Verify L3VNI Routing, RMAC & Host /32 Adjacency in VRF (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3 Leaf-1) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip route 10.10.20.21 vrf PROD
show forwarding ipv4 route 10.10.20.21 vrf PROD
show bgp l2vpn evpn route-type 2 | include 10.10.20.21
! Expected route next-hop: 10.255.0.12%default, encap VXLAN, VNI 50001, RMAC 00fe.c801.2222`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route 10.10.20.21 vrf PROD` shows `10.10.20.21/32` via `10.255.0.12%default`, `segid: 50001`, `tunnelid: 0xaff000c`, `encap: VXLAN`, and `show forwarding ipv4 route` confirms hardware programming with `RMAC` rewrite toward `nve1`.',
    comparisonTable: {
      title: 'Inter-VLAN Routing Flows: Local SVI vs Remote Symmetric IRB vs Asymmetric IRB',
      headers: ['Header / Behavior', 'Same Leaf Local SVI', 'Remote Leaf Symmetric IRB (NX-OS)', 'Asymmetric IRB (Contrast)'],
      rows: [
        ['VXLAN VNI Used', 'None (local VRF routing)', 'Tenant VRF L3VNI (50001)', 'Destination L2VNI (10020)'],
        ['Inner SMAC -> DMAC (Transit)', 'N/A (no transit)', 'Ingress RMAC -> Egress RMAC', 'vMAC -> Host D MAC'],
        ['Inner SMAC -> DMAC (Egress)', 'vMAC -> Host D MAC', 'vMAC -> Host D MAC', 'vMAC -> Host D MAC'],
        ['Total Inner IP TTL Drop', '1 (64 -> 63)', '2 (64 -> 63 -> 62)', '1 (64 -> 63)'],
        ['Leaf SVI Scale Requirement', 'Only local VLANs needed', 'Only locally attached VLANs + L3VNI', 'Must configure ALL VLANs/SVIs on ALL leaves']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Host A (`VLAN 10`) can reach Host C (`VLAN 20`) on the same Leaf, but cannot reach Host D (`VLAN 20`) on Leaf 2',
        causes: [
          'L3VNI SVI (`interface vlan 901`) is missing `ip forward`, shut down, or omitted from `vrf member PROD`.',
          'Host D `/32` EVPN Type-2 route is missing `L3VNI 50001` or `Router MAC` extended community because `advertise-pip` / `host-reachability protocol bgp` / RT auto import failed.'
        ],
        resolution: [
          'Verify `show ip interface vlan 901` (`protocol-up/link-up`, `ip forward` enabled) and `show nve vni 50001` (`State: Up, Type: L3`).',
          'Check `show ip route 10.10.20.21 vrf PROD` on Leaf 1; if absent, inspect `show bgp l2vpn evpn` for `segid: 50001` and `route-target` match.'
        ]
      },
      {
        symptom: 'Inter-VLAN traffic fails immediately after live VM vMotion from Leaf 1 to Leaf 2',
        causes: [
          'Leaf 2 has a mismatched `fabric forwarding anycast-gateway-mac` compared to Leaf 1, so the VM\'s cached gateway ARP entry (`vMAC`) no longer matches Leaf 2.',
          'Anycast SVI IP (`10.10.10.1/24`) is missing on Leaf 2 or lacks `fabric forwarding mode anycast-gateway`.'
        ],
        resolution: [
          'Run `show running-config | include anycast-gateway-mac` across all leaves and enforce identical global `vMAC`.',
          'Verify `show ip interface vlan 10` on Leaf 2 shows `Anycast Gateway` active.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Symmetric IRB L3VNI MAC & TTL Transformation Trace',
      objectives: ['Trace exact Inner/Outer MAC and Inner/Outer TTL values across a 2-hop Symmetric IRB flow', 'Verify `ip forward` and `segid 50001` route programming'],
      steps: [
        'Trace Host A (`10.10.10.11`, `MAC-A`, `TTL=64`) on Leaf-1 (`RMAC-1`) -> Host D (`10.10.20.21`, `MAC-D`) on Leaf-2 (`RMAC-2`) using `vMAC = 0000.2222.3333` and `L3VNI 50001`. List all MACs and both TTLs at: (a) Host A TX, (b) Leaf-1 -> Spine-1, (c) Spine-1 -> Leaf-2, (d) Leaf-2 -> Host D.',
        'Explain why `Inner TTL` reaches Host D at `62` while `Outer TTL` reached Leaf-2 at `254`.',
        'Verify on NX-OS CLI why `interface vlan 901` requires `ip forward` even though it has no IP address assigned.'
      ]
    },
    interviewQA: [
      { q: 'What is the main operational advantage of Symmetric IRB over Asymmetric IRB in a large Nexus 9000 Spine-Leaf fabric?', a: 'B1-B2: Symmetric IRB lets each leaf only configure the VLANs it actually hosts locally, instead of stretching every VLAN onto every switch. Senior Detail: Asymmetric IRB requires the ingress leaf to route directly into the destination L2VNI, meaning every leaf must instantiate every tenant VLAN, SVI, and ARP/MAC scale. Symmetric IRB routes via a single per-VRF `L3VNI` between leaves, isolating local VLANs/SVIs to only the racks where hosts reside.', difficulty: 'Foundation' },
      { q: 'Why does a packet routed across two Nexus leaves via Symmetric IRB have its Inner IP TTL decremented twice?', a: 'B1-B2: Because the packet is routed twice in the overlay—once by the ingress leaf and once by the egress leaf. Senior Detail: In Symmetric IRB, Leaf 1 performs an L3 VRF lookup from `VLAN 10 -> L3VNI 50001` (`TTL -1`) and rewrites inner MACs to `RMAC-L1 -> RMAC-L2`. Upon decapsulating `L3VNI 50001`, Leaf 2 performs a second L3 VRF lookup from `L3VNI 50001 -> VLAN 20` (`TTL -1`), delivering the packet with `TTL = original - 2`.', difficulty: 'Intermediate' },
      { q: 'What are the exact Inner Source MAC and Inner Destination MAC inside an L3VNI VXLAN packet crossing the Spine?', a: 'B1-B2: The Inner Source MAC is the ingress leaf’s Router MAC (RMAC) and the Inner Destination MAC is the egress leaf’s Router MAC. Senior Detail: Unlike L2VNI packets that carry host MACs inside VXLAN, L3VNI packets carry `Inner SMAC = Ingress VTEP RMAC` and `Inner DMAC = Egress VTEP RMAC` (learned via BGP EVPN extended communities). The host MACs are rewritten locally at the ingress SVI and again at the egress SVI.', difficulty: 'Senior' },
      { q: 'Why does `interface vlan 901` (the L3VNI SVI) require `ip forward` with no IP address on Cisco NX-OS?', a: 'B1-B2: It enables the SVI’s Layer 3 routing pipeline inside the VRF so the ASIC can route decapsulated L3VNI traffic without wasting a subnet IP. Senior Detail: In NX-OS, an SVI without an IP address normally remains L2-only and will not forward L3 packets. `ip forward` activates the Layer 3 VRF interface flags on the L3VNI SVI (`vlan 901`) in hardware so decapsulated `VNI 50001` frames enter the tenant VRF routing table.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7348 — VXLAN Encapsulation Specification', url: REFS.rfc7348 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN BGP EVPN Guide', url: REFS.nxVxlanEvpn },
      { label: 'RFC 8365 — EVPN Overlay & Symmetric IRB Architecture', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 9. evpn5d2b-dp-external-unknown-flows
  // =========================================================================
  addTopic(cisco, CAT, SUB_DP, {
    id: 'evpn5d2b-dp-external-unknown-flows',
    title: 'External Border Egress/Ingress & Unknown-MAC BUM vs Silent-Host ARP Gleaning Flows',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Examine how Border Leaves strip or apply VXLAN at external L3Out / firewall boundaries, how Unknown Unicast / Broadcast / Multicast (BUM) flows traverse Ingress Replication vs Underlay Multicast, and how silent hosts trigger data-plane ARP gleaning.',
    tags: ['Border Leaf', 'BUM Traffic', 'Ingress Replication', 'Multicast Underlay', 'ARP Gleaning', 'Silent Host'],
    overview: 'Not every packet in a VXLAN fabric travels cleanly from one known Compute Leaf host to another. Data center engineers must master three edge data-plane behaviors: **External Border Leaf egress/ingress** (bridging the VXLAN overlay to non-VXLAN WAN routers or firewalls), **BUM replication** for unknown destination MACs and broadcasts (`ARP`, `DHCP`, `mDNS`), and **ARP gleaning** when a Border or Compute Leaf receives routed traffic for a **silent host** whose IP is covered by a subnet route but absent from the host `/32` table.',
    keyConcepts: [
      { term: 'External Border Leaf Egress & Ingress Flows', detail: 'On **Egress** (Compute Leaf -> WAN/Firewall): Compute Leaf routes tenant packet into **L3VNI `50001`** toward Border Leaf VTEP (`10.255.0.21`) based on EVPN **Route Type 5** (`0.0.0.0/0` or external prefix). Border Leaf decapsulates VXLAN `50001`, verifies `RMAC`, looks up external DIP in VRF `PROD`, decrements TTL (`-1`), and transmits a **standard unencapsulated Ethernet/802.1Q packet** over VRF-Lite/L3Out eBGP. On **Ingress** (WAN -> Compute Leaf): Border Leaf receives plain IP packet on L3Out subinterface -> VRF `PROD` lookup matches Host A `/32` (RT-2) or `/24` (RT-5) -> decrements TTL (`-1`), rewrites Inner SMAC/DMAC to `RMAC-Border -> RMAC-Leaf1`, and encapsulates into `L3VNI 50001`.' },
      { term: 'Unknown Destination MAC & BUM: Multicast vs Ingress Replication', detail: 'When Leaf 1 receives an intra-subnet frame for an unknown MAC (`DMAC` not in BD) or broadcast (`ffff.ffff.ffff`), it must replicate across every VTEP participating in `L2VNI 10010`: **1) Underlay Multicast**: Leaf 1 encapsulates **once** with `Outer DIP = 239.1.1.10` and `Outer DMAC = 01:00:5e:01:01:0a`; Spine PIM routers replicate copies down the MDT tree. **2) Ingress Replication (Head-End Replication)**: Leaf 1\'s ASIC loops and creates **N unicast VXLAN copies** (`Outer DIP = 10.255.0.12`, `.13`, `.14`...) directly at the ingress leaf.' },
      { term: 'ARP Suppression (`suppress-arp`) vs Unknown-MAC Flooding', detail: 'With `suppress-arp` enabled on `member vni 10010`, Leaf 1 intercepts local host ARP Requests (`Who has 10.10.10.12?`), checks its local **L2RIB/ARP cache** populated by EVPN Type-2 MAC-IP routes, and answers locally with an **ARP Reply**—eliminating cross-fabric BUM flooding. If the target IP is unknown in the EVPN table, Leaf 1 falls back to flooding the ARP Request over the L2VNI BUM path.' },
      { term: 'Silent-Host Data-Plane ARP Gleaning', detail: 'Suppose Host Z (`10.10.10.99/24`) never transmits traffic (passive backup/IPMI/standby NIC), so no leaf has an EVPN Type-2 `/32` route for it. External traffic arrives at the Border Leaf destined to `10.10.10.99`, matching the `10.10.10.0/24` **EVPN Type-5** summary route pointing to a Leaf hosting `VLAN 10` (or Border itself if SVI 10 is present). When the leaf with `SVI 10` routes to `10.10.10.99` and hits an **adjacency/ARP miss**, the ASIC punts the packet to CPU (`ARP gleaning`), which generates a broadcast **ARP Request** across `L2VNI 10010` (`BUM`) to wake Host Z, learn its MAC/IP, and populate `/32` EVPN Type-2.' }
    ],
    architectureDetails: [
      { term: 'Border Leaf Placement vs Compute Leaf ARP Gleaning', title: 'Border Leaf Placement vs Compute Leaf ARP Gleaning', detail: 'For external-to-silent-host reachability to work cleanly, either the Border Leaf carries the tenant L2VNI + Anycast SVI (so it can glean ARP directly over the L2VNI BUM domain) OR compute leaves advertise the `/24` Type-5 subnet route so external traffic lands on a Compute Leaf SVI that triggers ARP gleaning.' },
      { term: 'Ingress Replication (IR) Scale Ceiling vs Multicast Underlay', title: 'Ingress Replication (IR) Scale Ceiling vs Multicast Underlay', detail: 'Ingress Replication requires zero PIM/RP in the underlay, making operations simpler, but forces the ingress Leaf ASIC to multiply BUM bandwidth by `(N - 1)` VTEPs (costly for noisy broadcast apps or 100+ leaves). Underlay PIM ASM/BiDir offloads replication onto Spines (`1` copy out of Leaf).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never enable `suppress-arp` on a VNI unless `host-reachability protocol bgp` and `ip arp gratuitous` / local SVI ARP inspection are active across all leaves on that VNI—otherwise half-configured leaves may silently swallow or drop ARP requests. Additionally, unthrottled silent-host scanning (port sweeps against unused `/24` IPs) can flood the NX-OS CPU CoPP `arp` / `glean` queue unless CoPP rate-limiting is preserved.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Snapshot `checkpoint pre-border-bum` before switching a VNI between `mcast-group` and `ingress-replication protocol bgp` or modifying Border Leaf Type-5 advertisements. Switching replication mode on one leaf without all peers matching drops BUM/ARP; roll back via `rollback running-config checkpoint pre-border-bum`.' }
    ],
    cliConfigs: [
      {
        title: 'BUM Replication Modes (Multicast vs Ingress Replication) & ARP Suppression (Simulated evidence)',
        label: 'BUM Replication Modes (Multicast vs Ingress Replication) & ARP Suppression (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface nve1
  member vni 10010
    mcast-group 239.1.1.10
    suppress-arp
  member vni 10020
    ingress-replication protocol bgp
    suppress-arp
!
! Verify BUM replication peers, multicast groups & ARP suppression cache
show nve vni 10010 detail
show ip arp suppression-cache detail`
      },
      {
        title: 'Border Leaf L3Out VRF-Lite & Silent-Host ARP Glean Verification (Simulated evidence)',
        label: 'Border Leaf L3Out VRF-Lite & Silent-Host ARP Glean Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Border Leaf) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! External VRF-Lite handoff (plain IPv4/802.1Q, zero VXLAN outside fabric)
interface Ethernet1/1.100
  encapsulation dot1q 100
  vrf member PROD
  ip address 198.51.100.1/30
!
! Verify CoPP glean rate-limits & ARP suppression/glean statistics
show policy-map interface control-plane | include -A 4 "glean|arp"
show bgp l2vpn evpn route-type 5 vrf PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve vni 10010 detail` confirms `Mcast-group: 239.1.1.10`, `ARP-Suppression: Enabled`, and `show ip arp suppression-cache detail` lists learned remote `/32` IP-to-MAC bindings (`10.10.10.12 -> 0050.5600.000b`) answered locally without BUM flooding. On the Border Leaf, `show bgp l2vpn evpn route-type 5` displays external `0.0.0.0/0` and `/24` fabric prefixes.',
    comparisonTable: {
      title: 'Unknown-MAC BUM Replication: Underlay Multicast vs Ingress Replication',
      headers: ['Dimension', 'Underlay Multicast (`mcast-group`)', 'Ingress Replication (`ingress-replication`)'],
      rows: [
        ['Packets Sent by Ingress Leaf', '1 multicast VXLAN copy (`Outer DIP = 239.x.x.x`)', 'N-1 unicast VXLAN copies (head-end loop)'],
        ['Outer DMAC on Leaf Uplink', '01:00:5e:xx:xx:xx (multicast MAC)', 'Spine next-hop unicast MAC'],
        ['Underlay Protocol Requirement', 'PIM Sparse/BiDir + Anycast RP on Spines', 'Pure Unicast L3 routing only (no PIM)'],
        ['Fabric Scale Profile', 'Best for large fabrics (50–200+ leaves) / heavy BUM', 'Best for small/medium fabrics or strict ARP suppression'],
        ['Failure Blast Radius', 'PIM/RP state issues break ARP/BUM across VNIs', 'Per-peer EVPN Type-3 failure drops BUM to specific leaf']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Silent host (`10.10.10.99`) is unreachable from external WAN via Border Leaf until someone manually pings it from inside VLAN 10',
        causes: [
          'Border Leaf lacks `VLAN 10` / `SVI 10` locally and only learns `/32` EVPN Type-2 routes; no leaf in the fabric advertised the `10.10.10.0/24` Type-5 summary prefix, so Border Leaf drops packets to `10.10.10.99` with no route.',
          'CoPP `copp-class-glean` aggressively drops glean packets during a burst.'
        ],
        resolution: [
          'Ensure compute leaves advertise connected `/24` subnets into EVPN Type-5 (or stretch `L2VNI 10010` + `SVI 10` to the Border Leaf) so traffic reaches an SVI capable of ARP gleaning.',
          'Check `show policy-map interface control-plane` for `glean` drops and verify `arp` broadcast reaches the target access port.'
        ]
      },
      {
        symptom: 'ARP requests never reach remote leaves after migrating a VNI from `ingress-replication` to `mcast-group 239.1.1.10`',
        causes: [
          'Spine or Leaf underlay interfaces are missing `ip pim sparse-mode`, or RP (`ip pim rp-address`) is unreachable.',
          'One leaf still runs `ingress-replication` while others switched to `mcast-group`, splitting the BUM domain.'
        ],
        resolution: [
          'Verify `show ip pim neighbor`, `show ip pim rp`, and `show ip mroute 239.1.1.10` across leaves and Spines.',
          'Confirm every VTEP hosting `VNI 10010` uses the exact same `mcast-group 239.1.1.10`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Border Leaf Data Plane & Silent-Host ARP Gleaning Walkthrough',
      objectives: ['Contrast Border Leaf VXLAN-to-L3Out decap/encap against Compute Leaf traffic', 'Diagnose why missing Type-5 subnet advertisements break silent hosts'],
      steps: [
        'Trace a packet from an external WAN router (`203.0.113.2`) entering Border Leaf `Eth1/1.100` (`VRF PROD`) destined to a silent server (`10.10.10.99`) on Compute Leaf-3 (`VLAN 10`). Show the exact VXLAN headers from Border -> Leaf-3, the ARP glean broadcast on `VNI 10010`, and the resulting Type-2 `/32` update.',
        'Compare the Outer DIP and Outer DMAC of a BUM frame on `VNI 10010` when using `mcast-group 239.1.1.10` vs `ingress-replication protocol bgp`.',
        'Verify ARP suppression behavior with `show ip arp suppression-cache detail`.'
      ]
    },
    interviewQA: [
      { q: 'Does VXLAN encapsulation continue past the Border Leaf onto an external firewall or WAN router over a standard L3Out?', a: 'B1-B2: No—the Border Leaf strips VXLAN off outgoing traffic and sends standard IP/802.1Q packets to the firewall or WAN. Senior Detail: Border Leaves bridge the VXLAN EVPN fabric to non-VXLAN external networks via VRF-Lite subinterfaces or eBGP L3Out links. Outbound L3VNI frames are decapsulated at the Border Leaf, routed in the tenant VRF, and transmitted as plain IPv4/IPv6 frames; inbound return traffic is encapsulated into L3VNI toward the target compute leaf.', difficulty: 'Foundation' },
      { q: 'What is the data-plane difference between Underlay Multicast and Ingress Replication for unknown-MAC or broadcast traffic?', a: 'B1-B2: Multicast sends one copy from the ingress leaf and lets the Spines replicate it, while Ingress Replication makes the leaf send separate unicast copies to every remote VTEP. Senior Detail: Underlay multicast (`Outer DIP = 239.x.x.x`, `Outer DMAC = 01:00:5e:...`) minimizes ingress leaf uplink bandwidth at scale but requires PIM/RP in the underlay. Ingress Replication eliminates PIM complexity by looping at the ingress ASIC to emit `N-1` unicast VXLAN packets (`Outer DIP = each peer VTEP`).', difficulty: 'Intermediate' },
      { q: 'How does `suppress-arp` change the data plane when a host ARPs for a remote VM in the same L2VNI?', a: 'B1-B2: The local leaf answers the ARP request itself using its EVPN cache instead of flooding the request across the fabric. Senior Detail: When `suppress-arp` is enabled, the ingress leaf traps the broadcast ARP Request to CPU/local ARP suppression table, matches the target IP against its EVPN Type-2 `MAC-IP` cache, and immediately synthesizes a unicast ARP Reply back to the host—converting noisy BUM flooding into local control-plane hits.', difficulty: 'Senior' },
      { q: 'Why can a silent host break external inbound connectivity in EVPN-VXLAN, and how does data-plane ARP gleaning recover it?', a: 'B1-B2: A silent host never sends packets, so no leaf learns its `/32` host route; traffic must follow a `/24` subnet route to an SVI that ARPs to wake it up. Senior Detail: Without an EVPN Type-2 `/32` route, external packets arriving at the Border Leaf match a `/24` EVPN Type-5 route (`redistribute direct` on compute leaves or local SVI). When the target leaf routes the packet and hits an ARP adjacency miss, the ASIC punts to CPU (`glean`), triggering a BUM ARP Request over the L2VNI; once the silent host replies, EVPN advertises its `/32` route.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7348 — VXLAN BUM & Broadcast Handling', url: REFS.rfc7348 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN BGP EVPN Guide', url: REFS.nxVxlanEvpn },
      { label: 'RFC 8365 — EVPN ARP/ND Suppression & BUM Handling', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 10. evpn5d2b-dp-wireshark-captures
  // =========================================================================
  addTopic(cisco, CAT, SUB_DP, {
    id: 'evpn5d2b-dp-wireshark-captures',
    title: 'Annotated Synthetic Wireshark VXLAN Dissections: Decoding L2VNI Type-2 vs L3VNI IRB Captures',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Practice reading real-world Wireshark VXLAN packet trees and hex offsets using annotated synthetic captures (`Simulated evidence`) to immediately distinguish L2VNI bridged frames from L3VNI Symmetric IRB routed frames, spot RMACs, and detect bad flags or MTU truncation.',
    tags: ['Wireshark', 'Packet Dissection', 'PCAP', 'L2VNI vs L3VNI', 'Hex Decoding', 'Simulated evidence'],
    overview: 'When an EVPN-VXLAN fabric misbehaves, packet captures taken on a Spine SPAN port or VTEP uplink reveal ground truth in milliseconds—if you know how to read the double-stacked Ethernet/IP headers. Using annotated **synthetic Wireshark dissections (`Simulated evidence`)**, you can tell at a glance whether a packet is **L2VNI bridged** or **L3VNI Symmetric IRB routed**, verify the `0x08` I-flag, confirm UDP `4789` entropy, and spot subtle RMAC or inner TTL bugs.',
    keyConcepts: [
      { term: 'Visual Signature #1: L2VNI Bridged Frame in Wireshark', detail: 'Look at two layers simultaneously: **1) VXLAN Header**: `Flags: 0x0800 (VNI Flag: True)`, `VNI: 10010` (matches an L2 segment). **2) Inner Ethernet II**: `Source` and `Destination` are **tenant host MACs** (`00:50:56:00:00:0a -> 00:50:56:00:00:0b`), and `Inner IP SIP/DIP` belong to the **same subnet** (`10.10.10.11 -> 10.10.10.12`) with `Inner TTL = 64` (un-decremented!).' },
      { term: 'Visual Signature #2: L3VNI Symmetric IRB Frame in Wireshark', detail: 'Look at the unmistakable fingerprint: **1) VXLAN Header**: `Flags: 0x0800`, `VNI: 50001` (matches a tenant VRF L3VNI). **2) Inner Ethernet II**: `Source` and `Destination` are **VTEP Router MACs (RMACs)** (`00:fe:c8:01:11:11 -> 00:fe:c8:01:22:22`), NOT host MACs and NOT the Anycast `vMAC`! **3) Inner IP**: `SIP/DIP` are in **different subnets** (`10.10.10.11 -> 10.10.20.21`) and `Inner TTL` is already `63` (`-1` from ingress leaf routing).' },
      { term: 'Hex Offset Quick-Decode (No GUI Needed)', detail: 'In raw hex starting at Outer Ethernet byte `0`: `[0..13]` Outer Eth (14B, EtherType `08 00` at bytes 12–13); `[14..33]` Outer IPv4 (20B, Proto `11` = `17` UDP at byte 23); `[34..41]` Outer UDP (8B, `dport` `12 b5` = `4789` at bytes 36–37, `csum` `00 00` at bytes 40–41); `[42..49]` VXLAN (8B, `08 00 00 00` + 3B VNI + `00`); `[50..63]` Inner Eth (14B); `[64+]` Inner IP!' },
      { term: 'What Wireshark Dissector Flags as Warnings', detail: 'Common anomalies visible in a capture: `VXLAN Flags: 0x00` (missing `I` bit—ASIC drops!), `Outer IP Flags: Don\'t fragment (0x02)` paired with `More fragments` (illegal outer fragmentation!), `UDP dport != 4789` (Wireshark won\'t even auto-decode VXLAN unless `Decode As -> VXLAN` is forced!), or `Outer IP Length` capped at `1500` while Inner TCP `Seq` stalls.' }
    ],
    architectureDetails: [
      { term: 'SPAN / ERSPAN Capture Point Selection', title: 'SPAN / ERSPAN Capture Point Selection', detail: 'Capturing on a **Spine transit port** or **Leaf uplink** shows the full encapsulated packet (`Outer Eth + Outer IP + UDP + VXLAN + Inner Eth + Inner IP`). Note that hardware SPAN on Nexus 9000 replicates wire packets transparently, whereas `ethanalyzer` only sees traffic punted to the NX-OS CPU.' },
      { term: 'Decoding Non-Standard Ports (`8472`) in Wireshark/tshark', title: 'Decoding Non-Standard Ports (`8472`) in Wireshark/tshark', detail: 'Wireshark\'s built-in VXLAN dissector automatically hooks UDP port `4789`. When troubleshooting legacy hypervisors on UDP `8472`, pass `-d udp.port==8472,vxlan` in `tshark` or use *Analyze -> Decode As* in Wireshark GUI so the inner Ethernet frame is parsed.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never configure an unrestricted high-rate ERSPAN session or CPU capture across saturated 100G/400G uplinks without rate/ACL filtering—unfiltered ERSPAN can congest management/destination ports, and unthrottled CPU captures risk CoPP drops. Always apply a tight capture ACL (`udp port 4789` + specific VTEP IPs).' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Remove temporary `monitor session` SPAN/ERSPAN sessions immediately after capturing the required PCAP (`no monitor session 1`), and verify `show monitor session all` reports zero active sessions left behind.' }
    ],
    cliConfigs: [
      {
        title: 'Synthetic Wireshark Dissection: L2VNI Type-2 Bridged Frame (Simulated evidence)',
        label: 'Synthetic Wireshark Dissection: L2VNI Type-2 Bridged Frame (Simulated evidence)',
        platform: 'Synthetic Wireshark / tshark Output (VNI 10010) — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0 — Synthetic Capture: L2VNI 10010 Unicast
Frame 1: 162 bytes on wire (1296 bits), 162 bytes captured
Ethernet II, Src: 00:00:99:99:00:02 (Spine1), Dst: 00:00:22:22:00:01 (Leaf2)
Internet Protocol Version 4, Src: 10.255.0.11, Dst: 10.255.0.12
    Protocol: UDP (17), Flags: 0x02 (Don't Fragment), Time to Live: 254
User Datagram Protocol, Src Port: 53412, Dst Port: 4789
    Length: 128, Checksum: 0x0000 (unverified)
Virtual eXtensible Local Area Network
    Flags: 0x0800, VXLAN Network ID (VNI): 10010 (0x00271a)
Ethernet II, Src: 00:50:56:00:00:0a (Host-A), Dst: 00:50:56:00:00:0b (Host-B)
Internet Protocol Version 4, Src: 10.10.10.11, Dst: 10.10.10.12
    Time to Live: 64, Protocol: ICMP (1)`
      },
      {
        title: 'Synthetic Wireshark Dissection: L3VNI Symmetric IRB Routed Frame (Simulated evidence)',
        label: 'Synthetic Wireshark Dissection: L3VNI Symmetric IRB Routed Frame (Simulated evidence)',
        platform: 'Synthetic Wireshark / tshark Output (VNI 50001) — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0 — Synthetic Capture: L3VNI 50001 Symmetric IRB
Frame 2: 162 bytes on wire (1296 bits), 162 bytes captured
Ethernet II, Src: 00:00:99:99:00:02 (Spine1), Dst: 00:00:22:22:00:01 (Leaf2)
Internet Protocol Version 4, Src: 10.255.0.11, Dst: 10.255.0.12
    Protocol: UDP (17), Flags: 0x02 (Don't Fragment), Time to Live: 254
User Datagram Protocol, Src Port: 61844, Dst Port: 4789
    Length: 128, Checksum: 0x0000 (unverified)
Virtual eXtensible Local Area Network
    Flags: 0x0800, VXLAN Network ID (VNI): 50001 (0x00c351)
Ethernet II, Src: 00:fe:c8:01:11:11 (Leaf1-RMAC), Dst: 00:fe:c8:01:22:22 (Leaf2-RMAC)
Internet Protocol Version 4, Src: 10.10.10.11, Dst: 10.10.20.21
    Time to Live: 63, Protocol: ICMP (1)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Comparing Frame 1 (`VNI 10010`, Inner MACs `Host-A -> Host-B`, Inner `TTL=64`, same subnet) against Frame 2 (`VNI 50001`, Inner MACs `Leaf1-RMAC -> Leaf2-RMAC`, Inner `TTL=63`, different subnets) confirms exact data-plane differentiation between L2VNI bridging and L3VNI Symmetric IRB.',
    comparisonTable: {
      title: 'Wireshark Visual Forensic Checklist: Frame 1 (L2VNI) vs Frame 2 (L3VNI)',
      headers: ['Wireshark Field', 'Frame 1: L2VNI Type-2 Bridged', 'Frame 2: L3VNI Symmetric IRB'],
      rows: [
        ['Outer TTL (after 1 Spine hop)', '254', '254'],
        ['VXLAN Flags / VNI', '0x0800 / VNI 10010 (L2VNI)', '0x0800 / VNI 50001 (L3VNI)'],
        ['Inner Ethernet Src -> Dst', 'Host-A MAC -> Host-B MAC', 'Leaf1-RMAC -> Leaf2-RMAC'],
        ['Inner IP Subnets', 'Same subnet (10.10.10.11 -> 10.10.10.12)', 'Different subnets (10.10.10.11 -> 10.10.20.21)'],
        ['Inner IP TTL in Transit', '64 (un-decremented)', '63 (already decremented by Leaf-1)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Wireshark shows UDP destination port `8472` with opaque `Data (114 bytes)` instead of decoding VXLAN and Inner Ethernet',
        causes: [
          'Legacy VTEP sends VXLAN on UDP `8472` instead of IANA standard `4789`.',
          'Wireshark default heuristic only maps `4789` to the `vxlan` dissector.'
        ],
        resolution: [
          'In Wireshark GUI, right-click the UDP `8472` packet -> `Decode As...` -> set UDP Port `8472` to `VXLAN` (or run `tshark -d udp.port==8472,vxlan`).',
          'Verify byte 0 of the decoded payload is `0x08` and reconfigure the sending VTEP to `dstport 4789` if targeting NX-OS.'
        ]
      },
      {
        symptom: 'Captured L3VNI packet shows `Inner Eth Dst` set to `00:00:22:22:33:33` (Anycast `vMAC`) instead of `Leaf2-RMAC`, and Leaf 2 drops it',
        causes: [
          'Ingress VTEP failed to resolve the remote VTEP RMAC from EVPN Type-2/Type-5 and mistakenly bridged or leaked the local `vMAC` into an L3VNI.',
          'Control-plane BGP EVPN `Router MAC` extended community is missing or stripped by a misconfigured route-map.'
        ],
        resolution: [
          'Inspect `show bgp l2vpn evpn` for the route’s `Router MAC` extended community (`extcomm`) and check inbound/outbound route-maps on Spines/RRs (`send-community extended`).',
          'Confirm `show nve peers detail` on Leaf 1 displays Leaf 2’s real RMAC.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Raw Hex & Wireshark VXLAN Packet Decoding Exercise',
      objectives: ['Decode raw VXLAN hex bytes into Outer Eth, Outer IP, UDP, VXLAN, and Inner Eth fields', 'Spot L2VNI vs L3VNI and protocol errors from packet captures'],
      steps: [
        'Given the 8-byte VXLAN hex sequence `08 00 00 00 00 c3 51 00` followed by `00 fe c8 01 22 22 00 fe c8 01 11 11 08 00`: decode (a) the I-flag, (b) the decimal VNI, (c) whether this is L2VNI or L3VNI if `00fe.c801.2222` is Leaf-2’s RMAC, and (d) the Inner EtherType.',
        'Explain why `Frame 1` and `Frame 2` above both report `Outer TTL: 254` while `Inner TTL` is `64` in Frame 1 and `63` in Frame 2.',
        'Write the `tshark` display filter to isolate only VXLAN packets belonging to `VNI 50001` whose inner IP destination is `10.10.20.21` (`vxlan.vni == 50001 && ip.dst == 10.10.20.21`, noting Wireshark applies inner fields cleanly).'
      ]
    },
    interviewQA: [
      { q: 'Looking at a Wireshark capture of a VXLAN packet on a Spine port, what is the fastest way to tell if it is L2VNI bridged or L3VNI Symmetric IRB routed?', a: 'B1-B2: Check the VNI value and the Inner Ethernet MAC addresses—L2VNI shows real host MACs, while L3VNI shows leaf Router MACs (RMACs). Senior Detail: In an L2VNI capture, the VNI matches a Layer 2 segment, `Inner SMAC/DMAC` belong to the end hosts, `Inner IP` src/dst share a subnet, and `Inner TTL` is untouched (`64`). In an L3VNI Symmetric IRB capture, the VNI matches the VRF L3VNI, `Inner SMAC/DMAC` are `Ingress RMAC -> Egress RMAC`, and `Inner TTL` has already decremented by 1 (`63`).', difficulty: 'Foundation' },
      { q: 'In a Wireshark VXLAN dissection, why is the Outer UDP Checksum almost always `0x0000` on IPv4 underlays?', a: 'B1-B2: Because RFC 7348 allows skipping the outer UDP checksum in IPv4 to avoid slowing down hardware switches. Senior Detail: Computing an outer UDP checksum over the entire inner Ethernet frame requires buffering and extra ASIC passes while duplicating protection already provided by the outer Ethernet FCS and inner frame checksums. Seeing `0x0000 (unverified)` on IPv4 VXLAN is completely normal.', difficulty: 'Intermediate' },
      { q: 'Suppose a Wireshark capture at Spine-1 shows `Outer TTL = 254` and `Inner TTL = 63` for an L3VNI packet; what will the Inner TTL be when the packet finally arrives at Host D?', a: 'B1-B2: `62`, because the egress leaf will decrement the Inner TTL one more time when routing out of the L3VNI. Senior Detail: Spine-1 already decremented `Outer TTL` (`255 -> 254`), while Leaf-1 decremented `Inner TTL` (`64 -> 63`) during ingress L3VNI encapsulation. When Leaf-2 decapsulates the L3VNI and performs its VRF lookup onto Host D’s VLAN, Leaf-2 decrements `Inner TTL` again (`63 -> 62`).', difficulty: 'Senior' },
      { q: 'What capture artifact immediately proves a VXLAN packet is being sent by a broken software VTEP or mismatched hypervisor rather than a Nexus 9000?', a: 'B1-B2: Non-4789 destination ports (like `8472`), a missing `0x08` I-flag (`Flags: 0x0000`), or GPE/GPO bits set in the VXLAN header. Senior Detail: Cloud Scale ASICs transmit compliant RFC 7348 headers (`dport 4789`, `Flags: 0x0800`, `24B/8B` reserved bits zeroed) with `DF=1` (`0x02`) and varied `49152–65535` UDP source ports. A capture showing `Flags: 0x0000`, `dport 8472`, or outer IP fragmentation flags (`MF=1` / frag offset > 0) points directly to a misconfigured host VTEP or transit router violation.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7348 — VXLAN Wire Format Reference', url: REFS.rfc7348 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN BGP EVPN Guide', url: REFS.nxVxlanEvpn },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management & Ethanalyzer Guide', url: REFS.nxEthanalyzer }
    ]
  });

  // =========================================================================
  // 11. evpn5d2b-dp-df-pmtud-blackholes
  // =========================================================================
  addTopic(cisco, CAT, SUB_DP, {
    id: 'evpn5d2b-dp-df-pmtud-blackholes',
    title: 'Outer DF Bit, RFC 7348 Non-Fragmentation Rule & PMTUD / TCP MSS Blackholes',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose silent large-packet blackholes caused by RFC 7348 "MUST NOT fragment VXLAN" rules, Outer DF=1 behavior, VTEP-to-tenant ICMP Fragmentation Needed blindness, and when to deploy TCP MSS clamping vs underlay jumbo MTU.',
    tags: ['DF Bit', 'PMTUD', 'TCP MSS', 'Blackhole', 'Fragmentation', 'RFC 7348'],
    overview: 'One of the most insidious data center outages occurs when `ping` works, BGP and EVPN are 100% `Up`, SSH prompts appear—and then **TLS handshakes, SMB file copies, or database replications silently hang**. Almost always, the root cause is an **encapsulation MTU blackhole** amplified by RFC 7348\'s strict non-fragmentation rule and broken **Path MTU Discovery (PMTUD)** across the VTEP boundary.',
    keyConcepts: [
      { term: 'RFC 7348 Rule: VTEPs & Routers MUST NOT Fragment VXLAN', detail: 'RFC 7348 Section 4.3 explicitly mandates that **VTEPs MUST NOT fragment VXLAN-encapsulated packets**, and transit routers MUST drop VXLAN packets exceeding outgoing link MTU (since outer IPv4 VXLAN sets **`DF=1` (`0x02`)** by default on NX-OS, and IPv6 routers never fragment in transit anyway). Why? Reassembling millions of fragmented UDP/VXLAN packets in hardware ASICs would overwhelm buffers and break inner-flow performance.' },
      { term: 'Why PMTUD Fails Across the VTEP Boundary (ICMP Blindness)', detail: 'Suppose Host A sends a `1500B` TCP segment (`Inner DF=1`). Leaf 1 encapsulates it into a `1550B` Outer IPv4 packet (`Outer DF=1`). An intermediate WAN router with `MTU 1500` drops the `1550B` packet and sends **ICMP Type 3 Code 4 (Fragmentation Needed)** back to **Outer SIP = Leaf 1 VTEP (`10.255.0.11`)**—NOT Host A! Even if an ACL doesn\'t block that ICMP, Leaf 1 often lacks the hardware state or truncated inner payload to translate that outer ICMP error into an inner ICMP Type 3 Code 4 directed back to Host A (`10.10.10.11`). Host A keeps retransmitting `1500B` segments into a **silent blackhole**!' },
      { term: 'Outer DF Bit Behavior: Copy vs Always-Set (`df-bit`)', detail: 'On Cisco Nexus 9000 Cloud Scale ASICs, VXLAN sets `Outer DF=1` by default (preventing silent fragmentation). Even if an inner host cleared `Inner DF=0` (e.g., UDP/GRE), the VTEP still should not fragment the outer VXLAN packet per RFC 7348.' },
      { term: 'TCP MSS Clamping (`ip tcp adjust-mss`) vs End-to-End Jumbo MTU', detail: '**Best Solution**: Guarantee underlay IP MTU >= `Tenant_Max_IP_MTU + Encap_Overhead` (`mtu 9216` in DC; `>= 1600` across DCI) so `1500B` or `9000B` frames never trigger outer drops. **Fallback Mitigation (Constrained WAN)**: When a DCI/WAN circuit is hard-capped at `1500B` IP MTU and cannot be raised, configure **`ip tcp adjust-mss 1360`** (or `1410` for IPv4 `1500 - 50 - 40 = 1410B`, conservatively `1360B` if IPsec/802.1Q might stack) on Border SVIs/L3Outs so TCP SYN/SYN-ACK negotiates smaller segments—remembering that **TCP MSS clamping never fixes large UDP packets** (e.g., NFS over UDP, QUIC, IPsec, DNSSEC).' }
    ],
    architectureDetails: [
      { term: 'Diagnosing the Classic "Small Pings Pass, Large Transfers Hang" Symptom', title: 'Diagnosing the Classic "Small Pings Pass, Large Transfers Hang" Symptom', detail: 'Standard `ping` uses `64B`–`100B` payloads (`~150B` encapsulated), sailing effortlessly through a `1500B` link. TCP `SYN` (`60B`) and SSH login banner also pass. The instant a `1500B` TLS server certificate or HTTP response enters VXLAN (`1550B+`), it hits the `1500B` bottleneck and vanishes silently because PMTUD fails across the VTEP.' },
      { term: 'QUIC / UDP / Storage Traffic Vulnerability', title: 'QUIC / UDP / Storage Traffic Vulnerability', detail: 'Modern applications using **HTTP/3 (QUIC)**, WireGuard/IPsec, or UDP-based telemetry bypass TCP MSS clamping completely. Only end-to-end underlay MTU headroom (`>= 1600B` for 1500B tenants, `9216B` for DC jumbo) solves UDP/QUIC MTU blackholes cleanly.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never deploy `ip tcp adjust-mss` as a lazy permanent substitute for fixing a `1500B` Spine-Leaf underlay port inside a data center—it masks broken underlay MTU while leaving UDP, QUIC, and storage/backup protocols broken. Additionally, on some platforms `ip tcp adjust-mss` punts TCP SYN packets to CPU or requires specific hardware support; verify CoPP impact.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture `checkpoint pre-mss-mtu` before applying `ip tcp adjust-mss` on Border SVIs/L3Out interfaces. If TCP SYN punting spikes CPU or breaks performance, remove `no ip tcp adjust-mss` or restore via `rollback running-config checkpoint pre-mss-mtu`.' }
    ],
    cliConfigs: [
      {
        title: 'Prove PMTUD Blackhole via Variable-Size DF-Bit Underlay Probe (Simulated evidence)',
        label: 'Prove PMTUD Blackhole via Variable-Size DF-Bit Underlay Probe (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Leaf / Border Leaf) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Step 1: Test 1500B IP packet across underlay (passes even if bottleneck is 1500B)
ping 10.255.0.21 source 10.255.0.11 packet-size 1500 df-bit
! Step 2: Test 1550B IP packet (minimum for 1500B tenant over IPv4 VXLAN — FAILS on 1500B link!)
ping 10.255.0.21 source 10.255.0.11 packet-size 1550 df-bit
! Step 3: Binary-search exact underlay bottleneck (e.g. 1520B, 1500B)
show interface Ethernet1/49 | include "MTU|drops|giant"`
      },
      {
        title: 'Emergency WAN-Constrained TCP MSS Clamping on Border L3Out (Simulated evidence)',
        label: 'Emergency WAN-Constrained TCP MSS Clamping on Border L3Out (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Border Leaf) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! ONLY for constrained 1500B WAN/DCI circuits that cannot support >=1550B IP MTU
interface Ethernet1/1.100
  description CONSTRAINED_WAN_L3OUT
  encapsulation dot1q 100
  vrf member PROD
  ip address 198.51.100.1/30
  ip tcp adjust-mss 1360
!
! Verify MSS clamping config & check ICMP unreachable counters
show ip interface Ethernet1/1.100 | include "MTU|MSS"
show ip traffic | include -i "frag|unreachable"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `ping 10.255.0.21 packet-size 1500 df-bit` succeeds (`5/5`) while `packet-size 1550 df-bit` fails (`100% packet loss` or `Packet needs to be fragmented but DF set`), isolating the exact underlay MTU bottleneck; applying `ip tcp adjust-mss 1360` on a constrained WAN edge restores TCP transfers (`1360 + 40 TCP/IP + 50 VXLAN = 1450B <= 1500B`).',
    comparisonTable: {
      title: 'Fixing VXLAN MTU Bottlenecks: Underlay Jumbo MTU vs TCP MSS Clamping',
      headers: ['Criteria', 'Raise Underlay MTU (>= 1600 / 9216)', 'TCP MSS Clamping (`ip tcp adjust-mss`)'],
      rows: [
        ['Fixes TCP (HTTPS, SMB, SSH, SQL)?', 'Yes (full 1500B/9000B frames pass)', 'Yes (reduces TCP MSS inside SYN/SYN-ACK)'],
        ['Fixes UDP / QUIC / IPsec / vMotion?', 'Yes (no fragmentation needed)', 'No (UDP/QUIC ignore TCP MSS)'],
        ['ASIC Forwarding Impact', '100% hardware line rate', 'Inspects/rewrites TCP SYN (potential CPU/CoPP check)'],
        ['Appropriate Scope', 'Mandatory inside DC Spine-Leaf & scalable DCI', 'Temporary or hard-capped 1500B carrier WAN workaround']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Users can SSH into remote VMs behind a DCI VXLAN link, but `scp`, `https` (`TLS ServerHello` cert), and `kubectl` hang indefinitely',
        causes: [
          'An intermediate carrier L2/L3 circuit between DC1 and DC2 Border Gateways caps IP MTU at `1500B`, dropping `1550B` VXLAN `DF=1` packets.',
          'ICMP Type 3 Code 4 (*Fragmentation Needed*) returned to the Border VTEP IP is either filtered in the underlay or never translated back to the tenant host.'
        ],
        resolution: [
          'Run `ping <remote-vtep> source <local-vtep> df-bit packet-size 1550` (and `1570` for IPv6) to confirm the exact MTU drop threshold.',
          'Work with the carrier to raise DCI MTU to `>= 1600` (ideally `9216`); as an immediate bridge for TCP apps, apply `ip tcp adjust-mss 1360` on the Border SVI/L3Out.'
        ]
      },
      {
        symptom: 'IPv4 TCP works via MSS clamping over a constrained VXLAN tunnel, but HTTP/3 (QUIC) and NFSv4/UDP applications still stall',
        causes: [
          'QUIC and UDP applications do not perform a TCP SYN handshake, so `ip tcp adjust-mss` has zero effect on their `1450B`–`1500B` datagrams.',
          'Underlay `1500B` cap still drops encapsulated `1550B` UDP/QUIC packets.'
        ],
        resolution: [
          'Eliminate the `1500B` underlay bottleneck so VXLAN transport supports at least `1550B` (IPv4) / `1570B` (IPv6) IP MTU.',
          'If WAN MTU cannot be changed immediately, temporarily lower the host/application MTU or disable QUIC (`UDP/443`) to fall back to MSS-clamped HTTPS/TCP.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Isolating & Resolving a VXLAN PMTUD Blackhole',
      objectives: ['Explain why outer ICMP Fragmentation Needed fails to reach tenant hosts', 'Verify exact MSS math for a constrained 1500B WAN path'],
      steps: [
        'Trace what happens when Host A (`10.10.10.11`) sends a `1500B` TCP segment (`DF=1`) across Leaf-1 (`10.255.0.11`) over a `1500B`-MTU WAN router toward Leaf-2 (`10.255.0.12`). Identify the exact source/destination IPs of the dropped packet and the resulting ICMP Type 3 Code 4 message.',
        'Compute the maximum safe TCP MSS for an IPv4 tenant over a `1500B`-capped IPv4 VXLAN path (`1500 - 50 VXLAN - 40 TCP/IP = 1410B`, or `1360B` with IPsec margin).',
        'Explain why `ip tcp adjust-mss 1360` restores HTTPS while leaving `1472B` UDP pings (`ping -s 1472 -M do`) broken.'
      ]
    },
    interviewQA: [
      { q: 'What does RFC 7348 mandate regarding IP fragmentation of VXLAN-encapsulated packets?', a: 'B1-B2: VTEPs and routers must not fragment VXLAN packets; oversized packets should be dropped instead. Senior Detail: RFC 7348 Section 4.3 states VTEPs MUST NOT fragment VXLAN packets and recommends setting `DF=1` on the outer IPv4 header. Transit routers drop packets exceeding outgoing MTU rather than fragmenting them, avoiding catastrophic UDP reassembly overhead on high-speed ASICs.', difficulty: 'Foundation' },
      { q: 'Why do small `ping` tests and SSH logins succeed over a broken VXLAN MTU link while HTTPS and SMB file transfers hang?', a: 'B1-B2: Small pings and SSH keys fit under 1500 bytes even after VXLAN headers are added, while full-size data packets exceed MTU and get dropped. Senior Detail: A `64B` ICMP echo becomes `~150B` encapsulated and passes cleanly. A `1500B` TLS certificate or SMB block grows to `1550B+` (`DF=1`) and is silently dropped by any `1500B` link in the underlay, causing TCP retransmissions to stall indefinitely.', difficulty: 'Intermediate' },
      { q: 'Why does standard Path MTU Discovery (PMTUD) usually fail to inform the tenant server when a VXLAN packet hits an underlay MTU bottleneck?', a: 'B1-B2: The router sends the "Fragmentation Needed" ICMP error back to the VTEP switch IP, not the tenant server’s IP. Senior Detail: The transit router only inspects the outer header and replies with ICMP Type 3 Code 4 to `Outer SIP` (the Ingress VTEP loopback). Because the VTEP typically lacks end-to-end tunnel ICMP translation back into the tenant VRF (or outer ICMP is filtered), the tenant host never lowers its packet size.', difficulty: 'Senior' },
      { q: 'When is `ip tcp adjust-mss` appropriate in a VXLAN design, and what traffic types will it still fail to protect?', a: 'B1-B2: It is a valid emergency workaround on constrained 1500B WAN/DCI borders, but it does not protect UDP, QUIC, or storage protocols. Senior Detail: Clamping TCP MSS (e.g., `1360B`) keeps TCP packets small enough to survive a `1500B`-capped circuit after VXLAN encapsulation, but it only modifies TCP `SYN`/`SYN-ACK`. Non-TCP flows like HTTP/3 (QUIC), IPsec/VPNs, DNSSEC, and UDP NFS still transmit full-MTU packets and blackhole unless the underlay IP MTU itself is raised to `>= 1550B`/`1570B`.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7348 — Section 4.3: Inner/Outer Fragmentation Rules', url: REFS.rfc7348 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN BGP EVPN Guide', url: REFS.nxVxlanEvpn }
    ]
  });

  // =========================================================================
  // 12. evpn5d2b-dp-verification-diagnostics
  // =========================================================================
  addTopic(cisco, CAT, SUB_DP, {
    id: 'evpn5d2b-dp-verification-diagnostics',
    title: 'NX-OS Data-Plane Verification & Diagnostics: `ethanalyzer`, Cloud Scale ELAM & NVE Counters',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Verify VXLAN data-plane forwarding on Cisco Nexus 9000 using `show nve vni`, `show interface nve 1 counters`, `ethanalyzer` (understanding its CPU-punt scope), and Cloud Scale ASIC ELAM (`tah elam`) concepts and per-ASIC caveats (all snippets labeled `Simulated evidence`).',
    tags: ['NX-OS Diagnostics', 'ethanalyzer', 'ELAM', 'NVE Counters', 'Tahoe ASIC', 'Simulated evidence'],
    overview: 'Troubleshooting a live Nexus 9000 EVPN-VXLAN fabric requires separating **hardware line-rate forwarding** from **CPU-punted control-plane traffic**. Commands like `show nve vni` and `show interface nve 1 counters` validate tunnel programming and byte counts, `ethanalyzer` inspects CPU-bound frames (ARP, BGP, glean, `ethanalyzer` caveats!), and **ELAM (Embedded Logic Analyzer Module)** captures a single live transit packet *inside the Cloud Scale ASIC pipeline* to show exact ingress/egress rewrite and drop reasons.',
    keyConcepts: [
      { term: '`show nve vni`, `show nve peers` & `show interface nve 1 counters`', detail: 'Start every data-plane triage at the NVE logical interface: `show nve vni` verifies L2/L3 VNI `Up` state, BD/VRF binding, and mcast/IR mode; `show nve peers` confirms remote VTEP reachability and RMAC; `show interface nve 1 counters` tracks `TX/RX Unicast` and `TX/RX Multicast` packet/byte increments across the hardware NVE tunnel.' },
      { term: '`ethanalyzer` Critical Caveat: CPU-Punted Traffic Only!', detail: '`ethanalyzer local interface inband` captures packets traversing the **supervisor CPU inband path** (BGP, OSPF, ARP suppression/gleaning, ICMP to switch SVI, CoPP drops)—it **DOES NOT see hardware-switched transit VXLAN data traffic** passing port-to-port across the Cloud Scale ASIC! Use `ethanalyzer` to verify ARP/BGP/glean punts, and use SPAN/ERSPAN or ELAM for hardware-switched VXLAN flows.' },
      { term: 'ELAM (Embedded Logic Analyzer Module) Conceptual Architecture', detail: '**ELAM** snapshots one packet matching an ASIC trigger (`Outer` or `Inner` header fields) directly inside the forwarding silicon (`in-band` ASIC pipeline without CPU punt or SPAN port) and prints the **exact forwarding decision**: ingress port, parsed VNI, lookup hit/miss (MAC/L3 route), egress port/next-hop, or **exact hardware drop vector**.' },
      { term: 'ELAM Per-ASIC & Platform Syntax Caveats', detail: 'ELAM is **strictly ASIC-specific** (`debug platform internal tah elam` on Nexus 9300-EX/FX/FX2/FX3/GX2 Cloud Scale "Tahoe/Homewood/Wolford" ASICs vs `ns` on legacy Northstar/Broadcom). Multi-ASIC modular/GX switches require specifying the exact **`asic <0|1>`** and slice owning the ingress front-panel port (`show interface Eth1/1 hardware-mappings`), and matching VXLAN inner vs outer fields depends on the ASIC stage (`trigger init asic 0` -> `set outer ipv4` vs `set inner ipv4`).' }
    ],
    architectureDetails: [
      { term: 'Mapping Front-Panel Ports to ASIC & Slice Before ELAM', title: 'Mapping Front-Panel Ports to ASIC & Slice Before ELAM', detail: 'On multi-ASIC or multi-slice Nexus 9000 hardware (e.g., 9364C / 9332D-GX2B / 9500 linecards), running ELAM on `asic 0` when traffic enters a port wired to `asic 1` yields zero triggers. Always map the ingress port with `show hardware internal tah interface Ethernet1/49 | include "Asic|Slice"` first.' },
      { term: 'Verify Control vs Data Plane Before Touching ELAM', title: 'Verify Control vs Data Plane Before Touching ELAM', detail: 'ELAM is the precision microscope used *after* verifying `show nve vni`, `show nve peers`, `show ip route vrf`, `show mac address-table`, and `show interface nve 1 counters`—because ELAM captures **one packet per trigger**, not a continuous PCAP stream.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'ELAM uses internal `debug platform internal tah` commands. Never run broad wildcard ELAM triggers continuously or leave active debugs enabled across maintenance windows; always issue `reset` / disable ELAM triggers after capturing the single packet. Likewise, never run `ethanalyzer` without `limit-captured-frames` and a tight `capture-filter` (e.g., `"udp port 4789"` or `"arp"`) to protect supervisor CPU performance.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Diagnostics (`show ...`, bounded `ethanalyzer`, single-shot ELAM) are read-only when cleaned up properly: terminate `ethanalyzer` cleanly (`Ctrl+C` or `limit-captured-frames 50`), execute `reset` inside `debug platform internal tah elam`, and verify `no monitor session` if a temporary SPAN was used.' }
    ],
    cliConfigs: [
      {
        title: 'NVE Tunnel Health, Counters & CPU-Punt `ethanalyzer` (Simulated evidence)',
        label: 'NVE Tunnel Health, Counters & CPU-Punt `ethanalyzer` (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve vni
show nve peers
show interface nve 1 counters
!
! Capture CPU-punted packets only (e.g. ARP glean / control traffic, NOT transit ASIC flows)
ethanalyzer local interface inband capture-filter "udp port 4789 or arp" limit-captured-frames 20 detail`
      },
      {
        title: 'Cloud Scale ASIC ELAM Workflow Overview (Conceptual — Simulated evidence)',
        label: 'Cloud Scale ASIC ELAM Workflow Overview (Conceptual — Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3 Cloud Scale / Tahoe) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Step 1: Identify exact ASIC/Slice for target port
show hardware internal tah interface Ethernet1/49 | include "Asic|Slice|SrcId"
!
! Step 2: Single-shot Cloud Scale ELAM trigger (conceptual syntax; varies per NX-OS/ASIC)
debug platform internal tah elam asic 0
  trigger init asic 0 slice 0 in-select 7 out-select 1
  set outer ipv4 src_ip 10.255.0.11 dst_ip 10.255.0.12
  start
  status
  report detail
  reset`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface nve 1 counters` confirms non-zero `TX/RX` VXLAN unicast/multicast packets; `ethanalyzer` decodes CPU-punted `ARP`/control frames (with zero transit data packets, as expected); and `ELAM report detail` prints the exact ASIC lookup (`LU_VNI: 50001`, `RMAC match`, `Egress Port` or `Drop Vector`).',
    comparisonTable: {
      title: 'NX-OS Data-Plane Diagnostic Tools: Visibility Scope & Operational Caveats',
      headers: ['Tool / Command', 'Traffic Visible', 'Performance / Risk Impact', 'Primary Use Case'],
      rows: [
        ['`show nve vni` / `show interface nve 1 counters`', 'Tunnel state & aggregate RX/TX counts', 'Zero impact (read-only)', 'Confirm VNI Up, peer bindings & packet flow'],
        ['`ethanalyzer local interface inband`', 'CPU-punted traffic only (ARP, BGP, glean)', 'Low if `limit-captured-frames` + filter set', 'Verify ARP suppression, gleaning & control plane'],
        ['SPAN / ERSPAN (`monitor session`)', 'Line-rate transit VXLAN frames on wire', 'Can saturate SPAN destination port if unfiltered', 'Full multi-packet Wireshark PCAP analysis'],
        ['ELAM (`debug platform internal tah elam`)', '1 live packet inside Cloud Scale ASIC', 'Zero data-plane impact; ASIC-specific CLI', 'Pinpoint exact hardware table hit/miss or drop reason']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Operator runs `ethanalyzer local interface inband capture-filter "udp port 4789"` during active server traffic and sees 0 packets despite `nve1` counters climbing',
        causes: [
          'Misunderstanding of `ethanalyzer` scope: hardware-switched VXLAN data packets flow directly through the Cloud Scale ASIC and never touch the supervisor CPU inband interface.',
          'Capture filter syntax matched outer UDP `4789`, which only hits CPU if punted (e.g., ARP glean or malformed packet).'
        ],
        resolution: [
          'Use `show interface nve 1 counters` to verify hardware tunnel traffic increments.',
          'Configure a filtered hardware SPAN/ERSPAN session or a Cloud Scale ELAM trigger (`set outer ipv4 ...`) to inspect hardware-forwarded VXLAN frames.'
        ]
      },
      {
        symptom: 'ELAM remains stuck in `Triggered: 0` (`Armed`) indefinitely despite continuous VXLAN traffic on the switch',
        causes: [
          'ELAM was initialized on the wrong `asic` or `slice` number relative to the physical port receiving the packet.',
          'Trigger matched `inner` fields on a stage expecting `outer` encapsulation fields (or wrong `in-select` / `out-select` format for VXLAN).'
        ],
        resolution: [
          'Run `show hardware internal tah interface <port>` to verify the exact `Asic` and `Slice` owning that port.',
          'Re-arm ELAM on the verified `asic` / `slice` and validate `Outer SIP/DIP` trigger fields before starting.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Selecting the Right NX-OS Diagnostic Tool per Failure Layer',
      objectives: ['Differentiate CPU-punt `ethanalyzer` visibility from ASIC hardware ELAM and SPAN', 'Build a structured 4-step VXLAN data-plane triage workflow'],
      steps: [
        'Given four symptoms—(a) silent-host ARP gleaning failing, (b) L3VNI packet dropped inside Leaf-2 ASIC, (c) suspected missing `I`-flag from Linux host, (d) `nve1` interface down—assign the exact best diagnostic tool (`show nve`, `ethanalyzer`, `SPAN/Wireshark`, or `ELAM`) and justify why.',
        'Document the exact pre-flight command needed on a Nexus 9364C / 9300-FX3 before running `debug platform internal tah elam` (`show hardware internal tah interface`).',
        'Explain why all CLI snippets in offline design reviews carry `Simulated evidence (Device tested: 0)` labels.'
      ]
    },
    interviewQA: [
      { q: 'Why does `ethanalyzer local interface inband` fail to capture normal VXLAN-encapsulated server traffic on a Nexus 9000?', a: 'B1-B2: Because `ethanalyzer` only captures packets sent to the switch CPU, while normal VXLAN traffic is forwarded purely in the hardware ASIC. Senior Detail: Cloud Scale ASICs switch VXLAN data flows at line rate in silicon without CPU involvement. `ethanalyzer` taps the supervisor CPU inband queue, so it only sees control-plane protocols (BGP, OSPF, PIM), CPU-punted ARP suppression/gleaning, and CoPP exceptions—never hardware-switched transit frames.', difficulty: 'Foundation' },
      { q: 'What problem does ELAM solve on a Nexus 9000 that `show nve` and `SPAN` cannot solve?', a: 'B1-B2: ELAM captures a single packet directly inside the ASIC chip to show why the hardware dropped or misrouted it. Senior Detail: While `show nve` gives aggregate state and SPAN only shows packets that successfully leave an interface, ELAM inspects internal Cloud Scale ASIC lookup results (`VNI -> BD/VRF`, `RMAC match`, `ACL/CoPP`, and exact `drop vector`) inside the forwarding pipeline.', difficulty: 'Intermediate' },
      { q: 'What platform-specific check must an engineer run before arming Cloud Scale ELAM on a multi-ASIC or sliced Nexus 9000?', a: 'B1-B2: You must look up which exact ASIC and slice number owns the physical ingress port. Senior Detail: Multi-ASIC Nexus platforms (and multi-slice Cloud Scale silicon) partition front-panel ports across independent ASIC instances/slices. Running ELAM on `asic 0 slice 0` when traffic arrives on a port mapped to `asic 1` never triggers; engineers first query `show hardware internal tah interface <intf>` to obtain the exact `Asic` and `Slice`.', difficulty: 'Senior' },
      { q: 'In what order should a Principal Engineer execute NX-OS VXLAN data-plane diagnostics during a P1 production outage?', a: 'B1-B2: Start with non-intrusive `show nve` and counter checks, check CPU punts if ARP/BGP is suspected, and save SPAN or ELAM for pinpointing silent hardware drops. Senior Detail: 1) Confirm control/tunnel state (`show nve vni`, `show nve peers detail`, `show interface nve 1 counters`). 2) Isolate underlay IP reachability and MTU (`ping df-bit`). 3) Use bounded `ethanalyzer` for ARP suppression/glean or control-plane checks. 4) Use filtered SPAN or single-shot ELAM on the verified ASIC/slice to prove exact header rewrite or hardware drop vectors, then reset all debug triggers immediately.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) Ethanalyzer Configuration Guide', url: REFS.nxEthanalyzer },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN BGP EVPN Guide', url: REFS.nxVxlanEvpn },
      { label: 'RFC 7348 — VXLAN Encapsulation Specification', url: REFS.rfc7348 }
    ]
  });
})();
