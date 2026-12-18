/**
 * Batch 5A Cisco Enterprise Lifecycle, Firmware Campaigns & C9500 Modernization Capstone:
 * - Category: cisco-lifecycle-capstone (10 Senior/Principal topics across 2 subcategories)
 * - Subcategory 1: iosxe-upgrade-recovery (5 topics)
 * - Subcategory 2: enterprise-campaign-capstone (5 topics)
 * Preserves 100% offline file:// compatibility (<script defer> sequential loading).
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const cisco = vendors.find(v => v.id === 'cisco');

  const ensureCategory = (vendor, catDef) => {
    if (!vendor) return null;
    let cat = vendor.categories.find(c => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      vendor.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (vendor, catDef, subDef) => {
    const cat = ensureCategory(vendor, catDef);
    if (!cat) return null;
    let sub = cat.subcategories.find(s => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (vendor, catDef, subDef, topic, hours = 3) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some(t => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') {
        vendor.estimatedHours += hours;
      }
    }
  };

  const CAT_LIFECYCLE = {
    id: 'cisco-lifecycle-capstone',
    name: 'IOS-XE Lifecycle, Firmware Campaigns & C9500 Capstone',
    icon: '🚀',
    summary: 'IOS-XE image/flash/FPGA internals, truthful platform upgrade methods matrix, SMU & ROMMON recovery, 50-site/2,000-switch multinational upgrade campaigns, production MOPs, C9500-48Y4C campus modernization capstone, CML realism boundaries, and fleet automation.'
  };

  const SUB_UPGRADE_RECOVERY = {
    id: 'iosxe-upgrade-recovery',
    name: 'IOS-XE Software Internals, Upgrade Methods & Recovery',
    summary: 'Install vs Bundle mode, flash hygiene, truthful C9200/9300/9400/9500/9600 upgrade matrix, SMU patching, ROMMON boot recovery, and executable production MOPs.'
  };

  const SUB_CAMPAIGN_CAPSTONE = {
    id: 'enterprise-campaign-capstone',
    name: 'Multinational Fleet Campaigns, C9500 Capstone & Lab Automation',
    summary: 'Managing 50-site 2,000-switch upgrade waves, end-to-end 2x C9500-48Y4C SVL HLD/LLD capstone, CML/EVE-NG fidelity limits, and Python pre-flight fleet auditing.'
  };

  // ===========================================================================
  // SUBCATEGORY 1: IOS-XE Software Internals, Upgrade Methods & Recovery
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 1. c9k-ops-install-bundle-flash-fpga
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    CAT_LIFECYCLE,
    SUB_UPGRADE_RECOVERY,
    {
      id: 'c9k-ops-install-bundle-flash-fpga',
      title: 'IOS-XE Install Mode (packages.conf) vs Bundle Mode, Flash Space & Microcode/FPGA Upgrades',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief: 'Standardize Catalyst 9000 fleets on IOS-XE Install mode, maintain multi-member flash headroom with deterministic cleanup, and budget extra maintenance time when ROMMON, CPLD, or FPGA microcode updates trigger multi-stage resets.',
      tags: ['IOS-XE 17.15', 'Install Mode', 'packages.conf', 'Bundle Mode', 'Flash Hygiene', 'FPGA', 'ROMMON'],
      overview: 'Understanding how Cisco IOS-XE boots and stores software on Catalyst 9200, 9300, 9400, 9500, and 9600 hardware prevents failed upgrades, phantom version regressions after power outages, and bricked boards during microcode programming. Install mode extracts signed sub-packages (.pkg) indexed by packages.conf instead of loading a monolithic .bin archive directly into RAM, unlocking faster boots, SMU hot-patching, xFSU/ISSU workflows, and atomic install rollbacks—provided every stack member retains sufficient flash headroom and clean BOOT variables.',
      keyConcepts: [
        {
          term: 'Install Mode (packages.conf + .pkg) vs Bundle Mode (.bin)',
          detail: 'Bundle mode mounts and loads the entire monolithic .SPA.bin file directly into DRAM on boot, increasing memory overhead and boot latency while disabling xFSU, ISSU, and SMU hot-patching. Install mode unpacks modular .pkg sub-packages (rpbase, espbase, sipbase, srdriver, webui) onto flash: and boots via packages.conf, mounting only required packages and supporting staged activation/rollback.'
        },
        {
          term: 'Boot Variable & MANUAL_BOOT Hygiene',
          detail: 'Install mode requires `boot system flash:packages.conf` as the sole BOOT entry alongside `no boot manual` (`MANUAL_BOOT = no`). Leaving an older `boot system flash:cat9k_iosxe.*.bin` line ahead of packages.conf causes a switch that passed `show version` immediately after `install activate` to silently revert to Bundle mode on the next unplanned power cycle.'
        },
        {
          term: 'Stack-Wide Flash Headroom (1.2–1.6 GB Minimum) & Orphan Cleanup',
          detail: 'Every physical stack member or dual-supervisor chassis needs 1.2–1.6 GB of free flash (check specific 17.15 Release Notes for larger C9300/C9500 .bin footprints) before `install add`. `install remove inactive` purges inactive packages tracked by the install database across all stack members simultaneously, whereas unmanaged files—stale `.bin` backups, `crashinfo:` dumps, `tracelogs`, and Embedded Packet Capture `.pcap` files—must be deleted explicitly per `flash-N:` filesystem.'
        },
        {
          term: 'ROMMON, CPLD, PoE Controller & FPGA Microcode Delays',
          detail: 'Crossing major IOS-XE branches or specific hardware thresholds can bundle updated ROMMON/BIOS, CPLD, UADP microcode, or PoE firmware inside the `.pkg` payload. During reboot, the switch flashes SPI/FPGA bitstreams before IOS-XE loads, adding 3–10 minutes of silent or slow console output and sometimes triggering an automatic secondary cold power-cycle.'
        },
        {
          term: 'Deferring `install remove inactive` Until Soak Completion',
          detail: 'Purging inactive packages before staging removes stale bloat safely, whereas running `install remove inactive` immediately after `install commit` destroys your local rollback package checkpoint. Retain the prior committed `.pkg` set until the post-upgrade soak period passes (or copy the fallback `.bin` onto a regional store/USB) whenever flash size permits.'
        }
      ],
      architectureDetails: [
        'Multi-Member Install Synchronization & `software auto-upgrade`: On Catalyst 9200/9300 StackWise stacks, `install add file ... activate commit` automatically replicates packages to every reachable member flash (`flash-1:`, `flash-2:`, etc.) and updates each member `packages.conf`. Enabling `software auto-upgrade enable` lets newly inserted RMA replacements pull the running Install image automatically—still constrained by available flash space on the replacement unit.',
        'Platform Limits & Storage Boundaries: Catalyst 9200L/9200 units ship with smaller onboard flash (typically 4 GB vs 16 GB+ on C9300/C9500/C9600), leaving minimal margin for keeping two full `.pkg` trees plus a 1 GB `.bin` installer simultaneously. On compact flash models, use `install add file http://...` or clean old crashfiles/pcaps on every member before staging.',
        'Preconditions & Operational Risk Warning: Before starting an upgrade, verify `show boot` shows `BOOT variable = flash:packages.conf`, `MANUAL_BOOT = no`, and `dir flash-N:` confirms >= 1.6 GB free on every member. Never power-cycle a switch while console logs display `Programming FPGA`, `Upgrading ROMMON`, or `Do not power off`—interrupting microcode/SPI writes can permanently corrupt board firmware.',
        'Deterministic Rollback: Export `running-config` and verify `show install rollback` lists the active base checkpoint before changes. If flash exhaustion aborts `install add`, no active boot files change; if an uncommitted image stalls before `install commit`, execute `install abort` or boot the preserved prior `packages.conf` / rollback checkpoint via console.'
      ],
      cliConfigs: [
        {
          title: 'Pre-Upgrade Flash Hygiene, Boot Variable Audit & Bundle-to-Install Conversion',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9200 / 9300 / 9500)',
          code: `! === 1. Verify current boot mode, boot variables & stack member readiness ===
show version | include Installation mode|System image
show boot
show switch

! === 2. Check free flash on every stack member & inspect crashinfo / pcaps ===
dir flash: | include bytes free
dir flash-2: | include bytes free
dir crashinfo:

! === 3. Clean inactive install packages across ALL stack members ===
install remove inactive

! === 4. Fix legacy .bin boot variable before upgrading (Bundle -> Install prep) ===
configure terminal
 no boot system
 boot system flash:packages.conf
 no boot manual
 exit
write memory

! === 5. Unpack, activate, and commit Install image cleanly ===
install add file flash:cat9k_iosxe.17.15.02.SPA.bin activate commit`
        },
        {
          title: 'Post-Upgrade Flash, Firmware/FPGA Version & Install State Verification',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `show install summary
show install active
show install committed
show boot
show firmware version all
show rom-monitor slot 1
show platform`
        }
      ],
      expected: 'Simulated evidence: `show version` reports `Installation mode is INSTALL`; `show boot` shows `BOOT variable = flash:packages.conf;` with `MANUAL_BOOT = no`; `show install summary` lists `IMG | C` (`Committed`) for the target 17.15.02 packages and `show firmware version all` reflects matching ROMMON/CPLD/FPGA revisions.',
      comparisonTable: {
        title: 'IOS-XE Install Mode vs Bundle Mode Operational Comparison',
        headers: ['Attribute', 'Install Mode (packages.conf)', 'Bundle Mode (.bin)'],
        rows: [
          ['Boot Mechanism', 'Boots indexed modular .pkg sub-packages from flash:', 'Loads monolithic .SPA.bin archive straight into RAM'],
          ['DRAM Footprint & Boot Speed', 'Lower RAM overhead; faster subsequent boots', 'Higher RAM overhead; slower boot decompression'],
          ['SMU Hot-Patching & xFSU / ISSU', 'Supported (subject to platform/release matrix)', 'Blocked on all Catalyst 9000 platforms'],
          ['Rollback & Auto-Upgrade', 'Atomic `install rollback` & `software auto-upgrade`', 'Manual `.bin` boot variable edits only'],
          ['Recommended Production Posture', 'Mandatory standard for all Catalyst 9000 fleets', 'Temporary emergency recovery only']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Switch boots back into old IOS-XE 17.09 Bundle mode after a weekend power outage despite passing `show version` after an earlier upgrade',
          causes: [
            'A legacy `boot system flash:cat9k_iosxe.17.09.04a.SPA.bin` statement remained ahead of `packages.conf` inside `BOOT` configuration, and `install activate` reloaded the active session in memory without the admin fixing `boot system` and saving configuration.'
          ],
          resolution: [
            'Run `show boot` and `show run | include boot` to detect stale `.bin` boot paths.',
            'Execute `no boot system` followed by `boot system flash:packages.conf` and `no boot manual`, save with `write memory`, then schedule a clean maintenance reload or `install add ... activate commit`.'
          ]
        },
        {
          symptom: 'Catalyst 9300 stack `install add` fails with insufficient space on `flash-2:` even immediately after running `install remove inactive`',
          causes: [
            'Orphaned `.bin` files, crash dumps (`crashinfo:`), or leftover Embedded Packet Capture `.pcap` files reside on member 2 outside the IOS-XE install database, so `install remove inactive` skips them.'
          ],
          resolution: [
            'Inspect `dir flash-2:` and `dir crashinfo-2:` (or `dir crashinfo:`) to identify large non-install `.bin`, `.tar`, `.core`, or `.pcap` files.',
            'Delete verified stale captures/backups with `delete /force flash-2:<filename>` until at least 1.6 GB is free on every member, then re-run `install add`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does `install remove inactive` sometimes leave a Catalyst 9300 stack member short of flash space before an IOS-XE 17.15 upgrade?',
          a: '`install remove inactive` only deletes obsolete `.pkg` and `.bin` files registered in the IOS-XE install inventory (`packages.conf` history). It will not delete manually copied `.bin` images that were never installed, core/crashinfo archives, large `tracelogs`, or forgotten Embedded Packet Capture `.pcap` files on secondary stack members (`flash-2:`, `flash-3:`). You must inspect every member `dir flash-N:` directly and purge unmanaged files before staging.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can an IOS-XE upgrade that normally completes in 6 minutes suddenly take 15+ minutes with an extra cold reboot when crossing major release trains?',
          a: 'Major IOS-XE release jumps frequently bundle updated ROMMON/BIOS, CPLD, PoE controller, or UADP FPGA microcode firmware. During reload, the switch programs hardware SPI flash and FPGA bitstreams sequentially before the IOS-XE kernel loads—adding multi-minute delays with dark or slow console output and sometimes forcing an automatic secondary cold power-cycle so the new FPGA logic takes effect.',
          difficulty: 'Senior'
        },
        {
          q: 'What is the operational danger of running `install remove inactive` immediately after `install commit` at the end of a maintenance window?',
          a: 'While running `install remove inactive` before `install add` safely clears ancient packages, executing it immediately after `install commit` deletes the previous working `.pkg` rollback checkpoint from local flash. If a subtle traffic or memory leak defect surfaces 4 hours later during morning production load, you lose fast local `install rollback` capability and must re-transfer the full 1.2 GB `.bin` over the network or USB.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is converting from Bundle mode to Install mode mandatory even on low-cost Catalyst 9200L access switches that do not support ISSU or xFSU?',
          a: 'Even without ISSU or xFSU, Bundle mode loads the entire monolithic `.bin` image into DRAM, increases reboot duration, blocks Software Maintenance Upgrade (SMU) PSIRT hot-patches, and prevents StackWise `software auto-upgrade` when an RMA spare joins the stack. Standardizing 100% of C9200/9300/9500 switches on `packages.conf` Install mode preserves uniform flash tooling, SMU patching, and faster crash recovery.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Audit Boot Variables, Purge Orphan Flash & Validate Install Mode State',
        objectives: [
          'Verify `packages.conf` Install mode alignment across all stack members.',
          'Simulate resolving a stale `.bin` boot variable and unmanaged flash bloat before staging an upgrade.'
        ],
        steps: [
          'Capture `show version`, `show boot`, and `dir flash:` (plus `flash-2:` if stacked) in CML Cat9kv or physical lab.',
          'Verify whether any `.bin` boot statement precedes `packages.conf` or `MANUAL_BOOT` is set to `yes`.',
          'Run `install remove inactive` and inspect remaining `.pcap` or non-install `.bin` artifacts manually.',
          'Stage `boot system flash:packages.conf` + `no boot manual`, save config, and verify `show install summary` reports `Committed`.'
        ]
      },
      references: [
        {
          label: 'Catalyst 9300 System Management Configuration Guide — Working with the Flash File System (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9300_cg/working_with_the_flash_file_system.html'
        },
        {
          label: 'Release Notes for Cisco Catalyst 9300 Series Switches, Cisco IOS XE 17.15.x',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/release_notes/ol-17-15-9300.html'
        },
        {
          label: 'Release Notes for Cisco Catalyst 9500 Series Switches, Cisco IOS XE 17.15.x',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/release_notes/ol-17-15-9500.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 2. c9k-ops-platform-upgrade-matrix
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    CAT_LIFECYCLE,
    SUB_UPGRADE_RECOVERY,
    {
      id: 'c9k-ops-platform-upgrade-matrix',
      title: 'Truthful Catalyst 9000 Upgrade Methods Matrix (Cold Install, xFSU & Stateful ISSU)',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief: 'Select the exact supported IOS-XE upgrade mechanism for each Catalyst 9000 SKU and topology while enforcing hard eligibility checks and honest downtime expectations instead of assuming hitless upgrades everywhere.',
      tags: ['IOS-XE 17.15', 'xFSU', 'ISSU', 'Catalyst 9200', 'Catalyst 9300', 'Catalyst 9400', 'Catalyst 9500', 'Catalyst 9600'],
      overview: 'Nothing derails enterprise maintenance windows faster than assuming "Catalyst 9000 supports ISSU" across every model. In reality, Cisco strictly segregates upgrade capabilities by hardware architecture: Catalyst 9200/9200L and standalone Catalyst 9500/9600 perform cold Install-mode reloads; Catalyst 9300/9300L/9300X support Extended Fast Software Upgrade (`activate xfsu`, gated by `show xfsu eligibility` and RSTP/MSTP); and only Dual-Supervisor C9400/C9600 chassis or C9400/C9500/C9600 StackWise Virtual (SVL) pairs perform Stateful ISSU—and even then, IOS-XE does not guarantee zero packet loss across physical PHY or FPGA transitions.',
      keyConcepts: [
        {
          term: 'Catalyst 9200 / 9200L / 9200CX — Cold Install Reload Only',
          detail: 'All Catalyst 9200 variants run a single active control plane without hardware xFSU or SSO ISSU support. Upgrades use `install add file ... activate commit` and incur a full 4–8 minute data-plane and PoE/control-plane outage (longer if PoE/ROMMON firmware updates).'
        },
        {
          term: 'Catalyst 9300 / 9300L / 9300X — xFSU (`activate xfsu`, 17.8+)',
          detail: 'xFSU (`install add file ... activate xfsu commit` in IOS-XE 17.8.1+, replacing deprecated `reloadfast`) keeps UADP ASIC data-plane forwarding alive while the control plane reloads rapidly (~10–30s control-plane gap, though existing traffic holds briefly). Requires Install mode, standalone Network Essentials+ or StackWise Network Advantage, compatible FPGA/release path, and RSTP/MSTP toward the Root Bridge (`802.1D` STP blocks xFSU).'
        },
        {
          term: 'Dual-SUP C9400/C9600 & C9500/C9600 SVL — Stateful ISSU',
          detail: 'Dual-control-plane systems run `install add file ...` -> `install activate issu` -> verify -> `install commit`. IOS-XE upgrades the Standby Supervisor/SVL peer first, triggers Stateful Switchover (SSO `<200ms` control-plane transition with NSF/Graceful Restart helpers active), then upgrades the former Active unit. Standalone single-SUP C9500/9600 switches CANNOT run ISSU or xFSU.'
        },
        {
          term: '`show xfsu eligibility` & Automatic Cold-Reload Fallback Traps',
          detail: 'Always run `show xfsu eligibility` during change preparation rather than on cutover night. Legacy 802.1D PVST+, an incompatible source-to-target IOS-XE jump, active FPGA/ROMMON update requirements, or unsynchronized stack members mark the switch ineligible—causing `activate xfsu` to abort or fall back to a multi-minute cold reload.'
        },
        {
          term: 'Honest Forwarding Boundaries (Why Zero Packet Loss Is Never Guaranteed)',
          detail: 'Even when SSO control-plane failover takes `<200ms` in ISSU or UADP holds forwarding tables during xFSU, physical transceiver PHY re-locks, ASIC microcode resets, BFD timeouts, LACP min-link flaps, and unlearned MAC/ARP destinations still induce brief sub-second to multi-second packet drops. Never promise absolute zero packet loss to business stakeholders.'
        }
      ],
      architectureDetails: [
        'Protocol & Timer Alignment for xFSU and ISSU: Before running ISSU on C9500/9600 SVL or xFSU on C9300, confirm upstream/downstream OSPF/BGP peers run NSF/Graceful Restart (`nsf` / `bgp graceful-restart`) and avoid hyper-aggressive 50ms x 3 BFD timers on switches lacking echo/control holdover during control-plane restart. For xFSU, verify `spanning-tree mode rapid-pvst` or `mst` globally so 802.1D TCN flooding does not trigger a cold-reload fallback.',
        'Platform & Licensing Boundaries: C9300 StackWise requires **Network Advantage** for xFSU (standalone C9300 supports xFSU with Network Essentials or Advantage). C9500/9600 SVL requires **Network Advantage** and matching hardware PIDs. Verify the exact source-to-target version in the IOS-XE 17.15 ISSU/xFSU compatibility matrix in Release Notes—jumping two major LTS branches often requires a two-hop upgrade or cold reload due to FPGA/kernel shifts.',
        'Preconditions & Operational Risk Warning: Never schedule a 30-second maintenance expectation without first capturing `show xfsu eligibility` (C9300) or `show issu state detail` + `show redundancy` (`STANDBY HOT` verified on C9400/C9500 SVL / C9600). If one SVL peer or Supervisor is degraded, ISSU is unsafe and will abort or trigger a full site outage.',
        'Deterministic Rollback: Use staged 3-step `install add` -> `install activate issu` (or standard `install activate auto-abort-timer <min>`) and verify peer adjacencies and forwarding before executing `install commit`. If ISSU stalls mid-transition or neighbors drop after SSO, run `install abort issu` immediately to revert back onto the pre-upgrade committed image.'
      ],
      cliConfigs: [
        {
          title: 'Platform-Specific IOS-XE 17.15 Upgrade Execution (C9200 / C9300 xFSU / C9500 SVL ISSU)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9200 / 9300 / 9500 SVL)',
          code: `! === A. Catalyst 9200 / Standalone C9500 (Cold Install Mode Reload Only) ===
install add file flash:cat9k_iosxe.17.15.02.SPA.bin activate auto-abort-timer 30
! Verify SSH/routing health after reload, then commit:
install commit

! === B. Catalyst 9300 / 9300X Stack (xFSU Eligibility Gate + Fast Reload) ===
show xfsu eligibility
show spanning-tree summary | include Switch is in
! If Eligible and Rapid-PVST/MSTP confirmed:
install add file flash:cat9k_iosxe.17.15.02.SPA.bin activate xfsu commit

! === C. Catalyst 9500/9600 SVL or Dual-SUP C9400/C9600 (Staged Stateful ISSU) ===
show redundancy states
show issU state detail
install add file flash:cat9k_iosxe.17.15.02.SPA.bin
install activate issu
! Validate Standby upgrade, SSO switchover, and Active peer completion:
install commit`
        },
        {
          title: 'Pre-Check & Live ISSU / xFSU Progress Diagnostics',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9400 / 9500 / 9600)',
          code: `show xfsu eligibility
show xfsu status
show issu state detail
show redundancy
show license summary | include Network
show install summary
show install rollback
show bfd neighbors`
        }
      ],
      expected: 'Simulated evidence: On C9300, `show xfsu eligibility` prints `Eligiblity Status: Eligible` (`Install mode`, `Rapid-PVST/MSTP`, `Compatible upgrade path`); on C9500 SVL, `show issu state detail` tracks `INIT -> STANDBY UPGRADE -> SWITCHOVER -> ACTIVE UPGRADE -> COMMITTED` with `<200ms` SSO control-plane handover and `show redundancy` returning `STANDBY HOT`.',
      comparisonTable: {
        title: 'Truthful Catalyst 9000 Upgrade Method Matrix (IOS-XE 17.15)',
        headers: ['Platform & Topology', 'Supported Method', 'Typical Traffic Impact', 'Mandatory Prerequisites / Blockers'],
        rows: [
          ['C9200 / C9200L (Standalone or Stack)', 'Cold Install Reload only', 'Full 4–8 min forwarding & PoE reload', 'No xFSU or ISSU support in hardware'],
          ['C9300 / C9300L / 9300X (Standalone)', 'xFSU (`activate xfsu`)', '~10–30s control-plane pause; fast UADP holdover', 'Network Essentials+, Install mode, RSTP/MSTP, matching FPGA'],
          ['C9300 / 9300L / 9300X (StackWise)', 'xFSU (`activate xfsu`)', '~15–45s control-plane pause; brief micro-drops', 'Network Advantage required, all members Ready, RSTP/MSTP'],
          ['Standalone C9500 / 9500X / Single-SUP C9600', 'Cold Install Reload only', 'Full 5–10 min outage', 'Single control plane; neither xFSU nor ISSU supported'],
          ['Dual-SUP C9400 / C9600 & C9500/9600 SVL', 'Stateful ISSU (`activate issu`)', '<200ms SSO switchover (not guaranteed zero loss)', 'STANDBY HOT healthy, NSF/GR helpers, supported ISSU release jump']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Catalyst 9300 StackWise switch refuses `install add ... activate xfsu` with STP eligibility failure despite running Rapid-PVST globally',
          causes: [
            'An older downstream access switch or legacy port still runs 802.1D STP (`spanning-tree mode pvst`) on a forwarding link toward the Root Bridge, or a newly patched trunk is missing fast RSTP/MSTP Proposal-Agreement convergence.',
            'Alternatively, a StackWise stack is licensed at Network Essentials rather than Network Advantage.'
          ],
          resolution: [
            'Inspect `show xfsu eligibility` and `show spanning-tree detail` to pinpoint which VLAN or peer port reports 802.1D/non-rapid status.',
            'Migrate legacy downstream switches to `rapid-pvst` or `mst`, verify `Network Advantage` licensing on stacked C9300s (`show license summary`), and re-verify `show xfsu eligibility` before starting the window.'
          ]
        },
        {
          symptom: 'Catalyst 9500 SVL `install activate issu` aborts before Standby switchover or warns that ISSU is unsupported to target 17.15.02',
          causes: [
            'The target upgrade path spans an unsupported FPGA/ROMMON/kernel transition requiring cold reload, or BFD/SSO state is not `STANDBY HOT`.',
            'SVL member links or Fast Hello DAD links are degraded prior to maintenance.'
          ],
          resolution: [
            'Check `show redundancy` (`STANDBY HOT`), `show stackwise-virtual link`, and verify the exact source-to-target version in the IOS-XE 17.15 ISSU Compatibility Matrix.',
            'If direct ISSU is unsupported across the release jump, either execute a documented two-hop ISSU path or schedule a full cold Install reload maintenance window.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does `802.1D` STP block xFSU on a Catalyst 9300, whereas Rapid-PVST+ and MSTP permit it?',
          a: 'Legacy 802.1D STP relies on slow 30-to-50-second Listening/Learning timers and software BPDU processing that conflict with xFSU holding the UADP ASIC forwarding plane steady across a fast control-plane reload. Rapid-PVST+ and MSTP use deterministic Proposal/Agreement state machines and fast port roles that allow the switch to resynchronize Spanning Tree quickly without causing forwarding loops or multi-second topology blackholes.',
          difficulty: 'Principal'
        },
        {
          q: 'A project manager assumes a single standalone Catalyst 9500-48Y4C upgrades hitlessly without traffic interruption because "C9500 supports ISSU." How do you correct that assumption?',
          a: 'ISSU requires two independent control planes—either Dual Supervisors in a C9400/C9600 chassis or two switches bound via StackWise Virtual (SVL). A standalone single-chassis C9500 has only one control plane and does not support xFSU either, so upgrading it always triggers a cold 5–10 minute Install-mode reload. Even on a dual-chassis C9500 SVL pair running Stateful ISSU (<200ms SSO), IOS-XE does not guarantee zero packet loss across PHY/ASIC transitions.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can enabling aggressive 50ms x 3 BFD timers on BGP/OSPF uplinks break hitless convergence during a C9500 SVL ISSU switchover?',
          a: 'Even though SSO hands over the control plane in under 200ms, brief CPU scheduling pauses or hardware BFD session re-anchoring during Supervisor switchover or xFSU reload can exceed a 150ms (50ms x 3) detection window. If neighbors do not run BFD Echo/offload or Graceful Restart / Nonstop Forwarding correctly, BFD tears down the adjacency immediately and forces a full routing reconvergence outage.',
          difficulty: 'Principal'
        },
        {
          q: 'How does Catalyst 9300 licensing differ for xFSU between a standalone switch and a StackWise stack?',
          a: 'On IOS-XE 17.8 and later, Cisco permits xFSU (`activate xfsu`) on standalone Catalyst 9300/9300L/9300X switches with either Network Essentials or Network Advantage licensing, whereas stacked Catalyst 9300 deployments strictly require **Network Advantage** licensing across the stack (plus Install mode and eligible topology/FPGA checks).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Pre-Flight xFSU Eligibility & ISSU Readiness Assessment',
        objectives: [
          'Evaluate `show xfsu eligibility` under Rapid-PVST+ vs legacy PVST+.',
          'Document exact outage budgets for C9200, C9300 xFSU, standalone C9500, and C9500 SVL ISSU.'
        ],
        steps: [
          'On a lab Catalyst 9300/Cat9kv topology, configure `spanning-tree mode pvst` and run `show xfsu eligibility` (observe STP blocker).',
          'Switch to `spanning-tree mode rapid-pvst` and re-run `show xfsu eligibility` alongside `show version | include Installation`.',
          'On a two-node Cat9kv SVL pair, validate `show redundancy` (`STANDBY HOT`) and `show issu state detail` readiness.',
          'Build a one-page platform upgrade decision sheet mapping each site hardware tier to Cold Install, xFSU, or ISSU.'
        ]
      },
      references: [
        {
          label: 'Catalyst 9300 System Management Configuration Guide — Extended Fast Software Upgrade (xFSU)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9300_cg/extended-fast-software-upgrade-xfsu.html'
        },
        {
          label: 'Catalyst 9500 High Availability Configuration Guide — Configuring ISSU on StackWise Virtual',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_issu_on_stackwise_virtual.html'
        },
        {
          label: 'Catalyst 9400 High Availability Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9400/software/release/17-15/configuration_guide/ha/b_1715_ha_9400_cg.html'
        },
        {
          label: 'Catalyst 9600 High Availability Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9600/software/release/17-15/configuration_guide/ha/b_1715_ha_9600_cg.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 3. c9k-ops-smu-rollback-abort
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    CAT_LIFECYCLE,
    SUB_UPGRADE_RECOVERY,
    {
      id: 'c9k-ops-smu-rollback-abort',
      title: 'SMU Hot-Patching, Staged Activation & Auto-Abort Rollback Discipline',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief: 'Deploy targeted IOS-XE PSIRT Software Maintenance Upgrades (SMUs) and staged base upgrades protected by auto-abort timers, `install rollback`, `install abort`, and `configure replace ... revert trigger timer`.',
      tags: ['IOS-XE 17.15', 'SMU', 'PSIRT', 'Auto-Abort Timer', 'install rollback', 'configure replace'],
      overview: 'When an urgent Cisco PSIRT security advisory drops across 2,000 switches, waiting months to re-qualify a new full IOS-XE version is unacceptable—and pushing one-shot `activate commit` commands across remote WAN links without an automatic safety net risks stranding branches. IOS-XE Software Maintenance Upgrades (SMUs) deliver surgical bug and CVE fixes via `.smu.bin` packages, while staged 3-step `add -> activate -> verify -> commit` workflows paired with auto-abort timers and `configure replace` revert timers rescue engineers automatically if management access drops.',
      keyConcepts: [
        {
          term: 'Hot (Non-Reload) vs Cold (Reload) SMUs',
          detail: 'A Hot (non-reload) SMU patches specific user-space daemons or libraries directly in memory without rebooting the switch (`install add` -> `install activate` -> `install commit`), whereas a Cold SMU modifies kernel, ASIC driver, or shared core subsystems and forces a reload (or ISSU where supported). Always inspect the SMU README / `show install package` metadata before promising non-reload execution.'
        },
        {
          term: 'SMU Base-Version Affinity & Supersession Rules',
          detail: 'Every `.smu.bin` package is compiled strictly against an exact base IOS-XE release and build string (e.g., `17.15.02`). Installing an SMU for `17.15.01` onto `17.15.02` fails activation checks, and upgrading to a newer full base IOS-XE release clears prior base-specific SMUs unless the fix is folded into the new release or a new SMU is issued.'
        },
        {
          term: 'Staged 3-Step Install (`add` -> `activate` -> `commit`) & Auto-Abort Timer',
          detail: 'Separating `install add file ...` from `install activate auto-abort-timer <minutes>` and `install commit` places the switch in `Activated & Uncommitted` (`U`) state with an active countdown timer. If an unexpected SSH lockout, routing failure, or WAN disconnect prevents the engineer from confirming `install commit`, IOS-XE automatically aborts and reverts back to the prior committed package/image.'
        },
        {
          term: 'Atomic Rollback Paths: `install abort` vs `install rollback to id/base`',
          detail: 'While still uncommitted (`U`), `install abort` (or `install abort issu` during ISSU) halts activation and returns to the prior committed base. Once `install commit` has run—provided prior packages were not purged by `install remove inactive`—`install rollback to id <id>` or `install rollback to base` reverts cleanly to the saved install checkpoint listed in `show install rollback`.'
        },
        {
          term: 'Configuration Rollback Companion (`configure replace ... revert trigger timer`)',
          detail: 'For risky ACL, VRF, or BGP changes executed alongside firmware campaigns, `configure replace flash:baseline.cfg revert trigger timer <minutes>` stages a full atomic diff replacement that rolls back automatically unless `configure confirm` is entered—eliminating partial `no ...` script mistakes and SSH lockouts.'
        }
      ],
      architectureDetails: [
        'Staged Workflow Discipline Across Remote Sites: On remote branches connected across WAN circuits without reliable cellular OOB console access, never run single-command `install add ... activate commit`. Stage `install add` ahead of time, trigger `install activate auto-abort-timer 30` (giving enough time for boot + OSPF/BGP/SD-WAN convergence plus validation, typically 20–45 minutes), verify SSH + forwarding, and only then run `install commit`.',
        'Platform & Timer Boundaries: When an SMU or base image enters uncommitted state (`U`), `install auto-abort-timer stop` can disable the auto-abort timer if an extended soak is planned—only do this when out-of-band console access is verified, otherwise you strip away the automatic lifeline. Also note that Cold SMUs and full base rollbacks via `install rollback` require a switch reload to swap active binaries.',
        'Preconditions & Operational Risk Warning: Before applying an SMU, confirm Install mode (`packages.conf`), verify SHA-512 checksums (`verify /sha512 flash:<smu>`), check SMU prerequisites/supersession in the Cisco Software Download advisory, and confirm `archive` path (`archive` -> `path flash:archive`) exists if using `configure replace` revert timers (`archive` config logging is mandatory for `configure replace`).',
        'Deterministic Rollback: Record `show install summary` and `show install rollback` IDs pre-change and snapshot `copy running-config flash:baseline.cfg`. During an uncommitted window (`U`), run `install abort` (or wait for `auto-abort-timer` expiration). Post-commit, run `install rollback to id <prior_id>` (or `to base`), verify `show install summary`, and re-test control-plane reachability.'
      ],
      cliConfigs: [
        {
          title: 'Staged Non-Reload / Cold SMU Activation with Auto-Abort Timer & Verification',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === 1. Verify base image & SMU package metadata / checksum ===
show install summary
verify /sha512 flash:cat9k_iosxe.17.15.02.CSCwk99123.SPA.smu.bin
show install package flash:cat9k_iosxe.17.15.02.CSCwk99123.SPA.smu.bin

! === 2. Staged 3-Step SMU Activation with 30-minute Auto-Abort Lifeline ===
install add file flash:cat9k_iosxe.17.15.02.CSCwk99123.SPA.smu.bin
install activate file flash:cat9k_iosxe.17.15.02.CSCwk99123.SPA.smu.bin auto-abort-timer 30

! === 3. Validate health while Activated & Uncommitted (U) ===
show install summary
show install rollback
! Confirm BGP/OSPF/SSH healthy, then commit permanently:
install commit

! === 4. Emergency Software Rollback Options ===
! Option A (before commit): install abort
! Option B (after commit, using ID from show install rollback): install rollback to id 1`
        },
        {
          title: 'Archive Setup & Atomic Configuration Rollback Timer Rescue',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9200 / 9300 / 9500)',
          code: `! === 1. Enable archive prerequisite and capture baseline snapshot ===
configure terminal
 archive
  path flash:cfg-archive
  maximum 14
  exit
 exit
copy running-config flash:baseline.cfg

! === 2. Apply candidate config via timed revert protection ===
configure replace flash:candidate-bgp.cfg force revert trigger timer 5
! ... verify SSH, management TACACS+, and routing reachability ...
configure confirm

! === 3. Manual revert before timer if validation fails ===
! configure revert now
show archive`
        }
      ],
      expected: 'Simulated evidence: `show install summary` transitions the SMU entry from `A` (`Added`) -> `U` (`Activated & Uncommitted`, auto-abort timer counting down) -> `C` (`Committed` after `install commit`), while `configure replace ... revert trigger timer 5` logs `%ARCHIVE_DIFF-5-ROLLBACK_CONFIRMED` upon `configure confirm` (or reverts automatically at T+5:00 if SSH locks out).',
      comparisonTable: {
        title: 'IOS-XE Software & Configuration Rollback Mechanisms',
        headers: ['Mechanism', 'Scope', 'Trigger Condition', 'Reload Required?'],
        rows: [
          ['`install activate auto-abort-timer`', 'SMU or full IOS-XE image', 'Expires automatically if `install commit` is missed', 'Yes for Cold SMU/base; No for Hot SMU'],
          ['`install abort` / `install abort issu`', 'Uncommitted activation (`U`)', 'Explicit abort before `install commit`', 'Yes (except Hot SMU abort)'],
          ['`install rollback to id <n>` / `to base`', 'Committed install state (`C`)', 'Revert to preserved local checkpoint post-commit', 'Yes (unless rolling back Hot SMU)'],
          ['`configure replace ... revert trigger timer`', 'Running configuration', 'Auto-reverts full config diff if `configure confirm` missed', 'No (in-place atomic config diff)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Executing `configure replace flash:baseline.cfg revert trigger timer 5` fails immediately with `%Config Rollback requires archive configuration`',
          causes: [
            'IOS-XE `archive` logging (`archive` -> `path flash:...`) is not enabled globally, preventing the rollback subsystem from generating configuration diffs.',
            'Alternatively, `flash:baseline.cfg` contains unsupported syntax lines or interface-specific locks.'
          ],
          resolution: [
            'Configure `archive` with `path flash:cfg-archive` before running `configure replace`, and validate syntax with `configure replace flash:baseline.cfg list` first.',
            'Ensure `copy running-config flash:baseline.cfg` was generated on the exact same IOS-XE version and chassis slot layout.'
          ]
        },
        {
          symptom: 'Engineer runs `install activate ... auto-abort-timer 15` on a large 6-member C9300 stack and the stack unexpectedly rolls back right as members 5 and 6 finish joining',
          causes: [
            'A 6-member stack reload plus PoE/FPGA initialization and routing convergence exceeded the aggressive 15-minute `auto-abort-timer` threshold before `install commit` was issued.'
          ],
          resolution: [
            'Size `auto-abort-timer` based on measured stack boot time + 15 minutes safety margin (typically `30–45` minutes for large stacks or slow WAN sites).',
            'Never set a 10-minute auto-abort timer on a cold reload that takes 8–12 minutes to bring up VTY/SSH.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does a non-reload (Hot) SMU differ internally from a Cold SMU, and why must you never assume an SMU is non-reload without reading its release notes?',
          a: 'A non-reload (Hot) SMU dynamically patches a specific user-space daemon or library in memory without reloading the switch, whereas a Cold SMU touches Linux kernel modules, shared core libraries, or UADP ASIC drivers that require a full control-plane/hardware reload. Assuming a Cold PSIRT SMU is non-reload causes an unexpected 5–10 minute production outage when `install activate` triggers an immediate reboot.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can setting `auto-abort-timer 10` on a multi-member Catalyst 9300 stack upgrade actually cause an unintended double outage?',
          a: 'An 8-member Catalyst 9300 stack undergoing a full IOS-XE reload—especially if ROMMON or PoE microcode also updates—can easily take 9–13 minutes before SSH/TACACS+ responds. If the auto-abort timer is set to 10 minutes, the timer can expire just as the stack finishes booting, forcing a second immediate rollback reboot right when users expect connectivity back.',
          difficulty: 'Principal'
        },
        {
          q: 'When should an engineer use `install rollback to id <id>` versus `install abort`?',
          a: 'Use `install abort` (or `install abort issu`) strictly during the staged `Activated & Uncommitted` (`U`) verification window before running `install commit`. Once `install commit` has been issued—and provided `install remove inactive` has not deleted the previous checkpoint packages—use `install rollback to id <id>` (referencing `show install rollback`) or `install rollback to base` to revert cleanly.',
          difficulty: 'Senior'
        },
        {
          q: 'Why is `configure replace flash:baseline.cfg revert trigger timer 5` vastly safer than writing a manual `no ...` rollback CLI script for BGP or ACL changes?',
          a: 'Manual `no ...` scripts frequently leave behind implicit defaults, fail mid-script on dependent references (such as deleting an ACL still bound to a VTY or route-map), and cannot execute if your SSH session drops partway through. `configure replace` computes and applies an exact atomic diff to match the baseline snapshot, and the `revert trigger timer` runs natively on the switch without needing an active SSH connection.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Staged `auto-abort-timer` Rescue & `configure replace` Rollback Drill',
        objectives: [
          'Demonstrate automatic configuration revert via `configure replace ... revert trigger timer`.',
          'Practice staged `install add` -> `install activate` -> `show install rollback` -> `install commit` state transitions.'
        ],
        steps: [
          'Configure `archive` with `path flash:cfg-archive` and save `copy running-config flash:baseline.cfg`.',
          'Create a candidate config deliberately blocking management SSH on VTY (`access-class`), apply via `configure replace flash:candidate.cfg force revert trigger timer 2`, and verify SSH drops then auto-recovers after 2 minutes.',
          'Stage an SMU or lab `.bin` in Install mode using `install add` and `install activate ... auto-abort-timer 30` (observe `U` state in `show install summary`).',
          'Verify `show install rollback` checkpoints and complete lifecycle with `install commit`.'
        ]
      },
      references: [
        {
          label: 'Catalyst 9300 System Management Configuration Guide — Software Maintenance Upgrade (SMU)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9300_cg/software_maintenance_upgrade.html'
        },
        {
          label: 'Catalyst 9300 System Management Configuration Guide — Configuration Replace and Rollback',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9300_cg/configuration_replace_and_configuration_rollback.html'
        },
        {
          label: 'Catalyst 9500 System Management Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9500_cg.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 4. c9k-ops-rommon-boot-rma-recovery
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    CAT_LIFECYCLE,
    SUB_UPGRADE_RECOVERY,
    {
      id: 'c9k-ops-rommon-boot-rma-recovery',
      title: 'ROMMON Recovery, Autoboot Loop Lockout, Config Loss & Field RMA Workflow',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief: 'Recover Catalyst 9000 switches trapped in `switch:` ROMMON after crash-loop autoboot lockouts or corrupt flash, execute password recovery safely without leaving `SWITCH_IGNORE_STARTUP_CFG=1` active, and pre-stage RMA replacements cleanly.',
      tags: ['IOS-XE 17.15', 'ROMMON', 'usbflash0:', 'SWITCH_IGNORE_STARTUP_CFG', 'RMA', 'Smart Licensing', 'Boot Integrity'],
      overview: 'When an IOS-XE switch crashes repeatedly, loses `packages.conf`, or locks administrators out during an emergency, recovery happens via serial console at the `switch:` ROMMON prompt—not over SSH. Knowing why Catalyst 9000 disables autoboot automatically after 5 crashes in 15 minutes, how to restore a 1.2 GB image rapidly from `usbflash0:` versus `mgmt` TFTP, how to clear `SWITCH_IGNORE_STARTUP_CFG=1` before saving configuration, and how to pre-stage RMA spares with matching PIDs, licenses, and Smart Licensing transfers prevents multi-hour field outages.',
      keyConcepts: [
        {
          term: 'Autoboot Loop Protection (5 Crashes in 15 Minutes -> `switch:` ROMMON)',
          detail: 'Catalyst 9000 Boot Integrity protection tracks unexpected abnormal reloads. If a switch crashes 5 times within a 15-minute window, IOS-XE automatically sets `MANUAL_BOOT=yes` and halts at the `switch:` ROMMON prompt to stop an infinite reboot loop from starving PoE/cooling hardware or masking a fatal kernel defect.'
        },
        {
          term: 'USB FAT32 (`usbflash0:`) vs Out-of-Band `mgmt` TFTP Image Recovery',
          detail: 'Copying a ~1.2–1.6 GB Catalyst 9000 `.SPA.bin` image from a FAT32 USB stick inserted in the front/rear USB slot (`copy usbflash0:<img.bin> flash:` -> `boot flash:<img.bin>`) completes in ~2–5 minutes offline. Recovery via `mgmt` TFTP (`IP_ADDRESS`, `SUBNET_MASK`, `DEFAULT_GATEWAY`, `TFTP_SERVER`, `boot tftp://...`) works remotely via OOB console servers when no local hands exist, though UDP TFTP is far slower and sensitive to WAN loss.'
        },
        {
          term: 'Safe Password Recovery (`SWITCH_IGNORE_STARTUP_CFG=1` Cleanup Trap)',
          detail: 'Setting `SWITCH_IGNORE_STARTUP_CFG=1` in ROMMON and running `boot` bypasses `startup-config` cleanly. Once inside IOS-XE, copy `startup-config` to `running-config`, fix ONLY local emergency credentials, then immediately disable ignore mode (`no system ignore startupconfig switch all` in global config or `SWITCH_IGNORE_STARTUP_CFG=0` in ROMMON) BEFORE executing `write memory`—otherwise the next reboot boots blank again.'
        },
        {
          term: 'Post-ROMMON Bundle Boot Conversion Back to Install Mode',
          detail: 'Emergency booting `boot flash:cat9k_iosxe.17.15.02.SPA.bin` or `boot usbflash0:...` lands the switch in Bundle mode. Immediately after restoring connectivity, verify flash space and convert cleanly back to Install mode (`install add file flash:cat9k_iosxe.17.15.02.SPA.bin activate commit` + `boot system flash:packages.conf` + `no boot manual`).'
        },
        {
          term: 'Field RMA Hardware Pre-Staging & Smart Licensing Re-Binding',
          detail: 'Never ship an unboxed RMA chassis straight to a remote closet hoping PnP solves everything. Pre-stage the RMA unit on a workbench: verify exact PID parity (e.g., `C9300-48UXM` vs `C9300-48U` and stack/power compatibility), align `license boot level` and SDM template, unpack identical IOS-XE 17.15 Install mode, provision switch number/priority, and transfer CSSM/Catalyst Center serial entitlement.'
        }
      ],
      architectureDetails: [
        'ROMMON Variable Inspection & Multi-Member Stack Recovery: In `switch:` ROMMON, `set` displays `BOOT`, `MANUAL_BOOT`, `SWITCH_IGNORE_STARTUP_CFG`, and `CRASH_CNT`. On a crashed StackWise stack where only member 3 dropped into `switch:`, do not wipe the whole stack: boot member 3 using an exact-matching local image or replace member 3 while preserving `switch 3 provision <PID>` on the Active switch.',
        'Hardware & USB Media Limits: Catalyst 9000 ROMMON requires FAT16/FAT32-formatted USB drives (typically `<= 32 GB` standard USB 2.0/3.0 FAT32—exFAT and NTFS partitions are unreadable by ROMMON!). Avoid naming `.bin` files with spaces or non-ASCII characters, and check `show platform software boot-integrity` post-recovery to ensure secure boot hardware measurements pass.',
        'Preconditions & Operational Risk Warning: Before clearing `MANUAL_BOOT` after a 5-crash ROMMON lockout, inspect `dir crashinfo:` and `show logging onboard` to find WHY it crashed 5 times (corrupt `packages.conf`, bad SFP transceiver causing kernel panic, failing DRAM, or PSU brownout)—blindly clearing `MANUAL_BOOT` without diagnosing the crashinfo root cause simply restarts the crash loop. Never share or hardcode static cleartext passwords in recovery playbooks; inject vault-generated scrypt secrets (`secret`).',
        'Deterministic Rollback: Keep a dedicated FAT32 USB rescue drive labeled with the site Gold Image `.SPA.bin` and verified SHA-512 checksum in every regional spare kit, alongside encrypted off-box `startup-config` backups. If an RMA replacement shows `V-Mismatch` or wrong member index upon insertion, unplug stack cables, correct `switch <n> renumber` and IOS-XE Install version standalone on the console, then re-cable cleanly.'
      ],
      cliConfigs: [
        {
          title: 'ROMMON Autoboot Lockout, USB Image Boot & Safe Password Recovery Procedure',
          platform: 'Cisco IOS-XE 17.15 ROMMON (Catalyst 9200 / 9300 / 9500)',
          code: `! === Scenario A: Recover from 5-crash Autoboot Lockout or Corrupt packages.conf ===
switch: set
switch: dir flash:
switch: unset MANUAL_BOOT
switch: boot flash:packages.conf

! === Scenario B: Flash Empty — Boot & Copy from FAT32 USB (usbflash0:) ===
switch: dir usbflash0:
switch: copy usbflash0:cat9k_iosxe.17.15.02.SPA.bin flash:
switch: boot flash:cat9k_iosxe.17.15.02.SPA.bin

! === Scenario C: Password Recovery (CRITICAL: clear ignore variable before write mem) ===
switch: SWITCH_IGNORE_STARTUP_CFG=1
switch: boot
! --- After IOS-XE boots cleanly with blank config ---
Switch> enable
Switch# copy startup-config running-config
Switch# configure terminal
Switch(config)# username breakglass privilege 15 algorithm-type scrypt secret <vault-injected-secret>
Switch(config)# no system ignore startupconfig switch all
Switch(config)# no boot manual
Switch(config)# exit
Switch# write memory`
        },
        {
          title: 'RMA Hardware Pre-Staging, Boot Integrity & Stack Member Provisioning',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === Run on RMA spare workbench BEFORE shipping to remote closet ===
show version | include Model|Installation
show platform software boot-integrity
show license status
show romvar
! Match license level & SDM template to failed unit:
configure terminal
 license boot level network-advantage addon dna-advantage
 sdm prefer core
 switch 3 provision C9300-48UXM
 exit
write memory
! Verify exact Gold Image Install mode before boxing:
install add file usbflash0:cat9k_iosxe.17.15.02.SPA.bin activate commit
show install summary`
        }
      ],
      expected: 'Simulated evidence: `switch: set` displays `MANUAL_BOOT=no` and `SWITCH_IGNORE_STARTUP_CFG=0`; after booting and converting via `install add ... activate commit`, `show romvar` confirms `SWITCH_IGNORE_STARTUP_CFG=0`, `show platform software boot-integrity` shows verified signatures, and `show switch` reports the RMA member `Ready` under its original switch number.',
      comparisonTable: {
        title: 'ROMMON Image Recovery Channels: USB vs TFTP vs Existing Flash',
        headers: ['Recovery Method', 'Speed for ~1.3 GB Image', 'Network Dependency', 'Best Operational Use Case'],
        rows: [
          ['Existing Flash (`boot flash:packages.conf`)', '<5 min boot', 'Zero', 'Autoboot lockout (`MANUAL_BOOT=yes`) with intact flash files'],
          ['FAT32 USB (`usbflash0:`)', '2–5 min copy + boot', 'Zero (offline)', 'Corrupt flash with local smart-hands on site'],
          ['OOB `mgmt` TFTP (`tftp://...`)', '20–45+ min (UDP sensitive)', 'Mgmt VLAN + TFTP server', 'Remote branch with OOB serial console and zero hands on site'],
          ['Xmodem over Serial Console', 'Hours (unusable for 1.3 GB)', 'Console cable only', 'Obsolete for Catalyst 9000; never plan around Xmodem']
        ]
      },
      troubleshooting: [
        {
          symptom: 'After performing password recovery from `switch:` ROMMON, the Catalyst 9300 loses its entire configuration again after the next scheduled maintenance reboot',
          causes: [
            'The engineer ran `copy startup-config running-config` and `write memory`, but forgot to run `no system ignore startupconfig switch all` (or clear `SWITCH_IGNORE_STARTUP_CFG=1` in ROMMON), causing subsequent boots to ignore `nvram:startup-config`.'
          ],
          resolution: [
            'Verify with `show romvar` whether `SWITCH_IGNORE_STARTUP_CFG=1` is still present on any stack member.',
            'Run `no system ignore startupconfig switch all` in global configuration mode, verify `show romvar` shows `0`, and re-save configuration with `write memory`.'
          ]
        },
        {
          symptom: 'ROMMON returns `usbflash0: no such device` or fails to read the Gold Image `.bin` when smart-hands plugs a USB stick into the crashed switch',
          causes: [
            'The USB drive was formatted as exFAT or NTFS (or GPT partition layout instead of MBR FAT32), or exceeds legacy USB controller capacity limits.'
          ],
          resolution: [
            'Reformat a standard `<= 32 GB` USB 2.0/3.0 drive with MBR + FAT32 filesystem and re-copy the verified `.SPA.bin` file cleanly.',
            'Verify `dir usbflash0:` displays the `.bin` filename before disconnecting smart-hands.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does a Catalyst 9000 switch suddenly stop autobooting and halt at `switch:` ROMMON after several rapid reboots, and what must you inspect before re-enabling autoboot?',
          a: 'IOS-XE Boot Integrity protection automatically disables autoboot (`MANUAL_BOOT=yes`) if a switch experiences 5 abnormal crash-reboots within 15 minutes, preventing endless boot-crash loops that can overheat hardware or prolong brownouts. Before running `unset MANUAL_BOOT` and `boot`, inspect `dir crashinfo:` and `show logging onboard` to diagnose why it crashed (corrupt package, bad optic, power/DRAM fault).',
          difficulty: 'Senior'
        },
        {
          q: 'What critical step during Catalyst 9000 password recovery prevents a switch from wiping its configuration on the very next reboot?',
          a: 'After setting `SWITCH_IGNORE_STARTUP_CFG=1` in ROMMON, booting, merging `copy startup-config running-config`, and updating credentials, you MUST execute `no system ignore startupconfig switch all` (clearing `SWITCH_IGNORE_STARTUP_CFG` back to `0` across all stack members, verified via `show romvar`) BEFORE running `write memory`. Otherwise the switch ignores NVRAM on every future boot.',
          difficulty: 'Senior'
        },
        {
          q: 'Why is pre-staging a field RMA switch on a workbench far safer than shipping factory-fresh hardware straight to a branch closet with `software auto-upgrade` enabled?',
          a: 'Factory-fresh spares often ship with mismatched IOS-XE versions (including Bundle mode or older 17.6/17.9 releases), default Network Essentials licensing, incompatible SDM templates, or uninitialized stack priority. Workbench pre-staging aligns exact PID, Install mode version, license boot level, and `switch <n> provision`, avoiding `V-Mismatch` isolation, lengthy auto-upgrade stalls, or accidental Active election hijacking.',
          difficulty: 'Principal'
        },
        {
          q: 'When recovering a flash-corrupted Catalyst 9500 remotely via out-of-band console without smart-hands, why can TFTP over `mgmt` stall on a 1.3 GB image and how do you mitigate it?',
          a: 'ROMMON TFTP uses lock-step UDP transfers that stall or time out across lossy or high-latency WAN links when transferring ~1.3 GB `.SPA.bin` files. Mitigate by hosting a local regional TFTP server on the same branch/metro OOB subnet, verifying `TFTP_BLKSIZE` / MTU cleanly, or keeping a pre-loaded FAT32 USB Gold Image stick locked inside every IDF/MDF cabinet for instant `usbflash0:` recovery.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: ROMMON Recovery Simulation & RMA Workbench Pre-Staging Checklist',
        objectives: [
          'Inspect `show romvar` and practice safe `SWITCH_IGNORE_STARTUP_CFG` toggle verification.',
          'Validate a complete RMA pre-staging runbook prior to stack insertion.'
        ],
        steps: [
          'Inspect `show romvar` and `show platform software boot-integrity` on a lab switch or Cat9kv console.',
          'Practice verifying the exact sequence: `SWITCH_IGNORE_STARTUP_CFG=1` -> boot -> `copy startup-config running-config` -> `no system ignore startupconfig switch all` -> verify `show romvar` -> `write memory`.',
          'Prepare a FAT32 USB drive containing a Gold Image `.bin` + SHA-512 hash file and document smart-hands `usbflash0:` recovery commands.',
          'Complete an RMA staging checklist verifying PID parity, Install mode version, `license boot level`, SDM template, and CSSM Smart License serial swap steps.'
        ]
      },
      references: [
        {
          label: 'Catalyst 9300 System Management Configuration Guide — Boot Integrity Visibility',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9300_cg/boot_integrity_visibility.html'
        },
        {
          label: 'Catalyst 9300 System Management Configuration Guide — BIOS Protection',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9300_cg/bios_protection.html'
        },
        {
          label: 'Catalyst 9300 System Management Configuration Guide — Simplified Factory Reset',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9300_cg/simplified_factory_reset.html'
        },
        {
          label: 'Catalyst 9500 High Availability Configuration Guide — Troubleshooting Stacking and HA',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/troubleshooting_for_stacking_and_high_availability.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 5. c9k-ops-production-upgrade-mop
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    CAT_LIFECYCLE,
    SUB_UPGRADE_RECOVERY,
    {
      id: 'c9k-ops-production-upgrade-mop',
      title: 'Production Catalyst Upgrade Method of Procedure (MOP) & Deterministic Stop Criteria',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief: 'Author an executable, auditor-grade Catalyst 9000 Method of Procedure (MOP) enforcing quantitative pre-change snapshots, out-of-band console checks, Rehearsed Restoration Time Budget (RRTB) hard stop gates, and post-change delta validation.',
      tags: ['IOS-XE 17.15', 'MOP', 'Change Control', 'RRTB', 'Out-of-Band Console', 'Pre-Check', 'Post-Check'],
      overview: 'The difference between reckless firmware pushing and Principal-grade change execution lies inside the Method of Procedure (MOP). A production Catalyst MOP treats every maintenance window as an engineering contract: capturing quantitative pre-change evidence (neighbors, EtherChannel members, STP roots, route summaries, MAC counts, interface states, and power budgets), confirming out-of-band console survival, defining unambiguous go/no-go abort gates anchored to a Rehearsed Restoration Time Budget (RRTB), and refusing `install commit` or closure until post-change deltas match baseline.',
      keyConcepts: [
        {
          term: 'Quantitative Pre-Change Baseline Snapshot',
          detail: 'Never rely on "pings work" as a baseline. Capture exact pre-change counts (`show cdp neighbors`, `show lldp neighbors`, `show etherchannel summary`, `show spanning-tree root`, `show ip route summary`, `show mac address-table count`, `show interfaces status`, `show platform power` / `show power inline`) and compare `show archive config differences nvram:startup-config system:running-config` before any reload.'
        },
        {
          term: 'Unsaved Config Drift Gate (`running` vs `startup`)',
          detail: 'Rebooting a switch that has unsaved running configuration drift silently wipes live operational changes made weeks earlier by another engineer. Every MOP starts by diffing running vs startup config, resolving unexplained drift with the change owner, and saving `copy running-config flash:pre-chg-baseline.cfg` + `write memory` ONLY when authorized.'
        },
        {
          term: 'Out-of-Band (OOB) Console & Smart-Hands Readiness Gate',
          detail: 'Verify live serial console session access (Opengear/Digi cellular OOB or `Mgmt-vrf` terminal server) and verify the Gold Image + rollback `.bin` exist locally on flash before issuing `install activate`. Never execute a remote firmware reload with zero OOB recovery channel unless smart-hands with a console cable and FAT32 USB rescue drive is on bridge.'
        },
        {
          term: 'Deterministic Hard Stop Gate (Window End - RRTB)',
          detail: 'Define the Rehearsed Restoration Time Budget (RRTB)—the exact wall-clock minutes required to run `install abort` / boot the prior `packages.conf`, re-converge routing, and validate services (e.g., 45 min). When remaining maintenance time equals RRTB (`T-end - T-now <= RRTB`), all forward attempts STOP immediately and rollback begins unconditionally.'
        },
        {
          term: 'Post-Change Delta Validation & Soak Gate',
          detail: 'After reload/ISSU finishes, compare every baseline metric (`Po` member count, STP Root IDs, BGP/OSPF peer counts, route totals, MAC/ARP population, PoE delivered watts, DOM optical alarms) before issuing `install commit`. Leave `write memory` and `install remove inactive` until after the post-change operational soak period clears.'
        }
      ],
      architectureDetails: [
        'Structuring the 4-Phase MOP Timeline: (1) T-60 to T-15 Pre-Flight & Image Staging (`install add`, SHA-512 verification, OOB console check, unsaved diff audit, baseline snapshot); (2) T-0 Go/No-Go Check (reject change immediately if a PSU is failed, stack member missing, or HA peer degraded); (3) Execution Window (staged `install activate` / `activate issu` with auto-abort timer); (4) Validation & Soak (`install commit` + delta checks vs T-end-minus-RRTB rollback trigger).',
        'Multi-Switch Sequencing & Blast Radius Rules: Within any HA campus pair (dual C9500 SVL, dual-homed C9300 uplinks, or dual WAN routers), upgrade and soak Switch A completely—confirming traffic and routing stability across Switch A—before touching Switch B. Never reload both redundant paths simultaneously.',
        'Preconditions & Operational Risk Warning: A change already showing hardware degradation at T-0 (e.g., `PS1 Fault`, high interface CRC errors, missing stack member, or active STP topology change storm) is an automatic NO-GO. Upgrading across a pre-existing hardware failure turns a single degraded PSU into a total building outage upon reboot.',
        'Deterministic Rollback: Trigger immediate rollback (`install abort issu` or `install abort` before commit, or `install rollback to id <base>` / ROMMON `boot flash:<old.bin>` if uncommitted/corrupt) the moment RRTB is reached or any P1 acceptance metric (critical BGP peer, core PoE phones, emergency trunk) fails recovery within 10 minutes of boot.'
      ],
      cliConfigs: [
        {
          title: 'MOP Phase 1 & Phase 4 Pre/Post Snapshot Capture Command Suite',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9200 / 9300 / 9500)',
          code: `! === Pre-Change & Post-Change Evidence Snapshot (save off-box!) ===
terminal length 0
show clock
show version | include Version|System image|Installation
show boot
show switch
show install summary
show archive config differences nvram:startup-config system:running-config
show cdp neighbors
show lldp neighbors
show etherchannel summary
show spanning-tree root
show ip route summary
show ip ospf neighbor
show bgp all summary
show mac address-table count
show ip arp summary
show interfaces status
show interfaces counters errors
show platform power
show power inline | include Available|Used|Remaining
! Copy pre-change running config locally and to off-box server BEFORE changes:
copy running-config flash:pre-upgrade-20261218.cfg`
        },
        {
          title: 'MOP Phase 3 & Rollback Execution Gate Commands',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === 1. Pre-flight file integrity & flash validation ===
verify /sha512 flash:cat9k_iosxe.17.15.02.SPA.bin
dir flash: | include bytes free

! === 2. Pre-stage image prior to maintenance window (Zero impact) ===
install add file flash:cat9k_iosxe.17.15.02.SPA.bin

! === 3. Window opens: Staged activation with 35-min Auto-Abort Lifeline ===
install activate file flash:cat9k_iosxe.17.15.02.SPA.bin auto-abort-timer 35

! === 4. ONLY after Post-Change Delta Validation passes ===
install commit
! === If RRTB hard-stop reached or validation fails before commit ===
! install abort`
        }
      ],
      expected: 'Simulated evidence: Pre-change `show archive config differences` returns `!No changes`; post-change snapshot matches pre-change BGP/OSPF neighbor counts, `EtherChannel` `(P)` bundled members, identical `show spanning-tree root` Bridge IDs, `MAC` count within `+/-5%`, and `show install summary` prints `C` (`Committed`) within the approved window before RRTB cutoff.',
      comparisonTable: {
        title: 'Production MOP Go / No-Go & Hard Stop Gate Criteria',
        headers: ['Gate Stage', 'Metric Inspected', 'Pass Condition (Proceed)', 'Fail Condition (Abort / Rollback)'],
        rows: [
          ['T-15 Pre-Flight', 'Config drift & Hardware Power', 'Zero unintended running/startup diff; 2/2 PSUs OK', 'Unexplained unsaved diff or degraded PSU/Fan alarm'],
          ['T-15 Pre-Flight', 'OOB Console & Flash Headroom', 'Live console verified; >= 1.6 GB free on all members', 'No OOB access / smart-hands, or < 1.2 GB free'],
          ['T+20 Mid-Window', 'Time vs RRTB (`T-end - RRTB`)', 'Remaining window exceeds RRTB (e.g., > 45 min)', 'Remaining time <= RRTB -> Immediate rollback'],
          ['T+30 Validation', 'Protocol & L2/L3 Delta Check', '100% Po members `(P)`, same STP root, OSPF/BGP Full/Estab', 'Missing LACP member, wrong STP root, dropped peer >10m']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pre-change audit reveals 45 lines of unsaved running configuration (`show archive config differences`) moments before scheduled upgrade',
          causes: [
            'Previous operational fixes (ACL edits, VLAN additions, or routing adjustments) were applied in `configure terminal` weeks earlier without running `write memory`.'
          ],
          resolution: [
            'Inspect every single diff line carefully using `show archive config differences nvram:startup-config system:running-config`.',
            'Confirm with the service/change owner whether the diff is intentional production config (if yes, archive `flash:pre-upgrade.cfg` and `write memory` before proceeding; if unauthorized/broken, halt and reconcile before rebooting).'
          ]
        },
        {
          symptom: 'Upgrade completes at `T+210` in a 240-minute window (RRTB = 40 min), yet 20% of IDF access ports show down and OSPF remains `INIT` on one uplink',
          causes: [
            'An undocumented optic compatibility or partial config corruption occurred post-boot, and continuing forward troubleshooting past `T+200` already breached the RRTB cutoff.'
          ],
          resolution: [
            'Stop live debugging immediately once `T-now >= T-end - RRTB`: run `install abort` (if uncommitted) or `install rollback to base` to restore the known-good image cleanly within the remaining 30–40 minutes.',
            'Capture `show logging` and `show tech-support` off-box for root-cause analysis on a new window rather than risking a daytime business outage.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must a production Catalyst MOP capture `show etherchannel summary`, `show mac address-table count`, and `show spanning-tree root` rather than relying on ICMP ping tests?',
          a: 'A basic management ping only checks the control-plane SVI path and can succeed even while one LACP member dropped into `(s)` suspended state, STP root ownership shifted to an access closet, or half of a building VLAN vanished. Quantitative L2/L3 state counters expose silent single-leg degradation and topology shifts immediately.',
          difficulty: 'Senior'
        },
        {
          q: 'What is a Rehearsed Restoration Time Budget (RRTB), and why should a Principal engineer enforce it even when a fix feels "five minutes away"?',
          a: 'RRTB is the verified wall-clock time needed to execute deterministic rollback (`install abort` or `boot` prior image), re-establish routing/L2 convergence, and validate critical services. Once remaining window time equals RRTB, continuing "just five more minutes" mathematically forces any failure to spill into active business hours without a tested fallback.',
          difficulty: 'Principal'
        },
        {
          q: 'If you discover unsaved running-config changes at T-20 before a firmware upgrade, why is blindly running `write memory` just as dangerous as ignoring them?',
          a: 'Blindly running `write memory` permanently persists whatever someone left unreviewed—which might be half-finished troubleshooting or an unauthorized change—whereas ignoring it deletes live traffic fixes when the switch reboots. You must inspect `show archive config differences` first, confirm whether the diff belongs in production, archive a backup copy, and only then decide to save or abort.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should an engineer refuse to start a firmware upgrade when a dual-PSU switch shows one failed power supply at T-0?',
          a: 'A failed PSU means the switch has zero power redundancy during the highest-stress electrical event in its lifecycle (cold reboot, fan spin-up, and PoE port surge). If the remaining single PSU trips under reload draw or fails during the window, the entire closet drops offline permanently until hardware replacement.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Build & Dry-Run an Auditor-Ready Catalyst 9300/9500 MOP',
        objectives: [
          'Assemble an automated pre/post baseline comparison script or CLI capture checklist.',
          'Rehearse executing an RRTB abort decision before hitting window close.'
        ],
        steps: [
          'Draft a structured MOP document for a 2x C9500 + 2x C9300 lab topology including exact `T-60` to `T+60` milestones and an RRTB = 35 minutes gate.',
          'Introduce intentional unsaved running-config drift (`vlan 399`) on a lab switch and detect it via `show archive config differences`.',
          'Capture pre-change counts (`etherchannel`, `spanning-tree root`, `ip route summary`, `mac count`), perform a staged upgrade (`install activate ... auto-abort-timer 30`), and verify zero post-change delta.',
          'Simulate a post-boot missing OSPF neighbor at `T-end - 35m` and execute `install abort` cleanly within budget.'
        ]
      },
      references: [
        {
          label: 'Catalyst 9500 System Management Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9500_cg.html'
        },
        {
          label: 'Catalyst 9200 System Management Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9200/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9200_cg.html'
        },
        {
          label: 'Catalyst 9300 Interface & Hardware Configuration Guide — Checking Port Status and Connectivity',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/checking_port_status_and_connectivity.html'
        }
      ]
    },
    2.5
  );

  // ===========================================================================
  // SUBCATEGORY 2: Multinational Fleet Campaigns, C9500 Capstone & Lab Automation
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 6. c9k-ops-50site-2000switch-campaign
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    CAT_LIFECYCLE,
    SUB_CAMPAIGN_CAPSTONE,
    {
      id: 'c9k-ops-50site-2000switch-campaign',
      title: 'Operating a 50-Site, 2,000-Switch International Firmware Lifecycle Campaign',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief: 'Architect and govern a global multi-region Catalyst 9000 firmware campaign across 50 sites and 2,000 switches using phased deployment rings, Gold Star standardization, regional image distribution, Smart Licensing compliance, and spare logistics.',
      tags: ['IOS-XE 17.15', 'SWIM', 'Fleet Campaign', 'Gold Image', 'Smart Licensing', 'Multi-Site', 'Canary Ring'],
      overview: 'Upgrading 2 switches on a weekend is a CLI task; upgrading 2,000 Catalyst 9200, 9300, and 9500 switches across 50 offices, warehouses, and 24/7 factories in EMEA, Americas, and APAC is an operational systems engineering program. Successful Principal architects eliminate version sprawl with a single TAC-recommended Gold Star release track, deploy via risk-tiered rings (Lab -> IT Canary -> Branch -> Core -> 24/7 Manufacturing), prevent WAN saturation using regional distribution servers, validate Smart Licensing/CSSM compliance, and pre-stage OOB smart-hands and cold spare kits.',
      keyConcepts: [
        {
          term: 'Risk-Tiered Wave / Ring Deployment Model',
          detail: 'Structure rollouts into strict soak-gated waves: Ring 0 (Hardware Burn-In Lab, 7 days), Ring 1 (IT/HQ Canary Floors with engineering presence, 5–7 days), Ring 2 (Low-risk Standard Branches, 5–10 sites/night across local time zones), Ring 3 (Regional Distribution/SVL Cores, one site/night), and Ring 4 (24/7 Manufacturing Plants / Clinical Sites during scheduled plant shutdowns).'
        },
        {
          term: 'Gold Image Standardization & Checksum Governance',
          detail: 'Consolidate fragmented site versions onto one Cisco TAC-recommended Gold Star LTS release (e.g., IOS-XE 17.12.x or 17.15.x MD release) mapped cleanly per SKU (`cat9k_lite_iosxe` for C9200 vs `cat9k_iosxe` for C9300/9400/9500/9600), with published SHA-512 checksums verified on every switch before activation.'
        },
        {
          term: 'Regional SCP/HTTPS Distribution Servers & Pre-Staging',
          detail: 'Transferring 2,000 x 1.3 GB images (~2.6 TB) from a central HQ server saturates branch WAN circuits and causes maintenance timeouts. Deploy regional HTTP/HTTPS/SCP file servers (or Catalyst Center SWIM regional distribution servers) in each continent, and execute Distribution (`install add` / image copy) 24–72 hours prior to the Activation window.'
        },
        {
          term: 'Smart Licensing (CSSM / CSLU / SLR) Readiness',
          detail: 'Crossing IOS-XE 17.3.2+ transitions legacy Smart Licensing into Smart Licensing Using Policy (SLP), requiring reachable CSSM cloud sync, local Cisco Smart License Utility (CSLU), or Specific License Reservation (SLR) on air-gapped OT plants. Unaudited license drift can trigger compliance violations or block advanced features after upgrade.'
        },
        {
          term: 'Regional Cold Spare Kits, USB Rescue Media & Time-Zone Runbooks',
          detail: 'Pre-position at least one pre-imaged spare chassis per platform family (C9200L/C9300/C9500), spare PSUs/SFPs, console adapters, and labeled FAT32 Gold Image USB drives in each regional hub. Align wave cutovers strictly to each site local non-business hours with local-language facility contacts and OOB bridges.'
        }
      ],
      architectureDetails: [
        'Two-Phase Separation (Distribute vs Activate): Decouple bulk file transfer (`copy https://...` + `verify /sha512` + `install add`) from the reboot window (`install activate` + `install commit`). Pre-staging images during off-peak nights days ahead ensures maintenance windows spend 0 minutes waiting on WAN downloads and catches flash-space or checksum failures before a single user port drops.',
        'Blast-Radius Caps & Failure Quarantine Rules: Enforce a strict campaign halt threshold (for instance, if >2% of switches in a wave hit ROMMON, stack `V-Mismatch`, or anomalous PoE/optic drops, automatically freeze subsequent rings until TAC root cause clears). Within HA pairs, never batch Peer A and Peer B of the same campus core into the same concurrent script execution.',
        'Preconditions & Operational Risk Warning: Never push an international campaign without first auditing hardware EOL/EoSWM dates, third-party SFP optical transceiver DOM/FEC compatibility in target Release Notes, and plant OT shutdown schedules. Upgrading a 24/7 factory distribution switch unannounced during shift change risks stopping assembly lines even with ISSU.',
        'Deterministic Rollback: Maintain the prior Gold Image `.bin` on every regional distribution server and inside regional USB spare kits. If a Ring 1/Ring 2 software bug emerges post-commit, freeze Wave N+1 immediately, deploy an approved SMU hot-patch if available, or roll affected sites back systematically using pre-verified `install rollback` or Gold N-1 baseline SOPs.'
      ],
      cliConfigs: [
        {
          title: 'Regional Pre-Staging & SHA-512 Image Verification Workflow (Per Switch)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9200 / 9300 / 9500)',
          code: `! === Step 1: Pre-stage 24-72h before window via Regional HTTPS/SCP Server ===
ip http client source-interface Loopback0
copy https://repo-eu.corp.example/iosxe/cat9k_iosxe.17.15.02.SPA.bin flash:

! === Step 2: Mandatory Cryptographic Integrity Verification ===
verify /sha512 flash:cat9k_iosxe.17.15.02.SPA.bin

! === Step 3: Non-disruptive Install Add (pre-unpacks .pkg onto all members) ===
install add file flash:cat9k_iosxe.17.15.02.SPA.bin
show install summary

! === Step 4: Verify Smart Licensing & Gold Image Compliance ===
show license summary
show license status | include Transport|Policy`
        },
        {
          title: 'Wave Governance & Catalyst Center SWIM / Automated Batch Pre-Check Matrix',
          platform: 'Cisco IOS-XE 17.15 / Enterprise Fleet Operations',
          code: `! === Fleet Campaign Wave Schedule & Gate Checks (Run before Ring Activation) ===
! Ring 0: Lab Burn-in (4x C9300, 2x C9500 SVL, 2x C9200L) - 7-day soak
! Ring 1: HQ IT Canary Floors (35 switches)                 - 5-day soak
! Ring 2: EMEA/AMER/APAC Offices (10 sites/night max)      - 48h soak/batch
! Ring 3: Regional Core / SVL Pairs (1 pair/night, Peer A then Peer B)
! Ring 4: 24/7 Manufacturing Plants (Scheduled OT shutdown windows only)

! Per-device readiness commands collected pre-wave:
show version | include Version|Model|uptime
show switch
show boot
show install summary
show environment all
show license status`
        }
      ],
      expected: 'Simulated evidence: Regional distribution downloads complete at `>=50 Mbps` local-WAN/LAN rates with zero user impact 48h ahead of cutover; `verify /sha512` confirms exact Gold Image digest; `show license status` reports `Smart Licensing Using Policy` compliant (`CSSM`/`CSLU`/`SLR`); and Ring 0/1 metrics stay green before Ring 2 unlocks.',
      comparisonTable: {
        title: '50-Site / 2,000-Switch Rollout Wave Architecture',
        headers: ['Ring / Wave', 'Site Scope', 'Execution Pace & Soak', 'Special Safeguards'],
        rows: [
          ['Ring 0: Hardware Lab', 'Physical C9200/9300/9500 burn-in rack', '100% immediate; 7-day soak', 'Tests ROMMON/FPGA jumps, PoE reboot surge & optics'],
          ['Ring 1: IT Canary', 'HQ IT/Engineering access closets', '1–2 closets/night; 5–7 day soak', 'Engineers on-site; validates ISE 802.1X & Wi-Fi AP rejoin'],
          ['Ring 2: Standard Branches', 'Regional sales & branch offices', '5–10 sites/night by local TZ', 'Pre-staged regional HTTPS servers; auto-abort timers'],
          ['Ring 3: Regional Cores', 'Dual C9500 SVL / C9400 / C9600 hubs', '1 site/night; Peer A -> soak -> Peer B', 'Stateful ISSU/staged MOP; dedicated OOB console + smart-hands'],
          ['Ring 4: 24/7 Plants / OT', 'Manufacturing lines & cold chain sites', 'Scheduled plant shutdown only', 'SLR offline license check, pre-staged local spares & USB kits']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nightly campaign stalls across 12 European branches with `copy` timeouts and high WAN link packet drops at 01:00 UTC',
          causes: [
            'All 12 sites attempted to pull 1.3 GB images simultaneously from a single central North American repository over constrained branch WAN circuits inside the activation window.'
          ],
          resolution: [
            'Deploy regional HTTP/SCP distribution mirrors (one per region: EMEA, AMER, APAC) and pre-stage image copies 48 hours ahead of maintenance with bandwidth throttling (`ip tcp window-size` / QOS scavenger class).',
            'Never start the activation window until `verify /sha512` confirms the image is already resting on local switch flash.'
          ]
        },
        {
          symptom: 'Upgraded air-gapped factory switches log Smart Licensing policy errors or block higher throughput/advantage features after migrating from 16.12 to 17.15',
          causes: [
            'IOS-XE 17.3.2+ enforces Smart Licensing Using Policy (SLP), and the air-gapped plant lacked an installed Specific License Reservation (SLR) authorization code or reachable CSLU relay.'
          ],
          resolution: [
            'Audit `show license status` across all sites during Ring 0/1 preparation.',
            'Generate and install SLR authorization codes (`license smart reservation install`) on isolated OT plants or point connected sites to a regional CSLU/CSSM gateway prior to upgrading.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must a 50-site, 2,000-switch upgrade campaign strictly separate image distribution from image activation?',
          a: 'Separating distribution (`copy` + `verify /sha512` + `install add`) from activation (`install activate`) removes unpredictable WAN transfer times, TFTP/HTTPS stalls, and flash-space failures from the live outage window. If a branch takes 40 minutes to download 1.3 GB or fails a flash check on Tuesday afternoon, zero user traffic is impacted and the closet still runs normally until fixed before Friday night maintenance.',
          difficulty: 'Senior'
        },
        {
          q: 'How do you sequence deployment rings across 50 heterogeneous sites so a hidden IOS-XE defect never impacts critical manufacturing plants?',
          a: 'Use progressive risk rings with mandatory soak timers: start in a physical burn-in hardware lab (Ring 0), advance to internal IT/engineering canary closets with local hands (Ring 1, 5–7 day soak), expand to low-risk regional offices batched by time zone (Ring 2), then regional cores (Ring 3), and upgrade 24/7 manufacturing plants last (Ring 4) only during scheduled shutdown windows after 3+ weeks of fleet stability.',
          difficulty: 'Principal'
        },
        {
          q: 'What logistical failures break multinational upgrade campaigns even when the IOS-XE CLI procedure itself is flawless?',
          a: 'Common non-CLI killers include regional WAN congestion from a single central image server, expired Smart Licensing/SLR tokens in isolated plants, mismatched third-party SFP optics rejecting new DOM/FEC checks, missing local FAT32 USB spare kits when a remote switch hits ROMMON, and uncoordinated regional public holidays or shift changes across EMEA/AMER/APAC time zones.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do you mandate cryptographic SHA-512 verification (`verify /sha512`) instead of relying solely on file size checks after copying images to 2,000 switches?',
          a: 'A truncated or bit-corrupted `.bin` download can occasionally match rough megabyte sizes or fail halfway through unpacking across remote stack members. `verify /sha512` validates Cisco official digest parity in seconds before `install add`, preventing corrupt package unpacking and ROMMON boot lockouts.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Design a 50-Site Campaign Wave Schedule & Pre-Stage Manifest',
        objectives: [
          'Classify 50 sites / 2,000 switches across Rings 0–4 with realistic soak durations and blast-radius stop thresholds.',
          'Validate SHA-512 verification and regional distribution bandwidth calculations.'
        ],
        steps: [
          'Assign 2,000 switches across 50 sites (C9200L access, C9300 stacks, C9500 cores, and 4 isolated 24/7 plants) into Rings 0–4.',
          'Calculate total distribution payload (2,000 x ~1.3 GB) and map regional HTTPS servers per continent with pre-staging T-48h before activation.',
          'Define quantitative pause criteria (abort campaign if >2% switches fail boot/POE/LACP checks) and Smart Licensing readiness (`CSSM`/`CSLU`/`SLR`).',
          'Produce a regional cold-spare kit bill of materials (pre-imaged C9200L/C9300/C9500, optics, FAT32 USB sticks, console adapters).'
        ]
      },
      references: [
        {
          label: 'Release Notes for Cisco Catalyst 9200 Series Switches, Cisco IOS XE 17.15.x',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9200/software/release/17-15/release_notes/ol-17-15-9200.html'
        },
        {
          label: 'Release Notes for Cisco Catalyst 9300 Series Switches, Cisco IOS XE 17.15.x',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/release_notes/ol-17-15-9300.html'
        },
        {
          label: 'Release Notes for Cisco Catalyst 9500 Series Switches, Cisco IOS XE 17.15.x',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/release_notes/ol-17-15-9500.html'
        },
        {
          label: 'Cisco Campus LAN and Wireless LAN Solution Design Guide (CVD)',
          url: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 7. c9k-cap-c9500-modernization-hld
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    CAT_LIFECYCLE,
    SUB_CAMPAIGN_CAPSTONE,
    {
      id: 'c9k-cap-c9500-modernization-hld',
      title: 'Capstone HLD: Migrating Legacy Core to 2x C9500-48Y4C SVL vs Independent Routed L3 Core',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief: 'Evaluate and design an enterprise campus core refresh from aging chassis switches to 2x Catalyst 9500-48Y4C StackWise Virtual (SVL) versus an Independent Routed L3 Core Pair, balancing IDF MEC simplicity, firewall/WAN VRF integration, and shared control-plane blast radius.',
      tags: ['Capstone HLD', 'Catalyst 9500-48Y4C', 'UADP 3.0', 'SVL', 'Routed L3 Core', 'NGFW Integration', 'OSPF', 'BGP'],
      overview: 'Modernizing a legacy 6500/4500/3850 campus core onto dual Catalyst 9500-48Y4C switches forces a foundational High-Level Design (HLD) choice: deploy StackWise Virtual (SVL) to present a unified logical distribution control plane supporting active-active Multi-Chassis EtherChannel (MEC) to Catalyst 9300 IDFs and Active/Passive firewalls, OR run two completely independent L3 ECMP core switches that eliminate shared control-plane fate entirely. Principal architects must match C9500-48Y4C UADP 3.0 port/ASIC density, VRF segmentation, firewall dual-homing, and OSPF/BGP convergence to actual brownfield constraints rather than dogma.',
      keyConcepts: [
        {
          term: 'Catalyst 9500-48Y4C Hardware & UADP 3.0 Architecture',
          detail: 'Delivers 48x 1G/10G/25G SFP28 ports plus 4x 40G/100G QSFP28 uplinks (up to 3.2 Tbps switching capacity / 1.6 Tbps full-duplex) powered by dual UADP 3.0 ASICs, redundant hot-swap PSUs/fans, Network Advantage capability for SVL/BGP/EVPN, and unified centralized L2/L3 forwarding.'
        },
        {
          term: 'Option A: 2x C9500-48Y4C StackWise Virtual (SVL) Unified Core',
          detail: 'Unifies both switches into one logical control plane (`Active` + `Standby Hot`). Eliminates STP-blocked uplinks and HSRP/VRRP timers by terminating all C9300 IDF stacks via active-active LACP MEC (`Po`), integrates seamlessly with brownfield stretched L2 VLANs during phased migration, and enables Stateful ISSU across SVL peers.'
        },
        {
          term: 'Option B: Independent Routed L3 Core Pair (Zero Shared Fate)',
          detail: 'Runs two standalone C9500-48Y4C switches with distinct control planes interconnected via routed L3 links (`OSPF`/`BGP` ECMP + `BFD`). Totally isolates IOS-XE control-plane bugs and allows one core switch to undergo full cold Install-mode upgrades with zero SSO dependency on its peer—requiring either L3 Routed Access IDFs or EVPN/HSRP handling if legacy L2 must stay.'
        },
        {
          term: 'Dual-Homed Active/Passive NGFW & Multi-VRF Segmentation',
          detail: 'Terminate VRF-lite or EVPN campus zones (`CORP_VRF`, `OT_VRF`, `GUEST_VRF`, `DMZ_VRF`) across dedicated 10G/25G LACP trunks into an Active/Passive Enterprise NGFW HA pair. Under SVL, a single split LACP Port-Channel spans both C9500 chassis to each firewall; under Independent L3 Core, use separate routed L3 transit VLANs/links per core switch peering OSPF/BGP with the active firewall.'
        },
        {
          term: 'OSPF Area 0 Underlay & Dual-WAN BGP Edge Convergence',
          detail: 'Size OSPF `auto-cost reference-bandwidth 100000` (100 Gbps base) so 100G, 25G, and 10G links receive accurate cost metrics, use `/31` point-to-point routed uplinks (`ip ospf network point-to-point`) to WAN edge routers, and advertise campus summaries cleanly into eBGP/iBGP.'
        }
      ],
      architectureDetails: [
        'Executive Trade-Off Justification (SVL vs Routed L3 Core): Choose **2x C9500-48Y4C SVL** when 15–40 brownfield C9300 IDF closets rely on legacy L2 VLANs (printers, building BMS, voice VLANs across floors) that cannot be re-IPed into routed access closets overnight—SVL preserves L2 MEC load-sharing with zero blocked uplinks. Choose **Independent Routed L3 Core** when greenfield or EVPN/L3-access IDFs allow true blast-radius isolation with zero shared control plane.',
        'Port Budget & Redundancy Scaling on C9500-48Y4C: Dedicate `2x 100G` (`Hu1/0/49-50` & `Hu2/0/49-50`) exclusively to SVL cross-links over diverse dark-fiber paths, leaving `Hu1/0/51-52` & `Hu2/0/51-52` for 100G WAN/DC core uplinks and up to 40x 25G SFP28 ports per switch for IDF MECs + NGFW + Services (`Twe1/0/47-48` dedicated to Fast Hello DAD). Note: C9500-48Y4C supports max 4x 100G QSFP28 per chassis—do not overcommit 100G ports if you also need 4x 100G DC uplinks (consider C9500-32C or C9600 if >2x 100G non-SVL uplinks per chassis are needed).',
        'Preconditions & Operational Risk Warning: Deploying SVL trades physical separation for a shared control plane: a software crash affecting Active IPC, misconfigured `stackwise-virtual`, or simultaneous cut of SVL + DAD fiber triggers split-brain isolation. Always mandate redundant power circuits (A+B UPS feeds per chassis), matching Network Advantage licensing, and dual diverse DAD mechanisms before executive sign-off.',
        'Deterministic Rollback: Design the HLD migration with a parallel staged build (rack, burn-in, SVL/OSPF/BGP verification offline alongside legacy core) and a temporary L2/L3 transit bridge so core SVI/gateway ownership can fail back cleanly to legacy core within the RRTB window if critical VRF or NGFW routing fails.'
      ],
      cliConfigs: [
        {
          title: 'HLD Option A Blueprint: 2x C9500-48Y4C SVL Global VRF, OSPF & BGP Core Profile',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500-48Y4C)',
          code: `! === Global Campus Core Routing & VRF-Lite Segmentation Skeleton ===
vrf definition CORP_VRF
 rd 65200:10
 address-family ipv4
 exit-address-family
!
vrf definition OT_VRF
 rd 65200:20
 address-family ipv4
 exit-address-family
!
router ospf 10 vrf CORP_VRF
 router-id 10.255.0.1
 auto-cost reference-bandwidth 100000
 passive-interface default
 no passive-interface TwentyFiveGigE1/0/41.10
 no passive-interface TwentyFiveGigE2/0/41.10
 graceful-restart
!
router bgp 65200
 bgp router-id 10.255.0.1
 bgp log-neighbor-changes
 bgp graceful-restart
 address-family ipv4 vrf CORP_VRF
  aggregate-address 10.20.0.0 255.255.0.0 summary-only
 exit-address-family`
        },
        {
          title: 'HLD Option B Alternative: Independent Routed L3 Core Peer Link & ECMP Profile',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500-48Y4C Independent Pair)',
          code: `! === Independent L3 Core Switch A (Zero shared control-plane fate) ===
interface HundredGigE1/0/49
 description P2P-CORE-A-TO-CORE-B-ECMP
 no switchport
 ip address 10.255.254.0 255.255.255.254
 ip ospf network point-to-point
 ip ospf 10 area 0
 bfd interval 250 min_rx 250 multiplier 3
!
interface TwentyFiveGigE1/0/1
 description L3-ROUTED-TO-IDF01-C9300
 no switchport
 ip address 10.255.1.0 255.255.255.254
 ip ospf network point-to-point
 ip ospf 10 area 0
!
router ospf 10
 router-id 10.255.0.11
 auto-cost reference-bandwidth 100000
 maximum-paths 4`
        }
      ],
      expected: 'Simulated evidence: Option A (`SVL`) consolidates C9500-A and C9500-B into a single `Active`/`Standby` SSO domain terminating LACP MECs from IDFs and NGFWs across both switches; Option B (`Independent L3`) maintains isolated routing domains with dual equal-cost `100G/25G` ECMP paths (`auto-cost reference-bandwidth 100000`) and zero shared control-plane restart dependency.',
      comparisonTable: {
        title: 'Campus Core HLD Decision Matrix: 2x C9500-48Y4C SVL vs Independent Routed L3 Core',
        headers: ['Evaluation Criterion', 'Option A: 2x C9500-48Y4C SVL', 'Option B: Independent Routed L3 Core'],
        rows: [
          ['Control-Plane Blast Radius', 'Shared control plane (SSO Active/Standby)', 'Fully isolated control planes (zero shared fate)'],
          ['IDF Access Integration', 'L2/L3 MEC (`Po`) with zero blocked STP uplinks', 'Requires L3 Routed Access or EVPN (or HSRP+STP)'],
          ['Firewall HA Dual-Homing', 'Native cross-chassis LACP MEC to Active/Passive NGFW', 'Separate routed L3 transit links + OSPF/BGP per core'],
          ['Upgrade Disruption Profile', 'Stateful ISSU (`<200ms` SSO, caveats apply)', 'Full isolated cold Install reload on Switch A while B carries 100%'],
          ['Best Enterprise Fit', 'Brownfield L2-to-L3 campus modernization with C9300 IDFs', 'Greenfield L3 access / EVPN campus maximizing isolation']
        ]
      },
      troubleshooting: [
        {
          symptom: 'After migrating campus core to C9500-48Y4C SVL, OSPF routes prefer a 10G legacy WAN link equally alongside a new 100G core uplink',
          causes: [
            'Default Cisco IOS-XE OSPF `auto-cost reference-bandwidth` remains at `100` (100 Mbps), assigning identical cost `1` to all 1G, 10G, 25G, and 100G links.'
          ],
          resolution: [
            'Configure `auto-cost reference-bandwidth 100000` (100 Gbps base) consistently inside every OSPF process across both cores, NGFWs, and WAN edge routers.',
            'Verify `show ip ospf interface brief` shows cost `1` on 100G, `4` on 25G, and `10` on 10G links.'
          ]
        },
        {
          symptom: 'Executive stakeholder rejects Option B (Independent Routed L3 Core) late in review because 12 warehouse floors share a single legacy L2 printer/badge VLAN',
          causes: [
            'Pure L3 Routed Access isolates every IDF to distinct L3 subnets and cannot stretch a legacy L2 broadcast VLAN across buildings without adding BGP EVPN VXLAN or falling back to SVL.'
          ],
          resolution: [
            'Present the two viable HLD paths truthfully: either select Option A (SVL) to keep legacy stretched L2 VLANs operational cleanly over L2 MEC until apps modernize, or deploy BGP EVPN VXLAN over Option B if strict control-plane isolation and L2 mobility are both non-negotiable.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why would a Principal architect deliberately pick an Independent Routed L3 Core over 2x C9500-48Y4C StackWise Virtual, and when is SVL still the better answer?',
          a: 'Choose an Independent Routed L3 Core when blast-radius isolation is paramount—no shared control-plane bug, split-brain risk, or ISSU compatibility snag can take down both core switches at once, and each switch can undergo cold Install upgrades independently while the peer routes 100%. Choose SVL when brownfield IDFs require stretched L2 VLANs or simple active-active MEC uplinks without the complexity of campus EVPN.',
          difficulty: 'Principal'
        },
        {
          q: 'When designing a 2x C9500-48Y4C SVL core, what physical port bottleneck immediately limits 100G expansion?',
          a: 'Each Catalyst 9500-48Y4C provides only 4x 40G/100G QSFP28 ports (`Hu1/0/49-52`). Consuming 2x 100G ports (`49-50`) for diverse SVL cross-links leaves only 2x 100G uplinks per chassis (`51-52`). If the campus requires redundant 100G links to both dual WAN routers AND a multi-100G data center spine simultaneously, you must step up to C9500-32C or modular C9600.',
          difficulty: 'Principal'
        },
        {
          q: 'How should dual-homed Active/Passive NGFWs integrate with a 2x C9500-48Y4C SVL core across `CORP_VRF` and `OT_VRF` without creating routing loops?',
          a: 'Connect each NGFW HA member to both C9500 SVL switches via a cross-chassis LACP Port-Channel carrying 802.1Q tagged sub-interfaces per security zone (`CORP_TRANSIT`, `OT_TRANSIT`, `GUEST_TRANSIT`). Terminate each zone inside its matching C9500 VRF (`CORP_VRF`, `OT_VRF`) and peer OSPF or eBGP strictly per-VRF so east-west inter-VRF traffic is forced cleanly through the NGFW policy plane.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must `auto-cost reference-bandwidth 100000` (or `1000000`) be standardized across all campuses when upgrading to 25G/100G Catalyst 9500 cores?',
          a: 'With the default 100 Mbps reference bandwidth, 1G, 10G, 25G, and 100G links all calculate an OSPF cost of `1`. That causes OSPF to treat a 1G/10G backup link as equal-cost with a 100G fiber core path, creating asymmetric congestion and packet drops until reference bandwidth scales above the fastest interface speed.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: HLD Architecture Comparison — C9500 SVL vs Independent L3 Core',
        objectives: [
          'Model both SVL and Independent Routed L3 topologies with `CORP_VRF`/`OT_VRF` segmentation and OSPF `100000` reference bandwidth.',
          'Quantify 100G/25G port budgets and failure blast radius across single-chassis reloads.'
        ],
        steps: [
          'Draft a C9500-48Y4C port allocation table accounting for 2x 100G SVL, 2x 100G WAN/DC, 24x IDF MECs, NGFW HA trunks, and DAD ports.',
          'Compare failover behavior in CML when reloading Core Switch 2 under SVL ISSU vs Independent L3 OSPF/BFD ECMP.',
          'Verify `auto-cost reference-bandwidth 100000` distinguishes 100G (cost 1), 25G (cost 4), and 10G (cost 10) paths cleanly in `show ip ospf route`.',
          'Document an executive HLD sign-off brief defending SVL vs Independent L3 against customer L2 VLAN constraints.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 Series Switches Data Sheet (C9500-48Y4C Specs)',
          url: 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9500-series-switches/nb-06-cat9500-ser-data-sheet-cte-en.html'
        },
        {
          label: 'Cisco Campus LAN and Wireless LAN Solution Design Guide (CVD)',
          url: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html'
        },
        {
          label: 'Catalyst 9500 High Availability Configuration Guide — Configuring StackWise Virtual',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_cisco_stackwise_virtual.html'
        },
        {
          label: 'Catalyst 9500 High Availability Configuration Guide — Configuring NSF with SSO',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_nsf_with_sso.html'
        }
      ]
    },
    3.5
  );

  // ---------------------------------------------------------------------------
  // 8. c9k-cap-c9500-lld-cutover-runbook
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    CAT_LIFECYCLE,
    SUB_CAMPAIGN_CAPSTONE,
    {
      id: 'c9k-cap-c9500-lld-cutover-runbook',
      title: 'Capstone LLD: 2x C9500-48Y4C Port Allocation, Fiber Diversity, DAD, MEC & Phased Cutover',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief: 'Specify a production Low-Level Design (LLD) for 2x C9500-48Y4C SVL (`Hu1/0/49-50` diverse SVL, `Twe1/0/47-48` direct Fast Hello DAD, `Twe1/0/1-40` IDF MECs + optional ePAgP trust) and execute a zero-loop legacy core bridge cutover runbook.',
      tags: ['Capstone LLD', 'C9500-48Y4C', 'Hu1/0/49-50', 'Fast Hello DAD', 'ePAgP', 'MEC', 'Cutover Runbook'],
      overview: 'An HLD chooses StackWise Virtual; the Low-Level Design (LLD) and Cutover Runbook prevent split-brain blackouts and spanning-tree storms during weekend migration. This capstone locks down exact C9500-48Y4C physical port reservations (`Hu1/0/49-50` over diverse dark-fiber trays, `Twe1/0/47-48` direct Fast Hello DAD obeying Cisco direct-link rules with zero 1G/breakout/intermediate switches, symmetrical `Twe1/0/1-40` C9300 IDF LACP MECs or ePAgP DAD trust), VRF/OSPF/BGP handoffs, and a step-by-step legacy-to-C9500 bridge cutover sequence with hard rollback triggers.',
      keyConcepts: [
        {
          term: 'Exact C9500-48Y4C Symmetrical Port Allocation Contract',
          detail: 'Mirror port allocations identically on Chassis 1 (`1/0/x`) and Chassis 2 (`2/0/x`): `Hu1/0/49-50` & `Hu2/0/49-50` for SVL (`stackwise-virtual link 1`), `Hu1/0/51-52` & `Hu2/0/51-52` for 100G WAN/DC uplinks, `Twe1/0/47-48` & `Twe2/0/47-48` for direct Fast Hello DAD, `Twe1/0/41-46` for NGFW/WAN/Services, and `Twe1/0/1-40` for IDF C9300 MECs (`Po11..Po50`).'
        },
        {
          term: 'SVL & Fast Hello DAD Physical Diversity & Cisco Hardware Constraints',
          detail: 'Route `Hu1/0/49` <-> `Hu2/0/49` through Duct/Patch-Panel A and `Hu1/0/50` <-> `Hu2/0/50` through Duct/Patch-Panel B so one fiber pull never severs the entire SVL bundle. Dedicate `Twe1/0/47-48` <-> `Twe2/0/47-48` as direct point-to-point L2 Fast Hello DAD links—never place Fast Hello DAD across intermediate L2 switches, never use 1G or breakout ports for SVL, and never share the SVL conduit for both DAD links.'
        },
        {
          term: 'Downstream IDF MEC: LACP Standardization vs ePAgP DAD Defense-in-Depth',
          detail: 'Cisco IDF C9300 stacks connect dual-homed via `Twe1/0/n` + `Twe2/0/n` into `Po11+`. Standardizing LACP (`mode active`) offers vendor-agnostic negotiation alongside dual diverse Fast Hello DAD ports. Where multi-path DAD defense-in-depth over downstream Cisco closets is required, run PAgP (`mode desirable non-silent`) on designated trusted IDF MECs (`dual-active detection pagp trust channel-group 11`).'
        },
        {
          term: 'Zero-Loop Bridge Cutover Architecture (Legacy Core -> C9500 SVL)',
          detail: 'Before gateway swing, connect a temporary LACP L2 Transit Trunk between Legacy Core and C9500 SVL carrying active campus VLANs. Keep Legacy Core STP Root lower (`priority 4096`) and C9500 SVIs `shutdown` while peering OSPF/BGP on the new WAN/NGFW transit VLANs—then swing STP Root (`priority 0`), SVI gateways, and gratuitous ARPs atomically in one controlled phase before moving IDF fiber patch cords closet-by-closet.'
        },
        {
          term: 'Post-Swing IDF Patch Migration & Bridge Decommission',
          detail: 'Once C9500 holds STP Root and active SVIs cleanly, migrate IDF uplinks one closet at a time (shutting legacy port -> moving patch cord -> verifying `Po` `(P)` bundled on C9500 -> clearing residual bridge MACs). Only after 100% of IDFs land directly on C9500 MECs do you shut down and dismantle the Legacy Core bridge trunk.'
        }
      ],
      architectureDetails: [
        'Dark-Fiber Optic & DOM Engineering: Measure optical loss across diverse SVL (`Hu49/50`) and Fast Hello DAD (`Twe47/48`) fiber paths with an optical power meter before commissioning. Verify QSFP-100G-LR4/SR4 or SFP-25G-LR/SR optic DOM margins sit >= 3 dB above receiver sensitivity alarms (`show interfaces transceiver detail`) and enable `udld aggressive` ONLY on non-SVL/non-DAD L2 trunks after confirming optic compatibility (verify Cisco SVL/UDLD interaction in Release Notes; SVL/DAD links already run native sub-second keepalives).',
        'Platform & Protocol Limits: C9500-48Y4C supports up to 8 links per SVL bundle (`stackwise-virtual link 1`) and up to 4 direct Fast Hello DAD ports (`stackwise-virtual dual-active-detection`). Never mix interface speeds inside `stackwise-virtual link 1` (`100G` + `25G` is invalid), never configure `1G` ports or `4x25G` breakout interfaces as SVL members, and remember SVL reserves VLAN `4094` internally for IPC on non-9500X models—keep VLAN 4094 completely unallocated in campus VLAN databases.',
        'Preconditions & Operational Risk Warning: Never bring up C9500 SVIs (`no shutdown`) while Legacy Core still holds active identical gateway IPs on the same L2 bridge trunk—doing so causes immediate campus-wide IP/MAC conflict and blackholes traffic. Verify STP mode alignment (`rapid-pvst` or identical `mst` region/revision/mapping) across Legacy Core, C9500 SVL, and every C9300 IDF BEFORE patching the temporary bridge trunk.',
        'Deterministic Rollback: Define hard cutover rollback triggers: if >1 core VRF fails NGFW/WAN return traffic, if STP TCN storm exceeds 30s, or if unmoved IDF closets lose default gateway within 15 minutes of SVI swing, immediately `shutdown` C9500 SVIs, restore Legacy Core STP priority (`4096` -> `0`) and Legacy SVIs (`no shutdown`), and revert moved IDF patch cords back to labeled Legacy Core ports.'
      ],
      cliConfigs: [
        {
          title: 'LLD Core Configuration: 2x C9500-48Y4C SVL, Diverse Fast Hello DAD & IDF MECs',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500-48Y4C SVL)',
          code: `! === 1. Chassis Priority & SVL Domain (Chassis 1 = Active, Chassis 2 = Standby) ===
switch 1 priority 15
switch 2 priority 14
stackwise-virtual
 domain 30
!
! === 2. Diverse 100G SVL Links (Tray A = 49, Tray B = 50; NO VLAN 4094 user traffic) ===
interface range HundredGigE1/0/49 - 50
 description SVL-CORE-BUNDLE-CHASSIS1
 stackwise-virtual link 1
!
interface range HundredGigE2/0/49 - 50
 description SVL-CORE-BUNDLE-CHASSIS2
 stackwise-virtual link 1
!
! === 3. Dual Direct Point-to-Point Fast Hello DAD (NO intermediate L2 switches) ===
interface range TwentyFiveGigE1/0/47 - 48
 description DAD-FAST-HELLO-DIRECT-CH1
 stackwise-virtual dual-active-detection
!
interface range TwentyFiveGigE2/0/47 - 48
 description DAD-FAST-HELLO-DIRECT-CH2
 stackwise-virtual dual-active-detection
!
! === 4. Example IDF-01 C9300 MEC (LACP Standard Option on Twe1/0/1 + Twe2/0/1) ===
interface Port-channel11
 description MEC-IDF01-C9300-STACK
 switchport trunk allowed vlan 10,20,30,99
 switchport mode trunk
 spanning-tree portfast trunk
!
interface TwentyFiveGigE1/0/1
 description IDF01-UPLINK-A
 channel-group 11 mode active
!
interface TwentyFiveGigE2/0/1
 description IDF01-UPLINK-B
 channel-group 11 mode active`
        },
        {
          title: 'Phased Zero-Loop Bridge Cutover & Post-Swing Validation Commands',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500-48Y4C)',
          code: `! === Phase 2: Temporary Legacy Bridge (SVIs remain SHUTDOWN on C9500!) ===
interface Port-channel99
 description TEMP-BRIDGE-TO-LEGACY-CORE
 switchport trunk allowed vlan 10,20,30,99
 switchport mode trunk
!
! === Phase 3: Atomic Gateway & STP Root Cutover (After Legacy SVIs shutdown) ===
configure terminal
 spanning-tree vlan 10,20,30,99 priority 0
 interface Vlan10
  vrf forwarding CORP_VRF
  ip address 10.20.10.1 255.255.255.0
  no shutdown
 exit
!
! === Validation Gate ===
show switch
show stackwise-virtual link
show stackwise-virtual dual-active-detection
show etherchannel summary
show spanning-tree root
show ip ospf vrf CORP_VRF neighbor
show interfaces transceiver detail | include Hu1/0/49|Hu1/0/50|Twe1/0/47`
        }
      ],
      expected: 'Simulated evidence: `show switch` confirms Switch 1 `Active` and Switch 2 `Standby Hot`; `show stackwise-virtual link` shows `Hu1/0/49–50` & `Hu2/0/49–50` `Up/Up`; `show stackwise-virtual dual-active-detection` confirms both `Twe1/0/47–48` Fast Hello links `Up`; `show etherchannel summary` verifies `Po11(SU)` with both `Twe1/0/1(P)` and `Twe2/0/1(P)` bundled cleanly after IDF swing.',
      comparisonTable: {
        title: 'C9500-48Y4C Capstone LLD Port Map & Cutover Sequence',
        headers: ['Port Range (Ch1 / Ch2)', 'Role', 'Protocol / Speed', 'Diversity & Cutover Phase'],
        rows: [
          ['`Hu1/0/49-50` & `Hu2/0/49-50`', 'StackWise Virtual (SVL)', '100G QSFP28 (`link 1`)', 'Diverse dark-fiber ducts A & B; Phase 1 burn-in'],
          ['`Hu1/0/51-52` & `Hu2/0/51-52`', 'WAN Edge / DC Core Uplinks', '100G L3 routed `/31`', 'Dual `/31` OSPF/BGP peers; Phase 1 pre-peered'],
          ['`Twe1/0/47-48` & `Twe2/0/47-48`', 'Fast Hello DAD', '25G/10G Direct L2 only', 'Separate patch paths; zero intermediate switches'],
          ['`Twe1/0/41-46` & `Twe2/0/41-46`', 'NGFW HA + Core Services', '25G/10G LACP MEC', 'Zone VLAN trunks per VRF; Phase 1/3 parallel'],
          ['`Twe1/0/1-40` & `Twe2/0/1-40`', 'C9300 IDF Access MECs', '25G/10G LACP (or ePAgP)', 'Migrated closet-by-closet after Phase 3 SVI swing']
        ]
      },
      troubleshooting: [
        {
          symptom: 'IDF C9300 stack uplinks remain suspended or loop briefly right after moving patch cord 1 of 2 onto `Twe1/0/1` (`Po11`) while patch cord 2 still sits on Legacy Core',
          causes: [
            'One IDF link cannot belong simultaneously to an LACP Port-Channel terminating on Legacy Core and a separate LACP Port-Channel terminating on the new C9500 SVL pair—their LACP System IDs differ, creating an individual/suspended member or L2 bridge conflict.'
          ],
          resolution: [
            'Migrate each IDF closet cleanly: pre-configure a new `Port-channel` or swap BOTH IDF uplinks sequentially inside a 30-second closet swing (`shut` legacy leg 1 -> patch to C9500 `Po11` -> `no shut` -> verify `Po11` `(P)` -> move leg 2 from legacy to C9500 `Po11`).',
            'Never leave one LACP leg of the same `Po` plugged into Legacy Core and the second leg plugged into C9500 SVL.'
          ]
        },
        {
          symptom: 'C9500-48Y4C rejects `stackwise-virtual link 1` on `Twe1/0/47` when an engineer tries using a 1G GLC-SX-MMD optic or connects `Twe1/0/47` DAD through an IDF patch switch',
          causes: [
            'Catalyst 9500 SVL rejects 1G SFP optics and breakout ports as SVL links, and Cisco Fast Hello DAD strictly requires direct point-to-point Ethernet links (intermediate L2 switches drop or delay Fast Hello control frames and violate Cisco support).'
          ],
          resolution: [
            'Use supported 10G/25G/100G optics per Cisco Transceiver Matrix exclusively on SVL links (`Hu1/0/49-50`), and patch `Twe1/0/47-48` <-> `Twe2/0/47-48` directly over dark fiber/DAC cables between Chassis 1 and Chassis 2.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'During a phased Legacy-Core-to-C9500 SVL migration, why must `Port-channel99` (the temporary L2 bridge) stay active with C9500 SVIs `shutdown` until the exact SVI cutover moment?',
          a: 'Keeping C9500 SVIs `shutdown` while bridging VLANs over `Po99` allows you to stage routing, NGFW peering, and even test new C9500 access ports ahead of cutover with zero duplicate default-gateway IP/MAC collisions. At cutover T-0, you shut Legacy SVIs and un-shut C9500 SVIs atomically while lowering C9500 STP root priority so traffic shifts cleanly in seconds.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can you not migrate an IDF C9300 stack one cable at a time by leaving Link A on the Legacy Core and plugging Link B into the new C9500 SVL inside the same LACP Port-Channel?',
          a: 'Legacy Core and the new C9500 SVL pair advertise completely different LACP System IDs. The C9300 stack drops or suspends the mismatched second link (`(s)` / `(I)`), risking either single-link dependency or individual-mode L2 bridging loops across the legacy bridge trunk. You must shut/swing both legs of an IDF closet onto the new C9500 MEC cleanly as an atomic per-closet step.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must campus engineers audit and remove VLAN 4094 from user trunks before activating StackWise Virtual on Catalyst 9500-48Y4C?',
          a: 'Non-X Catalyst 9500 SVL models reserve VLAN 4094 internally for control-plane IPC across SVL links. If a legacy campus design already used VLAN 4094 for management or guest transit, SVL activation either conflicts or breaks that VLAN across the core.',
          difficulty: 'Senior'
        },
        {
          q: 'When configuring ePAgP DAD alongside Fast Hello DAD on `C9500-48Y4C`, what port-channel limitation dictates whether ePAgP can be used on an IDF uplink?',
          a: 'ePAgP DAD piggybacks inside PAgP frames (`channel-group ... mode desirable`), so it works ONLY on Cisco switches running PAgP MECs—never on LACP (`mode active`) bundles or third-party switches. If your campus standard mandates LACP on all IDF uplinks, rely on two physically diverse direct Fast Hello DAD ports (`Twe1/0/47` + `Twe1/0/48`) instead.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Rehearse the Phased Legacy-to-C9500 SVL Bridge Cutover Sequence',
        objectives: [
          'Stage `Po99` temporary L2 bridge, SVL `Hu49-50`, and dual Fast Hello DAD `Twe47-48` cleanly.',
          'Execute an atomic SVI + STP Root swing followed by per-IDF MEC migration without looping.'
        ],
        steps: [
          'Build a CML/lab topology with Legacy Core (STP Root `4096`, active `Vlan10`/`20` SVIs), 2x Cat9kv SVL pair (`Vlan10`/`20` `shutdown`, STP `8192`), and 1x IDF switch connected via `Po99` transit.',
          'Verify continuous ping from a test host through Legacy Core across `Po99` while pre-peering OSPF on C9500.',
          'Execute Phase 3: `shutdown` Legacy Core SVIs -> set C9500 `spanning-tree vlan 10,20 priority 0` -> `no shutdown` C9500 SVIs -> confirm convergence within 1–3 pings.',
          'Migrate IDF uplinks onto C9500 `Po11`, verify `show etherchannel summary`, and decommission `Po99`.'
        ]
      },
      references: [
        {
          label: 'Catalyst 9500 High Availability Configuration Guide — Configuring StackWise Virtual',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_cisco_stackwise_virtual.html'
        },
        {
          label: 'Catalyst 9300 Layer 2 Configuration Guide — Configuring EtherChannels',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_etherchannels.html'
        },
        {
          label: 'Catalyst 9300 Layer 2 Configuration Guide — Configuring Spanning Tree Protocol',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_spanning_tree_protocol.html'
        },
        {
          label: 'Cisco 25GBASE SFP28 Transceiver Modules Data Sheet',
          url: 'https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/datasheet-c78-736282.html'
        }
      ]
    },
    3.5
  );

  // ---------------------------------------------------------------------------
  // 9. c9k-ops-lab-emulation-vs-hardware
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    CAT_LIFECYCLE,
    SUB_CAMPAIGN_CAPSTONE,
    {
      id: 'c9k-ops-lab-emulation-vs-hardware',
      title: 'Virtual Lab Fidelity — CML, EVE-NG & Proxmox vs Real Catalyst Hardware Reality',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief: 'Draw the exact engineering boundary between what Cisco Modeling Labs (CML), EVE-NG, and Proxmox virtual switches accurately prove versus hardware ASIC, StackWise, FPGA, PoE, and optical limits that only physical Catalyst 9000 switches validate.',
      tags: ['CML', 'EVE-NG', 'Proxmox', 'Cat9000v', 'IOL', 'UADP ASIC', 'Hardware Validation'],
      overview: 'Virtual network emulation on Cisco Modeling Labs (CML), EVE-NG, and Proxmox accelerates protocol design and automation testing across dozens of branches—yet blindly trusting virtual lab passes as hardware sign-off causes catastrophic surprises in production. While virtual IOS-XE nodes (`Cat9000v`, `Cat8000v`, `IOL`) execute authentic control-plane protocols, YANG/NETCONF APIs, and CLI workflows, their x86 software forwarding loops cannot replicate physical UADP 2.0/3.0 TCAM/SDM limits, StackWise physical ring splits, StackPower budgets, hardware xFSU/ISSU FPGA resets, or optical FEC/DOM microbursts.',
      keyConcepts: [
        {
          term: 'What CML / EVE-NG Accurately Models (Control Plane & APIs)',
          detail: 'IOL/IOSv/Cat8000v/Cat9000v faithfully test BGP/OSPF/IS-IS/EVPN route selection, RSTP/MSTP port role transitions, LACP negotiation, VRF-lite leaking, HSRP/VRRP timers, CoPP/ACL syntax, NETCONF/RESTCONF/gNMI YANG schemas, and Python/Ansible/pyATS validation scripts.'
        },
        {
          term: 'Cat9000v (`Cat9kv`) Emulation Fidelity & Proxmox Resource Envelope',
          detail: 'Cat9000v runs IOS-XE 17.x control-plane daemons (`packages.conf` Install mode, `l2vpn evpn`, StackWise/SVL logic depending on image variant) inside QEMU/KVM—consuming roughly 12–18 GB RAM and 4 vCPU per switch on Proxmox/CML—yet replaces UADP ASIC hardware tables with virtual x86 software forwarding.'
        },
        {
          term: 'Hardware-Only Realities: UADP TCAM, SDM & CoPP Punt Queues',
          detail: 'Virtual switches ignore physical UADP TCAM slice exhaustion (ACL + QoS + TrustSec SGACL + PBR scale) and never saturate hardware-to-CPU punt queues under real 25G/100G line-rate ARP storms or glean floods (`show platform software fed switch active punt cause summary`).'
        },
        {
          term: 'Hardware-Only Realities: StackWise Backplane, StackPower & PoE Rush',
          detail: 'Physical StackWise-480/1T ring topology errors (half-ring failures), StackPower wattage pooling across PSUs, and cold-boot IEEE 802.3bt Class 8 PoE power-budget brownouts only manifest on physical Catalyst 9200/9300 silicon.'
        },
        {
          term: 'Hardware-Only Realities: xFSU/ISSU FPGA Flashing & Optical PHY/DOM/FEC',
          detail: 'Real `activate xfsu` data-plane holdover, multi-minute SPI/FPGA microcode resets, RS-FEC corrected/uncorrected codewords, QSFP28 link-flap debounce, and shallow-buffer microburst drops cannot be validated in virtual bridges (`veth`/`Linux bridge`). Ring-0 physical burn-in hardware remains mandatory.'
        }
      ],
      architectureDetails: [
        'Hybrid Digital-Twin + Physical Burn-In Methodology: Combine lightweight `IOL`/`Cat8000v`/`FRR` nodes for 20-site routing scale tests alongside 2–4 `Cat9000v` instances on Proxmox/CML for exact IOS-XE 17.15 CLI/YANG/automation validation—then execute Ring-0 firmware, xFSU/ISSU, SFP28/QSFP28 optic, and PoE reboot stress testing on a dedicated physical 2x C9300 + 2x C9500 hardware bench.',
        'Virtual Lab Performance Boundaries: Running 10x `Cat9000v` nodes on an undersized Proxmox host (>85% CPU overcommit) introduces artificial virtual clock jitter that causes false BFD/OSPF/LACP flaps (`%BFD-6-BFD_SESS_DOWN`), misleading engineers into loosening production timers unnecessarily.',
        'Preconditions & Operational Risk Warning: Never treat a clean CML `Cat9kv` `show xfsu eligibility` or throughput test as proof that physical `C9300-48UXM` stacks will survive line-rate microbursts, TrustSec SGACL TCAM sizing, or third-party SFP28 FEC negotiation in production. Always verify `show platform hardware fed switch active fwd-asic resource tcam` on real hardware.',
        'Deterministic Rollback: Tag virtual lab topologies and Proxmox snapshots in Git alongside validated IOS-XE configs; if a Ring-0 physical burn-in test reveals an unexpected TCAM limit, FPGA reboot delay, or optic incompatibility unseen in CML, halt campaign progression cleanly at Ring 0 with zero production impact.'
      ],
      cliConfigs: [
        {
          title: 'Physical-Only UADP TCAM, Punt Policer, StackPower & Optical Diagnostics',
          platform: 'Cisco IOS-XE 17.15 (Physical Catalyst 9300 / 9500 vs CML Cat9kv)',
          code: `! === Commands producing authentic silicon data ONLY on physical Catalyst hardware ===
show platform hardware fed switch active fwd-asic resource tcam utilization
show platform software fed switch active punt cause summary
show platform software fed switch active cpu-interface
show switch stack-ports summary
show stack-power
show power inline detail
show interfaces TwentyFiveGigE1/0/1 transceiver detail
show interfaces TwentyFiveGigE1/0/1 fec`
        },
        {
          title: 'Proxmox / CML Hybrid Topology Resource Sizing & Automation Dry-Run Checks',
          platform: 'Cisco CML 2.x / Proxmox KVM / IOS-XE 17.15',
          code: `# === Proxmox / Bare-Metal CML Sizing Budget Baseline (Do NOT overcommit vCPU > 2:1) ===
# - IOL / IOL-L2 (WAN/Branch scale):   ~512 MB RAM, 1 vCPU per node
# - Catalyst 8000v (SD-WAN / BGP):     ~4 GB RAM, 2 vCPU per node
# - Catalyst 9000v UADP (CLI/YANG):   ~12-18 GB RAM, 4 vCPU per node
# - Dedicated Ring-0 Physical Bench:   2x C9300 + 2x C9500-48Y4C + 1x C9200L

! === Validated inside CML Cat9kv (Control plane, NETCONF/RESTCONF, CLI syntax) ===
show ip ospf neighbor
show bgp l2vpn evpn summary
show spanning-tree summary
show netconf-yang sessions
show telemetry ietf subscription all`
        }
      ],
      expected: 'Simulated evidence: CML `Cat9kv` validates OSPF/BGP convergence, LACP/STP port roles, and NETCONF YANG payloads cleanly, while physical Ring-0 C9300/C9500 burn-in checks expose real UADP TCAM percentages, `show stack-power` redundancy budgets, RS-FEC corrected codewords, and actual SPI/FPGA upgrade reload timings.',
      comparisonTable: {
        title: 'Virtual Lab (CML / EVE-NG) vs Physical Catalyst 9000 Validation Matrix',
        headers: ['Validation Domain', 'CML / EVE-NG (`IOL` / `Cat9kv`)', 'Physical Catalyst 9000 Hardware', 'Required Gate'],
        rows: [
          ['OSPF / BGP / EVPN / VRF Control Plane', 'High fidelity (authentic IOS-XE routing)', 'Identical production behavior', 'CML Digital Twin'],
          ['CLI Syntax, NETCONF/RESTCONF & Python Scripts', 'High fidelity (safe dry-run sandbox)', 'Identical production schema', 'CML + CI Pipeline'],
          ['UADP TCAM / SDM Scale & CPU Punt Queues', 'Not modeled (x86 software forwarding)', 'Authentic ASIC TCAM & FED punt drops', 'Physical Ring 0 only'],
          ['xFSU Holdover & FPGA / ROMMON Updates', 'Not representative of real ASIC/SPI resets', 'Authentic multi-minute SPI/FPGA timings', 'Physical Ring 0 only'],
          ['StackWise Ring, StackPower, PoE & Optical FEC', 'Absent (no physical SERDES / lasers / PSU)', 'Authentic optical DOM, FEC & PoE load', 'Physical Ring 0 only']
        ]
      },
      troubleshooting: [
        {
          symptom: 'BGP/BFD sessions and LACP links flap randomly inside a 12-node CML `Cat9kv` lab on Proxmox despite clean configuration',
          causes: [
            'Total `Cat9kv` RAM/vCPU demand exceeded physical host cores (`>2:1` vCPU overcommit or swap paging), starving QEMU packet threads and delaying sub-second BFD/LACP hellos.'
          ],
          resolution: [
            'Right-size the topology: keep heavy `Cat9kv` nodes (`12–18 GB` RAM / `4 vCPU` each) strictly for IOS-XE 17.x switching edge cases and replace core/WAN peers with lightweight `IOL` or `Cat8000v` nodes.',
            'Disable KSM swap overcommit on Proxmox and keep host CPU utilization below 70% before blaming protocol timers.'
          ]
        },
        {
          symptom: 'A campus TrustSec + QoS + ACL policy passes 100% in CML `Cat9kv` yet drops new host bindings in production on Catalyst 9300 (`%FED_TCAM` errors)',
          causes: [
            'CML `Cat9kv` software forwarding ignores physical UADP 2.0 TCAM bank exhaustion, whereas the real C9300 exceeded its configured `sdm prefer` security ACL/MAC/route limits.'
          ],
          resolution: [
            'Validate `show platform hardware fed switch active fwd-asic resource tcam utilization` and `show sdm prefer` on the physical Ring-0 C9300 bench under production-scale ACL/SGACL counts before deploying to sites.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Which exact risks can a CML `Cat9kv` digital twin reliably eliminate before a 2,000-switch upgrade, and which failures will still slip straight into production unless tested on physical Ring-0 hardware?',
          a: 'CML reliably catches syntax regressions, BGP/OSPF/EVPN policy breaks, RSTP/MSTP role inversions, VRF route-leaking bugs, and Python/NETCONF parser changes. However, it cannot catch UADP TCAM exhaustion, real FED CPU punt saturation, StackWise backplane/StackPower faults, real SPI/FPGA firmware reload delays, PoE surge brownouts, or optical RS-FEC/DOM incompatibilities—those require physical Ring-0 hardware.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can running aggressive 50ms BFD timers inside an overcommitted Proxmox/CML virtual lab create misleading troubleshooting conclusions?',
          a: 'Hypervisor CPU scheduling jitter across overcommitted vCPUs delays virtual NIC packet delivery by tens to hundreds of milliseconds, causing false BFD/LACP flaps unrelated to switch configuration. Conversely, loosening production BFD timers just to mask virtual hypervisor CPU contention degrades real hardware failover SLAs.',
          difficulty: 'Senior'
        },
        {
          q: 'How do you architect a cost-effective enterprise validation lab when a single `Cat9kv` node requires 12–18 GB RAM?',
          a: 'Build a hybrid lab: run lightweight `IOL`/`FRR`/`cEOS` nodes (~512 MB RAM) to simulate 20-site WAN/routing cores, deploy 2–4 `Cat9kv` nodes strictly where IOS-XE 17.15 Catalyst behavior or YANG APIs matter, and invest in a compact physical Ring-0 hardware rack (2x C9300 + 2x C9500 + 1x C9200L) for firmware, xFSU/ISSU, optics, and PoE burn-in.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does `show interfaces ... fec` and `show stack-power` tell an engineer more on physical hardware than virtual lab telemetry ever can?',
          a: 'Virtual bridges have zero optical SERDES lanes, zero laser launch attenuation, and zero physical PSU watt sharing. Only physical switches reveal rising RS-FEC corrected codewords on dirty 25G/100G fiber (predicting imminent link failure before CRC errors appear) and verify whether a StackPower ring survives losing one PSU under full PoE++ AP load.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Build a Hybrid CML + Physical Ring-0 Validation Checklist',
        objectives: [
          'Benchmark `IOL` vs `Cat9kv` resource footprints on Proxmox/CML.',
          'Define a two-stage sign-off table splitting CML control-plane checks from physical ASIC/optical checks.'
        ],
        steps: [
          'Provision a 6-node hybrid topology (2x `Cat9kv` distribution + 4x `IOL` access/WAN) in CML and verify OSPF/BGP/LACP convergence and Python collector execution.',
          'Monitor hypervisor CPU steal/ready latency during convergence to ensure zero artificial timer jitter.',
          'Run physical TCAM, FED punt, StackPower, PoE, and transceiver DOM/FEC commands on a physical lab Catalyst switch.',
          'Document an explicit production test matrix mapping every campaign check to either CML Digital Twin or Physical Ring 0.'
        ]
      },
      references: [
        {
          label: 'Cisco Modeling Labs (CML) Official Documentation',
          url: 'https://developer.cisco.com/docs/modeling-labs/'
        },
        {
          label: 'Catalyst 9300 System Management Configuration Guide — Configuring SDM Templates',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9300_cg/configuring_sdm_templates.html'
        },
        {
          label: 'Catalyst 9300 Interface & Hardware Configuration Guide — Troubleshooting Interface and Hardware Components',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/troubleshooting_for_interface_and_hardware_components.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 10. c9k-ops-python-fleet-audit
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    CAT_LIFECYCLE,
    SUB_CAMPAIGN_CAPSTONE,
    {
      id: 'c9k-ops-python-fleet-audit',
      title: 'Automated Pre-Flight & Post-Change Fleet Auditing with Python',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief: 'Build an offline-testable Python collector and readiness gate using bounded concurrency, structured CLI/RESTCONF parsing, SHA-256 normalized state hashing, and deterministic pre/post maintenance delta verification across 2,000 Catalyst switches.',
      tags: ['Python 3.12', 'Netmiko', 'RESTCONF', 'TextFSM', 'Genie', 'SHA-256', 'Fleet Audit', 'Pre-Flight Gate'],
      overview: 'Manually pasting `show` commands into 2,000 switches before and after maintenance guarantees human fatigue and missed failures—such as a single StackWise member with low flash or one missing LACP link after reboot. Production-grade Python fleet auditing separates read-only collection (via bounded Netmiko/NAPALM/TextFSM/Genie or IOS-XE RESTCONF) from deterministic policy evaluation and SHA-256 normalized baseline diffing, automatically blocking unsafe switches at pre-flight and failing post-change soak gates on any L2/L3/PoE regression.',
      keyConcepts: [
        {
          term: 'Bounded SSH/RESTCONF Concurrency & AAA Protection',
          detail: 'Launching 500 concurrent SSH threads across 50 sites locks out automation service accounts in ISE/AD and exhausts switch VTY lines (`line vty 0 15`). Cap workers via `ThreadPoolExecutor` / `asyncio.Semaphore` (e.g., `max_workers=20`), pull credentials strictly from environment variables/Vault (`os.environ`), and close sessions deterministically.'
        },
        {
          term: 'Structured Parsing (TextFSM / Genie / RESTCONF YANG) Over Fragile Regex',
          detail: 'IOS-XE CLI spacing shifts slightly across releases (`17.9` vs `17.15`). Parse `show version`, `show install summary`, `show switch`, `show etherchannel summary`, `show interfaces transceiver`, and `show power inline` via `ntc-templates`/TextFSM, `pyATS Genie`, or structured JSON over RESTCONF (`/restconf/data/Cisco-IOS-XE-install-oper:install-oper-data`).'
        },
        {
          term: 'Deterministic Pre-Flight Gate Rules (`GO` vs `NO-GO`)',
          detail: 'Score every switch cleanly before maintenance: `install_mode == "INSTALL"`, every stack member `free_flash_mb >= 1600`, all stack members `state == "Ready"`, `boot_var == "flash:packages.conf"` (`manual_boot == False`), `unsaved_config_diff == False`, `psu_faults == 0`, and zero DOM optical low-alarm links.'
        },
        {
          term: 'Normalized State SHA-256 Digest vs Raw Text Diffing',
          detail: 'Raw `show` output diffing triggers endless false failures on uptimes, packet counters, and log timestamps. Extract canonical structural fields (OSPF/BGP peer states, EtherChannel `(P)` member sets, STP root IDs, interface oper statuses, PoE port allocations), sort deterministically, and hash via `hashlib.sha256` alongside explicit human-readable delta lists.'
        },
        {
          term: 'Zero-Silent-Failure Collector Contract',
          detail: 'Never treat a `failed=0` loop where 3 switches timed out or skipped parsing as a green fleet pass! Emit explicit counts (`total_target`, `collected`, `unreachable`, `go`, `no_go`) and fail CI/CD or MOP sign-off if `collected < total_target` or any post-change delta key (`missing_peers`, `dropped_po_members`, `poe_drop_ports`) is non-empty.'
        }
      ],
      architectureDetails: [
        'Offline-Testable Separation of Collection & Logic: Keep the Python readiness evaluator and baseline comparator (`evaluate_preflight`, `compare_pre_post`) as pure functions operating on parsed JSON dictionaries—enabling 100% deterministic unit testing in CI without touching live switches, while thin Netmiko or RESTCONF transport adapters handle device I/O.',
        'API & Transport Limits: On older Catalyst 9200/9300 firmware or tight TACACS+ command authorization policies, SSH/Netmiko read-only commands (`show ...`) require zero YANG config changes (`restconf` daemon enabled). Where `restconf` is standardized via Golden Config, HTTPS GET queries on `/restconf/data/Cisco-IOS-XE-native:native` and operational YANG models eliminate screen-scraping fragility.',
        'Preconditions & Operational Risk Warning: Never store static service-account passwords inside Git repositories or script files (`os.environ["NET_USER"]` / Vault token injection only). Enforce explicit read-only TACACS+ RBAC privilege boundaries on the audit account so a collector bug can never enter `configure terminal`, and limit per-device command timeouts (`read_timeout=30`) so stalled VTY sessions never hang an entire night wave.',
        'Deterministic Rollback: Fleet audit scripts are strictly read-only (`show` / HTTP `GET`) and introduce zero configuration state changes onto switches. If an automated post-change delta gate flags `NO-GO` (`missing_bgp_peers` or `dropped_lacp_members`), immediately halt downstream site automation and trigger the manual or staged `install abort` rollback defined in the MOP.'
      ],
      cliConfigs: [
        {
          title: 'Offline-Testable Python Pre-Flight Gate & Post-Change SHA-256 Delta Validator',
          platform: 'Python 3.12+ / IOS-XE 17.15 Fleet Auditing',
          code: `import hashlib
import json
from typing import Any

MIN_FLASH_MB = 1600

def state_digest(snapshot: dict[str, Any]) -> str:
    """Compute deterministic SHA-256 digest of normalized L2/L3/PoE state."""
    canonical = {
        "stp_roots": sorted(snapshot.get("stp_roots", [])),
        "etherchannels": {k: sorted(v) for k, v in sorted(snapshot.get("etherchannels", {}).items())},
        "routing_peers": sorted(snapshot.get("routing_peers", [])),
        "up_interfaces": sorted(snapshot.get("up_interfaces", [])),
        "poe_active_ports": sorted(snapshot.get("poe_active_ports", [])),
    }
    encoded = json.dumps(canonical, sort_keys=True, separators=(",", ":")).encode("utf-8")
    return hashlib.sha256(encoded).hexdigest()

def evaluate_preflight(dev: dict[str, Any]) -> list[str]:
    """Return list of NO-GO blockers for a Catalyst 9000 switch before upgrade."""
    blockers = []
    if dev.get("install_mode") != "INSTALL":
        blockers.append("NOT_INSTALL_MODE")
    if dev.get("boot_var") != "flash:packages.conf" or dev.get("manual_boot", True):
        blockers.append("INVALID_BOOT_VARIABLE")
    if dev.get("unsaved_config_diff", True):
        blockers.append("UNSAVED_CONFIG_DRIFT")
    if int(dev.get("psu_faults", 0)) > 0:
        blockers.append("DEGRADED_PSU")
    for m_id, m_state in dev.get("stack_members", {}).items():
        if m_state.get("status") != "Ready":
            blockers.append(f"MEMBER_{m_id}_NOT_READY")
        if int(m_state.get("free_flash_mb", 0)) < MIN_FLASH_MB:
            blockers.append(f"MEMBER_{m_id}_LOW_FLASH")
    for port, rx_dbm in dev.get("optic_rx_dbm", {}).items():
        if float(rx_dbm) < -18.0:
            blockers.append(f"LOW_OPTIC_RX_{port}")
    return blockers

def compare_pre_post(pre: dict[str, Any], post: dict[str, Any]) -> dict[str, Any]:
    """Return explicit structural deltas and hash comparison."""
    missing_peers = sorted(set(pre.get("routing_peers", [])) - set(post.get("routing_peers", [])))
    missing_up = sorted(set(pre.get("up_interfaces", [])) - set(post.get("up_interfaces", [])))
    missing_poe = sorted(set(pre.get("poe_active_ports", [])) - set(post.get("poe_active_ports", [])))
    return {
        "pre_sha256": state_digest(pre),
        "post_sha256": state_digest(post),
        "hash_match": state_digest(pre) == state_digest(post),
        "missing_peers": missing_peers,
        "missing_up_interfaces": missing_up,
        "missing_poe_ports": missing_poe,
        "gate_pass": not (missing_peers or missing_up or missing_poe),
    }`
        },
        {
          title: 'Bounded Netmiko + TextFSM / RESTCONF Read-Only Fleet Collector Pattern',
          platform: 'Python 3.12+ / Netmiko 4.x / RESTCONF IOS-XE 17.15',
          code: `import os
from concurrent.futures import ThreadPoolExecutor, as_completed
from netmiko import ConnectHandler

PREFLIGHT_CMDS = [
    "show version",
    "show install summary",
    "show switch",
    "show boot",
    "show etherchannel summary",
    "show interfaces transceiver",
    "show power inline",
]

def collect_switch_state(host: str) -> dict:
    device = {
        "device_type": "cisco_xe",
        "host": host,
        "username": os.environ["IOSXE_AUDIT_USER"],
        "password": os.environ["IOSXE_AUDIT_PASS"],
        "read_timeout_override": 30,
    }
    with ConnectHandler(**device) as conn:
        parsed = {cmd: conn.send_command(cmd, use_textfsm=True) for cmd in PREFLIGHT_CMDS}
        diff = conn.send_command("show archive config differences nvram:startup-config system:running-config")
        parsed["unsaved_diff"] = "!No changes" not in diff
    return {"host": host, "status": "ok", "data": parsed}

def run_fleet_audit(hosts: list[str], max_workers: int = 20) -> list[dict]:
    results = []
    with ThreadPoolExecutor(max_workers=max_workers) as pool:
        futures = {pool.submit(collect_switch_state, h): h for h in hosts}
        for fut in as_completed(futures):
            host = futures[fut]
            try:
                results.append(fut.result())
            except Exception as exc:
                results.append({"host": host, "status": "error", "error": str(exc)})
    return results`
        }
      ],
      expected: 'Simulated evidence: `evaluate_preflight()` flags `["MEMBER_3_LOW_FLASH", "UNSAVED_CONFIG_DRIFT"]` accurately on non-compliant JSON fixtures; `compare_pre_post()` computes identical `pre_sha256` and `post_sha256` (`gate_pass: True`) when post-upgrade peers/interfaces/PoE match baseline, and isolates `missing_peers: ["10.255.1.1"]` (`gate_pass: False`) immediately upon regression.',
      comparisonTable: {
        title: 'IOS-XE Fleet Auditing Transport & Parsing Trade-Offs',
        headers: ['Approach', 'Reliability Across Releases', 'Switch Prerequisites', 'Best Fleet Role'],
        rows: [
          ['Netmiko + TextFSM (`ntc-templates`)', 'High (broad community templates)', 'SSHv2 only (works on brownfield fleets)', 'Mixed 16.x/17.x pre-flight & legacy audits'],
          ['pyATS / Genie Parsers', 'Very High (Cisco native parsers)', 'SSHv2 + Python Linux runner', 'Deep pre/post structural diffs & CI gates'],
          ['RESTCONF / YANG (`Cisco-IOS-XE-*-oper`)', 'Highest (strict typed JSON schema)', 'Requires `restconf` + HTTPS enabled', 'Modernized 17.15 fleets & telemetry portals'],
          ['Raw Regex Scraping on CLI', 'Brittle (breaks across minor releases)', 'SSHv2 only', 'Avoid for production 2,000-switch gating']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Python pre-flight audit script passes cleanly in a 5-switch lab, then hangs or triggers `Authentication failed` lockouts when run against 300 production switches',
          causes: [
            'Unbounded async or thread concurrency (`300+` simultaneous SSH sessions) exceeded ISE/Active Directory RADIUS/TACACS+ rate limits and triggered service account brute-force lockout.'
          ],
          resolution: [
            'Bound workers strictly with `ThreadPoolExecutor(max_workers=15..25)` and implement exponential backoff if transient AAA errors occur.',
            'Never embed static passwords; validate service account concurrency policy with the Identity/ISE team before running fleet waves.'
          ]
        },
        {
          symptom: 'Automated post-change diff gate rejects 100% of upgraded switches even though every routing peer, EtherChannel, and user VLAN recovered cleanly',
          causes: [
            'The audit script hashed raw CLI output (`show version`, `show interfaces`), causing harmless dynamic fields (new uptime, IOS-XE build string, packet byte counters) to break equality checks.'
          ],
          resolution: [
            'Hash strictly normalized structural dictionaries (`state_digest()` containing sorted peer IPs, bundled `Po` members, STP root IDs, and operational port states) rather than raw text output.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why is hashing normalized JSON operational fields with SHA-256 vastly superior to diffing raw `show` text during automated upgrade post-checks?',
          a: 'Raw CLI outputs always change after a reboot—system uptimes reset, interface byte counters shift, and `show version` prints the new target release string. Computing a SHA-256 digest over a sorted, normalized dictionary of structural invariants (neighbor IDs, LACP member sets, STP roots, PoE port states) eliminates false alarms while immediately catching any missing link or peer.',
          difficulty: 'Principal'
        },
        {
          q: 'When running a 2,000-switch Python collector over SSH, why is an explicit `status: "error"` tally mandatory instead of just reporting "zero pre-flight blockers found"?',
          a: 'If 40 switches failed SSH connection or timed out inside a `try/except` block that returned empty blocker lists, a naive script would mark those 40 unreachable devices ready for upgrade. Always assert `collected == total_target` and treat unreachable or unparsed devices as automatic `NO-GO` blockers.',
          difficulty: 'Senior'
        },
        {
          q: 'What makes TextFSM / Genie or RESTCONF YANG models preferable to custom Python regexes across heterogeneous Catalyst 9200/9300/9500 fleets?',
          a: 'Minor IOS-XE output formatting differs across C9200L, C9300 stacks, C9500 SVL, and 16.12 vs 17.15 releases (such as extra header columns or wrapped interface names). Maintained TextFSM/Genie parsers and typed RESTCONF YANG JSON schemas isolate scripts from whitespace changes and reduce silent parsing errors.',
          difficulty: 'Senior'
        },
        {
          q: 'Why should fleet auditing scripts enforce strict read-only TACACS+ permissions and inject credentials via environment variables or Vault rather than sharing an admin enable credential?',
          a: 'An audit script running across 2,000 production switches represents a high-value credential target and blast-radius multiplier. Read-only TACACS+ command authorization prevents any parsing bug or accidental paste from altering device configuration, while Vault/env-var credential injection keeps secrets completely out of Git history.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Run Offline Pre-Flight & SHA-256 Post-Change Validation in Python',
        objectives: [
          'Execute `evaluate_preflight()` and `compare_pre_post()` locally against synthetic JSON switch snapshots.',
          'Prove the gate catches member-3 low flash, unsaved config drift, and post-reboot LACP/OSPF regressions.'
        ],
        steps: [
          'Save the `evaluate_preflight` and `compare_pre_post` module locally and create JSON fixtures for a healthy C9300 stack and a degraded C9300 stack (low `flash-3:`, `MANUAL_BOOT=true`, unsaved diff).',
          'Run `python3` unit assertions confirming healthy switches pass with zero blockers and degraded fixtures return exact blocker codes (`MEMBER_3_LOW_FLASH`, `INVALID_BOOT_VARIABLE`).',
          'Compare a pre-upgrade baseline JSON against two post-upgrade snapshots: one identical structure (`hash_match: True`) and one missing `10.255.1.1` OSPF peer (`gate_pass: False`).',
          'Inspect the generated JSON report and extend `evaluate_preflight()` to enforce a custom campus PoE headroom threshold.'
        ]
      },
      references: [
        {
          label: 'Catalyst 9300 System Management Configuration Guide — Working with the Flash File System',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9300_cg/working_with_the_flash_file_system.html'
        },
        {
          label: 'Catalyst 9300 Interface & Hardware Configuration Guide — Checking Port Status and Connectivity',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/checking_port_status_and_connectivity.html'
        },
        {
          label: 'Catalyst 9300 Interface & Hardware Configuration Guide — Configuring PoE',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/configuring_poe.html'
        },
        {
          label: 'Cisco Modeling Labs (CML) Official Documentation',
          url: 'https://developer.cisco.com/docs/modeling-labs/'
        }
      ]
    },
    3
  );
})();
