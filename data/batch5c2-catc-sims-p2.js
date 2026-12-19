/**
 * Batch 5C.2 Cisco Catalyst Center 4-Stage Branching Troubleshooting Scenarios (Part 2: Scenarios 141–155)
 * Covers Section 25 Incidents #16–#30:
 *   141. Device health score degradation (silent CRC uplink errors & PSU/PoE loss)
 *   142. SWIM distribution failure (flash-2: low space / WAN firewall SCP/HTTPS drop)
 *   143. SWIM activation failure (legacy Bundle mode / uncommitted prior pkg / abort)
 *   144. Incomplete device reconnection post-SWIM (OOB Scenario A: OS up, uplink/SFP broke)
 *   145. Post-upgrade routing & L2 parity regression (Post-check Failed while mgmt up)
 *   146. Template configuration mismatch / Jinja2 missing uplink guard
 *   147. PnP onboarding failure (Option 43 / CA trust / serial claim mismatch)
 *   148. Incorrect topology caused by stale LLDP / one-sided duplex mismatch
 *   149. Network compliance false positive / weak baseline rule oversight
 *   150. Failed integration with external NetBox inventory (partial data wipe hazard)
 *   151. Scheduled Automation+Assurance backup failure (NFS permissions / disk full)
 *   152. Certificate expiration breaks Catalyst Center API + ISE pxGrid simultaneously
 *   153. Internal DNS dependency outage stalls webhooks, ISE & NTP FQDN resolution
 *   154. NTP synchronization drift breaks JWT tokens, certificates & timeline sync
 *   155. Multisite maintenance collision inside regional blackout/freeze window
 *
 * Strictly synthetic RFC 5737 / lab documentation IPv4 ranges; 100% offline-compatible.
 */
