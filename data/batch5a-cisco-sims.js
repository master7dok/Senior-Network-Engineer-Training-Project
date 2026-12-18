// Batch 5A: +20 Offline 4-Stage Cisco Enterprise Troubleshooting Simulator Scenarios (Scenarios 51-70, Total 70).
// Simulated evidence only; preserves 100% offline file:// compatibility.
(() => {
  'use strict';

  const scenarios = (window.TSHOOT_SIM_SCENARIOS ??= []);

  const PREVENTION_SUMMARIES = {
    'c9k-sim-svl-single-member-vs-full-cut':
      'Always deploy >=2 StackWise Virtual links across diverse QSFP cages/conduits alongside Fast Hello DAD + ePAgP DAD, train NOC staff that single-member SVL drops never promote Standby, and keep default Recovery Reload enabled without manually unshutting isolated ports.',
    'c9k-sim-svl-unsupported-dad-indirect':
      'Terminate all SVL and Fast Hello DAD links over direct physical point-to-point fiber/DAC paths only (never via intermediate L2 switches), pair with downstream ePAgP DAD, and verify `show cdp neighbors` + `show stackwise-virtual dual-active-detection` at commissioning.',
    'c9k-sim-stackwise-split-no-priority':
      'Standardize explicit descending switch priorities (`15, 14, 13...`), enable `software auto-upgrade enable` and `boot system flash:packages.conf`, and monitor `show switch stack-ports summary` for `Half-Ring` / `V-Mismatch` before every maintenance.',
    'c9k-sim-stackpower-pool-collapse':
      'Calculate StackPower N+1 budgets strictly using 115V derated wattage when fed by 120V UPS circuits (e.g., `PWR-C1-1900WAC-P` = `1500W` at 115V vs `1900W` at 240V), split feeds across diverse A/B PDUs, and verify `show stack-power` operational budget quarterly.',
    'c9k-sim-lacp-static-mode-on-loop':
      'Ban static `channel-group ... mode on` in campus switching templates; mandate `channel-group ... mode active` on both sides with `lacp rate fast` where supported and alert on `(I)` stand-alone port-channel states.',
    'c9k-sim-etherchannel-hash-polarization':
      'Standardize L4-aware `port-channel load-balance src-dst-mixed-ip-port` on Catalyst 9000 distribution/core tiers, stagger hash polynomials/algorithms across multi-tier trunks when flows share IP/port tuples, and test with `test etherchannel load-balance`.',
    'c9k-sim-mstp-region-digest-boundary':
      'Manage MST region `name`, `revision`, and VLAN-to-instance mappings strictly through atomic IaC/Ansible templates deployed across all region peers together, verifying identical `show spanning-tree mst configuration digest` and zero unintended `Bound` ports.',
    'c9k-sim-unidirectional-fiber-udld':
      'Enable `udld aggressive` globally/per-fiber-port AND `spanning-tree loopguard default` on all Catalyst 9000 campus switches so unidirectional optical faults err-disable or block ports before `MaxAge` expiration creates L2 loops.',
    'c9k-sim-pvlan-isolated-gateway-leak':
      'Include `private-vlan mapping` on the primary SVI and `switchport mode private-vlan promiscuous` / `trunk promiscuous` on firewall/router uplinks inside every PVLAN template, validating reachability with `show vlan private-vlan`.',
    'c9k-sim-dai-static-plc-errdisable':
      'Maintain deterministic `arp access-list` filters (or static DHCP snooping bindings) for every static-IP OT/PLC endpoint alongside `ip arp inspection limit rate` tuning and `errdisable recovery cause arp-inspection` before enabling DAI.',
    'c9k-sim-portsec-voip-dual-mac':
      'Set explicit per-VLAN Port-Security ceilings (`maximum 1 vlan voice` + `maximum 2 vlan access` / total `3`) with `aging time 5`, `aging type inactivity`, and `violation restrict` for IP-phone + USB-C dock environments.',
    'c9k-sim-unknown-unicast-asymmetric':
      'Keep routing symmetric across HSRP/VRRP L3 gateways or align `interface Vlan` `arp timeout` (`< 240s`) below the 300s MAC aging timer so silent/asymmetric hosts refresh CAM entries before unknown-unicast flooding begins.',
    'c9k-sim-dirty-fiber-rsfec-25g':
      'Leave `fec auto` (negotiating 25G RS-FEC `cl108` vs 100G `cl91`) enabled on all `SFP-25G-SR-S`/`LR-S` trunks, clean every MPO-12/LC ferrule with optical inspection scopes pre-patch, and baseline Rx levels (`>= -8 dBm`).',
    'c9k-sim-er-optic-rx-overload':
      'Enforce optical link-budget checks matching `SFP-10G-SR`/`LR` to short intra-building runs and mandating calibrated inline optical attenuators (`5–10 dB`) whenever `SFP-10G-ER` (`max Rx -1.0 dBm`) is connected over short SMF jumpers.',
    'c9k-sim-poe-bt-ap-reduced-mode':
      'Enable global `lldp run`, verify `hw-module switch <n> upoe-plus` on UPOE chassis for 802.3bt Type 3/4, remove legacy `power inline max 30000` port caps, and assert `IEEE 802.3bt LLDP` in post-deploy AP validation.',
    'c9k-sim-copp-punt-high-cpu':
      'Harden SVIs (`no ip redirects`, `no ip unreachables`, `no ip proxy-arp`), drop IP-option packets at edge ACLs, monitor `show platform software fed ... punt cause summary`, and never disable `system-cpp-policy` CoPP protection.',
    'c9k-sim-tcam-sdm-ipv4-acl-exhaustion':
      'Audit UADP 2.0 Mini Security ACL TCAM ceilings (`show platform hardware fed ... tcam utilization`) in CI/CD before pushing NAC/SVI ACLs to Catalyst 9200L switches, summarizing rules with `object-group` or offloading heavy ACLs to C9300/NGFW.',
    'c9k-sim-microburst-speed-stepdown':
      'Monitor per-queue hardware `Enqueue-TH2` drops via streaming gNMI/FED telemetry on `100G->10G` speed step-down links, tune `qos queue-softmax-multiplier` / egress buffer ratios, or bundle/upgrade congested bottlenecks.',
    'c9k-sim-xfsu-blocked-8021d-stp':
      'Run `show xfsu eligibility` and `dir all-filesystems` before every upgrade window, standardize on `rapid-pvst`/`mst` (never legacy 802.1D PVST), and schedule a standard Install Mode reload whenever FPGA firmware must update.',
    'c9k-sim-rommon-boot-loop-recovery':
      'Use IOS-XE Install Mode exclusively (`boot system flash:packages.conf`, `no boot manual`), remove stale `.bin` boot variables after upgrades, and inspect `crashinfo:` immediately if a switch approaches 5 reloads in 15 minutes.'
  };

  const makeScenario = s => ({
    ...s,
    stage4Remediation: {
      ...s.stage4Remediation,
      preventionSummary:
        s.stage4Remediation.preventionSummary ||
        PREVENTION_SUMMARIES[s.id] ||
        s.stage4Remediation.riskWarning
    }
  });

  const extraBatch5a = [
    // 51. SVL single member drop vs full cut
    makeScenario({
      id: 'c9k-sim-svl-single-member-vs-full-cut',
      title: 'Catalyst 9500 SVL Single Member Loss vs Full SVL Cut & DAD Recovery Reload',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 SVL',
      stage1: {
        ticketSummary:
          'At 09:10 UTC, one 100G SVL fiber (`Hu1/0/50`) dropped; NOC expected Standby Switch 2 to promote or reload, yet traffic continued normally. Twenty minutes later, a technician reseating the remaining SVL optic (`Hu1/0/49`) triggered an outage: Switch 1 err-disabled all access/uplink ports and then suddenly reloaded when `Hu1/0/49` was plugged back in.',
        reportedTopology:
          'Catalyst 9500-48Y4C SVL Domain 10 (`SW1` Active Priority 15, `SW2` Standby Hot Priority 14), 2x 100G SVL links (`Hu1/0/49-50` <-> `Hu2/0/49-50`), dedicated Fast Hello DAD (`Te1/0/48` <-> `Te2/0/48`), dual-homed C9300 MEC (`Po10`).',
        initialConstraints:
          'Do not manually `no shutdown` recovery-disabled ports while split, and preserve active forwarding on the surviving chassis (`SW2`) during optical repair.'
      },
      stage2Probes: [
        {
          id: 'c9k-svl-cut-probe-links',
          label: 'Inspect SVL bundle members, DAD status, and switch redundancy timeline',
          command:
            'show stackwise-virtual link\nshow stackwise-virtual dual-active-detection\nshow switch\nshow logging | include STACKMGR|DUAL_ACTIVE|REDUNDANCY',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '09:10:12 UTC: %LINK-3-UPDOWN: HundredGigE1/0/50, changed state to down (SW1 stays Active, SW2 stays STANDBY HOT - zero promotion)\n' +
            '09:31:04 UTC: %LINK-3-UPDOWN: HundredGigE1/0/49, changed state to down (ALL SVL links Down!)\n' +
            '09:31:05 UTC: %STACKMGR-1-DUAL_ACTIVE_RECOVERY: Switch 1 entered Dual-Active Recovery Mode (Fast Hello DAD Up on Te1/0/48; SW2 promoted Active)\n' +
            '09:32:18 UTC: %STACKMGR-6-DUAL_ACTIVE_RECOVERY_RELOAD: Hu1/0/49 restored -> SW1 reloading to rejoin SW2 as STANDBY HOT\n\n' +
            'C9500-SVL# show stackwise-virtual dual-active-detection\n' +
            'Recovery Reload: Enabled\n' +
            'Fast-Hello DAD Link Status: Te2/0/48 <-> Te1/0/48 (Up)',
          analysis:
            'High-signal hit: Losing a SINGLE SVL link (`Hu1/0/50`) leaves `Hu1/0/49` carrying SVL/SSO normally with zero Standby promotion. Only when BOTH SVL links dropped (`09:31:04`) did `SW2` assume Active and Fast Hello DAD forced previously Active `SW1` into Dual-Active Recovery Mode—followed by automatic **Recovery Reload** once `Hu1/0/49` reconnected.'
        },
        {
          id: 'c9k-svl-cut-probe-optics',
          label: 'Check transceiver DOM optical levels & CRC errors on `Hu1/0/49-50` / `Hu2/0/49-50`',
          command:
            'show interfaces HundredGigE1/0/50 transceiver detail\nshow interfaces HundredGigE1/0/49 transceiver detail\nshow interfaces HundredGigE2/0/50 counters errors',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Hu1/0/50: Rx Power -34.2 dBm (LOS alarm; Tx -1.8 dBm) | Hu2/0/50: Rx Power -2.4 dBm\n' +
            'Hu1/0/49: Rx Power -2.1 dBm (Normal after reseat) | CRC: 0\n' +
            '# Conclusion: Hu1/0/50 RX fiber leg/transceiver failed physically at 09:10; Hu1/0/49 was healthy until pulled at 09:31.',
          analysis:
            'High-signal confirmation: Proves `Hu1/0/50` suffered an isolated RX fiber/optic fault (`-34.2 dBm`) while `Hu1/0/49` was healthy—meaning unplugging `Hu1/0/49` converted a harmless single-member SVL degradation into a full SVL cut.'
        },
        {
          id: 'c9k-svl-cut-probe-stp',
          label: 'Inspect downstream C9300 Spanning Tree topology changes',
          command: 'show spanning-tree summary\nshow spanning-tree detail | include topology change',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'STP mode: rapid-pvst | TCN observed at 09:31:05 when SW1 ports entered Recovery err-disable.',
          analysis:
            'Unhelpful probe (+7 min MTTR): TCNs are an expected downstream side-effect of `SW1` entering Dual-Active Recovery Mode, not the root cause.'
        },
        {
          id: 'c9k-svl-cut-probe-cpu',
          label: 'Check control-plane CPU utilization and process list on Switch 2',
          command: 'show processes cpu sorted 5sec | head -n 10',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CPU utilization for five seconds: 7%/1%; one minute: 8%; five minutes: 6%.',
          analysis:
            'Unhelpful probe (+6 min MTTR): `SW2` control plane is healthy and carrying Active forwarding cleanly.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-svl-cut-hyp-1',
          label: 'Single SVL link loss (`Hu1/0/50`) intentionally keeps SVL/SSO intact with zero Standby promotion, whereas pulling the second SVL link (`Hu1/0/49`) caused a full SVL cut—triggering Fast Hello DAD Recovery Mode on `SW1` and automatic Recovery Reload upon reconnect.',
          isCorrect: true,
          feedback:
            'Verified by syslog and `show stackwise-virtual`: single SVL member failure leaves `SW1`/`SW2` SSO intact; losing all SVL links triggers DAD Recovery Mode on the previously Active chassis (`SW1`), which then auto-reloads (`Recovery Reload: Enabled`) when SVL heals.'
        },
        {
          id: 'c9k-svl-cut-hyp-2',
          label: 'Fast Hello DAD failed to detect `SW2`, causing split-brain dual-active crashes on both chassis.',
          isCorrect: false,
          feedback:
            'Disproved: `Te1/0/48 <-> Te2/0/48` stayed Up (`DUAL_ACTIVE_RECOVERY` logged cleanly on `SW1`), preventing split-brain while `SW2` stayed Active.'
        },
        {
          id: 'c9k-svl-cut-hyp-3',
          label: 'IOS-XE SSO license expired on `SW2`, blocking Standby promotion during the 09:10 fiber drop.',
          isCorrect: false,
          feedback:
            'Disproved: Standby never promotes on a single SVL member drop when surviving SVL links (`Hu1/0/49`) keep SSO active.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-svl-cut-act-safe',
            label: 'Allow `SW1` Recovery Reload to finish joining `SW2` cleanly as `STANDBY HOT` (keep `SW2` Active uninterrupted), clean/replace the defective `Hu1/0/50` fiber/QSFP28 optic so both SVL links return `Up/Ready`, and verify `Po10` MEC re-bundles.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: respects IOS-XE SVL DAD Recovery Reload mechanics, restores full 2x100G SVL redundancy without disturbing `SW2` Active traffic, and repairs the original `Hu1/0/50` optical fault.'
          },
          {
            id: 'c9k-svl-cut-act-noshut',
            label: 'Configure `dual-active recovery-reload-disable` and manually `no shutdown` `SW1` recovery ports before SVL heals.',
            isSafe: false,
            feedback:
              'Catastrophic split-brain risk: bringing up ports on a Recovery-Mode chassis while SVL is down creates duplicate SVI/MAC conflicts across the campus.'
          },
          {
            id: 'c9k-svl-cut-act-reload-sw2',
            label: 'Force `redundancy force-switchover` or reload `SW2` back to restore `SW1` as Active immediately during business hours.',
            isSafe: false,
            feedback:
              'Unnecessary disruption: `SW2` is already forwarding cleanly as Active with identical Priority/config capacity; wait for an approved window if preempting back.'
          }
        ],
        preconditions: [
          'Confirm `SW1` finishes its automatic Recovery Reload cleanly and reaches `STANDBY HOT` via `show switch` / `show redundancy`.',
          'Stage a known-good QSFP28-100G-SR4/LR4 spare and MPO/LC cleaning kit before touching `Hu1/0/50`.'
        ],
        riskWarning:
          'Never unplug the sole surviving SVL member link during production hours! While `>=1` SVL member remains Up, redundancy stays intact; cutting the last member forces immediate Active-chassis Recovery isolation and an automatic reload upon reconnection.',
        fixCommands:
          '! 1. Wait for SW1 Recovery Reload to complete (verify STANDBY HOT):\n' +
          'show switch\n' +
          'show redundancy states\n' +
          '! 2. Clean/replace defective optic/patch on Hu1/0/50 while Hu1/0/49 carries SVL:\n' +
          'interface HundredGigE1/0/50\n' +
          ' shutdown\n' +
          '! (Swap QSFP28 / clean fiber jumper)\n' +
          ' no shutdown\n' +
          'end\n' +
          '! 3. Confirm both SVL links Up/Ready and MEC restored:\n' +
          'show stackwise-virtual link\n' +
          'show etherchannel summary',
        rollbackCommands:
          '! If new optic/fiber on Hu1/0/50 continues throwing CRC errors, shut down ONLY Hu1/0/50\n' +
          '! so Hu1/0/49 keeps SVL and SW2+SW1 SSO operational without triggering DAD Recovery:\n' +
          'configure terminal\n' +
          ' interface HundredGigE1/0/50\n' +
          '  shutdown\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9500-SVL# show switch\n' +
          'Switch#  Role    Priority  State\n' +
          ' 1       Standby 15        READY (STANDBY HOT)\n' +
          '*2       Active  14        READY\n' +
          'C9500-SVL# show stackwise-virtual link\n' +
          '1  1  HundredGigE1/0/49  Up  Ready\n' +
          '1  1  HundredGigE1/0/50  Up  Ready\n' +
          '2  1  HundredGigE2/0/49  Up  Ready\n' +
          '2  1  HundredGigE2/0/50  Up  Ready'
      }
    }),

    // 52. SVL unsupported indirect DAD
    makeScenario({
      id: 'c9k-sim-svl-unsupported-dad-indirect',
      title: 'Catalyst 9500 SVL Split-Brain from Unsupported Indirect Fast Hello DAD Path',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 SVL',
      stage1: {
        ticketSummary:
          'Following conduit construction between MDF-A and MDF-B, downstream access stack `C9300-ACC-02` logs flapping `Po5` member ports and intermittent blackholing across VLANs 10–40. Both C9500 SVL switches appear reachable independently on OOB, yet neither chassis entered Dual-Active Recovery Mode.',
        reportedTopology:
          'C9500 SVL Domain 20 (`SW1` in MDF-A, `SW2` in MDF-B) connected via 1x 100G SVL (`Hu1/0/49` <-> `Hu2/0/49`). Fast Hello DAD (`Te1/0/48` & `Te2/0/48`) was patched through an intermediate access switch (`SW-TRANSIT-01` VLAN 999) instead of direct dark fiber.',
        initialConstraints:
          'Restore single logical Active/Standby SVL control without dropping MDF-A production traffic on `SW1`.'
      },
      stage2Probes: [
        {
          id: 'c9k-dad-ind-probe-svl',
          label: 'Check SVL link, Fast Hello DAD status, and CDP neighbors on DAD port `Te1/0/48`',
          command:
            'show stackwise-virtual link\nshow stackwise-virtual dual-active-detection\nshow cdp neighbors TenGigabitEthernet1/0/48 detail',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9500-SW1# show stackwise-virtual link\n' +
            '1  1  HundredGigE1/0/49  Down  Down\n' +
            'C9500-SW1# show stackwise-virtual dual-active-detection\n' +
            'DAD Link Status: Down (TenGigabitEthernet1/0/48 Protocol Down - no fast-hello peer)\n' +
            'C9500-SW1# show cdp neighbors TenGigabitEthernet1/0/48 detail\n' +
            'Device ID: SW-TRANSIT-01 | Platform: cisco C9200L-24T | Port ID: Gi1/0/23\n' +
            '# Both SW1 and SW2 show Role: Active independently!',
          analysis:
            'High-signal hit: Fast Hello DAD frames are link-local L2 packets that CANNOT traverse an intermediate L2 switch (`SW-TRANSIT-01`)! Because indirect DAD never established (`DAD Link Status: Down`), when `Hu1/0/49` was cut, neither switch saw the peer—causing undetected **dual-active split-brain**.'
        },
        {
          id: 'c9k-dad-ind-probe-lacp',
          label: 'Inspect downstream `C9300-ACC-02` LACP Partner System IDs on `Po5`',
          command: 'show etherchannel summary\nshow lacp neighbor',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-ACC-02# show etherchannel summary\n' +
            '5   Po5(SU)   LACP   Tw1/1/1(P)  Tw1/1/2(s)   # Tw1/1/2 -> SW2 suspended!\n' +
            'C9300-ACC-02# show lacp neighbor\n' +
            'Tw1/1/1  Partner-Sys-ID: 32768,00a3.8e20.1100  State: P (Bundled)\n' +
            'Tw1/1/2  Partner-Sys-ID: 32768,f4bd.9e55.2200  State: s (Suspended - Partner Sys-ID mismatch)',
          analysis:
            'High-signal confirmation: Confirms `C9300-ACC-02` sees two distinct LACP Partner System IDs (`SW1` vs split `SW2`) because both C9500s are acting as Active simultaneously.'
        },
        {
          id: 'c9k-dad-ind-probe-err',
          label: 'Check L1 interface CRC/error counters on `Te1/0/48`',
          command: 'show interfaces TenGigabitEthernet1/0/48 counters errors',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Te1/0/48: 0 CRC, 0 Input Errors, 0 Output Errors (electrical link Up to SW-TRANSIT-01).',
          analysis:
            'Trap avoided (+7 min MTTR): Link L1 counters look spotless (`0 CRC`) only because `Te1/0/48` is plugged cleanly into the unsupported intermediate `SW-TRANSIT-01`, masking the Fast Hello L2 architectural violation.'
        },
        {
          id: 'c9k-dad-ind-probe-ospf',
          label: 'Inspect OSPF database and LSA age timers on `SW1`',
          command: 'show ip ospf neighbor\nshow ip ospf database router self-originate',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'OSPF peers flapping intermittently due to duplicate Router-ID announcements from split SW2.',
          analysis:
            'Unhelpful probe (+8 min MTTR): Duplicate OSPF Router-IDs are merely a symptom of dual-active split-brain caused by broken SVL + unsupported indirect DAD.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-dad-ind-hyp-1',
          label: 'Fast Hello DAD was routed through an intermediate L2 switch (`SW-TRANSIT-01`), which is unsupported and prevented DAD peer detection—so when `Hu1/0/49` cut, both C9500s became Active simultaneously with dual LACP Partner IDs.',
          isCorrect: true,
          feedback:
            'Verified by Stage 2 evidence: `show cdp neighbors` exposes `SW-TRANSIT-01` between `Te1/0/48` and `Te2/0/48`, `DAD Link Status` is `Down`, and `C9300-ACC-02` sees conflicting Partner System IDs.'
        },
        {
          id: 'c9k-dad-ind-hyp-2',
          label: 'VLAN 999 had STP PortFast disabled on `SW-TRANSIT-01`, delaying Fast Hello convergence by 30 seconds.',
          isCorrect: false,
          feedback:
            'Disproved by Cisco IOS-XE architecture: Fast Hello DAD strictly requires direct L2 point-to-point connections (or L1 dark fiber) and is completely unsupported across intermediate L2 switches regardless of STP timers.'
        },
        {
          id: 'c9k-dad-ind-hyp-3',
          label: 'Downstream `C9300-ACC-02` ran out of LACP system-priority values on `Po5`.',
          isCorrect: false,
          feedback:
            'Disproved: `C9300-ACC-02` is functioning normally and explicitly suspended `Tw1/1/2` to protect against divergent partner System-IDs.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-dad-ind-act-safe',
            label: 'Isolate split `SW2` user/uplink ports via OOB console to halt dual-active routing/MAC collisions, patch a direct point-to-point physical fiber link for SVL AND a separate direct physical fiber link for Fast Hello DAD (bypassing `SW-TRANSIT-01`, plus optional ePAgP DAD on a Cisco MEC), then reload `SW2` (`redundancy reload peer`) to rejoin `STANDBY HOT`.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: stops split-brain collisions immediately, eliminates the unsupported intermediate L2 hop on Fast Hello DAD, restores physical SVL diversity, and brings `SW2` back cleanly via reload.'
          },
          {
            id: 'c9k-dad-ind-act-l2pt',
            label: 'Enable `l2protocol-tunnel` on `SW-TRANSIT-01` VLAN 999 ports and leave `Te1/0/48` traversing the access switch.',
            isSafe: false,
            feedback:
              'Unsupported and brittle: Cisco explicitly mandates direct point-to-point links for Fast Hello DAD (switch-induced jitter/buffering breaks sub-second detection).'
          },
          {
            id: 'c9k-dad-ind-act-bfd',
            label: 'Delete Fast Hello DAD and configure BFD Dual-Active Detection across SVI VLAN 999 instead.',
            isSafe: false,
            feedback:
              'Invalid IOS-XE feature: Catalyst 9500 SVL does NOT support BFD for Dual-Active Detection (only Fast Hello and ePAgP are supported).'
          }
        ],
        preconditions: [
          'Verify independent OOB console access to both `SW1` and `SW2` before shutting down split `SW2` ports.',
          'Provision two physically diverse direct dark-fiber/CWDM L1 paths between MDF-A and MDF-B (zero L2 switching in between) for SVL + Fast Hello DAD.'
        ],
        riskWarning:
          'Never deploy Fast Hello DAD through an intermediate L2 switch or share a single fiber duct for both SVL and DAD. Always isolate the secondary chassis (`SW2`) before restoring SVL/DAD links into a live split-brain pair.',
        fixCommands:
          '! 1. On split SW2 OOB console, isolate production/uplink ports immediately:\n' +
          'configure terminal\n' +
          ' interface range TwentyFiveGigE2/0/1 - 47\n' +
          '  shutdown\n' +
          'end\n' +
          '! 2. Patch DIRECT physical dark fiber for SVL (Hu1/0/49<->Hu2/0/49) and\n' +
          '!    DIRECT physical fiber for Fast Hello DAD (Te1/0/48<->Te2/0/48, bypassing SW-TRANSIT-01).\n' +
          '! 3. Reload ONLY SW2 cleanly to sync as STANDBY HOT:\n' +
          'redundancy reload peer\n' +
          '! 4. Once SW2 shows STANDBY HOT and DAD Link Status == Up, unshut SW2 MEC ports:\n' +
          'configure terminal\n' +
          ' interface range TwentyFiveGigE2/0/1 - 47\n' +
          '  no shutdown\n' +
          'end',
        rollbackCommands:
          '! If direct MDF-A <-> MDF-B DAD fiber fails physical light test, keep SW2 isolated from production\n' +
          '! (access/uplink ports shutdown) while SW1 runs single-chassis until direct fiber is spliced:\n' +
          'configure terminal\n' +
          ' interface range TwentyFiveGigE2/0/1 - 47\n' +
          '  shutdown\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9500-SVL# show stackwise-virtual link\n' +
          '1  1  HundredGigE1/0/49  Up  Ready | 2  1  HundredGigE2/0/49  Up  Ready\n' +
          'C9500-SVL# show stackwise-virtual dual-active-detection\n' +
          'DAD Link Status: Up (TenGigabitEthernet1/0/48 <-> TenGigabitEthernet2/0/48)\n' +
          'C9300-ACC-02# show etherchannel summary\n' +
          '5   Po5(SU)   LACP   Tw1/1/1(P)  Tw1/1/2(P)'
      }
    }),

    // 53. C9300 StackWise split + no priority + V-Mismatch
    makeScenario({
      id: 'c9k-sim-stackwise-split-no-priority',
      title: 'Catalyst 9300 StackWise Broken Ring, Priority-1 Active Flip & `V-Mismatch` Member',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 StackWise-480',
      stage1: {
        ticketSummary:
          'After replacing a failed Switch 3 (`C9300-48P`) overnight and restoring closet power, floor 3 ports on Switch 3 are completely dead, Switch 2 unexpectedly took over as Active (`*2`), and the stack reports a degraded ring.',
        reportedTopology:
          '3-member Catalyst 9300-48P StackWise-480 access stack (`SW1`, `SW2`, replacement `SW3`) connected via `Po1` uplinks on `SW1` and `SW2`.',
        initialConstraints:
          'Do not disrupt active user sessions on `SW1` and `SW2` during business hours; recover `SW3` cleanly and restore deterministic mastership.'
      },
      stage2Probes: [
        {
          id: 'c9k-sw-probe-status',
          label: 'Inspect stack member roles, priorities, states, and StackWise ring topology',
          command: 'show switch\nshow switch stack-ports summary\nshow switch detail',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Switch#  Role    Mac Address     Priority  H/W Version  Current State\n' +
            ' 1       Standby 00a3.8e10.0100  1         V02          Ready\n' +
            '*2       Active  00a3.8e10.0080  1         V02          Ready   <-- Took Active via default Priority 1!\n' +
            ' 3       Member  7069.5a22.4400  1         V03          V-Mismatch\n\n' +
            'Sw#  Port1   Port2   Neighbor1  Neighbor2  Status\n' +
            ' 1   OK      DOWN    2          None       Half-Ring (Cable2 unseated between SW1-SW3!)\n' +
            ' 2   OK      OK      3          1          Full\n' +
            ' 3   DOWN    OK      None       2          Half-Ring',
          analysis:
            'High-signal hit: Three simultaneous issues revealed—(1) all switches sit at default `Priority 1`, letting `SW2` steal Active by tie-breaker on reboot; (2) StackPort `SW1 Port2 <-> SW3 Port1` is `DOWN` (`Half-Ring`), eliminating ring redundancy; and (3) replacement `SW3` is stuck in **`V-Mismatch`**!'
        },
        {
          id: 'c9k-sw-probe-ver',
          label: 'Check IOS-XE version, Install Mode `software auto-upgrade`, and flash capacity across members',
          command:
            'show version | include IOS XE|System image\nshow running-config | include software auto-upgrade|boot system\ndir all-filesystems | include flash-|bytes free',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Active (SW2): IOS XE 17.12.4 (flash:packages.conf)\n' +
            'SW3 (OOB console): IOS XE 17.09.04a (packages.conf)\n' +
            'Config: (NO `software auto-upgrade enable` configured!)\n' +
            'flash-1: 4210 MB free | flash-2: 4190 MB free | flash-3: 4300 MB free',
          analysis:
            'High-signal confirmation: `SW3` shipped with `17.9.4a` while `SW1`/`SW2` run `17.12.4`, and `software auto-upgrade enable` was missing—leaving `SW3` permanently in `V-Mismatch` despite ample free flash (`4.3 GB`).'
        },
        {
          id: 'c9k-sw-probe-poe',
          label: 'Check PoE power budget across stack members',
          command: 'show power inline',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Module 1 & 2 PoE normal; Module 3 unavailable (`V-Mismatch`).',
          analysis:
            'Unhelpful probe (+6 min MTTR): `SW3` ports are offline due to `V-Mismatch` software incompatibility, not a PoE fault.'
        },
        {
          id: 'c9k-sw-probe-stp',
          label: 'Verify STP root bridge and uplink Port-Channel status',
          command: 'show spanning-tree summary\nshow etherchannel summary',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Po1(SU) LACP on SW1 & SW2 stable; Rapid-PVST converged.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Uplink `Po1` is healthy; the fault is isolated to stack ring cabling, default priorities, and `SW3` software mismatch.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-sw-hyp-1',
          label: 'Default `Priority 1` on all members caused an unpredictable Active flip to `SW2`, StackWise cable `SW1<->SW3` is unseated (`Half-Ring`), and omitted `software auto-upgrade enable` kept replacement `SW3` (`17.9.4a`) stuck in `V-Mismatch` against `17.12.4`.',
          isCorrect: true,
          feedback:
            'Verified by `show switch`, `show switch stack-ports summary`, and `show version`: all three switches hold `Priority 1`, Port2/Port1 between SW1-SW3 is `DOWN`, and `SW3` lacks `17.12.4` auto-upgrade.'
        },
        {
          id: 'c9k-sw-hyp-2',
          label: 'Replacement `SW3` hardware revision `V03` is incompatible with `V02` switches in a Catalyst 9300 stack.',
          isCorrect: false,
          feedback:
            'Disproved: `V03` hardware revisions of the same C9300 model stack cleanly once IOS-XE versions match; `V-Mismatch` specifically denotes IOS-XE software mismatch.'
        },
        {
          id: 'c9k-sw-hyp-3',
          label: 'Switch 1 lost its `packages.conf` boot variable and booted into Bundle Mode.',
          isCorrect: false,
          feedback:
            'Disproved: `SW1` and `SW2` both booted cleanly from `flash:packages.conf` (`17.12.4`) and show `Ready`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-sw-act-safe',
            label: 'Reseat/replace the `SW1<->SW3` StackWise-480 cable to restore a closed Full-Ring, configure deterministic priorities (`15 / 14 / 13`) + `software auto-upgrade enable` (or upgrade `SW3` cleanly to `17.12.4`), allow `SW3` to auto-sync and reload into `Ready`, and defer optional `SW1` Active failback to an approved window.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: restores closed StackWise ring redundancy immediately, cures `V-Mismatch` without dropping `SW1`/`SW2` users, and locks future Active elections to `SW1`.'
          },
          {
            id: 'c9k-sw-act-reload-now',
            label: 'Set `switch 1 priority 15` and immediately issue `reload` on the entire stack mid-day.',
            isSafe: false,
            feedback:
              'Avoidable production outage: drops all active users on `SW1` and `SW2` when `SW3` auto-upgrade + cable seating only requires reloading `SW3`.'
          },
          {
            id: 'c9k-sw-act-renumber',
            label: 'Execute `switch 2 renumber 1` live without verifying provisioning or ring integrity.',
            isSafe: false,
            feedback:
              'High risk: renumbering on a broken Half-Ring without fixing `V-Mismatch` or priorities causes interface-ID collisions and extended downtime.'
          }
        ],
        preconditions: [
          'Verify `flash-1:`, `flash-2:`, and `flash-3:` each have `>= 2.5x` image size free before triggering `software auto-upgrade`.',
          'Confirm StackPower and StackWise-480 cable locking screws are physically seated when repairing `SW1<->SW3`.'
        ],
        riskWarning:
          'Never leave StackWise members at default `Priority 1`; any power blink can shift Active mastership randomly. Always close the StackWise ring before reloading individual members so surviving switches retain connectivity.',
        fixCommands:
          '! 1. Enforce deterministic priorities and enable Install-Mode auto-upgrade:\n' +
          'configure terminal\n' +
          ' switch 1 priority 15\n' +
          ' switch 2 priority 14\n' +
          ' switch 3 priority 13\n' +
          ' software auto-upgrade enable\n' +
          'end\n' +
          'write memory\n' +
          '! 2. Reseat/replace StackWise-480 cable between SW1 Port2 and SW3 Port1.\n' +
          '! 3. Trigger upgrade sync on SW3 (or reload ONLY member 3 if needed):\n' +
          'software auto-upgrade\n' +
          '! (Wait for SW3 auto-copy, extract, reload -> Ready)\n' +
          'show switch\n' +
          'show switch stack-ports summary',
        rollbackCommands:
          '! If SW3 fails auto-upgrade due to corrupted local flash, isolate ONLY SW3 (do not reload SW1/SW2),\n' +
          '! re-image SW3 standalone via USB/Install Mode to 17.12.4, then rejoin the ring:\n' +
          'configure terminal\n' +
          ' no software auto-upgrade enable\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-ACC# show switch\n' +
          ' 1       Standby 00a3.8e10.0100  15        V02          Ready\n' +
          '*2       Active  00a3.8e10.0080  14        V02          Ready\n' +
          ' 3       Member  7069.5a22.4400  13        V03          Ready\n' +
          'C9300-ACC# show switch stack-ports summary\n' +
          ' 1   OK  OK  2  3  Full\n' +
          ' 2   OK  OK  3  1  Full\n' +
          ' 3   OK  OK  1  2  Full'
      }
    }),

    // 54. StackPower pool collapse under 115V derating
    makeScenario({
      id: 'c9k-sim-stackpower-pool-collapse',
      title: 'Catalyst 9300 StackPower Pool Collapse Under 115V PSU Derating & Single UPS Trip',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 StackPower',
      stage1: {
        ticketSummary:
          'UPS-A in IDF-04 tripped onto bypass maintenance 5 minutes ago. Although each Catalyst 9300 has two `PWR-C1-1900WAC-P` power supplies and UPS-B stayed online, 28 Wi-Fi 6E APs across all 4 stack members suddenly lost PoE (`ILPOWER-3-CONTROLLER_PORT_ERR` / `power inline` denied)!',
        reportedTopology:
          '4-member C9300-48UXM StackPower ring (`SP_POOL_01` in `Power-sharing` mode); each switch holds 2x `PWR-C1-1900WAC-P` (PSU-A -> UPS-A 115V PDU, PSU-B -> UPS-B 115V PDU), driving 160 PoE/UPOE endpoints (~`4,850W` total demand + `1,150W` system chassis draw).',
        initialConstraints:
          'Restore Wi-Fi AP PoE cleanly without overloading UPS-B branch circuits or dropping critical emergency phones.'
      },
      stage2Probes: [
        {
          id: 'c9k-sp-probe-stackpower',
          label: 'Inspect StackPower pool budget, PSU input voltage derating, and operational mode',
          command: 'show stack-power\nshow stack-power detail\nshow env power all',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Power Stack Name: SP_POOL_01 | Mode: SP-PS (Power-sharing) | Topology: Ring\n' +
            'Allocated Power: 6000W -> Total Available Power (after UPS-A trip): 6000W? NO -> 4 x 1500W = 6000W MINUS reserve!\n\n' +
            'Switch  PS-A (UPS-A)       PS-B (UPS-B 115V)\n' +
            '1       0W (Input Loss)    1500W (PWR-C1-1900WAC-P DERATED @ 115V AC!)\n' +
            '2       0W (Input Loss)    1500W (PWR-C1-1900WAC-P DERATED @ 115V AC!)\n' +
            '3       0W (Input Loss)    1500W (PWR-C1-1900WAC-P DERATED @ 115V AC!)\n' +
            '4       0W (Input Loss)    1500W (PWR-C1-1900WAC-P DERATED @ 115V AC!)\n' +
            'Available: 6000W | Chassis Sys Power: 1280W | Remaining PoE Budget: 4720W vs 4850W+ peak + priority reserve -> 28 low-priority AP ports SHED!',
          analysis:
            'High-signal hit: Architects sized the pool assuming `4 x 1900W = 7600W` on UPS-B alone! In reality, **`PWR-C1-1900WAC-P` derates from `1900W` (at 200-240V) down to `1500W` at `115V AC`** (`4 x 1500W = 6000W` total), leaving only `~4720W` for PoE after chassis draw—not enough for `4850W` of AP/IoT load when UPS-A tripped!'
        },
        {
          id: 'c9k-sp-probe-poe',
          label: 'Inspect PoE allocation, port priorities, and shedding events',
          command:
            'show power inline\nshow logging | include ILPOWER|STACKPOWER|POWER_DENIED',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '%ILPOWER-5-POWER_GRANTED / %STACKPOWER-4-INSUFFICIENT_PWR: StackPower budget exceeded (6000W cap @ 115V); shedding ports without `power inline port priority high` (APs on Gi1/0/1-12, Gi2/0/1-16).',
          analysis:
            'High-signal confirmation: StackPower shed lower-priority AP ports deterministically because `power inline port priority high` was missing on APs and 115V PSU derating left a `1,600W` deficit vs the 240V datasheet calculation.'
        },
        {
          id: 'c9k-sp-probe-stp',
          label: 'Check StackWise-480 ring cables and switch roles',
          command: 'show switch\nshow switch stack-ports summary',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'All 4 switches Ready, StackWise-480 Full-Ring OK.',
          analysis:
            'Unhelpful probe (+6 min MTTR): StackWise data cables are healthy; the fault is strictly in the separate StackPower electrical pool under 115V derating.'
        },
        {
          id: 'c9k-sp-probe-temp',
          label: 'Check chassis temperature sensors and fan trays',
          command: 'show env temperature\nshow env fan',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'All inlets 26C (GREEN), fans OK.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Thermal sensors are normal; PSUs tripped into deficit strictly from 115V wattage derating plus UPS-A loss.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-sp-hyp-1',
          label: 'Running `PWR-C1-1900WAC-P` PSUs on `115V AC` derated each unit from `1900W` to `1500W` (`-1600W` across 4 switches); when UPS-A dropped, UPS-B alone (`6000W` total) could not cover chassis + `4850W` PoE load, shedding APs.',
          isCorrect: true,
          feedback:
            'Verified by `show env power all` and `show stack-power detail`: each `1900W` PSU on 115V outputs `1500W`, causing immediate StackPower PoE shedding upon UPS-A loss.'
        },
        {
          id: 'c9k-sp-hyp-2',
          label: 'StackPower mode `Power-sharing` blocked PSUs from sharing watts across switches.',
          isCorrect: false,
          feedback:
            'Disproved: `Power-sharing` (`SP-PS`) actively pools all available PSU wattage across the ring; the physical capacity simply hit the `4 x 1500W` 115V ceiling.'
        },
        {
          id: 'c9k-sp-hyp-3',
          label: 'Cisco IOS-XE 17.12 caps PoE output at `30W` per port until `hw-module upoe-plus` is enabled.',
          isCorrect: false,
          feedback:
            'Disproved: Logs confirm `%STACKPOWER-4-INSUFFICIENT_PWR` pool exhaustion, not per-port classification failure.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-sp-act-safe',
            label: 'Restore UPS-A input feed cleanly (or temporarily shed non-critical desk/lab PoE ports), prioritize critical APs & emergency phones (`power inline port priority high` / `critical`), and plan upgrade to `208V/240V` PDUs (unlocking full `1900W` per PSU) or add StackPower split/expanded power shelves so N+1 survives 115V single-UPS loss.',
            isSafe: true,
            feedback:
              'Correct engineering fix: restores power safely within electrical circuit limits, protects APs via PoE priority policies, and resolves the root 115V vs 240V power-budget design flaw.'
          },
          {
            id: 'c9k-sp-act-redundant',
            label: 'Switch StackPower mode to `redundant strict` immediately while UPS-A is still offline.',
            isSafe: false,
            feedback:
              'Severe PoE outage: `redundant` reserves the largest PSU (`1500W`) out of the usable pool, slashing usable power on UPS-B from `6000W` down to `4500W` and dropping even MORE APs/phones!'
          },
          {
            id: 'c9k-sp-act-static',
            label: 'Hard-code `power inline static max 60000` on all 48 ports per switch to override StackPower shedding.',
            isSafe: false,
            feedback:
              'Dangerous overload: cannot create physical wattage and trips PSU/UPS overcurrent protection.'
          }
        ],
        preconditions: [
          'Verify facility UPS-B branch breaker headroom (`A` load) before restoring additional PoE draw on a single feed.',
          'Document critical PoE devices (Wi-Fi 6E APs, emergency paging, badge access) vs deferrable PoE endpoints.'
        ],
        riskWarning:
          'Never size Catalyst 9300 `PWR-C1-1900WAC-P` budgets at `1900W` unless supplied by `200–240V AC` PDUs; at `115–127V AC`, Cisco strictly derates output to `1500W` per PSU. Also remember `Redundant` StackPower mode subtracts one full PSU from usable capacity.',
        fixCommands:
          '! 1. Apply PoE priority so critical APs and emergency endpoints survive brownouts:\n' +
          'configure terminal\n' +
          ' interface range TwentyFiveGigE1/0/1 - 12\n' +
          '  description CRITICAL-WIFI-APS\n' +
          '  power inline port priority high\n' +
          ' ! Temporarily admin-shut non-critical PoE test ports if UPS-A remains offline:\n' +
          ' interface range GigabitEthernet4/0/25 - 48\n' +
          '  power inline never\n' +
          'end\n' +
          '! 2. Restore UPS-A feed -> verify 1500W x 8 PSUs (or 1900W x 8 on 208/240V upgrade):\n' +
          'show stack-power detail\n' +
          'show power inline',
        rollbackCommands:
          '! Re-enable deferred access ports once UPS-A (or 208V/240V PDU upgrade) restores N+1 headroom:\n' +
          'configure terminal\n' +
          ' interface range GigabitEthernet4/0/25 - 48\n' +
          '  no power inline never\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-IDF04# show stack-power\n' +
          'SP_POOL_01  SP-PS  Ring  12000W Total (8x1500W @ 115V; or 15200W @ 208V)  Allocated: 6130W  Available: 5870W\n' +
          'C9300-IDF04# show power inline | include Gi1/0/1\n' +
          'Gi1/0/1  auto  on  45.0  CW9166I-B  4  High'
      }
    }),

    // 55. LACP vs Static mode on loop/flap
    makeScenario({
      id: 'c9k-sim-lacp-static-mode-on-loop',
      title: 'EtherChannel `mode on` Facing LACP `active` Causing Stand-Alone `(I)` Ports & L2 MAC Flaps',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300/9500 IOS-XE 17.12 L2',
      stage1: {
        ticketSummary:
          'Right after adding a second 25G uplink (`Tw1/1/2`) to access switch `C9300-ACC-08`, user VLANs 110–120 suffered 40% packet loss and core switch `C9500-DIST-01` began spamming `%SW_MATM-4-MACFLAP_NOTIF` and STP topology change alerts.',
        reportedTopology:
          '`C9300-ACC-08` (`Tw1/1/1`, `Tw1/1/2` in `Po12`) uplinked to `C9500-DIST-01` (`Tw1/0/25`, `Tw1/0/26` in `Po12`). Prior to adding `Tw1/1/2`, single link `Tw1/1/1` passed traffic without noticeable flaps.',
        initialConstraints:
          'Eliminate MAC flaps and packet loss immediately while maintaining redundant dual-25G uplink bandwidth.'
      },
      stage2Probes: [
        {
          id: 'c9k-lacp-on-probe-ec',
          label: 'Compare `show etherchannel summary` and `show lacp neighbor` on BOTH switches',
          command:
            '! On C9500-DIST-01 & C9300-ACC-08:\nshow etherchannel summary\nshow lacp neighbor\nshow running-config interface Port-channel12',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-ACC-08# show etherchannel summary\n' +
            '12  Po12(SU)  -     Tw1/1/1(P)   Tw1/1/2(P)   <-- Protocol "-" = STATIC mode on!\n\n' +
            'C9500-DIST-01# show etherchannel summary\n' +
            '12  Po12(SD)  LACP  Tw1/0/25(I)  Tw1/0/26(I)  <-- "(I)" Stand-alone! Po12 is DOWN!\n' +
            'C9500-DIST-01# show lacp neighbor\n' +
            '(0 LACP neighbors detected on Tw1/0/25 or Tw1/0/26!)',
          analysis:
            'High-signal hit: `C9300-ACC-08` uses **`mode on`** (static EtherChannel, protocol `-`), transmitting zero LACP PDUs! Meanwhile `C9500-DIST-01` uses **`mode active`** (`LACP`). Without LACP PDUs, `C9500` demoted BOTH `Tw1/0/25` and `Tw1/0/26` into **stand-alone `(I)`** ports—acting as two independent L2 links facing one bundled `Po12` on `C9300`!'
        },
        {
          id: 'c9k-lacp-on-probe-stp',
          label: 'Inspect Spanning Tree port states and MAC flap syslog on `C9500-DIST-01`',
          command: 'show spanning-tree vlan 110\nshow logging | include MACFLAP|EC-5-STAY_IND',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '%EC-5-UNBUNDLE: Interface Tw1/0/25 left the port-channel Po12\n' +
            '%SW_MATM-4-MACFLAP_NOTIF: Host 0050.56ab.1122 in vlan 110 is flapping between port Tw1/0/25 and port Tw1/0/26\n' +
            '# C9300 treats Tw1/1/1+Tw1/1/2 as one Po12 (hash-spraying same source MAC across both links),\n' +
            '# while C9500 treats Tw1/0/25 & Tw1/0/26 as two separate L2 switchports!',
          analysis:
            'High-signal confirmation: Confirms `C9300` hashes frames from a single MAC across `Tw1/1/1` and `Tw1/1/2` (or sends BPDUs asymmetrically), while `C9500` learns the exact same MACs bouncing between independent ports `Tw1/0/25` and `Tw1/0/26`—causing massive MAC flaps and traffic blackholing.'
        },
        {
          id: 'c9k-lacp-on-probe-optics',
          label: 'Check SFP28 transceiver power and link errors on `Tw1/1/2`',
          command: 'show interfaces Tw1/1/2 transceiver detail\nshow interfaces Tw1/1/2 counters errors',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Rx Power: -2.5 dBm, Tx Power: -1.9 dBm, 0 CRC errors.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Physical optics on `Tw1/1/2` are clean; adding the second link merely exposed the pre-existing `mode on` vs LACP mismatch that was hidden when only 1 link existed.'
        },
        {
          id: 'c9k-lacp-on-probe-hash',
          label: 'Inspect global `port-channel load-balance` algorithm',
          command: 'show etherchannel load-balance',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'EtherChannel Load-Balancing: src-dst-mixed-ip-port.',
          analysis:
            'Unhelpful probe (+8 min MTTR): Load-balancing hashes are irrelevant while `C9500` has no active LACP bundle (`Po12(SD)`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-lacp-on-hyp-1',
          label: '`C9300-ACC-08` has static `channel-group 12 mode on` while `C9500-DIST-01` runs LACP `mode active`, putting `C9500` members into stand-alone `(I)` mode facing a single bundled `Po12` and triggering MAC flaps + split forwarding.',
          isCorrect: true,
          feedback:
            'Verified by `show etherchannel summary`: `C9300` displays protocol `-` (`mode on`) while `C9500` displays `LACP` with both members in `(I)` stand-alone state and 0 LACP neighbors.'
        },
        {
          id: 'c9k-lacp-on-hyp-2',
          label: 'Native VLAN mismatch between `Tw1/1/1` and `Tw1/1/2` prevented LACP formation.',
          isCorrect: false,
          feedback:
            'Disproved: LACP PDU exchange operates untagged on the slow-protocol multicast MAC regardless of native VLAN, and `C9300` had `mode on` (zero LACP PDUs sent).'
        },
        {
          id: 'c9k-lacp-on-hyp-3',
          label: 'Switch `C9500-DIST-01` reached maximum EtherChannel group IDs.',
          isCorrect: false,
          feedback:
            'Disproved: `Po12` already exists and reports `LACP` waiting for PDUs on `Tw1/0/25-26(I)`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-lacp-on-act-safe',
            label: 'Temporarily `shutdown` secondary member `Tw1/1/2` on `C9300-ACC-08` to stop the MAC flap immediately on `Tw1/1/1`, convert `C9300-ACC-08` `Tw1/1/1-2` to `channel-group 12 mode active` (preserving remote access via `Tw1/1/1` if `C9500` `Tw1/0/25` falls back `(I)` during cutover, or using `reload in 5` rollback guard), verify `Po12(SU)` LACP `(P)`, then `no shutdown` `Tw1/1/2`.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: stops MAC flapping immediately, migrates cleanly to active LACP negotiation matching `C9500-DIST-01`, and protects remote manageability during port-channel mode transition.'
          },
          {
            id: 'c9k-lacp-on-act-static',
            label: 'Change `C9500-DIST-01` from LACP `active` to `channel-group 12 mode on` to match `C9300-ACC-08`.',
            isSafe: false,
            feedback:
              'Poor architecture: static `mode on` disables LACP partner-ID and miswiring detection, risking catastrophic loops during future SVL splits or fiber cross-patching.'
          },
          {
            id: 'c9k-lacp-on-act-suspend-disable',
            label: 'Run `no lacp suspend-individual` on `C9500-DIST-01` and leave `C9300` in `mode on`.',
            isSafe: false,
            feedback:
              'Worsens failure: `C9500` already uses stand-alone `(I)` behavior (like `no lacp suspend-individual`), which is the exact reason `Tw1/0/25` and `Tw1/0/26` are flapping MACs!'
          }
        ],
        preconditions: [
          'Arm `reload in 5` (or configure `archive` rollback timer) before changing the active uplink channel-group mode on a remote access switch.',
          'Verify `Po12` allowed VLANs, native VLAN, and MTU match identically on `C9300` and `C9500`.'
        ],
        riskWarning:
          'Never pair `mode on` with LACP `active`/`passive`, and note that on IOS-XE, `lacp suspend-individual` is recommended on dual-homed LACP ports (except PXE single-link servers) so un-negotiated ports suspend `(s)` instead of creating `(I)` MAC-flap loops.',
        fixCommands:
          '! 1. Arm safety timer & shut secondary member Tw1/1/2 on C9300-ACC-08 to stop MAC flap:\n' +
          'reload in 5\n' +
          'configure terminal\n' +
          ' interface TwentyFiveGigE1/1/2\n' +
          '  shutdown\n' +
          ' ! 2. Convert Tw1/1/1-2 from static mode on to LACP active (rebuild Po12 if IOS-XE rejects live mode swap):\n' +
          ' default interface range TwentyFiveGigE1/1/1 - 2\n' +
          ' interface range TwentyFiveGigE1/1/1 - 2\n' +
          '  switchport mode trunk\n' +
          '  switchport trunk allowed vlan 110-120\n' +
          '  channel-group 12 mode active\n' +
          ' ! Keep Tw1/1/2 shutdown until Tw1/1/1 bundles (P) cleanly:\n' +
          ' interface TwentyFiveGigE1/1/2\n' +
          '  no shutdown\n' +
          'end\n' +
          'reload cancel\n' +
          'write memory',
        rollbackCommands:
          '! If remote SSH drops during interface rebuild, wait for `reload in 5` automatic revert,\n' +
          '! OR via console restore single-link trunk on Tw1/1/1 without channel-group:\n' +
          'configure terminal\n' +
          ' interface TwentyFiveGigE1/1/2\n' +
          '  shutdown\n' +
          ' interface TwentyFiveGigE1/1/1\n' +
          '  no channel-group 12\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9500-DIST-01# show etherchannel summary\n' +
          '12  Po12(SU)  LACP  Tw1/0/25(P)  Tw1/0/26(P)\n' +
          'C9500-DIST-01# show lacp neighbor\n' +
          'Tw1/0/25  32768,00a3.8e44.9900  0x11  P (Bundled)\n' +
          'Tw1/0/26  32768,00a3.8e44.9900  0x12  P (Bundled)'
      }
    }),

    // 56. EtherChannel hash polarization
    makeScenario({
      id: 'c9k-sim-etherchannel-hash-polarization',
      title: 'Multi-Tier EtherChannel Hash Polarization Saturating 1/8 Members During Backups',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 EtherChannel',
      stage1: {
        ticketSummary:
          'Nightly backup replication jobs between DC Storage (`10.40.10.50`) and DR Replication Appliance (`10.40.90.20`) suffer severe TCP throughput throttling (`9.4 Gbps` ceiling) and packet drops—yet SolarWinds shows the `200G` (8x25G) inter-building Port-Channel averaging only `13%` utilization.',
        reportedTopology:
          '`C9500-DC-LEAF` ==[`Po10`: 8x25G]==> `C9500-CORE-01` ==[`Po20`: 8x25G]==> `C9500-DR-LEAF`. Multiple parallel TCP streams run between `10.40.10.50` and `10.40.90.20` on distinct ephemeral source ports.',
        initialConstraints:
          'Do not bounce active `Po10` or `Po20` Port-Channels during backup window; resolve imbalance without dropping live storage traffic.'
      },
      stage2Probes: [
        {
          id: 'c9k-hash-probe-counters',
          label: 'Check per-member 5-min output rates, drops, and global EtherChannel hash method',
          command:
            'show etherchannel load-balance\nshow interfaces range TwentyFiveGigE1/0/1 - 8 | include line protocol|output rate|drops\ntest etherchannel load-balance interface Port-channel 10 ip 10.40.10.50 10.40.90.20',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9500-DC-LEAF# show etherchannel load-balance\n' +
            'EtherChannel Load-Balancing Configuration: Global: src-dst-ip\n' +
            'C9500-CORE-01# show etherchannel load-balance\n' +
            'EtherChannel Load-Balancing Configuration: Global: src-dst-ip\n\n' +
            'C9500-DC-LEAF# show interfaces range Tw1/0/1 - 8 | include line|output rate|drops\n' +
            'Tw1/0/1: 30 sec output rate 24810000000 bits/sec (99%!), Total output drops: 842910\n' +
            'Tw1/0/2..Tw1/0/8: 30 sec output rate 320000000 bits/sec (~1.2% each, 0 drops)',
          analysis:
            'High-signal hit: Both tiers use L3-only **`src-dst-ip`**! Because all 16 parallel TCP backup streams share the exact same IP pair (`10.40.10.50 <-> 10.40.90.20`), `src-dst-ip` ignores TCP ports and hashes every single stream onto `Tw1/0/1` (`24.8 Gbps` saturated) while `Tw1/0/2..8` sit empty—AND `C9500-CORE-01` re-hashes the identical `src-dst-ip` onto the exact polarized member of `Po20`!'
        },
        {
          id: 'c9k-hash-probe-test',
          label: 'Run `test etherchannel load-balance` with L4 TCP port simulation',
          command:
            'test etherchannel load-balance interface Port-channel 10 ip 10.40.10.50 10.40.90.20\nshow etherchannel 10 port-channel',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Would select TwentyFiveGigE1/0/1 of Po10 for ALL TCP ports (L4 ports ignored under src-dst-ip).\n' +
            'Po10 has 8 active (P) members in LACP; 8/8 links healthy.',
          analysis:
            'High-signal confirmation: Proves all 8 member links are bundled and healthy, and confirms `src-dst-ip` deterministically locks all backup streams onto one member regardless of TCP source port.'
        },
        {
          id: 'c9k-hash-probe-mtu',
          label: 'Inspect jumbo MTU settings on `Po10` and `Po20`',
          command: 'show interfaces Port-channel 10 | include MTU',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'MTU 9216 bytes, BW 200000000 Kbit/sec.',
          analysis:
            'Unhelpful probe (+7 min MTTR): MTU is uniform (`9216`) and has nothing to do with single-member `25G` flow saturation.'
        },
        {
          id: 'c9k-hash-probe-fec',
          label: 'Verify 25G RS-FEC and optical DOM values across `Tw1/0/1-8`',
          command: 'show interfaces TwentyFiveGigE1/0/1 transceiver detail',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Rx -2.1 dBm, Tx -1.6 dBm, 0 CRC errors.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Optics are clean; drops are pure `Total output drops` from hash saturation on `Tw1/0/1`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-hash-hyp-1',
          label: 'L3-only `src-dst-ip` hashing across both EtherChannel tiers ignores ephemeral L4 TCP ports, pinning all parallel backup streams between `10.40.10.50` and `10.40.90.20` onto a single `25G` member (`Tw1/0/1`) and polarizing downstream `Po20`.',
          isCorrect: true,
          feedback:
            'Verified by `show etherchannel load-balance` (`src-dst-ip`) and `Tw1/0/1` hitting `24.8 Gbps` with output drops while `Tw1/0/2..8` carry `<2%`.'
        },
        {
          id: 'c9k-hash-hyp-2',
          label: 'LACP suspended `Tw1/0/2..8` due to mismatched speed on `Po10`.',
          isCorrect: false,
          feedback:
            'Disproved: `show etherchannel 10 port-channel` confirms all 8 members are bundled `(P)` and passing `~320 Mbps` of background traffic.'
        },
        {
          id: 'c9k-hash-hyp-3',
          label: 'A single TCP stream can exceed 25 Gbps across EtherChannel only when `lacp rate fast` is configured.',
          isCorrect: false,
          feedback:
            'Disproved: Multiple parallel TCP streams are running (with unique L4 ports); `lacp rate fast` only changes control-plane PDU timers, not per-packet hashing (and per-flow ordering still caps any single TCP socket to 1 member link).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-hash-act-safe',
            label: 'Change global hashing to **`port-channel load-balance src-dst-mixed-ip-port`** on leaf/core switches (and vary algorithm across multi-tier hops, e.g., `src-dst-port` or Catalyst UADP extended hash offset on the core tier to prevent re-polarization), verify distribution with `test etherchannel load-balance`, and confirm balanced rates across `Tw1/0/1..8`.',
            isSafe: true,
            feedback:
              'Correct fix: incorporates L4 TCP/UDP port entropy without reordering packets within any single flow, spreads the 16 parallel backup TCP sessions across all 8x25G members, and cures multi-tier polarization.'
          },
          {
            id: 'c9k-hash-act-perpacket',
            label: 'Configure round-robin per-packet load balancing across `Po10`.',
            isSafe: false,
            feedback:
              'Severe TCP degradation: Catalyst 9000 enforces per-flow hashing specifically to avoid out-of-order TCP packet delivery (which triggers massive spurious TCP fast-retransmits).'
          },
          {
            id: 'c9k-hash-act-rebounce',
            label: 'Shut down `Tw1/0/1` permanently so traffic falls onto `Tw1/0/2`.',
            isSafe: false,
            feedback:
              'Ineffective: re-hashes all `10.40.10.50 <-> 10.40.90.20` streams onto one other link out of 7, still capping backups at 25G!'
          }
        ],
        preconditions: [
          'Verify whether non-IP or MPLS/GRE encapsulated traffic traverses `Po10` (`src-dst-mixed-ip-port` handles L2+L3+L4 cleanly).',
          'Apply `port-channel load-balance` change during low peak micro-window (brief re-hash shifts flows once across members).'
        ],
        riskWarning:
          'Remember a single TCP flow remains capped at one member link speed (25G) to guarantee in-order delivery; spreading multi-stream backups across 8 members requires L4 port entropy (`src-dst-mixed-ip-port`) AND distinct hash algorithms/seeds across consecutive multi-tier EtherChannels to avoid downstream polarization.',
        fixCommands:
          '! On C9500-DC-LEAF & C9500-DR-LEAF (L2+L3+L4 entropy):\n' +
          'configure terminal\n' +
          ' port-channel load-balance src-dst-mixed-ip-port\n' +
          'end\n' +
          '! On intermediate C9500-CORE-01 (use distinct L4 tuple/offset to break multi-tier polarization):\n' +
          'configure terminal\n' +
          ' port-channel load-balance src-dst-port\n' +
          'end\n' +
          '! Verify multi-stream distribution:\n' +
          'test etherchannel load-balance interface Port-channel 10 ip-l4port 10.40.10.50 10.40.90.20 49152 445\n' +
          'test etherchannel load-balance interface Port-channel 10 ip-l4port 10.40.10.50 10.40.90.20 49153 445',
        rollbackCommands:
          'configure terminal\n' +
          ' port-channel load-balance src-dst-ip\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9500-DC-LEAF# show interfaces range Tw1/0/1 - 8 | include output rate|drops\n' +
          'Tw1/0/1..Tw1/0/8: 3.1 - 3.6 Gbps each (~13% balanced across all 8 links, 0 output drops)\n' +
          'Backup replication throughput jumped from 9.4 Gbps to 26.8 Gbps.'
      }
    }),

    // 57. MSTP Region Digest Boundary split
    makeScenario({
      id: 'c9k-sim-mstp-region-digest-boundary',
      title: 'MSTP Region MD5 Digest Mismatch Splitting Campus Into Accidental CST Boundary',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300/9500 IOS-XE 17.12 MSTP',
      stage1: {
        ticketSummary:
          'Immediately after provisioning new VLAN `340` into MST Instance 2 on distribution switch `C9500-DIST-01`, multiple access buildings on `VLAN 110` and `VLAN 220` lost default gateway reachability or shifted traffic through an unexpected low-bandwidth standby path.',
        reportedTopology:
          'Distribution pair `C9500-DIST-01` (Intended Root for MST 1 & 2) + `C9500-DIST-02` connected via redundant trunks to `C9300-ACC-05` (`MST Region: CORP-CAMPUS`, `Revision 12`, Instance 1 = VLANs 100-199, Instance 2 = VLANs 200-299).',
        initialConstraints:
          'Restore clean MSTP Region cohesion across `DIST-01`, `DIST-02`, and all `C9300` access switches without causing prolonged L2 reconvergence.'
      },
      stage2Probes: [
        {
          id: 'c9k-mst-probe-cfg',
          label: 'Compare MST region Name, Revision, and Configuration Digest across peers',
          command:
            '! On C9500-DIST-01, C9500-DIST-02, and C9300-ACC-05:\nshow spanning-tree mst configuration\nshow spanning-tree mst configuration digest',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9500-DIST-01# show spanning-tree mst configuration\n' +
            'Name [CORP-CAMPUS] | Revision 12 | Configuration Digest 0x9A4F22C8110E...\n' +
            'Instance 1: 100-199 | Instance 2: 200-299,340\n\n' +
            'C9500-DIST-02 & C9300-ACC-05# show spanning-tree mst configuration\n' +
            'Name [CORP-CAMPUS] | Revision 12 | Configuration Digest 0x4C118B0032AA...\n' +
            'Instance 1: 100-199 | Instance 2: 200-299',
          analysis:
            'High-signal hit: Adding VLAN `340` to Instance 2 ONLY on `C9500-DIST-01` changed `DIST-01`’s 16-byte MD5 **Configuration Digest** (`0x9A4F...` vs `0x4C11...`)! Even though `Name` and `Revision` match, MSTP requires ALL THREE attributes—Name, Revision, and VLAN-to-Instance Digest—to be identical, so `DIST-01` split out into its own isolated MST Region!'
        },
        {
          id: 'c9k-mst-probe-int',
          label: 'Inspect MST0 and MST2 interface roles (`Bound`) on `C9300-ACC-05` & `DIST-02`',
          command: 'show spanning-tree mst 0\nshow spanning-tree mst 2',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-ACC-05# show spanning-tree mst 2\n' +
            'Po1 (to DIST-01)  Altn BLK  128.1  Bound(RSTP)  <-- Boundary port blocked or collapsed onto CIST/MST0!',
          analysis:
            'High-signal confirmation: `Bound(RSTP)` explicitly proves `C9300-ACC-05` views `DIST-01` as a foreign CST/MST region boundary, forcing all traffic across the boundary onto MST0 (CIST) instead of honoring per-instance Instance 1/2 Root topologies.'
        },
        {
          id: 'c9k-mst-probe-vtp',
          label: 'Check VTP domain and operating mode',
          command: 'show vtp status',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'VTP Operating Mode: Transparent | VTP Version: 2.',
          analysis:
            'Unhelpful probe (+6 min MTTR): VTP Transparent does not synchronize MST configurations automatically (`VTP v3 MST` is not in use); MST region mismatches must be fixed in MST config directly.'
        },
        {
          id: 'c9k-mst-probe-udld',
          label: 'Check UDLD state on `Po1` trunk links',
          command: 'show udld neighbors',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'All optical links Bidirectional.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Physical links are healthy; the fault is purely an MSTP region MD5 digest mismatch.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-mst-hyp-1',
          label: 'Updating `instance 2 vlan 340` solely on `C9500-DIST-01` altered its MST Configuration Digest, breaking regional parity with `DIST-02` and `C9300` switches and forcing an unintended CST/MST boundary split (`Bound`).',
          isCorrect: true,
          feedback:
            'Verified by `show spanning-tree mst configuration digest` (`0x9A4F...` vs `0x4C11...`) and `Bound(RSTP)` flags on `show spanning-tree mst 2`.'
        },
        {
          id: 'c9k-mst-hyp-2',
          label: 'VLAN `340` lacked an active SVI on `C9300-ACC-05`, causing MSTP to suspend Instance 2.',
          isCorrect: false,
          feedback:
            'Disproved: L2 switches do not need SVIs for MST instances; MST region membership depends solely on matching Name, Revision, and VLAN-to-Instance Digest.'
        },
        {
          id: 'c9k-mst-hyp-3',
          label: 'MSTP `max-hops` (20) expired between `DIST-01` and `ACC-05`.',
          isCorrect: false,
          feedback:
            'Disproved: Topology is 1–2 hops deep and `Bound` explicitly signals an MST digest boundary mismatch.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-mst-act-safe',
            label: 'Restore immediate parity by reverting `no instance 2 vlan 340` on `C9500-DIST-01` (or pushing identical `instance 2 vlan 200-299,340` atomically across ALL region switches—`DIST-01`, `DIST-02`, and `C9300` access switches—using Ansible/Netmiko), then verify identical `Configuration Digest` and removal of `Bound` port flags.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: immediately unifies the MSTP Region MD5 digest across all switches so Instances 1 & 2 converge natively without CST boundary distortion.'
          },
          {
            id: 'c9k-mst-act-mode-pvst',
            label: 'Switch `C9500-DIST-01` to `spanning-tree mode rapid-pvst` mid-incident while peers stay on MSTP.',
            isSafe: false,
            feedback:
              'Disruptive: creates a full PVST-MST simulation boundary with root-port instability and breaks per-instance traffic engineering.'
          },
          {
            id: 'c9k-mst-act-rev',
            label: 'Bump only `revision 13` on `C9500-DIST-01` without changing `DIST-02` or access switches.',
            isSafe: false,
            feedback:
              'Worsens mismatch: Revision number itself must also match identically across every switch in the MST region!'
          }
        ],
        preconditions: [
          'Capture `show spanning-tree mst configuration` on all switches before editing.',
          'When adding VLANs to an MST instance in production, push to ALL region switches simultaneously via automation (or pre-map contiguous VLAN blocks to MST instances during initial design!).'
        ],
        riskWarning:
          'Editing `spanning-tree mst configuration` takes effect only when exiting MST sub-mode (`exit`), and ANY single-switch difference in Name, Revision, or VLAN-to-Instance Digest splits the switch into a separate MST Region—collapsing traffic onto CST Instance 0.',
        fixCommands:
          '! Option A (Fastest Emergency Restore on C9500-DIST-01): Revert uncoordinated VLAN 340 edit\n' +
          '! Option B (Planned Rollout across ALL region switches DIST-01, DIST-02, ACC-* together):\n' +
          'configure terminal\n' +
          ' spanning-tree mst configuration\n' +
          '  name CORP-CAMPUS\n' +
          '  revision 13\n' +
          '  instance 1 vlan 100-199\n' +
          '  instance 2 vlan 200-299,340\n' +
          '  exit\n' +
          'end\n' +
          'show spanning-tree mst configuration digest\n' +
          'show spanning-tree mst 2',
        rollbackCommands:
          'configure terminal\n' +
          ' spanning-tree mst configuration\n' +
          '  revision 12\n' +
          '  no instance 2 vlan 340\n' +
          '  exit\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'All switches report: Name [CORP-CAMPUS] | Revision 13 | Digest 0x9A4F22C8110E...\n' +
          'C9300-ACC-05# show spanning-tree mst 2\n' +
          'Po1  Root FWD  128.1  P2p  (Zero Bound flags remaining!)'
      }
    }),

    // 58. Unidirectional fiber & UDLD/Loop Guard
    makeScenario({
      id: 'c9k-sim-unidirectional-fiber-udld',
      title: 'Unidirectional Fiber Fault Breaking Blocking Port Into L2 Loop Without Loop Guard / UDLD Aggressive',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 STP / UDLD',
      stage1: {
        ticketSummary:
          'Building B access switch `C9300-BLDG-B` suddenly triggered a catastrophic L2 storm on `VLAN 210`: CPU hit `98%`, `%SW_MATM-4-MACFLAP_NOTIF` fires continuously, and all building users lost connectivity—yet BOTH fiber uplinks (`Te1/1/1` to `DIST-1`, `Te1/1/2` to `DIST-2`) remain `up/up`.',
        reportedTopology:
          '`C9300-BLDG-B` dual-homed via single-strand-pair 10G fiber through an optical media repeater/CWDM mux (`Te1/1/1` Root Forwarding to `DIST-1`, `Te1/1/2` normally Alternate Blocking facing `DIST-2`).',
        initialConstraints:
          'Break the L2 forwarding storm immediately without severing the healthy primary `Te1/1/1` path to `DIST-1`.'
      },
      stage2Probes: [
        {
          id: 'c9k-uni-probe-stp-udld',
          label: 'Inspect STP port role/BPDU counters and UDLD state on `Te1/1/2`',
          command:
            'show spanning-tree interface TenGigabitEthernet1/1/2 detail\nshow udld TenGigabitEthernet1/1/2\nshow spanning-tree summary | include Loopguard|EtherChannel',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-BLDG-B# show spanning-tree interface Te1/1/2 detail\n' +
            'Port 50 (TenGigabitEthernet1/1/2) of VLAN0210 is designated forwarding   <-- SHOULD BE ALTERNATE BLOCKING!\n' +
            'BPDU: sent 9412, received 0   <-- ZERO incoming BPDUs decoded on Te1/1/2!\n\n' +
            'C9300-BLDG-B# show udld TenGigabitEthernet1/1/2\n' +
            'Port enable administrative configuration setting: Enabled (Normal Mode - NOT Aggressive!)\n' +
            'Current operational state: Link up | Current bidirectional state: Unknown\n' +
            'Spanning-tree Loopguard default: Disabled',
          analysis:
            'High-signal hit: `Te1/1/2` stopped receiving BPDUs from `DIST-2` (`received 0`) while staying `up/up` due to a unidirectional optical mux/Rx fault! Because neither **`spanning-tree loopguard`** nor **`udld aggressive`** was enabled (`UDLD Normal` only err-disables on explicit mismatch, NOT silent Rx silence!), `Te1/1/2` aged out `MaxAge (20s)` and transitioned from **Blocking to Designated Forwarding**, closing a unidirectional L2 loop (`Te1/1/2` TX -> `DIST-2` -> `DIST-1` -> `Te1/1/1`)!'
        },
        {
          id: 'c9k-uni-probe-dom',
          label: 'Check optical Rx/Tx levels and Rx packet counters on `Te1/1/2`',
          command:
            'show interfaces TenGigabitEthernet1/1/2 transceiver detail\nshow interfaces TenGigabitEthernet1/1/2 | include input|output|CRC',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Te1/1/2: Tx Power -2.0 dBm | Rx Power -20.8 dBm (optical mux carrier present, heavy Rx frame drop)\n' +
            '5 minute output rate: 2.9 Gbps (broadcast storm looping out TX!) | 0 valid Rx packets / high CRC errors!',
          analysis:
            'High-signal confirmation: Local optical carrier from the CWDM mux held `Te1/1/2` link-UP (`-20.8 dBm`) while zero valid frames (0 BPDUs) arrived on Rx, and `C9300` blasts `2.9 Gbps` of looped frames cleanly back out its intact Tx strand toward `DIST-2`.'
        },
        {
          id: 'c9k-uni-probe-acl',
          label: 'Inspect ingress/egress QoS and security ACL drops on `VLAN 210`',
          command: 'show access-lists\nshow policy-map interface TenGigabitEthernet1/1/1',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'No blocking ACLs applied; CPU spiked from L2 broadcast/unknown-unicast flood.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Software/QoS policies are not creating the L2 storm; a broken Alternate port became Forwarding.'
        },
        {
          id: 'c9k-uni-probe-arp',
          label: 'Inspect ARP table size and DHCP snooping bindings',
          command: 'show ip arp summary\nshow ip dhcp snooping binding | count',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ARP cache normal; DHCP requests drowning inside the L2 broadcast storm.',
          analysis:
            'Unhelpful probe (+6 min MTTR): DHCP failure is collateral damage from the physical unidirectional STP loop.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-uni-hyp-1',
          label: 'A unidirectional Rx fault kept `Te1/1/2` physically `up/up` while dropping all incoming BPDUs from `DIST-2`; without `udld aggressive` or `spanning-tree loopguard`, `Te1/1/2` aged out `MaxAge` into `Designated Forwarding`, creating a high-speed L2 loop.',
          isCorrect: true,
          feedback:
            'Verified by `show spanning-tree interface Te1/1/2 detail` (`designated forwarding`, `BPDU received 0`) and `show udld` (`Normal`, `Current bidirectional state: Unknown`, `Loopguard Disabled`).'
        },
        {
          id: 'c9k-uni-hyp-2',
          label: 'A user plugged a loop cable into an access desk port without `bpduguard` enabled.',
          isCorrect: false,
          feedback:
            'Disproved: `Te1/1/2` uplink shows `BPDU received 0` and `2.9 Gbps` storm traffic looping straight out the former Alternate uplink port.'
        },
        {
          id: 'c9k-uni-hyp-3',
          label: 'UDLD Normal mode failed to err-disable `Te1/1/2` only because `Te1/1/2` uses 10G instead of 1G SFP.',
          isCorrect: false,
          feedback:
            'Disproved: UDLD supports 10G fiber ports natively; `UDLD Normal` only acts on explicit neighbor mismatch/loss on direct fiber, whereas `UDLD Aggressive` (plus `Loop Guard`) is required to err-disable/block silent unidirectional Rx loss across optical gear.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-uni-act-safe',
            label: 'Immediately `shutdown` unidirectional `Te1/1/2` to break the L2 loop and restore `C9300-BLDG-B` via `Te1/1/1`, clean/repair the faulty `DIST-2 -> C9300` Rx optical path, enable global `spanning-tree loopguard default` AND `udld aggressive` on fiber uplinks (plus `errdisable recovery cause udld`), then re-enable `Te1/1/2`.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: breaks the storm instantly on the broken backup link, fixes the underlying Rx optical failure, and arms both L1 (`UDLD Aggressive`) and L2 (`Loop Guard`) defenses.'
          },
          {
            id: 'c9k-uni-act-rootguard',
            label: 'Configure `spanning-tree guard root` on `Te1/1/2` and leave `Te1/1/2` up.',
            isSafe: false,
            feedback:
              'Wrong STP guard: Root Guard stops superior BPDUs from stealing Root, whereas this fault involves **zero BPDUs arriving** (missing BPDUs require **Loop Guard**, not Root Guard!).'
          },
          {
            id: 'c9k-uni-act-shut-primary',
            label: 'Shut down `Te1/1/1` (the healthy Root port) and force traffic onto `Te1/1/2`.',
            isSafe: false,
            feedback:
              'Total outage: `Te1/1/2` has zero Rx connectivity from `DIST-2`, blackholing the entire building!'
          }
        ],
        preconditions: [
          'Confirm `Te1/1/1` to `DIST-1` is clean (`0` CRC, normal Rx power) before shutting down `Te1/1/2`.',
          'Never enable `spanning-tree loopguard default` on access ports running `PortFast` (keep Loop Guard strictly on point-to-point trunk/non-edge ports, or enable `spanning-tree portfast default` on access ports so Loop Guard ignores PortFast ports).'
        ],
        riskWarning:
          'UDLD Normal mode does NOT err-disable links that silently go unidirectional (`Current bidirectional state: Unknown`) through optical muxes/repeaters! Always pair `udld aggressive` on fiber P2P links with `spanning-tree loopguard default` (while ensuring access ports use `portfast`).',
        fixCommands:
          '! 1. Break L2 loop immediately:\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/1/2\n' +
          '  shutdown\n' +
          ' ! 2. Harden L1 + L2 unidirectional loop prevention:\n' +
          ' udld aggressive\n' +
          ' spanning-tree loopguard default\n' +
          ' errdisable recovery cause udld\n' +
          ' errdisable recovery interval 300\n' +
          'end\n' +
          '! 3. Clean/replace Rx optical jumper & CWDM mux leg from DIST-2 -> verify Rx > -6 dBm -> no shut:\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/1/2\n' +
          '  no shutdown\n' +
          'end\n' +
          'show udld TenGigabitEthernet1/1/2\n' +
          'show spanning-tree interface TenGigabitEthernet1/1/2 detail',
        rollbackCommands:
          '! If Loop Guard unexpectedly blocks a legitimate shared-hub/legacy port, disable per-port:\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/1/2\n' +
          '  no spanning-tree guard loop\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-BLDG-B# show udld TenGigabitEthernet1/1/2\n' +
          'Port enable: Enabled (Aggressive) | Current bidirectional state: Bidirectional\n' +
          'C9300-BLDG-B# show spanning-tree interface Te1/1/2 detail\n' +
          'Port 50 (TenGigabitEthernet1/1/2) of VLAN0210 is alternate blocking\n' +
          'Loop guard is enabled by default | BPDU: sent 140, received 142'
      }
    }),

    // 59. Private VLAN Isolated/Community missing SVI & promiscuous mapping
    makeScenario({
      id: 'c9k-sim-pvlan-isolated-gateway-leak',
      title: 'Private VLAN Isolated/Community Hosts Unreachable Due to Missing SVI & Promiscuous Mapping',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 Private VLAN',
      stage1: {
        ticketSummary:
          'After onboarding new DMZ tenant servers (`172.16.50.11-.14`) onto Private VLAN Isolated `501` and Community `502` on `C9300-DMZ-01`, none of the servers can ping their default gateway SVI `172.16.50.1` (`Vlan500`) or reach the perimeter firewall on `Gi1/0/48`—while an unrelated non-PVLAN server on `Vlan500` works.',
        reportedTopology:
          '`C9300-DMZ-01` (VTP Transparent): Primary VLAN `500` (`interface Vlan500` `172.16.50.1/24`), Isolated Secondary VLAN `501` (`Gi1/0/1-4`), Community Secondary VLAN `502` (`Gi1/0/5-8`), Firewall/Router uplink on `Gi1/0/48`.',
        initialConstraints:
          'Preserve strict L2 isolation between Isolated VLAN `501` hosts (must never reach each other or VLAN `502` at L2) while restoring gateway and firewall reachability.'
      },
      stage2Probes: [
        {
          id: 'c9k-pvlan-probe-map',
          label: 'Inspect Private VLAN bindings, SVI `Vlan500` mapping, and uplink `Gi1/0/48` mode',
          command:
            'show vlan private-vlan\nshow running-config interface Vlan500\nshow interfaces GigabitEthernet1/0/48 switchport',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-DMZ-01# show vlan private-vlan\n' +
            'Primary Secondary Type              Ports\n' +
            '------- --------- ----------------- ------------------------------------------\n' +
            '500     501       isolated          Gi1/0/1, Gi1/0/2\n' +
            '500     502       community         Gi1/0/5, Gi1/0/6\n' +
            '# NOTICE: Gi1/0/48 is MISSING from Secondary 501 & 502!\n\n' +
            'C9300-DMZ-01# show running-config interface Vlan500\n' +
            'interface Vlan500\n' +
            ' ip address 172.16.50.1 255.255.255.0\n' +
            ' ! MISSING: `private-vlan mapping 501,502`!\n\n' +
            'Gi1/0/48: Operational Mode: trunk (plain 802.1Q trunk, NOT `private-vlan promiscuous` / `trunk promiscuous`!)',
          analysis:
            'High-signal hit: Two missing Private VLAN mappings! (1) `interface Vlan500` lacks `private-vlan mapping 501,502`, so SVI `172.16.50.1` rejects/drops L3 ARP and traffic originating in Secondary VLANs `501`/`502`; and (2) `Gi1/0/48` runs as a regular trunk (`trunk`) instead of `private-vlan promiscuous` (or `trunk promiscuous`) mapped to `500 -> 501,502`, breaking return L2 traffic from the firewall!'
        },
        {
          id: 'c9k-pvlan-probe-host',
          label: 'Verify host access-port PVLAN associations and ARP table on `Vlan500`',
          command:
            'show interfaces GigabitEthernet1/0/1 switchport\nshow ip arp interface Vlan500',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Gi1/0/1: Operational Mode: private-vlan host | Host-association: 500 501\n' +
            'show ip arp Vlan500: Incomplete entries for 172.16.50.11-.14 (SVI cannot learn or answer secondary VLAN ARP without `private-vlan mapping`)',
          analysis:
            'High-signal confirmation: Host port `Gi1/0/1` is configured properly (`host-association 500 501`), confirming the break is purely on `interface Vlan500` and promiscuous uplink `Gi1/0/48`.'
        },
        {
          id: 'c9k-pvlan-probe-dai',
          label: 'Check DHCP Snooping / Dynamic ARP Inspection status',
          command: 'show ip arp inspection vlan 500-502',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'DAI disabled on VLANs 500-502.',
          analysis:
            'Unhelpful probe (+6 min MTTR): No L2 security feature is dropping ARP; PVLAN secondary-to-primary SVI/promiscuous mapping was simply omitted.'
        },
        {
          id: 'c9k-pvlan-probe-vtp',
          label: 'Verify VTP Transparent mode prerequisites',
          command: 'show vtp status',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'VTP Operating Mode: Transparent (valid for PVLANs).',
          analysis:
            'Unhelpful probe (+7 min MTTR): Switch is already in VTP Transparent (required for PVLANs on IOS-XE) and primary/secondary VLANs already exist.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-pvlan-hyp-1',
          label: '`interface Vlan500` is missing `private-vlan mapping 501,502` AND firewall uplink `Gi1/0/48` lacks `private-vlan` promiscuous mapping, blocking Secondary VLANs `501`/`502` from reaching SVI `172.16.50.1` or the firewall.',
          isCorrect: true,
          feedback:
            'Verified by `show running-config interface Vlan500`, `show interfaces Gi1/0/48 switchport`, and `show vlan private-vlan`.'
        },
        {
          id: 'c9k-pvlan-hyp-2',
          label: 'Isolated VLAN `501` requires its own separate SVI `interface Vlan501` with a second IP subnet.',
          isCorrect: false,
          feedback:
            'Disproved by PVLAN architecture: Secondary VLANs (`501`/`502`) NEVER hold SVIs; only Primary VLAN `500` carries the L3 SVI with `private-vlan mapping`.'
        },
        {
          id: 'c9k-pvlan-hyp-3',
          label: 'VTP must be switched from Transparent to VTP Server mode so secondary VLANs propagate.',
          isCorrect: false,
          feedback:
            'Disproved: IOS-XE Private VLANs require VTP Transparent (or Off / VTP v3), never VTP v1/v2 Server.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-pvlan-act-safe',
            label: 'Add `private-vlan mapping 501-502` under `interface Vlan500`, and convert `Gi1/0/48` to `switchport mode private-vlan promiscuous` + `switchport private-vlan mapping 500 501-502` (or `private-vlan trunk promiscuous` + `mapping trunk 500 501-502` if carrying other tagged VLANs), keeping all host ports isolated/community.',
            isSafe: true,
            feedback:
              'Correct fix: maps both Secondary VLANs into Primary SVI `Vlan500` and the promiscuous firewall port while preserving strict L2 isolation between `501` servers.'
          },
          {
            id: 'c9k-pvlan-act-regular-vlan',
            label: 'Remove `private-vlan` from `Gi1/0/1-8` and convert all servers to plain `switchport access vlan 500`.',
            isSafe: false,
            feedback:
              'Security violation: completely destroys DMZ L2 lateral isolation between isolated tenant web servers.'
          },
          {
            id: 'c9k-pvlan-act-local-proxy',
            label: 'Enable `ip local-proxy-arp` on `interface Vlan500` without fixing `private-vlan mapping`.',
            isSafe: false,
            feedback:
              'Ineffective: `local-proxy-arp` only responds to L3 ARP on same-subnet requests AFTER the SVI actually receives Secondary VLAN frames via `private-vlan mapping`.'
          }
        ],
        preconditions: [
          'Confirm whether `Gi1/0/48` carries ONLY Primary VLAN `500` (use `private-vlan promiscuous`) or multiple standard tagged VLANs + PVLAN `500` (use `private-vlan trunk promiscuous` + `mapping trunk`).',
          'Confirm firewall subinterface / port expects untagged or `802.1Q` tagged VLAN `500`.'
        ],
        riskWarning:
          'Never use `switchport mode trunk` without `private-vlan trunk promiscuous` on a switch-to-firewall/router port carrying PVLAN traffic, and never enable `ip local-proxy-arp` on `Vlan500` unless inter-isolated L3 communication via firewall/SVI is explicitly intended by security policy.',
        fixCommands:
          'configure terminal\n' +
          ' ! 1. Map secondary VLANs onto Primary SVI Vlan500:\n' +
          ' interface Vlan500\n' +
          '  private-vlan mapping 501-502\n' +
          ' ! 2. Configure uplink Gi1/0/48 as PVLAN trunk promiscuous (preserving other tagged VLANs if present):\n' +
          ' interface GigabitEthernet1/0/48\n' +
          '  switchport mode private-vlan trunk promiscuous\n' +
          '  switchport private-vlan mapping trunk 500 501-502\n' +
          '  switchport private-vlan trunk allowed vlan 500\n' +
          'end\n' +
          'show vlan private-vlan\n' +
          'show interfaces GigabitEthernet1/0/48 switchport',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Vlan500\n' +
          '  no private-vlan mapping 501-502\n' +
          ' interface GigabitEthernet1/0/48\n' +
          '  no switchport private-vlan mapping trunk 500\n' +
          '  switchport mode trunk\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-DMZ-01# show vlan private-vlan\n' +
          '500  501  isolated   Gi1/0/1, Gi1/0/2, Gi1/0/48\n' +
          '500  502  community  Gi1/0/5, Gi1/0/6, Gi1/0/48\n' +
          '# 172.16.50.11 pings 172.16.50.1 cleanly while ping 172.16.50.11 -> 172.16.50.12 (both VLAN 501) stays strictly blocked.'
      }
    }),

    // 60. DAI + DHCP Snooping blocking static-IP PLCs + rate-limit err-disable
    makeScenario({
      id: 'c9k-sim-dai-static-plc-errdisable',
      title: 'Dynamic ARP Inspection Blocking Static-IP Industrial PLCs & Triggering `err-disable`',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 L2 Security',
      stage1: {
        ticketSummary:
          'Following a plant-floor L2 security hardening template push (`VLAN 30`) on `C9300-OT-01`, 12 static-IP industrial PLCs (`10.30.30.101-.112`) immediately lost SCADA communication, and 4 PLC ports went completely dead (`err-disabled`) after PLC controller reboots.',
        reportedTopology:
          '`C9300-OT-01` (`VLAN 30`: `10.30.30.0/24`) hosting engineering DHCP laptops (`Gi1/0/1-12`) AND 12 static-IP industrial PLCs (`Gi1/0/13-24`), uplinked via `Po1` (`trust`).',
        initialConstraints:
          'Keep Dynamic ARP Inspection and DHCP Snooping active on `VLAN 30` to satisfy OT audit requirements—do NOT strip DAI globally.'
      },
      stage2Probes: [
        {
          id: 'c9k-dai-probe-stats',
          label: 'Inspect DAI statistics, `err-disabled` port causes, and DHCP Snooping bindings',
          command:
            'show ip arp inspection statistics vlan 30\nshow interfaces status err-disabled\nshow ip dhcp snooping binding | include 10.30.30.10\nshow logging | include SW_DAI',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-OT-01# show ip arp inspection statistics vlan 30\n' +
            'Vlan  Forwarded  Dropped  DHCP Drops  ACL Drops\n' +
            '30    412        1890     1890        0   <-- Dropped against empty DHCP binding table!\n\n' +
            'C9300-OT-01# show interfaces status err-disabled\n' +
            'Gi1/0/13..16  err-disabled  arp-inspection  <-- Exceeded default 15 pps DAI rate-limit!\n\n' +
            'show ip dhcp snooping binding | include 10.30.30.10 -> (0 entries for static PLCs!)',
          analysis:
            'High-signal hit: Two exact DAI failures on static PLCs! (1) Static-IP PLCs never do DHCP, so they have zero entries in the DHCP snooping binding table—causing DAI to drop all `1,890` PLC ARPs (`DHCP Drops`) because no static `arp access-list` filter was bound; and (2) PLC boot gratuitous-ARP storms tripped the default `15 pps` DAI rate limit, placing `Gi1/0/13-16` into `err-disabled (arp-inspection)`!'
        },
        {
          id: 'c9k-dai-probe-cfg',
          label: 'Check DAI trust, filter ACLs, and `errdisable recovery` configuration',
          command:
            'show ip arp inspection vlan 30\nshow ip arp inspection interfaces GigabitEthernet1/0/13\nshow errdisable recovery | include arp',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'VLAN 30: DAI Enabled | ACL Filter: (None) | Static-flag: No\n' +
            'Gi1/0/13: Trust: Untrusted | Rate (pps): 15 | Burst Interval: 1\n' +
            'errdisable recovery cause arp-inspection: Disabled',
          analysis:
            'High-signal confirmation: Confirms `ACL Filter: (None)`, `15 pps` ceiling, and disabled auto-recovery for `arp-inspection`.'
        },
        {
          id: 'c9k-dai-probe-portsec',
          label: 'Inspect Port-Security violations on `Gi1/0/13-24`',
          command: 'show port-security',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Zero port-security violations logged.',
          analysis:
            'Unhelpful probe (+6 min MTTR): `err-disabled` reason is explicitly `arp-inspection`, not Port-Security.'
        },
        {
          id: 'c9k-dai-probe-vlan',
          label: 'Verify SVI `Vlan30` IP and uplink `Po1` trunk status',
          command: 'show ip interface brief Vlan30\nshow etherchannel summary',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Vlan30 10.30.30.1 up/up | Po1(SU) LACP (P).',
          analysis:
            'Unhelpful probe (+7 min MTTR): L3 SVI and uplink are healthy; DHCP laptops on `Gi1/0/1-12` still work cleanly.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-dai-hyp-1',
          label: 'DAI on `VLAN 30` validates untrusted access ports solely against the DHCP Snooping binding table; static-IP PLCs lack DHCP leases (so ARPs drop) and burst past the default `15 pps` DAI rate limit (`err-disabled`).',
          isCorrect: true,
          feedback:
            'Verified by `show ip arp inspection statistics` (`1890 DHCP Drops`, `0 ACL Drops`) and `show interfaces status err-disabled` (`arp-inspection`).'
        },
        {
          id: 'c9k-dai-hyp-2',
          label: 'Uplink `Po1` was left `untrusted` for DHCP Snooping, dropping SCADA gateway ARPs.',
          isCorrect: false,
          feedback:
            'Disproved: `Po1` is trusted and DHCP laptops work cleanly; drops occur solely on static-IP PLC access ports.'
        },
        {
          id: 'c9k-dai-hyp-3',
          label: 'The PLCs use duplicate IP addresses (`10.30.30.101`) blocked by Spanning Tree.',
          isCorrect: false,
          feedback:
            'Disproved: Spanning Tree does not inspect IP/ARP bindings; `%SW_DAI` logs confirm missing DHCP snooping entries and `15 pps` rate exceedance.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-dai-act-safe',
            label: 'Create an explicit `arp access-list ACL_OT_STATIC_PLCS` permitting each verified PLC `(IP + MAC)` pair, bind it via `ip arp inspection filter ACL_OT_STATIC_PLCS vlan 30`, raise `ip arp inspection limit rate 40 burst interval 2` on `Gi1/0/13-24` (plus `errdisable recovery cause arp-inspection`), and bounce `Gi1/0/13-16` (`shut`/`no shut`).',
            isSafe: true,
            feedback:
              'Correct deterministic fix: preserves full DAI anti-spoofing protection across `VLAN 30`, explicitly authorizes static-IP PLCs by MAC+IP, and prevents burst `err-disable` lockouts.'
          },
          {
            id: 'c9k-dai-act-disable',
            label: 'Run `no ip arp inspection vlan 30` across the whole OT VLAN.',
            isSafe: false,
            feedback:
              'Compliance violation: strips ARP-spoofing defense from all engineering laptop ports too.'
          },
          {
            id: 'c9k-dai-act-trust-all',
            label: 'Configure `ip arp inspection trust` and `ip arp inspection limit none` on `Gi1/0/1-24`.',
            isSafe: false,
            feedback:
              'Defeats DAI completely: trusting untrusted access ports disables ARP validation AND exposes CPU CoPP to ARP floods.'
          }
        ],
        preconditions: [
          'Verify exact hardware MAC and static IP of all 12 PLCs from OT asset inventory (or `show mac address-table` on `Gi1/0/13-24`) before writing the `arp access-list`.',
          'Keep `ip arp inspection filter ... vlan 30` WITHOUT `static` keyword so DHCP laptops on `Gi1/0/1-12` continue validating dynamically against the DHCP snooping table!'
        ],
        riskWarning:
          'Never append the `static` keyword to `ip arp inspection filter <acl> vlan 30` unless EVERY host in VLAN 30 is statically listed—with `static`, any host not matching the ACL is dropped without checking the DHCP Snooping binding table!',
        fixCommands:
          'configure terminal\n' +
          ' ! 1. Permit verified static-IP PLCs cleanly by exact IP + MAC:\n' +
          ' arp access-list ACL_OT_STATIC_PLCS\n' +
          '  permit ip host 10.30.30.101 mac host 001d.9c01.0101\n' +
          '  permit ip host 10.30.30.102 mac host 001d.9c01.0102\n' +
          '  ! (...repeat for .103 through .112)\n' +
          ' ! 2. Bind ACL (WITHOUT `static` keyword so DHCP laptops still check Snooping DB):\n' +
          ' ip arp inspection filter ACL_OT_STATIC_PLCS vlan 30\n' +
          ' ! 3. Tune PLC port DAI rate limit & enable errdisable auto-recovery:\n' +
          ' interface range GigabitEthernet1/0/13 - 24\n' +
          '  ip arp inspection limit rate 40 burst interval 2\n' +
          ' errdisable recovery cause arp-inspection\n' +
          ' errdisable recovery interval 120\n' +
          ' ! 4. Recover already err-disabled PLC ports:\n' +
          ' interface range GigabitEthernet1/0/13 - 16\n' +
          '  shutdown\n' +
          '  no shutdown\n' +
          'end\n' +
          'show ip arp inspection statistics vlan 30\n' +
          'show interfaces status err-disabled',
        rollbackCommands:
          'configure terminal\n' +
          ' no ip arp inspection filter ACL_OT_STATIC_PLCS vlan 30\n' +
          ' interface range GigabitEthernet1/0/13 - 24\n' +
          '  ip arp inspection limit rate 15 burst interval 1\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-OT-01# show ip arp inspection statistics vlan 30\n' +
          'Vlan  Forwarded  Dropped  DHCP Drops  ACL Drops  ACL Permits\n' +
          '30    684        0        0           0          272\n' +
          'Gi1/0/13..24: connected (no err-disabled ports)'
      }
    }),

    // 61. Port-Security max MAC 2 violated on IP Phone + Dock + PC sleep transition
    makeScenario({
      id: 'c9k-sim-portsec-voip-dual-mac',
      title: 'Port-Security Max-MAC 2 Violation During Cisco IP Phone + USB-C Dock Sleep Transition',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 Port-Security',
      stage1: {
        ticketSummary:
          'Users at engineering hot-desks connecting laptops via USB-C docking stations behind Cisco IP Phones lose wired network access completely whenever their laptops enter Modern Standby sleep or wake up—requiring manual helpdesk switchport resets (`Gi1/0/14`).',
        reportedTopology:
          '`C9300-ACC-03` port `Gi1/0/14` (`switchport access vlan 110`, `switchport voice vlan 210`, `switchport port-security maximum 2`, `violation shutdown`) -> Cisco IP Phone 8851 -> USB-C Dock -> Laptop.',
        initialConstraints:
          'Maintain strict Port-Security MAC ceiling enforcement on open-floor hot-desk ports (do NOT disable Port-Security or raise `maximum` to large values like 20).'
      },
      stage2Probes: [
        {
          id: 'c9k-psec-probe-int',
          label: 'Inspect Port-Security counters, learned MAC table, and violation syslog on `Gi1/0/14`',
          command:
            'show port-security interface GigabitEthernet1/0/14\nshow port-security address interface GigabitEthernet1/0/14\nshow logging | include PSECURE|ERR_DISABLE',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-ACC-03# show port-security interface Gi1/0/14\n' +
            'Port Security              : Enabled\n' +
            'Port Status                : Secure-shutdown (err-disabled)\n' +
            'Violation Mode             : Shutdown\n' +
            'Maximum MAC Addresses      : 2 (Total across Data + Voice VLAN!)\n' +
            'Total MAC Addresses        : 2\n' +
            'Aging Time                 : 0 mins (NO inactivity aging configured!)\n' +
            'Last Source Address:Vlan   : 3c52.82aa.9911:110   <-- Laptop onboard Wi-Fi/PXE or Dock MAC!\n\n' +
            'show port-security address Gi1/0/14:\n' +
            '110  0027.9011.4400  SecureDynamic (Cisco IP Phone MAC also learned in Data VLAN during CDP/boot)\n' +
            '210  0027.9011.4400  SecureDynamic (Cisco IP Phone Voice VLAN 210)\n' +
            '# Or Phone(210) + USB-C Dock(110) = 2 slots filled; when Laptop wakes/switches MAC or Phone sends Data-VLAN CDP/LLDP frame -> 3rd MAC = PSECURE_VIOLATION!',
          analysis:
            'High-signal hit: With global `maximum 2` (NOT split per-VLAN!), the Cisco IP Phone occupies 1 MAC slot in Voice VLAN `210` (plus transiently 1 in Data VLAN `110` during boot/CDP!), and the USB-C Dock holds another MAC in VLAN `110`—so as soon as the laptop wakes from sleep (`passthrough MAC` / `dock MAC` swap) with `aging time 0`, the 3rd MAC immediately hits `Violation Mode: Shutdown`!'
        },
        {
          id: 'c9k-psec-probe-cdp',
          label: 'Check CDP neighbor voice detection and running port config on `Gi1/0/14`',
          command:
            'show cdp neighbors GigabitEthernet1/0/14 detail\nshow running-config interface GigabitEthernet1/0/14',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Device ID: SEP002790114400 (Cisco IP Phone 8851)\n' +
            'interface GigabitEthernet1/0/14\n' +
            ' switchport access vlan 110\n' +
            ' switchport voice vlan 210\n' +
            ' switchport port-security\n' +
            ' switchport port-security maximum 2',
          analysis:
            'High-signal confirmation: Port lacks `maximum 3`, lacks per-VLAN caps (`maximum 1 vlan voice` / `maximum 2 vlan access`), lacks `aging time 5` (`aging type inactivity`), and uses harsh `violation shutdown` instead of `violation restrict`.'
        },
        {
          id: 'c9k-psec-probe-dot1x',
          label: 'Check 802.1X / MAB authentication sessions on `Gi1/0/14`',
          command: 'show authentication sessions interface GigabitEthernet1/0/14 details',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'No 802.1X session active (standard L2 Port-Security access port).',
          analysis:
            'Unhelpful probe (+6 min MTTR): Port is not running 802.1X; shutdown was triggered strictly by L2 Port-Security.'
        },
        {
          id: 'c9k-psec-probe-stp',
          label: 'Check PortFast and BPDU Guard status on `Gi1/0/14`',
          command: 'show spanning-tree interface GigabitEthernet1/0/14 portfast',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'VLAN0110 enabled (PortFast), no BPDUs received.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Spanning Tree is healthy and did not err-disable `Gi1/0/14`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-psec-hyp-1',
          label: 'Global `maximum 2` with zero inactivity aging exhausts MAC slots across IP Phone (Voice + transient Data VLAN boot MAC) + USB-C Dock + Laptop sleep MAC swap, firing `PSECURE_VIOLATION` `shutdown`.',
          isCorrect: true,
          feedback:
            'Verified by `show port-security interface Gi1/0/14` (`Maximum MAC Addresses: 2`, `Aging Time: 0`, `Last Source Address:Vlan 3c52.82aa.9911:110`, `Secure-shutdown`).'
        },
        {
          id: 'c9k-psec-hyp-2',
          label: 'The Cisco IP Phone is acting as an unauthorized hub and sending STP BPDUs that trigger `bpduguard`.',
          isCorrect: false,
          feedback:
            'Disproved: Syslog and `show port-security` explicitly show `Secure-shutdown` (`PSECURE_VIOLATION`), not `bpduguard`.'
        },
        {
          id: 'c9k-psec-hyp-3',
          label: 'Voice VLAN `210` is missing from the switchport trunk allowed list.',
          isCorrect: false,
          feedback:
            'Disproved: Access port uses `switchport voice vlan 210` cleanly and IP Phone MAC already learned in VLAN `210`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-psec-act-safe',
            label: 'Configure `switchport port-security maximum 3` total AND per-VLAN caps (`maximum 1 vlan voice` + `maximum 2 vlan access`), enable `aging time 5` + `aging type inactivity` (releasing stale Dock/Laptop MACs cleanly after sleep/unplug), change `violation restrict` (drops excess MACs + syslogs without locking out the port), and `shut`/`no shut` `Gi1/0/14`.',
            isSafe: true,
            feedback:
              'Correct fix: accommodates Cisco IP Phone + Dock + Laptop sleep MAC transition within strict 1-voice / 2-data per-VLAN security bounds and eliminates helpdesk err-disable resets.'
          },
          {
            id: 'c9k-psec-act-disable',
            label: 'Remove `switchport port-security` completely on all campus access ports.',
            isSafe: false,
            feedback:
              'Security regression: violates port-security constraint and allows rogue unmanaged mini-switches or MAC flooding.'
          },
          {
            id: 'c9k-psec-act-sticky-max2',
            label: 'Add `switchport port-security mac-address sticky` while keeping `maximum 2` and `aging time 0`.',
            isSafe: false,
            feedback:
              'Worsens problem: permanently locks old dock/laptop MACs in NVRAM so every hot-desk user moving desks instantly err-disables the port!'
          }
        ],
        preconditions: [
          'Verify whether hot-desk ports use dynamic MAC learning (recommended with inactivity aging) vs `sticky` (avoid `sticky` on shared hot-desks!).',
          'Enable `errdisable recovery cause psecure-violation` globally only if `violation shutdown` remains required on sensitive jack areas.'
        ],
        riskWarning:
          'Always ensure `maximum <total>` is `>=` the sum of `maximum <N> vlan access` + `maximum <M> vlan voice` (plus +1 transient margin for IP phone boot MAC in access VLAN if needed—`total 3`, `access 2`, `voice 1`), and avoid `mac-address sticky` on hot-desking floors.',
        fixCommands:
          'configure terminal\n' +
          ' interface GigabitEthernet1/0/14\n' +
          '  switchport port-security maximum 3\n' +
          '  switchport port-security maximum 2 vlan access\n' +
          '  switchport port-security maximum 1 vlan voice\n' +
          '  switchport port-security aging time 5\n' +
          '  switchport port-security aging type inactivity\n' +
          '  switchport port-security violation restrict\n' +
          '  shutdown\n' +
          '  no shutdown\n' +
          'end\n' +
          'show port-security interface GigabitEthernet1/0/14\n' +
          'show port-security address interface GigabitEthernet1/0/14',
        rollbackCommands:
          'configure terminal\n' +
          ' interface GigabitEthernet1/0/14\n' +
          '  no switchport port-security maximum 2 vlan access\n' +
          '  no switchport port-security maximum 1 vlan voice\n' +
          '  switchport port-security maximum 2\n' +
          '  switchport port-security violation shutdown\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-ACC-03# show port-security interface Gi1/0/14\n' +
          'Port Status: Secure-up | Violation Mode: Restrict | Maximum MAC Addresses: 3\n' +
          'Aging Time: 5 mins | Aging Type: Inactivity | Security Violation Count: 0'
      }
    }),

    // 62. Unknown-unicast flooding from asymmetric L3/SVI + CAM aging mismatch
    makeScenario({
      id: 'c9k-sim-unknown-unicast-asymmetric',
      title: 'Asymmetric L3 Return Path & 4h ARP vs 300s CAM Aging Triggering 3 Gbps Unknown-Unicast Flood',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 L2/L3',
      stage1: {
        ticketSummary:
          'Every time backup/telemetry jobs stream `3 Gbps` toward app server `10.50.0.80` (`VLAN 50`), unrelated access switches and servers on `VLAN 50` suffer severe jitter and port congestion—all trunks broadcast `3 Gbps` of traffic despite unicast destination `10.50.0.80`!',
        reportedTopology:
          'Two standalone `C9500` distribution routers (`C9500-A` HSRP Active `10.50.0.1` + `C9500-B` HSRP Standby on `Vlan50`) connected via L2 trunk `Po1` to `C9300` access stacks; northbound WAN/core routers run OSPF ECMP toward `10.50.0.0/24` across BOTH `C9500-A` and `C9500-B`.',
        initialConstraints:
          'Stop the `3 Gbps` `VLAN 50` flood immediately without disrupting active flows to `10.50.0.80` or breaking HSRP failover.'
      },
      stage2Probes: [
        {
          id: 'c9k-uuc-probe-mac-arp',
          label: 'Compare CAM (`mac address-table`) and ARP timeout for `10.50.0.80` on BOTH `C9500-A` and `C9500-B`',
          command:
            '! On C9500-A & C9500-B:\nshow ip arp 10.50.0.80\nshow mac address-table address 0050.5688.5080 vlan 50\nshow mac address-table aging-time vlan 50\nshow interfaces Vlan50 | include ARP Timeout',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9500-A (HSRP Active):# show mac address-table address 0050.5688.5080 vlan 50 -> Po1 (Learned, fresh)\n\n' +
            'C9500-B (HSRP Standby):# show ip arp 10.50.0.80 -> 10.50.0.80  0050.5688.5080  ARPA  Vlan50 (Age: 142 min!)\n' +
            'C9500-B# show interfaces Vlan50 | include ARP Timeout -> ARP Timeout 04:00:00 (14,400 sec)\n' +
            'C9500-B# show mac address-table aging-time vlan 50 -> Global Aging Time: 300 sec\n' +
            'C9500-B# show mac address-table address 0050.5688.5080 vlan 50 -> (EMPTY - 0 entries!)',
          analysis:
            'High-signal hit: Textbook **asymmetric L3/L2 CAM-aging mismatch**! `10.50.0.80` sends outbound frames solely to HSRP Active `C9500-A`, so `C9500-B` NEVER sees source MAC `0050.5688.5080` and ages it out of its CAM table after `300s`! Meanwhile, OSPF ECMP delivers `3 Gbps` of return traffic to `C9500-B`, which STILL holds a valid `4-hour` ARP entry for `10.50.0.80`—so `C9500-B` encapsulates frames with L2 destination `0050.5688.5080` and **unknown-unicast floods `3 Gbps`** across every trunk in `VLAN 50`!'
        },
        {
          id: 'c9k-uuc-probe-rates',
          label: 'Verify asymmetric ingress/egress traffic counters across `C9500-B` L2 trunks',
          command:
            'show interfaces Port-channel 1 | include input rate|output rate\nshow ip route 10.50.0.0 255.255.255.0',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9500-B Po1 (and all VLAN 50 access trunks): output rate 3.04 Gbps (identical unknown-unicast flood replicated out all VLAN 50 ports!)\n' +
            'Core Router OSPF ECMP: 10.50.0.0/24 via C9500-A and C9500-B equal cost.',
          analysis:
            'High-signal confirmation: Confirms OSPF ECMP sends return traffic to `C9500-B`, which floods `3.04 Gbps` across every `VLAN 50` port because `0050.5688.5080` expired from `C9500-B`’s CAM.'
        },
        {
          id: 'c9k-uuc-probe-stp',
          label: 'Check STP TCNs and MAC flap logs on `VLAN 50`',
          command: 'show spanning-tree vlan 50 detail | include topology|occurred',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Last topology change 18 days ago; 0 MAC flaps.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Topology is completely stable; flooding is caused by missing CAM entry on `C9500-B`, not STP TCNs.'
        },
        {
          id: 'c9k-uuc-probe-qos',
          label: 'Check QoS policy-maps on `C9500-B`',
          command: 'show policy-map interface Port-channel 1',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'No policing applied; congestion caused by 3 Gbps flooded frames hitting downstream 1G access ports.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Downstream congestion is purely the symptom of `C9500-B` flooding unknown unicast out every `VLAN 50` port.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-uuc-hyp-1',
          label: 'OSPF ECMP routes return traffic via HSRP Standby `C9500-B`, where `10.50.0.80`’s CAM entry expired after `300s` while its `4-hour` ARP entry stayed valid—causing `C9500-B` to unknown-unicast flood `3 Gbps` across `VLAN 50`.',
          isCorrect: true,
          feedback:
            'Verified by Stage 2 evidence: `C9500-B` holds `10.50.0.80` in ARP (`4h` timeout) with zero matching MAC entry in CAM (`300s` aging), replicating `3 Gbps` across all `VLAN 50` trunks.'
        },
        {
          id: 'c9k-uuc-hyp-2',
          label: 'Server `10.50.0.80` has a corrupted NIC driver transmitting broadcast packets.',
          isCorrect: false,
          feedback:
            'Disproved: Traffic is inbound TO `10.50.0.80` arriving from core OSPF onto `C9500-B`, not outbound broadcasts from the server.'
        },
        {
          id: 'c9k-uuc-hyp-3',
          label: 'HSRP virtual MAC `0000.0c07.ac32` aged out of `C9500-A`’s CAM table.',
          isCorrect: false,
          feedback:
            'Disproved: `C9500-A` owns the virtual MAC locally and holds the server’s MAC fresh; `C9500-B` lacks the server’s MAC.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-uuc-act-safe',
            label: 'Lower `arp timeout 240` on `interface Vlan50` on both `C9500-A` and `C9500-B` (below the 300s CAM aging timer so ARP actively re-probes and refreshes CAM before expiry), AND align OSPF/routing preference (higher OSPF cost on HSRP Standby `C9500-B`) or migrate to active/active SVL/EVPN so return L3 flows stay symmetric with the active gateway.',
            isSafe: true,
            feedback:
              'Correct architectural fix: eliminates asymmetric ARP-vs-CAM expiry immediately (`240s < 300s`) AND fixes the root asymmetric L3 return path without breaking unknown-unicast failover.'
          },
          {
            id: 'c9k-uuc-act-block-uuc',
            label: 'Configure `switchport block unicast` on all `C9500-B` trunk ports (`Po1`).',
            isSafe: false,
            feedback:
              'Catastrophic blackhole: `switchport block unicast` drops unknown-unicast frames altogether instead of flooding—so every frame hitting `C9500-B` while the MAC is absent is silently dropped (`100%` packet loss for `10.50.0.80`!).'
          },
          {
            id: 'c9k-uuc-act-mac-aging-14400',
            label: 'Increase global `mac address-table aging-time 14400` on all access and core switches permanently.',
            isSafe: false,
            feedback:
              'High risk: 4-hour CAM retention on user access switches keeps stale MACs across moves/failovers and still fails after any clear/link bounce.'
          }
        ],
        preconditions: [
          'Verify CPU ARP punt rate (`show platform software fed switch active punt cause summary`) before lowering `arp timeout 240` on massive `/16` SVIs with thousands of hosts (`VLAN 50` is `/24`, safe!).',
          'Coordinate OSPF cost adjustment on `C9500-B` (`ip ospf cost`) so HSRP Active `C9500-A` attracts return traffic for `10.50.0.0/24` symmetrically.'
        ],
        riskWarning:
          'Never apply `switchport block unicast` on trunks to "hide" unknown-unicast flooding—it converts flooding into a silent traffic blackhole whenever CAM expires or a VM moves!',
        fixCommands:
          '! On BOTH C9500-A and C9500-B:\n' +
          'configure terminal\n' +
          ' interface Vlan50\n' +
          '  ! 1. Keep ARP timeout strictly shorter than 300s CAM aging so ARP refreshes CAM:\n' +
          '  arp timeout 240\n' +
          '  ! 2. Make OSPF prefer HSRP Active chassis (on HSRP Standby C9500-B SVI Vlan50):\n' +
          '  ip ospf cost 100\n' +
          'end\n' +
          'show mac address-table address 0050.5688.5080 vlan 50\n' +
          'show interfaces Port-channel 1 | include output rate',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Vlan50\n' +
          '  arp timeout 14400\n' +
          '  no ip ospf cost 100\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9500-B# show mac address-table address 0050.5688.5080 vlan 50\n' +
          ' 50  0050.5688.5080  DYNAMIC  Po1   (Freshly learned & kept active!)\n' +
          'C9500-B# show interfaces Port-channel 1 | include output rate\n' +
          '30 second output rate: 45 Mbps (3 Gbps unknown-unicast flood eliminated!)'
      }
    }),

    // 63. Dirty MPO fiber + 25G RS-FEC mismatch
    makeScenario({
      id: 'c9k-sim-dirty-fiber-rsfec-25g',
      title: 'C9300X<->C9500 25G RS-FEC Mismatch (`cl108` vs `off`) & Dirty MPO Cassette (`-16.8 dBm`)',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9300X/9500 IOS-XE 17.12 Optics / FEC',
      stage1: {
        ticketSummary:
          'A newly provisioned 25G uplink between `C9300X-24Y` (`Tw1/1/1`, `SFP-25G-SR-S`) and `C9500-48Y4C` (`Tw1/0/12`, `SFP-25G-SR-S`) across an OM4 MPO-12 cassette stays `down/down` (`notconnect`) initially, and after forcing link parameters flaps violently with massive input CRC errors.',
        reportedTopology:
          '`C9300X-24Y` (`Tw1/1/1`) ==[LC-OM4 jumper]==> MPO-12 Trunk Cassette ==[MPO-12]==> Cassette ==[LC-OM4]==> `C9500-48Y4C` (`Tw1/0/12`). `C9500` port template copied `fec off` from legacy 10G third-party optic notes.',
        initialConstraints:
          'Bring the 25G link up cleanly at full `25 Gbps` without forcing speed down to `10G` or leaving undetected bit errors.'
      },
      stage2Probes: [
        {
          id: 'c9k-fec-probe-dom',
          label: 'Inspect FEC admin/oper state, transceiver DOM Rx power, and CRC error counters on both ends',
          command:
            '! On C9300X-24Y & C9500-48Y4C:\nshow interfaces TwentyFiveGigE1/1/1\nshow interfaces TwentyFiveGigE1/1/1 transceiver detail\nshow running-config interface TwentyFiveGigE1/0/12',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300X-24Y# show interfaces Tw1/1/1 | include line|Fec|CRC\n' +
            'TwentyFiveGigE1/1/1 is down, line protocol is down (notconnect) | Fec is cl108 (RS-FEC)\n' +
            'C9300X-24Y# show interfaces Tw1/1/1 transceiver detail\n' +
            'Tx Power: -2.1 dBm | Rx Power: -16.8 dBm (LOW WARNING / ALARM! Normal SFP-25G-SR-S Rx: -10.3 to +2.4 dBm)\n\n' +
            'C9500-48Y4C# show running-config interface Tw1/0/12\n' +
            'interface TwentyFiveGigE1/0/12\n' +
            ' fec off   <-- Forced OFF (mismatching 25G RS-FEC cl108)!',
          analysis:
            'High-signal hit: Two layered L1 faults! (1) `C9500` has explicit **`fec off`** while `C9300X` runs **25G RS-FEC (`cl108` — the 25G counterpart to 100G Clause 91 RS-FEC)**, preventing PCS lock; AND (2) even if FEC aligns, **`Rx Power: -16.8 dBm`** sits well below the `-10.3 dBm` sensitivity floor of `SFP-25G-SR-S` due to a severely contaminated MPO-12 cassette ferrule!'
        },
        {
          id: 'c9k-fec-probe-cap',
          label: 'Verify hardware FEC capabilities on `SFP-25G-SR-S` and PCS/FEC counters',
          command:
            'show interfaces TwentyFiveGigE1/1/1 capabilities | include Speed|FEC\nshow interfaces TwentyFiveGigE1/0/12 counters errors',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Tw1/1/1 capabilities: Speed 25000,10000 | FEC: auto, cl108 (25G RS-FEC), cl74 (FC-FEC), off\n' +
            'Tw1/0/12 (when forced fec cl108 briefly): 42,910 InErrors / CRC / uncorrected FEC blocks due to -16.8 dBm!',
          analysis:
            'High-signal confirmation: Proves `SFP-25G-SR-S` supports `cl108` RS-FEC natively, and reveals that dirty MPO fiber attenuation (`-16.8 dBm`) causes uncorrectable bit errors even after matching FEC.'
        },
        {
          id: 'c9k-fec-probe-lacp',
          label: 'Inspect LACP port-channel bundling status on `Po25`',
          command: 'show etherchannel summary',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Tw1/1/1(D) down — LACP cannot run on an L1-down interface.',
          analysis:
            'Unhelpful probe (+6 min MTTR): LACP is blocked purely because Physical Layer 1 is down/corrupted.'
        },
        {
          id: 'c9k-fec-probe-udld',
          label: 'Check UDLD mode on `Tw1/1/1`',
          command: 'show udld TwentyFiveGigE1/1/1',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Port operational state: Link down.',
          analysis:
            'Unhelpful probe (+7 min MTTR): UDLD only acts on Up links; L1 FEC mismatch + `-16.8 dBm` optical loss prevented link-up.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-fec-hyp-1',
          label: '`C9500` forced `fec off` against `C9300X` `25G` RS-FEC (`cl108`), AND a dirty/damaged MPO-12 cassette attenuated Rx power to `-16.8 dBm`, exceeding RS-FEC error-correction margin.',
          isCorrect: true,
          feedback:
            'Verified by `show running-config` (`fec off` vs `Fec is cl108`) and `show interfaces transceiver detail` (`Rx Power: -16.8 dBm` well below `-10.3 dBm` sensitivity).'
        },
        {
          id: 'c9k-fec-hyp-2',
          label: '`SFP-25G-SR-S` requires Single-Mode Fiber (SMF) instead of OM4 multimode fiber.',
          isCorrect: false,
          feedback:
            'Disproved: `SFP-25G-SR-S` is an 850nm multimode optic designed for OM3/OM4; `-16.8 dBm` loss indicates dirty/unseated MPO/LC connections or broken polarity.'
        },
        {
          id: 'c9k-fec-hyp-3',
          label: '`C9300X` and `C9500` cannot negotiate `25G` links unless `speed 25000` is manually hard-coded.',
          isCorrect: false,
          feedback:
            'Disproved: Native `SFP-25G-SR-S` runs at 25G cleanly with matching `fec auto` / `fec cl108` once optical power meets budget.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-fec-act-safe',
            label: 'Inspect with a fiber scope and wet/dry-clean BOTH MPO-12 trunk connectors and LC patch cords (replacing the MPO cassette/jumper if Rx stays weak until DOM Rx improves to `-2.0` to `-5.0 dBm`), remove `fec off` on `C9500` so both ends negotiate **`fec auto`** (or explicit **`fec cl108`** 25G RS-FEC), and verify 0 CRC / 0 uncorrected FEC blocks.',
            isSafe: true,
            feedback:
              'Correct L1 remediation: fixes both the physical optical loss (`-16.8 dBm` -> nominal) and the 25G RS-FEC (`cl108`) mismatch without downgrading bandwidth to 10G.'
          },
          {
            id: 'c9k-fec-act-fec-off-both',
            label: 'Configure `fec off` on `C9300X` as well and leave the `-16.8 dBm` MPO path untouched.',
            isSafe: false,
            feedback:
              'Fails: without RS-FEC coding gain and with `-16.8 dBm` signal, 25G NRZ links suffer extreme BER/CRC drops and continuous link flaps.'
          },
          {
            id: 'c9k-fec-act-speed-10g',
            label: 'Force `speed 10000` on `Tw1/1/1` and `Tw1/0/12` permanently as a workaround.',
            isSafe: false,
            feedback:
              'Violates capacity requirement (`25G` cut by 60%) and leaves dirty MPO fiber degrading further toward full outage.'
          }
        ],
        preconditions: [
          'Use an MPO-12 click-cleaner + inspection scope (never blow air or use alcohol without lint-free dry wipe on MPO guide pins!).',
          'Note Catalyst 25G CLI uses `fec cl108` (IEEE 802.3by Clause 108 25G RS-FEC, analogous to Clause 91 on 100G ports) or `fec auto`.'
        ],
        riskWarning:
          'Dirty MPO-12 ferrules destroy 25G/100G link budgets fast—MPO carries 12 fibers in one flat face, so one dust particle across guide pins drops Rx by >10 dB. Never disable RS-FEC (`fec off`) just to "mask" an L1 mismatch without cleaning and checking DOM Rx.',
        fixCommands:
          '! 1. Clean MPO-12 cassette ports & LC patch jumpers (verify Rx improves from -16.8 dBm to > -6 dBm).\n' +
          '! 2. Remove legacy `fec off` on C9500-48Y4C so both sides align on 25G RS-FEC (auto / cl108):\n' +
          'configure terminal\n' +
          ' interface TwentyFiveGigE1/0/12\n' +
          '  no fec off\n' +
          '  ! Or explicitly align both sides:\n' +
          '  fec auto\n' +
          'end\n' +
          '! 3. Verify clean DOM Rx, FEC cl108 active, and 0 errors:\n' +
          'show interfaces TwentyFiveGigE1/0/12 transceiver detail\n' +
          'show interfaces TwentyFiveGigE1/0/12 | include line|Fec|CRC',
        rollbackCommands:
          '! If optical cleaning fails and an immediate emergency 10G path is needed while replacing MPO trunk:\n' +
          'configure terminal\n' +
          ' interface TwentyFiveGigE1/0/12\n' +
          '  speed 10000\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300X-24Y# show interfaces Tw1/1/1 transceiver detail\n' +
          'Tx Power: -2.0 dBm | Rx Power: -3.1 dBm (Normal - no alarms!)\n' +
          'C9300X-24Y# show interfaces Tw1/1/1 | include line|Fec|CRC\n' +
          'TwentyFiveGigE1/1/1 is up, line protocol is up (connected) | Fec is cl108 | 0 CRC, 0 input errors'
      }
    }),

    // 64. SFP-10G-ER RX overload on 15m jumper
    makeScenario({
      id: 'c9k-sim-er-optic-rx-overload',
      title: '`SFP-10G-ER` on 15m Intra-MDF Jumper Causing `-0.4 dBm` Receiver Overload & CRC Errors',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 Optical PHY',
      stage1: {
        ticketSummary:
          'A newly patched 10G connection between `C9500-MDF-1` (`Te1/1/1`) and `C9500-MDF-2` (`Te1/1/1`) in adjacent racks keeps logging intermittent link flaps and escalating input CRC errors—despite replacing the 15-meter OS2 yellow patch cord twice.',
        reportedTopology:
          '`C9500-MDF-1` (`Te1/1/1`) ==[15m OS2 SMF jumper]==> `C9500-MDF-2` (`Te1/1/1`). Hardware team installed spare `SFP-10G-ER` (40km 1550nm) transceivers found in DC stock.',
        initialConstraints:
          'Eliminate CRC errors and protect the optical receiver photodiodes from permanent damage.'
      },
      stage2Probes: [
        {
          id: 'c9k-er-probe-dom',
          label: 'Inspect `show interfaces Te1/1/1 transceiver detail` DOM Rx/Tx thresholds & PID',
          command:
            'show interfaces TenGigabitEthernet1/1/1 transceiver detail\nshow inventory | include Te1/1/1|SFP-10G',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9500-MDF-2# show interfaces Te1/1/1 transceiver detail\n' +
            'Transceiver PID: SFP-10G-ER (40km 1550nm SMF)\n' +
            'Tx Power: +2.6 dBm (Normal range: -4.7 to +4.0 dBm)\n' +
            'Rx Power: -0.4 dBm  (HIGH ALARM!! Max Overload Threshold: -1.0 dBm!)\n' +
            '# Over a 15m OS2 jumper (~0.1 dB attenuation), +2.6 dBm Tx saturates the PIN receiver above -1.0 dBm!',
          analysis:
            'High-signal hit: `SFP-10G-ER` transmits up to `+4.0 dBm` (`+2.6 dBm` measured) and has a strict **maximum receiver overload limit of `-1.0 dBm`**! Across a 15m SMF patch cord (~0 dB loss), the receiver hits **`-0.4 dBm` (High Alarm)**, saturating the photodiode and causing bit corruption / permanent detector damage!'
        },
        {
          id: 'c9k-er-probe-err',
          label: 'Check input CRC, frame errors, and link flap count on `Te1/1/1`',
          command: 'show interfaces TenGigabitEthernet1/1/1 counters errors\nshow interfaces TenGigabitEthernet1/1/1 | include flap|CRC',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Te1/1/1: Input errors: 98,420 | CRC: 98,420 | Output errors: 0 | Link flaps: 14 in last hour.',
          analysis:
            'High-signal confirmation: Confirms severe L1 RX symbol corruption (`98k` CRC errors) driven directly by RX saturation (`-0.4 dBm > -1.0 dBm` overload).'
        },
        {
          id: 'c9k-er-probe-fec',
          label: 'Check 10G FEC / auto-negotiation settings on `Te1/1/1`',
          command: 'show interfaces TenGigabitEthernet1/1/1 capabilities',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '10GBASE-ER 10000Mbps Full Duplex; FEC not applicable.',
          analysis:
            'Unhelpful probe (+6 min MTTR): 10GBASE-ER does not use 25G RS-FEC; the fault is purely optical RX overload.'
        },
        {
          id: 'c9k-er-probe-mtu',
          label: 'Verify MTU and speed/duplex configuration',
          command: 'show running-config interface TenGigabitEthernet1/1/1',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Default L2 trunk config, MTU 9216.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Config is clean; swapping the yellow SMF jumper twice changed nothing because 15m OS2 attenuation is near zero.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-er-hyp-1',
          label: 'High-power `SFP-10G-ER` (40km) optics over a 15m SMF patch without attenuation delivered `-0.4 dBm` RX power—exceeding the `-1.0 dBm` receiver overload threshold and causing photodiode saturation + CRC errors.',
          isCorrect: true,
          feedback:
            'Verified by `show interfaces Te1/1/1 transceiver detail` (`Rx Power: -0.4 dBm` HIGH ALARM against `-1.0 dBm` overload spec) and `98,420` CRC errors.'
        },
        {
          id: 'c9k-er-hyp-2',
          label: 'The 15m OS2 patch cord is OM1/OM3 multimode fiber masquerading as SMF.',
          isCorrect: false,
          feedback:
            'Disproved: Multimode modal dispersion would attenuate or distort without producing `+2.6 dBm -> -0.4 dBm` pure High-Power Alarm matching zero-loss SMF.'
        },
        {
          id: 'c9k-er-hyp-3',
          label: 'IOS-XE `service unsupported-transceiver` is missing for Cisco `SFP-10G-ER` optics.',
          isCorrect: false,
          feedback:
            'Disproved: Genuine `SFP-10G-ER` initializes cleanly and reports DOM alarms precisely because it is supported.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-er-act-safe',
            label: 'Immediately `shutdown` `Te1/1/1` on both chassis to protect the receivers from burn-in, replace both `SFP-10G-ER` modules with proper short-reach **`SFP-10G-LR`** (or `SFP-10G-SR` on OM3/OM4) — OR install calibrated **7–10 dB inline LC SMF optical attenuators** on BOTH RX ports if `ER` optics must stay — and verify RX settles around `-6` to `-10 dBm` with `0` CRC.',
            isSafe: true,
            feedback:
              'Correct L1 remediation: eliminates RX photodiode overload permanently (`-0.4 dBm -> ~ -8 dBm`) and prevents hardware damage to the optical receivers.'
          },
          {
            id: 'c9k-er-act-swap-er',
            label: 'Swap in two brand-new `SFP-10G-ER` modules without attenuators.',
            isSafe: false,
            feedback:
              'Destructive mistake: immediately subjects two fresh ER receivers to `-0.4 dBm` / `+4 dBm` overload again.'
          },
          {
            id: 'c9k-er-act-errdisable-ignore',
            label: 'Disable DOM transceiver alarms (`no transceiver permit pid all` / ignore syslog) so links stay up.',
            isSafe: false,
            feedback:
              'Breaks data integrity and hardware: masking DOM alarms cannot stop 98k CRC drops or physical PIN receiver saturation.'
          }
        ],
        preconditions: [
          'Always attach inline attenuators to the **RX** port (or inline bulkheads) BEFORE connecting live TX jumpers on `ER`/`ZR` long-reach optics.',
          'Remember `SFP-10G-ZR` (`80km`) is even hotter (`0` to `+4 dBm` Tx, `-7 dBm` max Rx overload — requiring `10–15 dB` attenuation back-to-back!).'
        ],
        riskWarning:
          'Never connect `SFP-10G-ER` (`40km`) or `SFP-10G-ZR` (`80km`) over short intra-rack/intra-building SMF runs without checking the datasheet `Max Rx Overload` (`-1.0 dBm` for ER) and inserting calibrated inline optical attenuators (or switching to `SFP-10G-LR`).',
        fixCommands:
          '! 1. Shut down both ports immediately to prevent photodiode saturation damage:\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/1/1\n' +
          '  shutdown\n' +
          'end\n' +
          '! 2. Preferred: Swap both sides to SFP-10G-LR (or insert 8 dB inline LC SMF attenuator on each RX leg).\n' +
          '! 3. Re-enable and clear counters to verify zero CRCs:\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/1/1\n' +
          '  no shutdown\n' +
          'end\n' +
          'clear counters TenGigabitEthernet1/1/1\n' +
          'show interfaces TenGigabitEthernet1/1/1 transceiver detail\n' +
          'show interfaces TenGigabitEthernet1/1/1 counters errors',
        rollbackCommands:
          '! Keep port shutdown if attenuators / SFP-10G-LR spares are not yet inserted to avoid hardware burn-in:\n' +
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/1/1\n' +
          '  shutdown\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9500-MDF-2# show interfaces Te1/1/1 transceiver detail\n' +
          'Tx Power: -2.4 dBm | Rx Power: -7.8 dBm (Nominal, ZERO alarms!)\n' +
          'C9500-MDF-2# show interfaces Te1/1/1 counters errors\n' +
          'Input errors: 0 | CRC: 0'
      }
    }),

    // 65. 802.3bt Wi-Fi 6E/7 AP in degraded 2x2 mode
    makeScenario({
      id: 'c9k-sim-poe-bt-ap-reduced-mode',
      title: 'Wi-Fi 6E/7 802.3bt AP Booted in Degraded 2x2 Mode from Missing LLDP PoE TLV & UPOE+ Cap',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 PoE / 802.3bt',
      stage1: {
        ticketSummary:
          'Newly deployed Catalyst/Meraki `CW9166I` Wi-Fi 6E APs connected to `C9300-48U` (`Gi1/0/12`) register to WLC/Dashboard with **6 GHz radio disabled** and 5 GHz downgraded to `2x2` spatial streams (`Low Power / Degraded PoE`), even though the switch stack has `3,800W` of spare StackPower headroom.',
        reportedTopology:
          '`C9300-48U` (IOS-XE `17.12.4`, 2x `PWR-C1-1100WAC-P`, `3,800W` free PoE budget) -> Cat6A cable (25m) -> `CW9166I` AP requiring IEEE 802.3bt Class 5/6 (`~36–45W` for full `4x4` + `6 GHz` + USB).',
        initialConstraints:
          'Restore full `4x4` + `6 GHz` AP power allocation without overloading the switch or requiring an emergency mid-day switch reload unless strictly scheduled.'
      },
      stage2Probes: [
        {
          id: 'c9k-poe-probe-detail',
          label: 'Inspect `show power inline <int> detail` and LLDP neighbor TLVs on `Gi1/0/12`',
          command:
            'show power inline GigabitEthernet1/0/12 detail\nshow lldp neighbors GigabitEthernet1/0/12 detail\nshow running-config | include lldp|upoe-plus',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-48U# show power inline Gi1/0/12 detail\n' +
            'Interface: Gi1/0/12 | Inline Power Mode: auto\n' +
            'Operational Status: on (Alt-A,B: on, off)   <-- Only 2-pair active (capped @ 802.3at)!\n' +
            'IEEE Power: 25.5 Watts (802.3at Class 4) | Measured Power: 21.8 W\n' +
            'Power Negotiation Used: None (2-event physical classification only!)\n\n' +
            'C9300-48U# show lldp neighbors Gi1/0/12 detail -> % LLDP is not enabled!\n' +
            'C9300-48U# show running-config | include lldp|upoe-plus -> (Empty! Neither `lldp run` nor `hw-module switch 1 upoe-plus` active!)',
          analysis:
            'High-signal hit: Two exact PoE 802.3bt gaps! (1) **`lldp run` is disabled**, preventing the AP from negotiating Class 5/6 (`36–45W`) via **IEEE 802.3bt LLDP Power-via-MDI TLVs** (leaving it stuck on 2-event physical classification); AND (2) Catalyst `C9300-48U` UPOE switches default to **802.3at (`30W` port / `25.5W` PD)** unless `hw-module switch 1 upoe-plus` (and/or `power inline four-pair` + LLDP) enables full 4-pair 802.3bt Type 3/4!'
        },
        {
          id: 'c9k-poe-probe-portcfg',
          label: 'Check per-port `power inline` overrides and global PoE budget',
          command:
            'show running-config interface GigabitEthernet1/0/12\nshow power inline module 1',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'interface GigabitEthernet1/0/12\n' +
            ' power inline auto max 30000   <-- Legacy AP template cap of 30W (30000 mW) also left on port!\n' +
            'Module 1 PoE: Available 1900W | Used 620W | Remaining 1280W.',
          analysis:
            'High-signal confirmation: On top of missing `lldp run` and `upoe-plus` hardware mode, an old access template left **`power inline auto max 30000`** (`30W` hard cap) on `Gi1/0/12`!'
        },
        {
          id: 'c9k-poe-probe-cable',
          label: 'Run TDR cable diagnostics on `Gi1/0/12`',
          command: 'test cable-diagnostics tdr interface GigabitEthernet1/0/12\nshow cable-diagnostics tdr interface GigabitEthernet1/0/12',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Pairs A/B/C/D all Normal (~24m); 1000BASE-T/mGig link Up.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Running TDR briefly flaps the copper link unnecessarily while all 4 pairs are physically healthy; the `Alt-A,B: on, off` state is a switch 802.3at software/LLDP cap, not a broken cable pair.'
        },
        {
          id: 'c9k-poe-probe-capwap',
          label: 'Check CAPWAP tunnel MTU and DHCP Option 43 on AP VLAN',
          command: 'show ip dhcp snooping binding | include Gi1/0/12',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'AP holds valid IP and CAPWAP session to WLC; AP explicitly reports Low Power Mode to WLC.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Control plane to the WLC is working; the AP disabled 6 GHz strictly because switch PoE gave only `25.5W` instead of 802.3bt `45W+`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-poe-hyp-1',
          label: 'Disabled global `lldp run`, missing `hw-module switch <n> upoe-plus` (leaving UPOE ports defaulted to 2-pair `802.3at`), and a leftover `max 30000` port cap restricted the AP to `25.5W`, forcing `2x2` / 6-GHz-off degraded mode.',
          isCorrect: true,
          feedback:
            'Verified by `show power inline Gi1/0/12 detail` (`Power Negotiation Used: None`, `Alt-A,B: on, off`, `25.5W`) and missing `lldp run` / `upoe-plus`.'
        },
        {
          id: 'c9k-poe-hyp-2',
          label: 'The Cat6A horizontal cable failed Pair C/D conductivity, blocking 4-pair PoE.',
          isCorrect: false,
          feedback:
            'Disproved: All 4 pairs test normal and the switch never even attempted 4-pair 802.3bt negotiation due to `lldp` disabled, `max 30000`, and default `802.3at` chassis mode.'
        },
        {
          id: 'c9k-poe-hyp-3',
          label: 'Cisco `CW9166I` requires `power inline never` + external AC brick because C9300-48U maxes out at 30W.',
          isCorrect: false,
          feedback:
            'Disproved: `C9300-48U` delivers `60W` UPOE / `802.3bt` Type 3 (and `90W` on `C9300-48UN/UXM/X` UPOE+) once configured properly.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-poe-act-safe',
            label: 'Enable global **`lldp run`** immediately (zero reboot) and remove `power inline auto max 30000` caps (`no power inline auto` / `power inline auto`), schedule a brief maintenance window to enable **`hw-module switch <n> upoe-plus`** (since changing `hw-module ... upoe-plus` power-cycles the target UPOE linecard/switch!), then bounce `Gi1/0/12` (`shut`/`no shut`) and verify `IEEE 802.3bt LLDP` (`45W+`, `Alt-A,B: on, on`).',
            isSafe: true,
            feedback:
              'Correct deterministic fix: unlocks `lldp` TLV negotiation immediately without disruption, explicitly respects the switch-reload behavior of `hw-module switch <n> upoe-plus` during maintenance, and restores full `4x4` + `6 GHz` operation.'
          },
          {
            id: 'c9k-poe-act-upoeplus-live',
            label: 'Execute `hw-module switch 1 upoe-plus` immediately mid-day across all stack switches simultaneously.',
            isSafe: false,
            feedback:
              'Unplanned outage: `hw-module switch <n> upoe-plus` triggers an automatic reload/power-cycle of the target switch module!'
          },
          {
            id: 'c9k-poe-act-static-blind',
            label: 'Leave `lldp run` disabled and force `power inline static max 60000` without `upoe-plus`.',
            isSafe: false,
            feedback:
              'Incomplete: `CW9166I` / `CW9176I` still check LLDP Power-via-MDI / CDP negotiation to confirm allocated wattage before powering 6 GHz + full `4x4` chains.'
          }
        ],
        preconditions: [
          'Check StackPower remaining PoE budget (`show power inline` / `show stack-power`) to verify `60W` per AP fits total PSU capacity.',
          'Schedule a maintenance window before running `hw-module switch <n> upoe-plus` because IOS-XE reloads that switch module upon activation.'
        ],
        riskWarning:
          'Executing `hw-module switch <n> upoe-plus` immediately reloads switch `<n>`! Always apply it during an approved window (note newer `C9300X` Type 4 switches ship with 802.3bt enabled by default). Also check `lldp run` is active whenever non-CDP or modern 802.3bt APs negotiate power.',
        fixCommands:
          '! 1. Immediate non-disruptive prep (enable LLDP & remove 30W port caps):\n' +
          'configure terminal\n' +
          ' lldp run\n' +
          ' interface GigabitEthernet1/0/12\n' +
          '  lldp transmit\n' +
          '  lldp receive\n' +
          '  no power inline auto max 30000\n' +
          '  power inline auto\n' +
          'end\n' +
          '! 2. During approved maintenance window (triggers switch 1 reload!):\n' +
          'configure terminal\n' +
          ' hw-module switch 1 upoe-plus\n' +
          'end\n' +
          'write memory\n' +
          '! 3. Verify 802.3bt LLDP 4-pair power delivery:\n' +
          'show power inline GigabitEthernet1/0/12 detail',
        rollbackCommands:
          '! To revert port cap or remove UPOE+ mode (switch reload required for hw-module change):\n' +
          'configure terminal\n' +
          ' interface GigabitEthernet1/0/12\n' +
          '  power inline auto max 30000\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-48U# show power inline Gi1/0/12 detail\n' +
          'Operational Status: on (Alt-A,B: on, on)\n' +
          'IEEE Power: 51.0 Watts (Class 6) | Power Negotiation Used: IEEE 802.3bt LLDP\n' +
          '# AP CW9166I radios 2.4 / 5 / 6 GHz all UP at full 4x4 spatial streams!'
      }
    }),

    // 66. C9300 96% CPU via IP Options / TTL=1 punts starving OSPF/LACP in CoPP
    makeScenario({
      id: 'c9k-sim-copp-punt-high-cpu',
      title: 'Catalyst 9300 96% CPU from IP Options & TTL=1 Punt Floods Starving OSPF/LACP in CoPP',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 UADP / CoPP',
      stage1: {
        ticketSummary:
          'Distribution/access Layer-3 stack `C9300-L3-02` spiked to `96%` CPU, SSH sessions time out, and both OSPF adjacencies (`Vlan100`) and LACP `Po1` started flapping intermittently—yet total uplink bandwidth utilization sits at just `9%`.',
        reportedTopology:
          '`C9300-L3-02` (UADP 2.0 ASIC, `system-cpp-policy` CoPP active) routing multiple user SVIs (`10.20.0.0/16`) and connected via LACP `Po1` + OSPF Area 0 to `C9500-CORE-01`.',
        initialConstraints:
          'Restore SSH, OSPF, and LACP stability immediately WITHOUT removing `service-policy input system-cpp-policy` from `control-plane`.'
      },
      stage2Probes: [
        {
          id: 'c9k-copp-probe-fed',
          label: 'Inspect `fed` CPU process breakdown, hardware punt causes, and CoPP policer queue drops',
          command:
            'show processes cpu platform sorted | exclude 0%\nshow platform software fed switch active punt cause summary\nshow platform hardware fed switch active qos queue stats internal cpu policer',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CPU utilization: IOSd 68%, fed_main_event 28% (Total 96%!)\n\n' +
            'show platform software fed switch active punt cause summary:\n' +
            'Cause  Cause Info                       Packets       Delta (10s)\n' +
            '7      IPv4 Options                     482,910       +48,200   <-- HUGE punt flood!\n' +
            '11     TTL Expired (TTL<=1)             391,440       +39,100   <-- HUGE punt flood!\n' +
            '29     Routing Control (OSPF/LACP)      1,120         +18\n\n' +
            'show platform hardware fed switch active qos queue stats internal cpu policer:\n' +
            'WK_CPU_Q_SW_FORWARD / system-cpp-police-sw-forward  Drop: 891,200\n' +
            'WK_CPU_Q_ROUTING_CONTROL                            Drop: 142 (starving under CPU/CoPP contention!)',
          analysis:
            'High-signal hit: `UADP` ASIC cannot hardware-forward packets with **IPv4 Options** or **`TTL=1`**, forcing `8,700+ pps` of punts straight into the CPU (`fed_main_event` + `iosd` at `96%`) and overwhelming CoPP queues so OSPF/LACP control frames stall!'
        },
        {
          id: 'c9k-copp-probe-epc',
          label: 'Capture punted control-plane frames safely via EPC (`monitor capture ... control-plane in`)',
          command:
            'monitor capture CPU_PUNT control-plane in match any buffer size 10\nmonitor capture CPU_PUNT limit packets 200\nmonitor capture CPU_PUNT start\n! (wait 3s) -> monitor capture CPU_PUNT stop\nshow monitor capture CPU_PUNT buffer brief',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '1  10.20.44.88 -> 10.99.99.50  IPv4 (Options=RecordRoute, len=28)  (ingress Gi2/0/19)\n' +
            '2  10.20.44.88 -> 172.16.200.99  TTL=1  UDP/33434 (oscillating routing/scanner burst from Gi2/0/19!)',
          analysis:
            'High-signal confirmation: Bounded Control-Plane EPC pinpoints compromised/misconfigured host `10.20.44.88` on `Gi2/0/19` blasting malformed IP-Option + TTL=1 packets.'
        },
        {
          id: 'c9k-copp-probe-optics',
          label: 'Check optical Rx/Tx DOM levels and L1 errors on `Po1`',
          command: 'show interfaces Port-channel 1 counters errors\nshow interfaces TwentyFiveGigE1/1/1 transceiver detail',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '0 CRC errors, Rx -2.1 dBm.',
          analysis:
            'Unhelpful probe (+6 min MTTR): L1 fiber is clean; `Po1` LACP flapped solely because `96%` CPU / CoPP starvation delayed LACPDU processing.'
        },
        {
          id: 'c9k-copp-probe-mem',
          label: 'Check DRAM / memory allocation pools',
          command: 'show processes memory sorted | head -n 12',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Processor Pool 42% used; no memory exhaustion.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Fault is `96%` CPU punt overload (`IPv4 Options` + `TTL=1`), not memory leaks.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-copp-hyp-1',
          label: 'Host `10.20.44.88` (`Gi2/0/19`) is flooding `IPv4 Options` and `TTL=1` frames that UADP must software-punt to IOSd/FED (`96%` CPU), saturating CoPP queues and starving OSPF/LACP control traffic.',
          isCorrect: true,
          feedback:
            'Verified by `show platform software fed ... punt cause summary` (`+48k` IPv4 Options, `+39k` TTL Expired), CoPP queue drops, and Control-Plane EPC tracing `10.20.44.88`.'
        },
        {
          id: 'c9k-copp-hyp-2',
          label: 'Hardware UADP ASIC forwarding failed completely, software-switching all user data traffic.',
          isCorrect: false,
          feedback:
            'Disproved: Normal transit flows remain hardware-switched (`9%` link load); only the specific exception packets (`IPv4 Options` and `TTL=1` from `10.20.44.88`) trigger punts.'
        },
        {
          id: 'c9k-copp-hyp-3',
          label: 'OSPF Hello intervals (`10s`) are too aggressive for Catalyst 9300 CoPP.',
          isCorrect: false,
          feedback:
            'Disproved: Default 10s/40s OSPF timers are trivial; OSPF dropped strictly because `96%` CPU punt load starved control-plane scheduling.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-copp-act-safe',
            label: 'Isolate/shutdown offending access port `Gi2/0/19` (or apply an ingress hardware ACL dropping `ip any any option any-options` / `ip options drop` globally), harden SVIs (`no ip redirects`, `no ip unreachables`, `no ip proxy-arp`), fix any micro-routing loop causing `TTL=1`, and keep `system-cpp-policy` CoPP active while verifying CPU drops `< 10%`.',
            isSafe: true,
            feedback:
              'Correct fix: stops the punt storm in UADP hardware before packets hit the CPU, cures `96%` CPU immediately, restores OSPF/LACP stability, and preserves CoPP protection.'
          },
          {
            id: 'c9k-copp-act-nocopp',
            label: 'Remove `service-policy input system-cpp-policy` from `control-plane` so OSPF/LACP packets are never dropped by CoPP.',
            isSafe: false,
            feedback:
              'Catastrophic crash risk: removing CoPP lets line-rate `IPv4 Options` and `TTL=1` floods hit `iosd` uncapped, crashing the entire switch stack!'
          },
          {
            id: 'c9k-copp-act-raise-swfwd',
            label: 'Raise `system-cpp-police-sw-forward` policer to `65000 pps` without filtering `Gi2/0/19`.',
            isSafe: false,
            feedback:
              'Worsens CPU starvation: admits 65,000 pps of garbage punts directly into the `96%`-pegged CPU.'
          }
        ],
        preconditions: [
          'Delete temporary `monitor capture CPU_PUNT` buffers immediately after diagnosis (`no monitor capture CPU_PUNT`) to free flash/RAM.',
          'Check `show ip route 172.16.200.99` to confirm whether an actual L3 routing loop between SVI and core amplified `TTL=1` expiry.'
        ],
        riskWarning:
          'Never execute `no service-policy input system-cpp-policy` under `control-plane`, and avoid verbose console `debug` commands during 95%+ CPU punt storms—always use bounded `monitor capture ... control-plane in` + hardware ingress ACL / `ip options drop`.',
        fixCommands:
          'configure terminal\n' +
          ' ! 1. Drop IPv4 packets carrying IP Options in UADP hardware instead of punting to CPU:\n' +
          ' ip options drop\n' +
          ' ! 2. Isolate offending port Gi2/0/19 for SOC/endpoint inspection:\n' +
          ' interface GigabitEthernet2/0/19\n' +
          '  shutdown\n' +
          ' ! 3. Harden SVIs against ICMP unreachable/redirect CPU punts:\n' +
          ' interface Vlan100\n' +
          '  no ip redirects\n' +
          '  no ip unreachables\n' +
          '  no ip proxy-arp\n' +
          'end\n' +
          'no monitor capture CPU_PUNT\n' +
          'show processes cpu platform sorted | exclude 0%\n' +
          'show platform software fed switch active punt cause summary',
        rollbackCommands:
          'configure terminal\n' +
          ' no ip options drop\n' +
          ' interface GigabitEthernet2/0/19\n' +
          '  no shutdown\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-L3-02# show processes cpu platform sorted | exclude 0%\n' +
          'CPU utilization: IOSd 4%, fed_main_event 2% (Total 6%!)\n' +
          'C9300-L3-02# show ip ospf neighbor -> FULL across Po1 | Po1(SU) LACP stable'
      }
    }),

    // 67. C9200L shallow UADP 2.0 Mini Security ACL TCAM exhaustion
    makeScenario({
      id: 'c9k-sim-tcam-sdm-ipv4-acl-exhaustion',
      title: 'Catalyst 9200L UADP 2.0 Mini Security ACL TCAM Exhaustion (`%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`)',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9200L IOS-XE 17.12 TCAM / FED',
      stage1: {
        ticketSummary:
          'Right after pushing a new enterprise-wide 450-line SVI/NAC security ACL (`ACL_CORP_STRICT`) across 12 VLAN SVIs/ports on access switch `C9200L-ACC-11`, the switch flooded syslog with `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`, new user VLANs lost traffic, and `CPU` rose sharply.',
        reportedTopology:
          '`C9200L-48P-4X` (UADP 2.0 Mini ASIC, fixed SDM profile) running 12 access VLANs + per-SVI `ip access-group ACL_CORP_STRICT in/out` pushed identically from a Catalyst 9300 automation template.',
        initialConstraints:
          'Restore clean hardware forwarding and zero `FMFP` Object Manager errors without stripping security filtering entirely.'
      },
      stage2Probes: [
        {
          id: 'c9k-tcam-probe-util',
          label: 'Check UADP TCAM resource utilization, SDM limits, and Object Manager error objects',
          command:
            'show platform hardware fed switch active tcam utilization\nshow platform software object-manager switch active f0 statistics\nshow platform software object-manager switch active f0 error-object',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9200L-ACC-11# show platform hardware fed switch active tcam utilization\n' +
            'Table                  Max Values    Used Values   %Used\n' +
            'Security ACL IPv4      1536          1536          100.0%  <-- EXHAUSTED on UADP 2.0 Mini!\n' +
            'MAC / Routing          4096          620           15.1%\n\n' +
            'C9200L-ACC-11# show platform software object-manager switch active f0 statistics\n' +
            'Error-objects: 482 | Pending-issue: 112\n' +
            '%FMFP-3-OBJ_DWNLD_TO_DP_FAILED: Batch download to ASIC data-plane failed (TCAM full)!',
          analysis:
            'High-signal hit: Catalyst **9200L** uses **UADP 2.0 Mini** with a fixed shallow `Security ACL IPv4` TCAM (~1,536 masks/entries)! Pushing an un-summarized 450-ACE ACL across multiple SVIs/ports exhausted 100% of Security TCAM (`1536/1536`), leaving `482` `Error-objects` unable to program into the ASIC!'
        },
        {
          id: 'c9k-tcam-probe-sdm',
          label: 'Inspect `show sdm prefer`, `show access-lists summary`, and `FMFP` syslog',
          command:
            'show sdm prefer\nshow access-lists ACL_CORP_STRICT | count\nshow logging | include FMFP|TCAM',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9200L-ACC-11# show sdm prefer\n' +
            'Current template: default (Fixed on C9200L UADP 2.0 Mini — cannot reallocate security TCAM via `sdm prefer`!)\n' +
            'ACL_CORP_STRICT: 450 ACEs applied in + out across 12 SVIs/ports (L4 port ranges expanding TCAM LOU/mask rows!).',
          analysis:
            'High-signal confirmation: Confirms `C9200L` cannot expand Security TCAM via `sdm prefer` like `C9300`/`C9500`, and 450 expanded ACEs with TCP port ranges exceeded the UADP 2.0 Mini hardware budget.'
        },
        {
          id: 'c9k-tcam-probe-stp',
          label: 'Check Spanning Tree and uplink `Te1/1/1` interface status',
          command: 'show spanning-tree summary\nshow interfaces TenGigabitEthernet1/1/1',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Te1/1/1 up/up, Rapid-PVST converged.',
          analysis:
            'Unhelpful probe (+6 min MTTR): L1/L2 links are healthy; failures are purely UADP 2.0 Mini Security ACL TCAM exhaustion.'
        },
        {
          id: 'c9k-tcam-probe-flash',
          label: 'Verify flash free space and IOS-XE Install Mode packages',
          command: 'dir flash: | include free',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '1,100 MB free; unrelated to hardware TCAM.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Flash storage has nothing to do with ASIC hardware TCAM table limits.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-tcam-hyp-1',
          label: 'Applying an un-summarized 450-ACE ACL (with port ranges) across multiple SVIs/interfaces exhausted Catalyst 9200L UADP 2.0 Mini’s shallow `Security ACL` TCAM (`1536/1536`), triggering `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED` and `482` Object Manager errors.',
          isCorrect: true,
          feedback:
            'Verified by `show platform hardware fed ... tcam utilization` (`100.0%` Security ACL) and `show platform software object-manager ... statistics` (`Error-objects: 482`).'
        },
        {
          id: 'c9k-tcam-hyp-2',
          label: 'The operator forgot to issue `sdm prefer security` followed by `reload` on the Catalyst 9200L.',
          isCorrect: false,
          feedback:
            'Disproved by `C9200L` hardware architecture: `C9200L` uses fixed SDM allocation on UADP 2.0 Mini (`show sdm prefer` cannot carve extra security ACL TCAM like C9300/C9500).'
        },
        {
          id: 'c9k-tcam-hyp-3',
          label: 'MAC address table overflow caused `FMFP` object download failures.',
          isCorrect: false,
          feedback:
            'Disproved: MAC/Routing TCAM sits at only `15.1%`; `Security ACL IPv4` is at `100.0%`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-tcam-act-safe',
            label: 'Detach the oversized `ACL_CORP_STRICT` from affected SVIs/interfaces immediately to clear Object Manager `Error-objects`, refactor/summarize the policy using contiguous CIDR supernets + `object-group` consolidation (keeping `< 65%` of 9200L TCAM and eliminating redundant port-range expansions) or move granular L3/L4 enforcement upstream to the `C9500`/NGFW firewall boundary, then verify `Error-objects: 0`.',
            isSafe: true,
            feedback:
              'Correct fix: clears ASIC Object Manager synchronization failure cleanly, fits access-edge rules comfortably within UADP 2.0 Mini TCAM headroom, and enforces deep L4 policies at the appropriate NGFW/C9500 tier.'
          },
          {
            id: 'c9k-tcam-act-reload',
            label: 'Reload `C9200L-ACC-11` immediately without reducing the 450-ACE ACL footprint.',
            isSafe: false,
            feedback:
              'Fails on boot: on reload, IOS-XE pushes the exact same oversized ACLs back into the 1536-entry TCAM and fails with `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED` again!'
          },
          {
            id: 'c9k-tcam-act-sdm',
            label: 'Attempt `sdm prefer access` / `sdm prefer security` and ignore `Error-objects`.',
            isSafe: false,
            feedback:
              'Invalid on C9200L: fixed UADP 2.0 Mini SDM templates cannot expand Security ACL TCAM, and leaving `Error-objects` un-downloaded causes silent drops/ACL bypass.'
          }
        ],
        preconditions: [
          'Save pre-change ACL binding snapshot (`show running-config | section interface Vlan|access-list`).',
          'Remember ACL entries using `gt`/`lt`/`range` TCP/UDP ports consume extra hardware LOU/TCAM slots on UADP ASICs—consolidate them or enforce upstream on NGFW.'
        ],
        riskWarning:
          'Never deploy C9300/C9500-sized DACL/SVI ACL templates blindly onto Catalyst `9200L` (UADP 2.0 Mini); always gate pushes on `show platform hardware fed switch active tcam utilization` keeping Security ACL `< 75%` and `Error-objects == 0` (and reload only if stuck stale AOM errors refuse to clear after ACL removal).',
        fixCommands:
          '! 1. Remove overflowing ACL immediately to restore ASIC data-plane sync:\n' +
          'configure terminal\n' +
          ' interface Vlan10\n' +
          '  no ip access-group ACL_CORP_STRICT in\n' +
          '  no ip access-group ACL_CORP_STRICT out\n' +
          ' ! (Repeat across affected SVIs/ports)\n' +
          ' ! 2. Replace with compact summarized edge ACL (heavy L4 rules enforced upstream on NGFW):\n' +
          ' ip access-list extended ACL_EDGE_COMPACT\n' +
          '  permit ip 10.20.0.0 0.0.255.255 10.0.0.0 0.255.255.255\n' +
          '  deny ip any any log\n' +
          ' interface Vlan10\n' +
          '  ip access-group ACL_EDGE_COMPACT in\n' +
          'end\n' +
          'show platform hardware fed switch active tcam utilization\n' +
          'show platform software object-manager switch active f0 statistics',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Vlan10\n' +
          '  no ip access-group ACL_EDGE_COMPACT in\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9200L-ACC-11# show platform hardware fed switch active tcam utilization\n' +
          'Security ACL IPv4: 184 / 1536 (12.0% used)\n' +
          'C9200L-ACC-11# show platform software object-manager switch active f0 statistics\n' +
          'Error-objects: 0 | Pending-issue: 0'
      }
    }),

    // 68. 100G->10G speed step-down egress VoQ microburst tail-drops
    makeScenario({
      id: 'c9k-sim-microburst-speed-stepdown',
      title: '100G-to-10G Speed Step-Down Egress Microburst Tail-Drops Hidden Under 18% SNMP Average',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 QoS / Buffers',
      stage1: {
        ticketSummary:
          'Database replication and Microsoft Teams calls traversing `C9500-AGG-01` from a `100G` storage/core link (`Hu1/0/1`) onto a `10G` branch uplink (`Te1/0/5`) experience chronic TCP retransmissions and audio clipping—yet 5-minute SNMP bandwidth graphs show `Te1/0/5` running at a calm `1.8 Gbps` (`18%`).',
        reportedTopology:
          'Storage/DC servers (`100G` `Hu1/0/1`) -> `C9500-AGG-01` (UADP shared buffer) -> `10G` branch/WAN link (`Te1/0/5`) with default Catalyst 9500 buffer allocation.',
        initialConstraints:
          'Eliminate packet drops on `Te1/0/5` without dropping legitimate real-time voice or interrupting active traffic.'
      },
      stage2Probes: [
        {
          id: 'c9k-mb-probe-fed-qos',
          label: 'Inspect hardware per-queue buffer drops (`Enqueue-TH0/TH1/TH2`) and buffer config on `Te1/0/5`',
          command:
            'show platform hardware fed switch active qos queue stats interface TenGigabitEthernet1/0/5\nshow platform hardware fed switch active qos queue config interface TenGigabitEthernet1/0/5\nshow interfaces TenGigabitEthernet1/0/5 | include output drops|rate',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9500-AGG-01# show interfaces Te1/0/5 | include output drops|rate\n' +
            '5 minute output rate 1810000000 bits/sec (18%), Total output drops: 1,482,900\n\n' +
            'C9500-AGG-01# show platform hardware fed switch active qos queue stats interface Te1/0/5\n' +
            'Queue  Enqueue-TH0(Drop)  Enqueue-TH1(Drop)  Enqueue-TH2(Drop)  Buffer-Max\n' +
            '0 (PQ) 0                  0                  0                  (Shared)\n' +
            '1      0                  0                  0                  (Shared)\n' +
            '2      0                  0                  1,482,900          Softmax 100 (Default!)\n' +
            '# Storage bursts arrive at 100G wire speed for 8-15 ms -> 10:1 serialization step-down overflows Queue 2 TH2!',
          analysis:
            'High-signal hit: Classic **100G->10G microburst tail-drop**! SNMP 5-minute polling averages `1.8 Gbps` (`18%`), completely hiding sub-10ms `100 Gbps` storage bursts hitting a `10 Gbps` egress serializer—filling default `Softmax 100` Queue 2 buffers to `TH2` and dropping `1.48M` frames!'
        },
        {
          id: 'c9k-mb-probe-policymap',
          label: 'Inspect active QoS trust & queuing policy applied to `Te1/0/5`',
          command:
            'show policy-map interface TenGigabitEthernet1/0/5\nshow running-config | include softmax|auto qos',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'No egress queuing policy-map or `qos queue-softmax-multiplier` configured (default softmax 100% shared buffer cap; Teams EF DSCP 46 sharing default/non-prioritized queue!).',
          analysis:
            'High-signal confirmation: Confirms default un-tuned `Softmax 100` buffers and lack of strict `priority level 1` queue separation for Teams voice (`DSCP EF`), explaining why burst drops caused audio clipping alongside TCP retransmissions.'
        },
        {
          id: 'c9k-mb-probe-crc',
          label: 'Check L1 transceiver DOM levels and CRC errors on `Hu1/0/1` and `Te1/0/5`',
          command: 'show interfaces TenGigabitEthernet1/0/5 counters errors\nshow interfaces TenGigabitEthernet1/0/5 transceiver detail',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '0 CRC errors, 0 input errors, Rx -2.2 dBm.',
          analysis:
            'Unhelpful probe (+6 min MTTR): Optics are spotless (`0 CRC`); drops are exclusively egress `Total output drops` (`Enqueue-TH2`) from speed-stepdown microbursts.'
        },
        {
          id: 'c9k-mb-probe-cpu',
          label: 'Check switch CPU and CoPP punt statistics',
          command: 'show processes cpu sorted 5sec | head -n 8',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CPU utilization 5%; zero CoPP drops.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Drops happen inside UADP ASIC egress packet buffers on `Te1/0/5`, not in the control plane.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-mb-hyp-1',
          label: '100G-to-10G egress serialization causes millisecond microbursts that exceed default `Softmax 100` Queue 2 thresholds (`Enqueue-TH2` tail-drops) and clip unprioritized voice, invisible to 5-minute SNMP averages.',
          isCorrect: true,
          feedback:
            'Verified by `show platform hardware fed ... qos queue stats` showing `1,482,900` `Enqueue-TH2` drops on Queue 2 while 5-minute output rate averages only `18%` (`1.81 Gbps`).'
        },
        {
          id: 'c9k-mb-hyp-2',
          label: 'Ingress fiber optic saturation on `Hu1/0/1` is discarding packets before switching.',
          isCorrect: false,
          feedback:
            'Disproved: `Hu1/0/1` has 0 input drops; drops occur solely on egress `Te1/0/5` `Enqueue-TH2`.'
        },
        {
          id: 'c9k-mb-hyp-3',
          label: 'Speed/duplex mismatch (`half-duplex`) on `Te1/0/5` reduced link throughput.',
          isCorrect: false,
          feedback:
            'Disproved: 10G fiber interfaces run full-duplex only (`0` collisions / `0` CRC).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-mb-act-safe',
            label: 'Increase shared ASIC buffer absorption via **`qos queue-softmax-multiplier 1200`** (global UADP dynamic buffer tuning) AND deploy a clean egress QoS queuing policy on `Te1/0/5` (`priority level 1` for `DSCP EF` voice + generous `queue-buffers ratio` for bulk data + TCP pacing/link aggregation upgrade to `2x10G`/`25G` where bursts exceed total buffer depth), then verify `Enqueue-TH2` stops incrementing.',
            isSafe: true,
            feedback:
              'Correct Principal remediation: immediately isolates Teams voice in LLQ (`Queue 0`) and expands shared UADP softmax buffers to absorb `100G->10G` microbursts while planning physical capacity/LACP expansion.'
          },
          {
            id: 'c9k-mb-act-pause',
            label: 'Enable `flowcontrol receive on` / `send on` (`802.3x PAUSE`) on `Te1/0/5` and `Hu1/0/1`.',
            isSafe: false,
            feedback:
              'Dangerous anti-pattern: Ethernet `PAUSE` frames cause head-of-line blocking and pause ALL traffic classes (including healthy voice and adjacent ports!) across the upstream 100G fabric.'
          },
          {
            id: 'c9k-mb-act-police-1g',
            label: 'Apply an aggressive `police 1000000000` (`1G`) hard policer on `Hu1/0/1` ingress.',
            isSafe: false,
            feedback:
              'Breaks `100G` storage traffic destined to ALL other ports on the switch (`99%` capacity thrown away) and drops burst packets blindly without buffering.'
          }
        ],
        preconditions: [
          'Remember `qos queue-softmax-multiplier 1200` applies globally across UADP ASIC shared buffer pools (monitor buffer consumption across heavy-fanout ports).',
          'Confirm DSCP markings (`EF 46` for Teams audio) are preserved end-to-end (`mls qos` / `trust dscp` default on Cat9K).'
        ],
        riskWarning:
          'Deep buffers (`softmax-multiplier`) absorb short millisecond microbursts (`10–30 ms`), NOT sustained `>10 Gbps` over-subscription! If bulk storage transfers remain continuously above `10 Gbps` for seconds, pair buffer tuning with LACP `2x10G`/`25G` link upgrade or server-side TCP pacing (`BBR`/`fq`).',
        fixCommands:
          'configure terminal\n' +
          ' ! 1. Expand UADP dynamic shared buffer ceiling for microburst absorption:\n' +
          ' qos queue-softmax-multiplier 1200\n' +
          ' ! 2. Separate Teams Voice (EF) into strict Priority Queue & tune bulk Queue buffers:\n' +
          ' class-map match-any CM_VOICE_EF\n' +
          '  match dscp ef\n' +
          ' policy-map PM_EGRESS_10G_BURST\n' +
          '  class CM_VOICE_EF\n' +
          '   priority level 1 percent 15\n' +
          '  class class-default\n' +
          '   bandwidth remaining percent 85\n' +
          '   queue-buffers ratio 80\n' +
          ' interface TenGigabitEthernet1/0/5\n' +
          '  service-policy output PM_EGRESS_10G_BURST\n' +
          'end\n' +
          'show platform hardware fed switch active qos queue stats interface TenGigabitEthernet1/0/5',
        rollbackCommands:
          'configure terminal\n' +
          ' interface TenGigabitEthernet1/0/5\n' +
          '  no service-policy output PM_EGRESS_10G_BURST\n' +
          ' no qos queue-softmax-multiplier\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9500-AGG-01# show platform hardware fed switch active qos queue stats interface Te1/0/5\n' +
          'Queue 0 (CM_VOICE_EF): Enqueue-TH2 Drop: 0\n' +
          'Queue 2 (class-default): Softmax 1200 active | Enqueue-TH2 Drop delta: 0 over 15-min burst window!'
      }
    }),

    // 69. C9300 xFSU blocked by 802.1D PVST + FPGA update + low flash-2 space
    makeScenario({
      id: 'c9k-sim-xfsu-blocked-8021d-stp',
      title: 'Catalyst 9300 xFSU Blocked by Legacy 802.1D STP Peer, Required FPGA Update & Low `flash-2:` Space',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12/17.15 xFSU',
      stage1: {
        ticketSummary:
          'A scheduled zero-outage Extended Fast Software Upgrade (**xFSU**) on a 2-member `C9300-48P` stack (`17.12.2` -> `17.15.2`) aborted immediately at pre-checks (`activate xfsu` rejected!), forcing an urgent go/no-go decision before the 30-minute maintenance window expires.',
        reportedTopology:
          '2-member `C9300-48P` stack (`SW1` Active, `SW2` Standby) running Install Mode (`packages.conf`), connected via `Po1` and `Gi1/0/47` to a legacy branch closet switch (`SW-OLD-2960`) still running `spanning-tree mode pvst` (802.1D).',
        initialConstraints:
          'Do not force an unverified reload or risk leaving `SW2` in `V-Mismatch` / ROMMON due to missed pre-checks.'
      },
      stage2Probes: [
        {
          id: 'c9k-xfsu-probe-elig',
          label: 'Run `show xfsu eligibility` and inspect all stack filesystems (`dir all-filesystems`)',
          command:
            'show xfsu eligibility\ndir all-filesystems | include Directory|bytes free',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-STK# show xfsu eligibility\n' +
            'xFSU Eligibility Status: NOT ELIGIBLE (BLOCKED)\n' +
            ' 1. STP Check    : FAILED - Multiple forwarding ports / root constraint facing legacy 802.1D PVST+ peer!\n' +
            ' 2. FPGA Check   : FAILED - FPGA on switch 1/2 requires upgrade via normal install reload!\n' +
            ' 3. Storage Check: FAILED - flash-2: only 920 MB free (< 2400 MB required for expansion/backup!)\n\n' +
            'Directory of flash-1:/  -> 3,420 MB free\n' +
            'Directory of flash-2:/  ->   920 MB free (old .bin + crashinfo backups consuming 3.1 GB!)',
          analysis:
            'High-signal hit: Three independent hard xFSU blockers revealed instantly! (1) Legacy **802.1D PVST+** topology violates xFSU STP NSF rules; (2) target `17.15.2` requires a hardware **FPGA update** (`cannot` run via xFSU—explicitly requires a normal install reload); and (3) **`flash-2:`** has only `920 MB` free, which would fail extraction or drop `SW2` into `V-Mismatch`!'
        },
        {
          id: 'c9k-xfsu-probe-stp',
          label: 'Verify local & neighbor Spanning Tree mode and `install summary`',
          command: 'show spanning-tree summary\nshow install summary',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'C9300-STK# show spanning-tree summary\n' +
            'Switch is in pvst mode (802.1D legacy!) + SW-OLD-2960 neighbor running pvst\n' +
            'C9300-STK# show install summary\n' +
            'IMG 17.12.02: Committed (Install Mode) | Uncommitted old 17.09 inactive files still present on flash!',
          analysis:
            'High-signal confirmation: Local switch itself (and legacy peer) runs `pvst` (802.1D) rather than `rapid-pvst`/`mst`, AND inactive `17.09` install files were never cleaned (`install remove inactive`).'
        },
        {
          id: 'c9k-xfsu-probe-stack',
          label: 'Check StackWise ring state and member priorities',
          command: 'show switch\nshow switch stack-ports summary',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'SW1 Active Ready, SW2 Standby Ready, Full-Ring OK.',
          analysis:
            'Unhelpful probe (+6 min MTTR): StackWise hardware ring is healthy; xFSU failed strictly on 802.1D STP, FPGA firmware delta, and `flash-2:` free space.'
        },
        {
          id: 'c9k-xfsu-probe-boot',
          label: 'Verify `boot system` and `no boot manual` variables',
          command: 'show boot',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'BOOT variable = flash:packages.conf; MANUAL_BOOT = no.',
          analysis:
            'Unhelpful probe (+7 min MTTR): Boot variables are already clean Install Mode (`packages.conf`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-xfsu-hyp-1',
          label: 'xFSU is strictly blocked by three prerequisites: active legacy `802.1D PVST` mode/peers (xFSU requires `rapid-pvst`/`mst`), a mandatory FPGA firmware upgrade (which requires a standard reload install), and `< 1 GB` free space on `flash-2:`.',
          isCorrect: true,
          feedback:
            'Verified by `show xfsu eligibility` (`FAILED` on STP, FPGA, and `flash-2:` storage) and `dir all-filesystems` (`920 MB` free on `flash-2:`).'
        },
        {
          id: 'c9k-xfsu-hyp-2',
          label: 'Catalyst 9300 stacks do not support xFSU in 2-member configurations regardless of STP or FPGA.',
          isCorrect: false,
          feedback:
            'Disproved: Catalyst 9300 stacks support xFSU/reload-fast on supported releases ONCE prerequisites (`rapid-pvst`/`mst`, compatible FPGA, and sufficient flash across all members) are met.'
        },
        {
          id: 'c9k-xfsu-hyp-3',
          label: 'IOS-XE `17.12.2` is running in Bundle Mode instead of Install Mode.',
          isCorrect: false,
          feedback:
            'Disproved: `show install summary` and `show boot` confirm valid Install Mode (`packages.conf`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-xfsu-act-safe',
            label: 'Abort `xfsu` for the 30-minute zero-outage slot, run **`install remove inactive`** and purge stale `.bin`/crash files on **`flash-2:`** (`>= 2.5x` image free on EVERY stack flash!), migrate STP cleanly from `pvst` to **`rapid-pvst`** across the campus closet (matching peers), and schedule a standard maintenance reload (**`install add file flash:... activate commit`** without `xfsu`) so the FPGA updates cleanly (unlocking xFSU for future sub-release jumps).',
            isSafe: true,
            feedback:
              'Correct Principal change discipline: prevents aborted/corrupted mid-window upgrades, cleans `flash-2:` before extraction, migrates to `rapid-pvst`, and completes the mandatory FPGA update cleanly via standard Install Mode.'
          },
          {
            id: 'c9k-xfsu-act-force-reload',
            label: 'Run `install add file ... activate commit` immediately WITHOUT freeing space on `flash-2:` first.',
            isSafe: false,
            feedback:
              'High outage risk: `flash-2:` (`920 MB` free) fails package extraction, dropping `SW2` into `V-Mismatch` or ROMMON on reload!'
          },
          {
            id: 'c9k-xfsu-act-bundle-boot',
            label: 'Switch `boot system` to the raw `.bin` file (`Bundle Mode`) to bypass xFSU FPGA and STP checks.',
            isSafe: false,
            feedback:
              'Severe regression: Bundle Mode consumes extra RAM, slows boots, lacks xFSU/auto-upgrade support, and still requires full reload anyway.'
          }
        ],
        preconditions: [
          'Always verify `dir all-filesystems` (every `flash-1:`..`flash-N:`) and `show xfsu eligibility` 48 hours BEFORE the change window.',
          'Confirm `SW-OLD-2960` and all connected STP neighbors support and run `spanning-tree mode rapid-pvst` (or `mst`) cleanly.'
        ],
        riskWarning:
          'Never bypass `install remove inactive` or ignore `flash-2:` free-space warnings before an IOS-XE upgrade—checking only `flash:` checks `SW1` alone while `SW2` silently fails extraction. Also remember FPGA updates CANNOT execute via xFSU; a normal reload install is mandatory.',
        fixCommands:
          '! 1. Free stale inactive packages and verify >= 2.5x image size on ALL members:\n' +
          'install remove inactive\n' +
          'dir all-filesystems | include Directory|bytes free\n' +
          '! 2. Migrate legacy 802.1D PVST to Rapid-PVST (aligned with peers):\n' +
          'configure terminal\n' +
          ' spanning-tree mode rapid-pvst\n' +
          'end\n' +
          'write memory\n' +
          '! 3. During approved standard reload window (updates FPGA cleanly):\n' +
          'install add file flash:cat9k_iosxe.17.15.02.SPA.bin activate commit\n' +
          '! 4. Post-upgrade, verify future xFSU readiness:\n' +
          'show xfsu eligibility',
        rollbackCommands:
          '! If standard install add ... activate (BEFORE commit) encounters faults, reload back into committed 17.12.2,\n' +
          '! OR run:\n' +
          'install rollback to committed',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-STK# show version | include IOS XE\n' +
          'Cisco IOS XE Software, Version 17.15.02 (Install Mode)\n' +
          'C9300-STK# show xfsu eligibility\n' +
          'xFSU Eligibility Status: ELIGIBLE (STP: Rapid-PVST, FPGA: Current, Flash-1/2: >3 GB free)'
      }
    }),

    // 70. 5 crashes in 15 min disables autoboot -> ROMMON + stale .bin boot var
    makeScenario({
      id: 'c9k-sim-rommon-boot-loop-recovery',
      title: 'Catalyst 9300 ROMMON Lockout After 5-Crash Boot Loop & Stale `.bin` Boot Variable',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 ROMMON / Boot',
      stage1: {
        ticketSummary:
          'Standalone IDF switch `C9300-IDF-09` stopped responding after overnight building power flickers. Over serial console, the switch sits permanently at the `switch:` ROMMON prompt instead of booting IOS-XE.',
        reportedTopology:
          'Standalone `C9300-24P` running IOS-XE `17.12.4` (previously upgraded from `17.06.03` via Install Mode) accessible via OOB serial console server.',
        initialConstraints:
          'Recover `C9300-IDF-09` back into full IOS-XE Install Mode (`packages.conf`) cleanly without wiping startup-config (`nvram:`) or risking another endless boot loop.'
      },
      stage2Probes: [
        {
          id: 'c9k-rom-probe-set',
          label: 'Inspect ROMMON environment variables (`set`) and flash filesystem (`dir flash:`)',
          command:
            '! At switch: ROMMON prompt:\nset\ndir flash:',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'switch: set\n' +
            'BOOT=flash:cat9k_iosxe.17.06.03.SPA.bin;flash:packages.conf;\n' +
            'MANUAL_BOOT=yes   <-- Triggered automatically after 5 crashes within 15 minutes!\n\n' +
            'switch: dir flash:\n' +
            'packages.conf (14,220 bytes - valid 17.12.4 Install Mode)\n' +
            'cat9k-rpbase.17.12.04.SPA.pkg\n' +
            'cat9k-srdriver.17.12.04.SPA.pkg\n' +
            'crashinfo: (5 crash files timestamped 02:10 - 02:21 UTC!)\n' +
            '# NOTE: cat9k_iosxe.17.06.03.SPA.bin was ALREADY DELETED during prior cleanup!',
          analysis:
            'High-signal hit: Two exact ROMMON blockers! (1) A stale `boot system` entry left **`flash:cat9k_iosxe.17.06.03.SPA.bin`** FIRST in `BOOT=` even though that `.bin` was deleted—and when power/crash loops struck 5 times within 15 minutes (`02:10–02:21`), Catalyst 9300 safety guard automatically flipped **`MANUAL_BOOT=yes`**, halting autoboot into `switch:` ROMMON!'
        },
        {
          id: 'c9k-rom-probe-crashinfo',
          label: 'Inspect crash timestamps / boot failure logs in `crashinfo:` & test booting `flash:packages.conf`',
          command:
            'dir crashinfo:\n! (After verifying packages.conf exists, inspect boot trace)',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'dir crashinfo:\n' +
            '5x crashinfo_ext_0210..0221 (triggered by building utility brownout / missing boot binary fallback loop)\n' +
            'flash:packages.conf -> valid SHA256 headers for 17.12.04 .pkg bundle.',
          analysis:
            'High-signal confirmation: Confirms `packages.conf` and `17.12.04` `.pkg` images are intact on `flash:`, while the 5 consecutive crashes (< 15 min uptime each) engaged `MANUAL_BOOT=yes`.'
        },
        {
          id: 'c9k-rom-probe-usb',
          label: 'Format local `flash:` and prepare USB emergency install immediately',
          command: 'dir usbflash0:',
          signal: 'low',
          mttrDeltaMin: 9,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'No USB plugged in; `flash:packages.conf` and all `17.12.04` `.pkg` files are ALREADY intact!',
          analysis:
            'Trap avoided (+9 min MTTR): Formatting `flash:` destroys valid `packages.conf` and `vlan.dat`/logs unnecessarily when the OS files are already present on `flash:`!'
        },
        {
          id: 'c9k-rom-probe-tftp',
          label: 'Configure ROMMON TFTP parameters (`IP_ADDRESS`, `DEFAULT_ROUTER`)',
          command: 'set | include IP_ADDRESS',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Not needed—valid 17.12.04 Install packages already exist on local `flash:`.',
          analysis:
            'Unhelpful probe (+8 min MTTR): TFTP recovery over management takes far longer and is completely unnecessary when `flash:packages.conf` is healthy.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'c9k-rom-hyp-1',
          label: '5 consecutive failures/reloads within 15 minutes engaged Catalyst 9300’s automatic `MANUAL_BOOT=yes` protection in ROMMON, compounded by a stale deleted `.bin` entry sitting ahead of `flash:packages.conf` in `BOOT=`.',
          isCorrect: true,
          feedback:
            'Verified by `set` (`MANUAL_BOOT=yes` and stale `BOOT=flash:cat9k_iosxe.17.06.03.SPA.bin;flash:packages.conf;`) alongside intact `packages.conf` + `.pkg` files in `dir flash:` and 5 timestamps in `crashinfo:`.'
        },
        {
          id: 'c9k-rom-hyp-2',
          label: 'The internal SSD flash died completely, corrupting all IOS-XE files.',
          isCorrect: false,
          feedback:
            'Disproved: `dir flash:` cleanly lists `packages.conf` and all `17.12.04` `.pkg` files intact.'
        },
        {
          id: 'c9k-rom-hyp-3',
          label: 'Someone configured `config-register 0x2142` to ignore startup-config.',
          isCorrect: false,
          feedback:
            'Disproved: `0x2142` skips `nvram:startup-config` after booting IOS; `MANUAL_BOOT=yes` halts inside ROMMON BEFORE IOS-XE even loads.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'c9k-rom-act-safe',
            label: 'In `switch:` ROMMON, set **`BOOT=flash:packages.conf`**, boot cleanly (`boot flash:packages.conf`), inspect `crashinfo:` to verify the power/crash trigger is clear before re-enabling autoboot, then in IOS-XE global config remove the stale `.bin` `boot system` statement (`no boot system ...`), enforce **`boot system flash:packages.conf`** + **`no boot manual`**, and run `write memory`.',
            isSafe: true,
            feedback:
              'Correct deterministic recovery: boots valid Install Mode `17.12.4` immediately without data loss, checks `crashinfo:` before clearing `MANUAL_BOOT`, and eliminates the stale `.bin` boot pointer permanently.'
          },
          {
            id: 'c9k-rom-act-emergency-install',
            label: 'Execute `emergency-install` or `format flash:` immediately via ROMMON.',
            isSafe: false,
            feedback:
              'Destructive & unnecessary: erases flash packages and diagnostic `crashinfo:` files when `flash:packages.conf` is already valid!'
          },
          {
            id: 'c9k-rom-act-leave-manual',
            label: 'Just type `boot flash:packages.conf` at ROMMON and skip running `no boot manual` / fixing `boot system` inside IOS-XE.',
            isSafe: false,
            feedback:
              'Time bomb: `MANUAL_BOOT=yes` and the stale `.bin` boot entry remain in ROMMON/startup-config, dropping the switch right back into `switch:` on the very next reload!'
          }
        ],
        preconditions: [
          'Capture `set` and `dir crashinfo:` via serial console session logging before clearing any crash files or ROMMON flags.',
          'Verify building UPS/PSU stability (or inspect `crashinfo:` if a software defect caused the 5 crashes) before re-enabling `no boot manual`.'
        ],
        riskWarning:
          'Catalyst 9000 automatically sets `MANUAL_BOOT=yes` after 5 crashes within 15 minutes specifically to halt destructive crash loops! Never re-enable `no boot manual` blindly without inspecting `crashinfo:` and removing stale `.bin` `boot system` entries (`show boot` must point solely to `flash:packages.conf`).',
        fixCommands:
          '! === Step 1: In ROMMON (switch:) ===\n' +
          'switch: BOOT=flash:packages.conf\n' +
          'switch: boot flash:packages.conf\n\n' +
          '! === Step 2: Once IOS-XE boots, inspect crash cause and clean boot variables ===\n' +
          'show boot\n' +
          'more crashinfo:crashinfo_ext_0221\n' +
          'configure terminal\n' +
          ' no boot system\n' +
          ' boot system flash:packages.conf\n' +
          ' no boot manual\n' +
          'end\n' +
          'write memory\n' +
          'show boot',
        rollbackCommands:
          '! If software crashes persist after boot, re-engage ROMMON stop-guard to protect hardware during RMA:\n' +
          'configure terminal\n' +
          ' boot manual\n' +
          'end\n' +
          'write memory',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'C9300-IDF-09# show boot\n' +
          'BOOT variable = flash:packages.conf;\n' +
          'MANUAL_BOOT variable = no\n' +
          'BAUD variable = 9600 | Switch booted cleanly in Install Mode (17.12.04).'
      }
    })
  ];

  scenarios.push(...extraBatch5a);
})();
