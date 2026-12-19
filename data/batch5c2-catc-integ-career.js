/**
 * Batch 5C.2 Cisco Catalyst Center Expert Engineering — Module 4 (16 Topics: Waves 5 Part B & 6):
 * - Subcategory 9 (catc-enterprise-integrations): 8 topics (Integrated Management Plane CatC+ISE+Aruba+NetBox+ServiceNow+Splunk+Teams,
 *   SSOT vs Data Owner vs Operational vs Intended State, Event-Driven Webhooks & ITSM/SIEM Loops,
 *   Multi-System Conflict Resolution Without Auto-Deletion, Catalyst Center <-> Aruba Central Normalization,
 *   CI/CD GitOps Verification & Dry-Run Change Approvals, Least-Privilege Audit Trails, Enterprise Resilience Deps)
 * - Subcategory 10 (catc-interview-portfolio): 8 topics (Reachability vs Collection & 2000-Switch Reconciliation Defense,
 *   Pagination Truncation & Partial SWIM Interview Defense, Assurance Green-vs-Outage & SSOT Architecture Defense,
 *   Catalyst Center vs Aruba Central Comparison & Automation ROI Framing, STAR Worksheets 1-3: Inventory/Topology/SWIM,
 *   STAR Worksheets 4-6: Multivendor/Modernization/Complex Incident, Public GitHub Portfolio & Anonymization Playbook,
 *   Executive Presentation & Verifiable CV Achievement Framework)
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

  const addTopic = (vendor, catDef, subDef, topic, hours = 3) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some((t) => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') vendor.estimatedHours += hours;
    }
  };

  const CAT = {
    id: 'catalyst-center-masterclass',
    name: 'Catalyst Center Enterprise Engineering (2.3.7.x / 3.x)',
    icon: '🧭',
    summary: 'Complete Principal-level engineering mastery of Cisco Catalyst Center.'
  };

  const SUB_INTEG = {
    id: 'catc-enterprise-integrations',
    name: 'Enterprise Integrations, SSOT, NetBox, ITSM & Webhooks',
    summary: 'Integrating Catalyst Center with Cisco ISE, Aruba Central, NetBox, ServiceNow, Splunk, Teams, IPAM, and GitOps pipelines with non-destructive reconciliation.'
  };

  const SUB_CAREER = {
    id: 'catc-interview-portfolio',
    name: 'Principal Interview Masterclass, STAR Worksheets & Portfolio',
    summary: 'Senior/Principal Catalyst Center & Automation interview defense (with B1-B2 alternatives), 6 STAR worksheets, anonymization hygiene, and portfolio templates.'
  };

  const REFS = {
    itsm237: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/Catalyst-Center-Platform-Documentation/2-3-7/itsm-ig/b-cisco-catalyst-center-itsm-ig-2-3-7.html',
    itsm32: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/Catalyst-Center-Platform-Documentation/3_2_x/itsm_ig/cisco-catalyst-center-itsm-ig-3-2-x.html',
    plat237: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/Catalyst-Center-Platform-Documentation/2-3-7/user-guide/b-cisco-catalyst-center-platform-ug-2-3-7.html',
    plat33: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/Catalyst-Center-Platform-Documentation/3-3-x/user-guide/cisco-catalyst-center-platform-ug-3-3-x.html',
    iseTech: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/dna-center/tech_notes/b_reintegrate_cisco_ise_with_cisco_catalyst_center.html',
    admin237: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/admin_guide/b_cisco_catalyst_center_admin_guide_237.html',
    admin33: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-3-x/admin-guide/cisco-catalyst-center-admin-guide-3-3-x.html',
    devnet: 'https://developer.cisco.com/docs/dna-center/',
    ds237: 'https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/dna-center/nb-06-dna-center-data-sheet-cte-en.html',
    commonPol: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/cisco-validated-solution-profiles/common-policy-integration-guide.html',
    iosxeUp: 'https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9300-series-switches/216231-upgrade-guide-for-cisco-catalyst-9000-sw.html'
  };

  // =========================================================================
  // SUBCATEGORY 9: ENTERPRISE INTEGRATIONS & SSOT (8 Topics)
  // =========================================================================

  addTopic(cisco, CAT, SUB_INTEG, {
    id: 'catc-integ-multivendor-control-ecosystem',
    title: 'Integrated Enterprise Architecture: Catalyst Center, ISE, Aruba Central, NetBox, ServiceNow & Splunk',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Connect Catalyst Center cleanly into an enterprise operations fabric alongside Cisco ISE, Aruba Central, NetBox DCIM/IPAM, ServiceNow ITSM, Splunk SIEM, and Microsoft Teams without creating feedback loops.',
    tags: ['Integration Architecture', 'NetBox', 'ServiceNow', 'Splunk', 'Aruba Central', 'Microsoft Teams'],
    overview: 'Real international enterprises rarely run Cisco alone: factories run Catalyst 9200/9300/9500 under Catalyst Center, wireless/remote sites run HPE Aruba APs/gateways under Aruba Central, NAC runs on Cisco ISE, hardware/racks/IP allocations live in NetBox + Enterprise IPAM, change tickets live in ServiceNow, logs hit Splunk, and P1 NOC alerts route to Microsoft Teams! Without clear **ownership boundaries**, connecting these platforms triggers circular feedback loops where Controller-A overwrites CMDB data updated by Team-B.',
    keyConcepts: [
      { term: 'Architectural Planes Separation (Control vs Identity vs SSOT vs ITSM vs Observability)', detail: '**NetBox/IPAM** owns rack/cable/site/subnet intent (`Intended State`). **Catalyst Center & Aruba Central** manage vendor hardware state (`Operational LAN/WLAN Control`). **Cisco ISE** owns endpoint identity & TrustSec/RADIUS authorization. **ServiceNow** owns change approvals & CMDB business ownership. **Splunk / Teams** consume events cleanly downstream.' },
      { term: 'Unidirectional Event vs Reconciliation Data Flows', detail: 'Avoid circular two-way auto-write loops (`NetBox -> CatC -> NetBox -> ServiceNow` triggering endless webhooks!). Keep Intended State pushing top-down (`NetBox/Git -> Provision`), and Observed Telemetry reporting bottom-up (`Controllers -> Reconciliation Report / SIEM`).' },
      { term: 'Integration API Bundles & ServiceNow CMDB Adapter', detail: 'Catalyst Center Platform bundles include ServiceNow ITSM/CMDB connectors synchronizing device inventories and creating P1 incident tickets automatically when Assurance triggers actionable Issues—require bundle activation and rate control.' }
    ],
    architectureDetails: [
      'Data flow in our 50-site synthetic architecture: NetBox holds rack U, site IDs, and summary subnets (`Intent`); Catalyst Center (`2,000 Cisco switches`) & Aruba Central (`multi-vendor branch wireless/switches`) report live observed state nightly into a **Normalization & Reconciliation Pipeline** (`labs/catc-aruba-central-normalizer/` + `labs/catc-netbox-reconciliation/`), highlighting diffs for human triage and updating ServiceNow operational tables.',
      'Precondition & Risk Warning: Activating two-way ServiceNow/NetBox auto-sync without reconciliation quarantining deletes real in-maintenance hardware records whenever a branch switch temporarily goes offline (`Unreachable`).',
      'Deterministic Rollback: Toggle ITSM/Webhook integration bundles individually per destination in `Platform > Manage > Bundles`, retaining read-only pull diagnostics intact while debugging noisy event loops.'
    ],
    cliConfigs: [
      {
        title: '50-Site Multivendor Data-Flow & Ownership Map (Synthetic Architecture)',
        platform: 'Cisco Catalyst Center 2.3.7.x / Aruba Central / ISE 3.3+ / NetBox v4 Matrix',
        code: `# SYSTEM            | PRIMARY ROLE               | AUTHORITATIVE FOR
# ------------------|----------------------------|-------------------------------------------
# NetBox + IPAM     | Intended Physical / IPAM   | Sites, Racks, Subnets, Target Hostnames
# Catalyst Center   | Cisco Campus Controller    | C9K Operational State, SWIM, Assurance, PnP
# Aruba Central     | Multi-vendor Branch/WLAN   | AOS-CX / Aruba AP Operational Telemetry
# Cisco ISE         | NAC Identity Authority     | NAD Secrets, 802.1X Policy, pxGrid SGTs
# ServiceNow (ITSM) | Change & Incident Workflow | CAB Approvals, CMDB Asset Owner, P1 Tickets
# Splunk + MS Teams | SIEM & NOC Alerting        | Audit Logs, Syslog, Deduplicated Event Push`
      },
      {
        title: 'Webhook Event Routing Safeguard (Python Middleware Pattern)',
        platform: 'Python 3.11+ Integration Event Filter',
        code: `NOISY_IGNORED = {"AP_TRANSIENT_ROAM_INFO"}
def route_catc_event(event: dict) -> str:
    sev = int(event.get("severity", 5))
    cat = event.get("category", "")
    if event.get("eventId") in NOISY_IGNORED:
        return "DROP_NOISE"
    if sev <= 2:
        return "CREATE_SERVICENOW_P1_AND_TEAMS_ALERT"
    if cat == "SWIM":
        return "FORWARD_SPLUNK_AUDIT_LOG"
    return "ARCHIVE_ONLY"`
      }
    ],
    expected: 'Simulated evidence: Event-driven enterprise ecosystem design separates authoritative intent (NetBox) from operational telemetry (CatC, Aruba Central, ISE, Splunk, ServiceNow) without feedback loops.',
    comparisonTable: {
      title: 'Platform Integration Anti-Patterns vs Safe Enterprise Architecture',
      headers: ['Integration Scope', 'Broken Anti-Pattern', 'Safe Production Design'],
      rows: [
        ['`CatC <-> NetBox`', 'Auto-delete NetBox rows when switch ping drops', 'Non-destructive delta report (`Quarantine Diff`) before retire'],
        ['`CatC <-> ServiceNow`', 'Forward every severity 1–5 informational log -> 5,000 tickets/day!', 'Deduplicate + filter strictly `P1/P2` actionable Assurance Issues'],
        ['`CatC <-> ISE`', 'Manage NADs manually on ISE & re-IP switches in CatC independently', 'Synchronize site NAD creation via ERS + subscribe `pxGrid` cleanly'],
        ['`CatC + Aruba Central`', 'Maintain separate incompatible CSV spreadsheets', 'Canonical normalized schema (`hostname`, `vendor`, `serial`, `site`, `os`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Enabling Catalyst Center ServiceNow Event Connector floods ServiceNow IT queue with 4,200 P2 tickets overnight',
        causes: ['Subscription mapped ALL Assurance events (including transient client auth/roam warnings across 4,000 devices) without severity filtering or flap suppression timers.'],
        resolution: ['Filter webhook Event Subscriptions strictly to persistent infrastructure Issues (`P1/P2`, device/uplink down, cert expiry) and add correlation deduplication cleanly in middleware.']
      },
      {
        symptom: 'NetBox CMDB shows 18 switches deleted permanently after a fiber maintenance cut isolated Plant #4 overnight',
        causes: ['CMDB sync script treated HTTP 200 absence or `Unreachable` state from Catalyst Center as "decommissioned" and issued `DELETE /api/dcim/devices/` blindly!'],
        resolution: ['Remove auto-DELETE permission completely from sync scripts; transition stale/missing switches to **`Quarantine / Audit Review`** state requiring human sign-off!']
      }
    ],
    interviewQA: [
      { q: 'How would you architect a clean integration across Catalyst Center, Cisco ISE, Aruba Central, NetBox, ServiceNow, and Splunk without creating circular conflicts?', a: 'B1-B2: Give each system one clear job so data flows in one clear direction instead of overwriting itself. Senior Detail: Enforce strict domain ownership: NetBox/IPAM governs intended sites, racks, and CIDR allocations; Catalyst Center and Aruba Central remain operational controllers; Cisco ISE owns NAC policy; ServiceNow owns CAB tickets & business asset state; Splunk/Teams aggregate filtered alerts. Sync operational controllers into NetBox via non-destructive reconciliation reports rather than blind bi-directional overwrites.', difficulty: 'Principal' },
      { q: 'Why must Catalyst Center -> ServiceNow incident integrations filter and deduplicate Assurance events before creating tickets?', a: 'Raw 4,000-device wireless/wired environments generate thousands of transient client and roaming alerts daily; un-filtered webhooks overwhelm ITSM queues and hide true Priority-1 plant link failures.', difficulty: 'Senior' },
      { q: 'What happens operationally when both NetBox and Catalyst Center are configured with automated write permissions back onto each other?', a: 'A minor human typo or transient collection glitch in either platform propagates circularly across both systems—confusing operators on which side holds true physical reality.', difficulty: 'Senior' },
      { q: 'How does Catalyst Center Platform licensing/bundles affect ServiceNow ITSM and Webhook connectors?', a: 'Native Event Subscriptions, Webhooks, and packaged ServiceNow ITSM workflows reside under Catalyst Center **Platform** capabilities/bundles; verify package activation and Advantage licensing compatibility beforehand.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Validate Event Filtering & Non-Destructive Multi-Platform Ownership',
      objectives: ['Offline webhook JSON & CMDB diff specs (`labs/catc-event-webhook-processor/`)'],
      steps: [
        'Run `route_catc_event()` against P1 uplink drops vs informational AP noise.',
        'Map clear `Data Owner` labels across NetBox, Catalyst Center, Aruba Central, ISE, and ServiceNow.',
        'Verify non-destructive delete quarantine policy on unreachable branches.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center ITSM Integration Guide, Release 3.2.x / 3.3.x', url: REFS.itsm32 },
      { label: 'Cisco Catalyst Center ITSM Integration Guide, Release 2.3.7.x', url: REFS.itsm237 }
    ]
  });

  addTopic(cisco, CAT, SUB_INTEG, {
    id: 'catc-ssot-data-owner-conflict-resolution',
    title: 'Single Source of Truth (SSOT) vs Operational State: Conflict Resolution Without Deleting Valid Records',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Distinguish Intended State, Operational State, Data Owner, and SSOT explicitly when NetBox, Catalyst Center, Cisco ISE, and ServiceNow disagree over the same physical hardware asset.',
    tags: ['SSOT', 'Source of Truth', 'Data Owner', 'Reconciliation', 'Conflict Resolution'],
    overview: '"Build a Single Source of Truth (SSOT)" is easy to say on a slide and brutal in real operations! Suppose NetBox says switch `PL-S01-SW11` has serial `FOC2401101X` on `10.240.0.12`, Catalyst Center reports `FOC2401101X, FOC2401202X` (an added stack member!) in `Managed` state, and ServiceNow CMDB still shows an old 2022 retired hostname! Resolving multi-system disagreement requires separating **Authority by Attribute** (`Data Owner`), **Intended vs Observed State**, and **Quarantine-Before-Mutate reconciliation**.',
    keyConcepts: [
      { term: 'Intended State vs Observed Operational State', detail: '**Intended State** (NetBox / Git): "PL-S01-SW11 SHOULD run 17.12.4 in Building B1 on Mgmt IP `10.240.0.12`." **Observed State** (Catalyst Center Discovery / API): "Live SNMP/SSH proves Chassis `FOC2401101X` currently boots `17.9.4a` in Building B1." Never collapse Intent and Reality into one overwritten field—compare them!' },
      { term: 'Per-Attribute Data Ownership Matrix (Federated SSOT)', detail: 'No single database owns every attribute! **Finance/ServiceNow** owns Warranty/Asset Tag/Cost Center. **NetBox** owns Rack/Port Patching/VLAN Allocations/Summary Subnets. **Catalyst Center** owns live Software Version, Serial Discovery, Physical Interface counters, and Assurance health.' },
      { term: 'Safe Reconciliation Without Auto-Deletion', detail: 'Classify every disagreement cleanly into actionable buckets: `(A) Observed_Only` (undocumented brownfield switch -> ticket to onboard to NetBox), `(B) Intent_Only` (ordered/uninstalled switch -> hold, do NOT delete!), `(C) Attribute_Mismatch` (serial/IP/site conflict -> flag for review), `(D) Stale_Partial` (ignore until controller resync recovers).' }
    ],
    architectureDetails: [
      'Why auto-deleting `Intent_Only` records breaks rollouts: Procurement enters ordered C9300 switches into NetBox (`Planned`/`Staged`) weeks before physical unboxing! A naive script comparing `NetBox vs Catalyst Center` sees zero live switch and wrongly deletes planned assets!',
      'Stack-split edge case: When a tech snaps a second member onto an existing stack overnight without updating NetBox Virtual Chassis bays, Catalyst Center detects `2` physical serials cleanly (`Observed`). Reconciliation highlights `NEW_STACK_MEMBER_DETECTED` cleanly rather than overwriting primary asset serial!',
      'Precondition & Risk Warning: Never push automated corrective writes back onto NetBox, ISE, or Catalyst Center if Catalyst Center source confidence fails `/count` pagination parity OR device shows `Partial Collection Failure`.',
      'Deterministic Rollback: Output reconciliation deltas as structured versioned JSON/Markdown Audit Reports first; write approved updates transactionally with `change_ticket` audit IDs and pre-mutation NetBox object snapshots.'
    ],
    cliConfigs: [
      {
        title: 'Four-Way Conflict Classifier (Intent vs Live Observed State — Python 3.11+)',
        platform: 'Python 3.11+ Multi-System Reconciliation Engine',
        code: `def classify_asset_conflict(intent: dict | None, observed: dict | None) -> str:
    if intent and not observed:
        # Could be Planned/Staged hardware or genuine outage — NEVER auto-delete!
        return "INTENT_ONLY_REVIEW" if intent.get("status") != "active" else "MISSING_FROM_LIVE_NETWORK"
    if observed and not intent:
        return "SHADOW_IT_OR_UNRECORDED_DEVICE"
    if observed.get("collectionStatus") != "Managed":
        return "UNTRUSTED_PARTIAL_COLLECTION_HOLD"
    if intent.get("serial") not in (observed.get("serialNumber") or ""):
        return "SERIAL_RMA_OR_STACK_EXPANSION_MISMATCH"
    if intent.get("siteCode") != observed.get("siteCode"):
        return "SITE_PLACEMENT_DRIFT"
    return "RECONCILED_CLEAN"`
      },
      {
        title: 'Federated Data Owner Contract (JSON Schema Governance)',
        platform: 'NetBox v4 / Cisco Catalyst Center 2.3.7.x SSOT Governance Policy',
        code: `{
  "attribute_owners": {
    "asset_cost_center_owner": "ServiceNow_CMDB",
    "rack_elevation_patch_cabling_ip_plan": "NetBox_SSOT",
    "discovered_serials_running_os_link_state": "Catalyst_Center_&_Aruba_Central",
    "nac_auth_profiles_sgt_bindings": "Cisco_ISE"
  }
}`
      }
    ],
    expected: 'Simulated evidence: Four-way reconciliation classifies `in_sync`, `stale_inventory`, `missing_in_cmdb`, and `rma_serial_conflict` safely without issuing automated `DELETE` calls against NetBox.',
    comparisonTable: {
      title: 'When Systems Disagree: Exact Resolution Policy',
      headers: ['Disagreement Case', 'NetBox Says', 'Catalyst Center Says', 'Safe Resolution Policy'],
      rows: [
        ['**Ordered / Uninstalled Gear**', '`Planned` switch exists', 'Absent from `/network-device`', 'Keep in NetBox (`INTENT_ONLY`); zero deletion'],
        ['**Tech Added Stack Member #2**', '1 chassis serial (`SN1`)', '2 serials (`SN1, SN2`) `Managed`', 'Trusted hardware discovery -> propose adding Bay 2 to NetBox Virtual Chassis'],
        ['**Brownfield Rogue Closet**', 'Missing', '`Reachable` + `Managed` switch', 'Flag `SHADOW_IT_UNRECORDED` -> review & add to CMDB'],
        ['**Partial Collection Glitch**', '`17.12.4`', '`Partial Collection Failure` (`17.6`)', 'HOLD (`UNTRUSTED`) -> repair switch SSH/SNMP first before trusting OS']
      ]
    },
    troubleshooting: [
      {
        symptom: 'NetBox CMDB and Catalyst Center disagree on building site placement for 14 moved closet switches after an office reorganization',
        causes: ['Hardware team updated NetBox building tags cleanly, while Catalyst Center Inventory Site Assignment stayed pinned to the legacy area (`SITE_PLACEMENT_DRIFT`).'],
        resolution: ['Run reconciliation audit (`classify_asset_conflict()`), confirm physical wiring/LLDP uplink site match, and execute controlled Site re-assignment in Catalyst Center (noting Wireless/IP pool caveats!).']
      },
      {
        symptom: 'Automated script flags 40 brand-new warehouse switches sitting in shipping boxes as "Decommissioned / Missing" and cancels IP reservations in NetBox',
        causes: ['Reconciler treated `status == planned/staged` switches absent from live Catalyst Center polling as retired rather than pre-staged assets!'],
        resolution: ['Inspect `status` lifecycle state (`planned`, `staged`, `active`, `decommissioning`) explicitly before flagging missing operational gear.']
      }
    ],
    interviewQA: [
      { q: 'How would you design a Single Source of Truth (SSOT) when NetBox, Catalyst Center, Cisco ISE, and ServiceNow all store conflicting data about the same switches?', a: 'B1-B2: Assign clear attribute ownership and compare Intent vs Reality without auto-deleting mismatches. Senior Detail: True SSOT is federated by attribute (`NetBox` owns racks, cables, CIDR plans & intended state; `Catalyst Center` observes live serials, running OS & ports; `ServiceNow` owns financial asset metadata & CAB; `ISE` owns NAC NAD trust). Separate Intended vs Observed models, verify `/count` + `collectionStatus == Managed`, and route conflicts (`SERIAL_MISMATCH`, `SITE_DRIFT`) through non-destructive human-reviewed queues instead of blind auto-deletes.', difficulty: 'Principal' },
      { q: 'Why is flattening "Observed live switch inventory" back into "Intended SSOT" dangerous?', a: 'If someone unplugs a switch or connects an unauthorized hub on the shop floor, overwriting your Intended SSOT silently legitimizes the outage or rogue device instead of raising a drift alarm!', difficulty: 'Principal' },
      { q: 'A tech swaps an RMA switch at 03:00 AM without updating NetBox or ServiceNow. How does a well-built reconciler detect and fix it safely?', a: 'It matches existing hostname/Mgmt IP with a new `Managed` Catalyst Center serial (`SERIAL_RMA_MISMATCH`), confirms old serial unreachable, preserves historical rack location cleanly, and opens a ticket/diff to log the RMA replacement serial.', difficulty: 'Senior' },
      { q: 'Why must lifecycle state (`planned`, `staged`, `active`) exist inside any NetBox <-> Catalyst Center reconciliation engine?', a: 'Switches staged or awaiting installation exist legitimately in NetBox *prior* to powering up or passing PnP discovery; ignoring lifecycle status falsely flags greenfield builds as broken.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Run Non-Destructive Conflict Classifier Across NetBox & Catalyst Center JSON',
      objectives: ['Offline Python package `labs/catc-netbox-reconciler/`'],
      steps: [
        'Run `classify_asset_conflict()` on `Planned` NetBox switches, `Partial Collection` glitches, and multi-serial StackWise diffs.',
        'Verify zero automatic deletions occur when Catalyst Center data is stale or incomplete.',
        'Inspect `labs/catc-netbox-reconciler/` test assertions.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center Platform User Guide, Release 3.3.x', url: REFS.plat33 },
      { label: 'Cisco Catalyst Center ITSM Integration Guide, Release 3.2.x / 3.3.x', url: REFS.itsm32 }
    ]
  });

  addTopic(cisco, CAT, SUB_INTEG, {
    id: 'catc-integ-webhooks-events-siem-chatops',
    title: 'Event-Driven Webhooks, Platform Notifications, SIEM Correlation & Microsoft Teams ChatOps',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Configure Catalyst Center Platform Event Subscriptions and HTTPS webhooks feeding Splunk SIEM, ServiceNow, and Microsoft Teams channels securely with HMAC/TLS validation and alert fatigue filters.',
    tags: ['Webhooks', 'Event Notifications', 'Splunk', 'Microsoft Teams', 'SIEM', 'ChatOps'],
    overview: 'Polling `/dna/intent/api/v1/issues` every 30 seconds across 4,000 devices wastes API budgets cleanly avoided by **Event-Driven Integrations**. Catalyst Center Platform **Event Catalog & Webhook Destinations** push instant JSON payloads over HTTPS whenever Assurance raises high-severity issues, SWIM completes waves, or Compliance drift triggers—enabling clean SIEM correlation in Splunk and real-time adaptive cards in Microsoft Teams / Slack.',
    keyConcepts: [
      { term: 'Event Catalog Categories & Severity Routing', detail: 'Subscribe selectively by event domain (`NETWORK_ISSUE`, `SWIM`, `DEVICE_COMPLIANCE`, `SYSTEM_HEALTH`) and severity threshold rather than forwarding noisy `INFO` chatter to ChatOps or ITSM!' },
      { term: 'Secure Webhook Transport (`HTTPS + Auth Headers + Payload Sanitizing`)', detail: 'Sign webhook endpoints with TLS + custom secret Bearer/HMAC headers inside Catalyst Center Destination settings, and enforce strict rate-limiting/deduplication middleware in front of Microsoft Teams / Slack webhook URLs.' },
      { term: 'Audit Trails & Immutable SIEM Retention (`Splunk`)', detail: 'Dual-feed both Catalyst Center Platform audit/syslog streams AND switch hardware syslogs into Splunk SIEM so security investigators prove *which admin/API token* launched a template or SWIM activation alongside switch console timestamps.' }
    ],
    architectureDetails: [
      'Teams webhook throttling caveat: Microsoft Teams/Workflows incoming webhooks throttle burst messages sharply (`~4–5 req/sec`); sending a burst of 200 unreachable AP alerts during a regional switch reload gets dropped with HTTP `429`! Aggregate alerts per site (`"PL-S01-MFG: 1 Switch + 14 APs Unreachable — Possible Root Switch Failure"`) before posting to Teams!',
      'Parent-Child Correlation suppression: Suppressing child AP alerts underneath an unreachable PoE switch avoids drowning NOC ChatOps rooms whenever one core closet loses UPS power.',
      'Precondition & Risk Warning: NEVER embed Catalyst Center API tokens, SNMP secrets, or raw switch passwords inside webhook ChatOps payloads sent to general Slack/Teams rooms.',
      'Deterministic Rollback: Disable rogue noisy Event Subscription instances instantly via `Platform > Developer Toolkit > Event Notifications` without affecting switch telemetry or Assurance collection.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst Center Event Webhook JSON Payload & Safe ChatOps Summary Builder',
        platform: 'Python 3.11+ Middleware Webhook Handler (Simulated)',
        code: `def format_teams_alert_card(event: dict) -> dict:
    # Strip internal details cleanly, highlight site, severity, and runbook link!
    return {
        "title": f"[{event.get('severity', 'P?')}] Catalyst Center Event: {event.get('name')}",
        "site": event.get("siteHierarchy", "Unknown Site"),
        "category": event.get("category", "ASSURANCE"),
        "instance_id": event.get("instanceId"),
        "summary": str(event.get("description", ""))[:240],
        "action": "Correlate Device 360 & ISP/WAN reachability before paging site hands."
    }`
      },
      {
        title: 'Splunk SIEM Dual-Source Audit Trail Correlation Strategy',
        platform: 'Splunk SIEM / Cisco Catalyst Center 2.3.7.x Audit Query Concept',
        code: `# Correlate Catalyst Center Platform API User actions + IOS-XE Switch CLI config events:
# index=network (sourcetype="cisco:catc:audit" OR sourcetype="cisco:ios")
# | stats values(user) values(task_action) by device_hostname, _time`
      }
    ],
    expected: 'Simulated evidence: Webhook listener deduplicates parent/child alerts for MS Teams, redacts secret fields, forwards structured events to Splunk, and pairs a low-rate `/issues` fallback poll.',
    comparisonTable: {
      title: 'Polling vs Event-Driven Webhook Integration Trade-Offs',
      headers: ['Pattern', 'Latency', 'Controller Overhead & Resilience'],
      rows: [
        ['**Scheduled Polling (`/issues` every 5m)**', 'Up to 5m delay', 'Steady background API load; handles missed bursts if endpoint offline'],
        ['**HTTPS Webhooks (`Event Notifications`)**', 'Seconds (`Near real-time`)', 'Zero wasted empty polls; **requires backup polling sync (`every 30m`) in case webhook receiver restarted!**']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Microsoft Teams NOC channel missed a 3-hour outage alert overnight even though Assurance logged `P1` Issue cleanly',
        causes: ['Upstream Teams webhook returned HTTP `429` due to unaggregated storm of 85 AP disconnect alerts OR Catalyst Center outbound HTTPS lacked corporate proxy exception / TLS sub-CA trust!'],
        resolution: ['Import webhook endpoint Root/SubCA into Catalyst Center Trustpool, aggregate child alerts in middleware, AND schedule a lightweight 15-min fallback `/issues?priority=P1` poller in case webhook delivery drops!']
      },
      {
        symptom: 'SIEM audit trail fails to show which human engineer triggered an unexpected switch reload via Catalyst Center API',
        causes: ['Ten engineers shared one generic `api-admin` service user without individual RBAC tokens or linked ITSM Change Ticket metadata.'],
        resolution: ['Assign individual SAML logins for GUI users and scoped per-pipeline service tokens tied to CI/CD job run IDs & ServiceNow `CHG` numbers cleanly.']
      }
    ],
    interviewQA: [
      { q: 'Why does an enterprise monitoring setup pair Event-Driven Webhooks with a low-frequency fallback REST poll rather than relying 100% on webhooks alone?', a: 'B1-B2: Webhooks give instant alerts, while a periodic poll catches anything missed if the webhook receiver went down. Senior Detail: Webhooks deliver sub-second notifications cleanly without hammering Kong, yet HTTPS webhook pushes can fail during receiver restarts or Teams `429` storms. A lightweight 15–30 minute `/issues` reconciliation sweep catches missed events so critical P1 alerts are never silently dropped.', difficulty: 'Principal' },
      { q: 'How do you stop a power blip on one PoE access switch from spamming 40 individual Microsoft Teams alerts in 2 seconds?', a: 'Route Catalyst Center webhooks through a lightweight correlation middleware that deduplicates and suppresses child AP events beneath an unreachable parent switch (posting ONE clean aggregated incident card per site).', difficulty: 'Senior' },
      { q: 'Why does Catalyst Center webhook delivery to internal/cloud endpoints frequently fail right after initial setup?', a: 'Usually either the webhook server’s Enterprise/Public CA chain wasn’t uploaded into Catalyst Center’s Trustpool, or corporate proxy rules blocked outbound webhook egress.', difficulty: 'Senior' },
      { q: 'How do security audits trace an API-triggered change across Catalyst Center and IOS-XE switches in Splunk?', a: 'Correlate Catalyst Center Platform audit logs (`user`, `source IP`, `API endpoint`, `taskId`) with IOS-XE TACACS+ accounting and `%SYS-5-CONFIG_I` syslogs timestamped via synchronized NTP.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Process, Deduplicate & Route Catalyst Center Webhook Events Safely',
      objectives: ['Offline package `labs/catc-event-webhook-processor/`'],
      steps: [
        'Run `labs/catc-event-webhook-processor/test_event_webhook_processor.py` verifying deduplication and severity routing.',
        'Inspect parent-child suppression rule keeping ChatOps noise down during switch outages.',
        'Verify webhook payloads redact secrets/tokens.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center Platform User Guide, Release 2.3.7.x', url: REFS.plat237 },
      { label: 'Cisco Catalyst Center ITSM Integration Guide, Release 3.2.x / 3.3.x', url: REFS.itsm32 }
    ]
  });

  addTopic(cisco, CAT, SUB_INTEG, {
    id: 'catc-integ-aruba-central-multivendor-normalization',
    title: 'Unified Multi-Vendor Operations: Normalizing Catalyst Center & HPE Aruba Central Inventories',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Normalize divergent API schemas, pagination models (1-based `offset/limit` vs token/offset cursors), health scales, and stack abstractions across Cisco Catalyst Center and HPE Aruba Central into one vendor-neutral inventory.',
    tags: ['Aruba Central', 'Multi-Vendor', 'Normalization', 'Unified Inventory', 'API Comparison'],
    overview: 'Multinational organizations acquiring plants or running best-of-breed wireless frequently manage **Catalyst switching under Catalyst Center** alongside **Aruba CX / Instant APs under HPE Aruba Central**. Building unified executive capacity dashboards, security audits, or NetBox reconcilers requires **schema normalization**: mapping Catalyst Center’s 1-based `/network-device` JSON and `1–10` health scores cleanly alongside Aruba Central’s switch/AP REST endpoints onto a **single vendor-neutral canonical device schema**!',
    keyConcepts: [
      { term: 'Canonical Multi-Vendor Device Schema', detail: 'Transform vendor payloads cleanly into uniform fields: `canonical_id`, `vendor` (`cisco`|`aruba`), `hostname`, `mgmt_ip`, `device_type` (`switch`|`ap`|`wlc`|`gateway`), `model`, `serials[]` (atomic list supporting BOTH Cisco StackWise AND Aruba VSF/VSX pairs!), `os_version`, `site_code`, `status` (`online`|`partial`|`offline`), and `health_pct` (`0–100`).' },
      { term: 'StackWise / SVL vs Aruba VSF / VSX Normalization Rules', detail: 'Cisco Catalyst Center groups StackWise/SVL members into 1 logical record with comma-delimited serial strings; Aruba Central VSX pairs often report two separate chassis records sharing one VSX cluster ID or virtual stack member records—normalizers MUST deduplicate or model chassis consistently so CFO/asset counts stay apples-to-apples!' },
      { term: 'Pagination & Token Differences Across Controllers', detail: 'Catalyst Center uses 1-hour `X-Auth-Token` + 1-based `offset`/`limit<=500`. Aruba Central (`Classic` vs `New Central` OAuth2 refresh tokens) uses access/refresh token flows with offset/limit or cursor pagination & strict daily rate caps—isolate per-vendor collectors cleanly behind adapter classes!' }
    ],
    architectureDetails: [
      'Normalized health scoring discipline: Catalyst Center uses `1–10` integers (`10=healthy`), whereas external controllers/telemetry may expose boolean `Up/Down` or percentage metrics; map cleanly (`score * 10 = health_pct`) while explicitly annotating `metric_source` so comparisons never hide semantic differences!',
      'Site code alignment across both controllers: Enforce the EXACT same canonical `CC-SSS-TYP` site naming convention (`PL-S01-MFG`) inside both Catalyst Center Buildings AND Aruba Central Site/Group tags so cross-vendor site joins succeed without fragile fuzzy regexes!',
      'Precondition & Risk Warning: Never merge Cisco ISE TrustSec SGTs and Aruba ClearPass roles blindly inside one unified enforcement table without verifying SXP/switch capability boundaries at vendor borders.',
      'Deterministic Rollback: Keep raw vendor JSON dumps preserved separately (`raw_catc/`, `raw_aruba/`) alongside the normalized CSV/JSON catalog so schema mapping adjustments re-run cleanly offline without re-polling controllers.'
    ],
    cliConfigs: [
      {
        title: 'Vendor-Neutral Device Normalizer Function (Cisco CatC + Aruba Central — Python)',
        platform: 'Python 3.11+ Multi-Vendor Normalizer (`labs/catc-aruba-central-normalizer/`)',
        code: `def normalize_record(vendor: str, raw: dict) -> dict:
    if vendor == "cisco_catc":
        serials = [s.strip() for s in (raw.get("serialNumber") or "").split(",") if s.strip()]
        return {
            "vendor": "cisco", "hostname": raw["hostname"], "mgmt_ip": raw["managementIpAddress"],
            "model": (raw.get("platformId") or "").split(",")[0].strip(), "serials": serials,
            "os_version": raw.get("softwareVersion") or "UNKNOWN",
            "status": "online" if raw.get("collectionStatus") == "Managed" else "degraded",
            "health_pct": int(raw.get("healthScore", 0)) * 10, "site_code": raw.get("siteCode", "UNASSIGNED"),
        }
    elif vendor == "aruba_central":
        return {
            "vendor": "aruba", "hostname": raw["name"], "mgmt_ip": raw["ip_address"],
            "model": raw.get("model", "UNKNOWN"), "serials": [raw["serial"]] if raw.get("serial") else [],
            "os_version": raw.get("firmware_version") or "UNKNOWN",
            "status": "online" if raw.get("status") == "Up" else "offline",
            "health_pct": 100 if raw.get("status") == "Up" else 0, "site_code": raw.get("site", "UNASSIGNED"),
        }
    raise ValueError(f"Unsupported vendor adapter: {vendor}")`
      },
      {
        title: 'Multi-Vendor Inventory Capacity Rollup Output (Simulated)',
        platform: 'Python 3.11+ / Canonical Multi-Vendor JSON Output Schema v1',
        code: `{
  "total_logical_devices": 4800,
  "total_physical_chassis": 6420,
  "by_vendor": { "cisco": 4000, "aruba": 800 },
  "unified_site_coverage": 50
}`
      }
    ],
    expected: 'Simulated evidence: Canonical Python normalizer ingests both Catalyst Center `/network-device` and Aruba Central `/monitoring/v2/switches` JSON into one unified schema with explicit vendor capabilities.',
    comparisonTable: {
      title: 'Catalyst Center vs HPE Aruba Central Operational Normalization',
      headers: ['Dimension', 'Cisco Catalyst Center', 'HPE Aruba Central'],
      rows: [
        ['**Hosting Model**', 'On-Premises DN3/DN4 Appliance or Customer Virtual (ESXi/AWS/Azure/KVM)', 'Cloud-Native SaaS (multi-region clusters; on-prem AirWave legacy separate)'],
        ['**API Auth Model**', 'HTTP Basic -> `X-Auth-Token` (1h JWT)', 'OAuth2 Access + Refresh Token / API Gateway client creds'],
        ['**Switch Stacking Record**', '1 logical record w/ comma-separated member serials', 'VSF stack (`stack_id`/members) or dual independent VSX peer records'],
        ['**Health Score Model**', '1–10 Assurance composite score', 'Site/Device Status (`Up/Down`) + AIOps health insights']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Executive unified fleet dashboard shows Aruba switches having 2x hardware ratio per logical pair compared to Cisco SVL switches',
        causes: ['Normalizer counted Aruba VSX primary/secondary chassis records as 2 logical switches while counting a Catalyst 9500 SVL pair as 1 logical switch without normalizing chassis-vs-control-plane rules cleanly.'],
        resolution: ['Store BOTH `logical_control_planes` AND explicit `physical_chassis[]` arrays cleanly in the canonical schema so both Catalyst SVL and Aruba VSX align consistently!']
      },
      {
        symptom: 'Site join fails leaving 300 Aruba APs unmapped against Catalyst switch buildings inside the unified capacity dashboard',
        causes: ['Catalyst Center named sites `PL-S01-MFG` while Aruba Central admins used free-text `Poland Plant Krakow 01`.'],
        resolution: ['Standardize canonical `CC-SSS-TYP` site keys across both platforms cleanly (or map via explicit immutable Site ID crosswalk table in Git/NetBox).']
      }
    ],
    interviewQA: [
      { q: 'How would you compare Cisco Catalyst Center and HPE Aruba Central technically, and how do you unify their inventories via Python?', a: 'B1-B2: Catalyst Center is customer-hosted (appliance/VA) for Cisco estates while Aruba Central is SaaS cloud-managed; unify them by translating both API JSON outputs into one common canonical schema. Senior Detail: Contrast hosting (customer DN3/DN4/VA vs HPE SaaS), auth (`1h JWT` vs `OAuth2`), and stack representation (`1 logical SVL/stack CSV` vs `VSF/VSX peer records`). Build thin per-vendor adapters normalizing into canonical `{hostname, mgmt_ip, serials[], os_version, site_code, status}` while tracking BOTH logical and physical chassis counts.', difficulty: 'Principal' },
      { q: 'Why do multi-vendor executive counts go wrong if you blindly sum Cisco `/network-device/count` + Aruba Central switch rows?', a: 'Cisco counts an 8-switch stack or 2-switch SVL pair as `1`, while Aruba Central VSX counts 2 physical peer switches separately—requiring explicit chassis normalization!', difficulty: 'Principal' },
      { q: 'How do you preserve troubleshooting traceability when building a multi-vendor normalizer across two controllers?', a: 'Always persist original `raw_vendor_id`, `vendor`, and source timestamps (`last_collected_utc`) on every normalized row and store raw snapshots offline before transformation.', difficulty: 'Senior' },
      { q: 'Why should site naming standardization happen across BOTH Catalyst Center and Aruba Central before automating cross-vendor reports?', a: 'Consistent `CC-SSS-TYP` site keys allow deterministic foreign-key joins between switchports, PoE budgets, AP density, and branch WAN capacity without error-prone fuzzy string guessing.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Run Canonical Normalizer Across Cisco CatC + Aruba Central Fixtures',
      objectives: ['Offline Python package `labs/catc-aruba-central-normalizer/`'],
      steps: [
        'Run `labs/catc-aruba-central-normalizer/test_aruba_central_normalizer.py`.',
        'Inspect how comma-separated Catalyst stack serials and Aruba VSF/VSX records map into identical `serials[]` lists.',
        'Review Capstone Project #2 specification covering multi-vendor reconciliation architecture.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center 2.3.7 Data Sheet', url: REFS.ds237 },
      { label: 'Cisco Common Policy Integration Guide', url: REFS.commonPol }
    ]
  });

  addTopic(cisco, CAT, SUB_INTEG, {
    id: 'catc-integ-gitops-cicd-approval-audit',
    title: 'CI/CD Network Automation Pipelines: GitOps Validation Gates, Dry-Run Template Previews & Least-Privilege Audits',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Build Git-backed NetDevOps pipelines targeting Catalyst Center Jinja2 templates, IP pools, and compliance checks using automated offline schema validation, human CAB gates, and zero unattended blind pushes.',
    tags: ['GitOps', 'CI/CD', 'Validation Gate', 'Dry-Run', 'Least Privilege', 'Audit Trail'],
    overview: 'Putting Jinja2 templates, site variables, and golden software versions inside **Git** transforms tribal GUI clicks into peer-reviewed software engineering! Yet raw CI/CD pipelines ("git push -> immediately mutate 2,000 switches!") are reckless. An enterprise GitOps pipeline separates **PR Offline CI Stage** (`YAML/JSON schema lint`, `overlap checks`, `unit tests`, `Jinja2 render + dangerous-CLI check`) -> **Pre-Prod Preview / Diff Stage** -> **Explicit ServiceNow CAB Approval** -> **Staged Wave Execution + Parity Audit**.',
    keyConcepts: [
      { term: 'Zero-Auto-Push On Pull-Request Merge', detail: 'Merging a Git PR MUST NOT auto-deploy live CLI changes across 50 sites immediately: merge generates a reviewed `template/preview` artifact and awaits an explicit CAB maintenance window / ChatOps deploy trigger.' },
      { term: 'Least-Privilege Pipeline Token Segmentation', detail: 'CI Lint/Read checks run offline (`0 tokens`) or read-only (`Observer`). Only the gated Production Deploy stage temporarily checks out scoped write credentials tied to an approved open Change Ticket (`CHG...`)!' },
      { term: 'Deterministic Config/Intent Drift Feedback Loop', detail: 'When engineers edit emergency fixes straight on a switch CLI, nightly Catalyst Center Drift audits alert Git maintainers to either backport the validated rule into Git templates OR revert unauthorized drift cleanly.' }
    ],
    architectureDetails: [
      'Pipeline offline velocity: 90% of typos (bad Jinja2 syntax, IP overlap, invalid VLAN ID `> 4094`, missing variable) get caught in 3 seconds inside GitHub Actions / GitLab CI offline runners without touching any Cisco controller!',
      'Precondition & Risk Warning: NEVER store cleartext Catalyst Center passwords, certificates, or unredacted production backups inside Git repositories (`git log` preserves mistakes forever!); pull runtime tokens strictly from CI/CD encrypted secrets / OIDC Vault.',
      'Deterministic Rollback: Every GitOps change tag maps 1:1 to a prior commit SHA (`git revert` -> re-render prior clean Template version -> preview -> deploy inverse wave).'
    ],
    cliConfigs: [
      {
        title: 'Four-Stage Enterprise NetDevOps Pipeline Specification (.gitlab-ci / GitHub Actions Concept)',
        platform: 'GitLab CI / GitHub Actions v4 NetDevOps Pipeline (Simulated)',
        code: `stages:
  - offline_lint_test:    # Validate YAML schema, IP overlap, Jinja2 syntax, Python unittest (<15s, 0 network calls!)
  - controller_preview:   # Auth Observer/Preview ONLY -> call /template/preview -> publish CLI diff artifact!
  - cab_approval_gate:    # Manual Sign-off + ITSM Change Window + Collision Verification (evaluate_window_collision)
  - deploy_and_verify:    # Execute Wave A -> Post-Check pyATS/Command Runner Parity -> Wave B or Abort!`
      },
      {
        title: 'Offline Static Linter Checking Template Safety & Schema Bounds (Python)',
        platform: 'Python 3.11+ Pre-Merge Git Gate',
        code: `def validate_site_vars(site_vars: dict) -> list[str]:
    errs = []
    vlan = site_vars.get("data_vlan")
    if not isinstance(vlan, int) or not (2 <= vlan <= 4094):
        errs.append(f"Invalid data_vlan: {vlan}")
    if not site_vars.get("ntp_primary"):
        errs.append("Missing required ntp_primary")
    return errs`
      }
    ],
    expected: 'Simulated evidence: Four-stage GitOps pipeline enforces schema linting + offline unit tests (`unittest`) + diff preview + CAB Change Request gate before touching production controllers.',
    comparisonTable: {
      title: 'Ad-Hoc GUI Clicks vs Enterprise GitOps Catalyst Center Workflow',
      headers: ['Dimension', 'Manual GUI Edits', 'GitOps + Human-Gated Pipeline'],
      rows: [
        ['**Peer Review & Diff**', 'None (only saved version post-fact)', 'Line-by-line Git PR review + rendered CLI Preview artifact'],
        ['**Safety Checks**', 'Relies purely on operator attention', 'Automated offline CIDR/VLAN/forbidden-CLI checks before touch'],
        ['**Audit & Rollback**', 'Manual detective work across logs', 'Immutable Git commit + ServiceNow CHG ID + `configure replace` archive']
      ]
    },
    troubleshooting: [
      {
        symptom: 'GitOps merge automatically fires Jinja2 deployment across 30 manufacturing sites during peak Tuesday afternoon shift',
        causes: ['CD pipeline lacked an explicit manual `environment: production` / CAB window approval stage (`when: manual`) after `git merge main`.'],
        resolution: ['Split CI preview from CD deploy strictly behind manual approval + `evaluate_window_collision()` ITSM gate checking active freeze calendars.']
      },
      {
        symptom: 'CI tests pass completely locally, yet fail on GitHub/GitLab runner with missing SSL CA trust error when previewing against controller',
        causes: ['CI container lacked corporate Root/SubCA bundle mounted at `CATC_CA_BUNDLE`, prompting someone to ask for `verify=False`.'],
        resolution: ['Mount public corporate CA `.pem` cleanly inside CI runner image (`REQUESTS_CA_BUNDLE`)—never weaken TLS verification!']
      }
    ],
    interviewQA: [
      { q: 'How do you validate a Catalyst Center Template or automation change safely inside a CI/CD pipeline before production deployment?', a: 'B1-B2: Run offline syntax and logic unit tests first, then generate a CLI preview for human review before any maintenance window deploy. Senior Detail: Stage 1 runs offline unit tests (IP overlap, VLAN ranges, Jinja2 render against synthetic JSON, negative error handling). Stage 2 calls read-only `/template/preview` to render live device diffs. Stage 3 blocks behind explicit ITSM CAB + blackout calendar approval (`manual gate`), and Stage 4 runs staggered canary + post-check parity.', difficulty: 'Principal' },
      { q: 'Why should `git merge` NEVER automatically run `POST /template/deploy` or `POST /image/activation` onto production campuses?', a: 'Git merges occur during daytime office engineering hours; deploying templates or SWIM reloads un-gated during active shift production bypasses change freeze windows and risks mid-shift outages.', difficulty: 'Senior' },
      { q: 'What belongs inside your CI offline `unittest` stage for Python automation scripts interacting with Catalyst Center?', a: 'Mocked pagination (>500 devices, `/count` validation), 401/429 handling, `null` fields, logical-to-physical stack expansion, SWIM state transition guards, and secret-free scanning.', difficulty: 'Senior' },
      { q: 'How do you audit which exact engineer, script version, and ticket triggered a template push across Catalyst Center?', a: 'Enforce Git commit metadata + CI pipeline run IDs passed alongside a Change Ticket ID in deployment logs, authenticated with RBAC-scoped service accounts rather than shared passwords.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Validate Site Variable Constraints & Dry-Run Change Pipeline Gate',
      objectives: ['Offline Python linter `validate_site_vars()`'],
      steps: [
        'Test `validate_site_vars()` against invalid VLAN `4096` and empty NTP strings.',
        'Map all 4 CI/CD pipeline stages proving zero live controller calls occur during Stage 1.',
        'Verify clean CA bundle handling without `verify=False`.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center Platform User Guide, Release 3.3.x', url: REFS.plat33 },
      { label: 'DevNet Cisco Catalyst Center REST API Documentation', url: REFS.devnet }
    ]
  });

  addTopic(cisco, CAT, SUB_INTEG, {
    id: 'catc-integ-resilience-backup-certs-dns-ntp',
    title: 'Operational Resilience of Integrated Systems: Cert Expiry, Backup Failure, DNS & NTP Cascades',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Prevent silent enterprise-wide multi-tool collapses caused by expiring Catalyst Center/pxGrid certificates, neglected backup failures, single-DNS outages, or unsynchronized NTP clocks.',
    tags: ['Resilience', 'Certificate Expiry', 'Backup Failure', 'DNS Outage', 'NTP Drift'],
    overview: 'Integrated ecosystems share silent fragile single points of failure: **one expired System/pxGrid certificate**, **one silently failing NFS backup**, **one unreachable DNS resolver**, or **5-second NTP clock drift** simultaneously cripples Catalyst Center Assurance, ISE pxGrid identity mapping, PnP onboarding, Python cron collectors, and ServiceNow webhooks! Proactive monitoring turns these invisible bombs into routine automated checks.',
    keyConcepts: [
      { term: 'Silent Certificate Expiration Cascade', detail: 'When Catalyst Center’s system cert or ISE pxGrid cert expires: Python automation fails `SSLError`, PnP SUDI TLS sessions fail (`TCP/443`), ITSM webhooks stop delivering, and ISE pxGrid integration drops simultaneously! Monitor cert expiry at `90d / 30d / 14d` via OpenSSL & Assurance system health.' },
      { term: 'Backup Integrity Verification vs "Last Job Started"', detail: 'Never rely solely on "backup job didn’t crash UI"—verify actual backup archive files exist on external SFTP/NFS target with recent size growth, valid test manifest, and verified passphrase stored outside the appliance!' },
      { term: 'DNS & NTP Cascading Multi-System Impact', detail: 'Loss of internal DNS halts pxGrid host resolution, CCO proxy lookups, and `pnpserver` discovery. NTP drift (`>5s` or clock jump) breaks 3600s JWT token validation, Kerberos AD logins, and Assurance timeline correlation.' }
    ],
    architectureDetails: [
      'Backup target decoupling discipline: Host external NFS/SFTP backup repositories in a *separate DC rack/storage fault domain* (`NOT on the exact ESXi SAN hosting Catalyst Center VA!`) so a SAN failure doesn’t wipe BOTH the appliance AND its only backups!',
      'Precondition & Risk Warning: NEVER renew Catalyst Center HTTPS certificates mid-SWIM campaign or without scheduling a short controlled window—replacing certificates restarts web/API services cleanly (~5–10 min GUI interruption) and requires re-trusting ISE/webhook consumers.',
      'Deterministic Rollback: Retain previous valid backup archive + CA chain bundle off-box; verify `openssl s_client` against Enterprise VIP immediately post cert install and re-verify ISE pxGrid status (`Active`) + ServiceNow webhook smoke test.'
    ],
    cliConfigs: [
      {
        title: 'Automated Multi-Platform Certificate & NTP Resilience Check (Linux Monitoring)',
        platform: 'Linux Cron / Python 3.11+ Synthetic Cert & NTP Probe',
        code: `# Verify expiry days >= 30 on Catalyst Center VIP + ISE pxGrid PAN before incidents strike:
for HOST in catcenter.corp.example:443 ise-pan1.corp.example:8910; do
  echo "=== $HOST ==="
  openssl s_client -connect "$HOST" </dev/null 2>/dev/null | openssl x509 -noout -dates
done

# Verify NTP synchronization from monitoring node vs controller NTP targets:
chronyc tracking || ntpq -pn`
      },
      {
        title: 'Pre-Maintenance Backup & Certificate Gate Verification',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Weekly Resilience Runbook',
        code: `# Check weekly:
#   1. Automation Backup age <= 24h on external SFTP/NFS (size > 0, passphrase tested in vault!)
#   2. Assurance NFS Backup age <= 7d (clean exit, zero mount stale timeout!)
#   3. System Certs & ISE pxGrid Cert expiry > 45 days remaining
#   4. DNS forward/reverse PTR intact for all 3 Cluster nodes + Enterprise VIP`
      }
    ],
    expected: 'Simulated evidence: Automated synthetic probe catches `>=30d` expiring controller/ISE TLS certificates, NTP stratum drift, and NFS backup stagnation well before planned maintenance nights.',
    comparisonTable: {
      title: 'Shared Dependency Failures Across Integrated Stack',
      headers: ['Broken Dependency', 'Immediate Multi-System Symptoms', 'Proactive Detection Guard'],
      rows: [
        ['**Expired CatC / pxGrid Cert**', 'Python `SSLError`, PnP fails, ISE `pxGrid` drops, Webhooks stall', 'Automated `audit_certs.py` / `openssl` alert at `< 45d` remaining'],
        ['**Failed NFS/SFTP Backup**', 'Zero alert until hardware dies -> months of sites lost!', 'Monitor off-box archive timestamp/size daily + restore drill semi-annually'],
        ['**DNS Outage / Bad PTR**', '`pnpserver` fails, ISE node lookup stalls, proxy breaks', 'Dual redundant local DNS servers + synthetic dig check'],
        ['**NTP Clock Skew (`>5s`)**', 'False Client 360 auth errors, AD login issues, JWT errors', 'Redundant Stratum-2 NTP pool + monitor offset `< 100 ms`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Monday morning: Python collectors fail `CERTIFICATE_VERIFY_FAILED`, ServiceNow receives zero alerts, AND ISE pxGrid reports `Disconnected` simultaneously',
        causes: ['Catalyst Center HTTPS server/system certificate (or ISE Issuing CA) expired over the weekend!'],
        resolution: ['Issue fresh Enterprise CA certificate containing valid SANs (FQDN + Enterprise/Mgmt VIPs) + `serverAuth`/`clientAuth` EKUs, import to Catalyst Center + Trustpool, verify ISE pxGrid reintegration (`Active`), and run Python smoke test cleanly.']
      },
      {
        symptom: 'Cluster disk hardware failure requires restore, yet operations discovers NFS backup directory contains only 6-month-old stale dumps',
        causes: ['NFS export permissions or firewall changed 6 months earlier; daily backup warning email went to an unmonitored mailbox.'],
        resolution: ['Route Backup Success/Failure events explicitly into P2 ticketing/Teams monitoring AND execute periodic off-line restore validation onto lab VMs!']
      }
    ],
    interviewQA: [
      { q: 'Why does a single expired certificate on Catalyst Center or Cisco ISE break four seemingly unrelated integrations at once?', a: 'B1-B2: TLS certificates protect the web API, PnP switch onboarding, ISE pxGrid, and outgoing webhooks simultaneously. Senior Detail: When certs expire or miss CA trust updates, strict TLS clients (`Python`, `SUDI PnP`, `ServiceNow`, `ISE pxGrid mutual-TLS`) all abort handshakes cleanly at TCP/443 or TCP/8910—stopping collectors, Day-0 onboarding, identity context, and event webhooks together until rotated and re-trusted across platforms.', difficulty: 'Principal' },
      { q: 'Why should your Catalyst Center NFS/SFTP backup target never reside on the same physical storage array as a single-node Virtual Appliance?', a: 'If the shared SAN/storage shelf fails or hits ransomware/corruption, you lose BOTH the live appliance AND every Automation/Assurance backup—eliminating disaster recovery completely.', difficulty: 'Senior' },
      { q: 'What breaks operationally if NTP drifts by 10 minutes between Catalyst Center and Cisco ISE / campus switches?', a: 'Assurance miscorrelates RADIUS/syslog/DHCP onboarding events across time windows, Kerberos/AD admin auth fails, and X.509/JWT token validity checks behave unpredictably.', difficulty: 'Senior' },
      { q: 'How do you prove a backup policy is genuinely recoverable rather than merely showing "Success" in GUI?', a: 'Monitor backup file timestamps and non-zero sizes independently on the remote NFS/SFTP host, verify encryption passphrase retrieval in PAM/Vault, and run periodic restore drills onto an isolated lab appliance.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Run Cert Expiry, Backup Age & NTP Drift Resilience Audit',
      objectives: ['Offline cert expiry check (`labs/cert-expiry-audit/`) & synthetic resilience fixture'],
      steps: [
        'Run `labs/cert-expiry-audit/audit_certs.py` inspecting SAN + remaining days warnings (`<45d`).',
        'Verify off-box backup timestamp SLA (<24h Automation, <7d Assurance NFS).',
        'Confirm DNS A/PTR + dual NTP stratum verification checks.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center Administrator Guide, Release 3.3.x', url: REFS.admin33 },
      { label: 'Reintegrate Cisco ISE with Cisco Catalyst Center', url: REFS.iseTech }
    ]
  });

  // =========================================================================
  // SUBCATEGORY 10: INTERVIEW MASTERCLASS, STAR & PORTFOLIO (8 Topics)
  // =========================================================================

  addTopic(cisco, CAT, SUB_CAREER, {
    id: 'catc-interview-reachability-stack-reconciliation',
    title: 'Interview Defense: Reachability vs Collection & Reconciling 2,000 Logical Switches to Physical Chassis',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Articulate crisp B1-B2 spoken answers AND Principal-depth technical answers explaining `Reachable` vs `Managed`, StackWise/SVL physical expansion, and common interview traps.',
    tags: ['Interview', 'B1-B2 English', 'Reachability', 'Reconciliation', 'StackWise', 'Rubric'],
    overview: 'Technical interviewers testing Senior Network Infrastructure & Automation Engineers consistently probe whether you **actually operated** Catalyst Center at 1,000+ device scale rather than reading a brochure! This structured defense module covers *what interviewers test*, crisp **B1–B2 concise spoken answers** (clear, calm, structured without hesitation), **Principal-level deep dives**, **common wrong traps**, and **follow-up variations**.',
    keyConcepts: [
      { term: 'Question 1: Difference Between Device Reachability and Inventory Collection', detail: '*What is tested:* Whether you blindly trust green pings in REST JSON. *Short B1-B2:* "Reachability only proves ICMP or basic SNMP responds, while Collection proves Catalyst Center downloaded the full config, interfaces, and software data cleanly." *Common Mistake:* Saying "Reachable means everything is working in Catalyst Center."' },
      { term: 'Question 2: Reconciling 2,000 Logical Switches to Physical Chassis & Stacks', detail: '*What is tested:* API data-modeling maturity across StackWise/SVL pairs. *Short B1-B2:* "In Catalyst Center, a stack counts as one logical device, so I split the comma-separated serial strings to match each physical chassis in our asset database." *Common Mistake:* Comparing unsplit string `SN1, SN2` directly to NetBox serials.' },
      { term: 'Question 3: Handling Missing / Duplicate Devices After RMA Swaps', detail: '*What is tested:* Non-destructive CMDB hygiene. *Short B1-B2:* "I check `collectionStatus` and match management IP or hostname first, then review duplicate serials safely before removing dead RMA records."' }
    ],
    architectureDetails: [
      'Spoken interview delivery technique (B1–B2 clarity): Always open with a 2-sentence headline answer FIRST ("One logical device in the API can hold multiple stack serials..."), then pause cleanly to ask "Would you like me to walk through the API JSON structure or failure handling?"—this projects Senior composure and avoids rambling!',
      'Architecture-level variation: Interviewers often scale up the question: *"What if 50% of your sites sit in Aruba Central while Catalyst Center manages the rest?"* -> Answer cleanly with canonical schema normalization + per-attribute SSOT.',
      'Precondition & Risk Warning: NEVER exaggerate or invent personal production numbers (`"I upgraded 50,000 switches in 10 minutes"`)—ground answers honestly in exact validated engineering mechanics and reproducible lab/work metrics.',
      'Deterministic Self-Check & Safe Recovery Rubric: (1) Separated Reachability from Collection? (2) Mentioned comma-delimited `serialNumber` + `/physical-component`? (3) Quarantined `Partial Collection Failure` instead of corrupting NetBox so previous verified state serves as instant rollback anchor?'
    ],
    cliConfigs: [
      {
        title: 'Structured Interview Scorecard & B1-B2 vs Principal Answer Templates',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Senior Interview Rubric',
        code: `# Q: "How do you reconcile 2,000 logical switches with physical chassis & stack members?"
# [What Is Tested]: StackWise/SVL API data model + SmartNet/CMDB hygiene + Edge-case error handling
#
# [Concise B1-B2 Spoken Response (15 seconds)]:
#   "In Catalyst Center, one switch stack or SVL pair appears as one logical switch,
#    with member serials joined by commas. My Python script splits those serials by
#    position against platformId—and checks collectionStatus equals Managed—so every
#    physical switch matches accurately in NetBox or CMDB without creating duplicates."
#
# [Principal Follow-Up Extension]:
#   Add /physical-component cross-check for mixed-PID stacks (e.g. C9300-48UXM + C9300-24P),
#   separate active vs provisioned slots, and quarantine Partial Collection Failure records.`
      },
      {
        title: 'Follow-Up Defense: VTY & NETCONF Bottlenecks Behind "Green Ping, Red Collection"',
        platform: 'Cisco Catalyst Center 2.3.7.x / IOS-XE 17.12+ Triage Cue Card',
        code: `# Rapid follow-up answer if interviewer asks WHY Partial Collection Failure happens:
#   1. VTY 0..4 saturated by parallel SSH pollers -> expand VTY pool + exec-timeout
#   2. TACACS+ allows login yet blocks specific show commands -> verify priv-15/authz
#   3. NETCONF TCP/830 ACL blocked while SNMP/ICMP permitted -> inspect VTY/ACL_CATC_ONLY`
      }
    ],
    expected: 'Simulated evidence: Structured B1-B2 + Principal rubric covers ICMP/SNMP `Reachable` vs `Managed`, comma-delimited StackWise serial parsing, and `Partial Collection Failure` CMDB quarantine.',
    comparisonTable: {
      title: 'Interview Rubric: Junior Guess vs Senior/Principal Answer',
      headers: ['Topic', 'Weak / Red-Flag Answer', 'Strong Senior / Principal Answer'],
      rows: [
        ['**Reachable vs Collected**', '"If ping is green, inventory data is fine."', 'Separates `reachabilityStatus` (ICMP/SNMP) from `collectionStatus=Managed` (full MIB/CLI/NETCONF sync)'],
        ['**2,000 Logical vs Chassis**', '"Count rows in `/network-device`."', 'Tokenizes comma-separated `serialNumber`/`platformId`, handles mixed stacks, preserves UUID->Member mapping'],
        ['**Discovery Scope**', '"Enable CDP hop-count 10 across whole company."', 'Uses explicit Loopback0 IP ranges / CSV to avoid scanning ISP/WAN peers and triggering IDS']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Candidate gets flustered when interviewer pushes back: *"Your script sees `collectionStatus: Partial Collection Failure` on 12 switches—do you update NetBox?"*',
        causes: ['Trying to improvise complex auto-repair mid-interview instead of stating clean defensive quarantine rules.'],
        resolution: ['Answer calmly: *"No—I quarantine partial records in an exceptions report, keep NetBox’s last verified state untouched, fix VTY/TACACS/NETCONF on those 12 switches, resync, and then update."*']
      }
    ],
    interviewQA: [
      { q: 'Interview Drill: When a switch shows `Reachable` in Catalyst Center, why might its reported software version still be wrong?', a: 'B1-B2: Because `Reachable` only checks IP/SNMP liveness, not full inventory collection—if SSH or NETCONF fails (`Partial Collection Failure`), the old software version stays frozen in cache. Senior: Until `collectionStatus` transitions back to `Managed` after fixing VTY/TACACS/ACL blocks and running Resync, version and interface fields remain stale.', difficulty: 'Senior' },
      { q: 'Interview Drill: Give a clean 20-second B1-B2 explanation of how you handle StackWise and StackWise Virtual in inventory automation.', a: 'A StackWise ring or C9500 SVL pair shares one logical management IP and hostname, so the API returns comma-separated serial numbers; I split and normalize each member serial positionally alongside its hardware model so every physical box is tracked cleanly in CMDB.', difficulty: 'Senior' },
      { q: 'Follow-up Trap: What happens if you run discovery by physical uplink IP instead of Loopback0?', a: 'Whenever that single uplink flaps, Catalyst Center marks the whole switch `Unreachable` even though OSPF ECMP still keeps the switch fully reachable via Loopback0 over backup uplinks.', difficulty: 'Senior' },
      { q: 'Architectural Variation: Why might a 3-member Catalyst 9300 stack appear as 3 rows in Asset Finance yet 1 row in Catalyst Center?', a: 'Finance counts physical serialized chassis SKUs for SmartNet and depreciation (3 units), whereas Catalyst Center counts logical IOS-XE control planes (1 IP, 1 unified stack configuration).', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Rehearse 60-Second B1-B2 + Principal Answers Out Loud Using Scoring Rubric',
      objectives: ['`labs/catc-logical-physical-reconciler/` output for concrete talking points'],
      steps: [
        'Deliver the 15-second B1-B2 summary for both Reachability and Stack Reconciliation clearly.',
        'Add the 3 concrete operational causes of `Partial Collection Failure`.',
        'Score clarity, accuracy, and avoidance of common mistakes against the rubric.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center User Guide — Manage Your Inventory', url: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/b_cisco_dna_center_ug_2_3_7_chapter_011.html' },
      { label: 'DevNet Cisco Catalyst Center REST API Documentation', url: REFS.devnet }
    ]
  });

  addTopic(cisco, CAT, SUB_CAREER, {
    id: 'catc-interview-api-truncation-swim-failures',
    title: 'Interview Defense: Detecting Silent API Truncation & Surviving Partial SWIM Activation Failures',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Defend REST API completeness guarantees (`/count`, 1-based pagination, `isError` async polling) and real-world SWIM global campaign failure mitigation cleanly in senior interviews.',
    tags: ['Interview', 'Pagination', 'SWIM Failures', 'Rollback', 'B1-B2 English'],
    overview: 'When senior automation interviewers ask *"How do you prove an API export didn’t silently drop switches?"* or *"What do you do when Distribution succeeded and Activation fails mid-campaign?"*, they test **defensive production thinking**. You must move cleanly past happy-path answers (`requests.get` -> `json()`) into pagination boundaries (`limit<=500`, `offset=1`), `/count` invariance, HTTP `200 + isError:true` async checks, and physical OOB recovery realities.',
    keyConcepts: [
      { term: 'Question 1: Detecting Incomplete REST API Exports', detail: '*Short B1-B2:* "I check `/network-device/count` first, page through 500 items at a time starting from `offset=1`, deduplicate by device ID, and raise an error if the final total doesn’t match `/count`." *Follow-up:* Catch `401` token expiry (3600s) and `429 Retry-After` backoff.' },
      { term: 'Question 2: Designing a Global 2,000-Switch Firmware Campaign', detail: '*Short B1-B2:* "I copy and verify images during business days first, test a small pilot, upgrade in small regional waves keeping dual switches separate, and stop if anything fails post-checks." *Principal Depth:* `2.5x` flash on every member, WAN share calc, ROMMON timing, OOB console reserve.' },
      { term: 'Question 3: Distribution Succeeded Yet Activation Failed', detail: '*Short B1-B2:* "It means the file reached flash safely, so the outage only hits the failed switch—I check OOB console to see if it auto-rolled back, landed in ROMMON, or broke its uplink route, and pause remaining waves."' }
    ],
    architectureDetails: [
      'Never overpromise controller "magic rollback": Interviewers love asking *"Doesn’t Catalyst Center just roll everything back automatically?"* Earn immediate credibility by saying *"No—once management reachability breaks or the switch hits ROMMON/V-Mismatch, Catalyst Center cannot reach it; reliable recovery requires `auto-abort-timer` pre-commit, preserved rollback packages (`do not run install remove inactive immediately!`), and pre-tested OOB console/USB kits."* ',
      'Precondition & Risk Warning: Never claim a fixed arbitrary rate-limit count without noting release variability and `Retry-After` adaptive handling.',
      'Deterministic Verification: Contrast mocked sandbox runs (`<500` devices) against enterprise failure tests (`4,000` devices, page 4 HTTP 504).'
    ],
    cliConfigs: [
      {
        title: 'API & SWIM Interview Quick-Defense Matrix (Copyable Study Cue Card)',
        platform: 'Python 3.11+ / Cisco Catalyst Center 2.3.7.x Interview Prep',
        code: `# Q1: How do you prove API export completeness?
#     -> GET /network-device/count + loop offset=1, limit<=500, UUID dedup, fail loud if len != count!
# Q2: Why did HTTP 200 on Command Runner / SWIM fail anyway?
#     -> Async GET /task/{id} returns HTTP 200 EVEN WHEN response.isError == true!
# Q3: Why pre-stage Distribution days ahead?
#     -> Zero outage; saves 2-3h copy over 100M plant WAN; proves SHA-512 on flash-1..N before reload!
# Q4: Why delay 'install remove inactive' 7-14 days?
#     -> Preserves local IOS-XE rollback packages for fast 'install rollback' post-commit!`
      },
      {
        title: 'B1-B2 Clear Spoken Response For Async Polling Failure Trap',
        platform: 'English B1-B2 / Cisco Catalyst Center 2.3.7.x Interview Card',
        code: `"Catalyst Center runs commands and upgrades asynchronously. A POST returns 202 with a taskId,
 not the final result. Then polling the task URL gives HTTP 200 even when the job failed—so my script
 always checks that endTime exists AND isError is false before trusting the result."`
      }
    ],
    expected: 'Simulated evidence: Structured API & SWIM interview defense covers `/count` reconciliation, async `isError: true` polling, pre-staging WAN images, and physical `auto-abort-timer` vs ROMMON bounds.',
    comparisonTable: {
      title: 'Common Interview Mistakes on Catalyst Center APIs & SWIM',
      headers: ['Topic', 'Mistake That Fails Candidates', 'Winning Principal Insight'],
      rows: [
        ['**Pagination**', 'Using `offset=0` or assuming `/network-device` returns all 4,000 devices', '1-based `offset=1`, `limit<=500`, `/count` reconciliation gate'],
        ['**Auth & Retries**', 'Disabling SSL (`verify=False`) or retrying HTTP `400/403` endlessly', 'Enterprise CA verification, 50-min token refresh, jitter backoff only on `429/5xx`'],
        ['**SWIM Rollback**', '"Catalyst Center handles every rollback automatically."', 'Explains `auto-abort-timer` pre-commit vs `install rollback` limits vs OOB ROMMON recovery']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Interviewer asks *"Your Python SWIM checker saw `flash: 4 GB free`, why did Switch #2 in the stack still fail to boot?"*',
        causes: ['Forgetting that StackWise members maintain independent `flash-2:`, `flash-3:` filesystems (`dir all-filesystems`).'],
        resolution: ['Answer crisp and fast: *"Active `flash:` checks Member 1 only; you must verify `>= 2.5x` free flash across EVERY member (`flash-1` through `flash-N`) before distribution."*']
      }
    ],
    interviewQA: [
      { q: 'Interview Drill: Why would a script tested cleanly on a 20-device DevNet Sandbox fail on a 2,000-switch enterprise deployment?', a: 'A 20-device sandbox returns all devices in 1 page (hiding `limit=500` / `offset=1` truncation), completes in 2 seconds (hiding 3600s JWT expiration and 429 limits), and rarely contains `null` fields or `Partial Collection Failure` stack members.', difficulty: 'Principal' },
      { q: 'Interview Drill: Explain concisely why you wait 7–14 days before executing `install remove inactive` after SWIM upgrades.', a: 'Running `install remove inactive` deletes previous inactive `.pkg` software files from flash, wiping out your ability to run fast local `install rollback` if a hidden bug emerges days later.', difficulty: 'Senior' },
      { q: 'Interview Drill: What makes `POST /image/distribution` safe during work hours even on critical factories?', a: 'Distribution only transfers binaries and verifies checksums onto free flash alongside a WAN-capped QoS profile—it never changes `boot` pointers or reloads the switch until the separate Activation window.', difficulty: 'Senior' },
      { q: 'Follow-up Trap: If HTTP `429 Too Many Requests` returns from Catalyst Center during a 4,000-device audit, how do 10 parallel threads avoid crashing again together?', a: 'Throttle workers (`<= 4`), honor the server `Retry-After` header, and add randomized jitter onto exponential backoff (`2^n + random`) so threads desynchronize cleanly.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Practice Spoken Defense Using SWIM FSM & Pagination Simulator Evidence',
      objectives: ['`#/academy/catalyst-center` Tabs 1 & 3'],
      steps: [
        'Demo `partial-response` in Playground and state the 20-second B1-B2 explanation.',
        'Demo `Distribution Failed` -> `Activation Scheduled` rejection in `catc-tools` SWIM rules.',
        'Rehearse the 4-bullet OOB recovery workflow when `Reconnection Pending` exceeds SLA.'
      ]
    },
    references: [
      { label: 'DevNet Cisco Catalyst Center REST API Documentation', url: REFS.devnet },
      { label: 'Cisco Catalyst 9000 Software Upgrade Guide (Install Mode)', url: REFS.iosxeUp }
    ]
  });

  addTopic(cisco, CAT, SUB_CAREER, {
    id: 'catc-interview-assurance-ssot-roi-defense',
    title: 'Interview Defense: Assurance Green-vs-Outage, SSOT Architecture, Automation Validation & Executive ROI',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Answer architecture-board and leadership questions covering false-green Assurance metrics, SSOT multi-tool governance, offline validation before prod, and measuring real automation ROI without hype.',
    tags: ['Interview', 'Assurance Limits', 'SSOT', 'Business ROI', 'Aruba Comparison', 'Validation'],
    overview: 'Principal Engineers & Architects aren’t hired merely to write loops—they protect operations, unblock multi-vendor compromises, and justify engineering investments clearly to non-technical VPs! Mastering how to frame **network automation ROI** honestly (reducing human copy-paste outages, faster audit compliance, predictable upgrade windows—never promising "eliminating all outages or replacing engineers!") separates credible leads from tool hype.',
    keyConcepts: [
      { term: 'Question 1: Why Assurance Reports Green During App Outages', detail: '*B1-B2:* "Assurance only monitors the managed switches and Wi-Fi links—it cannot inspect outside firewalls, DNS servers, or backend apps unless synthetic probes are deployed." *Principal:* Add Path Trace stops at third-party NGFW, asymmetric return drops, ISP prefix blackholes, and sub-second ASIC buffer micro-bursts.' },
      { term: 'Question 2: Designing SSOT & Validating Scripts Before Prod', detail: '*B1-B2:* "Keep Intent in NetBox, operational state in controllers, compare differences instead of auto-deleting, and test scripts offline against mocked failures first." *Principal:* Contract schemas, `--dry-run` defaults, and pyATS pre/post assertions.' },
      { term: 'Question 3: Explaining Automation Value to Management (Zero Hype)', detail: '*B1-B2:* "Automation removes slow manual errors across 50 sites—saving engineering hours on audits, cutting upgrade maintenance windows safely, and giving reliable compliance evidence for audits." Never fabricate fake ROI percentages—track `[HOURS_SAVED_BASELINE]` placeholders cleanly!' }
    ],
    architectureDetails: [
      'Catalyst Center vs Aruba Central framing rule for interviews: Avoid vendor fanaticism ("Cisco is always better" / "Cloud is always better"); compare objectively (`On-prem DN3/DN4/VA control + SD-Access/Air-gap capability` vs `Cloud-native SaaS multi-site simplicity + AIOps`) tied strictly to enterprise compliance, OT air-gap rules, and licensing economics.',
      'Executive ROI metrics framework: Measure concrete operational KPIs: `(1) Hours spent reconciling hardware/EoSW across 50 sites`, `(2) Percentage of SWIM pre-checks automated days before change night`, `(3) Reduction in human config-typo rollbacks`, `(4) SOC2/ISO audit evidence turnaround time`.',
      'Precondition & Risk Warning: Never present synthetic portfolio targets or theoretical savings as completed real-employer metrics—use transparent placeholders (`e.g. reduced pre-check audit from ~X hours to ~Y minutes in lab validation`).',
      'Deterministic Quality Gate: Frame automation always with safety rails (`Preview`, `Canary`, `Stop Conditions`, `Rollback`).'
    ],
    cliConfigs: [
      {
        title: 'Executive Automation Value & Risk Communication Framework (B1-B2 & Director Ready)',
        platform: 'Executive ROI Briefing v1.0 / Cisco Catalyst Center 2.3.7.x',
        code: `# Framing to VP / IT Director (Zero Buzzwords — Pure Risk, Audit & Time!):
#   1. PROBLEM: "Auditing 2,000 switches across 50 plants manually for flash, EoSW, and config drift
#      consumed [X_HOURS] per cycle and risked human errors during late-night maintenance."
#   2. SOLUTION: "We use read-only Catalyst Center APIs + offline validated Python pre-checks
#      to stage images early, verify every stack member's flash, and generate automated audit evidence."
#   3. SAFETY: "Zero unattended config pushes—every change uses preview diffs, canary pilots,
#      strict wave concurrency limits, and explicit Stop Conditions."`
      },
      {
        title: 'Comparison Cue Card: Catalyst Center vs HPE Aruba Central',
        platform: 'Cisco Catalyst Center 2.3.7.x vs HPE Aruba Central v2 Card',
        code: `# Catalyst Center: Best when Cisco Catalyst/C9800/ISE/SD-Access dominate OR strict air-gap / on-prem
#                  data residency prevents cloud SaaS management.
# Aruba Central:   Best when distributed branches need rapid SaaS zero-touch onboarding without
#                  hosting/upgrading 3-node UCS appliances on premises.
# Unified Ops:     Both expose REST APIs enabling one canonical multi-vendor NetBox/CMDB view!`
      }
    ],
    expected: 'Simulated evidence: Framework verification pairs B1-B2 technical answers on Assurance boundaries & NetBox SSOT with honest non-hyped executive KPI metrics (`[PLACEHOLDER]` targets).',
    comparisonTable: {
      title: 'Audience Calibration: Talking to Technical Panel vs Management',
      headers: ['Topic', 'To Principal Architect Panel', 'To IT Director / VP Management'],
      rows: [
        ['**Why Automate Pre-Checks?**', 'Enforces `>=2.5x` flash per member, `collectionStatus=Managed`, SHA-512, OSPF parity', 'Prevents 02:00 AM failed plant upgrades & cuts weekend outage duration'],
        ['**Why SSOT Reconciliation?**', 'Separates NetBox Intent from CatC Observed CSV serials without blind DELETE', 'Protects SmartNet budgets & prevents losing track of expensive plant assets'],
        ['**Why Invest in Offline Mocks?**', 'Validates `401/429/504/null` schemas deterministically in CI before touching prod', 'Guarantees new scripts won’t accidentally drop factory switches on first run']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Management pushes back: *"Why not let Python auto-fix every switch overnight so NOC does zero work?"*',
        causes: ['Leadership assumes automation equals hands-off magic without understanding partial execution or cascading blast radius.'],
        resolution: ['Explain calmly: *"Automating discovery, pre-checks, and read-only evidence gives 80% of the speed with zero risk; mutating live production plants always requires staged waves, CAB gates, and pre-verified rollback."*']
      }
    ],
    interviewQA: [
      { q: 'How would you explain the business value of Catalyst Center Python automation to a non-technical Manufacturing VP?', a: 'B1-B2: Focus on avoiding factory downtime, saving repetitive audit hours, and making compliance reports faster. Senior Detail: Frame value around operational risk reduction and predictable maintenance windows: automated pre-checks stop unexpected night-window switch crashes, early SWIM staging cuts factory downtime duration, and canonical NetBox/CMDB audits prevent wasted maintenance renewals—all without bypassing human approval gates.', difficulty: 'Principal' },
      { q: 'What are two genuine architectural reasons an enterprise chooses on-premises Catalyst Center instead of cloud SaaS controllers like Aruba Central?', a: '(1) Strict manufacturing/defense air-gap or data-residency compliance policies forbidding control-plane telemetry from leaving corporate premises, and (2) Native deep orchestration of Catalyst 9000 / C9800 / ISE / SD-Access LISP fabrics.', difficulty: 'Senior' },
      { q: 'How do you validate a brand-new NetBox reconciliation script before running its first write pass on production?', a: 'Run offline `unittest` edge suites against mocked partial/duplicate/null responses, execute `--dry-run` against live read-only `Observer` APIs to inspect exact proposed diffs alongside network owners, and apply changes first to a single small staging site.', difficulty: 'Principal' },
      { q: 'Why does promising "Our network automation ensures permanently outage-free operations" immediately undermine a Senior candidate in architecture interviews?', a: 'Hardware failures, IOS-XE boot reloads, fiber cuts, and control-plane convergence always carry bounded risk; Principal engineers speak in terms of failure-domain isolation, deterministic abort thresholds, and measurable SLA recovery.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Deliver 90-Second Executive Automation ROI Pitch & Architecture Trade-Offs',
      objectives: ['Offline validation metrics (`50 sites`, `4,000 devices` synthetic baseline)'],
      steps: [
        'Write a 4-sentence executive explanation with zero jargon covering read-only safety + audit evidence.',
        'Contrast on-prem Catalyst Center vs cloud SaaS Aruba Central objectively across 3 dimensions.',
        'Review compliance scoring rules verifying zero vague magic claims.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center Solution Overview', url: 'https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/dna-center/nb-06-dna-center-so-cte-en.html' },
      { label: 'Cisco Catalyst Center Standard Air Gap Deployment Guide', url: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/dna-center/air_gap_deployment_guide/b_air_gap_deployment_guide.html' }
    ]
  });

  addTopic(cisco, CAT, SUB_CAREER, {
    id: 'catc-star-worksheets-inventory-topo-swim',
    title: 'STAR Interview Worksheets (Part 1): Inventory Automation, Topology Visualization & Global Firmware Upgrades',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Structure three editable STAR behavioral + technical engineering stories (Inventory Automation, Topology Visualization, Global SWIM Upgrades) using clear Situation/Task/Action/Result placeholders—never fabricated numbers.',
    tags: ['STAR Method', 'Inventory Automation', 'Topology', 'Firmware Upgrades', 'Interview Worksheets'],
    overview: 'Even expert technical engineers lose offers when behavioral answers wander aimlessly across 10 minutes! The **STAR framework (`Situation`, `Task`, `Action`, `Result`)** focuses interviews cleanly into crisp ~2.5-minute narratives combining **business context, personal technical ownership ("I built...", not vague "we"), engineering trade-offs, and honest measurable impact**. Below are reusable templates with **editable `[PLACEHOLDER]` metrics** so you plug in ONLY genuine verified experiences from your own career or validated labs.',
    keyConcepts: [
      { term: 'STAR Rule #1: Spend 15% on Situation/Task, 65% on Technical Action, 20% on Result', detail: 'Do not waste 90 seconds explaining your company org chart! State the fleet context (`~[N_SITES] sites`, `~[N_DEVICES] devices`) in 2 sentences, spend core time on exact technical constraints you solved, and finish with real measurable results.' },
      { term: 'Placeholder Honesty Policy (Zero Fabricated Achievements)', detail: 'NEVER recite someone else’s synthetic placeholder metric as your real job history! Replace brackets `[DURATION_BEFORE]`, `[COUNT]`, `[PERCENT]` strictly with numbers you actually measured or explicitly state *"In my simulated offline architecture lab..."*.' },
      { term: 'Built-In Follow-Up Hooks', detail: 'Drop subtle technical breadcrumbs in your Action (e.g. "...including handling Catalyst 1-based pagination and splitting stack serial strings...") so the interviewer asks follow-ups straight into your strongest preparation!' }
    ],
    architectureDetails: [
      'Story 1 — Inventory Automation (`Logical vs Physical + Pagination + Partial Collection`): Emphasizes moving from brittle manual spreadsheets toward deterministic paginated Python API collection reconciling multi-member stacks against CMDB without blind deletions.',
      'Story 2 — Topology Visualization (`CDP/LLDP Physical Reality + Anomaly Detection`): Focuses on turning static outdated Visio drawings into live CDP/LLDP/Stack graphs catching single-leg Port-Channels and duplicate hostnames ahead of maintenance.',
      'Story 3 — Global Firmware Upgrades (`Decoupled Staging + Stack Flash + Wave Isolation`): Focuses on avoiding plant outages via early WAN-throttled image distribution, member flash `2.5x` gates, and Canary/Wave Stop Conditions.',
      'Precondition & Verification Warning: Before every interview, verify aloud that EVERY bracketed placeholder in your chosen personal story is replaced exclusively with real truthful details you can defend 3 levels deep.'
    ],
    cliConfigs: [
      {
        title: 'STAR Worksheet 1 & 2: Inventory Automation & Live Topology Visualization (Editable Templates)',
        platform: 'STAR Behavioral Interview Template v1.0 (Cisco CatC / Python 3.11+)',
        code: `=== STAR WORKSHEET #1: ENTERPRISE INVENTORY AUTOMATION ===
S (Situation): Across [N_SITES] campuses (~[N_SWITCHES] switches, multiple StackWise stacks), manual
               asset spreadsheets drifted behind RMA swaps and caused compliance blind spots.
T (Task):      Build an automated, safe API collector reconciling Catalyst Center inventory against
               our hardware asset tracker without risking destructive overwrites.
A (Action):    I engineered a Python collector querying /network-device/count + 1-based paginated loops
               (limit<=500), filtered out 'Partial Collection Failure' stale nodes cleanly, split
               comma-delimited stack serials into physical chassis rows, and generated non-destructive
               delta reports tested offline with unittest before scheduling read-only runs.
R (Result):    Cut recurring audit time from ~[OLD_HOURS]h to ~[NEW_MINUTES]m; exposed [N_ANOMALIES]
               untracked stack members / duplicate serials cleanly ahead of contract renewal.

=== STAR WORKSHEET #2: TOPOLOGY VISUALIZATION & HIDDEN SINGLE-LEG DISCOVERY ===
S (Situation): Legacy Visio diagrams across [N_PLANTS] plants frequently went stale during patching
               and hid single-uplink closet risks behind "green" collapsed EtherChannel links.
T (Task):      Build an automated CDP/LLDP/Stack topology pipeline surfacing physical link redundancy.
A (Action):    I collected CDP/LLDP/EtherChannel telemetry via REST APIs / CLI parsers, distinguished
               logical Port-Channels from individual stack member interfaces, and flagged single-chassis
               SPOFs, unexpected 100M speed drops, and stale 180s neighbor caches.
R (Result):    Eliminated manual pre-change tracing overhead by [PERCENT]% and remediated [N_CLOSETS]
               degraded dual-uplink stacks BEFORE distribution switch maintenance windows.`
      },
      {
        title: 'STAR Worksheet 3: Global Multivendor / IOS-XE Firmware Campaign (Editable Template)',
        platform: 'STAR Behavioral Interview Template v1.0 (SWIM / IOS-XE 17.12+)',
        code: `=== STAR WORKSHEET #3: GLOBAL FIRMWARE UPGRADE CAMPAIGN ===
S (Situation): [N_SWITCHES] campus/plant switches ran fragmented OS trains across [N_COUNTRIES] countries
               with narrow weekend maintenance windows and slow [WAN_MBPS]M factory links.
T (Task):      Orchestrate predictable firmware compliance across manufacturing/office sites with zero
               unplanned dual-core outages or ROMMON bricking surprises.
A (Action):    I enforced pre-flight flash >= 2.5x gates across ALL stack members (` + "`dir all-filesystems`" + `),
               decoupled daytime QoS-throttled image Distribution from night Activation windows, staged a
               Canary office first, partitioned redundant peers across Wave A/B, and enforced pyATS parity
               + hard Stop Conditions backed by OOB console/USB reserves.
R (Result):    Completed [N_COMPLETED] switches within window targets with [ROLLBACK_COUNT] safe
               aborts and zero multi-leg building outages.`
      }
    ],
    expected: 'Framework verification: Editable STAR Worksheets #1–#3 organize verified inventory automation, topology mapping, and firmware campaign evidence with truthful metric placeholders.',
    comparisonTable: {
      title: 'STAR Self-Grading Criteria Across Stories #1–#3',
      headers: ['Criteria', 'Passing Standard', 'Instant Red Flag'],
      rows: [
        ['**Personal Ownership**', 'Uses `"I designed / wrote / verified..."` clearly', 'Vague `"we did upgrades"` without personal ownership'],
        ['**Constraint Depth**', 'Names real edge failures (`offset=1`, `flash-3`, stale CDP)', 'Idealized textbook story with zero hiccups'],
        ['**Honest Metrics**', 'Factual verified numbers or explicitly labeled lab model', 'Suspicious round numbers (`100% downtime eliminated`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Interviewer asks follow-up: *"What actually broke during your firmware campaign, and what did you change afterward?"*',
        causes: ['Polished STAR stories often sound too smooth, prompting interviewers to test real operational scar tissue.'],
        resolution: ['Include one honest real lesson (e.g. a stack member running low flash or an unexpected ROMMON reset adding +10m) and explain the systemic pre-check rule you permanently added afterward!']
      }
    ],
    interviewQA: [
      { q: 'When recounting an Inventory Automation STAR story, what 3 concrete technical details immediately convince interviewers you built it yourself?', a: 'Mentioning (1) reconciling paginated output against `/count` to catch silent `limit=500` truncation, (2) splitting comma-delimited StackWise/SVL serials into physical chassis rows, and (3) quarantining `Partial Collection Failure` instead of wiping CMDB data.', difficulty: 'Principal' },
      { q: 'Why should your STAR "Action" explicitly highlight what you chose NOT to automate?', a: 'Saying *"I intentionally blocked automatic deletes and unattended production template pushes behind dry-run diffs and CAB gates"* proves Principal judgment and risk maturity.', difficulty: 'Senior' },
      { q: 'How do you deliver a 2.5-minute STAR answer cleanly in B1–B2 English without losing your train of thought?', a: 'Use short active sentences structured into 4 clear signposts: *"The problem was..."*, *"My goal was..."*, *"Specifically, I built three things: first..., second..., third..."*, and *"As a result..."*. Pause briefly after each milestone.', difficulty: 'Senior' },
      { q: 'What honest adjustment keeps you credible if a STAR metric wasn’t tracked in your previous company’s ticketing tool?', a: 'State transparent ranges or verified qualitative outcomes (`"cut pre-checks from half a day per site down to minutes in scripted verification"`) rather than inventing suspicious fake percentages like `"improved efficiency by 93.7%"`.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Customize STAR Worksheets #1–#3 With Verified Real / Lab Metrics & Time Yourself (< 2m 45s)',
      objectives: ['Your real enterprise metric log + completed `labs/catc-*` suites'],
      steps: [
        'Fill ONLY genuine numbers (or label explicitly `"In an offline Python lab..."`) across Worksheets #1–#3.',
        'Record and time spoken delivery strictly under 2m 45s keeping Action > 60% of response.',
        'Practice answering 2 follow-up deep dives per story.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center User Guide — Manage Your Inventory', url: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/b_cisco_dna_center_ug_2_3_7_chapter_011.html' },
      { label: 'Cisco Catalyst Center ITSM Integration Guide, Release 3.2.x / 3.3.x', url: REFS.itsm32 }
    ]
  });

  addTopic(cisco, CAT, SUB_CAREER, {
    id: 'catc-star-worksheets-multivendor-modernization-incident',
    title: 'STAR Interview Worksheets (Part 2): Multi-Vendor Management, Network Modernization & Complex Incidents',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Complete STAR Worksheets #4–#6 covering multi-vendor normalization (Catalyst Center + Aruba), campus modernization, and high-stakes cross-domain incident root-cause triage.',
    tags: ['STAR Method', 'Multi-Vendor', 'Modernization', 'Complex Incident', 'Leadership'],
    overview: 'Senior/Principal roles demand leadership beyond single-vendor CLI tuning: unifying **Cisco + HPE Aruba + NGFW** platforms cleanly, orchestrating multi-wave **infrastructure lifecycle modernizations** across manufacturing plants without breaking shifts, and leading **high-pressure P1 multi-team incident bridges** systematically (`Control Plane vs Data Plane vs Identity vs Telemetry`)!',
    keyConcepts: [
      { term: 'STAR Worksheet #4: Unified Multi-Vendor Operations', detail: 'Highlights how you eliminated vendor silos (`Cisco Catalyst + Aruba Wireless/Switching + Firewalls`) via standardized `CC-SSS-TYP` naming, canonical JSON asset schemas, and vendor-agnostic monitoring/ISE auth visibility.' },
      { term: 'STAR Worksheet #5: Campus / Industrial Modernization Program', detail: 'Highlights upgrading legacy EoL hardware (`C3750/3850/6800 -> C9300/9500`) across live plants—port/PoE mapping, pre-staged PnP/templates, dual-uplink wave cutovers, and crisp rollback deadlines.' },
      { term: 'STAR Worksheet #6: Complex Cross-Layer P1 Incident Resolution', detail: 'Demonstrates structured hypothesis-driven triage when Assurance looks green yet plant apps fail (isolating e.g. ISE+DHCP VLAN mismatch, asymmetric firewall drop, or split-brain SVL without blaming other teams randomly!).' }
    ],
    architectureDetails: [
      'P1 Blameless Post-Mortem narrative strength: End STAR Story #6 cleanly with **Systemic Prevention**—what automated pre-check, alert correlation, or template guardrail you shipped afterward so that failure class cannot silently recur across 49 remaining plants!',
      'Multi-vendor objectivity: Frame mixed vendor decisions calmly around cost, regional footprint, and integration ROI rather than personal brand preference.',
      'Precondition & Risk Warning: Keep customer, site, IP, and vendor SLA details strictly anonymized in external interviews; describe topologies cleanly using generic country tags (`Plant Alpha`, `10.240.x.x`).',
      'Deterministic Self-Check: Confirm each STAR narrative isolates ONE clear primary problem, explains concrete decision trade-offs ("why Option A over Option B"), and finishes with permanent preventative hygiene.'
    ],
    cliConfigs: [
      {
        title: 'STAR Worksheets #4–#6 (Editable Templates for Multi-Vendor, Modernization & P1 Incidents)',
        platform: 'STAR Behavioral Interview Template v1.0 (Multivendor / ISE 3.3+)',
        code: `=== STAR WORKSHEET #4: MULTIVENDOR MANAGEMENT NORMALIZATION ===
S (Situation): Following expansion across [N_COUNTRIES], Cisco campus switching, HPE Aruba wireless/edge,
               and firewalls used incompatible schemas, blocking unified compliance and security audits.
T (Task):      Unify asset visibility, health reporting, and NAC identity policies without forcing
               costly rip-and-replace hardware swaps.
A (Action):    I normalized API outputs from Catalyst Center and Aruba Central into one canonical schema
               with consistent site naming (CC-SSS-TYP), enforced atomic physical chassis arrays for both
               StackWise/SVL and VSF/VSX, and aligned ISE/ClearPass profiling & SIEM Splunk logging.
R (Result):    Delivered a single-pane asset/lifecycle catalog covering ~[N_DEVICES] devices and cut
               cross-vendor incident lookup handoffs during NOC triage.

=== STAR WORKSHEET #5: NETWORK MODERNIZATION & LIFECYCLE CUTOVER ===
S (Situation): Legacy EoSW access/distribution gear at [PLANT_NAME] lacked hardware PoE+/Telemetry and
               risked spare-parts unavailability ahead of factory expansion.
T (Task):      Execute modern C9300/C9500 refresh inside a bounded [WINDOW_HOURS]h plant shutdown window.
A (Action):    I audited PoE budgets (N+1 PSU rules) and fiber optics/DOM beforehand, standardized Day-0/Day-1
               Jinja2 templates validated offline, staged golden software via SWIM, executed parallel verification
               with pyATS LACP/OSPF gates, and kept legacy switches patched ready for deterministic roll-back.
R (Result):    Completed cutover cleanly within SLA, improving PoE headroom, enabling 802.1X visibility, and
               replicating the playbook across subsequent [N_REMAINING] sites.

=== STAR WORKSHEET #6: COMPLEX CROSS-LAYER INCIDENT RESOLUTION ===
S (Situation): After an automated branch update, users/devices at [SITE] reported complete app failures
               while NOC monitoring showed green pings and healthy switch CPU.
T (Task):      Stop multi-team blame on the P1 call and isolate root cause safely within [SLA_MINUTES]m.
A (Action):    Instead of blindly rebooting switches, I split triage deterministically across L1-L4 + Identity:
               Client 360/show auth confirmed 802.1X Access-Accept succeeded cleanly, yet DHCP timed out because
               the newly assigned dynamic VLAN existed on ISE/distribution while missing on access trunks/SVIs.
R (Result):    Restored full factory connectivity cleanly in [MINUTES]m via additive VLAN/trunk deployment,
               followed by an automated compliance pre-check validating ISE VLANs exist on switches prior to deploy.`
      },
      {
        title: 'P1 Cross-Layer Triage & Post-Incident Preventative Guardrail Bridge Cue Card',
        platform: 'STAR P1 Incident Bridge Template v1.0 (IOS-XE 17.12+ / ISE 3.3+)',
        code: `=== 5-MINUTE TIME-BOXED P1 HYPOTHESIS LOG (ANONYMIZED) ===
[T+00m] Evidence: Client 360 shows green RF/link; users report app timeout on [VLAN_ID].
[T+02m] Layer Check (Identity):  show authentication sessions interface Gi1/0/12 details
        -> Confirmed ISE Access-Accept (Dynamic VLAN 140). Eliminate RADIUS outage.
[T+04m] Layer Check (DHCP/L2):   show vlan id 140  |  show ip dhcp snooping statistics
        -> Confirmed VLAN 140 absent on access stack trunk; zero DHCP Offers forwarded.
[T+05m] Rollback Checkpoint:     If no DHCP Offers appear within 5m of additive VLAN fix,
        revert dynamic VLAN assignment to baseline port profile and capture PCAP.
[T+10m] Systemic Prevention:     Add pre-deploy Python audit verifying every ISE dVLAN ID
        exists on target switchports and uplink trunks before CAB approval.`
      }
    ],
    expected: 'Framework verification: Editable STAR Worksheets #4–#6 organize multivendor normalization, campus modernization, and P1 incident escalation responses cleanly.',
    comparisonTable: {
      title: 'Differentiating Engineering Maturity Across STAR #4–#6',
      headers: ['Competency', 'Mid-Level Pattern', 'Principal / Lead Pattern'],
      rows: [
        ['**Multi-Vendor Ops**', 'Wants to rip out other vendor immediately', 'Normalizes APIs, standardizes site keys, coordinates policies safely'],
        ['**Modernization**', 'Focuses only on copying new config over', 'Plans optics/PoE budgets, change freezes, test rollbacks, OOB contingencies'],
        ['**P1 Incidents**', 'Reboots gear hoping symptom vanishes', 'Isolates Auth vs DHCP vs L2/L3 vs Firewall systematically + ships permanent guardrail']
      ]
    },
    troubleshooting: [
      {
        symptom: 'During behavioral probing of Story #6, interviewer asks: *"What if restoring VLAN 140 hadn’t fixed DHCP immediately—what was your rollback threshold?"*',
        causes: ['Forgetting to state pre-defined time-boxed escalation / rollback checkpoints on P1 calls.'],
        resolution: ['Answer decisively: *"Every remediation step carries a 5-minute verification timer; if DHCP offers didn’t appear immediately via `show ip dhcp snooping statistics`, I would revert the IBNS dynamic VLAN override back to baseline access VLAN per runbook while preserving packet captures offline."*']
      }
    ],
    interviewQA: [
      { q: 'What makes a Principal "Complex Incident" STAR story stand out even when the final fix took only 3 CLI lines?', a: 'Interviewers care far more about disciplined hypothesis elimination (proving ISE Auth succeeded -> isolating DHCP vs L2 VLAN presence -> avoiding destructive shotgun reboots) AND the permanent preventative guardrail you implemented afterward.', difficulty: 'Principal' },
      { q: 'How do you demonstrate leadership during a cross-vendor P1 bridge where Firewall, Server, and Network teams blame each other?', a: 'Stay strictly factual with timestamped evidence (`Client 360` + `show flow` + `show auth` proving packets entered FW ingress cleanly), frame hypotheses neutrally (`"let’s verify session table on eth1/1"`), and track concrete 5-minute action owners.', difficulty: 'Senior' },
      { q: 'In a Modernization STAR story (`C3850/4500 -> C9300/9500`), what physical-layer pitfalls show real enterprise scar tissue?', a: 'Auditing existing PSU voltages (`115V` vs `230V` derating on UPOE+), fiber connector types/DOM levels (`OM1/OM3` vs `SMF OS2`), and legacy 1G/100M auto-negotiation on factory PLC cabling ahead of cutover night.', difficulty: 'Principal' },
      { q: 'How should STAR #4 summarize handling a hybrid Cisco Catalyst Center + HPE Aruba Central environment cleanly?', a: 'Highlight canonical schema normalization (`serials[]`, unified `site_code`), keeping separate vendor automation boundaries intact, and converging both feeds into unified NetBox/Splunk visibility.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Complete STAR Worksheets #4–#6 & Pair Each With Permanent Preventative Controls',
      objectives: ['Offline `labs/catc-*` & `TSHOOT_SIM_SCENARIOS` reference walkthroughs'],
      steps: [
        'Complete Worksheets #4–#6 replacing `[PLACEHOLDERS]` strictly with verified personal or lab evidence.',
        'Add a specific preventative test/automation check at the close of Story #6.',
        'Rehearse transitioning smoothly into whiteboard diagramming when asked for architecture follow-ups.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center Administrator Guide, Release 3.3.x', url: REFS.admin33 },
      { label: 'Cisco Catalyst Center ITSM Integration Guide, Release 3.2.x / 3.3.x', url: REFS.itsm32 }
    ]
  });

  addTopic(cisco, CAT, SUB_CAREER, {
    id: 'catc-portfolio-github-anonymization-architecture',
    title: 'Public Portfolio Engineering: GitHub Repository Architecture, Anonymization Checklist & README Blueprint',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Build impressive, ethically safe public GitHub network automation portfolios cleanly scrubbing all employer hostnames, IPs, serials, credentials, and topologies using deterministic synthetic fixtures.',
    tags: ['Portfolio', 'GitHub', 'Anonymization', 'README Template', 'Open Source Safety'],
    overview: 'A clean, testable public GitHub repository showcasing **offline Catalyst Center tools (`Pagination Validator`, `Logical-Physical Reconciler`, `SWIM Readiness Engine`, `CDP/LLDP Topology Graph Builder`)** multiplies interview credibility cleanly—even for Senior engineers working in confidential enterprises! Yet publishing real internal IPs, customer plant names, serial prefixes, TACACS keys, or full proprietary running-configs is both an **NDA violation and a massive security incident**. Master strict sanitization + software-grade documentation standards.',
    keyConcepts: [
      { term: 'Zero-Leak Anonymization Checklist (8 Mandatory Scrub Targets)', detail: 'Before ANY `git commit`, audit and replace: **(1) Hostnames** (`CORP-REAL-SW1` -> `PL-S01-MFG-SW01`), **(2) Real IPs** (map exclusively to RFC 5737 `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` or fictional `10.240.x.x` synthetic labs), **(3) Customer/Employer Names**, **(4) Real Plant/Facility Streets**, **(5) Real Hardware Serials** (`FOC...` synthetic), **(6) Topology Diagrams/Internal VLANs**, **(7) Credentials/API Tokens/Hashes**, **(8) Proprietary Full Configs/BGP ASNs** (use RFC 6996 private ASN `64512–65534`!).' },
      { term: 'Software-Grade GitHub README Blueprint', detail: 'Every portfolio repo must present cleanly in 30 seconds: **(1) Concise Problem Statement & Business Context**, **(2) ASCII/Mermaid Architecture Diagram**, **(3) Key Engineering Decisions & Trade-offs**, **(4) Before vs After Operational Comparison**, **(5) How to Run Offline w/ Synthetic Data + Unit Tests (`unittest`)**, **(6) Explicit Limitations & Production Caveats**.' },
      { term: 'Safe Demonstrable Synthetic Projects', detail: 'Package self-contained stdlib-only Python packages matching our `labs/catc-*` blueprints using deterministic PRNG synthetic fixtures (`50 sites`, `4,000 devices`, injected faults) so any hiring manager clones and passes `python3 -m unittest` in 2 seconds!' }
    ],
    architectureDetails: [
      'Git history danger warning: Deleting a leaked password or customer config in commit #2 leaves it readable FOREVER in commit #1 of a public GitHub repo (`git log -p`)! Keep repos clean from initial `git init` and run automated pre-commit secret regex scans (`gitleaks` / `grep`) before pushing.',
      'Explain **Limitations explicitly**: Adding a `## Production Limitations` section (`"Tested offline against mocked API responses; assumes Catalyst Center 2.3.7.x /v1 schema; requires live pre-prod pilot before write actions"`) impresses Principal reviewers far more than pretending a side project is magical!',
      'Precondition & Risk Warning: NEVER reuse or upload work-laptop directories (`~/.ssh`, `internal_hosts.csv`, `.tar` backups) into public Git repositories; build portfolio code in clean isolated workspaces with synthetic generators.',
      'Deterministic Verification & Emergency Rollback: Include clean `sample_input.json` + automated negative tests proving your tool handles `null`, `429`, duplicates, and truncated pages safely; if sensitive data ever touches a draft commit before push, run `git reset` cleanly locally and re-verify history before publishing, or revoke/rotate exposed keys immediately if already pushed.'
    ],
    cliConfigs: [
      {
        title: 'Production-Grade Public Portfolio README Template (Copy & Customize Safely)',
        platform: 'Markdown GitHub Portfolio Template v1.0 / Python 3.11+',
        code: `# Catalyst Center Fleet Reconciliation & SWIM Readiness Engine (Offline Portfolio Demo)

> **Disclaimer:** 100% synthetic topology/inventory fixtures (RFC 5737 / private documentation IPs). Contains zero employer, customer, credential, or proprietary configuration data.

## 1. Problem Statement & Business Impact
Operating 2,000+ campus switches across 50 distributed sites introduces hidden upgrade and asset risks: REST exports silently cap at 500 items, StackWise stacks collapse multiple serials into comma-delimited strings, and pre-upgrade flash checks must verify every stack member.

## 2. Architecture & Engineering Decisions
[Synthetic CatC Mock JSON] --> [Paginated Collector (offset=1, /count gate)]
                           --> [Logical-to-Physical Stack Expander]
                           --> [SWIM 2.5x Flash + HA Gate] --> [Diff Report + Exit Code]

- **Why stdlib-only Python 3.11+?** Zero third-party dependency sprawl for air-gapped jump hosts.
- **Why strict non-destructive diffs?** Prevents deleting planned CMDB hardware on transient timeouts.

## 3. Before vs After Workflow
- **Before:** Manual spreadsheet merges & pre-window flash spot checks ([BASELINE_TIME] placeholder).
- **After:** Deterministic automated readiness report in <1s offline with 12 regression unit tests.

## 4. Quickstart & Verification
\`\`\`bash
python3 -m unittest discover -v   # Runs offline mocked + negative cases (0 network calls)
\`\`\`

## 5. Known Limitations & Future Roadmap
- Tested exclusively against synthetic 2.3.7.x / 3.x schema fixtures (0 live controller writes executed).
- Next milestone: Add optional NetBox GraphQL consumer adapter behind --dry-run default.`
      },
      {
        title: 'Pre-Publish Public GitHub Hygiene & Secret Scanner Checklist',
        platform: 'PowerShell 5.1+ / Bash 5+ / Git Secret Hygiene Check',
        code: `# Scan entire repo BEFORE git push to ANY public remote:
#   - Check private keys, JWTs, Basic hashes, passwords, real corporate domain suffixes!
#   - Check IP addresses strictly use RFC 5737 (192.0.2/24, 198.51.100/24, 203.0.113/24) or obvious fictional 10.240.x
#   - Verify zero real serial numbers (use synthetic 'FOC2400...') and zero customer facility names!`
      }
    ],
    expected: 'Framework verification: Public portfolio template enforces RFC 5737 synthetic generators, pre-push secret/hostname regex scans, and explicit limitations sections.',
    comparisonTable: {
      title: 'Amateurs vs Senior Engineers on Public GitHub Portfolios',
      headers: ['Portfolio Trait', 'Weak / Unprofessional Repo', 'Senior / Principal Engineering Repo'],
      rows: [
        ['**Safety / Privacy**', 'Hardcoded lab IP/password or real employer domain in git log', '100% synthetic RFC 5737 / `os.environ` + explicit disclaimer'],
        ['**Tests & Edge Cases**', 'Happy-path script only; breaks if field is `null`', 'Automated `unittest` negative cases (`401`, `429`, `null`, truncated `/count`)'],
        ['**Documentation**', 'Empty README ("run python main.py")', 'Architecture diagram, decision trade-offs, Before/After, Limitations'],
        ['**Metrics Honesty**', 'Exaggerated fake business ROI claims', 'Clear honest lab metrics & `[PLACEHOLDER]` separation']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Candidate shares screen in technical interview displaying GitHub tool, and interviewer notices company domain or real branch router hostname inside `sample_input.json`',
        causes: ['Rushed sanitization edited only Python code while leaving raw controller JSON captures inside `/examples` or older commits.'],
        resolution: ['Generate sample JSON purely via deterministic synthetic Python generators (`generate_synthetic_fleet()`) instead of hand-editing exported production files!']
      }
    ],
    interviewQA: [
      { q: 'Why should an engineer include a "Limitations & Trade-offs" section inside a public GitHub portfolio README?', a: 'Senior reviewers immediately distrust scripts claiming perfection; articulating known boundaries (`requires 2.3.7+ schema`, `mocked offline responses only`, `dry-run default before production CAB`) signals genuine Principal accountability and realism.', difficulty: 'Senior' },
      { q: 'How do you demonstrate enterprise-scale Python engineering publicly when NDA forbids sharing anything from work?', a: 'Build clean, reusable, stdlib-tested projects solving the exact *patterns* (pagination checks, stack serial normalization, SWIM pre-checks, event deduplication) powered by deterministic **synthetic generators** (`2,000 switches / 50 sites` offline fixtures) with zero proprietary employer data.', difficulty: 'Principal' },
      { q: 'What are the 8 categories of sensitive data that must ALWAYS be scrubbed or synthesized before pushing network code to a public repository?', a: 'Hostnames, internal real IP plans, employer/customer names, physical site addresses, true serial numbers, proprietary topology diagrams, credentials/tokens/SNMP strings, and real production CLI configs.', difficulty: 'Senior' },
      { q: 'Why is generating fixtures via a deterministic Python seed cleaner and safer than anonymizing raw customer exports with Find & Replace?', a: 'Find & Replace routinely misses nested JSON attributes (`systemName`, SNMP contact strings, certificate CNs, or IPv6 strings), whereas synthetic generators start 100% clean from fictional parameters.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Package One Synthetic Portfolio Repo With README, Unit Tests & Zero-Leak Scan',
      objectives: ['Any of the 15 offline suites in `labs/catc-*`'],
      steps: [
        'Inspect `labs/catc-logical-physical-reconciler/` README and synthetic `sample_input.json`.',
        'Verify zero real IPs, credentials, or employer identifiers exist across files.',
        'Run `python3 -m unittest` proving instant 100% offline reproducible execution for technical interviewers.'
      ]
    },
    references: [
      { label: 'DevNet Cisco Catalyst Center REST API Documentation', url: REFS.devnet },
      { label: 'Cisco Catalyst Center Platform User Guide, Release 3.3.x', url: REFS.plat33 }
    ]
  });

  addTopic(cisco, CAT, SUB_CAREER, {
    id: 'catc-portfolio-cv-bullets-presentation-defense',
    title: 'Executive Portfolio Presentation & Verifiable CV Achievement Statements (With Metric Placeholders)',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Craft crisp technical walkthrough presentations (`Problem -> Architecture -> Demo -> Trade-Offs -> Next Steps`) and honest impact-focused CV statements backed by verifiable engineering artifacts.',
    tags: ['CV Bullets', 'Interview Presentation', 'Technical Lead', 'Career Readiness'],
    overview: 'Your CV opens the door; a crisp **10-minute architecture presentation** closes Senior/Principal offers! Strong technical CVs abandon passive task lists (*"Responsible for managing switches"*) in favor of **Action + Scope + Engineering Control + Honest Outcome**—using clean placeholders where real metrics must be verified privately, and never inflating lab exercises into fabricated production claims.',
    keyConcepts: [
      { term: 'Verifiable CV Bullet Formula (`Verb + Technical System + Scale/Context + Measurable/Observable Impact`)', detail: 'Distinguish **Real Production Experience** (your verified work across Catalyst 9000/SVL/Catalyst Center/ISE/Aruba/Python infrastructure) from **Public Open-Source Labs** (*"Engineered open-source Python stdlib validation suite with X offline negative unit tests modeling 4,000-device Catalyst Center pagination and SWIM pre-checks"*).' },
      { term: '5-Slide Technical Walkthrough Structure (10 Minutes)', detail: 'Slide 1: Operational Pain & Risk (`~2m`). Slide 2: System Architecture & SSOT Ownership (`~2m`). Slide 3: Key Engineering Trade-offs & Edge Cases (`~3m`: pagination, stack serials, rollback). Slide 4: Offline Test & CI Safety Gate Demo (`~2m`). Slide 5: Limitations & Next Improvements (`~1m`).' },
      { term: 'Handling "Tell Me About a Mistake / Limitation" Confidently', detail: 'Principal interviewers test intellectual honesty: owning a subtle flaw cleanly (`"Our early draft didn’t check flash-3 on secondary stack members until testing caught it"`) builds enormous trust.' }
    ],
    architectureDetails: [
      'Adapt depth gracefully mid-presentation: If an engineering director joins alongside Staff Engineers, explain the business risk on Slide 1 simply, then invite technical drill-downs on Slide 3 without drowning business listeners in JSON keys.',
      'Precondition & Verification Warning: Verify EVERY bullet on your CV prior to submitting applications so you can immediately explain CLI commands, API endpoints, and failure edge cases behind every single word!',
      'Deterministic Self-Check: Run a mock 10-minute walkthrough against any of the 5 Architecture Capstones (`PROJECT 1–5` in `#/academy/projects`) recording timing and follow-up resilience.'
    ],
    cliConfigs: [
      {
        title: 'Verifiable CV Achievement Templates (Strictly Replace [PLACEHOLDERS] With Verified Truth!)',
        platform: 'Senior Network Engineer CV Template v1.0 (CatC / IOS-XE 17.12+)',
        code: `# PRODUCTION BULLET TEMPLATES (Fill ONLY with your genuine measured facts!):
# - Operated and modernized multi-site enterprise LAN/WLAN infrastructure spanning ~[N_SITES] sites
#   across [N_COUNTRIES] countries on Cisco Catalyst 9200/9300/9500, StackWise Virtual, ISE & Aruba Wireless.
# - Automated device inventory, CDP/LLDP topology validation, and pre-upgrade compliance checks in Python
#   via controller REST APIs, cutting manual audit overhead by [MEASURED_HOURS_OR_DESC] while eliminating
#   manual copy-paste discrepancies.
# - Led multivendor firmware lifecycle planning and production maintenance cutovers incorporating stack
#   flash verification, staged waves, and deterministic OOB rollback gates.
#
# PUBLIC PORTFOLIO / LAB PROJECT BULLETS (100% Honest Synthetic Scope):
# - Authored offline Python 3.11+ Catalyst Center engineering toolkit (` + "`unittest`" + `-verified against synthetic
#   50-site / 4,000-device datasets) covering 1-based pagination reconciliation, StackWise/SVL physical-chassis
#   expansion, SWIM 15-state readiness gating, and non-destructive NetBox/Aruba Central normalization.`
      },
      {
        title: '10-Minute Technical Interview Presentation Outline',
        platform: 'Live Panel Walkthrough Plan v1.0 (CatC 2.3.7.x / Python 3.11+)',
        code: `[00:00-02:00] Context & Business Risk  -> Why 50 sites / 4,000 devices break naive manual processes
[02:00-04:30] Architecture & SSOT      -> NetBox Intent vs CatC/Aruba Observed + ISE/ITSM boundaries
[04:30-07:30] Hard Edge Cases Solved   -> offset=1/limit<=500, /count guard, stack CSV serials, SWIM 2.5x flash
[07:30-09:00] Offline Test Live Proof  -> Show unittest catching 401/429/null/duplicate/ROMMON preconditions
[09:00-10:00] Honest Limits & Next     -> State schema version boundaries + dry-run CAB gating cleanly`
      }
    ],
    expected: 'Framework verification: CV bullet formula (`Action + Platform + Scale + Control + Verified Outcome`) separates genuine workplace achievements from synthetic GitHub lab suites.',
    comparisonTable: {
      title: 'CV Phrasing Audit: Generic Duty List vs Principal Impact Statement',
      headers: ['Weak Duty Phrasing', 'Honest Impact-Driven Replacement (Placeholder Pattern)'],
      rows: [
        ['"Managed Cisco switches and DNA Center."', '"Engineered enterprise operations & upgrades across ~[N] Catalyst 9200/9300/9500 switches & SVL cores using Catalyst Center & Python APIs."'],
        ['"Wrote Python scripts for network."', '"Developed REST API automation in Python reconciling multi-member stack serials & pre-checks, tested offline via comprehensive negative suites."'],
        ['"Upgraded network gear at night."', '"Planned and executed staged multi-site IOS-XE upgrades with pre-staged image checksums, `2.5x` stack flash gates & verified OOB rollbacks."']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Strong hands-on engineer gets rejected after CV screen by automated ATS or hiring managers looking for "Senior Automation & Security"',
        causes: ['CV listed only vendor acronyms without pairing enterprise scale (`~50 sites`), Python REST automation, security/ISE context, and safety/lifecycle governance.'],
        resolution: ['Restructure top CV summary & bullets matching `Action + Platform + Scale + Control/Safety + Honest Verified Outcome`, pairing clean public synthetic GitHub links showing tested code!']
      }
    ],
    interviewQA: [
      { q: 'How do you present a self-built network automation portfolio project honestly in an interview without misrepresenting it as company production code?', a: 'Say clearly: *"To keep my employer’s environment strictly confidential, I built this clean open-source Python demo using deterministic synthetic 50-site / 4,000-device API fixtures modeling the exact pagination, stack serial, and SWIM readiness challenges we solve in enterprise networking."* Hiring managers deeply respect NDA integrity paired with working code.', difficulty: 'Senior' },
      { q: 'Why is removing passive "Responsible for..." phrasing from Senior Network Engineer CVs critical?', a: '"Responsible for..." describes a job description without proving what *you* built, changed, automated, or protected cleanly under production pressure.', difficulty: 'Senior' },
      { q: 'What single slide inside a 10-minute architecture presentation carries the highest weight with Staff/Principal interviewers?', a: 'The **Engineering Decisions, Edge Cases & Rollback** slide (`Slide 3`): showing *why* you separated Distribution from Activation, handled `Partial Collection Failure`, or blocked unsafe auto-deletions proves production wisdom far better than pretty architecture boxes.', difficulty: 'Principal' },
      { q: 'If asked on a panel "What would you improve next in your Catalyst Center automation suite?", what strong technical answer works cleanly?', a: 'Highlight concrete, realistic roadmap steps—such as adding automated pre/post OSPF/BGP pyATS differential gates inside CI/CD, implementing parent-child ChatOps correlation, or unifying Aruba Central OAuth2 telemetry alongside Catalyst Center under canonical schemas.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Draft Your 10-Minute Walkthrough & Complete Verifiable CV Checklist',
      objectives: ['Your real verified experience list + any finished Capstone (`ARCH #20–#24`)'],
      steps: [
        'Draft 4 concise CV bullets filling `[PLACEHOLDERS]` truthfully (distinguishing production work vs synthetic public lab demos).',
        'Run a timed 10-minute walkthrough presenting any of the 5 Architecture Capstones cleanly.',
        'Verify zero confidential employer/IP/credential terms appear anywhere in public drafts.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center Platform User Guide, Release 3.3.x', url: REFS.plat33 },
      { label: 'Cisco Catalyst Center Solution Overview', url: 'https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/dna-center/nb-06-dna-center-so-cte-en.html' }
    ]
  });
})();
