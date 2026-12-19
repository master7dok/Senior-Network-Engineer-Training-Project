/**
 * Batch 5C.2 Cisco Catalyst Center Enterprise Capstones (#20–#24) & Senior Interview Panels (#58–#63)
 * Covers Section 26 (5 Enterprise Capstone Projects) & Section 27/28 Interview Defense Panels.
 * Strictly synthetic RFC 5737 / lab documentation data; zero confidential employer info; 100% offline-safe.
 */
(() => {
  'use strict';

  const archList = (window.ARCHITECTURE_ASSIGNMENTS ??= []);
  const panels = (window.INTERVIEW_PANELS ??= []);

  const newAssignments = [
    // #20 (Project 1): Deploy a fictional multinational Catalyst Center architecture for 50 sites & 4000 devices
    {
      id: 'arch-catc-50site-4000dev-deployment',
      title: 'Project 1: Multinational Cisco Catalyst Center Architecture for 50 Sites, 10 Countries & 4,000 Managed Devices',
      roleFocus: 'Principal Enterprise Network Architect · Cisco Catalyst Center 2.3.7.x / 3.x HA, Hardware Sizing & Hierarchy',
      businessDrivers:
        'Unify lifecycle operations, inventory accuracy, compliance, Assurance telemetry, and staged IOS-XE software upgrades across a fictional European enterprise operating 50 distributed manufacturing, office, and R&D sites across 10 countries (`2,000` Catalyst `9200/9300/9500` switches + `2,000` Cisco APs = `4,000` managed devices, `~85,000` physical switchports, `~22,000` concurrent endpoints).',
      requirements: [
        'Appliance Scale & Form-Factor Selection (No Single-Dimension Trap): Justify why `4,000` devices (`2,000` switches + `2,000` APs) exceed a single `DN3-HW-APL` (`48,000` physical port cap hit by `~85,000` campus switchports!), comparing a `3-Node DN3-HW-APL-L` (`8,000` devices / `192,000` ports) or Gen4 `DN4` (Release `3.x`) cluster vs Virtual Appliance `DN-SW-APL` ESXi sizing (`>= 32 vCPU / 64 GHz`, `256 GB` DRAM reserved, `3 TB` NVMe/SAN at `2,000–2,500 IOPS < 5 ms`).',
        'Three-NIC Routing, Enterprise VIP & Cluster-Link Quorum: Separate Enterprise (`Southbound switches/ISE + VIP`), Management/OOB (`SSH 2222 / off-box backup / ITSM`), and dedicated Cluster-Link (`>= 10 Gbps L2 < 10 ms RTT`) interfaces across non-overlapping RFC 1918/documentation subnets, selecting clean Maglev Pod/Service CIDRs avoiding corporate `10.0.0.0/8` collisions.',
        'Deterministic 50-Site Hierarchy & Inheritance Boundaries: Architect `Global -> Region (Central/West/South EU) -> Country (10) -> Site/Plant (50) -> Building -> Floor` hierarchy using regional summarization `/16` IP pools, global baseline + regional NTP/Syslog/ISE PSN inheritance overrides, and `Network / Wireless / Telemetry` profiles.',
        'Dependencies, Smart Licensing & Backup/DR Controls: Enforce bidirectional firewall permits (Control outbound `22/161/830` vs Telemetry inbound `gRPC 25103 / Syslog 514 / Traps 162 / NetFlow`), redundant internal DNS (`A + PTR`) + `<1s` NTP, Network/DNA Advantage Tier Smart Licensing alignment, Enterprise Sub-CA certificates (`Server + Client EKU`), and off-box `Automation + Assurance` NFS/SCP backups (clarifying why 3-node HA does NOT replace off-box DR!).',
        'Phased Migration, Operational Ownership & Executive Defense: Stage implementation across Wave 0 Infra/HA Burn-In -> Wave 1 Canary Pilot (2 sites) -> Wave 2 Regional Country Rollout (50 sites) with explicit rollback (`DR off-box restore` / `disconnect controller without impacting switch dataplane`), RACIs (`NetOps / NetDevOps / SecOps / Plant IT`), Risk Register, and a crisp 10-minute CISO/VP executive summary.'
      ],
      constraints: [
        'Cluster Quorum Rule: Never deploy a 2-node Catalyst Center cluster (unsupported HA topology)—require either single-node (accepting non-HA) or verified 3-node HA with `<10 ms` L2 cluster interconnect.',
        'Air-Gap / Outbound Privacy Discipline: Separate offline-first telemetry paths from optional Cisco Smart Account direct-vs-SSMS/CSSM satellite licensing flows.',
        'Zero Dataplane Reliance: Design guarantees that controller outages/upgrades pause management/Assurance ONLY—zero impact on OSPF/BGP/802.1X campus forwarding.'
      ],
      deliverables: [
        'Architecture Decision Record (`3-Node DN3-L/DN4` vs `ESXi DN-SW-APL` port/IOPS sizing & cost/lifecycle math with EoS awareness).',
        'ASCII HLD & Three-NIC / Firewall / ISE `pxGrid` / Backup Data-Flow Blueprint + Risk Register (`10` quantified operational risks w/ mitigations).',
        '50-Site / 10-Country Naming & Regional IP Pool Inheritance Standard + Wave 0–3 Acceptance & DR Restore Checklist.'
      ],
      gradingRubric: [
        { criterion: 'Appliance Sizing (`85k+` Physical Port Trap, IOPS & Licensing)', weight: '25%', expectation: 'Catches the `48,000` port bottleneck on Standard appliances despite `4,000 < 5,000`, validates ESXi IOPS (`<5ms`), and separates Gen3 EoS vs DN4 3.x.' },
        { criterion: 'Three-NIC Isolation, HA Quorum & Dependency Hygiene', weight: '25%', expectation: 'Separates Enterprise VIP, Cluster L2 (`<10ms`), Mgmt/Backup, Maglev CIDR safety, DNS `A+PTR`, `<1s` NTP, and bidirectional telemetry FW ports.' },
        { criterion: '50-Site Hierarchy, Inheritance & Wave Governance', weight: '25%', expectation: 'Clean Country->Plant hierarchy avoiding mixed brownfield sprawl, safe per-country NTP/ISE overrides, and reversible Pilot->Wave cutovers.' },
        { criterion: 'DR Backups vs HA Reality, Rollback & Executive Readiness', weight: '25%', expectation: 'Explains why HA != DR backups, enforces matching-version restore discipline, documents Risk Register, and builds clear executive presentation.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy a 3-node `DN3-HW-APL-L` (`56c`, `8,000` devices / `192,000` ports — bypassing the `48,000`-port limit hit by 2,000 switches on Standard hardware) or `DN4` (`3.x`) cluster split across dual DC racks with `<2 ms` 10/25G L2 Cluster-Link, Enterprise VIP (`10.255.10.50`) facing switches/ISE `pxGrid`, dedicated Maglev internal CIDRs outside `10.0.0.0/8`, redundant internal DNS (`A+PTR`) + NTP (`<10 ms` drift), and off-box NFSv3/SCP `Automation + Assurance` backups. Onboard 50 plants across 10 countries in 4 reversible waves (`Pilot 2` -> `Office 12` -> `Plant Non-Critical 20` -> `Tier-1 Plants 16`) with zero dataplane disruption.',
        addressingMatrix: [
          'Cluster Nodes & Interfaces (Synthetic RFC 1918/Mgmt): Node1-3 Enterprise (.51-.53/24, VIP .50) | Cluster-Link VLAN 3999 (172.31.250.1-3/29, 25G L2 <2ms) | OOB Mgmt (.11-.13/24)',
          'Maglev Internal Kubernetes Overlay: Pod CIDR 192.168.240.0/21 & Service CIDR 192.168.248.0/21 (Strictly Excluded from Corporate & Plant Routing!)',
          'Hierarchy Structure: Global -> EMEA -> <Country-ISO> (DE, PL, CZ, FR, UK, ES, IT, NL, BE, RO) -> <Plant-Code> -> Building -> Floor',
          'Firewall Matrix: Outbound CatC -> Switch (`SSH 22, SNMP 161, NETCONF 830`) | Inbound Switch -> CatC VIP (`gRPC/MDT 25103, Syslog 514, Traps 162, NetFlow 9991`)',
          'Risk & Backup Anchor: Daily Automation + 6h/Daily Assurance off-box backup (`10.255.11.20` `no_root_squash`); `30-min` disconnect rollback leaves campus traffic untouched.'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== MULTINATIONAL 50-SITE CATALYST CENTER HLD & DATA FLOW ===\n' +
          '  [50 Plants: 2,000 C9200/9300/9500 + 2,000 APs] <===(Ent VIP 10.255.10.50: Auth/SWIM + Inbound MDT 25103)===>\n' +
          '  [3-Node CatC HA Cluster (DN3-L / DN4, 192k Port Scale)] <===(Cluster Link <2ms L2 / 10ms Max)===> [Nodes 1-3]\n' +
          '         | (OOB Mgmt NIC)                                    | (Enterprise pxGrid mTLS + REST)\n' +
          '         +---> [Off-Box Backup NFS/SCP .11.20]               +---> [Cisco ISE 3.4 PAN/PSN] + [ServiceNow / NetBox]\n\n' +
          '=== ACCEPTANCE, DR & EXECUTIVE PITCH VALIDATION ===\n' +
          '1. Cluster Quorum Burn-In: `magctl node display` shows 3/3 Healthy; draining Node 2 maintains GUI/API via Enterprise VIP cleanly (`2/3` quorum).\n' +
          '2. Port & Scale Audit: `4,000` devices / `~85,000` ports sits comfortably under `-L` `192,000`-port ceiling (<45% headroom).\n' +
          '3. Risk Register & Licensing: All 50 plants carry verified DNA/Network Advantage entitlements, tested backup passphrase in Vault, and <1s NTP parity.\n' +
          '4. Executive Summary: Standardized 50-site architecture consolidates upgrade auditing, inventory hygiene, and rapid fault correlation without introducing single-point forwarding failure.'
      }
    },

    // #21 (Project 2): Unified Catalyst Center & Aruba Central inventory sync platform using offline API fixtures
    {
      id: 'arch-catc-aruba-netbox-sync',
      title: 'Project 2: Unified Catalyst Center + HPE Aruba Central + NetBox SSOT Offline Inventory Platform',
      roleFocus: 'Principal Network Automation & SSOT Architect · Python 3.11+ REST Pipelines, Pagination & Reconciliation',
      businessDrivers:
        'Unify multi-vendor network asset visibility across a hybrid enterprise (`2,000` Cisco Catalyst 9000 switches managed by Catalyst Center + distributed `HPE Aruba AOS-CX / Wireless` branches managed by Aruba Central) into one canonical offline-testable Python platform (`labs/catc-*`), feeding `NetBox` as Intended Source of Truth without ever creating phantom duplicates or unsafe deletions.',
      requirements: [
        'Paginated Collector & Completeness Gate: Implement Catalyst Center 1-based paging (`offset=1`, `limit<=500`), pre/post `/network-device/count` reconciliation, proactive `3600s` JWT refresh (`<=50m` + bounded 1x 401 retry), `HTTP 429 Retry-After` jitter backoff, and Aruba Central cursor/offset token lifecycle cleanly decoupled behind mockable transport interfaces.',
        'Logical-to-Physical Stack & SVL Expansion: Transform Catalyst Center comma-delimited multi-member `serialNumber` and `platformId` strings deterministically into `1`-chassis-per-row physical asset tables (`member_position`, `chassis_role`), validating parity against physical hardware finance records without inflating logical host counts.',
        'Null-Safe Vendor Normalization: Normalize both Catalyst Center `/network-device` and Aruba Central `/monitoring/v2/*` JSON objects into one canonical Vendor-Neutral Inventory DTO (`device_uuid`, `vendor`, `management_ip`, `collection_status`, `physical_members[]`, `is_complete`), isolating `null` / `Partial Collection Failure` switches cleanly.',
        'Non-Destructive NetBox Reconciliation (`--dry-run` First): Classify differences strictly into `in_sync`, `metadata_update`, `missing_in_netbox`, `missing_in_controller_planned`, and `rma_serial_conflict`, explicitly forbidding automated `DELETE` calls and aborting immediately if `/count` completeness fails.',
        'Comprehensive Offline Test Harness & Export Contracts: Deliver stdlib-only Python unit test suites verifying `401`, `429`, `504`, partial page truncation, `null` strings, 3-member stacks, and JSON + deterministic CSV artifact output.'
      ],
      constraints: [
        'No Hardcoded Secrets or `verify=False`: Enforce environment variables (`CATC_USER`, `CATC_PASS`, `ARUBA_TOKEN`) and strict Corp CA TLS paths.',
        'Data Owner Isolation: NetBox owns Intended Site, Rack, Status (`planned/active`), and IPAM CIDRs; controllers own Observed Operational Version, Reachability, and Active Serial discovery.',
        'Zero Production Writes in Demo Package: Offline platform executes cleanly in `<2s` without external PyPI packages or network access.'
      ],
      deliverables: [
        'Reference Architecture & Canonical Multi-Vendor JSON Schema unifying Cisco Catalyst Center & Aruba Central.',
        'Working stdlib-only Python Pipeline (`labs/catc-inventory-collector/`, `catc-logical-physical-reconciler/`, `catc-netbox-reconciler/`, `catc-aruba-central-normalizer/`).',
        'Conflict Handling Playbook (`RMA serial mismatch`, `Planned greenfield`, `Uncollected` quarantine) + GitHub README Portfolio Template.'
      ],
      gradingRubric: [
        { criterion: 'API Completeness, Paging & Token/429 Resilience', weight: '30%', expectation: 'Uses `offset=1`, `limit<=500`, `/count` verification, monotonic 50-min refresh, 1x 401 retry cap, and jittered `429 Retry-After` handling.' },
        { criterion: 'Logical-to-Physical Stack/SVL & Null Safety', weight: '25%', expectation: 'Splits stack/SVL serial strings positionally cleanly while quarantining `Partial Collection Failure` & `null` values.' },
        { criterion: 'SSOT Ownership & Non-Destructive Diff Logic', weight: '25%', expectation: 'Protects NetBox `planned` objects from deletion, flags RMA conflicts for human audit, and defaults to `--dry-run`.' },
        { criterion: 'Offline Test Coverage & Anonymized Portfolio Quality', weight: '20%', expectation: 'Negative `unittest` cases run fast cleanly without external libs, secrets, or real corporate strings.' }
      ],
      referenceSolution: {
        hldSummary:
          'Build an offline-verified multi-vendor ETL pipeline with decoupled collector adapters for Cisco Catalyst Center (`1-based offset=1`, `/count` parity, strict TLS CA, proactive 50m refresh) and HPE Aruba Central (cursor/OAuth normalization). Funnel raw JSON through a `Logical-to-Physical Stack Expander` (splitting comma-separated Catalyst stack/SVL serials and preserving Aruba VSF stacks into normalized `physical_members[]`) and pass only `Managed` complete records into a `--dry-run` NetBox Diff Classifier—never triggering automated `DELETE`s on Planned or Unreachable sites.',
        addressingMatrix: [
          'Canonical Schema Fields: `vendor`, `controller_source`, `site_code`, `hostname`, `mgmt_ip`, `logical_uuid`, `collection_status`, `physical_members[{slot, pid, serial, sw_version}]`',
          'Resilience Thresholds: `limit=500`, `max_workers<=4`, proactive JWT refresh at `3000s`, single 401 retry cap, jittered backoff on `429/5xx` max 5 retries',
          'Conflict Decision Table: `in_sync` -> No-Op | `sw_version_drift` -> Patch Version | `planned_absent` -> Preserve NetBox | `serial_conflict` -> Open ITSM RMA Ticket',
          'Associated Verified Labs: `labs/catc-inventory-collector/`, `catc-logical-physical-reconciler/`, `catc-netbox-reconciler/`, `catc-aruba-central-normalizer/`',
          'Rollback Anchor: `--dry-run` artifact diff stored per CI run; NetBox API token read-only during Stage 1/2 soak; snapshot checkpoint prior to Stage 3 patch.'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== UNIFIED CATC + ARUBA + NETBOX RECONCILIATION FLOW ===\n' +
          '  [CatC REST v1 (offset=1, /count)] ---+--> [Canonical Normalizer] --> [Quarantine: Partial/Null]\n' +
          '                                       |--> [Stack/SVL Splitter]   --> [Dry-Run NetBox Diff Engine]\n' +
          '  [Aruba Central v2 API (OAuth)] ------+                                    +-> CSV/JSON + ITSM Tickets\n\n' +
          '=== AUTOMATED TEST & RECONCILIATION VERIFICATION ===\n' +
          '1. Pagination Truncation Test (`test_pagination_validator.py`): Truncated 500 vs /count 4,000 raises non-zero exit code 2 (`0` stale NetBox writes).\n' +
          '2. Stack Reconciliation (`test_reconciler.py`): `2,000` logical devices normalize cleanly into exact expected physical switch chassis counts.\n' +
          '3. SSOT Safety Test (`test_netbox_reconciler.py`): NetBox `planned` greenfield racks generate `0` deletes; `FOC_OLD` vs `FOC_RMA` opens `rma_serial_conflict` audit item.'
      }
    },

    // #22 (Project 3): Plan and simulate a global IOS XE firmware campaign for 2000 switches
    {
      id: 'arch-catc-2000switch-swim-campaign',
      title: 'Project 3: Global IOS-XE Firmware SWIM Campaign Blueprint for 2,000 Switches Across 50 Sites',
      roleFocus: 'Principal Network Operations & Release Lead · Catalyst Center SWIM FSM, WAN Math & Recovery',
      businessDrivers:
        'Safely upgrade `2,000` Catalyst `9200/9300/9500` switches across 50 European manufacturing, office, and R&D sites from aging IOS-XE trains (`17.6.x`/`17.9.x`) onto one verified Golden Release (`17.12.4` / Cisco Recommended train) within strict shift change windows, achieving high first-pass readiness while guaranteeing zero prolonged production plant lockouts.',
      requirements: [
        'Catalog & Compatibility Matrix Verification: Separate hardware-family PID Golden images (`C9200` Lite vs `C9300` vs `C9500`), verify Catalyst Center compatibility bounds, and enforce pre-campaign migration from legacy `BUNDLE` `.bin` boots onto `INSTALL` (`packages.conf`) mode.',
        'Per-Member Stack Flash & WAN Distribution Math: Compute exact flash margins across EVERY stack member (`flash-1:` through `flash-N:` `>= 2.5x` image size) and SVL core, modeling daytime `SWIM Distribution` schedules throttled safely under `100 Mbps` vs `1 Gbps` branch WANs via DSCP `CS1`/`AF11` QoS (`0` daytime outage).',
        'Segmented Wave Architecture & Blast-Radius Isolation: Design multi-night Ring 0 (IT Lab Canary `2` sites) -> Ring 1 Offices -> Ring 2 Tier-2 Plants -> Ring 3 Tier-1 Core/A-B Splits (never activating SVL or Core-A & Core-B simultaneously!), checking commercial freeze calendars & upstream hub collisions.',
        'Pre/Post Parity Checks & Automated Stop Conditions: Specify exact Command Runner / Python assertions before (`collectionStatus==Managed`, `show install summary == C`, `ROMMON`, `stack Ready`, `OSPF/BGP/LACP baseline`) and after (`neighbors == pre_count`, `Po1 == (P)`, `PoE/802.1X`), defining explicit wave halt thresholds (`>= 1` Core fail or `> 5%` closet fail triggers hard abort).',
        'Rollback Realism (`install abort`, `7–14d` inactive retain, OOB Scenarios A & B): Clearly define when automatic `auto-abort-timer` applies vs when `install rollback` works vs mandatory physical OOB serial console recovery (`Scenario A` OS up/uplink down vs `Scenario B` ROMMON `switch:` boot).'
      ],
      constraints: [
        'Flash Removal Discipline: Strictly FORBID immediate post-upgrade `install remove inactive` for 7–14 days soak so local `.pkg` fast rollback stays intact on flash.',
        'State Machine Integrity: Forbid activation of any switch stuck in `Missing Prerequisites`, `Pre-check Failed`, or `Distribution Failed`.',
        'OOB Prerequisite Gate: Prohibit remote SWIM activation on any Tier-1 plant/core lacking verified reachable Out-Of-Band LTE/serial console access.'
      ],
      deliverables: [
        '50-Site Wave & Regional Concurrency Plan (`Ring 0–3`, WAN duration budgets, staggered A/B distribution/SVL schedule).',
        'Pre-Check & Post-Check Parity Runbook + OOB Failure Decision Tree (`15`-State FSM integration matching `#/academy/catalyst-center` SWIM Tab + `labs/catc-swim-readiness-engine/`).',
        'Stakeholder Communication, Freeze Collision Gate & Post-Campaign Compliance Summary Report.'
      ],
      gradingRubric: [
        { criterion: 'Decoupled Distribution vs Activation & WAN Concurrency Math', weight: '25%', expectation: 'Separates daytime QoS-capped image distribution cleanly from tight night reboot windows with accurate 100M transfer calculations.' },
        { criterion: 'Stack/SVL Pre-Checks (`2.5x` Flash Per Member, Install, ROMMON)', weight: '25%', expectation: 'Audits every member filesystem (`flash-1..N`), rejects `BUNDLE` / uncommitted `U` states, and enforces OOB verification.' },
        { criterion: 'Staged Waves, Freeze Collisions & Hard Stop Thresholds', weight: '25%', expectation: 'Splits Core A/B nights, checks upstream hub & freeze dates (`catc-change-report-generator`), and enforces automatic halt triggers.' },
        { criterion: 'Realistic Rollback Boundaries & OOB Triage Accuracy', weight: '25%', expectation: 'Rejects "magic rollback" myths, retains inactive packages 7–14d, and covers Scenario A (uplink/OSPF) vs Scenario B (`switch:` ROMMON).' }
      ],
      referenceSolution: {
        hldSummary:
          'Split global lifecycle execution into two decoupled stages: (1) Daytime Pre-Checks (`labs/catc-swim-readiness-engine/` + `catc-stack-svl-validator/` validating `Managed`, `INSTALL` mode, committed `State C`, and `>=2.5x` free flash across every `flash-1..N:` member) followed by DSCP `CS1` capped daytime **Distribution** (`<= 2` switches/site over `100M` WAN). (2) Night **Activation Waves** across Ring 0–3 separating upstream cores and SVL pairs, gating every reload via automated Command Runner OSPF/BGP/LACP/PoE post-check diffs, retaining inactive `.pkg` rollback files for `14` days, and backing every closet with verified OOB console Scenario A/B playbooks.',
        addressingMatrix: [
          'Wave Sequencing: Ring 0 IT Canary (2 sites, 1 week soak) -> Ring 1 Branch Offices (14 sites) -> Ring 2 Standard Plants (22 sites) -> Ring 3 Critical Plants & Core A/B Split (12 sites)',
          'Pre-Staging Bandwidth Rule: 100M Site Circuit -> Max 40 Mbps bulk pool / <= 2 concurrent transfers (~6.5 min/switch, < 2h/closet); 1G HQ -> <= 6 concurrent transfers',
          'Hard SWIM Stop Conditions: ANY Core/SVL pair fail | >= 2 access closets in same plant failing OOB reconnect | Pre-check parity drops OSPF/BGP neighbors',
          'Post-Upgrade Soak Retention: Keep prior `.pkg` files (`DO NOT run install remove inactive` for 14 days!) -> Enables rapid local `install rollback to-committed`',
          'Associated Simulators & Labs: `#/academy/catalyst-center` SWIM FSM Tab + `labs/catc-swim-readiness-engine/` + `labs/catc-stack-svl-validator/`'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== 2,000-SWITCH 50-SITE SWIM CAMPAIGN ARCHITECTURE ===\n' +
          '  [T-7 Days: Pre-Checks] --> [T-3 Days: QoS Distribution] --> [T-0: Window A/B Activation] --> [T+14d: Cleanup]\n' +
          '   - flash-1..N >= 2.5x      - 0 switching impact             - Core A Night 1 / Core B N2     - Hold .pkg 14d!\n' +
          '   - State C + INSTALL       - SHA-512 verified on flash      - OSPF/BGP/LACP Parity Gate      - Reclaim flash\n\n' +
          '=== CAMPAIGN SIMULATOR & PYTHON GATE PROOFS ===\n' +
          '1. SWIM Readiness Gate (`test_swim_readiness_engine.py`): Cleanly blocks `flash-2:` <2.5x member & `BUNDLE` switch pre-window without disrupting traffic.\n' +
          '2. Invalid FSM Transition Guard (`catc-tools.test.cjs`): Simulator explicitly prevents jumping `Distribution Failed -> Completed`.\n' +
          '3. Post-Check OSPF Verification: Catches `Reconnection Pending` SFP FEC mismatch (`Scenario A`) and OSPF `EXSTART` (`Post-check Failed`) inside Canary soak cleanly.'
      }
    },

    // #23 (Project 4): Enterprise topology visualization platform using CDP, LLDP, stack & SVL relationships
    {
      id: 'arch-catc-topology-cdp-lldp-svl',
      title: 'Project 4: Enterprise Topology Visualization & Anomaly Detection Platform (CDP, LLDP, StackWise & SVL)',
      roleFocus: 'Principal Network Visibility & Diagnostics Architect · Catalyst Center Topology API, Graph Theory & L1/L2 Audits',
      businessDrivers:
        'Provide plant support teams and incident commanders with an accurate, offline-verifiable network topology visualization across 50 sites linking Catalyst `9200/9300` stacks, `C9500` SVL cores, AP uplinks, and inter-switch trunks—clearly revealing physical cables vs logical Port-Channels while automatically exposing stale LLDP ghosts, missing redundant legs, and degraded `100M`/half-duplex bottlenecks.',
      requirements: [
        'Dual-Layer Physical vs Logical Graph Model: Consume `/dna/intent/api/v1/topology/physical-topology` + `show cdp/lldp` + `show etherchannel` data to represent physical member-port links (`Gi1/1/1`, `Te2/1/1`) alongside logical `Port-Channel` aggregations (`Po1`) and unified StackWise/SVL logical parent nodes.',
        'CDP/LLDP Edge Normalization & Stale Filtering: Reconcile asymmetric protocol reports (`CDP` Cisco-only vs multi-vendor `LLDP` for Aruba/Palo Alto/IP Phones), assign age/confidence weights, and detect bidirectional mismatches where Side A reports Side B yet Side B lacks a matching adjacency.',
        'Automated Topology Anomaly Classifier: Programmatically surface 6 critical operational issues cleanly: (1) Single-Point-of-Failure non-redundant closet (`1` uplink), (2) One-Sided Stale LLDP Edge, (3) `100M` or `Half-Duplex` bottleneck on fiber/copper trunks, (4) Split/Asymmetric StackWise or SVL MEC leg (`Po1` pinned only to Member 1!), (5) Missing expected neighbor (AP/switch dark), and (6) Unauthorized daisy-chain loop/mini-switch.',
        'Deterministic Shortest-Path & Blast-Radius Explorer: Compute deterministic hop paths between Source Switch and Destination Core (`BFS`), highlighting single points of failure (`cut edges/bridges`) and simulating link failure redistribution impacts (integrated inside `#/academy/catalyst-center` Topology Tab + `labs/catc-topology-graph-builder/`).',
        'Performance & Zero UI Bloat Discipline: Enforce site/country scoped filtering + clean adjacency rendering so exploring a `4,000`-device campus never stalls browsers rendering thousands of unfiltered SVG links at once.'
      ],
      constraints: [
        'Do NOT Treat Graph Cache as Wire Proof: Require live `show lldp/cdp` / DOM verification before physically cutting cables identified as "unused" or stale.',
        'Vendor Neutral Edge Normalization: Support heterogeneous border adjacencies (`Catalyst Core <-> Aruba Switch / PAN-OS NGFW`) gracefully via standard LLDP identifiers.',
        'No Proprietary Cisco UI Cloning: Deliver original clean educational SVG/HTML visualization cleanly inside existing app styling.'
      ],
      deliverables: [
        'Physical/Logical Topology Data Contract & Edge Anomaly Taxonomy Spec.',
        'Python Graph Builder & Sanity Engine (`labs/catc-topology-graph-builder/`) outputting Graph JSON, Mermaid/Dot diagrams & Anomaly Audit Reports.',
        'Interactive Site Topology Explorer in `#/academy/catalyst-center` (`8` testable failure modes) + Incident Escalation Workflow.'
      ],
      gradingRubric: [
        { criterion: 'Physical vs Logical (Stack/SVL/Port-Channel) Representation', weight: '30%', expectation: 'Accurately separates logical Port-Channel / SVL node view from underlying physical member links without losing switch-slot granularity.' },
        { criterion: 'CDP/LLDP Anomaly Classification & Triage Accuracy', weight: '30%', expectation: 'Flags one-sided edges, `<1G`/half-duplex degradation, single-leg SPOF closets, asymmetric MEC stacks, and stale neighbors cleanly.' },
        { criterion: 'Scalable Filtering & Shortest-Path Blast-Radius Math', weight: '20%', expectation: 'Scopes queries cleanly per site (`50`-site filter) and implements deterministic BFS pathing + link-down impact recalculation.' },
        { criterion: 'Offline Reproducibility, Validation & Rollback Caution', weight: '20%', expectation: 'Backed by automated unit tests (`test_topology_graph_builder.py` + `catc-tools.test.cjs`) and guards against stale-cache cut errors.' }
      ],
      referenceSolution: {
        hldSummary:
          'Ingest Catalyst Center `/topology/physical-topology` + logical Port-Channel mappings per site (`<=80` nodes/view avoiding full-4,000-node browser DOM lockups!), fuse multi-vendor LLDP adjacencies across NGFW/Aruba borders, and pass edges through an Anomaly Classifier flagging one-sided stale neighbors, `100M/Half` speed drops, non-redundant single uplinks, and asymmetric StackWise Port-Channels (`Te1/1/1` only without `Te2/1/1`). Back with BFS shortest-path simulation in `catc-tools.js` and deterministic JSON/Graph generation in `labs/catc-topology-graph-builder/`.',
        addressingMatrix: [
          'Edge Schema: `{ src_device, src_port, dst_device, dst_port, logical_po, protocol: CDP|LLDP, speed_mbps, duplex, bidirectional: bool, last_seen_ts }`',
          'Anomaly Priority Levels: Critical (`SPOF Single Uplink`, `SVL/MEC Asymmetric`) | High (`100M/Half Trunk`, `One-Sided Stale LLDP`) | Info (`L3 Border Unmanaged`)',
          'Site Graph Scoping: Filter by `Country -> Site` before SVG/table layout (`~40 switches/site` vs dumping `4,000` raw nodes)',
          'Verified Implementation Assets: `catc-tools.js` Tab 4 (`8` simulated faults) + `labs/catc-topology-graph-builder/`',
          'Safe Verification Gate: Always run `show lldp neighbors detail` + `show int counters` live on box prior to physical cable decon.'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== DUAL-LAYER TOPOLOGY NORMALIZATION & ANOMALY ENGINE ===\n' +
          '  [CatC Physical Topology + LLDP/CDP + Po Summary] --> [Bidirectional Edge Matcher] --> [Anomaly Flags]\n' +
          '     - PL-S01-ACC01 Te1/1/1 <-> CORE-A (10G Full)        - Verified 2-Way (Po1)          - OK Redundant\n' +
          '     - PL-S01-ACC02 Gi1/0/24 -> OLD-SW99 (Stale)         - One-Sided Asymmetric!          - FLAG: Stale Edge\n' +
          '     - PL-S01-ACC03 Te1/1/1 <-> CORE-A (100M Half!)      - Verified 2-Way                 - FLAG: L1 Speed/Duplex\n\n' +
          '=== AUTOMATED TOPOLOGY TESTS (OFFLINE VERIFIED) ===\n' +
          '1. `catc-tools.test.cjs`: BFS topology shortest-path updates deterministically across all 8 failure modes (core link cut, SVL split, 100M degradation).\n' +
          '2. `test_topology_graph_builder.py`: Detects one-sided stale neighbor & asymmetric stack MEC leg accurately with 0 false passes.'
      }
    },

    // #24 (Project 5): Enterprise monitoring & assurance integration (CatC, ISE, Splunk, ServiceNow, SSOT)
    {
      id: 'arch-catc-monitoring-ise-itsm-ssot',
      title: 'Project 5: Enterprise Monitoring & Assurance Integration (Catalyst Center, ISE, Splunk, ServiceNow & SSOT)',
      roleFocus: 'Principal Network Reliability & Observability Architect · Event Pipelines, ChatOps, Security Audits & Dependencies',
      businessDrivers:
        'Connect Catalyst Center Assurance, Cisco ISE `pxGrid`/AAA telemetry, ServiceNow ITSM Change/Incident workflows, Splunk Enterprise SIEM, and NetBox SSOT cleanly across 50 distributed sites—delivering rapid P1 root-cause visibility, zero Alert-Storm notification fatigue, complete compliance audit traceability (`who changed what via which tool`), and resilient self-monitoring of PKI/DNS/NTP/backups.',
      requirements: [
        'Hybrid Event Push + Reconciliation Pull Loop: Combine Catalyst Center Event-Driven Webhooks (instant notification without polling loops) with a light 15–30 minute fallback REST `/issues` reconciliation sweep so transient webhook/proxy outages never drop P1 alerts permanently.',
        'Parent-Child Alert Deduplication & Noise Suppression: Build middleware correlation logic (`labs/catc-event-webhook-processor/`) that rolls 45 downstream child AP disconnects beneath a single unreachable PoE access switch into ONE clear enriched ServiceNow/Teams incident carrying NetBox site owner + priority.',
        'Assurance-ISE-NGFW-Application Correlation Model: Clearly trace multi-layer fault domains so NOC distinguishes `ISE 802.1X Reject` vs `DHCP Timeout` vs `MDT Telemetry ACL Drop` vs `Third-Party NGFW Drop` (preventing "Assurance is 10/10 Green" false NOC closures!).',
        'Dual-Plane Audit Trail & Secret Hygiene: Correlate Catalyst Center Platform API audit logs (`user`, `source_ip`, `taskId`) with IOS-XE TACACS+ accounting and ServiceNow `CHG` numbers inside Splunk (`index=network_audit`), redacting all X-Auth-Tokens and credentials prior to forwarding.',
        'Infrastructure Self-Monitoring & Resilience Dependencies: Continuously probe `60/30/15d` Certificate expirations (CatC, ISE `pxGrid`, webhooks), redundant DNS (`A+PTR`), `<1s` NTP skew, and off-box daily backup verification (`catc-integ-resilience-backup-certs-dns-ntp`).'
      ],
      constraints: [
        'No Unauthenticated Alert Flooding: Webhook middleware must authenticate inbound secrets/TLS cleanly and deduplicate burst storms (`<= 1` Teams message per parent event window).',
        'Never Disable Security Validation for Integration Ease: Require proper CA chain imports into Catalyst Center Trustpool & ISE instead of TLS bypass flags.',
        'Read-Only Safety Default for Ticket Auto-Remediation: Event pipelines auto-enrich tickets and run read-only diagnostics—never auto-reload switches or mutate access VLANs without CAB Change approval.'
      ],
      deliverables: [
        'End-to-End Observability Data Flow (`Switches -> CatC/ISE -> Webhook Middleware -> ServiceNow/Teams/Splunk`) & Parent-Child Suppression Rules.',
        'Audit Logging & RBAC Accountability Standard pairing ServiceNow `CHG` metadata, TACACS+ commands, and API actions.',
        'Tested Offline Webhook Event & Change Report Generators (`labs/catc-event-webhook-processor/`, `catc-change-report-generator/`, `catc-health-trend-analyzer/`).'
      ],
      gradingRubric: [
        { criterion: 'Webhook + Poll Hybrid Reliability & Parent-Child Deduplication', weight: '30%', expectation: 'Eliminates single-mode webhook drops via fallback polling and suppresses downstream AP floods cleanly beneath root switch/WAN outage.' },
        { criterion: 'Cross-Layer Diagnostics (`Assurance` + `ISE` + `NGFW` + `MDT`)', weight: '25%', expectation: 'Solves false-green Assurance blind spots cleanly and maps bidirectional MDT/ISE `pxGrid`/Path Trace boundaries accurately.' },
        { criterion: 'Security Audit Trail, RBAC & Secret Redaction', weight: '25%', expectation: 'Binds API service tokens, Splunk SIEM logs, and IOS-XE TACACS+ entries via `CHG` IDs without leaking credentials into logs/Teams.' },
        { criterion: 'Infrastructure Dependencies (PKI, DNS, NTP, Backup) & Testing', weight: '20%', expectation: 'Catches expired certs/DNS/NTP drift proactively via automated tests (`test_event_webhook_processor.py`, `test_health_trend_analyzer.py`).' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy a loosely coupled, high-trust observability bus: Catalyst Center Assurance & Cisco ISE `pxGrid` push signed JSON webhooks over strict TLS to an internal Python Event Middleware (`labs/catc-event-webhook-processor/`) backed by a 15-min REST `/issues` reconciliation fallback. The middleware correlates NetBox site ownership, collapses downstream AP alerts beneath parent switch/WAN outages (`90%+` noise reduction), opens enriched ServiceNow incidents, dispatches sanitized Teams cards, and streams redacted API+TACACS+ events (`linked to ServiceNow CHG`) into Splunk alongside weekly Cert/DNS/NTP/Backup synthetic checks.',
        addressingMatrix: [
          'Event Paths: Switch MDT/Syslog/Traps -> CatC VIP (`25103/514/162`) -> Webhook HTTPS (`TLS CA Trusted`) -> Correlation Middleware -> ITSM/Teams/Splunk',
          'Deduplication Window: Suppress child AP alerts within `120s` when parent access/core switch flags `Unreachable`; consolidate by `site_code + parent_id`',
          'Splunk Correlation Key: `src_user + svc_principal + taskId + switch_hostname + chg_ticket_id` (Synced UTC via `<50ms` Stratum 2 NTP)',
          'Verified Python Labs: `labs/catc-event-webhook-processor/`, `labs/catc-health-trend-analyzer/`, `labs/catc-change-report-generator/`',
          'Degraded-Mode Fallback: If middleware/ITSM drops, CatC internal email/syslog queues retain alert history and 15-min fallback poller auto-replays missed P1/P2 events.'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== INTEGRATED ASSURANCE, ISE, ITSM, SPLUNK & SSOT PIPELINE ===\n' +
          '  [CatC Assurance + ISE pxGrid] ===(Signed Webhooks + 15m Poll)===> [Python Correlation Middleware]\n' +
          '                                                                        |-- Deduplicate 40 APs -> 1 Parent Card (Teams)\n' +
          '                                                                        |-- Enrich w/ NetBox Owner -> ServiceNow INC\n' +
          '  [IOS-XE TACACS+ + CatC API Audit + Middleware Logs] ================> [Splunk SIEM Index] (Tokens Redacted!)\n\n' +
          '=== AUTOMATED TESTS & DEPENDENCY CHECKS ===\n' +
          '1. `test_event_webhook_processor.py`: Verified 40 AP flap + switch-down fixture collapses strictly into 1 P1 incident with redacted tokens.\n' +
          '2. `test_health_trend_analyzer.py`: Flagged gradual switch TCAM/CPU trend degradation well ahead of sudden failure.\n' +
          '3. Dependency Guard (`catc-sim-cert-expiration` / `ntp`): Synthetic checks catch expiring cert / NTP >1s / retired DNS before maintenance starts.'
      }
    }
  ];

  const newPanels = [
    // #58
    {
      id: 'cisco-catc-arch-ha-scale-panel',
      title: 'Principal · 50-Site Catalyst Center Sizing (48k Port Trap), 3-NIC/Maglev CIDR & 3-Node HA vs DR',
      brief:
        'An enterprise plans `2,000` Catalyst 9300/9500 switches (`~85,000` ports) + `2,000` APs (`4,000` devices) on one `DN3-HW-APL` (`5,000` device datasheet limit), overlaps Maglev `172.16.0.0/16` with factory OT VLANs, and assumes a 3-node HA cluster eliminates off-box backups. Deliver your 60-second Principal architecture teardown.',
      answer:
        'Catch all four traps immediately: (1) Device count (`4,000 < 5,000`) hides a hard scale cliff—`2,000` switches carry `~85,000` physical ports, shattering Standard `DN3-HW-APL` / `DN-SW-APL` `48,000`-port limits and requiring **`-L` (`8,000` devices / `192,000` ports)** or 3-node HA (plus `2,000–2,500 IOPS < 5ms` on ESXi and planning Gen3 EoS vs `DN4 3.x`); (2) Maglev Pod/Service CIDRs MUST NOT overlap any corporate/OT subnet, and 3-NIC separation isolates Enterprise VIP, Cluster `<10ms` L2 link, and OOB/Backup cleanly; (3) Cisco requires **1 or 3** nodes (never 2); and (4) **3-node HA protects appliance hardware failure—NEVER broken software upgrades or accidental deletions**, so daily off-box `Automation + Assurance` NFS/SCP backups remain mandatory.',
      topics: [
        'catc-arch-evolution-maglev-services',
        'catc-appliances-virtual-sizing-scale',
        'catc-three-nic-routing-vip-networking',
        'catc-ha-3node-quorum-split-brain-recovery'
      ]
    },
    // #59
    {
      id: 'cisco-catc-discovery-stack-reconcile-panel',
      title: 'Senior/Principal · Reachable vs Managed Collection, 2,000 Logical -> Physical Stack Reconciliation & SSOT',
      brief:
        'Why do switches show green `Reachable` in Catalyst Center yet report frozen old IOS-XE versions, why do finance asset reports mismatch `/network-device` row counts on Catalyst 9300/9500 stacks, and how do you safely handle RMA swaps without accidental CMDB deletions?',
      answer:
        'Distinguish liveness from synchronization: (1) `reachabilityStatus = Reachable` only checks ICMP/basic SNMP, whereas **`collectionStatus = Managed`** proves full CLI/SNMPv3/NETCONF sync—VTY `0..4` lockups (`exec-timeout`), TACACS blocking, or denied `TCP/830` leave switches stuck in `Partial Collection Failure` with frozen stale versions (always gate automation on `collectionStatus == "Managed"` and discover via stable `Loopback0`); (2) Each Catalyst 9300 StackWise ring or C9500 SVL pair shares ONE logical control-plane record in `/network-device` with comma-delimited `serialNumber` & `platformId` strings—expand them positionally via `/physical-component` into one chassis per physical row while verifying `Provisioned` vs `Ready` states; and (3) On RMA swaps, quarantine conflicts and never blindly `DELETE` NetBox `planned` objects.',
      topics: [
        'catc-hierarchy-50site-10country-blueprint',
        'catc-discovery-lifecycle-managed-states',
        'catc-reachability-vs-partial-collection-triage',
        'catc-logical-vs-physical-chassis-stack-svl'
      ]
    },
    // #60
    {
      id: 'cisco-catc-api-pagination-async-panel',
      title: 'Senior/Principal · Detecting REST API Truncation (`offset=1` / `/count`), 401/429 Resilience & Async `isError`',
      brief:
        'A Python script ran flawlessly against a 20-switch DevNet Sandbox, yet on our 4,000-device fleet it dropped 3,500 switches, crashed at minute 60, missed Command Runner failures under HTTP 200, and triggered Kong `429` throttling. Fix every defect cleanly.',
      answer:
        'Fix all five production bugs: (1) Catalyst Center caps pages at **`limit <= 500`** and uses **1-based indexing (`offset=1, 501, 1001...`)** — ALWAYS read `GET /network-device/count` first, page 1-based while deduplicating by UUID, and fail-closed if extracted total `!= /count`; (2) `X-Auth-Token` expires strictly after **`3600s`** — track monotonic age cleanly to refresh proactively at `<= 50 min` alongside strict Corp CA TLS verification (never `verify=False`!) and a max `1x` `401` retry; (3) Async `POST` endpoints return **`HTTP 202 + taskId`** and subsequent task polling returns **`HTTP 200` EVEN WHEN `isError: true`**, so verify `endTime` + `!isError` + file download; and (4) Cap concurrency (`<= 4` workers) honoring `Retry-After` + jittered backoff exclusively on `429/5xx`.',
      topics: [
        'catc-api-auth-token-tls-rbac',
        'catc-api-pagination-offset-count-truncation',
        'catc-api-async-tasks-polling-command-runner',
        'catc-api-rate-limits-backoff-timeouts-retries'
      ]
    },
    // #61
    {
      id: 'cisco-catc-swim-global-recovery-panel',
      title: 'Principal · 2,000-Switch SWIM Campaign Design, Stack `flash-N:` Math & OOB Scenario A/B Recovery',
      brief:
        'Design a global IOS-XE SWIM campaign over 100 Mbps plant WANs, catch why Switch #2 failed despite `flash: 4GB free`, explain why you forbid `install remove inactive` right after night cutover, and triage a `Reconnection Pending` switch post-reload.',
      answer:
        'Architect safe fleet upgrades around physical constraints: (1) Pre-stage images **days ahead** via QoS-capped daytime **SWIM Distribution** (`DSCP CS1/AF11`, `<=2` concurrent transfers on `100M` WAN = `0` traffic impact!), separate from tight night **Activation** waves splitting Core A/B & SVL pairs across staggered nights with Canary soak and freeze collision gates; (2) Pre-checks MUST inspect `>= 2.5x` free flash across **EVERY stack member (`flash-1:` through `flash-N:` via `dir all-filesystems`)**, `INSTALL` mode (`not BUNDLE`), committed `State C`, and ROMMON; (3) Retain inactive `.pkg` files for **7–14 days** so `install rollback` works locally if silent regressions surface; and (4) When `Reconnection Pending` fires, connect over **OOB serial** FIRST to separate **Scenario A** (OS booted, SFP FEC / `Po1` / OSPF broke) from **Scenario B** (ROMMON `switch:` -> boot prior flash `.conf`/image) before touching anything else.',
      topics: [
        'catc-swim-preflight-flash-stack-rommon',
        'catc-swim-distribution-vs-activation-wan-math',
        'catc-swim-2000switch-campaign-wave-architecture',
        'catc-swim-failure-taxonomy-state-machine'
      ]
    },
    // #62
    {
      id: 'cisco-catc-assurance-pnp-templates-panel',
      title: 'Senior/Principal · False-Green Assurance vs App Outages, Missing MDT, Option 43 PnP & Template Rollbacks',
      brief:
        'Why can Catalyst Center Assurance display `10/10` healthy switches during a total ERP outage, why do newly onboarded plants show `Managed` with blank charts, why did PnP hang, and how do you protect uplink trunks in Jinja2 templates?',
      answer:
        'Diagnose each control/visibility boundary cleanly: (1) Assurance scores measure **managed switch/AP/Wi-Fi health**, NOT external NGFW drops, DNS stalls, or backend servers—use **Path Trace** (noticing where managed hops terminate at firewalls) + ISE/DHCP Client 360 timelines; (2) When a switch shows `Managed` yet blank Assurance telemetry, outbound SSH/SNMP passed while reverse **switch-initiated telemetry** (`gRPC MDT 25103`, Syslog `514`, SNMP traps `162`, NetFlow) was blocked by WAN firewalls or CA trust; (3) PnP requires canonical DHCP `Option 43` (`5A1N;B2;K4;I<VIP>;J443`), matched Enterprise CA/SUDI trust, and **minimal Day-0 configs** (`Mgmt + SSH + Route` only, leaving heavy configs for Day-N); and (4) Protect trunks in Jinja2 templates via explicit uplink/Port-Channel interface filters, mandatory **Template Preview** diffs, and switch `archive` / `configure replace` `<10 min` rollback!',
      topics: [
        'catc-assurance-scores-green-during-outage',
        'catc-telemetry-pipelines-missing-data-triage',
        'catc-pnp-architecture-option43-sudi-platforms',
        'catc-composite-templates-preview-drift-rollback'
      ]
    },
    // #63
    {
      id: 'cisco-catc-multivendor-portfolio-roi-panel',
      title: 'Architect/Lead · SSOT Conflict Defense, Catalyst Center vs Aruba Central & Honest Automation ROI/Portfolio Pitch',
      brief:
        'Compare Cisco Catalyst Center and HPE Aruba Central objectively to an IT Director without vendor bias, resolve NetBox conflicts on `planned` brownfield/greenfield racks cleanly, and frame automation ROI + NDA-safe portfolio projects truthfully in an interview.',
      answer:
        'Present balanced, Principal-level business and technical clarity: (1) **CatC vs Aruba Central**: Choose on-premises Catalyst Center (`DN3-L/DN4/VA`) when Catalyst `9k`/`9800`/ISE/`SD-Access` deep coupling or strict industrial **air-gap / data-residency** governs architecture; choose Aruba Central when branch/cloud SaaS velocity and AIOps simplicity without local UCS appliance overhead fits better—unifying both smoothly via normalized Python APIs into canonical NetBox SSOT; (2) **Non-Destructive SSOT**: Never auto-delete NetBox `planned` greenfield hardware or unreachable sites on transient API loss; enforce `/count` completeness, `--dry-run`, and RMA quarantine workflows; and (3) **Honest ROI & Portfolio Pitch**: Frame value around preventing night-window outages, saving `[X_HOURS]` of repetitive audit copy-paste via deterministic pre-checks, and backing CV statements ONLY with genuine metrics plus clean, 100% synthetic, offline-tested GitHub repos (`labs/catc-*`).',
      topics: [
        'catc-ssot-data-owner-conflict-resolution',
        'catc-integ-aruba-central-multivendor-normalization',
        'catc-interview-assurance-ssot-roi-defense',
        'catc-portfolio-cv-bullets-presentation-defense'
      ]
    }
  ];

  archList.push(...newAssignments);
  panels.push(...newPanels);
})();