(() => {
  'use strict';

  const scenarios = (window.TSHOOT_SIM_SCENARIOS ??= []);

  const makeScenario = (cfg) => ({
    id: cfg.id,
    title: cfg.title,
    severity: cfg.severity,
    vendorDomain: cfg.vendorDomain,
    stage1: cfg.stage1,
    stage2Probes: cfg.stage2Probes,
    stage3Hypotheses: cfg.stage3Hypotheses,
    stage4Remediation: cfg.stage4Remediation
  });

  const batch5c2Part2 = [
    // 141. Device health score degradation
    makeScenario({
      id: 'catc-sim-health-score-degrade',
      title: 'Abrupt Device Health Score Drop (`10 -> 4`) Traces to Uplink Optical CRC Errors & Lost PSU',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst Center Assurance / Physical Layer & Power Forensics',
      stage1: {
        ticketSummary:
          'Distribution switch `BE-S03-ACC05` (`10.246.3.15`) dropped from Health Score `10` to `4` in Assurance (`Critical Data Plane / Availability`). Ping times look normal, so NOC is unsure whether this is a false alarm or imminent IDF crash.',
        reportedTopology:
          '`BE-S03-ACC05` (`Catalyst 9300-48P` Stack) -> `Te1/1/1 & Te2/1/1 Port-Channel 1` -> `BE-S03-CORE01`.',
        initialConstraints:
          'Inspect hardware power, environmental, and optical DOM layers cleanly before pulling users off active ports.'
      },
      stage2Probes: [
        {
          id: 'catc141-probe-hw',
          label: 'Inspect Device 360 Health Issue breakdown + CLI `show interfaces Po1`, `show interfaces Te1/1/1 transceiver detail`, and `show env power`',
          command:
            'show interfaces Te1/1/1 counters errors\nshow interfaces Te1/1/1 transceiver detail\nshow environment power all',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CatC Issue 1: Link Error Rate High on Te1/1/1 (CRC errors climbing 450/min) | Rx Power: -16.8 dBm (LOW ALARM threshold -14.0 dBm!)\n' +
            'CatC Issue 2: Power Supply 1B Fault / Lost AC Input (StackPower now running single-PSU N+0 for 44 PoE+ APs!)\n' +
            'Reason ping survived: EtherChannel Po1 LACP still carries traffic across healthy leg Te2/1/1 while Te1/1/1 drops 35% of frames!',
          analysis:
            'High-signal isolation (+2 min MTTR): Ping masked a dual physical fault—dirty/failing optical fiber on `Te1/1/1` (`-16.8 dBm` RX, CRC storms) PLUS failed PSU leaving PoE APs exposed on single power!'
        },
        {
          id: 'catc141-probe-reload',
          label: 'Reboot `BE-S03-ACC05` immediately from GUI',
          command: 'reload',
          signal: 'low',
          mttrDeltaMin: 12,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Reboot caused 8-minute outage; CRC errors on Te1/1/1 and PSU Fault remain identically bad after boot!',
          analysis:
            'Unhelpful & disruptive (+12 min MTTR): Software reload never fixes a failing optical transceiver/dirty LC patch cord or dead hardware PSU.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc141-hyp-1',
          label: 'Degraded optical Rx (`-16.8 dBm`) causing massive CRC drops on `Te1/1/1` AND a failed Power Supply (`PSU 1B`) reduced availability headroom simultaneously (`Health 10 -> 4`), while `Te2/1/1` kept ICMP alive.',
          isCorrect: true,
          feedback:
            'Confirmed: Device 360 correlated physical L1 optic degradation + hardware PSU alert before total closet failure.'
        },
        {
          id: 'catc141-hyp-2',
          label: 'OSPF Dead timer misconfiguration caused transient routing churn.',
          isCorrect: false,
          feedback:
            'Disproved: physical transceiver Rx power (`-16.8 dBm`) and PSU fault directly reflect hardware degradation.'
        },
        {
          id: 'catc141-hyp-3',
          label: 'Assurance CPU metrics always drop scores randomly on Mondays.',
          isCorrect: false,
          feedback:
            'Disproved: concrete `CRC` counters and `PSU` hardware traps drove the score down.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc141-act-safe',
            label: 'Admin-shut ONLY degraded `Te1/1/1` cleanly inside `Po1` first (stopping packet blackholing onto the failing fiber leg immediately!), dispatch hands to inspect/clean LC fiber + replace SFP+/PSU 1B, verify Rx `>= -6 dBm` and `0` incrementing CRCs before `no shut`, and confirm Health returns `10`.',
            isSafe: true,
            feedback:
              'Correct surgical remediation: isolating the degraded Po1 member instantaneously eliminates packet loss onto `Te2/1/1` while sparing physical disruption until replacement parts arrive.'
          },
          {
            id: 'catc141-act-no-po',
            label: 'Delete `interface Port-channel 1` globally.',
            isSafe: false,
            feedback:
              'Cuts BOTH uplinks immediately and severs the entire floor!'
          },
          {
            id: 'catc141-act-ignore',
            label: 'Ignore Assurance score `4` because users haven’t flooded Helpdesk yet.',
            isSafe: false,
            feedback:
              'Leaves site running zero power redundancy (`N+0`) and actively corrupting frames across half the LACP hash!'
          }
        ],
        preconditions: [
          'Verify `Te2/1/1` is actively `Bundled (P)` and clean (`0` CRCs, healthy DOM Rx) BEFORE shutting `Te1/1/1`.',
          'Prepare spare compatible Cisco SFP-10G optic + PSU before field window.'
        ],
        riskWarning:
          'Never shut an EtherChannel leg without first confirming the surviving link’s operational `(P)` status and optical DOM health in `show etherchannel summary`!',
        fixCommands:
          '! Step 1 (Confirm surviving link Te2/1/1 healthy first): show etherchannel summary; show int Te2/1/1 transceiver\n' +
          '! Step 2 (Isolate degraded optical leg cleanly with zero blackout):\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/1/1\n' +
          '  shutdown\n' +
          '! Step 3 (After fiber cleaning/SFP+ & PSU replacement): no shutdown -> verify 0 CRCs & 2/2 PSUs OK',
        rollbackCommands:
          'configure terminal\n interface TenGigabitEthernet1/1/1\n  no shutdown',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Te1/1/1 Rx Power: -2.1 dBm (Normal) | CRC increments: 0 over 15 min | show env power: Switch 1A/1B GOOD.\n' +
          'Assurance Device Health Score recovers 4 -> 10.',
        preventionSummary:
          'Configure P1/P2 event alerts on optical DOM thresholds (`Rx < -12 dBm`), rising CRC rates, and PSU redundancy loss to catch failing hardware proactively.'
      }
    }),

    // 142. SWIM distribution failure
    makeScenario({
      id: 'catc-sim-swim-dist-fail',
      title: 'SWIM Distribution Fails Pre-Reload Across Stack Switches Due to `flash-2:` Starvation & FW Drop',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst Center SWIM Distribution / IOS-XE Flash Storage',
      stage1: {
        ticketSummary:
          'Staged daytime SWIM Distribution (`cat9k_iosxe.17.12.04.SPA.bin`, `1.24 GB`) failed on 14 remote switches in `IT-S02` with `Distribution Failed`. Operators panic thinking switches already rebooted or corrupted firmware.',
        reportedTopology:
          '`CatC SWIM Repo` -> `100 Mbps WAN + Firewall` -> `IT-S02` (`14x Catalyst 9300-48P` 3-member stacks).',
        initialConstraints:
          'Do NOT disrupt daytime plant operations (`Distribution Failed` = 0 traffic impact); remediate flash/firewall prerequisites safely ahead of maintenance night.'
      },
      stage2Probes: [
        {
          id: 'catc142-probe-swim-error',
          label: 'Inspect SWIM task failure messages, `dir all-filesystems` per stack member, and WAN firewall SCP/HTTPS logs',
          command:
            'dir all-filesystems | include Directory|bytes free\nshow install summary\n! Plus CatC SWIM Task Detail (`Distribution Failed` reason)',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CatC Failure A (10 switches): "Insufficient free space on flash-2: (only 1.4 GB free vs >= 3.1 GB [2.5x] required); flash-1: had 4.1 GB free!"\n' +
            'CatC Failure B (4 switches): "SCP/HTTPS image pull from Enterprise VIP 10.255.10.50 TCP/443 & 2222 timed out at WAN firewall (`IT-S02-FW`)!"\n' +
            'Traffic forwarding on all 14 switches is 100% undisturbed.',
          analysis:
            'High-signal root causes (+3 min MTTR): Two classic pre-reload blockers—(1) `flash-2:` on member 2 lacked `2.5x` space (`~3.1 GB`) due to unpurged old `.pkg` and crashinfo files, and (2) `IT-S02-FW` dropped HTTPS/SCP pull channels!'
        },
        {
          id: 'catc142-probe-activate',
          label: 'Attempt to bypass Distribution and trigger SWIM Activation anyway',
          command: 'POST /dna/intent/api/v1/image/activation/device',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Blocked cleanly by SWIM FSM rules: Activation cannot run on `Distribution Failed` devices without verified Golden image staged.',
          analysis:
            'Unhelpful attempt (+6 min MTTR): Cannot activate an image that isn’t present or SHA-512 verified on switch flash.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc142-hyp-1',
          label: '`flash-2:` stack member storage shortage (`< 2.5x` free bytes) and WAN firewall blocking controller-to-switch SCP/HTTPS image transport caused `Distribution Failed` cleanly pre-reload.',
          isCorrect: true,
          feedback:
            'Confirmed: inspecting `all-filesystems` caught asymmetric `flash-2:` bloat hidden from `flash-1:` alongside the `IT-S02-FW` port drop.'
        },
        {
          id: 'catc142-hyp-2',
          label: 'Catalyst 9300 stacks cannot be upgraded via Catalyst Center SWIM.',
          isCorrect: false,
          feedback:
            'Disproved: stacks upgrade natively once EVERY member meets `>= 2.5x` free flash and HTTPS/SCP paths are open.'
        },
        {
          id: 'catc142-hyp-3',
          label: 'All 14 switches crashed into ROMMON during daytime.',
          isCorrect: false,
          feedback:
            'Disproved: `Distribution Failed` never modifies boot pointers or initiates reload.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc142-act-safe',
            label: 'Confirm running version is safely committed (`show install summary == C`), reclaim space cleanly across all members via `install remove inactive` and stale `crashinfo:` pruning, open documented SCP/HTTPS SWIM pull path on `IT-S02-FW`, re-run readiness check (`>=2.5x` free per member), and re-stage Distribution during off-peak daytime.',
            isSafe: true,
            feedback:
              'Correct safe fix: reclaims megabytes/gigabytes safely across ALL stack members (`flash-1..N`) without interrupting live traffic.'
          },
          {
            id: 'catc142-act-delete-boot',
            label: 'Run `delete /force flash-2:packages.conf` to make free disk space fast.',
            isSafe: false,
            feedback:
              'Catastrophic mistake: deleting active `packages.conf` will drop Switch #2 into ROMMON on next power cycle!'
          },
          {
            id: 'catc142-act-1000-parallel',
            label: 'Force parallel unthrottled SCP across all 14 switches over the 100 Mbps WAN link during peak shift.',
            isSafe: false,
            feedback:
              'Floods plant WAN ERP/VoIP traffic cleanly preventable with `<= 2` concurrent transfers per site & QoS shaping.'
          }
        ],
        preconditions: [
          'Confirm no `U` (Uncommitted) packages exist via `show install summary` BEFORE running `install remove inactive` (`zero` disruption when cleanly removing older unreferenced `.pkg` files).',
          'Re-verify `>= 2.5x` image size free per stack member.'
        ],
        riskWarning:
          'Always verify `show install summary` (`State == C`) and NEVER blindly `delete` active `.pkg` or `packages.conf` files listed in currently running software!',
        fixCommands:
          '! Step 1 (Confirm safe cleanup candidate files across EVERY member):\n' +
          'show install summary\n' +
          'install remove inactive\n' +
          'dir all-filesystems | include Directory|bytes free\n' +
          '! Step 2 (After IT-S02-FW permits HTTPS/SCP SWIM channel -> Re-run Distribution cleanly)',
        rollbackCommands:
          '! Distribution failure requires 0 switch rollback since boot variables remained untouched; simply abort/reschedule Distribution task cleanly.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'flash-1: 3.9 GB free, flash-2: 3.6 GB free, flash-3: 4.0 GB free (>= 2.5x 1.24 GB!) -> SWIM Distribution completes `Distributed (SHA-512 Verified)` cleanly.',
        preventionSummary:
          'Automate pre-SWIM stack readiness audits (`labs/catc-swim-readiness-engine/`) scanning EVERY stack member (`flash-1..N`), ROMMON parity, and firewall transport paths days before staging.'
      }
    }),

    // 143. SWIM activation failure
    makeScenario({
      id: 'catc-sim-swim-activate-fail',
      title: 'SWIM Activation Aborts cleanly Due to Legacy `BUNDLE` Boot Mode & Uncommitted Install State',
      severity: 'P2 - High',
      vendorDomain: 'Cisco IOS-XE Install vs Bundle Mode / SWIM Activation',
      stage1: {
        ticketSummary:
          'During Saturday maintenance window in `ES-S01`, 6 switches completed Distribution cleanly, yet SWIM Activation immediately throws `Activation Failed` on switches #4 and #5 (`C9300` closets) before reload.',
        reportedTopology:
          '`ES-S01-ACC04` & `ES-S01-ACC05` -> `CatC SWIM Activation Wave 1`.',
        initialConstraints:
          'Do not skip pre-checks by forcing unsafe CLI reboots while switches are still booting `.bin` Bundle mode or hold uncommitted installs.'
      },
      stage2Probes: [
        {
          id: 'catc143-probe-mode',
          label: 'Check `show version | include Mode`, `show boot`, and `show install summary` on failing switches',
          command:
            'show version | include INSTALL|BUNDLE\nshow boot\nshow install summary',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ES-S01-ACC04# show version -> System Image: flash:cat9k_iosxe.17.06.05.SPA.bin  Mode: BUNDLE!!\n' +
            'show boot -> BOOT variable = flash:cat9k_iosxe.17.06.05.SPA.bin;\n' +
            'ES-S01-ACC05# show install summary -> IMG U 17.09.04a (Activated, NEVER Committed!!)',
          analysis:
            'High-signal root isolation (+2 min MTTR): ACC04 was stuck booting legacy monolithic `BUNDLE` `.bin` mode (which fails SWIM `Install` activation preconditions!), while ACC05 had an uncommitted `U` prior install!'
        },
        {
          id: 'catc143-probe-mtu',
          label: 'Check interface OSPF MTU on uplinks',
          command: 'show ip ospf interface Gi1/1/1 | include MTU',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'OSPF MTU 1500 FULL.',
          analysis:
            'Low-signal probe (+5 min MTTR): Activation pre-check stopped locally inside IOS-XE install state checks prior to any network reload.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc143-hyp-1',
          label: 'ACC04 boots legacy `BUNDLE` mode (`.SPA.bin` boot pointer) and ACC05 holds an uncommitted `U` prior install—both violating Cisco IOS-XE `Install Mode` preconditions for SWIM activation.',
          isCorrect: true,
          feedback:
            'Confirmed: Catalyst Center SWIM requires committed `Install` mode (`packages.conf`).'
        },
        {
          id: 'catc143-hyp-2',
          label: 'Catalyst 9300 ran out of Smart Licensing tokens mid-activation.',
          isCorrect: false,
          feedback:
            'Disproved: Smart Licensing doesn’t reject SWIM `install add/activate` pre-checks.'
        },
        {
          id: 'catc143-hyp-3',
          label: 'Controller image checksum shifted inside PostgreSQL.',
          isCorrect: false,
          feedback:
            'Disproved: Distribution SHA-512 passed cleanly; CLI `show version` / `show install summary` directly pinpointed BUNDLE and uncommitted modes.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc143-act-safe',
            label: 'On ACC05, verify health and run `install commit` so prior `17.9.4a` commits cleanly. On ACC04, run pre-window conversion to `Install` mode (`install add file flash:cat9k_iosxe.17.12.04.SPA.bin activate commit` + set `boot system flash:packages.conf` + `wr mem`) inside approved reload window, then re-sync Catalyst Center (`Managed`, `INSTALL`).',
            isSafe: true,
            feedback:
              'Correct Cisco-documented remediation: aligns both switches to `Install` mode (`packages.conf` + `State C`) safely.'
          },
          {
            id: 'catc143-act-erase-boot',
            label: 'Run `no boot system` on ACC04 and leave `wr mem` out so it guesses next boot.',
            isSafe: false,
            feedback:
              'Dangerous hazard: missing `boot system flash:packages.conf` + unsaved startup config risks dropping to wrong boot or ROMMON.'
          },
          {
            id: 'catc143-act-skip-commit',
            label: 'Leave ACC05 uncommitted forever and ignore future SWIM campaigns.',
            isSafe: false,
            feedback:
              'Leaves ACC05 blocked from any automated security patching!'
          }
        ],
        preconditions: [
          'Confirm `config-register 0x102` and `no boot manual` (`show boot`) before reloading converted BUNDLE switches.',
          'Save config cleanly (`copy running-config startup-config`) pre/post conversion.'
        ],
        riskWarning:
          'Converting a `BUNDLE` switch to `Install` mode triggers a controlled reload to unpack `.pkg` bundles—never execute mid-business shift without approved window!',
        fixCommands:
          '! ACC05 (Commit existing healthy install):\n' +
          'install commit\n' +
          '! ACC04 (In approved reload window — convert BUNDLE -> INSTALL directly to Golden 17.12.04):\n' +
          'configure terminal\n no boot system\n boot system flash:packages.conf\nend\nwrite memory\n' +
          'install add file flash:cat9k_iosxe.17.12.04.SPA.bin activate commit',
        rollbackCommands:
          'Prior to ACC04 activation: leave existing `BOOT` pointer unchanged with zero reload. If converted install fails post-check, set `boot system flash:cat9k_iosxe.17.06.05.SPA.bin`, save, and reload cleanly.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'show version | include Mode -> INSTALL | BOOT variable -> flash:packages.conf | show install summary -> 17.12.04 State: C.',
        preventionSummary:
          'Audit every fleet switch for `mode == INSTALL` and `uncommitted_pkg == False` inside automated SWIM Readiness gates days before maintenance windows.'
      }
    }),

    // 144. Incomplete device reconnection (OOB Scenario A)
    makeScenario({
      id: 'catc-sim-incomplete-reconnect',
      title: 'Switch Stuck in `Reconnection Pending` After SWIM Activation (`Scenario A`: OS Up, Uplink/SFP Broke)',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst Center SWIM / Post-Reload Reconnection Triage',
      stage1: {
        ticketSummary:
          'Switch `NL-S04-ACC03` (`10.247.4.13`, Catalyst 9300X) entered SWIM Activation 22 minutes ago and is now stuck in `Reconnection Pending` (`Timeout`) inside Catalyst Center. Engineers fear the stack bricked into ROMMON!',
        reportedTopology:
          '`NL-S04-ACC03` (25G SFP28 Uplinks `Twe1/1/1 & Twe2/1/1 Po1` -> `C9500-Core`) + OOB Cellular Console (`ttyS0`).',
        initialConstraints:
          'Connect to OOB console BEFORE triggering any physical power cycle or blind `Activation Retry`!'
      },
      stage2Probes: [
        {
          id: 'catc144-probe-oob',
          label: 'Inspect via OOB serial console: `show version`, `show etherchannel summary`, `show int status`, and `show logging`',
          command:
            'show version | include IOS XE|uptime\nshow etherchannel summary\nshow interfaces Twe1/1/1 status\nshow logging | include FEC|TRANSCEIVER|ERRDISABLE|LACP',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence — OOB Serial Console)\n' +
            'NL-S04-ACC03# show version -> Cisco IOS XE Software, Version 17.12.04 (Switch booted cleanly! NOT in ROMMON!)\n' +
            'show interfaces Twe1/1/1 status -> notconnect (25G third-party/older optic!)\n' +
            'show logging -> %TRANSCEIVER-4-FEC_MISMATCH / 25G RS-FEC enforcement changed on 17.12.04 -> link between C9300X and C9500 won’t negotiate up without explicit `fec cl108`/`auto`!',
          analysis:
            'Critical distinction (+3 min MTTR): This is `Scenario A`—the switch did NOT crash into ROMMON! IOS-XE `17.12.4` strictly enforced 25G FEC negotiation mismatch against the far-end optic, severing `Loopback0` return reachability to Catalyst Center!'
        },
        {
          id: 'catc144-probe-powercycle',
          label: 'Tell remote warehouse guard to yank both PSU power cords immediately',
          command: '! Physical hard power loss requested',
          signal: 'low',
          mttrDeltaMin: 15,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Hard reboot repeated the exact 17.12.04 boot and hit the exact same 25G FEC notconnect failure!',
          analysis:
            'Wastes 15 min MTTR and risks filesystem damage without diagnosing the OOB console `show logging` output!'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc144-hyp-1',
          label: 'Switch booted IOS-XE `17.12.4` cleanly (`Scenario A`), yet a 25G SFP28 Forward Error Correction (`FEC`) mismatch left `Twe1/1/1` uplinks `notconnect`, trapping Catalyst Center in `Reconnection Pending`.',
          isCorrect: true,
          feedback:
            'Confirmed via OOB console: OS is running at privileged `#` prompt (`17.12.04`) and `%TRANSCEIVER` / `notconnect` identifies exact uplink recovery path.'
        },
        {
          id: 'catc144-hyp-2',
          label: 'StackWise `V-Mismatch` erased startup configuration.',
          isCorrect: false,
          feedback:
            'Disproved: OOB CLI prompt displays full hostname `NL-S04-ACC03#` and intact startup interfaces.'
        },
        {
          id: 'catc144-hyp-3',
          label: 'DHCP management lease pool on Catalyst Center itself ran out.',
          isCorrect: false,
          feedback:
            'Disproved: `Loopback0` uses static addressing; L1 uplink failed to establish carrier.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc144-act-safe',
            label: 'Halt remaining SWIM waves immediately (Stop Condition!). Over OOB console on `NL-S04-ACC03`, align supported 25G optic `fec` parameter (`auto`/`cl108` matching `C9500-Core` peer) or verify Cisco-supported SFP28 optic pairing (`show int transceiver`); once uplinks restore `Po1 (SU)` and `10.255.10.50` pings cleanly, trigger Catalyst Center `Sync` (`Reconnection Pending -> Managed`).',
            isSafe: true,
            feedback:
              'Correct surgical OOB recovery: brings the entire closet online on `17.12.4` in under 3 minutes cleanly without unnecessary ROMMON rollbacks or risky power yanks.'
          },
          {
            id: 'catc144-act-retry-swim',
            label: 'Click Retry Activation blindly in Catalyst Center UI.',
            isSafe: false,
            feedback:
              'Impossible: Catalyst Center cannot even reach `10.247.4.13` over IP right now!'
          },
          {
            id: 'catc144-act-switch-bin',
            label: 'Ignore `Twe1/1/1` notconnect and wipe flash via ROMMON TFTP.',
            isSafe: false,
            feedback:
              'Massively slower (`30–60+ min` over slow console/TFTP) when IOS-XE already booted normally and just needed optic FEC alignment (or rollback).'
          }
        ],
        preconditions: [
          'Verify remote OOB console reachability (`Opengear/LTE` terminal server) on every wave site PRIOR to activating upgrades.',
          'Hold remaining 25G switches sharing the identical PID/SFP28 optics until root optic behavior is confirmed.'
        ],
        riskWarning:
          'Never skip testing physical 10G/25G SFP/SFP28 interoperability against target IOS-XE releases in a Canary/Pilot site—newer firmware versions tighten optical DOM and RS-FEC negotiation rules!',
        fixCommands:
          '! Step 1 (Over OOB Console on NL-S04-ACC03 — match C9500-Core peer 25G FEC mode):\n' +
          'configure terminal\n' +
          ' interface range TwentyFiveGigE1/1/1, TwentyFiveGigE2/1/1\n' +
          '  fec auto\n' +
          'end\n' +
          '! (Fallback if peer hardware requires rollback instead of FEC tune: `install rollback to-committed`)\n' +
          'show etherchannel summary\n' +
          'ping 10.255.10.50 source Loopback0',
        rollbackCommands:
          'If FEC alignment cannot bring certified link up within 10 min -> execute `install rollback to-committed` (or `boot` prior `packages.conf`) via OOB console cleanly back to previous working IOS-XE.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'NL-S04-ACC03# show etherchannel summary -> Po1(SU) Twe1/1/1(P) Twe2/1/1(P)\n' +
          'CatC Inventory Sync -> Reconnection Pending resolves to `Managed`, version `17.12.4`.',
        preventionSummary:
          'Always verify SFP/SFP28 part numbers against target IOS-XE release notes in Canary sites, mandate active OOB console coverage, and train engineers on Scenario A (OS up) vs Scenario B (ROMMON) triage.'
      }
    }),

    // 145. Post-upgrade routing failure
    makeScenario({
      id: 'catc-sim-post-upgrade-routing-loss',
      title: '`Post-check Failed` After Upgrade: Management Ping Responds Yet OSPF/BGP Downstream Transit Broke',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE Upgrade / Post-Check Validation',
      stage1: {
        ticketSummary:
          'Core switch `DE-S02-CORE01` (`10.242.2.1`) returned cleanly to `Managed` after SWIM upgrade, yet Plant 2 production cannot reach HQ DC subnets (`10.250.0.0/16`) and automated post-check flagged `Post-check Failed`.',
        reportedTopology:
          '`DE-S02-CORE01` (SVL Pair -> OOB Mgmt + WAN Router BGP/OSPF) -> `HQ DC`.',
        initialConstraints:
          'Isolate routing/L2 regression fast via OOB/SSH parity diff (`pre vs post`); do not mark SWIM complete with failing routing checks.'
      },
      stage2Probes: [
        {
          id: 'catc145-probe-routing',
          label: 'Compare pre/post snapshots: `show ip ospf neighbor`, `show bgp ipv4 unicast summary`, `show etherchannel`, and `show int status | i err`',
          command:
            'show ip ospf neighbor\nshow ip bgp summary\nshow etherchannel summary\nshow interfaces status | include err-disabled|suspended',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Mgmt reaches CatC via OOB/dedicated Mgmt interface cleanly (`Managed`), YET:\n' +
            'show ip ospf neighbor -> WAN-CORE peering interface Hu1/0/5 stuck in `EXSTART / EXCHANGE` (MTU mismatch or unrecognized `mtu 9216` vs peer `1500` after post-upgrade template/SVI diff)!\n' +
            'Pre-upgrade baseline had `2` OSPF FULL neighbors; Post-upgrade has `1` FULL + `1` stuck EXSTART!',
          analysis:
            'High-signal diff (+2 min MTTR): Switch came online cleanly over management/secondary leg (`Managed`), yet primary WAN OSPF peering dropped into `EXSTART` (`Post-check Failed`)—blackholing production DC transit!'
        },
        {
          id: 'catc145-probe-dhcp-helper',
          label: 'Toggle `ip helper-address` on access user VLANs',
          command: 'show ip interface Vlan10 | include Helper',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'PCs have valid local IPs; traffic fails crossing WAN toward DC `10.250.0.0/16`.',
          analysis:
            'Low-signal probe (+6 min MTTR): Local DHCP works; failure sits squarely at OSPF WAN peering.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc145-hyp-1',
          label: 'The core switch came up cleanly on management (`Managed`), yet OSPF peering toward WAN dropped to `EXSTART` (`system mtu`/L3 MTU alignment issue post-reload), caught strictly by post-upgrade routing parity checks (`Post-check Failed`).',
          isCorrect: true,
          feedback:
            'Confirmed: pre/post OSPF parity diff exposed `EXSTART` MTU mismatch immediately while generic ICMP/Managed status stayed misleadingly green.'
        },
        {
          id: 'catc145-hyp-2',
          label: 'SNMPv3 trap timer caused packet loss to HQ.',
          isCorrect: false,
          feedback:
            'Disproved: L3 forwarding requires OSPF `FULL` adjacencies to learn `10.250.0.0/16`.'
        },
        {
          id: 'catc145-hyp-3',
          label: 'Catalyst 9500 StackWise Virtual split brain occurred simultaneously.',
          isCorrect: false,
          feedback:
            'Disproved: SVL status healthy; fault is explicitly `EXSTART` MTU mismatch on `Hu1/0/5`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc145-act-safe',
            label: 'Inspect `show ip ospf interface Hu1/0/5` vs WAN peer interface MTU, align `ip mtu` cleanly (`1500` or matching `9000` jumbo per pre-upgrade snapshot) so OSPF transitions immediately to `FULL`, re-run full automated pre/post routing parity checks, and hold SWIM state in clean verification until `100% FULL`.',
            isSafe: true,
            feedback:
              'Correct targeted repair: resolves OSPF `EXSTART` root cause in seconds without unnecessarily rolling back or reloading the core switch.'
          },
          {
            id: 'catc145-act-mtu-ignore',
            label: 'Configure `ip ospf mtu-ignore` blindly on WAN links without investigating why interface MTU changed.',
            isSafe: false,
            feedback:
              'Masks underlying L3 MTU mismatch, creating silent large-packet TCP/TLS blackholing over the WAN later!'
          },
          {
            id: 'catc145-act-signoff',
            label: 'Mark maintenance complete because Catalyst Center UI shows `Managed`.',
            isSafe: false,
            feedback:
              'Abandoned production outage: 100% of Plant 2 stays cut off from HQ DC!'
          }
        ],
        preconditions: [
          'Save full `show ip ospf neighbor`, `show ip bgp summary`, `show interfaces`, and `show etherchannel` outputs BEFORE every upgrade.',
          'Check actual end-to-end DF ping (`ping 10.254.2.1 size 1500 df-bit`) rather than forcing `mtu-ignore`.'
        ],
        riskWarning:
          'Using `ip ospf mtu-ignore` to force OSPF `FULL` across mismatched physical MTUs allows routing to converge while silently blackholing large TLS/database packets!',
        fixCommands:
          '! Inspect interface MTU alignment vs peer:\n' +
          'show ip ospf interface Hu1/0/5 | include MTU\n' +
          'configure terminal\n' +
          ' interface HundredGigE1/0/5\n' +
          '  ip mtu 1500   ! Match verified WAN peer MTU (and test DF ping!)\n' +
          'end\n' +
          'show ip ospf neighbor\n' +
          'ping 10.254.2.2 size 1500 df-bit',
        rollbackCommands:
          'If OS regression persists across interfaces or control plane fails -> execute `install rollback to-committed` during remaining change window.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'show ip ospf neighbor -> Hu1/0/5 FULL/  (uptime clean, 10.250.0.0/16 routes restored in RIB/CEF)\n' +
          'Post-check diff returns 0 missing neighbors & 0 interface drops.',
        preventionSummary:
          'Mandate automated Command Runner / Python pre-vs-post diffs verifying OSPF/BGP states, EtherChannel `(P)` count, STP roots, and DF MTU pings after every SWIM activation.'
      }
    }),

    // 146. Template configuration mismatch
    makeScenario({
      id: 'catc-sim-template-mismatch',
      title: 'Unconstrained Jinja2 Port Loop Almost Strips Uplinks & Causes Provisioning Drift',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst Center Template Editor (Jinja2 / Velocity)',
      stage1: {
        ticketSummary:
          'An engineer deployed a standardized Jinja2 template configuring `switchport mode access` and `spanning-tree bpduguard enable` to test switch `UK-S03-ACC02`, immediately dropping its fiber uplink `TenGigabitEthernet1/1/1` (`err-disabled`)!',
        reportedTopology:
          '`UK-S03-ACC02` (`C9300-48P`) -> Uplink `Te1/1/1` Trunk -> `Core`.',
        initialConstraints:
          'Recover `UK-S03-ACC02` safely and fix Jinja2 template preconditions so uplink trunks can NEVER be touched by access port loops.'
      },
      stage2Probes: [
        {
          id: 'catc146-probe-jinja-diff',
          label: 'Inspect rendered Template Preview CLI commands and switch `show interfaces status` / `show archive config differences`',
          command:
            'show interfaces Te1/1/1 status\nshow running-config interface Te1/1/1\nshow logging | include BPDUGUARD|TRUNK',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Bad Jinja2 code pushed: `{% for port in __interface %}` WITHOUT checking port speed/uplink or tag! Rendered CLI pushed `switchport mode access` + `spanning-tree bpduguard enable` straight onto uplink `Te1/1/1` -> Switch received BPDU from Core -> err-disabled `Te1/1/1` immediately!\n' +
            'Archive checkpoint BEFORE push exists at `flash:pre-tpl-push.cfg`!',
          analysis:
            'High-signal isolation (+2 min MTTR): The template loop iterated blindly over ALL interfaces including 10G fiber uplink modules (`1/1/*`) without uplink filtering or diff review!'
        },
        {
          id: 'catc146-probe-clear-cdp',
          label: 'Delete all `NetFlow` collectors on the switch',
          command: 'show flow monitor',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Unrelated telemetry configs.',
          analysis:
            'Low-signal probe (+7 min MTTR): Outage was directly induced by unguarded `switchport mode access` + `bpduguard` applied onto fiber uplink `Te1/1/1`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc146-hyp-1',
          label: 'Missing interface filter guards in Jinja2 applied access-port `switchport mode access` + `bpduguard enable` directly onto `Te1/1/1` uplink trunk, immediately triggering `BPDU Guard` `err-disable`.',
          isCorrect: true,
          feedback:
            'Confirmed: unguarded `for` loop matched module 1 uplink ports alongside 1G access ports, and preview diff was skipped.'
        },
        {
          id: 'catc146-hyp-2',
          label: 'Jinja2 syntax breaks SSH RSA keys on Catalyst 9300.',
          isCorrect: false,
          feedback:
            'Disproved: SSH works via OOB; uplink `Te1/1/1` explicitly err-disabled due to `bpduguard`.'
        },
        {
          id: 'catc146-hyp-3',
          label: 'Apache Velocity automatically blocks Jinja2 files on C9300.',
          isCorrect: false,
          feedback:
            'Disproved: Catalyst Center renders Jinja2 natively when template language is set to Jinja2.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc146-act-safe',
            label: 'Restore `UK-S03-ACC02` immediately over OOB via `configure replace flash:pre-tpl-push.cfg force` (or revert `Te1/1/1` trunk + `shut/no shut`), lock template into Draft, add mandatory uplink guard (`{% if "/0/" in p.portName and not p.portName.startswith("Te1/1/") %}` / explicit `TRUNK` skip + `Port-Channel` check), test Preview Diff across mixed PIDs (`C9200`/`C9300`), and pilot 1 lab switch cleanly.',
            isSafe: true,
            feedback:
              'Correct atomic remediation: restores clean trunk immediately and builds unbreakable uplink exclusions into template logic.'
          },
          {
            id: 'catc146-act-disable-bpdu',
            label: 'Globally run `no spanning-tree portfast bpduguard default` across all campuses.',
            isSafe: false,
            feedback:
              'Removes L2 loop protection from user wall jacks while failing to restore `switchport mode trunk` on `Te1/1/1`!'
          },
          {
            id: 'catc146-act-push-again',
            label: 'Re-push the same template to 20 other switches hoping it skips `Te1/1/1`.',
            isSafe: false,
            feedback:
              'Creates a 20-closet outage across the plant!'
          }
        ],
        preconditions: [
          'Always snapshot switch config (`archive` / `copy run flash:`) ahead of any new Day-N template pilot.',
          'Review exact rendered CLI output inside **Template Preview** against every target switch PID (`C9200`, `C9300X`, `C9500`).'
        ],
        riskWarning:
          'Never push dynamic interface-loop templates (`Jinja2`/`Velocity`) across mixed switch platforms without verifying BOTH module interface names (`Gi1/0/*` vs `Te1/1/*` vs `Twe1/0/*`) AND mandatory **Preview Diff** inspection!',
        fixCommands:
          '! Step 1 (Atomic Rollback via OOB on UK-S03-ACC02):\n' +
          'configure replace flash:pre-tpl-push.cfg force\n' +
          '! Step 2 (Fixed Jinja2 Guard Logic):\n' +
          '{% for intf in access_interfaces if "/0/" in intf.name and "UPLINK" not in (intf.desc or "").upper() %}\n' +
          'interface {{ intf.name }}\n' +
          ' switchport access vlan {{ data_vlan }}\n' +
          ' spanning-tree bpduguard enable\n' +
          '{% endfor %}',
        rollbackCommands:
          'configure replace flash:pre-tpl-push.cfg force   ! Atomic revert in < 30 seconds!',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'UK-S03-ACC02# show interfaces Te1/1/1 status -> connected trunk\n' +
          'Template Preview Diff on lab C9300 -> Te1/1/1 & Po1 100% excluded cleanly.',
        preventionSummary:
          'Enforce explicit uplink exclusions inside Jinja2 templates, automated pre-merge CI linting (`Port-Channel`/`/1/` interface guards), mandatory **Template Preview** verification, and `archive` rollback snapshots.'
      }
    }),

    // 147. PnP onboarding failure
    makeScenario({
      id: 'catc-sim-pnp-onboarding-fail',
      title: 'Zero-Touch PnP Hangs in `Unclaimed / TLS Trust Failure` on New Factory `C9300` Closet',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst Center Plug and Play (PnP) / SUDI / Option 43',
      stage1: {
        ticketSummary:
          'Six factory-new `C9300-48P` switches plugged into a greenfield plant expansion boot cleanly, obtain Mgmt DHCP IP addresses, yet NEVER appear in Catalyst Center PnP queue (`Pending` / `Error`). Onsite tech awaits go-live.',
        reportedTopology:
          '`Factory-New C9300` (Zero Startup Config) -> `Staging VLAN 99 DHCP` -> `CatC Enterprise VIP 10.255.10.50:443`.',
        initialConstraints:
          'Get switches claimed via secure PnP without permanently turning off HTTPS TLS server validation or hardcoding lab shortcuts into production.'
      },
      stage2Probes: [
        {
          id: 'catc147-probe-pnp-console',
          label: 'Check switch PnP agent diagnostics (`show pnp trace`, `show ip dhcp`, `debug pnp` / Option 43 parsing) & CatC system certificate trustpool',
          command:
            'show pnp trace\nshow pnp internal errors\nshow ip interface brief | include Vlan|Ethernet',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Switch PnP Log 1: DHCP Offer received Option 43: `"5A1D;B2;K4;I10.255.10.50;J80"`  (ERROR: K4 means HTTPS yet used `D`=Debug + wrong port `J80`, AND/OR internal CA certificate not trusted without Trustpool / `K4;J443` mismatch!)\n' +
            'Switch PnP Log 2: Failed TLS verify against Enterprise VIP private Root CA (switch SUDI lacks internal corporate CA before initial PnP unless Trustpool/Public CA or signed PnP profile used!).',
          analysis:
            'High-signal pinpointing (+3 min MTTR): Option 43 carried malformed transport flags (`D`/`J80` mismatching `K4` HTTPS on `443`) AND private-CA cert trust issues blocked HTTPS PnP check-in!'
        },
        {
          id: 'catc147-probe-ise-mab',
          label: 'Search Cisco ISE Live Logs for wireless MAC auth logs',
          command: 'show authentication sessions',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Staging VLAN permits DHCP + HTTPS cleanly; switch received an IP address already.',
          analysis:
            'Low-signal probe (+6 min MTTR): L2/IP onboarding worked—PnP halted inside DHCP `Option 43` syntax & HTTPS TLS cert trust.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc147-hyp-1',
          label: 'Incorrect DHCP `Option 43` PnP tuple (`5A1N;B2;K4;I<VIP>;J443` syntax/port mismatch) plus missing Enterprise Root CA trust/serial pre-claim blocked the zero-touch HTTPS call-home.',
          isCorrect: true,
          feedback:
            'Confirmed: `show pnp trace` caught Option 43 mismatch (`J80` vs HTTPS `K4`/`443`) and private-CA TLS verification failure.'
        },
        {
          id: 'catc147-hyp-2',
          label: 'Factory switches never ship with PnP enabled out-of-the-box.',
          isCorrect: false,
          feedback:
            'Disproved: zero-config Catalyst 9000 switches run PnP Autoinstall out of the box when startup-config is absent.'
        },
        {
          id: 'catc147-hyp-3',
          label: 'IOS-XE requires OSPF enabled before DHCP Option 43 works.',
          isCorrect: false,
          feedback:
            'Disproved: PnP uses basic DHCP IP + default gateway ahead of routing.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc147-act-safe',
            label: 'Correct DHCP server Option 43 ASCII string to canonical `5A1N;B2;K4;I10.255.10.50;J443` (`K4;J443` HTTPS, never debug `D`), align Catalyst Center certificate with Cisco-trusted/SUDI-compatible or proper CA chain / documented PnP redirect posture, pre-register target serial numbers in CatC PnP Claims with clean minimal Day-0 CLI template (`SSH + Loopback0`), and renew DHCP / verify Claimed cleanly.',
            isSafe: true,
            feedback:
              'Correct zero-touch resolution: fixes Option 43 transport parameters and certificate trust cleanly while preserving Day-0 automation security.'
          },
          {
            id: 'catc147-act-telnet-pnp',
            label: 'Switch production enterprise PnP globally to unencrypted HTTP (`K1` port 80) permanently.',
            isSafe: false,
            feedback:
              'Security vulnerability: exposes initial SUDI/Day-0 CLI credential provisioning across clear HTTP.'
          },
          {
            id: 'catc147-act-full-dayn',
            label: 'Attach full Day-N 500-line ACL/QoS template directly inside the Day-0 PnP Claim.',
            isSafe: false,
            feedback:
              'High bricking risk during onboarding: massive Day-N changes mid-PnP easily sever management before full L2/L3 stabilizes.'
          }
        ],
        preconditions: [
          'Validate Option 43 string (`5A1N;B2;K4;I...;J443`) on one single bench switch before deploying across factory racks.',
          'Confirm factory serials (`FOC...`) exist accurately inside CatC PnP Device Claims -> Target Site.'
        ],
        riskWarning:
          'Keep Day-0 PnP templates strictly minimal (Mgmt IP, Loopback0, SSH/TACACS, Routing); push heavy ACL/QoS/802.1X templates afterward via staged Day-N Provisioning!',
        fixCommands:
          '! Corrected DHCP Scope Option 43 (IOS-XE DHCP Server Example):\n' +
          'ip dhcp pool PNP_STAGING\n' +
          ' option 43 ascii "5A1N;B2;K4;I10.255.10.50;J443"\n' +
          '! Bench reset sequence ONLY if re-testing a previously touched switch:\n' +
          'write erase -> delete flash:pnp* -> reload',
        rollbackCommands:
          'If remote zero-touch claim fails mid-install, apply pre-staged minimal console bootstrap safely via OOB serial and onboard via standard Discovery.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'show pnp trace -> Option 43 parsed I=10.255.10.50 J=443 -> HTTPS SUDI authenticated -> PnP State: Provisioned (Managed) in 4 min!',
        preventionSummary:
          'Standardize validated DHCP `Option 43` templates per country staging VLAN, separate minimal Day-0 vs Day-N templates, and maintain a bench pre-claim test harness.'
      }
    }),

    // 148. Incorrect topology caused by stale LLDP
    makeScenario({
      id: 'catc-sim-stale-lldp-topology',
      title: 'Topology Graph Displays Phantom Core Cross-Link & Bottleneck `100M` Trunk Due to Stale LLDP / Duplex Mismatch',
      severity: 'P3 - Medium',
      vendorDomain: 'Cisco Catalyst Center Physical Topology / CDP / LLDP Forensics',
      stage1: {
        ticketSummary:
          'Network topology visualization shows `PL-S05-ACC01` connected simultaneously to BOTH `CORE01` and an old decommissioned switch `OLD-SW99`, PLUS reports a critical `100 Mbps / Half-Duplex` bottleneck on fiber trunk `Gi1/0/24`.',
        reportedTopology:
          '`PL-S05-ACC01` <-> `CORE01` (live link) vs cached `OLD-SW99` + unmanaged fiber converter.',
        initialConstraints:
          'Separate real physical L1 duplex degradation from stale controller topology cache before pulling production cables.'
      },
      stage2Probes: [
        {
          id: 'catc148-probe-lldp',
          label: 'Check `show lldp neighbors detail`, `show cdp neighbors`, `show interfaces Gi1/0/24`, and CatC `/physical-topology` timestamps',
          command:
            'show lldp neighbors detail | include Local Intf|System Name|Time remaining\nshow interfaces GigabitEthernet1/0/24 | include line protocol|duplex|CRC\nGET /dna/intent/api/v1/topology/physical-topology',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Live Switch LLDP -> Gi1/0/24 sees CORE01 ONLY (0 entries for OLD-SW99!). OLD-SW99 in CatC topology reflects stale pre-cutover snapshot (`Sync` hadn’t updated link table).\n' +
            'HOWEVER `show interfaces Gi1/0/24` REAL output reads: `Full-duplex, 100Mb/s` (actual 100M speed negotiation mismatch on optical media converter, NOT a false UI bug!).',
          analysis:
            'Two distinct truths isolated (+2 min MTTR): `OLD-SW99` really IS a stale controller topology link resolved by resync/graph filter, whereas `100Mb/s` on `Gi1/0/24` is a REAL physical L1 media/auto-neg anomaly throttling plant traffic!'
        },
        {
          id: 'catc148-probe-bgp',
          label: 'Run `show ip bgp neighbors` on WAN router',
          command: 'show ip bgp neighbors',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'BGP WAN up; issue is strictly local L1/L2 neighbor accuracy inside `PL-S05`.',
          analysis:
            'Low-signal probe (+5 min MTTR): BGP doesn’t carry L2 CDP/LLDP neighbor adjacency data.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc148-hyp-1',
          label: 'Stale `OLD-SW99` topology edges resulted from unrefreshed link collection cache, while `100Mb/s` on `Gi1/0/24` is a real physical speed/autoneg mismatch between switch SFP and intermediate converter.',
          isCorrect: true,
          feedback:
            'Confirmed: live `show lldp` proved `OLD-SW99` absent while `show interfaces` confirmed real `100Mb/s` L1 degradation!'
        },
        {
          id: 'catc148-hyp-2',
          label: 'LLDP is always less accurate than ICMP traceroute for Layer-2 switch maps.',
          isCorrect: false,
          feedback:
            'Disproved: L2 switches do not decrement TTL for traceroute—live CDP/LLDP is mandatory alongside link-state freshness checks.'
        },
        {
          id: 'catc148-hyp-3',
          label: 'Catalyst 9300 capped all `1G` ports globally to `100M`.',
          isCorrect: false,
          feedback:
            'Disproved: only `Gi1/0/24` negotiated `100Mb/s` facing a hard-set converter.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc148-act-safe',
            label: 'Trigger targeted Inventory/Topology Resync on `PL-S05-ACC01` + `CORE01` (pruning phantom `OLD-SW99` edges cleanly); schedule short fiber converter alignment window replacing/re-setting `speed auto` symmetrically across `Gi1/0/24` + peer until `1000Mb/s Full` restores, then verify clean topology via `catc-topology-graph-builder`.',
            isSafe: true,
            feedback:
              'Correct two-step cleanup: distinguishes stale graph edges safely from real physical L1 bottlenecks.'
          },
          {
            id: 'catc148-act-hardcode-half',
            label: 'Hardcode `speed 100` & `duplex full` inside CatC templates to hide the topology warning.',
            isSafe: false,
            feedback:
              'Guarantees 10x slower throughput and invites late-collision duplex mismatch drops if peer remains `auto`!'
          },
          {
            id: 'catc148-act-lldp-off',
            label: 'Disable `lldp run` and `cdp run` globally so topology errors vanish.',
            isSafe: false,
            feedback:
              'Blinds network topology mapping, PoE negotiation (`LLDP-MED` phones), and Catalyst Center discovery!'
          }
        ],
        preconditions: [
          'Always verify `show cdp/lldp` directly on switches before tearing down suspected redundant links shown in any UI topology map.',
          'Ensure matching `auto`/`auto` negotiation rules (`IEEE 802.3ab`) at both link ends.'
        ],
        riskWarning:
          'Hardcoding `speed 1000` / `duplex full` on ONE side while the peer stays `auto` causes 1000BASE-T/converter auto-neg failures or duplex mismatch!',
        fixCommands:
          '! Step 1 (Run offline topology auditor flagging one-sided & speed mismatches):\n' +
          'python labs/catc-topology-graph-builder/test_topology_graph_builder.py -v\n' +
          '! Step 2 (Align speed negotiation cleanly inside window + CatC Resync):\n' +
          'show interfaces GigabitEthernet1/0/24 | include line protocol|duplex\n' +
          'show lldp neighbors detail | include Time remaining',
        rollbackCommands:
          'Revert interface speed/duplex setting to pre-window state (`speed 100` temporarily if legacy peer lacks auto) while scheduling converter swap.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Gi1/0/24 -> Full-duplex, 1000Mb/s, 0 late collisions / CRCs.\n' +
          'CatC Topology & Python Graph Builder -> Phantom `OLD-SW99` pruned; 0 speed/one-sided anomalies remaining.',
        preventionSummary:
          'Run automated topology anomaly audits (`labs/catc-topology-graph-builder/`) detecting one-sided CDP/LLDP edges, stale ages, and `< 1G` uplink negotiations ahead of changes.'
      }
    }),

    // 149. Network compliance false positive
    makeScenario({
      id: 'catc-sim-compliance-false-positive',
      title: 'Compliance Script Flags `100% Ready` False Green OR False-Positive Failure From Loose Banner Regex',
      severity: 'P3 - Medium',
      vendorDomain: 'Cisco Catalyst Center Compliance & Readiness Governance',
      stage1: {
        ticketSummary:
          'Engineering’s new dashboard flags `480` healthy switches as **Non-Compliant** because `ntp server 10.240.1.250` uses a site-local IP instead of one global string—AND simultaneously marks 12 uncollected/broken-stack switches as `Compliant (92%)`!',
        reportedTopology:
          '`Educational Compliance Engine` evaluating `4,000` switches across 10 countries.',
        initialConstraints:
          'Design transparent, auditable scoring criteria with ZERO fabricated magic scores and strict hard-blocker rules for critical safety checks.'
      },
      stage2Probes: [
        {
          id: 'catc149-probe-rules',
          label: 'Audit compliance rule logic: check hard-blocker exemptions, weighted score math, and regional NTP CIDR whitelist',
          command:
            'python labs/catc-multisite-config-compliance/check_compliance.py --explain\n! Check catc-tools Compliance Dashboard tab logic & false positive regex',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Bug 1 (False Positive): Rule hardcoded exact string `"ntp server 10.255.1.1"` instead of checking site-appropriate regional NTP allowlist (`DE`/`PL`/`CZ`) -> flagged 480 healthy closets red!\n' +
            'Bug 2 (Dangerous False Green): Simple average gave `92% Ready` even though `collectionStatus == Partial Collection Failure` and `flash-2: < 2.5x` failed!',
          analysis:
            'High-signal logic bug detection (+2 min MTTR): Both brittle global string comparison AND un-gated simple averaging broke trust in the compliance dashboard!'
        },
        {
          id: 'catc149-probe-syslog',
          label: 'Restart Syslog daemon on DC Splunk indexer',
          command: 'systemctl status rsyslog',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Splunk is healthy; defect lives purely inside compliance evaluator rules.',
          analysis:
            'Low-signal probe (+6 min MTTR): Compliance rule logic ignored regional hierarchy and hard preconditions.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc149-hyp-1',
          label: 'The evaluator suffered two classic compliance bugs: naive global hardcoded config regex causing 480 false positives, plus lack of hard-blocker overrides masking broken switches behind a `92%` average score.',
          isCorrect: true,
          feedback:
            'Confirmed: regional site context eliminates false positives cleanly, while hard blockers forbid marking broken stacks `Ready` regardless of numerical score.'
        },
        {
          id: 'catc149-hyp-2',
          label: 'Cisco IOS-XE drops `ntp server` from `running-config` randomly.',
          isCorrect: false,
          feedback:
            'Disproved: the regional NTP line was present cleanly (`10.240.1.250`); only the hardcoded rule refused regional IPs.'
        },
        {
          id: 'catc149-hyp-3',
          label: 'Browser JS JSON formatting corrupted percentages.',
          isCorrect: false,
          feedback:
            'Disproved: exact scoring algorithm defect caused the misleading `92% Ready` pass.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc149-act-safe',
            label: 'Parameterize compliance checks against Site/Region intended settings (`Network Settings` per country) cleanly eliminating false positives, AND add mandatory **Hard Blocker Gates** (`collectionStatus != Managed`, `<2.5x flash`, `degraded stack`) overriding any high weighted score to `Blocked / Review Required` until remediated.',
            isSafe: true,
            feedback:
              'Correct transparent governance fix: keeps compliance noise near zero while guaranteeing hard safety checks can never be averaged away.'
          },
          {
            id: 'catc149-act-remove-rules',
            label: 'Lower pass threshold from `90%` to `50%` so everything turns green automatically.',
            isSafe: false,
            feedback:
              'Defeats the entire purpose of pre-change gating and approves broken switches for night upgrades.'
          },
          {
            id: 'catc149-act-manual-waive',
            label: 'Hardcode every non-compliant switch hostname onto a permanent ignore file.',
            isSafe: false,
            feedback:
              'Accumulates technical debt invisibly until an ignored closet crashes mid-upgrade!'
          }
        ],
        preconditions: [
          'Document exact compliance formulas & weights (`40%` Collection + `30%` Flash/SWIM + `15%` HA/Redundancy + `15%` Config Hygiene) visibly to operators.',
          'Validate regional intent exceptions via offline unit tests (`labs/catc-multisite-config-compliance/`).'
        ],
        riskWarning:
          'Weighted readiness scores MUST never override single catastrophic physical preconditions (missing stack member, insufficient flash, or uncollected config)!',
        fixCommands:
          '# Validate multi-site parameterized compliance + hard-blocker assertions:\n' +
          'python labs/catc-multisite-config-compliance/test_multisite_config_compliance.py -v',
        rollbackCommands:
          'Freeze automated CAB auto-approval cleanly (`--require-manual-signoff`) while iterating compliance exception definitions.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'All 480 healthy regional closets flip COMPLIANT (0 false positives) | 12 broken-stack / <2.5x flash closets forced to BLOCKED cleanly (0 false greens!).',
        preventionSummary:
          'Evaluate compliance using site-inherited intended variables, pair transparent percentages with explicit Hard Blockers, and test rule updates offline against known good/bad fixtures.'
      }
    }),

    // 150. Failed integration with external inventory
    makeScenario({
      id: 'catc-sim-external-ssot-failure',
      title: 'Catalyst Center -> NetBox Integration Conflict Threatens Planned Plant Hardware Deletions',
      severity: 'P1 - Critical',
      vendorDomain: 'Enterprise SSOT / Catalyst Center <-> NetBox Conflict Governance',
      stage1: {
        ticketSummary:
          'During an M&A branch commissioning phase, a newly proposed NetBox sync script scanned 50 live sites (`4,000` devices) and queued **185 `DELETE` requests** against NetBox for switches not yet powered on in greenfield closets, plus `8` serial conflicts!',
        reportedTopology:
          '`NetBox v4 (Intent SSOT)` <-> `Python Reconciler` <-> `Catalyst Center (Operational State)` & `Aruba Central`.',
        initialConstraints:
          'Zero auto-deletion of Planned/Staged CMDB assets; reconcile strictly via non-destructive diff states (`in_sync`, `stale`, `missing_in_cmdb`, `rma_conflict`).'
      },
      stage2Probes: [
        {
          id: 'catc150-probe-diff',
          label: 'Inspect proposed `--dry-run` diff output, NetBox device `status` (`planned` vs `active`), and CatC completeness guard',
          command:
            'python labs/catc-netbox-reconciler/reconcile_netbox.py --input sample_input.json --dry-run',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Dry-run audit reveals:\n' +
            '- 140 NetBox entries were `status: planned` switches still in shipping crates awaiting PnP!\n' +
            '- 45 entries belonged to an `Unreachable` / `Partial Collection` region during fiber cut!\n' +
            '- 8 entries had different serials on matching hostname (`RMA serial conflict`)!\n' +
            'Naive "CatC is always right -> wipe anything missing" rule would have destroyed 185 valid NetBox IPAM/port records!',
          analysis:
            'High-signal protection (+2 min MTTR): Treating controller absence blindly as physical decommission destroys both Planned greenfield designs and switches temporarily offline during WAN cuts!'
        },
        {
          id: 'catc150-probe-restart-netbox',
          label: 'Restart NetBox PostgreSQL workers',
          command: 'systemctl restart netbox',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'NetBox DB healthy; faulty business logic inside sync policy caused unsafe DELETE queue.',
          analysis:
            'Low-signal probe (+5 min MTTR): Integration bug lives in reconciliation ownership design, not NetBox database service.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc150-hyp-1',
          label: 'Blindly treating Catalyst Center API absence as authoritative delete intent collided with NetBox `planned` greenfield racks and transient unreachable sites; non-destructive reconciliation (`--dry-run` + quarantine) prevents data loss.',
          isCorrect: true,
          feedback:
            'Confirmed: separating `Intended State` (NetBox) from `Observed State` (CatC/Aruba) cleanly handles planned closets and transient unreachable switches.'
        },
        {
          id: 'catc150-hyp-2',
          label: 'NetBox REST API cannot store Catalyst 9300 serial strings.',
          isCorrect: false,
          feedback:
            'Disproved: NetBox stores chassis/inventory-item serials natively when normalized one-chassis-per-row.'
        },
        {
          id: 'catc150-hyp-3',
          label: 'Aruba Central overwrote Cisco entries globally.',
          isCorrect: false,
          feedback:
            'Disproved: fault lies in non-scoped destructive NetBox cleanup logic.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc150-act-safe',
            label: 'Enforce strict `--dry-run` default and forbid `DELETE` calls in automated sync! Exempt NetBox `status in ("planned", "staged", "decommissioning")`, halt sync completely if CatC `/count` completeness gate fails, route RMA serial conflicts and uncollected switches to human review tickets, and only enrich verified `Managed` fields (`softwareVersion`, discovered serials).',
            isSafe: true,
            feedback:
              'Correct Principal SSOT architecture: turns destructive conflict chaos into deterministic, auditable daily exceptions cleanly.'
          },
          {
            id: 'catc150-act-force-delete',
            label: 'Schedule the `DELETE` batch at 03:00 AM cleanly so counts look identical tomorrow.',
            isSafe: false,
            feedback:
              'Catastrophic CMDB loss: wipes greenfield engineering IP/rack allocations and loses track of unpolled closets!'
          },
          {
            id: 'catc150-act-catc-intent',
            label: 'Abandon NetBox and treat unpolled Catalyst Center UI tables as corporate Asset SSOT.',
            isSafe: false,
            feedback:
              'Leaves planned sites, passive patch panels, Aruba switches, firewalls, and WAN circuits completely untracked!'
          }
        ],
        preconditions: [
          'Take NetBox database snapshot before activating any new write-capable reconciliation pipeline.',
          'Define explicit per-attribute Data Owner Contract (NetBox owns Rack/Planned/Site/CIDR; CatC/Aruba supply Observed Firmware/Serial/Status).'
        ],
        riskWarning:
          'Automated CMDB integrations MUST treat API completeness failures (`/count` mismatch or transient outages) as Hard Stop events—never as proof that thousands of switches vanished!',
        fixCommands:
          '# Run offline non-destructive NetBox reconciler unit tests (proving zero accidental deletes):\n' +
          'python labs/catc-netbox-reconciler/test_netbox_reconciler.py -v',
        rollbackCommands:
          'Restore NetBox journal / snapshot immediately if manual write accidentally retired active entries; lock NetBox API token to `Read-Only` until fix verified.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Dry-run reconciliation -> 0 destructive DELETEs; 140 `planned` preserved cleanly; 45 unreachable quarantined; 8 RMA conflicts flagged into ITSM audit CSV.',
        preventionSummary:
          'Build SSOT pipelines with mandatory `--dry-run`, zero auto-DELETE invariants, completeness `/count` gates, and explicit RMA serial quarantine queues.'
      }
    }),

    // 151. Backup failure
    makeScenario({
      id: 'catc-sim-backup-failure',
      title: 'Scheduled Automation + Assurance Backups Fail 6 Nights Straight Prior to Major Upgrade',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst Center 2.3.7.x / 3.x Backup & DR',
      stage1: {
        ticketSummary:
          'Lead Engineer prepares for Saturday’s Catalyst Center upgrade (`2.3.7.6 -> 2.3.7.9`), only to discover nightly scheduled backups (`Automation + Assurance`) failed all week! Upgrade cannot proceed without a tested recent off-box backup.',
        reportedTopology:
          '`3-Node CatC Cluster (10.255.10.51-53)` -> `Backup Server (NFSv3/v4 & SCP 10.255.11.20)`.',
        initialConstraints:
          'Must NOT bypass upgrade pre-backup gates; isolate and repair genuine off-box backup transport/storage issue safely.'
      },
      stage2Probes: [
        {
          id: 'catc151-probe-backup-logs',
          label: 'Check `magctl backup display`, NFS mount/SCP permissions, `/data` staging disk free space, and backup passphrase consistency',
          command:
            'magctl backup display\nmagctl backup server_status\ndf -h /data\n! Check NFS export permissions / backup server free space on 10.255.11.20',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'magctl backup display -> Status: FAILED | Reason: "NFS backup server 10.255.11.20:/catc_backups permission denied / root_squash enabled OR staging partition exceeded 85% / SSH host key changed after backup server patch!"',
          analysis:
            'High-signal pinpointing (+3 min MTTR): Post-OS patch on `10.255.11.20` turned on `root_squash` (blocking NFS write) and updated SSH host key on the Automation staging server!'
        },
        {
          id: 'catc151-probe-switches',
          label: 'Run `copy running-config startup-config` across 200 access switches',
          command: 'write memory',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Switch configs saved locally; CatC cluster backup still fails.',
          analysis:
            'Low-signal probe (+6 min MTTR): Switch startup configs don’t back up Catalyst Center’s PostgreSQL/Cassandra/Assurance datasets.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc151-hyp-1',
          label: 'Backup server hardening broke `no_root_squash` NFS write permissions and rotated its SSH host fingerprint (combined with local staging space pressure), causing controller backups to fail silently.',
          isCorrect: true,
          feedback:
            'Confirmed by `magctl backup display`: permissions/host-key rejection on `10.255.11.20` blocked remote backup writes cleanly.'
        },
        {
          id: 'catc151-hyp-2',
          label: 'Catalyst Center backups only work when switches are offline.',
          isCorrect: false,
          feedback:
            'Disproved: backups run online automatically across production clusters.'
        },
        {
          id: 'catc151-hyp-3',
          label: 'Backup requires stopping `kong` gateway manually first.',
          isCorrect: false,
          feedback:
            'Disproved: Maglev backup orchestrator quiesces snapshots transparently per Backup & Restore Guide.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc151-act-safe',
            label: 'Postpone Catalyst Center Saturday upgrade until verified clean! Restore documented NFS permissions (`no_root_squash`, strict cluster IPs allowlist) and verified SSH host fingerprint/credentials on `10.255.11.20`, prune old stale off-box backup archives safely respecting retention, execute full `Automation + Assurance` manual backup, and verify integrity + copy passphrase securely into Password Vault.',
            isSafe: true,
            feedback:
              'Correct DR engineering discipline: restores off-box recoverability AND enforces upgrade safety gates before mutating controller software.'
          },
          {
            id: 'catc151-act-vm-snap',
            label: 'Take a hypervisor VMware snapshot (or assume HA replaces backups) and upgrade Catalyst Center immediately.',
            isSafe: false,
            feedback:
              'Unsupported & dangerous: hypervisor snapshots across distributed multi-node Cassandra/Postgres clusters introduce silent corruption, and 3-node HA protects hardware loss — NOT broken software upgrades or accidental deletions!'
          },
          {
            id: 'catc151-act-autom-only',
            label: 'Delete old backups from local disk without fixing remote NFS.',
            isSafe: false,
            feedback:
              'Local backups vanish identically if an upgrade corrupts storage!'
          }
        ],
        preconditions: [
          'Follow exact Cisco Catalyst Center Backup & Restore NFS/SCP Server requirements (`no_root_squash`, latency/throughput benchmarks).',
          'Store encryption passphrases identically paired with exact software version tags!'
        ],
        riskWarning:
          '3-node HA NEVER substitutes for off-box backups—a cluster-wide upgrade or configuration error replicates simultaneously across all 3 HA nodes; restore backups require an EXACT matching software version!',
        fixCommands:
          '# Step 1 (After fixing NFS permissions & server space on 10.255.11.20):\n' +
          'magctl backup server_status\n' +
          '# Step 2 (Trigger clean Automation + Assurance backup & confirm SUCCESS):\n' +
          'magctl backup display',
        rollbackCommands:
          'Abort/defer controller upgrade window cleanly (`0` impact to managed campus networks) until verified off-box backup shows `SUCCESS`!',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'magctl backup display -> ID bkp-2026-12-18 | Scope: Automation + Assurance | Status: SUCCESS | Size verified on off-box 10.255.11.20.',
        preventionSummary:
          'Alert immediately on ANY single missed/failed backup via webhook/monitoring, test remote backup server mounts after OS patches, and enforce `Last Valid Backup < 24h` as a mandatory pre-upgrade gate.'
      }
    }),

    // 152. Certificate expiration
    makeScenario({
      id: 'catc-sim-cert-expiration',
      title: 'Expired Catalyst Center System TLS Certificate Breaks Northbound APIs, ISE pxGrid & PnP Simultaneously',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst Center PKI / Cisco ISE pxGrid Trust',
      stage1: {
        ticketSummary:
          'At `00:05 UTC` all automated REST API clients fail with `SSL: CERTIFICATE_VERIFY_FAILED`, Cisco ISE pxGrid disconnects simultaneously, and PnP onboarding halts across every country.',
        reportedTopology:
          '`CatC VIP 10.255.10.50` <-> `ISE 3.4 pxGrid`, `Python Clients`, `Telemetry Switches`.',
        initialConstraints:
          'Restore legitimate Enterprise CA-signed TLS trust cleanly across Catalyst Center and ISE without setting `verify=False` across production automation.'
      },
      stage2Probes: [
        {
          id: 'catc152-probe-openssl',
          label: 'Check exact TLS chain, `NotAfter`, and SAN list served by `10.255.10.50:443` and ISE pxGrid trust status',
          command:
            'openssl s_client -connect 10.255.10.50:443 -servername catc.corp.example 2>/dev/null | openssl x509 -noout -dates -subject -ext subjectAltName',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'notAfter=Dec 18 00:01:00 2026 GMT  <-- EXPIRED 4 MINUTES AGO!\n' +
            'SAN: DNS:catc.corp.example, IP:10.255.10.50\n' +
            'CatC ISE Integration Alert: "ISE pxGrid handshake rejected due to expired Catalyst Center client/server certificate!"',
          analysis:
            'High-signal confirmation (+2 min MTTR): Controller System Certificate passed `notAfter` cleanly explaining why strict Python clients, PnP, and ISE pxGrid broke simultaneously.'
        },
        {
          id: 'catc152-probe-port',
          label: 'Check `TCP 443` port firewall reachability via telnet/nc',
          command: 'nc -zv 10.255.10.50 443',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Connection to 10.255.10.50 443 port [tcp/https] succeeded!',
          analysis:
            'Low-signal probe (+5 min MTTR): TCP socket opens cleanly—handshake aborts immediately afterward at expired X.509 validation.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc152-hyp-1',
          label: 'Catalyst Center’s Enterprise-signed System TLS certificate hit its `notAfter` expiration timestamp, severing strict Python CA verification, PnP trust, and Cisco ISE pxGrid mTLS.',
          isCorrect: true,
          feedback:
            'Confirmed: `openssl` directly displays expired `notAfter`, explaining simultaneous cross-system failures.'
        },
        {
          id: 'catc152-hyp-2',
          label: 'Kong crashed because `/var` disk filled.',
          isCorrect: false,
          feedback:
            'Disproved: TCP/443 responds actively serving the expired certificate.'
        },
        {
          id: 'catc152-hyp-3',
          label: 'Switches wiped local startup configs overnight.',
          isCorrect: false,
          feedback:
            'Disproved: campus L2/L3 traffic remains unaffected; only TLS management/pxGrid endpoints aborted.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc152-act-safe',
            label: 'Generate CSR via Catalyst Center `System -> Settings -> Security -> Certificate` covering ALL VIPs/node FQDNs in SAN + both `Server Auth` and `Client Auth` EKU (if required for pxGrid/integrations), sign via Enterprise Sub-CA, upload full PEM chain (`Root + Sub-CA`) into CatC + Trustpool AND re-trust/re-sync ISE pxGrid integration cleanly, verifying `openssl` and Python automation recover.',
            isSafe: true,
            feedback:
              'Correct PKI recovery: restores full mTLS trust across REST APIs, PnP, and Cisco ISE without disabling TLS security checks.'
          },
          {
            id: 'catc152-act-verify-false',
            label: 'Edit every Python script in Git to pass `verify=False` permanently.',
            isSafe: false,
            feedback:
              'Does NOT fix ISE pxGrid or PnP SUDI and leaves all REST tokens vulnerable to MitM spoofing!'
          },
          {
            id: 'catc152-act-clock-back',
            label: 'Roll system clocks backwards 30 days on Catalyst Center nodes to make the cert valid again.',
            isSafe: false,
            feedback:
              'Catastrophic failure: shatters Maglev cluster sync, Kerberos/AD tokens, JWT lifetimes, and Assurance telemetry correlation!'
          }
        ],
        preconditions: [
          'Always preserve existing PKCS12/chain files before importing renewed certs.',
          'Check BOTH Enterprise VIP FQDN AND individual cluster node IPs/FQDNs exist cleanly in CSR SAN attributes.'
        ],
        riskWarning:
          'Omitting SAN IP/DNS entries or uploading only the leaf cert without intermediate CA chain frequently leaves ISE pxGrid and API clients failing even after "successful" import!',
        fixCommands:
          '# Step 1 (Verify new cert expiry, SANs & full chain once uploaded in CatC UI -> System > Certificate):\n' +
          'openssl s_client -connect 10.255.10.50:443 -showcerts </dev/null 2>/dev/null | openssl x509 -noout -dates -ext subjectAltName\n' +
          '# Step 2 (Re-verify CatC System -> Settings -> Authentication and Policy Servers -> ISE pxGrid status = ACTIVE!)',
        rollbackCommands:
          'Restore previously valid CA/self-signed chain snapshot or follow Cisco TechNote Reintegrate ISE (`Certificates > Trust List`) if pxGrid peer handshake lags.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'openssl reports valid +397d Enterprise Sub-CA cert | ISE pxGrid state: ACTIVE | Python collector authenticates cleanly with strict `--cacert`.',
        preventionSummary:
          'Run automated weekly `openssl` cron/health checks (`catc-integ-resilience-backup-certs-dns-ntp`) alerting at `60 / 30 / 15` days before certificate `notAfter` across CatC, ISE, and webhooks.'
      }
    }),

    // 153. DNS dependency failure
    makeScenario({
      id: 'catc-sim-dns-dependency-outage',
      title: 'Internal DNS Misconfiguration Stalls ISE FQDN, ServiceNow Webhooks & NTP Hostname Lookups',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst Center Infrastructure Dependencies / DNS',
      stage1: {
        ticketSummary:
          'Following a DC IPAM/DNS server migration, Catalyst Center GUI loads slowly, all ServiceNow ITSM webhook alerts fail silently, Cisco ISE telemetry displays `Connection Timeout`, and PnP fails.',
        reportedTopology:
          '`CatC Cluster` -> configured internal DNS (`10.255.1.53` — just retired cleanly without updating Maglev!), `ise-pan1.corp.example`, `itsm.corp.example`.',
        initialConstraints:
          'Update infrastructure DNS dependencies cleanly without creating split-brain cluster names or editing dozens of manual `/etc/hosts` hacks.'
      },
      stage2Probes: [
        {
          id: 'catc153-probe-dns',
          label: 'Check configured cluster DNS (`maglev-config display` / UI System DNS) & test forward/reverse resolution (`nslookup`/`dig`)',
          command:
            'cat /etc/resolv.conf\ndig @10.255.1.53 ise-pan1.corp.example +time=2\ndig @10.255.2.53 ise-pan1.corp.example +short\ndig @10.255.2.53 -x 10.255.10.50 +short',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '/etc/resolv.conf points exclusively to dead DNS 10.255.1.53 (`connection timed out; no servers could be reached`!).\n' +
            'New DNS 10.255.2.53 responds instantaneously (<1 ms) with matching A + PTR records for ise-pan1, itsm, and CatC VIP!',
          analysis:
            'High-signal root cause (+2 min MTTR): Controller was pointing only to retired `10.255.1.53`, causing every service performing FQDN lookups (`ISE`, `ITSM`, `NTP`, `AD`) to stall for repeated `5s+5s` DNS timeouts!'
        },
        {
          id: 'catc153-probe-vlan',
          label: 'Audit `show vlan brief` across edge switches',
          command: 'show vlan brief',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Local site VLANs normal.',
          analysis:
            'Low-signal probe (+6 min MTTR): Issue sits strictly in controller-node `/etc/resolv.conf` / Maglev DNS configuration targeting a retired DNS IP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc153-hyp-1',
          label: 'Catalyst Center’s configured DNS resolver (`10.255.1.53`) was retired without updating Maglev configuration, causing FQDN lookups (`ISE`, `ServiceNow`, `NTP`) to hang on timeout across services.',
          isCorrect: true,
          feedback:
            'Confirmed: `dig @10.255.1.53` timed out cleanly while redundant new resolver `10.255.2.53` answered in <1 ms.'
        },
        {
          id: 'catc153-hyp-2',
          label: 'PostgreSQL indexes corrupted simultaneously.',
          isCorrect: false,
          feedback:
            'Disproved: GUI delays are deterministic 10–15s DNS `getaddrinfo` timeouts on downstream FQDNs.'
        },
        {
          id: 'catc153-hyp-3',
          label: 'Catalyst Center doesn’t rely on DNS once cluster installation finishes.',
          isCorrect: false,
          feedback:
            'Disproved: ISE integration, webhooks, cloud Smart Licensing, internal services, and PTR checks depend continuously on working redundant DNS!'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc153-act-safe',
            label: 'Update cluster DNS settings via official supported Catalyst Center / `maglev-config update` configuration to point to **at least two redundant internal DNS servers** (`10.255.2.53`, `10.255.3.53`), confirm valid `A` + `PTR` resolution across cluster IPs, ISE, ITSM, and NTP FQDNs, and verify ISE/webhook recovery cleanly.',
            isSafe: true,
            feedback:
              'Correct supported remediation: fixes root DNS dependency permanently with HA redundancy across Maglev control planes.'
          },
          {
            id: 'catc153-act-etc-hosts',
            label: 'Hand-edit `/etc/hosts` inside Linux across nodes without fixing DNS settings.',
            isSafe: false,
            feedback:
              'Fragile anti-pattern: gets overwritten across cluster reboots/upgrades and never helps Kubernetes CoreDNS or dynamic FQDNs!'
          },
          {
            id: 'catc153-act-public-dns',
            label: 'Point private enterprise Catalyst Center directly to external public `8.8.8.8` DNS.',
            isSafe: false,
            feedback:
              'Fails completely on internal `ise-pan1.corp.example` / `itsm.corp.example` FQDNs and violates internal enterprise proxy/egress rules!'
          }
        ],
        preconditions: [
          'Verify new internal DNS servers have full forward (`A`) AND reverse (`PTR`) zones populated for every CatC node IP, VIP, and ISE PSN.',
          'Consult exact release DNS reconfigure guidance (`maglev-config update` / Admin Guide) as changing cluster infrastructure IP settings can trigger controlled service restarts.'
        ],
        riskWarning:
          'Always configure **two redundant internal DNS resolvers** in different availability zones so a planned IPAM reboot never freezes enterprise automation and NAC integrations!',
        fixCommands:
          '# Step 1 (Confirm A & PTR resolution via new redundant DNS servers first):\n' +
          'dig @10.255.2.53 +short ise-pan1.corp.example\n' +
          'dig @10.255.3.53 +short -x 10.255.10.50\n' +
          '# Step 2 (Apply supported Maglev config DNS update + verify cluster services healthy)',
        rollbackCommands:
          'Temporarily restore secondary IP on previous DNS VIP if cutover validation fails (`TTL=60s`) while correcting `maglev-config` resolver ordering.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'All cluster nodes resolve ISE/ITSM/NTP FQDNs in < 2ms; ISE status returns ACTIVE and webhook test delivers HTTP 200 cleanly.',
        preventionSummary:
          'Enforce redundant primary+secondary internal DNS resolvers, include CatC/ISE infrastructure in IPAM/DNS decommission impact reviews, and alert on DNS probe failures.'
      }
    }),

    // 154. NTP synchronization failure
    makeScenario({
      id: 'catc-sim-ntp-sync-drift',
      title: 'NTP Clock Drift (`+7m 40s`) Fractures JWT Validation, Assurance Timelines & Cluster Pod Certs',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst Center / Maglev / Multi-Platform Time Sync',
      stage1: {
        ticketSummary:
          'Assurance client event timelines appear shifted relative to Cisco ISE logs, Python clients fail sporadically reporting `"Token issued in the future / expired"`, and Maglev Node #3 triggers internal Cassandra sync warnings.',
        reportedTopology:
          '`CatC Nodes 1–3` -> `NTP Sources (Stratum 2 DC)` <-> `Cisco ISE`, `Python CI Runner`, `50 Plant Switches`.',
        initialConstraints:
          'Re-synchronize cluster time gracefully safely without slamming databases with a sudden backward multi-minute time jump during heavy writes.'
      },
      stage2Probes: [
        {
          id: 'catc154-probe-ntp',
          label: 'Inspect `chronyc sources`/`ntpstat`, `timedatectl`, `magctl node display`, and `show ntp status` across cluster & ISE',
          command:
            'chronyc tracking || ntpstat\ndate -u\nmagctl node display\n! Compare ISE `show ntp` & CI Runner `date -u`',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Node 1 & 2: NTP synchronized (Stratum 2) = 14:10:00 UTC\n' +
            'Node 3 & Local ISE PSN-2: Unreachable UDP/123 after firewall policy update -> drifted `+7m 40s` (`14:17:40 UTC`)!\n' +
            'Impact: Cassandra LWW (`Last-Write-Wins`) timestamps + JWT `iat`/`exp` validation break across `>5m` skew!',
          analysis:
            'High-signal root isolation (+2 min MTTR): Blocked `UDP/123` caused Node 3 and downstream ISE/CI hosts to drift `7m 40s`, violating strict Cassandra distributed clock assumptions and JWT tolerances!'
        },
        {
          id: 'catc154-probe-snmp',
          label: 'Change SNMPv3 authentication passphrase across campus',
          command: 'show snmp user',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'SNMPv3 users unaffected except timeline shifts.',
          analysis:
            'Low-signal probe (+6 min MTTR): Real root cause is `UDP/123` NTP firewall drop + `7m 40s` clock drift.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc154-hyp-1',
          label: 'Blocked `UDP/123` caused `>7 min` clock drift across cluster/ISE/CI nodes, fracturing Cassandra timestamps, Assurance event correlation, and JWT `iat`/`exp` checks.',
          isCorrect: true,
          feedback:
            'Confirmed: exact 7m40s discrepancy across `date -u` / `chronyc` traces directly explains JWT anomalies and Cassandra/Assurance drift.'
        },
        {
          id: 'catc154-hyp-2',
          label: 'Central European Summer Time (CEST) timezone UI display setting broke UTC JWT.',
          isCorrect: false,
          feedback:
            'Disproved: JWT/Cassandra operate on UTC epoch time cleanly regardless of browser timezone—only actual UTC drift breaks them.'
        },
        {
          id: 'catc154-hyp-3',
          label: 'Catalyst 9300 hardware ASICs dropped NTP.',
          isCorrect: false,
          feedback:
            'Disproved: explicit `UDP/123` firewall block dropped upstream NTP sync to Node 3 & ISE PSN.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc154-act-safe',
            label: 'Restore `UDP/123` NTP reachability to **at least two redundant internal Stratum 1/2 NTP servers** across CatC nodes, ISE, CI runners, and campus switches cleanly; check `chronyc tracking` / cluster sync convergence per official Cisco NTP drift SOP (slewing/remediating cleanly inside a controlled window if `> several minutes` off before restarting impacted Cassandra/Maglev pods), and validate drift `< 50 ms`.',
            isSafe: true,
            feedback:
              'Correct distributed systems remediation: restores sub-second UTC convergence safely without blinding Cassandra timestamp ordering.'
          },
          {
            id: 'catc154-act-date-s',
            label: 'Manually hammer live `date -s` backwards `-8 minutes` across active Cassandra nodes mid-day during production writes.',
            isSafe: false,
            feedback:
              'Dangerous distributed database hazard: jumping cluster time sharply backwards while Cassandra commits active writes risks silent timestamp regressions (`LWW` overwrites)!'
          },
          {
            id: 'catc154-act-ignore-skew',
            label: 'Turn off NTP completely across Catalyst Center nodes and rely on BIOS CMOS batteries.',
            isSafe: false,
            feedback:
              'Guarantees worse drift, failed Kerberos/AD, broken certificates, and unusable forensic timelines!'
          }
        ],
        preconditions: [
          'Verify BOTH primary and backup NTP servers (`Stratum <= 3`) respond cleanly over `UDP/123` from management subnets.',
          'Review Maglev cluster health (`magctl appstack status`) after synchronizing NTP skew cleanly in maintenance window.'
        ],
        riskWarning:
          'Distributed databases like Cassandra inside Catalyst Center rely critically on synchronized clocks (`< 1s` healthy)—allow `UDP/123` reliably and verify drift `< 500 ms` ahead of EVERY HA maintenance or upgrade!',
        fixCommands:
          '# Step 1 (Confirm NTP UDP/123 restored across servers & verify tracking):\n' +
          'chronyc sources -v\n' +
          'chronyc tracking\n' +
          '# Step 2 (Compare Cisco ISE & Campus Switch NTP parity):\n' +
          '! Switch: show ntp status; show clock\n' +
          '! Script check: assert abs(node_epoch - ref_ntp_epoch) < 1.0',
        rollbackCommands:
          'Restore temporary secondary local NTP peer inside same management DC VLAN if WAN Stratum-1 link flaps; check cluster sync immediately.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'CatC Nodes 1–3, ISE, CI & Switches report UTC drift `< 12 ms`, Cassandra & Maglev healthy, and JWT auth succeeds cleanly.',
        preventionSummary:
          'Deploy redundant local authenticated NTP across regions, monitor `abs(clock_offset) > 1.0s`, and run NTP checks inside pre-change resilience gates.'
      }
    }),

    // 155. Multisite maintenance collision
    makeScenario({
      id: 'catc-sim-multisite-collision',
      title: 'Multisite SWIM Collision Overlaps UK DC Core Reload With Downstream Poland Plant Shift & Freeze Window',
      severity: 'P1 - Critical',
      vendorDomain: 'Enterprise Multi-Site Change Governance / ITSM Collision Control',
      stage1: {
        ticketSummary:
          'On Thursday afternoon, Automation flags an emergency Pre-Flight STOP (`EXIT 2`) blocking tonight’s SWIM deployment: EU-West team scheduled DC Core `UK-HUB-CORE01` reload at `01:00 UTC`—while `CZ-S04` / `PL-S02` scheduled downstream access waves at `01:15 UTC` AND `PL-S02` is inside a Quarter-End Financial Freeze!',
        reportedTopology:
          '`UK-HUB-CORE01` (Regional Transit + ISE/DNS Hub) -> `PL-S02` & `CZ-S04` (`100` downstream switches).',
        initialConstraints:
          'Must prevent simultaneous upstream/downstream outages and freeze violations cleanly without canceling unrelated compliant sites.'
      },
      stage2Probes: [
        {
          id: 'catc155-probe-schedule',
          label: 'Run programmatic Change Collision & Blackout Evaluator against `ServiceNow CR` calendar and site dependency graph',
          command:
            'python labs/catc-change-report-generator/generate_report.py --check-collisions --window 2026-12-19T01:00Z',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'COLLISION 1 (Dependency Clash): UK-HUB-CORE01 (`CHG0091201`) hosts WAN MPLS transit & primary local DNS/ISE proxy used by PL-S02 (`CHG0091244`) -> simultaneous reload breaks SWIM pull & Post-Check OSPF verification cleanly!\n' +
            'COLLISION 2 (Freeze Window Violation): PL-S02 Financial Quarter-End Freeze active 2026-12-18..2026-12-22!\n' +
            'CZ-S04 has 0 parent dependency clashes and clear approved window (`READY`).',
          analysis:
            'High-signal automated gate (+2 min MTTR): Caught BOTH a shared upstream-core dependency clash AND an explicit commercial Quarter-End freeze before a single packet dropped!'
        },
        {
          id: 'catc155-probe-flash',
          label: 'Check `flash:` disk free on `CZ-S04` access switches again',
          command: 'dir all-filesystems',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Flash healthy; blocker is calendar/dependency governance, not flash space.',
          analysis:
            'Low-signal probe (+5 min MTTR): Missing calendar dependency modeling caused the multisite collision.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc155-hyp-1',
          label: 'Scheduling downstream plant SWIM upgrades simultaneously with an upstream transit/DNS core reload PLUS violating a Quarter-End commercial freeze would trigger cascading post-check failures and unapproved outage impact.',
          isCorrect: true,
          feedback:
            'Confirmed: automated ServiceNow + dependency pre-flight gate prevented dual-layer cascading outages and CAB policy breach.'
        },
        {
          id: 'catc155-hyp-2',
          label: 'Catalyst Center refuses upgrading switches across two European countries on the same day.',
          isCorrect: false,
          feedback:
            'Disproved: independent failure domains (`CZ-S04` vs unaffiliated region) CAN run safely in parallel—ONLY shared-hub dependencies and freeze calendars collide!'
        },
        {
          id: 'catc155-hyp-3',
          label: 'SWIM uses UTC-only timers ignoring local timezones cleanly anyway.',
          isCorrect: false,
          feedback:
            'Disproved: timezone mismatches frequently cause local daytime surprises unless normalized explicitly into UTC!'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc155-act-safe',
            label: 'Enforce the hard pre-flight **Defer / Re-slot**: Keep `UK-HUB-CORE01` (or independent `CZ-S04` if not parented to UK-HUB) inside tonight’s approved window ONLY after verifying zero overlapping downstream/upstream dependency, defer `PL-S02` strictly until after Quarter-End Freeze expires with explicit parent/child time gap (`>= 48h`), and mandate UTC + local timezone parity on every ServiceNow `CHG`.',
            isSafe: true,
            feedback:
              'Correct Principal change governance: preserves velocity on clean sites (`CZ-S04` if independent) while surgically eliminating shared-hub and freeze collisions.'
          },
          {
            id: 'catc155-act-force-all',
            label: 'Override the automated collision warning (`--force-ignore-freeze`) and reboot Core + Plants simultaneously.',
            isSafe: false,
            feedback:
              'Guarantees tangled multi-region P1 incidents with zero clear root isolation and major audit/freeze breach!'
          },
          {
            id: 'catc155-act-ad-hoc',
            label: 'Stop using ServiceNow Change numbers altogether so scripts stop blocking upgrades.',
            isSafe: false,
            feedback:
              'Destroys auditability (`SOC2/ISO`), accountability, and operational safety!'
          }
        ],
        preconditions: [
          'Maintain an explicit `Site -> Upstream Transit Hub / ISE / DNS` dependency table inside NetBox/ITSM metadata.',
          'Normalize all commercial freeze calendars and maintenance windows cleanly into UTC.'
        ],
        riskWarning:
          'Never reload an upstream regional transit core or shared DC pair on the same night as downstream plant SWIM waves—isolating failure domains is non-negotiable!',
        fixCommands:
          '# Step 1 (Run Change Collision & Freeze Validator before approving any SWIM queue):\n' +
          'python labs/catc-change-report-generator/test_change_report_generator.py -v\n' +
          '! Verify CHG numbers, UTC timestamps, Parent Hub non-overlap, and Blackout Flag = FALSE',
        rollbackCommands:
          'Cancel/reschedule colliding queued SWIM schedule directly inside Catalyst Center -> Provision > Software Images > Schedules before T-0!',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Collision Validator -> `UK-HUB-CORE01` isolated cleanly to Saturday T0; `PL-S02` re-slotted cleanly post-freeze (`CHG0091310`); `0` dependency collisions remaining.',
        preventionSummary:
          'Bind automated Pre-Flight Freeze & Upstream Dependency Gates (`ServiceNow + NetBox topology`) directly into SWIM wave approval pipelines across all 50 sites.'
      }
    })
  ];

  scenarios.push(...batch5c2Part2);
})();
