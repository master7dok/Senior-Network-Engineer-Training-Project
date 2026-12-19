/**
 * Batch 5C.2 Cisco Catalyst Center 4-Stage Branching Troubleshooting Scenarios (Part 1: Scenarios 126–140)
 * Covers Section 25 Incidents #1–#15:
 *   126. Reachable switch failing full inventory collection (Partial Collection Failure)
 *   127. Switch assigned to incorrect site / wrong inherited IP pool & AAA
 *   128. Duplicate device records in inventory / CMDB after RMA hardware swap
 *   129. Stack member missing from physical inventory & Switch 2 flash oversight
 *   130. Stale IOS-XE version shown after out-of-band / uncommitted CLI upgrade
 *   131. Stale inventory synchronization during missed SNMP trap & stuck collection queue
 *   132. REST API pagination silently truncates 4,000-device export to 500 items
 *   133. REST API X-Auth-Token expires (401) mid-run during slow 50-site sweep
 *   134. Parallel exporter triggers Kong HTTP 429 rate limiting & retry storm
 *   135. API response null fields / v1->v2 schema shift crashes collector
 *   136. Assurance shows 10/10 Green infrastructure during ERP outage
 *   137. Wireless/wired client onboarding failure caused by ISE EAP/TEAP policy
 *   138. Client onboarding failure caused by DHCP scope exhaustion after ISE Accept
 *   139. Plant forklift wireless roaming drops isolated via Client 360 & iCAP
 *   140. Switch Managed cleanly yet Assurance shows zero telemetry (MDT/Syslog ACL)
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

  const batch5c2Part1 = [
    // 126. Device reachable but inventory collection fails
    makeScenario({
      id: 'catc-sim-reachable-partial-collect',
      title: 'Switch Reachable via Ping/SNMP Yet Stuck in Partial Collection Failure',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst Center 2.3.7.x / IOS-XE 17.12 Inventory',
      stage1: {
        ticketSummary:
          'Nightly NetBox reconciliation flagged `PL-B02-ACC09` (`10.240.12.9`, Catalyst 9300-48P) as still running legacy `17.6.5`, even though engineers upgraded it last week. Catalyst Center shows `Reachability = Reachable`, yet automation refuses to update firmware.',
        reportedTopology:
          '`CatC Enterprise VIP 10.255.10.50` -> WAN Core -> `PL-B02-ACC09` (`Loopback0 10.240.12.9`, 3-member StackWise). Ping and SNMP polling respond normally.',
        initialConstraints:
          'Never bypass CMDB safeguards with stale cached JSON; restore `collectionStatus = Managed` cleanly without leaving VTY lines permanently open to any subnet.'
      },
      stage2Probes: [
        {
          id: 'catc126-probe-api-status',
          label: 'Inspect REST `/network-device` `reachabilityStatus`, `collectionStatus`, and `lastUpdateTime` plus VTY/NETCONF ACL on `PL-B02-ACC09`',
          command:
            'GET /dna/intent/api/v1/network-device?hostname=PL-B02-ACC09\nshow line vty 0 15 | include Host|Address\nshow ip access-lists ACL_VTY_MGMT\nshow running-config | include netconf-yang|ip ssh',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '"hostname": "PL-B02-ACC09", "reachabilityStatus": "Reachable", "collectionStatus": "Partial Collection Failure",\n' +
            '"collectionFailureReason": "NCIM12013: CLI/NETCONF session timeout - all VTY lines busy or TCP/830 denied", "softwareVersion": "17.6.5" (STALE!)\n\n' +
            'PL-B02-ACC09# show line vty 0 4\n' +
            '*  0 vty 0  10.240.1.99   idle 04:12:00   (abandoned bastion SSH)\n' +
            '*  1 vty 1..4              idle 03:50:00   (old monitoring pollers with no exec-timeout!)\n' +
            'ACL_VTY_MGMT denies tcp any any eq 830 and allows only vty 0-4.',
          analysis:
            'High-signal isolation (+3 min MTTR): Ping/SNMP Reachability stayed green while `vty 0 4` exhaustion (`exec-timeout 0 0`) and missing `TCP/830` permit blocked Catalyst Center SSH/NETCONF inventory sync (`NCIM12013`).'
        },
        {
          id: 'catc126-probe-resync',
          label: 'Re-run Catalyst Center UI `Inventory -> Sync` repeatedly without checking the switch CLI',
          command: 'POST /dna/intent/api/v1/network-device/sync',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Task Result: Partial Collection Failure (same timeout after 180s).',
          analysis:
            'Unhelpful probe (+8 min MTTR): Blindly re-triggering sync while VTY lines stay jammed and NETCONF is blocked simply waits out another 3-minute collector timeout.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc126-hyp-1',
          label: 'ICMP/SNMP Reachability passes, yet SSH VTY saturation (vty 0..4 hung with missing `exec-timeout`) and `ACL_VTY_MGMT` blocking Catalyst Center / NETCONF TCP/830 triggered `Partial Collection Failure`, freezing `softwareVersion` in stale cache.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: `collectionStatus` is `Partial Collection Failure`, all 5 active VTYs are pinned by stale SSH sessions, and `ACL_VTY_MGMT` omits NETCONF `830`/clean VIP permissions.'
        },
        {
          id: 'catc126-hyp-2',
          label: 'Catalyst Center 2.3.7.x cannot read `softwareVersion` from three-member Catalyst 9300 stacks.',
          isCorrect: false,
          feedback:
            'Disproved: hundreds of sibling C9300 stacks sync cleanly daily—the exact fault here is CLI/NETCONF session refusal (`NCIM12013`) on `PL-B02-ACC09`.'
        },
        {
          id: 'catc126-hyp-3',
          label: 'OSPF metric asymmetry on `Loopback0` causes ping to work while TCP sessions never return.',
          isCorrect: false,
          feedback:
            'Disproved: OOB SSH works and `show line vty` directly exposes hung idle sessions occupying `vty 0 4` alongside explicit ACL denial.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc126-act-safe',
            label: 'Clear hung idle VTY sessions, expand `line vty 0 15` with deterministic `exec-timeout 10 0`, permit `10.255.10.50` / cluster VIP on SSH/NETCONF (`netconf-yang`), trigger targeted Catalyst Center `Sync`, and confirm `collectionStatus = Managed` before unlocking NetBox/SWIM updates.',
            isSafe: true,
            feedback:
              'Correct deterministic fix: resolves both VTY exhaustion and transport/NETCONF blocks cleanly without stripping access-class security.'
          },
          {
            id: 'catc126-act-no-acl',
            label: 'Remove `access-class ACL_VTY_MGMT in` from all VTY lines globally.',
            isSafe: false,
            feedback:
              'Violates security constraint: exposes switch management SSH/NETCONF to untrusted user and OT VLANs.'
          },
          {
            id: 'catc126-act-override-netbox',
            label: 'Modify Python script to treat `reachabilityStatus == Reachable` as collected.',
            isSafe: false,
            feedback:
              'Corrupts SSOT: silently writes stale `17.6.5` firmware metadata from uncollected cache directly into NetBox.'
          }
        ],
        preconditions: [
          'Confirm current running VTY access ACL (`show ip access-lists ACL_VTY_MGMT`) and verify active admin OOB session stays open during edits.',
          'Confirm Catalyst Center Enterprise VIP (`10.255.10.50`) and Cluster Node IPs matching Cisco Management ACL guidelines.'
        ],
        riskWarning:
          'Never edit `ACL_VTY_MGMT` remotely via SSH without an `reload in 10` safety timer or active console/OOB backup in case a mistyped ACL locks out VTY management.',
        fixCommands:
          'clear line vty 0\n' +
          'configure terminal\n' +
          ' ip access-list standard ACL_VTY_MGMT\n' +
          '  permit 10.255.10.48 0.0.0.7\n' +
          ' line vty 0 15\n' +
          '  exec-timeout 10 0\n' +
          '  transport input ssh\n' +
          '  access-class ACL_VTY_MGMT in\n' +
          ' netconf-yang\n' +
          'end\n' +
          '! Trigger Sync in Catalyst Center UI -> Provision > Inventory > Sync',
        rollbackCommands:
          'configure terminal\n' +
          ' line vty 0 4\n' +
          '  no access-class ACL_VTY_MGMT in\n' +
          '  access-class ACL_VTY_MGMT_OLD in\n' +
          'end',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'GET /dna/intent/api/v1/network-device?hostname=PL-B02-ACC09\n' +
          '-> reachabilityStatus: "Reachable", collectionStatus: "Managed", softwareVersion: "17.12.4"',
        preventionSummary:
          'Standardize `line vty 0 15`, `exec-timeout 10 0`, explicit Catalyst Center VIP VTY permits, and enforce a `collectionStatus == "Managed"` gate in every automation script.'
      }
    }),

    // 127. Device assigned to incorrect site
    makeScenario({
      id: 'catc-sim-wrong-site-assignment',
      title: 'Switch Assigned to Wrong Building Receives Conflicting AAA & NTP Inherited Settings',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst Center Site Hierarchy & Provisioning',
      stage1: {
        ticketSummary:
          'Newly onboarded switch `DE-S07-ACC04` (`10.242.7.14`) in Stuttgart Plant 7 (`DE-S07`) fails ISE 802.1X accounting and logs UTC timestamps in Prague (`CZ-S03`) Syslog collectors after automated provisioning.',
        reportedTopology:
          '`Global -> EMEA -> DE -> DE-S07 -> Building-7` vs `Global -> EMEA -> CZ -> CZ-S03 -> Building-3`.',
        initialConstraints:
          'Do not delete running switch access VLANs or lock out existing ports during site re-assignment.'
      },
      stage2Probes: [
        {
          id: 'catc127-probe-site-api',
          label: 'Check site membership API and compare `show run | i ntp|logging|radius` against `DE-S07` IP pools',
          command:
            'GET /dna/intent/api/v1/membership/site/{deviceId}\nshow running-config | include ntp server|logging host|radius server',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Membership API: device DE-S07-ACC04 -> siteNameHierarchy: "Global/EMEA/CZ/CZ-S03/Building-3" (MISMATCH!)\n' +
            'DE-S07-ACC04# show run | i ntp|logging|radius\n' +
            'ntp server 10.241.3.250   ! CZ regional NTP\n' +
            'logging host 10.241.3.51  ! CZ syslog\n' +
            'radius server CZ-ISE-PSN1 address ipv4 10.241.3.21',
          analysis:
            'High-signal confirmation (+3 min MTTR): An operator/PnP rule accidentally claimed/assigned `DE-S07-ACC04` under `CZ-S03`, causing Provisioning to inherit Prague NTP, Syslog, and unreachable/untrusted Czech regional PSN settings.'
        },
        {
          id: 'catc127-probe-cable',
          label: 'Run `show cdp neighbors detail` looking for cross-border fiber loops',
          command: 'show cdp neighbors detail',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Uplink Neighbor: DE-S07-CORE01.corp.example (local Stuttgart distribution core).',
          analysis:
            'Low-signal probe (+5 min MTTR): Physical CDP uplinks correctly land in `DE-S07`; the misassignment is strictly in Catalyst Center site hierarchy.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc127-hyp-1',
          label: '`DE-S07-ACC04` was wrongly assigned to `Global/EMEA/CZ/CZ-S03/Building-3`, pushing Prague Network Settings (`NTP`, `Syslog`, `ISE PSN`) instead of `DE-S07` settings during provisioning.',
          isCorrect: true,
          feedback:
            'Confirmed: hierarchy membership points to `CZ-S03` while Loopback IP `10.242.7.14` and CDP neighbors clearly belong to Stuttgart `DE-S07`.'
        },
        {
          id: 'catc127-hyp-2',
          label: 'Stuttgart regional IP pools exhausted globally across Catalyst Center.',
          isCorrect: false,
          feedback:
            'Disproved: `DE-S07` already operates multiple managed switches cleanly on `10.242.7.0/24`.'
        },
        {
          id: 'catc127-hyp-3',
          label: 'IOS-XE `17.12` ignores Catalyst Center inherited `Network Settings` on stack ports.',
          isCorrect: false,
          feedback:
            'Disproved: Catalyst Center pushed settings faithfully—it simply pushed the wrong site’s inherited values.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc127-act-safe',
            label: 'Snapshot switch config (`archive config`), update site assignment in Catalyst Center to `Global/EMEA/DE/DE-S07/Building-7`, preview exact Provision diff (confirming clean swap to `DE-S07` NTP/Syslog/ISE PSN without stripping trunks), deploy, and verify.',
            isSafe: true,
            feedback:
              'Correct deterministic workflow: repairs hierarchical source ownership cleanly via Diff Preview before touching the switch.'
          },
          {
            id: 'catc127-act-manual-cli',
            label: 'Hardcode DE NTP/Syslog directly on switch CLI without fixing Catalyst Center site membership.',
            isSafe: false,
            feedback:
              'Fails governance: triggers ongoing config compliance drift and overwrites DE settings again on next template/provision run.'
          },
          {
            id: 'catc127-act-delete-device',
            label: 'Delete all switches in `CZ-S03` Building-3 and rebuild both countries.',
            isSafe: false,
            feedback:
              'Unnecessary blast radius: deleting healthy `CZ-S03` devices wipes assurance history unnecessarily.'
          }
        ],
        preconditions: [
          'Verify target site `Global/EMEA/DE/DE-S07/Building-7` has healthy inherited `DE` NTP, Syslog, DNS, and `DE-ISE-PSN` server mappings configured.',
          'Capture running configuration snapshot on `DE-S07-ACC04` prior to re-provisioning.'
        ],
        riskWarning:
          'Removing AAA/RADIUS servers during Provision without keeping the new DE RADIUS group ready in sequence can briefly fail new 802.1X sessions—always inspect **Config Preview** before clicking Deploy.',
        fixCommands:
          '! Step 1 (Switch Snapshot Pre-Change): copy running-config flash:pre-site-fix.cfg\n' +
          '! Step 2 (CatC API/UI): Reassign DE-S07-ACC04 -> Global/EMEA/DE/DE-S07/Building-7\n' +
          '! Step 3 (CatC Provision): Preview Diff -> Apply DE-S07 Network Settings\n' +
          '! Step 4 (Verify on Switch):\n' +
          'show ntp associations\n' +
          'show aaa servers | include host|State',
        rollbackCommands:
          'configure replace flash:pre-site-fix.cfg force\n' +
          '! Verify management connectivity cleanly before re-evaluating site templates',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'GET /dna/intent/api/v1/membership/site/{deviceId} -> Global/EMEA/DE/DE-S07/Building-7\n' +
          'DE-S07-ACC04# show ntp status -> Clock is synchronized, reference is 10.242.7.250 (DE NTP)\n' +
          'DE-S07-ACC04# show aaa servers -> DE-ISE-PSN1 (10.242.7.21) State: ALIVE',
        preventionSummary:
          'Implement an automated post-discovery sanity script matching management IP CIDR (`10.242.7.0/24`) and hostname country prefix (`DE-`) against assigned `siteNameHierarchy` to flag misplacements before provisioning.'
      }
    }),

    // 128. Duplicate device records after replacement
    makeScenario({
      id: 'catc-sim-duplicate-post-rma',
      title: 'Duplicate Switch Records & Stale RMA Serials Break NetBox & SmartNet Inventory Sync',
      severity: 'P3 - Medium',
      vendorDomain: 'Cisco Catalyst Center / NetBox SSOT Reconciliation',
      stage1: {
        ticketSummary:
          'Following emergency replacement of `FR-S04-ACC02` (`10.243.4.22`), Catalyst Center displays TWO entries for `FR-S04-ACC02` (one `Unreachable`, old serial `FOC2211AAAA`; one `Managed`, new RMA serial `FOC2444ZZZZ`). NetBox failed nightly sync on duplicate `managementIp`.',
        reportedTopology:
          '`FR-S04-ACC02` (RMA Chassis `FOC2444ZZZZ`, `10.243.4.22`) -> `CatC Inventory` -> `NetBox SSOT` pipeline.',
        initialConstraints:
          'Preserve Assurance/audit trails where required, never accidentally delete the live new RMA chassis, and keep NetBox deterministic.'
      },
      stage2Probes: [
        {
          id: 'catc128-probe-records',
          label: 'Query `/network-device` by IP `10.243.4.22` and compare UUID, `lastUpdated`, `reachabilityStatus`, and `serialNumber`',
          command:
            'GET /dna/intent/api/v1/network-device?managementIpAddress=10.243.4.22\nshow version | include Processor board ID|Model Number',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Record A: id=uuid-old-111, hostname=FR-S04-ACC02, managementIp=10.243.4.22, serialNumber="FOC2211AAAA", reachabilityStatus="Unreachable", lastUpdated="14 days ago"\n' +
            'Record B: id=uuid-new-222, hostname=FR-S04-ACC02, managementIp=10.243.4.22, serialNumber="FOC2444ZZZZ", reachabilityStatus="Reachable", collectionStatus="Managed"\n' +
            'Switch CLI show version -> Processor board ID FOC2444ZZZZ (Matches Record B!)',
          analysis:
            'High-signal match (+2 min MTTR): Engineer replaced the hardware cleanly via CLI/PnP under the same hostname and management IP without retiring/deleting the prior RMA object `uuid-old-111` first.'
        },
        {
          id: 'catc128-probe-mac',
          label: 'Inspect switch CAM MAC address table for duplicate IP spoofing',
          command: 'show ip arp 10.243.4.22',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ARP shows single clean MAC owned by FOC2444ZZZZ.',
          analysis:
            'Low-signal probe (+6 min MTTR): This is a controller/CMDB lifecycle orphan (`uuid-old-111`), not a live L2 IP conflict on the wire.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc128-hyp-1',
          label: 'A standard RMA swap onboarded `FOC2444ZZZZ` under a new controller UUID without deleting/decommissioning legacy record `FOC2211AAAA`, leaving duplicate entries on `10.243.4.22`.',
          isCorrect: true,
          feedback:
            'Confirmed by Stage 2 evidence: live `show version` proves `FOC2444ZZZZ` owns `10.243.4.22`, while `uuid-old-111` (`FOC2211AAAA`) has been `Unreachable` for 14 days.'
        },
        {
          id: 'catc128-hyp-2',
          label: 'Catalyst Center 2.3.7.x automatically creates two records whenever StackWise switches reload.',
          isCorrect: false,
          feedback:
            'Disproved: reloads retain the same chassis UUID; two distinct serial strings reflect an uncleaned hardware replacement.'
        },
        {
          id: 'catc128-hyp-3',
          label: 'SNMPv3 engineID clash caused `FR-S04-ACC02` to clone itself.',
          isCorrect: false,
          feedback:
            'Disproved: two physically distinct serial numbers (`FOC2211AAAA` vs `FOC2444ZZZZ`) prove RMA hardware replacement.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc128-act-safe',
            label: 'Confirm old RMA serial `FOC2211AAAA` is offline and unmounted (`lastUpdated = 14d`, RMA ticket closed), export its historical summary if needed for audit, remove ONLY stale UUID `uuid-old-111` from Catalyst Center Inventory, and re-run NetBox reconciliation flagging RMA serial transitions cleanly.',
            isSafe: true,
            feedback:
              'Correct deterministic remediation: cleanly removes orphaned hardware while keeping the live `FOC2444ZZZZ` UUID and updating NetBox asset history accurately.'
          },
          {
            id: 'catc128-act-auto-wipe',
            label: 'Configure Python sync to automatically DELETE any older record matching a hostname cleanly without operator review.',
            isSafe: false,
            feedback:
              'Unsafe heuristic: temporary duplicate hostnames during migrations or unreachable failover incidents can trigger catastrophic unintended CMDB/controller deletions.'
          },
          {
            id: 'catc128-act-delete-both',
            label: 'Delete BOTH Catalyst Center records and rediscover `10.243.4.22` manually.',
            isSafe: false,
            feedback:
              'Unnecessary disruption: deleting `uuid-new-222` destroys current site binding and fresh telemetry baseline unnecessarily.'
          }
        ],
        preconditions: [
          'Cross-check closed RMA / ServiceNow ticket confirming physical hardware `FOC2211AAAA` returned to vendor.',
          'Export pre-deletion JSON record of `uuid-old-111` to audit trail.'
        ],
        riskWarning:
          'Never use automated scripts to run `DELETE /dna/intent/api/v1/network-device/{id}` blindly on production controllers—always verify live `show version` serial ownership first!',
        fixCommands:
          '! Step 1 (Verify live chassis ownership on 10.243.4.22): show version | include Processor board ID\n' +
          '! Step 2 (CatC UI / Verified API): Provision > Inventory -> Select ONLY uuid-old-111 (Unreachable / FOC2211AAAA) -> Delete\n' +
          '! Step 3 (Reconcile cleanly): python labs/catc-netbox-reconciler/reconcile_netbox.py --input sample_input.json --dry-run',
        rollbackCommands:
          '! Re-add archived JSON / rediscover target IP via Discovery if wrong UUID removed; restore NetBox RMA device history record from backup/changelog.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'GET /dna/intent/api/v1/network-device?managementIpAddress=10.243.4.22 -> Count: 1 (serialNumber: "FOC2444ZZZZ", collectionStatus: "Managed")\n' +
          'NetBox Reconciliation -> in_sync: FR-S04-ACC02 (old chassis FOC2211AAAA retired to Decommissioned)',
        preventionSummary:
          'Make `Decommission/Remove Old Device Record` (or PnP RMA workflow) a mandatory step in the hardware swap SOP, and quarantine duplicate IP/serial anomalies in automated sync.'
      }
    }),

    // 129. Stack member missing from physical inventory
    makeScenario({
      id: 'catc-sim-missing-stack-member',
      title: 'Missing StackWise Member in Physical Reconciliation & Unchecked `flash-3:` Space Before SWIM',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst 9300 StackWise / Physical Component Reconciliation',
      stage1: {
        ticketSummary:
          'Finance and pre-upgrade compliance scripts expect 4 physical `C9300-48UXM` switches inside `UK-S01-ACC08` (`10.244.1.18`), yet Catalyst Center inventory reports only 3 serials (`FOC2301AA01, FOC2301AA02, FOC2301AA04`). Switch 3 appears dark on physical inventory ahead of Saturday’s SWIM window.',
        reportedTopology:
          '`UK-S01-ACC08` (Planned 4-member Catalyst 9300 StackWise ring, `10.244.1.18`).',
        initialConstraints:
          'Do not push IOS-XE SWIM image activation onto a degraded StackWise ring with missing/powered-off or half-ring member states.'
      },
      stage2Probes: [
        {
          id: 'catc129-probe-stack',
          label: 'Check `show switch`, `show switch stack-ports`, `dir all-filesystems`, and Catalyst Center `/physical-component`',
          command:
            'show switch\nshow switch stack-ports summary\ndir flash-3: | include free',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'UK-S01-ACC08# show switch\n' +
            'Switch#  Role      Mac Address     Priority State\n' +
            ' *1      Active    a4bb.6d10.0001  15       Ready\n' +
            '  2      Standby   a4bb.6d10.0002  14       Ready\n' +
            '  3      Member    0000.0000.0000  1        Provisioned (UNPLUGGED / NO POWER OR STACK LOOP BROKEN!)\n' +
            '  4      Member    a4bb.6d10.0004  12       Ready\n' +
            'show switch stack-ports -> Port 2/2 & 4/1 show DOWN (open stack ring!).',
          analysis:
            'High-signal evidence (+3 min MTTR): Member #3 is in `Provisioned` (not `Ready`) state—so Catalyst Center omits its physical serial while StackWise operates in a single-point-of-failure half-ring!'
        },
        {
          id: 'catc129-probe-ports',
          label: 'Count access port interfaces (`Gi1/0/1..48`) inside `/interface` API endpoint',
          command: 'GET /dna/intent/api/v1/interface?deviceId={uuid}',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Switch 3 provisioned interface skeletons exist in running config (`Gi3/0/1..48`) even though physical chassis 3 is offline!',
          analysis:
            'Low-signal probe (+6 min MTTR): Cisco IOS-XE preserves `provisioned` interface configs when a stack member loses power or disconnects, masking hardware absence unless `show switch` State is inspected.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc129-hyp-1',
          label: 'Member #3 lost power or StackWise cable continuity (`Provisioned` state, open stack ring), leaving `UK-S01-ACC08` missing Member #3 physical serial and violating SWIM HA stack readiness.',
          isCorrect: true,
          feedback:
            'Confirmed: `show switch` unambiguously lists Switch 3 as `Provisioned` with open stack-port neighbors.'
        },
        {
          id: 'catc129-hyp-2',
          label: 'The Python reconciliation script forgot to split `serialNumber` commas.',
          isCorrect: false,
          feedback:
            'Disproved: only 3 live serials exist in Catalyst Center (`AA01, AA02, AA04`) because Switch 3 itself is physically disconnected/powered down.'
        },
        {
          id: 'catc129-hyp-3',
          label: 'Catalyst Center API trims strings exceeding 30 characters in `serialNumber`.',
          isCorrect: false,
          feedback:
            'Disproved: 8-member Catalyst 9300 stacks routinely emit 8 comma-joined 11-character serials in `serialNumber` cleanly when all members are `Ready`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc129-act-safe',
            label: 'Block `UK-S01-ACC08` from Saturday’s SWIM Activation wave immediately (`Pre-check Failed`), dispatch onsite hands to inspect StackWise cables & PSUs on Switch #3, verify `Ready` + closed full stack ring + `flash-1..4:` >=2.5x free space, resync Catalyst Center, and reschedule SWIM.',
            isSafe: true,
            feedback:
              'Correct production gate: upgrading a degraded open-ring stack risks cascading isolation or `V-Mismatch` bricks.'
          },
          {
            id: 'catc129-act-no-prov',
            label: 'Run `no switch 3 provision` remotely right now and upgrade the remaining 3 switches anyway.',
            isSafe: false,
            feedback:
              'Catastrophic mistake: `no switch 3 provision` immediately erases all 48 access port VLAN/802.1X configs for Switch #3 and ignores why the closet lost power/stack connectivity!'
          },
          {
            id: 'catc129-act-force-swim',
            label: 'Ignore the missing physical member and force SWIM Activation overnight.',
            isSafe: false,
            feedback:
              'High outage risk: if Member #3 reconnects mid-upgrade on older IOS-XE without auto-upgrade alignment, it falls into `V-Mismatch`.'
          }
        ],
        preconditions: [
          'Do not delete `switch 3 provision` lines until verifying whether Switch #3 failed PSU/breaker or awaits RMA.',
          'Hold SWIM queue for `UK-S01-ACC08` before Friday staging closes.'
        ],
        riskWarning:
          'Executing `no switch N provision` permanently strips all interface configurations for that stack member from `running-config` instantly!',
        fixCommands:
          '! Step 1 (Hold SWIM in CatC + Run Physical Verification after PSU/Stack Cable recovery):\n' +
          'show switch\n' +
          'show switch stack-ports summary\n' +
          'dir all-filesystems | include Directory|bytes free\n' +
          '! Step 2 (Offline reconciler validation):\n' +
          'python labs/catc-logical-physical-reconciler/reconcile_inventory.py --input sample_input.json',
        rollbackCommands:
          '! Exclude UK-S01-ACC08 from SWIM wave cleanly with zero device disruption; restore prior saved config if stack cabling maintenance requires reseat.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'UK-S01-ACC08# show switch -> All 4 members (1 Active, 2 Standby, 3 Member, 4 Member) State: Ready\n' +
          'show switch stack-ports -> All stack links OK (Full Ring)\n' +
          'CatC Sync -> serialNumber reports 4 serials; logical-to-physical reconciler count matches 4 physical units.',
        preventionSummary:
          'Gate every SWIM wave on `All Stack Members Ready`, `Full Stack Ring Closed`, and `>=2.5x Free Flash Across Every Member Filesystem` (`labs/catc-stack-svl-validator/`).'
      }
    }),

    // 130. Incorrect software version after upgrade
    makeScenario({
      id: 'catc-sim-stale-version-post-upgrade',
      title: 'Dashboard & Reports Still Show Old IOS-XE `17.9.4a` After Switch Reloaded Into `17.12.4` (Or Forgot `install commit`)',
      severity: 'P3 - Medium',
      vendorDomain: 'Cisco IOS-XE Install Mode / Catalyst Center Inventory Sync',
      stage1: {
        ticketSummary:
          'An operator manually upgraded `PL-S01-ACC11` (`10.240.1.21`) from IOS-XE `17.9.4a` to `17.12.4` over CLI last night. Today management reports and Catalyst Center SWIM Inventory STILL show `17.9.4a`, triggering repeated compliance tickets.',
        reportedTopology:
          '`PL-S01-ACC11` (`Catalyst 9300-48P`, `10.240.1.21`) -> `CatC SWIM / Inventory`.',
        initialConstraints:
          'Verify whether `17.12.4` is actually committed permanently across a power loss BEFORE trusting version strings.'
      },
      stage2Probes: [
        {
          id: 'catc130-probe-install-summary',
          label: 'Run `show version`, `show install summary`, and check Catalyst Center `lastUpdateTime` / sync status',
          command:
            'show version | include IOS XE Software|Version\nshow install summary\nGET /dna/intent/api/v1/network-device?hostname=PL-S01-ACC11',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'PL-S01-ACC11# show version -> Cisco IOS XE Software, Version 17.12.04\n' +
            'PL-S01-ACC11# show install summary\n' +
            'IMG  C  17.9.4a    (Committed!)\n' +
            'IMG  U  17.12.04   (Activated & Uncommitted — auto-abort-timer RUNNING: 00:42:10 remaining!!)\n' +
            'CatC Inventory -> softwareVersion: "17.9.4a", lastSync: "yesterday 18:00"',
          analysis:
            'Critical discovery (+2 min MTTR): Not only has Catalyst Center not re-synced since CLI maintenance, the operator activated `17.12.4` WITHOUT running `install commit`! Within 42 minutes, `auto-abort-timer` will unexpectedly reboot the switch back to `17.9.4a`!'
        },
        {
          id: 'catc130-probe-clear-cdp',
          label: 'Reset `cdp` timers on switch interfaces',
          command: 'clear cdp counters',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CDP counters reset; Inventory version remains 17.9.4a.',
          analysis:
            'Unhelpful probe (+5 min MTTR): CDP counters do not carry controller software inventory state or commit status.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc130-hyp-1',
          label: 'The out-of-band CLI upgrade ran `install activate` without `install commit` AND Catalyst Center hasn’t run Inventory Sync since yesterday—putting the switch at risk of automatic `auto-abort-timer` rollback AND displaying stale `17.9.4a`.',
          isCorrect: true,
          feedback:
            'Confirmed: `show install summary` shows `17.12.04` in `U` (Uncommitted) state with an active abort countdown while CatC displays pre-maintenance cached `17.9.4a`.'
        },
        {
          id: 'catc130-hyp-2',
          label: 'SNMP `sysDescr` is broken in IOS-XE `17.12.4` globally.',
          isCorrect: false,
          feedback:
            'Disproved: CatC hasn’t polled/synced the switch post-change AND the switch itself isn’t committed yet.'
        },
        {
          id: 'catc130-hyp-3',
          label: 'ROMMON erased the new `packages.conf`.',
          isCorrect: false,
          feedback:
            'Disproved: `show version` confirms `17.12.04` is actively running right now.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc130-act-safe',
            label: 'Inspect switch L2/L3/PoE health cleanly first; if healthy and within change window, finalize `install commit` (canceling abort timer), then trigger targeted Catalyst Center `Inventory Sync` confirming `Managed` + `17.12.4`. (Never run `install remove inactive` for 7–14 days).',
            isSafe: true,
            feedback:
              'Correct two-part fix: stabilizes switch persistence first (`install commit`), then synchronizes controller inventory state.'
          },
          {
            id: 'catc130-act-reload',
            label: 'Reload the switch immediately via `reload` to refresh SNMP.',
            isSafe: false,
            feedback:
              'Worst possible choice: reloading an `Uncommitted` IOS-XE switch drops straight back to `17.9.4a` and creates an unplanned outage!'
          },
          {
            id: 'catc130-act-edit-db',
            label: 'Manually type `17.12.4` into NetBox without syncing Catalyst Center or checking `install summary`.',
            isSafe: false,
            feedback:
              'Misses ticking timebomb: 42 minutes later the switch auto-aborts back into `17.9.4a`!'
          }
        ],
        preconditions: [
          'Verify interface trunks (`show etherchannel`), OSPF/BGP neighbors, PoE, and 802.1X counts are healthy BEFORE issuing `install commit`.',
          'Log change justification if abort timer threatens immediate production disruption.'
        ],
        riskWarning:
          'Issuing `install commit` locks the active software into persistent `packages.conf`; if post-checks are failing, let `install abort` rollback safely instead of committing a broken train!',
        fixCommands:
          '! Step 1 (Confirm healthy dataplane first): show etherchannel summary; show ip ospf neighbor\n' +
          '! Step 2 (Persist IOS-XE 17.12.04): install commit\n' +
          'show install summary   ! Must read State C (Committed) for 17.12.04!\n' +
          '! Step 3 (Sync Catalyst Center): Provision > Inventory -> Select PL-S01-ACC11 -> Actions > Inventory > Resync',
        rollbackCommands:
          '! Prior to commit -> install abort (cleanly reloads into committed 17.9.4a)\n' +
          '! Post-commit -> install rollback to-committed (if inactive pkg still preserved on flash!)',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'PL-S01-ACC11# show install summary -> 17.12.04 State: C (Committed)\n' +
          'GET /dna/intent/api/v1/network-device?hostname=PL-S01-ACC11 -> softwareVersion: "17.12.4", collectionStatus: "Managed"',
        preventionSummary:
          'Execute enterprise upgrades exclusively via Catalyst Center SWIM (which completes commit/sync automatically) or mandate `show install summary == C` + explicit controller Resync in manual CLI SOPs.'
      }
    }),

    // 131. Stale inventory synchronization
    makeScenario({
      id: 'catc-sim-stale-inventory-sync',
      title: 'Stale Inventory Synchronization: Switch Changes Never Reflected for 36 Hours Across Cluster',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst Center 2.3.7.x / Maglev Inventory Collector',
      stage1: {
        ticketSummary:
          'Over the last 36 hours, new switch ports added in 12 European plants and multiple hostname renames fail to show up in Catalyst Center GUI or `/network-device` API, even though switches appear `Managed`.',
        reportedTopology:
          '`3-Node Catalyst Center Cluster` (`10.255.10.51-53`) managing ~3,800 switches across EMEA.',
        initialConstraints:
          'Do not randomly reboot all 3 Catalyst Center nodes simultaneously; restore collector throughput safely.'
      },
      stage2Probes: [
        {
          id: 'catc131-probe-maglev',
          label: 'Check Maglev `spf` / `inventory` service health, SNMP trap config on switches, and disk utilization',
          command:
            'magctl service status -a | grep -E "inventory|spf|collector|postgres"\ndf -h /data /var\nshow running-config | include snmp-server host|logging host',
          signal: 'high',
          mttrDeltaMin: 4,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'magctl service status -> spf-service-manager: CrashLoopBackOff (OOMKilled after bulk sync burst)\n' +
            'df -h /data -> /data/maglev/srv/postgres 86% used\n' +
            'Switch running-config -> SNMP trap receiver still pointed to retired IP 10.255.9.50 instead of 10.255.10.50!',
          analysis:
            'High-signal findings (+4 min MTTR): Both immediate inventory trigger (`SNMP traps` going to dead legacy IP so delta sync wasn’t triggered) AND controller `spf-service-manager` pod restarts (due to bulk collection contention) left inventory stale at `collectionStatus = Managed (lastSynced: 36h ago)`!'
        },
        {
          id: 'catc131-probe-ping-site',
          label: 'Ping 12 plant switches manually from a desktop workstation',
          command: 'ping 10.240.1.11',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Reply from 10.240.1.11: time=14ms.',
          analysis:
            'Low-signal probe (+6 min MTTR): Switches are online; the breakdown lies inside controller `spf`/inventory delta triggers and pod health.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc131-hyp-1',
          label: 'Stuck/restarting `spf-service-manager` collector pods combined with stale SNMP trap destinations on campus switches delayed delta synchronization across 36 hours.',
          isCorrect: true,
          feedback:
            'Confirmed by `magctl service status -a` showing `CrashLoopBackOff` and switch running-configs still targeting `10.255.9.50`.'
        },
        {
          id: 'catc131-hyp-2',
          label: 'Cisco Catalyst Center only syncs inventory once per calendar month by default.',
          isCorrect: false,
          feedback:
            'Disproved: Catalyst Center schedules periodic resync intervals AND triggers event-driven updates from SNMP config-change traps.'
        },
        {
          id: 'catc131-hyp-3',
          label: 'NetBox deleted the `lastUpdated` timestamp field.',
          isCorrect: false,
          feedback:
            'Disproved: NetBox is read-only consumer here; stale state originates inside Catalyst Center inventory pods and trap triggers.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc131-act-safe',
            label: 'Clear safe temporary RCA/log bloat on `/data` if needed, verify/restart only impacted collector service via Maglev TAC/admin SOP (`magctl service logs` + recovery check), throttle staggered resync batches rather than hitting all 3,800 switches simultaneously, and deploy corrected `snmp-server host 10.255.10.50` via Template preview.',
            isSafe: true,
            feedback:
              'Correct operational triage: restores collector pods gracefully, restores real-time change traps, and checks `lastUpdateTime` freshness.'
          },
          {
            id: 'catc131-act-sync-all',
            label: 'Select all 3,800 devices in UI and click Sync All repeatedly every 2 minutes.',
            isSafe: false,
            feedback:
              'Compounds the outage: hammers struggling collector queues and deepens `OOMKilled` pod thrashing.'
          },
          {
            id: 'catc131-act-powercycle',
            label: 'Unplug power cables on all 3 appliance nodes simultaneously to reset memory.',
            isSafe: false,
            feedback:
              'Severe database risk: unclean triple-node power loss risks corrupting PostgreSQL/Cassandra cluster state.'
          }
        ],
        preconditions: [
          'Verify cluster node health (`magctl node display`) and capture recent backup timestamp before touching Maglev services.',
          'Check switch SNMP/Telemetry template settings to verify Enterprise VIP IP `10.255.10.50`.'
        ],
        riskWarning:
          'Never delete arbitrary PostgreSQL files inside `/data`; reclaim space strictly via approved `magctl`/RCA cleanup paths and monitor pod convergence (`30–45 min` max post-restart).',
        fixCommands:
          '# Step 1 (Inspect Maglev Collector Logs & Services on CatC SSH 2222):\n' +
          'magctl service logs -r spf-service-manager | tail -n 60\n' +
          'magctl appstack status\n' +
          '# Step 2 (Fix Trap Destination Template across Sites -> Enterprise VIP 10.255.10.50):\n' +
          'snmp-server enable traps config\n' +
          'snmp-server host 10.255.10.50 version 3 auth CATC_SNMP_USER',
        rollbackCommands:
          '! Restore previous Template revision and trigger staged batch Resync per region (max 250 switches per wave) if collector queue spikes.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'magctl service status -a -> spf-service-manager: Running (1/1 Ready)\n' +
          'GET /dna/intent/api/v1/network-device -> lastUpdateTime confirms fresh timestamps within < 1 hour for updated switches.',
        preventionSummary:
          'Monitor `collectionInterval` / `lastUpdateTime` staleness (`> 24h` alert), ensure SNMP config-change traps target active Enterprise VIP, and alert when `/data` reaches `80%`.'
      }
    }),

    // 132. API pagination omits devices
    makeScenario({
      id: 'catc-sim-api-pagination-omit',
      title: 'Python Inventory Script Silently Drops 3,500 Switches via Missing Paging Loop & `offset=0` Trap',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst Center REST API v1 Pagination',
      stage1: {
        ticketSummary:
          'Following enterprise scaling from 420 to 4,000 managed switches, an existing CMDB audit script suddenly reports only `500` devices and threatens to mark 3,500 switches as `Retired` in finance asset tracking!',
        reportedTopology:
          '`Python Audit Pipeline` -> `GET /dna/intent/api/v1/network-device` (`4,000` devices in Catalyst Center).',
        initialConstraints:
          'Fix collector completeness cleanly without mutating NetBox/CMDB until total extracted UUIDs reconcile 100% against `/count`.'
      },
      stage2Probes: [
        {
          id: 'catc132-probe-loop',
          label: 'Inspect Python pagination query params AND query `GET /dna/intent/api/v1/network-device/count` + `#/academy/catalyst-center` Playground',
          command:
            'GET /dna/intent/api/v1/network-device/count\nGET /dna/intent/api/v1/network-device?offset=1&limit=500\nGET /dna/intent/api/v1/network-device?offset=501&limit=500',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'GET /count -> { "response": 4000 }\n' +
            'Existing script called: GET /dna/intent/api/v1/network-device (NO offset/limit -> capped silently at 500 records!)\n' +
            'Second bug found in draft fix: offset=0 fails or aliases page 1 instead of 1-based offset=1, 501, 1001...!',
          analysis:
            'High-signal root isolation (+2 min MTTR): Existing collector issued a single unpaginated GET (silently capped at 500), and never reconciled `len(unique_ids) == count_response` (`500 != 4000`).'
        },
        {
          id: 'catc132-probe-rbac',
          label: 'Elevate Python API user from `Observer-Role` to `SUPER-ADMIN-ROLE`',
          command: 'POST /dna/system/api/v1/user',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Response still caps at 500 items with SUPER-ADMIN-ROLE.',
          analysis:
            'Unhelpful & risky change (+7 min MTTR): 500-item ceiling is an API pagination contract limit, NOT an RBAC permission restriction—and violates least privilege.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc132-hyp-1',
          label: 'Catalyst Center `/network-device` defaults to and caps pages at 500 objects with **1-based** `offset=1`; lacking a pagination loop and `/count` check silently truncated 3,500 switches.',
          isCorrect: true,
          feedback:
            'Confirmed: `/count` returns `4000`, while unpaginated calls silently stop at `500`—creating extreme silent deletion danger if fed to CMDB.'
        },
        {
          id: 'catc132-hyp-2',
          label: 'Kong API Gateway crashed after 500 JSON lines.',
          isCorrect: false,
          feedback:
            'Disproved: HTTP 200 returned cleanly with well-formed JSON; `500` is the documented page limit.'
        },
        {
          id: 'catc132-hyp-3',
          label: '3,500 switches are `Unreachable` and hidden from `/network-device`.',
          isCorrect: false,
          feedback:
            'Disproved: `/network-device/count` returns `4000` cleanly.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc132-act-safe',
            label: 'Refactor collector to query `/network-device/count` first, page deterministically via 1-based `offset=1, 501, 1001...` (`limit=500`), deduplicate on device `id` (UUID), and abort/fail-closed before NetBox writes if `len(collected) !== expected_count`.',
            isSafe: true,
            feedback:
              'Correct defensive engineering fix: eliminates silent truncation forever and protects NetBox with a hard completeness assertion.'
          },
          {
            id: 'catc132-act-limit-5000',
            label: 'Hardcode `limit=5000` in one single GET request with no loop.',
            isSafe: false,
            feedback:
              'Fails API validation: Catalyst Center caps `limit <= 500` (returning HTTP 400 or truncating above 500).'
          },
          {
            id: 'catc132-act-offset-0',
            label: 'Iterate `offset=0, 500, 1000` without UUID deduplication or `/count` verification.',
            isSafe: false,
            feedback:
              'Triggers off-by-one overlaps (`offset=0` vs `offset=1` 1-based indexing) and cannot prove completeness if new switches onboard mid-run.'
          }
        ],
        preconditions: [
          'Keep NetBox/CMDB writer in `--dry-run` mode until unit tests (`labs/catc-pagination-validator/`) prove exact 4,000-device deduplicated extraction.',
          'Validate both `limit=500` and smaller fallback page size (`limit=200`) against unstable WAN/JSON payloads.'
        ],
        riskWarning:
          'NEVER trust `len(response) < limit` alone without `/count` reconciliation when an automated script has permission to retire or archive downstream CMDB assets!',
        fixCommands:
          '# Test pagination guard offline against truncated/missing-count failure fixtures:\n' +
          'python labs/catc-pagination-validator/test_pagination_validator.py -v\n' +
          '# Core loop invariant: offset = 1; limit = 500 -> assert len(unique_ids) == count_before',
        rollbackCommands:
          'Revert NetBox sync CRON to disabled / `--dry-run` immediately until `catc-pagination-validator` passes 100%.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Pages fetched: 8 (offset 1..3501, limit=500) -> expectedCount=4000, deduplicated=4000 (PASS).\n' +
          'Negative unittest -> truncated feed (500 vs 4000) cleanly raises TruncatedInventoryError (exit code 2).',
        preventionSummary:
          'Enforce `1-based` `offset=1`, `limit<=500`, UUID deduplication, and `/count` equality verification in shared API client helpers plus automated offline unit tests.'
      }
    }),

    // 133. API token expires during collection
    makeScenario({
      id: 'catc-sim-api-token-expiry',
      title: 'X-Auth-Token Expires Mid-Run (`HTTP 401`) on Slow Command Runner & Inventory Pipeline',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst Center Authentication & Long-Running Jobs',
      stage1: {
        ticketSummary:
          'A nightly CLI pre-check pipeline running Command Runner across 2,000 switches runs cleanly for 60 minutes, then suddenly crashes at switch #1,120 with `HTTP 401 Unauthorized`, leaving half the fleet unaudited.',
        reportedTopology:
          '`CI Runner` -> `POST /dna/system/api/v1/auth/token` (acquired once at `00:00`) -> `2,000` Async Command Runner tasks.',
        initialConstraints:
          'Do not disable token expiration on the controller or bypass TLS verification (`verify=False`); handle `3600s` TTL gracefully inside client code.'
      },
      stage2Probes: [
        {
          id: 'catc133-probe-logs',
          label: 'Inspect timestamp delta between `/auth/token` login and first `HTTP 401`, plus token-refresh logic',
          command:
            'cat pipeline_run.log | grep -E "auth/token|401|Elapsed"',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '00:00:02 INFO Acquired X-Auth-Token once at startup (TTL=3600s / 60 min)\n' +
            '01:00:04 ERROR GET /dna/intent/api/v1/task/tsk-1120 -> HTTP 401 Unauthorized {"error": "Invalid/Expired JWT"}\n' +
            'Code check: client stored self.token once in __init__ and had ZERO 50-min refresh or single 401 retry!',
          analysis:
            'High-signal root cause (+2 min MTTR): Catalyst Center tokens strictly expire after 1 hour (`3600s`), causing deterministic failure at minute 60 when fetched only once.'
        },
        {
          id: 'catc133-probe-password',
          label: 'Reset the API service account password in Catalyst Center RBAC',
          command: 'magctl user list',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Account active and authenticated cleanly for the first 60 minutes.',
          analysis:
            'Low-signal probe (+6 min MTTR): Credentials weren’t wrong—the derived JWT session hit its `3600s` lifetime.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc133-hyp-1',
          label: 'The client obtained `X-Auth-Token` once at startup without tracking its `3600s` TTL or handling `HTTP 401` single re-auth refresh—crashing deterministically at minute 60.',
          isCorrect: true,
          feedback:
            'Confirmed: exact 60m02s elapsed time until `HTTP 401` aligns 1:1 with Catalyst Center JWT 1-hour expiry.'
        },
        {
          id: 'catc133-hyp-2',
          label: 'Catalyst Center automatically bans `Observer` tokens after 1,000 API calls.',
          isCorrect: false,
          feedback:
            'Disproved: token limit is time-based (`3600s`), not a hardcoded 1,000-call quota.'
        },
        {
          id: 'catc133-hyp-3',
          label: 'Enterprise CA certificate expired identically at 01:00:04.',
          isCorrect: false,
          feedback:
            'Disproved: TLS handshake succeeded and Kong returned application-layer `HTTP 401 Invalid/Expired JWT`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc133-act-safe',
            label: 'Track token monotonic acquisition timestamp inside `CatcClient.ensure_token()` to refresh proactively at `<=50 minutes` (`3000s`), AND add a bounded single re-authentication + retry on unexpected `HTTP 401` (`retries <= 1`, preventing credential lockout loops!).',
            isSafe: true,
            feedback:
              'Correct production pattern: guarantees seamless multi-hour sweeps while protecting AD/ISE against infinite 401 retry account lockouts.'
          },
          {
            id: 'catc133-act-reauth-each',
            label: 'Call `POST /dna/system/api/v1/auth/token` before EVERY single switch (`2,000` auth calls in a loop).',
            isSafe: false,
            feedback:
              'Operational hazard: spikes `/auth/token` rate limits (`429`) and hammers backend RBAC/ISE authentication.'
          },
          {
            id: 'catc133-act-verify-false',
            label: 'Switch HTTP client to `verify=False` and suppress 401 exceptions silently.',
            isSafe: false,
            feedback:
              'Severe security & data integrity bug: breaks TLS protection and skips the remaining 880 switches silently.'
          }
        ],
        preconditions: [
          'Ensure monotonic clock tracking (`time.monotonic()`) avoids NTP wall-clock jump edge cases.',
          'Cap `HTTP 401` reactive refresh retries strictly to `1` per request so genuinely revoked passwords never trip AD lockouts.'
        ],
        riskWarning:
          'Unlimited retries on `HTTP 401` when a service-account secret expires or rotates will lock out the shared account on Active Directory/ISE within seconds!',
        fixCommands:
          '# Automated negative test verifying token refresh at >3000s AND bounded 1x 401 retry:\n' +
          'python labs/catc-inventory-collector/test_inventory_collector.py -v',
        rollbackCommands:
          'Pin pipeline back to staging `--limit-sites 2` run if auth-rate alarms appear during integration.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Test run simulated t=3050s: proactive /auth/token refresh issued cleanly -> 2,000 switches completed with 0 HTTP 401 stalls.\n' +
          'Test bad-password fixture -> fails fast after 1x 401 re-auth attempt (0 AD lockout loop).',
        preventionSummary:
          'Centralize authentication inside a single reusable client wrapper featuring monotonic 50-minute proactive refresh, TLS CA pinning, and single-attempt `401` re-auth.'
      }
    }),

    // 134. API rate limiting
    makeScenario({
      id: 'catc-sim-api-rate-limit-429',
      title: 'Bursting 32 Parallel Threads Triggers Kong `HTTP 429` & Retry Storm Against Catalyst Center',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst Center API Gateway / Kong Rate Limiting',
      stage1: {
        ticketSummary:
          'Ops rewrote an audit collector using `ThreadPoolExecutor(max_workers=32)` polling per-device configs across 2,000 switches. Within 8 seconds, Catalyst Center returns hundreds of `HTTP 429 Too Many Requests` errors and GUI responsiveness degrades.',
        reportedTopology:
          '`Automation Server` (`32` concurrent workers) -> `Kong API Gateway (443)` on 3-node Catalyst Center.',
        initialConstraints:
          'Complete full collection politely within rate limits; never amplify spikes with zero-delay retry loops.'
      },
      stage2Probes: [
        {
          id: 'catc134-probe-headers',
          label: 'Inspect raw HTTP 429 response headers (`Retry-After`, `X-RateLimit-*`) and thread retry logic',
          command:
            'grep -E "429|Retry-After|max_workers" logs/collector_trace.log',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'HTTP/1.1 429 Too Many Requests | Retry-After: 12\n' +
            'Script trace: 32 threads hit `/network-device/{id}/config` concurrently -> upon 429, script immediately retried in `while True:` with 0 sleep -> >1,200 req/s DDoS loop!',
          analysis:
            'High-signal confirmation (+2 min MTTR): Aggressive 32-thread concurrency plus immediate zero-backoff retry loop created a self-inflicted API retry storm.'
        },
        {
          id: 'catc134-probe-switches',
          label: 'Check switch CPU utilization on Catalyst 9300 closets',
          command: 'show processes cpu sorted | exclude 0.00',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Switch CPU idle (96%); controller API requests never reached switches because `/config` serves cached controller DB!',
          analysis:
            'Unhelpful probe (+5 min MTTR): Rate limiting occurs strictly at Kong API Gateway (`HTTP 429`) due to client API flooding.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc134-hyp-1',
          label: '32 unconstrained concurrent workers plus non-jittered immediate retries exceeded Kong API gateway thresholds, triggering `HTTP 429` and a self-amplifying retry storm.',
          isCorrect: true,
          feedback:
            'Confirmed: `HTTP 429` + `Retry-After: 12` alongside immediate `while` loop retries directly accounts for the flood and GUI slowdown.'
        },
        {
          id: 'catc134-hyp-2',
          label: 'The Cisco license expired, restricting API throughput.',
          isCorrect: false,
          feedback:
            'Disproved: license enforcement doesn’t emit Kong `HTTP 429 Too Many Requests` with `Retry-After`.'
        },
        {
          id: 'catc134-hyp-3',
          label: 'DNS TTL expired causing 32 workers to drop TLS sockets.',
          isCorrect: false,
          feedback:
            'Disproved: TLS connected cleanly and Kong returned explicit `429` application rate-limit responses.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc134-act-safe',
            label: 'Replace N+1 per-switch GET loops with bulk paginated endpoints where possible (`/network-device?limit=500`), bound concurrency tightly (`workers <= 4`), honor `Retry-After` header with jittered exponential backoff (`base * 2^attempt + uniform(0,1)`), and cap max retries (`<= 5`).',
            isSafe: true,
            feedback:
              'Correct resilient engineering pattern: reduces total HTTP calls by ~10x while smoothly desynchronizing retries under burst load.'
          },
          {
            id: 'catc134-act-fixed-sleep',
            label: 'Keep `32` threads and tell every thread to retry after an identical fixed `sleep(5)` without jitter.',
            isSafe: false,
            feedback:
              'Creates thundering-herd oscillations: all 32 workers wake up simultaneously at T+5s and hit `429` together again!'
          },
          {
            id: 'catc134-act-disable-kong',
            label: 'Hack Maglev Kong internal containers to turn off all API rate limits in production.',
            isSafe: false,
            feedback:
              'Unsupportable & hazardous: removes Kong protection for Assurance/UI workflows and breaks TAC/upgrade safety.'
          }
        ],
        preconditions: [
          'Inspect existing bulk Intent API endpoints (`/dna/intent/api/v1/network-device/config?offset=1&limit=500`) to replace N per-device calls.',
          'Validate backoff math against mocked `HTTP 429` + `Retry-After` offline tests.'
        ],
        riskWarning:
          'Never deploy unbounded retries (`while True`) against a shared enterprise controller—always set explicit ceiling attempts and jittered waits.',
        fixCommands:
          '# Check CatC API Gateway backoff logic offline (`Retry-After` + jitter + max attempts):\n' +
          'python labs/catc-inventory-collector/test_inventory_collector.py -v\n' +
          '# Rule: bulk paginated GET (limit<=500) FIRST, bounded workers <=4, honor Retry-After + random jitter',
        rollbackCommands:
          'Pause automated CRON job cleanly (`systemctl stop catc-audit.timer`) if Kong 429 counters remain elevated; verify UI latency stabilizes.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Mock 429 w/ Retry-After=2s -> Client waited >=2.0s with jitter, retried cleanly, completed 8 paginated calls (vs 2,000 individual GETs) with 0 lingering 429s.',
        preventionSummary:
          'Favor bulk paginated APIs over per-device loops, limit client concurrency to `<= 4` workers, and enforce `Retry-After` + jittered exponential backoff tested in CI.'
      }
    }),

    // 135. API response schema changes
    makeScenario({
      id: 'catc-sim-api-schema-null-drift',
      title: 'Collector Crashes Mid-Export on `null` Fields (`AttributeError`) & v1 vs v2 Field Drift',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst Center API Schema Governance',
      stage1: {
        ticketSummary:
          'After onboarding 14 uncollected RMA/staging switches and upgrading Catalyst Center toward `2.3.7.x / 3.x`, the daily Python compliance script crashes completely at device #380 with `AttributeError: \'NoneType\' object has no attribute \'split\'`.',
        reportedTopology:
          '`Python Script` -> `GET /dna/intent/api/v1/network-device` (`4,000` devices incl. `Uncollected` & `v2` site changes).',
        initialConstraints:
          'Must process mixed healthy + incomplete inventory records safely without crashing or misreporting null firmware as compliant.'
      },
      stage2Probes: [
        {
          id: 'catc135-probe-payload',
          label: 'Inspect failing record #380 raw JSON payload and Python dict access (`d["serialNumber"].split`)',
          command:
            'python -c "import json; ..." # Print device #380 fields where serialNumber/softwareVersion is null',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Record #380: { "id": "dev-380", "hostname": null, "serialNumber": null, "softwareVersion": null, "collectionStatus": "Could Not Synchronize" }\n' +
            'Python crash line: serials = d["serialNumber"].split(",")   # Direct bracket + NoneType.split() crash!',
          analysis:
            'High-signal crash trace (+2 min MTTR): Script assumed `serialNumber` and `softwareVersion` are always non-null strings and used unguarded `dict[]` lookups.'
        },
        {
          id: 'catc135-probe-tls',
          label: 'Re-check Python `certifi` / CA bundle version',
          command: 'python -m certifi',
          signal: 'low',
          mttrDeltaMin: 5,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'TLS CA verified cleanly; full JSON array returned HTTP 200.',
          analysis:
            'Low-signal probe (+5 min MTTR): Crash happened inside Python parsing of returned JSON `null` values, not TLS.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc135-hyp-1',
          label: 'Uncollected/partially onboarded devices return JSON `null` (`None`) or missing keys (`serialNumber`, `softwareVersion`, `hostname`), crashing unguarded `.split()` / `dict[key]` parsers cleanly preventable with defensive schema validation.',
          isCorrect: true,
          feedback:
            'Confirmed: uncollected record #380 contains explicit `null` strings, crashing fragile `d["serialNumber"].split(",")` code.'
        },
        {
          id: 'catc135-hyp-2',
          label: 'Python `json.loads()` corrupted string quoting across Catalyst Center REST v1.',
          isCorrect: false,
          feedback:
            'Disproved: valid JSON `null` parses legitimately to Python `None`—the parser code simply lacked `None` guards.'
        },
        {
          id: 'catc135-hyp-3',
          label: 'Switches lose serial numbers in flash memory during PoE spikes.',
          isCorrect: false,
          feedback:
            'Disproved: `collectionStatus = Could Not Synchronize` explains why the controller hasn’t populated `serialNumber` yet.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc135-act-safe',
            label: 'Replace raw bracket access (`d["field"]`) with explicit `.get()` + type normalization (`str(d.get("serialNumber") or "")`), enforce contract validation checking `collectionStatus` + required keys, classify `null` devices into an explicit `Quarantined / Incomplete` report bucket, and pin negative tests covering `null`/v1/v2 shapes.',
            isSafe: true,
            feedback:
              'Correct defensive coding fix: eliminates runtime crashes cleanly while preserving visibility into uncollected hardware.'
          },
          {
            id: 'catc135-act-try-pass',
            label: 'Wrap the entire device loop in `try: ... except Exception: pass` so the script ignores failing devices silently.',
            isSafe: false,
            feedback:
              'Dangerous anti-pattern: hides broken upgrades, silently skips switches, and masks genuine API schema breaking changes across releases!'
          },
          {
            id: 'catc135-act-default-ok',
            label: 'Replace `null` `softwareVersion` with the current Golden version `"17.12.4"` inside Python.',
            isSafe: false,
            feedback:
              'Falsifies audit evidence: turns uncollected/unknown hardware into false compliance!'
          }
        ],
        preconditions: [
          'Review target API version (`v1` vs `v2` site/device contracts per Release Notes) before upgrading Catalyst Center minor trains.',
          'Add synthetic `null` / missing-key payloads into offline regression suites (`unittest`).'
        ],
        riskWarning:
          'Never swallow schema exceptions silently via `except: pass`—either classify incomplete records explicitly or fail loud on contract-breaking schema drift!',
        fixCommands:
          '# Run offline schema & incomplete-payload unit tests:\n' +
          'python labs/catc-logical-physical-reconciler/test_reconciler.py -v\n' +
          '# Defensive rule: raw_sn = dev.get("serialNumber"); if not isinstance(raw_sn, str) or not raw_sn.strip(): flag quarantine!',
        rollbackCommands:
          'Pin NetBox/CMDB consumer back to last validated `v1` schema adapter cleanly if an unannounced release changes nested field names.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Reconciler processed 4,000 devices including 14 null-field uncollected switches -> 0 crashes; 14 devices cleanly flagged in `quarantinedIncomplete`.',
        preventionSummary:
          'Maintain strict null-safe DTO normalizers, pin API version contracts against official release notes ahead of controller upgrades, and keep `null`/missing-key tests in CI.'
      }
    }),

    // 136. Assurance reports green during application outage
    makeScenario({
      id: 'catc-sim-assurance-green-outage',
      title: 'Assurance Shows `10/10` Green Campus Health While ERP Application Fails Completely for 300 Users',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst Center Assurance Boundaries vs Data-Plane Outage',
      stage1: {
        ticketSummary:
          'Plant B (`PL-S02`) production shipping operators cannot open SAP/ERP over HTTPS (`TCP/443`). First-line NOC closes two escalations because Catalyst Center Assurance Dashboard displays `Site Health: 10/10`, `Wired Switches: 10/10`, `APs: 10/10`.',
        reportedTopology:
          '`Plant B Floor PCs` -> `C9300 Access` -> `C9500 Core` -> `WAN Edge Firewall (Third-Party NGFW)` -> `DC ERP VIP (10.250.80.10:443)`.',
        initialConstraints:
          'Isolate true packet drop hop cleanly within 5 minutes without assuming Assurance monitors external firewalls, DNS, or application load balancers.'
      },
      stage2Probes: [
        {
          id: 'catc136-probe-pathtrace',
          label: 'Run Catalyst Center `Path Trace` (w/ ACL trace) + synthetic `curl`/DNS/`nc` test from Plant B toward `erp.corp.example`',
          command:
            'Path Trace: Source 10.240.2.55 -> Dest 10.250.80.10 TCP/443 (with ACL trace)\nshow ip route 10.250.80.10   ! On C9500 Core\nshow access-lists | include 10.250.80.10',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Path Trace result: C9300 Access (Permit) -> C9500 Core (Route via 10.254.2.1 -> WAN Edge NGFW) -> **STOP / Unknown Boundary at Third-Party NGFW**!\n' +
            'NGFW Policy Log inspection: Explicit DENY tcp 10.240.2.0/24 -> 10.250.80.10 eq 443 pushed in last night firewall commit!\n' +
            'Assurance Switch Health stayed 10/10 because L1/L2 links, CPU, memory & internal PoE were fine.',
          analysis:
            'High-signal isolation (+3 min MTTR): Assurance stops at the campus perimeter boundary; a firewall rule drop downstream left all Catalyst switch metrics completely green (`10/10`).'
        },
        {
          id: 'catc136-probe-reboot-wlc',
          label: 'Fail over the primary Catalyst 9800 WLC across DC nodes',
          command: 'redundancy force-switchover',
          signal: 'low',
          mttrDeltaMin: 10,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Wired AND wireless users remain equally unable to reach TCP/443; WLC switchover caused brief client re-associations without fixing ERP.',
          analysis:
            'Unhelpful & disruptive (+10 min MTTR): Failure affects both wired and wireless users downstream of the campus—Assurance green status didn’t cover third-party NGFW.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc136-hyp-1',
          label: 'Catalyst Center Assurance scores reflect managed campus infrastructure (`CPU/CRC/PoE/onboarding`), not third-party NGFW rule drops, DNS outages, or backend server crashes—the downstream NGFW blocked `TCP/443` while campus switches stayed `10/10`.',
          isCorrect: true,
          feedback:
            'Confirmed: `Path Trace` stops at the non-managed NGFW edge, and NGFW logs confirm an explicit TCP/443 policy block while switch health stays 10/10.'
        },
        {
          id: 'catc136-hyp-2',
          label: 'Catalyst Center Assurance PostgreSQL database stopped updating scores globally.',
          isCorrect: false,
          feedback:
            'Disproved: telemetry timestamps are fresh—switching hardware really IS 10/10 healthy while the drop occurs beyond campus boundaries.'
        },
        {
          id: 'catc136-hyp-3',
          label: 'ERP outage is caused by Wi-Fi 6E MCS rate shifting.',
          isCorrect: false,
          feedback:
            'Disproved: wired C9300 desktop terminals fail identically.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc136-act-safe',
            label: 'Present end-to-end Path Trace hop output + synthetic TCP/443 probe failure to Firewall Security team, revert/correct the overnight NGFW security rule (`permit Plant B -> ERP 443`) safely, and validate TCP handshake + app load cleanly.',
            isSafe: true,
            feedback:
              'Correct cross-domain triage: eliminates false NOC reassurance from green `10/10` switch tiles via concrete packet-path evidence.'
          },
          {
            id: 'catc136-act-close-ticket',
            label: 'Close the P1 ticket again telling Plant B "Switch Health is 10/10 so network is fine."',
            isSafe: false,
            feedback:
              'Major operational mistake: ignores L4–L7 and external WAN/NGFW failure domains outside Assurance telemetry.'
          },
          {
            id: 'catc136-act-reload-core',
            label: 'Reboot `C9500-Core` during production shift to clear CEF tables.',
            isSafe: false,
            feedback:
              'Causes site-wide outage when Path Trace already proved C9500 routed cleanly to the NGFW!'
          }
        ],
        preconditions: [
          'Verify firewall change ticket (`CHG-`) and test synthetic TCP/443 from Plant B test port before declaring full ERP resolution.',
          'Document `Path Trace` third-party firewall boundary visibly in NOC runbooks.'
        ],
        riskWarning:
          'Never use Catalyst Center Assurance `10/10` green scores to dismiss an application outage without verifying DNS resolution, NGFW session hits, and end-to-end TCP/UDP reachability!',
        fixCommands:
          '! Step 1 (Run Path Trace via CatC API/UI from Source IP -> ERP VIP TCP 443)\n' +
          '! Step 2 (On Plant Core, confirm local CEF path to NGFW next-hop):\n' +
          'show ip cef 10.250.80.10 detail\n' +
          '! Step 3 (Firewall team restores approved rule & verifies session count)',
        rollbackCommands:
          '! Revert NGFW security policy revision cleanly if newly tightened rule matches production Plant B subnet; no Catalyst switch rollback required.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Path Trace / NGFW Policy Audit -> Rule restored -> Plant B PCs reach 10.250.80.10:443 cleanly (`HTTP 200`).',
        preventionSummary:
          'Train NOC tiers that Assurance `10/10` covers **managed device infrastructure health only**; deploy synthetic application probes (`Webex/ERP/DNS`) on Sensors/ThousandEyes alongside Firewall correlation.'
      }
    }),

    // 137. Client onboarding failure caused by ISE
    makeScenario({
      id: 'catc-sim-onboarding-ise-reject',
      title: 'Assurance Flags `802.1X Onboarding Failure` Across Windows 11 Laptops Due to ISE TEAP/SAN Rejection',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst Center Assurance + Cisco ISE 3.4 pxGrid Correlation',
      stage1: {
        ticketSummary:
          'Catalyst Center Assurance Client 360 turns red for 180 newly imaged Windows 11 laptops in Building 2 (`CZ-S02`) showing `Onboarding Time > 10s / AAA Failure`. Existing older laptops connect normally.',
        reportedTopology:
          '`Windows 11 Laptops` -> `C9300-CZ2` (`IBNS 2.0`) -> `ISE 3.4 PSN (pxGrid Integrated w/ Catalyst Center)`.',
        initialConstraints:
          'Do not switch ports to `authentication open` bypass mode; keep strict 802.1X security intact.'
      },
      stage2Probes: [
        {
          id: 'catc137-probe-client360',
          label: 'Inspect Assurance Client 360 failure timeline + ISE Live Logs `Failure Reason` & switch `show authentication sessions`',
          command:
            'show authentication sessions interface Gi1/0/22 details\n! Plus Catalyst Center Client 360 Onboarding Event + ISE RADIUS Live Logs',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CatC Client 360 Event Viewer: Phase = AAA (RADIUS Reject) | Reason = "ISE pxGrid telemetry: 12514 EAP-TLS SAN/Strong Mapping check failed"\n' +
            'ISE Live Log Detail: SCEP cert issued on Win11 template omitted Microsoft KB5014754 SID URI (`URI:tag:microsoft.com,2022-09-14:sid:...`) -> AuthZ dropped!\n' +
            'Older laptops had pre-2026 GPO machine certs that still matched legacy policy or had valid SID SAN.',
          analysis:
            'High-signal correlation (+2 min MTTR): pxGrid feeds exact ISE `12514` certificate SAN/SID failure straight into Catalyst Center Client 360—pinpointing Intune SCEP/AD CS strong-mapping drift rather than switch RF or DHCP!'
        },
        {
          id: 'catc137-probe-dhcp',
          label: 'Check DHCP server pool leases on Infoblox/Windows DHCP',
          command: 'show ip dhcp snooping binding',
          signal: 'low',
          mttrDeltaMin: 6,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            '0 DHCP packets observed for rejected laptops—switch drops pre-auth before DHCP phase starts.',
          analysis:
            'Low-signal probe (+6 min MTTR): Onboarding halted at Stage 1 (`802.1X AAA`), prior to DHCP!'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc137-hyp-1',
          label: 'New Windows 11 SCEP certificates omitted the `KB5014754` SID SAN URI expected by ISE `3.4` / AD Strong Certificate Mapping—triggering AAA `Access-Reject` visible in Assurance pxGrid correlation.',
          isCorrect: true,
          feedback:
            'Confirmed: Assurance `AAA Failure` + ISE Live Logs cleanly isolate the SCEP template SID-SAN omission.'
        },
        {
          id: 'catc137-hyp-2',
          label: 'Building 2 `C9300` switch links are running `100M Half-Duplex`.',
          isCorrect: false,
          feedback:
            'Disproved: older laptops authenticate and operate smoothly on the same switchports.'
        },
        {
          id: 'catc137-hyp-3',
          label: 'ISE `PAN` database offline caused cached certs to vanish.',
          isCorrect: false,
          feedback:
            'Disproved: PSNs actively evaluate and reject the new Win11 cert specifically while accepting existing older ones.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc137-act-safe',
            label: 'Add `URI:tag:microsoft.com,2022-09-14:sid:{{OnPremisesSecurityIdentifier}}` into the Intune SCEP / AD CS Win11 profile (and verify ISE Binary Comparison / Entra-ID SAN matching as documented), re-push certificates to a pilot device, and confirm green Onboarding in Client 360 (`Access-Accept`) before re-imaging remaining laptops.',
            isSafe: true,
            feedback:
              'Correct root fix: restores strong cryptographic identity compliance cleanly without disabling 802.1X.'
          },
          {
            id: 'catc137-act-open-auth',
            label: 'Configure `authentication open` globally across Building 2 access closets.',
            isSafe: false,
            feedback:
              'Violates constraint: turns off 802.1X perimeter security completely.'
          },
          {
            id: 'catc137-act-disable-ise',
            label: 'Disconnect pxGrid between ISE and Catalyst Center so Assurance stops showing red errors.',
            isSafe: false,
            feedback:
              'Hides visibility without fixing a single broken laptop!'
          }
        ],
        preconditions: [
          'Confirm AD CS / Intune SCEP certificate template change against one pilot Win11 test laptop first.',
          'Preserve `KB5014754` strong certificate mapping audit requirements.'
        ],
        riskWarning:
          'Never lower global AD Domain Controller `StrongCertificateBindingEnforcement` or disable ISE certificate validation globally to work around a missing SCEP SAN URI.',
        fixCommands:
          '! 1. Update Intune SCEP SAN attribute -> URI:tag:microsoft.com,2022-09-14:sid:{{OnPremisesSecurityIdentifier}}\n' +
          '! 2. Test pilot laptop auth on C9300-CZ2 & check CatC Client 360 + switch CLI:\n' +
          'clear authentication session interface Gi1/0/22\n' +
          'show authentication sessions interface Gi1/0/22 details',
        rollbackCommands:
          'Revert Intune SCEP policy revision if syntax typo breaks older OS enrollment while preserving temporary Quarantine/Setup onboarding rule.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'show authentication sessions interface Gi1/0/22 details -> Method: dot1x, Status: Auth, Authz: CORP_LAPTOP_SGT10\n' +
          'CatC Client 360 Onboarding Score flips 1 -> 10 (< 600ms onboarding!).',
        preventionSummary:
          'Test new OS/SCEP MDM templates on an isolated canary 802.1X port verifying `Client 360` + `ISE Live Logs` green before scaling enterprise imaging.'
      }
    }),

    // 138. Client onboarding failure caused by DHCP
    makeScenario({
      id: 'catc-sim-onboarding-dhcp-exhausted',
      title: 'Assurance Onboarding Fails at DHCP Stage After ISE Returns `Access-Accept` Cleanly',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco Catalyst Center Assurance Onboarding Telemetry / IOS-XE DHCP',
      stage1: {
        ticketSummary:
          'During Monday morning shift start at Poland Warehouse (`PL-WHS-01`), handheld RF scanners and laptops show `Yellow/Red Onboarding -> DHCP Timeout` in Catalyst Center Client 360, even though ISE reports `Passed Authentication`.',
        reportedTopology:
          '`RF Scanners (VLAN 120, 10.240.20.0/24)` -> `C9800 / C9300 SVI 120` -> `DHCP Server 10.255.20.10`.',
        initialConstraints:
          'Keep security ACLs / `ip dhcp snooping` active cleanly; avoid widening subnet supernets haphazardly without IPAM alignment.'
      },
      stage2Probes: [
        {
          id: 'catc138-probe-client360-dhcp',
          label: 'Inspect Assurance Onboarding Phase breakdown + `show ip dhcp snooping statistics` & DHCP pool free-lease count',
          command:
            'show running-config interface Vlan120\nshow ip dhcp snooping statistics\n! Plus CatC Client 360 Onboarding Histogram & DHCP Server Scope Utilization',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CatC Client 360: Step 1 AAA = GREEN (<180ms), Step 2 DHCP Discover sent (6x) / No DHCP Offer returned -> FAILED!\n' +
            'Switch SVI Vlan120 -> ip helper-address 10.255.20.10 (present)\n' +
            'DHCP Scope VLAN 120 -> 252 / 252 leases IN USE (100% Exhausted! Lease duration = 8 DAYS + aggressive Randomized LAA MAC guest printers!) OR missing trust on new uplink.',
          analysis:
            'High-signal pinpointing (+2 min MTTR): Onboarding timeline proves ISE AAA completed cleanly; DHCP Server scope hit `100%` utilization due to 8-day leases retaining stale ephemeral MACs!'
        },
        {
          id: 'catc138-probe-ise-cert',
          label: 'Re-issue ISE `EAP Authentication` SSL certificate',
          command: 'show application status ise',
          signal: 'low',
          mttrDeltaMin: 9,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'ISE EAP-TLS already succeeded cleanly for every single client.',
          analysis:
            'Unhelpful & dangerous probe (+9 min MTTR): Touching working ISE EAP certs risks breaking unaffected working campuses while ignoring 100% DHCP scope exhaustion.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc138-hyp-1',
          label: 'Auth passes in ISE cleanly, yet `VLAN 120` DHCP scope reached 100% exhaustion (`8-day` leases holding stale MACs / no free IPs), triggering `DHCP Offer Missing` timeouts in Assurance.',
          isCorrect: true,
          feedback:
            'Confirmed: Assurance isolates AAA=Pass vs DHCP=Timeout, and DHCP pool metrics confirm 252/252 leases exhausted.'
        },
        {
          id: 'catc138-hyp-2',
          label: 'Catalyst Center Assurance DHCP probe daemon failed internally.',
          isCorrect: false,
          feedback:
            'Disproved: physical endpoints cannot obtain an IP address on the wire.'
        },
        {
          id: 'catc138-hyp-3',
          label: 'Spanning Tree blocked all access ports across `PL-WHS-01`.',
          isCorrect: false,
          feedback:
            'Disproved: 802.1X EAPoL and `Access-Accept` completed normally over the ports.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc138-act-safe',
            label: 'Safely purge verified expired/stale offline leases from the DHCP server, shorten `VLAN 120` wireless/scanner lease time (e.g. `8 hours` -> `4 hours`), enable DHCP Pool Utilization alerting (`>=80%`), and document a coordinated IPAM/SVI expansion (`NetBox + CatC IP Pools`) if headcount outgrew `/24`.',
            isSafe: true,
            feedback:
              'Correct operational fix: restores free IP leases immediately while eliminating 8-day lease starvation without breaking snooping or IPAM.'
          },
          {
            id: 'catc138-act-no-snoop',
            label: 'Disable `ip dhcp snooping` and DAI globally across Warehouse switches.',
            isSafe: false,
            feedback:
              'Does NOT create new IP addresses in an exhausted server scope and strips critical rogue-DHCP protection!'
          },
          {
            id: 'catc138-act-static-ips',
            label: 'Configure random hardcoded static IPs manually onto 200 mobile warehouse scanners.',
            isSafe: false,
            feedback:
              'Guarantees IP conflicts when stale DHCP leases overlap and creates an unmanageable support nightmare.'
          }
        ],
        preconditions: [
          'Verify active ARP/binding table on distribution core (`show ip arp vlan 120`) before reclaiming stale DHCP leases.',
          'Check `NetBox` IPAM before assigning any secondary subnet or supernet expansion.'
        ],
        riskWarning:
          'Never shrink or clear active currently leased ranges blindly without checking live ARP bindings, or active scanners could clash on duplicate IPs.',
        fixCommands:
          '! Step 1 (Confirm helper & snooping stats clean on C9500/C9300):\n' +
          'show ip dhcp snooping statistics | include Forwarded|Dropped\n' +
          'show ip interface Vlan120 | include Helper\n' +
          '! Step 2 (DHCP Server): Reclaim stale expired reservations + reduce Lease TTL 8d -> 4h\n' +
          '! Step 3 (Verify Client 360 Onboarding flips GREEN with sub-second DHCP ACK!)',
        rollbackCommands:
          'Restore prior DHCP scope lease configuration from DHCP backup if unexpected renewal storm exceeds helper CPU.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'DHCP Scope VLAN 120 utilization drops 100% -> 48% | New scanner onboarding DHCP Offer+ACK completes in < 120 ms; Client 360 Onboarding GREEN.',
        preventionSummary:
          'Configure `80%`/`90%` DHCP scope utilization alerts alongside CatC Client 360 onboarding dashboards, and match lease TTLs (`2–8 hours`) to mobile/BYOD SSID churn.'
      }
    }),

    // 139. Wireless client roaming issue
    makeScenario({
      id: 'catc-sim-wireless-roam-drop',
      title: 'AGV Forklift Telemetry Drops on Warehouse Aisle Roam: Sticky Client & Co-Channel RF Isolated via iCAP',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst Center Wireless Assurance / Intelligent Capture (iCAP)',
      stage1: {
        ticketSummary:
          'Mobile AGV pallet robots in `CZ-WHS-02` drop SAP telnet/MQTT sessions for `8–12 seconds` whenever moving between Aisle 3 and Aisle 6. IT suspects "faulty AP hardware" and wants to replace 4 APs.',
        reportedTopology:
          '`AGV Scanner (802.11ac/ax)` -> `Cisco C9130AX APs` -> `Catalyst 9800-40 WLC` -> `Catalyst Center Wireless Assurance (iCAP Enabled)`.',
        initialConstraints:
          'Isolate root wireless roam cause remotely via Assurance telemetry/iCAP before dispatching physical ladder lifts into active warehouse aisles.'
      },
      stage2Probes: [
        {
          id: 'catc139-probe-icap-timeline',
          label: 'Inspect Assurance Client 360 Event Viewer, RSSI/SNR timeline, and trigger Anomaly/Scheduled `iCAP` PCAP on Aisle APs',
          command:
            'show wireless client mac-address 0011.aabb.3344 mobility history\nshow ap name CZ-WHS-AP06 auto-rf dot11 5ghz | include Channel|TxPower|Neighbor\n! Plus CatC Client 360 Event Viewer + iCAP Roaming Capture',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'CatC Client 360 Roam Timeline: AGV clung to AP03 until RSSI hit `-84 dBm` (18% retry rate) -> AP06 uses same Channel 36 as AP04 (`CCI 48%`) AND WLAN lacked `802.11r` Fast Transition -> full slow EAP-TLS re-auth took 6.4 seconds during roam!',
          analysis:
            'High-signal remote capture (+3 min MTTR): Hardware APs aren’t broken—sticky client `-84 dBm` threshold, 5 GHz Channel 36 overlap, and disabled/misaligned `802.11r` caused multi-second roam blackouts!'
        },
        {
          id: 'catc139-probe-replace-switch',
          label: 'Swap PoE switch uplink SFP+ transceiver in IDF-2',
          command: 'show interfaces Te1/1/1 transceiver detail',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Switch port Rx `-2.4 dBm`, 0 CRC errors, steady 10G link.',
          analysis:
            'Unhelpful probe (+8 min MTTR): Wired AP PoE uplinks have pristine DOM optics; drop happens over-the-air between AP03 and AP06.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc139-hyp-1',
          label: 'Sticky-client retention down to `-84 dBm`, co-channel interference on Channel 36, and lack of fast `802.11r`/`OKC` roaming forced multi-second full 802.1X handshakes between Aisle 3 and Aisle 6.',
          isCorrect: true,
          feedback:
            'Confirmed by Client 360 Roam Timeline & iCAP frames showing slow full EAP delays and `-84 dBm` sticky behavior before shifting APs.'
        },
        {
          id: 'catc139-hyp-2',
          label: 'Catalyst 9130AX AP flash memory died on all 4 aisle units.',
          isCorrect: false,
          feedback:
            'Disproved: stationary clients beneath each AP exhibit clean throughput; drops occur strictly at inter-AP transitions.'
        },
        {
          id: 'catc139-hyp-3',
          label: 'ISE deleted client MAC cache every 10 seconds.',
          isCorrect: false,
          feedback:
            'Disproved: AGVs fail wireless key/EAP transition latency because Fast Transition (`802.11r`) wasn’t active on that SSID.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc139-act-safe',
            label: 'Disable legacy low data rates (`<=12 Mbps` disabled, `24 Mbps` mandatory on 5 GHz) + cap max AP Tx power within RF Profile so sticky AGVs transition early cleanly, verify DCA channel separation across Aisle 3/6, test `802.11r` FT compatibility on a pilot AGV unit first before enabling site-wide, and stop iCAP live capture post-verification.',
            isSafe: true,
            feedback:
              'Correct remote RF engineering fix: solves sticky-client threshold, co-channel overlap, and roam auth latency cleanly without hardware replacements (and safely pilots `802.11r` against industrial scanners!).'
          },
          {
            id: 'catc139-act-max-power',
            label: 'Force ALL warehouse APs to maximum `Power Level 1` (`23+ dBm`) and enable 160 MHz wide channels.',
            isSafe: false,
            feedback:
              'Worsens sticky clients and explodes co-channel interference: AGVs hear loud distant APs even longer while lacking return transmit power!'
          },
          {
            id: 'catc139-act-leave-icap',
            label: 'Enable continuous Scheduled Data Packet Capture across all 40 APs forever.',
            isSafe: false,
            feedback:
              'Severe performance penalty: continuous iCAP Data Capture steals AP CPU and CAPWAP bandwidth permanently.'
          }
        ],
        preconditions: [
          'Verify AGV wireless adapter firmware supports `802.11r` FT on a single pilot AP/WLAN before modifying main production warehouse WLAN (legacy barcode scanners sometimes reject `802.11r`!).',
          'Schedule RF Profile / WLAN change during shift gap.'
        ],
        riskWarning:
          'Enabling `802.11r` blindly on an existing industrial SSID without validating old barcode scanners/IoT drivers can lock legacy devices offline until `Adaptive 802.11r` or dedicated SSID isolation is configured!',
        fixCommands:
          '! 1. Apply Warehouse 5GHz RF Profile (Data rates 24 Mbps mandatory, bounded TPC power min/max, 20MHz width)\n' +
          '! 2. Test pilot AGV roam after enabling FT/802.11k/v on pilot WLAN\n' +
          '! 3. Verify sub-100ms FT roam in WLC & Assurance Client 360 + Disable Scheduled iCAP Capture!',
        rollbackCommands:
          'Revert WLAN security profile (`no ft` / previous RF profile binding) via Catalyst Center Wireless Profile if any legacy scanner drops.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'Client 360 Event Viewer -> Roam Aisle 3 -> Aisle 6 executed at `-67 dBm` via `802.11r FT` in `65 ms` (0 MQTT packet losses!).\n' +
          'iCAP Scheduled Capture stopped cleanly (`0` excess AP load).',
        preventionSummary:
          'Pair RF Profiles (bounded power + higher minimum mandatory rates + `20 MHz` width in high-density aisles) with pilot-tested `802.11r/k/v` and short timed `iCAP` validation.'
      }
    }),

    // 140. Missing telemetry
    makeScenario({
      id: 'catc-sim-missing-telemetry',
      title: 'Switch `Managed` in Inventory Yet Shows Zero Telemetry / Blank Device 360 Charts in Assurance',
      severity: 'P2 - High',
      vendorDomain: 'Cisco Catalyst Center Assurance / Model-Driven Telemetry & NetFlow',
      stage1: {
        ticketSummary:
          'Newly onboarded plant switches in Romania (`RO-S01`, 18 Catalyst 9300s) show `Reachable` and `collectionStatus = Managed`, yet every Assurance tile for `RO-S01` displays `"No Data / Telemetry Not Streaming"`.',
        reportedTopology:
          '`RO-S01 Switches` -> `IPsec/MPLS Firewalled WAN` -> `Catalyst Center Assurance Collector (Enterprise VIP 10.255.10.50)`.',
        initialConstraints:
          'Maintain strict firewall least privilege; inspect telemetry transport state before blindly re-provisioning entire closets.'
      },
      stage2Probes: [
        {
          id: 'catc140-probe-mdt',
          label: 'Check switch `show telemetry ietf subscription all`, `show telemetry internal connection`, Source Interface, and WAN Firewall logs',
          command:
            'show telemetry ietf subscription all\nshow telemetry internal connection\nshow running-config | include source-interface|logging host',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'RO-S01-ACC01# show telemetry ietf subscription all\n' +
            'ID 101  State: Valid  Receiver: 10.255.10.50:25103 (grpc-tls)  Source-Intf: Loopback0\n' +
            'RO-S01-ACC01# show telemetry internal connection\n' +
            'Index 1  10.255.10.50  25103  State: Connecting (REPEATED SYN TIMEOUT!)\n' +
            'WAN Firewall Audit: Permitted outbound CatC->Switch `22/161/830` ONLY, yet DROPPED switch-initiated telemetry `25103`, `UDP/514` Syslog & `UDP/162` traps!',
          analysis:
            'High-signal pinpointing (+3 min MTTR): Discovery & SSH work outbound from CatC (`22/161/830`), so Inventory reads `Managed`, yet inbound telemetry initiated FROM the switches (`gRPC/TLS 25103`, Syslog `514`, SNMP `162`, NetFlow) is silently dropped by the Romania perimeter firewall!'
        },
        {
          id: 'catc140-probe-resync',
          label: 'Click `Inventory -> Sync` 5 times across all 18 switches',
          command: 'POST /dna/intent/api/v1/network-device/sync',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence:
            '# (Simulated evidence)\n' +
            'Sync succeeds again cleanly; Assurance Device 360 stays blank.',
          analysis:
            'Low-signal probe (+7 min MTTR): Inventory collection already works (`Managed`); Assurance uses reverse-direction streaming pushed FROM switches TO the collector VIP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'catc140-hyp-1',
          label: 'While Controller-to-Switch control (`SSH/SNMP/NETCONF`) passes the firewall, Switch-to-Controller Assurance telemetry flows (`TCP/25103` MDT, Syslog, SNMP Traps, NetFlow) are blocked at the Romania WAN firewall (and/or trustpool TLS mismatch).',
          isCorrect: true,
          feedback:
            'Confirmed: `show telemetry internal connection` stuck in `Connecting` on `10.255.10.50:25103` proves outbound switch-initiated telemetry cannot traverse the WAN firewall.'
        },
        {
          id: 'catc140-hyp-2',
          label: 'Catalyst 9300 on IOS-XE `17.12` stopped supporting streaming telemetry completely.',
          isCorrect: false,
          feedback:
            'Disproved: telemetry subscription is natively provisioned (`State: Valid`) and attempting gRPC-TLS connection.'
        },
        {
          id: 'catc140-hyp-3',
          label: 'Switch `Loopback0` wasn’t advertised into OSPF.',
          isCorrect: false,
          feedback:
            'Disproved: Catalyst Center already polls `Loopback0` cleanly over SSH/SNMP (`Managed`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'catc140-act-safe',
            label: 'Update the Romania perimeter firewall policy cleanly to permit ONLY documented Switch-to-CatC Enterprise VIP telemetry flows (`gRPC TCP/25103`, Syslog `514`, SNMP Traps `162`, NetFlow/sFlow per Compatibility Matrix) from `10.245.1.0/24` Loopbacks to `10.255.10.50`, confirm `telemetry internal connection` flips `Active`, and validate Assurance population.',
            isSafe: true,
            feedback:
              'Correct surgical security/operations fix: restores Assurance streaming cleanly without opening unrestricted bidirectional firewall holes.'
          },
          {
            id: 'catc140-act-permit-any',
            label: 'Open `permit ip any any` between Romania site VLANs and Catalyst Center Management subnets.',
            isSafe: false,
            feedback:
              'Violates least privilege constraint: exposes controller management ports to unauthenticated user VLANs.'
          },
          {
            id: 'catc140-act-no-telemetry',
            label: 'Remove `Network Settings -> Telemetry` from `RO-S01` cleanly so Assurance errors disappear.',
            isSafe: false,
            feedback:
              'Blinds monitoring permanently for the entire plant!'
          }
        ],
        preconditions: [
          'Verify exact port matrix from official Cisco Catalyst Center Administrator / Installation Guide for `2.3.7.x / 3.x`.',
          'Confirm switch CA Trustpoint / Trustpool matches Catalyst Center Enterprise VIP TLS certificate.'
        ],
        riskWarning:
          'Bidirectional discovery (`Controller -> Switch`) and Assurance streaming (`Switch -> Controller VIP`) use different directions and ports—firewalls permitting only one direction produce chronic blank Assurance screens!',
        fixCommands:
          '! After firewall permits Switch Loopbacks -> 10.255.10.50 (25103, 514, 162, NetFlow):\n' +
          'show telemetry internal connection\n' +
          'show telemetry ietf subscription all | include State|Receiver',
        rollbackCommands:
          '! Disable telemetry push temporarily on pilot switch via Provision > Telemetry if collector bandwidth anomalies occur; restore prior firewall rule revision cleanly.',
        verificationOutput:
          '# (Simulated evidence)\n' +
          'RO-S01-ACC01# show telemetry internal connection -> 10.255.10.50 : 25103  State: Active (Connected)\n' +
          'CatC Assurance Device 360 -> CPU, Memory, Interface utilization & Health Scores populate within 10 minutes.',
        preventionSummary:
          'Include explicit bidirectional Switch <-> Enterprise VIP telemetry firewall validation tests in every new country site commissioning checklist.'
      }
    })
  ];

  scenarios.push(...batch5c2Part1);
})();
