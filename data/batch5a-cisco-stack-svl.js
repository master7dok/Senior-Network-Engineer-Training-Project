/**
 * Batch 5A Cisco Enterprise Switching & High Availability Curriculum:
 * - 4 Topics under existing `stackwise-svl-upgrades` (Physical StackWise rings, Lifecycle/RMA/StackPower, 2x C9500-48Y4C SVL blueprint, 7-way Campus HA & 10-case SVL matrix)
 * - 6 Topics under new `stp-etherchannel-mastery` (STP/RSTP timers, MSTP regions & boundaries, LACP state machine, EtherChannel load balancing, UDLD/Bridge Assurance, Interactive STP/LACP calculation workbook)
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

  const STP_SUBCAT = {
    id: 'stp-etherchannel-mastery',
    name: 'STP/RSTP/MSTP, LACP & Campus HA Engineering',
    summary:
      'Enterprise StackWise/SVL engineering, 7-way HA comparison, STP/MSTP protocol internals, LACP state machines, hash polarization, and topology calculation drills.'
  };

  // ===========================================================================
  // PART 1: STACKWISE, SVL & CAMPUS HA (4 TOPICS IN stackwise-svl-upgrades)
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 1. c9k-ha-stackwise-ring-election
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'campus-switching' },
    { id: 'stackwise-svl-upgrades' },
    {
      id: 'c9k-ha-stackwise-ring-election',
      title: 'Physical StackWise Ring Mechanics, Active/Standby Election & Hardware Constraints',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Engineer deterministic Catalyst 9200/9300 StackWise rings with explicit priority 15/14 pinning, full-ring vs half-ring bandwidth modeling, split-partition containment, and strict SKU mixing compliance.',
      tags: ['IOS-XE 17.15', 'Catalyst 9300', 'Catalyst 9200', 'StackWise-480', 'StackWise-1T', 'SSO', 'HA'],
      overview:
        'Physical StackWise on Catalyst 9200 and Catalyst 9300 platforms unifies up to 8 access switches into one logical chassis using high-speed counter-rotating rear backplane rings. While a closed ring tolerates any single cable or switch outage by shifting cleanly into half-ring operation, unpinned elections, open daisy-chain cabling, unsupported mixed SKUs (such as C9300L or Universal Buffering -UB models), or live two-break stack merges trigger catastrophic closet-wide reloads and duplicate-IP split-brain outages.',
      keyConcepts: [
        {
          term: 'Counter-Rotating Bi-Directional StackWise Ring',
          detail:
            'StackWise-480 (C9300, two 240 Gbps rings), StackWise-1T (homogeneous C9300X, two 500 Gbps rings), StackWise-320 (C9300L), StackWise-160 (C9200 modular), and StackWise-80 (C9200L) send frames in opposite directions around the closed loop with spatial reuse so each link carries local traffic concurrently.'
        },
        {
          term: 'Single-Break Half-Ring Degradation vs Dual-Break Partition',
          detail:
            'Breaking ONE StackWise cable converts the ring into an open bus operating at half aggregate ring bandwidth (e.g., 480 -> 240 Gbps; 1 Tbps -> 500 Gbps) with zero control-plane split. Breaking TWO cables simultaneously partitions the stack: the segment retaining Active stays Active, a segment containing only the old Standby promotes Standby to Active (creating dual-active split-brain on physical StackWise because no out-of-band DAD exists), and any orphan fragment lacking both Active and Standby reloads automatically (`lost both active and standby`).'
        },
        {
          term: 'Deterministic Priority 15/14 Election & 1:1 Redundancy',
          detail:
            'During simultaneous boot (120-second discovery window), Active election evaluates highest explicit priority (`15` down to `1`, default `1`), then lowest base MAC address; Active waits ~2 minutes before assigning Standby to stabilize SSO sync. Optionally, `switch <n> role active` and `switch <n> role standby` enable 1:1 deterministic role pinning (`show switch stack-mode`), while running stacks remain non-preemptive when new members join.'
        },
        {
          term: 'Switch Number Provisioning & Persistent Stack MAC',
          detail:
            'Pre-provisioning (`switch <num> provision <PID>`) locks member slot numbers (`Gi1/0/x`, `Gi2/0/x`) before hardware arrives. Configuring `stack-mac persistent timer 0` preserves the stack base MAC permanently across Active switchovers so downstream LACP bundles and STP timers never observe a chassis MAC change.'
        },
        {
          term: 'Heterogeneous Stacking & Cable Compatibility Exclusions',
          detail:
            'Modular `C9300` and `C9300X` can mix in one stack using `STACK-T1` cables, automatically downgrading ring speed from 1 Tbps to StackWise-480 (480 Gbps) and matching lower C9300 scale templates. Fixed-uplink `C9300L/C9300LM` (`STACK-T3` / StackWise-320) CANNOT stack with C9300/C9300X, and deep-buffer Universal Buffering (`-UB` / `-UXB`) SKUs must stack homogeneously only with other `-UB` models.'
        }
      ],
      architectureDetails: [
        'Full-Ring Cabling Discipline: Always cable StackWise Port 1 of Switch N to Port 2 of Switch N+1, closing the loop from the bottom switch back to Switch 1 (`STACK-T1-50CM` / `1M` / `3M` up to 3m). Never leave a stack in an open daisy-chain; in a daisy-chain, any single loose cable or power outage immediately partitions the stack instead of degrading gracefully to a half-ring.',
        'Physical Split vs Majority-Quorum Myth: Unlike quorum-clustered systems (such as Juniper VC or SVL with DAD) that fence a minority partition using >50% member math, physical Catalyst 9300 StackWise-480/1T bases survival on Active/Standby role presence. If Switch 1 (Active) and Switch 2 (Standby) split onto opposite sides of two cable cuts, BOTH sides remain Active with identical SVIs and system MACs until one side is powered down—making dual-cable physical separation and cable strain relief mandatory.',
        'Preconditions & Platform Limits: Before uniting switches into a stack, verify identical IOS-XE 17.x Install mode image (`packages.conf`), matching license level (Network Essentials vs Network Advantage), matching SDM template, and zero `-UB` or `C9300L` SKU mixing. C9200CX compact models lack hardware backplane stacking altogether. Never plug two already-booted powered-on stacks together live: a StackWise-480/1T live stack merge triggers an immediate stack-wide reload across all participating switches.',
        'Operational Risk & Deterministic Rollback: Changing switch numbers (`switch <old> renumber <new>`) or enabling `1:1` role pinning writes to ROMMON variables and requires a switch/stack reload to take effect; never renumber live production closets during business hours. To revert `1:1` mode back to standard `N+1` election, execute privileged EXEC `switch clear stack-mode`; before touching stack cables, save `copy running-config flash:pre-stack-change.cfg` and power off only the replacement member prior to recabling.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 Deterministic Priority, 1:1 Pinning & Persistent MAC',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9300X)',
          code: `! === 1. Deterministic Priorities (Execute in Privileged EXEC) ===
switch 1 priority 15
switch 2 priority 14
switch 3 priority 13

! === 2. Optional 1:1 Role Pinning & Persistent Stack MAC ===
configure terminal
 stack-mac persistent timer 0
 switch 1 role active
 switch 2 role standby
!
! === 3. Pre-Provision Future Expansion Slot (Before Hardware Arrives) ===
 switch 4 provision C9300-48UXM
end
write memory`
        },
        {
          title: 'StackWise Ring Health, Bandwidth & Role Diagnostics',
          platform: 'Cisco IOS-XE 17.15',
          code: `show switch
show switch detail
show switch stack-ports summary
show switch stack-bandwidth
show switch stack-mode
show platform software stack-mgr switch active R0 sso-status
show redundancy states`
        }
      ],
      expected:
        'Simulated evidence: `show switch` shows Switch 1 `Active` (Priority 15) and Switch 2 `Standby` (Priority 14) in `Ready` state; `show switch stack-ports summary` confirms `OK` on both `Port1` and `Port2` across every member with `Stack Ring Status: Full` and `480G` (or `1T` on homogeneous C9300X) in `show switch stack-bandwidth`.',
      comparisonTable: {
        title: 'Catalyst 9200 / 9300 Hardware StackWise Platform Matrix (IOS-XE 17.15)',
        headers: ['Platform Family', 'Stacking Architecture & Bandwidth', 'Max Members', 'Cable Kit', 'Mixing Rules'],
        rows: [
          ['Catalyst 9300X (Homogeneous)', 'StackWise-1T (1 Tbps bi-directional)', '8 switches', 'STACK-T1 (50cm/1m/3m)', 'Can mix with modular C9300 (drops to 480G)'],
          ['Catalyst 9300 (Modular)', 'StackWise-480 (480 Gbps bi-directional)', '8 switches', 'STACK-T1 (50cm/1m/3m)', 'No mixing with C9300L or -UB SKUs'],
          ['Catalyst 9300-UB / -UXB', 'StackWise-480 (Deep Buffer)', '8 switches', 'STACK-T1 (50cm/1m/3m)', 'Strictly homogeneous -UB/-UXB stacks only'],
          ['Catalyst 9300L / 9300LM', 'StackWise-320 (320 Gbps optional kit)', '8 switches', 'STACK-T3 / STACK-T3A', 'C9300L/9300LM only; incompatible with C9300/X'],
          ['Catalyst 9200 / 9200L', 'StackWise-160 (9200) / StackWise-80 (9200L)', '8 switches', 'C9200-STACK-KIT', '9200 and 9200L cannot mix; C9200CX has no stack']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Two StackWise-480 switches reboot simultaneously when a technician plugs a stack cable between two live closets',
          causes: [
            'Both switches were already powered on and operating as independent Active switches before cabling, triggering a StackWise live stack merge reload.',
            'Switch member numbers collided (both booted as Switch 1), forcing re-election and renumbering upon merge.'
          ],
          resolution: [
            'Power off the joining switch(es) completely before inserting `STACK-T1` cables when expanding an active production stack.',
            'Set `switch <new> renumber <target>` and `switch <new> priority <1-14>` on the staged switch offline, verify `write memory`, power it down, connect both ring cables cleanly, then power on.'
          ]
        },
        {
          symptom: '`show switch stack-ports summary` displays `Down` or `Half` ring status on Port 2 after rack movement',
          causes: [
            'A `STACK-T1` connector latch was not fully seated or torqued to the rear chassis bracket, leaving one counter-rotating ring broken.',
            'An unpowered or incompatible `-UB` / `C9300L` switch was inserted into the ring path.'
          ],
          resolution: [
            'Inspect `show switch stack-ports summary` and `show switch stack-bandwidth` to pinpoint which exact member port (`Sw#/Port#`) reports `Down` (`Half` ring = 240G instead of 480G).',
            'Do NOT disconnect the surviving working cable while repairing; inspect pins and re-seat only the failed cable until `show switch stack-ports summary` transitions back to `OK` / `Full` ring.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can a single StackWise-480 cable failure drop bandwidth to 240 Gbps with zero outage, whereas two simultaneous cable breaks cause split-brain or member reloads?',
          a: 'A single cable failure opens the counter-rotating loop into a linear chain; traffic still reaches every member at half aggregate bandwidth (240 Gbps on C9300, 500 Gbps on C9300X) while the single Active/Standby control plane remains uninterrupted. Two breaks sever the chain into disconnected partitions: the partition holding Active stays Active, a partition holding only Standby promotes Standby to Active (producing dual-active IP/MAC conflicts), and any third partition lacking both Active and Standby reloads immediately (`lost both active and standby`).',
          difficulty: 'Senior'
        },
        {
          q: 'If Switch 3 in a running Catalyst 9300 stack is configured with `switch 3 priority 15` while Switch 1 (priority 1) is currently Active, does Switch 3 immediately preempt Switch 1?',
          a: 'No. Catalyst 9300 StackWise Active election is strictly non-preemptive once a stack is running. Switch 1 remains Active until it reloads, fails, or an engineer triggers `redundancy force-switchover`. Priority 15 only governs cold simultaneous stack boot elections or who wins after Switch 1 leaves; to lock roles deterministically without election surprises, configure Priority 15/14 (or 1:1 `role active`/`standby`) and validate after a planned reboot.',
          difficulty: 'Senior'
        },
        {
          q: 'What happens operationally when you stack a `C9300X-48HX` with an older `C9300-48P`, and why would procurement reject mixing a `C9300-48UB` or `C9300L-48P` into that same stack?',
          a: 'Modular C9300X and C9300 models interoperate over `STACK-T1` cables, but the stack downgrades from StackWise-1T (1 Tbps) to StackWise-480 (480 Gbps) and caps table scale to the older C9300 UADP 2.0 limits. Conversely, `C9300L` uses incompatible `STACK-T3` StackWise-320 hardware and cannot stack with C9300/C9300X at all, while `-UB` Universal Buffering SKUs enforce homogeneous `-UB`-only stacking due to deep-buffer ASIC incompatibilities.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should every production StackWise access stack enable `stack-mac persistent timer 0` and avoid open daisy-chain cabling?',
          a: 'Without `stack-mac persistent timer 0`, losing the original Active switch causes the stack to adopt the new Active switch’s burn-in MAC after a brief grace timer—triggering upstream LACP flaps, STP TCNs, and ARP cache churn across connected hosts. Closing the physical loop with the bottom-to-top cable prevents any single cable maintenance or power loss on one member from slicing the stack into two conflicting Active fragments.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Deterministic StackWise Role Pinning & Half-Ring Fault Observation',
        objectives: [
          'Configure deterministic `15/14/13` priorities, `stack-mac persistent timer 0`, and `1:1` role pinning.',
          'Observe half-ring degradation vs full-ring restoration and confirm zero MAC flap during `redundancy force-switchover`.'
        ],
        steps: [
          'Verify `show switch` and `show switch stack-ports summary` confirm all cables report `OK` and ring status is `Full`.',
          'Set `switch 1 priority 15`, `switch 2 priority 14`, and `stack-mac persistent timer 0`; capture the stack MAC from `show switch detail`.',
          'Disconnect one `STACK-T1` cable (leaving the second ring path intact) and confirm `show switch stack-bandwidth` drops to half bandwidth while Active/Standby SSO stays `READY`.',
          'Re-seat the cable to restore `Full` ring status before executing `redundancy force-switchover` and verifying the persistent stack MAC remains unchanged.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Series Switches Data Sheet',
          url: 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/nb-06-cat9300-ser-data-sheet-cte-en.html'
        },
        {
          label: 'Cisco Catalyst 9200 Series Switches Data Sheet',
          url: 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9200-series-switches/nb-06-cat9200-ser-data-sheet-cte-en.html'
        },
        {
          label: 'Cisco Catalyst 9300 IOS XE 17.15.x Release Notes',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/release_notes/ol-17-15-9300.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 2. c9k-ha-stackwise-lifecycle-rma
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'campus-switching' },
    { id: 'stackwise-svl-upgrades' },
    {
      id: 'c9k-ha-stackwise-lifecycle-rma',
      title: 'StackWise Member Lifecycle, RMA Replacement & StackPower Mechanics',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Execute zero-surprise Catalyst 9300 RMA member swaps using slot provisioning, auto-upgrade alignment, license/SDM parity, and safe StackPower Share/Redundant pool isolation.',
      tags: ['IOS-XE 17.15', 'Catalyst 9300', 'RMA', 'Auto-Upgrade', 'StackPower', 'PoE', 'V-Mismatch'],
      overview:
        'Hardware replacements in an access closet frequently stall during maintenance windows when an RMA Catalyst 9300 ships with mismatched IOS-XE firmware, wrong Network Essentials vs Network Advantage licensing, missing slot provisioning, or miswired StackPower cables. Mastering the pre-staged RMA workflow alongside StackPower ring limits (4-switch max, Share vs Redundant N+1 mode, and XP/XPS cable isolation rules) ensures dropped members rejoin cleanly without starving PoE endpoints.',
      keyConcepts: [
        {
          term: 'Pre-Staging Slot Provisioning (`switch X provision <PID>`)',
          detail:
            'Keeping `switch 3 provision C9300-48P` in Active running config preserves all `Gi3/0/*` port definitions while member 3 is offline. When a cold replacement switch is pre-numbered offline (`switch 1 renumber 3` + `write memory` or clear-number slot join) with identical PID, Active pushes every interface configuration automatically upon join.'
        },
        {
          term: 'Software Auto-Upgrade (`software auto-upgrade enable`)',
          detail:
            'When the stack runs in Install mode (`packages.conf`) and `software auto-upgrade enable` is configured globally, the Active switch automatically detects `V-Mismatch` on a joining member, copies the running `.pkg` files from Active flash, upgrades the newcomer, and reloads it into the stack.'
        },
        {
          term: 'Version (`V-Mismatch`), License (`Lic-Mismatch`) & SDM Failures',
          detail:
            'Auto-upgrade resolves IOS-XE version mismatches automatically across compatible minor/major Install boundaries, provided the joining switch has sufficient free flash (`~1.5 GB`) and compatible ROMMON. However, `software auto-upgrade` CANNOT fix Smart Licensing level mismatches (`network-essentials` vs `network-advantage`) or mismatched `sdm prefer` templates—those require manual alignment on the replacement before joining.'
        },
        {
          term: 'StackPower Share vs Redundant N+1 Power Pools',
          detail:
            'Catalyst 9300/9300X switches support rear StackPower pooling (`CAB-SPWR-30CM`/`150CM`, max 4 switches per ring). Power-Share (default) aggregates all PSUs into one pool maximizing PoE budget; Redundant (`mode redundant`) reserves the wattage of the single largest PSU as N+1 failover capacity so losing one PSU never drops PoE phones/APs.'
        },
        {
          term: 'StackPower Pool Limits & XP/XPS Cable Isolation',
          detail:
            'An 8-switch C9300 data stack MUST be split into two independent 4-switch StackPower pools (`stack-power stack Pool-A` / `Pool-B`), and `C9300L` supports NO StackPower while `C9300X` does NOT support legacy `XPS-2200` (`XP`) star expanders. Furthermore, `CAB-SPWR` cables are keyed (green-band end strictly to switch; yellow-band end to peer switch or XPS); mixing incompatible power stacks or leaving faulty XP/XPS cables attached requires `stack-power switch <id>` -> `standalone` isolation.'
        }
      ],
      architectureDetails: [
        'RMA Pre-Flight Staging Sequence: Before racking a spare C9300, power it up standalone on a bench console to verify exact PID (`show inventory`), clear old configs (`write erase` + `delete flash:vlan.dat`), set its license boot level (`license boot level network-advantage addon dna-advantage`), verify Install mode (`packages.conf`), set `switch <current> renumber <target_slot>` and priority, run `write memory`, and power it OFF before cabling into the live stack.',
        'Physical StackWise & StackPower Seating: Never break both StackWise cables simultaneously when swapping one member in a 3+ switch ring—power off the failed chassis, disconnect its two StackWise cables while temporarily bridging the gap with a 1m/3m `STACK-T1` cable if needed (for 3+ members, bypass the removed chassis so the remaining members stay in a closed ring), insert the powered-off RMA unit, restore both ring cables to close the loop, and then power on.',
        'Preconditions & Operational Risk Warning: `software auto-upgrade enable` only works when the stack runs in Install mode and flash has >=1.5 GB free; if the spare arrives on an ultra-old ROMMON or Bundle `.bin`, auto-upgrade may hang in `V-Mismatch` or trigger a cascading reboot if you accidentally power on an unconfigured switch holding `switch 1 priority 15`. On StackPower, never loop more than 4 switches in one power ring, never force a `CAB-SPWR` green/yellow connector upside down, and never link a `C9300X` into an `XPS-2200` star pool.',
        'Deterministic Rollback: Keep the failed unit’s backed-up running config (`flash:stack-backup.cfg`) and verify `show switch` shows the target slot in `Provisioned` state before connecting the spare. If the spare enters `Lic-Mismatch` or disrupts StackPower, disconnect power on the new unit immediately, restore the StackWise bypass ring cable so surviving members return to `Full` ring, and isolate its power connectors (`standalone`) while correcting license/image offline.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 Auto-Upgrade, RMA Pre-Staging & StackPower Pools',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9300X)',
          code: `! === 1. On Active Stack: Auto-Upgrade & Slot Provisioning ===
configure terminal
 software auto-upgrade enable
 switch 1 provision C9300-48UXM
 switch 2 provision C9300-48UXM
 switch 3 provision C9300-48UXM
!
! === 2. StackPower Pool-A (Members 1-4 Max) in Redundant N+1 Mode ===
 stack-power stack PowerPool-A
  mode redundant strict
!
! === 3. Isolate a Member or Disable XP/StackPower Link During Maintenance ===
 stack-power switch 3
  standalone
exit
!
! === 4. Offline Bench Prep on RMA Replacement Before Rack Insertion ===
! license boot level network-advantage addon dna-advantage
! switch 1 renumber 3
! switch 3 priority 12
! write memory  (then power off prior to cabling)`
        },
        {
          title: 'RMA Member Join, License Tier & StackPower Budget Verification',
          platform: 'Cisco IOS-XE 17.15',
          code: `show switch
show switch detail
show license summary
show sdm prefer
show install summary
show stack-power detail
show stack-power budgeting
show env power all
show power inline`
        }
      ],
      expected:
        'Simulated evidence: `show switch` lists Member 3 transitioning `V-Mismatch -> Syncing -> Ready` under `software auto-upgrade enable`; `show stack-power detail` shows `PowerPool-A` in `Mode: Redundant` with 4 members max (`Status: Ring`) and zero PoE load-shedding alarms in `show power inline`.',
      comparisonTable: {
        title: 'StackPower Operational Modes & Hardware Isolation Boundaries (C9300)',
        headers: ['Mode / Topology', 'Usable Power Calculation', 'Max Switches', 'Failover Behavior & Caveats'],
        rows: [
          ['Power-Share (`default`)', 'Sum of all active PSUs across ring', '4 switches (ring)', 'No dedicated reserve; sheds lowest-priority PoE if remaining PSUs < demand'],
          ['Redundant (`mode redundant`)', 'Sum of PSUs minus largest single PSU', '4 switches (ring)', 'N+1 PSU loss absorbed seamlessly; reverts to Share mode after failure'],
          ['Dual 4-Switch Rings (8-sw stack)', 'Two isolated 4-switch power pools', '4 + 4 switches', 'Mandatory for 5-to-8-member C9300 stacks without XPS; prevents overload'],
          ['Standalone (`standalone`)', 'Local chassis internal PSUs only', '1 switch', 'Admin-disables rear StackPower ports; isolates XP/faulty cable or mixed SKU'],
          ['XPS-2200 Star (`legacy C9300`)', 'Shared star expander backup', 'Up to 9 (C9300)', 'NOT supported on C9300X or C9300L; retire XP/XPS links on C9300X refresh']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Replacement C9300 stays stuck in `Lic-Mismatch` or joins as Member 5 with unconfigured ports after RMA swap',
          causes: [
            'Replacement switch booted with `network-essentials` while the active stack runs `network-advantage`, which `software auto-upgrade` cannot reconcile.',
            'Replacement switch was powered on without offline `switch 1 renumber 3` while Member 3 was still provisioned or another slot held ID 1.'
          ],
          resolution: [
            'Console into the isolated replacement unit (disconnected from stack), run `license boot level network-advantage addon dna-advantage`, save, and reload standalone to verify `show license summary`.',
            'If it joined under wrong member ID 5, disconnect power, remove `no switch 5 provision` on Active, renumber replacement (`switch 5 renumber 3`), save, power off, reconnect cables, and boot.'
          ]
        },
        {
          symptom: 'StackPower sheds Wi-Fi APs and reports `SPWR-3-POWER_BUDGET_WARNING` on an 8-switch C9300 stack',
          causes: [
            'All 8 switches were cabled into one single StackPower daisy-chain/ring exceeding the 4-switch StackPower ring limit or mixing an incompatible XP/XPS link.',
            'One `CAB-SPWR` cable was seated in reverse orientation or one chassis PSU tripped in `Power-Share` mode without N+1 headroom.'
          ],
          resolution: [
            'Inspect `show stack-power detail` and `show stack-power budgeting` to confirm ring count <=4 switches per `stack-power stack` pool.',
            'Re-cable the 8-switch data stack into two isolated 4-switch StackPower rings (`1–4` in Pool A, `5–8` in Pool B), verify green/yellow cable ends, and enable `mode redundant` where PSU capacity allows.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Which mismatches does `software auto-upgrade enable` fix automatically during a Catalyst 9300 RMA swap, and which mismatches still block the member from joining?',
          a: '`software auto-upgrade enable` resolves IOS-XE software version mismatches (`V-Mismatch`) automatically when the active stack runs Install mode (`packages.conf`) and the joining unit has adequate flash free space (~1.5 GB) and compatible ROMMON. It CANNOT fix Smart License boot-level mismatches (`Lic-Mismatch`: Essentials vs Advantage), mismatched `sdm prefer` templates, or incompatible hardware SKUs (e.g., C9300L or -UB inserted into a standard C9300 stack).',
          difficulty: 'Senior'
        },
        {
          q: 'Why must an 8-switch Catalyst 9300 data stack partition StackPower into two separate 4-switch pools (or isolate XP cables), and how does `Redundant` mode protect PoE?',
          a: 'While StackWise data rings scale to 8 switches, a single StackPower ring supports at most 4 switches due to DC bus current-sharing limits (`C9300X` also drops legacy `XPS-2200` star support). Configuring two separate 4-switch StackPower rings prevents excessive ring faults and isolates power domains. Setting `mode redundant` holds back the wattage of the largest single PSU so losing any PSU transitions smoothly to sharing mode with zero PoE drops.',
          difficulty: 'Principal'
        },
        {
          q: 'What happens if you pre-stage a replacement C9300 with `write memory` while keeping its default `switch 1`, then cable it into an existing stack where Switch 1 is already Active?',
          a: 'The Active switch sees a slot-number collision on Member 1, refuses to overwrite live Switch 1, and assigns the newcomer the lowest unused member ID (e.g., Switch 4 or 5)—leaving the original provisioned `Gi3/0/*` interfaces dormant while the replacement ports appear unconfigured. Always pre-renumber the offline spare (`switch 1 renumber 3`), save, and power down before cabling.',
          difficulty: 'Senior'
        },
        {
          q: 'How do you safely swap a dead Switch 2 out of a live 4-member Catalyst 9300 stack without breaking the ring for Switches 1, 3, and 4?',
          a: 'First confirm Switch 1 is Active and Switch 3 or 4 holds Standby (`show switch`), and verify Switch 2 is powered down. When disconnecting Switch 2’s two `STACK-T1` cables, immediately bridge Switch 1 directly to Switch 3 with a spare cable (keeping the remaining 3 switches in a closed ring, or at minimum preserving one continuous path before cutting the second) before powering up the pre-staged replacement and closing the loop again.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Pre-Staged Catalyst 9300 RMA Join & StackPower Redundant Pool Validation',
        objectives: [
          'Configure `software auto-upgrade enable` and `switch X provision` on a 3-member stack.',
          'Validate StackPower `mode redundant` budget reservation and safe `standalone` member isolation.'
        ],
        steps: [
          'Verify `show install summary` confirms Install mode and `show switch` shows Provisioned slot 3.',
          'Enable `software auto-upgrade enable` and configure `stack-power stack Pool-A` with `mode redundant`.',
          'Bench-prepare a replacement member (`license boot level`, `switch 1 renumber 3`, `write memory`), power off, cable both `STACK-T1` and `CAB-SPWR` links, and power on.',
          'Observe `show switch detail` and `show stack-power budgeting` to verify Member 3 joins `Ready` and reserved PSU capacity matches largest PSU wattage.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Internal Power Supplies & StackPower Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/configuring_internal_power_supplies.html'
        },
        {
          label: 'Cisco Catalyst 9500 Troubleshooting Stacking and High Availability (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/troubleshooting_for_stacking_and_high_availability.html'
        },
        {
          label: 'Cisco Catalyst 9300 Series Switches Data Sheet',
          url: 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/nb-06-cat9300-ser-data-sheet-cte-en.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 3. c9k-ha-svl-c9500-48y4c-blueprint
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'campus-switching' },
    { id: 'stackwise-svl-upgrades' },
    {
      id: 'c9k-ha-svl-c9500-48y4c-blueprint',
      title: 'Expert 2x C9500-48Y4C StackWise Virtual Blueprint',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect a production 2x C9500-48Y4C StackWise Virtual collapsed core with UADP 3.0 core/port diversity, VLAN 4094 IPC protection, dual Fast Hello + ePAgP DAD, and MEC sizing.',
      tags: ['IOS-XE 17.15', 'C9500-48Y4C', 'SVL', 'UADP 3.0', 'QSFP28', 'DAD', 'MEC', 'Blueprint'],
      overview:
        'The Catalyst 9500-48Y4C (48x 25G SFP28 + 4x 100G QSFP28 powered by UADP 3.0) is the workhorse enterprise campus distribution and collapsed core platform. Converting two standalone C9500-48Y4C chassis into a deterministic StackWise Virtual (SVL) pair demands exact hardware awareness: honoring UADP 3.0 ASIC core mappings across hardware revisions, excluding forbidden optics and breakout interfaces, protecting reserved VLAN 4094, pairing dual direct Fast Hello DAD ports with optional downstream ePAgP DAD, and sizing SVL for orphan transit vs local-forwarding MEC traffic.',
      keyConcepts: [
        {
          term: 'C9500-48Y4C UADP 3.0 Port & Hardware Revision Mapping',
          detail:
            'C9500-48Y4C uses a single UADP 3.0 ASIC with two forwarding cores (`Core 0` and `Core 1`). On HW version < 4 (`show module`), QSFP28 ports `Hu1/0/49–50` share `Core 1` with SFP28 ports `1–24`, while `Hu1/0/51–52` share `Core 0` with ports `25–48`—making `Hu1/0/49` + `Hu1/0/51` true dual-core SVL diversity. On HW >= 4, all four 100G ports (`49–52`) map to `Core 0` (downlinks `33–48`), so diversity relies on separate optic cages and dual fiber ducts.'
        },
        {
          term: 'Strict SVL Interface & Optic Exclusions',
          detail:
            'SVL supports up to 8 uniform-speed ports (`10G/25G/40G/100G`) in `stackwise-virtual link 1`. Catalyst 9500 SVL strictly prohibits `1G` interfaces, `4x10G` / `4x25G` breakout ports, mixed-speed ports inside the SVL bundle, and `SFP-10G-T-X` copper transceivers for either SVL or DAD.'
        },
        {
          term: 'VLAN 4094 Global IPC Reservation',
          detail:
            'Non-9500X Catalyst 9500 SVL models (including C9500-48Y4C) reserve global VLAN `4094` internally for inter-chassis IPC control traffic (`stackwise-virtual` domain communication). Configuring `vlan 4094` for user data, native trunking, or VRF transit breaks SVL establishment or corrupts IPC.'
        },
        {
          term: 'Dual Direct Fast Hello DAD + Downstream ePAgP Defense',
          detail:
            'Deploy two dedicated direct `25G` (or `10G`) Fast Hello DAD ports (`stackwise-virtual dual-active-detection`) over physically separate paths—never through intermediate L2 switches and never with BFD. Optionally pair with Enhanced PAgP (`dual-active detection pagp trust`) on a downstream Cisco Catalyst 9300 MEC running `mode desirable non-silent`.'
        },
        {
          term: 'Local Forwarding Preference vs Orphan Transit Sizing',
          detail:
            'With dual-homed LACP MECs to C9300 access stacks, UADP 3.0 forwards ingress packets out local chassis ports whenever available (near-zero steady-state SVL utilization). SVL bandwidth (`2x 100G = 200G`) is consumed by control IPC, BUM flooding, single-homed orphan servers/firewalls, and 100% uplink-loss asymmetric failover—so sizing `2x 100G` (200G) cleanly covers up to `8x 25G` (200G) single-chassis orphan or failover demand.'
        }
      ],
      architectureDetails: [
        'Recommended C9500-48Y4C Port Plan Blueprint: Reserve `Hu1/0/49` & `Hu1/0/51` (plus post-merge `Hu2/0/49` & `Hu2/0/51` — provisioned locally as `1/0/*` before Chassis B renumbers/reloads!) for `2x 100G` SVL (`stackwise-virtual link 1`, leaving `50` and `52` for 100G spine/WAN uplinks or future SVL expansion); reserve `Twe1/0/47–48` & `Twe2/0/47–48` (`1/0/47–48` pre-reload) for 2x direct Fast Hello DAD over separate fiber conduits; distribute access MEC legs symmetrically across `Core 0` and `Core 1` (`Twe1/0/1` + `Twe2/0/1` for Stack 1, etc.).',
        'Pre-Formation Standalone vs Post-Formation Logical Lifecycle: Out of the box, BOTH standalone C9500-48Y4C chassis are Switch `1` with local `1/0/*` ports (`Hu2/0/*` and `switch 2 priority 14` do NOT exist yet!). Run `switch 1 priority 15` (Chassis A) and `switch 1 priority 14` + `switch 1 renumber 2` (Chassis B) in **Privileged EXEC (`#`)** mode—or let automatic switch-number conflict resolution renumber lower-priority Switch 2 on SVL discovery (triggering an extra reload). Configure SVL domain (`1–255`), SVL links, and Fast Hello DAD on each standalone switch using its **local `1/0/*` interfaces** (`stackwise-virtual`, `stackwise-virtual link`, and `stackwise-virtual dual-active-detection` live in the CONFD/ROMMON DB until `write memory` + `reload`), cold-reload Chassis A first (`Active`), then Chassis B (`STANDBY HOT`), and ONLY after merge apply unified `1/0/*` + `2/0/*` MEC/SVI config.',
        'Hardware, ROMMON & Platform Preconditions: Both C9500-48Y4C units MUST run identical hardware PIDs (`UADP 3.0`), `Network Advantage` licensing (SVL CLI is unrecognized under `Network Essentials`), identical `IOS-XE 17.15.x` `INSTALL` mode (`packages.conf`, NO `boot manual`, validated ROMMON `17.12.1r`), identical `system mtu`/SDM template, `stack-mac persistent timer 0` (for ePAgP), and globally unused `VLAN 4094`. Never configure `1G` ports, `4x10G/4x25G` breakouts, `NPE` images, mixed link speeds, or `SFP-10G-T-X` copper for SVL/DAD; remember Fast Hello DAD disappears from `show running-config` after reload (verify via `show stackwise-virtual dual-active-detection`).',
        'Operational Risk & Deterministic Rollback: Removing `stackwise-virtual` later requires a cold chassis reload to revert `2/0/*` port numbering back to standalone `1/0/*`. Always archive standalone baselines (`copy running-config flash:pre-svl-chassis-a.cfg` / `b.cfg`) and test SVL + DAD failover using an isolated test VLAN before migrating production C9300 access stacks. To roll back a degraded third SVL link, `shutdown` that individual port first, confirm `show stackwise-virtual link` keeps two links `Up`, then remove `stackwise-virtual link 1` cleanly.'
      ],
      cliConfigs: [
        {
          title: 'A. Chassis A Before SVL Formation (Standalone Active Candidate)',
          platform: 'Cisco IOS-XE 17.15 (C9500-48Y4C Standalone -> Switch 1)',
          code: `! === BLOCK A: CHASSIS A PRE-FORMATION (STANDALONE MODE) ===
! Pre-checks (EXEC): verify INSTALL mode, Network Advantage, ROMMON >= 17.12.1r, clean VLAN 4094
show version | include Installation mode|System image|ROM
show module
show license summary
show vlan id 4094
copy running-config flash:pre-svl-chassis-a.cfg
!
! Step A1: Set deterministic priority in PRIVILEGED EXEC mode (Chassis A remains ID 1)
switch 1 priority 15
!
! Step A2: Configure SVL domain, local 1/0/* SVL ports, and local 1/0/* Fast Hello DAD
configure terminal
 stack-mac persistent timer 0
 stackwise-virtual
  domain 30
 exit
 interface range HundredGigE1/0/49, HundredGigE1/0/51
  description SVL-LINK-1-CORE1-AND-CORE0-LOCAL
  stackwise-virtual link 1
  no shutdown
 exit
 interface range TwentyFiveGigE1/0/47 - 48
  description DIRECT-FAST-HELLO-DAD-PATHS-LOCAL
  stackwise-virtual dual-active-detection
  no shutdown
 exit
end
! CONFD/ROMMON DB stores SVL/DAD settings until write memory + cold reload:
show stackwise-virtual
write memory`
        },
        {
          title: 'B. Chassis B Before SVL Formation (Standalone Standby Candidate)',
          platform: 'Cisco IOS-XE 17.15 (C9500-48Y4C Standalone -> Future Switch 2)',
          code: `! === BLOCK B: CHASSIS B PRE-FORMATION (STILL STANDALONE SWITCH 1!) ===
! Pre-checks: identical PID C9500-48Y4C, IOS-XE 17.15 INSTALL, Network Advantage, SDM & MTU
show version | include Installation mode|System image|ROM
show sdm prefer
show system mtu
show vlan id 4094
copy running-config flash:pre-svl-chassis-b.cfg
!
! Step B1 (PRIVILEGED EXEC): Set Standby priority 14 & explicitly renumber 1 -> 2 before reload
switch 1 priority 14
switch 1 renumber 2
! (Alternative: omit renumber to let automatic conflict resolution rewrite SWITCH_NUMBER=2
!  upon SVL discovery, which forces one additional automatic reload on Chassis B.)
!
! Step B2: BEFORE reload, Chassis B physical ports STILL exist as 1/0/* (NOT 2/0/*)!
configure terminal
 stack-mac persistent timer 0
 stackwise-virtual
  domain 30
 exit
 interface range HundredGigE1/0/49, HundredGigE1/0/51
  description SVL-LINK-1-TO-CHASSIS-A-PRE-RELOAD
  stackwise-virtual link 1
  no shutdown
 exit
 interface range TwentyFiveGigE1/0/47 - 48
  description DIRECT-FAST-HELLO-DAD-TO-CHASSIS-A-PRE-RELOAD
  stackwise-virtual dual-active-detection
  no shutdown
 exit
end
! Persist CONFD + ROMMON variables (SWITCH_NUMBER=2) before coordinated cold reload:
show stackwise-virtual
write memory`
        },
        {
          title: 'C. Initial SVL Formation Prerequisites & Cold-Reload Sequence',
          platform: 'Cisco IOS-XE 17.15 (C9500-48Y4C Operational Runbook)',
          code: `! === BLOCK C: INITIAL FORMATION & COLD-RELOAD BRING-UP SEQUENCE ===
! 1. Verify Physical Cabling BEFORE reloading into SVL:
!    - Hu1/0/49 <-> Hu1/0/49 (B) and Hu1/0/51 <-> Hu1/0/51 (B): 100G QSFP28 native optics/DAC,
!      separate optical conduits, matching speeds, NO breakout, NO 1G, NO SFP-10G-T-X.
!    - Twe1/0/47 <-> Twe1/0/47 (B) and Twe1/0/48 <-> Twe1/0/48 (B): Direct P2P dark fiber/patch
!      for Fast Hello DAD (NO intermediate L2 switches).
!    - Dual-rate optics auto-negotiate to their highest rate (25G/100G); never mix SVL speeds.
!
! 2. Stepwise Cold Reload (avoids Active election race & orphaned standalone configs):
!    - On Chassis A (Priority 15): run \`reload\` first; wait until IOSd-RP reaches Active prompt.
!    - Confirm SVL & DAD fiber links are patched cleanly between Chassis A and Chassis B.
!    - On Chassis B (Priority 14, SWITCH_NUMBER=2): run \`reload\` second.
!    - Chassis B boots natively as Switch 2, discovers SVL domain 30, renames ports 1/0/* -> 2/0/*,
!      syncs active config over SVL, and stabilizes as STANDBY HOT.
!
! Note: On non-9500X models (C9500-48Y4C), VLAN 4094 is locked globally for SVL IPC post-reload,
! and stackwise-virtual / SVL link commands move from CONFD DB into active IOSd running-config.`
        },
        {
          title: 'D. Post-Formation Active & Standby Verification Commands',
          platform: 'Cisco IOS-XE 17.15 (Merged Logical SVL Pair)',
          code: `! === BLOCK D: POST-FORMATION ACTIVE / STANDBY VERIFICATION ===
show switch
show redundancy states
show module
show stackwise-virtual
show stackwise-virtual switch number 1
show stackwise-virtual switch number 2
show stackwise-virtual link
show stackwise-virtual bandwidth
! Fast Hello DAD lines are hidden from running-config after reload -> verify ONLY here:
show stackwise-virtual dual-active-detection
show vlan id 4094
show interfaces HundredGigE1/0/49 transceiver detail
show etherchannel summary`
        },
        {
          title: 'E. Final Merged Logical Configuration (2/0/* + Downstream MEC & SVI)',
          platform: 'Cisco IOS-XE 17.15 (Unified SVL Control Plane)',
          code: `! === BLOCK E: FINAL LOGICAL CONFIG (RUN ONLY AFTER SVL MERGE WHEN 2/0/* EXISTS!) ===
configure terminal
 ! Downstream C9300 LACP MEC (symmetrical 1/0/* + 2/0/* legs; lacp rate normal for ISSU safety)
 interface Port-channel10
  description MEC-TO-C9300-IDF-01
  switchport mode trunk
  switchport trunk allowed vlan 10,20,110,120
  spanning-tree guard loop
 exit
 interface TwentyFiveGigE1/0/1
  description C9300-IDF-01-CORE1
  switchport mode trunk
  channel-group 10 mode active
  lacp rate normal
 exit
 interface TwentyFiveGigE2/0/1
  description C9300-IDF-01-CORE2
  switchport mode trunk
  channel-group 10 mode active
  lacp rate normal
 exit
 ! Out-of-Band Dedicated Management VRF
 interface GigabitEthernet0/0
  vrf forwarding Mgmt-intf
  ip address 10.254.0.11 255.255.255.0
 !
 ! OPTIONAL: Defense-in-depth ePAgP DAD (on dedicated Cisco PAgP channel, e.g. Po11;
 ! mutually exclusive with LACP on Po10 — Cisco requires shutting Po before trust!)
 ! interface range TwentyFiveGigE1/0/2, TwentyFiveGigE2/0/2
 !  channel-group 11 mode desirable non-silent
 ! interface Port-channel11
 !  shutdown
 ! stackwise-virtual
 !  dual-active detection pagp
 !  dual-active detection pagp trust channel-group 11
 ! interface Port-channel11
 !  no shutdown
 !
 ! Note on custom SVI MACs requiring L3-injected packets: match 4 MSB across SVIs (xxxx.yyyy.*)
end
write memory`
        },
        {
          title: 'F. Maintenance, Recovery Mode & Deterministic Decommission Rollback',
          platform: 'Cisco IOS-XE 17.15 (SVL Recovery & Rollback)',
          code: `! === BLOCK F: MAINTENANCE, SPLIT RECOVERY & ROLLBACK TO STANDALONE ===
! Scenario 1: Chassis isolated in Dual-Active Recovery Mode (%STACKMGR-1-DUAL_ACTIVE_RECOVERY)
! NEVER manually unshut recovery ports! First repair physical SVL cables Hu1/0/49,51<->Hu2/0/49,51.
! Default Recovery Reload automatically reloads isolated chassis as STANDBY HOT.
! If \`dual-active recovery-reload-disable\` was set, manually reload ONLY the recovered peer:
show stackwise-virtual dual-active-detection
! redundancy reload peer
!
! Scenario 2: Safely retire/replace a degraded 3rd SVL link without dropping the 2-node stack
! configure terminal
!  interface HundredGigE1/0/50
!   shutdown
! Confirm \`show stackwise-virtual link\` keeps Hu1/0/49 & Hu1/0/51 Up/Ready, then remove:
!  interface range HundredGigE1/0/50, HundredGigE2/0/50
!   no stackwise-virtual link 1
!
! Scenario 3: Complete SVL Decommission / Rollback back to standalone 1/0/* switches (cold reload!)
! configure terminal
!  interface range TwentyFiveGigE1/0/47 - 48, TwentyFiveGigE2/0/47 - 48
!   no stackwise-virtual dual-active-detection
!  interface range HundredGigE1/0/49, HundredGigE1/0/51, HundredGigE2/0/49, HundredGigE2/0/51
!   no stackwise-virtual link 1
!  no stackwise-virtual
! end
! write memory
! reload`
        }
      ],
      expected:
        'Simulated evidence: Pre-formation `show stackwise-virtual` confirms CONFD settings before `write memory` + staged cold `reload` (Chassis A first, Chassis B second). Post-merge checks confirm `show redundancy states` = `ACTIVE` / `STANDBY HOT`, `show stackwise-virtual link` lists `Hu1/0/49`, `Hu1/0/51`, `Hu2/0/49`, and `Hu2/0/51` `Link Status: Up` / `Protocol Status: Up`, `show stackwise-virtual dual-active-detection` reports both `Twe1/0/47–48` & `Twe2/0/47–48` `Up` (even though DAD lines are hidden in running-config), and `show vlan id 4094` shows no user data conflict.',
      comparisonTable: {
        title: 'C9500-48Y4C SVL Lifecycle & Interface Allocation Compliance Matrix',
        headers: ['Phase / Function', 'Ports / Syntax', 'Optics / Speed / Rule', 'Mandatory Precondition or Constraint'],
        rows: [
          ['Chassis A Pre-Formation', '`switch 1 priority 15` (EXEC) + `Hu1/0/49,51`', 'Local `1/0/*` addressing + `write memory`', 'IOS-XE 17.15 `INSTALL`, `Network Advantage`, ROMMON `17.12.1r`, free `VLAN 4094`'],
          ['Chassis B Pre-Formation', '`switch 1 priority 14` + `switch 1 renumber 2`', 'STILL uses `1/0/*` until cold `reload`!', 'Or omit renumber for auto conflict resolution (`+1` reload) before `2/0/*` appears'],
          ['SVL Bundle (`link 1`)', '`Hu1/0/49,51` <-> `Hu2/0/49,51` (2x–8x 100G)', '100GBASE-SR4/LR4/DAC uniform rate', 'No `1G`, no breakout, no `SFP-10G-T-X`, no mixed speeds; dual cores (`HW < 4`)'],
          ['Fast Hello DAD', '`Twe1/0/47–48` <-> `Twe2/0/47–48` (Direct P2P)', '25G/10G optical direct fiber ONLY', 'Hidden in running-config post-reload; verify via `show stackwise-virtual dual-active-detection`'],
          ['Final Logical MEC & ePAgP', '`Po10` LACP (`1/0/1`+`2/0/1`) or Cisco `Po11` ePAgP', '`lacp rate normal` (LACP) / `desirable non-silent`', 'Configure `2/0/*` ONLY after merge; ePAgP requires `stack-mac persistent timer 0` & port shut/no-shut']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Operator pastes `switch 2 priority 14` or `interface HundredGigE2/0/49` on standalone Chassis B before SVL forms and IOS-XE rejects commands with `% Invalid input detected`',
          causes: [
            'Standalone C9500-48Y4C switches boot as Switch `1` with local `1/0/*` interfaces (`2/0/*` does not exist until after SVL merge or `switch 1 renumber 2` + `reload`).',
            'The engineer executed `switch priority`/`renumber` inside `configure terminal` instead of Privileged EXEC (`#`) mode or omitted `write memory` before `reload` (leaving CONFD/ROMMON DB unsaved).'
          ],
          resolution: [
            'Execute `switch 1 priority 14` and `switch 1 renumber 2` in Privileged EXEC (`#`), configure SVL/DAD on local `Hu1/0/*` and `Twe1/0/*`, verify `show stackwise-virtual`, run `write memory`, and execute the cold `reload`.',
            'Apply unified `2/0/*` and `Po10` MEC configuration ONLY after Chassis A and Chassis B have merged into `ACTIVE` + `STANDBY HOT` (`show switch`).'
          ]
        },
        {
          symptom: 'One C9500-48Y4C fails to bundle SVL links after reload and logs `%STACKMGR-1-INCOMPATIBLE_CONFIG` or drops SVL link',
          causes: [
            'User or trunk config already defined `vlan 4094`, colliding with the non-9500X SVL internal IPC VLAN (or `Network Essentials` license fails to parse SVL commands).',
            'An engineer configured SVL on a `4x25G` breakout QSFP28 port, `1G` SFP, or `SFP-10G-T-X` copper transceiver, or left mismatched IOS-XE versions/SDM templates.'
          ],
          resolution: [
            'Run `show vlan id 4094`, `show license summary`, and `show running-config | include 4094`; confirm `Network Advantage` and migrate any user/native VLAN off `4094` before enabling SVL.',
            'Verify `show interfaces status` and `show inventory` confirm native 100G/25G/10G optical/DAC transceivers without breakout mode (`no hw-module breakout`), save, and reload.'
          ]
        },
        {
          symptom: 'Asymmetric backup traffic from single-homed C9500-48Y4C orphan servers drops during peak replication despite idle MEC links',
          causes: [
            'Orphan servers connected only to Chassis 1 send 100+ Gbps toward Chassis 2 uplinks across an undersized `1x 40G` or `1x 100G` SVL link.',
            'Both SVL links were placed on a single conduit/optic type without checking `show stackwise-virtual bandwidth` queueing.'
          ],
          resolution: [
            'Check `show stackwise-virtual bandwidth` and `show interfaces Hu1/0/49 counters` for SVL tail drops.',
            'Upgrade SVL to >= `2x 100G` (`Hu1/0/49` & `Hu1/0/51`) and re-cable high-throughput servers as dual-homed LACP MECs across Chassis 1 and Chassis 2 so UADP 3.0 local-forwarding eliminates SVL transit.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does copy-pasting a consolidated SVL config containing `switch 2 priority 14` and `Hu2/0/49` fail on two unconfigured C9500-48Y4C switches, and what is the true sequence?',
          a: 'Two standalone C9500-48Y4C switches both boot as Switch `1` with local `1/0/*` interfaces (`2/0/*` does not exist prior to reload/merge), and `switch priority`/`renumber` are Privileged EXEC commands rather than `(config)#` commands. Pre-formation configuration uses `1/0/*` ports on both Chassis A (`switch 1 priority 15`) and Chassis B (`switch 1 priority 14`, `switch 1 renumber 2`), persists SVL/DAD from CONFD into ROMMON variables via `write memory`, cold-reloads Chassis A then Chassis B, and configures unified `2/0/*` MEC ports only after `STANDBY HOT` formation.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does the Catalyst 9500-48Y4C blueprint reserve VLAN 4094 globally and reject `SFP-10G-T-X`, `1G`, and breakout ports for SVL?',
          a: 'On non-9500X Catalyst 9500 models like the C9500-48Y4C, SVL uses VLAN 4094 internally as its dedicated inter-chassis IPC control channel—any user VLAN 4094 configuration causes control-plane collisions. Hardware/IOS-XE SVL also strictly requires `Network Advantage`, native 10G/25G/40G/100G Ethernet ports, and excludes `1G`, breakout channels, `NPE` images, and `SFP-10G-T-X` copper modules due to deterministic latency and PHY signaling limits.',
          difficulty: 'Principal'
        },
        {
          q: 'On a C9500-48Y4C, why do hardware versions < 4 favor pairing `Hu1/0/49` with `Hu1/0/51` for SVL links, and what changes on hardware version >= 4?',
          a: 'Check `show module`: on HW versions < 4, ports `49–50` attach to UADP 3.0 `Core 1` (sharing fate with SFP28 ports `1–24`) while `51–52` attach to `Core 0` (ports `25–48`), so `49 + 51` gives dual-ASIC-core diversity. On HW versions >= 4, all four 100G ports `49–52` map onto `Core 0` (with ports `33–48`), shifting diversity focus to separate QSFP28 cages and dual dark-fiber conduits.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do `stackwise-virtual` and `dual-active-detection` behave differently in `show running-config` before vs after `reload`?',
          a: 'Initially, SVL domain and link commands are stored in the CONFD configuration database and are NOT reflected in active `IOSd running-config` until `write memory` (updating ROMMON variables on non-9500X C9500-48Y4C) and `reload` occur. Afterward, `stackwise-virtual link` appears under interfaces, whereas `stackwise-virtual dual-active-detection` remains hidden in running-config by Cisco design and MUST be verified via `show stackwise-virtual dual-active-detection`.',
          difficulty: 'Principal'
        },
        {
          q: 'If all downstream C9300 access stacks connect via LACP MEC (`mode active`) rather than PAgP (`mode desirable`), how do you protect C9500-48Y4C SVL against single-conduit split-brain?',
          a: 'Because ePAgP DAD works only over Cisco PAgP (`desirable` with `stack-mac persistent timer 0`), LACP-only downstream topologies cannot use ePAgP DAD and BFD is unsupported for Catalyst 9000 SVL DAD. You MUST deploy at least two (up to four) dedicated direct Fast Hello DAD Ethernet ports (`stackwise-virtual dual-active-detection`) routed across physically diverse fiber ducts or patch paths.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Commission a 2x C9500-48Y4C SVL Pair Using Separated Pre-Formation & Post-Merge Steps',
        objectives: [
          'Verify hardware revision, Install mode, Network Advantage, ROMMON baseline, and clean VLAN 4094 prior to formation.',
          'Execute standalone pre-formation config on `1/0/*`, coordinated cold reload, post-merge verification, and logical `2/0/*` MEC commissioning.'
        ],
        steps: [
          'Confirm both standalone C9500-48Y4C switches run identical IOS-XE 17.15 Install mode, Network Advantage licensing, matching SDM/MTU, ROMMON `17.12.1r`, zero VLAN 4094 definitions, and save `flash:pre-svl-chassis-a/b.cfg`.',
          'In standalone Privileged EXEC, run `switch 1 priority 15` on Chassis A and `switch 1 priority 14` + `switch 1 renumber 2` on Chassis B; configure `stackwise-virtual domain 30`, SVL `Hu1/0/49,51`, and DAD `Twe1/0/47–48` locally on EACH switch using `1/0/*`, verify CONFD (`show stackwise-virtual`), and `write memory`.',
          'Reload Chassis A first (Active), then verify fiber patching and reload Chassis B second (`STANDBY HOT`); verify `show switch`, `show stackwise-virtual link` (`1/0/*` & `2/0/*`), and `show stackwise-virtual dual-active-detection`.',
          'Apply merged `Port-channel10` LACP MEC (`Twe1/0/1` + `Twe2/0/1`), test losing one SVL link (`shutdown` `Hu1/0/49`: zero SSO switchover) followed by losing all SVL links (verify Recovery Mode triggers cleanly on Switch 1 via Fast Hello DAD).'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 Configuring StackWise Virtual (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_cisco_stackwise_virtual.html'
        },
        {
          label: 'Cisco Catalyst 9500 Series Switches Data Sheet',
          url: 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9500-series-switches/nb-06-cat9500-ser-data-sheet-cte-en.html'
        },
        {
          label: 'Cisco 100GBASE QSFP28 Transceiver Modules Data Sheet',
          url: 'https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/datasheet-c78-736282.html'
        },
        {
          label: 'Cisco Campus LAN and Wireless LAN Design Guide',
          url: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html'
        }
      ]
    },
    3.5
  );

  // ---------------------------------------------------------------------------
  // 4. c9k-ha-campus-decision-matrix
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'campus-switching' },
    { id: 'stackwise-svl-upgrades' },
    {
      id: 'c9k-ha-campus-decision-matrix',
      title: 'Campus HA 7-Way Architecture Decision Matrix & 10-Case SVL Failure Behavior',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Select objectively across 7 campus/DC HA architectures (StackWise, SVL, vPC, VSX, MLAG, Juniper VC, Routed ECMP) and predict every one of the 10 Catalyst SVL failure and recovery transitions.',
      tags: ['IOS-XE 17.15', 'SVL', 'vPC', 'VSX', 'MLAG', 'Virtual Chassis', 'Routed ECMP', 'Decision Matrix'],
      overview:
        'Principal architects routinely defend switching HA selections across Cisco, Arista, Aruba, and Juniper estates while auditing exact split-brain failure semantics. Comparing Physical StackWise, Catalyst SVL, Nexus vPC, Aruba VSX, Arista MLAG, Juniper Virtual Chassis, and Routed L3 ECMP side-by-side clarifies control-plane blast radius, ISSU/upgrade behavior, and multi-chassis lag mechanics—while walking through all 10 explicit Catalyst SVL failure transitions eliminates guesswork during fiber cuts or supervisor reloads.',
      keyConcepts: [
        {
          term: 'Shared Control Plane vs Dual-Control-Plane MLAG vs Routed ECMP',
          detail:
            'StackWise, Catalyst SVL, and Juniper VC merge two or more switches into a single shared control plane (simple management, shared OS bug/reboot blast radius). Nexus vPC, Aruba VSX, and Arista MLAG keep two completely independent control planes synced over an L2 peer-link/ISL for MECs only. Routed L3 ECMP eliminates L2 multi-chassis state altogether.'
        },
        {
          term: '10-Case SVL Failure Matrix — Cases 1 to 5 (Link & Power Events)',
          detail:
            'Case 1 (Single SVL member down in >=2 bundle): zero Standby promotion, SSO intact, traffic re-hashes. Case 2 (All SVL down + DAD Up): Standby promotes Active; old Active enters Recovery Mode and err-disables non-SVL/non-DAD ports. Case 3 (All SVL down + DAD Down): silent Split-Brain (both Active, duplicate SVIs/MACs). Case 4 (DAD down only, SVL Up): alarm only, forwarding remains uninterrupted. Case 5 (Active power loss): Standby promotes Active via SSO within sub-second.'
        },
        {
          term: '10-Case SVL Failure Matrix — Cases 6 to 10 (Reload & Recovery Transitions)',
          detail:
            'Case 6 (Standby power loss): Active stays Active (`STANDALONE` SSO), surviving MEC legs continue forwarding. Case 7 (Active SUP/chassis reload): SSO promotes Standby Hot; NSF/GR preserves forwarding during BGP/OSPF restart. Case 8 (Default Recovery Reload Enabled when SVL heals): Recovery-Mode chassis auto-reloads cleanly upon SVL restoration. Case 9 (`dual-active recovery-reload-disable` when SVL heals): chassis stays isolated in Recovery Mode until manual `reload`. Case 10 (Rejoined peer sync): booted peer joins SVL, completes SSO bulk sync (`STANDBY HOT`), then restores MEC links cleanly.'
        },
        {
          term: 'Multi-Vendor Split-Brain & Config Sync Semantics',
          detail:
            'Catalyst SVL relies on Fast Hello / ePAgP DAD to fence the old Active (`Recovery Mode`). Nexus vPC keeps Primary forwarding and suspends Secondary vPC legs if Peer-Link drops while Peer-Keepalive stays up; Aruba VSX disables Secondary MC-LAGs and routes via ISL/keepalive; Arista MLAG uses `dual-primary detection` `errdisable all-interfaces`; Juniper VC splits into master/linecard and uses `split-detection` (disabled only via dangerous `no-split-detection`).'
        },
        {
          term: 'Upgrade Hitless Reality Across the 7 Architectures',
          detail:
            'Independent control-plane pairs (vPC, VSX, MLAG) upgrade one chassis at a time independently (zero shared OS bug fate). Catalyst SVL supports ISSU (`install activate issu`), reducing control switchover to <200ms SSO while still sharing one logical image domain. Physical StackWise relies on xFSU (C9300) or cold reload (C9200); Routed L3 ECMP upgrades node-by-node behind graceful IGP/BGP cost-out (`max-metric` / graceful shutdown) with zero L2 coupling.'
        }
      ],
      architectureDetails: [
        'Explicit 10-Case Catalyst SVL Failure Behavior (Cases 1–5): (1) Single SVL member link down -> bundle degrades gracefully, zero failover; (2) All SVL links down with DAD Up -> Standby promotes Active, old Active enters `%STACKMGR-1-DUAL_ACTIVE_RECOVERY` and isolates all non-SVL/non-DAD ports; (3) All SVL links down with DAD Down -> undetected Dual-Active split-brain with duplicate SVI/MACs across campus; (4) DAD link down while SVL Up -> syslog alert only, forwarding unaffected; (5) Active chassis power loss -> Standby promotes via SSO instantaneously while MEC stays up on surviving chassis.',
        'Explicit 10-Case Catalyst SVL Failure Behavior (Cases 6–10): (6) Standby chassis power loss -> Active remains Active without hit; (7) Active supervisor/chassis reload -> Standby Hot takes Active via SSO/NSF; (8) SVL heals under default Recovery Reload Enabled -> Recovery-Mode chassis automatically reloads to rejoin cleanly; (9) SVL heals under `dual-active recovery-reload-disable` -> isolated chassis stays in Recovery Mode until operator verifies root cause and manually runs `reload` ONLY on isolated peer; (10) Rejoined peer sync -> booted peer syncs bulk SSO tables (`STANDBY HOT`) before bringing MEC ports up.',
        'Preconditions & Platform Selection Rules: Choose Routed L3 ECMP when access stacks hold Network Advantage licenses and zero VLAN stretch is needed; choose Catalyst SVL (C9500/C9600) for traditional L2 campus cores needing MEC without EVPN complexity; choose Nexus vPC / Arista MLAG / Aruba VSX in data centers or multi-vendor cores where independent control planes and independent OS upgrades outweigh single-CLI convenience; restrict Physical StackWise / Juniper VC strictly to IDF access closets.',
        'Operational Risk & Deterministic Rollback: In SVL, configuring `dual-active recovery-reload-disable` prevents automatic recovery loops on flapping SVL optics, but increases MTTR if operators forget to manually reload the isolated peer after fiber repair—and manually running `no shutdown` on Recovery-Mode ports is strictly forbidden (causes immediate split-brain!). Before modifying SVL recovery policy, save `copy running-config flash:pre-ha-policy.cfg`; if `recovery-reload-disable` delays restoration unexpectedly, verify physical SVL `Up/Up` first and execute `redundancy reload peer` from the surviving Active switch.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst SVL Recovery Reload Governance vs Routed L3 ECMP Decoupling',
          platform: 'Cisco IOS-XE 17.15',
          code: `! === Option A: Catalyst SVL Recovery Policy (Default Auto-Reload vs Manual Gate) ===
stackwise-virtual
 domain 30
 ! Default (implicit): Recovery Reload Enabled (auto-reloads Recovery chassis when SVL heals)
 ! Optional when flapping optics risk boot loops:
 ! dual-active recovery-reload-disable
!
! === Option B: Independent Routed L3 ECMP Alternative (Zero Shared Control Plane) ===
interface HundredGigE1/0/49
 description L3-ECMP-TO-DIST2-P2P
 no switchport
 ip address 10.255.100.0 255.255.255.254
 ip ospf network point-to-point
 ip ospf 10 area 0
 bfd interval 50 min_rx 50 multiplier 3`
        },
        {
          title: '10-Case SVL Diagnostic & Split-Brain Recovery Verification Runbook',
          platform: 'Cisco IOS-XE 17.15',
          code: `show switch
show redundancy states
show stackwise-virtual
show stackwise-virtual link
show stackwise-virtual dual-active-detection
show interfaces status err-disabled
show platform software stack-mgr switch active R0 sso-status
show logging | include DUAL_ACTIVE|STACKMGR|SSO|REDUNDANCY`
        }
      ],
      expected:
        'Simulated evidence: `show stackwise-virtual` reports `Dual-Active Recovery Mode: No` and `Recovery Reload: Enabled` (or `Disabled` when explicitly configured); `show redundancy states` confirms `ACTIVE` / `STANDBY HOT` with `SSO` operational, and `show interfaces status err-disabled` reports zero `dual-active-recovery` ports after peer rejoin sync.',
      comparisonTable: {
        title: '7-Way Campus & Distribution High Availability Architecture Decision Matrix',
        headers: ['Architecture', 'Control Plane', 'Interconnect & Max Nodes', 'Split-Brain Guard', 'Upgrade Isolation', 'Primary Enterprise Fit'],
        rows: [
          ['Physical StackWise (C9300/X)', 'Single shared (SSO)', 'Rear StackWise cables (max 8)', 'Role-based (Active/Standby; no DAD)', 'xFSU (C9300) / Cold (C9200)', 'IDF Access Closets'],
          ['Catalyst SVL (C9500/9600)', 'Single shared (SSO)', '10G–400G Ethernet SVL (2)', 'Direct Fast Hello + ePAgP DAD', 'ISSU (<200ms SSO, shared OS)', 'Campus Distribution / Collapsed Core'],
          ['Nexus vPC (NX-OS 9000)', '2 independent planes', 'Ethernet Peer-Link + Keepalive (2)', 'Peer-Keepalive suspends secondary vPC', 'Independent node-by-node ISSU', 'Data Center Leaf Pair / Core'],
          ['Aruba VSX (AOS-CX)', '2 independent planes', 'ISL + UDP/7678 Keepalive (2)', 'Keepalive + VSX split recovery', 'VSX Live Upgrade (node-by-node)', 'Campus Core & DC Aggregation'],
          ['Arista MLAG (EOS)', '2 independent planes', 'L2 Peer-Link + Heartbeat (2)', 'Dual-primary errdisable action', 'SSU / Independent Reload', 'DC Leaf Pair & Campus Core'],
          ['Juniper Virtual Chassis (EX)', 'Single shared (GRES/NSR)', 'VCP backplane/QSFP (max 10)', 'Split-detection (>50% / RE rule)', 'NSSU / Staged Reboot', 'Access Closet & Small Agg'],
          ['Routed L3 ECMP Access', 'N independent planes', 'Standard /31 L3 uplinks (any)', 'Zero L2 split-brain risk', 'Hitless per-node OSPF/BGP drain', 'Modern Zero-STP Campus / Underlay']
        ]
      },
      troubleshooting: [
        {
          symptom: 'SVL peer remains permanently isolated in Recovery Mode even 15 minutes after spliced SVL dark fiber restores link light',
          causes: [
            '`dual-active recovery-reload-disable` was configured inside `stackwise-virtual`, disabling automatic reload upon SVL restoration.',
            'An engineer tried running `no shutdown` on Recovery-disabled interfaces instead of reloading the Recovery-Mode chassis.'
          ],
          resolution: [
            'Run `show stackwise-virtual` via out-of-band console on both chassis to confirm SVL physical links are `Up/Up` and check `Recovery Reload: Disabled`.',
            'Never force ports `no shutdown`; run `reload` ONLY on the Recovery-Mode chassis (or `redundancy reload peer` from the surviving Active switch) so it performs clean SSO bulk sync as `STANDBY HOT`.'
          ]
        },
        {
          symptom: 'Both Catalyst SVL chassis lose forwarding simultaneously during an IOS-XE control-plane crash or misconfigured ACL push',
          causes: [
            'SVL combines both switches into a single shared control plane and shared configuration state (`SSO`), propagating software bugs or bad global policies identically across both chassis.',
            'Both SVL links and Fast Hello DAD links traversed the exact same physical fiber duct, failing together.'
          ],
          resolution: [
            'Restore configuration or reboot cleanly to recover the SVL pair first (`configure replace` if config error).',
            'For maximum control-plane fault isolation in critical cores, evaluate migrating from SVL to independent Routed L3 ECMP pairs or BGP EVPN VXLAN leafs so a software crash or bad change affects only one node.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How do Catalyst SVL, Nexus vPC, Arista MLAG, and Aruba VSX differ fundamentally in control-plane blast radius during an OS upgrade or daemon crash?',
          a: 'Catalyst SVL merges two chassis into a single shared control plane (one IOS-XE state, one BGP/OSPF router ID, one config), meaning software bugs or invalid global routing edits impact the logical pair simultaneously. Nexus vPC, Arista MLAG, and Aruba VSX maintain two independent control planes that synchronize only L2 MAC/LACP state across an ISL/peer-link, allowing true node-by-node independent upgrades and isolating control-plane faults to a single chassis.',
          difficulty: 'Principal'
        },
        {
          q: 'In the 10-case SVL failure matrix, compare losing ONE SVL link vs losing ALL SVL links while DAD is Up vs losing ALL SVL links while DAD is Down.',
          a: 'Losing one link in a multi-member SVL bundle keeps SSO and forwarding healthy over surviving members without Standby promotion. Losing all SVL links with DAD Up triggers Standby promotion to Active while the old Active detects the peer via DAD and enters Recovery Mode (isolating its client/uplink ports). Losing all SVL links with DAD Down causes undetected split-brain where both chassis remain Active with identical SVIs and MACs.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the operational trade-off between leaving SVL Recovery Reload at its default (`Enabled`) versus configuring `dual-active recovery-reload-disable`?',
          a: 'With default Recovery Reload Enabled, the isolated chassis automatically reloads the instant physical SVL links recover, restoring `STANDBY HOT` without manual intervention—risking repeated reloads if an SVL optic is flapping. Setting `dual-active recovery-reload-disable` pauses recovery until an operator verifies the repaired fiber is clean and manually triggers `reload` ONLY on the Recovery-Mode chassis.',
          difficulty: 'Senior'
        },
        {
          q: 'When designing a 50-closet enterprise campus, why might an architect put StackWise-480 in the IDFs yet still choose Routed L3 ECMP instead of SVL in the distribution layer?',
          a: 'StackWise-480 simplifies IDF access closets into single managed switches, while terminating VLANs at each access stack (or running EVPN/SD-Access over L3 ECMP) keeps STP confined inside each closet and removes SVL shared control-plane fate from the core. Distribution switches become independent OSPF/BGP ECMP peers that drain cleanly with zero L2 MEC state.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate 10-Case SVL Failure Matrix & Architecture Decision Tradeoffs',
        objectives: [
          'Verify Cases 1, 2, 4, 8, 9, and 10 directly against an SVL testbed.',
          'Document architecture selection justification comparing SVL vs Routed L3 ECMP vs MLAG/VSX.'
        ],
        steps: [
          'Shut down 1 of 2 SVL links (`Hu1/0/49`) and confirm Case 1: `show redundancy states` stays `ACTIVE`/`STANDBY HOT` with zero reload.',
          'Shut down all SVL links while Fast Hello DAD remains `Up` and confirm Case 2: old Active logs `%STACKMGR-1-DUAL_ACTIVE_RECOVERY`.',
          'Re-enable SVL links with default Recovery Reload (`Case 8`), then repeat with `dual-active recovery-reload-disable` (`Case 9`) and execute manual `redundancy reload peer` (`Case 10`).',
          'Record measured failover times and draft a 1-page HA selection scorecard for a multi-building campus.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 Configuring StackWise Virtual (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_cisco_stackwise_virtual.html'
        },
        {
          label: 'Cisco Catalyst 9600 High Availability Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9600/software/release/17-15/configuration_guide/ha/b_1715_ha_9600_cg.html'
        },
        {
          label: 'Cisco Catalyst 9400 High Availability Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9400/software/release/17-15/configuration_guide/ha/b_1715_ha_9400_cg.html'
        },
        {
          label: 'Cisco Campus LAN and Wireless LAN Design Guide',
          url: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html'
        }
      ]
    },
    3.5
  );

  // ===========================================================================
  // PART 2: STP/RSTP/MSTP, LACP & CAMPUS HA MASTERY (6 TOPICS IN stp-etherchannel-mastery)
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 5. c9k-l2-stp-pvst-rstp-timers
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'campus-switching' },
    STP_SUBCAT,
    {
      id: 'c9k-l2-stp-pvst-rstp-timers',
      title: 'Enterprise STP, Rapid-PVST+ & RSTP Convergence Internals',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Master 802.1w Proposal/Agreement rapid synchronization, distinguish edge/root/loop guards from dangerous interface-level `bpdufilter`, and eliminate TCN-induced campus unicast flooding.',
      tags: ['IOS-XE 17.15', 'Rapid-PVST+', 'RSTP', '802.1w', 'BPDU Guard', 'Root Guard', 'TCN', 'Catalyst 9300'],
      overview:
        'Most campus Layer 2 outages trace back not to hardware failure, but to misunderstood Spanning Tree timers, half-duplex links reverting RSTP to 30-second 802.1D delays, missing `portfast edge` triggers causing TCN CAM table flushes across buildings, or misapplied `bpdufilter` creating silent bridging loops. Understanding RSTP port roles, Proposal/Agreement handshakes, and guard interactions keeps Layer 2 domains deterministic even when rogue switches appear.',
      keyConcepts: [
        {
          term: '802.1D (Blocking/Listening/Learning) vs 802.1w (Discarding/Learning/Forwarding)',
          detail:
            'Legacy 802.1D waits `MaxAge (20s)` + `Listening (15s)` + `Learning (15s)` = up to 50 seconds on indirect failures. RSTP (802.1w) / Rapid-PVST+ collapses Blocking/Disabled/Listening into `Discarding`, treats 3 missed hellos (`6s`) as neighbor expiry, and converges in milliseconds via active synchronization.'
        },
        {
          term: 'Proposal/Agreement Handshake & Shared Half-Duplex Fallback',
          detail:
            'RSTP fast convergence requires `link-type point-to-point` (automatic on full-duplex links). An upstream Designated switch sends a Proposal BPDU; the downstream switch blocks (`sync`) all non-edge Designated ports, accepts the new Root Port, returns an Agreement BPDU, and transitions instantly. If a link runs half-duplex (`Shared`), Proposal/Agreement is disabled and convergence reverts to 2x Forward Delay (`30s`).'
        },
        {
          term: 'Root, Designated, Alternate, Backup & Edge Port Roles',
          detail:
            'Root Port is the best path to Root; Designated Port forwards toward downstream segments; Alternate Port holds a valid backup path to Root via a DIFFERENT neighbor (instant RSTP replacement); Backup Port holds a redundant link to the SAME shared hub segment (receives own switch’s BPDUs); Edge (`portfast edge`) connects endpoints and never triggers TCNs.'
        },
        {
          term: 'BPDU Guard vs Global BPDU Filter vs Interface BPDU Filter Danger',
          detail:
            'Global `spanning-tree portfast edge bpduguard default` err-disables any edge port receiving a BPDU (strict loop defense). Global `bpdufilter default` suppresses outbound BPDUs on edge ports *until* a BPDU arrives, then safely strips PortFast and rejoins STP. Interface-level `spanning-tree bpdufilter enable` blindly drops ALL inbound and outbound BPDUs—effectively disabling STP and causing instant loops if a switch connects.'
        },
        {
          term: 'TCN CAM Aging Drop (`300s -> 15s`) & RSTP TC Flushing',
          detail:
            'In 802.1D, every non-edge access port bounce sends a TCN to the Root Bridge, which sets the TC flag for `MaxAge + ForwardDelay (35s)`—forcing every switch in the VLAN to shrink MAC aging from 300s to 15s and trigger campus-wide unknown unicast floods. RSTP fixes this by generating TCs ONLY when non-edge ports move *to Forwarding* (never link down) and immediately flushing MACs off non-edge ports except the TC-receiving port.'
        }
      ],
      architectureDetails: [
        'Deterministic Root & Secondary Placement: Never leave default priority `32768` across distribution switches. Configure primary core/distribution with `spanning-tree vlan 1-4094 priority 4096` and secondary with `8192` (aligned with active HSRP/VRRP gateways), and set `spanning-tree mode rapid-pvst` globally alongside `spanning-tree extend system-id`.',
        'Guard Mutual Exclusivity & Placement: Enable `spanning-tree portfast edge default` and `spanning-tree portfast edge bpduguard default` globally on access closets; place `spanning-tree guard root` ONLY on distribution downlinks facing access/contractor switches (blocks superior BPDUs into `root-inconsistent` without shutting down valid trunks); place `spanning-tree guard loop` on alternate/root trunk uplinks. Root Guard and Loop Guard cannot coexist on the same interface.',
        'Preconditions & Platform Limits: Catalyst 9300/9500 Rapid-PVST+ scales cleanly up to ~128–256 active VLAN instances before control-plane CPU overhead climbs (use MSTP above ~256 VLANs). Never enable `spanning-tree portfast edge` on switch-to-switch trunks or hypervisor virtual switches running STP, and never configure interface-level `spanning-tree bpdufilter enable` on user access jacks.',
        'Operational Risk & Deterministic Rollback: Switching `spanning-tree mode` from `pvst` to `rapid-pvst` or applying `guard root` on an improperly placed uplink can briefly reconverge or block production VLANs in `root-inconsistent` state. Stage backups (`copy running-config flash:pre-stp.cfg`), validate link duplex (`P2p` in `show spanning-tree`) before cutover, and revert immediately via `no spanning-tree guard root` or `configure replace flash:pre-stp.cfg force` if unexpected blocking occurs.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300/9500 Rapid-PVST+ Hardening & Guard Placement',
          platform: 'Cisco IOS-XE 17.15',
          code: `! === 1. Distribution Root & Rapid-PVST+ Baseline ===
spanning-tree mode rapid-pvst
spanning-tree extend system-id
spanning-tree pathcost method long
spanning-tree vlan 1-4094 priority 4096
!
! === 2. Distribution Downlinks Facing Access / Contractors ===
interface range Port-channel11 - 12
 description DOWNLINKS-TO-ACCESS-IDFS
 switchport mode trunk
 spanning-tree guard root
!
! === 3. Access Switch Global Edge & Loop Protections ===
spanning-tree portfast edge default
spanning-tree portfast edge bpduguard default
spanning-tree loopguard default
errdisable recovery cause bpduguard
errdisable recovery interval 300
!
! === 4. Explicit Trunk Uplink on Access (Disables Edge PortFast) ===
interface Port-channel1
 description UPLINK-TO-DIST
 switchport mode trunk
 spanning-tree link-type point-to-point`
        },
        {
          title: 'STP Roles, TCN Storm Audit & Guard State Diagnostics',
          platform: 'Cisco IOS-XE 17.15',
          code: `show spanning-tree summary
show spanning-tree vlan 120
show spanning-tree detail | include IEEE|changes|from|occurred
show spanning-tree inconsistentports
show spanning-tree interface GigabitEthernet1/0/10 detail
show interfaces status err-disabled`
        }
      ],
      expected:
        'Simulated evidence: `show spanning-tree vlan 120` reports `Spanning tree enabled protocol rstp`, `P2p` link types on all inter-switch trunks, `P2p Edge` on user access ports, zero `root-inconsistent` or `loop-inconsistent` ports, and stable `Topology change count` in `show spanning-tree detail`.',
      comparisonTable: {
        title: 'STP Modes & Layer 2 Port Protection Matrix (IOS-XE 17.15)',
        headers: ['Feature / Mode', 'Trigger Condition', 'Action on Violation', 'Safe Interface Placement'],
        rows: [
          ['Rapid-PVST+ (802.1w)', 'P2P full-duplex link state', 'Sub-second Proposal/Agreement sync', 'Global across campus <= 128 VLANs'],
          ['`portfast edge bpduguard`', 'Any BPDU arrives on Edge port', 'Transitions port immediately to `err-disabled`', 'Global default + user access ports'],
          ['`bpdufilter default` (Global)', 'Any BPDU arrives on Edge port', 'Strips PortFast, processes BPDU via normal STP', 'Optional global edge quiet mode'],
          ['`bpdufilter enable` (Interface)', 'N/A — drops all Rx/Tx BPDUs', 'Silently ignores BPDUs (creates L2 loops!)', 'Avoid; extreme vendor demarcation only'],
          ['`guard root`', 'Superior BPDU arrives on port', 'Moves VLAN/port to `root-inconsistent` (BLK)', 'Distribution downlinks & third-party handoffs'],
          ['`guard loop`', 'BPDUs cease on Root/Alternate port', 'Moves port to `loop-inconsistent` (BLK)', 'Non-designated P2P inter-switch trunks']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Rapid-PVST+ failover between two switches stalls for 30 seconds despite `spanning-tree mode rapid-pvst`',
          causes: [
            'One trunk interface negotiated half-duplex (or runs across a non-P2P media converter), forcing RSTP link type to `Shr` (Shared) and disabling Proposal/Agreement.',
            'An edge device port lacked `portfast edge`, delaying edge transition by two Forward Delays.'
          ],
          resolution: [
            'Inspect `show spanning-tree vlan <id>` Type column; look for `Shr` instead of `P2p` or missing `Edge` flag on host ports.',
            'Fix duplex mismatch (`speed/duplex` auto) or apply `spanning-tree link-type point-to-point` on true P2P switch trunks and `spanning-tree portfast edge` on server/PC ports.'
          ]
        },
        {
          symptom: 'A contractor mini-switch looped two wall jacks in a conference room with zero `bpduguard` err-disable triggers',
          causes: [
            'An earlier troubleshooting change left interface-level `spanning-tree bpdufilter enable` configured on those access ports, suppressing inbound BPDUs.',
            'Alternatively, the rogue switch does not forward BPDUs (unmanaged consumer hub/switch looping transparently).'
          ],
          resolution: [
            'Remove `no spanning-tree bpdufilter enable` immediately (`show running-config | inc bpdufilter`) and rely on global `spanning-tree portfast edge bpduguard default`.',
            'Pair BPDU Guard with ingress `storm-control broadcast level 2.00` + `storm-control action shutdown` so even BPDU-filtering unmanaged switches are quarantined immediately.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does RSTP fail to execute sub-second Proposal/Agreement convergence if a trunk link negotiates half-duplex (`Shr`)?',
          a: 'Proposal/Agreement synchronization assumes only two switches share the wire so downstream blocking (`sync`) guarantees no hidden third bridge can loop during immediate transition. Half-duplex forces RSTP into `Shared` (`Shr`) mode where multiple stations might exist, disabling Proposal/Agreement and reverting to legacy 30-second Listening/Learning timers.',
          difficulty: 'Senior'
        },
        {
          q: 'Explain the behavioral difference between global `spanning-tree portfast bpdufilter default` and interface-level `spanning-tree bpdufilter enable`.',
          a: 'Global `bpdufilter default` suppresses outbound BPDUs on PortFast edge ports initially, but the moment an inbound BPDU arrives, IOS-XE strips PortFast and transitions the port back to normal STP participation safely. Interface-level `spanning-tree bpdufilter enable` silently discards ALL inbound and outbound BPDUs unconditionally—turning off STP protection completely and inviting severe bridging loops.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does a flapping non-PortFast user port cause bursty unicast packet loss across unrelated switches in the same campus VLAN?',
          a: 'In legacy 802.1D (and Rapid-PVST+ if `portfast edge` is omitted on a host port), every link-up/down transition triggers a Topology Change Notification (TCN). In 802.1D, the Root Bridge broadcasts TC flags that slash CAM aging from 300 seconds to 15 seconds (`Forward Delay`), flushing valid MAC entries globally and turning normal unicast traffic into unknown-unicast flooding.',
          difficulty: 'Senior'
        },
        {
          q: 'How do Alternate and Backup port roles differ in RSTP (802.1w), and why is a Backup port almost never seen in modern switched campuses?',
          a: 'An Alternate port receives a superior/backup BPDU to the Root Bridge from a *different* neighboring switch and serves as an instant backup to the Root Port. A Backup port receives a BPDU transmitted by the *same* switch on a shared collision domain (like two switch ports plugged into one unmanaged hub)—rare in modern full-duplex point-to-point campuses.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Measure RSTP Proposal/Agreement vs Shared Fallback & TCN Flooding',
        objectives: [
          'Observe `P2p` sub-second convergence vs `Shr` 30-second fallback in Rapid-PVST+.',
          'Compare global `bpduguard` behavior against `guard root` and verify `TCN` counters.'
        ],
        steps: [
          'Configure Rapid-PVST+ (`priority 4096/8192`) across a 3-switch triangle (`SW1-Core`, `SW2-Dist`, `SW3-Access`) and confirm `P2p` links.',
          'Disconnect `SW1-SW3` and measure sub-second transition of `SW3` Alternate port; repeat after forcing `spanning-tree link-type shared` on one trunk to observe the 30s stall.',
          'Remove `portfast edge` on a simulated flapping workstation port and observe `show spanning-tree detail` TC counter spikes across `SW1` and `SW2`; restore `portfast edge bpduguard default`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Configuring Spanning Tree Protocol (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_spanning_tree_protocol.html'
        },
        {
          label: 'Cisco Catalyst 9300 Configuring Optional Spanning-Tree Features (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_optional_spanning_tree_features.html'
        },
        {
          label: 'Cisco Catalyst 9300 Layer 2 Troubleshooting Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/troubleshooting_for_layer_2.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 6. c9k-l2-mstp-regions-boundaries
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'campus-switching' },
    STP_SUBCAT,
    {
      id: 'c9k-l2-mstp-regions-boundaries',
      title: 'MSTP (802.1s) Multi-Vendor Regions & CST Boundary Failures',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Design multi-vendor IEEE 802.1s MSTP regions with exact Name/Revision/MD5 digest alignment, distinguish CIST Root vs Regional Root, and resolve PVST+ simulation (`PVST_Inc`) boundary blocks.',
      tags: ['IOS-XE 17.15', 'MSTP', '802.1s', 'IST', 'CIST', 'PVST Simulation', 'MD5 Digest', 'Multi-Vendor'],
      overview:
        'When campuses scale past 250 VLANs or interconnect Cisco Catalyst, Aruba AOS-CX, Arista EOS, and Juniper EX switches over Layer 2 trunks, Rapid-PVST+ breaks on CPU load and vendor incompatibility. IEEE 802.1s Multiple Spanning Tree Protocol (MSTP) solves both by decoupling VLAN count from spanning-tree instances—yet any single-VLAN digest mismatch splits a region silently, and connecting Rapid-PVST+ closets to an MSTP core introduces strict PVST+ Simulation boundary rules that block entire trunks if root priorities invert.',
      keyConcepts: [
        {
          term: '3 Mandatory MST Region Match Criteria (Name, Revision, MD5 Digest)',
          detail:
            'Two switches belong to the same MST region ONLY if all three attributes match bit-for-bit: (1) Configuration `name` (case-sensitive, up to 32 bytes), (2) `revision` number (`0–65535` — note: revision never auto-propagates mappings like VTP!), and (3) an HMAC-MD5 digest computed over the entire 4096-VLAN-to-instance table. Adding or moving even ONE VLAN on one switch changes its digest and ejects it into an isolated region.'
        },
        {
          term: 'IST (Instance 0) vs Internal MST Instances (`MSTI 1..N`)',
          detail:
            'Every unmapped VLAN defaults to Instance 0, the Internal Spanning Tree (IST). MSTI `1` and `2` exist ONLY inside their local MST region and are never sent across region boundaries; instead, the entire MST region summarizes itself to outside switches as one single logical bridge participating in the Common and Internal Spanning Tree (CIST) via Instance 0.'
        },
        {
          term: 'CIST Root vs CIST Regional Root',
          detail:
            'The `CIST Root` is the single switch with the lowest Bridge ID across the entire Layer 2 campus (including outside CST/PVST+ switches). Each MST region also elects a `CIST Regional Root`—the boundary switch inside that region with the lowest *external* path cost to the CIST Root (tie-broken by lowest internal BID). External path cost changes ONLY at region boundaries, while internal path cost increments inside the region.'
        },
        {
          term: 'PVST+ Simulation Boundary Rules (`PVST_Inc` / `%SPANTREE-2-PVSTSIM_FAIL`)',
          detail:
            'When an MST region connects to a Cisco Rapid-PVST+ switch, MST runs PVST Simulation on boundary ports (`Bound(PVST)`), replicating IST BPDUs onto every VLAN. Cisco enforces two strict rules: (1) If the CIST Root sits INSIDE the MST region, the MST CIST Root MUST be superior on VLAN 1 AND on EVERY VLAN 2–4094 (no PVST+ switch may claim lower priority on any VLAN); (2) If the CIST Root sits OUTSIDE in the PVST+ domain, PVST+ VLAN 1 MUST be the global CIST Root AND VLANs 2+ in the PVST+ domain must hold strictly better (lower) priority than VLAN 1 (`PVST_Inc` triggers whenever VLAN 2+ contradicts VLAN 1 root ownership).'
        },
        {
          term: 'Deterministic Rapid-PVST+ to MSTP Migration Strategy',
          detail:
            'Never flip a live distribution core directly to MSTP before pre-staging `spanning-tree mst configuration` (Name, Revision, VLAN ranges for MSTI 1/2) on EVERY switch first—configuring the MST map does NOT activate MST until `spanning-tree mode mst` is committed. Migrate from Core outward (or edge inward with aligned CIST priorities) so PVST Simulation boundaries remain deterministic throughout every maintenance wave.'
        }
      ],
      architectureDetails: [
        'Recommended Enterprise Instance Split: Map VLANs consistently across every MST switch even on switches not yet hosting every VLAN (e.g., `instance 1 vlan 10-999` with Primary Core priority `4096`, `instance 2 vlan 1000-4094` with Secondary Core priority `4096`, while reserving Instance 0 for IST/VLAN 1 and unmapped control VLANs). Placing `CIST Root` (`mst 0 priority 4096`) safely inside the core ensures non-MST edge switches never accidentally win CIST Root.',
        'Inter-Vendor Boundary Hygiene: When peering Catalyst MSTP with Aruba AOS-CX, Arista EOS, or Juniper EX running MSTP, enforce identical `spanning-tree pathcost method long` across ALL vendors (`32-bit` 802.1t costs) so `10G` (`2000`), `25G` (`800`), and `100G` (`200`) calculate identically on both sides. If peering a Juniper EX running default RSTP (single CST instance) to a Catalyst core, convert Juniper to MSTP or prune non-native VLANs / put Catalyst Core into MSTP with clean single-root CIST priority `0`/`4096` to avoid per-VLAN PVST+ vs CST mismatches.',
        'Preconditions & Platform Limits: Catalyst 9300/9500 supports up to 65 MST instances (`0–64`), though 2–4 instances (`0`, `1`, `2`) cover 99% of enterprise load-sharing needs. Remember that pre-configuring `spanning-tree mst configuration` is hitless while still in `rapid-pvst` mode, whereas changing `spanning-tree mode mst` triggers a brief Layer 2 reconvergence (1–3s) across active trunks. Never leave a PVST+ edge switch with lower VLAN priority (e.g., `vlan 50 priority 0`) than the MST core CIST Root (`priority 4096`), or boundary ports will immediately lock into `PVST_Inc` blocking!',
        'Operational Risk & Deterministic Rollback: Adding a single new tenant VLAN to an MST instance requires updating `spanning-tree mst configuration` on *every* switch in the region during the same orchestrated automation push—until then, do NOT create/allow that VLAN on inter-region trunks or split the mapping inconsistently. Keep a pre-migration snapshot (`copy running-config flash:pre-mst.cfg`); if PVST Simulation blocks production trunks during migration, revert the boundary switch (`spanning-tree mode rapid-pvst`) or adjust the conflicting VLAN priority to restore forwarding immediately.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9500 Core & 9300 Access Standardized MSTP Region Config',
          platform: 'Cisco IOS-XE 17.15',
          code: `! === Step 1: Identical MST Region Config on EVERY Switch in Region ===
spanning-tree mst configuration
 name CAMPUS-CORE-R1
 revision 10
 instance 1 vlan 10-999
 instance 2 vlan 1000-4094
!
! === Step 2: Uniform 32-bit Long Path Cost & Core Root Placement ===
spanning-tree pathcost method long
spanning-tree mode mst
!
! On Primary Core (SW-CORE-1): Root for IST (0) & Instance 1; Secondary for Instance 2
spanning-tree mst 0,1 priority 4096
spanning-tree mst 2 priority 8192
!
! On Secondary Core (SW-CORE-2): Root for Instance 2; Secondary for IST (0) & Instance 1
! spanning-tree mst 2 priority 4096
! spanning-tree mst 0,1 priority 8192`
        },
        {
          title: 'MST Digest Validation, CIST Regional Root & PVST Simulation Diagnostics',
          platform: 'Cisco IOS-XE 17.15',
          code: `show spanning-tree mst configuration
show spanning-tree mst configuration digest
show spanning-tree mst 0
show spanning-tree mst 1
show spanning-tree mst interface Port-channel10
show spanning-tree inconsistentports
show logging | include PVSTSIM_FAIL|SPANTREE`
        }
      ],
      expected:
        'Simulated evidence: `show spanning-tree mst configuration digest` outputs an identical 32-hex-character MD5 digest across all regional switches; `show spanning-tree mst 0` identifies `SW-CORE-1` as both CIST Root and Regional Root, and `show spanning-tree mst interface Port-channel10` shows `Bound(RSTP)` or `Bound(PVST)` in `FWD` state with zero `*PVST_Inc` flags.',
      comparisonTable: {
        title: 'MSTP Region & Boundary Interaction Matrix',
        headers: ['Scenario', 'Name / Rev / Digest Match?', 'Resulting STP Topology', 'Operational Symptom / Risk'],
        rows: [
          ['Intra-Region Neighbors', 'Exact match on all 3', 'Full MSTI 0, 1, 2 instances active', 'Optimal per-instance load sharing'],
          ['1-VLAN Mapping Drift on 1 Switch', 'Name/Rev match, MD5 differs', 'Ejected into separate MST region', 'Boundary ports drop MSTI visibility; IST-only blocking'],
          ['MST Core (`prio 4096`) -> Rapid-PVST+ Edge (`prio 32768`)', 'Boundary (`Bound(PVST)`)', 'Valid PVST Simulation', 'MST CIST Root governs all VLANs cleanly'],
          ['MST Core (`prio 4096`) -> Rapid-PVST+ Edge (`VLAN 50 prio 0`)', 'Boundary conflict', '`%SPANTREE-2-PVSTSIM_FAIL`', 'Boundary port locks into `BKN* (*PVST_Inc)` blocking'],
          ['Cisco MSTP <-> Arista/Aruba/Juniper MSTP', 'Exact match + `long` pathcost', 'Seamless multi-vendor region', 'Unified 802.1s/802.1t multi-vendor convergence']
        ]
      },
      troubleshooting: [
        {
          symptom: 'MSTP boundary trunk facing a Rapid-PVST+ switch enters `BKN* (*PVST_Inc)` and drops all VLAN traffic',
          causes: [
            'The downstream Rapid-PVST+ switch advertises a superior priority (e.g., `priority 0` or `4096` with lower MAC) on VLAN 50 while the MST core owns VLAN 1 / IST Root.',
            'Alternatively, MST CIST Root priority was left at default `32768` and lost VLAN 1 vs VLAN >1 root consistency at the boundary.'
          ],
          resolution: [
            'Run `show spanning-tree mst interface <port>` and `show logging | inc PVSTSIM` to confirm `Bound(PVST)` and `*PVST_Inc`.',
            'Ensure the MST core (`instance 0`) holds a strictly superior priority (`0` or `4096`) compared to ALL VLANs on the downstream Rapid-PVST+ switch (raise the downstream Rapid-PVST+ priorities to `16384` or `32768`), clearing `*PVST_Inc` automatically.'
          ]
        },
        {
          symptom: 'Traffic for VLAN 300 takes a suboptimal path across an MST core even though `show spanning-tree mst configuration` shows matching Name and Revision 10',
          causes: [
            'One distribution switch mapped `vlan 300` to Instance 2 while the peer mapped `vlan 300` to Instance 1 (or omitted it in Instance 0), altering its MD5 digest.',
            'The switch fell out into its own MST region, forcing all inter-region paths to collapse onto Instance 0 (IST) alone.'
          ],
          resolution: [
            'Run `show spanning-tree mst configuration digest` on every switch in the building and compare the 16-byte MD5 hex string.',
            'Correct the VLAN-to-instance table inside `spanning-tree mst configuration` on the drifted switch so all digests match identically, restoring unified MSTI forwarding.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can two MSTP switches share the exact same `name` and `revision 10`, yet silently fall into separate MST regions and collapse onto IST?',
          a: 'MSTP membership checks the HMAC-MD5 digest of the full 4096-VLAN-to-instance mapping table alongside Name and Revision (revision numbers do NOT propagate mappings or break ties). If even ONE VLAN maps to a different instance on one switch, its MD5 digest changes and neighbors treat that switch as an external MST region boundary governed solely by Instance 0 (CIST).',
          difficulty: 'Principal'
        },
        {
          q: 'Distinguish the `CIST Root` from the `CIST Regional Root` inside an enterprise running two separate MST regions plus an external RSTP switch.',
          a: 'The `CIST Root` is the single global switch with the lowest Bridge ID across all connected regions and external CST/RSTP domains. Each MST region independently elects a `CIST Regional Root`, which is the boundary switch inside that region having the lowest external path cost toward the global CIST Root (tie-broken by lowest internal BID).',
          difficulty: 'Principal'
        },
        {
          q: 'What triggers `%SPANTREE-2-PVSTSIM_FAIL` (`*PVST_Inc`) on a Catalyst 9500 MSTP boundary facing a Rapid-PVST+ closet, and why must you never disable simulation checking globally?',
          a: 'PVST Simulation checks that all per-VLAN Rapid-PVST+ BPDUs agree on root ownership relative to VLAN 1 / IST. When the MST region holds the CIST Root on VLAN 1, receiving a superior BPDU on any other VLAN (e.g., VLAN 50 priority 0) from the PVST+ switch violates simulation consistency and blocks the port (`*PVST_Inc`) to prevent an undetected per-VLAN loop. Fix the priority hierarchy rather than disabling simulation safety.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you migrate a live 20-switch campus from Rapid-PVST+ to MSTP without causing an extended loop or digest split mid-change?',
          a: 'Pre-stage identical `spanning-tree mst configuration` (`name`, `revision`, and identical `instance` VLAN maps) and `spanning-tree pathcost method long` across ALL 20 switches while they remain in `rapid-pvst` mode (completely non-disruptive). Then configure `instance 0` root priority (`4096`) on the core, switch the core to `spanning-tree mode mst` first (so Rapid-PVST+ closets speak cleanly via PVST Simulation), and convert access closets sequentially.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Debug an MSTP MD5 Digest Split & PVST+ Simulation Boundary Block',
        objectives: [
          'Verify identical MD5 digests across an MST region and intentionally induce/resolve a 1-VLAN digest split.',
          'Validate Rapid-PVST+ to MSTP boundary interaction and resolve `*PVST_Inc` without dropping STP safety.'
        ],
        steps: [
          'Configure identical `name`, `revision 10`, and `instance 1`/`2` VLAN ranges across Core-1, Core-2, and Dist-1; verify identical hex strings in `show spanning-tree mst configuration digest`.',
          'Move one VLAN (`vlan 220`) from `instance 1` to `instance 2` on Dist-1 only; observe `show spanning-tree mst interface` reclassify the Core uplinks as `Bound(MST)` inter-region boundaries.',
          'Restore Dist-1’s digest, connect Acc-1 running `rapid-pvst` with `spanning-tree vlan 50 priority 0`, observe `%SPANTREE-2-PVSTSIM_FAIL` (`*PVST_Inc`), and remediate by raising Acc-1’s VLAN 50 priority to `32768`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Configuring Multiple Spanning Tree Protocol (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_multiple_spanning_tree_protocol.html'
        },
        {
          label: 'Cisco Catalyst 9300 Configuring Spanning Tree Protocol (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_spanning_tree_protocol.html'
        },
        {
          label: 'Cisco Catalyst 9300 Layer 2 Troubleshooting Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/troubleshooting_for_layer_2.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 7. c9k-l2-lacp-state-machine
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'campus-switching' },
    STP_SUBCAT,
    {
      id: 'c9k-l2-lacp-state-machine',
      title: 'LACP (802.3ad / 802.1AX) State Machine, Partner System ID & Timers',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Master 802.1AX LACP negotiation (`active/passive`, System ID, Operational Key, Port State `0x3D/0x3F`), prevent split-brain dual Partner IDs on MECs, and size `lacp rate fast` vs slow timers safely around ISSU/xFSU.',
      tags: ['IOS-XE 17.15', 'LACP', '802.1AX', '802.3ad', 'MEC', 'Timers', 'Max-Bundle', 'Min-Links'],
      overview:
        'LACP (IEEE 802.3ad / 802.1AX) turns blind physical Ethernet trunks into cryptographically consistent, self-validating bundles—yet engineers still lose half of server and access uplinks when static `mode on` masks mispatched cables, when MLAG/SVL peers advertise mismatching Partner System IDs, or when overly aggressive `lacp rate fast` (`1s/3s`) timers drop Port-Channels during ISSU/xFSU control-plane switchovers. Reading `show lacp internal` and `show lacp neighbor` flags fluently turns LACP debugging into a 30-second exercise.',
      keyConcepts: [
        {
          term: 'Active / Passive Negotiation vs Static `mode on` Hazards',
          detail:
            'In LACP, `mode active` initiates LACPDUs unconditionally while `mode passive` responds only upon receiving valid LACPDUs (`active+active` or `active+passive` bundles; `passive+passive` never bundles). Static `channel-group X mode on` sends zero control frames—so cabling Member 2 to the wrong switch silently creates loops or 50% blackholes without suspending the port.'
        },
        {
          term: 'Actor vs Partner System ID, Operational Key & Hex Port State',
          detail:
            'Each port advertises Actor System ID (`2-byte System Priority + 6-byte System MAC`), Operational Key (derived locally from channel-group/speed/duplex capability), and Port ID (`2-byte Port Priority + 2-byte Port Number`). In `show lacp neighbor`, flags `SA` = Slow Active (`30s/90s`), `FA` = Fast Active (`1s/3s`), and Port State `0x3D` (`0x3F` for Fast) confirms Synchronization, Collecting, and Distributing (`CD` / bundled `P`).'
        },
        {
          term: 'SVL/MEC Unified Partner System ID vs Split-Brain Dual IDs',
          detail:
            'When a C9300 access stack connects two links to Chassis 1 and two to Chassis 2 of a C9500 SVL core, both SVL chassis MUST advertise the exact same logical LACP Partner System ID. If SVL fails to unify (or a third-party MLAG loses peer-sync / mispatches one leg to a standalone switch), the C9300 observes two distinct Partner Dev IDs and moves the minority leg into `(I)` Independent or `(s)` Suspended.'
        },
        {
          term: '`lacp rate fast` (`1s/3s`) vs Slow (`30s/90s`) CPU Risks During ISSU/xFSU',
          detail:
            '`lacp rate fast` asks the partner to send LACPDUs every `1s` (expiring in `3s` after 3 misses), accelerating blackhole detection on optical/silent-port faults versus `30s`/`90s` default. However, during Catalyst 9300 xFSU control-plane reloads or high-CPU ISSU transitions exceeding ~2.5–3 seconds on busy stacks, `lacp rate fast` risks false 3-second LACP timeouts—making `lacp rate normal` (`30s/90s`) + hardware link-down / UDLD safer where xFSU/ISSU is planned unless the peer lacks fast physical loss detection.'
        },
        {
          term: 'IOS-XE `port-channel min-links` & `lacp max-bundle` + Hot-Standby',
          detail:
            'On Catalyst 9000 IOS-XE, `port-channel min-links <1-8>` (distinct from NX-OS `lacp min-links`) takes down the logical `Port-channel` cleanly if active bundled ports fall below the threshold—triggering immediate IGP/BGP/STP rerouting instead of saturating a degraded single link. `lacp max-bundle <1-8>` caps active members (`P`) while placing surplus links into Hot-Standby (`H`) selected by the System-ID-master switch’s `(lacp port-priority, port-number)`.'
        }
      ],
      architectureDetails: [
        'Deterministic LACP Master & Standby Link Design: Standardize `lacp system-priority 100` (lower wins over default `32768`) on distribution/core switches so the core deterministically controls `lacp max-bundle` active-vs-hot-standby port selection facing servers and access closets. Always pair `mode active` on BOTH ends so mispatches fail safe into Suspended `(s)` / Individual `(I)` rather than looping.',
        'Decoding `show etherchannel summary` & `show lacp neighbor` Flags: Healthy bundled ports show `(P)` under `show etherchannel summary` and `bndl` (`0x3D` or `0x3F`) in LACP tables. Seeing `(I)` Stand-alone means the remote side is static `mode on` or unconfigured (`lacp` not received); seeing `(s)` Suspended means Partner System ID / Operational Key mismatched (`wrong switch`) or exceeded `lacp max-bundle`; seeing `(H)` Hot-standby means the link is healthy reserve awaiting an active member failure.',
        'Preconditions & Platform Limits: Catalyst 9300/9500 supports up to 8 active bundled LACP members (`max-bundle 8`) and up to 16 total configured member interfaces per Port-Channel (`8` active + `8` hot-standby). Remember `lacp rate fast` is configured per physical member interface (`interface Twe1/0/1`), while `port-channel min-links` and `lacp max-bundle` live under `interface Port-channelX`; verify `max-bundle >= min-links`. Do NOT enable `lacp rate fast` globally across 100+ xFSU-upgraded closets without verifying xFSU control-plane pause timings in Release Notes.',
        'Operational Risk & Deterministic Rollback: Changing `channel-group` mode from `on` to `active` or adding `port-channel min-links` on a live single-homed uplink drops the bundle briefly until both sides agree on LACP PDUs. Schedule changes per redundant uplinks, verify `show etherchannel summary` keeps at least one alternate path forwarding, and revert instantly via `channel-group X mode active` -> `no port-channel min-links` or `configure replace` if a peer server driver lacks LACP support.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9500/9300 LACP Min-Links, Max-Bundle & Timer Policy',
          platform: 'Cisco IOS-XE 17.15',
          code: `! === 1. Deterministic LACP Master System Priority (Core / Distribution) ===
lacp system-priority 100
!
! === 2. Logical Port-Channel Guardrails (IOS-XE Syntax) ===
interface Port-channel10
 description LACP-UPLINK-TO-CORE-SVL
 switchport mode trunk
 switchport trunk allowed vlan 10,20,110,120
 port-channel min-links 2
 lacp max-bundle 2
!
! === 3. Active Members + Optional Hot-Standby Reserve Member ===
interface range TwentyFiveGigE1/1/1 - 2
 description PRIMARY-ACTIVE-LACP-LEGS
 channel-group 10 mode active
 lacp port-priority 100
 ! Use default slow (30s/90s) for C9300 xFSU stability, or enable fast where needed:
 ! lacp rate fast
!
interface TwentyFiveGigE2/1/1
 description STANDBY-RESERVE-LEG
 channel-group 10 mode active
 lacp port-priority 200`
        },
        {
          title: 'LACP State Machine, Partner System ID & Operational Key Audit',
          platform: 'Cisco IOS-XE 17.15',
          code: `show etherchannel summary
show etherchannel 10 detail
show lacp sys-id
show lacp internal
show lacp neighbor
show lacp counters
show logging | include EC-5-BUNDLE|EC-5-UNBUNDLE|LACP`
        }
      ],
      expected:
        'Simulated evidence: `show lacp neighbor` reports identical Partner `Dev ID` (e.g., `100, 0200.0000.0010`), identical `Oper Key` (`0xA`), `SA` (or `FA`) flags, and `Port State` `0x3D` (`0x3F` fast) on bundled members `Twe1/1/1–2` (`P`), while `Twe2/1/1` sits cleanly in Hot-standby (`H`).',
      comparisonTable: {
        title: 'EtherChannel Modes, LACP Timers & Member States (IOS-XE 17.15)',
        headers: ['Attribute / Flag', 'Behavior & Protocol Timing', 'Operational Risk / Use Case'],
        rows: [
          ['`mode active` + `mode active`', 'Both ends transmit LACPDUs actively', 'Gold standard; prevents silent mispatch loops'],
          ['`mode passive` + `mode active`', 'Passive waits for Active LACPDU before replying', 'Valid only if peer is strictly Active (`passive+passive` fails)'],
          ['`mode on` (Static)', 'Zero LACPDUs; forces ports UP blindly', 'Anti-pattern; mispatching 1 cable loops or blackholes silently'],
          ['`lacp rate normal` (Default `SA`)', '1 LACPDU every 30s; 90s expiry timeout', 'Low CPU; survives xFSU/ISSU switchover pauses safely'],
          ['`lacp rate fast` (`FA`)', '1 LACPDU every 1s; 3s expiry timeout', 'Fast soft-hang detection; risks false flap during xFSU'],
          ['Flags `(P)` / `(H)` / `(s)` / `(I)`', 'Bundled / Hot-Standby / Suspended / Stand-alone', '`(I)` = no peer LACP; `(s)` = Partner ID or key conflict']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Two legs of a dual-homed server or C9300 LACP bundle drop into `(s)` Suspended on one chassis with differing Partner Dev IDs',
          causes: [
            'One upstream switch lost SVL/MLAG peer synchronization or was patched to a standalone third switch, advertising two separate LACP System IDs.',
            'LACP Operational Key mismatched between members (e.g., speed `10G` vs `25G` or half-duplex on one leg).'
          ],
          resolution: [
            'Run `show lacp neighbor` on the downstream switch and compare the `Priority` + `Dev ID` (Partner System ID) and `Oper Key` columns across all member ports.',
            'Restore upstream SVL/MLAG cluster sync or re-patch the misrouted cable onto the paired logical peer so all bundle members observe the same Partner System ID.'
          ]
        },
        {
          symptom: 'Entire LACP Port-Channel flaps down for 3–5 seconds during a Catalyst 9300 xFSU software upgrade despite dual uplinks',
          causes: [
            'Member ports were configured with `lacp rate fast` (`3s` timeout) while the xFSU control-plane reload paused LACPDU generation slightly past 3 seconds.',
            'Upstream peer purged the bundle after 3 missed 1s hellos before xFSU control plane resumed.'
          ],
          resolution: [
            'Check `show lacp counters` and `show lacp neighbor` for `FA` (`Fast Active`) timeouts correlating with the reload timestamp.',
            'Either align LACP to default slow timers (`no lacp rate fast`) prior to xFSU windows—relying on physical carrier drop + UDLD for fiber loss—or run `show xfsu eligibility` to verify release-specific LACP fast-timer caveats.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How do you read `show lacp neighbor` when one member shows `SA` with `Port State 0x3D` while another shows `SP` with `Port State 0x05`?',
          a: '`SA` means the partner requests Slow LACPDUs (`30s`) in Active mode, and `0x3D` (`0011 1101` binary) confirms Activity, Aggregatable, Synchronization, Collecting, and Distributing are all active (healthy bundle). `0x05` (`0000 0101` binary) indicates Activity + Aggregatable only—Synchronization, Collecting, and Distributing bits are `0`, proving the partner refused to bundle that port (typically due to Partner System ID, Operational Key, or max-bundle limits).',
          difficulty: 'Principal'
        },
        {
          q: 'Why can enabling `lacp rate fast` (`1s/3s`) cause an unintended outage during Catalyst 9300 xFSU or busy SVL ISSU upgrades?',
          a: 'During xFSU, data-plane forwarding stays up while the IOS-XE control plane reloads rapidly; if control-plane LACPDU transmission pauses close to or beyond 3 seconds, an upstream neighbor expecting 1-second fast hellos times out the bundle and pulls down the Port-Channel. Slow timers (`30s/90s`) bridge xFSU cleanly while physical loss/UDLD still triggers sub-second fiber failover.',
          difficulty: 'Principal'
        },
        {
          q: 'What happens if a switch configured with `mode active` receives zero LACPDUs on a member port, and why does `(I)` Stand-alone behave differently from `(s)` Suspended?',
          a: 'If the partner runs static `mode on` (or sits unplugged/wrong VLAN), the port receives zero LACPDUs and enters `(I)` Stand-alone—meaning IOS-XE treats it as an unbundled individual port that CAN still pass traffic (risking STP loops if misconfigured!). Conversely, `(s)` Suspended stops forwarding entirely when LACP detects conflicting Partner System IDs, mismatched speed/key, or excess links beyond `lacp max-bundle`.',
          difficulty: 'Senior'
        },
        {
          q: 'What is the exact syntax difference on Catalyst 9000 IOS-XE versus Nexus NX-OS for requiring at least 2 active links before bringing up `Port-channel 10`?',
          a: 'On Catalyst 9000 IOS-XE, configure `port-channel min-links 2` under `interface Port-channel10` (whereas Nexus NX-OS uses `lacp min-links 2`). Pair it with `lacp max-bundle` (`>= min-links`) so that if active members fall below 2, the entire logical Port-Channel goes down cleanly and forces immediate L2/L3 rerouting.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: LACP State Machine Inspection, System ID Mastery & Min-Links Failover',
        objectives: [
          'Verify `0x3D` vs `0x3F` LACP Port State bitmasks across slow and fast timers.',
          'Validate `lacp system-priority`, `lacp max-bundle 2`, `lacp port-priority`, and `port-channel min-links 2`.'
        ],
        steps: [
          'Configure a 3-link LACP bundle (`mode active`) between Core-1 (`lacp system-priority 100`) and Access-1 (`32768`) with `lacp max-bundle 2` and `port-channel min-links 2`.',
          'Set `lacp port-priority 50` on two links on Core-1 and verify `show etherchannel summary` marks those two `(P)` and the third `(H)` Hot-standby.',
          'Shut down two active links simultaneously so only 1 link remains eligible; verify `Port-channel10` drops to `down` because `min-links 2` is violated, preventing single-link congestion.',
          'Toggle `lacp rate fast` on one test pair and observe `show lacp neighbor` transition from `SA` (`0x3D`) to `FA` (`0x3F`).'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Configuring EtherChannels (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_etherchannels.html'
        },
        {
          label: 'Cisco Catalyst 9300 Layer 2 Troubleshooting Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/troubleshooting_for_layer_2.html'
        },
        {
          label: 'Cisco Catalyst 9300 Extended Fast Software Upgrade (xFSU) Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9300_cg/extended-fast-software-upgrade-xfsu.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 8. c9k-l2-etherchannel-load-balance
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'campus-switching' },
    STP_SUBCAT,
    {
      id: 'c9k-l2-etherchannel-load-balance',
      title: 'EtherChannel Hash Polarization, Single-Flow Caps & Asymmetric Bundle Faults',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Eliminate cascaded EtherChannel hash polarization on Catalyst 9000 using `src-dst-mixed-ip-port`, size bundles for single-flow caps and power-of-2 symmetry, and detect partial-member VLAN/MTU/one-way faults.',
      tags: ['IOS-XE 17.15', 'EtherChannel', 'Load Balancing', 'Hash Polarization', 'RBH', 'Catalyst 9500', 'Catalyst 9300'],
      overview:
        'A 4x 25G Port-Channel carries 100 Gbps of aggregate capacity on paper—yet production teams routinely witness 100% tail-drops on a single member link while the other three links loaf below 5%. Hash polarization across multi-tier distribution/core hops, naive `src-dst-ip` or `src-mac` defaults, odd link counts (3/5/6/7 members skewing 8-bucket RBH tables), single elephant TCP/backup flows capped at 25G, and asymmetric VLAN/MTU drift across individual members explain nearly every "ghost bundle congestion" outage.',
      keyConcepts: [
        {
          term: 'Flow Hashing & Single-Flow Speed Ceiling',
          detail:
            'EtherChannel never sprays packets of one TCP/UDP flow across multiple links (to avoid out-of-order TCP reordering). Every flow hashes to ONE Result Bundle Hash (RBH) bucket (`0–7`), capping any single backup or database transfer at the speed of ONE physical link (e.g., 25G inside a 4x 25G 100G bundle).'
        },
        {
          term: '`src-dst-ip` vs `src-dst-mixed-ip-port` Entropy',
          detail:
            'Default `src-mac` or `src-dst-ip` hashes fail completely when traffic transits a single firewall/NAT VIP (`10.1.0.1` -> `10.20.0.50`) or single router gateway MAC: every session produces the exact same hash and pins onto 1 link. Switching to `port-channel load-balance src-dst-mixed-ip-port` mixes L2 MAC + L3 IP + L4 TCP/UDP port numbers so parallel sessions to one VIP spread cleanly.'
        },
        {
          term: 'Cascaded Hash Polarization Across Campus Tiers',
          detail:
            'When an Access switch hashes `src-dst-ip` onto a 4-link uplink (choosing Link 1 for Flow Group A) and the Distribution switch uses the *exact same* hash seed/algorithm onto an identically sized 4-link core bundle, ONLY flows hashing to bucket 0/4 ever reach Distribution Link 1—leaving parallel core links underutilized. Varying link counts or upgrading to `src-dst-mixed-ip-port` (with hardware-seeded XOR per chassis) breaks polarization.'
        },
        {
          term: 'Power-of-2 Member Symmetry (`2, 4, 8` vs `3, 5, 6, 7`)',
          detail:
            'Catalyst hardware divides traffic across an 8-bucket RBH ring (or 16/256 internal slots). With 2, 4, or 8 active links, buckets split evenly (`25%` each on 4 links). With 3 links, 8 buckets distribute `3 + 3 + 2` (`37.5% / 37.5% / 25%`)—permanently overloading two links by 50% relative to the third!'
        },
        {
          term: 'Asymmetric Partial-Member VLAN/MTU/Silent Faults',
          detail:
            'Because `LACP` only verifies speed, duplex, and Operational Key—NOT allowed VLAN lists or SVI/interface MTU or unidirectional optical health—misconfiguring `switchport trunk allowed vlan` on ONE member port silently blackholes ~25%–50% of flows in the omitted VLAN while `show etherchannel summary` falsely stays green `(P)`.'
        }
      ],
      architectureDetails: [
        'Global Hash Optimization & Testing: Always configure `port-channel load-balance src-dst-mixed-ip-port` globally on Catalyst 9200/9300/9400/9500/9600 (remembering Catalyst 9000 applies load-balance globally across all Port-Channels rather than per-Port-Channel). Validate distribution ahead of deployment using `test etherchannel load-balance interface port-channel <num> ip-l4port <src-ip> <dst-ip> <sport> <dport>`.',
        'Design for Single-Flow Reality & Power-of-2 Bundles: Never sell a 4x 10G bundle as a "40 Gbps single-stream backup pipe"—a single SMB/HTTPS/replication stream hits a hard 10G wall. Whenever a single flow exceeds 10G/25G, upgrade physical link speed (`1x 100G` or `2x 100G`) rather than piling on slower links. Keep active bundle counts strictly at `2`, `4`, or `8` links.',
        'Preconditions & Platform Limits: Catalyst 9000 requires identical speed, duplex, MTU, native VLAN, and trunk allowed-VLAN lists across all physical members (apply L2 trunk attributes directly to `interface Port-channelX`, letting IOS-XE propagate changes cleanly to every member). Note that non-IP frames (MPLS/ARP/pure L2) fall back to `src-dst-mac` automatically under `src-dst-mixed-ip-port`, and encrypted tunnels (IPsec/VXLAN) with fixed outer ports/IPs may still concentrate onto one member unless `5-tuple` outer entropy varies.',
        'Operational Risk & Deterministic Rollback: Changing `port-channel load-balance` globally executes live in hardware without dropping Port-Channels, though in-flight flows briefly re-hash across members (minor out-of-order burst for active TCP streams during the 1ms switchover). Record baseline per-member utilization (`show interfaces counters`) first, apply `port-channel load-balance src-dst-mixed-ip-port` during a low-traffic window, and revert cleanly with `no port-channel load-balance` (or previous method) if any legacy appliance shows sensitivity to L4 port re-hashing.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9000 L4 Mixed-Tuple Load Balancing & Member Config Hygiene',
          platform: 'Cisco IOS-XE 17.15',
          code: `! === 1. Global Mixed L2/L3/L4 Hash Method (Breaks VIP & Tier Polarization) ===
port-channel load-balance src-dst-mixed-ip-port
!
! === 2. Always Apply Trunk & MTU Policy at Port-Channel Level (Not Members) ===
interface Port-channel10
 description CORE-TRUNK-4X25G-SYMMETRIC
 switchport mode trunk
 switchport trunk native vlan 999
 switchport trunk allowed vlan 10,20,110,120,250
 port-channel min-links 2
!
! === 3. Simulate Hash Bucket Selection Before Cutover (Privileged EXEC) ===
! test etherchannel load-balance interface port-channel 10 ip-l4port 10.10.110.25 10.200.50.10 51200 443
! test etherchannel load-balance interface port-channel 10 ip-l4port 10.10.110.25 10.200.50.10 51201 443`
        },
        {
          title: 'Per-Member Skew, Asymmetric Counters & Load-Balance Diagnostics',
          platform: 'Cisco IOS-XE 17.15',
          code: `show etherchannel load-balance
show etherchannel 10 port-channel
show interfaces Port-channel10 etherchannel
show interfaces counters | include Po10|Twe1/0/1|Twe1/0/2|Twe2/0/1|Twe2/0/2
show interfaces TwentyFiveGigE1/0/1 | include rate|output drops|CRC
show interfaces TwentyFiveGigE1/0/2 | include rate|output drops|CRC`
        }
      ],
      expected:
        'Simulated evidence: `show etherchannel load-balance` confirms `src-dst-mixed-ip-port`, two `test etherchannel load-balance` probes differing only by source TCP port (`51200` vs `51201`) select distinct physical member interfaces, and `show interfaces counters` confirms balanced packet/byte rates across all 2 or 4 power-of-2 members.',
      comparisonTable: {
        title: 'Catalyst 9000 EtherChannel Load-Balance Algorithms & Failure Modes',
        headers: ['Method', 'Hash Inputs', 'Polarization Risk', 'Ideal Deployment Pattern'],
        rows: [
          ['`src-mac` / `src-dst-mac`', 'L2 Source / Dest MAC', 'Severe behind L3 routers/SVIs', 'Pure L2 access with many host MACs only'],
          ['`src-ip` / `src-dst-ip`', 'L3 Source / Dest IP', 'High behind NAT VIPs, firewalls & tier hops', 'Legacy default; fails on firewall/storage VIPs'],
          ['`src-dst-port`', 'TCP/UDP ports only', 'High when traffic uses single port 443', 'Avoid alone without IP inputs'],
          ['`src-dst-mixed-ip-port`', 'L2 MAC + L3 IP + L4 Src/Dst Port', 'Lowest; breaks VIP & cascaded skew', 'Recommended default on Catalyst 9000 campuses']
        ]
      },
      troubleshooting: [
        {
          symptom: 'One member of a 4x 25G Port-Channel hits 98% TX rate with output drops while the other three members stay under 8% load',
          causes: [
            'Global load-balancing is left at `src-dst-ip` or `src-mac` while traffic flows between a single NAT firewall VIP and one datacenter load balancer (or across identical downstream/upstream hashes causing polarization).',
            'A single 25 Gbps elephant replication flow is hitting the per-flow single-member ceiling.'
          ],
          resolution: [
            'Inspect `show etherchannel load-balance` and run `show interfaces <member> | inc rate` across all 4 links; verify if multiple TCP streams exist (`show flow monitor` / NetFlow).',
            'Enable `port-channel load-balance src-dst-mixed-ip-port` to spread multi-stream L4 flows; if one single TCP stream drives >25 Gbps, upgrade to 100G physical links or multi-stream transfer.'
          ]
        },
        {
          symptom: 'Half of all HTTPS sessions in newly added VLAN 250 time out across a 2-link LACP bundle while VLAN 110 works 100%',
          causes: [
            'An engineer manually typed `switchport trunk allowed vlan add 250` on `Twe1/0/1` or only on Chassis 1 instead of `interface Port-channel10`, creating a partial member VLAN mismatch.',
            'LACP keeps both ports `(P)` bundled because VLAN lists are not exchanged in standard LACP PDUs.'
          ],
          resolution: [
            'Compare `show interfaces trunk` across every physical member port (`Twe1/0/1` vs `Twe1/0/2` / `Twe2/0/1`) rather than checking `Po10` alone.',
            'Apply `switchport trunk allowed vlan add 250` directly on `interface Port-channel10` (and identical config on both peer switches), then verify `show interfaces trunk` matches 100% across members.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can upgrading a 2x 25G EtherChannel to 3x 25G actually cause worse relative skew on one link than keeping 2x or scaling to 4x 25G?',
          a: 'Catalyst hardware hashes traffic across a power-of-2 bucket ring (8 RBH slots). Two links split 8 slots evenly (4+4 = 50%/50%) and four links split evenly (2+2+2+2 = 25% each), whereas three links force an uneven `3+3+2` distribution (`37.5% / 37.5% / 25%`)—concentrating 50% more flow buckets onto two members relative to the third.',
          difficulty: 'Principal'
        },
        {
          q: 'Trace how cascaded EtherChannel hash polarization occurs between an access-to-distribution bundle and a distribution-to-core bundle.',
          a: 'If the access switch hashes flows onto 4 distribution uplinks using `src-dst-ip` modulo 4, every packet hitting uplink #1 shares identical low-order hash bits (`hash % 4 == 0`). When the distribution switch receives those packets and runs the exact same `src-dst-ip` modulo 4 hash onto its 4 core uplinks, all those flows still evaluate to `0` and pile onto core link #1 while core links #2–#4 sit starved.',
          difficulty: 'Principal'
        },
        {
          q: 'If `show etherchannel summary` reports both 25G ports `(P)` bundled, why can 50% of traffic in a single VLAN still blackhole silently?',
          a: 'LACP validates physical link, speed, duplex, Partner System ID, and Operational Key—it does NOT verify trunk allowed VLANs, interface MTU, or downstream unidirectional fiber forwarding. If `VLAN 250` is missing from one member’s allowed-VLAN list (or one member drops 1500+ byte jumbo frames), every flow hashing onto that broken member drops silently while the other 50% succeeds.',
          difficulty: 'Senior'
        },
        {
          q: 'How can `test etherchannel load-balance` prove hash distribution improvement before touching a single physical cable?',
          a: 'Running `test etherchannel load-balance interface port-channel X ip-l4port <src> <dst> <sport> <dport>` queries the switch’s actual hardware hash engine for a simulated 5-tuple. Varying only `<sport>` across multiple runs shows every probe hitting the exact same port under `src-dst-ip`, then immediately distributing across distinct member ports once `port-channel load-balance src-dst-mixed-ip-port` is active.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Break Hash Polarization & Detect Partial Member VLAN Mismatch',
        objectives: [
          'Prove `src-dst-ip` single-VIP pinning vs `src-dst-mixed-ip-port` entropy via `test etherchannel load-balance`.',
          'Simulate a partial member VLAN omission and detect the resulting 50% blackhole via member-level `show interfaces trunk`.'
        ],
        steps: [
          'Build a 4x member LACP Port-Channel with default `src-dst-ip` and execute 4 `test etherchannel load-balance` probes keeping IPs fixed while changing TCP source ports `50001–50004`.',
          'Configure `port-channel load-balance src-dst-mixed-ip-port` and re-run the exact same 4 probes to confirm distribution across multiple physical member interfaces.',
          'Temporarily omit `vlan 250` on one physical member only; verify `show etherchannel summary` still shows `(P)` on all members while 50% of VLAN 250 flows fail—then remediate via `interface Port-channel`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Configuring EtherChannels (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_etherchannels.html'
        },
        {
          label: 'Cisco Catalyst 9300 Checking Port Status and Connectivity (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/checking_port_status_and_connectivity.html'
        },
        {
          label: 'Cisco Catalyst 9300 Layer 2 Troubleshooting Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/troubleshooting_for_layer_2.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 9. c9k-l2-unidirectional-udld-loops
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'campus-switching' },
    STP_SUBCAT,
    {
      id: 'c9k-l2-unidirectional-udld-loops',
      title: 'Unidirectional Fiber Failures, UDLD, Bridge Assurance & Silent L2 Loops',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Prevent silent Layer 2 bridging loops caused by single-strand Tx/Rx fiber cuts using UDLD Aggressive, STP Loop Guard, and bi-directional STP Bridge Assurance on Catalyst 9500 point-to-point trunks.',
      tags: ['IOS-XE 17.15', 'UDLD', 'Loop Guard', 'Bridge Assurance', 'Unidirectional Fiber', 'Catalyst 9500'],
      overview:
        'A single-strand fiber cut or failing laser inside an intermediate patch panel or optical mux is among the deadliest Layer 2 failure modes: the receiver still detects valid optical light (`up/up`) on its intact RX strand, while frames and STP BPDUs from the neighbor vanish silently. Once `MaxAge` or RSTP 3-hello timers expire, a previously Blocked Alternate port promotes to Designated Forwarding—unleashing an instant silent broadcast storm across the campus unless UDLD Aggressive, Loop Guard, or Bridge Assurance locks the dead link.',
      keyConcepts: [
        {
          term: 'Physics of Unidirectional Fiber & Link-UP Loop Formation',
          detail:
            'Duplex LC fiber carries TX on one strand and RX on another. When one strand breaks—or an intermediate patch/WDM/media converter fails asymmetrically while maintaining local SFP RX optical carrier—the downstream switch interface stays `up/up` yet stops receiving frames and STP BPDUs from its neighbor. Once `MaxAge` or RSTP 3-hello timers expire, that switch assumes no upstream bridge exists, promotes an Alternate/Root port to Designated Forwarding, and injects broadcast traffic into a silent one-way loop.'
        },
        {
          term: 'UDLD Normal vs UDLD Aggressive (`err-disable`)',
          detail:
            'UDLD exchanges Layer 2 echo probes (`0100.0ccc.cccc`) carrying device ID + port ID every `15s` (default) to confirm bidirectional reachability. **Normal mode** ONLY err-disables a link if fiber stays physically up AND UDLD receives *explicit mismatched* neighbor/echo data (it does NOT err-disable if probes simply time out silently!). **Aggressive mode** transmits 8 rapid 1-second retries when probes cease and forces the port into `err-disabled` if no bidirectional echo returns.'
        },
        {
          term: 'STP Loop Guard Interaction (`loop-inconsistent`)',
          detail:
            'Loop Guard (`spanning-tree loopguard default` or `spanning-tree guard loop`) tracks per-VLAN STP state on non-designated (Root/Alternate) ports. If BPDUs stop arriving on a port that previously received BPDUs, Loop Guard blocks the port in `loop-inconsistent` state rather than promoting it to Forwarding—protecting even across copper/third-party links where Cisco proprietary UDLD is disabled.'
        },
        {
          term: 'STP Bridge Assurance on Catalyst 9500-to-9500 P2P Trunks',
          detail:
            'Unlike Loop Guard (which only protects ports that previously heard a BPDU and ignores Designated ports), **Bridge Assurance** (`spanning-tree bridge assurance` globally + `spanning-tree portfast network` on BOTH sides of a P2P trunk) forces *every* port role—Designated, Root, and Alternate—to transmit and expect continuous periodic BPDUs. Missing BPDUs in either direction immediately blocks the port in `BA_Inc` (`Bridge Assurance Inconsistent`), neutralizing both unidirectional cuts and frozen peer control planes.'
        },
        {
          term: 'Loop-Free Physical Recovery Sequence',
          detail:
            'When recovering a port err-disabled by UDLD Aggressive (`errdisable recovery cause udld`) or blocked by Loop Guard / Bridge Assurance, NEVER disable the guard to force traffic back up while the fiber fault remains intermittent. Verify clean bidirectional SFP DOM light (`show interfaces transceiver detail`), inspect `show udld neighbors` (`Bidirectional`), confirm BPDUs resume in both directions, and only then `shut`/`no shut` (or allow auto-recovery).'
        }
      ],
      architectureDetails: [
        'Defense-in-Depth Layering: Combine **UDLD Aggressive** (on all fiber ports—global `udld aggressive` applies automatically to fiber optics, leaving copper ports untouched unless `udld port aggressive` is applied explicitly) WITH **STP Loop Guard** (`spanning-tree loopguard default`) globally on all switches. Even if an engineer connects a non-Cisco switch that cannot speak Cisco UDLD, Loop Guard prevents Alternate/Root ports from opening a loop.',
        'When to Deploy Bridge Assurance: Enable `spanning-tree bridge assurance` + `spanning-tree portfast network` ONLY on uniform Cisco Catalyst 9500/9300/Nexus point-to-point switch-to-switch trunks where BOTH ends support and explicitly enable `portfast network` / `bridge assurance`. Placing `portfast network` toward a third-party switch, firewall, server, or non-Bridge-Assurance peer forces the link permanently into `BA_Inc` (blocking)!',
        'Preconditions & Platform Limits: UDLD is Cisco-proprietary (`0100.0ccc.cccc`, RFC 5171 informational) and works reliably against Cisco IOS/IOS-XE/NX-OS (plus select interop peers supporting UDLD), whereas Loop Guard works strictly via standard STP BPDUs across any vendor. Note that `spanning-tree guard root` and `spanning-tree guard loop` are mutually exclusive on the same interface, and `udld aggressive` on LACP Port-Channels removes ONLY the faulty individual fiber member rather than err-disabling healthy sibling links when LACP/UDLD correlate cleanly.',
        'Operational Risk & Deterministic Rollback: Enabling `spanning-tree bridge assurance` globally combined with `spanning-tree portfast network` on an existing trunk toward an unconfigured peer immediately drops 100% of VLANs on that trunk into `BA_Inc` blocking. Stage `portfast network` ONLY after confirming peer Bridge Assurance config; if a trunk locks into `BA_Inc`, revert immediately via `no spanning-tree portfast network` (returning to normal trunk mode) or `no spanning-tree bridge assurance`.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9500/9300 UDLD Aggressive, Loop Guard & Optional Bridge Assurance',
          platform: 'Cisco IOS-XE 17.15',
          code: `! === 1. Standard Enterprise Defense: UDLD Aggressive + STP Loop Guard ===
udld aggressive
udld message time 15
spanning-tree loopguard default
errdisable recovery cause udld
errdisable recovery interval 300
!
! === 2. Optional Bridge Assurance on Dedicated C9500-to-C9500 P2P Trunks ===
! WARNING: Must be enabled on BOTH ends of the P2P link!
spanning-tree bridge assurance
!
interface range HundredGigE1/0/50, HundredGigE2/0/50
 description P2P-C9500-CORE-TRUNK-BRIDGE-ASSURANCE
 switchport mode trunk
 spanning-tree portfast network
!
! === 3. Explicitly Exclude Bridge Assurance on Non-Cisco / Server Ports ===
interface TwentyFiveGigE1/0/10
 description NON-CISCO-FIREWALL-TRUNK
 switchport mode trunk
 spanning-tree portfast disable`
        },
        {
          title: 'UDLD Neighbor, Optical DOM Asymmetry & STP Guard Diagnostics',
          platform: 'Cisco IOS-XE 17.15',
          code: `show udld
show udld neighbors
show udld TwentyFiveGigE1/0/1
show spanning-tree inconsistentports
show spanning-tree detail | include loopguard|bridge assurance|BA_Inc
show interfaces TwentyFiveGigE1/0/1 transceiver detail
show interfaces status err-disabled`
        }
      ],
      expected:
        'Simulated evidence: `show udld neighbors` reports `Bidirectional` state across every active fiber trunk; `show interfaces transceiver detail` shows symmetric Tx/Rx optical power within optic spec (`-2` to `-5 dBm`); `show spanning-tree inconsistentports` lists zero `Loop-Inconsistent` or `BA_Inc` ports during healthy operation.',
      comparisonTable: {
        title: 'Unidirectional & Silent Loop Defense Comparison (IOS-XE 17.15)',
        headers: ['Mechanism', 'Protocol Layer', 'Protects Designated Ports?', 'Peer Requirement', 'Failure Action'],
        rows: [
          ['UDLD Normal', 'L2 (`0100.0ccc.cccc`)', 'Yes (link-level)', 'Cisco/UDLD peer', 'Alerts on silent timeout; err-disables ONLY on explicit mismatch'],
          ['UDLD Aggressive', 'L2 (`0100.0ccc.cccc`)', 'Yes (link-level)', 'Cisco/UDLD peer', 'Retries 8x1s then `err-disable` on silent echo loss'],
          ['STP Loop Guard', 'STP (per-VLAN/MST)', 'No (Root/Alternate only)', 'Any STP peer sending BPDUs', 'Blocks port in `loop-inconsistent` until BPDUs return'],
          ['STP Bridge Assurance', 'STP (`portfast network`)', 'Yes (All STP port roles!)', 'BOTH ends MUST enable Bridge Assurance', 'Blocks port in `BA_Inc` immediately if peer BPDUs stop']
        ]
      },
      troubleshooting: [
        {
          symptom: 'New 100G trunk between Catalyst 9500 and a third-party aggregation switch remains up physically (`up/up`) yet blocks all VLANs in `BA_Inc`',
          causes: [
            'Catalyst 9500 has `spanning-tree bridge assurance` enabled globally and the interface carries `spanning-tree portfast network`, while the third-party peer does not transmit Bridge Assurance BPDUs on Designated/Blocked links.'
          ],
          resolution: [
            'Check `show spanning-tree inconsistentports` and `show spanning-tree interface Hu1/0/50 detail` for `BA_Inc` (`Bridge Assurance Inconsistent`).',
            'Change the interface port type away from `network` (`no spanning-tree portfast network` / leave normal trunk) and rely on `spanning-tree guard loop` + `udld` where supported instead.'
          ]
        },
        {
          symptom: 'Intermediate carrier optical mux passes link pulse `up/up` during a one-strand fiber fault, yet UDLD Normal failed to err-disable the broken port',
          causes: [
            'Switch was running `udld enable` (Normal mode), which only logs/alarms without err-disabling when an optical mux silently drops frames on one strand without returning mismatched echo frames.',
            'STP Loop Guard was not enabled, allowing the Alternate port to become Forwarding.'
          ],
          resolution: [
            'Inspect `show udld <port>` (`Current bidirectional state: Unknown`) and `show interfaces transceiver detail` across both sides to isolate the dead Tx/Rx strand.',
            'Migrate fiber infrastructure from `udld enable` to global `udld aggressive` paired with `spanning-tree loopguard default` so silent one-way cuts err-disable cleanly.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does a one-strand optical cut through an intermediate mux or media converter leave a switch port `up/up` while triggering a silent Layer 2 loop?',
          a: 'When a media converter or mux keeps local SFP RX light alive while one physical strand drops traffic in a single direction, the receiving switch keeps the interface `up/up` yet stops receiving STP BPDUs from the neighbor. When STP timers expire, an Alternate port falsely believes no superior bridge exists upstream and transitions into Forwarding—looping traffic back through surviving trunks.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare how UDLD Normal and UDLD Aggressive behave when bidirectional echo probes suddenly stop arriving without an explicit port-ID mismatch.',
          a: 'UDLD Normal mode places the port in an `Unknown` / undetermined state and generates logs, but does NOT `err-disable` a silent drop (it only shuts down explicit echo-mismatch faults like mispatched Tx/Rx cross-cables). UDLD Aggressive sends 8 fast 1-second probes and forces the port into `err-disabled` if no valid bidirectional echo returns.',
          difficulty: 'Senior'
        },
        {
          q: 'What gap does STP Bridge Assurance close that STP Loop Guard leaves open, and what happens if only one side of a trunk enables `spanning-tree portfast network`?',
          a: 'Loop Guard protects only Root and Alternate ports that previously received BPDUs; it cannot block a Designated port whose neighbor froze or suffered a unidirectional drop on an active forwarding edge. Bridge Assurance forces continuous bidirectional BPDU exchange across ALL STP roles (`Designated`, `Root`, `Alternate`), immediately blocking (`BA_Inc`) if either side stops sending—but BOTH ends must enable it or every VLAN locks into `BA_Inc`.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should an engineer run both `udld aggressive` AND `spanning-tree loopguard default` simultaneously on a multi-vendor enterprise campus?',
          a: 'UDLD Aggressive operates at the physical/link layer and isolates dead fiber strands even on Designated ports or LACP members, but requires Cisco-compatible UDLD peers. STP Loop Guard operates purely via standard BPDUs across any vendor’s switches (protecting copper, virtualized, and third-party trunks where UDLD cannot speak). Running both creates independent defense layers.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Reproduce Unidirectional Fiber Loop Prevention with UDLD Aggressive, Loop Guard & Bridge Assurance',
        objectives: [
          'Observe UDLD Normal vs UDLD Aggressive failure behavior during one-way traffic blocking.',
          'Validate Bridge Assurance `BA_Inc` protection when bidirectional BPDUs cease.'
        ],
        steps: [
          'Enable `udld enable` (Normal) on a fiber trunk pair and drop outbound frames in one direction using an asymmetric test filter/fiber-strand pull; note UDLD stays up in `Unknown` state while Loop Guard blocks in `loop-inconsistent`.',
          'Switch to `udld aggressive`, repeat the one-way failure, and confirm the interface transitions cleanly to `err-disabled` (`udld`).',
          'Enable `spanning-tree bridge assurance` + `spanning-tree portfast network` on two C9500 peers; remove `portfast network` from one peer only to observe immediate `BA_Inc` blocking, then restore both ends cleanly.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Configuring Unidirectional Link Detection (UDLD) (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_unidirectional_link_detection.html'
        },
        {
          label: 'Cisco Catalyst 9300 Configuring Optional Spanning-Tree Features (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_optional_spanning_tree_features.html'
        },
        {
          label: 'Cisco Catalyst 9300 Troubleshooting Interface and Hardware Components (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/troubleshooting_for_interface_and_hardware_components.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 10. c9k-l2-stp-lacp-calc-workbook
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'campus-switching' },
    STP_SUBCAT,
    {
      id: 'c9k-l2-stp-lacp-calc-workbook',
      title: 'Interactive STP Root Election, Path Cost & LACP Hash Topology Drill Workbook',
      level: 'Principal',
      studyTime: '4h',
      reviewDate: '2026-12-18',
      designBrief:
        'Work step-by-step through deterministic STP BID elections, 10G/25G/100G long-vs-short path-cost traps, 4-stage Root/Alternate Port tiebreakers, LACP max-bundle selection, and 8-bucket RBH hash math.',
      tags: ['IOS-XE 17.15', 'STP Calculation', 'Path Cost', 'Long vs Short', 'LACP', 'Workbook', 'Interview Drills'],
      overview:
        'Principal network architecture interviews and live outage triage demand rapid, exact calculation of Spanning Tree topology decisions and LACP bundle selections straight from raw Bridge IDs, interface speeds, and priority values. This hands-on workbook walks through 4 progressive topology drills—comparing short vs long path costs across 10G/25G/100G uplinks, applying the 4-stage Root Port tiebreaker, predicting RSTP Alternate ports, solving LACP `max-bundle` + `port-priority` traps, and auditing 8-bucket RBH hash distribution—with expandable step-by-step solutions inside the Q&A and Lab tabs.',
      keyConcepts: [
        {
          term: 'Bridge ID Anatomy (`Priority + SysIDExt + Base MAC`)',
          detail:
            'With `spanning-tree extend system-id` active (mandatory default on Catalyst 9000), the 8-byte BID is structured as: `[4-bit Configurable Priority (increments of 4096)] + [12-bit VLAN/Instance ID] + [48-bit Base MAC]`. For VLAN `120` with configured priority `4096`, the resulting numeric BID priority is `4216` (`4096 + 120`). Lowest numeric BID wins Root Bridge.'
        },
        {
          term: '4-Step STP Root Port Tiebreaker Hierarchy',
          detail:
            'A non-root switch selects its single Root Port by evaluating received BPDUs in strict sequence: (1) Lowest cumulative **Root Path Cost**; (2) Lowest **Sender Bridge ID** (upstream neighbor’s BID); (3) Lowest **Sender Port ID** (`Sender Port Priority.Sender Port Number`, default `128.x`); (4) Lowest **Local Receiver Port ID** (only relevant on dual links to a hub/same switch).'
        },
        {
          term: 'Short (16-bit) vs Long (32-bit 802.1t) Path Cost Trap (`10G/25G/100G`)',
          detail:
            'Legacy Short Path Cost clips at `2` for ALL links >= 10 Gbps (`1G=4`, `10G=2`, `25G=2`, `40G=2`, `100G=2`), causing STP to treat a `10G` backup link as equal to a `100G` primary fiber! Long Path Cost (`spanning-tree pathcost method long`, `20,000,000,000 / kbps`) differentiates speeds cleanly: `1G = 20,000`, `10G = 2,000`, `25G = 800`, `40G = 500`, `100G = 200`.'
        },
        {
          term: 'RSTP Alternate Port & Designated Port Selection',
          detail:
            'Once Root Ports are chosen, each segment elects one Designated Port (switch advertising lowest Root Path Cost onto that segment, tie-broken by lowest Sender BID). Any non-Root, non-Designated port hearing a superior BPDU from a *different* neighbor becomes an **Alternate Port** (`Discarding` / instant failover replacement for Root Port).'
        },
        {
          term: 'LACP Active Selection Master & RBH Bucket Math',
          detail:
            'When configured members exceed `lacp max-bundle`, the switch with the numerically lowest **LACP System ID (`Priority + MAC`)** dictates which physical ports become Bundled (`P`) vs Hot-Standby (`H`) using its own `(lacp port-priority, port-number)`—completely ignoring the partner’s local `port-priority` values! Meanwhile, hardware hashes traffic into 8 RBH buckets (`2/4/8` links balance `4-4` / `2-2-2-2` / `1x8`; `3` links skew `3-3-2`).'
        }
      ],
      architectureDetails: [
        'Workbook Golden Rules — Always Verify Pathcost Method Globally: Mixing one switch on `long` path cost (`100G = 200`) with a neighbor on `short` path cost (`100G = 2`) breaks campus path engineering unpredictably because STP compares raw cost sums without converting units. Include `spanning-tree pathcost method long` in every Catalyst 9300/9500 day-zero template.',
        'Workbook Golden Rules — Sender vs Receiver Port Priority: Engineers frequently misconfigure `spanning-tree port-priority 64` on the *downstream* access switch expecting to steer Root Port selection across dual parallel uplinks. Remember Step 3 evaluates the **upstream Sender’s** Port ID (`64.12 < 128.10`), so port-priority must be tuned on the *upstream* Designated switch sending the BPDUs!',
        'Preconditions & Platform Limits: Changing `spanning-tree pathcost method long` on a live Catalyst 9000 switch recalculates every active VLAN/MST instance path cost immediately and can flip blocked ports across the campus. Never change path-cost mode on one switch alone during production hours; push globally across all switches in a planned maintenance window and verify `show spanning-tree` root paths.',
        'Operational Risk & Deterministic Rollback: In LACP `lacp max-bundle` designs, setting `lacp port-priority` on a switch with higher `lacp system-priority` (`32768`) does nothing until you explicitly lower that switch’s `lacp system-priority` below its peer (`100 < 32768`). Archive configs (`copy running-config flash:pre-workbook.cfg`) before testing path-cost or LACP priority changes and revert via `no spanning-tree pathcost method long` or `configure replace` if unintended port blocking appears.'
      ],
      cliConfigs: [
        {
          title: 'Workbook Topology Baseline Config (Long Path Cost & Deterministic LACP Master)',
          platform: 'Cisco IOS-XE 17.15',
          code: `! === Upstream Distribution Switch (SW-DIST-1: LACP Master & STP Sender) ===
spanning-tree mode rapid-pvst
spanning-tree extend system-id
spanning-tree pathcost method long
spanning-tree vlan 120 priority 8192
lacp system-priority 100
!
! Parallel Non-Bundled STP Drill: Prefer Twe1/0/12 (Sender Port-ID 64.12 < 128.10)
interface TwentyFiveGigE1/0/12
 spanning-tree vlan 120 port-priority 64
!
! LACP Max-Bundle Drill on Po10 (4 links cabled, max 2 active, min 2)
interface Port-channel10
 lacp max-bundle 2
 port-channel min-links 2
!
interface TwentyFiveGigE1/0/3
 channel-group 10 mode active
 lacp port-priority 100
interface TwentyFiveGigE1/0/4
 channel-group 10 mode active
 lacp port-priority 200`
        },
        {
          title: 'Workbook Calculation Verification Commands',
          platform: 'Cisco IOS-XE 17.15',
          code: `show spanning-tree vlan 120
show spanning-tree detail | include Root|Cost|Port|Priority|MAC
show spanning-tree pathcost method
show lacp sys-id
show lacp internal
show lacp neighbor
show etherchannel 10 summary
test etherchannel load-balance interface Port-channel10 ip-l4port 10.10.120.50 10.200.10.20 49152 443`
        }
      ],
      expected:
        'Simulated evidence: Under `spanning-tree pathcost method long`, `show spanning-tree vlan 120` shows `100G + 25G` Root Path Cost `1000` (`200 + 800`) beating `10G + 25G` (`2800`); `show lacp internal` confirms `SW-DIST-1` (`System ID 100`) places `Twe1/0/3` (`100.3`) and `Twe1/0/4` (`200.4`) in `bndl` (`P`) while holding `Twe1/0/1` and `Twe1/0/2` in `hot-sby` (`H`).',
      comparisonTable: {
        title: 'STP Short vs Long Path Cost & 4-Step Tiebreaker Reference',
        headers: ['Link Speed / Metric', 'Short Cost (802.1D Default)', 'Long Cost (802.1t `long`)', 'Workbook Engineering Rule'],
        rows: [
          ['100 Mbps FastEthernet', '19', '200,000', 'Legacy; avoid in modern campuses'],
          ['1 Gbps GigabitEthernet', '4', '20,000', 'Higher than 10G+ in both modes'],
          ['10 Gbps TenGigabitEthernet', '2', '2,000', 'Ties 25G/40G/100G under Short Cost (TRAP!)'],
          ['25 Gbps TwentyFiveGigE', '2', '800', 'Distinctly beats 10G under Long Cost'],
          ['40 Gbps FortyGigabitEthernet', '2', '500', 'Distinctly beats 25G under Long Cost'],
          ['100 Gbps HundredGigabitEthernet', '2', '200', '5x faster than 10G (`200` vs `2000`) under Long Cost']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Access switch chooses a 10G backup distribution path as Root Port (`FWD`) and blocks its 100G-backed 25G primary uplink (`Altn BLK`)',
          causes: [
            'Switches are running default `short` path cost where `100G = 2`, `25G = 2`, and `10G = 2`, forcing a tie (`2+2 = 4`) broken by the backup distribution switch’s lower MAC address.',
            'Only half the campus switched to `spanning-tree pathcost method long`, distorting cost comparisons.'
          ],
          resolution: [
            'Verify `show spanning-tree pathcost method` and `show spanning-tree vlan <id>` Cost column across every core, distribution, and access switch.',
            'Deploy `spanning-tree pathcost method long` consistently on all switches (`100G+25G = 1000` vs `10G+25G = 2800`), forcing Root Port onto the primary 100G-backed path.'
          ]
        },
        {
          symptom: 'Engineer configures `lacp port-priority 10` on Access-1 ports `Twe1/0/1–2`, yet Core-1 still activates `Twe1/0/3–4` inside a `max-bundle 2` group',
          causes: [
            'Core-1 has a numerically lower LACP System ID (`32768.0200.0000.0005` or explicit `system-priority 100`) than Access-1 (`32768.0200.0000.0011`), making Core-1 the LACP selection master.',
            'Because Core-1 governs member activation, Access-1’s local `lacp port-priority` values are ignored by LACP selection.'
          ],
          resolution: [
            'Check `show lacp sys-id` and `show lacp neighbor` on both sides to identify which switch holds the lowest System ID (`Priority, MAC`).',
            'Configure `lacp port-priority` on the master switch (`Core-1`), or configure explicit `lacp system-priority 100` on the intended controlling side.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Drill 1 (Root Election & Path Cost): On VLAN 120, `SW-CORE-1` (`prio 4096`, MAC `0200.0000.0010`) connects at `10G` to `SW-DIST-1` (`prio 8192`, MAC `0200.0000.0020`). `SW-CORE-2` (`prio 4096`, MAC `0200.0000.0008`) connects at `100G` to `SW-DIST-1` and `10G` to `SW-DIST-2` (`prio 8192`, MAC `0200.0000.0010`). `SW-ACC-1` connects `25G` to both `SW-DIST-1` and `SW-DIST-2`. Which switch wins Root Bridge, and which `SW-ACC-1` uplink wins Root Port under Short vs Long path cost?',
          a: 'Step 1 (Root Bridge Election on VLAN 120 with SysIDExt):\n- `SW-CORE-1` BID = `4216.0200.0000.0010`\n- `SW-CORE-2` BID = `4216.0200.0000.0008`\n- `SW-DIST-1`/`2` BID = `8312.*`\nBoth core switches tie on `4216` (`4096+120`); lowest MAC wins -> **`SW-CORE-2` (`0200.0000.0008`) is Root Bridge**.\n\nStep 2 (Short Path Cost — Legacy Default):\n- Path via `SW-DIST-1`: `2 (100G) + 2 (25G) = 4`\n- Path via `SW-DIST-2`: `2 (10G) + 2 (25G) = 4`\nCost ties at `4`! Tiebreaker #2 compares Sender BID: `SW-DIST-2` (`8312.0200.0000.0010`) < `SW-DIST-1` (`8312.0200.0000.0020`) -> **`SW-ACC-1` picks the slow `10G` path via `SW-DIST-2`!**\n\nStep 3 (Long Path Cost — `spanning-tree pathcost method long`):\n- Path via `SW-DIST-1`: `200 (100G) + 800 (25G) = 1,000`\n- Path via `SW-DIST-2`: `2,000 (10G) + 800 (25G) = 2,800`\n`1,000 < 2,800` -> **`SW-ACC-1` correctly chooses the `100G+25G` path via `SW-DIST-1` as Root Port, and places its `SW-DIST-2` uplink into RSTP `Alternate (Discarding)`!**',
          difficulty: 'Principal'
        },
        {
          q: 'Drill 2 (Port ID Tiebreaker & RSTP Alternate): `SW-ACC-2` has two unbundled `25G` uplinks to the SAME upstream `SW-DIST-1` (`Cost = 1,000` on both). On `SW-DIST-1`, `Twe1/0/10` has default priority (`128.10`) connecting to `SW-ACC-2 Twe1/0/2` (`128.2`), while `Twe1/0/12` has `spanning-tree vlan 120 port-priority 64` (`64.12`) connecting to `SW-ACC-2 Twe1/0/1` (`128.1`). Which `SW-ACC-2` port is Root Port vs Alternate Port—and what flips if `SW-DIST-1` leaves both at default `128`?',
          a: 'Step 1 (Compare Cost & Sender BID): Both paths have identical Root Path Cost (`1,000`) and identical Sender BID (`SW-DIST-1`).\nStep 2 (Compare Upstream Sender Port ID — NOT local port number!):\n- Path to `SW-DIST-1 Twe1/0/12`: Sender Port ID = `64.12`\n- Path to `SW-DIST-1 Twe1/0/10`: Sender Port ID = `128.10`\nSince `64.12 < 128.10`, **`SW-ACC-2 Twe1/0/1` becomes Root Port (`FWD`)** and **`SW-ACC-2 Twe1/0/2` becomes RSTP Alternate (`BLK`)**.\n\nStep 3 (If `SW-DIST-1` kept default priority `128` on both ports):\nSender Port IDs become `128.10` vs `128.12`. Since `128.10 < 128.12`, **`SW-ACC-2 Twe1/0/2` (local port 2!) wins Root Port** even though it connects locally to port 2, proving local receiver port ID (Step 4) is never consulted when upstream ports differ.',
          difficulty: 'Principal'
        },
        {
          q: 'Drill 3 (LACP Active Selection): `SW-DIST-1` (`lacp system-priority 100`, MAC `0200.0000.0005`) connects via 4x `25G` links (`Twe1/0/1–4`) to `SW-ACC-1` (`32768`, MAC `0200.0000.0011`) with `lacp max-bundle 2` and `port-channel min-links 2`. `SW-DIST-1` sets `port-priority 100` on `1/0/3` and `200` on `1/0/4` (leaving `1/0/1–2` at default `32768`), while `SW-ACC-1` sets `port-priority 10` on `1/0/1–2`. Which two ports bundle `(P)` and what happens if `1/0/3` and `1/0/4` both go down?',
          a: 'Step 1 (Determine LACP Master via Lowest System ID):\n`SW-DIST-1` (`100.0200.0000.0005`) < `SW-ACC-1` (`32768.0200.0000.0011`) -> **`SW-DIST-1` decides port selection** (`SW-ACC-1`’s `port-priority 10` is ignored!).\n\nStep 2 (Sort `SW-DIST-1` members by `(port-priority, port-number)`):\n1. `Twe1/0/3` (`100.3`) -> **Bundled (`P`)**\n2. `Twe1/0/4` (`200.4`) -> **Bundled (`P`)**\n3. `Twe1/0/1` (`32768.1`) -> **Hot-Standby (`H`)**\n4. `Twe1/0/2` (`32768.2`) -> **Hot-Standby (`H`)**\n\nStep 3 (Dual Failure vs Min-Links):\n- If `1/0/3` fails alone while `1/0/1` promotes swiftly, `Po10` stays up with 2 active links (`1/0/4 + 1/0/1`).\n- If `1/0/3` and `1/0/4` fail simultaneously and `1/0/1–2` fail or cannot both come up, active links drop below `min-links 2`, putting `Port-channel10` cleanly `down` so routing fails over instead of saturating 1 link.',
          difficulty: 'Principal'
        },
        {
          q: 'Drill 4 (RBH Hash Math & Single-Flow Ceiling): You migrate a 2x 25G LACP bundle to 3x 25G (75G total) running `src-dst-ip` between a firewall (`10.1.0.1`) and 100 client IPs (`10.10.1.1–100`) over port 443. Calculate the RBH bucket split across 3 vs 4 links, and what happens to a single 30 Gbps TLS backup stream?',
          a: 'Step 1 (8-Bucket RBH Skew):\n- With **3 links**, 8 RBH buckets allocate `3 + 3 + 2` (`37.5% / 37.5% / 25%`) -> links 1 and 2 carry 50% more flow buckets than link 3.\n- With **4 links** (power of 2), 8 RBH buckets allocate `2 + 2 + 2 + 2` (`25%` each).\n\nStep 2 (VIP & Single-Flow Reality):\n- Because `src-dst-ip` hashes 100 clients against `10.1.0.1`, different client IPs spread across buckets (`src-dst-mixed-ip-port` also adds TCP source ports for single-client multi-session spread). However, a **single** 30 Gbps TLS backup TCP connection hashes to exactly ONE 25G member (`25G` max ceiling), tail-dropping ~5 Gbps regardless of 3 or 4 bundle links unless upgraded to 40G/100G.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Interactive 4-Drill STP Election, Cost & LACP Workbook Execution',
        objectives: [
          'Calculate on paper—then verify on IOS-XE CLI—the winning Root Bridge, Short-vs-Long Root Port, Sender Port-ID tiebreaker, and LACP `max-bundle` member states.',
          'Validate RBH bucket distribution across 2, 3, and 4 bundled members using `test etherchannel load-balance`.'
        ],
        steps: [
          'Drill A (BID Math): Compute effective BID (`Priority + SysIDExt + MAC`) for VLAN `120` across four switches (`4096`/`8192`/`32768`) and confirm winner via `show spanning-tree vlan 120`.',
          'Drill B (Short vs Long Cost): Predict Root Port selection on `100G+25G` vs `10G+25G` before toggling `spanning-tree pathcost method long` and verifying Cost flips from `4` (tie) to `1000` vs `2800`.',
          'Drill C (Sender Port ID): Apply `spanning-tree vlan 120 port-priority 64` on the upstream Designated switch’s higher-numbered port and verify downstream Root vs Alternate role swap in `show spanning-tree`.',
          'Drill D (LACP Master & Hash Math): Set `lacp system-priority 100` on `SW-DIST-1`, `max-bundle 2`, and conflicting `port-priority` values on both ends; inspect `show lacp internal` (`P` vs `H`), then test 3-link vs 4-link bucket distribution.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Configuring Spanning Tree Protocol (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_spanning_tree_protocol.html'
        },
        {
          label: 'Cisco Catalyst 9300 Configuring EtherChannels (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_etherchannels.html'
        },
        {
          label: 'Cisco Modeling Labs (CML) Documentation',
          url: 'https://developer.cisco.com/docs/modeling-labs/'
        }
      ]
    },
    4
  );
})();
