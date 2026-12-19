/**
 * Batch 5C.4 Cisco SD-Access Enterprise Fabric Masterclass — Module 4 (20 Topics):
 * - Subcategory 1: sda-wireless-industrial-ops (10 topics, IDs sda5c4-wlind-*)
 * - Subcategory 2: sda-troubleshooting-career (10 topics, IDs sda5c4-ops-*)
 *
 * Governance notes:
 * - All CLI outputs, packet traces, API JSON, and fixtures are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 synthetic documentation ranges only.
 * - Zero employer data, zero secrets, zero credentials, zero Cyrillic characters.
 * - Complements (does not duplicate) existing sd-access-fabric / sda-lisp-vxlan-architecture / trustsec-* / ise-* topics.
 * - 100% offline compatible (<script defer>, zero fetch/imports).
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

  const addTopic = (vendor, catDef, subDef, topic, hours = 2.5) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some((t) => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') vendor.estimatedHours += hours;
    }
  };

  const CAT = {
    id: 'sda-enterprise-fabric-masterclass',
    name: 'Cisco SD-Access Enterprise Fabric Masterclass',
    icon: '🕸️',
    summary: 'Production-grade Cisco SD-Access campus fabric architecture, node roles, VNs/SGTs, multi-site transit, IS-IS underlay, LAN Automation, MTU 9100, BFD, multicast, security, and deep troubleshooting.'
  };

  const SUB_WLIND = {
    id: 'sda-wireless-industrial-ops',
    name: 'Fabric Wireless, Industrial OT/IT, Upgrades & Day-2 Operations',
    summary: 'Fabric-enabled wireless control/data separation, eWLC vs C9800 HA, roaming mechanics, FlexConnect comparison, IE-3400 extended nodes, Purdue OT/IT manufacturing, SWIM upgrades, brownfield coexistence, Assurance/DR, and licensing lifecycle.'
  };

  const SUB_OPS = {
    id: 'sda-troubleshooting-career',
    name: 'SD-Access Troubleshooting Playbooks, Outage Command & Career Mastery',
    summary: 'Systematic L1-to-L7 fabric triage, endpoint onboarding, silent host/stale map-cache, border/fusion outages, wireless data blackholes, MTU/QoS drops, P1 rollback/post-mortems, interview defense, executive storytelling, and 50-site portfolio design.'
  };

  const REFS = {
    sdaCvd: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html',
    sdaDeploy: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-deployment-guide.html',
    sdaCompat: 'https://www.cisco.com/c/en/us/solutions/enterprise-networks/software-defined-access/compatibility-matrix.html',
    sdaWireless: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-12/config-guide/b_wl_17_12_cg/m_sda_wireless.html',
    c9800Ha: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-12/config-guide/b_wl_17_12_cg/m_high_availability.html',
    catcUg: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_ug_2_3_7.html',
    catcAdmin: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/admin_guide/b_cisco_catalyst_center_admin_guide_2_3_7.html',
    catcAssurance: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/assurance_guide/b_cisco_catalyst_center_assurance_guide_2_3_7.html',
    ie3400Cg: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst_ie3400/software/release/17-12/configuration_guide/b_1712_ie3400_cg.html',
    mfgCvd: 'https://www.cisco.com/c/en/us/td/docs/solutions/Verticals/Manufacturing/manufacturing-cvd.html',
    iseTrustsec: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_trustsec.html',
    iosxeLisp: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lisp/b_1715_lisp_9300_cg.html',
    iosxeQos: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/qos/b_1715_qos_9300_cg.html',
    rfc1918: 'https://www.rfc-editor.org/rfc/rfc1918',
    rfc4271: 'https://www.rfc-editor.org/rfc/rfc4271',
    rfc5415: 'https://www.rfc-editor.org/rfc/rfc5415',
    rfc5737: 'https://www.rfc-editor.org/rfc/rfc5737',
    rfc5880: 'https://www.rfc-editor.org/rfc/rfc5880',
    rfc6830: 'https://www.rfc-editor.org/rfc/rfc6830',
    rfc7348: 'https://www.rfc-editor.org/rfc/rfc7348',
    rfc9300: 'https://www.rfc-editor.org/rfc/rfc9300',
    rfc9301: 'https://www.rfc-editor.org/rfc/rfc9301'
  };

  // =========================================================================
  // SUBCATEGORY 1: sda-wireless-industrial-ops (10 topics: sda5c4-wlind-*)
  // =========================================================================

  // 1. Fabric-Enabled Wireless Architecture
  addTopic(cisco, CAT, SUB_WLIND, {
    id: 'sda5c4-wlind-fabric-wireless-arch',
    title: 'Fabric-Enabled Wireless Architecture: CAPWAP Control to WLC vs VXLAN Data to Fabric Edge',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect Cisco SD-Access Fabric-Enabled Wireless by separating CAPWAP control-plane signaling to the Catalyst 9800 WLC from distributed VXLAN-GPO data-plane forwarding at the Fabric Edge switch, removing the central WLC data-plane bottleneck while preserving unified SGT policy.',
    tags: ['SD-Access Wireless', 'CAPWAP', 'VXLAN-GPO', 'LISP', 'Catalyst 9800', 'Fabric Edge'],
    overview: 'In classic centralized wireless (Local Mode), every wireless client frame traverses a CAPWAP data tunnel back to the WLC, creating hairpinning, controller throughput bottlenecks, and separate wireless VLAN/ACL enforcement. **Fabric-Enabled Wireless** splits the planes cleanly: **CAPWAP control (UDP 5246)** still terminates on the Catalyst 9800 WLC for AP management, RRM, and client authentication, while **user data** is encapsulated directly from the AP into **VXLAN-GPO (UDP 4789)** toward its directly connected **Fabric Edge node**. The WLC registers wireless clients with the SD-Access Control Plane via **LISP**, giving wired and wireless users identical Anycast Gateways, VNs, and SGT policies.',
    keyConcepts: [
      { term: 'Split Control vs Data Plane', detail: 'APs establish a DTLS-encrypted CAPWAP **control** tunnel (UDP 5246) to the Fabric WLC (mapped into the GRT underlay via `Loopback0`/Wireless Management Interface reachable over IS-IS or Border handoff). User traffic never uses CAPWAP data (UDP 5247); instead, the AP wraps client Ethernet frames in VXLAN-GPO directly to the local Edge switch.' },
      { term: 'LISP Map-Server Registration by WLC', detail: 'Unlike wired hosts discovered by SISF on Edge ports, **wireless clients are registered into the LISP Control Plane by the WLC** using the owning AP-attached Edge switch `Loopback0` as the RLOC. This enables seamless LISP host tracking and unified policy.' },
      { term: 'Unified Wired/Wireless VN & SGT', detail: 'Because the Fabric Edge decapsulates the AP VXLAN tunnel inside the same VRF/VN context as wired ports, wireless clients land in the same Anycast Gateway subnet pool and carry their ISE-assigned **16-bit SGT** inline in the VXLAN-GPO header.' }
    ],
    architectureDetails: [
      { term: 'AP Switchport & Fabric Onboarding', title: 'AP Switchport & Fabric Onboarding', detail: 'When Catalyst Center detects a supported Catalyst 9100 AP connected to an Edge switch (via CDP/LLDP/802.1X/MAB), it places the AP in the **INFRA_VN** (default global/underlay-aligned AP pool) and automatically pushes the Fabric Edge VXLAN/LISP binding (`lisp mobility` and `switchport` / `access-session` profile) for that AP RLOC.' },
      { term: 'Packet Walk: Wireless Client to Wired Server', title: 'Packet Walk: Wireless Client to Wired Server', detail: '1) Client `10.20.10.55` sends Wi-Fi frame to AP `10.100.10.21`. 2) AP encapsulates Ethernet frame into VXLAN (VNID mapped to Corp_VN + SGT 10) destined for its local Edge `Loopback0` `10.100.0.11`. 3) Edge strips AP VXLAN, checks LISP map-cache for server `198.51.100.40`, and re-encapsulates toward the Internal Border RLOC `10.100.0.1` preserving SGT 10.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Fabric WLC **MUST** maintain uninterrupted control-plane reachability to both the APs (UDP 5246) and all Fabric Control Plane nodes (LISP UDP 4342). Underlay **MTU must be >= 9100** (or minimum calculated jumbo payload + overhead) between AP, Edge, and Border; APs sitting behind legacy non-fabric switches cannot join Fabric Mode without direct Fabric Edge attachment.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before converting a campus building from Local Mode/FlexConnect to Fabric Wireless, retain the legacy SSID on a non-fabric WLAN profile mapped to a classic VLAN handoff. If VXLAN data-plane anomalies appear during pilot testing, re-assign APs to the legacy Policy Tag/Site Tag inside Catalyst Center to restore CAPWAP data tunneling within one maintenance window.' }
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 Fabric WLC Control-Plane & LISP Verification (Simulated evidence)',
        label: 'Catalyst 9800 Fabric WLC Control-Plane & LISP Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 9800-40) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show fabric control-plane summary
! Expected: Control-Plane 10.100.0.2 and 10.100.0.3 -> Status: Registered / UP
show wireless fabric summary
! Expected: Fabric Status: Enabled | VTEP/Control-Plane sync: Active
show wireless fabric ap summary
! Shows AP Name, AP IP (INFRA_VN), Edge Switch RLOC (10.100.0.11), VNID, Status
show wireless fabric client summary
! Lists Client MAC, IP, SGT, VN Name, AP Name, RLOC (Edge Loopback0)`
      },
      {
        title: 'Fabric Edge AP Attachment & VXLAN Tunnel Check (Simulated evidence)',
        label: 'Fabric Edge AP Attachment & VXLAN Tunnel Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 Edge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show access-session interface TenGigabitEthernet1/0/24 details
! Confirm AP authenticated in INFRA_VN with macro/role Cisco-AP
show lisp instance-id 4099 ipv4 server | include 10.20.10.55
show nve peers
! Verify peer entry for attached Fabric AP 10.100.10.21 (UDP 4789 VXLAN)
show fabric ap-join summary`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show fabric control-plane summary` displays both Control Plane nodes Registered/UP; `show wireless fabric client summary` binds client `10.20.10.55` to the Edge node RLOC `10.100.0.11` with its assigned SGT; `show nve peers` on the Edge confirms active VXLAN encapsulation to the AP.',
    comparisonTable: {
      title: 'Classic Local Mode vs Fabric-Enabled Wireless',
      headers: ['Attribute', 'Classic Local Mode', 'Fabric-Enabled Wireless'],
      rows: [
        ['Control Plane', 'CAPWAP (UDP 5246) to WLC', 'CAPWAP (UDP 5246) to Fabric WLC'],
        ['Data Plane', 'CAPWAP (UDP 5247) hairpinned to WLC', 'VXLAN-GPO (UDP 4789) AP -> Fabric Edge'],
        ['Client Gateway', 'WLC-facing distribution VLAN/SVI', 'Distributed Anycast GW on every Edge'],
        ['Policy Enforcement', 'WLC ACLs / central firewall', 'Unified VN + inline SGT/SGACL on Edge'],
        ['WLC Throughput Bottleneck', 'High (all user bytes cross WLC)', 'Minimal (control plane + LISP only)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'AP joins the Catalyst 9800 WLC successfully, but wireless clients cannot obtain DHCP or forward traffic',
        causes: ['WLC failed to map the AP to its correct Fabric Edge RLOC (`show wireless fabric ap summary` shows missing/stale RLOC).', 'AP connected to a non-fabric access switch or missing `INFRA_VN` VXLAN binding on the Edge port.'],
        resolution: ['Verify `show cdp neighbors` on the Edge switch and confirm the AP port runs the Fabric AP authorization template in `INFRA_VN`.', 'Check WLC-to-CP LISP registration (`show fabric control-plane summary`) and re-sync AP location by bouncing the Edge AP interface if stale.']
      },
      {
        symptom: 'Wired-to-wireless East-West traffic inside the same VN drops while Internet traffic works',
        causes: ['Underlay multicast or head-end replication misconfigured for broadcast ARP, or MTU drop on VXLAN-encapsulated frames between Edge switches.', 'AP-to-Edge VXLAN peer missing or asymmetric SGT classification stripping tag at Border.'],
        resolution: ['Compare Edge-to-Edge ping with DF bit (`ping 10.100.0.12 source Loopback0 size 8972 df-bit`) to rule out MTU blackholes.', 'Verify `show lisp instance-id <IID> ipv4 map-cache` contains the wireless client `/32` pointing to the AP Edge RLOC and check SGACL drop counters.']
      }
    ],
    interviewQA: [
      { q: 'Why does Fabric-Enabled Wireless keep CAPWAP control on the WLC instead of moving it to the Fabric Edge?', a: 'B1-B2: Because the WLC still needs to coordinate radio channels, AP images, and seamless roaming across hundreds of APs in one place. Senior Detail: Moving RRM, TPC, DCA, client state machines, and 802.11 management frames to every Edge switch would destroy global radio coordination. Keeping CAPWAP UDP 5246 centralized on the Catalyst 9800 while offloading user data to VXLAN UDP 4789 gives centralized RF intelligence with distributed line-rate forwarding.', difficulty: 'Senior' },
      { q: 'Who registers a Fabric Wireless client into the SD-Access LISP Control Plane, and what RLOC is used?', a: 'B1-B2: The WLC registers the wireless client, using the switch where the AP is plugged in as the exit point. Senior Detail: Unlike wired hosts where the Edge switch registers EIDs via SISF, the Fabric WLC acts as the LISP registrar (UDP 4342) for wireless clients. It publishes the client `/32` or `/128` EID mapped to the **owning AP-connected Fabric Edge Loopback0 RLOC** along with the VN/IID and SGT metadata.', difficulty: 'Senior' },
      { q: 'What happens to a Fabric Wireless client if the Catalyst 9800 WLC becomes temporarily unreachable?', a: 'B1-B2: Existing connected clients lose control updates and eventually drop when CAPWAP timers expire, and no new clients can join. Senior Detail: Fabric Wireless is **not** FlexConnect standalone; there is no autonomous local authentication engine on the AP when the WLC is down. Therefore, High Availability (SSO pair on Catalyst 9800) and redundant underlay paths to the WLC are mandatory design prerequisites.', difficulty: 'Principal' },
      { q: 'Why must Fabric APs live in INFRA_VN rather than a regular user Virtual Network?', a: 'B1-B2: APs are network infrastructure, so they need direct communication with the WLC and Edge switches outside user traffic VRFs. Senior Detail: `INFRA_VN` maps to the **global routing table (GRT)** / underlay-aligned pool on Fabric Edge nodes, enabling APs to build VXLAN tunnels directly to Edge Loopback0 RLOCs and CAPWAP control tunnels to the WLC without leaking user VNs into the infrastructure routing plane.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Tracing Split Control/Data Plane for a Fabric Wireless Client',
      objectives: ['Differentiate CAPWAP control (UDP 5246) from VXLAN data (UDP 4789)', 'Verify WLC-to-Control-Plane registration and Edge RLOC binding'],
      steps: [
        'Draw a topology containing AP-1 (`10.100.10.21`), Edge-1 (`10.100.0.11`), CP (`10.100.0.2`), C9800 WLC (`10.100.0.50`), and Border (`10.100.0.1`).',
        'Annotate protocol, UDP port, outer source/destination IPs, and VNID/SGT for: (a) AP Join, (b) Client 802.1X Auth, and (c) Client HTTP request to `198.51.100.40`.',
        'Write a 4-command verification playbook comparing WLC `show wireless fabric client summary` against Edge `show lisp instance-id 4099 ipv4 server`.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 SD-Access Wireless Configuration Guide', url: REFS.sdaWireless },
      { label: 'RFC 5415 — Control And Provisioning of Wireless Access Points (CAPWAP)', url: REFS.rfc5415 },
      { label: 'RFC 7348 — VXLAN', url: REFS.rfc7348 }
    ]
  });

  // 2. Embedded Wireless Controller (eWLC) on Catalyst 9300 vs Dedicated Catalyst 9800 HA Pair
  addTopic(cisco, CAT, SUB_WLIND, {
    id: 'sda5c4-wlind-ewlc-vs-9800-ha',
    title: 'Embedded Wireless Controller (eWLC) on Catalyst 9300 vs Dedicated Catalyst 9800 HA Pair',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Select between Cisco Embedded Wireless Controller (eWLC) running on Catalyst 9300 switches and a dedicated Catalyst 9800-L/40/80 SSO HA appliance pair based on AP/client scale, blast radius, upgrade independence, and fabric-in-a-box constraints.',
    tags: ['eWLC', 'Catalyst 9800', 'HA SSO', 'Fabric-in-a-Box', 'WLC Sizing', 'SD-Access'],
    overview: 'Cisco offers two primary controller form factors for SD-Access Fabric Wireless: the **Embedded Wireless Controller (eWLC)** software container integrated directly into Catalyst 9300/9400/9500 switches (commonly used in **Fabric-in-a-Box** branch sites), and **dedicated Catalyst 9800 appliances** (`9800-L`, `9800-40`, `9800-80`, or `9800-CL`) deployed in **Stateful Switchover (SSO) HA pairs**. Choosing the wrong form factor leads to CPU starvation, coupled switch+wireless upgrade outages, or missed scale ceilings.',
    keyConcepts: [
      { term: 'eWLC Coupling & Scale Limits', detail: 'eWLC shares switch chassis CPU/memory and runs as a **container/service on IOS-XE**. Typical Catalyst 9300 eWLC branch limits are ~200 APs and ~4,000 clients (verify exact release matrix before ordering), and it **does NOT support inter-chassis SSO redundancy** on a standalone switch (StackWise redundancy only within the stack).' },
      { term: 'Dedicated Catalyst 9800 SSO HA', detail: 'A pair of physical `9800-40/80` or `9800-L` controllers uses a dedicated **Redundancy Port (RP)** to mirror CAPWAP sessions, client state, and LISP registrations between Active and Standby—achieving **sub-second control-plane failover** and supporting up to 6,000 APs / 64,000 clients on `9800-80`.' },
      { term: 'Upgrade & Fault Domain Independence', detail: 'With eWLC, upgrading the switch OS upgrades (and reloads) the wireless controller simultaneously. Dedicated C9800 HA allows **ISSU / N+1 / SMU patching** of wireless independently of campus core/edge switching maintenance windows.' }
    ],
    architectureDetails: [
      { term: 'Fabric-in-a-Box (FIAB) Branch Pattern', title: 'Fabric-in-a-Box (FIAB) Branch Pattern', detail: 'Small sites (<200 APs, single IDF/MDF stack) often collapse Edge + CP + Border + eWLC onto a **Catalyst 9300 StackWise-480 stack**. This eliminates separate rack space and lowers BOM cost—ideal for retail, remote offices, or satellite clinics where single-stack maintenance windows are acceptable.' },
      { term: 'Campus / Manufacturing Dedicated Pair', title: 'Campus / Manufacturing Dedicated Pair', detail: 'Headquarters, hospitals, and 24x7 factories should **never** rely on single-chassis eWLC. Deploy a **Catalyst 9800 SSO pair** split across two physically diverse aggregation closets (via dedicated fiber RP + RMI link) so a single switch power failure or IOS-XE reload never takes down site wireless.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'In a C9800 HA SSO pair, **both controllers must run identical IOS-XE software versions, licenses, and hardware SKUs** (`9800-L-F` cannot pair with `9800-L-C`). Always configure **Redundancy Management Interface (RMI)** gateway reachability check (`chassis 1/2 priority` + dual-active detection) to prevent split-brain.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When migrating from eWLC to dedicated C9800 HA, pre-stage the C9800 pair in Catalyst Center under the same Fabric Site or new target Site, verify LISP CP registration before moving APs, and shift APs building-by-building. Keep eWLC active as a fallback primary controller option until 100% of APs stabilize for 48 hours.' }
    ],
    cliConfigs: [
      {
        title: 'Dedicated Catalyst 9800 HA SSO Health & RMI Check (Simulated evidence)',
        label: 'Dedicated Catalyst 9800 HA SSO Health & RMI Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 9800-40 HA) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show chassis
! Expected: Chassis 1 Active | Chassis 2 Standby Hot | Role via RP link
show redundancy
! Confirm: Peer State = STANDBY HOT | Operating Redundancy Mode = sso
show redundancy rmi
! Confirm RMI IPs (10.100.0.51 and 10.100.0.52) reachable and Active gateway check PASS
show wireless fabric summary`
      },
      {
        title: 'Catalyst 9300 eWLC Resource & Capacity Check (Simulated evidence)',
        label: 'Catalyst 9300 eWLC Resource & Capacity Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 FIAB eWLC) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show processes cpu sorted | exclude 0.00%
show memory statistics | include Processor
show ap summary | count Joined
show wireless client summary | count
! Monitor against release compatibility matrix limits (e.g., max 200 APs / 4000 clients)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On the C9800 pair, `show redundancy` reports `STANDBY HOT` in `sso` mode with healthy RMI gateway tracking; on the C9300 eWLC, CPU remains comfortably below 50% sustained with AP/client counts well under the compatibility-matrix ceiling.',
    comparisonTable: {
      title: 'eWLC (Catalyst 9300) vs Dedicated Catalyst 9800 HA Pair',
      headers: ['Criteria', 'eWLC on C9300 Stack', 'Dedicated C9800-L HA', 'Dedicated C9800-40/80 HA'],
      rows: [
        ['Max AP / Client Scale (typical)', 'Up to ~200 APs / 4,000 clients*', 'Up to ~500 APs / 10,000 clients*', 'Up to 2,000–6,000 APs / 32k–64k*'],
        ['Redundancy Model', 'StackWise within single stack', 'Inter-chassis SSO + RMI', 'Inter-chassis SSO + RMI + Dual PSU'],
        ['Upgrade Coupling', 'Tied to switch IOS-XE reload', 'Independent (ISSU/rolling)', 'Independent (ISSU + SMU hitless)'],
        ['Best Fit Use Case', 'Small branch / FIAB', 'Mid-size campus (100–450 APs)', 'Large HQ / 24x7 plant / hospital']
      ]
    },
    troubleshooting: [
      {
        symptom: 'C9800 HA pair enters split-brain (both chassis report Active) after a maintenance fiber pull',
        causes: ['Redundancy Port (RP) link failed simultaneously with missing or unreachable RMI gateway check.', 'Mismatched VLAN/MTU on the RP link causing intermittent keepalive loss.'],
        resolution: ['Verify RP physical optics and ensure RMI IPs sit on a redundant L3-reachable Wireless Management subnet with gateway monitoring enabled.', 'Reload the secondary chassis only after confirming RP link stability; capture `show redundancy switchover history` for root cause.']
      },
      {
        symptom: 'Catalyst 9300 eWLC drops AP registrations or slows CLI responsiveness during morning peak',
        causes: ['AP/client count approached hardware ceiling or high control-plane churn (roaming/802.1X retries) starved switch CPU.', 'Excessive debug/telemetry polling running concurrently on the FIAB stack.'],
        resolution: ['Audit `show processes cpu sorted` and wireless scale counts against the Cisco SD-Access compatibility matrix.', 'Disable unneeded debugs, tune 802.1X timers, and plan migration to a dedicated `9800-L` or `9800-40` HA pair if sustained load exceeds 70%.']
      }
    ],
    interviewQA: [
      { q: 'When is Embedded Wireless Controller (eWLC) on a Catalyst 9300 a defensible architecture choice?', a: 'B1-B2: It works well in small branch offices that need minimal hardware and have low AP counts. Senior Detail: For **Fabric-in-a-Box (FIAB)** branches with under ~100–150 APs (leaving headroom below release limits), tolerable brief maintenance windows, and no on-site rack space for separate appliances, eWLC cuts BOM cost and simplifies cabling while still delivering full Fabric Wireless features.', difficulty: 'Senior' },
      { q: 'Why do 24x7 manufacturing sites almost always reject eWLC in favor of a dedicated Catalyst 9800 SSO pair?', a: 'B1-B2: Because upgrading or rebooting the switch also drops all Wi-Fi in the factory. Senior Detail: Dedicated C9800 appliances decouple wireless control-plane failures and OS lifecycles from campus switching, enable **sub-second SSO failover** across diverse closets, support hitless SMUs/ISSU for wireless CVEs, and provide far higher CPU/memory headroom for dense handheld scanner roaming.', difficulty: 'Principal' },
      { q: 'What is the difference between the RP link and the RMI interface in a Catalyst 9800 HA pair?', a: 'B1-B2: RP syncs live session state directly between the two boxes, while RMI checks reachability and handles management failover. Senior Detail: The **Redundancy Port (RP)** is a dedicated direct link synchronizing chassis config, CAPWAP tunnels, and client state for SSO. The **Redundancy Management Interface (RMI)** shares the Wireless Management subnet, enables active/standby gateway reachability detection, and prevents split-brain if RP fails alone.', difficulty: 'Senior' },
      { q: 'What licensing or hardware gotchas commonly derail C9800 HA deployments?', a: 'B1-B2: Both controllers must be exact hardware matches running the exact same software version. Senior Detail: Engineers often mistakenly try to pair different sub-models (e.g., copper vs fiber `9800-L`), mismatched IOS-XE patch levels, or forget **DNA/Network Advantage** AP licensing parity required for Fabric Wireless and HA SSO. Always validate PIDs and compatibility matrix rows before cabling.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Sizing WLC Form Factor Across a 3-Tier Enterprise Site Portfolio',
      objectives: ['Apply compatibility-matrix headroom rules (<=70% max capacity)', 'Separate fault domains for HQ, Regional Plant, and Small Branch'],
      steps: [
        'Given Site A (HQ: 1,400 APs / 22,000 clients), Site B (Plant: 280 APs / 2,500 scanners, 24x7), and Site C (Sales Office: 35 APs / 300 clients), select eWLC vs `9800-L` vs `9800-40/80`.',
        'Document redundancy topology (StackWise vs physical diverse-closet SSO) and RP/RMI addressing using RFC 1918 synthetic space.',
        'Note the exact caveat that matrix figures (*) must always be verified against the exact target IOS-XE and Catalyst Center version.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Compatibility Matrix', url: REFS.sdaCompat },
      { label: 'Catalyst 9800 High Availability SSO Guide', url: REFS.c9800Ha },
      { label: 'Cisco SD-Access Solution Design Guide', url: REFS.sdaCvd }
    ]
  });

  // 3. Fabric Wireless Roaming
  addTopic(cisco, CAT, SUB_WLIND, {
    id: 'sda5c4-wlind-wireless-roaming',
    title: 'Fabric Wireless Roaming: Inter-Edge L2/L3 Mobility, WLC Registration & Failure Modes',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Trace exact control-plane and data-plane updates during intra-Edge, inter-Edge, and inter-WLC Fabric Wireless roaming, explaining how LISP RLOC updates replace traditional CAPWAP anchor/foreign mobility tunnels.',
    tags: ['Wireless Roaming', 'LISP Mobility', 'Anycast Gateway', 'RLOC Update', '802.11r', 'SD-Access'],
    overview: 'Legacy wireless networks rely on **mobility anchor/foreign CAPWAP tunnels** across WLCs to keep a client IP address unchanged during L3 roaming—introducing trombone latency. In **Cisco SD-Access Fabric Wireless**, every Edge node shares the same **Anycast Gateway IP/MAC** for a given VN pool, so clients roaming across closets, buildings, or even switches within the same Fabric Site trigger **zero IP change** and **zero mobility tunneling**. Instead, the WLC simply updates the client **LISP RLOC** from the old Edge `Loopback0` to the new Edge `Loopback0`.',
    keyConcepts: [
      { term: 'Intra-Edge vs Inter-Edge Roam', detail: 'When a client roams between two APs attached to the **same Fabric Edge**, only the AP VXLAN tunnel binding updates on the Edge and WLC; the LISP RLOC (`Loopback0`) stays identical. When roaming to an AP on a **different Fabric Edge**, the WLC sends a LISP registration moving the client `/32` EID to the new Edge RLOC, triggering **Pub/Sub or Map-Notify** updates across interested peers.' },
      { term: 'No Mobility Anchor Tunneling (Within Site)', detail: 'Because every Fabric Edge switch owns the same Anycast Gateway SVI, the roaming client keeps its IP, default gateway MAC, VN, and SGT while exiting locally at the new Edge switch—eliminating classic hairpin latency.' },
      { term: 'Inter-Fabric-Site Roaming Caveat', detail: 'Roaming **between two separate Fabric Sites** (different LISP sites / different WLCs) still requires classic **wireless mobility group / anchor-foreign tunneling** between WLCs or a fresh DHCP lease if IP pools are not stretched via SD-Access Transit/multi-site design.' }
    ],
    architectureDetails: [
      { term: 'Exact Roam Event Timeline (Inter-Edge)', title: 'Exact Roam Event Timeline (Inter-Edge)', detail: '1) Client completes 802.11r FT re-association to AP-2 (connected to Edge-2 `10.100.0.12`). 2) AP-2 notifies WLC over CAPWAP control. 3) WLC authenticates/validates PMK cache, adds client to AP-2 VXLAN mapping, and sends LISP Map-Register with new RLOC `10.100.0.12` (incremented instance/mobility sequence). 4) CP pushes Pub/Sub update to remote Edges/Borders; Edge-1 purges old host binding so return traffic shifts immediately to Edge-2.' },
      { term: 'Rapid Roam Optimizations (802.11r/k/v)', title: 'Rapid Roam Optimizations (802.11r/k/v)', detail: 'Voice headsets and warehouse scanners rely on **802.11r Fast BSS Transition (FT)** (adaptive or over-the-DS) plus 802.11k neighbor lists to finish RF handoff inside ~30–50 ms. However, if LISP RLOC convergence stalls (>500 ms), audio still clips one-way even though 802.11 association succeeds.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Duplicate client MAC entries or stale SISF/LISP bindings cause **ping-pong roaming blackholes**, especially when APs are mis-mapped across building boundaries or when non-fabric legacy VLANs share SSIDs with Fabric Mode.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Enable **802.11r Adaptive** cautiously if legacy IoT/scanner NICs reject FT IEs; keep a dedicated legacy WPA2-PSK/MAB fallback SSID only for incompatible endpoints isolated in a dedicated IoT VN with restrictive SGT policies.' }
    ],
    cliConfigs: [
      {
        title: 'Tracking Inter-Edge Wireless Roam & RLOC Shift (Simulated evidence)',
        label: 'Tracking Inter-Edge Wireless Roam & RLOC Shift (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 9800 WLC) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show wireless client mac-address 0011.2233.4455 detail | include AP Name|State|IP|SGT|RLOC
! Pre-roam:  AP-B1-F1 | RUN | 10.20.10.55 | SGT 10 | RLOC 10.100.0.11
! Post-roam: AP-B2-F2 | RUN | 10.20.10.55 | SGT 10 | RLOC 10.100.0.12
show wireless fabric client summary | include 0011.2233.4455`
      },
      {
        title: 'Control Plane LISP Host Mobility & Pub/Sub Check (Simulated evidence)',
        label: 'Control Plane LISP Host Mobility & Pub/Sub Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 Control Plane) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show lisp instance-id 4099 ipv4 server detail 10.20.10.55/32
! Confirm only ONE active RLOC (10.100.0.12) with latest uptime/priority
show lisp instance-id 4099 ipv4 publication-subscription summary
! Confirm Border and Edge nodes show Established Pub/Sub sessions`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): After roaming, WLC client details and CP `show lisp ... server detail` both show client `10.20.10.55/32` exclusively bound to Edge-2 RLOC `10.100.0.12` with unchanged IP and SGT 10; Pub/Sub sessions show `Established` across all fabric nodes.',
    troubleshooting: [
      {
        symptom: 'Client drops packets for 2–5 seconds after every walk between two buildings, then suddenly recovers',
        causes: ['Border or remote Edge still holds a stale LISP map-cache pointing to the old Edge RLOC `10.100.0.11` (delayed Pub/Sub or Map-Notify).', 'WLC-to-CP link congestion or packet loss delaying LISP Map-Register.'],
        resolution: ['Run `show lisp instance-id 4099 ipv4 map-cache 10.20.10.55/32` on the Border immediately during a repro; confirm RLOC matches WLC.', 'Verify `show lisp ... publication-subscription summary` is healthy and check underlay interface errors/QoS drops on CP links.']
      },
      {
        symptom: 'Voice handset shows connected to new AP with strong RSSI, but one-way audio persists until Wi-Fi toggle',
        causes: ['Old Edge switch retained a stale wireless client host entry or reverse-path forwarding asymmetry occurred during rapid ping-pong roaming.', '802.11r FT mismatch on older handset firmware forcing full 802.1X re-auth timeout.'],
        resolution: ['Check Edge-1 and Edge-2 `show device-tracking database` / `show wireless fabric client` to ensure client is not listed on both Edges.', 'Review WLC radioactive trace (`show logging profile wireless filter mac ...`) and test 802.11r Adaptive vs Disabled on that specific SSID if handset driver is outdated.']
      }
    ],
    interviewQA: [
      { q: 'How does SD-Access eliminate classic WLC mobility anchor/foreign hairpinning during L3 roaming?', a: 'B1-B2: Every access switch uses the same virtual gateway, so the phone keeps its IP address and just sends traffic through the new switch. Senior Detail: Traditional L3 roaming relies on CAPWAP tunnels back to the original foreign/anchor WLC. SD-Access deploys a **Distributed Anycast Gateway** across every Fabric Edge node and lets the WLC update only the LISP EID-to-RLOC binding—keeping forwarding optimal and local at the new Edge.', difficulty: 'Senior' },
      { q: 'Does a wireless client trigger a full 802.1X EAP exchange on every inter-Edge roam?', a: 'B1-B2: No, if fast roaming like 802.11r or PMK caching is enabled on the SSID. Senior Detail: Because the same Catalyst 9800 WLC manages both APs within the Fabric Site, PMK/FT keys stay cached on the WLC controller plane. Re-association completes in tens of milliseconds without hitting ISE again—only the LISP RLOC registration updates if the owning Edge switch changed.', difficulty: 'Senior' },
      { q: 'What breaks first during an inter-Edge roam if the LISP Control Plane is reachable but Pub/Sub fails?', a: 'B1-B2: Return traffic keeps going to the old switch for a while, causing brief packet loss. Senior Detail: Without Pub/Sub push notifications (or legacy Map-Notify), remote Edges and Borders rely on map-cache TTL expiry or glean/data-plane triggers to refresh `10.20.10.55/32`. Traffic going **from** the client works immediately, while **return** traffic blackholes at the old Edge—appearing as asymmetric one-way audio or stalled TCP streams.', difficulty: 'Principal' },
      { q: 'How do you handle wireless roaming across two physically separate SD-Access Fabric Sites?', a: 'B1-B2: You either renew the client IP at the new site or link the two WLCs with a mobility tunnel. Senior Detail: A single LISP site boundary does not stretch Anycast L2 pools seamlessly between independent sites by default. You must evaluate whether clients truly require cross-site session persistence (e.g., inter-WLC mobility group anchor/foreign tunnel) vs standard L3 DHCP re-addressing with application-level session reconnect.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Roaming Blackhole Diagnostic Walkthrough',
      objectives: ['Map client state across AP, Edge-1, Edge-2, WLC, and Border', 'Identify asymmetric return-path blackhole'],
      steps: [
        'Write down the exact pre-roam tables (WLC, CP, Border, Edge-1) for client `10.20.10.55` on AP-1/Edge-1.',
        'Simulate a broken Pub/Sub session on Border while WLC updates CP to Edge-2: trace inbound vs outbound ICMP echo packets.',
        'Document the exact 3 CLI commands required to prove stale map-cache on the Border without bouncing the client.'
      ]
    },
    references: [
      { label: 'Catalyst 9800 SD-Access Wireless Guide', url: REFS.sdaWireless },
      { label: 'RFC 9301 — LISP Control Plane', url: REFS.rfc9301 },
      { label: 'Cisco IOS-XE 17.15 LISP Configuration Guide', url: REFS.iosxeLisp }
    ]
  });

  // 4. Fabric Wireless vs FlexConnect / Local Mode
  addTopic(cisco, CAT, SUB_WLIND, {
    id: 'sda5c4-wlind-fabric-vs-flex-local',
    title: 'Fabric Wireless vs FlexConnect / Local Mode: Objective Selection Matrix',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Build an objective, vendor-aligned selection matrix comparing SD-Access Fabric Wireless, FlexConnect (Central/Local switching), and Classic Local Mode so architects avoid forcing Fabric Wireless onto unsuitable remote branches or unmanaged WAN links.',
    tags: ['Fabric Wireless', 'FlexConnect', 'Local Mode', 'Wireless Design', 'SD-Access', 'WAN'],
    overview: 'Not every wireless site belongs in **Fabric Mode**. While Fabric-Enabled Wireless shines on large Catalyst 9000 campuses needing unified wired/wireless SGT policy and optimal local forwarding, **FlexConnect** remains superior for **small WAN-connected branches** needing local survivability during WAN outages, and **Classic Local Mode** still fits brownfield campuses with non-fabric access switches. Architects who ignore these boundaries create fragile branches with zero local survivability.',
    keyConcepts: [
      { term: 'Fabric Wireless Sweet Spot', detail: 'Requires **Fabric Edge Catalyst 9000 switches**, jumbo underlay MTU, and **reliable local/redundant C9800 WLC connectivity**. Delivers Anycast GW, inline VXLAN-GPO SGTs, and zero CAPWAP data hairpinning.' },
      { term: 'FlexConnect Survivability Advantage', detail: 'In **FlexConnect Local Switching + Local Auth**, APs drop client traffic directly onto local branch VLANs and keep authenticating local PSK/MAB/cached-802.1X clients even when the WAN to a centralized data-center WLC goes completely down—something Fabric Wireless **cannot** do.' },
      { term: 'Classic Local Mode Coexistence', detail: 'Ideal when access switches are legacy Catalyst 2960-X/3850 non-fabric models or third-party PoE switches. All traffic tunnels centrally via CAPWAP UDP 5247 to the WLC without changing the wired access switching layer.' }
    ],
    architectureDetails: [
      { term: 'WAN Outage & Branch Risk', title: 'WAN Outage & Branch Risk', detail: 'Placing a small remote warehouse on Fabric Mode pointing to a **remote HQ C9800 across a single MPLS/Internet circuit** turns any 30-second WAN flap into a full Wi-Fi outage. Either deploy a local **eWLC/C9800-L** or use **FlexConnect** with local switching/auth.' },
      { term: 'Over-the-Top (OTT) Wireless Exception', title: 'Over-the-Top (OTT) Wireless Exception', detail: 'During brownfield migrations, Cisco supports **OTT Wireless**—running classic Local Mode CAPWAP data tunnels across an SD-Access fabric underlay/overlay toward a central WLC. Use OTT strictly as a **temporary migration bridge** when APs must join before a building finishes Fabric Edge conversion.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never mix **Fabric Mode** and **FlexConnect** AP tags carelessly on the same Catalyst 9800 SSID expecting identical ACL/SGT behavior: FlexConnect uses **local VLAN + Flex ACLs**, whereas Fabric Mode uses **VN/IP Pool + VXLAN-GPO SGTs**.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Standardize Catalyst 9800 **Policy/Site/RF Tag naming** (`SITE-FAB-*` vs `SITE-FLEX-*`). If a site fails Fabric Wireless readiness gates (MTU, WLC RTT, or AP hardware), reassign its Site Tag cleanly to `SITE-FLEX-*` before go-live without touching RF designs.' }
    ],
    cliConfigs: [
      {
        title: 'Auditing Wireless Mode Tags on Catalyst 9800 (Simulated evidence)',
        label: 'Auditing Wireless Mode Tags on Catalyst 9800 (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 9800-40) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show wireless tag site summary
! Confirm clear separation: SITE-FAB-HQ (Fabric=Enabled) vs SITE-FLEX-BR01 (Local Site=False)
show wireless tag policy summary
! Verify WLAN -> Policy Profile mappings (Fabric VXLAN vs Flex Local VLAN)
show wireless profile policy detailed POL-CORP-FAB | include Fabric|Switching|VLAN|SGT`
      },
      {
        title: 'Verifying FlexConnect Branch vs Fabric Mode APs (Simulated evidence)',
        label: 'Verifying FlexConnect Branch vs Fabric Mode APs (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 9800-40) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ap summary | include Flex|Local|Fabric
show wireless fabric ap summary | count
show wireless profile flex default-flex-profile | include Local Auth|VLAN`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Policy and Site Tags cleanly separate `SITE-FAB-*` (Fabric enabled, VXLAN switching, VN/SGT bound) from `SITE-FLEX-*` (FlexConnect local switching, local VLAN IDs, standalone fallback enabled), with zero APs accidentally placed in mismatched tags.',
    comparisonTable: {
      title: 'Objective Wireless Mode Selection Matrix',
      headers: ['Requirement', 'Fabric Wireless', 'FlexConnect (Local Switch)', 'Classic Local Mode'],
      rows: [
        ['Requires Fabric Edge Switches', 'Yes (Catalyst 9000)', 'No (any PoE switch)', 'No (any PoE switch)'],
        ['Local Survivable Auth on WAN Loss', 'No (needs local WLC)', 'Yes (with Flex local auth)', 'No (needs reachable WLC)'],
        ['Unified Wired/Wireless SGT', 'Native VXLAN-GPO', 'Limited (VLAN/Flex ACL)', 'Central WLC / SXP only'],
        ['Optimal Local East-West Forwarding', 'Yes (direct Edge)', 'Yes (local VLAN)', 'No (hairpins to WLC)'],
        ['Migration Complexity', 'High (Fabric + MTU 9100)', 'Low (standard trunks)', 'Lowest (tunneled)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Remote branch APs configured in Fabric Mode drop all clients whenever WAN jitter exceeds 100 ms',
        causes: ['Control-plane CAPWAP DTLS keepalives to central HQ WLC expire across noisy WAN link.', 'Fabric Wireless mistakenly deployed over WAN without a local eWLC/C9800-L.'],
        resolution: ['Measure WAN RTT/loss and check `show ap name <AP> config general` for CAPWAP retransmit counts.', 'Convert remote branch Site Tag to **FlexConnect Local Switching + Local Auth** or deploy a local WLC inside the branch.']
      },
      {
        symptom: 'FlexConnect branch users receive corporate IP addresses but miss Fabric SGACL micro-segmentation',
        causes: ['FlexConnect APs bypass Fabric Edge VXLAN-GPO encapsulation and drop packets directly onto a local VLAN.', 'No Flex ACL or ISE downloadable ACL applied for branch isolation.'],
        resolution: ['Apply explicit ISE dACLs/Flex ACLs on the FlexConnect Policy Profile or route branch traffic through a local firewall/SXP peer.', 'Document the policy parity gap explicitly in the site Low-Level Design (LLD).']
      }
    ],
    interviewQA: [
      { q: 'What is the single biggest operational reason to choose FlexConnect over Fabric Wireless at a remote branch?', a: 'B1-B2: FlexConnect keeps local Wi-Fi working even when the WAN link to the central controller goes down. Senior Detail: Fabric Wireless requires live CAPWAP control to a Fabric WLC and direct attachment to a Fabric Edge switch. At WAN-connected sites without a local WLC, **FlexConnect Local Switching + Local Auth** delivers standalone survivability and avoids paying for full Fabric Edge infrastructure.', difficulty: 'Senior' },
      { q: 'Can you run Fabric Wireless APs on legacy Catalyst 2960-X or third-party PoE switches?', a: 'B1-B2: No, Fabric Mode APs must plug directly into Catalyst 9000 Fabric Edge switches. Senior Detail: The AP needs to build a VXLAN-GPO tunnel terminating on a Fabric Edge VTEP configured with `INFRA_VN`, LISP, and TrustSec enforcement. Legacy non-fabric switches force you to use **Classic Local Mode (OTT)** or **FlexConnect** until the access closet is refreshed.', difficulty: 'Senior' },
      { q: 'What is Over-the-Top (OTT) Wireless in Cisco SD-Access, and when is it acceptable?', a: 'B1-B2: It is classic tunneled Wi-Fi running temporarily over a new SD-Access network during migration. Senior Detail: OTT encapsulates AP traffic in standard CAPWAP UDP 5247 through the Fabric to a centralized WLC, bypassing Edge VXLAN-GPO. It is useful for **phased brownfield cutovers** when AP models or legacy switches cannot convert immediately, but should not be the permanent end-state because it reintroduces WLC hairpinning and loses Edge SGT enforcement.', difficulty: 'Principal' },
      { q: 'How do you keep Catalyst 9800 policy clean when one controller manages both Fabric HQ and FlexConnect branches?', a: 'B1-B2: Use strict naming conventions separating Fabric tags from FlexConnect tags. Senior Detail: Build distinct Policy Profiles (`POL-*-FAB` with Fabric enabled vs `POL-*-FLEX` with central/local VLAN switching) and distinct Site Tags (`SITE-FAB-*` vs `SITE-FLEX-*`). Never reuse a single Policy Profile across both modes, because Fabric bindings override VLAN mappings and create opaque failures.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Wireless Architecture Decision Scorecard',
      objectives: ['Evaluate 4 distinct enterprise site profiles objectively', 'Document explicit fallback and survivability requirements'],
      steps: [
        'Score four sites: (1) 5,000-user HQ campus, (2) 24x7 factory with legacy 2960-X closets, (3) 40-person WAN retail branch, (4) 300-user regional hub upgrading to C9300.',
        'Assign Fabric Wireless, FlexConnect, or OTT Local Mode to each with 2 technical justifications and 1 risk mitigation.',
        'Write a standardized Tag Naming Convention table for a single C9800 pair managing mixed Fabric and FlexConnect sites.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Wireless Configuration Guide', url: REFS.sdaWireless },
      { label: 'Cisco SD-Access Design Guide (CVD)', url: REFS.sdaCvd },
      { label: 'RFC 5415 — CAPWAP Protocol Specification', url: REFS.rfc5415 }
    ]
  });

  // 5. Industrial SD-Access & Extended Nodes
  addTopic(cisco, CAT, SUB_WLIND, {
    id: 'sda5c4-wlind-industrial-extended-nodes',
    title: 'Industrial SD-Access & Extended Nodes: IE-3400, REP Ring, Policy Extended Node vs L2 Extended',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Extend Cisco SD-Access macro- and micro-segmentation to harsh industrial environments using Catalyst IE-3400 ruggedized switches, contrasting Classic L2 Extended Nodes against Policy Extended Nodes (PEN) and Resilient Ethernet Protocol (REP) rings.',
    tags: ['IE-3400', 'Extended Node', 'Policy Extended Node', 'REP Ring', 'Industrial SD-Access', 'OT'],
    overview: 'Harsh environments—outdoor yards, substations, water plants, and factory floors—cannot house standard rack-mount Catalyst 9300 switches. Cisco extends SD-Access to DIN-rail **Catalyst IE-3400 / IE-3300** hardware using **Extended Nodes**: L2 access switches homed to a parent **Fabric Edge node**. Understanding the critical difference between **Classic Extended Nodes** (policy enforced upstream at the Edge) and **Policy Extended Nodes (PEN)** (native SGT/SGACL + 802.1X/MAB enforced right on the IE-3400) prevents lateral OT east-west blind spots.',
    keyConcepts: [
      { term: 'Classic Extended Node (L2 Only)', detail: 'Acts as a **simple L2 port extender** connected via trunk/EtherChannel (Port-Channel) to one Fabric Edge node. **All Layer 3, Anycast GW, 802.1X/MAB, and SGACL enforcement happen upstream on the parent Fabric Edge**. Local east-west traffic between two ports on the *same* IE-3400 in the same VLAN is **switched locally without Edge SGACL inspection**.' },
      { term: 'Policy Extended Node (PEN)', detail: 'Supported on **IE-3400 / IE-3400H** (and select IE-3300 SKUs): performs **local 802.1X/MAB, local SGT tagging, and local SGACL enforcement** directly in the industrial switch ASIC—closing the intra-switch east-west micro-segmentation gap while keeping L3 Anycast Gateway on the parent Fabric Edge.' },
      { term: 'REP Ring (Resilient Ethernet Protocol)', detail: 'Provides deterministic **sub-50 ms Layer 2 ring recovery** across fiber-linked IE-3400 cabinets along assembly lines or rail corridors—terminating on a dual-homed Fabric Edge pair or redundant uplinks without slow STP convergence.' }
    ],
    architectureDetails: [
      { term: 'Uplink & VLAN Trunk Design', title: 'Uplink & VLAN Trunk Design', detail: 'Extended Nodes connect to the parent Edge via L2 802.1Q trunk carrying only the site-assigned VN VLANs (`VLAN 1021–1025`) plus the **management VLAN (`INFRA_VN` / dedicated Extended Node pool)** so Catalyst Center can discover, provision, and push telemetry to the IE-3400.' },
      { term: 'When to Upgrade to Full Fabric Edge (IE-9300)', title: 'When to Upgrade to Full Fabric Edge (IE-9300)', detail: 'If an industrial zone needs local L3 routed IS-IS uplinks, direct VXLAN-GPO encapsulation, or independent multi-edge ECMP without trunking back to a closet C9300, deploy **Catalyst IE-9300** (or ruggedized enclosure C9300) as a native **Fabric Edge** rather than stretching Extended Node trunks.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Check exact **IE-3400 license tier (Network Essentials vs Network Advantage)** and Catalyst Center compatibility matrix before ordering: **Policy Extended Node** requires Advantage licensing and specific IOS-XE releases. Mixing STP and REP carelessly on the same ring segment causes alternate-port oscillation or loops.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Always onboard new IE-3400 Extended Nodes in **Closed/Monitor (Low-Impact or Open) auth mode** first so legacy PLCs, sensors, and HMIS stay online while profiling populates ISE endpoints; switch to Closed Enforcement strictly one production line at a time during scheduled downtime.' }
    ],
    cliConfigs: [
      {
        title: 'Fabric Edge Parent Port & Extended Node Verification (Simulated evidence)',
        label: 'Fabric Edge Parent Port & Extended Node Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 Parent Edge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show interfaces Port-channel12 trunk
! Confirm only authorized VN VLANs + Extended Node mgmt VLAN allowed
show cdp neighbors Port-channel12 detail | include Device ID|Platform|Software
! Expected: IE-3400-8T2S running supported IOS-XE Extended Node image
show access-session | include Te1/0/12
show cts role-based permissions | include SGT_OT`
      },
      {
        title: 'Catalyst IE-3400 Policy Extended Node & REP Ring Check (Simulated evidence)',
        label: 'Catalyst IE-3400 Policy Extended Node & REP Ring Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst IE-3400 PEN) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show rep topology
! Expected: Segment 10 healthy | Primary Edge / Alt port defined | zero loops
show cts role-based sgt-map all
show access-session interface GigabitEthernet1/3 details
! Confirm PLC MAC authenticated locally via MAB -> SGT 40 (OT_PLC)
show cts role-based counters`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On the IE-3400 PEN, `show rep topology` shows a converged loop-free ring with an alternate port; `show access-session` confirms local MAB authentication assigning `SGT 40` to the PLC; `show cts role-based counters` increments on local east-west enforcement.',
    comparisonTable: {
      title: 'Classic L2 Extended Node vs Policy Extended Node (PEN) vs IE-9300 Fabric Edge',
      headers: ['Capability', 'Classic Extended Node', 'Policy Extended Node (PEN)', 'Full Fabric Edge (IE-9300)'],
      rows: [
        ['Local 802.1X / MAB Auth', 'No (proxied to Edge)', 'Yes (local on IE-3400)', 'Yes (native Edge)'],
        ['Local East-West SGACL', 'No (same-VLAN gap)', 'Yes (ASIC enforced)', 'Yes (ASIC enforced)'],
        ['VXLAN-GPO Encapsulation', 'No (L2 trunk to Edge)', 'No (L2 trunk + CTS SGT)', 'Yes (native VTEP)'],
        ['Routing / IS-IS Underlay', 'No', 'No', 'Yes (full L3 Edge)'],
        ['REP Ring Support', 'Yes', 'Yes (release-dependent)', 'Use L3 routed ring / REP']
      ]
    },
    troubleshooting: [
      {
        symptom: 'IE-3400 Extended Node appears unreachable in Catalyst Center after automated onboarding',
        causes: ['Management VLAN or DHCP relay for the Extended Node pool missing on the parent Edge trunk.', 'Unsupported IOS-XE version or missing Advantage license for PEN mode.'],
        resolution: ['Verify `show interfaces trunk` on the parent Edge confirms the management VLAN is forwarding and DHCP pool leases exist.', 'Console into IE-3400, verify `show version` and `show license summary`, and check reachability to Catalyst Center IP `10.100.1.10`.']
      },
      {
        symptom: 'Two infected Windows HMIs plugged into the same IE-3400 can still SMB-scan each other despite a Deny SGACL',
        causes: ['Switch is provisioned as a **Classic L2 Extended Node** instead of PEN—intra-switch same-VLAN frames never cross the parent Edge.', 'Device is running in Monitor/Open mode without enforcement enabled.'],
        resolution: ['Confirm whether node persona is Classic Extended Node vs PEN in Catalyst Center Provisioning.', 'Upgrade to **PEN** (or split devices across separate SGTs with inline CTS SGACL enforcement / Private VLAN if hardware is legacy IE-2000/3000).']
      }
    ],
    interviewQA: [
      { q: 'What critical security blind spot exists on a Classic L2 Extended Node compared to a Policy Extended Node (PEN)?', a: 'B1-B2: On a classic Extended Node, two devices on the same switch and VLAN can talk directly without passing the security policy on the Edge switch. Senior Detail: Classic Extended Nodes only forward frames up an L2 trunk to the parent Fabric Edge; intra-switch, intra-VLAN traffic is switched locally in hardware and completely bypasses upstream SGACLs. **PEN (IE-3400)** solves this by running 802.1X/MAB, SGT tagging, and inline SGACL enforcement locally in the DIN-rail ASIC.', difficulty: 'Senior' },
      { q: 'Why do industrial Ethernet rings often use REP instead of Rapid-PVST+?', a: 'B1-B2: REP recovers broken fiber links in milliseconds so factory machines do not trip or stop. Senior Detail: Standard STP/RSTP reconvergence can behave unpredictably over multi-hop industrial rings (10–20 switches). **Resilient Ethernet Protocol (REP)** is purpose-built for deterministic ring topologies, achieving **sub-50 ms** failover and cleanly handing off alternate-port blocking to prevent loops.', difficulty: 'Senior' },
      { q: 'Does an Extended Node run LISP or VXLAN directly?', a: 'B1-B2: No, it relies on its parent Fabric Edge switch for all LISP and VXLAN tasks. Senior Detail: Extended Nodes (both Classic and PEN) terminate the overlay at the **parent Fabric Edge**. PEN adds **Cisco TrustSec (CTS)** SGT propagation on the uplink (typically inline 802.1AE/CMD or SXP depending on release/link), keeping Anycast Gateways, LISP EID registration, and VXLAN-GPO on the Edge.', difficulty: 'Senior' },
      { q: 'How should you safely introduce 802.1X/MAB onto running factory PLCs connected to IE-3400 switches?', a: 'B1-B2: Never turn on strict blocking mode right away—start in monitor mode to learn every device first. Senior Detail: Start in **Open/Monitor mode** so ISE profiles OT MAC OUIs, LLDP/CDP, Modbus/EtherNet-IP signatures without dropping packets. Verify static/MAB policy entries with OT engineers, move to **Low-Impact** then **Closed** strictly one cell/line at a time during planned turnarounds with instant port-level rollback.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Securing a 6-Switch Factory REP Ring with Policy Extended Nodes',
      objectives: ['Design REP segment edge ports and trunk VLAN pruning', 'Eliminate same-VLAN HMI-to-PLC lateral movement'],
      steps: [
        'Diagram a 6-switch IE-3400 REP ring dual-homed to a Catalyst 9300 Fabric Edge pair.',
        'Define VLANs and SGTs: `SGT 40 (OT_PLC)`, `SGT 41 (OT_HMI)`, `SGT 42 (OT_Eng_Laptop)` inside `VN_OT_MFG`.',
        'Write the SGACL policy matrix permitting `OT_HMI -> OT_PLC` only on TCP 44818 (EtherNet/IP) and TCP 502 (Modbus) while denying SMB 445 east-west.'
      ]
    },
    references: [
      { label: 'Catalyst IE-3400 Configuration Guide', url: REFS.ie3400Cg },
      { label: 'Cisco Validated Design — Manufacturing OT/IT', url: REFS.mfgCvd },
      { label: 'Cisco SD-Access Compatibility Matrix', url: REFS.sdaCompat }
    ]
  });

  // 6. OT/IT Manufacturing Plant Design with SD-Access
  addTopic(cisco, CAT, SUB_WLIND, {
    id: 'sda5c4-wlind-ot-it-manufacturing',
    title: 'OT/IT Manufacturing Plant Design with SD-Access: Purdue Model, Safety PLC Wired Boundary & SGTs',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Translate the ISA-95 / Purdue Enterprise Reference Architecture (Levels 0–5) into a hardened Cisco SD-Access factory design with explicit wired safety PLC boundaries, IDMZ inspection, zero-trust OT/IT SGT matrices, and deterministic change freezes.',
    tags: ['Purdue Model', 'OT/IT', 'Manufacturing', 'Safety PLC', 'IDMZ', 'SGT', 'SD-Access'],
    overview: 'Convergence of **IT (Enterprise)** and **OT (Operational Technology)** on a factory floor fails when IT engineers treat PLCs like laptops. Real-time motion control, **Safety PLCs (SIL-rated / CIP Safety / PROFIsafe)**, and decades-old HMIs require **deterministic latency, zero unexpected port bounces, and strict Purdue Level separation**. SD-Access excels in manufacturing when **Virtual Networks (VNs)** enforce Purdue zone boundaries, an **IDMZ (Level 3.5)** firewall mediates IT/OT exchanges, and **SGTs** isolate cell-to-cell traffic—while keeping **Safety PLCs on dedicated wired, non-routed segments**.',
    keyConcepts: [
      { term: 'Purdue Levels Mapped to SD-Access', detail: '**Level 0–1 (Sensors/Actuators/PLCs):** Dedicated `VN_OT_CONTROL` on IE-3400 PEN switches (SGTs by production cell/safety zone). **Level 2–3 (HMI/SCADA/MES/Historian):** Separate `VN_OT_OPS` or SGT groups inside OT VN. **Level 3.5 (IDMZ):** Dual-homed firewall/jump host terminating all IT<->OT flows—**never direct VRF leaking** from Corp to PLC. **Level 4–5 (Enterprise/Cloud):** `VN_CORP`.' },
      { term: 'Safety PLC Wired Boundary', detail: 'Safety PLCs (e.g., emergency-stop loops, robotic light curtains) must remain **hard-wired**, isolated from wireless, and protected from **unplanned 802.1X re-auth flaps, dynamic CoA disconnects, or Catalyst Center automated pushes**. Use static MAB with fail-open/critical-auth hold or non-routed dedicated safety VLANs.' },
      { term: 'Cell-to-Cell Micro-Segmentation', detail: 'Using SGTs (`SGT_Cell_A_PLC`, `SGT_Cell_B_PLC`, `SGT_OT_Jump`), ransomware hitting a Windows workstation in Line A cannot reach Line B PLCs or Historian databases—even if devices share a plant-wide IP pool.' }
    ],
    architectureDetails: [
      { term: 'No Direct IT-to-OT Shared Services Leaking', title: 'No Direct IT-to-OT Shared Services Leaking', detail: 'Never leak `VN_CORP` directly into `VN_OT_CONTROL` on the Border router just to save a firewall interface. Force every IT<->OT connection (ERP -> MES, patch server -> WSUS mirror, vendor VPN -> jump host) through a **stateful OT-aware Firewall (IDMZ Level 3.5)** with deep protocol inspection (DPI) for Modbus, S7, OPC-UA, or EtherNet/IP.' },
      { term: 'Deterministic Maintenance & Wireless Exclusion', title: 'Deterministic Maintenance & Wireless Exclusion', detail: 'Handheld barcode scanners and AGVs belong on `VN_OT_WIFI` with explicit rate limiting and firewalling before reaching SCADA. **Never place hard real-time safety interlocks or PROFINET IRT traffic over shared Wi-Fi or dynamic Fabric overlays.**' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'An accidental **Change of Authorization (CoA) re-auth bounce** or Catalyst Center **template re-push** on a running cell switch can halt a multi-million-dollar assembly line. Use **ISE Change Control / read-only maintenance windows** and lock production OT switchport configs outside scheduled plant shutdowns.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Maintain **Critical Auth / Inaccessible Auth Bypass (IAB)** mapped to the device last known-good OT VLAN/SGT so an ISE/WAN outage never drops running PLCs. Keep pre-staged standalone switch config backups stored offline on the plant floor.' }
    ],
    cliConfigs: [
      {
        title: 'OT Safety/PLC Switchport Protection Template (Simulated evidence)',
        label: 'OT Safety/PLC Switchport Protection Template (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst IE-3400 PEN) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface GigabitEthernet1/4
 description SAFETY_PLC_LINE1_STATIC_NO_COA_BOUNCE
 switchport mode access
 switchport access vlan 1040
 authentication host-mode single-host
 authentication event server dead action authorize vlan 1040
 authentication event server alive action reinitialize
 ! Note: Verify OT policy — prefer NO periodic reauth for active safety PLCs
 no authentication periodic
 authentication port-control auto
 mab
 spanning-tree portfast`
      },
      {
        title: 'Verifying IDMZ Level 3.5 Boundary & Zero Direct Leak (Simulated evidence)',
        label: 'Verifying IDMZ Level 3.5 Boundary & Zero Direct Leak (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 Border) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip route vrf VN_OT_CONTROL
! Expected: NO direct routes to VN_CORP (10.20.0.0/16) — default points to IDMZ FW 10.250.35.1
show cts role-based permissions from 50 to 40
! Confirm Corp/IT SGT 50 -> OT_PLC SGT 40 = DENY ALL (must traverse IDMZ FW)
show cts role-based permissions from 45 to 40
! Confirm OT_Jump SGT 45 -> OT_PLC SGT 40 = PERMIT specific industrial ports only`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route vrf VN_OT_CONTROL` proves zero direct VRF leaking to `VN_CORP`, pointing northbound exclusively to the IDMZ firewall (`10.250.35.1`); PLC ports show `no authentication periodic` and `server dead action authorize` to guarantee line uptime.',
    comparisonTable: {
      title: 'Purdue Model Mapped to Cisco SD-Access Constructs',
      headers: ['Purdue Level', 'Typical Assets', 'SD-Access Construct', 'Boundary Control'],
      rows: [
        ['Level 0–1', 'Sensors, Drives, Safety PLCs', 'VN_OT_CONTROL + IE-3400 PEN', 'Wired only, no periodic re-auth'],
        ['Level 2', 'HMIs, Operator Stations', 'VN_OT_CONTROL / SGT_OT_HMI', 'Cell-scoped SGACL matrix'],
        ['Level 3', 'SCADA, Historian, MES', 'VN_OT_OPS', 'ACL/FW inspection to L0–L2'],
        ['Level 3.5 (IDMZ)', 'Jump Hosts, WSUS Mirror, Broker', 'Dedicated Firewall VRF', 'Stateful DPI + MFA bastion'],
        ['Level 4–5', 'ERP, Office Users, SaaS', 'VN_CORP / VN_GUEST', 'Zero direct leak to OT']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Production line stops abruptly every 60 minutes right when ISE re-authenticates ports',
        causes: ['Default `authentication periodic` / `reauthentication-server` timer left enabled on PLC MAB ports.', 'Brief RADIUS timeout during re-auth moved port to Auth-Fail/Guest VLAN.'],
        resolution: ['Disable periodic re-authentication (`no authentication periodic`) on validated static PLC ports after confirming physical port security.', 'Configure `server dead action authorize` and `critical-auth` to retain the OT VLAN/SGT during ISE glitches.']
      },
      {
        symptom: 'Corporate ERP server cannot pull production counts from the Level 3 Historian after SD-Access cutover',
        causes: ['Architect correctly blocked direct VRF leaking, but IDMZ firewall rule or Historian mirror broker was never opened.', 'Asymmetric NAT/routing between Border L3 handoff and IDMZ firewall.'],
        resolution: ['Verify flow hits the **IDMZ Level 3.5 proxy/broker** (`10.250.35.x`), never directly from `VN_CORP` to `VN_OT_CONTROL`.', 'Check stateful firewall drops and verify static/BGP return routes on the Border for both VRFs toward the IDMZ interface.']
      }
    ],
    interviewQA: [
      { q: 'Why should IT and OT Virtual Networks never share direct VRF leaking on an SD-Access Border router?', a: 'B1-B2: Because a normal router cannot inspect industrial commands or stop ransomware payloads crossing from office PCs into factory machines. Senior Detail: Border VRF leaking only checks IP prefixes (L3). Purdue Level 3.5 requires an **IDMZ stateful firewall with industrial DPI** plus jump-host/broker termination so a compromised corporate endpoint can never send malformed Modbus, S7, or CIP packets directly to a PLC.', difficulty: 'Principal' },
      { q: 'Why must Safety PLCs have a strict wired boundary and disabled periodic re-authentication?', a: 'B1-B2: A Wi-Fi glitch or security timer resetting a port could trigger an emergency stop on live machinery. Senior Detail: Safety systems demand deterministic packet timing and zero spurious link/auth flaps. Run them wired inside `VN_OT_CONTROL` with `no authentication periodic`, `server dead action authorize`, and strict change-control freezes—keeping physical access locked in cabinets.', difficulty: 'Senior' },
      { q: 'How do SGTs stop ransomware from spreading across an entire factory floor even inside one OT Virtual Network?', a: 'B1-B2: By tagging each production line separately and blocking machines on Line A from talking to Line B. Senior Detail: Traditional flat OT VLANs allow unlimited east-west SMB/RDP propagation. Assigning per-cell SGTs (`SGT_Cell_A`, `SGT_Cell_B`) on **Policy Extended Nodes (IE-3400)** lets SGACLs allow only legitimate HMI-to-PLC flows within the same cell while dropping lateral cell-to-cell scanning.', difficulty: 'Senior' },
      { q: 'What happens to a factory floor if the WAN link to centralized ISE fails during normal production?', a: 'B1-B2: If critical-auth is configured correctly, running machines keep working without interruption. Senior Detail: Without **ISE survivability** (local PSN at the plant OR `authentication event server dead action authorize`), new or re-authenticating OT devices lose connectivity. For 24x7 plants, deploy **local ISE PSNs on-site** plus critical-auth fail-open into the device safe OT VLAN.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Purdue-Aligned OT/IT SD-Access Segmentation Blueprint',
      objectives: ['Map Levels 0–5 to VNs, SGTs, and IDMZ firewall zones', 'Enforce deterministic PLC uptime safeguards'],
      steps: [
        'Assign synthetic RFC 1918 subnets and VN names for Level 0–2 (`VN_OT_CONTROL`), Level 3 (`VN_OT_OPS`), Level 3.5 (`IDMZ`), and Level 4 (`VN_CORP`).',
        'List 5 mandatory port-hardening rules for a Safety PLC port vs a Corporate Office port.',
        'Draft the approval checklist required before enabling ISE Closed Mode on any active manufacturing line.'
      ]
    },
    references: [
      { label: 'Cisco Validated Design — Manufacturing OT/IT', url: REFS.mfgCvd },
      { label: 'Catalyst IE-3400 Configuration Guide', url: REFS.ie3400Cg },
      { label: 'Cisco ISE 3.3 TrustSec Guide', url: REFS.iseTrustsec }
    ]
  });

  // 7. SD-Access Software Upgrades, ISSU/SWIM Sequencing & Catalyst Center Provisioning Risks
  addTopic(cisco, CAT, SUB_WLIND, {
    id: 'sda5c4-wlind-upgrades-swim-provisioning',
    title: 'SD-Access Software Upgrades, ISSU/SWIM Sequencing & Catalyst Center Provisioning Risks',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Sequence multi-component Cisco SD-Access upgrades (Catalyst Center -> ISE -> WLC -> Control Plane/Border -> Intermediate -> Edge -> Extended Nodes) safely using SWIM, compatibility matrices, and pre/post-checks to prevent provisioning drift.',
    tags: ['SWIM', 'ISSU', 'Upgrades', 'Catalyst Center', 'Compatibility Matrix', 'Provisioning Risk'],
    overview: 'Unlike standalone campus switches, an SD-Access fabric is a **tightly coupled distributed system** spanning **Catalyst Center, ISE, Catalyst 9800 WLC, Border/CP nodes, Intermediate switches, Edge stacks, and Extended Nodes**. Upgrading components out of order—or marking an unsupported IOS-XE release as **Golden Image** in SWIM—can break pxGrid sync, LISP Pub/Sub interoperability, or push unintended CLI overrides during Provisioning.',
    keyConcepts: [
      { term: 'Canonical Upgrade Sequence', detail: '1) **Validate Compatibility Matrix** (exact triplet: Catalyst Center + ISE + IOS-XE). 2) **Catalyst Center** (plus Backup/Assurance check). 3) **ISE** (rolling node upgrade). 4) **Catalyst 9800 WLC** (ISSU/rolling HA). 5) **Fabric Control Plane & Borders** (one at a time, draining traffic). 6) **Intermediate/Core** nodes. 7) **Fabric Edge** stacks (by floor/wave). 8) **Extended Nodes / APs**.' },
      { term: 'SWIM Golden Image & Distribution vs Activation', detail: 'Always separate **Distribute** (copy `.bin` to flash + MD5/space check during business hours) from **Activate** (reload / ISSU during maintenance window). Tag Golden Images explicitly per **hardware family + role** to avoid pushing a C9300 image or wrong license train.' },
      { term: 'Provisioning Drift & Overwrite Risk', detail: 'Clicking **Provision -> Re-provision** on a Border or Edge after manual CLI hotfixes can **silently remove emergency static routes, BGP filters, or interface tweaks** that were not modeled inside Catalyst Center templates. Always audit **Intent vs Running Config** before provisioning.' }
    ],
    architectureDetails: [
      { term: 'ISSU / xFSU Realities in Production', title: 'ISSU / xFSU Realities in Production', detail: 'Extended Fast Software Upgrade (**xFSU**) and **StackWise Virtual ISSU** reduce reload downtime significantly on supported Catalyst 9300/9500/9600 releases, **but only within supported upgrade paths** (no skipping unsupported major boundaries or changing install/bundle mode mid-flight). Always verify ISSU preconditions before promising "zero downtime."' },
      { term: 'Canary Wave Discipline', title: 'Canary Wave Discipline', detail: 'Never push a new Golden Image to 200 closets in one night. Execute **Wave 0 (Lab/IT closet)** -> wait 7 days -> **Wave 1 (1 non-critical building/floor)** -> wait 7 days -> **Wave 2+ (remaining buildings)** while monitoring Assurance Health Scores and LISP/BGP stability.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Verify **flash free space**, **INSTALL mode** (not BUNDLE mode), **Cisco Smart License status**, and **fresh Catalyst Center + ISE backups stored off-box** before every wave. **Never upgrade both redundant Border/CP nodes simultaneously.**' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Retain the previous verified IOS-XE package in flash (`install inactive` cleanup deferred until after bake-in). Capture pre-upgrade `show ip route`, `show lisp ... summary`, `show isis neighbors`, `show bgp summary`, and `show access-session summary` snapshots so rollback (`boot system` / `install rollback`) executes deterministically inside 15 minutes.' }
    ],
    cliConfigs: [
      {
        title: 'Pre-Upgrade Install Mode, Flash & Redundancy Audit (Simulated evidence)',
        label: 'Pre-Upgrade Install Mode, Flash & Redundancy Audit (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show version | include INSTALL|BUNDLE|Version
! Must be INSTALL mode; verify exact target version per SD-Access matrix
dir flash: | include free|packages.conf|.bin
! Ensure >= 2 GB free flash before SWIM Distribute
show install summary
show redundancy | include State|Mode
show isis neighbors
show lisp instance-id 4099 ipv4 publication-subscription summary`
      },
      {
        title: 'Safe Single-Border Post-Activation Verification (Simulated evidence)',
        label: 'Safe Single-Border Post-Activation Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 Border) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip bgp all summary
! Compare prefix counts against pre-change baseline!
show lisp site summary
show cts role-based permissions | count
show environment all | include Status
! Do NOT start Border-2 until Border-1 passes 100% checks + 30 min soak`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Pre-checks confirm `INSTALL` mode, sufficient flash space, active redundancy, and clean LISP/IS-IS/BGP counts; post-activation on Border-1 matches baseline prefix and SGT totals before authorizing Border-2.',
    troubleshooting: [
      {
        symptom: 'SWIM activation fails midway on a Catalyst 9300 stack with insufficient flash or boot variable mismatch',
        causes: ['Old inactive `.pkg` files filled flash, or switch was still running in **BUNDLE mode** instead of INSTALL mode.', 'Image checksum mismatch during distribution over congested WAN link.'],
        resolution: ['Run `install remove inactive` ONLY after confirming current stable boot image (never remove target rollback image prematurely!).', 'Re-distribute via Catalyst Center SWIM during business hours and verify MD5 hash before scheduling Activate.']
      },
      {
        symptom: 'Border router loses custom BGP prefix-list or static leak route immediately after Catalyst Center Re-Provision',
        causes: ['Manual CLI hotfix added outside Catalyst Center **Day-N Template** or Border handoff intent.', 'Re-provision overwrote managed interface/VRF stanzas.'],
        resolution: ['Stop further provisions immediately; restore missing route/filter from pre-change `show running-config` backup.', 'Port every permanent customization into a version-controlled **Composite/Day-N Jinja/Velocity Template** so Catalyst Center owns the true intent.']
      }
    ],
    interviewQA: [
      { q: 'What is the safe upgrade order across Catalyst Center, ISE, WLC, and Fabric switches?', a: 'B1-B2: Start from the management and policy brains first, then controllers, then core/borders, and finally edge switches. Senior Detail: Always lock a verified **Compatibility Matrix** triplet first. Upgrade **Catalyst Center -> ISE -> C9800 WLC -> CP/Borders (one by one) -> Intermediate -> Edge stacks (canary waves) -> Extended Nodes/APs**. Reversing this risks unsupported pxGrid/NETCONF schemas or broken LISP control-plane negotiation.', difficulty: 'Senior' },
      { q: 'Why should SWIM Distribute and SWIM Activate always be scheduled separately?', a: 'B1-B2: Copying big firmware files takes time and can fail; you do not want to waste your short outage window troubleshooting downloads. Senior Detail: Running **Distribute** during business hours validates disk space, WAN throughput, and MD5 checksums with zero traffic impact. **Activate** then executes purely from local flash during the approved change window—cutting window overrun risk dramatically.', difficulty: 'Senior' },
      { q: 'Why is clicking "Re-provision" in Catalyst Center risky on a mature production Border node?', a: 'B1-B2: It can accidentally wipe out manual CLI changes that an engineer added earlier to fix a problem. Senior Detail: Catalyst Center pushes declarative intent from its database + assigned templates. Any undocumented out-of-band CLI tweak on a Border (e.g., emergency BGP filter, static route, MTU tweak) risks overwrite or conflict during provisioning. Enforce **zero unmanaged CLI drift** by putting all persistent rules into Day-N templates.', difficulty: 'Principal' },
      { q: 'What three snapshots must you capture before upgrading a single SD-Access Border node?', a: 'B1-B2: Routing tables, LISP sessions, and full switch configs so you can compare after reboot. Senior Detail: Capture (1) full `show running-config` + `show install summary`, (2) **control-plane baselines** (`show ip bgp all summary` prefix counts, `show isis neighbors`, `show lisp ... pub-sub`, `show cts role-based permissions`), and (3) **off-box Catalyst Center + ISE backups** before touching anything.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Building a 4-Wave SD-Access Upgrade Runbook & Go/No-Go Sheet',
      objectives: ['Design safe canary wave gating', 'Quantify rollback triggers and pre/post diff checks'],
      steps: [
        'Write a sequenced table covering Catalyst Center, ISE (3 nodes), C9800 HA, 2 CP/Borders, 2 Core Intermediate switches, and 24 Edge stacks.',
        'Define 4 automated/CLI **Go/No-Go gates** checked between Border-1 and Border-2.',
        'Specify exact rollback decision threshold (e.g., rollback if Border-1 fails BGP/LISP baseline +15 minutes after boot).'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Compatibility Matrix', url: REFS.sdaCompat },
      { label: 'Catalyst Center 2.3.7 User Guide (SWIM)', url: REFS.catcUg },
      { label: 'Cisco SD-Access Deployment Guide (CVD)', url: REFS.sdaDeploy }
    ]
  });

  // 8. Brownfield-to-SD-Access Coexistence & Phased Migration
  addTopic(cisco, CAT, SUB_WLIND, {
    id: 'sda5c4-wlind-brownfield-coexistence',
    title: 'Brownfield-to-SD-Access Coexistence & Phased Migration: Legacy L2, VLAN Trunking & Cutover Gates',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Plan a zero-big-bang migration from a legacy 3-tier STP campus to Cisco SD-Access using Border L2/L3 Handoffs, parallel VLAN coexistence, IP gateway relocation strategies, and measurable cutover/rollback gates per closet.',
    tags: ['Brownfield Migration', 'L2 Handoff', 'Coexistence', 'VLAN Trunking', 'Cutover Gate', 'SD-Access'],
    overview: 'Very few enterprises have the luxury of a greenfield campus rip-and-replace. **Brownfield-to-SD-Access migrations** succeed or fail during the **6-to-18 month coexistence window** when legacy distribution SVIs, stretched VLANs, and classic APs must talk seamlessly to newly converted Fabric Edge closets. Mastering **Layer 2 Handoffs**, **Layer 3 Fusion Routing**, **split-subnet vs subnet-move patterns**, and **strict STP boundary protection** prevents campus-wide loops and outage cascades.',
    keyConcepts: [
      { term: 'L3 Coexistence (Preferred — Subnet per Building)', detail: 'New Fabric buildings get **fresh Anycast IP pools** (or cleanly moved `/24` subnets with no legacy hosts left behind). Legacy core and SD-Access Border exchange prefixes purely at Layer 3 over BGP/OSPF **L3 Handoff**—zero stretched VLANs, zero STP risk.' },
      { term: 'L2 Border Handoff (Temporary Subnet Stretch)', detail: 'When legacy servers/printers/Wi-Fi force a VLAN to span both old closets and new Fabric Edge closets simultaneously, the **Border node runs an L2 Handoff** mapping the Fabric VN/VLAN onto a trunk facing the legacy core **where the old SVI still acts as gateway** (or vice versa). Must be **strictly time-boxed** and retired once the last closet moves.' },
      { term: 'IP/Gateway Relocation (Flip the Gateway)', detail: 'During L2 Handoff, you migrate access switches one closet at a time; once 100% of closets using VLAN X reside on Fabric Edge nodes, you **shut down the legacy core SVI**, enable the **Anycast Gateway** on the Fabric Edge, and delete the L2 Handoff trunk.' }
    ],
    architectureDetails: [
      { term: 'Preventing Dual-Gateway ARP Conflicts', title: 'Preventing Dual-Gateway ARP Conflicts', detail: 'Never leave **both** the legacy HSRP/VRRP core SVI and the SD-Access Anycast Gateway active on the same stretched VLAN simultaneously—endpoints receive conflicting ARP replies and traffic splits randomly across L2/L3 paths.' },
      { term: 'STP Boundary & BPDU Hygiene', title: 'STP Boundary & BPDU Hygiene', detail: 'On an L2 Handoff port connecting SD-Access Border to a legacy STP core, **treat the legacy side cleanly**: prune VLANs strictly to migrating VLANs only, ensure consistent MST/Rapid-PVST root bridge placement on the legacy core, and **never** connect two different Fabric Edge access ports back into the legacy network.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Legacy access switches cannot be magically upgraded into Fabric Edge nodes if they lack Catalyst 9000 ASIC support (e.g., 2960-X/3750-X). Do **not** mix Fabric Border L2 Handoff with multicast-heavy OT rings without verifying BUM flooding behavior and IGMP snooping ownership.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Maintain a **per-closet rollback sheet**: legacy closet patch panels/uplinks stay labeled and powered in standby during the 24–72 hour soak window. If critical apps break post-cutover, move the closet trunk back to the legacy distribution port and restore old SVI ARP immediately.' }
    ],
    cliConfigs: [
      {
        title: 'SD-Access Border L2 Handoff Verification (Simulated evidence)',
        label: 'SD-Access Border L2 Handoff Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 Border) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show interfaces TenGigabitEthernet1/1/1 trunk
! Verify ONLY actively migrating VLANs (e.g., 1021) permitted toward legacy core
show lisp instance-id 8188 ethernet database
! Check L2 EID MAC registrations bridged across L2 Handoff
show spanning-tree vlan 1021 | include Root|Ten1/1/1
! Ensure ZERO unintended blocking loops or dual-root surprises`
      },
      {
        title: 'Pre-Cutover Legacy SVI Retirement Audit (Simulated evidence)',
        label: 'Pre-Cutover Legacy SVI Retirement Audit (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Legacy Core Distribution) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip arp vlan 1021 | count
! Compare MAC/IP count against Fabric CP LISP database before shutting legacy SVI
show mac address-table vlan 1021 | exclude CPU
show standby brief | include Vl1021
! Confirm HSRP/VRRP active/standby ready for orderly shutdown during Gateway Flip`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Border L2 Handoff trunk carries strictly the migrating VLAN (`1021`) with valid L2 LISP MAC entries and stable STP; `show ip arp` on legacy core decreases cleanly as each closet moves until the final Gateway Flip shuts HSRP cleanly.',
    comparisonTable: {
      title: 'Brownfield Coexistence Strategies Compared',
      headers: ['Strategy', 'Blast Radius', 'IP Changes?', 'Duration', 'Best Use Case'],
      rows: [
        ['L3 Handoff + New IP Pools', 'Lowest (isolated per building)', 'Yes (DHCP renewal)', 'Preferred steady state', 'Campus buildings, office floors'],
        ['L2 Handoff (Legacy GW stays)', 'Medium (shared L2/STP)', 'No (keeps IPs)', 'Temporary (weeks/months)', 'Legacy printers/OT/static IPs'],
        ['L2 Handoff + Gateway Flip', 'High at flip moment', 'No (keeps IPs)', 'Final step of L2 move', 'Retiring legacy core SVIs'],
        ['OTT Wireless Bridge', 'Low–Medium', 'No', 'Temporary migration', 'APs awaiting Fabric Edge swap']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After enabling L2 Handoff for VLAN 1021, hosts randomly lose default gateway reachability every few seconds',
        causes: ['Both legacy HSRP/VRRP SVI (`10.20.10.1`) and Fabric Anycast Gateway (`10.20.10.1`) are active simultaneously.', 'ARP flooding blocked or MAC flapping detected between legacy core and Border.'],
        resolution: ['Immediately shut down the **duplicate gateway** (keep ONLY legacy SVI until 100% of closets move, or disable legacy SVI if cutover is complete).', 'Verify `show mac address-table` and `show lisp ... ethernet` stop reporting MAC flaps.']
      },
      {
        symptom: 'Migrated hosts on Fabric Edge can ping legacy subnet peers, but DHCP requests time out during L2 Handoff',
        causes: ['Edge `ip helper-address` / DHCP relay missing or Option 82 conflicts with legacy core snooping.', 'Broadcast/BUM flooding not enabled on the L2-overlay VLAN inside Catalyst Center.'],
        resolution: ['Confirm **Layer 2 Flooding** is enabled for that specific migrating pool in Catalyst Center during coexistence.', 'Check DHCP snooping trust settings on the Border L2 Handoff trunk and legacy core uplink.']
      }
    ],
    interviewQA: [
      { q: 'Why is L3 coexistence with new IP pools almost always safer than stretching VLANs via L2 Handoff?', a: 'B1-B2: Because keeping old and new networks separated by routers stops STP loops and broadcast problems from spreading. Senior Detail: L2 Handoffs couple legacy STP/HSRP failure domains directly into the SD-Access fabric, require Layer 2 flooding (head-end replication/multicast), and risk dual-gateway conflicts. Pure **L3 Handoff with new Anycast subnets** eliminates those risks whenever endpoints use DHCP.', difficulty: 'Senior' },
      { q: 'What is the danger of forgetting to remove an L2 Handoff after a migration finishes?', a: 'B1-B2: It leaves a hidden permanent bridge between the old and new network that ruins the clean fabric design. Senior Detail: Stale L2 Handoffs expand broadcast domains, consume L2 LISP scale/TCAM, complicate STP troubleshooting, and keep legacy core switches in the critical path. Every L2 Handoff must carry an **expiration date and owner** in the migration tracker.', difficulty: 'Senior' },
      { q: 'Explain the "Gateway Flip" step during a brownfield VLAN migration.', a: 'B1-B2: Once every switch using a VLAN has moved to the new fabric, you turn off the old router gateway and turn on the fabric gateway. Senior Detail: During coexistence, the **legacy core SVI owns the default gateway** while Fabric Edge nodes bridge VLAN X via L2 Handoff. After validating 0 active closets remain on legacy switches, you shut down legacy HSRP/SVIs, promote the **Fabric Anycast Gateway** + DHCP relay on the Edge, verify ARPs/northbound BGP, and decommission the L2 trunk.', difficulty: 'Principal' },
      { q: 'How do you define objective Go/No-Go cutover gates between migration waves?', a: 'B1-B2: Use measurable checks—like packet loss within agreed baseline SLA, working DHCP, and verified pilot users—before moving the next building. Senior Detail: Define written gates: (1) critical apps validated from pilot closet, (2) ISE auth success rate >=99.5% against lab/pilot target, (3) zero unexpected LISP/BGP/STP flaps for 72 hours, (4) NOC has updated Assurance/runbook docs, and (5) rollback owner signed off.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Phased 4-Building Brownfield Cutover Plan',
      objectives: ['Sequence L3 vs L2 Handoff buildings cleanly', 'Design a zero-dual-gateway Gateway Flip checklist'],
      steps: [
        'Assign Building A (DHCP laptops), Building B (static-IP lab gear), Building C (mixed printers + Wi-Fi), and Building D (legacy 2960-X) to appropriate coexistence methods.',
        'Draft exact pre-flip, flip, and 15-minute rollback steps for Building B VLAN 1025 (`10.25.0.0/24`).',
        'Create a 5-point Go/No-Go gate scorecard signed by Network, Security, App Owner, and NOC.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide (Migration & Coexistence)', url: REFS.sdaCvd },
      { label: 'Cisco SD-Access Deployment Guide', url: REFS.sdaDeploy },
      { label: 'RFC 6830 — LISP', url: REFS.rfc6830 }
    ]
  });

  // 9. Operational Monitoring, Assurance Health Scores, Telemetry & Backup/DR for Fabric
  addTopic(cisco, CAT, SUB_WLIND, {
    id: 'sda5c4-wlind-assurance-telemetry-dr',
    title: 'Operational Monitoring, Assurance Health Scores, Telemetry & Backup/DR for Fabric',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Operate Cisco SD-Access proactively by combining Catalyst Center Assurance health scores, streaming telemetry/Syslog/SNMP/NetFlow, external SIEM forwarding, and tested off-box Backup & Disaster Recovery (DR) procedures for Catalyst Center and ISE.',
    tags: ['Assurance', 'Health Scores', 'Streaming Telemetry', 'Backup DR', 'Catalyst Center', 'Day-2 Ops'],
    overview: 'An SD-Access fabric fails silently when operators wait for user tickets instead of reading **control-plane telemetry**. **Catalyst Center Assurance** aggregates Network, Client (Wired/Wireless), and Application health scores using streaming telemetry, Syslog, SNMP, NetFlow/ETA, and ISE pxGrid. Equally critical is **Disaster Recovery**: Catalyst Center is **NOT** in the live forwarding path—existing traffic survives a Catalyst Center outage—but losing backups means losing your entire orchestration database and template intent.',
    keyConcepts: [
      { term: 'Assurance 3-Pillar Health Scores', detail: '**Network Health** tracks CPU/memory/optics/BGP/IS-IS/fabric control-plane state. **Client Health** tracks 802.1X onboarding, DHCP latency, RSSI/SNR, and roaming time. **Application Health** leverages NetFlow/NBAR2/AVC metrics for SaaS and ERP flows. Scores below 7/10 drive targeted triage **before** P1 outages hit.' },
      { term: 'Control-Plane Outage Blast Radius (Catalyst Center Down)', detail: 'If the **Catalyst Center cluster goes completely down**, **existing wired and wireless user forwarding continues running** because IS-IS, LISP, VXLAN, and Border BGP live natively on the switches/WLC. However, you lose Assurance visibility, SWIM, Provisioning, and new automated config pushes until restored.' },
      { term: '3-Node Cluster HA & Off-Box Backup/DR', detail: 'Production enterprises run a **3-node Catalyst Center cluster** for intra-cluster HA plus optional **active/standby Disaster Recovery (DR)** across geographically separate data centers—backed up nightly via **NFS/SSH-SFTP/RSYNC off-box** covering both **Automation DB** and **Assurance Data**.' }
    ],
    architectureDetails: [
      { term: 'External Integration: ITSM & SIEM', title: 'External Integration: ITSM & SIEM', detail: 'Forward Assurance Issues and P1/P2 Syslog/webhook alerts to **ServiceNow/PagerDuty** and **SIEM (Splunk/Sentinel/QRadar)**—filtering noisy informational events so NOC analysts receive actionable alerts (e.g., *LISP CP unreachable*, *Border BGP down*, *DHCP pool >85%*).' },
      { term: 'Backup Integrity & Restore Testing', title: 'Backup Integrity & Restore Testing', detail: 'An untested backup is an assumption, not DR. Schedule automated **daily Automation backups** and **weekly Assurance backups**, monitor backup job failure alerts, encrypt off-box storage, and execute a **tabletop or sandbox restore test** at least annually—especially before major Catalyst Center upgrades.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'High-volume **NetFlow / Streaming Telemetry** toward Catalyst Center requires sizing collector IPs, NTP synchronization (<100 ms drift), and QoS policing so telemetry never congests out-of-band management links or spikes switch CPU on older hardware.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Maintain independent **read-only CLI / SSH jump-host + SNMP/Syslog fallback monitoring** (outside Catalyst Center) so operations remains blind-free if the Catalyst Center cluster itself requires emergency rebuild or DR failover.' }
    ],
    cliConfigs: [
      {
        title: 'Switch Telemetry, Syslog & NetFlow Export Check (Simulated evidence)',
        label: 'Switch Telemetry, Syslog & NetFlow Export Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 Edge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show telemetry ietf subscription all
! Confirm active gRPC/NETCONF subscriptions toward Catalyst Center 10.100.1.10
show flow exporter statistics
show logging | include 10.100.1.10|10.100.1.20
show ntp status | include Clock|stratum|reference
! Accurate NTP is mandatory for cross-node Assurance timeline correlation`
      },
      {
        title: 'Independent Fabric Health Audit (CLI Fallback Without CatC) (Simulated evidence)',
        label: 'Independent Fabric Health Audit (CLI Fallback Without CatC) (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 Border/CP) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show isis neighbors | count UP
show ip bgp all summary | include Established
show lisp instance-id 4099 ipv4 publication-subscription summary
show environment power all
! Baseline scriptable check for external monitoring when CatC is offline`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Telemetry subscriptions show `Valid`/`Active` pushing to Catalyst Center `10.100.1.10`, NTP is synchronized within stratum 2–3, and the fallback CLI script independently confirms IS-IS, BGP, and LISP Pub/Sub health.',
    troubleshooting: [
      {
        symptom: 'Catalyst Center Assurance shows "No Data" or stale health scores for half of a building despite switches being UP',
        causes: ['NTP clock drift exceeding tolerance or blocked telemetry/Syslog/SNMP ports by a management ACL.', 'Catalyst Center Assurance device credentials/SNMPv3 mismatch after password rotation.'],
        resolution: ['Verify `show ntp status` and confirm firewall/ACL permits Syslog (UDP 514), SNMP (UDP 161/162), NetFlow, and gRPC telemetry between switches and `10.100.1.10`.', 'Check Catalyst Center **Inventory Sync Status** and re-validate SNMPv3/CLI credentials.']
      },
      {
        symptom: 'Automated Catalyst Center off-box backup silently fails for 14 consecutive nights',
        causes: ['NFS/SFTP backup target reached disk capacity or rotated SSH keys broke authentication.', 'Backup alert webhook was never routed to NOC ticketing.'],
        resolution: ['Inspect Backup Manager logs, clear/expand off-box storage, and re-test SSH/NFS write permissions.', 'Wire backup-failure events directly to P2 ITSM alert queue—never rely on manual GUI checks.']
      }
    ],
    interviewQA: [
      { q: 'Does a total outage of the Catalyst Center cluster take down live user traffic in SD-Access?', a: 'B1-B2: No, users keep working because all traffic forwarding happens directly on the switches and wireless controllers. Senior Detail: Catalyst Center is a **management/automation plane**, not an inline data-plane or control-plane box. Existing IS-IS, LISP, VXLAN, Border BGP, and active ISE sessions survive. Only provisioning, Assurance visibility, and SWIM halt until Catalyst Center returns (by contrast, losing **ISE** impacts new 802.1X/MAB logins!).', difficulty: 'Senior' },
      { q: 'Why is accurate NTP synchronization critical for SD-Access Assurance troubleshooting?', a: 'B1-B2: Because you need exact matching timestamps to compare logs across switches, wireless controllers, and ISE. Senior Detail: Assurance stitches together events from multiple independent devices (AP roam, Edge SISF, WLC CAPWAP, ISE RADIUS, Border BGP). Clock drift of even a few seconds scrambles event causality and breaks Client 360 timelines and certificate validation.', difficulty: 'Senior' },
      { q: 'Why should an enterprise still keep lightweight CLI/Syslog monitoring outside Catalyst Center?', a: 'B1-B2: If Catalyst Center itself crashes, you still need a backup way to watch the network. Senior Detail: Avoid putting your **only** alerting lens inside the system you are managing. Streaming critical BGP/IS-IS/LISP/PSU traps directly to an independent SIEM/NMS guarantees eyes-on-glass visibility during Catalyst Center upgrades or DR failovers.', difficulty: 'Principal' },
      { q: 'What is the difference between Catalyst Center Automation Backup and Assurance Backup?', a: 'B1-B2: Automation backup saves your network designs and settings; Assurance backup saves historical logs and health graphs. Senior Detail: **Automation backups** (small, daily) protect Intent, Site Hierarchy, templates, SWIM metadata, and credentials—mandatory for DR rebuilds. **Assurance backups** (much larger, weekly) preserve historical analytics/time-series data. Both must reside **off-box** on tested encrypted storage.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Designing an SD-Access Observability & DR Runbook',
      objectives: ['Differentiate data-plane survival vs management-plane loss', 'Specify measurable RPO/RTO targets for CatC and ISE'],
      steps: [
        'Build a failure-impact table showing exact user/admin impact for: (a) Catalyst Center down, (b) ISE PAN down, (c) Single ISE PSN down, (d) Single CP down.',
        'Define RPO/RTO targets, backup frequency, encryption, and off-box location for both Automation and Assurance backups.',
        'List the top 6 critical alerts to route to P1/P2 ITSM without flooding the NOC with noise.'
      ]
    },
    references: [
      { label: 'Catalyst Center 2.3.7 Assurance User Guide', url: REFS.catcAssurance },
      { label: 'Catalyst Center 2.3.7 Admin Guide (Backup & DR)', url: REFS.catcAdmin },
      { label: 'Cisco SD-Access Design Guide', url: REFS.sdaCvd }
    ]
  });

  // 10. SD-Access Licensing, Hardware EoL/Lifecycle & Day-2 Change Control
  addTopic(cisco, CAT, SUB_WLIND, {
    id: 'sda5c4-wlind-licensing-lifecycle-day2',
    title: 'SD-Access Licensing, Hardware EoL/Lifecycle & Day-2 Change Control',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Manage commercial and governance risks across multi-year SD-Access estates: Network/DNA licensing tiers, Smart Licensing (CSSM/SLR), hardware EoL/EoS refresh budgets, and strict Day-2 change-control workflows.',
    tags: ['Licensing', 'DNA Advantage', 'Smart Licensing', 'EoL Lifecycle', 'Change Control', 'Day-2 Ops'],
    overview: 'Technical excellence collapses when a project stalls over **expired subscriptions, wrong license tiers, or End-of-Life (EoL) hardware**. Cisco SD-Access ties key features (**Fabric Edge/Border/CP, Policy Extended Node, TrustSec SGACLs, Catalyst Center Assurance**) to **Network Advantage + DNA Advantage** (or Essentials for limited basic cases—always verify current Cisco ordering guides) using **Smart Licensing Using Policy (SLUP)**. Combine licensing hygiene with a disciplined **Day-2 Change Advisory Board (CAB)** model to keep multi-site fabrics compliant and auditable.',
    keyConcepts: [
      { term: 'Network vs DNA License Split', detail: '**Network Essentials/Advantage** is perpetual hardware entitlement (IS-IS, BGP, LISP, VXLAN basics on Advantage). **DNA Essentials/Advantage** is the **term subscription** (3/5/7 yr) enabling Catalyst Center automation, Assurance analytics, SWIM, and advanced SD-Access orchestration. Never assume renewal terms match hardware refresh cycles.' },
      { term: 'Smart Licensing Using Policy (SLUP)', detail: 'Replaces older strict online-reservation checks with **policy-based reporting** via **CSSM (Cloud)**, **CSLU (On-Prem Satellite)**, or **Specific License Reservation (SLR)** for air-gapped defense/OT factories.' },
      { term: 'EoL / EoS Tracking & Day-2 CAB', detail: 'Track **End-of-Sale (EoS), End-of-SW-Maintenance, and Last Day of Support (LDoS)** directly in Catalyst Center Compliance/Lifecycle views alongside a **CAB risk matrix** separating Standard changes (port auth tweak) from Major changes (Border route-map, SGACL matrix push, SWIM).' }
    ],
    architectureDetails: [
      { term: 'What Happens When DNA Subscription Expires?', title: 'What Happens When DNA Subscription Expires?', detail: 'Per Cisco perpetual/term license design, **live data-plane forwarding (Network Advantage)** continues operating; however, **DNA subscription features** (Catalyst Center Assurance telemetry, automated provisioning, new Day-0 onboarding, support renewals) lose entitlement—leaving operations exposed to audit and security-patching gaps.' },
      { term: 'Air-Gapped & OT Licensing (SLR / CSLU)', title: 'Air-Gapped & OT Licensing (SLR / CSLU)', detail: 'Classified plants and isolated manufacturing sites cannot phone home to `tools.cisco.com`. Plan **CSLU (internal proxy)** or **SLR (offline reservation)** early during procurement so compliance alerts do not surprise security audits.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Ordering **Network Essentials** on a Catalyst 9300/IE-3400 intended as a **Fabric Edge, Border, or PEN** blocks full SD-Access features (requiring RTU upgrade SKUs later at higher cost). Always validate exact BOM SKUs against the **current Cisco SD-Access Ordering/Compatibility Matrix**.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Standardize **git-backed Intent backups** (JSON/Terraform/Ansible exports of IP pools, VNs, SGT matrices, Day-N templates) and require **peer-reviewed CAB tickets + rollback plan** for every matrix change, Border policy edit, or firmware promotion.' }
    ],
    cliConfigs: [
      {
        title: 'Smart Licensing Using Policy (SLUP) Audit (Simulated evidence)',
        label: 'Smart Licensing Using Policy (SLUP) Audit (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show license summary
! Verify: Network Advantage + DNA Advantage Active/In Use
show license status | include Transport|Trust|Policy|Reporting|SLR
! Confirm CSLU / CSSM / Direct / SLR compliance mode
show license usage | include dna|network`
      },
      {
        title: 'Hardware Inventory & Lifecycle Serial Audit (Simulated evidence)',
        label: 'Hardware Inventory & Lifecycle Serial Audit (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show inventory | include NAME|PID|SN
show version | include uptime|Model Number|System Serial|IOS XE
! Cross-reference PID + IOS-XE version against Catalyst Center EoX/Lifecycle report`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show license summary` confirms `network-advantage` and `dna-advantage` active without expired/unregistered anomalies; `show license status` confirms the approved transport mode (CSSM/CSLU/SLR) matching enterprise security policy.',
    troubleshooting: [
      {
        symptom: 'Newly installed Catalyst 9300 cannot be assigned Fabric Edge or Border role during provisioning',
        causes: ['Switch shipped with **Network Essentials** instead of **Network Advantage** license tier.', 'Booted license level not reloaded after applying upgrade PAK/RTU.'],
        resolution: ['Run `show license summary` and `show version | include License Level`.', 'Procure and apply **Advantage** license (`license boot level network-advantage addon dna-advantage`) and schedule reload in maintenance window.']
      },
      {
        symptom: 'Air-gapped plant switches generate persistent Smart Licensing reporting-overdue warnings',
        causes: ['Switch configured for Direct CSSM cloud transport without Internet egress.', 'Offline RUM report export or SLR reservation was never completed.'],
        resolution: ['Configure approved **CSLU on-prem collector** or deploy **SLR (Specific License Reservation)** per offline site security standards.', 'Schedule quarterly offline RUM report upload if using disconnected policy reporting.']
      }
    ],
    interviewQA: [
      { q: 'What is the operational difference between Network Advantage and DNA Advantage in SD-Access?', a: 'B1-B2: Network Advantage is the permanent license on the switch itself; DNA Advantage is the yearly subscription for Catalyst Center automation and monitoring. Senior Detail: **Network Advantage** is perpetual and covers core switch forwarding (IS-IS, BGP, LISP, VXLAN, TrustSec). **DNA Advantage** is a recurring 3/5/7-year subscription required for Catalyst Center orchestration, Assurance, SWIM, and compliance entitlement. Mixing up tiers causes procurement delays or missing features.', difficulty: 'Senior' },
      { q: 'What breaks financially or operationally if you renew hardware on a 7-year cycle but buy 3-year DNA licenses?', a: 'B1-B2: Halfway through the switch life, you get hit with an unexpected budget bill for renewals. Senior Detail: **Co-terminating** (or Enterprise Agreement aligning) DNA terms with hardware refresh windows eliminates surprise OpEx spikes and prevents mid-life loss of Assurance/TAC entitlement. Always show Finance the **5- to 7-year TCO**, not just Year-1 CapEx.', difficulty: 'Principal' },
      { q: 'How do you handle Smart Licensing in an isolated air-gapped factory with zero Internet access?', a: 'B1-B2: Use an internal license server or an offline license file so switches never need to reach the Internet. Senior Detail: Deploy either **Cisco Smart License Utility (CSLU)** inside the management zone with controlled manual RUM file uploads, or **Specific License Reservation (SLR)** for strict zero-connectivity OT/defense zones.', difficulty: 'Senior' },
      { q: 'What Day-2 change-control guardrails prevent accidental campus outages in SD-Access?', a: 'B1-B2: Classify changes by risk, review big ones in advance, and keep a tested rollback plan every time. Senior Detail: Separate **Standard pre-approved changes** (adding single user port profile) from **Normal/Major CAB changes** (SGACL matrix pushes, Border BGP filters, SWIM Golden Images, ISE auth-policy edits). Store exported templates/intent in **Git**, test in a lab/canary closet first, and enforce four-eyes peer review.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: 5-Year SD-Access Licensing, EoL & CAB Governance Matrix',
      objectives: ['Align BOM SKUs with fabric node roles', 'Design low-friction Day-2 change classification'],
      steps: [
        'Build a BOM table specifying Network/DNA license tier for Edge (C9300), Border/CP (C9500), Intermediate (C9500), Industrial PEN (IE-3400), and APs (C9100).',
        'Classify 8 common Day-2 tasks into Standard, Normal, and Emergency CAB tracks with required approver and rollback SLA.',
        'Flag 3 procurement questions to ask before signing a 5-year Enterprise Agreement (EA).'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Compatibility Matrix', url: REFS.sdaCompat },
      { label: 'Catalyst Center 2.3.7 Admin Guide', url: REFS.catcAdmin },
      { label: 'Cisco SD-Access Solution Design Guide', url: REFS.sdaCvd }
    ]
  });


  // =========================================================================
  // SUBCATEGORY 2: sda-troubleshooting-career (10 topics: sda5c4-ops-*)
  // =========================================================================

  // 11. Systematic L1-to-L7 SD-Access Troubleshooting Methodology
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sda5c4-ops-l1-l7-methodology',
    title: 'Systematic L1-to-L7 SD-Access Troubleshooting Methodology (Underlay to Border)',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Replace ad-hoc guesswork with a deterministic 5-plane SD-Access troubleshooting sequence—Underlay (L1–L3) -> Endpoint Onboarding/ISE -> LISP Control Plane -> VXLAN/Policy Data Plane -> Border/Fusion/App—minimizing MTTR during multi-layer campus incidents.',
    tags: ['Troubleshooting', 'Methodology', 'Underlay', 'LISP', 'VXLAN', 'Policy', 'Border'],
    overview: 'When a user ticket says "the network is slow" or "I cannot reach the ERP," junior engineers jump straight to random packet captures or rebooting switches. In **Cisco SD-Access**, every packet depends on **five stacked planes**. A bottom-up discipline—**1) Underlay, 2) Auth/ISE/DHCP, 3) LISP Control Plane, 4) VXLAN & SGT Policy, 5) Border/Fusion/L4–L7**—proves or eliminates each layer in seconds with targeted CLI commands before escalating.',
    keyConcepts: [
      { term: 'Plane 1 — Underlay (L1–L3)', detail: 'Check optics, CRC errors, **IS-IS adjacencies**, Loopback0 RLOC reachability (`ping`/`traceroute`), **BFD** state, and **jumbo MTU (>=9100 / DF-bit test)**. If the underlay drops packets, *every* overlay symptom above it is noise.' },
      { term: 'Plane 2 — Onboarding & Identity (L2/AAA)', detail: 'Verify `show access-session`, **802.1X/MAB** result, **ISE PSN** reachability, **VN/VLAN & SGT assignment**, **SISF device-tracking** binding, and **DHCP relay/lease**. An endpoint without a valid IP+VN+SGT cannot register cleanly into LISP.' },
      { term: 'Plane 3–5 — LISP, VXLAN/Policy & Border', detail: '**Plane 3 (LISP):** Database on Edge -> Server HTDB on CP -> Map-Cache on remote Edge/Border. **Plane 4 (VXLAN/SGT):** `show nve peers`, SGACL deny counters, CoPP drops. **Plane 5 (Border/Fusion):** `show ip bgp all summary`, VRF-Lite handoff, firewall/NAT/app ports (L4–L7).' }
    ],
    architectureDetails: [
      { term: 'Fast Bisection Rule: Blast Radius First', title: 'Fast Bisection Rule: Blast Radius First', detail: 'Before typing a single `show` command, ask three scoping questions: **(1) One port, one closet, one building, or whole site?** (2) **Wired, wireless, or both?** (3) **Same VN, cross-VN, or external DC/Internet?** A single-user failure points to Plane 2; a whole-building failure points to Plane 1/Edge; cross-VN/Internet only points to Plane 5.' },
      { term: 'Leveraging Catalyst Center Client 360 & Path Trace', title: 'Leveraging Catalyst Center Client 360 & Path Trace', detail: 'Use **Assurance Client 360** to grab onboarding timelines quickly (AAA vs DHCP vs RF), then **Path Trace** (including ACL/SGACL check) to visualize exact underlay/overlay hops—**always confirm suspicious findings directly on IOS-XE CLI** during P1 incidents.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never run broad unfiltered `debug lisp` or `debug dot1x all` on a busy Edge or CP node during production peak—CPU spikes can drop live IS-IS/BFD hellos! Always use **conditional/filtered debugging**, **EPC (Embedded Packet Capture)**, or **WLC radioactive traces**.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Record every diagnostic state mutation (e.g., temporary EPC capture, ACL counter check, port bounce) in the incident timeline and remove all captures/debugs immediately (`no monitor capture`, `undebug all`) once evidence is saved.' }
    ],
    cliConfigs: [
      {
        title: '5-Plane Rapid Health Triage Script (Edge Node) (Simulated evidence)',
        label: '5-Plane Rapid Health Triage Script (Edge Node) (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 Edge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Plane 1 (Underlay): IS-IS + RLOC + Jumbo MTU
show isis neighbors
ping 10.100.0.1 source Loopback0 size 8972 df-bit repeat 5
! Plane 2 (Identity/Host): 802.1X/MAB + SISF + DHCP
show access-session interface GigabitEthernet1/0/10 details
show device-tracking database interface GigabitEthernet1/0/10
! Plane 3 (LISP): Local EID registration + Map-Cache lookup
show lisp instance-id 4099 ipv4 database 10.20.10.25/32
show lisp instance-id 4099 ipv4 map-cache 198.51.100.40/32
! Plane 4 (VXLAN + SGT Policy): Tunnel + SGACL drops
show nve peers
show cts role-based counters | exclude 0.*0.*0`
      },
      {
        title: 'Plane 5 Border & End-to-End L4/L7 Verification (Simulated evidence)',
        label: 'Plane 5 Border & End-to-End L4/L7 Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 Border) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip bgp vpnv4 all summary
show ip route vrf VN_CORP 198.51.100.40
show lisp instance-id 4099 ipv4 server 10.20.10.25/32
! Verify reverse return path exists before blaming remote firewall/app
show platform hardware fed switch active fwd-asic drops exceptions | exclude 0$`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Running this exact 5-plane checklist isolates the faulty layer in under 5 minutes—passing Plane 1 (MTU 8972 DF OK, IS-IS UP) through Plane 4 (`nve peers` UP, zero SGACL drops) narrows any remaining failure cleanly to Plane 5 Border routing or L4–L7 firewall/server.',
    comparisonTable: {
      title: 'Symptom Scope -> Starting Troubleshooting Plane',
      headers: ['Observed Scope', 'Most Likely Plane', 'First CLI Command'],
      rows: [
        ['Whole building disconnects', 'Plane 1 (Underlay / Link / Power)', 'show isis neighbors; show bfd neighbors'],
        ['Single PC gets 169.254.x.x', 'Plane 2 (Auth / SISF / DHCP)', 'show access-session; show device-tracking db'],
        ['Works inbound, drops return', 'Plane 3 (LISP Stale Cache)', 'show lisp instance-id <IID> ipv4 map-cache'],
        ['Ping works, TCP 445/443 drops', 'Plane 4 (SGACL / MTU / FW)', 'show cts role-based counters; DF-bit ping'],
        ['Same-VN OK, DC/Internet fails', 'Plane 5 (Border / BGP / VRF)', 'show ip bgp all summary; show ip route vrf']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Engineers spend 45 minutes inspecting Border BGP when only one floor printer cannot reach the print server',
        causes: ['Skipped blast-radius scoping (Plane 1–2 vs Plane 5).', 'Assumed overlay routing issue before verifying single-port MAB/SGT/DHCP.'],
        resolution: ['Enforce the **3 scoping questions** on every bridge call: scope, wired/wireless, intra-VN/external.', 'Always verify Plane 2 (`show access-session` + `show device-tracking`) on single-endpoint incidents before escalating to Core/Border teams.']
      },
      {
        symptom: 'Unfiltered debug enabled on a Control Plane node causes brief fabric-wide control flap',
        causes: ['High-rate LISP/RADIUS debug output spiked CP switch CPU, delaying BFD/IS-IS keepalives.'],
        resolution: ['Execute `undebug all` immediately from console/OOB.', 'Use **scoped conditional debugs**, `terminal no monitor`, or **EPC packet captures** bounded by ACL and buffer size.']
      }
    ],
    interviewQA: [
      { q: 'Walk me through your first 5 minutes troubleshooting a reported SD-Access outage.', a: 'B1-B2: First I check how many users are affected, then test bottom-up from cables and underlay routing up to user login, overlay tunnels, security tags, and border routing. Senior Detail: Start with **blast-radius scoping** (one port vs building vs site, intra-VN vs external). Then walk the 5 planes sequentially: (1) IS-IS/BFD/MTU 9100 underlay, (2) 802.1X/ISE/SISF/DHCP, (3) LISP DB/Server/Map-Cache, (4) VXLAN NVE & SGACL drop counters, (5) Border BGP/VRF-Lite/Firewall.', difficulty: 'Senior' },
      { q: 'Why must underlay MTU be checked early even if small pings pass completely fine?', a: 'B1-B2: Small pings fit inside standard packets, while real apps carrying full-size packets get dropped silently by tunnel headers. Senior Detail: VXLAN-GPO adds **50+ bytes** (up to 70+ with VLAN/MACsec) of outer encapsulation. If an intermediate switch drops back to MTU 1500, ICMP 64-byte pings and SSH banners succeed while HTTPS, SMB, and AD Kerberos silently stall. A single `df-bit` jumbo ping proves Path MTU instantly.', difficulty: 'Senior' },
      { q: 'What is the safest way to capture packets on a busy Fabric Edge switch without hurting CPU?', a: 'B1-B2: Use a small hardware packet capture filtered to just one IP address instead of turning on broad debugs. Senior Detail: Use **Embedded Packet Capture (EPC)** with a tight ACL match (`monitor capture ... match ipv4 host ...`) and bounded circular buffer, or SPAN to an external analyzer—never run unfiltered `debug` on active LISP/AAA CPUs.', difficulty: 'Senior' },
      { q: 'How do Catalyst Center Assurance and IOS-XE CLI complement each other during a P1 incident?', a: 'B1-B2: Assurance helps you spot the problem fast on a visual timeline, and CLI proves the exact live state on the switch. Senior Detail: Assurance excels at historical correlation (when did it start, which OS/AP/client group is affected?). During live P1 triage, streaming telemetry can lag 30–120 seconds, so always confirm active forwarding, map-cache, and hardware drops directly via **real-time IOS-XE CLI**.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Building a One-Page NOC 5-Plane Triage Card',
      objectives: ['Standardize Tier-1/2 escalation evidence', 'Eliminate blind Border escalations'],
      steps: [
        'Create a printable 5-row escalation card mapping Plane 1 through Plane 5 to exact IOS-XE commands.',
        'Include 3 mandatory evidence attachments required before Tier-1 may page the Principal SD-Access on-call.',
        'Add an explicit red-box warning prohibiting unfiltered `debug` on production CP/Border nodes.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Deployment Guide', url: REFS.sdaDeploy },
      { label: 'Catalyst Center 2.3.7 Assurance Guide', url: REFS.catcAssurance },
      { label: 'Cisco IOS-XE 17.15 LISP Guide', url: REFS.iosxeLisp }
    ]
  });

  // 12. Endpoint Onboarding Failure Triage
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sda5c4-ops-endpoint-onboarding-triage',
    title: 'Endpoint Onboarding Failure Triage: 802.1X/MAB/ISE, SISF, DHCP & LISP Registration',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Diagnose every link in the wired SD-Access endpoint onboarding chain—link-up -> 802.1X/MAB -> ISE PSN authorization -> VLAN/SGT push -> SISF IP glean -> DHCP Relay/Offer -> LISP EID registration—pinpointing exact failure signatures.',
    tags: ['Onboarding', '802.1X', 'MAB', 'ISE', 'SISF', 'DHCP', 'LISP Registration'],
    overview: 'A single broken link in the **7-step onboarding chain** leaves an endpoint stuck on `169.254.x.x` (APIPA) or `Authorized` with zero connectivity. Unlike classic VLAN access ports, SD-Access requires **both authentication success (ISE) AND dynamic control-plane registration (SISF -> LISP)** before packets can enter or exit the overlay.',
    keyConcepts: [
      { term: 'Step 1–3: Auth & Authorization (IBNS 2.0 -> ISE)', detail: 'Port comes up -> Edge triggers **802.1X (EAP)** then **MAB** -> ISE PSN evaluates policy -> returns `Access-Accept` with **Tunnel-Private-Group-ID (VLAN/VN mapping)** + **Cisco-AVPair `cts:security-group-tag` (SGT)** (and optional dACL). Watch for `AuthZ Failed`, `No Response`, or missing VLAN-to-VN binding.' },
      { term: 'Step 4–5: SISF (Switch Integrated Security Features) & DHCP', detail: 'Edge switch snoops ARP/DHCP/ND via **SISF (Device Tracking)** to learn the endpoint MAC-to-IP binding and prevent IP spoofing. **DHCP Relay** on the Anycast SVI forwards `DHCPDISCOVER` inside the correct **VRF + GIADDR** (with Option 82 / `ip dhcp relay source-interface`) to the DHCP server.' },
      { term: 'Step 6–7: LISP EID Local DB -> Control Plane', detail: 'Once SISF binds the endpoint IP (state `REACHABLE` / `VERIFIED`), the Edge switch registers `IP/32` into its **LISP database** and sends a **Map-Register** to both Control Plane nodes. If SISF shows `NO IP` or `INCOMPLETE`, LISP **never** registers the host!' }
    ],
    architectureDetails: [
      { term: 'Classic Trap: "Auth Success" Yet APIPA 169.254.x.x', title: 'Classic Trap: "Auth Success" Yet APIPA 169.254.x.x', detail: 'When `show access-session` says `Authc Success` and `Authorized`, ISE is innocent! The fault is almost always **VLAN-to-SGT/VN mismatch**, **missing DHCP scope/helper on the Border/Edge**, **blocked Option 82 return**, or **DHCP server lacking a return route to the Anycast subnet**.' },
      { term: 'Classic Trap: Static IP Silent Host Fails SISF', title: 'Classic Trap: Static IP Silent Host Fails SISF', detail: 'Devices with **static IPs** send no DHCP packets. If they do not emit ARP/GARP after link-up, SISF never learns their IP, so LISP never registers the `/32`—leaving them completely unreachable from remote switches until they transmit traffic or ARP probing runs.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Verify **switch-to-ISE RADIUS shared secret**, **PSN reachability in correct VRF/GRT**, and **clock sync (for EAP-TLS certificates)**. Never leave ports permanently on `authentication open` after debugging—always restore the approved Closed/Low-Impact template.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture `show access-session interface <int> details`, `show device-tracking database interface <int>`, and **ISE Live Logs** failure code before touching switchport configs. If a new ISE policy rule breaks a closet, roll back the **single policy set change** on ISE PAN instead of editing 50 switchports.' }
    ],
    cliConfigs: [
      {
        title: 'Step-by-Step Onboarding Check on Fabric Edge (Simulated evidence)',
        label: 'Step-by-Step Onboarding Check on Fabric Edge (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 Edge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show access-session interface GigabitEthernet1/0/14 details
! Check: Status=Authorized | Method=dot1x/mab | VLAN=1021 | SGT=10 | IP=10.20.10.25
show aaa servers | include Server|State|timeouts
! Confirm ISE PSN (10.100.1.21) State=UP, zero incrementing timeouts
show device-tracking database interface GigabitEthernet1/0/14
! Confirm MAC + IP 10.20.10.25 state REACHABLE (learned via DHCP/ARP)
show lisp instance-id 4099 ipv4 database 10.20.10.25/32
! Confirm Local EID entry registered!`
      },
      {
        title: 'DHCP Relay & Anycast SVI Return-Path Verification (Simulated evidence)',
        label: 'DHCP Relay & Anycast SVI Return-Path Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 Edge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show running-config interface Vlan1021
! Confirm: ip vrf forwarding VN_CORP | ip address 10.20.10.1 255.255.254.0 | ip helper-address 198.51.100.60
show ip dhcp snooping statistics
! Watch for dropped untrusted packets or Option 82 mismatch
show lisp instance-id 4099 ipv4 server | include 10.20.10.25`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show access-session` displays `Authorized` with VLAN `1021` and `SGT 10`; `show device-tracking database` displays `10.20.10.25` `REACHABLE`; `show lisp ... database` confirms the Edge registered `10.20.10.25/32` into CP.',
    troubleshooting: [
      {
        symptom: 'Port shows `Authorized` in VLAN 1021, but client receives `169.254.x.x` (no DHCP lease)',
        causes: ['DHCP server (`198.51.100.60`) lacks a matching scope or return route to `10.20.10.0/23` via the Border.', 'Relay Option 82 (`giaddr`) rejected or dropped by DHCP snooping / firewall.'],
        resolution: ['Test reachability from Edge SVI VRF: `ping vrf VN_CORP 198.51.100.60 source Vlan1021`.', 'Check DHCP server logs for `DHCPDISCOVER` arrival and verify scope + relay agent (`relay-information`) compatibility.']
      },
      {
        symptom: '802.1X EAP-TLS succeeds yesterday, suddenly fails with `Authc Failed` across all Windows laptops today',
        causes: ['Expired ISE EAP server certificate or intermediate CA trust chain mismatch.', 'AD/PKI service disruption or NTP clock skew exceeding certificate validity window.'],
        resolution: ['Read exact failure reason code in **ISE RADIUS Live Logs** (e.g., *Certificate Expired*, *User Not Found*, *OCSP Failure*).', 'Verify `show ntp status` on Edge/ISE and inspect ISE System Certificate expiration dates.']
      }
    ],
    interviewQA: [
      { q: 'An SD-Access port shows "Authorized" with the right VLAN and SGT, yet the PC gets 169.254.x.x. Where do you look next?', a: 'B1-B2: Authentication already worked, so I check DHCP relay, the DHCP server scope, and whether return routes reach the switch gateway. Senior Detail: Verify `ip helper-address` inside the correct VRF SVI, ping the DHCP server *sourced from the Anycast SVI* (`ping vrf VN_CORP ... source Vlan1021`), check `show ip dhcp snooping statistics` for Option 82 drops, and verify the DHCP server has an active scope + return route through the Border.', difficulty: 'Senior' },
      { q: 'Why does a healthy SISF (Device Tracking) database matter so much in SD-Access?', a: 'B1-B2: It is how the access switch learns a device IP address so it can advertise that device to the rest of the fabric. Senior Detail: The Edge switch only registers an endpoint `/32` or `/128` into the **LISP Control Plane** after **SISF** observes and validates its MAC-to-IP binding (via DHCP/ARP/ND). If SISF drops or misses the entry, the host is invisible to remote Edge switches and Border nodes.', difficulty: 'Senior' },
      { q: 'How do you quickly distinguish an ISE timeout from an ISE explicit Reject on a Catalyst 9300 Edge?', a: 'B1-B2: Check `show aaa servers` for timeouts versus `show access-session` and ISE Live Logs for reject reasons. Senior Detail: **RADIUS Timeouts** (`show aaa servers` dead/timeout counters rising) point to network reachability, firewall UDP 1812/1813 blocks, or wrong **shared secret**. **Explicit Reject** (`Authc Failed` / `AuthZ Failed`) proves packets reached ISE—open **ISE Live Logs** for the exact policy/cert/AD error code.', difficulty: 'Senior' },
      { q: 'Why do Option 82 / DHCP relay issues appear more often in SD-Access than in classic VLANs?', a: 'B1-B2: Because every switch acts as a DHCP relay using virtual gateways across VRFs, so strict DHCP servers sometimes reject the extra info. Senior Detail: In SD-Access, Anycast Gateways use `ip dhcp relay information option` (including VRF/sub-option VPN-ID/link-selection) so the DHCP server replies back to the exact **owning Edge RLOC/source interface** rather than an arbitrary Edge sharing the same Anycast IP. Legacy firewalls/servers unaware of Option 82 sub-options silently drop replies.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Fault-Injection Walkthrough on the 7-Step Onboarding Chain',
      objectives: ['Map exact CLI evidence to each broken step', 'Prevent misattributing DHCP faults to ISE'],
      steps: [
        'Build a 7-row diagnostic matrix: Link, 802.1X/MAB, ISE AuthZ, VLAN/SGT, SISF, DHCP, LISP Reg.',
        'For each row, list: (1) Exact symptom seen by user, (2) Winning `show` command, (3) Expected vs Broken output.',
        'Trace what happens when Option 82 `link-selection` is stripped by an intermediate firewall.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Deployment Guide', url: REFS.sdaDeploy },
      { label: 'Cisco IOS-XE 17.15 LISP Configuration Guide', url: REFS.iosxeLisp },
      { label: 'Cisco ISE 3.3 TrustSec Guide', url: REFS.iseTrustsec }
    ]
  });

  // 13. Silent Host, Asymmetric Routing & Stale Map-Cache Incident Playbook
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sda5c4-ops-silent-host-asymmetric-lisp',
    title: 'Silent Host, Asymmetric Routing & Stale Map-Cache Incident Playbook',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Resolve the three subtlest SD-Access control-plane incidents—silent static-IP hosts missing from LISP HTDB, asymmetric multi-border/dual-path routing dropping stateful firewall flows, and stale LISP map-cache entries causing one-way blackholes.',
    tags: ['Silent Host', 'Stale Map-Cache', 'Asymmetric Routing', 'LISP', 'SISF', 'Playbook'],
    overview: 'Once underlay and authentication pass, the hardest production tickets in SD-Access are **intermittent, directional LISP bugs**. A **silent host** receives zero traffic until someone pings *out* from it. A **stale map-cache** sends return packets to last week\'s Edge switch after a move or roam. And **asymmetric dual-border routing** silently breaks stateful firewalls along the campus perimeter. This playbook gives deterministic commands to isolate all three.',
    keyConcepts: [
      { term: 'Silent Host (Static IP / Receive-Only)', detail: 'Badge readers, paging amplifiers, or OT sensors configured with static IPs that wait passively for polling send **zero ARP/DHCP packets** after boot. Without **L2 Flooding** + **Unknown Unicast ARP glean** (or SISF `arp-probe` / static binding), the CP has no `/32` entry and returns a negative reply.' },
      { term: 'Stale Map-Cache (Ghost Host)', detail: 'When an endpoint moves rapidly between Edge-1 and Edge-2 (or roams Wi-Fi) and a **Pub/Sub update or Map-Notify** is lost, Edge-1 or the Border keeps forwarding traffic to the **old RLOC** until cache TTL expires—creating **one-way packet loss**.' },
      { term: 'Asymmetric Dual-Border / Firewall Drop', detail: 'Traffic exits via **Border-1 -> FW-1** (stateful session table created on FW-1), but BGP MED/local-pref or missing ECMP alignment returns inbound traffic via **FW-2 -> Border-2**. Unclustered firewalls drop the return `SYN-ACK` silently.' }
    ],
    architectureDetails: [
      { term: 'Silent Host Permanent Engineering Fixes', title: 'Silent Host Permanent Engineering Fixes', detail: 'Prefer **DHCP reservations** over static IPs whenever possible so SISF learns IP immediately. For mandatory static-IP silent hosts, enable **L2 Flooding on the pool** (triggers ARP broadcast across Edge nodes) OR configure **static EID/IP tracking** (for critical fixed devices) and verify Edge-to-CP `arp` glean support.' },
      { term: 'Diagnosing Stale Map-Cache Without Guessing', title: 'Diagnosing Stale Map-Cache Without Guessing', detail: 'Compare **three places simultaneously** for the target `/32`: (1) **CP Server Table** (`show lisp ... server`), (2) **Current Owning Edge DB** (`show lisp ... database`), and (3) **Source Edge / Border Map-Cache** (`show lisp ... map-cache`). Any RLOC mismatch between CP and source Map-Cache proves stale cache.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Clearing LISP map-cache globally (`clear lisp ... map-cache *`) on a loaded Border triggers a **control-plane re-resolution storm**. Always clear **strictly the single affected `/32` prefix** (`clear lisp ... map-cache 10.20.10.25/32`) only after recording the stale state for Cisco TAC.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'For dual-border firewall asymmetry, deploy **Active/Active HA firewalls with synced state** OR **deterministic BGP AS-Path prepend / Local-Pref** pinning outbound and inbound flows for each VN onto the same active Border+Firewall pair while keeping the peer strictly hot standby.' }
    ],
    cliConfigs: [
      {
        title: 'Silent Host vs Stale Map-Cache 3-Node Compare (Simulated evidence)',
        label: 'Silent Host vs Stale Map-Cache 3-Node Compare (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 CP / Border) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! 1) On Control Plane (authoritative HTDB):
show lisp instance-id 4099 ipv4 server detail 10.20.10.77/32
! -> Missing? Silent host! Present with RLOC 10.100.0.12? Check Border cache!

! 2) On Border / Remote Edge (cached forwarding decision):
show lisp instance-id 4099 ipv4 map-cache 10.20.10.77/32
! -> Shows OLD RLOC 10.100.0.11? STALE MAP-CACHE!

! 3) Targeted remediation (single /32 ONLY after evidence capture):
clear lisp instance-id 4099 ipv4 map-cache 10.20.10.77/32`
      },
      {
        title: 'Checking Silent Host ARP Glean & Border Asymmetry (Simulated evidence)',
        label: 'Checking Silent Host ARP Glean & Border Asymmetry (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 Edge / 9500 Border) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! On Edge hosting static IP device:
show ip arp vrf VN_CORP 10.20.10.77
show device-tracking database interface GigabitEthernet1/0/22
! Verify Border BGP best-path symmetry (Border-1 vs Border-2):
show ip bgp vpnv4 vrf VN_CORP 198.51.100.0/24
show lisp instance-id 4099 ipv4 map-cache 0.0.0.0/0`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Comparing CP `server detail` (RLOC `10.100.0.12`) against Border `map-cache` (RLOC `10.100.0.11`) proves stale cache definitively; executing targeted `clear lisp ... 10.20.10.77/32` forces instant re-resolution to `10.100.0.12` with zero blast radius.',
    troubleshooting: [
      {
        symptom: 'A static-IP badge reader stops responding after every power cycle until a technician pings *out* from its local web console',
        causes: ['Device is a **silent host** emitting zero DHCP/ARP packets post-link-up; SISF never learns the IP, so LISP has no `/32` registration.', 'L2 Flooding disabled on the subnet pool, blocking remote ARP glean discovery.'],
        resolution: ['Convert the device to **DHCP reservation** (best long-term fix) or enable **L2 Flooding** strictly on the dedicated IoT/building pool.', 'Confirm `show device-tracking` learns the host via active probing or manual test ARP from Edge SVI (`ping vrf VN_CORP 10.20.10.77`).']
      },
      {
        symptom: 'TCP sessions to Data Center hang after `SYN`, while ICMP ping sporadically works via one Border',
        causes: ['Asymmetric exit/entry paths across **Border-1/FW-1** (outbound) and **Border-2/FW-2** (inbound) where firewalls are not sharing session state.'],
        resolution: ['Compare outbound LISP border preference against inbound BGP `AS-PATH` / `LOCAL_PREF` / `MED` on both Borders.', 'Align both directions to the same active FW cluster or enable **stateful HA sync** between FW-1 and FW-2.']
      }
    ],
    interviewQA: [
      { q: 'What is a "silent host" in Cisco SD-Access, and why did it work fine on a legacy VLAN?', a: 'B1-B2: It is a static-IP device that never talks first; on an old VLAN switches flooded ARP to find it, whereas SD-Access relies on learning devices dynamically first. Senior Detail: Legacy VLANs flood ARP across all trunks, waking passive endpoints naturally. SD-Access replaces L2 flooding with **SISF + LISP control-plane lookup**. If a static-IP host sends zero packets after link-up, SISF learns nothing and LISP has no `/32`—requiring **DHCP reservations**, **L2 Flooding**, or **ARP glean**.', difficulty: 'Senior' },
      { q: 'How do you prove a stale LISP map-cache beyond doubt in 30 seconds?', a: 'B1-B2: Compare the switch where the device is right now against the Control Plane and the Border cache—if the Border points to an old switch, it is stale. Senior Detail: Pull three outputs side by side: (1) Edge DB (`show lisp ... database`), (2) CP HTDB (`show lisp ... server detail`), and (3) Remote Edge/Border (`show lisp ... map-cache`). A mismatched RLOC proves stale cache; always capture evidence **before** running a single-prefix `clear lisp ... /32`.', difficulty: 'Senior' },
      { q: 'Why should you never run a wildcard `clear lisp ... map-cache *` on a busy Border during peak hours?', a: 'B1-B2: Clearing every entry at once forces the router to ask the Control Plane for thousands of addresses simultaneously, causing packet drops. Senior Detail: Flushing the entire map-cache turns line-rate hardware forwarding into a **glean/Map-Request storm**, hammering CP CPU and causing brief blackholes for every active user. Always clear **only the single `/32` prefix** or restart the specific broken Pub/Sub session carefully.', difficulty: 'Principal' },
      { q: 'How do dual-border SD-Access campuses accidentally cause asymmetric firewall drops?', a: 'B1-B2: Packets leave through Border 1 and firewall 1, but come back through firewall 2 and Border 2, so firewall 2 drops the reply. Senior Detail: **LISP Border RLOC load-sharing** (equal priority/weight) selects outbound Border independently from inbound **BGP path selection** on the fusion router. Unless FW-1/FW-2 share stateful HA sessions, align inbound BGP preference with outbound LISP Border weight to preserve strict symmetry.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Silent Host & Stale Map-Cache Evidence Packet',
      objectives: ['Differentiate Missing HTDB vs Stale Cache vs Asymmetric Return', 'Capture TAC-ready CLI evidence before clearing state'],
      steps: [
        'Write a side-by-side table showing exact outputs for Edge-1, Edge-2, CP, and Border for (a) Silent Host, (b) Stale Map-Cache, and (c) Asymmetric Dual-Border.',
        'Draft a safe remediation command sequence avoiding wildcard cache clears.',
        'Specify when to enable L2 Flooding on a pool vs migrating devices to DHCP reservations.'
      ]
    },
    references: [
      { label: 'Cisco IOS-XE 17.15 LISP Configuration Guide', url: REFS.iosxeLisp },
      { label: 'RFC 9301 — LISP Control Plane', url: REFS.rfc9301 },
      { label: 'Cisco SD-Access Deployment Guide', url: REFS.sdaDeploy }
    ]
  });

  // 14. Inter-VN & Border/Fusion Reachability Outage Triage
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sda5c4-ops-intervn-border-fusion-triage',
    title: 'Inter-VN & Border/Fusion Reachability Outage Triage: VRF-Lite, BGP & Route Leaks',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Diagnose outages at the SD-Access Border/Fusion handoff boundary—missing default routes, broken VRF-Lite BGP peers, forgotten Shared Services route leaks, overlapping prefixes, and LISP-to-BGP redistribution mismatches.',
    tags: ['Border Node', 'Fusion Router', 'VRF-Lite', 'BGP', 'Route Leak', 'Inter-VN', 'Triage'],
    overview: 'When **intra-VN traffic works** inside a campus yet **users cannot reach Shared Services (AD/DNS/DHCP), Data Center apps, or the Internet**, the fault almost always sits at the **Border-to-Fusion Layer 3 Handoff**. Every VN maps 1:1 to a **VRF-Lite subinterface and eBGP session** between the Border and Fusion router/firewall. Debugging this boundary requires walking **LISP <-> VRF RIB <-> eBGP <-> Fusion VRF Leak/Firewall** in both directions.',
    keyConcepts: [
      { term: '1:1 VN -> VRF -> Dot1Q -> eBGP Coupling', detail: 'A single typo in VLAN ID, `/30` or `/31` transit IP, BGP ASN, or **Route-Map** on *one* VN subinterface isolates that Virtual Network externally while leaving other VNs completely healthy.' },
      { term: 'Missing Default vs Missing Specific Prefix', detail: 'An **External Border** advertises `0.0.0.0/0` (or negative/PxTR default) into LISP. An **Internal Border** advertises *only* learned known enterprise prefixes (e.g., `198.51.100.0/24`). If BGP drops on the Internal Border, DC routes vanish from LISP while Internet keeps working!' },
      { term: 'Shared Services Route-Leaking Bugs', detail: 'When `VN_CORP`, `VN_VOICE`, and `VN_IOT` must reach central AD/DNS/DHCP in `VN_SHARED` (or GRT), forgetting **symmetric VRF import/export** (`route-target` + `import`/`export` or Fusion firewall rules) creates silent one-way drops where DNS requests leave but replies have no route back.' }
    ],
    architectureDetails: [
      { term: 'Forward vs Reverse Verification Rule', title: 'Forward vs Reverse Verification Rule', detail: 'Never stop after confirming the Border learns the **destination prefix** (`198.51.100.0/24`). Always verify the **Fusion router/firewall** also learns the **campus Anycast aggregate** (`10.20.0.0/16`) inside the exact same VRF—missing return advertisements are the #1 post-cutover outage.' },
      { term: 'LISP <-> BGP Export Traps', title: 'LISP <-> BGP Export Traps', detail: 'In Catalyst Center automated L3 handoffs, **BGP redistributes/aggregates Edge-registered EIDs** via `network` / aggregate statements or dynamic LISP-to-BGP export. If the **IP pool subnet mask** in Catalyst Center does not match the BGP prefix-list/summary filter, the campus subnet vanishes northbound.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Be cautious adding manual **`route-target import`** rules directly on an automated Border router—verify whether your Fusion architecture owns **VRF leaking** (recommended single choke point) vs Border leaking to avoid hidden loops or Re-Provision overwrites.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before altering any Border BGP prefix-list, route-map, or VRF leak, save `show ip bgp vpnv4 all summary` and prefix tables from both Border and Fusion. Use **`soft-reconfiguration`** / non-disruptive `clear ip bgp ... soft out/in` rather than hard peer resets.' }
    ],
    cliConfigs: [
      {
        title: 'Border VRF-Lite & eBGP Handoff Triage (Simulated evidence)',
        label: 'Border VRF-Lite & eBGP Handoff Triage (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 Border) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip bgp vpnv4 all summary
! Confirm every VN VRF shows Established with expected PfxRcd (>0)
show ip route vrf VN_CORP 0.0.0.0
show ip route vrf VN_CORP 198.51.100.0
! Verify outbound advertisement of campus Anycast summary to Fusion:
show ip bgp vpnv4 vrf VN_CORP neighbors 10.255.10.2 advertised-routes
! Verify LISP CP receives Border-imported prefixes:
show lisp instance-id 4099 ipv4 database | include 198.51.100.|0.0.0.0`
      },
      {
        title: 'Fusion Router Inter-VN Leak & Return-Path Audit (Simulated evidence)',
        label: 'Fusion Router Inter-VN Leak & Return-Path Audit (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Fusion Core Router) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip route vrf VN_CORP 198.51.100.60
! Confirm Shared Services DNS/DHCP route leaked from VN_SHARED/GRT
show ip route vrf VN_SHARED 10.20.10.0
! Confirm REVERSE route back to VN_CORP via Border 10.255.10.1!
show vrf detail VN_CORP | include Export|Import|Route Distinguisher`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Both Border and Fusion show `Established` eBGP peers per VN; `advertised-routes` confirms campus aggregate `10.20.0.0/16` leaves Border, and `show ip route vrf VN_SHARED` proves the reverse route returns cleanly via Border `10.255.10.1`.',
    troubleshooting: [
      {
        symptom: 'Campus users in `VN_CORP` can reach the Internet fine, but every internal Data Center app times out',
        causes: ['eBGP peer on the **Internal Border** VRF-Lite subinterface went down (leaving External Border `0.0.0.0/0` active).', 'Prefix-list on Fusion stopped advertising `198.51.100.0/24` into `VN_CORP`.'],
        resolution: ['Run `show ip bgp vpnv4 all summary` on the **Internal Border** and verify advertised/received prefixes on both sides.', 'Confirm External Border is not swallowing internal RFC 1918 traffic because specific prefixes disappeared from CP.']
      },
      {
        symptom: 'A newly added Virtual Network (`VN_GUEST2`) works locally between Edge ports, but cannot reach DHCP or Internet',
        causes: ['New VN was provisioned in Catalyst Center **without** extending its L3 Handoff BGP/VLAN subinterface on the Border-to-Fusion link.', 'Firewall zone/NAT rule missing for the new guest subnet.'],
        resolution: ['Check `show ip interface brief | include Vlan` and `show ip bgp vpnv4 all summary` for the new `VN_GUEST2` VRF.', 'Deploy the L3 Handoff intent for `VN_GUEST2` across both Borders and verify Fusion VRF + Firewall NAT/DHCP relay rules.']
      }
    ],
    interviewQA: [
      { q: 'Why can `VN_CORP` talk to the Internet normally while completely losing Data Center reachability in a split-border campus?', a: 'B1-B2: Because Internet uses a separate External Border with the default route, while internal Data Center routes come from the Internal Border. Senior Detail: In a split-border design, **Internal Border** registers known DC/WAN prefixes (`198.51.100.0/24`) while **External Border** holds `0.0.0.0/0`. If the Internal Border VRF-Lite eBGP peer drops (or misses a prefix), DC destinations fail or fall through to the External Border firewall and drop silently.', difficulty: 'Senior' },
      { q: 'What is the #1 forgotten routing check when troubleshooting Shared Services reachability between VNs?', a: 'B1-B2: Checking that the Shared Services network actually has a route back to the user subnet, not just the other way around. Senior Detail: Engineers often confirm `VN_CORP -> 198.51.100.60` exists and stop. You must verify **symmetric VRF leaking / BGP export** so `VN_SHARED` (or GRT) also carries the return route for `10.20.0.0/16` pointing back to the right Border interface.', difficulty: 'Senior' },
      { q: 'Why do most architects terminate VRF leaking and inter-VN security on the Fusion Firewall rather than leaking VRFs freely on Borders?', a: 'B1-B2: Because a router only passes packets blindly, whereas a firewall inspects traffic and enforces deep security rules between zones. Senior Detail: **Fusion Firewall** centralizes stateful inspection, IPS, logging, and NAT between macro-segmented VNs (e.g., `VN_GUEST` / `VN_IOT` / `VN_OT` / `VN_CORP`)—preserving zero-trust macro boundaries without spreading fragile manual `route-target` configs across multiple automated Border nodes.', difficulty: 'Principal' },
      { q: 'Why should you use `clear ip bgp ... soft` instead of a hard reset when fixing a Border prefix-list?', a: 'B1-B2: Hard reset drops the whole routing session and disconnects every user in that Virtual Network right away. Senior Detail: `soft in/out` re-evaluates route-maps and prefix-lists non-disruptively using Route Refresh (RFC 2918) without tearing down TCP 179, preserving established forwarding and preventing LISP withdraw/re-register churn.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Tracing a Broken Inter-VN DNS & DHCP Request',
      objectives: ['Audit forward and reverse routes across Edge, Border, Fusion, and Shared Services', 'Isolate missing BGP prefix-list vs missing VRF import'],
      steps: [
        'Trace DNS query from `VN_IOT` (`10.30.10.15`) to `VN_SHARED` DNS (`198.51.100.53`) hop by hop across Edge, Border, Fusion FW, and DNS server.',
        'Inject 3 faults individually: (a) missing `VN_IOT` eBGP subinterface, (b) missing reverse route in `VN_SHARED`, (c) wrong aggregate mask blocking `10.30.0.0/16` export.',
        'Write the single decisive CLI check that reveals each injected fault immediately.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Deployment Guide', url: REFS.sdaDeploy },
      { label: 'RFC 4271 — Border Gateway Protocol (BGP-4)', url: REFS.rfc4271 },
      { label: 'Cisco SD-Access Solution Design Guide', url: REFS.sdaCvd }
    ]
  });

  // 15. Fabric Wireless Client Data-Plane Failure Triage
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sda5c4-ops-fabric-wireless-dataplane-triage',
    title: 'Fabric Wireless Client Data-Plane Failure Triage: Control UP, Data Blackhole & AP RLOC Drift',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Isolate the notorious "AP Joined / Client Connected, Zero Throughput" Fabric Wireless failure—checking WLC-to-CP LISP registration, AP-to-Edge VXLAN peer binding, AP RLOC drift after recabling, and underlay MTU/UDP 4789 blocks.',
    tags: ['Fabric Wireless', 'Data Blackhole', 'RLOC Drift', 'VXLAN', 'CAPWAP', 'WLC Triage'],
    overview: 'One of the trickiest SD-Access P1 incidents is **Fabric Wireless Control UP / Data DOWN**: the Catalyst 9800 shows all APs `Registered`, laptops show full Wi-Fi bars and `RUN` state, yet pings and web traffic blackhole silently. Because **CAPWAP control (UDP 5246)** and **VXLAN user data (UDP 4789)** follow **completely different paths**, a healthy WLC GUI can hide a completely dead Edge data tunnel.',
    keyConcepts: [
      { term: 'Split-Plane False Confidence', detail: 'AP-to-WLC CAPWAP control can stay 100% `UP` even when **AP-to-Edge VXLAN UDP 4789** fails completely (due to missing Edge NVE peer, AP port template error, MTU mismatch, or wrong VNID). Always verify **both planes independently**.' },
      { term: 'AP RLOC Drift (Recabling / Patch Panel Moves)', detail: 'If a technician moves an AP cable from **Edge-1 (`10.100.0.11`)** to **Edge-2 (`10.100.0.12`)** (or through an unauthorized unmanaged switch), the WLC or CP can briefly retain a **stale AP RLOC** (`10.100.0.11`)—sending wireless client traffic straight into the wrong closet switch.' },
      { term: 'Multicast / Broadcast ARP Blackhole on Wireless', detail: 'Even when unicast VXLAN tunnels work, missing **head-end replication / underlay multicast** or mismatched **client isolation / ARP proxy** breaks client DHCP and local gateway ARP resolution immediately.' }
    ],
    architectureDetails: [
      { term: 'Deterministic 4-Hop Fabric Wireless Trace', title: 'Deterministic 4-Hop Fabric Wireless Trace', detail: 'Always verify in strict order: **1) AP Attachment on Edge** (`show access-session` in `INFRA_VN`, valid CDP neighbor), **2) WLC AP-to-RLOC Mapping** (`show wireless fabric ap summary` matches actual Edge Loopback0!), **3) AP-to-Edge VXLAN Data** (`show nve peers` on Edge + jumbo DF-bit test), **4) Client LISP Registration** (WLC -> CP -> Border).' },
      { term: 'Unauthorized L2 Switch Between AP and Edge', title: 'Unauthorized L2 Switch Between AP and Edge', detail: 'Plugging a Fabric AP into a small desktop PoE injector/unmanaged switch *sometimes* lets CAPWAP control reach the WLC, while completely breaking **direct Fabric Edge CDP/RLOC binding and VXLAN encapsulation**.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Use **WLC Radioactive Trace** filtered strictly by **client MAC** (`show logging profile wireless filter mac ...`) rather than global wireless debugs—global AP traces on a 1,000-AP WLC degrade CPU instantly.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When isolating a single bad AP RLOC drift event, bounce **only the affected AP Edge switchport** (`shut`/`no shut`) to force fresh CDP/MAB/INFRA_VN onboarding and WLC RLOC refresh—never reload the entire Catalyst 9800 WLC for a single closet issue.' }
    ],
    cliConfigs: [
      {
        title: 'Diagnosing AP RLOC Drift & Client Registration (WLC) (Simulated evidence)',
        label: 'Diagnosing AP RLOC Drift & Client Registration (WLC) (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 9800-40) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show wireless fabric ap summary | include AP-B2-F3
! Verify RLOC IP (10.100.0.12) MATCHES actual Edge switch Loopback0 from CDP!
show wireless fabric client summary | include 0011.2233.4455
! Verify VNID, SGT, Client IP, and Edge RLOC match
show fabric control-plane summary
! Ensure WLC -> CP (10.100.0.2 / .3) LISP UDP 4342 sessions UP
show wireless stats client detail | include Drop|Policy|VXLAN`
      },
      {
        title: 'Edge Switch AP VXLAN Peer & Packet Counter Check (Simulated evidence)',
        label: 'Edge Switch AP VXLAN Peer & Packet Counter Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 Edge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show cdp neighbors | include AIR-|C91
show fabric ap-join summary
show nve peers | include 10.100.10.21
! Missing peer IP? AP VXLAN data tunnel NOT formed!
show platform hardware fed switch active fwd-asic drops exceptions | exclude 0$
! Test AP-to-Edge jumbo payload reachability:
ping 10.100.10.21 source Loopback0 size 1550 df-bit`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show wireless fabric ap summary` displays the true Edge RLOC matching CDP, `show nve peers` on that Edge displays the AP IP active on UDP 4789, and the `df-bit` jumbo test passes without fragmentation.',
    troubleshooting: [
      {
        symptom: 'Clients on 5 APs in one newly recabled floor show "Connected, No Internet" while APs stay green on WLC',
        causes: ['Cables moved from Edge-1 to Edge-2 overnight, causing **AP RLOC drift** (WLC still registers floor APs under old Edge-1 RLOC `10.100.0.11`).', 'Edge-2 AP ports missing Fabric AP template / `INFRA_VN` assignment.'],
        resolution: ['Verify actual physical attachment via `show cdp neighbors` on Edge-2 and compare against `show wireless fabric ap summary` on WLC.', 'Confirm Edge-2 AP auth profile, bounce affected AP ports to trigger fresh CDP/RLOC registration, and re-verify `show nve peers`.']
      },
      {
        symptom: 'Single wireless SSID fails DHCP/data across the *entire* building while Corporate SSID on the same AP works fine',
        causes: ['Policy Profile mismatch—broken SSID bound to a wrong **VN / IP Pool name** or missing **L3 Handoff / DHCP relay** for that VN.', 'SGT / SGACL mapped to that SSID silently denies UDP 67/68 or outbound traffic.'],
        resolution: ['Compare `show wireless profile policy detailed` of the broken SSID against the working SSID side by side.', 'Verify the broken SSID VN exists in Catalyst Center **Host Onboarding -> Wireless** mapping and has active Border handoff + DHCP scope.']
      }
    ],
    interviewQA: [
      { q: 'Why can an AP look completely healthy and "Registered" on the Catalyst 9800 WLC while dropping 100% of client traffic?', a: 'B1-B2: Because AP management runs on a separate tunnel to the controller, while user data goes straight to the local switch—so one can be up while the other is broken. Senior Detail: **CAPWAP control (UDP 5246)** runs AP -> WLC; **VXLAN-GPO user data (UDP 4789)** runs AP -> Fabric Edge. If the Edge AP template, NVE peer, MTU, or WLC-to-CP LISP RLOC binding breaks, control stays green while every user packet blackholes.', difficulty: 'Senior' },
      { q: 'What is "AP RLOC drift," and what physical change usually triggers it?', a: 'B1-B2: It happens when someone moves an AP cable to a new switch, and the controller keeps pointing traffic to the old switch. Senior Detail: During recabling or IDF swaps, if the WLC/CP retains the **previous Edge Loopback0 RLOC** for an AP, inbound wireless client traffic tunnels to the wrong switch. Verifying CDP physical attachment against `show wireless fabric ap summary` exposes it immediately.', difficulty: 'Senior' },
      { q: 'Why does a Fabric AP fail data forwarding if plugged into a small non-fabric desk switch?', a: 'B1-B2: Because Fabric APs must connect straight to a Fabric Edge switch to build the VXLAN user tunnel properly. Senior Detail: The Fabric Edge relies on direct port discovery (`access-session` / CDP / `INFRA_VN`) to install the AP as an **NVE VXLAN peer** and advertise its RLOC. An intermediate unmanaged switch breaks direct attachment assumptions and hides AP moves from Edge policy.', difficulty: 'Senior' },
      { q: 'How do you safely trace one failing wireless client on a Catalyst 9800 serving 2,000 APs?', a: 'B1-B2: Turn on a MAC-filtered radioactive trace on the controller just for that one laptop. Senior Detail: Never run global wireless debugs. Use **C9800 Radioactive Trace** (`debug wireless mac <MAC> internal`) or WLC GUI Troubleshooting Capture, reproduce the join/roam, inspect exact EAP/DHCP/LISP failure stages, then immediately clear the filter.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Fabric Wireless Blackhole Rapid Diagnostics',
      objectives: ['Separate CAPWAP control health from VXLAN data health', 'Catch AP RLOC drift across 2 Edge switches'],
      steps: [
        'Given AP-B2-F3 physically cabled to Edge-2 (`10.100.0.12`) while WLC reports RLOC `10.100.0.11`, draw the exact blackhole path for client reply traffic.',
        'List the 4 CLI commands (2 on WLC, 2 on Edge-2) confirming the drift.',
        'Explain why bouncing the WLC would be the wrong remediation compared to correcting/bouncing the AP switchport.'
      ]
    },
    references: [
      { label: 'Catalyst 9800 SD-Access Wireless Guide', url: REFS.sdaWireless },
      { label: 'RFC 5415 — CAPWAP', url: REFS.rfc5415 },
      { label: 'RFC 7348 — VXLAN', url: REFS.rfc7348 }
    ]
  });

  // 16. SD-Access Underlay MTU/Fragmentation & QoS Drop Diagnosis
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sda5c4-ops-underlay-mtu-qos-drops',
    title: 'SD-Access Underlay MTU/Fragmentation & QoS Drop Diagnosis',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Diagnose silent jumbo-frame MTU drops (VXLAN-GPO + optional MACsec overhead), PMTUD ICMP blackholes, inner-to-outer DSCP trust breaks, and ASIC microburst QoS queue drops across SD-Access underlay links.',
    tags: ['MTU 9100', 'Fragmentation', 'PMTUD', 'VXLAN Overhead', 'QoS', 'DSCP', 'Drops'],
    overview: 'Overlay tunnels punish sloppy Layer 1/2 engineering. **VXLAN-GPO adds 50 bytes** of outer encapsulation (IPv4 outer 20 + UDP 8 + VXLAN-GPO 8 + inner Eth 14; +4 bytes with 802.1Q; +32 bytes if MACsec hop-by-hop). A **single underlay port stuck at MTU 1500** causes classic "ping works, HTTPS/SMB/Kerberos hangs" outages. Meanwhile, misconfigured **DSCP preservation or QoS queues** cause voice jitter and LISP/BFD control drops during peak backups.',
    keyConcepts: [
      { term: 'Exact Encapsulation Math (Why 9100?)', detail: 'Standard 1500-byte inner IP payload becomes **1550–1586 bytes** on the wire inside VXLAN-GPO (plus VLAN/MACsec). Cisco standardizes **underlay `system mtu 9100`** (or interface MTU >= 9100) so both standard 1500-byte frames and jumbo endpoint frames (up to ~9000 bytes) traverse **zero fragmentation** across every Edge, Intermediate, and Border hop.' },
      { term: 'Inner-to-Outer DSCP Copy (QoS Trust)', detail: 'During VXLAN encapsulation on the Fabric Edge, the **inner client DSCP (e.g., EF 46 for Voice, AF41 for Video)** must copy cleanly into the **outer underlay IP header** so Intermediate switches prioritize real-time traffic and **control-plane protocols (IS-IS, BFD, LISP CS6)** correctly—never re-mark blindly to `BE (0)`.' },
      { term: 'Microburst Tail-Drops on Shared Buffers', detail: 'Even when average link utilization shows 30%, 10G->1G fan-out or VXLAN bursts overflow shallow access/distribution buffers (`fed` ASIC drops / `show policy-map interface` drops), causing TCP retransmits and choppy video.' }
    ],
    architectureDetails: [
      { term: 'Catching the "One Bad Link" MTU Trap', title: 'Catching the "One Bad Link" MTU Trap', detail: 'Remember **ECMP hides MTU mismatches**: if 1 of 2 parallel core uplinks is stuck at `MTU 1500` (e.g., swapped optic or replacement switch missed Day-0 `system mtu 9100`), **50% of flows work perfectly and 50% hang**! Always test *every individual physical link*, not just Loopback-to-Loopback.' },
      { term: 'Border Exit & MSS Clamping', title: 'Border Exit & MSS Clamping', detail: 'Once traffic exits the SD-Access Border toward **WAN / IPsec / SD-WAN (MTU ~1400–1420)**, apply **TCP MSS clamping** (`ip tcp adjust-mss 1360` or tunnel-appropriate value) on WAN/firewall boundaries so endpoints never suffer ICMP `Fragmentation Needed` blackholes.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Changing **`system mtu 9100`** on Catalyst 9300/9500 platforms can require a **switch reload** on some releases/architectures to reprogram hardware buffers—always plan MTU changes inside maintenance windows and audit `show interfaces | include MTU` on *every* uplink beforehand.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When troubleshooting active QoS drops, verify queue counters *before* editing `service-policy` maps. Deploy new QoS policies via Catalyst Center **Application Policy / Queuing** on a single canary closet first so Voice EF and Control CS6 remain protected.' }
    ],
    cliConfigs: [
      {
        title: 'Underlay MTU Audit & Per-Link DF-Bit Test (Simulated evidence)',
        label: 'Underlay MTU Audit & Per-Link DF-Bit Test (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show system mtu
! Expected: System MTU size is 9100 bytes
show interfaces TenGigabitEthernet1/1/1 | include MTU|drops|errors|giant
! Test BOTH direct P2P link AND end-to-end Loopback RLOC with DF-bit:
ping 10.100.255.2 size 9000 df-bit repeat 5
ping 10.100.0.1 source Loopback0 size 8972 df-bit repeat 5
! Note: Adjust size to match exact IP+ICMP header (28 bytes) vs system MTU`
      },
      {
        title: 'QoS Queue Drops, DSCP Trust & ASIC Buffer Counters (Simulated evidence)',
        label: 'QoS Queue Drops, DSCP Trust & ASIC Buffer Counters (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 Edge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show policy-map interface TenGigabitEthernet1/1/1 output
! Watch queue drops in Priority (EF/Voice), Control (CS6), and Default (BE)
show platform hardware fed switch active qos queue stats interface TenGigabitEthernet1/1/1
! Verify outer DSCP preservation across VXLAN underlay (CS6/EF not zeroed):
show platform hardware fed switch active fwd-asic drops exceptions | exclude 0$`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show system mtu` returns `9100`, DF-bit jumbo pings succeed on every parallel P2P link without `M` (fragmentation/unreach) flags, and `show policy-map interface` reports zero drops in Priority (EF) and Network Control (CS6) queues.',
    troubleshooting: [
      {
        symptom: 'Roughly half of users visiting internal HTTPS portals hang after TLS ClientHello while ICMP ping passes 100%',
        causes: ['One ECMP underlay link (or replaced Intermediate switch) reverted to default **MTU 1500**, silently dropping VXLAN-wrapped 1500-byte TCP segments hashing onto that link.', 'ICMP Type 3 Code 4 (Frag Needed) blocked by intermediate firewall, causing PMTUD blackhole.'],
        resolution: ['Run `ping <peer-p2p-ip> size 9000 df-bit` individually across **every** parallel uplink between Edge, Intermediate, and Border.', 'Fix offending port/switch `system mtu 9100` (schedule reload if required by platform) and verify zero giant/drop counters.']
      },
      {
        symptom: 'Teams/VoIP calls chop intermittently during 09:00 backups even though 10G uplinks average only 35% utilization',
        causes: ['DSCP EF/AF41 stripped to `0 (BE)` on access port or during VXLAN encapsulation, mixing voice into the bulk-data queue.', 'Microburst tail-drops hitting the egress buffer on a 1G/10G transition port.'],
        resolution: ['Verify `show policy-map interface ... output` for drops inside the bulk/default vs priority queue.', 'Deploy Cisco **AutoQoS / Catalyst Center Queuing Policy** trusting DSCP into strict priority queue for EF and reserving bandwidth for CS6 control (IS-IS/BFD/LISP).']
      }
    ],
    interviewQA: [
      { q: 'Why does a 1500-byte MTU link break SD-Access even though most user devices only send 1500-byte packets?', a: 'B1-B2: Because SD-Access wraps every user packet inside extra tunnel headers, pushing it past 1500 bytes on the core links. Senior Detail: **VXLAN-GPO adds ~50 bytes** (outer IP + UDP + VXLAN-GPO + inner Ethernet; more with 802.1Q or MACsec). Standard 1500-byte TCP packets become 1550+ bytes on the underlay wire—forcing silent drops or CPU-killing fragmentation unless underlay MTU is raised (standard **9100 bytes**).', difficulty: 'Senior' },
      { q: 'Why can a single mismatched MTU link cause "50% of websites hang" instead of breaking everything?', a: 'B1-B2: Because traffic balances equally across two uplinks—packets picking the good link work, and packets picking the bad link drop. Senior Detail: **ECMP hashes per 5-tuple flow** across parallel IS-IS uplinks. If one link is stuck at MTU 1500 after an RMA replacement, flows hashing onto that specific link drop large TLS/SMB segments while other flows succeed. Always test **per-link P2P DF-bit pings**, not just loopback pings.', difficulty: 'Principal' },
      { q: 'Which critical control-plane class must never be starved by bulk traffic in an SD-Access QoS policy?', a: 'B1-B2: Network control traffic like routing keepalives—if it gets dropped, switches lose neighbors and disconnect the whole building. Senior Detail: Guarantee dedicated bandwidth/priority protection for **CS6 (Network Control)** carrying **IS-IS, BFD, BGP, LISP, and CAPWAP control** alongside **EF (46)** for Voice. Dropping BFD hellos under backup microbursts triggers cascading false link-down reconvergence.', difficulty: 'Senior' },
      { q: 'Why does average interface utilization hide QoS microburst drops?', a: 'B1-B2: Because utilization graphs average traffic over minutes, while a tiny burst can overflow a switch buffer in milliseconds. Senior Detail: A 5-minute SNMP counter showing 35% average masks sub-millisecond **bursts** hitting 100% line rate on fan-in ports. Check **queue tail-drop counters** (`show policy-map interface`, `fed` ASIC buffer drops) directly on hardware rather than trusting MRTG/SNMP averages alone.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Exact VXLAN-GPO Overhead Budget & Per-Link MTU Audit',
      objectives: ['Calculate exact byte overhead with/without 802.1Q and MACsec', 'Catch ECMP single-link MTU failure'],
      steps: [
        'Calculate total on-wire frame size (including L2 headers) for a 1500-byte IPv4 TCP packet inside: (a) plain VXLAN-GPO, (b) VXLAN-GPO + 802.1Q, (c) VXLAN-GPO + 802.1Q + MACsec.',
        'Explain why `ping 10.100.0.1 source Lo0 size 1500 df-bit` alone is insufficient to catch 1-of-2 ECMP link mismatches.',
        'Draft a 4-class underlay QoS map protecting CS6 (BFD/IS-IS/LISP), EF (Voice), AF41 (Video), and BE (Bulk).'
      ]
    },
    references: [
      { label: 'Cisco IOS-XE 17.15 QoS Configuration Guide', url: REFS.iosxeQos },
      { label: 'RFC 7348 — VXLAN', url: REFS.rfc7348 },
      { label: 'RFC 5880 — Bidirectional Forwarding Detection (BFD)', url: REFS.rfc5880 }
    ]
  });

  // 17. P1 Campus Outage Command, Rollback Criteria & Post-Mortem Discipline
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sda5c4-ops-p1-outage-rollback-postmortem',
    title: 'P1 Campus Outage Command, Rollback Criteria & Post-Mortem Discipline',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Lead high-pressure P1 SD-Access campus outages with structured Incident Command (IC / Comms / Tech Lead), objective rollback timeboxes, evidence preservation before recovery, and blameless engineering post-mortems that eliminate repeat failures.',
    tags: ['P1 Outage', 'Incident Command', 'Rollback', 'Post-Mortem', 'MTTR', 'Principal Leadership'],
    overview: 'Technical skill alone does not save a **P1 campus outage** affecting 3,000 employees or a live factory floor. Chaos—ten engineers typing overlapping commands, executives interrupting triage every 3 minutes, and missing rollback deadlines—doubles MTTR. Principal Engineers establish **Incident Command discipline**, trigger **deterministic rollbacks** instead of hero-debugging past the change window, and convert every outage into a **blameless post-mortem** with tracked architectural actions.',
    keyConcepts: [
      { term: '3-Role Incident Command Separation', detail: '**Incident Commander (IC):** Owns pace, timeboxes, bridge discipline, and Go/No-Go rollback call. **Technical Lead:** Directs diagnostic planes (one keyboard per device, announces changes before pressing Enter). **Communications Lead:** Posts calm, factual stakeholder updates every **15–30 minutes** (zero speculation, exact next update timestamp).' },
      { term: 'Restore Service First, Root Cause Second', detail: 'During an active P1, the primary goal is **safe service restoration**, not proving theory inside live production. Capture minimum volatile evidence (`show` snapshots, EPC, logs) inside a 2-minute box, then execute the **fastest reversible rollback**.' },
      { term: 'Blameless Post-Mortem (5-Whys + Systemic Fix)', detail: 'Within 48 hours, document **exact UTC timeline**, **trigger vs root cause**, **why safeguards failed to catch it**, and **dated, owner-assigned corrective actions** (e.g., *pre-change check added to CI/SWIM*, *lab repro built*)—never "engineer should be more careful."' }
    ],
    architectureDetails: [
      { term: 'Objective Change-Window Rollback Triggers', title: 'Objective Change-Window Rollback Triggers', detail: 'Pre-define rollback triggers *before* every risky change: **(1)** More than 50% of maintenance window elapsed with unresolved P1 symptoms; **(2)** Critical business app check fails after 15 minutes of debugging; **(3)** Unexpected impact outside declared blast radius (e.g., unrelated building lost BGP/ISE).' },
      { term: 'Evidence Preservation Checklist (Before Reboot)', title: 'Evidence Preservation Checklist (Before Reboot)', detail: 'Before reloading a misbehaving switch/WLC to restore service, grab: `show tech-support` (or scoped `show lisp/isis/bgp/access-session`), `show logging`, `dir bootflash:` (crashinfo/core files), and **exact UTC timestamps**—otherwise Cisco TAC cannot isolate software bugs.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never allow **two engineers to push config changes concurrently** on the same Border, CP, or ISE PAN during a P1. Verbalize every command ("I am shutting `Te1/1/2` on Border-1 for rollback—confirm?") and log it in the bridge chat.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If a fabric-wide change triggers instability and you lose in-band SSH, pivot immediately to **Out-of-Band (OOB) console server** access on Border/CP nodes. Maintain printed/offline OOB IPs and break-glass local credentials in the approved password vault.' }
    ],
    cliConfigs: [
      {
        title: 'Rapid Pre-Reload Evidence Capture (2-Minute Box) (Simulated evidence)',
        label: 'Rapid Pre-Reload Evidence Capture (2-Minute Box) (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 Border/CP) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show clock
show logging | tail 100
show isis neighbors
show ip bgp all summary
show lisp instance-id 4099 ipv4 publication-subscription summary
show processes cpu sorted | exclude 0.00%
show platform hardware fed switch active fwd-asic drops exceptions | exclude 0$
dir bootflash: | include crash|core`
      },
      {
        title: 'Structured 15-Minute Executive P1 Update Template (Simulated evidence)',
        label: 'Structured 15-Minute Executive P1 Update Template (Simulated evidence)',
        platform: 'Incident Comms Template — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! === P1 STATUS UPDATE (UTC 14:30) ===
! IMPACT:   Building B wired/wireless users (~450) cannot reach DC ERP. Internet OK.
! SCOPE:    Confirmed isolated to Internal Border-1 VRF VN_CORP eBGP handoff.
! ACTION:   Rolling back 13:55 prefix-list change; evidence saved to ticket INC-000123.
! ETA:      Service restore check in 10 min. Next update guaranteed at UTC 14:45.`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Bridge stays calm and synchronized—volatile state is captured within 2 minutes before rollback, a single operator executes reversal, and leadership receives clear, speculation-free updates every 15 minutes.',
    troubleshooting: [
      {
        symptom: 'Bridge call balloons to 25 people asking questions, stalling technical triage for 40 minutes',
        causes: ['Missing **Incident Commander (IC)** and **Comms Lead** separation; Tech Lead forced to answer executive status questions while debugging.'],
        resolution: ['Split immediately: create a **quiet technical war-room chat/bridge** for 3–4 engineers and keep executives updated on a separate status channel every 15 minutes.', 'IC enforces single-speaker rule and stops speculative tangents.']
      },
      {
        symptom: 'A similar P1 outage happens three months later because the team blamed human error instead of fixing the system',
        causes: ['Post-mortem closed with weak action item ("remind engineers to check config") rather than technical guardrails.'],
        resolution: ['Convert every human mistake into a **machine check**: pre-flight diff scripts, Catalyst Center template validation, peer-review gate, or canary closet soak requirement.', 'Track every post-mortem action to completion with owner and due date in engineering backlog.']
      }
    ],
    interviewQA: [
      { q: 'How do you keep a high-stress P1 outage bridge calm and fast when executives join the call?', a: 'B1-B2: Split roles so one person manages communication and updates while engineers focus quietly on fixing the network. Senior Detail: Apply **3-role Incident Command**: **IC** holds timeboxes and rollback authority, **Comms Lead** posts crisp, non-speculative updates every 15 minutes (Impact / Scope / Action / Next Update), and **Tech Lead** keeps one keyboard per device following the 5-plane checklist.', difficulty: 'Principal' },
      { q: 'When should you stop troubleshooting a failed change and trigger an immediate rollback?', a: 'B1-B2: As soon as you hit your pre-agreed time limit or see damage outside the planned building—do not gamble live user uptime. Senior Detail: Define **hard rollback triggers before the change starts** (e.g., >50% window burned, critical app validation failing past 15 min, unexpected cross-site blast radius). Restore service first, debug the lab copy later.', difficulty: 'Senior' },
      { q: 'What evidence should you save in 2 minutes before rebooting a broken switch to restore service?', a: 'B1-B2: Logs, routing/neighbor states, CPU usage, and any crash files so you can investigate the real bug afterward. Senior Detail: Save UTC clock, `show logging`, `show isis/bgp/lisp` summaries, CPU/ASIC drops, and `dir bootflash:` crashinfo/core artifacts. A blind reload erases root cause and leaves the fleet vulnerable to a repeat bug.', difficulty: 'Senior' },
      { q: 'What makes a post-mortem genuinely "blameless" yet still accountable?', a: 'B1-B2: Focus on why the process let a mistake cause an outage instead of punishing the person, then assign real owners to fix that process. Senior Detail: Ask **how the system lacked a guardrail** (missing dry-run diff, missing peer review, undocumented CLI drift, absent canary wave) rather than naming a scapegoat—and enforce strict accountability on **completing dated engineering action items**.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Tabletop P1 SD-Access Outage Simulation',
      objectives: ['Practice IC / Tech Lead / Comms Lead handoffs', 'Execute timeboxed rollback under pressure'],
      steps: [
        'Run a 20-minute tabletop scenario: Border-1 prefix-list edit drops DC ERP for 1,200 users at 09:15 UTC.',
        'Draft two realistic stakeholder updates (09:20 UTC initial, 09:35 UTC post-rollback verification).',
        'Write a concise blameless post-mortem listing 3 systemic guardrails that prevent recurrence permanently.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Deployment Guide', url: REFS.sdaDeploy },
      { label: 'Catalyst Center 2.3.7 Assurance Guide', url: REFS.catcAssurance },
      { label: 'RFC 5737 — Documentation IPv4 Ranges', url: REFS.rfc5737 }
    ]
  });

  // 18. Senior/Principal Interview Defense: Justifying When NOT to Deploy SD-Access
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sda5c4-ops-interview-when-not-sda',
    title: 'Senior/Principal Interview Defense: Justifying When NOT to Deploy SD-Access',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Demonstrate vendor-neutral architectural maturity in Senior/Principal interviews by arguing convincingly when Cisco SD-Access is the WRONG choice—presenting quantified alternatives (Classic Routed Access, EVPN-VXLAN, FlexConnect, Zero-Trust Overlay) honestly.',
    tags: ['Principal Interview', 'Tradeoffs', 'Anti-Patterns', 'TCO', 'EVPN-VXLAN', 'Architecture Defense'],
    overview: 'Anyone can memorize Cisco marketing slides claiming SD-Access solves every campus problem. What immediately separates a **Principal Architect** from a vendor salesperson in technical interviews is **knowing when to say NO**. Recommending classic L3 routed access, multi-vendor EVPN-VXLAN, or FlexConnect when SD-Access adds unjustified **cost, operational fragility, or lock-in** proves senior judgment.',
    keyConcepts: [
      { term: 'Scale & Complexity Mismatch (<500 Ports / Flat Ops)', detail: 'Small offices, startups, or simple regional hubs rarely justify the **CapEx/OpEx of Catalyst Center cluster + ISE HA + DNA Advantage licenses + specialized staff training**. Classic L3 routed access (with optional IBNS 2.0 + dACLs) wins on TCO and MTTR.' },
      { term: 'Multivendor Switching Reality', detail: 'SD-Access is **fundamentally a Cisco Catalyst 9000 + Catalyst Center + ISE ecosystem**. If M&A mandates mixing **Arista, Juniper, Aruba, and Fortinet** access switches at every site, **standards-based BGP EVPN-VXLAN** (RFC 7432/8365) or firewall-enforced micro-segmentation outperforms forcing proprietary LISP/VXLAN-GPO.' },
      { term: 'Low-Skill NOC / High Turnover / Remote WAN', detail: 'A 2-person IT team supporting 30 small warehouses over spotty WAN cannot safely operate 5-plane SD-Access overlays. Simple **FlexConnect Wi-Fi + VLAN/firewall segmentation** keeps mean-time-to-resolve predictable.' }
    ],
    architectureDetails: [
      { term: '5 Red Flags Signaling "Do NOT Deploy SD-Access Here"', title: '5 Red Flags Signaling "Do NOT Deploy SD-Access Here"', detail: '1) **Existing hardware is <30% Catalyst 9000** with no refresh budget. 2) **No commitment to ISE + 802.1X/MAB maturity** (without identity, SD-Access loses half its value!). 3) **No budget for Catalyst Center HA/DR & annual training**. 4) **Strict vendor-neutral RFPs** forbidding LISP/Cisco lock-in. 5) **Remote sites needing autonomous survivability over flaky WANs**.' },
      { term: 'How to Frame "No" Constructively to Leadership', title: 'How to Frame "No" Constructively to Leadership', detail: 'Never say "SD-Access is bad." Say: *"SD-Access is excellent for our 3 large Catalyst 9000 campuses needing dynamic wired/wireless segmentation; however, for our 25 small mixed-vendor warehouses, **classic L3/FlexConnect + local NGFW** lowers 5-year TCO by ~40% and cuts operational risk."*' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Deploying SD-Access **without** turning on **802.1X/MAB/SGTs** turns an expensive automated zero-trust fabric into an overly complicated Layer 2 replacement—paying full complexity cost while capturing almost zero security benefit.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Always present **at least 3 scored architecture options** (Status Quo Enhanced, Standards-Based Alternative, Full SD-Access) in Architecture Decision Records (ADRs) so executive decisions survive future staff changes and audits.' }
    ],
    cliConfigs: [
      {
        title: 'ADR Feasibility Checklist Script (Qualitative Gate Rubric) (Simulated evidence)',
        label: 'ADR Feasibility Checklist Script (Qualitative Gate Rubric) (Simulated evidence)',
        platform: 'Architecture Decision Record (ADR) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! === SD-ACCESS GO / NO-GO ARCHITECTURE SCORECARD ===
! [ ] >= 500 ports per campus OR >= 3 large uniform sites?      (No -> Routed Access)
! [ ] Budgeted Catalyst 9000 refresh + DNA Advantage (5-7 yr)? (No -> Keep L3/EVPN)
! [ ] Dedicated ISE HA + 802.1X/MAB security maturity?         (No -> Fix NAC first!)
! [ ] Single-vendor Cisco access strategy approved by board?   (No -> EVPN-VXLAN)
! [ ] Dedicated NetOps training & Assurance/DR runbooks funded?  (No -> Simplify!)`
      },
      {
        title: 'Alternative Comparison: Classic Routed Access + IBNS 2.0 Baseline (Simulated evidence)',
        label: 'Alternative Comparison: Classic Routed Access + IBNS 2.0 Baseline (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Alternative Non-Fabric Design) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Classic L3 Routed Access alternative (zero LISP/VXLAN/CatC lock-in):
router ospf 10
 passive-interface default
 no passive-interface TenGigabitEthernet1/1/1
! Dynamic identity via ISE IBNS 2.0 + Downloadable ACL (dACL) — NO fabric overlay needed!
show access-session summary
show ip route ospf`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Presenting the 5-gate ADR rubric alongside a concrete Classic Routed Access + dACL alternative shows interviewers disciplined, business-aligned engineering rather than blind product advocacy.',
    comparisonTable: {
      title: 'When SD-Access Wins vs When Alternatives Win',
      headers: ['Enterprise Scenario', 'Recommended Architecture', 'Primary Reason'],
      rows: [
        ['3,000+ user Cisco HQ + unified Wi-Fi SGTs', 'Cisco SD-Access', 'Full automation + mobility + inline SGT'],
        ['Multi-vendor campus (Arista + Juniper + Cisco)', 'BGP EVPN-VXLAN', 'Open RFC 7432/8365 interoperability'],
        ['200-port office, 2-person IT, low churn', 'Classic L3 Routed Access + dACL', 'Lowest TCO, fast CLI triage, low lock-in'],
        ['40-user remote warehouse on flaky WAN', 'FlexConnect + Local Firewall', 'Standalone Wi-Fi survivability'],
        ['Legacy 2960-X fleet, zero refresh budget', 'Keep L2/L3 + ISE NAC first', 'Do not force unsupported overlay']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Interview candidate sounds like a Cisco brochure, failing Principal follow-up questions on lock-in and TCO',
        causes: ['Memorized only benefits without pricing/licensing/operations/multivendor counterarguments.'],
        resolution: ['Practice the **"2 Pros + 2 Honest Risks + 1 Alternative"** answer pattern on every architecture question.', 'Reference exact concrete trade-offs: Catalyst Center HA cost, DNA renewal cadence, 5-plane MTTR shift, and multivendor lock-in.']
      },
      {
        symptom: 'Real enterprise deploys SD-Access yet leaves every port in Open Mode with one giant flat VN',
        causes: ['Bought fabric before building **ISE/NAC/identity maturity** and stakeholder buy-in for segmentation.'],
        resolution: ['Pause expanding to new sites; launch a focused **ISE visibility + profiling + VN/SGT pilot** first so business value actually matches fabric complexity.']
      }
    ],
    interviewQA: [
      { q: 'Give me three concrete situations where you would refuse to recommend Cisco SD-Access.', a: 'B1-B2: Small simple sites, mixed-vendor networks, and teams without budget or training for the extra servers and licenses. Senior Detail: (1) **Small sites (<500 ports)** with flat segmentation where L3 routed access + dACLs wins on TCO; (2) **Mandatory multivendor access estates** where standards-based **BGP EVPN-VXLAN** prevents lock-in; (3) **Low-maturity Ops teams / no ISE readiness**, where adding 5-plane overlay complexity spikes MTTR without delivering zero-trust value.', difficulty: 'Principal' },
      { q: 'If an enterprise is not ready for SD-Access yet, what stepping-stone investment gives the fastest security ROI?', a: 'B1-B2: Clean up routing and deploy network access control (ISE) first before buying a whole fabric. Senior Detail: Move closets to **classic L3 routed access** (eliminating stretched VLANs/STP) and deploy **ISE 802.1X/MAB + profiling + dACLs** first. Once asset visibility and identity maturity are solid, adopting SD-Access (or EVPN) later becomes an evolutionary upgrade instead of a high-risk leap.', difficulty: 'Principal' },
      { q: 'How does Cisco SD-Access compare honestly against standards-based BGP EVPN-VXLAN for campus?', a: 'B1-B2: SD-Access automates more out of the box inside an all-Cisco network, while EVPN works across different switch brands. Senior Detail: **SD-Access** delivers tightly integrated Day-0/Day-2 campus workflows (LAN Auto, Fabric Wireless, Assurance, TrustSec SGT matrix) inside Catalyst 9000 + CatC + ISE—at the cost of **ecosystem lock-in**. **EVPN-VXLAN** (RFC 7432/8365) wins on multi-vendor openness and unified DC+Campus skills, though wireless/NAC automation requires more DIY/third-party integration.', difficulty: 'Principal' },
      { q: 'What is the biggest hidden TCO line item executives miss when approving an SD-Access business case?', a: 'B1-B2: Training the team, buying backup controllers, and paying ongoing software subscriptions—not just the switch hardware. Senior Detail: Year-1 hardware quotes hide **5- to 7-year DNA Advantage renewals**, **3-node Catalyst Center HA + DR appliances**, **dedicated ISE PSN scaling**, **optical/fiber MTU upgrades**, and **staff upskilling/migration dual-run costs**. Surface these honestly up front to build long-term executive trust.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Writing a 1-Page Executive ADR Rejecting SD-Access for Tier-3 Warehouses',
      objectives: ['Justify a hybrid enterprise standard neutrally', 'Protect budget and operational reliability'],
      steps: [
        'Write an ADR for a company with 3 HQ campuses (Cisco C9k) and 30 small mixed-vendor warehouses (100 ports each).',
        'Score Option A (SD-Access everywhere), Option B (Hybrid: SD-Access HQ + FlexConnect/L3 Warehouses), and Option C (EVPN everywhere) across Cost, Risk, Security, Skills, and Lock-In.',
        'Include an explicit 2-year review trigger explaining what would change the decision.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Solution Design Guide', url: REFS.sdaCvd },
      { label: 'Cisco SD-Access Compatibility Matrix', url: REFS.sdaCompat },
      { label: 'RFC 7348 — VXLAN', url: REFS.rfc7348 }
    ]
  });

  // 19. B1-B2 Technical English Architecture Storytelling: Explaining LISP/VXLAN/SGT to Executives
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sda5c4-ops-exec-storytelling-lisp-vxlan-sgt',
    title: 'B1-B2 Technical English Architecture Storytelling: Explaining LISP, VXLAN & SGT to Executives',
    level: 'Senior',
    studyTime: '1.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Communicate complex SD-Access engineering concepts—Underlay, LISP, VXLAN-GPO, Virtual Networks, and SGTs—in clear, confident B1-B2 English to CFOs, CISOs, and Plant Directors without drowning them in RFC jargon.',
    tags: ['Technical English', 'B1-B2', 'Executive Storytelling', 'LISP', 'VXLAN', 'SGT', 'Communication'],
    overview: 'Brilliant engineers lose project budgets when they open a board presentation with *"UDP 4789 encapsulates inner IEEE 802.3 frames using LISP Pub/Sub IID-to-VNID bindings."* Non-technical executives care about **risk reduction, factory uptime, speed of office moves, and predictable cost**. Mastering **plain B1-B2 analogies** paired with **accurate senior follow-ups** turns architecture proposals into funded programs.',
    keyConcepts: [
      { term: 'The 3-Sentence Executive Frame (SCQA)', detail: '**Situation:** Current flat network connects everything together. **Complication:** One infected laptop can stop a whole floor or force slow manual port changes. **Answer:** Separate the physical road from user rules using digital ID badges so security follows the person automatically—cutting downtime and ticket wait times.' },
      { term: 'Plain-English Analogies That Stay Technically Honest', detail: '**Underlay:** The highway asphalt (always open, no traffic blocks). **VXLAN Overlay:** Sealed delivery trucks carrying traffic safely over the highway. **LISP:** A live GPS phonebook showing which building each user is currently in. **VN (Virtual Network):** Completely separate floors inside one building. **SGT (Security Group Tag):** Color-coded ID badges checked automatically at every door.' },
      { term: 'Always Translate Features -> Business Outcomes', detail: 'Never sell *"Anycast Gateway"*; sell *"users keep calls alive walking between buildings with zero manual VLAN changes."* Never sell *"SGACLs"*; sell *"ransomware on an office PC is blocked automatically from reaching factory machines."*' }
    ],
    architectureDetails: [
      { term: 'CISO vs CFO vs Plant Director Messaging', title: 'CISO vs CFO vs Plant Director Messaging', detail: '**CISO** hears: *Blast-radius reduction, zero-trust east-west isolation, audit-ready policy.* **CFO** hears: *Phased CapEx, fewer emergency outages, reusable automation saving admin hours.* **Plant Director** hears: *Zero unplanned line stops, wired safety PLC isolation, planned weekend-only changes.*' },
      { term: 'Bridging B1-B2 Clarity to Deep Engineering Q&A', title: 'Bridging B1-B2 Clarity to Deep Engineering Q&A', detail: 'Open every meeting at **business altitude** (60 seconds). Only drop down into protocol detail (**UDP 4789, IS-IS, BGP, MTU 9100**) when a Principal Engineer or Security Architect explicitly asks *"How does that actually work under the hood?"*' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Analogies must **never hide real trade-offs or lie about limits**. Clearly state **what SD-Access does NOT fix** (e.g., it does not replace patching, MFA, or endpoint EDR—and it takes disciplined migration planning and trained staff).' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Keep a **2-minute plain-English executive summary slide** ready ahead of any technical review. If eyes glaze over when discussing routing, smoothly pivot back: *"In short, this change removes the single point of failure for Building A with a 15-minute tested rollback plan."*' }
    ],
    cliConfigs: [
      {
        title: 'B1-B2 Plain-English Pitch Scripts (Copy-Ready Examples) (Simulated evidence)',
        label: 'B1-B2 Plain-English Pitch Scripts (Copy-Ready Examples) (Simulated evidence)',
        platform: 'Executive Communication Deck — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! LISP (Control Plane):
!   "A live GPS directory that updates instantly when a laptop moves to another room."
! VXLAN-GPO (Data Plane):
!   "A sealed digital envelope that carries your packet AND your security badge together."
! Virtual Network (VN):
!   "Separate private buildings sharing the same physical cables—guest Wi-Fi never touches factory lines."
! SGT (Security Group Tag):
!   "An automatic role badge: Finance, Printer, or PLC—rules follow the device, not its cable number."`
      },
      {
        title: 'Before vs After Jargon Detox Script (Simulated evidence)',
        label: 'Before vs After Jargon Detox Script (Simulated evidence)',
        platform: 'Technical Review Speaking Practice — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! BAD (Jargon-heavy):
!   "We migrate MSTP to L2 IS-IS ECMP with MTU 9100 and VXLAN-GPO inline CMD SGT matrices."
! GOOD (B1-B2 Executive English):
!   "We replace old blocked backup cables with active redundant links, and let security rules
!    follow each device automatically—so one broken cable or infected PC cannot stop the site."`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Stakeholders immediately grasp **why** the project matters in under 60 seconds, ask targeted budget/risk questions instead of shutting down, and engineers still respect the exact technical accuracy behind the analogies.',
    comparisonTable: {
      title: 'Audience-Tailored Messaging Matrix',
      headers: ['Stakeholder', 'Avoid Saying', 'Say This Instead (B1-B2)'],
      rows: [
        ['CFO', 'LISP Pub/Sub + DNA Advantage SKUs', '5-year predictable cost + fewer costly outages'],
        ['CISO', '16-bit inline VXLAN-GPO group tag', 'Automatic ransomware containment per device role'],
        ['Plant Director', 'IE-3400 PEN + no periodic re-auth', 'Machines stay running; zero surprise line stops'],
        ['Helpdesk Lead', 'SISF / Anycast SVI mobility', 'Move desks or printers with zero VLAN tickets']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Executives reject a technically solid network redesign after 5 minutes saying "we do not understand why we need this"',
        causes: ['Speaker opened with RFCs, CLI outputs, and acronyms instead of business risk, downtime cost, and concrete outcomes.'],
        resolution: ['Lead with **one concrete past incident** (cost/hours lost), explain the fix with **one simple analogy**, state **total cost + risk**, and put deep diagrams in the Appendix.']
      },
      {
        symptom: 'Non-native English speaker freezes searching for complex grammar during live international stakeholder calls',
        causes: ['Trying to build long C2 academic sentences instead of crisp, short B1-B2 active sentences.'],
        resolution: ['Use short **Subject + Verb + Outcome** sentences (*"This stops X."*, *"We test this first."*, *"If anything fails, we roll back in 15 minutes."*). Slow pace signals senior confidence.']
      }
    ],
    interviewQA: [
      { q: 'Explain LISP, VXLAN, and SGT in under 45 seconds as if talking to a non-technical CFO.', a: 'B1-B2: Think of our physical cables as a fast highway. **VXLAN** puts each department traffic in a sealed envelope to travel across that highway safely. **LISP** is the live GPS map that finds where every laptop moved right now. **SGT** is a digital ID badge attached to each envelope, so security stops an infected office laptop from touching factory machines—with zero slow manual cable changes. Senior Detail: Underneath, IS-IS runs ECMP routing, LISP Pub/Sub maps `/32` EIDs to Loopback0 RLOCs, and VXLAN-GPO carries the 16-bit SGT for hardware SGACL enforcement.', difficulty: 'Senior' },
      { q: 'How do you translate "Anycast Gateway and Virtual Networks" into language a Plant Director cares about?', a: 'B1-B2: Guest Wi-Fi, office laptops, and factory machines share the same cables safely in completely separate invisible lanes—and scanners keep working seamlessly as forklifts drive across the warehouse. Senior Detail: Each lane maps 1:1 to a VRF/VNID terminated through an IDMZ Level 3.5 firewall, while Anycast Gateways remove L2 trunk stretching and mobility anchor hairpinning.', difficulty: 'Senior' },
      { q: 'Why do short B1-B2 sentences often beat complex jargon in international engineering calls?', a: 'B1-B2: Because everyone on a global call—including managers and vendors from different countries—understands short clear sentences right away with fewer mistakes. Senior Detail: Clear active phrasing (*who does what, by when, and what happens on failure*) prevents costly misunderstandings during P1 incidents, CAB approvals, and multi-timezone handoffs.', difficulty: 'Senior' },
      { q: 'What honest caveat should you always add right after giving a simple analogy to executives?', a: 'B1-B2: Tell them honestly what the new network cannot fix alone—for example, it does not replace software patching or staff training. Senior Detail: Credible Principal Engineers state explicit boundaries (*shared responsibility*: network segments blast radius, EDR/patching harden endpoints, trained NOC sustains MTTR) so stakeholders set realistic Year-1 expectations.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Record a 90-Second Executive SD-Access Pitch',
      objectives: ['Remove jargon while preserving technical truth', 'Include cost, risk, and rollback clearly'],
      steps: [
        'Write a 12-sentence B1-B2 script pitching a phased campus SD-Access pilot to a CFO, CISO, and Plant Director simultaneously.',
        'Ban all unexplained acronyms in the first 60 seconds (no "LISP," "VXLAN-GPO," "RLOC," "HTDB," or "PxTR").',
        'Practice answering 2 hostile executive objections: *"Why not keep what we have?"* and *"What happens if the upgrade fails?"*'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Solution Design Guide', url: REFS.sdaCvd },
      { label: 'Cisco Validated Design — Manufacturing OT/IT', url: REFS.mfgCvd },
      { label: 'Cisco SD-Access Deployment Guide', url: REFS.sdaDeploy }
    ]
  });

  // 20. 50-Site International Enterprise SD-Access Portfolio & STAR Case-Study Worksheet
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sda5c4-ops-50site-portfolio-star',
    title: '50-Site International Enterprise SD-Access Portfolio & STAR Case-Study Worksheet',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Structure a realistic 50-site international enterprise campus/OT transformation blueprint (T-shirt site archetypes, global standards, wave rollout) and turn hands-on engineering work into honest, quantified STAR case studies for Senior/Principal interviews.',
    tags: ['50-Site Portfolio', 'STAR Method', 'Case Study', 'T-Shirt Sizing', 'Principal Career', 'SD-Access'],
    overview: 'Designing **one** campus fabric is an engineering task; standardizing **50 international sites** across Americas, EMEA, and APAC—spanning mega-HQs, 24x7 factories, regional offices, and tiny sales branches—is a **Principal architecture program**. This capstone topic pairs a concrete **4-archetype T-shirt design standard** with a ready-to-use **STAR (Situation, Task, Action, Result) interview worksheet** grounded in honest metrics (never invented claims!).',
    keyConcepts: [
      { term: '4 T-Shirt Site Archetypes (Stop Custom Snowflakes)', detail: '**XL (Mega-HQ, 2k–8k ports):** Dual-box CP/Border, dedicated C9800-80 HA, local ISE PSN pair. **L (24x7 Plant, 500–2k ports):** Dual Border + C9800-40 HA + IE-3400 PEN rings + Purdue IDMZ. **M (Regional Office, 150–500 ports):** Fabric-in-a-Box (FIAB) C9300 stack + C9800-L HA or eWLC. **S (Remote Branch/Warehouse, <150 ports):** *Non-Fabric!* Classic L3 + FlexConnect Wi-Fi + local firewall.' },
      { term: 'Global Standards vs Regional Exceptions', detail: 'Standardize **non-negotiables globally**: VN names (`VN_CORP`, `VN_OT_CONTROL`, `VN_GUEST`, `VN_IOT`), SGT numbering schema, golden IOS-XE/CatC/ISE triplet, NTP/Syslog/AAA, and RFC 1918 supernetting (e.g., `10.<region>.<site>.0/16`). Allow documented **regional exceptions** strictly for local telecom handoffs, legal/privacy rules, and OT plant calendars.' },
      { term: 'Honest STAR Story Structure', detail: '**Situation** (real scale & constraint), **Task** (your exact owned responsibility), **Action** (3 concrete technical decisions + tradeoff rejected), **Result** (real measured outcome—or *projected/lab-verified* labeled honestly if never deployed in production!).' }
    ],
    architectureDetails: [
      { term: 'Regional Hub & Catalyst Center / ISE Placement', title: 'Regional Hub & Catalyst Center / ISE Placement', detail: 'Place **Catalyst Center clusters** regionally (e.g., 1x Americas, 1x EMEA, 1x APAC) aligned with latency/data-residency requirements, and deploy **local ISE PSNs** in every XL/L site so authentication survives regional WAN failures.' },
      { term: 'Wave Factory Rollout & Change Governance', title: 'Wave Factory Rollout & Change Governance', detail: 'Group 50 sites into **standardized migration factories**: Pilot (2 friendly sites) -> Wave 1 (5 M/L sites) -> Steady State (4–6 sites/month parallel) using **reusable Ansible/Python/API templates**, standardized MOPs, and a 72-hour post-cutover Hypercare handoff into global NOC.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'In interviews, **never claim fake employer numbers or pretend a simulated lab was a 50-site production rollout**. Senior interviewers catch fabricated details instantly under two follow-up questions. Use your *real* metrics clearly—or frame portfolio exercises explicitly as *"reference architecture I designed for..."*' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Maintain a **Git-backed Golden Standards repository** (versioned templates, IPAM CSV, SGT matrix JSON, Day-N configs, MOPs, and rollback checklists) so every regional deployment team executes identical, auditable standards.' }
    ],
    cliConfigs: [
      {
        title: '50-Site Global Addressing & Archetype Blueprint (Simulated evidence)',
        label: '50-Site Global Addressing & Archetype Blueprint (Simulated evidence)',
        platform: 'Global Portfolio Design Standard — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! === RFC 1918 SUPERNET ALLOCATION (SYNTHETIC EXAMPLE) ===
! Region 1 (EMEA):     10.16.0.0/12  -> Site 01..63  (/16 per site: 10.16..10.31)
! Region 2 (AMERICAS): 10.32.0.0/12  -> Site 01..63  (/16 per site)
! Region 3 (APAC):     10.48.0.0/12  -> Site 01..63  (/16 per site)
! Per-Site Internal Slice (example Site 10.20.0.0/16):
!   10.20.0.0/22   -> INFRA_VN / Loopback0 RLOCs / P2P /31 Underlay / AP Mgmt
!   10.20.16.0/20  -> VN_CORP (Anycast building pools)
!   10.20.32.0/20  -> VN_IOT / Voice
!   10.20.48.0/20  -> VN_OT_CONTROL (Purdue L0-L2, plants only)
!   10.20.64.0/20  -> VN_GUEST`
      },
      {
        title: 'Copy-Ready STAR Case-Study Interview Worksheet (Simulated evidence)',
        label: 'Copy-Ready STAR Case-Study Interview Worksheet (Simulated evidence)',
        platform: 'Principal Career Worksheet — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! S (Situation): [Site count, user/PLC scale, legacy pain, regulatory/uptime constraint]
! T (Task):      [Your EXACT ownership: HLD/LLD? Cutover lead? Escalation owner?]
! A (Action):    [Decision 1 + WHY | Decision 2 + Risk mitigated | Rejected alternative]
! R (Result):    [Measured before->after metric, e.g., MTTR, outage count, cutover window]
! HONESTY CHECK: Can you defend every CLI command, IP mask, and failure mode on a whiteboard?`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Every site in the 50-site portfolio maps cleanly to 1 of 4 repeatable archetypes (no snowflakes), uses non-overlapping RFC 1918 supernets for easy BGP summarization, and feeds authentic, whiteboard-defensible STAR stories.',
    comparisonTable: {
      title: '50-Site International Archetype Distribution (Synthetic Example)',
      headers: ['Archetype', 'Count', 'Port Range', 'Switching / Wireless Standard', 'ISE / CatC Model'],
      rows: [
        ['XL — Mega-HQ', '3', '2,000–8,000', 'Split Border/CP + C9300 + C9800-80 HA', 'Local ISE PSN pair + Regional CatC'],
        ['L — 24x7 Plant', '12', '500–2,000', 'Dual Border + IE-3400 PEN + IDMZ + C9800-40', 'Local ISE PSN + Regional CatC'],
        ['M — Regional Office', '15', '150–500', 'FIAB C9300 Stack + C9800-L HA / eWLC', 'Regional ISE PSN + CatC'],
        ['S — Remote Branch', '20', '<150', 'Non-Fabric L3 + FlexConnect + Local FW', 'Cloud/Regional Auth + Local Survive']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Global rollout slows to 1 site per quarter because every regional office demands custom VNs and VLANs',
        causes: ['Lack of formal **T-shirt archetype governance** and **Exception Review Board**.'],
        resolution: ['Freeze custom designs; enforce **90/10 standardization** (90% global archetype template, max 10% documented regional exception signed by Principal Architect).']
      },
      {
        symptom: 'Candidate struggles to answer deep follow-up questions during a STAR story in a Principal interview',
        causes: ['Story leaned on vague buzzwords ("we deployed SD-Access globally") instead of describing exact personally owned decisions and real tradeoffs.'],
        resolution: ['Use singular **"I decided / I troubleshooted"** for personal actions, include **one failure or near-miss + what you learned**, and verify honesty on every single number.']
      }
    ],
    interviewQA: [
      { q: 'How do you stop a 50-site global SD-Access rollout from turning into 50 incompatible snowflake designs?', a: 'B1-B2: Create 3 or 4 standard site sizes with fixed naming, IPs, and rules—and require senior approval for any custom change. Senior Detail: Publish **4 T-shirt archetypes (XL/L/M/S)**—including explicitly *excluding* tiny branches (S) from Fabric—alongside **global VN/SGT schemas**, `/16`-per-site RFC 1918 supernets for clean BGP summarization, Git-backed Day-N templates, and an **Architecture Exception Board**.', difficulty: 'Principal' },
      { q: 'Why does regionalizing ISE PSNs and Catalyst Center matter for an international 50-site design?', a: 'B1-B2: So a broken ocean cable or slow WAN link never locks out users in another continent or stops a factory from authenticating. Senior Detail: Data residency laws, WAN RTT (>100 ms impacts RADIUS/CAPWAP/telemetry), and survivability drive **regional Catalyst Center clusters** and **local ISE PSNs inside every XL/L site**—ensuring local authentication continues uninterrupted even during regional WAN isolation.', difficulty: 'Principal' },
      { q: 'What makes a Principal-level STAR interview story stand out from a mid-level story?', a: 'B1-B2: Explaining not just what you built, but *why* you chose it over another option, what went wrong, and how you fixed it safely. Senior Detail: Include **constraints** (budget, downtime, legacy OT), **explicit rejected alternatives** (why not full SD-Access at S-sites?), **personal ownership** (exact design/triage action), and **honest measured outcomes**—plus one blameless lesson learned.', difficulty: 'Principal' },
      { q: 'Should you ever exaggerate lab work as production experience in an interview?', a: 'B1-B2: Never—experienced interviewers notice immediately and you lose all trust. Senior Detail: Integrity is non-negotiable for Principal roles trusted with P1 outages and multi-million-dollar budgets. State clearly: *"In production I operated X; for Y, I designed a reference architecture and validated the workflow in my lab using Z."* Authentic depth beats inflated claims every time.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Personal 3-Story Principal Interview Portfolio Deck',
      objectives: ['Synthesize SD-Access architecture, OT/IT, and P1 triage skills', 'Verify every metric is honest and whiteboard-defensible'],
      steps: [
        'Draft **Story 1 (Architecture Design)**: a multi-site campus/plant segmentation choice including one rejected option.',
        'Draft **Story 2 (Deep Troubleshooting)**: a tough cross-plane incident traced systematically via CLI/logs to root cause.',
        'Draft **Story 3 (Governance / Saying No)**: declining over-engineering on small sites or fixing a risky upgrade/change-control process.',
        'Stress-test each story out loud in B1-B2 English (2.5 minutes max each) and mark every detail as Production vs Lab/Design.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Solution Design Guide', url: REFS.sdaCvd },
      { label: 'Cisco SD-Access Deployment Guide', url: REFS.sdaDeploy },
      { label: 'RFC 1918 — Address Allocation for Private Internets', url: REFS.rfc1918 }
    ]
  });

})();
