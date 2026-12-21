/**
 * Batch 5D.3 Cisco ACI Expert Masterclass — Module F: Endpoint Learning and Forwarding (14 Topics, 30 Packet Walks)
 * - Category: aci-expert-masterclass (Cisco ACI Expert Masterclass, icon '🕸️')
 * - Subcategory: aci-endpoints-forwarding (F. Endpoint Learning and Forwarding)
 * - Topic IDs: aci5d3-ep-*
 *
 * Reference Environment: EuroForge Precision Manufacturing GmbH (ACI_REFERENCE_ENVIRONMENT.md)
 * - DC-ALPHA (Pod 1): APIC-ALPHA-01/02/03, ALPHA-SPINE-101/102 (Node 101/102),
 *   ALPHA-LEAF-101..104 (Node 111..114, N9K-C93180YC-FX3), Border Leaves ALPHA-BL-105/106 (Node 115/116)
 * - Pod 1 TEP Pool: 10.0.0.0/16, Infra VLAN: 3967, GIPo: 225.0.0.0/15
 * - Pod 2 / Site 2 (DC-BETA): 10.1.0.0/16 (Node 211..216); Site 3 (DR-GAMMA): 10.2.0.0/16 (Node 311..316)
 * - Tenants: TEN-PRODUCTION (VRF-PROD VNID 2818049, BD-WEB-101..BD-ERP-104, EPG-WEB/APP/DB/ERP-MFG, L3OUT-WAN-BGP),
 *   TEN-DEVELOPMENT (VRF-DEV), TEN-SHARED (VRF-SHARED VNID 2883585, BD-SHARED-DNS-AD, EPG-SHARED-DNS-AD)
 *
 * Governance notes:
 * - All CLI, moquery, show endpoint, COOP, ELAM, and packet walk outputs are Simulated evidence (Device tested: 0).
 * - Zero real employer data, zero real credentials, 100% offline file:// compatible.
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
    id: 'aci-expert-masterclass',
    name: 'Cisco ACI Expert Masterclass',
    icon: '🕸️',
    summary: 'Production-grade Cisco Application Centric Infrastructure (ACI) architecture, APIC 6.0(x) object model, leaf-spine iVXLAN forwarding, COOP/IS-IS/MP-BGP control plane, tenant microsegmentation, L3Out routing, VMM integration, Multi-Pod/Multi-Site NDO, and Catalyst-to-ACI migration engineering.'
  };

  const SUB_EP = {
    id: 'aci-endpoints-forwarding',
    name: 'F. Endpoint Learning and Forwarding',
    summary: 'Deep Cisco ACI endpoint learning internals (EPM/EPMC/COOP), retention aging, mobility vs rogue/duplicate-IP detection, ARP/NDP proxy and gleaning, unknown unicast proxy vs flood, Anycast Gateway sclass/dclass hardware pipeline, 30 annotated end-to-end ACI Packet Walks (#01–#30), ELAM/COOP verification, and structured partial-reachability troubleshooting.'
  };

  const PLAT = 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence';

  const REFS = {
    apicFundamentals60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/fundamentals/cisco-apic-fundamentals-configuration-guide-60x.html',
    apicL2Config60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l2-configuration/cisco-apic-layer-2-networking-configuration-guide-60x.html',
    apicL3Config60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-60x.html',
    apicSecurity60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-60x.html',
    aciTroubleshoot60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/troubleshooting/cisco-apic-troubleshooting-guide-60x.html',
    aciForwardingWp: 'https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-aci-forwarding-white-paper.html',
    aciDesignWp: 'https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-737909.html',
    aciFaultsAll: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/aci-faults-and-error-messages-reference/cisco-aci-faults-and-system-messages-reference.html',
    ndoConfig42: 'https://www.cisco.com/c/en/us/td/docs/dcn/ndo/4x/configuration/cisco-nexus-dashboard-orchestrator-configuration-guide-42x.html'
  };

  // =========================================================================
  // 1. aci5d3-ep-local-learning-dataplane-vs-arp
  // =========================================================================
  addTopic(cisco, CAT, SUB_EP, {
    id: 'aci5d3-ep-local-learning-dataplane-vs-arp',
    title: 'Local Endpoint Learning (EP Table: Data-Plane Source MAC/IP vs ARP/GARP vs Unicast Control-Plane Gleaning)',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Dissect how Nexus 9000 CloudScale leaf ASICs (EPMC) and the Endpoint Manager (EPM) populate the local Endpoint Table via data-plane MAC/IP learning, ARP/GARP snooping, and BD subnet-constrained IP learning in EuroForge DC-ALPHA.',
    tags: ['Endpoint Learning', 'EPM', 'EPMC', 'Local EP Table', 'Limit IP Learning to Subnet', 'GARP'],
    overview: 'Unlike a traditional switch that learns only MAC addresses in a CAM table and relies purely on ARP for L3 adjacency, a Cisco ACI leaf learns both **MAC** and **IP-to-MAC** bindings inside a unified **Local Endpoint (EP) Table** managed by `epmc` (ASIC driver) and `epm` (control-plane daemon). In EuroForge `DC-ALPHA` (`Node 111..114`), local learning differs sharply between front-panel access ports and fabric spine uplinks: source MAC+IP learning from regular IPv4/IPv6 data frames occurs on local EPG ports when `Dataplane Learning` is enabled on the Bridge Domain, whereas **ARP**, **GARP**, and **IPv6 ND** packets trigger control-plane learning subject to `Limit IP Learning to Subnet`, `Enforce Subnet Check`, and `IP Data-plane Learning` flags on `BD-WEB-101` (`10.101.1.1/24`).',
    keyConcepts: [
      { term: 'Data-Plane Source MAC & IP Learning (`epmc` -> `epm`)', detail: 'When `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) transmits an IP packet on `ALPHA-LEAF-103` (`Node 113` `Eth1/5`, `vlan-101`), the CloudScale ASIC checks the Local Station Table (LST). On a miss, hardware installs the source MAC and (if `ipDataPlaneLearning` is enabled and `BD-WEB-101` has `unicastRoute=yes`) learns source IP `10.101.1.11` in `BD-WEB-101` / `VRF-PROD` with `sclass 16386`.' },
      { term: 'ARP / GARP Control-Plane Learning & `arp-flood` Interaction', detail: 'ARP Request, ARP Reply, and Gratuitous ARP (GARP) frames arriving on `Eth1/5` are punted or copied to `epm`/`arp` on `Node 113`. Even if IP data-plane learning is disabled on a BD (for example, to mitigate asymmetric-return L2 VIP spoofing), ARP/GARP/ND control-plane packets still refresh `10.101.1.11 -> 00:50:56:81:01:11` in the EP table.' },
      { term: 'BD Flags: `limitIpLearnToIpSubnet` & `unicastRoute`', detail: 'If `BD-WEB-101` has `unicastRoute=no` (pure L2 BD), the leaf learns **MAC-only** endpoints and never installs `/32` host IP entries. When `limitIpLearnToIpSubnet=yes` (default best practice), `Node 113` rejects learning an alien IP like `192.168.99.5` inside `BD-WEB-101` (`10.101.1.1/24`), preventing bogus `/32` entries from polluting `VRF-PROD` routing.' },
      { term: 'Control-Plane Gleaning vs Data-Plane Unicast Learning', detail: 'When traffic arrives from a remote L3 source or toward an unlearned BD host IP, `Node 113` issues a **Glean** ARP (`arp` process sends an ARP Request out the BD ports/GIPo) to force the silent host to reply—populating the local EP table via control-plane ARP rather than waiting for outbound data.' }
    ],
    architectureDetails: [
      {
        term: 'Local Endpoint Learning Pipeline on ALPHA-LEAF-103 (Node 113)',
        title: 'Local Endpoint Learning Pipeline on ALPHA-LEAF-103 (Node 113)',
        detail: 'EuroForge `DC-ALPHA` Local Learning Path (`EPG-WEB`, `vlan-101`, `BD-WEB-101`):\n```\n[Web-01: 10.101.1.11 / 00:50:56:81:01:11] ---> Node 113 Eth1/5 (vlan-101 -> sclass 16386)\n   |\n   +--> (A) IPv4/IPv6 Data Frame --> CloudScale ASIC LST lookup miss\n   |         +--> If BD unicastRoute=on & ipDataPlaneLearning=on --> Hardware learns MAC + IP\n   |         +--> Leaf flags: L (Local), V (vPC if Po), IP (/32 in VRF-PROD)\n   |\n   +--> (B) ARP / GARP / ND Frame --> CPU punt to epm / arp daemon\n             +--> Validates limitIpLearnToIpSubnet (10.101.1.0/24)\n             +--> Updates EPM DB --> COOP Publish to ALPHA-SPINE-101/102\n```'
      },
      {
        term: 'Local Endpoint Flags (`L`, `V`, `M`, `B`, `ps`, `static`)',
        title: 'Local Endpoint Flags (`L`, `V`, `M`, `B`, `ps`, `static`)',
        detail: 'Reading `show endpoint` on `Node 113` requires decoding flags accurately: `L` indicates a locally attached endpoint on a front-panel port or vPC (`V` indicates vPC peer-synced via CFS/ZMQ over fabric); `M` marks a remote MAC learned via iVXLAN data-plane; `B` indicates a transient bounce entry after mobility; `H` marks a hardware-programmed entry; `static` denotes an explicit APIC static EP (`fvStIp`) exempt from dataplane aging.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm `BD-WEB-101` has `unicastRoute=yes`, `limitIpLearnToIpSubnet=yes`, and matching gateway subnet (`10.101.1.1/24`) before attaching bare-metal or VMM servers. Operational Risk: Disabling `Limit IP Learning to Subnet` or leaving `IP Data-plane Learning` enabled on a BD carrying load-balancer DSR/VIP traffic or spoofed guest VMs can inject `/32` host routes for foreign subnets into `VRF-PROD`—blackholing legitimate traffic or triggering false IP moves.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If enabling `ipDataPlaneLearning=no` or `enforceSubnetCheck=yes` on `BD-WEB-101` drops hosts whose secondary IPs were omitted from BD subnets, immediately revert the BD boolean attribute (`ipDataPlaneLearning=yes` or add the missing secondary subnet) via APIC GUI/REST and execute `clear system internal epm endpoint key vrf TEN-PRODUCTION:VRF-PROD ip <ip>` on affected leaves to purge stale entries.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Local Endpoint Table and BD Learning Settings on ALPHA-LEAF-103 (Simulated evidence)',
        label: 'Inspect Local Endpoint Table and BD Learning Settings on ALPHA-LEAF-103 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify BD-WEB-101 learning flags on APIC-ALPHA-01
moquery -c fvBD -f 'fv.BD.name=="BD-WEB-101"' | egrep "name|unicastRoute|limitIpLearnToIpSubnet|ipLearning|unkMacUcastAct|arpFlood"

! On ALPHA-LEAF-103 (Node 113), inspect local EP table for EPG-WEB
show endpoint vrf TEN-PRODUCTION:VRF-PROD ip 10.101.1.11 detail
show system internal epm endpoint ip 10.101.1.11`
      },
      {
        title: 'Verify Hardware LST Programming vs EPM Control Plane State (Simulated evidence)',
        label: 'Verify Hardware LST Programming vs EPM Control Plane State (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Compare EPM software view against EPMC hardware ASIC programming on Node 113
vsh_lc -c "show system internal epmc endpoint mac 0050.5681.0111"
show vlan id 22 extended
clear system internal epm endpoint key vrf TEN-PRODUCTION:VRF-PROD ip 10.101.1.11`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `BD-WEB-101` has `unicastRoute=yes`, `limitIpLearnToIpSubnet=yes`, `ipLearning=yes`, `unkMacUcastAct=proxy`, and `arpFlood=no`. `show endpoint ... detail` on `Node 113` lists `0050.5681.0111` / `10.101.1.11` with flags `L` (`Eth1/5`, `vlan-101`, `sclass 16386`) and matching `epmc` hardware table state.',
    comparisonTable: {
      title: 'ACI Local Endpoint Learning Mechanisms Compared',
      headers: ['Learning Trigger', 'Engine / Path', 'What Is Learned', 'Primary Guardrails'],
      rows: [
        ['IPv4/IPv6 Unicast Data Frame', 'CloudScale ASIC (`epmc` -> `epm`)', 'MAC + Source IP (`/32` or `/128`)', '`ipLearning=yes`, `unicastRoute=yes`, `limitIpLearnToIpSubnet`'],
        ['Non-IP L2 Frame / L2-Only BD', 'CloudScale ASIC (`epmc` -> `epm`)', 'MAC only (no `/32` IP entry)', '`unicastRoute=no` or non-IP EtherType'],
        ['ARP Request / Reply / GARP', 'CPU Punt (`arp` -> `epm`)', 'MAC + Sender IP (`/32`)', '`limitIpLearnToIpSubnet`, `enforceSubnetCheck`'],
        ['Glean Trigger (Missing Host)', 'Leaf CPU sends ARP Request into BD', 'Learns target MAC + IP upon ARP Reply', 'BD subnet scope + Glean rate limiter (`CoPP`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Web-01 (10.101.1.11) shows MAC-only in `show endpoint` on Node 113 without an IPv4 /32 entry',
        causes: [
          '`BD-WEB-101` has `unicastRoute` disabled (`no`), or the BD subnet `10.101.1.1/24` is missing and `limitIpLearnToIpSubnet` blocked IP learning.',
          'Web-01 only sent L2 non-IP frames (e.g., LLDP/CDP) or had `ipLearning` disabled while never sending ARP/GARP.'
        ],
        resolution: [
          'Inspect `fvBD` attributes via `moquery -c fvBD -f \'fv.BD.name=="BD-WEB-101"\'` and verify `unicastRoute=yes` and `fvSubnet` `10.101.1.1/24` exists.',
          'Send a ping/ARP from `Web-01` to `10.101.1.1` (Anycast Gateway) and re-check `show endpoint ip 10.101.1.11 detail` on `Node 113`.'
        ]
      },
      {
        symptom: 'Foreign IP 192.168.50.10 appears in `VRF-PROD` EP table on Node 111 causing asymmetric blackholing',
        causes: [
          '`Limit IP Learning to Subnet` was disabled on `BD-APP-102`, allowing a misconfigured VM or NLB DSR packet to teach an out-of-subnet IP via dataplane learning.',
          'The VRF-level `Enforce Subnet Check` (`fvCtx` / `epControlP`) is disabled fabric-wide.'
        ],
        resolution: [
          'Re-enable `limitIpLearnToIpSubnet=yes` on `BD-APP-102` and consider enabling fabric-wide `Enforce Subnet Check` under `System > System Settings > Endpoint Controls`.',
          'Purge the rogue `/32` using `clear system internal epm endpoint key vrf TEN-PRODUCTION:VRF-PROD ip 192.168.50.10`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Data-Plane vs ARP Local Learning on ALPHA-LEAF-103',
      objectives: [
        'Differentiate `epm` (control-plane) and `epmc` (ASIC hardware) state on `Node 113`.',
        'Verify how `limitIpLearnToIpSubnet` protects `BD-WEB-101` against foreign source IPs.'
      ],
      steps: [
        'Query `BD-WEB-101` attributes on `APIC-ALPHA-01` with `moquery -c fvBD`.',
        'Inspect `show endpoint vrf TEN-PRODUCTION:VRF-PROD detail` and `vsh_lc -c "show system internal epmc endpoint ..."` on `Node 113`.',
        'Observe `epm` event logs after clearing `10.101.1.11` and triggering a single ARP vs IP packet.'
      ]
    },
    interviewQA: [
      {
        q: 'How does endpoint IP learning in Cisco ACI differ from traditional NX-OS switches?',
        a: 'B1-B2: Traditional switches learn only MAC addresses in CAM and rely on ARP tables for IP-to-MAC, whereas ACI leaves learn both MAC and IP-to-MAC bindings directly into a unified Endpoint Table. Senior Detail: In EuroForge `DC-ALPHA`, `Node 113` CloudScale hardware (`epmc`) extracts both source MAC and source IP from IPv4/IPv6 data packets—as well as ARP/GARP/ND—whenever `unicastRoute=yes` and `ipLearning=yes` on `BD-WEB-101`. That `/32` host entry drives `VRF-PROD` pervasive routing and COOP synchronization without running a dynamic routing protocol to servers. Follow-up: What happens if a BD has `unicastRoute=no`? The leaf learns MAC-only entries and performs pure L2 bridging.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why is `Limit IP Learning to Subnet` critical on Bridge Domains, and when does `IP Data-plane Learning` need to be disabled?',
        a: 'B1-B2: `Limit IP Learning to Subnet` stops a Bridge Domain from learning IPs that do not belong to its configured subnets, preventing spoofed or misconfigured hosts from hijacking traffic. Senior Detail: Even with `limitIpLearnToIpSubnet=yes`, certain architectures—such as Microsoft NLB multicast, Direct Server Return (DSR) VIPs, or firewall HA active/standby probes sending packets with a VIP source IP on two interfaces—can trigger rapid IP flapping if `IP Data-plane Learning` is enabled. Disabling `ipLearning` at the BD or VRF level forces IP learning exclusively onto ARP/GARP/ND control-plane frames. Follow-up: Does disabling IP data-plane learning break MAC learning? No, MAC addresses still learn in the data plane.',
        difficulty: 'Senior'
      },
      {
        q: 'Why might a silent bare-metal server on Node 111 appear in `show endpoint` with a MAC address but no IP address after boot?',
        a: 'B1-B2: If a server only sends non-IP L2 traffic (or fails DHCP/ARP) and receives no ARP glean triggers yet, the leaf only knows its MAC address. Senior Detail: On `ALPHA-LEAF-101`, PXE/LLDP/LACP frames populate the `00:50:56:81:03:41` MAC entry in `BD-DB-103`, while `/32` IP entry `10.103.1.41` requires either an IPv4 packet sourced from `10.103.1.41` (with `ipLearning=yes`) or an ARP/GARP/ND exchange. Once a peer in `EPG-APP` routes to `10.103.1.41`, `Node 111` or the spine triggers an ARP Glean to resolve and populate the IP. Follow-up: How do you force discovery? Ping the host from the leaf VRF (`iping -V TEN-PRODUCTION:VRF-PROD 10.103.1.41`) to trigger an immediate ARP glean.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why should an architect keep `IP Data-plane Learning` enabled on normal routed BDs like `BD-WEB-101` yet disable it on BDs hosting active/standby load-balancer VIPs or DSR?',
        a: 'B1-B2: Data-plane IP learning lets leaves learn server IPs fast from regular traffic, whereas load-balancer DSR or active/standby probes can emit packets with the same VIP from multiple interfaces and trigger false IP moves. Senior Detail: In EuroForge `DC-ALPHA`, disabling `ipDataPlaneLearning` on a dedicated VIP Bridge Domain keeps MAC learning in hardware while restricting `/32` IP-to-MAC updates strictly to ARP/GARP/ND control-plane frames—preventing asymmetric server replies from hijacking the VIP in COOP or triggering `rogueEpContPol` quarantine. Follow-up: Does disabling `ipDataPlaneLearning` stop L3 forwarding for learned hosts? No, as long as hosts answer ARP/GARP.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp },
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL2Config60 }
    ]
  });

  // =========================================================================
  // 2. aci5d3-ep-remote-learning-coop-spines
  // =========================================================================
  addTopic(cisco, CAT, SUB_EP, {
    id: 'aci5d3-ep-remote-learning-coop-spines',
    title: 'Remote Endpoint Learning (COOP Spine Proxy Database, Bounce Entries & Leaf-to-Leaf Dynamic Updates)',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Explain how local EPM entries publish via COOP (ZMQ/TCP) to Spine Proxy databases, how remote leaves learn remote endpoints via iVXLAN data-plane vs Spine Proxy forwarding, and how bounce entries bridge transient VM moves.',
    tags: ['COOP', 'Spine Proxy', 'Remote EP Learning', 'Bounce Entry', 'iVXLAN', 'EPM'],
    overview: 'A single ACI leaf does **not** hold the endpoint table of the entire fabric—only its own locally attached endpoints plus the **remote endpoints** it actively communicates with. Fabric-wide location truth resides in the **Council of Oracle Protocol (COOP)** database running on `ALPHA-SPINE-101` and `ALPHA-SPINE-102`. Whenever `Node 113` learns `Web-01` (`10.101.1.11`) locally, `epm` publishes a COOP citizen update over ZMQ/TCP to the spine oracles; spines synchronize via ZMQ and program their hardware **COOP Proxy** tables so any leaf can send packets to the Spine Proxy Anycast TEP when its local remote-EP cache lacks the destination.',
    keyConcepts: [
      { term: 'COOP Citizen-to-Oracle Synchronization (`epm` -> `coop`)', detail: 'Leaves act as **COOP Citizens** (`Node 111..116`), and Spines act as **COOP Oracles** (`Node 101/102`). Local EP adds, moves, and deletes are sent reliably from leaf `epm` to spine `coop` using ZeroMQ over TCP port `2900` inside `overlay-1` (`VRF overlay-1`), keeping the spine proxy table authoritative for the entire Pod.' },
      { term: 'Remote Endpoint Data-Plane Learning (Source Inner MAC/IP + Outer PTEP)', detail: 'When `Node 111` receives an iVXLAN-encapsulated packet from `Node 113` (`outer src TEP 10.0.16.113`, `inner src MAC 00:50:56:81:01:11`, `inner src IP 10.101.1.11`), `Node 111` learns `Web-01` as a **Remote Endpoint** pointing to `tunnel-to-10.0.16.113` (`flags: overlay` / non-`L`). Future replies from `Node 111` to `Web-01` go directly leaf-to-leaf via spine ECMP without hitting Spine Proxy lookup.' },
      { term: 'Spine Proxy Anycast TEPs (L2 MAC Proxy vs L3 IP Proxy)', detail: 'Spines advertise well-known Anycast Proxy TEPs in IS-IS `overlay-1` (separate Proxy VTEP addresses for MAC lookup, IPv4 lookup, and IPv6 lookup). If `Node 111` needs to reach `10.101.1.12` (`Web-02` on `Node 114`) without a remote EP entry yet, `Node 111` sends the iVXLAN frame to the Spine Proxy IPv4 TEP, and the spine re-encapsulates it to `10.0.16.114`.' },
      { term: 'Bounce Entries (`B` Flag) for In-Flight Mobility Continuity', detail: 'When `Web-01` vMotions from `Node 113` to `Node 114`, `Node 114` publishes the move to COOP. The spine instructs `Node 113` (or `Node 113` converts the old local entry) into a **Bounce Entry** (`B` flag) pointing to `10.0.16.114` for the bounce timer (`~630` seconds / `coop` sync). Remote leaves still caching `10.0.16.113` have their packets bounced cleanly via `Node 113` to `Node 114` until their remote EP caches update.' }
    ],
    architectureDetails: [
      {
        term: 'COOP Publication & Spine Proxy vs Direct Leaf-to-Leaf Forwarding',
        title: 'COOP Publication & Spine Proxy vs Direct Leaf-to-Leaf Forwarding',
        detail: 'EuroForge `DC-ALPHA` COOP & Remote Cache Lifecycle:\n```\n1) Web-02 (10.101.1.12) learned on Node 114 -> epm COOP publish -> ALPHA-SPINE-101/102\n2) App-01 on Node 111 has NO remote entry for 10.101.1.12 yet:\n   Node 111 --[iVXLAN Outer Dst: Spine Proxy IPv4 TEP]--> ALPHA-SPINE-101\n   ALPHA-SPINE-101 COOP HW lookup (10.101.1.12 -> 10.0.16.114) --> Node 114\n3) Web-02 replies to App-01:\n   Node 114 --[iVXLAN Outer Src: 10.0.16.114, Dst: 10.0.16.111]--> Node 111\n   Node 111 learns Remote EP (10.101.1.12 -> PTEP 10.0.16.114) in hardware!\n4) Subsequent Node 111 -> Node 114 flows bypass Spine Proxy lookup (direct TEP-to-TEP ECMP).\n```'
      },
      {
        term: 'Remote EP Entry Scope and Hardware Table Compression',
        title: 'Remote EP Entry Scope and Hardware Table Compression',
        detail: 'Because remote endpoints are learned on-demand only when a remote host actually sends traffic into a leaf (and can be aged aggressively via Remote EP aging without deleting local knowledge), a leaf holding 2,000 local VMs never wastes ASIC table capacity caching 100,000 unrelated endpoints from other racks.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify `overlay-1` IS-IS adjacency and COOP ZMQ peering between every leaf (`Node 111..116`) and both spines (`ALPHA-SPINE-101/102`) before declaring fabric forwarding ready. Operational Risk: A split-brain COOP database or dropped ZMQ session on one spine causes asymmetric intermittent blackholing—50% of ECMP-hashed Spine Proxy packets land on a spine whose COOP repository lacks the destination TEP and get dropped.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Never reboot all spines simultaneously to clear a COOP anomaly. If a single spine (`ALPHA-SPINE-102`) exhibits stale COOP entries or ZMQ stalls, isolate it via graceful spine maintenance/IS-IS overload or clear its specific stale COOP record (`clear system internal coop ...` / targeted `epm` refresh on the owning leaf), verify `ALPHA-SPINE-101` handles 100% of proxy traffic cleanly, and then restore `ALPHA-SPINE-102`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify COOP Citizen-Oracle Status and Spine Repository on ALPHA-SPINE-101 (Simulated evidence)',
        label: 'Verify COOP Citizen-Oracle Status and Spine Repository on ALPHA-SPINE-101 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-SPINE-101 (Node 101): check COOP citizen peers and EP repository
show coop internal info adjacency
show coop internal info repo ep key 2818049 10.101.1.12
show coop internal info repo ep key 16056421 0050.5681.0112`
      },
      {
        title: 'Verify Remote EP and Bounce Entries on Leaves (Simulated evidence)',
        label: 'Verify Remote EP and Bounce Entries on Leaves (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-LEAF-101 (Node 111): verify remote EP learned with outer TEP 10.0.16.114
show endpoint vrf TEN-PRODUCTION:VRF-PROD ip 10.101.1.12 detail

! On ALPHA-LEAF-103 (Node 113): inspect Bounce Entry (B flag) after VM vMotion to Node 114
show endpoint vrf TEN-PRODUCTION:VRF-PROD mac 0050.5681.0111 detail`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show coop internal info adjacency` on `ALPHA-SPINE-101` lists all six leaves (`Node 111..116`) in `ESTABLISHED` state; `show coop internal info repo ep` resolves `10.101.1.12` to TEP `10.0.16.114`. On `Node 111`, `show endpoint` displays `10.101.1.12` as a remote entry via `tunnel` (`10.0.16.114`), and on `Node 113`, a moved endpoint shows the `B` (bounce) flag pointing to the new leaf TEP.',
    comparisonTable: {
      title: 'Local EP Table vs Remote EP Cache vs Spine COOP Database',
      headers: ['Database / Location', 'What It Stores', 'Population Mechanism', 'What Happens on Miss'],
      rows: [
        ['Leaf Local EP Table (`Node 113`)', 'Hosts directly attached to `Node 113` ports/vPCs', 'Data-plane MAC/IP, ARP/GARP/ND, static EP', 'Unknown local L2/L3 forwarded to Spine Proxy or BD Flood'],
        ['Leaf Remote EP Cache (`Node 111`)', 'Remote hosts actively talking to `Node 111`', 'iVXLAN inner src MAC/IP + outer src PTEP', 'Packet encapsulated to Spine Proxy Anycast TEP'],
        ['Spine COOP Database (`Node 101/102`)', 'Authoritative Pod-wide EP-to-Leaf-TEP map', 'COOP ZMQ updates from all leaves in the Pod', 'If `unkMacUcastAct=proxy`, spine drops or triggers glean']
      ]
    },
    troubleshooting: [
      {
        symptom: 'First packet to a known host on Node 114 succeeds only 50% of the time depending on ECMP hash to Spine 101 vs Spine 102',
        causes: [
          'COOP ZMQ adjacency between `Node 114` and `ALPHA-SPINE-102` dropped or stalled, leaving `ALPHA-SPINE-102` without `10.0.16.114` mapping.',
          'Underlay `overlay-1` IS-IS or Spine Proxy Anycast TEP reachability is inconsistent on one spine.'
        ],
        resolution: [
          'Run `show coop internal info adjacency` and `show coop internal info repo ep` on both `ALPHA-SPINE-101` and `ALPHA-SPINE-102` to spot the desynchronized spine.',
          'Check `show isis adjacency vrf overlay-1` and `acidiag fnvread`, then restore `overlay-1` reachability or restart `coop` cleanly on the single faulty spine.'
        ]
      },
      {
        symptom: 'Traffic from Node 111 to a newly vMotioned VM drops for several minutes even though COOP already points to Node 114',
        causes: [
          'A stale remote EP entry on `Node 111` still points to old TEP `10.0.16.113`, and bounce-entry programming failed on `Node 113` (or `disable-remote-ep-learn` / bounce timer expired early).',
          'The VM did not send return traffic or GARP after vMotion, so `Node 111` never overwrote its remote PTEP cache.'
        ],
        resolution: [
          'Inspect `show endpoint ip <vm-ip> detail` on `Node 111` (check outer PTEP) and `Node 113` (check `B` bounce flag).',
          'Flush the stale remote entry on `Node 111` or trigger an ARP/GARP from the VM on `Node 114` to force immediate remote-EP update.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing COOP Publication and Remote EP Cache Convergence',
      objectives: [
        'Inspect COOP Oracle repository entries on `ALPHA-SPINE-101` and verify outer PTEP resolution.',
        'Trace how `Node 111` transitions from Spine Proxy forwarding to direct Leaf-to-Leaf iVXLAN forwarding.'
      ],
      steps: [
        'Run `show coop internal info adjacency` and `show coop internal info repo ep` on `ALPHA-SPINE-101`.',
        'Observe `show endpoint ip 10.101.1.12 detail` on `Node 111` before and after `Web-02` replies.',
        'Simulate an endpoint move and verify the `B` (bounce) flag on the source leaf.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does ACI use COOP on the spines instead of BGP EVPN Type-2 routes distributed to every leaf?',
        a: 'B1-B2: COOP keeps the full fabric endpoint table only on the spines so leaves only cache remote endpoints they actively communicate with, saving leaf ASIC memory. Senior Detail: In EuroForge `DC-ALPHA`, `Node 111..116` never hold a full-mesh remote EP database; instead, they publish local endpoints to `ALPHA-SPINE-101/102` via COOP and rely on Spine Proxy Anycast TEPs for cold-start flows, learning remote PTEPs opportunistically from incoming iVXLAN headers. Note that Multi-Site (`ISN`) does use MP-BGP EVPN between Border Gateways (`BL/BGW`), while intra-Pod remains COOP. Follow-up: When is a Spine Proxy lookup bypassed? Whenever the ingress leaf already holds a valid remote EP entry for the destination.',
        difficulty: 'Senior'
      },
      {
        q: 'What is an ACI Bounce Entry (`B` flag) and why is it necessary during VM vMotion?',
        a: 'B1-B2: A Bounce Entry temporarily redirects packets arriving at a VM’s old leaf to its new leaf while other leaves update their caches. Senior Detail: When `Web-01` moves from `Node 113` to `Node 114`, `Node 111` may still hold a cached remote EP entry pointing to `10.0.16.113`. Without a bounce entry, `Node 113` would drop those packets as unknown local endpoints. Instead, COOP/EPM installs a `B` entry on `Node 113` forwarding them via iVXLAN to `10.0.16.114` until `Node 111` learns the new PTEP from return traffic or remote aging expires. Follow-up: Does a bounce entry apply to L3 routed traffic too? Yes, both MAC and IP bounce entries exist transiently during moves.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How does an ingress leaf know whether to encapsulate a packet to a specific remote leaf TEP or to the Spine Proxy Anycast TEP?',
        a: 'B1-B2: The ingress leaf checks its hardware endpoint/host table: if it sees a remote entry with a leaf TEP, it sends directly there; on a miss for a valid BD/VRF route, it sends to the Spine Proxy TEP. Senior Detail: On `Node 111`, if `10.101.1.12` is present in the remote EP/host table (`tunnel -> 10.0.16.114`), hardware sets the outer iVXLAN destination to `10.0.16.114`. If `10.101.1.12` is absent, LPM matches the pervasive BD subnet `10.101.1.0/24` pointing to the Spine Proxy IPv4 Anycast TEP (or L2 miss to the Spine Proxy MAC TEP when `unkMacUcastAct=proxy`). Follow-up: What if `unkMacUcastAct=flood`? Unknown L2 unicast goes to the BD GIPo multicast TEP instead of the Spine Proxy.',
        difficulty: 'Senior'
      },
      {
        q: 'When designing vPC-attached servers across `ALPHA-LEAF-101` and `ALPHA-LEAF-102`, what outer TEP does COOP store and why?',
        a: 'B1-B2: COOP stores the shared vPC Virtual TEP (`VIP TEP`, e.g., `10.0.16.211`) rather than a single leaf physical TEP so either vPC peer can receive and locally deliver traffic. Senior Detail: Because `Node 111` and `Node 112` sync local vPC endpoints (`L` + `V` flags) over ZMQ/CFS and share the identical vPC Anycast VTEP `10.0.16.211`, remote leaves and spines can ECMP-hash iVXLAN flows to either peer—avoiding east-west peer-link hairpins unless one member port on a peer fails. Follow-up: What happens if a leaf uplink fails on `Node 111`? `Node 111` withdraws the vPC VIP TEP from IS-IS so spines hash strictly to `Node 112`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp },
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 }
    ]
  });

  // =========================================================================
  // 3. aci5d3-ep-retention-aging-silence
  // =========================================================================
  addTopic(cisco, CAT, SUB_EP, {
    id: 'aci5d3-ep-retention-aging-silence',
    title: 'Endpoint Retention Timer, Local/Remote Aging, Dataplane Refresh & Why Silent Endpoints Disappear',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze ACI Endpoint Retention Policy (`fvEpRetPol`), local vs remote aging intervals, 75% ARP/ND pre-expiry refresh probes, and why silent standby or unidirectional endpoints vanish from EP tables.',
    tags: ['Endpoint Retention', 'Aging', 'fvEpRetPol', 'Silent Host', 'Bounce Aging', 'Local vs Remote Aging'],
    overview: 'Endpoints in Cisco ACI are dynamic state entries governed by strict hardware and control-plane aging timers defined in the **Endpoint Retention Policy (`fvEpRetPol`)** attached to each Bridge Domain (`fvBD`) and VRF (`fvCtx`). By default, **Local Endpoint Aging** is `900` seconds (15 minutes) and **Remote Endpoint Aging** is `300` seconds (5 minutes), while the **Bounce Entry Aging** interval is `630` seconds. Crucially, if a silent host (such as an active/standby NIC pair, cold standby appliance, or receive-only syslog/backup listener) emits zero frames, `Node 113` sends up to three unicast ARP/ND probes starting at **75% of the local retention timer** (`~675s`); if unanswered, the endpoint is purged from local EPM and withdrawn from COOP—triggering sudden reachability loss unless properly handled.',
    keyConcepts: [
      { term: 'Local EP Retention (`localEpAgeIntvl`, default 900s) & 75% Refresh Probe', detail: 'At 75% of `localEpAgeIntvl` (e.g., `675s` of inactivity), `epm` checks hardware hit bits on `Node 113`. If the host was idle, `Node 113` sends three ARP/ND verification requests spaced at intervals before `900s`. Any reply or inbound data packet resets the hit bit and retains the endpoint.' },
      { term: 'Remote EP Retention (`remoteEpAgeIntvl`, default 300s)', detail: 'Remote entries learned on `Node 111` via iVXLAN age out faster (`300s` default) because `Node 111` does not probe remote hosts directly; if traffic ceases for 5 minutes, `Node 111` purges the cache entry and simply falls back to Spine Proxy lookup on the next packet.' },
      { term: 'Hold Interval (`holdIntvl`, default 6s) & Move Frequency (`moveFreq`)', detail: 'After a local endpoint is deleted or during rapid flapping, `holdIntvl` (`6s` default, configurable `5-65535s`) dampens immediate re-learning spikes, while `bounceAgeIntvl` (`630s`) governs how long stale-path bounce entries survive after a move.' },
      { term: 'Why Silent Endpoints Disappear (and How `arpFlood` / `unkMacUcastAct` Decide Fate)', detail: 'A passive firewall/storage standby IP or silent telemetry collector that ignores ARP/ICMP eventually ages out of `Node 113` and COOP. Once gone from COOP, inbound flows hit a COOP miss: under `unkMacUcastAct=proxy` + `arpFlood=off`, L2 packets drop at the spine, whereas L3 packets trigger a glean ARP (`arp` probe) that only succeeds if the silent host finally answers ARP.' }
    ],
    architectureDetails: [
      {
        term: 'ACI Endpoint Retention & Aging Timeline (Default `fvEpRetPol`)',
        title: 'ACI Endpoint Retention & Aging Timeline (Default `fvEpRetPol`)',
        detail: 'Default Aging Lifecycle for `Web-01` (`10.101.1.11`) on `Node 113`:\n```\nt = 0s      : Web-01 sends frame -> Local EP learned (L flag); COOP updated.\nt = 0..675s : Hardware hit-bit checked periodically; any traffic from Web-01 resets timer.\nt = 675s    : (75% of 900s) No hit-bit! Node 113 sends ARP/ND probe #1 -> #2 -> #3.\n  - If Web-01 replies -> Timer resets to 0s (endpoint stays alive!).\n  - If silent / no reply ->\nt = 900s    : Local EP deleted from Node 113 + COOP DELETE sent to ALPHA-SPINE-101/102!\n(Meanwhile, remote cache on Node 111 ages independently at 300s without probing.)\n```'
      },
      {
        term: 'Static Endpoint Bindings (`fvStIp`) vs Timer Tuning',
        title: 'Static Endpoint Bindings (`fvStIp`) vs Timer Tuning',
        detail: 'Raising `localEpAgeIntvl` to `1800s` or `3600s` helps moderately quiet servers, but genuinely silent devices (unidirectional UDP sinks or multicast receivers that drop unicast ARP? Wait—a host that never sends packets yet answers ARP survives the 75% probe; a host with a suppressed ARP stack or disabled NIC response requires a **Static Endpoint** `fvStIp` under the EPG, or periodic keepalive traffic).'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Audit whether silent devices ignore ARP/ICMP before increasing `fvEpRetPol` timers or configuring `fvStIp` static endpoints on `EPG-DB` or `EPG-ERP-MFG`. Operational Risk: Setting `localEpAgeIntvl` excessively high (e.g., `>3600s`) without `epLoopProtectPol` keeps stale moved or decommissioned IPs trapped in COOP, while configuring `fvStIp` static endpoints on dynamic vMotion EPGs breaks mobility—the endpoint remains pinned to the wrong static port after vMotion.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Bind custom `fvEpRetPol` policies to a single test Bridge Domain (`BD-ERP-104`) rather than modifying `uni/tn-common/epRetP-default`. To revert immediately, re-point `BD-ERP-104` `fvRsBdToEpRet` back to `default` (`900s` local / `300s` remote / `630s` bounce) and delete any erroneous `fvStIp` static endpoint MOs via APIC GUI/REST.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Endpoint Retention Policy Objects on APIC (Simulated evidence)',
        label: 'Inspect Endpoint Retention Policy Objects on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Check default and custom Endpoint Retention Policies
moquery -c fvEpRetPol
moquery -c fvRsBdToEpRet -f 'fv.RsBdToEpRet.dn*"BD-ERP-104"'`
      },
      {
        title: 'Inspect Hardware Hit-Bit / Aging Timestamps and Trigger Manual Glean Test (Simulated evidence)',
        label: 'Inspect Hardware Hit-Bit / Aging Timestamps and Trigger Manual Glean Test (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-LEAF-104 (Node 114): view EPM aging timers and active local/remote flags
show system internal epm endpoint ip 10.104.1.45
show system internal epm counters
! Trigger an L3 glean probe from VRF-PROD if a silent host aged out
iping -V TEN-PRODUCTION:VRF-PROD 10.104.1.45 -c 3`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c fvEpRetPol` shows `localEpAgeIntvl=900`, `remoteEpAgeIntvl=300`, `bounceAgeIntvl=630`, and `holdIntvl=6` on `default`. `show system internal epm endpoint` displays the live local age timer and hit-bit refresh status, and `iping` triggers an ARP glean that re-learns an ARP-responsive silent host.',
    comparisonTable: {
      title: 'ACI Endpoint Retention Timers & Operational Impact',
      headers: ['Timer (`fvEpRetPol`)', 'Default Value', 'Scope', 'Effect When Tuned Too Low vs Too High'],
      rows: [
        ['`localEpAgeIntvl`', '900s (15 min)', 'Local Leaf + COOP', 'Too low: excess ARP probes/CPU; Too high: stale decommissioned hosts linger'],
        ['`remoteEpAgeIntvl`', '300s (5 min)', 'Remote Leaf Cache', 'Too low: more Spine Proxy lookups; Too high: longer dependence on bounce entries'],
        ['`bounceAgeIntvl`', '630s (~10.5 min)', 'Source Leaf after Move', 'Too low: packet drops during slow remote-cache refresh; Too high: stale bounce state'],
        ['`holdIntvl`', '6s', 'Post-delete dampening', 'Too high: delays legitimate re-learning after brief port flap or server reboot']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A passive manufacturing sensor (10.104.1.45) in BD-ERP-104 becomes unreachable every 15 minutes until an engineer pings from the leaf',
        causes: [
          'The sensor transmits UDP only during batch cycles (>20 minutes apart) and drops or ignores ARP unicast probes sent at the 75% retention mark (`675s`), causing `Node 114` to delete it at `900s`.',
          'Because `BD-ERP-104` has `unkMacUcastAct=proxy`, L2 frames toward the unlearned MAC drop at the spine once COOP withdraws the entry.'
        ],
        resolution: [
          'Confirm whether `10.104.1.45` is missing from `show endpoint` and `show coop internal info repo ep` during the outage window.',
          'Fix host ARP behavior or configure a **Static Endpoint** (`fvStIp`) under `EPG-ERP-MFG` if the device is physically static on `Node 114` `Eth1/8`, or extend `localEpAgeIntvl` in a dedicated `fvEpRetPol`.'
        ]
      },
      {
        symptom: 'Remote leaf Node 111 falls back to Spine Proxy lookups every 5 minutes for a bursty database batch job',
        causes: [
          'Default `remoteEpAgeIntvl` (`300s`) expires between batch bursts that occur every 6–10 minutes.',
          'Normal behavior in ACI—remote caches intentionally age at `300s` to conserve leaf ASIC space.'
        ],
        resolution: [
          'Verify whether Spine Proxy forwarding causes any loss; if COOP on `ALPHA-SPINE-101/102` is healthy, the first packet succeeds via Spine Proxy and re-populates `Node 111`.',
          'Only raise `remoteEpAgeIntvl` (up to `600s`–`900s`) if latency-sensitive first-packet jitter requires persistent leaf-to-leaf caching.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Observing 75% Pre-Expiry Probes and Remote vs Local Aging',
      objectives: [
        'Inspect `fvEpRetPol` defaults and verify how `Node 114` probes idle local endpoints.',
        'Differentiate `remoteEpAgeIntvl` (`300s`) expiry from `localEpAgeIntvl` (`900s`) deletion.'
      ],
      steps: [
        'Query `fvEpRetPol` on `APIC-ALPHA-01` and map the active policy on `BD-ERP-104`.',
        'Observe `show system internal epm endpoint` timestamps on `Node 114` for an idle host vs an active host.',
        'Verify that clearing a remote cache entry on `Node 111` does not delete the local EP or COOP record on `Node 114`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does a silent endpoint disappear from ACI after 15 minutes even when its physical link stays UP?',
        a: 'B1-B2: ACI ages inactive local endpoints after 900 seconds by default if they send no traffic and fail to answer the leaf’s pre-expiry ARP/ND probes. Senior Detail: At 75% of `localEpAgeIntvl` (`675s`), `epm` on `Node 114` inspects ASIC hit bits; seeing zero outbound frames from the host, it sends up to three ARP/ND verification requests. If the host is completely silent or drops ARP probes (e.g., an asymmetric standby interface or firewall filtering ARP), `Node 114` deletes the EP at `900s` and instructs COOP to remove it from `ALPHA-SPINE-101/102`. Follow-up: What is the cleanest fix for a physically static silent appliance? Configure a Static Endpoint (`fvStIp`) in the EPG—never use static EPs for vMotion VMs.',
        difficulty: 'Senior'
      },
      {
        q: 'Why is the default Remote Endpoint Aging timer (300s) shorter than Local Endpoint Aging (900s)?',
        a: 'B1-B2: Remote entries are just local performance caches on other leaves, so aging them faster saves leaf hardware table space without losing fabric-wide knowledge. Senior Detail: Even after `Node 111` ages out `10.101.1.12` at `300s`, `Node 114` still holds the authoritative local entry and `ALPHA-SPINE-101/102` still hold the COOP record for `900s` (refreshed by `Node 114`). When `Node 111` sends a new packet after 6 minutes, it simply encapsulates to the Spine Proxy Anycast TEP, and the reply from `Node 114` immediately re-populates `Node 111`’s remote cache. Follow-up: Could increasing `remoteEpAgeIntvl` above `localEpAgeIntvl` cause issues? Yes, if a host silently disappears, remote leaves rely longer on stale PTEPs or bounce timers.',
        difficulty: 'Intermediate'
      },
      {
        q: 'What happens if a BD has `unicastRoute=no` (L2-only) and a silent endpoint ages out?',
        a: 'B1-B2: With `unicastRoute=no`, the leaf cannot send L3 ARP probes using a BD SVI IP, so MAC-only endpoints rely on data-plane traffic or external L2 ARP floods to stay learned. Senior Detail: Because a pure L2 BD has no Anycast Gateway IP to source an ARP Request, `epm` cannot execute an L3 ARP verification probe on behalf of the BD unless an external router probes it; once the silent MAC ages out of COOP, `unkMacUcastAct=proxy` drops inbound L2 frames at the spine until the host transmits again—making `unkMacUcastAct=flood` common on L2-only BDs with silent appliances. Follow-up: What security trade-off does `unkMacUcastAct=flood` introduce? Unknown unicast floods across the BD GIPo to all leaves where the BD is deployed.',
        difficulty: 'Senior'
      },
      {
        q: 'Why is configuring Static Endpoints (`fvStIp`) to solve silent-host aging dangerous on vMM-integrated or vPC-dynamic EPGs?',
        a: 'B1-B2: Static endpoints hard-pin an IP/MAC to a specific leaf port and bypass dynamic mobility, so if a VM vMotions elsewhere, traffic keeps forwarding to the pinned port until an admin deletes the static entry. Senior Detail: Under `EPG-ERP-MFG` or `EPG-APP`, `fvStIp` disables aging and ignores dynamic GARP moves from `VCENTER-ALPHA-01`, creating an instant blackhole after live migration. Reserve `fvStIp` strictly for physically immovable silent appliances (or increase `localEpAgeIntvl` / enable `arpFlood=yes` when mobility is required). Follow-up: How do you distinguish static entries in `show endpoint`? They carry the `static` flag.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL2Config60 },
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp }
    ]
  });

  // =========================================================================
  // 4. aci5d3-ep-movement-rogue-duplicate-ip
  // =========================================================================
  addTopic(cisco, CAT, SUB_EP, {
    id: 'aci5d3-ep-movement-rogue-duplicate-ip',
    title: 'Endpoint Mobility vs Rogue Endpoint Detection vs Duplicate IP Flapping (epLoopProtectPol, rogueEpContPol)',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Differentiate healthy VMware vMotion mobility from L2 loops and duplicate-IP flapping across EuroForge DC-ALPHA leaves, and tune `epLoopProtectPol`, `rogueEpContPol`, and `ipAgingPol` safely.',
    tags: ['Endpoint Mobility', 'Rogue Endpoint', 'Duplicate IP', 'epLoopProtectPol', 'rogueEpContPol', 'Quarantine'],
    overview: 'In a dynamic data center like EuroForge `DC-ALPHA`, endpoints legitimately move between `Node 111/112` and `Node 113/114` during VMware ESXi vMotion. However, to an ACI leaf ASIC, **legitimate vMotion**, **an external L2 loop (`MAC move`)**, and **a duplicate IP address active on two servers (`IP move`)** all initially look like the same event: an already-learned MAC or IP suddenly arriving on a different port or remote leaf TEP. ACI protects the fabric using three distinct mechanisms: **EP Loop Protection (`epLoopProtectPol`)**, **Rogue Endpoint Control (`rogueEpContPol`)**, and **IP Aging (`ipAgingPol`)**—which must be tuned carefully so real duplicate-IP outages are contained without falsely quarantining active cluster VIPs.',
    keyConcepts: [
      { term: 'Legitimate Endpoint Mobility (MAC + IP Move with Bounce)', detail: 'During a clean vMotion of `App-01` (`10.102.1.21`) from `Node 111/112` to `Node 113`, ESXi issues a RARP/GARP on `Node 113` `Eth1/20`. `Node 113` learns the MAC+IP locally, publishes an updated sequence/location to COOP, and the old leaf converts `App-01` to a Bounce Entry (`B`). Total moves = `1`, so zero loop/rogue action fires.' },
      { term: 'EP Loop Protection (`epLoopProtectPol`) vs BD Move Frequency', detail: '`epLoopProtectPol` (disabled or `port-disable` / `bd-learn-disable`) monitors how fast endpoints jump across ports on the *same* or *different* leaves (e.g., `4` moves within `180s` or `moveFreq`). When an unmanaged switch outside `Node 113` creates a bridging loop, `epLoopProtectPol` can disable learning on the BD (`bd-learn-disable`) or err-disable the offending port.' },
      { term: 'Rogue Endpoint Control (`rogueEpContPol`) Quarantine', detail: 'Available in APIC `3.2+`/`6.0(x)` under System Endpoint Controls, `rogueEpContPol` detects excessive MAC or IP moves across ports/leaves (default threshold e.g., `6` moves in `30s`, hold interval `1800s`). When triggered, ACI **freezes** the offending MAC/IP on the last/quarantined entry (`rogue` flag, fault `F2958`/`F3482`), dropping new move updates until cleared or hold expires.' },
      { term: 'Duplicate IP Flapping vs Active/Active Load-Balancer VIPs', detail: 'If two Linux VMs (`Node 111` and `Node 114`) are accidentally assigned `10.102.1.50` with different MACs (`00:50:56:81:02:50` vs `00:50:56:81:02:51`), ACI rapidly flips the `/32` IP entry between `10.0.16.111` and `10.0.16.114` in COOP—breaking both servers intermittently and triggering Rogue EP quarantine if `rogueEpContPol` is enabled.' }
    ],
    architectureDetails: [
      {
        term: 'Mobility vs Loop vs Duplicate-IP Decision Matrix',
        title: 'Mobility vs Loop vs Duplicate-IP Decision Matrix',
        detail: 'Comparing Move Signatures in `DC-ALPHA`:\n```\n1) Healthy vMotion:        Same MAC + Same IP -> 1 move (Node 111 -> Node 113) + GARP -> Normal!\n2) External L2 Loop:       Same MAC bouncing between Eth1/5 & Eth1/6 rapidly -> epLoopProtectPol!\n3) Duplicate IP Conflict:  Same IP (10.102.1.50) oscillating between MAC-A (Node 111) & MAC-B (Node 114)\n                           -> COOP IP flapping -> rogueEpContPol freezes IP (rogue flag)!\n4) Multi-NIC / LB Probe:   IP moves frequently without real loop -> Disable ipLearning on BD or tune threshold.\n```'
      },
      {
        term: 'IP Aging Policy (`ipAgingPol`) for Multi-IP / Stale IP Hygiene',
        title: 'IP Aging Policy (`ipAgingPol`) for Multi-IP / Stale IP Hygiene',
        detail: 'By default in ACI, a MAC can retain multiple learned IPs (up to max per-MAC limit), and an unused secondary IP might remain attached to a MAC until the MAC itself ages. Enabling **`ipAgingPol`** (`System > System Settings > Endpoint Controls > IP Aging`) probes individual IPs attached to a MAC at 75% of retention so orphaned secondary IPs expire cleanly without deleting the primary VM MAC.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Audit all workloads using DSR, Microsoft NLB, or shared cluster VIPs (and disable `IP Data-plane Learning` on their BDs if needed) **before** enabling `rogueEpContPol` in `TEN-PRODUCTION`. Operational Risk: Enabling `rogueEpContPol` with aggressive thresholds or `bd-learn-disable` on `epLoopProtectPol` can freeze a legitimate production gateway/VIP for 30 minutes (`1800s`) or halt all new MAC learning across an entire Bridge Domain during a vMotion storm.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If `rogueEpContPol` falsely quarantines a production cluster VIP (`rogue` flag), immediately clear the rogue state via APIC GUI (`System > Faults` or `Operational > Rogue Endpoints` -> Clear) or leaf CLI (`clear system internal epm endpoint ...` / disabling `rogueEpContPol` adminState) and disable `ipLearning` on the specific Bridge Domain before re-enabling fabric-wide rogue protection.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Rogue EP, EP Loop Protection, and IP Aging Policies on APIC (Simulated evidence)',
        label: 'Inspect Rogue EP, EP Loop Protection, and IP Aging Policies on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify global Endpoint Control policies on APIC-ALPHA-01
moquery -c epLoopProtectP
moquery -c epControlP
moquery -c epIpAgingP
moquery -c faultInst -f 'fault.Inst.code=="F2958" or fault.Inst.code=="F3482"'`
      },
      {
        title: 'Inspect Endpoint Move History and Rogue Quarantine State on Leaf (Simulated evidence)',
        label: 'Inspect Endpoint Move History and Rogue Quarantine State on Leaf (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Check EPM endpoint history, rogue flag, and move counters on ALPHA-LEAF-101 (Node 111)
show system internal epm endpoint ip 10.102.1.50
show system internal epm event-history endpoint | grep -A 5 10.102.1.50
show coop internal info repo ep key 2818049 10.102.1.50`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `epLoopProtectP`, `epControlP` (`rogueEpContPol`), and `epIpAgingP` configuration states; when a duplicate IP `10.102.1.50` flaps between `Node 111` and `Node 114`, `show system internal epm endpoint` displays rapidly incrementing move counts and the `rogue` flag alongside APIC fault `F3482`/`F2958`.',
    comparisonTable: {
      title: 'ACI Endpoint Loop, Rogue EP, and IP Aging Controls',
      headers: ['Policy Object', 'Scope', 'Trigger Condition', 'Enforcement Action & Caution'],
      rows: [
        ['`epLoopProtectPol`', 'Fabric-wide (Access/BD)', 'Rapid MAC moves across ports (`loopDetectIntvl` / `loopDetectMult`)', '`port-disable` or `bd-learn-disable`; caution: `bd-learn-disable` freezes whole BD'],
        ['`rogueEpContPol` (`epControlP`)', 'Fabric-wide', 'Excessive MAC or IP moves across ports/leaves (`rogueEpDetectIntvl`)', 'Quarantines/freezes specific MAC/IP (`rogue` flag); does not shut entire port'],
        ['`ipAgingPol` (`epIpAgingP`)', 'Fabric-wide', 'Individual IP idle for 75% of local EP retention', 'Probes & ages stale secondary IPs while preserving active MAC']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Clients intermittently connect to wrong server at 10.102.1.50, then both servers become completely unreachable for 30 minutes',
        causes: [
          'Two servers (`Node 111` and `Node 114`) hold duplicate IP `10.102.1.50` with distinct MACs, causing COOP IP moves on every ARP/data packet.',
          'Once move count crosses `rogueEpContPol` threshold, ACI quarantines `10.102.1.50` (`rogue` flag) for the hold interval (`1800s`), freezing forwarding updates.'
        ],
        resolution: [
          'Check `show system internal epm event-history endpoint` on `Node 111` and `Node 114` to capture both competing MAC addresses and their exact physical interfaces.',
          'Fix the duplicate OS IP configuration on the offending VM/server, then clear the rogue quarantine entry on APIC/leaves so the legitimate host re-learns cleanly.'
        ]
      },
      {
        symptom: 'All new hosts in BD-WEB-101 suddenly stop being learned on Node 113 after a lab switch was plugged into Eth1/9',
        causes: [
          'An external STP-less bridging loop on `Eth1/9` triggered `epLoopProtectPol` configured with `bd-learn-disable`, halting MAC/IP learning on `BD-WEB-101` on `Node 113`.',
          'Port-level storm-control or MCP was not enabled on `IPG-ACC-SINGLE` to block the external loop before EPM reacted.'
        ],
        resolution: [
          'Locate and isolate the looped switch on `Eth1/9`, inspect `moquery -c faultInst` for `epLoopProtectP` / `MCP` faults, and clear the BD learn-disable hold.',
          'Enable `MCP` (`Miscabling Protocol`) and `Storm Control` on access IPGs, and prefer `port-disable` over `bd-learn-disable` if loop protection is used.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Diagnosing Duplicate IP Flapping vs vMotion Mobility',
      objectives: [
        'Distinguish normal single-move vMotion events from duplicate-IP flapping in `epm` event history.',
        'Verify `epControlP` (`rogueEpContPol`) and `epIpAgingP` policy state on `APIC-ALPHA-01`.'
      ],
      steps: [
        'Query `epControlP`, `epLoopProtectP`, and `epIpAgingP` via `moquery` on `APIC-ALPHA-01`.',
        'Inspect `show system internal epm endpoint` and `event-history` on `Node 111` for a simulated duplicate IP.',
        'Identify both competing MACs and interfaces before clearing the quarantine state.'
      ]
    },
    interviewQA: [
      {
        q: 'How do you quickly distinguish a legitimate VMware vMotion from a duplicate IP conflict using ACI CLI?',
        a: 'B1-B2: A healthy vMotion moves the exact same MAC and IP once from leaf A to leaf B, whereas a duplicate IP shows the same IP bouncing back and forth between two different MAC addresses. Senior Detail: Checking `show system internal epm event-history endpoint` on `Node 111` or `show coop internal info repo ep` on `ALPHA-SPINE-101` shows a clean vMotion as a single transition (`MAC 00:50:56:81:02:21`, `IP 10.102.1.21` moving `10.0.16.111 -> 10.0.16.113`). A duplicate IP shows `10.102.1.50` oscillating rapidly between `MAC-A` (`Node 111`) and `MAC-B` (`Node 114`), often raising `rogueEpContPol` fault `F3482`. Follow-up: What if both servers also cloned the same MAC? Then `MAC + IP` oscillates between two ports—appearing identical to an L2 loop.',
        difficulty: 'Senior'
      },
      {
        q: 'What is the operational difference between `epLoopProtectPol` (`bd-learn-disable`) and `rogueEpContPol`?',
        a: 'B1-B2: `epLoopProtectPol` can disable learning for an entire Bridge Domain or shut a port during rapid moves, whereas `rogueEpContPol` quarantines only the specific flapping MAC or IP. Senior Detail: In EuroForge `DC-ALPHA`, `bd-learn-disable` is high-blast-radius because one looped access port freezes new endpoint learning for every healthy server in `BD-WEB-101` on that leaf. By contrast, `rogueEpContPol` isolates only the offending `/32` IP or `/48` MAC (`rogue` flag) for the hold interval while leaving healthy endpoints untouched. Follow-up: Should `rogueEpContPol` be enabled blindly? No—audit DSR/NLB/HA cluster VIPs first and disable `IP Data-plane Learning` where VIPs naturally probe across multiple interfaces.',
        difficulty: 'Architecture Defense'
      },
      {
        q: 'Why does Cisco recommend enabling `IP Aging` (`epIpAgingP`) alongside `Enforce Subnet Check` in production ACI fabrics?',
        a: 'B1-B2: `IP Aging` cleans up stale secondary IPs attached to active MACs, and `Enforce Subnet Check` prevents out-of-subnet IPs from ever being learned. Senior Detail: When a VM changes its IP address without deleting the old IP, its MAC remains active so the old IP would otherwise linger in the EP table until the MAC ages or another host claims it. `epIpAgingP` independently probes each IP at 75% retention, purging stale IPs cleanly. Meanwhile, `Enforce Subnet Check` guarantees leaves drop/ignore IP learning outside the BD’s configured `fvSubnet` prefix fabric-wide. Follow-up: Does `Enforce Subnet Check` affect L2 bridging? No, it only governs `/32` or `/128` IP learning.',
        difficulty: 'Senior'
      },
      {
        q: 'How should an engineer verify whether a clustered firewall (`FW-ALPHA-HA`) failover caused a legitimate move vs a Rogue EP false positive?',
        a: 'B1-B2: Check `show system internal epm event-history endpoint` for the VIP and physical MACs: a single failover transition is one move, whereas active/standby split-brain probes oscillating between two leaf ports trigger Rogue EP thresholds. Senior Detail: On `Node 111/112`, if `FW-ALPHA-HA` failover shifts `10.10.250.10` once and stabilizes, move counters stay well below `rogueEpContPol` (`6` moves in `30s`). If standby probes source packets using `10.10.250.10` while active also transmits, disabling `IP Data-plane Learning` on `BD-PBR-SVC` prevents false IP flapping without disabling fabric-wide `rogueEpContPol`. Follow-up: What fault code alerts on Rogue quarantine? `F3482` / `F2958`.',
        difficulty: 'Senior'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL2Config60 },
      { label: 'Cisco ACI Faults and System Messages Reference', url: REFS.aciFaultsAll }
    ]
  });

  // =========================================================================
  // 5. aci5d3-ep-arp-ndp-proxy-gleaning
  // =========================================================================
  addTopic(cisco, CAT, SUB_EP, {
    id: 'aci5d3-ep-arp-ndp-proxy-gleaning',
    title: 'ARP & IPv6 Neighbor Discovery in ACI (ARP Flooding Off Hardware Proxy -> Glean Trigger vs Flood Mode)',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace exact control-plane and hardware-proxy steps for IPv4 ARP and IPv6 Neighbor Discovery (NS/NA) under `arpFlood=no` vs `arpFlood=yes` in EuroForge Bridge Domains.',
    tags: ['ARP Flooding Off', 'Hardware Proxy', 'Glean Trigger', 'IPv6 NDP', 'GIPo', 'BD Settings'],
    overview: 'In traditional L2 Ethernet switching, every ARP Request (`FF:FF:FF:FF:FF:FF`) and IPv6 Neighbor Solicitation (`FF02::1:FFxx:xxxx`) floods across every trunk in the VLAN. Cisco ACI fundamentally optimizes broadcast traffic when **`ARP Flooding` is disabled (`arpFlood=no`)**—the default on `BD-WEB-101` (`10.101.1.1/24`): the ingress leaf intercepts the ARP Request, consults its local EP table or **Spine COOP Proxy**, and responds directly or forwards a **unicast-encapsulated ARP** to the exact destination leaf—completely suppressing fabric-wide flooding. Only when the target IP is completely absent from COOP does the spine drop/trigger **ARP Gleaning** (`arpFlood=no` caveats apply), making the distinction between `arpFlood=no` and `arpFlood=yes` critical for legacy L2 workloads.',
    keyConcepts: [
      { term: 'ARP Request Handling Under `ARP Flooding = Off` (`arpFlood=no`)', detail: 'When `Web-01` (`10.101.1.11`, `Node 113`) ARPs for `Web-02` (`10.101.1.12`, `Node 114`), `Node 113` traps the ARP Request to CPU/hardware proxy. If `Node 113` already knows `10.101.1.12`, it can proxy-reply or unicast-forward; otherwise `Node 113` encapsulates the ARP Request to the **Spine Proxy Anycast TEP**, which looks up `10.101.1.12` in COOP and unicasts it strictly to `Node 114` (`10.0.16.114`).' },
      { term: 'What Happens When Target IP Is Unknown in COOP (`Glean` Behavior)', detail: 'If `10.101.1.99` is not in COOP: for an **L3-routed packet** arriving at the Anycast Gateway, the leaf/spine triggers **ARP Gleaning** (`arp` sends an ARP Request out the BD ports and over GIPo multicast `225.1.101.1` to discover `10.101.1.99`). However, if `Web-01` sends a **pure L2 ARP Request** for an unlearned silent host under `arpFlood=no` and `unkMacUcastAct=proxy`, the Spine COOP miss **drops** the ARP Request unless `unkMacUcastAct=flood` or `arpFlood=yes` is configured!' },
      { term: 'ARP Flooding = On (`arpFlood=yes`) via BD GIPo Multicast', detail: 'When `arpFlood=yes` is enabled on a Bridge Domain, `Node 113` encapsulates broadcast ARP Requests into the BD’s **GIPo multicast group** (`225.1.101.1`) across the underlay, flooding to every leaf where that BD is deployed—essential for silent appliances, VRRP/HSRP peers across ACI, or L2-only BDs.' },
      { term: 'IPv6 Neighbor Discovery (NS/NA) & Solicited-Node Multicast', detail: 'IPv6 Neighbor Solicitation uses Solicited-Node Multicast (`33:33:ff:xx:xx:xx`) rather than L2 broadcast. Under `arpFlood=no` (`unicastRoute=yes`), ACI treats IPv6 ND similarly via ND proxy/COOP lookup (`128`-bit host entry) to suppress multicast flooding, whereas `arpFlood=yes` floods NS over the BD GIPo.' }
    ],
    architectureDetails: [
      {
        term: 'ARP & IPv6 ND Forwarding: `arpFlood=off` vs `arpFlood=on`',
        title: 'ARP & IPv6 ND Forwarding: `arpFlood=off` vs `arpFlood=on`',
        detail: 'EuroForge `BD-WEB-101` (`arpFlood=no`) vs Legacy `BD-ERP-104` (`arpFlood=yes`):\n```\n[Case A: arpFlood=off, 10.101.1.12 Known in COOP]\n  Web-01 ARP Req (who-has 10.101.1.12) --> Node 113 --> iVXLAN Unicast to Spine Proxy TEP\n  --> Spine COOP Hit (10.101.1.12 -> 10.0.16.114) --> Unicast to Node 114 --> Web-02 only!\n\n[Case B: arpFlood=off, 10.101.1.99 Silent/Unknown in COOP]\n  - L2 ARP Req from Web-01 --> Spine COOP Miss --> DROPPED (if unkMacUcastAct=proxy)!\n  - L3 Packet to 10.101.1.99 --> Spine/Leaf Glean Trigger --> Leaf floods Glean ARP via GIPo!\n\n[Case C: arpFlood=on]\n  Web-01 ARP Req / IPv6 NS --> Node 113 --> iVXLAN GIPo (225.1.101.1) --> All BD Leaves.\n```'
      },
      {
        term: 'GARP Behavior and `Move` Signaling Across Leaves',
        title: 'GARP Behavior and `Move` Signaling Across Leaves',
        detail: 'Gratuitous ARP (GARP) is vital during failover (active/standby firewall `FW-ALPHA-HA` or ESXi vMotion): when `Node 114` receives a GARP, `epm` immediately updates the local EP table and COOP. Under `arpFlood=no`, GARP does not need to flood to every host if ACI handles the COOP update—though enabling `arpFlood=yes` ensures external L2 peers (like clustered appliances) also refresh their local OS ARP caches.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Check whether applications rely on **silent hosts**, **cluster heartbeats via GARP**, or **L2-only BDs (`unicastRoute=no`)** before leaving `arpFlood=no` and `unkMacUcastAct=proxy` at defaults. Operational Risk: Turning `arpFlood=yes` on a massive 4,000-endpoint Bridge Domain without Storm Control amplifies broadcast/ARP storms across every leaf in that BD, while leaving `arpFlood=no` on an L2-only BD with silent hosts causes persistent initial-ARP blackholes.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Enabling `arpFlood=yes` on an affected Bridge Domain (`BD-ERP-104`) is a non-disruptive single-boolean change in APIC (`fvBD.arpFlood="yes"`) to immediately restore L2 ARP reachability for silent hosts. To revert, set `arpFlood="no"` and verify `unkMacUcastAct="proxy"` after confirming all endpoints actively respond to L3 gleaning or are statically bound.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify ARP Flooding, Unicast Routing, and GIPo Multicast State on APIC & Leaf (Simulated evidence)',
        label: 'Verify ARP Flooding, Unicast Routing, and GIPo Multicast State on APIC & Leaf (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Inspect BD-WEB-101 ARP flood and GIPo settings on APIC-ALPHA-01
moquery -c fvBD -f 'fv.BD.name=="BD-WEB-101"' | egrep "name|arpFlood|unkMacUcastAct|bcastP|unicastRoute"

! On ALPHA-LEAF-103 (Node 113): inspect BD ARP/ND stats, GIPo, and CoPP glean drops
show ip arp inspection statistics vlan 22
show system internal epm counters | grep -i arp
show policy-map interface control-plane | grep -A 3 glean`
      },
      {
        title: 'Inspect IPv6 Neighbor Discovery Entries in ACI EP Table (Simulated evidence)',
        label: 'Inspect IPv6 Neighbor Discovery Entries in ACI EP Table (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Check IPv6 endpoint learning and ND cache on Node 113
show endpoint vrf TEN-PRODUCTION:VRF-PROD detail | grep -i "::"
show ipv6 neighbors vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` shows `BD-WEB-101` with `arpFlood=no`, `unkMacUcastAct=proxy`, and GIPo `225.1.101.1`; `show policy-map interface control-plane` confirms CoPP glean counters without tail drops, and `show endpoint` displays learned IPv4/IPv6 host entries.',
    comparisonTable: {
      title: 'ACI ARP & IPv6 ND Behavior: `arpFlood=no` vs `arpFlood=yes`',
      headers: ['Scenario', '`arpFlood=no` + `unkMacUcastAct=proxy`', '`arpFlood=yes`'],
      rows: [
        ['ARP for Known Local/COOP Host', 'Unicast via Spine COOP Proxy to exact target leaf (zero flood)', 'Flooded via BD GIPo multicast to all BD leaves'],
        ['ARP for Unknown Silent Host (L2)', 'Spine COOP miss drops ARP Request (no host discovery)', 'Flooded via BD GIPo; silent host receives ARP and can reply'],
        ['L3 Packet to Unknown Host IP', 'Triggers Spine/Leaf ARP Glean via GIPo (rate-limited by CoPP)', 'Triggers ARP Glean / flooded ARP across BD GIPo'],
        ['GARP for Cluster Failover', 'Updates COOP/leaf EP table; external L2 peers may miss GARP', 'Updates COOP + floods GARP to all L2 peers in the BD'],
        ['Fabric Broadcast Exposure', 'Minimal (ideal for large routed BDs like `BD-WEB-101`)', 'Higher (recommended for L2-only BDs or HA cluster pairs)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Two servers in the same BD (BD-ERP-104) cannot ARP for each other until an engineer pings both from the Anycast Gateway',
        causes: [
          '`BD-ERP-104` has `arpFlood=no` and `unkMacUcastAct=proxy`, and one server was silent/aged out of COOP.',
          'The L2 ARP Request hit a Spine COOP miss and was dropped, whereas pinging from `10.104.1.1` triggered an L3 ARP Glean across the BD.'
        ],
        resolution: [
          'Check `show coop internal info repo ep` for the silent server IP before pinging from the gateway.',
          'Set `arpFlood=yes` on `BD-ERP-104` (or enable `unicastRoute=yes` with active keepalives / static EP if appropriate) so L2 ARP Requests reach silent hosts.'
        ]
      },
      {
        symptom: 'High CPU or intermittent glean failures during a subnet scan against BD-WEB-101',
        causes: [
          'External scanner sends thousands of L3 packets to unused IPs in `10.101.1.0/24`, triggering massive ARP Glean punts.',
          'Leaf CoPP `glean` rate-limiter (`show policy-map interface control-plane`) drops excess glean requests, delaying legitimate new host discovery.'
        ],
        resolution: [
          'Inspect `show policy-map interface control-plane` on `ALPHA-LEAF-101..106` for `glean` class drop counters.',
          'Filter unused L3Out scan traffic at `EXTEPG-CORP-WAN` / `CON-WAN-TO-WEB` contracts (restrict to exact ports like `TCP/443`) rather than allowing `unspecified` IP.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Comparing ARP Proxy Suppression vs ARP Flooding in BD-WEB-101',
      objectives: [
        'Observe how `arpFlood=no` unicasts ARP requests via Spine COOP Proxy when the target is known.',
        'Trigger and observe CoPP-protected ARP Gleaning for an unlearned host IP.'
      ],
      steps: [
        'Verify `BD-WEB-101` has `arpFlood=no` and `unkMacUcastAct=proxy` via `moquery`.',
        'Clear `10.101.1.12` from `Node 114` and test an L2 ARP from `10.101.1.11` vs an L3 `iping` from `Node 111`.',
        'Inspect `show policy-map interface control-plane` on `Node 113`/`114` for glean class hits.'
      ]
    },
    interviewQA: [
      {
        q: 'Why can an L2 ARP Request fail between two hosts in the same Bridge Domain when `ARP Flooding` is Off, while an L3 ping from the Anycast Gateway succeeds?',
        a: 'B1-B2: With `ARP Flooding` Off and `Hardware Proxy` On, an L2 ARP for an unknown host misses in COOP and gets dropped at the spine, whereas an L3 packet to an unknown IP triggers an ARP Glean broadcast. Senior Detail: In `BD-WEB-101` (`arpFlood=no`, `unkMacUcastAct=proxy`), if `10.101.1.12` aged out of COOP, an ARP Request from `10.101.1.11` goes to the Spine Proxy TEP and is dropped on COOP miss. By contrast, an IP packet routed through `10.101.1.1` misses the `/32` host table, matches the `10.101.1.0/24` glean adjacency, and instructs the leaf CPU (`arp`) to flood a Glean ARP over GIPo `225.1.101.1`, waking up `10.101.1.12`. Follow-up: What fixes the L2 ARP case permanently? Enabling `arpFlood=yes` on that BD.',
        difficulty: 'Expert'
      },
      {
        q: 'When should an ACI architect explicitly enable `arpFlood=yes` on a Bridge Domain?',
        a: 'B1-B2: Enable `arpFlood=yes` on pure L2 Bridge Domains, BDs hosting silent appliances, or BDs where external cluster peers must see GARPs. Senior Detail: While Cisco defaults new BDs to `arpFlood=no` to save fabric bandwidth, L2-only BDs (`unicastRoute=no`) have no SVI for L3 gleaning, and active/standby appliances (`FW-ALPHA-HA` or legacy clustered DBs) often rely on broadcast GARP to update peer MAC/ARP tables outside ACI. Enabling `arpFlood=yes` with `Storm Control` prevents silent ARP blackholes without risking broadcast storms. Follow-up: What happens to unknown L2 unicast when `arpFlood=yes`? Unknown L2 unicast is still controlled separately by `unkMacUcastAct` (`proxy` vs `flood`).',
        difficulty: 'Senior'
      },
      {
        q: 'How does ACI handle IPv6 Neighbor Discovery (NS/NA) compared to IPv4 ARP?',
        a: 'B1-B2: IPv6 uses ICMPv6 Neighbor Solicitation/Advertisement over solicited-node multicast, which ACI optimizes using the same BD `arpFlood` and COOP proxy controls. Senior Detail: When `arpFlood=no` and `unicastRoute=yes`, leaves intercept NS messages targeting learned `/128` IPv6 endpoints and forward them via Spine COOP Proxy rather than flooding `FF02::1:FFxx:xxxx` across the BD GIPo, while missing targets rely on ND gleaning (CoPP-protected). Follow-up: What if an IPv6 host uses Privacy Extensions rotating `/128` addresses frequently? Higher EP churn occurs, making `ipAgingPol` important.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why can enabling `ARP Flooding = On` without Storm Control on a large migrated BD destabilize leaf CPUs during a server boot storm?',
        a: 'B1-B2: Flooding ARP broadcasts across every leaf and port in a large BD amplifies broadcast traffic and forces multiple switches/hosts to process unneeded ARP frames simultaneously. Senior Detail: In EuroForge `BD-WEB-101`, `arpFlood=no` keeps ARP strictly unicast via Spine COOP Proxy (`10.0.0.33`). Turning `arpFlood=yes` sends every ARP Request across GIPo `225.1.101.1` to all leaves; if a misbehaving NIC loops or floods ARP without an ingress `Storm Control` policy (`stormctrlIfPol`), broadcast CPU punts and CoPP drops degrade adjacent tenants on shared leaves. Follow-up: What threshold style should Storm Control use? Percentage-based (`1%–5%` broadcast/unknown-unicast) tuned to link speed.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp },
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL2Config60 }
    ]
  });

  // =========================================================================
  // 6. aci5d3-ep-unknown-unicast-proxy-vs-flood
  // =========================================================================
  addTopic(cisco, CAT, SUB_EP, {
    id: 'aci5d3-ep-unknown-unicast-proxy-vs-flood',
    title: 'Unknown L2 Unicast Handling (Hardware Proxy via Spine COOP Anycast TEP vs Flood in BD + Spine Drop Hazards)',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Compare L2 Unknown Unicast `Hardware Proxy` (`unkMacUcastAct=proxy`) against `Flood` (`unkMacUcastAct=flood`) in EuroForge Bridge Domains, explaining Spine COOP miss drop counters and silent-MAC traps.',
    tags: ['Unknown Unicast', 'Hardware Proxy', 'unkMacUcastAct', 'COOP Miss', 'Spine Drop', 'GIPo Flood'],
    overview: 'In a traditional Ethernet switch, a frame whose destination MAC is absent from the CAM table is flooded out every port in that VLAN—an inherent scalability and security liability in large data centers. Cisco ACI solves this via the Bridge Domain **L2 Unknown Unicast (`unkMacUcastAct`)** knob. Under the recommended **`Hardware Proxy` (`proxy`)** mode on `BD-WEB-101`, when `Node 113` lacks a destination MAC in its local/remote table, it encapsulates the L2 frame to the **Spine Proxy MAC Anycast TEP** (`10.0.0.32`). If `ALPHA-SPINE-101` finds the MAC in COOP, it forwards directly to the owning leaf; if COOP **misses**, the spine **drops the frame**—protecting the fabric from unknown-unicast storms while creating a classic silent-host drop hazard if legacy L2 appliances never announce themselves.',
    keyConcepts: [
      { term: 'Hardware Proxy (`unkMacUcastAct=proxy`) via Spine Proxy MAC TEP', detail: 'Under `proxy` mode, an ingress leaf encountering an unknown destination MAC (`00:50:56:81:01:99`) sends the iVXLAN frame (with `BD VNID 16056421` and `sclass 16386`) to the Spine Proxy MAC Anycast TEP rather than the BD GIPo multicast group. On COOP hit, the spine re-encapsulates solely to the destination leaf TEP (`10.0.16.114`).' },
      { term: 'Spine COOP Miss Drop Hazard (`unkMacUcastAct=proxy`)', detail: 'Because Spine Proxy mode deliberately avoids flooding unknown L2 unicast, a COOP lookup miss on `ALPHA-SPINE-101` results in a **silent hardware drop** at the spine. Unlike L3 misses (which trigger ARP Glean), pure L2 unknown-unicast misses do **not** wake up a silent MAC.' },
      { term: 'Flood (`unkMacUcastAct=flood`) via BD GIPo Multicast', detail: 'Setting `unkMacUcastAct=flood` instructs the ingress leaf to encapsulate unknown L2 unicast into the BD GIPo (`225.1.101.1`), flooding to every leaf where `BD-WEB-101` is deployed. The owning leaf delivers the frame to the silent MAC, and once that host replies, both leaves learn it.' },
      { term: 'Interaction with `arpFlood` and `Optimize WAN Bandwidth` / `Multi-Destination`', detail: 'Even when `unkMacUcastAct=proxy`, `arpFlood=yes` still floods ARP broadcasts over GIPo; conversely, `unkMacUcastAct=flood` does not automatically force ARP flooding if `arpFlood=no`. Furthermore, when `unkMacUcastAct=flood` is set on stretched Multi-Pod/Multi-Site BDs, unknown unicast consumes ISN/IPN BUM bandwidth.' }
    ],
    architectureDetails: [
      {
        term: 'Unknown L2 Unicast Path: `proxy` vs `flood` in EuroForge DC-ALPHA',
        title: 'Unknown L2 Unicast Path: `proxy` vs `flood` in EuroForge DC-ALPHA',
        detail: 'L2 Frame to Unknown Destination MAC `00:50:56:81:01:99` (`BD-WEB-101`):\n```\n[Node 113] LST MAC Miss!\n   |\n   +--> Mode A: unkMacUcastAct=proxy (Default)\n   |      Node 113 --[Outer Dst: Spine Proxy MAC TEP 10.0.0.32]--> ALPHA-SPINE-101\n   |      - COOP Hit (00:50:56:81:01:99 -> 10.0.16.114) --> Unicast to Node 114\n   |      - COOP Miss (Host silent / aged out)           --> DROPPED AT SPINE!\n   |\n   +--> Mode B: unkMacUcastAct=flood\n          Node 113 --[Outer Dst: BD GIPo 225.1.101.1]--> All Leaves with BD-WEB-101\n          - Delivered out BD ports; silent host receives & learns when replying.\n```'
      },
      {
        term: 'Why L2-Only BDs and NLB Unicast Require `Flood`',
        title: 'Why L2-Only BDs and NLB Unicast Require `Flood`',
        detail: 'Microsoft NLB in Unicast mode intentionally suppresses learning its shared cluster MAC on switch ports, and pure L2 Bridge Domains (`unicastRoute=no`) hosting passive listeners cannot rely on L3 gleaning. In both cases, `unkMacUcastAct=proxy` drops 100% of frames at the spine, requiring `unkMacUcastAct=flood` (and often `arpFlood=yes`) scoped tightly to that specific BD.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm whether any workload in the BD uses silent standby NICs, Microsoft NLB unicast, or L2-only bridging (`unicastRoute=no`) before enforcing `unkMacUcastAct=proxy`. Operational Risk: Enabling `unkMacUcastAct=flood` across high-churn or Multi-Site stretched BDs exposes every leaf and ISN/IPN link to continuous unknown-unicast flooding whenever a host ages out or sends asymmetric flows.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If switching `BD-ERP-104` to `unkMacUcastAct=proxy` breaks silent L2 appliances or NLB clusters, revert `fvBD.unkMacUcastAct` back to `"flood"` via APIC GUI/REST (`fvBD` object update). If `flood` causes excessive GIPo replication during a storm, revert to `"proxy"` and add `fvStIp` static endpoints or Storm Control.'
      }
    ],
    cliConfigs: [
      {
        title: 'Check BD Unknown Unicast Mode and Spine COOP Proxy Drop Counters (Simulated evidence)',
        label: 'Check BD Unknown Unicast Mode and Spine COOP Proxy Drop Counters (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify unkMacUcastAct and multiDstPktAct on APIC-ALPHA-01
moquery -c fvBD -f 'fv.BD.name=="BD-WEB-101"' | egrep "name|unkMacUcastAct|multiDstPktAct|bcastP"

! On ALPHA-SPINE-101 (Node 101): check COOP MAC repository and hardware proxy drops
show coop internal info repo ep key 16056421 0050.5681.0199
vsh_lc -c "show platform internal counters port nz" | grep -i drop`
      },
      {
        title: 'Verify Leaf GIPo Multicast Group & BD Deployment Scope (Simulated evidence)',
        label: 'Verify Leaf GIPo Multicast Group & BD Deployment Scope (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-LEAF-103 (Node 113): inspect BD VNID, GIPo address, and flood behavior
show system internal epm vlan all | grep -E "16056421|BD-WEB-101"
show ip igmp snooping groups vrf overlay-1 | grep 225.1`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `BD-WEB-101` uses `unkMacUcastAct=proxy` and `multiDstPktAct=bd-flood`; `show coop internal info repo ep` reveals whether `0050.5681.0199` is absent from COOP (explaining spine proxy drops), while `show system internal epm vlan` and `overlay-1` IGMP/PIM verify GIPo `225.1.101.1` programming.',
    comparisonTable: {
      title: 'ACI Unknown L2 Unicast: Hardware Proxy vs Flood in BD',
      headers: ['Attribute', 'Hardware Proxy (`unkMacUcastAct=proxy`)', 'Flood (`unkMacUcastAct=flood`)'],
      rows: [
        ['Fabric Encap on Local Miss', 'Unicast iVXLAN to Spine Proxy MAC Anycast TEP', 'Multicast iVXLAN to BD GIPo (`225.x.x.x`)'],
        ['Spine COOP Hit Behavior', 'Spine re-encapsulates to exact destination leaf TEP', 'N/A (packet already flooded to all BD leaves via GIPo)'],
        ['Spine COOP Miss Behavior', 'Dropped silently in spine hardware (zero L2 flood)', 'Delivered to every leaf/port in the BD until host replies'],
        ['Best-Fit Workloads', 'Standard routed BDs (`BD-WEB-101`, `BD-APP-102`)', 'L2-only BDs (`unicastRoute=no`), NLB Unicast, silent L2 appliances']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Legacy L2 cluster traffic in an extended BD drops silently on Spine 101/102 despite valid EPG bindings on both leaves',
        causes: [
          'The cluster sends frames to a virtual MAC (`02:bf:ac:10:01:50`) that is never used as a source MAC, so COOP never learns it.',
          'Because `unkMacUcastAct=proxy` is active on the BD, `Node 113` sends frames to the Spine Proxy MAC TEP, where COOP misses and drops them.'
        ],
        resolution: [
          'Verify `show coop internal info repo ep` on `ALPHA-SPINE-101` confirms the virtual MAC is absent.',
          'Configure `unkMacUcastAct=flood` on that dedicated BD (or configure a static MAC endpoint if pinned to one port) and attach Storm Control.'
        ]
      },
      {
        symptom: 'Excessive unknown-unicast traffic saturates Multi-Site ISN links between DC-ALPHA and DC-BETA',
        causes: [
          'A stretched L2 Bridge Domain has `unkMacUcastAct=flood` enabled alongside asymmetric host traffic or aged-out remote MACs.',
          'Unknown unicast floods across the ISN via Ingress Replication (`bum` traffic) to every remote site hosting the BD.'
        ],
        resolution: [
          'Verify `unkMacUcastAct` on the stretched BD via NDO/APIC and check if `Optimize WAN Bandwidth` / `proxy` mode is feasible.',
          'Switch the stretched BD to `unkMacUcastAct=proxy` once silent hosts are confirmed active or statically bound.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Observing Spine COOP Miss Drops vs BD GIPo Flooding',
      objectives: [
        'Inspect Spine Proxy MAC TEP forwarding vs BD GIPo multicast (`225.x.x.x`) selection on `Node 113`.',
        'Verify how `show coop internal info repo ep` predicts whether `unkMacUcastAct=proxy` forwards or drops.'
      ],
      steps: [
        'Check `unkMacUcastAct` and `bcastP` (GIPo) for `BD-WEB-101` via `moquery`.',
        'Test an L2 frame toward an unlearned MAC under `proxy` mode and verify the COOP miss on `ALPHA-SPINE-101`.',
        'Toggle a test BD to `flood` and verify GIPo `225.x.x.x` membership in `overlay-1`.'
      ]
    },
    interviewQA: [
      {
        q: 'What happens at the spine when `L2 Unknown Unicast` is set to `Hardware Proxy` and the destination MAC is missing from COOP?',
        a: 'B1-B2: Under `Hardware Proxy`, the spine drops the packet if the destination MAC is not in its COOP database, instead of flooding it. Senior Detail: On `Node 113`, an unknown L2 MAC miss encapsulates to the Spine Proxy MAC Anycast TEP (`10.0.0.32`). `ALPHA-SPINE-101` performs a COOP hardware lookup; if the MAC aged out or belongs to a silent/NLB receiver, COOP misses and drops the packet right on the spine without triggering an ARP Glean (because it is an L2 lookup, not an L3 routed miss). Follow-up: How do you fix this for a silent L2-only workload? Switch `unkMacUcastAct` to `flood` or add a static MAC entry.',
        difficulty: 'Senior'
      },
      {
        q: 'Why does Cisco recommend `Hardware Proxy` + `ARP Flooding Off` for standard routed Bridge Domains like `BD-WEB-101`?',
        a: 'B1-B2: It eliminates unnecessary L2 broadcast and unknown-unicast flooding across the fabric while keeping leaf ASIC tables lean. Senior Detail: In a 3-tier routed topology (`BD-WEB-101` `10.101.1.1/24`), servers normally talk to the Anycast Gateway MAC (`00:22:BD:F8:19:FF`) or actively ARP before sending unicast. `Hardware Proxy` leverages Spine COOP knowledge to unicast traffic directly to the right leaf even when the ingress leaf’s remote cache expired, preventing fabric-wide BUM amplification. Follow-up: When does this optimization backfire? On L2-only BDs (`unicastRoute=no`) or with silent hosts that ignore ARP.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Does changing `unkMacUcastAct` from `proxy` to `flood` affect L3 routed traffic between `BD-WEB-101` and `BD-APP-102`?',
        a: 'B1-B2: No—`unkMacUcastAct` only controls L2 frames whose destination MAC is unknown inside the same Bridge Domain; inter-BD routed traffic targets the Anycast Gateway MAC and uses VRF L3/glean logic. Senior Detail: Packets routed from `EPG-WEB` to `EPG-APP` arrive with `dst MAC = 00:22:BD:F8:19:FF` (the leaf’s pervasive SVI MAC), so the ingress leaf executes a VRF L3 lookup (`VRF-PROD`) rather than an L2 BD MAC lookup. An unknown destination IP in `BD-APP-102` routes to the Spine Proxy IPv4 TEP or triggers ARP Gleaning—completely independent of `unkMacUcastAct`. Follow-up: What setting *does* govern unknown L3 hosts? `unicastRoute=yes` and BD subnet presence.',
        difficulty: 'Senior'
      },
      {
        q: 'What is the purpose of the BD `Multi-Destination Flooding` (`multiDstPktAct`) setting alongside `unkMacUcastAct`?',
        a: 'B1-B2: `multiDstPktAct` controls how actual L2 broadcast and multicast frames flood inside a Bridge Domain (`bd-flood`, `encap-flood`, or `drop`), separate from unknown unicast. Senior Detail: Leaving `multiDstPktAct` at `bd-flood` floods BUM across all encapsulations in `BD-WEB-101` via GIPo `225.1.101.1`, whereas `encap-flood` restricts flooding strictly to the same ingress encapsulation VLAN (useful when multiple legacy VLANs share one BD), and `drop` blocks BUM entirely for strict isolation topologies. Follow-up: Does `encap-flood` break ARP between two different EPGs in one BD? Yes—inter-EPG ARP across distinct encapsulations requires `bd-flood`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp },
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL2Config60 }
    ]
  });

  // =========================================================================
  // 7. aci5d3-ep-anycast-gw-sclass-hardware
  // =========================================================================
  addTopic(cisco, CAT, SUB_EP, {
    id: 'aci5d3-ep-anycast-gw-sclass-hardware',
    title: 'Distributed Anycast Gateway (00:22:BD:F8:19:FF), sclass/dclass Derivation & Hardware Pipeline Lookup',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace the exact Nexus 9000 CloudScale ASIC forwarding and policy pipeline: ingress encap-to-sclass mapping, L2 vs L3 Anycast Gateway lookup, dclass derivation, zoning-rule TCAM evaluation, and iVXLAN header encoding.',
    tags: ['Anycast Gateway', '00:22:BD:F8:19:FF', 'sclass', 'dclass', 'zoning-rule', 'CloudScale ASIC'],
    overview: 'Every Cisco ACI leaf runs a **Distributed Anycast Gateway** for every Bridge Domain SVI deployed on it, sharing a single fabric-wide virtual MAC address—**`00:22:BD:F8:19:FF`** by default—so any VM or server in `BD-WEB-101` (`10.101.1.1/24`) uses the exact same gateway IP and MAC on `Node 111` through `Node 116`. Inside the CloudScale leaf ASIC, forwarding and security are decoupled yet executed in one pipeline: the leaf derives **`sclass` (Source Policy Tag / `pcTag`)** from the ingress port + VLAN/VXLAN encap (or ESG/IP selector), derives **`dclass` (Destination `pcTag`)** from the destination EP or L3Out prefix table, evaluates the **`zoning-rule` TCAM** (`VRF VNID, sclass, dclass, filter`)—and only encapsulates `sclass` inside the **iVXLAN header** when traffic crosses the spine to another leaf.',
    keyConcepts: [
      { term: 'Pervasive Anycast Gateway (`00:22:BD:F8:19:FF` & Pervasive SVI)', detail: 'Every leaf hosting an EPG in `BD-WEB-101` (`10.101.1.1/24`) programs `interface vlan <bd-hw-vlan>` with MAC `00:22:BD:F8:19:FF` (customizable via `fvBD.mac`). When `Web-01` (`Node 113`) sends a packet to `App-01` (`10.102.1.21`), the outer Ethernet destination MAC is `00:22:BD:F8:19:FF`, so **L3 routing occurs immediately on `Node 113`** before touching any spine.' },
      { term: '`sclass` Derivation (Ingress Encap, IP-EPG, ESG & L3Out `EXTEPG`)', detail: 'On access ingress (`Node 113` `Eth1/5`, `vlan-101`), the ASIC maps `(port, encap)` to `EPG-WEB` `sclass 16386` (or `pcTag` from `fvSubnet`/ESG match). On Border Leaf L3Out ingress (`Node 115`), `sclass` derives from the Longest Prefix Match (LPM) of `EXTEPG-CORP-WAN` (`172.16.0.0/12` -> `pcTag 49154`).' },
      { term: '`dclass` Derivation & `Policy Applied` Bit Optimization', detail: 'If `App-01` (`10.102.1.21`) is known locally or remotely on `Node 113`, `Node 113` knows `dclass 16387` (`EPG-APP`), evaluates `zoning-rule` (`VRF 2818049`, `16386 -> 16387`, `TCP/8443`) **at ingress**, and sets the **Policy Applied (PA / `SB` bit)** in the iVXLAN header so `Node 114` skips redundant policy enforcement. If `Node 113` misses `dclass` (e.g., cold Spine Proxy lookup), `Node 113` forwards with `PA=0` and `sclass=16386`, forcing **destination leaf `Node 114`** to enforce the contract!' },
      { term: 'Same-Leaf Local Forwarding vs Cross-Leaf iVXLAN Header', detail: 'When both `Web-01` and `App-01` sit on `Node 113`, the entire L2/L3 lookup, `sclass`/`dclass` zoning-rule TCAM check, TTL decrement, and rewrite to `App-01` MAC happen inside `Node 113` ASIC—**zero iVXLAN encapsulation and zero Spine traversal**!' }
    ],
    architectureDetails: [
      {
        term: 'CloudScale ASIC Ingress-to-Egress Hardware Pipeline',
        title: 'CloudScale ASIC Ingress-to-Egress Hardware Pipeline',
        detail: 'Step-by-Step Leaf Hardware Pipeline (`Node 113`):\n```\n1. Port+Encap Classification: (Eth1/5, vlan-101) -> BD-WEB-101 + sclass 16386 (EPG-WEB)\n2. Dst MAC Check:\n   - If Dst MAC != 00:22:BD:F8:19:FF -> L2 Bridge Lookup in BD-WEB-101 (VNID 16056421)\n   - If Dst MAC == 00:22:BD:F8:19:FF -> L3 Route Lookup in VRF-PROD (VNID 2818049)\n3. Destination Lookup & dclass:\n   - Known Local EP  -> dclass found -> TCAM zoning-rule -> Rewrite & Egress Local Port (NO Spine!)\n   - Known Remote EP -> dclass found -> TCAM zoning-rule -> iVXLAN (PA=1, sclass=16386, DstTEP)\n   - Unknown Remote  -> dclass missing -> iVXLAN (PA=0, sclass=16386, Spine Proxy TEP) -> Dest Leaf enforces!\n```'
      },
      {
        term: 'L3Out `vzAny` / Shared Services `pcTag` Ranges (`Global` vs `Local`)',
        title: 'L3Out `vzAny` / Shared Services `pcTag` Ranges (`Global` vs `Local`)',
        detail: 'ACI reserves special `pcTag` ranges: system-internal/global shared classes (`1..16383`, e.g., `EPG-SHARED-DNS-AD` with `global` scope) are unique fabric-wide so inter-VRF contract TCAM rules never collide, while per-VRF local `pcTag` values (`16384..65535`) are scoped to `(VRF VNID, sclass, dclass)` inside `show zoning-rule scope <vrf-vnid>`.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm `BD-WEB-101` MAC (`00:22:BD:F8:19:FF` or custom non-conflicting unicast MAC) is identical across all pods/sites if stretching L2, and verify `VRF-PROD` enforcement direction (`Ingress` vs `Egress` policy enforcement preference). Operational Risk: Changing a Bridge Domain’s custom MAC address (`fvBD.mac`) in production temporarily drops routed traffic across all endpoints until hosts refresh ARP for the new gateway MAC; similarly, misconfigured `EXTEPG` `0.0.0.0/0` `sclass` prefixes overlap `dclass` classification and silently bypass or block contracts.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Never alter `fvBD.mac` during business hours without a maintenance window; if altered erroneously, restore `00:22:BD:F8:19:FF` immediately and trigger an ARP/GARP refresh from `Node 111..116` SVIs (`clear ip arp` / `iping`). For `sclass`/`dclass` contract regressions on `VRF-PROD`, revert the `vzBrCP` or `EXTEPG` subnet change via APIC snapshot rollback and verify `show zoning-rule scope 2818049`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Anycast Gateway MAC, EPG sclass/pcTag, and Zoning-Rule TCAM on Leaf (Simulated evidence)',
        label: 'Inspect Anycast Gateway MAC, EPG sclass/pcTag, and Zoning-Rule TCAM on Leaf (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-LEAF-103 (Node 113): verify pervasive Anycast GW MAC and EPG pcTag
show ip interface brief vrf TEN-PRODUCTION:VRF-PROD
show interface vlan 22 | egrep "Hardware|address"
show zoning-rule scope 2818049 | egrep "16386|16387|Rule ID"
show zoning-filter filter <filter-id>`
      },
      {
        title: 'Inspect Policy Applied (PA) & Hardware Drop Counters on CloudScale ASIC (Simulated evidence)',
        label: 'Inspect Policy Applied (PA) & Hardware Drop Counters on CloudScale ASIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Check TCAM contract drops (policyDrop) and sclass programming on Node 113
show system internal policy-mgr stats
vsh_lc -c "show platform internal aclqos zoning-rules vrf TEN-PRODUCTION:VRF-PROD"
vsh_lc -c "show platform internal hal l3 routes vrf TEN-PRODUCTION:VRF-PROD"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface vlan 22` displays pervasive MAC `0022.bdf8.19ff`; `show zoning-rule scope 2818049` shows `srcEPG 16386` -> `dstEPG 16387` with `permit` filter for `TCP/8443` and implicit `deny` rules; `policy-mgr stats` tracks hit counts per `Rule ID`.',
    comparisonTable: {
      title: 'ACI Hardware Policy Enforcement Point (`PA` Bit) by Forwarding Case',
      headers: ['Forwarding Case', 'Ingress Leaf Action (`Node 113`)', 'iVXLAN `PA` Bit', 'Egress Leaf Action (`Node 114`)'],
      rows: [
        ['Same-Leaf Known EP', 'Enforces `zoning-rule` (`sclass -> dclass`) & forwards locally', 'N/A (No iVXLAN)', 'N/A (Same leaf)'],
        ['Cross-Leaf Known Remote EP', 'Enforces `zoning-rule` (`sclass -> dclass`) at ingress', '`PA=1` (Policy Applied)', 'Skips redundant zoning-rule; delivers to port'],
        ['Cross-Leaf Cold Miss (Spine Proxy)', 'Cannot resolve `dclass`; sends `sclass` to Spine Proxy', '`PA=0` (Not Applied)', 'Derives `dclass` locally & enforces `zoning-rule`!'],
        ['L3Out Transit / Border Leaf Ingress', 'Derives `EXTEPG` `sclass` via LPM; enforces if `dclass` known', '`PA=1` or `PA=0`', 'Enforces at dest leaf whenever `PA=0`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Servers in EPG-WEB (Node 113) fail to reach EPG-APP (Node 114) on TCP/8443 only on the very first packet after an idle timeout, then work, or drop inconsistently',
        causes: [
          'When `Node 113` lacks `dclass` (`PA=0`), policy enforcement shifts to `Node 114`; if `Node 114` lacked the contract or had stale `zoning-rule` TCAM state (or `VRF` enforcement was asymmetrically deployed via `On-Demand`), `Node 114` drops `PA=0` packets while `Node 113` might permit `PA=1` (or vice versa).',
          'Check `show zoning-rule scope 2818049` on **both** `Node 113` and `Node 114`.'
        ],
        resolution: [
          'Compare `show zoning-rule scope 2818049` on `Node 113` and `Node 114` for `16386 <-> 16387` (`TCP/8443`).',
          'Verify EPG deployment immediacy and check for TCAM exhaustion (`moquery -c eqptcapacityPolUsage` / `policyelem` faults).'
        ]
      },
      {
        symptom: 'All hosts in BD-WEB-101 fail to resolve ARP for gateway 10.101.1.1 on Node 113 even though BD subnet exists in APIC',
        causes: [
          'No EPG associated with `BD-WEB-101` is deployed (or resolved via `Immediate` / active port) on `Node 113`, so the pervasive SVI `10.101.1.1` was never programmed on `Node 113`.',
          '`BD-WEB-101` has `unicastRoute=no`, suppressing SVI creation.'
        ],
        resolution: [
          'Run `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD` on `Node 113` to confirm whether `vlan` SVI `10.101.1.1` exists.',
          'Verify `fvRsPathAtt` / VMM domain attachment for `EPG-WEB` on `Node 113` and ensure `unicastRoute=yes` on `BD-WEB-101`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Decoding sclass/dclass, Anycast MAC, and PA-Bit Enforcement',
      objectives: [
        'Trace `00:22:BD:F8:19:FF` pervasive gateway programming across `Node 111` and `Node 113`.',
        'Map `EPG-WEB` (`16386`) and `EPG-APP` (`16387`) to `show zoning-rule` TCAM entries.'
      ],
      steps: [
        'Run `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD` on `Node 111` and `Node 113` to confirm identical Anycast SVIs.',
        'Inspect `show zoning-rule scope 2818049` and `show zoning-filter` on `Node 113`.',
        'Verify `policy-mgr` hit counters increment after sending `TCP/8443` traffic vs denied `TCP/22` traffic.'
      ]
    },
    interviewQA: [
      {
        q: 'How does ACI guarantee contract enforcement when the ingress leaf has never seen the destination endpoint (`dclass` unknown)?',
        a: 'B1-B2: The ingress leaf marks the iVXLAN packet with `Policy Applied = 0` and carries the source `sclass`, so the destination leaf performs the contract check once it resolves `dclass`. Senior Detail: On `Node 113`, if `App-01` (`10.102.1.21`) is not in the remote EP cache, `Node 113` cannot look up `dclass 16387`. Rather than dropping or bypassing security, `Node 113` sets `sclass=16386` and `PA=0` in the iVXLAN header and forwards to the Spine Proxy IPv4 TEP. `Node 114` (which owns `App-01` locally) resolves `dclass=16387`, checks `zoning-rule` for `16386 -> 16387`, and permits or drops in hardware. Follow-up: What happens once `App-01` replies? `Node 113` learns `App-01` with `dclass=16387` and enforces at ingress (`PA=1`) on subsequent packets.',
        difficulty: 'Expert'
      },
      {
        q: 'Why does the Anycast Gateway MAC `00:22:BD:F8:19:FF` eliminate asymmetric routing issues during intra-VRF VM vMotion?',
        a: 'B1-B2: Because every leaf uses the exact same gateway IP and MAC, a moved VM keeps routing seamlessly without needing to re-ARP for a new router MAC. Senior Detail: When `App-01` vMotions from `Node 111` to `Node 114`, its guest OS ARP cache still maps `10.102.1.1 -> 00:22:BD:F8:19:FF`. `Node 114` already owns that identical pervasive SVI IP/MAC, so outbound routed packets immediately hit L3 lookup in `VRF-PROD` on `Node 114` at wire speed. Follow-up: When must you change `00:22:BD:F8:19:FF`? When interconnecting two independent ACI fabrics at L2 over an external DCI without Multi-Site (not recommended) to avoid MAC collision.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Where is `sclass` stored when two different EPGs share the same Bridge Domain, and how does the leaf keep them isolated?',
        a: 'B1-B2: `sclass` comes from the ingress port+VLAN encapsulation (or IP/ESG match), not the Bridge Domain, so two EPGs in the same BD carry different `sclass` tags and still require a contract. Senior Detail: In `BD-APP-102`, `EPG-APP` (`vlan-1102`, `sclass 16387`) and `EPG-APP-BATCH` (`vlan-1103`, `sclass 16391`) share subnet `10.102.1.1/24`. Even for pure L2 frames between two hosts on the same subnet, `Node 113` evaluates `zoning-rule` (`VRF 2818049, 16387, 16391`)—requiring an explicit contract for intra-BD inter-EPG L2 communication. Follow-up: Does Intra-EPG communication require a contract? No, unless `Intra-EPG Isolation` is enabled.',
        difficulty: 'Senior'
      },
      {
        q: 'Why can two leaves show identical `sclass` tags yet enforce completely different TCAM hit/drop behavior if VRF `Preferred Group` or `vzAny` is misconfigured?',
        a: 'B1-B2: `Preferred Group` and `vzAny` expand into per-leaf `zoning-rule` TCAM entries, so if an EPG is deployed `On-Demand` or hits TCAM capacity on one leaf, that leaf lacks the permit rule while other leaves permit the flow. Senior Detail: On `ALPHA-LEAF-101` vs `ALPHA-LEAF-104`, `vzAny` (`pcTag 0` / any-to-any within `VRF-PROD`) and `Preferred Group` exclusions generate specific `Rule ID` entries in `show zoning-rule scope 2818049`. Always verify TCAM rule presence (`eqptcapacityPolUsage`) and `zoning-rule` entries on both source and destination leaves whenever `PA=0` or asymmetric drops appear. Follow-up: How do you confirm which `Rule ID` dropped a packet? Match `ACL_RULE_ID` from ELAM against `show zoning-rule`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp },
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60 }
    ]
  });

  // =========================================================================
  // 8. aci5d3-ep-walks-01-to-06-intravrf
  // =========================================================================
  addTopic(cisco, CAT, SUB_EP, {
    id: 'aci5d3-ep-walks-01-to-06-intravrf',
    title: 'ACI Packet Walks #01–#06: Intra-VRF Same-EPG, Same-BD Inter-EPG & Cross-BD Forwarding (Same-Leaf vs Remote-Leaf)',
    level: 'Expert',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Step-by-step 15-dimension hardware and iVXLAN packet walks (#01 through #06) covering intra-VRF L2 bridging and L3 Anycast routing across same-leaf (spine-bypassed) and cross-leaf EuroForge DC-ALPHA paths.',
    tags: ['ACI Packet Walk', 'Intra-VRF', 'L2 Bridging', 'L3 Anycast Routing', 'Spine Bypass', 'iVXLAN'],
    overview: 'Mastering Cisco ACI forwarding requires tracing packets deterministically across every ASIC lookup and fabric header—especially knowing **when traffic stays entirely inside one leaf (bypassing spines and iVXLAN)** versus **when it encapsulates across `ALPHA-SPINE-101/102`**. Walks **#01–#06** cover all six intra-VRF permutations in `TEN-PRODUCTION` (`VRF-PROD` VNID `2818049`): same-EPG L2 bridging (local vs cross-leaf spine-proxy-bypass vs spine proxy), inter-EPG within the same Bridge Domain (`BD-APP-102`), and inter-BD routing (`BD-WEB-101` -> `BD-APP-102`) via the Distributed Anycast Gateway (`00:22:BD:F8:19:FF`).',
    keyConcepts: [
      { term: 'Same-Leaf Local Forwarding (Zero Spine Traversal)', detail: 'In Walks `#01`, `#03`, and `#05`, both endpoints reside on `ALPHA-LEAF-103` (`Node 113`). The CloudScale ASIC performs ingress classification, L2/L3 lookup, `zoning-rule` TCAM evaluation, and egress VLAN rewrite entirely inside `Node 113`—no iVXLAN encapsulation occurs and **no spine is traversed**.' },
      { term: 'Same-EPG Cross-Leaf: Direct Leaf-to-Leaf vs Spine Proxy Bypass', detail: 'In Walk `#02`, when `Node 113` already caches `Web-02` (`10.101.1.12 -> PTEP 10.0.16.114`), `Node 113` encapsulates iVXLAN directly to `10.0.16.114` (**Spine Proxy Bypass**—spines only route the outer underlay TEP ECMP). Only on a cold remote cache miss does `Node 113` target Spine Proxy TEP `10.0.0.32`.' },
      { term: 'Same-BD Inter-EPG L2 Contract Enforcement', detail: 'In Walks `#03` and `#04` (`EPG-APP` `16387` <-> `EPG-APP-BATCH` `16391` inside `BD-APP-102`), packets stay at Layer 2 (`dst MAC = 00:50:56:81:02:31`, no TTL decrement), yet ACI still enforces `zoning-rule` TCAM because `sclass != dclass`.' },
      { term: 'Inter-BD Intra-VRF Routing via Distributed Anycast Gateway', detail: 'In Walks `#05` and `#06` (`BD-WEB-101` -> `BD-APP-102`), `Web-01` targets `00:22:BD:F8:19:FF`. `Node 113` routes into `VRF-PROD` at ingress, decrements TTL, checks `CON-WEB-TO-APP` (`TCP/8443`), and forwards either locally (`#05`) or via VRF VNID `2818049` iVXLAN (`#06`).' }
    ],
    architectureDetails: [
      {
        term: 'ACI Packet Walk #01 — Same EPG, Same Leaf (L2 Local Bridging, Zero Spine)',
        title: 'ACI Packet Walk #01 — Same EPG, Same Leaf (L2 Local Bridging, Zero Spine)',
        detail: [
          '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) on `Node 113` `Eth1/5`.',
          '2. **Dest EP**: `Web-03` (`10.101.1.13`, `00:50:56:81:01:13`) on `Node 113` `Eth1/6`.',
          '3. **Access Encap**: IEEE 802.1Q `vlan-101` on both `Eth1/5` and `Eth1/6`.',
          '4. **Ingress Classification (`sclass`)**: `(Eth1/5, vlan-101)` maps to `sclass 16386`.',
          '5. **Source EPG/ESG**: `EPG-WEB` inside `BD-WEB-101` (`VNID 16056421`).',
          '6. **Dest Class (`dclass`)**: `Node 113` local LST lookup of `00:50:56:81:01:13` returns `dclass 16386` (same EPG).',
          '7. **Routing VRF/LPM**: Bypassed (pure L2 frame: `dst MAC != 00:22:BD:F8:19:FF`; TTL unchanged).',
          '8. **Policy Zoning Rule**: Intra-EPG permit by default (`16386 -> 16386`, unless Intra-EPG Isolation is enabled).',
          '9. **Forwarding Lookup**: `BD-WEB-101` local L2 MAC table points directly to local port `Eth1/6`.',
          '10. **Fabric iVXLAN Encap**: **Bypassed** — local same-leaf forwarding stays inside `Node 113` ASIC and **does NOT traverse a Spine**.',
          '11. **Dest Leaf Processing**: Same node (`Node 113`); egress rewrite strips internal BD VNID and tags `vlan-101` on `Eth1/6`.',
          '12. **Egress Classification**: Local port-VLAN `vlan-101` (`EPG-WEB`).',
          '13. **Return Path**: Symmetric local L2 bridging `Eth1/6 -> Eth1/5` on `Node 113` (no Spine).',
          '14. **Expected Evidence Command**: `show endpoint vrf TEN-PRODUCTION:VRF-PROD mac 0050.5681.0113 detail` (shows `L` flag on `Eth1/6` on `Node 113`).',
          '15. **Troubleshooting Decision**: If dropped on same leaf, inspect `Intra-EPG Isolation` (`pcEnfDir`), port security/storm-control, or `vlan-101` static binding on `Eth1/6`.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #02 — Same EPG, Different Leaves (Direct Leaf-to-Leaf vs Spine-Proxy-Bypass)',
        title: 'ACI Packet Walk #02 — Same EPG, Different Leaves (Direct Leaf-to-Leaf vs Spine-Proxy-Bypass)',
        detail: [
          '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) on `Node 113` `Eth1/5`.',
          '2. **Dest EP**: `Web-02` (`10.101.1.12`, `00:50:56:81:01:12`) on `Node 114` `Eth1/5`.',
          '3. **Access Encap**: `vlan-101` on `Node 113` `Eth1/5` -> `vlan-101` on `Node 114` `Eth1/5`.',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386`.',
          '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VNID 16056421`).',
          '6. **Dest Class (`dclass`)**: `dclass 16386` (if `Web-02` cached on `Node 113`) or unknown on cold miss.',
          '7. **Routing VRF/LPM**: Bypassed (L2 frame inside `BD-WEB-101`).',
          '8. **Policy Zoning Rule**: Intra-EPG permit (`16386 -> 16386`).',
          '9. **Forwarding Lookup**: **Direct Leaf-to-Leaf (Spine-Proxy-Bypass)** when `Node 113` holds remote EP `00:50:56:81:01:12 -> 10.0.16.114`; falls back to Spine Proxy MAC TEP `10.0.0.32` only on cold cache miss.',
          '10. **Fabric iVXLAN Encap**: Cross-leaf iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 10.0.16.114` [bypassing Spine COOP lookup, spine routes underlay only] or `10.0.0.32`, `VNID: 16056421`, `sclass: 16386`, `PA=1` if known).',
          '11. **Dest Leaf Processing**: `Node 114` decapsulates iVXLAN, learns/refreshes remote `Web-01 -> 10.0.16.113`, looks up `00:50:56:81:01:12 -> Eth1/5`.',
          '12. **Egress Classification**: Tagged `vlan-101` on `Node 114` `Eth1/5` (`EPG-WEB`).',
          '13. **Return Path**: Direct iVXLAN `10.0.16.114 -> 10.0.16.113` across spine underlay ECMP (`Spine-Proxy-Bypassed`).',
          '14. **Expected Evidence Command**: `show endpoint mac 0050.5681.0112 detail` on `Node 113` (shows remote PTEP `10.0.16.114`) and `show coop internal info repo ep key 16056421 0050.5681.0112` on `ALPHA-SPINE-101`.',
          '15. **Troubleshooting Decision**: If cold path fails while warm path works, check COOP MAC sync on both spines; if direct path fails, verify `overlay-1` IS-IS reachability to `10.0.16.114`.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #03 — Different EPGs, Same BD, Same Leaf (L2 Inter-EPG Contract, Zero Spine)',
        title: 'ACI Packet Walk #03 — Different EPGs, Same BD, Same Leaf (L2 Inter-EPG Contract, Zero Spine)',
        detail: [
          '1. **Source EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) on `Node 113` `Eth1/20`.',
          '2. **Dest EP**: `Batch-01` (`10.102.1.31`, `00:50:56:81:02:31`) on `Node 113` `Eth1/7`.',
          '3. **Access Encap**: `vlan-1102` (`EPG-APP`) on `Eth1/20`; `vlan-1103` (`EPG-APP-BATCH`) on `Eth1/7` (both mapped to `BD-APP-102`).',
          '4. **Ingress Classification (`sclass`)**: `(Eth1/20, vlan-1102)` -> `sclass 16387`.',
          '5. **Source EPG/ESG**: `EPG-APP` (`BD-APP-102` `VNID 16056422`, `VRF-PROD` `VNID 2818049`).',
          '6. **Dest Class (`dclass`)**: Local EP lookup of `00:50:56:81:02:31` returns `dclass 16391` (`EPG-APP-BATCH`).',
          '7. **Routing VRF/LPM**: Bypassed (same subnet `10.102.1.0/24`, L2 bridging in `BD-APP-102`).',
          '8. **Policy Zoning Rule**: **Enforced even at L2!** `Node 113` evaluates `zoning-rule scope 2818049` (`16387 -> 16391`); denied unless an explicit contract permits the port.',
          '9. **Forwarding Lookup**: Local BD L2 table maps `00:50:56:81:02:31` -> `Eth1/7`.',
          '10. **Fabric iVXLAN Encap**: **Bypassed** — same-leaf `Node 113` local switching **does NOT traverse a Spine**.',
          '11. **Dest Leaf Processing**: Same leaf (`Node 113`) rewrites egress tag from `vlan-1102` to `vlan-1103` on `Eth1/7`.',
          '12. **Egress Classification**: `vlan-1103` (`EPG-APP-BATCH`).',
          '13. **Return Path**: Symmetric local L2 on `Node 113` (`16391 -> 16387` reverse zoning-rule check, no Spine).',
          '14. **Expected Evidence Command**: `show zoning-rule scope 2818049 | egrep "16387|16391"` on `Node 113`.',
          '15. **Troubleshooting Decision**: Same-subnet hosts on one leaf dropping traffic almost always indicate a missing inter-EPG contract (`policyDrop`) rather than L2 switching failure.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #04 — Different EPGs, Same BD, Remote Leaves (L2 Cross-Leaf With Contract)',
        title: 'ACI Packet Walk #04 — Different EPGs, Same BD, Remote Leaves (L2 Cross-Leaf With Contract)',
        detail: [
          '1. **Source EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) on `Node 111` `Po10`.',
          '2. **Dest EP**: `Batch-01` (`10.102.1.31`, `00:50:56:81:02:31`) on `Node 114` `Eth1/7`.',
          '3. **Access Encap**: `vlan-1102` on `Node 111`; `vlan-1103` on `Node 114` (shared `BD-APP-102`).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16387` (`EPG-APP`).',
          '5. **Source EPG/ESG**: `EPG-APP` (`BD-APP-102` `VNID 16056422`).',
          '6. **Dest Class (`dclass`)**: `dclass 16391` if cached remotely on `Node 111`, else unknown on first packet.',
          '7. **Routing VRF/LPM**: Bypassed (L2 frame inside `BD-APP-102`).',
          '8. **Policy Zoning Rule**: `zoning-rule scope 2818049` (`16387 -> 16391`); enforced on `Node 111` (`PA=1`) when `dclass` known, or on `Node 114` (`PA=0`) if cold Spine Proxy.',
          '9. **Forwarding Lookup**: `BD-APP-102` MAC lookup -> PTEP `10.0.16.114` (direct) or Spine Proxy MAC TEP `10.0.0.32` (cold miss).',
          '10. **Fabric iVXLAN Encap**: Cross-leaf iVXLAN (`Outer Src: 10.0.16.111`, `Outer Dst: 10.0.16.114` or `10.0.0.32`, `VNID: 16056422`, `sclass: 16387`, `PA=1/0`).',
          '11. **Dest Leaf Processing**: `Node 114` decapsulates; if `PA=0`, checks `16387 -> 16391` TCAM; rewrites `vlan-1103` out `Eth1/7`.',
          '12. **Egress Classification**: `vlan-1103` (`EPG-APP-BATCH`).',
          '13. **Return Path**: `Node 114` caches `App-01 -> 10.0.16.111` (`dclass 16387`), enforces reverse rule (`16391 -> 16387`), sends direct iVXLAN (`PA=1`).',
          '14. **Expected Evidence Command**: `show endpoint mac 0050.5681.0231 detail` + `show zoning-rule scope 2818049` on `Node 111` and `Node 114`.',
          '15. **Troubleshooting Decision**: If one-way fails on cold start (`PA=0`) and works after `Batch-01` pings, inspect `Node 114` for missing contract TCAM or `On-Demand` immediacy.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #05 — Different BDs, Same VRF, Same Leaf (L3 Anycast Routing, Zero Spine)',
        title: 'ACI Packet Walk #05 — Different BDs, Same VRF, Same Leaf (L3 Anycast Routing, Zero Spine)',
        detail: [
          '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) on `Node 113` `Eth1/5`.',
          '2. **Dest EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) on `Node 113` `Eth1/20`.',
          '3. **Access Encap**: `vlan-101` (`BD-WEB-101`) -> `vlan-1102` (`BD-APP-102`).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
          '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VRF-PROD` `VNID 2818049`).',
          '6. **Dest Class (`dclass`)**: `Node 113` local `/32` host table resolves `10.102.1.21` -> `dclass 16387` (`EPG-APP`).',
          '7. **Routing VRF/LPM**: `dst MAC == 00:22:BD:F8:19:FF` triggers L3 lookup in `VRF-PROD` (`10.102.1.21/32`); TTL decremented by 1.',
          '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`zoning-rule scope 2818049`, `16386 -> 16387`, `TCP/8443` permit).',
          '9. **Forwarding Lookup**: `VRF-PROD` host adjacency points directly to local `Eth1/20` (`BD-APP-102`).',
          '10. **Fabric iVXLAN Encap**: **Bypassed** — same-leaf Anycast routing happens locally inside `Node 113` ASIC and **does NOT traverse a Spine**.',
          '11. **Dest Leaf Processing**: Same leaf (`Node 113`) rewrites `src MAC = 00:22:BD:F8:19:FF`, `dst MAC = 00:50:56:81:02:21`, tags `vlan-1102`.',
          '12. **Egress Classification**: `vlan-1102` on `Eth1/20` (`EPG-APP`).',
          '13. **Return Path**: Local L3 Anycast routing on `Node 113` (`10.102.1.21 -> 00:22:BD:F8:19:FF -> 10.101.1.11`, zero Spine).',
          '14. **Expected Evidence Command**: `show ip route 10.102.1.21 vrf TEN-PRODUCTION:VRF-PROD` + `show zoning-rule scope 2818049` on `Node 113`.',
          '15. **Troubleshooting Decision**: If `10.101.1.1` pings fail, check `BD-WEB-101` SVI on `Node 113`; if gateway pings work but `TCP/8443` drops, inspect `CON-WEB-TO-APP` filters.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #06 — Different BDs, Same VRF, Remote Leaves (L3 Cross-Leaf iVXLAN Routing)',
        title: 'ACI Packet Walk #06 — Different BDs, Same VRF, Remote Leaves (L3 Cross-Leaf iVXLAN Routing)',
        detail: [
          '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) on `Node 113` `Eth1/5`.',
          '2. **Dest EP**: `App-02` (`10.102.1.22`, `00:50:56:81:02:22`) on `Node 114` `Eth1/20`.',
          '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-1102` (`Node 114`).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
          '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VRF-PROD` `VNID 2818049`).',
          '6. **Dest Class (`dclass`)**: `dclass 16387` if `10.102.1.22` cached on `Node 113`, else missing (Spine Proxy path).',
          '7. **Routing VRF/LPM**: `dst MAC == 00:22:BD:F8:19:FF` triggers `VRF-PROD` L3 lookup (`10.102.1.22/32` if cached, else `10.102.1.0/24` -> Spine Proxy IPv4 TEP); TTL decremented on `Node 113`.',
          '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`scope 2818049`, `16386 -> 16387`, `TCP/8443`); checked on `Node 113` (`PA=1`) or `Node 114` (`PA=0`).',
          '9. **Forwarding Lookup**: Direct PTEP `10.0.16.114` (cached) or Spine Proxy IPv4 Anycast TEP `10.0.0.33` (miss).',
          '10. **Fabric iVXLAN Encap**: Cross-leaf L3 iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 10.0.16.114` or `10.0.0.33`, **VRF VNID: `2818049`**, `sclass: 16386`, `PA=1/0`, inner `src MAC = 00:22:BD:F8:19:FF` or leaf RMAC).',
          '11. **Dest Leaf Processing**: `Node 114` decapsulates in `VRF-PROD`, enforces zoning-rule if `PA=0`, rewrites `src MAC = 00:22:BD:F8:19:FF`, `dst MAC = 00:50:56:81:02:22`, tags `vlan-1102`.',
          '12. **Egress Classification**: `vlan-1102` (`EPG-APP`) out `Eth1/20`.',
          '13. **Return Path**: `Node 114` routes `10.102.1.22 -> 10.101.1.11` in `VRF-PROD` directly via iVXLAN to `10.0.16.113` (`VNID 2818049`, `sclass 16387`, `PA=1`).',
          '14. **Expected Evidence Command**: `show endpoint vrf TEN-PRODUCTION:VRF-PROD ip 10.102.1.22 detail` on `Node 113` and `Node 114`.',
          '15. **Troubleshooting Decision**: Notice L3 iVXLAN uses **VRF VNID (`2818049`)** rather than BD VNID—if cross-leaf L3 fails while L2 works, check `VRF` deployment/SVI presence and `10.102.1.0/24` pervasive route on `Node 113`.'
        ].join('\n')
      },
      {
        term: 'Preconditions, Operational Risks & Deterministic Rollback',
        title: 'Preconditions, Operational Risks & Deterministic Rollback',
        detail: 'Preconditions: Confirm `VRF-PROD` (`pcEnfPref: enforced`), BD subnets (`10.101.1.1/24`, `10.102.1.1/24`), and contract filters (`TCP/8443`) are deployed before testing intra-VRF walks. Operational Risk: Moving an EPG into a shared BD (`BD-APP-102`) without authoring inter-EPG contracts breaks same-subnet communication immediately in hardware TCAM. Rollback: Restore missing `vzBrCP` consumer/provider bindings or temporarily place affected EPGs in `Preferred Group` via APIC snapshot rollback.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Same-Leaf vs Remote-Leaf Endpoints & VRF vs BD VNIDs (Simulated evidence)',
        label: 'Verify Same-Leaf vs Remote-Leaf Endpoints & VRF vs BD VNIDs (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-LEAF-103 (Node 113): inspect VRF VNID, BD VNID, and local vs remote EPs
show vrf TEN-PRODUCTION:VRF-PROD detail
show endpoint vrf TEN-PRODUCTION:VRF-PROD ip 10.101.1.13 detail
show endpoint vrf TEN-PRODUCTION:VRF-PROD ip 10.102.1.22 detail`
      },
      {
        title: 'Verify Intra-VRF Zoning Rules & Pervasive Subnets on Node 113 (Simulated evidence)',
        label: 'Verify Intra-VRF Zoning Rules & Pervasive Subnets on Node 113 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify pervasive subnets and contract TCAM rules for Walks #03-#06
show ip route vrf TEN-PRODUCTION:VRF-PROD
show zoning-rule scope 2818049 | egrep "16386|16387|16391"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vrf` confirms `VRF-PROD` VNID `2818049`; local endpoints (`10.101.1.13`, `10.102.1.21`) show local ports with zero tunnel encapsulation, while remote `10.102.1.22` resolves to tunnel `10.0.16.114` with `PA=1` enforcement via `show zoning-rule scope 2818049`.',
    comparisonTable: {
      title: 'Summary Matrix: ACI Packet Walks #01–#06 (Intra-VRF)',
      headers: ['Walk', 'L2 / L3 Mode', 'Spine Traversed?', 'iVXLAN VNID Used', 'Contract TCAM Evaluated?'],
      rows: [
        ['`#01` Same EPG, Same Leaf', 'L2 Local', 'No (Local ASIC)', 'None', 'Implicit permit (unless Intra-EPG Isolation)'],
        ['`#02` Same EPG, Diff Leaves', 'L2 Fabric', 'Yes (Underlay / Proxy)', 'BD VNID `16056421`', 'Implicit permit (`16386 -> 16386`)'],
        ['`#03` Diff EPGs, Same BD, Same Leaf', 'L2 Local', 'No (Local ASIC)', 'None', 'Yes (`16387 -> 16391`)'],
        ['`#04` Diff EPGs, Same BD, Remote Leaves', 'L2 Fabric', 'Yes (Underlay / Proxy)', 'BD VNID `16056422`', 'Yes (`16387 -> 16391`, `PA=1` or `0`)'],
        ['`#05` Diff BDs, Same VRF, Same Leaf', 'L3 Local', 'No (Local ASIC)', 'None', 'Yes (`16386 -> 16387`, `TCP/8443`)'],
        ['`#06` Diff BDs, Same VRF, Remote Leaves', 'L3 Fabric', 'Yes (Underlay / Proxy)', 'VRF VNID `2818049`', 'Yes (`16386 -> 16387`, `TCP/8443`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Walk #03 fails between App-01 (10.102.1.21) and Batch-01 (10.102.1.31) on the exact same leaf Node 113 despite sharing subnet 10.102.1.0/24',
        causes: [
          'Both hosts reside in different EPGs (`EPG-APP` vs `EPG-APP-BATCH`) inside `BD-APP-102`, and `VRF-PROD` (`enforced`) still requires a contract for L2 inter-EPG traffic.',
          'Engineers often assume same-subnet/same-BD traffic bypasses contracts.'
        ],
        resolution: [
          'Verify `show endpoint` confirms distinct `sclass` values (`16387` vs `16391`) on `Node 113`.',
          'Bind an explicit `vzBrCP` contract between `EPG-APP` and `EPG-APP-BATCH` (or merge into one EPG if no isolation is desired) and verify `show zoning-rule scope 2818049`.'
        ]
      },
      {
        symptom: 'Walk #06 works when initiated from App-02 (Node 114) to Web-01 (Node 113) but drops on cold start when initiated from Web-01 to App-02',
        causes: [
          'When `Web-01` initiates cold, `Node 113` lacks `dclass` (`PA=0`), delegating enforcement to `Node 114`.',
          'If `EPG-WEB` (`sclass 16386`) contract or `BD-WEB-101` pervasive route was missing/delayed on `Node 114` (e.g., `On-Demand` deployment or asymmetric filter), `Node 114` drops the `PA=0` packet.'
        ],
        resolution: [
          'Run `show zoning-rule scope 2818049` on `Node 114` and compare with `Node 113`.',
          'Ensure contract filters and `VRF-PROD` rules exist on all leaves hosting consumer/provider EPGs (verify `Immediate` vs `On-Demand` policy resolution).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Walks #01–#06 Across Same-Leaf vs Remote-Leaf Hardware',
      objectives: [
        'Prove local same-leaf switching/routing (#01, #03, #05) generates zero iVXLAN fabric encapsulation.',
        'Contrast BD VNID (`16056422`) L2 encapsulation in #04 against VRF VNID (`2818049`) L3 encapsulation in #06.'
      ],
      steps: [
        'Inspect `show endpoint detail` on `Node 113` for local vs remote endpoints.',
        'Compare `show zoning-rule scope 2818049` entries for same-BD inter-EPG (#03/#04) and inter-BD (#05/#06).',
        'Verify `show ip route vrf TEN-PRODUCTION:VRF-PROD` pervasive `/24` and `/32` remote entries on `Node 113`.'
      ]
    },
    interviewQA: [
      {
        q: 'In ACI Packet Walk #01 and #05 (same leaf), does traffic ever traverse a spine or get encapsulated in iVXLAN?',
        a: 'B1-B2: No—both L2 bridging and L3 Anycast routing between endpoints on the same leaf happen completely locally inside that leaf’s ASIC without iVXLAN encapsulation or spine traversal. Senior Detail: On `ALPHA-LEAF-103` (`Node 113`), `Web-01 -> Web-03` (#01) bridges locally between `Eth1/5` and `Eth1/6`, and `Web-01 -> App-01` (#05) routes via `00:22:BD:F8:19:FF` in `VRF-PROD` right inside `Node 113`’s pipeline after checking `zoning-rule scope 2818049`. Spines only participate when source and destination reside on different leaves (or on a vPC peer bounce). Follow-up: Does same-leaf routing still decrement IP TTL? Yes, L3 routing decrements TTL by 1.',
        difficulty: 'Foundation'
      },
      {
        q: 'What is the difference in outer iVXLAN VNID between cross-leaf L2 forwarding (Walk #04) and cross-leaf L3 forwarding (Walk #06)?',
        a: 'B1-B2: Cross-leaf L2 forwarding carries the Bridge Domain VNID in the iVXLAN header, whereas cross-leaf L3 forwarding carries the VRF VNID. Senior Detail: In Walk #04 (`EPG-APP` to `EPG-APP-BATCH` inside `BD-APP-102`), `Node 111` encapsulates with `BD-APP-102` VNID (`16056422`) so `Node 114` performs a Layer 2 MAC lookup inside that BD. In Walk #06 (`BD-WEB-101` routed to `BD-APP-102`), `Node 113` already performed the L3 route lookup at ingress and encapsulates with `VRF-PROD` VNID (`2818049`), instructing `Node 114` to perform an L3 destination lookup inside `VRF-PROD`. Follow-up: What happens to the inner Ethernet MACs in Walk #06? Both inner src and dst MACs on the wire carry the fabric/Anycast gateway rewrite.',
        difficulty: 'Senior'
      },
      {
        q: 'Why does Walk #02 distinguish between "Spine-Proxy-Bypass" and "Spine Proxy" when both physically cross a spine switch?',
        a: 'B1-B2: Every cross-leaf packet physically crosses a spine link, but "Spine-Proxy-Bypass" means the ingress leaf already knows the destination leaf TEP and sends directly there, so the spine only routes the outer IP rather than doing a COOP lookup. Senior Detail: When `Node 113` caches `Web-02 -> 10.0.16.114`, the outer iVXLAN destination IP is `10.0.16.114`—`ALPHA-SPINE-101/102` simply forward the outer packet via `overlay-1` IS-IS ECMP like any underlay IP packet. Only when `Node 113` has a cache miss does it set outer destination IP to the Spine Proxy Anycast TEP (`10.0.0.32`), forcing the spine hardware to inspect the inner MAC/IP against its COOP database. Follow-up: How can you confirm bypass is active? `show endpoint` on `Node 113` displays `tunnel` pointing directly to `10.0.16.114`.',
        difficulty: 'Expert'
      },
      {
        q: 'In Walk #03 (Different EPGs, Same BD, Same Leaf), why does ACI still enforce contracts on same-subnet L2 frames without involving L3 routing?',
        a: 'B1-B2: Because ACI separates security zones (`EPG` / `sclass`) from L2 broadcast domains (`BD`), so even same-VLAN/same-subnet frames between two different EPGs must pass `zoning-rule` TCAM checks. Senior Detail: When `App-01` (`EPG-APP`, `sclass 16387`) sends an L2 frame directly to `Batch-01`’s MAC (`EPG-APP-BATCH`, `sclass 16391`) inside `BD-APP-102` on `Node 113`, `Node 113` skips L3 TTL decrement yet still evaluates `zoning-rule scope 2818049` (`16387 -> 16391`) before switching locally from `Eth1/20` to `Eth1/7`. Follow-up: How do you isolate hosts inside the *same* EPG in one BD? Enable `Intra-EPG Isolation` (`pcEnfDir: isolated`).',
        difficulty: 'Senior'
      }
    ],
    references: [
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp },
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 }
    ]
  });

  // =========================================================================
  // 9. aci5d3-ep-walks-07-to-12-intervrf-ext
  // =========================================================================
  addTopic(cisco, CAT, SUB_EP, {
    id: 'aci5d3-ep-walks-07-to-12-intervrf-ext',
    title: 'ACI Packet Walks #07–#12: Inter-VRF Route Leaking, L3Out North-South, Service Graph PBR & Border Deny',
    level: 'Expert',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace Inter-VRF shared-services route leaking (Walks #07–#08), L3Out Border Leaf North-South/South-North flows (#09–#10), Service Graph PBR firewall redirection (#11), and Border vs Ingress policy drop (#12) across 15 dimensions.',
    tags: ['ACI Packet Walk', 'Inter-VRF', 'Route Leaking', 'L3Out', 'Service Graph PBR', 'Border Leaf'],
    overview: 'Enterprise ACI fabrics go beyond single-VRF east-west flows. Walks **#07–#12** trace the trickiest forwarding paths in EuroForge `DC-ALPHA`: **Inter-VRF Route Leaking** between `TEN-PRODUCTION:VRF-PROD` and `TEN-SHARED:VRF-SHARED` (`CON-SHARED-DNS-AD` with `global` scope and `shared + public` subnets), **North-South L3Out** flows across `ALPHA-BL-105` (`Node 115`, `L3OUT-WAN-BGP`, `EXTEPG-CORP-WAN`), **Policy-Based Redirect (PBR)** inserting `FW-ALPHA-HA` (`10.10.250.10`) transparently without changing the endpoint default gateway, and **Out-of-Policy Denies** contrasting where `policyDrop` occurs at Border vs Ingress Leaf.',
    keyConcepts: [
      { term: 'Inter-VRF Leaking Requirements (`global` Contract + `shared` Subnets)', detail: 'In Walks `#07` and `#08`, `VRF-PROD` (`10.101.1.0/24`, `10.102.1.0/24`) and `VRF-SHARED` (`10.90.0.0/24`) only exchange routes when: (1) `CON-SHARED-DNS-AD` has `scope=global`, (2) the provider subnet (`BD-SHARED-DNS-AD` `10.90.0.1/24`) is marked **`Shared between VRFs`**, and (3) the consumer subnet (`BD-APP-102` `10.102.1.1/24` or EPG-level subnet) is also marked **`Shared between VRFs`**—missing the consumer `shared` flag breaks the return path (`Walk #08`)!' },
      { term: 'Provider vs Consumer Enforcement on Inter-VRF (`Global pcTag`)', detail: 'Provider `EPG-SHARED-DNS-AD` receives a fabric-wide **global `pcTag`** (`<16384`, e.g., `16395` global/system-assigned) so `VRF-PROD` leaves can enforce `sclass -> global dclass` directly in `VRF-PROD` zoning-rules, while `VRF-SHARED` receives leaked prefixes (`10.102.1.0/24`) for return routing.' },
      { term: 'L3Out North-South (`EXTEPG` LPM `sclass`/`dclass`)', detail: 'In Walks `#09` and `#10`, `ALPHA-BL-105` (`Node 115`) peers eBGP `AS 65100 <-> 65500` with `WAN-RTR-01`. Inbound external traffic from `172.16.10.50` is classified on `Node 115` via LPM against `EXTEPG-CORP-WAN` (`172.16.0.0/12` -> `pcTag 49154`), while outbound `BD-WEB-101` traffic requires `BD-WEB-101` subnet `public` (`Advertised Externally`) + BD-to-L3Out association.' },
      { term: 'Service Graph PBR Rewrite (`Node -> FW-ALPHA-HA -> Node`)', detail: 'In Walk `#11`, a contract `zoning-rule` points to a **Redirect (`redir`)** action instead of a simple `permit`: the leaf overrides destination MAC rewrite to `FW-ALPHA-HA` (`00:50:56:fa:01:10`) while preserving the original destination IP (`10.102.1.21`), then inspects post-firewall return frames cleanly.' }
    ],
    architectureDetails: [
      {
        term: 'ACI Packet Walk #07 — Inter-VRF Production to Shared DNS (TEN-PRODUCTION -> TEN-SHARED)',
        title: 'ACI Packet Walk #07 — Inter-VRF Production to Shared DNS (TEN-PRODUCTION -> TEN-SHARED)',
        detail: [
          '1. **Source EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) on `Node 111` `Po10`.',
          '2. **Dest EP**: `DNS-01` (`10.90.0.53`, `00:50:56:90:00:53`) on `Node 114` `Eth1/12`.',
          '3. **Access Encap**: `vlan-1102` (`Node 111`) -> `vlan-90` (`Node 114`, `BD-SHARED-DNS-AD`).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16387` (`EPG-APP`, `VRF-PROD`).',
          '5. **Source EPG/ESG**: `EPG-APP` (`BD-APP-102`, `VRF-PROD` `VNID 2818049`).',
          '6. **Dest Class (`dclass`)**: Global `pcTag 10900` (`EPG-SHARED-DNS-AD`, `global` scope) derived from leaked `10.90.0.0/24` / `10.90.0.53` in `VRF-PROD`.',
          '7. **Routing VRF/LPM**: `dst MAC == 00:22:BD:F8:19:FF` enters `VRF-PROD`; LPM hits leaked route `10.90.0.0/24` (or `/32` `10.90.0.53` pointing to `VRF-SHARED` VNID `2883585` / TEP `10.0.16.114`).',
          '8. **Policy Zoning Rule**: `CON-SHARED-DNS-AD` (`scope=global`, `UDP/53`, `TCP/53`) programmed in `VRF-PROD` (`16387 -> 10900`).',
          '9. **Forwarding Lookup**: Direct PTEP `10.0.16.114` (if cached) or Spine Proxy IPv4 TEP in destination `VRF-SHARED` (`2883585`).',
          '10. **Fabric iVXLAN Encap**: Cross-leaf iVXLAN (`Outer Src: 10.0.16.111`, `Outer Dst: 10.0.16.114` or Spine Proxy, **Dest VRF VNID: `2883585`**, `sclass: 16387`, `PA=1` if `dclass` resolved).',
          '11. **Dest Leaf Processing**: `Node 114` decapsulates directly inside `VRF-SHARED` (`2883585`), rewrites `src MAC = 00:22:BD:F8:19:FF`, `dst MAC = 00:50:56:90:00:53`, tags `vlan-90`.',
          '12. **Egress Classification**: `vlan-90` (`EPG-SHARED-DNS-AD`) out `Eth1/12`.',
          '13. **Return Path**: Handled in Walk `#08` (requires `10.102.1.0/24` leaked into `VRF-SHARED`).',
          '14. **Expected Evidence Command**: `show ip route 10.90.0.0/24 vrf TEN-PRODUCTION:VRF-PROD` + `show zoning-rule scope 2818049 | grep 10900` on `Node 111`.',
          '15. **Troubleshooting Decision**: If `10.90.0.0/24` is absent in `VRF-PROD`, verify `CON-SHARED-DNS-AD` `scope=global` and `BD-SHARED-DNS-AD` subnet `shared` flag.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #08 — Inter-VRF App Reverse Reply (TEN-SHARED -> TEN-PRODUCTION)',
        title: 'ACI Packet Walk #08 — Inter-VRF App Reverse Reply (TEN-SHARED -> TEN-PRODUCTION)',
        detail: [
          '1. **Source EP**: `DNS-01` (`10.90.0.53`, `00:50:56:90:00:53`) on `Node 114` `Eth1/12`.',
          '2. **Dest EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) on `Node 111` `Po10`.',
          '3. **Access Encap**: `vlan-90` (`Node 114`) -> `vlan-1102` (`Node 111`).',
          '4. **Ingress Classification (`sclass`)**: `sclass 10900` (global `EPG-SHARED-DNS-AD`).',
          '5. **Source EPG/ESG**: `EPG-SHARED-DNS-AD` (`BD-SHARED-DNS-AD`, `VRF-SHARED` `VNID 2883585`).',
          '6. **Dest Class (`dclass`)**: `dclass 16387` (`EPG-APP`) resolved via leaked `10.102.1.0/24` / `/32` in `VRF-SHARED` (or `PA=0` if cold).',
          '7. **Routing VRF/LPM**: `Node 114` routes in `VRF-SHARED` (`2883585`); LPM hits **leaked consumer prefix `10.102.1.0/24`** (only present if `BD-APP-102` or `EPG-APP` subnet has `shared` flag enabled!).',
          '8. **Policy Zoning Rule**: Reverse `CON-SHARED-DNS-AD` entry in `VRF-SHARED` (`10900 -> 16387`, source port `53` / established).',
          '9. **Forwarding Lookup**: Direct PTEP `10.0.16.111` (from Walk `#07` request or leaked `/32`) in `VRF-PROD` (`2818049`).',
          '10. **Fabric iVXLAN Encap**: Cross-leaf iVXLAN (`Outer Src: 10.0.16.114`, `Outer Dst: 10.0.16.111`, **Dest VRF VNID: `2818049`**, `sclass: 10900`, `PA=1`).',
          '11. **Dest Leaf Processing**: `Node 111` decapsulates in `VRF-PROD` (`2818049`), rewrites `dst MAC = 00:50:56:81:02:21`, egresses `Po10` `vlan-1102`.',
          '12. **Egress Classification**: `vlan-1102` (`EPG-APP`).',
          '13. **Return Path**: Completes bidirectional UDP/TCP DNS transaction (`Walk #07 <-> Walk #08`).',
          '14. **Expected Evidence Command**: `show ip route 10.102.1.0/24 vrf TEN-SHARED:VRF-SHARED` on `Node 114`.',
          '15. **Troubleshooting Decision**: **#1 ACI Inter-VRF Trap**: `BD-APP-102` is `private` without the `shared` flag! Walk `#07` reaches `DNS-01`, but Walk `#08` drops at `Node 114` because `VRF-SHARED` has no route back to `10.102.1.0/24`.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #09 — North-South External WAN to Web (Border Leaf -> Compute Leaf)',
        title: 'ACI Packet Walk #09 — North-South External WAN to Web (Border Leaf -> Compute Leaf)',
        detail: [
          '1. **Source EP**: Corporate Client `172.16.10.50` behind `WAN-RTR-01` (`AS 65500`).',
          '2. **Dest EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) on `Node 113` `Eth1/5`.',
          '3. **Access Encap**: `L3OUT-WAN-BGP` routed SVI `vlan-3901` on `ALPHA-BL-105` (`Node 115` `Eth1/47`).',
          '4. **Ingress Classification (`sclass`)**: `Node 115` runs LPM on source IP `172.16.10.50` -> matches `EXTEPG-CORP-WAN` (`172.16.0.0/12`, `sclass 49154`).',
          '5. **Source EPG/ESG**: `EXTEPG-CORP-WAN` (`L3OUT-WAN-BGP`, `VRF-PROD`).',
          '6. **Dest Class (`dclass`)**: `dclass 16386` (`EPG-WEB`) if `10.101.1.11` cached on `Node 115`, else `PA=0` to Spine Proxy.',
          '7. **Routing VRF/LPM**: `Node 115` routes in `VRF-PROD` (`2818049`) matching `10.101.1.11/32` or pervasive `10.101.1.0/24`.',
          '8. **Policy Zoning Rule**: `CON-WAN-TO-WEB` (`scope 2818049`, `49154 -> 16386`, `TCP/443`).',
          '9. **Forwarding Lookup**: Direct iVXLAN to `Node 113` (`10.0.16.113`) or Spine Proxy IPv4 TEP (`10.0.0.33`).',
          '10. **Fabric iVXLAN Encap**: Cross-leaf iVXLAN (`Outer Src: 10.0.16.115`, `Outer Dst: 10.0.16.113` or `10.0.0.33`, `VNID: 2818049`, `sclass: 49154`, `PA=1/0`).',
          '11. **Dest Leaf Processing**: `Node 113` decapsulates in `VRF-PROD`, enforces `49154 -> 16386` if `PA=0`, rewrites `dst MAC = 00:50:56:81:01:11`, egresses `Eth1/5` `vlan-101`.',
          '12. **Egress Classification**: `vlan-101` (`EPG-WEB`).',
          '13. **Return Path**: Walk `#10` (`Node 113 -> Node 115 -> WAN-RTR-01`).',
          '14. **Expected Evidence Command**: `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD` + `show zoning-rule scope 2818049 | grep 49154` on `Node 115`.',
          '15. **Troubleshooting Decision**: If `172.16.10.50` is classified as `15` (default/unknown `pcTag`) instead of `49154`, verify `External Subnets for External EPG` (`l3extSubnet`) scope `import-security` includes `172.16.0.0/12`.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #10 — South-North Web to External WAN (Compute Leaf -> Border Leaf)',
        title: 'ACI Packet Walk #10 — South-North Web to External WAN (Compute Leaf -> Border Leaf)',
        detail: [
          '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) on `Node 113` `Eth1/5`.',
          '2. **Dest EP**: Corporate Client `172.16.10.50` reachable via `WAN-RTR-01` behind `ALPHA-BL-105/106`.',
          '3. **Access Encap**: `vlan-101` on `Node 113` `Eth1/5` -> `vlan-3901` on `Node 115` `Eth1/47`.',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
          '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101` `public`, linked to `L3OUT-WAN-BGP`).',
          '6. **Dest Class (`dclass`)**: `Node 113` derives `dclass 49154` (`EXTEPG-CORP-WAN`) from MP-BGP EVPN/VPNv4 route prefix `172.16.0.0/12` imported from Border Leaves `Node 115/116`.',
          '7. **Routing VRF/LPM**: `dst MAC == 00:22:BD:F8:19:FF` enters `VRF-PROD`; LPM hits `172.16.0.0/12` via BGP next-hop TEP `10.0.16.115` / `10.0.16.116` (ECMP).',
          '8. **Policy Zoning Rule**: Reverse `CON-WAN-TO-WEB` (`16386 -> 49154`, established `TCP/443` / return) evaluated **at ingress on `Node 113`** (`PA=1`).',
          '9. **Forwarding Lookup**: Underlay ECMP over spines to `ALPHA-BL-105` (`10.0.16.115`) or `ALPHA-BL-106` (`10.0.16.116`).',
          '10. **Fabric iVXLAN Encap**: Cross-leaf iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 10.0.16.115`, `VNID: 2818049`, `sclass: 16386`, `PA=1`).',
          '11. **Dest Leaf Processing**: `Node 115` decapsulates in `VRF-PROD`, bypasses zoning-rule (`PA=1`), routes out `vlan-3901` (`Eth1/47`) to `WAN-RTR-01` MAC.',
          '12. **Egress Classification**: Routed `vlan-3901` (`L3OUT-WAN-BGP`).',
          '13. **Return Path**: `WAN-RTR-01` sends `172.16.10.50 -> 10.101.1.11` back into `Node 115/116` (requires `BD-WEB-101` `10.101.1.1/24` `public` + BD-to-L3Out link so BGP advertises `10.101.1.0/24` to `AS 65500`!).',
          '14. **Expected Evidence Command**: `show ip route 172.16.0.0/12 vrf TEN-PRODUCTION:VRF-PROD` on `Node 113` + `show bgp ipv4 unicast neighbors <wan-ip> advertised-routes` on `Node 115`.',
          '15. **Troubleshooting Decision**: If `172.16.0.0/12` is missing on `Node 113`, check **Route Reflector (`ALPHA-SPINE-101/102`)** MP-BGP VPNv4 peering with `Node 115` and `Node 113`!'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #11 — Service Graph PBR Firewall Insertion (Leaf -> FW-ALPHA-HA -> Leaf)',
        title: 'ACI Packet Walk #11 — Service Graph PBR Firewall Insertion (Leaf -> FW-ALPHA-HA -> Leaf)',
        detail: [
          '1. **Source EP**: `Web-01` (`10.101.1.11`) on `Node 113` `Eth1/5`.',
          '2. **Dest EP**: `App-01` (`10.102.1.21`) on `Node 111` `Po10` (via `FW-ALPHA-HA` VIP `10.10.250.10` / `00:50:56:fa:01:10` on `Node 111/112` `BD-PBR-SVC`).',
          '3. **Access Encap**: `vlan-101` (`Web-01`) -> `vlan-250` (`FW-ALPHA-HA`) -> `vlan-1102` (`App-01`).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`) on leg 1; after firewall inspection, `FW-ALPHA-HA` returns frame on consumer/provider connector `vlan-251` (2-arm) or `vlan-250` (1-arm).',
          '5. **Source EPG/ESG**: `EPG-WEB` on leg 1; Service Graph shadow/redirect EPG on leg 2.',
          '6. **Dest Class (`dclass`)**: `dclass 16387` (`EPG-APP`) triggers the PBR redirect `zoning-rule`.',
          '7. **Routing VRF/LPM**: `Node 113` routes `10.102.1.21` in `VRF-PROD` (`2818049`); contract hits **`redir` (`Service Graph PBR`)** action instead of direct permit.',
          '8. **Policy Zoning Rule**: `zoning-rule scope 2818049` (`16386 -> 16387`, `TCP/8443`) points to **PBR Redirect Group** (`10.10.250.10`, `00:50:56:fa:01:10`, health-tracked via IP SLA).',
          '9. **Forwarding Lookup**: `Node 113` re-encapsulates toward `Node 111/112` vPC TEP `10.0.16.211` (hosting `FW-ALPHA-HA`) while preserving inner `dst IP = 10.102.1.21`.',
          '10. **Fabric iVXLAN Encap**: Leg 1 cross-leaf iVXLAN (`10.0.16.113 -> 10.0.16.211`, `VNID 2818049`, `sclass 16386`, PBR redirect); Leg 2 (post-FW) delivers locally on `Node 111` (no spine on leg 2 if `App-01` is local!).',
          '11. **Dest Leaf Processing**: `Node 111` rewrites **outer L2 `dst MAC = 00:50:56:fa:01:10`** (`FW-ALPHA-HA`), sends to FW; `FW-ALPHA-HA` inspects & sends back to Anycast GW `00:22:BD:F8:19:FF` -> `Node 111` forwards to `App-01` `00:50:56:81:02:21`.',
          '12. **Egress Classification**: `vlan-250` toward `FW-ALPHA-HA`, then `vlan-1102` (`EPG-APP`).',
          '13. **Return Path**: Symmetric PBR hashes `App-01 -> Web-01` back to the **same `FW-ALPHA-HA` VIP** using symmetric PBR (`Src/Dst IP` hash) so stateful TCP inspection never breaks!',
          '14. **Expected Evidence Command**: `show service redir info` + `show zoning-rule scope 2818049 | grep -i redir` on `Node 113` and `Node 111`.',
          '15. **Troubleshooting Decision**: Check `show service redir info` health state (`enabled` vs `down`); if `FW-ALPHA-HA` fails IP-SLA tracking or symmetric hashing is misaligned across multiple firewalls, traffic drops or fails stateful TCP checks.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #12 — Direct L3 Out-of-Policy Deny at Border Leaf vs Ingress Leaf',
        title: 'ACI Packet Walk #12 — Direct L3 Out-of-Policy Deny at Border Leaf vs Ingress Leaf',
        detail: [
          '1. **Source EP**: External host `172.16.10.50` (`EXTEPG-CORP-WAN`, `sclass 49154`) attempting unauthorized `TCP/22` (SSH) to `DB-01` (`10.103.1.41`, `Node 111`), OR `Web-01` (`Node 113`) attempting `TCP/22` outbound.',
          '2. **Dest EP**: `DB-01` (`10.103.1.41`, `dclass 16388`) or `172.16.10.50` (`dclass 49154`).',
          '3. **Access Encap**: `vlan-3901` on `Node 115` (`L3OUT-WAN-BGP`) or `vlan-101` on `Node 113` (`EPG-WEB`).',
          '4. **Ingress Classification (`sclass`)**: `sclass 49154` (at Border Leaf `Node 115`) or `sclass 16386` (at Compute Leaf `Node 113`).',
          '5. **Source EPG/ESG**: `EXTEPG-CORP-WAN` (inbound) or `EPG-WEB` (outbound).',
          '6. **Dest Class (`dclass`)**: If `Node 115` already caches `10.103.1.41 -> dclass 16388` (or `Node 113` knows `172.16.0.0/12 -> dclass 49154`), **`dclass` is known at ingress**; if `Node 115` has a cold cache for `10.103.1.41`, `dclass` is unknown at ingress.',
          '7. **Routing VRF/LPM**: `VRF-PROD` (`2818049`) finds a valid LPM route in both directions—routing is NOT the failure!',
          '8. **Policy Zoning Rule**: No `vzBrCP` permits `TCP/22` between `49154` and `16388` (or `16386` and `49154`), so TCAM matches the default **implicit `deny` (`policyDrop`)** rule.',
          '9. **Forwarding Lookup**: **Border Deny (`Node 115`) / Compute Ingress Deny (`Node 113`)** when `dclass` is known (`PA=1` check drops BEFORE iVXLAN encap!); **Destination Leaf Deny (`Node 111`)** if `Node 115` forwarded cold with `PA=0`!',
          '10. **Fabric iVXLAN Encap**: **None** when dropped at ingress (`Node 115` or `Node 113`); crosses fabric (`PA=0`, `sclass 49154`) ONLY on a cold Border Leaf miss before `Node 111` drops it.',
          '11. **Dest Leaf Processing**: Never reached when dropped at ingress; when `PA=0` reaches `Node 111`, `Node 111` resolves `dclass 16388` and increments `policyDrop`.',
          '12. **Egress Classification**: Not transmitted out egress port.',
          '13. **Return Path**: None (packet dropped silently in ASIC TCAM; no ICMP unreachable unless explicitly enabled).',
          '14. **Expected Evidence Command**: `show logging ip access-list internal packet-log deny` (if contract logging enabled) + `show system internal policy-mgr stats` / ELAM on `Node 115` and `Node 111`.',
          '15. **Troubleshooting Decision**: Always inspect `policyDrop` counters on **both** the ingress leaf (`Node 115`/`113`) and the destination leaf (`Node 111`), because `PA=0` shifts cold-start enforcement—and drops—to the egress leaf!'
        ].join('\n')
      },
      {
        term: 'Preconditions, Operational Risks & Deterministic Rollback',
        title: 'Preconditions, Operational Risks & Deterministic Rollback',
        detail: 'Preconditions: Verify MP-BGP Route Reflectors (`ALPHA-SPINE-101/102`), `scope=global` shared contracts, and `FW-ALPHA-HA` IP-SLA tracking before activating Inter-VRF, L3Out, or PBR flows. Operational Risk: Overlapping `EXTEPG` `0.0.0.0/0` prefixes or missing `shared` flags on consumer BD subnets cause asymmetric drops or unintended L3Out traffic bypasses; enabling PBR without symmetric hashing breaks stateful firewall TCP sessions. Rollback: Remove the `fvRsGraphAtt` Service Graph attachment on `vzSubj` to bypass PBR immediately, or restore `EXTEPG` / `fvSubnet` `shared`/`public` flags via APIC snapshot.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Inter-VRF Route Leaking & Global Contract TCAM Rules (Simulated evidence)',
        label: 'Verify Inter-VRF Route Leaking & Global Contract TCAM Rules (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Check leaked routes in both VRF-PROD and VRF-SHARED (Walks #07 and #08)
show ip route 10.90.0.0/24 vrf TEN-PRODUCTION:VRF-PROD
show ip route 10.102.1.0/24 vrf TEN-SHARED:VRF-SHARED
show zoning-rule scope 2818049 | grep 10900`
      },
      {
        title: 'Verify L3Out EXTEPG Classification & Service Graph PBR Redirect State (Simulated evidence)',
        label: 'Verify L3Out EXTEPG Classification & Service Graph PBR Redirect State (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-BL-105 (Node 115): verify BGP prefixes and EXTEPG pcTag 49154 (Walks #09-#10, #12)
show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD
show zoning-rule scope 2818049 | grep 49154

! On ALPHA-LEAF-101 (Node 111): verify PBR redirect group health for FW-ALPHA-HA (Walk #11)
show service redir info`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route` confirms bidirectional route leaking (`10.90.0.0/24` in `VRF-PROD` and `10.102.1.0/24` in `VRF-SHARED`); `Node 115` BGP displays `172.16.0.0/12` (`pcTag 49154`) and `10.101.1.0/24` advertised outbound; `show service redir info` shows `10.10.250.10` (`enabled`).',
    comparisonTable: {
      title: 'Summary Matrix: ACI Packet Walks #07–#12 (Inter-VRF, L3Out, PBR & Border Deny)',
      headers: ['Walk', 'Primary Mechanism', 'Key Route / Prefix Requirement', 'Where Policy Is Enforced'],
      rows: [
        ['`#07` Prod -> Shared DNS', 'Inter-VRF `global` Contract', '`BD-SHARED-DNS-AD` subnet `shared + public`', 'Ingress `VRF-PROD` leaf (`PA=1`, `sclass -> global dclass`)'],
        ['`#08` Shared DNS -> Prod Reply', 'Inter-VRF Return Leak', '`BD-APP-102` subnet MUST have `shared` enabled', 'Egressing `VRF-SHARED` leaf (`10900 -> 16387`)'],
        ['`#09` External WAN -> Web', 'L3Out Ingress (`BL -> Leaf`)', '`EXTEPG-CORP-WAN` `import-security` subnet', 'Border Leaf (`PA=1`) or Compute Leaf (`PA=0` cold)'],
        ['`#10` Web -> External WAN', 'L3Out Egress (`Leaf -> BL`)', '`BD-WEB-101` `public` + BD-to-L3Out + Spine RR', 'Compute Leaf (`PA=1` via imported BGP `dclass`)'],
        ['`#11` Service Graph PBR', 'Contract `redir` MAC Rewrite', 'Symmetric PBR hash + `BD-PBR-SVC` IP-SLA', 'Consumer Leaf -> `FW-ALPHA-HA` -> Provider Leaf'],
        ['`#12` Out-of-Policy Deny', 'Implicit `policyDrop` TCAM', 'Valid LPM route exists; contract missing', 'Ingress/Border Leaf (`PA=1`) or Dest Leaf (`PA=0`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Walk #07 reaches DNS-01 (10.90.0.53) on Node 114 (verified by tcpdump on DNS-01), yet App-01 (10.102.1.21) never receives DNS replies',
        causes: [
          '`BD-APP-102` subnet `10.102.1.1/24` is set to `private` without `Shared between VRFs` enabled.',
          'Because `VRF-SHARED` lacks `10.102.1.0/24` in its RIB (`Walk #08`), `Node 114` drops the DNS reply immediately on LPM miss.'
        ],
        resolution: [
          'Run `show ip route 10.102.1.0/24 vrf TEN-SHARED:VRF-SHARED` on `Node 114` to confirm missing return prefix.',
          'Enable `Shared between VRFs` on `BD-APP-102` subnet `10.102.1.1/24` (or an EPG-level shared subnet) and confirm `CON-SHARED-DNS-AD` has `scope=global`.'
        ]
      },
      {
        symptom: 'PBR traffic in Walk #11 reaches FW-ALPHA-HA on leg 1, then drops immediately after FW-ALPHA-HA forwards the packet back toward ACI',
        causes: [
          'Symmetric PBR or 2-arm vs 1-arm connector configuration mismatch caused the return packet from `FW-ALPHA-HA` to hit the wrong EPG/shadow-EPG or trigger a reverse-PBR loop.',
          'IP-SLA / health tracking on `Node 111` marked `10.10.250.10` `down` intermittently, or `FW-ALPHA-HA` lacked static ARP/route for `00:22:BD:F8:19:FF`.'
        ],
        resolution: [
          'Inspect `show service redir info` and `show endpoint ip 10.10.250.10 detail` on `Node 111` to verify operational status and tracked MAC.',
          'Verify Service Graph device cluster interfaces (`BD-PBR-SVC`) and ensure `Disable IP Data-plane Learning` / symmetric hashing match Cisco’s PBR guidelines.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Verifying Inter-VRF Leaking, L3Out Classification & PBR Redirection',
      objectives: [
        'Trace both halves of Inter-VRF DNS resolution (`Walk #07` and `Walk #08`).',
        'Verify `EXTEPG-CORP-WAN` `pcTag` assignment on `ALPHA-BL-105` and PBR redirect state on `Node 111`.'
      ],
      steps: [
        'Inspect `show ip route` in both `VRF-PROD` and `VRF-SHARED` to confirm bidirectional leaked subnets.',
        'Check `show bgp ipv4 unicast` and `show zoning-rule scope 2818049` on `Node 115` for `pcTag 49154`.',
        'Run `show service redir info` on `Node 111` to validate `FW-ALPHA-HA` redirect target health.'
      ]
    },
    interviewQA: [
      {
        q: 'In Inter-VRF communication (Walks #07 and #08), why must the *consumer* Bridge Domain subnet also be marked `Shared between VRFs`?',
        a: 'B1-B2: Marking only the provider subnet `shared` leaks the provider’s route into the consumer VRF, so outbound traffic arrives, but the provider VRF still lacks a return route back to the consumer subnet. Senior Detail: In EuroForge, `CON-SHARED-DNS-AD` (`scope=global`) leaks `BD-SHARED-DNS-AD` (`10.90.0.0/24`) into `VRF-PROD` only because `10.90.0.1/24` is `shared + public`. If an engineer leaves `BD-APP-102` (`10.102.1.1/24`) strictly `private` without `shared`, `VRF-SHARED` never receives `10.102.1.0/24` and drops DNS replies at `Node 114`. Follow-up: Where should the consumer `shared` subnet be placed? On the consumer BD (or EPG subnet if sharing selectively).',
        difficulty: 'Senior'
      },
      {
        q: 'Why is `0.0.0.0/0` in an L3Out `External EPG` dangerous for `sclass`/`dclass` classification in `VRF-PROD`?',
        a: 'B1-B2: Because `EXTEPG` classifies external traffic by Longest Prefix Match, a broad `0.0.0.0/0` External EPG can accidentally match internal or overlapping routes—or silently assign the wrong `pcTag` to external peers. Senior Detail: On `ALPHA-BL-105` (`Node 115`), `EXTEPG-CORP-WAN` uses `172.16.0.0/12` for security classification (`sclass 49154`). If a second L3Out defines `0.0.0.0/0` with `import-security` and a subnet leaks or lacks a more specific prefix, ACI LPM classification can collapse external zones into a single permissive `pcTag` (or conflict with internal subnets if `0.0.0.0/0` overlaps). Follow-up: What flag controls security classification vs BGP import? `External Subnets for External EPG` (`import-security`) controls `pcTag`, separate from `Export/Import Route Control`.',
        difficulty: 'Expert'
      },
      {
        q: 'How does ACI Service Graph PBR redirect traffic to `FW-ALPHA-HA` without changing any server’s default gateway?',
        a: 'B1-B2: The leaf still routes normally via the Anycast Gateway `00:22:BD:F8:19:FF`, but the contract’s `redir` action rewrites the Layer 2 destination MAC to the firewall’s MAC instead of the destination server’s MAC. Senior Detail: In Walk #11, `Node 113` matches `16386 -> 16387` (`TCP/8443`) to a PBR `zoning-rule`, encapsulates across iVXLAN to `Node 111` where `FW-ALPHA-HA` (`10.10.250.10`) resides, and rewrites the inner destination MAC to `00:50:56:fa:01:10` while keeping destination IP `10.102.1.21`. After stateful inspection, `FW-ALPHA-HA` routes the packet back to `00:22:BD:F8:19:FF` for final delivery to `App-01`. Follow-up: What prevents a forwarding loop on the return leg? Separate connector/PBR zoning rules and symmetric PBR hashing.',
        difficulty: 'Senior'
      },
      {
        q: 'In Walk #09 vs #10 (North-South L3Out), why can an outbound flow from `Web-01` fail at `Node 113` even when `Node 115` (`ALPHA-BL-105`) has full eBGP routes to `WAN-RTR-01`?',
        a: 'B1-B2: Border Leaves learn external eBGP routes locally, but compute leaves like `Node 113` only receive those routes via MP-BGP VPNv4 from the Spine Route Reflectors (`ALPHA-SPINE-101/102`). Senior Detail: If `ALPHA-SPINE-101/102` lack Route Reflector peering (`bgpRRNodePEp`) or `L3OUT-WAN-BGP` lacks `Import Route Control` / `External Subnets` route-import configuration, `172.16.0.0/12` exists on `Node 115` yet never reaches `Node 113`—causing `Node 113` to drop outbound `Web-01` packets on LPM miss before iVXLAN encapsulation. Follow-up: How do you verify RR distribution? Run `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD` on `Node 113`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 },
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp }
    ]
  });

  // =========================================================================
  // 10. aci5d3-ep-walks-13-to-18-discovery-fail
  // =========================================================================
  addTopic(cisco, CAT, SUB_EP, {
    id: 'aci5d3-ep-walks-13-to-18-discovery-fail',
    title: 'ACI Packet Walks #13–#18: Host Discovery, ARP/ND Resolution, Silent-Host Drops & VM Mobility',
    level: 'Expert',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace discovery and mobility packet walks (#13 through #18): Spine Proxy hit vs miss drop, ARP under arpFlood=off, Unknown Unicast flood vs proxy drop, IPv6 NS/NA, vMotion with bounce entries, and GARP-disabled silent migration failure.',
    tags: ['ACI Packet Walk', 'ARP Proxy', 'Glean', 'IPv6 NDP', 'vMotion Bounce', 'Silent Migration'],
    overview: 'When an ACI fabric is healthy and steady-state, packets flow smoothly. Real-world outages strike during **cold host discovery**, **protocol address resolution**, and **live VM mobility**. Walks **#13–#18** dissect every step of those transitions in EuroForge `DC-ALPHA`: Spine Proxy hits vs COOP miss drops (`#13`), ARP Request/Reply suppression when `arpFlood=off` (`#14`), L2 Unknown Unicast flood vs proxy drop on a silent host (`#15`), IPv6 Neighbor Solicitation resolution (`#16`), clean ESXi vMotion creating a `B` bounce entry (`#17`), and the exact mechanics of a **GARP-disabled silent migration failure** (`#18`).',
    keyConcepts: [
      { term: 'Spine COOP Hit vs Miss + L3 Glean Trigger (Walk #13)', detail: 'When `Node 111` sends a routed L3 packet for uncached `10.101.1.12` to the Spine Proxy IPv4 TEP (`10.0.0.33`): on **COOP hit**, `ALPHA-SPINE-101` forwards directly to `Node 114`; on **COOP miss** (host never spoke), the spine drops the packet or triggers an **ARP Glean** across `BD-WEB-101` leaves so `Node 114` discovers `10.101.1.12`.' },
      { term: 'ARP Request/Reply Optimization Under `arpFlood=off` (Walk #14)', detail: 'Under `arpFlood=no`, `Node 113` traps `Web-01`’s ARP Request for `10.101.1.12` and unicasts it via Spine Proxy (`10.0.0.33`) directly to `Node 114`—never flooding `Node 111` or `Node 112`. `Web-02`’s unicast ARP Reply updates `Node 114`, COOP, and `Node 113`.' },
      { term: 'IPv6 Neighbor Solicitation / Advertisement Flow (Walk #16)', detail: 'An IPv6 host sends ICMPv6 NS to `FF02::1:FF00:0012` (`33:33:ff:00:00:12`). With `arpFlood=no`, ACI suppresses solicited-node multicast flood for known `/128` EPs via Spine Proxy, whereas `arpFlood=yes` floods NS via GIPo.' },
      { term: 'VMware vMotion Bounce vs Silent Migration Blackhole (Walks #17 & #18)', detail: 'When `VCENTER-ALPHA-01` vMotions `App-01` from `Node 111` to `Node 114`, ESXi’s RARP/GARP immediately triggers a local learn on `Node 114`, a COOP update, and a `B` bounce entry on `Node 111`. If GARP/RARP is disabled on the vSwitch/VM (`Walk #18`), `Node 114` never learns `App-01`, `Node 111` retains stale local ownership until aging/link-down, and inbound flows blackhole!' }
    ],
    architectureDetails: [
      {
        term: 'ACI Packet Walk #13 — Missing Destination EP With Hardware Proxy (Spine Hit vs Miss Drop)',
        title: 'ACI Packet Walk #13 — Missing Destination EP With Hardware Proxy (Spine Hit vs Miss Drop)',
        detail: [
          '1. **Source EP**: `App-01` (`10.102.1.21`) on `Node 111` `Po10` sending initial L3 TCP SYN to `Web-02` (`10.101.1.12` on `Node 114`, OR cold absent `10.101.1.99`).',
          '2. **Dest EP**: `Web-02` (`10.101.1.12`, unknown on `Node 111`, known in COOP on `Node 114`) vs unlearned `10.101.1.99` (absent in COOP).',
          '3. **Access Encap**: `vlan-1102` on `Node 111` -> `vlan-101` on `Node 114` (if hit).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16387` (`EPG-APP`).',
          '5. **Source EPG/ESG**: `EPG-APP` (`BD-APP-102`, `VRF-PROD` `VNID 2818049`).',
          '6. **Dest Class (`dclass`)**: **Unknown on `Node 111`** (only `/24` BD prefix `10.101.1.0/24` is known, not `/32` `dclass 16386`).',
          '7. **Routing VRF/LPM**: `Node 111` hits `10.101.1.0/24` -> **Spine Proxy IPv4 Anycast TEP (`10.0.0.33`)**.',
          '8. **Policy Zoning Rule**: Bypassed at `Node 111` (`PA=0`) because `dclass` is unknown; deferred to destination leaf!',
          '9. **Forwarding Lookup**: `Node 111` encapsulates to `10.0.0.33` -> `ALPHA-SPINE-101` COOP IPv4 table lookup.',
          '10. **Fabric iVXLAN Encap**: Cross-leaf iVXLAN (`Outer Src: 10.0.16.111`, `Outer Dst: 10.0.0.33`, `VNID: 2818049`, `sclass: 16387`, **`PA=0`**).',
          '11. **Dest Leaf Processing**: **Case Hit (`10.101.1.12`)**: Spine rewrites Outer Dst to `10.0.16.114`; `Node 114` resolves `dclass 16386`, enforces `16387 -> 16386` (`PA=0`), delivers to `Web-02`. **Case Miss (`10.101.1.99`)**: Spine drops original packet (or triggers L3 glean ARP on `BD-WEB-101` leaves).',
          '12. **Egress Classification**: `vlan-101` on `Node 114` `Eth1/5` (Hit) or none (Miss drop).',
          '13. **Return Path**: On Hit, `Web-02` replies directly `10.0.16.114 -> 10.0.16.111` (`PA=1`), teaching `Node 111` `10.101.1.12 -> 10.0.16.114`; on Miss, glean ARP Reply populates `Node 114` and COOP for retry.',
          '14. **Expected Evidence Command**: `show coop internal info repo ep key 2818049 10.101.1.12` on `ALPHA-SPINE-101` + `show policy-map interface control-plane` on `Node 114` (glean stats).',
          '15. **Troubleshooting Decision**: If packet drops on Spine Hit, check `Node 114` `zoning-rule` (`PA=0` enforcement); if Miss drops continuously, verify target host responds to ARP Glean or check CoPP glean drops.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #14 — ARP Request/Reply Under ARP Flooding Off (arpFlood=no)',
        title: 'ACI Packet Walk #14 — ARP Request/Reply Under ARP Flooding Off (arpFlood=no)',
        detail: [
          '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) on `Node 113` `Eth1/5`.',
          '2. **Dest EP**: `Web-02` (`10.101.1.12`, `00:50:56:81:01:12`) on `Node 114` `Eth1/5` (known in COOP).',
          '3. **Access Encap**: `vlan-101` on `Node 113` and `Node 114` (`BD-WEB-101`, `arpFlood=no`).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
          '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101` `VNID 16056421`).',
          '6. **Dest Class (`dclass`)**: Target IP `10.101.1.12` resolved via `Node 113` cache or Spine COOP IPv4 lookup (`dclass 16386`).',
          '7. **Routing VRF/LPM**: Broadcast ARP (`FF:FF:FF:FF:FF:FF`, Target `10.101.1.12`) is intercepted by `Node 113` ARP proxy/suppressed-flood logic instead of flooding GIPo.',
          '8. **Policy Zoning Rule**: Same EPG (`16386 -> 16386`) permit (ARP between different EPGs in same BD still requires ARP/contract permission or BD flood).',
          '9. **Forwarding Lookup**: `Node 113` sends ARP Request as unicast iVXLAN to `10.0.16.114` (if cached) or Spine Proxy IPv4 TEP `10.0.0.33` (NO GIPo flood to `Node 111/112`).',
          '10. **Fabric iVXLAN Encap**: Cross-leaf unicast iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 10.0.0.33` -> rewritten `10.0.16.114`, `BD VNID 16056421`, `sclass 16386`).',
          '11. **Dest Leaf Processing**: `Node 114` decapsulates ARP Request and delivers it **only** out `Eth1/5` (`vlan-101`) toward `Web-02`.',
          '12. **Egress Classification**: `vlan-101` (`EPG-WEB`) on `Node 114` `Eth1/5`.',
          '13. **Return Path**: `Web-02` sends unicast ARP Reply (`00:50:56:81:01:12 -> 00:50:56:81:01:11`), which `Node 114` sends via direct iVXLAN `10.0.16.114 -> 10.0.16.113` (`BD VNID 16056421`), updating `Node 113` remote EP cache.',
          '14. **Expected Evidence Command**: `show ip arp inspection statistics vlan 22` + `show system internal epm counters | grep -i arp` on `Node 113` and `Node 114`.',
          '15. **Troubleshooting Decision**: If `Web-02` was silent/unlearned in COOP, `arpFlood=no` causes the ARP Request to drop at the spine—enable `arpFlood=yes` on that BD if silent hosts must answer L2 ARP.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #15 — Unknown Unicast Flood vs Hardware Proxy Drop on Silent Host',
        title: 'ACI Packet Walk #15 — Unknown Unicast Flood vs Hardware Proxy Drop on Silent Host',
        detail: [
          '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) on `Node 113` `Eth1/5`.',
          '2. **Dest EP**: Silent appliance `00:50:56:81:01:99` (`10.101.1.99`, unlearned in `Node 113` and absent in Spine COOP) on `Node 112` `Eth1/9`.',
          '3. **Access Encap**: `vlan-101` on `Node 113` -> `vlan-101` on `Node 112` (`BD-WEB-101` vs test `BD-ERP-104`).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386`.',
          '5. **Source EPG/ESG**: `EPG-WEB` (`BD VNID 16056421`).',
          '6. **Dest Class (`dclass`)**: Unknown (`00:50:56:81:01:99` absent everywhere).',
          '7. **Routing VRF/LPM**: Bypassed (L2 unicast frame `dst MAC = 00:50:56:81:01:99`).',
          '8. **Policy Zoning Rule**: Intra-EPG permit (note: if inter-EPG, `PA=0` would defer to egress leaf).',
          '9. **Forwarding Lookup**: Under **`unkMacUcastAct=proxy`**, `Node 113` sends to Spine Proxy MAC TEP (`10.0.0.32`). Under **`unkMacUcastAct=flood`**, `Node 113` replicates to BD GIPo (`225.1.101.1`).',
          '10. **Fabric iVXLAN Encap**: Cross-leaf iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 10.0.0.32` [`proxy` -> spine drops!] vs `225.1.101.1` [`flood` -> multicast to all BD leaves], `VNID: 16056421`).',
          '11. **Dest Leaf Processing**: In `proxy` mode, **never reaches `Node 112`** (dropped at `ALPHA-SPINE-101`). In `flood` mode, `Node 112` decapsulates GIPo and floods out BD ports (`Eth1/9`).',
          '12. **Egress Classification**: `vlan-101` (`EPG-WEB`) only in `flood` mode.',
          '13. **Return Path**: Once the silent host replies under `flood` mode, `Node 112` learns `00:50:56:81:01:99`, publishes to COOP, and future flows switch to direct unicast `10.0.16.113 <-> 10.0.16.112`.',
          '14. **Expected Evidence Command**: `moquery -c fvBD` (`unkMacUcastAct`) + `show coop internal info repo ep key 16056421 0050.5681.0199` on `ALPHA-SPINE-101`.',
          '15. **Troubleshooting Decision**: Silent L2 receivers behind `unkMacUcastAct=proxy` drop 100% of inbound L2 traffic at the spine; switch that specific BD to `unkMacUcastAct=flood` or add a static MAC binding.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #16 — IPv6 Neighbor Solicitation (NS) & Advertisement (NA) Resolution',
        title: 'ACI Packet Walk #16 — IPv6 Neighbor Solicitation (NS) & Advertisement (NA) Resolution',
        detail: [
          '1. **Source EP**: `Web-01` (`2001:db8:101::11/64`, `00:50:56:81:01:11`) on `Node 113` `Eth1/5`.',
          '2. **Dest EP**: `Web-02` (`2001:db8:101::12/64`, `00:50:56:81:01:12`) on `Node 114` `Eth1/5`.',
          '3. **Access Encap**: `vlan-101` on `Node 113` and `Node 114` (`BD-WEB-101` dual-stack).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
          '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101` `VNID 16056421`).',
          '6. **Dest Class (`dclass`)**: `dclass 16386` via `/128` COOP IPv6 lookup (or unknown on cold miss).',
          '7. **Routing VRF/LPM**: ICMPv6 Neighbor Solicitation targets solicited-node multicast `FF02::1:FF00:12` (`33:33:ff:00:00:12`); `Node 113` traps ND under `arpFlood=no`.',
          '8. **Policy Zoning Rule**: Intra-EPG permit (`16386 -> 16386`).',
          '9. **Forwarding Lookup**: Under `arpFlood=no` (`unicastRoute=yes`), `Node 113` sends NS via Spine IPv6 Proxy TEP (`COOP` `/128` hit) -> `Node 114` (or floods BD GIPo `225.1.101.1` if `arpFlood=yes`).',
          '10. **Fabric iVXLAN Encap**: Cross-leaf iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: Spine Proxy IPv6 TEP` or `225.1.101.1`, `VNID: 16056421`, `sclass: 16386`).',
          '11. **Dest Leaf Processing**: `Node 114` decapsulates NS and delivers to `Web-02` on `Eth1/5` `vlan-101`.',
          '12. **Egress Classification**: `vlan-101` (`EPG-WEB`).',
          '13. **Return Path**: `Web-02` transmits unicast Neighbor Advertisement (`NA`, `2001:db8:101::12 -> 2001:db8:101::11`), updating `Node 114` `/128` EP, COOP, and `Node 113` remote cache via direct iVXLAN `10.0.16.114 -> 10.0.16.113`.',
          '14. **Expected Evidence Command**: `show endpoint vrf TEN-PRODUCTION:VRF-PROD detail` (filtering `2001:db8:101::12`) + `show ipv6 neighbors vrf TEN-PRODUCTION:VRF-PROD` on `Node 113`/`114`.',
          '15. **Troubleshooting Decision**: If IPv6 ND fails while IPv4 works, verify `BD-WEB-101` has an IPv6 `fvSubnet` configured (`limitIpLearnToIpSubnet` blocks `/128` learning otherwise!) and check `arpFlood` for silent IPv6 hosts.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #17 — Endpoint Move (VMware vMotion With GARP & Bounce Entry)',
        title: 'ACI Packet Walk #17 — Endpoint Move (VMware vMotion With GARP & Bounce Entry)',
        detail: [
          '1. **Source EP**: Peer `Web-01` (`10.101.1.11`, `Node 113`) sending to migrating `App-01` (`10.102.1.21`, `00:50:56:81:02:21`).',
          '2. **Dest EP**: `App-01` moving from `Node 111` `Po10` -> `Node 114` `Eth1/20` (`VCENTER-ALPHA-01` vMotion).',
          '3. **Access Encap**: `vlan-1102` (`EPG-APP`, VMM dynamic pool `VP-VMM-DYN`) deployed on both `Node 111` and `Node 114`.',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`) on `Node 113`; `App-01` GARP on `Node 114` classifies as `sclass 16387`.',
          '5. **Source EPG/ESG**: `EPG-WEB` (`Node 113`) -> `EPG-APP` (`Node 114`).',
          '6. **Dest Class (`dclass`)**: `Node 113` still caches `10.102.1.21 -> dclass 16387` with **stale PTEP `10.0.16.111`** during the migration window!',
          '7. **Routing VRF/LPM**: `Node 113` routes in `VRF-PROD` (`2818049`), sending in-flight packets to old TEP `10.0.16.111`.',
          '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`, `TCP/8443`, `PA=1` on `Node 113`).',
          '9. **Forwarding Lookup**: On vMotion cutover, ESXi sends RARP/GARP on `Node 114` -> `Node 114` learns `App-01` locally -> COOP updates `ALPHA-SPINE-101/102` -> **`Node 111` converts `App-01` to a Bounce Entry (`B` flag -> `10.0.16.114`)**.',
          '10. **Fabric iVXLAN Encap**: In-flight packet: `10.0.16.113 -> 10.0.16.111` (`VNID 2818049`, `PA=1`). `Node 111` hits `B` entry and **re-encapsulates (bounces)** `10.0.16.111 -> 10.0.16.114`!',
          '11. **Dest Leaf Processing**: `Node 114` decapsulates bounced iVXLAN and delivers to `App-01` on `Eth1/20` `vlan-1102`.',
          '12. **Egress Classification**: `vlan-1102` (`EPG-APP`) on `Node 114`.',
          '13. **Return Path**: `App-01` replies from `Node 114` (`Outer Src: 10.0.16.114 -> 10.0.16.113`); `Node 113` immediately updates its remote cache from `10.0.16.111` to `10.0.16.114` (bounce no longer needed!).',
          '14. **Expected Evidence Command**: `show endpoint ip 10.102.1.21 detail` on `Node 111` (`B` flag -> `10.0.16.114`), `Node 114` (`L` flag), and `ALPHA-SPINE-101` (`COOP` -> `10.0.16.114`).',
          '15. **Troubleshooting Decision**: If packet loss exceeds 1–2 frames during vMotion, inspect `Node 111` for missing `B` entry or verify `VMM` dynamic VLAN `1102` was pre-provisioned (`Immediate` / `Pre-Provision`) on `Node 114`.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #18 — GARP-Disabled Silent Migration Failure (Post-Move Blackhole)',
        title: 'ACI Packet Walk #18 — GARP-Disabled Silent Migration Failure (Post-Move Blackhole)',
        detail: [
          '1. **Source EP**: `Web-01` (`10.101.1.11`, `Node 113`) sending packets to migrated silent VM `App-01` (`10.102.1.21`).',
          '2. **Dest EP**: `App-01` moved silently from `Node 111` `Eth1/20` to `Node 114` `Eth1/20` with **RARP/GARP suppressed** and no outbound traffic from `App-01`.',
          '3. **Access Encap**: `vlan-1102` on `Node 111` (old) and `Node 114` (new).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`) on `Node 113`; `Node 114` has **zero ingress classification** for `App-01` because `App-01` emitted no frames!',
          '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VRF-PROD`).',
          '6. **Dest Class (`dclass`)**: `Node 113` still caches `10.102.1.21 -> dclass 16387` at **stale `10.0.16.111`**, and COOP also still points to `10.0.16.111`!',
          '7. **Routing VRF/LPM**: `Node 113` routes to `10.0.16.111` (`Node 111`), because neither `Node 111` nor `Node 114` reported a move.',
          '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` permits `16386 -> 16387` (`PA=1`) on `Node 113`—contract is valid, yet traffic still fails!',
          '9. **Forwarding Lookup**: `Node 111` still holds `App-01` as a **stale Local (`L`) entry** on `Eth1/20` (unless `Eth1/20` link went down; on an ESXi trunk port, `Eth1/20` stays UP for other VMs!).',
          '10. **Fabric iVXLAN Encap**: `10.0.16.113 -> 10.0.16.111` (`VNID 2818049`, `PA=1`).',
          '11. **Dest Leaf Processing**: `Node 111` transmits `App-01` frames out its old port `Eth1/20` into the hypervisor where `App-01` no longer exists -> **silent blackhole until 75% retention probe (`675s`) fails and ages out `App-01` at `900s`**!',
          '12. **Egress Classification**: `vlan-1102` on wrong leaf `Node 111`.',
          '13. **Return Path**: None (`App-01` never receives the packets, so it never replies from `Node 114`).',
          '14. **Expected Evidence Command**: `show endpoint ip 10.102.1.21 detail` shows **`L` on `Node 111`** and **absent on `Node 114`**, while `show coop internal info repo ep` on `ALPHA-SPINE-101` still shows `10.0.16.111`!',
          '15. **Troubleshooting Decision**: Enable **Notify Switches** / GARP/RARP on VMware DVS (`VCENTER-ALPHA-01`), or trigger an ARP/ping from `App-01` (or clear `10.102.1.21` on `Node 111` to force L3 gleaning across `BD-APP-102`).'
        ].join('\n')
      },
      {
        term: 'Preconditions, Operational Risks & Deterministic Rollback',
        title: 'Preconditions, Operational Risks & Deterministic Rollback',
        detail: 'Preconditions: Validate VMware DVS `Notify Switches = Yes` (`VCENTER-ALPHA-01`), `BD` IPv4/IPv6 subnets, and `Immediate` / `Pre-Provision` resolution immediacy on VMM port groups before live vMotion. Operational Risk: Disabling `Notify Switches` or migrating silent appliances across trunked ports causes up to 15 minutes (`900s` local aging) of blackholing; similarly, enabling `arpFlood=no` on L2-only BDs breaks initial discovery. Rollback: Immediately purge the stale local EP on the old leaf (`clear system internal epm endpoint key vrf TEN-PRODUCTION:VRF-PROD ip <ip>`) to force Spine/Leaf ARP gleaning, or re-enable `arpFlood=yes` / `unkMacUcastAct=flood` on the affected BD.'
      }
    ],
    cliConfigs: [
      {
        title: 'Trace COOP Hit/Miss, ARP Suppression, and vMotion Bounce State (Simulated evidence)',
        label: 'Trace COOP Hit/Miss, ARP Suppression, and vMotion Bounce State (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-SPINE-101: inspect COOP entry before and after host move
show coop internal info repo ep key 2818049 10.102.1.21

! On old leaf (Node 111) vs new leaf (Node 114): verify Bounce (B) vs Local (L)
show endpoint vrf TEN-PRODUCTION:VRF-PROD ip 10.102.1.21 detail
show system internal epm event-history endpoint | grep -A 4 0050.5681.0221`
      },
      {
        title: 'Recover From GARP-Disabled Silent Migration Stale EP on Old Leaf (Simulated evidence)',
        label: 'Recover From GARP-Disabled Silent Migration Stale EP on Old Leaf (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Purge stale local entry on Node 111 and trigger L3 glean discovery across BD-APP-102
clear system internal epm endpoint key vrf TEN-PRODUCTION:VRF-PROD ip 10.102.1.21
iping -V TEN-PRODUCTION:VRF-PROD 10.102.1.21 -c 3`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): During healthy vMotion (`Walk #17`), `Node 111` displays `B` (`bounce -> 10.0.16.114`) while `Node 114` and COOP point to `10.0.16.114`. In a silent migration (`Walk #18`), `Node 111` still displays `L`; clearing the stale local EP + `iping` triggers an ARP glean that re-learns `10.102.1.21` on `Node 114`.',
    comparisonTable: {
      title: 'Summary Matrix: ACI Packet Walks #13–#18 (Discovery, ND & Mobility)',
      headers: ['Walk', 'Trigger Event', 'Fabric Path / Mechanism', 'Failure Signature if Misconfigured'],
      rows: [
        ['`#13` Spine Proxy Hit vs Miss', 'Cold L3 packet (`dclass` unknown)', 'Spine IPv4 Proxy `10.0.0.33` (`PA=0`)', 'Hit: dest leaf policy drop; Miss: silent host drop / glean'],
        ['`#14` ARP w/ `arpFlood=off`', 'Broadcast ARP Request', 'Leaf trap -> Spine Proxy unicast to target leaf', 'ARP to silent/unlearned IP drops at Spine'],
        ['`#15` Unk Unicast `proxy` vs `flood`', 'Unknown L2 destination MAC', 'Spine Proxy MAC `10.0.0.32` vs GIPo `225.1.101.1`', 'Silent L2 MAC drops at Spine under `proxy`'],
        ['`#16` IPv6 Neighbor Solicitation', 'ICMPv6 NS (`FF02::1:FFxx:xxxx`)', 'ND Proxy/COOP `/128` vs GIPo `arpFlood=yes`', 'Missing IPv6 BD subnet blocks `/128` learning'],
        ['`#17` Clean vMotion w/ Bounce', 'ESXi RARP/GARP on new leaf', 'COOP update + `B` bounce entry on old leaf', '1-2 frame drop if VMM dynamic VLAN not pre-deployed'],
        ['`#18` Silent Migration (No GARP)', 'VM moves without RARP/GARP', 'Old leaf keeps `L` entry; new leaf learns nothing', 'Blackhole up to `900s` until 75% retention probe fails']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A VM loses network connectivity for 10–15 minutes every time it vMotions between ESXi hosts on Node 111 and Node 114, then recovers spontaneously',
        causes: [
          'VMware DVS `Notify Switches` is disabled (or guest OS ignores RARP/GARP), preventing `Node 114` from learning the VM on cutover (`Walk #18`).',
          'Traffic keeps forwarding to `Node 111` until `Node 111`’s 75% retention probes (`675s`–`900s`) time out and purge the stale `L` entry, triggering a glean on `Node 114`.'
        ],
        resolution: [
          'Check `show endpoint ip <vm-ip> detail` immediately post-vMotion to confirm it is still stuck as `L` on `Node 111`.',
          'Enable `Notify Switches = Yes` on the VMware Distributed Port Group (`VCENTER-ALPHA-01`) and set VMM Resolution Immediacy to `Pre-Provision` / `Immediate`.'
        ]
      },
      {
        symptom: 'New VMs booted in dual-stack BD-WEB-101 learn IPv4 addresses immediately, but IPv6 Neighbor Discovery never learns `/128` endpoints',
        causes: [
          '`BD-WEB-101` lacks an IPv6 `fvSubnet` (`2001:db8:101::1/64`) while `limitIpLearnToIpSubnet=yes` is enabled.',
          'Without the BD IPv6 subnet, `Node 113` discards IPv6 ND/data-plane learning and has no IPv6 Anycast Gateway for ND gleaning.'
        ],
        resolution: [
          'Query `moquery -c fvSubnet -f \'fv.Subnet.dn*"BD-WEB-101"\'` to confirm IPv6 subnet presence.',
          'Add the IPv6 BD gateway subnet (`2001:db8:101::1/64`) to `BD-WEB-101` and verify `show endpoint detail` populates `/128` entries.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Reproducing and Resolving Discovery & Silent Migration Failures',
      objectives: [
        'Differentiate `Walk #17` (bounce-assisted vMotion) from `Walk #18` (GARP-disabled blackhole).',
        'Practice recovering a silent migration via EPM purge + `iping` glean.'
      ],
      steps: [
        'Trace `show endpoint` flags (`L` vs `B`) across `Node 111` and `Node 114` during a simulated move.',
        'Verify `BD-WEB-101` IPv6 subnet configuration and `arpFlood` impact on NS/NA resolution.',
        'Simulate a stale local EP on `Node 111` and clear it cleanly with `clear system internal epm endpoint`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does a GARP-disabled VM vMotion across trunked ESXi ports cause a much longer outage in ACI than on a physical single-server port move?',
        a: 'B1-B2: A physical cable unplug brings the leaf port down and immediately flushes the old leaf’s local endpoints, whereas an ESXi trunk port stays physically UP for other VMs, so the old leaf keeps the stale local entry until retention expires. Senior Detail: In Walk #18, `Node 111` `Eth1/20` carries dozens of VMs in `VMM-DOM-VMWARE`, so moving one silent VM to `Node 114` causes zero link flap. Without a RARP/GARP from ESXi, `Node 114` learns nothing, COOP keeps pointing to `10.0.16.111`, and `Node 111` continues forwarding packets into the empty `Eth1/20` port until the 75% retention probes (`675s`–`900s`) fail! Follow-up: How do you prevent this in VMware? Keep `Notify Switches = Yes` on DVS port groups.',
        difficulty: 'Expert'
      },
      {
        q: 'In Walk #13 (cold Spine Proxy path), if `Node 111` cannot find `dclass` for `10.101.1.12`, why is there no security hole?',
        a: 'B1-B2: Because `Node 111` sets `Policy Applied = 0` and includes `sclass 16387` in the iVXLAN header, forcing `Node 114` to look up `dclass` and enforce the contract before delivering the packet. Senior Detail: Even though the ingress leaf skips TCAM evaluation when `dclass` is unknown, `Node 114` owns `10.101.1.12` locally (`dclass 16386`) and must evaluate `zoning-rule scope 2818049` (`16387 -> 16386`) upon seeing `PA=0`. Only once `10.101.1.12` replies does `Node 111` cache `dclass 16386` and flip to `PA=1` ingress enforcement. Follow-up: What if `Node 114` also lacks `10.101.1.12`? The Spine Proxy COOP lookup already missed and dropped/gleaned before reaching `Node 114`.',
        difficulty: 'Senior'
      },
      {
        q: 'What happens to an ARP Request in ACI when `ARP Flooding` is Off (`arpFlood=no`), and when does it fail?',
        a: 'B1-B2: The ingress leaf traps the ARP Request and unicasts it via the Spine Proxy to the exact leaf owning the target IP, failing only when the target IP is completely absent from COOP. Senior Detail: In Walk #14, `Web-01`’s ARP for `10.101.1.12` never floods to `Node 111` or `Node 112`—`Node 113` sends it via Spine Proxy IPv4 TEP (`10.0.0.33`) straight to `Node 114`. However, if `10.101.1.99` is a silent device absent from COOP and `unkMacUcastAct=proxy`, the Spine Proxy drops the L2 ARP Request silently instead of flooding it. Follow-up: Why does an L3 ping from the Anycast Gateway still wake up `10.101.1.99`? Because an L3 miss triggers an ARP Glean broadcast over GIPo.',
        difficulty: 'Senior'
      },
      {
        q: 'Why does Walk #15 (`unkMacUcastAct=proxy` vs `flood`) require caution before switching a high-churn VMware BD to `flood`?',
        a: 'B1-B2: Setting `unkMacUcastAct=flood` broadcasts every unknown L2 unicast frame across all leaves hosting the Bridge Domain, consuming leaf bandwidth and exposing all BD ports to unlearned traffic. Senior Detail: In EuroForge `DC-ALPHA`, `BD-APP-102` runs dynamic VMM workloads under `VCENTER-ALPHA-01` with `unkMacUcastAct=proxy` so spine COOP lookup drops invalid/aged MACs cleanly rather than flooding GIPo `225.1.102.1` fabric-wide. Only switch a BD to `flood` when silent L2 appliances or NLB Unicast require it, and always pair it with `Storm Control`. Follow-up: Does `unkMacUcastAct=flood` bypass inter-EPG contracts? No, `zoning-rule` still applies when `sclass != dclass`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp },
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 }
    ]
  });

  // =========================================================================
  // 11. aci5d3-ep-walks-19-to-24-broken-flows
  // =========================================================================
  addTopic(cisco, CAT, SUB_EP, {
    id: 'aci5d3-ep-walks-19-to-24-broken-flows',
    title: 'ACI Packet Walks #19–#24: Broken Flows (Stale EP, Bounce Timeout, Rogue Freeze, Duplicate IP, Missing Return & PolicyDrop)',
    level: 'Expert',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose six production ACI failure walks (#19 through #24) across all 15 forwarding dimensions: stale local IP after migration, stale remote cache after bounce expiry, rogue EP freeze, duplicate IP `10.102.1.50` flapping, missing return route, and contract `policyDrop`.',
    tags: ['ACI Packet Walk', 'Broken Flows', 'Stale Endpoint', 'Rogue Quarantine', 'Duplicate IP', 'policyDrop'],
    overview: 'Most Tier-3 ACI escalations occur when "links are up and pings partially work" because one specific plane—local EPM, remote PTEP cache, COOP bounce state, rogue quarantine, VRF return routing, or `zoning-rule` TCAM—breaks the end-to-end packet pipeline. Walks **#19–#24** dissect six classic broken flows in EuroForge `DC-ALPHA`, pinpointing the **exact ASIC/leaf step where the packet dies** and the **exact evidence command** that separates lookalike symptoms.',
    keyConcepts: [
      { term: 'Stale Local IP vs Stale Remote Leaf Cache (`Walks #19 & #20`)', detail: 'In Walk `#19`, an endpoint moves or changes IP without deleting its old local `/32` on `Node 111` (often with `ipAgingPol` disabled), hijacking local traffic on `Node 111` to the old MAC/port. In Walk `#20`, `Node 113` holds a stale remote PTEP (`10.0.16.111`) after `Node 111`’s `630s` Bounce Entry (`B`) expires (`remoteEpAgeIntvl` misaligned or unidirectional UDP flow), causing `Node 111` to drop bounced packets.' },
      { term: 'Rogue Endpoint Quarantine (`Walk #21`) & Duplicate IP `10.102.1.50` (`Walk #22`)', detail: 'In Walk `#22`, two servers actively own `10.102.1.50` on `Node 111` and `Node 114`, flipping COOP back and forth so connections reset mid-flow. Once `rogueEpContPol` triggers (`Walk #21`), ACI freezes `10.102.1.50` (`rogue` flag) on the quarantined location for `1800s`, blocking all subsequent move updates even after the rogue server is fixed until cleared.' },
      { term: 'Asymmetric Missing Return Route (`Walk #23`)', detail: 'Forward packets from `10.101.1.11` (`Node 113`) reach `172.16.10.50` (`Node 115` -> `WAN-RTR-01`), or `App-01` reaches `DNS-01`, yet the return path drops because `BD-WEB-101` lacks `public` + L3Out association (or `shared` flag in Inter-VRF).' },
      { term: 'Healthy Learning + Routing, Blocked by `policyDrop` (`Walk #24`)', detail: 'Both `App-01` (`10.102.1.21`) and `DB-01` (`10.103.1.41`) are cleanly learned in EPM and COOP and routed in `VRF-PROD`, yet `Node 111` (or `Node 114`) drops every packet with `policyDrop` because `CON-APP-TO-DB` omits the requested port or `VRF-PROD` enforcement lacks a consumer/provider match.' }
    ],
    architectureDetails: [
      {
        term: 'ACI Packet Walk #19 — Stale Local IP After Migration Without Delete (IP Reassignment / Sticky IP)',
        title: 'ACI Packet Walk #19 — Stale Local IP After Migration Without Delete (IP Reassignment / Sticky IP)',
        detail: [
          '1. **Source EP**: `Web-01` (`10.101.1.11`) on `Node 111` `Eth1/5` (same leaf as the old VM port!) sending to `10.102.1.25` (an IP reassigned to a new VM on `Node 114`, while old VM MAC on `Node 111` still stayed alive with another IP!).',
          '2. **Dest EP**: New VM (`10.102.1.25`, `00:50:56:81:02:95`) on `Node 114`, while stale local `/32` `10.102.1.25` lingers on `Node 111` `Po10` attached to old MAC `00:50:56:81:02:25` (`ipAgingPol` OFF!).',
          '3. **Access Encap**: `vlan-101` (`Node 111`) -> stale `vlan-1102` (`Node 111`) vs true `vlan-1102` (`Node 114`).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`) on `Node 111`.',
          '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VRF-PROD`).',
          '6. **Dest Class (`dclass`)**: `Node 111` hits its **stale local `/32` `10.102.1.25`** -> `dclass 16387` (`EPG-APP`) on `Po10`!',
          '7. **Routing VRF/LPM**: `VRF-PROD` LPM prefers local `/32` on `Node 111` over remote COOP or `Node 114`!',
          '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`) permits traffic locally on `Node 111`.',
          '9. **Forwarding Lookup**: `Node 111` forwards locally out `Po10` to old MAC `00:50:56:81:02:25` (wrong VM, which drops the packet!).',
          '10. **Fabric iVXLAN Encap**: **Bypassed** — because `Node 111` falsely believes `10.102.1.25` is local, the packet never enters iVXLAN or crosses a Spine!',
          '11. **Dest Leaf Processing**: True destination `Node 114` never receives the packet from `Node 111`!',
          '12. **Egress Classification**: Wrongly sent out `Node 111` `Po10` `vlan-1102`.',
          '13. **Return Path**: None (old VM ignores IP `10.102.1.25`; new VM on `Node 114` never sees SYN).',
          '14. **Expected Evidence Command**: `show endpoint vrf TEN-PRODUCTION:VRF-PROD ip 10.102.1.25 detail` on `Node 111` (shows stale `L` on `00:50:56:81:02:25`) vs `Node 114` (shows `L` on `00:50:56:81:02:95`).',
          '15. **Troubleshooting Decision**: Enable **`IP Aging` (`ipAgingPol`)** fabric-wide so orphaned secondary IPs expire independently of active MACs, and clear stale `10.102.1.25` on `Node 111`.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #20 — Stale Remote Leaf Cache / Bounce Timeout (630s Expiry)',
        title: 'ACI Packet Walk #20 — Stale Remote Leaf Cache / Bounce Timeout (630s Expiry)',
        detail: [
          '1. **Source EP**: Unidirectional UDP sender `Web-01` (`10.101.1.11`, `Node 113`) streaming continuously to `App-01` (`10.102.1.21`).',
          '2. **Dest EP**: `App-01` moved earlier from `Node 111` to `Node 114`, and `Node 111`’s `630s` **Bounce Entry (`B`) has just expired** while `Node 113`’s remote cache stayed refreshed or mismatched!',
          '3. **Access Encap**: `vlan-101` (`Node 113`) -> expected `vlan-1102` (`Node 114`).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`) on `Node 113`.',
          '5. **Source EPG/ESG**: `EPG-WEB` (`VRF-PROD`).',
          '6. **Dest Class (`dclass`)**: `Node 113` still caches `10.102.1.21 -> dclass 16387` with **stale PTEP `10.0.16.111`** (because `App-01` sent zero return packets after moving to `Node 114`!).',
          '7. **Routing VRF/LPM**: `Node 113` hits remote `/32` `10.102.1.21 -> 10.0.16.111`.',
          '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`, `PA=1`) passes on `Node 113`.',
          '9. **Forwarding Lookup**: `Node 113` encapsulates directly to old TEP `10.0.16.111` (`Node 111`).',
          '10. **Fabric iVXLAN Encap**: Cross-leaf iVXLAN (`10.0.16.113 -> 10.0.16.111`, `VNID 2818049`, `sclass 16386`, `PA=1`).',
          '11. **Dest Leaf Processing**: `Node 111` decapsulates, checks local EP table—**`B` bounce entry expired at `630s`**! `Node 111` has no local or bounce entry and **drops the packet** (`unknown local EP`)!',
          '12. **Egress Classification**: Dropped on `Node 111` before any front-panel port.',
          '13. **Return Path**: None until `Node 113`’s `300s` `remoteEpAgeIntvl` expires (falling back to Spine Proxy -> `10.0.16.114`) or `App-01` emits traffic from `Node 114`.',
          '14. **Expected Evidence Command**: `show endpoint ip 10.102.1.21 detail` on `Node 113` (shows PTEP `10.0.16.111`) vs `Node 111` (absent) vs `ALPHA-SPINE-101` (`10.0.16.114`).',
          '15. **Troubleshooting Decision**: Ensure `remoteEpAgeIntvl` (`300s`) remains strictly **lower** than `bounceAgeIntvl` (`630s`), and clear the stale remote entry on `Node 113` (`clear system internal epm endpoint ...`).'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #21 — Rogue Endpoint Quarantine (Frozen MAC/IP)',
        title: 'ACI Packet Walk #21 — Rogue Endpoint Quarantine (Frozen MAC/IP)',
        detail: [
          '1. **Source EP**: `Web-01` (`10.101.1.11`, `Node 113`) reaching `10.102.1.50` (legitimate server now moved/stabilized on `Node 114`, after earlier flapping).',
          '2. **Dest EP**: `10.102.1.50` quarantined by `rogueEpContPol` (`rogue` flag active on `Node 111` / COOP!).',
          '3. **Access Encap**: `vlan-101` (`Node 113`) -> frozen `vlan-1102` (`Node 111`) vs active `Node 114`.',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`) on `Node 113`.',
          '5. **Source EPG/ESG**: `EPG-WEB` (`VRF-PROD`).',
          '6. **Dest Class (`dclass`)**: `dclass 16387` (`EPG-APP`).',
          '7. **Routing VRF/LPM**: `Node 113` routes to Spine Proxy IPv4 TEP `10.0.0.33` (or frozen TEP `10.0.16.111`).',
          '8. **Policy Zoning Rule**: `16386 -> 16387` contract permits traffic—security policy is NOT the blocker!',
          '9. **Forwarding Lookup**: Because `10.102.1.50` is **frozen (`rogue` state)**, `Node 114`’s EPM ignores new learning/COOP updates for `10.102.1.50` during the `1800s` hold timer, while COOP/old leaf drops or pins traffic to the quarantined location.',
          '10. **Fabric iVXLAN Encap**: Cross-leaf iVXLAN (`10.0.16.113 -> 10.0.0.33` or `10.0.16.111`, `VNID 2818049`, `sclass 16386`).',
          '11. **Dest Leaf Processing**: Quarantined leaf drops frames or sends to dead/rogue port; `Node 114` refuses to re-learn `10.102.1.50` until rogue timer expires or is manually cleared.',
          '12. **Egress Classification**: Not delivered to healthy server on `Node 114`.',
          '13. **Return Path**: Broken—traffic from the healthy server on `Node 114` cannot update EPM/COOP while quarantined.',
          '14. **Expected Evidence Command**: `show system internal epm endpoint ip 10.102.1.50` (displays **`rogue`** flag) + `moquery -c faultInst -f \'fault.Inst.code=="F3482"\'`.',
          '15. **Troubleshooting Decision**: Resolve the underlying duplicate IP/loop first, then **clear the rogue endpoint quarantine** on APIC (`Clear Rogue Endpoint`) so `Node 114` resumes normal learning.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #22 — Duplicate IP Active on Two Leaves (10.102.1.50 Flapping)',
        title: 'ACI Packet Walk #22 — Duplicate IP Active on Two Leaves (10.102.1.50 Flapping)',
        detail: [
          '1. **Source EP**: `Web-01` (`10.101.1.11`, `Node 113`) establishing `TCP/8443` to `10.102.1.50`.',
          '2. **Dest EP**: **Two active hosts** claiming `10.102.1.50`: Server-A (`00:50:56:81:02:50`, `Node 111`) and Server-B (`00:50:56:81:02:51`, `Node 114`).',
          '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-1102` (`Node 111` & `Node 114`).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
          '5. **Source EPG/ESG**: `EPG-WEB` (`VRF-PROD`).',
          '6. **Dest Class (`dclass`)**: `dclass 16387` (`EPG-APP`), but destination PTEP alternates continuously between `10.0.16.111` and `10.0.16.114`!',
          '7. **Routing VRF/LPM**: `Node 113` `/32` host entry `10.102.1.50` overwrites its next-hop TEP every time either Server-A or Server-B sends a packet/ARP.',
          '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`, `TCP/8443`, `PA=1`) permits both flows.',
          '9. **Forwarding Lookup**: `TCP SYN` goes to `10.0.16.111` (Server-A creates half-open socket), then a broadcast/keepalive from Server-B flips COOP & `Node 113` to `10.0.16.114`, so `TCP ACK` lands on Server-B -> **TCP RST!**',
          '10. **Fabric iVXLAN Encap**: Cross-leaf iVXLAN oscillates `10.0.16.113 -> 10.0.16.111` vs `10.0.16.113 -> 10.0.16.114` (`VNID 2818049`, `sclass 16386`).',
          '11. **Dest Leaf Processing**: Whichever leaf currently owns `10.102.1.50` delivers to its local server; mid-session flips cause immediate TCP resets.',
          '12. **Egress Classification**: `vlan-1102` on `Node 111` or `Node 114`.',
          '13. **Return Path**: Both Server-A and Server-B send return packets, continuously poisoning COOP and `Node 113`’s remote cache.',
          '14. **Expected Evidence Command**: `show system internal epm event-history endpoint | grep -A 5 10.102.1.50` on `Node 111`/`114` + `show coop internal info repo ep key 2818049 10.102.1.50` on `ALPHA-SPINE-101`.',
          '15. **Troubleshooting Decision**: Compare the two oscillating MAC addresses (`00:50:56:81:02:50` vs `00:50:56:81:02:51`) in EPM history, shut or re-IP the misconfigured VM, and verify move count stops.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #23 — Missing Return Route to Client Subnet (Asymmetric L3Out / Inter-VRF Drop)',
        title: 'ACI Packet Walk #23 — Missing Return Route to Client Subnet (Asymmetric L3Out / Inter-VRF Drop)',
        detail: [
          '1. **Source EP**: Corporate Client `172.16.10.50` (`EXTEPG-CORP-WAN` via `Node 115`) -> `ERP-01` (`10.104.1.41`, `Node 114`).',
          '2. **Dest EP**: `ERP-01` (`10.104.1.41`, `00:50:56:81:04:41`, `Node 114` `Eth1/8`) where `BD-ERP-104` is accidentally set to **`private`** instead of `public` (or missing BD-to-L3Out association, or missing BGP route to `172.16.10.50` on `Node 114`).',
          '3. **Access Encap**: `vlan-3901` (`Node 115`) -> `vlan-104` (`Node 114`).',
          '4. **Ingress Classification (`sclass`)**: Forward leg: `sclass 49154` (`EXTEPG-CORP-WAN`) at `Node 115`; Return leg: `sclass 16389` (`EPG-ERP-MFG`) at `Node 114`.',
          '5. **Source EPG/ESG**: `EXTEPG-CORP-WAN` (forward) / `EPG-ERP-MFG` (return).',
          '6. **Dest Class (`dclass`)**: Forward leg resolves `dclass 16389` (`10.104.1.41`); Return leg on `Node 114` **cannot resolve `172.16.10.50`** if `172.16.0.0/12` is absent from `VRF-PROD` RIB!',
          '7. **Routing VRF/LPM**: Forward leg succeeds (`Node 115 -> Node 114`). Return leg on `Node 114` hits **LPM miss** (or `WAN-RTR-01` lacks `10.104.1.0/24` because `BD-ERP-104` wasn’t `public` + linked to `L3OUT-WAN-BGP`)!',
          '8. **Policy Zoning Rule**: Contract permits bidirectional traffic, proving contract TCAM is NOT the blocker.',
          '9. **Forwarding Lookup**: Forward leg reaches `ERP-01` (`tcpdump` on `ERP-01` sees incoming SYN!); return `SYN-ACK` drops on L3 LPM miss at `Node 114` (or drops on `WAN-RTR-01` if `10.104.1.0/24` wasn’t advertised).',
          '10. **Fabric iVXLAN Encap**: Forward leg crosses `10.0.16.115 -> 10.0.16.114` (`VNID 2818049`); return leg drops at `Node 114` **before iVXLAN encap** when `Node 114` lacks the route!',
          '11. **Dest Leaf Processing**: `Node 114` delivers forward packet to `ERP-01`; return packet never leaves `Node 114` (or `WAN-RTR-01` drops at WAN).',
          '12. **Egress Classification**: Forward `vlan-104` succeeds; Return drops.',
          '13. **Return Path**: **Broken** (`LPM miss` on `Node 114` or missing BGP advertisement from `Node 115`).',
          '14. **Expected Evidence Command**: `show ip route 172.16.10.50 vrf TEN-PRODUCTION:VRF-PROD` on `Node 114` + `show bgp ipv4 unicast neighbors <wan-ip> advertised-routes` on `Node 115`.',
          '15. **Troubleshooting Decision**: Always verify routes in **both** directions (`Node 114` RIB toward client AND `Node 115` BGP advertised-routes toward `WAN-RTR-01`) plus `BD` `public` + L3Out association.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #24 — Missing Contract (policyDrop Even When Both EPs Learned)',
        title: 'ACI Packet Walk #24 — Missing Contract (policyDrop Even When Both EPs Learned)',
        detail: [
          '1. **Source EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) on `Node 111` `Po10`.',
          '2. **Dest EP**: `DB-01` (`10.103.1.41`, `00:50:56:81:03:41`) on `Node 112` `Eth1/10` (attempting `TCP/5433` or `ICMP` when `CON-APP-TO-DB` only permits `TCP/5432`).',
          '3. **Access Encap**: `vlan-1102` (`Node 111`) -> `vlan-103` (`Node 112`).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16387` (`EPG-APP`).',
          '5. **Source EPG/ESG**: `EPG-APP` (`BD-APP-102`, `VRF-PROD` `pcEnfPref: enforced`).',
          '6. **Dest Class (`dclass`)**: `Node 111` caches `10.103.1.41 -> dclass 16388` (`EPG-DB`) via COOP/PTEP `10.0.16.112`—**both EPs are 100% learned!**',
          '7. **Routing VRF/LPM**: `Node 111` finds `/32` route `10.103.1.41 -> 10.0.16.112` in `VRF-PROD` (`2818049`)—routing is 100% valid!',
          '8. **Policy Zoning Rule**: `CON-APP-TO-DB` permits `16387 -> 16388` ONLY for `TCP/5432`; `ICMP` or `TCP/5433` hits the **implicit `deny` (`Rule ID` drop action)** in `zoning-rule scope 2818049`!',
          '9. **Forwarding Lookup**: TCAM `deny` action aborts forwarding right inside `Node 111` ingress ASIC (`policyDrop` counter increments).',
          '10. **Fabric iVXLAN Encap**: **None** — dropped at ingress `Node 111` (`PA=1` enforcement); if `Node 111` was cold (`PA=0`), `Node 112` drops it upon `dclass 16388` lookup.',
          '11. **Dest Leaf Processing**: Never reached on `Node 112` when `Node 111` enforces ingress.',
          '12. **Egress Classification**: Not transmitted out `Node 112` `Eth1/10`.',
          '13. **Return Path**: None (packet silently dropped by contract whitelist).',
          '14. **Expected Evidence Command**: `show zoning-rule scope 2818049 | egrep "16387|16388"` + `show system internal policy-mgr stats | grep -i drop` + ELAM on `Node 111` (`SECURITY_GROUP_DENY`).',
          '15. **Troubleshooting Decision**: When `ping` fails between two learned EPGs, never assume the network is broken—check if `ICMP` was omitted from `CON-APP-TO-DB` and verify `TCP/5432` specifically!'
        ].join('\n')
      },
      {
        term: 'Preconditions, Operational Risks & Deterministic Rollback',
        title: 'Preconditions, Operational Risks & Deterministic Rollback',
        detail: 'Preconditions: Enable `ipAgingPol`, verify `remoteEpAgeIntvl` (`300s`) < `bounceAgeIntvl` (`630s`), and confirm contract filter ports (`TCP/5432` vs `ICMP`) before blaming hardware forwarding. Operational Risk: Clearing endpoints blindly across an entire VRF (`clear system internal epm endpoint all`) during peak production triggers mass ARP glean bursts across CoPP; similarly, leaving a duplicate IP active with `rogueEpContPol` disabled allows silent session hijacking. Rollback: Target clears strictly to the single affected IP/MAC (`clear system internal epm endpoint key vrf ... ip <ip>`), fix duplicate OS IPs before clearing rogue flags, and add missing `shared`/`public` subnet flags or contract filters atomically.'
      }
    ],
    cliConfigs: [
      {
        title: 'Diagnose Stale Local/Remote EP, Bounce Timeout & Rogue Quarantine (Simulated evidence)',
        label: 'Diagnose Stale Local/Remote EP, Bounce Timeout & Rogue Quarantine (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Compare endpoint state across ingress leaf, old leaf, and Spine COOP (Walks #19-#22)
show endpoint vrf TEN-PRODUCTION:VRF-PROD ip 10.102.1.50 detail
show system internal epm endpoint ip 10.102.1.50
show system internal epm event-history endpoint | grep -A 5 10.102.1.50
show coop internal info repo ep key 2818049 10.102.1.50`
      },
      {
        title: 'Verify Return Routing & Contract policyDrop Counters (Simulated evidence)',
        label: 'Verify Return Routing & Contract policyDrop Counters (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Check return route presence and contract TCAM rule hit/drop counters (Walks #23-#24)
show ip route 172.16.10.50 vrf TEN-PRODUCTION:VRF-PROD
show zoning-rule scope 2818049 | egrep "16387|16388"
show system internal policy-mgr stats`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show system internal epm endpoint` surfaces `rogue` quarantine flags, stale local MAC-to-IP bindings, or oscillating move logs; `show ip route` exposes missing return prefixes (`Walk #23`); `show zoning-rule` and `policy-mgr stats` isolate `policyDrop` (`Walk #24`).',
    comparisonTable: {
      title: 'Summary Matrix: ACI Packet Walks #19–#24 (Broken Flows)',
      headers: ['Walk', 'Symptom', 'Where Packet Actually Drops', 'Definitive CLI Proof'],
      rows: [
        ['`#19` Stale Local IP', 'Reassigned IP still fails from same leaf', 'Old local leaf sends to old MAC/port', '`show endpoint ip <ip> detail` shows old `L` entry'],
        ['`#20` Stale Remote / Bounce Timeout', 'Unidirectional flow drops 10.5 min post-move', 'Old leaf drops after `630s` bounce expiry', 'Remote leaf TEP != COOP TEP'],
        ['`#21` Rogue EP Quarantine', 'Host unreachable for 30 min after flap stops', 'Quarantined leaf / COOP freezes updates', '`show system internal epm endpoint` (`rogue` flag)'],
        ['`#22` Duplicate IP `10.102.1.50`', 'TCP resets mid-session; intermittent reply', 'Traffic splits across 2 leaves / MACs', '`epm event-history` shows 2 MACs on 1 IP'],
        ['`#23` Missing Return Route', '`tcpdump` sees SYN arrive; client gets no reply', 'Dest leaf LPM miss or WAN missing BD route', '`show ip route` on dest leaf & BGP `advertised-routes`'],
        ['`#24` Missing Contract (`policyDrop`)', 'Both EPs learned, ping/port fails silently', 'Ingress (`PA=1`) or egress (`PA=0`) TCAM', '`show zoning-rule` + ELAM `SECURITY_GROUP_DENY`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Ping (ICMP) between App-01 and DB-01 fails 100%, yet the PostgreSQL application works normally on TCP/5432',
        causes: [
          '`CON-APP-TO-DB` permits only `TCP/5432` and excludes `ICMP`, so `ICMP` triggers `Walk #24` (`policyDrop` in hardware TCAM) even though both endpoints are healthy.',
          'Engineers often misinterpret blocked ICMP as a fabric forwarding outage.'
        ],
        resolution: [
          'Inspect `show zoning-rule scope 2818049` and `moquery -c vzEntry` for `CON-APP-TO-DB` to confirm only `TCP/5432` is permitted.',
          'Validate application health directly on `TCP/5432` (or temporarily add ICMP only if security policy allows diagnostic ping).'
        ]
      },
      {
        symptom: 'After migrating an IP 10.102.1.25 to a new server on Node 114, Node 114 learns it locally yet hosts on Node 111 keep hitting the old VM',
        causes: [
          'The old VM on `Node 111` kept its MAC active on another IP while `ipAgingPol` was disabled (`Walk #19`), leaving `10.102.1.25` stuck in `Node 111`’s local EP table.',
          'Local `L` entries on `Node 111` override remote COOP knowledge for `Node 111`-attached sources.'
        ],
        resolution: [
          'Verify `show endpoint ip 10.102.1.25 detail` on `Node 111` shows the stale old MAC.',
          'Clear `10.102.1.25` on `Node 111` and enable `ipAgingPol` (`System > System Settings > Endpoint Controls > IP Aging`).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Isolating Broken ACI Flows (#19–#24) From EPM/COOP/TCAM Evidence',
      objectives: [
        'Distinguish duplicate-IP flapping (`#22`) from rogue quarantine (`#21`) and stale local IP (`#19`).',
        'Verify how `policyDrop` (`#24`) and missing return routes (`#23`) present distinct CLI evidence.'
      ],
      steps: [
        'Run `show endpoint detail` and `show system internal epm event-history endpoint` for simulated duplicate and stale IPs.',
        'Verify `show ip route` on both compute and border leaves to detect asymmetric missing return paths.',
        'Correlate `show zoning-rule scope 2818049` with `policy-mgr stats` for contract `policyDrop` confirmation.'
      ]
    },
    interviewQA: [
      {
        q: 'In Walk #20, why must `Remote Endpoint Aging` (300s) always remain shorter than `Bounce Entry Aging` (630s)?',
        a: 'B1-B2: Because a remote leaf’s stale cache must expire before the old leaf deletes its Bounce Entry, otherwise unidirectional traffic gets blackholed at the old leaf. Senior Detail: When `App-01` moves `Node 111 -> Node 114` and receives one-way UDP from `Web-01` on `Node 113`, `Node 113` never sees a return packet from `Node 114` to refresh its remote PTEP. As long as `remoteEpAgeIntvl` (`300s`) expires first, `Node 113` reverts to Spine Proxy and learns `10.0.16.114` cleanly before `Node 111` deletes the `630s` `B` entry. If someone raises `remoteEpAgeIntvl` to `900s`, `Node 113` keeps sending to `10.0.16.111` after `630s` and `Node 111` drops the packets! Follow-up: How do you fix it live? Clear the remote EP on `Node 113`.',
        difficulty: 'Expert'
      },
      {
        q: 'If `10.102.1.50` is marked `rogue` in EPM (`Walk #21`), does rebooting the VM on `Node 114` fix connectivity?',
        a: 'B1-B2: No—while the endpoint is quarantined under `rogueEpContPol`, the leaf refuses to accept new location updates for that MAC/IP until the hold timer (`1800s`) expires or an admin clears the quarantine. Senior Detail: Rebooting or even moving the server to a third port generates move/learn notifications that `epm` suppresses because the `rogue` flag freezes updates. Engineers must first fix the root cause (e.g., remove the duplicate IP VM) and then manually clear the rogue endpoint on APIC/leaves so EPM/COOP resume normal learning immediately. Follow-up: Which fault code flags Rogue EP detection? `F3482` / `F2958`.',
        difficulty: 'Senior'
      },
      {
        q: 'When both endpoints are learned cleanly in `show endpoint`, what are the two places `policyDrop` (`Walk #24`) can happen?',
        a: 'B1-B2: `policyDrop` happens on the ingress leaf if it already knows `dclass` (`PA=1`), or on the destination leaf if the ingress leaf missed `dclass` (`PA=0`). Senior Detail: When `Node 111` caches `10.103.1.41` (`dclass 16388`), `Node 111` evaluates `zoning-rule scope 2818049` at ingress and drops denied packets before encapsulating to iVXLAN. If `Node 111` has not seen `10.103.1.41` yet, it forwards with `PA=0` to the Spine Proxy -> `Node 112`, and `Node 112` executes the `zoning-rule` check and drops the packet locally—meaning ELAM/drop checks must always inspect both leaves if `PA=0` is possible. Follow-up: What counter/ELAM token confirms contract deny? `SECURITY_GROUP_DENY` in ELAM.',
        difficulty: 'Senior'
      },
      {
        q: 'In Walk #19 (Stale Local IP) vs Walk #22 (Duplicate IP), how do the `show endpoint` outputs across `Node 111` and `Node 114` differ?',
        a: 'B1-B2: In a Duplicate IP conflict both leaves keep actively flipping COOP ownership on every ARP/packet, whereas in a Stale Local IP the old leaf keeps a static-looking local entry (`L`) while the new leaf holds the real server locally—and traffic from the old leaf never even leaves to COOP. Senior Detail: On `Node 111`, `10.102.1.25` stays bound to the old VM’s still-active MAC (`00:50:56:81:02:25`) because `ipAgingPol` is disabled, so local `Node 111` sources hit `L` and bypass spine forwarding completely; meanwhile `Node 114` hosts `00:50:56:81:02:95`. In `Walk #22`, `epm event-history` shows continuous rapid moves across `Node 111` and `Node 114`. Follow-up: Which global policy prevents Walk #19? Enabling `IP Aging` (`epIpAgingP`).',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp }
    ]
  });

  // =========================================================================
  // 12. aci5d3-ep-walks-25-to-30-multpod-apic
  // =========================================================================
  addTopic(cisco, CAT, SUB_EP, {
    id: 'aci5d3-ep-walks-25-to-30-multpod-apic',
    title: 'ACI Packet Walks #25–#30: APIC Outage Resilience, Multi-Pod (IPN/PIM BiDir) & Multi-Site (ISN/NDO)',
    level: 'Expert',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace walks #25 through #30 across APIC cluster unavailability (known vs cold host discovery), Multi-Pod IPN unicast/PIM BiDir BUM forwarding, and Multi-Site ISN BGW EVPN + stretched L2 migration.',
    tags: ['ACI Packet Walk', 'APIC Outage', 'Multi-Pod', 'PIM BiDir', 'Multi-Site', 'NDO BGW'],
    overview: 'Production architects must prove how data-plane forwarding behaves during **APIC control-plane unavailability** and across **multi-pod / multi-site boundaries** linking EuroForge `DC-ALPHA` (`Pod 1`, TEP `10.0.0.0/16`), `DC-BETA` (`Pod 2 / Site 2`, TEP `10.1.0.0/16`), and `DR-GAMMA` (`Site 3`, TEP `10.2.0.0/16`). Walks **#25–#30** verify why existing flows AND cold host discovery (`ARP/COOP/glean`) keep operating seamlessly when all three APICs are offline (`#25`, `#26`), how Multi-Pod forwards known unicast and BUM multicast across the IPN (`#27`, `#28`), and how Multi-Site Border Gateways translate VNIDs/`pcTag`s across the ISN (`#29`, `#30`).',
    keyConcepts: [
      { term: 'APIC Outage Resilience (`Walks #25 & #26`)', detail: 'APIC (`APIC-ALPHA-01/02/03`) is purely the **management/policy plane**—not the forwarding control plane! While APIC is down, IS-IS, COOP, MP-BGP, EPM, ARP Gleaning, and ASIC TCAM `zoning-rule`s keep running autonomously on leaves and spines, so **both existing flows (`#25`) AND cold host learning (`#26`) continue normally** (only *new APIC policy changes* pause!).' },
      { term: 'Multi-Pod Single-Fabric Forwarding via IPN (`Walks #27 & #28`)', detail: 'In Multi-Pod (`DC-ALPHA Pod 1` <-> `DC-BETA Pod 2`), one APIC cluster manages both Pods, Spine COOP synchronizes across Pods via MP-BGP EVPN (`overlay-1`), and spines connect via an OSPF-routed **Inter-Pod Network (IPN)** supporting `MTU >= 9150`, DHCP relay, and **PIM BiDir** for inter-pod GIPo BUM replication (`225.1.101.1`).' },
      { term: 'Multi-Site Independent Fabrics via ISN & NDO (`Walks #29 & #30`)', detail: 'In Multi-Site (`DC-ALPHA Site 1` <-> `DC-BETA Site 2` orchestrated by `NDO-CLUSTER-01`), each site runs independent APICs, IS-IS, and COOP. Spines act as **Border Gateways (`BGW`)** terminating site-local iVXLAN and re-encapsulating across the **Inter-Site Network (ISN)** using MP-BGP EVPN Type-2/Type-5 + Site-to-Site **VNID/pcTag translation** (`shadow` objects) and Head-End Replication (HER) for BUM (zero PIM BiDir needed in ISN!).' },
      { term: 'Multi-Site Stretched L2 Migration & Host-Route Advertisement (`Walk #30`)', detail: 'When `Web-01` migrates from `Site 1` to `Site 2`, `Site 2` BGW advertises a higher EVPN sequence number (`/32` + MAC Type-2 route) over ISN MP-BGP EVPN to `Site 1` BGW, updating `Site 1` COOP and preventing trombone hairpinning (though ingress L3 optimization still requires `/32` host-route advertisement).' }
    ],
    architectureDetails: [
      {
        term: 'ACI Packet Walk #25 — APIC Cluster Unavailable (Existing Known Flows Continue)',
        title: 'ACI Packet Walk #25 — APIC Cluster Unavailable (Existing Known Flows Continue)',
        detail: [
          '1. **Source EP**: `Web-01` (`10.101.1.11`, `Node 113` `Eth1/5`) with all 3 APICs (`APIC-ALPHA-01/02/03`) powered off/isolated.',
          '2. **Dest EP**: `App-02` (`10.102.1.22`, `Node 114` `Eth1/20`), already cached on `Node 113`.',
          '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-1102` (`Node 114`).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386` (concrete `policyelem` / ASIC TCAM state persists on `Node 113`!).',
          '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VRF-PROD` `VNID 2818049`).',
          '6. **Dest Class (`dclass`)**: `dclass 16387` (`EPG-APP`) cached in `Node 113` hardware.',
          '7. **Routing VRF/LPM**: `Node 113` routes `10.102.1.22/32` in `VRF-PROD` (`00:22:BD:F8:19:FF`) completely independent of APIC.',
          '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`, `TCP/8443`, `PA=1`) continues enforcing in CloudScale TCAM.',
          '9. **Forwarding Lookup**: Direct PTEP `10.0.16.114` via `overlay-1` IS-IS ECMP (which runs natively on switches, not APIC).',
          '10. **Fabric iVXLAN Encap**: Cross-leaf iVXLAN (`10.0.16.113 -> 10.0.16.114`, `VNID 2818049`, `sclass 16386`, `PA=1`).',
          '11. **Dest Leaf Processing**: `Node 114` decapsulates and delivers to `App-02` on `Eth1/20` `vlan-1102`.',
          '12. **Egress Classification**: `vlan-1102` (`EPG-APP`).',
          '13. **Return Path**: Symmetric direct iVXLAN `10.0.16.114 -> 10.0.16.113` with zero interruption.',
          '14. **Expected Evidence Command**: `show endpoint ip 10.102.1.22 detail` + `show isis adjacency vrf overlay-1` directly on `Node 113` SSH.',
          '15. **Troubleshooting Decision**: An APIC cluster outage **never** drops existing ACI traffic; if traffic drops concurrently with an APIC outage, investigate physical underlay/power/optics rather than APIC quorum!'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #26 — APIC Unavailable + Cold Unlearned Host Discovery',
        title: 'ACI Packet Walk #26 — APIC Unavailable + Cold Unlearned Host Discovery',
        detail: [
          '1. **Source EP**: `App-01` (`10.102.1.21`, `Node 111`) sending initial packet to newly booted `Web-03` (`10.101.1.13`, `Node 113` `Eth1/6`, pre-bound `Immediate` policy before APIC outage).',
          '2. **Dest EP**: `Web-03` (`10.101.1.13`), not yet learned in `Node 113` or COOP while all APICs are offline.',
          '3. **Access Encap**: `vlan-1102` (`Node 111`) -> `vlan-101` (`Node 113`, already programmed in `Node 113` concrete MIT!).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16387` (`EPG-APP`).',
          '5. **Source EPG/ESG**: `EPG-APP` (`VRF-PROD`).',
          '6. **Dest Class (`dclass`)**: Unknown on `Node 111` (`PA=0`).',
          '7. **Routing VRF/LPM**: `Node 111` matches `10.101.1.0/24` -> Spine Proxy IPv4 TEP `10.0.0.33`.',
          '8. **Policy Zoning Rule**: Deferred (`PA=0`) to `Node 113`; `CON-WEB-TO-APP` TCAM already lives in `Node 113` hardware.',
          '9. **Forwarding Lookup**: `ALPHA-SPINE-101` COOP misses `10.101.1.13` -> **ARP Glean triggers autonomously on `BD-WEB-101` leaves** without any APIC involvement!',
          '10. **Fabric iVXLAN Encap**: Initial packet `10.0.16.111 -> 10.0.0.33` (`VNID 2818049`, `PA=0`); Glean ARP floods over GIPo `225.1.101.1` to `Node 113` (and `Web-03` replies!).',
          '11. **Dest Leaf Processing**: `Node 113` learns `Web-03` locally (`epm`), **publishes to Spine COOP autonomously**, and enforces `16387 -> 16386` on retry!',
          '12. **Egress Classification**: `vlan-101` (`EPG-WEB`) out `Node 113` `Eth1/6`.',
          '13. **Return Path**: `Web-03` replies `10.0.16.113 -> 10.0.16.111`, teaching `Node 111` `10.101.1.13 -> 10.0.16.113`!',
          '14. **Expected Evidence Command**: `show coop internal info repo ep key 2818049 10.101.1.13` on `ALPHA-SPINE-101` + `show endpoint ip 10.101.1.13 detail` on `Node 113`.',
          '15. **Troubleshooting Decision**: Only **`On-Demand` VMM resolution** (which needs APIC to push new dynamic VLANs) or **new policy edits** fail during an APIC outage—pre-deployed `Immediate` ports discover new hosts normally!'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #27 — Multi-Pod: Pod-1 Leaf -> IPN -> Pod-2 Leaf (Known Endpoint)',
        title: 'ACI Packet Walk #27 — Multi-Pod: Pod-1 Leaf -> IPN -> Pod-2 Leaf (Known Endpoint)',
        detail: [
          '1. **Source EP**: `Web-01` (`10.101.1.11`, `Pod 1` `Node 113`, TEP `10.0.16.113`).',
          '2. **Dest EP**: `App-02` (`10.102.1.22`, `Pod 2` `BETA-LEAF-201` `Node 211`, TEP `10.1.16.211`).',
          '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-1102` (`Node 211`).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
          '5. **Source EPG/ESG**: `EPG-WEB` (`VRF-PROD` stretched across Pod 1 & Pod 2 under one APIC cluster).',
          '6. **Dest Class (`dclass`)**: `dclass 16387` (`EPG-APP`, identical `pcTag` across Pods in Multi-Pod!).',
          '7. **Routing VRF/LPM**: `Node 113` routes in `VRF-PROD` (`2818049`) directly to Pod-2 Leaf TEP `10.1.16.211` (or Pod-1 Spine EVPN/COOP proxy if cold!).',
          '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`, `TCP/8443`, `PA=1`) evaluated on `Node 113`.',
          '9. **Forwarding Lookup**: `Node 113` sends iVXLAN toward `10.1.16.211` -> `ALPHA-SPINE-101` routes outer `10.1.0.0/16` summary via OSPF over **IPN** -> `BETA-SPINE-201` -> `Node 211`.',
          '10. **Fabric iVXLAN Encap**: End-to-end **single iVXLAN tunnel** (`Outer Src: 10.0.16.113`, `Outer Dst: 10.1.16.211`, `VNID: 2818049`, `sclass: 16386`, `PA=1`)—spines do NOT terminate/re-encapsulate iVXLAN!',
          '11. **Dest Leaf Processing**: `Node 211` decapsulates iVXLAN, learns remote `Web-01 -> 10.0.16.113`, and delivers to `App-02` (`vlan-1102`).',
          '12. **Egress Classification**: `vlan-1102` (`EPG-APP`) on `Node 211`.',
          '13. **Return Path**: Direct iVXLAN `10.1.16.211 -> 10.0.16.113` across `BETA-SPINE` -> IPN -> `ALPHA-SPINE` -> `Node 113`.',
          '14. **Expected Evidence Command**: `show bgp l2vpn evpn` on `ALPHA-SPINE-101` (verifies inter-pod COOP-to-EVPN sync) + `show ip route 10.1.16.211 vrf overlay-1` on `Node 113`.',
          '15. **Troubleshooting Decision**: If intra-pod works but Multi-Pod unicast drops, verify IPN **MTU (`>=9150`)** (50-byte iVXLAN overhead!), `overlay-1` OSPF pool `10.1.0.0/16` reachability, and spine-to-spine MP-BGP EVPN peering.'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #28 — Multi-Pod Inter-Pod BUM Multicast via PIM BiDir',
        title: 'ACI Packet Walk #28 — Multi-Pod Inter-Pod BUM Multicast via PIM BiDir',
        detail: [
          '1. **Source EP**: `Web-01` (`10.101.1.11`, `Pod 1` `Node 113`) sending L2 broadcast/multicast (`BD-WEB-101`, `arpFlood=yes` or L2 multicast, GIPo `225.1.101.1`).',
          '2. **Dest EP**: All endpoints in `BD-WEB-101` across both `Pod 1` (`Node 114`) and `Pod 2` (`Node 211`).',
          '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-101` (`Node 114` & `Node 211`).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
          '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101` `VNID 16056421`, stretched across Pod 1 & Pod 2).',
          '6. **Dest Class (`dclass`)**: Broadcast/multicast (no single `dclass`; intra-BD flood within `16056421`).',
          '7. **Routing VRF/LPM**: Underlay `overlay-1` multicast forwarding for GIPo `225.1.101.1` (`225.0.0.0/15`) via **PIM BiDir RP** hosted in IPN (or Spine-designated forwarder).',
          '8. **Policy Zoning Rule**: Intra-EPG/BD BUM permit (same-EPG flood; inter-EPG L2 still isolated if configured).',
          '9. **Forwarding Lookup**: `Node 113` sends iVXLAN to GIPo `225.1.101.1` -> Pod-1 FTAG tree delivers to `Node 114` AND Pod-1 Designated Spine forwards onto IPN PIM BiDir -> Pod-2 Designated Spine -> `Node 211`.',
          '10. **Fabric iVXLAN Encap**: Multicast iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 225.1.101.1`, `BD VNID: 16056421`, `sclass: 16386`).',
          '11. **Dest Leaf Processing**: `Node 211` decapsulates GIPo `225.1.101.1`, strips iVXLAN, and floods out `BD-WEB-101` `vlan-101` ports.',
          '12. **Egress Classification**: `vlan-101` (`EPG-WEB`) on `Node 114` and `Node 211`.',
          '13. **Return Path**: Unicast ARP Reply / response returns directly via unicast iVXLAN `10.1.16.211 -> 10.0.16.113` (`Walk #27`).',
          '14. **Expected Evidence Command**: `show ip pim rp` + `show ip mroute 225.1.101.1 vrf overlay-1` on `ALPHA-SPINE-101` and IPN routers.',
          '15. **Troubleshooting Decision**: If Multi-Pod unicast (`#27`) works while BUM/ARP (`#28`) fails between Pods, check IPN **PIM BiDir** (`ip pim bidir-rp`), RP reachability for `225.0.0.0/15`, and Designated Spine election (`show isis internal dtep`).'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #29 — Multi-Site: Site-1 Leaf -> BGW -> ISN -> Site-2 Leaf (Cross-Site Known EP)',
        title: 'ACI Packet Walk #29 — Multi-Site: Site-1 Leaf -> BGW -> ISN -> Site-2 Leaf (Cross-Site Known EP)',
        detail: [
          '1. **Source EP**: `Web-01` (`10.101.1.11`, `Site 1 DC-ALPHA` `Node 113`, TEP `10.0.16.113`).',
          '2. **Dest EP**: `App-02` (`10.102.1.22`, `Site 2 DC-BETA` `Node 211`, TEP `10.1.16.211`), stretched via `NDO-CLUSTER-01`.',
          '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-1102` (`Node 211`).',
          '4. **Ingress Classification (`sclass`)**: Site-1 local `sclass 16386` (`EPG-WEB`).',
          '5. **Source EPG/ESG**: `EPG-WEB` (Site-1 APIC) <-> `EPG-APP` (Site-2 APIC, orchestrated by NDO).',
          '6. **Dest Class (`dclass`)**: Site-1 `dclass` mapped to NDO **Shadow EPG-APP** (`pcTag` via MP-BGP EVPN/NDO translation table).',
          '7. **Routing VRF/LPM**: `Node 113` routes `10.102.1.22` in `VRF-PROD` toward Site-1 Spine **OSPF/Anycast Multi-Site Unicast TEP (`O-UTEP`, e.g., `10.0.255.1`)**!',
          '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` enforced on `Node 113` (`PA=1`) or on Site-2 destination leaf via **`pcTag` translation at `BETA-SPINE-201`**. (Unlike Multi-Pod, Site-1 and Site-2 can have different local VNID/`pcTag` integers!)',
          '9. **Forwarding Lookup**: `Node 113` -> `ALPHA-SPINE-101` (`BGW` terminates Site-1 iVXLAN) -> ISN (`Outer Dst: Site-2 O-UTEP 10.1.255.1`) -> `BETA-SPINE-201` (`BGW` translates VNID/`sclass` to Site-2 values!) -> `Node 211`.',
          '10. **Fabric iVXLAN Encap**: **Three-segment stitched iVXLAN** (`10.0.16.113 -> 10.0.255.1` -> ISN `Site1-EVPN-TEP -> 10.1.255.1` -> `Site2-TEP -> 10.1.16.211`) with **VNID and `sclass` translated at BGW spines**!',
          '11. **Dest Leaf Processing**: `Node 211` decapsulates Site-2 iVXLAN (`Site-2 VRF-PROD VNID`) and delivers to `App-02` on `vlan-1102`.',
          '12. **Egress Classification**: `vlan-1102` (`EPG-APP`) on `Node 211`.',
          '13. **Return Path**: `Node 211 -> BETA-SPINE-201 (O-UTEP) -> ISN -> ALPHA-SPINE-101 (O-UTEP) -> Node 113` (bidirectional translation).',
          '14. **Expected Evidence Command**: `show bgp l2vpn evpn` + `show coop internal info repo ep` on `ALPHA-SPINE-101` (`BGW`) + NDO schema deployment status.',
          '15. **Troubleshooting Decision**: If cross-site flows drop at BGW, check NDO **`Site-to-Site` VNID/`pcTag` translation tables** (`show system internal policy-mgr trans` on BGW) and ISN `O-UTEP` BGP/OSPF reachability (`MTU >= 9150`).'
        ].join('\n')
      },
      {
        term: 'ACI Packet Walk #30 — Multi-Site Stretched L2 EP Migration Across Sites (Site 1 -> Site 2)',
        title: 'ACI Packet Walk #30 — Multi-Site Stretched L2 EP Migration Across Sites (Site 1 -> Site 2)',
        detail: [
          '1. **Source EP**: `Web-01` (`10.101.1.11`, `Site 1` `Node 113`) communicating with `Web-02` (`10.101.1.12`).',
          '2. **Dest EP**: `Web-02` migrated live across stretched `BD-WEB-101` from `Site 1` (`Node 114`) to **`Site 2` (`Node 211`)**.',
          '3. **Access Encap**: `vlan-101` (`Site 1` `Node 113`) -> `vlan-101` (`Site 2` `Node 211`).',
          '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`) on `Node 113`.',
          '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101` stretched via NDO with `L2 Stretch` enabled).',
          '6. **Dest Class (`dclass`)**: `dclass 16386` (translated across Sites at BGWs).',
          '7. **Routing VRF/LPM**: L2 stretched frame (or L3 host route `/32` if `Advertise Host Routes` is enabled on `BD-WEB-101` to optimize WAN ingress!).',
          '8. **Policy Zoning Rule**: Intra-EPG permit (`16386 -> 16386`).',
          '9. **Forwarding Lookup**: Upon arrival in `Site 2`, `Web-02`’s GARP teaches `Node 211` -> `Site 2` COOP -> **`BETA-SPINE-201` advertises EVPN Type-2 (`MAC+IP`, incremented EVPN sequence mobility extended community)** over ISN to `ALPHA-SPINE-101` -> `Site 1` COOP updates `Web-02 -> Site 2 O-UTEP 10.1.255.1` (and `Node 114` converts to Bounce)!',
          '10. **Fabric iVXLAN Encap**: `Node 113` -> `ALPHA-SPINE-101` -> ISN (`Site-1 BGW -> Site-2 O-UTEP 10.1.255.1`, translated `BD VNID`) -> `Node 211`. (BUM GARP/ARP uses **Head-End Replication** over ISN—zero PIM BiDir required in ISN!)',
          '11. **Dest Leaf Processing**: `Node 211` delivers to `Web-02` (`Eth1/5`, `vlan-101`).',
          '12. **Egress Classification**: `vlan-101` (`EPG-WEB`) on `Node 211`.',
          '13. **Return Path**: `Web-02` replies directly via `Site 2` Anycast GW / BGW (`10.1.255.1 -> 10.0.255.1 -> Node 113`).',
          '14. **Expected Evidence Command**: `show bgp l2vpn evpn route-type 2` on `ALPHA-SPINE-101` & `BETA-SPINE-201` (verifies higher sequence number & `10.1.255.1` next-hop).',
          '15. **Troubleshooting Decision**: If `Site 1` still sends to old `Node 114` after cross-site vMotion, verify `Web-02` emitted GARP on `Node 211`, confirm EVPN Type-2 sequence increment on `BETA-SPINE-201`, and verify NDO `L2 Stretch` + `BUM` HER settings.'
        ].join('\n')
      },
      {
        term: 'Preconditions, Operational Risks & Deterministic Rollback',
        title: 'Preconditions, Operational Risks & Deterministic Rollback',
        detail: 'Preconditions: Verify `IPN`/`ISN` MTU (`>=9150`), `O-UTEP` / `DTEP` reachability, PIM BiDir RP (Multi-Pod only), and NDO `L2 Stretch` / `Host-Route Advertisement` flags before live cross-pod or cross-site migrations. Operational Risk: Stretching L2 across sites without `Advertise Host Routes` (/32) causes asymmetric North-South L3Out tromboning across the ISN, and Multi-Pod IPN PIM BiDir misconfiguration silently drops inter-pod ARP/BUM while unicast looks healthy. Rollback: Isolate a misbehaving Multi-Site BGW link cleanly via BGP graceful-shutdown / NDO site-maintenance without impacting intra-site APIC forwarding, or disable `L2 Stretch` on the impacted BD in NDO if cross-site BUM storms occur.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Standalone Switch Forwarding During APIC Outage & Multi-Pod IPN/PIM State (Simulated evidence)',
        label: 'Verify Standalone Switch Forwarding During APIC Outage & Multi-Pod IPN/PIM State (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify control/data plane autonomy on Node 113 & ALPHA-SPINE-101 (Walks #25-#28)
show isis adjacency vrf overlay-1
show bgp l2vpn evpn summary vrf overlay-1
show ip mroute 225.1.101.1 vrf overlay-1`
      },
      {
        title: 'Verify Multi-Site BGW EVPN Type-2 Mobility & VNID/pcTag Translation (Simulated evidence)',
        label: 'Verify Multi-Site BGW EVPN Type-2 Mobility & VNID/pcTag Translation (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-SPINE-101 (Site-1 BGW): verify EVPN routes, O-UTEP, and BGW translation (Walks #29-#30)
show bgp l2vpn evpn 10.101.1.12
show system internal policy-mgr trans
show isis internal dtep`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show isis adjacency` and `show bgp l2vpn evpn` remain `UP/Established` independent of APIC status; `show ip mroute` confirms PIM BiDir `(*,G)` for `225.1.101.1` in Multi-Pod, and `show bgp l2vpn evpn 10.101.1.12` on BGW confirms EVPN Type-2 sequence mobility toward `Site-2 O-UTEP 10.1.255.1`.',
    comparisonTable: {
      title: 'Summary Matrix: ACI Packet Walks #25–#30 (APIC Outage, Multi-Pod & Multi-Site)',
      headers: ['Walk', 'Architecture Domain', 'Underlay / Interconnect', 'Key Control-Plane Proof'],
      rows: [
        ['`#25` APIC Offline (Known Flow)', 'Single Fabric Autonomy', 'Local ASIC + `overlay-1` IS-IS', 'Existing EPM + TCAM run without APIC'],
        ['`#26` APIC Offline (Cold Discovery)', 'Single Fabric Autonomy', 'Spine Proxy + GIPo ARP Glean', 'COOP + `epm` + Glean work without APIC'],
        ['`#27` Multi-Pod Unicast', '1 APIC Cluster / 2 Pods', 'IPN OSPF (`MTU >= 9150`), single iVXLAN', 'Direct `10.0.16.113 -> 10.1.16.211`'],
        ['`#28` Multi-Pod BUM', '1 APIC Cluster / 2 Pods', 'IPN **PIM BiDir** (`225.0.0.0/15`)', 'Designated Spine + IPN RP `(*,G)`'],
        ['`#29` Multi-Site Known EP', '2 APICs / NDO `4.x`', 'ISN OSPF/BGP, **BGW stitches iVXLAN**', '`O-UTEP` + BGW VNID/`pcTag` translation'],
        ['`#30` Multi-Site L2 Migration', '2 APICs / NDO Stretched BD', 'ISN **Head-End Replication** + EVPN Type-2', 'EVPN Type-2 seq# mobility across BGWs']
      ]
    },
    troubleshooting: [
      {
        symptom: 'In Multi-Pod (DC-ALPHA <-> DC-BETA), existing routed unicast flows pass cleanly across IPN, but cross-pod ARP fails completely',
        causes: [
          'IPN routers lack **PIM BiDir** or the correct Rendezvous Point (`RP`) mapping for `225.0.0.0/15`, breaking inter-pod GIPo BUM forwarding (`Walk #28`).',
          'Multi-Pod unicast (`Walk #27`) bypasses PIM BiDir, masking the multicast outage until a cold ARP/BUM packet crosses pods.'
        ],
        resolution: [
          'Verify `show ip mroute 225.1.101.1 vrf overlay-1` and `show ip pim rp` on `ALPHA-SPINE-101`, `BETA-SPINE-201`, and IPN routers.',
          'Configure consistent `ip pim bidir-rp` across every IPN device in the path and confirm `MTU >= 9150` end-to-end.'
        ]
      },
      {
        symptom: 'Cross-site traffic between Site 1 and Site 2 drops at ALPHA-SPINE-101 BGW even though EVPN routes appear in BGP',
        causes: [
          'NDO schema deployment failed partially on one site, leaving missing **Site-to-Site VNID/`pcTag` translation** entries on `ALPHA-SPINE-101` (`Walk #29`).',
          'Or `O-UTEP` (`10.0.255.1` / `10.1.255.1`) is missing in ISN routing or blocked by an ISN ACL/MTU clamp below `9150` bytes.'
        ],
        resolution: [
          'Run `show system internal policy-mgr trans` on `ALPHA-SPINE-101` and `BETA-SPINE-201` to confirm stretched EPG/VRF `pcTag`/VNID mappings exist.',
          'Test `iping` with `df-bit` and `packet-size 9000` between `O-UTEP` / ISN interfaces and re-deploy the NDO template cleanly.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Verifying APIC-Outage Forwarding Autonomy, Multi-Pod PIM BiDir & Multi-Site BGW Translation',
      objectives: [
        'Validate why both steady-state (`#25`) and cold discovery (`#26`) survive full APIC isolation.',
        'Contrast Multi-Pod end-to-end iVXLAN (`#27`) against Multi-Site BGW VNID/`pcTag` translation (`#29`).'
      ],
      steps: [
        'Inspect `show isis adjacency vrf overlay-1` and `show coop internal info adjacency` on `Node 113` and `ALPHA-SPINE-101`.',
        'Verify `show ip mroute 225.1.101.1 vrf overlay-1` for Multi-Pod BUM vs `show bgp l2vpn evpn` for Multi-Site.',
        'Check `show system internal policy-mgr trans` on a Multi-Site BGW spine to confirm `pcTag`/VNID mapping.'
      ]
    },
    interviewQA: [
      {
        q: 'If all three APIC controllers in DC-ALPHA go offline simultaneously, can a brand-new bare-metal server on a pre-configured `Immediate` port still be discovered and communicate?',
        a: 'B1-B2: Yes—APIC is only the policy/management plane, so pre-configured ports keep learning new MACs/IPs via EPM, syncing COOP on the spines, and forwarding/enforcing traffic normally. Senior Detail: In Walk #26, `Node 113` `Eth1/6` already has its concrete `l2BD`, `vlan`, and `zoning-rule` objects compiled in `policyelem` and CloudScale ASICs. When `Web-03` boots, `Node 113` learns it locally in `epm`, updates `ALPHA-SPINE-101/102` via COOP, and responds to ARP Gleans autonomously. What fails during an APIC outage is pushing *new* policies, deploying *On-Demand* VMM port-groups to leaves that never had them, or running REST/GUI edits. Follow-up: What happens if a leaf reboots while APIC is offline? A rebooted leaf needs APIC to push its policies back (unless stateless config exists? Wait—leaves pull policy from APIC upon boot!).',
        difficulty: 'Expert'
      },
      {
        q: 'Compare how iVXLAN tunnels and BUM multicast work in ACI Multi-Pod versus ACI Multi-Site.',
        a: 'B1-B2: Multi-Pod uses one end-to-end iVXLAN tunnel between leaves in different Pods and requires PIM BiDir in the IPN for BUM traffic, whereas Multi-Site terminates and re-encapsulates iVXLAN at the BGW spines and uses Head-End Replication over the ISN without PIM. Senior Detail: In Multi-Pod (`Walks #27-#28`), `Pod 1` and `Pod 2` share a single APIC cluster and global VNID/`pcTag` space, so `Node 113` encapsulates straight to `Node 211` (`10.1.16.211`) across an IPN running OSPF + PIM BiDir (`225.0.0.0/15`). In Multi-Site (`Walks #29-#30`), each site is an independent failure domain with separate APICs; `BGW` spines translate VNIDs/`pcTag`s across `O-UTEP`s and replicate BUM via ingress HER across the ISN. Follow-up: Which scales better for blast-radius isolation? Multi-Site, because APIC/IS-IS/COOP faults stay bounded inside a single site.',
        difficulty: 'Architecture Defense'
      },
      {
        q: 'What happens during a cross-site VM migration in Multi-Site (`Walk #30`) to prevent stale forwarding in Site 1?',
        a: 'B1-B2: The new site’s BGW spine advertises an EVPN Type-2 MAC/IP route with a higher sequence number across the ISN, telling Site 1’s BGW and COOP that the VM moved to Site 2. Senior Detail: When `Web-02` vMotions to `Site 2` `Node 211` and emits a GARP, `Node 211` updates `BETA-SPINE-201` via COOP; `BETA-SPINE-201` increments the BGP EVPN MAC Mobility sequence number and advertises `10.101.1.12` via `Site-2 O-UTEP` (`10.1.255.1`). `ALPHA-SPINE-101` updates Site-1 COOP and installs a bounce entry on `Node 114` toward `10.1.255.1`. Follow-up: Why enable `Advertise Host Routes` on stretched BDs? So inbound external L3Out traffic enters directly at the site currently hosting the VM instead of tromboning across the ISN.',
        difficulty: 'Senior'
      },
      {
        q: 'Why is an IPN or ISN link MTU below `9150` bytes a classic cause of partial reachability in Multi-Pod (`Walk #27`) and Multi-Site (`Walk #29`)?',
        a: 'B1-B2: ACI adds a 50-byte iVXLAN encapsulation header onto tenant packets that may already be 1500–9000 bytes, so an IPN/ISN with a 1500-byte or 9000-byte MTU drops large data payloads while small ICMP pings still pass. Senior Detail: In EuroForge `DC-ALPHA <-> DC-BETA`, `ping 10.102.1.22` succeeds with 64-byte packets yet TLS handshakes or jumbo-frame NFS/storage replication hang immediately at `1450+` bytes across the IPN/ISN. Always test `iping` between leaf/BGW TEPs with `df-bit` and `packet-size 9000` (validating `>=9150` underlay MTU) before onboarding stretched workloads. Follow-up: What symptom mimics an MTU blackhole? TCP SYN/SYN-ACK succeeds, then stalls on large `ClientHello` / data segments.',
        difficulty: 'Senior'
      }
    ],
    references: [
      { label: 'Cisco Nexus Dashboard Orchestrator Configuration Guide, Release 4.2(x)', url: REFS.ndoConfig42 },
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp }
    ]
  });

  // =========================================================================
  // 13. aci5d3-ep-hardware-forwarding-verification
  // =========================================================================
  addTopic(cisco, CAT, SUB_EP, {
    id: 'aci5d3-ep-hardware-forwarding-verification',
    title: 'Hardware Verification (show endpoint detail, show coop internal info repo ep, show system internal epm endpoint, ELAM Basics)',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master live hardware-vs-software verification across EuroForge DC-ALPHA leaves and spines using `show endpoint detail`, COOP repository dumps, `epm`/`epmc` alignment checks, `ftriage`, and Nexus 9000 CloudScale ELAM captures.',
    tags: ['ELAM', 'Hardware Verification', 'show endpoint', 'COOP CLI', 'epmc', 'ftriage'],
    overview: 'In production ACI troubleshooting, APIC GUI operational tabs only show summarized MIT views—they never prove whether a Nexus 9000 CloudScale ASIC (`Tahoe` / FX3) actually received a packet, classified the expected `sclass`/`dclass`, hit a permit/deny `zoning-rule`, or dropped on a specific hardware drop vector. Senior ACI engineers correlate four layers deterministically: (1) **Leaf EPM software (`show endpoint detail`, `show system internal epm endpoint`)**, (2) **ASIC hardware (`epmc`, `hal`)**, (3) **Spine COOP (`show coop internal info repo ep`)**, and (4) **ASIC-level packet tracing (`ELAM` / `ftriage`)**.',
    keyConcepts: [
      { term: '`show endpoint detail` & `show system internal epm endpoint` Correlation', detail: '`show endpoint vrf <tenant>:<vrf> ip <ip> detail` reveals flags (`L`/`V`/`B`/`H`/`static`), `encap`, `sclass` (`pcTag`), interface/tunnel PTEP, and BD/VRF VNID. Dropping into `show system internal epm endpoint` exposes move counters, `rogue` quarantine status, hit-bit refresh timestamps, and exact `epmc` hardware sync state.' },
      { term: 'Spine COOP Repository (`show coop internal info repo ep`)', detail: 'Run on `ALPHA-SPINE-101` and `ALPHA-SPINE-102` using either `(VRF VNID, IP)` or `(BD VNID, MAC)` keys (e.g., `show coop internal info repo ep key 2818049 10.101.1.11`). Comparing both spines instantly catches split-brain COOP records or stale PTEP pointers.' },
      { term: 'CloudScale ASIC ELAM (`vsh_lc` -> `debug platform internal tah elam`)', detail: '**ELAM (Embedded Logic Analyzer Module)** captures a single live hardware packet inside the CloudScale ASIC on `Node 113`—showing exact **outer/inner L2/L3 headers**, derived **`sclass`/`dclass`**, **lookup hit/miss**, **`zoning-rule` Rule ID**, and **exact drop reason** (`SECURITY_GROUP_DENY`, `UC_PC_CFG_DROP`, `L3_LPM_MISS`) without affecting production throughput.' },
      { term: '`ftriage` (APIC Fabric Packet Tracer) vs On-Switch ELAM', detail: 'Available directly from `APIC-ALPHA-01` CLI, **`ftriage route`** / **`ftriage bridge`** automates multi-hop ELAM triggers across ingress leaf, spine, and egress leaf for a 5-tuple flow—dramatically accelerating cross-leaf root-cause isolation before manual `vsh_lc` deep dives.' }
    ],
    architectureDetails: [
      {
        term: '4-Layer Hardware-vs-Control-Plane Verification Stack',
        title: '4-Layer Hardware-vs-Control-Plane Verification Stack',
        detail: 'EuroForge `DC-ALPHA` Evidence Correlation Workflow:\n```\nLayer 1 (APIC / Logical):   moquery / ftriage route -ii LEAF:113 -sip 10.101.1.11 -dip 10.102.1.22\nLayer 2 (Leaf EPM / SW):    show endpoint detail -> flags (L/B/rogue), sclass, tunnel PTEP\nLayer 3 (Spine COOP):       show coop internal info repo ep key <vnid> <ip|mac> (BOTH spines!)\nLayer 4 (Leaf CloudScale):  vsh_lc -> debug platform internal tah elam -> trigger -> report\n                            (Proves exact packet arrival, sclass/dclass, Rule ID, drop vector!)\n```'
      },
      {
        term: 'Reading ELAM `report` Critical Fields on CloudScale (`FX3`/`EX`)',
        title: 'Reading ELAM `report` Critical Fields on CloudScale (`FX3`/`EX`)',
        detail: 'When inspecting `elam` output under `vsh_lc` (`trigger init in-select 6 out-select 0` for front-panel ingress or `in-select 7` for fabric iVXLAN ingress): verify `SRC_CLASS` (`sclass`), `DST_CLASS` (`dclass`), `VRF_VNID` / `BD_VNID`, `MET` / `L3_NEXTHOP`, `ACL_RULE_ID` (cross-reference with `show zoning-rule`!), and `DROP_VECTOR` (`LU_DROP` / `SECURITY_GROUP_DENY`).'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm exact ASIC architecture (`tah`/`roc` on FX3/GX vs legacy `ns` on Gen-1) and match `in-select` (`6` for front-panel vs `7` for fabric iVXLAN) before running `vsh_lc` ELAM triggers on `Node 111..116`. Operational Risk: Running broad `tcpdump` on leaf CPU interfaces or un-filtered `ftriage` loops during high-PPS outages can elevate control-plane CPU; by contrast, hardware ELAM captures one packet cleanly in ASIC registers, though incorrect `vsh_lc` debug commands must never be left active.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: ELAM is read-only hardware capture—always clean up active ELAM sessions (`reset` / exit `elam` mode) and disable any temporary `permit log` / `deny log` contract logging flags (`vzEntry`) immediately after evidence collection so leaf syslog buffers and CoPP do not remain saturated.'
      }
    ],
    cliConfigs: [
      {
        title: 'Correlate Leaf EPM, Hardware EPMC, and Spine COOP Repository (Simulated evidence)',
        label: 'Correlate Leaf EPM, Hardware EPMC, and Spine COOP Repository (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! 1) On ALPHA-LEAF-103 (Node 113): software EPM vs hardware EPMC check
show endpoint vrf TEN-PRODUCTION:VRF-PROD ip 10.101.1.11 detail
show system internal epm endpoint ip 10.101.1.11
vsh_lc -c "show system internal epmc endpoint mac 0050.5681.0111"

! 2) On ALPHA-SPINE-101 and 102: compare COOP EP repository across both spines
show coop internal info repo ep key 2818049 10.101.1.11`
      },
      {
        title: 'Run CloudScale ELAM Capture on FX3 Leaf & APIC ftriage Cross-Leaf Trace (Simulated evidence)',
        label: 'Run CloudScale ELAM Capture on FX3 Leaf & APIC ftriage Cross-Leaf Trace (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! CloudScale ASIC (N9K-C93180YC-FX3) ELAM inside vsh_lc on Node 113
vsh_lc
  debug platform internal tah elam asic 0
  trigger init in-select 6 out-select 0
  set outer ipv4 src_ip 10.101.1.11 dst_ip 10.102.1.22
  start
  status
  report detail

! Automated multi-hop ftriage from APIC-ALPHA-01 CLI
ftriage route -ii LEAF:113 -sip 10.101.1.11 -dip 10.102.1.22 -proto 6 -dport 8443`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show endpoint detail` and `epmc` confirm identical `sclass 16386` and `Eth1/5` programming; `show coop internal info repo ep` matches `10.0.16.113` on both spines; ELAM `report detail` prints `SRC_CLASS=16386`, `DST_CLASS=16387`, `RULE_ID`, and exact forwarding/drop disposition without impacting live traffic.',
    comparisonTable: {
      title: 'ACI Forwarding Verification Tools: Scope, Strength & Caveat',
      headers: ['Tool / Command', 'Layer Inspected', 'Primary Strength', 'Operational Caveat'],
      rows: [
        ['`show endpoint ... detail`', 'Leaf EPM Control Plane', 'Fast view of flags (`L`/`B`/`V`), `sclass`, PTEP', 'May lag or differ if `epmc` ASIC sync broke'],
        ['`show system internal epm endpoint`', 'EPM Internals & Moves', 'Shows `rogue` state, move counts, hit-bit age', 'Internal syntax; correlate with `epmc`'],
        ['`show coop internal info repo ep`', 'Spine COOP Database', 'Proves Pod-wide PTEP truth across both spines', 'Requires exact VRF or BD VNID key'],
        ['CloudScale `ELAM` (`vsh_lc`)', 'Single ASIC Hardware Pipeline', 'Definitive proof of packet arrival, `sclass`/`dclass`, drop reason', 'Captures 1 packet per trigger; match `in-select 6` vs `7`'],
        ['`ftriage` (APIC CLI)', 'End-to-End Multi-Hop ELAM', 'Follows flow Leaf -> Spine -> Dest Leaf automatically', 'Takes 10–30s; avoid spamming in tight loops']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ELAM on Node 113 never triggers (`status: Armed`) even though Web-01 is actively sending packets to App-02',
        causes: [
          'The wrong ASIC instance (`asic 0` vs `asic 1` on multi-ASIC linecards) or wrong `in-select` (`6` front-panel vs `7` spine-side iVXLAN) was selected.',
          'Or `Web-01` traffic never actually reached `Node 113` `Eth1/5` (check physical port/vPC hashing onto peer `Node 112`!).'
        ],
        resolution: [
          'Verify `show port-channel summary` / vPC peer ownership and confirm which ASIC owns `Eth1/5` (`show platform internal tah info port` inside `vsh_lc`).',
          'For fabric-side iVXLAN packets arriving from spines, use `trigger init in-select 7 out-select 0` and match `set outer` / `set inner` fields appropriately.'
        ]
      },
      {
        symptom: '`show endpoint` on Node 113 lists 10.101.1.11 on Eth1/5, yet ELAM shows `UC_PC_CFG_DROP` or `dclass` mismatch',
        causes: [
          'Control-plane `epm` holds the entry, but `epmc` hardware ASIC programming failed or desynchronized due to TCAM/table exhaustion.',
          'Or port `Eth1/5` VLAN `101` is in `stp-blocked` / `mcp-disabled` state at hardware level.'
        ],
        resolution: [
          'Compare `show system internal epm endpoint` against `vsh_lc -c "show system internal epmc endpoint ..."` and `show vlan extended`.',
          'Check `moquery -c eqptcapacityPolUsage` for hardware table limits and verify `Eth1/5` interface operational state (`show interface Eth1/5`).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Four-Layer Hardware Verification With EPM, EPMC, COOP & ELAM',
      objectives: [
        'Cross-check EPM software state against `epmc` ASIC state and Spine COOP entries.',
        'Construct a valid CloudScale FX3 ELAM trigger (`in-select 6` vs `7`) and decode `SRC_CLASS`/`DST_CLASS`/`DROP_VECTOR`.'
      ],
      steps: [
        'Run `show endpoint detail` and `show system internal epm endpoint` on `Node 113` for `10.101.1.11`.',
        'Verify matching `10.0.16.113` record on both `ALPHA-SPINE-101` and `ALPHA-SPINE-102` using VRF VNID `2818049`.',
        'Build an ELAM trigger in `vsh_lc` for `10.101.1.11 -> 10.102.1.22` (`TCP/8443`) and decode the simulated `report detail` fields.'
      ]
    },
    interviewQA: [
      {
        q: 'Why is CloudScale ELAM superior to `ethanalyzer` or CPU `tcpdump` when proving an ACI `policyDrop`?',
        a: 'B1-B2: `ethanalyzer` only sees packets punted to the switch CPU, whereas hardware-forwarded and TCAM-dropped data-plane packets stay purely in the ASIC and are only visible to ELAM. Senior Detail: In EuroForge `DC-ALPHA`, a packet dropped by `zoning-rule` TCAM (`SECURITY_GROUP_DENY`) on `Node 113` never touches the CPU at all—`ethanalyzer` sees nothing! ELAM captures the packet inside the CloudScale ASIC pipeline (`in-select 6` for access ingress, `7` for fabric iVXLAN), printing the exact `SRC_CLASS`, `DST_CLASS`, `ACL_RULE_ID`, and `DROP_VECTOR` with zero CPU overhead. Follow-up: When do you use `ethanalyzer`? For control-plane punts like ARP, LLDP, LACP, BGP, or COOP.',
        difficulty: 'Senior'
      },
      {
        q: 'What is the difference between `in-select 6` and `in-select 7` when configuring ELAM on a Nexus 9000 CloudScale leaf?',
        a: 'B1-B2: `in-select 6` captures packets arriving on front-panel server/L3Out ports, whereas `in-select 7` captures iVXLAN-encapsulated packets arriving from the spine fabric uplinks. Senior Detail: If you troubleshoot `Walk #24` on the ingress leaf (`Node 111`), you trigger on `in-select 6` using `set outer ipv4`. If you troubleshoot `PA=0` destination-leaf enforcement or `Walk #20` bounce drops on `Node 114`, the packet arrives encapsulated from `ALPHA-SPINE-101`, so you must use `in-select 7` (matching `set outer` TEP IPs or `set inner` tenant IPs). Follow-up: What does `ftriage` do under the hood? It automatically sets the right `in-select` triggers across every leaf and spine in the path.',
        difficulty: 'Expert'
      },
      {
        q: 'Why must you always check `show coop internal info repo ep` on *both* `ALPHA-SPINE-101` and `ALPHA-SPINE-102`?',
        a: 'B1-B2: Because leaves ECMP-load-balance Spine Proxy packets across all spines, so a COOP desync on just one spine causes intermittent 50% packet loss. Senior Detail: If `Node 114`’s COOP ZMQ session to `ALPHA-SPINE-102` drops or stalls, `ALPHA-SPINE-101` may hold `10.101.1.12 -> 10.0.16.114` while `ALPHA-SPINE-102` lacks the entry—meaning every cold flow hashed to `ALPHA-SPINE-102` drops silently while flows hashed to `ALPHA-SPINE-101` succeed. Checking every spine’s COOP repo catches single-spine split-brain immediately. Follow-up: What key does `show coop internal info repo ep` take? `VRF VNID + IP` for L3 or `BD VNID + MAC` for L2.',
        difficulty: 'Senior'
      },
      {
        q: 'When `show endpoint` shows an endpoint correctly on `Node 113`, what does checking `show system internal epmc endpoint` in `vsh_lc` prove that `show endpoint` cannot?',
        a: 'B1-B2: `show endpoint` only reads the software control-plane database (`epm`), whereas `epmc` inside `vsh_lc` proves the entry was actually programmed into the CloudScale hardware forwarding tables. Senior Detail: During rare ASIC table exhaustion (`eqptcapacityPolUsage`) or `epm`-to-`epmc` sync faults on `Node 113`, `show endpoint` displays `L` and the right `sclass`, while `vsh_lc -c "show system internal epmc endpoint ..."` reveals the hardware LST entry is absent or stale—causing ELAM to hit `LU_DROP` / `UC_PC_CFG_DROP`. Follow-up: Which command verifies hardware contract TCAM programming alongside `epmc`? `vsh_lc -c "show platform internal aclqos zoning-rules ..."`',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp }
    ]
  });

  // =========================================================================
  // 14. aci5d3-ep-partial-reachability-playbook
  // =========================================================================
  addTopic(cisco, CAT, SUB_EP, {
    id: 'aci5d3-ep-partial-reachability-playbook',
    title: 'Structured Troubleshooting Playbook for Partial Reachability, Asymmetric Flapping & Stale Endpoint Evidence',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Operationalize a deterministic 6-step troubleshooting playbook for EuroForge partial reachability, 50% ECMP blackholes, asymmetric flapping, and stale endpoint evidence collection with safe remediation.',
    tags: ['Troubleshooting Playbook', 'Partial Reachability', 'Asymmetric Flapping', 'Stale Endpoint', 'Runbook', 'Evidence Collection'],
    overview: 'Real production ACI incidents rarely present as total fabric blackouts; instead, EuroForge on-call engineers face **partial reachability** ("works from `Node 113`, fails from `Node 111`", "works on `TCP/8443` from `Web-01`, fails after vMotion", or "drops 50% of cold connections"). Guessing and toggling BD flags blindly destroys forensic evidence and worsens outages. This playbook codifies a **deterministic 6-phase triage methodology**—Scope Isolation -> Local EPM & Access Check -> Spine COOP & Underlay Symmetry -> VRF Routing & Return-Path Symmetry -> `sclass`/`dclass` Contract TCAM -> ASIC ELAM & Safe Targeted Remediation.',
    keyConcepts: [
      { term: 'Phase 1–2: Scope Signature & Dual-Leaf EPM Evidence Capture', detail: 'Classify the failure pattern first: **same-leaf works / cross-leaf fails** points to COOP, `overlay-1` IS-IS, `MTU`, or `PA=0` destination policy; **one source leaf fails while another works** points to stale remote PTEP (`Walk #20`) or missing local `zoning-rule`; **every other flow drops** points to single-spine COOP split-brain or vPC peer-link/port-channel hashing.' },
      { term: 'Phase 3: Spine COOP & Underlay ECMP Symmetry Verification', detail: 'Capture `show coop internal info repo ep` on **every spine** (`Node 101` & `Node 102`), verify `acidiag fnvread` (`active`), and check `overlay-1` IS-IS + `MTU 9150` underlay reachability between source TEP, Spine Proxy TEPs, and destination TEP.' },
      { term: 'Phase 4–5: Bidirectional LPM Routing & `sclass`/`dclass` TCAM Audit', detail: 'Validate L3 routes in **both** forward and return directions (`VRF-PROD` / `VRF-SHARED` / `L3OUT-WAN-BGP` BGP advertised-routes), then compare `show zoning-rule scope <vrf-vnid>` on **both** ingress and egress leaves—remembering `PA=0` shifts drops to the egress leaf!' },
      { term: 'Phase 6: Non-Destructive Evidence Preservation & Targeted Remediation', detail: 'Never clear all endpoints globally or reboot spines before capturing `show endpoint detail`, `epm event-history`, `coop repo`, and `ELAM` output. Remediate surgically: fix duplicate OS IPs before clearing `rogue`, clear only the single stale `/32` IP, and attach rollback snapshots before editing `fvBD`/`vzBrCP`.' }
    ],
    architectureDetails: [
      {
        term: 'Deterministic 6-Phase Partial-Reachability Decision Tree',
        title: 'Deterministic 6-Phase Partial-Reachability Decision Tree',
        detail: 'EuroForge Production ACI Triage Runbook:\n```\n[Symptom: Partial Reachability / Intermittent Drops]\n  |-> P1. Isolate Blast Radius: Same-Leaf vs Cross-Leaf? One VRF vs Inter-VRF? Single Port vs vPC?\n  |-> P2. EPM & Access Evidence (Src & Dst Leaves): Flags (L/V/B/rogue), move history, port/VLAN up?\n  |-> P3. Spine COOP & Underlay (ALL Spines): COOP PTEP match? IS-IS overlay-1 & MTU 9150 clean?\n  |-> P4. Bidirectional Routing: Forward & Return LPM present? BD public/shared? BGP adv-routes?\n  |-> P5. Contract & sclass/dclass (BOTH Leaves): PA=1 ingress vs PA=0 egress zoning-rule match?\n  |-> P6. ASIC ELAM / ftriage -> Surgical Fix (Clear single IP / Fix dup IP / Restore contract)\n```'
      },
      {
        term: 'Symptom-to-Root-Cause Quick Triage Signatures',
        title: 'Symptom-to-Root-Cause Quick Triage Signatures',
        detail: 'Pattern recognition saves 30+ minutes during severity-1 bridges: (a) **Works for 10.5 min post-vMotion then dies** = `bounceAgeIntvl` (`630s`) expired before `remoteEpAgeIntvl` (`Walk #20`); (b) **Dies immediately on vMotion for 15 min then recovers** = GARP-disabled silent migration (`Walk #18`); (c) **Dies for exactly 30 min after flapping** = `rogueEpContPol` quarantine (`Walk #21`); (d) **Works from `Node 113`, fails from `Node 111` to same destination** = stale remote cache on `Node 111` or missing `On-Demand` policy on `Node 111`.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always collect read-only evidence (`epm`, `coop`, `zoning-rule`, `ELAM`) across **all** involved leaves and spines *before* clearing endpoints or editing BD/contract objects. Operational Risk: Running blanket `clear system internal epm endpoint all` on a busy production leaf flushes thousands of active `/32` and `/48` entries simultaneously, triggering an ARP Glean storm and temporary traffic loss across unrelated tenants; toggling `VRF-PROD` to `unenforced` bypasses security compliance.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture a pre-change APIC configuration backup (`configExportP`) before modifying `fvBD` (`arpFlood`, `unkMacUcastAct`, `ipLearning`), `fvEpRetPol`, or `vzBrCP` contracts. Apply each remediation step one at a time, verify with `ftriage` / `show endpoint detail` / `show zoning-rule`, and revert via the exact single MO rollback if fault counts or drops increase.'
      }
    ],
    cliConfigs: [
      {
        title: 'Execute 6-Phase Evidence Bundle Across Leaf & Spine (Simulated evidence)',
        label: 'Execute 6-Phase Evidence Bundle Across Leaf & Spine (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Phase 1-2: Leaf EPM + Interface + VLAN check on ingress and egress leaves
show endpoint vrf TEN-PRODUCTION:VRF-PROD ip 10.102.1.50 detail
show system internal epm endpoint ip 10.102.1.50
show system internal epm event-history endpoint | grep -A 5 10.102.1.50
show vlan extended | grep -E "BD-APP-102|1102"

! Phase 3: Spine COOP & Underlay verification on BOTH ALPHA-SPINE-101 and 102
show coop internal info repo ep key 2818049 10.102.1.50
show isis adjacency vrf overlay-1`
      },
      {
        title: 'Verify Bidirectional Routing, Zoning-Rule & Execute Surgical Recovery (Simulated evidence)',
        label: 'Verify Bidirectional Routing, Zoning-Rule & Execute Surgical Recovery (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Phase 4-5: Bidirectional VRF routes and contract rules on BOTH leaves
show ip route 10.102.1.50 vrf TEN-PRODUCTION:VRF-PROD
show zoning-rule scope 2818049 | egrep "16386|16387"

! Phase 6: Surgical single-IP clear (NEVER clear all EPs in production!) + glean check
clear system internal epm endpoint key vrf TEN-PRODUCTION:VRF-PROD ip 10.102.1.50
iping -V TEN-PRODUCTION:VRF-PROD 10.102.1.50 -c 3`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Executing the 6-phase bundle isolates whether the root cause sits in local EPM (`rogue`/stale `L`), remote PTEP cache mismatch, single-spine COOP desync, asymmetric missing return LPM, or `zoning-rule` TCAM—allowing a single surgical remediation instead of disruptive global clears.',
    comparisonTable: {
      title: 'Partial Reachability Symptom-to-Root-Cause Playbook Matrix',
      headers: ['Observed Partial Failure Pattern', 'Most Probable ACI Root Cause', 'Decisive Evidence Command', 'Surgical Fix'],
      rows: [
        ['Works from Leaf A, fails from Leaf B', 'Stale remote PTEP on Leaf B or missing `On-Demand` policy on Leaf B', '`show endpoint ip <dst> detail` on Leaf B vs COOP', 'Clear single remote IP on Leaf B or set `Immediate`'],
        ['50% intermittent failure on cold flows', 'Single-spine COOP desync or 1 broken vPC/IPN link', '`show coop internal info repo ep` on Spine 101 vs 102', 'Restore `overlay-1` / COOP peer on faulty spine'],
        ['Works 10 min post-vMotion, then drops', '`bounceAgeIntvl` (`630s`) < `remoteEpAgeIntvl` (`Walk #20`)', 'Remote EP PTEP points to old leaf (`B` gone)', 'Set `remoteEpAgeIntvl` < `bounceAgeIntvl` + clear remote EP'],
        ['Drops 15 min post-vMotion, auto-heals', 'GARP-disabled silent VM migration (`Walk #18`)', 'Old leaf keeps `L` entry; new leaf has nothing', 'Enable VMware `Notify Switches` + clear stale `L`'],
        ['TCP resets mid-session; 2 MACs seen', 'Active duplicate IP (`Walk #22`) or `rogue` freeze (`#21`)', '`epm event-history` shows 2 MACs / `rogue` flag', 'Fix duplicate OS IP, then clear rogue quarantine'],
        ['Dst sees SYN; client never gets reply', 'Missing return route (`shared`/`public`/BGP adv) (`Walk #23`)', '`show ip route` on dst leaf + BL `advertised-routes`', 'Enable `shared`/`public` + BD-to-L3Out link']
      ]
    },
    troubleshooting: [
      {
        symptom: 'App-01 (Node 111) can reach DB-01 (Node 112), while App-02 (Node 114) in the exact same EPG-APP cannot reach DB-01',
        causes: [
          '`Node 114` holds a stale remote PTEP cache for `10.103.1.41`, OR `EPG-APP` / `CON-APP-TO-DB` policy resolution failed (`On-Demand` / TCAM exhaustion) specifically on `Node 114`.',
          'Or `Node 114`’s uplink/overlay IS-IS adjacency toward `10.0.16.112` has an asymmetric optical/CRC drop.'
        ],
        resolution: [
          'Run `show endpoint ip 10.103.1.41 detail` and `show zoning-rule scope 2818049 | grep 16388` on **both** `Node 111` and `Node 114` to spot the exact delta.',
          'Check `show interface` CRC/drops and `ftriage route -ii LEAF:114 -sip 10.102.1.22 -dip 10.103.1.41 -proto 6 -dport 5432`.'
        ]
      },
      {
        symptom: 'An engineer runs `clear system internal epm endpoint all` during an incident and causes a broader 30-second outage across VRF-PROD',
        causes: [
          'Flushing every local and remote endpoint simultaneously forces thousands of hosts to re-learn via CoPP-throttled ARP Gleans and triggers mass COOP churn.',
          'CoPP `glean` rate-limiting drops excess discovery packets until flows trickle back in.'
        ],
        resolution: [
          'Never use blanket `all` clears in production; always scope clears with `key vrf <tenant>:<vrf> ip <specific-ip>` (or `mac <specific-mac>`).',
          'Monitor `show policy-map interface control-plane` (`glean`) and allow 30–60s for active hosts to re-populate EPM and COOP.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing the 6-Phase Playbook on Simulated Partial Reachability Scenarios',
      objectives: [
        'Practice isolating asymmetric leaf reachability (`Node 111` works, `Node 114` fails) without guessing.',
        'Collect a complete EPM + COOP + routing + TCAM evidence bundle before applying surgical remediation.'
      ],
      steps: [
        'Compare `show endpoint detail` and `show zoning-rule scope 2818049` across `Node 111` and `Node 114`.',
        'Check `show coop internal info repo ep` on both `ALPHA-SPINE-101` and `ALPHA-SPINE-102` for consistency.',
        'Identify whether the root cause matches Walk `#18`, `#20`, `#21`, `#22`, `#23`, or `#24` and document the surgical fix + rollback.'
      ]
    },
    interviewQA: [
      {
        q: 'Users on `ALPHA-LEAF-101` reach `DB-01` (`10.103.1.41`) fine, while users on `ALPHA-LEAF-104` in the exact same `EPG-APP` time out. Walk through your first 4 diagnostic checks.',
        a: 'B1-B2: Compare `Node 111` and `Node 114` side-by-side: check (1) remote EP PTEP for `10.103.1.41`, (2) `zoning-rule` TCAM programming on `Node 114`, (3) `overlay-1` IS-IS/interface health on `Node 114`, and (4) run `ftriage`/ELAM from `Node 114`. Senior Detail: First, `show endpoint ip 10.103.1.41 detail` on `Node 114` reveals if `Node 114` caches a stale PTEP from before a `DB-01` vMotion. Second, `show zoning-rule scope 2818049` on `Node 114` verifies `16387 -> 16388` (`TCP/5432`) actually pushed to `Node 114` (catching `On-Demand` or TCAM-full anomalies). Third, check `show isis adjacency vrf overlay-1` and spine link errors on `Node 114`. Fourth, trigger `ftriage route` / ELAM to see whether packets drop at `Node 114` ingress or `Node 112` egress. Follow-up: Why not immediately clear all endpoints on `Node 114`? Blanket clearing triggers CoPP glean storms and destroys forensic evidence.',
        difficulty: 'Architecture Defense'
      },
      {
        q: 'How can you tell within 60 seconds whether asymmetric flapping is caused by a duplicate IP (`Walk #22`) versus a rogue quarantine (`Walk #21`) or an external L2 loop?',
        a: 'B1-B2: Inspect `show system internal epm event-history endpoint` and `rogue` flags: two different MACs alternating on one IP proves a duplicate IP, a `rogue` flag proves quarantine, and one MAC oscillating across front-panel ports proves an L2 loop. Senior Detail: In `Node 111`/`Node 114`, `epm event-history` prints exact timestamps, MACs, IPs, and interface/TEP transitions. Seeing `10.102.1.50` flip between `00:50:56:81:02:50` and `00:50:56:81:02:51` immediately implicates two conflicting servers; seeing `rogue` in `show system internal epm endpoint` shows `rogueEpContPol` has frozen learning; seeing one MAC flip rapidly between `Eth1/5` and `Eth1/6` indicates an external bridging loop. Follow-up: What must you fix before clearing a `rogue` entry? Fix the underlying duplicate IP or L2 loop first, otherwise it re-quarantines.',
        difficulty: 'Senior'
      },
      {
        q: 'Why is preserving evidence before clearing a stale endpoint mandatory in senior incident response?',
        a: 'B1-B2: Clearing an endpoint erases the stale PTEP, move history, or MAC-to-IP mismatch needed to identify whether the root cause was GARP suppression, duplicate IPs, or COOP desync. Senior Detail: Once you run `clear system internal epm endpoint`, `Node 111` purges the offending record—so if a silent VM migration (`Walk #18`) or stale local IP (`Walk #19`) keeps recurring every week, you will never prove whether `Notify Switches` or `ipAgingPol` was missing unless you first capture `show endpoint detail`, `epm event-history`, and `coop repo` across leaves and spines. Follow-up: How should clears always be scoped in production? To the single `vrf` + `ip` or `mac` key, never `all`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'When troubleshooting intermittent packet loss across a vPC pair (`Node 111/112`), why must you verify `show endpoint` and interface counters on *both* vPC peers?',
        a: 'B1-B2: Because traffic hashes asymmetrically across vPC member links and spines, one peer (`Node 111`) might have a broken port, CRC error, or desynced `epm`/`zoning-rule` state while `Node 112` forwards cleanly. Senior Detail: In EuroForge `DC-ALPHA`, `App-01` (`Po10`) connects dual-homed to `Node 111` and `Node 112`; if `Node 111` has an unprogrammed `vlan-1102` binding, LACP member mismatch, or missing CFS/ZMQ sync (`V` flag absent on one peer), 50% of flows hashed to `Node 111` drop silently while flows on `Node 112` succeed. Follow-up: How do you confirm vPC peer endpoint sync? Verify both `Node 111` and `Node 112` show `L` + `V` flags for the vPC host.',
        difficulty: 'Senior'
      }
    ],
    references: [
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp }
    ]
  });
})();
