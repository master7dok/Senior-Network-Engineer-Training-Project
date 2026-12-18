/**
 * Batch 3 Deep Enterprise Curriculum — Extreme Networks Mastery (+20 Topics: 25 -> 45)
 * Cleanly separates Switch Engine (EXOS heritage), Fabric Engine (VOSS heritage),
 * ExtremeCloud IQ / Site Engine / ExtremeControl, and Cross-Vendor Campus Comparisons.
 * Preserves 100% offline file:// compatibility (<script defer> sequential loading).
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const extreme = vendors.find(v => v.id === 'extreme');
  if (!extreme) return;

  const ensureCategory = (vendor, catDef) => {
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

  const addTopic = (catDef, subDef, topic, hours = 2.5) => {
    const sub = ensureSubcategory(extreme, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some(t => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof extreme.estimatedHours === 'number') {
        extreme.estimatedHours += hours;
      }
    }
  };

  // Shared Category / Subcategory Definitions
  const CAT_EXOS = { id: 'extreme-switch-engine' };
  const SUB_EXOS_VLANS = { id: 'exos-modular-vlans-mlag-eaps' };
  const SUB_EXOS_SYSTEM = {
    id: 'exos-system-stacking-recovery',
    name: 'Switch Engine Lifecycle, Stacking, Routing & Recovery',
    summary: 'Primary/secondary partitions, XMOD/XOSS upgrades, SummitStack/Universal Stacking, OSPF/BGP, .pol ACLs, Failsafe recovery, and ELRP loop diagnostics.'
  };

  const CAT_VOSS = { id: 'extreme-fabric-engine-spb' };
  const SUB_VOSS_ISIS = { id: 'spb-isis-control-plane' };
  const SUB_VOSS_VSN = { id: 'spb-isid-vsn-vs-vxlan' };
  const SUB_VOSS_OPS = {
    id: 'spb-redundancy-multicast-extend',
    name: 'SMLT/vIST, SPBM Multicast, Fabric Attach/Extend & Day-2 Ops',
    summary: 'Virtual IST multi-chassis resilience, zero-PIM SPBM multicast, Fabric Attach/Extend over WAN, campus-to-fabric migrations, and deep SPB troubleshooting.'
  };

  const CAT_XIQ = { id: 'extreme-xiq-ztna-ops' };
  const SUB_XIQ = { id: 'xiq-copilot-nac-ztna' };

  const CAT_COMPARE = {
    id: 'extreme-cross-vendor-campus',
    name: 'Cross-Vendor Campus Architecture & Trade-Offs',
    icon: '⚖️',
    summary: 'Principal-level comparison of Extreme Fabric Connect (SPB), Cisco SD-Access, HPE Aruba CX Dynamic Segmentation, EVPN-VXLAN, blast radius, and 5-year TCO.'
  };
  const SUB_COMPARE = {
    id: 'campus-fabric-architecture-comparison',
    name: 'SD-Access vs. Fabric Connect vs. Aruba CX & EVPN-VXLAN',
    summary: 'Compare control planes, encapsulation overhead, failure domains, brownfield migration complexity, licensing models, and operational staffing load.'
  };

  // ===========================================================================
  // 1. extreme-exos-config-mgmt-upgrades
  // ===========================================================================
  addTopic(
    CAT_EXOS,
    SUB_EXOS_SYSTEM,
    {
      id: 'extreme-exos-config-mgmt-upgrades',
      title: 'Switch Engine (EXOS) Configuration Partitions, Dual Images, XMOD Packages & Safe Upgrades',
      level: 'Senior',
      studyTime: '2h',
      reviewDate: '2026-12-17',
      designBrief: 'Manage Switch Engine primary/secondary image partitions, named .cfg/.xsf files, XMOD feature modules, and stack-wide hitless/staged upgrades with deterministic rollback.',
      tags: ['Switch-Engine', 'EXOS', 'Primary-Secondary', 'XMOD', 'XOSS', 'Upgrades', 'Rollback'],
      overview: 'Extreme **Switch Engine** (formerly EXOS) separates volatile running memory from flash-stored configuration files (`.cfg` XML/ASCII or `.xsf` batch scripts) and maintains **dual bootable software partitions (`primary` and `secondary`)**. Unlike monolithic single-image platforms, Switch Engine modularly packages optional capabilities (such as SSH crypto extensions, OpenFlow, or legacy OVSDB/third-party agents) as `.xmod` files bound to an exact base `.xos` release. Mastering partition selection, config synchronization across stacks, and pre-upgrade flash checks prevents unexpected post-reboot reversion to stale configurations.',
      keyConcepts: [
        {
          term: 'Dual Image Partitions (`primary` vs `secondary`)',
          detail: 'Every Switch Engine switch stores two independent OS images in flash. `show switch` displays both `Image Booted` (currently running) and `Image Selected` (partition queued for the next reboot). Always stage new firmware into the **inactive** partition so the prior verified OS remains intact on the alternate partition for one-command rollback.'
        },
        {
          term: 'Configuration Files (`primary.cfg`, `secondary.cfg`, Custom `.cfg`)',
          detail: 'Running `save configuration` writes to the currently selected startup config (`Config Selected` in `show switch`), whereas `save configuration primary|secondary` or `save configuration <name>.cfg` targets an explicit file. Remember that `primary` image and `primary.cfg` are independent pointers—you can boot `secondary` image with `primary.cfg`, or accidentally point `Config Selected` at a stale backup file!'
        },
        {
          term: 'XMOD Feature Modules & Version Coupling',
          detail: 'Modular `.xmod` packages (like `summitX-32.7.1.xmod` or SSH/diagnostics plugins) must match the exact base `.xos` version and build installed in the target partition. Installing an `.xos` upgrade into `secondary` does not automatically migrate `.xmod` modules—you must install matching `.xmod` packages into `secondary` before rebooting.'
        },
        {
          term: '`.cfg` Startup Config vs `.xsf` Script Execution',
          detail: 'A `.cfg` file is the structured configuration loaded at boot (`use configuration <file>`), while an `.xsf` file is a plain ASCII CLI script executed sequentially via `load script <file>.xsf` (useful for repeatable Day-0 provisioning, policy templates, or bulk port changes).'
        },
        {
          term: 'SummitStack / Universal Stacking Image Synchronization',
          detail: 'On stacked Switch Engine nodes (`5320`/`5420`/`5520`), downloading an image on the Primary node distributes it automatically to backup and standby members (`download image ...` across all stack nodes), and `reboot stack-topology` or node-by-node reboot sequences require verifying every slot shows identical `Image Selected` and `Config Selected` in `show switch` and `show stacking`.'
        }
      ],
      architectureDetails: [
        'Dual-Partition Upgrade Discipline: Never run `download image ... primary` while currently booted from `primary`. If power drops mid-write or the new release triggers a compatibility defect, you overwrite your known-good recovery partition. Always install into the **idle** partition (`secondary` if running `primary`), verify `show version images` and `check configuration`, and run `use image secondary` before rebooting.',
        'Configuration Schema Compatibility Check: When jumping multiple major Switch Engine trains (e.g., 31.7 -> 32.7 -> 33.1), deprecated CLI commands or default password complexity / cipher rules can cause config parsing warnings on first boot. Run `check configuration` after staging or review `show log messages` immediately post-boot for `CfgMgr` parse errors.',
        'Preconditions & Operational Risk Warning: Before starting any Switch Engine upgrade, confirm >= 35% free flash/memory (`ls`, `show memory`), verify NTP/clock sync, export an off-box `.cfg` backup (`tftp`/`scp` or XIQ backup), verify MLAG/STP/EAPS peer redundancy (`show mlag peer`, `show eaps`), and confirm out-of-band serial console or `VR-Mgmt` reachability. Skipping `save configuration` before a reboot silently discards all post-last-save VLAN, ACL, or routing edits.',
        'Deterministic Rollback Procedure: If post-upgrade verification fails (missing BGP peers, MLAG sync fault, or parsing errors in `show log`), execute `use image primary` (reverting to the untouched original partition), confirm `Config Selected` points to the pre-change `.cfg` (`use configuration pre-upgrade.cfg`), and `reboot`—restoring full pre-upgrade software and configuration state in a single reload cycle.'
      ],
      cliConfigs: [
        {
          title: 'Pre-Upgrade Audit, Off-Box Backup & Dual-Partition Staged Upgrade',
          platform: 'Extreme Switch Engine 32.7 / 33.x',
          code: `# 1. Inspect booted vs selected partitions, config pointers & free space
show switch
show version images
show memory
ls

# 2. Save current baseline to named rollback snapshot & export via SCP/TFTP
save configuration pre-upg-32-7.cfg
tftp put 10.10.50.25 vr VR-Mgmt pre-upg-32-7.cfg
save configuration primary

# 3. Stage new image & matching XMOD into INACTIVE partition (assume currently on primary)
download image 10.10.50.25 summitX-32.7.1.9-patch1-5.xos vr VR-Mgmt secondary
download image 10.10.50.25 summitX-32.7.1.9-patch1-5-esvt.xmod vr VR-Mgmt secondary

# 4. Select secondary partition for next boot & check config compatibility
use image secondary
check configuration
show switch`
        },
        {
          title: 'Post-Reboot Validation & Partition Sync (Or Deterministic Rollback)',
          platform: 'Extreme Switch Engine 32.7 / 33.x (Read-Only + Rollback Reference)',
          code: `# Verify active image, modular processes & stack/MLAG parity
show switch
show version images
show process
show mlag peer
show stacking
show log messages severity warning-data

# ONLY after post-change soak window passes, synchronize primary partition:
# download image 10.10.50.25 summitX-32.7.1.9-patch1-5.xos vr VR-Mgmt primary
# save configuration

# === DETERMINISTIC ROLLBACK IF UPGRADE FAILS ===
# use image primary
# use configuration pre-upg-32-7.cfg
# reboot`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show switch` displays `Image Booted: secondary (32.7.1.9)` matching `Image Selected: secondary`, `Config Booted: pre-upg-32-7.cfg` (zero `CfgMgr` parse errors in `show log`), and `show version images` confirms matching `.xos` and `.xmod` versions installed cleanly in `secondary` while `primary` retains the untouched previous baseline.',
      comparisonTable: {
        title: 'Switch Engine Storage & Artifact Semantics',
        headers: ['Artifact / Pointer', 'Purpose', 'Survives Reboot?', 'Common Operational Trap'],
        rows: [
          ['Running Memory Config', 'Live operational state of `epm` processes', 'No (lost unless saved)', 'Engineers edit VLANs/ACLs without running `save configuration`'],
          ['`primary.cfg` / `secondary.cfg`', 'Flash-resident startup configuration files', 'Yes (if selected)', 'Booting `secondary` image while `Config Selected` points to an outdated file'],
          ['Named `.cfg` Snapshot', 'Full switch config snapshot (e.g., `pre-upg.cfg`)', 'Yes (on flash)', 'Forgetting `use configuration <file>` only queues it for *next* reboot'],
          ['`.xsf` Batch Script', 'Sequential CLI command macro (`load script`)', 'N/A (source file)', 'Partial failures keep applying subsequent lines unless reviewed']
        ]
      },
      troubleshooting: [
        {
          symptom: 'After a planned power maintenance or upgrade reboot, a Switch Engine switch comes back online missing the past 3 months of VLAN and NetLogin changes',
          causes: [
            'Changes were made in running memory without executing `save configuration`, OR an operator saved to a named file (`save configuration backup.cfg`) without updating `Config Selected` (`primary.cfg`).',
            '`Image Selected` pointed to the alternate partition whose config file pointer was older.'
          ],
          resolution: [
            'Inspect `ls` and `show switch` immediately to see all `.cfg` files on flash and compare `Config Booted` vs `Config Selected`.',
            'If a newer `.cfg` snapshot exists on flash (`ls`), inspect it (`view <file>.cfg`), point startup to it via `use configuration <newer>.cfg`, and reboot during an approved recovery window.'
          ]
        },
        {
          symptom: 'Switch boots new Switch Engine 33.x image, but SSH management or `.xmod` diagnostics fail to load',
          causes: [
            'Base `.xos` image was upgraded in `secondary`, while the matching version `.xmod` package was omitted or mismatched.',
            'Unsupported legacy SSH ciphers (`ssh-rsa`) rejected by stricter 33.x defaults.'
          ],
          resolution: [
            'Run `show version images` and `show process` to detect unloaded `.xmod` modules.',
            'Download and install the exact build-matched `.xmod` into the active partition and reboot, or roll back to the alternate partition if console access is required.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can `show switch` show a healthy running configuration right now yet still guarantee an outage after a scheduled power reboot?',
          a: 'Switch Engine tracks `Config Booted` and `Config Selected` independently from live memory. If an engineer modified VLANs or management IPs without running `save configuration`, or saved to a secondary filename while `Config Selected` still points to an older `.cfg` (or queued `Image Selected` to an un-synced partition), the switch operates normally until the next power cycle loads the stale startup file.',
          difficulty: 'Senior'
        },
        {
          q: 'Walk through your exact Switch Engine dual-partition upgrade and rollback strategy for a pair of MLAG distribution switches.',
          a: '1) Save a named pre-upgrade snapshot (`save configuration pre-chg.cfg`) and export it off-box; 2) Verify `show mlag peer` and `show sharing` confirm full redundancy; 3) Stage the new `.xos` and matching `.xmod` into the **inactive** partition (`secondary` if booted on `primary`); 4) Run `check configuration`, set `use image secondary`, and reboot Peer B first; 5) Validate MLAG Checkpoint `Up`, LACP forwarding, and zero `CfgMgr` errors before upgrading Peer A. If validation fails on Peer B, run `use image primary` and `use configuration pre-chg.cfg` + `reboot` for a 1-step deterministic rollback.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Dual-Partition Audit, Named Snapshot Creation & Rollback Verification',
        objectives: [
          'Inspect `Image Booted`, `Image Selected`, `Config Booted`, and `Config Selected` via `show switch` and `show version images`.',
          'Stage a test `.cfg` snapshot and verify deterministic partition selection prior to maintenance.'
        ],
        steps: [
          'Run `show switch`, `show version images`, and `ls` on a lab Switch Engine node and record active partitions.',
          'Create a named snapshot `save configuration lab-baseline.cfg` and export it via `tftp`/`scp` from `VR-Mgmt`.',
          'Simulate staging an upgrade image into the idle partition (`secondary`), run `check configuration`, and document the exact 3-command rollback sequence (`use image primary`, `use configuration lab-baseline.cfg`, `reboot`).'
        ]
      },
      references: [
        { label: 'Extreme Switch Engine 32.7.1 User Guide — Software Upgrades & Configuration Management', url: 'https://www.extremenetworks.com/support/documentation/switch-engine-32-7-1' },
        { label: 'Extreme Switch Engine Command Reference — `show switch` & `download image`', url: 'https://www.extremenetworks.com/support/documentation/switch-engine' }
      ]
    }
  );

  // ===========================================================================
  // 2. extreme-exos-vlans-mlag-lacp
  // ===========================================================================
  addTopic(
    CAT_EXOS,
    SUB_EXOS_VLANS,
    {
      id: 'extreme-exos-vlans-mlag-lacp',
      title: 'Switch Engine VLAN Object Model, Default Untagged Cleanup, LACP Sharing & MLAG Peer-Check',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Master EXOS VLAN-owns-ports semantics, Default VLAN untagged hygiene, master-port LACP load sharing, shared MLAG LACP System-ID, and out-of-band alternate-IP split-brain detection.',
      tags: ['Switch-Engine', 'EXOS', 'VLAN', 'Default-VLAN', 'LACP', 'Sharing', 'MLAG', 'ISC'],
      overview: 'Engineers transitioning from Cisco IOS or Aruba AOS-CX frequently trip over two fundamental Switch Engine (EXOS) mechanics: first, **VLAN objects own ports** (rather than interfaces declaring `switchport access/trunk`), and every port starts as an **untagged member of VLAN `Default` (VID 1)**; second, link aggregation (`enable sharing`) binds a **master logical port** that replaces individual member ports in all subsequent VLAN, STP, and MLAG commands. Understanding how these mechanics interact with Switch Engine MLAG (`ISC` + `alternate-ipaddress` + `lacp-mac`) prevents silent blackholes, VLAN 1 leakage, and dual-primary MLAG splits.',
      keyConcepts: [
        {
          term: 'VLAN `Default` Untagged Removal Hygiene',
          detail: 'Out of the box, all Switch Engine ports belong untagged to `Default` (VLAN 1). Because an 802.1Q port can belong untagged to only **one** VLAN, explicitly execute `configure vlan Default delete ports <list>` before assigning untagged access VLANs or tagged uplinks—preventing accidental untagged VLAN 1 bridging across trunks and satisfying CIS hardening.'
        },
        {
          term: 'Load Sharing (`enable sharing`) & Master Port Anchoring',
          detail: 'EXOS creates LAGs via `enable sharing <master-port> grouping <port-list> algorithm address-based L3_L4 lacp`. Once grouped, `<master-port>` represents the entire LAG: you add `<master-port>` (never slave ports) to VLANs (`configure vlan CORP add ports 1 tagged`) and bind `<master-port>` into MLAG (`enable mlag port 1 peer PEER2 id 10`).'
        },
        {
          term: 'ISC (Inter-Switch Connection) & Checkpoint Protocol',
          detail: 'The two MLAG peers exchange MAC/FDB state, IGMP snooping tables, and ARP/ND updates over a dedicated LACP LAG carrying a point-to-point ISC VLAN IP (`configure mlag peer <name> ipaddress <ip> vr VR-Default`). Never filter or STP-block the ISC VLAN, and size ISC bandwidth for orphan traffic and single-chassis uplink failover.'
        },
        {
          term: 'Out-of-Band `alternate-ipaddress` & `lacp-mac` Synchronization',
          detail: 'Configuring `configure mlag peer <name> alternate-ipaddress <mgmt-ip> vr VR-Mgmt` lets both switches distinguish an ISC fiber cut from a dead peer—preventing dual-primary split-brain. Setting an identical `lacp-mac` (e.g., `configure mlag peer <name> lacp-mac auto` or explicit shared virtual MAC) ensures downstream switches see one unified LACP Partner System ID across both chassis.'
        }
      ],
      architectureDetails: [
        'LACP Hashing & Flow Skew: Use `algorithm address-based L3_L4` (or `custom` with IP + L4 TCP/UDP port hashing) on Switch Engine trunks and MLAGs; the legacy default `L2` (Src/Dst MAC) sends all routed gateway flows between a firewall/core and access switch down a single physical member link.',
        'MLAG Reload-Delay & Convergence Protection: When an MLAG peer reboots, its physical links can come up before ISC checkpoint state finishes syncing or before routing/ARP populates. Enable `configure mlag peer <name> reload-delay <seconds>` (or `configure mlag convergence-control fast`) and monitor `show mlag peer` (`Checkpoint Status: Up`) so returning peers do not blackhole transit flows.',
        'Preconditions & Operational Risk Warning: Before modifying an active MLAG ISC or `lacp-mac`, verify identical software versions, matching VLAN tags on both peers, and non-overlapping `mlag port id` integers. Changing `lacp-mac` or deleting `sharing` on a live dual-homed uplink immediately resets LACP negotiation and drops traffic on that LAG.',
        'Deterministic Rollback Procedure: Save a baseline snapshot (`save configuration pre-mlag-edit.cfg`) before editing sharing or MLAG parameters. If a newly added MLAG port stays `Down` or triggers an LACP Partner mismatch, execute `disable mlag port <master-port>` and revert the port VLAN/sharing config on the isolated peer (`unconfigure vlan ...` / `disable sharing <master-port>`), restoring single-leg forwarding on the surviving MLAG peer.'
      ],
      cliConfigs: [
        {
          title: 'Clean Default Removal, L3_L4 LACP Sharing & Resilient MLAG Configuration',
          platform: 'Extreme Switch Engine 32.7 / 33.x (Peer A Example)',
          code: `# 1. Remove Default VLAN untagged membership on access & trunk ports
configure vlan Default delete ports 1-24,49-50

# 2. Create User & ISC VLANs
create vlan CORP_USERS tag 110
create vlan ISC_SYNC tag 4090
configure vlan ISC_SYNC ipaddress 10.255.250.1/30

# 3. Configure 2x 25G LACP ISC Trunk (Master Port 49)
enable sharing 49 grouping 49-50 algorithm address-based L3_L4 lacp
configure vlan ISC_SYNC add ports 49 tagged
configure vlan CORP_USERS add ports 49 tagged

# 4. Configure MLAG Peer with Shared LACP MAC & Out-of-Band Alternate-IP
create mlag peer CORE_B
configure mlag peer CORE_B ipaddress 10.255.250.2 vr VR-Default
configure mlag peer CORE_B alternate-ipaddress 192.168.100.12 vr VR-Mgmt
configure mlag peer CORE_B lacp-mac 02:04:96:00:10:01
configure mlag peer CORE_B reload-delay 60

# 5. Bind Downlink LACP LAG (Master Port 1) to MLAG ID 101
enable sharing 1 grouping 1-2 algorithm address-based L3_L4 lacp
configure vlan CORP_USERS add ports 1 tagged
enable mlag port 1 peer CORE_B id 101`
        },
        {
          title: 'Audit VLAN Ownership, LACP Partner State & MLAG Checkpoint Health',
          platform: 'Extreme Switch Engine 32.7 / 33.x (Read-Only)',
          code: `show vlan Default
show vlan CORP_USERS
show sharing
show lacp lag 1 detail
show lacp lag 49 detail
show mlag peer
show mlag ports
show mlag convergence-control`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show vlan Default` confirms ports `1-24,49-50` are no longer members; `show sharing` displays master port `49` (`49,50`) and `1` (`1,2`) with `LACP` active and `L3_L4` hash; `show mlag peer CORE_B` reports `Checkpoint Status: Up`, `Alternate Path: Up`, and matching `LACP MAC 02:04:96:00:10:01`; `show mlag ports` shows ID `101` `Local: Active` and `Remote: Active`.',
      troubleshooting: [
        {
          symptom: 'Downstream access switch forms LACP on only one leg of an MLAG pair and marks the second leg `Standby` or `Down`',
          causes: [
            'Mismatched `lacp-mac` across the two Switch Engine MLAG peers, causing the downstream switch to see two distinct LACP Partner System IDs.',
            'Mismatched `mlag port id` or missing `enable sharing ... lacp` on one peer.'
          ],
          resolution: [
            'Run `show mlag peer` and `show lacp lag <port> detail` on both switches and compare `Actor System ID` / `Partner System ID`.',
            'Configure identical `lacp-mac` (`02:04:96:...`) and identical `mlag port <p> peer <name> id <id>` on both peers, then verify both legs bundle in `show mlag ports`.'
          ]
        },
        {
          symptom: 'Adding a VLAN to a trunk member fails with `Port is part of load sharing; configure master port` or VLAN traffic drops on one MLAG peer',
          causes: [
            'Engineer referenced slave port `50` instead of sharing master port `49`, or added the new VLAN on Peer A without adding it to the ISC (`49`) and Peer B downlink.',
            'Port was left untagged in `Default` (VID 1) causing native/untagged mismatch.'
          ],
          resolution: [
            'Verify master port identity via `show sharing` and apply VLAN membership to the master port (`49` and `1`) on BOTH peers plus the ISC link.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Switch Engine reject `configure vlan CORP add ports 50 tagged` when ports 49–50 are bundled in LACP, and how does this affect MLAG operations?',
          a: 'In EXOS/Switch Engine, `enable sharing 49 grouping 49-50 ... lacp` designates port `49` as the **master port** representing the entire logical LAG. All VLAN membership, STP, and `enable mlag port` bindings must target the master port (`49`). Attempting to configure a member/slave port (`50`) directly is blocked to prevent asymmetric VLAN membership across physical members of the same LAG.',
          difficulty: 'Senior'
        },
        {
          q: 'What exact failure occurs in a Switch Engine MLAG pair if `alternate-ipaddress` is omitted and the ISC trunk goes down?',
          a: 'Without `alternate-ipaddress` (typically routed over `VR-Mgmt`), neither switch can verify whether the peer crashed or only the ISC link failed. Both peers assume the other died, retain active MLAG ports, stop syncing FDB/ARP tables, and trigger a classic dual-primary split-brain causing MAC flapping and blackholed return flows.',
          difficulty: 'Senior'
        },
        {
          q: 'How does `configure mlag peer <name> reload-delay` prevent blackholing when a crashed Switch Engine MLAG peer boots back up?',
          a: 'During boot, physical Ethernet interfaces often link up seconds before the MLAG checkpoint syncs FDB/ARP/IGMP state and routing adjacencies converge. `reload-delay` keeps MLAG-bound downlink ports operationally down until ISC checkpoint synchronization completes and the timer expires, ensuring traffic remains cleanly on the healthy surviving peer until the recovering peer can forward without drops.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Provision Switch Engine LACP Sharing, Default Cleanup & MLAG ISC Validation',
        objectives: [
          'Remove unused ports from `Default` and verify untagged hygiene.',
          'Configure an ISC + downlink LACP sharing bundle with shared `lacp-mac` and out-of-band `alternate-ipaddress`.'
        ],
        steps: [
          'Remove ports `1-24,49-50` from `Default` (`configure vlan Default delete ports ...`) and confirm `show vlan Default` shows zero stray access/trunk ports.',
          'Configure L3_L4 LACP sharing (`49-50` for ISC, `1-2` for downlink) and bind MLAG peer with `ipaddress`, `alternate-ipaddress`, and matching `lacp-mac`.',
          'Simulate ISC link loss (keeping `VR-Mgmt` alive) and observe `show mlag peer` split-brain protection behavior.'
        ]
      },
      references: [
        { label: 'Extreme Switch Engine User Guide — VLANs, Load Sharing & MLAG', url: 'https://www.extremenetworks.com/support/documentation/switch-engine' },
        { label: 'Extreme Switch Engine 32.7.1 User Guide — MLAG Best Practices', url: 'https://www.extremenetworks.com/support/documentation/switch-engine-32-7-1' }
      ]
    }
  );

  // ===========================================================================
  // 3. extreme-exos-stp-eaps-esrp
  // ===========================================================================
  addTopic(
    CAT_EXOS,
    SUB_EXOS_VLANS,
    {
      id: 'extreme-exos-stp-eaps-esrp',
      title: 'Switch Engine STP Domains (`s0` / MSTP), EAPS / ERPS Ring Protection & ESRP L2/L3 Redundancy',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Contrast EXOS Spanning Tree domains (`stpd s0`), RFC 3619 EAPS sub-50ms fiber rings, ITU-T G.8032 ERPS, and ESRP unified L2/L3 active/standby gateway redundancy.',
      tags: ['Switch-Engine', 'EXOS', 'MSTP', 'RSTP', 'EAPS', 'ERPS', 'ESRP', 'Rings'],
      overview: 'Switch Engine (EXOS) offers three distinct Layer 2 loop-prevention and redundancy engines suited to very different topologies: **STP Domains (`stpd`)** supporting RSTP (`dot1w`), MSTP (`mstp`), and Cisco PVST+ interop (`pvst-plus`); **EAPS (RFC 3619)** and **ERPS (ITU-T G.8032)** delivering deterministic **sub-50ms** failover for campus/industrial fiber rings; and **ESRP (Extreme Standby Router Protocol)** combining both L2 loop blocking and L3 default gateway failover in one protocol. Running two loop protocols simultaneously on the same ports without strict isolation boundaries is a classic outage trigger—architects must know exactly where each belongs.',
      keyConcepts: [
        {
          term: 'STP Domains (`stpd s0` & Auto-Bind)',
          detail: 'Unlike Cisco where STP runs per-VLAN automatically, EXOS uses explicit STP domains (`s0` is created by default). By default `s0` only binds `Default`; you must run `enable stpd s0 auto-bind vlan <name>` (or `configure stpd s0 add vlan <name> ports <list> dot1d|emistp|pvst-plus`) for STP to protect user VLANs! Protect access ports with `edge-safeguard enable` and `bpdu-restrict`.'
        },
        {
          term: 'EAPS (RFC 3619) Single & Shared-Port Multi-Ring',
          detail: 'An EAPS domain defines one **Master** (which blocks its `secondary` ring port to break the loop) and any number of **Transit** nodes. Health-check PDUs travel around a dedicated **Control VLAN** while customer traffic rides **Protected VLANs**. For intersecting dual rings (`Common Link`), an **EAPS Shared Port** controller/partner prevents super-loops across the common segment.'
        },
        {
          term: 'ERPS (ITU-T G.8032) Multi-Vendor Rings',
          detail: 'When a manufacturing plant or metro fiber ring mixes Switch Engine switches with third-party switches (e.g., Cisco IE / Hirschmann / Juniper), **ERPS (`G.8032`)** replaces proprietary EAPS using an RPL (Ring Protection Link) Owner node and standardized R-APS (Ring-Automatic Protection Switching) PDUs for <50ms failover.'
        },
        {
          term: 'ESRP (Extreme Standby Router Protocol) Unified L2 + L3',
          detail: 'ESRP runs between two (or more) aggregation switches sharing an ESRP-enabled VLAN (`create esrp <name>`). The elected **Master** forwards both L3 virtual gateway traffic AND L2 frames for that VLAN, while the **Slave** blocks L2 forwarding on its protected ports (`host-attach` ports stay passive/blocked until failover)—providing loop-free dual-homing without STP or VRRP!'
        }
      ],
      architectureDetails: [
        'Protocol Separation Rule (STP vs EAPS vs ESRP): Never enable STP (`stpd`) on ring ports or VLANs protected by **EAPS** or **ESRP** unless explicitly deploying an edge-interconnect boundary (`stpd` disabled on ring ports, enabled only on edge non-ring trunks with BPDU guard). Mixing STP and EAPS on the same ports causes STP to block ring ports unpredictably and defeats <50ms EAPS convergence.',
        'EAPS Commissioning Order: Always configure EAPS (`mode`, `primary`/`secondary` ports, `control vlan`, `protected vlan`, and `enable eaps <ring>`) BEFORE physically closing the fiber ring or adding ring ports to protected VLANs! If both ring ports enter `Forwarding` in a protected VLAN before `enable eaps`, an immediate broadcast storm saturates CPU before the Master blocks the secondary port.',
        'Preconditions & Operational Risk Warning: Before deploying MSTP (`s0`) against Cisco Catalyst/Nexus switches, verify matching `region`, `revision`, and `VLAN-to-MSTI` mapping (`configure stpd <s0> msti ...`), and check whether Cisco uses PVST+ (`pvst-plus` encapsulation in EXOS `stpd`) vs MST/RSTP (`dot1d`). On ESRP pairs, ensure `track-ping` or `track-vlan` uplink tracking is configured so a switch that loses its WAN uplinks yields Mastership cleanly.',
        'Deterministic Rollback Procedure: Keep one ring port physically `disable port <secondary>` (or administratively down) prior to editing EAPS/ERPS Control/Protected VLANs. If an EAPS/ESRP ring change causes FDB thrashing or packet loss, disable the secondary ring port (`disable ports <secondary>`) immediately to break the physical ring cleanly, revert the saved pre-change snapshot (`use configuration` or script), and verify `show eaps` shows `Complete` before re-enabling.'
      ],
      cliConfigs: [
        {
          title: 'Configure MSTP (`s0`), Edge BPDU-Restrict & EAPS Sub-50ms Ring Master',
          platform: 'Extreme Switch Engine 32.7 / 33.x',
          code: `# === PART A: MSTP Domain with Edge Safeguard ===
configure stpd s0 mode mstp cist
configure stpd s0 mstp region-name CAMPUS_CORE revision 1
configure stpd s0 priority 4096
enable stpd s0 auto-bind vlan CORP_USERS
configure stpd s0 ports link-type point-to-point 49-50
configure stpd s0 ports edge-safeguard enable 1-24 recovery-timeout 300
configure stpd s0 ports bpdu-restrict enable 1-24 recovery-timeout 300
enable stpd s0

# === PART B: EAPS Ring Master (Ring Ports 25, 26 — Do NOT bind to stpd s0!) ===
create vlan EAPS_RING1_CTRL tag 4010
create vlan OT_PLANT_DATA tag 210
configure vlan EAPS_RING1_CTRL add ports 25,26 tagged
create eaps RING1
configure eaps RING1 mode master
configure eaps RING1 primary port 25
configure eaps RING1 secondary port 26
configure eaps RING1 add control vlan EAPS_RING1_CTRL
configure eaps RING1 add protected vlan OT_PLANT_DATA
enable eaps RING1
# Add ring ports to protected VLAN ONLY AFTER EAPS is enabled:
configure vlan OT_PLANT_DATA add ports 25,26 tagged`
        },
        {
          title: 'Configure ESRP Unified L2/L3 Redundancy & Verify Ring/STP States',
          platform: 'Extreme Switch Engine 32.7 / 33.x',
          code: `# === ESRP Master Switch Configuration ===
create vlan CAMPUS_GW tag 150
configure vlan CAMPUS_GW ipaddress 10.150.0.1/24
enable ipforwarding vlan CAMPUS_GW
create esrp ESRP_150
configure esrp ESRP_150 add vlan CAMPUS_GW
configure esrp ESRP_150 priority 200
configure esrp ESRP_150 track-ping add 10.255.0.1 vr VR-Default frequency 2 miss 3
enable esrp ESRP_150

# === Read-Only Verification ===
show stpd s0
show stpd s0 ports
show eaps RING1 detail
show erps
show esrp ESRP_150`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show eaps RING1 detail` displays `State: Complete`, `Enabled: Yes`, `Mode: Master`, `Primary port: 25 (Forwarding)`, `Secondary port: 26 (Blocked)`. `show stpd s0` reports `Mode: MSTP`, `Bridge Priority: 4096`, and `1-24` protected by `edge-safeguard`/`bpdu-restrict`. `show esrp ESRP_150` confirms `State: Master` on Priority 200 switch with active ping-track.',
      comparisonTable: {
        title: 'Switch Engine L2/L3 Loop & Ring Protection Mechanisms',
        headers: ['Protocol', 'Failover Speed', 'Topology Scope', 'Interoperability', 'Key Caveat'],
        rows: [
          ['MSTP / RSTP (`stpd`)', '~1–2 seconds (RSTP/MSTP)', 'Arbitrary meshed campus L2 topologies', 'Multi-vendor (IEEE 802.1w/802.1s/PVST+)', 'Must explicitly `auto-bind` new VLANs to `stpd s0`'],
          ['EAPS (RFC 3619)', '< 50 ms deterministic', 'Dedicated single/shared fiber rings', 'Extreme-centric (RFC 3619)', 'Control VLAN must be dedicated & unblocked; no STP on ring ports'],
          ['ERPS (ITU-T G.8032)', '< 50 ms deterministic', 'Industrial / Metro multi-vendor rings', 'Multi-vendor standard (G.8032 v1/v2)', 'RPL Owner port configuration must match across ring'],
          ['ESRP', 'Sub-second (~1–3s hello)', 'Dual-homed L2+L3 aggregation VLANs', 'Extreme Switch Engine only', 'Slave blocks L2 traffic on protected ports; track uplinks cleanly']
        ]
      },
      troubleshooting: [
        {
          symptom: 'EAPS Master shows `State: Failed` while all physical fiber links on the ring are UP, creating a catastrophic L2 broadcast storm',
          causes: [
            'The EAPS Control VLAN (`EAPS_RING1_CTRL`) was missed on one Transit node, untagged accidentally, or blocked by an intermediate switch/STP domain.',
            'Because the Master stopped receiving its own EAPS health frames around the ring, it unblocked its secondary port thinking a fiber break occurred—closing a physical loop!'
          ],
          resolution: [
            'Immediately run `disable ports <secondary-ring-port>` on the EAPS Master to break the loop and stabilize CPU.',
            'Audit every Transit node with `show vlan <control-vlan>` and `show eaps <ring> detail` to confirm the Control VLAN is tagged on both ring ports and `stpd` is NOT blocking ring ports.'
          ]
        },
        {
          symptom: 'New VLAN added to Switch Engine is forwarding across dual uplinks in a loop despite `stpd s0` running',
          causes: [
            'Switch Engine does not auto-add new VLANs to `stpd s0` unless `enable stpd s0 auto-bind vlan <vlan>` is explicitly configured.'
          ],
          resolution: [
            'Run `show stpd s0` to verify `Protected VLANs` includes the new VLAN; bind it with `enable stpd s0 auto-bind vlan <vlan>` (and verify encapsulation mode `dot1d`/`pvst-plus` matches the neighbor).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does an EAPS Control VLAN failure cause a WORSE outage (a physical loop) than a fiber cut on an EAPS ring?',
          a: 'During normal operation, the EAPS Master blocks its secondary port and sends periodic Hello frames through the Control VLAN around the ring. If a Transit node drops the Control VLAN (due to missing tag or STP blocking), the physical data fiber is still intact—yet the Master never receives its Hellos, assumes the ring broke (`State: Failed`), and unblocks its secondary port, creating an immediate L2 broadcast storm across all Protected VLANs.',
          difficulty: 'Principal'
        },
        {
          q: 'How does ESRP differ from VRRP on Switch Engine, and when would you pick MLAG + VRRP instead of ESRP?',
          a: 'VRRP only protects the Layer 3 default gateway IP and relies on STP or MLAG to keep Layer 2 loop-free. ESRP protects BOTH L2 forwarding and the L3 virtual IP in a single state machine: the Master routes L3 and bridges L2 while the Slave blocks L2 traffic on protected ports. However, ESRP operates active/standby (leaving standby uplinks idle), whereas modern Switch Engine **MLAG + VRRP (or Anycast/Fabric)** runs active-active forwarding across both uplinks.',
          difficulty: 'Senior'
        },
        {
          q: 'A junior engineer creates VLAN 250 on a Switch Engine pair already running `stpd s0` MSTP, and assumes Spanning Tree protects VLAN 250. What happens?',
          a: 'Unless `enable stpd s0 auto-bind vlan <vlan>` (or explicit `add vlan`) is configured for VLAN 250, VLAN 250 is **unprotected by STP** in EXOS! Both redundant uplinks will forward VLAN 250 simultaneously, triggering an instant broadcast loop as soon as a dual-homed switch connects.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate EXOS `stpd s0` Auto-Bind & EAPS Ring Commissioning Order',
        objectives: [
          'Verify VLAN membership inside `stpd s0` MSTP and confirm `bpdu-restrict` port isolation.',
          'Build an EAPS Master + Transit ring in the safe commissioning order without transient storms.'
        ],
        steps: [
          'Create VLAN `TEST_STP` (`tag 350`), verify `show stpd s0` shows it absent initially, then bind it with `enable stpd s0 auto-bind vlan TEST_STP`.',
          'Configure an EAPS ring (`EAPS_CTRL` + `PROTECTED_DATA`) with `enable eaps` executed BEFORE adding ring ports to `PROTECTED_DATA`.',
          'Confirm `show eaps detail` reports `Complete` and verify secondary port `Blocked` state.'
        ]
      },
      references: [
        { label: 'Extreme Switch Engine User Guide — EAPS, ERPS & ESRP', url: 'https://www.extremenetworks.com/support/documentation/switch-engine' },
        { label: 'Extreme Switch Engine 32.7.1 User Guide — Spanning Tree Domains (`stpd`)', url: 'https://www.extremenetworks.com/support/documentation/switch-engine-32-7-1' }
      ]
    }
  );

  // ===========================================================================
  // 4. extreme-exos-stacking-routing-acl
  // ===========================================================================
  addTopic(
    CAT_EXOS,
    SUB_EXOS_SYSTEM,
    {
      id: 'extreme-exos-stacking-routing-acl',
      title: 'Switch Engine SummitStack / Universal Stacking, OSPF/BGP Routing, `.pol` ACLs & Port Security',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Operate Switch Engine SummitStack/Universal Stacking topologies, enable L3 ipforwarding with OSPF/BGP inside VR-Default, author deterministic .pol ACL policy files, and enforce MAC limit-learning.',
      tags: ['Switch-Engine', 'SummitStack', 'Universal-Stacking', 'OSPF', 'BGP', 'ACL', 'Policy-File'],
      overview: 'At the access and campus distribution layers, **Switch Engine** unifies up to 8 physical switches (`5320`/`5420`/`5520`) into a single logical control plane using **SummitStack / Universal Stacking**, routes across VLANs inside Virtual Routers (`VR-Default` or custom VRs) using OSPF and BGP, and enforces hardware TCAM filtering via text-based **`.pol` policy files** rather than numbered IOS ACLs. Knowing the non-obvious defaults—such as `enable ipforwarding` being required per VLAN for routing, `check policy` validation before `refresh policy`, and stack `slot:port` ring topology rules—eliminates silent routing drops and split-stack outages.',
      keyConcepts: [
        {
          term: 'SummitStack / Universal Stacking Architecture',
          detail: 'Universal switches (`5320`/`5420`/`5520`) convert dedicated front/rear QSFP28/SFP+ stack ports into high-speed stack interconnects (`enable stacking-support` + `configure stacking node-address <mac> slot-number <1-8>`). Always wire stacks in a closed **ring** topology (`1->2->3->1`), designate two switches as `master-capability on` (Primary + Backup), and reconcile replacement node MACs before joining endpoints.'
        },
        {
          term: 'Virtual Routers (`VR-Default`) & `enable ipforwarding`',
          detail: 'Giving a VLAN an IP address (`configure vlan DATA ipaddress 10.10.10.1/24`) allows management access to the switch itself, **but does NOT route transit traffic**! You must explicitly execute `enable ipforwarding vlan DATA` before Switch Engine installs connected routes for transit forwarding or advertises them in OSPF/BGP.'
        },
        {
          term: '`.pol` Policy File ACLs (`vi`, `check policy`, `refresh policy`)',
          detail: 'Persistent Switch Engine ACLs live as ASCII files (`corp_edge.pol`) on flash containing `entry <name> { if { ... } then { permit | deny | qosprofile ... } }` stanzas. Always run `check policy <name>` before `configure access-list <name> vlan <v> ingress` (or `refresh policy <name>` on live edits) to catch syntax or TCAM slice errors before touching production traffic.'
        },
        {
          term: 'Hardware Port Security (`limit-learning` & Blackhole MAC)',
          detail: 'Restrict rogue hubs or MAC-flooding attacks per access port via `configure ports <p> limit-learning <N> action stop-learning|blackhole-mac` (or `create fdb <mac> vlan <v> blackhole` for persistent static blackholing).'
        }
      ],
      architectureDetails: [
        'Stack Split & Ring Resilience: A daisy-chained stack (`1-2-3`, missing the closing cable back to `1`) drops half the stack immediately whenever a middle switch upgrades or loses power. Always close the physical stack ring AND distribute dual-homed uplinks (`sharing`) across different stack slots (`1:49` and `2:49`) so a single slot failure never orphans the stack.',
        'OSPF & BGP Default Behaviors in EXOS: Switch Engine defaults OSPF interface types to `broadcast` on VLANs and will NOT export connected subnets unless `enable ipforwarding` is active AND `configure ospf add vlan <v> area <area>` (with `passive` on user VLANs!) is explicitly added. For BGP, ensure an explicit `route-map` or prefix-list filters eBGP advertisements rather than relying on implicit defaults.',
        'Preconditions & Operational Risk Warning: Before applying a `.pol` ACL to a management or uplink VLAN, verify your SSH/XIQ/SNMP management IP and OSPF/BGP control protocols (`protocol ospf`, TCP `179`) are explicitly permitted above any trailing `deny` entry, and check TCAM slice availability (`show access-list meter` / `show hardware-tables`). Note that `.pol` ACLs have an implicit `permit` at the end unless you write an explicit trailing `deny-all` entry!',
        'Deterministic Rollback Procedure: Keep an unapplied copy of the original `.pol` file (`cp corp_edge.pol corp_edge_bak.pol`) and run `save configuration pre-acl.cfg` prior to attaching an ACL or altering stack/OSPF configs. If a new `.pol` blocks legitimate traffic, run `unconfigure access-list <name> vlan <vlan> ingress` immediately—clearing all rules in one atomic CLI operation.'
      ],
      cliConfigs: [
        {
          title: 'Universal Stack Verification, OSPF Routing with `ipforwarding` & Port Security',
          platform: 'Extreme Switch Engine 32.7 / 33.x',
          code: `# 1. Universal Stacking Inspection & Slot Assignment (Before Stack Join)
show stacking
show stacking configuration
# configure stacking node-address 02:04:96:11:22:33 slot-number 3
# configure stacking node-address 02:04:96:11:22:33 master-capability off

# 2. Enable L3 Transit Routing & OSPF in VR-Default
create vlan UPLINK_CORE tag 4001
configure vlan UPLINK_CORE add ports 1:49 tagged
configure vlan UPLINK_CORE ipaddress 10.255.1.2/30
enable ipforwarding vlan UPLINK_CORE

create vlan USERS_100 tag 100
configure vlan USERS_100 ipaddress 10.100.0.1/24
enable ipforwarding vlan USERS_100

configure ospf routerid 10.255.0.11
configure ospf add vlan UPLINK_CORE area 0.0.0.0 link-type point-to-point
configure ospf add vlan USERS_100 area 0.0.0.0 passive
enable ospf

# 3. Port-Security MAC Limit on Edge Ports
configure ports 1:1-24 limit-learning 3 action stop-learning`
        },
        {
          title: 'Author, Syntax-Check & Apply a Persistent `.pol` Access-List Policy File',
          platform: 'Extreme Switch Engine 32.7 / 33.x',
          code: `# Contents of flash file: edge_iot.pol (created via vi edge_iot.pol)
# entry permit_dhcp {
#   if { protocol udp; destination-port 67; } then { permit; }
# }
# entry block_rfc1918_lateral {
#   if { destination-address 10.0.0.0/8; } then { deny; count denied_lateral; }
# }
# entry permit_internet_rest {
#   if { } then { permit; }
# }

check policy edge_iot
configure access-list edge_iot vlan USERS_100 ingress
show access-list vlan USERS_100
show access-list counter ingress`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show stacking` reports `Topology: Ring` across slots `1–3` with Primary/Backup active; `show iproute` lists `10.100.0.0/24` as `Direct` (`ipforwarding: Enabled`) and remote OSPF routes via `UPLINK_CORE`; `check policy edge_iot` returns `Policy check passed`, and `show access-list counter ingress` increments `denied_lateral` on blocked RFC 1918 probes.',
      troubleshooting: [
        {
          symptom: 'Hosts in `USERS_100` can ping the Switch Engine SVI (`10.100.0.1`), but cannot reach any remote subnet despite OSPF `FULL` adjacency',
          causes: [
            'Engineer configured `ipaddress 10.100.0.1/24` on `USERS_100` but omitted `enable ipforwarding vlan USERS_100`.',
            'Without `ipforwarding`, Switch Engine treats the SVI as a host management interface only and refuses to route packets between VLANs.'
          ],
          resolution: [
            'Run `show vlan USERS_100 detail` or `show ipconfig` to confirm `IP Forwarding: Disabled`.',
            'Execute `enable ipforwarding vlan USERS_100` and verify `show iproute` installs the subnet for transit routing and OSPF exports it.'
          ]
        },
        {
          symptom: 'Edited `.pol` ACL file shows no effect on live traffic, or `configure access-list` fails with syntax/TCAM errors',
          causes: [
            'Admin edited `edge_iot.pol` on flash without executing `refresh policy edge_iot`.',
            'TCAM policy slice exhausted or invalid field combination failed `check policy` silently.'
          ],
          resolution: [
            'Run `check policy edge_iot` first to validate syntax and hardware fit, then run `refresh policy edge_iot` and inspect `show access-list` hit counters.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can hosts ping a Switch Engine VLAN SVI successfully yet fail to route a single packet across VLANs?',
          a: 'In EXOS/Switch Engine, assigning an IP address (`configure vlan X ipaddress ...`) only enables local host/management reachability on that VLAN. Inter-VLAN transit routing stays disabled until you explicitly run `enable ipforwarding vlan X`.',
          difficulty: 'Senior'
        },
        {
          q: 'What critical semantic difference separates a Switch Engine `.pol` ACL from a Cisco IOS access-list at the end of the rule list?',
          a: 'Cisco IOS ACLs terminate with an **implicit `deny ip any any`**, whereas Switch Engine `.pol` policy files terminate with an **implicit `permit`** unless you write an explicit catch-all `deny` entry at the bottom! Additionally, edits to a `.pol` file on flash do not take effect in ASIC TCAM until you run `check policy` and `refresh policy <name>`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate `enable ipforwarding`, Ring Stacking State & `.pol` Policy Refresh',
        objectives: [
          'Demonstrate transit failure when `ipforwarding` is disabled and verify recovery once enabled.',
          'Validate `.pol` syntax with `check policy` and inspect counter hits.'
        ],
        steps: [
          'Configure `USERS_100` (`10.100.0.1/24`) without `enable ipforwarding`, test ping to SVI vs ping across OSPF uplink, then enable `ipforwarding` and re-test.',
          'Write `edge_iot.pol` with a counted `deny` rule and trailing explicit `permit`, run `check policy edge_iot`, attach it to `USERS_100` ingress, and verify `show access-list counter`.'
        ]
      },
      references: [
        { label: 'Extreme Switch Engine User Guide — Stacking, IP Routing & ACL Policies', url: 'https://www.extremenetworks.com/support/documentation/switch-engine' },
        { label: 'Extreme Switch Engine 32.7.1 User Guide — `.pol` ACL Syntax & OSPF', url: 'https://www.extremenetworks.com/support/documentation/switch-engine-32-7-1' }
      ]
    }
  );

  // ===========================================================================
  // 5. extreme-exos-recovery-troubleshooting
  // ===========================================================================
  addTopic(
    CAT_EXOS,
    SUB_EXOS_SYSTEM,
    {
      id: 'extreme-exos-recovery-troubleshooting',
      title: 'Switch Engine BootROM Password/Config Recovery, Failsafe Controls, ELRP Guardrails & CPU Diagnostics',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Recover locked-out Switch Engine switches via BootROM without destroying flash configs, manage Failsafe account security, safely exclude trunks from ELRP loop disablement, and isolate CPU punt storms.',
      tags: ['Switch-Engine', 'EXOS', 'BootROM', 'Password-Recovery', 'Failsafe', 'ELRP', 'CPU-Diagnostics'],
      overview: 'When an enterprise inherits undocumented Switch Engine closets or hits a high-CPU broadcast/control storm, recovery speed hinges on mastering BootROM and process-level telemetry. Unlike platforms with a single ROMMON `confreg`, Switch Engine combines **BootROM `config none` bootstrap**, optional **Failsafe emergency accounts**, **ELRP active loop containment**, and modular POSIX process inspection (`epm`, `top`, `show cpu-utilization`, `dos-protect`). Misusing ELRP without uplink exclusions or wiping flash during BootROM recovery turns routine incidents into multi-hour rebuilds.',
      keyConcepts: [
        {
          term: 'BootROM `config none` Password & Config Recovery',
          detail: 'Interrupting boot via serial console (`spacebar` during countdown, `9600 8N1` on legacy Summit or `115200 8N1` on Universal `5320`/`5420`/`5520`/`5720`) enters BootROM (`Bootrom>`). Running `config none` boots the switch cleanly with default factory credentials (`admin`/blank) WITHOUT deleting the saved `.cfg` files on flash—letting you inspect/edit the `.cfg` or capture backups via USB/TFTP before restoring `use configuration <file>.cfg`.'
        },
        {
          term: 'Failsafe Account & Hardened Password-Recovery Lockout',
          detail: 'Switch Engine provides a built-in emergency `failsafe` account (or hardware security posture in 32.x+/33.x) and supports `disable failsafe-account` / BootROM password protection for STIG/PCI compliance. Always document whether `BootROM` password or `disable configuration-recovery` is enforced before shipping remote spares!'
        },
        {
          term: 'ELRP Trunk Exclusion Guardrail (`exclude <uplinks>`)',
          detail: 'When configuring `configure elrp-client periodic <vlan> ports all ... disable-port`, NEVER omit `exclude <uplink/ISC/stack ports>`! Without `exclude`, a rogue loop behind an unmanaged desk switch can trigger ELRP on the switch uplink port—isolating the entire floor closet instead of the offending desk port.'
        },
        {
          term: 'Modular Process CPU & Buffer Punt Triage (`epm`)',
          detail: 'Because Switch Engine runs isolated user-space daemons under `epm`, `show cpu-utilization` / `top` / `show process` immediately identifies whether CPU pressure comes from `exvlan`/`fdb` (MAC churn/loop), `rtmgr`/`ospf` (route flap), `snmpd` (heavy NMS polling), or `dos-protect` (ARP/IP punt flood).'
        }
      ],
      architectureDetails: [
        'Safe Password Recovery Workflow (No Config Wipe!): If you recover via BootROM `config none`, do NOT run `save configuration` while booted into the blank `config none` state—doing so overwrites `primary.cfg` on flash with an empty config! Instead, copy `primary.cfg` to `recovery_edit.cfg`, update the `configure account admin encrypted ...` line (or inspect `vi`/`tftp` off-box), run `use configuration recovery_edit.cfg`, and `reboot`.',
        'CPU Punt Protection (`dos-protect` & Rate Limits): An L2 loop or ARP scan forces unknown/TTL-expired/broadcast packets up from hardware ASIC into the control-plane CPU. Pair `elrp-client` with `enable dos-protect` and hardware ingress rate-limiting (`configure ports <edge> rate-limit flood broadcast ...`) so edge anomalies never starve `isc`/`mlag`/`ospf` keepalives.',
        'Preconditions & Operational Risk Warning: Console baud rate shifted from `9600` (classic Summit) to `115200` on Universal Hardware (`5320`/`5420`/`5520`/`5720`); wrong baud looks like a dead console! Never execute `unconfigure switch all` or `erase configuration` during password recovery, and never clear an ELRP-disabled edge port (`enable ports <p>`) without physically verifying the loop was removed.',
        'Deterministic Rollback Procedure: Before modifying `elrp-client`, `dos-protect`, or flood rate-limits on an active switch, export `save configuration pre-tshoot.cfg`. If an aggressive `elrp-client` rule or `dos-protect` threshold interrupts legitimate traffic, run `disable elrp-client` (or remove the specific `configure elrp-client periodic ...` entry) and re-enable affected ports selectively after verifying zero loop PDUs (`show elrp`).'
      ],
      cliConfigs: [
        {
          title: 'BootROM Non-Destructive Config/Password Recovery & ELRP Safe Deployment',
          platform: 'Extreme Switch Engine 32.7 / 33.x',
          code: `# === PART A: BootROM Console Recovery Sequence (115200 8N1 on Universal 5xxx) ===
# 1. Press <Spacebar> during BootROM prompt to enter Bootrom>
# Bootrom> config none
# Bootrom> boot primary
# 2. Log in as default admin (no password) — DO NOT run 'save configuration'!
# 3. Copy & patch existing config or export off-box:
# cp primary.cfg recovered.cfg
# tftp put 10.10.50.25 vr VR-Mgmt recovered.cfg
# (After resetting/adding admin hash or verifying recovered.cfg):
# use configuration recovered.cfg
# reboot

# === PART B: Production ELRP With Mandatory Uplink/ISC Exclusions ===
enable elrp-client
configure elrp-client periodic CORP_DATA ports all interval 1 log-and-trap disable-port ingress duration 300 exclude 49-50
configure elrp-client periodic VOICE_VLAN ports all interval 1 log-and-trap disable-port ingress duration 300 exclude 49-50
enable dos-protect`
        },
        {
          title: 'Non-Disruptive CPU, Process, Buffer & Loop Diagnostics',
          platform: 'Extreme Switch Engine 32.7 / 33.x (Read-Only)',
          code: `show cpu-utilization
show process
show memory
show dos-protect
show elrp
show elrp disabled-ports
show ports 1-24 rxerrors
show ports congestion
show log messages severity warning-data`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show elrp` confirms `49-50` listed in `Excluded Ports` while edge loop triggers `disable-port` on port `7` only; `show cpu-utilization` and `show process` reveal normal `<15%` CPU after `dos-protect` rate-limits rogue ARP punts; `ls` confirms original `primary.cfg` remained untouched throughout `config none` recovery.',
      troubleshooting: [
        {
          symptom: 'Operator enters BootROM `config none` to reset a lost admin password, logs in, configures a new admin password, runs `save configuration`, and accidentally wipes all 40 VLANs',
          causes: [
            'Running `save configuration` after booting with `config none` overwrites `primary.cfg` with the empty default config.'
          ],
          resolution: [
            'Never execute `save configuration` under `config none`! Always inspect `ls` for `primary.cfg`/`secondary.cfg`, restore from off-box backup (`tftp get` / XIQ Config Archive), or keep `primary.cfg` untouched and patch only the admin account block before `use configuration`.'
          ]
        },
        {
          symptom: 'Switch Engine CPU spikes to 95% (`exvlan` / `hal` high) and MLAG/OSPF adjacencies flap whenever a desk user plugs in an unmanaged mini-switch',
          causes: [
            'Broadcast/multicast micro-loop on edge ports punting traffic to CPU because `elrp-client` was not active or lacked `disable-port`, and `rate-limit flood` / `dos-protect` was disabled.'
          ],
          resolution: [
            'Check `show ports rxerrors` and `show fdb stats` / `show elrp` to locate the thrashing edge port; `disable ports <offending-port>` immediately, then deploy `elrp-client` (with `exclude <uplinks>`) and broadcast flood rate-limits on access ports.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'If you boot a Switch Engine switch via BootROM `config none` to recover a lost admin password, what single mistake permanently erases the switch configuration?',
          a: 'Executing `save configuration` while booted under `config none`! Because the switch booted with an empty running configuration, `save configuration` overwrites `primary.cfg` on flash with nothing. Instead, copy `primary.cfg` to a new file or off-box TFTP/SCP, edit or verify the account entry, apply `use configuration <fixed>.cfg`, and reboot.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must `configure elrp-client periodic <vlan> ports all ... disable-port` always include `exclude <uplinks/ISC>` on an access switch?',
          a: 'When an unmanaged loop occurs downstream, an ELRP probe transmitted out the uplink or received across redundant paths can cause ELRP to see its own frame returning on the uplink port—if uplinks are not excluded, ELRP disables the switch uplink itself, blackholing the entire closet instead of isolating only the looped desk port.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Non-Destructive Recovery Audit, ELRP Uplink Exclusion & CPU Triage',
        objectives: [
          'Verify BootROM console parameters (`115200 8N1` Universal vs `9600 8N1` legacy) and safe config preservation.',
          'Configure `elrp-client` with explicit `exclude` uplink lists and inspect `show cpu-utilization` + `show process`.'
        ],
        steps: [
          'Verify flash config files via `ls` and `show switch`, documenting exact non-destructive `config none` steps without saving blank config.',
          'Enable `elrp-client` on a test VLAN using `ports all ... exclude 49-50`, inspect `show elrp`, and confirm uplink ports appear in the excluded list.',
          'Inspect `show cpu-utilization`, `show process`, and `show dos-protect` baseline readings.'
        ]
      },
      references: [
        { label: 'Extreme Switch Engine User Guide — BootROM Recovery, ELRP & Troubleshooting', url: 'https://www.extremenetworks.com/support/documentation/switch-engine' },
        { label: 'Extreme Switch Engine 32.7.1 User Guide — Security & Failsafe Accounts', url: 'https://www.extremenetworks.com/support/documentation/switch-engine-32-7-1' }
      ]
    }
  );

  // ===========================================================================
  // 6. extreme-voss-spbm-isis-arch
  // ===========================================================================
  addTopic(
    CAT_VOSS,
    SUB_VOSS_ISIS,
    {
      id: 'extreme-voss-spbm-isis-arch',
      title: 'Fabric Engine (VOSS) SPBM 802.1aq Architecture: IS-IS Backbone, Dual B-VLANs, B-MACs & Nicknames',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Architect the IEEE 802.1aq / 802.1ah SPBM underlay on Fabric Engine 9.x: unique System-IDs, B-MACs, 2.5-byte nicknames, dual B-VLAN ECT load-sharing, and hardware RPFC loop immunity.',
      tags: ['Fabric-Engine', 'VOSS', 'SPBM', '802.1aq', '802.1ah', 'IS-IS', 'B-VLAN', 'B-MAC', 'Nickname'],
      overview: 'Extreme **Fabric Engine** (VOSS heritage) implements **Shortest Path Bridging MAC (SPBM, IEEE 802.1aq)** layered atop **IEEE 802.1ah Provider Backbone Bridging (MAC-in-MAC)**. Instead of running an IP underlay + BGP EVPN + PIM + STP, SPBM builds the entire campus or metro core using **one Level-1 IS-IS link-state domain** running directly over raw Layer 2 Ethernet links (`NNI` ports)—requiring **zero IP addresses on core fabric interfaces**. Deterministic addressing of System-IDs, B-MACs, 2.5-byte Nicknames, and odd/even ECT B-VLANs is the foundation of a zero-loop, active-active multi-path fabric.',
      keyConcepts: [
        {
          term: 'Backbone Edge Bridge (BEB) vs Backbone Core Bridge (BCB)',
          detail: '**BEBs** sit at the fabric perimeter where customer VLANs/VRFs enter/exit (`UNI` ports) and encapsulate Ethernet frames into 802.1ah MAC-in-MAC headers. **BCBs** sit in the fabric spine/core (`NNI` ports only) and forward purely on outer `B-MAC + B-VLAN` headers—learning **zero customer MAC addresses** and requiring zero tenant configuration!'
        },
        {
          term: 'System-ID, B-MAC (`sys-id`) & 2.5-Byte Nicknames (`x.yy.zz`)',
          detail: 'Every SPBM node must have a unique 6-byte IS-IS `system-id` (which directly acts as its unicast **B-MAC**), plus a unique 20-bit/2.5-byte **Nickname** (`nick-name 1.00.11`, typically encoding Region.Pod.Node). The Nickname constructs deterministic **Multicast B-MACs** (`03:xx:yy:zz:<I-SID>`) used for BUM and IP multicast trees across the fabric.'
        },
        {
          term: 'Dual B-VLANs (`4051` / `4052`) & Equal Cost Tree (ECT) Tie-Breaking',
          detail: 'IEEE 802.1aq defines 16 ECT algorithms that break equal-cost path ties deterministically using path bridge IDs. Fabric Engine typically maps **Primary B-VLAN `4051`** (`ect-1`, low bridge-ID tie-break) and **Secondary B-VLAN `4052`** (`ect-2`, high bridge-ID tie-break) across IS-IS. Odd and even I-SIDs map across the two B-VLANs so all redundant spine/core uplinks carry traffic concurrently.'
        },
        {
          term: 'Hardware RPFC (Reverse Path Forwarding Check) Loop Immunity',
          detail: 'Because IS-IS computes a single symmetric shortest-path tree per source B-MAC inside each B-VLAN, every switch programs hardware ASIC RPFC filters on each NNI port: if a frame sourced by `B-MAC_A` arrives on an NNI port that is NOT the shortest path back to `B-MAC_A`, hardware drops it instantly—eliminating STP across the entire fabric.'
        },
        {
          term: 'SPBM Ethertype (`0x8100` vs `0x88a8`) & Jumbo MTU Headroom',
          detail: 'Default campus Fabric Engine uses `spbm ethertype 0x8100` (standard 802.1Q B-VLAN tag) or `0x88a8` (802.1ad S-Tag) when traversing carrier Metro-E switches that strip/translate `0x8100`. Because 802.1ah adds **22 bytes** (outer DA + SA + B-Tag + I-Tag), set NNI/core MTU to >= `1950` (Fabric Engine default `1950` / jumbo `9600`) across every physical link and carrier circuit.'
        }
      ],
      architectureDetails: [
        'Deterministic Addressing Standard: Never leave `nick-name` or `system-id` auto-derived randomly across a multi-building campus! Standardize a human-readable schema such as `manual-area 49.0001`, `nick-name <Site>.<Role>.<Node>` (e.g., `1.01.01`, `1.01.02` for Core Pair 1; `1.02.11` for Dist Pair 2), and match `sys-id` cleanly so `show isis spbm unicast-fib` reads like a topology map during outages.',
        'IS-IS Link Metrics & Asymmetric Path Engineering: By default, Fabric Engine sets IS-IS NNI interface metric based on link speed (or `10` default depending on platform/release—explicitly tune `isis l1-metric <val>` symmetrically on both ends of each NNI link!). Mismatched metrics on opposite ends of the same link break symmetric path assumptions and trigger RPFC drops.',
        'Preconditions & Operational Risk Warning: Before enabling `router isis enable` on a new switch joining an active Fabric Connect domain, verify zero collision on `system-id` (`sys-id`), `nick-name`, `smlt-virtual-bmac`, and identical `b-vid` (`4051,4052`) + `manual-area` (`49.0001`). Introducing a duplicate `nick-name` or `system-id` into a live IS-IS fabric destabilizes LSDB convergence across every node in the area.',
        'Deterministic Rollback Procedure: Keep `boot config flags spbm-config-mode` / pre-change saved `config.cfg` backed up off-box. If a newly added NNI node or metric edit causes IS-IS LSP churn or asymmetric drops, execute `no isis enable` on the newly added NNI port (or `interface gigabitEthernet ... -> shutdown`), verify `show isis adjacencies` stabilizes across existing nodes, and restore the saved `config.cfg` before re-attempting.'
      ],
      cliConfigs: [
        {
          title: 'Fabric Engine (VOSS) SPBM Core Node Baseline (Dual B-VLANs, Nickname & NNI)',
          platform: 'Extreme Fabric Engine 9.1 / 9.4',
          code: `configure terminal
spbm
spbm ethertype 0x8100

# 1. Create Primary & Secondary Backbone VLANs (Zero Customer Ports Allowed!)
vlan create 4051 type spbm-bvlan
vlan create 4052 type spbm-bvlan

# 2. Configure IS-IS SPBM Control Plane
router isis
  spbm 1
  spbm 1 b-vid 4051,4052 primary 4051
  spbm 1 nick-name 1.01.11
  spbm 1 ip enable
  manual-area 49.0001
  sys-name BEB-BLDG1-01
exit
router isis enable

# 3. Configure NNI Fabric Uplinks (Zero IP Addresses, Symmetric L1 Metric)
interface GigabitEthernet 1/49
  isis
  isis spbm 1
  isis l1-metric 10
  isis enable
  no shutdown
exit
interface GigabitEthernet 1/50
  isis
  isis spbm 1
  isis l1-metric 10
  isis enable
  no shutdown
exit`
        },
        {
          title: 'Verify SPBM Control Plane, ECT Paths, B-MAC FIB & Hardware RPFC',
          platform: 'Extreme Fabric Engine 9.1 / 9.4 (Read-Only)',
          code: `show isis
show isis adjacencies
show isis spbm
show isis spbm nick-name
show isis spbm unicast-fib
show isis spbm unicast-fib vlan 4051
show isis spbm unicast-fib vlan 4052
show isis lsdb detail`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show isis adjacencies` displays `UP` Level-1 neighbors on `1/49` and `1/50`; `show isis spbm nick-name` lists unique `1.01.11` with zero duplicate warnings; `show isis spbm unicast-fib vlan 4051` and `4052` confirm disjoint shortest-path next hops across both uplinks.',
      troubleshooting: [
        {
          symptom: 'Two Fabric Engine switches show physical link `UP`, yet `show isis adjacencies` stays empty or cycles through `INIT`',
          causes: [
            'Mismatched `manual-area` (`49.0001` vs `49.0002`), mismatched `b-vid` (`4051,4052` vs `4051` only), or `spbm ethertype` mismatch (`0x8100` vs `0x88a8`).',
            'Intermediate carrier/transport switch strips jumbo `>1500B` IS-IS IIH PDUs (padded to MTU) or blocks `01:80:c2:00:00:14` L1 IS-IS multicast MAC.'
          ],
          resolution: [
            'Compare `show isis`, `show isis spbm`, and `show isis interface` on both neighbors for identical `manual-area`, `b-vid`, and `ethertype`.',
            'Check `show interfaces gigabitEthernet rx-stats` and test L2 MTU across any intermediate link (`isis hello-padding` / jumbo MTU >= 1950).'
          ]
        },
        {
          symptom: 'Traffic to one BEB drops intermittently while `show isis lsdb` shows rapid LSP sequence number increments',
          causes: [
            'Duplicate `nick-name` (`1.01.11`) or duplicate `system-id` accidentally configured on two switches (often after cloning a golden config without changing `nick-name`).'
          ],
          resolution: [
            'Run `show isis spbm nick-name` and `show isis lsdb` to spot conflicting System-IDs claiming the same nickname; assign unique `nick-name` and `sys-id` to the newly added switch and save config.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can an SPBM NNI core run thousands of VLANs and hundreds of VRFs without configuring a single IP address or BGP session on core BCB switches?',
          a: 'SPBM runs IS-IS natively at Layer 2 Ethernet using `system-id` B-MACs and `B-VLANs` (`4051`/`4052`), and encapsulates tenant services in IEEE 802.1ah MAC-in-MAC (`I-SID`) strictly at edge BEBs. Core BCB switches only inspect outer `B-MAC + B-VLAN` headers via IS-IS shortest-path trees—requiring zero underlay IP subnets, zero tenant MAC learning, and zero BCB configuration changes when adding edge services.',
          difficulty: 'Principal'
        },
        {
          q: 'What breaks in Fabric Engine if an intermediate Layer 2 Metro-E circuit sits between two BEBs and drops frames larger than 1518 bytes?',
          a: 'First, IS-IS Hello (IIH) packets are padded to interface MTU—so if jumbo/padded IIHs drop, the IS-IS adjacency fails to reach `UP` (`INIT` stall). Second, even if IIHs pass, 802.1ah MAC-in-MAC adds 22 bytes (`1500B` payload becomes `1540B`+ on the wire), silently dropping full-sized customer frames unless carrier MTU is >= `1950` (or at minimum `>= 1550`).',
          difficulty: 'Senior'
        },
        {
          q: 'Why must IS-IS link metrics (`isis l1-metric`) always be configured symmetrically on both ends of an NNI link in SPBM?',
          a: 'SPBM enforces hardware Reverse Path Forwarding Check (RPFC) assuming symmetric shortest paths between BEBs. If Side A has metric `10` and Side B has metric `100` on the same link, forward and return shortest paths can diverge onto different NNI ports—causing RPFC to drop return MAC-in-MAC frames silently.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Stand Up a Dual-B-VLAN SPBM Underlay & Verify Symmetric ECT Paths',
        objectives: [
          'Configure `spbm`, B-VLANs `4051/4052`, unique `nick-name`s, and zero-IP NNI links across 3 Fabric Engine nodes.',
          'Validate disjoint shortest-path forwarding across B-VLAN `4051` and `4052` via `show isis spbm unicast-fib`.'
        ],
        steps: [
          'Deploy `spbm`, `vlan create 4051/4052 type spbm-bvlan`, and unique `nick-name` (`1.01.11`, `1.01.12`, `1.01.13`) in `manual-area 49.0001`.',
          'Enable `isis spbm 1` with symmetric `l1-metric 10` on triangle NNI links and verify `show isis adjacencies` is `UP`.',
          'Compare `show isis spbm unicast-fib vlan 4051` vs `4052` to confirm deterministic tie-breaking across alternate paths.'
        ]
      },
      references: [
        { label: 'Extreme Fabric Engine 9.4 User Guide — SPBM & IS-IS Infrastructure', url: 'https://documentation.extremenetworks.com/FabricEngine/SW/940/' },
        { label: 'Extreme Fabric Engine Command Reference — `show isis spbm unicast-fib`', url: 'https://documentation.extremenetworks.com/Fabric%20Engine%20v9.4%20Command%20References/Switch_Operating_Systems/VOSS_and_Fabric_Engine/fabric_engine_cli_commands_reference/User_EXEC/show_isis_spbm_unicast_fib.shtml' }
      ]
    }
  );

  // ===========================================================================
  // 7. extreme-voss-uni-nni-l2vsn
  // ===========================================================================
  addTopic(
    CAT_VOSS,
    SUB_VOSS_VSN,
    {
      id: 'extreme-voss-uni-nni-l2vsn',
      title: 'Fabric Connect Services: UNI vs NNI Ports, I-SID Architecture, C-VLAN UNI & Switched-UNI (T-UNI) L2VSN',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Distinguish NNI fabric links from UNI service attachments, deploy C-VLAN L2 VSNs with site-independent VLAN IDs, and isolate overlapping VLAN IDs on the same BEB using Switched-UNI (ELAN/T-UNI).',
      tags: ['Fabric-Engine', 'VOSS', 'UNI', 'NNI', 'I-SID', 'L2VSN', 'Switched-UNI', 'ELAN'],
      overview: 'In Fabric Connect, physical ports wear strictly one hat: **NNI (Network-to-Network Interface)** carrying IS-IS MAC-in-MAC between fabric switches, or **UNI (User-to-Network Interface)** connecting edge hosts, legacy switches, and APs into 24-bit **I-SID** services. While **C-VLAN L2 VSNs** (`vlan i-sid`) map an entire switch VLAN to an I-SID, **Switched-UNI (S-UNI / ELAN) and Transparent Port UNI (T-UNI)** decouple the port + C-VID tuple from global switch VLAN tables—allowing two completely isolated tenants on adjacent ports of the *exact same BEB* to reuse VLAN 100 without ever bridging locally.',
      keyConcepts: [
        {
          term: 'NNI vs UNI Strict Boundary',
          detail: 'Never add a customer/data VLAN (`C-VLAN`) directly onto an NNI fabric link (`isis spbm 1`)! NNI ports carry only B-VLANs (`4051/4052`), while UNI ports carry customer frames that ingress BEBs wrap into `I-SID` headers. Mixing customer VLANs onto NNI ports creates dual forwarding paths and STP/MAC leaks.'
        },
        {
          term: '24-Bit I-SID Service Namespace (`1`–`16,777,215`)',
          detail: 'Unlike 12-bit 802.1Q VLANs (capped at 4,094), the 24-bit I-SID provides >16 million service identifiers. Enterprises standardize structured blocks (e.g., `100000–199999` for Campus L2 VSNs, `500000–599999` for L3 VSNs, `200000+` for OT/Healthcare isolated zones). Odd I-SIDs automatically ride Primary B-VLAN `4051`, even I-SIDs ride Secondary B-VLAN `4052`!'
        },
        {
          term: 'C-VLAN UNI (`vlan i-sid`) — VLAN Independence Across Sites',
          detail: 'Mapping `vlan i-sid 100 101000` on Building-A BEB and `vlan i-sid 250 101000` on Building-B BEB seamlessly bridges VLAN 100 and VLAN 250 over I-SID `101000`! Local VLAN numbering no longer requires campus-wide renumbering during M&A or building consolidation.'
        },
        {
          term: 'Switched-UNI (`elan`) & Transparent Port UNI (`T-UNI`)',
          detail: 'Defined via `i-sid <id> elan` -> `c-vid <vid> port <slot/port>` (Switched-UNI) or `port <slot/port>` without C-VID (T-UNI, passing all customer tags/Q-in-Q/L2CP frames transparently like an E-Line/ELAN pseudowire!). Two customers plugged into `1/1` (VLAN 10 -> I-SID `20101`) and `1/2` (VLAN 10 -> I-SID `20102`) stay completely isolated on the same switch.'
        }
      ],
      architectureDetails: [
        'Odd/Even I-SID Traffic Balancing: Because Fabric Engine assigns **odd I-SIDs** to Primary B-VLAN (`4051`) and **even I-SIDs** to Secondary B-VLAN (`4052`) by default, balancing traffic across redundant fabric paths is as simple as alternating odd and even I-SID numbers for high-throughput VLANs and VRFs.',
        'Stealth Core Security: Because MAC-in-MAC hides customer MACs and VLANs inside outer B-MAC/B-VLAN headers, an attacker inside Tenant A (`I-SID 101000`) running `traceroute` or layer-2 sniffing never discovers core switch B-MACs, management IPs, or other tenants (`I-SID 102000`).',
        'Preconditions & Operational Risk Warning: Before mapping an existing VLAN to a live I-SID (`vlan i-sid`), verify via `show isis spbm i-sid all` that the target I-SID is not already allocated to a different tenant/VLAN anywhere in the SPBM area! Note also that binding a port into Switched-UNI (`i-sid ... elan`) requires removing that port/C-VID from traditional `vlan members` first—a port cannot simultaneously bind the same `C-VID` to both a C-VLAN and a Switched-UNI.',
        'Deterministic Rollback Procedure: Record `show vlan i-sid` and `show i-sid` before adding or moving edge bindings. If a newly mapped UNI port joins the wrong L2 VSN or disrupts local switching, execute `no vlan i-sid <vid>` (for C-VLAN UNI) or `no c-vid <vid> port <slot/port>` under `i-sid <id>` (for Switched-UNI), restoring exact pre-change isolation immediately with zero impact to core BCBs or other I-SIDs.'
      ],
      cliConfigs: [
        {
          title: 'Provision C-VLAN L2 VSN vs Switched-UNI (Multi-Tenant Same-VLAN) vs Transparent UNI',
          platform: 'Extreme Fabric Engine 9.1 / 9.4',
          code: `configure terminal
# === 1. Standard C-VLAN UNI L2 VSN (Odd I-SID -> B-VLAN 4051) ===
vlan create 100 type port-mstprstp 0
vlan members add 100 1/10 portmember
vlan i-sid 100 101001

# === 2. Switched-UNI (Isolates Tenant-A VLAN 50 on 1/11 vs Tenant-B VLAN 50 on 1/12) ===
i-sid 205001 elan
  c-vid 50 port 1/11
exit
i-sid 205002 elan
  c-vid 50 port 1/12
exit

# === 3. Transparent Port UNI (T-UNI E-Line/ELAN: passes ALL customer tags transparently) ===
i-sid 309001 elan
  port 1/15
exit`
        },
        {
          title: 'Inspect C-VLAN I-SID Bindings, Switched-UNI Endpoints & Remote BEB Interest',
          platform: 'Extreme Fabric Engine 9.1 / 9.4 (Read-Only)',
          code: `show vlan i-sid
show i-sid
show i-sid 205001
show isis spbm i-sid all
show vlan mac-address-entry 100
show i-sid mac-address-entry 205001`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show vlan i-sid` maps VLAN `100` to I-SID `101001`; `show i-sid` confirms Switched-UNI bindings `205001` (`1/11` C-VID `50`) and `205002` (`1/12` C-VID `50`) remain isolated with independent MAC tables; `show isis spbm i-sid all` confirms remote BEBs advertise matching I-SID `101001` over B-VLAN `4051`.',
      comparisonTable: {
        title: 'Fabric Connect UNI L2 VSN Attachment Modes',
        headers: ['UNI Mode', 'CLI Construct', 'Scope on Local BEB', 'Best Enterprise Use Case'],
        rows: [
          ['C-VLAN UNI', '`vlan i-sid <vid> <isid>`', '1 local switch VLAN -> 1 global I-SID', 'Standard enterprise campus VLANs, SVI/RSMLT routing'],
          ['Switched-UNI (S-UNI)', '`i-sid <isid> elan` + `c-vid <vid> port <p>`', 'Per `(port, c-vid)` tuple -> independent I-SID', 'Overlapping tenant VLAN IDs on shared multi-tenant BEBs'],
          ['Transparent UNI (T-UNI)', '`i-sid <isid> elan` + `port <p>`', 'Entire physical port / MLT -> 1 global I-SID', 'Carrier E-Line/ELAN, transparent Q-in-Q / L2CP handoff']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Two remote BEBs both have VLAN 100 active (`show vlan members 100`), yet ARP between Site A and Site B never resolves',
          causes: [
            'Site A mapped VLAN 100 to I-SID `101001` while Site B accidentally mapped VLAN 100 to `101002` (or omitted `vlan i-sid`).',
            'VLAN 100 exists on Site B, but has zero operational `UP` UNI access ports, suppressing IS-IS I-SID advertisement.'
          ],
          resolution: [
            'Run `show vlan i-sid` locally on both BEBs and `show isis spbm i-sid all` to verify identical I-SID values and confirm both BEBs appear as active endpoints (`Type: Local/Remote`).'
          ]
        },
        {
          symptom: 'Cannot bind `c-vid 50 port 1/11` under Switched-UNI (`i-sid 205001 elan`), CLI returns port/VLAN conflict',
          causes: [
            'Port `1/11` is already a member of traditional C-VLAN 50 (or `Default` VLAN 1 untagged) in the local switch VLAN table.'
          ],
          resolution: [
            'Inspect `show vlan members port 1/11`, remove conflicting C-VLAN membership (`vlan members remove 50 1/11` / `tagging tagAll`), then configure Switched-UNI `c-vid 50 port 1/11`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How can two tenants plugged into ports 1/11 and 1/12 of the SAME Fabric Engine BEB both use tagged VLAN 50 without seeing each other’s broadcast traffic?',
          a: 'By replacing traditional `vlan i-sid` with **Switched-UNI (`i-sid <id> elan`)**. Binding `c-vid 50 port 1/11` to `i-sid 205001` and `c-vid 50 port 1/12` to `i-sid 205002` creates completely separate L2 forwarding contexts keyed by `(port, C-VID)` rather than the switch-global VLAN ID.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Fabric Engine assign odd I-SIDs to Primary B-VLAN `4051` and even I-SIDs to Secondary B-VLAN `4052` automatically?',
          a: 'Each B-VLAN uses a distinct IS-IS ECT algorithm (`ect-1` vs `ect-2`) to break equal-cost ties across symmetric paths. Mapping odd I-SIDs to `4051` and even I-SIDs to `4052` spreads L2/L3 VSN traffic evenly across redundant spine/core links without manual traffic engineering.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Isolate Overlapping Tenant VLAN 50 Using Switched-UNI vs C-VLAN UNI',
        objectives: [
          'Verify C-VLAN independence across two BEBs (VLAN 100 <-> VLAN 200 over shared I-SID `101001`).',
          'Prove zero cross-leak between two Switched-UNI ports sharing `c-vid 50` on the same BEB.'
        ],
        steps: [
          'Configure `vlan i-sid 100 101001` on BEB-1 and `vlan i-sid 200 101001` on BEB-2; verify MAC learning and ping across mismatched VLAN numbers.',
          'Configure Switched-UNI `i-sid 205001` (`c-vid 50 port 1/11`) and `i-sid 205002` (`c-vid 50 port 1/12`) on BEB-1; confirm via `show i-sid mac-address-entry` that MACs never cross between `205001` and `205002`.'
        ]
      },
      references: [
        { label: 'Extreme Fabric Engine 9.4 User Guide — L2 VSN, Switched-UNI & Transparent UNI', url: 'https://documentation.extremenetworks.com/FabricEngine/SW/940/' },
        { label: 'Extreme Fabric Engine Command Reference — `show vlan i-sid`', url: 'https://documentation.extremenetworks.com/Fabric%20Engine%20v9.4%20Command%20References/Switch_Operating_Systems/VOSS_and_Fabric_Engine/fabric_engine_cli_commands_reference/User_EXEC/show_vlan_i_sid.shtml' }
      ]
    }
  );

  // ===========================================================================
  // 8. extreme-voss-l3vsn-ipshortcuts-rsmlt
  // ===========================================================================
  addTopic(
    CAT_VOSS,
    SUB_VOSS_VSN,
    {
      id: 'extreme-voss-l3vsn-ipshortcuts-rsmlt',
      title: 'Fabric Connect L3VSN VRFs, Global IP Shortcuts (GRT) vs Distributed Gateways (RSMLT & DvR)',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Choose cleanly between Global IP Shortcuts (GRT) and VRF-isolated L3 VSNs over IS-IS SPBM, and architect active-active default gateways with RSMLT, VRRP Backup-Master, or Distributed Virtual Routing (DvR).',
      tags: ['Fabric-Engine', 'VOSS', 'L3VSN', 'IP-Shortcuts', 'GRT', 'RSMLT', 'DvR', 'VRF'],
      overview: 'Fabric Engine delivers Layer 3 routing across an SPB fabric without running OSPF, MPLS LDP, or MP-BGP route reflectors inside the campus core. Architects choose between **GRT IP Shortcuts** (single-hop shortest-path routing across the Global Routing Table) and **L3 VSNs** (multi-tenant VRF routing bound to 24-bit I-SIDs inside IS-IS TLVs). At the edge, **RSMLT (Routed SMLT)** and **DvR (Distributed Virtual Routing)** turn active/standby VRRP gateways into true active-active local forwarding engines so east-west and north-south routed packets never hairpin across core inter-switch links.',
      keyConcepts: [
        {
          term: 'GRT IP Shortcuts (`spbm 1 ip enable`)',
          detail: 'Enables shortest-path IP routing directly across the SPBM fabric for the Global Routing Table (`VRF 0`). Edge BEBs redistribute `direct`, static, OSPF, or BGP routes into IS-IS (`router isis -> redistribute direct`); core BCBs forward outer MAC-in-MAC to the egress BEB B-MAC with a single logical hop TTL decrement!'
        },
        {
          term: 'L3 VSN (VRF Mapped to 24-Bit I-SID)',
          detail: 'Maps an isolated VRF (`ip vrf CORP-OT vrfid 10`) to a dedicated L3 I-SID (`router vrf CORP-OT -> ipvpn -> i-sid 500010`) and redistributes VRF routes into IS-IS. Unlike MPLS L3VPN, there are **no Route Distinguishers, no Route Targets, no LDP labels, and no iBGP full mesh** inside the fabric—one unified I-SID identifies the VRF everywhere.'
        },
        {
          term: 'RSMLT (Routed SMLT) Active-Active Default Gateway',
          detail: 'On a two-switch vIST/SMLT cluster sharing a subnet VLAN (`ip rsmlt` + `ip rsmlt holdup-timer`), each switch learns and installs the peer’s SVI IP and MAC locally as active forwarding entries. When a server hashes onto Peer B while its default gateway IP belongs to Peer A (or VRRP Master is Peer A), Peer B **routes the packet immediately locally** instead of dragging it across the fabric to Peer A!'
        },
        {
          term: 'Distributed Virtual Routing (DvR) vs RSMLT vs VRRP Backup-Master',
          detail: '**VRRP Backup-Master** keeps active-active routing for a single VIP between 2 SMLT peers; **RSMLT** synchronizes dual-gateway IPs across a 2-node SMLT cluster (`rsmlt-edge-support`); **DvR** scales beyond two switches by deploying an identical **Anycast Gateway IP + Virtual MAC** across dozens of DvR Leaf BEBs—eliminating stretched L2 hairpinning across large campuses!'
        }
      ],
      architectureDetails: [
        'When to Pick GRT IP Shortcuts vs L3 VSN: Use **GRT IP Shortcuts** for flat corporate networks or fabric management/underlay services that need zero VRF segmentation, because GRT avoids per-VRF route instances. Use **L3 VSNs** whenever security policy requires true Layer 3 tenant/zone isolation (Corporate vs Guest vs OT/ICS vs PCI/HIPAA) with separate routing tables (`show ip route vrf <name>`).',
        'Inter-VRF / Firewall Chaining Pattern: Never leak sensitive VRFs directly inside BEBs via static route-leaks when compliance mandates stateful inspection! Instead, terminate each L3 VSN I-SID on a pair of border BEBs connected via SMLT trunks (`802.1Q` subinterfaces per VRF) to an active/passive NGFW pair (`Palo Alto` / `FortiGate`), forcing every cross-VRF flow through deep packet inspection.',
        'Preconditions & Operational Risk Warning: Before deploying L3 VSNs or GRT IP Shortcuts, confirm `spbm 1 ip enable` is active under `router isis`, check platform VRF/L3-route scale limits, and verify `clip` (Circuitless IP loopback) exists inside the GRT (`interface loopback 1 -> ip address ...`) as the router-id/source IP. Remember: forgetting `isis redistribute direct` + `isis redistribute direct enable` inside `router vrf` leaves local VRF subnets unreachable from remote BEBs even though the VRF shows locally `UP`!',
        'Deterministic Rollback Procedure: Save `config.cfg` prior to enabling `ipvpn` or changing `ip rsmlt` / `dvr`. If a newly advertised L3 VSN subnet collides with an existing GRT route or breaks NGFW routing, execute `no isis redistribute direct enable` under `router vrf <name>` (or `no ipvpn enable`) to withdraw the VRF prefix from IS-IS instantaneously without disturbing L2 VSNs or physical adjacencies.'
      ],
      cliConfigs: [
        {
          title: 'Configure L3 VSN VRF Over SPBM & GRT Circuitless IP (CLIP)',
          platform: 'Extreme Fabric Engine 9.1 / 9.4',
          code: `configure terminal
# 1. GRT Loopback (CLIP) & IP Shortcuts
interface loopback 1
  ip address 1 10.255.0.11/32
exit
router isis
  spbm 1 ip enable
  redistribute direct
  redistribute direct enable
exit

# 2. Isolated Tenant L3 VSN (VRF CORP_PROD -> I-SID 500010)
ip vrf CORP_PROD vrfid 10
vlan create 110 type port-mstprstp 0
vlan i-sid 110 101100
interface vlan 110
  vrf CORP_PROD
  ip address 10.110.0.2/24
  ip rsmlt
  ip rsmlt holdup-timer 3600
exit

router vrf CORP_PROD
  ipvpn
  i-sid 500010
  isis redistribute direct
  isis redistribute direct enable
  ipvpn enable
exit
router isis
  redistribute direct vrf CORP_PROD
exit`
        },
        {
          title: 'Inspect L3 VSN Prefix Distribution, IP Shortcuts & RSMLT State',
          platform: 'Extreme Fabric Engine 9.1 / 9.4 (Read-Only)',
          code: `show ip route
show ip route vrf CORP_PROD
show isis spbm ip-unicast-fib
show isis spbm ip-unicast-fib id 500010
show ip rsmlt
show ip vrf
show dvr`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show ip route vrf CORP_PROD` displays local `10.110.0.0/24` (`DIRECT`) and remote building prefixes (`ISIS` via SPBM B-MAC); `show isis spbm ip-unicast-fib id 500010` lists L3 I-SID `500010` routes mapped cleanly to remote BEB nicknames; `show ip rsmlt` reports `Peer-IP` active and local forwarding `Up` on both vIST peers.',
      comparisonTable: {
        title: 'Fabric Engine L3 Routing & Default Gateway Comparison',
        headers: ['Technology', 'Scope / Tenancy', 'Gateway Scaling', 'Primary Advantage'],
        rows: [
          ['GRT IP Shortcuts', 'Global Routing Table (`VRF 0`)', 'Paired with RSMLT / VRRP', 'Simplest L3 fabric routing; 1 hop across SPBM with zero VRF overhead'],
          ['L3 VSN (`ipvpn`)', 'Multi-tenant VRFs (`I-SID` per VRF)', 'Paired with RSMLT / DvR', 'Zero BGP/MPLS/RD/RT boilerplate; isolated VRFs inside IS-IS TLVs'],
          ['RSMLT', '2-node vIST/SMLT aggregation pair', 'Active-active 2 chassis per subnet', 'Eliminates L3 hairpin across IST/vIST for dual-homed SMLT closets'],
          ['DvR (Distributed Virtual Routing)', 'Up to campus-wide Leaf BEB pods', 'Same Anycast IP/MAC across N leaves', 'Local default gateway at every DvR leaf; zero core gateway bottleneck']
        ]
      },
      troubleshooting: [
        {
          symptom: 'L3 VSN `CORP_PROD` exists on both BEB-1 and BEB-2 with identical `i-sid 500010`, yet subnets in `CORP_PROD` on BEB-1 never appear in `show ip route vrf CORP_PROD` on BEB-2',
          causes: [
            'Admin configured `ipvpn` and `i-sid 500010` inside `router vrf CORP_PROD`, but omitted `isis redistribute direct` / `isis redistribute direct enable` (or `router isis -> redistribute direct vrf CORP_PROD`).',
            'VLAN 110 has zero active `UP` ports so the direct subnet interface stays protocol-down.'
          ],
          resolution: [
            'Verify `show ip interface vrf CORP_PROD` confirms VLAN 110 is `UP`, then check `show isis spbm ip-unicast-fib id 500010` and enable `isis redistribute direct` + `isis redistribute direct enable` inside `router vrf`.'
          ]
        },
        {
          symptom: 'Default gateway failback or peer reboot on an RSMLT pair causes brief packet drops for hosts hashing onto the recovering peer',
          causes: [
            '`ip rsmlt` holdup-timer expired (`default 180s`) before peer converged, OR `rsmlt` is missing on one SVI while enabled on the peer.'
          ],
          resolution: [
            'Verify matching `ip rsmlt` and `ip rsmlt holdup-timer` (`3600` or `9999` on stable vIST pairs) via `show ip rsmlt` on both switches and ensure vIST state (`show virtual-ist`) is `UP` before draining.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does Fabric Engine L3 VSN achieve multi-tenant VRF routing without configuring BGP Route Distinguishers, Route Targets, or MPLS labels?',
          a: 'Instead of running MP-BGP VPNv4 + LDP over an IGP underlay, Fabric Engine binds each VRF (`router vrf <name>`) directly to a globally unique 24-bit **I-SID** (`ipvpn -> i-sid <id>`) and encodes VRF IP prefixes inside IS-IS SPBM TLVs. Remote BEBs running the same VRF I-SID import those prefixes directly and forward packets across the SPBM B-MAC tree.',
          difficulty: 'Principal'
        },
        {
          q: 'Explain why RSMLT eliminates cross-link hairpins on a vIST/SMLT cluster compared to standard active/standby VRRP.',
          a: 'With standard VRRP (without Backup-Master), if a downstream switch hashes a routed packet onto the VRRP Backup peer, that peer must bridge the packet at Layer 2 across the vIST link to reach the VRRP Master MAC before routing occurs. With **RSMLT**, both peers install each other’s SVI IP and MAC in local hardware routing tables so whichever chassis receives the Ethernet frame routes it locally toward the destination immediately.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Deploy an Isolated L3 VSN (`CORP_PROD`) With RSMLT Active-Active Gateways',
        objectives: [
          'Verify VRF isolation between GRT and L3 VSN `i-sid 500010` across two BEBs.',
          'Observe active-active RSMLT peer routing via `show ip rsmlt` and `show isis spbm ip-unicast-fib`.'
        ],
        steps: [
          'Configure `ip vrf CORP_PROD`, map `vlan 110` (`10.110.0.2/24` on BEB-1, `10.110.0.3/24` on BEB-2) with `ip rsmlt`, and bind `ipvpn -> i-sid 500010`.',
          'Enable `isis redistribute direct` and verify `show isis spbm ip-unicast-fib id 500010` shows remote subnets.',
          'Verify `show ip route` (GRT) contains ZERO `10.110.0.0/24` leak routes while `show ip route vrf CORP_PROD` routes end-to-end.'
        ]
      },
      references: [
        { label: 'Extreme Fabric Engine 9.4 User Guide — IP Shortcuts, L3 VSN & RSMLT', url: 'https://documentation.extremenetworks.com/FabricEngine/SW/940/' },
        { label: 'Extreme Fabric Engine Command Reference — `show isis spbm ip-unicast-fib`', url: 'https://documentation.extremenetworks.com/Fabric%20Engine%20v9.4%20Command%20References/Switch_Operating_Systems/VOSS_and_Fabric_Engine/fabric_engine_cli_commands_reference/User_EXEC/show_isis_spbm_ip_unicast_fib.shtml' }
      ]
    }
  );

  // ===========================================================================
  // 9. extreme-voss-smlt-vist-redundancy
  // ===========================================================================
  addTopic(
    CAT_VOSS,
    SUB_VOSS_OPS,
    {
      id: 'extreme-voss-smlt-vist-redundancy',
      title: 'Fabric Connect SMLT & Virtual IST (vIST) Multi-Chassis Redundancy vs Traditional MLAG / STP',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Replace dedicated physical IST inter-switch trunks with Virtual IST (vIST) over SPBM, configure shared SMLT Virtual B-MACs, and prevent asymmetric peer-state blackholes.',
      tags: ['Fabric-Engine', 'VOSS', 'SMLT', 'vIST', 'MLT', 'LACP', 'Virtual-BMAC'],
      overview: 'To dual-home servers, firewalls, or Switch Engine access closets into a Fabric Connect core without Spanning Tree, Fabric Engine uses **Split MultiLink Trunking (SMLT)** paired with **Virtual Inter-Switch Trunk (vIST)**. Whereas legacy IST (and Switch Engine/Arista/Nexus MLAG) consumes dedicated high-speed physical ports solely for the inter-switch link, **vIST** runs control synchronization and transit recovery virtually across the SPBM IS-IS fabric itself—advertising a shared **SMLT Virtual B-MAC** so upstream BEBs load-balance flows across both SMLT peers natively via ECMP.',
      keyConcepts: [
        {
          term: 'Virtual IST (vIST) Over SPBM vs Physical IST',
          detail: 'In legacy VOSS IST, two aggregation switches needed a dedicated direct MLT (`IST`) cable pair. In **vIST**, `virtual-ist peer-ip <peer-clip> vlan <ctrl-vlan>` rides over an SPBM L2 VSN / IS-IS path (`spbm 1 smlt-virtual-bmac` + `smlt-peer-system-id`), freeing chassis ports while allowing vIST peers to even sit in separate racks or buildings across redundant NNI paths!'
        },
        {
          term: 'Shared `smlt-virtual-bmac` & `smlt-peer-system-id`',
          detail: 'Both vIST peers configure the **exact same `spbm 1 smlt-virtual-bmac`** (e.g., `02:bb:00:00:10:01`, distinct from either switch’s physical `sys-id`) and point `smlt-peer-system-id` at the partner’s `sys-id`. Remote BEBs learn SMLT-attached customer MACs behind the shared Virtual B-MAC, distributing traffic equally across both peers!'
        },
        {
          term: 'SMLT + LACP Alignment (`mlt <id>` + `lacp key`)',
          detail: 'On Fabric Engine, an SMLT trunk uses `mlt <id> encapsulation dot1q`, `interface mlt <id> -> smlt` (and `lacp enable` + identical `lacp system-id` / `key` on both peers). Ensure the `mlt <id>` / `smlt-id` and VLAN/I-SID memberships match identically across Peer A and Peer B.'
        },
        {
          term: 'Peer Failure, Orphan Flows & NNI Isolation Behavior',
          detail: 'If Peer A loses **all SPBM NNI uplinks** while keeping downstream SMLT links up, it risks blackholing SMLT/orphan flows unless `vIST` / NNI loss detection or `smlt` triggers failover. Understanding how `vIST` syncs MACs (`IST/vIST` over SPBM) vs what happens when a peer’s `NNI` drops is critical before draining a peer.'
        }
      ],
      architectureDetails: [
        'Virtual B-MAC Uniqueness Across Multiple vIST Pairs: Every vIST cluster pair in the same SPBM domain MUST have a globally unique `smlt-virtual-bmac`! Reusing `02:bb:00:00:10:01` across two different distribution pairs creates immediate IS-IS B-MAC duplication and fabric-wide forwarding corruption.',
        'Keep Direct or Diverse Dual-NNI Connectivity Between vIST Peers: Even though vIST does not require a legacy physical `IST` trunk, extreme best practice connects the two vIST peers directly with at least one NNI link (or two redundant spine paths) so vIST control traffic and orphan traffic between Peer A and Peer B stay 1 hop away without bottlenecking spine BCBs.',
        'Preconditions & Operational Risk Warning: Before deploying vIST/SMLT, verify `boot config flags spbm-config-mode` / SMLT licensing, confirm both peers run identical Fabric Engine versions, verify `peer-ip` (`CLIP` / control VLAN) is reachable across SPBM (`show virtual-ist`), and verify downstream Switch Engine/server LACP expects identical LACP System ID across both SMLT peers. Never shut down NNI uplinks on a live vIST peer while leaving SMLT access links up without first checking `show smlt mlt` and downstream LACP fallback behavior.',
        'Deterministic Rollback Procedure: Before modifying `smlt-virtual-bmac`, `virtual-ist`, or `mlt <id>` on a live pair, drain traffic off the target peer cleanly by shutting down its SMLT access `mlt` ports FIRST (forcing downstream LACP onto the healthy partner leg) or restoring the saved `config.cfg` on the staged peer before re-enabling SMLT.'
      ],
      cliConfigs: [
        {
          title: 'Fabric Engine vIST Over SPBM, Shared Virtual B-MAC & SMLT Trunk (Peer A)',
          platform: 'Extreme Fabric Engine 9.1 / 9.4',
          code: `configure terminal
# 1. Control VLAN & L2 VSN dedicated to vIST Peer Sync
vlan create 4000 type port-mstprstp 0
vlan i-sid 4000 104000
interface vlan 4000
  ip address 10.255.252.1/30
exit

# 2. Configure Virtual IST + Shared Virtual B-MAC in SPBM
router isis
  spbm 1 smlt-virtual-bmac 02:bb:00:01:00:01
  spbm 1 smlt-peer-system-id 0004.96aa.bb02
exit
virtual-ist peer-ip 10.255.252.2 vlan 4000

# 3. Create LACP-Enabled SMLT Trunk 10 (Must Match Peer B)
mlt 10 enable
mlt 10 encapsulation dot1q
interface GigabitEthernet 1/1
  lacp key 10
  lacp mode active
  lacp enable
  no shutdown
exit
interface mlt 10
  smlt
  lacp enable
exit
vlan members add 100 1/1 portmember`
        },
        {
          title: 'Audit vIST Sync, Virtual B-MAC Advertisement & SMLT Trunk State',
          platform: 'Extreme Fabric Engine 9.1 / 9.4 (Read-Only)',
          code: `show virtual-ist
show smlt mlt
show mlt 10
show lacp
show isis spbm
show isis spbm unicast-fib | include 02:bb`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show virtual-ist` reports `Status: UP` with `Peer IP: 10.255.252.2` over VLAN `4000` (I-SID `104000`); `show smlt mlt` confirms `MLT 10 Admin: smlt / Current: smlt`; `show isis spbm unicast-fib` shows shared Virtual B-MAC `02:bb:00:01:00:01` reachable across both vIST peers for active-active ECMP.',
      comparisonTable: {
        title: 'Multi-Chassis Redundancy: Fabric Connect SMLT/vIST vs EXOS MLAG vs Cisco vPC',
        headers: ['Feature', 'Fabric Engine SMLT + vIST', 'Switch Engine (EXOS) MLAG', 'Cisco Nexus vPC'],
        rows: [
          ['Inter-Switch Link', 'Virtual over SPBM IS-IS (`vIST`) — zero dedicated IST ports needed', 'Dedicated physical LACP `ISC` + out-of-band `alternate-ip`', 'Dedicated physical `vPC Peer-Link` + `Peer-Keepalive`'],
          ['Remote Core Path Selection', 'Shared `smlt-virtual-bmac` in IS-IS ECMP', 'Standard L2/L3 routing or STP/LACP per-switch', 'vPC Primary/Secondary + anycast VTEP (EVPN)'],
          ['Max Peers', '2 peers per vIST cluster', '2 peers per MLAG pair', '2 peers per vPC domain'],
          ['Loop Avoidance', 'SPBM hardware RPFC + SMLT split-horizon rules', 'ISC split-horizon + STP/ELRP', 'vPC loop avoidance rule (never forward peer-link -> vPC leg)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'One SMLT leg on a downstream Switch Engine access switch carries traffic while the second leg stays blocked (`Admin: smlt / Current: unresolved`)',
          causes: [
            '`virtual-ist` peering is `DOWN` (`vlan 4000` I-SID mismatch or missing `peer-ip` reachability), causing SMLT to fall back to unresolved/single-leg mode.',
            'Mismatched `smlt-virtual-bmac` or swapped `smlt-peer-system-id` between Peer A and Peer B.'
          ],
          resolution: [
            'Run `show virtual-ist`, `show isis spbm`, and `show smlt mlt` on both peers to verify `vIST Status: UP`, identical `smlt-virtual-bmac`, and reciprocal `smlt-peer-system-id`.'
          ]
        },
        {
          symptom: 'Single-homed orphan server plugged only into vIST Peer A loses reachability during Peer A NNI maintenance',
          causes: [
            'Orphan port has no second leg to Peer B; when Peer A loses its SPBM uplinks, traffic arriving on Peer B cannot cross to Peer A unless a surviving NNI/vIST path exists between Peer A and Peer B.'
          ],
          resolution: [
            'Audit `show mlt` vs single-attached UNI ports before draining Peer A; migrate critical hosts to dual-homed LACP SMLT and maintain a direct redundant NNI link between vIST peers.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does Virtual IST (vIST) eliminate the dedicated inter-switch trunk cables required by legacy IST or Switch Engine MLAG?',
          a: 'Legacy IST and EXOS MLAG require dedicated point-to-point ports exclusively between the two aggregation switches. Fabric Engine **vIST** establishes peer control synchronization over an IP interface mapped to an SPBM L2 VSN (`virtual-ist peer-ip ... vlan ...`) while advertising a shared `smlt-virtual-bmac` into IS-IS—meaning control and failover traffic use the existing SPBM NNI fabric directly.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must every vIST cluster pair inside the same IS-IS SPBM area configure a unique `smlt-virtual-bmac`?',
          a: 'Remote BEBs forward Ethernet frames destined to any SMLT-attached MAC toward that cluster’s `smlt-virtual-bmac`. If two different vIST pairs share the same Virtual B-MAC, IS-IS calculates conflicting shortest-path trees to identical B-MAC destinations, misrouting and blackholing tenant traffic across clusters.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Build a Dual-BEB vIST Pair with Shared Virtual B-MAC & SMLT Verification',
        objectives: [
          'Establish `virtual-ist` synchronization over an SPBM L2 VSN (`vlan 4000` / I-SID `104000`).',
          'Confirm `show smlt mlt` reports `Current: smlt` and inspect shared Virtual B-MAC ECMP entries.'
        ],
        steps: [
          'Configure unique `sys-id`s on Peer A and Peer B, assign identical `smlt-virtual-bmac 02:bb:00:01:00:01`, and cross-point `smlt-peer-system-id`.',
          'Create `vlan 4000` (`i-sid 104000`) and enable `virtual-ist peer-ip ... vlan 4000`; verify `show virtual-ist` shows `UP`.',
          'Configure `mlt 10` with `smlt` + `lacp enable` on both peers and validate `show smlt mlt` before and after testing one leg down.'
        ]
      },
      references: [
        { label: 'Extreme Fabric Engine 9.4 User Guide — SMLT & Virtual IST (vIST)', url: 'https://documentation.extremenetworks.com/FabricEngine/SW/940/' },
        { label: 'Extreme Fabric Engine User Guide — SMLT Current State Verification', url: 'https://documentation.extremenetworks.com/FABRICENGINE/SW/88/FabricEngineUserGuide/GUID-B4024197-F16E-4F04-A7A1-D0816258A4D8.shtml' }
      ]
    }
  );

  // ===========================================================================
  // 10. extreme-voss-spbm-multicast
  // ===========================================================================
  addTopic(
    CAT_VOSS,
    SUB_VOSS_OPS,
    {
      id: 'extreme-voss-spbm-multicast',
      title: 'Fabric Connect IP Multicast Over SPBM: Zero-PIM SPT Trees, Tandem vs Head-End Replication',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Deliver sub-second IP multicast (CCTV, healthcare imaging, financial feeds) across Layer 2 and Layer 3 VSNs using native IS-IS SPBM Data I-SIDs—comparing Tandem ASIC branching vs Head-End replication without PIM-SM or RPs.',
      tags: ['Fabric-Engine', 'VOSS', 'SPBM-Multicast', 'No-PIM', 'Tandem', 'Head-End', 'IGMP', 'Data-ISID'],
      overview: 'Traditional enterprise multicast demands complex **PIM-SM**, **Rendezvous Points (RPs)**, **Anycast-RP / MSDP**, and shared-to-SPT cutover timers (`RPT -> SPT`) that notoriously drop video frames during core link failures. Fabric Connect eliminates PIM completely inside the fabric: ingress BEBs bind active `(S, G)` streams to dynamic **Data I-SIDs** in IS-IS, egress BEBs join strictly when local hosts send IGMP Reports, and IS-IS computes optimal **Shortest-Path Trees (SPTs)** directly from source to interested receivers—with **Tandem Replication** branching inside core ASICs or **Head-End Replication** when traversing IP/WAN tunnels.',
      keyConcepts: [
        {
          term: 'Dynamic Data I-SID Allocation & IS-IS TLV Signaling',
          detail: 'When a multicast sender begins transmitting `(S, G)` on a multicast-enabled VLAN/VRF at Ingress BEB-A, BEB-A allocates a dynamic Data I-SID (range `16,000,000+`, e.g., `16000001`) and floods a compact TLV inside IS-IS announcing `(S, G) -> Data I-SID`. Core BCBs do zero PIM processing—they simply wait for receiver interest.'
        },
        {
          term: 'Receiver-Driven IGMP Pruning & Native Shortest-Path Tree',
          detail: 'Only when an endpoint behind Egress BEB-C sends an IGMPv2/v3 Join (`Report`) for group `G` does BEB-C advertise receiver interest in that Data I-SID back into IS-IS. Every intermediate switch programs hardware multicast FIB entries (`show isis spbm multicast-fib`) exclusively along the shortest path between BEB-A and BEB-C—zero unwanted flooding!'
        },
        {
          term: 'Tandem Replication vs Head-End Replication',
          detail: 'In **Tandem Mode** (`multicast-mode tandem`, the campus/LAN default), intermediate BCB switches replicate packets in ASIC hardware only at branch points—consuming just **one copy** per shared core link regardless of receiver count. In **Head-End Mode**, the ingress BEB replicates separate unicast-encapsulated copies to each receiver BEB (used across L3 Fabric Extend / VXLAN IP networks that cannot switch native SPB multicast B-MACs).'
        },
        {
          term: 'Layer 2 Same-VLAN vs Layer 3 Routed SPB Multicast (`mvpn`)',
          detail: 'Within a single L2 VSN, enable `ip igmp snooping` + `ip igmp snoop-spb` (and one IGMP Snooping Querier) on the VLAN. Across different VLANs (L3 GRT or L3 VSN), enable `ip spb-multicast enable` on the source/receiver VLAN SVIs and `mvpn` inside `router vrf` so IS-IS routes multicast cleanly across subnets without PIM!'
        }
      ],
      architectureDetails: [
        'IGMP Querier Mandatory Requirement: Even though SPBM replaces PIM across the core, Layer 2 edge VLANs still depend on an active **IGMP Querier** (`ip igmp snooping-querier` on at least one BEB SVI or dedicated querier IP) to keep receiver membership timers alive! Without a Querier, streams play for 2–4 minutes upon initial Join and silently age out across the fabric.',
        'PIM-to-SPB Border Interworking (`PIM-GW`): When connecting an SPBM Fabric Connect core to a legacy Cisco/Aruba PIM-SM campus or external multicast feed, run PIM-SM ONLY on the border BEB facing the external router—redistributing external `(S, G)` streams seamlessly into/out of SPBM Data I-SIDs without spreading PIM across core switches.',
        'Preconditions & Operational Risk Warning: Before enabling `spbm 1 multicast enable` under `router isis`, ensure `spbm` hardware multicast resources are available (check `show sys software` / platform limits) and avoid leaving `unknown-multicast flood` unchecked on bandwidth-constrained edge links during commissioning. Note that switching `multicast-mode` between `tandem` and `head-end` impacts live multicast tree forwarding briefly while FIB entries reprogram.',
        'Deterministic Rollback Procedure: Record `show isis spbm multicast-fib` and `show ip igmp group` before modifying multicast scopes. If a new L3 `ip spb-multicast` VLAN triggers unexpected replication across a Fabric Extend WAN link, disable `no ip spb-multicast enable` on the specific edge VLAN interface or apply an IGMP access policy, immediately pruning the Data I-SID from WAN links while preserving unicast L2/L3 VSN traffic.'
      ],
      cliConfigs: [
        {
          title: 'Enable SPBM Native Multicast (Tandem Mode), L2 IGMP Querier & L3 VSN MVPN',
          platform: 'Extreme Fabric Engine 9.1 / 9.4',
          code: `configure terminal
# 1. Enable SPBM Multicast Globally in IS-IS (Tandem ASIC Replication)
router isis
  spbm 1 multicast enable
  spbm 1 multicast-mode tandem
exit

# 2. L2 VSN Multicast VLAN with IGMP Snooping & Querier
vlan create 200 type port-mstprstp 0
vlan i-sid 200 102000
interface vlan 200
  ip address 10.200.0.2/24
  ip igmp snooping
  ip igmp snoop-querier
  ip igmp snoop-querier-addr 10.200.0.2
  ip spb-multicast enable
exit

# 3. Enable Multicast Routing Inside L3 VSN (MVPN without PIM)
router vrf CORP_PROD
  mvpn enable
exit`
        },
        {
          title: 'Verify SPBM Multicast Data I-SIDs, SPT Trees & Receiver Membership',
          platform: 'Extreme Fabric Engine 9.1 / 9.4 (Read-Only)',
          code: `show isis spbm multicast-fib
show isis spbm multicast-fib summary
show ip igmp group
show ip igmp interface
show ip igmp sender
show ip mroute vrf CORP_PROD
# Trace exact multicast SPT hops across SPBM core:
# l2 tracetree vlan 4051 i-sid 16000001`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show ip igmp sender` records the publisher `(10.200.0.50, 239.20.1.10)` assigned Data I-SID `16000001`; `show isis spbm multicast-fib` confirms intermediate BCBs program forwarding branches ONLY toward BEBs reporting active `show ip igmp group` listeners—delivering sub-second stream recovery on link failover with zero PIM states.',
      troubleshooting: [
        {
          symptom: 'CCTV multicast video plays cleanly right after camera/viewer start, then blacks out ~260 seconds later across the SPB fabric',
          causes: [
            'No active IGMP Querier exists on the receiver or source VLAN (`ip igmp snoop-querier` omitted), so initial unsolicited IGMP Reports expire after the default Group Membership Interval (260s).'
          ],
          resolution: [
            'Inspect `show ip igmp interface` to check `Querier` address; enable `ip igmp snoop-querier` (and `snoop-querier-addr`) on the primary BEB SVI and confirm `show ip igmp group` timers refresh every 125 seconds.'
          ]
        },
        {
          symptom: 'High-bitrate multicast stream saturates a Fabric Extend L3 IP WAN link even though only one remote site joined',
          causes: [
            'Tandem vs Head-End replication mismatch across L3 Fabric Extend IP tunnels, OR multiple receivers across remote sites forced ingress Head-End replication without filtering.'
          ],
          resolution: [
            'Run `show isis spbm multicast-fib` and `show ip igmp group` to inspect remote Data I-SID subscribers; configure `head-end` on WAN-constrained topologies only where required and enforce IGMP group access policies at edge UNI ports.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does Extreme Fabric Connect deliver inter-VLAN IP multicast across a campus without configuring PIM-SM, Rendezvous Points, or MSDP?',
          a: 'When an ingress BEB receives a multicast stream `(S, G)`, it assigns a dynamic Data I-SID (`16M+`) and advertises it in IS-IS. Remote BEBs that receive an IGMP Join advertise receiver interest in that Data I-SID back into IS-IS, allowing SPBM to program hardware Shortest-Path Trees (SPTs) directly from source BEB to receiver BEBs using the single IS-IS control plane.',
          difficulty: 'Principal'
        },
        {
          q: 'When should an architect choose Tandem replication vs Head-End replication in SPBM multicast?',
          a: 'Use **Tandem replication** across native Ethernet/SPB NNI campuses so core BCB switches replicate multicast frames in ASIC hardware at branching nodes—sending only one stream per core link. Use **Head-End replication** when extending SPBM across third-party L3 IP/VXLAN WAN infrastructure (`Fabric Extend`) that cannot natively switch SPBM multicast B-MACs.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Commission Zero-PIM SPBM Multicast & Trace a Data I-SID Tree with `l2 tracetree`',
        objectives: [
          'Observe dynamic Data I-SID assignment when an ingress multicast publisher starts.',
          'Validate selective SPT pruning and `ip igmp snoop-querier` timer renewal.'
        ],
        steps: [
          'Enable `spbm 1 multicast enable` (`tandem`) in `router isis` and configure VLAN `200` (`i-sid 102000`) with `ip igmp snooping`, `ip igmp snoop-querier`, and `ip spb-multicast enable`.',
          'Start a low-rate test sender on BEB-1 (`239.20.1.10`) with zero receivers and confirm `show isis spbm multicast-fib` builds no unnecessary remote branches.',
          'Join `239.20.1.10` on BEB-3, verify `show isis spbm multicast-fib` shows the active branch, and trace the tree via `l2 tracetree`.'
        ]
      },
      references: [
        { label: 'Extreme Fabric Engine 9.4 User Guide — IP Multicast Over SPBM', url: 'https://documentation.extremenetworks.com/FabricEngine/SW/940/' },
        { label: 'Extreme Fabric Engine Command Reference — `show isis spbm multicast-fib`', url: 'https://documentation.extremenetworks.com/Fabric%20Engine%20v9.4%20Command%20References/Switch_Operating_Systems/VOSS_and_Fabric_Engine/fabric_engine_cli_commands_reference/User_EXEC/show_isis_spbm_multicast_fib.shtml' }
      ]
    }
  );

  // ===========================================================================
  // 11. extreme-voss-fabric-attach-extend
  // ===========================================================================
  addTopic(
    CAT_VOSS,
    SUB_VOSS_OPS,
    {
      id: 'extreme-voss-fabric-attach-extend',
      title: 'Fabric Attach (FA) Dynamic Edge Signaling & Fabric Extend (FE) L2/L3 Over IP/WAN VXLAN',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Automate Switch Engine / AP edge VLAN-to-I-SID provisioning using authenticated LLDP Fabric Attach, and stretch SPBM fabrics over third-party Metro-E or L3 IP/WAN links via Fabric Extend VXLAN tunnels.',
      tags: ['Fabric-Engine', 'Switch-Engine', 'Fabric-Attach', 'Fabric-Extend', 'LLDP', 'VXLAN', 'WAN'],
      overview: 'Extreme solves the two toughest SPB boundary problems with **Fabric Attach (FA)** and **Fabric Extend (FE)**. **Fabric Attach** eliminates manual VLAN/I-SID trunk provisioning on access closets by letting Switch Engine edge switches, Wi-Fi APs, and cameras signal required `C-VLAN <-> I-SID` bindings dynamically over LLDP TLVs to an upstream Fabric Engine BEB. **Fabric Extend** stretches an SPBM IS-IS fabric across non-SPB third-party networks—either at Layer 2 (`0x88a8` / `0x8100` carrier circuits) or encapsulated inside **IP/UDP VXLAN tunnels (`UDP 4789`)** over routed WAN/MPLS/SD-WAN links.',
      keyConcepts: [
        {
          term: 'Fabric Attach Roles (Server, Proxy, Client) & HMAC Auth',
          detail: 'The upstream Fabric Engine BEB acts as **FA Server** (`fa` enabled on UNI port/MLT); intermediate Switch Engine aggregation acts as **FA Proxy**; access switches/APs act as **FA Client**. Always enable `fa message-authentication` (shared HMAC key) between FA Server and FA Proxy/Client—without authentication, any rogue laptop injecting LLDP FA TLVs could attach itself to an arbitrary corporate I-SID!'
        },
        {
          term: 'Zero-Touch Edge Provisioning (`fa` + NetLogin/XIQ NAC)',
          detail: 'When a badge-reader camera or user authenticates on a Switch Engine `5420` access port via 802.1X/MAB (`Policy Profile` VLAN 140 + `I-SID 101400`), the `5420` sends an LLDP FA Assignment request upstream. The Fabric Engine BEB dynamically creates/maps VLAN 140 to I-SID `101400` on the uplink MLT—removing static trunk pruning toil!'
        },
        {
          term: 'L2 Fabric Extend vs L3 Fabric Extend (VXLAN Tunneling)',
          detail: '**L2 Fabric Extend** runs native SPBM `0x8100`/`0x88a8` frames across a provider L2 Metro-E circuit (`mtu >= 1950`). **L3 Fabric Extend** creates `logical-intf isis <id>` with `dest-ip <remote-beb-ip>` (sourcing from a GRT `loopback`/routed port) that encapsulates SPB MAC-in-MAC frames inside standard **IP/UDP VXLAN (`UDP 4789`)** packets—crossing any third-party L3 router, MPLS VPN, or IPsec tunnel!'
        },
        {
          term: 'Fabric Extend MTU, Fragmentation & QoS Caveats',
          detail: 'Wrapping Ethernet + 802.1ah MAC-in-MAC (22B) + VXLAN/UDP/IP (50B) adds **~72 bytes** of encapsulation overhead! Over standard 1500B WAN links, set `ip-tunnel` fragmentation / DF-bit policy carefully (`tunnel-source` MTU / `isis logical-intf` TCP MSS clamping on user gateways) or negotiate >= `1600B–1950B` WAN MTU with your carrier to avoid silent large-frame blackholes.'
        }
      ],
      architectureDetails: [
        'Fabric Attach Security Guardrail: Never deploy `fa` without `fa message-authentication` on user-facing UNI closets! Furthermore, on sensitive ports where only APs or Switch Engine uplinks should speak FA, restrict `fa` to designated trunk ports rather than desktop ports, and inspect `show fa assignment` regularly for unexpected requests.',
        'L3 Fabric Extend Control-Plane Isolation: The underlay IP address used by `logical-intf isis` (`tunnel source` -> `dest-ip`) MUST live in a dedicated routed WAN/tunnel VRF or GRT underlay that is **never advertised back inside the overlay SPBM IS-IS**—if the tunnel destination IP becomes reachable via the tunnel itself, recursive routing immediately collapses the IS-IS adjacency!',
        'Preconditions & Operational Risk Warning: Before deploying Fabric Attach, verify LLDP is globally enabled on both Switch Engine and Fabric Engine nodes and confirm `fa` authentication keys match identically. Before activating L3 Fabric Extend across a WAN, test path MTU (`ping -s 1472` vs `1572` DF) and confirm firewall/ACL permits **UDP port 4789** (VXLAN) bidirectionally between BEB tunnel endpoints.',
        'Deterministic Rollback Procedure: To roll back an unstable FA dynamic binding, disable `no fa` on the specific UNI port/MLT and revert to static `vlan members add <vid> <port>` + `vlan i-sid`. To roll back a flapping L3 Fabric Extend WAN tunnel, run `no isis enable` on the `logical-intf isis <id>` interface without touching local campus NNI interfaces.'
      ],
      cliConfigs: [
        {
          title: 'Configure Authenticated Fabric Attach (Fabric Engine Server + Switch Engine Client)',
          platform: 'Fabric Engine 9.1+ (BEB Server) & Switch Engine 32.7+ (FA Client)',
          code: `# === PART A: Fabric Engine (VOSS) BEB — FA Server on SMLT Uplink ===
configure terminal
fa
interface mlt 10
  fa
  fa message-authentication
  fa authentication-key "<FA-AUTH-KEY>"
exit
# Verify discovered neighbors & dynamic I-SID bindings:
# show fa elements
# show fa assignment

# === PART B: Switch Engine (EXOS) Access Switch — FA Client ===
enable lldp ports 49-50
enable fabric-attach
configure fabric-attach ports 49-50 authentication enable
configure fabric-attach ports 49-50 authentication key "<FA-AUTH-KEY>"
# Map local VLAN 140 dynamically to I-SID 101400 via LLDP FA:
configure fabric-attach vlan CORP_VOICE nsi 101400
# Verify: show fabric-attach elements / show fabric-attach assignment`
        },
        {
          title: 'Configure L3 Fabric Extend (SPBM Over IP/UDP VXLAN WAN Tunnel)',
          platform: 'Extreme Fabric Engine 9.1 / 9.4',
          code: `configure terminal
# Underlay WAN Routed Interface + Loopback Source
interface loopback 10
  ip address 1 198.51.100.11/32
exit
# Static/BGP Underlay route to remote BEB tunnel endpoint (MUST NOT enter SPBM!)
ip route 198.51.100.22 255.255.255.255 192.0.2.1

# Create Logical IS-IS Tunnel Over VXLAN (UDP 4789)
logical-intf isis 1
  dest-ip 198.51.100.22
  ipsec disable
  isis
  isis spbm 1
  isis l1-metric 100
  isis enable
exit

# Verification:
# show isis logical-interfaces
# show isis adjacencies
# show ip tunnel`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show fa elements` on the BEB lists the downstream Switch Engine access switch as `FA-Client` (`Auth: Pass`); `show fa assignment` shows VLAN `140 <-> I-SID 101400` in state `Accepted`. On the WAN border BEB, `show isis logical-interfaces` confirms `logical-intf 1` (`dest-ip 198.51.100.22`) `UP`, forming a Level-1 SPBM adjacency over UDP 4789.',
      troubleshooting: [
        {
          symptom: 'Switch Engine edge switch appears in `show fa elements`, yet `show fa assignment` shows `Rejected` or stays empty for VLAN 140',
          causes: [
            'Mismatched `fa authentication-key` or `message-authentication` enabled on one side only.',
            'I-SID `101400` already statically bound to a conflicting local VLAN on the BEB, or standalone FA proxy mode is misconfigured.'
          ],
          resolution: [
            'Verify matching authentication key (`show fa interface` on VOSS, `show fabric-attach` on EXOS) and confirm VLAN 140 does not clash with an existing local static `vlan i-sid` mapping.'
          ]
        },
        {
          symptom: 'L3 Fabric Extend `logical-intf isis 1` comes up briefly, then flaps continuously (`INIT <-> UP`) and drops large application flows',
          causes: [
            'Recursive routing: the remote tunnel endpoint IP (`198.51.100.22`) was accidentally redistributed into SPBM IS-IS, causing the tunnel to route inside itself!',
            'WAN firewall blocks UDP `4789` or drops fragmented >1500B VXLAN-encapsulated IS-IS IIH packets.'
          ],
          resolution: [
            'Exclude the tunnel underlay subnet/loopback from `router isis -> redistribute` completely, verify `show ip route 198.51.100.22` points via the physical WAN gateway, and validate WAN UDP 4789 + MTU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must `fa message-authentication` always be enabled on Fabric Attach UNI ports facing access switches or APs?',
          a: 'Fabric Attach relies on unencrypted LLDP frames by default. Without HMAC authentication (`fa message-authentication`), an unauthorized endpoint plugged into an access port could craft fake LLDP FA Assignment TLVs requesting attachment to privileged corporate or OT I-SIDs (`vlan <-> i-sid`), bypassing static segmentation.',
          difficulty: 'Principal'
        },
        {
          q: 'What causes a recursive routing meltdown on an L3 Fabric Extend VXLAN tunnel, and how do you prevent it architecturally?',
          a: 'If the underlay tunnel destination IP (`198.51.100.22`) is accidentally redistributed into the SPBM overlay (`redistribute direct`), once the IS-IS tunnel comes up, the BEB learns a preferred overlay route to `198.51.100.22` through the tunnel itself—collapsing the tunnel immediately in an infinite loop. Always isolate the tunnel underlay IP inside a separate VRF/static underlay scope never redistributed into SPBM.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Authenticated Fabric Attach Signaling & L3 Fabric Extend Underlay Isolation',
        objectives: [
          'Observe dynamic `C-VLAN <-> I-SID` attachment via LLDP FA with HMAC authentication.',
          'Validate L3 Fabric Extend `logical-intf isis` adjacency and recursive-route prevention.'
        ],
        steps: [
          'Enable `fa` + `fa message-authentication` between a Fabric Engine BEB MLT and a Switch Engine FA client; request `nsi 101400` and verify `show fa assignment` = `Accepted`.',
          'Simulate a key mismatch on one side and observe `Rejected` / auth failure behavior, then restore matching keys.',
          'Verify `logical-intf isis 1` underlay route (`show ip route <dest-ip>`) uses the physical WAN next-hop and is absent from `show isis spbm ip-unicast-fib`.'
        ]
      },
      references: [
        { label: 'Extreme Fabric Engine 9.4 User Guide — Fabric Attach & Fabric Extend', url: 'https://documentation.extremenetworks.com/FabricEngine/SW/940/' },
        { label: 'Extreme Fabric Engine Command Reference — `show fa assignment`', url: 'https://documentation.extremenetworks.com/Fabric%20Engine%20v9.2%20Command%20References/Switch_Operating_Systems/VOSS_and_Fabric_Engine/fabric_engine_cli_commands_reference/User_EXEC/show_fa_assignment.shtml' }
      ]
    }
  );

  // ===========================================================================
  // 12. extreme-campus-to-fabric-migration
  // ===========================================================================
  addTopic(
    CAT_VOSS,
    SUB_VOSS_OPS,
    {
      id: 'extreme-campus-to-fabric-migration',
      title: 'Phased Migration From Legacy STP/VLAN Campus to Extreme Fabric Connect With Minimal Downtime',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Execute a zero-big-bang migration from legacy STP/MSTP/OSPF/VRRP campus cores to Fabric Connect SPBM—managing L2 loop boundaries, Universal Hardware persona flips, and subnet-by-subnet gateway cutovers.',
      tags: ['Migration', 'STP-to-SPB', 'Fabric-Connect', 'Dual-Persona', 'Fabric-Attach', 'Cutover'],
      overview: 'Migrating a live 24/7 hospital, university, or manufacturing campus from legacy Spanning Tree + VLANs + OSPF/VRRP to **Extreme Fabric Connect (SPBM)** cannot happen via a single-night forklift cutover. Extreme’s **Universal Hardware** (`5420`/`5520`/`5720`/`7520`) and **Fabric Attach / C-VLAN UNI** boundaries enable a phased **parallel core + wave-by-wave access & gateway cutover**: build the SPBM core completely isolated first, bridge VLANs safely across **one single controlled L2 handoff** (blocking STP BPDUs from entering SPB), migrate access closets via FA or persona conversion, and cut over Layer 3 gateways subnet-by-subnet.',
      keyConcepts: [
        {
          term: 'Phase 0: I-SID / Nickname Registry & STP Audit',
          detail: 'Before touching hardware, freeze an authoritative IP/VLAN/I-SID registry (`VLAN 100 -> I-SID 100100`, `VRF CORP -> I-SID 500010`), allocate unique SPBM `nick-name`s and `smlt-virtual-bmac`s, and map every existing STP root, VRRP VIP, DHCP relay (`ip helper`), and single-homed orphan device.'
        },
        {
          term: 'Phase 1: Parallel SPBM Core & Single Controlled L2 Interconnect',
          detail: 'Stand up the new Fabric Engine `5720`/`7520` SPBM core (`B-VLANs 4051/4052`, `vIST`, `SMLT`) in parallel. Connect it to the legacy STP core via **ONE single L2 SMLT/MLT handoff** carrying L2 VSN C-VLANs—NEVER connect two independent bridge links between the legacy STP core and two separate SPB BEBs simultaneously without MSTP/loop isolation, or SPBM will transparently bridge BPDUs into a campus-wide loop!'
        },
        {
          term: 'Phase 2: Access Closet Wave Migration (Fabric Attach vs Persona Conversion)',
          detail: 'Option A (**Zero-Interrupt Hybrid**): Keep `5420`/`5520` edge closets in Switch Engine mode and re-patch uplinks onto the new Fabric Engine core with **Fabric Attach** enabled. Option B (**Full Dual-Persona Flip**): Pre-stage spare `5420`/`5520` switches converted to Fabric Engine (`boot` into VOSS persona) and swap closets wave-by-wave.'
        },
        {
          term: 'Phase 3: Subnet-by-Subnet L3 Gateway & ARP Cutover',
          detail: 'Because L2 VSN stretches each VLAN cleanly between legacy core and SPBM core during transition, move Layer 3 routing **one subnet at a time**: configure the target SVI (`RSMLT` + `L3 VSN` + DHCP relay) shut down on the SPBM core, test L2 VSN connectivity, shut the legacy core SVI, bring up the SPBM SVI (`no shutdown`), send gratuitous ARP, and shift OSPF/BGP Northbound prefix preference.'
        }
      ],
      architectureDetails: [
        'The #1 Migration Catastrophe (Dual L2 Bridge Loop): If an SPBM L2 VSN (`I-SID 100100`) bridges VLAN 100 to Legacy Switch A at Site 1 AND simultaneously bridges VLAN 100 to Legacy Switch B at Site 2 while Switch A and Switch B are still linked by legacy STP trunks, SPBM acts like an invisible wire—**if the SPBM UNI port drops or alters BPDUs, a massive L2 loop forms between legacy STP and SPBM!** Always enforce **strict single-point L2 interconnect** per VLAN during coexistence (and enable `bpdu-guard` / `elrp` on access edges).',
        'MTU & Fragmentation Readiness During Coexistence: Keep legacy core links at standard MTU where needed, while setting SPBM NNI core links to `1950+` (`9600` jumbo) so 802.1ah headers never fragment bridged legacy frames.',
        'Preconditions & Operational Risk Warning: Never begin a live gateway cutover without verifying (1) DHCP relay reachability from the new SPBM L3 VSN (`show ip dhcp-relay`), (2) identical firewall/ACL policies on the new border NGFW handoff, and (3) a verified negative test confirming unrelated tenants remain isolated. Keep legacy core switches powered and untouched until the 48-hour post-wave soak passes.',
        'Deterministic Rollback Procedure: During Phase 3 subnet gateway cutover, rollback takes **<60 seconds**: execute `shutdown` on the new SPBM `interface vlan <vid>` SVI, execute `no shutdown` on the legacy core SVI, clear ARP on firewall/gateway (`clear arp`), and confirm OSPF/BGP restores the legacy core prefix—leaving every access closet forwarding via the bridged L2 VSN without touching cabling.'
      ],
      cliConfigs: [
        {
          title: 'Phase 1/3 Coexistence Bridge: Single SMLT Interconnect & Pre-Staged L3 Gateway Cutover',
          platform: 'Extreme Fabric Engine 9.1 / 9.4 (New SPBM Core BEB)',
          code: `configure terminal
# 1. Pre-stage L2 VSN for Legacy VLAN 100 across single SMLT Interconnect (MLT 50)
vlan create 100 type port-mstprstp 0
vlan i-sid 100 100100
vlan members add 100 1/45 portmember
# Enable STP/BPDU protection ONLY on the legacy UNI bridge port (NEVER on NNI!)
interface mlt 50
  smlt
  lacp enable
exit

# 2. Pre-stage New SPBM SVI + RSMLT + DHCP Relay (Keep ADMIN DOWN until cutover!)
interface vlan 100
  vrf CORP_PROD
  ip address 10.100.0.2/24
  ip rsmlt
  ip dhcp-relay
  shutdown
exit
ip dhcp-relay fwd-path 10.100.0.2 10.10.50.100 enable vrf CORP_PROD`
        },
        {
          title: 'Cutover Window Validation & 60-Second Rollback Verification Commands',
          platform: 'Extreme Fabric Engine 9.1 / 9.4',
          code: `# === During Cutover Window (After Legacy SVI Shutdown) ===
# interface vlan 100 -> no shutdown
show ip interface vrf CORP_PROD
show ip rsmlt
show ip route vrf CORP_PROD 10.100.0.0/24
show isis spbm ip-unicast-fib id 500010
show ip dhcp-relay counters
show vlan mac-address-entry 100

# === INSTANT <60s ROLLBACK IF GATEWAY CUTOVER FAILS ===
# interface vlan 100 -> shutdown
# (Re-enable legacy core SVI immediately)`
        }
      ],
      expected: 'Simulated evidence (offline lab model): Before gateway cutover, hosts in VLAN `100` moved onto SPBM access closets continue routing cleanly via the bridged L2 VSN (`I-SID 100100`) to the legacy core SVI. At cutover, shutting the legacy SVI and running `no shutdown` on the SPBM `interface vlan 100` transitions default gateway forwarding to `RSMLT` + `L3 VSN 500010` within 2 seconds with DHCP relay counters incrementing cleanly.',
      troubleshooting: [
        {
          symptom: 'High CPU and broadcast storm hit the legacy STP core seconds after connecting a second Fabric Engine BEB to the legacy distribution switch',
          causes: [
            'Two separate SPBM BEBs both bridged the same L2 VSN VLAN (`100`) into two different points of the legacy STP topology while filtering or dropping STP BPDUs across the SPBM I-SID—creating an unblocked L2 loop!'
          ],
          resolution: [
            'Immediately shut down the second interconnect port so ONLY ONE logical SMLT/MLT handoff links the legacy STP core to the SPBM core for any migrating VLAN.',
            'Verify `show vlan i-sid` and confirm legacy access closets cut over cleanly one-by-one rather than creating parallel legacy+SPBM L2 rings.'
          ]
        },
        {
          symptom: 'Clients on a newly cut-over SPBM VLAN can ping their new `RSMLT` gateway (`10.100.0.1`), yet new laptops fail DHCP renewal',
          causes: [
            'DHCP helper (`ip dhcp-relay fwd-path`) was omitted on the new Fabric Engine SVI, or the DHCP server VRF/return route via the new L3 VSN border firewall was not yet permitted.'
          ],
          resolution: [
            'Check `show ip dhcp-relay counters` and `show ip route vrf CORP_PROD 10.10.50.100`; verify relay path and firewall return route—or execute the 60s SVI rollback if unresolved inside the change budget.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can connecting TWO separate Fabric Engine BEBs to a legacy Spanning Tree campus core during migration trigger a massive Layer 2 loop if BPDUs are not handled carefully?',
          a: 'By default, SPBM C-VLAN UNI ports drop or do not transparently propagate legacy STP BPDUs across an L2 VSN unless explicitly configured (such as T-UNI). If two separate BEBs both attach VLAN 100 into a legacy STP network that still has legacy inter-switch links up, SPBM bridges customer data frames transparently across the fabric while hiding STP BPDUs—preventing STP from seeing the loop and triggering an instant broadcast storm. Always bridge each migrating VLAN across **one single SMLT/MLT interconnect** between legacy and SPBM.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Extreme Universal Hardware (`5420`/`5520`) paired with Fabric Attach cut migration downtime compared to ripping out edge switches?',
          a: 'Enterprises can migrate in two non-disruptive stages: first migrate only the core to Fabric Engine and re-home existing `5420`/`5520` Switch Engine closets via **Fabric Attach** (eliminating manual core VLAN plumbing), and later convert those exact same `5420`/`5520` closets from Switch Engine to Fabric Engine persona closet-by-closet during normal maintenance windows with zero new hardware purchase.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Rehearse Zero-Loop L2 VSN Coexistence & 60-Second Subnet Gateway Cutover',
        objectives: [
          'Demonstrate single-handoff L2 VSN bridging between legacy STP and SPBM.',
          'Execute live SVI + DHCP relay cutover and rehearse sub-minute rollback.'
        ],
        steps: [
          'Bridge legacy VLAN 100 onto SPBM `i-sid 100100` across a single SMLT MLT `50`; verify an access endpoint on BEB-2 still pings the legacy core gateway.',
          'Pre-stage SPBM `interface vlan 100` (`shutdown`) with `ip rsmlt` and `ip dhcp-relay`, then execute the timed cutover (shut legacy SVI -> `no shutdown` SPBM SVI) and verify route convergence.',
          'Time the deterministic rollback back to the legacy SVI and verify zero packet loss > 3 seconds.'
        ]
      },
      references: [
        { label: 'Extreme Fabric Engine 9.4 User Guide — Migration & STP Coexistence', url: 'https://documentation.extremenetworks.com/FabricEngine/SW/940/' },
        { label: 'Extreme Universal Switching Dual-Persona Migration Overview', url: 'https://www.extremenetworks.com/support/documentation/fabric-engine' }
      ]
    }
  );

  // ===========================================================================
  // 13. extreme-xiq-onboarding-templates-fw
  // ===========================================================================
  addTopic(
    CAT_XIQ,
    SUB_XIQ,
    {
      id: 'extreme-xiq-onboarding-templates-fw',
      title: 'ExtremeCloud IQ (XIQ) Onboarding, Device Templates, Network Policies & Staged Firmware Rollout',
      level: 'Senior',
      studyTime: '2h',
      reviewDate: '2026-12-17',
      designBrief: 'Automate Zero-Touch onboarding via Redirector/DHCP Option 43, standardize Universal Switch Engine vs Fabric Engine templates in XIQ Network Policies, avoid Supplemental CLI drift, and enforce canary firmware rollouts.',
      tags: ['ExtremeCloud-IQ', 'XIQ', 'Onboarding', 'Templates', 'Network-Policy', 'Firmware', 'IQAgent'],
      overview: '**ExtremeCloud IQ (XIQ)** manages Switch Engine (`5320`/`5420`/`5520`), Fabric Engine (`5520`/`5720`/`7520`), and Wi-Fi 6E/7 APs from one cloud control plane. Day-0 switches reach XIQ via **Cloud Redirector (`redirector.extremecloudiq.com`)**, **DHCP Option 43**, or pre-claimed Serial/Service Tag import—establishing outbound TLS (`TCP 443`) via `IQAgent`. Once claimed, **Network Policies** push reusable **Device Templates**, **Port Type Profiles**, and optional **Supplemental CLI** blocks, while **Device Update / Firmware Management** enables pilot-group staging with automatic cloud connectivity revert if a push breaks uplink reachability.',
      keyConcepts: [
        {
          term: 'Zero-Touch Onboarding Paths & Firewall Prerequisites',
          detail: 'Fresh switches/APs query DNS (`redirector.extremecloudiq.com` or regional XIQ instance) over **TCP 443** (plus **UDP/TCP 12222** for legacy CAPWAP if applicable) and require valid **NTP (`UDP 123`)** and **DNS (`53`)**! Clock skew (>few minutes) breaks TLS certificate validation during `IQAgent` handshake silently.'
        },
        {
          term: 'Persona Lock-In During XIQ Universal Onboarding',
          detail: 'When onboarding Universal Hardware (`5420`/`5520`/`5720`), the XIQ **Onboarding Policy** selects the target NOS persona (**Switch Engine** vs **Fabric Engine**) BEFORE applying a Network Policy. Applying a Switch Engine Port Template to a switch booted in Fabric Engine persona fails push validation.'
        },
        {
          term: 'Network Policy Hierarchy: Switch Template -> Port Type -> Overrides -> Supplemental CLI',
          detail: 'Define reusable global **Network Policies** containing wireless SSIDs and **Switch Templates** (mapping ports via LLDP/CDP/802.1X **Port Types** like `AP-Trunk`, `Phone+PC`, `SPBM-NNI`). Use **Device-Level Overrides** sparingly, and treat **Supplemental CLI** as a last-resort escape hatch (since raw CLI snippets bypass XIQ GUI drift validation).'
        },
        {
          term: 'Staged Firmware Rollouts & Auto-Rollback Safety',
          detail: 'XIQ decouples **image upload/staging** from activation and supports **Canary Location Waves** (Test Lab -> Pilot Closet -> Building Waves). If a configuration or firmware push severs the switch’s outbound `IQAgent` connection to XIQ, **Configuration Rollback / Auto-Revert** restores the previous working config automatically after the watchdog timer expires.'
        }
      ],
      architectureDetails: [
        'Never Push Supplemental CLI Blindly Across Mixed Models: Supplemental CLI runs literal OS commands after GUI template rendering. Putting EXOS `configure vlan ...` inside a policy shared with VOSS/Fabric Engine switches, or hardcoding slot/port numbers (`1:49`) on a template shared across 24-port and 48-port models, causes partial configuration commits or device lockout.',
        'Out-of-Band `VR-Mgmt` vs In-Band `VR-Default` IQAgent Routing: On Switch Engine and Fabric Engine cores, explicitly bind `iqagent` to the intended routing context (`VR-Mgmt` if management rides OOB, or `VR-Default` / `CLIP` for in-band) and ensure DNS servers are configured inside that exact VR.',
        'Preconditions & Operational Risk Warning: Before deploying a Network Policy update or firmware push in XIQ across >5 switches, verify (1) valid NTP sync across the site, (2) pre-update configuration backup downloaded in XIQ (`Manage -> Devices -> Actions -> Export Config`), (3) Dual-PSU / MLAG / vIST peer stagger (NEVER reboot both MLAG/vIST peers simultaneously in one XIQ batch!), and (4) enable XIQ **Auto-Rollback on Cloud Loss**.',
        'Deterministic Rollback Procedure: If an XIQ delta push breaks management or access forwarding, allow the automatic XIQ **Auto-Revert** timer (typically 5–10 minutes) to revert the switch locally if cloud reachability was lost; if the switch remains online in XIQ, revert the Network Policy version (`Manage -> Devices -> Delta Audit` / restore pre-change template or Golden Backup) and re-push selectively.'
      ],
      cliConfigs: [
        {
          title: 'Pre-Stage Switch Engine IQAgent DNS, NTP & VR Routing for XIQ Cloud Onboarding',
          platform: 'Extreme Switch Engine 32.7 / 33.x',
          code: `# Ensure valid NTP & DNS in VR-Default (or VR-Mgmt) before claiming in XIQ:
configure ntp server add 10.10.50.10 vr VR-Default
enable ntp
configure dns-client add name-server 10.10.50.11 vr VR-Default

# Point IQAgent explicitly (default uses ExtremeCloud Redirector):
configure iqagent vr VR-Default
enable iqagent

# Verify TLS cloud registration & configuration sync state:
show iqagent
show ntp
show process iqagent`
        },
        {
          title: 'Verify XIQ IQAgent & Configuration Sync State on Fabric Engine (VOSS)',
          platform: 'Extreme Fabric Engine 9.1 / 9.4 (Read-Only + Pre-Flight)',
          code: `configure terminal
application
  iqagent
    enable
  exit
exit
# Read-only verification on Fabric Engine:
show application iqagent
show virtual-service status
show ntp statistics
show logging file | include iqagent`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show iqagent` (Switch Engine) and `show application iqagent` (Fabric Engine) report `Connection State: CONNECTED_TO_CLOUD`, `Redirector: OK`, `Last Sync: Success`, with NTP offset `< 50 ms` and zero Supplemental CLI syntax errors in XIQ `Update Devices -> Audit Log`.',
      troubleshooting: [
        {
          symptom: 'Newly racked 5420 switch has link and DHCP IP, yet remains `Disconnected / Not Onboarded` in ExtremeCloud IQ',
          causes: [
            'Switch clock is stuck at factory default date (e.g., 1970/2020), failing TLS certificate verification against XIQ cloud over TCP 443.',
            'Wrong VR assigned to `iqagent` (`VR-Mgmt` vs `VR-Default`), or corporate firewall inspects/blocks TLS pinning to `redirector.extremecloudiq.com`.',
            'Universal switch booted in Switch Engine while assigned a Fabric Engine XIQ policy without persona conversion.'
          ],
          resolution: [
            'Run `show ntp`, `show time`, and `show iqagent` via console; fix NTP/DNS in the active VR and exempt XIQ redirector/regional endpoints from firewall SSL decryption.'
          ]
        },
        {
          symptom: 'XIQ `Update Devices` push fails halfway with `Supplemental CLI Error` leaving switch config partially applied',
          causes: [
            'A Supplemental CLI object contained a typo, invalid port range (`1:49` pushed to a 24-port `5320-24P`), or EXOS syntax pushed to a Fabric Engine switch.'
          ],
          resolution: [
            'Inspect exact failed command line in XIQ `Device Update -> Audit Details`; scope Supplemental CLI objects strictly by hardware model/OS persona using XIQ Classification Rules, test on a 1-switch Lab Location first, and revert via XIQ Config Backup if needed.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can a factory-fresh Extreme switch with working DHCP, DNS, and permitted outbound TCP 443 still fail to onboard into ExtremeCloud IQ?',
          a: 'Two frequent silent culprits: (1) **Clock skew / missing NTP (`UDP 123`)** causes the switch to reject XIQ’s TLS server certificate as "not yet valid", and (2) **Enterprise SSL/TLS inspection firewalls** intercepting `TCP 443` break XIQ’s strict certificate pinning/mutual TLS check for `IQAgent`.',
          difficulty: 'Senior'
        },
        {
          q: 'What are the operational hazards of heavy Supplemental CLI usage in XIQ Switch Templates, and how do you govern them safely?',
          a: 'Supplemental CLI injects raw text commands outside XIQ’s GUI data model—meaning XIQ cannot validate port-count compatibility across 24p vs 48p models, prevent EXOS vs VOSS syntax clashes, or cleanly reverse deleted lines during template diffs. Keep 95%+ of config in structured GUI **Port Type Profiles**, isolate unavoidable Supplemental CLI behind strict hardware/OS **Classification Rules**, and test every edit in a dedicated Pilot Location before fleet push.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate IQAgent Cloud Prerequisites, Pilot Stagger & Delta Rollback Guardrails',
        objectives: [
          'Verify NTP, DNS, VR routing, and `show iqagent` TLS handshake states.',
          'Design a 3-wave XIQ firmware/template rollout staggering MLAG/vIST peers.'
        ],
        steps: [
          'Configure NTP and DNS on a lab switch, enable `iqagent`, and inspect `show iqagent` state transitions (`CONNECTING` -> `CONNECTED_TO_CLOUD`).',
          'Simulate a Supplemental CLI mismatch in a pilot group and inspect XIQ Audit logs + automatic config rollback behavior.',
          'Document a 3-wave XIQ Firmware Schedule placing MLAG/vIST Peer A and Peer B in separate maintenance waves.'
        ]
      },
      references: [
        { label: 'ExtremeCloud IQ (XIQ) Documentation — Onboarding, Policies & Firmware', url: 'https://www.extremenetworks.com/support/documentation/extremecloud-iq' },
        { label: 'ExtremeCloud IQ User Guide — Switch Engine & Fabric Engine IQAgent Setup', url: 'https://www.extremenetworks.com/support/documentation/switch-engine-32-7-1' }
      ]
    }
  );

  // ===========================================================================
  // 14. extreme-xiq-wireless-rf-6e-7
  // ===========================================================================
  addTopic(
    CAT_XIQ,
    SUB_XIQ,
    {
      id: 'extreme-xiq-wireless-rf-6e-7',
      title: 'ExtremeCloud IQ Wireless: Wi-Fi 6E/7 RF Profiles, Dual-5 GHz SDR, 6 GHz AFC & Roaming Optimization',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Engineer high-density Extreme AP4000/AP5010/AP5020 wireless deployments in XIQ: configure Software-Defined Dual-5 GHz radios, 6 GHz LPI vs Standard Power AFC, WPA3/RNR fast roaming, and channel-plan hygiene.',
      tags: ['ExtremeCloud-IQ', 'XIQ-Wireless', 'Wi-Fi-6E', 'Wi-Fi-7', '6GHz', 'AFC', 'Dual-5GHz', 'AP5020'],
      overview: 'Extreme’s modern AP portfolio (**AP4000 / AP5010** Wi-Fi 6E and **AP5020** Wi-Fi 7) managed by **ExtremeCloud IQ (XIQ)** introduces three transformative RF capabilities alongside classic channel-width tradeoffs: **Software-Defined Radios (SDR)** that convert unneeded 2.4 GHz radios into a second 5 GHz cell; **6 GHz Standard Power with Cloud Automated Frequency Coordination (AFC)** raising outdoor/warehouse EIRP up to 36 dBm; and **Wi-Fi 7 Multi-Link Operation (MLO) + Preamble Puncturing** across 320 MHz channels. Pairing these features with **WPA3**, **Reduced Neighbor Reports (RNR)**, and disciplined cell sizing prevents sticky clients and 6 GHz discovery stalls.',
      keyConcepts: [
        {
          term: 'Dual-5 GHz Software-Defined Radio (SDR) Mode',
          detail: 'In dense lecture halls or offices where 2.4 GHz only needs every 3rd or 4th AP active (only 3 non-overlapping channels `1/6/11`), XIQ dynamically flips the `wifi0` 2.4 GHz radio on intermediate APs into a second **5 GHz radio** (`Dual-5GHz` mode: Low-5 UNII-1 + High-5 UNII-3)—doubling 5 GHz client capacity without co-channel self-interference.'
        },
        {
          term: '6 GHz LPI (30 dBm) vs Standard Power + Cloud AFC (36 dBm)',
          detail: '**Low Power Indoor (LPI)** operates indoors-only at max `5 dBm/MHz` PSD (`<=30 dBm` EIRP across 320 MHz, zero external antennas) with no database check. **Standard Power (SP)** for outdoor stadiums, external-antenna warehouses, or high-bay manufacturing unlocks up to `36 dBm` EIRP (`23 dBm/MHz`), **requiring AP geolocation (GPS/GNSS + XIQ location) and an active 24-hour Cloud AFC grant** confirming zero interference with incumbent 6 GHz fixed microwave links!'
        },
        {
          term: 'Wi-Fi 7 (802.11be) MLO & Preamble Puncturing on AP5020',
          detail: '**Multi-Link Operation (MLO)** lets Wi-Fi 7 clients aggregate or fast-switch simultaneously across 5 GHz + 6 GHz links (cutting latency and tail jitter). **Preamble Puncturing** carves out a narrow 20 MHz interfered sub-channel inside an 80/160/320 MHz channel rather than dropping the entire wide channel down to 20 MHz.'
        },
        {
          term: '6 GHz Mandatory WPA3 & Out-of-Band RNR Discovery',
          detail: 'The Wi-Fi Alliance mandates **WPA3-SAE / WPA3-Enterprise / OWE (Enhanced Open)** on 6 GHz—legacy WPA2-PSK or Open SSIDs cannot broadcast on 6 GHz! Because 6 GHz spans **59 channels (1200 MHz in US)**, clients cannot scan all 59 channels passively: APs advertise 6 GHz **Reduced Neighbor Reports (RNR)** inside 2.4/5 GHz beacons and **Preferred Scanning Channels (PSC)** so clients roam cleanly in <50 ms.'
        }
      ],
      architectureDetails: [
        'Channel Width Discipline (5 GHz vs 6 GHz): Never force `80 MHz` or `160 MHz` on 5 GHz in dense multi-floor enterprise buildings—with only ~2–3 clean non-DFS 80 MHz blocks, neighboring APs collide severely! Reserve `20 MHz` (or `40 MHz` max) for 5 GHz density and unleash `80 MHz` / `160 MHz` on **6 GHz** (where 59 clean 20 MHz channels deliver seven `160 MHz` or fourteen `80 MHz` blocks with zero DFS radar!).',
        'Dual-Persona PoE Budget & Multi-Gig Uplink Alignment: Wi-Fi 6E/7 tri-radio APs (`AP5010`/`AP5020`) operating all 3 radios + 4x4 MIMO + USB/IoT require **802.3bt Class 5/6 (45W–60W)** PoE and **2.5G/5G mGig** switch ports (`5420M`/`5520-24X/48Y`). On degraded 802.3at (`30W`) closets, XIQ automatically throttles MIMO chains or disables the 6 GHz radio unless PoE budget is upgraded.',
        'Preconditions & Operational Risk Warning: Before enabling **Standard Power 6 GHz (AFC)** on outdoor/warehouse APs, confirm AP GPS lock (`show ap location` / GNSS antenna) and uninterrupted outbound HTTPS (`TCP 443`) to XIQ Cloud AFC Proxy; if an AP fails AFC renewal after 24h, its 6 GHz radio falls back to LPI (if indoor-certified) or shuts down `6 GHz` completely (outdoor)! Also never deploy a **6 GHz-only SSID** for mixed corporate fleets containing legacy Wi-Fi 5/6 clients or printers.',
        'Deterministic Rollback Procedure: Always clone the production **XIQ Radio Profile** (`Configure -> Common Objects -> Policy -> Radio Profiles`) onto a Pilot Floor AP group before adjusting channel width, Dual-5 GHz SDR, or AFC mode. If roaming stalls or DFS triggers spike, reassign the original unmodified Radio Profile to the pilot APs and push delta config—restoring baseline RF within ~60 seconds.'
      ],
      cliConfigs: [
        {
          title: 'Inspect Extreme AP Radio State, 6 GHz AFC Grant, RNR & PoE Power Profile (AP CLI)',
          platform: 'Extreme IQ Engine (AP4000 / AP5010 / AP5020)',
          code: `# Verify radio interface mode (Dual-5GHz SDR vs 2.4/5/6 GHz), channel & Tx power
show interface wifi0
show interface wifi1
show interface wifi2
show acsp
show acsp channel-info

# Verify 6 GHz AFC Standard Power Grant, GPS Location & Power Source
show afc status
show system power
show lldp neighbor`
        },
        {
          title: 'Verify Connected Wi-Fi 6E/7 Client Capabilities (MLO, 6 GHz PSC, Roaming)',
          platform: 'Extreme IQ Engine (AP4000 / AP5010 / AP5020 Read-Only)',
          code: `show station
show station detail
show ssid
show roaming cache
show interface wifi2 counter`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show interface wifi2` confirms `6 GHz` active on PSC channel `37 (80 MHz)` with `WPA3-Enterprise` and `RNR` enabled; `show system power` confirms `802.3bt Class 6 (60W)` negotiated with zero radio throttling; `show afc status` on outdoor/warehouse Standard Power APs displays `Grant: Valid (36 dBm max EIRP)` with valid GPS coordinates.',
      comparisonTable: {
        title: 'Extreme 6 GHz Operating Modes: LPI vs Standard Power (AFC)',
        headers: ['Parameter', 'Low Power Indoor (LPI)', 'Standard Power (SP + AFC)'],
        rows: [
          ['Max EIRP / PSD', '30 dBm EIRP (`5 dBm/MHz` PSD)', '36 dBm EIRP (`23 dBm/MHz` PSD)'],
          ['Deployment Environment', 'Indoor only, integrated antennas', 'Indoor (high-ceiling/connectorized) & Outdoor'],
          ['Cloud AFC Required?', 'No', 'Yes (Mandatory 24h lease via XIQ AFC Proxy + GPS)'],
          ['Power Failure / Loss of AFC', 'Unaffected', '6 GHz radio drops to LPI (if certified) or disables'],
          ['Primary Fit', 'Corporate offices, hospitals, classrooms', 'Warehouses (external directional antennas), stadiums, outdoor quads']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wi-Fi 6E/7 laptops never connect to the 6 GHz radio and stay stuck on 5 GHz despite strong 6 GHz RSSI',
          causes: [
            'The SSID uses legacy `WPA2-PSK` or `WPA2-Enterprise` without mandatory `WPA3` / `Transition Mode` (or Management Frame Protection `802.11w` disabled), which is illegal on 6 GHz.',
            'APs are powered by `802.3af` / insufficient `802.3at` PoE budget causing the `wifi2` 6 GHz radio to remain disabled (`show system power`).',
            '6 GHz channel set to non-PSC while 2.4/5 GHz RNR advertisement is disabled.'
          ],
          resolution: [
            'Verify `show system power` confirms full PoE budget, set SSID security to `WPA3-Enterprise` (or `WPA3-SAE` / compatible transition SSID design), and align 6 GHz channels with PSCs + `RNR` enabled.'
          ]
        },
        {
          symptom: 'Warehouse AP5010 / AP5020 Standard Power APs suddenly drop their 6 GHz radio every 24–48 hours',
          causes: [
            'AP lost GPS/GNSS lock or outbound HTTPS access to XIQ AFC failed when the 24-hour AFC spectrum lease expired.'
          ],
          resolution: [
            'Run `show afc status` and `show iqagent`; verify GNSS sky visibility / height-uncertainty input in XIQ Floorplan and ensure uninterrupted TCP 443 access to XIQ AFC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does ExtremeCloud IQ recommend 20/40 MHz on 5 GHz in dense offices while recommending 80 MHz (or 160 MHz) on 6 GHz?',
          a: 'In 5 GHz, usable non-DFS spectrum is tightly limited—forcing 80 MHz channels across adjacent office APs exhausts available blocks and creates severe co-channel interference (CCI) and hidden-node retries. In 6 GHz (1200 MHz US / 500 MHz EU), seven 160 MHz or fourteen 80 MHz non-overlapping channels exist with zero DFS radar—providing clean high-throughput wide channels without neighbor overlap.',
          difficulty: 'Senior'
        },
        {
          q: 'Explain what happens operationally if a warehouse AP running 6 GHz Standard Power (AFC) with external directional antennas loses connectivity to XIQ Cloud for 36 hours.',
          a: 'FCC/ETSI Standard Power rules mandate a valid Automated Frequency Coordination (AFC) spectrum grant renewed at least every 24 hours. If the AP cannot renew its AFC grant from XIQ Cloud AFC Proxy before expiration, regulatory compliance forces the AP to disable Standard Power 6 GHz transmission immediately—dropping clients onto 5 GHz until AFC connectivity is restored.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Audit Dual-5GHz SDR Mode, 6 GHz PoE Budget & RNR Discovery Readiness',
        objectives: [
          'Verify `wifi0`/`wifi1`/`wifi2` radio states and `show system power` PoE headroom on an Extreme AP.',
          'Configure a cloned XIQ Radio Profile testing 20/40 MHz (5 GHz) + 80 MHz PSC (6 GHz) with RNR enabled.'
        ],
        steps: [
          'Run `show interface wifi0..2` and `show system power` on a lab AP to verify 802.3bt Class 5/6 PoE negotiation.',
          'Inspect `show acsp channel-info` and confirm 6 GHz SSID uses WPA3 + `RNR` advertisement on 5 GHz beacons.',
          'Simulate a PoE drop to 15.4W (`802.3af`) or inspect PoE power tables to document which radios/MIMO chains shed first.'
        ]
      },
      references: [
        { label: 'ExtremeCloud IQ User Guide — Radio Profiles, Dual-5GHz & 6 GHz AFC', url: 'https://documentation.extremenetworks.com/ExtremeCloud%20IQ%20Classic%20v25.9.0%20User%20Guide/ExtremeCloud_IQ/XIQ_User_Guide/topics/configure_channel_selection.shtml' },
        { label: 'ExtremeCloud IQ Support & Wireless RF Design Documentation', url: 'https://www.extremenetworks.com/support/documentation/extremecloud-iq' }
      ]
    }
  );

  // ===========================================================================
  // 15. extreme-xiq-monitoring-cloud-tshoot
  // ===========================================================================
  addTopic(
    CAT_XIQ,
    SUB_XIQ,
    {
      id: 'extreme-xiq-monitoring-cloud-tshoot',
      title: 'XIQ Client360, CoPilot ML Anomaly Detection & Cloud-Managed Remote CLI / Packet Capture Troubleshooting',
      level: 'Senior',
      studyTime: '2h',
      reviewDate: '2026-12-17',
      designBrief: 'Triage end-user wired and wireless incidents in minutes using XIQ Client360 timelines, CoPilot explainable ML baselines, outbound IQAgent Remote WebSSH, and cloud-captured PCAPs.',
      tags: ['ExtremeCloud-IQ', 'XIQ', 'Client360', 'CoPilot', 'AIOps', 'Remote-CLI', 'PCAP'],
      overview: 'Troubleshooting "the Wi-Fi or jack in Building 4 feels slow" across hundreds of closets used to require SSHing switch-by-switch through jump boxes. **ExtremeCloud IQ (XIQ)** consolidates per-endpoint onboarding timelines (**Client360**), multi-week machine-learning anomaly baselines (**CoPilot**), and outbound-tunneled **Remote CLI / WebSSH + Packet Capture** directly in the browser. Distinguishing wireless RF retries from DHCP/RADIUS timeouts or switch uplink congestion in Client360 turns vague helpdesk tickets into deterministic L1–L7 fixes.',
      keyConcepts: [
        {
          term: 'XIQ Client360 Onboarding & Roaming Timeline',
          detail: 'Visualizes every client journey phase separately with millisecond timings: **802.11 Association -> EAP/802.1X Authentication (RADIUS latency) -> DHCP DORA (offer/ack time) -> DNS Resolution -> Gateway ARP/Throughput**. If Association is green (12 ms) while DHCP shows 4,200 ms timeout, engineers stop blaming RF immediately and inspect `ip dhcp-relay` or snooping!'
        },
        {
          term: 'CoPilot Explainable ML Anomaly Detection',
          detail: 'Rather than static thresholds (which flood inboxes), CoPilot learns rolling multi-week site baselines for **PoE Power Draw/Overload**, **Wi-Fi Efficiency & Channel Utilization**, **DFS Radar Strikes**, **Uplink Port Errors/Half-Duplex**, and **DHCP/DNS Latency**—surfacing anomalies only when persistent deviation impacts real client experience, complete with recommended remediation.'
        },
        {
          term: 'Remote CLI / WebSSH Over Outbound IQAgent Tunnel',
          detail: 'Because Switch Engine, Fabric Engine, and Extreme APs hold persistent outbound `TCP 443` TLS connections via `IQAgent`, XIQ executes **Remote CLI** commands (`show mlag peer`, `show isis adjacencies`, `show netlogin session`) inside the browser with zero inbound NAT holes, zero VPN jump hosts, and full RBAC audit logging!'
        },
        {
          term: 'Cloud-Orchestrated Wired & Wireless Packet Capture (`.pcap`)',
          detail: 'XIQ launches scoped wireless 802.11 frame captures (including radio headers/retries) or switch port/ACL mirrors directly from Device360 (`Tools -> Packet Capture`) and uploads bounded `.pcap` files straight to XIQ for Wireshark inspection.'
        }
      ],
      architectureDetails: [
        'Digital Twin vs Live Hardware Verification: XIQ CoPilot also runs **Digital Twin** config/telemetry checks and **Explainable Anomaly** correlation—always cross-check CoPilot’s flagged switch port (`Device360 -> Interface Diagnostics`) against physical DOM optic power (`show ports transceiver`), PoE allocation (`show inline-power`), and CRC counters before dispatching smart hands.',
        'Bandwidth & Security Discipline on Cloud Packet Captures: Never run unfiltered `all-traffic` packet captures on a 25G/40G core trunk via XIQ; always filter by target client MAC/VLAN and short time duration (e.g., 30–60 seconds / max packet cap) to avoid CPU punt spikes on the AP or switch.',
        'Preconditions & Operational Risk Warning: Client360 RADIUS/DHCP breakdown accuracy depends on NTP clock synchronization across switches, APs, and RADIUS/DHCP servers, plus enabling telemetry/CoPilot licensing (`XIQ Pilot` + CoPilot entitlement). Remember that Remote CLI executes directly on production switches—avoid running destructive `reboot` or unbuffered `debug` commands without an out-of-band console fallback.',
        'Deterministic Rollback Procedure: Remote diagnostic queries (`show ...`, bounded `Packet Capture`) are read-only; if a temporary troubleshooting CLI change (e.g., test port bounce or temporary diagnostic mirror) was applied via Remote CLI, clear packet captures (`Monitor -> Tools -> Stop Capture`), remove diagnostic mirrors, and verify `XIQ Config Sync` shows green `In Sync` (no unintended manual CLI drift).'
      ],
      cliConfigs: [
        {
          title: 'Remote CLI Triage Sequence Executed via XIQ Device360 WebSSH (Switch Engine)',
          platform: 'Extreme Switch Engine 32.7+ (via XIQ Remote CLI)',
          code: `# 1. Correlate Client360 MAC / Port Auth & DHCP Snooping / ELRP Health
show fdb 00:11:22:aa:bb:cc
show netlogin session mac 00:11:22:aa:bb:cc
show ip-security dhcp-snooping violations
show elrp disabled-ports

# 2. Check Uplink Errors, Optical DOM & PoE Allocation Headroom
show ports 1-24,49-50 rxerrors
show ports 49-50 transceiver information detail
show inline-power stats
show inline-power info ports 1-24`
        },
        {
          title: 'Verify CoPilot Streaming Telemetry & IQAgent Health (Switch Engine & AP)',
          platform: 'Switch Engine 32.7+ / Extreme IQ Engine AP',
          code: `# Switch Engine telemetry & cloud session verification:
show iqagent
show telemetry
show ntp

# Extreme AP CLI (via XIQ Remote SSH) RF/Client Triage:
show logging buffered | include auth|dhcp|deauth
show interface wifi1 counter
show station mac 00:11:22:aa:bb:cc`
        }
      ],
      expected: 'Simulated evidence (offline lab model): Client360 pinpoints client `00:11:22:aa:bb:cc` failing at the **DHCP phase** (`3800 ms` timeout while Association & 802.1X complete in `45 ms`); Remote CLI confirms `show ip-security dhcp-snooping` lacks `trusted` on a newly replaced uplink trunk `49`, and `show ports 49-50 transceiver` shows healthy `-2.8 dBm` optical RX.',
      troubleshooting: [
        {
          symptom: 'Helpdesk escalates "Wi-Fi is broken in East Wing", yet APs are green in XIQ and Client360 shows strong `-58 dBm` RSSI',
          causes: [
            'Association and 802.1X succeed cleanly, while Client360 Authentication/DHCP/DNS gauges show **DHCP Offer timeout** (missing `dhcp-relay`, DHCP pool exhaustion, or untrusted `dhcp-snooping` uplink port) or high **RADIUS timeout** (>2000 ms).'
          ],
          resolution: [
            'Open `XIQ Client360` for 3 affected clients to identify the exact failed milestone (`802.1X` vs `DHCP` vs `DNS` vs `RF Retries`), then use Remote CLI on the connected access switch (`show fdb`, `show ip-security dhcp-snooping`, `show netlogin`) to fix the wired root cause.'
          ]
        },
        {
          symptom: 'CoPilot fires a persistent `Uplink Efficiency / Port Congestion` or `PoE Overload` anomaly on Closet 3B before users complain',
          causes: [
            'Half-duplex speed mismatch (`100M/Half`) on a bad patch cable or dirty fiber (`rxerrors` / FCS increments) or a single PSU failure cutting PoE budget below AP Class 6 demand.'
          ],
          resolution: [
            'Inspect `Device360 -> Port Diagnostics` and run `show ports <p> rxerrors` + `show inline-power stats` via Remote CLI; replace degraded patch fiber/optic or restore redundant PSU prior to business hours.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does XIQ Client360 prevent an engineer from wasting an hour tuning Wi-Fi RF channels when the real outage is a wired DHCP or RADIUS issue?',
          a: 'Client360 breaks every endpoint session into separate measured stages—802.11 Association, 802.1X/RADIUS latency, DHCP DORA latency, DNS latency, and RF SNR/Retries. Seeing green `-55 dBm` RF and 15 ms association paired with a red 4,000 ms DHCP timeout immediately proves the wireless layer is healthy and shifts triage straight to DHCP snooping, helper-addresses, or VLAN trunking.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can XIQ Remote CLI troubleshoot a firewalled branch switch behind carrier NAT without configuring inbound SSH port forwarding or a local jump server?',
          a: 'Because `IQAgent` on Switch Engine, Fabric Engine, and Extreme APs initiates and maintains an **outbound** TLS connection (`TCP 443`) to ExtremeCloud IQ. XIQ proxies the authenticated administrator’s Remote CLI WebSSH session down that already-established outbound TLS tunnel, bypassing NAT and eliminating exposed inbound management ports.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Correlate Client360 Onboarding Phases With Remote CLI Wired Switch Diagnostics',
        objectives: [
          'Isolate RF vs 802.1X vs DHCP failure signatures in Client360 telemetry.',
          'Execute non-disruptive Remote CLI verification (`show fdb`, `show netlogin`, `show ports transceiver`) via IQAgent.'
        ],
        steps: [
          'Trace a test client in Client360 / AP `show station` and record exact timings for Association, Auth, DHCP, and DNS.',
          'Use Remote CLI on the upstream access switch to trace the client MAC (`show fdb`, `show netlogin session`) and verify uplink optic DOM + CRC counters.',
          'Document a bounded 30-second MAC-filtered packet capture plan for intermittent DHCP drops.'
        ]
      },
      references: [
        { label: 'ExtremeCloud IQ User Guide — Client360, CoPilot & Remote CLI Diagnostics', url: 'https://www.extremenetworks.com/support/documentation/extremecloud-iq' },
        { label: 'ExtremeCloud IQ — CoPilot AIOps & Anomaly Monitoring', url: 'https://documentation.extremenetworks.com/XIQ/user_guide/GUID-6815F908-B51D-46F5-8789-77766CBDC095.shtml' }
      ]
    }
  );

  // ===========================================================================
  // 16. extreme-xiq-se-extremecontrol-nac
  // ===========================================================================
  addTopic(
    CAT_XIQ,
    SUB_XIQ,
    {
      id: 'extreme-xiq-se-extremecontrol-nac',
      title: 'ExtremeCloud IQ Site Engine (XIQ-SE) & ExtremeControl NAC vs Aruba ClearPass & Cisco ISE',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Architect on-premises/hybrid XIQ-SE + ExtremeControl HA NAC clusters with dynamic Policy Profiles and Fabric Attach I-SID assignment—and compare architectural trade-offs vs XIQ Cloud NAC, ClearPass, and Cisco ISE.',
      tags: ['XIQ-SE', 'ExtremeControl', 'NAC', 'RADIUS', 'Policy-Profile', 'ClearPass', 'ISE'],
      overview: 'While **XIQ Cloud NAC & Universal ZTNA** fit distributed cloud-first organizations, large hospitals, universities, defense contractors, and multi-vendor enterprises frequently require **ExtremeCloud IQ - Site Engine (XIQ-SE)** paired with **ExtremeControl (EAC)** on-premises NAC engines. XIQ-SE delivers deep multi-vendor SNMP/CLI/Flow visibility, automated configuration workflows, and **ExtremeAnalytics**, while ExtremeControl HA pairs enforce 802.1X/MAB/Captive-Portal identity—returning **Extreme Policy Profiles** (`Filter-ID`) on Switch Engine or dynamic **Fabric Attach I-SIDs** on Fabric Engine.',
      keyConcepts: [
        {
          term: 'XIQ-SE + ExtremeControl On-Premises Architecture',
          detail: '**XIQ-SE** serves as the central policy/management brain (GUI, Identity/Rule Engine, ExtremeAnalytics, Workflows), while distributed **ExtremeControl Engines (RADIUS/CoA appliances)** sit locally near campus cores in active/active or primary/backup pairs—authenticating wired/wireless endpoints even if WAN/cloud links go down!'
        },
        {
          term: 'Enforcement Mechanics: Extreme Policy Profile vs Dynamic I-SID vs dACL',
          detail: 'Upon 802.1X/MAB/Captive Portal auth, ExtremeControl returns a **Policy Profile name (`Filter-ID`)** or **RFC 3580 VLAN + FA I-SID VSA** (`Extreme-Dynamic-Config` / `Filter-ID`) rather than pushing hundreds of fragile per-session dACL lines. Switch Engine activates the pre-compiled hardware Policy Profile (`VLAN + QoS + L2-L4 ACL`), and Fabric Attach automatically signals the assigned I-SID into SPBM!'
        },
        {
          term: 'XIQ-SE Cloud Connector vs Pure XIQ Cloud NAC',
          detail: '**XIQ Cloud NAC / Universal ZTNA** runs cloud-hosted RADIUS/RadSec (`TCP 2083`) ideal for lean branches without on-prem NAC VMs. **XIQ-SE + ExtremeControl** runs locally on ESXi/Hyper-V/hardware, supporting **air-gapped OT networks**, deep multi-vendor switches (Cisco/Aruba/Juniper), and custom AD/LDAP/SQL/MDM posture workflows—while optionally syncing inventory into XIQ Cloud via Cloud Connector.'
        },
        {
          term: 'ExtremeControl vs Cisco ISE vs HPE Aruba ClearPass',
          detail: 'All three enforce RADIUS 802.1X/MAB/CoA. **Cisco ISE** dominates Cisco-heavy TrustSec SGT/Catalyst Center estates; **HPE Aruba ClearPass** shines in heterogeneous multi-vendor + Downloadable User Role (DUR/UBT) environments; **ExtremeControl** delivers unmatched native synergy with **Extreme Policy Profiles + Fabric Connect I-SIDs** plus bundled XIQ-SE multi-vendor NMS workflows.'
        }
      ],
      architectureDetails: [
        'Local NAC Survivability & RADIUS Dead-Time Tuning: Configure primary + secondary ExtremeControl Engine IPs on every Switch Engine (`configure radius netlogin primary/secondary`) and Fabric Engine (`radius server host ...`) with tight dead-time/retransmit timers (`timeout 3`, `retries 2`) AND a local **Fail-Open / Critical Policy Profile** (`authentication-failure` or restricted survivability role) for critical hospital/OT ports if both NAC appliances become unreachable.',
        'Multi-Auth Port Behavior (IP Phone + Workstation): On Switch Engine, enable `netlogin dot1x mac` simultaneously and set `configure policy maptable response both` (or `tunnel-attributes`) so a LLDP-MED VoIP phone authenticates via MAB/LLDP into Voice Policy Profile while the PC behind it authenticates via EAP-TLS into Corporate Policy Profile on the same physical jack.',
        'Preconditions & Operational Risk Warning: Before shifting ExtremeControl enforcement from **Audit / Monitor Mode** (`Policy Profile: Monitor-Permit-All`) to strict **Enforce Mode**, audit 100% of headless OT/IoT devices (printers, badge readers, HVAC, medical carts) via ExtremeControl End-System Inventory so missing MAB/profiler rules do not lock out production lines on Cutover Day! Verify bidirectional **RADIUS CoA (`UDP 3799`)** reachability between ExtremeControl Engines and switch management/NAS IPs.',
        'Deterministic Rollback Procedure: Keep Switch Engine `netlogin` ports backed up via XIQ-SE `Archive` before toggling enforcement. If a faulty ExtremeControl policy or AD/LDAP outage blocks legitimate endpoints, switch the matching ExtremeControl Rule Action temporarily to the **Default Quarantine-Safe / Permit-Fallback Profile** (or toggle `configure netlogin` port authentication mode selectively on the impacted closet) without rebooting switches or breaking active sessions.'
      ],
      cliConfigs: [
        {
          title: 'Switch Engine NetLogin + ExtremeControl Redundant RADIUS, CoA & Extreme Policy Binding',
          platform: 'Extreme Switch Engine 32.7 / 33.x',
          code: `# 1. Enable Hardware Policy Profiles & Dynamic RADIUS Response Mapping
enable policy
configure policy maptable response both
configure policy profile 10 name CORP_DATA pvid-status enable pvid 110
configure policy profile 20 name VOICE_MED pvid-status enable pvid 120 cos-status enable cos 5
configure policy profile 99 name GUEST_ISOLATE pvid-status enable pvid 199

# 2. Configure Redundant On-Prem ExtremeControl NAC Engines + CoA (UDP 3799)
configure radius netlogin primary server 10.10.60.11 1812 client-ip 10.10.1.50 vr VR-Default
configure radius netlogin primary shared-secret "<RADIUS-SHARED-SECRET>"
configure radius netlogin secondary server 10.10.60.12 1812 client-ip 10.10.1.50 vr VR-Default
configure radius netlogin secondary shared-secret "<RADIUS-SHARED-SECRET>"
configure radius-accounting netlogin primary server 10.10.60.11 1813 client-ip 10.10.1.50 vr VR-Default
configure radius dynamic-authorization server 10.10.60.11 client-ip 10.10.1.50 vr VR-Default shared-secret "<RADIUS-SHARED-SECRET>"
enable radius netlogin
enable radius-accounting netlogin

# 3. Enable Multi-Auth (802.1X + MAB) on Edge Ports (Never on Uplinks 49-50!)
enable netlogin dot1x mac
enable netlogin ports 1-24 dot1x mac
configure netlogin ports 1-24 mode port-based-vlans`
        },
        {
          title: 'Verify Active NetLogin Sessions, Applied Policy Profiles & RADIUS CoA Counters',
          platform: 'Extreme Switch Engine 32.7 / 33.x (Read-Only)',
          code: `show netlogin
show netlogin session summary
show netlogin session ports 1-24
show policy state
show policy rule-info profile-index 10
show radius
show radius dynamic-authorization`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show netlogin session summary` shows endpoint A (`dot1x`, `EAP-TLS`) assigned `Policy Profile 10 (CORP_DATA)` and IP phone B (`mac`) assigned `Policy Profile 20 (VOICE_MED)` simultaneously on port `1:5`; `show radius dynamic-authorization` confirms CoA packets received and acknowledged cleanly when ExtremeControl quarantines a test MAC.',
      comparisonTable: {
        title: 'Enterprise NAC Comparison: ExtremeControl vs XIQ Cloud NAC vs ClearPass vs Cisco ISE',
        headers: ['Dimension', 'XIQ-SE + ExtremeControl', 'XIQ Cloud NAC / Universal ZTNA', 'HPE Aruba ClearPass', 'Cisco ISE 3.x'],
        rows: [
          ['Deployment Model', 'On-Prem / Private Cloud VMs (Air-gap ready)', 'Cloud-Native Microservices + RadSec (TCP 2083)', 'On-Prem / Cloud VMs (Publisher/Subscriber)', 'On-Prem / Cloud VMs (PAN/MnT/PSN)'],
          ['Extreme Fabric / Policy Fit', 'Native Policy Profile + Fabric Attach dynamic I-SID', 'Native Instant Secure Port + ZTNA unified policy', 'Multi-vendor RADIUS / Filter-ID', 'Multi-vendor RADIUS; strongest with Catalyst SGT'],
          ['Multi-Vendor Switching', 'Strong (Extreme, Cisco, Aruba, Juniper)', 'Best with Extreme Switch/Fabric Engine & APs', 'Industry-leading multi-vendor + Aruba DUR/UBT', 'Strong multi-vendor; best in Cisco TrustSec'],
          ['Key Operational Benefit', 'Unified NMS + Workflows + NAC + Analytics in one suite', 'Zero local NAC servers; identity + remote ZTNA merged', 'Granular role/enforcement policy & MDM ecosystem', 'Deep pxGrid, TrustSec SGT & Catalyst Center integration']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ExtremeControl GUI marks a client `Policy: Quarantine`, yet the workstation keeps corporate network access until rebooted',
          causes: [
            'RADIUS Dynamic Authorization (**CoA UDP 3799**) is missing on the switch (`configure radius dynamic-authorization`) or blocked by a management ACL/firewall between ExtremeControl and the switch `client-ip`.',
            'RADIUS Accounting (`1813`) is disabled, so ExtremeControl lacks the active `Acct-Session-Id` needed to send a valid CoA bounce/reauth.'
          ],
          resolution: [
            'Check `show radius` and `show radius dynamic-authorization` on Switch Engine; ensure `radius-accounting netlogin` and `dynamic-authorization` list the exact ExtremeControl Engine IP(s) and matching secret.'
          ]
        },
        {
          symptom: 'Fabric Attach + ExtremeControl fails to provision a dynamic I-SID when a new IoT sensor connects to a Switch Engine edge port',
          causes: [
            'ExtremeControl returned an RFC 3580 VLAN only without the Extreme Fabric Attach I-SID VSA (or `fa` is disabled/unauthenticated on the uplink between Switch Engine and Fabric Engine BEB).'
          ],
          resolution: [
            'Verify RADIUS Access-Accept attributes in ExtremeControl End-System Details AND check `show fabric-attach assignment` on the Switch Engine edge + `show fa assignment` on the BEB.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'When would a Principal Architect select on-premises XIQ-SE + ExtremeControl over XIQ Cloud NAC / Universal ZTNA?',
          a: 'Choose **XIQ-SE + ExtremeControl** for air-gapped OT/defense facilities, large multi-vendor switching campuses (mixing Extreme, Cisco, and Aruba closets under one NAC), environments requiring local survivability during WAN loss, or teams wanting integrated SNMP/CLI workflows and ExtremeAnalytics flow telemetry alongside NAC. Choose **XIQ Cloud NAC / Universal ZTNA** for distributed cloud-first sites wanting zero local NAC VMs and unified remote-ZTNA + campus-NAC policies.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can ExtremeControl RADIUS CoA fail silently on Switch Engine even when initial 802.1X authentication and Policy Profile assignment work flawlessly?',
          a: 'Initial 802.1X uses switch-initiated UDP `1812`, whereas CoA is **server-initiated** on UDP `3799` toward the switch’s NAS `client-ip` and requires both `enable radius-accounting` (so ExtremeControl tracks `Acct-Session-Id`) AND an explicit `configure radius dynamic-authorization server <ip>` entry with matching shared secret.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Commission Multi-Auth Switch Engine NetLogin + ExtremeControl Policy & CoA Verification',
        objectives: [
          'Verify simultaneous 802.1X (PC) + MAB (IP Phone) Policy Profile attachment on one Switch Engine port.',
          'Validate RADIUS Accounting + UDP 3799 CoA re-authentication without dropping link.'
        ],
        steps: [
          'Create Policy Profiles `CORP_DATA` (`pvid 110`) and `VOICE_MED` (`pvid 120`, `cos 5`), configure primary/secondary RADIUS + `dynamic-authorization`, and enable `netlogin dot1x mac`.',
          'Authenticate a test PC + phone on port `1:5` and inspect `show netlogin session ports 1:5` and `show policy state`.',
          'Trigger a CoA profile change (`CORP_DATA` -> `GUEST_ISOLATE`) and confirm `show radius dynamic-authorization` counters increment.'
        ]
      },
      references: [
        { label: 'ExtremeCloud IQ Site Engine & ExtremeControl Documentation Portal', url: 'https://www.extremenetworks.com/support/documentation/extremecloud-iq' },
        { label: 'Extreme Switch Engine User Guide — NetLogin, Policy Profiles & CoA', url: 'https://www.extremenetworks.com/support/documentation/switch-engine' }
      ]
    }
  );

  // ===========================================================================
  // 17. extreme-sda-vs-fabric-vs-aruba
  // ===========================================================================
  addTopic(
    CAT_COMPARE,
    SUB_COMPARE,
    {
      id: 'extreme-sda-vs-fabric-vs-aruba',
      title: 'Campus Architecture Comparison: Cisco SD-Access vs Extreme Fabric Connect vs HPE Aruba CX Dynamic Segmentation',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Compare Cisco SD-Access (LISP + VXLAN-GPO + Catalyst Center + ISE), Extreme Fabric Connect (SPB 802.1aq + MAC-in-MAC + I-SID), and HPE Aruba CX (VSX + EVPN/UBT + ClearPass) across control plane, wireless integration, segmentation, and outage resiliency.',
      tags: ['Cross-Vendor', 'SD-Access', 'Fabric-Connect', 'Aruba-CX', 'Dynamic-Segmentation', 'Campus-Architecture'],
      overview: 'Enterprise campus RFPs regularly pit three radically different automation and segmentation philosophies against one another: **Cisco SD-Access** (controller-orchestrated LISP + VXLAN-GPO + TrustSec SGT), **Extreme Fabric Connect** (controllerless IS-IS SPBM + MAC-in-MAC + I-SID), and **HPE Aruba CX + Dynamic Segmentation** (distributed VSX + ClearPass DUR + GRE User-Based Tunneling to AOS-10 Gateways). A Principal Network Architect must evaluate each design not from marketing slides, but from **underlay protocol count, controller outage survival, wireless data-plane hairpins, and operational day-2 triage complexity**.',
      keyConcepts: [
        {
          term: 'Cisco SD-Access (Catalyst Center + LISP + VXLAN-GPO + SGT)',
          detail: 'Uses **Catalyst Center** to push an IS-IS routed underlay, **LISP** map-server/resolver control plane (separating Endpoint ID from Routing Locator), **VXLAN-GPO** data plane (carrying 16-bit **Scalable Group Tags / SGTs** inside VXLAN headers), and **Cisco ISE** for SGACL enforcement at egress border/edge nodes. Fabric-enabled APs tunnel client traffic directly into VXLAN at the access switch.'
        },
        {
          term: 'Extreme Fabric Connect (SPBM 802.1aq + MAC-in-MAC + I-SID)',
          detail: 'Controllerless distributed **IS-IS** link-state control plane running directly over Layer 2 Ethernet NNI links (`zero IP addresses` in the core!), **802.1ah MAC-in-MAC** data plane with **24-bit I-SIDs** (`L2 VSN` / `L3 VSN` / `Zero-PIM Multicast`), **Fabric Attach** dynamic edge signaling over LLDP, and **Extreme Policy / Universal ZTNA** for edge role enforcement.'
        },
        {
          term: 'HPE Aruba CX + Dynamic Segmentation (VSX + DUR + UBT GRE)',
          detail: 'Built around **AOS-CX VSX** cores (or EVPN-VXLAN), **ClearPass Policy Manager**, **Downloadable User Roles (DUR)** applied locally on edge switches for trusted corporate traffic, and **User-Based Tunneling (UBT)**—which encapsulates untrusted IoT/Guest wired ports via **GRE** straight to **AOS-10 Gateways** where the stateful **PEF firewall** inspects L4–L7 flows identically to wireless traffic!'
        },
        {
          term: 'Controller Outage & Control-Plane Dependency Comparison',
          detail: 'If **Catalyst Center** goes offline, SD-Access existing fabrics continue forwarding (LISP runs on Control Plane Nodes), though provisioning/automation stops—and losing all LISP Control Plane Nodes halts new host discovery! In **Extreme Fabric Connect**, **XIQ** is purely management/monitoring: SPBM IS-IS + I-SIDs run 100% autonomously on the switches. In **Aruba Dynamic Segmentation**, losing AOS-10 Gateways impacts UBT-tunneled IoT ports unless gateway clustering + local DUR fallback are engineered cleanly.'
        }
      ],
      architectureDetails: [
        'Segmentation Granularity Trade-Off: **Cisco TrustSec (SGTs)** and **Aruba PEF (L7 App Firewalling on Gateways)** deliver micro-segmentation *within* the same IP subnet (e.g., blocking SMB between two laptops in VLAN 100). **Extreme Fabric Connect** excels at ultra-clean **macro-segmentation** (thousands of isolated L2/L3 VSN I-SIDs with stealth zero-IP core) paired with **Extreme Policy Profiles** on access ports for intra-VLAN L2–L4 micro-segmentation.',
        'Wireless Data-Plane Comparison: Cisco SD-Access Wireless terminates CAPWAP control at the WLC while injecting wireless user VXLAN data straight at the access switch (`Fabric-enabled AP`); Aruba Central AOS-10 unifies wired UBT and wireless traffic at the Gateway PEF firewall; Extreme APs bridge locally into Fabric Attach dynamic I-SIDs (or tunnel optionally to ExtremeCloud Edge/Gateways), avoiding central controller bottlenecks.',
        'Preconditions & Operational Risk Warning: Never select an architecture without auditing your operations team’s skillset, multi-vendor brownfield reality, and firewall inspection boundary! Cisco SD-Access requires homogeneous Catalyst 9000 + ISE + Catalyst Center licensing; Aruba UBT requires sizing Gateway throughput for tunneled wired flows + MTU headroom; Extreme Fabric Connect achieves maximum simplicity when Universal Hardware (`5420`/`5520`/`5720`) dominates campus closets/cores.',
        'Deterministic Architectural Decision Gate: Before committing to any 5-year campus architecture RFP, execute a **3-switch + 1-AP + 1-NAC Proof of Value (PoV)** testing (1) control-plane recovery after core fiber cut, (2) NAC/Controller offline survivability for 30 minutes, (3) 802.1X + MAB onboarding latency, and (4) day-2 packet trace / troubleshooting time-to-isolate.'
      ],
      cliConfigs: [
        {
          title: 'Side-by-Side Edge Service Provisioning Footprint: Fabric Connect vs SD-Access/EVPN vs Aruba UBT',
          platform: 'Cross-Vendor Architectural Comparison Reference (Representative Syntax)',
          code: `# === 1. Extreme Fabric Engine (Edge BEB only — Core untouched!) ===
vlan create 140 type port-mstprstp 0
vlan i-sid 140 101400
vlan members add 140 1/10 portmember
# (Zero LISP/BGP/VRF RD-RT needed; zero core switch touches!)

# === 2. HPE Aruba AOS-CX (Edge Switch Dynamic Segmentation UBT) ===
# ubt-client-vlan 140
# zone Campus_IoT primary-controller 10.10.90.10 backup-controller 10.10.90.11
# (Tunnels authenticated IoT traffic via GRE to AOS-10 Gateway PEF)

# === 3. Cisco SD-Access (Automated via Catalyst Center GUI/API) ===
# Underlay: IS-IS IPv4 Loopbacks + LISP Control Plane + VXLAN-GPO + TrustSec SGT`
        },
        {
          title: 'Cross-Platform Control-Plane Verification Commands During PoV Testing',
          platform: 'Fabric Engine 9.x / AOS-CX 10.x / IOS-XE 17.x (Read-Only)',
          code: `# Extreme Fabric Engine:
show isis adjacencies
show isis spbm i-sid all
show fa assignment

# HPE Aruba AOS-CX:
show vsx status
show port-access clients
show ubt users

# Cisco Catalyst SD-Access (IOS-XE Edge Node):
show lisp session
show lisp instance-id 4099 ipv4 server
show cts role-based permissions`
        }
      ],
      expected: 'Simulated evidence (architectural PoV benchmark): Adding a new isolated IoT VLAN across 40 buildings requires edge-only I-SID attachment on Extreme Fabric Connect (`show isis spbm i-sid all` converges in <200 ms), automated Catalyst Center Fabric Virtual Network push in SD-Access, or ClearPass Role + UBT zone assignment in Aruba Dynamic Segmentation.',
      comparisonTable: {
        title: 'Cisco SD-Access vs Extreme Fabric Connect vs HPE Aruba CX Dynamic Segmentation',
        headers: ['Architectural Dimension', 'Cisco SD-Access', 'Extreme Fabric Connect', 'HPE Aruba CX + Dynamic Seg'],
        rows: [
          ['Underlay Protocol(s)', 'IS-IS Routed IP Underlay', 'IS-IS L2 SPBM (Zero Core IPs)', 'OSPF/BGP Routed + VSX Core'],
          ['Overlay Control / Data Plane', 'LISP + VXLAN-GPO (SGTs)', 'IS-IS TLVs + 802.1ah MAC-in-MAC (I-SID)', 'EVPN-VXLAN (fabric) or GRE UBT to Gateways'],
          ['Multicast Handling', 'PIM-SSM / Head-End Replication', 'Native IS-IS Data I-SIDs (Zero PIM)', 'PIM / Gateway replication / IGMP'],
          ['Micro-Segmentation Engine', 'ISE TrustSec SGT + SGACLs on switches', 'Extreme Policy Profiles + L2/L3 VSN I-SIDs', 'ClearPass DUR (local) + Gateway PEF L7 FW (UBT)'],
          ['Required Controller?', 'Catalyst Center mandatory for config/assurance', 'XIQ optional (Fabric runs 100% autonomously)', 'Aruba Central optional/cloud; Gateways required for UBT'],
          ['Sweet Spot Deployment', 'All-Cisco Catalyst 9k + ISE enterprises', 'Hospitals, Universities, OT, lean Ops teams', 'Multi-vendor + strong wireless/IoT L7 firewalling']
        ]
      },
      troubleshooting: [
        {
          symptom: 'During an Aruba UBT PoV, wired IoT cameras authenticate via ClearPass yet lose RTSP video across the campus',
          causes: [
            'GRE UBT tunnel (`IP Proto 47` / `UDP`) MTU mismatch across intermediate campus links, OR AOS-10 Gateway PEF session ACL lacked explicit RTSP helper/return rules.'
          ],
          resolution: [
            'Inspect `show ubt users` on AOS-CX and Gateway PEF session logs (`show datapath session table`); verify underlay jumbo MTU (`>= 1600B`) and permit stateful camera flows on the Gateway.'
          ]
        },
        {
          symptom: 'In Cisco SD-Access, a moved host keeps timing out for 60 seconds after plugging into a different Catalyst 9300 Fabric Edge switch',
          causes: [
            'LISP EID-to-RLOC registration lag or stale LISP map-cache entry on remote Fabric Edge / Border nodes when `switchport` roaming/move detection missed.'
          ],
          resolution: [
            'Run `show lisp instance-id <iid> ipv4 database` on the new edge and `show lisp session` toward the Control Plane Node to confirm EID RLOC update propagation.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Compare how Extreme Fabric Connect, Cisco SD-Access, and HPE Aruba Dynamic Segmentation enforce East-West segmentation between a printer and a database on the campus.',
          a: 'Cisco SD-Access tags packets with **SGTs** inside VXLAN-GPO headers and enforces **SGACL** rules at the egress Fabric Edge/Border switch. HPE Aruba **Dynamic Segmentation** either enforces local switch **DUR ACLs** or **UBT-tunnels** printer traffic via GRE to an AOS-10 Gateway where the stateful **PEF L7 firewall** inspects it. Extreme **Fabric Connect** isolates macro-tenants into separate **L2/L3 VSN I-SIDs** across a stealth MAC-in-MAC core and applies **Extreme Policy Profiles** in switch TCAM at the ingress access port.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is Extreme Fabric Connect generally easier for a 3-person hospital IT team to troubleshoot at 2:00 AM than Cisco SD-Access or multi-protocol EVPN-VXLAN?',
          a: 'Because Fabric Connect runs **one control-plane protocol (IS-IS)** for L2 switching, L3 routing, VRFs, and multicast—with zero underlay OSPF/BGP/LISP/PIM/RD/RT layers and zero dependency on an external orchestrator controller (Catalyst Center) to keep control-plane tables synced during outages.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Architecture Trade-Off Scoring Matrix (PoV Evaluation Worksheet)',
        objectives: [
          'Score Fabric Connect vs SD-Access vs Aruba CX across 6 measurable enterprise criteria.',
          'Define PoV failure-injection tests validating controller survivability and MTU overhead.'
        ],
        steps: [
          'Build a 6-row RFP scoring matrix covering Underlay Protocol Count, MTU Overhead, Controller Outage Survival, Micro-Segmentation Method, Multicast Complexity, and Brownfield Coexistence.',
          'Design a 15-minute PoV outage test disconnecting XIQ / Catalyst Center / ClearPass during live client onboarding and document observed edge behavior for each architecture.'
        ]
      },
      references: [
        { label: 'Extreme Networks Fabric Connect Architecture & Use Cases', url: 'https://www.extremenetworks.com/support/documentation/fabric-engine' },
        { label: 'ExtremeCloud IQ & Universal ZTNA Campus Architecture', url: 'https://www.extremenetworks.com/support/documentation/extremecloud-iq' }
      ]
    }
  );

  // ===========================================================================
  // 18. extreme-vlan-vs-evpn-vs-spbm
  // ===========================================================================
  addTopic(
    CAT_COMPARE,
    SUB_COMPARE,
    {
      id: 'extreme-vlan-vs-evpn-vs-spbm',
      title: 'Traditional VLAN/STP vs BGP EVPN-VXLAN Campus vs Fabric Connect SPBM — Control-Plane & Ops Trade-Offs',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Evaluate Traditional STP/MLAG, BGP EVPN-VXLAN, and Fabric Connect SPBM across protocol stack depth, encapsulation overhead, multicast efficiency, multi-vendor ecosystem, and avoiding over-engineering.',
      tags: ['Cross-Vendor', 'VLAN-STP', 'EVPN-VXLAN', 'SPBM', 'Control-Plane', 'Campus-Design'],
      overview: 'When designing or refreshing a multi-building campus network, Principal Architects choose between three Layer 2/Layer 3 forwarding paradigms: **Traditional VLAN + MSTP + MLAG** (simple on small footprints, fragile when L2 stretches across buildings), **BGP EVPN-VXLAN** (the gold-standard multi-vendor data center fabric adapted into campuses), and **Extreme Fabric Connect SPBM** (802.1aq IS-IS + 802.1ah MAC-in-MAC). Knowing exact protocol dependencies, MTU penalties, and day-2 failure modes prevents both under-scaling a growing campus and over-engineering a 5-switch office with EVPN.',
      keyConcepts: [
        {
          term: 'Traditional VLAN / MSTP / MLAG (Switch Engine EXOS / Catalyst SVL / Aruba VSX)',
          detail: 'Relies on 12-bit 802.1Q VLANs (4,094 max), Spanning Tree (`MSTP`/`RSTP`) blocking redundant links between closets, and 2-node MLAG/vPC/VSX pairs at distribution. Easy for junior staff to read, **but** suffers from STP convergence transients, manual trunk-VLAN sprawl on every hop between edge and core, and L2 broadcast failure domains.'
        },
        {
          term: 'BGP EVPN-VXLAN Campus (RFC 7432 / 8365)',
          detail: 'Requires **4–5 interacting control protocols**: (1) IGP or eBGP IP Underlay + `/31` P2P links + Loopbacks, (2) MP-BGP L2VPN EVPN Route Reflectors + ASN/Route-Target design, (3) VXLAN `UDP 4789` VTEPs (`50B` overhead!), (4) Symmetric IRB (`L3VNI` + Anycast Gateway), and (5) Type-3 Ingress Replication OR Underlay **PIM-SM Anycast RP** for BUM/multicast!'
        },
        {
          term: 'Fabric Connect SPBM (IEEE 802.1aq + 802.1ah)',
          detail: 'Collapses L2, L3, VRF, and Multicast into **1 single IS-IS control plane** over unnumbered Ethernet NNIs (`22B` MAC-in-MAC overhead), zero core tenant MACs, built-in ECMP across dual B-VLANs, and native receiver-pruned multicast—**with one catch**: outside Extreme Networks, multi-vendor SPBM adoption in data centers is very rare compared to EVPN-VXLAN.'
        },
        {
          term: 'Right-Sizing Rule: Avoiding Over-Engineering vs Under-Engineering',
          detail: 'For a single-building branch with 4 access switches and 1 core pair, **L3 Routed Access or Switch Engine MLAG** beats both EVPN and SPBM in simplicity. For a **multi-building enterprise campus / hospital** needing stretched IoT/clinical VLANs and sub-second convergence, **SPBM** crushes EVPN in operational simplicity. For a **multi-vendor Data Center / AI Pod**, **EVPN-VXLAN** is mandatory for interoperability.'
        }
      ],
      architectureDetails: [
        'Packet Encapsulation & MTU Overhead Math: Traditional 802.1Q adds only **4 bytes** (`1518 -> 1522B`). Fabric Connect MAC-in-MAC adds **22 bytes** (`B-DA + B-SA + B-Tag + I-Tag`). VXLAN adds **50 bytes** (`Outer Eth 14B + Outer IP 20B + UDP 8B + VXLAN 8B`, plus 4B inner dot1q if preserved = 54B!). Across legacy 1500B carrier WANs or un-tuned firewalls, VXLAN hits fragmentation traps twice as fast as 802.1Q.',
        'Multicast Scaling Reality Check: In EVPN-VXLAN without underlay PIM-SM, **Ingress Replication** forces the ingress VTEP switch to send N separate unicast VXLAN copies for every broadcast/multicast packet—fine for small ARP BUM traffic, devastating for 500 CCTV/medical video streams! Fixing that in EVPN requires deploying PIM-SM + Anycast RP across the spine underlay. SPBM delivers optimal hardware **Tandem** multicast branching natively in IS-IS with zero PIM.',
        'Preconditions & Operational Risk Warning: Never deploy BGP EVPN-VXLAN in a campus without automated IaC validation (NetBox + Jinja2/Ansible or CVP/Nexus Dashboard) because manual Route-Target/VNI/IRB mismatches cause silent asymmetric blackholes. Conversely, never promise multi-vendor Leaf-Spine EVPN interoperability with SPBM—if a campus core must peer natively at overlay level with Arista/Cisco Nexus data center leaves, terminate SPBM at border gateways (`L3 handoff` / eBGP) rather than trying to stretch 802.1ah into an EVPN DC.',
        'Deterministic Rollback Strategy in Architecture Transitions: Always retain clean L3 handoff boundaries (eBGP or static/OSPF VRF links) between Campus Fabric (`SPBM` or `EVPN`) and Data Center Core (`EVPN-VXLAN`). Never stretch campus L2 overlays directly into DC Spine-Leaf fabrics—keeping an L3 border guarantees independent blast-radius containment and clean rollbacks per domain.'
      ],
      cliConfigs: [
        {
          title: 'Compare Control-Plane Config Footprint: EVPN-VXLAN vs SPBM for One Tenant VLAN/VRF',
          platform: 'Cross-Vendor Reference (EOS/NX-OS EVPN vs Fabric Engine SPBM)',
          code: `# === EVPN-VXLAN Leaf Requirement (Per New Tenant Subnet) ===
# 1. Underlay P2P /31 + Loopback OSPF/eBGP + PIM RP (pre-built)
# 2. Create L2 VNI + L3 VNI VLANs + VRF + RD + Route-Target Import/Export
# 3. Map VNI to NVE/Vxlan1 + BGP EVPN instance + Anycast Gateway IP/MAC
# (Typically 25-40 config lines per leaf switch!)

# === Fabric Engine SPBM Leaf Requirement (Per New Tenant Subnet) ===
vlan create 100 type port-mstprstp 0
vlan i-sid 100 101001
interface vlan 100
  vrf CORP_PROD
  ip address 10.100.0.2/24
  ip rsmlt
exit
# (6 config lines at edge BEBs only; zero RD/RT/BGP/VNI/Underlay edits!)`
        },
        {
          title: 'Troubleshooting Surface Check: Commands Needed to Trace a Broken Flow',
          platform: 'EVPN-VXLAN vs SPBM Diagnostic Pipeline (Read-Only)',
          code: `# EVPN-VXLAN requires checking 4 independent control planes:
# 1. Underlay IGP/eBGP: show ip ospf neighbor / show bgp ipv4 unicast summary
# 2. Overlay MP-BGP:    show bgp l2vpn evpn route-type 2 / route-type 5
# 3. VTEP / NVE map:    show nve peers / show vxlan vtep
# 4. Multicast (if PIM):show ip pim rp / show ip mroute

# Fabric Connect SPBM checks ONE control plane (IS-IS):
show isis adjacencies
show isis spbm unicast-fib
show isis spbm i-sid all
show isis spbm ip-unicast-fib`
        }
      ],
      expected: 'Simulated evidence (architectural benchmark): Provisioning 100 segmented L2/L3 tenants across 30 campus switches requires touching 0 core BCBs and ~6 CLI lines per edge BEB in SPBM vs maintaining BGP ASNs, Route Distinguishers, Import/Export Route Targets, L2/L3 VNIs, and Anycast Virtual MACs across every VTEP in EVPN-VXLAN.',
      comparisonTable: {
        title: 'Campus Paradigms: Traditional VLAN/STP vs EVPN-VXLAN vs Fabric Connect SPBM',
        headers: ['Metric', 'Traditional VLAN / STP / MLAG', 'BGP EVPN-VXLAN', 'Extreme Fabric Connect (SPBM)'],
        rows: [
          ['Protocols Operated', 'STP/MSTP + LACP/MLAG + OSPF + VRRP + PIM', 'OSPF/eBGP + MP-BGP EVPN + VXLAN + Anycast + PIM', 'IS-IS + Edge LACP/SMLT (1 core protocol)'],
          ['Encapsulation Overhead', '0–4 bytes (802.1Q)', '50–54 bytes (IP/UDP/VXLAN)', '22–26 bytes (802.1ah MAC-in-MAC)'],
          ['Core Switch Provisioning', 'Every core trunk needs manual VLAN pruning', 'Zero per-tenant config on Spines (if pure EVPN)', 'Zero per-tenant config on Core BCBs'],
          ['Scale Limit (L2 Segments)', '4,094 VLANs (practical STP/CAM much lower)', '16M VNIs', '16M I-SIDs'],
          ['Multi-Vendor Interop', 'Universal (802.1Q / MSTP)', 'Universal Data Center standard (RFC 7432/8365)', 'Single-vendor ecosystem (Extreme Fabric Engine)'],
          ['Automation Prerequisite', 'Low (Manual CLI manageable on small sites)', 'High (Mandatory IaC / Controller to avoid RT/VNI bugs)', 'Low-Medium (Simple CLI or XIQ Zero-Touch)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Newly provisioned tenant subnet works inside Building 1 on an EVPN-VXLAN campus but fails across buildings despite green BGP EVPN sessions',
          causes: [
            'Mismatched Route-Target `import`/`export` communities or missing `route-target ... both` / stitching on `L3VNI` across two leaf ASNs—a failure class impossible in SPBM’s single numeric I-SID model.'
          ],
          resolution: [
            'Audit `show bgp l2vpn evpn` extended communities (`RT:`) on both leaves vs VRF import policies, or verify `show isis spbm i-sid all` if running SPBM.'
          ]
        },
        {
          symptom: 'Traditional MSTP + MLAG campus suffers 15-second brownouts across all buildings whenever an access switch reboots',
          causes: [
            'Unprotected non-edge ports sending Topology Change Notifications (TCNs) across core L2 trunks, flushing CAM/ARP tables campus-wide.'
          ],
          resolution: [
            'Enable `edge-safeguard` / `bpdu-guard` on all desktop ports immediately, or migrate distribution/core links to L3 Routed Access / SPBM Fabric Connect so edge link flaps never flush core forwarding.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Extreme Fabric Connect SPBM have significantly lower encapsulation overhead (22B) and fewer failure planes than BGP EVPN-VXLAN (50B) in a campus?',
          a: 'EVPN-VXLAN wraps Ethernet frames inside an entire outer IP/UDP/VXLAN stack (50 bytes) and relies on separate underlay routing (OSPF/eBGP), overlay signaling (MP-BGP EVPN), Route Targets/Distinguishers, and PIM/Ingress Replication. SPBM wraps Ethernet in compact IEEE 802.1ah MAC-in-MAC headers (22 bytes) and computes unicast, L2 VSN, L3 VSN, and multicast trees inside **one single IS-IS instance**.',
          difficulty: 'Principal'
        },
        {
          q: 'Despite SPBM’s operational elegance in the campus, why do nearly all multi-vendor hyperscale and enterprise Data Centers standardize on BGP EVPN-VXLAN instead?',
          a: 'Data centers require multi-vendor interoperability (Arista, Cisco Nexus, Juniper QFX, SONiC, SmartNICs/DPUs) and integration with Kubernetes/cloud BGP overlays. BGP EVPN-VXLAN is universally supported across every major silicon and cloud vendor, whereas 802.1aq SPBM is deployed predominantly within Extreme Networks campus environments.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Underlay/Overlay Fault Isolation Comparison (EVPN vs SPBM)',
        objectives: [
          'Map failure points across Traditional STP/MLAG, EVPN-VXLAN, and SPBM for a broken tenant flow.',
          'Calculate exact frame sizes and carrier MTU requirements across 802.1Q, SPBM, and VXLAN.'
        ],
        steps: [
          'Calculate minimum wire MTU required to carry a 1500B inner IP packet plus 802.1Q tag across (a) native Ethernet, (b) SPBM (`0x8100`), (c) VXLAN, and (d) L3 Fabric Extend (SPBM inside VXLAN).',
          'Construct a diagnostic decision tree comparing the 4 commands needed to prove L2+L3 reachability in EVPN vs SPBM.'
        ]
      },
      references: [
        { label: 'Extreme Fabric Engine Documentation — SPBM vs Traditional & Overlay Fabrics', url: 'https://www.extremenetworks.com/support/documentation/fabric-engine' },
        { label: 'Extreme Fabric Engine 9.4 User Guide — SPBM Architecture', url: 'https://documentation.extremenetworks.com/FabricEngine/SW/940/' }
      ]
    }
  );

  // ===========================================================================
  // 19. extreme-campus-failure-domains-tco
  // ===========================================================================
  addTopic(
    CAT_COMPARE,
    SUB_COMPARE,
    {
      id: 'extreme-campus-failure-domains-tco',
      title: 'Campus Blast Radius, Migration Risk, Hardware Lock-In, Licensing Tiers & Team Operational Load (TCO)',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Build a Principal Architect executive business case evaluating blast radius containment, brownfield migration cost, Extreme Universal Hardware spare-pool savings, licensing subscription lock-in, and 5-year OpEx staffing.',
      tags: ['Cross-Vendor', 'TCO', 'Blast-Radius', 'Failure-Domains', 'Licensing', 'Universal-Hardware', 'OpEx'],
      overview: 'Winning an enterprise network architecture decision in front of a CIO or VP of Infrastructure requires translating technical protocols into **blast radius (risk)**, **migration downtime**, **licensing predictability (CapEx/OpEx)**, and **team operational cognitive load**. A fabric that looks cheap on hardware discount can cost 3x more over five years if mandatory cloud/DNA subscription renewals lock features, spare parts cannot be shared across campus/DC roles, or every incident requires a CCIE-level multi-protocol escalation.',
      keyConcepts: [
        {
          term: 'Blast Radius & Failure-Domain Containment',
          detail: 'Compare worst-case failure domains: (1) **Stretched L2/STP** lets one loop or TCN storm degrade an entire multi-building campus; (2) **Controller-coupled fabrics** risk fleet-wide provisioning freezes or auth outages if central controllers/PSNs partition; (3) **L3 Routed Access & SPBM** isolate edge faults locally to one closet while core IS-IS/ECMP routes around core node loss in <200 ms.'
        },
        {
          term: 'Hardware Lock-In & Universal Hardware Spare-Pool Consolidation',
          detail: 'With **Extreme Universal Hardware** (`5320`/`5420`/`5520`/`5720`/`7520`), one cold spare shelf serves BOTH traditional Switch Engine (EXOS) branches and SPBM Fabric Engine (VOSS) hospitals—and converts personas cleanly via software if organizational strategy changes. Compare that against buying separate Catalyst 9k / Nexus / Aruba CX / Gateway SKUs with non-transferable licensing.'
        },
        {
          term: 'Licensing Tier Trap & Renewal Lock-In',
          detail: 'Always model **5-year and 7-year TCO including mandatory subscriptions**: Extreme (`XIQ Navigator / Pilot` + `Premier` or perpetual base features), Cisco (`Catalyst DNA / Advantage` subscriptions required for SD-Access/advanced routing), and HPE Aruba (`Central Foundation / Advanced` + `ClearPass Access` + Gateway licensing). Clarify exactly **what breaks if a cloud license lapses** (does local switching/SPBM keep working, or do management/analytics/NAC lock out?).'
        },
        {
          term: 'Team Operational Load (FTE Skillsets & MTTR)',
          detail: 'Hardware is typically 25–35% of 5-year TCO; **engineering labor (OpEx)** is 65%+. Supporting 1 protocol (`IS-IS` SPBM) or clean `Switch Engine MLAG + XIQ` reduces MTTR and enables Tier-2 campus engineers to safely execute daily MAC/VLAN/I-SID changes without risking core STP or BGP EVPN outages.'
        }
      ],
      architectureDetails: [
        'De-Risking Brownfield Migration Without Forklift Swaps: Never pitch a big-bang "swap every switch over a weekend" migration to an operational enterprise! Designs supporting incremental coexistence (**Extreme Fabric Attach** bridging Switch Engine closets to SPBM, or **Aruba CX VSX** phased VLAN migration) eliminate weekend cutover overtime and allow smaller maintenance windows with deterministic 15-minute rollbacks.',
        'Exit Strategy & Multi-Vendor Boundaries: To minimize single-vendor lock-in even when adopting Extreme Fabric Connect inside the campus, maintain clean **standards-based L3 eBGP / OSPF handoffs** at the Campus-to-WAN (SD-WAN / Firewall) and Campus-to-Data-Center boundaries so WAN, Firewall, and DC platforms can refresh independently.',
        'Preconditions & Operational Risk Warning: Before signing any multi-year enterprise license agreement (EA), demand written vendor verification on (1) **License Expiry Behavior** (does hardware forward/route/bridge SPBM if XIQ subscription lapses temporarily?), (2) **Hardware End-of-Support dates**, and (3) **Right-to-Transfer** licenses across RMA replacements.',
        'Deterministic TCO Audit Checklist: Build every vendor comparison around identical 5-year normalized scope: identical PoE++ (`802.3bt`) wattage, identical multi-gig port density (`2.5G/5G/10G`), redundant PSUs, cold spare inventory (typically 5–8% of fleet), NAC licenses per concurrent endpoint, and 5-year cloud/on-prem management renewals.'
      ],
      cliConfigs: [
        {
          title: 'Audit Extreme Licensing Tiers & Hardware Feature Entitlements (EXOS & VOSS)',
          platform: 'Extreme Switch Engine 32.7+ & Fabric Engine 9.1+',
          code: `# === Switch Engine (EXOS) License & Hardware Audit ===
show licenses
show switch
show inline-power
show version images

# === Fabric Engine (VOSS) License & Capacity Audit ===
show license
show sys-info
show sys software
show boot config flags`
        },
        {
          title: 'Audit Multi-Switch Scale Metrics & Blast-Radius Redundancy Posture',
          platform: 'Switch Engine / Fabric Engine (Read-Only)',
          code: `# Switch Engine: Verify redundant PSU, MLAG & Stack health before TCO sign-off
show power
show mlag peer
show stacking

# Fabric Engine: Verify SPBM route/I-SID scale & vIST peer redundancy
show isis spbm
show isis statistics
show virtual-ist
show sys power`
        }
      ],
      expected: 'Simulated evidence (executive TCO & architecture review): Normalized 5-year TCO model for a 200-switch hospital campus shows **Universal Hardware** consolidating cold spares by 35% (one 5520/5720 spare pool serving both EXOS and VOSS roles), while Fabric Connect’s single-protocol IS-IS stack reduces estimated Tier-3 change/incident engineering hours by ~40% vs multi-protocol EVPN-VXLAN.',
      troubleshooting: [
        {
          symptom: 'Enterprise procurement realizes 18 months post-refresh that 40 newly purchased 5420 spares cannot replace a failed legacy distribution switch or lack advanced L3/SPBM entitlement',
          causes: [
            'Spares were stocked with mismatched base software/licenses, or teams lacked documented persona conversion (`Switch Engine <-> Fabric Engine`) procedures in runbooks.'
          ],
          resolution: [
            'Verify hardware dual-persona compatibility via `show switch` / `show sys-info`, confirm license portability in Extreme Portal / XIQ License Pool (`IQEngine` / `Pilot`), and keep golden Switch Engine + Fabric Engine images staged on an internal TFTP/HTTP recovery server.'
          ]
        },
        {
          symptom: 'Cloud management subscription expires unexpectedly during a procurement renewal delay, raising fears of a campus forwarding outage',
          causes: [
            'Operations team did not separate **Cloud Management Control Plane (XIQ GUI/CoPilot)** from **Local Switch Data/Control Plane (EXOS / VOSS SPBM)**—and forgot whether Cloud NAC (`RadSec`) was wired without local fallback!'
          ],
          resolution: [
            'Confirm via `show isis adjacencies` / `show mlag peer` that switch data/control planes run 100% locally unaffected; however, **immediately verify NAC survivability** (`fail-open` / local `ExtremeControl` / policy fallback) so expiring cloud NAC entitlements never block new endpoint logins during procurement delays.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How do you defend the 5-year TCO of Extreme Universal Hardware + Fabric Connect to a CFO when a competitor bids cheaper Day-1 access switches?',
          a: 'Compare **5-year Total Cost of Ownership (CapEx + OpEx)** rather than Day-1 hardware quotes: (1) **Spare-pool consolidation**: Universal Hardware lets one spare SKU back up both Switch Engine and Fabric Engine sites; (2) **Eliminated Gateway/Controller tax**: unlike controller-heavy SD-Access or UBT Gateway models, Fabric Connect runs autonomously without dedicated data-plane tunneling appliances; (3) **OpEx staffing**: maintaining one IS-IS protocol cuts Tier-3 MTTR and change-window labor drastically.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the single most critical licensing-expiry question an architect must verify before committing to ANY cloud-managed campus platform (XIQ, Cisco Catalyst/Meraki, Aruba Central)?',
          a: 'Ask: **"What exact functions stop working on Day 31 if a cloud subscription renewal is delayed?"** Separate management GUI/telemetry loss (acceptable temporarily) from **data-plane shutdown** (like Meraki historical lockouts) or **Cloud NAC/ZTNA authentication loss** (which blocks every new 802.1X login unless local NAC survivability or fail-open policies exist).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: 5-Year Campus TCO & Blast-Radius Architecture Decision Model',
        objectives: [
          'Quantify cold-spare consolidation, subscription renewal exposure, and MTTR labor across 3 campus designs.',
          'Audit active feature licenses and dual-PSU/redundancy baselines using Switch/Fabric Engine CLI.'
        ],
        steps: [
          'Run `show licenses` / `show power` (Switch Engine) and `show license` / `show sys power` (Fabric Engine) to build a hardware/entitlement readiness baseline.',
          'Build a 5-year TCO worksheet for a 10-building campus comparing Switch Engine MLAG, Fabric Connect SPBM, and BGP EVPN-VXLAN across CapEx, spare inventory, licensing renewals, and engineering FTE hours.'
        ]
      },
      references: [
        { label: 'Extreme Networks Universal Hardware Licensing & Platform Guide', url: 'https://www.extremenetworks.com/support/documentation/switch-engine-32-7-1' },
        { label: 'ExtremeCloud IQ Licensing & Entitlement Documentation', url: 'https://www.extremenetworks.com/support/documentation/extremecloud-iq' }
      ]
    }
  );

  // ===========================================================================
  // 20. extreme-voss-operational-tshoot
  // ===========================================================================
  addTopic(
    CAT_VOSS,
    SUB_VOSS_OPS,
    {
      id: 'extreme-voss-operational-tshoot',
      title: 'Fabric Engine Day-2 Troubleshooting Runbook: `show isis spbm`, `show virtual-ist`, `l2 ping/tracert` & Blackhole Isolation',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Execute a deterministic 4-layer Fabric Engine diagnostic pipeline correlating IS-IS adjacencies, B-VLAN unicast FIBs, IEEE 802.1ag CFM `l2 ping`/`l2 traceroute`, I-SID service bindings, and vIST/SMLT asymmetric drop scenarios.',
      tags: ['Fabric-Engine', 'VOSS', 'Troubleshooting', 'CFM', 'l2-ping', 'show-isis-spbm', 'show-virtual-ist', 'Blackhole'],
      overview: 'When an outage hits an Extreme Fabric Connect network, blind guesswork destroys uptime. Because SPBM separates the **IS-IS Backbone (B-MAC / B-VLAN)** from **Edge Service Attachments (I-SID / C-VLAN / VRF)** and **vIST/SMLT Multi-Chassis Links**, senior engineers troubleshoot systematically in **four layers**: (1) Physical & IS-IS NNI Adjacency, (2) SPBM Backbone Data Plane using native **802.1ag CFM `l2 ping` / `l2 tracert`**, (3) Edge I-SID / L3 VSN Service Mapping, and (4) vIST / SMLT / RSMLT Peer Consistency.',
      keyConcepts: [
        {
          term: 'Layer 1–2 Backbone Verification (`l2 ping` & `l2 traceroute` Over B-VLAN)',
          detail: 'Fabric Engine embeds **IEEE 802.1ag CFM (Connectivity Fault Management)** natively across SPBM B-VLANs! Running `l2 ping vlan 4051 mac <dest-bmac>` and `l2 traceroute vlan 4051 mac <dest-bmac>` (or `l2 ping vlan 4052 ...`) tests **actual hardware MAC-in-MAC data-plane forwarding** across every BCB hop—exposing silent optic/MTU/RPFC drops on one B-VLAN even when IS-IS control plane looks UP!'
        },
        {
          term: 'Detecting Single-B-VLAN Blackholes (`4051` UP vs `4052` Broken)',
          detail: 'Because odd I-SIDs traverse B-VLAN `4051` and even I-SIDs traverse B-VLAN `4052`, a missing B-VLAN `4052` tag on an intermediate carrier Metro-E link or an asymmetric L1 metric on one path blackholes **50% of all tenant services (all even I-SIDs)** while odd I-SIDs pass 100% cleanly!'
        },
        {
          term: 'Asymmetric / Orphan Blackhole Across vIST + SMLT',
          detail: 'If vIST Peer A loses its SPBM NNI uplinks while its SMLT access port stays up (`or` its vIST peer-IP loses reachability), remote BEBs still see the shared `smlt-virtual-bmac` or stale adjacency unless NNI failure triggers properly—blackholing half of LACP-hashed flows (`show virtual-ist`, `show smlt mlt`).'
        },
        {
          term: 'VRF / L3 VSN Next-Hop & ARP Correlation (`show isis spbm ip-unicast-fib`)',
          detail: 'Never check `show ip route` in GRT when debugging a tenant VRF! Always scope to `show ip route vrf <name>`, `show isis spbm ip-unicast-fib id <l3-isid>`, and `show ip arp vrf <name>` to prove both local ARP resolution and remote BEB B-MAC next-hop installation.'
        }
      ],
      architectureDetails: [
        'Always Test BOTH B-VLANs (`4051` and `4052`) During Incident Triage: A classic SPBM false-positive occurs when an engineer tests a probe inside an odd I-SID (`B-VLAN 4051`), sees clean pings, and declares the core healthy—while every service on an even I-SID (`B-VLAN 4052`) is blackholed across a misconfigured carrier/NNI link. Running `l2 ping vlan 4051` AND `l2 ping vlan 4052` toward the remote BEB B-MAC catches split-B-VLAN failures in 10 seconds.',
        'CFM Enablement Prerequisite: To use `l2 ping`, `l2 traceroute`, and `l2 tracetree` across SPBM, ensure `cfm spbm enable` (under global/SPBM CFM config with matching MD level) is provisioned in your Day-0 golden Fabric Engine template across every BEB and BCB!',
        'Preconditions & Operational Risk Warning: Never bounce a live NNI port or execute `router isis -> shutdown` across a production core switch just to clear an asymmetric flow! Isolate the exact broken B-VLAN, I-SID, or SMLT leg via read-only CFM/`show` commands first; if testing a fix on an SMLT peer, confirm `show virtual-ist` is `UP` and drain only the single degraded SMLT `mlt` leg cleanly.',
        'Deterministic Rollback Procedure: Capture `show tech` (or `show isis lsdb`, `show isis spbm unicast-fib`, `show virtual-ist`, `show vlan i-sid`) prior to any corrective change. If modifying an IS-IS link metric, B-VLAN allowance, or I-SID binding worsens packet loss, revert the exact single line (`isis l1-metric <orig>` / `no vlan i-sid ...`) immediately and re-run `l2 ping` across both `4051` and `4052` to confirm recovery.'
      ],
      cliConfigs: [
        {
          title: 'Four-Layer Fabric Engine SPBM Triage Pipeline (Control Plane -> CFM Data Plane -> Service -> vIST)',
          platform: 'Extreme Fabric Engine 9.1 / 9.4 (Read-Only)',
          code: `# === LAYER 1: Physical Optics & IS-IS Control Plane ===
show interfaces gigabitEthernet transceiver-detail 1/49-1/50
show isis adjacencies
show isis spbm
show isis lsdb

# === LAYER 2: SPBM Backbone Data Plane (Test BOTH Primary & Secondary B-VLANs!) ===
show isis spbm unicast-fib
l2 ping vlan 4051 mac 00:04:96:aa:bb:22
l2 ping vlan 4052 mac 00:04:96:aa:bb:22
l2 traceroute vlan 4052 mac 00:04:96:aa:bb:22

# === LAYER 3: Edge L2/L3 VSN Service Bindings ===
show vlan i-sid
show isis spbm i-sid all
show ip route vrf CORP_PROD
show isis spbm ip-unicast-fib id 500010

# === LAYER 4: vIST, SMLT & RSMLT Redundancy ===
show virtual-ist
show smlt mlt
show ip rsmlt`
        },
        {
          title: 'Enable Native 802.1ag CFM SPBM Diagnostics in Day-0 Golden Template',
          platform: 'Extreme Fabric Engine 9.1 / 9.4',
          code: `configure terminal
cfm spbm mepid 11
cfm spbm level 4
cfm spbm enable

# Verify CFM MEP/MIP readiness across B-VLANs 4051 & 4052:
show cfm spbm
show cfm maintenance-endpoint`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show isis adjacencies` is `UP` on all NNI ports, yet `l2 ping vlan 4051 mac 00:04:96:aa:bb:22` returns `100% success` while `l2 ping vlan 4052 mac 00:04:96:aa:bb:22` returns `0% success` (`l2 traceroute` stalls at intermediate Metro-E hop carrying only B-VLAN `4051`)—pinpointing an exact single-B-VLAN carrier filter causing every even I-SID to blackhole.',
      troubleshooting: [
        {
          symptom: 'Odd I-SID services (`101001`, `500011`) pass traffic cleanly across two campuses, while even I-SID services (`101002`, `500010`) experience 100% packet loss despite `show isis adjacencies` = `UP`',
          causes: [
            'An intermediate carrier L2 circuit or mismatched `b-vid` configuration dropped or omitted Secondary B-VLAN `4052` while passing Primary B-VLAN `4051` (IS-IS IIHs traverse `4051` primary only or untagged/primary control).'
          ],
          resolution: [
            'Run `l2 ping vlan 4051 mac <remote-bmac>` vs `l2 ping vlan 4052 mac <remote-bmac>` and `l2 traceroute vlan 4052` to identify the exact hop dropping `4052`.',
            'Add `4052` to the carrier VLAN list or `b-vid 4051,4052` on the misconfigured switch and re-verify `l2 ping vlan 4052` reaches 100%.'
          ]
        },
        {
          symptom: 'Exactly ~50% of flows to a dual-homed server cluster behind a vIST/SMLT pair blackhole silently after maintenance on Peer B',
          causes: [
            '`show virtual-ist` shows `Status: DOWN` (or Peer B lost its NNI uplinks / has mismatched `smlt-virtual-bmac`), yet downstream SMLT port `mlt 10` on Peer B stayed UP (`Current: unresolved` or forwarding into an isolated island).'
          ],
          resolution: [
            'Run `show virtual-ist`, `show smlt mlt`, and `show isis spbm` on both vIST peers immediately; if Peer B NNI or vIST sync is broken, administratively `shutdown` Peer B’s downstream SMLT `mlt` ports so the downstream switch/server hashes 100% of flows cleanly onto healthy Peer A while Peer B is repaired.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How can 50% of your campus VLANs/VRFs work cleanly while the other 50% suffer total blackhole across an SPBM core—even when `show isis adjacencies` shows every NNI link UP?',
          a: 'Fabric Engine balances odd I-SIDs onto Primary B-VLAN (`4051`) and even I-SIDs onto Secondary B-VLAN (`4052`). If an intermediate switch or carrier Metro-E trunk passes `4051` (allowing IS-IS control adjacencies to stay `UP`) but drops/omits B-VLAN `4052`, every odd I-SID succeeds while every even I-SID silently blackholes! Running `l2 ping vlan 4051` vs `l2 ping vlan 4052` isolates the exact fault immediately.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is `l2 traceroute vlan <bvid> mac <remote-bmac>` superior to standard IP `traceroute` when debugging an SPBM fabric?',
          a: 'Standard IP `traceroute` never sees intermediate SPBM Backbone Core Bridges (BCBs) because customer IP packets travel encapsulated inside 802.1ah MAC-in-MAC headers with zero TTL decrement inside the core ("stealth core"). IEEE 802.1ag CFM `l2 traceroute` operates directly on the outer `B-VLAN + B-MAC` data plane, revealing every physical BCB hop and identifying exact silent blackholes or ECMP path divergence.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Isolate a Simulated B-VLAN 4052 Blackhole & vIST Split Using CFM `l2 traceroute`',
        objectives: [
          'Verify IEEE 802.1ag `cfm spbm` readiness across BEBs and BCBs.',
          'Diagnose a single-B-VLAN drop (`4051` OK vs `4052` failed) and an asymmetric vIST SMLT failure.'
        ],
        steps: [
          'Enable `cfm spbm` on all lab Fabric Engine nodes and run `l2 ping vlan 4051` + `l2 ping vlan 4052` toward each BEB B-MAC.',
          'Simulate removing `4052` on an intermediate transit path and observe odd I-SID (`101001`) passing while even I-SID (`101002`) drops—pinpointing the broken hop with `l2 traceroute vlan 4052`.',
          'Check `show virtual-ist` and `show smlt mlt` while isolating vIST control VLAN `4000`, documenting the exact safe port-drain procedure.'
        ]
      },
      references: [
        { label: 'Extreme Fabric Engine 9.4 User Guide — CFM, `l2 ping`, `l2 traceroute` & Diagnostics', url: 'https://documentation.extremenetworks.com/FabricEngine/SW/940/' },
        { label: 'Extreme Fabric Engine User Guide — IS-IS & SPBM Troubleshooting', url: 'https://documentation.extremenetworks.com/FABRICENGINE/SW/89/FabricEngineUserGuide/GUID-9CEFD4CF-9B51-4632-B924-FA2994A1BB6D.shtml' }
      ]
    }
  );
})();
