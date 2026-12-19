/**
 * Batch 5C.4 Cisco SD-Access, LISP/VXLAN-GPO & TrustSec Masterclass
 * Enterprise SD-Access Architecture Capstones (#31–#36) & Timed Senior/Principal Interview Panels (#72–#78, 5 rounds each = 35 rounds).
 * Strictly synthetic RFC 5737 / RFC 1918 lab documentation data; zero confidential employer info; zero claims of live hardware testing;
 * all example traces/diagrams/metrics are marked Simulated evidence (Device tested: 0). 100% offline-safe (<script defer>, zero fetch/imports).
 */
(() => {
  'use strict';

  const archList = (window.ARCHITECTURE_ASSIGNMENTS ??= []);
  const panels = (window.INTERVIEW_PANELS ??= []);

  const newAssignments = [
    // #31 (Capstone 31): Greenfield European Enterprise HQ SD-Access Fabric
    {
      id: 'arch-sda-greenfield-hq-250sw',
      title: 'Capstone 31: Greenfield European Enterprise HQ SD-Access Fabric (250 Switches, Dual CP/Border, 4 VNs & Fusion Firewall)',
      roleFocus: 'Principal SD-Access Architect · Campus Fabric HLD/LLD, Underlay MTU/IS-IS, Hardware Sizing, VNs & Fusion Enforcement',
      businessDrivers:
        'Design a greenfield, zero-single-point-of-failure Cisco SD-Access campus fabric for a fictional 3-building European corporate headquarters (`EU-HQ-01`, 6,500 wired/wireless users, ~1,800 VoIP/collaboration endpoints, ~1,400 building IoT/printer devices, 250 Catalyst 9000 switches total: 224 access switches across 28 IDF closets, 18 distribution/intermediate aggregation switches, 4 collocated or separated Control Plane / Border nodes across two fire-zone core rooms, and 4 high-capacity Fusion Firewall/Core interconnects) replacing legacy stretched-VLAN designs with deterministic micro/macro segmentation.',
      requirements: [
        'HLD, Node Role Separation & Catalyst Hardware Matrix: Decide whether Control Plane (CP) and Border (Internal/External/Anywhere) roles are collocated or dedicated across dual fire zones (`CORE-A` / `CORE-B`). Justify Catalyst 9500/9600 selection for CP/Border/Intermediate roles and Catalyst 9300/9300X (with mGig/PoE+ or 802.3bt) for Fabric Edge access closets based on LISP EID scale, VXLAN throughput, MACsec support, and TCAM capacity for SGT/SGACL policies.',
        'IS-IS Underlay, LAN Automation & MTU 9100 Budget: Design an L3 routed point-to-point IS-IS Level-2 underlay with BFD tuning, Loopback0 `/32` RLOC addressing, and deterministic ECMP spine-leaf symmetry. Compare Catalyst Center LAN Automation (PnP/IS-IS) vs scripted manual underlay bootstrap, explicitly planning system MTU `9100` (with interface `ip mtu 9100` / jumbo verification) to carry VXLAN-GPO + optional MACsec headers without outer fragmentation.',
        'Overlay VNs, Anycast Gateway & IP Pool Allocation: Define 4 Virtual Networks (`CORP_VN`, `VOIP_VN`, `IOT_VN`, `GUEST_VN`) plus `INFRA_VN` for APs/Extended Nodes/management. Map non-overlapping RFC 1918 IP pools per VN (sized for growth + host mobility), Anycast Gateway addressing (shared virtual MAC across all Fabric Edges), DHCP relay behavior (`Option 82` + virtual gateway IP), and default-route / negative-map-reply forwarding behavior.',
        'Border Handoff, Fusion Firewall & Inter-VN Policy: Architect redundant External Borders handing off each VN over dedicated VRF-lite BGP peering (or IP Transit) to an active/passive HA Fusion Firewall pair. Enforce explicit inter-VN east-west inspection rules on the Fusion Firewall, prevent asymmetric return drops across dual Borders with deterministic BGP path selection (`LOCAL_PREF`, `MED`, or `AS_PATH` alignment), and design `Shared Services` (AD/DNS/DHCP/ISE/NTP) access cleanly.',
        'TrustSec Policy Matrix, TCAM & Day-2 Operations: Build an initial SGT taxonomy (`Employees`, `Contractors`, `Developers`, `VoIP`, `Printers`, `Cameras`, `HVAC_IoT`, `Shared_Svc`, `Unknown`) using ISE pxGrid synchronization. Specify Monitor Mode → Low-Impact/Closed rollout gates, egress SGACL enforcement placement, TCAM utilization alarms on C9300/C9500 platforms, and Catalyst Center SWIM upgrade rings.',
        'Failure Domains, Deterministic Rollback & Executive Summary: Model single-node failure outcomes (one CP node down, one Border link cut, one Fusion FW failover, Catalyst Center/ISE temporary outage), provide explicit BoM line-item assumptions (spares, optics, DNA/Cisco Networking Advantage licensing), and draft a concise 1-page CIO/VP Infrastructure executive summary.'
      ],
      constraints: [
        'No Stretched L2 Between Buildings: All building-to-core links must be routed L3 point-to-point IS-IS underlay interfaces; L2 flooding is restricted strictly to per-VN/pool Fabric Edge domains where required.',
        'Zero Blind Closed-Mode Auth: Never deploy 802.1X Closed Mode or Deny-by-Default SGACL policies across all 224 Edge switches simultaneously; progress through Monitor Mode → Canary IDF → Building Wave.',
        'Evidence Honesty: All LISP database outputs, packet overhead budgets, and failover timing estimates must be marked Simulated evidence (Device tested: 0) until validated in staging lab hardware.'
      ],
      deliverables: [
        'HLD Node-Role & Hardware Matrix (250-switch breakdown, fire-zone placement, RLOC/Loopback0 plan, licensing tier).',
        'LLD Package: IS-IS/MTU/BFD underlay sheet, 4-VN + INFRA_VN IP pool matrix, Border BGP-to-Fusion Firewall VRF-lite table, and SGT/SGACL rollout matrix.',
        'ASCII Fabric Topology + Failure-Domain Impact Table + Risk Register & 1-Page Executive Summary.'
      ],
      gradingRubric: [
        { criterion: 'SD-Access Node Roles, Hardware Sizing & Scale', weight: '25%', expectation: 'Separates/justifies CP, Border, Intermediate, and Edge roles against 250-switch / ~10k endpoint scale, TCAM limits, fire-zone redundancy, and Loopback0 RLOC hygiene.' },
        { criterion: 'Underlay Determinism, IS-IS, MTU 9100 & LAN Automation', weight: '25%', expectation: 'Specifies clean L3 P2P IS-IS L2 design, BFD timers, MTU 9100 headroom over VXLAN-GPO/MACsec overhead, and objective trade-offs of LAN Automation vs manual CLI bootstrap.' },
        { criterion: 'VN/Anycast Overlay, Border Handoff & Fusion FW Symmetry', weight: '25%', expectation: 'Prevents dual-Border ECMP/firewall asymmetry drops, isolates Shared Services safely, maps 4 VNs + INFRA_VN cleanly, and uses LISP Pub/Sub terminology accurately.' },
        { criterion: 'TrustSec Rollout Safety, Resilience & Executive Clarity', weight: '25%', expectation: 'Stages ISE pxGrid + SGACL from Monitor to Enforce, documents CP/Catalyst Center/ISE outage survivability, includes deterministic rollback, and presents clear business outcomes.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy a dual-fire-zone SD-Access campus fabric centered on 2 dedicated Control Plane + Border node pairs (or 2 dedicated C9600/C9500-40X Control Plane nodes + 2 dedicated C9500/C9600 External Border nodes for clean fault isolation at 250-switch scale), 18 intermediate aggregation switches (C9500-32C/24Y4C) forming redundant 100G/25G routed links to 224 C9300/C9300X Fabric Edge switches across 28 IDFs. Run an L3 point-to-point IS-IS Level-2 underlay with system MTU 9100, BFD (`50 ms × 3` or platform-tuned conservative `100–250 ms × 3` to avoid CPU churn during ISSU/failover), and LISP Pub/Sub control plane. Isolate traffic into `CORP_VN`, `VOIP_VN`, `IOT_VN`, `GUEST_VN`, and `INFRA_VN`, with External Borders peering via VRF-lite eBGP to an HA Active/Passive Fusion Firewall pair that enforces inter-VN east-west policy and routes Shared Services cleanly.',
        addressingMatrix: [
          'Synthetic RFC 1918 Underlay (`EU-HQ-01`): Loopback0 RLOCs `10.10.0.0/23` (`/32` per fabric node), P2P Underlay Links `10.10.2.0/22` (`/30` or `/31` routed links), LAN Automation Pool `10.10.6.0/23`',
          'Overlay VNs & Anycast Gateways: `INFRA_VN` (`10.10.10.0/23` APs/Extended Nodes), `CORP_VN` (`10.20.0.0/19`, e.g., `/22` per building/floor pool), `VOIP_VN` (`10.21.0.0/20`), `IOT_VN` (`10.22.0.0/20`), `GUEST_VN` (`198.51.100.0/24` synthetic RFC 5737 NAT/DMZ-terminated handoff; internal pool `172.30.0.0/22`)',
          'Border-to-Fusion Firewall VRF-Lite Handoffs: `10.10.250.0/24` (`/30` or `/31` per VN per Border: Border-A `AS 65100` ↔ FW-Pair `AS 65001`, Border-B `AS 65100` ↔ FW-Pair `AS 65001` with aligned active/standby routing)',
          'Shared Services Subnet (Outside Fabric Behind Fusion FW): `10.30.1.0/24` (AD/DNS/DHCP/NTP/ISE PSN VIPs), reachable via controlled Fusion FW conduits rather than unrestricted VRF leaks.',
          'MTU Overhead Check (Illustrative, Device tested: 0): 1500 B inner IP + 14 B L2 + 4 B dot1q (inner if any) + 8 B VXLAN-GPO + 8 B UDP + 20 B outer IP + 14 B outer Eth = ~1564–1568 B (+ ~32–40 B if MACsec 802.1AE) → Underlay `9100 B` leaves massive headroom for jumbo/endpoint encapsulation.'
        ],
        lldChecklist: [
          'Verify every switch runs a consistent recommended IOS XE release train supporting LISP Pub/Sub, VXLAN-GPO, and SGT inline tagging before Day-0 seed import.',
          'Confirm `system mtu 9100` across all Edge, Intermediate, Border, and CP nodes (reload window required on certain platforms if changed from 1500 default).',
          'Configure unique Loopback0 `/32` RLOCs, IS-IS Level-2-only NET IDs, `passive-interface default` with explicit P2P enablement, and CSNP/authentication matching Cisco best practice.',
          'Stage BGP Border handoffs with explicit prefix-lists (`0.0.0.0/0` inbound only if intended + specific VN aggregate summaries outbound) and matching active-Border preference to eliminate Fusion FW state-drop asymmetry.',
          'Integrate ISE via pxGrid (dual-node HA failover) and verify SGT/SGACL downloads populate hardware TCAM with <60% initial baseline headroom.',
          'Pre-stage Catalyst Center backup/restore, golden config archives, and out-of-band console/management access to all CP/Border/Fusion nodes before migration.'
        ],
        asciiTopology:
          '# (Simulated evidence — EU-HQ-01 SD-Access Reference HLD, Device tested: 0)\n' +
          '              [DC / Shared Services: 10.30.1.0/24]   [WAN / Internet / Cloud]\n' +
          '                                 |                               |\n' +
          '                       [Fusion FW-A (Active) ==== HA ==== Fusion FW-B (Standby)]\n' +
          '                         |  (VRF-lite eBGP per VN: CORP/VOIP/IOT/GUEST/INFRA)\n' +
          '         +---------------+-----------------------------------------------+\n' +
          '         |                                                               |\n' +
          ' [CORE-A: Border-1 + CP-1] <--- (100G IS-IS L2 / MTU 9100) ---> [CORE-B: Border-2 + CP-2]\n' +
          '    |          \\                                                   /          |\n' +
          '    |           \\======== (25/100G Routed ECMP Mesh) =============/           |\n' +
          '    v                                                                         v\n' +
          ' [Intermediate Dist (18x C9500) across Bldg 1 / Bldg 2 / Bldg 3]\n' +
          '    |   (Dual-homed 25G SMF IS-IS L2 P2P, VXLAN-GPO + optional MACsec)\n' +
          '    v\n' +
          ' [224x C9300/C9300X Fabric Edge Switches — 28 IDFs, Anycast GW + SGT Enforcement]\n' +
          '    +--- Wired Endpoints (CORP/VOIP/IOT)   +--- Fabric APs (INFRA_VN -> C9800 HA SSO)',
        riskRegister: [
          { id: 'R1', risk: 'Asymmetric return routing across Border-1 and Border-2 causes stateful Fusion FW TCP drops', likelihood: 'High', impact: 'High', mitigation: 'Use Active/Standby firewall VIP peering or deterministic BGP LOCAL_PREF / AS_PATH prepending aligned to identical primary Border for both directions; validate with packet counters.' },
          { id: 'R2', risk: 'MTU mismatch (1500 B on one intermediate trunk) silently drops large VXLAN-GPO frames', likelihood: 'Medium', impact: 'High', mitigation: 'Enforce pre-production `ping <rloc> size 8972 df-bit` full mesh across every P2P underlay link and monitor interface giants/drops.' },
          { id: 'R3', risk: 'Co-located Control Plane/Border overload during large switch-reload churn or massive roam storm', likelihood: 'Medium', impact: 'High', mitigation: 'Separate CP and Border roles on dedicated C9500/C9600 pairs at 250-switch scale; verify hardware scale datasheet headroom >= 40%.' },
          { id: 'R4', risk: 'Catalyst Center or ISE outage during active provisioning triggers operational freeze', likelihood: 'Low', impact: 'Medium', mitigation: 'Document plane separation clearly: data-plane forwarding and existing LISP/SGT caches continue running; deploy redundant ISE PSNs and tested offline backup restore.' },
          { id: 'R5', risk: 'SGACL matrix expansion exhausts Fabric Edge TCAM on older C9300 SKUs', likelihood: 'Medium', impact: 'High', mitigation: 'Audit `show platform hardware fed switch active fwd-asic resource tcam utilization` quarterly; consolidate coarse rules into VN macro-boundaries first.' }
        ],
        executiveSummary:
          'Building `EU-HQ-01` as a dual-fire-zone SD-Access fabric eliminates legacy STP/stretched-VLAN outage blast radii, automates consistent wired/wireless segmentation across 4 business VNs plus `INFRA_VN`, and protects long-term growth through standardized L3 IS-IS + VXLAN-GPO underlay/overlay separation. Dedicated CP/Border fault domains, MTU 9100 pre-verification, symmetric Fusion Firewall handoffs, and phased TrustSec rollout keep operational risk tightly bounded while giving InfoSec auditable zero-trust controls.',
        validationChecklist:
          '# (Simulated evidence — EU-HQ-01 Go-Live Gate, Device tested: 0)\n' +
          '1. Underlay Mesh Proof: Confirm IS-IS L2 adjacency count matches physical link sheet; run DF-bit jumbo ping (`size 8972`) between all Loopback0 RLOC pairs.\n' +
          '2. LISP Pub/Sub Registration: Verify endpoint EIDs register to BOTH CP-1 and CP-2 (`show lisp instance-id <iid> ipv4 server`).\n' +
          '3. Dual-Border Failover Test: Shut primary Border uplink; confirm BGP/BFD withdrawal and sub-second/agreed-SLA traffic re-convergence via secondary Border with zero stateful FW reset.\n' +
          '4. Inter-VN Negative Test: Confirm `IOT_VN -> CORP_VN` non-allowed ports drop cleanly at Fusion FW while authorized `Shared_Svc` ports succeed.'
      }
    },

    // #32 (Capstone 32): Brownfield Manufacturing Plant Migration to SD-Access + IE-3400 Extended Nodes
    {
      id: 'arch-sda-brownfield-plant-ie3400',
      title: 'Capstone 32: Brownfield Manufacturing Plant Migration to SD-Access with IE-3400 Extended Nodes & Safety PLC Wired Boundary',
      roleFocus: 'Principal OT/IT SD-Access Architect · Brownfield Coexistence, IE-3400 Extended Nodes, Purdue/IEC 62443 & Zero Line-Stop Cutover',
      businessDrivers:
        'Migrate a running 24x7 European discrete manufacturing plant (`PL-PLANT-04`, 1,100 IT office/engineering ports, 650 non-safety industrial OT endpoints including HMIs, vision cameras, MES terminals, barcode gates, and non-safety PLCs, plus hardwired SIL-rated safety PLC E-stop loops) from an aging 3-tier Catalyst 3850/4500 STP network onto SD-Access with Catalyst 9300 Fabric Edges and ruggedized Catalyst IE-3400 Extended Nodes — with zero unplanned production line stoppages.',
      requirements: [
        'Safety & Purdue/IEC 62443 Boundary Definition: Explicitly exclude SIL/PLe hardwired safety interlocks, emergency stops, and deterministic motion-control fieldbuses (e.g., strict real-time PROFINET IRT / EtherCAT where microsecond jitter breaks machines) from fabric overlay changes unless vendor-certified. Define exact Industrial Demilitarized Zone (IDMZ) conduit boundaries between `OT_VN` and `CORP_VN`/MES.',
        'IE-3400 Extended Node Architecture: Design dual-homed or resilient ring-adjacent uplinks from ruggedized IE-3400 Extended Nodes (DIN-rail, extended temperature, IP30/IP40, PoE+ where cameras require it) back to upstream C9300 Fabric Edge Policy Extended Node (PEN) or Fabric Edge parent ports. Explain clearly what runs on the Extended Node (L2 trunk/port policy, 802.1X/MAB, local PoE) versus upstream Fabric Edge (Anycast Gateway, VXLAN-GPO encap, LISP registration, SGT classification).',
        'Brownfield Coexistence & L2 Handoff / Migration Bridge: Architect temporary coexistence between the legacy Catalyst 4500 core (classic STP/VLANs) and the new SD-Access fabric using Layer-2 Border/Fusion bridge trunks or staged VLAN-per-cell swingover so legacy production lines and newly migrated cells talk reliably to MES/WMS servers throughout a 12-week weekend wave plan.',
        'Silent Host, Static IP & Legacy Device Onboarding: Handle non-802.1X industrial endpoints (static-IP PLCs, headless HMIs, serial-to-Ethernet gateways) safely: prevent LISP silent-host blackholing (`IP Device Tracking / SISF`, ARP glean/probe considerations, static IP-to-SGT mappings vs MAB/profiling), document DHCP reservation strategy vs static addressing rules, and prevent accidental MAC-auth lockouts during production shifts.',
        'Wave Plan, Pre-Cutover Freeze & Line-Level Rollback: Sequence migrations: Wave 0 (Parallel core + Lab cell replica) → Wave 1 (Admin office) → Wave 2 (Warehouse/Shipping) → Wave 3 (Packaging/Assembly Cell A, single weekend window) → Wave 4 (Remaining cells). Define Go/No-Go gates (`T-7d` static IP audit, `T-0` patch verification) and exact `<15 min` physical patch-back rollback to legacy 3850/4500 ports if any cell fails acceptance.',
        'Operational Handoff & Plant Manager Executive Brief: Specify OT/IT shared RACI (who owns E-stop/PLC logic vs switchport SGT vs firewall conduit), continuous industrial telemetry/Assurance alerting, and a concise 1-page executive brief framing risk reduction over technology buzzwords.'
      ],
      constraints: [
        'Safety Interlock Hard Rule: Never route machine safety E-stop circuits or vendor-uncertified hard real-time motion control through an SD-Access VXLAN overlay migration window without OEM sign-off.',
        'No Unproven Auto-Closed Auth on Production Lines: Legacy OT cells must run Open/Monitor Mode authentication with verified static IP/MAC inventory before enforcing restrictive MAB or SGACL policies.',
        'Evidence Honesty: All silent-host timings, Extended Node uplink layouts, and migration runbooks are marked Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Purdue Level 0–3.5 Architecture & IE-3400 Extended Node Parent-Mapping Matrix.',
        'Brownfield Coexistence Topology (Legacy 4500 ↔ New SD-Access Fabric) + Silent-Host/Static-IP Onboarding Sheet.',
        '12-Week Cell-by-Cell Wave Schedule, `<15 min` Rollback Playbook & Plant Director Executive Summary.'
      ],
      gradingRubric: [
        { criterion: 'Safety PLC Boundary & IEC 62443 Realism', weight: '30%', expectation: 'Correctly isolates hardwired safety circuits and sensitive real-time OT loops, places IDMZ firewall conduits properly, and separates OT vs IT ownership.' },
        { criterion: 'IE-3400 Extended Node & Fabric Edge Mechanics', weight: '25%', expectation: 'Accurately assigns L2/port responsibilities to IE-3400 vs LISP/VXLAN/Anycast GW/SGT duties to upstream C9300 Fabric Edge, accounting for industrial temp/vibration/power.' },
        { criterion: 'Brownfield Coexistence & Silent-Host Mitigation', weight: '25%', expectation: 'Designs clean legacy-to-fabric bridging without STP loops, solves silent/static-IP PLC LISP registration cleanly, and avoids aggressive auth lockouts.' },
        { criterion: 'Wave Cutover Safety, Rollback Speed & Executive Tone', weight: '20%', expectation: 'Uses single-cell maintenance waves, explicit Go/No-Go checklists, fast physical/logical rollback, and production-uptime-first executive communication.' }
      ],
      referenceSolution: {
        hldSummary:
          'Build the new SD-Access fabric in parallel beside the legacy Catalyst 4500 core (Dual C9500 CP/Border pair + C9300 Fabric Edges installed into clean rack U-space). Connect ruggedized DIN-rail IE-3400 Extended Nodes inside shop-floor IP54 cabinets via dual-ring or redundant fiber uplinks to upstream C9300 Fabric Edge switches located in conditioned MDF/IDFs. Place corporate offices in `CORP_VN`, non-safety industrial devices in `OT_VN` with SGT micro-segmentation (`HMI`, `Vision_Cam`, `MES_Terminal`, `OT_PLC_NonSafety`), and APs/management in `INFRA_VN`. Keep SIL-rated safety PLCs and hard real-time motion fieldbuses isolated on dedicated OEM wired cabinets strictly outside the fabric cutover. Terminate `OT_VN` through an industrial firewall (IDMZ / Purdue L3.5) enforcing strict conduits to MES/historian servers.',
        addressingMatrix: [
          'Synthetic RFC 1918 Ranges (`PL-PLANT-04`): Underlay Loopbacks `10.40.0.0/24`, P2P Links `10.40.2.0/23`, `INFRA_VN` (`10.40.10.0/24` IE-3400 Mgmt/APs), `CORP_VN` (`10.41.0.0/20`), `OT_VN` (`10.42.10.0/24` Cell A, `10.42.11.0/24` Cell B, `10.42.20.0/24` Vision Cameras)',
          'IDMZ Industrial Firewall Conduits: `OT_VN` → MES Server (`10.43.1.10/32`) TCP/443 & OPC-UA TCP/4840 only; Deny `OT_VN ↔ CORP_VN` direct traffic; Deny internet egress from `OT_VN`.',
          'IE-3400 Uplink Rule: Extended Node connects via fiber SFP to Fabric Edge `TenGigabitEthernet1/1/x` (or `1G` SFP depending on cabinet distance/temp), carrying `INFRA_VN` mgmt VLAN + assigned `OT_VN` data VLAN trunks locally.',
          'Legacy Bridge VLAN (Temporary Coexistence): Controlled routed/L2 handoff subnet (`10.40.254.0/29`) linking legacy C4500 core to Border/Fusion during Waves 1–4; hard sunset at Wave 4 + 14 days.',
          'Rollback Time Target (Illustrative, Device tested: 0): Pre-labeled dual-color patch cords allow `<15 min` physical cell swingback to powered-up legacy 3850 switchports if production acceptance fails.'
        ],
        lldChecklist: [
          'Export complete ARP/MAC/static-IP baseline from legacy 3850/4500 switches for 30 continuous days prior to cutover to capture silent seasonal/backup PLCs.',
          'Verify IE-3400 ambient cabinet thermal budget, DC redundant 24/48V PSU feeding, DIN-rail vibration brackets, and SFP industrial-temp (`-40°C to +75°C` / `-40°C to +60°C`) optics.',
          'Configure `SISF` / `IP Device Tracking` carefully on Fabric Edge ports serving silent/static-IP OT endpoints, plus static/explicit LISP host registration verification where endpoints rarely transmit ARP.',
          'Keep OT cell onboarding in ISE Monitor/Open Mode during initial migration; migrate to MAB + profiled static-IP-SGT enforcement only after 30 days of zero-error logs.',
          'Disable spanning-tree topology disruption toward legacy bridge links (`BPDU Guard`/explicit root boundaries) and document exact port-by-port cutover sheet signed by Plant Controls Lead.'
        ],
        asciiTopology:
          '# (Simulated evidence — PL-PLANT-04 Brownfield Coexistence & IE-3400 HLD, Device tested: 0)\n' +
          '  [Legacy Core: C4500 STP] <--- (Temp Coexistence Bridge) ---> [Border-1/2 + CP-1/2 (C9500)]\n' +
          '          |                                                          |        |\n' +
          '   [Legacy 3850s] (Pre-cutover cells)        (IDMZ OT Firewall) <----+        v (IS-IS L2 MTU 9100)\n' +
          '                                                   |                 [C9300 Fabric Edges - MDF/IDF]\n' +
          '   [Safety PLCs / E-Stop SIL Loops]          [MES / Historian]        | (SMF Fiber Trunk)\n' +
          '   *** STRICTLY WIRED / OEM ISOLATED ***                              v\n' +
          '                                                         [IE-3400 Extended Node (DIN-Rail Cab)]\n' +
          '                                                          +-- HMI / MES Term / Vision Cam (OT_VN)',
        riskRegister: [
          { id: 'R1', risk: 'Silent/static-IP PLC fails to refresh ARP causing LISP EID expiration and intermittent loss of MES polling', likelihood: 'High', impact: 'High', mitigation: 'Tune ARP/SISF probe timers cautiously, verify static host entry / periodic keepalive visibility, and test actual PLC behavior in Wave 0 lab replica.' },
          { id: 'R2', risk: 'Accidental migration of real-time motion/safety Ethernet loop introduces jitter or trips E-stop', likelihood: 'Low', impact: 'Critical', mitigation: 'Require signed OEM/Controls Engineer asset inventory tagging every safety/IRT cable physically before any rack work starts.' },
          { id: 'R3', risk: 'Dust, vibration, or 55 °C cabinet heat degrades non-industrial optics or PSU', likelihood: 'Medium', impact: 'High', mitigation: 'Use strictly industrial-temp rated IE-3400 SKUs, IND-rated SFPs, filtered enclosures, and redundant DC power inputs.' },
          { id: 'R4', risk: 'Legacy C4500 bridge creates an accidental L2 loop or duplicate gateway during cell cutover', likelihood: 'Medium', impact: 'High', mitigation: 'Migrate one IP subnet/cell at a time cleanly rather than stretching active Anycast GW + legacy HSRP concurrently unless strictly fenced.' },
          { id: 'R5', risk: 'Production shift changes occur during cutover window leaving no operator to verify machine HMI', likelihood: 'Medium', impact: 'Medium', mitigation: 'Mandate Controls Engineer + Line Lead presence on bridge for every Wave 3/4 cutover and pre-agree strict Go/No-Go rollback clock.' }
        ],
        executiveSummary:
          'This phased brownfield blueprint modernizes `PL-PLANT-04` onto SD-Access and industrial IE-3400 Extended Nodes without risking line safety or unplanned downtime. Hardwired SIL safety PLCs stay physically untouched, non-safety OT assets gain auditable Purdue L3.5 firewall conduits and SGT visibility, and every cell migrates inside a rehearsed weekend window backed by a `<15 min` physical patch-back safety net.',
        validationChecklist:
          '# (Simulated evidence — PL-PLANT-04 Cell Acceptance Gate, Device tested: 0)\n' +
          '1. Safety Separation Check: Physical walk-down confirms zero safety/E-stop cables landed on cutover patch sheet.\n' +
          '2. Silent-Host Stability Test: Leave static-IP test PLC idle past default aging interval; verify MES server maintains polling without LISP blackhole.\n' +
          '3. Negative Conduit Test: Confirm `OT_VN` cannot reach `CORP_VN` desktop subnet or external internet while approved OPC-UA/HTTPS to MES succeeds.\n' +
          '4. Rollback Rehearsal: Dry-run port swingback timing in Wave 0 lab confirming `<15 min` recovery target.'
      }
    },

    // #33 (Capstone 33): Multi-Site SD-Access Transit Design (5 EU Sites)
    {
      id: 'arch-sda-multisite-transit-5eu',
      title: 'Capstone 33: Multi-Site SD-Access Transit Design (5 EU Sites — SD-Access Transit vs IP Transit Tradeoff)',
      roleFocus: 'Principal Multi-Site Campus Architect · Transit Control Plane, End-to-End SGT Preservation, WAN MTU & Failure Isolation',
      businessDrivers:
        'Connect 5 European enterprise sites (`DE-HQ` 4,500 users, `FR-HUB` 1,800 users, `NL-DC-CAMPUS` 900 users + central Shared Services, `PL-ENG` 1,200 users, `ES-SALES` 400 users) across a dual-carrier MPLS/SD-WAN WAN backbone into a cohesive SD-Access multi-site architecture. Leadership demands a rigorous, defensible decision comparing **SD-Access Transit (LISP/VXLAN-GPO end-to-end)** vs **IP Transit (VRF-lite/BGP + inline SGT/IPSec or SXP)** on macro/micro segmentation fidelity, blast radius, WAN MTU overhead, failover simplicity, and operational complexity.',
      requirements: [
        'Side-by-Side Architecture Comparison Matrix: Evaluate SD-Access Transit vs IP Transit (and SD-WAN Transit variant if applicable) across 8 concrete engineering axes: Control-Plane Blast Radius, End-to-End VN & SGT Preservation, WAN MTU Overhead, Non-Cisco/Brownfield Interop, Firewall Insertion Flexibility, Multicast/IPv6 Support, Debugging Complexity, and Licensing/Hardware Dependencies.',
        'Site-Level Topology & Transit Control Plane (TCP) Placement: Design dedicated redundant Transit Control Plane (TCP) nodes for the SD-Access Transit option (placed across `DE-HQ` and `NL-DC-CAMPUS` fire zones) versus autonomous per-site CP/Borders with BGP/MPLS VRF transport for IP Transit. Clearly state which option you recommend for this 5-site EU enterprise (and conditions under which you would flip your recommendation).',
        'WAN MTU, Encapsulation & QoS DSCP Mapping: Compute packet overhead across intra-site VXLAN-GPO and inter-site SD-Access Transit re-encapsulation (or IPSec/SD-WAN underlay), explicitly checking whether carrier MPLS links support `1600+ B` / `9000 B` jumbo transit or force fragmentation/PMTUD drops. Map inner voice/video/bulk QoS markings to outer DSCP queues.',
        'Shared Services, Regional Internet Breakout & Asymmetric Routing: Design redundant access to `NL-DC-CAMPUS` central services (AD/DNS/ISE/ERP) plus local/regional internet breakout per site. Prevent suboptimal tromboning and dual-WAN stateful firewall asymmetry across the 5 EU borders.',
        'Failure Scenario Walkthroughs: Trace exact control-plane and data-plane behavior for: (a) Carrier A cut between `PL-ENG` and `DE-HQ`, (b) Primary TCP node reboot at `DE-HQ`, (c) Total WAN isolation of `ES-SALES` (confirm intra-site east-west survivability vs remote authentication dependency), and (d) Misconfigured BGP/LISP export causing cross-site VN leak.',
        'Phased Rollout Plan, Risk Register & Executive Recommendation: Provide a clean 5-site deployment sequence (Pilot `ES-SALES` or `PL-ENG` lab → `NL-DC-CAMPUS` → `DE-HQ` → `FR-HUB` → remaining site), quantified risks, and a crisp CIO decision memo.'
      ],
      constraints: [
        'Never Recommend One Transit Blindly: Both SD-Access Transit and IP Transit must be technically scored with honest pros/cons tied to WAN MTU, multi-vendor firewalls, and operations team maturity.',
        'No Unbounded Control-Plane Coupling: Explain clearly how per-site fabric survivability operates during WAN partition so one site WAN outage never cascades into all 5 EU sites.',
        'Evidence Honesty: All WAN RTT budgets, MTU math, and LISP Transit lookup excerpts are marked Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        '8-Axis Tradeoff Decision Matrix (`SD-Access Transit` vs `IP Transit` vs `SD-WAN Integrated`).',
        'Multi-Site HLD/LLD Addressing & TCP/Border Matrix across all 5 EU sites + WAN MTU/QoS worksheet.',
        'ASCII 5-Site Topology + Failure Walkthrough Table + CIO Decision Memo.'
      ],
      gradingRubric: [
        { criterion: 'Objective SD-Access Transit vs IP Transit Tradeoff Analysis', weight: '30%', expectation: 'Accurately contrasts native VXLAN-GPO/SGT preservation + single-fabric policy against WAN MTU constraints, Transit Control Plane fault domain, and easier third-party FW/DC insertion on IP Transit.' },
        { criterion: 'WAN MTU, Encapsulation, QoS & SGT Preservation Math', weight: '25%', expectation: 'Calculates exact outer overhead, flags carrier MPLS MTU risks before deployment, and preserves DSCP + SGT across site boundaries cleanly.' },
        { criterion: 'Failure Isolation, Local Survivability & Shared Services', weight: '25%', expectation: 'Proves intra-site survivability during WAN cuts, separates TCP failure zones across DE-HQ/NL-DC, and stops firewall asymmetry/tromboning.' },
        { criterion: 'Phased Rollout, Operational Realism & Executive Memo', weight: '20%', expectation: 'Gives a clear justified recommendation, actionable pilot-to-fleet wave order, rollback gates, and business-outcome executive summary.' }
      ],
      referenceSolution: {
        hldSummary:
          'Recommended architecture (conditional on carrier jumbo MTU support ≥ 1600 B and all-Cisco campus borders): **SD-Access Transit** with redundant geo-diverse Transit Control Plane (TCP) nodes anchored at `DE-HQ` and `NL-DC-CAMPUS` carries `CORP_VN`, `VOIP_VN`, and `IOT_VN` end-to-end with native VXLAN-GPO SGT preservation across the 5 EU sites — while using **IP Transit handoffs** strictly at `NL-DC-CAMPUS` and `DE-HQ` external edges toward third-party Data Center firewalls, SaaS/Internet breakouts, and non-SD-Access partner WANs. *(Explicit Flip Trigger: If either EU MPLS carrier enforces strict 1500 B MTU without upgrade, or if regional sites require inline Palo Alto/Fortinet NGFW inspection between every site pair, flip immediately to IP Transit with BGP/VRF-lite + inline SGT/IP-SGT via SXP or NGFW User-ID/pxGrid.)*',
        addressingMatrix: [
          'Synthetic Site Underlay RLOC Blocks: `DE-HQ` (`10.50.0.0/22`), `FR-HUB` (`10.51.0.0/22`), `NL-DC-CAMPUS` (`10.52.0.0/22`), `PL-ENG` (`10.53.0.0/22`), `ES-SALES` (`10.54.0.0/22`)',
          'Transit Control Plane (TCP) Nodes: `TCP-1` at `DE-HQ` (`10.50.0.10/32`), `TCP-2` at `NL-DC-CAMPUS` (`10.52.0.10/32`), reachable across dual WAN carriers with `<45 ms` EU RTT target.',
          'Summarized Overlay VN Blocks (Non-Overlapping per Site for Fast Troubleshooting): `CORP_VN` (`10.60–64.0.0/16`), `VOIP_VN` (`10.70–74.0.0/16`), `IOT_VN` (`10.80–84.0.0/16`), `GUEST_VN` (local breakout only at each site via synthetic RFC 5737 NAT pools carved from `198.51.100.0/24`, e.g., `/27` per site: `.0/27`, `.32/27`, `.64/27`, `.96/27`, `.128/27`).',
          'WAN MTU Check (Illustrative, Device tested: 0): VXLAN-GPO inner+outer = `~1564–1568 B` (plus `~40–60 B` if carrier runs MACsec/MPLS labels/IPSec → target `1700–9000 B` carrier MTU; run DF-bit probe across both EU carriers before enabling SD-Access Transit).'
        ],
        lldChecklist: [
          'Execute formal carrier circuit MTU verification (`DF-bit` sweeps at `1550, 1600, 1650, 9000 B`) across Primary and Backup EU WAN links before committing to SD-Access Transit.',
          'Verify geo-diverse TCP redundancy (`DE-HQ` + `NL-DC-CAMPUS`) and verify each site Border registers summarized site EID aggregates into BOTH TCPs.',
          'Confirm DSCP-to-outer-header preservation matches carrier MPLS QoS classes (EF Voice, AF31/AF41 Video/Control, BE Data).',
          'Configure `GUEST_VN` strictly for local site internet breakout via site Fusion FW/NAT so guest traffic never traverses WAN back to `DE-HQ`.',
          'Pre-stage dual-carrier rollback templates allowing rapid per-site fallback to IP Transit VRF-lite BGP peering if an EU carrier introduces unexpected fragmentation.'
        ],
        asciiTopology:
          '# (Simulated evidence — 5-Site EU Multi-Site SD-Access Transit HLD, Device tested: 0)\n' +
          '    [DE-HQ Site Fabric]      [NL-DC-CAMPUS Fabric]         [Shared Svcs / DC]\n' +
          '      Border + TCP-1           Border + TCP-2 <---IP Transit---> [ACI / EVPN / NGFW]\n' +
          '           |                        |\n' +
          '    +------+------------------------+--------------------------------+\n' +
          '    |      (Dual EU MPLS/WAN Backbone — MTU >= 1700 B Verified)      |\n' +
          '    |            |                           |                       |\n' +
          ' [FR-HUB]    [PL-ENG]                   [ES-SALES]            [Regional INET]\n' +
          '  Border      Border                     Border (FIAB)         Local NAT/FW',
        riskRegister: [
          { id: 'R1', risk: 'EU carrier silently drops >1500 B VXLAN-GPO frames on backup MPLS circuit only (works on primary)', likelihood: 'High', impact: 'High', mitigation: 'Run automated scheduled DF-bit jumbo probes over BOTH primary and backup circuits; retain IP Transit rollback playbook.' },
          { id: 'R2', risk: 'SD-Access Transit prevents mandatory inline NGFW inspection demanded by InfoSec between EU countries', likelihood: 'Medium', impact: 'High', mitigation: 'Confirm regulatory inspection mandates at HLD stage; route regulated country pairs via IP Transit through Fusion NGFW.' },
          { id: 'R3', risk: 'WAN isolation splits ES-SALES from remote ISE PSNs causing new endpoint auth failures', likelihood: 'Medium', impact: 'Medium', mitigation: 'Deploy local survivability (ISE PSN / local fallback auth template) for critical branches and verify intra-site LISP stays local.' },
          { id: 'R4', risk: 'Cross-site SGT mis-mapping applies unintended Deny rule after a site Border upgrade', likelihood: 'Low', impact: 'High', mitigation: 'Lock SGT numbers globally in ISE Single Source of Truth and validate policy matrix changes in Monitor Mode per site.' },
          { id: 'R5', risk: 'BGP/LISP route-summary overlap between NL-DC and DE-HQ causes suboptimal tromboning', likelihood: 'Medium', impact: 'Medium', mitigation: 'Assign clean contiguous `/16` or `/20` site supernets; audit TCP aggregate table after every new site turn-up.' }
        ],
        executiveSummary:
          'This design establishes deterministic, segmented multi-site connectivity across 5 EU locations while making the SD-Access Transit vs IP Transit choice transparent and data-driven. Where carrier circuits support jumbo encapsulation and end-to-end SGT enforcement delivers highest value, SD-Access Transit cuts per-site firewall sprawl; at Data Center/third-party edges (or if carrier MTU/NGFW mandates forbid encapsulation), clean IP Transit handoffs maintain open vendor interoperability with minimal blast radius.',
        validationChecklist:
          '# (Simulated evidence — 5-Site Transit Acceptance Checklist, Device tested: 0)\n' +
          '1. Carrier MTU Sweep: Confirm DF-bit `1600+ B` clean traversal across primary AND secondary links on all 5 sites.\n' +
          '2. TCP Failover: Disable `TCP-1` at `DE-HQ`; verify `FR-HUB` ↔ `PL-ENG` cross-site flows resolve seamlessly via `TCP-2` at `NL-DC-CAMPUS`.\n' +
          '3. End-to-End SGT Proof: Capture packet at remote Border egress confirming original SGT value survives intact into destination site SGACL hit counter.\n' +
          '4. WAN Partition Drill: Isolate `ES-SALES` WAN; confirm intra-site traffic stays operational while agreed local fallback handles critical ports.'
      }
    },

    // #34 (Capstone 34): SD-Access + Fabric-Enabled Wireless + Cisco ISE TrustSec Zero-Trust Campus
    {
      id: 'arch-sda-fabric-wireless-trustsec-zt',
      title: 'Capstone 34: SD-Access + Fabric-Enabled Wireless + Cisco ISE TrustSec Zero-Trust Campus Rollout',
      roleFocus: 'Principal Campus Wireless & NAC Architect · Fabric WLC (C9800 HA SSO), Seamless Wired/Wireless Mobility, EAP-TLS & TrustSec',
      businessDrivers:
        'Unify wired and wireless onboarding, roaming, and zero-trust micro-segmentation across a 4-building corporate R&D campus (`GB-RND-02`, 3,200 staff, 480 Catalyst 9130/9136 Wi-Fi 6/6E APs, 95 Catalyst 9300 Fabric Edge switches, dual Catalyst 9800-40 HA SSO controllers, and a distributed Cisco ISE 3.x cluster). Eliminate legacy CAPWAP controller hair-pinning bottlenecks, enforce identical SGT policies whether a laptop docks on Ethernet or roams onto 6 GHz Wi-Fi, and transition smoothly to passwordless EAP-TLS.',
      requirements: [
        'Fabric-Enabled Wireless vs OTT/FlexConnect Tradeoff: Explain clearly how Fabric-Enabled Wireless separates control plane (CAPWAP to C9800 HA SSO) from data plane (VXLAN-GPO directly from Fabric AP to connected Fabric Edge switch, preserving Anycast GW and SGT inline!). Compare when to choose Fabric Wireless versus classic Over-the-Top (OTT) or FlexConnect local switching.',
        'C9800 HA SSO Placement, AP Onboarding & `INFRA_VN` Design: Place the redundant C9800-40 HA SSO pair with dedicated fire-zone-separated 10G RP link (`<2 ms` RTT), map AP management pools strictly inside `INFRA_VN` (global/underlay reachability rules), validate DHCP Option 43 / DNS controller discovery, and verify odd/even AP switch diversity + 802.3at/bt PoE budgets.',
        'Seamless Intra-Fabric Roaming & Multicast/mDNS: Trace L2/L3 roaming packet flow when a 6 GHz laptop moves from Building 1 AP-A to Building 3 AP-B (`CP notification`, `EID move`, zero CAPWAP trombone!). Address Bonjour/mDNS wireless-to-wired casting (AirPlay/Chromecast printers) safely across VNs/SGT boundaries using Fabric mDNS Gateway / Service Routing.',
        'EAP-TLS PKI, ISE Auth Templates & Consistent Wired/Wireless SGTs: Map authentication templates (`Closed`, `Low Impact`, `Open`, `Easy Connect`) across wired and wireless profiles. Design certificate-based EAP-TLS (`SAN`, `EKU`, Enterprise Sub-CA pinning) for corporate laptops/mobiles, profiling + MAB compensating controls for IoT, and identical SGT assignment (`Employees=4`, `RND_Labs=12`, `IoT_AV=20`, `Guest=99`) delivered via ISE pxGrid regardless of access medium.',
        'Zero-Trust Policy Matrix Rollout & Day-2 Assurance: Build a conservative 4-phase enforcement plan (1. Discovery/Profiling → 2. Monitor Mode SGACL hit-count review → 3. Canary Building Enforce → 4. Full Campus Enforce), integrate Catalyst Center Wireless Assurance / Intelligent Capture, and define KPIs for auth latency, roam drop rate, and SGT hit-counter anomalies.',
        'Failure Mode Analysis & Executive Rollout Memo: Document exact impact of (a) C9800 primary chassis failover, (b) Fabric Edge AP switchport failure, (c) ISE PSN failure, and (d) CRL/OCSP server outage — plus a concise executive summary highlighting unified wired/wireless security posture.'
      ],
      constraints: [
        '6 GHz Mandatory Security: Enforce WPA3-Enterprise (or SAE/OWE on Guest) with PMF Required across all 6 GHz WLANs; zero WPA2/cleartext SSIDs allowed on 6 GHz.',
        'No Unvalidated Closed Mode Cutover: Existing corporate wired ports and printers must pass 14+ days of Monitor Mode visibility before enabling Closed Mode 802.1X or Deny-by-Default SGACLs.',
        'Evidence Honesty: All roam-timing traces, VXLAN-GPO encap diagrams, and SGACL hit logs are marked Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Fabric Wireless Control-vs-Data-Plane HLD + C9800 HA SSO & PoE/mGig IDF Sizing Matrix.',
        'Unified Wired/Wireless EAP-TLS + SGT Matrix (`Authentication Templates`, `SGT numbers`, `SGACL rollout stages`).',
        'ASCII Fabric Wireless Roam Diagram + Failure Mode Matrix + 1-Page Executive Zero-Trust Brief.'
      ],
      gradingRubric: [
        { criterion: 'Fabric-Enabled Wireless Mechanics & C9800 HA Design', weight: '30%', expectation: 'Cleanly splits CAPWAP control plane vs AP-to-Edge VXLAN-GPO data plane, sizes `INFRA_VN`, PoE/mGig odd/even switch diversity, and `<2 ms` SSO RP fire-zone separation.' },
        { criterion: 'Roaming Determinism, mDNS & Wireless/Wired Parity', weight: '25%', expectation: 'Traces exact AP-to-AP EID move updates with Control Plane without central hairpinning and handles cross-VN/SGT mDNS/printing cleanly.' },
        { criterion: 'EAP-TLS, ISE pxGrid & TrustSec Safe Rollout', weight: '25%', expectation: 'Enforces 6 GHz WPA3/PMF, CA+SAN pinning, staged Monitor-to-Enforce SGACLs, and identical SGT identity across wired docks and Wi-Fi.' },
        { criterion: 'Failure Survivability, Assurance & Executive Clarity', weight: '20%', expectation: 'Explicitly answers C9800/ISE/CRL failure impacts, uses Assurance telemetry proactively, and states realistic zero-trust business value.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy Fabric-Enabled Wireless with a redundant Catalyst 9800-40 HA SSO pair connected via Border/Core across two fire zones, keeping CAPWAP control plane strictly separated from the AP-to-Fabric-Edge VXLAN-GPO data plane. Place all 480 APs in `INFRA_VN` with alternating odd/even port diversity across 802.3bt mGig C9300 Fabric Edges. Authenticate corporate laptops and mobile devices via passwordless EAP-TLS against redundant ISE 3.x PSNs (CA + FQDN SAN pinning, 6 GHz WPA3/PMF Required), assigning identical SGTs across Ethernet docks and Wi-Fi SSIDs with phased Monitor → Enforce SGACL policies.',
        addressingMatrix: [
          'Synthetic RFC 1918/5737 Ranges (`GB-RND-02`): `INFRA_VN` AP Mgmt (`10.90.10.0/23`), C9800 HA SSO Mgmt (`10.90.1.11–.12/24`, VIP `10.90.1.10`), Redundancy Port (dedicated 10G L2 fiber), `CORP_VN` Wireless/Wired (`10.91.0.0/19`), `IOT_AV_VN` (`10.92.0.0/21`), `GUEST_VN` (`172.31.0.0/22` internal pool; synthetic RFC 5737 anchor/DMZ NAT `203.0.113.0/24`)',
          'SSID-to-VN/SGT Mapping: `CORP-ZT` (802.1X EAP-TLS, 5/6 GHz WPA3+PMF, `CORP_VN`, dynamic SGT from ISE), `IOT-LAB` (MAB/PSK compensated + MAC-locked profile, `IOT_AV_VN`, SGT `20`), `GUEST-EU` (WPA3-OWE/Captive Portal, `GUEST_VN`, SGT `99` — Internet only)',
          'PoE & Switch Budget: 480 Wi-Fi 6/6E APs × 35–45 W peak draw across 95 C9300X switches (~5–12 APs/switch odd/even split) → verify dual 1100 W PSUs for N+1 headroom and Cat6A <90 m permanent links.',
          'Failure Assumption (Illustrative, Device tested: 0): On C9800 active chassis reload, SSO maintains AP CAPWAP/state continuity; existing wireless data flows stay directly AP ↔ Fabric Edge VXLAN-GPO without hitting the WLC!'
        ],
        lldChecklist: [
          'Confirm every Fabric AP is placed in `INFRA_VN` (non-overlapping pool) and verify Edge-to-AP L2/VXLAN fabric wireless provisioning pushed cleanly by Catalyst Center.',
          'Validate C9800 SSO RP direct link latency `<2 ms`, zero intermediate MTU bottlenecks, and dual-PSU power diversity.',
          'Publish new/current Enterprise Root + Issuing Sub-CA + exact RADIUS SAN FQDN to MDM/GPO clients *before* enabling EAP-TLS enforcement.',
          'Configure `Low Impact` auth template on pilot wired ports and `Monitor Mode` SGACLs for 14 days; export top hit-counters to eliminate surprise drops (e.g., printers, conference AV, patching agents).',
          'Enable Catalyst Center Intelligent Capture / Assurance telemetry alerts for auth timeout spikes, 6 GHz sticky clients, and ISE pxGrid sync disconnect events.'
        ],
        asciiTopology:
          '# (Simulated evidence — GB-RND-02 Fabric-Enabled Wireless + TrustSec HLD, Device tested: 0)\n' +
          '  [C9800-40 Active] <=== 10G RP (SSO) ===> [C9800-40 Standby]   [ISE 3.x HA + pxGrid]\n' +
          '          :  (CAPWAP Control Plane ONLY)                                  :\n' +
          '          :...............................................................:\n' +
          '          :                                       (SGT / dACL / RADIUS)\n' +
          '  [CP-1/2 + Border-1/2 (C9500)] <=== (IS-IS L2 MTU 9100 / VXLAN-GPO) ===>\n' +
          '          |                                             |\n' +
          '  [Bldg 1: C9300 Edge A]                        [Bldg 3: C9300 Edge B]\n' +
          '    | (VXLAN-GPO + SGT=12)                        | (EID Move Notification)\n' +
          '  [AP-A (INFRA_VN)]  ---- Seamless Roam ---->  [AP-B (INFRA_VN)]',
        riskRegister: [
          { id: 'R1', risk: 'Old non-Wi-Fi-6E IoT or printer scanners fail connection due to mandatory WPA3/PMF on 6 GHz or forced 802.11r', likelihood: 'High', impact: 'Medium', mitigation: 'Restrict WPA3/PMF-Mandatory strictly to 6 GHz / modern CORP SSIDs; keep segregated legacy 5 GHz SSID with strict SGT containment pending refresh.' },
          { id: 'R2', risk: 'APs land outside `INFRA_VN` or miss Option 43, stalling onboarding during building wave', likelihood: 'Medium', impact: 'High', mitigation: 'Automate DHCP pool/Option 43 verification and canary-test 2 APs per IDF before ceiling-swapping floor batches.' },
          { id: 'R3', risk: 'Premature Closed Mode or Deny SGACL blocks meeting-room AV casting or AD password changes', likelihood: 'High', impact: 'High', mitigation: 'Require 14-day Monitor Mode log sign-off from Workplace IT + InfoSec before flipping any cell to Enforce.' },
          { id: 'R4', risk: 'CRL/OCSP responder downtime stalls new Monday-morning EAP-TLS wireless logins', likelihood: 'Medium', impact: 'High', mitigation: 'Deploy HA load-balanced CDP/OCSP VIPs, alert on `NextUpdate < 48h`, and agree explicit failover behavior with SOC.' },
          { id: 'R5', risk: 'C9800 software version lags Fabric Edge IOS XE train causing Fabric Wireless incompatibility', likelihood: 'Medium', impact: 'High', mitigation: 'Validate exact Catalyst Center Compatibility Matrix before any SWIM upgrade ring touches Edge or WLC.' }
        ],
        executiveSummary:
          'Unifying wired and wireless access inside an SD-Access Fabric Wireless + TrustSec architecture removes legacy controller bottlenecks, enforces identical zero-trust SGT policy whether staff work from a desk dock or 6 GHz Wi-Fi, and strengthens resistance to credential theft via passwordless EAP-TLS. Staged Monitor-to-Enforce rollout, fire-zone HA controllers, and Assurance telemetry keep user friction near zero.',
        validationChecklist:
          '# (Simulated evidence — GB-RND-02 Unified Zero-Trust Gate, Device tested: 0)\n' +
          '1. Data-Plane Bypass Proof: Verify active wireless client traffic travels AP ↔ Edge VXLAN-GPO without hitting C9800 data ports.\n' +
          '2. Same-SGT Wired/Wireless Parity: Confirm test laptop receives identical SGT (`12`) when docked on Ethernet and immediately after roaming to Wi-Fi.\n' +
          '3. Roam Continuity Test: Ping + synthetic voice stream across Bldg 1 → Bldg 3 roam; confirm single EID update on CP nodes and zero IP change.\n' +
          '4. Negative Auth Test: Present client cert from untrusted CA or mismatched SAN; confirm clean EAP-TLS rejection logged in ISE.'
      }
    },

    // #35 (Capstone 35): SD-Access Border, Fusion Firewall & Data Center (ACI / EVPN) Integration Blueprint
    {
      id: 'arch-sda-border-fusion-dc-aci-evpn',
      title: 'Capstone 35: SD-Access Border, Fusion Firewall & Data Center (Cisco ACI / BGP EVPN-VXLAN) Integration Blueprint',
      roleFocus: 'Principal Campus-to-DC Architect · Border/Fusion Design, End-to-End SGT/EPG Translation, VRF Alignment & Failure Isolation',
      businessDrivers:
        'Integrate a 2-campus enterprise SD-Access deployment (`CORP_VN`, `FINANCE_VN`, `IOT_VN`, `SHARED_SVC`) with a dual-fabric enterprise Data Center running **Cisco ACI** (Primary DC, `DC-1`) and **NX-OS BGP EVPN-VXLAN** (Secondary DR DC, `DC-2`), mediated by Active/Standby next-generation Fusion Firewalls (NGFWs). Design crisp VRF/VN alignment, deterministic cross-domain policy translation (`SGT ↔ EPG/Contract` and `SGT ↔ EVPN Route-Target/NGFW Zone`), DCI failover symmetry, and clean troubleshooting boundaries between Campus, Security, and DC teams.',
      requirements: [
        'Campus-to-DC Boundary Architecture: Define why SD-Access LISP/VXLAN-GPO must NOT be blindly stretched raw into DC ACI/EVPN spines. Architect clean External Border VRF-lite BGP handoffs into the HA Fusion NGFW pair separating Campus fault domains from DC Border Leaf / L3Out fault domains.',
        'Macro/Micro Policy Translation Matrix: Map Campus `VN` → Fusion FW Virtual Router/Security Zone → DC `ACI VRF / EVPN VRF`, AND micro policy (`SGT` → `ACI EPG/ESG` via Cisco ACI-ISE TrustSec integration / pxGrid OR `NGFW Dynamic Address Groups / SGT-aware rules` on `DC-2`). Flag explicitly where native SGT inline tagging survives versus where IP-SGT/SXP or NGFW identity takes over.',
        'Routing Policy, Summarization & Dual-DC Failover Symmetry: Engineer eBGP peering tables across Campus Borders ↔ Fusion NGFW ↔ `DC-1` ACI Border Leafs / `DC-2` EVPN Border Leafs. Prevent asymmetric drops when an ERP VIP fails over from `DC-1` to `DC-2` (`LOCAL_PREF`, `MED`, route-maps, exact `/24` vs `/32` advertisement rules, and BFD dampening).',
        'Shared Services & Inter-VN Leaking Rules: Design single-source reachability for AD/DNS/DHCP/ISE/NTP/PKI hosted inside `DC-1`/`DC-2` across all Campus VNs without creating an unintended transitive bridge (`FINANCE_VN ↔ IOT_VN`) through the Shared Services VRF!',
        'Loop Prevention, Operational Ownership & Telemetry: Explicitly guard against BGP default-route leaks, recursive redistribution loops between Campus/Fusion/DC, and stale SGT/EPG mappings after VMware/vMotion DR moves. Define crisp NetOps/SecOps/DCOps RACI handoff markers (exact packet capture / flow-ID points at each boundary).',
        'Risk Register, Cutover Gates & Executive Summary: Stage dual-DC connectivity tests, document rollback triggers, quantify 5 top cross-domain risks, and deliver a 1-page VP Architecture summary explaining how clean domain boundaries prevent cross-team finger-pointing during P1 outages.'
      ],
      constraints: [
        'Fault Domain Isolation: Never merge Campus IS-IS/LISP control planes directly into DC ACI IS-IS/COOP or NX-OS EVPN BGP underlay control planes.',
        'Anti-Transitive Security Rule: Shared Services VRF access must never allow `IOT_VN` to reach `FINANCE_VN` via leaked return prefixes or permissive wildcard NGFW rules.',
        'Evidence Honesty: All BGP route tables, VRF mappings, and ACI/EVPN handoff diagrams are marked Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Cross-Domain Translation Matrix (`SD-Access VN/SGT` ↔ `Fusion NGFW Zone/VRF` ↔ `ACI VRF/EPG` & `EVPN VRF/RT`).',
        'Dual-DC eBGP Summarization, Asymmetric-Drop Prevention & Shared-Services Non-Transitive Routing Table.',
        'ASCII Campus-Fusion-DC Topology + Team RACI Triage Boundaries + Risk Register & Executive Summary.'
      ],
      gradingRubric: [
        { criterion: 'Domain Isolation & Border/L3Out Boundary Hygiene', weight: '30%', expectation: 'Refuses dangerous control-plane coupling, cleanly terminates Campus VNs onto Fusion NGFW VRFs via BGP, and mirrors crisp L3Out/Border Leaf interfaces on ACI and EVPN.' },
        { criterion: 'End-to-End Policy Translation (SGT ↔ EPG / NGFW / EVPN)', weight: '25%', expectation: 'Distinguishes exact inline SGT survival limits vs pxGrid/SXP/DAG identity translation and aligns VM-move freshness in DR failover.' },
        { criterion: 'Dual-DC Routing Symmetry, Summarization & Shared Services', weight: '25%', expectation: 'Prevents asymmetric NGFW drops, stops transitive inter-VN leakage through Shared Services, and engineers deterministic `DC-1`/`DC-2` failover preference.' },
        { criterion: 'Operational Triage RACI, Risk Control & Executive Clarity', weight: '20%', expectation: 'Provides concrete demarcation packet-capture points per team, guards against BGP loop leaks, and justifies architecture in clear business resilience terms.' }
      ],
      referenceSolution: {
        hldSummary:
          'Maintain strict control-plane separation across three distinct failure domains: **Campus SD-Access** (IS-IS/LISP/VXLAN-GPO), **Security Demarcation** (HA Active/Standby Fusion NGFW with per-VN VRFs/zones), and **Data Center** (`DC-1` Cisco ACI via VRF-aware L3Outs / `DC-2` NX-OS BGP EVPN-VXLAN via Border Leafs). Exchange only summarized IP prefixes and identity context (pxGrid/ACI-ISE integration or NGFW Dynamic Address Groups) across eBGP VRF-lite handoffs. Anchor Shared Services behind explicit non-transitive NGFW/DC conduits, enforce symmetrical `DC-1` primary / `DC-2` DR preference using aligned BGP `LOCAL_PREF` and `AS_PATH` prepending, and place clear telemetry/PCAP demarcations on both sides of the Fusion NGFW.',
        addressingMatrix: [
          'Synthetic ASNs: Campus Borders `AS 65100`, Fusion NGFW Pair `AS 65200`, `DC-1` ACI Border Leafs `AS 65301`, `DC-2` EVPN Border Leafs `AS 65302`',
          'Campus VN → Fusion Zone → DC VRF: `CORP_VN` → `Z-CORP` → `VRF-CORP` (RT `65302:1010`), `FINANCE_VN` → `Z-FIN` → `VRF-FIN` (RT `65302:1020`), `IOT_VN` → `Z-IOT` → `VRF-IOT` (strictly limited Shared Svcs only), `SHARED_SVC` (`10.200.0.0/22` in `DC-1`, DR replica `10.201.0.0/22` or GSLB-routed VIPs in `DC-2`)',
          'BGP Handoff Subnets (RFC 1918 `/31`s): Campus Border ↔ Fusion NGFW (`10.250.1.0/24`), Fusion NGFW ↔ `DC-1` ACI L3Out (`10.250.2.0/24`), Fusion NGFW ↔ `DC-2` EVPN BL (`10.250.3.0/24`)',
          'Policy Continuity Note (Illustrative, Device tested: 0): Where NGFW strips or does not forward raw Cisco CMD/VXLAN-GPO headers, ISE pxGrid feeds real-time IP→SGT mappings into Fusion NGFW + ACI/EVPN policy layers; monitor pxGrid lag explicitly during rapid DHCP/DR bursts.'
        ],
        lldChecklist: [
          'Deploy strict inbound/outbound BGP prefix-lists at every AS boundary (reject `0.0.0.0/0` leaks back into DC or cross-VRF private aggregates unless explicitly authorized).',
          'Configure `DC-1` ACI L3Out and `DC-2` EVPN Border Leafs with matching route-maps so Campus always chooses the same active NGFW + active DC path symmetrically.',
          'Validate non-transitive routing: test explicitly that `IOT_VN` reaches `DNS/NTP` inside `SHARED_SVC`, yet packets from `IOT_VN` destined to `FINANCE_VN` drop at Fusion NGFW with hit-counter log.',
          'Verify pxGrid HA failover sync time between ISE, ACI APIC, and Fusion NGFW before enforcing identity-based policies on production Finance workloads.',
          'Document team demarcation sheet: NetOps owns Campus Border LISP/BGP table; SecOps owns NGFW VRFs/session logs; DCOps owns ACI L3Out / EVPN Border Leaf routes.'
        ],
        asciiTopology:
          '# (Simulated evidence — SD-Access Border, Fusion NGFW & ACI/EVPN DC HLD, Device tested: 0)\n' +
          '  [Campus SD-Access Fabric (AS 65100)]     (VRF-lite eBGP / per VN)\n' +
          '    Border-1 (Primary) / Border-2 (Stdby) ---------------------------+\n' +
          '                                                                     v\n' +
          '                                               [Fusion NGFW Pair (AS 65200): Active/Stdby]\n' +
          '                                                 (VRFs: CORP / FIN / IOT / SHARED_SVC)\n' +
          '                                                 (pxGrid IP-SGT <-> Zone/DAG Policy)\n' +
          '                                                    |                           |\n' +
          '                          (L3Out eBGP - Primary) ---+                           +--- (eBGP - DR)\n' +
          '                                      v                                                     v\n' +
          '                        [DC-1: Cisco ACI (AS 65301)]                        [DC-2: NX-OS EVPN (AS 65302)]\n' +
          '                          VRFs + EPGs + Shared Svcs                          VRFs + RTs + DR Workloads',
        riskRegister: [
          { id: 'R1', risk: 'BGP redistribution loop leaks DC `SHARED_SVC` or `0.0.0.0/0` back into Campus under alternate AS path', likelihood: 'Medium', impact: 'Critical', mitigation: 'Enforce strict AS-path filters, prefix-lists, and BGP communities (`no-export` / origin-tag) on every Campus/NGFW/DC boundary.' },
          { id: 'R2', risk: 'Stale pxGrid IP→SGT mappings cause Fusion NGFW to drop legitimate ERP users after DHCP renew or VM DR', likelihood: 'Medium', impact: 'High', mitigation: 'Monitor pxGrid sync health/queue depth continuously and stage identity-based NGFW denies in Alert/Log-only mode during soak.' },
          { id: 'R3', risk: 'Asymmetric `DC-1` forward / `DC-2` return path during partial link failure triggers stateful NGFW resets', likelihood: 'High', impact: 'High', mitigation: 'Ensure DCI links respect identical NGFW active affinity and run scheduled DR failover tests under packet capture.' },
          { id: 'R4', risk: 'Shared Services VRF acts as an accidental transitive bridge between `IOT_VN` and `FINANCE_VN`', likelihood: 'Medium', impact: 'Critical', mitigation: 'Apply explicit source-to-destination NGFW rules permitting ONLY specific UDP/TCP Shared Services ports and explicitly denying inter-VN transit.' },
          { id: 'R5', risk: 'Slow P1 outage triage caused by unclear boundary ownership between Campus, SecOps, and DC teams', likelihood: 'High', impact: 'Medium', mitigation: 'Publish 1-page demarcation runbook naming exact CLI checks and PCAP points on Border, NGFW, and L3Out/Border Leaf.' }
        ],
        executiveSummary:
          'This blueprint connects SD-Access campuses cleanly to both Cisco ACI and EVPN-VXLAN Data Centers without coupling their internal failure domains. By terminating VNs through symmetric, pxGrid-enriched Fusion NGFWs and enforcing non-transitive Shared Services rules, the enterprise preserves zero-trust auditability across every server move and DR failover while slashing cross-team P1 resolution time.',
        validationChecklist:
          '# (Simulated evidence — Campus-to-DC Integration Gate, Device tested: 0)\n' +
          '1. Prefix-Leak Audit: Inspect BGP tables on Border, NGFW, ACI L3Out, and EVPN BL verifying zero unauthorized `0.0.0.0/0` or cross-VN leaks.\n' +
          '2. Non-Transitive Negative Test: Confirm `IOT_VN -> FINANCE_VN` drops explicitly at Fusion NGFW while `IOT_VN -> DNS/NTP` succeeds.\n' +
          '3. DC-1 → DC-2 DR Drill: Fail primary ERP VIP from `DC-1` to `DC-2`; confirm symmetric forward/return routing through Fusion NGFW with zero stale session blackhole.\n' +
          '4. pxGrid Continuity Check: Restart primary ISE PSN; confirm secondary takes over pxGrid feed without clearing active NGFW identity sessions.'
      }
    },

    // #36 (Capstone 36): Executive Design Defense — 50-Site SD-Access vs Traditional Routed-Access + EVPN-VXLAN
    {
      id: 'arch-sda-exec-defense-50site-tco',
      title: 'Capstone 36: Executive Design Defense — 50-Site SD-Access vs Traditional Routed-Access + EVPN-VXLAN (5-Year TCO & Ops Analysis)',
      roleFocus: 'Principal Enterprise Network Strategist · Executive Architecture Defense, 5-Year CapEx/OpEx TCO, Vendor Lock-In & Migration Risk',
      businessDrivers:
        'Present an impartial, board-ready 5-year architecture recommendation to the CIO, CFO, and CISO for refreshing 50 European enterprise sites (2 HQ campuses, 12 regional hubs, 26 branch offices, 10 light manufacturing/warehouse sites; ~1,100 switches total). Compare **Option A: Full Cisco SD-Access + Catalyst Center/ISE**, **Option B: Standards-Based Routed-Access + BGP EVPN-VXLAN (Multi-Vendor Friendly)**, and **Option C: Pragmatic Hybrid (SD-Access on Large Campuses/OT + Lightweight Routed-Access/EVPN on Small Branches)** — showing honest CapEx, OpEx, staffing skills, vendor lock-in, automation maturity, and exit-cost tradeoffs.',
      requirements: [
        'Site Archetype Segmentation (Not One-Size-Fits-All): Classify all 50 sites honestly into archetypes (`Large HQ`, `Regional Hub`, `Small Branch`, `Manufacturing/OT`). Show where SD-Access delivers maximum ROI (complex mobility, heavy TrustSec segmentation, fabric wireless) versus where its control-plane/licensing overhead is unjustified (tiny 1–2 switch branches).',
        '5-Year Illustrative TCO Model (CapEx + OpEx): Build a transparent, explicitly labeled *Illustrative Planning Model (Device tested: 0 / Non-vendor quote)* comparing hardware refresh, Advantage/Essential licensing subscriptions (3–5 yr), Catalyst Center/ISE appliance/VM clusters, automation engineering FTE hours, staff training/certifications, and ongoing Day-2 MAC-change savings.',
        'Technical & Strategic Risk Matrix: Compare Options A, B, and C across 7 executive axes: Zero-Trust Micro-Segmentation Velocity, Multi-Vendor Interop / Exit Cost, Staffing Scarcity (LISP/Catalyst Center vs BGP EVPN skills), Migration Blast Radius, Automation API Maturity, Compliance Audit Readiness (NIS2/ISO 27001), and Day-2 Troubleshooting Mean-Time-to-Resolution (MTTR).',
        'Anti-Bias Check ("When NOT to Choose SD-Access"): Explicitly identify 5 concrete red flags where leadership should pause or reject SD-Access (e.g., strict multi-vendor procurement mandate, tiny IT team unwilling to run Catalyst Center/ISE HA, minimal east-west segmentation need, constrained 1500 B WAN blocking SD-Access Transit, budget rejecting recurring Advantage licensing).',
        'B1–B2 Executive Board Defense & Q&A Prep: Write a crisp 1-page Executive Memo in direct, calm, jargon-light B1–B2 business English summarizing the recommendation, top 3 risks, decision gates, and 5 tough CFO/CISO/CIO Q&A rebuttals.',
        '24-Month Phased Execution Roadmap & Exit Strategy: Include Stage-Gate funding milestones (PoC → Canary 3 sites → Wave Rollout → Optimization), quantitative KPI gates (`MTTR`, `automated compliance %`, `incident count`), and explicit lock-in mitigation (standard IP Transit borders, IaC GitOps source-of-truth, modular hardware procurement).'
      ],
      constraints: [
        'Impartiality Rule: Never pitch SD-Access as universally superior; credit EVPN-VXLAN and simple Routed-Access honestly where multi-vendor flexibility, lower licensing, or simplicity win.',
        'Transparent Illustrative Math: Label every monetary or FTE figure strictly as *Illustrative Planning Model (Synthetic assumptions — replace with formal RFP quotes)* so finance never treats estimates as vendor bids.',
        'Evidence Honesty: Mark all operational metrics and topology snapshots Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        '50-Site Archetype Fit Matrix + 3-Option Comparison (`Full SD-Access` vs `EVPN-VXLAN` vs `Pragmatic Hybrid`).',
        'Illustrative 5-Year CapEx/OpEx Planning Table (explicit assumptions, sensitivity levers & lock-in exit cost).',
        '1-Page CIO/CFO/CISO Executive Defense Memo + 5 Anticipated Boardroom Q&A Rebuttals.'
      ],
      gradingRubric: [
        { criterion: 'Honest Architectural Neutrality & Archetype Fit', weight: '30%', expectation: 'Matches technology to site size/complexity honestly, articulates clear "When NOT to choose SD-Access" triggers, and compares EVPN-VXLAN accurately.' },
        { criterion: 'Transparent 5-Year TCO & Licensing Realism', weight: '25%', expectation: 'Separates hardware CapEx, recurring licensing, Catalyst Center/ISE clusters, training, and Day-2 OpEx using clearly labeled illustrative assumptions.' },
        { criterion: 'Lock-In Mitigation, Staffing & Risk Management', weight: '25%', expectation: 'Accounts for scarce LISP/SDA vs BGP EVPN talent, proposes clean IP Transit/GitOps guardrails, and uses stage-gate PoC funding.' },
        { criterion: 'B1–B2 Executive Storytelling & Q&A Readiness', weight: '20%', expectation: 'Translates protocol tradeoffs into uptime, audit readiness (NIS2/ISO 27001), predictable budgets, and crisp CFO/CISO answers with zero buzzword fluff.' }
      ],
      referenceSolution: {
        hldSummary:
          'Recommended Strategy: **Option C — Pragmatic Hybrid** (subject to final RFP pricing). Deploy **Cisco SD-Access + ISE TrustSec** across the 2 Large HQs, 12 Regional Hubs, and 10 complex Manufacturing/Warehouse sites (~82% of total users/ports and highest east-west security/mobility risk), while standardizing the 26 small 1–3 switch Sales Branches on **simple Routed-Access + NGFW/SD-WAN local segmentation** (or Fabric-in-a-Box *only* if RFP Advantage bundle discounts beat standalone cost and local staff remain central-only). Interconnect sites via open **IP Transit / SD-WAN** borders so the enterprise avoids permanent platform lock-in and preserves multi-vendor freedom for future DC/firewall refreshes.',
        addressingMatrix: [
          'Site Archetype Breakdown (50 EU Sites / ~1,100 Switches): 2 Large HQs (~450 sw), 12 Regional Hubs (~330 sw), 10 Manufacturing/OT (~260 sw incl. IE-3400), 26 Small Branches (~60 sw)',
          'Illustrative 5-Year TCO Planning Ratios (Synthetic Assumptions, NOT Vendor Quotes, Device tested: 0): Option A (Full 50-Site SD-Access) = `1.00×` baseline index (higher licensing/appliances on tiny sites, lowest per-port MAC OpEx at scale); Option B (Pure EVPN-VXLAN + Multi-Vendor NAC) = `0.90–1.05×` (potentially lower license lock-in, higher initial automation/engineering build FTE cost); Option C (Pragmatic Hybrid) = `0.88–0.95×` (right-sizes complexity and captures ~85–90% of zero-trust automation ROI without over-engineering 26 tiny sites).',
          'Key Sensitivity Levers: (1) Cisco Advantage vs Essentials subscription renewal uplift at Year 4–5; (2) FTE engineering hours required to build/maintain Ansible/Nornir EVPN pipelines vs GUI-assisted Catalyst Center workflows; (3) Existing Cisco ISE investment already sunk.',
          'Lock-In Exit Guardrail: Store IP plans, VLAN/VN catalogs, SGT definitions, and naming conventions in vendor-neutral Git/NetBox (Source of Truth) and keep WAN/DC boundaries strictly standards-based BGP VRF-lite.'
        ],
        lldChecklist: [
          'Run a paid/time-boxed 60-day Stage-Gate PoC comparing 1 SD-Access pilot site against 1 EVPN-VXLAN reference rack using exact internal ops engineers (measure troubleshooting speed + automation effort!).',
          'Obtain formal 5-year TCO quotes from at least two vendors including Year-4/5 subscription renewal caps (`<= X%` contractual price-lock clause).',
          'Audit current team certifications and attrition risk: budget dedicated hands-on lab training before committing to any overlay architecture.',
          'Document exact NIS2 / ISO 27001 audit evidence outputs (who talked to what VN/SGT, automated drift alerts) for CISO sign-off.',
          'Define strict Year-1 Stage-Gate Go/No-Go criteria before releasing Wave 2–4 CapEx tranches.'
        ],
        asciiTopology:
          '# (Simulated evidence — 50-Site Pragmatic Hybrid Portfolio Strategy, Device tested: 0)\n' +
          '  [2 Large HQs + 12 Regional Hubs]   [10 Plant/OT Sites]       [26 Small Sales Branches]\n' +
          '   SD-Access + Fabric Wireless       SD-Access + IE-3400        Simple Routed-Access / SD-WAN\n' +
          '   (Central ISE + TrustSec SGT)      (Safety PLCs Isolated)     (Minimal Licensing / Low Ops)\n' +
          '                 \\                           |                           /\n' +
          '                  +-------------- [Open BGP / IP Transit / SD-WAN] -----+\n' +
          '                                             |\n' +
          '                              [Vendor-Neutral NetBox / Git SoT]\n' +
          '                              [Multi-Vendor DC / NGFW / Cloud]',
        riskRegister: [
          { id: 'R1', risk: 'Year-4/5 software subscription renewal increases erode original business case', likelihood: 'High', impact: 'High', mitigation: 'Negotiate explicit multi-year price-lock renewal caps up front during RFP before signing hardware PO.' },
          { id: 'R2', risk: 'Small engineering team struggles to troubleshoot both LISP/SD-Access AND routed-access simultaneously', likelihood: 'Medium', impact: 'Medium', mitigation: 'Automate Day-2 standard templates, enforce runbook-driven L1–L3 escalation, and limit branch variant to one ultra-simple golden config.' },
          { id: 'R3', risk: 'Sunk-cost bias pushes SD-Access into tiny 1-switch offices with zero business segmentation need', likelihood: 'Medium', impact: 'Medium', mitigation: 'Enforce quantitative threshold gate (e.g., port count / user density / OT risk score) before approving SD-Access SKU per site.' },
          { id: 'R4', risk: 'Single-vendor automation lock-in complicates future M&A site integration or RFP leverage', likelihood: 'Medium', impact: 'High', mitigation: 'Keep WAN/DC borders open BGP IP Transit and maintain vendor-neutral NetBox/Git documentation of all VN/SGT/IP intent.' },
          { id: 'R5', risk: 'Overly optimistic EVPN-VXLAN DIY build estimate delays security compliance deadlines by 12+ months', likelihood: 'Medium', impact: 'High', mitigation: 'Benchmark real internal automation velocity inside the 60-day Stage-Gate PoC before picking Option B vs Option C.' }
        ],
        executiveSummary:
          'Rather than forcing one expensive overlay onto every building, **Option C (Pragmatic Hybrid)** puts Cisco SD-Access and ISE TrustSec where zero-trust segmentation, seamless wireless mobility, and OT isolation create measurable risk reduction (24 major HQ/Hub/Plant sites), while keeping 26 small branches simple and low-cost. Open BGP IP Transit boundaries and vendor-neutral Git/NetBox documentation protect our negotiating leverage, reduce NIS2/ISO 27001 audit effort, and tie hardware spend to strict Stage-Gate proofs.',
        validationChecklist:
          '# (Simulated evidence — Executive Board Defense Readiness Gate, Device tested: 0)\n' +
          '1. Illustrative TCO Transparency: Confirm CFO deck tags all numbers as planning ratios pending formal binding RFP quotes.\n' +
          '2. 5 Tough Board Q&As Prepared: (Q1) Why not cheapest option? (Q2) What happens if Cisco hikes renewal 25%? (Q3) Can we hire engineers for LISP vs EVPN? (Q4) How fast do we fail back? (Q5) How does this pass NIS2 audits?\n' +
          '3. Stage-Gate Contract Check: Confirm PoC exit clause lets company pivot to Option B/EVPN cleanly if SD-Access fails operational SLA targets.\n' +
          '4. Lock-In Guardrail: Verify NetBox/Git data model exports all subnets, VNs, and SGT policies independently of controller vendor.'
      }
    }
  ];

  const newPanels = [
    // #72: Panel 1 — SD-Access Architecture, Node Roles & Hardware Matrix Defense
    {
      id: 'sda-panel-arch-roles-hw-matrix',
      title: 'Panel 72 (Timed 60m): SD-Access Architecture, Node Roles & Hardware Matrix Defense',
      roleTarget: 'Senior / Principal SD-Access Architect',
      totalDurationMin: 60,
      brief:
        'A 5-round timed technical defense probing SD-Access campus evolution, Control Plane/Border/Edge/Intermediate node role boundaries, redundancy placement, Catalyst 9000 hardware selection, and Fabric-in-a-Box branch fit. (Synthetic interview practice scenarios — NOT real employer questions.)',
      answer:
        'Principal architects separate roles according to failure domain and scale (never defaulting blindly to collocated CP+Border at large scale), justify Catalyst 9300/9400/9500/9600 choices by TCAM/throughput/optics rather than habit, preserve strict plane separation (management vs control vs data), and honestly explain when Fabric-in-a-Box simplifies branches versus introduces blast-radius risk.',
      topics: [
        'sda5c4-arch-node-roles',
        'sda5c4-arch-cp-scale-redundancy',
        'sda5c4-arch-catalyst-hw-matrix',
        'sda5c4-arch-fiab-branch'
      ],
      rounds: [
        {
          round: 1,
          title: 'Campus Evolution & Plane Separation',
          durationMin: 12,
          interviewerChallenge: 'Explain in 90 seconds why a CFO should care about separating Underlay, Overlay Control Plane, and Policy Plane in SD-Access instead of keeping classic STP + VLANs.',
          expectedSignals: [
            'Translates architecture into concrete business outcomes: smaller outage blast radius, faster moves/adds/changes, consistent wired/wireless zero-trust policy.',
            'Clearly distinguishes Catalyst Center/ISE outages (management/auth impact) from data-plane survival (existing flows continue forwarding).'
          ]
        },
        {
          round: 2,
          title: 'Node Role Collocation vs Dedication',
          durationMin: 12,
          interviewerChallenge: 'When do you collocate Control Plane and Border on the same pair of switches versus dedicating separate hardware pairs?',
          expectedSignals: [
            'Weighs campus endpoint scale, BGP/Border churn, memory/TCAM headroom, licensing/chassis cost, and blast radius during ISSU/reloads.',
            'Places dual CP/Border pairs across separate fire zones with independent power/uplinks.'
          ]
        },
        {
          round: 3,
          title: 'Control Plane Redundancy & Failure Simulation',
          durationMin: 12,
          interviewerChallenge: 'Primary Control Plane node drops off the network abruptly during peak Monday traffic. Trace what breaks, what keeps working, and what your monitoring catches first.',
          expectedSignals: [
            'Explains dual-registration of EIDs to both CP nodes, cached forwarding entries keeping active flows alive, and rapid failover for new LISP lookups to CP-2.',
            'Checks `show lisp ...`, BFD/IS-IS neighbor alarms, and avoids panicking into rebooting CP-2.'
          ]
        },
        {
          round: 4,
          title: 'Catalyst 9000 Hardware Selection & Scale Traps',
          durationMin: 12,
          interviewerChallenge: 'A project manager orders the cheapest C9200 switches for Fabric Edge and C9300-24P for high-scale Border/CP to save 30% CapEx. Push back with exact technical risks.',
          expectedSignals: [
            'Flags C9200 SD-Access scale/feature limitations (e.g., restricted VN/SGT/LISP/VXLAN/MACsec scale compared to C9300/C9300X/C9400).',
            'Flags C9300 Border/CP TCAM/route/bandwidth ceilings and checks verified Cisco Hardware Matrix + datasheet scale headroom.'
          ]
        },
        {
          round: 5,
          title: 'Fabric-in-a-Box (FIAB) Branch Defense',
          durationMin: 12,
          interviewerChallenge: 'Defend deploying Fabric-in-a-Box on a 250-user branch versus a traditional routed switch + APs. What is the single biggest risk of FIAB?',
          expectedSignals: [
            'Highlights consolidated Edge+CP+Border+embedded WLC simplicity and consistent SGT policy.',
            'Calls out single-chassis/stack-reload blast radius (control plane, data plane, border, and wireless drop together!) plus SWIM/compatibility matrix lockstep.'
          ]
        }
      ]
    },

    // #73: Panel 2 — IS-IS Underlay, LAN Automation & MTU 9100 Design Panel
    {
      id: 'sda-panel-isis-underlay-lanauto-mtu',
      title: 'Panel 73 (Timed 60m): IS-IS Underlay, LAN Automation & MTU 9100 Design Panel',
      roleTarget: 'Senior Campus Underlay & Routing Engineer',
      totalDurationMin: 60,
      brief:
        'A 5-round timed technical review focused strictly on SD-Access underlay engineering: IS-IS Level-2 design, Loopback0 RLOC hygiene, LAN Automation (PnP) tradeoffs vs manual CLI bootstrap, MTU 9100 encapsulation sizing, and BFD tuning. (Synthetic interview practice scenarios — NOT real employer questions.)',
      answer:
        'Strong underlay engineers keep routing brutally simple and deterministic: L3 point-to-point IS-IS Level-2 links, clean `/32` Loopback0 RLOCs, `MTU 9100` verified end-to-end with DF-bit jumbo pings *before* adding overlay load, conservative BFD timers matched to platform CPU/ISSU behavior, and sober judgment on when Catalyst Center LAN Automation accelerates greenfield rollouts versus complicates brownfield sites.',
      topics: [
        'sda5c4-underlay-isis-fundamentals',
        'sda5c4-underlay-lan-automation',
        'sda5c4-underlay-mtu-9100',
        'sda5c4-underlay-bfd-tuning'
      ],
      rounds: [
        {
          round: 1,
          title: 'Why IS-IS Level-2 Over OSPF/EIGRP in SD-Access',
          durationMin: 12,
          interviewerChallenge: 'An OSPF veteran asks why Cisco defaults SD-Access underlays to IS-IS instead of OSPF. Give a crisp, honest technical answer.',
          expectedSignals: [
            'Covers TLV extensibility, Layer-2 transport (no IP dependency for neighbor formation), flat single-area L2 scaling, clean separation from customer IP/BGP routing, and Catalyst Center native automation.',
            'Acknowledges OSPF/EIGRP manual underlays remain technically viable where policy mandates.'
          ]
        },
        {
          round: 2,
          title: 'LAN Automation (PnP) vs Manual Bootstrap',
          durationMin: 12,
          interviewerChallenge: 'Walk through how LAN Automation discovers and configures a brand-new access switch — then give two real-world scenarios where you choose Manual Underlay instead.',
          expectedSignals: [
            'Traces PnP DHCP discovery from Seed device, temporary L2/VLAN pool, automatic `/30`/`/31` P2P + Loopback0 + IS-IS push, and clean stop/lockdown.',
            'Chooses manual CLI for complex brownfield L3 routing, custom third-party intermediate gear, strict change-control IPAM rules, or unsupported topologies.'
          ]
        },
        {
          round: 3,
          title: 'Silent MTU Blackhole Investigation',
          durationMin: 12,
          interviewerChallenge: 'Small ICMP pings and DNS succeed across your new fabric, yet HTTPS uploads and SMB file transfers hang identically on one building wing. Diagnose the root cause in 60 seconds.',
          expectedSignals: [
            'Immediately suspects inner/outer VXLAN-GPO + optional MACsec MTU overhead exceeding a single misconfigured 1500 B intermediate link.',
            'Runs `ping <target-rloc> size 8972 df-bit` hop-by-hop (`show interfaces mtu`, `system mtu 9100`) and flags reload dependency on platforms requiring it.'
          ]
        },
        {
          round: 4,
          title: 'BFD Timer Tuning & False-Positive Flaps',
          durationMin: 12,
          interviewerChallenge: 'An engineer configures aggressive `BFD 50 ms × 3` on every campus link including low-end stacks. Predict what breaks during heavy CPU load or switchover.',
          expectedSignals: [
            'Explains micro-burst / control-plane CPU starvation / SSO switchover false-positive adjacency drops cascading across fabric.',
            'Recommends matching timers to hardware offload capability and testing SSO/ISSU failover explicitly before freezing timers.'
          ]
        },
        {
          round: 5,
          title: 'Loopback0 RLOC Hygiene & Security Hardening',
          durationMin: 12,
          interviewerChallenge: 'What happens if a colleague summarizes Loopback0 `/32` addresses across intermediate nodes? Explain the impact on VXLAN/LISP.',
          expectedSignals: [
            'Summarization hides exact destination RLOC reachability/failure, breaks optimal ECMP/RLOC-probing behavior, and can blackhole traffic if one Edge drops behind an aggregate.',
            'Enforces `/32` Loopback0 preservation, `passive-interface default`, IS-IS auth, and CoPP baselines.'
          ]
        }
      ]
    },

    // #74: Panel 3 — LISP Pub/Sub, Host Mobility & Anycast Gateway Deep Dive
    {
      id: 'sda-panel-lisp-pubsub-mobility-anycast',
      title: 'Panel 74 (Timed 60m): LISP Pub/Sub, Host Mobility & Anycast Gateway Deep Dive',
      roleTarget: 'Principal SD-Access Overlay Engineer',
      totalDurationMin: 60,
      brief:
        'A 5-round timed deep dive into the SD-Access overlay control plane: LISP Pub/Sub vs Classic pull-based Map-Request, EID/RLOC registration & mobility, Anycast Gateway mechanics, and default-route / negative Map-Reply edge cases. (Synthetic interview practice scenarios — NOT real employer questions.)',
      answer:
        'Overlay masters trace packet lookups step-by-step from Edge map-cache to Control Plane database to Border registration: explaining why Pub/Sub eliminates flooding/polling latency and scale bottlenecks, how identical Anycast virtual MACs support seamless host moves, why silent hosts risk stale/missing EIDs, and how negative Map-Replies route unknown external prefixes safely to the Border.',
      topics: [
        'sda5c4-lisp-pubsub-vs-classic',
        'sda5c4-lisp-host-mobility-roaming',
        'sda5c4-lisp-anycast-gateway',
        'sda5c4-lisp-default-route-negative-reply'
      ],
      rounds: [
        {
          round: 1,
          title: 'LISP Pub/Sub vs Classic Pull Mode',
          durationMin: 12,
          interviewerChallenge: 'Compare Classic LISP (Map-Request / Map-Reply / SMR) against LISP Pub/Sub. Exactly what operational pain does Pub/Sub fix during a mass wireless roam?',
          expectedSignals: [
            'Contrasts reactive polling + Solicit-Map-Request (SMR) storms with proactive BGP-like publish/subscribe state pushed from Control Plane directly to subscribed Edges/Borders.',
            'Notes faster convergence, lower CP CPU spikes, and cleaner Border default-route/prefix updates.'
          ]
        },
        {
          round: 2,
          title: 'Host Onboarding & Cross-Building Mobility',
          durationMin: 12,
          interviewerChallenge: 'A laptop disconnects from Edge-1 (Bldg A) and reconnects to Edge-2 (Bldg B) inside the same IP pool. Trace every LISP control-plane step until remote traffic hits Edge-2.',
          expectedSignals: [
            'Covers SISF/ARP/DHCP detection on Edge-2 → EID Map-Register to CP → CP detecting RLOC move / updating Pub/Sub subscribers + revoking stale Edge-1 entry → remote Edges updating map-cache immediately.'
          ]
        },
        {
          round: 3,
          title: 'Anycast Gateway & Shared Virtual MAC',
          durationMin: 12,
          interviewerChallenge: 'How can 200 different Fabric Edge switches all share `10.20.0.1/22` without causing duplicate-IP conflicts or ARP storms?',
          expectedSignals: [
            'Explains local-only distributed Anycast SVI termination with identical virtual MAC across all Edges carrying the pool — never bridged as conflicting L3 interfaces across the routed underlay.',
            'Traces local default-gateway ARP replies staying strictly on the Edge switch itself.'
          ]
        },
        {
          round: 4,
          title: 'Default Route & Negative Map-Reply Forwarding',
          durationMin: 12,
          interviewerChallenge: 'An endpoint in `CORP_VN` sends traffic to `203.0.113.50` (external internet). The destination is NOT in any Fabric Edge map-cache. Explain how packets reach the Border without installing the entire Internet table on access switches.',
          expectedSignals: [
            'Distinguishes `0.0.0.0/0` Border/extranet registration, Negative Map-Reply (`Natively-Forward` / `Send-Map-Request` / `Forward-to-PETR/PxTR` / Border RLOC route), and default-route publication in Pub/Sub.',
            'Mentions verifying `show lisp instance-id <iid> ipv4 map-cache`.'
          ]
        },
        {
          round: 5,
          title: 'Silent Host & Asymmetric LISP Troubleshooting',
          durationMin: 12,
          interviewerChallenge: 'A static-IP badge reader stops answering pings 4 hours after rebooting, yet starts replying the instant someone triggers a local port bounce. Explain why and how you verify it.',
          expectedSignals: [
            'Connects silence (no TX ARP/DHCP/data) to SISF/LISP EID cache aging/expiration.',
            'Checks `show lisp ... server`, `show device-tracking database`, and recommends safe probing/static considerations without breaking security.'
          ]
        }
      ]
    },

    // #75: Panel 4 — VXLAN-GPO, TCAM, QoS & MACsec Data Plane Panel
    {
      id: 'sda-panel-vxlan-gpo-tcam-qos-macsec',
      title: 'Panel 75 (Timed 60m): VXLAN-GPO, TCAM, QoS & MACsec Data Plane Panel',
      roleTarget: 'Senior Campus Data-Plane & Security Hardware Engineer',
      totalDurationMin: 60,
      brief:
        'A 5-round timed technical probe covering the SD-Access hardware data plane: VXLAN-GPO (Group Policy Option) header anatomy, inner-to-outer QoS DSCP preservation, combined VXLAN + 802.1AE MACsec MTU/ASIC pipeline, ECMP entropy hashing, and Catalyst 9000 TCAM scale exhaustion. (Synthetic interview practice scenarios — NOT real employer questions.)',
      answer:
        'Data-plane specialists think in bits, bytes, and ASIC pipelines: locating the 24-bit VNID/IID and 16-bit SGT cleanly inside VXLAN-GPO, explaining how outer UDP source-port entropy spreads traffic evenly over ECMP links, verifying QoS copy/remark behavior at encap/decap boundaries, stacking MACsec encryption cleanly over underlay links, and preventing silent TCAM exhaustion drops on Fabric Edges.',
      topics: [
        'sda5c4-vxlan-gpo-packet-format',
        'sda5c4-vxlan-qos-preservation',
        'sda5c4-vxlan-macsec-8021ae-combined',
        'sda5c4-policy-tcam-scale-c9k'
      ],
      rounds: [
        {
          round: 1,
          title: 'VXLAN-GPO Header Anatomy',
          durationMin: 12,
          interviewerChallenge: 'Draw/describe the SD-Access VXLAN-GPO header fields from outer Ethernet to inner payload. Where do the VN and SGT actually live?',
          expectedSignals: [
            'Names Outer Eth → Outer IPv4/v6 → Outer UDP (dst `4789`, hashed src port for ECMP entropy!) → VXLAN-GPO flags (`G-bit` + `D-bit`) + **16-bit Group Policy ID (SGT)** + **24-bit VNID/IID** → Inner Eth/IP payload.',
            'Notes Wireshark decode awareness (standard RFC 7348 vs GBP/GPO extension).'
          ]
        },
        {
          round: 2,
          title: 'QoS Preservation Across Encap & Decap',
          durationMin: 12,
          interviewerChallenge: 'Voice packets marked EF (`DSCP 46`) inside a Fabric Edge experience jitter across a congested intermediate link. What outer-header DSCP mapping mistake causes this?',
          expectedSignals: [
            'Explains Uniform vs Pipe/Short-Pipe DSCP copying at VXLAN encap/decap; if outer IP ToS/DSCP drops to `0` (`BE`) or intermediate link lacks matching `EF` priority queue, voice starves behind bulk traffic.',
            'Checks `show policy-map interface` drops across intermediate hops.'
          ]
        },
        {
          round: 3,
          title: 'VXLAN-GPO + 802.1AE MACsec Interaction',
          durationMin: 12,
          interviewerChallenge: 'InfoSec mandates hop-by-hop MACsec encryption on all underlay fibers carrying VXLAN-GPO. Does MACsec break ECMP hashing or SGT transport? What overhead must you add?',
          expectedSignals: [
            'Confirms MACsec encrypts L2 link-by-link between adjacent nodes (switch decrypts before forwarding lookup!), so intermediate ECMP hashing on inner VXLAN UDP src-port + SGT enforcement both remain fully functional.',
            'Adds ~32–40 B MACsec framing overhead per link (trivial under MTU 9100, fatal on 1500 B links!) and verifies hardware AES-GCM crypto license/support.'
          ]
        },
        {
          round: 4,
          title: 'Catalyst 9000 TCAM Exhaustion Triage',
          durationMin: 12,
          interviewerChallenge: 'After adding 180 new SGACL cells in ISE, half a C9300 Fabric Edge closet starts software-switching or silently failing new policy installs. Where do you verify TCAM pressure immediately?',
          expectedSignals: [
            'Runs `show platform hardware fed switch active fwd-asic resource tcam utilization` (exact ASIC/slice check) and checks `show cts role-based counters` / syslog errors.',
            'Explains consolidating micro SGACLs into VN macro-boundaries and tracking TCAM capacity >= 30–40% headroom before major matrix pushes.'
          ]
        },
        {
          round: 5,
          title: 'Data-Plane Drop Counter Method',
          durationMin: 12,
          interviewerChallenge: 'Control plane (`LISP`, `IS-IS`, `ARP`) looks completely green, yet traffic between two specific hosts disappears. List the exact 3 hardware counter layers you check.',
          expectedSignals: [
            'Checks (1) Edge FED/ASIC punt/drop counters (SGACL deny, unknown SGT, MTU/fragment), (2) Intermediate link CRC/QoS/tail-drop counters, and (3) Remote Border/Edge decap counters — isolating exact failing hop before changing config.'
          ]
        }
      ]
    },

    // #76: Panel 5 — TrustSec, VN/SGT Policy Matrix & ISE pxGrid Integration
    {
      id: 'sda-panel-trustsec-vn-sgt-pxgrid',
      title: 'Panel 76 (Timed 60m): TrustSec, VN/SGT Policy Matrix & ISE pxGrid Integration',
      roleTarget: 'Principal Zero-Trust / TrustSec & ISE Architect',
      totalDurationMin: 60,
      brief:
        'A 5-round timed technical simulation examining TrustSec policy architecture: ISE pxGrid synchronization & HA failover, VN macro vs SGT micro boundary design, egress SGACL & Unknown SGT (`0`) behavior, binding precedence (inline vs SXP vs static), and troubleshooting stale SGT sync outages. (Synthetic interview practice scenarios — NOT real employer questions.)',
      answer:
        'Zero-trust architects design *coarse first, granular second* (VNs isolate broad domains cleanly; SGTs restrict lateral movement inside VNs), deploy egress enforcement consciously so SGACLs hit at destination switches, handle `Unknown (0)` and `Unverified` tags safely without breaking production, and keep pxGrid HA monitoring sharp so stale bindings never become silent outages.',
      topics: [
        'sda5c4-policy-ise-pxgrid-sync',
        'sda5c4-policy-vn-macro-sgt-micro',
        'sda5c4-policy-egress-sgacl-unknown-sgt',
        'sda5c4-policy-tshoot-stale-sgt-sync'
      ],
      rounds: [
        {
          round: 1,
          title: 'VN Macro vs SGT Micro Design Hygiene',
          durationMin: 12,
          interviewerChallenge: 'A team proposes putting ALL devices (Corporate, IoT, Guest, OT, VoIP) into ONE single VN and separating everything using 90 SGTs. Critique this design.',
          expectedSignals: [
            'Points out huge blast radius, flat routing table/IP-pool sprawl, massive N×N SGACL TCAM explosion, and loss of clean VRF firewalling at Border.',
            'Advocates VNs for true compliance/trust boundaries (macro) + concise SGTs for intra-VN lateral least privilege (micro).'
          ]
        },
        {
          round: 2,
          title: 'ISE pxGrid Architecture & Outage Survivability',
          durationMin: 12,
          interviewerChallenge: 'Explain what flows over ISE pxGrid vs RADIUS vs SXP. If both ISE Admin/pxGrid nodes go unreachable for 20 minutes, what happens to active campus users?',
          expectedSignals: [
            'Separates RADIUS (802.1X/MAB auth + CoA), pxGrid (pub/sub context sharing to Catalyst Center/NGFW/ACI), and SXP (control-plane IP-SGT fallback where inline CMD/VXLAN-GPO is unsupported).',
            'Confirms existing cached SGTs & SGACLs continue forwarding in switch ASICs during transient pxGrid loss, while policy edits/new context sharing pause.'
          ]
        },
        {
          round: 3,
          title: 'Egress SGACL Enforcement & Unknown SGT (0)',
          durationMin: 12,
          interviewerChallenge: 'Why does Cisco TrustSec enforce SGACLs at the **egress** Edge switch by default? What happens when a packet arrives from an external DC server tagged as `Unknown (0)`?',
          expectedSignals: [
            'Explains egress enforcement knows *both* source SGT (from VXLAN-GPO/CMD header) AND destination SGT (local host binding) cleanly without wasting ingress TCAM.',
            'Flags `Unknown (0)` risk: if `Any/Unknown -> Critical_App` flips to Deny before all DC/WAN prefixes carry IP-SGT mappings, legacy servers break immediately!'
          ]
        },
        {
          round: 4,
          title: 'IP-to-SGT Binding Conflicts & Precedence',
          durationMin: 12,
          interviewerChallenge: 'A printer IP receives SGT `5` via static mapping on Border, SGT `20` via SXP, and SGT `14` via live 802.1X/MAB RADIUS session. Which tag wins and why?',
          expectedSignals: [
            'Walks through TrustSec IP-SGT source precedence hierarchy (local dynamic/auth binding vs static/CLI vs SXP/cached mappings — referencing platform `show cts role-based sgt-map` verification rather than guessing).',
            'Warns against overlapping manual static overrides hiding dynamic ISE drift.'
          ]
        },
        {
          round: 5,
          title: 'Troubleshooting Stale SGT Sync After Policy Change',
          durationMin: 12,
          interviewerChallenge: 'SecOps changed `Contractors -> Finance_App` from Permit to Deny in ISE 15 minutes ago, yet contractors still reach the app. Walk through your exact 4-step verification.',
          expectedSignals: [
            'Checks (1) ISE matrix **Deploy** executed (not merely Saved!), (2) Environment Data / CoA push logs to egress Edge switch, (3) `show cts role-based permissions` / SGACL download on exact destination Edge, and (4) `show cts role-based counters` + flow symmetry confirming whether traffic even traverses the enforced Edge.'
          ]
        }
      ]
    },

    // #77: Panel 6 — Border, Fusion Firewall, Shared Services & Multi-Site Transit
    {
      id: 'sda-panel-border-fusion-multisite-transit',
      title: 'Panel 77 (Timed 60m): Border, Fusion Firewall, Shared Services & Multi-Site Transit',
      roleTarget: 'Principal Campus-to-WAN / Security Integration Architect',
      totalDurationMin: 60,
      brief:
        'A 5-round timed technical review focusing on the edge of the SD-Access fabric: External/Internal/Anywhere Border handoffs, Fusion Router vs Fusion Firewall decisions, Shared Services VRF leaking without transitive holes, dual-Border ECMP asymmetry drops, and SD-Access Transit vs IP Transit selection. (Synthetic interview practice scenarios — NOT real employer questions.)',
      answer:
        'Edge architects obsess over symmetry, containment, and clean ownership boundaries: choosing the right Border type per traffic intent, keeping stateful Fusion Firewalls symmetric across dual Borders, preventing Shared Services from becoming an accidental bridge between VNs, summarizing cleanly into BGP, and picking SD-Access Transit vs IP Transit strictly on carrier MTU, firewall inspection mandates, and team operations reality.',
      topics: [
        'sda5c4-border-handoff-auto-vs-manual',
        'sda5c4-border-fusion-router-vs-firewall',
        'sda5c4-border-shared-services-vrf-leaking',
        'sda5c4-border-multisite-ip-vs-sda-transit'
      ],
      rounds: [
        {
          round: 1,
          title: 'Internal vs External vs Anywhere Border',
          durationMin: 12,
          interviewerChallenge: 'Explain cleanly when you configure an External Border versus an Internal Border versus an Anywhere Border, and the #1 misconfiguration trap engineers make with External Borders.',
          expectedSignals: [
            'Maps Internal Border (known corporate routes learned via BGP), External Border (unknown prefixes / `0.0.0.0/0` default exit), and Anywhere Border (combined).',
            'Flags trap: advertising unwanted specific or default routes symmetrically/asymmetrically causing blackholes or hairpinning across borders.'
          ]
        },
        {
          round: 2,
          title: 'Fusion Router vs Fusion Firewall',
          durationMin: 12,
          interviewerChallenge: 'When is a Fusion L3 Switch/Router (VRF-lite route leaking) acceptable versus mandating a stateful Fusion NGFW between VNs?',
          expectedSignals: [
            'Uses Fusion Router when ultra-low-latency inter-VN routing needs only stateless ACLs/TrustSec SGT checks; mandates Fusion NGFW when deep L7 inspection, IPS, TLS inspection, or strict regulatory (PCI/NIS2/OT-IT) zone boundaries apply.'
          ]
        },
        {
          round: 3,
          title: 'Dual-Border Asymmetry & Stateful FW Drops',
          durationMin: 12,
          interviewerChallenge: 'Half of all HTTPS sessions from Campus to DC hang after TCP SYN-ACK whenever both Border-1 and Border-2 are active. Diagnose the asymmetry fast and fix it permanently.',
          expectedSignals: [
            'Spots classic asymmetric path: SYN exits Border-1 → FW-A, SYN-ACK returns Border-2 → FW-B (or bypasses FW-A) causing stateful TCP drop.',
            'Fixes via Active/Standby VIP handoff OR deterministic BGP `LOCAL_PREF`/`MED`/`AS_PATH` alignment guaranteeing identical forward and return active Border.'
          ]
        },
        {
          round: 4,
          title: 'Shared Services Without Transitive Inter-VN Leaks',
          durationMin: 12,
          interviewerChallenge: 'Both `GUEST_VN` and `CORP_VN` need DNS/DHCP inside `SHARED_SVC`. How do you leak `SHARED_SVC` safely without letting `GUEST_VN` reach `CORP_VN` via the shared VRF?',
          expectedSignals: [
            'Uses strict route-target/prefix-list controls (only exact `/32` Shared Services VIPs leaked, never `CORP` aggregates into `GUEST`) + explicit NGFW/SGACL port limits (`UDP/53`, `UDP/67-68`).',
            'Verifies negative test explicitly (`GUEST -> CORP` fails).'
          ]
        },
        {
          round: 5,
          title: 'SD-Access Transit vs IP Transit Call',
          durationMin: 12,
          interviewerChallenge: 'Your EU MPLS carrier guarantees only `1500 B` MTU on backup circuits, and the CISO requires Palo Alto inspection between France and Poland. Which multi-site transit do you pick?',
          expectedSignals: [
            'Decisively picks **IP Transit** (rejects SD-Access Transit cleanly!) citing both 1500 B encapsulation fragmentation/blackhole risk AND inline third-party NGFW inspection mandate.',
            'Adds identity continuity plan (pxGrid/DAG/SXP where helpful) to keep segmentation strong.'
          ]
        }
      ]
    },

    // #78: Panel 8 — P1 Outage Command, Brownfield Migration & B1–B2 Executive Storytelling
    {
      id: 'sda-panel-p1-outage-brownfield-exec',
      title: 'Panel 78 (Timed 60m): P1 Outage Command, Brownfield Migration & B1–B2 Executive Storytelling',
      roleTarget: 'Principal Network Engineer / Technical Lead',
      totalDurationMin: 60,
      brief:
        'A 5-round timed leadership and operations panel testing calm P1 incident command & deterministic rollback, brownfield coexistence without halting production, translating LISP/VXLAN/SGT into crisp B1–B2 executive English, and knowing honestly when NOT to deploy SD-Access. (Synthetic interview practice scenarios — NOT real employer questions.)',
      answer:
        'Principal engineers stay calm under P1 heat: establishing blast radius and service restoration (rollback) *before* deep root-cause forensics, fencing brownfield migrations with short rollback clocks, explaining complex overlays in plain English tied to business uptime and audit compliance, and protecting the enterprise from unnecessary vendor hype.',
      topics: [
        'sda5c4-ops-p1-outage-rollback-postmortem',
        'sda5c4-wlind-brownfield-coexistence',
        'sda5c4-ops-exec-storytelling-lisp-vxlan-sgt',
        'sda5c4-ops-interview-when-not-sda'
      ],
      rounds: [
        {
          round: 1,
          title: 'P1 Outage Command & Rollback Discipline',
          durationMin: 12,
          interviewerChallenge: 'Ten minutes after a Border BGP change window, 2,000 HQ users lose ERP access. The VP joins the bridge asking for ETA. What are your exact first 3 actions?',
          expectedSignals: [
            '1. Assign IC/Comms roles and declare blast radius immediately; 2. Execute tested **rollback** immediately to restore service rather than debugging live; 3. Verify KPI recovery, freeze related changes, and save logs/snapshots for blameless postmortem.'
          ]
        },
        {
          round: 2,
          title: 'Brownfield Coexistence Without Outage',
          durationMin: 12,
          interviewerChallenge: 'You have to migrate 14 legacy Catalyst 3850 closets to SD-Access over 4 weekends while keeping legacy VLANs talking to the new fabric. Name the 3 biggest coexistence traps.',
          expectedSignals: [
            'Flags (1) Dual active default gateways (HSRP vs Anycast GW collision), (2) STP root/BPDU leak across temp L2 bridges, and (3) Silent/static-IP devices failing aggressive 802.1X or LISP ARP tracking.'
          ]
        },
        {
          round: 3,
          title: 'B1–B2 Executive Storytelling (No Jargon!)',
          durationMin: 12,
          interviewerChallenge: 'Explain LISP, VXLAN-GPO, and SGT to a non-technical CFO and CISO in under 90 seconds using simple, calm B1–B2 English.',
          expectedSignals: [
            'Uses crisp plain-language analogy (e.g., LISP = smart directory showing where every device sits; VXLAN-GPO = sealed digital envelope carrying user/device group tags safely; SGT = reusable badge keeping security rules automatic anywhere in the building).',
            'Links directly to lower outage risk, faster office moves, and easier security audits.'
          ]
        },
        {
          round: 4,
          title: 'Honest Pushback: When NOT to Deploy SD-Access',
          durationMin: 12,
          interviewerChallenge: 'Name 4 real situations where you would openly advise leadership *against* buying SD-Access — even though you are a Cisco SD-Access specialist.',
          expectedSignals: [
            'Gives candid signals: multi-vendor switching mandate, tiny 1–2 switch branches with low east-west risk, small ops team unable to run Catalyst Center/ISE HA, strict 1500 B WAN limiting Transit, or budget rejecting recurring Advantage licensing.'
          ]
        },
        {
          round: 5,
          title: 'Blameless Postmortem & Preventive Action',
          durationMin: 12,
          interviewerChallenge: 'After restoring that ERP outage in Round 1, give two concrete automated guardrails you add next week so the same human error can never pass review again.',
          expectedSignals: [
            'Names concrete systemic fixes: pre-change automated BGP prefix-list/diff check in CI/Git, mandatory dual-peer staging simulation, canary Border rollout, and explicit rollback command attached to every Change Ticket.'
          ]
        }
      ]
    }
  ];

  archList.push(...newAssignments);
  panels.push(...newPanels);
})();
