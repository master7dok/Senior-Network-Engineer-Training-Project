/**
 * Batch 5D.2C EVPN Multi-Site, DCI & NDFC Operations Masterclass — Lifecycle Module (8 Topics):
 * - Category: evpn-multisite-dci-ndfc-masterclass
 * - Subcategory: ms-gir-issu-lifecycle (8 topics, IDs ms5d2c-lc-*)
 *
 * Reference Environment: EuroForge (DC-ALPHA, DC-BETA, DR-GAMMA, ALPHA-BGW-01/02,
 * ALPHA-SPINE-01/02, ALPHA-LEAF-101..104, ND-CLUSTER-01).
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
    id: 'evpn-multisite-dci-ndfc-masterclass',
    name: 'EVPN Multi-Site, DCI & NDFC Operations Masterclass',
    icon: '🛰️',
    summary: 'Principal-grade Cisco Nexus 9000 EVPN Multi-Site, DCI underlay/overlay engineering, Nexus Dashboard Fabric Controller (NDFC) orchestration, and deterministic NX-OS 10.x GIR/ISSU lifecycle operations across multi-DC fabrics.'
  };

  const SUB_LIFECYCLE = {
    id: 'ms-gir-issu-lifecycle',
    name: 'GIR, ISSU & Lifecycle Engineering',
    summary: 'NX-OS 10.3(x)/10.4(x) Graceful Insertion and Removal (GIR), ISSU eligibility & restrictions, pre-maintenance integrity gates, rollback vs software downgrade, vPC leaf/spine/BGW/DCI sequencing, degraded-capacity abort rules, and CAB governance.'
  };

  const REFS = {
    nxSysMgmt104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/system-management',
    nxSysMgmt103: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/103x/configuration/system-management',
    nxUpgrade104: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/104x/upgrade/b-cisco-nexus-9000-series-nx-os-software-upgrade-and-downgrade-guide-104x.html',
    nxUpgrade103: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/103x/upgrade/b-cisco-nexus-9000-series-nx-os-software-upgrade-and-downgrade-guide-103x.html',
    nxVxlan104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x.html',
    nxVpc104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-104x/m_configuring_vpcs_9x.html'
  };

  // =========================================================================
  // 1. ms5d2c-lc-gir-architecture
  // =========================================================================
  addTopic(cisco, CAT, SUB_LIFECYCLE, {
    id: 'ms5d2c-lc-gir-architecture',
    title: 'Graceful Insertion and Removal (GIR) Internals: system mode maintenance, snapshot create, Custom Profiles & Caveats',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer predictable control-plane draining on EuroForge Nexus 9000 switches using NX-OS 10.3/10.4 GIR, custom maintenance profiles, and pre/post operational snapshots without assuming lossless cutovers.',
    tags: ['GIR', 'Maintenance Mode', 'NX-OS 10.4', 'Snapshots', 'Control-Plane Drain', 'EuroForge'],
    overview: 'In a Cisco NX-OS 10.3(x)/10.4(x) EVPN fabric such as EuroForge (`DC-ALPHA`), abruptly reloading or shutting down a switch causes simultaneous BFD timeouts, IGP reconvergence bursts, and EVPN MAC/IP mass withdrawals. **Graceful Insertion and Removal (GIR)** automates orderly control-plane isolation before physical intervention and structured re-insertion afterward. By invoking `system mode maintenance`, NX-OS transitions supported routing protocols (BGP, OSPF/OSPFv3, IS-IS, EIGRP, RIP, and PIM in vPC environments) and vPC domain roles onto peer paths, while `snapshot create` and `show snapshots compare` provide deterministic state diffing. Crucially, **GIR does not automatically guarantee lossless maintenance**: transient sub-second to multi-second drops still occur if timers, single-homed hosts, or asymmetric underlay/overlay convergence lag behind drain execution.',
    keyConcepts: [
      { term: 'GIR Two-Phase State Machine (Maintenance vs Normal)', detail: 'Entering maintenance mode executes an isolation profile that sets OSPF/IS-IS overload or max-metric states, applies BGP `isolate` (advertising max-MED or withdrawing routes via `include-local`), and shifts vPC operational roles to the surviving peer. Exiting via `no system mode maintenance` reverses those stanzas in controlled order.' },
      { term: 'Auto-Generated vs Custom Maintenance/Normal Profiles', detail: 'By default, NX-OS dynamically generates an isolation profile covering active protocols (`dont-generate-profile` suppresses this). When EuroForge requires custom sequencing—such as keeping an out-of-band management VRF reachable or preserving specific BGP peerings—engineers define explicit `maintenance-mode profile` and `normal-mode profile` templates.' },
      { term: 'Operational State Snapshots (`snapshot create` & Diff)', detail: 'Before isolation, `snapshot create pre-maint` captures parsed CLI tables (BGP EVPN peers, OSPF adjacencies, vPC consistency, interface counts). After `no system mode maintenance`, `snapshot create post-maint` followed by `show snapshots compare pre-maint post-maint` flags missing routes or stuck sessions immediately.' },
      { term: 'Critical GIR Caveats: Timeout, Shutdown & Non-Lossless Reality', detail: 'GIR supports `timeout <minutes>` (auto-exiting maintenance if an engineer loses access), `shutdown` (administratively shutting protocols/ports), and `on-reload reset-reason` (booting directly into maintenance after fatal crashes). However, GIR never protects single-homed orphan ports, un-synchronized ARP/MAC aging, or slow remote BGP convergence.' }
    ],
    architectureDetails: [
      {
        term: 'GIR Isolation & Re-Insertion Sequence on EuroForge ALPHA-LEAF-101',
        title: 'GIR Isolation & Re-Insertion Sequence on EuroForge ALPHA-LEAF-101',
        detail: 'ASCII Lifecycle Timeline:\n```\n[Normal] --(1) snapshot create pre-maint\n   |\n   +--(2) system mode maintenance [timeout 60]\n   |       -> OSPF max-metric / BGP isolate / vPC role shift to ALPHA-LEAF-102\n   |       -> Verify traffic drained (counters idle; peer carries load)\n   |\n[Maintenance] --(3) Perform HW/SW task; keep OOB console active\n   |\n   +--(4) no system mode maintenance\n   |       -> Wait for IGP/BGP EVPN convergence & vPC delay restore\n   |\n[Normal] --(5) snapshot create post-maint & show snapshots compare\n```'
      },
      {
        term: 'Protocol-Specific Isolation Mechanics in NX-OS 10.3/10.4',
        title: 'Protocol-Specific Isolation Mechanics in NX-OS 10.3/10.4',
        detail: 'Under GIR, OSPF advertises stub/transit links with `max-metric` (`65535`) so neighbors reroute before adjacency teardown, IS-IS sets the overload bit, and BGP applies `isolate` (or `isolate include-local` to withdraw locally originated prefixes). Directly connected subnets remain active unless `shutdown` is appended, preventing premature management lockouts.'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: verify peer node health (`ALPHA-LEAF-102` or `ALPHA-BGW-02`), confirm >=50% aggregate link headroom, and validate out-of-band `mgmt0` console reachability before entering maintenance mode. **Risk & Honest Limit**: GIR does NOT guarantee zero packet loss—asymmetric BGP EVPN route withdrawal, vPC orphan hosts without dual-homing, or multicast RP shifts can drop live flows. Abort immediately if `system mode maintenance` triggers unexpected peer CPU spikes or if surviving uplinks exceed 80% utilization.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before applying any custom `maintenance-mode profile`, capture `checkpoint pre-gir-maint`. If draining `ALPHA-LEAF-101` causes unexpected drops during the maintenance window, issue `no system mode maintenance` (or let the configured `system mode maintenance timeout 45` expire automatically) and compare `show snapshots compare` against `pre-maint`. Non-reversible caveat: if a disruptive NX-OS binary upgrade or EPLD flash has already begun, aborting mid-flash is unsafe—complete or recover via bootflash rollback per upgrade policy.'
      }
    ],
    cliConfigs: [
      {
        title: 'Capture Pre-Maintenance Snapshot & Enter GIR Maintenance Mode on ALPHA-LEAF-101 (Simulated evidence)',
        label: 'Capture Pre-Maintenance Snapshot & Enter GIR Maintenance Mode on ALPHA-LEAF-101 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Step 1: Capture baseline state snapshot on ALPHA-LEAF-101
snapshot create pre-gir-alpha101
show snapshots

! Step 2: Inspect generated maintenance profile before execution
configure terminal
  system mode maintenance timeout 60
  ! Confirm prompt (y) after reviewing BGP/OSPF/vPC isolation preview
  end

! Step 3: Verify maintenance state and drained BGP/OSPF status
show system mode maintenance
show maintenance profile maintenance-mode
show bgp l2vpn evpn summary`
      },
      {
        title: 'Configure Custom GIR Profile, Exit Maintenance & Diff Snapshots (Simulated evidence)',
        label: 'Configure Custom GIR Profile, Exit Maintenance & Diff Snapshots (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Optional: Custom maintenance profile preserving mgmt VRF while isolating underlay/overlay
configure terminal
  maintenance-mode profile
    router ospf UNDERLAY
      isolate
    router bgp 65101
      isolate include-local
  normal-mode profile
    router ospf UNDERLAY
      no isolate
    router bgp 65101
      no isolate include-local
  end

! Exit GIR after maintenance & verify zero state drift
configure terminal
  no system mode maintenance
  end
snapshot create post-gir-alpha101
show snapshots compare pre-gir-alpha101 post-gir-alpha101`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show system mode maintenance` reports `System Mode: Maintenance` with active timeout countdown, BGP EVPN peers transition out of active forwarding via `isolate`, and post-change `show snapshots compare pre-gir-alpha101 post-gir-alpha101` confirms identical OSPF/BGP/vPC operational counts once re-inserted.',
    comparisonTable: {
      title: 'NX-OS GIR Default Auto-Profile vs Custom Maintenance Profile vs Manual Drain',
      headers: ['Engineering Criterion', 'Default GIR (`system mode maintenance`)', 'Custom GIR Profile', 'Manual Protocol Drain (`shutdown` / `max-metric`)'],
      rows: [
        ['Configuration Overhead', 'Zero template coding; auto-discovers active protocols', 'Moderate; requires explicit `maintenance-mode` & `normal-mode` stanzas', 'High; manual per-protocol edits prone to human omission'],
        ['Granular VRF/Process Control', 'Isolates all supported protocols globally', 'Full per-instance control (e.g., isolate EVPN BGP, keep OOB)', 'Full manual control per neighbor or SVI'],
        ['Auto-Recovery Safety Timer', 'Built-in `timeout <minutes>` failsafe', 'Built-in `timeout <minutes>` failsafe', 'None natively unless EEM/Kron scripted'],
        ['State Verification Diffing', 'Native `snapshot create` & `show snapshots compare`', 'Native `snapshot create` & `show snapshots compare`', 'Manual CLI diffing outside NX-OS'],
        ['Lossless Guarantee', 'None — minimizes impact, does not eliminate drops', 'None — minimizes impact, does not eliminate drops', 'None — higher risk of asymmetric blackholes']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After exiting GIR (`no system mode maintenance`), `ALPHA-LEAF-101` remains missing BGP EVPN routes or fails `show snapshots compare`',
        causes: [
          'A custom `normal-mode profile` omitted `no isolate` for one routing process or VRF, leaving `isolate` active in running-config.',
          'BGP peer hold-timers or `delay restore` on vPC have not finished converging before `post-gir` snapshot was taken.'
        ],
        resolution: [
          'Inspect `show running-config | include isolate` and `show maintenance profile normal-mode` to verify every isolated protocol was restored.',
          'Wait for vPC `delay restore` and BGP EVPN RIB synchronization, remove any leftover `isolate`, and re-run `snapshot create post-gir-verify`.'
        ]
      },
      {
        symptom: 'Issuing `system mode maintenance` fails or is rejected when switching from custom profile back to auto-generated profile',
        causes: [
          'Residual custom `maintenance-mode profile` or `normal-mode profile` entries conflict with NX-OS auto-generation rules.',
          'Switch is still in `Maintenance` mode from an interrupted session or `on-reload` trigger.'
        ],
        resolution: [
          'Check `show system mode maintenance` and `show maintenance profile` to identify stale custom profiles.',
          'Remove obsolete custom profile blocks cleanly in `Normal` mode before re-triggering `system mode maintenance`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: EuroForge GIR Profile Design & Snapshot Diff Verification',
      objectives: [
        'Build pre- and post-maintenance snapshots on a simulated NX-OS 10.4 leaf',
        'Verify protocol isolation behavior (`max-metric` vs `isolate include-local`) and `timeout` safety'
      ],
      steps: [
        'On `ALPHA-LEAF-101`, record baseline `snapshot create pre-gir-alpha101` and verify `show snapshots`.',
        'Enable `system mode maintenance timeout 30` and inspect `show maintenance profile maintenance-mode` to confirm OSPF and BGP EVPN isolation stanzas.',
        'Exit via `no system mode maintenance`, wait 60 seconds for EVPN/vPC convergence, capture `post-gir-alpha101`, and verify zero missing neighbors via `show snapshots compare`.'
      ]
    },
    interviewQA: [
      { q: 'Does enabling NX-OS GIR (`system mode maintenance`) guarantee zero packet loss during switch maintenance?', a: 'B1-B2: No, GIR minimizes disruption by draining protocols cleanly, but it does not guarantee 100% lossless maintenance. Senior Detail: GIR gracefully shifts L3 routing via OSPF max-metric, BGP `isolate`, and vPC role handoff, yet single-homed orphan ports, transient micro-bursts during ECMP hash recomputation, slow remote BGP EVPN convergence, or multicast RP switches can still cause brief packet drops. Follow-up: How do you protect single-homed hosts? Migrate them to dual-homed vPC or accept scheduled application downtime.', difficulty: 'Foundation' },
      { q: 'What is the operational difference between `bgp isolate` and `bgp isolate include-local` inside NX-OS GIR?', a: 'B1-B2: Default `isolate` de-prefers BGP paths, whereas `include-local` explicitly withdraws locally originated routes as well. Senior Detail: In EVPN fabrics, leaving locally originated prefixes (or VIP/PIP announcements) advertised with degraded metrics can still attract fallback traffic if an alternate path flaps; `include-local` ensures local prefixes are withdrawn cleanly when a peer such as `ALPHA-BGW-02` owns identical anycast prefixes. Follow-up: What happens if `ALPHA-BGW-02` is down when `include-local` runs on `ALPHA-BGW-01`? All inter-site reachability is severed—always verify peer health first.', difficulty: 'Intermediate' },
      { q: 'Why should an engineer pair `system mode maintenance timeout <minutes>` with `snapshot create` on a remote EuroForge leaf?', a: 'B1-B2: The timeout prevents permanent isolation if OOB access breaks, and snapshots prove the switch came back cleanly. Senior Detail: If a maintenance profile accidentally isolates the management path or an engineer loses connectivity mid-change, the `timeout` timer automatically triggers `no system mode maintenance` to restore production forwarding. Meanwhile, `show snapshots compare` detects subtle post-maintenance regressions (such as a missing EVPN neighbor or down L2VNI) that simple `ping` checks miss. Follow-up: When would you omit `timeout`? During hardware chassis replacement where premature auto-insertion before cabling verification would be unsafe.', difficulty: 'Senior' },
      { q: 'During GIR re-insertion of `ALPHA-LEAF-103`, OSPF neighbors re-establish immediately while BGP EVPN Type-2 MAC/IP routes take 45 seconds longer, causing temporary blackholing. Why and how do you mitigate it?', a: 'B1-B2: Underlay IGP converged faster than the EVPN overlay, attracting traffic before VXLAN host routes were installed. Senior Detail: When `no system mode maintenance` removes OSPF max-metric and BGP isolation simultaneously, underlay reachability to `ALPHA-LEAF-103` NVE loopback restores instantly, while remote VTEPs and vPC peers may still be syncing MAC/ARP tables or BGP EVPN RIBs. Mitigate by sequencing custom `normal-mode` restoration (un-isolating BGP/IGP cleanly alongside vPC `delay restore`) and gating traffic return on `show bgp l2vpn evpn summary` convergence. Follow-up: Which vPC knob directly delays port-channel bring-up for overlay sync? `delay restore <seconds>` (and `delay restore interface-vlan`).', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series NX-OS System Management Configuration Guide, Release 10.4(x) (GIR & Snapshots)', url: REFS.nxSysMgmt104 },
      { label: 'Cisco Nexus 9000 Series NX-OS System Management Configuration Guide, Release 10.3(x)', url: REFS.nxSysMgmt103 }
    ]
  });

  // =========================================================================
  // 2. ms5d2c-lc-issu-eligibility
  // =========================================================================
  addTopic(cisco, CAT, SUB_LIFECYCLE, {
    id: 'ms5d2c-lc-issu-eligibility',
    title: 'NX-OS ISSU Eligibility, Hardware/Feature Restrictions, Boot-Mode & Multi-Step Upgrade Paths',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Evaluate real NX-OS In-Service Software Upgrade (ISSU) eligibility on EuroForge Nexus 9000 hardware, recognize mandatory disruptive boundaries, and plan multi-step upgrade trains safely.',
    tags: ['ISSU', 'NX-OS Upgrade', 'Disruptive Upgrade', 'Compatibility Matrix', 'EPLD', 'Boot-Mode'],
    overview: 'Engineers frequently mistake **In-Service Software Upgrade (ISSU)** on Cisco Nexus 9000 for a universal zero-downtime button. In reality, NX-OS ISSU (`install all nxos bootflash:<image>`) is **strictly gated by hardware ASIC generation, platform form factor, enabled feature sets, and source-to-target release deltas**. On fixed Nexus 9300 Cloud Scale platforms, non-disruptive ISSU performs a fast control-plane reload while hardware forwarding tables remain programmed briefly—yet enabling specific features (such as EVPN Multi-Site BGW, certain vPC/FEX topologies, MPLS/SR, or incompatible kernel jumps) forces `show install all impact` to declare a **disruptive upgrade**. Multi-step intermediate hops and separate EPLD/BIOS upgrades further constrain whether an upgrade can run hitless or must rely on GIR node-by-node draining.',
    keyConcepts: [
      { term: 'ISSU Is Platform- and Feature-Gated, Never Universal', detail: 'Non-disruptive ISSU on Nexus 9000 requires verified hardware/ASIC support (e.g., eligible Nexus 9300-EX/FX/FX2/FX3/GX or dual-supervisor 9500 chassis) AND zero ISSU-blocking features. Features like FEX, certain multicast/TRM profiles, EVPN Multi-Site BGW roles, or major kernel transitions routinely disqualify ISSU in `show install all impact`.' },
      { term: 'Mandatory Pre-Flight: `show install all impact`', detail: 'Never execute `install all` blindly. Running `show install all impact nxos bootflash:<target.bin>` simulates BIOS, EPLD, module compatibility, boot-mode, and ISSU eligibility—printing explicitly whether each module will undergo `non-disruptive` ISSU or `disruptive` reload.' },
      { term: 'Boot-Mode, EPLD/BIOS & Multi-Step Upgrade Paths', detail: 'Jumping across distant NX-OS releases (e.g., 9.3(x) -> 10.3(x) -> 10.4(x)) frequently requires an intermediate stepping-stone release per the Cisco Nexus 9000 Upgrade and ISSU Matrix. Additionally, BIOS/EPLD upgrades (`install epld`) are **always disruptive** and can involve non-reversible FPGA firmware transitions.' },
      { term: 'Enhanced ISSU / Graceful Reload vs True Hitless ISSU', detail: 'When true non-disruptive ISSU is unsupported (for instance on `ALPHA-BGW-01` running EVPN Multi-Site), engineering teams combine **GIR isolation** (`system mode maintenance`) with redundant pair sequencing (`ALPHA-BGW-01` first, then `ALPHA-BGW-02`) to achieve service-level continuity despite a disruptive node reload.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Upgrade Decision Tree (ISSU vs Multi-Step vs GIR Reload)',
        title: 'EuroForge Upgrade Decision Tree (ISSU vs Multi-Step vs GIR Reload)',
        detail: 'ASCII Decision Flow:\n```\n[Check Upgrade & ISSU Matrix: Current -> Target 10.4(x)]\n   |\n   +-- Direct path supported? --NO--> Schedule 2-step hop (e.g., -> 10.3(x) -> 10.4(x))\n   | YES\n   v\n[Run: show install all impact nxos bootflash:<target>]\n   |\n   +-- Reports "non-disruptive" AND zero ISSU-blocking features? \n   |     +-- YES -> Execute ISSU (still drain/backup first; monitor timers)\n   |     +-- NO  -> Disruptive! Must isolate via GIR (system mode maintenance)\n   |                and upgrade redundant pair sequentially (N-1 verified).\n```'
      },
      {
        term: 'Non-Reversible Steps & Abort Criteria During NX-OS Upgrades',
        title: 'Non-Reversible Steps & Abort Criteria During NX-OS Upgrades',
        detail: 'Critical non-reversible milestones include: (1) writing updated EPLD/FPGA images or BIOS flashes that prohibit rolling back to older NX-OS trains lacking hardware driver support, (2) persistent startup-config syntax conversions (`copy running-config startup-config` post-upgrade), and (3) bootflash space reclamation that deletes the prior known-good `.bin` image. **Abort Criteria**: Abort BEFORE `install all` confirmation if `show install all impact` flips unexpectedly from `non-disruptive` to `disruptive`, if `bootflash:` lacks space for both old and new images, or if any peer in the HA/vPC pair is degraded.'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: verify exact source/target compatibility in the official Cisco Upgrade & ISSU Matrix, retain both current and target NX-OS images in `bootflash:`, and verify out-of-band console access. **Risk Warning**: Attempting an unsupported ISSU or forcing `install all` when `show install all impact` warns of a disruptive reload will drop all active control-plane and data-plane traffic for 3–8 minutes—catastrophic on a non-isolated Spine or BGW.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before starting any upgrade on `ALPHA-SPINE-01` or `ALPHA-LEAF-101`, record `checkpoint pre-upg-104` and preserve the existing NX-OS image on `bootflash:`. If `show install all impact` or post-stage checks fail prior to commit, abort immediately with zero impact. If a non-disruptive ISSU stalls or post-upgrade verification fails, drain the node via GIR and execute a scheduled downgrade (`install all nxos bootflash:<prior.bin>` or `boot nxos` + `reload`) only after validating downgrade support in the Upgrade Matrix.'
      }
    ],
    cliConfigs: [
      {
        title: 'Assess ISSU Impact & Compatibility on EuroForge ALPHA-LEAF-101 (Simulated evidence)',
        label: 'Assess ISSU Impact & Compatibility on EuroForge ALPHA-LEAF-101 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify current image, boot variables, and module hardware state
show version | include NXOS|Chassis|uptime
show boot
show module

! Simulate upgrade impact WITHOUT modifying running software
show install all impact nxos bootflash:nxos64-cs.10.4.3.F.bin
! Inspect "Upgrade will be non-disruptive" vs "disruptive" table and BIOS/EPLD notices`
      },
      {
        title: 'Execute Verified Upgrade & Inspect ISSU/Install Status (Simulated evidence)',
        label: 'Execute Verified Upgrade & Inspect ISSU/Install Status (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! After confirming CAB approval, GIR isolation (if disruptive), and impact output:
checkpoint pre-upgrade-1043
copy running-config startup-config

! Run install all (or non-disruptive ISSU when confirmed eligible)
install all nxos bootflash:nxos64-cs.10.4.3.F.bin

! Post-upgrade verification
show install all status
show issu state detail
show version | include NXOS`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show install all impact` outputs a clear per-module compatibility table distinguishing `non-disruptive` vs `disruptive` upgrade paths and flags any BIOS/EPLD requirements before any image install commits.',
    comparisonTable: {
      title: 'NX-OS Upgrade Modes: Non-Disruptive ISSU vs GIR-Isolated Disruptive vs EPLD/Multi-Step',
      headers: ['Attribute', 'Non-Disruptive ISSU', 'GIR-Isolated Disruptive Upgrade', 'EPLD / Multi-Step Train Upgrade'],
      rows: [
        ['Hardware / Feature Eligibility', 'Strict ASIC, platform, and feature subset required', 'All Nexus 9000 platforms & EVPN/Multi-Site features', 'Platform-dependent; EPLD always disruptive'],
        ['Control-Plane Behavior', 'Brief stateful control-plane restart; adjacency timers preserved', 'Full NX-OS reboot after GIR drains traffic to peer', 'Multiple reboots across intermediate NX-OS/EPLD steps'],
        ['Data-Plane Forwarding', 'Minimal sub-second/few-second hit if eligible', 'Node offline 3–8 min; peer carries production flows', 'Node offline per hop; requires extended CAB window'],
        ['Rollback Complexity', 'Medium (software downgrade may be disruptive)', 'Medium (GIR drain + downgrade to retained prior `.bin`)', 'High — EPLD/BIOS changes may be non-reversible'],
        ['Recommended EuroForge Use', 'Eligible minor maintenance patches on vPC Leaf pairs', 'BGW (`ALPHA-BGW-01/02`), Spines, or feature-blocked Leafs', 'Major release jumps (e.g., 9.3/10.2 -> 10.4)']
      ]
    },
    troubleshooting: [
      {
        symptom: '`show install all impact` unexpectedly reports `Upgrade will be disruptive` on an EVPN vPC Leaf',
        causes: [
          'An ISSU-incompatible feature (such as specific EVPN Multi-Site, FEX, PTP, or unsupported scale configuration) is active on the switch.',
          'Source-to-target NX-OS version jump crosses an unsupported ISSU boundary, or a BIOS/EPLD mandatory update triggers cold reset.'
        ],
        resolution: [
          'Check the `Reason` column in `show install all impact` and cross-reference the Cisco Nexus 9000 Upgrade and ISSU Matrix.',
          'Abort inline ISSU; reschedule as a GIR-drained sequential maintenance window (`system mode maintenance` on `ALPHA-LEAF-101` while `ALPHA-LEAF-102` carries traffic).'
        ]
      },
      {
        symptom: '`install all` aborts during pre-verification with insufficient bootflash or bootvar mismatch error',
        causes: [
          'Old NX-OS images, packet captures, or snapshot files leave insufficient free space in `bootflash:` for image extraction.',
          'Current `boot nxos` pointer references a deleted or mismatched `.bin` image.'
        ],
        resolution: [
          'Run `dir bootflash:` and `show system internal flash` to delete obsolete captures/old unused binaries (retaining the active running `.bin`!).',
          'Re-run `show install all impact` to confirm pre-checks pass cleanly before re-attempting.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: ISSU Eligibility Audit & Multi-Step Upgrade Path Planning',
      objectives: [
        'Interpret `show install all impact` output to separate eligible ISSU upgrades from forced disruptive reloads',
        'Design a two-step upgrade path with GIR fallback for EuroForge BGWs'
      ],
      steps: [
        'Given `ALPHA-BGW-01` running NX-OS 10.2(5)M with `evpn multisite border-gateway 100` targeting 10.4(3)F, consult the Cisco Upgrade Matrix logic to determine if a direct upgrade or intermediate 10.3(x) step is required.',
        'Draft the pre-flight CLI sequence (`show boot`, `dir bootflash:`, `show install all impact`) and specify the exact abort line if `disruptive` appears unexpectedly.',
        'Document why `ALPHA-BGW-01` and `ALPHA-BGW-02` must never upgrade concurrently.'
      ]
    },
    interviewQA: [
      { q: 'Why is it dangerous to tell a Change Advisory Board that NX-OS ISSU makes every Nexus 9000 upgrade zero-downtime?', a: 'B1-B2: ISSU is not universally supported across all Nexus platforms, feature sets, or upgrade deltas. Senior Detail: Specific hardware generations, EVPN Multi-Site BGW configurations, FEX deployments, major OS kernel jumps, and mandatory BIOS/EPLD flashes force disruptive reloads. Always verify `show install all impact` output and the Cisco Upgrade & ISSU Matrix before promising hitless execution. Follow-up: What do you do when ISSU is unsupported? Drain the node with GIR and upgrade redundant peers sequentially.', difficulty: 'Foundation' },
      { q: 'What does `show install all impact` check that simple `boot nxos` + `reload` bypasses?', a: 'B1-B2: `show install all impact` validates compatibility, ISSU eligibility, flash space, and BIOS/EPLD impacts before any change occurs. Senior Detail: Using raw `boot nxos` + `reload` skips pre-upgrade feature/module checks, EPLD staging validation, and ISSU non-disruptive sequencing, risking a failed boot or uncoordinated config parser error on reload. `install all` validates and atomically updates boot variables and BIOS when needed. Follow-up: Does `show install all impact` modify the switch? No, it is read-only.', difficulty: 'Intermediate' },
      { q: 'During a multi-step NX-OS upgrade (9.3 -> 10.3 -> 10.4) on `ALPHA-SPINE-01`, what non-reversible steps must be highlighted in the CAB risk register?', a: 'B1-B2: EPLD/BIOS firmware flashes, saved new-syntax startup configs, and deleting old images make instant backout impossible. Senior Detail: Once an intermediate or target release updates BIOS/EPLD FPGA firmware or writes incompatible CLI syntax to `startup-config`, reverting to the prior release cannot be done with a simple `reload`—it requires a full downgrade procedure (and some FPGA flashes are one-way). Always retain the old `.bin` and pre-upgrade `startup-config` backup off-box. Follow-up: When should you run `copy running-config startup-config`? Only after post-upgrade verification passes—unless `install all` explicitly manages it.', difficulty: 'Senior' },
      { q: 'On `ALPHA-LEAF-101` (vPC EVPN Leaf), `show install all impact` shows `non-disruptive` ISSU is eligible, yet you still schedule GIR or traffic validation. Why?', a: 'B1-B2: Even eligible ISSU can still hit brief control-plane pauses or bug triggers, so redundancy readiness is mandatory. Senior Detail: During non-disruptive ISSU, the control plane restarts while ASICs forward known flows, during which BGP/OSPF graceful restart timers and vPC peer-link states must hold cleanly. If `ALPHA-LEAF-102` is unhealthy or BFD/GR timers are misconfigured, ISSU can still cause an outage. Pre-verifying peer health and having GIR/backout ready protects SLAs. Follow-up: What feature prevents rapid reload if vPC peer-link is still initializing? `delay restore`.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series NX-OS Software Upgrade and Downgrade Guide, Release 10.4(x)', url: REFS.nxUpgrade104 },
      { label: 'Cisco Nexus 9000 Series NX-OS Software Upgrade and Downgrade Guide, Release 10.3(x)', url: REFS.nxUpgrade103 }
    ]
  });

  // =========================================================================
  // 3. ms5d2c-lc-prechecks-integrity
  // =========================================================================
  addTopic(cisco, CAT, SUB_LIFECYCLE, {
    id: 'ms5d2c-lc-prechecks-integrity',
    title: 'Pre-Maintenance Validation Gates: Flash Storage, Image SHA-512/MD5 Verification, Compatibility Matrix & Release Notes',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Enforce deterministic pre-staging validation gates across EuroForge switches and ND-CLUSTER-01 so corrupted images, full bootflash partitions, and known release-note bugs never reach a live window.',
    tags: ['Pre-Checks', 'SHA-512', 'MD5', 'Bootflash', 'Release Notes', 'NDFC'],
    overview: 'Most botched NX-OS maintenance windows fail **before the first reload**—because an engineer skipped bootflash headroom checks, copied a truncated `.bin` image without cryptographic verification, or ignored a Release Notes caveat affecting EVPN Multi-Site or vPC. Pre-maintenance validation gates turn ad-hoc preparation into a repeatable, auditable pipeline across `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA`. Every candidate image staged locally or pushed via `ND-CLUSTER-01` (NDFC Image Management) must clear four hard gates: storage headroom (`bootflash:` + `/var/tmp`), SHA-512/MD5 integrity match against Cisco published hashes, Upgrade Matrix & Release Notes DDTS bug scrub, and live control-plane/hardware health baselines.',
    keyConcepts: [
      { term: 'Flash Storage & `/var` Partition Headroom Checks', detail: 'NX-OS upgrades extract kernel and rootfs payloads into RAM/flash during `install all`. Inspecting both `dir bootflash:` and `show system internal flash` ensures enough free space for the new image, the retained rollback `.bin`, and temporary extraction space (never delete the currently booted image!).' },
      { term: 'Cryptographic Image Verification (SHA-512 vs MD5)', detail: 'Truncated SCP/HTTPS transfers cause silent boot failures. Verify `show file bootflash:<image.bin> sha512sum` (preferred cryptographic strength against tampering) and `md5sum` against the official Cisco Software Download checksum **before** the maintenance window opens.' },
      { term: 'Compatibility Matrix & Release Notes DDTS Bug Scrub', detail: 'Every target dot-release (e.g., `10.4(3)F`) has a dedicated Cisco Release Notes document listing Open Caveats, Resolved Bugs, and hardware/optics restrictions. Cross-checking EuroForge features (EVPN Multi-Site, vPC, TRM, 400G optics, NDFC version compatibility) catches showstopper DDTS defects prior to CAB approval.' },
      { term: 'NDFC (`ND-CLUSTER-01`) Image Staging & Pre-Check Orchestration', detail: 'In controller-managed fabrics, `ND-CLUSTER-01` can distribute images to `ALPHA-LEAF-101..104` and run automated pre-upgrade ISSU/storage checks in parallel, while engineers still independently audit `show module`, `show environment`, and `show bgp l2vpn evpn summary`.' }
    ],
    architectureDetails: [
      {
        term: 'Four-Gate Pre-Maintenance Pipeline on EuroForge',
        title: 'Four-Gate Pre-Maintenance Pipeline on EuroForge',
        detail: 'ASCII Gate Pipeline:\n```\n[Gate 1: Matrix & DDTS] -> Confirm 10.3->10.4 path, NDFC support, & zero Sev-1/2 bugs\n         |\n[Gate 2: Flash Budget]  -> dir bootflash: + show system internal flash (>= 2x image size free)\n         |\n[Gate 3: Crypto Hash]   -> show file bootflash:<img.bin> sha512sum == Cisco.com SHA-512\n         |\n[Gate 4: Baseline]      -> show module / environment / vpc / bgp evpn / install all impact\n```'
      },
      {
        term: 'Hardware, Optics & Environmental Readiness',
        title: 'Hardware, Optics & Environmental Readiness',
        detail: 'A switch with a failed PSU, degraded fan tray, high ASIC temperature, or unseated line card must never enter a software upgrade window. Reloading hardware that already exhibits environmental or PSU faults risks failing POST when power cycles or fans spin to 100%.'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: execute all four gates at least 24 hours before CAB window open (`T-24h`) and re-verify Gate 4 at `T-0`. **Abort Criteria**: Abort immediately if SHA-512 does not match byte-for-byte, if `/bootflash` or `/mnt/pss` approaches capacity (`>85%`), if an unacknowledged Open Caveat hits EuroForge active features, or if `show module` reports any non-`ok` status.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Pre-checks are read-only and non-disruptive; if any gate fails, clean up only non-essential stale files (old packet captures, obsolete `.bin` files older than `N-1`, old tech-support tarballs) while keeping the active running `.bin` intact, re-transfer corrupted images over verified SCP/HTTPS, and defer the window with zero production impact.'
      },
        { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: if SHA-512 checksum, free `bootflash:` headroom, or `install all impact` fails pre-checks, cancel the change window cleanly and delete the staged image without touching production forwarding.' }
      ],
    cliConfigs: [
      {
        title: 'Verify Flash Capacity, Active Boot Image & SHA-512/MD5 Checksums (Simulated evidence)',
        label: 'Verify Flash Capacity, Active Boot Image & SHA-512/MD5 Checksums (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Gate 2: Storage & filesystem utilization check
dir bootflash: | include nxos|free
show system internal flash

! Gate 3: Cryptographic integrity verification against Cisco published hash
show file bootflash:nxos64-cs.10.4.3.F.bin sha512sum
show file bootflash:nxos64-cs.10.4.3.F.bin md5sum`
      },
      {
        title: 'Capture Hardware, Environmental & EVPN Baseline Health Before Window (Simulated evidence)',
        label: 'Capture Hardware, Environmental & EVPN Baseline Health Before Window (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Gate 4: Hardware, PSU, Core dump, and Fabric Control-Plane baseline
show module
show environment power
show cores
show vpc brief
show bgp l2vpn evpn summary
show nve peers`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show system internal flash` confirms free headroom across `bootflash:` and `/var/tmp`, `sha512sum` matches the official Cisco release checksum verbatim, `show cores` is empty, and EVPN/NVE/vPC baselines are clean before the change window.',
    comparisonTable: {
      title: 'Pre-Maintenance Validation Gate Checklist & Hard-Abort Thresholds',
      headers: ['Validation Gate', 'Primary NX-OS / NDFC Check', 'Pass Criteria', 'Hard-Abort Trigger'],
      rows: [
        ['Storage Headroom', '`dir bootflash:` & `show system internal flash`', 'Space for active `.bin` + target `.bin` + extract headroom', 'Bootflash or `/var/tmp` >85% full; active `.bin` missing'],
        ['Image Integrity', '`show file ... sha512sum` & `md5sum`', '100% byte-for-byte match with Cisco release table', 'Any hash mismatch or interrupted transfer'],
        ['Matrix & DDTS Scrub', 'Upgrade Matrix + Release Notes + NDFC matrix', 'Direct/stepped path verified; zero Sev-1/2 hits', 'Unsupported path, NDFC mismatch, or active DDTS hit'],
        ['Hardware Health', '`show module`, `show environment`, `show cores`', 'All modules `ok`, redundant PSUs/fans OK, 0 cores', 'Recent crash cores, failed PSU, or degraded line card'],
        ['Fabric Redundancy', '`show vpc`, `show bgp l2vpn evpn summary`', 'Both vPC peers healthy; all Spines/BGWs established', 'Degraded peer (`N-1` already lost)']
      ]
    },
    troubleshooting: [
      {
        symptom: '`show system internal flash` shows `/var/sysmgr` or `/bootflash` near 95% even after deleting old `.bin` files',
        causes: [
          'Hidden or forgotten core dumps, rotated `tech-support` archives, or packet captures in `bootflash:/vdc_1` or `/logflash` consume capacity.',
          'Multiple prior NX-OS snapshots or debug logs accumulated over months.'
        ],
        resolution: [
          'Inspect subdirectories with `dir bootflash:/` and `show cores`; archive needed core files off-box and remove stale dumps/captures.',
          'Never delete the currently active `boot nxos` image; verify space via `show system internal flash` before staging.'
        ]
      },
      {
        symptom: '`show file bootflash:nxos64-cs.10.4.3.F.bin sha512sum` fails to match the Cisco Software Center value',
        causes: [
          'SCP/SFTP or HTTP download was truncated or corrupted in transit, or the wrong platform image variant (`32-bit` vs `64-bit` `nxos64-cs` / `nxos64-msll`) was fetched.',
          'An intermediate proxy cached or altered the download stream.'
        ],
        resolution: [
          'Delete the corrupt file immediately (`delete bootflash:nxos64-cs.10.4.3.F.bin no-prompt`) so it can never be booted accidentally.',
          'Re-download the exact platform binary from Cisco, verify SHA-512 on the jump host first, re-push to `bootflash:`, and re-verify on the switch.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Pre-Staging Audit & Abort Gate Drill for EuroForge',
      objectives: [
        'Audit flash partitions, checksum integrity, and hardware baselines prior to maintenance',
        'Identify hidden pre-check failure conditions that require aborting before reload'
      ],
      steps: [
        'Inspect simulated `dir bootflash:` and `show system internal flash` outputs on `ALPHA-LEAF-104` and calculate minimum space needed to retain the active 10.3(x) binary alongside a 10.4(x) binary.',
        'Compare `md5sum` vs `sha512sum` verification workflows and explain why `ND-CLUSTER-01` checksum validation still warrants switch-side verification.',
        'Draft a 5-point Go/No-Go pre-check sheet that blocks `install all` if `show cores` shows a recent BGP crash.'
      ]
    },
    interviewQA: [
      { q: 'Why should you never delete the currently running NX-OS `.bin` file from `bootflash:` to make room for a new upgrade image?', a: 'B1-B2: Deleting the running image leaves you with no local fallback if the upgrade aborts or requires immediate downgrade. Senior Detail: If the new image fails verification, triggers a fatal bug after reload, or needs rollback, `boot nxos` requires the prior verified `.bin` on `bootflash:`. Without it, recovery forces TFTP/USB/loader recovery over out-of-band ports, turning a 10-minute backout into an hour-long outage. Follow-up: What files are safe to remove instead? Old `N-2` binaries, stale `tech-support` tarballs, and old packet captures.', difficulty: 'Foundation' },
      { q: 'Why is `sha512sum` preferred over `md5sum` alone when validating NX-OS images staged on EuroForge switches?', a: 'B1-B2: MD5 detects accidental corruption well, whereas SHA-512 provides cryptographic resistance against deliberate tampering. Senior Detail: While MD5 catches broken SCP transfers, MD5 is cryptographically broken for collision resistance. Verifying SHA-512 against Cisco’s official download portal guarantees both transfer integrity and binary authenticity across staging servers and `ND-CLUSTER-01`. Follow-up: Which NX-OS command computes SHA-512 directly on the switch? `show file bootflash:<filename> sha512sum`.', difficulty: 'Intermediate' },
      { q: 'Why must you verify NDFC (`ND-CLUSTER-01`) compatibility matrices in addition to the NX-OS hardware/software Release Notes?', a: 'B1-B2: Upgrading a switch to an NX-OS release unsupported by NDFC can break template compliance, telemetry, and automated provisioning. Senior Detail: NDFC relies on specific NX-OS CLI syntax, NX-API schemas, and telemetry models; pushing switches to a brand-new 10.4(x) release before upgrading `ND-CLUSTER-01` often triggers false config-out-of-sync alarms or blocks future VRF/network pushes. Always align the NDFC-to-NX-OS compatibility matrix first. Follow-up: Which should generally be upgraded first in an NDFC-managed fabric? Check the NDFC Upgrade Matrix—typically NDFC is upgraded to support the target NX-OS release before switches.', difficulty: 'Senior' },
      { q: 'During `T-0` pre-checks on `ALPHA-SPINE-02`, `show cores` reveals a `bgp` crash from 3 days ago, though BGP is currently up. Do you proceed with the upgrade?', a: 'B1-B2: Hold and investigate first—an unexplained recent crash indicates instability or an active bug that could worsen during reload. Senior Detail: Review the crash timestamp, decode/check the stack trace against the current release’s DDTS list, and confirm whether the target NX-OS version explicitly resolves that bug. Never assume a switch with an unresolved core dump is healthy enough for an `N-1` maintenance sequence on its peer. Follow-up: What command preserves the crash evidence before cleaning flash? Copy the core file off-box via SCP for TAC analysis.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series NX-OS Software Upgrade and Downgrade Guide, Release 10.4(x)', url: REFS.nxUpgrade104 },
      { label: 'Cisco Nexus 9000 Series NX-OS System Management Configuration Guide, Release 10.4(x)', url: REFS.nxSysMgmt104 }
    ]
  });

  // =========================================================================
  // 4. ms5d2c-lc-rollback-vs-downgrade
  // =========================================================================
  addTopic(cisco, CAT, SUB_LIFECYCLE, {
    id: 'ms5d2c-lc-rollback-vs-downgrade',
    title: 'Configuration Checkpoint/Rollback vs NX-OS Software Downgrade vs Reload vs Controller Orchestration',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Choose the exact recovery primitive for every failure mode on EuroForge—separating atomic config rollbacks, startup-config reloads, binary downgrades, and NDFC intent reconciliation without triggering config-sync collisions.',
    tags: ['Checkpoint', 'Rollback', 'Downgrade', 'Reload', 'NDFC', 'Recovery'],
    overview: 'Under incident pressure, engineers often conflate **configuration rollback** with **software downgrade** or **reload**—leading to wasted minutes or worse outages. Cisco NX-OS provides distinct recovery planes: (1) `checkpoint` + `rollback running-config` computes a live config diff and reverts CLI state in seconds **without rebooting**, (2) `reload` without saving (`copy r s`) discards volatile running-config mistakes back to `startup-config` at the cost of a full chassis reboot, (3) **NX-OS Software Downgrade** (`install all nxos bootflash:<prior.bin>`) reverts the OS binary itself (often disruptive and constrained by non-reversible EPLD/schema changes), and (4) **NDFC Controller Orchestration (`ND-CLUSTER-01`)** pushes declarative intent templates—which can silently **overwrite** manual emergency CLI rollbacks if reconciliation is active!',
    keyConcepts: [
      { term: 'NX-OS `checkpoint` & `rollback running-config` (Config-Only, Hitless)', detail: 'Capturing `checkpoint <name>` saves an atomic snapshot of `running-config`. Running `rollback running-config checkpoint <name> atomic` applies only the minimal delta needed to restore prior CLI state without rebooting—though it cannot revert OS binary versions or hardware FPGA flashes.' },
      { term: 'Volatile `running-config` vs `reload` Back to `startup-config`', detail: 'If a change broke OOB management or wedged a process and `copy running-config startup-config` has **not** been executed, a `reload` (or power-cycle) cleanly restores the persisted `startup-config`. Note the multi-minute outage penalty and the hard rule: never save `running-config` until verification passes.' },
      { term: 'NX-OS Binary Software Downgrade & Non-Reversible Boundaries', detail: 'Reverting from 10.4(3)F back to 10.3(x) requires `show install all impact nxos bootflash:<old.bin>` and `install all`. Downgrades are commonly **disruptive**, fail if new-version config features remain active in `running-config`, and cannot automatically revert one-way EPLD/BIOS firmware changes.' },
      { term: 'NDFC (`ND-CLUSTER-01`) Config Sync vs Emergency CLI Rollback', detail: 'If `ALPHA-LEAF-101` is managed by `ND-CLUSTER-01`, reverting a bad change manually via CLI `rollback` leaves NDFC’s intent database holding the bad state—causing NDFC to show `Out-of-Sync` and potentially re-push the broken config during the next deploy unless intent is reverted in NDFC first (or switch placed in maintenance/frozen state).' }
    ],
    architectureDetails: [
      {
        term: 'Four Recovery Mechanisms Mapped to Failure Scope',
        title: 'Four Recovery Mechanisms Mapped to Failure Scope',
        detail: 'ASCII Recovery Scope:\n```\nFailure Scope                 -> Correct Recovery Mechanism\n------------------------------------------------------------------------\nBad BGP/EVPN/VRF CLI edit     -> rollback running-config checkpoint <name> atomic\nWedged CLI / lost MGMT (unsaved)-> reload (reverts to startup-config)\nNX-OS 10.4 bug post-upgrade   -> GIR drain + install all nxos bootflash:<10.3.bin>\nNDFC bad policy/network push  -> Revert intent in ND-CLUSTER-01 & Deploy (not CLI-only!)\n```'
      },
      {
        term: 'Non-Reversible Steps & Abort Criteria',
        title: 'Non-Reversible Steps & Abort Criteria',
        detail: 'Non-reversible operations: (1) overwriting `startup-config` via `copy r s` before verification destroys reload-based backout, (2) EPLD/FPGA or BIOS upgrades may forbid downgrading to legacy NX-OS versions lacking new hardware support, (3) upgrading `ND-CLUSTER-01` schema/DB cannot be trivially downgraded without restoring pre-upgrade VM/cluster backups. **Abort Criteria**: Abort software downgrade pre-flight if `show install all impact` reports unsupported new features present in running-config—strip those new stanzas before retrying.'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: create `checkpoint pre-change` AND archive `show running-config` off-box before every change; verify `reload in` or `system mode maintenance timeout` failsafes where appropriate. **Risk Warning**: Running `rollback running-config` with `best-effort` instead of `atomic` can leave partial config applied if a dependency fails; conversely, running `atomic` fails cleanly without partial edits if any single rollback line errors.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'For configuration changes: validate `show diff rollback-patch checkpoint pre-change` before executing `rollback running-config checkpoint pre-change atomic`. For NDFC-managed changes: revert the policy/intent inside `ND-CLUSTER-01` (or detach/freeze automatic sync before CLI recovery) so controller orchestration and switch state converge identically. For OS downgrades: isolate via GIR first, verify old binary SHA-512 on `bootflash:`, and execute `install all`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Create Checkpoint, Preview Rollback Diff & Execute Atomic Rollback (Simulated evidence)',
        label: 'Create Checkpoint, Preview Rollback Diff & Execute Atomic Rollback (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Capture pre-change checkpoint and verify summary
checkpoint pre-policy-change description "Before EVPN route-map edit"
show checkpoint summary

! After an unwanted config edit, inspect exact rollback patch BEFORE applying
show diff rollback-patch checkpoint pre-policy-change running-config

! Apply atomic config rollback (aborts cleanly if any single line fails)
rollback running-config checkpoint pre-policy-change atomic`
      },
      {
        title: 'Pre-Check & Execute NX-OS Software Downgrade After GIR Drain (Simulated evidence)',
        label: 'Pre-Check & Execute NX-OS Software Downgrade After GIR Drain (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) -> 10.3(x) (Nexus 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Step 1: Isolate switch via GIR before disruptive downgrade
configure terminal
  system mode maintenance
  end

! Step 2: Verify target downgrade binary & compatibility impact
show file bootflash:nxos64-cs.10.3.4a.M.bin sha512sum
show install all impact nxos bootflash:nxos64-cs.10.3.4a.M.bin

! Step 3: Execute downgrade once impact confirms clean path
install all nxos bootflash:nxos64-cs.10.3.4a.M.bin`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show diff rollback-patch` displays the exact inverse CLI commands prior to execution, `rollback ... atomic` restores `running-config` without rebooting, and `show install all impact` flags any 10.4-only features that would block a clean downgrade to 10.3(x).',
    comparisonTable: {
      title: 'Recovery Primitives Compared: Checkpoint Rollback vs Reload vs Binary Downgrade vs NDFC',
      headers: ['Dimension', 'Config Checkpoint / Rollback', 'Reload (Unsaved Running)', 'NX-OS Binary Downgrade', 'NDFC (`ND-CLUSTER-01`) Re-Deploy'],
      rows: [
        ['Scope Reverted', 'Running-config CLI delta only', 'Entire volatile running-config -> startup-config', 'Running OS kernel, binaries & drivers', 'Fabric-wide declarative templates & intent'],
        ['Service Impact', 'Hitless / config-delta convergence only', 'Full chassis outage (3–8 min)', 'Typically disruptive reload (3–8 min)', 'Minimal config push (unless reload triggered)'],
        ['Reverts NX-OS Version?', 'No', 'No (unless bootvar changed manually)', 'Yes', 'No (NDFC SWIM handles image separately)'],
        ['Reverts EPLD / FPGA?', 'No', 'No', 'Usually No (often one-way)', 'No'],
        ['Controller Drift Risk', 'High if NDFC intent isn’t reverted too', 'High if NDFC re-pushes saved intent', 'Medium (check NDFC-to-NX-OS matrix)', 'Zero drift — NDFC remains source of truth']
      ]
    },
    troubleshooting: [
      {
        symptom: '`rollback running-config checkpoint pre-change atomic` fails with an error and aborts',
        causes: [
          'A feature (`feature bgp` or `feature nv overlay`) was disabled or an interface type (`switchport` vs `no switchport`) changed in a sequence that atomic rollback cannot reverse in one pass.',
          'Another user or NDFC holds a configuration session lock.'
        ],
        resolution: [
          'Inspect `show diff rollback-patch checkpoint pre-change running-config` to pinpoint the failing dependency (e.g., removing a VRF before removing its SVI).',
          'Manually clear the blocking dependency or use `rollback ... best-effort` carefully, followed by a line-by-line `show running-config` verification.'
        ]
      },
      {
        symptom: 'After an emergency CLI rollback on `ALPHA-LEAF-101`, the broken BGP policy reappears 15 minutes later',
        causes: [
          '`ND-CLUSTER-01` (NDFC) detected `Out-of-Sync` compliance drift and a scheduled/manual `Recalculate & Deploy` re-pushed the flawed controller intent.',
          'The engineer rolled back the switch CLI without reverting the NDFC network/template policy.'
        ],
        resolution: [
          'Pause auto-deploy or place the switch in NDFC maintenance mode during emergency CLI triage.',
          'Revert the flawed template/policy inside `ND-CLUSTER-01` and run `Deploy` so controller intent and switch config match.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Recovery Primitive Selection & Atomic Rollback Diffing',
      objectives: [
        'Use `show diff rollback-patch` to verify rollback exactness before applying',
        'Resolve an NDFC-vs-CLI rollback conflict scenario'
      ],
      steps: [
        'On a lab switch, create `checkpoint pre-lab`, modify an EVPN route-map and an SVI MTU, then inspect `show diff rollback-patch checkpoint pre-lab running-config`.',
        'Apply `rollback running-config checkpoint pre-lab atomic` and confirm zero residual diff.',
        'Document the exact sequence to roll back a faulty `10.4(3)F` upgrade back to `10.3(4a)M` on `ALPHA-BGW-01` while avoiding NDFC intent overwrites.'
      ]
    },
    interviewQA: [
      { q: 'Why does `rollback running-config checkpoint <name> atomic` protect you better than pasting old config lines manually?', a: 'B1-B2: Atomic rollback computes an exact diff and aborts cleanly if any line fails, avoiding half-applied broken configs. Senior Detail: Pasting CLI manually often fails on order dependencies (such as deleting an interface while referenced by a route-map) or leaves stray new commands behind. NX-OS `atomic` rollback evaluates and applies the minimal delta transactionally—if any step errors, it stops and leaves the prior state intact rather than corrupting forwarding further. Follow-up: How do you preview what rollback will change? `show diff rollback-patch`.', difficulty: 'Foundation' },
      { q: 'If an engineer configures a bad ACL that locks out SSH/NDFC, when does a simple `reload` save the day and when does it fail?', a: 'B1-B2: `reload` works only if `copy running-config startup-config` was NOT run after the bad change. Senior Detail: Because NX-OS separates volatile `running-config` from persistent `startup-config`, reloading restores the last saved clean config—at the cost of a 3–8 minute outage (so isolate or schedule safely). If `copy r s` was already executed, `reload` boots right back into the broken ACL, requiring OOB console access or checkpoint rollback. Follow-up: What NX-OS timer tool helps prevent permanent lockout on remote CLI edits? `checkpoint` + `rollback` or `scheduler` failsafe scripts.', difficulty: 'Intermediate' },
      { q: 'What commonly causes `install all` NX-OS software downgrades to abort during pre-check?', a: 'B1-B2: Newly introduced 10.4(x) configuration commands or updated EPLD/BIOS incompatibilities block downgrading to 10.3(x). Senior Detail: If `running-config` uses CLI knobs or EVPN enhancements that do not exist in the older binary, the downgrade pre-check flags an incompatibility. Additionally, certain hardware EPLD flashes or bootflash format changes are non-reversible. Always inspect `show install all impact` against the target older `.bin` and remove new-train CLI stanzas first. Follow-up: Should you drain traffic with GIR before downgrading? Yes, downgrades are typically disruptive.', difficulty: 'Senior' },
      { q: 'In EuroForge (`ND-CLUSTER-01` managing `DC-ALPHA`), how should you handle an emergency CLI rollback versus a planned NDFC rollback?', a: 'B1-B2: Never leave the switch CLI rolled back while NDFC still holds the bad intent, or NDFC will overwrite your fix. Senior Detail: For rapid mitigation during an active outage, roll back via CLI `checkpoint` (or place the switch in NDFC maintenance/disable deploy) to restore forwarding in seconds, then immediately mirror the rollback inside `ND-CLUSTER-01` policy templates and run a preview diff so controller and device converge cleanly. Follow-up: What NDFC status warns you that switch CLI and controller intent diverged? `Out-of-Sync`.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series NX-OS System Management Configuration Guide, Release 10.4(x) (Checkpoints & Rollback)', url: REFS.nxSysMgmt104 },
      { label: 'Cisco Nexus 9000 Series NX-OS Software Upgrade and Downgrade Guide, Release 10.4(x)', url: REFS.nxUpgrade104 }
    ]
  });

  // =========================================================================
  // 5. ms5d2c-lc-leaf-vpc-maintenance
  // =========================================================================
  addTopic(cisco, CAT, SUB_LIFECYCLE, {
    id: 'ms5d2c-lc-leaf-vpc-maintenance',
    title: 'Leaf & vPC Pair Maintenance Sequencing (Orphan Ports, Peer-Link Drain, delay restore, Partial Capacity)',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Sequence disruptive and GIR-assisted maintenance across EuroForge vPC EVPN leaf pairs (`ALPHA-LEAF-101/102`) while protecting orphan ports, peer-link bandwidth, and post-reload convergence timers.',
    tags: ['vPC', 'Orphan Ports', 'delay restore', 'Peer-Link', 'EVPN Leaf', 'Sequencing'],
    overview: 'Even in an EVPN VXLAN fabric, the ToR **vPC Leaf pair** (`ALPHA-LEAF-101` and `ALPHA-LEAF-102` in `DC-ALPHA`) remains the trickiest maintenance domain because it blends Layer 3 EVPN VTEP overlays with Layer 2 multi-chassis port-channels and single-homed **orphan ports**. Draining `ALPHA-LEAF-101` shifts all dual-homed server flows onto `ALPHA-LEAF-102` and forces any orphan-port traffic arriving on `ALPHA-LEAF-102` across the vPC peer-link if `ALPHA-LEAF-101` stays partially up. Worse, when `ALPHA-LEAF-101` reboots, bringing vPC member ports up **before** OSPF, BGP EVPN Type-2/Type-5 routes, and vPC CFS MAC/ARP sync complete causes severe blackholing unless `delay restore` and GIR are tuned properly.',
    keyConcepts: [
      { term: 'Orphan Port Audit & `vpc orphan-port suspend`', detail: 'Dual-homed hosts survive leaf maintenance via LACP failover; single-homed **orphan ports** connected only to `ALPHA-LEAF-101` **lose connectivity** during reload. Configuring `vpc orphan-port suspend` on critical non-vPC ports forces them down immediately if the peer-link fails, preventing split-brain orphan blackholing.' },
      { term: 'Peer-Link Drain & East-West Capacity Shifting', detail: 'When `ALPHA-LEAF-101` enters GIR (`system mode maintenance`), vPC shifts active forwarding and multicast/HSRP/PIM roles to `ALPHA-LEAF-102` and suspends vPC member legs on `101`. Verify `ALPHA-LEAF-102` uplinks and peer-link have sufficient capacity before touching `101`.' },
      { term: '`delay restore` & `delay restore interface-vlan` Convergence Guard', detail: 'After `ALPHA-LEAF-101` reloads, `delay restore <seconds>` (default 30s; often raised to `60–180s` in scaled EVPN fabrics) holds vPC legs down until OSPF/BGP EVPN underlay/overlay and peer-link CFS sync stabilize. `delay restore interface-vlan` similarly protects Anycast/SVI routing until Layer 2 MAC/ARP tables sync.' },
      { term: 'Strict Serial Peer Sequencing (Never Concurrent)', detail: 'Never start maintenance on `ALPHA-LEAF-102` until `ALPHA-LEAF-101` reports `vPC status: peer adjacency formed ok`, zero Type-1/Type-2 consistency failures, full `show bgp l2vpn evpn summary` prefixes, and clean traffic counters.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge ALPHA-LEAF-101 / 102 Serial Maintenance Flow',
        title: 'EuroForge ALPHA-LEAF-101 / 102 Serial Maintenance Flow',
        detail: 'ASCII Sequencing:\n```\n[ALPHA-LEAF-101] <=== vPC Peer-Link + Keepalive ===> [ALPHA-LEAF-102]\n       |                                                    |\n   (vPC Po10) + [Orphan Port Eth1/12!]                  (vPC Po10)\n       |                                                    |\nStep 1: Verify vPC Type-1/2 consistency & identify Orphan Port Eth1/12 owners!\nStep 2: GIR on ALPHA-LEAF-101 -> Po10 drains to 102; Eth1/12 impacted on reload\nStep 3: Upgrade/Reload 101 -> delay restore (120s) waits for EVPN + CFS sync\nStep 4: Exit GIR on 101, verify 100% Po10 active/active BEFORE touching 102\n```'
      },
      {
        term: 'Secondary-First vs Primary-First vPC Maintenance Rule',
        title: 'Secondary-First vs Primary-First vPC Maintenance Rule',
        detail: 'Best practice upgrades the **operational secondary** vPC peer first (`show vpc role`), validating recovery completely before touching the **operational primary** peer. When the operational primary enters GIR or reloads, control-plane peer-link suspension rules rely on `peer-keepalive` being 100% healthy so the secondary takes over cleanly without dual-active or dual-suspend.'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: verify `vPC peer-keepalive status` is `peer is alive`, `Type-1 consistency` is `success`, and every single-homed orphan port on the target leaf is either migrated, accepted in the CAB outage notice, or has an application drain. **Risk Warning**: Reloading a vPC leaf when `peer-keepalive` is down or `delay restore` is too short (`<30s` on large EVPN tables) causes silent blackholing of returning server traffic before BGP EVPN Type-2 routes re-populate.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before isolating `ALPHA-LEAF-101`, confirm `ALPHA-LEAF-102` passes `show vpc` and capture `snapshot create pre-vpc-101`. If vPC member ports on `101` fail consistency checks after reload or drop packets upon re-insertion, immediately re-isolate `101` (`system mode maintenance` or shut down vPC member Po links cleanly) so `102` carries 100% of dual-homed server traffic while diagnosing Type-1/Type-2 mismatches or rolling back software.'
      }
    ],
    cliConfigs: [
      {
        title: 'Pre-Maintenance vPC Role, Consistency & Orphan Port Audit (Simulated evidence)',
        label: 'Pre-Maintenance vPC Role, Consistency & Orphan Port Audit (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify vPC role, peer-keepalive, consistency, and orphan ports BEFORE drain
show vpc brief
show vpc role
show vpc consistency-parameters global
show vpc orphan-ports
show port-channel summary`
      },
      {
        title: 'Tune vPC delay restore & GIR Isolation Sequence on ALPHA-LEAF-101 (Simulated evidence)',
        label: 'Tune vPC delay restore & GIR Isolation Sequence on ALPHA-LEAF-101 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Ensure safe EVPN convergence timers on vPC domain
configure terminal
  vpc domain 101
    peer-switch
    delay restore 120
    delay restore interface-vlan 30
    auto-recovery reload-delay 240
  end

! Isolate operational secondary peer first via GIR
configure terminal
  system mode maintenance
  end
show vpc brief | include status|keepalive`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc orphan-ports` exposes any single-homed hosts requiring outage scheduling, `delay restore 120` holds vPC legs down post-reload until EVPN/CFS convergence completes, and `show vpc brief` confirms `peer-keepalive` remains `alive` before the second peer is touched.',
    comparisonTable: {
      title: 'Host Attachment Behavior During vPC Leaf GIR & Reload Maintenance',
      headers: ['Attachment Type', 'During GIR Drain', 'During Leaf Reload', 'Post-Reload Re-Insertion Risk'],
      rows: [
        ['Dual-Homed vPC LACP Port-Channel', 'Drains to surviving peer (`ALPHA-LEAF-102`)', 'Survives on peer at 50% NIC bandwidth', 'Blackhole if `delay restore` < EVPN convergence time'],
        ['Single-Homed Orphan Port (No `suspend`)', 'Remains up unless `shutdown` used; traffic crosses peer-link', '100% down during leaf reload', 'Orphan traffic fails if peer-link drops while `101` is up'],
        ['Orphan Port (`vpc orphan-port suspend`)', 'Active while peer-link up; suspends on peer-link loss', '100% down during leaf reload', 'Prevents split-brain traffic if peer-link fails mid-window'],
        ['Dual-Homed Active/Standby NIC (Non-LACP)', 'Standby fails over only on link-down (`shutdown` needed)', 'Fails over when leaf shuts ports or reloads', 'Unplanned failback if `auto-failback` triggers early']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Servers dual-homed to `ALPHA-LEAF-101/102` suffer 15–40 seconds of inbound packet drop right after `101` finishes rebooting',
        causes: [
          'vPC `delay restore` expired before BGP EVPN Type-2/Type-5 routes and NVE VXLAN tunnels finished establishing.',
          'Server LACP bonded onto `101` before `101` had full underlay/overlay reachability, blackholing hashed return flows.'
        ],
        resolution: [
          'Measure actual BGP EVPN + OSPF + NVE convergence time during testing and set `delay restore` (e.g., `120–180` seconds) above that worst-case time.',
          'Keep `system mode maintenance on-reload` or verify EVPN state before un-suspending vPC legs.'
        ]
      },
      {
        symptom: 'After upgrading `ALPHA-LEAF-101` to NX-OS 10.4(3)F while `ALPHA-LEAF-102` is still on 10.3(x), vPC Type-1 or VLANs suspend',
        causes: [
          'Transient configuration or feature default mismatch between 10.3(x) and 10.4(x) triggered a vPC `Type-1` consistency failure.',
          'A `graceful consistency-check` setting was disabled or an SVI/VNI parameter changed during upgrade.'
        ],
        resolution: [
          'Run `show vpc consistency-parameters global` and `show vpc consistency-parameters vlans` on both peers to find the exact mismatched attribute.',
          'Align the mismatched parameter or complete `102` upgrade promptly within the same approved window after restoring service.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: vPC Leaf Pair Serial Maintenance & Orphan Port Mitigation',
      objectives: [
        'Identify orphan ports and tune `delay restore` for EVPN VTEP convergence',
        'Verify vPC consistency checks before moving to the second peer'
      ],
      steps: [
        'On `ALPHA-LEAF-101` and `ALPHA-LEAF-102`, inspect `show vpc role` and `show vpc orphan-ports` to determine which leaf goes first and which hosts will lose connectivity.',
        'Configure `delay restore 120` and `delay restore interface-vlan 30` under `vpc domain 101`.',
        'Simulate isolating the secondary leaf, confirm peer-link load and keepalive status, and document the exact gate checklist required before touching the primary leaf.'
      ]
    },
    interviewQA: [
      { q: 'Why does `show vpc orphan-ports` have to be checked before draining a vPC leaf even when most servers are dual-homed?', a: 'B1-B2: Single-homed devices attached to only one leaf (orphan ports) lose all connectivity when that leaf reloads. Senior Detail: Legacy appliances, OOB controllers, or mis-cabled servers with one dead SFP appear as orphan ports on `ALPHA-LEAF-101`. Assuming "vPC means hitless" causes unannounced outages for those hosts. Checking `show vpc orphan-ports` forces either dual-homing remediation or explicit CAB downtime notice. Follow-up: What does `vpc orphan-port suspend` do? It shuts the orphan port if the vPC peer-link fails so traffic won’t blackhole.', difficulty: 'Foundation' },
      { q: 'What problem does `delay restore` solve on a VXLAN EVPN vPC leaf reboot, and why is the 30-second default often insufficient?', a: 'B1-B2: `delay restore` keeps vPC port-channels down after reboot until underlay routing and EVPN overlay tables finish syncing. Senior Detail: In large fabrics with thousands of EVPN Type-2/Type-5 routes and VNI mappings, OSPF, BGP EVPN, NVE tunnel bring-up, and CFS MAC/ARP sync often exceed 30 seconds. If vPC ports come up early, servers hash packets onto the leaf before it can route or encapsulate them, causing blackholes. Increasing `delay restore` to 120–180s prevents premature traffic attraction. Follow-up: What complementary timer delays SVIs? `delay restore interface-vlan`.', difficulty: 'Intermediate' },
      { q: 'Why must `vPC peer-keepalive` be verified `alive` before putting the operational primary vPC leaf into maintenance?', a: 'B1-B2: Without a healthy keepalive, the secondary peer cannot distinguish a peer reload from a split-brain peer-link failure. Senior Detail: If the peer-link drops while `peer-keepalive` is down, the vPC secondary assumes the primary is still active (`dual-active` risk) and suspends all its own vPC member ports—causing a total rack outage when the primary actually went down for maintenance. Follow-up: Where should the vPC peer-keepalive link terminate? Dedicated out-of-band `mgmt0` or isolated L3 link, never across the vPC peer-link.', difficulty: 'Senior' },
      { q: 'In `DC-ALPHA`, you upgraded `ALPHA-LEAF-101` cleanly, but notice `ALPHA-LEAF-102` is running 100% of vPC traffic at 72% uplink capacity. Do you immediately upgrade `102`?', a: 'B1-B2: No—first confirm `101` is fully restored and carrying active-active traffic so `102` is not upgraded while `101` is unready, and verify `101` can carry 100% of the load. Senior Detail: Upgrading `102` when `101` has lingering EVPN sync errors or disabled uplinks causes a full rack outage. First exit GIR on `101`, confirm active-active LACP hashing (`~36%` per leaf), validate zero Type-1 consistency mismatches, and confirm `101` handles 72% safely before draining `102`. Follow-up: What happens to the orphan ports on `101` vs `102`? Orphan ports on `101` already suffered their window; orphan ports on `102` will drop during `102` reload.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series NX-OS vPC Configuration Guide, Release 10.4(x)', url: REFS.nxVpc104 },
      { label: 'Cisco Nexus 9000 Series NX-OS System Management Configuration Guide, Release 10.4(x)', url: REFS.nxSysMgmt104 }
    ]
  });

  // =========================================================================
  // 6. ms5d2c-lc-spine-bgw-dci-maint
  // =========================================================================
  addTopic(cisco, CAT, SUB_LIFECYCLE, {
    id: 'ms5d2c-lc-spine-bgw-dci-maint',
    title: 'Spine, Border Gateway (ALPHA-BGW-01) & DCI Carrier Maintenance Without Blind Traffic Blackholes',
    level: 'Principal',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Coordinate Spine/Route-Reflector, EVPN Multi-Site Border Gateway (`ALPHA-BGW-01`), and DCI carrier maintenance across `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA` without triggering silent asymmetric or Multi-Site blackholes.',
    tags: ['Spine Maintenance', 'BGW', 'EVPN Multi-Site', 'DCI', 'dci-tracking', 'Graceful Shutdown'],
    overview: 'Maintaining Leafs affects single racks; maintaining **Spines (`ALPHA-SPINE-01/02`)**, **EVPN Multi-Site Border Gateways (`ALPHA-BGW-01/02`)**, or **DCI carrier circuits** affects the entire fabric or multi-DC interconnect. A **blind traffic blackhole** happens when a device or carrier stops forwarding data-plane packets while its control plane continues advertising reachability (e.g., an un-drained BGW losing DCI reachability without `evpn multisite dci-tracking`, or an optical DWDM carrier dropping one direction silently without link-down). Safe Multi-Site maintenance relies on symmetric Route-Reflector/Spine redundancy, `dci-tracking`/`fabric-tracking`, BGP `graceful-shutdown` community/local-pref shifting, and verifying remote BGWs in `DC-BETA` and `DR-GAMMA` converge onto `ALPHA-BGW-02` **before** `ALPHA-BGW-01` reloads.',
    keyConcepts: [
      { term: 'Spine Maintenance: Underlay ECMP Drain + EVPN Route Reflector Continuity', detail: 'EuroForge Spines (`ALPHA-SPINE-01/02`) simultaneously provide 50% of underlay ECMP forwarding AND serve as BGP EVPN Route Reflectors (and often Anycast-RP for PIM underlay multicast). Draining `ALPHA-SPINE-01` via GIR shifts ECMP onto `ALPHA-SPINE-02`, but only if every Leaf maintains an established EVPN RR session and RP peering to `ALPHA-SPINE-02`.' },
      { term: 'Border Gateway (`ALPHA-BGW-01`) Multi-Site Drain Mechanics', detail: 'An Anycast/vPC BGW owns a shared **VIP (Virtual IP)** for inter-site VXLAN termination and a unique **PIP (Primary IP)** for intra-site NVE/DF elections. Putting `ALPHA-BGW-01` into GIR (and/or shutting DCI/fabric links cleanly after BGP `graceful-shutdown`) withdraws `ALPHA-BGW-01`’s VIP path and shifts Designated Forwarder (DF) BUM replication to `ALPHA-BGW-02`.' },
      { term: '`evpn multisite dci-tracking` & `fabric-tracking` Blackhole Prevention', detail: 'If all DCI links on `ALPHA-BGW-01` fail while fabric links stay up, `dci-tracking` automatically withdraws `ALPHA-BGW-01`’s Multi-Site VIP from `DC-ALPHA` Leafs so intra-site nodes stop sending inter-site traffic into a dead-end BGW. Conversely, `fabric-tracking` withdraws DCI reachability if fabric uplinks fail.' },
      { term: 'DCI Carrier Maintenance Without Blind Blackholes', detail: 'Carrier optical/L2-VPN maintenance can drop packets without dropping Ethernet carrier-detect on the BGW port. Always pre-drain the target DCI circuit using `bgp graceful-shutdown` (RFC 8326 community `65535:0` or local-preference drop + AS-path prepend) and hardware BFD before the carrier touches fiber.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Multi-Site Drain Before ALPHA-BGW-01 or DCI Carrier Work',
        title: 'EuroForge Multi-Site Drain Before ALPHA-BGW-01 or DCI Carrier Work',
        detail: 'ASCII Multi-Site Drain:\n```\n  [DC-ALPHA Leafs] ---> (PIP/VIP) ---> [ALPHA-BGW-01] ===X DCI-Link-1 (Maint) ===> [DC-BETA BGWs]\n         |                                 (Drained)                                    ^\n         +------------> (VIP) -------> [ALPHA-BGW-02] === Active DCI-Link-2 ===========+\n\nVerify on DC-BETA & DR-GAMMA BGWs BEFORE reload:\n 1) Multi-Site DF election shifted to ALPHA-BGW-02\n 2) Remote Type-2/Type-5 next-hop = ALPHA-BGW-02 VIP/DCI path\n 3) DCI-Link-1 counters = 0 pps user traffic\n```'
      },
      {
        term: 'Anycast-RP & Multicast Underlay Caveat on Spine Maintenance',
        title: 'Anycast-RP & Multicast Underlay Caveat on Spine Maintenance',
        detail: 'If `DC-ALPHA` uses PIM ASM Anycast-RP on `ALPHA-SPINE-01/02` for VXLAN BUM replication, verify MSDP/Anycast-RP peering and PIM DR states on `ALPHA-SPINE-02` before isolating `ALPHA-SPINE-01`. Otherwise, newly created L2VNI multicast groups may fail BUM delivery during Spine maintenance.'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: confirm `ALPHA-SPINE-02` (for Spine work) or `ALPHA-BGW-02` (for BGW work) is 100% healthy with all EVPN/DCI sessions `Established`, and verify peak DCI traffic fits within surviving capacity (`<45%` pre-drain). **Risk Warning**: Never reload `ALPHA-BGW-01` before confirming `DC-BETA` and `DR-GAMMA` BGWs have shifted EVPN routes to `ALPHA-BGW-02`; missing `dci-tracking` or un-drained DCI eBGP causes multi-second to indefinite inter-site blackholing.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before applying BGP `graceful-shutdown` or GIR on `ALPHA-BGW-01` / `ALPHA-SPINE-01`, save `checkpoint pre-bgw-drain` and `snapshot create pre-bgw-01`. If draining DCI Link-1 causes unexpected drops or congestion on DCI Link-2, immediately remove `graceful-shutdown` / exit maintenance mode (`no system mode maintenance`) on the intact device to restore dual-path ECMP within seconds.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Multi-Site Tracking, DF State & Apply BGP Graceful Shutdown on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Verify Multi-Site Tracking, DF State & Apply BGP Graceful Shutdown on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9364C-GX / BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify DCI/Fabric tracking and Multi-Site DF status before drain
show evpn multisite dci-links
show evpn multisite fabric-links
show nve multisite dci-links
show bgp l2vpn evpn summary

! Pre-drain DCI eBGP before carrier or BGW maintenance
configure terminal
  router bgp 65100
    neighbor 198.51.100.2
      graceful-shutdown 300 activate
  end`
      },
      {
        title: 'GIR Drain & Post-Drain Verification Across EuroForge BGW / Spine (Simulated evidence)',
        label: 'GIR Drain & Post-Drain Verification Across EuroForge BGW / Spine (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9364C-GX) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Isolate BGW or Spine cleanly via GIR once graceful-shutdown converged
snapshot create pre-bgw-alpha01
configure terminal
  system mode maintenance
  end

! Confirm Multi-Site VIP withdrawal and zero active traffic on drained DCI links
show nve interface nve 1 detail
show interface Ethernet1/49 counters brief
show bgp l2vpn evpn neighbors 198.51.100.2`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show evpn multisite dci-links` and `fabric-links` confirm tracking is active, `graceful-shutdown` shifts DCI eBGP preference cleanly to `ALPHA-BGW-02` before link teardown, and `show interface counters brief` drops to negligible control-plane keepalives prior to reload.',
    comparisonTable: {
      title: 'Spine vs Border Gateway (BGW) vs DCI Carrier Maintenance Mechanics',
      headers: ['Target Component', 'Primary Blast Radius', 'Key Blackhole Risk', 'Mandatory Drain / Tracking Controls'],
      rows: [
        ['Fabric Spine (`ALPHA-SPINE-01`)', '50% fabric ECMP + 1 RR + Anycast-RP slice', 'Underlay/RR asymmetry or PIM RP outage', 'GIR `system mode maintenance`; verify `SPINE-02` RR & RP first'],
        ['Border Gateway (`ALPHA-BGW-01`)', 'Inter-site VIP/PIP, DCI eBGP, Multi-Site BUM DF', 'Dead-end VIP attracting fabric traffic with DCI down', '`evpn multisite dci-tracking` + `fabric-tracking` + BGP `graceful-shutdown` + GIR'],
        ['DCI Carrier Circuit', 'Site-to-site WAN/DWDM transport between `DC-ALPHA` & `DC-BETA`', 'Silent unidirectional/L2 drop without link-down', 'Hardware BFD on DCI underlay + BGP `graceful-shutdown` prior to splice']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Inter-site traffic from `DC-ALPHA` to `DC-BETA` blackholes when `ALPHA-BGW-01`’s DCI link goes down for carrier work',
        causes: [
          '`evpn multisite dci-tracking` was not configured on the DCI physical interfaces of `ALPHA-BGW-01`, so `ALPHA-BGW-01` kept its Multi-Site VIP active inside `DC-ALPHA`.',
          'Carrier failure dropped L2 Ethernet transport transparently without bringing down the physical SFP port on `ALPHA-BGW-01`.'
        ],
        resolution: [
          'Configure `evpn multisite dci-tracking` on all DCI interfaces and `evpn multisite fabric-tracking` on all fabric uplinks.',
          'Enable aggressive BFD (`bfd interval 100 min_rx 100 multiplier 3`) on DCI underlay BGP peers and pre-drain via `graceful-shutdown` before carrier work.'
        ]
      },
      {
        symptom: 'After restoring `ALPHA-BGW-01` from maintenance, BUM traffic duplicates or drops briefly between `DC-ALPHA` and `DR-GAMMA`',
        causes: [
          '`ALPHA-BGW-01` reclaimed Multi-Site Designated Forwarder (DF) status before its fabric-facing NVE/BGP EVPN tables finished syncing.',
          'GIR `no system mode maintenance` restored fabric and DCI peers simultaneously without delay.'
        ],
        resolution: [
          'Verify `nve multisite border-gateway` delay-restore timer (`delay-restore time <seconds>`, e.g. `180–300s`) so the returning BGW waits for fabric/DCI convergence before assuming DF/VIP forwarding.',
          'Confirm `show nve multisite dci-links` and `show bgp l2vpn evpn summary` reach full prefix counts before closing the window.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Zero-Blackhole BGW & DCI Carrier Drain Sequence',
      objectives: [
        'Validate `evpn multisite dci-tracking` and `fabric-tracking` behavior under link loss',
        'Practice BGP `graceful-shutdown` pre-draining before carrier fiber maintenance'
      ],
      steps: [
        'Audit `ALPHA-BGW-01` config to verify `evpn multisite dci-tracking` on DCI ports and `evpn multisite fabric-tracking` on Spine ports.',
        'Apply `graceful-shutdown 300 activate` on the DCI eBGP neighbor toward `DC-BETA`, and verify on `DC-BETA` BGWs that `ALPHA-BGW-02` becomes the preferred next-hop.',
        'Place `ALPHA-BGW-01` in `system mode maintenance`, confirm 0 user pps on the drained DCI interface, and document the `nve multisite` delay-restore verification.'
      ]
    },
    interviewQA: [
      { q: 'What is a "blind traffic blackhole" during DCI carrier maintenance, and why does physical interface link-down detection fail to stop it?', a: 'B1-B2: Carrier optical or L2 transport work can drop packets silently while keeping the switch SFP link up, causing blackholes until routing timers expire. Senior Detail: When a DWDM transponder or carrier Ethernet cloud interrupts transit without dropping local PHY link state on `ALPHA-BGW-01`, BGP keeps advertising routes until 90–180s Hold-Time expires. Running BFD over the DCI underlay and proactively applying BGP `graceful-shutdown` before the carrier touches fiber eliminates this blind spot. Follow-up: What Cisco Multi-Site knob withdraws the BGW VIP if DCI ports go down? `evpn multisite dci-tracking`.', difficulty: 'Foundation' },
      { q: 'Why do EuroForge Border Gateways require both `evpn multisite dci-tracking` and `evpn multisite fabric-tracking`?', a: 'B1-B2: `dci-tracking` prevents fabric leafs from sending inter-site traffic to a BGW that lost DCI, while `fabric-tracking` stops remote sites from sending traffic to a BGW that lost its local fabric. Senior Detail: Without `dci-tracking`, `ALPHA-BGW-01` still attracts inter-site flows from `DC-ALPHA` Leafs even though its DCI links are down. Without `fabric-tracking`, `DC-BETA` keeps sending traffic to `ALPHA-BGW-01` even though it cannot reach `DC-ALPHA` Leafs. Both tracking policies keep Multi-Site VIP advertisement coupled to end-to-end health. Follow-up: Should tracking be applied on SVIs or physical/port-channel interfaces? On the physical/port-channel interfaces facing fabric and DCI.', difficulty: 'Intermediate' },
      { q: 'During `ALPHA-SPINE-01` maintenance in `DC-ALPHA`, why must you verify Route Reflector and Anycast-RP status on `ALPHA-SPINE-02` before running GIR?', a: 'B1-B2: Spines often host BGP EVPN Route Reflectors and PIM Anycast-RP in addition to underlay ECMP, so an unhealthy surviving Spine breaks the control plane. Senior Detail: Even if `ALPHA-SPINE-02` links are physically up, a stale BGP EVPN RR process or missing MSDP/Anycast-RP peering on `SPINE-02` means isolating `SPINE-01` immediately breaks inter-Leaf EVPN route distribution or L2VNI BUM multicast delivery. Verify `show bgp l2vpn evpn summary` and `show ip pim rp` on `SPINE-02` first. Follow-up: What percentage of Spine capacity remains during `SPINE-01` maintenance in a 2-Spine fabric? 50%.', difficulty: 'Senior' },
      { q: 'When `ALPHA-BGW-01` finishes a disruptive NX-OS 10.4 upgrade and boots back up, what prevents it from reclaiming Multi-Site VIP/DF duties before its EVPN tables are ready?', a: 'B1-B2: The Multi-Site delay-restore timer holds the BGW out of active VIP/DF forwarding until fabric and DCI BGP sessions stabilize. Senior Detail: Just like vPC `delay restore`, EVPN Multi-Site includes a `delay-restore` timer under `evpn multisite border-gateway` (commonly 180–300 seconds) so `ALPHA-BGW-01` completes underlay OSPF/BGP convergence and syncs full Type-2/Type-3/Type-5 EVPN state from `DC-ALPHA` and `DC-BETA` before announcing the Multi-Site VIP and participating in DF elections. Follow-up: What happens if you reload `ALPHA-BGW-02` before that timer finishes on `01`? Total Multi-Site outage between `DC-ALPHA` and `DC-BETA/DR-GAMMA`.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series NX-OS VXLAN Configuration Guide, Release 10.4(x) (EVPN Multi-Site)', url: REFS.nxVxlan104 },
      { label: 'Cisco Nexus 9000 Series NX-OS System Management Configuration Guide, Release 10.4(x)', url: REFS.nxSysMgmt104 }
    ]
  });

  // =========================================================================
  // 7. ms5d2c-lc-degraded-capacity-ops
  // =========================================================================
  addTopic(cisco, CAT, SUB_LIFECYCLE, {
    id: 'ms5d2c-lc-degraded-capacity-ops',
    title: 'Operating & Aborting Maintenance Under Reduced Redundancy (Degraded Spines, Single BGW, Saturated DCI)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Quantify capacity thresholds and enforce hard Go/Abort governance when EuroForge already operates in a degraded N-1 state across Spines, Border Gateways, or saturated DCI links.',
    tags: ['Degraded Capacity', 'N-1', 'Abort Criteria', 'DCI Saturation', 'Risk Management', 'EuroForge'],
    overview: 'Standard maintenance runbooks assume a healthy `2N` or `N+1` starting baseline. Real enterprise data centers frequently enter a change window **already degraded**: one optical transceiver on `ALPHA-SPINE-02` is throwing CRC errors, `ALPHA-BGW-02` is RMA-pending, or a DCI carrier circuit between `DC-ALPHA` and `DC-BETA` is sitting at 70% peak load. Performing routine maintenance on the remaining healthy twin converts an `N-1` anomaly into a **total fabric partition or >100% congestion collapse**. Principal engineers enforce strict capacity math (pre-drain headroom ceilings), hard abort triggers, and emergency traffic-engineering mitigations when forced to operate under reduced redundancy.',
    keyConcepts: [
      { term: 'Zero-Tolerance Single-Point-of-Failure (SPOF) Abort Rule', detail: 'Never intentionally isolate or reload the sole surviving Spine (`ALPHA-SPINE-01` when `02` is down), sole surviving BGW (`ALPHA-BGW-01` when `02` is offline), or sole active vPC peer unless executing an emergency break-fix approved explicitly as a full service outage.' },
      { term: 'Pre-Drain Link Utilization Ceiling (<= 45% Rule)', detail: 'In a symmetric 2-path design (2 Spines, 2 BGWs, or 2 DCI circuits), draining one path doubles load onto the survivor. If pre-drain peak utilization exceeds **45–50%**, draining triggers immediate tail-drop congestion (>90–100% load), risking BGP/BFD flaps on the surviving path unless traffic is shed first.' },
      { term: 'Pause-and-Hold vs Roll-Forward vs Abort Mid-Window', detail: 'If a second fault occurs while `ALPHA-LEAF-101` is drained: (1) if `101` has NOT started flashing/reloading, **Abort & Exit GIR immediately**; (2) if `101` is mid-reload, **Pause touching `102`** and recover `101` cleanly; (3) never stack a second disruptive action onto an already degraded domain.' },
      { term: 'QoS & Control-Plane Protection Under Saturated DCI', detail: 'If emergency work must proceed over a degraded DCI link near saturation, verify QoS queuing prioritizes CS6/NC1 routing/BFD/EVPN control-plane packets and `ND-CLUSTER-01` management over bulk storage replication so congestion never tears down BGP Multi-Site peering.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Degraded-State Capacity Math & Partition Risk',
        title: 'EuroForge Degraded-State Capacity Math & Partition Risk',
        detail: 'ASCII Capacity & Risk Check:\n```\nHealthy 2-DCI Baseline:   DCI-1 (35% of 100G) + DCI-2 (35% of 100G) = 70G total\n  -> Drain DCI-1 => DCI-2 carries 70G (70%) -> SAFE (30% burst headroom)\n\nDegraded 2-DCI Baseline:  DCI-1 (65% of 100G) + DCI-2 (65% of 100G) = 130G total\n  -> Drain DCI-1 => DCI-2 demands 130G/100G (130%!) -> CONGESTION COLLAPSE!\n  => MANDATORY ABORT until bulk replication throttled < 45% per link.\n```'
      },
      {
        term: 'Partial Spine Degradation (Asymmetric Line-Card / Optic Loss)',
        title: 'Partial Spine Degradation (Asymmetric Line-Card / Optic Loss)',
        detail: 'If `ALPHA-SPINE-02` lost 4 of 16 Leaf uplinks, `show bgp l2vpn evpn summary` may still look green while ECMP hashing pushes uneven load onto surviving ports. Taking `ALPHA-SPINE-01` offline for maintenance leaves disconnected Leafs with **zero** Spine uplinks—requiring a pre-flight check that every Leaf has >=1 healthy uplink to the surviving Spine.'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: compute post-drain peak utilization (`Sum of active links / Surviving link capacity`), verify every Leaf/BGW has an independent path through the surviving twin, and obtain executive outage sign-off if any SPOF exists. **Risk Warning**: Never assume GIR or ISSU can bypass physical bandwidth physics or missing hardware redundancy; saturating a surviving DCI link during maintenance frequently triggers BFD/BGP hold-timer drops, turning congestion into a total Multi-Site disconnect.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'At the first sign of surviving-link saturation (>85% sustained or output-queue drops) or secondary peer instability during drain, execute `no system mode maintenance` (or remove BGP `graceful-shutdown`) immediately to re-spread traffic across all paths within seconds. If an upgrade cannot be aborted mid-boot, throttle non-critical replication/backup flows at server/storage tiers and hold all subsequent nodes (`ALPHA-LEAF-102`, `ALPHA-BGW-02`) frozen until redundancy returns to `2N`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit Link Saturation, Queue Drops & Per-Leaf Spine Reachability Before Drain (Simulated evidence)',
        label: 'Audit Link Saturation, Queue Drops & Per-Leaf Spine Reachability Before Drain (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify interface load, CRC errors, and output discards across DCI & Spine links
show interface counters errors | exclude "0\s+0\s+0\s+0"
show interface Ethernet1/49-54 | include Ethernet|rate|discard|drop
show queuing interface Ethernet1/49

! Verify every Leaf maintains active OSPF/BGP paths through surviving Spine-02
show ip ospf neighbors
show bgp l2vpn evpn summary`
      },
      {
        title: 'Emergency Abort of GIR Drain & Control-Plane QoS Verification (Simulated evidence)',
        label: 'Emergency Abort of GIR Drain & Control-Plane QoS Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! If surviving DCI/Spine saturates or peer degrades during drain, abort immediately:
configure terminal
  no system mode maintenance
  router bgp 65100
    neighbor 198.51.100.2
      no graceful-shutdown 300 activate
  end

! Confirm control-plane QoS & BFD stability under heavy load
show bfd neighbors
show policy-map interface control-plane`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Interface rate and error checks expose hidden CRC faults or >45% saturation before drain starts, and aborting via `no system mode maintenance` + `no graceful-shutdown` restores dual-path ECMP load sharing immediately.',
    comparisonTable: {
      title: 'Degraded-Redundancy Go / Hold / Abort Decision Matrix',
      headers: ['Observed Pre-Window or Mid-Window Fault', 'Impact If Maintenance Proceeds', 'Mandatory Engineering Action', 'Exception / Mitigation Path'],
      rows: [
        ['`ALPHA-SPINE-02` down or missing Leaf uplinks', '100% intra-fabric partition for affected Leafs', 'HARD ABORT — Do not drain `ALPHA-SPINE-01`', 'Restore `SPINE-02` hardware first'],
        ['`ALPHA-BGW-02` offline or DCI links down', 'Total `DC-ALPHA <-> DC-BETA/DR-GAMMA` outage', 'HARD ABORT — Do not touch `ALPHA-BGW-01`', 'Emergency CAB outage approval + `DR-GAMMA` failover'],
        ['DCI links >50% sustained utilization each', '>100% overload & tail-drop on surviving DCI', 'HOLD / ABORT until traffic <45% per link', 'Pause/throttle inter-DC storage replication first'],
        ['`ALPHA-LEAF-102` shows vPC keepalive down', 'Dual-active or dual-suspend rack outage', 'HOLD — Repair `peer-keepalive` before touching `101`', 'Verify OOB `mgmt0` reachability & VRF routing'],
        ['CRC errors on surviving link during drain', 'Silent packet corruption on 100% of shifted flows', 'ABORT drain; swap bad optic/fiber before retry', 'Replace SFP/patch cord on degraded twin first']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Draining DCI-1 at 55% load causes BGP EVPN sessions over DCI-2 to flap repeatedly',
        causes: [
          'Combined traffic (`110%` of single DCI capacity) saturated DCI-2 egress queues, starving un-prioritized BGP TCP keepalives or BFD packets.',
          'Bulk VXLAN data traffic and control-plane packets shared the same default queue without CoPP/egress QoS separation.'
        ],
        resolution: [
          'Immediately abort the drain (`no graceful-shutdown` / restore DCI-1) to relieve congestion.',
          'Before rescheduling, throttle inter-DC replication jobs below 45% total link capacity and verify DSCP CS6/EF queuing for BGP/BFD.'
        ]
      },
      {
        symptom: 'After `ALPHA-SPINE-01` enters GIR, `ALPHA-LEAF-104` loses all VXLAN EVPN reachability even though `ALPHA-SPINE-02` is up',
        causes: [
          '`ALPHA-LEAF-104`’s physical uplink to `ALPHA-SPINE-02` was already down (`err-disabled` or fiber fault) prior to the window and went unnoticed.',
          'With `ALPHA-SPINE-01` drained, `ALPHA-LEAF-104` became completely islanded.'
        ],
        resolution: [
          'Immediately exit GIR on `ALPHA-SPINE-01` (`no system mode maintenance`) to restore `ALPHA-LEAF-104` connectivity.',
          'Repair the `ALPHA-LEAF-104 <-> ALPHA-SPINE-02` link and verify full `N`-Spine redundancy across all Leafs before retrying.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Degraded-Capacity Go/Abort Simulation & Saturation Math',
      objectives: [
        'Calculate post-drain utilization across asymmetric and degraded topologies',
        'Execute a mid-window GIR abort procedure when a surviving link reports errors'
      ],
      steps: [
        'Given `DC-ALPHA <-> DC-BETA` carrying 118 Gbps across two 100G DCI links (`~59 Gbps` each), calculate post-drain load if one DCI link is drained and determine the required replication throttle target.',
        'Inspect simulated `show ip ospf neighbors` across `ALPHA-LEAF-101..104` to detect a single-homed Leaf whose link to `ALPHA-SPINE-02` is down.',
        'Write the 3-command emergency abort sequence to restore `ALPHA-SPINE-01` and verify BGP EVPN recovery.'
      ]
    },
    interviewQA: [
      { q: 'Why is 45–50% peak utilization the maximum safe ceiling before draining one path of a 2-path Spine or DCI pair?', a: 'B1-B2: Draining one of two equal paths doubles traffic onto the surviving link, so >50% pre-drain load exceeds 100% capacity. Senior Detail: Setting the threshold at 45% leaves a 10% safety buffer for micro-bursts, VXLAN header overhead, and asymmetric flow hashing. Exceeding 100% triggers tail drops that can starve BGP/BFD keepalives and collapse the entire surviving link. Follow-up: What can you do if business traffic sits at 65% during maintenance hours? Schedule bulk replication throttling or move the window to a lower-traffic period.', difficulty: 'Foundation' },
      { q: 'What hidden pre-condition turns a routine `ALPHA-SPINE-01` upgrade into a full rack outage on `ALPHA-LEAF-104`?', a: 'B1-B2: An unnoticed pre-existing dead uplink between `ALPHA-LEAF-104` and `ALPHA-SPINE-02` leaves that Leaf completely isolated when `SPINE-01` drains. Senior Detail: In large fabrics, a single Leaf losing 1 of 2 Spine uplinks doesn’t trigger an outage, so monitoring alerts are sometimes ignored. Before touching any Spine, you MUST verify that every single Leaf has active OSPF/BGP/BFD adjacency to the surviving Spine(s). Follow-up: What command on `SPINE-02` proves all Leafs are attached? `show ip ospf neighbors` and `show lldp neighbors` count verification.', difficulty: 'Intermediate' },
      { q: 'Suppose `ALPHA-BGW-01` is already offline for RMA and `ALPHA-BGW-02` needs an urgent security patch. How do you handle governance?', a: 'B1-B2: Treat it as a planned zero-redundancy outage requiring explicit CAB/executive sign-off and DR-GAMMA traffic failover, never as a hitless maintenance. Senior Detail: Because `ALPHA-BGW-02` is a single point of failure for `DC-ALPHA` Multi-Site, patching or reloading it severs all `DC-ALPHA <-> DC-BETA` inter-site connectivity for the reboot duration. Either defer until `BGW-01` returns, or shift stateful apps to `DC-BETA`/`DR-GAMMA` before patching `BGW-02` with full outage approval. Follow-up: Would GIR help here? No—there is no peer BGW in `DC-ALPHA` left to drain onto.', difficulty: 'Senior' },
      { q: 'Mid-window, you are about to reload `ALPHA-LEAF-101` after GIR drain when an alert fires for high CRC errors on `ALPHA-LEAF-102`’s uplink. What is your exact decision?', a: 'B1-B2: Abort immediately—exit GIR on `101` before reloading, restore dual redundancy, and fix `102`’s optic first. Senior Detail: Because `101` has not yet entered a non-reversible reboot/flash phase, aborting takes seconds via `no system mode maintenance`. Proceeding to reload `101` forces 100% of rack traffic onto a degrading fiber on `102`, risking widespread packet corruption or total link drop. Always enforce "hold when not yet committed." Follow-up: What if `101` was already mid-reboot? Hold `102` untouched, wait for `101` recovery, and shift traffic off `102` to swap its optic.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series NX-OS System Management Configuration Guide, Release 10.4(x)', url: REFS.nxSysMgmt104 },
      { label: 'Cisco Nexus 9000 Series NX-OS VXLAN Configuration Guide, Release 10.4(x)', url: REFS.nxVxlan104 }
    ]
  });

  // =========================================================================
  // 8. ms5d2c-lc-cab-validation-gate
  // =========================================================================
  addTopic(cisco, CAT, SUB_LIFECYCLE, {
    id: 'ms5d2c-lc-cab-validation-gate',
    title: 'Change Advisory Board (CAB) Evidence Pack, Business Validation, Mandatory Go/Hold/No-Go Criteria & Backout Windows',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Build an audit-grade CAB evidence package and business-SLA validation gate for EuroForge lifecycle changes, integrating honest lab/sim evidence, Go/Hold/No-Go checkpoints, and protected backout windows.',
    tags: ['CAB', 'Governance', 'Go-NoGo', 'Backout Window', 'Business Validation', 'NDFC'],
    overview: 'Technical excellence collapses if change governance is sloppy. A Principal engineer submitting a EuroForge NX-OS upgrade or Multi-Site topology change to the **Change Advisory Board (CAB)** delivers an objective, falsifiable **Evidence Pack**—never vague assurances like "ISSU is hitless." A complete CAB pack couples topology blast-radius diagrams, exact Upgrade Matrix paths, DDTS bug scrubs, verified SHA-512 checksums, and **explicitly labeled lab/simulated vs production verification** with time-boxed **Go / Hold / No-Go gates** and a **protected Backout Window** (point of no return) so EuroForge never enters morning business hours in a half-upgraded or drained state.',
    keyConcepts: [
      { term: 'CAB Evidence Pack Components & Evidence Honesty', detail: 'Every CAB record requires: (1) exact inventory & blast radius (`ALPHA-BGW-01/02`, `ND-CLUSTER-01`), (2) Cisco Matrix path + Release Notes DDTS sign-off, (3) pre-staged SHA-512 verification logs, (4) explicit non-reversible steps (e.g., EPLD flash), and (5) honest labeling separating **Simulated/Lab evidence** from **Live Production pre-checks**.' },
      { term: 'Time-Boxed Backout Window & Point of No Return (PONR)', detail: 'A 4-hour CAB window (`00:00–04:00`) does **not** mean upgrading until `03:55`. Reserve the final 60–90 minutes (`02:30` or `03:00` hard cutoff) strictly for rollback and validation. If step N exceeds schedule past the PONR, engineers execute deterministic backout immediately rather than gambling into business hours.' },
      { term: 'Mandatory Go / Hold / No-Go Gates (`T-24h`, `T-0`, `T+Drain`, `T+Insert`)', detail: 'Four formal gates prevent cascading mistakes: `T-24h` (staging & flash/SHA-512), `T-0` (live `N` redundancy & <=45% load check), `T+Drain` (confirm zero unexpected drops & peer carrying load before reboot), and `T+Insert` (snapshot diff + business probe pass before advancing to peer).' },
      { term: 'Business-Layer Validation Beyond `show bgp`', detail: 'Passing `show bgp l2vpn evpn summary` is necessary but insufficient. Final closure requires synthetic L2/L3 application probes across `DC-ALPHA <-> DC-BETA <-> DR-GAMMA`, vMotion/DB heartbeat latency checks, `ND-CLUSTER-01` `In-Sync` compliance confirmation, and zero sustained packet loss (`<0.01%`).' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge 4-Hour CAB Window & Backout Timeline',
        title: 'EuroForge 4-Hour CAB Window & Backout Timeline',
        detail: 'ASCII Window Budget:\n```\n[T-24h] Pre-stage images, SHA-512, Upgrade Matrix, checkpoint backups\n   |\n[00:00 T-0 Gate]      Confirm 2N health, 0 cores, DCI <45% -> GO / NO-GO\n[00:15 T+Drain]     GIR on Node-1 -> Verify peer carries 100% -> GO / ABORT\n[00:30-01:30]       Upgrade & verify Node-1 + business probes -> PASS / BACKOUT\n[01:30-02:45]       GIR & Upgrade Node-2 + full fabric probes\n[02:45 HARD PONR]   Point of No Return: If Node-2 or fabric unverified -> BACKOUT!\n[02:45-04:00]       Protected Backout & Final Business SLA Sign-off Buffer\n```'
      },
      {
        term: 'Why Evidence Honesty Protects Engineering Credibility',
        title: 'Why Evidence Honesty Protects Engineering Credibility',
        detail: 'Never present synthetic simulator outputs or dry-run templates as tested production results. CAB documentation must explicitly tag any pre-change Containerlab/simulator verification as **Simulated evidence**, while real pre-checks executed on `ALPHA-LEAF-101` or `ND-CLUSTER-01` carry timestamped device outputs and checksums.'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: written CAB approval, verified OOB console server access, active application owner on-call for synthetic validation, and published Go/No-Go phone bridge. **Risk Warning**: Starting the second half of a redundant pair (`ALPHA-BGW-02` or `ALPHA-LEAF-102`) after the Point of No Return (`PONR`) without sufficient backout time is the single most common cause of extended daytime P1 outages.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Define step-specific backout procedures in the CAB pack before `T-0`: (1) Config failure -> `rollback running-config checkpoint <name> atomic` + NDFC intent revert (< 5 min), (2) Pre-reboot drain issue -> `no system mode maintenance` (< 2 min), (3) Post-upgrade software regression -> GIR drain + `install all nxos bootflash:<prior.bin>` (< 20 min per node within the protected 75-minute backout buffer).'
      }
    ],
    cliConfigs: [
      {
        title: 'Generate Auditable Pre-Change Evidence Bundle on EuroForge Switch (Simulated evidence)',
        label: 'Generate Auditable Pre-Change Evidence Bundle on EuroForge Switch (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Archive config, checkpoint, snapshot, and cryptographic image hash for CAB pack
copy running-config bootflash:cab-prechange-ALPHA-BGW-01.cfg
checkpoint cab-prechange-20261221
snapshot create cab-pre-alpha-bgw01
show version | include NXOS|uptime
show file bootflash:nxos64-cs.10.4.3.F.bin sha512sum
show install all impact nxos bootflash:nxos64-cs.10.4.3.F.bin`
      },
      {
        title: 'Post-Change Control-Plane, Snapshot Diff & SLA Validation Commands (Simulated evidence)',
        label: 'Post-Change Control-Plane, Snapshot Diff & SLA Validation Commands (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Run at T+Insert Gate before moving to next peer or closing CAB
snapshot create cab-post-alpha-bgw01
show snapshots compare cab-pre-alpha-bgw01 cab-post-alpha-bgw01
show bgp l2vpn evpn summary
show nve peers
show evpn multisite dci-links
ping 10.20.255.11 vrf EUROFORGE-PROD source 10.10.255.11 count 100`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Pre-change archive captures config, checkpoint, SHA-512 hash, and `install all impact` logs; post-change `show snapshots compare`, `show nve peers`, and cross-site VRF `ping` probes confirm zero regression prior to CAB closure.',
    comparisonTable: {
      title: 'EuroForge CAB Lifecycle Phase Gates & Mandatory Sign-Off Criteria',
      headers: ['Phase Gate', 'Timing', 'Required Verification Artifacts', 'No-Go / Backout Trigger'],
      rows: [
        ['`T-24h` Staging Gate', '24h before window', 'Upgrade Matrix check, DDTS scrub, `sha512sum`, flash space', 'Missing matrix path, full flash, or hash mismatch'],
        ['`T-0` Window Open', '`00:00`', '2N redundancy OK, `0` crash cores, DCI/Spine <45%, OOB OK', 'Any degraded peer, active fault, or >50% link load'],
        ['`T+Drain` Gate', 'Post-GIR', 'Counters idle on drained node, peer carrying load cleanly', 'Surviving link >85%, packet loss, or orphan surprise'],
        ['`T+Insert` Gate', 'Post-Node-1', '`show snapshots compare` clean, NDFC `In-Sync`, app probes pass', 'Missing EVPN routes, vPC mismatch, or app SLA fail'],
        ['`PONR` Backout Cutoff', '`T-75m` end', 'Both nodes verified OR trigger deterministic backout', 'Schedule slip past cutoff with unverified peer']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Network CLI checks (`show bgp l2vpn evpn summary`, `show vpc`) are 100% green after upgrade, yet application owners report DB cluster timeouts between `DC-ALPHA` and `DC-BETA`',
        causes: [
          'MTU regression or VXLAN encapsulation mismatch on an updated interface/NVE profile drops jumbo DB frames while small BGP/ICMP pings pass.',
          'An asymmetric return path through a partially re-inserted BGW hits stateful firewall inspection between sites.'
        ],
        resolution: [
          'Run `ping <dst> df-bit packet-size 8972 vrf EUROFORGE-PROD` across `DC-ALPHA <-> DC-BETA` to isolate PMTUD/MTU blackholes.',
          'Verify NDFC intent compliance (`In-Sync`) and interface MTU (`9216`), rolling back or re-draining the offending node if SLA probes fail.'
        ]
      },
      {
        symptom: 'Upgrade of Node-1 takes 75 minutes longer than planned, pushing Node-2 start time past the Point of No Return (PONR)',
        causes: [
          'Unanticipated EPLD staging or post-reload `delay restore` troubleshooting consumed the schedule buffer.',
          'Pressure to "finish the pair tonight" tempts engineers to eat into the backout buffer.'
        ],
        resolution: [
          'Enforce the CAB PONR hard rule: stop at Node-1 verified (`2N` healthy, mixed-version validated if supported temporarily, or roll Node-1 back inside the remaining backout window).',
          'Never begin Node-2 past PONR; schedule a dedicated follow-up CAB window for Node-2.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Author an EuroForge CAB Evidence Pack & Business Validation Gate',
      objectives: [
        'Assemble a complete CAB checklist distinguishing simulated vs live evidence',
        'Calculate a strict Point of No Return (PONR) for a 4-hour dual-BGW upgrade window'
      ],
      steps: [
        'Draft a 1-page CAB runbook for upgrading `ALPHA-BGW-01` and `ALPHA-BGW-02` from NX-OS `10.3(4a)M` to `10.4(3)F` inside a `00:00–04:00` maintenance window.',
        'Specify exact `T-0`, `T+Drain`, `T+Insert`, and `PONR` (`02:45`) timestamps, plus exact abort/backout triggers.',
        'Include both control-plane (`show bgp l2vpn evpn`, `show snapshots compare`) and business-plane (`df-bit` jumbo VRF ping, synthetic app health check, `ND-CLUSTER-01` compliance) exit criteria.'
      ]
    },
    interviewQA: [
      { q: 'Why must a CAB maintenance window reserve a formal Point of No Return (PONR) 60–90 minutes before window close?', a: 'B1-B2: Without a hard PONR cutoff, a late failure leaves no time to roll back, pushing a broken or half-upgraded fabric into business hours. Senior Detail: If a 4-hour window runs `00:00–04:00`, starting Node-2 at `03:15` leaves zero margin if the switch stalls on boot or needs a 20-minute `install all` downgrade plus EVPN convergence. Enforcing a `02:45` PONR guarantees deterministic recovery before users log in. Follow-up: What do you do if Node-1 is healthy and verified at `02:45`? Freeze Node-2 for a new window (if mixed-version co-existence is clean) or roll Node-1 back inside the buffer.', difficulty: 'Foundation' },
      { q: 'Why are `ping` and `show bgp l2vpn evpn summary` insufficient as the sole exit criteria for a Multi-Site maintenance window?', a: 'B1-B2: Control-plane peering and small ICMP packets can pass while jumbo application frames, multicast BUM, or stateful flows fail. Senior Detail: Business validation must verify actual workload paths: DF-bit jumbo MTU tests (`8972`+ bytes across VXLAN), tenant VRF synthetic HTTP/SQL probes between `DC-ALPHA` and `DC-BETA`, NDFC `In-Sync` state, and zero tail drops on DCI links. Follow-up: Who should sign off on the application-level gate? The designated application/SRE on-call using synthetic probes.', difficulty: 'Intermediate' },
      { q: 'What belongs in a Principal-grade CAB Evidence Pack for an NX-OS 10.4 Multi-Site upgrade, and how should simulated vs live evidence be labeled?', a: 'B1-B2: Include topology blast radius, Upgrade Matrix proof, DDTS scrub, SHA-512 logs, non-reversible steps, and honest labeling of lab vs production outputs. Senior Detail: Mixing lab/simulator dry-runs with real switch telemetry misleads reviewers. Tag any Containerlab/simulator verification explicitly as `Simulated evidence`, attach real `bootflash:` SHA-512 and `show install all impact` outputs from the target EuroForge devices, and list one-way EPLD/schema steps clearly. Follow-up: Why list non-reversible steps explicitly? So CAB understands true recovery time if backout is triggered post-commit.', difficulty: 'Senior' },
      { q: 'You finish upgrading `ALPHA-LEAF-101` and `ALPHA-LEAF-102` cleanly, `show snapshots compare` is zero-diff, but `ND-CLUSTER-01` flags both Leafs as `Out-of-Sync`. Can you close the CAB?', a: 'B1-B2: No—leaving NDFC `Out-of-Sync` risks future automated deployments silently overwriting or failing on the fabric. Senior Detail: Inspect NDFC’s compliance diff (`Preview` / `View Pending Config`) immediately. Often 10.4(x) changes default CLI formatting or introduces new default lines that NDFC’s template parser flags until `Recalculate` or an NDFC policy update reconciles it. Resolve or document and remediate the drift cleanly before closing the change record. Follow-up: Should you blindly click `Deploy` in NDFC without previewing the diff? Never—always inspect the generated CLI diff first.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series NX-OS Software Upgrade and Downgrade Guide, Release 10.4(x)', url: REFS.nxUpgrade104 },
      { label: 'Cisco Nexus 9000 Series NX-OS System Management Configuration Guide, Release 10.4(x)', url: REFS.nxSysMgmt104 }
    ]
  });
})();
