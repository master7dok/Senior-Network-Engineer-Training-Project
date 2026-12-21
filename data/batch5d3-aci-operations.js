/**
 * Batch 5D.3 Cisco ACI Expert Masterclass — Module J: Troubleshooting, Automation & Lifecycle (13 Topics)
 * - Category: aci-expert-masterclass (Cisco ACI Expert Masterclass, icon '🕸️')
 * - Subcategory: aci-ops-automation-lifecycle (J. Troubleshooting, Automation and Lifecycle)
 * - Topic IDs: aci5d3-ops-*
 *
 * Reference Environment: EuroForge Precision Manufacturing GmbH (ACI_REFERENCE_ENVIRONMENT.md)
 * - DC-ALPHA (Pod 1): APIC-ALPHA-01/02/03 (OOB 10.250.0.11/.12/.13/24), ALPHA-SPINE-101/102 (N9K-C9508/9332C),
 *   ALPHA-LEAF-101..104 (Node 111..114, N9K-C93180YC-FX3), Border Leaves ALPHA-BL-105/106 (Node 115/116)
 * - External Peers: WAN-RTR-01/02 (AS 65500 <-> ACI AS 65100), FW-ALPHA-HA (10.10.250.10), VCENTER-ALPHA-01 (10.250.10.20)
 * - TEP Pool: 10.0.0.0/16, Infra VLAN: 3967, GIPo: 225.0.0.0/15
 * - DC-BETA (Pod 2 / Site 2): 10.1.0.0/16; DR-GAMMA (Site 3): 10.2.0.0/16; NDO-CLUSTER-01: 10.250.0.50
 * - Tenants: TEN-PRODUCTION (VRF-PROD, BD-WEB-101..BD-ERP-104, EPG-WEB/APP/DB/ERP-MFG, L3OUT-WAN-BGP),
 *   TEN-DEVELOPMENT (VRF-DEV), TEN-SHARED (VRF-SHARED)
 *
 * Governance notes:
 * - All CLI, moquery, acidiag, Python/Ansible/Terraform, and REST API excerpts are Simulated evidence (Device tested: 0).
 * - Zero real employer data, zero real credentials, 100% offline file:// compatible.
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
    id: 'aci-expert-masterclass',
    name: 'Cisco ACI Expert Masterclass',
    icon: '🕸️',
    summary: 'Production-grade Cisco Application Centric Infrastructure (ACI) architecture, APIC 6.0(x) object model, leaf-spine iVXLAN forwarding, COOP/IS-IS/MP-BGP control plane, tenant microsegmentation, L3Out routing, VMM integration, Multi-Pod/Multi-Site NDO, and Catalyst-to-ACI migration engineering.'
  };

  const SUB_OPS = {
    id: 'aci-ops-automation-lifecycle',
    name: 'J. Troubleshooting, Automation and Lifecycle',
    summary: 'Operational fault interpretation, health/audit forensics, physical transceiver and TCAM triage, multi-layer packet-walk incident response, discovery and APIC cluster recovery, drift/snapshot hygiene, REST API and Python/Ansible/Terraform IaC boundaries, upgrade planning, GIR maintenance groups, CAB/techsupport escalation, and cross-role CLI mapping.'
  };

  const PLAT_APIC = 'Cisco APIC 6.0(x) Controller CLI — Simulated evidence';
  const PLAT_LEAF = 'Cisco Nexus 9000 ACI Mode Leaf (APIC 6.0(x)) — Simulated evidence';
  const PLAT_SPINE = 'Cisco Nexus 9000 ACI Mode Spine (APIC 6.0(x)) — Simulated evidence';
  const PLAT_WAN = 'Cisco IOS-XE 17.x / NX-OS 10.x External WAN Router & ACI Border Leaf (APIC 6.0(x)) — Simulated evidence';
  const PLAT_AUTO = 'Automation Workstation (Python 3.11+ / Ansible / Terraform, APIC 6.0(x)) — Simulated evidence';

  const REFS = {
    aciTroubleshoot60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/troubleshooting/cisco-aci-troubleshooting-guide-60x.html',
    apicSysMgmt60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/system-management/cisco-apic-system-management-configuration-guide-60x.html',
    apicBasicConfig60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/basic-configuration/cisco-apic-basic-configuration-guide-60x.html',
    apicFundamentals60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/fundamentals/cisco-apic-fundamentals-configuration-guide-60x.html',
    apicGettingStarted60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/getting-started/cisco-apic-getting-started-guide-60x.html',
    apicUpgradeGuide: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/aci-upgrade-downgrade-guide/cisco-aci-upgrade-downgrade-support-matrix.html',
    apicFirmwareMgmt60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/firmware-management/cisco-apic-firmware-management-guide-60x.html',
    apicRestGuide: 'https://developer.cisco.com/docs/aci/b_Application_Policy_Infrastructure_Controller_REST_API_Configuration_Procedures/',
    apicFaultsRef: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/faults-and-error-messages/cisco-aci-faults-and-system-messages-guide-60x.html',
    ansibleCiscoAci: 'https://docs.ansible.com/ansible/latest/collections/cisco/aci/index.html',
    terraformAci: 'https://registry.terraform.io/providers/CiscoDevNet/aci/latest/docs'
  };

  // =========================================================================
  // 1. aci5d3-ops-fault-lifecycle-interpretation
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'aci5d3-ops-fault-lifecycle-interpretation',
    title: 'Interpreting APIC Faults (faultInst, faultDelegate, Severity, Lifecycle & Fault Codes vs Cosmetic Alarms)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Separate actionable data-plane or control-plane failures from propagated summary delegates and benign maintenance alarms in EuroForge DC-ALPHA by decoding faultInst, faultDelegate, lifecycle states, and fault code semantics.',
    tags: ['faultInst', 'faultDelegate', 'Fault Lifecycle', 'Severity', 'Triage', 'F0467'],
    overview: 'On-call engineers frequently waste critical incident minutes chasing propagated summary objects or unconfigured-port alarms instead of isolating the root Managed Object (MO). In Cisco ACI, an active fault originates as a **`faultInst`** child attached directly to the failing MO (such as a specific leaf interface, `fvRsPathAtt`, or `bgpPeerEntry`), while parent containers (`fvAEPg`, `fvTenant`, `fabricPod`) surface **`faultDelegate`** roll-ups pointing back to that root object. Mastering **`lc`** lifecycle transitions (`soaking`, `raised`, `clearing`, `retaining`), severity weighting (`critical` down to `warning`), and fault-code triage separates real `TEN-PRODUCTION` outages from cosmetic noise.',
    keyConcepts: [
      { term: 'faultInst (Root Object) vs faultDelegate (Propagated Roll-Up)', detail: '`faultInst` lives directly on the broken resource (e.g., `topology/pod-1/node-111/sys/phys-[eth1/10]/fault-F0532`), whereas `faultDelegate` appears on ancestor containers (`uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-DB/fd-...`) so Tenant operators notice an issue without browsing physical hardware trees. Always follow `affected` DN to the underlying `faultInst` before acting.' },
      { term: 'Lifecycle State Machine (soaking -> raised -> clearing -> retaining)', detail: 'A fault enters `soaking` to debounce transient glitches; if the condition outlasts the soaking timer, `lc` transitions to `raised` and reduces `healthInst`. Once fixed, `lc` moves to `clearing` and remains visible in `retaining` (`severity="cleared"`) for the retention period so operators can confirm recent recovery before garbage collection.' },
      { term: 'High-Impact Fault Codes vs Cosmetic Alarms', detail: 'Actionable codes such as `F0467` (EPG VLAN/domain deployment failure), `F1543` (BGP peer down on `ALPHA-BL-105`), or `F0479` (policy CAM/hardware table capacity warning) demand immediate investigation. By contrast, `F0532` (`link-down`) on an unused, un-shutdown server port or `F1518` NTP peer unreachable during a scheduled NTP server reboot can be benign if verified against design intent.' },
      { term: 'Acknowledgment (`ack="yes"`) vs Root Remediation', detail: 'Setting `ack="yes"` suppresses an alarm from unacknowledged dashboard filters for shift handoff, yet it **never** resolves the underlying fault condition or restores TCAM programming. Never acknowledge `F0467` or `F1543` during an active outage without documenting a verified ticket and remediation owner.' }
    ],
    architectureDetails: [
      {
        term: 'Fault Propagation Hierarchy: Physical Leaf Port to Tenant Delegate',
        title: 'Fault Propagation Hierarchy: Physical Leaf Port to Tenant Delegate',
        detail: 'How a single root `faultInst` on `ALPHA-LEAF-101` (`Node 111`) surfaces across the MIT:\n```\n[Node 111 eth1/10 Down] --> faultInst (code=F0532, lc=raised, sev=major)\n                                |\n        +-----------------------+-----------------------+\n        | (Physical Roll-Up)                            | (Logical EPG Roll-Up)\n        v                                               v\n  [fabricNode 111]                                [EPG-DB (TEN-PRODUCTION)]\n   faultDelegate -> affected: eth1/10              faultDelegate -> affected: eth1/10\n   healthInst drops                                healthInst drops\n```'
      },
      {
        term: 'Triage Rule: Filter Out `retaining` & `cleared` Before Incident Scoping',
        title: 'Triage Rule: Filter Out `retaining` & `cleared` Before Incident Scoping',
        detail: 'During an active P1 incident, operators querying `moquery -c faultInst` without filters often misread recently cleared `retaining` faults as ongoing failures. Filtering explicitly on `fault.Inst.lc=="raised"` and grouping by `code` and `rule` prevents chasing ghosts from an hour earlier.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always inspect `code`, `lc`, `severity`, `created`, `lastTransition`, and `affected` DN on `APIC-ALPHA-01` before silencing or clearing alarms. Operational Risk: Treating unused-port `F0532` alarms by blindly deleting static path bindings (`fvRsPathAtt`) or shutting down ports without verifying `IPG-VPC-SRV-LACP` cabling can sever standby vPC members or pre-staged `Node 111/112` server uplinks.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If troubleshooting a cosmetic alarm led to an accidental `adminSt="down"` port shutdown or modified fault severity policy (`faultSevAssignP`), revert the specific `fabricRsOosPath` or `faultSevAssignP` MO back to its pre-change state via APIC GUI/REST and confirm `faultInst` transitions to `retaining` without dropping production `EPG-DB` links.'
      }
    ],
    cliConfigs: [
      {
        title: 'APIC Controller: Separate Active Raised faultInst from Retentions & Follow faultDelegate to Root Cause',
        label: 'APIC Controller: Separate Active Raised faultInst from Retentions & Follow faultDelegate to Root Cause',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on APIC-ALPHA-01 (10.250.0.11) — Read-only fault isolation
moquery -c faultInst -f 'fault.Inst.lc=="raised"'
moquery -c faultInst -f 'fault.Inst.code=="F0467"'
moquery -c faultDelegate -f 'fault.Delegate.dn*"TEN-PRODUCTION" and fault.Delegate.severity!="cleared"'`
      },
      {
        title: 'Leaf Switch: Correlate APIC Fault F0532 / F1543 Against Live Leaf Hardware Port & BGP State',
        label: 'Leaf Switch: Correlate APIC Fault F0532 / F1543 Against Live Leaf Hardware Port & BGP State',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on ALPHA-LEAF-101 (Node 111) or ALPHA-BL-105 (Node 115) — Read-only verification
show interface eth1/10 brief
show port-channel summary
show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On `APIC-ALPHA-01`, `fault.Inst.lc=="raised"` excludes cleared `retaining` noise and reveals active root MOs, while `faultDelegate` displays the `affected` DN pointing back to `Node 111` or `Node 115`; on the leaf switch, `show interface` and `show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD` verify physical/control-plane correlation.',
    comparisonTable: {
      title: 'ACI Fault Objects & Operational Triage Classification',
      headers: ['Object / Lifecycle', 'Location in MIT', 'Impacts Health Score?', 'Operator Action'],
      rows: [
        ['`faultInst` (`lc="soaking"`)', 'Root failing MO', 'No (waiting out timer)', 'Monitor for transient flap; escalate if it transitions to `raised`'],
        ['`faultInst` (`lc="raised"`)', 'Root failing MO', 'Yes (weighted by `severity`)', 'Primary triage target; inspect `code`, `descr`, and `affected`'],
        ['`faultDelegate`', 'Parent/Tenant/EPG MO', 'Reflects child penalty', 'Read `affected` DN to jump straight to the underlying `faultInst`'],
        ['`faultInst` (`lc="retaining"`)', 'Root MO (post-fix)', 'No (`severity="cleared"`)', 'Confirm recent fix; do not mistake for active outage']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Operators see 18 minor/major alerts inside TEN-PRODUCTION GUI Faults tab, causing confusion over whether 18 separate systems failed',
        causes: [
          'A single physical uplink failure on `Node 111 Eth1/10` generated one root `faultInst` (`F0532`) plus multiple `faultDelegate` roll-up entries across `EPG-DB`, `EPG-ERP-MFG`, `AP-ERP-3TIER`, and `TEN-PRODUCTION`.',
          'Filtering without distinguishing `faultInst` vs `faultDelegate` counted propagated summaries as independent failures.'
        ],
        resolution: [
          'Run `moquery -c faultInst -f \'fault.Inst.lc=="raised"\'` on `APIC-ALPHA-01` to count true unique root faults.',
          'Resolve the single physical `Node 111 Eth1/10` transceiver/cabling issue and observe all dependent `faultDelegate` objects clear automatically.'
        ]
      },
      {
        symptom: 'An operations team flags critical fault code F0467 on EPG-APP, but a sibling engineer marks `ack="yes"` assuming the VM port-group fixed itself',
        causes: [
          'Acknowledging `F0467` merely hid the alarm from default unacknowledged views while `VMM-DOM-VMWARE` still lacked dynamic VLAN overlap in `VP-VMM-DYN`.',
          'New ESXi VMs placed into `EPG-APP` remain blackholed because `policyelem` never programmed the encapsulation on `Node 111/112`.'
        ],
        resolution: [
          'Query `moquery -c faultInst -f \'fault.Inst.code=="F0467"\'` without excluding `ack=="yes"` records to expose acknowledged-but-unresolved faults.',
          'Correct the `VMM-DOM-VMWARE` / `VP-VMM-DYN` VLAN pool association and verify `F0467` clears to `lc="retaining"` and `show vlan extended` programs on `Node 111/112`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Isolating Root faultInst Alarms from Propagated faultDelegate Roll-Ups in DC-ALPHA',
      objectives: [
        'Distinguish `lc="raised"` root `faultInst` entries from `lc="retaining"` and `faultDelegate` summaries.',
        'Correlate a logical `F0467` or `F0532` fault back to its leaf interface or domain policy.'
      ],
      steps: [
        'Query `moquery -c faultInst -f \'fault.Inst.lc=="raised"\'` on `APIC-ALPHA-01` and list each unique `code` and `dn`.',
        'Query `moquery -c faultDelegate -f \'fault.Delegate.dn*"TEN-PRODUCTION"\'` and map each delegate `affected` pointer back to its root `faultInst`.',
        'Verify physical or policy state directly on `Node 111` via `show interface` or `show vlan extended` to confirm correlation.'
      ]
    },
    interviewQA: [
      {
        q: 'What is the operational difference between `faultInst` and `faultDelegate` when triaging an outage in `TEN-PRODUCTION`?',
        a: 'B1-B2: `faultInst` is the actual fault on the object that failed, while `faultDelegate` is a summary pointer pushed up to parent objects like Tenants or EPGs so admins see the impact. Senior Detail: In EuroForge `DC-ALPHA`, if `Node 111 Eth1/10` drops, the `faultInst` (`F0532`) sits on `topology/pod-1/node-111/sys/phys-[eth1/10]`. Because `EPG-DB` has a static path binding to that port, APIC also creates a `faultDelegate` under `uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-DB` whose `affected` attribute points back to `Eth1/10`. Triaging `faultDelegate` directly wastes time if you treat ten delegates as ten outages. Follow-up: Does clearing the root `faultInst` automatically remove the `faultDelegate`? Yes, once the underlying condition resolves and passes `clearing`, delegates clear automatically.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why should an engineer filter on `lc=="raised"` instead of only `severity!="cleared"` during a live incident?',
        a: 'B1-B2: `lc=="raised"` shows only currently active faults, filtering out faults that are still soaking or recently cleared. Senior Detail: While `severity!="cleared"` catches active faults, filtering explicitly on `lc=="raised"` gives an exact snapshot of conditions actively impacting `healthInst` right now, whereas `soaking` faults are still waiting out debounce timers and `retaining` entries represent resolved history waiting to expire. Follow-up: What happens if a fault flaps faster than the soaking timer? It repeatedly enters and exits `soaking` without raising a persistent `faultInst`, which is why checking `eventRecord` and `faultRecord` is essential for intermittent flaps.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Give two examples of ACI alarms that look urgent in dashboards but may be cosmetic/expected, versus two fault codes that represent immediate data-plane risk.',
        a: 'B1-B2: Link-down alerts on unused, un-shutdown ports or planned NTP peer warnings during maintenance can be cosmetic, whereas `F0467` deployment failures and `F1543` L3Out BGP peer drops directly break traffic. Senior Detail: Unused switch ports left `admin up` in a rack pre-cabling template raise `F0532` (`port-down`) without hurting traffic if they carry no active servers (though best practice is `admin down` or `Out-Of-Service` until handoff). Conversely, `F0467` (`invalid-vlan` / `missing-domain` on `EPG-DB`) blocks hardware encapsulation programming on `Node 111/112`, and `F1543` on `ALPHA-BL-105` indicates `WAN-RTR-01` BGP loss, directly threatening external reachability. Follow-up: How do you cleanly silence unused pre-cabled ports without deleting `IPG` templates? Put the unused port in `Out-Of-Service` (`fabricRsOosPath`) or `admin down` until cutover.',
        difficulty: 'Senior'
      },
      {
        q: 'During shift handoff, a colleague says "all TEN-PRODUCTION faults are acknowledged, so we are clean." Why is that statement dangerous?',
        a: 'B1-B2: Acknowledging a fault only hides it from unacknowledged views; it does not fix the underlying problem or restore broken forwarding. Senior Detail: Setting `ack="yes"` is strictly an administrative bookkeeping flag—it does not reset `healthInst` to `100` or clear `F0467`/`F1543` conditions in `policyelem`. An acknowledged `F0479` (policy TCAM near exhaustion) or `F0467` silently persists while hiding from standard triage dashboards. Shift handoff must query all `fault.Inst.lc=="raised"` regardless of `ack` status. Follow-up: Can an APIC fault suppression policy (`faultSuppressPolicy`) hide faults too aggressively? Yes—overly broad suppression policies can blind monitoring/SIEM exports to real hardware degradation.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco ACI Faults and System Messages Reference, Release 6.0(x)', url: REFS.apicFaultsRef }
    ]
  });

  // =========================================================================
  // 2. aci5d3-ops-health-scores-audit-events
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'aci5d3-ops-health-scores-audit-events',
    title: 'Fabric/Tenant/EPG Health Score Calculation, Audit Logs (aaaModLR) & Event Records (eventRecord) Forensics',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Reconstruct incident timelines in EuroForge DC-ALPHA by combining hierarchical healthInst score weighting with immutable aaaModLR configuration audit logs and eventRecord state transitions.',
    tags: ['healthInst', 'aaaModLR', 'eventRecord', 'faultRecord', 'Forensics', 'Audit'],
    overview: 'When EuroForge `AP-ERP-3TIER` degrades at `02:14 UTC`, senior engineers never rely on a single dashboard percentage. **`healthInst`** computes weighted penalties (`cur`, `prev`, `twScore`, `maxSev`) from leaf ports and EPGs up to `TEN-PRODUCTION` and `fabricTopology`, yet `healthInst = 100` never proves packets are permitted by contracts or external WAN firewalls. True forensic reconstruction correlates three distinct telemetry streams: **`aaaModLR`** (who mutated which MO and `changeSet` via GUI/REST/NDO), **`eventRecord`** (interface flaps, MAC moves, BGP transitions), and **`faultRecord`** (historical fault lifecycle transitions that already expired from live `faultInst`).',
    keyConcepts: [
      { term: 'Hierarchical Health Score Calculation (healthInst & healthRecord)', detail: 'Every tracked MO (`fvAEPg`, `fvCtx`, `fvTenant`, `fabricPod`) holds a `healthInst` child (`cur` `0–100`, `prev`, `maxSev`, `twScore`). Child fault severities deduct weighted points from the owning MO, and parent objects aggregate minimum/weighted child scores—so a single degraded `EPG-DB` drops `TEN-PRODUCTION` health even when `EPG-WEB` is `100`.' },
      { term: 'Why Health Score 100 != Working Data Plane', detail: '`healthInst` measures **detected configuration/hardware anomalies**, not end-to-end packet success. Omitting `CON-WEB-TO-APP` between `EPG-WEB` and `EPG-APP`, misconfiguring `BD-WEB-101` gateway mask, or dropping packets on `WAN-RTR-01` or `FW-ALPHA-HA` leaves `TEN-PRODUCTION` `healthInst` at `100` while traffic fails.' },
      { term: 'Audit Forensics with aaaModLR (`user`, `trig`, `txId`, `changeSet`)', detail: '`aaaModLR` records every write transaction committed to the APIC MIT: `user` (e.g., `admin`, `ansible-svc`, `ndo-sync`), `trig` (`gui`, `rest`, `cli`), `affected` DN, `ind` (`creation`, `modification`, `deletion`), `changeSet` (exact attribute deltas), and `txId` to group multi-MO commits.' },
      { term: 'Operational State Forensics with eventRecord & faultRecord', detail: 'Because `faultInst` purges after `retaining` expires, intermittent flaps (`Eth1/10` bouncing every 20 minutes or `fvCEp` MAC flapping across leaves) only leave footprints in `eventRecord` and `faultRecord` ring buffers—requiring timely SIEM/Syslog export over `mgmt:oob`.' }
    ],
    architectureDetails: [
      {
        term: 'Three-Stream Forensic Timeline Correlation Pipeline',
        title: 'Three-Stream Forensic Timeline Correlation Pipeline',
        detail: 'Correlating `02:14 UTC` Incident Evidence on `APIC-ALPHA-01`:\n```\n  02:13:52Z  aaaModLR    user=automation-ci trig=rest ind=modification txId=1729401\n                         affected=uni/tn-TEN-PRODUCTION/brc-CON-APP-TO-DB\n  02:14:01Z  faultRecord code=F0467 / severity=major (or zero faults if rule dropped traffic!)\n  02:14:03Z  eventRecord cause=oper-state-change / ep-move / bgp-neighbor-down\n  02:14:05Z  healthInst  EPG-DB cur: 100 -> 72 (or stays 100 if silent TCAM deny)\n```'
      },
      {
        term: 'Health Score Weighting Policies (`healthScorePolicy` / `fabricHealthEvalP`)',
        title: 'Health Score Weighting Policies (`healthScorePolicy` / `fabricHealthEvalP`)',
        detail: 'APIC allows tuning fault severity weights and parent-child health aggregation rules, but modifying global health weights to "hide red dashboards" masks genuine degradation. Standard operations keep Cisco default severity weights (`critical`, `major`, `minor`, `warning`) and monitor per-tenant `healthInst` deltas (`chng`) rather than absolute scores alone.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm NTP synchronization across `APIC-ALPHA-01/02/03`, switches, and EuroForge SIEM before correlating `aaaModLR` and `eventRecord` timestamps across devices. Operational Risk: Relying solely on local APIC circular buffers (`aaaModLR`, `eventRecord`) without external Syslog export risks losing root-cause forensic evidence within days during high-churn VMM or automation events.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: When `aaaModLR` isolates an offending `txId` and `changeSet` (e.g., an altered `vzEntry` destination port on `CON-APP-TO-DB`), reconstruct the exact previous attribute values from `changeSet` (or pre-change `configSnapshot`) and apply a targeted JSON/GUI correction rather than rolling back the entire tenant.'
      }
    ],
    cliConfigs: [
      {
        title: 'APIC Controller: Inspect Hierarchical healthInst Scores & Recent aaaModLR Audit Commits',
        label: 'APIC Controller: Inspect Hierarchical healthInst Scores & Recent aaaModLR Audit Commits',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on APIC-ALPHA-01 — Read-only health & audit forensics
moquery -c healthInst -f 'health.Inst.dn*"TEN-PRODUCTION"'
moquery -c aaaModLR -x order-by="aaaModLR.created|desc" page=0 page-size=15`
      },
      {
        title: 'APIC Controller: Query Historical eventRecord & faultRecord Circular Logs',
        label: 'APIC Controller: Query Historical eventRecord & faultRecord Circular Logs',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on APIC-ALPHA-01 — Inspect historical non-fault events and cleared fault transitions
moquery -c eventRecord -x order-by="eventRecord.created|desc" page=0 page-size=20
moquery -c faultRecord -f 'fault.Record.dn*"TEN-PRODUCTION"' -x order-by="faultRecord.created|desc" page=0 page-size=15`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `healthInst` outputs `cur`, `prev`, `chng`, and `maxSev` across `TEN-PRODUCTION` and child EPGs; `aaaModLR` pinpoints exact `user`, `trig`, `txId`, and `changeSet`; `eventRecord` and `faultRecord` reveal historical port flaps or transient faults that aged out of live `faultInst`.',
    comparisonTable: {
      title: 'ACI Forensic Telemetry Classes & Retention Characteristics',
      headers: ['MO Class', 'Primary Signal', 'Typical Trigger', 'Forensic Limitation'],
      rows: [
        ['`healthInst`', 'Weighted `cur`/`prev` health (`0–100`)', 'Attached `faultInst` severities', 'Remains `100` on missing contracts or external firewall drops'],
        ['`aaaModLR`', 'Who changed what (`user`, `txId`, `changeSet`)', 'GUI, REST, CLI, Ansible, Terraform, NDO writes', 'Circular local buffer rolls over without external Syslog export'],
        ['`eventRecord`', 'Operational state events (link, EP move, BGP)', 'Control/data-plane state changes', 'High-volume VMM/EP churn can age out older events quickly'],
        ['`faultRecord`', 'Historical fault lifecycle snapshots', 'Fault `soaking`/`raised`/`clearing` transitions', 'Records faults only—never logs silent policy misconfigurations']
      ]
    },
    troubleshooting: [
      {
        symptom: 'EPG-WEB to EPG-APP TCP/8443 traffic drops completely at 02:14 UTC, yet TEN-PRODUCTION healthInst remains 100 with zero raised faults',
        causes: [
          'An operator or script edited `CON-WEB-TO-APP` filter `vzEntry` (or removed `fvRsCons` on `EPG-WEB`), which is syntactically valid in the MIT and produces no fault.',
          'Because `VRF-PROD` is `enforced`, leaf hardware TCAM immediately reverts to implicit deny without lowering `healthInst`.'
        ],
        resolution: [
          'Query `moquery -c aaaModLR -x order-by="aaaModLR.created|desc" page=0 page-size=20` around `02:14 UTC` to inspect `changeSet` on `CON-WEB-TO-APP` or `EPG-WEB`.',
          'Restore the missing `vzEntry` port `8443` or `fvRsCons` binding and verify `show zoning-rule` on `Node 111` re-installs the `permit` entry.'
        ]
      },
      {
        symptom: 'A server team reports intermittent 10-second ERP database stalls overnight, but morning healthInst is 100 and `show faults` is empty',
        causes: [
          'Brief physical flaps or duplicate IP/MAC moves (`ep-move`) resolved before morning and aged out of `faultInst` retention.',
          'Only historical `eventRecord` and `faultRecord` (or SIEM syslog archives) captured the transient state transitions.'
        ],
        resolution: [
          'Query `moquery -c eventRecord` and `moquery -c faultRecord` filtered by `EPG-DB` / `Node 111` / `Node 112` timestamps matching the overnight stalls.',
          'Verify interface counters (`show interface eth1/10 counters errors` on `Node 111`) and enable continuous Syslog export over `mgmt:oob` to EuroForge SIEM.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Reconstructing a Silent Outage & Transient Flap Using aaaModLR, eventRecord & healthInst',
      objectives: [
        'Explain why `healthInst=100` cannot rule out contract/policy drops.',
        'Correlate `txId` and `changeSet` in `aaaModLR` with `eventRecord` timestamps.'
      ],
      steps: [
        'Inspect `moquery -c healthInst -f \'health.Inst.dn*"TEN-PRODUCTION"\'` and record `cur` and `maxSev` scores.',
        'Query the latest 15 `aaaModLR` records and identify `user`, `trig`, `ind`, and `changeSet` for a sample tenant modification.',
        'Cross-check `moquery -c eventRecord` and `moquery -c faultRecord` to distinguish administrative edits from link/EP operational events.'
      ]
    },
    interviewQA: [
      {
        q: 'How does ACI calculate `healthInst` scores across an EPG, Application Profile, and Tenant?',
        a: 'B1-B2: Faults deduct weighted points from the object where they occur, and parent objects like Tenants aggregate those lower scores upward. Senior Detail: Each MO tracks a `healthInst` object (`cur`, `prev`, `twScore`, `maxSev`). `critical`, `major`, `minor`, and `warning` `faultInst` entries apply configured penalty weights to the affected MO, and ancestor containers (`fvAp`, `fvTenant`, `fabricPod`) combine child scores so operators can spot degraded areas quickly. Follow-up: Does an `ack="yes"` fault stop penalizing `healthInst`? No—acknowledging hides it from unacknowledged queues, while the active `raised` fault keeps penalizing health until resolved.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why can `TEN-PRODUCTION` show `healthInst = 100` during a complete application outage?',
        a: 'B1-B2: Health scores only drop when ACI detects a fault, not when a valid configuration happens to block traffic. Senior Detail: Removing `CON-WEB-TO-APP`, putting the wrong `TCP/8443` port in `vzEntry`, or setting `BD-WEB-101` subnet `private` instead of `public` creates zero syntax errors or `faultInst` objects—so `healthInst` stays `100` while hardware TCAM or L3Out RIB drops traffic. External failures on `WAN-RTR-01` or `FW-ALPHA-HA` are likewise invisible to tenant `healthInst`. Follow-up: What should you check immediately when `healthInst` is `100` but traffic fails? Recent `aaaModLR` changes, `show endpoint`, and `show zoning-rule` on the ingress leaf.',
        difficulty: 'Intermediate'
      },
      {
        q: 'What specific attributes in `aaaModLR` help you prove whether an outage was caused by a human GUI edit, an Ansible playbook, or NDO?',
        a: 'B1-B2: `aaaModLR` logs the username, whether it came from GUI/REST/CLI, the exact object path, and the old/new attribute changes. Senior Detail: Inspecting `user` (e.g., `ops-jdoe` vs `ansible-svc` vs `ndo-sync`), `trig` (`gui` vs `rest`), `sessionId`, `txId`, `ind` (`creation`/`modification`/`deletion`), and `changeSet` isolates both the actor and the exact diff in one record. Grouping by `txId` reveals every child MO touched by a single atomic REST push. Follow-up: How do you protect `aaaModLR` history from circular buffer overwrite on busy fabrics? Stream `audit`, `events`, and `faults` over `mgmt:oob` Syslog to an immutable enterprise SIEM.',
        difficulty: 'Senior'
      },
      {
        q: 'An engineer notices an `eventRecord` showing `ep-move` every 30 seconds for `10.103.1.50` between `Node 111` and `Node 113`, even though `healthInst` is `100`. What is happening and why does `eventRecord` matter?',
        a: 'B1-B2: `ep-move` events indicate the same MAC or IP is appearing on two different leaf ports rapidly, often from a duplicate IP, misconfigured NIC teaming, or L2 loop—even before a fault threshold triggers. Senior Detail: Until rogue endpoint detection (`Rogue EP Control`) quarantines the endpoint or raises a fault, rapid endpoint bounces may only appear in `eventRecord` and `epm` logs while silently disrupting traffic for half the flows. Checking `eventRecord` alongside leaf `show endpoint` catches L2 loops or active-active bonding mistakes (`IPG` missing LACP) early. Follow-up: Which BD/Fabric features protect ACI from rapid EP flapping? `Rogue Endpoint Control` and `MCP` (MisCabling Protocol).',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco APIC System Management Configuration Guide, Release 6.0(x)', url: REFS.apicSysMgmt60 }
    ]
  });

  // =========================================================================
  // 3. aci5d3-ops-interface-hardware-tcam-tshoot
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'aci5d3-ops-interface-hardware-tcam-tshoot',
    title: 'Physical Port, Transceiver DOM/DDM, CRC/FEC, LLDP/LACP & Leaf Hardware Resource/Policy TCAM Exhaustion Triage',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose Layer 1 optical degradation, FEC mismatches, LACP bundle suspension, and CloudScale leaf policy TCAM exhaustion on EuroForge N9K-C93180YC-FX3 switches before application outages escalate.',
    tags: ['DOM/DDM', 'CRC', 'FEC', 'LACP', 'TCAM', 'FX3', 'Leaf CLI'],
    overview: 'Not every ACI outage lives in tenant policy. Physical layer errors—dirty fiber end-faces on `ALPHA-LEAF-101` (`Node 111`), **25G/100G Forward Error Correction (FEC)** mismatches (`RS-FEC` vs `FC-FEC`/`off`), unsupported optics failing **DOM/DDM** thresholds, or LACP `suspend-individual` port-channel drops—quietly degrade `EPG-DB` and `L3OUT-WAN-BGP` links. At the ASIC layer on `N9K-C93180YC-FX3` leaves, scaling too many unconstrained contracts, broad filter port-ranges, or excessive VLANs can exhaust **Policy CAM / TCAM** (`F0479` / `F1385`), stalling new `zoning-rule` deployments until rules are consolidated.',
    keyConcepts: [
      { term: 'Transceiver DOM/DDM & CRC/FCS Error Triage', detail: '`show interface transceiver details` on the leaf reports optical Tx/Rx power (dBm), bias current, and temperature alarms (`--` or low Rx below receiver sensitivity). Correlate Rx low warnings with `show interface eth1/10 counters errors` (`CRC`, `FCS-Err`, `rcv err`) to isolate failing SFP28/QSFP28 optics or dirty LC patch cords.' },
      { term: '25G/100G FEC Mismatches (RS-FEC vs FC-FEC vs Auto)', detail: '25G SFP28 and 100G QSFP28 links (`Node 115/116` `Eth1/47-48` toward `WAN-RTR-01/02`) require matching FEC modes (`cl91-rs-fec`, `cl74-fc-fec`, or `disable-fec`). Mismatched FEC between an ACI leaf and a WAN router or server NIC often leaves the link `down` or flapping with heavy PCS/CRC errors even when optical light levels look nominal.' },
      { term: 'LLDP Neighbor Discovery & LACP Port-Channel States', detail: 'On `IPG-VPC-SRV-LACP`, verify `show lldp neighbors` for cabling accuracy and `show port-channel summary` (`P` up in port-channel vs `s` suspended / `I` individual). If a server port enters `I` (individual) during PXE boot or misconfigured host teaming without `lacp-suspend-individual` disabled (or without `mac-pinning`), traffic loops or blackholes.' },
      { term: 'Leaf Hardware Resource & Policy TCAM Exhaustion', detail: 'CloudScale ASICs (`FX3`/`EX`) maintain finite hardware tables for Policy TCAM (`actrlRule` / `zoning-rule`), L2/L3 endpoints, and VLANs. Cartesian explosion (many EPGs x many contracts x broad non-contiguous port lists) triggers `F0479`/`F1385` TCAM warnings (`eqptcapacityPolOTcam`) and prevents new contracts from programming in hardware.' }
    ],
    architectureDetails: [
      {
        term: 'Leaf Physical-to-ASIC Hardware Diagnostic Pipeline',
        title: 'Leaf Physical-to-ASIC Hardware Diagnostic Pipeline',
        detail: 'Inspecting `Node 111` (`N9K-C93180YC-FX3`) from Optics up to ASIC Policy CAM:\n```\n  [L1 SFP28/QSFP28]  show interface transceiver details  (Tx/Rx dBm, Temp, Bias)\n          |\n  [L1/L2 Framing]    show interface eth1/10 counters errors (CRC, FCS, FEC/PCS)\n          |\n  [L2 Control]       show lldp neighbors & show port-channel summary (LACP P/I/s)\n          |\n  [ASIC TCAM/Scale]  show system internal policy-mgr stats / moquery eqptcapacity*\n```'
      },
      {
        term: 'How Contract Cartesian Expansion Burns Leaf Policy TCAM',
        title: 'How Contract Cartesian Expansion Burns Leaf Policy TCAM',
        detail: 'Each `zoning-rule` entry consumes Policy CAM entries proportional to `(consumer EPGs) x (provider EPGs) x (filter entries x L4 port-mask expansion)`. Using `vzAny` or `Preferred Group` for common services, enabling `Compression` (`tc-compression` where supported on FX/FX3), and consolidating `vzFilter` port ranges dramatically shrinks TCAM consumption on `Node 111..116`.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Check `show interface transceiver details` and `show system internal policy-mgr stats` on `Node 111..116` before introducing new high-fanout contracts or changing `link-level` FEC settings on `IPG-L3OUT-WAN`. Operational Risk: Changing FEC mode (`cl91-rs-fec` vs `disable-fec`) on an active `IPG` drops the physical link immediately, and ignoring Policy TCAM exhaustion faults (`F0479`) causes new `TEN-PRODUCTION` contracts to fail deployment silently or raise `F0467`.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If a `link-level` speed/FEC policy change breaks link negotiation with `WAN-RTR-01`, revert the `fabricHIfPol` FEC attribute on `IPG-L3OUT-WAN` back to `inherit`/`auto` immediately. If a new contract deployment triggers `F0479` TCAM saturation, detach the newly added `fvRsCons`/`fvRsProv` binding or temporarily consolidate filters before re-deploying.'
      }
    ],
    cliConfigs: [
      {
        title: 'Leaf Switch: Inspect Optical DOM/DDM, CRC/Error Counters, LLDP & LACP Bundle State',
        label: 'Leaf Switch: Inspect Optical DOM/DDM, CRC/Error Counters, LLDP & LACP Bundle State',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on ALPHA-LEAF-101 (Node 111) or ALPHA-BL-105 (Node 115) — Read-only L1/L2 triage
show interface eth1/10 transceiver details
show interface eth1/10 counters errors
show lldp neighbors interface eth1/10
show port-channel summary`
      },
      {
        title: 'APIC & Leaf Switch: Audit Policy TCAM Utilization & Hardware Zoning-Rule Scale',
        label: 'APIC & Leaf Switch: Audit Policy TCAM Utilization & Hardware Zoning-Rule Scale',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! On APIC-ALPHA-01: inspect capacity faults & Policy TCAM utilization MOs
moquery -c faultInst -f 'fault.Inst.code=="F0479" or fault.Inst.code=="F1385"'
moquery -c eqptcapacityPolUsage5min -f 'eqptcapacity.PolUsage5min.dn*"node-111"'`
      },
      {
        title: 'Leaf Switch: Check Local Policy-Manager Stats & Zoning-Rule Count on Node 111',
        label: 'Leaf Switch: Check Local Policy-Manager Stats & Zoning-Rule Count on Node 111',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on ALPHA-LEAF-101 (Node 111) — Read-only hardware policy table check
show system internal policy-mgr stats
show zoning-rule scope 2818049 | wc -l`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface eth1/10 transceiver details` reveals exact Rx optical power (e.g., `-2.8 dBm` healthy vs `-18.4 dBm` alarm) alongside `CRC`/`FCS` counters; `show port-channel summary` confirms `(P)` active LACP membership; `eqptcapacityPolUsage5min` and `policy-mgr stats` confirm Policy TCAM utilization remains safely below hardware threshold limits.',
    comparisonTable: {
      title: 'Leaf Hardware & Physical Layer Fault Signatures',
      headers: ['Subsystem', 'Primary Leaf/APIC Command', 'Failure Signature', 'Typical Root Cause'],
      rows: [
        ['Optics (DOM/DDM)', '`show interface eth1/x transceiver details`', 'Rx power below `-14 dBm` or `Lo-Alarm`', 'Dirty fiber, bent patch cord, failing SFP28/QSFP28'],
        ['25G/100G FEC & Framing', '`show interface eth1/x counters errors`', 'Link `down` or rising `CRC`/`FCS-Err`', 'FEC mismatch (`RS-FEC` vs `off`) or bad copper DAC'],
        ['LACP / vPC Member', '`show port-channel summary`', 'Member in `(I)` or `(s)` instead of `(P)`', 'Server NIC missing LACP active mode or mismatched `IPG`'],
        ['Leaf Policy TCAM', '`moquery -c eqptcapacityPolUsage5min` / `F0479`', 'TCAM utilization >85% or `F0467` deploy fail', 'Cartesian contract explosion across too many EPGs/filters']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A newly cabled 25G uplink on ALPHA-BL-105 (Node 115) Eth1/47 to WAN-RTR-01 stays `notconnect` or flaps with CRC errors despite valid optical Rx light (-3.1 dBm)',
        causes: [
          'Optical power is clean, but `Node 115` is negotiating `cl91-rs-fec` while `WAN-RTR-01` has FEC disabled or forced to `fc-fec`.',
          'Or an unsupported/non-Cisco optic is missing DOM/EEPROM coding on `Eth1/47`.'
        ],
        resolution: [
          'Inspect `show interface eth1/47` and `show interface eth1/47 transceiver details` on `Node 115`, plus FEC settings on `WAN-RTR-01`.',
          'Align the `fabricHIfPol` FEC setting inside `IPG-L3OUT-WAN` to match `WAN-RTR-01` and confirm `CRC` counters stabilize at zero.'
        ]
      },
      {
        symptom: 'Deploying a new security contract in TEN-PRODUCTION raises fault F0479 / F0467 only on ALPHA-LEAF-101 (Node 111) while Node 113 succeeds',
        causes: [
          '`Node 111` hosts the highest density of `EPG-WEB`/`APP`/`DB` and `VMM-DOM-VMWARE` bindings, exhausting its local Policy TCAM allocation while `Node 113` still has free entries.',
          'Multiple contracts use broad non-contiguous port ranges and duplicate `vzFilter` subjects without `Preferred Group` or `vzAny` consolidation.'
        ],
        resolution: [
          'Check `moquery -c eqptcapacityPolUsage5min` on `Node 111` and `show system internal policy-mgr stats` to quantify Policy CAM consumption.',
          'Consolidate shared services (`CON-SHARED-DNS-AD`) via `vzAny` or `Preferred Group`, remove unused stale `fvRsPathAtt` bindings on `Node 111`, and enable filter compression if supported on FX3.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Physical Optics, LACP Bundle & Leaf Policy TCAM Health Audit on Node 111',
      objectives: [
        'Verify DOM/DDM Rx/Tx levels, CRC counters, and LACP `(P)` operational flags on `ALPHA-LEAF-101`.',
        'Measure Policy TCAM headroom via `eqptcapacityPolUsage5min` and `policy-mgr stats`.'
      ],
      steps: [
        'Run `show interface eth1/10 transceiver details` and `show interface eth1/10 counters errors` on `Node 111`.',
        'Run `show lldp neighbors` and `show port-channel summary` to confirm peer identity and active bundle status.',
        'Query `moquery -c eqptcapacityPolUsage5min` on `APIC-ALPHA-01` and `show system internal policy-mgr stats` on `Node 111` to record Policy CAM utilization.'
      ]
    },
    interviewQA: [
      {
        q: 'If `show interface eth1/47 transceiver details` shows healthy `-3.0 dBm` Rx optical power on a 25G/100G link, why can the link still stay down or drop frames?',
        a: 'B1-B2: Good light only proves fiber continuity; speed, auto-negotiation, or Forward Error Correction (FEC) mismatches can still stop the link from coming up cleanly. Senior Detail: On 25G SFP28 and 100G QSFP28 interfaces between `ALPHA-BL-105` and `WAN-RTR-01`, mismatched FEC modes (`RS-FEC` Clause 91 vs `FC-FEC` Clause 74 vs disabled) prevent valid PCS block lock or produce massive CRC errors despite normal DOM Rx power. Follow-up: Where do you adjust FEC in ACI? Inside the Link Level Policy (`fabricHIfPol`) attached to `IPG-L3OUT-WAN`.',
        difficulty: 'Foundation'
      },
      {
        q: 'On `Node 111`, `show port-channel summary` shows `Eth1/10(I)` instead of `Eth1/10(P)`. What does `(I)` mean and what breaks?',
        a: 'B1-B2: `(I)` means "Individual"—LACP did not negotiate with the peer, so the port fell out of the port-channel or became an isolated single link. Senior Detail: When `IPG-VPC-SRV-LACP` uses `LACP Active` and the attached Linux server or ESXi host stops sending LACP PDUs (for instance during PXE boot or misconfigured static teaming), ACI places the port in `(I)` if `suspend-individual` is disabled, or `(s)` suspended if enabled. Having one vPC leg in `(I)` while the peer leg is `(P)` risks L2 duplicate frames or asymmetric blackholing. Follow-up: When is `suspend-individual` disabled intentionally? Only temporarily during PXE/kickstart boot via `LACP Active` + `Graceful Convergence` / PXE fallback designs.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why can Policy TCAM exhaustion happen on one ACI leaf (`Node 111`) before any other leaf in `DC-ALPHA`?',
        a: 'B1-B2: Policy TCAM is programmed per-leaf only for the EPGs and contracts actually deployed on that specific switch. Senior Detail: With `On-Demand` or per-port static path deployment, `Node 111` (hosting `VCENTER-ALPHA-01` VMM hosts and `EPG-WEB`/`APP`/`DB`) downloads far more `zoning-rule` entries than a lightly loaded `Node 114`. When Cartesian combinations of consumer/provider EPGs and multi-entry filters exceed `Node 111` hardware TCAM, `F0479`/`F1385` fires locally on `Node 111` first. Follow-up: What architectural changes recover Policy TCAM fastest? Grouping common services under `vzAny` or `Preferred Group`, merging redundant EPGs/filters, and cleaning up stale `fvRsPathAtt` bindings.',
        difficulty: 'Senior'
      },
      {
        q: 'An engineer sees rising `CRC` errors on `Node 111 Eth1/10` (`IPG-VPC-SRV-LACP`) while the buddy leg `Node 112 Eth1/10` is clean. How do you stabilize ERP DB traffic safely?',
        a: 'B1-B2: Because the server is dual-homed across a healthy vPC pair, you can gracefully shut down or isolate the dirty `Node 111` leg so traffic shifts cleanly to `Node 112` while replacing the optic/fiber. Senior Detail: First confirm `Node 112 Eth1/10` is `(P)` Up in `show port-channel summary` and carries no errors. Then place `Node 111 Eth1/10` administratively out-of-service (`fabricRsOosPath` or `blacklist` port) rather than pulling the fiber live—avoiding silent packet corruption during LACP timeout—swap the SFP28/fiber, verify zero CRC errors on bring-up, and restore it to the vPC. Follow-up: What if the server was single-homed on `Node 113`? Then isolating the port causes a hard outage, requiring an emergency maintenance window.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco ACI Faults and System Messages Reference, Release 6.0(x)', url: REFS.apicFaultsRef }
    ]
  });

  // =========================================================================
  // 4. aci5d3-ops-endpoint-policy-routing-triage
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'aci5d3-ops-endpoint-policy-routing-triage',
    title: 'Structured Multi-Layer Incident Triage (Physical -> EP -> Contract zoning-rule -> L3Out RIB/FIB)',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Execute a deterministic 4-layer packet-walk troubleshooting methodology across EuroForge ingress leaves, spines, border leaves, and WAN-RTR-01 to pinpoint silent traffic drops fast.',
    tags: ['Packet Walk', 'show endpoint', 'zoning-rule', 'L3Out', 'RIB/FIB', 'COOP'],
    overview: 'When an application team reports "ERP DB cannot reach external billing over `L3OUT-WAN-BGP`," ad-hoc guessing wastes hours. Senior ACI engineers follow a strict **4-layer packet-walk triage**: **(1) Physical & Encapsulation** (`show interface`, `show vlan extended` on ingress leaf `Node 111`), **(2) Endpoint Learning & COOP** (`show endpoint` on ingress leaf + `show coop internal info repo ep` on `ALPHA-SPINE-101`), **(3) Contract Policy TCAM** (`show zoning-rule scope <vrf-vnid>` matching `pcTag`/`sclass`), and **(4) L3Out RIB/FIB & External Peering** (`show ip route vrf`, `show bgp ipv4 unicast` on `ALPHA-BL-105` and `WAN-RTR-01`).',
    keyConcepts: [
      { term: 'Layer 1 & 2: Ingress Classification & Encapsulation (show vlan extended)', detail: 'Confirm the ingress leaf port is `up`, has zero errors, and maps external `vlan-103` to the intended `TEN-PRODUCTION:BD-DB-103` and `EPG-DB` via `show vlan extended` and `show interface eth1/10 switchport`. Without an active `fvRsPathAtt` or VMM binding, ingress frames are silently dropped at the port.' },
      { term: 'Layer 2/3: Local Endpoint Table (EPM) vs Spine COOP Directory', detail: 'On ingress `Node 111`, run `show endpoint ip 10.103.1.40` (or MAC) to verify the local learning flag (`L`), encapsulation, and `sclass` (`pcTag`). For cross-leaf destinations, check whether `Node 111` already caches the remote endpoint (`R`) or queries `ALPHA-SPINE-101` (`show coop internal info repo ep`) via the COOP proxy.' },
      { term: 'Layer 3/4 Policy: sclass / pcTag to Hardware zoning-rule Lookup', detail: 'Every EPG and External EPG (`EXTEPG-CORP-WAN`) receives a `pcTag` (`sclass`) per VRF. On the ingress/egress leaf, `show zoning-rule scope <vrf-vnid>` reveals the exact hardware `permit` or `implicit deny` rule between `src-epg` `pcTag`, `dst-epg` `pcTag`, and `filter` ID (`show zoning-filter filter <id>`).' },
      { term: 'Layer 3 External: Border Leaf RIB/FIB vs WAN-RTR-01 Verification', detail: 'For external flows via `L3OUT-WAN-BGP`, verify three conditions on `ALPHA-BL-105` (`Node 115`): (a) `WAN-RTR-01` advertises the prefix into `VRF-PROD` (`show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD`), (b) `BD-ERP-104` subnet is flagged `public` and associated to `L3OUT-WAN-BGP` so ACI advertises it outbound, and (c) `EXTEPG-CORP-WAN` classifies the remote subnet (`l3extSubnet`) to supply the `pcTag`.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge 4-Layer Packet Walk Across Leaf, Spine & WAN Router',
        title: 'EuroForge 4-Layer Packet Walk Across Leaf, Spine & WAN Router',
        detail: 'Deterministic Triage Path (`EPG-ERP-MFG` on `Node 111` <-> `WAN-RTR-01` via `Node 115`):\n```\n[1. Physical/Encap @ Node 111]   show interface eth1/10 ; show vlan extended\n           |\n[2. Endpoint/COOP @ Leaf/Spine]  Node 111: show endpoint ip 10.104.1.20\n           |                     Spine 101: show coop internal info repo ep key 10.104.1.20\n[3. Contract TCAM @ Node 111/115] show vrf TEN-PRODUCTION:VRF-PROD (get VNID scope)\n           |                      show zoning-rule scope 2818049 | grep <pcTag>\n[4. L3Out RIB/FIB @ Node 115/WAN] Node 115: show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD\n                                  WAN-RTR-01: show bgp ipv4 unicast summary ; show ip route\n```'
      },
      {
        term: 'The Three Silent L3Out Gotchas (`public` Subnet, BD->L3Out Link, ExtEPG Subnet)',
        title: 'The Three Silent L3Out Gotchas (`public` Subnet, BD->L3Out Link, ExtEPG Subnet)',
        detail: 'An L3Out can show BGP `Established` while zero user traffic passes if any of three logical links is missing: (1) `BD-ERP-104` subnet scope lacks `Advertised Externally` (`public`), (2) `BD-ERP-104` lacks `fvRsBDToOut` linking it to `L3OUT-WAN-BGP`, or (3) `EXTEPG-CORP-WAN` lacks the matching `External Subnets for External EPG` prefix (`172.16.0.0/12`), leaving external packets tagged with default/wrong `pcTag` and dropped by `zoning-rule`.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always run read-only `show endpoint`, `show zoning-rule`, `show coop`, and `show ip route` checks across the exact ingress leaf and border leaf before modifying contracts or `EXTEPG` prefixes. Operational Risk: Adding `0.0.0.0/0` with `External Subnets for External EPG` security classification on an L3Out without auditing overlapping specific `l3extSubnet` prefixes can unintentionally reclassify corporate WAN traffic into a permissive or mismatched `pcTag`.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If adding an `l3extSubnet` or modifying `BD-ERP-104` `fvRsBDToOut` disrupts existing `L3OUT-WAN-BGP` flows, remove the newly added `l3extSubnet` or `fvRsBDToOut` MO immediately via APIC REST/GUI and verify `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD` on `Node 115` and `WAN-RTR-01` returns to baseline route count.'
      }
    ],
    cliConfigs: [
      {
        title: 'Leaf Switch (Node 111): Layer 1/2 Encapsulation, Endpoint Learning & Zoning-Rule TCAM Check',
        label: 'Leaf Switch (Node 111): Layer 1/2 Encapsulation, Endpoint Learning & Zoning-Rule TCAM Check',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on ALPHA-LEAF-101 (Node 111) — Read-only layers 1-3 local check
show vlan extended | grep 104
show endpoint ip 10.104.1.20
show vrf TEN-PRODUCTION:VRF-PROD
show zoning-rule scope 2818049`
      },
      {
        title: 'Spine Switch (ALPHA-SPINE-101): Verify COOP Endpoint Repository Mapping',
        label: 'Spine Switch (ALPHA-SPINE-101): Verify COOP Endpoint Repository Mapping',
        platform: PLAT_SPINE,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on ALPHA-SPINE-101 — Read-only COOP database lookup
show coop internal info repo ep key 10.104.1.20`
      },
      {
        title: 'Border Leaf (Node 115) & External WAN Router (WAN-RTR-01): Compare L3Out RIB/BGP State',
        label: 'Border Leaf (Node 115) & External WAN Router (WAN-RTR-01): Compare L3Out RIB/BGP State',
        platform: PLAT_WAN,
        code: `! # (Simulated evidence) Device tested: 0
! --- On Border Leaf ALPHA-BL-105 (Node 115) ---
show ip route vrf TEN-PRODUCTION:VRF-PROD 172.16.0.0/12
show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD

! --- On External WAN Router WAN-RTR-01 (AS 65500) ---
show bgp ipv4 unicast summary
show ip route 10.104.1.0 255.255.255.0`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On `Node 111`, `show vlan extended` maps `vlan-104` to `BD-ERP-104`, `show endpoint` shows `10.104.1.20` with `L` flag and EPG `sclass`, and `show zoning-rule` displays active `permit` rules; on `ALPHA-SPINE-101`, COOP points to `Node 111` TEP; on `Node 115` and `WAN-RTR-01`, both RIBs confirm mutual `10.104.1.0/24` and `172.16.0.0/12` route exchange.',
    comparisonTable: {
      title: 'Four-Layer ACI Packet-Walk Triage Matrix',
      headers: ['Triage Layer', 'Target Device Role', 'Primary Verification CLI', 'Drop / Failure Indicator'],
      rows: [
        ['1. Physical & Encap', 'Ingress Leaf (`Node 111`)', '`show interface` / `show vlan extended`', 'Port down, CRC errors, or `vlan-104` absent from leaf'],
        ['2. Endpoint & COOP', 'Ingress Leaf + Spine (`101`)', '`show endpoint` / `show coop internal info repo ep`', 'Endpoint unlearned (`0` entries) or stale TEP in COOP'],
        ['3. Contract TCAM', 'Ingress / Border Leaf', '`show zoning-rule scope <vnid>` / `show zoning-filter`', 'Missing `permit` rule for `(srcPcTag, dstPcTag, filter)`'],
        ['4. L3Out RIB & FIB', 'Border Leaf (`115`) + `WAN-RTR-01`', '`show ip route vrf` / `show bgp ipv4 unicast`', 'Missing BD `public` export, missing `fvRsBDToOut`, or BGP down']
      ]
    },
    troubleshooting: [
      {
        symptom: 'WAN-RTR-01 shows BGP Established with ALPHA-BL-105, and `172.16.10.0/24` appears in VRF-PROD RIB on Node 115, yet EPG-ERP-MFG (10.104.1.20) traffic to 172.16.10.5 fails',
        causes: [
          '`BD-ERP-104` subnet `10.104.1.1/24` was left `private` instead of `public`, or `BD-ERP-104` lacks the `L3OUT-WAN-BGP` association (`fvRsBDToOut`)—so `WAN-RTR-01` never learns `10.104.1.0/24`.',
          'Or `EXTEPG-CORP-WAN` is missing `172.16.0.0/12` under External Subnets for External EPG, causing `zoning-rule` TCAM drops.'
        ],
        resolution: [
          'Check `show bgp ipv4 unicast` on `WAN-RTR-01` for `10.104.1.0/24`; if absent, verify `BD-ERP-104` subnet `public` scope and `fvRsBDToOut -> L3OUT-WAN-BGP`.',
          'Check `show zoning-rule scope 2818049` on `Node 111` and `Node 115` to confirm `EXTEPG-CORP-WAN` `pcTag` permits traffic to/from `EPG-ERP-MFG`.'
        ]
      },
      {
        symptom: 'EPG-WEB host 10.101.1.10 on Node 113 cannot reach EPG-APP host 10.102.1.20 on Node 111 even though CON-WEB-TO-APP is bound and `show zoning-rule` shows permit',
        causes: [
          '`10.102.1.20` has not sent silent traffic/ARP recently or `BD-APP-102` has `unicast routing` disabled / wrong `limitIpLearnToSubnet` configuration, leaving `10.102.1.20` absent from `ALPHA-SPINE-101` COOP.',
          'Or an intermediate `Node 111` static path binding for `EPG-APP` points to the wrong port.'
        ],
        resolution: [
          'Run `show endpoint ip 10.102.1.20` on `Node 111` and `show coop internal info repo ep key 10.102.1.20` on `ALPHA-SPINE-101`.',
          'Trigger ARP/GARP from `10.102.1.20` (and confirm `BD-APP-102` `unicastRoute=yes`, `arpFlood` / `unicast` settings) so `Node 111` learns and publishes the endpoint to COOP.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing a 4-Layer Packet Walk Between EPG-ERP-MFG (Node 111) and WAN-RTR-01',
      objectives: [
        'Trace a packet from leaf port encapsulation through COOP and `zoning-rule` TCAM to `ALPHA-BL-105` BGP RIB.',
        'Differentiate a contract TCAM drop from a missing `BD` `public` export or `l3extSubnet` classification.'
      ],
      steps: [
        'On `Node 111`, inspect `show vlan extended`, `show endpoint ip 10.104.1.20`, and `show zoning-rule scope 2818049`.',
        'On `ALPHA-SPINE-101`, run `show coop internal info repo ep key 10.104.1.20` to confirm Spine proxy TEP alignment.',
        'On `Node 115` and `WAN-RTR-01`, compare `show bgp ipv4 unicast` tables to verify bidirectional `10.104.1.0/24` <-> `172.16.0.0/12` reachability.'
      ]
    },
    interviewQA: [
      {
        q: 'What are the four ordered layers you check when an ACI endpoint cannot reach an external IP over `L3OUT-WAN-BGP`?',
        a: 'B1-B2: Check (1) physical port and VLAN encapsulation, (2) endpoint learning and Spine COOP state, (3) leaf `zoning-rule` contract TCAM, and (4) Border Leaf and WAN router routing tables. Senior Detail: On `Node 111`, `show interface` and `show vlan extended` confirm the packet enters `EPG-ERP-MFG`. `show endpoint` and `ALPHA-SPINE-101` `show coop internal info repo ep` prove ACI knows both source and proxy locations. `show zoning-rule scope <vrf-vnid>` verifies hardware `permit` between `EPG-ERP-MFG` and `EXTEPG-CORP-WAN` `pcTag`s. Finally, `Node 115` and `WAN-RTR-01` `show bgp`/`show ip route` confirm bidirectional route advertisement. Follow-up: Which layer fails most silently? Missing `fvRsBDToOut` or `EXTEPG` `l3extSubnet` classification, because BGP still stays `Established`.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why can `show endpoint` on `Node 111` show zero remote (`R`) entries for an active server on `Node 113` while traffic still works?',
        a: 'B1-B2: In ACI, leaves only cache remote endpoints (`R`) when they actively talk to them; if the leaf does not have a local cache entry, it forwards via the Spine COOP proxy. Senior Detail: When `Node 111` sends traffic toward `10.102.1.20` without a local `R` entry, `Node 111` encapsulates to the Anycast Spine Proxy TEP (`ALPHA-SPINE-101/102`), which looks up `10.102.1.20` in COOP and redirects to `Node 113`. Once return packets arrive at `Node 111`, `Node 111` learns the remote TEP (`R`) locally (`dataplane` learning unless disabled). Follow-up: What happens if `10.102.1.20` is also missing from Spine COOP? If `BD-APP-102` has `unk-ucast: proxy`, the Spine drops it (or triggers ARP gleaning for local subnet IP).',
        difficulty: 'Intermediate'
      },
      {
        q: 'On `Node 115`, `show zoning-rule` shows a `permit` rule for `CON-WAN-TO-WEB`, yet external users on `172.16.10.5` cannot reach `10.101.1.10`. What three L3Out objects must you check next?',
        a: 'B1-B2: Verify the Bridge Domain subnet is marked `public`, the Bridge Domain is linked to `L3OUT-WAN-BGP`, and the external subnet `172.16.0.0/12` is configured under `EXTEPG-CORP-WAN`. Senior Detail: First, `BD-WEB-101` `fvSubnet` `10.101.1.1/24` must have `scope="public"` (`Advertised Externally`) or `Node 115` will never export it into MP-BGP/eBGP. Second, `BD-WEB-101` needs `fvRsBDToOut -> L3OUT-WAN-BGP` to trigger pervasive route export. Third, `EXTEPG-CORP-WAN` must list `172.16.0.0/12` with `External Subnets for External EPG` scope so ingress traffic from `WAN-RTR-01` gets classified into `EXTEPG-CORP-WAN`’s `pcTag`. Follow-up: Which command on `WAN-RTR-01` proves the first two items immediately? `show bgp ipv4 unicast` / `show ip route 10.101.1.0 255.255.255.0`.',
        difficulty: 'Senior'
      },
      {
        q: 'Why must you check `show zoning-rule` on BOTH the ingress leaf (`Node 111`) and the border/egress leaf (`Node 115`) during an intermittent contract failure?',
        a: 'B1-B2: Policy enforcement can happen on either the ingress leaf or egress leaf depending on where source and destination `pcTag` classifications are known. Senior Detail: In ACI, if the ingress leaf (`Node 111`) already caches the destination `pcTag` (or classifies an L3Out prefix via `l3extSubnet` / `pcTag`), it enforces the `zoning-rule` at ingress (`src-epg -> dst-epg`). If the ingress leaf does not know the destination `pcTag` (for instance, traffic sent to Spine Proxy), the egress leaf (`Node 115` or `Node 113`) enforces policy upon arrival. Checking only one leaf risks missing half the TCAM enforcement picture or an `On-Demand` policy delay on the buddy leaf. Follow-up: How do you confirm whether packets are hitting `permit` vs `implicit-deny` in hardware? Check `zoning-rule` hit counters or run ELAM (`vsh_lc`) / Atomic Counters.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-60x.html' }
    ]
  });

  // =========================================================================
  // 5. aci5d3-ops-fabric-discovery-apic-connectivity
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'aci5d3-ops-fabric-discovery-apic-connectivity',
    title: 'Fabric Discovery Failures (Infra VLAN 3967 Mismatch, LLDP Off, DHCP Pool Exhaustion, APIC Cluster Divergence)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Resolve ACI fabric bring-up and RMA leaf replacement stalls caused by Infra VLAN 3967 mismatches, LLDP adjacency breaks, TEP DHCP starvation, and APIC cluster divergence.',
    tags: ['Fabric Discovery', 'Infra VLAN 3967', 'LLDP', 'DHCP TEP', 'fnvread', 'RMA'],
    overview: 'ACI fabric discovery relies on a strict bootstrap chain: **APIC-ALPHA-01** announces **Infra VLAN (`3967`)** and chassis identity over **LLDP** to seed leaf `ALPHA-LEAF-101` (`Node 111`), which assigns APIC TEP addresses from **`10.0.0.0/16`**, registers switches sequentially (`Node 111 -> Spines 101/102 -> Leaves 112..116`), and forms the 3-node APIC cluster. Whenever a new Pod expands or an RMA leaf fails to appear in Fabric Membership, the root cause almost always breaks down into one of four failures: **Infra VLAN `3967` mismatch**, **LLDP disabled or blocked**, **TEP DHCP pool exhaustion**, or **APIC cluster divergence**.',
    keyConcepts: [
      { term: 'Infra VLAN 3967 Mismatch (APIC CIMC/VIC vs Seed Leaf vs External Trunk)', detail: 'Every APIC controller (`APIC-ALPHA-01/02/03`) and every leaf/spine must agree on the immutable **Infra VLAN (`3967`)** chosen at setup. If CIMC/VIC tags a wrong VLAN on APIC’s bond, or if an external Nexus/Catalyst trunk overlaps `vlan 3967`, APIC-to-leaf control traffic drops or leaks into external STP domains.' },
      { term: 'LLDP TLV Dependency During Bootstrap', detail: 'ACI discovery uses vendor-specific **LLDP** TLVs to exchange fabric name, Infra VLAN, and pod/node identity before IP connectivity exists. Disabling LLDP globally or plugging an APIC into an intermediate L2 switch (which strips/consumes LLDP) prevents `fabricNode` discovery altogether.' },
      { term: 'TEP DHCP Pool Exhaustion & dhcpd Stall (`10.0.0.0/16`)', detail: 'APIC’s internal `dhcpd` assigns TEP IPs from `10.0.0.0/16` to spines, leaves, and VTEP/AVE appliances. Undersized TEP pools (e.g., `/24` instead of `/16`), stale DHCP leases after repeated RMAs, or mismatched Pod IDs cause leaves to stall in `discovering` without a valid `overlay-1` TEP in `acidiag fnvread`.' },
      { term: 'APIC Cluster Divergence During Node 2 / Node 3 Join', detail: 'APIC-02 and APIC-03 join APIC-01 over the **TEP infra network**, never over OOB `10.250.0.0/24`. If `APIC-ALPHA-02` is plugged into a leaf that has not yet been registered in `fabricNodeIdentP`, or has a mismatched `Fabric Name` / `Infra VLAN` / `Cluster Size`, it forms a split standalone cluster (`clusterSize: 1`) instead of joining the 3-node quorum.' }
    ],
    architectureDetails: [
      {
        term: 'ACI Fabric Discovery Failure Points (Hop-by-Hop Isolation)',
        title: 'ACI Fabric Discovery Failure Points (Hop-by-Hop Isolation)',
        detail: 'Where Bootstrap & RMA Discovery Breaks in `DC-ALPHA`:\n```\n[APIC-ALPHA-01] ==(bond0 / VLAN 3967 + LLDP)==> [Seed Leaf Node 111]\n   X Fail 1: CIMC/LOM wrong Infra VLAN           X Fail 2: LLDP blocked or intermediate switch\n   X Fail 3: dhcpd TEP pool exhausted              |\n                                            (Underlay Fabric Uplinks)\n                                                   v\n[APIC-ALPHA-02] <===(TEP 10.0.0.0/16)=== [ALPHA-SPINE-101/102] ===> [Node 112..116]\n   X Fail 4: Cluster Size / Fabric Name mismatch -> Split Cluster Divergence!\n```'
      },
      {
        term: 'RMA Leaf Replacement & Serial Number Re-Binding (`fabricNodeIdentP`)',
        title: 'RMA Leaf Replacement & Serial Number Re-Binding (`fabricNodeIdentP`)',
        detail: 'When replacing failed `Node 114` hardware, ACI keys node identity by hardware **Serial Number** inside `fabricNodeIdentP`. Until the old serial is updated or decommissioned (`remove from controller`), the replacement chassis boots as an uncommissioned candidate rather than automatically inheriting `Node 114` policies.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify `Infra VLAN 3967`, `Pod ID`, `Fabric Name`, and `Cluster Size=3` match the EuroForge bootstrap manifest before racking `APIC-ALPHA-02/03` or expanding `Pod 2`. Operational Risk: Attempting to change `Infra VLAN` or `TEP Pool` after fabric initialization is **unsupported without a full fabric wipe** (`setup-clean-config`), and plugging an external Catalyst trunk carrying `vlan 3967` into a leaf causes catastrophic TEP/control-plane corruption.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If a newly racked `APIC-ALPHA-02` boots with a mismatched `Infra VLAN` or wrong `Cluster Size` and diverges, disconnect its fabric uplinks immediately, wipe only the misconfigured standby APIC (`acidiag touch clean` + reboot via CIMC), re-enter identical `DC-ALPHA` bootstrap parameters, and confirm `acidiag avread` joins `clusterSize=3` cleanly.'
      }
    ],
    cliConfigs: [
      {
        title: 'APIC Controller: Inspect Fabric Node Vector (fnvread), Registered Nodes & Unregistered Candidates',
        label: 'APIC Controller: Inspect Fabric Node Vector (fnvread), Registered Nodes & Unregistered Candidates',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on APIC-ALPHA-01 — Read-only discovery & TEP state verification
acidiag fnvread
moquery -c fabricNodeIdentP
moquery -c dhcpClient -f 'dhcp.Client.nodeRole!="unknown"'`
      },
      {
        title: 'Seed Leaf Switch (Node 111): Verify LLDP APIC Adjacency, Infra VLAN & Local TEP Assignment',
        label: 'Seed Leaf Switch (Node 111): Verify LLDP APIC Adjacency, Infra VLAN & Local TEP Assignment',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on ALPHA-LEAF-101 (Node 111) — Read-only discovery diagnostics
show lldp neighbors
show interface brief | grep -i infra
show ip interface vrf overlay-1`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `acidiag fnvread` lists `Node 101..102` (spines) and `111..116` (leaves) all in `active` state with assigned `10.0.0.x` TEPs; `dhcpClient` shows valid DHCP leases from `10.0.0.0/16`; `Node 111` `show lldp neighbors` confirms `APIC-ALPHA-01` detection and `show ip interface vrf overlay-1` confirms active leaf TEP.',
    comparisonTable: {
      title: 'ACI Fabric Discovery Failure Modes & Verification Matrix',
      headers: ['Failure Mode', 'Exact Symptom', 'Diagnostic Command', 'Remediation Path'],
      rows: [
        ['Infra VLAN `3967` Mismatch', 'APIC `fnvread` empty; leaf never receives TEP', '`show lldp neighbors` / CIMC VIC check', 'Align APIC `Infra VLAN` (`3967`); wipe diverged APIC if wrong'],
        ['LLDP Off / Intermediate Switch', 'Seed leaf shows no APIC neighbor; discovery stalled', '`show lldp neighbors` on `Node 111`', 'Connect APIC directly to leaf ports; ensure LLDP enabled'],
        ['TEP DHCP Exhaustion', 'New leaf stuck `discovering` without IP in `overlay-1`', '`moquery -c dhcpClient` / `acidiag fnvread`', 'Clear stale RMA DHCP bindings or verify `/16` TEP pool planning'],
        ['APIC Cluster Divergence', 'APIC-02 shows `clusterSize=1` in `avread`', '`acidiag avread` on both APICs', 'Clean-wipe diverged APIC-02 and rejoin using exact fabric parameters']
      ]
    },
    troubleshooting: [
      {
        symptom: 'RMA replacement switch for ALPHA-LEAF-104 (Node 114) is cabled to ALPHA-SPINE-101/102, but never receives policies or shows up as Node 114',
        causes: [
          'The old `Node 114` serial number is still bound in `fabricNodeIdentP`, so the new chassis serial appears only as an unregistered discovered node (or awaits `Node 114` decommission/serial update).',
          'Or the uplink ports on `ALPHA-SPINE-101/102` were placed out-of-service before the failure.'
        ],
        resolution: [
          'Run `acidiag fnvread` and `moquery -c fabricNodeIdentP` on `APIC-ALPHA-01` to compare the old `Node 114` serial against the newly discovered serial.',
          'Decommission/remove the failed serial from `Fabric Membership` (or replace serial on `Node 114` per Cisco ACI RMA procedure) and confirm `Node 114` transitions to `active`.'
        ]
      },
      {
        symptom: 'Newly added APIC-ALPHA-03 boots into GUI independently on 10.250.0.13, but APIC-ALPHA-01 never sees it in System > Controllers',
        causes: [
          '`APIC-ALPHA-03` was initialized with `Cluster Size = 1` or a slightly different `Fabric Name` / `Infra VLAN` than `APIC-ALPHA-01`, causing cluster divergence.',
          'Or `Node 113` (where `APIC-ALPHA-03` is cabled) was not yet registered in `Fabric Membership`, isolating `APIC-ALPHA-03` from the `10.0.0.0/16` TEP network.'
        ],
        resolution: [
          'Run `acidiag avread` on both `APIC-ALPHA-01` and `APIC-ALPHA-03` to compare `fabricName`, `clusterSize`, and `tepAddress`.',
          'Ensure `Node 113` is `active` in `acidiag fnvread`, wipe `APIC-ALPHA-03` (`acidiag touch clean` + reboot), and re-bootstrap with exact `DC-ALPHA` settings.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing Fabric Discovery Health, LLDP/Infra VLAN Alignment & FNV Registration',
      objectives: [
        'Validate every spine and leaf TEP registration via `acidiag fnvread` and `dhcpClient`.',
        'Trace the LLDP and `overlay-1` TEP dependency chain on seed leaf `Node 111`.'
      ],
      steps: [
        'Execute `acidiag fnvread` and `moquery -c fabricNodeIdentP` on `APIC-ALPHA-01` and verify all nodes report `active`.',
        'Inspect `moquery -c dhcpClient` to confirm `10.0.0.0/16` TEP leases match `fnvread` entries.',
        'On `Node 111`, inspect `show lldp neighbors` and `show ip interface vrf overlay-1` to validate physical discovery prerequisites.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does connecting an APIC controller through an external Nexus 5000 or Catalyst L2 switch instead of directly to an ACI leaf break discovery?',
        a: 'B1-B2: ACI fabric discovery relies on hop-by-hop LLDP messages and the dedicated Infra VLAN `3967`, which intermediate switches either drop or intercept. Senior Detail: APICs expect direct physical links to ACI leaf switches (`Node 111/112/113`) so LLDP TLVs pass directly between the APIC VIC and the leaf, allowing the leaf to tag APIC traffic on `Infra VLAN 3967` into `overlay-1`. Intermediate switches consume LLDP at the local port and can leak `VLAN 3967` into external STP domains. Follow-up: Does `APIC-ALPHA-02` join `APIC-ALPHA-01` over OOB `10.250.0.0/24` or over the leaf-spine TEP network? Over the `10.0.0.0/16` TEP network—never over OOB.',
        difficulty: 'Foundation'
      },
      {
        q: 'What happens in `acidiag fnvread` when a spine or leaf fails DHCP TEP assignment during bootstrap?',
        a: 'B1-B2: The switch appears stuck in `discovering` or `inactive` without a valid `10.0.0.x` TEP IP address, and no tenant policies can push to it. Senior Detail: When `Node 112` boots, it discovers its upstream `ALPHA-SPINE-101` over LLDP and sends DHCPDISCOVER over `Infra VLAN 3967` toward `APIC-ALPHA-01` `dhcpd`. If the TEP pool is exhausted or an Infra VLAN mismatch blocks the relay, `acidiag fnvread` shows `0.0.0.0` or missing active state, and `Node 112` remains unmanaged. Follow-up: Can you shrink or expand an already-deployed ACI TEP subnet (`10.0.0.0/16`) non-disruptively later? No—TEP pool sizing is immutable after bootstrap, which is why Cisco recommends `/16` upfront.',
        difficulty: 'Intermediate'
      },
      {
        q: 'If `Infra VLAN 3967` was accidentally configured identically on a legacy Catalyst trunk attached to `Node 114`, what fails and why is it hazardous?',
        a: 'B1-B2: Overlapping `VLAN 3967` externally mixes customer/campus L2 frames with ACI internal control-plane traffic (`overlay-1`), risking fabric instability and security exposure. Senior Detail: In ACI, `Infra VLAN 3967` carries internal APIC-to-leaf OpFlex, DHCP, and infra services—though normally isolated per port unless `L2` / `Infra` VLAN is inadvertently exposed via AVS/AVE or misconfigured trunks. Using a dedicated unused VLAN (like `3967`) that is banned from all external trunks prevents STP BPDUs or external DHCP servers from colliding with ACI discovery. Follow-up: What if `3967` is already in use on a legacy campus network before ACI deployment? Choose another unused reserved VLAN (e.g., `3999`) during initial Day-0 APIC setup.',
        difficulty: 'Senior'
      },
      {
        q: 'During an expansion, an engineer configures `APIC-ALPHA-03` on the console with `Pod 1` and `10.250.0.13`, yet `acidiag avread` shows `clusterSize: 1`. Why did it diverge and how do you fix it cleanly?',
        a: 'B1-B2: `APIC-ALPHA-03` formed its own standalone 1-node cluster because either its `Cluster Size`, `Fabric Name`, or `Infra VLAN` did not match `APIC-ALPHA-01`, or its attached leaf was not yet registered. Senior Detail: Until the attached leaf (`Node 113`) is `active` in `fnvread`, `APIC-ALPHA-03` cannot reach `APIC-ALPHA-01` over `10.0.0.0/16` TEP—or if bootstrap strings differed by even one character, it refuses to join quorum. Never try to merge two live diverged APIC databases manually: verify `Node 113` is `active` in `APIC-ALPHA-01` `fnvread`, run `acidiag touch clean` on `APIC-ALPHA-03` with fabric ports checked, reboot, and re-enter exact `DC-ALPHA` parameters (`clusterSize=3`). Follow-up: What if `APIC-ALPHA-01` and `02` were already healthy? Your existing 2-of-3 quorum stays read-write and untouched while `03` cleanly syncs shards upon joining.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Getting Started Guide, Release 6.0(x)', url: REFS.apicGettingStarted60 },
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 }
    ]
  });

  // =========================================================================
  // 6. aci5d3-ops-apic-cluster-health-acidbg-recovery
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'aci5d3-ops-apic-cluster-health-acidbg-recovery',
    title: 'APIC Cluster Health (acidiag avread), Minority Read-Only Mode, Split Controller Recovery & SSD/Time Sync Risks',
    level: 'Expert',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Audit APIC 3-node quorum health, survive 2-controller minority read-only outages without data-plane panic, recover split/decommissioned APICs, and prevent silent SSD wear and NTP clock-skew failures.',
    tags: ['acidiag avread', 'acidiag rvread', 'Quorum', 'Read-Only', 'NTP', 'SSD Wear'],
    overview: 'In a 3-node cluster (`APIC-ALPHA-01/02/03`), quorum requires **2 of 3 controllers** (`>=2`). Losing one APIC leaves the cluster read-write (`2/3` quorum), whereas losing **two APICs** drops the surviving controller into **Minority Read-Only Mode**—blocking GUI/REST writes and VMM updates while `ALPHA-LEAF-101..104` continue forwarding packets normally (`headless mode`). Beyond quorum, silent infrastructure killers—**SSD/NVMe wear or `/data` full** and **NTP clock drift**—corrupt shard replication (`acidiag rvread`), break PKI certificates, and stall TACACS+/REST authentication.',
    keyConcepts: [
      { term: 'Interpreting acidiag avread & acidiag rvread', detail: '`acidiag avread` outputs `clusterSize`, `operSize`, `active`, `health`, `chassisId`, and `applianceId` (`255` Health = `Fully Fit`). `acidiag rvread` inspects shard leader/follower consensus across all 32 data shards—every shard must show `1 leader + 2 replicas` (`state=1`) for full write redundancy.' },
      { term: 'Minority Read-Only Mode (1 of 3 Surviving) & Headless Resilience', detail: 'When `APIC-ALPHA-02` and `03` fail simultaneously, `APIC-ALPHA-01` enters **Read-Only Mode** to protect MIT consistency from split-brain divergence. Existing leaf/spine forwarding, `zoning-rule` TCAM, and BGP/COOP continue running, though **new VMM port-group provisioning (`VCENTER-ALPHA-01`) and REST/Ansible writes fail** until a second APIC returns.' },
      { term: 'Split Controller Recovery & Decommission / Recommission Safety', detail: 'Never randomly wipe an isolated APIC if a second controller might be holding newer commits. Recovering a failed member requires verifying which controllers still hold majority quorum (`avread`), repairing or decommissioning the dead appliance (`Remove` / `Commission` in Cluster view), and letting healthy shard leaders re-sync cleanly.' },
      { term: 'NTP Clock Skew & APIC SSD / Disk Space Exhaustion Risks', detail: 'APIC shard timestamps, X.509 fabric certificates, `aaaLogin` tokens, and `aaaModLR` ordering depend on tight **NTP synchronization** (`ntpq -p`). Likewise, unpruned `/data/techsupport` bundles or failing boot/NVMe SSDs cause APIC database stalls (`Data Layer` faults) and unexpected controller reboots.' }
    ],
    architectureDetails: [
      {
        term: '3-Node APIC Quorum & Minority Read-Only State Transitions',
        title: '3-Node APIC Quorum & Minority Read-Only State Transitions',
        detail: 'EuroForge `APIC-ALPHA-01/02/03` Quorum Matrix:\n```\n  [3/3 Healthy]  avread: Fully Fit (255)   -> Read-Write + Full 3-Replica Redundancy\n  [2/3 Degraded] avread: Data Layer Partial -> Read-Write (Quorum=2 intact; repair 3rd ASAP)\n  [1/3 Minority] avread: Minority Read-Only -> GUI/REST/VMM Writes BLOCKED!\n                                              * Leaf/Spine Data Plane STILL FORWARDS (Headless)\n  [0/3 Total Loss] APIC Unreachable        -> Leaf/Spine Data Plane STILL FORWARDS (Headless)\n```'
      },
      {
        term: 'Why Rebooting All 3 APICs Simultaneously Risk Database Split Recovery Delays',
        title: 'Why Rebooting All 3 APICs Simultaneously Risk Database Split Recovery Delays',
        detail: 'In power-loss scenarios where all 3 APICs shut down unevenly, controllers may boot with different shard commit epochs. Bringing controllers up sequentially while watching `acidiag avread` and `acidiag rvread` ensures the cluster elects consistent shard leaders rather than triggering manual split-brain recovery.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm `acidiag avread` reports `Fully Fit` (`health=255`), `ntpq -p` shows synced stratum (`*`), and `/data` disk usage is well below `80%` before starting any APIC upgrade or controller replacement. Operational Risk: Running **`acidiag touch clean`** or **`eraseconfig`** on two APICs simultaneously—or on the wrong surviving node holding the sole valid database replica—causes irreversible fabric policy loss.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Always maintain automated off-box encrypted **`configExportP`** backups on an external SFTP/SCP server over `mgmt:oob` (`10.250.0.0/24`). If an APIC appliance fails with an unrecoverable SSD fault while quorum is `2/3`, restore the failed node via RMA replacement and re-join (`recommission`) so the healthy `2/3` quorum re-hydrates its 32 shards automatically without manual config re-import.'
      }
    ],
    cliConfigs: [
      {
        title: 'APIC Controller: Verify Cluster Quorum (avread), Shard Replicas (rvread) & NTP Sync',
        label: 'APIC Controller: Verify Cluster Quorum (avread), Shard Replicas (rvread) & NTP Sync',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on APIC-ALPHA-01 — Read-only cluster health & time-sync audit
acidiag avread
acidiag rvread policymgr
ntpq -p`
      },
      {
        title: 'APIC Controller: Inspect Disk Utilization (/data), Techsupport Clutter & Data-Layer Faults',
        label: 'APIC Controller: Inspect Disk Utilization (/data), Techsupport Clutter & Data-Layer Faults',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on APIC-ALPHA-01 — Read-only storage & SSD/cluster fault checks
df -h /data /data/techsupport
moquery -c faultInst -f 'fault.Inst.code=="F1385" or fault.Inst.dn*"top/sys/ctrlr"'`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `acidiag avread` displays `clusterSize=3`, `operSize=3`, `active=yes`, and `health=(255) Fully Fit`; `acidiag rvread policymgr` shows 3 replicas per shard with 1 leader; `ntpq -p` confirms `*` synchronized peer and `df -h` confirms ample `/data` free space.',
    comparisonTable: {
      title: 'APIC Cluster Failure Scenarios & Operational Impact',
      headers: ['Cluster State', 'Quorum Met?', 'GUI/REST/VMM Writes', 'Leaf/Spine Data Plane', 'Correct Recovery Action'],
      rows: [
        ['`3/3` Healthy', 'Yes (`3/3`)', 'Permitted', 'Normal forwarding', 'Routine monitoring & off-box `configExportP`'],
        ['`2/3` Degraded', 'Yes (`2/3`)', 'Permitted', 'Normal forwarding', 'Diagnose/RMA failed APIC; verify `avread` on survivors'],
        ['`1/3` Minority', 'No (`1/3`)', 'Blocked (Read-Only)', 'Normal forwarding (Headless)', 'Restore 2nd healthy APIC to regain quorum; never force-wipe'],
        ['Clock Skew / `/data` Full', 'Unstable', 'Auth/TLS/Shard errors', 'Normal forwarding (until recovery)', 'Restore NTP sync (`ntpq -p`); purge stale `/data/techsupport`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'APIC-ALPHA-01 GUI loads in Read-Only mode with a banner warning of lost quorum; VCENTER-ALPHA-01 cannot push new DVS port-groups',
        causes: [
          '`APIC-ALPHA-02` and `APIC-ALPHA-03` both lost TEP connectivity or rebooted simultaneously, leaving `APIC-ALPHA-01` in `1/3` Minority Read-Only mode.',
          'Existing `TEN-PRODUCTION` workloads remain up, but MIT writes and VMM policy pushes are intentionally locked.'
        ],
        resolution: [
          'Run `acidiag avread` on `APIC-ALPHA-01` via OOB/CIMC console to confirm which peer controllers are unreachable (`active=no`).',
          'Restore power/fabric connectivity on `APIC-ALPHA-02` (or check `Node 112` leaf attachment) so quorum returns to `2/3` and `avread` exits Read-Only mode.'
        ]
      },
      {
        symptom: 'APIC-ALPHA-02 intermittently drops out of cluster quorum and GUI logins fail with token/certificate errors despite healthy TEP links',
        causes: [
          'Severe NTP clock skew on `APIC-ALPHA-02` breaks X.509 certificate validity windows, `aaaLogin` tokens, and intra-cluster consensus.',
          'Or `/data` storage on `APIC-ALPHA-02` reached 100% from unpruned `techsupport` archives or SSD failure, stalling local database writes.'
        ],
        resolution: [
          'Check `ntpq -p` and `df -h /data /data/techsupport` on all three APICs via SSH/CIMC.',
          'Fix NTP reachability (`mgmt:oob` contract allowing `UDP/123`), delete obsolete `/data/techsupport` bundles if disk is full, or RMA the controller if SMART/SSD faults persist.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing APIC Quorum (avread), Shard Leadership (rvread), NTP & Disk Health',
      objectives: [
        'Interpret `acidiag avread` and `acidiag rvread` outputs across a 3-node cluster.',
        'Verify NTP synchronization and `/data` disk headroom to prevent silent cluster degradation.'
      ],
      steps: [
        'Run `acidiag avread` on `APIC-ALPHA-01` and confirm `clusterSize=3`, `operSize=3`, and `health=255` (`Fully Fit`).',
        'Run `acidiag rvread policymgr` and verify every shard reports 3 replicas (`1 leader + 2 followers`).',
        'Verify `ntpq -p` synchronization and `df -h /data /data/techsupport` headroom before approving any maintenance.'
      ]
    },
    interviewQA: [
      {
        q: 'If `APIC-ALPHA-02` and `APIC-ALPHA-03` go offline simultaneously, what happens to `APIC-ALPHA-01` and to active `TEN-PRODUCTION` server traffic?',
        a: 'B1-B2: `APIC-ALPHA-01` enters Minority Read-Only mode so no configuration changes can be made, while all existing server traffic on the leaf and spine switches continues forwarding normally. Senior Detail: Because APIC is strictly out of the forwarding path, `ALPHA-LEAF-101..104` keep their `policyelem` state, `zoning-rule` TCAM, and BGP/COOP tables intact (**headless mode**). Meanwhile, `APIC-ALPHA-01` locks writes to prevent split-brain if `02`/`03` are merely partitioned rather than dead—meaning Ansible/Terraform writes and new `VCENTER-ALPHA-01` VMM port-groups pause until at least a second APIC rejoins quorum (`2/3`). Follow-up: What data-plane feature degrades during a prolonged total APIC outage? Dynamic VMM port-group creation and any APIC-driven Telemetry/API polling—never existing static L2/L3 forwarding.',
        difficulty: 'Foundation'
      },
      {
        q: 'What is the difference between `acidiag avread` and `acidiag rvread` during APIC cluster troubleshooting?',
        a: 'B1-B2: `avread` shows overall controller cluster membership and health, while `rvread` shows individual database shard leaders and replicas. Senior Detail: `acidiag avread` tells you whether all 3 appliances see each other over TEP (`clusterSize=3`, `operSize=3`, `health=255 Fully Fit`). `acidiag rvread` (or `acidiag rvread policymgr`) goes deeper into the 32 internal data shards to verify whether any shard lost its leader or is stuck syncing after a controller reboot. Follow-up: Should you start an APIC firmware upgrade if `avread` shows `operSize=2` or `rvread` shows converging shards? Never—wait until `avread` is `Fully Fit` (`255`).',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why can NTP clock drift or a full `/data/techsupport` partition mimic a network split-brain on an APIC cluster?',
        a: 'B1-B2: Bad clocks break security tokens and certificates, while a full disk stops the APIC database from writing updates—causing the node to fail health checks and drop from quorum. Senior Detail: APIC intra-cluster TLS, `aaaLogin` web tokens, and shard replication rely on accurate UTC time; a multi-minute skew makes peers reject connections or invalidate `aaaModLR` sequencing. Similarly, engineers generating repeated `on-demand` `techsupport` files locally without pruning can fill `/data`, crashing `svc_ifc_db` or `observer` processes on one controller. Follow-up: Which OOB port must `mgmt:oob` permit for NTP? `UDP/123`.',
        difficulty: 'Senior'
      },
      {
        q: 'Two APICs are unreachable during a rack power incident, and the single surviving `APIC-ALPHA-01` is read-only. Someone suggests wiping and rebuilding `APIC-ALPHA-02` as a fresh `clusterSize=1` node to recover faster. Why must you stop them?',
        a: 'B1-B2: Rebuilding `02` as a standalone cluster creates a second conflicting APIC database that cannot merge cleanly and risks overwriting production policies. Senior Detail: If `APIC-ALPHA-02` boots as a fresh empty `clusterSize=1` controller and connects to `Node 112` on `Infra VLAN 3967`, it introduces competing APIC identity/policy authority into the same fabric. The right procedure is to recover `APIC-ALPHA-02` hardware or cleanly decommission/recommission it into the existing `APIC-ALPHA-01` fabric (once `01` and `03` or `02` restore `2/3` quorum), never to spawn a rogue `clusterSize=1` island. Follow-up: What is your ultimate safety net if all 3 APICs suffer simultaneous storage failure? Scheduled encrypted off-box `configExportP` backups.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco APIC Basic Configuration Guide, Release 6.0(x)', url: REFS.apicBasicConfig60 }
    ]
  });

  // =========================================================================
  // 7. aci5d3-ops-config-drift-snapshots-compare
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'aci5d3-ops-config-drift-snapshots-compare',
    title: 'Detecting Configuration Drift Across Tenants/Access Policies, APIC Snapshot Diffs & Backup Hygiene',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Eliminate undocumented GUI hotfixes and NDO/IaC divergence in EuroForge DC-ALPHA using APIC Snapshot Diffs, aaaModLR change-attribution, and encrypted off-box configExportP schedules.',
    tags: ['Config Drift', 'Snapshot Diff', 'configExportP', 'Backup Hygiene', 'NDO', 'GitOps'],
    overview: 'In multi-team ACI operations, **configuration drift** emerges when emergency GUI edits bypass Terraform/Ansible pipelines, when **`NDO-CLUSTER-01`** stretched schemas diverge from local APIC hotfixes, or when identical access policies (`IPG-VPC-SRV-LACP` vs a hastily cloned `IPG-HOTFIX`) accumulate across `Node 111..116`. Detecting drift before a maintenance window requires combining **APIC Snapshot Diffs (`configSnapshot`)** with **`aaaModLR` trigger auditing (`trig="gui"` vs `trig="rest"`)** and enforcing encrypted off-box **`configExportP`** backup hygiene.',
    keyConcepts: [
      { term: 'Three Sources of ACI Configuration Drift', detail: 'Drift enters `DC-ALPHA` through: (1) Out-of-band GUI hotfixes during incidents (`trig="gui"`), (2) Local edits to `NDO-CLUSTER-01`-managed objects (`TEN-PRODUCTION` stretched templates), and (3) Orphaned Access Policies (`SWP`/`IFP`/`IPG` duplicates) left behind after migrations.' },
      { term: 'Pre-Change & Post-Change APIC Snapshot Diffs', detail: 'Taking an on-demand `configSnapshot` before every CAB change lets engineers run APIC’s **Snapshot Diff** (`configSnapshot` comparison) to inspect exact added, modified, or deleted MOs—catching parallel changes made by other teams or `NDO-CLUSTER-01` before ever considering a rollback.' },
      { term: 'Encrypted Off-Box Backup Hygiene (`configExportP`)', detail: 'Local APIC `configSnapshot` files stay on the controller cluster and do not protect against catastrophic multi-APIC storage loss. Production hygiene requires scheduled **`configExportP`** (`format="json"` or `xml`, **AES passphrase encrypted** so AAA/BGP/SNMP secrets are preserved and protected) exported over `mgmt:oob` (`10.250.0.0/24`) to an external SCP/SFTP vault.' },
      { term: 'Snapshot Retention Pruning vs Storage Exhaustion', detail: 'Leaving hundreds of unpruned local `configSnapshot` archives on APIC degrades backup performance and consumes controller storage. Enforce bounded retention (`maxSnapshotCount` / scheduled cleanup) while keeping long-term compliance archives off-box in Git or encrypted SFTP.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Drift Detection & Encrypted Backup Workflow',
        title: 'EuroForge Drift Detection & Encrypted Backup Workflow',
        detail: 'Closing the Loop Between Live APIC MIT, Git/IaC & Off-Box Vault:\n```\n  [Daily Scheduled configExportP (AES Encrypted)] --mgmt:oob SFTP--> [EuroForge Backup Vault]\n\n  [Live APIC MIT] <---(1) Snapshot Diff---> [Pre-Change Baseline Snapshot]\n        |\n        +---(2) aaaModLR Audit (trig=="gui" on IaC/NDO-managed Tenant)\n        |\n        +---(3) terraform plan / ansible --check ---> Highlights Exact Drifted Attributes\n```'
      },
      {
        term: 'Why Unencrypted Export Strips Sensitive Attributes (`globalAesPassphrase`)',
        title: 'Why Unencrypted Export Strips Sensitive Attributes (`globalAesPassphrase`)',
        detail: 'Without `configGlobalAesPassphrase` (or export-level encryption), APIC strips or masks passwords, BGP MD5 keys, SNMP community strings, and private PKI keys (`pkiKeyRing`) from backups. Restoring an unencrypted backup onto an RMA cluster silently breaks eBGP `L3OUT-WAN-BGP` auth and TACACS+ logins—making AES encryption mandatory for disaster recovery.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify the AES export passphrase is stored in EuroForge’s enterprise password vault (`PAM`) and test restoring an encrypted export in an isolated lab/staging verification before relying on it for DR. Operational Risk: Running an automated Terraform `apply` or NDO `Deploy` over manually drifted `TEN-PRODUCTION` objects without checking a diff first can **destroy** manually added emergency static paths (`fvRsPathAtt`) or contracts (`CON-WEB-TO-APP`).'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If a Snapshot Diff exposes unintended drift during a change window, export the drifted MO subtree via REST `GET` to preserve forensic state, then apply either a surgical JSON correction or a tenant-scoped `configRollbackP` (`TEN-DEVELOPMENT`) while leaving sibling tenants untouched.'
      }
    ],
    cliConfigs: [
      {
        title: 'APIC Controller: Audit Existing Snapshots, Export Policies & Out-of-Band GUI Drift (aaaModLR)',
        label: 'APIC Controller: Audit Existing Snapshots, Export Policies & Out-of-Band GUI Drift (aaaModLR)',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on APIC-ALPHA-01 — Read-only backup & drift audit
moquery -c configSnapshot
moquery -c configExportP
moquery -c aaaModLR -f 'aaa.ModLR.trig=="gui" and aaa.ModLR.affected*"TEN-PRODUCTION"' -x page=0 page-size=15`
      },
      {
        title: 'Automation Workstation: Pull JSON Snapshot & Diff Against Git Baseline (Read-Only)',
        label: 'Automation Workstation: Pull JSON Snapshot & Diff Against Git Baseline (Read-Only)',
        platform: PLAT_AUTO,
        code: `# Simulated evidence (Device tested: 0)
# Export live TEN-PRODUCTION subtree via read-only REST GET and diff against Git golden baseline
curl -sk -b cookies.txt "https://10.250.0.11/api/node/mo/uni/tn-TEN-PRODUCTION.json?rsp-subtree=full" | jq -S . > /tmp/live-ten-prod.json
diff -u git-baselines/ten-production.json /tmp/live-ten-prod.json`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `configSnapshot` and `configExportP` list active local snapshots and scheduled AES-encrypted off-box exports; `aaaModLR` highlights any manual `trig=="gui"` edits inside `TEN-PRODUCTION`; `jq -S` + `diff -u` pinpoints exact attribute or child MO drift against the Git baseline.',
    comparisonTable: {
      title: 'ACI Drift Detection & Backup Mechanisms Compared',
      headers: ['Mechanism', 'Storage Location', 'Captures Secrets/Keys?', 'Best Operational Use Case'],
      rows: [
        ['`configSnapshot`', 'Local APIC cluster', 'Yes (internal MIT state)', 'Fast pre-change / post-change Snapshot Diff and scoped rollback'],
        ['`configExportP` (Encrypted)', 'External SCP/SFTP (`mgmt:oob`)', 'Yes (with AES passphrase)', 'Disaster recovery & long-term compliance archiving'],
        ['`configExportP` (Unencrypted)', 'External SCP/SFTP', 'No (passwords/keys stripped)', 'Non-sensitive topology inspection only—unfit for full DR'],
        ['REST `GET` + Git `diff`', 'Git repository / CI runner', 'Read-only config JSON/XML', 'Detecting IaC/GUI drift across `TEN-PRODUCTION` & Access Policies']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After restoring an APIC cluster from an external backup, BGP peering on L3OUT-WAN-BGP and TACACS+ logins fail',
        causes: [
          'The scheduled `configExportP` policy lacked `AES` passphrase encryption (`configGlobalAesPassphrase`), so APIC stripped BGP MD5 passwords, TACACS+ shared secrets, and PKI private keys during export.',
          'All logical EPGs restored cleanly, but secret-bearing objects came back blank.'
        ],
        resolution: [
          'Re-configure `configExportP` with a strong AES passphrase recorded in EuroForge PAM and verify a test export includes encrypted secret fields.',
          'Manually re-enter the missing `L3OUT-WAN-BGP` peer password and TACACS+ key to restore immediate authentication.'
        ]
      },
      {
        symptom: 'A Terraform `plan` against TEN-PRODUCTION proposes deleting three static path bindings (`fvRsPathAtt`) that are actively carrying ERP traffic',
        causes: [
          'During an earlier P1 incident, an engineer added three `fvRsPathAtt` bindings manually via APIC GUI (`trig="gui"`), creating out-of-band configuration drift outside `terraform.tfstate`.',
          'Terraform now treats those live bindings as unmanaged drift and plans to prune them back to match HCL code.'
        ],
        resolution: [
          'Query `moquery -c aaaModLR -f \'aaa.ModLR.trig=="gui"\'` to confirm who added the bindings and validate they are required in production.',
          'Import the live `fvRsPathAtt` resources into `terraform.tfstate` (`terraform import`) and codify them in HCL before running `terraform apply`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing Config Drift via aaaModLR, Snapshot Diff & Canonical JSON Comparison',
      objectives: [
        'Identify out-of-band `trig=="gui"` changes in a policy-managed tenant.',
        'Validate `configExportP` AES encryption and canonical `jq -S` JSON diffing.'
      ],
      steps: [
        'Verify `moquery -c configExportP` and confirm AES encryption and external OOB destination reachability.',
        'Query `moquery -c aaaModLR -f \'aaa.ModLR.trig=="gui"\'` to audit recent manual GUI changes.',
        'Run a read-only REST `GET` of `uni/tn-TEN-PRODUCTION.json?rsp-subtree=full`, sort keys with `jq -S`, and compare against a reference JSON baseline.'
      ]
    },
    interviewQA: [
      {
        q: 'What is the difference between an APIC `configSnapshot` and a `configExportP` backup, and why do you need both?',
        a: 'B1-B2: `configSnapshot` stays on the APIC cluster for quick Snapshot Diffs and rollbacks, while `configExportP` sends encrypted backups off-box to a remote server for disaster recovery. Senior Detail: Local `configSnapshot` files are ideal before any CAB change because APIC lets you compare two snapshots side by side (`Snapshot Diff`) and execute a tenant-scoped `configRollbackP`. However, if all 3 APICs suffer simultaneous hardware/rack loss, local snapshots die with them—so scheduled AES-encrypted `configExportP` exports over `mgmt:oob` to an external SFTP server are mandatory. Follow-up: What happens if you omit AES encryption on `configExportP`? APIC omits passwords, BGP keys, and PKI private keys.',
        difficulty: 'Foundation'
      },
      {
        q: 'How do you quickly detect whether someone bypassed Ansible/Terraform and made an emergency GUI change to `TEN-PRODUCTION`?',
        a: 'B1-B2: Check `aaaModLR` filtered by `trig=="gui"` or run a read-only `ansible-playbook --check` / `terraform plan` to see pending drift. Senior Detail: Querying `moquery -c aaaModLR -f \'aaa.ModLR.trig=="gui" and aaa.ModLR.affected*"TEN-PRODUCTION"\'` immediately exposes human GUI logins, timestamps, and `changeSet` diffs. Pairing that with `terraform plan` or a REST `GET` JSON diff against Git catches both recent and older manual drift before automation overwrites live paths. Follow-up: Should you immediately run `terraform apply` to "fix" drift? No—first verify whether the emergency GUI edit is keeping production online, then import/codify it first.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why can `NDO-CLUSTER-01` Multi-Site deployments suffer dangerous configuration drift if local APIC admins edit stretched templates directly?',
        a: 'B1-B2: Local APIC edits on NDO-managed objects put the fabric out of sync with NDO, so the next NDO template deploy can unexpectedly overwrite or delete the local change. Senior Detail: In EuroForge `DC-ALPHA` + `DC-BETA` + `DR-GAMMA`, `NDO-CLUSTER-01` (`10.250.0.50`) owns stretched schemas (`TEN-PRODUCTION` / `VRF-PROD` / global contracts). If a local engineer modifies a stretched EPG contract directly on `APIC-ALPHA-01`, `APIC-ALPHA-01` accepts the change—creating split intent where NDO still holds the old schema and later pushes revert it. Follow-up: How do you prevent accidental local edits to NDO-owned objects? Restrict local RBAC permissions or enforce strict operational guardrails (`ndo-*` naming conventions and `aaaModLR` alerts on non-NDO `user` writes).',
        difficulty: 'Senior'
      },
      {
        q: 'An engineer proposes running a global `configRollbackP` to last month’s snapshot to clean up accumulated configuration drift across `TEN-DEVELOPMENT`. Why is that the wrong tool?',
        a: 'B1-B2: A global rollback reverts every tenant, access policy, and management setting across the whole fabric—destroying weeks of valid production changes. Senior Detail: Even a tenant-scoped `configRollbackP` on `TEN-DEVELOPMENT` would wipe all legitimate work done in `TEN-DEVELOPMENT` over the past month. Cleaning up stale drift requires running a **Snapshot Diff** or Git JSON diff to catalog obsolete objects (`fvAEPg`, unused `fvRsPathAtt`), validating zero active traffic (`show endpoint`), and surgically deleting only the confirmed orphaned MOs inside a scheduled change window. Follow-up: Should you take a fresh `configSnapshot` before deleting stale drift? Always—it provides an instant recovery anchor.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC System Management Configuration Guide, Release 6.0(x)', url: REFS.apicSysMgmt60 },
      { label: 'Cisco APIC Basic Configuration Guide, Release 6.0(x)', url: REFS.apicBasicConfig60 }
    ]
  });

  // =========================================================================
  // 8. aci5d3-ops-rest-api-queries-json-xml
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'aci5d3-ops-rest-api-queries-json-xml',
    title: 'APIC REST API Automation (GET MO/Class Queries, query-target-filter, rsp-subtree=full, JSON vs XML & Offline Fixtures)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Build safe, predictable APIC REST API query pipelines using class and MO endpoints, query-target-filter expressions, JSON vs XML payload semantics, and offline JSON fixture unit tests.',
    tags: ['REST API', 'JSON', 'XML', 'query-target-filter', 'rsp-subtree', 'Offline Fixtures'],
    overview: 'Every APIC GUI click, `moquery` call, and Ansible/Terraform task compiles down to **HTTPS REST API** operations against the MIT. For read-only operational audits and automation pipelines, mastering `/api/node/class/<class>.json` and `/api/node/mo/<dn>.json` with precise scoping (`query-target`, `query-target-filter`, `rsp-subtree`, `rsp-subtree-include`, `order-by`, `page-size`) keeps controller CPU load low and scripts deterministic. Crucially, EuroForge automation engineers validate parsers against **offline JSON fixtures** (`tests/fixtures/*.json`, `Device tested: 0`) in CI before executing against live `APIC-ALPHA-01`.',
    keyConcepts: [
      { term: 'Class Queries (/api/node/class) vs Distinguished Name Queries (/api/node/mo)', detail: 'Class queries (`/api/node/class/faultInst.json`) retrieve all instances of an MO class across the MIT, whereas MO queries (`/api/node/mo/uni/tn-TEN-PRODUCTION.json`) target one exact DN subtree—far faster and safer for scoped tenant operations.' },
      { term: 'Precision Query Parameters (query-target, query-target-filter, rsp-subtree)', detail: 'Combine `query-target=subtree` (descendants) or `children` (direct children) with `query-target-filter=and(eq(faultInst.lc,"raised"),ne(faultInst.severity,"cleared"))`. Use `rsp-subtree=full` sparingly on scoped tenant MOs (never on `/api/node/mo/uni.json`) and append `rsp-subtree-include=faults,health` when collecting operational telemetry.' },
      { term: 'JSON (`imdata` Array) vs XML (`imdata` Elements) Trade-offs', detail: 'JSON wraps results in `{"totalCount":"...","imdata":[{"fvAEPg":{"attributes":{...},"children":[...]}}]}`—native to Python `dicts`, `jq`, and CI fixtures. XML (`<imdata><fvAEPg .../></imdata>`) remains common in legacy APIC `configSnapshot` exports and strict XSD/XPath tooling, so parsers must match endpoint extension (`.json` vs `.xml`).' },
      { term: 'Offline Fixture Testing Before Live APIC Execution', detail: 'Never test regex or JSON traversal bugs directly against `APIC-ALPHA-01`. Save sanitized `imdata` responses into offline fixture files (`fixtures/faultInst_sample.json`) and validate `pytest`/`unittest` edge cases (empty `imdata: []`, missing `children` key, `totalCount: "0"`) offline first (`Device tested: 0`).' }
    ],
    architectureDetails: [
      {
        term: 'APIC REST API Query Scoping & Offline CI Validation Pipeline',
        title: 'APIC REST API Query Scoping & Offline CI Validation Pipeline',
        detail: 'Safe Query Engineering Flow (`Automation Workstation` -> `APIC-ALPHA-01`):\n```\n[1. Offline Unit Test]  tests/fixtures/apic_ten_prod.json --> pytest parser (0 live APIC calls)\n           |\n[2. Authenticate]      POST /api/aaaLogin.json -> APIC-token cookie (refresh < 600s)\n           |\n[3. Scoped GET]        GET /api/node/mo/uni/tn-TEN-PRODUCTION.json\n                           ?query-target=subtree&target-subtree-class=fvAEPg\n                           &rsp-subtree-include=health,faults&page-size=100\n           |\n[4. Logout]            POST /api/aaaLogout.json (clean session teardown)\n```'
      },
      {
        term: 'Why Unscoped `rsp-subtree=full` on `uni` Threatens APIC Performance',
        title: 'Why Unscoped `rsp-subtree=full` on `uni` Threatens APIC Performance',
        detail: 'Requesting `/api/node/mo/uni.json?rsp-subtree=full` forces `nginx` and `policyMgr` to serialize tens of thousands of tenant, access, and operational MOs in a single response—spiking controller memory and timing out HTTPS calls. Always constrain scope via `target-subtree-class`, `query-target-filter`, and `page` / `page-size` pagination.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always test `GET` URLs with read-only RBAC credentials and verify TLS certificate trust (`verify=True` with EuroForge internal CA) on the Automation Workstation before running scheduled polls. Operational Risk: Leaving unthrottled polling loops (e.g., querying `faultInst` every 1 second without `page-size` or `aaaLogout`) exhausts APIC `aaa` active user session slots and degrades GUI responsiveness.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Read-only `GET` queries mutate zero MIT state; if an automated polling script triggers high APIC `nginx`/CPU load or hits session limits, immediately stop the cron/CI job on the Automation Workstation, revoke or log out stale REST sessions (`aaaLogout`), and re-test against offline JSON fixtures with `page-size` and backoff.'
      }
    ],
    cliConfigs: [
      {
        title: 'Automation Workstation: Scoped APIC REST GET Queries (JSON vs XML & Pagination)',
        label: 'Automation Workstation: Scoped APIC REST GET Queries (JSON vs XML & Pagination)',
        platform: PLAT_AUTO,
        code: `# Simulated evidence (Device tested: 0)
# 1) Authenticate & store APIC-cookie over OOB (10.250.0.11)
curl -sk -c apic_cookies.txt -X POST https://10.250.0.11/api/aaaLogin.json \
  -d '{"aaaUser":{"attributes":{"name":"ops-ro","pwd":"<VAULT_SECRET>"}}}'

# 2) Scoped class query: active raised faults only, paginated
curl -sk -b apic_cookies.txt \
  "https://10.250.0.11/api/node/class/faultInst.json?query-target-filter=eq(faultInst.lc,%22raised%22)&order-by=faultInst.created|desc&page=0&page-size=50"

# 3) Scoped MO query in XML format for TEN-PRODUCTION EPGs + health
curl -sk -b apic_cookies.txt \
  "https://10.250.0.11/api/node/mo/uni/tn-TEN-PRODUCTION.xml?query-target=subtree&target-subtree-class=fvAEPg&rsp-subtree-include=health"`
      },
      {
        title: 'Automation Workstation: Offline Python Fixture Test for APIC imdata JSON Parsing',
        label: 'Automation Workstation: Offline Python Fixture Test for APIC imdata JSON Parsing',
        platform: PLAT_AUTO,
        code: `# Simulated evidence (Device tested: 0)
# Offline Python 3.11+ parser & fixture verification (zero live APIC connection)
import json
from pathlib import Path

def extract_raised_fault_codes(payload: dict) -> list[str]:
    codes = []
    for item in payload.get("imdata", []):
        attrs = item.get("faultInst", {}).get("attributes", {})
        if attrs.get("lc") == "raised":
            codes.append(attrs.get("code", "UNKNOWN"))
    return codes

fixture = json.loads(Path("tests/fixtures/apic_faults.json").read_text(encoding="utf-8"))
assert isinstance(extract_raised_fault_codes(fixture), list)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): The scoped `GET` returns paginated `imdata` JSON/XML containing only `lc="raised"` faults or `TEN-PRODUCTION` EPGs with `healthInst` children; the offline Python fixture test verifies `imdata` edge-case handling (`missing children`, `empty imdata`) cleanly without touching `APIC-ALPHA-01`.',
    comparisonTable: {
      title: 'APIC REST Query Modifiers & Format Comparison',
      headers: ['Parameter / Format', 'Behavior / Output Structure', 'Controller Cost', 'Recommended Practice'],
      rows: [
        ['`query-target=self`', 'Returns only the target MO attributes', 'Minimal', 'Default for single-object existence/state checks'],
        ['`query-target=subtree`', 'Returns target MO and descendants', 'Medium–High', 'Pair with `target-subtree-class` and `page-size`'],
        ['`rsp-subtree=full`', 'Embeds full nested child hierarchy', 'High on broad DNs', 'Restrict to single tenant/AP/BD DNs—never on `uni`'],
        ['`.json` vs `.xml`', '`imdata` dict list vs XML element tree', 'Comparable', 'Use `.json` for Python/CI fixtures; `.xml` for legacy diffs']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A Python APIC telemetry script crashes with KeyError: "children" when querying EPG health on TEN-DEVELOPMENT',
        causes: [
          'In APIC `.json` responses, MOs with zero child objects omit the `"children"` key completely instead of returning `"children": []`.',
          'The script was only tested against a mocked happy-path fixture where every `fvAEPg` had child objects.'
        ],
        resolution: [
          'Use safe dictionary access (`item["fvAEPg"].get("children", [])`) across all JSON traversals.',
          'Add an offline fixture test case (`epg_no_children.json`) to CI so empty-children and `totalCount="0"` payloads are caught before deployment.'
        ]
      },
      {
        symptom: 'Long-running REST audit script succeeds for 8 minutes, then suddenly fails every subsequent GET with HTTP 403 Forbidden',
        causes: [
          'Default APIC `aaaLogin` web tokens expire after 600 seconds (`10 minutes`) if not refreshed via `/api/aaaRefresh.json`.',
          'Or the script reused an expired cookie without re-authenticating.'
        ],
        resolution: [
          'Call `GET /api/aaaRefresh.json` before the `refreshTimeoutSeconds` window expires (typically every 300–450 seconds) or handle `403` with bounded re-login + `aaaLogout` cleanup.',
          'Configure `page-size` pagination so large audits complete well inside token lifetime.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Building Paginated APIC REST Queries & Offline Python imdata Fixture Tests',
      objectives: [
        'Construct URL-safe `query-target-filter`, `target-subtree-class`, and `rsp-subtree-include` queries.',
        'Validate JSON parsing logic offline against synthetic `imdata` fixtures (`Device tested: 0`).'
      ],
      steps: [
        'Inspect the JSON structure of `imdata` returned by `/api/node/class/faultInst.json` vs `/api/node/mo/uni/tn-TEN-PRODUCTION.json?rsp-subtree=full`.',
        'Create an offline fixture file containing one raised `faultInst`, one `retaining` `faultInst`, and one MO without a `"children"` key.',
        'Run a Python `unittest`/`pytest` check verifying your parser extracts only `lc="raised"` records without `KeyError`.'
      ]
    },
    interviewQA: [
      {
        q: 'What is the practical difference between `/api/node/class/fvAEPg.json` and `/api/node/mo/uni/tn-TEN-PRODUCTION.json?query-target=subtree&target-subtree-class=fvAEPg`?',
        a: 'B1-B2: The class query fetches every EPG across all tenants in the fabric, while the MO subtree query fetches only the EPGs inside `TEN-PRODUCTION`. Senior Detail: Scoped `/api/node/mo/...` queries reduce APIC serialization overhead, eliminate the need for client-side tenant DN filtering, and avoid accidentally reading or mutating `TEN-DEVELOPMENT` or `common` EPGs. Adding `page=0&page-size=100` prevents timeouts on large multi-tenant fabrics. Follow-up: What does `rsp-subtree-include=faults,health` add to that query? It appends active `faultInst`/`faultDelegate` and `healthInst` child objects directly inside the response.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why do Python APIC scripts frequently fail in production with `KeyError: "children"` or token `403` errors even when initial tests passed?',
        a: 'B1-B2: APIC omits the `"children"` key when an object has no children, and login tokens expire after 10 minutes unless refreshed. Senior Detail: First, APIC’s JSON serializer omits `"children"` rather than emitting an empty list, so `obj["children"]` breaks on newly created EPGs lacking paths or faults—`.get("children", [])` is mandatory. Second, `aaaLogin` tokens default to `600s` lifetime (`refreshTimeoutSeconds`), so scripts exceeding 10 minutes must invoke `/api/aaaRefresh.json` proactively. Follow-up: How do you catch the `"children"` omission bug without a live APIC? Write offline `pytest` fixtures explicitly testing MOs with zero children and `imdata: []`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Explain the performance risk of `GET /api/node/mo/uni.json?rsp-subtree=full` and how you replace it safely.',
        a: 'B1-B2: Running `rsp-subtree=full` on the root `uni` tree forces APIC to dump almost the entire fabric configuration at once, overloading controller memory and timing out. Senior Detail: In large fabrics like `DC-ALPHA` + `DC-BETA`, `uni` contains tens of thousands of tenant, VMM, and access MOs. Instead, scope to a specific DN (`uni/tn-TEN-PRODUCTION`), restrict `target-subtree-class` (e.g., `fvBD,fvSubnet`), use `rsp-subtree=children` when only direct children are needed, and paginate with `page` + `page-size`. Follow-up: What happens if a script opens 50 concurrent REST sessions without calling `aaaLogout`? It can exhaust per-user or system `aaa` session limits until timeouts expire.',
        difficulty: 'Senior'
      },
      {
        q: 'How do you design an offline CI verification suite for EuroForge ACI REST automation when CI runners have zero network access to `APIC-ALPHA-01`?',
        a: 'B1-B2: Store sanitized sample JSON responses from APIC as local test fixtures and run unit tests against your parser and payload builders offline. Senior Detail: Decouple transport (`requests.Session` / `aaaLogin`) from business logic (parsing `imdata`, validating `fvSubnet` flags, building deterministic `status="created,modified"` payloads). CI runs `pytest` with mocked HTTP responses (`responses` or `unittest.mock`) loading `tests/fixtures/*.json`—asserting schema accuracy, missing-key resilience, and zero unintended `"status": "deleted"` flags before human CAB approval executes against `APIC-ALPHA-01`. Follow-up: What sensitive fields must be scrubbed from committed JSON fixtures? Real passwords, session tokens, private keys, and production host secrets.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC REST API Configuration Procedures', url: REFS.apicRestGuide },
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 }
    ]
  });

  // =========================================================================
  // 9. aci5d3-ops-python-ansible-terraform-iac
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'aci5d3-ops-python-ansible-terraform-iac',
    title: 'Enterprise ACI IaC: Python SDK/Requests Patterns, Ansible cisco.aci vs Terraform CiscoDevNet/aci State Ownership Boundaries',
    level: 'Expert',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Choose the right automation tool per ACI domain in EuroForge DC-ALPHA and enforce strict MO state ownership boundaries across Python, Ansible cisco.aci, Terraform CiscoDevNet/aci, and NDO.',
    tags: ['Python', 'Ansible', 'cisco.aci', 'Terraform', 'State Ownership', 'IaC'],
    overview: 'Automating Cisco ACI fails catastrophically not from syntax errors, but from **split-ownership collisions**—such as Terraform managing `fvTenant TEN-PRODUCTION`, Ansible pushing `fvAEPg` contracts inside it, and `NDO-CLUSTER-01` overriding stretched schemas. Understanding where **raw Python `requests`**, **Ansible `cisco.aci`** (stateless declarative modules with `aci_rest` fallback), and **Terraform `CiscoDevNet/aci`** (`terraform.tfstate` lifecycle ownership) shine—and drawing hard **MO ownership boundaries**—prevents silent deletion of live `TEN-PRODUCTION` workloads.',
    keyConcepts: [
      { term: 'Python `requests` / SDK Patterns (Audits, Telemetry & Custom Workflows)', detail: 'Python `requests.Session` excels at **read-only audits** (drift checks, TCAM capacity reports, `faultInst` Slack/SIEM enrichment), pre-change validation, and custom batch operations—without maintaining heavy external state files. Avoid legacy unmaintained SDK wrappers when simple REST JSON over `requests` gives transparent control over timeouts and `aaaRefresh`.' },
      { term: 'Ansible `cisco.aci` Collection (Stateless Task Idempotency & Day-2 Ops)', detail: 'Ansible `cisco.aci` (`aci_tenant`, `aci_bd`, `aci_epg`, `aci_epg_to_contract`, `aci_rest`) queries live APIC MOs on every run and pushes deltas idempotently (`state: present` vs `absent`). Because Ansible has **no persistent local statefile**, it tolerates brownfield coexistence cleanly and supports `--check --diff` dry runs before CAB windows.' },
      { term: 'Terraform `CiscoDevNet/aci` Provider (Strict Lifecycle & State Graph)', detail: 'Terraform tracks every provisioned MO inside `terraform.tfstate`, computing dependency graphs (`aci_tenant` -> `aci_vrf` -> `aci_bridge_domain` -> `aci_application_epg`) and automatically **deleting** any resource removed from `.tf` files. That power demands strict isolation (`prevent_destroy = true` on `TEN-PRODUCTION` VRF/BDs) and remote state locking.' },
      { term: 'Golden Rule: Single Source of Truth per MO Subtree', detail: 'Never let two tools own the same MO or parent-child lifecycle. In EuroForge: **Terraform** (or **NDO**) owns greenfield tenant/VRF/BD/Access foundations (`TEN-DEVELOPMENT`), **Ansible `cisco.aci`** handles Day-2 port bindings and repeatable operational runbooks, and **Python** runs read-only compliance verification.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge IaC State Ownership Matrix Across Fabric Layers',
        title: 'EuroForge IaC State Ownership Matrix Across Fabric Layers',
        detail: 'Cleanly Partitioning Ownership (`APIC-ALPHA-01` MIT):\n```\n  [NDO-CLUSTER-01]          --> Owns Multi-Site Stretched Tenants/VRFs/Global Contracts\n  [Terraform CiscoDevNet]   --> Owns Local Greenfield Tenant Core (TEN-DEVELOPMENT, VRF-DEV)\n  [Ansible cisco.aci]       --> Owns Day-2 Static Port Bindings / Maintenance Groups (state: present)\n  [Python requests (RO)]    --> Audits faultInst, eqptcapacity, aaaModLR & JSON Drift (Read-Only)\n  * RULE: Zero overlapping MO ownership between Terraform .tfstate and NDO/Ansible!\n```'
      },
      {
        term: 'The Terraform `status="deleted"` & Parent-Resource Blast Radius Trap',
        title: 'The Terraform `status="deleted"` & Parent-Resource Blast Radius Trap',
        detail: 'If Terraform creates `aci_application_epg` or `aci_epg_to_domain` and a second script modifies or deletes attributes out-of-band, `terraform apply` forces reconciliation—and renaming a Terraform resource block without `moved {}` triggers a **destroy-then-recreate**, momentarily dropping `EPG-APP` `fvRsPathAtt` and `zoning-rule` entries in hardware TCAM!'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always run `terraform plan` (inspecting for `-/+ destroy and then create replacement` or `- destroy`) or `ansible-playbook --check --diff`, and capture an APIC `configSnapshot` before applying any IaC run. Operational Risk: Running Terraform against a brownfield `TEN-PRODUCTION` managed by `NDO-CLUSTER-01` or manual GUI without importing existing MOs or partitioning state can delete `VRF-PROD` or `BD-WEB-101`.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Never delete a broken Terraform resource manually inside APIC GUI while state exists; instead revert the Git commit, run `terraform plan` to confirm exact recovery delta, or restore the pre-change APIC `configSnapshot` (`configRollbackP` scoped to the affected tenant) and `terraform refresh` / `import` state afterward.'
      }
    ],
    cliConfigs: [
      {
        title: 'Automation Workstation: Ansible cisco.aci Idempotent Dry-Run (--check --diff) for Static Port Binding',
        label: 'Automation Workstation: Ansible cisco.aci Idempotent Dry-Run (--check --diff) for Static Port Binding',
        platform: PLAT_AUTO,
        code: `# Simulated evidence (Device tested: 0)
# playbook: epg_static_path.yml (state: present, idempotent Day-2 runbook)
# ---
# - name: Bind EPG-WEB vlan-101 on ALPHA-LEAF-103 Eth1/5
#   cisco.aci.aci_static_binding_to_epg:
#     host: "{{ apic_host }}"
#     username: "{{ apic_user }}"
#     private_key: "{{ apic_cert_key }}"
#     tenant: TEN-PRODUCTION
#     ap: AP-ERP-3TIER
#     epg: EPG-WEB
#     encap_id: 101
#     interface_mode: untagged
#     pod_id: 1
#     leafs: 113
#     interface: eth1/5
#     state: present
ansible-playbook -i inventory.yml epg_static_path.yml --check --diff`
      },
      {
        title: 'Automation Workstation: Terraform CiscoDevNet/aci Plan Check with prevent_destroy Guardrail',
        label: 'Automation Workstation: Terraform CiscoDevNet/aci Plan Check with prevent_destroy Guardrail',
        platform: PLAT_AUTO,
        code: `# Simulated evidence (Device tested: 0)
# main.tf excerpt — lifecycle guardrails on critical VRF/BD objects
# resource "aci_vrf" "vrf_dev" {
#   tenant_dn   = aci_tenant.ten_dev.id
#   name        = "VRF-DEV"
#   pc_enf_pref = "enforced"
#   lifecycle { prevent_destroy = true }
# }
terraform init -backend=true
terraform plan -out=tfplan.binary`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `ansible-playbook --check --diff` previews the exact `fvRsPathAtt` delta for `Node 113 Eth1/5` without mutating `APIC-ALPHA-01`; `terraform plan` verifies zero unintended `- destroy` or `-/+ replace` actions against `VRF-DEV` before CAB execution.',
    comparisonTable: {
      title: 'Python vs Ansible cisco.aci vs Terraform CiscoDevNet/aci',
      headers: ['Dimension', 'Python `requests`', 'Ansible `cisco.aci`', 'Terraform `CiscoDevNet/aci`'],
      rows: [
        ['State Model', 'Stateless (custom code)', 'Stateless (live APIC query per task)', 'Stateful (`terraform.tfstate` graph)'],
        ['Brownfield Tolerance', 'High (targeted `GET`/`POST`)', 'High (touches only declared MOs)', 'Low without `terraform import` / data sources'],
        ['Dry-Run Preview', 'Custom read-only script logic', '`--check --diff` built-in', '`terraform plan` full dependency diff'],
        ['Ideal EuroForge Role', 'Audits, drift reports, telemetry', 'Day-2 port bindings, GIR/maintenance ops', 'Greenfield tenant/BD/access foundations']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Running `terraform apply` to add a new EPG in TEN-DEVELOPMENT proposes destroying and recreating `BD-DEV-201`',
        causes: [
          'The HCL resource identifier was renamed (e.g., `aci_bridge_domain.bd_201` -> `aci_bridge_domain.bd_dev`) without a Terraform `moved {}` block, or an immutable attribute/parent DN changed.',
          'Without `prevent_destroy = true`, Terraform will delete `BD-DEV-201` and drop all active endpoints during apply.'
        ],
        resolution: [
          'Halt immediately—never approve a `terraform plan` showing `-/+` or `- destroy` on live Bridge Domains or VRFs.',
          'Add a `moved { from = ... to = ... }` block (or `terraform state mv`), set `lifecycle { prevent_destroy = true }` on core `fvTenant`/`fvCtx`/`fvBD` resources, and re-run `terraform plan` until only `+ create` appears.'
        ]
      },
      {
        symptom: 'An Ansible `cisco.aci` playbook works in check mode, then fails on live execution with SSL/signature or `aci_rest` 400 validation errors',
        causes: [
          'Signature-based certificate auth (`private_key` + `certificate_name`) had clock drift on the Automation Workstation or an invalid `dn`/attribute typo inside a raw `aci_rest` JSON block.',
          '`--check` mode skips some server-side MIT relation validations that only fire when APIC processes the `POST`.'
        ],
        resolution: [
          'Verify NTP time sync on the Automation Workstation and `APIC-ALPHA-01` for X.509 signature auth (`APIC-Request-Signature`).',
          'Validate raw `aci_rest` JSON payloads against APIC MIM / offline schema tests and prefer typed `cisco.aci` modules (`aci_bd`, `aci_epg`) over raw `aci_rest` whenever possible.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Comparing Ansible --check --diff and Terraform Plan With State Ownership Guardrails',
      objectives: [
        'Verify idempotent Ansible `cisco.aci` dry-run output vs stateful `terraform plan` lifecycle checks.',
        'Apply `prevent_destroy = true` and `data` source read-only lookups to prevent cross-tool state collisions.'
      ],
      steps: [
        'Write an Ansible `cisco.aci` task binding `EPG-WEB` (`vlan-101`) to `Node 113` and review `--check --diff` behavior.',
        'Inspect a Terraform HCL block defining `VRF-DEV` with `lifecycle { prevent_destroy = true }` and an external `data "aci_tenant"` reference for `TEN-PRODUCTION`.',
        'Document an ownership matrix separating `NDO-CLUSTER-01`, Terraform, Ansible, and read-only Python scripts.'
      ]
    },
    interviewQA: [
      {
        q: 'When should EuroForge use Ansible `cisco.aci` instead of Terraform `CiscoDevNet/aci` for ACI automation?',
        a: 'B1-B2: Use Terraform for building and tracking full lifecycle infrastructure foundations, and Ansible for Day-2 operational tasks, port bindings, and brownfield environments where no central statefile exists. Senior Detail: Because Terraform owns everything in `terraform.tfstate` and deletes anything removed from code, it excels at deterministic greenfield stacks (`TEN-DEVELOPMENT` + `VRF-DEV` + `BD-DEV-201`). Conversely, Ansible `cisco.aci` only touches the exact MO declared in a playbook (`state: present`), making it much safer for service-ticket port additions (`aci_static_binding_to_epg`) or automated GIR firmware workflows on brownfield fabrics. Follow-up: When is raw Python `requests` better than both? For fast read-only compliance audits, drift comparisons, and telemetry aggregation.',
        difficulty: 'Foundation'
      },
      {
        q: 'What happens if Terraform manages `TEN-PRODUCTION` while an operator adds an EPG contract using Ansible `cisco.aci` or the APIC GUI?',
        a: 'B1-B2: Unless Terraform does not own those child MOs, Terraform can either fight over attributes or fail/revert the manual changes on the next apply. Senior Detail: If Terraform manages the parent resource or overlaps the same `aci_epg_to_contract` binding, `terraform plan` treats out-of-band edits as drift and reverts them. Even worse, deleting a parent MO in Terraform cascades deletion down to child objects added by Ansible. Partition ownership strictly at clear MO boundaries (for example, Terraform owns `VRF`/`BD` via `prevent_destroy`, or `data` sources reference `TEN-PRODUCTION` read-only while Ansible manages `fvRsPathAtt`). Follow-up: What Terraform meta-argument stops accidental deletion of critical VRFs or BDs? `lifecycle { prevent_destroy = true }`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why does renaming a Terraform resource in HCL cause an outage in ACI unless you handle state properly?',
        a: 'B1-B2: Terraform sees a renamed block as "delete the old object and create a new one," which tears down live ACI Bridge Domains or EPGs momentarily before recreating them. Senior Detail: In ACI, destroying and recreating `aci_bridge_domain` (`BD-WEB-101`) or `aci_l3_outside` (`L3OUT-WAN-BGP`) flushes `policyelem` hardware tables, drops eBGP peerings (`WAN-RTR-01`), and disconnects `EPG-WEB` endpoints—not a benign metadata rename! Always inspect `terraform plan` for `-/+` destroy-and-replace and use `moved {}` blocks or `terraform state mv` to refactor HCL without touching the live APIC MIT. Follow-up: What about Ansible if you rename a YAML task `name`? Ansible identifies MOs by APIC DN attributes (`tenant`, `bd`), not task names, so renaming a YAML task causes zero APIC deletion.',
        difficulty: 'Senior'
      },
      {
        q: 'In `DC-ALPHA`, `NDO-CLUSTER-01` deploys `TEN-PRODUCTION` stretched schemas across Pod 1 and DR-GAMMA. A new DevOps team asks to manage `TEN-PRODUCTION` contracts via Terraform directly against `APIC-ALPHA-01`. How do you respond?',
        a: 'B1-B2: Refuse direct Terraform writes to NDO-owned objects on `APIC-ALPHA-01`; either manage those templates via NDO’s API/Terraform `ndo` provider or keep local-only objects in a separate non-stretched tenant/schema. Senior Detail: Allowing Terraform against `APIC-ALPHA-01` on NDO-managed objects creates a three-way split-brain between `terraform.tfstate`, NDO’s MongoDB schema state, and APIC’s MIT—so the next NDO deploy overwrites Terraform’s contracts, and Terraform’s next `apply` fights NDO back. If IaC is required for stretched production policies, target **NDO (`CiscoDevNet/mso`)** as the single source of truth rather than bypassing NDO directly to APIC. Follow-up: Can Terraform safely use `data "aci_tenant"` read-only lookups against `APIC-ALPHA-01`? Yes—read-only `data` blocks observe without owning or mutating state.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Ansible cisco.aci Collection Documentation', url: REFS.ansibleCiscoAci },
      { label: 'Terraform CiscoDevNet/aci Provider Documentation', url: REFS.terraformAci }
    ]
  });

  // =========================================================================
  // 10. aci5d3-ops-upgrade-planning-compat-matrix
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'aci5d3-ops-upgrade-planning-compat-matrix',
    title: 'APIC & Switch Software Upgrade Planning (Controller First Then Odd/Even Leaf Maintenance Groups, Hardware Compatibility & Caveats)',
    level: 'Expert',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Plan deterministic APIC 6.0(x) and Nexus 9000 ACI firmware upgrades for EuroForge DC-ALPHA, enforcing controller-first sequencing, compatibility matrix checks, CIMC/EPLD staging, and odd/even leaf groups.',
    tags: ['Upgrade Planning', 'Compatibility Matrix', 'EPLD', 'CIMC', 'APIC 6.0', 'Lifecycle'],
    overview: 'Upgrading Cisco ACI without respecting version matrices and hardware generation limits can brick switch registrations or strand `VMM-DOM-VMWARE` integrations. Cisco enforces a strict upgrade order: **(1) Pre-upgrade health/compatibility audit**, **(2) APIC Controller Cluster upgrade first** (`APIC-ALPHA-01/02/03` rolling reload until `Fully Fit`), and **(3) Switch upgrade via staggered Odd/Even Maintenance Groups** (`Spines` + `Odd Leaves` -> verify -> `Even Leaves`). Engineers must also verify **Nexus 9000 ASIC generation support** (`-EX` vs `-FX`/`-FX3`/`-GX`), **FEX deprecation matrices**, and **CIMC/BIOS/EPLD** prerequisites (`DOC_RELEASE_DEPENDENT`).',
    keyConcepts: [
      { term: 'Mandatory Controller-First Upgrade Sequence', detail: 'APIC controllers (`APIC-ALPHA-01/02/03`) MUST upgrade to the target release (`6.0(x)`) before switches—newer APIC versions manage older switch versions cleanly during the transition window, whereas upgrading switches ahead of APIC is unsupported and can break OpFlex policy downloads.' },
      { term: 'Pre-Upgrade Readiness: Compatibility Matrix, VMM & CIMC/BIOS', detail: 'Validate every switch model (`N9K-C93180YC-FX3`, `N9K-C9508`), APIC hardware generation (M2/M3/L3/M4/L4), `VCENTER-ALPHA-01` vSphere/VDS version, and `NDO-CLUSTER-01` compatibility in Cisco’s official **ACI Upgrade/Downgrade Support Matrix** before staging ISO/BIN images in the APIC firmware repository.' },
      { term: 'Release-Qualified Hardware & FEX Caveats (`DOC_RELEASE_DEPENDENT`)', detail: 'First-generation ACI leaves (non-EX/classic models) reached end-of-software-support before `6.0(x)`, and specific **Nexus 2000 FEX** models or older `-EX` scale features carry release-specific deprecation rules. Always verify exact `6.0(x)` release notes rather than assuming universal hardware support.' },
      { term: 'EPLD Firmware & Maintenance Window Budgeting', detail: 'Switch **EPLD** (Erasable Programmable Logic Device) updates fix FPGA/hardware timing bugs and require a separate reboot cycle or combined maintenance window; never schedule unplanned EPLD flashes inside tight change windows without confirming dual-homed vPC resilience.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Staged ACI Upgrade Sequence (Controllers -> Odd -> Even)',
        title: 'EuroForge Staged ACI Upgrade Sequence (Controllers -> Odd -> Even)',
        detail: 'Deterministic Lifecycle Rollout in `DC-ALPHA` (`Pod 1`):\n```\n  [Stage 0: Pre-Check]   avread=255, fnvread active, faults cleared, configExportP AES, CIMC OK\n           |\n  [Stage 1: APIC]        Upgrade APIC-ALPHA-01/02/03 -> Wait for Cluster "Fully Fit" (255)\n           |\n  [Stage 2: Maint-Odd]   Node 101 (Spine 1) + Leaves 111, 113, 115 (BL-105)\n                         -> Validate vPC/BGP/Endpoints converged on Even peers\n           |\n  [Stage 3: Maint-Even]  Node 102 (Spine 2) + Leaves 112, 114, 116 (BL-106)\n                         -> Post-upgrade fault, healthInst & WAN-RTR-01 BGP audit\n```'
      },
      {
        term: 'Why APIC-to-Switch Multi-Hop Direct Paths Matter',
        title: 'Why APIC-to-Switch Multi-Hop Direct Paths Matter',
        detail: 'Jumping across major ACI release trains (e.g., `4.2(x)` -> `6.0(x)`) often requires an intermediate hop (`5.2(x)`) because APIC database schema migrations and switch bootflash/BIOS steps are only validated along tested upgrade paths in Cisco’s matrix.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Run Cisco’s ACI pre-upgrade validation checks (`faultInst`, `acidiag avread`, `df -h`, NTP, vPC peer symmetry, `CIMC` firmware compatibility) and download/verify MD5/SHA checksums for both APIC `.iso` and switch `.bin` images into APIC firmware repo before the CAB window. Operational Risk: Upgrading both vPC peers (`Node 111` and `Node 112`) or both Border Leaves (`Node 115` and `Node 116`) in the **same Maintenance Group** causes a total dual-homed server and `L3OUT-WAN-BGP` outage.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Firmware upgrades are **not** reverted by APIC `configRollbackP`. If a switch maintenance group exhibits severe post-upgrade anomalies, pause subsequent groups immediately (never upgrade Even leaves onto a broken release!), preserve `techsupport` bundles, and execute a controlled firmware **downgrade** via `maintMaintGrp` using the verified pre-upgrade target version (after confirming downgrade matrix support).'
      }
    ],
    cliConfigs: [
      {
        title: 'APIC Controller: Audit Current Controller & Switch Firmware Versions, Maintenance Groups & Faults',
        label: 'APIC Controller: Audit Current Controller & Switch Firmware Versions, Maintenance Groups & Faults',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on APIC-ALPHA-01 — Pre-upgrade software & cluster readiness check
moquery -c firmwareCtrlrRunning
moquery -c firmwareRunning | grep -E "dn|version"
moquery -c maintMaintGrp
acidiag avread`
      },
      {
        title: 'Automation Workstation / APIC: Verify Switch Odd/Even Group Assignments & Pre-Upgrade Fault Baseline',
        label: 'Automation Workstation / APIC: Verify Switch Odd/Even Group Assignments & Pre-Upgrade Fault Baseline',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on APIC-ALPHA-01 — Confirm zero critical/major faults and check Node IDs per MaintGrp
moquery -c fabricNode -f 'fabric.Node.role!="controller"' | grep -E "id|model|version"
moquery -c faultInst -f 'fault.Inst.lc=="raised" and (fault.Inst.severity=="critical" or fault.Inst.severity=="major")'`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `firmwareCtrlrRunning` and `firmwareRunning` list exact current `6.0(x)`/`5.2(x)` versions per node; `maintMaintGrp` confirms clean separation of Odd (`101, 111, 113, 115`) and Even (`102, 112, 114, 116`) node IDs; `acidiag avread` confirms `Fully Fit` baseline with zero blocking critical faults.',
    comparisonTable: {
      title: 'ACI Upgrade Phases, Sequencing Rules & Failure Safeguards',
      headers: ['Upgrade Phase', 'Target Nodes', 'Key Precondition', 'Verification Gate Before Next Phase'],
      rows: [
        ['0. Pre-Upgrade Audit', 'All APICs + Switches + VMM', 'Compat matrix, `configExportP`, CIMC/BIOS, `/data` space', 'Zero critical/quorum faults; `avread=255`'],
        ['1. APIC Cluster', '`APIC-ALPHA-01/02/03`', 'Sequential rolling upgrade; valid `.iso` checksum', 'All 3 APICs on target version & `Fully Fit` (`255`)'],
        ['2. Odd Switch Group', '`101, 111, 113, 115`', 'Dual-homed vPC peers (`112, 114, 116`) healthy', 'Odd nodes `active`, `L3OUT-WAN-BGP` up, vPCs `(P)`'],
        ['3. Even Switch Group', '`102, 112, 114, 116`', 'Odd group stabilized and carrying load cleanly', 'Full `healthInst`, `fnvread`, and WAN BGP check']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After upgrading APIC-ALPHA-01/02/03 to 6.0(x), an engineer discovers two legacy Gen-1 leaf switches in a test rack fail to download policies or show unsupported in upgrade validation',
        causes: [
          'Legacy Gen-1 Nexus 9000 ACI switches (non-EX/FX/GX) were deprecated before `6.0(x)` and cannot run `6.0(x)` switch firmware (`DOC_RELEASE_DEPENDENT`).',
          'The hardware compatibility matrix was skipped during initial upgrade planning.'
        ],
        resolution: [
          'Run `moquery -c fabricNode` to audit exact `model` strings across all pods before selecting a target APIC release.',
          'Either replace/decommission legacy unsupported switches ahead of the `6.0(x)` cutover or cap the fabric at the maximum supported release per Cisco’s ACI Hardware Support Matrix.'
        ]
      },
      {
        symptom: 'APIC firmware upgrade stalls on APIC-ALPHA-02 with `Upgrade Failed` or unreachable controller after reload',
        causes: [
          'Outdated `CIMC`/BIOS firmware on `APIC-ALPHA-02`, corrupted ISO upload, or insufficient `/firmware` / `/data` disk space prevented the controller image from unpacking cleanly.',
          'Or an engineer triggered switch upgrades before APIC cluster quorum returned to `Fully Fit`.'
        ],
        resolution: [
          'Connect to `APIC-ALPHA-02` `CIMC` KVM console to inspect boot/BIOS messages and verify `APIC-ALPHA-01/03` maintain `2/3` quorum.',
          'Verify CIMC version compatibility, clean stale `/data/techsupport` or old images, re-verify ISO checksum, and retry only after cluster health stabilizes.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Pre-Upgrade Firmware Inventory, Odd/Even Maintenance Group Audit & Compatibility Gate',
      objectives: [
        'Inventory running controller and switch versions via `firmwareCtrlrRunning` and `firmwareRunning`.',
        'Verify Odd vs Even `maintMaintGrp` node splits never pair vPC buddies (`111+112`) or dual Border Leaves (`115+116`).'
      ],
      steps: [
        'Query `moquery -c firmwareCtrlrRunning` and `moquery -c fabricNode` on `APIC-ALPHA-01` to document every node model and software release.',
        'Inspect `moquery -c maintMaintGrp` and confirm Odd (`101, 111, 113, 115`) and Even (`102, 112, 114, 116`) membership is mutually exclusive.',
        'Run `acidiag avread` and `faultInst` critical/major checks to confirm a clean pre-upgrade baseline.'
      ]
    },
    interviewQA: [
      {
        q: 'Why must you always upgrade the APIC controllers before upgrading the leaf and spine switches in Cisco ACI?',
        a: 'B1-B2: APIC controls the fabric and understands backward compatibility for older switch firmware, whereas older APICs cannot safely manage newer switch versions. Senior Detail: Cisco tests and supports `APIC (newer) -> Switch (older)` during the rolling upgrade window so `policyMgr` translates policies cleanly while `APIC-ALPHA-01/02/03` finish first. Upgrading a leaf ahead of APIC risks unsupported OpFlex schema changes or switch boot failures. Follow-up: Should you start upgrading Odd leaves while `APIC-ALPHA-03` is still rebooting? Never—wait until `acidiag avread` shows all 3 APICs `Fully Fit` (`255`).',
        difficulty: 'Foundation'
      },
      {
        q: 'Why do EuroForge switch Maintenance Groups split nodes into Odd (`101, 111, 113, 115`) and Even (`102, 112, 114, 116`) instead of upgrading all leaves or all spines together?',
        a: 'B1-B2: Splitting Odd and Even nodes ensures one spine and one switch of every vPC pair and Border Leaf pair stays online forwarding traffic while the other reboots. Senior Detail: In `DC-ALPHA`, `Node 111/112` form a vPC pair for `VCENTER-ALPHA-01` and `EPG-DB`, `Node 115/116` form redundant BGP `L3OUT-WAN-BGP` Border Leaves, and `ALPHA-SPINE-101/102` provide spine ECMP/COOP redundancy. Grouping Odd together keeps Even forwarding seamlessly across all tiers, minimizing outage blast radius to single-homed ports only. Follow-up: What happens if you upgrade both `ALPHA-SPINE-101` and `102` simultaneously? Complete loss of cross-leaf fabric connectivity and COOP forwarding across `DC-ALPHA`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'What external dependencies outside APIC and Nexus switches can fail or break if missed in your ACI upgrade compatibility check?',
        a: 'B1-B2: `VCENTER-ALPHA-01` (vSphere/VDS version), `NDO-CLUSTER-01` (Multi-Site orchestrator), and APIC server `CIMC`/BIOS firmware must all be checked against the target APIC release. Senior Detail: Upgrading APIC to `6.0(x)` while running an unsupported older `NDO` version breaks schema deployment across `DC-ALPHA` and `DR-GAMMA`; an incompatible vSphere/VDS release can break `VMM-DOM-VMWARE` port-group/LLDP sync; and outdated APIC `CIMC`/BIOS firmware can trigger controller reboot hangs or storage driver bugs. Also verify hardware leaf generations (`-EX`/`-FX3`/`-GX`) and any attached Nexus `FEX` models (`DOC_RELEASE_DEPENDENT`). Follow-up: When should `EPLD` upgrades run? Either in a budgeted separate reboot step or coordinated within the same odd/even maintenance plan per Cisco guidance.',
        difficulty: 'Senior'
      },
      {
        q: 'Odd-group switches upgraded cleanly to `6.0(x)`, but after the window `L3OUT-WAN-BGP` drops intermittently on `Node 115`. Can you recover `Node 115` using `configRollbackP`?',
        a: 'B1-B2: No—`configRollbackP` only reverts MIT database configuration, never switch firmware images stored on bootflash. Senior Detail: Firmware versions are controlled by `firmwareFwP` and `maintMaintGrp`, not `configSnapshot`. If a bug in the new `6.0(x)` image hits `Node 115`, first halt the Even-group upgrade so `Node 116` continues carrying `WAN-RTR-02` traffic on the known-good prior version, collect `techsupport` from `Node 115`, and perform a controlled firmware downgrade policy on `Node 115` (if supported in the downgrade matrix) rather than touching `configRollbackP`. Follow-up: Why is halting the Even-group immediately so critical? Keeping `Node 116` and `Node 112` on the stable prior firmware protects full dual-homed redundancy while investigating.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Upgrade/Downgrade Support Matrix', url: REFS.apicUpgradeGuide },
      { label: 'Cisco APIC Firmware Management Guide, Release 6.0(x)', url: REFS.apicFirmwareMgmt60 }
    ]
  });

  // =========================================================================
  // 11. aci5d3-ops-maintenance-groups-gir-impact
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'aci5d3-ops-maintenance-groups-gir-impact',
    title: 'Graceful Insertion & Removal (GIR) / Firmware Maintenance Groups (maintMaintGrp), vPC Dual-Homed vs Single-Homed Blast Radius & Rollback Limits',
    level: 'Expert',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Minimize packet loss during Nexus 9000 leaf and border-leaf reloads using Graceful Insertion & Removal (GIR) and maintMaintGrp policies while accurately modeling vPC vs single-homed blast radius.',
    tags: ['GIR', 'maintMaintGrp', 'Graceful Maintenance', 'vPC', 'Blast Radius', 'Downgrade'],
    overview: 'Hard-rebooting a leaf or border leaf causes abrupt BGP hold-timer blackholes and sudden LACP link drops. Cisco ACI **Graceful Insertion & Removal (GIR)**—integrated into **`maintMaintGrp` / `maintMaintP` (`graceful=yes`)** and standalone fabric node maintenance mode—gracefully drains traffic *before* reload by raising IS-IS overload/metric costs, withdrawing BGP routes cleanly (graceful shutdown / `AS_PATH` or `LOCAL_PREF` / peer drain), and bringing host ports down cleanly so vPC peers (`Node 112`/`Node 116`) absorb traffic predictably. Understanding **vPC dual-homed resilience vs single-homed outages** and **firmware downgrade limits** prevents mid-change surprises.',
    keyConcepts: [
      { term: 'How GIR (`graceful=yes`) Drains Control & Data Planes Before Reload', detail: 'When `maintMaintP` runs with Graceful Maintenance (`GIR`) enabled on `ALPHA-BL-105` (`Node 115`), ACI signals IS-IS overload toward spines, gracefully shuts down external BGP/OSPF sessions (`WAN-RTR-01`), and admin-downs host access ports (`Eth1/10`, `Eth1/20`) prior to the switch reload—minimizing blackholing compared to abrupt power loss.' },
      { term: 'Dual-Homed vPC Workload Impact (`Node 111/112`) vs Single-Homed (`Node 113`)', detail: 'Workloads dual-homed across `Node 111` and `Node 112` (`IPG-VPC-SRV-LACP`, `IPG-VPC-ESX-LACP`) fail over to the surviving buddy (`Node 112`) with only sub-second LACP/vPC convergence—not zero-drop guaranteed, yet non-disruptive for resilient apps. Conversely, single-homed workloads (`Node 113 Eth1/5`) experience a **full hard outage** for the duration of the switch reload (~5–15 minutes).' },
      { term: 'Odd/Even Maintenance Group Alignment & Diagnostic Pause (`runMode`)', detail: 'Configure `maintMaintP` with `runMode="pauseOnlyOnFailures"` or explicit manual gating between Odd and Even groups, and verify **vPC Peer Status** and **L3Out failover** on the surviving group before proceeding.' },
      { term: 'Firmware Rollback / Downgrade Boundaries', detail: 'Reverting firmware via `maintMaintGrp` downgrade requires checking the **Downgrade Support Matrix** (some bootflash/BIOS or major schema jumps restrict direct downgrades) and triggers a second node reload—so single-homed hosts take a second outage window if downgraded.' }
    ],
    architectureDetails: [
      {
        term: 'GIR Drain & Insertion Timeline on Dual-Homed vs Single-Homed Attachments',
        title: 'GIR Drain & Insertion Timeline on Dual-Homed vs Single-Homed Attachments',
        detail: 'Blast Radius Comparison During `MaintGrp-Odd` (`Node 111` & `Node 115` Reload):\n```\n  [Before GIR]   WAN-RTR-01 <-> Node 115 (Active) & WAN-RTR-02 <-> Node 116 (Active)\n                 Server DB  <-> Node 111 (vPC Leg 1) & Node 112 (vPC Leg 2)\n                 Single Host <-> Node 113 Eth1/5 (ONLY 1 PATH!)\n\n  [GIR Isolate]  1. Node 115 gracefully drains BGP/IS-IS -> Traffic shifts to Node 116\n                 2. Node 111 brings vPC Leg 1 down cleanly  -> Traffic shifts to Node 112\n                 3. Node 113 Eth1/5 goes DOWN               -> HARD OUTAGE for single-homed host!\n\n  [GIR Insert]   Node boots -> Verifies underlay/policyelem sync -> Restores ports & BGP\n```'
      },
      {
        term: 'Why `graceful=yes` Matters Most on Border Leaves (`ALPHA-BL-105/106`)',
        title: 'Why `graceful=yes` Matters Most on Border Leaves (`ALPHA-BL-105/106`)',
        detail: 'Without GIR on `Node 115`, a sudden reload leaves `WAN-RTR-01` forwarding packets into a dead BGP session until the 180s default BGP hold timer (or BFD timer) expires. With GIR (`graceful=yes`), `Node 115` sends BGP CEASE / graceful drain signals before bringing down interfaces so `WAN-RTR-01/02` converges via `Node 116` immediately.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Audit `show port-channel summary` on `Node 112` and `Node 114` to verify every dual-homed vPC leg on the surviving Even switches is `(P)` Up *before* triggering GIR on Odd leaves, and notify application owners of single-homed hosts (`Node 113 Eth1/5`). Operational Risk: Leaving a switch permanently isolated in **Maintenance Mode** (`fabricNodeBlk` / GIR `isolate`) after reboot forgets to re-insert ports and BGP, silently halving redundancy until noticed.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If a single node stalls or exhibits instability during GIR insertion, keep it isolated in Maintenance Mode (`maintUpgJob` halted) so surviving Even vPC/Border peers carry production safely while you diagnose via OOB/console, then either complete insertion once fixed or schedule a controlled firmware downgrade via `maintMaintGrp`.'
      }
    ],
    cliConfigs: [
      {
        title: 'APIC Controller: Inspect Maintenance Groups (maintMaintGrp), GIR Policy & Active Upgrade Jobs',
        label: 'APIC Controller: Inspect Maintenance Groups (maintMaintGrp), GIR Policy & Active Upgrade Jobs',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on APIC-ALPHA-01 — Read-only GIR / Maintenance Group verification
moquery -c maintMaintGrp
moquery -c maintMaintP | grep -E "dn|graceful|runMode|adminSt"
moquery -c maintUpgJob`
      },
      {
        title: 'Surviving Even Leaf (Node 112) & Border Leaf (Node 116): Verify Dual-Homed vPC & BGP Drain During Odd GIR',
        label: 'Surviving Even Leaf (Node 112) & Border Leaf (Node 116): Verify Dual-Homed vPC & BGP Drain During Odd GIR',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on ALPHA-LEAF-102 (Node 112) & ALPHA-BL-106 (Node 116) during MaintGrp-Odd reload
show port-channel summary
show vpc extended
show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `maintMaintP` confirms `graceful: yes` for GIR drain; during `MaintGrp-Odd` reload, `Node 112` shows local vPC legs `(P)` Up carrying `EPG-DB` and `VCENTER-ALPHA-01`, while `Node 116` maintains active eBGP peering (`Established`) with `WAN-RTR-02`.',
    comparisonTable: {
      title: 'GIR / Maintenance Group Blast Radius & Operational Behavior',
      headers: ['Attachment / Role', 'Reload Behavior with GIR', 'Expected Traffic Impact', 'Mandatory Pre-Check'],
      rows: [
        ['vPC Dual-Homed (`Node 111/112`)', 'Clean LACP port down on `111`; shifts to `112`', 'Sub-second LACP failover (not zero-drop)', 'Confirm `Node 112` vPC legs `(P)` Up beforehand'],
        ['Single-Homed (`Node 113 Eth1/5`)', 'Port goes down during `113` reload', 'Full hard outage (~5–15 min)', 'Notify app owner; schedule downtime window'],
        ['Border Leaf (`Node 115/116`)', 'IS-IS overload + BGP drain before reload', 'Minimal shift to `Node 116` via `WAN-RTR-02`', 'Verify `WAN-RTR-02` <-> `Node 116` BGP `Established`'],
        ['Firmware Downgrade', 'Requires full second maintenance reload', 'Repeats same vPC/single-homed impact', 'Verify Downgrade Support Matrix compatibility']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Single-homed server on Node 113 Eth1/5 loses connectivity for 12 minutes during MaintGrp-Odd upgrade while EPG-DB on Node 111/112 stays online',
        causes: [
          'The server on `Node 113 Eth1/5` (`IPG-ACC-SINGLE`) has only one uplink to `ALPHA-LEAF-103`; no switch-level GIR setting can keep traffic flowing through a rebooting single-homed switch.',
          'The CAB risk assessment mistakenly assumed GIR provides hitless operation for all ports.'
        ],
        resolution: [
          'Clearly document single-homed vs vPC dual-homed blast radius in CAB plans and schedule app-owner maintenance windows for any single-homed leaf.',
          'Long-term architecture fix: dual-home critical servers across `Node 113/114` using vPC (`IPG-VPC-SRV-LACP`).'
        ]
      },
      {
        symptom: 'After Node 115 finishes rebooting in GIR maintenance, it remains isolated with host ports down and BGP peers idle',
        causes: [
          'A manual maintenance mode block (`fabricNodeBlk` / GIR `isolate`) remained active or `maintMaintP` paused awaiting explicit re-insertion.',
          'Or `Node 115` failed post-boot `policyelem` / `fnvread` readiness check, preventing automatic GIR un-isolation.'
        ],
        resolution: [
          'Inspect `moquery -c maintUpgJob` and `acidiag fnvread` on `APIC-ALPHA-01` to confirm `Node 115` is `active` and on the target firmware.',
          'Trigger GIR re-insertion (remove node from maintenance isolation mode) and verify `show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD` returns to `Established`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing GIR Maintenance Policies & Pre-Reload vPC/BGP Failover Readiness',
      objectives: [
        'Validate `maintMaintP` (`graceful=yes`) and Odd/Even `maintMaintGrp` configuration on `APIC-ALPHA-01`.',
        'Verify surviving vPC (`Node 112`) and Border Leaf (`Node 116`) readiness before isolating Odd nodes.'
      ],
      steps: [
        'Query `moquery -c maintMaintGrp` and `moquery -c maintMaintP` to confirm `graceful=yes` and check `runMode`.',
        'Run `show port-channel summary` and `show vpc extended` on `Node 112` to prove every dual-homed `Node 111/112` server has a healthy Even leg.',
        'Check `show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD` on `Node 116` to confirm redundant WAN routing readiness.'
      ]
    },
    interviewQA: [
      {
        q: 'What does Graceful Insertion and Removal (GIR) actually do before a leaf or border leaf reloads?',
        a: 'B1-B2: GIR gracefully drains routing and server traffic off the switch onto its redundant peers before rebooting, avoiding sudden blackholes. Senior Detail: When `maintMaintP` executes with `graceful=yes` on `ALPHA-BL-105` (`Node 115`), ACI sets IS-IS overload metrics toward spines, gracefully tears down external BGP/OSPF sessions with `WAN-RTR-01`, and cleanly downs host-facing interfaces so dual-homed vPC servers (`Node 111/112`) and `WAN-RTR-01/02` shift flows to `Node 112` and `Node 116` before the ASIC resets. Follow-up: Does GIR prevent an outage on a single-homed server attached to `Node 113 Eth1/5`? No—single-homed hosts always lose connectivity while their attached leaf reloads.',
        difficulty: 'Foundation'
      },
      {
        q: 'Before executing `MaintGrp-Odd` (`Node 111, 113, 115`), why must you inspect `show port-channel summary` on the Even switches (`Node 112, 114, 116`)?',
        a: 'B1-B2: If the Even switch leg of a vPC is already down or misconfigured, rebooting the Odd switch will take the dual-homed server completely offline. Senior Detail: Many silent LACP or cabling faults go unnoticed while the Odd leg (`Node 111 Eth1/10`) carries traffic cleanly. Checking `Node 112` `show port-channel summary` (`(P)` Up) and `Node 116` `show bgp` (`Established`) proves full redundancy *before* GIR isolates `Node 111` and `Node 115`. Follow-up: What if `Node 112 Eth1/10` is `(s)` suspended? Fix the Even leg before reloading `Node 111`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Can GIR protect a Border Leaf (`Node 115`) if `WAN-RTR-01` only peers with `Node 115` and `WAN-RTR-02` is shut down for maintenance?',
        a: 'B1-B2: No—GIR gracefully drains traffic, which only works if an alternate active path (`Node 116` <-> `WAN-RTR-02`) actually exists. Senior Detail: GIR does not invent redundancy; it triggers fast convergence onto remaining peers. If `WAN-RTR-02` is down, isolating `Node 115` gracefully still withdraws all `TEN-PRODUCTION` routes from the corporate WAN for the full duration of `Node 115`’s reload. Always verify cross-domain redundancy (`WAN-RTR-01/02` + `FW-ALPHA-HA`) in CAB coordination. Follow-up: What happens if you forget to clear manual GIR isolation after `Node 115` finishes rebooting? `Node 115` stays drained out of service with ports down.',
        difficulty: 'Senior'
      },
      {
        q: 'During `MaintGrp-Odd` upgrade, `Node 111` hangs on boot and never rejoins `fnvread`, while `Node 112` is running `EPG-DB` fine. Should you roll back `Node 111` firmware immediately or halt `MaintGrp-Even` first?',
        a: 'B1-B2: Halt `MaintGrp-Even` immediately so `Node 112` stays online and healthy, then diagnose `Node 111` via console without risking a dual-leaf outage. Senior Detail: Never allow an automated schedule to proceed to `MaintGrp-Even` (`Node 112, 114, 116`) while an Odd node is down—doing so drops both sides of vPCs and Border Leaves simultaneously. With `Node 112` safely carrying `EPG-DB` on the known-good prior release, you have breathing room to inspect `Node 111` CIMC/serial console, collect logs, and decide whether to recover or downgrade `Node 111`. Follow-up: Why can’t `configRollbackP` rescue `Node 111` here? Because `Node 111` is stuck at boot/firmware level, not MIT policy.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Firmware Management Guide, Release 6.0(x)', url: REFS.apicFirmwareMgmt60 },
      { label: 'Cisco ACI Upgrade/Downgrade Support Matrix', url: REFS.apicUpgradeGuide }
    ]
  });

  // =========================================================================
  // 12. aci5d3-ops-change-control-tac-escalation
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'aci5d3-ops-change-control-tac-escalation',
    title: 'Production CAB Checklists, Read-Only Evidence Bundles (techsupport Scope) & Deterministic Rollback Boundaries',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Standardize Change Advisory Board (CAB) pre/post checks, scoped read-only Cisco TAC techsupport collection, and crisp rollback-vs-escalate decision gates in EuroForge DC-ALPHA.',
    tags: ['CAB Checklist', 'techsupport', 'dbgexpTechSupP', 'TAC Escalation', 'Rollback Boundaries'],
    overview: 'High-availability ACI operations depend on disciplined **Change Advisory Board (CAB)** gating before touching `TEN-PRODUCTION` or `L3OUT-WAN-BGP`, paired with clean **Cisco TAC** escalation hygiene when an outage resists first-line triage. Collecting an unscoped full-fabric `techsupport` during an active P1 spikes APIC `/data` disk usage and delays upload, whereas targeted **`dbgexpTechSupP`** bundles covering **`APIC` + exact affected leaves (`Node 111`, `Node 115`)** capture full diagnostic state quickly. Equally critical is knowing exact **deterministic rollback boundaries**—when an APIC `configRollbackP` fixes the issue versus when halting and escalating to TAC prevents compounding damage.',
    keyConcepts: [
      { term: 'Pre-Change CAB Readiness Checklist (Read-Only Baseline)', detail: 'Every production EuroForge CAB window captures five baseline artifacts beforehand: (1) `acidiag avread` (`255 Fully Fit`) & `fnvread`, (2) active `faultInst` (`lc="raised"`) count, (3) `healthInst` for affected Tenants/Pod, (4) pre-change `configSnapshot` + encrypted `configExportP`, and (5) explicit rollback trigger criteria & timebox (e.g., revert if `L3OUT-WAN-BGP` fails to converge within 5 minutes).' },
      { term: 'Scoped Read-Only `techsupport` (`dbgexpTechSupP`) Hygiene', detail: 'Avoid triggering a full-fabric 20-node `techsupport` during an incident unless TAC specifically requests all nodes. Configure an **`on-demand` `dbgexpTechSupP`** policy scoped strictly to the **APIC cluster (`controller`) + specific impacted nodes (`Node 111`, `Node 115`)** and export over `mgmt:oob` (`10.250.0.0/24`)—or run local `techsupport local` on an isolated leaf—and purge old bundles from `/data/techsupport` afterward.' },
      { term: 'TAC Escalation Evidence Package (What TAC Needs Immediately)', detail: 'A crisp TAC Sev-1 case attaches: exact APIC/switch software versions (`firmwareRunning`), `acidiag avread` & `fnvread`, exact `UTC` incident timestamps, affected source/dest IPs/VLANs/EPGs, `aaaModLR` recent change log, scoped `techsupport` archives, and `show` / `moquery` outputs already run.' },
      { term: 'Deterministic Rollback vs Halt-and-Escalate Boundaries', detail: 'Execute **rollback** immediately when a recent MIT policy edit (`aaaModLR` `txId`) broke connectivity and pre-change Snapshot Diff confirms zero parallel edits. **Halt rollback and escalate to TAC** if hardware ASIC crashes, APIC minority read-only quorum loss, corrupted bootflash/firmware failures, or `VCENTER-ALPHA-01` detached port-group keys occurred—where blind `configRollbackP` risks worsening outage state.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge CAB Execution & TAC Escalation Decision Gate',
        title: 'EuroForge CAB Execution & TAC Escalation Decision Gate',
        detail: 'Deterministic Operational Lifecycle Gate:\n```\n  [Pre-CAB Gate]   avread=255 + fault baseline + configSnapshot + backout timebox\n         |\n  [Execute Change] Apply Terraform/Ansible/GUI/MaintGrp\n         |\n  [Verify Gate]    Compare healthInst, faults, show endpoint, show bgp -> PASS (Close CAB)\n         | (FAIL within timebox!)\n         v\n  [Boundary Check] Pure MIT Policy Regression? --YES--> Snapshot Diff -> Scoped Rollback\n                                               --NO (HW/Quorum/Firmware/VMM Key)--> HALT!\n                                               Collect Scoped dbgexpTechSupP -> Cisco TAC\n```'
      },
      {
        term: 'Storage Hygiene: Preventing `/data/techsupport` Exhaustion',
        title: 'Storage Hygiene: Preventing `/data/techsupport` Exhaustion',
        detail: 'Each APIC `on-demand` `techsupport` archive can consume several gigabytes inside `/data/techsupport`. Repeated collections without `export-to-SCP` or cleanup can fill `/data` on `APIC-ALPHA-01`, risking the very database stalls covered in APIC Cluster Health.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Check `df -h /data/techsupport` on `APIC-ALPHA-01` and confirm external SCP/SFTP repository credentials/OOB reachability before launching an on-demand `dbgexpTechSupP`. Operational Risk: Triggering an unscoped all-node `techsupport` simultaneously with an active firmware upgrade or high-CPU leaf event can delay control-plane responses and fill `/data` across controllers.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Always honor the pre-approved CAB backout timebox: if post-change verification (`show zoning-rule`, `show bgp`, synthetic app probe) fails and `aaaModLR` points to your CAB `txId`, run Snapshot Diff and revert only the CAB tenant/policy subtree (`configRollbackP` or Git revert), then verify `healthInst` and `faultInst` return to baseline.'
      }
    ],
    cliConfigs: [
      {
        title: 'APIC Controller: Pre-Change / Post-Change CAB Baseline & Scoped Techsupport Status Check',
        label: 'APIC Controller: Pre-Change / Post-Change CAB Baseline & Scoped Techsupport Status Check',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on APIC-ALPHA-01 — Read-only CAB baseline & scoped techsupport verification
acidiag avread
acidiag fnvread
moquery -c configSnapshot
moquery -c dbgexpTechSupP
moquery -c dbgexpTechSupStatus | grep -E "dn|exportStatus|fileName"`
      },
      {
        title: 'Leaf Switch & APIC: Read-Only TAC Evidence Collection (Local Leaf + Audit Log)',
        label: 'Leaf Switch & APIC: Read-Only TAC Evidence Collection (Local Leaf + Audit Log)',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! On affected Leaf (Node 111 / Node 115) — Read-only diagnostic bundle & state snapshot
show version
show tech-support brief
! Note: On APIC, prefer scoped dbgexpTechSupP (APIC + Node 111/115) over all-fabric blast`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `avread`, `fnvread`, and `configSnapshot` document a verified pre/post CAB baseline; `dbgexpTechSupStatus` confirms the scoped `APIC + Node 111/115` bundle exported cleanly over `mgmt:oob` without exhausting `/data/techsupport`; `show tech-support brief` captures concise leaf hardware state.',
    comparisonTable: {
      title: 'Rollback vs Halt-and-Escalate Decision Matrix',
      headers: ['Incident Root Signature', 'Safe Action', 'Why', 'Evidence Required'],
      rows: [
        ['Mistyped `CON-WEB-TO-APP` / `fvBD` flag (`aaaModLR`)', 'Snapshot Diff -> Scoped Rollback', 'Pure MIT policy regression; deterministic undo', '`aaaModLR` `txId` + pre-change `configSnapshot`'],
        ['Accidental `VMM-DOM-VMWARE` deletion', 'Halt global rollback; re-map vCenter', 'Rollback creates new port-group keys (`moref`)', 'vCenter vNIC backing audit + `fvCEp` state'],
        ['APIC `1/3` Minority Read-Only / Shard hang', 'Halt writes; recover peer + TAC case', 'APIC DB cannot write; wiping risks split-brain', '`acidiag avread`, `rvread`, scoped `dbgexpTechSupP`'],
        ['Switch crash / ASIC parity / Firmware hang', 'Isolate via GIR / pause MaintGrp -> TAC', 'Software/hardware fault unaffected by MIT rollback', 'Leaf `show version`, console logs, scoped `techsupport`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A P1 techsupport export (`dbgexpTechSupP`) fails midway with export-failed and APIC GUI slows down',
        causes: [
          'The engineer selected "All Nodes in Fabric" instead of scoping strictly to `APIC` + impacted `Node 111`/`115`, exhausting `/data/techsupport` temporary space.',
          'Or `mgmt:oob` firewall/contract (`vzOOBBrCP`) blocked SCP/SFTP port `TCP/22` to the external upload server.'
        ],
        resolution: [
          'Verify `df -h /data/techsupport` on `APIC-ALPHA-01` and remove obsolete local bundles.',
          'Create a tightly scoped `on-demand` `dbgexpTechSupP` targeting only `APIC` + the exact affected leaves (`Node 111/115`) and verify `TCP/22` OOB SCP reachability.'
        ]
      },
      {
        symptom: 'A CAB change to `L3OUT-WAN-BGP` fails post-check validation, and the operator executes a rollback—but delays 40 minutes inspecting diffs because no pre-change snapshot existed',
        causes: [
          'The CAB pre-check skipped creating a fresh `configSnapshot` immediately before the change, forcing the team to compare against a stale 2-day-old nightly export.',
          'Two days of unrelated `TEN-DEVELOPMENT` and access edits polluted the diff.'
        ],
        resolution: [
          'Enforce a mandatory CAB gate: capture an on-demand `configSnapshot` (`cab-<ticket>-pre`) and verify `moquery -c configSnapshot` succeeds *before* executing the first configuration step.',
          'In the absence of a fresh snapshot, inspect `aaaModLR` for the CAB window’s exact `txId` and revert only those specific MOs.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing a CAB Pre-Flight Checklist & Scoping a Read-Only TAC Evidence Package',
      objectives: [
        'Assemble a repeatable 5-point CAB pre-check (`avread`, `fnvread`, `faultInst`, `healthInst`, `configSnapshot`).',
        'Configure/audit a scoped `dbgexpTechSupP` covering only APIC + affected nodes.'
      ],
      steps: [
        'Run `acidiag avread`, `acidiag fnvread`, and `moquery -c faultInst -f \'fault.Inst.lc=="raised"\'` as your CAB T-0 baseline.',
        'Inspect `moquery -c configSnapshot` and `moquery -c dbgexpTechSupP` to verify snapshot presence and scoped node selection.',
        'Document exact rollback trigger criteria and a halt-and-escalate boundary for non-MIT failures.'
      ]
    },
    interviewQA: [
      {
        q: 'What five checks belong in every EuroForge CAB pre-flight checklist before modifying `TEN-PRODUCTION`?',
        a: 'B1-B2: Verify APIC cluster health, switch node status, current active faults/health score, a fresh pre-change snapshot, and a documented rollback trigger with a timebox. Senior Detail: Specifically: (1) `acidiag avread` (`255 Fully Fit`) and `acidiag fnvread` (`all active`), (2) baseline `faultInst` (`lc="raised"`) and `TEN-PRODUCTION` `healthInst`, (3) fresh on-demand `configSnapshot` + verified AES `configExportP`, (4) `L3OUT-WAN-BGP` / vPC peer redundancy check (`Node 112`, `Node 116`), and (5) explicit rollback timebox and validation commands (`show zoning-rule`, `show bgp`, app probe). Follow-up: Why capture a snapshot *right before* the change if nightly backups already run? So Snapshot Diff shows strictly your CAB delta, free of 24 hours of unrelated team edits.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why should you scope `dbgexpTechSupP` to the APIC cluster and the specific affected leaves (`Node 111`, `Node 115`) instead of "All Nodes" during a P1 incident?',
        a: 'B1-B2: Collecting techsupport from every switch in the fabric takes much longer, fills controller disk space, and delays uploading the logs Cisco TAC actually needs. Senior Detail: In a multi-pod/multi-leaf fabric, an all-node `dbgexpTechSupP` generates massive archives across `/data/techsupport`, risks filling `/data` on `APIC-ALPHA-01`, and adds unnecessary CPU/I/O overhead during an outage. Scoping strictly to `APIC` + affected `Node 111/115` yields complete controller shard, policy, and ASIC diagnostics fast. Follow-up: What should you check on APIC before generating even a scoped bundle? `df -h /data/techsupport` free space and `mgmt:oob` SCP/SFTP destination reachability.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Name three situations where you MUST halt and escalate to Cisco TAC rather than triggering an APIC `configRollbackP`.',
        a: 'B1-B2: Hardware or ASIC crashes, APIC quorum/database failures, and firmware boot failures cannot be fixed by rolling back configuration snapshots. Senior Detail: Specifically: (1) Switch ASIC hardware/kernel crashes or parity errors on `Node 111`, (2) APIC `1/3` Minority Read-Only mode or stalled shard replication (`acidiag rvread` failures), and (3) Failed firmware/EPLD upgrades or corrupted bootflash. Additionally, if `VMM-DOM-VMWARE` was deleted, blind rollback restores a new port-group `moref` key while leaving `VCENTER-ALPHA-01` VMs detached—requiring coordinated vCenter remediation rather than repeated rollbacks. Follow-up: Should you still collect `techsupport` *before* rebooting or downgrading a broken node? Yes—rebooting clears volatile ASIC/kernel state TAC needs for RCA.',
        difficulty: 'Senior'
      },
      {
        q: 'A manager asks why an automation pipeline cannot skip CAB snapshots and rely purely on "Git revert + `terraform apply`" as rollback. How do you explain the risk?',
        a: 'B1-B2: `Git revert + terraform apply` only works if Terraform owns 100% of the objects and the APIC cluster and Terraform state remain healthy and uncorrupted. Senior Detail: If a partial failure corrupts `terraform.tfstate`, if `NDO` or emergency GUI edits drifted mid-window, or if Terraform’s dependency graph blocks on a `prevent_destroy` or missing relation, Git/Terraform recovery stalls—whereas an APIC `configSnapshot` Diff + scoped `configRollbackP` works natively inside APIC even when external CI runners or Git servers are down. Best practice pairs GitOps version control with native APIC pre-change snapshots. Follow-up: What is the one thing GitOps handles better than APIC snapshots? Peer-reviewed change history and automated offline CI linting before execution.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco APIC System Management Configuration Guide, Release 6.0(x)', url: REFS.apicSysMgmt60 }
    ]
  });

  // =========================================================================
  // 13. aci5d3-ops-device-role-command-map
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'aci5d3-ops-device-role-command-map',
    title: 'Read-Only CLI Command & Role Reference Across APIC (moquery, acidiag), Leaf (show endpoint, show zoning-rule), Spine (show coop) & External WAN Router (show bgp)',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Eliminate cross-device CLI confusion during P1 incidents by mastering the exact read-only diagnostic commands available on APIC, Leaf, Spine, External WAN Router, and Automation Workstation.',
    tags: ['Command Map', 'moquery', 'acidiag', 'show endpoint', 'show coop', 'Device Roles'],
    overview: 'One of the most frequent mistakes made by engineers transitioning from Catalyst/NX-OS into Cisco ACI is running leaf hardware commands on APIC, or trying to run `acidiag avread` on a spine switch. Each device role in EuroForge `DC-ALPHA` exposes a distinct operating context and read-only troubleshooting toolset: **APIC (`APIC-ALPHA-01`)** owns the MIT (`moquery`, `acidiag`, `show faults`), **Leaf Switches (`Node 111`, `Node 115`)** own local endpoints, VLAN encapsulations, TCAM contracts, and VRF RIB/BGP (`show endpoint`, `show zoning-rule`, `show ip route vrf`), **Spine Switches (`ALPHA-SPINE-101`)** own the COOP directory and IS-IS underlay (`show coop`, `show isis`), **External WAN Routers (`WAN-RTR-01`)** own external eBGP peering (`show bgp`), and the **Automation Workstation** executes read-only REST/IaC dry-runs.',
    keyConcepts: [
      { term: 'APIC Controller Context (`APIC-ALPHA-01/02/03`)', detail: 'APIC is the **policy & cluster brain**—never a forwarding switch. Run `acidiag avread` (cluster quorum), `acidiag rvread` (shard replicas), `acidiag fnvread` (fabric node vector), `moquery -c <class>` (MIT object inspection), `show faults`, and `ntpq -p`. Never look for `show zoning-rule` or `show endpoint` hardware ASIC tables on APIC.' },
      { term: 'Leaf & Border Leaf Context (`Node 111..116`)', detail: 'Leaves host workloads (`111..114`) and `L3OUT-WAN-BGP` (`115..116`). Run `show interface transceiver details`, `show port-channel summary`, `show vlan extended`, `show endpoint`, `show vrf`, `show zoning-rule scope <vnid>`, `show zoning-filter`, `show ip route vrf`, and (on Border Leaves) `show bgp ipv4 unicast summary vrf`. Also supports local `moquery` against the switch’s concrete MIT (`sys/`).' },
      { term: 'Spine Switch Context (`ALPHA-SPINE-101/102`)', detail: 'Spines run the **IS-IS routed Clos underlay** and **COOP endpoint directory** plus **MP-BGP EVPN** route reflection—they do **not** learn tenant endpoints on host access ports or enforce `zoning-rule` contract TCAM. Use `show coop internal info repo ep`, `show isis adjacency`, and `show bgp l2vpn evpn summary`.' },
      { term: 'External WAN Router (`WAN-RTR-01`) & Automation Workstation Contexts', detail: 'On `WAN-RTR-01` (`AS 65500`, IOS-XE/NX-OS), use standard router CLI (`show bgp ipv4 unicast summary`, `show ip route`, `show bfd neighbors`) to verify what ACI actually advertised externally. On the **Automation Workstation**, run read-only `curl` `GET`, `python3` fixture tests, `ansible-playbook --check --diff`, and `terraform plan`.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Cross-Role Read-Only CLI Command Map',
        title: 'EuroForge Cross-Role Read-Only CLI Command Map',
        detail: 'Where Every Command Executes in `DC-ALPHA`:\n```\n  [Automation Workstation]  curl GET /api/node/... | python3 audit.py | terraform plan | ansible --check\n           |\n  [APIC-ALPHA-01/02/03]     acidiag avread | acidiag fnvread | moquery -c faultInst/aaaModLR/healthInst\n           |\n  [ALPHA-SPINE-101/102]     show coop internal info repo ep | show isis adjacency | show bgp l2vpn evpn\n           |\n  [ALPHA-LEAF-101 / BL-105] show interface transceiver | show vlan extended | show endpoint\n                            show zoning-rule scope <vnid> | show ip route vrf | show bgp ipv4 vrf\n           |\n  [WAN-RTR-01 (AS 65500)]   show bgp ipv4 unicast summary | show ip route | show bfd neighbors\n```'
      },
      {
        term: 'Logical MIT (`APIC moquery`) vs Concrete Switch MIT (`Leaf moquery`)',
        title: 'Logical MIT (`APIC moquery`) vs Concrete Switch MIT (`Leaf moquery`)',
        detail: 'Both APIC and Nexus 9000 switches support `moquery`, yet they query different trees: APIC queries fabric-wide logical policy (`uni/...`) and topology inventory, whereas running `moquery` on `Node 111` inspects only that switch’s local concrete `sys/` objects (confirming whether `policyelem` actually materialized an object in hardware).'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always confirm your SSH prompt hostname (`apic1#` vs `leaf-111#` vs `spine-101#` vs `WAN-RTR-01#`) and read-only privilege level before pasting diagnostic commands. Operational Risk: Pasting deep internal `vsh_lc` / `elam` debug commands or unthrottled `moquery` pipes blindly into production nodes during high CPU can stall control-plane consoles; stick to documented read-only `show` and filtered `moquery` commands first.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Read-only verification commands (`show`, `moquery`, `acidiag avread`, `terraform plan`) make zero state changes; if an active diagnostic session runs long (e.g., an unfiltered `show tech-support` or `moquery` output), terminate the CLI pipe (`Ctrl+C`) cleanly and re-run with targeted filters (`-f`, `scope`, or `grep`).'
      }
    ],
    cliConfigs: [
      {
        title: 'APIC & Spine Switch: Role-Specific Read-Only Checks (APIC Quorum/MIT vs Spine COOP/IS-IS)',
        label: 'APIC & Spine Switch: Role-Specific Read-Only Checks (APIC Quorum/MIT vs Spine COOP/IS-IS)',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! --- Execute on APIC-ALPHA-01 (10.250.0.11) ---
acidiag avread
acidiag fnvread
moquery -c faultInst -f 'fault.Inst.lc=="raised"'

! --- Execute on ALPHA-SPINE-101 (Spine Role) ---
show isis adjacency
show coop internal info repo ep key 10.103.1.40
show bgp l2vpn evpn summary`
      },
      {
        title: 'Leaf Switch (Node 111 / Node 115) & External WAN Router (WAN-RTR-01): Forwarding, Policy & BGP Checks',
        label: 'Leaf Switch (Node 111 / Node 115) & External WAN Router (WAN-RTR-01): Forwarding, Policy & BGP Checks',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! --- Execute on ALPHA-LEAF-101 (Node 111) / ALPHA-BL-105 (Node 115) ---
show vlan extended
show endpoint ip 10.103.1.40
show zoning-rule scope 2818049
show ip route vrf TEN-PRODUCTION:VRF-PROD

! --- Execute on External WAN-RTR-01 (AS 65500) ---
show bgp ipv4 unicast summary
show ip route 10.101.1.0 255.255.255.0`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Each command executes strictly in its owning device context—APIC reports cluster/MIT telemetry, Spine reports IS-IS/COOP/EVPN fabric underlay & proxy directory, Leaf reports local VLANs/endpoints/TCAM `zoning-rule`/VRF RIB, and `WAN-RTR-01` confirms external eBGP reception.',
    comparisonTable: {
      title: 'Device-Role Read-Only Diagnostic Command Reference',
      headers: ['Device Role', 'Primary Responsibilities', 'Key Read-Only Commands', 'Commands That Do NOT Belong Here'],
      rows: [
        ['**APIC** (`APIC-ALPHA-01`)', 'MIT policy intent, quorum, faults, REST API', '`acidiag avread`, `acidiag fnvread`, `moquery -c faultInst`, `show faults`', '`show endpoint`, `show zoning-rule`, `show coop`'],
        ['**Leaf / BL** (`Node 111`, `115`)', 'EP learning, VLAN encap, contract TCAM, L3Out', '`show endpoint`, `show zoning-rule`, `show vlan extended`, `show ip route vrf`', '`acidiag avread`, `show coop internal info repo`'],
        ['**Spine** (`ALPHA-SPINE-101`)', 'IS-IS Clos, COOP directory, MP-BGP EVPN RR', '`show coop internal info repo ep`, `show isis adjacency`, `show bgp l2vpn evpn`', '`show zoning-rule`, `acidiag avread`'],
        ['**External WAN** (`WAN-RTR-01`)', 'External eBGP (`AS 65500`), corporate routing', '`show bgp ipv4 unicast summary`, `show ip route`, `show bfd neighbors`', '`moquery`, `acidiag`, `show zoning-rule`'],
        ['**Workstation** (CI/Ops)', 'REST polling, offline tests, IaC dry-runs', '`curl` GET, `pytest`, `ansible-playbook --check`, `terraform plan`', 'Direct switch ASIC/COOP CLI']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A junior engineer logs into APIC-ALPHA-01 and cannot find `show endpoint` or `show zoning-rule` to debug an EPG-DB outage',
        causes: [
          'Endpoint tables (`EPM`) and hardware `zoning-rule` TCAM live on the **Leaf switches** (`Node 111/112`), not on the APIC controller.',
          'While APIC holds logical `fvCEp` inventory in the MIT (`moquery -c fvCEp`), hardware forwarding and TCAM inspection require SSHing directly to the target leaf.'
        ],
        resolution: [
          'Use `moquery -c fvCEp -f \'fv.CEp.ip=="10.103.1.40"\'` on `APIC-ALPHA-01` to identify which leaf (`Node 111`) hosts the endpoint.',
          'SSH to `Node 111` (or `attach` via APIC if configured) and run `show endpoint ip 10.103.1.40` and `show zoning-rule scope 2818049` directly on the leaf.'
        ]
      },
      {
        symptom: 'Checking `show endpoint` on ALPHA-SPINE-101 returns nothing for 10.103.1.40, leading the team to suspect Spine packet drops',
        causes: [
          'Spines do not populate local leaf `EPM` host tables (`show endpoint`); they store fabric-wide MAC/IP-to-Leaf-TEP bindings in the **COOP** repository.',
          'Checking leaf-style `show endpoint` on a spine creates a false negative.'
        ],
        resolution: [
          'Run `show coop internal info repo ep key 10.103.1.40` on `ALPHA-SPINE-101` to inspect the Spine COOP mapping.',
          'Verify `show isis adjacency` on `ALPHA-SPINE-101` to confirm healthy underlay links to `Node 111..116`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing a Cross-Role Read-Only Verification Drill Across APIC, Spine, Leaf & WAN-RTR-01',
      objectives: [
        'Practice switching cleanly between APIC, Spine, Leaf, and External Router diagnostic scopes without misplacing commands.',
        'Cross-verify logical `fvCEp` on APIC against concrete `show endpoint` on Leaf and COOP on Spine.'
      ],
      steps: [
        'On `APIC-ALPHA-01`, run `acidiag avread` and `moquery -c fvCEp` to locate `10.103.1.40` (`Node 111`).',
        'On `Node 111`, run `show endpoint ip 10.103.1.40` and `show zoning-rule scope 2818049`.',
        'On `ALPHA-SPINE-101`, run `show coop internal info repo ep key 10.103.1.40`; on `WAN-RTR-01`, run `show bgp ipv4 unicast summary`.'
      ]
    },
    interviewQA: [
      {
        q: 'Which device role runs `acidiag avread` vs `show zoning-rule` vs `show coop internal info repo ep`?',
        a: 'B1-B2: `acidiag avread` runs on the APIC controller, `show zoning-rule` runs on Leaf switches, and `show coop internal info repo ep` runs on Spine switches. Senior Detail: Each role exposes commands matching its plane: APIC manages cluster quorum (`avread`, `fnvread`) and MIT intent (`moquery`); Leaves enforce hardware TCAM contracts (`show zoning-rule`) and local EPM tables (`show endpoint`); and Spines maintain the COOP proxy directory (`show coop`) and IS-IS underlay (`show isis adjacency`). Follow-up: What runs on `WAN-RTR-01`? Standard IOS-XE/NX-OS routing commands like `show bgp ipv4 unicast summary` and `show ip route`.',
        difficulty: 'Foundation'
      },
      {
        q: 'Can you run `moquery` on a Nexus 9000 ACI Leaf switch, and how does its output differ from running `moquery` on APIC?',
        a: 'B1-B2: Yes—APIC `moquery` queries the fabric-wide logical policy database, whereas Leaf `moquery` queries only that specific switch’s concrete hardware-level objects. Senior Detail: On `APIC-ALPHA-01`, `moquery -c fvBD` shows logical `uni/tn-TEN-PRODUCTION/BD-BD-WEB-101`. On `Node 111`, `moquery -c l2BD` or `actrlRule` inspects the compiled `sys/` concrete MIT pushed by `policyMgr` via OpFlex—proving whether APIC intent actually materialized on that specific switch. Follow-up: When is Leaf `moquery` especially useful? When a fault clears on APIC yet hardware forwarding on one leaf still seems out of sync.',
        difficulty: 'Intermediate'
      },
      {
        q: 'During a `L3OUT-WAN-BGP` outage, why is checking `show bgp ipv4 unicast summary` on `ALPHA-BL-105` alone insufficient without also checking `WAN-RTR-01`?',
        a: 'B1-B2: `ALPHA-BL-105` only shows what the ACI border leaf sees; checking `WAN-RTR-01` proves whether routes are actually accepted, filtered, or asymmetric on the external corporate network. Senior Detail: `Node 115` might show `Established` and advertise `10.101.1.0/24`, while `WAN-RTR-01` drops it via an inbound `route-map`/prefix-list or prefers a stale path over `WAN-RTR-02` (`AS_PATH`/MED asymmetry). Comparing both RIBs (`Node 115` and `WAN-RTR-01`) isolates the exact policy boundary in seconds. Follow-up: Which Spine command helps verify whether `WAN-RTR-01`’s prefixes were redistributed into fabric MP-BGP EVPN? `show bgp l2vpn evpn` on `ALPHA-SPINE-101`.',
        difficulty: 'Senior'
      },
      {
        q: 'You are leading a P1 bridge call with a Linux sysadmin, a WAN engineer, and an ACI automation engineer. How do you assign read-only verification tasks across all five device roles in parallel?',
        a: 'B1-B2: Assign each specialist the exact read-only check for their layer so you isolate the failure in minutes instead of debugging serially. Senior Detail: In parallel: (1) ACI Ops checks `APIC-ALPHA-01` (`acidiag avread`, `faultInst`, `aaaModLR` recent edits), (2) Fabric engineer checks `Node 111` (`show interface`, `show endpoint`, `show zoning-rule`) and `ALPHA-SPINE-101` (`show coop`, `show isis`), (3) WAN engineer checks `WAN-RTR-01` (`show bgp`, `show ip route`), and (4) Automation engineer runs read-only REST/Git diff on the Automation Workstation to catch undocumented drift. Correlating all outputs immediately reveals whether the break is L1, TCAM, COOP, BGP, or recent config drift. Follow-up: Why enforce read-only commands first during parallel triage? So multiple engineers never make conflicting live mutations before root cause is proven.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco APIC Fundamentals Configuration Guide, Release 6.0(x)', url: REFS.apicFundamentals60 }
    ]
  });

})();
