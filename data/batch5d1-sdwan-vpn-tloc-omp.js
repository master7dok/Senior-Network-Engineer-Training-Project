/**
 * Batch 5D.1 Cisco Catalyst SD-WAN Expert Masterclass — Module 1 (25 Topics):
 * - Subcategory 1: sdwan-vpn-tloc-transport (12 topics, IDs sdwan5d1-vpn-* / tloc-* / bfd-* / ipsec-* / mtu-*)
 * - Subcategory 2: sdwan-omp-deep-mastery (13 topics, IDs sdwan5d1-omp-*)
 *
 * Governance notes:
 * - All CLI outputs, packet traces, API JSON, and fixtures are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 synthetic documentation ranges only.
 * - Zero employer data, zero secrets, zero credentials.
 * - Complements (does not duplicate) existing sdwan-control-plane-omp, sdwan-bfd-aar-policies,
 *   and cisco-sdwan-tloc-omp-bfdfailover topics.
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
    id: 'sdwan-expert-masterclass',
    name: 'Cisco Catalyst SD-WAN Expert Masterclass',
    icon: '🛰️',
    summary: 'Senior/Principal-level Cisco Catalyst SD-WAN architecture covering VPN 0/512/Service isolation, TLOC semantics & extension, BFD/IPsec/MTU engineering, and deep OMP control-plane mastery.'
  };

  const SUB_TRANSPORT = {
    id: 'sdwan-vpn-tloc-transport',
    name: 'VPN Architecture, TLOCs, Transport, BFD & Data-Plane Engineering',
    summary: 'Underlay VPN 0 and OOB VPN 512 isolation, Service VPN VRF segmentation, tunnel interface security flags, TLOC colors/restrict/extension, NAT traversal, BFD tuning, IPsec rekeying, and MTU/MSS budgets.'
  };

  const SUB_OMP = {
    id: 'sdwan-omp-deep-mastery',
    name: 'OMP Control-Plane Deep Mastery & Best-Path Engineering',
    summary: 'OMP session lifecycle, vRoute/TLOC/Service structures, complete best-path tie-breaker order, AD vs preference, origin codes, tloc-preference, backup paths, aggregation, scaling, graceful restart, blackhole triage, and worked cases.'
  };

  const REFS = {
    sdwanConfig: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/sdwan-xe-gs-book.html',
    sdwanSysIf: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/system-interface/vedge-20-x/systems-interfaces-book.html',
    sdwanRouting: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/routing/ios-xe-17/routing-book-xe.html',
    sdwanSecurity: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/security/ios-xe-17/security-book-xe.html',
    sdwanPolicies: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/policies/ios-xe-17/policies-book-xe.html',
    sdwanCvd: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html',
    sdwanTroubleshoot: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/sdwan-xe-gs-book/troubleshoot-sdwan.html',
    rfc1918: 'https://www.rfc-editor.org/rfc/rfc1918',
    rfc4303: 'https://www.rfc-editor.org/rfc/rfc4303',
    rfc4821: 'https://www.rfc-editor.org/rfc/rfc4821',
    rfc5389: 'https://www.rfc-editor.org/rfc/rfc5389',
    rfc5737: 'https://www.rfc-editor.org/rfc/rfc5737',
    rfc5880: 'https://www.rfc-editor.org/rfc/rfc5880',
    rfc5881: 'https://www.rfc-editor.org/rfc/rfc5881',
    rfc6479: 'https://www.rfc-editor.org/rfc/rfc6479',
    rfc7296: 'https://www.rfc-editor.org/rfc/rfc7296',
    rfc8926: 'https://www.rfc-editor.org/rfc/rfc8926'
  };

  // =========================================================================
  // SUBCATEGORY 1: sdwan-vpn-tloc-transport (12 topics)
  // =========================================================================

  // 1. VPN 0 Transport Architecture
  addTopic(cisco, CAT, SUB_TRANSPORT, {
    id: 'sdwan5d1-vpn-0-transport-design',
    title: 'VPN 0 Transport Architecture: Dual-ISP, MPLS, LTE/5G & Underlay Route Isolation',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Engineer a deterministic VPN 0 transport table on Catalyst 8000/ISR edge routers carrying dual-ISP, MPLS, and LTE/5G circuits without underlay route leakage or asymmetric controller egress.',
    tags: ['SD-WAN', 'VPN 0', 'Transport', 'Dual-ISP', 'MPLS', 'LTE/5G', 'Underlay'],
    overview: '**VPN 0** is the global transport routing table in Cisco Catalyst SD-WAN where physical WAN interfaces, tunnel interfaces, controller control connections (DTLS/TLS to vBond/vManage/vSmart), and IPsec/GRE overlay endpoints live. Unlike traditional routers where WAN and LAN share the default routing table, VPN 0 is strictly isolated from Service VPNs so that underlay BGP/ISP failures never poison overlay routing and LAN prefixes never leak onto public WAN links.',
    keyConcepts: [
      { term: 'Single Transport Table with Per-Circuit Default Routes', detail: 'On cEdge (IOS-XE), VPN 0 maps directly to the global routing table (GRT). Dual-ISP and MPLS links terminate here with distinct next-hops; static default routes or eBGP/OSPF underlay routes coexist safely only when tracked with IP SLA/track objects or explicit route-maps so a dead ISP does not blackhole controller DTLS sessions.' },
      { term: 'NAT DIA vs Pure Transport Separation', detail: 'Direct Internet Access (DIA) allows Service VPN traffic to exit VPN 0 via `ip nat route-dia` leak entries. This controlled leak inserts a default route pointing to `global` inside the Service VRF, while return traffic uses stateful NAT translation tables anchored to VPN 0 without exposing RFC 1918 routes to the ISP.' },
      { term: 'LTE/5G Backup & Last-Resort Semantics', detail: 'Metered cellular circuits belong in VPN 0 with explicit higher administrative distance on their default route (e.g., AD 10 vs AD 1 for fiber) or `last-resort-circuit` policy so controller control connections stay warm while data-plane traffic avoids metered egress unless primary transports fail.' }
    ],
    architectureDetails: [
      { term: 'Control Connection Pinning & Asymmetric Return Risk', title: 'Control Connection Pinning & Asymmetric Return Risk', detail: 'Each WAN tunnel interface initiates DTLS/TLS sockets using its own source IP. If two ISPs both inject equal-cost `0.0.0.0/0` routes into VPN 0 without source-based policy routing (automatically handled by SD-WAN tunnel interface binding), ISP-A egress packets can leave via ISP-B and fail uRPF checks upstream. Always verify `show sdwan control local-properties` shows expected WAN source IPs and NAT mappings.' },
      { term: 'MPLS Underlay Route Scoping', title: 'MPLS Underlay Route Scoping', detail: 'On MPLS circuits, avoid leaking full enterprise VPN routes into VPN 0. VPN 0 needs reachability only to peer MPLS TLOCs (Loopback/WAN IPs) and private controller endpoints (if controllers are reachable over MPLS). Keep enterprise user subnets strictly inside Service VPNs (1–511) advertised via OMP.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Modifying VPN 0 default routes, interface IPs, or `tunnel-interface` settings remotely can sever the DTLS/TLS session to vManage and lock out template pushes. Confirm out-of-band VPN 512 access or a secondary WAN circuit with verified control connections before committing VPN 0 changes.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rely on Catalyst SD-WAN automatic **config rollback timer** (default 5 minutes on failed vManage connectivity) and pre-change running-config snapshots (`copy running-config flash:pre-vpn0-chg.cfg`). If a CLI test is required, always enter `commit confirmed 5` (vEdge) or schedule `reload in 10` on standalone lab nodes.' }
    ],
    cliConfigs: [
      {
        title: 'VPN 0 Dual-ISP + MPLS + LTE Transport Config (Simulated evidence)',
        label: 'VPN 0 Dual-ISP + MPLS + LTE Transport Config (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface GigabitEthernet0/0/0
 description WAN-ISP1-FIBER-1G
 ip address 198.51.100.2 255.255.255.252
 no shutdown
!
interface Tunnel1
 ip unnumbered GigabitEthernet0/0/0
 tunnel source GigabitEthernet0/0/0
 tunnel mode sdwan
!
interface GigabitEthernet0/0/1
 description WAN-MPLS-PE
 ip address 10.250.1.2 255.255.255.252
 no shutdown
!
interface Tunnel2
 ip unnumbered GigabitEthernet0/0/1
 tunnel source GigabitEthernet0/0/1
 tunnel mode sdwan
!
ip route 0.0.0.0 0.0.0.0 198.51.100.1
ip route 0.0.0.0 0.0.0.0 203.0.113.1 10
ip route 10.250.0.0 255.255.0.0 10.250.1.1`
      },
      {
        title: 'VPN 0 Route Table & Control Connection Verification (Simulated evidence)',
        label: 'VPN 0 Route Table & Control Connection Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip route | begin Gateway
show sdwan control local-properties | include interface|public-ip|private-ip|state
show sdwan control connections | include PEER|vsmart|vmanage|vbond
show sdwan interface vpn 0`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route` displays primary ISP default via `198.51.100.1` (AD 1), backup/LTE default via `203.0.113.1` (AD 10), and scoped MPLS transport summary `10.250.0.0/16` via `10.250.1.1`. `show sdwan control connections` shows DTLS/TLS `up` across both transport interfaces with zero Service VPN RFC 1918 leaks in the global table.',
    troubleshooting: [
      {
        symptom: 'MPLS TLOC stays in `down` state for control connections even though ISP1 is `up`',
        causes: ['Missing underlay route in VPN 0 to reach private controller VIPs or vBond over MPLS.', '`max-control-connections 0` intentionally set on MPLS tunnel-interface without confirming overlay intent.'],
        resolution: ['Verify `ping <controller-ip> source GigabitEthernet0/0/1` succeeds in the global table.', 'Check `show sdwan running-config sdwan` for `max-control-connections` on Tunnel2; confirm MPLS routing table contains PE summary routes toward the DC/hub controllers.']
      },
      {
        symptom: 'Primary ISP fiber goes degraded (soft failure, physical link stays UP) and LTE backup never takes control traffic',
        causes: ['Static default route lacks object tracking, keeping `198.51.100.1` installed in RIB despite upstream loss.', 'NAT DIA or DNS resolution pinned to dead ISP1 path.'],
        resolution: ['Pair static defaults with `ip sla` + `track` objects or migrate ISP handoff to eBGP peering where ISP withdraws default on upstream failure.', 'Confirm LTE interface has valid SIM APN, DHCP lease, and `allow-service` permits DNS/NTP/STUN as needed.']
      }
    ],
    labExercise: {
      title: 'Lab: Multi-Transport VPN 0 Isolation & Default Route Precedence',
      objectives: ['Configure dual-ISP and MPLS transport interfaces in VPN 0', 'Verify strict separation from Service VPN 10 while confirming DTLS egress pinning'],
      steps: [
        'Provision Gi0/0/0 (`198.51.100.2/30`, `biz-internet`), Gi0/0/1 (`10.250.1.2/30`, `mpls`), and Cellular0/2/0 (`lte`) in VPN 0.',
        'Install primary default route via ISP1, floating default (AD 10) via LTE, and scoped `/16` transport route via MPLS.',
        'Simulate upstream loss on ISP1 (block traffic upstream without shutting Gi0/0/0) and observe DTLS failover timing and VPN 0 RIB behavior.'
      ]
    },
    interviewQA: [
      { q: 'Why does Cisco Catalyst SD-WAN isolate WAN transports in VPN 0 instead of sharing the routing table with LAN subnets?', a: 'B1-B2: Keeping WAN links in VPN 0 stops ISP routing problems from mixing with internal office networks and protects internal IPs from leaking to the internet. Senior Detail: VPN 0 (GRT on cEdge) carries only underlay reachability, TLOC endpoints, and DTLS/TLS control sockets. Service VPNs operate in isolated VRFs with zero direct RIB exchange unless explicitly enabled via NAT DIA or route-leaking policies, providing cryptographic and routing fault separation.', difficulty: 'Senior' },
      { q: 'What happens if two ISP circuits both advertise `0.0.0.0/0` with identical administrative distance into VPN 0?', a: 'B1-B2: The router installs both defaults as equal-cost paths, which can cause return traffic to leave the wrong ISP if not handled correctly. Senior Detail: SD-WAN tunnel interfaces bind DTLS/IPsec sockets to specific source interfaces, but non-tunnel traffic (DNS, NTP, TACACS+, un-pinned DIA) may ECMP-hash across both ISPs and trigger upstream uRPF drops. Architects either assign deterministic AD/tracking or apply NAT overload tied to the egress interface per policy.', difficulty: 'Senior' },
      { q: 'When should a site use `last-resort-circuit` on an LTE/5G transport in VPN 0?', a: 'B1-B2: When cellular data is expensive and should only carry traffic if all primary wired circuits fail. Senior Detail: `last-resort-circuit` keeps the LTE TLOC and control connections administratively usable while preventing data-plane BFD tunnels from consuming metered bytes during normal operations—only activating overlay sessions when primary non-last-resort transports lose all valid paths.', difficulty: 'Principal' },
      { q: 'How does VPN 0 differ on legacy vEdge OS versus Cisco IOS-XE Catalyst SD-WAN (cEdge)?', a: 'B1-B2: vEdge shows VPN 0 as an explicit VRF name `vpn 0`, while cEdge maps VPN 0 directly to the router global routing table. Senior Detail: On cEdge, classic IOS-XE commands (`show ip route`, `show ip cef`, `ping <ip>`) operate inside VPN 0 without a `vrf` keyword, whereas Service VPNs map to `vrf definition <id>`. Misunderstanding this causes engineers to run `show ip route vrf 0`, which returns an error on IOS-XE.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Systems and Interfaces Configuration Guide', url: REFS.sdwanSysIf },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd },
      { label: 'RFC 5737 — IPv4 Address Blocks Reserved for Documentation', url: REFS.rfc5737 }
    ]
  });

  // 2. VPN 512 Out-of-Band Management
  addTopic(cisco, CAT, SUB_TRANSPORT, {
    id: 'sdwan5d1-vpn-512-mgmt-oob',
    title: 'VPN 512 Out-of-Band Management: Segregation, VRF Safety & Access Control',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Design a hardened VPN 512 (`Mgmt-intf`) out-of-band management architecture for edge routers that guarantees break-glass SSH/SNMP/NETCONF recovery without ever bridging management traffic onto data-plane WAN transports.',
    tags: ['SD-WAN', 'VPN 512', 'Mgmt-intf', 'OOB', 'VRF', 'Security'],
    overview: '**VPN 512** (`vrf definition Mgmt-intf` on cEdge) is the dedicated out-of-band (OOB) management VRF in Cisco Catalyst SD-WAN. It is never advertised via OMP, never carries overlay IPsec tunnels, and exists purely to isolate SSH, TACACS+, SNMP, syslog, and console-server recovery access from VPN 0 and Service VPNs. A misconfigured VPN 512 default route or ACL can either lock out emergency responders or accidentally create an unauthorized backdoor between management LANs and branch networks.',
    keyConcepts: [
      { term: 'Zero OMP Advertisement Guarantee', detail: 'OMP refuses to ingest or advertise VPN 512 prefixes across the SD-WAN fabric. Even if an engineer creates an aggressive OMP redistribution policy, `Mgmt-intf` remains strictly local to the device.' },
      { term: 'Break-Glass Control-Plane Independence', detail: 'Because VPN 512 has its own routing table and interface (typically `GigabitEthernet0` on ISR/Catalyst 8300), administrators can SSH into a router to recover a broken VPN 0 transport or certificate mismatch even when all vSmart/vManage control connections are down.' },
      { term: 'Management Plane Hardening (VTY/ACL/CoPP)', detail: 'Bind `line vty` access-classes strictly to RFC 1918 bastion/jump-host subnets with `vrf-also`, disable legacy HTTP/Telnet, and enforce SNMPv3 `priv` + SSHv2 only on `Mgmt-intf`.' }
    ],
    architectureDetails: [
      { term: 'In-Band vs Out-of-Band Telemetry Design', title: 'In-Band vs Out-of-Band Telemetry Design', detail: 'SNMP, syslog, and NetFlow/IPFIX can exit either VPN 512 (preferred in DCs and large hubs with dedicated OOB switches) or a Service VPN (common at remote branches lacking OOB networks). Never split one management protocol across both VRFs without deterministic source-interface bindings (`ip tacacs source-interface`, `logging source-interface`).' },
      { term: 'VRF Route Leak Prohibition', title: 'VRF Route Leak Prohibition', detail: 'Never leak routes between `Mgmt-intf` (VPN 512) and VPN 0 or Service VPNs. Bridging OOB management into a corporate or WAN table defeats physical/logical air-gapping and turns a compromised branch PC into a pivot point against router management interfaces.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Before modifying `Mgmt-intf` IP addresses or VTY ACLs, confirm an active console-server (Opengear/Digi) or working vManage control connection exists. Removing `vrf-also` on VTY ACLs or dropping the OOB default route immediately severs break-glass SSH.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Use IOS-XE `configure replace flash:pre-mgmt.cfg` (or vManage config rollback timer) from a parallel console session if an ACL edit blocks SSH.' }
    ],
    cliConfigs: [
      {
        title: 'VPN 512 Mgmt-intf & VTY Hardening (Simulated evidence)',
        label: 'VPN 512 Mgmt-intf & VTY Hardening (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
vrf definition Mgmt-intf
 rd 65100:512
 address-family ipv4
 exit-address-family
!
interface GigabitEthernet0
 description OOB-MGMT-SWITCH-PORT
 vrf forwarding Mgmt-intf
 ip address 10.255.12.20 255.255.255.0
 no shutdown
!
ip route vrf Mgmt-intf 0.0.0.0 0.0.0.0 10.255.12.1
ip access-list standard ACL-OOB-MGMT
 permit 10.255.0.0 0.0.255.255
 deny any log
!
line vty 0 4
 access-class ACL-OOB-MGMT in vrf-also
 transport input ssh`
      },
      {
        title: 'VPN 512 Verification & Non-OMP Confirmation (Simulated evidence)',
        label: 'VPN 512 Verification & Non-OMP Confirmation (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip route vrf Mgmt-intf
show ip interface brief GigabitEthernet0
show sdwan omp routes | include 10.255.12
! Expected: empty OMP output (VPN 512 is never advertised into OMP)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route vrf Mgmt-intf` shows only `10.255.12.0/24` connected and default via `10.255.12.1`. `show sdwan omp routes | include 10.255.12` returns zero entries, proving strict isolation from the SD-WAN overlay.',
    troubleshooting: [
      {
        symptom: 'SSH to `GigabitEthernet0` (`10.255.12.20`) times out from the jump host (`10.255.1.50`) despite ping working on the local OOB subnet',
        causes: ['Missing `vrf-also` keyword on `line vty` `access-class`, which silently drops non-global-VRF SSH connections.', 'Missing return static route inside `vrf Mgmt-intf`.'],
        resolution: ['Add `vrf-also` to `access-class ACL-OOB-MGMT in vrf-also` and verify `ACL-OOB-MGMT` permits `10.255.0.0/16`.', 'Verify `show ip route vrf Mgmt-intf 10.255.1.50` resolves to the OOB gateway `10.255.12.1`.']
      },
      {
        symptom: 'TACACS+ authentication fails during a VPN 0 ISP outage even though the OOB interface is UP',
        causes: ['`ip tacacs source-interface` is bound to a Service VPN or VPN 0 interface instead of `GigabitEthernet0` inside `Mgmt-intf`.', 'Server group definition omits `vrf Mgmt-intf`.'],
        resolution: ['Update AAA server group to reference `ip vrf forwarding Mgmt-intf` and bind source interface to `GigabitEthernet0` if TACACS+ is reachable via OOB.', 'Ensure local emergency fallback account (`aaa authentication login default group TACACS local`) is configured and tested.']
      }
    ],
    labExercise: {
      title: 'Lab: Hardened VPN 512 Break-Glass Recovery Drill',
      objectives: ['Configure `Mgmt-intf` VRF with strict VTY ACLs', 'Validate SSH recovery works while VPN 0 WAN links are shut down'],
      steps: [
        'Provision `GigabitEthernet0` in `Mgmt-intf` with `10.255.12.20/24` and default route `10.255.12.1`.',
        'Apply `ACL-OOB-MGMT` with and without `vrf-also` and observe SSH behavior from `10.255.1.50`.',
        'Shut down VPN 0 WAN interfaces and confirm OOB SSH, SNMPv3 poll, and `show sdwan control connections` remain accessible.'
      ]
    },
    interviewQA: [
      { q: 'Can VPN 512 routes ever be advertised across the Cisco Catalyst SD-WAN overlay via OMP?', a: 'B1-B2: No, VPN 512 is strictly local to the device for out-of-band management and is never sent over OMP. Senior Detail: Even though vManage can configure interfaces and static routes inside VPN 512 via templates, the SD-WAN daemon enforces architectural separation—no TLOC association, no IPsec encapsulation, and no OMP vRoute ingestion occur for VPN 512.', difficulty: 'Senior' },
      { q: 'Why do engineers frequently lock themselves out of SSH on `Mgmt-intf` after applying a standard VTY ACL?', a: 'B1-B2: They forget the `vrf-also` keyword, so IOS-XE rejects SSH sessions arriving from inside a VRF. Senior Detail: By default, `access-class <acl> in` on `line vty` only permits connections entering via the global routing table (VPN 0). Adding `vrf-also` extends the ACL evaluation to VRFs like `Mgmt-intf`; omitting it causes an immediate TCP RST/refusal even when the IP is permitted in the ACL.', difficulty: 'Senior' },
      { q: 'When a remote branch has no physical OOB network, how should you design management traffic safely?', a: 'B1-B2: Use a dedicated in-band management Service VPN (like VPN 99 or VPN 10) instead of exposing VPN 512 to user ports. Senior Detail: Run SNMP/syslog/TACACS+ over the encrypted IPsec overlay inside a restricted Management Service VPN enforced by centralized control policy (hub-and-spoke toward NOC/DC only), leaving `Mgmt-intf` reserved strictly for local technician laptop/crash-cart recovery.', difficulty: 'Principal' },
      { q: 'What is the operational danger of connecting `GigabitEthernet0` (`Mgmt-intf`) to a branch user switch VLAN?', a: 'B1-B2: It exposes router admin interfaces directly to untrusted user devices on the LAN. Senior Detail: If a user workstation is compromised, it gains direct Layer 2/3 adjacency to the router management plane, bypassing firewall inspection and centralized SD-WAN segmentation policies. Always place `Mgmt-intf` on a physically segregated OOB switch or dedicated management VRF firewall zone.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Systems and Interfaces Guide (VPN 512)', url: REFS.sdwanSysIf },
      { label: 'Cisco Catalyst SD-WAN Security Configuration Guide', url: REFS.sdwanSecurity }
    ]
  });

  // 3. Service VPN Segmentation
  addTopic(cisco, CAT, SUB_TRANSPORT, {
    id: 'sdwan5d1-vpn-service-segmentation',
    title: 'Service VPNs (VPN 1–511/513–65527): VRF Mapping, Corporate/OT/Guest/Voice Macro Segmentation',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect end-to-end macro segmentation across Corporate, OT/IoT, Guest, and Voice Service VPNs with deterministic numeric IDs, RT/VRF alignment to campus SD-Access VNs, and controlled DC firewall service chaining.',
    tags: ['SD-WAN', 'Service VPN', 'VRF', 'Macro Segmentation', 'OT', 'Guest', 'Voice'],
    overview: '**Service VPNs** (valid IDs `1–511` and `513–65527`, excluding reserved `0` and `512`) provide end-to-end Layer 3 virtual routing and forwarding (VRF) macro segmentation across the SD-WAN overlay. Each OMP vRoute carries its numeric VPN ID as a label, allowing routers to maintain completely isolated forwarding tables for Corporate (`VPN 10`), Voice (`VPN 20`), OT/Manufacturing (`VPN 30`), and Guest (`VPN 50`) over the exact same physical IPsec tunnels without hop-by-hop VRF-Lite configuration.',
    keyConcepts: [
      { term: 'Numeric Label Preservation Across the Overlay', detail: 'Data-plane packets inside IPsec/GRE tunnels carry a **VPN label** allocated by each egress router and advertised via OMP. At the remote branch, the decapsulating router switches the packet strictly into the matching Service VRF—never consulting VPN 0 or other Service VRFs.' },
      { term: 'Alignment With Campus VNs & DC VRFs', detail: 'Enterprise architects should publish a **global VPN-ID-to-VN mapping registry** (e.g., SD-WAN VPN 10 ↔ SD-Access `CORP_VN` ↔ DC BGP VRF `CORP-VRF` with consistent RD/RT conventions) so automation templates and firewall handoffs stay deterministic.' },
      { term: 'No Default Inter-VPN Routing', detail: 'Service VPNs cannot talk to one another directly on a cEdge router. Cross-VPN communication (e.g., Corporate user accessing an OT historian) must be deliberately stitched through an external firewall (service chaining or hub DC FW) or explicit route-leaking with zone-based firewall inspection.' }
    ],
    architectureDetails: [
      { term: 'Guest VPN Isolation & DIA Pattern', title: 'Guest VPN Isolation & DIA Pattern', detail: 'Avoid hauling Guest (`VPN 50`) internet traffic back to the data center unless regulatory inspection requires it. Instead, drop Guest into an isolated Service VPN with a **default route leaked to VPN 0 DIA** plus an OMP filter that blocks site-to-site Guest route exchange—turning the branch into a local internet breakout with zero east-west lateral movement.' },
      { term: 'Platform VRF Scale Limits', title: 'Platform VRF Scale Limits', detail: 'Although the SD-WAN protocol supports thousands of VPN IDs, physical hardware platforms (especially older ISR 4000 / C8200 / C8300 branches) enforce strict caps on active VRFs, OMP routes per VRF, and FIB/TCAM entries. Keep enterprise macro-segments lean (typically 4–16 core VPNs) and use micro-segmentation (SGT/ZBFW) inside VPNs rather than creating a VPN per department.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Changing a Service VPN ID on a live router is **disruptive**: it tears down the VRF, drops all connected SVIs/subinterfaces, and forces BGP/OSPF/DHCP re-provisioning. Treat VPN ID allocation as immutable architecture once deployed in production.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Migrate subnets to a new Service VPN ID by provisioning the new VRF/subinterface alongside the legacy one, validating OMP advertisement and DC firewall handoff, then cutting over LAN gateway/SVI in a scheduled window with the old VPN held inactive for 24-hour rollback.' }
    ],
    cliConfigs: [
      {
        title: 'Multi-VRF Service VPN Mapping on cEdge (Simulated evidence)',
        label: 'Multi-VRF Service VPN Mapping on cEdge (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
vrf definition 10
 description CORP-DATA
 rd 1:10
 address-family ipv4
  route-target export 1:10
  route-target import 1:10
 exit-address-family
!
vrf definition 30
 description OT-INDUSTRIAL
 rd 1:30
 address-family ipv4
  route-target export 1:30
  route-target import 1:30
 exit-address-family
!
interface GigabitEthernet0/0/2.10
 encapsulation dot1Q 10
 vrf forwarding 10
 ip address 10.10.10.1 255.255.255.0
!
interface GigabitEthernet0/0/2.30
 encapsulation dot1Q 30
 vrf forwarding 30
 ip address 10.30.10.1 255.255.255.0`
      },
      {
        title: 'Service VPN OMP Isolation Verification (Simulated evidence)',
        label: 'Service VPN OMP Isolation Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip vrf brief
show sdwan omp routes vpn 10 | include 10.10.
show sdwan omp routes vpn 30 | include 10.30.
show ip route vrf 10 10.30.10.0
! Expected: % Network not in table (strict macro isolation)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip vrf brief` displays `10` and `30` bound to `.10` and `.30` subinterfaces. `show ip route vrf 10 10.30.10.0` returns `% Network not in table`, confirming zero unintended inter-VPN leakage.',
    troubleshooting: [
      {
        symptom: 'Branch Corporate hosts (`VPN 10`) can reach DC `VPN 10`, but OT hosts (`VPN 30`) have zero routes in `show sdwan omp routes vpn 30`',
        causes: ['`VPN 30` is missing from the site `advertise` list under `router omp` or centralized control policy drops `vpn 30` routes.', 'DC hub router has not defined `vrf definition 30` and subinterface handoff toward the DC core.'],
        resolution: ['Verify `show sdwan running-config sdwan | section omp` includes `vpn 30` route advertisement.', 'Check vSmart `show omp routes vpn 30` to isolate whether the route was dropped on branch export, vSmart policy, or hub import.']
      },
      {
        symptom: 'Guest users in `VPN 50` at Branch A can ping Guest hosts at Branch B',
        causes: ['Full-mesh default SD-WAN topology enabled for `VPN 50` without a centralized control policy blocking peer-to-peer Guest exchange.'],
        resolution: ['Apply a centralized control policy matching `vpn-list GUEST` and `action reject` for branch-to-branch route advertisement, keeping only local DIA exit active.']
      }
    ],
    labExercise: {
      title: 'Lab: Four-VPN Enterprise Segmentation Blueprint',
      objectives: ['Design VPN 10/20/30/50 macro-segmentation with distinct topologies', 'Validate isolated RIBs and Guest DIA breakout'],
      steps: [
        'Define VRFs `10` (Corp, full-mesh), `20` (Voice, full-mesh), `30` (OT, hub-and-spoke via DC FW), and `50` (Guest, local DIA only).',
        'Verify `show ip route vrf 10` contains zero `VPN 30` or `VPN 50` prefixes.',
        'Trace a packet from `10.30.10.10` (Branch OT) to `10.30.200.10` (DC OT) and confirm the SD-WAN tunnel carries the VPN 30 label.'
      ]
    },
    interviewQA: [
      { q: 'Why shouldn’t an enterprise create 100+ Service VPNs—one per department or team—in Cisco SD-WAN?', a: 'B1-B2: Too many VPNs waste router memory and make troubleshooting hard. Senior Detail: Every Service VPN multiplies VRF tables, routing protocol instances, OMP label allocations, subinterfaces, and DC firewall handoffs. Best practice uses macro-segmentation (4–16 VPNs by trust zone: Corp, OT, Voice, Guest, PCI) and handles fine-grained department/user rules via micro-segmentation (SGTs or Zone-Based Firewall).', difficulty: 'Senior' },
      { q: 'How does the receiving edge router know which Service VRF an incoming IPsec packet belongs to?', a: 'B1-B2: Each packet carries a VPN label assigned by the destination router and shared via OMP. Senior Detail: The egress cEdge allocates a numeric label per Service VPN (visible in `show sdwan omp routes`) and advertises it with each vRoute. The ingress router pushes that label inside the ESP/GRE encapsulation; upon decryption, the egress router performs a direct label-to-VRF lookup.', difficulty: 'Senior' },
      { q: 'If two devices sit in different Service VPNs (`VPN 10` and `VPN 30`), what is the safest way to allow specific traffic between them?', a: 'B1-B2: Send the traffic through a stateful firewall instead of letting the routers connect the VPNs directly. Senior Detail: Keep Service VPNs isolated across the WAN and inspect inter-VPN flows at a central data center firewall (service chaining or hub handoff) or via localized ZBFW/route-leaking only when low-latency local breakout justifies the operational complexity.', difficulty: 'Principal' },
      { q: 'Which VPN IDs are permanently reserved and cannot be assigned as Service VPNs?', a: 'B1-B2: VPN 0 (transport) and VPN 512 (out-of-band management). Senior Detail: Valid Service VPN IDs span `1–511` and `513–65527`. VPN 0 holds underlay WAN transports and control-plane sockets, while VPN 512 is exclusively for non-routed, local OOB management (`Mgmt-intf`).', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Systems and Interfaces Guide (Service VPNs)', url: REFS.sdwanSysIf },
      { label: 'Cisco Catalyst SD-WAN Design Guide — Segmentation', url: REFS.sdwanCvd }
    ]
  });

  // 4. Tunnel Interface Security Options
  addTopic(cisco, CAT, SUB_TRANSPORT, {
    id: 'sdwan5d1-vpn-tunnel-interface-opts',
    title: 'Tunnel Interface Security Options: allow-service, Color, Encapsulation & Control Flags',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Harden SD-WAN WAN tunnel interfaces by applying least-privilege `allow-service` policies, explicit encapsulation modes, and deterministic control-connection guardrails against unauthorized plane exposure.',
    tags: ['SD-WAN', 'Tunnel Interface', 'allow-service', 'Hardening', 'DTLS', 'TLS'],
    overview: 'Under `sdwan interface <name> tunnel-interface`, the **tunnel interface options** act as a built-in, hardware-accelerated control-plane firewall on every WAN link. Flags such as `allow-service` (`dhcp`, `dns`, `icmp`, `ssh`, `snmp`, `netconf`, `ntp`, `stun`, `bgp`, `ospf`) control which local services are reachable from the untrusted underlay, while `encapsulation ipsec`, `color`, `max-control-connections`, and `nat-refresh-interval` govern how overlay sessions form.',
    keyConcepts: [
      { term: 'Implicit Deny on WAN Services', detail: 'By default on public colors (`biz-internet`, `public-internet`), dangerous management protocols (`ssh`, `snmp`, `netconf`) are **denied** from the internet. Enabling `allow-service all` on a public ISP link exposes router SSH/SNMP directly to internet scanners—a critical security finding.' },
      { term: 'Service-Specific Dependencies', detail: '`allow-service dhcp` is required on DHCP-assigned ISP circuits; `allow-service dns` lets the router resolve vBond FQDN; `allow-service stun` is used when discovering public NAT mappings; `allow-service bgp` or `ospf` is required strictly on MPLS/PE links running underlay routing protocols.' },
      { term: 'Control Plane Guardrails (`max-control-connections`)', detail: '`max-control-connections 0` prevents a specific transport (e.g., an isolated MPLS link or metered LTE backup) from building DTLS/TLS sessions to vSmart/vManage while still allowing IPsec data-plane tunnels to form using controller info learned via another transport.' }
    ],
    architectureDetails: [
      { term: 'Public vs Private Color Defaults', title: 'Public vs Private Color Defaults', detail: 'On `biz-internet` / `public-internet` links, restrict `allow-service` strictly to `dhcp` (if needed), `dns`, `icmp` (optional for troubleshooting), and `stun`. Never enable `sshd`, `netconf`, or `snmp` on public transports; keep management access inside VPN 512 or a private Service VPN.' },
      { term: 'Tunnel Encapsulation & Preference', title: 'Tunnel Encapsulation & Preference', detail: 'Production networks standardize on `encapsulation ipsec` (default AES-GCM-256). Avoid `encapsulation gre` unless a specific legacy requirement dictates unencrypted transport over a private MPLS circuit—and note that IPsec weight/preference can bias ECMP selection when both exist.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Disabling `allow-service dhcp` on a DHCP-assigned ISP interface stops lease renewals and drops the circuit at T1/T2 lease expiry. Disabling `allow-service bgp` on an MPLS link running eBGP tears down the underlay peer immediately.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Push `allow-service` hardening via vManage feature templates so the automatic 5-minute connectivity rollback reverts any change that accidentally breaks DTLS/TLS or DHCP/BGP underlay reachability.' }
    ],
    cliConfigs: [
      {
        title: 'Hardened Public ISP vs MPLS Tunnel Interface (Simulated evidence)',
        label: 'Hardened Public ISP vs MPLS Tunnel Interface (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
sdwan
 interface GigabitEthernet0/0/0
  tunnel-interface
   encapsulation ipsec
   color biz-internet
   allow-service all
   no allow-service bgp
   no allow-service dhcp
   no allow-service dns
   no allow-service icmp
   no allow-service sshd
   no allow-service netconf
   no allow-service ntp
   no allow-service ospf
   no allow-service stun
   no allow-service snmp
   allow-service dns
   allow-service icmp
 !
 interface GigabitEthernet0/0/1
  tunnel-interface
   encapsulation ipsec
   color mpls restrict
   no allow-service sshd
   no allow-service netconf
   allow-service bgp
   max-control-connections 0`
      },
      {
        title: 'Verify Active Tunnel-Interface Flags (Simulated evidence)',
        label: 'Verify Active Tunnel-Interface Flags (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan running-config sdwan
show sdwan control local-properties | include interface|color|max-control|allow`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `Gi0/0/0` (`biz-internet`) permits only `dns` and `icmp` (all management protocols disabled), while `Gi0/0/1` (`mpls restrict`) permits `bgp` and sets `max-control-connections 0` so no DTLS sessions traverse the private MPLS link.',
    troubleshooting: [
      {
        symptom: 'Branch router drops offline exactly 12 hours after a security-hardening template push on a cable/DHCP ISP link',
        causes: ['Template disabled `allow-service dhcp`, blocking unicast/broadcast DHCP lease renewal packets.'],
        resolution: ['Re-enable `allow-service dhcp` on the ISP tunnel-interface; verify lease timer via `show dhcp lease`.']
      },
      {
        symptom: 'vBond FQDN fails to resolve after reboot on a router with hardened `biz-internet` interface',
        causes: ['`allow-service dns` was disabled without another transport capable of resolving vBond FQDN.'],
        resolution: ['Re-enable `allow-service dns` on VPN 0 internet transport or configure static IP fallback if DNS is restricted by policy.']
      }
    ],
    labExercise: {
      title: 'Lab: Least-Privilege Tunnel Interface Audit',
      objectives: ['Audit `allow-service` flags on public ISP vs MPLS interfaces', 'Confirm `sshd` is unreachable on public WAN IP'],
      steps: [
        'Inspect `show sdwan running-config sdwan` and list every permitted `allow-service` protocol on Gi0/0/0.',
        'Attempt SSH to `198.51.100.2` from an external test host and verify drop behavior.',
        'Set `max-control-connections 0` on MPLS (`Gi0/0/1`) and confirm IPsec data tunnels still form via TLOC advertised over ISP1.'
      ]
    },
    interviewQA: [
      { q: 'Why is `allow-service all` considered a critical vulnerability on a public `biz-internet` interface?', a: 'B1-B2: It opens management services like SSH, SNMP, and NETCONF directly to the public internet. Senior Detail: Tunnel-interface `allow-service` acts as an implicit WAN firewall for local-in packets on cEdge. Enabling `all` turns off that protection, exposing control/management daemons to brute-force attacks and CVE scanning from untrusted internet hosts.', difficulty: 'Senior' },
      { q: 'If `max-control-connections 0` is configured on an MPLS link, can that MPLS link still carry IPsec data-plane traffic?', a: 'B1-B2: Yes, it only stops controller connections, not user data tunnels. Senior Detail: The router still advertises its MPLS TLOC to vSmart via the secondary ISP control connection. Remote peers learn that MPLS TLOC via OMP and build direct IPsec/BFD data tunnels over the MPLS underlay—useful when controllers are only reachable over public internet.', difficulty: 'Principal' },
      { q: 'Why does `no allow-service all` sometimes look redundant next to individual `allow-service` lines in cEdge running-config?', a: 'B1-B2: IOS-XE renders explicit `no allow-service <proto>` lines under `tunnel-interface` so the effective policy is unambiguous. Senior Detail: When troubleshooting, never trust a single glance at `allow-service all`; always check the full stanza or `show sdwan control local-properties` to verify exact effective flags, as specific `no allow-service` overrides take precedence.', difficulty: 'Senior' },
      { q: 'Which `allow-service` protocol is silently required for vEdge/cEdge routers behind carrier NAT to discover their public IP?', a: 'B1-B2: `stun` (plus `dns` to resolve the vBond hostname). Senior Detail: SD-WAN uses STUN-like mechanisms against vBond during control-plane bring-up to discover external NAT IP/port mappings. Blocking `stun` or UDP 12346 breaks NAT traversal and leaves the edge unable to advertise a usable public TLOC.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Security Guide (Control Plane Protection)', url: REFS.sdwanSecurity },
      { label: 'RFC 5389 — Session Traversal Utilities for NAT (STUN)', url: REFS.rfc5389 }
    ]
  });

  // 5. TLOC Anatomy & Colors
  addTopic(cisco, CAT, SUB_TRANSPORT, {
    id: 'sdwan5d1-tloc-anatomy-colors',
    title: 'TLOC Anatomy (System IP, Color, Encapsulation): Public vs Private Colors & Path Semantics',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Master the 3-tuple Transport Locator (TLOC) identity and how public vs private color semantics govern IP address selection, NAT traversal, and automatic full-mesh tunnel creation across heterogeneous WANs.',
    tags: ['SD-WAN', 'TLOC', 'Color', 'System IP', 'Encapsulation', 'NAT'],
    overview: 'A **TLOC (Transport Locator)** is the unique next-hop identifier for an SD-WAN overlay tunnel endpoint, defined by the exact 3-tuple **`(System IP, Color, Encapsulation)`**. Unlike traditional IPsec VPNs where peers are bound tightly to static public IP addresses, TLOCs decouple overlay identity from transient ISP IPs—allowing DHCP/NAT circuits to move IPs seamlessly while OMP continues referencing the stable 3-tuple.',
    keyConcepts: [
      { term: 'The 3-Tuple Identity', detail: '`System IP` (unique router ID, RFC 1918, never routed in underlay), `Color` (logical transport label like `biz-internet` or `mpls`), and `Encapsulation` (`ipsec` or `gre`). Changing any single element creates a **distinct TLOC** and triggers new OMP/BFD sessions.' },
      { term: 'Public Colors vs Private Colors', detail: 'Public colors (`default`, `biz-internet`, `public-internet`, `3g`, `lte`, `blue`, `gold`, `green`, `red`, `silver`, `bronze`) expect peers to reach them via their **Public IP** (post-NAT). Private colors (`mpls`, `metro-ethernet`, `private1`–`private6`) expect reachability via their **Private IP** (pre-NAT) without NAT traversal assumptions.' },
      { term: 'Color Naming Rules & Symmetry', detail: 'Color names are **globally significant** control-plane labels, not cosmetic descriptions. Using `mpls` on a public broadband circuit tells vSmart to advertise the router’s private RFC 1918 IP to peers—breaking internet tunnel establishment instantly.' }
    ],
    architectureDetails: [
      { term: 'Same-Color vs Cross-Color Mesh Behavior', title: 'Same-Color vs Cross-Color Mesh Behavior', detail: 'Without the `restrict` flag, SD-WAN attempts a **full mesh** between every reachable public TLOC and every other public TLOC (e.g., `biz-internet` ↔ `public-internet` ↔ `lte`), and between every private TLOC and every other private TLOC. Understanding this default mesh explosion is critical when sizing BFD sessions on hub routers.' },
      { term: 'TLOC Attribute Richness', title: 'TLOC Attribute Richness', detail: 'Beyond the 3-tuple key, each OMP TLOC route advertises metadata: Private IP/Port, Public IP/Port, Carrier (`default`, `carrier1`–`carrier8`), Preference, Weight, Site ID, Tag, and Encapsulation parameters (IPsec SPI, encryption key/auth, anti-replay window).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Changing a router’s `system-ip` or WAN `color` causes an immediate **TLOC teardown and re-registration** with vSmart, invalidating active BFD sessions and temporarily dropping all overlay traffic across that transport. Never repurpose a color label across unrelated provider types.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Document the exact `(System IP, Color, Encapsulation)` matrix before migration. Keep old color assignments active on one circuit while changing the second circuit under vManage rollback protection so control connectivity remains intact.' }
    ],
    cliConfigs: [
      {
        title: 'Inspecting Local & Remote TLOCs via OMP (Simulated evidence)',
        label: 'Inspecting Local & Remote TLOCs via OMP (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp tlocs detail | include tloc|private|public|carrier|status|encap
show sdwan control local-properties | include system-ip|color|public-ip|private-ip`
      },
      {
        title: 'Example Public vs Private Color Config (Simulated evidence)',
        label: 'Example Public vs Private Color Config (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
system
 system-ip 10.255.0.11
 site-id 101
!
sdwan
 interface GigabitEthernet0/0/0
  tunnel-interface
   encapsulation ipsec
   color biz-internet
 !
 interface GigabitEthernet0/0/1
  tunnel-interface
   encapsulation ipsec
   color mpls restrict`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan omp tlocs detail` lists `(10.255.0.11, biz-internet, ipsec)` advertising public IP `198.51.100.2` (status `installed,C,R`) and `(10.255.0.11, mpls, ipsec)` advertising private IP `10.250.1.2` (status `installed,C,R`).',
    troubleshooting: [
      {
        symptom: 'Broadband DIA link behind carrier NAT shows BFD `down` to all other sites even though DTLS control is `up`',
        causes: ['Engineer accidentally configured a **private color** (e.g., `private1` or `mpls`) on a NATed internet circuit, causing peers to attempt IPsec to an unroutable RFC 1918 IP.'],
        resolution: ['Change the interface color to a **public color** (`biz-internet` or `public-internet`) so vSmart advertises the post-NAT public IP discovered via vBond STUN.']
      },
      {
        symptom: 'OMP shows two conflicting TLOC entries after replacing an edge router',
        causes: ['Old and new routers briefly reused the same `system-ip` before old control sessions timed out.'],
        resolution: ['Ensure every edge router has a globally unique `system-ip`; confirm stale control sessions cleared on vSmart via `show control connections`.']
      }
    ],
    labExercise: {
      title: 'Lab: TLOC 3-Tuple & Public/Private Color Behavior',
      objectives: ['Observe OMP TLOC route attributes for public vs private colors', 'Demonstrate how color misclassification breaks tunnel formation'],
      steps: [
        'Run `show sdwan omp tlocs detail` on a dual-WAN branch (`biz-internet` + `mpls`) and record Private IP vs Public IP.',
        'Temporarily change `biz-internet` to `private1` on a NATed lab router and observe which IP remote peers attempt to reach in `show sdwan bfd sessions`.',
        'Revert to `biz-internet` and confirm BFD returns `up`.'
      ]
    },
    interviewQA: [
      { q: 'What three values uniquely define a Cisco SD-WAN TLOC?', a: 'B1-B2: System IP, Color, and Encapsulation. Senior Detail: Together `(System IP, Color, Encapsulation)` act as the BGP-style next-hop key for OMP vRoutes. Changing the physical ISP IP under DHCP does not change the TLOC identity—only the TLOC attribute fields update via OMP.', difficulty: 'Senior' },
      { q: 'What is the operational difference between a public color and a private color in SD-WAN?', a: 'B1-B2: Public colors use the external NAT IP for tunnels, while private colors use the local private IP. Senior Detail: Peers talking to a public color (`biz-internet`, `public-internet`, `lte`) send ESP/UDP packets toward the STUN-discovered Public IP/Port. Peers talking to a private color (`mpls`, `private1`–`private6`) target the Private IP/Port directly, assuming private L3 reachability without NAT.', difficulty: 'Senior' },
      { q: 'Why should `system-ip` never be configured as an interface IP address that needs to be routed in the underlay?', a: 'B1-B2: It is purely a logical router identifier, similar to an OSPF Router ID. Senior Detail: Using a dedicated non-routed RFC 1918 block (e.g., `10.255.0.0/16`) guarantees `system-ip` stability across circuit migrations, carrier swaps, and site renumbering, avoiding unnecessary control-plane churn.', difficulty: 'Senior' },
      { q: 'When are two TLOCs considered distinct even if they live on the exact same router and WAN interface?', a: 'B1-B2: If they use different encapsulations, such as IPsec and GRE. Senior Detail: Although rare, configuring dual encapsulation (`ipsec` and `gre`) on one interface creates two TLOC 3-tuples sharing System IP and Color while differing in Encapsulation—each carries its own OMP entry and BFD session.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Systems and Interfaces Guide (TLOC)', url: REFS.sdwanSysIf },
      { label: 'Cisco Catalyst SD-WAN Design Guide (Colors & Transports)', url: REFS.sdwanCvd }
    ]
  });

  // 6. TLOC Color restrict Flag
  addTopic(cisco, CAT, SUB_TRANSPORT, {
    id: 'sdwan5d1-tloc-restrict-matrix',
    title: 'TLOC Color `restrict` Flag: Preventing Cross-Transport Mesh & Asymmetric Hairpins',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Apply the TLOC `restrict` flag precisely to eliminate futile cross-color BFD attempts, prevent asymmetric MPLS-to-ISP tunnel hairpins, and reduce hub router tunnel scale.',
    tags: ['SD-WAN', 'TLOC', 'restrict', 'Color Matrix', 'BFD Scale', 'MPLS'],
    overview: 'By default, a Cisco SD-WAN router tries to build IPsec/BFD tunnels from every **color** to every **other color** advertised by remote peers. In real enterprise WANs, `mpls` cannot route directly to `biz-internet` (unless a dedicated inter-carrier gateway exists). Applying the **`restrict`** flag tells the router: *“Build tunnels using this TLOC **only** to remote TLOCs with the exact same color.”*',
    keyConcepts: [
      { term: 'Strict Same-Color Pairing', detail: 'When `color mpls restrict` is configured on an edge interface, it attempts BFD/IPsec sessions **only** with remote `mpls` TLOCs—never with `biz-internet`, `public-internet`, or `lte`.' },
      { term: 'Default Behavior Without `restrict`', detail: 'Without `restrict`, a router with `mpls` + `biz-internet` tries to build **4 tunnels** to another dual-WAN site (`mpls↔mpls`, `inet↔inet`, `mpls↔inet`, `inet↔mpls`). Half of those immediately fail into `down` state, polluting `show sdwan bfd sessions` and burning control-plane CPU on hub routers with 1,000+ branches.' },
      { term: 'Private-to-Public Gateway Exceptions', detail: 'The **only** case where you deliberately omit `restrict` on a private color is when an MPLS provider offers an explicit Internet/Cloud interconnect or when a `private1` transport truly shares L3 reachability with `private2`.' }
    ],
    architectureDetails: [
      { term: 'Hub Tunnel Scaling Impact', title: 'Hub Tunnel Scaling Impact', detail: 'At 500 dual-WAN branches connecting to a dual-WAN hub, omitting `restrict` doubles the attempted BFD matrix from 1,000 expected tunnels to 2,000 (half permanently `down`). Applying `restrict` on `mpls` cuts unnecessary SA negotiation retries and clarifies NOC alerting.' },
      { term: 'Asymmetric Policy Risk With `restrict`', title: 'Asymmetric Policy Risk With `restrict`', detail: 'Remember that `restrict` is **bidirectional in effect**: if Branch A has `color mpls restrict` and Branch B omits `restrict` on `mpls`, Branch A will refuse to form `mpls↔biz-internet` tunnels with Branch B—good for determinism, but always configure `restrict` consistently via shared vManage templates.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never apply `restrict` blindly to `biz-internet` if remote branches use `public-internet` or `lte` as their public color! Doing so immediately drops **all** cross-ISP public-to-public tunnels (e.g., `biz-internet ↔ public-internet` and `biz-internet ↔ lte`) and causes an immediate WAN outage.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before adding `restrict` to any color, run `show sdwan bfd sessions | include up` across a sample of hub and branch routers to verify zero currently `up` cross-color tunnels rely on that color. Roll back by removing `restrict` under the `tunnel-interface` template.' }
    ],
    cliConfigs: [
      {
        title: 'Recommended Dual-WAN Color Restrict Configuration (Simulated evidence)',
        label: 'Recommended Dual-WAN Color Restrict Configuration (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
sdwan
 interface GigabitEthernet0/0/0
  tunnel-interface
   encapsulation ipsec
   color biz-internet
   ! NO restrict here so biz-internet meshes with public-internet & lte
 !
 interface GigabitEthernet0/0/1
  tunnel-interface
   encapsulation ipsec
   color mpls restrict
   ! Restrict ensures mpls pairs ONLY with remote mpls TLOCs`
      },
      {
        title: 'Audit Cross-Color BFD Tunnels (Simulated evidence)',
        label: 'Audit Cross-Color BFD Tunnels (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan bfd sessions | include mpls|biz-internet|public-internet
show sdwan tunnel statistics`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan bfd sessions` shows `mpls ↔ mpls` `up` and `biz-internet ↔ biz-internet`/`lte` `up`, with zero permanently `down` `mpls ↔ biz-internet` entries cluttering the table.',
    troubleshooting: [
      {
        symptom: 'After enabling `restrict` on all WAN links, LTE backup branches can no longer reach the DC hub (`biz-internet`)',
        causes: ['Engineer applied `restrict` to `biz-internet` on the DC hub, blocking `biz-internet ↔ lte` and `biz-internet ↔ public-internet` tunnels.'],
        resolution: ['Remove `restrict` from public internet colors (`biz-internet`, `public-internet`, `lte`) on hubs and branches; keep `restrict` strictly on isolated private colors like `mpls`.']
      },
      {
        symptom: 'Two private MPLS networks from different carriers (`mpls` and `private1`) are intentionally linked via a carrier NNI, yet tunnels refuse to form',
        causes: ['`restrict` is enabled on both `mpls` and `private1`, forcing exact color match.'],
        resolution: ['Either standardize both onto the same color or remove `restrict` on both sides while documenting the NNI routing contract.']
      }
    ],
    labExercise: {
      title: 'Lab: Color Pairing Matrix & `restrict` Impact',
      objectives: ['Measure BFD session count with and without `mpls restrict`', 'Verify public color cross-mesh (`biz-internet` ↔ `lte`)'],
      steps: [
        'Configure Branch A (`biz-internet`, `mpls`) and Branch B (`public-internet`, `mpls`) without `restrict` and count total vs `up` BFD sessions.',
        'Add `restrict` to `mpls` on both routers and observe `down` cross-color entries disappear.',
        'Test adding `restrict` to `biz-internet` on Branch A, verify `biz-internet ↔ public-internet` drops, then revert immediately.'
      ]
    },
    interviewQA: [
      { q: 'What is the single most common production outage caused by misusing the TLOC `restrict` flag?', a: 'B1-B2: Putting `restrict` on `biz-internet` when other sites use `public-internet` or `lte`. Senior Detail: `restrict` enforces an exact string match on the color name. Public colors normally form a healthy cross-color mesh over the internet; adding `restrict` to `biz-internet` severs every tunnel to `public-internet`, `default`, and `lte` branches simultaneously.', difficulty: 'Senior' },
      { q: 'Why does leaving `restrict` off an isolated `mpls` interface hurt hub scalability even if traffic still flows?', a: 'B1-B2: The routers keep trying to build impossible tunnels between `mpls` and internet links, wasting memory and flooding logs. Senior Detail: Without `restrict`, each router attempts `mpls ↔ biz-internet` IPsec negotiations continuously, generating failed BFD entries, noisy SNMP traps, and unnecessary control/CPU churn at scale.', difficulty: 'Senior' },
      { q: 'If two branches have `private1` and `private2` over a single shared corporate WAN, what are your two valid options?', a: 'B1-B2: Either name them the same color or leave `restrict` off so they can mesh. Senior Detail: Using distinct colors *without* `restrict` enables cross-color tunnels when L3 reachability exists, while keeping color granularity for AAR policies (e.g., preferring `private1` for voice and `private2` for bulk data).', difficulty: 'Principal' },
      { q: 'Does `restrict` on one side stop a tunnel even if the remote peer does not have `restrict`?', a: 'B1-B2: Yes, both sides must agree to form a cross-color tunnel. Senior Detail: If Site A sets `mpls restrict`, Site A will neither initiate nor accept tunnel negotiations from a different color on Site B, ensuring deterministic enforcement.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Systems and Interfaces Guide (Color Restrict)', url: REFS.sdwanSysIf },
      { label: 'Cisco Catalyst SD-WAN Design Guide (TLOC Pairing)', url: REFS.sdwanCvd }
    ]
  });

  // 7. TLOC Extension (L2 vs L3)
  addTopic(cisco, CAT, SUB_TRANSPORT, {
    id: 'sdwan5d1-tloc-extension-l2-l3',
    title: 'TLOC Extension (L2 vs L3 GRE): Active/Active Branch Failover with Two WAN Edges',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Eliminate single-ISP blind spots on dual-router HA branches using L2 and L3 TLOC Extensions so both edge routers maintain independent BFD/IPsec tunnels across both WAN circuits.',
    tags: ['SD-WAN', 'TLOC Extension', 'L2', 'L3', 'Branch HA', 'Failover'],
    overview: 'In a classic dual-router HA branch, Router 1 terminates `ISP-1` (`biz-internet`) and Router 2 terminates `MPLS`. Without **TLOC Extension**, Router 1 has zero visibility into MPLS failures and loses all redundancy if ISP-1 drops while LAN traffic still targets Router 1 (forcing Service-side failover). **TLOC Extension** bridges or routes a WAN transport across an inter-router link so Router 1 can form its own native `mpls` tunnel via Router 2 and Router 2 can form its own native `biz-internet` tunnel via Router 1.',
    keyConcepts: [
      { term: 'L2 TLOC Extension', detail: 'The two extension interfaces share a subnet, either directly or through a Layer 2 switch. A private inter-edge VLAN can carry the extension. Provider addressing and the need for source NAT are separate questions.' },
      { term: 'L3 TLOC Extension', detail: 'A routed hop separates the extension endpoints on different subnets. The Cisco design uses GRE between IOS XE SD-WAN routers. Verify endpoint reachability and effective MTU. The IOS XE 17.x guide excludes IPv6 for this L3 case.' },
      { term: 'Zero Service-Side Hairpin Penalty for Overlay', detail: 'Because each router terminates both transports as its own local TLOCs, **AAR and per-tunnel failover** work locally on the active router before ever needing VRRP/OMP Service-side failover.' }
    ],
    architectureDetails: [
      { term: 'ISP Bandwidth & Oversubscription Risk', title: 'ISP Bandwidth & Oversubscription Risk', detail: 'During primary link failure, the inter-router link carries **double** the traffic (router A → router B → WAN). Provision the TLOC-extension link at least equal to the aggregate WAN throughput (typically 10G SFP+ between Catalyst 8300s) with proper MTU (+100 bytes headroom for IPsec + extension overhead).' },
      { term: 'Return path', title: 'Return path', detail: 'Trace the source address seen upstream. In this L2-adjacent example, the ISP has no return route for the private extension subnet. Check source translation at R1 and the return mapping. A routed private transport instead needs bidirectional reachability. NAT does not identify the extension type.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never connect a TLOC-extension interface through a branch user switch without a dedicated isolated VLAN/trunk. Misplacing an extended VPN 0 link onto a Service VPN VLAN creates a catastrophic routing bypass between user LANs and the public ISP.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before the pilot, save both device revisions and test OOB access. Stop if the native path is unhealthy. Drain the extended path, restore the borrowing edge revision, verify native BFD and service traffic, then restore the extending edge revision. Compare routes, translations and bidirectional transactions against the baseline. Verify session state explicitly because extended control connections may persist.' }
    ],
    cliConfigs: [
      {
        title: 'L2 TLOC Extension on Owning Router (R1) (Simulated evidence)',
        label: 'L2 TLOC Extension on Owning Router (R1) (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! R1 owns ISP1 (198.51.100.2/30) and extends it to R2 via Gi0/0/3.100
interface GigabitEthernet0/0/3.100
 description TLOC-EXT-ISP1-TO-R2
 encapsulation dot1Q 100
 ip address 172.16.100.1 255.255.255.252
 no shutdown
!
sdwan
 interface GigabitEthernet0/0/3.100
  tloc-extension GigabitEthernet0/0/0
!
! R1 allows NAT overload for R2's extended subnet
ip nat inside source list TLOC-EXT-NAT interface GigabitEthernet0/0/0 overload
ip access-list standard TLOC-EXT-NAT
 permit 172.16.100.0 0.0.0.3`
      },
      {
        title: 'L2 TLOC Extension on Borrowing Router (R2) (Simulated evidence)',
        label: 'L2 TLOC Extension on Borrowing Router (R2) (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface GigabitEthernet0/0/3.100
 description TLOC-EXT-ISP1-FROM-R1
 encapsulation dot1Q 100
 ip address 172.16.100.2 255.255.255.252
 no shutdown
!
interface Tunnel100
 ip unnumbered GigabitEthernet0/0/3.100
 tunnel source GigabitEthernet0/0/3.100
 tunnel mode sdwan
!
sdwan
 interface GigabitEthernet0/0/3.100
  tunnel-interface
   encapsulation ipsec
   color biz-internet
!
ip route 0.0.0.0 0.0.0.0 172.16.100.1`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan bfd sessions` on R2 shows **two** `up` tunnels: native `mpls` and extended `biz-internet` sourced from `172.16.100.2` (NATed to `198.51.100.2` by R1).',
    troubleshooting: [
      {
        symptom: 'R2’s extended `biz-internet` tunnel stays `down` even though R2 can ping R1’s `172.16.100.1` interface',
        causes: ['Missing `ip nat inside source` on R1 when ISP1 only routes `198.51.100.2/32`, dropping RFC 1918 packets sourced from `172.16.100.2`.', 'Missing `tloc-extension GigabitEthernet0/0/0` binding on R1.'],
        resolution: ['Verify `show ip nat translations` on R1 displays active UDP 12346 translations for `172.16.100.2`.', 'Confirm R1’s `sdwan interface GigabitEthernet0/0/3.100` binds `tloc-extension` to the active WAN interface.']
      },
      {
        symptom: 'TCP traffic stalls over the extended link while ICMP pings pass',
        causes: ['MTU mismatch on the inter-router dot1Q link carrying IPsec + GRE/subinterface overhead.'],
        resolution: ['Set physical MTU on inter-router trunk ports to `9000` (or at least `1600+`) and apply consistent TCP MSS clamping on tunnel interfaces.']
      }
    ],
    labExercise: {
      title: 'Lab: Dual-Router L2 TLOC Extension Failover',
      objectives: ['Build bidirectional L2 TLOC Extension between R1 (ISP1) and R2 (MPLS)', 'Validate active-router tunnel survivability when ISP1 fails'],
      steps: [
        'Configure `/30` VLAN 100 (`172.16.100.0/30`) for R1→R2 ISP1 extension and `/30` VLAN 200 (`172.16.200.0/30`) for R2→R1 MPLS extension.',
        'Verify both routers show 2 active TLOCs in `show sdwan omp tlocs`.',
        'Shut down R1’s ISP1 uplink and observe R1 continue forwarding overlay traffic via its extended MPLS TLOC without VRRP preemption.'
      ]
    },
    interviewQA: [
      { q: 'Does a private /30 between extension interfaces establish that this is L3 TLOC Extension?', a: 'B1-B2: No. Here the interfaces share one subnet. Senior Detail: Check the adjacency and trace the path. A switch carrying the same VLAN preserves L2 adjacency. Separate subnets across a routed hop require the L3 design with GRE. Check GRE reachability and MTU separately from ISP NAT.', difficulty: 'Principal' },
      { q: 'What problem happens on a dual-router HA branch without TLOC Extension when ISP1 drops?', a: 'B1-B2: The active router (R1) loses its WAN link completely, forcing a slower Service-side failover to R2. Senior Detail: Without TLOC Extension, R1 has zero MPLS visibility. It must rely on VRRP/OMP tracking to shift LAN traffic over to R2—adding convergence delay and preventing local AAR from steering voice cleanly across both transports on a single router.', difficulty: 'Senior' },
      { q: 'Why must the owning router’s physical ISP link handle NAT for the borrowing router’s public L2 TLOC Extension?', a: 'B1-B2: Because the ISP will drop private RFC 1918 packets sourced from the inter-router `/30`. Senior Detail: The borrowing router sources DTLS/IPsec packets from e.g. `172.16.100.2`. The owning router translates that source IP to its own public WAN IP (`198.51.100.2`) with unique source ports, allowing vBond STUN to learn distinct NAT bindings for both routers.', difficulty: 'Senior' },
      { q: 'What happens if the inter-router physical link used for TLOC Extension fails?', a: 'B1-B2: Both routers lose the *extended* TLOC, but keep their own direct native WAN circuit working. Senior Detail: Native `biz-internet` stays up on R1 and native `mpls` stays up on R2, gracefully degrading the branch from 4 logical TLOC paths to 2 while maintaining connectivity—provided the inter-router link isn’t also carrying the sole Service-side LAN path.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Design Guide — TLOC Extension', url: REFS.sdwanCvd },
      { label: 'Cisco Catalyst SD-WAN Systems and Interfaces Guide', url: REFS.sdwanSysIf }
    ]
  });

  // 8. Private Colors Behind Carrier NAT vs Public Colors
  addTopic(cisco, CAT, SUB_TRANSPORT, {
    id: 'sdwan5d1-tloc-carrier-nat-public',
    title: 'Private Colors Behind Carrier NAT vs Public Colors: `nat-refresh` & Tunnel Formation Rules',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Resolve double-NAT, CGNAT, and symmetric-NAT edge cases by engineering STUN/NAT-refresh timers, port-allocation predictability, and public-vs-private color selection.',
    tags: ['SD-WAN', 'Carrier NAT', 'CGNAT', 'nat-refresh', 'STUN', 'Symmetric NAT'],
    overview: 'When an edge router sits behind broadband NAT, ISP CGNAT, or an upstream firewall, its local interface IP is RFC 1918 (`192.168.1.2` or `100.64.x.x`) while the outside world sees a translated public IP/port. Cisco SD-WAN solves this using **vBond STUN discovery**, **public color semantics**, and periodic **`nat-refresh-interval`** keepalives—until **symmetric NAT** breaks direct branch-to-branch IPsec hole-punching.',
    keyConcepts: [
      { term: 'Full-Cone / Restricted NAT vs Symmetric NAT', detail: 'Under full-cone or port-restricted NAT, the external port learned by vBond matches the port seen by remote peers, allowing direct branch-to-branch IPsec. Under **symmetric NAT**, the ISP assigns a **different external port per destination IP**, breaking direct spoke-to-spoke hole-punching and requiring a non-NATed hub relay or `restrict`/hub-and-spoke topology.' },
      { term: '`nat-refresh-interval` Mechanics', detail: 'Default `nat-refresh-interval` is 5 seconds (`nat-refresh-interval 5`, max 60s). It sends lightweight UDP keepalives to vSmart/vBond to stop aggressive CGNAT/firewall UDP state tables (often 30–60s idle timeout) from expiring the router’s external port mapping.' },
      { term: 'Why Private Colors Bypass NAT Assumptions', detail: 'Private colors assume **zero NAT** along the underlay path and advertise their **Private IP/Port**. If a private color traverses carrier NAT unexpectedly, remote peers send ESP/UDP to an unroutable RFC 1918 IP and tunnels never establish.' }
    ],
    architectureDetails: [
      { term: 'Symmetric NAT + LTE/5G CGNAT Reality', title: 'Symmetric NAT + LTE/5G CGNAT Reality', detail: 'Many commercial LTE/5G carriers deploy aggressive **symmetric CGNAT** with 30-second UDP timers. Two LTE branches behind symmetric CGNAT **cannot** build a direct spoke-to-spoke IPsec tunnel; design them as hub-and-spoke toward a DC/cloud hub with a static public IP.' },
      { term: 'Diagnosing `nat-type` in Control Properties', title: 'Diagnosing `nat-type` in Control Properties', detail: 'Always inspect `show sdwan control local-properties` for `nat-type` (`E` = Endpoint Independent / Full-Cone, `N` = No NAT, `A` = Address Restricted, `P` = Port Restricted, `S` = Symmetric). A value of `S` on both branches is immediate mathematical proof that direct spoke-to-spoke tunnels will fail.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Increasing `nat-refresh-interval` above 30 seconds to save cellular bytes can cause stateful CGNAT/firewalls to drop UDP mappings silently, forcing repeated DTLS/TLS flaps and certificate re-authentication.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Keep `nat-refresh-interval` at the Cisco default (`5` seconds) unless packet-capture proves excessive overhead on ultra-low-bandwidth satellite links. Roll back symmetric-NAT topology changes by restoring hub-and-spoke OMP policy on vSmart.' }
    ],
    cliConfigs: [
      {
        title: 'Tuning nat-refresh-interval on Broadband/LTE (Simulated evidence)',
        label: 'Tuning nat-refresh-interval on Broadband/LTE (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8200) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
sdwan
 interface Cellular0/2/0
  tunnel-interface
   encapsulation ipsec
   color lte
   nat-refresh-interval 5
   allow-service dhcp
   allow-service dns
   allow-service stun`
      },
      {
        title: 'Check NAT Type & Discovered Public/Private TLOC Mapping (Simulated evidence)',
        label: 'Check NAT Type & Discovered Public/Private TLOC Mapping (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8200) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan control local-properties | include nat-type|public-ip|private-ip|port
show sdwan omp tlocs detail | include tloc|public|private`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan control local-properties` reports `nat-type E` (or `N`) on `biz-internet` with matching public/private ports. On LTE behind CGNAT, if `nat-type S` appears, spoke-to-hub tunnels stay `up` while direct spoke-to-spoke tunnels remain `down`.',
    troubleshooting: [
      {
        symptom: 'Spoke-to-hub IPsec tunnels stay `up` over LTE, but direct spoke-to-spoke tunnels between two LTE sites stay `down`',
        causes: ['Both LTE carriers deploy **symmetric NAT** (`nat-type S`), changing the external UDP port per destination IP.'],
        resolution: ['Confirm via `show sdwan control local-properties | include nat-type`. Change Service VPN topology for those sites to hub-and-spoke via centralized control policy on vSmart.']
      },
      {
        symptom: 'Control connections flap every ~90 seconds on a site behind an upstream enterprise firewall',
        causes: ['Firewall UDP session timeout is shorter than `nat-refresh-interval` or ALG (SIP/IPsec) mangles UDP 12346–12426 packets.'],
        resolution: ['Lower `nat-refresh-interval` to `5` seconds, disable firewall NAT-T/UDP ALG interference, and increase firewall UDP idle timeout to >=120s for SD-WAN ports.']
      }
    ],
    labExercise: {
      title: 'Lab: NAT-Type Verification & Hub-and-Spoke Fallback',
      objectives: ['Interpret `nat-type` codes in `show sdwan control local-properties`', 'Diagnose why symmetric NAT breaks direct branch-to-branch tunnels'],
      steps: [
        'Inspect `show sdwan control local-properties` across two broadband/LTE edge nodes and document `public-ip`, `public-port`, `private-ip`, `private-port`, and `nat-type`.',
        'Verify `nat-refresh-interval 5` is active on NATed tunnel interfaces.',
        'Trace control/data path behavior if a branch is re-homed behind a symmetric NAT firewall; confirm hub-and-spoke restores 100% reachability.'
      ]
    },
    interviewQA: [
      { q: 'Why do two branches behind symmetric NAT fail to build direct SD-WAN IPsec tunnels even when both can talk to the DC hub?', a: 'B1-B2: Symmetric NAT changes the external port for every destination, so the port vBond learned doesn’t work for the other branch. Senior Detail: When Branch A talks to vBond, the NAT assigns port `P1` and vBond advertises `P1` via OMP. When Branch A tries to talk directly to Branch B, the symmetric NAT allocates a brand-new port `P2`, which Branch B didn’t expect and drops. A static-IP hub solves this because branches always initiate outbound toward the hub’s known IP/port.', difficulty: 'Principal' },
      { q: 'What is the purpose of `nat-refresh-interval` on an SD-WAN tunnel interface?', a: 'B1-B2: It sends periodic keepalives so upstream NAT routers don’t forget the router’s UDP port mapping. Senior Detail: Default is 5 seconds. Aggressive CGNAT and enterprise firewalls expire idle UDP flows quickly; regular refreshes keep the NAT translation alive so unsolicited control/IPsec packets from peers and controllers continue matching the pinhole.', difficulty: 'Senior' },
      { q: 'Does changing `color` from `biz-internet` to `private1` fix NAT traversal issues?', a: 'B1-B2: No, it actually breaks NAT traversal completely. Senior Detail: Private colors instruct OMP to advertise the **pre-NAT private IP/port** instead of the STUN-discovered public IP/port. Behind any carrier NAT, peers would send packets to an unroutable RFC 1918 address.', difficulty: 'Senior' },
      { q: 'Which single command on cEdge immediately tells you whether a WAN link sits behind symmetric NAT?', a: 'B1-B2: `show sdwan control local-properties` looking at the `nat-type` field. Senior Detail: `N` indicates no NAT, `E` endpoint-independent, `A`/`P` address/port restricted, and `S` indicates symmetric NAT—instantly validating whether direct spoke-to-spoke tunneling is viable.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Design Guide — NAT Traversal', url: REFS.sdwanCvd },
      { label: 'RFC 5389 — STUN Protocol Specification', url: REFS.rfc5389 }
    ]
  });

  // 9. BFD Liveness Architecture
  addTopic(cisco, CAT, SUB_TRANSPORT, {
    id: 'sdwan5d1-bfd-liveness-architecture',
    title: 'BFD Over IPsec Tunnels: Echo/Control Mechanics, Loss/Latency/Jitter Measurement',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Explain how Cisco Catalyst SD-WAN repurposes BFD inside IPsec ESP tunnels for both binary tunnel liveness and continuous loss, latency, and jitter telemetry feeding Application-Aware Routing (AAR).',
    tags: ['SD-WAN', 'BFD', 'IPsec', 'Loss', 'Latency', 'Jitter', 'AAR'],
    overview: 'In classic routing, **BFD** (RFC 5880) is strictly a fast binary up/down protocol. In Cisco Catalyst SD-WAN, **BFD runs automatically inside every IPsec tunnel** (zero manual neighbor config required) and performs **two simultaneous jobs**: (1) rapid data-plane liveness detection to pull down dead TLOCs, and (2) active **synthetic probing** measuring per-tunnel **loss %, one-way/round-trip latency (ms), and jitter (ms)** over sliding poll intervals for AAR path selection.',
    keyConcepts: [
      { term: 'Zero-Config Automatic Mesh Probing', detail: 'Whenever two routers discover compatible TLOCs via OMP (matching colors or allowed cross-color), they negotiate IPsec SAs and automatically start BFD over UDP inside the encrypted tunnel—no `bfd` CLI neighbor list needed.' },
      { term: 'Echo vs Asynchronous Mode & Hardware Offload', detail: 'SD-WAN uses **BFD Echo/Control** packets carrying timestamps and sequence numbers so the sending router measures exact RTT/jitter/loss end-to-end across the IPsec tunnel. On Catalyst 8000 platforms, QFP/ASIC hardware processes BFD independently from heavy control-plane CPU loads.' },
      { term: 'Dual Purpose: Liveness vs SLA Telemetry', detail: 'A single dropped packet never drops a tunnel; `hello-interval × multiplier` declares a tunnel **down** (binary failover). Meanwhile, `app-route-poll-interval` (default 600,000 ms = 10 min) and `app-route-multiplier` (default 6) aggregate BFD probe counters into rolling SLA windows consumed by AAR policies.' }
    ],
    architectureDetails: [
      { term: 'Control Plane vs Data Plane Independence', title: 'Control Plane vs Data Plane Independence', detail: 'BFD runs strictly **peer-to-peer over the data plane**, never through vSmart. Even if every vManage/vSmart controller disappears (headless mode), BFD continues monitoring tunnels and triggering local TLOC/AAR failover.' },
      { term: 'BFD Overhead Budget at Scale', title: 'BFD Overhead Budget at Scale', detail: 'Each BFD packet inside IPsec is small (~100–130 bytes on wire), so at the default 1s `hello-interval` it uses <1 kbps per tunnel. However, on a hub with **2,000 tunnels**, dropping `hello-interval` to 100ms multiplies packet rate 10× (20,000 pps bidirectional) and can saturate hub QFP/CPU if sized carelessly.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never block internal BFD UDP/ESP probes with aggressive Service-side ACLs or rate-limiters on transit firewalls; dropping BFD packets tears down the entire SD-WAN tunnel even when TCP user traffic still passes.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Monitor `show sdwan bfd summary` and `show sdwan app-route stats` before and after any QoS or firewall change; keep QoS priority queue allocation reserved for BFD control traffic (`DSCP CS6`) so bulk congestion never starves liveness probes.' }
    ],
    cliConfigs: [
      {
        title: 'Inspect BFD Sessions, History & App-Route SLA Metrics (Simulated evidence)',
        label: 'Inspect BFD Sessions, History & App-Route SLA Metrics (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan bfd summary
show sdwan bfd sessions | include 10.255.0.|up|down
show sdwan bfd history | last 10
show sdwan app-route stats summary`
      },
      {
        title: 'Inspect Detailed BFD SLA Timers per Color (Simulated evidence)',
        label: 'Inspect Detailed BFD SLA Timers per Color (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan bfd sessions | include LOCAL|biz-internet|mpls
show sdwan running-config sdwan | section bfd`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan bfd summary` confirms `sessions-total` matches `sessions-up` across valid color pairs. `show sdwan app-route stats summary` shows real-time `loss`, `latency`, and `jitter` metrics per remote TLOC pair.',
    troubleshooting: [
      {
        symptom: 'BFD session flaps under heavy FTP/backup saturation on a 50 Mbps ISP circuit',
        causes: ['BFD control packets are competing in the default best-effort QoS class instead of priority/DSCP CS6, causing bufferbloat drops.'],
        resolution: ['Ensure QoS policies prioritize SD-WAN control/BFD traffic (`DSCP CS6` / `EF` or explicit control class) ahead of bulk TCP downloads, and verify shaping matches true ISP CIR.']
      },
      {
        symptom: 'AAR fails over **very slowly** (minutes) even though a circuit suffers 10% packet loss',
        causes: ['Default `app-route-poll-interval` (10 minutes) × `app-route-multiplier` (6) creates a massive 60-minute rolling average that smooths out short loss bursts.'],
        resolution: ['Tune `app-route-poll-interval` (e.g., 10000–60000 ms) and `app-route-multiplier` (e.g., 3–6) based on platform scale and business failover SLA.']
      }
    ],
    labExercise: {
      title: 'Lab: BFD Loss/Latency Injection & SLA Telemetry',
      objectives: ['Measure BFD SLA output under normal vs degraded WAN conditions', 'Distinguish binary BFD liveness down vs AAR SLA breach'],
      steps: [
        'Run `show sdwan bfd summary` and `show sdwan app-route stats summary` on a dual-WAN branch baseline.',
        'Inject 5% packet loss and 80ms latency on ISP1 via WAN emulator; verify BFD stays `up` (liveness) while `app-route stats` records SLA degradation.',
        'Increase loss to 100% and time how fast `show sdwan bfd history` logs the `down` transition.'
      ]
    },
    interviewQA: [
      { q: 'How does BFD in Cisco Catalyst SD-WAN differ from classic OSPF/BGP BFD?', a: 'B1-B2: SD-WAN BFD runs automatically inside IPsec tunnels and measures loss, latency, and jitter—not just up/down status. Senior Detail: Classic RFC 5880 BFD only notifies routing protocols of binary adjacency failure. SD-WAN extends BFD probes with sequence/timestamp tracking to populate rolling `app-route` SLA statistics consumed by AAR policies, while still handling rapid dead-TLOC teardown.', difficulty: 'Senior' },
      { q: 'Does BFD stop working if vSmart controllers go completely offline?', a: 'B1-B2: No, BFD runs directly between routers over the data plane. Senior Detail: During headless mode, routers retain their last known TLOCs and OMP routes until graceful restart timers expire, and BFD continues executing liveness detection and local AAR path switching autonomously.', difficulty: 'Senior' },
      { q: 'Why does heavy bulk upload traffic sometimes cause false BFD `down` events on broadband circuits?', a: 'B1-B2: Saturated queues delay or drop BFD packets until the dead timer expires. Senior Detail: Without egress shaping slightly below ISP CIR and strict QoS queuing for control/BFD traffic (`DSCP CS6`), deep FIFO ISP/router buffers introduce multi-second latency spikes that starve BFD echo replies.', difficulty: 'Principal' },
      { q: 'What is the practical difference between `bfd-multiplier` and `app-route-multiplier`?', a: 'B1-B2: `bfd-multiplier` decides when a tunnel is dead; `app-route-multiplier` decides how many poll intervals AAR averages before reacting to poor quality. Senior Detail: `hello-interval × multiplier` (default `1000ms × 7 = 7s`) declares the TLOC **down**. `app-route-poll-interval × app-route-multiplier` defines the sliding measurement window used to evaluate soft SLA breaches (loss/latency/jitter).', difficulty: 'Senior' }
    ],
    references: [
      { label: 'RFC 5880 — Bidirectional Forwarding Detection (BFD)', url: REFS.rfc5880 },
      { label: 'RFC 5881 — BFD for IPv4 and IPv6', url: REFS.rfc5881 },
      { label: 'Cisco Catalyst SD-WAN Policies Guide (BFD/AAR)', url: REFS.sdwanPolicies }
    ]
  });

  // 10. BFD Timer Tuning
  addTopic(cisco, CAT, SUB_TRANSPORT, {
    id: 'sdwan5d1-bfd-tuning-flaps',
    title: 'BFD Timer Tuning: `hello-interval`, `multiplier`, `app-route-multiplier` & Flap Dampening',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Calculate safe, transport-aware BFD hello/multiplier and AAR poll timers across fiber, MPLS, broadband, and LTE/satellite links to balance sub-second convergence against false flap storms.',
    tags: ['SD-WAN', 'BFD', 'Timer Tuning', 'hello-interval', 'multiplier', 'Flap Dampening'],
    overview: 'Default SD-WAN BFD timers (`hello-interval 1000` ms, `multiplier 7` = **7-second** dead timer; `app-route-poll-interval 600000` ms = **10 min**, `app-route-multiplier 6`) are intentionally conservative to prevent false flaps across noisy consumer ISPs. Enterprise architects tune timers **per color**—faster on clean MPLS/fiber, looser on high-jitter LTE/satellite—and shorten `app-route` polling so AAR reacts in tens of seconds rather than an hour.',
    keyConcepts: [
      { term: 'Per-Color Timer Profiles', detail: 'Apply distinct `bfd color <name>` settings: e.g., `mpls` (`hello-interval 300`, `multiplier 5` = 1.5s), `biz-internet` (`hello-interval 1000`, `multiplier 5` = 5s), and `lte` (`hello-interval 2000`, `multiplier 7` = 14s) so jitter on cellular never flaps like fiber.' },
      { term: 'AAR Reaction Time Math', detail: 'AAR detects a sustained SLA violation after **`app-route-poll-interval × app-route-multiplier`** (default `600s × 6 = 3,600s`!). Setting `poll-interval 60000` ms (1 min) × `app-route-multiplier 3` brings worst-case detection to **3 minutes** (or `10000 ms × 6 = 60s` on critical voice WANs).' },
      { term: 'Flap Dampening & `pmtu-discovery` Interaction', detail: 'Overly aggressive BFD timers (<300ms on public internet) trigger **route churn storms**: a 400ms micro-burst tears down a tunnel, shifts thousands of flows to backup, then flaps back 2 seconds later—breaking stateful TCP/voice worse than a brief retry.' }
    ],
    architectureDetails: [
      { term: 'Hub CPU / PPS Sizing Rule', title: 'Hub CPU / PPS Sizing Rule', detail: 'Before lowering `hello-interval` globally, multiply `(Total Hub Tunnels) × (1000 / hello-interval_ms) × 2` (Tx + Rx). A hub with 1,000 tunnels at `1000ms` handles 2,000 pps; at `100ms` it jumps to **20,000 pps**, threatening control-plane stability during peak bursts.' },
      { term: 'Asymmetric Timer Negotiation', title: 'Asymmetric Timer Negotiation', detail: 'Just like RFC 5880 BFD, two endpoints negotiate the **slower (higher)** `hello-interval` advertised by either peer. Remember this when tuning only one side: a hub with `1000ms` prevents a branch configured with `300ms` from probing faster than `1000ms`.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never drop `hello-interval` below `1000ms` on public broadband, LTE/5G, or GEO satellite circuits without 7-day baseline jitter telemetry proving the transport can sustain it.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Pilot tuned BFD profiles on 5–10 representative branches per carrier type for 48 hours, watching `show sdwan bfd history` for `Down` transitions per 24h before rolling out via vManage policy. Roll back by restoring the default `1000ms / 7` profile.' }
    ],
    cliConfigs: [
      {
        title: 'Per-Color BFD & App-Route Timer Tuning (Simulated evidence)',
        label: 'Per-Color BFD & App-Route Timer Tuning (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
sdwan
 app-route-multiplier 6
 app-route-poll-interval 10000
 color mpls
  hello-interval 300
  multiplier 5
  pmtu-discovery
 color biz-internet
  hello-interval 1000
  multiplier 5
  pmtu-discovery
 color lte
  hello-interval 2000
  multiplier 7
  pmtu-discovery`
      },
      {
        title: 'Validate Negotiated BFD Timers & Flap Count (Simulated evidence)',
        label: 'Validate Negotiated BFD Timers & Flap Count (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan bfd sessions | include tx-interval|multiplier|state
show sdwan bfd history | include down`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): MPLS sessions show `hello 300ms / mult 5` (1.5s detect), `biz-internet` shows `1000ms / mult 5` (5s detect), `lte` shows `2000ms / mult 7` (14s detect), and `app-route` averages 6×10s = **60s SLA window**.',
    troubleshooting: [
      {
        symptom: 'Configured `hello-interval 300` on branch MPLS, but `show sdwan bfd sessions` still displays `1000ms`',
        causes: ['Remote hub router is still configured with `hello-interval 1000`, and BFD negotiates the slower of the two values.'],
        resolution: ['Update the `color mpls` BFD profile symmetrically on both hub and branch templates.']
      },
      {
        symptom: 'Voice calls cut out briefly every 15 minutes even though ISP ping loss is <0.5%',
        causes: ['Aggressive `hello-interval 100` / `multiplier 3` (300ms) on public internet reacts violently to normal 350ms carrier micro-bursts.'],
        resolution: ['Relax `biz-internet` to `hello-interval 1000` and `multiplier 5` (5s), and let QoS handle sub-second jitter rather than tearing down the entire IPsec tunnel.']
      }
    ],
    labExercise: {
      title: 'Lab: BFD Timer Calculation & Flap Avoidance',
      objectives: ['Calculate hub PPS load for 3 candidate timer profiles', 'Observe negotiated timer behavior on mismatched endpoints'],
      steps: [
        'Compute bidirectional PPS for a 500-site dual-WAN hub at `1000ms`, `500ms`, and `200ms`.',
        'Configure `hello-interval 300` on Branch A and leave Hub at `1000ms`; verify negotiated `tx-interval` via `show sdwan bfd sessions`.',
        'Set `app-route-poll-interval 10000` and `app-route-multiplier 6`, then confirm SLA convergence matches ~60s.'
      ]
    },
    interviewQA: [
      { q: 'Why is the default `app-route-poll-interval` (10 min) × `app-route-multiplier` (6) almost always tuned down in production?', a: 'B1-B2: Because 60 minutes is far too slow for real voice or SaaS failover. Senior Detail: With defaults, AAR averages loss/latency/jitter across an hour before switching paths. Enterprises typically reduce `poll-interval` to `10,000–60,000 ms` with `multiplier 3–6` so soft-failure failover executes within 60–180 seconds without reacting to single-second blips.', difficulty: 'Senior' },
      { q: 'When two SD-WAN routers have different BFD `hello-interval` settings on the same color, which value wins?', a: 'B1-B2: The slower (larger) interval wins. Senior Detail: Per RFC 5880 negotiation, each peer uses the maximum of its own desired minimum Tx interval and the remote peer’s required minimum Rx interval, ensuring neither box is overwhelmed by probes faster than it can process.', difficulty: 'Senior' },
      { q: 'What metric should you check before approving `hello-interval 200` on a data center hub router?', a: 'B1-B2: Total active tunnel count and resulting packets-per-second (PPS) load on the hub. Senior Detail: A hub with 1,500 tunnels at `200ms` handles `15,000 pps` bidirectional just for BFD—plus encryption/decryption overhead. Always validate platform datasheet scale and keep jitter-prone public/LTE colors at `1000ms+`.', difficulty: 'Principal' },
      { q: 'Why can an overly aggressive BFD dead timer cause *worse* user experience than a 5-second timer?', a: 'B1-B2: It constantly flaps the tunnel on tiny internet hiccups, breaking active apps. Senior Detail: Tearing down a TLOC forces OMP/FIB re-convergence and mid-flow path switches across asymmetric ISP NAT states. A 3–5 second timer rides out transient micro-bursts while still recovering quickly from true circuit cuts.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Policies Guide (BFD Tuning)', url: REFS.sdwanPolicies },
      { label: 'RFC 5880 — Bidirectional Forwarding Detection', url: REFS.rfc5880 }
    ]
  });

  // 11. SD-WAN Data Plane IPsec
  addTopic(cisco, CAT, SUB_TRANSPORT, {
    id: 'sdwan5d1-ipsec-key-rotation-ike',
    title: 'SD-WAN Data Plane IPsec: Controller-Mediated Key Exchange, Rekeying & Anti-Replay Window',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Demystify Cisco SD-WAN’s zero-IKE IPsec architecture—where OMP/vSmart distributes symmetric keys over DTLS/TLS—and engineer rekeying intervals, Pairwise-Keying, and anti-replay window sizing for QoS environments.',
    tags: ['SD-WAN', 'IPsec', 'Key Rotation', 'Pairwise-Keying', 'Anti-Replay', 'AES-GCM-256'],
    overview: 'Unlike legacy DMVPN/IOS IPsec VPNs that run **IKEv1/IKEv2 (UDP 500/4500)** point-to-point between every pair of routers, Cisco Catalyst SD-WAN **completely eliminates IKE** in standard mode. Instead, each router generates its own local IPsec encryption key, uploads it to vSmart inside its authenticated **OMP TLOC route**, and vSmart reflects those keys to authorized peers—slashing tunnel bring-up time and scaling to thousands of sites with minimal negotiation overhead.',
    keyConcepts: [
      { term: 'Controller-Mediated Key Exchange (No IKE)', detail: 'Data-plane keys are generated locally using CSPRNG, encrypted inside the DTLS/TLS control session to vSmart, and carried as OMP TLOC attributes (`aes-gcm-256` default). Because control sessions use mutual X.509 certificate auth, data-plane peers trust each other immediately without Phase 1/Phase 2 handshakes.' },
      { term: 'Default Rekeying (`rekey 86400`)', detail: 'Every router rotates its local IPsec key automatically every **24 hours (`86400` seconds)** by default. Both old and new keys coexist during a brief overlap window so in-flight packets decrypt hitlessly without dropping user flows.' },
      { term: 'Anti-Replay Window & QoS Reordering', detail: 'IPsec ESP sequence numbers protect against packet-replay attacks. The default anti-replay window is **512 packets** (`replay-window 512`). When aggressive QoS prioritizes EF voice ahead of AF/BE data inside the **same** IPsec SA, bulk packets arrive out of sequence and get silently dropped as "replay errors" unless you expand the window (up to `4096`).' }
    ],
    architectureDetails: [
      { term: 'Pairwise-Keying (Enhanced Security / PFS)', title: 'Pairwise-Keying (Enhanced Security / PFS)', detail: 'Standard controller-mediated keying lets a compromised peer theoretically observe another peer’s public TLOC key material if sharing a single receiver key. Enabling **Pairwise-Keying** (`pairwise-keying`) triggers lightweight per-peer ECDH key exchanges (PFS) on top of SD-WAN—eliminating shared keys at the cost of slightly higher CPU during initial tunnel establishment.' },
      { term: 'SPI Lifecycle & Zero-Downtime Overlap', title: 'SPI Lifecycle & Zero-Downtime Overlap', detail: 'Each rekey increments the **SPI (Security Parameter Index)** and pushes an OMP TLOC update. Receivers keep the previous SPI active briefly (grace period) so packets already traversing high-latency WAN links decrypt cleanly during rotation.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Setting `replay-window` too low on high-bandwidth links (>1 Gbps) running multi-class QoS causes silent **TCP throughput collapse** via false anti-replay drops. Conversely, disabling anti-replay entirely fails PCI/ISO/NIST security audits.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Validate `show sdwan ipsec inbound-connections` and `show sdwan ipsec outbound-connections` after enabling `pairwise-keying` or changing `cipher`. Note: **all** peers sharing a TLOC color must support the configured cipher (`aes-gcm-256` vs `aes-256-cbc-integrity-sha1`).' }
    ],
    cliConfigs: [
      {
        title: 'IPsec Rekey, Cipher & Anti-Replay Tuning (Simulated evidence)',
        label: 'IPsec Rekey, Cipher & Anti-Replay Tuning (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
sdwan
 security
  ipsec
   rekey 86400
   replay-window 1024
   authentication-type ah-sha1-hmac sha1-hmac
   integrity-type ip-udp-esp esp
   pairwise-keying`
      },
      {
        title: 'Verify Active IPsec SAs, SPIs & Anti-Replay Drops (Simulated evidence)',
        label: 'Verify Active IPsec SAs, SPIs & Anti-Replay Drops (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan ipsec inbound-connections
show sdwan ipsec outbound-connections
show sdwan ipsec local-sa | include SPI|cipher|rekey
show crypto ipsec sa detail | include replay|pkts`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan ipsec local-sa` confirms `aes-gcm-256`, `rekey 86400`, and active SPI entries matching remote peers’ `outbound-connections`. Zero anti-replay drop increments occur during multi-queue QoS bursts.',
    troubleshooting: [
      {
        symptom: 'TCP bulk throughput collapses to a few Mbps while ping and voice remain clean on a 1 Gbps SD-WAN link',
        causes: ['Multi-queue QoS prioritizes EF voice over BE bulk inside the same IPsec SA, reordering packets beyond the default `512` anti-replay window.'],
        resolution: ['Inspect `show crypto ipsec sa detail` for `replay-window` drops; expand `replay-window` to `1024` or `4096` (per RFC 6479 guidance) under `sdwan security ipsec`.']
      },
      {
        symptom: 'A new branch fails to build IPsec tunnels to legacy routers after enabling `pairwise-keying`',
        causes: ['Peer device runs an older software release or mismatched `pairwise-keying` capability flag.'],
        resolution: ['Confirm all participating edge nodes support and enable `pairwise-keying` on matching versions, or revert to standard OMP-mediated keying during phased upgrades.']
      }
    ],
    labExercise: {
      title: 'Lab: Observing Hitless IPsec Key Rotation & Replay Window',
      objectives: ['Inspect live SPI and encryption parameters without IKE', 'Trigger a rekey and verify zero ping loss'],
      steps: [
        'Run `show sdwan ipsec local-sa` and record the active outbound SPI.',
        'Temporarily shorten `rekey` to `3600` (or trigger `request platform software sdwan ipsec rekey` in lab) and watch a continuous ping across the tunnel.',
        'Verify the new SPI appears in `show sdwan ipsec local-sa` and old SPI drains cleanly with zero packet drops.'
      ]
    },
    interviewQA: [
      { q: 'Why does Cisco Catalyst SD-WAN not need IKEv1/IKEv2 between every pair of branch routers?', a: 'B1-B2: Because vSmart distributes each router’s IPsec keys securely over the existing authenticated control plane. Senior Detail: Traditional DMVPN requires `O(N²)` IKE Phase 1/2 negotiations over UDP 500/4500. SD-WAN generates keys locally, advertises them as encrypted OMP TLOC attributes inside DTLS/TLS sessions to vSmart, and lets peers establish ESP tunnels instantly upon route receipt.', difficulty: 'Principal' },
      { q: 'What causes IPsec anti-replay drops on a healthy high-speed link carrying both voice and bulk traffic?', a: 'B1-B2: QoS sends voice packets ahead of big bulk packets, making the bulk packets look "out of order" to IPsec. Senior Detail: Inside a single ESP SA, sequence numbers increment strictly in arrival order. If EF voice bypasses hundreds of queued BE packets, those BE packets can fall outside the default `512`-packet anti-replay window at the receiver and get silently dropped. Raising `replay-window` to `1024–4096` resolves the false positives.', difficulty: 'Senior' },
      { q: 'What security benefit does `pairwise-keying` add on top of standard SD-WAN IPsec?', a: 'B1-B2: It gives every pair of routers its own unique encryption key instead of sharing one key across many peers. Senior Detail: In standard mode, a router uses a single receive key advertised via OMP for all peers talking to that TLOC. `pairwise-keying` adds per-peer ECDH/PFS key negotiation so compromising one branch router never exposes key material used by other branches.', difficulty: 'Principal' },
      { q: 'Why don’t scheduled 24-hour IPsec rekeys drop active TCP sessions?', a: 'B1-B2: The router keeps the old key active briefly alongside the new key during the switch. Senior Detail: When `rekey 86400` fires, a new SPI is advertised via OMP while the previous SPI stays installed in the inbound SA table during a grace overlap, allowing in-flight encrypted packets to decrypt smoothly.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Security Guide (IPsec & Pairwise Keying)', url: REFS.sdwanSecurity },
      { label: 'RFC 4303 — IP Encapsulating Security Payload (ESP)', url: REFS.rfc4303 },
      { label: 'RFC 6479 — IPsec Anti-Replay Algorithm without Bit Shifting', url: REFS.rfc6479 }
    ]
  });

  // 12. Overlay MTU, PMTUD & MSS Clamping
  addTopic(cisco, CAT, SUB_TRANSPORT, {
    id: 'sdwan5d1-mtu-pmtud-mss-clamping',
    title: 'Overlay MTU, IPsec Overhead Budget, PMTUD & TCP MSS Clamping Across Mixed Transports',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Calculate exact per-packet IPsec/NAT-T/VLAN/PPPoE overhead budgets across mixed WAN circuits and deploy deterministic PMTUD + TCP MSS clamping to eliminate silent blackhole stalls.',
    tags: ['SD-WAN', 'MTU', 'PMTUD', 'TCP MSS', 'IPsec Overhead', 'Fragmentation'],
    overview: 'Overlay encapsulation adds **54–90+ bytes** to every packet (IP header + UDP NAT-T + ESP header + IV + ICV + padding + optional PPPoE/QinQ). On a standard `1500`-byte broadband WAN link, a `1500`-byte user TCP frame with `DF=1` silently hits a **PMTUD blackhole** whenever intermediate firewalls drop ICMP `Fragmentation Needed` (Type 3, Code 4). Correct **MTU budgeting, PMTUD, and TCP MSS clamping** prevent mysterious web-app hangs, TLS handshake failures, and Citrix/SQL stalls.',
    keyConcepts: [
      { term: 'Worst-Case Overhead Budget (IPv4 IPsec + NAT-T)', detail: 'Outer IPv4 (`20B`) + UDP NAT-T (`8B`) + ESP Header (`8B`) + AES-GCM IV (`8B`) + ICV Tag (`16B`) + ESP Trailer/Padding (`~14–18B`) = **~74–78 bytes** (plus `8B` if PPPoE!). On a `1500B` ISP link, effective inner payload MTU drops to **`1422B`–`1414B`**.' },
      { term: 'TCP MSS Clamping Formula', detail: 'Effective TCP MSS = `Inner MTU - 20B (IP) - 20B (TCP)`. With `1400B` safe inner MTU (leaving headroom for PPPoE/MPLS labels), clamping **`ip tcp adjust-mss 1360`** guarantees TCP segments never exceed path MTU—even when PMTUD ICMP messages are blocked upstream.' },
      { term: 'PMTUD (`pmtu-discovery`) vs Non-TCP Traffic', detail: 'MSS clamping fixes **TCP** only; **UDP** (DTLS, QUIC/HTTP3, VoIP RTP, Kerberos, DNSSEC) relies on outer/inner fragmentation or **SD-WAN `pmtu-discovery`** enabled per color under `sdwan color <name> pmtu-discovery`.' }
    ],
    architectureDetails: [
      { term: 'Mixed-Transport Asymmetric MTU Trap', title: 'Mixed-Transport Asymmetric MTU Trap', detail: 'A branch router with MPLS (`1500B` L3) and PPPoE DSL (`1492B` L3) experiences **different** effective inner MTUs per path. Always clamp TCP MSS to the **lowest common denominator** across the site’s active transports (commonly `1350`–`1360`) so an AAR failover from MPLS to PPPoE never breaks established long-lived TCP sessions.' },
      { term: 'Physical Interface MTU vs Tunnel MTU', title: 'Physical Interface MTU vs Tunnel MTU', detail: 'Keep WAN physical Ethernet interfaces at `1500` (unless carrier contractually confirms jumbo support end-to-end). Leave `Tunnel` MTU dynamic with `pmtu-discovery` enabled and clamp MSS explicitly on the **Tunnel** or **LAN Service-VPN** interface.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never set `ip tcp adjust-mss` higher than `1380` on a broadband/LTE overlay. Setting it to `1460` disables protection completely, recreating TLS/HTTPS silent hangs that pass small ICMP pings.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Verify DF-bit sweeps (`ping <dest> size 1372 df-bit`) before and after changing MSS/MTU; keep `pmtu-discovery` enabled as a safety net for UDP flows.' }
    ],
    cliConfigs: [
      {
        title: 'Tunnel MSS Clamping & PMTUD Configuration (Simulated evidence)',
        label: 'Tunnel MSS Clamping & PMTUD Configuration (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface Tunnel1
 ip unnumbered GigabitEthernet0/0/0
 ip tcp adjust-mss 1360
 tunnel source GigabitEthernet0/0/0
 tunnel mode sdwan
!
sdwan
 color biz-internet
  pmtu-discovery
 color mpls
  pmtu-discovery`
      },
      {
        title: 'DF-Bit Sweep & Fragmentation Counter Audit (Simulated evidence)',
        label: 'DF-Bit Sweep & Fragmentation Counter Audit (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
ping vrf 10 10.10.200.10 size 1372 df-bit repeat 5
show sdwan tunnel statistics | include mtu|frag|pmtu
show interfaces Tunnel1 | include MTU|dropped`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `ping vrf 10 10.10.200.10 size 1372 df-bit` (1400B total IP packet with 28B ICMP+IP headers) succeeds `5/5`. `show interfaces Tunnel1` reflects dynamically discovered MTU ~`1420–1426` bytes with zero unexpected fragmentation drops.',
    troubleshooting: [
      {
        symptom: 'Small pings and DNS work across SD-WAN, but HTTPS pages hang on TLS ServerHello / Certificate exchange and RDP freezes',
        causes: ['Classic **PMTUD blackhole**: full-size `1500B` TCP packets (`DF=1`) exceed encapsulated tunnel MTU and upstream firewall drops ICMP Type 3 Code 4.'],
        resolution: ['Apply `ip tcp adjust-mss 1360` on Tunnel/LAN interfaces and verify `pmtu-discovery` is enabled under `sdwan color <name>`.']
      },
      {
        symptom: 'Large UDP Kerberos/QUIC packets intermittently fail over PPPoE backup link only',
        causes: ['PPPoE subtracts an extra `8 bytes` (`1492B` WAN MTU), dropping usable inner payload below the primary link’s MTU.'],
        resolution: ['Allow fragmentation for DF=0 outer headers where required, verify `pmtu-discovery` learns the reduced `1414B` path MTU, and clamp TCP MSS to `1350` across mixed PPPoE/fiber sites.']
      }
    ],
    labExercise: {
      title: 'Lab: Exact IPsec MTU Budget & DF-Bit Verification',
      objectives: ['Measure exact max DF-bit payload across an SD-WAN IPsec tunnel', 'Confirm TCP MSS clamping eliminates hangs when ICMP Unreachable is blocked'],
      steps: [
        'Run incremental `ping vrf 10 <remote> size <N> df-bit` from `1350` to `1460` to pinpoint exact inner tunnel MTU.',
        'Apply `ip tcp adjust-mss 1360` on `Tunnel1` and verify via packet capture that TCP SYN carries `MSS=1360`.',
        'Verify `show sdwan tunnel statistics` reports accurate discovered PMTU per color.'
      ]
    },
    interviewQA: [
      { q: 'Why do pings and small web requests pass over SD-WAN while TLS handshakes and file uploads hang completely?', a: 'B1-B2: Large packets hit the IPsec MTU limit and get silently dropped (a PMTUD blackhole). Senior Detail: Encapsulation adds ~74–82 bytes on a `1500B` ISP link. Small pings fit easily, but `1500B` TCP packets with `DF=1` exceed the tunnel MTU. When upstream firewalls block ICMP `Fragmentation Needed` (Type 3, Code 4), endpoints never learn to shrink packets.', difficulty: 'Senior' },
      { q: 'How do you calculate the safe `ip tcp adjust-mss` value for a mixed broadband + PPPoE SD-WAN overlay?', a: 'B1-B2: Take the smallest tunnel MTU and subtract 40 bytes (for IP and TCP headers). Senior Detail: On a `1492B` PPPoE link minus ~`80B` IPsec/NAT-T overhead, inner MTU is ~`1412B` (`MSS 1372`). Adding safety headroom for VLAN/MPLS labels yields the standard **`ip tcp adjust-mss 1360`** (or `1350` for extra conservative mixed environments).', difficulty: 'Senior' },
      { q: 'Does `ip tcp adjust-mss 1360` solve MTU problems for VoIP, QUIC/HTTP3, or Kerberos over UDP?', a: 'B1-B2: No, MSS clamping only rewrites TCP SYN packets—not UDP. Senior Detail: UDP applications must rely on SD-WAN **`pmtu-discovery`**, proper outer/inner fragmentation behavior, or application-level sizing (like Kerberos TCP fallback) because UDP carries no SYN handshake to rewrite.', difficulty: 'Principal' },
      { q: 'If a branch has MPLS (1500B) and PPPoE DSL (1492B), which MTU should guide your MSS clamping policy?', a: 'B1-B2: Always clamp to the **smaller** link (PPPoE) so failover doesn’t break live TCP sessions. Senior Detail: An established TCP session negotiated at `MSS 1380` on MPLS will suddenly blackhole if AAR shifts it onto a `1492B` PPPoE circuit whose inner MTU is lower. Clamping consistently to `1350–1360` guarantees seamless mid-flow transport failover.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'RFC 4821 — Packetization Layer Path MTU Discovery', url: REFS.rfc4821 },
      { label: 'Cisco Catalyst SD-WAN Design Guide — MTU & Fragmentation', url: REFS.sdwanCvd }
    ]
  });

  // =========================================================================
  // SUBCATEGORY 2: sdwan-omp-deep-mastery (13 topics)
  // =========================================================================

  // 13. OMP Session Mechanics
  addTopic(cisco, CAT, SUB_OMP, {
    id: 'sdwan5d1-omp-session-lifecycle',
    title: 'OMP Session Mechanics: Graceful Restart, Holdtimer, Update Intervals & Route Limits',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Master Overlay Management Protocol (OMP) peering mechanics between cEdge routers and vSmart controllers, tuning holdtimers, graceful restart, and route-limit guardrails for deterministic control-plane stability.',
    tags: ['SD-WAN', 'OMP', 'Session Lifecycle', 'Holdtimer', 'Graceful Restart', 'Route Limits'],
    overview: '**OMP (Overlay Management Protocol)** is the TCP-like control-plane protocol running **inside** the encrypted DTLS/TLS tunnels between WAN Edge routers and vSmart controllers (and directly between vSmarts in a full mesh). Analogous to BGP route reflectors, OMP exchanges vRoutes, TLOCs, and Service routes using default timers (`holdtime 60`, `send-path-limit 4`, `ecmp-limit 4`, `graceful-restart-timer 43200s` = 12 hours). Understanding session lifecycle prevents accidental route purges during controller maintenance.',
    keyConcepts: [
      { term: 'DTLS/TLS Dependency & Keepalives', detail: 'OMP never opens its own standalone port; it multiplexes inside the mutual-TLS/DTLS control connection to vSmart. Default **holdtime is 60 seconds** (keepalive sent every 20s, i.e., 1/3 holdtime), detecting dead vSmart peers rapidly while tolerating brief WAN jitter.' },
      { term: 'Graceful Restart Default (12 Hours)', detail: 'Unlike classic BGP (120s), OMP enables **Graceful Restart by default** with `graceful-restart-timer 43200` seconds (12 hours). If all vSmart controllers go offline, edges mark OMP routes as `stale` but **keep forwarding data-plane traffic** using cached FIB/TLOC entries.' },
      { term: 'No Full-Mesh Between Edges', detail: 'WAN Edge routers **never** run OMP directly with each other—only with vSmart controllers. vSmart acts as a centralized route reflector, cutting peering complexity from `O(N²)` to `O(N)`.' }
    ],
    architectureDetails: [
      { term: 'Route-Limit & Memory Protection', title: 'Route-Limit & Memory Protection', detail: 'Each edge enforces platform-specific **OMP route caps**. During routing loops or accidental full-table BGP redistribution into OMP, a single misbehaving site can exhaust vSmart/edge memory unless you enforce `prefix-limit` on inbound Service VPN BGP/OSPF redistribution and centralized OMP prefix-lists on vSmart.' },
      { term: 'Redundant vSmart Split-Brain Prevention', title: 'Redundant vSmart Split-Brain Prevention', detail: 'Every edge connects to **at least two vSmart controllers** (typically 2 per region or globally, max 3 active control connections per transport by default). All vSmarts must run identical centralized policy revisions; mismatched policies create nondeterministic path oscillation between controllers.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Disabling OMP `graceful-restart` (`no graceful-restart`) turns a transient vSmart upgrade or WAN DTLS flap into a **complete site blackout** because edges immediately flush every learned OMP route on holdtime expiry.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Always keep `graceful-restart` enabled and `holdtime` at `60` (or `>=120` on satellite) unless Cisco TAC documents a specific bug workaround. Validate `show sdwan omp peers` before and after controller upgrades.' }
    ],
    cliConfigs: [
      {
        title: 'OMP Session Tuning & Safety Timers (Simulated evidence)',
        label: 'OMP Session Tuning & Safety Timers (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
sdwan
 omp
  no shutdown
  graceful-restart
  timers
   holdtime 60
   advertisement-interval 1
   graceful-restart-timer 43200
   eor-timer 300
  ecmp-limit 4
  send-path-limit 4`
      },
      {
        title: 'OMP Peer State & Summary Diagnostics (Simulated evidence)',
        label: 'OMP Peer State & Summary Diagnostics (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp summary
show sdwan omp peers
show sdwan omp routes | count`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan omp peers` displays `STATE: up` toward both vSmart System IPs (`10.255.250.1`, `10.255.250.2`) with `ROUTES RECEIVED/INSTALLED/SENT` counters matching site expectations.',
    troubleshooting: [
      {
        symptom: 'OMP peer flaps between `init` and `up` every 60 seconds while ping across WAN succeeds',
        causes: ['MTU drop or firewall rate-limiting on DTLS/TLS control packets carrying large OMP update bursts.', 'Duplicate `system-ip` configured on another edge router causing vSmart to drop the older session.'],
        resolution: ['Verify zero duplicate `system-ip` entries in vManage Devices list.', 'Inspect `show sdwan control connections-history` for `RST`/`TIMEOUT` reasons and check control-plane CoPP/MTU drops.']
      },
      {
        symptom: 'Edge shows `UP` DTLS connection to vSmart, but `omp peers` shows `STATE: down` or `0` routes',
        causes: ['`omp shutdown` accidentally pushed via CLI/template, or mismatched `organization-name` / site-id control policy rejecting peering.'],
        resolution: ['Verify `show sdwan omp summary` shows `oper-state UP` and confirm `no shutdown` under `sdwan omp`.']
      }
    ],
    labExercise: {
      title: 'Lab: OMP Session Lifecycle & Holdtime Observation',
      objectives: ['Inspect OMP peer counters and timers on a live edge', 'Verify graceful-restart stale retention during vSmart disconnect'],
      steps: [
        'Run `show sdwan omp summary` and `show sdwan omp peers` to baseline `HOLDTIME`, `ROUTES`, and `TLOCS`.',
        'Temporarily block DTLS toward vSmart-1 and observe failover to vSmart-2 without dropping ICMP data-plane pings.',
        'Block both vSmarts in a lab window and verify `show sdwan omp routes` transitions to `stale` while data forwarding continues.'
      ]
    },
    interviewQA: [
      { q: 'Why does OMP run inside DTLS/TLS instead of using its own TCP port like BGP (TCP/179)?', a: 'B1-B2: It piggybacks on the encrypted, certificate-authenticated controller tunnel so it doesn’t need extra firewall ports or separate encryption. Senior Detail: Running OMP over the existing DTLS/TLS control plane guarantees mutual X.509 authentication, confidentiality, and NAT traversal out of the box—eliminating BGP MD5 key rotation and separate peering exposure.', difficulty: 'Senior' },
      { q: 'What is the default OMP Graceful Restart timer, and why is it so much longer than BGP’s?', a: 'B1-B2: 12 hours (`43200` seconds), so branches keep working through long controller outages. Senior Detail: Because WAN edges never run OMP peer-to-peer, losing all vSmarts leaves no alternative control source. A 12-hour stale cache allows IPsec data planes and BFD to keep forwarding uninterrupted during maintenance windows or DC controller recovery.', difficulty: 'Senior' },
      { q: 'What is the difference between `advertisement-interval` and `holdtime` in OMP?', a: 'B1-B2: `advertisement-interval` paces how often route updates are sent; `holdtime` decides when a silent peer is declared dead. Senior Detail: Default `advertisement-interval` is `1` second (batching rapid routing churn cleanly). Default `holdtime` is `60` seconds with keepalives every `20` seconds (1/3 holdtime).', difficulty: 'Senior' },
      { q: 'How many vSmart OMP peers should a production enterprise edge maintain for high availability?', a: 'B1-B2: At least two independent vSmart controllers. Senior Detail: Dual vSmarts (placed across failure domains/regions with identical centralized policy) provide N+1 control redundancy without introducing `O(N²)` edge peering overhead. Edges automatically merge updates from both vSmarts into a single RIB.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Routing Configuration Guide (OMP)', url: REFS.sdwanRouting },
      { label: 'Cisco Catalyst SD-WAN Design Guide — Control Plane', url: REFS.sdwanCvd }
    ]
  });

  // 14. OMP Route Types Deep Dive
  addTopic(cisco, CAT, SUB_OMP, {
    id: 'sdwan5d1-omp-route-types-vroute',
    title: 'OMP Route Types Deep Dive: vRoutes, TLOC Routes & Service Routes Structure',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Deconstruct the three OMP address families—vRoutes, TLOC routes, and Service routes—and trace how recursive resolution binds Service VPN prefixes to encrypted IPsec TLOCs and service-chained firewalls.',
    tags: ['SD-WAN', 'OMP', 'vRoute', 'TLOC Route', 'Service Route', 'Recursive Lookup'],
    overview: 'OMP does not just advertise IP prefixes—it advertises **three distinct route types** that work together recursively: (1) **vRoutes (OMP Routes)** carry Service VPN IPv4/IPv6 prefixes, (2) **TLOC Routes** carry physical/NAT tunnel endpoints + IPsec encryption keys, and (3) **Service Routes** advertise network services (firewalls, IPS, load balancers) attached to a router for service chaining. A vRoute is **never installed** into the forwarding table unless its referenced TLOC is both **resolved** and **BFD-up**.',
    keyConcepts: [
      { term: 'vRoutes (OMP Routes)', detail: 'Analogous to MP-BGP VPNv4 prefixes. Key attributes: `VPN ID`, `Prefix/Mask`, `Originator` (System IP), `TLOC Next-Hop` (3-tuple), `Label` (Service VPN demux label), `Origin` (`connected`/`bgp`/`ospf`/etc.), `Origin Metric`, `Preference`, `Site ID`, `Tag`, and `Status` (`C`=chosen, `R`=resolved, `I`=installed, `St`=stale).' },
      { term: 'TLOC Routes', detail: 'Carry transport-layer metadata keyed by `(System IP, Color, Encapsulation)`: Private IP/Port, Public IP/Port, Carrier, Color, `restrict` flag, IPsec encryption key/SPI/auth, Weight, and TLOC Preference. They are the **recursive next-hop anchors** for both vRoutes and Service routes.' },
      { term: 'Service Routes', detail: 'Advertise L4–L7 service appliances (`SVC-FW`, `SVC-IDS`, `SVC-IDP`, `netservice`, custom `netsvc1`–`netsvc5`) tied to a `VPN ID`, `Originator`, and `TLOC`. Centralized control policies redirect matching Service VPN traffic toward these Service routes (service chaining) without manual PBR.' }
    ],
    architectureDetails: [
      { term: 'The Recursive Resolution Chain (`C,I,R`)', title: 'The Recursive Resolution Chain (`C,I,R`)', detail: 'Before installing a vRoute into the VRF FIB, the edge performs a recursive check: *Does the vRoute’s TLOC exist in the TLOC table? Is it valid (`C,R`)? And is the BFD tunnel to that TLOC `up`?* If the answer is **no**, the vRoute stays **unresolved** (missing `R`/`I`) and cannot blackhole traffic.' },
      { term: 'TLOCs Are Never Redistributed Directly Into Service VPNs', title: 'TLOCs Are Never Redistributed Directly Into Service VPNs', detail: 'Service VPN BGP/OSPF processes only ever see **vRoutes** (if explicitly redistributed via `omp` → `bgp`/`ospf`). TLOC routes remain strictly inside OMP/VPN 0.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'When using **Service Routes** for firewall service chaining, always verify the **return path** as well. Steering outbound traffic to a DC firewall via a Service Route without steering return traffic through the same stateful firewall causes immediate asymmetric TCP drops.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Audit `show sdwan omp routes`, `show sdwan omp tlocs`, and `show sdwan omp services` sequentially whenever a prefix appears missing. Remove broken Service Route policy attachments on vSmart to restore direct vRoute forwarding immediately.' }
    ],
    cliConfigs: [
      {
        title: 'Inspect All Three OMP Route Types (Simulated evidence)',
        label: 'Inspect All Three OMP Route Types (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp routes vpn 10 10.10.200.0/24 detail
show sdwan omp tlocs ip 10.255.0.20 color biz-internet detail
show sdwan omp services vpn 10`
      },
      {
        title: 'Check Service Advertisement on DC Hub (Simulated evidence)',
        label: 'Check Service Advertisement on DC Hub (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
sdwan
 omp
  advertise bgp
  advertise connected
  advertise static
! Verify service-chained FW route flags
show sdwan omp services | include FW|IDS|netservice|C,I,R`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan omp routes vpn 10 10.10.200.0/24 detail` displays status `C,I,R`, `label 1004`, `origin bgp`, and `tloc (10.255.0.20, biz-internet, ipsec)` matching an active `C,R` entry in `show sdwan omp tlocs`.',
    troubleshooting: [
      {
        symptom: 'Prefix `10.10.200.0/24` appears in `show sdwan omp routes vpn 10`, but lacks the **`R` (Resolved)** and **`I` (Installed)** flags',
        causes: ['The referenced TLOC is missing from `show sdwan omp tlocs`, filtered by policy, or its BFD session is `down`.'],
        resolution: ['Look up the vRoute’s TLOC 3-tuple in `show sdwan omp tlocs` and check `show sdwan bfd sessions` for that exact System IP + Color pair.']
      },
      {
        symptom: 'Firewall service chaining drops all branch-to-branch traffic silently',
        causes: ['Hub advertises a Service Route (`FW`) for `VPN 10`, but centralized control policy forgets to allow return traffic or firewall lacks route back to branch subnets.'],
        resolution: ['Verify `show sdwan omp services` shows `C,I,R` for the `FW` service route and confirm symmetric hub firewall policy/routing.']
      }
    ],
    labExercise: {
      title: 'Lab: Tracing vRoute → TLOC → Service Route Resolution',
      objectives: ['Correlate a single Service VPN prefix through all three OMP tables', 'Interpret `C`, `I`, `R`, `St`, and `U` status flags'],
      steps: [
        'Run `show sdwan omp routes vpn 10 <prefix> detail` and record `VPN`, `Label`, `Originator`, and `TLOC`.',
        'Match that exact TLOC inside `show sdwan omp tlocs detail` and confirm `public-ip`/`private-ip` and `BFD state`.',
        'Check `show sdwan omp services` and explain how a vSmart control policy redirects a vRoute’s next-hop to a Service Route.'
      ]
    },
    interviewQA: [
      { q: 'What are the three types of routes carried by OMP in Cisco Catalyst SD-WAN?', a: 'B1-B2: OMP routes (vRoutes), TLOC routes, and Service routes. Senior Detail: vRoutes carry Service VPN IP prefixes and VPN labels; TLOC routes carry underlay tunnel endpoints, color, and IPsec keys; Service routes advertise L4–L7 appliances (like firewalls/IDS) for centralized service chaining.', difficulty: 'Senior' },
      { q: 'What does it mean when a vRoute shows `C` (Chosen) in `show sdwan omp routes` but is missing `R` (Resolved) and `I` (Installed)?', a: 'B1-B2: The router picked the route, but its tunnel endpoint (TLOC) isn’t reachable or BFD is down, so it won’t install it. Senior Detail: OMP recursively resolves every vRoute’s TLOC 3-tuple against the TLOC table and active BFD state. Missing `R` means the TLOC is unresolved/unreachable (or filtered), preventing the route from entering the Service VRF RIB/FIB (`I`).', difficulty: 'Senior' },
      { q: 'Why do OMP TLOC routes carry IPsec encryption keys and SPI values instead of only an IP address?', a: 'B1-B2: So routers can build encrypted IPsec tunnels immediately without running IKE negotiation. Senior Detail: Embedding local symmetric keys, cipher parameters, and SPIs inside vSmart-authenticated TLOC routes enables controller-mediated data-plane encryption at scale.', difficulty: 'Principal' },
      { q: 'How do Service Routes simplify firewall insertion across 500 branch sites?', a: 'B1-B2: You advertise the firewall once from the hub instead of configuring manual routing rules on every branch. Senior Detail: vSmart matches target traffic/VPNs in a centralized control policy and overrides the vRoute’s next-hop with the hub’s Service Route (`FW`), steering packets cleanly into the firewall’s service VRF without touching branch CLI configs.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Routing Guide (OMP Route Types)', url: REFS.sdwanRouting },
      { label: 'Cisco Catalyst SD-WAN Policies Guide (Service Chaining)', url: REFS.sdwanPolicies }
    ]
  });

  // 15. OMP Best-Path Selection Order
  addTopic(cisco, CAT, SUB_OMP, {
    id: 'sdwan5d1-omp-bestpath-order-full',
    title: 'OMP Best-Path Selection: Complete Step-by-Step Tie-Breaker Hierarchy',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Apply the Cisco 222045 OMP baseline (check the target release and topology)—from Active/Stale validation through Origin Code, Preference, TLOC Preference, and System IP—to predict forwarding outcomes deterministically.',
    tags: ['SD-WAN', 'OMP', 'Best-Path', 'Tie-Breaker', 'Algorithm', 'ECMP'],
    overview: 'Whenever an edge router or vSmart learns **multiple OMP paths** to the exact same Service VPN prefix, it runs a **strict, deterministic top-down tie-breaker algorithm** to pick the best path (or up to `ecmp-limit` equal-cost paths). Misunderstanding just **one step** (for example, assuming `tloc-preference` beats `preference`, or forgetting that `Origin Code` sits *below* `OMP Preference`) is the #1 cause of unexpected asymmetric routing in multi-DC SD-WAN designs.',
    keyConcepts: [
      { term: 'Step 1–3: Validity, AD & Local Preference', detail: '1. **Active (non-stale) over Stale** route. 2. **Valid & Resolved TLOC** (TLOC reachable + BFD up). 3. **Lowest Administrative Distance (AD) on the same WAN Edge for the identical prefix in one VRF**. AD is local and is never passed to the Controller (e.g., local connected AD 0 or local BGP eBGP AD 20 beats OMP AD 250/251!).' },
      { term: 'Step 4–6: OMP Attributes (Higher Wins!)', detail: '4. **Highest OMP `preference`** (default `0`). 5. **Highest `tloc-preference`** (default `0`, copied from TLOC route). 6. **Best Origin Code** (`connected > static > EIGRP summary > eBGP > EIGRP internal > OSPF intra-area > OSPF inter-area > IS-IS L1 > EIGRP external > OSPF E1 > OSPF E2 > IS-IS L2 > iBGP > unknown`).' },
      { term: 'Step 7–9: Metric, Source & Final Tie-Breakers', detail: '7. **Lowest Origin Metric** (when same origin type). 8. **OMP Originator Type** (edge-originated beats vSmart-aggregated in specific ties). 9. **Lowest Originator System IP**, then **Private/Public IP & Color** if not ECMP-tied—with **ECMP** allowed when steps 1–8 tie across up to `ecmp-limit` (default 4).' }
    ],
    architectureDetails: [
      { term: 'Critical Trap: `OMP preference` vs `TLOC preference`', title: 'Critical Trap: `OMP preference` vs `TLOC preference`', detail: '**Higher wins** for *both* `preference` and `tloc-preference` (unlike BGP AD where lower wins!). And **`preference` (vRoute level) ALWAYS beats `tloc-preference` (TLOC level)**. If DC1 advertises a vRoute with `preference 100` over a TLOC with `tloc-preference 0`, it beats DC2 advertising `preference 0` over a TLOC with `tloc-preference 500`!' },
      { term: 'vSmart Calculation vs Edge Calculation', title: 'vSmart Calculation vs Edge Calculation', detail: 'vSmart runs best-path to select up to **`send-path-limit`** (default 4) paths to send down to each edge—meaning if DC1+DC2 have 8 total paths, an edge only sees the top 4 unless `send-path-limit` or `send-backup-paths` is raised. The edge then runs best-path locally against **its own live BFD state** and local RIB AD.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never rely on System IP tie-breaking (step 9) to steer production DC failover! Assign explicit `preference` (for primary/secondary DC sites) and `tloc-preference` (for primary/secondary WAN circuits) via centralized control policy.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Save the active policy revision and pilot RIB before the change. If reachability or path selection deviates, reactivate that revision in Manager, confirm deployment, then compare the Controller advertisement, pilot OMP table, VRF route and bidirectional application probes with the baseline.' }
    ],
    cliConfigs: [
      {
        title: 'Inspect Every Tie-Breaker Attribute on a Multi-Path Prefix (Simulated evidence)',
        label: 'Inspect Every Tie-Breaker Attribute on a Multi-Path Prefix (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp routes vpn 10 10.10.100.0/24 detail
! Compare per path:
! - STATUS: C,I,R (chosen, installed, resolved)
! - PREFERENCE: 200 vs 100 (HIGHER wins)
! - TLOC-PREF: 100 vs 50 (HIGHER wins)
! - ORIGIN: eBGP vs OSPF-inter
! - METRIC: 20 vs 110 (LOWER wins)
! - ORIGINATOR: 10.255.0.1 vs 10.255.0.2 (LOWER wins)`
      },
      {
        title: 'vSmart-Side View of Candidate Paths Sent to Edge (Simulated evidence)',
        label: 'vSmart-Side View of Candidate Paths Sent to Edge (Simulated evidence)',
        platform: 'Cisco vSmart 20.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show omp routes vpn 10 10.10.100.0/24 detail
show omp route-entries | include 10.10.100.0`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Both paths to `10.10.100.0/24` appear under `show sdwan omp routes vpn 10 10.10.100.0/24 detail`; the path with higher `PREFERENCE` (or tied `PREFERENCE` + higher `TLOC-PREF`) carries `C,I,R` while the losing path omits `C,I`.',
    troubleshooting: [
      {
        symptom: 'DC2 with `tloc-preference 500` fails to steal traffic from DC1 (`tloc-preference 100`)',
        causes: ['DC1’s vRoute carries `OMP preference 50` while DC2 carries `0`, and `OMP preference` evaluates **before** `tloc-preference`.'],
        resolution: ['Equalize `OMP preference` on both DCs (e.g., both `100`) if you want `tloc-preference` to decide, or explicitly raise `OMP preference` on DC2.']
      },
      {
        symptom: 'Branch expects 4 equal-cost paths to DC hubs, yet only 2 appear in `show ip route vrf 10`',
        causes: ['`send-path-limit` on vSmart or `ecmp-limit` on the edge is capping installed paths, or one attribute (`origin-metric` / `tloc-preference`) differs subtly across hubs.'],
        resolution: ['Compare every attribute in `show sdwan omp routes vpn 10 <prefix> detail` and verify `ecmp-limit` / `send-path-limit` are `>=4`.']
      }
    ],
    labExercise: {
      title: 'Lab: Verifying OMP Tie-Breaker Priority Order',
      objectives: ['Predict winning path across 3 competing attributes', 'Validate outcome on cEdge CLI'],
      steps: [
        'Advertise `10.10.100.0/24` from DC1 (`pref 100`, `tloc-pref 0`, `ospf`) and DC2 (`pref 0`, `tloc-pref 500`, `connected`).',
        'Predict the winner (`DC1` wins because `preference` beats `tloc-preference` and `origin`). Confirm via `show sdwan omp routes`.',
        'Set both `preference` values to `100` and confirm `DC2` now takes over immediately.'
      ]
    },
    interviewQA: [
      { q: 'In OMP best-path selection, does a **higher** or **lower** value win for `preference` and `tloc-preference`?', a: 'B1-B2: **Higher** wins for both! Senior Detail: This mirrors BGP `LOCAL_PREF` (higher = better) and differs from Administrative Distance or Origin Metric (lower = better). Always remember that `OMP preference` is evaluated strictly **before** `tloc-preference`.', difficulty: 'Senior' },
      { q: 'What happens if Path A has `origin: connected` with `preference 0`, and Path B has `origin: bgp` with `preference 100`?', a: 'B1-B2: Path B (`bgp`, `preference 100`) wins. Senior Detail: `OMP preference` sits above `Origin Code` in the tie-breaker hierarchy. Origin Code (`connected > static > EIGRP summary > eBGP > EIGRP internal > OSPF intra-area > OSPF inter-area > IS-IS L1 > EIGRP external > OSPF E1 > OSPF E2 > IS-IS L2 > iBGP > unknown`) only decides when both AD, `preference`, and `tloc-preference` are tied.', difficulty: 'Principal' },
      { q: 'Why does a branch router sometimes refuse to use an OMP route learned from vSmart even when it has `preference 500`?', a: 'B1-B2: Because the branch already knows that same subnet locally via a routing protocol with lower Administrative Distance. Senior Detail: OMP’s default AD is `250` (`251` on vEdge/cEdge variants), which loses to local `connected` (0), `static` (1), `eBGP` (20), `EIGRP` (90), `OSPF` (110), and `iBGP` (200) before OMP tie-breakers even run.', difficulty: 'Senior' },
      { q: 'Why do both vSmart and the WAN Edge run best-path calculations separately?', a: 'B1-B2: vSmart trims routes down to the top few (`send-path-limit`), and the edge checks which of those have live tunnels right now. Senior Detail: vSmart lacks real-time peer-to-peer BFD state across branches; running final best-path locally lets each edge immediately exclude dead TLOCs and compare against its own local Service VPN RIB.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Routing Guide — OMP Best-Path Selection', url: REFS.sdwanRouting },
      { label: 'Cisco Catalyst SD-WAN Design Guide — Routing Policy', url: REFS.sdwanCvd }
    ]
  });

  // 16. OMP AD vs Preference
  addTopic(cisco, CAT, SUB_OMP, {
    id: 'sdwan5d1-omp-admin-dist-preference',
    title: 'OMP Administrative Distance (250/251) vs OMP `preference` Attribute & Multi-Site Symmetry',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Prevent backdoor MPLS/LAN routing loops and asymmetric DC handoffs by mastering the strict separation between IOS-XE Administrative Distance (OMP 250/251) and OMP’s `preference` attribute.',
    tags: ['SD-WAN', 'OMP', 'Administrative Distance', 'AD 250', 'Preference', 'Backdoor Loop'],
    overview: 'Engineers migrating from classic BGP often confuse **Administrative Distance (AD)** with **OMP `preference`**. **AD** (`250` on vEdge, `251` on cEdge IOS-XE for OMP) decides whether **OMP beats another routing protocol** (like OSPF/BGP/Static) *inside one router’s local RIB*. **`OMP preference`** (default `0`, higher wins) decides which **OMP path beats another OMP path** across the SD-WAN fabric. During dual-hub migrations with legacy MPLS backdoors, mixing these two up creates instant blackholes or routing loops.',
    keyConcepts: [
      { term: 'OMP Default AD: `250` (vEdge) / `251` (cEdge)', detail: 'Cisco deliberately placed OMP AD near the top of the table (`250/251`) so local LAN routes (`connected` 0, `static` 1, `eBGP` 20, `EIGRP` 90, `OSPF` 110, `iBGP` 200) **always beat** overlay routes by default—preventing remote branches from hijacking a site’s own local subnet.' },
      { term: 'The Classic MPLS Backdoor Migration Trap', detail: 'When migrating a branch that still has a legacy MPLS router running OSPF (`AD 110`) or eBGP (`AD 20`), the local router prefers the legacy MPLS path over SD-WAN (`AD 251`) even if you crank `OMP preference` up to `9000`! Fixing it requires either adjusting protocol AD, route filtering, or changing `sdwan omp distance` carefully.' },
      { term: 'Multi-Site Symmetry via Paired `preference`', detail: 'To force symmetric Active/Standby routing between Primary DC1 and Secondary DC2, assign DC1 `OMP preference 200` on **both** inbound vRoutes (at branches) **and** DC-side outbound return policy—otherwise traffic enters DC1 and returns via DC2 (stateful firewall drop!).' }
    ],
    architectureDetails: [
      { term: 'Lowering OMP AD Safely (When Required)', title: 'Lowering OMP AD Safely (When Required)', detail: 'If a legacy MPLS migration genuinely requires SD-WAN to beat legacy OSPF (`110`), lower OMP AD *only* on target pilot routers or raise legacy OSPF/BGP AD inside that VRF. Never lower OMP AD below `connected` (0) or `static` (1), and test loop prevention via **down-bit / BGP AS-path / OMP tag**!' },
      { term: 'Mutual Redistribution Loop Prevention', title: 'Mutual Redistribution Loop Prevention', detail: 'When DC1 and DC2 both redistribute **OMP ↔ BGP/OSPF**, a route learned from OMP (`AD 251`) at DC1 and redistributed into DC core BGP/OSPF could re-enter DC2 as an `eBGP` (`AD 20`) route and override DC2’s OMP route. Always tag redistributed routes using **OMP tags / BGP communities / SoO (Site of Origin)**.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Changing `distance` on OMP affects **every** Service VPN prefix on the router globally unless scoped via per-VRF/protocol policy. Always test on a single migration site before touching DC hubs.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Revert custom `distance` or `preference` overrides cleanly by restoring default `AD 251` and removing site-specific policy lists via vManage rollback.' }
    ],
    cliConfigs: [
      {
        title: 'Inspect RIB AD vs OMP Preference (Simulated evidence)',
        label: 'Inspect RIB AD vs OMP Preference (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip route vrf 10 10.10.200.0
! Look for [251/0] (cEdge OMP AD 251) vs [110/20] (OSPF) vs [20/0] (eBGP)
show sdwan omp routes vpn 10 10.10.200.0/24 detail | include preference|origin|status`
      },
      {
        title: 'Symmetric Active/Standby DC Preference Policy Snippet (Simulated evidence)',
        label: 'Symmetric Active/Standby DC Preference Policy Snippet (Simulated evidence)',
        platform: 'Cisco vSmart Centralized Control Policy — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 control-policy DC1-PRIMARY-DC2-STANDBY
  sequence 10
   match route
    site-list DC1-SITES
   action accept
    set
     preference 200
  sequence 20
   match route
    site-list DC2-SITES
   action accept
    set
     preference 100
  default-action accept`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route vrf 10 10.10.200.0` shows distance **`251`** for OMP-installed paths on cEdge. DC1 (`preference 200`) wins over DC2 (`preference 100`) symmetrically across all branches.',
    troubleshooting: [
      {
        symptom: 'Engineer raised `OMP preference` to `500` for `10.10.200.0/24`, yet branch still forwards traffic out the legacy MPLS OSPF backdoor',
        causes: ['Local OSPF route has `AD 110`, which beats OMP `AD 251` inside the IOS-XE RIB regardless of `OMP preference`.'],
        resolution: ['Explain/verify AD vs preference; filter the prefix on the legacy MPLS OSPF neighbor, raise OSPF AD above `251` for that prefix, or shift cutover cleanly to SD-WAN.']
      },
      {
        symptom: 'DC1 and DC2 ping each other with high latency or loop after enabling mutual OMP-to-OSPF redistribution',
        causes: ['Missing route tagging / Down-bit check allowing DC1’s OMP route to leak into DC core OSPF (`AD 110`) and get preferred over DC2’s native OMP path.'],
        resolution: ['Apply `down-bit` / OMP-tag filtering on both DC hubs (`match tag <omp-tag> -> deny`) so redistributed OMP routes are never re-advertised back into OMP.']
      }
    ],
    labExercise: {
      title: 'Lab: AD 251 vs OMP Preference Override Drill',
      objectives: ['Demonstrate why `OMP preference 500` cannot beat local OSPF `AD 110`', 'Implement symmetric DC1/DC2 `preference` policy'],
      steps: [
        'Inject `10.10.200.0/24` via both OMP (`preference 500`) and local OSPF (`AD 110`) into VRF 10; verify `show ip route vrf 10` picks OSPF.',
        'Remove the OSPF backdoor route and verify OMP `[251/0]` installs immediately.',
        'Compare DC1 (`preference 200`) vs DC2 (`preference 100`) on `show sdwan omp routes vpn 10 10.10.200.0/24 detail`.'
      ]
    },
    interviewQA: [
      { q: 'What is the fundamental difference between OMP Administrative Distance (`250/251`) and OMP `preference`?', a: 'B1-B2: AD compares OMP against *other routing protocols* locally; `preference` compares *OMP paths against each other*. Senior Detail: On cEdge, OMP has AD `251` (lower wins against OSPF 110, BGP 20, etc.). Once inside OMP, `preference` (default `0`, higher wins) selects the best overlay path—completely independent of local AD.', difficulty: 'Senior' },
      { q: 'Why did Cisco set OMP’s default Administrative Distance so high (`250/251`)?', a: 'B1-B2: To make sure a router always trusts its own local LAN routes over routes learned from remote sites. Senior Detail: With AD `250/251`, connected (`0`), static (`1`), eBGP (`20`), EIGRP (`90`), OSPF (`110`), and iBGP (`200`) all win locally, preventing a misconfigured remote branch from pulling traffic away from a site’s local gateway.', difficulty: 'Senior' },
      { q: 'If you raise `OMP preference` to `1000` on vSmart, will it beat a local eBGP route (`AD 20`) on a branch?', a: 'B1-B2: No, never—AD is checked before `OMP preference`. Senior Detail: The local router’s RIB installs eBGP (`AD 20`) and ignores the OMP route (`AD 251`) unless you explicitly modify protocol AD, filter the eBGP route, or adjust distance on that VRF.', difficulty: 'Senior' },
      { q: 'How do you prevent a mutual redistribution loop between two DC hubs running OMP and OSPF/BGP?', a: 'B1-B2: Tag routes redistributed from OMP and block those tagged routes from being re-advertised back into OMP. Senior Detail: Pair **OMP tags / BGP communities / OSPF down-bit** with deterministic hub policy so a prefix learned over the SD-WAN overlay never reflects through the DC core back into the second hub as a lower-AD IGP/BGP route.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Routing Guide — OMP Administrative Distance', url: REFS.sdwanRouting },
      { label: 'Cisco Catalyst SD-WAN Policies Guide (Control Policy Preference)', url: REFS.sdwanPolicies }
    ]
  });

  // 17. OMP Origin Codes & Metric Carryover
  addTopic(cisco, CAT, SUB_OMP, {
    id: 'sdwan5d1-omp-origin-codes-protocol',
    title: 'OMP Origin Codes (`connected`, `static`, `ospf`, `eigrp`, `bgp`, `aggregate`) & Metric Carryover',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Trace how OMP preserves originating protocol types and numeric metrics across the overlay, and predict unexpected route preferences when mixing eBGP, OSPF, EIGRP, and static sources.',
    tags: ['SD-WAN', 'OMP', 'Origin Codes', 'Metric Carryover', 'OSPF', 'BGP', 'EIGRP'],
    overview: 'When an edge router redistributes Service VPN routes into OMP, OMP tags each vRoute with its **Origin Code** (`connected`, `static`, `eBGP`, `OSPF intra/inter/ext`, `EIGRP int/ext`, `iBGP`, `aggregate`) and **Origin Metric** (e.g., OSPF cost or EIGRP composite metric). Understanding exact origin hierarchy prevents accidental asymmetric routing when DC1 redistributes a subnet via **OSPF** while DC2 redistributes the exact same subnet via **eBGP** or **static**.',
    keyConcepts: [
      { term: 'Default Redistribution Into OMP', detail: 'By default on cEdge, OMP automatically advertises **`connected`**, **`static`**, and **`ospf` intra/inter-area** routes from Service VPNs. **`bgp`**, **`eigrp`**, and **`ospf external`** must be **explicitly** enabled under `sdwan omp advertise`.' },
      { term: 'OMP Origin Code Preference Order (Best → Worst)', detail: '`connected > static > EIGRP summary > eBGP > EIGRP internal > OSPF intra-area > OSPF inter-area > IS-IS L1 > EIGRP external > OSPF E1 > OSPF E2 > IS-IS L2 > iBGP > unknown`. Lower-ranked origins lose silently whenever `preference` and `tloc-preference` tie!' },
      { term: 'Origin Metric Carryover & Comparison', detail: 'OMP carries the **original metric** (e.g., OSPF cost `20` vs `110`) purely as a tie-breaker when **both** paths share the **exact same Origin Code** (e.g., comparing two `OSPF intra-area` routes). It never compares an OSPF cost directly against an EIGRP metric.' }
    ],
    architectureDetails: [
      { term: 'Mixed-Protocol Dual-DC Trap', title: 'Mixed-Protocol Dual-DC Trap', detail: 'Suppose DC1 runs **eBGP** to the DC core while DC2 still runs **OSPF** during a migration. With default `preference 0` on both hubs, **100% of branches silently prefer DC1** because `eBGP` outranks `OSPF` in OMP Origin Code order—even if DC2 is geographically closer!' },
      { term: 'Why `advertise ospf external` Is Off by Default', title: 'Why `advertise ospf external` Is Off by Default', detail: 'Cisco disables `ospf external` and `bgp` redistribution by default to prevent accidental full-table leaks (e.g., DC internet tables or redistributed static junk) from blowing up OMP memory across thousands of small branches.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never enable `advertise bgp` on a DC hub toward a BGP core receiving full internet routes (`>900k` prefixes) without a strict outbound **prefix-list / route-map** limiting advertisement strictly to internal RFC 1918 summaries.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Use `show sdwan omp routes advertised` immediately after changing `advertise` statements to verify exact prefix counts before letting changes propagate.' }
    ],
    cliConfigs: [
      {
        title: 'Explicit OMP Protocol Redistribution Controls (Simulated evidence)',
        label: 'Explicit OMP Protocol Redistribution Controls (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
sdwan
 omp
  address-family ipv4 vrf 10
   advertise connected
   advertise static
   advertise bgp
   advertise ospf external`
      },
      {
        title: 'Audit Origin Code & Origin Metric per Prefix (Simulated evidence)',
        label: 'Audit Origin Code & Origin Metric per Prefix (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp routes vpn 10 10.10.50.0/24 detail | include origin|metric|preference
show sdwan omp routes advertised vpn 10 | count`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan omp routes vpn 10 10.10.50.0/24 detail` displays `origin-proto: eBGP` and `origin-metric: 0` on DC1, versus `origin-proto: ospf-intra` and `origin-metric: 20` on DC2.',
    troubleshooting: [
      {
        symptom: 'All branches send DC traffic strictly to DC1 (`eBGP`) instead of load-balancing with DC2 (`OSPF`), even though `preference` is equal',
        causes: ['OMP Origin Code ranks `eBGP` strictly higher than `OSPF` whenever `preference` and `tloc-preference` are tied.'],
        resolution: ['Standardize both DC hubs onto the same Service-side routing protocol (e.g., eBGP) or override `OMP preference` explicitly via centralized control policy.']
      },
      {
        symptom: 'Branches cannot reach a newly added DC subnet redistributed into OSPF as `E2` (external)',
        causes: ['`advertise ospf external` is **disabled by default** in OMP, so `E1/E2` prefixes stay local on the DC edge router.'],
        resolution: ['Enable `advertise ospf external` under `sdwan omp address-family ipv4 vrf <id>` with a strict prefix filter.']
      }
    ],
    labExercise: {
      title: 'Lab: OMP Origin Code Hierarchy Verification',
      objectives: ['Confirm default vs explicit OMP redistribution', 'Verify `eBGP` beats `OSPF intra-area` on tied `preference`'],
      steps: [
        'Check `show sdwan running-config sdwan | section omp` to note which protocols are advertised by default.',
        'Advertise `10.10.50.0/24` via `eBGP` on DC1 and `OSPF` on DC2 (both `preference 0`); confirm DC1 wins.',
        'Add a `static` route to `10.10.50.0/24` on DC2 and watch DC2 immediately take over (`static > eBGP`).'
      ]
    },
    interviewQA: [
      { q: 'Which routing protocols are redistributed into OMP by default on Cisco Catalyst SD-WAN?', a: 'B1-B2: `connected`, `static`, and `OSPF intra/inter-area`. Senior Detail: `BGP`, `EIGRP`, and `OSPF external` (`E1/E2`) must be explicitly enabled under `sdwan omp advertise` to protect edge/vSmart memory from accidental large-table leaks.', difficulty: 'Senior' },
      { q: 'Between `static`, `eBGP`, `OSPF intra-area`, and `iBGP`, what is the exact OMP Origin Code order?', a: 'B1-B2: `static` > `eBGP` > `OSPF intra-area` > `iBGP`. Senior Detail: The full top-down order is `connected > static > EIGRP summary > eBGP > EIGRP internal > OSPF intra-area > OSPF inter-area > IS-IS L1 > EIGRP external > OSPF E1 > OSPF E2 > IS-IS L2 > iBGP > unknown`. This tie-breaker executes only after AD, `OMP preference`, and `tloc-preference`.', difficulty: 'Principal' },
      { q: 'When does OMP use `origin-metric` (like OSPF cost `20` vs `110`) to choose a best path?', a: 'B1-B2: Only when both routes have the exact same Origin Code. Senior Detail: Comparing raw metrics across different protocols (e.g., EIGRP 28160 vs OSPF 20) would be meaningless, so OMP restricts metric comparison to tied origin types.', difficulty: 'Senior' },
      { q: 'Why does a `static` route on a secondary DC silently hijack traffic from an `eBGP`-learned route on the primary DC if no policy is set?', a: 'B1-B2: Because OMP ranks `static` higher than `eBGP` in origin preference. Senior Detail: When both DCs leave `OMP preference` at default `0`, `static` always beats `eBGP`. Always set explicit `OMP preference` via vSmart policy on dual-DC architectures instead of relying on origin codes.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Routing Guide — OMP Redistribution', url: REFS.sdwanRouting },
      { label: 'Cisco Catalyst SD-WAN Design Guide — Service-Side Routing', url: REFS.sdwanCvd }
    ]
  });

  // 18. Influencing Traffic with tloc-preference, send-path-limit & ecmp-limit
  addTopic(cisco, CAT, SUB_OMP, {
    id: 'sdwan5d1-omp-tloc-preference-weight',
    title: 'Influence Inbound & Outbound Traffic: OMP `tloc-preference`, `send-path-limit` & `ecmp-limit`',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Steer active/standby and weighted ECMP WAN flows cleanly using `tloc-preference`, `weight`, `send-path-limit`, and `ecmp-limit` without breaking AAR fallback flexibility.',
    tags: ['SD-WAN', 'OMP', 'tloc-preference', 'weight', 'send-path-limit', 'ecmp-limit'],
    overview: 'To engineer deterministic WAN traffic—such as *“Prefer MPLS over Broadband globally, while allowing Voice/SaaS to fail over immediately to Broadband”*—architects combine **`tloc-preference`** (biases path selection across transports), **`weight`** (unequal/proportional ECMP bias among tied best paths), **`send-path-limit`** (caps how many paths vSmart sends to edges), and **`ecmp-limit`** (caps how many equal-cost paths an edge installs into its FIB).',
    keyConcepts: [
      { term: '`tloc-preference` (Higher Wins)', detail: 'Set either locally on the router (`tunnel-interface`) or centrally via vSmart control policy (`set tloc-preference 200`). Because it operates on **all** vRoutes referencing that TLOC, raising `mpls` `tloc-preference` pulls inbound traffic from remote branches onto MPLS automatically.' },
      { term: 'Weighted ECMP (`weight`)', detail: 'When multiple paths tie across **all** higher attributes (including `preference` and `tloc-preference`), OMP `weight` (default `1`, range `1–255`) performs **proportional hash-based load sharing** (e.g., weight `2` on a 1 Gbps fiber vs weight `1` on a 500 Mbps broadband link).' },
      { term: '`send-path-limit` vs `ecmp-limit`', detail: '`send-path-limit` (default `4`, max `16`) runs **on vSmart**—capping how many candidate paths vSmart reflects per prefix to each edge. `ecmp-limit` (default `4`, max `16`) runs **on the edge**—capping how many winning ECMP paths install into the Service VRF FIB.' }
    ],
    architectureDetails: [
      { term: 'AAR Interaction Trap (`tloc-preference` vs AAR)', title: 'AAR Interaction Trap (`tloc-preference` vs AAR)', detail: '**Application-Aware Routing (AAR)** evaluates SLA strictly across **installed/equal-cost** (or backup) TLOCs matching the policy’s `preferred-color`. If `tloc-preference` restricts the edge to **only** one transport in the FIB, AAR can still override transport selection per flow for matched traffic classes—but default unmatched traffic will use only the higher `tloc-preference` transport.' },
      { term: 'Memory Cost of Raising `send-path-limit`', title: 'Memory Cost of Raising `send-path-limit`', detail: 'Raising `send-path-limit` from `4` to `16` on vSmart multiplies OMP update/memory footprint up to **4×** on every single branch router! Only raise it above `4` when a hub genuinely exposes >4 active ECMP TLOCs (e.g., 2 DCs × 2 routers × 2 transports = `8` paths).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never set `ecmp-limit` higher than `send-path-limit` expecting extra paths—an edge cannot install more paths than vSmart sent it.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Keep `send-path-limit` and `ecmp-limit` aligned (typically `4` for small/medium, `8` for dual-DC dual-router hubs) and roll back `tloc-preference` policies centrally via vManage without touching branch templates.' }
    ],
    cliConfigs: [
      {
        title: 'Local TLOC Preference & Weight Configuration (Simulated evidence)',
        label: 'Local TLOC Preference & Weight Configuration (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
sdwan
 interface GigabitEthernet0/0/1
  tunnel-interface
   color mpls restrict
   preference 200
   weight 2
 !
 interface GigabitEthernet0/0/0
  tunnel-interface
   color biz-internet
   preference 100
   weight 1
 !
 omp
  send-path-limit 8
  ecmp-limit 8`
      },
      {
        title: 'Verify Installed ECMP & Weight Behavior (Simulated evidence)',
        label: 'Verify Installed ECMP & Weight Behavior (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp routes vpn 10 10.10.200.0/24 detail | include tloc|pref|weight|status
show ip cef vrf 10 10.10.200.0 detail`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan omp routes` shows `mpls` TLOC with `tloc-pref 200` winning as `C,I,R` over `biz-internet` (`tloc-pref 100`). When both equal `200`, `show ip cef vrf 10` installs both paths in weighted `2:1` ratio.',
    troubleshooting: [
      {
        symptom: 'Dual-DC quad-router hub offers 8 identical paths, yet branches only load-share across 4',
        causes: ['Default `send-path-limit 4` on vSmart and/or `ecmp-limit 4` on branches truncates paths 5–8.'],
        resolution: ['Raise `send-path-limit 8` on vSmart and `ecmp-limit 8` on high-capacity branches after verifying memory headroom.']
      },
      {
        symptom: 'Changing `weight` from `1` to `5` on `biz-internet` does zero load balancing because 100% of traffic stays on `mpls`',
        causes: ['`mpls` has higher `tloc-preference` (`200` vs `100`), so `weight` never gets evaluated.'],
        resolution: ['Equalize `preference` and `tloc-preference` on both transports first; `weight` applies strictly among tied equal-cost best paths.']
      }
    ],
    labExercise: {
      title: 'Lab: Weighted ECMP & `send-path-limit` Validation',
      objectives: ['Bias traffic 100% to MPLS via `tloc-preference`', 'Switch to 2:1 weighted ECMP via `weight`'],
      steps: [
        'Configure `mpls` with `preference 200` and `biz-internet` with `preference 100`; verify single winning path in `show ip cef vrf 10`.',
        'Equalize both to `preference 200` with `weight 2` (MPLS) and `weight 1` (ISP); verify both paths install in CEF.',
        'Check `show sdwan omp summary` to confirm `send-path-limit` and `ecmp-limit` values.'
      ]
    },
    interviewQA: [
      { q: 'When does OMP `weight` actually split traffic between two WAN links?', a: 'B1-B2: Only when both links are already tied on `preference`, `tloc-preference`, `origin`, and `metric`. Senior Detail: `weight` (range `1–255`) is **not** a tie-breaker that eliminates losing paths; it performs proportional ECMP hashing across tied winning paths (e.g., `2:1` split for asymmetric 1G vs 500M circuits).', difficulty: 'Senior' },
      { q: 'What is the difference between `send-path-limit` and `ecmp-limit`?', a: 'B1-B2: `send-path-limit` controls how many paths vSmart sends; `ecmp-limit` controls how many equal-cost paths the edge installs. Senior Detail: Both default to `4`. If a dual-DC hub exposes 8 active paths, you must raise *both* `send-path-limit` (vSmart/edge) and `ecmp-limit` (edge) to `8`—while checking router RAM overhead.', difficulty: 'Principal' },
      { q: 'How does setting `tloc-preference 200` on a branch’s MPLS TLOC influence **inbound** traffic from the DC hub?', a: 'B1-B2: The DC hub sees the branch’s MPLS TLOC has a higher preference and sends return traffic over MPLS. Senior Detail: `tloc-preference` is advertised inside the branch’s OMP TLOC route to vSmart, which reflects it to the hub—making it one of the cleanest tools for symmetric inbound transport steering.', difficulty: 'Senior' },
      { q: 'What is the danger of setting `send-path-limit 16` globally across a 2,000-site deployment?', a: 'B1-B2: It can exhaust RAM and CPU on small branch routers and vSmarts. Senior Detail: Multiplying stored OMP paths by `4×` increases control-plane update bursts during topology flaps and inflates RIB memory consumption on low-memory edge platforms.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Routing Guide — OMP Path Limits & Preference', url: REFS.sdwanRouting },
      { label: 'Cisco Catalyst SD-WAN Design Guide — Traffic Engineering', url: REFS.sdwanCvd }
    ]
  });

  // 19. OMP send-backup-paths & additional-paths
  addTopic(cisco, CAT, SUB_OMP, {
    id: 'sdwan5d1-omp-send-backup-paths',
    title: 'OMP `send-backup-paths` & `additional-paths`: Fast Convergence vs Controller Memory Cost',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Enable sub-second remote-TLOC failure recovery using OMP `send-backup-paths` (PIC Edge style) while quantifying the exact vSmart/cEdge memory multiplication factor.',
    tags: ['SD-WAN', 'OMP', 'send-backup-paths', 'Fast Convergence', 'PIC', 'Memory Scale'],
    overview: 'By default, vSmart sends WAN Edge routers **only the best path(s)** (up to `send-path-limit`) for each prefix. If DC1 fails, the branch has to wait for vSmart to recalculate and advertise DC2’s backup path—adding control-plane convergence latency. Enabling **`send-backup-paths`** tells vSmart to pre-send **one additional backup path** alongside the best path(s), allowing edges to switch locally the instant BFD declares DC1’s TLOC dead.',
    keyConcepts: [
      { term: 'Default vs `send-backup-paths` Behavior', detail: 'Without `send-backup-paths`, an edge with `send-path-limit 4` learns **only** the 4 best-ranked paths; if all 4 belong to DC1 (`pref 200`), the edge has **zero knowledge** of DC2 (`pref 100`) until DC1 withdraws! With `send-backup-paths`, vSmart also transmits DC2 as a pre-staged `backup` route.' },
      { term: 'Instant Local Failover on BFD Down', detail: 'When BFD tears down DC1’s TLOC, the edge router promotes the already-cached DC2 backup route straight into the FIB immediately—**without waiting for a vSmart round-trip**.' },
      { term: 'Memory Cost Tradeoff', detail: 'Sending backup paths increases vSmart outbound update load and edge OMP table size by **~20%–50%** (or more on dense active/standby multi-DC prefixes). Validate platform RAM before enabling globally on large deployments.' }
    ],
    architectureDetails: [
      { term: 'When `send-backup-paths` Is Mandatory', title: 'When `send-backup-paths` Is Mandatory', detail: 'Always enable `send-backup-paths` on **Active/Standby Dual-DC** designs (`DC1 pref 200`, `DC2 pref 100`) supporting voice, trading, or ERP transactions requiring sub-second failover upon primary DC WAN blackout.' },
      { term: 'Interactions With `send-path-limit`', title: 'Interactions With `send-path-limit`', detail: '`send-backup-paths` adds the **first non-best (next-highest-ranked)** path outside the winning set. You do *not* need to crank `send-path-limit` to `16` just to get DC2 visibility—`send-path-limit 4` + `send-backup-paths` keeps tables lean while guaranteeing DC2 pre-staging.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Verify vSmart RAM and branch router DRAM utilization via `show processes memory platform sorted` before toggling `send-backup-paths` on networks exceeding 1,000 sites and 10,000+ prefixes.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Disable `no send-backup-paths` on vSmart/edge templates if unexpected memory alarms trigger; edges cleanly purge backup entries with zero interruption to active best paths.' }
    ],
    cliConfigs: [
      {
        title: 'Enable send-backup-paths on Edge & vSmart (Simulated evidence)',
        label: 'Enable send-backup-paths on Edge & vSmart (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) / vSmart 20.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! On vSmart & cEdge OMP stanza:
sdwan
 omp
  send-path-limit 4
  send-backup-paths`
      },
      {
        title: 'Verify Active vs Pre-Staged Backup Route Flags (Simulated evidence)',
        label: 'Verify Active vs Pre-Staged Backup Route Flags (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp routes vpn 10 10.10.200.0/24 detail | include status|pref|tloc
! Expected: DC1 shows C,I,R | DC2 shows R (backup pre-staged in OMP table)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan omp routes vpn 10 10.10.200.0/24 detail` displays DC1 (`pref 200`) as `C,I,R` and DC2 (`pref 100`) pre-staged as valid/resolved (`R`), ready for immediate promotion if DC1’s BFD drops.',
    troubleshooting: [
      {
        symptom: 'DC1 WAN circuit fails, and branches take 15–30 seconds to fail over to DC2 even though DC2 BFD is already `up`',
        causes: ['`send-backup-paths` is disabled, forcing branches to wait for vSmart to detect DC1 loss and push DC2 routes across the WAN.'],
        resolution: ['Enable `send-backup-paths` on vSmart and verify DC2 appears in `show sdwan omp routes` on branches prior to failure.']
      },
      {
        symptom: 'Low-memory edge router logs OMP memory warnings after enabling `send-backup-paths` globally',
        causes: ['Thousands of redundant backup routes pushed to branches carrying full DC prefix tables without summarization.'],
        resolution: ['Summarize DC routes (`aggregate-only`) first so branch OMP tables shrink dramatically, then re-enable `send-backup-paths`.']
      }
    ],
    labExercise: {
      title: 'Lab: Active/Standby Failover Timing With vs Without `send-backup-paths`',
      objectives: ['Observe DC2 route absence without `send-backup-paths`', 'Confirm instant promotion when enabled'],
      steps: [
        'Configure DC1 (`pref 200`) and DC2 (`pref 100`) without `send-backup-paths`; confirm branch OMP table lists DC1 only.',
        'Enable `send-backup-paths` on vSmart and verify DC2 appears immediately in branch `show sdwan omp routes`.',
        'Drop DC1’s tunnel interface and measure recovery time to DC2.'
      ]
    },
    interviewQA: [
      { q: 'Why does an Active/Standby dual-DC design need `send-backup-paths` enabled on vSmart?', a: 'B1-B2: Without it, branches don’t even know the backup DC exists until the primary DC dies. Senior Detail: Default vSmart behavior sends only best paths (highest `preference`). With `send-backup-paths`, vSmart pre-stages the next-best backup path (DC2) inside the branch’s OMP table so BFD failure triggers immediate local failover without waiting for controller recalculation.', difficulty: 'Principal' },
      { q: 'What is the main operational tradeoff of enabling `send-backup-paths` across a large enterprise?', a: 'B1-B2: Higher memory and control-plane update overhead on vSmarts and branch routers. Senior Detail: Pushing secondary paths increases OMP table size by ~20–50%+. Pair `send-backup-paths` with DC route summarization so branch DRAM stays comfortably within datasheet limits.', difficulty: 'Senior' },
      { q: 'If `send-path-limit` is `4`, does enabling `send-backup-paths` give you 5 paths total?', a: 'B1-B2: Yes, it sends the best path(s) up to the limit **plus** the next-best backup path. Senior Detail: Specifically, `send-backup-paths` ensures the **first non-best** route (e.g., lower `preference` DC2) is advertised even when all `send-path-limit` slots would otherwise be consumed by equal-cost DC1 TLOCs.', difficulty: 'Principal' },
      { q: 'Does `send-backup-paths` consume extra data-plane IPsec tunnels?', a: 'B1-B2: No, it is purely a control-plane OMP advertisement feature. Senior Detail: Branches already maintain BFD/IPsec tunnels to reachable DC2 TLOCs regardless of vRoutes. `send-backup-paths` simply keeps the backup vRoute pre-staged in the OMP table ready to bind to that already-`up` tunnel.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Routing Guide — OMP Backup Paths', url: REFS.sdwanRouting },
      { label: 'Cisco Catalyst SD-WAN Design Guide — Convergence', url: REFS.sdwanCvd }
    ]
  });

  // 20. OMP Route Aggregation & aggregate-only
  addTopic(cisco, CAT, SUB_OMP, {
    id: 'sdwan5d1-omp-route-aggregation',
    title: 'OMP Route Aggregation & `aggregate-only`: Scaling Large Global Routing Tables',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Shrink global SD-WAN OMP tables by 10× using contiguous address summarization and `aggregate-only` suppression while eliminating sub-optimal blackhole risks on split subnets.',
    tags: ['SD-WAN', 'OMP', 'Route Aggregation', 'aggregate-only', 'Summarization', 'Scale'],
    overview: 'As an enterprise grows past hundreds of branches and cloud VPCs, advertising every `/24` and `/28` across OMP balloons vSmart CPU, DTLS update bursts, and branch router FIBs. **OMP Route Aggregation** (`aggregate <prefix> aggregate-only`) collapses contiguous Service VPN subnets into clean summaries (e.g., `10.10.0.0/16` replacing 256 `/24`s) while suppressing specific component prefixes from leaking across the overlay.',
    keyConcepts: [
      { term: '`aggregate` vs `aggregate-only`', detail: 'Without `aggregate-only`, OMP advertises **both** the summary (`10.10.0.0/16`) **and** all specific `/24` components—achieving **zero** table reduction! Adding **`aggregate-only`** suppresses the component prefixes and advertises only the summary.' },
      { term: 'Origin Code & Loop-Free Discard Route', detail: 'OMP installs a local `Null0` discard route (or equivalent drop behavior) for the summary prefix on the aggregating edge so packets targeting unallocated subnets inside `10.10.0.0/16` drop cleanly instead of bouncing back toward a default route.' },
      { term: 'Longest-Match Override Risk', detail: 'If two DCs both advertise `10.10.0.0/16` (`aggregate-only`), **never** leak a more-specific `/24` from DC2 unintentionally—longest-prefix match (`/24` > `/16`) will magnetize 100% of traffic for that subnet to DC2 regardless of `OMP preference`!' }
    ],
    architectureDetails: [
      { term: 'Regional Hub Summarization Design', title: 'Regional Hub Summarization Design', detail: 'Assign each region a contiguous `/14` or `/16` supernet (e.g., North America `10.64.0.0/14`, EMEA `10.68.0.0/14`). Summarize branch prefixes at the regional hub toward global peers so a European branch sees **1 summary route** for all 300 North American sites instead of 1,200 `/24`s.' },
      { term: 'Cloud/DC Sub-Prefix Protection', title: 'Cloud/DC Sub-Prefix Protection', detail: 'Before adding `aggregate-only` on a DC hub hosting a single subnet split between DC1 and DC2 (active/active server migration), confirm **zero** required `/24` exceptions live exclusively on the peer DC—or apply a targeted exception prefix-list.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Enabling `aggregate-only` on **non-contiguous** address space creates instant silent **blackholes** whenever a branch advertises a `/24` sitting inside another hub’s summary range.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Test summarization *without* `aggregate-only` first to verify the summary appears cleanly across vSmart/branches; add `aggregate-only` only after confirming zero overlapping remote prefixes.' }
    ],
    cliConfigs: [
      {
        title: 'OMP Route Aggregation With aggregate-only on cEdge (Simulated evidence)',
        label: 'OMP Route Aggregation With aggregate-only on cEdge (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
sdwan
 omp
  address-family ipv4 vrf 10
   advertise aggregate 10.64.0.0/14 aggregate-only
   advertise connected
   advertise bgp`
      },
      {
        title: 'Verify Summary vs Suppressed Specifics (Simulated evidence)',
        label: 'Verify Summary vs Suppressed Specifics (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp routes vpn 10 10.64.0.0/14 detail
show sdwan omp routes advertised vpn 10 | include 10.64.`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan omp routes advertised vpn 10 | include 10.64.` shows **only** `10.64.0.0/14` (`origin: aggregate`), with all individual `/24` subnets cleanly suppressed.',
    troubleshooting: [
      {
        symptom: 'Summary route `10.64.0.0/14` appears on branches, yet OMP route count barely shrank at all',
        causes: ['Engineer omitted the `aggregate-only` keyword, so all specific `/24` routes continue to be advertised alongside the summary.'],
        resolution: ['Add `aggregate-only` to `advertise aggregate 10.64.0.0/14 aggregate-only` and re-check `show sdwan omp routes advertised`.']
      },
      {
        symptom: 'Unallocated IP `10.64.250.9` pings loop between branch default route and DC hub',
        causes: ['Missing discard/Null0 anchor on the aggregating router when component routes disappear.'],
        resolution: ['Confirm summary anchor static `ip route vrf 10 10.64.0.0 255.252.0.0 Null0` (or verify native OMP discard generation) drops unallocated destinations cleanly.']
      }
    ],
    labExercise: {
      title: 'Lab: OMP Summary Reduction & Blackhole Check',
      objectives: ['Measure advertised route count with vs without `aggregate-only`', 'Confirm Null0 loop prevention'],
      steps: [
        'Advertise 8 contiguous `/24` subnets (`10.64.0.0/24`–`10.64.7.0/24`) in VPN 10 and record `show sdwan omp routes` count.',
        'Add `advertise aggregate 10.64.0.0/21` (without `aggregate-only`) and observe 9 routes advertised.',
        'Append `aggregate-only` and verify the table collapses to 1 summary route.'
      ]
    },
    interviewQA: [
      { q: 'What happens if you configure `advertise aggregate 10.64.0.0/14` **without** the `aggregate-only` keyword?', a: 'B1-B2: It advertises the summary **plus** all the detailed subnets, so you save zero routing table memory. Senior Detail: `aggregate-only` is mandatory to suppress component prefixes; omitting it actually *increases* table size by 1 route.', difficulty: 'Senior' },
      { q: 'Why can leaking a single `/24` from DC2 break an Active/Standby design where DC1 advertises `10.64.0.0/16` with higher `OMP preference`?', a: 'B1-B2: Longest-prefix match (`/24` beats `/16`) always runs *before* `OMP preference`. Senior Detail: Routers treat `/24` and `/16` as two completely different destinations, so `OMP preference` never compares them. All traffic for that `/24` immediately pulls toward DC2.', difficulty: 'Principal' },
      { q: 'How does summarizing at regional hubs reduce blast radius during branch WAN flaps?', a: 'B1-B2: Remote regions only see one stable summary route instead of hearing every branch flap up and down. Senior Detail: Because individual branch `/24` withdrawals stop propagating across the global OMP plane, vSmart update bursts stay strictly contained inside the affected region.', difficulty: 'Senior' },
      { q: 'Why is contiguous IP addressing a hard prerequisite for `aggregate-only` summarization?', a: 'B1-B2: If subnets are scattered across locations, a summary route will accidentally swallow traffic meant for another site and drop it. Senior Detail: Non-contiguous IP schemes break summarization and require either leaking specific exceptions (defeating scale) or renumbering before deployment.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Routing Guide — OMP Aggregation', url: REFS.sdwanRouting },
      { label: 'Cisco Catalyst SD-WAN Design Guide — Scale & Summarization', url: REFS.sdwanCvd }
    ]
  });

  // 21. Scaling OMP Beyond 1000 Sites
  addTopic(cisco, CAT, SUB_OMP, {
    id: 'sdwan5d1-omp-filtering-scaling',
    title: 'Scaling OMP Beyond 1000 Sites: Route Summarization, Regional Controllers & Prefix Budgets',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect global Catalyst SD-WAN control planes beyond 1,000–5,000 sites using prefix budgets, vSmart affinity/regions, inbound/outbound OMP filtering, and hub-and-spoke BFD containment.',
    tags: ['SD-WAN', 'OMP', 'Scale', '1000+ Sites', 'Regional Controllers', 'Prefix Budget'],
    overview: 'A flat full-mesh SD-WAN works effortlessly at 50 sites—but collapses under **`O(N²)` BFD sessions and OMP route explosions** past **1,000+ sites** if left untuned. Scaling globally demands four architectural pillars: (1) **Hub-and-spoke / Multi-region topology** to cap BFD tunnels per branch, (2) **Prefix budgets** + `aggregate-only` summarization, (3) **Control-policy filtering** (never send branch-to-branch routes to sites that only talk to DCs), and (4) **Regional vSmart pairs** with strict vSmart affinity.',
    keyConcepts: [
      { term: 'Why Full-Mesh Dies Past ~500 Sites', detail: 'In a flat full-mesh of 1,000 dual-WAN branches, **every single branch** attempts `~2,000` BFD/IPsec tunnels—immediately exhausting small branch hardware QFP/BFD limits (often 250–1,000 tunnels!). Moving to **regional hub-and-spoke** cuts branch BFD sessions from `2,000` down to **`4–8`**.' },
      { term: 'Prefix Budget Math', detail: 'Calculate `Total OMP Routes = (Sites × Prefixes/Site) × Active Paths`. At 2,000 sites × 5 `/24`s × 2 transports = **20,000 OMP routes per vSmart/branch**! Enforcing **summarization + spoke route filtering** slashes branch tables to `<50` routes.' },
      { term: 'Regional vSmart Scaling & Affinity', detail: 'Deploy **regional vSmart pairs** (AMER, EMEA, APAC) in a full mesh with each other and pin regional edges using **controller affinity (`control-connection` / `group`)**. Each vSmart holds the global table while keeping RTT and DTLS convergence fast per region.' }
    ],
    architectureDetails: [
      { term: 'Centralized Control Policy as a Scale Tool', title: 'Centralized Control Policy as a Scale Tool', detail: 'Use vSmart **outbound control policy** (`apply-policy site-list SPOKE-SITES`) to send **only** `DC/Hub summaries` (or default `0.0.0.0/0`) to remote spokes—dramatically lowering branch DRAM and CPU churn whenever another spoke flaps.' },
      { term: 'Zero-Cost TLOC Filtering (`tloc-list` Reject)', title: 'Zero-Cost TLOC Filtering (`tloc-list` Reject)', detail: 'In hub-and-spoke designs, **filter TLOCs as well as vRoutes** toward spokes! Dropping spoke TLOCs on vSmart prevents branch A from even *attempting* BFD/IPsec negotiation toward branch B, eliminating wasted tunnel buildup.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never scale a single vSmart VM beyond Cisco’s documented session/route limits without verifying vCPU/RAM sizing (typically 8 vCPU / 16–32 GB RAM for large enterprise deployments). Oversubscribed vSmarts stall policy pushes and delay convergence.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Roll out regional vSmart affinity and spoke TLOC filtering **one region at a time**, checking `show omp peers` and `show sdwan bfd summary` on pilot hubs before expanding.' }
    ],
    cliConfigs: [
      {
        title: 'Spoke Outbound Filtering Policy — Hub Routes & TLOCs Only (Simulated evidence)',
        label: 'Spoke Outbound Filtering Policy — Hub Routes & TLOCs Only (Simulated evidence)',
        platform: 'Cisco vSmart 20.15 Centralized Control Policy — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 control-policy SPOKE-HUB-ONLY-OUT
  sequence 10
   match route
    site-list HUB-SITES
   action accept
  sequence 20
   match tloc
    site-list HUB-SITES
   action accept
  default-action reject
!
apply-policy
 site-list SPOKE-SITES
  control-policy SPOKE-HUB-ONLY-OUT out`
      },
      {
        title: 'Scale Health Audit Commands on Hub & vSmart (Simulated evidence)',
        label: 'Scale Health Audit Commands on Hub & vSmart (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 / vSmart 20.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan bfd summary
show sdwan omp summary | include routes|tlocs|services
show processes memory platform sorted | head 10`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): After applying `SPOKE-HUB-ONLY-OUT`, spoke routers report **only** hub TLOCs in `show sdwan bfd summary` (e.g., 4–8 active sessions instead of 2,000) and a dramatically smaller `show sdwan omp summary` route count.',
    troubleshooting: [
      {
        symptom: 'Spoke branches continue building BFD tunnels to each other even though hub-and-spoke vRoute policy is active',
        causes: ['Policy filtered **vRoutes** only and forgot to filter **TLOC routes** (`match tloc`), leaving spokes with full TLOC mesh knowledge.'],
        resolution: ['Add a `match tloc` sequence permitting only `HUB-SITES` TLOCs (and `default-action reject`) on outbound policy toward `SPOKE-SITES`.']
      },
      {
        symptom: 'vSmart CPU spikes to 100% during branch maintenance windows across 1,500 sites',
        causes: ['Unfiltered full-mesh updates multiply every single flap × 1,500 spokes.'],
        resolution: ['Implement hub summarization (`aggregate-only`), spoke TLOC/route filtering, and distribute edges evenly across multiple regional vSmart pairs.']
      }
    ],
    labExercise: {
      title: 'Lab: Prefix Budget & Hub-and-Spoke Scale Audit',
      objectives: ['Calculate OMP route & BFD session growth for 2,000 sites', 'Design spoke outbound filtering policy dropping non-hub TLOCs'],
      steps: [
        'Compute BFD sessions per branch at 2,000 dual-WAN sites under full-mesh vs hub-and-spoke (2 dual-WAN hubs).',
        'Write a vSmart centralized control policy accepting only `HUB-SITES` routes and TLOCs toward `SPOKE-SITES`.',
        'Verify how regional vSmart affinity isolates maintenance windows.'
      ]
    },
    interviewQA: [
      { q: 'What breaks first when scaling a flat full-mesh SD-WAN past 1,000 dual-WAN sites?', a: 'B1-B2: Branch router BFD/IPsec tunnel limits break long before bandwidth does. Senior Detail: A full-mesh forces every small branch to build `O(N)` tunnels (~2,000 sessions per branch at 1,000 sites). Moving to hub-and-spoke with TLOC filtering drops each branch down to `4–8` tunnels immediately.', difficulty: 'Principal' },
      { q: 'Why must a hub-and-spoke control policy filter **TLOCs** as well as **vRoutes**?', a: 'B1-B2: Filtering only vRoutes stops traffic routing, but branches still waste CPU trying to build IPsec/BFD tunnels to every other branch. Senior Detail: Routers automatically attempt IPsec/BFD to every compatible TLOC they receive. Dropping spoke TLOCs in outbound vSmart policy eliminates unnecessary mesh tunnels at the source.', difficulty: 'Principal' },
      { q: 'What formula gives a quick worst-case OMP route budget for a global SD-WAN design?', a: 'B1-B2: `(Number of sites × average prefixes per site) × active paths`. Senior Detail: Also account for `send-backup-paths` (+20–50%) and check the **smallest** hardware edge model in the fleet—never just the DC hub.', difficulty: 'Senior' },
      { q: 'How do regional vSmart controllers improve reliability in a global 3,000-site deployment?', a: 'B1-B2: They keep branches talking to nearby controllers and limit the blast radius if one controller pair goes down. Senior Detail: Regional vSmarts (AMER/EMEA/APAC) mesh fully with each other to exchange global state while pinning local branches via controller affinity—reducing DTLS RTT and speeding up convergence.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Design Guide — Scale Guidelines', url: REFS.sdwanCvd },
      { label: 'Cisco Catalyst SD-WAN Policies Guide (Topology & TLOC Filtering)', url: REFS.sdwanPolicies }
    ]
  });

  // 22. OMP Graceful Restart & Controller Outage Survivability
  addTopic(cisco, CAT, SUB_OMP, {
    id: 'sdwan5d1-omp-graceful-restart-dr',
    title: 'OMP Graceful Restart & Controller Outage Survivability: Data-Plane Forwarding Behavior',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Verify exactly what continues working—and what stops—during a total vManage/vSmart/vBond outage ("headless mode"), ensuring resilient enterprise operations.',
    tags: ['SD-WAN', 'OMP', 'Graceful Restart', 'Headless Mode', 'Controller Outage', 'DR'],
    overview: 'One of the biggest executive concerns when adopting SD-WAN is: *“If all our vSmart and vManage controllers die at once, does our global WAN go dark?”* The answer is **no**—thanks to **strict control/data-plane separation** and **OMP Graceful Restart** (default **`12 hours`**). Edges enter **headless mode**: existing IPsec tunnels, BFD, AAR, QoS, and cached vRoutes keep forwarding normally—until the graceful-restart timer expires or an edge reboots without controller access.',
    keyConcepts: [
      { term: 'What KEEPS Working in Headless Mode', detail: 'Active IPsec/GRE tunnels, **data-plane BFD liveness & failover**, **AAR SLA steering**, **QoS/ZBFW**, **local NAT DIA**, and **cached OMP vRoutes/TLOCs** (marked **`St` = stale**) continue operating normally for up to `graceful-restart-timer` (default `43200s` = 12 hours).' },
      { term: 'What STOPS Working in Headless Mode', detail: '**Zero new sites/TLOCs** can join, **zero new IPsec rekeys** occur past current key expiry (default 24h), **zero centralized policy pushes** can be deployed, and **vManage telemetry/GUI** disappears. *Note:* Existing local IPsec keys continue forwarding safely until controllers return or key expiry.' },
      { term: 'The Post-Outage Recovery (`eor-timer`)', detail: 'When vSmart returns online, edges send full OMP tables and wait for **End-of-RIB (`eor-timer`, default 300s)**. Only after receiving fresh routes (or `eor-timer` expiry) does the edge purge truly obsolete `stale` routes—preventing mid-recovery traffic dips.' }
    ],
    architectureDetails: [
      { term: 'Stale Route Behavior on Reboot', title: 'Stale Route Behavior on Reboot', detail: 'Graceful Restart survives **controller loss**, **not** an **edge router cold reboot** while controllers are unreachable. A rebooted edge comes up with an empty RAM OMP table and stays isolated until DTLS/OMP reconnects to at least one vSmart.' },
      { term: 'Timer Alignment Rule (GR vs IPsec Rekey)', title: 'Timer Alignment Rule (GR vs IPsec Rekey)', detail: 'In ultra-critical DR architectures (utilities/banking), verify `graceful-restart-timer` (default 12h) versus `ipsec rekey` (default 24h). Keeping GR timer below 24h avoids edges holding stale routes longer than un-rotated IPsec key lifetimes.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never lower `graceful-restart-timer` to BGP-style values like `120s` in production SD-WAN—any 3-minute cloud controller maintenance or ISP peering cut could purge the entire global enterprise routing table!' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Run a scheduled **DR tabletop / headless drill** in a lab or isolated test VRF verifying `St` flags appear cleanly and clear smoothly on vSmart restore.' }
    ],
    cliConfigs: [
      {
        title: 'Check Graceful Restart State & Stale Routes (Simulated evidence)',
        label: 'Check Graceful Restart State & Stale Routes (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp summary | include oper-state|graceful|routes
show sdwan omp routes vpn 10 | include St
! Expected during headless mode: 'St' flag appears next to cached routes`
      },
      {
        title: 'Inspect GR & End-of-RIB Timers (Simulated evidence)',
        label: 'Inspect GR & End-of-RIB Timers (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan running-config sdwan | section omp
! Confirm:
!  graceful-restart
!  timers
!   graceful-restart-timer 43200
!   eor-timer 300`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): During simulated loss of all vSmarts, `show sdwan omp routes vpn 10` marks existing routes **`St`** (stale) while `ping` and application traffic continue passing over active IPsec/BFD tunnels with zero drops.',
    troubleshooting: [
      {
        symptom: 'A site immediately drops all SD-WAN routes 60 seconds after a vSmart outage instead of staying up for 12 hours',
        causes: ['`no graceful-restart` was accidentally pushed in a custom CLI template.'],
        resolution: ['Restore `graceful-restart` with `graceful-restart-timer 43200` under `sdwan omp` on all edges and vSmarts.']
      },
      {
        symptom: 'Traffic glitches briefly immediately when vSmart comes back online after a 1-hour outage',
        causes: ['`eor-timer` too short, purging stale routes before vSmart finishes re-syncing all peer prefixes.'],
        resolution: ['Restore default `eor-timer 300` (5 minutes) so full End-of-RIB synchronization completes before stale sweep.']
      }
    ],
    labExercise: {
      title: 'Lab: Headless Mode Survivability Verification',
      objectives: ['Prove data-plane forwarding survives total vSmart disconnect', 'Observe `St` flag lifecycle through outage and recovery'],
      steps: [
        'Start a continuous ping from Branch 1 Service VPN 10 to DC1 Service VPN 10.',
        'Isolate all vSmart controllers from Branch 1 and verify `show sdwan omp routes` transitions to `St` while ping continues 100%.',
        'Restore vSmart connectivity and observe `St` clear smoothly after End-of-RIB exchange.'
      ]
    },
    interviewQA: [
      { q: 'If vManage, vBond, and all vSmarts go offline simultaneously, does production user traffic stop?', a: 'B1-B2: No—existing sites keep forwarding traffic normally in "headless mode." Senior Detail: Thanks to strict control/data-plane separation and OMP Graceful Restart (`43200s` = 12h default), cached vRoutes stay marked `St` (stale), and active IPsec/BFD/AAR/QoS continue uninterrupted. Only *new* control changes, new onboarding, and policy pushes pause.', difficulty: 'Senior' },
      { q: 'What single event **will** knock a branch offline during a total controller outage?', a: 'B1-B2: Rebooting the branch router while controllers are unreachable. Senior Detail: OMP state resides in volatile RAM; a cold reboot clears all learned vRoutes and TLOC keys, leaving the edge unable to re-establish tunnels until a vSmart becomes reachable.', difficulty: 'Senior' },
      { q: 'What is the purpose of the OMP `eor-timer` (default 300 seconds)?', a: 'B1-B2: It gives a recovered vSmart time to finish sending all routes before the edge deletes old stale entries. Senior Detail: End-of-RIB synchronization prevents transient blackholes during post-outage reconvergence by keeping `St` routes installed until fresh updates fully arrive or the 300s timer expires.', difficulty: 'Principal' },
      { q: 'Why does Cisco set `graceful-restart-timer` to 12 hours by default instead of 2 minutes like classic BGP?', a: 'B1-B2: To protect branches during long controller outages or DC disasters without dropping live traffic. Senior Detail: Edges have no peer-to-peer OMP backup path; a 12-hour stale cache bridges maintenance windows, cloud region events, and controller restores gracefully.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Routing Guide — OMP Graceful Restart', url: REFS.sdwanRouting },
      { label: 'Cisco Catalyst SD-WAN Design Guide — Controller HA & DR', url: REFS.sdwanCvd }
    ]
  });

  // 23. TLOC Down, Unresolved Next-Hop & Stale OMP Route Blackhole Triage
  addTopic(cisco, CAT, SUB_OMP, {
    id: 'sdwan5d1-omp-tloc-down-blackhole',
    title: 'TLOC Down, Unresolved Next-Hop & Stale OMP Route Blackhole Triage',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Execute a disciplined 5-step fault-isolation workflow to triage unresolved OMP vRoutes, silent TLOC blackholes, asymmetric `restrict` mismatches, and stuck stale prefixes.',
    tags: ['SD-WAN', 'Troubleshooting', 'OMP', 'TLOC Down', 'Unresolved', 'Blackhole'],
    overview: 'When an application team reports *"Branch A cannot reach Subnet X at Branch B"*, senior architects never guess. They walk the **deterministic SD-WAN forwarding dependency chain**: **(1) Service VRF RIB → (2) OMP vRoute (`C,I,R`) → (3) TLOC Table (`C,R`) → (4) BFD Session (`up`) → (5) Underlay IPsec/MTU/Transport**. Every silent blackhole lives at the exact seam where one layer stops resolving to the layer below it.',
    keyConcepts: [
      { term: 'Missing `R` (Unresolved) Root Causes', detail: 'An OMP vRoute missing `R` almost always means one of three things: (a) TLOC 3-tuple not present in `show sdwan omp tlocs`, (b) `color restrict` blocking pairing, or (c) TLOC filtered by vSmart centralized control policy.' },
      { term: 'Present `R` But Missing `I` (Not Installed)', detail: 'When a vRoute shows `C,R` (or just `R`) without `I`, check: (a) **AD conflict** (a local static/OSPF/BGP route with AD < 251 owns the prefix in VRF RIB), or (b) **route-limit / FIB exhaustion**.' },
      { term: 'Control-Up / BFD-Down Silent Blackhole', detail: 'Sometimes `show sdwan control connections` is green and OMP shows the vRoute, yet **`show sdwan bfd sessions` is `down`**—caused by upstream firewall blocking **UDP 12346–12426 / ESP**, **symmetric NAT**, or **wrong public/private color**.' }
    ],
    architectureDetails: [
      { term: 'One-Way Traffic Blackhole Pattern', title: 'One-Way Traffic Blackhole Pattern', detail: 'If packets leave Branch A (`show ip cef` points to `Tunnel1`) yet return packets never arrive, suspect **asymmetric return routing** (DC firewall dropping return path), **Service-side missing route** at Branch B, or **inbound ACL/ZBFW drop**—never forget to check the **destination** router’s `show sdwan omp routes` too!' },
      { term: 'Simulate Policy / Forwarding Without Outage', title: 'Simulate Policy / Forwarding Without Outage', detail: 'Use **`show sdwan policy access-list-counters`** and **`show platform packet-trace`** (cEdge IOS-XE) to prove mathematically whether a packet was dropped by policy, security, NAT, or missing CEF adjacency.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never bounce a healthy vSmart DTLS connection or reload a production hub just to "clear" an unresolved route before saving diagnostic outputs (`show sdwan omp routes detail`, `show sdwan bfd sessions`, `show sdwan control local-properties`).' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Fix only the failing layer identified by the 5-step ladder (underlay, color/NAT, BFD, OMP policy, or AD). Keep changes minimal and reversible via vManage rollback.' }
    ],
    cliConfigs: [
      {
        title: '5-Step Unresolved OMP / Blackhole Triage Sequence (Simulated evidence)',
        label: '5-Step Unresolved OMP / Blackhole Triage Sequence (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Step 1: Service VRF RIB
show ip route vrf 10 10.10.200.0
! Step 2: OMP vRoute flags (look for C,I,R)
show sdwan omp routes vpn 10 10.10.200.0/24 detail
! Step 3: TLOC resolution (match exact 3-tuple)
show sdwan omp tlocs ip 10.255.0.20 color biz-internet detail
! Step 4: Live BFD tunnel state
show sdwan bfd sessions | include 10.255.0.20
! Step 5: Packet-level drop proof (if BFD is UP)
show sdwan policy access-list-counters`
      },
      {
        title: 'Check Stale / Invalid OMP Reason Codes (Simulated evidence)',
        label: 'Check Stale / Invalid OMP Reason Codes (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp routes vpn 10 | include U|St|Inv
show sdwan bfd history | include 10.255.0.20`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Walking Steps 1–5 immediately isolates the failing seam—e.g., Step 2 displays `C,U` (unresolved) and Step 4 confirms `BFD state: down` to `10.255.0.20` (`biz-internet`), pointing straight to NAT/firewall/color rather than Service-side routing.',
    troubleshooting: [
      {
        symptom: 'Branch A sees `10.10.200.0/24` with status **`C,R`** (missing `I`), and pings fail',
        causes: ['Local routing protocol (OSPF/BGP/static) with lower AD than `251` already owns `10.10.200.0/24` in VRF 10 RIB.'],
        resolution: ['Run `show ip route vrf 10 10.10.200.0` to identify the winning local protocol; remove stale static or backdoor route if SD-WAN should win.']
      },
      {
        symptom: 'Control connections are UP, TLOC exists, yet BFD stays permanently `init` or `down`',
        causes: ['Upstream firewall blocking UDP `12346–12426` / ESP, symmetric NAT, or `mpls restrict` mismatch.'],
        resolution: ['Inspect `show sdwan control local-properties` (`nat-type`) and confirm firewall rules permit bidirectional SD-WAN data-plane UDP ports.']
      }
    ],
    labExercise: {
      title: 'Lab: Diagnosing 3 Injected OMP/TLOC Blackholes',
      objectives: ['Differentiate missing `R`, missing `I`, and `BFD down` root causes in under 5 minutes'],
      steps: [
        'Run the 5-step CLI sequence against a prefix missing its `R` flag (simulated TLOC filter) and pinpoint the cause.',
        'Inject a higher-priority static route (`AD 1`) and observe the OMP route lose its `I` flag.',
        'Block UDP `12346` toward peer public IP and confirm DTLS stays `up` while BFD drops to `down`.'
      ]
    },
    interviewQA: [
      { q: 'What is your exact step-by-step workflow when an OMP route exists but traffic fails to reach the destination?', a: 'B1-B2: Walk from top to bottom: VRF routing table → OMP vRoute flags → TLOC table → BFD session → underlay/firewall. Senior Detail: Check `show ip route vrf`, then `show sdwan omp routes detail` (`C,I,R` flags), match the TLOC 3-tuple in `show sdwan omp tlocs`, verify `show sdwan bfd sessions` is `up`, and finally run packet-trace/policy counters to rule out ACL/ZBFW/asymmetric drops.', difficulty: 'Senior' },
      { q: 'A route shows `C,R` (Chosen and Resolved) in OMP, yet traffic doesn’t use it because `I` (Installed) is missing. Why?', a: 'B1-B2: A local route with a better Administrative Distance (lower than `251`) beat OMP inside the router’s RIB. Senior Detail: Connected (`0`), static (`1`), eBGP (`20`), EIGRP (`90`), OSPF (`110`), and iBGP (`200`) all outrank cEdge OMP AD `251`. Check `show ip route vrf <id> <prefix>` to see what installed instead.', difficulty: 'Senior' },
      { q: 'How can `show sdwan control connections` be 100% green (`up`) while user traffic over IPsec is completely dead?', a: 'B1-B2: Control connections go to vSmart, while user IPsec/BFD tunnels go directly to remote routers—different paths and ports. Senior Detail: Symmetric NAT between spokes, mismatched `color restrict`, wrong private/public color classification, or peer-facing firewall ACLs can block BFD/IPsec completely while control sessions to a public-IP vSmart stay healthy.', difficulty: 'Principal' },
      { q: 'Why shouldn’t you reboot a hub router simply to clear a suspected stale OMP route?', a: 'B1-B2: You destroy evidence of the root cause and cause an avoidable outage for hundreds of other healthy branches. Senior Detail: Always capture `omp routes detail`, `tlocs`, `bfd history`, and `control connections` first; stale/unresolved routes almost always trace back to deterministic policy, AD, or BFD state.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Troubleshooting Guide', url: REFS.sdwanTroubleshoot },
      { label: 'Cisco Catalyst SD-WAN Routing Guide (OMP Verification)', url: REFS.sdwanRouting }
    ]
  });

  // 24. Interpreting show sdwan bfd sessions & TLOC Color Pairing Matrices at Scale
  addTopic(cisco, CAT, SUB_OMP, {
    id: 'sdwan5d1-omp-bfd-pair-matrix',
    title: 'Interpreting `show sdwan bfd sessions` & TLOC Color Pairing Matrices at Scale',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Read dense `show sdwan bfd sessions` tables rapidly on hub and branch routers to verify expected full-mesh vs restricted color pairing matrices and spot carrier-wide brownouts instantly.',
    tags: ['SD-WAN', 'BFD', 'TLOC Matrix', 'Color Pairing', 'Monitoring', 'Operations'],
    overview: 'On a hub router connecting hundreds of dual-WAN branches, **`show sdwan bfd sessions`** produces thousands of lines of `(SRC IP, DST IP, PROTO, SYSTEM IP, SITE ID, LOCAL COLOR, REMOTE COLOR, STATE, UPTIME)`. Senior architects don’t scroll line by line—they calculate the **expected pairing matrix** mathematically and filter by **color pair** and **state** to tell in 10 seconds whether an outage is a single site, a carrier peering cut, or a `restrict` misconfiguration.',
    keyConcepts: [
      { term: 'Expected Pairing Matrix Formula', detail: 'Site with `[mpls (restrict), biz-internet]` talking to Site with `[mpls (restrict), biz-internet]` produces **2** expected tunnels (`mpls↔mpls`, `inet↔inet`). Adding `lte` (public, no restrict) yields **3** (`mpls↔mpls`, `inet↔inet`, `inet↔lte`). Anything extra indicates missing `restrict`!' },
      { term: 'Carrier-Wide vs Single-Site Fault Pattern', detail: 'If **all** `mpls ↔ mpls` sessions drop simultaneously across 50 sites while `biz-internet` stays `up`, the fault is at the **local MPLS circuit or carrier PE**—not remote branches. If **only one `SITE ID`** drops both colors, suspect branch power/router outage.' },
      { term: 'Uptime & Flapping Detection', detail: 'A tunnel showing `state: up` with `uptime: 00:00:12` repeated across neighbors is **actively flapping** (MTU, QoS starvation, or duplex/carrier errors) even though snapshot checks falsely report green.' }
    ],
    architectureDetails: [
      { term: 'Filtering Strategies at Scale', title: 'Filtering Strategies at Scale', detail: 'Always pipe `show sdwan bfd sessions` using `include down`, `include <site-id>`, or `include mpls|biz-internet` and check `show sdwan bfd summary` first (`sessions-total` vs `sessions-up` vs `sessions-flap`).' },
      { term: 'Comparing Local Color vs Remote Color', title: 'Comparing Local Color vs Remote Color', detail: 'Always read **both** columns: `LOCAL COLOR` and `REMOTE COLOR`. Seeing `biz-internet ↔ mpls` in `down` state is **normal** if `restrict` is omitted on `mpls`; seeing `biz-internet ↔ biz-internet` in `down` state is an **active outage**.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Avoid running unfiltered `show sdwan bfd sessions` repeatedly inside tight scripts on heavily loaded hubs (thousands of rows) during high-CPU events; use targeted CLI filters or vManage API/telemetry.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Document a baseline `color-pair` matrix table per site profile (Dual-ISP, Hybrid MPLS+ISP, LTE Backup) in runbooks so NOC teams never alert on intentionally unroutable cross-color pairs.' }
    ],
    cliConfigs: [
      {
        title: 'High-Speed BFD Matrix Filtering on Hub Router (Simulated evidence)',
        label: 'High-Speed BFD Matrix Filtering on Hub Router (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! 1. Instant health ratio
show sdwan bfd summary
! 2. Show ONLY broken sessions
show sdwan bfd sessions | include down|init
! 3. Isolate a single branch by Site ID
show sdwan bfd sessions | include 1042
! 4. Verify color-pair distribution
show sdwan bfd sessions | include mpls.*mpls|biz-internet.*biz-internet`
      },
      {
        title: 'Simulated BFD Table Excerpt (Simulated evidence)',
        label: 'Simulated BFD Table Excerpt (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! SYSTEM-IP    SITE-ID  STATE  LOCAL-COLOR    REMOTE-COLOR    UPTIME
! 10.255.0.11  101      up     mpls           mpls            14d02h11m
! 10.255.0.11  101      up     biz-internet   biz-internet    14d02h11m
! 10.255.0.12  102      up     biz-internet   lte             00:00:18   <-- flap check!
! 10.255.0.13  103      down   mpls           mpls            00:00:00   <-- fault`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan bfd summary` quickly confirms `sessions-up` ratio; `include down` immediately isolates Site `103` (`mpls ↔ mpls`), while low uptime (`00:00:18`) flags Site `102` (`biz-internet ↔ lte`) for flap investigation.',
    troubleshooting: [
      {
        symptom: 'Monitoring shows `50%` of hub BFD sessions are permanently `down`, triggering constant NOC panic',
        causes: ['Missing `restrict` flag on `mpls`, creating permanently `down` `mpls ↔ biz-internet` entries.'],
        resolution: ['Apply `color mpls restrict` on hub and branch MPLS templates so only valid same-color pairs exist in `show sdwan bfd sessions`.']
      },
      {
        symptom: 'All `up` sessions to 20 branches show `uptime` resetting every 5 minutes',
        causes: ['Micro-burst congestion, asymmetric NAT timer expiry, or carrier flapping causing BFD dead timer expiration.'],
        resolution: ['Correlate `show sdwan bfd history` timestamps with interface CRC/queue drops and verify QoS prioritization for BFD (`DSCP CS6`).']
      }
    ],
    labExercise: {
      title: 'Lab: Building & Auditing a 3-Transport Color Pairing Matrix',
      objectives: ['Calculate expected BFD session counts for mixed site profiles', 'Identify carrier fault vs single-site fault from table excerpt'],
      steps: [
        'Draw the 3×3 matrix for `biz-internet`, `lte`, and `mpls (restrict)` across two sites and count valid `up` pairs.',
        'Filter `show sdwan bfd sessions | include down|init` to isolate failing pairs.',
        'Flag every `up` session with `uptime < 00:05:00` and trace its cause in `show sdwan bfd history`.'
      ]
    },
    interviewQA: [
      { q: 'On a hub router, how can you tell in 5 seconds whether a BFD outage is your hub’s MPLS circuit vs a single remote branch?', a: 'B1-B2: Check if *all* sites lost `mpls` (hub problem) or just *one* Site ID lost both colors (branch problem). Senior Detail: Filter `show sdwan bfd sessions | include down`. Widespread drops sharing one `LOCAL-COLOR` indicate local hub circuit/PE/firewall issues; drops isolated to one `SITE-ID` across multiple colors point to remote power, router, or site-level outage.', difficulty: 'Senior' },
      { q: 'Why is checking the `UPTIME` column just as important as checking `STATE: up` in `show sdwan bfd sessions`?', a: 'B1-B2: Because a flapping tunnel can look `up` at the exact moment you check it. Senior Detail: Short, resetting uptimes (`00:00:15`) reveal chronic packet loss, QoS bufferbloat, MTU drops, or NAT timeout churn that degrade voice/TCP even though snapshots show green.', difficulty: 'Senior' },
      { q: 'How many active BFD sessions should exist between two dual-WAN sites running `mpls (restrict)` + `biz-internet`?', a: 'B1-B2: Exactly 2 sessions (`mpls↔mpls` and `biz-internet↔biz-internet`). Senior Detail: Without `restrict` on `mpls`, routers attempt 4 sessions (2 `up`, 2 permanently `down`), doubling table noise.', difficulty: 'Senior' },
      { q: 'Which summary command should you run *before* piping thousands of rows out of `show sdwan bfd sessions` on a large hub?', a: 'B1-B2: `show sdwan bfd summary` to see total, up, down, and flap counts instantly. Senior Detail: Checking the summary first prevents unnecessary CLI/CPU load on busy hubs and tells you immediately whether a widespread event is underway.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Troubleshooting Guide (BFD)', url: REFS.sdwanTroubleshoot },
      { label: 'Cisco Catalyst SD-WAN Design Guide (Color Matrices)', url: REFS.sdwanCvd }
    ]
  });

  // 25. Worked OMP Best-Path Case Lab
  addTopic(cisco, CAT, SUB_OMP, {
    id: 'sdwan5d1-omp-worked-examples-20',
    title: 'Worked OMP Best-Path Case Lab: Diagnosing Active, Backup & ECMP Selection Outcomes',
    level: 'Principal',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Solve realistic multi-DC, mixed-protocol, dual-transport OMP best-path scenarios end-to-end—predicting exact `C,I,R` active, pre-staged backup, and ECMP outcomes without touching a router.',
    tags: ['SD-WAN', 'OMP', 'Worked Lab', 'Best-Path', 'ECMP', 'Case Study'],
    overview: 'Architects prove true mastery of OMP when handed a table of **4 competing candidate paths** for `10.10.200.0/24` and asked: *“Which path installs as `C,I,R`, which paths ECMP load-balance, and which path becomes the backup?”* This capstone worked-case lab walks through **real enterprise scenarios** combining AD `251`, `OMP preference`, `tloc-preference`, `Origin Code`, `Origin Metric`, `System IP`, `BFD state`, and `send-backup-paths`.',
    keyConcepts: [
      { term: 'Case 1: `OMP preference` Beats `tloc-preference` & `Origin`', detail: 'Path A (`pref 150`, `tloc-pref 0`, `OSPF-ext`) vs Path B (`pref 100`, `tloc-pref 500`, `connected`). **Winner: Path A**—because Step 4 (`OMP preference`) executes strictly before Step 5 (`tloc-preference`) and Step 6 (`Origin`).' },
      { term: 'Case 2: Local RIB AD Overrides All OMP Attributes', detail: 'Path A (OMP `pref 900`, `AD 251`) vs Path B (local VRF `eBGP`, `AD 20`). **Winner: Local `eBGP`**. Path A shows `C,R` (or omitted from `I`) inside OMP because AD `20 < 251` wins at the VRF RIB.' },
      { term: 'Case 3: Tied Best-Path ECMP vs `Origin Metric` Split', detail: 'Path A (`pref 100`, `tloc-pref 100`, `OSPF-intra`, `metric 20`, `SysIP 10.255.0.2`) vs Path B (`pref 100`, `tloc-pref 100`, `OSPF-intra`, `metric 20`, `SysIP 10.255.0.1`). **Outcome: Both install as ECMP** (up to `ecmp-limit`)! If Path B’s metric changes to `10`, Path B wins **alone**.' }
    ],
    architectureDetails: [
      { term: 'Decision Matrix Worksheet Method', title: 'Decision Matrix Worksheet Method', detail: 'Evaluate every candidate path strictly top-down using one row per check: `(1) Active/non-stale → (2) BFD Up & TLOC Resolved → (3) Local AD → (4) OMP preference (higher) → (5) tloc-preference (higher) → (6) Origin Code → (7) Origin Metric (lower, same origin) → (8) ECMP tie-set (up to ecmp-limit)`. Eliminate losers immediately at the first failing row.' },
      { term: 'Why Engineers Mispredict Case 4 (Mixed BFD Failure)', title: 'Why Engineers Mispredict Case 4 (Mixed BFD Failure)', detail: 'Even a path with `OMP preference 999` is **eliminated at Step 2** if its TLOC’s BFD session is `down`. That instantly promotes the `send-backup-paths` candidate (e.g., DC2 `pref 100`) to `C,I,R`.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Always confirm both **inbound and outbound** decision matrices separately in dual-DC designs; a tie-breaker favoring DC1 outbound and DC2 inbound causes stateful firewall drops.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Document expected winning paths in design sign-off sheets and verify actual live CLI output (`show sdwan omp routes vpn 10 <prefix> detail` + `show ip cef vrf 10 <prefix>`) after every change window.' }
    ],
    cliConfigs: [
      {
        title: 'Worked Scenario Table: 4 Candidate Paths for 10.10.200.0/24 (Simulated evidence)',
        label: 'Worked Scenario Table: 4 Candidate Paths for 10.10.200.0/24 (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Prefix: VPN 10 / 10.10.200.0/24 | ecmp-limit: 4 | send-backup-paths: ON
! Path 1 (DC1-MPLS): PREF=200 | TLOC-PREF=100 | ORIGIN=eBGP  | METRIC=0  | BFD=up   -> C,I,R (ECMP #1)
! Path 2 (DC1-INET): PREF=200 | TLOC-PREF=100 | ORIGIN=eBGP  | METRIC=0  | BFD=up   -> C,I,R (ECMP #2)
! Path 3 (DC2-MPLS): PREF=100 | TLOC-PREF=500 | ORIGIN=conn  | METRIC=0  | BFD=up   -> R     (Backup!)
! Path 4 (DC1-LTE):  PREF=200 | TLOC-PREF=100 | ORIGIN=eBGP  | METRIC=0  | BFD=down -> Unresolved`
      },
      {
        title: 'Verify Exact Winner & CEF Load-Share (Simulated evidence)',
        label: 'Verify Exact Winner & CEF Load-Share (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp routes vpn 10 10.10.200.0/24 detail
show ip cef vrf 10 10.10.200.0 detail
! Expected: Only Path 1 (DC1-MPLS) & Path 2 (DC1-INET) installed in CEF;
!           Path 3 pre-staged as backup; Path 4 excluded (BFD down).`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `Path 1` and `Path 2` tie at every step and both install as **`C,I,R`** ECMP in CEF. `Path 3` stays pre-staged as **`R`** (losing on `PREF 100 < 200` despite `TLOC-PREF 500` and `connected`), while `Path 4` is excluded because `BFD=down`.',
    comparisonTable: {
      title: 'OMP Best-Path Quick Reference Matrix (Steps 1–8)',
      headers: ['Order', 'Criterion', 'Winning Direction', 'Common Gotcha'],
      rows: [
        ['1', 'Active vs Stale', 'Active beats Stale', 'Graceful Restart keeps Stale for 12h'],
        ['2', 'TLOC Resolution & BFD', 'Resolved + BFD `up`', 'Dead TLOC loses regardless of `pref`'],
        ['3', 'Local RIB AD', 'Lowest AD (`eBGP 20 < OMP 251`)', 'Local backdoor beats `pref 999`'],
        ['4', 'OMP `preference`', 'Highest wins (default `0`)', 'Beats `tloc-preference` & `Origin`'],
        ['5', 'TLOC `tloc-preference`', 'Highest wins (default `0`)', 'Shared across all vRoutes on that TLOC'],
        ['6', 'Origin Code', '`conn > static > eBGP > OSPF > EIGRP > iBGP`', 'Mixed DC1 eBGP vs DC2 OSPF bias'],
        ['7', 'Origin Metric', 'Lowest wins (same origin only)', 'Breaks ECMP silently on OSPF cost'],
        ['8', 'ECMP / Tie-Break', 'Up to `ecmp-limit` (default `4`)', 'Cap aligned with `send-path-limit`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Engineers expect DC1-MPLS and DC1-INET to ECMP, but DC1-MPLS wins 100% alone',
        causes: ['Tiny difference in `tloc-preference` (`101` vs `100`) or `origin-metric` (`20` vs `25`) breaks the ECMP tie silently.'],
        resolution: ['Diff all 8 fields side-by-side inside `show sdwan omp routes vpn 10 <prefix> detail` to expose the exact tie-breaker line.']
      },
      {
        symptom: 'A higher-preference backup DC path fails to promote when the primary DC’s WAN link drops',
        causes: ['Backup path’s TLOC is either missing, filtered by `color restrict`, or also `BFD down`.'],
        resolution: ['Verify `show sdwan omp tlocs` and `show sdwan bfd sessions` for the backup DC before assuming OMP policy error.']
      }
    ],
    labExercise: {
      title: 'Lab: Solving 5 Multi-Path OMP Scenarios by Hand & CLI',
      objectives: ['Predict winning, ECMP, and backup paths accurately before checking CLI', 'Spot silent ECMP-breaking attribute mismatches'],
      steps: [
        'Evaluate the 4-path worked scenario table above and verify why Path 3 (`TLOC-PREF 500`, `connected`) still loses to Path 1 & Path 2.',
        'Modify Path 2’s `TLOC-PREF` to `99` and predict the new outcome (`Path 1` alone, `Path 2` backup).',
        'Verify both outcomes on `show sdwan omp routes vpn 10 10.10.200.0/24 detail` and `show ip cef vrf 10`.'
      ]
    },
    interviewQA: [
      { q: 'In the 4-path worked table above, why did Path 3 (`TLOC-PREF 500`, `connected`) lose to Path 1 (`PREF 200`, `TLOC-PREF 100`, `eBGP`)?', a: 'B1-B2: Because `OMP preference` (`200` vs `100`) is checked strictly *before* `tloc-preference` and `Origin Code`. Senior Detail: Path 3 stays pre-staged as a valid backup route (`R`) thanks to `send-backup-paths`, ready to take over immediately if Path 1 and Path 2 lose BFD.', difficulty: 'Principal' },
      { q: 'Why do Path 1 (`DC1-MPLS`) and Path 2 (`DC1-INET`) both install into CEF in the worked scenario?', a: 'B1-B2: They tie on every single step from active status through origin metric, and `ecmp-limit` allows up to 4 paths. Senior Detail: With `weight` equal (default `1`), CEF performs equal-cost flow-based hashing across both transports automatically.', difficulty: 'Senior' },
      { q: 'Why is Path 4 (`DC1-LTE`, `PREF 200`) completely ignored despite having the highest `OMP preference`?', a: 'B1-B2: Because its BFD tunnel is `down`, so OMP marks it unresolved. Senior Detail: Step 2 (TLOC resolved + BFD up) eliminates dead tunnels *before* `preference` is even compared, preventing traffic from blackholing onto a down cellular circuit.', difficulty: 'Senior' },
      { q: 'If two OSPF-originated paths tie on `preference` and `tloc-preference`, one with metric `10` and one with metric `20`, do they ECMP?', a: 'B1-B2: No—the lower metric (`10`) wins alone. Senior Detail: Metric comparison (Step 7) executes *before* ECMP; ECMP only kicks in when all attributes through origin metric match identically.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Routing Guide — OMP Best-Path Examples', url: REFS.sdwanRouting },
      { label: 'Cisco Catalyst SD-WAN Design Guide — Path Selection', url: REFS.sdwanCvd }
    ]
  });
})();
