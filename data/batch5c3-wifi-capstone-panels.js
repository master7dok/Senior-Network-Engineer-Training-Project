/**
 * Batch 5C.3 Cisco Enterprise Wireless & RF Engineering Masterclass
 * Enterprise Wireless Architecture Capstones (#25–#30, B12) & Timed Senior/Principal Interview Panels (#64–#71, B11).
 * Strictly synthetic RFC 5737 / RFC 1918 lab documentation data; zero confidential employer info; zero claims of live hardware testing;
 * all example traces/metrics are marked Simulated evidence (Device tested: 0). 100% offline-safe (<script defer>, zero fetch/imports).
 */
(() => {
  'use strict';

  const archList = (window.ARCHITECTURE_ASSIGNMENTS ??= []);
  const panels = (window.INTERVIEW_PANELS ??= []);

  const newAssignments = [
    // #25 (B12 Capstone 1): Automotive Manufacturing Plant Wireless Design
    {
      id: 'arch-wifi-automotive-plant-design',
      title: 'Capstone 25: Greenfield Automotive Manufacturing Plant Wireless Design (High-Bay, Robotics/EMI, AGVs & Scanners)',
      roleFocus: 'Principal Industrial Wireless Architect · RF Physics, Harsh-Environment Mounting, PoE/mGig & OT-IT Segmentation',
      businessDrivers:
        'Design a resilient, zero-single-point-of-failure enterprise wireless network for a greenfield 85,000 m² automotive assembly and stamping plant (fictional synthetic site `DE-PLANT-07`, 12–16 m ceiling height in body/stamping bays, 8–10 m racking aisles in sequencing warehouse, 24x7 three-shift operation) supporting 180 autonomous guided vehicles (AGVs), 650 handheld barcode/RFID scanners, 240 operator tablets, 120 Wi-Fi-enabled torque controllers, and corporate engineering laptops without interfering with hardwired safety PLCs.',
      requirements: [
        'HLD & RF Zone Partitioning: Separate the plant into distinct RF design zones (Stamping/Welding High-Bay with high metallic multipath and impulse EMI, Paint Shop ATEX/hazardous-zone exclusions where wired-only or certified enclosures apply, Sequencing High-Bay Warehouse Aisles, Final Assembly Lines, Quality Inspection Lab, and Attached Engineering Offices). Specify why 2.4 GHz is restricted or minimized while 5 GHz carries deterministic mobile OT clients and 6 GHz (EU LPI 5945–6425 MHz, indoor-only assumptions) serves modern laptops/tablets.',
        'LLD & Antenna/Mounting Engineering: Select industrial/ruggedized APs or NEMA 4/IP67 enclosures for dusty/washdown zones, external directional patch/narrow-beam antennas for 12–16 m ceiling-to-floor coverage (mitigating downward free-space loss and side-wall reflections), vibration-isolated drop mounts clear of overhead crane sweep paths, and explicit azimuth/downtilt tables per zone. Avoid universal RSSI/SNR myths — state target assumptions tied to least-capable client (e.g., legacy 1x1/2x2 handheld scanner sensitivity vs laptop) and plant noise floor.',
        'Capacity Math & Channel Plan: Compute concurrent airtime utilization per cell for mixed AGV telemetry (small frequent UDP packets + control keepalives), scanner bursts, voice/push-to-talk, and tablets using conservative effective data rates (accounting for protocol overhead, contention, spatial streams, and retry margins). Justify 20 MHz channels in 5 GHz (non-DFS vs DFS radar-event blast radius near airports/weather stations) and 40/80 MHz in 6 GHz only where client density and SNR assumptions support it.',
        'Security & Purdue/IEC 62443 Segmentation: Keep Wi-Fi strictly outside safety-interlock E-stop circuits (hardwired fail-safe only). Segment AGVs, torque tools, scanners, corporate users, and contractors onto separate VLANs/VRFs or SGT/role-based policies enforced via firewall conduits (Purdue Level 2/3 boundary), pairing WPA3-Enterprise/EAP-TLS where supported and documented MAC/PSK-with-per-device-policy compensating controls only for legacy scanners unable to run 802.1X.',
        'Failure Domains, PoE/mGig & HA Design: Size access switches for IEEE 802.3bt Class 6/8 (60 W/90 W) or Class 4 budgets with PSU N+1 derating, ambient temperature margins (up to 45–50 °C in plant IDF cabinets), copper cable run limits (100 m max Cat6A for mGig 2.5G/5G), and dual-homed APs / staggered adjacent-AP switch diversity (odd/even APs split across Switch A and Switch B so one closet PSU fault creates coverage softening, never a dead aisle). Design redundant Catalyst 9800 HA SSO pair or AOS 10 gateways in separate fire zones.',
        'BoM Assumptions, Change Plan, Risk Register & Rollback: Provide explicit BoM line-item assumptions (AP counts with 10% spares, external antenna kits, mounting brackets, enclosures, Cat6A drops, IDF fiber/UPS, licensing, survey tools), phased cutover (Pilot Bay -> Line 1 Dry Run -> Full Plant -> Hypercare), 8+ quantified plant risks (welding EMI bursts, crane RF shadowing, rack-restock attenuation changes, DFS false hits, thermal IDF throttling), and deterministic rollback back to prior controller/SSID profiles without halting assembly.',
        'Monitoring, Acceptance SLAs & Executive Summary: Define pre-production active + passive post-installation validation (AP-on-a-Stick before steel fit-out, loaded-rack re-survey with real AGV and scanner hardware), continuous spectrum monitoring/CleanAir/AirMatch alerting, shift-aware KPI acceptance criteria (stated as measurable site targets with assumptions), and a concise 1-page Plant Director executive summary emphasizing production uptime, safety boundary clarity, and total lifecycle cost.'
      ],
      constraints: [
        'Safety Boundary Rule: Never place machine safety E-stops, robot collision interlocks, or SIL-rated control loops over IEEE 802.11 wireless links.',
        'Regulatory & Thermal Limits: Operate strictly within EU ETSI EN 301 893 (5 GHz) and EN 303 687 (6 GHz LPI 23 dBm EIRP max / indoor-only assumptions) rules; verify AP/switch operating temperature specs in non-conditioned plant IDFs.',
        'Evidence Honesty: All throughput calculations, simulated survey plots, and roam traces in the design pack must be labeled Simulated evidence (Device tested: 0) until physical APoS and post-install surveys are completed on site.'
      ],
      deliverables: [
        'Zone-by-Zone HLD & Antenna Elevation Matrix (ceiling heights, antenna gain/beamwidth, mounting clearance, crane/forklift safety offsets).',
        'LLD Package: VLAN/VRF/Purdue mapping, 5 GHz/6 GHz channel plan, RRM/Tx power bounds, PoE/mGig IDF power & thermal worksheet, BoM assumptions table.',
        'ASCII Plant Topology + Risk Register + APoS/Post-Install Acceptance Test Plan & 1-Page Executive Summary.'
      ],
      gradingRubric: [
        { criterion: 'RF Physics, Antenna Selection & Harsh-Environment Engineering', weight: '30%', expectation: 'Correctly matches directional antennas and enclosures to 12–16 m ceilings, metallic multipath, crane clearance, and paint/washdown constraints while explicitly qualifying client-dependent RF assumptions.' },
        { criterion: 'Capacity Math, Channel Planning & Roaming Determinism', weight: '25%', expectation: 'Calculates realistic airtime budgets using effective data rates and retries (no raw PHY speed myths), chooses 20 MHz 5 GHz for OT stability, and accounts for DFS radar risk and AGV roaming speed.' },
        { criterion: 'Security, Purdue Segmentation, PoE/mGig & HA Failure Domains', weight: '25%', expectation: 'Separates safety circuits (wired-only), enforces odd/even AP switch diversity, sizes 802.3at/bt PoE with PSU N+1 and ambient derating, and secures legacy non-802.1X scanners safely.' },
        { criterion: 'BoM Realism, Phased Acceptance, Risk Register & Executive Clarity', weight: '20%', expectation: 'Includes spares, APoS-to-loaded-rack re-survey gates, measurable shift-ready acceptance criteria, quantified EMI/racking risks, deterministic rollback, and business-aligned executive summary.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy a zoned industrial wireless architecture using dual Catalyst 9800-40/80 HA SSO controllers (or dual AOS 10 gateway clusters) across separated fire-zone server rooms (`DC-A` / `DC-B`) with redundant 25G core uplinks and odd/even AP switch diversity across dust-filtered industrial IDFs. Use ceiling-mounted dual-band/tri-band APs in offices, ruggedized IP67 APs with external directional patch antennas (45°–65° beamwidth, tilted to target aisle floor) in 12–16 m high-bay stamping/assembly/sequencing zones, and 20 MHz 5 GHz channels with careful non-DFS prioritization for AGV/scanner SSIDs. Keep safety interlocks strictly wired. Terminate wireless OT VLANs through a redundant industrial firewall enforcing IEC 62443 conduits before reaching MES/WMS servers.',
        addressingMatrix: [
          'Synthetic Site RFC 1918/5737 Ranges (`DE-PLANT-07`): AP Mgmt VLAN 310 (`10.70.10.0/23`), AGV OT VLAN 320 (`10.70.20.0/24`), Scanner OT VLAN 322 (`10.70.22.0/24`), Torque Tools VLAN 324 (`10.70.24.0/24`), Corp Wi-Fi VLAN 330 (`10.70.30.0/22`), Guest/Contractor DMZ VLAN 390 (`198.51.100.0/24` synthetic anchor NAT)',
          'WLC HA SSO Pair: WLC-A/B Mgmt (`10.70.1.11–.12/24`, VIP `10.70.1.10`), Redundancy Port (dedicated 10G L2 fiber, `<2 ms` RTT, out-of-band direct cross-connect preferred)',
          'Airtime Assumption (Illustrative Model, Device tested: 0): 180 AGVs × ~120 kbps avg / 25 packets/s spread across 120 high-bay APs (~1.5 AGV/AP avg, burst up to 6 AGVs/AP during shift handover); at assumed 20 MHz MCS3–MCS5 effective throughput and 35% MAC/retry overhead, control airtime remains comfortably under ~15–20% design target during peak bursts (validate with real packet traces).',
          'PoE & Thermal Budget: Example 48-port mGig switch (24 APs/switch max, alternating odd/even APs across SW-A/SW-B); 24 × 30 W (802.3at) = 720 W load (or 24 × 45 W peak 6 GHz AP = 1,080 W) → select dual 1,100–1,600 W PSUs for N+1 resilience + 20% thermal derating at 45 °C IDF intake.',
          'Rollback Anchor: Pilot Bay retains legacy temporary sled/wired tether for AGVs until 14 consecutive shifts pass zero unplanned Wi-Fi-induced stoppages; config snapshots stored offline before every RRM/RF-tag edit.'
        ],
        lldChecklist: [
          'Confirm crane sweep envelope, welding cell EMI floor (spectrum capture over 24h peak production), and paint-shop ATEX/IECEx certification boundaries before drilling mounts.',
          'Map every AP name deterministically (`DE07-HBA-A01-AP01`), recording ceiling height, antenna SKU, azimuth, downtilt, cable length (<90 m permanent link target for Cat6A), and alternating IDF switch/port (`SW-A` odd / `SW-B` even).',
          'Configure mandatory lowest data rate assumptions only after testing the oldest scanner and AGV radio card (avoid blindly forcing 24 Mbps if legacy devices require 12 Mbps); disable 2.4 GHz on high-bay APs where not required or dedicate isolated scan/beacon profile.',
          'Validate fast roaming (802.11r FT where supported by client drivers; OKC/PMK caching fallback where broken) against real AGV/scanner supplicants — never enable 11r blindly without compatibility testing.',
          'Verify firewall conduit rules (`AGV VLAN -> MES TCP/8443`, `Scanner VLAN -> WMS TCP/443`, deny east-west client-to-client via peer blocking/P2P drop) and DHCP relay failover.',
          'Document BoM spares: 10% AP cold spares, 5% antenna/bracket kits, 1 spare WLC chassis or active/standby support SLA, 1 spare IDF PSU per switch class.'
        ],
        asciiTopology:
          '# (Simulated evidence — Logical/Physical Reference HLD, Device tested: 0)\n' +
          '[High-Bay Stamping/Assembly: 12-16m]    [Sequencing Aisles: 8-10m Racks]    [Offices: 3m Ceiling]\n' +
          '  NEMA AP + 50deg Patch (Odd -> SW-A)     NEMA AP + Narrow Patch (Aisle)       6 GHz Tri-Band LPI AP\n' +
          '  NEMA AP + 50deg Patch (Even-> SW-B)     Alternating Odd/Even APs             PoE+ / 802.3bt mGig\n' +
          '           |            |                        |            |                      |\n' +
          '   +-------+------------+------------------------+------------+----------------------+\n' +
          '   v (Cat6A <=90m perm link)                     v (Odd/Even Dual-Switch Diversity)\n' +
          '[Plant IDF-01..N: SW-A / SW-B (N+1 PSU, UPS, 45C Spec)] ===(2x25G SMF LACP)===> [Dual Core SVL/VSX]\n' +
          '                                                                                   |        |\n' +
          '          +------------------------------------------------------------------------+        |\n' +
          '          v                                                                                 v\n' +
          '[DC-A: WLC-Primary (C9800)] <=== 10G RP (Fire-Zone Separated) ===> [DC-B: WLC-Standby]   [OT Firewall]\n' +
          '          |                                                                                 |\n' +
          '          +---> [ISE/ClearPass AAA + SNMP/MDT/Assurance]                 [Purdue L3: MES / WMS / Telemetry]',
        riskRegister: [
          { id: 'R1', risk: 'Impulse RF EMI from robotic spot-welding degrades 5 GHz SNR briefly during cycle peaks', likelihood: 'Medium', impact: 'High', mitigation: 'Perform peak-shift spectrum analysis; shield AP conduits; use directional antennas angled away from weld arcs; enforce application-layer retry tolerances on non-safety telemetry.' },
          { id: 'R2', risk: 'Overhead gantry cranes or stacked steel racks create dynamic RF shadowing and coverage holes', likelihood: 'High', impact: 'High', mitigation: 'Mount APs on truss sides clear of crane bridge line-of-sight or adjust density for overlapping coverage from two distinct AP directions; re-survey after full racking load.' },
          { id: 'R3', risk: 'DFS radar hits in EU U-NII-2/2e force simultaneous channel evacuations interrupting AGVs', likelihood: 'Medium', impact: 'High', mitigation: 'Check proximity to airports/weather radars; reserve non-DFS 5 GHz channels (36–48) for highest-criticality AGV zones where density allows, or stagger DFS channel pools with CleanAir/radar history.' },
          { id: 'R4', risk: 'Legacy scanner/AGV supplicant firmware crashes or fails to roam with 802.11r/WPA3 enabled', likelihood: 'High', impact: 'Medium', mitigation: 'Run pre-cutover client compatibility matrix lab with exact production OS/driver builds; separate legacy SSID with WPA2-Enterprise or scopedPSK fallback if hardware refresh lags.' },
          { id: 'R5', risk: 'IDF enclosure overheating (>50 °C) triggers switch PoE throttling and AP brownouts', likelihood: 'Medium', impact: 'High', mitigation: 'Specify industrial/extended-temp switches or filtered forced-air cooling with dual-temp monitoring alerts (warn 40 °C, critical 48 °C) and UPS runtime validation.' }
        ],
        executiveSummary:
          'This design delivers a deterministic, shift-resilient wireless platform across `DE-PLANT-07` without ever compromising machine safety (all E-stop/SIL loops stay hardwired). By separating high-bay industrial RF zones from office Wi-Fi 6E, enforcing odd/even switch and dual-fire-zone controller redundancy, right-sizing PoE/mGig and thermal margins up front, and tying acceptance to loaded-rack validation with real AGVs and scanners, leadership reduces unplanned line-stop risk, establishes clear OT/IT audit boundaries under IEC 62443, and ensures predictable multi-year hardware lifecycle cost.',
        validationChecklist:
          '# (Simulated evidence — Acceptance Gate Checklist, Device tested: 0)\n' +
          '1. Pre-Construction APoS: Validate 20 MHz 5 GHz link budgets with actual scanner + AGV hardware at max height (assumptions documented vs worst-case attenuation).\n' +
          '2. Post-Install Loaded-Rack Survey: Re-walk aisles at >= 80% inventory fill; verify dual-AP overlap and zero crane-sweep collisions.\n' +
          '3. HA Failover Drill: Simulate SW-A loss (confirm alternating APs hold aisle connectivity) and WLC primary reload (confirm SSO state continuity & AGV session retention).\n' +
          '4. 14-Shift Hypercare SLA Target (Site-Agreed): Zero unplanned Wi-Fi-attributed line stops, verified roam stability across shift changes, and signed Purdue conduit pentest.'
      }
    },

    // #26 (B12 Capstone 2): Migrate 2,000 Cisco APs across 50 sites / 10 EU countries to Aruba AOS 10 / Central + ClearPass
    {
      id: 'arch-wifi-cisco-to-aruba-2000ap',
      title: 'Capstone 26: 2,000-AP, 50-Site / 10-EU-Country Migration (Cisco C9800/ISE → HPE Aruba AOS 10, Central & ClearPass)',
      roleFocus: 'Principal Wireless Migration Architect · Multi-Vendor Coexistence, Wave Governance, Zero-Outage Cutover & Rollback',
      businessDrivers:
        'Plan and execute a low-risk brownfield migration replacing 2,000 Cisco Catalyst/Aironet APs managed by central Cisco C9800 HA controllers and ISE across 50 European sites (10 EU countries: offices, regional warehouses, light manufacturing) with HPE Aruba Wi-Fi 6E/7 APs managed via Aruba Central (AOS 10) and Aruba ClearPass Policy Manager (CPPM), honoring EU country regulatory domains, GDPR data residency, local shift windows, and zero prolonged business downtime.',
      requirements: [
        'HLD & Target Architecture Selection: Compare AOS 10 Bridged vs Tunneled (Gateway Cluster) architectures per site archetype (Small Office = Bridged/Microbranch, Large HQ/Warehouse = Tunneled to redundant Aruba 90xx/92xx Gateway clusters where centralized policy/firewalling is required). Map ClearPass cluster topology (Publishers/Subscribers across EU regions), Aruba Central EU instance selection (GDPR residency), and AirMatch/ClientMatch tuning.',
        'Coexistence Strategy & RF Deconfliction: Design floor-by-floor / building-by-building coexistence while Cisco and Aruba APs operate side-by-side during transition (non-overlapping channel assignments between legacy Cisco RRM and Aruba AirMatch, matching or controlled Tx power differentials to prevent sticky-client traps, clear SSID broadcast strategy avoiding identical-SSID mixed-vendor roaming drops unless explicitly validated in a lab).',
        'LLD Feature-Parity & Identity Mapping: Build a deterministic translation matrix mapping Cisco Policy/Site/RF Tags, WLAN Profiles, ACLs, FlexConnect local-switching rules, ISE Authorization Profiles/dACLs/SGTs, and DHCP Option 43/DNS discovery to Aruba Central Groups, AOS 10 Roles/PEF policies, Tunnel/VLAN mappings, and ClearPass Enforcement Profiles. Address CA certificate trust (same Enterprise Sub-CA SANs, avoiding unnecessary endpoint re-enrollment).',
        'Multi-Country EU Regulatory & Capacity Math: Verify 10 EU country codes (all aligned to ETSI baseline yet confirming any local DFS/indoor restrictions, building leases, and power/mounting standards), validate switch PoE/mGig upgrade requirements ahead of AP swap (older 802.3af/at ports vs newer Wi-Fi 6E/7 AP power draws), and size Aruba Central WAN telemetry/HTTPS overhead plus RadSec/RADIUS bandwidth per site.',
        '50-Site Wave Plan, Change Governance & Rollback: Stage migration across Wave 0 (Lab + PoC + 10-client matrix) -> Wave 1 (2 IT Canary Offices) -> Wave 2 (18 Standard Offices) -> Wave 3 (20 Warehouses/Complex Offices) -> Wave 4 (10 Critical Manufacturing Plants). Enforce explicit Go/No-Go gates (`T-14d` PoE/port audit, `T-7d` ClearPass dry-run, `T-0` cutover, `T+7d` soak before Cisco AP removal) and deterministic rollback (`re-enable Cisco switchports / revert DHCP/DNS / roll back SSID VLAN` within agreed RTO, retaining Cisco APs cold-standby on ceiling or boxed for 14 days).',
        'Risk Register, Monitoring & Executive Pitch: Quantify migration risks (mixed-vendor same-SSID roam failures, PoE shortage on legacy closets, ClearPass OCSP/CRL latency, licensing SKU mismatch, unannounced local warehouse scanners), define dual-platform operational monitoring during the 6–9 month coexistence period, specify acceptance criteria per site, and provide an executive summary highlighting cutover predictability, license amortization, and single-pane post-migration TCO.'
      ],
      constraints: [
        'No Unvalidated Same-SSID Mixed-Vendor Roaming: Never broadcast identical SSID names concurrently from Cisco and Aruba APs across overlapping RF cells for mission-critical OT clients unless lab testing proves seamless PMK/key-transition behavior (default: clean cutover zone-by-zone or temporary transition SSID).',
        'Switch Readiness First: Do not ship or hang Aruba APs until IDF switchport PoE budgets, VLAN trunks, mGig speeds, and RADIUS/RadSec firewall rules are audited green.',
        'Rollback Window Protection: Never decommission Cisco C9800 controllers or remove Cisco APs/ISE policies globally until final Wave 4 passes its soak window and finance/asset inventory reconciles all 2,000 serial numbers.'
      ],
      deliverables: [
        'Cisco-to-Aruba Feature-Parity Matrix (`Tags/Profiles/ISE` -> `Central Groups/AOS 10 Roles/ClearPass`).',
        '50-Site Wave Schedule, Coexistence RF Strategy, Pre-Cutover Switch/PoE Readiness Checklist & Cutback Rollback Runbook.',
        'ASCII Transition Coexistence Topology + Risk Register + EU Executive Migration Summary.'
      ],
      gradingRubric: [
        { criterion: 'AOS 10 Architecture, ClearPass Parity & EU Residency Mapping', weight: '25%', expectation: 'Cleanly translates Cisco tags/Flex/ISE rules into AOS 10 Bridged vs Tunneled roles and ClearPass policies while honoring EU Central residency & PKI reuse.' },
        { criterion: 'Coexistence RF Hygiene & Same-SSID Roam Protection', weight: '25%', expectation: 'Prevents Cisco-Aruba co-channel interference and sticky-client/PMK drop traps during transition with explicit cutover boundary rules.' },
        { criterion: '50-Site Wave Math, PoE/mGig Readiness & Rollback Realism', weight: '25%', expectation: 'Sizes PoE upgrades beforehand, sequences low-risk pilots to Tier-1 plants, and keeps deterministic AP/controller rollback intact for 14-day soak.' },
        { criterion: 'Governance, Risk Register, Acceptance & Executive Communication', weight: '25%', expectation: 'Covers 10-country logistics, shift-change comms, legacy scanner surprises, dual-ops telemetry, and honest business-outcome executive summary.' }
      ],
      referenceSolution: {
        hldSummary:
          'Execute a 5-wave, ~32-week migration across 50 EU sites (`2,000` APs) from Cisco C9800/ISE to HPE Aruba Central (EU Cloud region) running AOS 10 with dual ClearPass EU regional clusters (`DE`/`NL` active-active Publishers/Subscribers + local edge Subscribers at top manufacturing plants). Small offices run AOS 10 Bridged mode; large HQs and warehouses with guest/IoT tunneling run AOS 10 Tunneled mode terminating on redundant Aruba 9240/9012 Gateway clusters. Coexistence relies on strict per-building/per-zone swap boundaries, temporary non-overlapping channels between Cisco RRM and Aruba AirMatch, unchanged Enterprise Sub-CA certificates for zero-touch EAP-TLS endpoints, and 14-day Cisco cold-standby rollback retention.',
        addressingMatrix: [
          'Synthetic EU Instance & Auth Plane: Aruba Central EU Cluster (HTTPS 443 outbound from APs/GWs) | ClearPass Regional Nodes (`10.240.10.11–.14/24` synthetic, RadSec TCP/2083 + RADIUS fallback UDP 1812/1813 + CoA 3799)',
          'Coexistence Identity Bridge: Cisco ISE (`10.250.10.10`) & Aruba ClearPass share read-only AD/Entra ID lookups & identical Enterprise Sub-CA root trust chain so Wi-Fi clients keep existing machine/user certs across swap night.',
          'Parity Example: Cisco `WLAN=CORP + PolicyTag=PL-WH + Flex Local` -> Aruba Central `Group=EU-PL-WH + SSID=CORP + Role=corp-employee (Bridged VLAN 120)`',
          'Wave Cadence: W0 Lab/PoC (3 wk) -> W1 Canary 2 Offices (2 wk + 2 wk soak) -> W2 18 Offices (8 wk, ~2–3 sites/wk) -> W3 20 Warehouses (10 wk) -> W4 10 Critical Plants (6 wk + 3 wk soak)',
          'Rollback Anchor (`RTO <= 45 min/floor`): Maintain old Cisco AP switchport configs tagged `DESCRIP-OLD-CISCO` + live C9800 policies; physical drop-back onto existing brackets/patch ports restores pre-change state rapidly if P1 defect hits.'
        ],
        lldChecklist: [
          'Audit every site closet for PoE Class budget (old 802.3af/30 W ports vs Wi-Fi 6E/7 AP Class 6 draw), Cat5e vs Cat6A mGig capability, and uplink VLAN trunks.',
          'Export canonical NetBox/Excel tracker per AP (`old_cisco_mac`, `old_tags`, `new_aruba_serial`, `central_group`, `poe_class`, `vlan_map`, `wave_date`, `signoff_owner`).',
          'Pre-stage Aruba APs in warehouse (claim serials in Aruba Central, apply country code & firmware baseline, pre-label box with exact site/mount ID) to cut overnight swap labor time.',
          'Disable conflicting aggressive Tx power auto-boosting during floor-by-floor coexistence; pin Cisco and Aruba neighbor zones to disjoint channel sets until legacy APs power down.',
          'Verify firewall rules for Aruba Central cloud activation/telemetry (`TCP/443`, `UDP/123` NTP), ClearPass RADIUS/RadSec, and Guest captive portal redirection.',
          'Run automated post-cutover acceptance script / checklist per site: DHCP lease, DNS resolution, EAP-TLS auth <500 ms target, role/ACL enforcement, VOIP/scanner walk test, and CMDB serial swap.'
        ],
        asciiTopology:
          '# (Simulated evidence — Multi-Vendor Transition & Coexistence HLD, Device tested: 0)\n' +
          '                          [HPE Aruba Central (EU SaaS, GDPR Resident)]\n' +
          '                                       ^  HTTPS 443 (Config/AOS 10/Telemetry)\n' +
          '                                       |\n' +
          '  [Site Wave Active: Cutover Floor]    |     [Site Coexistence: Legacy Floor]\n' +
          '  Aruba AP-6xx/7xx (AOS 10)            |     Cisco Catalyst AP (CAPWAP)\n' +
          '  Channels: Non-Overlap Set A          |     Channels: Non-Overlap Set B\n' +
          '     |              \\                  |            |\n' +
          '     | (Bridged)     \\ (Tunneled)      |            | (FlexConnect / Central)\n' +
          '     v                v                |            v\n' +
          '  [Local Switch] -> [Aruba 92xx GW] ---+      [Cisco C9800 HA Pair (Retained Until W4 Soak)]\n' +
          '     |                |                             |\n' +
          '     +--> [Aruba ClearPass EU Cluster] <---(Same Sub-CA / AD/Entra)---> [Cisco ISE (Dual-Run)]\n' +
          '                      |                                                         |\n' +
          '                      +=========> [Unified Syslog/SIEM + NetBox SSOT] <=========+',
        riskRegister: [
          { id: 'R1', risk: 'Mixed Cisco/Aruba same-SSID broadcast triggers roam drops on scanners and VoIP phones', likelihood: 'High', impact: 'High', mitigation: 'Swap entire logical RF zones in one window; avoid overlapping mixed-vendor same-SSID coverage; validate legacy handhelds on a pilot aisle before Wave 3.' },
          { id: 'R2', risk: 'Existing closets lack 802.3bt PoE budget or spare patch ports for side-by-side staging', likelihood: 'High', impact: 'Medium', mitigation: 'Complete `T-14d` switch power audit; budget PSU upgrades or temporary LPM (low-power mode) policy validation where acceptable; swap cabling in place during night windows.' },
          { id: 'R3', risk: 'EU country regulatory code errors prevent AP radio bring-up or violate local channel rules', likelihood: 'Medium', impact: 'High', mitigation: 'Enforce per-country Central Groups (`EU-DE`, `EU-PL`, `EU-FR`, etc.) with automated pre-cutover verification of allowed channel lists and EIRP ceilings.' },
          { id: 'R4', risk: 'ClearPass certificate/OCSP latency breaks fast EAP-TLS reconnects across remote sites', likelihood: 'Medium', impact: 'High', mitigation: 'Deploy regional ClearPass Subscribers near major plants; configure resilient CRL/OCSP caching and verify TLS session resumption behavior under WAN jitter.' },
          { id: 'R5', risk: 'Undocumented shadow wireless devices (legacy printers, scales, handhelds) fail post-cutover', likelihood: 'High', impact: 'Medium', mitigation: 'Extract 30-day ISE active endpoint export per site ahead of swap; keep fallback PSK/MAB quarantine profile monitored during hypercare with 24h site engineer stand-by.' }
        ],
        executiveSummary:
          'This phased 32-week migration transitions 2,000 APs across 10 EU countries onto Aruba AOS 10, Central, and ClearPass with predictable overnight cutovers and minimal user disruption. By preserving existing Enterprise PKI trust (zero end-user cert re-issuance), auditing switch PoE budgets ahead of dispatch, separating coexistence RF domains cleanly, and holding Cisco infrastructure intact through site-by-site soak gates, the program de-risks plant operations while consolidating multi-country management, licensing, and support into one modern platform.',
        validationChecklist:
          '# (Simulated evidence — Wave Sign-Off Gate, Device tested: 0)\n' +
          '1. Pre-Wave (`T-14d`): Switch PoE margin verified, country code locked in Central Group, 100% ISE active endpoint inventory mapped to ClearPass rules.\n' +
          '2. Cutover Night (`T-0`): APs online & synced in Central, AirMatch converged, zero overlapping legacy channels active on cutover floor.\n' +
          '3. Service Parity: EAP-TLS, guest portal, scanner/WMS reachability, and VoIP walk test verified with synthetic + real site devices.\n' +
          '4. Soak & Decom (`T+14d`): Ticket baseline <= pre-migration average, Cisco APs inventoried/RMA-reconciled in NetBox before decommissioning C9800 license pool.'
      }
    },

    // #27 (B12 Capstone 3): Warehouse Scanner Disconnection RCA & Redesign
    {
      id: 'arch-wifi-warehouse-scanner-rca',
      title: 'Capstone 27: Warehouse Barcode Scanner Disconnection RCA, RF/Roaming/Power-Save Redesign & Validation',
      roleFocus: 'Principal Wireless Troubleshooting & RF Architect · Packet Forensics, Client Supplicants, Roaming & Power-Save Tuning',
      businessDrivers:
        'Diagnose and permanently eliminate recurring warehouse RF-gun / barcode scanner disconnections (40–70 drops per shift across a 30,000 m² distribution center, fictional site `PL-DC-03`, 10 m racking aisles, mixed Cisco or Aruba Wi-Fi 6 APs, 220 handheld Android/Windows scanners) causing WMS pick timeouts, duplicate pallet scans, and picker idle time — without replacing all hardware blindly before root cause is proven.',
      requirements: [
        'Structured RCA Investigation Plan: Separate Layer 1/RF issues (metallic rack shadowing, cross-aisle bleed, co-channel contention, non-Wi-Fi interference), Layer 2 802.11 roaming/power-save issues (sticky client threshold, aggressive AP kick/band-steering loops, DTIM/U-APSD/WMM Power Save sleeping drops, missing 802.11r/OKC support), Control-Plane/Auth issues (RADIUS timeout, PMK expiration, EAP-TLS CRL stalls), and Application/WMS issues (TCP keepalive too short, DHCP lease churn, NAT session timeout).',
        'Multi-Layer Survey & Packet Trace Methodology: Specify simultaneous evidence collection — active/passive walk-through survey (`Ekahau`/`AirMagnet`) inside loaded aisles at scanner height (1.2 m, body-blocking factored!), synchronized over-the-air 802.11 frame capture on client + target AP channels (verifying Deauth/Disassoc reason codes, Retry rate, Reassoc vs Full Auth duration, Null Data/PS-Poll sleep patterns, BlockAck storms), plus WLC/AP client-debug and AAA/Syslog correlation synced via NTP.',
        'RF, Roaming & Power-Save Redesign: Redesign aisle antenna/AP placement if coverage holes/bleed are proven (directional patch down aisles vs omni above racking!). Tune conservative data rates (matching scanner radio capability), disable harmful band steering / aggressive low-RSSI deauth kick on sensitive scanner SSIDs, align DTIM/beacon interval and U-APSD/Power-Save settings per scanner vendor guide (explicitly noting battery vs latency trade-offs), and harmonize roaming (`802.11k/v` + `11r` vs `OKC` tested per exact scanner firmware!).',
        'Capacity Math & Security Check: Validate peak shift airtime in high-activity packing/dock lanes and ensure security policy (re-authentication timers, accounting timeouts, session lifetimes) never forcibly drops active mid-pick sessions (shift >= 8–12h).',
        'Failure Domains, BoM & Change Governance: Define minimal targeted BoM (only add APs/antennas/brackets proven necessary by survey evidence — avoid "throw more APs at an aisle" reflex!), stage changes cleanly via A/B Canary Aisle (`Aisle 1–4`) before full warehouse rollout, provide explicit Risk Register (battery drain if power-save disabled, WMS freeze during SSID edits, unintended DFS flap), and deterministic rollback via saved RF/WLAN profile snapshots.',
        'Monitoring, Acceptance SLAs & Executive Summary: Build repeatable shift validation metrics (deauth reason code counts, roam latency, retry ratio, WMS session drop count per 1,000 picks — clearly framed as site validation targets), set continuous Assurance/WLC alerting, and deliver a blunt, evidence-led executive RCA briefing separating RF myths from verified packet-level facts.'
      ],
      constraints: [
        'Evidence Before Hardware Spend: Never approve blanket AP replacement or power hikes ("turn all APs to 100% Tx!") before gathering synchronized OTA captures, survey data, and controller reason codes.',
        'Client Reality First: Never force universal RSSI thresholds or blind 802.11r/WPA3 transitions without verifying the exact scanner chipset, driver version, and roaming aggressiveness setting.',
        'Simulation Honesty: Mark all example Deauth/Reassoc traces, retry percentages, and shift drop tables in this assignment as Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Hypothesis Tree & Synchronized Data-Collection Runbook (Survey + OTA Capture + WLC/AAA/WMS Clock Sync).',
        'Before-vs-After RF, Roaming, Power-Save & Timer Redesign Spec (justified by simulated packet trace findings).',
        'ASCII Diagnostic Architecture + Risk Register + Canary Aisle Acceptance Plan & Executive RCA Summary.'
      ],
      gradingRubric: [
        { criterion: 'Root-Cause Rigor Across L1–L7 & Synchronized Evidence', weight: '30%', expectation: 'Separates RF physics, OTA 802.11 frame behavior, AAA/PMK timers, and WMS TCP drops cleanly using NTP-aligned captures and body-loss survey realism.' },
        { criterion: 'Targeted RF, Roaming & Power-Save Engineering Fixes', weight: '25%', expectation: 'Avoids turning Tx power to max; tunes aisle coverage, band-steering/kick thresholds, DTIM/U-APSD, 11k/v/r compatibility, and reauth timers accurately.' },
        { criterion: 'Canary Rollout, Cost Discipline, Risks & Rollback', weight: '25%', expectation: 'Proves root cause before buying APs, validates A/B Canary Aisles first, accounts for battery-drain risk, and gives fast profile rollback.' },
        { criterion: 'Acceptance Metrics, Monitoring & Executive Clarity', weight: '20%', expectation: 'Defines measurable WMS + OTA shift KPIs with honest simulated-evidence labeling and communicates fixes clearly to warehouse operations leadership.' }
      ],
      referenceSolution: {
        hldSummary:
          'Execute an evidence-first 4-phase RCA on `PL-DC-03` before ordering hardware: (1) Synchronize NTP clocks across WLC, AAA, WMS, and OTA capture laptops (`wlan0` monitor mode), logging exact picker timestamps for every drop; (2) Conduct a loaded-rack survey at 1.2 m scanner height accounting for body absorption (typically 3–8 dB directional body shadow) alongside dual-channel OTA packet captures tracking roaming transitions; (3) In the reference scenario, root causes cluster into **three compounding defects**: excessive 2.4/5 GHz omni bleed causing sticky clients between aisles, aggressive AP client-deauth/band-steering loops fighting scanner power-save sleep (`U-APSD` buffering mismatch), and a `1800s` AAA session reauth timer triggering full EAP timeouts mid-shift; (4) Resolve via targeted directional patch tuning in worst aisles, disabling band steering/aggressive kick on the dedicated scanner SSID, standardizing validated `OKC`/`802.11r` + `DTIM=1` (tested against battery budget), and extending reauth/PMK timers beyond the 10-hour shift.',
        addressingMatrix: [
          'Synthetic Warehouse Context (`PL-DC-03`): 220 Handheld Scanners (`10.33.40.0/23`), WMS Cluster (`10.33.10.20–.22`), 48 APs on C9800/AOS 10 (mixed aisles 1–24), dedicated 5 GHz-only SSID `WH-SCAN`',
          'Simulated Capture Pattern (Simulated evidence, Device tested: 0): AP sends `Deauth Reason 4` (Inactivity) after 30 s deep sleep or `Reason 1/8` during failed band-steer; followed by 1.8 s full EAP-TLS exchange exceeding WMS `1.5 s` RPC retry threshold!',
          'Power & Timer Alignment: `DTIM=1` vs `DTIM=2` trade-off tested on 20 Canary units (measuring 10h battery % remaining); AAA Session Timeout raised from `1800s` -> `43200s` (12h shift) with periodic accounting interim updates; Disable aggressive low-RSSI deauth kick.',
          'Targeted BoM (Only After Survey Proof): Replace 8 high-bleed ceiling omnis in deep metallic aisles with directional 45° patch antennas + mounts (`~10%` of full rip-and-replace cost).',
          'Rollback Anchor: Snapshot `RF-TAG-WH-PRE` and `WLAN-SCAN-PRE` before Canary change; instant reversion returns `Aisle 1–4` to prior profile in `<5 min` if battery or roam regressions appear.'
        ],
        lldChecklist: [
          'Check scanner vendor OS/firmware matrix for known bugs in `802.11r FT`, `WMM Power Save / U-APSD`, `PMF optional/required`, and DFS channel scan dwell times.',
          'Record `show wireless client mac <addr> detail` / `show ap debug client` + ISE/ClearPass Live Logs matched precisely to picker WMS error timestamps.',
          'Inspect OTA capture for: % Retry frames, Missing ACKs, Beacon/Probe gaps, `PS-Poll` / `QoS Null (PWR MGT=1)` sleep bursts, `FT Auth` vs `Full EAP` latency, and `Deauth/Disassoc` Reason Codes.',
          'Measure RF coverage at 1.2 m walking down both sides of steel racks with full pallets AND verify adjacent-aisle bleed (too much omni Tx power creates far-side sticky roaming!).',
          'Test modified WLAN profile on `Aisle 1–4` Canary scanners for 3 full shifts before expanding warehouse-wide; log battery draw % at shift end.'
        ],
        asciiTopology:
          '# (Simulated evidence — Synchronized RCA Forensics Pipeline, Device tested: 0)\n' +
          '  [Loaded Steel Aisle (10m Racks)] --(1.2m Body Loss)--> [Scanner (PS Sleep / Roaming)]\n' +
          '         |                                                      |\n' +
          '         | (RF Bleed / Multipath)                               | (802.11 Mgmt/Data/Deauth)\n' +
          '         v                                                      v\n' +
          '  [AP-A (Aisle 3)]  <--- Sticky Roam / Band-Steer --->  [AP-B (Aisle 5)]    [OTA Sniffer Laptop]\n' +
          '         \\                                                  /                 (pcap / Wireshark)\n' +
          '          +------------> [WLC + Assurance / Telemetry] <---+                         |\n' +
          '                               |        |                                            v\n' +
          '          +--------------------+        +-------------------> [NTP-Synced Timeline Correlator]\n' +
          '          v                                                          ^                ^\n' +
          '  [AAA (ISE/ClearPass): Reauth/PMK]                            [WMS App Logs]  [Survey Heatmaps]',
        riskRegister: [
          { id: 'R1', risk: 'Disabling U-APSD or setting DTIM=1 drains scanner batteries before end of 10-hour shift', likelihood: 'Medium', impact: 'High', mitigation: 'Benchmark shift-end battery % on 20 Canary devices across 3 shifts before global change; adjust DTIM/beacon or scanner sleep aggressively only if proven safe.' },
          { id: 'R2', risk: 'Enabling 802.11r FT breaks legacy Android/WinCE scanner radios causing complete drop-outs', likelihood: 'High', impact: 'High', mitigation: 'Test FT-over-the-air vs OKC on exact production scanner firmware in lab bay before any warehouse rollout; keep rollback profile staged.' },
          { id: 'R3', risk: 'Increasing AP Tx power worsens cross-aisle co-channel contention and sticky roaming', likelihood: 'High', impact: 'Medium', mitigation: 'Cap max Tx power symmetrically with scanner Tx power (~14–17 dBm typical client assumption) and solve deep dead zones with directional antennas, not raw watts.' },
          { id: 'R4', risk: 'Changing scanner SSID settings mid-shift disconnects active pickers simultaneously', likelihood: 'Medium', impact: 'High', mitigation: 'Execute WLAN profile edits strictly during scheduled shift handover or weekend window with WMS session drain confirmation.' },
          { id: 'R5', risk: 'Single isolated defective scanner firmware build skews incident metrics and hides healthy RF', likelihood: 'Medium', impact: 'Medium', mitigation: 'Group drop counts by Device MAC / Serial / OS build in Assurance/SIEM to separate fleet-wide RF defects from bad endpoint hardware.' }
        ],
        executiveSummary:
          'Rather than authorizing an expensive blind AP replacement across `PL-DC-03`, this root-cause program correlates synchronized RF surveys, over-the-air packet traces, AAA logs, and WMS error events to isolate exact causes of scanner drops. In our reference model, targeted tuning of roaming/power-save parameters, shift-aligned AAA reauthentication timers, removal of harmful band-steering kicks, and selective directional antenna swaps in deep aisles resolves the bulk of session interruptions at a fraction of full rip-and-replace cost — backed by measurable Canary-aisle KPI gates.',
        validationChecklist:
          '# (Simulated evidence — Shift Validation Gate, Device tested: 0)\n' +
          '1. Canary Aisle Proof (3 Shifts): Compare pre vs post Deauth Reason 4/8 counts, median roam gap (<150 ms target assumption for voice/WMS), and shift-end battery % remaining.\n' +
          '2. WMS Application Parity: Track dropped transactions per 1,000 pallet scans across peak inbound/outbound waves.\n' +
          '3. Zero Unintended Impact: Confirm corporate laptop/tablet SSIDs and dockyard APs remain unaffected by scanner-SSID timer edits.\n' +
          '4. Ongoing Observability: Alert automatically on spike in EAP timeouts, excessive retries, or sudden DFS evacuations by aisle/zone.'
      }
    },

    // #28 (B12 Capstone 4): High-Density Multi-Floor HQ Wi-Fi 6E / Wi-Fi 7 Design
    {
      id: 'arch-wifi-high-density-office',
      title: 'Capstone 28: High-Density Multi-Floor HQ Wi-Fi 6E / Wi-Fi 7 Design (EU 5945–6425 MHz LPI, 40/80 MHz, MLO, 802.3bt & mGig)',
      roleFocus: 'Principal Campus Wireless Architect · 6 GHz Regulatory Physics, Capacity Engineering, MLO & Switch Power/Uplinks',
      businessDrivers:
        'Design a next-generation multi-floor corporate headquarters wireless network (fictional `NL-HQ-01`, 8 floors × 2,800 m² = 22,400 m², ~2,400 peak on-site staff, open-plan hot-desking, 120 glass-walled collaboration rooms, and one 300-seat all-hands auditorium) delivering resilient high-density video conferencing, VDI/SaaS collaboration, and seamless roaming using Wi-Fi 6E / Wi-Fi 7 under EU 6 GHz LPI regulations.',
      requirements: [
        'HLD & EU 6 GHz Regulatory Modeling: Design strictly within the EU lower 6 GHz band (**5945–6425 MHz, 480 MHz total**, U-NII-5 indoor LPI max 23 dBm EIRP / 10 dBm/MHz PSD under ETSI EN 303 687 — explicitly stating that upper 6 GHz 6425–7125 MHz is NOT assumed available for enterprise Wi-Fi without future regulatory allocation, and no outdoor/AFC standard-power assumptions apply). Compare PSD advantage of wider channels vs free-space path loss difference between 5 GHz and 6 GHz across glass/drywall/concrete.',
        'Channel Width & Capacity Math (No Blind 160/320 MHz!): Compute non-overlapping channel reuse across 8 stacked floors (vertical floor-through-floor bleed!). Prove mathematically why **40 MHz or 80 MHz** channels in 6 GHz (12 × 40 MHz or 6 × 80 MHz in 480 MHz!) maximize aggregate spatial capacity in a dense multi-floor HQ/auditorium, reserving 160 MHz only for isolated low-reuse labs — and justify **Wi-Fi 7 MLO (Multi-Link Operation: STR vs eMLSR)** expectations realistically given mixed client fleets (legacy Wi-Fi 5/6 devices + new 6E/7 laptops).',
        'LLD, Discovery, PMF & Security: Address 6 GHz mandatory **WPA3-Enterprise/SAE + PMF (Protected Management Frames)** and **OWE** for open/guest SSIDs (no open legacy cleartext or WPA2 allowed in 6 GHz!). Plan 6 GHz out-of-band discovery (**RNR — Reduced Neighbor Report** inside 2.4/5 GHz beacons, PSC Preferred Scanning Channels `5, 21, 37, 53, 69, 85...`, FILS/Unsolicited Probe Responses) and explain transition SSID design for mixed 5/6 GHz corporate endpoints.',
        'Auditorium & High-Density Microcell Design: Model the 300-seat auditorium separately (`~300–450` concurrent client devices: laptops + phones) using high-density AP spacing / directional overhead or under-seat strategies, conservative 20 MHz (5 GHz) / 40 MHz (6 GHz) channel widths, minimal 2.4 GHz radio count (avoiding co-channel collapse!), multicast/broadcast suppression, and client load-balancing guardrails.',
        'PoE 802.3bt, mGig Uplinks & Core Sizing: Calculate exact per-AP power draw for tri-band Wi-Fi 6E/7 APs (dual 5/6 GHz + 2.4 GHz + IoT/USB = often **30–55 W** under peak load → **IEEE 802.3bt Class 6/60 W** recommended to avoid radio downgrades/disabled USB/reduced MIMO chains!). Size **2.5G/5G/10G mGig** Cat6A switchports, non-blocking IDF uplinks (2×25G/40G fiber), PSU N+1 margins, and cooling load per IDF.',
        'BoM Assumptions, Change Plan, Risk Register, Monitoring & Executive Summary: Detail phased floor-by-floor rollout (floor 7–8 pilot -> remaining office floors -> auditorium stress test), BoM line-item assumptions (AP density, 10% spares, Cat6A cabling upgrades, mGig switches, WLC/Central licensing), risks (vertical floor bleed, legacy WPA2 clients missing RNR/6 GHz, 802.3at LPM silent radio fallback, auditorium broadcast storms), active telemetry/Assurance SLOs, and a 1-page CIO executive summary.'
      ],
      constraints: [
        'EU 6 GHz Boundary: Design strictly inside **5945–6425 MHz LPI** indoor limits (no US 1200 MHz 5925–7125 MHz assumptions, no outdoor AP deployment on 6 GHz LPI).',
        'No Wi-Fi 7 Marketing Myths: Never assume 320 MHz channels or MLO double throughput universally in multi-floor dense offices; state actual client-capability and reuse constraints clearly.',
        'Evidence Discipline: Label all simulated heatmaps, capacity spreadsheets, and mGig/PoE worksheets as Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'EU 6 GHz Channel Reuse & Vertical Attenuation Plan (8-floor stack + 300-seat auditorium special zone).',
        'LLD Matrix: WPA3/PMF/OWE/RNR discovery, MLO client assumptions, IEEE 802.3bt Class 6 + mGig switch/PSU worksheet, BoM assumptions.',
        'ASCII HQ Architecture + Risk Register + High-Density Stress-Test Acceptance Plan & CIO Executive Summary.'
      ],
      gradingRubric: [
        { criterion: 'EU 6 GHz LPI Physics, PSD Math & Channel Width Discipline', weight: '30%', expectation: 'Uses EU 5945–6425 MHz (480 MHz = 6×80 MHz or 12×40 MHz), accounts for floor-to-floor bleed & PSD, and rejects blind 160/320 MHz designs in dense offices.' },
        { criterion: 'Wi-Fi 7 MLO Realism, Mandatory WPA3/PMF/OWE & RNR Discovery', weight: '25%', expectation: 'Correctly specifies mandatory PMF/WPA3/OWE on 6 GHz, RNR/PSC discovery tuning, and realistic mixed-fleet MLO gains (STR vs eMLSR).' },
        { criterion: 'IEEE 802.3bt PoE, mGig Backhaul & Auditorium Capacity', weight: '25%', expectation: 'Prevents silent 802.3at AP power-saving radio downgrades, sizes mGig/PSU/fiber headroom, and separates the 300-seat auditorium microcell cleanly.' },
        { criterion: 'Phased Rollout, Risk Register, Acceptance & CIO Summary', weight: '20%', expectation: 'Includes Cat6A/PoE pre-checks, auditorium load-test simulation, quantified risks, Assurance telemetry, and clear multi-year investment summary.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy a tri-band Wi-Fi 6E/7 HQ architecture across 8 stacked floors of `NL-HQ-01` (~160–185 APs total incl. high-density auditorium) backed by dual-core SVL/VSX switching, floor IDFs stocked with IEEE 802.3bt Class 6 (60 W) mGig (2.5G/5G/10G) PoE switches with N+1 PSUs, and redundant wireless controllers/gateways. Strictly target EU U-NII-5 **5945–6425 MHz LPI** using **40 MHz channels in the auditorium / ultra-dense zones** (12 reusable channels) and **80 MHz channels in standard open-plan floors** (6 channels staggered vertically across floors to limit bleed) while keeping 5 GHz on 20 MHz for universal legacy client capacity. Enforce **WPA3-Enterprise (PMF required)** on corporate 6 GHz, **OWE** for guest, and **RNR/PSC** discovery tuned from 5 GHz.',
        addressingMatrix: [
          'EU 6 GHz Channel Inventory (5945–6425 MHz = 480 MHz): `12 × 40 MHz` (best for auditorium/high-density reuse) OR `6 × 80 MHz` (balanced open-plan floors) — `1 × 320 MHz` is completely UNUSABLE in multi-floor dense HQ!',
          'Floor-to-Floor Capacity Math (Illustrative Model, Device tested: 0): 300-seat auditorium × ~1.5 devices = 450 clients; 80% active idle/web + 20% burst/stream -> 10 directional/HD APs (45 clients/AP max); 40 MHz 6 GHz / 20 MHz 5 GHz holds avg airtime contention manageable under peak town-hall video load.',
          'PoE & mGig Budget (`NL-HQ-01` IDF, 24 APs/switch example): 24 × 45 W peak Wi-Fi 7 tri-band AP draw = 1,080 W -> specify 2 × 1,600 W PSUs (N+1) or split 16 APs/switch to prevent 802.3at LPM fallback; mGig 5GBASE-T over verified Cat6A (<=90 m perm link); 2×25G uplink per IDF switch.',
          'Security & Transition Matrix: `CORP-WIFI` -> WPA3-Enterprise (192-bit optional or GCMP/CCMP + PMF Required on 6 GHz, Transition/WPA2+3 on 5 GHz only if older clients exist — avoid breaking old drivers!); `GUEST` -> OWE Transition Mode on 2.4/5 GHz + OWE Mandatory on 6 GHz.',
          'Rollback Anchor: Pilot Floor 8 runs 2-week soak validating legacy Windows/macOS/iOS roaming + RNR before upgrading Floors 1–7; WLAN transition profiles allow reverting 6 GHz band-off temporarily in <10 min if driver bugs emerge.'
        ],
        lldChecklist: [
          'Verify all glass walls, acoustic baffles, and open stairwells/atriums in predictive model (RF bleeds cleanly vertically through open atriums!).',
          'Confirm every IDF switch port negotiates full IEEE 802.3bt Class 6 via LLDP (`show power inline` / `show lldp neighbors detail`) — zero APs silently stuck in degraded MIMO/power mode!',
          'Ensure `RNR` is advertised by 5 GHz radios and **PSC (Preferred Scanning Channels)** are respected where 6 GHz channel selection uses 80 MHz (`ch 5, 21, 37, 53, 69, 85`).',
          'Test MLO-capable Wi-Fi 7 laptops for real-world latency/throughput delta vs single-link 6 GHz (separate true STR laptops from eMLSR phones).',
          'Tune auditorium broadcast/multicast filters (mDNS/Bonjour scoped via AirGroup/Service Discovery Gateway, ARP/DHCP broadcast throttling) prior to first 300-person all-hands.'
        ],
        asciiTopology:
          '# (Simulated evidence — Multi-Floor EU Wi-Fi 6E/7 HQ Architecture, Device tested: 0)\n' +
          '  [Floor 8: Pilot]   6 GHz (6x80MHz Set A/B) | 5 GHz (20MHz) | 2.4 GHz (Partial Radios Disabled)\n' +
          '  [Floor 2-7: HQ]    6 GHz (Staggered Reuse) | WPA3-Ent+PMF  | RNR Discovery from 5 GHz\n' +
          '  [Floor 1: 300-Seat Auditorium]  10x HD APs (6 GHz 40MHz / 5 GHz 20MHz, mDNS/Bcast Filtered)\n' +
          '         |                                       |\n' +
          '         +--(Cat6A, 5G mGig, 802.3bt Class 6)----+\n' +
          '         v\n' +
          '  [Floor IDFs 1-8: mGig PoE++ Switches (N+1 PSU, Odd/Even Split)] ===(2x25G SMF)===> [HQ Core SVL/VSX]\n' +
          '                                                                                          |\n' +
          '             +----------------------------------------------------------------------------+\n' +
          '             v                                                                            v\n' +
          '  [HA WLC Pair / AOS 10 GW Cluster] <---> [ISE/ClearPass (EAP-TLS/WPA3)]       [ISP / Guest OWE DMZ]',
        riskRegister: [
          { id: 'R1', risk: 'IDF switches installed with only 802.3at (30 W) silently drop APs into reduced MIMO/radio power mode', likelihood: 'High', impact: 'High', mitigation: 'Audit exact AP peak wattage + USB/IoT draw pre-purchase; verify LLDP Class 6 negotiation automated check post-install.' },
          { id: 'R2', risk: 'Legacy corporate Wi-Fi 5/6 drivers fail to connect to WPA3-Transition or PMF-enabled SSIDs', likelihood: 'High', impact: 'High', mitigation: 'Inventory active endpoint Wi-Fi NICs/OS drivers 30 days ahead; deploy separate pilot SSID or staged driver updates before enabling mandatory PMF on 5 GHz.' },
          { id: 'R3', risk: 'Open central atrium creates massive co-channel bleed across floors 3–8 in 6 GHz 80 MHz', likelihood: 'Medium', impact: 'Medium', mitigation: 'Lower atrium-facing AP Tx power, angle directional antennas inward onto floorplates, and drop atrium zone to 40 MHz if utilization spikes.' },
          { id: 'R4', risk: 'Over-allocating 160 MHz channels in 480 MHz EU band reduces HQ to only 3 channels causing severe CCI', likelihood: 'Medium', impact: 'High', mitigation: 'Cap automated RRM/AirMatch channel width strictly at 80 MHz (floors) and 40 MHz (auditorium/dense zones).' },
          { id: 'R5', risk: 'Cat5e legacy ceiling cables fail 5G mGig negotiation or exceed thermal bundle ratings under 60 W PoE', likelihood: 'Medium', impact: 'Medium', mitigation: 'Certify sampled runs per floor with cable tester prior to rollout; budget Cat6A pull replacements where runs exceed 5G/PoE++ bundle spec.' }
        ],
        executiveSummary:
          'This headquarters wireless blueprint future-proofs `NL-HQ-01` for high-density Teams/Zoom collaboration, hybrid hot-desking, and 300-person town halls while respecting real EU 6 GHz regulatory physics (5945–6425 MHz LPI). Instead of chasing headline 320 MHz marketing numbers, the design maximizes floor-wide usable airtime through disciplined 40/80 MHz channel reuse, mandatory 6 GHz WPA3/PMF security, true IEEE 802.3bt Class 6 mGig infrastructure headroom, and phased floor-by-floor validation — safeguarding both end-user experience and 7-year switch/AP investment.',
        validationChecklist:
          '# (Simulated evidence — HQ Acceptance & Load-Test Gate, Device tested: 0)\n' +
          '1. Power & Link Verification: 100% APs report expected mGig speed (`>=2.5G/5G`) and IEEE 802.3bt Class 6 without degraded-mode alerts.\n' +
          '2. 6 GHz Compliance Audit: Zero unencrypted/WPA2 frames on 6 GHz; EU country code strictly limits channels to 5945–6425 MHz LPI.\n' +
          '3. Discovery & Roam Check: Confirm RNR advertises 6 GHz neighbors cleanly; validate mixed Wi-Fi 6/6E/7 client association and roam times across glass rooms.\n' +
          '4. Auditorium Stress Event: Run controlled 200+ client video/web test ahead of first executive town hall; confirm stable airtime and DNS/DHCP responsiveness.'
      }
    },

    // #29 (B12 Capstone 5): HA SSO C9800 Central Pair + FlexConnect Distributed Branches, EIU, Anchor DMZ, N+1 DR
    {
      id: 'arch-wifi-c9800-ha-distributed-branches',
      title: 'Capstone 29: HA SSO Catalyst 9800 Central Pair + FlexConnect Distributed Branches (EIU, Anchor DMZ & N+1 DR)',
      roleFocus: 'Principal Cisco Wireless Architect · C9800 HA SSO, FlexConnect Survivability, Efficient Image Upgrade & DR',
      businessDrivers:
        'Architect a resilient enterprise Cisco Catalyst 9800 wireless control plane serving 1 HQ campus (Local Mode, 450 APs) + 35 distributed branch/warehouse sites (FlexConnect Local Switching, 1,100 APs total) across two regional data centers (`DC1` Primary HA SSO Pair + `DC2` N+1 Geographic DR WLC) plus a dedicated **DMZ Guest Anchor C9800** pair, enabling **near-zero-downtime Efficient Image Upgrades (EIU)** and WAN-outage survivability for branches.',
      requirements: [
        'HLD & Controller Placement Architecture: Size the `DC1` C9800-40/80 HA SSO pair (Active + Standby on dedicated L2 Redundancy Port, `<80 ms` recommended RTT — `<2 ms` in-DC ideal, with RMI/RP dual-check to prevent split-brain), `DC2` N+1 DR C9800 (Secondary controller IP pushed to all APs via primary/secondary/tertiary discovery!), and `DMZ` C9800 Guest Anchor (Mobility Tunnel over EoIP/CAPWAP data plane keeping guest traffic isolated from internal DC core). Compare Local Mode (HQ) vs FlexConnect Local Switching (Branches).',
        'LLD Tag Model & FlexConnect Survivability: Design reusable Policy Tags, Site Tags (`Flex` flag + `Local Profile` + `AP Join Profile`), and RF Tags per branch archetype. Explicitly test **Central Auth vs Local Auth (FlexConnect Fallback)** and **Central vs Local DHCP** during WAN loss — clarifying honestly what survives a WAN outage (existing sessions + cached local auth + local switching) versus what degrades (fresh EAP-TLS logins if AAA unreachable and no local cert/EAP fallback).',
        'Efficient Image Upgrade (EIU) & ISSU Planning: Contrast classic cold-reboot upgrades vs **ISSU** (HA SSO hitless upgrade requiring supported train matrix + AP staggered reboot!) vs **FlexConnect Efficient Image Upgrade (EIU)** (master/slave AP per site/group downloading image across WAN once, distributing locally on LAN, staggered reboot waves preserving live coverage!). Include exact WAN transfer math for a 50 Mbps branch circuit.',
        'Security & Anchor DMZ Mobility Flows: Diagram Mobility Control (`UDP 16666`) & Data (`UDP 16667`, DTLS encrypted!) firewall rules between Foreign C9800 (`DC1`/`DC2`) and Anchor C9800 (`DMZ`), plus CAPWAP Control (`UDP 5246`) / Data (`UDP 5247`), HA RMI, TACACS+/RADIUS/ISE, and Catalyst Center telemetry.',
        'Failure Domains, BoM & Change Governance: Validate complete failover scenarios (Active WLC hard crash, RP fiber cut -> Dual-Active Detection via RMI, DC1 total loss -> APs capwap-rejoin DC2 N+1 DR, DMZ Anchor loss -> guest failover to Secondary Anchor), list BoM/Smart Licensing assumptions (`DNA Advantage/Essentials` matching active AP count + HA Standby zero extra AP license + DR sizing rules), provide a wave upgrade plan, Risk Register, and deterministic rollback.',
        'Monitoring, Acceptance SLAs & Executive Summary: Define HA/DR verification checklists (automated SSO state, mobility tunnel health, AP join-count parity, Flex fallback drill), acceptance criteria per failure mode, and a clear VP Infrastructure executive summary justifying EIU maintenance-window reduction and regional DR resilience.'
      ],
      constraints: [
        'RMI + RP Split-Brain Protection: Never deploy C9800 HA SSO across stretched L2 without verified Redundancy Port latency, matching hardware/IOS-XE versions, and Redundancy Management Interface (RMI) gateway-reachability DAD.',
        'FlexConnect Honesty: Never claim "100% seamless zero-impact WAN outage" for FlexConnect Central-Auth SSIDs — document exactly which sessions survive vs fail on new association.',
        'Simulation Honesty: Mark all failover timings, `show chassis`/`show wireless mobility` outputs, and EIU WAN transfer durations as Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Dual-DC + DMZ Mobility Architecture Blueprint & Complete Firewall Port Matrix (CAPWAP, Mobility DTLS, RMI/RP, AAA, MDT).',
        'C9800 Tag Model, FlexConnect Local-Switching Survivability Matrix & EIU/ISSU Wave Math Sheet.',
        'ASCII Topology + Failover Test Matrix + Risk Register + Executive Summary.'
      ],
      gradingRubric: [
        { criterion: 'HA SSO, RMI/DAD, N+1 DR & DMZ Anchor Mobility Precision', weight: '30%', expectation: 'Accurately separates in-DC HA SSO (RP+RMI) from geographic N+1 DR (secondary WLC discovery) and secures Foreign-to-Anchor DTLS mobility tunnels.' },
        { criterion: 'FlexConnect Survivability & Tag-Model Discipline', weight: '25%', expectation: 'Cleanly isolates Policy/Site/RF tags and honestly models WAN-down behavior for existing vs new clients under Local Switching + Central Auth.' },
        { criterion: 'EIU / ISSU Upgrade Math, Licensing & Rollback Realism', weight: '25%', expectation: 'Calculates FlexConnect WAN download savings, verifies AP staggered reboot blast radius, checks Smart License HA rules, and keeps clean downgrade fallback.' },
        { criterion: 'Firewall Hygiene, Risk Register, Drills & Executive Clarity', weight: '20%', expectation: 'Documents exact UDP/TCP ports, runs repeatable failover drills, captures split-brain/cert risks, and frames uptime value concisely.' }
      ],
      referenceSolution: {
        hldSummary:
          'Operate a 3-tier Catalyst 9800 control plane: (1) `DC1` runs a primary **C9800-80 HA SSO Pair** (active/standby with dedicated 10G Redundancy Port + RMI DAD gateway check) serving 450 HQ Local-Mode APs and primary CAPWAP control for 1,100 branch FlexConnect APs; (2) `DC2` hosts a **standalone C9800-40/80 N+1 DR Controller** configured with identical tags/WLANs/certs (APs join via Secondary Controller IP on DC1 loss); and (3) `DMZ` hosts redundant **Guest Anchor C9800** nodes receiving DTLS-encrypted Mobility Data/Control tunnels (`UDP 16666/16667`) so guest internet traffic never touches the internal corporate core. Branch upgrades leverage **FlexConnect Efficient Image Upgrade (EIU)** (master/subordinate LAN image distribution + staggered AP group reboots).',
        addressingMatrix: [
          'Synthetic Control/DMZ Addressing: DC1 WLC-A/B (`10.100.1.11–.12/24`, Wireless Mgmt VIP `10.100.1.10`), Dedicated RP (`172.31.251.1–.2/30`), DC2 DR WLC (`10.200.1.10/24`), DMZ Anchor-1/2 (`198.51.100.21–.22/24` synthetic lab DMZ)',
          'Required Firewall Flows: Branch AP -> DC1/DC2 WLC (`UDP 5246/5247` CAPWAP Control/Data, DTLS encrypted); Foreign WLC -> DMZ Anchor (`UDP 16666` Mobility Ctrl, `UDP 16667` Mobility Data); WLC -> ISE (`UDP 1812/1813` or `TCP 2083` RadSec + `3799` CoA)',
          'EIU WAN Savings Math (Illustrative Model, Device tested: 0): Branch with 40 APs on 50 Mbps WAN & ~120 MB AP image -> Unmanaged direct download = `4.8 GB` (~13+ min saturated WAN); FlexConnect **EIU** downloads **1x–2x per AP model** (~120–240 MB over WAN, <1 min QoS-throttled) and distributes locally over 1G LAN!',
          'HA vs DR Recovery Targets (Site-Assumed): DC1 Active crash -> SSO Standby takeover in seconds (verify client/AP retention); DC1 total site loss -> APs miss heartbeats (~30s–90s) and rejoin DC2 N+1 DR (brief FlexConnect standalone interval where existing local-switching sessions continue!).',
          'Rollback Anchor: Keep previous IOS-XE AP/WLC image staged in bootflash (`INSTALL` mode, don\'t clean inactive packages for 14 days) + offline config backup prior to ISSU/EIU window.'
        ],
        lldChecklist: [
          'Verify identical PID, DRAM, IOS-XE train, and ROMMON across DC1 Active/Standby before enabling SSO; configure RMI gateway reachability monitoring on Wireless Mgmt VLAN.',
          'Push Primary (`DC1`), Secondary (`DC2`), and Tertiary WLC IPs via AP Join Profile so branches never rely exclusively on DHCP Option 43 after first join.',
          'Enable DTLS encryption on Foreign-to-Anchor Mobility tunnels (`wireless mobility mac-address`) and validate MTU/MSS clamping so jumbo/fragmented packets never silently drop guest TLS!',
          'Verify Smart Licensing alignment: Standby HA node needs no duplicate AP DNA license; confirm N+1 DR controller maintains valid evaluation/shared entitlement strategy per current Cisco Smart Account rules.',
          'Configure `Flex Profile` AP image upgrade cohorts (`Group A`: odd APs, `Group B`: even APs) so EIU never reboots 100% of a warehouse simultaneously.'
        ],
        asciiTopology:
          '# (Simulated evidence — C9800 HA SSO + FlexConnect + N+1 DR + Anchor DMZ, Device tested: 0)\n' +
          '  [35 Branches: 1,100 FlexConnect APs]        [HQ: 450 Local APs]\n' +
          '     (Local Switching + EIU Cohorts)           (CAPWAP Ctrl+Data)\n' +
          '          | (WAN: UDP 5246/5247 Ctrl)                 |\n' +
          '          +-----------------------+-------------------+\n' +
          '                                  v\n' +
          '  [DC1: C9800 Primary Active] <=== 10G RP + RMI DAD ===> [DC1: C9800 Standby SSO]\n' +
          '          |        \\                                            |\n' +
          '          |         \\ (Failover / Secondary IP on DC1 Loss)     | (Mobility DTLS 16666/16667)\n' +
          '          |          v                                          v\n' +
          '          |   [DC2: C9800 N+1 DR Controller]            [DMZ: Anchor C9800-1/2]\n' +
          '          |          |                                          |\n' +
          '          v          v                                          v\n' +
          '     [ISE / CatC / Syslog / NTP]                     [Guest Firewall -> Internet]',
        riskRegister: [
          { id: 'R1', risk: 'Redundancy Port link failure without working RMI gateway check triggers split-brain dual-active WLCs', likelihood: 'Low', impact: 'Critical', mitigation: 'Use dual-path RP or direct back-to-back fiber plus verified RMI DAD ping gateway IP on Wireless Mgmt VLAN; drill failover quarterly.' },
          { id: 'R2', risk: 'Branch WAN outage drops fresh EAP-TLS logins on FlexConnect Central-Auth SSIDs', likelihood: 'Medium', impact: 'High', mitigation: 'Document business risk explicitly; deploy local surviving RADIUS/ISE PSN at Tier-1 plants or approved local-auth backup policy where mandated.' },
          { id: 'R3', risk: 'MTU fragmentation drops DTLS-encrypted Guest Mobility Anchor traffic silently', likelihood: 'Medium', impact: 'Medium', mitigation: 'Audit end-to-end WAN/DMZ firewall MTU, enforce TCP MSS clamping, and test large TLS Certificate packets across Guest SSID pre-go-live.' },
          { id: 'R4', risk: 'Configuration drift between DC1 HA pair and DC2 N+1 DR causes broken SSIDs after failover', likelihood: 'High', impact: 'High', mitigation: 'Automate nightly config diff check (Catalyst Center / Python Git backup) comparing Tags, WLANs, Certs, and ACLs across DC1 and DC2.' },
          { id: 'R5', risk: 'Unstaggered EIU AP reboot knocks offline an entire branch warehouse simultaneously', likelihood: 'Medium', impact: 'High', mitigation: 'Enforce `50%` or `33%` staggered Flex AP upgrade cohorts (odd/even AP groups) inside scheduled maintenance windows.' }
        ],
        executiveSummary:
          'This C9800 architecture eliminates single points of failure across HQ and 35 distributed branches without deploying costly dedicated controllers at every remote warehouse. Pairing local-DC HA SSO with geographic N+1 DR in `DC2` protects against both chassis faults and regional site outages, DMZ Guest Anchors enforce strict security isolation, and FlexConnect Efficient Image Upgrade slashes WAN download traffic by ~90%+ while rebooting APs in staggered cohorts to sustain continuous operations.',
        validationChecklist:
          '# (Simulated evidence — Failover & EIU Drill Checklist, Device tested: 0)\n' +
          '1. SSO Switchover Drill: Confirm `show redundancy states` = Active/Standby HOT; force switchover and measure client/AP retention.\n' +
          '2. DC1->DC2 DR Simulation: Block CAPWAP from Canary branch to DC1; confirm existing Flex local-switching traffic continues and AP joins DC2 Secondary IP cleanly.\n' +
          '3. DMZ Anchor Check: Confirm `show wireless mobility summary` = Control & Data Up (DTLS) + Guest client acquires DMZ IP with zero internal RFC 1918 reachability.\n' +
          '4. EIU Canary Run: Upgrade 1 pilot branch via EIU cohort (`50%` staggered); verify WAN spike stays bounded and both cohorts rejoin cleanly.'
      }
    },

    // #30 (B12 Capstone 6): Enterprise EAP-TLS Wireless Access with ADCS / SCEP / EST / Intune Certificate Lifecycle
    {
      id: 'arch-wifi-eaptls-nac-pki-lifecycle',
      title: 'Capstone 30: Enterprise EAP-TLS Wireless Access & Automated Certificate Lifecycle (ADCS, SCEP/EST, Intune, ISE/ClearPass & 6 GHz PMF)',
      roleFocus: 'Principal Wireless Security & PKI Architect · Zero-Trust 802.1X, Automated Enrollment, Revocation & Break-Glass',
      businessDrivers:
        'Eliminate fragile password-based PEAP-MSCHAPv2 wireless authentication across 6,500 corporate laptops, mobile devices, and IoT tablets (managed by Microsoft Intune / Jamf / AD GPO) by deploying mutually authenticated **EAP-TLS** on both Cisco ISE and/or HPE Aruba ClearPass, backed by a resilient two-tier PKI (Offline Root CA + Issuing Sub-CAs), automated enrollment (**ADCS Auto-Enrollment, SCEP/NDES, and EST**), strict **6 GHz WPA3/PMF** alignment, and safe break-glass recovery procedures.',
      requirements: [
        'HLD & Two-Tier PKI Trust Architecture: Design an Offline Root CA + dual HA Issuing Sub-CAs (never exposing the Root CA on the network!) defining separate Certificate Templates/Profiles for (a) Domain-joined Windows laptops (ADCS Auto-Enroll + Machine Auth), (b) Cloud-only Entra ID / Intune Windows/iOS/Android endpoints (SCEP via Intune Cloud PKI or NDES Proxy — noting NDES security hardening!), (c) Modern Linux/IoT/OT devices (**EST — Enrollment over Secure Transport** RFC 7030 or ACME where applicable), and (d) ISE/ClearPass **RADIUS Server Certificates** (correct Server Auth EKU + SAN DNS/FQDN).',
        'LLD Identity Mapping, Revocation & TLS 1.3 Framing: Specify exact X.509 attributes (`Subject SAN UPN/DNS/URI`, `EKU Client Auth`, key lengths RSA-2048/3072 or ECDSA P-256 aligned to supplicant compatibility, explicit 12-month or shorter renewal thresholds at 80% lifetime). Compare **CRL Distribution Points (CDP)** vs **OCSP** caching/stapling latency and fail-open vs fail-closed revocation behavior so a CRL HTTP glitch never triggers a company-wide Monday morning Wi-Fi outage! Address EAP-TLS **MTU / RADIUS fragmentation** (`1400 B` framed MTU tuning + RadSec TCP/2083 advantage).',
        'ISE / ClearPass Policy, TEAP & 6 GHz PMF Integration: Design policy evaluation order separating **Device Cert** (pre-logon GPO/VPN/patch access) vs **User+Device Posture/Chaining (TEAP)** vs **Non-802.1X Legacy Quarantine**. Align **WPA3-Enterprise + PMF Required** cleanly for 6 GHz SSIDs (testing mixed OS supplicant behavior including Windows 11, macOS/iOS, Android CA-domain pinning!).',
        'Zero-Outage CA / Certificate Rotation Runbook: Engineer step-by-step rotation sequences for (1) RADIUS Server Certificate renewal (deploy new trust chain to ALL endpoint MDMs **months prior** to swapping active cert!), (2) Issuing Sub-CA rollover, and (3) Emergency Sub-CA compromise revocation without stranding remote workers.',
        'Failure Domains, Break-Glass & Change Governance: Define HA for Sub-CAs, CDP/OCSP HTTP VIPs, NDES/SCEP proxies, and ISE/ClearPass nodes; design an auditable **Break-Glass Procedure** (time-bound emergency wired/isolated SSID fallback or emergency AuthC rule guarded by CAB/SOC alert — never leaving "Allow-All" permanently active!). Provide phased migration waves (PEAP -> Dual-Run -> Pilot EAP-TLS -> Mandatory Cutover -> Retire PEAP), BoM/cost assumptions, Risk Register, and Rollback.',
        'Monitoring, Acceptance SLAs & Executive Summary: Build synthetic 60/30/15-day expiry probes across Root/Sub-CA/RADIUS/NDES certs, CDP freshness checks, handshake latency telemetry, acceptance gates, and a CISO/CIO executive summary quantifying phishing-resistance, helpdesk password-lockout elimination, and renewal automation ROI.'
      ],
      constraints: [
        'No Self-Signed or Unpinned Client Trust: Never instruct endpoints to "ignore server certificate warnings" or skip SAN/CA validation (defeats mutual TLS against Evil Twin APs!).',
        'Root CA Isolation: Keep the Root CA strictly offline in cryptographic HSM/air-gapped storage; never issue end-entity Wi-Fi certificates directly from the Root CA.',
        'Evidence Honesty: Label all simulated OpenSSL verification snippets, RADIUS packet sizes, and policy-trace diagrams as Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Two-Tier PKI + Enrollment Matrix (`ADCS GPO` / `Intune SCEP-NDES` / `EST` / `RADIUS Server Certs`).',
        'ISE / ClearPass EAP-TLS Policy Matrix, 6 GHz PMF Alignment & Zero-Outage Cert Rotation Runbook.',
        'ASCII End-to-End Trust/Auth Flow + Break-Glass SOP + Risk Register + CISO Executive Summary.'
      ],
      gradingRubric: [
        { criterion: 'Two-Tier PKI Design, Automated Enrollment & X.509 Hygiene', weight: '30%', expectation: 'Separates Offline Root vs Sub-CA, matches ADCS/SCEP/EST/Cloud PKI cleanly to device classes, validates SAN/EKU/key-size compatibility, and avoids NDES exposure traps.' },
        { criterion: 'Revocation Resilience (CRL/OCSP), MTU & RadSec Engineering', weight: '25%', expectation: 'Prevents Monday-morning CRL outages via cached/HA CDP+OCSP, sizes EAP-TLS framed-MTU cleanly (or RadSec TCP/2083), and handles TLS 1.3 nuances.' },
        { criterion: '6 GHz PMF, Zero-Outage Cert Rotation & Break-Glass Discipline', weight: '25%', expectation: 'Pushes new CA trust BEFORE server-cert swap, enforces client server-cert validation against Evil Twin attacks, aligns WPA3/PMF, and keeps break-glass auditable & time-boxed.' },
        { criterion: 'Phased PEAP-to-EAP-TLS Rollout, Risks & Executive Summary', weight: '20%', expectation: 'Stages coexistence cleanly with deterministic rollback, monitors 60/30/15d expiry, and articulates clear phishing-resistance & lockout-reduction ROI.' }
      ],
      referenceSolution: {
        hldSummary:
          'Transition all corporate wireless access from PEAP-MSCHAPv2 to **mutually authenticated EAP-TLS** backed by a two-tier Enterprise PKI (`Offline Root CA` + redundant online `Issuing Sub-CAs` behind HA CRL/OCSP HTTP load-balanced VIPs). Match enrollment mechanism strictly to endpoint ownership: ADCS GPO Auto-Enroll (domain Windows), **Intune Cloud PKI or hardened SCEP/NDES** (Entra ID / iOS / Android / macOS), and **EST (RFC 7030)** (modern Linux/embedded OT). Push complete CA trust chains + exact RADIUS FQDN pinning (`ise-auth.corp.example`) via MDM to eliminate Evil-Twin MITM exposure, enforce **WPA3-Enterprise + PMF Required** on 6 GHz, and run **RadSec (TCP/2083)** across WAN links to eliminate UDP RADIUS fragmentation.',
        addressingMatrix: [
          'Synthetic PKI/AAA Endpoints: Offline Root CA (`Lab-Root-CA-01`, 15y air-gapped) -> Sub-CA Pair (`10.210.5.11–.12/24`, 5y), HA CDP/OCSP VIP (`http://pki.corp.example/crl/`, `10.210.5.20`), Intune SCEP Proxy (`198.51.100.50` DMZ app proxy), ISE/ClearPass Auth Nodes (`10.210.10.11–.14/24`)',
          'Template Lifetimes & Renewal: Client Wi-Fi Certs = `1 year` validity (auto-renew at 80% / ~292 days; key RSA-2048/3072 or ECDSA P-256 tested per supplicant); RADIUS Server Certs = `1 year` max (rotate with 60-day trust overlap & 15-day staging soak!).',
          'EAP-TLS Fragmentation Mitigation: Cap RADIUS framed-MTU (`1344–1400 B` typical UDP safe margin) when traversing VPN/CAPWAP/NAT OR eliminate UDP fragmentation entirely with **RadSec (TLS over TCP/2083)**.',
          '6 GHz Profile Standard: `SSID=CORP-6E` -> `WPA3-Enterprise`, `PMF=Required`, `Server Cert Pin=ise-auth.corp.example` (no user prompt/bypass!).',
          'Rollback Anchor: Keep legacy `CORP-PEAP` SSID hidden/scoped only during transition window (hard sunset date!), enabling single-group rollback if an MDM enrollment bug breaks a specific OS wave.'
        ],
        lldChecklist: [
          'Verify Android 11+/iOS/Windows 11 supplicants explicitly populate `Root CA` + `Server Domain Name` in Intune Wi-Fi profile (reject empty "do not validate").',
          'Confirm Certificate EKU contains `Client Authentication (1.3.6.1.5.5.7.3.2)` for endpoints and `Server Authentication (1.3.6.1.5.5.7.3.1)` + matching `SAN DNS` for ISE/ClearPass.',
          'Test **CRL Expiry Simulation** in lab: verify ISE/ClearPass cache behavior & HTTP CDP HA VIP health alerts fire days before `NextUpdate` expires.',
          'Confirm CRL/OCSP checks resolve cleanly WITHOUT internet access for internal hosts and never block **pre-logon** Windows machine auth before VPN comes up.',
          'Document **Break-Glass Activation SOP**: Dual-approval (SOC + NetEng Lead), time-boxed (max 4h), logs every emergency session in SIEM, auto-reverts via ITSM timer.'
        ],
        asciiTopology:
          '# (Simulated evidence — Automated Enterprise EAP-TLS PKI & NAC Flow, Device tested: 0)\n' +
          '  [Offline Root CA (Air-Gapped HSM)] ---> Signs ---> [Online Issuing Sub-CA Pair]\n' +
          '                                                      |         |         |\n' +
          '                     +--------------------------------+         |         +------------+\n' +
          '                     v (ADCS GPO)                               v (Intune SCEP/EST)    v (HTTP VIP)\n' +
          '             [Domain Laptops]                            [Cloud/iOS/Android/IoT]  [HA CDP/OCSP]\n' +
          '                     \\                                          /                       ^\n' +
          '                      +===(802.1X EAP-TLS / 6 GHz WPA3+PMF)====+                        | (Revocation)\n' +
          '                                          v                                             |\n' +
          '                                [WLC / AP / Gateway] ===(RadSec TCP/2083)===> [ISE / ClearPass]\n' +
          '                                                                                     |\n' +
          '                                                         [SIEM: Cert 60/30/15d Probes + Break-Glass]',
        riskRegister: [
          { id: 'R1', risk: 'Expired or unreachable CDP/CRL halts all corporate EAP-TLS authentications simultaneously', likelihood: 'Medium', impact: 'Critical', mitigation: 'Host CDP/OCSP behind redundant HA VIPs, alert at 50% `NextUpdate` remaining, and configure bounded cache/fallback policy aligned with SOC risk acceptance.' },
          { id: 'R2', risk: 'RADIUS server certificate swapped before new Issuing Sub-CA root reaches offline/remote laptops', likelihood: 'High', impact: 'Critical', mitigation: 'Push new CA trust chain via Intune/GPO 60–90 days ahead; verify >=99% MDM receipt compliance before rotating active ISE/ClearPass cert.' },
          { id: 'R3', risk: 'Large TLS 1.3 cert chain exceeds UDP path MTU causing silent EAP-TLS hangs over remote WANs', likelihood: 'High', impact: 'Medium', mitigation: 'Keep cert chains concise (2-tier, avoid bloating SANs), tune framed-MTU conservatively (`<=1380–1400 B`), or transition WAN RADIUS links to RadSec TCP/2083.' },
          { id: 'R4', risk: 'NDES/SCEP web endpoint exposed directly to internet creates high-value PKI attack surface', likelihood: 'Medium', impact: 'High', mitigation: 'Place Intune Connector/App Proxy outbound-only in DMZ or adopt Cloud PKI; enforce challenge password rotation, WAF inspection, and dedicated low-priv service account.' },
          { id: 'R5', risk: 'Unusable break-glass process during PKI outage locks out IT responders themselves', likelihood: 'Low', impact: 'Critical', mitigation: 'Maintain out-of-band isolated recovery admin access, documented CAB dual-key break-glass procedure, and run annual tabletop recovery drills.' }
        ],
        executiveSummary:
          'Migrating 6,500 endpoints from PEAP passwords to automated EAP-TLS removes the enterprise’s #1 wireless credential-theft risk (Evil Twin / NTLM relay) and wipes out recurring helpdesk password-lockout tickets. By combining a strict Offline Root two-tier PKI, zero-touch enrollment tailored to domain/Intune/IoT fleets, HA revocation caching, RadSec transport reliability, and rehearsed break-glass/rotation procedures, security posture jumps materially while reducing manual certificate operations.',
        validationChecklist:
          '# (Simulated evidence — PKI & EAP-TLS Go-Live Gate, Device tested: 0)\n' +
          '1. Chain & EKU Validation: Simulated `openssl verify` confirms Root -> Sub-CA -> Endpoint/RADIUS chain, valid SAN/EKU, and no weak SHA-1/MD5 signatures.\n' +
          '2. Negative Security Test: Client configured with FQDN pinning actively rejects rogue AP presenting valid-chain cert with mismatched SAN.\n' +
          '3. Large-Packet / WAN Test: Confirm EAP-TLS completes reliably over lowest-MTU branch tunnel (UDP fragmented test vs RadSec TCP/2083).\n' +
          '4. Renewal & Expiry Drill: Renew test laptop cert at 80% lifetime seamlessly via SCEP/EST/GPO; verify 60/30/15-day monitoring alert triggers cleanly.'
      }
    }
  ];

  const newPanels = [
    // #64 (B11 Panel 1): Senior Wireless Engineer
    {
      id: 'wifi-panel-senior-wireless-eng',
      title: 'Panel 64 (Timed 60m): Senior Wireless Engineer — RF Fundamentals, C9800/AOS 10 Operations & Roaming Triage',
      roleTarget: 'Senior Wireless Engineer',
      totalDurationMin: 60,
      brief:
        'A 5-round timed technical simulation evaluating hands-on RF design reasoning, Catalyst 9800 / Aruba AOS 10 operational fluency, roaming diagnostics, and calm incident triage. (Synthetic interview practice scenarios — NOT real employer questions.)',
      answer:
        'Strong Senior Wireless Engineers never guess thresholds blindly: they ground link budgets in client sensitivity and noise floor, explain C9800 tag resolution / AOS 10 Group hierarchies precisely, read 802.11 packet reason codes before changing power, test `11k/v/r` against actual endpoint chipsets, and always pair disruptive edits with pre-checks and deterministic rollback.',
      topics: [
        'c9800-tag-resolution',
        'roaming-80211kvr-airmatch-arm',
        'c9800-capwap-phases',
        'aruba-wifi-roaming-80211kvr-tshoot'
      ],
      rounds: [
        {
          round: 1,
          title: 'RF Physics & Realistic Coverage Assumptions',
          durationMin: 12,
          interviewerChallenge: 'A stakeholder insists "-67 dBm everywhere guarantees zero Zoom drops." Push back technically and explain how you define actual site RF targets.',
          expectedSignals: [
            'Explains RSSI alone ignores noise floor, SNR, co-channel interference (CCI), and client-transmit asymmetry (AP louder than phone/scanner).',
            'Qualifies targets by least-capable critical client, building attenuation, and peak airtime contention — never citing universal guarantees.',
            'Separates coverage-driven vs capacity-driven AP spacing cleanly.'
          ]
        },
        {
          round: 2,
          title: 'Controller Control-Plane & Tag/Group Resolution',
          durationMin: 12,
          interviewerChallenge: 'An AP joins a Catalyst 9800 successfully yet broadcasts only GUEST instead of CORP + GUEST. Walk through your exact troubleshooting sequence without rebooting APs.',
          expectedSignals: [
            'Traces AP -> Policy Tag -> WLAN Profile + Policy Profile mapping cleanly (`show ap tag summary`, `show wireless tag policy detailed`).',
            'Checks blast radius (how many APs share the tag!) before mutating a shared profile.',
            'Compares equivalent logic in Aruba Central/AOS 10 Group + SSID scope.'
          ]
        },
        {
          round: 3,
          title: 'Packet-Level Roaming & 802.11k/v/r Triage',
          durationMin: 12,
          interviewerChallenge: 'VoIP calls clip for 2 seconds when users walk past an elevator lobby. What frames do you capture over the air, and what traps do you check first?',
          expectedSignals: [
            'Captures synchronized OTA frames across source + target channels checking Reassoc vs Full EAP auth latency, Retry spikes, and Deauth Reason codes.',
            'Distinguishes sticky-client threshold, missing `11k` neighbor reports, `11r` firmware incompatibility, and RF dead zone inside elevator core.',
            'Tests changes against exact client hardware before rolling fleet-wide.'
          ]
        },
        {
          round: 4,
          title: 'CAPWAP Discovery & DFS Radar Events',
          durationMin: 12,
          interviewerChallenge: 'Half a branch floor suddenly drops off 5 GHz for 60 seconds every afternoon. Explain likely causes and how you confirm DFS vs PoE vs uplink flap.',
          expectedSignals: [
            'Correlates AP event logs for DFS radar detection (Channel Availability Check / channel switch announcements) vs switch inline-power events vs CAPWAP heartbeat loss.',
            'Explains EU ETSI U-NII-2/2e DFS rules and blast radius near airports/weather radars.',
            'Proposes targeted mitigation (channel pool exclusions, non-DFS priority for critical SSIDs) with rollback.'
          ]
        },
        {
          round: 5,
          title: 'Change Safety & Stakeholder Communication',
          durationMin: 12,
          interviewerChallenge: 'Operations demands turning all AP Tx power to max right now to fix complaints. How do you respond in 2 minutes?',
          expectedSignals: [
            'Explains concisely why max Tx power creates worse AP-client asymmetry, sticky clients, and higher CCI across floors.',
            'Offers safe immediate evidence step (telemetry + affected client MACs + targeted OTA check) and reversible Canary adjustment window.'
          ]
        }
      ]
    },

    // #65 (B11 Panel 2): Senior Enterprise Network Engineer — Wireless Focus
    {
      id: 'wifi-panel-senior-enterprise-net',
      title: 'Panel 65 (Timed 60m): Senior Enterprise Network Engineer (Wireless Focus) — PoE, mGig, Switching, VLANs & WAN Integration',
      roleTarget: 'Senior Enterprise Network Engineer (Wireless Focus)',
      totalDurationMin: 60,
      brief:
        'A 5-round timed simulation testing the intersection between campus switching/routing, PoE/mGig physical constraints, FlexConnect/tunneled wireless data paths, and enterprise service dependencies. (Synthetic interview practice scenarios — NOT real employer questions.)',
      answer:
        'A strong Enterprise Network Engineer treats wireless as an integrated end-to-end system: verifying physical Cat6A/PoE/mGig negotiation, splitting APs across redundant IDF switches, protecting MTU across CAPWAP/DTLS/Mobility tunnels, verifying DHCP/DNS/AAA dependencies, and accurately diagnosing whether a complaint lives in RF, LAN switching, firewall, or server.',
      topics: [
        'c9k-poe-standards-lldp-ap',
        'c9k-poe-psu-derating-stackpower',
        'c9k-phy-copper-mgig-tdr',
        'c9800-flex-outage'
      ],
      rounds: [
        {
          round: 1,
          title: 'IEEE 802.3at/bt PoE Power & Silent AP Downgrades',
          durationMin: 12,
          interviewerChallenge: 'New Wi-Fi 6E/7 APs boot cleanly on existing switches, yet users complain of half expected throughput and dead USB IoT dongles. Where do you look first?',
          expectedSignals: [
            'Checks LLDP power negotiation and `show power inline` for silent fallback to 802.3af/at Low Power Mode (disabled 6 GHz/USB or reduced MIMO chains).',
            'Evaluates full switch PSU wattage budget + N+1 loss headroom + ambient closet thermal derating.'
          ]
        },
        {
          round: 2,
          title: 'mGig Cabling, TDR & Odd/Even Switch Diversity',
          durationMin: 12,
          interviewerChallenge: 'Three of 24 ceiling APs drop to 100 Mbps or flap intermittently on 5GBASE-T ports. Outline your L1-to-L2 diagnostic workflow.',
          expectedSignals: [
            'Checks `show interfaces counters errors`, CRC/FCS, speed/duplex auto-neg, cable run length (>90/100 m), Cat5e vs Cat6A spec, and TDR diagnostics.',
            'Highlights AP switch diversity (odd/even APs split across two switches) to avoid whole-floor outage during switch reboot.'
          ]
        },
        {
          round: 3,
          title: 'FlexConnect vs Local Mode & Branch WAN Failure',
          durationMin: 12,
          interviewerChallenge: 'A remote branch loses its WAN circuit for 40 minutes. Predict exactly what happens to existing wireless clients, brand-new logins, and guest traffic.',
          expectedSignals: [
            'Distinguishes FlexConnect Local Switching (existing sessions stay up locally) vs Central Auth (new EAP-TLS fails without local fallback!) vs Guest anchored traffic (drops when tunnel breaks).',
            'Checks local DHCP/DNS survivability versus central DC dependencies.'
          ]
        },
        {
          round: 4,
          title: 'MTU, Fragmentation & Firewall Drops',
          durationMin: 12,
          interviewerChallenge: 'Corporate users connect to Wi-Fi and ping gateways cleanly, yet large HTTPS sites and EAP-TLS logins stall intermittently through the DMZ/WAN. Why?',
          expectedSignals: [
            'Identifies overhead of CAPWAP/DTLS/IPsec/Mobility encapsulation triggering DF-bit fragmentation or black-holed PMTUD.',
            'Mentions TCP MSS clamping, ICMP frag-needed permits, and framed-MTU / RadSec checks.'
          ]
        },
        {
          round: 5,
          title: 'End-to-End Outage Triage ("Wi-Fi Is Down!")',
          durationMin: 12,
          interviewerChallenge: 'Helpdesk escalates "HQ Wi-Fi is down" while wireless Assurance health looks green. Walk through your first 5 checks in priority order.',
          expectedSignals: [
            'Avoids blaming RF immediately: tests DHCP pool exhaustion, DNS latency, ISE/ClearPass reachability, upstream NGFW policy/session exhaustion, and default gateway/VLAN trunk parity.',
            'Separates single-floor vs site-wide vs app-only blast radius immediately.'
          ]
        }
      ]
    },

    // #66 (B11 Panel 3): Network Infrastructure Lead
    {
      id: 'wifi-panel-net-infra-lead',
      title: 'Panel 66 (Timed 60m): Network Infrastructure Lead — Lifecycle Governance, Change Control, Budgets & Cross-Team Execution',
      roleTarget: 'Network Infrastructure Lead',
      totalDurationMin: 60,
      brief:
        'A 5-round timed simulation evaluating engineering leadership: prioritizing aging wireless estates, governing multi-site change windows, handling executive pushback, balancing PoE/AP refresh budgets, and building reliable runbooks. (Synthetic interview practice scenarios — NOT real employer questions.)',
      answer:
        'Strong Infrastructure Leads connect wireless architecture to business risk, operational repeatability, and financial honesty: sequencing pilots before mass upgrades, defending maintenance windows with data, preventing alert fatigue across NOC/plant teams, refusing to drop security/rollback gates under schedule pressure, and mentoring engineers around repeatable evidence-based workflows.',
      topics: [
        'c9800-sso-gate',
        'catc-assurance-wireless-roaming-icap-sensors',
        'aruba-central-vs-airwave-ops',
        'cisco-ise-vs-aruba-clearpass'
      ],
      rounds: [
        {
          round: 1,
          title: 'Prioritizing 50 Sites on a Constrained CapEx Budget',
          durationMin: 12,
          interviewerChallenge: 'You only have CapEx to refresh 40% of aging APs and switches this fiscal year. How do you rank sites objectively for the VP?',
          expectedSignals: [
            'Scores sites by EoS/EoL security exposure, revenue/plant downtime impact, ticket/retry density, and PoE/mGig blocking dependencies.',
            'Communicates deferred-site residual risks transparently instead of pretending nothing breaks.'
          ]
        },
        {
          round: 2,
          title: 'Managing a Botched Upgrade Window & Rollback Decision',
          durationMin: 12,
          interviewerChallenge: 'Halfway through a weekend WLC/AP upgrade, 20% of warehouse scanners refuse to reconnect and the business opens in 3 hours. Decide: troubleshoot forward or roll back?',
          expectedSignals: [
            'Sets a hard rollback deadline ahead of shift opening (stop-the-line gate), preserving deterministic rollback rather than gambling on unknown root cause.',
            'Runs blameless post-incident review improving pre-cutover client compatibility matrix.'
          ]
        },
        {
          round: 3,
          title: 'RACI, Plant IT Hand-Off & Operational Ownership',
          durationMin: 12,
          interviewerChallenge: 'Global NetOps blames local site IT for bad cabling while site IT blames global RF configs. How do you fix cross-team accountability?',
          expectedSignals: [
            'Defines clear L1/L2/L3 demarcation matrix (cable/PoE/mounting vs RF/controller/NAC), standardized NetBox/CMDB records, and shared pre-dispatch evidence checklists.'
          ]
        },
        {
          round: 4,
          title: 'Executive Pushback on Survey & Pilot Time',
          durationMin: 12,
          interviewerChallenge: 'A Plant Manager asks to skip APoS and pilot testing to save 3 weeks on a factory opening schedule. Respond diplomatically with concrete risk trade-offs.',
          expectedSignals: [
            'Quantifies cost of post-fit-out lift rentals, rework downtime, and stopped lines vs 2–3 week validation investment.',
            'Offers pragmatic parallelization (office floors while high-bay racking completes) without cutting safety/validation corners.'
          ]
        },
        {
          round: 5,
          title: 'KPI Reporting & Honest Automation ROI',
          durationMin: 12,
          interviewerChallenge: 'How do you present quarterly wireless health and automation savings to leadership without cherry-picking green dashboards?',
          expectedSignals: [
            'Reports honest user-impact metrics (failed auth rate, roam/reconnect tail latency, site outages, EoL exposure, real hours saved with synthetic baselines clearly noted).',
            'Never fabricates ROI percentages or hides recurring problem sites behind fleet averages.'
          ]
        }
      ]
    },

    // #67 (B11 Panel 4): Wireless Architect
    {
      id: 'wifi-panel-wireless-architect',
      title: 'Panel 67 (Timed 60m): Wireless Architect — EU Wi-Fi 6E/7, Capacity Modeling, Multi-DC HA & Vendor Trade-Offs',
      roleTarget: 'Wireless Architect',
      totalDurationMin: 60,
      brief:
        'A 5-round timed simulation testing Principal-level architectural judgment: EU 6 GHz LPI physics, dense-capacity math, HA SSO vs N+1 DR controller topologies, vendor trade-offs (Cisco vs Aruba), and Architecture Decision Record defense. (Synthetic interview practice scenarios — NOT real employer questions.)',
      answer:
        'Wireless Architects make defensible trade-offs under real physical, regulatory, and budget constraints: calculating airtime with real protocol overhead, separating EU 5945–6425 MHz LPI from US marketing specs, rejecting blind 160/320 MHz channel designs, distinguishing local HA SSO from geographic DR, and producing clear ADRs balancing operational simplicity against lock-in.',
      topics: [
        'wifi6e-7-rf-design',
        'cisco-c9800-ha-rrm',
        'c9800-six-discovery',
        'aos10-bucket-map'
      ],
      rounds: [
        {
          round: 1,
          title: 'EU 6 GHz LPI Physics & Channel Width Math',
          durationMin: 12,
          interviewerChallenge: 'A vendor sales deck proposes 160 MHz / 320 MHz channels everywhere in a 6-floor EU HQ for "multi-gig Wi-Fi." Tear down that design quantitatively.',
          expectedSignals: [
            'Cites EU lower 6 GHz LPI = **5945–6425 MHz (480 MHz)** -> zero room for reusable 320 MHz, only 3×160 MHz (catastrophic floor-to-floor CCI), vs **6×80 MHz** or **12×40 MHz**.',
            'Explains PSD benefits, indoor-only rules, and free-space path loss delta vs 5 GHz.'
          ]
        },
        {
          round: 2,
          title: 'Wi-Fi 7 MLO Reality & 6 GHz Client Discovery',
          durationMin: 12,
          interviewerChallenge: 'Explain realistic expectations for Wi-Fi 7 MLO in a mixed enterprise fleet and how you ensure 6E/7 clients actually find 6 GHz quickly.',
          expectedSignals: [
            'Separates true STR (simultaneous transmit/receive) vs eMLSR clients and mixed legacy airtime impacts.',
            'Covers RNR in 2.4/5 GHz beacons, PSC alignment, mandatory WPA3/PMF/OWE, and roaming scan behavior.'
          ]
        },
        {
          round: 3,
          title: 'HA SSO vs Geographic N+1 DR & Guest Anchors',
          durationMin: 12,
          interviewerChallenge: 'Why is stretching a single C9800 HA SSO pair across two cities 150 km apart usually wrong compared to local HA + N+1 DR?',
          expectedSignals: [
            'Addresses RP latency/jitter, L2 failure-domain coupling, split-brain risk during WAN flaps, and cleaner independent upgrade/DR boundaries via Primary/Secondary controller discovery.',
            'Positions DMZ Guest Anchors with encrypted mobility tunnels clearly.'
          ]
        },
        {
          round: 4,
          title: 'On-Premises Controller vs Cloud-Managed Architecture',
          durationMin: 12,
          interviewerChallenge: 'Advise a regulated multinational choosing between Cisco C9800 + Catalyst Center vs HPE Aruba Central AOS 10. Stay vendor-neutral.',
          expectedSignals: [
            'Weighs data residency / air-gap requirements, local appliance maintenance overhead, SaaS velocity, license models, existing switching/NAC footprint, and team skillsets objectively.'
          ]
        },
        {
          round: 5,
          title: 'Whiteboard ADR Defense & Non-Functional Requirements',
          durationMin: 12,
          interviewerChallenge: 'Defend one architectural compromise you would document openly in an ADR (e.g., AP count vs cost, 40 vs 80 MHz, Flex vs Tunneled).',
          expectedSignals: [
            'Frames Decision, Options Considered, Trade-offs Accepted, Explicit Assumptions, Revisit Triggers, and measurable Validation Criteria.'
          ]
        }
      ]
    },

    // #68 (B11 Panel 5): Industrial Network Engineer
    {
      id: 'wifi-panel-industrial-net-eng',
      title: 'Panel 68 (Timed 60m): Industrial Network Engineer — High-Bay Warehouses, EMI, AGVs, Legacy Scanners & IEC 62443 Safety',
      roleTarget: 'Industrial Network Engineer',
      totalDurationMin: 60,
      brief:
        'A 5-round timed simulation focused on harsh manufacturing and logistics wireless environments: steel multipath, welding EMI, AGV roaming, NEMA/ATEX hardware, thermal IDF limits, and Purdue/IEC 62443 boundaries. (Synthetic interview practice scenarios — NOT real employer questions.)',
      answer:
        'Industrial Network Engineers put human safety and line continuity above wireless elegance: never putting SIL/E-stop interlocks on Wi-Fi, respecting directional antenna beamwidths for 12–16 m ceilings, planning for full-rack vs empty-rack RF differences, testing legacy scanners with exact driver builds, and isolating OT conduits strictly.',
      topics: [
        'aruba-ekahau-warehouse-rf',
        'ot-purdue-iec62443-conduits',
        'c9k-sec-ot-industrial-switching',
        'ise-ot-manufacturing-ics-nac-safety'
      ],
      rounds: [
        {
          round: 1,
          title: 'Safety Boundaries & IEC 62443 / Purdue Conduits',
          durationMin: 12,
          interviewerChallenge: 'A robotics integrator asks to run wireless E-stop interlocks over your new plant Wi-Fi 6 network to save cable tray cost. Answer firmly and explain the architecture.',
          expectedSignals: [
            'Firmly refuses placing SIL/E-stop safety loops on standard 802.11 (non-deterministic contention/interference); keeps safety strictly hardwired/certified fail-safe.',
            'Enforces Purdue L2/L3 firewall conduits isolating AGV/MES telemetry from corporate user Wi-Fi.'
          ]
        },
        {
          round: 2,
          title: 'High-Bay Multipath, External Antennas & Crane Clearance',
          durationMin: 12,
          interviewerChallenge: 'Ceiling height is 15 meters with overhead bridge cranes and steel shelving. Why do standard internal-omni APs fail, and how do you mount properly?',
          expectedSignals: [
            'Explains wide omni upward waste, metallic reflection multipath, crane RF shadowing, and mechanical vibration/collision hazard.',
            'Selects external directional patch/narrow-beam antennas, vibration-safe brackets, and IP67/NEMA enclosures where dust/washdown exists.'
          ]
        },
        {
          round: 3,
          title: 'Welding EMI, Empty-vs-Full Warehouse & Spectrum Analysis',
          durationMin: 12,
          interviewerChallenge: 'Your post-install survey passed in an empty new warehouse, yet AGVs stall daily after inventory arrives and stamping lines start. What changed?',
          expectedSignals: [
            'Accounts for pallet/liquid/metal absorption changing attenuation drastically once loaded, plus transient impulse EMI from welding/VFDs not captured during empty daytime walk.',
            'Recommends loaded-rack re-survey + peak-production spectrum analyzer capture.'
          ]
        },
        {
          round: 4,
          title: 'Legacy Non-802.1X Scanners & Torque Tools',
          durationMin: 12,
          interviewerChallenge: '80 older handheld scanners and torque controllers cannot run EAP-TLS or WPA3. How do you onboard them without exposing the plant?',
          expectedSignals: [
            'Segments into tight dedicated OT VLANs with peer-blocking/ACL whitelisting strictly to MES/WMS IPs and ports, monitoring anomalies via profiling/IDS.',
            'Tracks explicit exception risk acceptance + hardware refresh timeline.'
          ]
        },
        {
          round: 5,
          title: 'IDF Environmental & Shift-Safe Maintenance',
          durationMin: 12,
          interviewerChallenge: 'A plant IDF reaches 48 °C every July and serves 24x7 shifts. How do you prevent switch/PoE failures and schedule patches safely?',
          expectedSignals: [
            'Specifies extended-temp industrial switches or filtered cooling + UPS runtime + thermal telemetry alerts.',
            'Uses odd/even AP switch diversity and planned shift-changeover cohorts for zero line-stop maintenance.'
          ]
        }
      ]
    },

    // #69 (B11 Panel 6): Global Network Operations Engineer
    {
      id: 'wifi-panel-global-netops-eng',
      title: 'Panel 69 (Timed 60m): Global Network Operations Engineer — Multi-Site Fleet Upgrades, Alert Hygiene & Fast Remote Triage',
      roleTarget: 'Global Network Operations Engineer',
      totalDurationMin: 60,
      brief:
        'A 5-round timed simulation testing multi-site operations across 50 distributed sites / time zones: FlexConnect EIU / AOS 10 staged upgrades, alert-storm suppression, remote packet capture without flying on-site, and DR verification. (Synthetic interview practice scenarios — NOT real employer questions.)',
      answer:
        'Global NetOps Engineers scale themselves through automation, telemetry hygiene, and repeatable runbooks: preventing alert storms via parent-child suppression, staging image upgrades over slow WANs via EIU/pre-staging, running remote captures/ICAP/packet traces reliably, enforcing country-code & NTP/DNS health checks, and distinguishing real P1 outages from false-green or false-red monitoring noise.',
      topics: [
        'catc-assurance-wireless-roaming-icap-sensors',
        'aos10-dmo-load',
        'aos8-power-evidence',
        'aruba-central-hierarchy-multi-edit'
      ],
      rounds: [
        {
          round: 1,
          title: 'Alert-Storm Suppression Across 50 Sites',
          durationMin: 12,
          interviewerChallenge: 'One plant IDF switch loses power and PagerDuty fires 48 separate "AP Down" P1 pages in 90 seconds. Redesign the alerting pipeline.',
          expectedSignals: [
            'Implements parent-child topology correlation (collapsing downstream AP alarms beneath root switch/WAN loss into one enriched incident).',
            'Routes enriched site owner/runbook metadata cleanly with deduplication windows.'
          ]
        },
        {
          round: 2,
          title: 'Upgrading 1,500 Remote APs Over 50–100 Mbps WANs',
          durationMin: 12,
          interviewerChallenge: 'You must upgrade 1,500 branch APs across 10 countries without saturating daytime business WANs or taking down whole warehouses. Design the workflow.',
          expectedSignals: [
            'Separates QoS-throttled daytime pre-staging / FlexConnect EIU master-subordinate distribution from tight staggered night reboot cohorts (`odd/even` APs).',
            'Defines stop-the-line failure thresholds and retains inactive images for fast rollback.'
          ]
        },
        {
          round: 3,
          title: 'Remote Diagnostics Without Flying On-Site',
          durationMin: 12,
          interviewerChallenge: 'A remote warehouse in another country reports random drops at 02:00 local time. How do you collect actionable RF/802.11 evidence remotely?',
          expectedSignals: [
            'Leverages remote controller client traces, ICAP/intelligent capture on APs, spectrum snapshots, dedicated wireless sensors, AAA logs, and NTP-synced timestamps.',
            'Separates device-specific firmware issues from AP/channel events.'
          ]
        },
        {
          round: 4,
          title: 'Config Drift & Multi-Region Template Governance',
          durationMin: 12,
          interviewerChallenge: 'A regional engineer hot-fixed a branch RF profile directly on the device, silently breaking standardization. How do you detect and prevent drift?',
          expectedSignals: [
            'Uses Git/SSOT intended state + nightly compliance drift diffs (Catalyst Center / Aruba Central MultiEdit / API checks) with preview-diff RBAC gates.',
            'Documents emergency break-fix reconciliation back into global templates.'
          ]
        },
        {
          round: 5,
          title: 'Time-Zone / Regulatory / Dependency Checks',
          durationMin: 12,
          interviewerChallenge: 'Which four "invisible" dependencies silently break global wireless operations right before a Monday morning shift?',
          expectedSignals: [
            'Identifies expiring RADIUS/WLC/MDM certificates, NTP skew (breaks Kerberos/RADIUS/log correlation!), DNS resolution gaps, and DHCP scope exhaustion / country-code mismatches.'
          ]
        }
      ]
    },

    // #70 (B11 Panel 7): Cisco & Aruba Migration Engineer
    {
      id: 'wifi-panel-cisco-aruba-migration',
      title: 'Panel 70 (Timed 60m): Cisco & Aruba Migration Engineer — AOS 8/10, C9800 Parity, Coexistence & Zero-Drama Cutover',
      roleTarget: 'Cisco & Aruba Migration Engineer',
      totalDurationMin: 60,
      brief:
        'A 5-round timed simulation covering real-world brownfield migrations between Cisco C9800/ISE and HPE Aruba AOS 8/10/Central + ClearPass: feature-parity mapping, coexistence RF traps, pre-staged logistics, and instant rollback execution. (Synthetic interview practice scenarios — NOT real employer questions.)',
      answer:
        'Migration specialists eliminate overnight surprises through obsessive pre-work: building row-by-row AP/tag/role parity tables, preserving PKI roots for zero-touch endpoint transition, avoiding unvalidated mixed-vendor same-SSID coexistence, auditing PoE/mGig before hanging APs, and rehearsing reversible cutbacks under realistic timeboxes.',
      topics: [
        'wireless-tshoot-aos10-migration',
        'aos10-mixed-collision',
        'aos8-effective-config',
        'wireless-security-pef-dpi-cpsec'
      ],
      rounds: [
        {
          round: 1,
          title: 'Cisco Tag/Flex/ISE → Aruba AOS 10/ClearPass Translation',
          durationMin: 12,
          interviewerChallenge: 'Translate a Cisco Policy Tag + FlexConnect Local Switching + ISE dACL setup cleanly into Aruba AOS 10 + Central Groups + ClearPass.',
          expectedSignals: [
            'Maps Bridged vs Tunneled forwarding explicitly, translates dACLs/SGTs to Aruba PEF/User Roles, and notes dynamic segmentation / GW differences cleanly.',
            'Addresses AOS 8 vs AOS 10 mixed-mode / upgrade gotchas.'
          ]
        },
        {
          round: 2,
          title: 'Mixed-Vendor Coexistence & Same-SSID Trap',
          durationMin: 12,
          interviewerChallenge: 'Management wants half of Floor 3 swapped to Aruba tonight and the other half next week broadcasting the SAME corporate SSID. Flag the risks.',
          expectedSignals: [
            'Warns of failed cross-vendor fast roaming/PMK drops, AirMatch vs Cisco RRM channel fighting, and asymmetric Tx sticky clients.',
            'Proposes clean RF-zone cutover boundary, disjoint temporary channel plan, or validated pilot test before overlap.'
          ]
        },
        {
          round: 3,
          title: 'Zero-Touch Endpoint Cert Continuity',
          durationMin: 12,
          interviewerChallenge: 'How do you move 4,000 corporate laptops from Cisco ISE to Aruba ClearPass without forcing users to re-enroll certificates or re-type passwords?',
          expectedSignals: [
            'Reuses the same Enterprise Sub-CA chain, aligns ClearPass RADIUS Server Cert SAN/EKU/FQDN (or updated MDM trust overlap), and validates AD/Entra identity attributes ahead of cutover.'
          ]
        },
        {
          round: 4,
          title: 'Pre-Staging, Serial Logistics & Cutover Night Rhythm',
          durationMin: 12,
          interviewerChallenge: 'You have a 4-hour overnight window to swap 60 APs in a busy distribution center. How do you maximize success before 22:00 arrives?',
          expectedSignals: [
            'Pre-claims serials in Central, pre-downloads firmware, prints mount-ID box labels, verifies switchport PoE/VLAN configs `T-14d`, and keeps old APs mapped for instant drop-back.'
          ]
        },
        {
          round: 5,
          title: 'Decommission Gate & Rollback Discipline',
          durationMin: 12,
          interviewerChallenge: 'When do you finally power off the legacy Cisco C9800 cluster and wipe old switchport descriptions?',
          expectedSignals: [
            'Only after final wave passes its agreed soak window (e.g., 14 days), ticket baseline matches or beats pre-migration, shadow IoT devices are reconciled, and NetBox/asset inventory matches every physical serial.'
          ]
        }
      ]
    },

    // #71 (B11 Panel 8): Network Security & NAC Engineer
    {
      id: 'wifi-panel-security-nac-wireless',
      title: 'Panel 71 (Timed 60m): Network Security & NAC Engineer — EAP-TLS, PKI Automation, 6 GHz WPA3/PMF & Break-Glass Defense',
      roleTarget: 'Network Security & NAC Engineer',
      totalDurationMin: 60,
      brief:
        'A 5-round timed simulation probing deep wireless security engineering: Evil Twin resistance, automated ADCS/SCEP/EST certificate lifecycles, CRL/OCSP resilience, EAP-TLS fragmentation/RadSec, 6 GHz WPA3/PMF rules, and auditable break-glass recovery. (Synthetic interview practice scenarios — NOT real employer questions.)',
      answer:
        'Security & NAC Engineers balance uncompromising cryptographic integrity against operational survivability: pinning RADIUS server certs strictly against Evil Twin attacks, automating short-lived client certs via SCEP/EST/GPO, preventing Monday-morning CRL outages, using RadSec to kill UDP fragmentation, validating 6 GHz PMF/OWE cleanly, and designing dual-approved time-boxed break-glass procedures.',
      topics: [
        'nac-eap-tls-mutual-auth-tls13',
        'svc-pki-eap-tls-adcs-intune-nac',
        'nac-radsec-dtls-radius-tls2083',
        'ise-cert-renew-zero-outage-rotation'
      ],
      rounds: [
        {
          round: 1,
          title: 'Defeating Evil Twin APs & PEAP Credential Theft',
          durationMin: 12,
          interviewerChallenge: 'Explain why PEAP-MSCHAPv2 still fails against an Evil Twin if clients skip validation, and exactly what settings in EAP-TLS close that gap.',
          expectedSignals: [
            'Explains rogue AP credential/hash harvesting vs mutual certificate authentication.',
            'Enforces explicit MDM configuration pinning BOTH trusted Enterprise Root/Sub-CA AND exact RADIUS server SAN FQDN (disabling user click-through prompts).'
          ]
        },
        {
          round: 2,
          title: 'Automated Enrollment: ADCS vs SCEP/NDES vs EST',
          durationMin: 12,
          interviewerChallenge: 'Map certificate enrollment protocols cleanly across (a) domain Windows laptops, (b) Intune-managed iOS/Android, and (c) Linux/embedded OT sensors. Highlight NDES risks.',
          expectedSignals: [
            'ADCS GPO Auto-Enroll (domain), Intune Cloud PKI or hardened SCEP/NDES Proxy (cloud/mobile), EST RFC 7030 (modern Linux/IoT).',
            'Flags exposed NDES risks and places proxy outbound-only with challenge hardening / WAF.'
          ]
        },
        {
          round: 3,
          title: 'CRL/OCSP Outages, TLS 1.3 & RadSec Transport',
          durationMin: 12,
          interviewerChallenge: 'An HTTP CRL server rebooted Monday at 07:30 and 3,000 laptops failed Wi-Fi login. Diagnose why and architect resilient transport + revocation.',
          expectedSignals: [
            'Addresses single-point CDP failure, `NextUpdate` monitoring, HA load-balanced CDP/OCSP VIPs, and realistic fail-policy discussions with SOC.',
            'Explains UDP EAP-TLS fragmentation (large cert chains) and why RadSec (TCP/2083 TLS) fixes remote WAN drops.'
          ]
        },
        {
          round: 4,
          title: 'Zero-Outage Issuing Sub-CA & Server Cert Rotation',
          durationMin: 12,
          interviewerChallenge: 'Your RADIUS server certificate expires in 45 days and you are migrating to a new Issuing Sub-CA. Sequence every step so zero laptops drop off.',
          expectedSignals: [
            'Steps: (1) Publish new Root/Sub-CA chain to ALL MDMs/GPOs first; (2) Wait for >=99% endpoint receipt; (3) Test on Canary PSN/SSID; (4) Swap active cert with old CA still trusted; (5) Decommission old CA post-soak.'
          ]
        },
        {
          round: 5,
          title: '6 GHz WPA3/PMF & Auditable Break-Glass',
          durationMin: 12,
          interviewerChallenge: 'What security mandates apply strictly to 6 GHz Wi-Fi, and how do you design break-glass wireless recovery without creating a permanent backdoor?',
          expectedSignals: [
            '6 GHz mandates WPA3 (Enterprise/SAE) + PMF Required (or OWE for open/guest — zero legacy cleartext/WPA2).',
            'Break-glass requires dual approval, strict time-box (e.g., max 4h), full SIEM logging, isolated scope, and rehearsed auto-revert.'
          ]
        }
      ]
    }
  ];

  archList.push(...newAssignments);
  panels.push(...newPanels);
})();
