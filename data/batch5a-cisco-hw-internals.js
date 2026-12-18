/**
 * Batch 5A Cisco Catalyst 9000 Hardware, ASICs & Platform Internals Curriculum:
 * - Subcategory 1 (cat9k-hardware-models): 5 topics covering Catalyst 9200/9300/9400/9500/9600 SKU families, fabrics, PSUs & migration boundaries
 * - Subcategory 2 (cat9k-forwarding-cpu): 5 topics covering UADP 2.0/3.0 vs Silicon One Q200 pipelines, CAM/TCAM/SDM, buffers/microbursts, CoPP/DOM & fault isolation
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

  const hwCategory = {
    id: 'cisco-hw-forwarding',
    name: 'Catalyst 9000 Hardware, ASICs & Platform Internals',
    icon: '🔬',
    summary:
      'Catalyst 9200/9300/9400/9500/9600 chassis and stacking hardware architecture, UADP 2.0/3.0 vs Silicon One Q200 forwarding pipelines, CAM/TCAM/FIB/SDM memory isolation, buffer/queue congestion, CoPP/CPU punting, and hardware vs routing triage.'
  };

  const hwModelsSub = {
    id: 'cat9k-hardware-models',
    name: 'Catalyst 9200–9600 Hardware Architecture & Replacement Planning',
    summary:
      'SKU-by-SKU roles, modular vs fixed uplinks, chassis/slot/SUP fabrics, stack bandwidths, StackPower vs PSU limits, and platform migration boundaries.'
  };

  const fwdCpuSub = {
    id: 'cat9k-forwarding-cpu',
    name: 'ASIC Pipelines, TCAM, Buffers, CoPP & Hardware Isolation',
    summary:
      'Silicon packet walk, CEF/CAM/TCAM/SDM capacity planning, egress buffer VoQs and microbursts, control-plane punts, and separating routing bugs from Layer 1 or ASIC faults.'
  };

  // ===========================================================================
  // SUBCATEGORY 1: CATALYST 9200-9600 HARDWARE ARCHITECTURE & REPLACEMENT PLANNING
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 1. c9k-hw-c9200-architecture
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    hwCategory,
    hwModelsSub,
    {
      id: 'c9k-hw-c9200-architecture',
      title: 'Catalyst 9200 vs 9200L vs 9200CX Architecture, Stacking Boundaries & Replacement Planning',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Differentiate Catalyst 9200, 9200L, and 9200CX UADP 2.0 Mini hardware boundaries—modular vs fixed uplinks, StackWise-160 vs StackWise-80 mixed-stack prohibitions, FRU vs fixed fans, PoE+ budgets, and cold-reload-only Install mode.',
      tags: [
        'IOS-XE 17.15',
        'Catalyst 9200',
        'C9200L',
        'C9200CX',
        'UADP 2.0 Mini',
        'StackWise-160',
        'StackWise-80',
        'Replacement Planning'
      ],
      overview:
        'Although Catalyst 9200, 9200L, and compact fanless 9200CX switches share the UADP 2.0 Mini SoC and run unified IOS-XE 17.x images, treating them as interchangeable branch or closet spares causes costly RMA delays and emergency outages. Modular C9200 models support C9200-NM network modules, StackWise-160, and dual field-replaceable fans, whereas C9200L locks into fixed uplinks, StackWise-80, and non-replaceable internal fans—and C9200CX omits hardware stacking and C9200-NM slots completely. Architects must also budget single- vs dual-PSU PoE+ ceilings, respect PWR-C5 vs PWR-C6 family alignment, and schedule full cold-reload windows because xFSU and ISSU are unsupported on UADP 2.0 Mini.',
      keyConcepts: [
        {
          term: 'UADP 2.0 Mini SoC Architecture',
          detail:
            'Single-chip UADP 2.0 Mini silicon integrates the programmable forwarding pipeline and control-plane ARM CPU into one package, reducing cost and power draw for branch/edge closets while bounding TCAM, route scale, and packet buffer depth compared to full UADP 2.0/3.0 on Catalyst 9300/9500.'
        },
        {
          term: 'Modular C9200-NM Uplinks vs Fixed C9200L / C9200CX Uplinks',
          detail:
            'Standard C9200 switches accept hot-swappable uplink modules (`C9200-NM-4G`, `C9200-NM-4X` 4x10G, `C9200-NM-2Y` 2x25G, `C9200-NM-2Q` 2x40G). `C9200L` ships with soldered fixed uplinks (4x1G, 4x10G, or 2x25G/40G per PID), and fanless `C9200CX` compact models provide fixed front-panel 1G/10G uplinks with zero `C9200-NM` bay.'
        },
        {
          term: 'StackWise-160 vs StackWise-80 & Mixed-Stack Prohibition',
          detail:
            '`C9200` uses `C9200-STACK-KIT` for 160 Gbps ring stacking (`StackWise-160`, max 8 members), while `C9200L` uses `C9200L-STACK-KIT` for 80 Gbps (`StackWise-80`, max 8 members). Mixing `C9200` and `C9200L` in the same physical stack is strictly unsupported, and `C9200CX` has no hardware stacking backplane at all.'
        },
        {
          term: 'FRU Fans (`C9200`) vs Fixed Fans (`C9200L`) & PSU Families',
          detail:
            '`C9200` features two hot-swappable FRU fan modules (`C9200-FAN=`) and `PWR-C6` PSUs (`125W`/`600W`/`1000W` AC, `715W` DC), whereas `C9200L` uses two fixed internal fans (a fan failure requires whole-chassis RMA) and `PWR-C5` PSUs. Neither platform supports Cisco StackPower.'
        },
        {
          term: 'PoE+ Budget Scaling & Cold-Reload-Only Install Mode',
          detail:
            'Standard PoE+ models (`24P`/`48P`) scale to `370W` or `740W` PoE+ (and up to `1440W` on high-density `48PXG` mGig SKUs with dual 1KW PSUs) depending on PSU redundancy mode (`combined` vs `redundant`). All 9200 variants run `Install` mode (`packages.conf`) for clean flash lifecycle, but neither `ISSU` nor `xFSU` is supported—every OS upgrade executes a full cold reload.'
        }
      ],
      architectureDetails: [
        'Preconditions: Before staging a Catalyst 9200/9200L closet or RMA replacement, verify exact PID alignment (`C9200` vs `C9200L` vs `C9200CX`), matching Network Essentials/Advantage licensing, identical `STACK-KIT` adapter/cable generation (`STACK-T4`), and IOS-XE 17.x Install mode image parity across all stack members.',
        'Platform Limits: Maximum 8 switches per StackWise-160 or StackWise-80 stack; zero StackPower power sharing across members; no `xFSU`/`ISSU` fast reload on UADP 2.0 Mini; `C9200CX` supports only standalone operation (no backplane stacking and no `C9200-NM` expansion). Standard 48P full-PoE+ requires dual `1000W` PSUs or non-redundant combined capacity to reach `740W`–`1440W` while preserving N+1 PSU survivability.',
        'Operational Risk Warning: Shipping a `C9200L` spare to replace a failed `C9200` stack member leaves the closet isolated because mixed `C9200` + `C9200L` stacks fail to join AND existing `C9200-NM` uplink modules cannot physically plug into a `C9200L`. Likewise, failing to reserve N+1 PSU headroom causes access ports to drop APs/cameras immediately if one PSU trips.',
        'Deterministic Rollback: Export pre-change `show running-config`, `show switch`, and `flash:packages.conf` baselines. During an Install-mode upgrade failure, revert via `install rollback to committed` or boot the prior committed `packages.conf` snapshot; for a failed stack member RMA, pre-provision the exact matching PID slot (`switch <n> provision <PID>`) and re-seat the healthy original member or spare before committing startup config.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9200 Stack Provisioning, PSU Redundancy & Install-Mode Baseline',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9200 / 9200L)',
          code: `! === 1. Deterministic Stack Priority & RMA PID Pre-Provisioning ===
switch 1 priority 15
switch 2 priority 14
! Pre-stage exact matching PID (never mix C9200 with C9200L)
switch 3 provision C9200-48P
!
! === 2. Enforce PSU N+1 Redundancy & PoE Policing Safety ===
power supply autoLC
! Keep N+1 PSU protection rather than oversubscribing combined power blindly
interface range GigabitEthernet1/0/1 - 48
 power inline auto
!
! === 3. Install-Mode Verification & Flash Cleanup Before Upgrade ===
! install add file flash:cat9k_lite_iosxe.17.15.02.SPA.bin activate commit
! Always verify boot variable points to packages.conf before reload:
! boot system flash:packages.conf`
        },
        {
          title: 'Platform Hardware Inventory, Stack Ring, FRU Cooling & Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show switch
show switch stack-ports summary
show platform
show environment all
show power inline
show version | include System image|Model|Install
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Switch# show switch
! Switch/Stack Mac Address : 001e.bd00.1200 - Local Mac Address
! Mac persistency wait time: Indefinite
!                                              H/W   Current
! Switch#   Role    Mac Address     Priority Version  State
! ------------------------------------------------------------
! *1       Active   001e.bd00.1200     15     V03     Ready
!  2       Standby  001e.bd00.1300     14     V03     Ready
!  3       Member   001e.bd00.1400     1      V03     Ready
!
! Switch# show platform
! Chassis type: C9200-48P
! Slot      Type                State                 Insert time (ago)
! --------- ------------------- --------------------- -----------------
! 1         C9200-48P           ok                    12w3d
!  1/1      C9200-NM-4X         ok                    12w3d
! P0        PWR-C6-1KWAC        ok                    12w3d
! P1        PWR-C6-1KWAC        ok                    12w3d
! F1        C9200-FAN           ok                    12w3d`
        }
      ],
      expected:
        'Simulated evidence: `show switch` confirms all `C9200-48P` members in `Ready` state with deterministic priorities `15/14/1`, `show switch stack-ports summary` confirms full `StackWise-160` bidirectional ring `OK`, `show platform` verifies `C9200-NM-4X` and dual `PWR-C6-1KWAC` + FRU `C9200-FAN` status `ok`, and `show version` confirms `INSTALL` mode booting `packages.conf`.',
      comparisonTable: {
        title: 'Catalyst 9200 vs 9200L vs 9200CX Hardware Comparison',
        headers: ['Hardware Attribute', 'Catalyst 9200 (Modular)', 'Catalyst 9200L (Fixed)', 'Catalyst 9200CX (Compact)'],
        rows: [
          ['ASIC Silicon', 'UADP 2.0 Mini (integrated CPU)', 'UADP 2.0 Mini (integrated CPU)', 'UADP 2.0 Mini (integrated CPU)'],
          ['Uplink Architecture', 'Modular `C9200-NM-4G/4X/2Y/2Q`', 'Fixed built-in 1G/10G/25G/40G', 'Fixed front-panel 1G/10G (no NM slot)'],
          ['Hardware Stacking', 'StackWise-160 (160 Gbps, max 8)', 'StackWise-80 (80 Gbps, max 8)', 'Unsupported (standalone only)'],
          ['Fan Architecture', '2x Hot-swappable FRU fans (`C9200-FAN`)', '2x Fixed internal fans (non-FRU)', 'Fanless convection cooling'],
          ['PSU Family & StackPower', '`PWR-C6` dual FRU; no StackPower', '`PWR-C5` dual FRU; no StackPower', 'Internal/external PSU per SKU; no StackPower'],
          ['Upgrade Mode', 'Install mode (cold reload only)', 'Install mode (cold reload only)', 'Install mode (cold reload only)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Emergency RMA `C9200L-48P-4X` powered on with `C9200-STACK-KIT` attached fails to join an existing `C9200-48P` closet stack and boots isolated',
          causes: [
            'Catalyst 9200 (`StackWise-160`) and Catalyst 9200L (`StackWise-80`) use incompatible stacking adapters/bandwidths and Cisco prohibits mixed C9200 + C9200L stacks.',
            'Provisioned slot PID (`switch 3 provision C9200-48P`) mismatches the inserted `C9200L` hardware PID.'
          ],
          resolution: [
            'Confirm exact chassis PIDs via `show inventory` and `show switch` before dispatching spares.',
            'Replace with a matching `C9200-48P` modular unit (matching `C9200-STACK-KIT` and `C9200-NM-*` module), or deploy the `C9200L` only as a standalone uplinked switch during temporary emergency recovery.'
          ]
        },
        {
          symptom:
            '`show environment fan` on a `C9200L-24P-4G` closet switch raises a critical `FAN FAULTY` alarm while airflow remains weak on one side',
          causes: [
            'One of the two non-replaceable internal fixed chassis fans inside the `C9200L` failed mechanically or jammed with dust.'
          ],
          resolution: [
            'Inspect `show environment all` and `show logging | include FAN|TEMP` to confirm remaining thermal margin (a single surviving internal fan prevents immediate shutdown at moderate ambient temperatures).',
            'Because `C9200L` fans are fixed inside the chassis (unlike FRU `C9200-FAN` trays on modular `C9200`), stage a full chassis RMA replacement during the next maintenance window.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can a Catalyst 9200L never serve as a drop-in RMA spare inside a Catalyst 9200 StackWise-160 stack even when port count and IOS-XE image version match?',
          a: 'Modular Catalyst 9200 models run StackWise-160 (`C9200-STACK-KIT`) while fixed-uplink Catalyst 9200L models run StackWise-80 (`C9200L-STACK-KIT`). Cisco hardware and IOS-XE stack manager strictly prohibit mixed C9200 + C9200L stacking, and `C9200-NM` uplink modules do not fit C9200L chassis.',
          difficulty: 'Senior'
        },
        {
          q: 'What hardware resiliency trade-offs do you accept when procuring Catalyst 9200L instead of modular Catalyst 9200 for a remote IDF closet?',
          a: 'Beyond halving stack ring bandwidth (`80 Gbps` vs `160 Gbps`) and losing modular uplink swap flexibility (`C9200-NM`), `C9200L` uses fixed internal chassis fans instead of field-replaceable `C9200-FAN` modules. A failed fan on `C9200` is a 2-minute hot swap, whereas on `C9200L` it requires a full switch RMA and closet downtime.',
          difficulty: 'Senior'
        },
        {
          q: 'Why must Catalyst 9200/9200L/9200CX maintenance plans budget a full 5–10 minute data-plane reload window instead of expecting xFSU sub-second hitless patching?',
          a: 'Catalyst 9200 family switches run on UADP 2.0 Mini SoC silicon, which omits support for Extended Fast Software Upgrade (`xFSU`) and `ISSU`. Even in `Install` mode (`packages.conf`), every IOS-XE release upgrade executes a cold reload across all stack members simultaneously.',
          difficulty: 'Principal'
        },
        {
          q: 'Where does Catalyst 9200CX fit cleanly in an enterprise campus design, and what two architectural assumptions break if an engineer treats it like a miniature C9200?',
          a: 'Fanless `C9200CX` fits noise-sensitive open offices, conference rooms, or hospital patient rooms needing 8–12 PoE+ copper ports without cooling fans. Treating it like a mini `C9200` breaks immediately on two hardware limits: `C9200CX` has zero hardware stacking ports (every unit is an independent control plane) and zero `C9200-NM` modular uplink slots.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Audit Catalyst 9200 Family Stack Compatibility, FRU Inventory & PoE Headroom',
        objectives: [
          'Verify `Install` mode `packages.conf` boot readiness and stack ring health across C9200 members.',
          'Model single-PSU loss against 740W/1440W PoE+ demand to confirm N+1 survivability.'
        ],
        steps: [
          'Run `show switch`, `show switch stack-ports summary`, and `show platform` on a C9200 stack to verify matching PIDs, `StackWise-160` ring state, and `C9200-FAN`/`PWR-C6` FRUs.',
          'Inspect `show power inline` and `show environment power all` to calculate available PoE+ wattage if PSU `P1` fails.',
          'Verify `show version` reports `INSTALL` mode and `show boot` points to `flash:packages.conf` prior to staging an IOS-XE 17.15 upgrade.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9200 Series Switches Data Sheet',
          url: 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9200-series-switches/nb-06-cat9200-ser-data-sheet-cte-en.html'
        },
        {
          label: 'Cisco Catalyst 9200 System Management Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9200/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9200_cg.html'
        },
        {
          label: 'Release Notes for Cisco Catalyst 9200 Series Switches (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9200/software/release/17-15/release_notes/ol-17-15-9200.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 2. c9k-hw-c9300-family
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    hwCategory,
    hwModelsSub,
    {
      id: 'c9k-hw-c9300-family',
      title: 'Catalyst 9300, 9300L, 9300X & 9300LM Engineering Comparison, StackPower & 100G Uplinks',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect Catalyst 9300-series access closets across C9300 (UADP 2.0), C9300X (UADP 2.0sec 100G IPsec), C9300L, and C9300LM while avoiding StackWise ring mismatches, StackPower omissions, C9300LM PWR-C6 PSU traps, and uplink module incompatibilities.',
      tags: [
        'IOS-XE 17.15',
        'Catalyst 9300',
        'C9300X',
        'C9300L',
        'C9300LM',
        'UADP 2.0sec',
        'StackWise-1T',
        'StackPower'
      ],
      overview:
        'The Catalyst 9300 family spans four distinct sub-architectures that look similar on rack elevations yet diverge sharply on ASIC capabilities, stack backplane bandwidth, power sharing, PSU families, and uplink module compatibility. Standard C9300 switches run UADP 2.0 with StackWise-480 and StackPower, whereas C9300X upgrades to UADP 2.0sec with native 100G hardware IPsec + QAT crypto acceleration, StackWise-1T, and 100G/25G/mGig `C9300X-NM` modules. Fixed-uplink `C9300L` and compact-depth `C9300LM` drop to StackWise-320, omit StackPower entirely, and—critically for field spares—`C9300LM` introduces dedicated `PWR-C6-600WAC`/`PWR-C6-1KWAC` PSUs incompatible with standard `PWR-C1` supplies.',
      keyConcepts: [
        {
          term: 'UADP 2.0 (`C9300`/`C9300L`/`C9300LM`) vs UADP 2.0sec (`C9300X`)',
          detail:
            'Baseline `C9300`, `C9300L`, and `C9300LM` run UADP 2.0 ASICs (28nm programmable pipeline with MACsec-256). `C9300X` introduces `UADP 2.0sec`, integrating dedicated hardware **100G line-rate IPsec** encryption engines alongside Intel QAT offload on the x86 CPU complex for high-throughput SD-WAN/SIG/cloud-tunneling edge closets.'
        },
        {
          term: 'StackWise-480 vs StackWise-320 vs StackWise-1T & Mixing Rules',
          detail:
            '`C9300` delivers `480 Gbps` (`StackWise-480`), `C9300X` delivers `1 Tbps` (`StackWise-1T`), and `C9300L`/`C9300LM` deliver `320 Gbps` (`StackWise-320`). `C9300` and `C9300X` CAN mix in one stack (`STACK-T1`), automatically negotiating down to `480 Gbps`; `C9300L` (`STACK-T3`) and `C9300LM` (`STACK-T3A`) CANNOT mix with `C9300`/`C9300X`.'
        },
        {
          term: 'Cisco StackPower (`C9300`/`C9300X`) vs Absence on `C9300L`/`C9300LM`',
          detail:
            'Modular `C9300` and `C9300X` include rear StackPower ports (`CAB-SPWR-30CM`/`150CM`) pooling power across up to 4 switches (`Power Sharing` or `Redundant` mode), allowing a single PSU per switch with shared N+1 survivability. `C9300L` and `C9300LM` completely lack StackPower ports and rely strictly on local dual PSUs per chassis.'
        },
        {
          term: 'PSU Family Boundary: `PWR-C1` vs `C9300LM` `PWR-C6`',
          detail:
            '`C9300`, `C9300L`, and `C9300X` accept `PWR-C1` series supplies (`350W`, `715W`, `1100W`, and `1900W` on high-power `C9300X` UPOE+ SKUs—note `1900W` derates to `1500W` at `115V`). Conversely, `C9300LM` uses compact `PWR-C6-600WAC` and `PWR-C6-1KWAC` PSUs that physically and electrically do NOT interchange with `PWR-C1`.'
        },
        {
          term: '100G / 25G / mGig Uplink Modules (`C9300X-NM` vs `C9300-NM`)',
          detail:
            '`C9300X` uses `C9300X-NM-2C` (2x 40/100G QSFP28), `C9300X-NM-4C` (4x 40/100G on select high-capacity SKUs like `C9300X-48HX`/`24Y`), `C9300X-NM-8Y` (8x 1/10/25G SFP28), and `C9300X-NM-8M` (8x 1/2.5/5/10G mGig). Standard `C9300` uses `C9300-NM-4M` (4x mGig), `C9300-NM-8X`, or `C9300-NM-2Y`—and `C9300-NM` vs `C9300X-NM` modules are NOT cross-compatible.'
        }
      ],
      architectureDetails: [
        'Preconditions: Before procuring or migrating a Catalyst 9300 stack, verify Wi-Fi 6E/7 AP mGig (2.5G/5G/10G) + UPOE+ (60W/90W 802.3bt) draw, closet depth (`C9300LM` fits shallow 12-inch cabinets), uplink speed (`C9300X-NM-2C` 100G vs fixed `4x25G`), and whether StackPower pooling is required.',
        'Platform Limits: StackPower supports max 4 switches per power stack (even inside an 8-switch data stack, split StackPower into two 4-switch power rings); `C9300`+`C9300X` mixed stacks cap ring speed at `480 Gbps` and require IOS-XE 17.6+/17.15 parity; `C9300X` `UADP 2.0sec` hardware IPsec mandates Network Advantage + HSECK9/appropriate crypto licensing; `C9300LM` mandates `PWR-C6-600WAC`/`1KWAC` and `C9300L-STACK-KIT2` (`STACK-T3A`).',
        'Operational Risk Warning: Assuming `PWR-C1-1100WAC` spares fit a `C9300LM` closet causes immediate spare failure during a PSU outage; similarly, plugging a single `C9300L` into a `C9300` stack leaves the `C9300L` stranded because `StackWise-320` cannot join `StackWise-480`/`1T`. On `C9300X` with `PWR-C1-1900WAC-P`, feeding `115V` AC silently derates PSU output to `1500W`—starving dense 90W UPOE+ deployments.',
        'Deterministic Rollback: Snapshot `show switch`, `show stack-power`, `show inventory`, and `show running-config` before modifying StackPower modes or adding mixed `C9300X` members. If a newly inserted `C9300X` triggers SDM/license/IOS mismatch in a `C9300` stack, unstack the candidate member cleanly, boot it standalone to align IOS-XE `Install` mode and `sdm prefer`, and restore prior `stack-power` redundant mode before re-cabling.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300/9300X StackPower Ring, UPOE+ Budgeting & 100G Uplink Inspection',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9300X)',
          code: `! === 1. Configure StackPower Mode for N+1 Shared Redundancy (C9300/C9300X Only) ===
stack-power stack SP_CLOSET_A
 mode redundant strict
!
stack-power switch 1
 standalone-disable
!
! === 2. Verify High-Power UPOE+ (802.3bt) & mGig Interface Budgeting ===
interface range TwentyFiveGigE1/1/1 - 2
 description UPLINK-C9300X-NM-8Y-TO-CORE
 channel-group 10 mode active
!
interface range TenGigabitEthernet1/0/1 - 24
 description WIFI7-AP-MGIG-UPOE-PLUS
 switchport mode trunk
 power inline auto max 90000
 spanning-tree portfast trunk`
        },
        {
          title: 'Catalyst 9300 Stack, StackPower, PSU & Network Module Telemetry',
          platform: 'Cisco IOS-XE 17.15',
          code: `show switch stack-bandwidth
show stack-power
show stack-power detail
show inventory | include C9300|NM|PWR
show power inline
!
! === Simulated IOS-XE CLI Output (offline model) ===
! Switch# show switch stack-bandwidth
! Switch#   Role      Mac Address     StackBandwidth   State
! ------------------------------------------------------------
! *1        Active    00a7.4210.1000     1T              Ready
!  2        Standby   00a7.4210.2000     1T              Ready
!
! Switch# show stack-power
! Power Stack           Stack   Stack    Total   Rsvd    Alloc   Sw_Avail  Num  Num
! Name                  Mode    Topolgy  Pwr(W)  Pwr(W)  Pwr(W)  Pwr(W)    SW   PS
! --------------------  ------  -------  ------  ------  ------  --------  ---  ---
! SP_CLOSET_A           SP-PS   Ring     2200    1100    640     460       2    2`
        }
      ],
      expected:
        'Simulated evidence: `show switch stack-bandwidth` confirms `StackWise-1T` (`1T`) across pure `C9300X` members (or `480G` if mixed with `C9300`), `show stack-power` shows `Ring` topology with `1100W` reserved for N+1 PSU failover, and `show inventory` validates `C9300X-NM-2C`/`8Y` alongside `PWR-C1` supplies (or `PWR-C6` on `C9300LM`).',
      comparisonTable: {
        title: 'Catalyst 9300 Sub-Family Hardware Matrix',
        headers: ['Feature', 'C9300', 'C9300X', 'C9300L', 'C9300LM'],
        rows: [
          ['ASIC', 'UADP 2.0', 'UADP 2.0sec (100G IPsec + QAT)', 'UADP 2.0', 'UADP 2.0 (compact depth)'],
          ['Stack Bandwidth', 'StackWise-480 (480G)', 'StackWise-1T (1T; 480G if mixed w/ 9300)', 'StackWise-320 (`STACK-T3`)', 'StackWise-320 (`STACK-T3A`)'],
          ['StackPower', 'Yes (max 4 per power ring)', 'Yes (max 4 per power ring)', 'No', 'No'],
          ['PSU Family', '`PWR-C1` (350/715/1100W)', '`PWR-C1` (715/1100/1900W)', '`PWR-C1` (350/715/1100W)', '`PWR-C6` (600W/1KW AC, 715W DC)'],
          ['Uplink Slot', 'Modular `C9300-NM` (`4M`/`8X`/`2Y`)', 'Modular `C9300X-NM` (`2C`/`4C`/`8Y`/`8M`)', 'Fixed 1G/10G/25G/40G', 'Fixed 4x10G or 4x25G (`-4Y`)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Two `C9300X` switches mixed with two incumbent `C9300` switches report `StackBandwidth: 480G` instead of `1T` and reject a newly inserted `C9300-NM-4M` inside the `C9300X` bay',
          causes: [
            'Mixing `C9300` (`480G`) and `C9300X` (`1T`) forces the entire stack ring down to `480 Gbps`.',
            '`C9300-NM-4M` is exclusively for baseline `C9300`; `C9300X` rejects `C9300-NM` cards and requires `C9300X-NM-8M` (8x mGig), `C9300X-NM-8Y`, or `C9300X-NM-2C`/`4C`.'
          ],
          resolution: [
            'Verify `show switch stack-bandwidth` and accept `480G` during phased migration, or segregate pure `C9300X` stacks for full `1T` backplane throughput.',
            'Install an authentic `C9300X-NM-*` module in `C9300X` bays and reserve `C9300-NM-4M` strictly for baseline `C9300` chassis.'
          ]
        },
        {
          symptom:
            'Field engineer attempts to install a spare `PWR-C1-715WAC` from central depot into a `C9300LM-48U-4Y` closet switch and PSU fails to seat',
          causes: [
            'Compact `C9300LM` chassis use the dedicated `PWR-C6-600WAC` / `PWR-C6-1KWAC` power supply form factor and cannot accept standard `PWR-C1` modules.'
          ],
          resolution: [
            'Check `show inventory` on the deployed `C9300LM` fleet and stock dedicated `PWR-C6-600WAC` / `PWR-C6-1KWAC` depot spares separately from `PWR-C1` spares.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does StackPower reduce capital PSU cost in a 4-switch Catalyst 9300X closet, and why does that design fail completely if procurement substitutes C9300L or C9300LM switches?',
          a: 'On `C9300`/`C9300X`, StackPower links up to 4 switches into a shared DC power bus (`CAB-SPWR`), allowing each switch to run with 1 local PSU + 1 shared pool reserve instead of 2 local PSUs per switch (`4+1` vs `8` PSUs). `C9300L` and `C9300LM` completely omit StackPower hardware ports, forcing every switch to carry dual local PSUs for N+1 resilience.',
          difficulty: 'Principal'
        },
        {
          q: 'What exact hardware capabilities distinguish `UADP 2.0sec` in the Catalyst 9300X from standard `UADP 2.0` in the Catalyst 9300?',
          a: '`UADP 2.0sec` adds dedicated hardware-accelerated line-rate 100G IPsec encryption (IKEv2/AES-256 site-to-site and SIG cloud tunnels without CPU bottleneck) alongside Intel QAT offload on the x86 complex and `StackWise-1T` (1 Tbps) backplane support.',
          difficulty: 'Senior'
        },
        {
          q: 'A team wants to standardize on a single Catalyst 9300 uplink module SKU (`C9300X-NM-4M`) and one PSU spare (`PWR-C1-1100WAC`) across C9300, C9300X, and C9300LM closets. Catch the two fatal Bill-of-Materials errors.',
          a: 'First, `C9300X-NM-4M` does not exist—the mGig module for `C9300X` is `C9300X-NM-8M` (8x 10G/1G mGig), while `C9300-NM-4M` (4x mGig) fits only baseline `C9300`, and `C9300-NM` vs `C9300X-NM` cannot interchange. Second, `C9300LM` rejects `PWR-C1` supplies entirely and requires dedicated `PWR-C6-600WAC`/`1KWAC` PSUs.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can deploying a `PWR-C1-1900WAC-P` supply in an older North American branch closet wired for `115V` circuits still leave UPOE+ ports short of budget?',
          a: 'The `PWR-C1-1900WAC-P` delivers its full `1900W` rating only at `230V` high-line AC; on `115V` low-line input it automatically derates to `1500W`, and additionally requires high-amperage `C20`/`C21` cords rather than standard `C13`/`C15` cables.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate StackPower Redundancy, Mixed-Stack Bandwidth & Network Module Inventory',
        objectives: [
          'Verify `StackPower` strict redundant mode reserving one full PSU capacity across stack members.',
          'Validate `C9300X-NM` vs `C9300-NM` hardware recognition and `StackWise` ring negotiation.'
        ],
        steps: [
          'Configure `stack-power stack` in `mode redundant strict` across a 2-switch `C9300`/`C9300X` stack and verify `Rsvd Pwr` in `show stack-power`.',
          'Inspect `show switch stack-bandwidth` and `show inventory` to confirm `1T` vs `480G` negotiation and exact `NM` / `PWR-C1` PIDs.',
          'Simulate a single PSU failure by disconnecting power feed `B` on Switch 1 in lab and verify `show power inline` preserves PoE+ endpoints from the StackPower reserve.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Series Switches Data Sheet',
          url: 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/nb-06-cat9300-ser-data-sheet-cte-en.html'
        },
        {
          label: 'Cisco Catalyst 9300 Internal Power Supplies & StackPower Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/configuring_internal_power_supplies.html'
        },
        {
          label: 'Cisco Catalyst 9300 PoE Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/configuring_poe.html'
        },
        {
          label: 'Release Notes for Cisco Catalyst 9300 Series Switches (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/release_notes/ol-17-15-9300.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 3. c9k-hw-c9400-chassis
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    hwCategory,
    hwModelsSub,
    {
      id: 'c9k-hw-c9400-chassis',
      title: 'Catalyst 9400 Modular Chassis, Supervisor Generations (SUP-1 to SUP-2XL), Side Airflow & Power Modes',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Design high-density Catalyst 9400 (C9404R/C9407R/C9410R) modular campus closets by matching supervisor backplane SerDes capacity per slot (`SUP-1` vs `SUP-1XL` vs `SUP-2` vs `SUP-2XL`), configuring NSF/SSO Dual-SUP redundancy, planning side-to-side rack airflow, and calculating N+1/N+N PSU budgets.',
      tags: [
        'IOS-XE 17.15',
        'Catalyst 9400',
        'C9407R',
        'C9410R',
        'SUP-1XL',
        'SUP-2XL',
        'UADP 3.0sec',
        'NSF/SSO',
        'Side-to-Side Airflow'
      ],
      overview:
        'Unlike fixed-stack access switches, Catalyst 9400 centralizes forwarding intelligence on one or two hot-standby Supervisor Engines (`SUP`) connected to passive line cards over a star-topology backplane. That centralized design eliminates distributed stack-ring hops and simplifies single-pane closets with 96–384 PoE+/UPOE+ ports, yet introduces strict slot-bandwidth geometry traps: `C9400-SUP-1XL` delivers `240 Gbps/slot` in a 4-slot chassis but drops to `120 Gbps/slot` in a 7-slot and `80 Gbps/slot` in a 10-slot chassis, whereas `C9400X-SUP-2XL` (UADP 3.0sec) unlocks `480 Gbps/slot` across every chassis size. Architects must also respect side-to-side airflow clearances in enclosed cabinets and choose `N+1` vs `N+N` vs `Combined` power modes deliberately.',
      keyConcepts: [
        {
          term: 'C9404R / C9407R / C9410R Slot Geometry & Dedicated SUP Bays',
          detail:
            'Every Catalyst 9400 chassis dedicates two center slots exclusively to Supervisors (`C9404R`: Slots 2–3 SUP, 1 & 4 LC; `C9407R`: Slots 3–4 SUP, 1–2 & 5–7 LC; `C9410R`: Slots 5–6 SUP, 1–4 & 7–10 LC). Line cards cannot plug into SUP slots and Supervisors cannot plug into LC slots.'
        },
        {
          term: 'Supervisor Backplane Scaling (`SUP-1` / `SUP-1XL` vs `SUP-2` / `SUP-2XL`)',
          detail:
            '`C9400-SUP-1` provides `80 Gbps/slot` across all chassis. `C9400-SUP-1XL` / `-1XL-Y` spreads fixed backplane capacity across slots (`240 Gbps/slot` on C9404R, `120 Gbps/slot` on C9407R, `80 Gbps/slot` on C9410R). Next-generation `C9400X-SUP-2` (`240 Gbps/slot`) and `C9400X-SUP-2XL` (`480 Gbps/slot` across ALL chassis) migrate to **UADP 3.0sec** silicon with native 100G IPsec.'
        },
        {
          term: 'Dual-SUP Stateful Switchover (SSO) & NSF',
          detail:
            'Inserting two identical Supervisors enables Active/Standby Hot `SSO`, mirroring L2/MAC/interface/ACL/CEF/session state continuously so control-plane switchover preserves hardware forwarding while `NSF` (Non-Stop Forwarding) keeps OSPF/BGP/EIGRP neighbors intact during RP takeover. Mixing `SUP-1` and `SUP-2` inside one chassis is unsupported.'
        },
        {
          term: 'Side-to-Side Airflow & Rack Baffle Constraints',
          detail:
            'C9400 chassis draw cool air through the right side (as viewed from front) and exhaust hot air out the left side via a single rear-serviceable fan tray (`C9404-FAN`, `C9407-FAN`, `C9410-FAN`). Shallow ~16-inch chassis depth fits legacy 2-post/closet racks, but blocking side intake/exhaust against cabinet walls triggers thermal shutdowns.'
        },
        {
          term: 'PSU Bays (`4x` / `8x`) & `Combined` vs `N+1` / `N+N` Redundancy',
          detail:
            '`C9404R` houses up to 4 PSU bays while `C9407R`/`C9410R` house up to 8 PSU bays (`2100W` or `3200W` AC/DC). `power redundancy-mode redundant n+1` reserves 1 PSU for fault tolerance; `n+n` reserves half the supplies for dual-A/B PDU grid failure; `combined` pools 100% wattage with zero PSU failover protection.'
        }
      ],
      architectureDetails: [
        'Preconditions: Verify identical Supervisor PIDs (`SUP-1` + `SUP-1` or `SUP-2XL` + `SUP-2XL`), matching IOS-XE `Install` mode version (`issu`/`xfsu` eligible on Dual-SUP), minimum 6 inches of unobstructed side-to-side airflow clearance (or Cisco side-to-front baffle kits in 4-post cabinets), and dual A/B power feeds sized for `N+1` or `N+N` PoE load.',
        'Platform Limits: Mixed Supervisor generations (`SUP-1` + `SUP-2`) are strictly unsupported in the same chassis; `C9400-SUP-1XL` drops to `80 Gbps/slot` on `C9410R`, oversubscribing `48UX`/`48H` mGig/UPOE+ line cards during peak bursts unless upgraded to `C9400X-SUP-2XL` (`480 Gbps/slot`); `3200W` AC PSUs require `200–240V` high-line circuits for full `3200W` output (derating sharply on `110V` low-line).',
        'Operational Risk Warning: Running a 384-port `C9410R` UPOE+ chassis in `power redundancy-mode combined` creates a silent single-PSU cliff—losing one PSU immediately sheds PoE power across dozens of Wi-Fi APs or IP cameras. Furthermore, installing a C9400 inside a solid-side server cabinet without airflow baffles recirculates hot left-side exhaust straight back into the right-side intake.',
        'Deterministic Rollback: Save pre-change `show running-config`, `show redundancy`, and `show power` baselines. If a Dual-SUP SSO firmware upgrade or line-card addition destabilizes the standby RP, abort before `install commit` via `install rollback to committed`, or shut down/unseat only the newly added line card while the surviving Active Supervisor continues forwarding uninterrupted.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9400 Dual-SUP SSO, NSF & N+N Power Redundancy Configuration',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9407R / C9410R)',
          code: `! === 1. Enable Stateful Switchover (SSO) & Routing Non-Stop Forwarding ===
redundancy
 mode sso
!
router ospf 10
 nsf cisco
!
! === 2. Enforce Dual-Feed N+N Power Redundancy (Protects Full A/B PDU Loss) ===
power redundancy-mode redundant n+n
!
! === 3. High-Capacity 100G Supervisor Uplinks Across Active/Standby SUPs ===
interface Port-channel1
 description CORE-MEC-FROM-SUP5-AND-SUP6
 switchport mode trunk
!
interface HundredGigE5/0/1
 channel-group 1 mode active
interface HundredGigE6/0/1
 channel-group 1 mode active`
        },
        {
          title: 'Catalyst 9400 Supervisor State, Slot Bandwidth, Thermal & Power Verification',
          platform: 'Cisco IOS-XE 17.15',
          code: `show redundancy
show module
show platform hardware chassis backplane-bandwidth
show power
show environment fan
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9410R# show module
! Mod Ports Card Type                                   Model               Serial No.
! ---+-----+-------------------------------------------+-------------------+-----------
! 1   48    48-Port UPOE+ w/ 24p mGig 10G/5G/2.5G/1G    C9400-LC-48HN       JAE271001A1
! 5   6     Supervisor 2XL Engine                       C9400X-SUP-2XL      JAE271002B2
! 6   6     Supervisor 2XL Engine                       C9400X-SUP-2XL      JAE271003C3
!
! Mod  Redundancy Role     Operating Mode      Redundancy Status
! ----+-------------------+-------------------+----------------------------------
! 5    Active              sso                 Active
! 6    Standby             sso                 Standby Hot
!
! C9410R# show power
! Power Mode: Redundant (N+N)
! Configured Power Supplies: 4x C9400-PWR-3200AC (A-Feed PS1/PS2, B-Feed PS3/PS4)
! Total Available Power (Protected): 6400W | Allocated PoE+System: 3820W`
        }
      ],
      expected:
        'Simulated evidence: `show module` displays dual `C9400X-SUP-2XL` units in slots 5 and 6 with `Active` / `Standby Hot` `sso` status, `show power` confirms `Redundant (N+N)` protecting `6400W` against entire PDU A or B loss, and `show environment fan` confirms unobstructed side-to-side thermal margin.',
      comparisonTable: {
        title: 'Catalyst 9400 Supervisor Generations & Chassis Scaling',
        headers: ['Supervisor Model', 'ASIC Generation', 'C9404R / C9407R / C9410R Per-Slot BW', 'Integrated Uplinks & Key Capability'],
        rows: [
          ['`C9400-SUP-1`', 'UADP 2.0', '80G / 80G / 80G', '2x 40G + 8x 10G; entry modular closet'],
          ['`C9400-SUP-1XL` / `-1XL-Y`', 'UADP 2.0', '240G / 120G / 80G', '2x 40G + 8x 10G (`-1XL-Y` adds 2x 25G); legacy 10-slot oversubscribed on mGig'],
          ['`C9400X-SUP-2`', 'UADP 3.0sec', '240G / 240G / 240G', '2x 100G/40G + 4x 25G/10G; 100G IPsec + uniform 240G/slot'],
          ['`C9400X-SUP-2XL`', 'UADP 3.0sec', '480G / 480G / 480G', '2x 100G/40G + 4x 25G/10G; non-blocking 480G/slot for dense 10G mGig/UPOE+']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Upgrading a `C9410R` closet from 1G to `C9400-LC-48HN` (mGig) leaves line-card throughput capped under heavy multi-port Wi-Fi 7 load despite 2x 100G uplinks',
          causes: [
            'The chassis still runs `C9400-SUP-1XL`, which only supplies `80 Gbps/slot` across the 10-slot `C9410R` backplane even though a 48-port mGig card can demand `> 240 Gbps`.'
          ],
          resolution: [
            'Check `show module` and backplane capacity per slot; migrate both Supervisors in a coordinated window to `C9400X-SUP-2` (`240G/slot`) or `C9400X-SUP-2XL` (`480G/slot`).'
          ]
        },
        {
          symptom:
            'Dual-SUP `C9407R` Standby Supervisor in Slot 4 stays stuck in `Standby Cold` or `Disabled` after an RMA insertion',
          causes: [
            'Mismatch between Active (`C9400-SUP-1XL`) and replacement Standby (`C9400X-SUP-2`) Supervisor models, or mismatched IOS-XE `Install` mode image preventing SSO bulk sync.'
          ],
          resolution: [
            'Run `show redundancy` and `show version` on console; verify identical Supervisor PIDs and matching `packages.conf` versions (enabling `software auto-upgrade enable` if PIDs match).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does `C9400-SUP-1XL` provide 240 Gbps/slot in a C9404R yet drop to 80 Gbps/slot in a C9410R, and how does `C9400X-SUP-2XL` eliminate that penalty?',
          a: '`SUP-1XL` has a fixed aggregate ASIC backplane bandwidth distributed evenly across line-card slots: dividing its `480 Gbps` full-duplex LC fabric across 2 LC slots in `C9404R` yields `240G/slot`, across 4/5 LC slots in `C9407R` yields `120G/slot`, and across 8 LC slots in `C9410R` drops to `80G/slot`. `C9400X-SUP-2XL` uses higher-capacity UADP 3.0sec silicon to deliver a full `480 Gbps/slot` across all 8 LC slots in `C9410R`.',
          difficulty: 'Principal'
        },
        {
          q: 'When designing power feeds for a Catalyst 9410R serving 300+ PoE+ endpoints, why would you specify `N+N` redundancy instead of `N+1` or `Combined`?',
          a: '`Combined` offers zero fault tolerance, while `N+1` only survives a single PSU failure on the same PDU bus. If a building UPS or PDU bus A trips offline, `N+N` guarantees the surviving B-feed PSUs still deliver 100% of allocated chassis + PoE wattage without dropping cameras, badge readers, or APs.',
          difficulty: 'Principal'
        },
        {
          q: 'How does Catalyst 9400 side-to-side airflow create a silent thermal risk when engineers rack C9407R switches inside closed server cabinets built for front-to-back data center gear?',
          a: 'Catalyst 9400 draws intake air from the right panel and blasts hot exhaust out the left panel. Inside a narrow server cabinet with solid side rails or adjacent vertical cable managers blocking clearance, hot exhaust loops directly back into the intake—requiring side-to-front duct/baffle kits or minimum 6-inch side clearance.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can you not upgrade a Catalyst 9400 from `SUP-1XL` to `SUP-2XL` hitlessly one slot at a time in production?',
          a: 'Catalyst 9400 Dual-SUP SSO strictly requires identical Supervisor models in both SUP slots; `SUP-1` and `SUP-2` cannot form an Active/Standby Hot pair together, so upgrading Supervisor generations requires a full chassis maintenance window to swap both Supervisors simultaneously.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Catalyst 9400 Dual-SUP SSO State, Slot Bandwidth & N+N Power Failover',
        objectives: [
          'Verify Active/Standby Hot `SSO` sync and non-stop forwarding state across dedicated SUP slots.',
          'Validate `N+N` PSU headroom by simulating an entire A-feed power loss.'
        ],
        steps: [
          'Run `show redundancy`, `show module`, and `show power` on a Dual-SUP Catalyst 9400 to confirm matching SUP PIDs and `N+N` power mode.',
          'Configure `redundancy mode sso` and `nsf cisco` under OSPF, then trigger a controlled `redundancy force-switchover` in lab.',
          'Verify active traffic and OSPF neighbor adjacency survive across the failover while inspecting `show redundancy history`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9400 Series Switches Data Sheet',
          url: 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9400-series-switches/nb-06-cat9400-ser-data-sheet-cte-en.html'
        },
        {
          label: 'Cisco Catalyst 9400 High Availability Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9400/software/release/17-15/configuration_guide/ha/b_1715_ha_9400_cg.html'
        },
        {
          label: 'Cisco Catalyst 9400 System Management Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9400/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9400_cg.html'
        },
        {
          label: 'Release Notes for Cisco Catalyst 9400 Series Switches (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9400/software/release/17-15/release_notes/ol-17-15-9400.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 4. c9k-hw-c9500-vs-9500x
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    hwCategory,
    hwModelsSub,
    {
      id: 'c9k-hw-c9500-vs-9500x',
      title: 'Catalyst 9500 (UADP 3.0) vs Catalyst 9500X (Silicon One Q200) Distribution & Campus Core Engineering',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect 10G/25G/50G/100G/400G distribution and campus cores by contrasting Catalyst 9500 High-Performance (`UADP 3.0`: `48Y4C`/`24Y4C`/`32C`/`32QC`) with Catalyst 9500X (`Silicon One Q200`: `28C8D`/`60L4D`), on-chip HBM buffering, P4 programmability, SDM/FIB scale, and Nexus 9000 boundaries.',
      tags: [
        'IOS-XE 17.15',
        'Catalyst 9500',
        'Catalyst 9500X',
        'UADP 3.0',
        'Silicon One Q200',
        'HBM',
        '400G QSFP-DD',
        'SFP56'
      ],
      overview:
        'Catalyst 9500 spans two fundamentally different silicon eras inside identical 1RU footprints. The UADP 3.0 High-Performance lineup (`C9500-48Y4C`, `C9500-24Y4C`, `C9500-32QC`, and dual-ASIC `C9500-32C`) delivers `3.2` to `6.4 Tbps` with `36 MB` shared buffers per ASIC and external/integrated EM/LPM + TCAM tables tailored to campus distribution. By contrast, `Catalyst 9500X` (`C9500X-28C8D` and `C9500X-60L4D`) adopts the **Cisco Silicon One Q200** P4-programmable ASIC (`12.8 Tbps` unidirectional / `6.4 Tbps` full-duplex switching, up to `80 MB` SMS + **8 GB on-chip HBM** deep buffer, and zero external discrete TCAM/SRAM chips), unlocking 400G QSFP-DD, 50G SFP56, and 2M-route scale while keeping the exact IOS-XE operational model.',
      keyConcepts: [
        {
          term: 'UADP 3.0 SKUs (`48Y4C`/`24Y4C`/`32QC`/`32C`) vs Silicon One Q200 (`28C8D`/`60L4D`)',
          detail:
            '`C9500-48Y4C` (48x 25G + 4x 100G), `24Y4C` (24x 25G + 4x 100G), and `32QC` (32x 40G / 16x 100G) use 1x UADP 3.0 (`3.2 Tbps`), while `C9500-32C` (32x 100G) uses 2x UADP 3.0 (`6.4 Tbps`). `C9500X-28C8D` (28x 100G QSFP28 + 8x 400G QSFP-DD) and `C9500X-60L4D` (60x 50G SFP56 + 4x 400G QSFP-DD) run on a single 7nm `Silicon One Q200`.'
        },
        {
          term: 'UADP 3.0 (`36 MB`) vs Silicon One Q200 On-Chip HBM (`8 GB`) & Zero External Memory',
          detail:
            'UADP 3.0 relies on `36 MB` unified packet buffer per ASIC and discrete internal EM/LPM + TCAM partitions (~416K FIB entries, ~54K ACL TCAM entries). Silicon One Q200 embeds `80 MB` low-latency SMS buffer PLUS **8 GB of on-chip High Bandwidth Memory (HBM)** directly on-package—eliminating external discrete TCAM/SRAM chips while absorbing massive 400G-to-25G microbursts.'
        },
        {
          term: 'P4 Programmability & 10G/25G/50G/100G/400G Optics Support',
          detail:
            '`C9500X` executes a P4-programmable forwarding pipeline inside IOS-XE, supporting `50G SFP56` (`C9500X-60L4D`) and `400G QSFP-DD` (`DR4`/`FR4`/`ZR`) ports alongside 10G/25G/100G backward compatibility—bridging campus distribution uplinks directly to 400G campus cores without chassis footprints.'
        },
        {
          term: 'FIB / SDM Scaling & Feature Parity Caveats',
          detail:
            '`C9500` UADP 3.0 uses `sdm prefer` (`core`, `distribution`, `nat`, or customizable SDM) requiring reload to rebalance EM/LPM/TCAM allocations (~32K–416K route profiles). `C9500X` Q200 scales up to `2M IPv4 routes` and `256K MACs` via HBM-backed tables—yet engineers must verify IOS-XE 17.15 release notes for Q200-specific SVL/SDA/NAT/MACsec feature deltas.'
        },
        {
          term: 'Campus Core (`C9500X` IOS-XE) vs Data Center Leaf/Spine (`Nexus 9000` NX-OS)',
          detail:
            'Choose `C9500X` when the campus core/distribution needs 100G/400G density, deep HBM buffering, SD-Access/TrustSec/SVL, and unified IOS-XE automation/Catalyst Center management. Choose `Nexus 9000` (`NX-OS` Cloud-Scale ASICs) inside data center Top-of-Rack/Spine fabrics requiring vPC, VXLAN BGP EVPN at DC scale, or RoCEv2 lossless RDMA.'
        }
      ],
      architectureDetails: [
        'Preconditions: Confirm StackWise Virtual (`SVL`) compatibility—never mix a `C9500-48Y4C` (UADP 3.0) with a `C9500X-28C8D` (Silicon One Q200) inside the same SVL domain! Also verify front-to-back vs port-side intake airflow (`C9500-FAN-1` / `C9500X-FAN` PIDs) and 400G QSFP-DD thermal/power budgets (`240V` PDU recommended for loaded `C9500X` with coherent `400G-ZR` optics).',
        'Platform Limits: `C9500-48Y4C`/`24Y4C`/`32QC` cap at `3.2 Tbps` (`1x UADP 3.0`) and `36 MB` buffer; `C9500-32C` reaches `6.4 Tbps` (`2x UADP 3.0`) with cross-ASIC SIF traversal latency for ports across ASIC 0 and ASIC 1; `C9500X` Q200 supports `12.8 Tbps` unidirectional (`6.4 Tbps` full-duplex) and up to `2M` routes, but does NOT stack physically with `C9300` or mix SVL with non-X `C9500`.',
        'Operational Risk Warning: Assuming `C9500X` inherits identical CLI/TCAM commands or `sdm prefer` profiles from UADP 3.0 leads to false validation scripts during core migrations, and plugging high-wattage `400G-ZR` QSFP-DD optics into undersized `110V` branch circuits or reversed-airflow racks triggers optical thermal throttling.',
        'Deterministic Rollback: Keep both incumbent UADP `C9500` distribution pairs and new `C9500X` core nodes reachable via routed `/31` OSPF/BGP links during phased migration instead of attempting mixed SVL cuts. Revert routing cost/BGP local-pref back to the incumbent `C9500` pair (`max-metric router-lsa` / AS-path prepend) if Q200 telemetry or downstream LACP/SVL parity fails acceptance.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9500X 400G/50G Core Interface, SDM/Scale & SVL Baseline',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500X-28C8D / 60L4D)',
          code: `! === 1. Verify Q200 Hardware Forwarding Mode & Clean 400G/100G Core Trunk ===
system mtu 9100
!
interface FourHundredGigE1/0/29
 description CORE-TO-C9600X-SLOT1
 no switchport
 ip address 10.250.1.0 255.255.255.254
 ip ospf network point-to-point
 bfd interval 100 min_rx 100 multiplier 3
!
! === 2. Breakout 400G QSFP-DD to 4x100G Distribution Uplinks (Supported Ports) ===
hw-module switch 1 port-group 1 mode 4x100G`
        },
        {
          title: 'Comparing UADP 3.0 vs Silicon One Q200 Platform Hardware & SDM Scale',
          platform: 'Cisco IOS-XE 17.15',
          code: `show platform hardware fed switch active fwd-asic register list
show platform software fed switch active ifm mappings
show sdm prefer
show platform resources
show interfaces FourHundredGigE1/0/29 transceiver detail
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9500X# show platform resources
! **State Acronym: H - Healthy, W - Warning, C - Critical
! Resource                 Usage                 Max             Warning         Critical        State
! ----------------------------------------------------------------------------------------------------
! Control Processor        12.40%                                80%             90%             H
! DRAM                     4120MB(12%)           32768MB         88%             93%             H
!  tmpfs                   210MB(1%)             19200MB         40%             50%             H
! Q200 HBM Buffer          Healthy (8192MB)      8192MB          85%             95%             H`
        }
      ],
      expected:
        'Simulated evidence: `show platform resources` confirms healthy `32 GB` DRAM and `8192 MB` (`8 GB`) Q200 HBM buffer headroom on `C9500X-28C8D`, while `show interfaces FourHundredGigE1/0/29 transceiver detail` verifies clean `400G-FR4` lane optical power and temperature within threshold.',
      comparisonTable: {
        title: 'Catalyst 9500 (UADP 3.0) vs Catalyst 9500X (Silicon One Q200) vs Nexus 9000',
        headers: ['Architectural Dimension', 'C9500 High-Perf (`48Y4C`/`32C`)', 'C9500X (`28C8D`/`60L4D`)', 'Nexus 9300-GX2 (DC Role)'],
        rows: [
          ['ASIC Silicon', '1x or 2x `UADP 3.0` (16nm)', '1x `Silicon One Q200` (7nm P4)', 'Cloud-Scale NX-OS ASIC'],
          ['Max Full-Duplex Capacity', '`3.2 Tbps` (`48Y4C`) / `6.4 Tbps` (`32C`)', '`6.4 Tbps` full-duplex (`12.8 Tbps` total)', 'Up to `12.8 Tbps`+ DC fabrics'],
          ['Packet Buffer Memory', '`36 MB` unified per ASIC', '`80 MB` SMS + `8 GB` on-chip HBM', '40–100 MB shared DC buffer'],
          ['Table / Route Architecture', 'EM/LPM + TCAM (~416K FIB via SDM)', 'On-package HBM-backed (~2M IPv4 routes)', 'UFT hash/LPM DC scale'],
          ['Operating System & Role', 'IOS-XE; Campus Core/Distribution + SVL', 'IOS-XE; 100G/400G Campus Core + SDA/SVL', 'NX-OS; Data Center Spine/Leaf + vPC']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Attempting to pair an existing `C9500-48Y4C` with a newly procured `C9500X-28C8D` in StackWise Virtual (`SVL`) leaves Switch 2 isolated with hardware mismatch errors',
          causes: [
            'Catalyst 9500 SVL strictly mandates matching hardware families and ASIC generations (`UADP 3.0` cannot form an SVL control/data plane with `Silicon One Q200`).'
          ],
          resolution: [
            'Verify matching PIDs before SVL deployment (`C9500X-28C8D` + `C9500X-28C8D`), or interconnect the `C9500` pair and `C9500X` pair via pure Layer 3 ECMP BGP/OSPF links during campus migration.'
          ]
        },
        {
          symptom:
            'A `400G-FR4` QSFP-DD breakout on `C9500X-28C8D` fails to bring up four `100G` links against legacy `100G-SR4` switches despite clean light levels',
          causes: [
            '`400G-DR4` breaks out over single-mode fiber to `4x 100G-DR` (parallel 100G Lambda), whereas `100G-SR4` runs `4x 25G` NRZ over multimode MPO (`400G-FR4` uses CWDM4 duplex SMF and cannot break out to `4x 100G` at all).'
          ],
          resolution: [
            'Audit breakout optics with `show interfaces transceiver detail` and pair `400G-DR4` SMF strictly with `100G-DR` peers (or `400G-SR4.2`/`SR8` multimode rules per Cisco transceiver matrix).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does replacing external discrete TCAM/SRAM chips with on-chip HBM on the Silicon One Q200 (`C9500X`) fundamentally change campus core microburst and routing scale behavior compared to UADP 3.0 (`C9500`)?',
          a: 'UADP 3.0 caps at `36 MB` packet buffer and ~416K FIB entries partitioned across discrete internal EM/LPM and TCAM structures (`sdm prefer`). Silicon One Q200 integrates `80 MB` low-latency SMS plus `8 GB` of on-chip High Bandwidth Memory (`HBM`), scaling to 2M IPv4 routes and absorbing multi-millisecond 400G-to-25G speed-mismatch microbursts without external memory latency or board bottlenecks.',
          difficulty: 'Principal'
        },
        {
          q: 'When should a Principal architect deploy `Catalyst 9500X` (`IOS-XE`) at the campus core instead of `Nexus 9000` (`NX-OS`), and when does Nexus 9000 remain mandatory?',
          a: 'Deploy `C9500X` for campus core/distribution requiring IOS-XE SVL, SD-Access Border/Control-Plane, TrustSec SGT enforcement, Catalyst Center assurance, and `50G SFP56`/`400G QSFP-DD` campus density. Keep `Nexus 9000` inside the data center for vPC server teaming, high-scale DC VXLAN BGP EVPN, and ultra-low-latency RoCEv2/RDMA AI or storage fabrics.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does `C9500-32C` (2x UADP 3.0 ASICs) differ internally from `C9500-48Y4C` (1x UADP 3.0 ASIC) when engineering ultra-low-latency east-west flows?',
          a: '`C9500-48Y4C` switches every 25G/100G port locally through a single UADP 3.0 ASIC (`3.2 Tbps`), whereas `C9500-32C` splits its 32x 100G ports across two UADP 3.0 ASICs (`6.4 Tbps`)—meaning packets entering ports on ASIC 0 and exiting ports on ASIC 1 must traverse internal ASIC interconnect links and cannot share ASIC-local buffer pools.',
          difficulty: 'Principal'
        },
        {
          q: 'What breaks if an engineer configures `C9500X-60L4D` (`50G SFP56`) ports with 10G optics without checking port-group speed restrictions or SVL compatibility?',
          a: 'While SFP56 cages are backward compatible with 25G/10G SFP28/SFP+ optics, mixed speeds on shared port-groups (`hw-module` speed groups) or attempting to pair `C9500X` with an older UADP `C9500` in SVL will fail port initialization or reject SVL formation.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Contrast UADP 3.0 SDM Partitioning vs Silicon One Q200 Core Diagnostics',
        objectives: [
          'Inspect UADP 3.0 `sdm prefer` allocation vs `C9500X` HBM and platform resource telemetry.',
          'Validate 400G/100G breakout port-group behavior and transceiver lane DOM readings.'
        ],
        steps: [
          'On a UADP 3.0 `C9500`, run `show sdm prefer` and `show platform hardware fed switch active fwd-asic resource tcam utilization` to record FIB and ACL scale ceilings.',
          'On a `C9500X`, run `show platform resources` and `show interfaces transceiver detail` to confirm `8 GB` HBM buffer status and multi-lane QSFP-DD optical health.',
          'Document an L3 ECMP migration path from `C9500` SVL to `C9500X` SVL without mixed-ASIC SVL peering.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 Series Switches Data Sheet',
          url: 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9500-series-switches/nb-06-cat9500-ser-data-sheet-cte-en.html'
        },
        {
          label: 'Cisco Catalyst 9500 System Management Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9500_cg.html'
        },
        {
          label: 'Release Notes for Cisco Catalyst 9500 Series Switches (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/release_notes/ol-17-15-9500.html'
        },
        {
          label: 'Cisco Campus LAN and Wireless LAN Solution Design Guide',
          url: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html'
        }
      ]
    },
    3.5
  );

  // ---------------------------------------------------------------------------
  // 5. c9k-hw-c9600-chassis-core
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    hwCategory,
    hwModelsSub,
    {
      id: 'c9k-hw-c9600-chassis-core',
      title: 'Catalyst 9600 (C9606R) Core Architecture: SUP-1 vs C9600X-SUP-2, Line Cards, Power & Barometric Cooling',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Design high-availability Catalyst C9606R modular campus cores comparing `C9600-SUP-1` (UADP 3.0) against `C9600X-SUP-2` (Silicon One Q200), slot-level backplane budgets, `40YL4CD` line-card compatibility, `110V` 3-PSU derating rules, and barometric 9-fan cooling.',
      tags: [
        'IOS-XE 17.15',
        'Catalyst 9600',
        'C9606R',
        'C9600X-SUP-2',
        'Silicon One Q200',
        'C9600-LC-40YL4CD',
        'Barometric Cooling',
        'Core Architecture'
      ],
      overview:
        'The Catalyst 9600 (`C9606R`) is Cisco’s modular campus core chassis—replacing legacy Catalyst 4500/6500/6800 cores with a 6-slot passive backplane where all forwarding silicon resides on the Supervisors in Slots 3 and 4, feeding four Line Card bays in Slots 1, 2, 5, and 6. Migrating from `C9600-SUP-1` (`UADP 3.0`, `2.4 Tbps/slot`, `9.6 Tbps` system) to `C9600X-SUP-2` (`Silicon One Q200`, `6.4 Tbps/slot`, `25.6 Tbps` system) multiplies chassis capacity and enables 400G/200G/50G `C9600-LC-40YL4CD` cards. Equally critical in facility engineering are its 4 power supply bays (`2kW`/`3kW`) requiring 3 PSUs when fed at `110V` vs 2 at `220V`, and its rear `C9606-FAN` 9-fan tray using barometric pressure sensors to optimize altitude-aware cooling.',
      keyConcepts: [
        {
          term: 'C9606R 6-Slot Physical Geometry (Slots 3–4 SUP, Slots 1–2 & 5–6 LC)',
          detail:
            'The `C9606R` chassis provides 6 horizontal slots: Slots 3 and 4 are dedicated exclusively to Dual-SUP Active/Standby Hot Supervisors (`SSO` / `NSF`), while Slots 1, 2, 5, and 6 house passive copper/optical Line Cards (`LC`) containing only PHYs/gearboxes—all packet forwarding takes place on the Supervisors.'
        },
        {
          term: 'C9600-SUP-1 (`2.4T/slot`, `9.6T`) vs C9600X-SUP-2 (`6.4T/slot`, `25.6T`)',
          detail:
            '`C9600-SUP-1` (multiple `UADP 3.0` ASICs, 16 GB DRAM) delivers `2.4 Tbps` (`1.2 Tbps` full-duplex) per LC slot and `9.6 Tbps` system capacity (`~4.8 Tbps` full-duplex). `C9600X-SUP-2` (`Silicon One Q200`, 32 GB DDR4, `8 GB` HBM) jumps to `6.4 Tbps` (`3.2 Tbps` full-duplex) per slot and `25.6 Tbps` system capacity (`12.8 Tbps` full-duplex).'
        },
        {
          term: 'Line Card Compatibility (`48YL`, `24C`, `40YL4CD`)',
          detail:
            '`C9600-LC-48YL` (48x 1/10/25G SFP28) and `C9600-LC-24C` (24x 40G / 12x 100G QSFP28) operate under BOTH `SUP-1` and `SUP-2` (though `SUP-2` boosts `24C` 100G density/scale). Conversely, the 400G-capable `C9600-LC-40YL4CD` (40x 10/25/50G SFP56 + 2x 40/100/200G QSFP56 + 2x 40/100/200/400G QSFP-DD) strictly requires `C9600X-SUP-2`.'
        },
        {
          term: '4x PSU Bays & Mandatory `110V` 3-PSU Rule',
          detail:
            '`C9606R` supports up to 4 hot-swappable PSUs (`C9600-PWR-2KWAC` or `C9600-PWR-3KWAC`, plus `2KWDC`). At `110V` AC, each PSU derates roughly in half (e.g., `2KWAC` delivers only `1050W`), requiring a **minimum of 3 PSUs** to safely power a loaded chassis (`N+1` or combined safety) compared to 2 PSUs at `220V`—and mixing `110V` and `220V` inputs in one chassis is prohibited.'
        },
        {
          term: 'C9606-FAN Barometric 9-Fan Tray & Front-to-Back Airflow',
          detail:
            'Unlike side-to-side C9400 closets, `C9606R` uses front-to-back data-center-style cooling driven by a single hot-swappable `C9606-FAN` tray containing 9 individually managed fans and an integrated **barometric pressure sensor** that adjusts fan curves dynamically for altitude/air density while preserving acoustic and power efficiency.'
        }
      ],
      architectureDetails: [
        'Preconditions: Before staging a `C9606R` core or upgrading `SUP-1` to `C9600X-SUP-2`, confirm `220V` PDU circuits (or install at least 3 PSUs if limited to `110V`), front-to-back cold/hot aisle rack clearance (including cable management depth for `40YL4CD` QSFP-DD optics), and verify matching `SUP` models because `SUP-1` and `SUP-2` cannot run together inside one chassis.',
        'Platform Limits: `C9600-LC-40YL4CD` will NOT initialize under `C9600-SUP-1`; `C9606R` supports only 2 Supervisors (no multi-chassis backplane stacking—pair two `C9606R` chassis via **StackWise Virtual** over 100G/400G uplinks with Fast Hello + ePAgP DAD); never mix `110V` and `220V` AC feeds or mismatch `2KWAC`/`3KWAC` without calculating derated redundant capacity.',
        'Operational Risk Warning: Running a loaded `C9606R` (`SUP-2` + 4x line cards + `400G` optics) on only 2 PSUs plugged into `110V` wall circuits leaves zero power redundancy and risks instant chassis brownout if one PSU fails or hits thermal derating. Furthermore, `C9606-FAN` extraction must complete quickly (typically under 90 seconds per hardware install guide) to avoid supervisor thermal trip.',
        'Deterministic Rollback: When migrating from `C9600-SUP-1` to `C9600X-SUP-2` in an SVL campus core, perform migration chassis-by-chassis behind routed L3 handoffs rather than mixing `SUP-1` and `SUP-2` across SVL links. Keep pre-cutover `SUP-1` modules, flash configs, and line-card port maps staged until post-cutover `show redundancy`, `show power`, and `SVL` failover gates pass.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9606R Dual-SUP SSO, SVL 400G Core & Power Redundancy Config',
          platform: 'Cisco IOS-XE 17.15 (C9606R with C9600X-SUP-2)',
          code: `! === 1. Dual-SUP Redundancy & Chassis N+N Power Protection ===
redundancy
 mode sso
!
power redundancy-mode redundant n+n
!
! === 2. SVL Bundle Across Distinct Line Cards (Slots 1 and 2 on Chassis 1) ===
stackwise-virtual
 domain 96
!
interface FourHundredGigE1/1/0/43
 description SVL-LINK-1-SLOT1-CHASSIS1
 stackwise-virtual link 1
!
interface FourHundredGigE1/2/0/43
 description SVL-LINK-2-SLOT2-CHASSIS1
 stackwise-virtual link 1
!
! === 3. Dedicated Fast Hello DAD Port ===
interface TwentyFiveGigE1/5/0/1
 description DAD-FAST-HELLO-DIRECT
 stackwise-virtual dual-active-detection`
        },
        {
          title: 'Catalyst 9606R Supervisor, Line Card, PSU Voltage & Barometric Fan Audit',
          platform: 'Cisco IOS-XE 17.15',
          code: `show module
show redundancy states
show power
show environment fan
show environment temperature
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9606R# show module
! Chassis Type: C9606R
! Mod Ports Card Type                              Model                Serial No.
! ---+-----+--------------------------------------+--------------------+-----------
! 1   44    40x50G/25G/10G + 2x200G + 2x400G      C9600-LC-40YL4CD     FOX272001A1
! 2   24    24-Port 40GE/12-Port 100GE QSFP28     C9600-LC-24C         FOX272002B2
! 3   0     Supervisor 2 Engine                   C9600X-SUP-2         FOX272003C3
! 4   0     Supervisor 2 Engine                   C9600X-SUP-2         FOX272004D4
! 5   48    48-Port 25GE/10GE/1GE SFP28           C9600-LC-48YL        FOX272005E5
!
! C9606R# show environment fan
! Fan Tray: C9606-FAN (9/9 fans OK) | Barometric Sensor: 101.2 kPa (Normal Curve)`
        }
      ],
      expected:
        'Simulated evidence: `show module` confirms dual `C9600X-SUP-2` in Slots 3–4 managing `40YL4CD`, `24C`, and `48YL` line cards across Slots 1, 2, and 5; `show redundancy states` confirms `Active` / `Standby Hot`; `show environment fan` confirms `9/9` fans `OK` on `C9606-FAN` with barometric altitude calibration active.',
      comparisonTable: {
        title: 'Catalyst 9600 Supervisor & Line-Card Architecture Matrix',
        headers: ['Component / Metric', 'C9600-SUP-1', 'C9600X-SUP-2'],
        rows: [
          ['Forwarding Silicon', 'Multiple `UADP 3.0` ASICs', '`Silicon One Q200` (7nm P4 + `8 GB` HBM)'],
          ['Per-Slot / System Capacity', '`2.4 Tbps`/slot (`9.6 Tbps` system)', '`6.4 Tbps`/slot (`25.6 Tbps` system)'],
          ['Control Plane CPU / RAM', '2.0 GHz 8-core / 16 GB DRAM', '2.7 GHz 8-core / 32 GB DDR4'],
          ['MAC / IPv4 Route Scale', 'Up to ~82K MAC / ~256K–416K FIB', 'Up to `256K` MAC / `2M` IPv4 routes'],
          ['Compatible Line Cards', '`C9600-LC-48YL`, `C9600-LC-24C`', '`48YL`, `24C`, PLUS `C9600-LC-40YL4CD` (400G)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Newly installed `C9600-LC-40YL4CD` in Slot 1 stays in `PwrdDn` or `Incompatible` state inside an existing `C9606R` core',
          causes: [
            'The chassis still runs `C9600-SUP-1` Supervisors, which lack the SerDes fabric lanes and Silicon One Q200 support required by `C9600-LC-40YL4CD`.',
            'Or chassis PSU budget (`110V` input with only 2 PSUs) lacks enough reserve wattage to power on the high-density 400G line card.'
          ],
          resolution: [
            'Run `show module` and `show power` to inspect Supervisor generation and available PSU wattage.',
            'Upgrade both Supervisors (Slots 3 & 4) to `C9600X-SUP-2` on supported IOS-XE 17.x, and ensure `220V` feeds or >= 3 PSUs if operating on `110V`.'
          ]
        },
        {
          symptom:
            'C9606R logs `%PLATFORM_ENV-3-PSU_INSUFFICIENT` and refuses to bring up Slot 5 line card immediately after building out the lab rack on `110V` outlets',
          causes: [
            'Only two `C9600-PWR-2KWAC` PSUs were installed on `110V` AC input, derating each PSU from `2000W` to `1050W`—leaving insufficient total power in `N+1` mode for a multi-card chassis.'
          ],
          resolution: [
            'Install a 3rd (and ideally 4th for `N+N`) PSU when running on `110V` AC, or migrate the chassis rack PDUs to `200–240V` circuits.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Where do packet forwarding lookups and buffering physically occur inside a Catalyst C9606R chassis when a packet enters Slot 1 and exits Slot 5?',
          a: 'All `C9600-LC-*` line cards are passive PHY/gearbox cards without local switching ASICs; frames arriving on Slot 1 traverse the passive backplane straight to the Active Supervisor in Slot 3 or 4 (`UADP 3.0` on `SUP-1` or `Silicon One Q200` on `SUP-2`), undergo lookup/buffering on the Supervisor, and return across the backplane to Slot 5.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does a Catalyst C9606R require a minimum of three PSUs on `110V` circuits while two PSUs suffice on `220V`, and why is mixing `110V` and `220V` prohibited?',
          a: 'Each AC PSU roughly halves its output wattage at `110V` compared to `220V` (e.g., `C9600-PWR-2KWAC` drops from `2000W` to `1050W`), so a populated C9606R needs at least 3 PSUs at `110V` to cover chassis load + redundancy. Cisco strictly prohibits mixing `110V` and `220V` inputs across the 4 PSU bays due to asymmetric load-sharing and brownout behavior.',
          difficulty: 'Senior'
        },
        {
          q: 'What makes the `C9606-FAN` tray barometric sensor operationally significant in multi-altitude enterprise deployments?',
          a: 'At sea level, denser air removes heat more efficiently than thin air at high altitudes (e.g., 2,000+ meters). The integrated barometric pressure sensor lets `C9606R` run slower, quieter, lower-power fan curves at low altitude while automatically ramping RPM to protect `C9600X-SUP-2` and `400G` optics at high-altitude sites.',
          difficulty: 'Senior'
        },
        {
          q: 'How should an architect upgrade a redundant SVL pair of `C9606R` cores from `C9600-SUP-1` to `C9600X-SUP-2` without mixing incompatible Supervisors?',
          a: 'Because `SUP-1` and `SUP-2` can neither share one chassis nor form a mixed `SUP-1`/`SUP-2` StackWise Virtual pair, the architect drains traffic onto Chassis A via L3 IGP/BGP cost-out, upgrades Chassis B offline with dual `C9600X-SUP-2` cards, stands up Chassis B cleanly as an independent routed core (or phased parallel pair), and then repeats on Chassis A before re-forming SVL between identical `SUP-2` chassis.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Model C9606R Slot-Level Capacity, 110V vs 220V Power Budgets & SUP-2 Readiness',
        objectives: [
          'Verify C9606R slot assignments, line-card/SUP compatibility, and `N+N` vs `N+1` power margins.',
          'Validate barometric fan health and SVL cross-slot uplink diversity.'
        ],
        steps: [
          'Audit `show module` on a C9606R to verify Slots 3–4 hold identical `C9600X-SUP-2` modules and Slots 1–2/5–6 hold supported line cards.',
          'Run `show power` and compute available wattage under both `220V` (2+2 PSU) and simulated `110V` derating (`1050W`/PSU for 2KWAC).',
          'Inspect `show environment fan` and `show stackwise-virtual link` to confirm `9/9` fans `OK` and SVL links pinned across distinct line-card slots.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9600 Series Switches Data Sheet',
          url: 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9600-series-switches/nb-06-cat9600-series-data-sheet-cte-en.html'
        },
        {
          label: 'Cisco Catalyst 9600 High Availability Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9600/software/release/17-15/configuration_guide/ha/b_1715_ha_9600_cg.html'
        },
        {
          label: 'Release Notes for Cisco Catalyst 9600 Series Switches (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9600/software/release/17-15/release_notes/ol-17-15-9600.html'
        },
        {
          label: 'Cisco Catalyst 9500 High Availability Configuration Guide — Configuring NSF with SSO (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_nsf_with_sso.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // SUBCATEGORY 2: ASIC PIPELINES, TCAM, BUFFERS, COPP & HARDWARE ISOLATION
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 6. c9k-fwd-uadp-q200-pipeline
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    hwCategory,
    fwdCpuSub,
    {
      id: 'c9k-fwd-uadp-q200-pipeline',
      title: 'Catalyst UADP 2.0/3.0 vs Silicon One Q200 Forwarding Pipeline, Stack Rings (SIF) & FED Diagnostics',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Trace packets silicon-by-silicon across UADP 2.0/3.0 Ingress/Egress Doppler slices, Stack Interface (SIF) ring hops, store-and-forward vs cut-through stages, and Silicon One Q200 on-chip HBM pipelines using `show platform software fed` commands.',
      tags: [
        'IOS-XE 17.15',
        'UADP 2.0',
        'UADP 3.0',
        'Silicon One Q200',
        'Doppler',
        'SIF',
        'FED',
        'Packet Pipeline'
      ],
      overview:
        'Understanding why two ports on the same switch behave differently—or why a stack saturates its ring even when uplinks show 30% load—requires following the packet inside the silicon. Catalyst 9200/9300/9400/9500 switches built on UADP (Doppler) silicon divide forwarding into Ingress/Egress ASIC slices interconnected over high-speed Stack Interface (`SIF`) SerDes rings, with the Forwarding Engine Driver (`FED`) programming hardware tables from IOS-XE control planes. By contrast, `Silicon One Q200` (`C9500X`/`C9600X`) consolidates ingress/egress onto a unified P4-programmable pipeline backed by on-chip `HBM` buffering.',
      keyConcepts: [
        {
          term: 'UADP (Doppler) Ingress/Egress Pipeline Slices',
          detail:
            'Inside a UADP 2.0/3.0 ASIC, frames enter the Ingress MAC/PHY, undergo Parser/Lookup (L2 MAC, VXLAN/SGT, L3 LPM/FIB, Ingress Security ACL, QoS classification), receive an internal `forwarding descriptor` (`DI` / destination index), pass through the shared packet buffer/replication engine, and exit via the Egress Rewrite/Scheduler stage.'
        },
        {
          term: 'Local ASIC Switching vs Stack Interface (`SIF`) Ring Traversal',
          detail:
            'When ingress and egress ports reside on the same UADP ASIC (e.g., `C9300` local switch or same `C9500` core), packets forward locally with sub-microsecond latency. Crossing from Switch 1 to Switch 3 in a stack—or across dual ASICs on `C9500-32C`—serializes the descriptor across the `SIF` stack ring (`StackWise-480`/`1T`), consuming ring bandwidth and adding hop traversal.'
        },
        {
          term: 'Store-and-Forward vs Cut-Through Switching Semantics',
          detail:
            'Catalyst 9000 UADP switches operate fundamentally in **store-and-forward** mode at the packet buffer boundary (validating FCS/CRC before egress scheduling and cleanly handling `100G -> 10G -> 1G` speed transitions), ensuring corrupted frames never propagate downstream—unlike low-latency Nexus cut-through modes that can forward partial runts/CRCs.'
        },
        {
          term: 'UADP Internal Buffer vs Silicon One Q200 Unified HBM Pipeline',
          detail:
            'UADP 2.0 (`16–32 MB` depending on variant) and UADP 3.0 (`36 MB`) buffer inside on-chip SRAM. `Silicon One Q200` combines an `80 MB` low-latency SRAM (`SMS`) fast path for uncongested flows with an **8 GB on-chip HBM** deep-buffer overflow tier controlled by a P4-programmable parser/deparser—providing both fast forwarding and multi-millisecond burst absorption.'
        },
        {
          term: 'IOS-XE Control Plane -> `FED` -> ASIC Hardware Sync',
          detail:
            '`IOSd` owns routing/STP protocols, `FMAN-RP`/`FMAN-FP` distribute forwarding objects (`AOM` / Forwarding Object Manager), and `FED` (`fed_main_event`) programs exact binary tables into each UADP/Q200 ASIC. Verifying `show platform software fed switch active ...` proves whether IOS-XE software state actually reached silicon.'
        }
      ],
      architectureDetails: [
        'Preconditions: Before diagnosing suspected silicon forwarding failures, confirm stack/SVL ring health (`show switch stack-ports summary` / `show stackwise-virtual link`), verify port-to-ASIC mapping (`show platform software fed switch active ifm mappings`), and ensure IOS-XE `Install` mode parity across members.',
        'Platform Limits: Multi-ASIC platforms (`C9500-32C` 2x UADP 3.0, multi-member `C9300` stacks, or `SVL` pairs) maintain separate per-ASIC buffers and per-ASIC hardware statistics; `FED` interface indices (`IIF_ID` / `DI`) are switch-local identifiers rather than human interface names; stack-ring `SIF` hops can drop multicast/broadcast replication faster than unicast if ring cables degrade.',
        'Operational Risk Warning: Running `debug platform` tracing without `active` filters or leaving `packet-capture` loops running under 100 Gbps loads can consume `FED` CPU cycles and stall programming updates for new ARP/routing entries. Always inspect read-only `show platform software fed` state counters before enabling any FED capture.',
        'Deterministic Rollback: When testing `port-channel` ASIC-local pinning or `stack-mac` / `svl` local-forwarding changes, snapshot `show platform software fed switch active ifm mappings` and `show etherchannel load-balance` beforehand; revert any port-channel or stack-port rebalance in reverse order and confirm zero stale `FED` AOM pending objects.'
      ],
      cliConfigs: [
        {
          title: 'Tracing Interfaces, ASIC Core Mapping & L2/L3 Descriptors via FED',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === 1. Map Physical Port to ASIC Core, Slice & Internal IIF_ID ===
show platform software fed switch active ifm mappings
show platform software fed switch active ifm interfaces ethernet
!
! === 2. Inspect Hardware L2/L3 Adjacency & FIB Programming Inside FED ===
show platform software fed switch active ip route 10.20.10.0/24 detail
show platform software fed switch active matm macTable vlan 10
!
! === 3. Inspect SIF / StackWise Ring Interfaces & ASIC Port Counters ===
show platform hardware fed switch active fwd-asic register list
show platform software fed switch active aom summary`
        },
        {
          title: 'Simulated FED Interface-to-ASIC Mapping & FIB Hardware Verification Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `! === Simulated IOS-XE CLI Output (offline model) ===
! C9500# show platform software fed switch active ifm mappings
! Interface                     IF_ID               Inst  Asic  Core  Port  SubPort  Mac  Cntx
! ---------------------------------------------------------------------------------------------
! TwentyFiveGigE1/0/1           0x0000000000000009  0     0     0     0     0        0    1
! TwentyFiveGigE1/0/25          0x0000000000000021  0     0     1     0     0        24   25
! HundredGigE1/0/49             0x0000000000000039  0     0     1     24    0        48   49
!
! C9500# show platform software fed switch active aom summary
! AOM Object Summary:
!   Total Objects: 4812 | Pending Download: 0 | Failed Download: 0`
        }
      ],
      expected:
        'Simulated evidence: `show platform software fed switch active ifm mappings` cleanly maps `TwentyFiveGigE1/0/1` to `Asic 0 Core 0` and `TwentyFiveGigE1/0/25` to `Asic 0 Core 1`, while `show platform software fed switch active aom summary` reports `Pending Download: 0` and `Failed Download: 0`—proving zero RIB-to-ASIC programming stall.',
      comparisonTable: {
        title: 'Catalyst 9000 Silicon Forwarding Pipeline Comparison',
        headers: ['Pipeline Stage', 'UADP 2.0 / 2.0 Mini (`C9200`/`C9300`)', 'UADP 3.0 (`C9500`/`C9600 SUP-1`)', 'Silicon One Q200 (`C9500X`/`C9600X`)'],
        rows: [
          ['Lookup & Parser', 'Programmable microengine (fixed Doppler slices)', 'Dual-core 16nm programmable pipeline', 'Unified P4-programmable parser/deparser'],
          ['Inter-Port / Inter-Switch Path', '`SIF` stack ring across members', 'Dual-core internal / multi-ASIC `SIF`', 'Single-die `12.8T` fabric (`C9500X`) / `400G` SerDes'],
          ['Packet Buffer Tier', 'On-chip SRAM (`~16–32 MB`)', '`36 MB` unified shared buffer/ASIC', '`80 MB` SMS fast tier + `8 GB` on-chip HBM'],
          ['Forwarding Error Check', 'Store-and-forward (drops bad FCS at ingress)', 'Store-and-forward (drops bad FCS at ingress)', 'Store-and-forward w/ deep HBM absorb'],
          ['FED Programming Interface', '`FED` -> Doppler SDK -> UADP', '`FED` -> UADP 3.0 SDK', '`FED` -> Silicon One SDK (unified IOS-XE CLI)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'East-west replication between servers on Switch 1 and Switch 4 of a 4-switch `C9300` stack suffers micro-drops while every physical uplink and access port shows `< 35%` utilization',
          causes: [
            'Heavy intra-stack flows force traffic over the shared `SIF` stack-ring backplane (`StackWise-480`), or one stack cable degraded to half-ring (`StackPort` `Down`)—halving stack bandwidth to `240 Gbps`.'
          ],
          resolution: [
            'Run `show switch stack-ports summary` and `show platform hardware fed switch active fwd-asic counters` to verify bidirectional ring health and SIF drops.',
            'Repair degraded stack cabling and co-locate heavy east-west peers on the same switch/ASIC or use MEC LACP pinning.'
          ]
        },
        {
          symptom:
            'A newly added static route or BGP prefix appears in `show ip route` and `show ip cef`, yet transit packets continue hitting an old next-hop or drop in hardware',
          causes: [
            '`AOM` (Forwarding Object Manager) inside `FED` encountered a pending/failed hardware object download (`Failed Download > 0`) due to TCAM/FIB exhaustion or stale adjacency dependency.'
          ],
          resolution: [
            'Inspect `show platform software fed switch active aom summary` and `show platform software fed switch active ip route <prefix> detail` to confirm whether `FED` actually programmed the hardware `DI` index.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does store-and-forward buffering in Catalyst 9000 UADP and Silicon One Q200 prevent corrupted Ethernet frames from polluting downstream switches compared to cut-through switches?',
          a: 'Store-and-forward buffers the entire frame before scheduling egress, validating the 32-bit Ethernet FCS/CRC on ingress and discarding bad frames immediately—whereas cut-through switches start transmitting frame headers before checking the trailing FCS, allowing runts and damaged frames from a dirty fiber to propagate across the campus and trigger misleading CRC counters downstream.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you prove from IOS-XE CLI whether two ports (`Te1/0/1` and `Te1/0/25`) share the exact same UADP ASIC core or require cross-core / SIF traversal?',
          a: 'Execute `show platform software fed switch active ifm mappings` and compare the `Asic` and `Core` columns for each interface. Identical `Asic` and `Core` numbers confirm local single-core switching, while differing `Asic` IDs (e.g., on `C9500-32C` or stacked `C9300` members) reveal cross-ASIC or `SIF` stack-ring traversal.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Silicon One Q200 include both `80 MB` of SRAM (`SMS`) and `8 GB` of on-chip `HBM` instead of relying purely on `8 GB` HBM for every packet?',
          a: 'On-chip SRAM (`SMS`) provides single-cycle, ultra-low-latency buffering for uncongested line-rate traffic, whereas `HBM` delivers massive bandwidth and deep multi-gigabyte queue capacity whenever speed step-downs (`400G -> 25G`) or synchronized bursts overflow the fast SRAM tier—preserving low latency in steady state while eliminating tail drops under bursts.',
          difficulty: 'Principal'
        },
        {
          q: 'What does seeing `Pending Download > 0` or `Failed Download > 0` in `show platform software fed switch active aom summary` tell a Principal engineer immediately?',
          a: 'It proves a control-plane to data-plane synchronization failure inside `FED`: IOS-XE software (`IOSd`/`FMAN`) created or updated a forwarding object (route, adjacency, ACL, or tunnel), but `FED` could not commit it into ASIC hardware—meaning `show ip route` will lie about actual ASIC forwarding behavior until the resource bottleneck or stale object is cleared.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Map Physical Ports to ASIC Cores & Audit FED AOM Synchronization',
        objectives: [
          'Correlate front-panel interfaces to `Asic`/`Core`/`IIF_ID` values using FED IFM mappings.',
          'Verify `AOM` zero-pending hardware programming across L2 MAC and L3 FIB entries.'
        ],
        steps: [
          'Run `show platform software fed switch active ifm mappings` and group ports by `Asic` and `Core` index.',
          'Verify L2/L3 forwarding descriptors with `show platform software fed switch active matm macTable` and `show platform software fed switch active ip route <subnet> detail`.',
          'Confirm `show platform software fed switch active aom summary` shows `0` pending and `0` failed hardware objects.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Series Switches Data Sheet',
          url: 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/nb-06-cat9300-ser-data-sheet-cte-en.html'
        },
        {
          label: 'Cisco Catalyst 9500 Series Switches Data Sheet',
          url: 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9500-series-switches/nb-06-cat9500-ser-data-sheet-cte-en.html'
        },
        {
          label: 'Cisco Catalyst 9600 Series Switches Data Sheet',
          url: 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9600-series-switches/nb-06-cat9600-series-data-sheet-cte-en.html'
        },
        {
          label: 'Cisco Catalyst 9500 High Availability Configuration Guide — Configuring StackWise Virtual (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_cisco_stackwise_virtual.html'
        }
      ]
    },
    3.5
  );

  // ---------------------------------------------------------------------------
  // 7. c9k-fwd-cam-tcam-sdm
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    hwCategory,
    fwdCpuSub,
    {
      id: 'c9k-fwd-cam-tcam-sdm',
      title: 'CAM Hash Collisions, TCAM Mask Compression, CEF Adjacencies & SDM Template Sizing',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Prevent hardware table exhaustion across Catalyst 9000 platforms by diagnosing CAM hash-bucket collisions, Security/QoS TCAM mask expansion (`ACE` explosion), CEF adjacency types, and `sdm prefer` reload boundaries.',
      tags: [
        'IOS-XE 17.15',
        'CAM',
        'TCAM',
        'FIB',
        'SDM Template',
        'Hash Collision',
        'Adjacency',
        'FED Resource'
      ],
      overview:
        'Hardware forwarding tables rarely fail gracefully at 100% linear occupancy—exact-match CAM/EM hash tables can reject new MACs or host routes around 70% occupancy due to hash-bucket collisions, while Security ACLs using TCP/UDP port ranges (`gt`, `lt`, `range`) or large `object-group` cross-products can silently expand 50 CLI lines into 5,000 Security TCAM entries. Mastering `show platform hardware fed switch active fwd-asic resource tcam utilization`, LPM prefix compression, CEF special adjacencies (`glean`/`drop`/`receive`/`punt`), and `sdm prefer` template planning prevents catastrophic software-forwarding fallbacks.',
      keyConcepts: [
        {
          term: 'Exact-Match CAM / Hash Collisions vs TCAM Wildcards',
          detail:
            'UADP uses multi-way associative hash tables (`CAM` / `EM`) for exact MACs and `/32` host routes. Even when total table utilization reads 65%, multiple addresses hashing into the same limited bucket (`hash collision`) can exhaust a bucket and force unlearned MAC flooding or CPU punts—whereas `TCAM` handles ternary `0/1/X` masks deterministically in one clock cycle.'
        },
        {
          term: 'LPM Prefix Compression vs ACL/QoS Security TCAM Expansion',
          detail:
            'IPv4/IPv6 routes use algorithmic Longest Prefix Match (`LPM`) memory rather than expensive Security TCAM, conserving TCAM for Security ACLs, QoS MQC, PBR, and NetFlow. However, expanded ACLs (mixing `object-group` source x dest x `range 1024-65535` ports) multiply `L4Ops` and TCAM entries exponentially, exhausting Security ACL TCAM.'
        },
        {
          term: 'CEF Special Adjacencies (`Glean`, `Drop`, `Receive`, `Punt`)',
          detail:
            '`show ip cef` maps prefixes to hardware rewrite states: `Valid` (L2 MAC rewrite installed), `Glean` (connected subnet without ARP yet—punts first packet for ARP), `Receive` (local SVI/Loopback IP—punts to CPU), `Drop`/`Discard` (`Null0` or blackhole), and `Punt` (requires CPU processing such as IP options/unsupported tunnel).'
        },
        {
          term: '`sdm prefer` Template Allocation & Mandatory Reload Boundary',
          detail:
            '`sdm prefer` (`default`, `access`, `core`, `distribution`, `nat`, or customizable SDM on UADP 3.0) re-partitions hardware memory banks across MACs, IPv4/IPv6 LPM routes, Security ACL TCAM, QoS TCAM, and SGTs. Because memory carving happens at ASIC initialization, changing `sdm prefer` **strictly requires saving config and reloading** the switch/stack.'
        },
        {
          term: 'IPv6 Double-Width TCAM Penalty',
          detail:
            'Because IPv6 addresses are 128 bits (4x IPv4 32-bit addresses), IPv6 ACLs, QoS rules, and LPM prefixes typically consume **2x** hardware TCAM slots (`double-width entries`) compared to IPv4 on UADP 2.0/3.0—cutting effective dual-stack Security ACL capacity in half unless accounted for in SDM planning.'
        }
      ],
      architectureDetails: [
        'Preconditions: Before deploying large ISE dACLs, TrustSec SGACLs, PBR route-maps, or dual-stack IPv6 ACLs on Catalyst 9200/9300/9500, baseline current Security/QoS TCAM and EM/LPM utilization (`show platform hardware fed switch active fwd-asic resource tcam utilization`) and verify matching `sdm prefer` templates across every stack or SVL peer.',
        'Platform Limits: `C9200`/`C9200L` (UADP 2.0 Mini) carry much smaller TCAM/FIB pools (~1.5K–3K Security ACLs, ~16K–32K MACs, ~11K–14K routes depending on PID/license) than `C9300` (~5K–18K ACLs) or `C9500` (~54K ACLs, ~416K FIB) or `C9500X` Q200 (~2M routes); changing `sdm prefer` never takes effect live without a full `reload`; stacked/SVL switches refuse to join or mis-program hardware if members boot with mismatched SDM templates.',
        'Operational Risk Warning: Applying an unoptimized ACL with `object-group` port ranges (`range` / `neq`) onto a `C9200`/`C9300` can overflow Security ACL TCAM immediately—causing IOS-XE to reject the ACL (`%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`), drop new ISE dACL authorizations, or punt unmatched flows to CPU (`Sw-Forward`) at 99% CPU.',
        'Deterministic Rollback: Record `show sdm prefer` and export pre-change ACLs before applying new policies. If Security TCAM hits critical threshold (`> 90%`) or `FMFP` download failures appear, immediately remove the newly applied `ip access-group` / `service-policy` from the interface or revert `sdm prefer` back to the prior template (`write memory` + scheduled reload).'
      ],
      cliConfigs: [
        {
          title: 'SDM Template Hardening, TCAM-Friendly ACL Design & Reload Staging',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === 1. Select Hardware SDM Profile (Takes Effect ONLY After Reload) ===
sdm prefer distribution
! On UADP 3.0 C9500-32C/48Y4C, custom SDM carving is supported:
! sdm prefer custom fib
!
! === 2. Optimize ACLs to Minimize TCAM Mask/L4Op Explosion ===
! Prefer contiguous /24 or /23 prefixes and single-port matches (eq 443) over ranges
ip access-list extended ACL_CAMPUS_CORP_IN
 permit tcp 10.20.0.0 0.0.3.255 172.16.10.0 0.0.0.255 eq 443
 permit udp 10.20.0.0 0.0.3.255 172.16.10.53 0.0.0.0 eq domain
 deny ip any any
!
! === 3. Apply and Confirm Hardware Programming ===
interface Vlan120
 ip access-group ACL_CAMPUS_CORP_IN in`
        },
        {
          title: 'Auditing FED TCAM Utilization, LPM/EM Usage & CEF Adjacency States',
          platform: 'Cisco IOS-XE 17.15',
          code: `show sdm prefer
show platform hardware fed switch active fwd-asic resource tcam utilization
show platform hardware fed switch active fwd-asic resource utilization
show ip cef 10.20.10.0/24 detail
show adjacency Vlan120 detail
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9300# show platform hardware fed switch active fwd-asic resource tcam utilization
! Codes: EM - Exact Match, LPM - Longest Prefix Match, TCAM - Ternary CAM
! Table                           Max Values        Used Values
! --------------------------------------------------------------
! Security ACL Ipv4 Ingress       5120              1840  (35.9%)
! Security ACL Ipv6 Ingress       2560              420   (16.4%)
! QoS ACL Ipv4 Ingress            2560              310   (12.1%)
! LPM IPv4 Routes                 32768             6420  (19.6%)
! MAC Addresses (EM)              32768             4112  (12.5%)`
        }
      ],
      expected:
        'Simulated evidence: `show platform hardware fed switch active fwd-asic resource tcam utilization` reports `Security ACL Ipv4 Ingress` at `35.9%` (`1840/5120`), `Security ACL Ipv6 Ingress` at `16.4%` (double-width pool), `LPM IPv4 Routes` at `19.6%`, and `MAC Addresses (EM)` at `12.5%`—with `show sdm prefer` confirming matching `distribution` template across all members.',
      comparisonTable: {
        title: 'Catalyst 9000 Hardware Table Types & Failure Modes',
        headers: ['Table / Resource', 'Lookup Type', 'Primary Consumers', 'Symptom When Exhausted / Collided'],
        rows: [
          ['MAC Table (`CAM` / `EM`)', 'Exact binary hash match', 'L2 switching (`VLAN + MAC`)', 'Unlearned MACs flood VLAN like a hub'],
          ['LPM FIB Table', 'Longest-prefix algorithmic match', 'IPv4/IPv6 unicast & multicast routes', '`%FMFP` download failures; missing routes in HW'],
          ['Security ACL TCAM', 'Ternary (`0/1/X`) parallel match', 'PACLs, RACLs, VACLs, ISE dACLs, SGACLs', 'ACL programming fails or traffic punts to CPU'],
          ['QoS / PBR TCAM', 'Ternary (`0/1/X`) parallel match', 'MQC `class-map`, PBR, NBAR/NetFlow', 'QoS marks skipped or PBR falls back to CPU'],
          ['Adjacency Table', 'Indexed L2 rewrite memory', 'ARP/ND next-hop MAC headers, `Glean`/`Drop`', 'Stuck `Glean` punts or blackholed egress']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Switch logs `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED` and new ISE downloadable ACLs (`dACL`) fail to apply on freshly authenticated access ports while total ACE count looks modest',
          causes: [
            'Per-port unique `dACL` permutations combined with `port range` (`gt 1023`) `L4Ops` exhausted the `Security ACL` TCAM slice (`5120` entries on `C9300` default template).',
            'Or dual-stack IPv6 ACL rules consumed 2x double-width TCAM rows unexpectedly.'
          ],
          resolution: [
            'Run `show platform hardware fed switch active fwd-asic resource tcam utilization` to confirm `Security ACL` saturation.',
            'Switch from per-user expanded `dACL` ACEs to `TrustSec SGT`/`SGACL` matrices or shared named ACLs without port ranges, and stage `sdm prefer` adjustment during a maintenance reload.'
          ]
        },
        {
          symptom:
            'After updating `sdm prefer core` on a Catalyst 9500, `show platform hardware fed ... tcam utilization` still displays old FIB and ACL maximums',
          causes: [
            '`sdm prefer` updates the startup ASIC carving directive only; hardware memory partitions are allocated strictly at boot time and remain unchanged until `write memory` and `reload`.'
          ],
          resolution: [
            'Inspect `show sdm prefer` (compare `Current` vs `Next Reboot` template lines), save config with `write memory`, and perform a scheduled reload.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can a Catalyst 9300 reject new MAC learning or host `/32` entries when `show mac address-table count` shows only 70% of total CAM capacity used?',
          a: 'Exact-match `CAM`/`EM` tables use hash algorithms mapping addresses into fixed-depth buckets. When multiple endpoints happen to hash into the same bucket (`hash collision`) and overflow that bucket’s associativity, new entries cannot install even while other hash buckets remain empty.',
          difficulty: 'Principal'
        },
        {
          q: 'How do ACL `object-group` cross-products and `range` operators silently exhaust Security ACL TCAM on Catalyst 9200/9300 switches?',
          a: 'Each CLI rule referencing an `object-group` with `M` sources, `N` destinations, and non-power-of-two port ranges expands inside `FED` into `M x N x P` individual TCAM `Value-Mask-Result` entries (plus scarce `L4Op` comparators)—turning a 10-line CLI ACL into thousands of hardware TCAM rows.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does changing `sdm prefer` on a Catalyst 9000 switch always require a reload, and what happens if one stack member boots with a mismatched template?',
          a: 'UADP ASICs partition physical on-chip SRAM and TCAM banks once during early hardware initialization (`FED` boot bring-up), so live dynamic re-carving is unsupported. If a stack or SVL member boots with a different SDM template, table capacities diverge across members—causing either member rejection or partial `FMFP` hardware programming failures.',
          difficulty: 'Senior'
        },
        {
          q: 'How does migrating a campus from IPv4-only to dual-stack IPv4+IPv6 impact Security ACL TCAM planning on UADP 2.0/3.0?',
          a: 'IPv6 128-bit prefixes and headers consume double-width TCAM entries (2x slots per ACE compared to IPv4), so deploying identical Security/QoS ACL policies across both IPv4 and IPv6 halves effective ACL capacity unless redundant rules are consolidated or SDM templates are resized.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Measure TCAM Expansion from Port-Range ACLs & Verify SDM Next-Boot State',
        objectives: [
          'Quantify hardware Security ACL TCAM consumption before and after applying multi-range ACLs.',
          'Observe `Current` vs `Next Reboot` SDM states cleanly without premature reload.'
        ],
        steps: [
          'Record baseline `Security ACL` counts via `show platform hardware fed switch active fwd-asic resource tcam utilization`.',
          'Apply a test ACL using non-contiguous masks and `range 10000 10100` to a loopback/test SVI and re-measure TCAM consumption delta.',
          'Test `show sdm prefer` before and after staging `sdm prefer distribution` (`Next Reboot` vs `Current`), then revert `no sdm prefer` if staying on baseline.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 System Management Configuration Guide — Configuring SDM Templates (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9300_cg/configuring_sdm_templates.html'
        },
        {
          label: 'Cisco Catalyst 9500 System Management Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9500_cg.html'
        },
        {
          label: 'Cisco Catalyst 9300 Layer 2 Configuration Guide — Troubleshooting for Layer 2 (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/troubleshooting_for_layer_2.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 8. c9k-fwd-buffers-microbursts
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    hwCategory,
    fwdCpuSub,
    {
      id: 'c9k-fwd-buffers-microbursts',
      title: 'Shared Packet Buffers, Per-Queue Threshold Drops & Microburst Investigation on Catalyst 9000',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Diagnose `100G -> 10G/1G` speed step-down microbursts and silent TCP tail-drops when SNMP graphs read under 20% by inspecting UADP/Q200 shared buffer pools, hardware queue drops (`show platform hardware fed qos queue stats`), and tuning `queue-buffers ratio` / `qos queue-softmax-multiplier`.',
      tags: [
        'IOS-XE 17.15',
        'Packet Buffers',
        'Microbursts',
        'Queue Drops',
        'Output Drops',
        'FED QoS',
        'UADP Buffer',
        'Q200 HBM'
      ],
      overview:
        'One of the hardest campus/DC performance puzzles occurs when users report intermittent TCP retransmissions and video freezes while 5-minute SNMP interface utilization sits below 20% and `CRC`/`input error` counters read zero. The culprit is almost always sub-millisecond egress queue exhaustion: when a `100G` or `400G` core/uplink fans down into a `10G` or `1G` server/AP edge port—or multiple senders synchronize onto one receiver (incast)—line-rate bursts overwhelm default per-queue buffer caps in microseconds. Knowing how to distinguish `output drops` from `L1 errors`, query ASIC hardware queue counters via `FED`, and safely tune `qos queue-softmax-multiplier` or `queue-buffers ratio` resolves microburst drops cleanly.',
      keyConcepts: [
        {
          term: 'Speed Step-Down (`100G -> 10G/1G`) & Fan-In Incast Microbursts',
          detail:
            'A single `100G` uplink transmitting just 1 millisecond of continuous burst traffic injects `12.5 MB` of data—enough to saturate a `1G` port’s egress wire for 100 milliseconds or exhaust a small per-queue buffer in microseconds. Even without speed step-down, 10 servers sending simultaneously onto one `10G` NAS/uplink create 10:1 instantaneous egress contention.'
        },
        {
          term: 'Dedicated Guaranteed vs Dynamic Shared Packet Buffer Pools',
          detail:
            'UADP 2.0/3.0 divides ASIC buffer memory (`~16–36 MB`) into small dedicated per-port/per-queue minimum guarantees plus a large dynamic shared pool governed by Dynamic Threshold Scaling (`DTS`)—allocating extra buffer to busy queues ONLY while global ASIC pool utilization remains low.'
        },
        {
          term: 'Interface `Output Drops` vs Physical `Input/CRC Errors`',
          detail:
            '`show interfaces` `output drops` (or `Total output drops`) proves the packet entered the switch cleanly and was discarded intentionally by the egress QoS/buffer scheduler due to queue fullness—whereas `CRC`, `input errors`, or `runts` point to Layer 1 optics/cables. Never replace healthy optics to fix pure `output drops`.'
        },
        {
          term: 'Per-Port / Per-Queue Hardware Drops (`show platform hardware fed ... qos queue stats`)',
          detail:
            'Standard `show policy-map interface` may show zero drops if no custom MQC output policy is attached, because Catalyst 9000 still enforces default 2P6Q3T hardware egress queuing! Running `show platform hardware fed switch active qos queue stats interface <intf>` exposes exact `Enqueued` vs `Dropped` frames and bytes per hardware queue (`Q0`–`Q7`) and threshold (`T0`–`T2`).'
        },
        {
          term: 'Safe Buffer Tuning (`qos queue-softmax-multiplier` & `queue-buffers ratio`)',
          detail:
            'On Catalyst 9000, global `qos queue-softmax-multiplier <100-1200>` (e.g., `400` or `600`) scales how aggressively individual busy egress queues can borrow from the ASIC’s shared buffer pool before tail-dropping—while MQC `queue-buffers ratio` redistributes dedicated buffer percentages away from idle queues toward burst-heavy data queues.'
        }
      ],
      architectureDetails: [
        'Preconditions: Before tuning buffer multipliers on Catalyst 9200/9300/9500, verify zero L1 physical errors (`show interfaces counters errors`), confirm traffic actually hits the expected egress DSCP-to-queue map (`show policy-map interface` / `table-map`), and confirm whether the drops occur on UADP (`16–36 MB` SRAM) vs Silicon One Q200 (`8 GB` HBM deep buffer).',
        'Platform Limits: `qos queue-softmax-multiplier` applies globally across the ASIC shared buffer pool and cannot create physical buffer beyond `16–36 MB` on UADP 2.0/3.0; raising the softmax multiplier too aggressively (`1200`) lets one permanently congested slow port (`1G` printer or misbehaving receiver) hoard shared ASIC buffer and induce cross-port starvation or latency bloat (`bufferbloat`); `C9200` supports smaller max queue multipliers and buffers than `C9300`/`C9500`.',
        'Operational Risk Warning: Increasing buffer depth helps ONLY transient sub-millisecond **microbursts** where average utilization over 1 second is well below link speed. If a port is sustaining > 100% average demand (e.g., 15 Gbps persistent flow pushed onto a 10G link), enlarging shared buffers merely adds hundreds of milliseconds of queuing latency before TCP still tail-drops! Never raise buffer caps on real-time Voice (`EF` LLQ) queues.',
        'Deterministic Rollback: Record baseline `show platform hardware fed switch active qos queue stats interface <intf>` and running config. If raising `qos queue-softmax-multiplier` induces bufferbloat latency or shifts drops onto neighboring ports, immediately issue `no qos queue-softmax-multiplier` (restoring factory `100%` dynamic threshold) and `no service-policy output` on the test port.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300/9500 Microburst Buffer Tuning & MQC Queue-Buffers Ratio',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === 1. Allow Busy Ports to Borrow More Shared ASIC Buffer During Bursts ===
qos queue-softmax-multiplier 400
!
! === 2. Rebalance Per-Queue Buffer Allocation Toward Burst-Heavy Data Classes ===
class-map match-any VOICE_EF
 match dscp ef
class-map match-any STORAGE_DATA_AF21
 match dscp af21
!
policy-map PM_EGRESS_BURST_PROTECT
 class VOICE_EF
  priority level 1 percent 15
 class STORAGE_DATA_AF21
  bandwidth remaining percent 50
  queue-buffers ratio 50
 class class-default
  bandwidth remaining percent 35
  queue-buffers ratio 35
!
interface TenGigabitEthernet1/0/12
 description SERVER-TO-10G-STEPDOWN
 service-policy output PM_EGRESS_BURST_PROTECT`
        },
        {
          title: 'Hardware Egress Queue Drop, Buffer Occupancy & Interface Counter Verification',
          platform: 'Cisco IOS-XE 17.15',
          code: `show interfaces TenGigabitEthernet1/0/12 | include drops|rate
show interfaces TenGigabitEthernet1/0/12 counters errors
show platform hardware fed switch active qos queue stats interface TenGigabitEthernet1/0/12
show policy-map interface TenGigabitEthernet1/0/12 output
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9300# show platform hardware fed switch active qos queue stats interface Te1/0/12
! ---------------------------------------------------------------------------------
! Interface: TenGigabitEthernet1/0/12 (IIF_ID: 0x0000000000000014)
! VOQ/Q  Queue-Type     Enqueued-Frames    Dropped-Frames    Dropped-Bytes
! -----  -------------  -----------------  ----------------  -------------
! Q0     Priority(LLQ)  1842100            0                 0
! Q1     Non-Priority   4910200            0                 0
! Q2     Non-Priority   82144901           14820             21933600
! Q3..7  Default/Rest   9120400            0                 0`
        }
      ],
      expected:
        'Simulated evidence: `show platform hardware fed switch active qos queue stats interface Te1/0/12` isolates drops specifically to `Q2` (`14820` dropped frames during `100G -> 10G` microbursts) while `Q0` priority voice stays at `0` drops and `show interfaces ... counters errors` reports `0` CRC/input errors; after applying `qos queue-softmax-multiplier 400` and `queue-buffers ratio 50`, `Q2` drop deltas halt under identical burst profiles.',
      comparisonTable: {
        title: 'Buffer Exhaustion vs Persistent Oversubscription vs Physical Faults',
        headers: ['Diagnostic Metric', 'Transient Microburst (`100G->10G`)', 'Persistent Link Saturation (`>100%` avg)', 'Layer 1 Fiber / Optic Defect'],
        rows: [
          ['5-Min SNMP Utilization', 'Low (`10%–35%`)', 'Sustained (`95%–100%`)', 'Any utilization level'],
          ['`show int` `output drops`', 'Incrementing sporadically during bursts', 'Climbing rapidly every second', 'Zero (unless congestion coexists)'],
          ['`show int counters errors`', '`0` `CRC`/`FCS`/`Align` errors', '`0` `CRC`/`FCS` errors', 'Rising `CRC`/`FCS`/`Input errors`'],
          ['Effective Remediation', '`qos queue-softmax-multiplier`, `Q200` HBM, pacing', 'Upgrade link speed / add LACP ECMP links', 'Clean fiber, swap SFP/LC patch, check DOM']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Storage servers on `10G` `Te1/0/12` log iSCSI/SMB TCP timeouts during database snapshots while 5-minute utilization reads `22%` and zero MQC policy is configured',
          causes: [
            'Default 2P6Q3T hardware egress queues (`Q2`/`Q3`) on UADP overflow during sub-millisecond `100G -> 10G` microbursts—incrementing `Total output drops` silently without a user-defined `service-policy`.'
          ],
          resolution: [
            'Run `show platform hardware fed switch active qos queue stats interface Te1/0/12` and `show interfaces Te1/0/12` to confirm queue-specific `Dropped-Frames`.',
            'Enable `qos queue-softmax-multiplier 400` (and MQC `queue-buffers ratio` for the storage class), or migrate high-burst storage/server tiers to `25G` or `C9500X` (`8 GB` HBM).'
          ]
        },
        {
          symptom:
            'After raising `qos queue-softmax-multiplier` to `1200` to protect a `1G` legacy port, unrelated `10G` ports on the same UADP ASIC begin dropping bursts and interactive SSH lags',
          causes: [
            'Over-aggressive softmax borrowing allowed the slow congested `1G` port to monopolize the shared ASIC buffer pool, starving healthy ports of dynamic burst headroom.'
          ],
          resolution: [
            'Revert `qos queue-softmax-multiplier` back to moderate values (`200–400`) or `no qos queue-softmax-multiplier`, and enable `random-detect dscp-based` (WRED) or `10G` upgrade on the bottleneck port.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can a Catalyst 9300/9500 report rising `output drops` in `show interfaces` even when NO `service-policy output` has been configured by the administrator?',
          a: 'Every Catalyst 9000 port continuously runs a default hardware queuing structure (`2P6Q3T`: 2 priority + 6 standard queues in UADP ASICs) with fixed per-queue buffer thresholds. Even without custom MQC policies, sub-millisecond `100G -> 10G` bursts overflow `Q2`/`Q3` hardware thresholds and record `Dropped-Frames` inside `show platform hardware fed switch active qos queue stats`.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the fundamental difference between fixing microbursts with `qos queue-softmax-multiplier` vs upgrading an oversubscribed `10G` uplink to `2x 25G`?',
          a: '`qos queue-softmax-multiplier` widens dynamic shared-buffer borrowing so brief sub-millisecond spikes queue cleanly instead of tail-dropping—assuming average utilization over seconds stays below `10G`. If sustained throughput exceeds `10G` (`persistent oversubscription`), extra buffer only creates massive latency (`bufferbloat`) before still dropping; only wider links or ECMP/LACP capacity solve sustained saturation.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you prove in 30 seconds whether TCP retransmits on a server port stem from dirty fiber optics or egress buffer microbursts?',
          a: 'Compare `show interfaces <intf> counters errors` against `show platform hardware fed switch active qos queue stats interface <intf>`. Dirty fiber raises ingress `CRC`/`FCS`/`Symbol` error deltas, whereas microbursts leave `CRC` at `0` while incrementing `Total output drops` and hardware `Dropped-Frames` on a specific egress queue (`Q2`/`Q3`).',
          difficulty: 'Senior'
        },
        {
          q: 'Why does moving a `100G -> 25G` bursty campus aggregation node from `UADP 3.0` (`36 MB`) to `Silicon One Q200` (`8 GB HBM`) practically eliminate microburst tail drops without excessive `softmax` tuning?',
          a: 'UADP 3.0 must share `36 MB` across all active ports—meaning a `100G` burst lasting just `3 milliseconds` can drain a slice. Silicon One Q200 backs its `80 MB` fast SRAM tier with `8 GB` of on-chip `HBM` overflow memory, providing over 200x deeper burst absorption per port.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Isolate Default Egress Queue Drops via FED & Test Softmax Buffer Tuning',
        objectives: [
          'Capture baseline hardware queue drop counters on an interface lacking custom MQC output policy.',
          'Measure drop reduction and latency effects after applying `qos queue-softmax-multiplier 400`.'
        ],
        steps: [
          'Inspect `show platform hardware fed switch active qos queue stats interface <intf>` and `show interfaces <intf> counters errors` before running burst tests.',
          'Send a synchronized multi-sender UDP/TCP burst from a `10G`/`25G` source toward a `1G` test port and observe `Dropped-Frames` increment in `Q2` with `0` CRC errors.',
          'Apply `qos queue-softmax-multiplier 400` (plus optional `queue-buffers ratio`), repeat the burst profile, and verify drop reduction before reverting cleanly.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 QoS Configuration Guide — Troubleshooting QoS (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/qos/b_1715_qos_9300_cg/troubleshooting_qos.html'
        },
        {
          label: 'Cisco Catalyst 9300 Interface & Hardware Troubleshooting Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/troubleshooting_for_interface_and_hardware_components.html'
        },
        {
          label: 'Cisco Catalyst 9500 Series Switches Data Sheet',
          url: 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9500-series-switches/nb-06-cat9500-ser-data-sheet-cte-en.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 9. c9k-fwd-cpu-copp-env
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    hwCategory,
    fwdCpuSub,
    {
      id: 'c9k-fwd-cpu-copp-env',
      title: 'Catalyst Control-Plane CPU, Punt Architecture, CoPP Queue Health & Environmental/DOM Diagnostics',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Separate IOSd vs Linux/FED CPU pressure, trace ASIC-to-CPU punt queues via `show platform software fed switch active cpu-interface` and `show processes cpu platform sorted`, tune CoPP policer queues safely, and diagnose thermal/voltage/DOM optical anomalies.',
      tags: [
        'IOS-XE 17.15',
        'Control Plane',
        'CPU Punt',
        'CoPP',
        'FED CPU-Interface',
        'DOM',
        'Environmental Sensors',
        'Linux Processes'
      ],
      overview:
        'Because Catalyst 9000 platforms run IOS-XE as a daemon (`linux_iosd-image`) atop an x86/ARM Linux kernel alongside `fed_main_event`, classic `show processes cpu` hides half the picture during control-plane brownouts. Transit hardware-switched packets never touch the CPU, while control/exception flows—ARP, BGP, BFD, ICMP redirects, TTL expiry, and unknown IP options—punt across 32 hardware CPU queues policed by `system-cpp-policy`. Mastering `show platform software fed switch active cpu-interface`, `show processes cpu platform sorted`, safe CoPP adjustments, and DOM optical/thermal/voltage telemetry keeps routing and hardware sensors healthy.',
      keyConcepts: [
        {
          term: 'Transit Data Plane Bypass vs Mandatory Control/Exception Punts',
          detail:
            'Valid L2/L3 transit flows stay 100% inside UADP/Q200 silicon (`0%` CPU). Packets punt to CPU ONLY for control protocols (OSPF, BGP, BFD, STP, LACP, ARP) or hardware exceptions (TTL=1/0 `traceroute`, MTU fragmentation needed, IP options, `For-us` management SSH/SNMP, and `Glean` ARP triggers).'
        },
        {
          term: 'IOS-XE Multi-Daemon CPU Visibility (`show processes cpu platform sorted`)',
          detail:
            '`show processes cpu sorted` measures only `IOSd` virtual threads, whereas `show processes cpu platform sorted` reveals ALL Linux processes: `linux_iosd-image` (routing/CLI), `fed_main_event` (ASIC programming/punts), `fman_fp_image` (forwarding manager), and `ngiolite`/`pvp`/telemetry collectors.'
        },
        {
          term: '`cpu-interface` Queue & HOL-Block Counters',
          detail:
            '`show platform software fed switch active cpu-interface` reports exact `Retrieved`, `Dropped`, `Invalid`, and `HOL-Block` counters per internal ASIC-to-CPU DMA queue. Rising `Dropped` or `HOL-Block` on `cpu-interface` means the Linux/IOSd CPU cannot drain a punt ring fast enough—often preceding BFD/BGP/OSPF timeouts.'
        },
        {
          term: 'Hardware CoPP Queue Tuning (`system-cpp-policy`) vs `cpp system-default`',
          detail:
            'IOS-XE binds `system-cpp-policy` directly into ASIC CPU-policer hardware queues. Tuning must remain surgical (e.g., tightening `sw-forward` or mildly raising `routing-control` only after confirming legitimate protocol scale), never deleting `service-policy input system-cpp-policy`.'
        },
        {
          term: 'DOM Optical Thresholds, Thermal Sensors & Voltage Rails',
          detail:
            '`show interfaces transceiver detail` exposes real-time SFP+/SFP28/QSFP28 Digital Optical Monitoring (`DOM`) temperature, bias current, TX power, and RX power alarms (`High/Low Alarm & Warn`), while `show environment all` monitors PSU rails, ASIC die temperatures, and fan RPMs—catching failing optics or clogged intakes before links drop.'
        }
      ],
      architectureDetails: [
        'Preconditions: Before tuning any `system-cpp-policy` rate or blaming IOS-XE control-plane CPU for application drops, record `show processes cpu platform sorted`, `show platform software fed switch active cpu-interface`, and `show environment all` to verify whether thermal throttling or an actual punt storm is driving CPU load.',
        'Platform Limits: `C9200` ARM/SoC CPUs have substantially lower control-plane punt drain rates than multi-core x86 CPUs on `C9300`/`C9500`/`C9600`; `BFD` hardware offload varies by platform/encapsulation (non-offloaded BFD punts to CPU and competes with CoPP under load); not all third-party optics report calibrated `DOM` sensor tables.',
        'Operational Risk Warning: Disabling `system-cpp-policy` or over-allocating `police rate` on exception queues (`icmp`/`sw-forward`/`forus`) removes the switch’s only hardware circuit breaker against CPU starvation. Likewise, ignoring `DOM` `High Temp` (`>70°C`) or `Low RX` warnings leaves optical links flapping intermittently once afternoon ambient temperatures peak.',
        'Deterministic Rollback: Export `show policy-map control-plane` prior to CoPP edits. To instantly restore Cisco-validated ASIC CPU policer defaults after an unintended CoPP change, apply `cpp system-default` in global config mode; for optical/environmental faults, shut down only the degrading transceiver port (`shutdown`) if a hot optic is destabilizing neighboring cage temps.'
      ],
      cliConfigs: [
        {
          title: 'Control-Plane CPU Process, FED CPU-Interface & DOM/Environment Audit',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500 / 9600)',
          code: `! === 1. Separate IOSd vs FED vs Linux Kernel CPU Load ===
show processes cpu platform sorted | exclude 0%
!
! === 2. Inspect Internal ASIC-to-CPU Queue Drain, Drops & HOL Blocking ===
show platform software fed switch active cpu-interface
show platform hardware fed switch active qos queue stats internal cpu policer
!
! === 3. Environmental Thermal, Voltage & Transceiver DOM Sensor Checks ===
show environment temperature
show environment power all
show interfaces TwentyFiveGigE1/0/47 transceiver detail`
        },
        {
          title: 'Eliminating Unnecessary TTL/IP-Options Punts & Simulated Diagnostics Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `! === Drop Malformed IP Options in Hardware Rather Than Punting to CPU ===
ip options drop
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9500# show processes cpu platform sorted | exclude 0%
! CPU utilization for five seconds: 28%, one minute: 26%, five minutes: 24%
! Pid    PPid   5Sec   1Min   5Min   Status   Size      Name
! -------------------------------------------------------------------------
! 14210  14198  18%    16%    15%    S        842120    fed_main_event
! 18944  18930  7%     6%     6%     S        1420312   linux_iosd-image
!
! C9500# show platform software fed switch active cpu-interface
! queue                        retrieved   dropped   invalid   hol-block
! ----------------------------------------------------------------------
! Routing Control              148920      0         0         0
! L2 Control                   298120      0         0         0
! Forus Traffic                81920       0         0         0
! ICMP/TTL/Redirect            19200       1240      0         0`
        }
      ],
      expected:
        'Simulated evidence: `show processes cpu platform sorted` pinpoints `fed_main_event` (`18%`) vs `linux_iosd-image` (`7%`), `show platform software fed switch active cpu-interface` shows `0` drops and `0` `hol-block` on `Routing Control` and `L2 Control` while flagging minor `1240` `ICMP/TTL/Redirect` drops, and `show interfaces ... transceiver detail` confirms clean DOM temperature and RX optical margins.',
      comparisonTable: {
        title: 'Control-Plane Process, CPU-Interface & Environmental Triage Indicators',
        headers: ['Telemetry Command', 'Key Anomaly Signal', 'Root Failure Domain', 'Immediate Action'],
        rows: [
          ['`show processes cpu platform sorted`', '`fed_main_event` > 60% (`IOSd` low)', 'ASIC programming churn / punt flood', 'Audit `cpu-interface`, `punt cause`, STP/MAC flaps'],
          ['`show processes cpu platform sorted`', '`linux_iosd-image` > 60%', 'BGP/OSPF churn, CLI/SNMP MIB walk', 'Check routing flaps, SNMPv3 walks, `no ip options`'],
          ['`show platform software fed ... cpu-interface`', '`hol-block > 0` or `dropped > 0`', 'DMA CPU ring backpressure', 'Drop offending punts (`ip options drop`); tune CoPP'],
          ['`show interfaces ... transceiver detail`', 'RX `< -14 dBm` / Temp `> 70°C`', 'Layer 1 optic/fiber/airflow fault', 'Clean fiber, verify fan tray, swap degraded optic']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'A Catalyst 9500 core experiences SSH CLI sluggishness and sporadic `fed_main_event` CPU spikes (`65%`) while `show processes cpu sorted` (`IOSd`) reports only `9%`',
          causes: [
            'High-rate IP-options or traceroute (`TTL=1`) / non-IP control frames are punting into `FED` (`fed_main_event`) and being discarded before reaching `IOSd`—making classic `show processes cpu` blind to the real consumer.'
          ],
          resolution: [
            'Run `show processes cpu platform sorted` and `show platform software fed switch active cpu-interface` to expose `fed_main_event` and the active punt queue.',
            'Configure `ip options drop` globally so ASICs discard IP-options packets in silicon instead of punting to `FED`, and filter external `TTL=1` floods.'
          ]
        },
        {
          symptom:
            'Multiple `25G-LR` ports on a Catalyst 9300X uplink module drop BGP/BFD intermittently every afternoon between 14:00 and 17:00 without any CoPP policer drops',
          causes: [
            'IDF closet ambient heat caused transceiver DOM temperatures to cross high-temp alarm (`> 75°C`) alongside marginal RX optical power (`-13.5 dBm`), inducing intermittent link-flap/FEC loss rather than CPU exhaustion.'
          ],
          resolution: [
            'Run `show environment temperature` and `show interfaces ... transceiver detail` during peak ambient load to isolate overheating optics/fan blocks.',
            'Clear rack airflow obstructions, replace suspect transceivers/dirty patch cords, and monitor DOM alarms via streaming telemetry.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can `show processes cpu sorted` read a calm `8%` during a Catalyst 9500 control-plane brownout while `show processes cpu platform sorted` reveals `75%` CPU?',
          a: '`show processes cpu sorted` reports only threads inside the `IOSd` process (`linux_iosd-image`). In IOS-XE, hardware punt handling and ASIC table programming execute in separate Linux processes—chiefly `fed_main_event` and `fman_fp_image`—which are visible only via `show processes cpu platform sorted`.',
          difficulty: 'Principal'
        },
        {
          q: 'How does configuring `ip options drop` protect a Catalyst 9000 switch against a targeted control-plane CPU attack?',
          a: 'Standard packets with IPv4 header options (`IP options` like Loose/Strict Source Routing or Router Alert) cannot be forwarded via normal CEF fast path in UADP silicon and automatically punt to the CPU. Enabling `ip options drop` instructs the ASIC to discard IP-options packets in hardware at line rate, preventing them from ever reaching `FED` or `IOSd`.',
          difficulty: 'Senior'
        },
        {
          q: 'What does a rising `hol-block` (Head-of-Line Block) counter in `show platform software fed switch active cpu-interface` signify operationally?',
          a: 'A rising `hol-block` counter indicates that packets arriving for a specific CPU punt queue filled the internal ASIC-to-CPU DMA descriptor ring faster than Linux/IOSd drained it, threatening to stall buffer descriptors unless CoPP drops or sheds the excess punt traffic.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do `show interfaces transceiver detail` DOM sensors catch an impending link failure days before `show interfaces counters errors` increments?',
          a: 'Optical FEC (`Forward Error Correction`) masks gradual fiber attenuation or laser degradation at the Ethernet frame level until bit errors cross the FEC correction limit. DOM telemetry exposes declining TX/RX optical power (`dBm`), rising laser bias current (`mA`), and elevated SFP temperatures well before `CRC`/`FCS` errors surface.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Correlate Linux Platform CPU, FED CPU-Interface Counters & DOM Thresholds',
        objectives: [
          'Differentiate `IOSd` vs `fed_main_event` CPU usage using `show processes cpu platform sorted`.',
          'Audit `cpu-interface` queue drops and DOM optical alarm margins across active uplinks.'
        ],
        steps: [
          'Run `show processes cpu sorted 5sec` alongside `show processes cpu platform sorted | exclude 0%` to compare `IOSd` vs `FED` process shares.',
          'Execute `show platform software fed switch active cpu-interface` and `show platform hardware fed switch active qos queue stats internal cpu policer` to confirm `0` drops on `Routing Control`.',
          'Audit `show environment temperature` and `show interfaces <uplink> transceiver detail` to document TX/RX power margins against Cisco alarm/warning thresholds.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Security Configuration Guide — Configuring Control Plane Policing (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_control_plane_policing.html'
        },
        {
          label: 'Cisco Catalyst 9300 Interface & Hardware Troubleshooting Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/troubleshooting_for_interface_and_hardware_components.html'
        },
        {
          label: 'Cisco 25GBASE SFP28 Modules Data Sheet',
          url: 'https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/datasheet-c78-736950.html'
        },
        {
          label: 'Cisco Catalyst 9300 Conditional Debug and Radioactive Tracing Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9300_cg/conditional_debug_and_radioactive_tracing.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 10. c9k-fwd-isolation-matrix
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    hwCategory,
    fwdCpuSub,
    {
      id: 'c9k-fwd-isolation-matrix',
      title: 'Catalyst 9000 Isolation Matrix: Separating Routing Bugs from L2 Loops, L1 Optics & Hardware ASIC Faults',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Execute a deterministic fault-isolation triage tree on Catalyst 9000 switches using CEF/FIB consistency checkers, FED drop-capture traps (`show platform software fed active drop-capture`), optic CRC/DOM checks, tail-drop vs CoPP vs RIB-to-FIB skew verification.',
      tags: [
        'IOS-XE 17.15',
        'Fault Isolation',
        'Consistency Checker',
        'FED Drop-Capture',
        'RIB vs FIB',
        'ASIC Diagnostics',
        'CRC vs Tail-Drop',
        'Triage Matrix'
      ],
      overview:
        'During high-severity campus outages, engineers frequently lose hours replacing healthy transceivers for QoS tail-drops—or rebuilding BGP policies when an underlying UADP ASIC programmed a stale `Null`/`Drop` adjacency. A Principal Catalyst 9000 architect isolates failures systematically across four distinct fault domains: Layer 1 Physical/Optics (`DOM` + `CRC`), Layer 2 Loops/MAC Flaps (`STP` + `MAC move`), Control-to-Data Skew (`RIB` vs `CEF` vs `FED` consistency checkers), and Hardware ASIC Drop Traps (`show platform hardware fed ... drops exceptions` and `drop-capture`).',
      keyConcepts: [
        {
          term: 'Four-Domain Triage Separation (L1 Physical vs L2 Loop vs Control Skew vs ASIC Drop)',
          detail:
            'Every forwarding fault falls cleanly into one of four buckets: (1) `L1 Physical` (`DOM` low light / `CRC` / `PCS` / `FEC` errors), (2) `L2 Loop/Broadcast` (`STP TCN` storms / rapid MAC moves / port-channel hash drops), (3) `RIB-to-FIB Skew` (software route exists in `IOSd` yet `FED` lacks hardware `DI`), or (4) `ASIC Drop/Policer` (ACL/uRPF/Null0/QoS tail-drop/CoPP discard).'
        },
        {
          term: 'CEF & Forwarding Consistency Checkers (`show consistency-checker`)',
          detail:
            'IOS-XE provides automated consistency checkers (`show consistency-checker l3 ipv4`, `l2`, `mcast`) and `show ip cef inconsistency` to cross-compare `IOSd` RIB/MAC tables directly against `FMAN-FP` and `FED` ASIC hardware state—detecting silent desynchronizations without blindly reloading the switch.'
        },
        {
          term: 'FED ASIC Drop Exceptions & Enhanced Drop Capture (`drop-capture`)',
          detail:
            'When `show interfaces` shows clean L1 counters and `show ip cef` looks valid, `show platform hardware fed active fwd-asic drops exceptions` exposes exact silicon drop reasons (e.g., `l3-null-adj`, `ingress-acl`, `urpf`, `vlan-not-mapped`), and `debug platform software fed active drop-capture` traps live dropped packets directly into `show platform software fed active drop packet-capture`.'
        },
        {
          term: 'Distinguishing Optic CRC vs Queue Tail-Drop vs CoPP Drop',
          detail:
            'Optic/fiber faults increment ingress `CRC`/`FCS`/`Symbol` errors; egress queue congestion increments `output drops` and `FED qos queue stats` `Dropped-Frames`; CoPP saturation drops ONLY control/exception traffic inside `internal cpu policer` while data-plane transit traffic continues untouched.'
        },
        {
          term: 'Proving Genuine Hardware ASIC Failure Before RMA',
          detail:
            'A genuine ASIC/hardware defect manifests as deterministic errors restricted to specific port-groups sharing one UADP `Asic`/`Core` (via `ifm mappings`), persistent `FED` hardware register parity/ECC errors (`show platform hardware fed ...`), or failure of `diagnostic start switch ... test`—never single-VLAN routing asymmetry or isolated dirty patch cords.'
        }
      ],
      architectureDetails: [
        'Preconditions: Before invoking active `FED` drop traps or `diagnostic` port tests during a live incident, collect read-only Layer 1 (`counters errors`, `transceiver detail`), Layer 2 (`spanning-tree detail`, `mac address-table notification`), and `FED` exception summaries (`fwd-asic drops exceptions`) so transient counters are preserved.',
        'Platform Limits: `debug platform software fed ... drop-capture` uses bounded CPU trap buffers and varies slightly in exact sub-keyword syntax (`switch active` vs `active`) between stacked `C9300` and standalone `C9500`/`C9600`; invasive `GOLD` (`Generic Online Diagnostics`) loop tests (`diagnostic start ... test`) disrupt live traffic on tested ports if non-disruptive mode is not specified.',
        'Operational Risk Warning: Running broad `drop-capture` filters under 100 Gbps continuous attack drops (`l3-acl-drop`) without bounding trap rates or duration can spike `fed_main_event` CPU. Always scope `drop-capture` to a specific `npu-traps` category, run for `< 5` seconds, and execute `debug platform software fed active drop-capture stop` immediately afterward.',
        'Deterministic Rollback: If `drop-capture` or `consistency-checker` proves a RIB-to-FIB stale hardware adjacency (`FED` mismatch), clear only the affected adjacency or BGP/OSPF route (`clear ip route <prefix>` or `clear ip arp <ip>`) rather than reloading the entire core; always confirm `drop-capture` is stopped and all temporary test captures (`no monitor capture`) are deleted before closing the incident.'
      ],
      cliConfigs: [
        {
          title: 'Systematic Four-Domain Triage & CEF/FED Consistency Verification',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500 / 9600)',
          code: `! === Step 1: L1 & L2 Sanity (CRC vs Output Drops vs STP Churn) ===
show interfaces TenGigabitEthernet1/0/1 counters errors
show spanning-tree detail | include ieee|Topology|changes
!
! === Step 2: RIB vs CEF vs FED Hardware Consistency ===
show ip route 10.40.20.0 255.255.255.0
show ip cef 10.40.20.0/24 detail
show platform software fed switch active ip route 10.40.20.0/24 detail
show consistency-checker l3 ipv4
!
! === Step 3: ASIC Exception Drop Counters ===
show platform hardware fed switch active fwd-asic drops exceptions`
        },
        {
          title: 'Bounded FED Drop-Capture Workflow & Simulated Triage Evidence',
          platform: 'Cisco IOS-XE 17.15',
          code: `! === Isolate Hardware Drop Reason Using Bounded FED Drop-Capture ===
debug platform software fed switch active drop-capture set-trap npu-traps l3 l3-null-adj
debug platform software fed switch active drop-capture start
! Wait 3-5 seconds under live fault reproduction, then STOP immediately:
debug platform software fed switch active drop-capture stop
show platform software fed switch active drop packet-capture brief
!
! === Simulated IOS-XE CLI Output (offline model) ===
! C9500# show platform hardware fed active fwd-asic drops exceptions
! ASIC  Trap/Exception Name            Count       Delta
! ----  -----------------------------  ----------  -----
! 0     l3-null-adj                    49120       +4810
! 0     ingress-acl-drop               120         0
! 0     urpf-drop                      0           0
!
! C9500# show platform software fed active drop packet-capture brief
! Pkt#  SrcMAC             DstMAC             SrcIP          DstIP           DropReason
! 1     001e.bd00.1111     00a7.4200.9999     10.10.5.42     10.40.20.15     l3-null-adj`
        }
      ],
      expected:
        'Simulated evidence: `show interfaces ... counters errors` shows `0` L1 CRC drops and `spanning-tree` shows stable topology, while `show platform hardware fed active fwd-asic drops exceptions` isolates `+4810` delta on `l3-null-adj` and `drop packet-capture brief` proves `10.10.5.42 -> 10.40.20.15` hit a stale/summarized `Null0` adjacency in ASIC 0 rather than a fiber or buffer failure.',
      comparisonTable: {
        title: 'Catalyst 9000 Fault Isolation Matrix',
        headers: ['Fault Domain', 'Primary Observable Symptom', 'Definitive CLI Proof', 'First Corrective Action'],
        rows: [
          ['Layer 1 Optics / Fiber', 'Flapping links, sluggish throughput, high BER', '`CRC`/`Input errors` + low `DOM` RX/temp alarm', 'Clean/replace patch cord, swap SFP28/QSFP28'],
          ['Layer 2 Loop / MAC Flap', 'High CPU, VLAN-wide jitter, STP TCN bursts', '`STP` Topology Change count + `%SW_MATM-4-MACFLAP`', 'Shut rogue edge port, enforce BPDU Guard/UDLD'],
          ['Egress Buffer Microburst', 'TCP stalls at low 5-min average load', '`0` CRC, rising `output drops` & `FED qos queue stats`', 'Tune `softmax-multiplier` / WRED / upgrade link speed'],
          ['CoPP / CPU Punt Flood', 'OSPF/BGP flaps & slow SSH; data plane fine', '`cpu-interface` / `internal cpu policer` drops', 'Drop offending punts (`ip options drop`), fix Glean source'],
          ['RIB-to-FIB / ASIC Fault', 'Valid `show ip route`, yet packets vanish', '`consistency-checker` skew / `fwd-asic drops exceptions`', 'Clear stale route/ARP; escalate GOLD/ECC failure to RMA']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Traffic toward `10.40.20.15` blackholes at a Catalyst 9500 core even though `show ip route 10.40.20.15` displays a valid OSPF `/24` next-hop via `Hu1/0/49` and all optic/queue counters read zero',
          causes: [
            'A stale or overlapping `Null0` summary adjacency in `FED` (`l3-null-adj`) failed to update in ASIC 0 after a prior BGP/OSPF route transition, creating RIB-to-FIB hardware skew.'
          ],
          resolution: [
            'Confirm with `show platform software fed active ip route 10.40.20.0/24 detail`, `show consistency-checker l3 ipv4`, and `show platform hardware fed active fwd-asic drops exceptions`.',
            'Trigger a targeted `clear ip route 10.40.20.0 255.255.255.0` (or bounce the OSPF/BGP adjacency during controlled recovery) to force `FED` AOM reprogramming, and verify `l3-null-adj` deltas stop.'
          ]
        },
        {
          symptom:
            'Eight adjacent `25G` ports (`Te1/0/1–8`) simultaneously log packet drops and `FED` ASIC parity alerts while `Te1/0/25–48` remain 100% clean',
          causes: [
            'Unlike a single dirty fiber, simultaneous failures confined strictly to ports sharing one `Asic`/`Core` boundary in `ifm mappings` alongside `FED` ECC/parity alarms point to genuine UADP silicon/SerDes hardware degradation.'
          ],
          resolution: [
            'Correlate port failure boundaries via `show platform software fed switch active ifm mappings` and inspect `show logging | include ECC|PARITY|GOLD|DIAG`.',
            'Run non-disruptive GOLD checks (`show diagnostic result switch 1`), drain traffic off the impaired ASIC ports via LACP/IGP cost-out, and initiate Cisco TAC RMA.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How do you prove definitively in under two minutes whether silent packet loss on a Catalyst 9500 stems from an ASIC hardware drop vs a dirty optic vs egress buffer congestion?',
          a: 'Check three independent counters in sequence: (1) `show interfaces counters errors` + `transceiver detail` isolates L1 dirty optics (`CRC`/low DOM); (2) `show platform hardware fed active qos queue stats interface <intf>` isolates egress microbursts (`Dropped-Frames` with `0` CRC); and (3) `show platform hardware fed active fwd-asic drops exceptions` exposes ASIC lookup drops (`l3-null-adj`, `ingress-acl`, `urpf`).',
          difficulty: 'Principal'
        },
        {
          q: 'Why can `show ip route` and `show ip cef` both appear 100% valid while `show platform software fed active ip route` or `show consistency-checker l3 ipv4` catches a production blackhole?',
          a: '`show ip route` inspects the `IOSd` software RIB and `show ip cef` inspects the `IOSd`/`FMAN-RP` software FIB—neither queries actual silicon! Only `show platform software fed` and `show consistency-checker l3 ipv4` compare software state against the live UADP/Q200 ASIC forwarding tables programmed by `FED`.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should you correlate failing port ranges against `show platform software fed switch active ifm mappings` before requesting a switch RMA?',
          a: 'Genuine UADP ASIC, SerDes, or internal PCB faults follow physical `Asic` and `Core` boundaries shown in `ifm mappings` (often paired with `GOLD`/ECC logs). Conversely, random drops scattered across different ASICs on specific VLANs almost always indicate Layer 2 loops, MTU mismatches, or routing policy bugs rather than defective silicon.',
          difficulty: 'Senior'
        },
        {
          q: 'What operational safety rule must surround `debug platform software fed active drop-capture` on a live campus core?',
          a: 'Because `drop-capture` instructs the ASIC to punt copies of hardware-dropped packets up to the switch CPU, running unbounded traps under heavy ACL/DDoS drop rates can overload `fed_main_event`. Always target a single specific `npu-traps` reason, run the capture for only 3–5 seconds, and verify `drop-capture stop` completes cleanly.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Execute Four-Domain Triage Using Consistency Checkers & Bounded Drop-Capture',
        objectives: [
          'Distinguish simulated `Null0` ASIC drop traps from L1 CRC and QoS tail-drop signatures.',
          'Validate software-to-hardware synchronization with `show consistency-checker l3 ipv4`.'
        ],
        steps: [
          'Install an intentional isolated `/32` `Null0` discard route (`ip route 192.0.2.99 255.255.255.255 Null0`) in lab and confirm `show interfaces counters errors` stays `0` while sending test traffic.',
          'Run `show platform hardware fed switch active fwd-asic drops exceptions` to observe `l3-null-adj` increment, then trap 5 packets with bounded `drop-capture`.',
          'Remove the test `Null0` route, stop `drop-capture`, and confirm `show consistency-checker l3 ipv4` reports zero RIB-to-FED inconsistencies.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Interface Configuration Guide — Checking Port Status and Connectivity (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/checking_port_status_and_connectivity.html'
        },
        {
          label: 'Cisco Catalyst 9500 High Availability Configuration Guide — Troubleshooting for Stacking and HA (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/troubleshooting_for_stacking_and_high_availability.html'
        },
        {
          label: 'Cisco 100GBASE QSFP28 Optical Modules Data Sheet',
          url: 'https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/datasheet-c78-736282.html'
        },
        {
          label: 'Cisco Catalyst 9300 Layer 2 Configuration Guide — Troubleshooting for Layer 2 (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/troubleshooting_for_layer_2.html'
        }
      ]
    },
    3.5
  );
})();
