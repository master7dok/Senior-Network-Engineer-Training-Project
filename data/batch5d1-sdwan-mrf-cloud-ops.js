/**
 * Batch 5D.1 Cisco Catalyst SD-WAN Expert Masterclass (25 Topics):
 * - Subcategory 1: sdwan-mrf-cloud-ha (12 topics)
 * - Subcategory 2: sdwan-ops-auto-career (13 topics)
 *
 * Governance notes:
 * - All CLI outputs, packet traces, API JSON, and fixtures are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 synthetic documentation ranges only.
 * - Zero employer data, zero secrets, zero credentials.
 * - Complements existing SD-WAN foundation topics with Senior/Principal MRF, Multicloud, HA, Ops, IaC & Career depth.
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

  const addTopic = (vendor, catDef, subDef, topic, hours = 2.5) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (Array.isArray(topic.references)) {
      topic.references = topic.references.map((r) => {
        if (typeof r === 'string') {
          const label = r.split('/').filter(Boolean).pop() || r;
          const title = label.replace(/\.html$/i, '').replace(/[-_]/g, ' ');
          return { title, label: title, url: r, status: 'Pending review' };
        }
        return r;
      });
    }
    if (!sub.topics.some((t) => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') vendor.estimatedHours += hours;
    }
  };

  const CAT = {
    id: 'sdwan-expert-masterclass',
    name: 'Cisco Catalyst SD-WAN Expert Masterclass',
    icon: '🌐',
    summary: 'Senior and Principal-level Cisco Catalyst SD-WAN design: Multi-Region Fabric (MRF), Cloud OnRamp (SaaS/AWS/Azure/GCP/Colo), control-plane HA/DR, Day-2 QFP/FIA troubleshooting, upgrade campaigns, REST/Python/IaC automation, migration waves, WAN TCO, and architecture defense.'
  };

  const SUB_MRF = {
    id: 'sdwan-mrf-cloud-ha',
    name: 'Multi-Region Fabric, Multicloud OnRamp & High Availability',
    summary: 'MRF hierarchical regional isolation, flat-to-MRF migration, Cloud OnRamp for SaaS/AWS/Azure/GCP, Equinix/Megaport interconnects, 3-node Manager quorum, geo-redundant controller DR, dual-edge branch HA, graceful maintenance, and backup/restore drills.'
  };

  const SUB_OPS = {
    id: 'sdwan-ops-auto-career',
    name: 'Day-2 Operations, Automation, Migration, TCO & Principal Leadership',
    summary: 'CLI triage matrices, QFP/packet-trace/FIA drop diagnostics, Analytics & streaming telemetry, 50-site upgrade campaigns, controller-to-edge upgrade order, RMA workflows, REST API/Python/Terraform/Ansible automation, brownfield migration, WAN TCO math, and Principal design defense.'
  };

  const REFS = {
    sdwanMrf: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/multi-region-fabric/multi-region-fabric-book-xe.html',
    sdwanCloudOnRamp: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/cloudonramp/ios-xe-17/cloud-onramp-book-xe.html',
    sdwanSystems: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/system-interface/vedge-20-x/systems-interfaces-book-xe-sdwan.html',
    sdwanCluster: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/sdwan-xe-gs-book/manage-cluster.html',
    sdwanBackup: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/sdwan-xe-gs-book/config-backup-restore.html',
    sdwanCmdRef: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/sdwan-cr-book.html',
    sdwanApi: 'https://developer.cisco.com/docs/sdwan/',
    sdwanUpgrade: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/sdwan-xe-gs-book/upgrade-routers.html',
    sdwanCvd: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html',
    sdwanCompat: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/release/compat-matrix/compatibility-and-server-recommendations.html',
    terraformSdwan: 'https://registry.terraform.io/providers/CiscoDevNet/sdwan/latest/docs',
    ansibleSdwan: 'https://docs.ansible.com/ansible/latest/collections/cisco/catalystwan/index.html',
    awsTgw: 'https://docs.aws.amazon.com/vpc/latest/tgw/tgw-connect.html',
    azureVwan: 'https://learn.microsoft.com/en-us/azure/virtual-wan/virtual-wan-about',
    gcpNcc: 'https://cloud.google.com/network-connectivity/docs/network-connectivity-center/concepts/overview',
    rfc1918: 'https://www.rfc-editor.org/rfc/rfc1918',
    rfc5737: 'https://www.rfc-editor.org/rfc/rfc5737',
    rfc5798: 'https://www.rfc-editor.org/rfc/rfc5798',
    rfc5880: 'https://www.rfc-editor.org/rfc/rfc5880',
    rfc4271: 'https://www.rfc-editor.org/rfc/rfc4271'
  };

  // =========================================================================
  // SUBCATEGORY 1: sdwan-mrf-cloud-ha (12 topics)
  // =========================================================================

  // 1. sdwan5d1-mrf-architecture-regions
  addTopic(cisco, CAT, SUB_MRF, {
    id: 'sdwan5d1-mrf-architecture-regions',
    title: 'Multi-Region Fabric (MRF): Access, Core, Border Routers & Regional Isolation',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect a global hierarchical Catalyst SD-WAN fabric using Multi-Region Fabric (MRF) to bound BFD mesh scale, isolate regional failures, and steer inter-region traffic over predictable middle-mile core backbones.',
    tags: ['MRF', 'Multi-Region Fabric', 'Border Router', 'OMP', 'BFD', 'Scale'],
    overview: 'Flat full-mesh SD-WAN fabrics hit operational limits when thousands of branches build cross-ocean IPsec/BFD tunnels over noisy public internet. **Multi-Region Fabric (MRF)** partitions the overlay into three explicit tiers: **Access Regions** (branches connecting only to local Border routers or intra-region hubs), a **Core Region** (high-speed middle-mile backbone between regions), and **Border Routers** that stitch Access to Core via dual OMP peering and controlled route summarization.',
    keyConcepts: [
      { term: 'Region ID & Role Separation', detail: 'Every Catalyst SD-WAN Edge router is assigned a `region-id` (1-63) and a role: `access` (spoke/branch), `core` (backbone transit), or `border` (gateway linking one Access Region to the Core Region). Access routers never form IPsec/BFD tunnels directly to routers in remote Access Regions.' },
      { term: 'Border Router Dual Participation', detail: 'Border routers maintain two distinct overlay identities on WAN interfaces: Access-facing TLOCs (terminating local regional branches) and Core-facing TLOCs (peering across regions over dedicated middle-mile or provider cloud backbones like Equinix/Megaport/AWS Cloud WAN).' },
      { term: 'OMP Prefix Aggregation & Failure Isolation', detail: 'By summarizing regional prefixes (e.g., `10.10.0.0/16` for EMEA, `10.20.0.0/16` for AMER) at Border routers, intra-region route flaps and BFD brownouts remain trapped inside the originating Access Region without churning remote region FIBs or controller CPU.' }
    ],
    architectureDetails: [
      { term: 'Traffic Path Determinism', title: 'Traffic Path Determinism', detail: 'Intra-region branch-to-branch traffic stays inside the local Access Region (direct full-mesh or regional hub-and-spoke). Inter-region traffic flows `Source Branch -> Local Border -> Core Region -> Remote Border -> Destination Branch`, eliminating hairpinning and unpredictable internet BGP transit.' },
      { term: 'Color & Transport Segregation', title: 'Color & Transport Segregation', detail: 'Assign dedicated TLOC colors for Core transports (e.g., `mpls` or `private1` with `restrict` enabled) so Access branches never attempt opportunistic tunnel formation with Core-only interfaces.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'MRF requires Catalyst SD-WAN Controller/Manager 20.9+ and IOS-XE 17.9+ on all Border/Core/Access edges participating in region-aware OMP. **Risk:** Deploying a single Border router per region creates a hard regional isolation bottleneck; always deploy redundant Border pairs with ECMP and matching summary advertisements.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Maintain a pre-MRF site-list template backup. If inter-region reachability degrades after enabling `region-id` filtering on Controllers, remove the `region-id` attribute from the pilot Access routers and re-enable flat OMP route advertisement scoped to the pilot `site-list`.' }
    ],
    cliConfigs: [
      {
        title: 'MRF Border Router Region & Interface Configuration (Simulated evidence)',
        label: 'MRF Border Router Region & Interface Configuration (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8500 Border) — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
config-transaction
 system
  system-ip 10.10.0.1
  site-id 100
  role border-router
  region-id 1
  secondary-region-id 0
 !
 vpn 0
  interface GigabitEthernet0/0/1
   description Access-Region-1 WAN (EMEA Branches)
   ip address 192.0.2.10 255.255.255.252
   tunnel-interface
    encapsulation ipsec
    color biz-internet
    region-id 1
   !
  interface GigabitEthernet0/0/2
   description Core-Region-0 Backbone (Middle-Mile)
   ip address 198.51.100.10 255.255.255.252
   tunnel-interface
    encapsulation ipsec
    color private1 restrict
    region-id 0
   !
 commit`
      },
      {
        title: 'Verify MRF Region Membership & Inter-Region OMP Routes (Simulated evidence)',
        label: 'Verify MRF Region Membership & Inter-Region OMP Routes (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show sdwan omp peers | include REGION|PEER|STATE
! Expected: Controller peer UP with region-id 1 (access) and region-id 0 (core)
show sdwan control local-properties | include region|role
! Expected: role border-router, region-id 1
show sdwan bfd sessions | include private1|biz-internet
! Expected: Access tunnels to Region 1 peers; Core tunnels only to Region 0/remote Borders`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan control local-properties` reports `role border-router` and `region-id 1`. `show sdwan bfd sessions` confirms strict separation: Access branches build tunnels only to local Region 1 peers and Region 1 Borders, while Core `private1` tunnels connect solely to remote Borders and Core routers.',
    troubleshooting: [
      {
        symptom: 'Access branch in Region 1 cannot reach prefixes in Region 2 despite both Borders reporting OMP UP',
        causes: ['Missing Core Region (region-id 0) policy or Border router failed to advertise aggregate/specific prefixes from Access to Core.', 'Transport `color` mismatch or `restrict` flag preventing Border-to-Border Core tunnel formation.'],
        resolution: ['Run `show sdwan omp routes advertised vpn 10` on Region 1 Border to verify Region 1 prefixes are injected into Core.', 'Inspect `show sdwan control connections` and verify Core TLOCs share a reachable color and compatible NAT/encap settings.']
      },
      {
        symptom: 'High CPU and tunnel churn on Border routers during peak business hours',
        causes: ['Un-summarized `/24` or `/32` branch prefixes leaking across the Core region instead of regional supernets.', 'Single Border pair absorbing all intra-region hub traffic in addition to inter-region transit.'],
        resolution: ['Enforce OMP prefix summarization (`10.10.0.0/16`) on Border control policy toward the Core.', 'Separate regional hub-and-spoke termination from inter-region Border routers when scaling past 500 sites per region.']
      }
    ],
    interviewQA: [
      { q: 'Why does a flat full-mesh SD-WAN topology stop scaling reliably in global enterprises?', a: 'B1-B2: Every router has to maintain IPsec tunnels and BFD probes to hundreds or thousands of other routers across the globe, overloading CPU and memory. Senior Detail: Tunnel count scales quadratically (`N*(N-1)/2`). Beyond ~300-500 sites with dual transports, BFD keepalive overhead, control-plane route churn, and unpredictable public-internet trans-oceanic routing make flat mesh brittle. MRF bounds each Access Region to local peers and forces inter-region traffic across deterministic Core Border pairs.', difficulty: 'Senior' },
      { q: 'What is the operational difference between a regional Hub and an MRF Border Router?', a: 'B1-B2: A Hub handles traffic inside a region, while a Border connects an Access Region to the Core backbone for inter-region traffic. Senior Detail: Traditional regional hubs rely on complex TLOC/control-policy manipulations to avoid full mesh and often leak prefixes globally. An MRF Border natively participates in both Access (`region-id 1-63`) and Core (`region-id 0`), natively isolating BFD domains, summarizing OMP prefixes, and enforcing middle-mile transit policies.', difficulty: 'Principal' },
      { q: 'How do you handle a Border router failure without blackholing inter-region traffic?', a: 'B1-B2: Always deploy at least two Border routers per region in separate PoPs or availability zones. Senior Detail: Dual Borders advertise the same regional summary prefixes with ECMP (or primary/secondary OMP preference) into both Access and Core. With BFD timers tuned to sub-second or 1-3 seconds on the Core backbone and local transport, failure of one Border triggers rapid reconvergence to the surviving peer without dropping Access-to-Access intra-region flows.', difficulty: 'Senior' },
      { q: 'What happens if an Access router is mistakenly configured with `region-id 0`?', a: 'B1-B2: It gets treated as part of the Core backbone instead of a branch. Senior Detail: Assigning a branch to `region-id 0` breaks regional isolation, prevents normal Access-to-Border policy matching, and risks exposing the branch to Core BGP/OMP route tables or failing to form tunnels if `restrict` colors are enforced. Strict Catalyst Manager device-template variables and pre-commit API validation must lock `region-id` by site role.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Design a 3-Region MRF Topology & Summary Plan',
      objectives: ['Map AMER, EMEA, and APAC sites into distinct MRF Access Regions.', 'Define Core Region (`region-id 0`) TLOC colors and dual Border sizing.', 'Calculate BFD tunnel count reduction comparing flat mesh vs MRF for 600 branches.'],
      steps: ['Draw Access Regions 1 (AMER), 2 (EMEA), and 3 (APAC) with 200 branches each and 2 Border routers per region.', 'Assign RFC 1918 summary blocks (`10.10.0.0/16`, `10.20.0.0/16`, `10.30.0.0/16`) and verify zero overlap.', 'Compute full-mesh tunnel count `(600*599/2)` vs MRF hub-to-border tunnel count per branch and document failover convergence goals.']
    },
    references: [REFS.sdwanMrf, REFS.sdwanCvd, REFS.rfc1918]
  });

  // 2. sdwan5d1-mrf-migration-flat
  addTopic(cisco, CAT, SUB_MRF, {
    id: 'sdwan5d1-mrf-migration-flat',
    title: 'Migrating Flat Full-Mesh SD-WAN to Multi-Region Fabric Safely',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Plan a zero-outage brownfield transition from a flat full-mesh Catalyst SD-WAN fabric to Multi-Region Fabric (MRF) using parallel Border onboarding, secondary region IDs, and phased wave validation.',
    tags: ['MRF', 'Migration', 'Brownfield', 'Secondary Region', 'OMP', 'Zero-Downtime'],
    overview: 'Converting an active global flat-mesh SD-WAN into MRF in a single flag day causes immediate tunnel drops and inter-region blackholes. Safe migration follows a **non-disruptive staging pattern**: first deploy Border routers in dual-mode, enable **MRF compatibility / secondary regions** on the Controllers, migrate sites one region/wave at a time while preserving reachability to un-migrated flat sites, and retire legacy full-mesh policies only after 100% wave verification.',
    keyConcepts: [
      { term: 'Region-None Interoperability', detail: 'During migration, un-migrated routers belong to `default/no-region` (flat fabric). Controllers continue allowing Border routers to bridge OMP/data traffic between `region-id 1..N` and un-migrated flat sites until the final wave completes.' },
      { term: 'Border-First Deployment', detail: 'Always onboard and burn-in Core/Border pairs with active middle-mile links and synthetic traffic probes *before* assigning any branch router a `region-id`.' },
      { term: 'Phased Control Policy Swap', detail: 'Replace global flat hub-and-spoke control policies with region-scoped policies (`region-list`) in parallel. Validate `omp routes received` on a 3-site canary wave before touching regional headquarters.' }
    ],
    architectureDetails: [
      { term: 'Wave Sequencing Matrix', title: 'Wave Sequencing Matrix', detail: 'Recommended order: Wave 0 (Controllers/Manager upgrade + Border/Core bring-up) -> Wave 1 (Small pilot Access sites in Region 1) -> Wave 2 (Remaining Region 1 sites) -> Wave 3 (Region 2 & 3) -> Wave 4 (Decommission flat-mesh control policies).' },
      { term: 'Asymmetric Routing Guardrails', title: 'Asymmetric Routing Guardrails', detail: 'When migrated Region 1 sites talk to un-migrated Region 2 sites, traffic may traverse the Region 1 Border outbound while returning via a legacy flat tunnel if route preference is inconsistent. Align OMP preference so both directions prefer the Border path.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'All Controllers (vSmart), Validators (vBond), and Manager (vManage) must be upgraded to the target MRF-capable release before edge migration. **Risk:** Applying `enable-region` globally without pre-staged Border TLOC reachability drops cross-region site-to-site VPNs immediately.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If a wave fails smoke tests (VoIP jitter, ERP latency, SaaS reachability), revert only that wave’s `site-list` device template to remove `region-id`. Un-migrated sites and previous waves remain completely unaffected.' }
    ],
    cliConfigs: [
      {
        title: 'Pre-Migration Flat vs MRF Readiness Audit (Simulated evidence)',
        label: 'Pre-Migration Flat vs MRF Readiness Audit (Simulated evidence)',
        platform: 'Cisco SD-WAN Controller (vSmart) / Edge CLI — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
! On Controller: verify software release & control policy baseline
show software | include VERSION
show running-config policy control-policy
! Check current tunnel scale on a representative branch edge
show sdwan bfd summary
! Expected baseline before MRF: 180+ full-mesh BFD sessions per branch
! Target post-MRF: <= 8 BFD sessions per branch (local Borders + regional hub)`
      },
      {
        title: 'Canary Wave Region Assignment & Post-Cutover Validation (Simulated evidence)',
        label: 'Canary Wave Region Assignment & Post-Cutover Validation (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
config-transaction
 system
  site-id 1015
  region-id 1
 !
 commit
! Validate migration canary reachability to flat-mesh un-migrated site (10.20.99.1)
ping vpn 10 10.20.99.1 source 10.10.15.1 repeat 5
show sdwan app-route stats | include 10.20.99.1
! Verify branch BFD session count dropped to Border/Hub peers only
show sdwan bfd summary`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): After assigning `region-id 1` to canary site 1015, `show sdwan bfd summary` drops from 180+ mesh sessions to fewer than 10 (local Region 1 Borders/hubs). Pings from `10.10.15.1` to un-migrated flat site `10.20.99.1` succeed via the Region 1 Border router.',
    troubleshooting: [
      {
        symptom: 'Canary site loses connectivity to data center hosted in an un-migrated region',
        causes: ['Control policy dropped routes from `region-id none` (default flat sites) when the new `region-list` policy was attached.', 'Data center hub firewall sees traffic arriving from a Border router IP or unexpected NAT/color path.'],
        resolution: ['Temporarily allow `region-id 0` / default-region routes toward Border routers in the transition control policy.', 'Verify Data Center firewall logs and OMP next-hop TLOCs using `show sdwan omp routes vpn 10 10.99.0.0/16 detail`.']
      },
      {
        symptom: 'Voice quality degrades due to hairpinning through distant legacy hub during transition',
        causes: ['Mixed route preferences where Region 1 Border advertises summary with lower preference than legacy flat hub specific `/24`.'],
        resolution: ['Apply explicit OMP preference higher on Region 1 Border for inter-region traffic during coexistence.', 'Use `traceroute vpn 10` from both endpoints to confirm symmetric Border-to-Core traversal.']
      }
    ],
    interviewQA: [
      { q: 'Why should you never convert all global branches to MRF in a single maintenance window?', a: 'B1-B2: Changing the topology globally at once makes rollback slow and risks a worldwide outage if a policy mistake occurs. Senior Detail: Moving to MRF fundamentally alters OMP next-hop resolution and BFD adjacency graphs. Phased migration—Controllers first, Border burn-in, then 3-site canary waves—limits blast radius, validates asymmetric-routing coexistence with flat sites, and lets you measure BFD/CPU reduction empirically before touching flagship sites.', difficulty: 'Senior' },
      { q: 'How does the fabric handle traffic between a migrated MRF branch and an un-migrated flat branch?', a: 'B1-B2: The Border router bridges between the new region and the old flat network until every site is migrated. Senior Detail: Un-migrated sites remain in the default/no-region domain. Transition control policies on vSmart allow the Border router to exchange OMP routes between the Access Region and the legacy flat mesh, ensuring seamless continuity across migration waves.', difficulty: 'Principal' },
      { q: 'What is the single most common cause of asymmetric routing during flat-to-MRF migration?', a: 'B1-B2: One side uses the new Border path while the other side still uses an old direct tunnel. Senior Detail: More-specific `/24` routes advertised by legacy flat sites override broader `/16` regional summaries advertised by Border routers via longest-prefix match. To prevent hairpinning and stateful firewall drops, either advertise matching prefix specificity during coexistence or adjust OMP control policy scoping per `site-list`.', difficulty: 'Senior' },
      { q: 'Which telemetry metrics prove a flat-to-MRF migration succeeded before you retire legacy policies?', a: 'B1-B2: Lower branch CPU/memory, far fewer BFD sessions, stable latency, and zero dropped business traffic. Senior Detail: Capture pre/post baselines of `show sdwan bfd summary` session count, Controller OMP RIB size/CPU, Border interface utilization, AAR packet loss/jitter across inter-region SLAs, and application-experience scores (M365/ERP) over a full 7-day business cycle before deleting flat-mesh policies.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Build a 4-Wave Flat-to-MRF Cutover Runbook',
      objectives: ['Define entry/exit gates for Waves 0 through 4.', 'Create a canary validation checklist including BFD, OMP, and voice SLA checks.', 'Write a 15-minute rollback procedure scoped to a single wave.'],
      steps: ['Document Wave 0 Controller/Border prerequisites including version parity and control-policy backups.', 'List 5 exact `show sdwan` verification commands to pass before promoting from Wave 1 (canary) to Wave 2.', 'Specify the exact `site-list` template reversion steps if inter-region packet loss exceeds 0.5%.']
    },
    references: [REFS.sdwanMrf, REFS.sdwanUpgrade, REFS.sdwanCvd]
  });

  // 3. sdwan5d1-cloud-onramp-saas
  addTopic(cisco, CAT, SUB_MRF, {
    id: 'sdwan5d1-cloud-onramp-saas',
    title: 'Cloud OnRamp for SaaS: M365/Google/Salesforce Probing, Telemetry & DIA/Hub Choice',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Optimize SaaS application performance (Microsoft 365, Google Workspace, Salesforce) across global branches using Cloud OnRamp probing, vQoE scoring, and deterministic DIA vs Regional Hub vs SSE breakout selection.',
    tags: ['Cloud OnRamp', 'SaaS', 'DIA', 'vQoE', 'Microsoft 365', 'Telemetry'],
    overview: 'Backhauling cloud-first SaaS traffic (Microsoft 365, Zoom, Salesforce) over MPLS to a central data center adds latency, bloats DC firewalls, and ruins user experience. **Cloud OnRamp for SaaS** continuously measures HTTP/HTTPS RTT and packet loss from branches and designated Cloud Gateways directly to SaaS endpoints, computing a **vQoE score** (0-10) so the SD-WAN edge automatically steers traffic over the best Direct Internet Access (DIA) circuit or falls back to a Regional Hub.',
    keyConcepts: [
      { term: 'vQoE Score & Probe Mechanics', detail: 'Edges send lightweight synthetic HTTPS probes (`GET`/`HEAD`) every few seconds across each eligible DIA transport (and optionally via a regional Gateway/SIG). Manager computes a composite vQoE score from RTT and packet loss to select the winning exit path.' },
      { term: 'Microsoft 365 Dynamic Telemetry', detail: 'Beyond synthetic probing, Manager integrates with the **Microsoft 365 REST Web Service** to ingest real-time endpoint URLs/IPs and informed network routing (INR) feedback, classifying traffic into Optimize, Allow, and Default categories.' },
      { term: 'DIA vs Regional Hub Fallback', detail: 'Branches with healthy dual broadband use local DIA for minimum latency. Single-circuit or poor-ISP sites (e.g., rural LTE) configure a **Gateway site** (regional hub with Tier-1 ISP peering) as automatic fallback when local vQoE drops below threshold.' }
    ],
    architectureDetails: [
      { term: 'NAT & Stateful Firewall Requirements', title: 'NAT & Stateful Firewall Requirements', detail: 'DIA exit requires interface NAT (`ip nat outside`) on WAN transport interfaces and zone-based firewall (or SSE tunnel) inspection. Ensure outbound probe traffic from VPN 0 / service VPN is permitted without captive-portal or aggressive SSL decryption interference.' },
      { term: 'DNS Geo-Location Alignment', title: 'DNS Geo-Location Alignment', detail: 'If a branch uses a centralized DC DNS server, SaaS CDNs may return IP addresses near the DC instead of the branch, negating DIA latency gains. Enable local split-DNS or EDNS Client Subnet for SaaS Optimize domains.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Deep Packet Inspection (DPI / NBAR2) must be enabled and up to date on SD-WAN edges to classify SaaS flows accurately. **Risk:** Sending synthetic SaaS probes through an aggressive SSL-decrypting proxy skews vQoE scores and triggers constant path flapping.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If SaaS breakout causes unexpected app authentication issues (e.g., Conditional Access IP allowlist mismatch for M365), disable the SaaS Application Group in Manager Cloud OnRamp policy to immediately revert flows to centralized hub/MPLS backhaul.' }
    ],
    cliConfigs: [
      {
        title: 'Cloud OnRamp SaaS Exit & vQoE Inspection (Simulated evidence)',
        label: 'Cloud OnRamp SaaS Exit & vQoE Inspection (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show sdwan cloudexpress applications
! App: office365  Best Path: local (GigabitEthernet0/0/1)  vQoE: 9.2  Loss: 0%  RTT: 18ms
! App: salesforce Best Path: gateway (10.10.0.100)       vQoE: 8.6  Loss: 0%  RTT: 34ms

show sdwan cloudexpress exits
! Exit: GigabitEthernet0/0/1  Color: biz-internet  Status: UP  NAT: Enabled
! Exit: GigabitEthernet0/0/2  Color: public-internet Status: UP  NAT: Enabled`
      },
      {
        title: 'Verify NAT & DPI Classification for SaaS Breakout (Simulated evidence)',
        label: 'Verify NAT & DPI Classification for SaaS Breakout (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show sdwan app-fwd dpi flows | include office365|teams|salesforce
show ip nat translations | include 192.0.2.
! Verify DIA fallback route in Service VPN 10
show ip route vrf 10 0.0.0.0 0.0.0.0`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan cloudexpress applications` shows `office365` steering via `local` (`vQoE: 9.2`, 18ms RTT) while `salesforce` dynamically falls back to `gateway` (`10.10.0.100`) because local ISP latency to Salesforce PoPs is degraded.',
    troubleshooting: [
      {
        symptom: 'Cloud OnRamp always selects the regional Gateway even though local DIA internet works fine',
        causes: ['Synthetic HTTPS probe blocked by local firewall/IPS or upstream ISP captive portal.', 'NAT overload missing on WAN interface or Service VPN lacks DNS resolution for SaaS domains.'],
        resolution: ['Verify `show sdwan cloudexpress exits` confirms local exit is `UP` with valid public/NAT IP.', 'Test direct probe reachability and check DPI/NBAR signature pack version (`show sdwan app-fwd dpi summary`).']
      },
      {
        symptom: 'Users experience Microsoft 365 login blocks or MFA loops after enabling local DIA breakout',
        causes: ['Azure AD / Entra ID Conditional Access allowlists only permit the central data center egress IPs.', 'Split-routing sends auth traffic via DC while data traffic exits local DIA, breaking session consistency.'],
        resolution: ['Add branch public egress IPs (or SSE static egress IPs) to Entra ID Named Locations before cutover.', 'Route M365 Optimize endpoints via DIA while keeping Default/legacy corporate auth pinned to consistent egress if required.']
      }
    ],
    interviewQA: [
      { q: 'How does Cloud OnRamp for SaaS decide whether to send Microsoft 365 out local DIA or backhaul to a hub?', a: 'B1-B2: It tests latency and packet loss to Microsoft 365 from both the branch internet links and the hub, picking the best score. Senior Detail: Edges compute a composite vQoE score (0-10) using HTTPS synthetic probes (and optional M365 Informed Network Routing telemetry). If local DIA meets SLA, traffic exits directly; if brownout raises RTT or loss, flows automatically shift to the second ISP or a designated Regional Hub Gateway.', difficulty: 'Senior' },
      { q: 'Why can centralizing DNS break the benefits of Cloud OnRamp for SaaS?', a: 'B1-B2: The SaaS provider sees the data center’s DNS location and sends branch users to a far-away server. Senior Detail: SaaS CDNs use GeoDNS to map users to the nearest Front Door PoP. If a London branch resolves `outlook.office365.com` via a New York DNS resolver without EDNS Client Subnet, traffic exits locally in London only to hairpin across the Atlantic to US servers. Use local DNS forwarding or regionalized resolvers.', difficulty: 'Principal' },
      { q: 'What security gap opens up when you enable DIA for SaaS, and how do senior architects close it?', a: 'B1-B2: Traffic bypasses the central data center firewall, so you need security at the branch or in the cloud. Senior Detail: Pair Cloud OnRamp with either onboard SD-WAN Zone-Based Firewall/IPS (for trusted Optimize SaaS bypass) or automated IPsec/GRE integration to Cloud Security (Cisco Umbrella/Secure Access, Zscaler, Palo Alto Prisma) for full TLS inspection on Allow/Default internet traffic.', difficulty: 'Senior' },
      { q: 'How do you prevent Cloud OnRamp probe traffic from causing constant path flapping during minor ISP jitter?', a: 'B1-B2: Tune probe thresholds and hysteresis so brief spikes do not switch paths back and forth. Senior Detail: Configure realistic vQoE variance thresholds, increase the hold-down/dampening window before failing back to a restored primary link, and ensure probes measure the same QoS queue/ISP path as real user SaaS traffic.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Design a Dual-DIA + Regional Hub SaaS Breakout Policy',
      objectives: ['Classify M365 traffic into Optimize, Allow, and Default.', 'Configure primary DIA, secondary DIA, and Regional Hub fallback order.', 'Document Conditional Access & DNS prerequisites.'],
      steps: ['Map branch exit interfaces (`biz-internet`, `public-internet`) and assign RFC 5737 NAT pool documentation IPs.', 'Define vQoE failure criteria (e.g., >150ms RTT or >2% loss) triggering fallback to Hub Gateway `10.10.0.100`.', 'List pre-cutover checks for Entra ID Named Locations and local DNS resolution.']
    },
    references: [REFS.sdwanCloudOnRamp, REFS.sdwanCvd, REFS.rfc5737]
  });

  // 4. sdwan5d1-cloud-onramp-aws
  addTopic(cisco, CAT, SUB_MRF, {
    id: 'sdwan5d1-cloud-onramp-aws',
    title: 'Cloud OnRamp for Multicloud: AWS Transit Gateway Connect & Cloud WAN Integration',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Integrate Cisco Catalyst SD-WAN with AWS Transit Gateway (TGW) Connect and AWS Cloud WAN to automate dynamic branch-to-VPC routing, preserve end-to-end VRF segmentation, and scale throughput past standard IPsec limits.',
    tags: ['AWS', 'Transit Gateway', 'TGW Connect', 'Cloud WAN', 'GRE', 'BGP', 'Cloud OnRamp'],
    overview: 'Standard AWS Site-to-Site VPN IPsec tunnels cap throughput at 1.25 Gbps per tunnel and require manual VPC route updates. **Catalyst SD-WAN Cloud OnRamp for Multicloud (AWS)** orchestrates **Catalyst 8000V Cloud Gateways** inside a Transit VPC connected to **AWS Transit Gateway Connect** (using GRE + BGP over VPC attachments for up to 5 Gbps per peer and ECMP scaling) or **AWS Cloud WAN** core networks, mapping SD-WAN Service VPNs directly to isolated AWS route tables.',
    keyConcepts: [
      { term: 'TGW Connect vs Classic IPsec VPN', detail: 'TGW Connect replaces IPsec overhead inside AWS with high-throughput **GRE tunnels** (up to 5 Gbps per Connect peer, 20 Gbps per attachment via ECMP) carrying dynamic **eBGP** route exchange—drastically improving scale and eliminating static route sprawl.' },
      { term: 'Automated Tag-to-VRF Mapping', detail: 'Manager discovers AWS VPCs using IAM role API access and tags (e.g., `Env=Prod`, `Env=Dev`), automatically mapping tagged VPCs to corresponding SD-WAN Service VPNs (VRFs) and AWS TGW route tables to preserve end-to-end macro-segmentation.' },
      { term: 'AWS Cloud WAN Interop', detail: 'For multi-region AWS backbones, SD-WAN integrates via Connect attachments into AWS Cloud WAN Edge Locations, leveraging AWS’s global middle-mile backbone between regions instead of hauling traffic across public internet.' }
    ],
    architectureDetails: [
      { term: 'C8000V High Availability Design', title: 'C8000V High Availability Design', detail: 'Deploy at least two Catalyst 8000V instances across separate **Availability Zones (AZ-a and AZ-b)** in the Transit VPC. Disable AWS Source/Destination Check on ENIs so transit packets forward correctly.' },
      { term: 'BGP Route Filtering & Loop Prevention', title: 'BGP Route Filtering & Loop Prevention', detail: 'Use distinct private 4-byte or 2-byte ASNs for SD-WAN vs AWS TGW (e.g., SD-WAN `65100`, AWS TGW `64512`). Apply prefix-lists so AWS only receives summarized corporate subnets and SD-WAN receives VPC CIDRs—never reflecting VPC-to-VPC traffic unintentionally back through the C8000V unless inspecting.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Requires scoped AWS IAM permissions for Cloud OnRamp API discovery (avoid overly broad `AdministratorAccess`). **Risk:** TGW Connect supports GRE with BGP only inside AWS VPC/Direct Connect attachments—never run unencrypted GRE over the public internet.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before migrating workload VPC attachments from legacy Direct Connect/IPsec VPN to TGW Connect, keep the legacy route table association active with a worse AS-path prepend. Revert by shifting the TGW route propagation back to the legacy VPN attachment.' }
    ],
    cliConfigs: [
      {
        title: 'AWS TGW Connect GRE + BGP Stanza on Catalyst 8000V (Simulated evidence)',
        label: 'AWS TGW Connect GRE + BGP Stanza on Catalyst 8000V (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (C8000V in AWS) — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
interface Tunnel1001
 description AWS-TGW-Connect-Peer-AZa
 ip address 169.254.10.2 255.255.255.248
 ip mtu 1476
 tunnel source GigabitEthernet2
 tunnel destination 10.250.1.50
!
router bgp 65100
 bgp router-id 10.250.0.11
 neighbor 169.254.10.3 remote-as 64512
 neighbor 169.254.10.3 timers 10 30
 address-family ipv4 unicast
  neighbor 169.254.10.3 activate
  neighbor 169.254.10.3 prefix-list TO-AWS-CORP out
  redistribute omp`
      },
      {
        title: 'Verify TGW Connect BGP & OMP Redistribution (Simulated evidence)',
        label: 'Verify TGW Connect BGP & OMP Redistribution (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show ip bgp summary | include 169.254.10.
show ip bgp neighbors 169.254.10.3 advertised-routes
show sdwan omp routes vpn 10 | include 10.251.0.0/16`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip bgp summary` shows `169.254.10.3` (AS `64512`) Established with received VPC prefixes (`10.251.0.0/16`). `show sdwan omp routes vpn 10` confirms those prefixes are redistributed into OMP for all corporate branches.',
    troubleshooting: [
      {
        symptom: 'GRE tunnel interface is up, but BGP peer `169.254.10.3` stays stuck in Active/Idle',
        causes: ['AWS Security Group or NACL blocking IP protocol 47 (GRE) or TCP port 179 (BGP).', 'Inside CIDR range (`/29` from `169.254.0.0/16`) misallocated or overlapping with another Connect peer.'],
        resolution: ['Allow inbound/outbound protocol 47 (GRE) and TCP 179 on the C8000V Transit Subnet Security Group.', 'Verify exact TGW Connect peer CIDR allocation and confirm Source/Dest Check is disabled on C8000V ENIs.']
      },
      {
        symptom: 'Symmetric traffic fails between Prod VPC and Branch while ICMP ping succeeds intermittently',
        causes: ['AWS TGW route table propagating routes unevenly across AZ-a and AZ-b C8000V instances with stateful firewalling enabled.', 'Missing `as-path` or `MED` tie-breaker causing inbound/outbound flows to split across AZs.'],
        resolution: ['Enable appliance mode on the TGW VPC attachment when running stateful inspection on C8000V.', 'Use consistent BGP `MED` / OMP preference per Service VPN and verify MTU (1476 for GRE inside 1500 VPC).']
      }
    ],
    interviewQA: [
      { q: 'Why do architects choose AWS TGW Connect over classic IPsec Site-to-Site VPN for Catalyst 8000V?', a: 'B1-B2: TGW Connect is much faster and easier to scale automatically with BGP than standard IPsec tunnels. Senior Detail: Classic AWS IPsec VPN caps at ~1.25 Gbps per tunnel and incurs encryption overhead on both ends. TGW Connect uses GRE tunnels over an existing VPC attachment (up to 5 Gbps per peer, 20 Gbps via ECMP) and native dynamic eBGP route exchange while preserving SD-WAN encryption across the WAN side.', difficulty: 'Senior' },
      { q: 'How do you preserve SD-WAN VRF segmentation inside AWS Transit Gateway?', a: 'B1-B2: Map each SD-WAN VPN to its own separate AWS route table. Senior Detail: Cloud OnRamp creates isolated TGW Route Tables per workload segment (e.g., Prod, Non-Prod, Shared Services) and maps them 1:1 with SD-WAN Service VPNs using AWS VPC resource tags and separate BGP/VRF peering sessions on the C8000V gateways.', difficulty: 'Principal' },
      { q: 'What is AWS TGW "Appliance Mode" and when is it mandatory with Catalyst SD-WAN?', a: 'B1-B2: It keeps both directions of a connection going through the same Availability Zone so firewalls do not drop packets. Senior Detail: By default, TGW routes traffic to the AZ local to the source workload, causing asymmetric flows when C8000V instances span AZ-a and AZ-b. Enabling Appliance Mode pins a flow’s return path to the original AZ attachment, preventing stateful ZBFW/IPS session drops.', difficulty: 'Principal' },
      { q: 'How do you prevent AWS VPC routes from bouncing back out into the WAN and creating routing loops?', a: 'B1-B2: Filter routes carefully with BGP prefix lists and AS-path rules on both sides. Senior Detail: Assign dedicated private ASNs, tag redistributed OMP-to-BGP routes with a BGP community (no-export or custom community), apply inbound/outbound prefix-lists scoped to RFC 1918 summaries, and verify `as-path` loop prevention.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Architect Multi-AZ AWS TGW Connect Integration',
      objectives: ['Design Transit VPC subnets across AZ-a and AZ-b.', 'Assign non-overlapping `169.254.x.x/29` TGW Connect peering CIDRs.', 'Define Prod/Dev VRF-to-TGW route table mapping.'],
      steps: ['Allocate Transit VPC CIDR `10.250.0.0/22` split across two AZs for C8000V WAN, Transport, and LAN ENIs.', 'Assign ASN `65100` to SD-WAN and `64512` to AWS TGW; write inbound/outbound prefix lists.', 'Document Appliance Mode and Source/Dest Check requirements in a deployment checklist.']
    },
    references: [REFS.sdwanCloudOnRamp, REFS.awsTgw, REFS.rfc4271]
  });

  // 5. sdwan5d1-cloud-onramp-azure
  addTopic(cisco, CAT, SUB_MRF, {
    id: 'sdwan5d1-cloud-onramp-azure',
    title: 'Cloud OnRamp for Multicloud: Azure Virtual WAN Hub & Route Server Interop',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Connect Catalyst SD-WAN branches to Microsoft Azure using either Native Virtual WAN (vWAN) Hub managed NVAs or Azure Route Server peering, balancing automation, BGP scale, and cost.',
    tags: ['Azure', 'Virtual WAN', 'vWAN', 'Route Server', 'C8000V', 'BGP', 'Cloud OnRamp'],
    overview: 'Enterprise Azure landing zones run either **Azure Virtual WAN (vWAN)** (a Microsoft-managed regional hub fabric) or **Hub-and-Spoke VNets** with **Azure Route Server**. Catalyst SD-WAN supports both: deploying **Catalyst 8000V NVAs directly inside the vWAN Hub** (full SD-WAN orchestration + Microsoft global backbone) or peering C8000V NVAs in a Transit VNet with **Azure Route Server** via eBGP for custom topologies.',
    keyConcepts: [
      { term: 'vWAN Hub Managed NVA', detail: 'Deploys a redundant pair of Catalyst 8000V instances *inside* the Azure vWAN Hub resource. Microsoft manages the underlying hub compute/routing scale while Manager pushes SD-WAN overlay policies, automating branch-to-VNet and hub-to-hub routing.' },
      { term: 'Azure Route Server Integration', detail: 'For customers who avoid vWAN, Azure Route Server acts as a managed BGP route reflector inside a Hub VNet. C8000V NVAs peer eBGP directly with the two Route Server IPs, eliminating manual User Defined Routes (UDRs) on every spoke subnet.' },
      { term: 'BGP Route Limit & Summarization', detail: 'Azure Virtual WAN and Route Server enforce strict BGP route advertisement limits (e.g., max 1,000 routes per BGP peer on Route Server). Always summarize branch prefixes before advertising into Azure.' }
    ],
    architectureDetails: [
      { term: 'ExpressRoute Coexistence', title: 'ExpressRoute Coexistence', detail: 'When connecting branches over both SD-WAN and ExpressRoute, use **BGP AS-Path prepending** or `branch-to-branch` routing intent carefully so Azure does not create transit loops between ExpressRoute gateways and C8000V NVAs.' },
      { term: 'Routing Intent & Inspection', title: 'Routing Intent & Inspection', detail: 'In vWAN hubs hosting both C8000V and Azure Firewall, configure **Routing Intent** policies explicitly to steer `Private` (RFC 1918) and `Internet` traffic through the intended inspection appliance without dropping return flows.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Azure Service Principal credentials used by Manager must be scoped strictly to the target Resource Group/Subscription. **Risk:** Exceeding Azure Route Server’s 1,000-route limit tears down the entire BGP peering session, causing immediate Azure outage for all SD-WAN branches.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Maintain ExpressRoute or legacy Azure VPN Gateway active as secondary path during cutover. Revert traffic by restoring higher BGP preference on the legacy gateway or detaching the VNet association from the vWAN NVA route table.' }
    ],
    cliConfigs: [
      {
        title: 'Azure Route Server eBGP Peering on C8000V (Simulated evidence)',
        label: 'Azure Route Server eBGP Peering on C8000V (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (C8000V in Azure) — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
router bgp 65200
 bgp log-neighbor-changes
 neighbor 10.240.0.4 remote-as 65515
 neighbor 10.240.0.4 ebgp-multihop 2
 neighbor 10.240.0.5 remote-as 65515
 neighbor 10.240.0.5 ebgp-multihop 2
 !
 address-family ipv4 unicast
  network 10.0.0.0 mask 255.0.0.0
  neighbor 10.240.0.4 activate
  neighbor 10.240.0.4 prefix-list SUMMARY-TO-AZURE out
  neighbor 10.240.0.5 activate
  neighbor 10.240.0.5 prefix-list SUMMARY-TO-AZURE out
  maximum-paths 2`
      },
      {
        title: 'Verify Azure BGP Prefix Count Guardrail (Simulated evidence)',
        label: 'Verify Azure BGP Prefix Count Guardrail (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show ip bgp summary | include 10.240.0.
show ip bgp neighbors 10.240.0.4 advertised-routes | count ^\*
! Expected: Advertised prefix count well below 1000-route Azure Route Server limit`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Both Azure Route Server peers (`10.240.0.4` and `10.240.0.5`, Microsoft ASN `65515`) are Established with `ebgp-multihop 2`, advertising summarized `10.0.0.0/8` branch prefixes far below the 1,000-route hard cap.',
    troubleshooting: [
      {
        symptom: 'Azure Route Server BGP session repeatedly flaps and resets after new branches come online',
        causes: ['Un-summarized `/24` branch prefixes exceeded Azure Route Server’s 1,000-prefix hard limit.', 'Missing `ebgp-multihop 2` because Route Server sits on a dedicated `/27` subnet.'],
        resolution: ['Replace full OMP redistribution with summarized prefix-lists (`10.0.0.0/8` or regional `/16`s) outbound to ASN `65515`.', 'Verify `ebgp-multihop 2` is configured on both Route Server peer statements.']
      },
      {
        symptom: 'ExpressRoute users cannot reach SD-WAN branches through the vWAN Hub',
        causes: ['Hub-to-hub or branch-to-branch routing disabled on the vWAN Hub.', 'Missing route propagation between ExpressRoute connection and the NVA Default/Custom Route Table.'],
        resolution: ['Enable `Allow Branch-to-Branch` on the Azure Virtual WAN resource.', 'Verify effective routes on the Azure NIC and check `show sdwan omp routes` on the C8000V NVA.']
      }
    ],
    interviewQA: [
      { q: 'When should you deploy Catalyst 8000V inside Azure vWAN Hub versus using Azure Route Server in a Hub VNet?', a: 'B1-B2: Use vWAN Hub if you already want Microsoft’s global managed backbone; use Route Server if you want simpler custom hub-and-spoke control. Senior Detail: vWAN Hub embeds C8000V NVAs inside a Microsoft-managed regional hub with native ExpressRoute, hub-to-hub routing, and automated VNet attachment. Route Server fits brownfield Hub-and-Spoke landing zones where teams prefer full VNet/NSG/UDR ownership without refactoring to vWAN.', difficulty: 'Senior' },
      { q: 'What critical BGP limit must you engineer around when peering Catalyst SD-WAN with Azure Route Server?', a: 'B1-B2: Azure Route Server drops the BGP session if you send too many routes. Senior Detail: Route Server enforces a hard limit of 1,000 routes per BGP peer. Never redistribute raw branch `/24`s directly from OMP into BGP; apply strict outbound summarization (`/8` or regional `/16` supernets) and monitor `advertised-routes` counts continuously.', difficulty: 'Principal' },
      { q: 'Why is `ebgp-multihop 2` required when peering C8000V with Azure Route Server?', a: 'B1-B2: Because the Route Server virtual IPs are not on the same subnet as the router interface. Senior Detail: Azure Route Server runs inside a dedicated `RouteServerSubnet` (`/27` minimum), so the C8000V NIC resides in a separate NVA subnet. Without `ebgp-multihop 2`, TTL=1 drops BGP TCP Open packets before reaching the peer.', difficulty: 'Senior' },
      { q: 'How do you handle ExpressRoute + SD-WAN coexistence without creating asymmetric routing?', a: 'B1-B2: Explicitly prefer one path using BGP attributes so both directions take the same route. Senior Detail: Make ExpressRoute primary (or backup) consistently by pairing BGP AS-path prepending / Local Preference toward Azure with matching OMP preference on the SD-WAN fabric. Document failover behavior when ExpressRoute degrades while SD-WAN remains healthy.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Design Azure vWAN vs Route Server Integration',
      objectives: ['Compare vWAN Managed NVA vs Route Server topologies.', 'Write a summarized eBGP prefix-list protecting the 1,000-route Azure limit.', 'Document ExpressRoute failover priority.'],
      steps: ['Allocate a Hub VNet (`10.240.0.0/22`) with `RouteServerSubnet` (`/27`) and NVA subnets.', 'Configure C8000V BGP peering to `10.240.0.4` / `10.240.0.5` (AS `65515`) with `ebgp-multihop 2`.', 'Verify outbound advertisement contains fewer than 20 summarized prefixes.']
    },
    references: [REFS.sdwanCloudOnRamp, REFS.azureVwan, REFS.rfc4271]
  });

  // 6. sdwan5d1-cloud-onramp-gcp
  addTopic(cisco, CAT, SUB_MRF, {
    id: 'sdwan5d1-cloud-onramp-gcp',
    title: 'Cloud OnRamp for Multicloud: GCP Network Connectivity Center (NCC) Design',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Build a scalable Google Cloud (GCP) landing zone interconnect using Network Connectivity Center (NCC) Router Appliance spokes powered by Catalyst 8000V SD-WAN gateways and Cloud Router BGP peering.',
    tags: ['GCP', 'Network Connectivity Center', 'NCC', 'Cloud Router', 'C8000V', 'BGP'],
    overview: 'Google Cloud **Network Connectivity Center (NCC)** provides a centralized hub-and-spoke connectivity model where **Catalyst 8000V Router Appliance (RA) spokes** connect branch SD-WAN overlays to GCP VPCs, Cloud Interconnect, and site-to-site data transfer. By peering C8000V gateways with **GCP Cloud Router** via eBGP inside the NCC Hub, enterprises gain dynamic global VPC reachability without static route drift.',
    keyConcepts: [
      { term: 'NCC Hub & Router Appliance Spokes', detail: 'An NCC Hub aggregates multiple spoke types: **Router Appliance (C8000V)** for SD-WAN branches, **VLAN Attachments** for Dedicated/Partner Interconnect, and **Hybrid VPN** spokes. Google’s global software-defined network provides full-mesh transit between spokes.' },
      { term: 'Site-to-Site Data Transfer', detail: 'When enabled on NCC spokes, Google’s global backbone carries branch-to-branch traffic directly between regional C8000V Router Appliances—reducing internet latency and packet loss compared to public internet overlay paths.' },
      { term: 'Global vs Regional Cloud Router Mode', detail: 'Setting the GCP VPC dynamic routing mode to **Global** allows Cloud Router to advertise subnets from all GCP regions to the local C8000V; **Regional** limits advertisements to the local region, which is safer for strict data-residency designs.' }
    ],
    architectureDetails: [
      { term: 'Multi-NIC VPC Architecture', title: 'Multi-NIC VPC Architecture', detail: 'Deploy C8000V with separate NICs attached to distinct GCP VPCs: `Transport/WAN VPC` (public IP or Cloud NAT for SD-WAN tunnels) and `Service/LAN VPC` (peered with Cloud Router for NCC spoke traffic).' },
      { term: 'BGP MED & Primary/Backup Control', title: 'BGP MED & Primary/Backup Control', detail: 'GCP Cloud Router honors **BGP MED** across multiple Router Appliance instances in the same region. Assign identical MEDs for active/active ECMP or higher MEDs to designate a standby C8000V gateway.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Enable IP Forwarding (`--can-ip-forward`) on every C8000V Compute Engine VM; otherwise GCP silently drops transiting packets. **Risk:** Overlapping RFC 1918 CIDRs across VPC spokes break NCC dynamic routing silently.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Keep Cloud VPN HA tunnels active in parallel as a secondary NCC spoke with a worse BGP MED. To roll back a C8000V change, disable the Router Appliance spoke or prepend BGP AS-path outbound.' }
    ],
    cliConfigs: [
      {
        title: 'GCP Cloud Router BGP Peering on C8000V (Simulated evidence)',
        label: 'GCP Cloud Router BGP Peering on C8000V (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (C8000V in GCP) — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
router bgp 65300
 bgp router-id 10.230.1.10
 neighbor 10.230.1.2 remote-as 64514
 neighbor 10.230.1.2 description GCP-Cloud-Router-1
 neighbor 10.230.1.3 remote-as 64514
 neighbor 10.230.1.3 description GCP-Cloud-Router-2
 !
 address-family ipv4 unicast
  neighbor 10.230.1.2 activate
  neighbor 10.230.1.2 route-map SET-MED-ACTIVE out
  neighbor 10.230.1.3 activate
  neighbor 10.230.1.3 route-map SET-MED-ACTIVE out
  redistribute omp`
      },
      {
        title: 'Verify GCP NCC Advertised & Received Prefixes (Simulated evidence)',
        label: 'Verify GCP NCC Advertised & Received Prefixes (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show ip bgp summary | include 10.230.1.
show ip route bgp | include 10.231.
! Expected: Learned GCP Shared VPC subnets (10.231.0.0/16) via Cloud Router AS 64514`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip bgp summary` confirms dual redundant BGP sessions Established to GCP Cloud Router interfaces (`10.230.1.2`, `10.230.1.3`, AS `64514`), and `show ip route bgp` installs GCP Shared VPC subnets (`10.231.0.0/16`).',
    troubleshooting: [
      {
        symptom: 'BGP session to GCP Cloud Router is Established, yet branch-to-VM packets time out',
        causes: ['GCP Compute Engine `can-ip-forward` flag disabled on the C8000V VM instance.', 'GCP VPC Firewall rule missing ingress/egress allow for corporate RFC 1918 subnets on the Service VPC.'],
        resolution: ['Verify `can-ip-forward: true` in Compute Engine instance metadata.', 'Add VPC firewall rules allowing corporate CIDRs and verify effective routes on the target GCE VM.']
      },
      {
        symptom: 'Branch in Europe routes to GCP US region instead of local EU region',
        causes: ['GCP VPC dynamic routing mode set to `Global` with equal MEDs advertised from both regions.', 'Missing regional OMP preference or BGP community tagging.'],
        resolution: ['Advertise region-specific MED values from C8000V toward Cloud Router so local regional exit wins.', 'Use SD-WAN regional Affinity/MRF policies to steer EU branches to EU C8000V spokes first.']
      }
    ],
    interviewQA: [
      { q: 'What role does GCP Network Connectivity Center (NCC) play in a Catalyst SD-WAN design?', a: 'B1-B2: It acts as a central cloud hub that connects SD-WAN routers, Interconnects, and VPCs together automatically. Senior Detail: NCC unifies Router Appliance (C8000V) spokes, Dedicated/Partner Interconnect VLAN attachments, and Hybrid VPNs inside one hub, exchanging dynamic routes via Cloud Router eBGP and optionally carrying inter-branch traffic across Google’s private backbone.', difficulty: 'Senior' },
      { q: 'Why does a C8000V router in GCP silently drop forwarded packets even when BGP and ICMP to its own IP work?', a: 'B1-B2: IP forwarding is turned off by default on Google Cloud VMs. Senior Detail: Compute Engine blocks any packet whose source or destination IP does not match the VM NIC unless `--can-ip-forward` is enabled at creation time. Always validate that flag via IaC (Terraform) before peering NCC.', difficulty: 'Senior' },
      { q: 'How do Global vs Regional dynamic routing modes affect a multi-region GCP SD-WAN deployment?', a: 'B1-B2: Global shares routes across all cloud regions automatically; Regional keeps routes local to one region. Senior Detail: Global mode simplifies active/active reachability to shared services but risks cross-region hairpinning and unexpected egress costs if MED/OMP preferences are misconfigured. Regional mode enforces strict regional isolation and predictable failover boundaries.', difficulty: 'Principal' },
      { q: 'How do you migrate from legacy Cloud VPN to NCC Router Appliance spokes without dropping production traffic?', a: 'B1-B2: Run both in parallel and use BGP preference to shift traffic slowly. Senior Detail: Deploy C8000V spokes in a non-disruptive staging subnet, establish Cloud Router BGP sessions with worse MED (higher number) than legacy Cloud VPN, verify full route tables, then lower MED on the C8000V spokes during a maintenance window while keeping Cloud VPN as instant rollback.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Design a Dual-Region GCP NCC Router Appliance Architecture',
      objectives: ['Separate Transport/WAN and Service/LAN VPCs.', 'Configure dual C8000V spokes with BGP AS `65300` peering to Cloud Router `64514`.', 'Document MED failover values for primary vs standby regions.'],
      steps: ['Map `us-central1` and `europe-west1` VPC CIDRs using non-overlapping RFC 1918 blocks.', 'Verify `can-ip-forward` and VPC firewall rules for SD-WAN IPsec (UDP 12346/4500) and BGP (TCP 179).', 'Write a cutover check comparing learned prefixes before shifting MED.']
    },
    references: [REFS.sdwanCloudOnRamp, REFS.gcpNcc, REFS.rfc4271]
  });

  // 7. sdwan5d1-cloud-colo-megaport
  addTopic(cisco, CAT, SUB_MRF, {
    id: 'sdwan5d1-cloud-colo-megaport',
    title: 'Interconnect & Colocation: Equinix/Megaport Cloud Exchanges vs Direct IPsec',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Evaluate when to place Catalyst SD-WAN virtual/physical hubs inside carrier-neutral colocation exchanges (Equinix Network Edge, Megaport Virtual Edge) for private middle-mile cloud access versus running direct IPsec over public internet.',
    tags: ['Colocation', 'Equinix', 'Megaport', 'Middle Mile', 'Direct Connect', 'ExpressRoute'],
    overview: 'Sending high-volume ERP, database replication, or multi-cloud traffic from hundreds of branches directly over public internet IPsec into AWS/Azure/GCP exposes applications to unpredictable ISP peering jitter and steep cloud egress fees. **Network-as-a-Service (NaaS) colocation exchanges** like **Equinix Fabric / Network Edge** and **Megaport Virtual Edge (MVE)** host Catalyst 8000V hubs millimeters away from cloud on-ramps (Direct Connect, ExpressRoute, Cloud Interconnect) over private Layer 2/3 middle-mile backbones.',
    keyConcepts: [
      { term: 'Private Middle-Mile Offload', detail: 'Branches connect over short local DIA hops to the nearest Equinix/Megaport metro PoP (10-20ms RTT), then ride a deterministic, SLA-backed private fiber backbone to remote regions or hyperscalers—avoiding public internet trans-oceanic congestion.' },
      { term: 'Cloud Egress Cost Arbitrage', detail: 'Public internet egress from AWS/Azure/GCP costs significantly more per GB than egress over private Direct Connect / ExpressRoute virtual circuits. High-egress workloads often recoup colocation virtual router fees solely through egress savings.' },
      { term: 'Virtual Edge Speed-to-Deploy', detail: 'Instead of shipping rack-mounted hardware and signing 36-month cage leases, Equinix Network Edge and Megaport MVE spin up Catalyst 8000V instances and virtual cross-connects (VXCs) via API/portal in minutes with flexible monthly billing.' }
    ],
    architectureDetails: [
      { term: 'Dual-Metro Diversity', title: 'Dual-Metro Diversity', detail: 'Always deploy colo SD-WAN hubs across two geographically diverse metros (e.g., Ashburn + Dallas, Frankfurt + Amsterdam) using diverse Direct Connect/ExpressRoute on-ramp providers so a single facility outage never drops cloud access.' },
      { term: 'MRF Core Alignment', title: 'MRF Core Alignment', detail: 'Position Equinix/Megaport virtual Catalyst 8000V hubs naturally as **MRF Border Routers** (`region-id 0` Core backbone facing provider VXCs; Access `region-id 1..N` facing local branches).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Verify throughput licensing (DNA Advantage/Premier tiers) and vCPU sizing on virtual colocation platforms before ordering circuits. **Risk:** Running both primary and secondary VXCs over the same underlying carrier fiber or physical Equinix IBX defeats redundancy.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Keep direct branch-to-cloud IPsec tunnels configured as a lower-preference backup path in OMP/AAR policy so if a metro VXC fails completely, traffic fails back seamlessly to public internet IPsec.' }
    ],
    cliConfigs: [
      {
        title: 'Colo Virtual Edge Dual-VXC Interface & BGP Verification (Simulated evidence)',
        label: 'Colo Virtual Edge Dual-VXC Interface & BGP Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (C8000V on MVE/Equinix) — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show interfaces GigabitEthernet2 | include line protocol|MTU|BW
! GigabitEthernet2 is up, line protocol is up, MTU 1500 bytes, BW 2000000 Kbit/sec
show ip bgp summary | include 198.51.100.
! Neighbor 198.51.100.1 (AWS-DX-VXC-A)  AS 64512  State: Established
! Neighbor 198.51.100.5 (Azure-ER-VXC-B) AS 12076 State: Established`
      },
      {
        title: 'Verify Colo Private Backbone Tunnel Separation (Simulated evidence)',
        label: 'Verify Colo Private Backbone Tunnel Separation (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show sdwan bfd sessions | include private1|biz-internet
! Expected: Branches reach colo via biz-internet; colo-to-colo traverses private1 middle-mile`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Colo C8000V confirms active 2 Gbps private VXCs to AWS Direct Connect (`AS 64512`) and Azure ExpressRoute (`AS 12076`), while `show sdwan bfd sessions` separates local `biz-internet` branch access from `private1` inter-metro backbone.',
    troubleshooting: [
      {
        symptom: 'Direct Connect / ExpressRoute VXC BGP session flaps under peak cloud backup loads',
        causes: ['Virtual router throughput license tier throttled below VXC committed burst rate.', 'MTU mismatch or VLAN Q-in-Q overhead on L2 cloud exchange port causing fragmentation.'],
        resolution: ['Verify `show license summary` and `show platform hardware qfp active feature license` for bandwidth drops.', 'Confirm interface MTU matches provider VXC spec (typically 1500 standard or 9001 jumbo where supported).']
      },
      {
        symptom: 'Branches connect to the wrong continent’s colo PoP, increasing RTT',
        causes: ['Missing regional Affinity/MRF control policy, causing OMP to advertise all colo hubs equally.', 'DNS/geo-routing mismatch on public WAN IP discovery.'],
        resolution: ['Bind branches to local colo Border/Hub using `region-id` or explicit OMP preference in centralized control policy.', 'Verify active path with `show sdwan app-route stats`.']
      }
    ],
    interviewQA: [
      { q: 'When does placing SD-WAN hubs in Equinix or Megaport beat direct IPsec over public internet?', a: 'B1-B2: When you have heavy multi-cloud traffic, strict latency targets, or high cloud egress bills. Senior Detail: Direct internet IPsec is cheapest for low-bandwidth branches accessing SaaS. Colo exchanges win when you need deterministic middle-mile SLAs across continents, private sub-5ms interconnects into AWS/Azure/GCP, and reduced private Direct Connect/ExpressRoute egress rates compared to public internet rates.', difficulty: 'Senior' },
      { q: 'How do colocation virtual routers simplify multi-cloud routing between AWS and Azure?', a: 'B1-B2: Instead of hairpinning traffic back to your corporate data center, AWS and Azure connect directly at the colocation hub. Senior Detail: A single C8000V pair in Equinix/Megaport terminates both AWS DX and Azure ER VXCs locally, enforcing centralized security/VRF policy at ~2-5ms latency without paying public internet double-egress or hauling cloud-to-cloud backups over branch MPLS.', difficulty: 'Principal' },
      { q: 'What hidden redundancy trap do teams miss when ordering two Equinix or Megaport virtual cross-connects?', a: 'B1-B2: Both connections might accidentally share the same physical facility or fiber cable. Senior Detail: Always request and audit path diversity—separate IBX buildings/metros, separate ExpressRoute peering locations, separate AWS Direct Connect devices, and distinct underlying fiber carriers—otherwise a single maintenance event drops both "redundant" paths.', difficulty: 'Senior' },
      { q: 'How do you justify the monthly cost of NaaS colocation hubs to a CFO?', a: 'B1-B2: Show how lower cloud egress fees, canceled MPLS circuits, and avoided data-center leases pay for the hubs. Senior Detail: Build a 3-year TCO model comparing (a) MPLS backbone + physical DC colo CapEx/OpEx vs (b) local DIA + Equinix/Megaport monthly OpEx + private cloud egress discount. Typically, high-egress multicloud enterprises reach breakeven inside 12-18 months.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Colo Exchange vs Direct IPsec Decision Matrix',
      objectives: ['Compare latency, egress cost, and deployment speed for 3 enterprise profiles.', 'Map a dual-metro Equinix/Megaport topology into MRF.', 'Define carrier diversity audit questions.'],
      steps: ['Score Direct IPsec, Single-Metro Colo, and Dual-Metro Colo across SLA, cost, and operational agility.', 'Design dual-VXC peering using RFC 5737 transport IPs (`198.51.100.0/24`) for AWS DX and Azure ER.', 'List 4 physical diversity checks to request from the colo provider prior to sign-off.']
    },
    references: [REFS.sdwanCloudOnRamp, REFS.sdwanCvd, REFS.rfc5737]
  });

  // 8. sdwan5d1-ha-manager-cluster
  addTopic(cisco, CAT, SUB_MRF, {
    id: 'sdwan5d1-ha-manager-cluster',
    title: 'Manager (vManage) Cluster: 3-Node Quorum, Split-Brain Prevention & Sizing',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Design a resilient 3-node (or 6-node) Catalyst SD-WAN Manager (vManage) cluster with strict RTT latency limits, quorum mechanics, split-brain protection, and disk/IOPS sizing for enterprise-scale telemetry.',
    tags: ['vManage', 'Manager Cluster', 'Quorum', 'Split-Brain', 'HA', 'Sizing'],
    overview: 'A standalone Manager (vManage) is a single point of failure for configuration pushes, monitoring, and API automation. **Manager Clustering** pools **3 nodes** (minimum odd quorum; never 2 nodes) across high-speed, low-latency links (<50ms RTT recommended, <100ms hard max) to provide Active-Active HA for Neo4j configuration DB, Messaging (Kafka), and Statistics (Elasticsearch/OpenSearch) databases.',
    keyConcepts: [
      { term: 'Odd-Node Quorum & Split-Brain', detail: 'A 3-node cluster requires **2 of 3 nodes** to remain online and reachable to elect a master and permit configuration writes. A 2-node cluster is unsupported because losing one node breaks quorum (`50%`), halting config pushes and risking split-brain.' },
      { term: 'Inter-Cluster RTT & Bandwidth', detail: 'Cluster database replication requires dedicated private interfaces with **<50ms RTT** (max 100ms supported for geo-clusters with caveats), low packet loss (<0.1%), and minimum 1-10 Gbps links depending on statistics ingestion rate.' },
      { term: 'Control/Data Plane Independence', detail: 'If the entire Manager cluster goes offline, **existing network forwarding does NOT stop**. Routers keep forwarding packets via BFD/IPsec tunnels, and Controllers (vSmart) keep exchanging OMP routes. You only lose configuration edits, telemetry dashboards, and API provisioning.' }
    ],
    architectureDetails: [
      { term: 'Compute & Storage IOPS Sizing', title: 'Compute & Storage IOPS Sizing', detail: 'Match official Cisco Sizing Guidelines per node count (e.g., 16-32 vCPU, 64-128 GB RAM, SSD-backed `/opt/data` partition with high IOPS for Elasticsearch/Statistics DB). Under-provisioned disk IOPS is the #1 cause of cluster instability.' },
      { term: 'Dedicated Cluster Interface', title: 'Dedicated Cluster Interface', detail: 'Isolate intra-cluster traffic (`eth1` or `eth2` dedicated non-VPN-0 interface) from user/WAN management traffic so heavy API calls or DDoS probes never starve Kafka/Neo4j heartbeat synchronization.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'All 3 Manager nodes must run the **exact same software version** before forming a cluster. **Risk:** Stretching a 3-node cluster across high-latency (>100ms) transatlantic links causes constant database split-brain and silent config-DB corruption.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before adding or replacing a cluster node, always take an off-box Configuration DB backup. If a single node enters unrecoverable split-brain, isolate it from the cluster network, remove it cleanly via Cluster Management, redeploy a fresh OVA at identical version, and re-join.' }
    ],
    cliConfigs: [
      {
        title: 'Manager Cluster Health & Quorum Check (Simulated evidence)',
        label: 'Manager Cluster Health & Quorum Check (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Manager CLI — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show cluster status
! Node 1 (10.100.1.11)  Role: Primary   Status: REACHABLE  Sync: READY
! Node 2 (10.100.1.12)  Role: Secondary Status: REACHABLE  Sync: READY
! Node 3 (10.100.1.13)  Role: Secondary Status: REACHABLE  Sync: READY

request nms all status | include running|up
! Expected: configuration-db, messaging-server, statistics-db ALL running`
      },
      {
        title: 'Check Disk Space & Cluster RTT Baseline (Simulated evidence)',
        label: 'Check Disk Space & Cluster RTT Baseline (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Manager vshell — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
vshell
df -h /opt/data
# Expected: < 70% utilization on SSD-backed /opt/data
ping -c 5 10.100.1.12
# Expected: 0% packet loss, avg RTT < 5ms (campus/metro) or < 50ms (regional)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show cluster status` confirms all 3 nodes (`10.100.1.11-13`) REACHABLE and READY. All NMS microservices (`configuration-db`, `messaging-server`, `statistics-db`) report `running`, and `/opt/data` remains under 70% utilization.',
    troubleshooting: [
      {
        symptom: 'Manager UI becomes read-only and returns "Cluster does not have quorum" errors',
        causes: ['Two of three nodes lost connectivity due to L2/L3 network partition, VM host outage, or firewall drop.', 'Disk space reached >95% on `/opt/data`, crashing Elasticsearch/Neo4j services.'],
        resolution: ['Restore network connectivity between nodes on the dedicated cluster interface (TCP ports for Kafka/Neo4j/ES).', 'Inspect `show cluster status` and `df -h /opt/data`; clear stale logs or expand storage only per Cisco TAC procedure.']
      },
      {
        symptom: 'Configuration pushes hang indefinitely or fail to sync to secondary nodes',
        causes: ['High disk IOPS latency causing Kafka consumer lag or Neo4j timeouts.', 'Clock drift (NTP out of sync) across the 3 Manager VMs.'],
        resolution: ['Verify NTP sync (`show ntp associations`) across all 3 nodes—keep drift <50ms.', 'Check `request nms configuration-db status` and disk `iostat` inside vshell; move `/opt/data` to NVMe/SSD tier if saturated.']
      }
    ],
    interviewQA: [
      { q: 'Why can a Catalyst SD-WAN Manager cluster never be deployed with 2 nodes?', a: 'B1-B2: With 2 nodes, losing one breaks the majority needed to agree on changes. Senior Detail: Quorum requires `floor(N/2) + 1`. For N=2, quorum is 2 (zero fault tolerance); losing either node makes the cluster read-only and risks split-brain if only the inter-node link drops. Always deploy 1 (lab/small), 3 (standard enterprise HA), or 6 (massive scale).', difficulty: 'Senior' },
      { q: 'If all 3 Manager nodes crash simultaneously, does branch-to-branch traffic go down?', a: 'B1-B2: No, user traffic keeps running; you only lose management and dashboards. Senior Detail: Manager is purely the management plane. Existing IPsec/BFD tunnels remain up on the data plane, and Controllers (vSmart) continue exchanging OMP routes across the control plane. Only config pushes, cert renewals, and GUI/API visibility pause until Manager is restored.', difficulty: 'Senior' },
      { q: 'What is the #1 infrastructure bottleneck that breaks healthy Manager clusters in production?', a: 'B1-B2: Slow hard drives on the virtual machine host. Senior Detail: Telemetry ingestion from hundreds of routers hammers Elasticsearch/OpenSearch and Kafka continuously. Running `/opt/data` on spinning disks or over-subscribed SAN storage spikes I/O wait, causing cluster heartbeat timeouts and spontaneous node ejections.', difficulty: 'Principal' },
      { q: 'Should you stretch a 3-node Manager cluster across US, Europe, and Asia?', a: 'B1-B2: No, the delay between continents is too high for a tight cluster. Senior Detail: Inter-cluster database sync requires low RTT (<50ms ideal, <100ms hard max). Transatlantic/transpacific links cause constant quorum flaps. Instead, place the 3-node cluster within two nearby AZs/data centers inside one region and maintain automated off-box backups for cold/warm DR in a second continent.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Size & Validate a 3-Node Manager Cluster Blueprint',
      objectives: ['Calculate vCPU, RAM, and SSD IOPS for 500 SD-WAN edges.', 'Verify dedicated cluster network and firewall port matrix.', 'Document recovery sequence for single-node failure.'],
      steps: ['Map 3 Manager nodes (`10.100.1.11-13`) across 2 local AZs with dedicated `eth1` cluster subnet.', 'Record NTP stratum sources and verify <50ms RTT SLA.', 'Write a 5-step runbook for removing a failed node and re-joining a fresh OVA replacement.']
    },
    references: [REFS.sdwanCluster, REFS.sdwanCompat, REFS.sdwanBackup]
  });

  // 9. sdwan5d1-ha-controller-dr
  addTopic(cisco, CAT, SUB_MRF, {
    id: 'sdwan5d1-ha-controller-dr',
    title: 'Control Plane Disaster Recovery: Geo-Redundant Controllers & Restore Runbooks',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect geo-redundant SD-WAN Controllers (vSmart) and Validators (vBond) across multiple cloud regions or data centers with deterministic DR runbooks for full regional loss.',
    tags: ['DR', 'Disaster Recovery', 'vSmart', 'vBond', 'Geo-Redundancy', 'Control Plane'],
    overview: 'Unlike the tightly coupled Manager cluster, **Controllers (vSmart)** and **Validators (vBond)** are lightweight, stateless-friendly control planes that thrive when **geo-distributed** across continents or separate cloud regions (e.g., AWS `us-east-1` + `eu-central-1` or dual on-prem DCs). Combined with FQDN-based DNS resolution for Validators, losing an entire cloud region does not disrupt branch overlay stability.',
    keyConcepts: [
      { term: 'Validator (vBond) DNS Round-Robin', detail: 'Point all edge devices at a single public **FQDN** (e.g., `vbond.corp-sdwan.example`) backed by multiple A-records spanning geo-redundant Validator IPs. If one region disappears, branches retry the next IP automatically during onboarding or control re-registration.' },
      { term: 'Controller (vSmart) Dual-Homing', detail: 'Each edge router maintains simultaneous DTLS/TLS control connections to **at least two Controllers** (`max-control-connections`), ideally placed in different regions or failure domains. Losing one Controller triggers zero data-plane interruption.' },
      { term: 'RTO vs RPO Separation', detail: 'Because existing OMP routes remain cached during Controller outages (graceful restart timer), **Control Plane RTO** for a regional loss is effectively 0 seconds (surviving Controllers take over). Manager restore RPO depends on your automated off-box backup cadence (daily/hourly).' }
    ],
    architectureDetails: [
      { term: 'Graceful Restart Timer Tuning', title: 'Graceful Restart Timer Tuning', detail: 'Edges cache OMP routes during simultaneous loss of all Controllers for the `omp graceful-restart-timer` duration (default 12 hours, configurable up to 7 days). This "headless mode" buys critical hours for DR restoration.' },
      { term: 'Certificate & Root CA Escrow', title: 'Certificate & Root CA Escrow', detail: 'Store your Enterprise Root CA private key, signed controller certs, and encrypted Manager backups inside an offline/immutable vault (separate from the primary cloud account or DC) so you can rebuild controllers even after ransomware or total account loss.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Always deploy Controllers in pairs across independent fault domains (different AWS regions, Azure regions, or power grids). **Risk:** Letting the Enterprise Root CA certificate expire bricks all DTLS/TLS control connections simultaneously across the globe.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'During DR failover testing, never delete the primary region DNS records until the secondary region Manager/Controllers pass full control-connection and test-branch onboarding checks. Keep TTL low (60-300s) on the Validator FQDN.' }
    ],
    cliConfigs: [
      {
        title: 'Verify Dual-Region Controller Connections on Edge (Simulated evidence)',
        label: 'Verify Dual-Region Controller Connections on Edge (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show sdwan control connections | include vsmart|vbond
! PEER-TYPE  SYSTEM-IP     PUB-IP         STATE
! vsmart     10.100.2.11   192.0.2.21     up     (Region US-East)
! vsmart     10.100.3.11   198.51.100.21  up     (Region EU-Central)
! vbond      0.0.0.0       192.0.2.31     up`
      },
      {
        title: 'Verify OMP Graceful Restart & Cert Expiry Dates (Simulated evidence)',
        label: 'Verify OMP Graceful Restart & Cert Expiry Dates (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show sdwan omp summary | include graceful
! graceful-restart: enabled  timer: 43200s (12 hours)
show sdwan certificate installed | include Validity|Not After
! Not After: Dec 19 23:59:59 2030 GMT`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Edge maintains active DTLS control connections to two geo-redundant Controllers (`10.100.2.11` US-East and `10.100.3.11` EU-Central). OMP Graceful Restart is enabled (43,200s / 12h), and certificate validity extends past 2030.',
    troubleshooting: [
      {
        symptom: 'Edge router connects to surviving Controller but fails to re-onboard after reboot during regional outage',
        causes: ['Validator FQDN resolves only to the failed region’s IP (no multi-A DNS record or health-checked failover).', 'Firewall in the secondary region missing UDP 12346/12446 DTLS allow rules.'],
        resolution: ['Verify `nslookup vbond.corp-sdwan.example` returns all live Validator public IPs.', 'Check secondary region security groups/firewalls and Validator `show orchestrator connections`.']
      },
      {
        symptom: 'All routers simultaneously drop control connections following a planned CA rotation',
        causes: ['Root CA cert chain pushed to Controllers/Validators before all Edges finished syncing the new Root CA.', 'Expired leaf certificate on a Controller or Validator.'],
        resolution: ['Always follow additive dual-CA overlap: append new Root CA alongside old Root CA globally before signing new leaf certs.', 'Monitor certificate expiry with automated alerts at 90, 60, and 30 days remaining.']
      }
    ],
    interviewQA: [
      { q: 'Why are Controllers (vSmart) and Validators (vBond) easy to geo-distribute while Manager clusters are not?', a: 'B1-B2: Controllers and Validators do not replicate big heavy databases between each other every second. Senior Detail: vSmart and vBond operate independently in active/active peering—each edge builds separate DTLS control tunnels to multiple nodes. Unlike Manager’s Neo4j/Kafka/Elasticsearch cluster (which requires <50ms RTT), vSmart and vBond tolerate cross-continent latency effortlessly.', difficulty: 'Senior' },
      { q: 'What is "headless mode" in Catalyst SD-WAN and how long does it protect the network?', a: 'B1-B2: It lets routers keep forwarding traffic using cached routes even if every Controller disappears. Senior Detail: Powered by OMP Graceful Restart (`graceful-restart-timer`, default 12 hours, configurable up to 7 days), edges retain last-known OMP routes and TLOCs while existing IPsec/BFD tunnels remain live—buying time to rebuild Controllers from DR backups.', difficulty: 'Senior' },
      { q: 'Why should your Validator (vBond) configuration always use an FQDN instead of a hardcoded IP address?', a: 'B1-B2: Because a domain name can point to multiple backup Validators if one region fails. Senior Detail: Hardcoding one Validator IP creates a single point of failure for onboarding, RMA replacements, and NAT-relearn events. Using a low-TTL FQDN returning multiple geographically diverse A-records enables automatic client-side failover.', difficulty: 'Principal' },
      { q: 'What must be stored outside your primary cloud account to survive a catastrophic ransomware or account-deletion event?', a: 'B1-B2: Your encryption keys, certificates, and clean configuration backups. Senior Detail: Keep immutable off-site backups of the Manager Configuration DB, Enterprise Root CA private key + chain, serial file (`vedge.csv`), and device bootstrap credentials in a separate air-gapped vault or secondary cloud account with MFA-protected deletion locks.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Draft a Geo-Redundant Control Plane DR Runbook',
      objectives: ['Map dual-region Validator/Controller placement.', 'Document OMP Graceful Restart & DNS TTL settings.', 'Write a 6-step DR restore checklist for full Region A loss.'],
      steps: ['Place 2 Validators and 2 Controllers across Region A (`192.0.2.x`) and Region B (`198.51.100.x`).', 'Set DNS TTL to 120s for `vbond.corp-sdwan.example` pointing to both regions.', 'Define exact alert thresholds for cert expiry (90/60/30 days) and control-connection loss.']
    },
    references: [REFS.sdwanBackup, REFS.sdwanCvd, REFS.rfc5737]
  });

  // 10. sdwan5d1-ha-branch-dual-edge
  addTopic(cisco, CAT, SUB_MRF, {
    id: 'sdwan5d1-ha-branch-dual-edge',
    title: 'Dual-Edge Branch Redundancy: VRRP, TLOC Extension & Core Switch Integration',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Eliminate single points of failure at critical branches by combining dual Catalyst 8000 edges with VRRP first-hop redundancy, TLOC Extension cross-links, and clean Layer 3 core switch routing.',
    tags: ['Dual-Edge', 'Branch HA', 'VRRP', 'TLOC Extension', 'OSPF', 'BGP'],
    overview: 'A single SD-WAN router at a large branch leaves every user vulnerable to hardware or power failure—even with two ISP circuits. The gold-standard **Dual-Edge Branch** pairs two routers (Edge-A and Edge-B), each terminating one ISP directly, interconnected via a **TLOC Extension** link so *both* routers can reach *both* ISPs, while serving the LAN via **VRRP** (simple sites) or **eBGP/OSPF** to a redundant core switch stack (large sites).',
    keyConcepts: [
      { term: 'TLOC Extension Mechanics', detail: 'Edge-A extends its ISP-1 transport across a dedicated direct L3 link (or isolated VLAN) to Edge-B, and Edge-B extends ISP-2 back to Edge-A. Even if Edge-A dies, Edge-B still keeps full access to ISP-2 (and if ISP-1 dies, Edge-A still forwards via Edge-B’s ISP-2).' },
      { term: 'VRRP vs Core Dynamic Routing', detail: 'Small/medium branches run **VRRP** (RFC 5798) with OMP tracking directly on LAN SVIs (`10.10.20.1` VIP). Large campuses replace VRRP with **eBGP or OSPF** between both edges and the L3 core stack for faster ECMP load sharing and cleaner route redistribution.' },
      { term: 'Sub-Second Failover & Tracking', detail: 'Pair VRRP with **OMP/BFD tracking** (`track-omp`) so if an edge loses all WAN transports and OMP connectivity while still powered on, it lowers VRRP priority and forces seamless failover to the surviving peer.' }
    ],
    architectureDetails: [
      { term: 'Symmetric Forwarding & Statefulness', title: 'Symmetric Forwarding & Statefulness', detail: 'When using onboard stateful ZBFW/IPS on dual edges, asymmetric forwarding (inbound via Edge-A, outbound via Edge-B) drops TCP sessions! Ensure VRRP active master aligns with preferred OMP/BGP inbound preference.' },
      { term: 'TLOC Extension MTU & NAT', title: 'TLOC Extension MTU & NAT', detail: 'Use a dedicated `/30` or `/31` subnet per TLOC extension direction. Remember that ISP-facing interfaces require **NAT enabled** on the router owning the physical ISP link if using private extension IPs.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Both branch edges must terminate into **separate UPS/PDUs** and separate switch stack members. **Risk:** Forgetting `track-omp` causes a "blackhole active" router where LAN users still send packets to an isolated edge with zero WAN tunnels.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before changing VRRP priorities or TLOC Extension addressing, maintain console/OOB access to both edges. If TLOC Extension fails, shut the extension interface to immediately restore independent single-ISP operation on each edge.' }
    ],
    cliConfigs: [
      {
        title: 'Dual-Edge VRRP with OMP Tracking (Simulated evidence)',
        label: 'Dual-Edge VRRP with OMP Tracking (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Edge-A Primary) — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
vpn 10
 interface GigabitEthernet0/0/2
  ip address 10.10.20.2 255.255.255.0
  vrrp 10 address-family ipv4
   address 10.10.20.1 primary
   priority 110
   preempt delay minimum 60
   track-omp
   timers advertise 1000
  !
 !`
      },
      {
        title: 'Verify VRRP & TLOC Extension Tunnel State (Simulated evidence)',
        label: 'Verify VRRP & TLOC Extension Tunnel State (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show vrrp brief
! Interface     Grp Pri Time  Own Pre State   Master addr     Group addr
! Gi0/0/2       10  110 3570   N   Y  Master  10.10.20.2      10.10.20.1
show sdwan bfd sessions | include biz-internet|mpls
! Expected: Both biz-internet (direct) and mpls (via TLOC-ext) UP`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vrrp brief` reports Edge-A (`10.10.20.2`, priority 110) as `Master` for VIP `10.10.20.1` with `track-omp` active. `show sdwan bfd sessions` confirms both local `biz-internet` and TLOC-extended `mpls` transports are UP.',
    troubleshooting: [
      {
        symptom: 'TLOC Extension BGP/IPsec tunnels stay stuck in Down/Init on the peer router',
        causes: ['Missing NAT overload or static default route on the TLOC-extension owner edge.', 'Extension link VLAN blocked or MTU clipped on intermediate switch trunk.'],
        resolution: ['Verify ping across the `/30` TLOC-extension link between Edge-A and Edge-B first.', 'Confirm `tloc-extension <wan-interface>` points to the exact active WAN interface name and check NAT translations.']
      },
      {
        symptom: 'Asymmetric routing drops VoIP/HTTPS sessions during dual-edge active/standby failover',
        causes: ['Edge-A is VRRP Master for outbound LAN traffic, while remote hubs send return traffic to Edge-B due to equal OMP preference.', 'VRRP `preempt` flapping rapidly on intermittent ISP brownouts.'],
        resolution: ['Align higher OMP preference on Edge-A so inbound return flows match the VRRP Master.', 'Set `preempt delay minimum 60` (or disable preempt on flaky circuits) to stabilize failover.']
      }
    ],
    interviewQA: [
      { q: 'Why do you add a TLOC Extension link between two branch SD-WAN routers?', a: 'B1-B2: It lets each router use the other router’s ISP circuit if its own circuit fails. Senior Detail: Without TLOC Extension, losing ISP-1 on Edge-A forces a full VRRP failover to Edge-B and leaves Edge-A unable to reach MPLS/ISP-2. TLOC Extension shares transports across a dedicated L3 cross-link, maximizing path diversity and eliminating double-failure outages.', difficulty: 'Senior' },
      { q: 'What happens to a dual-edge branch if VRRP is configured WITHOUT `track-omp`?', a: 'B1-B2: If the main router loses all its internet links, users keep sending traffic to it and lose connectivity. Senior Detail: Because the LAN interface stays physically UP, VRRP never triggers failover. Enabling `track-omp` decrements VRRP priority the moment WAN/OMP control sessions drop, immediately promoting Edge-B to Master.', difficulty: 'Senior' },
      { q: 'When should a large branch switch from VRRP to BGP/OSPF toward the LAN core switch?', a: 'B1-B2: When the branch has multiple Layer 3 core switches, lots of VLANs, or needs true active/active load sharing. Senior Detail: VRRP keeps one router idle as standby and couples SD-WAN tightly to individual SVIs. Dynamic eBGP/OSPF peering between both edges and the core stack decouples VLAN scaling, enables ECMP utilization, and simplifies multi-VRF campus integration.', difficulty: 'Principal' },
      { q: 'Why does asymmetric routing break stateful firewalls on dual-edge branches?', a: 'B1-B2: The firewall on Router A sees the request, but the reply comes back through Router B which drops it. Senior Detail: Unless edges run stateful session-sync clustering, return TCP SYN-ACKs arriving on the standby router lack a state table entry and are dropped. Align VRRP Master priority with OMP inbound route preference to force symmetric flow pinning.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Design a Dual-Edge Branch with TLOC Extension',
      objectives: ['Allocate `/30` TLOC Extension links for dual transports.', 'Configure VRRP with `track-omp` and safe preemption delay.', 'Define inbound OMP preference matching VRRP Master.'],
      steps: ['Map Edge-A (`10.10.20.2`, ISP-1) and Edge-B (`10.10.20.3`, ISP-2) with VIP `10.10.20.1`.', 'Assign TLOC Extension subnet `172.16.1.0/30` (ISP-1 ext) and `172.16.1.4/30` (ISP-2 ext).', 'Verify failover behavior when unplugging Edge-A WAN, Edge-A LAN, and Edge-A power sequentially.']
    },
    references: [REFS.sdwanCvd, REFS.sdwanSystems, REFS.rfc5798]
  });

  // 11. sdwan5d1-ha-graceful-maintenance
  addTopic(cisco, CAT, SUB_MRF, {
    id: 'sdwan5d1-ha-graceful-maintenance',
    title: 'Graceful Maintenance & Drain Procedures: Zero-Impact Router Replacement',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Execute zero-impact maintenance, OS upgrades, and hardware swaps on dual-edge hubs, Border routers, and branch pairs by gracefully draining OMP, BGP, and VRRP traffic prior to taking a node offline.',
    tags: ['Maintenance', 'Traffic Drain', 'Zero-Downtime', 'OMP', 'BGP', 'VRRP'],
    overview: 'Abruptly rebooting an active hub or primary branch router causes TCP resets, dropped voice calls, and several seconds of blackhole loss while peers wait for BFD/hello timers to expire. **Graceful Maintenance (Traffic Drain)** shifts active sessions *before* rebooting by systematically lowering **VRRP priority**, prepending/de-preferring **OMP & BGP routes**, waiting for interface PPS counters to settle near zero, and only then performing the reboot or hardware swap.',
    keyConcepts: [
      { term: 'Pre-Drain Baseline Snapshot', detail: 'Capture `show sdwan bfd summary`, `show ip bgp summary`, `show vrrp brief`, and active interface throughput (`show interfaces | include rate`) before touching config so you can verify exact post-maintenance parity.' },
      { term: 'Make-Before-Break Priority Shift', detail: 'Lowering OMP preference (e.g., 100 -> 10), applying BGP AS-path prepend + local-pref reduction, and lowering VRRP priority causes adjacent routers and LAN switches to steer *new and existing flows* smoothly to the peer node with zero packet drops.' },
      { term: 'Drain Verification Gate', detail: 'Never proceed to `reload` until service VPN traffic counters drop below 1-2% of baseline (leaving only keepalive/management chatter), proving zero active business flows remain pinned to the draining router.' }
    ],
    architectureDetails: [
      { term: 'Hub / Border Drain Sequence', title: 'Hub / Border Drain Sequence', detail: 'On dual-homed Hubs or MRF Borders: (1) Deprioritize OMP routes via centralized control policy or local preference, (2) Apply outbound BGP route-map AS-path prepend toward core/LAN, (3) Confirm surviving peer absorbs 100% load without CPU/BW saturation, (4) Reload.' },
      { term: 'Branch Dual-Edge Drain Sequence', title: 'Branch Dual-Edge Drain Sequence', detail: 'On VRRP branches: lower VRRP priority below peer (e.g., 110 -> 90) so Edge-B becomes Master cleanly, pause 30 seconds for ARP/MAC table updates, verify Edge-A LAN traffic rate drops near zero, then reload Edge-A.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Always confirm the **surviving peer has sufficient CPU, memory, and bandwidth headroom** to carry 100% of combined traffic before draining. **Risk:** Draining a hub router during peak backup windows can saturate the surviving hub link.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'After reload finishes and all BFD/OMP/BGP adjacencies stabilize for 5 minutes, restore original OMP/BGP/VRRP preferences slowly. If post-upgrade errors appear, leave traffic safely on the surviving peer and escalate before restoring priority.' }
    ],
    cliConfigs: [
      {
        title: 'Pre-Maintenance Drain Verification Snapshot (Simulated evidence)',
        label: 'Pre-Maintenance Drain Verification Snapshot (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
! Step 1: Record active load before drain
show interfaces GigabitEthernet0/0/2 | include 5 minute
! 5 minute input rate 142000000 bits/sec, output rate 138000000 bits/sec

! Step 2: Drain VRRP & check surviving peer took Master
config-transaction
 vpn 10
  interface GigabitEthernet0/0/2
   vrrp 10 address-family ipv4
    priority 90
 commit
show vrrp brief
! Expected: State = Backup (Master is now 10.10.20.3)`
      },
      {
        title: 'Post-Drain Rate Gate & Reload Readiness (Simulated evidence)',
        label: 'Post-Drain Rate Gate & Reload Readiness (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
! Step 3: Wait 60s, confirm LAN forwarding drained to near-zero
show interfaces GigabitEthernet0/0/2 | include 30 second
! 30 second input rate 12000 bits/sec, output rate 8000 bits/sec
show sdwan bfd summary
! Expected: Ready for reload; zero active production streams`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): After lowering VRRP priority from 110 to 90, the router transitions cleanly to `Backup` and 30-second interface throughput drops from `142 Mbps` to `12 Kbps`, confirming traffic safely shifted to Edge-B before reload.',
    troubleshooting: [
      {
        symptom: 'Interface throughput remains high even after lowering VRRP priority and OMP preference',
        causes: ['Peer router still has higher AS-path/MED or static route pointing back to the draining router.', 'Long-lived TLOC-extension traffic from the peer router is transiting through the draining router’s WAN link.'],
        resolution: ['Check `show ip cef` and top talkers/NetFlow to identify why flows still enter the draining node.', 'Alert change stakeholders before rebooting if TLOC-extension WAN traffic must temporarily drop to single-ISP on the peer.']
      },
      {
        symptom: 'After maintenance, traffic fails to return to the primary router',
        causes: ['VRRP `preempt` disabled or `preempt delay` timer still counting down.', 'Original OMP/BGP preference rollback change missed on one policy stanza.'],
        resolution: ['Diff running config against pre-maintenance backup to verify priority/preference restoration.', 'Verify peer CPU/BW and re-enable normal priority cleanly.']
      }
    ],
    interviewQA: [
      { q: 'Why is gracefully draining traffic better than just rebooting a redundant router during a maintenance window?', a: 'B1-B2: Draining shifts users smoothly beforehand so calls and applications do not drop while waiting for failure timers. Senior Detail: Even sub-second BFD still drops in-flight packets and resets stateful flows. Proactively lowering VRRP/OMP/BGP preference performs a make-before-break shift and lets you verify the surviving peer handles 100% load *before* taking the first router offline.', difficulty: 'Senior' },
      { q: 'What critical check must you run on the surviving hub BEFORE draining the primary hub?', a: 'B1-B2: Make sure the backup hub has enough bandwidth and CPU to carry everyone’s traffic. Senior Detail: Verify peak-hour interface utilization, QFP/CPU load, memory headroom, NAT pool capacity, and firewall session table limits on the surviving peer. If both hubs run at 65% utilization, draining one pushes the other to 130% and causes brownout.', difficulty: 'Senior' },
      { q: 'How do you handle TLOC Extension links during a dual-edge maintenance reboot?', a: 'B1-B2: Warn stakeholders that the branch will briefly run on one ISP while the other router restarts. Senior Detail: Even though VRRP drains LAN traffic to Edge-B, Edge-A physically owns ISP-1. Rebooting Edge-A momentarily drops Edge-B’s TLOC-extended ISP-1 tunnel—leaving the branch protected on ISP-2 alone until Edge-A returns.', difficulty: 'Principal' },
      { q: 'What exact quantitative signal tells you a router is safe to reload?', a: 'B1-B2: Traffic counters on the LAN interface drop almost to zero. Senior Detail: Check `30 second` or `5 minute` input/output rates on service VPN interfaces, confirming >98% of production traffic has moved off, and verify zero unexpected BGP/OMP routes remain advertised solely via the draining node.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Write a Zero-Impact Hub Drain & Restore Checklist',
      objectives: ['Capture pre-drain telemetry baselines.', 'Sequence VRRP/OMP/BGP drain commands safely.', 'Verify post-maintenance restoration gates.'],
      steps: ['List 4 capacity metrics to verify on the surviving peer prior to starting.', 'Write the exact order of operations for draining a dual-edge Border router.', 'Define a 5-minute soak test before restoring original primary priority.']
    },
    references: [REFS.sdwanUpgrade, REFS.sdwanCmdRef, REFS.rfc5798]
  });

  // 12. sdwan5d1-ha-backup-restore-test
  addTopic(cisco, CAT, SUB_MRF, {
    id: 'sdwan5d1-ha-backup-restore-test',
    title: 'Configuration Database Backup, Encryption Keys & Periodic DR Drill Verification',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Establish automated, immutable Configuration Database backups for Catalyst SD-WAN Manager, safeguard Root CA encryption keys, and execute periodic tabletop/sandbox DR restore drills to prove real recovery capability.',
    tags: ['Backup', 'Restore', 'DR Drill', 'Configuration DB', 'Root CA', 'Compliance'],
    overview: 'An untested backup is just hope. Catalyst SD-WAN **Configuration Database (Neo4j) backups** capture all templates, policies, device mappings, and metadata—but exclude historical telemetry statistics and require separate escrow of **encryption keys, Enterprise Root CA private keys, and serial/bootstrap files**. Mature network teams automate daily off-box transfers and run **semi-annual restore drills** into an isolated lab Manager VM to validate RTO.',
    keyConcepts: [
      { term: 'Config DB vs Full Statistics', detail: 'Use `request nms configuration-db backup` for compact, fast daily backups (hundreds of MB) covering 100% of templates, policies, and inventory. Do *not* routinely back up massive Elasticsearch statistics DBs unless compliance mandates years of raw flow history.' },
      { term: 'Companion Recovery Artifacts', detail: 'A Manager Config DB backup alone cannot re-establish trust if keys are lost. Always pair backups with: Enterprise Root CA key/cert, Smart Account `vedge.csv` serial file, controller running-config text backups, and IaC/Terraform Git repo state.' },
      { term: 'Version-Matched Restore Rule', detail: 'Manager Config DB backups must be restored onto a fresh Manager OVA running the **exact same major/minor/patch version** that generated the backup. Always archive the corresponding `.ova`/`.qcow2` golden image alongside the backup.' }
    ],
    architectureDetails: [
      { term: '3-2-1 Backup Architecture', title: '3-2-1 Backup Architecture', detail: 'Store 3 copies of backups, on 2 different storage media/accounts, with 1 copy **immutable and off-site** (e.g., S3 Object Lock or offline encrypted vault) protected against accidental deletion or ransomware.' },
      { term: 'Automated Cron / API Scheduling', title: 'Automated Cron / API Scheduling', detail: 'Automate nightly backups via secure SFTP/SCP push using Python/Ansible calling Manager REST API or `vshell` cron, logging checksum (`sha256sum`) verification and alerting on missed backups >26 hours.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never store backup encryption passphrases inside the same repository or bucket as the backup archives. **Risk:** Restoring a DR lab Manager accidentally connected to production WAN/Internet can conflict with live Controllers and overwrite device templates!' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Run DR restore drills exclusively inside an **air-gapped lab VLAN** with zero routing toward production Validators or Edges. Record exact restore start/end timestamps to report verified RTO/RPO to leadership.' }
    ],
    cliConfigs: [
      {
        title: 'Manager Configuration DB Backup & Integrity Check (Simulated evidence)',
        label: 'Manager Configuration DB Backup & Integrity Check (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Manager CLI — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
request nms configuration-db backup path /home/admin/sdwan_cfg_2026-12-19
! Backup successfully created: /home/admin/sdwan_cfg_2026-12-19.tar.gz

vshell
sha256sum /home/admin/sdwan_cfg_2026-12-19.tar.gz
# Verify archive is non-empty and readable before off-box transfer
tar -tzf /home/admin/sdwan_cfg_2026-12-19.tar.gz | head -n 5`
      },
      {
        title: 'Isolated Lab Restore Procedure (Simulated evidence)',
        label: 'Isolated Lab Restore Procedure (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Manager CLI (Air-Gapped DR Lab) — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
! Execute ONLY inside air-gapped DR VLAN matching exact Manager version
request nms configuration-db restore path /home/admin/sdwan_cfg_2026-12-19.tar.gz
! Restart NMS services after successful restore confirmation
request nms all restart
show cluster status`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `request nms configuration-db backup` generates a valid `.tar.gz` archive verified via `sha256sum`. Inside an air-gapped DR lab VM of the identical version, `restore` + `request nms all restart` brings up all policies and device templates intact.',
    troubleshooting: [
      {
        symptom: 'DR restore command fails immediately with "version mismatch" or schema error',
        causes: ['Target lab Manager OVA is a newer or older software patch than the production backup source.', 'Backup archive truncated during SFTP transfer or insufficient disk space in `/opt/data`.'],
        resolution: ['Deploy the exact archived `.ova` version matching the backup timestamp.', 'Validate `sha256sum` integrity and confirm free space on `/opt/data` exceeds 3x the archive size before restoring.']
      },
      {
        symptom: 'After DR restore, Manager UI opens but shows empty templates or broken credentials',
        causes: ['Browser cache stale or NMS services (`configuration-db` / `application-server`) still initializing after restore.', 'Restore executed against a live cluster without clearing secondary nodes first.'],
        resolution: ['Verify `request nms all status` shows every service running for at least 5 minutes.', 'Always restore to a single fresh node first, verify data integrity, then re-join clean secondary nodes to build a 3-node cluster.']
      }
    ],
    interviewQA: [
      { q: 'What is the difference between backing up the Configuration DB versus backing up the Statistics DB?', a: 'B1-B2: Config DB saves all your settings and policies in a small file; Statistics DB holds huge historical graphs. Senior Detail: `request nms configuration-db backup` backs up Neo4j (templates, policies, inventory, users) in minutes and is essential for DR. Backing up raw Elasticsearch/OpenSearch flow telemetry inflates archive sizes to hundreds of GB and slows RTO unnecessarily.', difficulty: 'Senior' },
      { q: 'Why must you archive the Manager OVA image alongside your nightly Config DB backups?', a: 'B1-B2: You can only restore a backup onto the exact same software version that created it. Senior Detail: Database schemas change across Catalyst SD-WAN releases. If production runs 20.12.3 and you lose Manager, restoring a 20.12.3 backup onto a freshly downloaded 20.15.1 OVA fails. Keeping the matching golden image guarantees deterministic recovery.', difficulty: 'Senior' },
      { q: 'What is the biggest danger when testing a Manager backup restore in a lab?', a: 'B1-B2: Accidentally letting the test Manager talk to the real live network. Senior Detail: A restored DR Manager contains production IPs, certificates, and device templates. If placed on a routed VLAN, it can attempt control connections, trigger template drift warnings, or collide with live IPs. Always run drills inside a strictly air-gapped VLAN with NAT/internet blocked.', difficulty: 'Principal' },
      { q: 'What companion artifacts besides the Config DB must be escrowed for a full catastrophic rebuild?', a: 'B1-B2: Certificates, router serial numbers, encryption passwords, and Git configs. Senior Detail: Pair Config DB backups with the Enterprise Root CA private key + trust chain, Smart Account `vedge.csv` serial file, plain-text controller configs, Terraform/Ansible state repos, and sealed backup decryption keys stored separately under MFA/Object Lock.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Schedule & Verify a Semi-Annual SD-WAN DR Drill',
      objectives: ['Design a 3-2-1 backup storage workflow with SHA-256 verification.', 'List all mandatory companion artifacts outside Neo4j.', 'Define measurable RTO/RPO pass/fail criteria for the drill.'],
      steps: ['Create a folder inventory listing Config DB, Root CA key, `vedge.csv`, golden OVA, and Git repo URL.', 'Write the air-gapped lab isolation checklist confirming zero connectivity to production Validators.', 'Record simulated restore steps and time-to-GUI-login target (e.g., RTO <= 2 hours).']
    },
    references: [REFS.sdwanBackup, REFS.sdwanCluster, REFS.sdwanApi]
  });


  // =========================================================================
  // SUBCATEGORY 2: sdwan-ops-auto-career (13 topics)
  // =========================================================================

  // 13. sdwan5d1-ops-show-sdwan-matrix
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sdwan5d1-ops-show-sdwan-matrix',
    title: 'Day-2 CLI Triage Matrix: Essential `show sdwan` Commands by Plane & Fault',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Build a repeatable plane-by-plane troubleshooting matrix mapping every Catalyst SD-WAN symptom directly to the exact `show sdwan` diagnostic commands across Underlay, Control, Data, OMP, and Policy planes.',
    tags: ['Troubleshooting', 'CLI', 'show sdwan', 'Day-2', 'Triage', 'OMP', 'BFD'],
    overview: 'During high-pressure WAN outages, jumping randomly between GUI dashboards wastes precious minutes. Senior Catalyst SD-WAN engineers triage faults bottom-up across **five distinct planes**: (1) **Underlay/Transport** (links, IPs, NAT, DNS), (2) **Control Plane** (DTLS/TLS to vBond/vSmart/vManage), (3) **OMP Plane** (prefixes, TLOCs, services), (4) **Data Plane** (IPsec, BFD, AAR), and (5) **Policy/Application Plane** (DPI, DIA, ZBFW).',
    keyConcepts: [
      { term: 'Bottom-Up Plane Isolation', detail: 'Never debug OMP routes if Control Connections are down; never debug AAR steering if BFD sessions are flapping. Isolate the lowest failing plane first to identify the root cause inside 5 minutes.' },
      { term: 'Error Reason Codes', detail: '`show sdwan control connections-history` exposes exact root-cause failure codes (`BID_NO_RESP`, `CERT_EXPIRED`, `SYS_IP_DUP`, `ERR_NAT_FAIL`, `ERR_AUTH`), turning vague "disconnected" alerts into actionable tickets.' },
      { term: 'Edge vs Controller Perspective', detail: 'Always compare the *Edge* view (`show sdwan omp routes`) against the *Controller (vSmart)* view (`show omp routes`) when routes exist on one site yet mysteriously vanish at remote branches.' }
    ],
    architectureDetails: [
      { term: '5-Plane Command Mapping', title: '5-Plane Command Mapping', detail: 'Underlay: `show ip interface brief`, `ping vrf 0`. Control: `show sdwan control connections`, `connections-history`. OMP: `show sdwan omp peers`, `omp tlocs`, `omp routes`. Data: `show sdwan bfd sessions`, `ipsec outbound-connections`. Policy: `show sdwan policy from-vsmart`, `app-route stats`.' },
      { term: 'Fast Diffing on Redirected CLI', title: 'Fast Diffing on Redirected CLI', detail: 'Use IOS-XE pipe filters (`| include`, `| exclude`, `| count`) and `show sdwan running-config` on busy hubs with thousands of routes to prevent terminal floods from masking the exact failing peer.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Prefer read-only `show` commands before enabling debugs. **Risk:** Running unconstrained `debug` commands on high-throughput Catalyst 8500 hubs spikes CPU and can drop BFD keepalives, worsening an active incident.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Read-only triage carries zero rollback risk. If collecting `admin-tech` (`request platform software sdwan admin-tech`) during an incident, store it on local bootflash/off-box immediately so TAC can correlate logs post-recovery.' }
    ],
    cliConfigs: [
      {
        title: '5-Plane Rapid Health Check Cheat Sheet (Simulated evidence)',
        label: '5-Plane Rapid Health Check Cheat Sheet (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
! 1. Underlay & Control
show sdwan control local-properties | include system-ip|site-id|organization|certificate
show sdwan control connections | include PEER|vmanage|vsmart|vbond
show sdwan control connections-history | include ERR|DOWN|BID

! 2. OMP & Data Plane
show sdwan omp summary
show sdwan bfd summary
show sdwan ipsec outbound-connections | count ^10\.`
      },
      {
        title: 'Policy & Application-Aware Routing Triage (Simulated evidence)',
        label: 'Policy & Application-Aware Routing Triage (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show sdwan policy from-vsmart | include sequence|sla-class|preferred-color
show sdwan app-route stats summary
show sdwan tunnel statistics | include LOSS|LATENCY|JITTER`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Engineers walk sequentially through Control (`up`), OMP (`established`), BFD (`up` across expected transports), IPsec (outbound SA count matching peers), and `app-route stats` (verifying loss/latency/jitter SLA compliance).',
    troubleshooting: [
      {
        symptom: '`show sdwan control connections` shows Validator `connect` / `BID_NO_RESP` continuously',
        causes: ['Upstream ISP/firewall blocking UDP 12346-12446 DTLS ports.', 'Incorrect `organization-name`, stale DNS record, or missing default route in VPN 0.'],
        resolution: ['Verify `ping` and `traceroute` in VPN 0 to the Validator public IP.', 'Inspect `show sdwan control connections-history` and firewall session logs for UDP 12346 drops.']
      },
      {
        symptom: 'Control connections and OMP are UP, yet branches cannot pass data traffic to each other',
        causes: ['Symmetric NAT / firewall blocking IPsec data plane (UDP 12346/4500) despite allowing control plane.', 'BFD sessions down between branches due to MTU blackhole or asymmetric WAN routing.'],
        resolution: ['Run `show sdwan bfd sessions` and `show sdwan ipsec outbound-connections` to verify data-plane SAs.', 'Test DF-bit ping (`ping 192.0.2.2 size 1400 df-bit`) across transport interfaces to detect MTU clipping.']
      }
    ],
    interviewQA: [
      { q: 'What exact 5-plane order do you follow when troubleshooting a down SD-WAN branch?', a: 'B1-B2: Start at the bottom with internet/IP, then controller connections, routes, tunnels, and finally policies. Senior Detail: Walk strictly bottom-up: (1) Underlay/VPN 0 reachability/NAT, (2) Control Plane DTLS/TLS (`control connections`), (3) OMP (`omp peers`/`routes`), (4) Data Plane (`bfd sessions`/`ipsec`), and (5) Policy/AAR (`policy from-vsmart`/`app-route stats`). Stopping at the first broken plane cuts MTTR dramatically.', difficulty: 'Senior' },
      { q: 'Which single command reveals the exact reason a router stopped connecting to Controllers?', a: 'B1-B2: `show sdwan control connections-history` shows why the last connection dropped. Senior Detail: Unlike live connection tables (which only show current `up`/`connect` states), `connections-history` preserves timestamps and exact failure enums such as `CERT_EXPIRED`, `SYS_IP_DUP`, `ERR_NAT_FAIL`, or `BID_NO_RESP`.', difficulty: 'Senior' },
      { q: 'How can a branch have healthy Control Plane connections to vSmart while passing ZERO user traffic?', a: 'B1-B2: The control connection works, but the actual encrypted data tunnel between branches is blocked. Senior Detail: Control connections run DTLS/TLS only to Controllers/Validators. Data-plane IPsec tunnels form directly peer-to-peer between branch TLOCs (often traversing different NAT bindings or ISP firewalls). Checking `show sdwan bfd sessions` and `ipsec outbound-connections` catches data-plane blocks immediately.', difficulty: 'Principal' },
      { q: 'Why do senior engineers avoid running raw `debug` commands on production Catalyst 8500 hubs?', a: 'B1-B2: Debugs can overload the router CPU and knock down healthy tunnels. Senior Detail: High-speed hubs process tens of thousands of packets per second. Unfiltered `debug` output floods the control-plane CPU and console buffers, stalling BFD/OMP timers. Use targeted `show` filters, `packet-trace`, and QFP counters instead.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Create a 1-Page NOC Triage Playbook',
      objectives: ['Map 5 common outage symptoms to exact `show sdwan` commands.', 'Document 6 `connections-history` error codes and fixes.', 'Define escalation criteria to Cisco TAC with `admin-tech`.'],
      steps: ['Build a table with columns: Plane, Symptom, Primary CLI Command, Healthy Output Indicator.', 'Map `CERT_EXPIRED`, `SYS_IP_DUP`, `ORG_MISMATCH`, and `BID_NO_RESP` to remediation steps.', 'Practice reading simulated outputs without jumping to GUI guesswork.']
    },
    references: [REFS.sdwanCmdRef, REFS.sdwanCvd]
  });

  // 14. sdwan5d1-ops-packet-trace-fia
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sdwan5d1-ops-packet-trace-fia',
    title: 'Packet Forwarding Diagnostics: `show platform hardware qfp`, `packet-trace` & FIA Drop Reasons',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Diagnose silent data-plane packet drops on IOS-XE Catalyst 8000 SD-WAN routers with surgical precision using QFP drop counters, conditional `debug platform packet-trace`, and Feature Invocation Array (FIA) inspection.',
    tags: ['QFP', 'packet-trace', 'FIA', 'IOS-XE', 'Data Plane', 'Drop Analysis'],
    overview: 'When routes look valid and BFD is UP, yet specific application packets vanish inside a Catalyst 8000 router, standard `show ip route` cannot tell you *why* the forwarding ASIC dropped the packet. IOS-XE’s **Quantum Flow Processor (QFP)** exposes **global drop counters** and **conditional `packet-trace` with FIA**—revealing the exact feature (ZBFW, NAT, IPS, App-Route, ACL, SD-WAN Policy, or MTU) that dropped the packet inside hardware.',
    keyConcepts: [
      { term: 'QFP Global Drop Statistics', detail: '`show platform hardware qfp active statistics drop` gives an instant router-wide ledger of dropped packets grouped by exact cause (`IpsecTailDrop`, `ZoneFirewallDrop`, `SdwanPolicyDrop`, `BadIpChecksum`, `MtuDrop`).' },
      { term: 'Conditional Packet-Trace', detail: 'Unlike CPU-heavy `debug ip packet`, `debug platform condition` + `packet-trace` samples *only* packets matching a specific IP/port/protocol directly in the forwarding plane—safe for production hubs when scoped tightly.' },
      { term: 'FIA (Feature Invocation Array) Path', detail: 'Inspecting `show platform packet-trace packet <N>` displays every forwarding step from `INGRESS` interface -> Decapsulation -> ACL -> ZBFW -> App-Route -> Policy -> `DROP` (with exact reason code and rule name).' }
    ],
    architectureDetails: [
      { term: 'Safe Production Condition Scoping', title: 'Safe Production Condition Scoping', detail: 'Always define a narrow `debug platform condition ipv4 <src-ip>/32 <dst-ip>/32 both` filter and cap capture count (`packet-trace packet 128 fia-trace`). Always run `clear platform condition all` immediately after triage.' },
      { term: 'Clear Delta Counter Technique', title: 'Clear Delta Counter Technique', detail: 'Use `show platform hardware qfp active statistics drop clear` only during low-impact troubleshooting, or better, run `show ... drop` twice 10 seconds apart and diff the counters so you never wipe baseline telemetry needed by NOC.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never start `packet-trace` with an unrestricted `any any` match on a loaded hub router. **Risk:** Leaving `debug platform condition` running indefinitely consumes QFP memory buffers and degrades forwarding visibility for subsequent engineers.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Mandatory cleanup after every session: `debug platform condition stop`, `no debug platform packet-trace`, and `clear platform condition all` (verify zero active conditions with `show platform conditions`).' }
    ],
    cliConfigs: [
      {
        title: 'QFP Drop Counter Inspection (Simulated evidence)',
        label: 'QFP Drop Counter Inspection (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300/8500) — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show platform hardware qfp active statistics drop
! Global Drop Stats                         Packets        Octets
! IpsecDecapFail                                  0             0
! ZbfwDrop                                    14280      12852000
! SdwanDataPolicyDrop                           412        298400
! TailDrop                                        0             0`
      },
      {
        title: 'Scoped Packet-Trace with FIA Drop Reason (Simulated evidence)',
        label: 'Scoped Packet-Trace with FIA Drop Reason (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
debug platform condition ipv4 10.10.20.55/32 10.251.5.10/32 both
debug platform packet-trace packet 64 fia-trace
debug platform condition start
! ... reproduce flow once ...
debug platform condition stop
show platform packet-trace summary
! Pkt 3: Gi0/0/2 -> Tunnel1  DROP (SD-WAN ZBFW: rule-corp-to-cloud-deny)
show platform packet-trace packet 3 | include Action|Drop|ZBFW|Policy
! Mandatory cleanup:
clear platform condition all`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): QFP global drops isolate `ZbfwDrop` (`14,280` packets) as the top drop reason, and `show platform packet-trace packet 3` pinpoints the exact offending feature and rule (`SD-WAN ZBFW: rule-corp-to-cloud-deny`).',
    troubleshooting: [
      {
        symptom: 'Packet-trace summary shows `0 packets captured` even while ping fails',
        causes: ['Traffic is matching an asymmetric path entering a different router or interface.', 'Condition filter IP is pre-NAT vs post-NAT mismatch (or wrong direction/VRF).'],
        resolution: ['Widen condition slightly using destination `/32` only (`ipv4 0.0.0.0/0 10.251.5.10/32 both`) temporarily.', 'Verify ingress routing and `show ip nat translations` to check translated addresses.']
      },
      {
        symptom: 'QFP shows rising `IpsecDecapFail` or `AntiReplay` drops on high-speed hubs',
        causes: ['Packets arriving out-of-order across dual ECMP internet paths exceeding IPsec anti-replay window.', 'Corrupted SPI or stale Security Association after peer reboot.'],
        resolution: ['Increase IPsec anti-replay window (`replay-window 1024`) on high-jitter internet links.', 'Verify `show sdwan ipsec inbound-connections` and peer uptime/rekey events.']
      }
    ],
    interviewQA: [
      { q: 'Why is `debug platform packet-trace` dramatically safer than `debug ip packet` on Catalyst 8000 routers?', a: 'B1-B2: It inspects packets in hardware using narrow filters instead of flooding the router’s main CPU. Senior Detail: `debug ip packet` punts every matched packet to IOS-XE software CPU and kills high-speed hubs. `packet-trace` uses hardware QFP conditional triggers with bounded ring buffers (e.g., 64-128 packets), revealing full FIA forwarding steps with negligible CPU impact.', difficulty: 'Senior' },
      { q: 'What is the very first command you run when routes and BFD are healthy but packets vanish inside a C8300?', a: 'B1-B2: Check the global QFP drop counter list to see what bucket is growing. Senior Detail: `show platform hardware qfp active statistics drop` immediately identifies whether drops belong to `ZbfwDrop`, `SdwanDataPolicyDrop`, `IpsecDecapFail`, `TailDrop`, or `MtuDrop`—letting you aim your next `packet-trace` precisely at the guilty feature.', difficulty: 'Senior' },
      { q: 'What must you always execute after finishing a `packet-trace` session in production?', a: 'B1-B2: Turn off and clear all debug platform conditions so nothing is left running. Senior Detail: Execute `debug platform condition stop` and `clear platform condition all`, then confirm `show platform conditions` is empty. Forgotten conditions consume QFP memory buffers and interfere with future engineers’ captures.', difficulty: 'Principal' },
      { q: 'How can `packet-trace` expose an IPsec anti-replay drop caused by ECMP reordering?', a: 'B1-B2: The FIA trace shows the packet being dropped right at IPsec decryption with an anti-replay reason. Senior Detail: When traffic sprays across two unequal-latency ISP paths, packets arrive out of order beyond the default IPsec replay window (e.g., 512). FIA logs the exact drop (`AntiReplayCheckFail`), signaling you to enlarge `replay-window` or stop per-packet load balancing.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Run a Simulated QFP & FIA Drop Triage Drill',
      objectives: ['Differentiate 5 common QFP drop buckets.', 'Write a properly scoped `packet-trace` filter and cleanup sequence.', 'Interpret an FIA output naming a ZBFW vs Data Policy drop.'],
      steps: ['Map `ZbfwDrop`, `TailDrop`, `IpsecDecapFail`, `SdwanDataPolicyDrop`, and `MtuDrop` to probable root causes.', 'Write the 6-line scoped `debug platform condition` command sequence for a single failing host pair.', 'Verify cleanup commands (`stop`, `clear platform condition all`) are always included.']
    },
    references: [REFS.sdwanCmdRef, REFS.sdwanCvd]
  });

  // 15. sdwan5d1-ops-analytics-telemetry
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sdwan5d1-ops-analytics-telemetry',
    title: 'Observability: Cisco SD-WAN Analytics, SNMP/Syslog/Streaming Telemetry & Alerts',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Build a proactive WAN observability stack combining Cisco Catalyst SD-WAN Analytics, targeted SNMPv3/Syslog alerting, and model-driven streaming telemetry (gNMI/YANG) to catch brownouts before users call the helpdesk.',
    tags: ['Observability', 'Analytics', 'Telemetry', 'SNMPv3', 'Syslog', 'Alerts', 'NETCONF'],
    overview: 'Reactive networking waits for users to complain about "slow Teams calls." Modern SD-WAN observability layers **three complementary telemetry streams**: **Catalyst SD-WAN Analytics** (SaaS-hosted ML baselining, ISP carrier comparisons, app health scoring), **SNMPv3/Syslog** (deterministic event alerts pushed to SIEM/ITSM), and **Streaming Telemetry** (high-frequency push metrics via gNMI/YANG/REST API into Prometheus/Grafana or ThousandEyes).',
    keyConcepts: [
      { term: 'Pull (SNMP) vs Push (Streaming Telemetry)', detail: 'Polling 1,000 routers every 60 seconds with SNMP wastes CPU and misses 15-second micro-bursts. Model-driven streaming telemetry *pushes* interface, BFD, and AAR metrics continuously over TLS/gRPC with lower overhead and richer precision.' },
      { term: 'Actionable Alert Hygiene (No Noise)', detail: 'Separate **Pager-Worthy Critical Alerts** (site completely down, dual-transport loss, cert expiry <30d, Manager quorum lost) from **Ticket-Only Warnings** (single ISP flap recovering inside 2m, SaaS RTT drift).' },
      { term: 'End-to-End Synthetic Visibility', detail: 'SD-WAN Analytics sees WAN underlay/overlay health nicely, while integrating **ThousandEyes Enterprise Agents** on Catalyst 8300/8200 routers closes the blind spot inside third-party ISPs and SaaS provider networks.' }
    ],
    architectureDetails: [
      { term: 'SNMPv3 & Syslog Security', title: 'SNMPv3 & Syslog Security', detail: 'Ban SNMPv1/v2c community strings in production. Mandate **SNMPv3 `authPriv`** (SHA-256 + AES-128/256) scoped via read-only ACLs, and send Syslog over **TLS (RFC 5425)** or dedicated out-of-band management VPN 512.' },
      { term: 'Manager Webhook & ITSM Integration', title: 'Manager Webhook & ITSM Integration', detail: 'Use Manager **Alarm Notifications** with webhooks to auto-create deduplicated ServiceNow/Jira tickets and Slack/Teams war-room alerts—preventing alert storms when a carrier fiber cut impacts 40 branches simultaneously.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never export raw flow/DPI logs over an un-throttled production WAN link from small LTE branches. **Risk:** Aggressive telemetry intervals (e.g., 5s full table exports) can spike Manager Elasticsearch disk usage past 90%, threatening cluster stability.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Stage new SNMPv3/Syslog/telemetry collector targets via a separate Feature Template applied to a 5-site pilot first, verifying Manager CPU and collector ingestion rate before pushing fabric-wide.' }
    ],
    cliConfigs: [
      {
        title: 'Verify Syslog, SNMPv3 & App-Route Telemetry Status (Simulated evidence)',
        label: 'Verify Syslog, SNMPv3 & App-Route Telemetry Status (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show snmp user | include User|Auth|Priv
! User name: netops-mon  Authentication Protocol: SHA256  Privacy Protocol: AES128
show logging | include Trap logging|logging host
! Trap logging: level informational  logging host 10.100.50.10 (VPN 512)
show sdwan app-route stats summary`
      },
      {
        title: 'Manager Alarm Webhook Payload Example (Simulated evidence)',
        label: 'Manager Alarm Webhook Payload Example (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Manager Alarm JSON — Simulated evidence',
        code: `{
  "note": "Simulated evidence (Device tested: 0)",
  "rule_name_display": "BFD_Site_Down",
  "severity": "Critical",
  "system_ip": "10.10.15.1",
  "site_id": "1015",
  "message": "All BFD sessions down on site 1015 for > 120 seconds"
}`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Router enforces SNMPv3 `SHA256/AES128` and routes informational Syslog over VPN 512 to `10.100.50.10`. Critical BFD down alarms emit structured JSON webhooks ready for automated ITSM correlation.',
    troubleshooting: [
      {
        symptom: 'NOC dashboard shows stale/missing SD-WAN graphs for several branches despite sites staying online',
        causes: ['Manager Statistics DB (`elasticsearch`) disk full or overloaded by excessive telemetry retention.', 'Firewall blocking DTLS/HTTPS statistics push from branch back to Manager.'],
        resolution: ['Check Manager `df -h /opt/data` and `request nms statistics-db status`.', 'Reduce statistics retention days or offload long-term metrics to external Analytics/Grafana collector.']
      },
      {
        symptom: 'Operations team ignores SD-WAN alerts due to massive alert fatigue (500+ emails/day)',
        causes: ['Alert thresholds firing on transient sub-second BFD flips or single-packet jitter spikes.', 'No parent-child correlation (1 ISP outage fires 50 duplicate alerts).'],
        resolution: ['Add dampening windows (e.g., alert only if down >120s) and route `Warning` events to dashboards while reserving `Critical` pages for total site/dual-link loss.', 'Implement deduplication by `site_id` in webhook/SIEM pipeline.']
      }
    ],
    interviewQA: [
      { q: 'Why does streaming telemetry outperform classic SNMP polling in large SD-WAN fabrics?', a: 'B1-B2: Routers push live updates automatically instead of waiting for a monitoring server to ask every minute. Senior Detail: SNMP polling scales poorly past hundreds of devices and misses short micro-bursts between poll cycles. Model-driven streaming telemetry pushes structured YANG/gNMI metrics efficiently over persistent sessions, catching transient loss/jitter spikes with less CPU overhead.', difficulty: 'Senior' },
      { q: 'How do you prevent alert fatigue when monitoring 500 SD-WAN branches?', a: 'B1-B2: Only page engineers for real outages and dampen short blips. Senior Detail: Classify alerts into Pager (`Critical`: site down >2m, Manager quorum loss, cert expiry <30d) vs Ticket/Dashboard (`Warning`: single circuit brownout auto-mitigated by AAR). Add parent-child correlation so one carrier outage opens one master incident instead of 50 redundant pages.', difficulty: 'Senior' },
      { q: 'What blind spot does Catalyst SD-WAN Analytics still have, and how do you close it?', a: 'B1-B2: It sees your own routers well, but not inside the ISP’s routers or the SaaS provider’s servers. Senior Detail: Embedding ThousandEyes Enterprise Agents on Catalyst 8200/8300 routers delivers hop-by-hop BGP/path visualization across third-party ISP backbones and SaaS Front Doors—separating "our WAN" vs "carrier peering" vs "cloud app" issues in minutes.', difficulty: 'Principal' },
      { q: 'Why must you monitor Manager disk I/O and `/opt/data` space separately from branch router health?', a: 'B1-B2: If Manager fills up its hard drive, you lose visibility and config control for the whole network. Senior Detail: Aggressive stats collection fills Elasticsearch/OpenSearch silently. Proactive alerting on `/opt/data > 70%`, Kafka lag, and Neo4j heap prevents silent cluster degradation long before a change window fails.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Design an Alert Severity Matrix for 200 SD-WAN Sites',
      objectives: ['Separate Critical Pager vs Warning Ticket alerts.', 'Define SNMPv3/Syslog security posture.', 'Design webhook deduplication logic by `site_id`.'],
      steps: ['Create 6 alert rules covering Site Down, Dual-ISP Loss, Single-ISP Flap, Cert Expiry, Manager Disk >75%, and Controller Disconnect.', 'Assign each rule a dampening timer, severity, and destination (PagerDuty vs Jira vs Dashboard).', 'Document VPN 512 out-of-band syslog encryption requirements.']
    },
    references: [REFS.sdwanApi, REFS.sdwanCvd, REFS.sdwanCompat]
  });

  // 16. sdwan5d1-ops-upgrade-campaign-50
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sdwan5d1-ops-upgrade-campaign-50',
    title: '50-Site Multinational Upgrade Campaign: Rings, Compatibility Matrix & Rollback',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Plan and execute a low-risk 50-site multinational IOS-XE SD-WAN software upgrade campaign using Compatibility Matrix validation, staged deployment rings, pre-image caching, and rapid partition rollback.',
    tags: ['Upgrade', 'Campaign', 'Compatibility Matrix', 'Rings', 'Rollback', 'IOS-XE'],
    overview: 'Upgrading 50 multinational branches across time zones simultaneously is a recipe for a global outage. A disciplined **Upgrade Campaign** validates every hardware model against the **Cisco Compatibility Matrix**, pre-stages images out-of-band (*download without activate*), executes across **4 concentric rings** (Lab -> Canary -> Regional Waves -> Crown Jewels), and enforces a **48-hour soak gate** between rings with instant dual-partition rollback.',
    keyConcepts: [
      { term: 'Pre-Stage Download vs Activate', detail: 'Push the ~1.2 GB IOS-XE `.bin` image to branch flash during business hours (throttled/queued) *days before* the maintenance window. The night-of activation becomes a predictable 12-18 minute reboot instead of an hour-long WAN download risk.' },
      { term: 'Ring Deployment Model', detail: 'Ring 0: Lab/Testbench (1 week soak). Ring 1: 3 low-risk canary branches (48h soak). Ring 2: 15-20 standard branches split by regional time zone. Ring 3: Remaining standard sites. Ring 4: Dual-edge HQs, DCs, and MRF Borders (drained one node at a time).' },
      { term: 'Dual-Partition Fast Rollback', detail: 'IOS-XE SD-WAN keeps the **previous golden image** stored locally in bootflash/partition. If post-upgrade verification fails, `request platform software sdwan software activate <old-ver>` rolls back in one reboot without re-downloading.' }
    ],
    architectureDetails: [
      { term: 'Compatibility Matrix Gate', title: 'Compatibility Matrix Gate', detail: 'Verify every combination of Manager/Controller/Validator version, IOS-XE edge release, Catalyst 8000/ISR hardware SKU, Smart Licensing, and Cloud OnRamp API compatibility in the official Cisco Compatibility Matrix before downloading images.' },
      { term: 'Flash Space & Bootvar Pre-Check', title: 'Flash Space & Bootvar Pre-Check', detail: 'Audit `bootflash:` free space across all 50 routers via Python/Manager API prior to staging. Clean obsolete `.bin` images so every router retains ≥2.5 GB free space for both current and target images.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Verify **out-of-band (OOB) / cellular console** reachability for remote sites with single routers prior to activation. **Risk:** Activating upgrades automatically with `auto-rollback` disabled can strand a remote branch if the new image hits a transport bug.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Leave `confirm-timeout` auto-rollback enabled (default 15 minutes on critical sites) so if the upgraded router fails to re-establish Control Connections to Manager after reboot, it automatically reverts to the previous golden partition.' }
    ],
    cliConfigs: [
      {
        title: 'Pre-Upgrade Flash & Software Partition Audit (Simulated evidence)',
        label: 'Pre-Upgrade Flash & Software Partition Audit (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
dir bootflash: | include .bin|bytes free
! 4189523968 bytes free (Sufficient for 17.15.02a staging)
show sdwan software
! VERSION          ACTIVE  DEFAULT  PREVIOUS  CONFIRMED
! 17.12.04a.0.4    true    true     false     user
! 17.15.02a.0.1    false   false    false     -`
      },
      {
        title: 'Activate Target Image & Confirm Post-Soak (Simulated evidence)',
        label: 'Activate Target Image & Confirm Post-Soak (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
request platform software sdwan software activate 17.15.02a.0.1
! ... router reloads (~12-15 minutes) ...
show sdwan software
show sdwan control connections | include up
show sdwan bfd summary
! After passing smoke tests: lock as default permanent image
request platform software sdwan software set-default 17.15.02a.0.1`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Pre-upgrade check verifies `4.1 GB` free flash and staged `17.15.02a.0.1`. Post-reboot validation confirms control connections and BFD UP before promoting the image with `set-default`.',
    troubleshooting: [
      {
        symptom: 'Image push stalls at 20-40% or times out on low-bandwidth remote branches',
        causes: ['Insufficient free `bootflash:` space causing write failure.', 'Saturated WAN circuit or asymmetric MTU dropping bulk HTTPS/SCP image transfer packets.'],
        resolution: ['Remove stale legacy `.bin` files via `request platform software sdwan software remove`.', 'Stage images during off-peak local time or use an HTTP/FTP local regional repository server.']
      },
      {
        symptom: 'Router reloads into new IOS-XE version but fails to re-establish Control Connections to Manager',
        causes: ['Known bug in target release or certificate/DTLS cipher mismatch.', 'WAN interface failed to negotiate link speed/duplex after driver upgrade.'],
        resolution: ['Wait for `confirm-timeout` automatic rollback (or trigger manual `activate <old-version>` via OOB console).', 'Halt the upgrade ring immediately (`Stop-the-Line`) and open Cisco TAC case before promoting next wave.']
      }
    ],
    interviewQA: [
      { q: 'Why do you separate "download/stage" from "activate" in a 50-site upgrade campaign?', a: 'B1-B2: Downloading big files overnight wastes your maintenance window and risks timeouts. Senior Detail: Pushing a ~1.2 GB IOS-XE image days beforehand removes WAN bandwidth bottlenecks from change execution. Maintenance windows shrink to predictable 15-minute reloads, dramatically lowering overtime fatigue and risk.', difficulty: 'Senior' },
      { q: 'What is a "Stop-the-Line" gate in a ring-based upgrade campaign?', a: 'B1-B2: A strict rule that stops the whole upgrade if even one pilot site hits a serious bug. Senior Detail: Never rush Ring 2 after a flaky Ring 1. Define quantitative exit gates (0 unexpected reboots, stable BFD/AAR SLAs, clean QFP drop deltas, CPU/memory within ±10% of baseline over 48 hours). Any breach halts the campaign until root cause is resolved.', difficulty: 'Principal' },
      { q: 'How does dual-partition rollback protect you during a bad IOS-XE SD-WAN upgrade?', a: 'B1-B2: The router keeps the old working software saved so it can switch back fast if the new one fails. Senior Detail: By avoiding `set-default` until post-upgrade verification passes, the router retains both images locally. Coupled with auto-rollback on Manager disconnect, stranded remote branches recover automatically inside ~15 minutes.', difficulty: 'Senior' },
      { q: 'Why should MRF Borders and HQ dual-edge routers always be placed in the LAST ring?', a: 'B1-B2: Because a bug there affects hundreds of sites at once, not just one small office. Senior Detail: Ring 0-3 validate driver stability, OMP/BFD scale, and policy compatibility on isolated, low-blast-radius sites first. Only after proving the release in real production traffic do you drain and upgrade high-impact Borders/HQs one node at a time.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Author a 50-Site Multinational Upgrade Plan',
      objectives: ['Map 50 sites across 4 rings (AMER/EMEA/APAC time zones).', 'Define pre-staging flash checks and OOB verification.', 'Specify quantitative Go/No-Go and Stop-the-Line gates.'],
      steps: ['Allocate sites into Ring 0 (Lab), Ring 1 (3 Canary), Ring 2 (15 EMEA), Ring 3 (26 AMER/APAC), Ring 4 (6 Hub/Border nodes).', 'Calculate total pre-stage storage requirement (2.5 GB/router) and night-of reboot duration.', 'Write exact rollback escalation steps and time limits.']
    },
    references: [REFS.sdwanUpgrade, REFS.sdwanCompat, REFS.sdwanCvd]
  });

  // 17. sdwan5d1-ops-controller-upgrade-order
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sdwan5d1-ops-controller-upgrade-order',
    title: 'Controller vs Edge Upgrade Order: Manager → Validator → Controller → Edge Dependencies',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Master the mandatory Catalyst SD-WAN upgrade sequence (`Manager -> Validator -> Controller -> Edge`), version compatibility rules, and cluster maintenance precautions to avoid control-plane lockouts.',
    tags: ['Upgrade Order', 'vManage', 'vBond', 'vSmart', 'Control Plane', 'Compatibility'],
    overview: 'Unlike standalone routers, Catalyst SD-WAN components enforce a **strict top-down upgrade sequence**: **Manager (vManage) first -> Validator (vBond) second -> Controller (vSmart) third -> Edge Routers (cEdge/vEdge) last**. Upgrading components out of order—or jumping unsupported major versions—can break DTLS control connections, reject template pushes, or orphan edges from the fabric.',
    keyConcepts: [
      { term: 'Strict Dependency Chain', detail: 'Manager must be newest to understand API/YANG schemas of newer Controllers and Edges. Validators must match/exceed Controllers to broker DTLS onboarding. Controllers must match/exceed Edges to compile new policy constructs.' },
      { term: 'Backward Compatibility Window', detail: 'Cisco guarantees controllers running release `N` support edges running older supported releases (e.g., `N-1`, `N-2` per Compatibility Matrix). This lets you upgrade the control plane cleanly *weeks* before touching a single branch.' },
      { term: 'Zero-Downtime Controller Sequencing', detail: 'Upgrade **one Controller (vSmart) at a time** and **one Validator (vBond) at a time**, waiting for all control connections to stabilize between nodes so the fabric never loses 100% control coverage.' }
    ],
    architectureDetails: [
      { term: 'Manager Cluster Upgrade Rules', title: 'Manager Cluster Upgrade Rules', detail: 'Take a fresh Config DB backup immediately before upgrading. Follow Cisco’s exact version-specific cluster guide (in 3-node clusters, nodes upgrade sequentially or via orchestrated cluster workflow depending on release train).' },
      { term: 'Controller Soak Period', title: 'Controller Soak Period', detail: 'After completing Manager -> Validator -> Controller upgrades, observe a **3-to-7 day soak period** verifying template dry-runs, certificate renewals, and telemetry ingestion before beginning Edge Ring 1.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Check the exact **upgrade path matrix**—some major jumps require an intermediate hop release (e.g., `20.9 -> 20.12 -> 20.15`). **Risk:** Upgrading an Edge router to a version *newer* than its Controller breaks policy pushes and can drop OMP peering.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Verify VMware/KVM/Cloud snapshots or golden Config DB backups exist *only for emergency rollback*—never revert a single clustered Manager node via VM snapshot while peers remain live (snapshot rollback breaks cluster quorum and Neo4j transaction IDs!).' }
    ],
    cliConfigs: [
      {
        title: 'Control Plane Version Parity Audit (Simulated evidence)',
        label: 'Control Plane Version Parity Audit (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Controller / Validator CLI — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
! Step 1: Verify Manager (vManage) upgraded first
show software | include VERSION|ACTIVE
! 20.15.1  active  default

! Step 2: Verify Validator (vBond) count & version
show orchestrator connections | include VERSION|up | count

! Step 3: Verify Controller (vSmart) OMP peering before Edge upgrades
show omp peers | include up | count`
      },
      {
        title: 'Verify Manager Cluster Sync Post-Upgrade (Simulated evidence)',
        label: 'Verify Manager Cluster Sync Post-Upgrade (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Manager CLI — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show cluster status
! Expected: All 3 nodes running 20.15.1, REACHABLE, Sync READY
request nms all status | include not running
! Expected: empty (zero failed services)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Manager cluster (`3/3` nodes), Validators, and Controllers all converge on `20.15.1` cleanly with zero failed NMS services and all Edge control connections reporting `up`.',
    troubleshooting: [
      {
        symptom: 'After upgrading Manager, Device Template push to older Edges fails with YANG schema error',
        causes: ['Known backward-compatibility mismatch between Manager release and very old Edge release (`N-3` or EOL).', 'Stale cached template schema inside browser/API session.'],
        resolution: ['Verify exact Manager-to-Edge pairing in Cisco Compatibility Matrix.', 'Upgrade affected pilot Edge to a supported intermediate release before re-pushing feature templates.']
      },
      {
        symptom: 'VM snapshot rollback of one Manager cluster node immediately breaks the entire 3-node cluster',
        causes: ['Rolling back a single node’s disk state desynchronizes Neo4j/Kafka sequence numbers relative to the two live peers.'],
        resolution: ['Never use single-node VM snapshots on live clusters. Isolate and cleanly remove the broken node, redeploy matching fresh OVA, and re-join using cluster management.']
      }
    ],
    interviewQA: [
      { q: 'What is the mandatory upgrade order for Cisco Catalyst SD-WAN components?', a: 'B1-B2: Manager first, then Validator, then Controller, and finally Edge routers last. Senior Detail: Manager (`vManage`) must lead so it supports API/YANG schemas of downstream nodes. Validator (`vBond`) follows to broker updated DTLS handshakes, then Controller (`vSmart`) to serve new policies/OMP attributes, and finally Edge routers (`cEdge`/`vEdge`) in rings.', difficulty: 'Senior' },
      { q: 'Why can you upgrade all Controllers weeks before upgrading any branch Edge routers?', a: 'B1-B2: Newer Controllers are designed to talk safely to older Edge routers for a transition period. Senior Detail: Backward compatibility guarantees allow control plane `N` to manage edges on `N-1` / `N-2` (per Compatibility Matrix). Separating control-plane soak (3-7 days) from edge waves reduces simultaneous risk.', difficulty: 'Senior' },
      { q: 'What happens if you accidentally upgrade a branch router to a version NEWER than your Manager/Controller?', a: 'B1-B2: It violates compatibility and can break management, templates, or policies. Senior Detail: Controllers cannot compile policy schemas introduced in a newer edge release, causing template attach failures, unexpected OMP feature negotiation drops, and unsupported TAC status.', difficulty: 'Principal' },
      { q: 'Why is restoring a VMware snapshot of ONE node in a 3-node Manager cluster strictly forbidden?', a: 'B1-B2: It puts that node back in the past and confuses the other two live nodes. Senior Detail: Neo4j, Kafka, and Elasticsearch replicate strictly monotonic transaction logs. Rolling one node back in time desynchronizes cluster state and triggers split-brain or corruption. Use official Config DB backups or clean node replacement instead.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Sequence a Zero-Downtime Control Plane Upgrade Schedule',
      objectives: ['Order Manager, Validator-1, Validator-2, Controller-1, Controller-2, and Edge Ring 1.', 'Insert mandatory validation gates between every step.', 'Identify snapshot vs Config DB backup rules.'],
      steps: ['Map a 3-week calendar separating Control Plane upgrades from Edge Ring 1.', 'Write 3 health-check commands required between upgrading `vSmart-1` and `vSmart-2`.', 'Verify an intermediate hop release rule against the official Compatibility Matrix.']
    },
    references: [REFS.sdwanUpgrade, REFS.sdwanCompat, REFS.sdwanCluster]
  });

  // 18. sdwan5d1-ops-rma-device-replace
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sdwan5d1-ops-rma-device-replace',
    title: 'Hardware RMA & Device Replacement: Cert Revocation, Serial Swap & Bootstrap Restore',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Execute secure, rapid hardware RMA replacement for failed Catalyst 8000 SD-WAN edges: Smart Account serial sync, old device certificate invalidation, template binding transfer, and zero-touch bootstrap.',
    tags: ['RMA', 'Replacement', 'Certificate', 'Serial', 'Bootstrap', 'PnP'],
    overview: 'When a branch router suffers a hardware failure, swapping metal alone will never bring the site back online—because Catalyst SD-WAN authenticates every router via its **SUDI/TPM hardware certificate and Smart Account chassis serial number**. A clean RMA transfers the site’s **Device Template, System IP, Site ID, and variables** to the replacement chassis while **invalidating the old defective serial** so it cannot impersonate the branch if resurrected.',
    keyConcepts: [
      { term: 'Replace Device Workflow (Manager)', detail: 'Modern Manager UI automates swapping the failed chassis serial with the replacement chassis serial—preserving 100% of device variables, hostnames, System IP, and Site ID without deleting historical metadata.' },
      { term: 'Mandatory Certificate Invalidation', detail: 'Mark the failed/returned router’s certificate state as **Invalid** in Manager and push the updated list to Controllers/Validators (`Send to Controllers`). Never leave a stolen or RMA’d chassis trusted.' },
      { term: 'Day-0 Bootstrap (`ciscosdwan.cfg`)', detail: 'Pre-generate the replacement router’s Day-0 bootstrap config (containing Org Name, Validator FQDN, OTP/UUID, and VPN 0 WAN IP) onto a USB flash drive for non-DHCP/static-IP branches—letting local non-technical hands restore the branch in minutes.' }
    ],
    architectureDetails: [
      { term: 'Smart Account / PnP Sync', title: 'Smart Account / PnP Sync', detail: 'Confirm the replacement chassis serial appears inside your Cisco Smart Account / Virtual Account (Plug and Play Connect) and run `Sync Smart Account` in Manager before generating bootstrap files.' },
      { term: 'Software Version Pre-Match', title: 'Software Version Pre-Match', detail: 'Ensure the replacement router ships with (or gets USB-flashed to) the **golden IOS-XE SD-WAN controller mode image** matching production before shipping to the branch.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Verify the old router is powered off/disconnected before attaching the identical `system-ip` to the replacement. **Risk:** Failing to invalidate an RMA’d chassis cert leaves a valid cloned identity on hardware returned to third-party logistics.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Export the old router’s exact device-template CSV variables before clicking Replace Device. If the replacement chassis proves DOA, re-bind the same CSV onto a spare shelf chassis inside 5 minutes.' }
    ],
    cliConfigs: [
      {
        title: 'Verify Replacement Router Controller-Mode & Serial (Simulated evidence)',
        label: 'Verify Replacement Router Controller-Mode & Serial (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show version | include operating mode|Model Number
! Router operating mode: Controller-Managed
show sdwan certificate serial
! Chassis number: C8300-1N1S-4T2X-FOC9999AABB  serial number: 0123456789ABCDEF`
      },
      {
        title: 'Validate Post-RMA Control & OMP Recovery (Simulated evidence)',
        label: 'Validate Post-RMA Control & OMP Recovery (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show sdwan control connections | include vmanage|vsmart|vbond
! Expected: All UP with identical Site-ID & System-IP of replaced router
show sdwan bfd summary
show sdwan omp summary`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Replacement chassis boots in `Controller-Managed` mode using the pre-staged USB bootstrap config, registers with the Validator, receives its transferred template, and brings Control + BFD + OMP UP under the original `site-id` and `system-ip`.',
    troubleshooting: [
      {
        symptom: 'Replacement router stays stuck in `Autonomous` mode or rejects bootstrap config',
        causes: ['Factory-shipped router booted in classic IOS-XE Autonomous mode instead of Controller-Managed mode.', 'Bootstrap filename not named `ciscosdwan.cfg` in root of FAT32 USB drive.'],
        resolution: ['Run `controller-mode enable` on console (triggers wipe & reload into SD-WAN mode).', 'Verify FAT32 USB formatting and exact filename `ciscosdwan.cfg` in root directory.']
      },
      {
        symptom: 'Replacement router reaches Validator but fails authentication (`CHASSIS_NOT_VALID`)',
        causes: ['New chassis serial number missing from Manager `Sync Smart Account` or not marked `Valid`.', 'Updated serial list not yet pushed via `Send to Controllers`.'],
        resolution: ['Run `Sync Smart Account` in Manager, confirm new chassis is `Valid`, and click `Send to Controllers`.', 'Verify NTP clock accuracy on the replacement router before cert handshake retries.']
      }
    ],
    interviewQA: [
      { q: 'Why does simply moving a config file to a spare SD-WAN router NOT work like classic IOS?', a: 'B1-B2: Because SD-WAN checks every router’s built-in hardware serial number and security certificate. Senior Detail: Catalyst SD-WAN enforces zero-trust identity via hardware TPM/SUDI certificates bound to Smart Account serials (`vedge.csv`). A spare chassis must be synced, marked `Valid`, and bound to the site’s template variables via the Replace Device workflow.', difficulty: 'Senior' },
      { q: 'Why must you invalidate the failed router’s certificate during an RMA?', a: 'B1-B2: So nobody can plug the old returned router in later and pretend to be your branch. Senior Detail: Marking the old chassis `Invalid` and running `Send to Controllers` revokes its control-plane trust globally across every Validator and Controller, protecting against hardware theft, resale, or accidental lab re-use.', difficulty: 'Senior' },
      { q: 'How do you make a branch RMA fast when the ISP uses static public IPs (no DHCP)?', a: 'B1-B2: Put a small pre-built bootstrap file on a USB drive so local staff just plug it in. Senior Detail: Generate `ciscosdwan.cfg` in Manager containing the static VPN 0 IP, default gateway, DNS, Org Name, and Validator FQDN. Local non-technical hands plug the USB drive into bootflash/USB port, power on, and the router auto-onboards with zero console typing.', difficulty: 'Principal' },
      { q: 'What common mistake happens when a brand-new Catalyst 8200/8300 arrives straight from Cisco?', a: 'B1-B2: It often boots in regular IOS-XE mode instead of SD-WAN mode. Senior Detail: Verify `show version | include operating mode` during staging. If Autonomous mode, convert with `controller-mode enable` and upgrade to the golden IOS-XE release *before* shipping the replacement to a remote site without skilled engineers.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Execute a Simulated RMA Replacement Checklist',
      objectives: ['Sequence old chassis backup/invalidation and new serial sync.', 'Prepare a USB Day-0 bootstrap checklist.', 'Verify post-swap zero-trust and routing health.'],
      steps: ['List exact steps in Manager: Export CSV -> Sync Smart Account -> Replace Device -> Invalidate Old -> Send to Controllers.', 'Verify `ciscosdwan.cfg` required fields (Org, vBond FQDN, static VPN 0 IP, gateway, DNS).', 'Write 3 post-swap validation checks proving original Site-ID/System-IP returned cleanly.']
    },
    references: [REFS.sdwanSystems, REFS.sdwanCmdRef, REFS.sdwanCvd]
  });

  // 19. sdwan5d1-auto-rest-api-auth
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sdwan5d1-auto-rest-api-auth',
    title: 'Catalyst SD-WAN REST API: Session Auth, XSRF Tokens, Pagination & Rate Limits',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Consume the Catalyst SD-WAN Manager REST API securely and reliably in production automation by implementing session cookies (`JSESSIONID`), XSRF token headers, TLS certificate verification, pagination, and backoff rate-limiting.',
    tags: ['REST API', 'Automation', 'XSRF', 'JSESSIONID', 'TLS', 'Python'],
    overview: 'Every click inside the Catalyst SD-WAN Manager GUI calls a documented **REST API** (`https://<manager>/dataservice/...`). Production automation scripts must follow strict **session security**: authenticate via `/j_security_check` to obtain a `JSESSIONID` cookie, fetch the anti-CSRF token from `/dataservice/client/token` (`X-XSRF-TOKEN` header for all POST/PUT/DELETE calls), **always enforce TLS certificate verification**, handle large fleets cleanly, and gracefully back off on `429`/rate limits.',
    keyConcepts: [
      { term: 'Dual Token Security (`JSESSIONID` + `X-XSRF-TOKEN`)', detail: 'Read-only `GET` requests need only the authenticated `JSESSIONID` session cookie. Mutating requests (`POST`, `PUT`, `DELETE`) *additionally* require the `X-XSRF-TOKEN` header retrieved from `GET /dataservice/client/token`.' },
      { term: 'Strict TLS Validation (Zero Insecure Flags)', detail: 'Never disable TLS certificate validation in production scripts. Load your Enterprise Root CA bundle via `ssl.create_default_context(cafile=...)` or `REQUESTS_CA_BUNDLE` so automation stays immune to MITM credential theft.' },
      { term: 'Rate Limits, Concurrency & Logout', detail: 'Manager throttles concurrent API calls to protect Neo4j/UI responsiveness. Reuse a single persistent session per job, cap parallel threads, implement exponential backoff on HTTP `429`/`503`, and always call `/logout` in a `finally` block so sessions do not leak.' }
    ],
    architectureDetails: [
      { term: 'Dedicated RBAC Service Account', title: 'Dedicated RBAC Service Account', detail: 'Create least-privilege API users (e.g., `readonly-auditor` vs `iac-deployer`) instead of using `admin`. Inject credentials strictly via environment variables or Secrets Manager (Vault/AWS SM)—never hardcode passwords.' },
      { term: 'Task Polling for Async Jobs', title: 'Task Polling for Async Jobs', detail: 'Template attaches and software upgrades return immediately with a `processId` (`{"id": "..."}`). Automation must poll `GET /dataservice/device/action/status/<processId>` until `status == "done"` rather than assuming immediate success.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Validate API URLs and payloads against a staging Manager or dry-run endpoint before mutating production templates. **Risk:** Unbounded parallel `GET` loops across 1,000 routers can starve Manager’s web UI for live NOC engineers.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Always capture the current JSON payload (`GET`) to a versioned backup file *before* issuing any mutating `PUT` or `POST`, enabling instant programmatic rollback if a validation test fails.' }
    ],
    cliConfigs: [
      {
        title: 'API Session Auth & XSRF Header Workflow (Simulated evidence)',
        label: 'API Session Auth & XSRF Header Workflow (Simulated evidence)',
        platform: 'Catalyst SD-WAN Manager REST API (HTTPS) — Simulated evidence',
        code: `# Simulated evidence (Device tested: 0)
# Step 1: Authenticate using dedicated service account + CA bundle
curl --cacert /etc/ssl/certs/corp-root-ca.pem -c cookies.txt \
  -X POST "https://manager.corp-sdwan.example/j_security_check" \
  -d "j_username=\${SDWAN_USER}&j_password=\${SDWAN_PASS}"

# Step 2: Fetch X-XSRF-TOKEN required for POST/PUT/DELETE
TOKEN=$(curl --cacert /etc/ssl/certs/corp-root-ca.pem -b cookies.txt \
  -s "https://manager.corp-sdwan.example/dataservice/client/token")

# Step 3: Read-only GET device inventory
curl --cacert /etc/ssl/certs/corp-root-ca.pem -b cookies.txt \
  -H "X-XSRF-TOKEN: \${TOKEN}" \
  "https://manager.corp-sdwan.example/dataservice/device"`
      },
      {
        title: 'Sample JSON Response: /dataservice/device (Simulated evidence)',
        label: 'Sample JSON Response: /dataservice/device (Simulated evidence)',
        platform: 'Manager REST API JSON — Simulated evidence',
        code: `{
  "note": "Simulated evidence (Device tested: 0)",
  "data": [
    {
      "system-ip": "10.10.15.1",
      "host-name": "EDGE-LON-01",
      "site-id": "1015",
      "reachability": "reachable",
      "controlConnections": "4",
      "bfdSessionsUp": 6,
      "bfdSessions": 6,
      "version": "17.15.02a.0.1"
    }
  ]
}`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Authentication succeeds over verified TLS using the corporate Root CA, retrieves a valid `X-XSRF-TOKEN`, and returns structured JSON inventory from `/dataservice/device` confirming `EDGE-LON-01` has 4 control connections and `6/6` BFD sessions UP.',
    troubleshooting: [
      {
        symptom: 'API `GET` succeeds with HTTP 200, yet every `POST`/`PUT` fails with HTTP 403 Forbidden',
        causes: ['Missing or stale `X-XSRF-TOKEN` HTTP header on mutating requests.', 'Service account RBAC role has Read-Only permission only.'],
        resolution: ['Fetch fresh token from `/dataservice/client/token` using the same cookie jar and attach `X-XSRF-TOKEN`.', 'Check Manager User Group permissions for the API service account.']
      },
      {
        symptom: 'Scripts intermittently receive HTTP 429 or stall Manager UI during scheduled cron runs',
        causes: ['Too many concurrent API threads hammering `/dataservice/statistics` endpoints simultaneously.', 'Script never logs out, exhausting active HTTP session slots.'],
        resolution: ['Cap concurrency to 2-4 workers, add exponential backoff with jitter on 429/503, and call `/logout` inside a `finally` block.', 'Cache slowly changing inventory payloads instead of re-polling every minute.']
      }
    ],
    interviewQA: [
      { q: 'Why do `POST` and `PUT` calls to Catalyst SD-WAN Manager return 403 even right after logging in?', a: 'B1-B2: You have the login cookie, but you forgot the extra security token needed for making changes. Senior Detail: Manager enforces Cross-Site Request Forgery protection. After `/j_security_check` sets `JSESSIONID`, every mutating call must also include the `X-XSRF-TOKEN` header retrieved from `GET /dataservice/client/token`.', difficulty: 'Senior' },
      { q: 'Why should production SD-WAN API scripts NEVER disable TLS certificate verification?', a: 'B1-B2: Turning off certificate checks lets attackers steal your admin password silently. Senior Detail: Disabling TLS validation exposes API tokens and credentials to man-in-the-middle interception. Always configure a trusted Enterprise Root CA bundle via `cafile` / `REQUESTS_CA_BUNDLE` so connections fail closed if certificates are spoofed or expired.', difficulty: 'Senior' },
      { q: 'How do you track whether a template push started by REST API actually succeeded?', a: 'B1-B2: Save the task ID it returns and keep checking its status endpoint until it says done. Senior Detail: Mutating endpoints are asynchronous and return HTTP 200 with a `processId` immediately. Poll `GET /dataservice/device/action/status/<processId>` with backoff until `status` is `done` or `failure`, then parse per-device validation logs.', difficulty: 'Principal' },
      { q: 'What simple habit prevents cron scripts from slowly crashing or slowing down Manager’s web UI?', a: 'B1-B2: Log out cleanly when finished and limit how many requests run at the same time. Senior Detail: Reuse persistent sessions, throttle concurrency, prefer summary/bulk endpoints over per-device loops, add backoff on `429`/`503`, and always terminate sessions via `/logout` in a `try/finally` block.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Map a Safe Read-Only REST Audit Workflow',
      objectives: ['Trace `/j_security_check`, `/client/token`, `/device`, and `/logout` lifecycle.', 'Verify TLS CA bundle injection and env-var credentials.', 'Document async `processId` polling logic.'],
      steps: ['Draw the 4-step HTTPS sequence diagram highlighting cookie jar and `X-XSRF-TOKEN` header.', 'List 3 least-privilege RBAC groups for API accounts (`auditor`, `ops-triage`, `iac-deployer`).', 'Design exponential backoff parameters for HTTP `429`/`503` responses.']
    },
    references: [REFS.sdwanApi, REFS.sdwanCvd]
  });

  // 20. sdwan5d1-auto-python-inventory
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sdwan5d1-auto-python-inventory',
    title: 'Python Inventory & Health Automation: Control State, BFD Down & Cert Expiry Audits',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Build a zero-dependency Python 3.11+ audit tool (using stdlib `urllib`/`json`/`ssl` or clean JSON fixtures) to continuously flag unreachable edges, degraded BFD session counts, control-plane anomalies, and expiring certificates.',
    tags: ['Python', 'Audit', 'Inventory', 'BFD', 'Certificates', 'Automation'],
    overview: 'Manual spreadsheet audits miss silent drift—like a branch losing 1 of 4 BFD sessions or a certificate expiring in 25 days. A clean **Python audit script** pulls device state, control connections, BFD counts, and certificate validity from Manager JSON exports/REST API, applies deterministic **pass/warn/fail thresholds**, and outputs machine-readable CI/CD or NOC reports.',
    keyConcepts: [
      { term: 'Zero-Secret Stdlib Architecture', detail: 'Using Python 3.11+ standard library (`json`, `dataclasses`, `datetime`, `ssl`, `urllib.request`) eliminates brittle external dependencies, speeds container builds, and passes strict corporate security scans easily.' },
      { term: 'Deterministic Compliance Thresholds', detail: 'Check concrete invariants per site: `reachability == "reachable"`, `bfdSessionsUp == bfdSessions`, `controlConnections >= expected_min`, and `days_until_cert_expiry >= 60` (Warn at 60d, Critical at 30d).' },
      { term: 'Actionable Structured Output', detail: 'Emit both a human-readable summary table (sorted worst-first) and a strict JSON report (`findings[]`, `severity`, `remediation`) suitable for nightly GitHub Actions/GitLab CI or Slack/Teams webhook posting.' }
    ],
    architectureDetails: [
      { term: 'Separation of I/O vs Pure Evaluation', title: 'Separation of I/O vs Pure Evaluation', detail: 'Separate HTTP API fetching from pure Python health-evaluation functions so your audit rules can be unit-tested 100% offline using fixture JSON files (`unittest`) without ever touching live network devices.' },
      { term: 'Exit Code Governance', title: 'Exit Code Governance', detail: 'Return exit code `0` when all devices pass, `1` for warning findings (e.g., cert <60d), and `2` for critical findings (e.g., site down / BFD degraded), enabling automated CI/CD gate blocking before upgrades.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Always run inventory audits with a read-only Manager account and TLS verification enabled (`ssl.create_default_context()`). **Risk:** Never commit live inventory snapshots containing real IPs or serial numbers to public Git repos.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Read-only health audits make zero changes to routers or Manager templates. Version-control audit thresholds in Git so alert rule tuning can be reviewed via Pull Request and reverted cleanly.' }
    ],
    cliConfigs: [
      {
        title: 'Pure Python Health Evaluator Snippet (Simulated evidence)',
        label: 'Pure Python Health Evaluator Snippet (Simulated evidence)',
        platform: 'Python 3.11+ Stdlib — Simulated evidence',
        code: `# Simulated evidence (Device tested: 0)
from datetime import datetime, timezone

def evaluate_edge(edge: dict, now: datetime) -> list[str]:
    issues = []
    if edge.get("reachability") != "reachable":
        issues.append("CRITICAL: device unreachable")
    if edge.get("bfdSessionsUp", 0) < edge.get("bfdSessions", 0):
        issues.append(f"WARN: BFD degraded {edge['bfdSessionsUp']}/{edge['bfdSessions']}")
    expiry = datetime.fromisoformat(edge["certExpiry"].replace("Z", "+00:00"))
    days_left = (expiry - now).days
    if days_left < 30:
        issues.append(f"CRITICAL: cert expires in {days_left} days")
    elif days_left < 60:
        issues.append(f"WARN: cert expires in {days_left} days")
    return issues`
      },
      {
        title: 'Sample CLI Audit Output (Simulated evidence)',
        label: 'Sample CLI Audit Output (Simulated evidence)',
        platform: 'Python CLI Report — Simulated evidence',
        code: `# Simulated evidence (Device tested: 0)
$ python3 -B sdwan_audit.py --input sample_inventory.json
[PASS] EDGE-LON-01 (10.10.15.1) | BFD 6/6 | Cert: 412d left
[WARN] EDGE-FRA-02 (10.10.22.1) | BFD 4/6 | Cert: 48d left
[CRIT] EDGE-NYC-03 (10.20.11.1) | UNREACHABLE | Cert: 19d left
Summary: 3 audited | 1 PASS | 1 WARN | 1 CRIT (exit=2)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Pure evaluation function inspects reachability, BFD ratios, and certificate expiry deterministically, reporting worst-first severities (`CRIT`, `WARN`, `PASS`) and non-zero exit codes for CI/CD gating.',
    troubleshooting: [
      {
        symptom: 'Script crashes with `KeyError` or `TypeError` on newly onboarded un-configured routers',
        causes: ['Manager returns `null`/omitted fields for `bfdSessionsUp` or `certExpiry` on routers not yet fully attached.'],
        resolution: ['Use defensive `.get()` lookups with safe defaults and classify missing telemetry explicitly as `UNKNOWN` rather than crashing the whole fleet audit.']
      },
      {
        symptom: 'Certificate expiry calculation reports wrong day counts around DST or timezone boundaries',
        causes: ['Comparing naive `datetime` objects against timezone-aware UTC timestamps from Manager API.'],
        resolution: ['Always normalize both timestamps to `timezone.utc` before subtracting (`(expiry - now).days`).']
      }
    ],
    interviewQA: [
      { q: 'Why should you separate API fetching from health-evaluation logic in a Python SD-WAN auditor?', a: 'B1-B2: So you can test all your alert rules safely offline without needing live routers. Senior Detail: Pure evaluator functions accept parsed JSON dicts and return structured findings. You can write fast `unittest` suites covering edge cases (BFD degraded, cert expiring, null fields) in CI/CD before running against production.', difficulty: 'Senior' },
      { q: 'Why is checking `bfdSessionsUp < bfdSessions` more useful than only checking `reachability == reachable`?', a: 'B1-B2: A branch can still be online on one link while its backup internet or MPLS tunnel is secretly down. Senior Detail: Dual-ISP SD-WAN hides single-circuit failures from users via seamless failover. Auditing exact BFD ratios detects brownouts and dead backup links *before* the primary link fails and causes a total outage.', difficulty: 'Senior' },
      { q: 'How do exit codes make a Python audit script directly useful in automated upgrade pipelines?', a: 'B1-B2: Green (0) means safe to proceed; red (non-zero) stops the pipeline automatically. Senior Detail: Running the auditor as a pre-flight gate before an upgrade campaign blocks execution if any target ring contains degraded BFD, unreachable peers, or expiring certificates—preventing compounding failures.', difficulty: 'Principal' },
      { q: 'What security practices must govern automated SD-WAN inventory exports?', a: 'B1-B2: Use read-only logins, verify TLS certificates, and keep exported files out of public repos. Senior Detail: Enforce least-privilege read-only Manager RBAC, load credentials via env vars/Vault, verify HTTPS certificates with a proper Root CA bundle, and redact sensitive serials/public IPs before archiving artifacts.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Build a Offline-Testable SD-WAN Fleet Auditor Spec',
      objectives: ['Design JSON input fixture schema with 4 diverse site states.', 'Define `PASS`, `WARN`, `CRIT` thresholds and exit codes.', 'Write 5 `unittest` test-case ideas covering edge cases.'],
      steps: ['Create fixture entries representing: Healthy, BFD Degraded, Cert <60d, Cert <30d, and Unreachable.', 'Ensure all date math uses timezone-aware UTC timestamps.', 'Verify expected CLI table output and non-zero exit code behavior.']
    },
    references: [REFS.sdwanApi, REFS.sdwanCvd]
  });

  // 21. sdwan5d1-auto-ansible-terraform
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sdwan5d1-auto-ansible-terraform',
    title: 'Infrastructure as Code: Terraform `sdwan` Provider & Ansible Collection Workflows',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Industrialize Catalyst SD-WAN configuration management by combining the Terraform `CiscoDevNet/sdwan` provider for declarative policy/template state with the Ansible `cisco.catalystwan` collection for Day-0/Day-2 operational workflows.',
    tags: ['Terraform', 'Ansible', 'IaC', 'GitOps', 'CI/CD', 'Drift Detection'],
    overview: 'Clicking through 40 Manager GUI screens to build feature templates introduces human typos and undocumented drift. **Infrastructure as Code (IaC)** stores templates, localized/centralized policies, and site variables in Git with mandatory Pull Request peer review. Use **Terraform (`CiscoDevNet/sdwan`)** for declarative lifecycle & drift detection, and **Ansible (`cisco.catalystwan`)** for procedural Day-2 tasks (software upgrades, backup jobs, inventory audits).',
    keyConcepts: [
      { term: 'Declarative (Terraform) vs Procedural (Ansible)', detail: 'Terraform tracks **desired state** in `terraform.tfstate`, automatically computing exact diffs (`terraform plan`) and flagging GUI click-ops drift. Ansible excels at **ordered procedures** (drain router -> upgrade -> validate -> restore).' },
      { term: 'Remote State Security & Locking', detail: 'Never commit `terraform.tfstate` to Git or store it locally on one laptop. Use an encrypted remote backend (S3 + DynamoDB lock, Terraform Cloud, or Azure Blob) with RBAC so concurrent CI runs never corrupt state.' },
      { term: 'GitOps PR Gates', detail: 'Require every policy/template change to pass automated `terraform fmt`, `terraform validate`, `terraform plan`, and peer Architect approval in a Pull Request before `terraform apply` runs in a scheduled maintenance window.' }
    ],
    architectureDetails: [
      { term: 'Preventing GUI vs IaC Split-Brain', title: 'Preventing GUI vs IaC Split-Brain', detail: 'Establish a strict rule: **if an object is managed by Terraform, lock manual GUI edits** (or restrict NOC to read-only). Detect unauthorized emergency hotfixes with a nightly scheduled `terraform plan -detailed-exitcode` drift alert.' },
      { term: 'Module Reuse Across Regions', title: 'Module Reuse Across Regions', detail: 'Abstract repeated branch patterns (Small Single-Edge, Standard Dual-Edge, MRF Border) into reusable Terraform modules parameterized by `site_id`, `system_ip`, `region_id`, and transport CIDRs.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Always inspect `terraform plan` carefully for **destructive `-/+ replace`** operations on live policies or templates. **Risk:** Running `terraform destroy` against a shared global prefix-list or SLA class immediately impacts all attached production branches.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If a newly applied policy causes unexpected routing impact, run `git revert <commit>` and let the CI/CD pipeline execute `terraform apply` cleanly back to the previous known-good Git commit.' }
    ],
    cliConfigs: [
      {
        title: 'Terraform `sdwan` Provider Snippet (Simulated evidence)',
        label: 'Terraform `sdwan` Provider Snippet (Simulated evidence)',
        platform: 'Terraform HCL (CiscoDevNet/sdwan) — Simulated evidence',
        code: `# Simulated evidence (Device tested: 0)
terraform {
  required_providers {
    sdwan = {
      source  = "CiscoDevNet/sdwan"
      version = "~> 0.6.0"
    }
  }
}

provider "sdwan" {
  url = var.sdwan_manager_url # Injected via env/Vault; TLS verified
}

resource "sdwan_application_priority_policy_settings_policy" "corp" {
  name        = "CORP-AAR-SETTINGS"
  description = "Managed by GitOps Terraform"
}`
      },
      {
        title: 'Ansible Day-2 Operational Playbook Snippet (Simulated evidence)',
        label: 'Ansible Day-2 Operational Playbook Snippet (Simulated evidence)',
        platform: 'Ansible (cisco.catalystwan) — Simulated evidence',
        code: `# Simulated evidence (Device tested: 0)
- name: Audit SD-WAN Control & BFD State
  hosts: sdwan_manager
  gather_facts: false
  tasks:
    - name: Fetch device inventory
      cisco.catalystwan.devices_info:
        manager_credentials:
          url: "{{ lookup('env', 'SDWAN_URL') }}"
          username: "{{ lookup('env', 'SDWAN_USER') }}"
          password: "{{ lookup('env', 'SDWAN_PASS') }}"
      register: sdwan_devices`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Terraform declares reproducible SD-WAN policy objects with remote state & plan diffs, while Ansible executes procedural read-only fleet queries using environment-injected credentials.',
    troubleshooting: [
      {
        symptom: '`terraform plan` proposes recreating (`-/+`) a policy that nobody touched',
        causes: ['Someone edited the object directly inside the Manager GUI, causing drift from Git.', 'Provider version upgrade changed default optional field behavior.'],
        resolution: ['Audit Manager Audit Log to identify the GUI hotfix; either port the fix into Git (`import`/update HCL) or revert it during maintenance.', 'Pin exact provider versions (`~> 0.6.x`) in `.terraform.lock.hcl`.']
      },
      {
        symptom: 'CI/CD pipeline fails with "Error acquiring the state lock"',
        causes: ['Previous pipeline crashed mid-run leaving a stale lock, or two PRs ran `apply` simultaneously.'],
        resolution: ['Verify no active apply is running in Manager Task View before manually running `terraform force-unlock <LOCK_ID>`.']
      }
    ],
    interviewQA: [
      { q: 'When should you use Terraform versus Ansible for Cisco Catalyst SD-WAN?', a: 'B1-B2: Use Terraform to build and track policies/templates; use Ansible for step-by-step operational tasks like upgrades or backups. Senior Detail: Terraform (`CiscoDevNet/sdwan`) is declarative—ideal for Config Groups, Feature Profiles, Prefix Lists, and drift detection. Ansible (`cisco.catalystwan`) is procedural—ideal for Day-0 onboarding, pre-flight audits, draining routers, and triggering backups.', difficulty: 'Senior' },
      { q: 'Why is committing `terraform.tfstate` into a Git repository a bad practice?', a: 'B1-B2: State files can contain secrets and cause conflicts when two engineers work at once. Senior Detail: State stores sensitive attributes in plaintext and lacks atomic locking in Git. Always use encrypted remote state backends with lock tables (S3+DynamoDB, Terraform Cloud, or Azure Blob) and strict IAM access.', difficulty: 'Senior' },
      { q: 'How do you handle an emergency 2 AM hotfix made directly in Manager GUI without breaking Terraform?', a: 'B1-B2: Document it right away and update Git to match the next morning so Terraform does not undo it. Senior Detail: Run a nightly scheduled `terraform plan -detailed-exitcode` job that flags out-of-band drift. Review the hotfix, commit the matching HCL change via fast-track PR, and re-verify a clean "No changes" plan.', difficulty: 'Principal' },
      { q: 'What is the biggest blast-radius risk of running `terraform apply` blindly on SD-WAN?', a: 'B1-B2: Deleting or replacing a shared object can break dozens of branches at once. Senior Detail: Always review `plan` outputs for `destroy` or `-/+ replace` lines on shared objects (site-lists, prefix-lists, SLA classes, global policies). Add `lifecycle { prevent_destroy = true }` to foundational objects and apply via staging Manager first.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Design a GitOps Pipeline for SD-WAN Policy Changes',
      objectives: ['Separate Terraform declarative repos from Ansible operational playbooks.', 'Define PR validation gates (`fmt`, `validate`, `plan`).', 'Document emergency break-glass drift reconciliation.'],
      steps: ['Outline repo directory layout (`modules/`, `envs/staging/`, `envs/prod/`, `playbooks/`).', 'Specify remote encrypted state backend + locking rules.', 'Write the 4-step break-glass reconciliation checklist after a 2 AM GUI fix.']
    },
    references: [REFS.terraformSdwan, REFS.ansibleSdwan, REFS.sdwanApi]
  });

  // 22. sdwan5d1-mig-mpls-to-sdwan-phases
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sdwan5d1-mig-mpls-to-sdwan-phases',
    title: 'Brownfield MPLS/DMVPN to SD-WAN Migration: Parallel Overlay, Wave Gates & Cutover',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Lead a zero-drama global migration from legacy MPLS/DMVPN routers to Catalyst SD-WAN using parallel overlay staging, DC TLOC gateway coexistence, wave-based cutovers, and deterministic rollback windows.',
    tags: ['Migration', 'Brownfield', 'MPLS', 'DMVPN', 'Wave Plan', 'Cutover'],
    overview: 'Ripping out legacy MPLS/DMVPN routers overnight invites catastrophic business downtime. Enterprise migrations succeed via the **Parallel Overlay (Strangler Fig) Pattern**: install SD-WAN hubs inside the data center *behind* core firewalls with mutual redistribution into legacy MPLS/BGP, migrate branches in **structured waves** (pilot -> small -> medium -> flagship), run dual-stack routing until business sign-off, and cancel legacy MPLS circuits only after a 30-day clean burn-in.',
    keyConcepts: [
      { term: 'Data Center Coexistence Bridge', detail: 'Connect Catalyst SD-WAN DC Hubs directly to the existing DC Core/MPLS PE via eBGP with strict **route tagging / AS-path control** so migrated SD-WAN sites talk seamlessly to un-migrated MPLS sites—preventing mutual redistribution loops.' },
      { term: 'Loop Prevention with BGP Communities', detail: 'Tag every route entering SD-WAN from MPLS with a unique community (e.g., `65000:100`) and block it from being re-advertised back into MPLS at another DC hub. Zero exceptions.' },
      { term: 'Wave Readiness & Hypercare', detail: 'Never migrate a site until WAN circuits test clean, LAN diagrams match actual switch ports, firewall rules are verified, and local smart-hands are scheduled. Provide 24-48h hypercare monitoring after every wave.' }
    ],
    architectureDetails: [
      { term: '4-Phase Migration Blueprint', title: '4-Phase Migration Blueprint', detail: 'Phase 1: Control Plane + DC Coexistence Hubs. Phase 2: Pilot (3-5 low-risk sites validating VoIP, ERP, printers, badge readers). Phase 3: Regional Factory Waves (repeatable 5-10 sites/week). Phase 4: Decommission legacy MPLS/DMVPN & cancel carrier contracts.' },
      { term: 'Legacy LAN Cutover Pattern', title: 'Legacy LAN Cutover Pattern', detail: 'Pre-cable the new SD-WAN router next to the legacy ISR/DMVPN router. During the cutover window, move only the single LAN uplink (or shift VRRP/OSPF/BGP metric) so rollback is literally moving one patch cable back in <2 minutes.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Audit legacy router configs for hidden surprises (*local DHCP pools, FXO/FXS analog voice ports, serial WANs, site-to-site crypto maps, IP helpers*) weeks before cutover. **Risk:** Mutual BGP redistribution without route tags creates global DC-to-DC routing loops.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Keep the legacy router powered on and untouched (with MPLS link live) throughout the cutover night + 48-hour burn-in. If critical ERP/voice fails, restore the legacy LAN patch cable or BGP preference inside 5 minutes.' }
    ],
    cliConfigs: [
      {
        title: 'DC Hub Coexistence BGP Loop-Prevention Policy (Simulated evidence)',
        label: 'DC Hub Coexistence BGP Loop-Prevention Policy (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN 17.15 (DC Hub) — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
ip bgp-community new-format
ip community-list standard FROM-LEGACY-MPLS permit 65000:100
!
route-map RM-MPLS-TO-SDWAN permit 10
 set community 65000:100 additive
!
route-map RM-SDWAN-TO-MPLS deny 10
 match community FROM-LEGACY-MPLS
route-map RM-SDWAN-TO-MPLS permit 20
 set community 65000:200 additive`
      },
      {
        title: 'Pre/Post Cutover Branch Parity Checklist (Simulated evidence)',
        label: 'Pre/Post Cutover Branch Parity Checklist (Simulated evidence)',
        platform: 'Branch Verification CLI — Simulated evidence',
        code: `! # Simulated evidence (Device tested: 0)
show ip bgp summary
show sdwan control connections | include up
show sdwan bfd summary
ping vrf 10 10.99.0.10 source 10.10.15.1 repeat 10
! Verify: 0% packet loss, RTT <= legacy MPLS baseline`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): DC Hub enforces BGP community tagging (`65000:100` inbound from MPLS, blocked outbound back into MPLS) eliminating dual-DC routing loops while allowing migrated SD-WAN branches to reach un-migrated legacy sites seamlessly.',
    troubleshooting: [
      {
        symptom: 'Migrated site suddenly sees traffic looping between two Data Center Hubs after cutover',
        causes: ['Missing BGP community filter during mutual redistribution between SD-WAN OMP and legacy MPLS.', 'One DC Hub redistributes a route learned from MPLS back into MPLS with a lower AD/metric.'],
        resolution: ['Verify `route-map` community tags on *every* DC Hub simultaneously.', 'Check `show ip bgp <prefix>` AS-path and communities on both DC Hubs and DC Core routers.']
      },
      {
        symptom: 'Branch VoIP phones or local printers stop working right after SD-WAN router swap',
        causes: ['Legacy router hosted local DHCP scope, `ip helper-address`, or analog FXS/SRST voice gateway that was missed during discovery.', 'QoS DSCP markings (`EF`) stripped or un-queued on new broadband circuit.'],
        resolution: ['Compare full legacy running-config against SD-WAN template checklist prior to every cutover.', 'Confirm DHCP relay, voice VLAN, and QoS shaping policies match legacy behavior.']
      }
    ],
    interviewQA: [
      { q: 'Why do you keep legacy MPLS routers connected at the Data Center during a branch migration?', a: 'B1-B2: So newly migrated SD-WAN branches can still talk to old branches that have not been moved yet. Senior Detail: Installing SD-WAN DC Hubs parallel to legacy MPLS PEs creates a temporary coexistence bridge. Combined with strict BGP community/route-tag loop prevention, sites migrate safely one wave at a time with zero "flag day" outages.', difficulty: 'Senior' },
      { q: 'What prevents catastrophic routing loops when redistributing between SD-WAN and legacy MPLS at two data centers?', a: 'B1-B2: Tag routes coming from MPLS so the second data center refuses to send them back into MPLS. Senior Detail: Stamp inbound MPLS routes with a BGP community (e.g., `65000:100`) and deny that exact community outbound toward MPLS on *all* DC Hubs. Apply symmetric tagging in reverse (`65000:200`) to guarantee loop-free dual-homing.', difficulty: 'Principal' },
      { q: 'What hidden legacy router features most frequently surprise teams on cutover night?', a: 'B1-B2: Old phone lines, local DHCP servers, and special backup VPNs hiding on the router. Senior Detail: Always parse legacy `show running-config` automatically weeks before cutover for DHCP pools, `ip helper-address`, analog FXS/FXO/PRI voice, SRST, static NATs, custom ACLs, and legacy crypto maps—none of which migrate automatically via simple routing templates.', difficulty: 'Senior' },
      { q: 'How long should you keep the legacy MPLS circuit active after a branch cuts over to SD-WAN?', a: 'B1-B2: Keep it as a safety net for a couple of weeks before canceling the contract. Senior Detail: Hold the legacy router powered on during the 48-hour burn-in for instant 5-minute physical rollback. Only issue carrier disconnect orders after 30 days of clean SLA telemetry covering a full month-end business close cycle.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Build a Brownfield MPLS-to-SD-WAN Migration Playbook',
      objectives: ['Design dual-DC coexistence with BGP community loop prevention.', 'Write a pre-cutover legacy config discovery checklist.', 'Define a 5-minute rollback decision tree.'],
      steps: ['Map `65000:100` (MPLS->SD-WAN) and `65000:200` (SD-WAN->MPLS) route-maps across DC-A and DC-B.', 'List 8 hidden legacy config items to audit before scheduling a branch cutover.', 'Document cutover night timeline (T-60m prep -> T-0 swap -> T+30m smoke test -> Go/No-Go rollback gate).']
    },
    references: [REFS.sdwanCvd, REFS.rfc4271, REFS.rfc1918]
  });

  // 23. sdwan5d1-fin-tco-roi-circuit-math
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sdwan5d1-fin-tco-roi-circuit-math',
    title: 'WAN TCO & Financial Engineering: MPLS Replacement, DIA Sizing & Contract Renewal',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Build a defensible 3-year WAN Total Cost of Ownership (TCO) and ROI business case comparing legacy MPLS against hybrid SD-WAN (DIA + broadband/LTE) while avoiding hidden licensing, support, and cloud egress costs.',
    tags: ['TCO', 'ROI', 'FinOps', 'MPLS', 'DIA', 'Licensing', 'Business Case'],
    overview: 'Principal architects win budget approvals in the CFO’s office, not just the CLI. A credible **SD-WAN TCO model** weighs **savings** (retiring expensive MPLS bandwidth, canceling legacy hardware maintenance, lowering cloud egress via colocation) honestly against **new costs** (Cisco DNA Advantage/Premier recurring subscriptions, dual DIA/broadband circuits, LTE/5G failover, Colo/Cloud Gateway VMs, SSE licensing, and migration labor).',
    keyConcepts: [
      { term: 'Unit Cost per Mbps Arbitrage', detail: 'Dedicated MPLS frequently costs 5x-15x more per Mbps than business-class broadband/DIA in North America and Western Europe—yet MPLS still holds SLA advantages in emerging markets or jitter-sensitive trading hubs.' },
      { term: 'Hidden Cost Traps', detail: 'Amateur business cases forget **recurring Cisco DNA subscriptions** (3- or 5-year renewals), **C8000V cloud compute + egress**, **SSE/Umbrella licenses**, **branch installation smart-hands**, and **early-termination fees (ETFs)** on existing MPLS contracts.' },
      { term: 'Coterminous Contract Staggering', detail: 'Align SD-WAN migration waves with natural **MPLS contract expiration dates** to avoid paying punishing carrier ETFs while capturing immediate savings as legacy circuits drop off.' }
    ],
    architectureDetails: [
      { term: 'Right-Sizing Bandwidth Growth', title: 'Right-Sizing Bandwidth Growth', detail: 'Factor 20-30% annual traffic growth (video conferencing, cloud backups, SaaS). Replacing a 20 Mbps MPLS link with 200 Mbps DIA + 200 Mbps broadband often costs *less* per month while delivering 20x capacity.' },
      { term: '3-Year NPV & Payback Period', title: '3-Year NPV & Payback Period', detail: 'Present leadership with three crisp numbers: **Upfront Transition Cost** (hardware, install, double-bubble overlap), **Annual Run-Rate Savings**, and **Breakeven Month** (typically Month 12-20 in well-scoped MPLS replacement programs).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never assume global broadband prices equal US/EU metro rates. **Risk:** Under-budgeting "double-bubble" months (paying both old MPLS and new DIA simultaneously during a 6-month migration) breaks CFO trust mid-project.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Run a **sensitivity table** (Best Case, Base Case, Conservative Case +20% cost variance) so even if a region retains MPLS longer than planned, the business case remains ROI-positive.' }
    ],
    cliConfigs: [
      {
        title: 'Synthetic 50-Site 3-Year TCO Comparison Model (Simulated evidence)',
        label: 'Synthetic 50-Site 3-Year TCO Comparison Model (Simulated evidence)',
        platform: 'Financial Model (Synthetic Documentation Values) — Simulated evidence',
        code: `# Simulated evidence (Device tested: 0) — Illustrative 50-Site Annual Run-Rate
# Legacy MPLS Model (2x 20-50 Mbps MPLS per site avg $1,400/site/mo):
  Circuits + HW Maint:        $840,000 / yr  ($2,520,000 / 3-yr)

# Hybrid SD-WAN Model (DIA + Broadband avg $420/site/mo):
  Circuits (DIA+BB+LTE):      $252,000 / yr
  DNA Subscriptions (est):    $110,000 / yr
  SSE / Cloud Colo (est):     $145,000 / yr
  Annual Run-Rate Total:      $507,000 / yr  ($1,521,000 / 3-yr)

# One-Time Migration (HW + Smart-Hands + 4mo Double-Bubble): ~$480,000
# 3-Year Net Savings: ~$519,000 | Payback Period: ~17 months`
      },
      {
        title: 'Circuit Renewal Alignment Tracker Format (Simulated evidence)',
        label: 'Circuit Renewal Alignment Tracker Format (Simulated evidence)',
        platform: 'Procurement CSV Template — Simulated evidence',
        code: `# Simulated evidence (Device tested: 0)
site_id,region,carrier,mpls_mrc_usd,contract_end,etf_usd,target_wave
1015,EMEA,CarrierA,1650,2027-02-28,0,Wave-1
1022,EMEA,CarrierB,1400,2027-06-30,4200,Wave-3
2011,AMER,CarrierC,1900,2027-01-31,0,Wave-1`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Clear 3-year synthetic financial model contrasts `$2.52M` legacy MPLS against `$1.52M` hybrid SD-WAN run-rate plus `$480K` transition cost—yielding ~$519K net savings and ~17-month payback.',
    troubleshooting: [
      {
        symptom: 'CFO rejects SD-WAN proposal because Year 1 spend is HIGHER than legacy MPLS',
        causes: ['Proposal buried upfront hardware, migration labor, and double-bubble circuit overlap costs without separating Year 1 CapEx/Transition from Year 2-3 OpEx savings.'],
        resolution: ['Present a clear 3-year cashflow chart highlighting the exact breakeven month and quantifying avoided MPLS bandwidth upgrade costs (20-30% YoY growth).']
      },
      {
        symptom: 'Actual Year 2 spend exceeds approved budget by 25%',
        causes: ['Forgot to include Cisco DNA subscription renewals, SmartNet, cloud egress charges, or carrier early-termination fees (ETFs).'],
        resolution: ['Build an exhaustive TCO checklist covering Circuits, HW, DNA Licenses, Cloud Compute/Egress, SSE, Smart-Hands, Double-Bubble, ETFs, and Ops Training before seeking approval.']
      }
    ],
    interviewQA: [
      { q: 'What are the most common hidden costs people forget in an SD-WAN business case?', a: 'B1-B2: Recurring software licenses, paying for both old and new circuits during migration, and installation fees. Senior Detail: Include DNA Advantage/Premier subscription renewals, SSE/Umbrella licensing, C8000V cloud compute + egress fees, smart-hands installation labor, carrier Early Termination Fees (ETFs), and the "double-bubble" overlap months.', difficulty: 'Senior' },
      { q: 'What is the "double-bubble" cost during an MPLS-to-SD-WAN migration?', a: 'B1-B2: Paying for both the old MPLS link and the new internet link at the same time while moving sites. Senior Detail: Safe parallel-overlay migrations require overlapping both circuits per site for 2-6 months (install, burn-in, cutover, 30-day hold). Budgeting it explicitly up front prevents surprise finance escalations mid-project.', difficulty: 'Senior' },
      { q: 'How do you minimize carrier Early Termination Fees (ETFs) during a multinational rollout?', a: 'B1-B2: Schedule each site’s migration right around when its old MPLS contract ends. Senior Detail: Map every carrier contract expiration date and ETF penalty into a procurement CSV, then sequence Wave 1-4 migrations starting with month-to-month and expiring contracts—keeping ETFs near zero.', difficulty: 'Principal' },
      { q: 'Why does replacing 20 Mbps MPLS with 200 Mbps DIA create strategic value beyond raw savings?', a: 'B1-B2: You get far more speed for less money so cloud apps actually work smoothly. Senior Detail: Beyond lower MRC, DIA avoids costly MPLS bandwidth upgrades needed for Teams/Zoom/SaaS growth and removes central DC firewall bottlenecks via local breakout—turning IT from a cost center into a business productivity enabler.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Build a 3-Year SD-WAN Business Case Worksheet',
      objectives: ['Separate Run-Rate OpEx from One-Time Transition costs.', 'Calculate Breakeven Month and 3-Year Net Savings.', 'Add Conservative/Base/Best-case sensitivity rows.'],
      steps: ['Model a 25-site fleet comparing dual MPLS vs DIA+Broadband+LTE using synthetic USD assumptions.', 'Explicitly line-item DNA subscriptions, SSE, smart-hands, and 4 months of double-bubble overlap.', 'Write a 3-sentence executive summary for a CFO audience.']
    },
    references: [REFS.sdwanCvd, REFS.sdwanCompat]
  });

  // 24. sdwan5d1-car-design-defense-rubric
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sdwan5d1-car-design-defense-rubric',
    title: 'Senior/Principal Architecture Defense: Answering Trade-Off, Failure & Scale Objections',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Prepare for Architecture Review Boards (ARBs) and Principal interviews with a structured defense rubric addressing trade-offs, failure domains, scale limits, security gaps, and cost objections concisely.',
    tags: ['Career', 'Principal', 'ARB', 'Architecture Defense', 'Trade-Offs', 'Leadership'],
    overview: 'Technical mastery alone does not pass a Principal Architecture Review Board or staff-level interview. Reviewers stress-test whether you can **name your trade-offs honestly**, quantify **blast radius and failure recovery**, justify **why you rejected alternatives**, and speak crisply at both **executive (business risk/cost)** and **engineering (packet/control plane)** altitudes.',
    keyConcepts: [
      { term: 'The 4-Part Defense Formula', detail: 'Answer every tough objection with: (1) **Direct Decision** (one sentence), (2) **Quantified Trade-Off** (what you gave up), (3) **Failure Mode & Mitigation** (what breaks first & how it recovers), and (4) **Trigger to Revisit** (when you would change designs).' },
      { term: 'Steel-Manning Alternatives', detail: 'Never trash competing approaches. Acknowledge where an alternative wins (e.g., "Direct IPsec is cheaper for tiny retail sites, but fails our latency SLA for ERP DB replication, which is why we selected Colo MVE hubs").' },
      { term: 'Failure-First Design Reviews', detail: 'Always present your architecture’s *worst single failure scenario* (e.g., full AWS region loss, ISP fiber cut, expired Root CA) unprompted—with verified recovery timers and runbook owners.' }
    ],
    architectureDetails: [
      { term: 'Classic ARB Objection Categories', title: 'Classic ARB Objection Categories', detail: 'Expect pushback across five axes: **Scale** (what breaks at 3x sites?), **Security** (what happens on DIA bypass?), **DR** (what if primary cloud region dies?), **Ops** (who fixes this at 3 AM?), and **Cost** (why not cheaper broadband-only?).' },
      { term: 'Altitude Switching', title: 'Altitude Switching', detail: 'Watch the room: give a VP/CFO SLA risk, cost payback, and timeline impact in 30 seconds; reserve OMP timers, FIA drop reasons, and BGP MED values for Principal peers who ask to zoom in.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Do not defend an untested claim as fact ("zero downtime guaranteed"). **Risk:** Hiding known limitations or labeling opinions as absolutes destroys credibility instantly during ARB/interview probing.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If a reviewer uncovers a valid flaw during your defense, pivot cleanly: acknowledge the gap, record it as an open Architecture Decision Record (ADR) action item with owner and mitigation test, rather than getting defensive.' }
    ],
    cliConfigs: [
      {
        title: '1-Page Architecture Decision Record (ADR) Template (Simulated evidence)',
        label: '1-Page Architecture Decision Record (ADR) Template (Simulated evidence)',
        platform: 'Markdown ADR Template — Simulated evidence',
        code: `# ADR-042: Adopt MRF + Dual-Metro Colo Over Flat Full-Mesh
# Simulated evidence (Device tested: 0)
Status: Proposed | Review Date: 2026-12-19
Context: 600 global branches; flat BFD mesh approaching scale & jitter limits.
Decision: Partition into 3 Access Regions (MRF) + 2 Colo Border pairs.
Trade-Offs: (+) 90% fewer BFD tunnels, predictable middle-mile SLA;
            (-) Adds Colo OpEx & Border complexity.
Failure Mode: Single Border loss -> ECMP failover to surviving Border (<3s).
Revisit Trigger: If regional site count doubles past 500 or cloud traffic >70%.`
      },
      {
        title: 'Self-Audit Scorecard Before ARB Review (Simulated evidence)',
        label: 'Self-Audit Scorecard Before ARB Review (Simulated evidence)',
        platform: 'ARB Readiness Rubric — Simulated evidence',
        code: `# Simulated evidence (Device tested: 0)
[x] Single points of failure mapped (power, fiber, carrier, region, CA)
[x] Explicit alternative rejected with data (not opinion)
[x] Quantified rollback time & owner documented
[x] Day-2 troubleshooting & monitoring team trained
[x] 3-year TCO incl. licenses, egress & double-bubble approved`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Concise ADR and 5-point ARB scorecard equip Principal candidates to defend design decisions objectively across scale, cost, failure domains, and Day-2 operability.',
    troubleshooting: [
      {
        symptom: 'Architecture review stalls in circular debate over vendor features or hypothetical edge cases',
        causes: ['Missing written decision criteria (SLAs, budget cap, compliance constraints) agreed on before the meeting.'],
        resolution: ['Anchor every debate back to explicit requirements and write unresolved hypotheticals into a time-boxed spike/POC ADR item.']
      },
      {
        symptom: 'Candidate gives deeply accurate CLI answers yet gets rejected at Principal interview level',
        causes: ['Dived straight into commands without clarifying business scale, constraints, failure trade-offs, or operational readiness.'],
        resolution: ['Open every design answer with 3 clarifying questions (scale/sites, SLAs/compliance, budget/ops team), then apply the 4-Part Defense Formula.']
      }
    ],
    interviewQA: [
      { q: 'How do you respond cleanly when an executive says: "Why are we spending money on MRF Borders instead of keeping it simple?"', a: 'B1-B2: State clearly that simple flat mesh hits real limits at our size and causes bigger outages. Senior Detail: Apply the 4-Part Formula: (1) Decision—MRF isolates faults regionally; (2) Trade-Off—small added Colo/Border cost; (3) Failure Mode—prevents one region’s ISP flaps from churning 600 global routers; (4) Revisit Trigger—for <200 single-region sites, flat mesh would indeed be better.', difficulty: 'Principal' },
      { q: 'Why do Principal architects always write down the alternatives they REJECTED in an ADR?', a: 'B1-B2: So nobody wastes time re-debating the same old options six months later. Senior Detail: Recording rejected options with concrete quantitative reasons (latency, cost, license limits, supportability) preserves institutional memory and prevents repeat bikeshedding during audits or leadership changes.', difficulty: 'Principal' },
      { q: 'What is the fastest way to lose credibility during a Senior/Principal architecture defense?', a: 'B1-B2: Claiming your design has zero downsides or cannot fail. Senior Detail: Every architecture trades one risk for another (complexity vs blast radius, cost vs latency, agility vs standardization). Owning your failure modes and showing verified mitigations builds immediate executive trust.', difficulty: 'Senior' },
      { q: 'How do you switch communication altitude smoothly between a CFO and a Lead Network Engineer?', a: 'B1-B2: Give the CFO money, risk, and timeline; give the engineer exact technical design details. Senior Detail: Lead with a 30-second executive framing (business outcome, cost, rollback risk). Keep deep technical proof (OMP summarization, QFP drops, BGP MED) layered behind follow-up questions so neither audience tunes out.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Defend Your MRF + Multicloud Architecture in a 1-Page ADR',
      objectives: ['Complete ADR-042 with concrete context, trade-offs, failure modes, and revisit trigger.', 'List 2 rejected alternatives with steel-manned pros/cons.', 'Practice a 90-second executive summary.'],
      steps: ['Draft Context, Decision, Trade-Offs, Failure Mode, and Revisit Trigger using synthetic 600-site data.', 'Write 2 tough reviewer objections (Cost, Security) and answer each using the 4-Part Defense Formula.', 'Score your draft against the 5-point ARB checklist.']
    },
    references: [REFS.sdwanCvd, REFS.sdwanMrf]
  });

  // 25. sdwan5d1-car-major-incident-comms
  addTopic(cisco, CAT, SUB_OPS, {
    id: 'sdwan5d1-car-major-incident-comms',
    title: 'Major WAN Incident Leadership: Bridge Triage, Stakeholder Comms & Postmortem Actions',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Lead high-severity P1 WAN outages calmly by separating technical troubleshooting from stakeholder communications, executing disciplined bridge roles, sending crisp executive updates, and running blameless postmortems.',
    tags: ['Incident Management', 'P1', 'Communications', 'Postmortem', 'Leadership', 'NOC'],
    overview: 'During a P1 global WAN outage, the best technical engineer should **never** simultaneously act as the executive spokesperson. High-performing teams separate three explicit bridge roles: **Incident Commander (IC)** (owns timeline, decisions, and stakeholder comms), **Technical Lead** (directs CLI/telemetry hypothesis testing), and **Scribe** (logs timestamps, commands run, and hypotheses tested)—ending every outage with a **blameless postmortem** producing tracked engineering fixes.',
    keyConcepts: [
      { term: 'Three-Role Bridge Separation', detail: 'IC runs the clock and keeps executives informed every 15-30 minutes. Tech Lead tests hypotheses bottom-up without distraction. Scribe documents every timestamp, change attempt, and result so nobody tries the same failed command twice.' },
      { term: 'Hypothesis-Driven Triage', detail: 'Stop random config changes during outages! State one testable hypothesis ("ISP-1 carrier peering drop in Frankfurt"), assign one owner to test it, read the evidence (`Simulated evidence` / telemetry), and update the board.' },
      { term: 'Blameless Postmortem (COE)', detail: 'Focus post-incident reviews strictly on **system weaknesses** (missing alert, lack of rollback gate, undocumented dependency)—never blaming an individual engineer. Track every action item with owner, priority, and due date.' }
    ],
    architectureDetails: [
      { term: 'Crisp Executive Update Structure', title: 'Crisp Executive Update Structure', detail: 'Every P1 update uses 4 lines: **Impact** (who/which sites/apps affected), **Current Status** (mitigating/investigating/restored), **Next Action** (one concrete step with ETA), and **Next Update Time** (e.g., 14:30 UTC).' },
      { term: 'Mitigate First, Root-Cause Second', title: 'Mitigate First, Root-Cause Second', detail: 'During an active P1, prioritize **restoring service** (rollback recent change, drain failing hub, fail over carrier) before spending hours capturing packet traces for perfect root-cause proof.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Maintain out-of-band communication channels (mobile dial-in, Teams/Slack mobile, cellular backup) so the incident bridge survives even if corporate WAN/VPN collapses. **Risk:** Making unapproved speculative CLI changes during a P1 frequently creates a *second* overlapping outage.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Track every emergency mitigation executed on the bridge inside a change record so temporary workarounds (e.g., bypassed hub, lowered VRRP priority, temporary ACL) are cleanly reverted once root cause is fixed.' }
    ],
    cliConfigs: [
      {
        title: 'P1 Executive Stakeholder Update Template (Simulated evidence)',
        label: 'P1 Executive Stakeholder Update Template (Simulated evidence)',
        platform: 'ITSM / Executive Comms — Simulated evidence',
        code: `# Simulated evidence (Device tested: 0)
[P1 UPDATE #2 | 14:15 UTC] Global SD-WAN EMEA Region Degraded
- Impact: 18 EMEA branches experiencing elevated latency (>180ms) to ERP.
  Voice/M365 via local DIA remains healthy.
- Status: Mitigating. Identified recent Border policy push (13:48 UTC)
  steering traffic via congested secondary colo link.
- Next Action: Reverting policy commit #a84f2c via GitOps pipeline (ETA 10 min).
- Next Update: 14:30 UTC (or sooner upon restoration).`
      },
      {
        title: 'Blameless Postmortem Action-Item Tracker (Simulated evidence)',
        label: 'Blameless Postmortem Action-Item Tracker (Simulated evidence)',
        platform: 'Post-Incident Review (COE) — Simulated evidence',
        code: `# Simulated evidence (Device tested: 0)
Incident ID: INC-2026-0912 | MTTR: 42 min | Root Cause: Unstaged Border Policy
Action Items:
1. [P1] Add automated canary SLA gate before Border policy push (Owner: NetAuto)
2. [P1] Alert on inter-region RTT >120ms for >2m (Owner: NetOps)
3. [P2] Add automated Git revert runbook to NOC wiki (Owner: SRE Lead)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Clear 4-line executive update communicates impact, status, rollback ETA, and next update time concisely; postmortem converts the incident into 3 concrete, owned engineering safeguards.',
    troubleshooting: [
      {
        symptom: 'P1 bridge becomes chaotic with 25 people talking simultaneously and VPs interrupting troubleshooting',
        causes: ['Missing Incident Commander role; technical engineers forced to answer executive status questions live.'],
        resolution: ['Split into one focused technical working bridge and one executive/stakeholder comms channel updated every 15 minutes by the IC.']
      },
      {
        symptom: 'Same type of SD-WAN outage recurs twice in the same quarter',
        causes: ['Postmortem stopped at "human error" instead of adding automated guardrails (canary gates, CI checks, alerts).'],
        resolution: ['Audit open postmortem action items monthly; enforce closure of P1 preventive engineering tasks before scheduling new feature rollouts.']
      }
    ],
    interviewQA: [
      { q: 'Why should the Incident Commander NOT be the same person typing CLI commands during a P1 outage?', a: 'B1-B2: Typing fixes while answering executive questions makes both jobs go badly. Senior Detail: Separating IC (comms, clock, decisions), Tech Lead (hypothesis testing), and Scribe (timeline logging) keeps engineers focused on packet/control recovery while stakeholders receive calm, predictable updates every 15 minutes.', difficulty: 'Senior' },
      { q: 'What is the golden rule of P1 outages: investigate root cause or restore service first?', a: 'B1-B2: Restore service first—figure out the deep mystery afterward. Senior Detail: During active business impact, roll back recent changes, drain sick nodes, or shift carriers immediately to drop MTTR. Capture basic snapshots (`admin-tech`, QFP counters) quickly *only* if they do not delay restoration.', difficulty: 'Senior' },
      { q: 'What 4 elements belong in every P1 executive update message?', a: 'B1-B2: Who is impacted, what is happening now, what we are doing next, and when the next update arrives. Senior Detail: Keep updates jargon-free: (1) Impact (sites/apps/users), (2) Current Status, (3) Next Concrete Action + ETA, and (4) Next Update Timestamp. Executives value predictability over premature guesses.', difficulty: 'Principal' },
      { q: 'Why do "blameless" postmortems prevent repeat outages far better than punishing engineers?', a: 'B1-B2: When people fear getting fired, they hide mistakes instead of helping fix the broken system. Senior Detail: Blameless COEs uncover missing automated safeguards (e.g., lack of CI canary gates, ambiguous runbooks, missing alerts). Fixing the system ensures *no* engineer can trigger the exact same outage again.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Run a Tabletop P1 WAN Outage Simulation',
      objectives: ['Assign IC, Tech Lead, and Scribe roles.', 'Write 2 timed executive updates (Investigating -> Mitigating).', 'Produce 3 concrete, owned postmortem action items.'],
      steps: ['Simulate a P1 outage caused by an un-tested Border control policy change impacting 18 EMEA sites.', 'Draft Update #1 (T+10m, investigating) and Update #2 (T+25m, rolling back Git commit).', 'Write a blameless 3-item postmortem converting symptoms into automated prevention gates.']
    },
    references: [REFS.sdwanCvd, REFS.sdwanUpgrade]
  });

})();
