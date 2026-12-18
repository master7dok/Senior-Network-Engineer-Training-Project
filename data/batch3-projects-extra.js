// Batch 3 Stream 8A Expansion:
// +5 Enterprise Architecture Assignments (total 8) & +5 Multi-Wave Migration Projects (total 8)
// Pushes onto window.ARCHITECTURE_ASSIGNMENTS and window.MIGRATION_PROJECTS.
// 100% offline file:// compatible; fictional enterprise details only; zero fetch() or ES module imports.
(() => {
  'use strict';

  window.ARCHITECTURE_ASSIGNMENTS = window.ARCHITECTURE_ASSIGNMENTS || [];
  window.MIGRATION_PROJECTS = window.MIGRATION_PROJECTS || [];

  window.ARCHITECTURE_ASSIGNMENTS.push(
    {
      id: 'arch-arista-evpn-dc-2spine-4leaf-2border',
      title: 'Enterprise Arista EVPN-VXLAN Data Center Fabric (2 Spine · 4 Leaf · 2 Border Leaf)',
      roleFocus: 'Principal Data Center Network Architect · Arista EOS EVPN-VXLAN',
      businessDrivers:
        'Consolidate legacy three-tier VLAN/HSRP server halls into a non-blocking, automated Arista EOS Leaf-Spine EVPN-VXLAN fabric supporting multi-tenant segmentation (Corp, DMZ, PCI), active-active server dual-homing, deterministic North-South NGFW/WAN handoff, and sub-second failure recovery via Arista AVD and CloudVision.',
      requirements: [
        'Deploy 2 Spine switches (`SPINE-1`, `SPINE-2`: Arista 7060X5), 4 Server Leaf switches in 2 MLAG pairs (`LEAF-1A/1B`, `LEAF-2A/2B`: Arista 7050X4), and 2 Border Leaf switches (`BORDER-1`, `BORDER-2`: Arista 7050X4/7280R3) using 100G/400G eBGP Underlay (RFC 7938 + RFC 5549 BGP Unnumbered) and eBGP L2VPN EVPN Overlay.',
        'Dual-home compute, hypervisor, and NVMe/TCP storage servers across each Leaf MLAG pair via active LACP port-channels with Anycast Gateway (`VARP` `ip virtual-router mac-address`) active on every Leaf.',
        'Implement Symmetric IRB EVPN-VXLAN across 3 isolated tenant VRFs (`CORP-VRF`, `DMZ-VRF`, `PCI-VRF`) with unique L3VNIs, deterministic Route Distinguishers (`RD`), Route Targets (`RT`), and VLAN-mapped L2VNIs (`10000 + VLAN-ID`).',
        'Terminate redundant Border Leaf L3Out peerings toward Active/Passive perimeter NGFWs (`AS 65200`) and dual WAN Core routers (`AS 65300`) using per-VRF eBGP (`VRF-lite`) and conditional `0.0.0.0/0` origination into EVPN Type-5.',
        'Isolate all switch management, `eAPI` JSON-RPC, `TerminAttr` / CloudVision streaming telemetry, NTP, and Syslog inside a dedicated `VRF MGMT` out-of-band (`OOB`) network backed by redundant OOB switches.'
      ],
      constraints: [
        'All Spine-to-Leaf, Spine-to-Border, and MLAG Peer-Link trunks must enforce Jumbo MTU >= 9216 bytes (`ip mtu` / `mtu 9216`) with zero VXLAN fragmentation (`show vxlan config-sanity` clean).',
        'Zero direct inter-VRF route leaking inside the Leaf-Spine fabric: all `CORP <-> DMZ <-> PCI` flows must inspect through the perimeter NGFW cluster attached to Border Leaves.',
        'MLAG Peer-Link loss must never cause dual-active VTEP split-brain (`peer-address heartbeat` over `VRF MGMT`, `reload-delay mlag 300`, `reload-delay non-mlag 330`).'
      ],
      deliverables: [
        'Complete ASCII Topology Diagram illustrating Spine/Leaf/Border uplinks, MLAG Peer-Links, dual-homed servers, NGFW/WAN L3Out, and OOB `VRF MGMT`.',
        'Full Addressing, ASN, Loopback/VTEP, L2VNI/L3VNI, RD, and RT Allocation Matrix for `CORP`, `DMZ`, and `PCI` VRFs.',
        'Control-Plane & Data-Plane Packet Walk tracing EVPN Type-2 (MAC/IP), Type-3 (IMET), and Type-5 (IP-Prefix) propagation for East-West Symmetric IRB and North-South Border egress.',
        'Failure Domain Acceptance Runbook analyzing (1) Spine loss, (2) Leaf MLAG Peer-Link loss, and (3) Border Leaf uplink isolation.'
      ],
      gradingRubric: [
        {
          criterion: 'eBGP Underlay/Overlay & Symmetric IRB Design',
          weight: '30%',
          expectation: 'Clean RFC 7938 unique ASN per Spine/Leaf-Pair, RFC 5549 link-local peering, `next-hop-unchanged` on Spines for EVPN, and Symmetric IRB using identical L3VNI per VRF across all VTEPs.'
        },
        {
          criterion: 'Addressing, VNI & RD/RT Determinism',
          weight: '25%',
          expectation: 'Non-overlapping `Loopback0` (Router-ID) vs `Loopback1` (Anycast MLAG VTEP), deterministic `10000+VLAN` L2VNIs, `500xx` L3VNIs, and collision-free `RD`/`RT` schemas.'
        },
        {
          criterion: 'MLAG Resilience & Failure Domain Analysis',
          weight: '25%',
          expectation: 'Properly models Spine ECMP rehash, MLAG Peer-Link + OOB heartbeat split-brain prevention, `reload-delay` sequencing, and Border Leaf `0.0.0.0/0` failover.'
        },
        {
          criterion: 'Border L3Out, NGFW Isolation & OOB Telemetry',
          weight: '20%',
          expectation: 'Enforces inter-VRF NGFW hairpinning via Border L3Out without fabric leaks, plus complete `VRF MGMT` isolation for TerminAttr/CVP and AVD CI/CD compliance.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Spines (`AS 65100`) run pure eBGP IPv4/IPv6 Unnumbered underlay (`RFC 5549`) plus eBGP `evpn` route-server mode with `next-hop-unchanged` and zero VXLAN VTEPs. Each MLAG pair (`LEAF-1A/1B` `AS 65101`, `LEAF-2A/2B` `AS 65102`, `BORDER-1/2` `AS 65103`) shares an Anycast VTEP IP on `Loopback1` while retaining unique `Loopback0` Router-IDs and `RD <Loopback0>:<VNI>`. East-West routing executes via Symmetric IRB over shared L3VNIs (`50010` CORP, `50020` DMZ, `50030` PCI) with Anycast VARP (`00:1c:73:00:00:99`) on every leaf. North-South and inter-VRF inspection transits Border Leaf `VRF-lite` eBGP peers to Active/Passive NGFWs (`AS 65200`) and WAN (`AS 65300`), while `VRF MGMT` isolates all OOB telemetry and MLAG heartbeats.',
        addressingMatrix: [
          'ASNs: Spines=65100 | Leaf-1A/1B=65101 | Leaf-2A/2B=65102 | Border-1/2=65103 | NGFW-HA=65200 | WAN-Core=65300',
          'Loopback0 (Router-ID/eBGP EVPN): SPINE1=10.250.0.1/32, SPINE2=10.250.0.2/32, L1A=10.250.0.11/32, L1B=10.250.0.12/32, L2A=10.250.0.13/32, L2B=10.250.0.14/32, B1=10.250.0.21/32, B2=10.250.0.22/32',
          'Loopback1 (Shared MLAG Anycast VTEP): Leaf-1 Pair=10.250.1.11/32 | Leaf-2 Pair=10.250.1.12/32 | Border Pair=10.250.1.21/32 (Unique VTEP per pair)',
          'CORP-VRF: L3VNI 50010 (RT 50010:50010) | VLAN 110 Web/App 10.10.10.0/24 -> L2VNI 10110 (RT 10110:10110) | VLAN 111 DB 10.10.11.0/24 -> L2VNI 10111',
          'DMZ-VRF: L3VNI 50020 (RT 50020:50020) | VLAN 210 Public-VIP-Backend 10.20.10.0/24 -> L2VNI 10210 | L3Out Transit to NGFW: 10.251.20.0/29',
          'PCI-VRF: L3VNI 50030 (RT 50030:50030) | VLAN 310 Cardholder-App 10.30.10.0/24 -> L2VNI 10310 | L3Out Transit to NGFW: 10.251.30.0/29',
          'OOB Management (VRF MGMT): 10.254.0.0/24 (Mgmt1 switches .11-.22, MLAG heartbeat peers, CVP/TerminAttr/Syslog .50-.55)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== ASCII TOPOLOGY DIAGRAM (2 SPINE · 4 LEAF · 2 BORDER LEAF · OOB) ===\n' +
          '          [WAN-CORE AS 65300]           [NGFW-HA AS 65200]\n' +
          '             |          |                  |          |\n' +
          '        (eBGP L3Out)    |             (VRF-lite eBGP per VRF)\n' +
          '             |          |                  |          |\n' +
          '          +-----+    +-----+            +--------+--------+ (MLAG Po2000)\n' +
          '          |BDR-1|====|BDR-2|------------+                 |\n' +
          '          +--+--+    +--+--+            |   100G/400G     |\n' +
          '             |  \\    /  |               |  eBGP RFC 5549  |\n' +
          '             |   \\  /   |               |  + EVPN Fabric  |\n' +
          '          +--+----+--+--+--+            |                 |\n' +
          '          |   SPINE-1   |  |  SPINE-2   |  (AS 65100)     |\n' +
          '          +--+----+--+--+--+------------+-----------------+\n' +
          '            / \\   / \\  \\ / \\   / \\\n' +
          '           /   \\ /   \\  X   \\ /   \\\n' +
          '    +------+----+--+  +-+----+-----+----+    [OOB SW-1/2 VRF MGMT]\n' +
          '    |LEAF-1A|LEAF-1B| |LEAF-2A|LEAF-2B |     10.254.0.0/24\n' +
          '    +---+---+---+---+ +---+---+---+----+     (Mgmt1 Heartbeat/CVP)\n' +
          '        | MLAG Po10 |     | MLAG Po20 |\n' +
          '     [Compute/Storage]  [PCI/DMZ Hosts]\n\n' +
          '=== ROUTE PROPAGATION TRACE (SYMMETRIC IRB & L3OUT) ===\n' +
          '1. Host-A (10.10.10.50, VLAN 110, CORP-VRF on LEAF-1A/1B) sends ARP -> VARP GW 10.10.10.1 (00:1c:73:00:00:99).\n' +
          '2. LEAF-1A/1B originate EVPN Type-2 (MAC+IP 10.10.10.50/32, L2VNI 10110, L3VNI 50010, Router-MAC, Next-Hop 10.250.1.11) -> Spines (next-hop-unchanged) -> LEAF-2A/2B & BORDER-1/2.\n' +
          '3. East-West to Host-B (10.10.11.60, VLAN 111, CORP-VRF on LEAF-2): LEAF-1 encapsulates packet with outer VXLAN VNI=50010 (L3VNI!), inner DMAC=LEAF-2 Router-MAC -> LEAF-2 decapsulates, routes in CORP-VRF to VLAN 111 Host-B.\n' +
          '4. North-South / Inter-VRF (CORP -> PCI): Packet hits LEAF-1 default/summary EVPN Type-5 (0.0.0.0/0 or 10.30.0.0/16 via VNI 50010, Next-Hop 10.250.1.21) -> BORDER-1/2 routes out CORP VRF-lite eBGP -> NGFW inspects -> re-enters PCI VRF-lite eBGP.\n\n' +
          '=== 3 FAILURE SCENARIOS (SIMULATED ACCEPTANCE) ===\n' +
          '1. Spine Loss (SPINE-1 down): eBGP BFD drops SPINE-1 links in <300ms; ECMP hashes 100% flows across SPINE-2; `show bgp evpn summary` shows zero control-plane outage via SPINE-2.\n' +
          '2. Leaf MLAG Peer-Link Loss (LEAF-1A/1B Po2000 down): Secondary detects Primary alive via `VRF MGMT` heartbeat (0 split-brain!), errdisables Secondary dual-attached ports; Anycast VTEP 10.250.1.11 remains healthy on Primary; `reload-delay mlag 300` protects reboot recovery.\n' +
          '3. Border Leaf Uplink Isolation (BORDER-1 NGFW/WAN links down): BORDER-1 stops originating `0.0.0.0/0` Type-5 into EVPN; Leaves shift North-South traffic solely to BORDER-2 VTEP 10.250.1.21 (`<1s` BGP convergence; `show vxlan config-sanity` passes).'
      }
    },
    {
      id: 'arch-juniper-evpn-campus-srx-mist',
      title: 'Multi-Building Enterprise Campus (Juniper EX4400/4650 EVPN-VXLAN + Mist Assurance + SRX MNHA)',
      roleFocus: 'Principal Campus & Security Architect · Juniper Mist & Junos EVPN',
      businessDrivers:
        'Modernize a 4-building corporate campus onto a single cloud-managed Mist AI Wired/Wi-Fi Assurance fabric backed by Juniper EX4650/EX4400 EVPN-VXLAN switching and SRX4120 Multinode High Availability (MNHA) edge firewalls, eliminating Spanning Tree loops and Chassis Cluster ICL fragility while enforcing dynamic Zero-Trust NAC across Corp, IoT, and Guest VRFs.',
      requirements: [
        'Deploy Edge-Routed Bridging (ERB) EVPN-VXLAN across building core/distribution (`EX4650-48Y` Spine/Border) and access closets (`EX4400-48MP` multi-gig PoE++ Leaves) using `MAC-VRF` (`vlan-aware`) and Anycast IRB gateways.',
        'Connect dual-homed access closets, Mist AP45/AP47 Wi-Fi 6E/7 access points, and building servers using EVPN All-Active ESI-LAG (`esi` + LACP active) rather than stretched multi-building Virtual Chassis.',
        'Integrate Mist Wired Assurance, Wi-Fi Assurance, Mist Access Assurance (cloud 802.1X EAP-TLS + RadSec `TCP/2083` + MAB/PSK IoT profiling), and Marvis VNA (`SLE` metrics + automated `dPCAP`).',
        'Deploy Juniper SRX4120 Multinode High Availability (`MNHA`) edge firewalls (`services high-availability` L3 ICL + BFD session sync) inspecting all North-South and inter-VRF (`CORP-VRF`, `IOT-VRF`, `GUEST-VRF`) traffic via eBGP Type-5 handoff.',
        'Enforce dedicated out-of-band management (`mgmt_junos` routing instance), zero-touch Mist provisioning (`outbound-ssh` / `mist-cloud`), and NTP/Syslog telemetry.'
      ],
      constraints: [
        'Zero Chassis Cluster fabric/control L2 links permitted across buildings (MNHA must synchronize state over routed L3 links across campus fiber).',
        'Legacy building-management IoT sensors and IP badge controllers lack 802.1X supplicants and require Mist Access Assurance MAC-auth + dynamic `IOT-VRF` Group-Based Policy (`GBP`) or VLAN isolation.',
        'End-to-end campus failover during single EX4650 Spine or SRX MNHA node loss must converge within `<1 second` without breaking active Teams/VoIP calls.'
      ],
      deliverables: [
        'Campus ERB EVPN-VXLAN vs CRB Design Decision Record including `MAC-VRF` and `ESI-LAG` port standards.',
        'SRX4120 MNHA Topology & Routing Integration Blueprint detailing Active/Backup state sync, BFD liveness, and VRF security zone policies.',
        'Mist Organization/Site Switch & WLAN Template Specification covering SLE thresholds, Marvis Actions auto-remediation gates, and RadSec/EAP-TLS policies.',
        'Campus Addressing, ASN, VNI, and ESI Allocation Matrix + Pilot Building Acceptance Checklist.'
      ],
      gradingRubric: [
        {
          criterion: 'Junos ERB EVPN-VXLAN & ESI-LAG Design',
          weight: '30%',
          expectation: 'Properly separates `EX4650` Spine/Border from `EX4400` ERB Leaves, uses `MAC-VRF` with symmetric Type-5 VRF routing and unique 10-byte `ESI` values on all-active LAGs.'
        },
        {
          criterion: 'SRX MNHA & Multi-VRF Security Isolation',
          weight: '25%',
          expectation: 'Replaces legacy Chassis Cluster with L3-routed SRX MNHA ICL + BFD failover, terminating `CORP`, `IOT`, and `GUEST` VRFs in dedicated security zones with zero inter-VRF fabric leaks.'
        },
        {
          criterion: 'Mist Assurance, Access Assurance & Telemetry',
          weight: '25%',
          expectation: 'Designs Mist Campus Templates, RadSec EAP-TLS + IoT MAB enforcement, Marvis cable/VLAN diagnostics, and SLE reliability targets.'
        },
        {
          criterion: 'Resilience, OOB & Operational Acceptance',
          weight: '20%',
          expectation: 'Clean `mgmt_junos` isolation, MTU >= 9216 verification, and measurable failover tests for Spine, ESI-LAG link, and SRX MNHA node reload.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Each building deploys `EX4400-48MP` ERB Leaves dual-homed via 25G/100G links to a campus `EX4650` Spine/Border pair running eBGP underlay (`AS 65110` Spines, unique `AS 65111+` per Leaf) and EVPN overlay (`MAC-VRF` + Tenant VRFs `CORP-VRF`, `IOT-VRF`, `GUEST-VRF`). Dual-homed closets and Mist APs leverage EVPN Type-1/Type-4 `ESI-LAG` without STP across distribution links. Campus edge `SRX4120` firewalls run Junos MNHA over L3 routed campus interconnects (`ICL` + `BFD`), peering per-VRF eBGP with `EX4650` Border Leaves to enforce stateful Zone policies across Corp, IoT, Guest, and Internet.',
        addressingMatrix: [
          'Underlay & EVPN Loopbacks: Lo0 10.250.10.0/24 | VTEP Loopbacks 10.250.11.0/24 | Spine AS 65110, Leaf AS 65111-65118',
          'CORP-VRF (L3VNI 50100): Bldg1-4 Corp VLANs 110-140 (10.10.10.0/24 - 10.10.40.0/24 -> L2VNI 10110-10140) | Voice 10.10.200.0/23',
          'IOT-VRF (L3VNI 50200): BMS/Cameras/Badge VLANs 210-220 (10.20.10.0/23 -> L2VNI 10210-10220, strict allowlist to BMS server only)',
          'GUEST-VRF (L3VNI 50300): Guest Wi-Fi VLAN 310 (10.30.0.0/22 -> L2VNI 10310, Internet-only egress via SRX MNHA)',
          'SRX MNHA: Active/Backup Node-1/2 L3 ICL 10.252.0.0/30 + BFD (100ms x 3) | OOB `mgmt_junos`: 10.254.10.0/24'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '1. EVPN Control & Data Plane: `show bgp summary` and `show evpn database` show all EX4400 Leaves Established; Type-2 MAC/IP and Type-5 VRF prefixes propagated cleanly.\n' +
          '2. ESI-LAG Resilience: Disable one 25G uplink on EX4400 -> Type-1 EAD mass-withdraw converges traffic onto surviving EX4650 Spine in <300ms with 0 dropped VoIP frames.\n' +
          '3. SRX MNHA Failover: `show chassis high-availability information` confirms `In-Sync`; trigger graceful MNHA switchover -> `IOT-VRF` and `CORP-VRF` sessions survive without re-authentication.\n' +
          '4. Mist Assurance & Access: Mist dashboard reports Switch/AP `Connected`, Wired SLE Successful Connects >99.5%, RadSec EAP-TLS `Accept`, and IoT MAB pinned to `IOT-VRF`.'
      }
    },
    {
      id: 'arch-extreme-spbm-fabric-hospital',
      title: 'Mission-Critical Hospital Campus: Extreme Fabric Connect (SPBM IS-IS, SMLT/vIST & Fabric Attach)',
      roleFocus: 'Principal Healthcare / OT Network Architect · Extreme Fabric Engine',
      businessDrivers:
        'Provide sub-second deterministic network healing, native PIM-free surgical/PACS IP multicast, and stealth core segmentation for a 900-bed acute care hospital and central utility plant—isolating life-safety biomedical telemetry, MRI/CT PACS imaging, HVAC/BMS OT, and clinical EHR workstations without Spanning Tree.',
      requirements: [
        'Build an IP-free SPBM IS-IS (`802.1aq` / `802.1ah`) campus core and distribution fabric on Extreme Fabric Engine (`7520`/`5720` BCB/BEB nodes) using dual Backbone VLANs (`B-VLAN 4051` Primary and `4052` Secondary) for active-active Equal-Cost Tree (`ECT`) ECMP.',
        'Deploy `Virtual IST (vIST)` SMLT clusters on clinical distribution BEB pairs for resilient dual-homed medical server racks and access closets without physical dedicated inter-switch trunk bottlenecks.',
        'Automate edge closet and wireless AP provisioning using Switch Engine (`5420`/`5520`) + Extreme Wi-Fi 6E/7 APs operating as **Fabric Attach (FA)** clients with authenticated LLDP TLVs (`fa message-authentication`), dynamically binding edge ports to 24-bit `I-SID`s.',
        'Enforce strict multi-tenant clinical isolation using **L3 VSNs** (`MED-EHR`, `BIO-TELEMETRY`, `BMS-OT`, `CORP-ADMIN`, `GUEST`) mapped to unique `I-SID`s (`50010`–`50050`), **L2 VSNs** for legacy non-routable telemetry VLANs, and native **IP Multicast over SPB** (`igmp snoop` without PIM/RP) for surgical video/PACS.',
        'Integrate ExtremeCloud IQ (`XIQ`) CoPilot AIOps + Universal ZTNA (`RadSec TCP/2083`) with local clinical RADIUS survivability and firewall-enforced L3 VSN inter-VRF boundaries.'
      ],
      constraints: [
        'Zero Spanning Tree Protocol allowed on any fabric inter-switch link (`NNI`); hardware Reverse Path Forwarding Check (`RPFC`) must enforce mathematical loop prevention.',
        'Failover on any core fiber cut or distribution BEB reload must converge within `<200 ms` so live patient-monitoring telemetry and wireless clinical voice calls never disconnect.',
        'Zero direct IT-to-Biomedical/OT routing (`MED-EHR` <-> `BIO-TELEMETRY` <-> `BMS-OT`): all cross-VRF inspection must transit dual-homed clinical NGFWs via explicit `L3 VSN` border handoffs.'
      ],
      deliverables: [
        'Hospital Fabric Connect HLD depicting Core BCBs, Clinical Distribution BEB `vIST/SMLT` pairs, Switch Engine Fabric Attach closets, and Clinical NGFW L3 VSN boundaries.',
        'Deterministic 24-bit `I-SID`, `B-VLAN`, `manual-area`, `nick-name`, and `B-MAC` Plan covering all 5 hospital VRFs and surgical multicast streams.',
        'Brownfield Biomedical & BMS Onboarding Security Guide detailing Fabric Attach authentication, MAC-binding/passive profiling, and local survivability if WAN/XIQ drops.',
        'Hospital Acceptance Test Runbook verifying Core NNI fiber pull (`<200 ms`), `vIST` SMLT peer reload, and PIM-free surgical multicast join/leave latency.'
      ],
      gradingRubric: [
        {
          criterion: 'SPBM IS-IS Control Plane & Dual B-VLAN ECMP',
          weight: '30%',
          expectation: 'Correctly configures single-protocol IS-IS SPBM (`4051/4052` B-VLANs, unique `nick-name` / `system-id`, zero core NNI IPs, RPFC loop elimination).'
        },
        {
          criterion: 'Medical/OT L2/L3 VSN & Multicast Architecture',
          weight: '25%',
          expectation: 'Clean separation of `MED-EHR`, `BIO-TELEMETRY`, `BMS-OT`, and `GUEST` into distinct `L3 VSN` `I-SID`s, NGFW border inspection, and native SPB IP multicast without PIM.'
        },
        {
          criterion: 'vIST/SMLT Resilience & Fabric Attach Automation',
          weight: '25%',
          expectation: 'Proper `vIST` SMLT peer configuration across SPBM core and authenticated LLDP Fabric Attach edge onboarding with UNI `bpdu-guard` protection.'
        },
        {
          criterion: 'Healthcare Safety, Survivability & XIQ Telemetry',
          weight: '20%',
          expectation: 'Proves continuous local telemetry/voice survival during WAN outage, stealth core protection (`traceroute` invisibility), and `<200ms` acceptance tests.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'A redundant Core (`CORE-BCB1/2`: 7520) and Clinical Distribution BEB pairs (`DIST-A1/A2`, `DIST-B1/B2`: 5720) run pure Extreme Fabric Engine SPBM IS-IS (`manual-area 49.0010`, `B-VLAN 4051/4052`). Distribution pairs run `Virtual IST (vIST)` SMLT over the SPBM fabric for dual-homed server/closet attachments. Switch Engine 5420 closets and Extreme Wi-Fi 6E/7 APs auto-signal VLAN-to-`I-SID` memberships via authenticated LLDP **Fabric Attach**. Patient monitors, PACS imaging, BMS OT, and EHR traffic stay inside separate `L3 VSN` VRFs (`I-SID 50010–50050`), with cross-VRF inspection enforced strictly by a dual-homed NGFW cluster.',
        addressingMatrix: [
          'SPBM Underlay: Area 49.0010 | B-VLAN 4051 (Odd I-SIDs, ECT 1) & B-VLAN 4052 (Even I-SIDs, ECT 2) | Zero NNI IPs',
          'Core/Dist Nick-Names: CORE-BCB1=1.00.01, CORE-BCB2=1.00.02, DIST-A1=1.01.01, DIST-A2=1.01.02, DIST-B1=1.02.01, DIST-B2=1.02.02',
          'L3 VSN VRFs: MED-EHR (I-SID 50010, 10.110.0.0/16) | BIO-TELEMETRY (I-SID 50020, 10.120.0.0/16) | BMS-OT (I-SID 50030, 10.130.0.0/16) | GUEST (I-SID 50040, 10.140.0.0/16)',
          'L2 VSNs & Multicast: Legacy Nurse-Call L2VSN (I-SID 10115) | Surgical-Video IGMP-SPB (I-SID 10120, no PIM/RP)',
          'OOB Management (`VR-Mgmt`): 10.254.20.0/24 (XIQ IQAgent TCP/443 & RadSec TCP/2083)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '1. SPBM Core Health: `show isis adjacencies` displays `UP` on all NNI links; `show isis spbm` confirms dual B-VLANs 4051/4052 active with zero IP addresses configured on NNI interfaces.\n' +
          '2. vIST & Fabric Attach: `show virtual-ist` shows `UP` across SPBM; `show fa elements` and `show fa assignment` verify Switch Engine closets & APs dynamically bound to `I-SID 50010/50020`.\n' +
          '3. Deterministic Healing: Sever primary 100G Core NNI fiber -> IS-IS precomputed LFA/ECMP converges in 42 ms (`<200 ms` target) with zero dropped surgical video/telemetry packets.\n' +
          '4. Stealth Core & Conduit Audit: Traceroute from `MED-EHR` shows zero core BCB hops; cross-VRF packet from `GUEST` -> `BIO-TELEMETRY` blocked at clinical NGFW.'
      }
    },
    {
      id: 'arch-fortios-global-sase-advpn2',
      title: 'Global Multi-Region FortiGate 7.6 SD-WAN, ADVPN 2.0, FGCP HA & IKEv2 TCP/443 / ZTNA',
      roleFocus: 'Principal WAN & Security Architect · Fortinet FortiOS 7.6 & FortiManager',
      businessDrivers:
        'Standardize 2 regional data-center hubs and 80 global branch plants onto FortiGate 7.6 Secure SD-WAN + ADVPN 2.0 dynamic spoke-to-spoke shortcuts, FGCP Active/Passive NP7 clusters, FortiManager 7.6 Workspace CI/CD governance, and modern Dial-Up IKEv2 (TCP/443 + Entra ID SAML) + ZTNA Access Proxy remote access with zero legacy SSL-VPN dependencies.',
      requirements: [
        'Deploy Regional Dual-Hub FGCP Active/Passive HA FortiGate clusters (`FortiGate 1800F/900G` with NP7 offload, dedicated `ha1`/`ha2` + OOB `ha-mgmt`, `session-pickup enable`) in EMEA and AMER connected to dual-transport branch FortiGates (`120G/200F`).',
        'Architect Loopback-anchored BGP-per-Overlay IPsec tunnels (`IKEv2`, `AES256-GCM`) integrated with Secure SD-WAN Performance SLAs and **ADVPN 2.0** (`set advpn-select enable`, `set advpn-health-check`) so branches establish SLA-optimal direct spoke-to-spoke shortcuts.',
        'Enforce centralized IaC/GitOps governance via FortiManager 7.6 ADOMs, `Workspace` mode locking, Normalized Interface mappings, and Ansible/CI `install-preview` diff verification gates.',
        'Implement FortiOS 7.6.3+ Remote Access without SSL-VPN tunnel mode: deploy **Dial-Up IKEv2 IPsec** (`transport tcp` port `443` / UDP `4500` auto fallback) authenticated via **Entra ID SAML** + **FortiClient 7.4.4+ EMS** posture tags alongside **ZTNA Access Proxy** VIPs (`HTTPS`/`SSH`/`RDP`).',
        'Forward complete SD-WAN SLA, ADVPN shortcut, FGCP HA, and ZTNA posture logs to FortiAnalyzer 7.6 and enterprise SIEM.'
      ],
      constraints: [
        'Zero SSL-VPN tunnel-mode configurations permitted anywhere in the target FortiOS 7.6.3+ blueprint (SSL-VPN tunnel mode removed in 7.6.3).',
        'IKEv2 TCP/443 listener and ZTNA Access Proxy HTTPS/443 VIP MUST bind to separate public IP addresses (`VIP` / `secondary-IP`) to prevent TCP/443 socket collision.',
        'All IPsec overlay and remote-access tunnels must enforce NP7/CP9 offload compatibility and deterministic TCP MSS clamping (`1350`) to prevent large TLS payload blackholes.'
      ],
      deliverables: [
        'Global Multi-Region SD-WAN, ADVPN 2.0 & Remote Access HLD documenting Hub FGCP HA, BGP-per-Overlay topology, and public VIP separation.',
        'Addressing, ASN, Loopback, Overlay Tunnel, and SD-WAN Performance SLA Threshold Matrix.',
        'FortiManager 7.6 Workspace CI/CD Pipeline & ADOM Revision Rollback Specification.',
        'Remote Access Security Blueprint mapping Entra ID SAML claims + FortiClient EMS ZTNA tags to IKEv2 TCP/443 and ZTNA Access Proxy firewall policies.'
      ],
      gradingRubric: [
        {
          criterion: 'ADVPN 2.0, BGP-per-Overlay & SD-WAN SLA Design',
          weight: '30%',
          expectation: 'Clean loopback-anchored overlays, BGP route-reflector Hub policy with `route-map` SLA communities, and ADVPN 2.0 edge-initiated shortcut selection over best WAN.'
        },
        {
          criterion: 'FortiOS 7.6.3+ Remote Access (IKEv2 TCP/443 & ZTNA)',
          weight: '25%',
          expectation: 'Eliminates SSL-VPN cleanly, separates public IPs for IKEv2 TCP/443 vs ZTNA VIPs, and integrates Entra SAML + FortiClient 7.4.4+ EMS posture tags.'
        },
        {
          criterion: 'FGCP HA, NP7 Offload & MTU/MSS Discipline',
          weight: '25%',
          expectation: 'Specifies FGCP `ha1`/`ha2` + OOB `ha-mgmt`, `session-pickup`, NP7 `aes256gcm` offload, and `tcp-mss 1350` across overlays/RA.'
        },
        {
          criterion: 'FortiManager 7.6 CI Governance & Rollback',
          weight: '20%',
          expectation: 'Uses ADOM Workspace locking, normalized interfaces, CI `install-preview` dry-run checks, and ADOM revision/flash config rollback.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'EMEA (`FRA-HUB1/2`) and AMER (`IAD-HUB1/2`) Hubs run FGCP Active/Passive FortiGate 1800F clusters terminating dual DIA/MPLS overlays (`H1-T1`, `H1-T2`) anchored on Hub Loopbacks (`10.255.10.1-2`). Branches run FortiOS 7.6 SD-WAN zones with `advpn-select enable` + `advpn-health-check` so inter-branch voice/MES flows dynamically spawn direct NP7-offloaded ADVPN 2.0 shortcuts over whichever underlay meets `<80 ms` latency and `<1%` packet loss. Remote users connect with FortiClient 7.4.4+ via Entra ID SAML to Dial-Up IKEv2 (`203.0.113.10:443` `transport tcp`) while web/SSH apps publish via ZTNA Access Proxy (`203.0.113.11:443`). FortiManager 7.6 Workspace CI enforces normalized interfaces and revision-tagged rollbacks.',
        addressingMatrix: [
          'BGP ASNs: EMEA Hub AS 65400 | AMER Hub AS 65401 | Branch Spokes AS 65410-65499 (or 4200000100+)',
          'Loopbacks & Overlays: Hub Loopbacks 10.255.10.0/24 | Branch Loopbacks 10.255.20.0/24 | Overlay-1 (DIA) 10.200.0.0/16 | Overlay-2 (MPLS/5G) 10.201.0.0/16',
          'Public VIP Separation (No TCP/443 Conflict): Dial-Up IKEv2 TCP/443 = 203.0.113.10 | ZTNA Access Proxy TCP/443 = 203.0.113.11',
          'Remote Access Client Pool: 10.212.0.0/16 (routed back via Hub BGP; TCP MSS 1350)',
          'OOB & HA Sync: `ha-mgmt` 10.254.30.0/24 | FGCP `ha1`/`ha2` dedicated 10G back-to-back | FortiManager/FortiAnalyzer 10.254.30.10-11'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '1. FGCP & Offload: `get sys ha status` confirms `Synchronized` checksums; `diagnose npu np7 session-stats` shows active IPsec offloads.\n' +
          '2. ADVPN 2.0 Shortcuts: `diagnose sys sdwan health-check` passes SLA; `diagnose vpn tunnel list` on Branch-A shows dynamic `shortcut` tunnel directly to Branch-B over best transport.\n' +
          '3. Remote Access SAML & ZTNA: FortiClient 7.4.4+ authenticates via Entra SAML to `203.0.113.10:443` (`diagnose vpn ike gateway list` shows `tcp/443`, `eap` OK); ZTNA policy validates EMS posture tag against `203.0.113.11:443`.\n' +
          '4. FortiManager CI Gate: Workspace lock + `install-preview` returns zero unintended policy deletions; ADOM revision `v7.6-golden` archived for <5 min rollback.'
      }
    },
    {
      id: 'arch-k8s-cilium-hybrid-ngfw',
      title: 'Enterprise Bare-Metal & Hybrid Kubernetes: Cilium eBPF, BGP Control Plane, Gateway API & NGFW',
      roleFocus: 'Principal Cloud-Native & Network SRE Architect · Kubernetes, Cilium & PAN-OS',
      businessDrivers:
        'Eliminate `kube-proxy` `iptables` O(n) scaling bottlenecks and legacy NGINX Ingress annotation sprawl across bare-metal and hybrid Kubernetes clusters by standardizing on Cilium eBPF, Cilium BGP Control Plane VIP advertisement, Kubernetes Gateway API v1.2, deterministic Cilium Egress Gateway pinning toward Active/Passive Palo Alto NGFWs, and loop-free hybrid Split-DNS.',
      requirements: [
        'Deploy Cilium 1.16/1.17 eBPF with `kube-proxy-replacement: true` (cgroup socket-level `connect()` LB, tc/XDP datapath), `CiliumIdentity` label security, `CiliumNetworkPolicy` L3/L4/L7/DNS FQDN rules, and Hubble telemetry + Prometheus burn-rate alerts.',
        'Configure **Cilium BGP Control Plane** (`CiliumBGPClusterConfig`, `CiliumBGPPeerConfig`, `CiliumBGPAdvertisement`) peering eBGP with dual Arista/Cisco ToR switches to advertise `LoadBalancerIPPool` `/32` VIPs and per-node Pod CIDRs.',
        'Adopt **Kubernetes Gateway API v1.2** (`GatewayClass` `cilium`, `Gateway`, `HTTPRoute`, `GRPCRoute`, `TLSRoute`, `ReferenceGrant`) enforcing strict Platform-vs-App RBAC separation without legacy `Ingress` resources.',
        'Implement **Cilium Egress Gateway** (`CiliumEgressGatewayPolicy`) pinning outbound traffic from regulated namespaces (`pci-pay`, `erp-sync`) onto deterministic egress node IPs so perimeter **Active/Passive Palo Alto PA-NGFW** (PAN-OS 11.1) can enforce deterministic IP allowlists and symmetric return routing.',
        'Engineer hybrid Split-DNS uniting CoreDNS conditional forwarding (`corp.internal`) with enterprise Infoblox/PA DNS Proxy and cloud Private Resolvers without DNS loops or `toFQDNs` proxy cache misses.'
      ],
      constraints: [
        'Physical ToR switch transit VLANs/SVIs must enforce `loose` uRPF (not `strict`) if DSR (`loadBalancer.mode: dsr`) is enabled, or restrict LoadBalancer VIPs to `snat` mode during onboarding.',
        'All traffic between regulated Pods (`pci-pay`) and external partner APIs or on-prem databases must stay 100% flow-symmetric through the Active Palo Alto NGFW pair (`0` out-of-state TCP drops).',
        'Pod `veth` MTU must align mathematically with node underlay MTU (`1500` Native BGP vs `1450` VXLAN vs `1390` WireGuard+VXLAN) and NGFW zone MTU.'
      ],
      deliverables: [
        'End-to-End Packet & Identity Blueprint tracing: (1) External Client -> ToR ECMP -> Gateway API `HTTPRoute` -> Pod, (2) East-West eBPF `CiliumIdentity` Policy, and (3) Pod -> `CiliumEgressGatewayPolicy` -> Palo Alto NGFW -> Partner API.',
        'Cilium BGP Control Plane & ToR eBGP Peering Contract including `LoadBalancerIPPool`, graceful restart, and uRPF verification.',
        'Gateway API v1.2 RBAC & `ReferenceGrant` Security Specification replacing legacy `ingress-nginx` annotations.',
        'Hybrid Split-DNS & Hubble Network SRE SLO/Burn-Rate Runbook.'
      ],
      gradingRubric: [
        {
          criterion: 'Cilium eBPF, KPR & BGP Control Plane Engineering',
          weight: '30%',
          expectation: 'Properly designs `kubeProxyReplacement`, `CiliumBGPClusterConfig` eBGP peering to dual ToRs, `LoadBalancerIPPool` `/32` advertisements, and ToR `loose` uRPF / MTU math.'
        },
        {
          criterion: 'Gateway API v1.2 Multi-Team Architecture',
          weight: '25%',
          expectation: 'Separates infra `Gateway` / TLS ownership from developer `HTTPRoute` via `ReferenceGrant`, covering weighted canary shifts and L7 policies.'
        },
        {
          criterion: 'Egress Gateway & Palo Alto NGFW Flow Symmetry',
          weight: '25%',
          expectation: 'Uses `CiliumEgressGatewayPolicy` deterministic egress IPs matching PA-NGFW Security/NAT rules with symmetric return routes and HA failover integrity.'
        },
        {
          criterion: 'Hybrid DNS, Hubble Telemetry & SRE Operations',
          weight: '20%',
          expectation: 'Prevents Split-DNS loops between CoreDNS and Infoblox, keeps `toFQDNs` proxy working cleanly, and tracks Gateway 5xx / DNS latency via Hubble burn-rate alerts.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Bare-metal Kubernetes nodes run Cilium eBPF in Native Routing (`ipv4NativeRoutingCIDR: 10.244.0.0/16`, `kubeProxyReplacement: true`) with `CiliumBGPClusterConfig` establishing eBGP (`AS 65200`) to dual ToR switches (`AS 65011/65012`). Ingress enters via ToR ECMP `/32` `LoadBalancerIPPool` VIPs (`198.51.100.64/26`) terminated by Cilium Envoy `Gateway` (`Gateway API v1.2`) and routed to app namespaces via `HTTPRoute` + `ReferenceGrant`. Outbound regulated workloads (`namespace: pci-pay`) match a `CiliumEgressGatewayPolicy` pinning their egress SNAT IP to dedicated Egress Gateway nodes (`10.40.250.10/32`), guaranteeing deterministic Active/Passive Palo Alto NGFW policy attribution and symmetric return routing while CoreDNS conditionally forwards `corp.internal` to Infoblox via NGFW DNS Proxy.',
        addressingMatrix: [
          'Kubernetes Pod CIDR: 10.244.0.0/16 (blockSize /24 per node) | Service ClusterIP CIDR: 10.96.0.0/12',
          'BGP Advertised LoadBalancerIPPool (Gateway API VIPs): 198.51.100.64/26 (eBGP /32 ECMP to ToRs)',
          'Node Underlay & Egress Gateway Nodes: Nodes 10.40.10.0/24 | Dedicated EgressGW SNAT IPs: 10.40.250.10/32 & 10.40.250.11/32',
          'BGP ASNs: ToR-1=65011, ToR-2=65012 | K8s Cluster Cilium BGP=65200 | Palo Alto NGFW HA=65210 (Transit 10.40.1.0/29)',
          'MTU Budget: Physical Underlay 1500B (Native Routing Pod veth 1500B; or 9000B Jumbo Fabric -> 8950B if VXLAN)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '1. eBPF & BGP Plane: `cilium status` confirms `KubeProxyReplacement: True`; `cilium bgp peers` and `cilium bgp routes advertised ipv4 unicast` show `/32` VIPs on both ToR peers.\n' +
          '2. Gateway API v1.2: `kubectl get gateway,httproute,referencegrant -A` shows `Programmed=True`; canary 90/10 weight split routes cleanly without legacy Ingress objects.\n' +
          '3. Egress Gateway -> NGFW Symmetry: `cilium bpf egress list` maps `pci-pay` Pods to `10.40.250.10`; PAN-OS Traffic Log displays consistent `src=10.40.250.10` with zero `tcp-rst-from-server`/asymmetry drops.\n' +
          '4. DNS & Hubble SRE: CoreDNS forwards `corp.internal` cleanly to Infoblox; `hubble observe --verdict DROPPED` shows zero false `toFQDNs` denials.'
      }
    }
  );

  window.MIGRATION_PROJECTS.push(
    {
      id: 'mig-catalyst-to-juniper-ex-mist',
      title: 'Cisco Catalyst C3850/C9300 -> Juniper EX4100/EX4400 & Mist Wired/Access Assurance',
      sourcePlatform: 'Cisco Catalyst 3850/9300 Access Stacks (IOS-XE, Rapid-PVST+, Cisco ISE)',
      targetPlatform: 'Juniper EX4100/EX4400 (Junos OS 23.4+, EVPN-VXLAN / VC, Mist Wired & Access Assurance)',
      scopeAndRisk:
        'Migrate 24 campus access closets (~2,200 endpoints, Wi-Fi APs, IP phones, and PoE cameras) from Cisco Catalyst stacks and ISE to Mist-managed Juniper EX4100/EX4400 switches and Mist Access Assurance. Major risks: Rapid-PVST+ per-VLAN BPDU incompatibility with Junos RSTP/VSTP boundaries, PoE++ budget/port-speed parity, RADIUS CoA port mismatches (`1700` vs `3799`), and supplicant EAP-TLS server certificate SAN rejection.',
      waves: [
        {
          wave: 'Wave 0',
          name: 'Discovery, Port-Mapping Automation & Mist Access Assurance Parity',
          scope: 'Inventory, Optical/PoE Audit & PKI Trust Alignment',
          steps: [
            'Extract Cisco Catalyst `show running-config`, `show cdp neighbors`, `show power inline`, and `show authentication sessions` into a deterministic Python parser mapping every interface to Mist Switch Port Profiles.',
            'Audit legacy 10G/25G fiber optics and PoE++ wattage per closet; stage Juniper EX4100/EX4400 switches with identical Enterprise CA chains and RadSec (`TCP/2083`) / RADIUS CoA (`UDP/3799`) settings trusted by existing Windows/macOS EAP-TLS profiles.',
            'Build Mist Organization/Site Switch Templates (`Dynamic Port Configuration`, `LLDP-MED` Voice VLAN TLVs, `storm-control`, `bpdu-block-on-edge`, and `mgmt_junos` OOB).'
          ],
          exitCriteria: '100% of Catalyst port profiles translated into Mist Switch Templates; bench EX4400 passes EAP-TLS, MAB, CoA bounce, and LLDP-MED phone boot without supplicant prompts.'
        },
        {
          wave: 'Wave 1',
          name: 'ZTP Mist Onboarding, Core Uplink LACP & STP Boundary Hygiene',
          scope: 'Cloud Claiming, Core Interconnect & Pilot Closet Burn-In',
          steps: [
            'Claim EX4100/EX4400 switches in Mist via QR/Claim Code and boot on staging VLAN (`TCP/443` / `TCP/2200` outbound to Mist Cloud) to pull golden Junos OS and template config.',
            'Configure upstream LACP `mode active` trunks (`ESI-LAG` or Virtual Chassis uplinks) and enforce deterministic STP interoperability (`vstp` per-VLAN compatibility ONLY on temporary migration trunks to Catalyst core, or clean L3 routed boundary).',
            'Migrate 1 pilot non-critical floor closet outside business hours; verify Mist Wired SLE (`Throughput`, `Successful Connects`, `Switch Health`) and Marvis Actions cable/VLAN checks.'
          ],
          exitCriteria: 'Pilot EX4400 stack Online in Mist; LACP active bundled across both core peers; zero STP TCN loops or missing-VLAN alerts in Marvis.'
        },
        {
          wave: 'Wave 2',
          name: 'Per-Closet Access Refresh Waves (EAP-TLS, Voice & IoT)',
          scope: '2–3 Access Closets per Maintenance Night',
          steps: [
            'Pre-rack and pre-label new EX4100/EX4400 stacks with 1:1 RJ45 patch-panel mapping sheets; verify `dhcp-snooping`, `dynamic-arp-inspection`, and Dynamic Port Assignment rules.',
            'During window, swing fiber uplinks onto core LACP port-channels, transfer copper patch cords closet-by-closet, and confirm PoE+ power-up for APs, badge readers, and IP phones.',
            'Verify Mist Access Assurance live events: EAP-TLS endpoints land in `Corp`, phones negotiate `LLDP-MED` Voice VLAN, and legacy printers map via MAB.'
          ],
          exitCriteria: '100% closet endpoints authenticated (`Wired Successful Connects > 99.5%`); zero orphan MACs or PoE budget overruns.'
        },
        {
          wave: 'Wave 3',
          name: 'STP Hardening, ISE Decommission & Marvis Operational Handover',
          scope: 'Final Cleanup & Steady-State Telemetry',
          steps: [
            'Remove temporary `vstp` Cisco-compat shims once legacy Catalyst distribution/access links are retired; enforce standard `rstp` + `edge` + `bpdu-block-on-edge` across all user ports.',
            'Transition remaining wired RADIUS accounting/CoA away from legacy Cisco ISE onto Mist Access Assurance / RadSec and confirm 14 days of clean telemetry.',
            'Power down legacy C3850/C9300 hardware, archive configs in Git, and enable Marvis automated notifications for TDR cable faults and missing VLANs.'
          ],
          exitCriteria: 'All 24 closets managed declaratively in Mist; zero legacy Catalyst switches in production; Marvis SLE baseline green.'
        }
      ],
      verificationGates: [
        'Gate 1 (PKI & CoA Readiness): Bench EX4400 authenticates domain laptops via Mist Access Assurance / RadSec with 0 GPO certificate errors and executes CoA port bounce cleanly.',
        'Gate 2 (STP & LACP Integrity): `show lacp interfaces` shows `Collecting Distributing` on all uplink members and `show spanning-tree bridge` shows 0 unexpected root changes.',
        'Gate 3 (Mist Wired SLE Gate): Post-cutover closet maintains `Successful Connects > 99%` and `Switch Health > 99%` for 48h before next wave.'
      ],
      rollbackPlan:
        'Keep racked legacy Catalyst 3850/9300 stacks powered down (cables labeled 1:1 on adjacent rack slots) for 72 hours per closet wave: if unrecoverable NAC or legacy IoT incompatibility occurs, disconnect EX uplinks, re-seat marked Cisco uplinks + patch bundles, and power on Catalyst stack (`<45 min` RTO).',
      commonFailureTraps: [
        'Interconnecting Junos running default single-instance `rstp` with Cisco Rapid-PVST+ trunks for non-VLAN-1 VLANs, causing Cisco BPDUs on VLANs 10/20/30 to flood transparently or trigger blocked ports.',
        'Forgetting to configure Mist/Junos `persistent-mac` or `VoIP` `lldp-med` profile parity, leaving desk phones stuck in the unauthenticated data VLAN.',
        'Mismatching RADIUS CoA port (`Cisco 1700` vs `RFC 5176 3799`) or missing `mgmt_junos` routing-instance source-address binding for RADIUS.'
      ]
    },
    {
      id: 'mig-nexus-vpc-to-arista-evpn',
      title: 'Cisco Nexus vPC VLAN/HSRP Data Center -> Arista EOS MLAG & EVPN-VXLAN Leaf-Spine',
      sourcePlatform: 'Cisco Nexus 9000/5000 vPC Core/Access (NX-OS, Classic L2 VLANs, HSRP, Rapid-PVST+)',
      targetPlatform: 'Arista EOS 4.32+ (2-Spine · MLAG Leaf · Border Leaf EVPN-VXLAN Symmetric IRB, VARP, AVD)',
      scopeAndRisk:
        'Migrate 350 dual-homed hypervisors, storage arrays, and bare-metal database servers from legacy Nexus vPC + HSRP VLANs onto a new Arista EOS Leaf-Spine EVPN-VXLAN fabric without multi-hour application downtime. Key hazards: active/active dual-gateway split-brain between Nexus HSRP and Arista VARP, STP root hijack across the temporary L2 migration bridge, and VXLAN MTU truncation on legacy 1500B trunks.',
      waves: [
        {
          wave: 'Wave 0',
          name: 'NX-OS Topology Audit, Arista AVD Modeling & Parallel Pod Burn-In',
          scope: 'State Export, AVD CI Validation & Offline Resilience Testing',
          steps: [
            'Export Nexus `show vpc`, `show hsrp all`, `show mac address-table`, `show ip arp`, and VLAN/SVI inventory into NetBox; verify MTU `9216` end-to-end across new Spine/Leaf/Border cabling.',
            'Generate Arista AVD (`eos_designs`) YAML configs for the parallel 2-Spine + 4-Leaf + 2-Border EVPN-VXLAN fabric (Symmetric IRB, Anycast VARP, `VRF MGMT`); validate in CI/Batfish and burn in hardware.',
            'Inject deliberate Spine reload, MLAG Peer-Link pull, and Border Leaf isolation on the unattached Arista pod (`show vxlan config-sanity`, `show mlag`, `show bgp evpn summary`).'
          ],
          exitCriteria: 'Parallel Arista EVPN-VXLAN fabric passes 100% `config-sanity` and failure drills with zero production impact.'
        },
        {
          wave: 'Wave 1',
          name: 'Controlled L2 Stretch Hygiene & STP Boundary Isolation',
          scope: 'Temporary Border-to-Nexus L2 Interconnect & Pre-Cutover L3 Peering',
          steps: [
            'Establish routed L3 eBGP peering from Arista Border Leaves to perimeter NGFW/WAN core (with higher AS-Path prepend initially so Arista attracts zero North-South ingress yet).',
            'Connect a temporary redundant `LACP active` L2 stretch trunk between `BORDER-1/2` MLAG and Nexus vPC (`mtu 9216`, `storm-control broadcast 5%`) configured with strict STP boundary protection (`spanning-tree bpdufilter enable` / explicit root guard so Nexus stays root ONLY for non-migrated legacy ports without leaking TCN storms into EVPN).',
            'Stage target Arista SVI/VARP gateways in `shutdown` state while validating EVPN Type-2 MAC learning across the stretch trunk for a single canary test VLAN.'
          ],
          exitCriteria: 'Canary test VLAN learns MACs cleanly across Nexus vPC <-> Arista EVPN Type-2; zero STP TCNs or broadcast storms.'
        },
        {
          wave: 'Wave 2',
          name: 'Workload Swing & Authoritative HSRP -> VARP Gateway Cutover',
          scope: 'Application Pod Waves & Deterministic L3 Gateway Shift',
          steps: [
            'Swing servers per rack/cluster from Nexus vPC port-channels onto pre-configured Arista Leaf MLAG port-channels (`lacp mode active`), confirming `PoX` bundled and host NICs active-active.',
            'Once >=80% (or 100%) of a VLAN’s endpoints sit on Arista Leaves, execute atomic L3 gateway cutover in a 15-minute window: `shutdown` Nexus HSRP SVIs for that VLAN, immediately `no shutdown` Arista VARP SVI (`ip virtual-router address`), and remove Arista Border AS-Path prepend so North-South traffic enters via Arista Border Leaves.',
            'Trigger gratuitous ARP / `clear arp` where needed and verify East-West Symmetric IRB + North-South NGFW sessions.'
          ],
          exitCriteria: 'All migrated VLANs terminate default gateways on Arista Anycast VARP; zero duplicate gateway MAC/IP alerts; 100% workload health.'
        },
        {
          wave: 'Wave 3',
          name: 'Sever L2 Stretch Trunk, Nexus Decommission & Final Sanity Gate',
          scope: 'End L2 Stretch & Lock Production Fabric',
          steps: [
            'Verify zero active server MACs or live SVIs remain on the legacy Nexus vPC pod.',
            'Shut and physically disconnect the temporary Border-to-Nexus L2 stretch trunk, removing temporary `bpdufilter` migration overrides and enforcing `bpduguard` on server ports.',
            'Decommission Nexus hardware, archive final Arista AVD + CloudVision golden compliance baselines, and run final `show vxlan config-sanity` audit.'
          ],
          exitCriteria: 'Temporary L2 stretch completely removed; Nexus vPC powered down; 100% clean `show vxlan config-sanity`.'
        }
      ],
      verificationGates: [
        'Gate 1 (Parallel Sanity): `show vxlan config-sanity` reports `0` category failures and `show mlag` reports `Active/Connected` before Wave 1 L2 connection.',
        'Gate 2 (Single-Active Gateway): Automated check confirms Nexus HSRP SVI is `down` BEFORE Arista VARP SVI enters `up` for every cutover VLAN.',
        'Gate 3 (Stretch Hygiene): Total BUM traffic across the temporary L2 stretch trunk stays `<5%` with zero MAC flaps (`%MLAG-4` / `%ETH-4`).'
      ],
      rollbackPlan:
        'While the temporary Border-to-Nexus L2 stretch trunk remains up in Wave 2, rolling back a VLAN gateway requires only shutting Arista VARP SVI, re-enabling Nexus HSRP SVI, and restoring Border AS-Path prepend (`<5 min` RTO). Individual hosts can be re-patched back to labeled Nexus vPC ports within `<20 min`.',
      commonFailureTraps: [
        'Enabling Arista VARP `ip virtual-router address` on the exact same subnet while Nexus HSRP is still active across the L2 stretch trunk—creating severe ARP thrashing and blackholes.',
        'Leaving the temporary Border-to-Nexus L2 stretch trunk at default `1500B` MTU while servers run jumbo frames (`9000B`), or forgetting `bpduguard`/`bpdufilter` isolation.',
        'Omission of `reload-delay mlag` on Arista MLAG Leaves, causing servers to transmit into an isolated Leaf whose eBGP EVPN underlay hasn’t converged yet after a reboot.'
      ]
    },
    {
      id: 'mig-traditional-vlan-to-extreme-spbm',
      title: 'Traditional Spanning-Tree / VLAN Campus -> Extreme Fabric Connect (SPBM IS-IS + SMLT + Fabric Attach)',
      sourcePlatform: 'Legacy Spanning-Tree (RSTP/MSTP) & Static Trunk Core/Distribution/Access Switching',
      targetPlatform: 'Extreme Fabric Engine 9.x (SPBM IS-IS, Dual B-VLAN, vIST SMLT, L2/L3 VSN) + Switch Engine Fabric Attach',
      scopeAndRisk:
        'Transform a 12-building campus plagued by Spanning Tree recalculations, manual VLAN trunk sprawl across 40+ closets, and slow PIM multicast failover into an automated Extreme Fabric Connect SPBM IS-IS campus. Critical hazards: creating dual-homed external L2 loops where an SPB L2VSN touches legacy STP rings, `B-VLAN`/`manual-area` mismatches halting IS-IS adjacencies, and unauthenticated Fabric Attach edge conflicts.',
      waves: [
        {
          wave: 'Wave 0',
          name: 'STP/VLAN/Multicast Discovery, I-SID Plan & Bench SPBM Burn-In',
          scope: 'Topology Audit, 24-bit I-SID Design & Dual-Persona Checks',
          steps: [
            'Map all existing VLANs, STP root bridges, inter-switch trunks, multicast groups, and VRFs; design a deterministic `I-SID` registry (`10xxx` L2VSNs, `50xxx` L3VSNs) plus dual `B-VLAN 4051/4052` and `manual-area 49.0010`.',
            'Verify Switch Engine (`5420/5520`) access hardware OS baselines (`32.7+`) for **Fabric Attach (FA)** compatibility and upgrade core/dist Universal Hardware (`5720/7520`) to Fabric Engine `9.x`.',
            'Build and test a 4-node SPBM + `vIST` SMLT bench cluster, proving `<200 ms` NNI fiber-pull convergence and Fabric Attach dynamic `I-SID` attachment via LLDP.'
          ],
          exitCriteria: '100% VLAN/VRF-to-`I-SID` mapping approved; SPBM bench cluster passes IS-IS, `vIST` SMLT, and Fabric Attach validation.'
        },
        {
          wave: 'Wave 1',
          name: 'Parallel SPBM Core & vIST/SMLT Distribution Commissioning',
          scope: 'Zero-Disruption SPBM Backbone & Legacy Bridge Gate',
          steps: [
            'Rack and interconnect new Fabric Engine Core BCBs and Distribution BEB `vIST` pairs over zero-IP NNI fiber trunks; verify `show isis adjacencies` and `show isis spbm` across `B-VLAN 4051/4052`.',
            'Provision `L2 VSN` and `L3 VSN` (`ip vrf`) definitions at edge BEBs only (core BCBs remain completely service-agnostic).',
            'Establish ONE single loop-free migration interconnect (`SMLT` or isolated single L2 trunk with explicit STP boundary protection) between the legacy STP core and new SPBM BEB pair to bridge legacy VLANs during phased closet cutovers.'
          ],
          exitCriteria: 'SPBM Core IS-IS healthy with dual B-VLAN ECMP; single loop-free bridge active to legacy core with 0 STP TCN storms.'
        },
        {
          wave: 'Wave 2',
          name: 'Access Closet Cutover (Fabric Attach / SMLT) & L3 VSN Gateway Migration',
          scope: 'Building-by-Building Closet Migration & VRF Gateway Shift',
          steps: [
            'For Switch Engine closets kept in place: upgrade uplinks to `vIST` SMLT on Fabric Engine BEBs and enable authenticated **Fabric Attach** (`fa`, `fa message-authentication`), removing static manual VLAN trunk lists.',
            'For closets replaced/moved onto BEBs: connect dual-homed access/APs onto SMLT UNI ports with `bpdu-guard` / `slpp` loop protection and verify `show isis spbm i-sid all` consistency.',
            'Migrate L3 default gateways subnet-by-subnet from legacy core SVIs into SPBM `L3 VSN` VRFs (`VRRP`/`Anycast` + `isis redistribute direct`) and transition CCTV/imaging onto PIM-free SPB IP Multicast.'
          ],
          exitCriteria: 'All building closets dual-homed to SPBM BEBs; 100% of VLANs/VRFs routed via SPBM `L2/L3 VSN`s; PIM retired.'
        },
        {
          wave: 'Wave 3',
          name: 'Legacy STP Core Removal, Hardening & XIQ CoPilot Handover',
          scope: 'Decommission Legacy Interconnects & Final Resilience Audit',
          steps: [
            'Confirm zero MACs, ARPs, or multicast streams traverse the legacy STP core.',
            'Disconnect the temporary migration bridge between SPBM and legacy switches, verify UNI `bpdu-guard` / `slpp` active on all edge ports, and validate zero STP activity on all NNI links.',
            'Onboard all Fabric Engine & Switch Engine nodes into ExtremeCloud IQ (`XIQ`) CoPilot and archive golden configurations.'
          ],
          exitCriteria: 'Legacy STP core powered off; `<200 ms` NNI failure test verified live; XIQ CoPilot telemetry green.'
        }
      ],
      verificationGates: [
        'Gate 1 (SPBM Core Integrity): `show isis spbm` confirms identical `manual-area`, dual `B-VLAN 4051/4052`, and unique `nick-name`/`system-id` on every node.',
        'Gate 2 (vIST & SMLT Sync): `show virtual-ist` and `show smlt mlt` show both distribution peers `UP` and `smlt` operational before moving closets.',
        'Gate 3 (Zero External STP Loop): Bridging into legacy STP core occurs ONLY via a single `SMLT` LAG or guarded port—never two uncoordinated BEBs.'
      ],
      rollbackPlan:
        'During Wave 2 closet moves, keep the legacy STP core powered on with its single migration `SMLT` bridge intact: if an L3 VSN or Fabric Attach anomaly occurs, shift the subnet’s L3 SVI back to the legacy core and repatch the affected closet uplink onto its marked legacy port (`<30 min` RTO).',
      commonFailureTraps: [
        'Bridging an SPB `L2 VSN` into two separate legacy STP switches without `SMLT`/`vIST`, hiding an external L2 loop behind MAC-in-MAC (`RPFC` only protects inside SPB NNI, not duplicate UNI bridges!).',
        'Configuring mismatched `I-SID`s for the same service across two BEBs (hosts share VLAN 100 locally but use `I-SID 10100` vs `10200` and never communicate).',
        'Mismatched `B-VLAN` or `manual-area` preventing IS-IS adjacency startup during Wave 1.'
      ]
    },
    {
      id: 'mig-fortios-sslvpn-to-ikev2-ztna',
      title: 'FortiOS 7.4 SSL-VPN -> FortiOS 7.6.3+ Dial-Up IKEv2 (TCP/443 + Entra SAML) & ZTNA',
      sourcePlatform: 'FortiOS 7.4.x SSL-VPN Tunnel/Web Mode + Legacy FortiClient (<7.4.4)',
      targetPlatform: 'FortiOS 7.6.3+ Dial-Up IKEv2 IPsec (TCP/443 + Entra ID SAML) + ZTNA Access Proxy + FortiClient 7.4.4+/7.6 EMS',
      scopeAndRisk:
        'Migrate 3,500 remote workers and 45 external contractors off FortiOS 7.4 SSL-VPN before upgrading perimeter FortiGate FGCP HA clusters to FortiOS 7.6.3+. CRITICAL CONTEXT: FortiOS 7.6.3 completely removed SSL-VPN tunnel mode and does NOT auto-convert SSL-VPN configs on upgrade! High risks: TCP/443 public IP socket collision between SSL-VPN, IKEv2 TCP/443, and ZTNA Access Proxy; legacy FortiClient endpoints failing Entra SAML over IKEv2; and MTU/MSS stalls on TCP-tunneled IPsec.',
      waves: [
        {
          wave: 'Wave 0',
          name: 'SSL-VPN Audit, VIP Allocation & FortiClient 7.4.4+/EMS Upgrade',
          scope: 'Inventory, Client Modernization & Public IP Separation',
          steps: [
            'Inventory all SSL-VPN portals, split/full tunnel address objects, bookmarks, Entra ID SAML enterprise apps, and active user groups on FortiOS 7.4.',
            'Allocate distinct public IP addresses (never overlapping TCP/443 on the same IP!): keep existing VIP `.10:443` for legacy SSL-VPN dual-run, reserve `.11:443` for Dial-Up IKEv2 (`transport tcp`), and `.12:443` for ZTNA Access Proxy VIPs.',
            'Upgrade FortiClient EMS and deploy FortiClient `7.4.4+` (or `7.6`) silently across endpoints via MDM/Intune—ensuring SAML-over-IKEv2-TCP/443 and ZTNA client certificate enrollment are ready.'
          ],
          exitCriteria: '100% of managed laptops run FortiClient `7.4.4+` with valid EMS tags; distinct DNS FQDNs (`vpn2.`, `ztna.`) resolve to `.11` and `.12`.'
        },
        {
          wave: 'Wave 1',
          name: 'Parallel IKEv2 (TCP/443 + SAML) & ZTNA Access Proxy Build on FortiOS 7.4',
          scope: 'Dual-Run Coexistence Without Touching Live SSL-VPN',
          steps: [
            'Configure Dial-Up `RA-IKEv2-SAML` on FortiGate (`ike-version 2`, `transport tcp`, `ike-port 443` or UDP/4500->TCP/443 fallback bound to `.11`, `eap enable`, `authusrgrp` mapped to Entra ID SAML, `mode-cfg enable`, `network-overlay enable`, and `tcp-mss 1350`).',
            'Replicate least-privilege firewall policies from `RA-IKEv2-SAML` to internal subnets + DNS/split routes, plus ZTNA Access Proxy VIPs (`.12:443`) for internal Web/SSH/RDP apps enforcing EMS zero-trust posture tags (`OS-Patched`, `AV-Active`).',
            'Run pilot IT/NetOps testing from captive hotel/corporate restrictive Wi-Fi (blocking UDP/500 & 4500) to confirm seamless TCP/443 Entra SAML login and NP7 offload.'
          ],
          exitCriteria: 'Pilot users authenticate via Entra SAML over TCP/443 IKEv2 and access ZTNA apps while legacy SSL-VPN remains 100% untouched.'
        },
        {
          wave: 'Wave 2',
          name: 'Phased User Cohort Migration via FortiClient EMS Profiles',
          scope: 'Departmental Cutover Waves (IT -> Engineering -> Finance -> All Staff)',
          steps: [
            'Push updated EMS VPN & ZTNA XML profiles per AD/Entra cohort switching default VPN tunnel from SSL-VPN to `RA-IKEv2-SAML` (with legacy SSL-VPN profile kept as hidden backup during 7-day soak).',
            'Monitor FortiAnalyzer & CLI (`diagnose vpn ike gateway list`, `diagnose firewall auth list`, `diagnose wad ztna stats`) for SAML token errors, MSS fragmentation, or missing split-DNS suffixes.',
            'Convert remaining web-only contractors from SSL-VPN web mode to ZTNA Access Proxy (or FortiOS 7.6 Agentless VPN where explicitly required).'
          ],
          exitCriteria: '99%+ remote users active on IKEv2 TCP/443 & ZTNA; `0` SSL-VPN tunnel-mode sessions observed across 14 consecutive days.'
        },
        {
          wave: 'Wave 3',
          name: 'SSL-VPN Retirement, Pre-Upgrade Snapshot & FortiOS 7.6.3+ HA Upgrade',
          scope: 'Decommission SSL-VPN & Execute Controlled Firmware Upgrade',
          steps: [
            'Disable `config vpn ssl settings` (`set status disable`) and purge unused SSL-VPN firewall policies; archive pre-upgrade full config backup off-box (`execute backup config ...`).',
            'Follow Fortinet Upgrade Path Tool (`7.4.x -> 7.6.3+`) across the FGCP Active/Passive HA cluster during approved maintenance window, verifying HA checksum sync and zero dropped IKEv2/ZTNA services.',
            'Validate `get sys status`, `diagnose vpn tunnel list`, Entra SAML authentication, and ZTNA posture enforcement post-7.6.3 upgrade.'
          ],
          exitCriteria: 'FGCP HA running FortiOS `7.6.3+` cleanly; zero SSL-VPN tunnel-mode dependencies; 100% remote access operational.'
        }
      ],
      verificationGates: [
        'Gate 1 (VIP Separation): `diagnose sys tcpsock` confirms zero port-443 listener collisions across SSL-VPN, IKEv2 TCP/443, and ZTNA VIPs.',
        'Gate 2 (Strict Firewall Traversal): Pilot succeeds over a TCP/443-only firewall test network blocking UDP/500 and UDP/4500.',
        'Gate 3 (Zero Legacy Usage Gate): FortiAnalyzer reports `0` SSL-VPN tunnel sessions for 14 days BEFORE initiating the FortiOS `7.6.3+` upgrade.'
      ],
      rollbackPlan:
        'During Wave 1–2 dual-run on FortiOS 7.4, rollback is instantaneous (`<5 min`): re-enable the legacy SSL-VPN EMS profile for affected cohorts. Prior to Wave 3 firmware upgrade, archive a tested 7.4.x image + full `.conf` backup so HA can downgrade and restore config within `<30 min` if a post-7.6.3 regression appears.',
      commonFailureTraps: [
        'Upgrading directly to FortiOS 7.6.3+ before migrating SSL-VPN tunnel mode—causing immediate 100% remote access failure because SSL-VPN tunnel configs are dropped.',
        'Configuring `vpn.certificate` / `ike-tcp-port 443` and ZTNA Access Proxy (or lingering SSL-VPN) on the exact same WAN IP address, causing one service to silently fail binding.',
        'Attempting Entra SAML authentication over IKEv2 TCP/443 with outdated FortiClient `<7.4.4` agents or omitting `tcp-mss 1350` on the dial-up interface.'
      ]
    },
    {
      id: 'mig-k8s-legacy-ingress-to-gateway-cilium',
      title: 'Kubernetes kube-proxy iptables & NGINX Ingress -> Cilium eBPF & Gateway API v1.2',
      sourcePlatform: 'Kubernetes kube-proxy (iptables) + ingress-nginx Controller',
      targetPlatform: 'Cilium 1.16/1.17 eBPF (kube-proxy-replacement + BGP Control Plane) + Kubernetes Gateway API v1.2',
      scopeAndRisk:
        'Modernize 3 production Kubernetes clusters (~120 nodes, 450 microservices) by replacing O(n) `kube-proxy iptables` and retiring `ingress-nginx` in favor of Cilium eBPF socket-level load balancing, BGP Control Plane VIPs, and Kubernetes Gateway API v1.2. Major risks: stale `KUBE-SVC-*` iptables chains colliding with in-place Cilium KPR activation, unsupported legacy NGINX regex/auth annotations failing silently, cross-namespace TLS `ReferenceGrant` omissions, and ToR strict uRPF dropping BGP DSR returns.',
      waves: [
        {
          wave: 'Wave 0',
          name: 'Annotation Inventory, Gateway API v1.2 CRDs & Kernel/ToR Readiness',
          scope: 'Audit, Parity Matrix & Lab Validation',
          steps: [
            'Scan all `networking.k8s.io/v1 Ingress` manifests with a Python/kubectl auditor classifying NGINX annotations (path rewrites, canary weights, TLS passthrough, `proxy-body-size`, `auth-url`, timeouts) into Gateway API `HTTPRoute` vs `CiliumEnvoyConfig`.',
            'Verify Linux worker kernels (`>= 5.10`, ideally `6.1+` LTS for full eBPF socket/BGP/netkit features) and confirm ToR switch VLANs use `loose` uRPF (or select `snat` LoadBalancer mode) for Cilium BGP VIPs.',
            'Install Gateway API v1.2 CRDs (`standard` install channel) and validate `GatewayClass` `cilium` + `HTTPRoute` parity in staging.'
          ],
          exitCriteria: '100% of NGINX annotations mapped to Gateway API / `CiliumEnvoyConfig`; staging cluster passes functional and performance parity.'
        },
        {
          wave: 'Wave 1',
          name: 'Blue/Green Node Pool Migration to Cilium eBPF KPR & BGP Control Plane',
          scope: 'Clean Kernel Dataplane Cutover Without Stale iptables',
          steps: [
            'Provision a clean "green" node pool (or cordon/drain/re-image nodes in rolling waves) booted WITHOUT `kube-proxy` DaemonSet (`--skip-phases=addon/kube-proxy` / Helm `kubeProxyReplacement: true`), preventing stale `iptables KUBE-SVC-*` conflicts.',
            'Enable Cilium `bgpControlPlane.enabled: true` and `gatewayAPI.enabled: true`; establish eBGP peering (`CiliumBGPClusterConfig`) with ToR switches to advertise a new `LoadBalancerIPPool` for Gateway API VIPs while legacy `ingress-nginx` VIPs remain untouched.',
            'Drain workloads progressively onto green Cilium eBPF KPR nodes, verifying socket-level LB (`cilium-dbg service list`) and Hubble telemetry (`hubble observe`).'
          ],
          exitCriteria: '100% workloads running cleanly on Cilium eBPF KPR nodes; BGP peers Established; zero `kube-proxy` iptables rules on green nodes.'
        },
        {
          wave: 'Wave 2',
          name: 'Dual-Publish Gateway API v1.2 Cutover & Weighted Canary DNS Shift',
          scope: 'Per-Namespace Service Cutover via HTTPRoute & ExternalDNS',
          steps: [
            'Deploy shared platform `Gateway` objects in `infra-gateway` namespace with TLS Secrets, plus explicit `ReferenceGrant` policies permitting approved app namespaces to attach `HTTPRoute`s.',
            'Publish dual-run `HTTPRoute`s alongside existing `Ingress` objects on the new Cilium BGP VIPs; validate TLS SNI, `X-Forwarded-For`, path rewrites, and canary weighted splits (`90/10 -> 50/50 -> 0/100`) using synthetic probes.',
            'Flip ExternalDNS / GSLB records service-by-service to the Gateway API VIPs while monitoring HTTP 5xx burn-rate SLOs in Prometheus + Hubble.'
          ],
          exitCriteria: '100% external & internal HTTP/gRPC traffic served via Cilium `Gateway` + `HTTPRoute`; `ingress-nginx` request rate drops to 0.'
        },
        {
          wave: 'Wave 3',
          name: 'Legacy ingress-nginx / kube-proxy Decommission & Policy Guardrails',
          scope: 'Retire Legacy Controllers & Lock Admission Control',
          steps: [
            'Confirm zero live packets hitting `ingress-nginx` over a 14-day soak via Hubble and NGINX Prometheus metrics.',
            'Delete legacy `Ingress` manifests, uninstall `ingress-nginx` and `kube-proxy` Helm/DaemonSet artifacts, and decommission legacy blue nodes.',
            'Enforce Kyverno/OPA Gatekeeper policy denying new `networking.k8s.io/v1 Ingress` creations so teams standardize permanently on Gateway API v1.2.'
          ],
          exitCriteria: '`ingress-nginx` and `kube-proxy` completely retired; admission guardrails active; Gateway API SLO error budget healthy.'
        }
      ],
      verificationGates: [
        'Gate 1 (Clean KPR State): `iptables-save | grep KUBE-SVC` returns empty on green worker nodes AND `cilium status` reports `KubeProxyReplacement: True`.',
        'Gate 2 (Gateway Conformance): Every migrated `HTTPRoute` reports `Accepted=True` and `ResolvedRefs=True` (validating `ReferenceGrant` permissions).',
        'Gate 3 (SLO & Zero Drop Gate): Hubble shows 0 unexpected L7 `502/503/DROPPED` spikes during DNS cutover.'
      ],
      rollbackPlan:
        'During Wave 2 dual-run, legacy `ingress-nginx` remains running on its original LoadBalancer VIP: reverting any application takes `<2 min` by shifting DNS/ExternalDNS weight back to the `ingress-nginx` VIP. For Wave 1 node pool issues, uncordon blue nodes and cordon green Cilium KPR nodes.',
      commonFailureTraps: [
        'Enabling `kubeProxyReplacement: true` in-place on live nodes without draining/rebooting or running `kube-proxy --cleanup`, leaving conflicting `iptables` DNAT rules.',
        'Creating a central `Gateway` in `infra-gateway` that references TLS `Secret`s or backend `Service`s in app namespaces without a matching `ReferenceGrant` (routes stay silently unprogrammed).',
        'Turning on Cilium BGP DSR (`loadBalancer.mode: dsr`) while physical ToR SVIs run `strict` uRPF—dropping return packets sourced directly from the `/32` VIP.'
      ]
    }
  );
})();
