// Batch 5A Stream 5:
// +1 Enterprise Architecture Assignment (#9: C9500-48Y4C SVL & Routed L3 ECMP Campus Core Capstone)
// +1 Multi-Wave Migration Project (#9: 50-Site, 2,000-Switch Catalyst 9200/9300/9500 IOS-XE Firmware Campaign)
// +1 Flawed Configuration Review (#6: C9500 SVL, C9300 xFSU Readiness & Industrial First-Hop Security Audit)
// +6 Timed Cisco Expert INTERVIEW_PANELS (Panels 40-45)
// 100% offline file:// compatible; synthetic RFC 1918/5737 addressing only; zero fetch() or ES module imports.
(() => {
  'use strict';

  window.ARCHITECTURE_ASSIGNMENTS = window.ARCHITECTURE_ASSIGNMENTS || [];
  window.MIGRATION_PROJECTS = window.MIGRATION_PROJECTS || [];
  window.CONFIG_REVIEWS = window.CONFIG_REVIEWS || [];
  window.INTERVIEW_PANELS = window.INTERVIEW_PANELS || [];

  window.ARCHITECTURE_ASSIGNMENTS.push({
    id: 'arch-cisco-c9500-campus-modernization',
    title: 'Campus Core Modernization Capstone: Legacy Dual-Box Core -> 2x Catalyst 9500-48Y4C SVL (with Routed L3 ECMP Alternative)',
    roleFocus: 'Principal Cisco Campus Network Architect · Catalyst 9500-48Y4C & IOS-XE 17.15',
    businessDrivers:
      'Replace an end-of-support legacy dual-box campus core (aging 4500/6500-class VSS or dual-box HSRP/STP core) serving 24 IDF access closets (~2,200 endpoints, Wi-Fi 6E/7 APs, VoIP, server racks, and OT cells) with two Cisco Catalyst 9500-48Y4C switches running IOS-XE 17.15 in Install mode (Network Advantage, UADP 3.0 ASIC). Eliminate active/standby HSRP bottlenecks and Spanning-Tree blocked uplinks while explicitly documenting when to pivot to an Alternative Routed L3 ECMP Core with zero shared control plane.',
    requirements: [
      'Primary Core Platform Baseline: Deploy 2x Cisco Catalyst `C9500-48Y4C` (`48x 1/10/25G SFP28` + `4x 40/100G QSFP28`, UADP 3.0 ASIC, dual redundant power supplies on diverse A/B feeds) running `IOS-XE 17.15` in `Install` mode (`boot system flash:packages.conf`, `Network Advantage` license). Configure explicit StackWise Virtual election priority (`switch 1 priority 15`, `switch 2 priority 14`), `stackwise-virtual domain 20`, and reserve `VLAN 4094` globally for SVL IPC.',
      'Exact Port Allocation & Diverse Cabling: Assign `HundredGigE1/0/49-50` and `HundredGigE2/0/49-50` (200G logical `stackwise-virtual link 1` bundle) across physically diverse dark-fiber paths; assign `TwentyFiveGigE1/0/47-48` and `TwentyFiveGigE2/0/47-48` as dedicated direct point-to-point Fast Hello DAD links (`stackwise-virtual dual-active-detection`) excluding intermediate L2 switches, user traffic, and unsupported BFD DAD claims; allocate `1/0/1-24` & `2/0/1-24` for split LACP `mode active` MEC uplinks to `C9300`/`C9300X` IDFs (plus optional ePAgP DAD trust on an eligible downstream Cisco MEC), `1/0/25-32` & `2/0/25-32` for dual-homed server/storage LACP trunks, `1/0/33-38` & `2/0/33-38` for Active/Passive NGFW HA transit SVIs/L3 handoffs, `1/0/39-40` & `2/0/39-40` for WAN/SD-WAN Edge, `1/0/41-46` spare/SPAN/test, and `Mgmt0` (`VRF Mgmt-intf`) for isolated OOB SSH/TACACS+/gNMI/Syslog.',
      'Routing Convergence & HSRP Removal (SVL Option): Terminate campus Corp, Voice, Wi-Fi, Guest, and Printer SVIs directly on the unified SVL logical core, removing HSRP/VRRP timers and standby gateway asymmetry; peer northbound with Active/Passive NGFWs (`AS 65200`) and WAN Edge (`AS 65300`) using `OSPF Area 0` (`network point-to-point`, `BFD 100ms x 3`, `nsf cisco`) or `eBGP` (`AS 65100`) anchored on `Loopback0`.',
      'Explicit Alternative Architecture — Routed L3 Core Option (L3 ECMP / OSPF / BGP + Zero Shared Control Plane): Document a full alternative design running `CORE-1` and `CORE-2` as completely independent IOS-XE 17.15 control planes (`no stackwise-virtual`) connected via `/31` routed point-to-point links (`10.252.x.y/31`) to `C9300`/`C9300X` IDF stacks (`Network Advantage` required at IDF for full OSPF/BGP routed access). Compare shared control-plane blast radius, serial non-ISSU upgrades, L2 stretch restrictions, and IDF licensing against the SVL primary design.',
      'L2/L1 Hygiene & First-Hop Security: Enforce `MSTP` (or `Rapid-PVST+` with deterministic Core Priority `4096`), `Root Guard` on core-to-IDF trunks, `UDLD aggressive` on all fiber pairs, `lacp rate normal` on ISSU/xFSU links, and `DHCP Snooping` + `DAI` + `IPSG` on access closets with explicit static ARP ACL exemptions for non-DHCP OT/PLC endpoints.'
    ],
    constraints: [
      'Catalyst 9000 SVL Hardware & IOS-XE 17.15 Rules: `1G` interfaces, breakout cables, and `SFP-10G-T-X` copper transceivers are NOT supported as SVL members; Fast Hello DAD links MUST be direct physical Ethernet links between Switch 1 and Switch 2 (never traverse an intermediate L2 switch, and never claim IP BFD as SVL DAD on Catalyst 9000); `VLAN 4094` must stay reserved on `C9500-48Y4C`.',
      'Physical Conduit Diversity: Never route `Hu1/0/49-50` SVL fibers and `Twe1/0/47-48` Fast Hello DAD fibers through the same physical riser or patch cassette—simultaneous loss of all SVL and all DAD paths triggers an undetected dual-active split-brain.',
      'Maintenance Window & Upgrade Discipline: Cutover windows are capped at 2 hours with `<30 min` rollback; SVL core upgrades use staged 3-step `install add ...` -> `install activate issu` -> verify -> `install commit` (`<200 ms` SSO switchover), whereas the Routed L3 ECMP alternative executes independent serial cold reloads (`install add ... activate commit`) with zero shared-control-plane outage.'
    ],
    deliverables: [
      'Architecture Decision Record (ADR) comparing Primary `2x C9500-48Y4C SVL` vs Alternative `2x C9500-48Y4C Routed L3 ECMP` across failure blast radius, IDF licensing (`Network Essentials` vs `Network Advantage`), dual-homed server L2 MEC needs, convergence times, and upgrade cadence.',
      'Exact `C9500-48Y4C` Port Allocation Map (`1/0/1-50` & `2/0/1-50` + `Mgmt0`), optic SKU/DOM specification, and diverse dark-fiber duct diagram.',
      'Complete Campus IPAM, VLAN (`VLAN 4094` IPC reserved), SVI / Anycast vs `/31` P2P Addressing Matrix, OSPF+BFD / eBGP peering plan, and HSRP retirement procedure.',
      'Failure-Domain & Acceptance Test Runbook proving single 100G SVL loss, dual-SVL DAD Recovery Mode isolation, IDF LACP MEC failover, NGFW HA switchover, and Routed L3 ECMP `/31` failover.'
    ],
    gradingRubric: [
      {
        criterion: 'C9500-48Y4C SVL & Port Allocation Accuracy',
        weight: '30%',
        expectation: 'Correctly places `Hu1-2/0/49-50` on diverse 100G SVL paths, `Twe1-2/0/47-48` on direct Fast Hello DAD (no intermediate switch or BFD DAD), reserves `VLAN 4094`, avoids `1G`/`SFP-10G-T-X`/breakout SVL traps, and splits IDF/server/NGFW LACP MECs symmetrically across chassis 1 and 2.'
      },
      {
        criterion: 'Routing Convergence & HSRP Elimination',
        weight: '25%',
        expectation: 'Retires legacy HSRP/VRRP on SVL SVIs cleanly, tunes `OSPF Area 0` (`point-to-point`) + `BFD` (`100ms x 3`) and `eBGP` toward NGFW HA/WAN, sets deterministic STP Root (`4096`) + `Root Guard` + `UDLD aggressive`, and configures `lacp rate normal`.'
      },
      {
        criterion: 'Alternative Routed L3 ECMP Option & ADR Rigor',
        weight: '25%',
        expectation: 'Delivers a thorough independent-control-plane Routed L3 ECMP blueprint (`/31` P2P links, `C9300` `Network Advantage` L3 access, OSPF/BGP ECMP, serial zero-shared-fate upgrades) with honest pros/cons vs SVL.'
      },
      {
        criterion: 'Cutover Safety, Telemetry & Validation',
        weight: '20%',
        expectation: 'Mandates `IOS-XE 17.15` `Install` mode (`packages.conf`), `VRF Mgmt-intf` OOB isolation, explicit `<30 min` rollback triggers, and repeatable `Simulated evidence` checks across SVL, DAD, and ECMP failure domains.'
      }
    ],
    referenceSolution: {
      hldSummary:
        'Primary Blueprint (`2x C9500-48Y4C SVL`, `IOS-XE 17.15` `Install` mode, `Network Advantage`): Switch 1 (`priority 15`) and Switch 2 (`priority 14`) form `stackwise-virtual domain 20` over 2x diverse `100G` links (`Hu1/0/49-50` <-> `Hu2/0/49-50`, `200G` bundle), guarded by 2x direct point-to-point `25G` Fast Hello DAD links (`Twe1/0/47-48` <-> `Twe2/0/47-48`) plus optional ePAgP DAD trust on an eligible Cisco MEC, with `VLAN 4094` globally reserved for IPC. Unified SVIs replace legacy HSRP, while northbound `OSPF Area 0` + `BFD` (`100ms x 3`) and `eBGP` (`AS 65100`) connect Active/Passive NGFWs (`AS 65200`) and WAN (`AS 65300`). Alternative Routed L3 ECMP Option: Disable SVL entirely (`CORE-1` `AS 65101`, `CORE-2` `AS 65102`), deploy `/31` routed links (`10.252.x.y/31`) down to `C9300`/`C9300X` `Network Advantage` IDF stacks hosting local SVIs (or EVPN overlay), eliminating shared IOS-XE control-plane fate and SVL/DAD split-brain risk while trading away native cross-core L2 MEC and requiring `Network Advantage` on IDFs.',
      addressingMatrix: [
        'C9500-48Y4C Port Map (Each Chassis 1 & 2): 1-24 IDF MECs (SFP28/SFP+) | 25-32 Server/Storage MECs | 33-38 NGFW HA Transit | 39-40 WAN/SD-WAN | 41-46 Spare/SPAN | 47-48 Direct Fast Hello DAD (Twe) | 49-50 100G SVL Bundle (Hu) | Mgmt0 OOB (VRF Mgmt-intf)',
        'SVL Control & Licensing: Domain 20 | Switch 1 Prio 15 / Switch 2 Prio 14 | IOS-XE 17.15 Install (packages.conf) | Network Advantage | VLAN 4094 Reserved IPC',
        'SVL Campus SVIs (No HSRP): Corp VLAN 10-49 (10.10.10.0/24 - 10.10.49.0/24) | Voice VLAN 60 (10.10.60.0/23) | Wi-Fi VLAN 80 (10.10.80.0/22) | Server/Storage VLAN 200 (10.20.10.0/24) | OT-Cell VLAN 300 (10.30.20.0/24 via NGFW)',
        'Northbound Transit & ASNs (SVL): Loopback0 10.250.0.1/32 | NGFW Transit SVIs/L3 10.251.10.0/29 & 10.251.10.8/29 | Core AS 65100 <-> NGFW AS 65200 <-> WAN AS 65300 (OSPF Area 0 + BFD 100ms x 3)',
        'Alternative Routed L3 ECMP Core Option: CORE-1 Lo0 10.250.0.1/32 (AS 65101) & CORE-2 Lo0 10.250.0.2/32 (AS 65102) | IDF-1..24 /31 Uplinks 10.252.1.0/31 - 10.252.1.94/31 | IDF Lo0 10.250.1.1-24/32 (OSPF Area 0 / eBGP ECMP, zero SVL/DAD)',
        'Out-of-Band Management (VRF Mgmt-intf): 10.254.0.0/24 (CORE-1 .11, CORE-2 .12, OOB Console .5, ISE/TACACS+/gNMI Collectors .20-.25)'
      ],
      validationChecklist:
        '# (Simulated evidence)\n' +
        '=== C9500-48Y4C SVL TOPOLOGY & PORT ALLOCATION ===\n' +
        '      [WAN-CORE AS 65300]           [NGFW-HA AS 65200]\n' +
        '        | Te/Twe39-40 |               | Twe33-38 |\n' +
        '   +----+-------------+---------------+----+        +-----------------------------------------+\n' +
        '   |       CORE-1 (C9500-48Y4C, Prio 15)   |        | SVL vs Routed L3 ECMP Quick Comparison  |\n' +
        '   +--+------------+--------------------+--+        |-----------------------------------------|\n' +
        '      | Hu1/0/49   | Hu1/0/50           | Twe1/0/   | SVL: Single CP, L2 MEC, ISSU, Needs DAD |\n' +
        '      | (Path A)   | (Path B)           | 47-48     | L3 ECMP: 2x CP, Zero DAD, /31 P2P,      |\n' +
        '      | 100G SVL   | 100G SVL           | FastHello | Serial Cold Upgrades, IDF Adv License   |\n' +
        '   +--+------------+--------------------+--+        +-----------------------------------------+\n' +
        '      | Hu2/0/49   | Hu2/0/50           | Twe2/0/47-48 (Direct P2P ONLY; No Switch/BFD)\n' +
        '   +--+------------+--------------------+--+\n' +
        '   |       CORE-2 (C9500-48Y4C, Prio 14)   |  (VLAN 4094 Reserved IPC | Mgmt0 VRF Mgmt-intf)\n' +
        '   +----+-------------+---------------+----+\n' +
        '        | 1/0/1-24    | 2/0/1-24      |\n' +
        '        +------+------+--------+------+\n' +
        '               | LACP MEC Po1..24 |\n' +
        '           [24x C9300/C9300X IDF Stacks]\n\n' +
        '=== FAILURE DOMAIN ACCEPTANCE CHECKLIST (SIMULATED EVIDENCE) ===\n' +
        '1. Single 100G SVL Fiber Cut (`Hu1/0/49` shut): `show stackwise-virtual link` shows `Hu1/0/49` Down and `Hu1/0/50` Up; `show switch` stays `Active/Standby` with zero SSO switchover and zero LACP drop.\n' +
        '2. Full SVL Bundle Cut (Both `Hu1/0/49-50` shut while `Twe1/0/47-48` Fast Hello DAD Up): Switch 2 promotes cleanly to `Active`; Switch 1 enters `%STACKMGR-1-DUAL_ACTIVE_RECOVERY` and err-disables client ports (`0` duplicate gateway ARPs). Restoring `Hu1/0/49-50` triggers Recovery Reload so Switch 1 rejoins as `STANDBY HOT`.\n' +
        '3. IDF LACP MEC & NGFW Convergence: Pulling `Twe1/0/1` shifts IDF traffic locally onto `Twe2/0/1` in `<250 ms` (`lacp rate normal` avoids ISSU timeouts); failing Active NGFW converges `OSPF+BFD (100ms x 3)` in `<300 ms`.\n' +
        '4. Routed L3 ECMP Option Check: Disabling `CORE-1` OSPF `/31` uplink reconverges all 24 IDF `C9300` stacks across `CORE-2` ECMP path in `<300 ms` with zero shared control-plane impact during `CORE-1` IOS-XE cold reload.'
    }
  });

  window.MIGRATION_PROJECTS.push({
    id: 'mig-cisco-2000switch-50site-campaign',
    title: '50-Site, 2,000-Switch International Catalyst 9200/9300/9500 IOS-XE Firmware Lifecycle Campaign',
    sourcePlatform: 'Catalyst 9200/9200L, 9300/9300L/9300X & 9500/9500X (Mixed IOS-XE 16.12/17.3/17.6/17.9 Bundle & Install)',
    targetPlatform: 'Standardized IOS-XE 17.15 LTS Install Mode (packages.conf) + Aligned ROMMON/FPGA',
    scopeAndRisk:
      'Execute an international firmware lifecycle campaign across ~2,000 Catalyst switches in 50 offices and 24/7 European manufacturing plants. Key operational hazards: assuming hitless xFSU/ISSU works across all models (`C9200` supports cold Install reload only; `C9300` `activate xfsu` requires `show xfsu eligibility` pass and RSTP/MSTP without FPGA cold-power-cycle jumps; `C9500` ISSU applies ONLY to SVL pairs and not standalone cores), flash exhaustion on multi-member stacks during Bundle-to-Install conversion, Smart Licensing / CSSM satellite drift, WAN saturation from central image pushes, and OT REP/MRP production freezes.',
    waves: [
      {
        wave: 'Wave 0',
        name: 'Fleet Discovery, Flash/Boot-Var Hygiene, xFSU Eligibility & Regional Staging',
        scope: 'Automated Pre-Flight Classification, Gold-Image Mirrors & OOB Audit',
        steps: [
          'Execute read-only Python/Netmiko + Catalyst Center discovery across all 2,000 switches, classifying every chassis into its true Platform Method: `C9200` (Cold Install Reload), `C9300` (`activate xfsu commit` vs Cold Reload if ineligible), `C9500 SVL` (`activate issu`), or `C9500 Standalone` (Cold Install Reload).',
          'Audit and remediate pre-requisites per stack member: convert legacy `.bin` Bundle mode to Install mode (`packages.conf`), remove `boot manual`, run `install remove inactive` to guarantee `>=1.6 GB` free on EVERY `flash-1..8:`, verify `show xfsu eligibility` on C9300s (converting any legacy `802.1D pvst` to `rapid-pvst`/`mst`), and audit Smart Licensing (`show license summary`).',
          'Stage SHA-512 verified `cat9k_iosxe.17.15.xx.SPA.bin` and `cat9k_lite_iosxe.17.15.xx.SPA.bin` onto **Regional SCP/HTTP Mirrors** (Frankfurt, Ashburn, Singapore), pre-copy to switch flash (`install add file ...` staged offline days ahead), and verify Out-of-Band (`OOB`) LTE/serial console access at all 50 sites.'
        ],
        exitCriteria: '100% of 2,000 switches tagged with verified Platform Method, `INSTALL` boot mode, `>=1.6 GB` free flash per member, pre-staged local `.bin` checksum match, and active OOB console.'
      },
      {
        wave: 'Wave 1',
        name: 'Hardware Lab Twin Validation & IT Canary Offices (Sites 1–4)',
        scope: 'Empirical ROMMON/FPGA Reload Timing, Abort Drills & 7-Day Soak',
        steps: [
          'Validate exact upgrade and rollback timing on an unattached Lab Twin (`C9200L`, `C9300-48UXM`, `C9500-48Y4C SVL`), documenting which source trains trigger automatic ROMMON/FPGA cold power-cycles (overriding `xFSU` fast reload expectations).',
          'Upgrade 4 non-critical IT/Engineering canary offices (`~120` switches) after hours: run `C9200` via cold `install add ... activate commit`, `C9300` via `activate xfsu commit` ONLY where `show xfsu eligibility` passed, and `C9500 SVL` via staged 3-step `install add` -> `install activate issu` -> verify SSO/SVL -> `install commit`.',
          'Monitor canary offices through a mandatory **7-day soak** inspecting memory/CPU trends, 802.1X EAP-TLS CoA auth logs, PoE+ wattage on APs/cameras, LACP stability, and OSPF/BGP error counters.'
        ],
        exitCriteria: '4 canary sites pass 7-day soak with zero stack-member drops, zero PoE/NAC regressions, and empirically verified rollback timing.'
      },
      {
        wave: 'Wave 2',
        name: 'Standard Multi-Floor Corporate Offices (Sites 5–36, Capped Regional Waves)',
        scope: 'Up to 4 Non-Dependent Sites/Night with Truthful Platform MOPs & Stop Criteria',
        steps: [
          'Execute regional maintenance waves (`<=4` sites per night across staggered time zones, never upgrading sites sharing a single WAN/ISE hub simultaneously) using deterministic per-site MOP templates separating C9200 cold reloads, C9300 eligible xFSU, and C9500 SVL staged ISSU.',
          'Run automated pre/post snapshot comparison within 5 minutes of each site activation: verify `show switch` member serials & `Ready` state, `show version` `INSTALL`, `show etherchannel summary` `(P)` ports, `show power inline`, `show authentication sessions` count parity, and `show ip ospf/bgp summary`.',
          'Enforce campaign **Stop Criteria**: any lost stack member, >10% PoE/NAC drop after 10 minutes, or LACP mismatch halts that site immediately (triggering rollback); >=2 sites encountering an identical IOS-XE defect pauses the entire global campaign pending Cisco TAC RCA.'
        ],
        exitCriteria: '32 corporate offices running committed `IOS-XE 17.15` Install mode with 100% member, PoE, LACP, and NAC parity.'
      },
      {
        wave: 'Wave 3',
        name: '24/7 European Manufacturing Plants & OT REP/MRP Freeze Windows (Sites 37–50)',
        scope: 'Plant Turnaround Windows, On-Site RMA Spares & Final Fleet Closure',
        steps: [
          'Execute 14 high-availability factories strictly inside approved quarterly turnaround/Sunday freeze windows with OT operations sign-off, respecting **REP / MRP** industrial ring convergence windows and keeping an on-site engineer equipped with serial console, pre-formatted FAT32 USB drive (`cat9k_*.bin`), and pre-imaged RMA cold spares.',
          'Upgrade `C9500 SVL` plant cores first using staged `install activate issu` (checking `STANDBY HOT` and `show stackwise-virtual link` before `install commit`), followed sequentially by one IDF/OT ring segment at a time (never rebooting redundant A/B plant feeders concurrently).',
          'After a 14-day plant stability soak, run `install remove inactive` across fleet to reclaim flash, verify Smart Licensing CSSM reporting, archive Golden Configs in Git, and close campaign.'
        ],
        exitCriteria: 'All 2,000 switches across 50 sites running committed `IOS-XE 17.15` Install mode with aligned ROMMON/FPGA; zero Bundle remnants; 14-day plant soak green.'
      }
    ],
    verificationGates: [
      'Gate 1 (Flash & Boot Hygiene): `show version | include Installation mode` == `INSTALL`, `show boot` points ONLY to `flash:packages.conf` (`Manual Boot: no`), and every stack member `dir flash-X:` shows `>=1.6 GB` free before scheduling activation.',
      'Gate 2 (Truthful Platform Eligibility): `show xfsu eligibility` verified `Eligible` for every C9300 xFSU window; `show redundancy` confirms `STANDBY HOT` + `show stackwise-virtual link` `Up` before every C9500 SVL ISSU.',
      'Gate 3 (Pre-Commit Acceptance Gate): On staged C9500 SVL ISSU (and staged Install activations), execute `install commit` ONLY after automated pre/post diff confirms 100% stack members `Ready`, LACP `(P)`, PoE inline watts, and routing peers `Full`/`Established`.'
    ],
    rollbackPlan:
      'For staged C9500 SVL ISSU prior to `install commit`, execute `install abort issu` to restore the prior active version cleanly. For C9200/C9300 before commit (or within abort timer), run `install rollback to committed`; after commit, perform targeted downgrade via `install add file flash:<old-golden>.bin activate commit`, or recover a ROMMON-stranded member from on-site FAT32 USB (`boot usbflash0:...`) / swap pre-imaged local RMA spare (`<30 min` RTO).',
    commonFailureTraps: [
      'Promising "zero-downtime xFSU/ISSU" across the whole fleet—forgetting that C9200 always cold-reloads, standalone C9500 cold-reloads, and C9300 xFSU aborts to cold reload when `802.1D pvst` or a mandatory FPGA/ROMMON update is present.',
      'Cleaning flash only on Stack Switch 1, leaving `flash-2..8:` full so `install add` fails midway through a midnight maintenance window.',
      'Using single-line `activate commit` on core C9500 SVL pairs or committing prematurely—eliminating `install abort issu` safety before verifying routing and LACP state.'
    ]
  });

  window.CONFIG_REVIEWS.push({
    id: 'cfg-rev-cisco-xfsu-svl-fhs',
    title: 'Catalyst 9500 SVL, C9300 xFSU Readiness & Industrial First-Hop Security Config Audit',
    vendorPlatform: 'Cisco Catalyst 9500 SVL & Catalyst 9300 Access (IOS-XE 17.15)',
    businessContext:
      'Pre-maintenance audit of a combined Core C9500-48Y4C SVL + IDF C9300 access switch change meant to prepare an industrial plant office for xFSU/ISSU upgrades, redundant SVL uplinks, and DHCP Snooping / Dynamic ARP Inspection (DAI) with legacy static-IP Siemens PLCs (`10.30.20.50` MAC `001b.1b22.3344` on `VLAN 30`).',
    flawedConfig:
      `! === Proposed Core C9500-48Y4C SVL + IDF C9300 Config (CONTAINS 6 HIDDEN PRODUCTION DEFECTS) ===\n` +
      `! --- Section A: Core C9500-48Y4C SVL ---\n` +
      `boot system flash:cat9k_iosxe.17.15.02.SPA.bin\n` +
      `boot manual\n` +
      `switch 1 priority 1\n` +
      `switch 2 priority 1\n` +
      `!\n` +
      `stackwise-virtual\n` +
      ` domain 10\n` +
      `! (Note: DAD configured via intermediate IDF switch VLAN 999 + IP BFD)\n` +
      `interface GigabitEthernet1/0/48\n` +
      ` description SVL-SINGLE-LINK-USING-1G\n` +
      ` stackwise-virtual link 1\n` +
      `!\n` +
      `interface Port-channel10\n` +
      ` description DOWNLINK-TO-C9300-IDF\n` +
      ` switchport mode trunk\n` +
      ` switchport trunk allowed vlan 10,20,30\n` +
      `interface range TwentyFiveGigE1/0/1, TwentyFiveGigE2/0/1\n` +
      ` channel-group 10 mode on\n\n` +
      `! --- Section B: IDF C9300 Access Stack (VLAN 30 includes static PLC 10.30.20.50) ---\n` +
      `spanning-tree mode pvst\n` +
      `ip dhcp snooping\n` +
      `ip dhcp snooping vlan 10,20,30\n` +
      `ip arp inspection vlan 30\n` +
      `!\n` +
      `interface Port-channel1\n` +
      ` description UPLINK-TO-C9500-SVL\n` +
      ` switchport mode trunk\n` +
      ` switchport trunk allowed vlan 10,20,30\n` +
      ` ip dhcp snooping trust\n` +
      ` ip arp inspection trust\n` +
      `interface range TwentyFiveGigE1/1/1, TwentyFiveGigE2/1/1\n` +
      ` channel-group 1 mode active\n` +
      ` lacp rate fast\n` +
      `!\n` +
      `interface GigabitEthernet1/0/5\n` +
      ` description SIEMENS-PLC-STATIC-10.30.20.50\n` +
      ` switchport mode access\n` +
      ` switchport access vlan 30`,
    hiddenDefectsCount: 6,
    defectsAnalysis: [
      {
        defect: 'Defect 1 (Bundle Mode `.bin` Boot Variable + `boot manual` Blocks xFSU/ISSU)',
        impact: 'Pointing `boot system` to `cat9k_iosxe.17.15.02.SPA.bin` runs legacy Bundle mode instead of Install mode (`flash:packages.conf`), blocking both `activate xfsu` on C9300 and `activate issu` on C9500 SVL, while `boot manual` leaves the switch stranded at the `switch:` ROMMON prompt after any power event.'
      },
      {
        defect: 'Defect 2 (Unsupported 1G Single-Link SVL & Missing Direct Fast Hello DAD / Bogus Switch-BFD DAD)',
        impact: '1G ports (and `SFP-10G-T-X`/breakouts) are NOT supported for StackWise Virtual (`10G/25G/40G/100G` fiber/DAC required), a single SVL port has zero bundle redundancy, and Catalyst 9000 SVL does NOT support BFD DAD or Fast Hello DAD routed through an intermediate IDF switch—guaranteeing dual-active split-brain.'
      },
      {
        defect: 'Defect 3 (`channel-group 10 mode on` Facing LACP + Default Election Priority `1`)',
        impact: 'Core `Po10` uses static `mode on` while the downstream C9300 uses LACP `mode active`, preventing LACP PDU negotiation (leaving uplink ports suspended/unbundled or looping on SVL split). Leaving both chassis at default priority `1` also makes Active election nondeterministic.'
      },
      {
        defect: 'Defect 4 (Legacy `802.1D pvst` Mode Blocks C9300 xFSU & Missing `portfast`/`bpduguard`)',
        impact: '`spanning-tree mode pvst` (`802.1D`) explicitly fails `show xfsu eligibility` on Catalyst 9300 (forcing slow cold reloads and 30–50s STP listening/learning delays), while `Gi1/0/5` lacks `spanning-tree portfast` and `bpduguard enable`, exposing the plant access edge to rogue bridge root hijacks.'
      },
      {
        defect: 'Defect 5 (`ip dhcp snooping` Option 82 Insertion & DAI Dropping Static-IP PLCs)',
        impact: 'IOS-XE enables DHCP Option 82 (`ip dhcp snooping information option`) by default; on a Layer 2 access switch with `giaddr 0.0.0.0`, upstream DHCP servers/relays drop client DISCOVERs unless `no ip dhcp snooping information option` is configured. Simultaneously, `ip arp inspection vlan 30` drops 100% of ARP packets from static-IP PLC `10.30.20.50` because it has no DHCP snooping binding and no static `arp access-list` (`ip arp inspection filter ... static`).'
      },
      {
        defect: 'Defect 6 (`lacp rate fast` on xFSU/ISSU Uplinks Causes Transient Bundle Flap)',
        impact: '`lacp rate fast` enforces a 3-second (3x 1s) LACP PDU hold timer. During an IOS-XE 17.15 `xFSU` fast control-plane reload or SVL ISSU transition (>3 seconds CPU pause), the upstream peer times out LACP and drops bundle members (`%EC-5-LACP_TIMEOUT`), creating avoidable packet loss during upgrades.'
      }
    ],
    correctedConfig:
      `! === Corrected Cisco IOS-XE 17.15 Baseline (C9500 SVL Core + C9300 xFSU/FHS Access) ===\n` +
      `! --- Section A: Core C9500-48Y4C SVL (Post-Formation Logical View) ---\n` +
      `! Pre-formation EXEC prep ran standalone on 1/0/* BEFORE cold reload:\n` +
      `!   Chassis A (EXEC): switch 1 priority 15  |  Chassis B (EXEC): switch 1 priority 14 & switch 1 renumber 2\n` +
      `boot system flash:packages.conf\n` +
      `no boot manual\n` +
      `! Keep VLAN 4094 completely unconfigured globally (reserved internally for non-9500X SVL IPC)\n` +
      `!\n` +
      `stackwise-virtual\n` +
      ` domain 10\n` +
      `interface range HundredGigE1/0/49 - 50\n` +
      ` description SVL-CORE-BUNDLE-SW1-DIVERSE\n` +
      ` stackwise-virtual link 1\n` +
      `interface range HundredGigE2/0/49 - 50\n` +
      ` description SVL-CORE-BUNDLE-SW2-DIVERSE\n` +
      ` stackwise-virtual link 1\n` +
      `interface range TwentyFiveGigE1/0/47 - 48\n` +
      ` description DIRECT-DAD-FAST-HELLO-SW1\n` +
      ` stackwise-virtual dual-active-detection\n` +
      `interface range TwentyFiveGigE2/0/47 - 48\n` +
      ` description DIRECT-DAD-FAST-HELLO-SW2\n` +
      ` stackwise-virtual dual-active-detection\n` +
      `!\n` +
      `interface Port-channel10\n` +
      ` description DOWNLINK-TO-C9300-IDF\n` +
      ` switchport mode trunk\n` +
      ` switchport trunk allowed vlan 10,20,30\n` +
      `interface range TwentyFiveGigE1/0/1, TwentyFiveGigE2/0/1\n` +
      ` channel-group 10 mode active\n` +
      ` lacp rate normal\n\n` +
      `! --- Section B: IDF C9300 Access Stack (xFSU-Eligible + Static PLC DAI) ---\n` +
      `boot system flash:packages.conf\n` +
      `no boot manual\n` +
      `spanning-tree mode rapid-pvst\n` +
      `spanning-tree portfast default\n` +
      `spanning-tree portfast bpduguard default\n` +
      `!\n` +
      `ip dhcp snooping\n` +
      `ip dhcp snooping vlan 10,20,30\n` +
      `no ip dhcp snooping information option\n` +
      `!\n` +
      `arp access-list PLC-STATIC-ARP\n` +
      ` permit ip host 10.30.20.50 mac host 001b.1b22.3344\n` +
      `ip arp inspection vlan 30\n` +
      `ip arp inspection filter PLC-STATIC-ARP vlan 30 static\n` +
      `ip arp inspection validate src-mac dst-mac ip\n` +
      `!\n` +
      `interface Port-channel1\n` +
      ` description UPLINK-TO-C9500-SVL\n` +
      ` switchport mode trunk\n` +
      ` switchport trunk allowed vlan 10,20,30\n` +
      ` ip dhcp snooping trust\n` +
      ` ip arp inspection trust\n` +
      `interface range TwentyFiveGigE1/1/1, TwentyFiveGigE2/1/1\n` +
      ` channel-group 1 mode active\n` +
      ` lacp rate normal\n` +
      `!\n` +
      `interface GigabitEthernet1/0/5\n` +
      ` description SIEMENS-PLC-STATIC-10.30.20.50\n` +
      ` switchport mode access\n` +
      ` switchport access vlan 30\n` +
      ` spanning-tree portfast\n` +
      ` spanning-tree bpduguard enable`,
    rollbackCommand:
      `! Deterministic IOS-XE rollback to pre-audit archived baseline (and SVL reload note if domain/links changed):\n` +
      `configure replace flash:pre-audit-baseline.cfg force`
  });

  window.INTERVIEW_PANELS.push(
    {
      id: 'cisco-hw-asics-panel',
      title: 'Principal · Catalyst 9200–9600 Hardware, UADP/Q200, TCAM & Buffers',
      brief:
        'A Catalyst 9500 distribution pair logs `%ACL-3-TCAM_FULL` after a security policy push while a C9300-48UXM closet reports intermittent packet tail drops during 25G-to-1G storage bursts despite average port utilization under 25%. Give a 1-minute hardware architecture triage plan without blindly swapping chassis.',
      answer:
        'Separate TCAM scale limits from shared UADP buffer microburst exhaustion cleanly: inspect `show platform hardware fed switch active fwd-asic resource tcam utilization` and active SDM templates (`show sdm prefer`) to verify whether ACE expansion/QoS/routing slices exhausted UADP 2.0/3.0 TCAM rather than CPU; prune redundant ACEs or reallocate SDM slices instead of adding unvetted policies. On the C9300, remember UADP shares unified packet buffers across ASIC slices (`~12–16 MB` per core vs Silicon One Q200 deep-buffer VOQs on C9500X/C9600X): check `show platform hardware fed switch active qos queue stats` and `show interfaces counters errors` for egress tail drops caused by 25G-to-1G speed step-downs, then apply targeted `qos queue-softmax-multiplier` / ECN / WRED buffer tuning.',
      topics: [
        'c9k-hw-c9300-family',
        'c9k-hw-c9500-vs-9500x',
        'c9k-fwd-cam-tcam-sdm',
        'c9k-fwd-buffers-microbursts'
      ]
    },
    {
      id: 'cisco-svl-dad-panel',
      title: 'Principal · StackWise-480/1T, StackWise Virtual DAD & Split-Brain Recovery',
      brief:
        'During riser work, a Catalyst 9500-48Y4C SVL pair loses its primary bundle conduit. Switch 1 prints `%STACKMGR-1-DUAL_ACTIVE_RECOVERY` and err-disables all client ports while Switch 2 promotes to Active. An operator asks to run `no shutdown` on Switch 1 ports and later route DAD over BFD through a C9300 closet. Respond.',
      answer:
        'Veto both actions immediately: manually running `no shutdown` on a Recovery-Mode chassis creates instant dual-active split-brain with duplicate system MACs and SVIs, and Catalyst 9000 SVL supports ONLY direct point-to-point Fast Hello DAD links (up to 4 direct cables—never via an intermediate switch) and/or downstream Enhanced PAgP (`ePAgP`) on a Cisco MEC—never IP BFD as SVL DAD. Confirm Switch 2 is cleanly Active (`show switch`, `show stackwise-virtual dual-active-detection`), repair the physical `Hu1/0/49-50` SVL links FIRST, and allow default Recovery Reload (or execute `redundancy reload peer` manually ONLY on Switch 1 if `dual-active recovery-reload-disable` is set) so it rejoins cleanly as `STANDBY HOT`.',
      topics: [
        'c9k-ha-stackwise-ring-election',
        'c9k-ha-svl-c9500-48y4c-blueprint',
        'stackwise-svl-dad',
        'cisco-c9500-c9600-svl-dad'
      ]
    },
    {
      id: 'cisco-stp-lacp-triage',
      title: 'Senior · MSTP Region Boundaries, Unidirectional Fiber UDLD & LACP Polarization',
      brief:
        'After replacing one C9300 stack uplink, half of a building loses MSTP load balancing, a 25G fiber link remains `up/up` while silently blackholing return frames, and a 4-port LACP bundle runs 85% of traffic on member 1. Order your triage and recovery steps.',
      answer:
        'Separate MST region configuration digest mismatches, unidirectional L1 fiber faults, and hash polarization: (1) run `show spanning-tree mst configuration` on every switch because MST region membership requires identical Name, Revision, AND complete VLAN-to-instance mapping—even one unmapped VLAN pushes the switch across a CST boundary, (2) check `show interfaces transceiver detail` Rx/Tx dBm power plus `show udld neighbors` (`udld aggressive` enabled) to detect unidirectional Rx-dark strands and shut the faulty transceiver cleanly instead of masking it with static links, and (3) inspect `show etherchannel load-balance` and tune `port-channel load-balance src-dst-mixed-ip-port` (L3+L4 entropy) to eliminate single-flow polarization.',
      topics: [
        'c9k-l2-mstp-regions-boundaries',
        'c9k-l2-lacp-state-machine',
        'c9k-l2-unidirectional-udld-loops',
        'c9300-mst-boundary'
      ]
    },
    {
      id: 'cisco-optics-poe-fhs',
      title: 'Senior · Optical dB Budgets, IEEE 802.3bt PoE Derating & DAI PLC Exceptions',
      brief:
        'At a new plant commissioning, 25G-LR uplinks log rising RS-FEC uncorrected errors over a 6 km span, `C9300-48UN` closets deny 60W IEEE 802.3bt Wi-Fi 7 AP power despite two 1100W PSUs, and static-IP Siemens PLCs go dark the moment Dynamic ARP Inspection (`DAI`) is enabled. Resolve all three without disabling security.',
      answer:
        'Isolate PHY optical margins, N+1 PoE derating, and FHS trust rules separately: (1) compute link dB margin (`Tx_min - Rx_sensitivity - fiber_loss - connector/splice_loss`) via `show interfaces transceiver detail` and `show interfaces ... fec`—clean contaminated LC connectors, verify single-mode SMF vs MMF polarity, and check wavelength/FEC parity (`cl91`/`rs-fec`), (2) verify `show power inline` and `show env power` because `1+1` redundant PSU reservation or elevated closet ambient temperature caps usable PoE budget below nameplate 2200W—rebalance StackPower rings or upgrade to `PWR-C1-1900WAC`, and (3) never leave `arp access-list` omitted or Option 82 enabled on L2 closets: bind a static `arp access-list` via `ip arp inspection filter <acl> vlan <id> static` for static PLCs and set `no ip dhcp snooping information option` on access switches.',
      topics: [
        'c9k-sec-fhs-dai-ipsg-ot',
        'c9k-phy-transceivers-fec-dac',
        'c9k-phy-optical-budgets-dom',
        'c9k-poe-psu-derating-stackpower'
      ]
    },
    {
      id: 'cisco-iosxe-2000-campaign',
      title: 'Principal · 50-Site 2,000-Switch IOS-XE Upgrade Campaign, xFSU/ISSU & ROMMON',
      brief:
        'An executive sponsor requests upgrading 2,000 Catalyst 9200/9300/9500 switches across 50 global sites to IOS-XE 17.15 over one weekend claiming "xFSU and ISSU make every switch hitless." Push back with technical precision and defend your multi-wave architecture.',
      answer:
        'Correct the platform capabilities immediately: `C9200` performs cold Install-mode reloads ONLY (`12–18 min` outage); `C9300` supports `activate xfsu commit` ONLY when `show xfsu eligibility` passes (blocked by `802.1D pvst` or required FPGA/ROMMON cold resets); `C9500` runs `activate issu` ONLY when SVL-paired (`<200 ms` SSO switchover—never standalone). Govern via Wave 0 (`packages.conf` Install conversion, `>=1.6 GB` free flash per stack member, Regional SCP mirrors, verified OOB consoles) -> Wave 1 (Lab Twin timing + 4 IT Canary sites with 7-day soak) -> Wave 2 (capped regional batches with automated pre/post serial/PoE/LACP/NAC gates and Stop Criteria) -> Wave 3 (24/7 manufacturing freeze windows with on-site FAT32 USB ROMMON spares), deferring `install commit` on staged ISSU until verification passes so `install abort issu` / `install rollback to committed` stays intact.',
      topics: [
        'c9k-ops-platform-upgrade-matrix',
        'c9k-ops-rommon-boot-rma-recovery',
        'c9k-ops-50site-2000switch-campaign',
        'issu-xfsu-upgrades'
      ]
    },
    {
      id: 'cisco-c9500-capstone-defense',
      title: 'Architect · 2x C9500-48Y4C SVL vs Routed L3 Core Modernization Defense',
      brief:
        'Present a 1-minute Architecture Review Board defense for replacing a legacy dual-box core with `2x C9500-48Y4C` SVL (`Hu1-2/0/49-50` + direct `Twe1-2/0/47-48` Fast Hello DAD), and define the exact architectural triggers that would make you choose an independent **Routed L3 ECMP Core** instead.',
      answer:
        'Defend `C9500-48Y4C SVL` when campus IDF stacks (`C9300` `Network Essentials`) or dual-homed server racks require L2 multi-chassis EtherChannel (MEC) and simplified unified SVIs without HSRP/VRRP timers, protected by physically diverse 200G SVL trunks, direct point-to-point Fast Hello + ePAgP DAD, `VLAN 4094` IPC isolation, `OSPF+BFD (100ms x 3)` / `eBGP` toward NGFW HA, and staged `install activate issu`. Pivot decisively to an **Independent Routed L3 ECMP Core** (`/31` P2P links, zero SVL/DAD, separate IOS-XE control planes) whenever IDF closets hold `Network Advantage` licensing, L2 stretch is unnecessary, and eliminating shared control-plane blast radius during IOS-XE bugs or serial cold upgrades is the top operational priority.',
      topics: [
        'c9k-ha-campus-decision-matrix',
        'c9k-cap-c9500-modernization-hld',
        'c9k-cap-c9500-lld-cutover-runbook',
        'c9k-ops-production-upgrade-mop'
      ]
    }
  );
})();
