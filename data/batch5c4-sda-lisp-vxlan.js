/**
 * Batch 5C.4 Cisco SD-Access Enterprise Fabric Masterclass — Module: LISP Control Plane & VXLAN-GPO Data Plane (20 Topics)
 * - Subcategory 1: sda-lisp-control-plane (10 topics, IDs: sda5c4-lisp-*)
 * - Subcategory 2: sda-vxlan-data-plane-mtu (10 topics, IDs: sda5c4-vxlan-*)
 *
 * Governance notes:
 * - All CLI outputs, packet decodes, and operational examples are marked Simulated evidence (Device tested: 0).
 * - Synthetic addressing uses RFC 5737 / RFC 1918 ranges only. No credentials, secrets, or employer data.
 * - Offline compatible (<script defer>, zero fetch/imports).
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
    if (!sub.topics.some((t) => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') vendor.estimatedHours += hours;
    }
  };

  const CAT = {
    id: 'sda-enterprise-fabric-masterclass',
    name: 'Cisco SD-Access Enterprise Fabric Masterclass',
    icon: '🕸️',
    summary: 'Production-grade Cisco SD-Access campus fabric architecture, node roles, VNs/SGTs, multi-site transit, IS-IS underlay, LAN Automation, MTU 9100, BFD, multicast, security, and deep troubleshooting.'
  };

  const SUB_LISP = {
    id: 'sda-lisp-control-plane',
    name: 'LISP Control Plane Internals, Pub/Sub & Endpoint Mechanics',
    summary: 'LISP Pub/Sub vs classic Map-Request/Reply, MS/MR registration, IID-to-VN mapping, SISF host onboarding, mobility, Anycast Gateway, extranet leaking, negative replies, scaling, and CLI triage.'
  };

  const SUB_VXLAN = {
    id: 'sda-vxlan-data-plane-mtu',
    name: 'VXLAN-GPO Data Plane, MTU Budgeting, ASIC Pipeline & Packet Analysis',
    summary: 'VXLAN-GPO header encoding (UDP 4789), BUM/HER flooding, exact MTU overhead budgets, PMTUD blackholes, Catalyst 9000 UADP/Silicon One forwarding, QoS, ECMP entropy, MACsec, Wireshark, and drop counters.'
  };

  const REFS = {
    rfc9300: 'https://www.rfc-editor.org/rfc/rfc9300',
    rfc9301: 'https://www.rfc-editor.org/rfc/rfc9301',
    rfc6830: 'https://www.rfc-editor.org/rfc/rfc6830',
    rfc6833: 'https://www.rfc-editor.org/rfc/rfc6833',
    rfc7348: 'https://www.rfc-editor.org/rfc/rfc7348',
    rfc791: 'https://www.rfc-editor.org/rfc/rfc791',
    rfc8200: 'https://www.rfc-editor.org/rfc/rfc8200',
    rfc4821: 'https://www.rfc-editor.org/rfc/rfc4821',
    rfc8899: 'https://www.rfc-editor.org/rfc/rfc8899',
    rfc2474: 'https://www.rfc-editor.org/rfc/rfc2474',
    rfc2983: 'https://www.rfc-editor.org/rfc/rfc2983',
    rfc5737: 'https://www.rfc-editor.org/rfc/rfc5737',
    vxlanGpoDraft: 'https://datatracker.ietf.org/doc/draft-smith-vxlan-group-policy/',
    lispPubSubDraft: 'https://datatracker.ietf.org/doc/draft-ietf-lisp-pubsub/',
    sdaDesignGuide: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html',
    sdaSegGuide: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-segmentation-design-guide.html',
    ciscoSdaOverview: 'https://www.cisco.com/c/en/us/solutions/enterprise-networks/software-defined-access/index.html',
    c9300Lisp1712: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/lisp/b_1712_lisp_9300_cg.html',
    c9300Macsec1712: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sec/b_1712_sec_9300_cg/configuring_macsec.html',
    c9300Qos1712: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/qos/b_1712_qos_9300_cg.html',
    c9300SysMgmt1712: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sys_mgmt/b_1712_sys_mgmt_9300_cg.html',
    uadpWp: 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/white-paper-c11-740778.html',
    wsVxlan: 'https://www.wireshark.org/docs/dfref/v/vxlan.html',
    wsLisp: 'https://www.wireshark.org/docs/dfref/l/lisp.html'
  };

  // =========================================================================
  // SUBCATEGORY 1: sda-lisp-control-plane (10 Topics)
  // =========================================================================

  // 1. LISP Pub/Sub vs Classic Map-Request/Map-Reply
  addTopic(cisco, CAT, SUB_LISP, {
    id: 'sda5c4-lisp-pubsub-vs-classic',
    title: 'LISP Pub/Sub vs Classic Map-Request/Map-Reply: Session Scaling & IOS XE Evolution',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect and operate the transition from pull-based classic LISP (UDP 4342) to push-based LISP Publish/Subscribe (TCP 4342 reliable transport) in Cisco SD-Access fabrics, understanding IOS XE release evolution, RFC 9300/9301 semantics, and convergence failure modes.',
    tags: ['LISP', 'Pub/Sub', 'RFC 9300', 'RFC 9301', 'Reliable Transport', 'SD-Access', 'IOS XE'],
    overview: 'Early Cisco SD-Access fabrics relied on **classic LISP** (originating from RFC 6830/6833, later updated by **RFC 9300** data plane and **RFC 9301** control plane), where ingress Fabric Edge (xTR) nodes pulled EID-to-RLOC mappings on demand via UDP/4342 **Map-Request** and **Map-Reply** messages. At scale, UDP pull lookups suffered first-packet drop latency, complex Solicit-Map-Request (SMR) invalidations during roams, and unacknowledged registration refreshes. Modern SD-Access (IOS XE 17.3.x+ with Catalyst Center 2.2+/2.3+) uses **LISP Publish/Subscribe (Pub/Sub)** over **TCP port 4342** reliable transport—pushing prefix/subnet reachability (primarily for Border/default/extranet/summary updates, alongside selective or full subscription models) directly from Control Plane (MS/MR) nodes to subscribed Fabric Edge and Border xTRs.',
    keyConcepts: [
      { term: 'Classic Pull Model (UDP 4342) & SMR Churn', detail: 'In classic LISP, an ITR that lacks a map-cache entry sends a UDP Map-Request to the Map-Resolver (MR). The MR encapsulates or forwards it toward the Map-Server/egress xTR. During endpoint moves, the MS triggers SMR messages forcing stale ITRs to re-query—introducing transient UDP packet loss and CPU spikes during mass roaming or Wi-Fi controller failovers.' },
      { term: 'LISP Reliable Transport & Pub/Sub (TCP 4342)', detail: 'Pub/Sub establishes a persistent, stateful TCP/4342 session between every xTR and its configured Control Plane nodes. Registration updates use acknowledged reliable transport instead of blind periodic UDP Map-Registers, and subscribed xTRs receive incremental Map-Notify/Publication pushes whenever subscribed EIDs (e.g., `0.0.0.0/0`, extranet prefixes, or shared pools) change.' },
      { term: 'RFC 9300 vs RFC 9301 vs SD-Access Reality', detail: 'RFC 9300 standardizes the LISP Data Plane (UDP 4341 encapsulation), while RFC 9301 standardizes the Control Plane (UDP 4342). Critically, Cisco SD-Access uses **RFC 9301-style LISP control plane** (plus Cisco Pub/Sub & BGP/extranet extensions) paired with a **VXLAN-GPO (UDP 4789)** data plane—NOT UDP 4341 LISP data-plane encapsulation.' },
      { term: 'IOS XE Version Evolution & Mixed-Mode Caution', detail: 'Classic UDP LISP dominated IOS XE 16.x (SD-Access 1.x). LISP Pub/Sub emerged in IOS XE 17.3.x for SD-Access fabrics, expanded in 17.6.x/17.9.x/17.12.x with IPv6 underlay, BGP-less border simplification, and improved multicast/scale. Mixing classic and Pub/Sub semantics across mismatched IOS XE trains requires explicit Catalyst Center template verification.' }
    ],
    architectureDetails: [
      'TCP Session Fan-Out Calculation: Each Fabric Edge switch opens one persistent TCP/4342 session per Control Plane node (typically 2 sessions for HA). A 500-edge campus fabric produces 1,000 TCP control-plane sessions per Control Plane pair—far lighter than a full iBGP mesh (124,750 peerings) while removing UDP Map-Request storms.',
      'What Gets Pushed vs Pulled in Production: Even with Pub/Sub enabled, SD-Access does NOT blindly push every single `/32` host endpoint to every Fabric Edge switch (which would waste TCAM on small access switches). Instead, Pub/Sub pushes default/border/extranet/subnet-level mappings, while intra-fabric `/32` host entries remain demand-resolved or selectively subscribed depending on fabric design.',
      'Precondition & Risk Warning: Migrating an existing classic UDP SD-Access fabric to LISP Pub/Sub is a disruptive control-plane transition that must be orchestrated through Catalyst Center during a maintenance window. Verify underlay ACLs/firewalls permit **both TCP 4342 and UDP 4342** between every Fabric Edge/Border loopback (`Loopback0`) and every Control Plane loopback.',
      'Deterministic Rollback: Export pre-change `show lisp session` and `show lisp all instance-id * map-cache` snapshots plus Catalyst Center backup. If TCP sessions fail to reach `Established` due to MTU/firewall blocking, restore permit rules for TCP/4342 or roll back the fabric site control-plane mode via Catalyst Center before re-enabling edge ports.'
    ],
    cliConfigs: [
      {
        title: 'Fabric Control Plane — LISP Pub/Sub Reliable Transport & Session Check (Simulated)',
        label: 'Control Plane Pub/Sub Verification',
        platform: 'Cisco Catalyst 9500 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Verify persistent TCP/4342 reliable transport sessions on Control Plane node
CP-01# show lisp session
Sessions for VRF default, total: 4, established: 4
Peer                           State      Up/Down        In/Out    Users
192.0.2.11                     Up         14d06h12m      842/1290  4
192.0.2.12                     Up         14d06h11m      819/1284  4
192.0.2.21                     Up         14d06h10m      1104/992  4
192.0.2.22                     Up         14d06h10m      1098/988  4

! Confirm Pub/Sub subscription table on Map-Server (simulated excerpt)
CP-01# show lisp instance-id 4099 ipv4 publication
LISP IPv4 Publication for IID 4099 (VN: CORP_VN)
  Prefix              Publisher          Age        State
  0.0.0.0/0           192.0.2.21, .22    14d06h     Published
  10.10.20.0/24       192.0.2.11         02d11h     Published
  198.51.100.0/24     192.0.2.21, .22    14d06h     Published`
      },
      {
        title: 'Fabric Edge — LISP Router Pub/Sub Reference Stanza (Simulated)',
        label: 'Fabric Edge Pub/Sub Config Pattern',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Simulated SD-Access IOS XE 17.12 Fabric Edge LISP control-plane excerpt
router lisp
 locator-table default
 service ipv4
  encapsulation vxlan
  map-resolver 192.0.2.1
  map-resolver 192.0.2.2
  map-cache 0.0.0.0/0 map-request
  exit-service-ipv4
 !
 instance-id 4099
  dynamic-eid CORP_10_10_20_0
   database-mapping 10.10.20.0/24 ipv4-interface Vlan1021 priority 1 weight 100
   map-server 192.0.2.1 key 6 <REDACTED>
   map-server 192.0.2.2 key 6 <REDACTED>
   exit-dynamic-eid
  service ipv4
   eid-table vrf CORP_VN
   map-cache 0.0.0.0/0 map-request
   use-map-resolver 192.0.2.1
   use-map-resolver 192.0.2.2
   exit-service-ipv4
  exit-instance-id
 exit`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `show lisp session` displays every Fabric Edge and Border loopback in `Up` state over TCP/4342 with non-zero bidirectional message counters (`In/Out`), and `show lisp instance-id 4099 ipv4 publication` confirms subscribed prefixes (`0.0.0.0/0`, border summaries) are actively published without UDP SMR churn.',
    comparisonTable: {
      title: 'Classic LISP (UDP 4342) vs LISP Pub/Sub (TCP 4342) in SD-Access',
      headers: ['Dimension', 'Classic LISP (IOS XE 16.x)', 'LISP Pub/Sub (IOS XE 17.3+)', 'Operational Impact'],
      rows: [
        ['Transport Protocol', '`UDP/4342` (connectionless)', '`TCP/4342` reliable transport + `UDP/4342` compat', 'Eliminates lost refreshes; requires TCP/4342 open in underlay'],
        ['Lookup Mechanism', 'Pull-on-demand (Map-Request/Reply)', 'Push subscriptions for prefixes + selective pull', 'Faster convergence for border/extranet/default routes'],
        ['Mobility Invalidation', 'SMR (Solicit-Map-Request) storms', 'Targeted Publication withdraw/update', 'Lower control-plane CPU spike during mass roaming'],
        ['Session State', 'Soft-state periodic keepalives (60s)', 'Stateful TCP session with rapid failure detection', 'Immediate peer-down visibility via `show lisp session`'],
        ['RFC Alignment', 'RFC 6830 / 6833 heritage', 'RFC 9301 + `draft-ietf-lisp-pubsub`', 'Data plane remains VXLAN-GPO (UDP 4789), not UDP 4341']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Fabric Edge `show lisp session` stays stuck in `Idle` or `Init` after IOS XE 17.x upgrade or underlay ACL change',
        causes: ['Underlay firewall or loopback ACL permits `UDP/4342` (legacy rule) but drops `TCP/4342`.', 'Control Plane `Loopback0` unreachable or asymmetric route causes TCP 3-way handshake failure.', 'Pre-shared authentication key mismatch or clock/FIPS mismatch across Catalyst Center provisioning.'],
        resolution: ['Verify underlay reachability between edge and CP loopbacks (`ping 192.0.2.1 source Loopback0`).', 'Inspect underlay ACL hit counters and permit `tcp any any eq 4342` (scoped to fabric loopback subnet) in both directions.', 'Check `show lisp session detail` and re-sync control-plane device settings from Catalyst Center only after TCP reachability passes.']
      },
      {
        symptom: 'First packet loss and intermittent blackholing persist on a Fabric Edge even though Pub/Sub is enabled',
        causes: ['Node is running a legacy IOS XE train where a specific address family (e.g., IPv6 or L2) fell back to classic pull mode.', 'Map-cache entry exceeds hardware TCAM ceiling, forcing software punting or repeated gleaning.'],
        resolution: ['Inspect `show lisp instance-id <iid> ipv4 subscription` and `show lisp all statistics` to confirm Pub/Sub is active for the affected IID.', 'Verify hardware scale (`show platform software fed switch active matm` / TCAM utilization) and confirm IOS XE version matches Catalyst Center compatibility matrix.']
      }
    ],
    interviewQA: [
      { q: 'Why did Cisco SD-Access move from classic UDP Map-Request/Map-Reply to LISP Pub/Sub over TCP 4342?', a: 'B1-B2: Classic LISP pulled routes on demand over UDP, which could drop packets and react slowly when endpoints moved. Pub/Sub uses reliable TCP sessions so Control Plane nodes push updates immediately. Senior Detail: TCP/4342 reliable transport removes blind 60-second soft-state refresh traffic and replaces broadcast-like SMR storms during mass roaming with targeted delta publications—cutting convergence jitter on border/extranet/default changes and giving operators explicit `Up/Down` session telemetry.', difficulty: 'Senior' },
      { q: 'Does RFC 9300 govern the data plane encapsulation used inside Cisco SD-Access fabrics?', a: 'B1-B2: No—SD-Access uses VXLAN-GPO on UDP 4789 for the data plane, not native LISP UDP 4341. Senior Detail: RFC 9300 defines the LISP Data Plane (UDP 4341), whereas RFC 9301 defines the LISP Control Plane (UDP 4342). Cisco SD-Access adopts RFC 9301 control-plane concepts (plus Pub/Sub and Cisco extensions) paired with **VXLAN-GPO (UDP 4789)** so Catalyst 9000 ASICs can encode both the VNI (VN/BD) and the 16-bit TrustSec SGT in a single hardware-accelerated header.', difficulty: 'Principal' },
      { q: 'If LISP Pub/Sub pushes updates proactively, why does a 500-switch Fabric Edge access node still not crash from storing 500,000 `/32` host routes?', a: 'B1-B2: Access switches do not need to subscribe to every single host `/32` in the entire campus. Senior Detail: SD-Access scopes subscriptions carefully—Fabric Edge nodes receive default/border/extranet/summary prefixes via Pub/Sub, while remote `/32` intra-fabric hosts can still be learned lazily via map-cache demand or aggregated behind subnet/default entries depending on the LISP mode and Border type, protecting finite Catalyst 9300 LPM/host TCAM.', difficulty: 'Principal' },
      { q: 'What single firewall rule mistake most commonly breaks a classic-to-Pub/Sub SD-Access migration?', a: 'B1-B2: Forgetting to open TCP port 4342 when only UDP port 4342 was previously allowed. Senior Detail: Underlay ACLs between Fabric Edge loopbacks and Control Plane loopbacks historically permitted only `udp 4342` (plus `udp 4789` data plane). Without bidirectional `tcp 4342` (and ensuring underlay PMTUD allows full TCP segments), reliable transport sessions stay `Init`/`Idle` and published routes never populate.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Audit Classic vs Pub/Sub LISP Control-Plane Transport Requirements',
      objectives: ['Differentiate UDP 4342, TCP 4342, and UDP 4789 roles in SD-Access', 'Validate session health and publication state from simulated CLI captures'],
      steps: [
        'Draft an underlay loopback ACL permitting minimal control-plane (`TCP/UDP 4342`) and data-plane (`UDP 4789`) traffic between `192.0.2.0/26` fabric loopbacks only.',
        'Trace packet sequence for a Fabric Edge reboot: TCP 3-way handshake -> session `Up` -> subscription registration -> publication of `0.0.0.0/0` border RLOCs.',
        'Explain why blocking ICMP Fragmentation Needed on the underlay can stall a large Pub/Sub initial table dump over TCP 4342 even when small keepalives succeed.'
      ]
    },
    references: [
      { label: 'RFC 9300 — The Locator/ID Separation Protocol (LISP) Data Plane', url: REFS.rfc9300 },
      { label: 'RFC 9301 — LISP Control Plane', url: REFS.rfc9301 },
      { label: 'IETF draft-ietf-lisp-pubsub — LISP Publish/Subscribe Extension', url: REFS.lispPubSubDraft },
      { label: 'Cisco SD-Access Solution Design Guide (CVD)', url: REFS.sdaDesignGuide }
    ]
  });

  // 2. Map-Server (MS), Map-Resolver (MR) & Control Plane Registration Flow
  addTopic(cisco, CAT, SUB_LISP, {
    id: 'sda5c4-lisp-ms-mr-registration',
    title: 'LISP Map-Server (MS), Map-Resolver (MR) & Control Plane Registration Flow (UDP/TCP 4342)',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Trace the exact end-to-end packet flow between Fabric Edge (xTR), Map-Server (MS), Map-Resolver (MR), and Fabric Border nodes during endpoint registration, authentication, and EID lookup resolution.',
    tags: ['LISP', 'Map-Server', 'Map-Resolver', 'Map-Register', 'Map-Notify', 'UDP 4342', 'xTR'],
    overview: 'Every SD-Access Control Plane node colocates two logical LISP roles: **Map-Server (MS)** and **Map-Resolver (MR)**. The MS acts as the authoritative database that accepts authenticated **Map-Register** messages from xTRs (Fabric Edge and Border nodes) and acknowledges them via **Map-Notify**. The MR receives **Map-Request** (or encapsulated Map-Request) lookups from ingress xTRs and either answers directly in proxy-reply mode (standard in SD-Access) or forwards them toward the authoritative MS/egress xTR.',
    keyConcepts: [
      { term: 'Map-Server (MS) Role & Site Authentication', detail: 'The MS maintains the fabric-wide **Site Registration Database** (`EID -> RLOC(s)`). Each xTR authenticates its Map-Register using an HMAC-SHA-1/SHA-256 key configured per site/IID (`key 6` / Type-6 encrypted). Unauthenticated or mismatched-key registrations are silently dropped—triggering blackholed endpoints.' },
      { term: 'Map-Resolver (MR) Role & Proxy-Reply', detail: 'Classic Internet LISP forwards Encapsulated Map-Requests (`ECMR`) to the owning egress xTR so the ETR replies directly. Cisco SD-Access configures the MS with **proxy-reply** (or Pub/Sub state), so the CP node replies authoritatively on behalf of the fabric—shielding access switches from direct Map-Request floods and accelerating lookup latency.' },
      { term: 'Dual-CP Registration Rule (Active-Active)', detail: 'In a redundant 2-CP fabric, EVERY Fabric Edge and Border node registers simultaneously to **both** Map-Servers (`192.0.2.1` and `192.0.2.2`). Control Plane nodes do NOT natively run an east-west database sync protocol between themselves in standard SD-Access; symmetry relies on every xTR registering to all MS nodes!' },
      { term: 'Map-Notify Confirmation Loop', detail: 'When an xTR sets the `M` (Want-Map-Notify) bit in a Map-Register, the MS echoes back a **Map-Notify** confirming the binding was accepted (and updating priority/weight or detecting stale duplicates on another xTR).' }
    ],
    architectureDetails: [
      'UDP 4342 Encapsulated Control Messages: An Encapsulated Map-Request adds an extra outer IP/UDP 4342 header with LISP message type `8` (ECM), wrapping an inner IP/UDP 4342 Map-Request (type `1`). Packet captures must account for double-UDP headers when troubleshooting MR forwarding.',
      'No Native MS-to-MS Sync Trap: If a partial underlay outage allows Edge-1 to reach CP-01 (`192.0.2.1`) while dropping packets to CP-02 (`192.0.2.2`), CP-01 knows Endpoint A while CP-02 does NOT! Any remote Edge querying CP-02 receives a negative reply or stale location—classic split-brain symptom.',
      'Precondition & Risk Warning: Always validate symmetric reachability from every xTR loopback to ALL Control Plane loopbacks before onboarding production endpoints. Changing the LISP Map-Server authentication key manually on a single node breaks registrations immediately and drops traffic to all hosts owned by that xTR.',
      'Deterministic Rollback: Keep Catalyst Center as the single source of truth for CP/MS/MR keys. Before altering underlay routing toward CP loopbacks, save `show lisp site` counts on both CP-01 and CP-02; if registration counts diverge by >1%, revert the routing policy or ACL change immediately.'
    ],
    cliConfigs: [
      {
        title: 'Control Plane — Verify Map-Server Site Registrations & Keys (Simulated)',
        label: 'MS Registration Status',
        platform: 'Cisco Catalyst 9500 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Compare registered site count and EID prefixes across CP-01 and CP-02
CP-01# show lisp site summary
LISP Site Registration Information
* = Some locators are down or unreachable
# = Some registrations are sourced by reliable transport

Total site registrations: 142
Total EID prefixes:       3840 (IPv4: 3210, IPv6: 480, MAC: 150)

CP-01# show lisp site eid-record instance-id 4099 10.10.20.55/32
Site name:         SITE-BLDG1
Allowed locators:  any
EID-prefix:        10.10.20.55/32 instance-id 4099
  First registered: 01:14:22
  Last registered:  00:00:18
  Routing table tag: 0
  Origin:          dynamic
  Merge active:    No
  Proxy reply:     Yes
  TTL:             1d00h
  State:           complete
  Registration errors:
    Authentication failures:   0
    Allowed locators mismatch: 0
  ETR 192.0.2.11, last registered 00:00:18, no proxy-reply, map-notify
                  TTL 1d00h, no merge, hash-function sha1, nonce 0x1A2B3C4D-0x99887766
                  state complete, no security-capability
                  xTR-ID 0x00112233-0x44556677-0x8899AABB-0xCCDDEEFF
                  site-ID unspecified`
      },
      {
        title: 'Fabric Edge — Confirm Map-Register & Map-Notify Counters (Simulated)',
        label: 'xTR Register/Notify Counters',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Check outbound Map-Register and inbound Map-Notify counters on Fabric Edge
FE-11# show lisp instance-id 4099 ipv4 statistics | section Control Plane|Map-
  Map-Requests in/out:                  412 / 1892
  Map-Replies in/out:                   1888 / 0
  Map-Registers in/out:                 0 / 48210
  Map-Notifies in/out:                  48204 / 0
  Map-Register Auth Failures:           0
  Map-Request Timeouts:                 4

! Confirm MS/MR loopback reachability with DF-bit jumbo check
FE-11# ping 192.0.2.1 source Loopback0 size 1500 df-bit repeat 5
FE-11# ping 192.0.2.2 source Loopback0 size 1500 df-bit repeat 5`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Both CP-01 and CP-02 show matching site and EID counts (`3840`), `Authentication failures: 0`, `Proxy reply: Yes`, and `State: complete`. Fabric Edge `Map-Registers out` (`48210`) closely tracks `Map-Notifies in` (`48204`).',
    comparisonTable: {
      title: 'LISP Control Plane Message Types (RFC 9301, Port 4342)',
      headers: ['Type Code', 'Message Name', 'Direction', 'Primary Role in SD-Access'],
      rows: [
        ['`1`', 'Map-Request', 'ITR → MR / ETR', 'Requests RLOC binding for an unknown destination EID'],
        ['`2`', 'Map-Reply', 'MS (Proxy) / ETR → ITR', 'Returns EID-to-RLOC mapping, priority, weight, and TTL'],
        ['`3`', 'Map-Register', 'ETR → MS', 'Registers locally attached endpoint EID(s) with RLOC `Loopback0`'],
        ['`4`', 'Map-Notify', 'MS → ETR', 'Acknowledges Map-Register receipt (or notifies old ETR of roam)'],
        ['`8`', 'Encapsulated Control Msg (ECM)', 'ITR → MR → ETR', 'Wraps a Map-Request for forwarding through the Map-Resolver']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Endpoints attached to FE-11 work for half the campus and fail for the other half',
        causes: ['CP-01 has the registration for `10.10.20.55/32`, but CP-02 does not due to asymmetric underlay failure or bad MS key for CP-02.', 'Remember: standard SD-Access CP nodes do NOT replicate EID registrations peer-to-peer.'],
        resolution: ['Run `show lisp site eid-record instance-id 4099 10.10.20.55/32` on BOTH CP-01 and CP-02.', 'Verify `Map-Registers` reach the missing CP loopback and check `Authentication failures` counter; restore underlay reachability or re-push CP config from Catalyst Center.']
      },
      {
        symptom: '`show lisp site` increments `Authentication failures` rapidly on Control Plane',
        causes: ['Mismatched HMAC shared key between xTR and Map-Server (common after manual CLI edit or partial reprovision).', 'Corrupted registration packets or wrong `xTR-ID` after RMA loopback IP reuse without cleanup.'],
        resolution: ['Compare Catalyst Center-provisioned LISP site key state against both nodes (never paste plaintext keys into tickets!).', 'Re-provision the affected Fabric Edge through Catalyst Center and verify `Authentication failures` stops incrementing.']
      }
    ],
    interviewQA: [
      { q: 'How do two SD-Access Control Plane nodes stay synchronized with each other?', a: 'B1-B2: They do not directly sync endpoint tables with each other—every Fabric Edge and Border switch registers simultaneously to both Control Plane nodes. Senior Detail: This active-active shared-nothing registration model avoids east-west sync bugs, but creates an important failure mode: if an underlay partition lets Edge-A reach CP-1 but not CP-2, the two Map-Servers diverge immediately, causing intermittent traffic failures depending on which MR another Edge queries.', difficulty: 'Senior' },
      { q: 'Why does SD-Access enable `proxy-reply` on the Map-Server instead of forwarding Map-Requests to every Fabric Edge switch?', a: 'B1-B2: Proxy-reply lets the Control Plane answer lookups directly without bothering the access switch. Senior Detail: Forwarding Encapsulated Map-Requests to edge ETRs adds extra hop latency, exposes access-switch CPUs to remote lookup storms, and complicates asymmetric firewalling. With `proxy-reply` (or Pub/Sub), the CP node answers authoritatively from its complete site database.', difficulty: 'Senior' },
      { q: 'What is the purpose of the `xTR-ID` field inside a LISP Map-Register packet?', a: 'B1-B2: It uniquely identifies which specific switch sent the registration. Senior Detail: When multiple ETRs share the same RLOC or during dual-homing / wireless mobility events, the `xTR-ID` (128-bit unique identifier) lets the Map-Server distinguish registrations from distinct switches, preventing one switch from accidentally deleting or merging another switch’s EID entry.', difficulty: 'Principal' },
      { q: 'In a packet capture of port 4342, what distinguishes a Map-Register from a Map-Notify?', a: 'B1-B2: Map-Register (Type 3) goes from the Edge/Border to the Map-Server; Map-Notify (Type 4) comes back from the Map-Server to acknowledge it. Senior Detail: Map-Register includes the `M` (Want-Map-Notify) bit and HMAC authentication data; Map-Notify echoes the matching **nonce** and auth signature so the ETR can cryptographically confirm the exact registration was stored (and detects roam deregistration notifications).', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Dual-CP Split-Brain Detection Drill',
      objectives: ['Detect MS registration divergence between CP-01 and CP-02', 'Verify nonce/key integrity via simulated counters'],
      steps: [
        'Compare `show lisp site summary` output counts across CP-01 and CP-02 and flag any delta exceeding 0 EIDs during steady state.',
        'Trace what happens to a flow from FE-12 to FE-11 if FE-11 loses reachability to CP-02 while CP-01 remains up.',
        'Document why increasing `map-cache` TTL without fixing the underlay partition only masks the outage temporarily until hosts roam.'
      ]
    },
    references: [
      { label: 'RFC 9301 — LISP Control Plane (MS/MR Message Formats)', url: REFS.rfc9301 },
      { label: 'RFC 6833 — LISP Map-Server Interface (Legacy Reference)', url: REFS.rfc6833 },
      { label: 'Catalyst 9300 IOS XE 17.12 LISP Configuration Guide', url: REFS.c9300Lisp1712 },
      { label: 'Cisco SD-Access Solution Design Guide (CVD)', url: REFS.sdaDesignGuide }
    ]
  });

  // 3. EID-to-RLOC Database Structure, IID to VN Mapping & Address Families
  addTopic(cisco, CAT, SUB_LISP, {
    id: 'sda5c4-lisp-eid-rloc-iid-af',
    title: 'LISP EID-to-RLOC Database Structure, Instance ID (IID) to VN Mapping & Address Families',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Decode how Cisco SD-Access isolates tenant traffic and separates L2 vs L3 forwarding by mapping every Virtual Network (VN/VRF) and Bridge Domain (VLAN) to a unique LISP Instance ID (IID) across IPv4, IPv6, and MAC address families.',
    tags: ['LISP', 'EID', 'RLOC', 'Instance ID', 'IID', 'AFI', 'Virtual Network', 'VRF', 'VNI'],
    overview: 'LISP cleanly separates **who/what** an endpoint is (**EID** — Endpoint Identifier: IPv4 `/32`, IPv6 `/128`, or MAC `/48`) from **where** it attaches in the underlay (**RLOC** — Routing Locator: Fabric Edge or Border `Loopback0`). To support multi-tenancy with overlapping IP spaces, LISP prepends a **24-bit Instance ID (IID)** to every EID lookup. In Cisco SD-Access, **L3 Virtual Networks (VNs)** map `1:1` to an L3 **IID** (starting by convention at `4099` for user VNs, `4097` for `INFRA_VN`, `4098` for `DEFAULT_VN`—always verify live Catalyst Center allocation!), and that same IID maps directly to the **VXLAN VNI** in the data plane.',
    keyConcepts: [
      { term: 'L3 IID (VN/VRF) vs L2 IID (Bridge Domain / VLAN)', detail: 'Each routed Virtual Network (`CORP_VN`, `OT_VN`, `GUEST_VN`) gets a dedicated **L3 Instance ID** (`4099`, `4100`, etc.) supporting `IPv4` and `IPv6` EID address families (`AFI 1` and `AFI 2`). Simultaneously, each L2 flooding segment (subnet/VLAN) gets a dedicated **L2 Instance ID** (typically `8188+` ascending in Catalyst Center) carrying **MAC Address Family** (`L2-MAC`) EID-to-RLOC mappings for L2 bridging and ARP lookup.' },
      { term: 'Address Families (AFI) & Canonical Address Format (LCAF)', detail: 'LISP encodes prefixes using IANA Address Family Numbers (`1 = IPv4`, `2 = IPv6`, `16387 = LCAF`). **LCAF Type 2 (Instance ID)** wraps the 24-bit IID around the IPv4/IPv6/MAC EID so overlapping `10.10.20.15/32` hosts in `CORP_VN` (IID `4099`) and `OT_VN` (IID `4100`) never collide in the Map-Server database.' },
      { term: 'RLOC Priority, Weight & Active-Active Load Sharing', detail: 'Every EID-to-RLOC binding lists one or more RLOCs with **Priority** (lower wins: `1` beats `2`, `255` = do not use) and **Weight** (proportional ECMP traffic share among equal-priority RLOCs, e.g., `50/50` across two Border nodes). This drives Border failover and load balancing natively in the LISP control plane.' },
      { term: 'INFRA_VN (Global Table) vs User VNs (VRFs)', detail: 'APs and extended nodes often reside in `INFRA_VN` (mapped to the global routing table / underlay-adjacent overlay depending on release, traditionally IID `4097` or dedicated VRF), whereas endpoints reside in isolated user VRFs. Check exact IID allocations on your live Catalyst Center fabric rather than assuming fixed numbers across upgrades.' }
    ],
    architectureDetails: [
      'IID-to-VNI Parity in SD-Access: When Fabric Edge FE-11 resolves `10.10.30.44/32` in `CORP_VN` (L3 IID `4099`), it places **VNI `4099`** in the VXLAN-GPO header for routed packets. For L2-only intra-subnet traffic (same VLAN/subnet), it queries the L2 IID (e.g., `8192`) by **destination MAC** and places **VNI `8192`** in the VXLAN-GPO header.',
      'Dual-Stack Independence: In dual-stack fabrics, a single laptop registers **three** separate EID entries simultaneously: its `IPv4 /32` in L3 IID `4099`, its `IPv6 /128` in L3 IID `4099`, and its `MAC /48` in L2 IID `8192`. It is entirely possible for IPv4 to work while IPv6 fails if only the IPv6 service block is misconfigured.',
      'Precondition & Risk Warning: Never manually assign overlapping VNI or LISP Instance ID values when integrating SD-Access with external BGP EVPN data centers or custom CLI templates. Colliding IIDs leak tenant traffic silently or trigger Catalyst Center reconciliation failure.',
      'Deterministic Rollback: Export `show lisp all instance-id` and `show run | section instance-id` before introducing any new VN or IP pool; remove offending VN/subnet bindings exclusively via Catalyst Center Fabric Provisioning rather than manual `no instance-id` CLI edits.'
    ],
    cliConfigs: [
      {
        title: 'Control Plane — Inspect L3 IPv4/IPv6 & L2 MAC Instance-ID Mappings (Simulated)',
        label: 'L3/L2 IID Database Dump',
        platform: 'Cisco Catalyst 9500 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! List all active LISP Instance IDs and associated Address Families
CP-01# show lisp instance-id * summary
Instance ID   VRF/VN Name     IPv4   IPv6   MAC (L2)
4097          INFRA_VN        Yes    No     No
4099          CORP_VN         Yes    Yes    No
4100          OT_VN           Yes    No     No
8192          CORP_10_10_20   No     No     Yes

! Inspect L3 IPv4 EID-to-RLOC binding (IID 4099)
CP-01# show lisp instance-id 4099 ipv4 map-cache 10.10.20.15/32
10.10.20.15/32, uptime: 04:12:18, expires: 23:47:42, via map-reply, complete
  Locator            Uptime    State      Pri/Wgt   Encap-IID
  192.0.2.11         04:12:18  up         1/100     -

! Inspect L2 MAC EID-to-RLOC binding (IID 8192)
CP-01# show lisp instance-id 8192 ethernet map-cache 0050.56ab.1122
0050.56ab.1122/48, uptime: 04:12:18, expires: 23:47:42, via map-reply, complete
  Locator            Uptime    State      Pri/Wgt   Encap-IID
  192.0.2.11         04:12:18  up         1/100     -`
      },
      {
        title: 'Fabric Edge — Verify Local EID Database & Dual-Border Weights (Simulated)',
        label: 'Local Database & Border Weights',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Confirm Fabric Edge local database lists attached host EIDs
FE-11# show lisp instance-id 4099 ipv4 database
LISP ETR IPv4 Mapping Database for EID-table vrf CORP_VN (IID 4099), LSBs: 0x1
10.10.20.0/24, dynamic-eid CORP_10_10_20_0, inherited from default locator-set rloc_vtep
  Locator            Pri/Wgt  Source     State
  192.0.2.11         1/100    cfg-intf   site-self, reachable
10.10.20.15/32, dynamic-eid CORP_10_10_20_0, inherited from default locator-set rloc_vtep
  Locator            Pri/Wgt  Source     State
  192.0.2.11         1/100    cfg-intf   site-self, reachable

! Verify Border RLOC weights for 0.0.0.0/0 (active-active 50/50 split)
FE-11# show lisp instance-id 4099 ipv4 map-cache 0.0.0.0/0
0.0.0.0/0, uptime: 14d06h, via map-reply, complete
  Locator            Uptime    State      Pri/Wgt   Encap-IID
  192.0.2.21         14d06h    up         1/50      -
  192.0.2.22         14d06h    up         1/50      -`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Each tenant VN occupies a unique L3 IID (`4099`, `4100`) mapped 1:1 to its VRF and VXLAN VNI; Layer 2 flooding domains occupy separate L2 IIDs (`8192`) for MAC resolution; dual Border RLOCs share `Priority 1 / Weight 50` for active-active egress.',
    comparisonTable: {
      title: 'LISP Address Families & SD-Access Mapping Layers',
      headers: ['AFI / Type', 'LISP Instance Type', 'EID Format', 'Typical SD-Access Use'],
      rows: [
        ['`IPv4 (AFI 1)`', 'L3 IID (`4099+`)', '`10.10.20.15/32`', 'Inter-subnet routed unicast inside a tenant VN'],
        ['`IPv6 (AFI 2)`', 'L3 IID (`4099+`)', '`2001:db8:20::15/128`', 'Dual-stack IPv6 routed unicast (independent from IPv4)'],
        ['`MAC (Ethernet)`', 'L2 IID (`8192+`)', '`0050.56ab.1122/48`', 'Intra-subnet L2 bridging & ARP suppression lookups'],
        ['`LCAF Type 2`', 'Control Plane Envelope', '`[IID + AFI + EID]`', 'Carries 24-bit IID so overlapping IPs never collide']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Host has valid IPv4 connectivity across the fabric, but IPv6 fails to reach other Fabric Edge switches',
        causes: ['IPv6 service block or dynamic-EID is missing under the VN `instance-id` on the owning Fabric Edge or CP.', 'IPv6 host entry (`::/128`) was never registered due to missing IPv6 ND snooping / SISF policy on the access port.'],
        resolution: ['Check `show lisp instance-id 4099 ipv6 database` on the edge and `show lisp instance-id 4099 ipv6 map-cache` on the CP.', 'Verify `device-tracking policy` tracks IPv6 addresses (SLAAC/DHCPv6) alongside IPv4 on the access port.']
      },
      {
        symptom: 'Overlapping subnet or cross-VN routing error shows wrong `Encap-IID` in map-cache',
        causes: ['Incorrect LISP extranet/policy import rule or accidental shared IID configured manually.', 'Legacy Border leaking rule rewriting `Encap-IID` unexpectedly.'],
        resolution: ['Inspect `show lisp instance-id <iid> ipv4 map-cache <prefix>` and verify the `Encap-IID` column matches the intended destination VN.', 'Audit Catalyst Center Extranet / Virtual Network mapping policies and re-provision cleanly.']
      }
    ],
    interviewQA: [
      { q: 'Explain the difference between an EID, an RLOC, and an IID in Cisco SD-Access.', a: 'B1-B2: The EID is the endpoint’s identity (IP or MAC), the RLOC is the fabric switch loopback IP where it connects, and the IID separates different Virtual Networks. Senior Detail: Separating identity from location means an endpoint keeps its IP when roaming across switches while only its EID-to-RLOC binding changes in LISP. The 24-bit Instance ID (wrapped via LCAF Type 2) guarantees multi-tenancy for overlapping RFC 1918 subnets and maps `1:1` to the VXLAN-GPO VNI in the data plane.', difficulty: 'Senior' },
      { q: 'Why does a single dual-stack client register entries in BOTH an L3 IID and an L2 IID?', a: 'B1-B2: L3 routing looks up destination IPs, while L2 switching within the same subnet looks up destination MAC addresses. Senior Detail: In SD-Access, `CORP_VN` (L3 IID `4099`) stores `/32` IPv4 and `/128` IPv6 EIDs for routed packets; the VLAN/subnet bridge domain (L2 IID `8192`) stores `/48` MAC EIDs for same-subnet L2 forwarding and ARP/ND resolution.', difficulty: 'Senior' },
      { q: 'How do LISP Priority and Weight control active-active vs active-standby Fabric Borders?', a: 'B1-B2: Lower Priority wins; among equal Priorities, traffic splits proportionally by Weight. Senior Detail: Setting Border-1 to `Pri 1 / Wgt 50` and Border-2 to `Pri 1 / Wgt 50` yields active-active load sharing for `0.0.0.0/0` (subject to CEF/hash). Setting Border-1 to `Pri 1` and Border-2 to `Pri 2` forces deterministic active-standby egress for stateful firewall pinning.', difficulty: 'Principal' },
      { q: 'What is LCAF Type 2 and why did LISP need it for enterprise campus fabrics?', a: 'B1-B2: It is the encoding that attaches a Virtual Network ID to an IP address inside LISP messages. Senior Detail: Standard IPv4/IPv6 AFIs carry no tenant context. LCAF (LISP Canonical Address Format) Type 2 prepends the 24-bit Instance ID so the Map-Server can distinguish `10.10.20.5/32` in `CORP_VN` from an identical `10.10.20.5/32` in `OT_VN` inside a single control-plane instance.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Decode L3/L2 IID-to-VNI Mapping Table',
      objectives: ['Map multi-VN dual-stack hosts to exact L3 and L2 IIDs', 'Calculate Border egress distribution from Priority/Weight tuples'],
      steps: [
        'Given 2 VNs (`CORP_VN`, `GUEST_VN`) with 3 subnets each and dual-stack IPv4/IPv6, calculate total distinct LISP Instance IDs required.',
        'Trace which IID (`L3` vs `L2`) is queried for: (a) same-subnet ping between FE-11 and FE-12, and (b) inter-subnet ping to a server behind Border-21.',
        'Evaluate traffic split if Border-21 is `Pri 1 / Wgt 80`, Border-22 is `Pri 1 / Wgt 20`, and Border-23 is `Pri 2 / Wgt 100`.'
      ]
    },
    references: [
      { label: 'RFC 9301 — LISP Control Plane (LCAF & IID)', url: REFS.rfc9301 },
      { label: 'RFC 9300 — LISP Data Plane', url: REFS.rfc9300 },
      { label: 'Cisco SD-Access Segmentation Design Guide (CVD)', url: REFS.sdaSegGuide },
      { label: 'Catalyst 9300 IOS XE 17.12 LISP Configuration Guide', url: REFS.c9300Lisp1712 }
    ]
  });

  // 4. Endpoint Host Onboarding (SISF, ARP, DHCP Snooping, IPDT) & Silent Host Handling
  addTopic(cisco, CAT, SUB_LISP, {
    id: 'sda5c4-lisp-host-onboarding-sisf',
    title: 'SD-Access Endpoint Host Onboarding (SISF, ARP, DHCP Snooping, IPDT) & Silent Hosts',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Understand exactly how a Catalyst 9300 Fabric Edge discovers, validates, binds, and registers endpoint MAC and IP addresses into LISP using SISF/IPDT, and how to engineer deterministic recovery for silent hosts (printers, OT PLCs, static-IP scanners).',
    tags: ['SISF', 'IPDT', 'DHCP Snooping', 'ARP', 'Silent Host', 'Fabric Edge', 'Device Tracking', 'LISP'],
    overview: 'Before a Fabric Edge can register an endpoint’s `IP /32` and `MAC /48` into the LISP Map-Server, it must first **learn that the endpoint exists and prove which IP belongs to which MAC**. Unlike traditional campuses that rely only on MAC table learning + flooding, SD-Access Fabric Edge switches rely on **Switch Integrated Security Features (SISF)**—specifically **IP Device Tracking (IPDT)** backed by **DHCP Snooping**, **ARP glean/snooping**, and **IPv6 NDP/DHCPv6 snooping**—to build a local binding table that dynamically triggers LISP `Map-Register` messages.',
    keyConcepts: [
      { term: 'SISF Binding Table Pipeline (DHCP → ARP → Data)', detail: 'Each fabric access port attaches a Catalyst Center-managed `device-tracking policy` (`IPDT_POLICY`). It learns bindings passively from `DHCP ACK` (highest confidence), `ARP/GARP` packets, `IPv6 NS/NA/RS/DHCPv6`, and—when configured—data packets (`data-glean`). Once validated (`REACHABLE`), the local `EID` is injected into the LISP dynamic-EID database.' },
      { term: 'MAC Move vs IP Duplicate Protection (SISF Security)', detail: 'SISF prevents spoofing and duplicate-IP poisoning: if Port `Gi1/0/10` already holds `10.10.20.55` in `REACHABLE` state, a bogus ARP claiming the same IP on `Gi1/0/22` is checked (ARP probe to original port). Only if the original host stops responding does ownership migrate—preventing rogue laptops from hijacking server LISP bindings.' },
      { term: 'Silent Host Problem (Static-IP & Receive-Only Devices)', detail: 'A **silent host** (e.g., industrial PLC, badge reader, legacy printer, or dual-NIC standby server) configured with a static IP rarely sends DHCP or unsolicited ARP after boot. Without an entry in SISF (`show device-tracking database`), the Fabric Edge **never registers the host’s `/32` in LISP**, leaving it unreachable from remote switches!' },
      { term: 'Reverse-Path Gleaning & Switch-Generated Probes', detail: 'When remote traffic destined for an unregistered static host reaches the **Border or remote Edge**, the Control Plane issues a negative reply or **subnet-level fallback** depending on config. To wake silent hosts in SD-Access, Fabric Edge switches use **Anycast Gateway ARP probing** (`switch` sends ARP Who-Has on the SVI when traffic hits the `/24` dynamic-EID route via `glean`—when supported by subnet-to-edge/broadcast flooding rules) OR engineers deploy explicit L2 flooding / static ARP/EID / Wake-up traffic.' }
    ],
    architectureDetails: [
      'Host Onboarding Sequence (Normal DHCP Client): (1) 802.1X/MAB authenticates port via ISE → ISE returns **VLAN/Pool + SGT**; (2) Client sends DHCP Discover → Fabric Edge relays via `ip helper-address` with **Option 82** (including circuit-id/remote-id for return routing to exact Edge!) → DHCP Offer/ACK snooped; (3) SISF marks MAC+IP `REACHABLE`; (4) Dynamic-EID triggers LISP `Map-Register` to both CP nodes; (5) Remote hosts can now reach the endpoint.',
      'Option 82 Criticality: Because the exact same **Anycast Gateway IP** (`10.10.20.1`) exists on EVERY Fabric Edge simultaneously, DHCP servers receive relayed packets using the **relay IP** (or `giaddr` + Option 82 `suboption 11` / `152` link-selection/server-id override). Without proper relay/Option 82 return paths, DHCP `OFFER`/`ACK` packets route to the WRONG switch!',
      'Precondition & Risk Warning: Enabling `data-glean` or aggressive `arp` polling across thousands of ports increases switch CPU utilization. Do NOT disable SISF (`no device-tracking attach-policy`) on a production Fabric Edge port—doing so silently stops LISP host registration and drops all inbound traffic to that port.',
      'Deterministic Rollback: Capture `show device-tracking database interface Gi1/0/x` and `show lisp instance-id <iid> ipv4 database` before modifying IPDT policies or silent-host timers; re-attach the Catalyst Center default policy immediately if legitimate clients drop to `STALE` or fail registration.'
    ],
    cliConfigs: [
      {
        title: 'Fabric Edge — Inspect SISF / IPDT Binding Database & Port Policy (Simulated)',
        label: 'SISF/IPDT Verification',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Verify SISF / Device Tracking entries driving LISP registration
FE-11# show device-tracking database
  Network Layer Address   Link Layer Address   Interface   vlan   prlvl   age     state       Time left
  10.10.20.15             0050.56ab.1122       Gi1/0/12    1021   0005    2s      REACHABLE   298s
  10.10.20.44             0050.56cd.3344       Gi1/0/15    1021   0005    112s    STALE       188s
  2001:db8:20::15         0050.56ab.1122       Gi1/0/12    1021   0005    4s      REACHABLE   296s

! Check active tracking policy on the access interface
FE-11# show device-tracking policy IPDT_POLICY
Policy IPDT_POLICY configuration:
  security-level glean
  device-role node
  gleaning from Neighbor Discovery
  gleaning from DHCP
  gleaning from ARP
  gleaning from DHCP6
  tracking enable reachable-lifetime 300`
      },
      {
        title: 'Fabric Edge — Silent Host Recovery Probe & Dynamic-EID Check (Simulated)',
        label: 'Silent Host Triage',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Trigger local ARP check from the Anycast Gateway SVI when diagnosing a silent static host
FE-11# ping vrf CORP_VN 10.10.20.99 source Vlan1021 repeat 3 timeout 1

! Confirm ARP resolved and pushed into both SISF and LISP local database
FE-11# show ip arp vrf CORP_VN 10.10.20.99
FE-11# show device-tracking database address 10.10.20.99
FE-11# show lisp instance-id 4099 ipv4 database 10.10.20.99/32

! Check DHCP relay counters if DHCP clients fail to obtain an IP
FE-11# show ip dhcp snooping binding vlan 1021
FE-11# show ip dhcp relay information trusted-sources`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Active endpoints show `REACHABLE` in `show device-tracking database` with matching entries in `show lisp instance-id 4099 ipv4 database`. A silent static host (`10.10.20.99`) enters `REACHABLE` and registers into LISP immediately after responding to the local SVI ARP probe.',
    comparisonTable: {
      title: 'Endpoint Learning Sources in Catalyst 9000 SISF (Priority / Trust)',
      headers: ['Source', 'SISF Trust Level', 'Works for Silent Host?', 'Operational Caveat'],
      rows: [
        ['`DHCPv4 / DHCPv6`', 'Highest (`0005`/`0006`)', 'No (static IP skips DHCP)', 'Requires DHCP relay Option 82 return path on Anycast GW'],
        ['`ARP / GARP / NDP`', 'Medium (`0004`/`0005`)', 'Only if host transmits ARP', 'Gratuitous ARP on link-up resolves most boot-time hosts'],
        ['`data-glean`', 'Lower (`0003`)', 'Only if host sends IP traffic', 'Higher CPU cost; disabled by default on some port profiles'],
        ['`SVI ARP Probe / L2 Flood`', 'Triggered locally', '**Yes** (if host replies to ARP)', 'Requires **L2 Flooding** enabled on the subnet or known wake-up']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Static-IP printer or OT PLC is reachable via local ping from its own Fabric Edge SVI, but unreachable from other switches or WAN',
        causes: ['Silent host never sent DHCP/ARP since boot or port flap, so SISF has no entry and LISP never registered the `/32`.', 'L2 flooding is disabled on the subnet, preventing broadcast ARP probes from waking the silent device on remote edges.'],
        resolution: ['Verify `show device-tracking database address <ip>` and `show lisp instance-id <iid> ipv4 database <ip>/32`.', 'Enable **L2 Flooding** (if appropriate for small OT/printer pools), configure a DHCP reservation, or schedule deterministic keepalive/ARP probes; verify `STALE` → `REACHABLE` transition.']
      },
      {
        symptom: 'DHCP client sends DISCOVER, server replies with OFFER, yet client never receives an IP address',
        causes: ['Option 82 / `giaddr` return routing sends DHCP OFFER to a *different* Fabric Edge owning the same Anycast Gateway IP (`10.10.20.1`).', 'DHCP relay `ip helper-address` missing or wrong VRF/source-interface on the Fabric Edge SVI.'],
        resolution: ['Confirm the DHCP server supports RFC 3527 Option 82 / link-selection relay forwarding back to the originating Fabric Edge `Loopback0` RLOC.', 'Inspect `show ip dhcp snooping statistics` and `show ip dhcp relay` counters on the edge switch.']
      }
    ],
    interviewQA: [
      { q: 'Why can a static-IP silent host break in SD-Access even though it works fine in a traditional VLAN campus?', a: 'B1-B2: SD-Access only registers a host into LISP after it detects the host’s IP on the switch port. If the device never speaks first, the rest of the fabric does not know where it lives. Senior Detail: Traditional Layer 2/3 campuses simply flood ARP across the VLAN trunk and rely on the single core SVI to resolve the IP. In SD-Access, `10.10.20.0/24` is stretched across dozens of Edge switches; without an SISF/IPDT binding (`DHCP`/`ARP`/`NDP`), no `/32` `Map-Register` reaches the Control Plane, so remote switches cannot locate the host unless L2 flooding or a local ARP probe wakes it.', difficulty: 'Senior' },
      { q: 'What problem does DHCP Option 82 solve inside an SD-Access Anycast Gateway fabric?', a: 'B1-B2: It tells the DHCP server which exact Fabric Edge switch a client is plugged into. Senior Detail: Every Fabric Edge shares the exact same Anycast Gateway IP (`10.10.20.1`). If DHCP used `10.10.20.1` as `giaddr`, the return `OFFER`/`ACK` would route to an arbitrary Fabric Edge. Using the Edge’s unique `Loopback0` (via Option 82 Suboption 5 / Link Selection + Suboption 11 Server ID Override or fabric relay agent semantics), return traffic lands on the exact originating Edge switch.', difficulty: 'Principal' },
      { q: 'How does SISF prevent a rogue device on another port from hijacking an active user’s IP in LISP?', a: 'B1-B2: It verifies the original port before letting a new port claim an already-active IP address. Senior Detail: When an IP exists in `REACHABLE` state on `Gi1/0/12`, SISF challenges an unverified claim on `Gi1/0/22` by probing the original owner. Because DHCP-learned entries carry higher trust level than unsolicited ARP, spoofed ARP claims fail to displace the legitimate owner unless the original host stops answering.', difficulty: 'Senior' },
      { q: 'Why is `reachable-lifetime` inside the Catalyst 9000 `device-tracking policy` a subtle operational knob?', a: 'B1-B2: It controls how long the switch keeps trusting a quiet device before checking if it is still there. Senior Detail: If `reachable-lifetime` is too short on a campus with thousands of idle IoT endpoints, aggressive unicast ARP probing drives switch CPU load. If it is too long, powered-off or moved hosts linger as stale entries inside SISF and LISP until the host reconnects or the stale timer expires.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Trace DHCP + Silent Host Onboarding into LISP',
      objectives: ['Map the 5-step DHCP-to-LISP registration pipeline', 'Differentiate remediation strategies for OT silent hosts'],
      steps: [
        'Trace packet headers (`src/dst IP`, `giaddr`, `Option 82`) for a DHCP Discover sent from `FE-11` (`Loopback0 192.0.2.11`) to central DHCP server `198.51.100.50`.',
        'List three pros and cons of enabling **L2 Flooding** vs converting silent static printers to **DHCP reservations**.',
        'Describe the CLI evidence sequence proving a silent host is alive locally but absent from the fabric control plane.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Solution Design Guide (CVD) — Host Onboarding', url: REFS.sdaDesignGuide },
      { label: 'Catalyst 9300 IOS XE 17.12 LISP Configuration Guide', url: REFS.c9300Lisp1712 },
      { label: 'RFC 9301 — LISP Control Plane', url: REFS.rfc9301 }
    ]
  });

  // 5. Host Mobility & Roaming in LISP
  addTopic(cisco, CAT, SUB_LISP, {
    id: 'sda5c4-lisp-host-mobility-roaming',
    title: 'Host Mobility & Roaming in LISP: L2/L3 Roam Detection, Deregister/Notify & Stale Caches',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Analyze how SD-Access delivers seamless IP-preserving mobility across buildings without VLAN trunks or trombone tunnels, dissecting exact LISP deregistration, `away` / `roam` notifications, wireless handoffs, and stale map-cache hazards.',
    tags: ['LISP', 'Mobility', 'Roaming', 'Map-Notify', 'SMR', 'Stale Cache', 'Fabric Wireless', 'SD-Access'],
    overview: 'A headline benefit of Cisco SD-Access is **seamless host mobility across an entire campus** while preserving the endpoint’s IP address and subnet—even across different physical access switches or wireless APs in separate buildings! When a wired laptop unplugs from `FE-11` and plugs into `FE-12` (or a Wi-Fi client roams from `AP-1` on `FE-11` to `AP-2` on `FE-12`), the **new** Fabric Edge detects the host, registers the new `EID → RLOC` binding with the Control Plane, and triggers **roam notification / deregistration** against `FE-11` so traffic pivots in sub-second time.',
    keyConcepts: [
      { term: 'L2 vs L3 Roam Semantics in Fabric', detail: 'In a traditional campus, roaming to another switch/closet requires stretching a VLAN trunk (STP risk) or anchoring a CAPWAP tunnel back to a foreign WLC (hairpinning). In SD-Access, the same Anycast Gateway subnet (`10.10.20.0/24`) exists on EVERY Fabric Edge—so **even cross-building roams remain L2/same-subnet roams** in the overlay, requiring only an `EID → RLOC` pointer flip (`192.0.2.11 → 192.0.2.12`).' },
      { term: 'New-Edge Register → CP Deregister/Map-Notify Flow', detail: 'When `10.10.20.15/32` appears on `FE-12`, `FE-12` sends a **Map-Register** containing its new RLOC (`192.0.2.12`) and `xTR-ID`. The Map-Server sees the EID was previously owned by `FE-11` (`192.0.2.11`), updates the authoritative entry immediately, and sends a **Map-Notify / SMR / Pub/Sub withdraw** telling `FE-11` to delete its local entry and stop forwarding locally—eliminating duplicate ownership.' },
      { term: 'Wireless Fabric Mobility (WLC → CP Push)', detail: 'In SD-Access Fabric Wireless, the **Embedded/Catalyst 9800 WLC** talks directly to the Control Plane (MS/MR) over LISP, registering `Client EID → AP Fabric Edge RLOC`. During an inter-AP roam, the WLC updates the client’s owning Fabric Edge RLOC in a single control-plane update—making roam convergence substantially faster than waiting for client ARP frames!' },
      { term: 'Stale Map-Cache & Old-RLOC Blackhole Risk', detail: 'If a remote switch (`FE-15`) still caches `10.10.20.15/32 → 192.0.2.11` during the transition window, packets briefly land at `FE-11`. Without Pub/Sub push updates or proper **old-RLOC cleanup / SMR / bounce**, `FE-11` either drops the frame (blackhole) or loops it if its local RIB/CEF has not yet replaced the local `/32` adjacency with the new remote RLOC `192.0.2.12`.' }
    ],
    architectureDetails: [
      'Wired Roam Trigger Timing: A wired move completes only after (a) link-down clears on `FE-11` (or new `FE-12` receives 802.1X/DHCP/ARP), (b) `FE-12` SISF marks `REACHABLE`, (c) `FE-12` registers with CP-01 and CP-02, and (d) CP updates remote/subscribed xTRs. If a laptop moves with a **static IP** and no GARP, step (b) stalls until traffic or an ARP probe triggers it.',
      'Duplicate-Entry Split-Brain Hazard: If `FE-12` registers to CP-01 successfully while packets to CP-02 drop, CP-01 points to `FE-12` and CP-02 still points to `FE-11`—causing 50% intermittent packet loss after every roam until CP-02 receives the registration.',
      'Precondition & Risk Warning: Rapid port flapping or VM vMotion storms across trunked/extended nodes trigger high LISP deregister/notify churn. Always keep **port security / storm control** enabled and confirm Fabric Wireless APs have clean underlay reachability to both the WLC and Control Plane nodes.',
      'Deterministic Rollback: When debugging roam storms, capture `show lisp instance-id <iid> ipv4 server detail` history and `show platform software fed switch active matm` before touching SISF timers; never clear the entire LISP map-cache (`clear lisp`) across a live production core during business hours.'
    ],
    cliConfigs: [
      {
        title: 'Control Plane — Verify Roam History & xTR-ID Change Event (Simulated)',
        label: 'Roam Tracking on CP',
        platform: 'Cisco Catalyst 9500 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Confirm authoritative EID now points strictly to new RLOC 192.0.2.12
CP-01# show lisp site eid-record instance-id 4099 10.10.20.15/32
EID-prefix: 10.10.20.15/32 instance-id 4099
  Last registered: 00:00:09
  State:           complete
  ETR 192.0.2.12, last registered 00:00:09, map-notify
                  xTR-ID 0xAAAABBBB-0xCCCCDDDD-0x11112222-0x33334444

! Inspect LISP deregister/roam event counts (simulated IOS XE syntax)
CP-01# show lisp instance-id 4099 ipv4 server statistics | include Notify|Deregister|Move|SMR
  Map-Notify sent (ack / roam-dereg):  19412 / 482
  SMR notifications triggered:         94`
      },
      {
        title: 'Old Fabric Edge (FE-11) — Confirm Stale Entry Removed & CEF Updated (Simulated)',
        label: 'Old Edge Cleanup Check',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Ensure FE-11 no longer owns 10.10.20.15/32 locally (must show remote RLOC or absent)
FE-11# show lisp instance-id 4099 ipv4 database 10.10.20.15/32
% LISP EID 10.10.20.15/32 not found in local database

! Confirm FE-11 map-cache points to new owner FE-12 (192.0.2.12)
FE-11# show lisp instance-id 4099 ipv4 map-cache 10.10.20.15/32
10.10.20.15/32, uptime: 00:00:09, via map-reply, complete
  Locator            Uptime    State      Pri/Wgt
  192.0.2.12         00:00:09  up         1/100

! Verify CEF no longer points out local Gi1/0/12
FE-11# show ip cef vrf CORP_VN 10.10.20.15/32`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Following a roam from `FE-11` (`192.0.2.11`) to `FE-12` (`192.0.2.12`), CP-01 shows only the new `xTR-ID`/RLOC (`192.0.2.12`), `FE-11` shows the host absent from its local database, and `FE-11` map-cache/CEF points cleanly toward `192.0.2.12`.',
    comparisonTable: {
      title: 'Endpoint Mobility Comparison: Traditional Campus vs SD-Access LISP',
      headers: ['Mobility Scenario', 'Traditional VLAN/WLC Campus', 'Cisco SD-Access Fabric'],
      rows: [
        ['Wired Cross-Building Move', 'Requires stretched VLAN (STP) or new IP', 'Same IP preserved; `/32` RLOC flips in LISP'],
        ['Wireless Inter-AP Roam', 'CAPWAP tunnel hairpin to anchor WLC', 'WLC updates CP; direct Edge-to-Edge VXLAN'],
        ['Convergence Mechanism', 'GARP + CAM table flush + WLC mobility', 'Map-Register + Map-Notify deregister + Pub/Sub/SMR'],
        ['Primary Failure Mode', 'STP TCN flood / CAM flap / tunnel bottleneck', 'Stale remote map-cache or dual-CP split registration']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After unplugging a wired workstation and moving to another floor, it can send outbound pings but receives zero replies for 30–60 seconds',
        causes: ['Old Fabric Edge (`FE-11`) still holds the endpoint in SISF/local database while remote switches hold stale map-cache entries.', 'Control Plane deregistration Map-Notify or SMR was delayed/dropped over congested underlay.'],
        resolution: ['Verify `show lisp instance-id 4099 ipv4 database 10.10.20.15/32` on BOTH `FE-11` and `FE-12`.', 'Confirm `FE-11` released the entry and check `show lisp instance-id 4099 ipv4 map-cache` on the remote speaking Edge switch for stale RLOC `192.0.2.11`.']
      },
      {
        symptom: 'VoIP/Teams call drops packets for ~2 seconds on every wireless AP roam in Fabric Wireless',
        causes: ['WLC-to-CP LISP registration latency or asymmetric CP reachability during inter-Edge AP handoff.', 'Endpoint MAC moves faster than dual-CP synchronization when Pub/Sub is misconfigured or CPU-throttled.'],
        resolution: ['Check `show wireless client mac-address <mac> detail` on C9800 for `Fabric` handoff status and verify CP session `Up` state on the WLC.', 'Verify both C9800 and AP-attached Fabric Edge switches have low-RTT symmetric paths to CP-01 and CP-02.']
      }
    ],
    interviewQA: [
      { q: 'How does the old Fabric Edge find out that an endpoint moved to a new Fabric Edge across the campus?', a: 'B1-B2: The Control Plane notifies the old switch to remove the endpoint when the new switch registers it. Senior Detail: When `FE-12` sends a Map-Register with a new RLOC (`192.0.2.12`) and `xTR-ID`, the Map-Server detects ownership change from `FE-11` (`192.0.2.11`). It triggers a deregistration/Map-Notify toward `FE-11` (removing the stale local EID/CEF entry) and updates remote ITRs via Pub/Sub withdraw/update or classic SMR.', difficulty: 'Senior' },
      { q: 'In SD-Access Fabric Wireless, does the Catalyst 9800 WLC encapsulate client data packets over CAPWAP?', a: 'B1-B2: No—in Fabric Wireless, data packets travel directly as VXLAN-GPO from the AP to the Fabric Edge switch, skipping the WLC. Senior Detail: Control traffic (`CAPWAP` control) still terminates on the Catalyst 9800 WLC, which registers client EIDs to the SD-Access Control Plane on behalf of the APs. User data bypasses the WLC completely, eliminating central WLC hairpinning and throughput bottlenecks.', difficulty: 'Senior' },
      { q: 'What happens if a roaming client’s new switch registers successfully on CP-01, but loses connectivity to CP-02?', a: 'B1-B2: Half the switches send traffic to the new location and half send it to the old dead location. Senior Detail: Because standard SD-Access CP nodes hold independent databases registered by every xTR, CP-02 keeps advertising the stale RLOC `192.0.2.11`. Any Edge querying CP-02 blackholes return packets until CP-02 receives the updated registration or times out the old entry.', difficulty: 'Principal' },
      { q: 'Why do engineers worry about running `clear lisp` on a live production Fabric Edge switch?', a: 'B1-B2: It wipes out cached routes and forces sudden re-lookups across all active users. Senior Detail: Clearing the entire map-cache drops cached EID-to-RLOC pointers simultaneously, generating a burst of Map-Requests toward the Control Plane, triggering transient first-packet loss for active voice/video/SQL flows, and potentially masking the root cause before forensic state is captured.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Wired-to-Wired & Wireless Roam Sequence Audit',
      objectives: ['Trace every LISP packet during a cross-Edge roam', 'Identify stale-cache blast radius under dual-CP asymmetry'],
      steps: [
        'Draw a sequence diagram for `10.10.20.15` moving from `FE-11` to `FE-12` while communicating with `198.51.100.10` across `Border-21`.',
        'Highlight the exact point where packet loss would occur if `Border-21` has a stale cache pointing to `FE-11`.',
        'Propose two non-disruptive verification commands on `FE-11`, `FE-12`, and `CP-01` to confirm clean post-roam convergence.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Solution Design Guide (CVD) — Wireless & Mobility', url: REFS.sdaDesignGuide },
      { label: 'RFC 9301 — LISP Control Plane (Map-Register/Notify & SMR)', url: REFS.rfc9301 },
      { label: 'Catalyst 9300 IOS XE 17.12 LISP Configuration Guide', url: REFS.c9300Lisp1712 }
    ]
  });

  // 6. Anycast Gateway L2/L3 Forwarding & Distributed Default Gateway Mechanics
  addTopic(cisco, CAT, SUB_LISP, {
    id: 'sda5c4-lisp-anycast-gateway',
    title: 'Anycast Gateway L2/L3 Forwarding & Distributed Default Gateway Mechanics in SD-Access',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Master how every Fabric Edge simultaneously hosts the identical Layer 3 gateway IP and virtual MAC (Anycast Gateway) without HSRP/VRRP protocols—achieving optimal first-hop routing, zero east-west hairpinning, and deterministic L2 vs L3 forwarding decisions.',
    tags: ['Anycast Gateway', 'SVI', 'Distributed Gateway', 'L2/L3 Forwarding', 'Virtual MAC', 'HSRP', 'SD-Access'],
    overview: 'Traditional campus designs placed default gateways on a pair of distribution/core switches running **HSRP/VRRP**—forcing even adjacent access switches to haul inter-subnet traffic up to the active FHRP chassis. In Cisco SD-Access, **every Fabric Edge switch instantiates the exact same SVI IP address and shared Anycast virtual MAC** (for example, `10.10.20.1/24` with MAC `0000.0c9f.fxxx` or Catalyst Center-assigned `0000.0c07.acxx`/custom Anycast MAC) inside the tenant VRF! There is **no FHRP hello exchange** and no active/standby bottleneck: every host’s very first hop is routed directly in hardware on its own access switch.',
    keyConcepts: [
      { term: 'Shared Anycast IP + Shared Anycast MAC (Zero FHRP)', detail: 'Every Fabric Edge configured for subnet `10.10.20.0/24` shares identical SVI IP (`10.10.20.1`) and identical virtual MAC (`mac-address 0000.0c9f.f001`—configured automatically by Catalyst Center; verify exact MAC via `show interface VlanX`). When a host moves from `FE-11` to `FE-12`, its ARP entry for `10.10.20.1` **remains 100% valid immediately** without re-ARPing!' },
      { term: 'First-Hop Distributed Routing (Intra-Edge vs Inter-Edge)', detail: 'When Host A (`10.10.20.15`) sends traffic to Host B (`10.10.30.20` in another subnet of the same VN): (1) Host A ARPs locally for `10.10.20.1` — `FE-11` answers locally; (2) `FE-11` performs L3 lookup in `CORP_VN` (L3 IID `4099`) right at the access edge; (3) if Host B is on the *same* `FE-11`, it switches directly with zero fabric encap; (4) if Host B is on `FE-12`, `FE-11` routes immediately into VXLAN-GPO directly to `FE-12` (TTL decremented once!).' },
      { term: 'Intra-Subnet L2 Bridging vs Inter-Subnet L3 Routing', detail: 'Same-subnet frames (`10.10.20.15 → 10.10.20.16`) never use the gateway MAC; `FE-11` checks the **L2 IID** MAC table. If Host C is on `FE-12`, `FE-11` encapsulates the original L2 Ethernet frame (preserving TTL and SMAC/DMAC) over VXLAN-GPO using the **L2 VNI**. Different-subnet frames hit the Anycast Gateway MAC, triggering **L3 routing** using the **L3 VNI** (`4099`) and rewriting inner SMAC/DMAC to the egress switch’s SVI/host MAC.' },
      { term: 'ICMP Redirect Suppression & Why FHRP Loops Never Occur', detail: 'Because the same IP/MAC exists on every Edge, SD-Access suppresses confusing `ICMP Redirects` and isolates each Edge’s Anycast SVI strictly to its **locally attached hosts**. Fabric Edge switches never advertise the `/24` Anycast SVI as an unencapsulated underlay route; only LISP `dynamic-eid` mappings advertise hosts into the overlay.' }
    ],
    architectureDetails: [
      'IPv4 + IPv6 Dual-Stack Anycast Consistency: Dual-stack SVIs share both an IPv4 Anycast IP (`10.10.20.1/24`), an IPv6 Global Unicast Anycast IP (`2001:db8:20::1/64`), and a link-local Anycast IPv6 address (`fe80::...`). Keeping identical link-local addresses across all Edge switches prevents RA default-router flips during roams.',
      'No Core Hairpinning for East-West Traffic: Traffic between two users in `CORP_VN` on `FE-11` and `FE-12` goes straight across the underlay via ECMP between `192.0.2.11` and `192.0.2.12`—never touching the Control Plane, Border, or an HSRP active core chassis.',
      'Precondition & Risk Warning: Every Fabric Edge hosting a given subnet MUST use the **exact same** Anycast Gateway MAC and subnet mask! Even a single switch with a mismatched MAC or `/25` vs `/24` mask breaks roaming ARP continuity and creates hard-to-diagnose unidirectional blackholes.',
      'Deterministic Rollback: Never alter Catalyst Center-assigned SVI MAC addresses manually. Record `show interface Vlan<x> | include address|Internet` across affected Edge switches before troubleshooting; restore via Catalyst Center Host Onboarding push if drift is detected.'
    ],
    cliConfigs: [
      {
        title: 'Fabric Edge — Inspect Distributed Anycast Gateway SVI (Simulated)',
        label: 'Anycast Gateway SVI Config',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Simulated SD-Access Anycast Gateway SVI on FE-11 (identical on FE-12, FE-13...)
interface Vlan1021
 description Configured from Cisco Catalyst Center - CORP_10_10_20_0
 mac-address 0000.0c9f.f451
 vrf forwarding CORP_VN
 ip address 10.10.20.1 255.255.255.0
 ip helper-address 198.51.100.50
 no ip redirects
 ipv6 address 2001:DB8:20::1/64
 no ipv6 redirects
 lisp mobility CORP_10_10_20_0
 no shutdown`
      },
      {
        title: 'Verify Identical MAC & Local ARP Resolution Across Edges (Simulated)',
        label: 'Cross-Edge Anycast Audit',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Run on both FE-11 and FE-12 — MAC & IP MUST match exactly
FE-11# show interfaces Vlan1021 | include line protocol|Hardware|Internet
Vlan1021 is up, line protocol is up
  Hardware is Ethernet SVI, address is 0000.0c9f.f451 (bia xxxx.xxxx.xxxx)
  Internet address is 10.10.20.1/24

! Verify SVI is NOT leaked into underlay IS-IS/OSPF routing table
FE-11# show ip route 10.10.20.0
% Network not in table   ! (Good: lives strictly inside vrf CORP_VN!)
FE-11# show ip route vrf CORP_VN 10.10.20.0
C        10.10.20.0/24 is directly connected, Vlan1021`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Both `FE-11` and `FE-12` display identical `Vlan1021` IP (`10.10.20.1/24`) and MAC (`0000.0c9f.f451`) strictly inside `vrf CORP_VN` with `no ip redirects` and `lisp mobility` enabled—zero HSRP/VRRP neighbors exist.',
    comparisonTable: {
      title: 'First-Hop Gateway Models: HSRP/VRRP vs SD-Access Anycast Gateway',
      headers: ['Attribute', 'HSRP / VRRP (Classic Campus)', 'SD-Access Anycast Gateway'],
      rows: [
        ['Gateway Location', '2 distribution/core chassis only', 'Every Fabric Edge switch simultaneously'],
        ['Control Overhead', 'Periodic multicast hello timers', 'Zero FHRP hellos (always locally active)'],
        ['Suboptimal Hairpin', 'Active/Standby asymmetry + core bounce', 'Zero—routed on ingress access switch'],
        ['Roam ARP Impact', 'Works only across stretched L2 trunk', 'Same IP+MAC everywhere—zero ARP re-learn'],
        ['Failure Blast Radius', 'FHRP active chassis reload = brief blip', 'Isolated to single Edge switch losing power']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Host roams smoothly to `FE-12` and pings same-subnet neighbors, yet loses default-gateway connectivity for minutes until `arp -d` is run',
        causes: ['`FE-12` has a mismatched Anycast Gateway `mac-address` on `Vlan1021` compared to `FE-11`.', 'Host cached old MAC from `FE-11`, sending Layer 3 frames to a MAC `FE-12` does not recognize as its own router interface.'],
        resolution: ['Run `show interfaces Vlan1021 | include Hardware` on both switches and compare MAC addresses character-for-character.', 'Re-provision `FE-12` from Catalyst Center to restore the canonical Anycast Gateway MAC.']
      },
      {
        symptom: 'Local Fabric Edge drops outbound ping from an endpoint to its own gateway IP `10.10.20.1`',
        causes: ['`Vlan1021` is `administratively down` or missing `vrf forwarding CORP_VN` binding.', 'Control-plane policing (CoPP) or SGACL/DACL on the port blocks ICMP to the gateway SVI.'],
        resolution: ['Verify `show ip interface brief Vlan1021` and `show vrf CORP_VN` membership.', 'Check port auth session (`show authentication sessions interface Gi1/0/x details`) for blocking dACL/SGACL entries.']
      }
    ],
    interviewQA: [
      { q: 'Why does Cisco SD-Access NOT run HSRP or VRRP on its Anycast Gateway SVIs?', a: 'B1-B2: Every Fabric Edge switch acts as the active default gateway at the exact same time using the same IP and MAC, so no standby failover protocol is needed. Senior Detail: HSRP/VRRP exists to pick one active router per subnet across a shared Layer 2 broadcast domain. In SD-Access, each Edge switch answers ARP requests locally for its own attached ports and routes immediately into the L3 overlay—removing FHRP hello chatter, active/standby bottlenecks, and stretched-VLAN failure domains.', difficulty: 'Senior' },
      { q: 'What happens to the Ethernet Destination MAC and IP TTL when Host A on FE-11 talks to Host B on FE-12 in (a) the same subnet vs (b) a different subnet?', a: 'B1-B2: Same subnet preserves MAC and TTL; different subnet rewrites MAC to the gateway and drops TTL by 1. Senior Detail: Same-subnet traffic uses the **L2 VNI** (`8192`) and preserves the inner Ethernet frame (`DMAC = Host B`, `TTL` unchanged). Inter-subnet traffic hits the Anycast Gateway MAC on `FE-11`, decrements `TTL` by 1, switches to the **L3 VNI** (`4099`), and arrives at `FE-12` for final local MAC rewrite to Host B.', difficulty: 'Principal' },
      { q: 'Why must `no ip redirects` always be configured on SD-Access Anycast Gateway SVIs?', a: 'B1-B2: To stop the switch from confusing clients with ICMP Redirect messages pointing to other gateways. Senior Detail: Since `FE-11` routes packets out the overlay tunnel logically mapped back to the same subnet/VRF or toward another Edge, IOS XE would otherwise send ICMP Redirects—potentially tricking endpoints into bypassing policy/SGT enforcement or pointing to unreachable next hops.', difficulty: 'Senior' },
      { q: 'How does an Anycast Gateway handle dual-stack IPv6 roaming seamlessly?', a: 'B1-B2: Every Edge switch shares the same IPv6 gateway address and link-local address so devices do not wait for new Router Advertisements. Senior Detail: If Edge switches advertised unique EUI-64 `fe80::` link-local addresses, clients moving between switches would see their default router disappear until the next RA cycle. Sharing the same link-local IPv6 address + MAC makes roaming transparent at IPv6 L3.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Anycast Gateway Forwarding Walk (Same-Edge, Inter-Edge L2, Inter-Edge L3)',
      objectives: ['Differentiate L2 VNI vs L3 VNI header behavior', 'Detect Anycast MAC drift across two Fabric Edges'],
      steps: [
        'Trace SMAC, DMAC, TTL, and VXLAN VNI for `10.10.20.15 → 10.10.20.16` (same subnet, different Edge) vs `10.10.20.15 → 10.10.30.20` (different subnet, different Edge).',
        'Explain why `show ip route 10.10.20.0` in the global routing table should return `% Network not in table`.',
        'Draft a 5-line audit checklist verifying Anycast consistency prior to adding a new Fabric Edge switch.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Solution Design Guide (CVD) — Anycast Gateway', url: REFS.sdaDesignGuide },
      { label: 'Catalyst 9300 IOS XE 17.12 LISP Configuration Guide', url: REFS.c9300Lisp1712 },
      { label: 'RFC 9300 — LISP Data Plane', url: REFS.rfc9300 }
    ]
  });

  // 7. LISP Extranet Policy & Leaking (vs Fusion Firewall / VRF-Lite)
  addTopic(cisco, CAT, SUB_LISP, {
    id: 'sda5c4-lisp-extranet-policy-leaking',
    title: 'LISP Extranet Policy & Leaking: Extranet vs Fusion Firewall / VRF-Lite Trade-offs',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Design cross-VN (inter-VRF) communication inside SD-Access with surgical precision—evaluating when to deploy native LISP Extranet Policy leaking at the Control Plane versus hairpinning traffic through an external Fusion Firewall or VRF-Lite router.',
    tags: ['LISP Extranet', 'Route Leaking', 'Fusion Firewall', 'VRF-Lite', 'Virtual Network', 'SGT', 'SD-Access'],
    overview: 'By default, Virtual Networks (`CORP_VN`, `GUEST_VN`, `OT_VN`) are **100% isolated L3 islands** inside SD-Access. Yet real enterprises always need shared services—DNS, DHCP, Active Directory, ISE, or jump servers—reachable from multiple VNs! SD-Access offers two fundamentally different mechanisms: **(1) Native LISP Extranet Policy (Control-Plane Leaking)**, where the Map-Server leaks EID-to-RLOC bindings directly across IIDs (allowing direct Edge-to-Edge VXLAN forwarding with SGT/SGACL enforcement), and **(2) External Fusion Firewall / VRF-Lite Hairpin**, where traffic exits the Border node on separate per-VN VLAN/VRF handoffs for L4–L7 stateful inspection and route leaking outside the fabric.',
    keyConcepts: [
      { term: 'LISP Extranet Policy (Provider VN → Subscriber VNs)', detail: 'In Catalyst Center **Extranet Policy** (formerly Virtual Network Extranet), one VN acts as **Provider** (e.g., `SHARED_VN` hosting `10.10.99.0/24` DNS/ISE) and one or more VNs act as **Subscribers** (`CORP_VN`, `IOT_VN`). The CP leaks the Provider prefix into Subscriber IIDs with `Encap-IID = Provider IID`—so packets travel **directly** Edge-to-Edge inside VXLAN-GPO without ever hitting a Border node!' },
      { term: 'Security Enforcement Reality (SGACL vs Stateful NGFW)', detail: 'LISP Extranet gives **zero L4–L7 stateful inspection, IPS, URL filtering, or NAT**. Its only inline guard is **stateless TrustSec SGACL** (IP/TCP/UDP ports + SGT tags). Whenever compliance (PCI, OT/IT Purdue, Guest-to-DMZ) demands stateful TCP tracking, application visibility, or IDS/IPS, traffic **must** hairpin through an external **Fusion Firewall**!' },
      { term: 'Symmetric `Encap-IID` Forwarding', detail: 'When leaking across IIDs, LISP returns the destination’s **target `Encap-IID`** inside the Map-Reply (`CORP_VN` IID `4099` queries `10.10.99.10` and gets `Encap-IID 4105` pointing to the server’s Edge). The ingress Edge encapsulates directly with VNI `4105` and the **original source SGT** intact, letting the egress Edge apply the SGACL cell `(Source SGT → Dest SGT)`.' },
      { term: 'IP Overlap & Scale Constraints', detail: 'LISP Extranet strictly forbids overlapping prefixes between Provider and Subscriber VNs! Also, leaking massive tables across dozens of VNs multiplies Control Plane memory and edge map-cache entries exponentially (`N_prefixes × N_VNs`).' }
    ],
    architectureDetails: [
      'When to Prefer Native LISP Extranet: (a) Ultra-low-latency intra-fabric shared services (e.g., local NTP, printing, DNS/AD inside `SHARED_VN`); (b) Avoiding Fusion Firewall throughput bottlenecks for trusted internal east-west flows; (c) Stateless SGT/SGACL policy satisfies security architecture.',
      'When to Prefer Fusion Firewall / VRF-Lite: (a) Regulated zones (`OT_VN ↔ CORP_VN`, `GUEST_VN ↔ Internet/DMZ`, `PCI_VN`); (b) Stateful inspection, DPI, TLS decryption, NAT, or audit session logs are mandatory; (c) Overlapping subnets require NAT at the boundary.',
      'Precondition & Risk Warning: Enabling LISP Extranet between `GUEST_VN` and `CORP_VN` bypasses your perimeter firewall completely! Verify an **explicit deny-by-default SGACL matrix** is in force and tested BEFORE publishing any extranet policy in Catalyst Center.',
      'Deterministic Rollback: Snapshot `show lisp instance-id <iid> ipv4 map-cache` and active SGACL hit counters before deploying an Extranet policy. Removing the Extranet Policy inside Catalyst Center immediately stops cross-IID Map-Replies and restores hard VRF isolation.'
    ],
    cliConfigs: [
      {
        title: 'Control Plane — Verify LISP Extranet Policy Stanza (Simulated)',
        label: 'Extranet Policy CLI',
        platform: 'Cisco Catalyst 9500 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Simulated LISP Extranet leaking SHARED_VN (IID 4105) -> CORP_VN (IID 4099)
router lisp
 site SITE-CAMPUS
  extranet SHARED_DNS_EXTRANET
   eid-record instance-id 4105 10.10.99.0/24 provider
   eid-record instance-id 4099 subscriber
   eid-record instance-id 4100 subscriber
  exit-extranet
 exit

! Inspect leaked map-cache entry on Fabric Edge in CORP_VN (IID 4099)
FE-11# show lisp instance-id 4099 ipv4 map-cache 10.10.99.10/32
10.10.99.10/32, uptime: 02:18:11, via map-reply, complete
  Locator            Uptime    State      Pri/Wgt   Encap-IID
  192.0.2.14         02:18:11  up         1/100     4105    ! <-- Cross-VN VNI 4105!`
      },
      {
        title: 'Fabric Border — Contrast VRF-Lite Handoff to Fusion Firewall (Simulated)',
        label: 'Fusion Firewall Handoff',
        platform: 'Cisco Catalyst 9500 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Alternative: Traffic exits Border via dedicated L3 handoffs to external NGFW
interface TenGigabitEthernet1/0/24.4099
 description L3 Handoff CORP_VN to Fusion-NGFW
 encapsulation dot1Q 3001
 vrf forwarding CORP_VN
 ip address 198.51.100.1 255.255.255.252
!
interface TenGigabitEthernet1/0/24.4100
 description L3 Handoff OT_VN to Fusion-NGFW
 encapsulation dot1Q 3002
 vrf forwarding OT_VN
 ip address 198.51.100.5 255.255.255.252
!
! BGP peers per-VRF over subinterfaces to NGFW (no LISP extranet leak!)
router bgp 65010
 address-family ipv4 vrf CORP_VN
  neighbor 198.51.100.2 remote-as 65099
 address-family ipv4 vrf OT_VN
  neighbor 198.51.100.6 remote-as 65099`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Under native LISP Extranet, `show lisp instance-id 4099 ipv4 map-cache 10.10.99.10/32` displays `Encap-IID 4105` pointing straight to `192.0.2.14` (bypassing Border). Under Fusion Firewall handoff, VNs stay hard-isolated inside the fabric and rely on BGP VRF-Lite subinterfaces (`dot1Q 3001`, `3002`) toward `AS 65099`.',
    comparisonTable: {
      title: 'Cross-VN Communication: LISP Extranet vs Fusion Firewall (VRF-Lite)',
      headers: ['Decision Criterion', 'Native LISP Extranet Policy', 'External Fusion Firewall (VRF-Lite)'],
      rows: [
        ['Forwarding Path', 'Direct Edge-to-Edge VXLAN (zero hairpin)', 'Edge → Border → NGFW → Border → Edge'],
        ['Inspection Depth', 'Stateless SGT/SGACL only', 'Full L4–L7 stateful NGFW, IPS, DPI, logs'],
        ['Latency / Throughput', 'Wire-rate ASIC (~microseconds)', 'Bounded by NGFW throughput + extra hops'],
        ['Overlapping IPs', 'Unsupported (strictly forbidden)', 'Supported via NGFW NAT per zone'],
        ['Best-Fit Use Case', 'Internal AD/DNS/ISE/NTP shared services', 'OT↔IT, Guest↔DMZ, PCI/compliance zones']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After enabling LISP Extranet, traffic goes one way (request reaches server in `SHARED_VN`) but replies time out',
        causes: ['Extranet leak is asymmetric—Provider VN does not hold a valid return route/subscription back to the Subscriber VN prefix.', 'SGACL policy permits `CORP → SHARED` on port 53/443 but lacks the reverse permit or stateless TCP `established` rule.'],
        resolution: ['Verify `show lisp instance-id 4105 ipv4 map-cache <subscriber-ip>` on the server’s Edge switch for proper `Encap-IID 4099`.', 'Audit TrustSec SGACL cell directions (`src→dst` AND `dst→src`) because SGACLs on Catalyst 9000 are **stateless**!']
      },
      {
        symptom: 'Auditor flags `OT_VN` communicating directly with `CORP_VN` with no firewall session logs',
        causes: ['Engineer used LISP Extranet instead of routing cross-VN traffic through the Fusion Firewall for Purdue/IEC 62443 compliance.'],
        resolution: ['Remove the `OT_VN ↔ CORP_VN` LISP Extranet policy in Catalyst Center and advertise required summary routes exclusively across the Fusion Firewall VRF-Lite BGP peerings.']
      }
    ],
    interviewQA: [
      { q: 'When should a Principal Architect choose a Fusion Firewall over native LISP Extranet for inter-VN traffic?', a: 'B1-B2: Use LISP Extranet for fast internal shared services; use a Fusion Firewall whenever you need stateful security, logging, or NAT. Senior Detail: LISP Extranet relies solely on **stateless** TrustSec SGACLs—there is no TCP state table, IPS, application-ID, or session audit log. Any compliance boundary (`OT↔IT`, `PCI`, `Guest`) or overlapping IP migration demands hairpinning per-VRF BGP/VRF-Lite handoffs through an external NGFW.', difficulty: 'Principal' },
      { q: 'What does a non-dash `Encap-IID` value inside `show lisp map-cache` tell you during troubleshooting?', a: 'B1-B2: It shows the switch will wrap the packet with a *different* Virtual Network’s VNI when sending it across the fabric. Senior Detail: Normal intra-VN entries show `Encap-IID -` (same IID). When `CORP_VN` (`4099`) displays `Encap-IID 4105`, it confirms LISP Extranet leaking is rewriting the outbound VXLAN-GPO VNI to `4105` (`SHARED_VN`) for direct Edge-to-Edge inter-VN forwarding.', difficulty: 'Principal' },
      { q: 'Why do engineers frequently break TCP applications when enabling SGACLs alongside LISP Extranet?', a: 'B1-B2: Because SGACLs are stateless and block the return packets if you forget the reverse rule. Senior Detail: Unlike an NGFW that permits return SYN-ACK/ACK traffic automatically from its session table, Catalyst 9000 SGACLs evaluate each direction independently by `(src-SGT, dst-SGT)`. Forgetting to permit return ephemeral ports or `established` flags in the `(Server-SGT → Client-SGT)` cell breaks TCP silently.', difficulty: 'Senior' },
      { q: 'What happens to fabric scale if you leak 5,000 prefixes across 20 Virtual Networks using LISP Extranet?', a: 'B1-B2: Memory and cache tables multiply across every Virtual Network. Senior Detail: Extranet leaks replicate EID entries per subscriber IID—multiplying CP site database load and Edge map-cache/TCAM pressure by up to `20×`. Best practice restricts Extranet leaking to concise summary blocks (e.g., `/24` shared services) or offloads large inter-VN tables to an external Border/Fusion router.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Architecture Selection — Extranet vs Fusion NGFW',
      objectives: ['Classify 4 real campus flows between LISP Extranet and Fusion Firewall', 'Verify bidirectional `Encap-IID` symmetry'],
      steps: [
        'Assign either **LISP Extranet** or **Fusion NGFW** (with justification) for: (a) `CORP_VN → ISE/DNS`, (b) `OT_VN → CORP_VN Historian`, (c) `GUEST_VN → Internet`, (d) `BRANCH_VN → PCI_POS_VN`.',
        'Trace the exact `VNI` and `SGT` fields inside VXLAN-GPO for flow (a) from `FE-11` (`CORP_VN`, IID `4099`) to `FE-14` (`SHARED_VN`, IID `4105`).',
        'Explain why stateless SGACL design differs from Palo Alto/FTD security policies on return traffic.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Segmentation Design Guide (CVD) — Extranet', url: REFS.sdaSegGuide },
      { label: 'Cisco SD-Access Solution Design Guide (CVD) — Fusion & Borders', url: REFS.sdaDesignGuide },
      { label: 'RFC 9301 — LISP Control Plane', url: REFS.rfc9301 }
    ]
  });

  // 8. LISP Default Route (0.0.0.0/0), Negative Map-Replies & Drop vs Natively-Forward
  addTopic(cisco, CAT, SUB_LISP, {
    id: 'sda5c4-lisp-default-route-negative-reply',
    title: 'LISP Default Route (0.0.0.0/0), Negative Map-Replies & Drop vs Natively-Forward Actions',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Demystify how SD-Access Fabric Edge switches route unknown external destinations to Fabric Borders, how Negative Map-Replies work, and why selecting `forward-native` vs `drop` vs `send-map-request` prevents blackholes and routing loops.',
    tags: ['LISP', 'Negative Map-Reply', 'forward-native', 'drop', 'Default Route', '0.0.0.0/0', 'Border'],
    overview: 'When an endpoint sends a packet to `203.0.113.50` (an Internet or WAN address NOT inside the fabric), the Fabric Edge queries the Control Plane. Because `203.0.113.50` does not exist in any EID registration, the Map-Server responds with a **Negative Map-Reply**—a valid LISP reply carrying **zero RLOCs** and an explicit **Action Code**: `forward-native` (fall back to local RIB/default route, or in SD-Access toward the Border `0.0.0.0/0`!), `send-map-request`, `drop`, or `no-action`. Understanding the difference between **Border types** (**External/Anywhere Border** vs **Internal Border**) and **Negative Map-Reply actions** is mandatory to prevent silent blackholes and routing loops.',
    keyConcepts: [
      { term: 'Four RFC 9301 Negative Map-Reply Action Codes', detail: 'When Locator Count = `0`: (0) **No-Action** (keep entry), (1) **Natively-Forward (`forward-native`)** (do NOT encapsulate—send packet via normal local RIB/global/VRF lookup), (2) **Send-Map-Request** (retry lookup), (3) **Drop** (discard silently—prevents leaking unregistered RFC 1918 fabric traffic toward the wrong place!).' },
      { term: 'SD-Access `0.0.0.0/0` Default Catch-All (Border Registration)', detail: 'In SD-Access, **External/Anywhere Fabric Borders** register `0.0.0.0/0` (or `::/0`) into LISP pointing to their own Border `Loopback0` RLOCs! On a **Fabric Edge**, the catch-all entry sends unknown traffic to those Border RLOCs over VXLAN-GPO rather than dropping it or routing it over the underlay.' },
      { term: 'Why `drop` Prevents Loops for Unregistered Fabric Subnets', detail: 'Suppose `10.10.20.0/24` is a fabric subnet, and Host A pings a *non-existent* IP `10.10.20.250`. Without a negative-prefix covering rule, the packet would bounce to the **Border** (`0.0.0.0/0`), which sees `10.10.20.0/24` pointing back into the fabric—creating a **ping-pong routing loop** until TTL expires! Registering the covering `/24` or returning a `drop` action stops dead-host traffic cleanly at the ingress Edge.' },
      { term: 'Internal Border vs External Border (Default Route Ownership)', detail: 'An **Internal Border** registers *known* corporate/DC prefixes (e.g., `10.100.0.0/16`) from BGP without claiming `0.0.0.0/0`. An **External (or Anywhere) Border** registers `0.0.0.0/0` for unknown/Internet traffic. If an Internal Border accidentally stops advertising specific DC prefixes—or if the External Border advertises `0.0.0.0/0` with wrong weight—traffic takes unintended exits or drops.' }
    ],
    architectureDetails: [
      'Map-Cache Aggregation & Longest-Prefix Match: LISP evaluates map-cache entries using longest-prefix match (`LPM`), just like IP routing. A `/32` host entry beats a `/24` dynamic-EID summary, which beats a `/16` Internal Border prefix, which beats `0.0.0.0/0` External Border.',
      'Negative Cache TTL (Typically 15 minutes): When a Negative Map-Reply arrives, the ITR caches it briefly (typically ~15m in IOS XE, shorter than the 24h positive TTL) to avoid hammering the Map-Server with repeated lookups for the same unreachable external scan destination.',
      'Precondition & Risk Warning: Never remove the covering `0.0.0.0/0` registration or manually force `natively-forward` on a Fabric Edge switch unless the Edge explicitly has a valid VRF exit path (almost never true in SD-Access!). A misplaced `forward-native` sends encrypted tenant VRF packets straight to the underlay drop/default route.',
      'Deterministic Rollback: Check `show lisp instance-id <iid> ipv4 map-cache 0.0.0.0/0` on Edge nodes and Border `route-map`/BGP redistribution policies before modifying Border roles; revert immediately via Catalyst Center if Border RLOC weights or `forward-native` entries disappear.'
    ],
    cliConfigs: [
      {
        title: 'Fabric Edge — Inspect Negative Map-Reply (`drop` vs `forward-native`) (Simulated)',
        label: 'Negative Map-Cache States',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Example of a Negative Map-Reply with drop action (dead host in fabric /24)
FE-11# show lisp instance-id 4099 ipv4 map-cache 10.10.20.250/32
10.10.20.250/32, uptime: 00:02:14, expires: 00:12:46, via map-reply, negative drop
  Sources: map-reply
  State: drop, last modified: 00:02:14

! Example of a Negative Map-Reply with forward-native (non-fabric destination -> Border/RIB)
FE-11# show lisp instance-id 4099 ipv4 map-cache 203.0.113.50/32
203.0.113.50/32, uptime: 00:04:08, expires: 00:10:52, via map-reply, forward-native
  Sources: map-reply
  State: forward-native, last modified: 00:04:08
  ! Note: On SD-Access Edge, unknown external traffic matches 0.0.0.0/0 -> Border RLOCs!

! Check default 0.0.0.0/0 RLOCs registered by External/Anywhere Borders
FE-11# show lisp instance-id 4099 ipv4 map-cache 0.0.0.0/0
0.0.0.0/0, uptime: 14d06h, via map-reply, complete
  Locator            Uptime    State      Pri/Wgt
  192.0.2.21         14d06h    up         1/50
  192.0.2.22         14d06h    up         1/50`
      },
      {
        title: 'Fabric Border — Verify BGP-to-LISP Prefix Export (Simulated)',
        label: 'Border Default Export Check',
        platform: 'Cisco Catalyst 9500 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Confirm External/Anywhere Border advertises 0.0.0.0/0 into LISP IID 4099
BORDER-21# show ip route vrf CORP_VN 0.0.0.0
Routing entry for 0.0.0.0/0
  Known via "bgp 65010", distance 20, metric 0
  Last update from 198.51.100.2 14d06h ago

BORDER-21# show lisp instance-id 4099 ipv4 database 0.0.0.0/0
0.0.0.0/0, locator-set rloc_vtep
  Locator            Pri/Wgt  Source     State
  192.0.2.21         1/50     cfg-intf   site-self, reachable`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Dead hosts inside fabric-managed subnets return `negative drop` (preventing Border ping-pong loops), while `0.0.0.0/0` carries active Border RLOCs (`192.0.2.21`, `192.0.2.22`) derived from verified `vrf CORP_VN` BGP defaults on the Borders.',
    comparisonTable: {
      title: 'RFC 9301 Negative Map-Reply Actions (Locator Count = 0)',
      headers: ['Action Code', 'CLI State', 'Forwarding Behavior', 'SD-Access Risk / Purpose'],
      rows: [
        ['`0`', '`no-action`', 'Keep packet behavior unchanged / wait', 'Rarely used in campus production'],
        ['`1`', '`forward-native`', 'Bypass VXLAN; lookup local RIB/default', 'Safe on Border; breaks tenant isolation on pure Edge!'],
        ['`2`', '`send-map-request`', 'Re-issue lookup to Map-Resolver', 'Risk of CPU churn if looped'],
        ['`3`', '`drop`', 'Silently discard packet at ITR', 'Prevents Border↔Edge TTL loop for missing `/32` hosts']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Traceroute to an unused IP inside a campus fabric subnet (`10.10.20.250`) bounces endlessly between Fabric Edge and Border until TTL hits 0',
        causes: ['Missing covering `/24` negative-drop behavior—traffic matches Border `0.0.0.0/0`, Border reflects back into fabric, repeating until TTL expires.'],
        resolution: ['Verify `show lisp site` covers `10.10.20.0/24` as a dynamic-EID prefix and inspect Border static/summary routes for unintended null0 omission.', 'Ensure `drop` negative map-reply action triggers for unregistered addresses inside fabric-owned subnets.']
      },
      {
        symptom: 'All Internet traffic drops immediately after Border-21 loses its upstream BGP peering, even though Border-22 is healthy',
        causes: ['Border-21 continues advertising `0.0.0.0/0` into LISP because its `import` / `bgp` withdrawal trigger did not track the upstream default route.'],
        resolution: ['Check `show ip route vrf CORP_VN 0.0.0.0` on Border-21 and inspect `show lisp instance-id 4099 ipv4 database 0.0.0.0/0`.', 'Ensure Border-21 is configured as an **External/Anywhere Border** whose LISP `0.0.0.0/0` registration withdraws automatically when BGP loses `0.0.0.0/0` (or verify BFD fast failover toward Fusion router).']
      }
    ],
    interviewQA: [
      { q: 'What is a LISP Negative Map-Reply and why does it contain zero RLOCs?', a: 'B1-B2: It is the Control Plane saying "that IP is not registered inside the fabric," along with an instruction for what to do with the packet. Senior Detail: When an EID lookup misses all registered sites, the Map-Server returns a Map-Reply with `Locator Count = 0` and an Action field (`forward-native`, `drop`, `no-action`, or `send-map-request`), caching the decision briefly (~15 min) so the Edge does not flood the CP on every packet.', difficulty: 'Senior' },
      { q: 'Why does a Fabric Edge need a `drop` action for unregistered IPs inside a fabric `/24` subnet?', a: 'B1-B2: To stop packets from bouncing back and forth between the Edge and the Border. Senior Detail: If `10.10.20.250` does not exist, falling back to `0.0.0.0/0` sends the packet to the Border. The Border owns a summary route for `10.10.20.0/24` pointing back into the fabric, creating a classic TTL-expiration loop. Returning `negative drop` discards dead-host traffic immediately at the ingress Edge.', difficulty: 'Principal' },
      { q: 'Explain the routing difference between an SD-Access Internal Border and an External/Anywhere Border.', a: 'B1-B2: Internal Borders only advertise specific known company subnets; External/Anywhere Borders handle `0.0.0.0/0` unknown and Internet traffic. Senior Detail: Internal Borders learn explicit corporate/DC routes via BGP and register only those prefixes into LISP (never `0.0.0.0/0`). External Borders own `0.0.0.0/0` (unknowns), and Anywhere Borders combine both roles (recommended in most modern Catalyst Center designs for simplicity).', difficulty: 'Senior' },
      { q: 'Why would `forward-native` on a pure Fabric Edge switch usually indicate a misconfiguration?', a: 'B1-B2: Fabric Edge switches do not have external WAN or Internet routes inside tenant VRFs. Senior Detail: `forward-native` tells the ASIC to bypass VXLAN encapsulation and look up the local VRF/global RIB. On a Border node (connected to BGP/Fusion), that exits the fabric correctly; on an Edge switch with no external VRF peering, it drops traffic silently or leaks packets wrongly.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Trace Negative Map-Reply & Border Loop Prevention',
      objectives: ['Differentiate `forward-native` vs `drop` vs `0.0.0.0/0` Border catch-all', 'Diagnose a dead-host TTL loop'],
      steps: [
        'Trace packet fate for: (a) `10.10.20.15 → 10.10.20.250` (dead host in fabric), (b) `10.10.20.15 → 10.200.5.5` (DC behind Internal Border), (c) `10.10.20.15 → 203.0.113.50` (Internet).',
        'Verify what happens if Border-21 loses upstream BGP `0.0.0.0/0` while still registered in LISP.',
        'Draft a 3-point validation check confirming `drop` action prevents ping-pong loops.'
      ]
    },
    references: [
      { label: 'RFC 9301 — LISP Control Plane (Map-Reply Action Codes)', url: REFS.rfc9301 },
      { label: 'Cisco SD-Access Solution Design Guide (CVD) — Border Nodes', url: REFS.sdaDesignGuide },
      { label: 'Catalyst 9300 IOS XE 17.12 LISP Configuration Guide', url: REFS.c9300Lisp1712 }
    ]
  });

  // 9. LISP Control Plane Scaling, Multi-CP Synchronization & Consistent Hashing/Sharding
  addTopic(cisco, CAT, SUB_LISP, {
    id: 'sda5c4-lisp-cp-scaling-sharding',
    title: 'LISP Control Plane Scaling, Multi-CP Synchronization & Consistent Hashing/Sharding',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Scale Cisco SD-Access fabrics across 50,000+ endpoints and 1,000+ Fabric Edge switches by sizing Control Plane CPU/RAM/TCAM, eliminating asymmetric split-brain between CP pairs, and understanding **Consistent Hashing / EID Sharding** (2+ CP pairs) versus simple active-active duplication.',
    tags: ['LISP', 'Scaling', 'Control Plane', 'Sharding', 'Consistent Hashing', 'High Availability', 'SD-Access'],
    overview: 'A single pair of dedicated **Catalyst 9500/9600 Control Plane (CP) nodes** handles massive campus workloads—often tens of thousands of endpoints—because the CP only processes control-plane registrations and lookups (never forwarding bulk user data unless colocated with a Border!). Yet as enterprises push past **25,000–100,000+ endpoints** (or collapse many buildings into one huge fabric site), CPU spikes, memory limits, and TCP session fan-out demand architectural rigor: **dedicated CP vs Border-in-a-Box**, **dual-CP active-active symmetry**, and **LISP Prefix Sharding (consistent hashing)** across multiple CP pairs.',
    keyConcepts: [
      { term: 'Colocated CP+Border vs Dedicated CP Node', detail: 'Small/medium sites colocate Control Plane + Border on two Catalyst 9300/9500 chassis to save rack space. Large enterprises **dedicate** CP nodes (C9500/C9600 or virtual CSR/Cat8000v/appliance models where supported by Catalyst Center release matrix) so heavy Border BGP churn, data-plane buffers, or DoS bursts cannot starve LISP control-plane CPU.' },
      { term: 'Horizontal Scaling via Multi-CP Pairs & Sharding', detail: 'Standard 2-CP HA replicates 100% of EIDs on both CP-01 and CP-02 (resilience, NOT extra memory capacity!). To scale *beyond* a single CP’s EID/memory limit, **LISP Extranet/Sharding** partitions EID prefixes across multiple CP pairs (e.g., CP-Pair A owns `10.0.0.0/9`, CP-Pair B owns `10.128.0.0/9`, or consistent-hash / Catalyst Center multi-CP scale options where supported in release), dividing memory and CPU load proportionally.' },
      { term: 'Asymmetry vs Synchronization Reality', detail: 'Remember: standard SD-Access CP nodes are **shared-nothing**. Every Fabric Edge and Border opens sessions to ALL CP nodes owning its prefixes. If you add a 3rd CP for scale without configuring consistent prefix assignment across ALL Edge/Border nodes (Catalyst Center automated), lookups fail unpredictably!' },
      { term: 'TCP Session Fan-Out & Keepalive Sizing', detail: 'With Pub/Sub, each Edge maintains a TCP/4342 session to each CP. `1,000` Edge switches × `2` CPs = `1,000` TCP sockets per CP; add Fabric WLCs and Borders. Tune CoPP limits strictly—never accidentally police legitimate `TCP/4342` or `UDP/4342` control traffic during a fabric-wide power recovery storm!' }
    ],
    architectureDetails: [
      'Power-Recovery Boot Storm Engineering: When an entire campus building regains power simultaneously, hundreds of access switches reconnect and trigger 20,000+ DHCP + ISE 802.1X + LISP Map-Register events in 90 seconds. Dedicated CP nodes with adequate CoPP headroom prevent session drops and cascading retries.',
      'Dual-CP Placement Diversity: Place CP-01 and CP-02 in separate physical racks, separate power feeds, and ideally separate buildings connected via redundant underlay links—eliminating shared fate while keeping intra-site RTT well under `< 20 ms` (typical `< 2 ms`).',
      'Precondition & Risk Warning: Check the **exact Cisco SD-Access Scale Matrix** for your Catalyst Center + Catalyst 9000 IOS XE combination before deploying a fabric site above 10,000 endpoints. Platform limits (C9300 vs C9500-40X/48Y4C vs C9600) vary sharply by DRAM and software release.',
      'Deterministic Rollback: Benchmark `show processes cpu sorted | exclude 0.00` and `show memory statistics` on both CP nodes before expanding new buildings into an existing fabric site; halt onboarding waves if CP memory exceeds 70% or `LISP` process CPU sustains >60% in steady state.'
    ],
    cliConfigs: [
      {
        title: 'Control Plane — Audit CPU, Memory, Session & EID Scale Headroom (Simulated)',
        label: 'CP Capacity Audit',
        platform: 'Cisco Catalyst 9500 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Inspect LISP control-plane process CPU and memory pressure
CP-01# show processes cpu sorted | include PID|LISP|CPU
CPU utilization for five seconds: 14%/3%; one minute: 12%; five minutes: 12%
 PID Runtime(ms)     Invoked      uSecs   5Sec   1Min   5Min TTY Process
 412   18422019     94128812        195  6.20%  5.80%  5.70%   0 LISP Control

CP-01# show memory summary | include Head|Processor
                Head    Total(b)     Used(b)     Free(b)   Lowest(b)  Largest(b)
Processor   7F2A0010  8589934592  3951369912  4638564680  4412001200  3912004120

! Confirm active session count vs platform limit
CP-01# show lisp session summary
Total sessions: 248 (Established: 248, Init: 0, Idle: 0)`
      },
      {
        title: 'Control Plane — Inspect CoPP Drops Affecting LISP Control Plane (Simulated)',
        label: 'CoPP LISP Protection',
        platform: 'Cisco Catalyst 9500 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Verify Control Plane Policing (CoPP) is NOT dropping TCP/UDP 4342
CP-01# show policy-map control-plane input | section class-lisp|system-cpp-police-lisp
  Class-map: system-cpp-police-lisp (match-any)
    Match: access-group name ...
    police:
      rate 2000 pps
      conformed 189441209 packets; actions: transmit
      exceeded 0 packets; actions: drop

! Verify prefix coverage on sharded/multi-CP site
CP-01# show lisp site summary
Total site registrations: 248
Total EID prefixes:       28410 (IPv4: 22100, IPv6: 5110, MAC: 1200)`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Dedicated CP-01 shows healthy steady-state CPU (`14%` total, `6.2%` LISP process), ~46% free processor RAM, `248/248` established Pub/Sub sessions, and **`0` CoPP exceeded drops** on `system-cpp-police-lisp`.',
    comparisonTable: {
      title: 'Control Plane Design Tiers in Cisco SD-Access',
      headers: ['Deployment Tier', 'Node Role & Count', 'Scaling Advantage', 'Key Risk / Limitation'],
      rows: [
        ['Small / Branch', '2× Colocated CP + Border', 'Lowest hardware cost / rack footprint', 'BGP/data churn shares CPU with LISP'],
        ['Large Campus', '2× Dedicated CP + 2× Border', 'Isolates LISP CPU/RAM from Border BGP', 'No memory multiplication (both hold 100%)'],
        ['Mega-Campus', 'Multi-CP Pairs (Sharded / Site Split)', 'Horizontal RAM/CPU scaling across sites', 'Requires strict Catalyst Center orchestration'],
        ['Multi-Site Transit', 'SD-Access Transit CP (Regional)', 'Connects independent fabric sites', 'Adds transit CP hop for inter-site lookups']
      ]
    },
    troubleshooting: [
      {
        symptom: 'During morning shift login wave, `show lisp session` flaps across multiple Fabric Edges simultaneously',
        causes: ['Control Plane Policing (`system-cpp-police-lisp`) exceeded pps rate limit, dropping TCP keepalives or registrations.', 'Colocated Border BGP churn or SNMP polling storm saturates CPU above 90%.'],
        resolution: ['Run `show policy-map control-plane input` and check for `exceeded` drops on LISP/routing classes.', 'Verify `show processes cpu history` and offload CP role onto dedicated Catalyst 9500/9600 nodes or split mega-site into separate SD-Access fabric sites.']
      },
      {
        symptom: 'Adding a 3rd Control Plane node causes random remote sites to fail resolving half of the campus subnets',
        causes: ['Inconsistent prefix sharding / missing Fabric Edge registration config pointing to the 3rd CP node.'],
        resolution: ['Audit `show lisp site summary` across ALL CP nodes and verify Catalyst Center pushed identical CP/MS/MR locator lists to every Edge and Border.']
      }
    ],
    interviewQA: [
      { q: 'Does adding a second Control Plane node (CP-01 + CP-02) double the total endpoint capacity of an SD-Access fabric?', a: 'B1-B2: No—both nodes store the exact same full database for high availability, not extra capacity. Senior Detail: Dual-CP HA uses shared-nothing active-active registration where every Edge registers 100% of its EIDs to both CP-01 and CP-02. It doubles *lookup* resilience/throughput (load sharing queries across MRs) but does **not** double RAM or EID registration capacity—true memory scaling requires sharding or splitting into multiple fabric sites.', difficulty: 'Principal' },
      { q: 'Why do Principal Architects separate Control Plane nodes from Border nodes on large campuses?', a: 'B1-B2: To keep heavy Border routing updates and traffic issues from slowing down or crashing the fabric’s lookup brain. Senior Detail: Colocated CP+Border shares the same control-plane CPU and CoPP queues. Under WAN flapping, large BGP table imports, or broadcast/punt storms on the Border, LISP keepalives and registrations can starve—causing site-wide session flaps.', difficulty: 'Senior' },
      { q: 'What happens if CoPP drops `TCP/4342` packets during a building power-restoration storm?', a: 'B1-B2: Switches fail to register or keep their Control Plane sessions alive, delaying recovery for users. Senior Detail: Simultaneous reboot of 200 switches drives bursts of `Map-Register`, `Pub/Sub`, and `TCP` session establishment packets. If `system-cpp-police-lisp` exceeds its pps threshold, dropped SYNs/ACKs trigger exponential TCP backoff, turning a 2-minute recovery into a 15-minute brownout.', difficulty: 'Principal' },
      { q: 'How does SD-Access Transit solve scaling beyond a single fabric site?', a: 'B1-B2: It splits one giant campus into independent smaller fabric sites connected by a Transit Control Plane. Senior Detail: Rather than stretching one flat LISP registration table across 100,000+ endpoints globally, each site keeps its own compact intra-site CP database while a dedicated **Transit Control Plane** exchanges inter-site summary/EID reachability across Border nodes—bounding blast radius and memory footprint.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Scale & HA Audit for a 35,000-Endpoint Campus Fabric',
      objectives: ['Size dedicated CP vs colocated Border architecture', 'Calculate Pub/Sub TCP session fan-out and storm headroom'],
      steps: [
        'Calculate total `TCP/4342` sessions per CP node for a fabric with 600 Fabric Edge switches, 4 Border nodes, and 2 C9800 WLC pairs using 2 dedicated CPs.',
        'Compare blast radius of a single CP reload vs a building-wide power-restoration storm hitting `system-cpp-police-lisp`.',
        'Recommend whether to keep 1 giant fabric site or split into 2 sites joined via SD-Access Transit, listing 3 quantitative criteria.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Solution Design Guide (CVD) — Scale & Deployment Models', url: REFS.sdaDesignGuide },
      { label: 'Catalyst 9300 IOS XE 17.12 LISP Configuration Guide', url: REFS.c9300Lisp1712 },
      { label: 'IETF draft-ietf-lisp-pubsub — LISP Publish/Subscribe Extension', url: REFS.lispPubSubDraft }
    ]
  });

  // 10. LISP Debugging & Operational Commands
  addTopic(cisco, CAT, SUB_LISP, {
    id: 'sda5c4-lisp-debugging-ops-cli',
    title: 'LISP Debugging & Operational Runbook: `instance-id`, `database`, `map-cache`, `session` & `debug`',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Build a repeatable, production-safe CLI triage playbook for SD-Access LISP control-plane incidents—knowing the exact sequence of `show` commands to isolate database, registration, publication, cache, and forwarding faults before ever touching a `debug` command.',
    tags: ['LISP', 'CLI', 'Troubleshooting', 'show lisp', 'map-cache', 'database', 'debug lisp', 'Runbook'],
    overview: 'When an SD-Access connectivity ticket lands in the bridge call ("User A in Building 1 cannot reach Server B"), blind packet captures waste precious minutes. A disciplined Principal Engineer walks the **5-Layer LISP Verification Ladder** strictly from read-only `show` commands downward: **(1) Sessions (`show lisp session`) → (2) Local EID Ownership (`show lisp instance-id X ipv4 database`) → (3) CP Site Registration (`show lisp site eid-record`) → (4) Remote Map-Cache (`show lisp instance-id X ipv4 map-cache`) → (5) Data-Plane CEF/VXLAN Hardware Binding**. Reserve conditional `debug lisp control-plane` **only** as a rate-limited last resort!',
    keyConcepts: [
      { term: 'Step 1 — `show lisp session` (Transport Health First)', detail: 'Before trusting any database or cache output, confirm TCP/4342 reliable transport sessions between the Edge, Borders, and **both** CP nodes show `Up` with actively incrementing `In/Out` counters. An `Idle` or flapping session explains missing publications instantly.' },
      { term: 'Step 2 — `database` vs `map-cache` Mental Model', detail: '**`database`** = endpoints I *own* and advertise to the Control Plane (my local dynamic-EIDs + attached hosts, or `0.0.0.0/0` on a Border). **`map-cache`** = endpoints *others* own that I resolved from the Control Plane to know which remote RLOC to encapsulate toward. Never confuse the two!' },
      { term: 'Step 3 — `show lisp site` (CP Authoritative Truth)', detail: 'Executed on **BOTH CP-01 and CP-02**: verifies the authoritative `EID → RLOC`, confirms `Proxy reply: Yes`, checks `Authentication failures: 0`, and reveals `xTR-ID` mismatches or split-brain registration divergence.' },
      { term: 'Conditional Debugging Without Crashing CPU', detail: 'Unfiltered `debug lisp control-plane all` on a busy Control Plane node can peg CPU to 100% and drop BGP/LISP keepalives! Always narrow with `debug lisp filter` (or `conditional` match by `eid-prefix` / `instance-id` / `rloc`) AND send output to the `logging buffered` memory buffer—never the slow serial console.' }
    ],
    architectureDetails: [
      'The 60-Second Incident Triage Rule: Check (a) `FE-Src` `map-cache` for Dest IP, (b) `FE-Dst` `database` for Dest IP, (c) `CP-01` & `CP-02` `site` for BOTH Src and Dest IPs. That 4-command sweep solves >80% of LISP forwarding tickets inside one minute.',
      'Checking IPv4, IPv6, and MAC Separately: Always confirm the exact AFI keyword (`ipv4`, `ipv6`, or `ethernet`) and exact IID (`4099` vs `8192`). Querying `ipv4` for a Layer 2 ARP/bridging issue hides the broken `ethernet` L2 IID entirely.',
      'Precondition & Risk Warning: NEVER run unfiltered `debug lisp` or `terminal monitor` on a production Control Plane node during business hours! Console logging blocks IOS XE scheduler threads on high-rate events and can destabilize active fabric sessions.',
      'Deterministic Rollback: Whenever enabling a filtered `debug`, prepare **`undebug all`** (alias `u all`) on clipboard before hitting Enter, set a mental 30-second capture timer, and verify `show debug` returns empty immediately after capture.'
    ],
    cliConfigs: [
      {
        title: '5-Step Production-Safe LISP Triage Sweep (Simulated)',
        label: 'LISP Read-Only Triage',
        platform: 'Cisco Catalyst 9300/9500 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! 1. Transport health (run on Edge, Border, and both CPs)
show lisp session

! 2. Source Edge: How am I resolving destination 10.10.30.44?
FE-11# show lisp instance-id 4099 ipv4 map-cache 10.10.30.44/32

! 3. Destination Edge: Do I actually OWN 10.10.30.44 locally?
FE-12# show lisp instance-id 4099 ipv4 database 10.10.30.44/32

! 4. Control Plane 01 & 02: Do BOTH agree on the owner RLOC?
CP-01# show lisp site eid-record instance-id 4099 10.10.30.44/32
CP-02# show lisp site eid-record instance-id 4099 10.10.30.44/32

! 5. Verify Pub/Sub publication state (IOS XE 17.3+)
CP-01# show lisp instance-id 4099 ipv4 publication 10.10.30.44/32`
      },
      {
        title: 'Rate-Limited Filtered LISP Debug (Last Resort Only) (Simulated)',
        label: 'Safe Filtered Debug',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! ALWAYS disable console logging and narrow by exact IID + EID prefix!
no logging console
logging buffered 64000 debugging
!
! Apply strict LISP condition filter before enabling debug
FE-11# debug lisp filter instance-id 4099
FE-11# debug lisp filter eid 10.10.30.44/32
FE-11# debug lisp control-plane message-type map-request
FE-11# debug lisp control-plane message-type map-reply
!
! Wait 15-30 seconds for test ping, then STOP immediately!
FE-11# undebug all
FE-11# show debug
! (Confirm empty!)
FE-11# show logging | include LISP`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. The 5-step read-only sweep isolates missing registrations, CP split-brain, wrong `Encap-IID`, or `negative drop` states without impacting CPU. Filtered `debug lisp` writes strictly to the 64 KB buffer and terminates cleanly with `show debug` empty.',
    comparisonTable: {
      title: 'Essential SD-Access LISP Operational Commands Cheat Sheet',
      headers: ['CLI Command', 'Where to Run', 'What Question It Answers'],
      rows: [
        ['`show lisp session`', 'Edge / Border / CP', 'Are TCP/4342 reliable transport sessions `Up`?'],
        ['`show lisp instance-id X ipv4 database`', 'Edge / Border', 'Which EIDs do *I* own locally and register?'],
        ['`show lisp instance-id X ipv4 map-cache`', 'Edge / Border', 'Which remote RLOC will *I* encapsulate toward?'],
        ['`show lisp site eid-record ...`', 'CP-01 AND CP-02', 'Do *both* Control Planes agree on owner & keys?'],
        ['`show lisp instance-id X ethernet ...`', 'Edge / CP', 'Are L2 MAC bindings healthy for intra-subnet traffic?']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Engineer runs `show lisp instance-id 4099 ipv4 map-cache` on `CP-01` and panics when the endpoint is missing',
        causes: ['Confused **Map-Server site database** (`show lisp site`) with the **xTR map-cache** (`map-cache`). Dedicated CP nodes answer queries from the site database, not necessarily a forwarding map-cache!'],
        resolution: ['On Control Plane nodes, always run `show lisp site eid-record instance-id 4099 <prefix>` (and `publication` / `subscription`) instead of expecting every host inside `map-cache`.']
      },
      {
        symptom: 'CLI terminal freezes and CPU spikes to 98% right after starting LISP debugging',
        causes: ['Unfiltered `debug lisp control-plane all` enabled on a busy switch with `terminal monitor` or serial console logging active.'],
        resolution: ['Immediately issue `undebug all` (or wait for SSH response and run `u all`), verify `show debug`, and use Catalyst Center Assurance / filtered `debug lisp filter` + `logging buffered` instead.']
      }
    ],
    interviewQA: [
      { q: 'Explain the exact difference between `show lisp database` and `show lisp map-cache` during an outage call.', a: 'B1-B2: `database` shows endpoints connected to *this* switch; `map-cache` shows remote endpoints on *other* switches that this switch has learned how to reach. Senior Detail: Checking the wrong table causes false alarms—missing an IP in `FE-11`’s `database` is normal if the host sits on `FE-12`. To verify ownership, inspect `database` on the host’s edge and `site` on both CPs; to verify egress resolution, inspect `map-cache` on the *sending* edge.', difficulty: 'Senior' },
      { q: 'Which command do you run FIRST on a Control Plane node to check whether an endpoint is registered?', a: 'B1-B2: `show lisp site eid-record` (on BOTH CP-01 and CP-02). Senior Detail: Control Plane nodes store incoming `Map-Register` bindings inside the **Site Registration Database**, not an xTR `map-cache`. Comparing `show lisp site eid-record` across CP-01 and CP-02 immediately catches missing registrations, authentication failures, `xTR-ID` collisions, and split-brain divergence.', difficulty: 'Senior' },
      { q: 'What safeguards must you apply before enabling `debug lisp` on a live production switch?', a: 'B1-B2: Narrow the debug filter to one host or VN, log to memory buffer instead of the console, and turn it off immediately with `undebug all`. Senior Detail: High-rate LISP updates overwhelm serial consoles and scheduler queues. Always configure `no logging console`, `logging buffered 64000 debugging`, apply `debug lisp filter instance-id` and `eid`, test strictly for 15–30 seconds, and verify `show debug` is completely clear.', difficulty: 'Senior' },
      { q: 'How can `show lisp map-cache` look completely healthy while packets still drop on the wire?', a: 'B1-B2: Because the control plane only tells the switch *where* to send packets—hardware tables, MTU, underlay routing, or security policies can still drop them. Senior Detail: Once LISP resolves `EID → RLOC`, forwarding shifts to **underlay CEF**, **MTU/fragmentation**, **ASIC VXLAN encap/decap**, and **TrustSec SGACLs**. Pair `show lisp` with `show ip cef`, `ping Loopback0 size 1550 df-bit`, and `show platform hardware fed` drop counters to prove data-plane health.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Execute the 5-Step LISP Fault-Isolation Decision Tree',
      objectives: ['Pinpoint root cause across 3 simulated control-plane tickets using minimal CLI', 'Practice safe filtered debug hygiene'],
      steps: [
        'For Ticket A (`FE-11` → `FE-12` fails, `map-cache` shows `negative drop`), identify which exact switch and command comes next.',
        'For Ticket B (`FE-11` reaches `10.10.30.44` via CP-01 only, drops 50% of time), prove why running `show lisp site` on *only* CP-01 misses the root cause.',
        'Write the exact 7-line safe filtered `debug lisp` snippet including mandatory pre-debug logging hygiene and post-debug verification.'
      ]
    },
    references: [
      { label: 'Catalyst 9300 IOS XE 17.12 LISP Configuration & Verification Guide', url: REFS.c9300Lisp1712 },
      { label: 'RFC 9301 — LISP Control Plane', url: REFS.rfc9301 },
      { label: 'Cisco SD-Access Solution Design Guide (CVD)', url: REFS.sdaDesignGuide }
    ]
  });

  // =========================================================================
  // SUBCATEGORY 2: sda-vxlan-data-plane-mtu (10 Topics)
  // =========================================================================

  // 11. VXLAN-GPO Packet Format, UDP 4789, VNI & SGT Field Encoding
  addTopic(cisco, CAT, SUB_VXLAN, {
    id: 'sda5c4-vxlan-gpo-packet-format',
    title: 'VXLAN-GPO (Group Policy Option) Packet Format, UDP 4789, VNI & SGT Field Encoding',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Decode every bit and byte of the Cisco SD-Access VXLAN-GPO data-plane header (`UDP 4789`), understanding how the `G-bit`, `I-bit`, `D-bit`, `A-bit`, 16-bit TrustSec SGT (Group Policy ID), and 24-bit VNI combine to carry both macro- and micro-segmentation inline at wire rate.',
    tags: ['VXLAN-GPO', 'VXLAN', 'UDP 4789', 'VNI', 'SGT', 'Group Policy', 'RFC 7348', 'Data Plane'],
    overview: 'Standard **RFC 7348 VXLAN** carries a 24-bit **VNI** (macro-segmentation: Virtual Network / Bridge Domain) inside an 8-byte header over **UDP destination port 4789**, leaving 32 reserved bits unused. Cisco SD-Access implements **VXLAN-GPO** (Group Policy Option, based on `draft-smith-vxlan-group-policy`), reclaiming those reserved bits to embed the **16-bit TrustSec Scalable Group Tag (SGT)** right next to the VNI! This eliminates the need for separate Cisco Meta Data (`CMD`, EtherType `0x8909`) inline tags on fabric underlay links—carrying *both* tenant identity (VNI) and security group identity (SGT) in one single, ASIC-friendly header.',
    keyConcepts: [
      { term: 'Exact 8-Byte VXLAN-GPO Header Layout', detail: 'Byte 0 (`Flags`): **Bit 0 = `G`** (`0x80`, Group Policy ID Present), **Bit 4 = `I`** (`0x08`, VNI Present) → Byte 0 = **`0x88`**. Byte 1 (`Flags`): **Bit 11 = `D`** (`0x10`, Don’t Learn), **Bit 14 = `A`** (`0x02`, Policy Applied). Bytes 2–3 (16 bits): **Group Policy ID = Source SGT**. Bytes 4–6 (24 bits): **VNI** (L3 VN IID or L2 BD IID). Byte 7: **Reserved (`0x00`)**.' },
      { term: 'D-Bit (Don’t Learn) & A-Bit (Policy Applied)', detail: 'In SD-Access, `D=1` signals the egress switch not to perform traditional data-plane MAC learning on the inner source MAC (LISP handles control-plane learning). `A=1` indicates **egress SGACL enforcement was already applied at the ingress switch** (ingress enforcement optimization), preventing duplicate policy evaluation at the egress VTEP—note exact bit usage can vary slightly by hardware/draft revision and IOS XE release.' },
      { term: 'UDP Destination Port 4789 & Ephemeral Source Port', detail: 'Outer UDP destination port is always **`4789`** (IANA RFC 7348 standard). Outer UDP **source port** is *not* 4789—it is a computed hash (typically ephemeral `49152–65535`) of the **inner packet’s 5-tuple** so underlay ECMP links spread elephant flows evenly without packet reordering!' },
      { term: 'Why No Inner 802.1Q Tag or CMD Tag Inside VXLAN-GPO', detail: 'Before encapsulation, the ingress Fabric Edge **strips the inner FCS** and normally **strips any inner 802.1Q VLAN tag** (the VNI already identifies the VN/BD). Because the SGT sits directly inside Bytes 2–3 of VXLAN-GPO, underlay transit switches need **zero TrustSec/SGT hardware awareness**—they just route ordinary IPv4/IPv6 UDP/4789 packets!' }
    ],
    architectureDetails: [
      'Macro + Micro Segmentation in One Header: Example: An employee laptop (`SGT 4`) in `CORP_VN` (`VNI 4099`) sending HTTPS traffic across `FE-11` (`192.0.2.11`) to a server on `FE-12` (`192.0.2.12`) produces: `Outer IP (192.0.2.11 → 192.0.2.12) | UDP (hash → 4789) | VXLAN-GPO (G=1, I=1, SGT=4, VNI=4099) | Inner Eth | Inner IP | TCP/443`.',
      'Draft Revision Interoperability Caveat: Different vendors and older Wireshark dissectors label VXLAN-GPO as **VXLAN-GBP** (Group-Based Policy). Verify your Wireshark version dissects `vxlan.flags.gbp` (`0x88`) properly rather than reporting "Reserved bits non-zero"!',
      'Precondition & Risk Warning: Every intermediate underlay switch/router between RLOCs MUST forward `UDP 4789` unmodified with sufficient MTU (`>= 1550` bytes minimum IPv4, `9100` recommended). Underlay firewalls inspecting UDP/4789 or normalizing "reserved" VXLAN header bits will **silently zero out SGTs**, breaking TrustSec segmentation!',
      'Deterministic Rollback: Validate `vxlan` header integrity via non-intrusive SPAN/EPC packet capture before blaming ISE or SGACLs whenever remote SGTs arrive as `0` (`Unknown`).'
    ],
    cliConfigs: [
      {
        title: 'Simulated VXLAN-GPO Bit-Level Header Reference & Python Decoder (Simulated)',
        label: 'Python VXLAN-GPO Decoder',
        platform: 'Python 3.15 (Standard Library struct) (Simulated)',
        code: `import struct

def decode_vxlan_gpo(raw8: bytes) -> dict:
    """Decode an 8-byte VXLAN-GPO (draft-smith-vxlan-group-policy) header."""
    if len(raw8) != 8:
        raise ValueError("VXLAN-GPO header must be exactly 8 bytes")
    b0, b1, sgt, vni_hi, vni_lo, rsvd = struct.unpack("!BBHHBB", raw8)
    vni = (vni_hi << 8) | vni_lo
    return {
        "flags_byte0": f"0x{b0:02x}",
        "G_bit_group_policy": bool(b0 & 0x80),
        "I_bit_vni_present": bool(b0 & 0x08),
        "D_bit_dont_learn": bool(b1 & 0x10),
        "A_bit_policy_applied": bool(b1 & 0x02),
        "group_policy_id_sgt": sgt,
        "vni": vni,
        "reserved_byte7": f"0x{rsvd:02x}",
    }

# Simulated SD-Access frame: G=1, I=1 (0x88), D=0, A=0 (0x00), SGT=4, VNI=4099
sample = bytes.fromhex("8800000400100300")
print(decode_vxlan_gpo(sample))`
      },
      {
        title: 'Fabric Edge — Inspect VXLAN Encapsulation Interface & SGT Binding (Simulated)',
        label: 'VXLAN Tunnel & SGT Check',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Verify NVE / LISP VXLAN encapsulation interface and source RLOC
FE-11# show interface Loopback0 | include Internet address
  Internet address is 192.0.2.11/32

FE-11# show lisp instance-id 4099 service ipv4 | include encapsulation|Source|RLOC
  Encapsulation:         vxlan
  Local RLOC:            192.0.2.11

! Confirm local source SGT learned via ISE before VXLAN-GPO encap
FE-11# show cts role-based sgt-map vrf CORP_VN all
IP Address              SGT     Source
10.10.20.15             4       LOCAL (Gi1/0/12)`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Python decoder prints `G_bit_group_policy: True`, `I_bit_vni_present: True`, `group_policy_id_sgt: 4`, `vni: 4099`, `reserved_byte7: 0x00`. CLI confirms `Encapsulation: vxlan`, source RLOC `192.0.2.11`, and local SGT `4` mapped to `10.10.20.15`.',
    comparisonTable: {
      title: 'Standard VXLAN (RFC 7348) vs Cisco SD-Access VXLAN-GPO',
      headers: ['Header Field', 'RFC 7348 VXLAN', 'SD-Access VXLAN-GPO'],
      rows: [
        ['Byte 0 Flags', '`0x08` (`I=1` only)', '`0x88` (`G=1` + `I=1`)'],
        ['Byte 1 Flags', '`0x00` (Reserved)', 'Supports `D` (Don’t Learn) & `A` (Policy Applied)'],
        ['Bytes 2–3 (16 bits)', 'Reserved (`0x0000`)', '**Group Policy ID (16-bit Source SGT)**'],
        ['Bytes 4–6 (24 bits)', '24-bit VNI', '24-bit VNI (= LISP IID)'],
        ['Byte 7 (8 bits)', 'Reserved (`0x00`)', 'Reserved (`0x00`)'],
        ['Underlay SGT Requirement', 'Needs separate CMD `0x8909` or SXP', '**None** — ordinary IP/UDP 4789 transport!']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Endpoints have full L3 reachability across the fabric, yet egress Fabric Edge SGACLs treat all remote traffic as `SGT 0` (`Unknown`)',
        causes: ['Intermediate firewall/scrubbing device strips or zeroes non-RFC7348 "reserved" bytes inside UDP 4789.', 'Non-fabric hop or Border handoff strips VXLAN-GPO without inline CMD (`0x8909`) or SXP mapping configured.'],
        resolution: ['Run packet capture on egress Edge uplink and verify `Flags Byte 0 = 0x88` (`G=1`) and non-zero `Group Policy ID` field.', 'Bypass deep UDP/4789 normalization on transit security devices; on Border handoffs verify inline TrustSec CMD or SXP peering to ISE/Fusion.']
      },
      {
        symptom: 'Legacy packet analyzer flags every SD-Access frame as "Malformed VXLAN Header / Reserved bits set"',
        causes: ['Older Wireshark build or hardware tap only parses RFC 7348 (`0x08`) and does not recognize `draft-smith-vxlan-group-policy` (`0x88`).'],
        resolution: ['Upgrade Wireshark or enable VXLAN-GBP dissector decoding preferences; verify exact raw bytes `88 00 <SGT-16> <VNI-24> 00`.']
      }
    ],
    interviewQA: [
      { q: 'Why does Cisco SD-Access use VXLAN-GPO instead of plain RFC 7348 VXLAN?', a: 'B1-B2: Standard VXLAN only carries the Virtual Network ID (VNI); VXLAN-GPO also carries the 16-bit TrustSec SGT inside the same header. Senior Detail: Embedding the SGT into Bytes 2–3 (`G-bit = 1`, Flags `0x88`) eliminates the need for TrustSec-aware transit switches or extra 8-byte `CMD (0x8909)` L2 tags in the underlay—any plain IPv4/IPv6 router carrying UDP/4789 delivers both macro-segmentation (VNI) and micro-segmentation (SGT) end to end.', difficulty: 'Senior' },
      { q: 'Which byte value do you expect in Byte 0 of a valid SD-Access VXLAN-GPO header?', a: 'B1-B2: `0x88`—because both the Group Policy (`G`) bit and the VNI Present (`I`) bit are set. Senior Detail: Standard RFC 7348 sets only bit 4 (`I-bit = 0x08`). Setting bit 0 (`G-bit = 0x80`, indicating Group Policy ID present in Bytes 2–3) combines with `I-bit` to produce `0x88`.', difficulty: 'Principal' },
      { q: 'What is the purpose of the `A-bit` (Policy Applied) inside VXLAN-GPO?', a: 'B1-B2: It tells the receiving switch that the security policy was already checked, so it does not have to check it twice. Senior Detail: When an ingress switch already possesses the destination SGT (e.g., via local binding/cache) and applies the SGACL before encapsulation, setting `A=1` allows the egress switch to skip redundant egress SGACL lookup—saving TCAM/pipeline cycles while maintaining consistent enforcement.', difficulty: 'Principal' },
      { q: 'Why is the outer UDP source port randomized per flow while the destination port is fixed at 4789?', a: 'B1-B2: So equal-cost underlay links can spread different flows across all paths without reordering packets in the same flow. Senior Detail: Because VXLAN wraps every inner flow between the same two switch loopbacks (`src IP`/`dst IP` identical) with `dst port 4789`, underlay routers would pin 100% of traffic onto one ECMP link without entropy. Hashing the inner 5-tuple into the outer UDP ephemeral source port gives fine-grained load sharing per flow while keeping individual TCP flows ordered.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Encode & Decode VXLAN-GPO Headers by Hand and Python',
      objectives: ['Convert hex VXLAN-GPO headers into exact flags, SGT, and VNI values', 'Spot `SGT=0` stripping bugs immediately'],
      steps: [
        'Manually encode an 8-byte VXLAN-GPO header for `G=1`, `I=1`, `D=0`, `A=1`, `SGT=18`, `VNI=4100` (`0x001004`).',
        'Verify your hex bytes using the provided Python `decode_vxlan_gpo()` function.',
        'Explain why underlay transit core routers (e.g., pure IP/IS-IS switches) require zero TrustSec configuration to preserve `SGT=18`.'
      ]
    },
    references: [
      { label: 'RFC 7348 — Virtual eXtensible Local Area Network (VXLAN)', url: REFS.rfc7348 },
      { label: 'IETF draft-smith-vxlan-group-policy — VXLAN Group Policy Option', url: REFS.vxlanGpoDraft },
      { label: 'Cisco SD-Access Segmentation Design Guide (CVD)', url: REFS.sdaSegGuide }
    ]
  });

  // 12. L2 Flooding, ARP/BUM Handling, Broadcast Suppression & Head-End Replication
  addTopic(cisco, CAT, SUB_VXLAN, {
    id: 'sda5c4-vxlan-l2-flooding-bum-her',
    title: 'L2 Flooding, ARP/BUM Handling, Broadcast Suppression & Head-End Replication in SD-Access',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Engineer efficient Broadcast, Unknown Unicast, and Multicast (BUM) handling across an SD-Access fabric—contrasting default ARP-suppressed LISP mode against **Layer 2 Flooding** with **Head-End Replication (HER)** vs **Underlay Multicast (ASM/SSM)**.',
    tags: ['BUM', 'L2 Flooding', 'Head-End Replication', 'HER', 'ARP Suppression', 'Multicast', 'VXLAN-GPO'],
    overview: 'By default, Cisco SD-Access **turns OFF Layer 2 broadcast flooding**! Instead, Edge switches intercept `ARP` broadcasts locally, query the LISP Control Plane (L2/L3 IID) for the target MAC/IP, and either reply locally (ARP proxy/suppression) or resolve silently—keeping the fabric clean of broadcast storms. However, specific enterprise protocols—legacy Wake-on-LAN, mDNS/Bonjour, industrial OT/BACnet/PROFINET discovery, silent static-IP hosts, or clustering heartbeats—**require Layer 2 BUM flooding**. When enabled per subnet in Catalyst Center, SD-Access replicates BUM packets across participating Fabric Edge nodes using either **Underlay Multicast** (preferred at scale) or **Head-End Replication (HER)** (unicast replication).',
    keyConcepts: [
      { term: 'Default Mode: L2 Broadcast Suppression (No Flooding)', detail: 'Without L2 flooding enabled, Fabric Edge switches suppress broadcast ARP by resolving targets through LISP (`L3 IID` IP → `MAC`) and replying locally to the requesting client. Unknown unicast drops locally (unless registered in LISP), dramatically shrinking broadcast noise across 500-switch campuses.' },
      { term: 'Head-End Replication (HER / Ingress Replication)', detail: 'With HER, the ingress Fabric Edge makes `N` individual unicast VXLAN-GPO copies of every BUM frame—one copy sent to *every* remote Fabric Edge RLOC hosting that same subnet! It requires **zero underlay multicast routing (PIM/MSDP)**, making it simple for small subnets, but scales poorly (`O(N)` uplink fan-out per broadcast frame).' },
      { term: 'Underlay Multicast Replication (PIM ASM / SSM)', detail: 'When L2 flooding runs over **Underlay Multicast**, the ingress Fabric Edge encapsulates the BUM frame **once** into a dedicated underlay multicast group (e.g., `239.x.x.x` or SSM), letting underlay core/distribution routers replicate copies strictly down branches with active receivers—essential for large campuses and multicast video/OT.' },
      { term: 'Subnet Stretch Cost & Broadcast Domain Hygiene', detail: 'Enabling L2 flooding stretches a single subnet’s broadcast domain across every Edge switch containing even ONE port in that pool. Limit L2 flooding strictly to small OT/building/printer pools—never blindly enable it on a `/19` corporate Wi-Fi subnet with 6,000 clients!' }
    ],
    architectureDetails: [
      'Quantifying HER Fan-Out Penalty: A single 100-pps broadcast burst in a subnet stretched across 200 Fabric Edge switches forces the ingress Edge ASIC to emit `100 × 199 = 19,900 pps` of duplicated VXLAN-GPO unicast packets out its uplink! Underlay multicast reduces that egress count from `199` copies to **`1` copy**.',
      'Why Catalyst Center Configures Underlay Multicast Automatically (LAN Automation): Cisco SD-Access best practice favors **Native Underlay Multicast** (`PIM Sparse Mode` with Anycast-RP / SSM on underlay core/spine) whenever Layer 2 flooding or overlay multicast is needed across >20–50 Edge switches.',
      'Precondition & Risk Warning: Enabling L2 Flooding on a legacy `/20` subnet full of chatty NetBIOS/mDNS/ARP clients can saturate access-switch uplinks and spike CPU on every participating Fabric Edge. Always verify **storm-control** thresholds on access ports first.',
      'Deterministic Rollback: Disable **Layer 2 Flooding** on the affected subnet pool inside Catalyst Center Host Onboarding (restoring default ARP/LISP resolution) immediately if BUM PPS counters spike after onboarding an OT/legacy pool.'
    ],
    cliConfigs: [
      {
        title: 'Fabric Edge — Verify L2 Flooding, L2 IID & HER / Multicast Peers (Simulated)',
        label: 'L2 Flood & HER Audit',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Verify L2 Instance-ID mapping & flood mode for subnet CORP_OT_10_10_50_0
FE-11# show lisp instance-id 8195 ethernet server
! Check LISP ethernet map-cache / replication list for BUM traffic
FE-11# show lisp instance-id 8195 ethernet map-cache
  0000.0000.0000/0, via map-reply, complete
    Locator: 192.0.2.12 (up)
    Locator: 192.0.2.13 (up)
    Locator: 192.0.2.14 (up)   ! <-- HER fan-out list!

! Inspect underlay multicast group state (if native multicast flood enabled)
FE-11# show ip mroute 239.255.10.50`
      },
      {
        title: 'Fabric Edge — Access-Port Storm Control & BUM Counters (Simulated)',
        label: 'BUM Rate Protection',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Guard every L2-flooded access port with broadcast/multicast storm-control
interface GigabitEthernet1/0/18
 storm-control broadcast level 5.00
 storm-control multicast level 5.00
 storm-control action trap

! Check real-time broadcast/multicast rx/tx counters on the Edge uplink
FE-11# show interfaces TenGigabitEthernet1/1/1 | include broadcasts|multicasts|drops
  Received 481209 broadcasts (0 IP multicasts)
  Input queue: 0/2000/0/0 (size/max/drops/flushes); Total output drops: 0`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. In HER mode, the L2 IID lists remote peer RLOCs (`192.0.2.12`, `.13`, `.14`) for unicast fan-out; in Underlay Multicast mode, `show ip mroute` shows an active multicast tree for `239.255.10.50`. Storm-control clamps rogue broadcast bursts at 5% interface bandwidth.',
    comparisonTable: {
      title: 'BUM Traffic Modes in Cisco SD-Access',
      headers: ['Mode', 'Underlay Requirement', 'Ingress Edge Copies', 'Best-Fit Scenario'],
      rows: [
        ['**Default (Flooding Off)**', 'Unicast IP only', '`0` (ARP resolved via LISP)', 'Modern corporate IT, VoIP, Wi-Fi (default)'],
        ['**L2 Flood — HER**', 'Unicast IP only (no PIM)', '`N - 1` unicast copies', 'Small OT/printer pools (<20 Edge switches)'],
        ['**L2 Flood — Multicast**', 'PIM-SM / SSM + RP in underlay', '`1` multicast copy', 'Large campus L2 flood, WoL, OT/BMS, IPTV']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Legacy Wake-on-LAN or building-automation discovery packets work between two ports on `FE-11`, but fail across to `FE-12`',
        causes: ['Default SD-Access mode **suppresses L2 flooding**—broadcast/link-local discovery frames never cross VXLAN to remote Edges.', 'If L2 flooding is enabled via multicast, underlay PIM neighbor or RP is down between `FE-11` and `FE-12`.'],
        resolution: ['Confirm whether the pool has **Layer 2 Flooding** enabled in Catalyst Center Host Onboarding.', 'If using multicast transport, verify `show ip pim neighbor` and `show ip mroute` along the underlay spine/core path.']
      },
      {
        symptom: 'Switch uplink saturates briefly and CPU spikes whenever an industrial device sends discovery broadcasts',
        causes: ['Subnet stretched across 100+ Edges using **HER** (`O(N)` packet amplification) instead of underlay multicast.', 'Missing `storm-control` on the offending access port.'],
        resolution: ['Limit subnet assignment to fewer Edge switches or migrate L2 flooding transport to **Underlay Multicast (PIM)**.', 'Apply `storm-control broadcast/multicast` caps on noisy OT/IoT ports.']
      }
    ],
    interviewQA: [
      { q: 'Does Cisco SD-Access flood ARP broadcasts across the fabric by default?', a: 'B1-B2: No—L2 broadcast flooding is disabled by default to protect the network from broadcast storms. Senior Detail: Fabric Edge switches intercept ARP requests, resolve the destination IP through the LISP control plane (`L3 IID`), and send a proxy/unicast ARP reply directly to the requester. L2 flooding is opt-in per IP pool strictly for legacy/OT protocols or silent hosts.', difficulty: 'Senior' },
      { q: 'Compare Head-End Replication (HER) versus Underlay Multicast when L2 flooding is enabled.', a: 'B1-B2: HER sends one separate copy to every other switch (simple, no multicast needed, heavy uplink load); Underlay Multicast sends one copy and lets the core routers duplicate it (scalable, needs PIM). Senior Detail: Across 150 Fabric Edge switches, HER multiplies every 1,000 pps broadcast stream into 149,000 pps leaving the ingress switch uplink. Underlay Multicast (`PIM-SM`/`SSM`) keeps ingress egress load at `1×` and scales cleanly.', difficulty: 'Principal' },
      { q: 'What is the hidden risk of enabling L2 flooding on a massive corporate Wi-Fi subnet?', a: 'B1-B2: Every chatty device’s broadcast packets get copied to every switch where that Wi-Fi subnet exists. Senior Detail: Enabling L2 flooding turns an isolated campus overlay back into a giant stretched Layer 2 broadcast domain—consuming uplink bandwidth, waking sleeping wireless clients (battery drain / airtime waste), and magnifying any broadcast storm or ARP/mDNS flood across dozens of closets.', difficulty: 'Senior' },
      { q: 'Why does SD-Access sometimes rely on L2 flooding as a workaround for static-IP silent hosts?', a: 'B1-B2: Because a broadcast ARP request reaches every switch, waking up the quiet device so it replies and gets registered into LISP. Senior Detail: With flooding off, a static-IP PLC that never sends DHCP/GARP never enters SISF/LISP. Enabling L2 flooding lets remote ARP Who-Has frames traverse the L2 IID to all participating Edges—eliciting an ARP reply that triggers SISF learning and `/32` LISP registration.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Calculate HER Amplification vs Multicast Replication',
      objectives: ['Quantify uplink PPS and Mbps overhead for HER', 'Recommend flooding strategy per subnet profile'],
      steps: [
        'Calculate total ingress-edge uplink PPS and Mbps (assuming 128-byte frames + 50B VXLAN-GPO encap) for a 500 pps OT broadcast across `8`, `50`, and `250` Fabric Edge switches under HER vs Underlay Multicast.',
        'Identify which 2 subnets in a typical campus warrant L2 flooding and which 2 must keep it OFF.',
        'Write a `storm-control` verification check to detect offending noisy ports.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Solution Design Guide (CVD) — Layer 2 Flooding & Multicast', url: REFS.sdaDesignGuide },
      { label: 'RFC 7348 — VXLAN (BUM Replication Concepts)', url: REFS.rfc7348 },
      { label: 'Catalyst 9300 IOS XE 17.12 LISP Configuration Guide', url: REFS.c9300Lisp1712 }
    ]
  });

  // 13. Exact MTU & Overhead Budgeting
  addTopic(cisco, CAT, SUB_VXLAN, {
    id: 'sda5c4-vxlan-mtu-overhead-budgeting',
    title: 'Exact MTU & Overhead Budgeting: Ethernet + 802.1Q + VXLAN-GPO + Outer IPv4/IPv6 + CMD/MACsec/IPsec',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Calculate byte-exact encapsulation overhead across every combination of SD-Access underlay (IPv4 vs IPv6), inner 802.1Q tagging, optional TrustSec CMD (`0x8909`), IEEE 802.1AE MACsec, and WAN IPsec—and configure uniform Catalyst 9000 `system mtu 9100` safely.',
    tags: ['MTU', 'Overhead', 'VXLAN-GPO', 'IPv6', 'CMD', 'MACsec', 'IPsec', '9100', 'Byte Budget'],
    overview: 'Every SD-Access overlay packet wraps a complete inner Ethernet frame inside **VXLAN-GPO + Outer UDP + Outer IP**. That means a standard `1500`-byte endpoint IP packet immediately exceeds a default `1500`-byte underlay link! If even ONE transit trunk, core link, microwave hop, or firewall interface runs `MTU 1500`, SD-Access breaks with subtle, infuriating **PMTUD blackholes** (pings work, SSH banners show, TLS/HTTPS hangs!). Principal engineers budget **every single byte explicitly**—distinguishing **IP MTU** (L3 payload) from **L2 Wire Frame Size** (including Ethernet header, 802.1Q, CMD, MACsec SecTAG/ICV, and FCS).',
    keyConcepts: [
      { term: 'Baseline SD-Access Encap Overhead (IPv4 Underlay = +50 Bytes)', detail: 'Starting from a `1500 B` inner IP payload: Inner Ethernet header (`14 B`, DMAC 6 + SMAC 6 + EtherType 2; inner FCS is stripped!) + VXLAN-GPO (`8 B`) + Outer UDP (`8 B`) + Outer IPv4 (`20 B`, no options) = **`50 bytes` total** → minimum outer **IP MTU = `1550 bytes`**. If an inner `802.1Q` tag is preserved (`+4 B`), minimum becomes **`1554 bytes`**.' },
      { term: 'IPv6 Underlay Encap Overhead (+70 Bytes)', detail: 'Replacing the `20 B` Outer IPv4 header with a `40 B` Outer IPv6 header adds `+20 B`: `14 + 8 + 8 + 40 =` **`70 bytes`** → minimum outer **IP MTU = `1570 bytes`** (`1574 bytes` with inner `802.1Q`). Never forget this when migrating an SD-Access underlay to IPv6!' },
      { term: 'Optional Security Headers: CMD (+8B), MACsec (+32B), IPsec (+52–88B)', detail: '**TrustSec CMD (`0x8909`)** on non-fabric inline hops adds **`8 B`** (`2B` EtherType + `1B` Ver + `1B` Len + `2B` OptType + `2B` SGT). **MACsec (802.1AE GCM-AES)** adds **`32 B`** on the wire (`16 B` SecTAG incl. `8 B` SCI + `16 B` ICV; `24 B` if SCI omitted). **IPsec Tunnel Mode** over Border/WAN transit adds **`~52 B` (AES-GCM fixed)** up to **`~73–88 B`** (CBC+HMAC+padding+NAT-T).' },
      { term: 'Catalyst 9000 Golden Standard: `system mtu 9100`', detail: 'Cisco SD-Access CVD standardizes **`system mtu 9100`** (underlay **IP MTU = 9100**, global L2 switch MTU `9100` or `9198` on select C9500/C9600 platforms—always verify platform max!). Setting `9100` leaves huge headroom for VXLAN-GPO, IPv6, MPLS/SR, MACsec, IPsec, AND end-to-end jumbo frames where desired.' }
    ],
    architectureDetails: [
      'IP MTU vs L2 Wire Frame Size (Do NOT Mix Them!): For a `1500 B` inner IP packet over SD-Access IPv4 underlay: **Outer IP MTU = `1550 B`**; **Outer L2 Wire Frame (untagged + FCS) = `1550 + 14 + 4 = 1568 B`**; add outer `802.1Q` (`+4 B`) = `1572 B`; add `MACsec w/ SCI` (`+32 B`) = **`1604 B` on the wire**!',
      'Worst-Case Stacked Example (IPv6 Underlay + Inner 802.1Q + VXLAN-GPO + Outer 802.1Q + MACsec + FCS): `1500 + 4 (in-dot1q) + 14 (in-Eth) + 8 (VXLAN-GPO) + 8 (UDP) + 40 (IPv6) + 14 (out-Eth) + 4 (out-dot1q) + 32 (MACsec) + 4 (FCS) =` **`1628 bytes` total on the wire** (excluding preamble/IFG).',
      'Precondition & Risk Warning: Changing `system mtu` on Catalyst 9300/9200/9500 affects **L2/routing adjacencies** (notably **OSPF ExStart/Exchange** MTU mismatch and **IS-IS padded Hello** drops!). Change MTU symmetrically on both ends of every underlay link during a planned maintenance window.',
      'Deterministic Rollback: Record `show system mtu`, `show ip ospf neighbor`, and `show isis neighbors` on every hop before raising MTU; if an IGP neighbor gets stuck in `EXSTART` or drops Hello packets, revert the mismatched link interface (`no ip mtu` / restore baseline) or enable `ip ospf mtu-ignore` ONLY as a temporary emergency bridge—never a permanent fix.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9000 — Configure & Verify Underlay MTU 9100 (Simulated)',
        label: 'System & Link MTU 9100',
        platform: 'Cisco Catalyst 9300/9500 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Global system MTU on Catalyst 9300 (verify platform ceiling first!)
FE-11(config)# system mtu 9100
FE-11(config)# interface TenGigabitEthernet1/1/1
FE-11(config-if)#  no switchport
FE-11(config-if)#  mtu 9100
FE-11(config-if)#  ip mtu 9100
FE-11(config-if)#  ipv6 mtu 9100

! Verify effective MTU and test with DF-bit jumbo ICMP between loopbacks
FE-11# show system mtu
Global Ethernet MTU is 9100 bytes.

FE-11# ping 192.0.2.12 source Loopback0 size 9100 df-bit repeat 5
Type escape sequence to abort.
Sending 5, 9100-byte ICMP Echos to 192.0.2.12, timeout is 2 seconds:
Packet sent with a source address of 192.0.2.11
!!!!!
Success rate is 100 percent (5/5), round-trip min/avg/max = 1/1/2 ms`
      },
      {
        title: 'Python 3.15 — Exact SD-Access Overhead & Wire-Size Calculator (Simulated)',
        label: 'Python MTU Calculator',
        platform: 'Python 3.15 (Standard Library) (Simulated)',
        code: `def sda_mtu_budget(inner_ip=1500, outer_ipv6=False, inner_dot1q=False,
                   outer_dot1q=False, cmd=False, macsec=False, ipsec_gcm=False):
    inner_l2 = 14 + (4 if inner_dot1q else 0)
    vxlan_udp = 8 + 8
    outer_ip = 40 if outer_ipv6 else 20
    ipsec = (20 + 8 + 8 + 16 + 4) if ipsec_gcm else 0  # +4 worst-case pad/NH
    ip_mtu_req = inner_ip + inner_l2 + vxlan_udp + outer_ip + ipsec
    wire_l2 = ip_mtu_req + 14 + (4 if outer_dot1q else 0) + (8 if cmd else 0) + (32 if macsec else 0) + 4
    return {"overhead_ip_bytes": ip_mtu_req - inner_ip, "min_ip_mtu": ip_mtu_req, "max_wire_frame": wire_l2}

print("IPv4 baseline:   ", sda_mtu_budget())
print("IPv6 baseline:   ", sda_mtu_budget(outer_ipv6=True))
print("IPv4+dot1q+MACsec:", sda_mtu_budget(inner_dot1q=True, outer_dot1q=True, macsec=True))
print("IPv6+MACsec+IPsec:", sda_mtu_budget(outer_ipv6=True, macsec=True, ipsec_gcm=True))`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `ping 192.0.2.12 source Loopback0 size 9100 df-bit` passes 5/5 (100%), and Python outputs: IPv4 baseline `min_ip_mtu: 1550` (`wire: 1568`), IPv6 baseline `min_ip_mtu: 1570` (`wire: 1588`), IPv4+dot1q+MACsec `min_ip_mtu: 1554` (`wire: 1608`), IPv6+MACsec+IPsec `min_ip_mtu: 1626` (`wire: 1676`).',
    comparisonTable: {
      title: 'Exact SD-Access MTU Overhead Matrix (1500 B Inner IP Payload)',
      headers: ['Stack Profile', 'IP Overhead', 'Min Outer IP MTU', 'Total Wire Frame (w/ FCS)'],
      rows: [
        ['IPv4 Underlay + VXLAN-GPO (standard)', '`+50 B`', '`1550 B`', '`1568 B` (untagged) / `1572 B` (outer 802.1Q)'],
        ['IPv4 + Inner 802.1Q + VXLAN-GPO', '`+54 B`', '`1554 B`', '`1572 B` (untagged) / `1576 B` (outer 802.1Q)'],
        ['IPv6 Underlay + VXLAN-GPO', '`+70 B`', '`1570 B`', '`1588 B` (untagged) / `1592 B` (outer 802.1Q)'],
        ['IPv4 + VXLAN-GPO + TrustSec CMD (`0x8909`)', '`+50 B` (IP) / `+8 B` (L2)', '`1550 B`', '`1576 B` (note: CMD not needed on fabric links)'],
        ['IPv4 + VXLAN-GPO + MACsec (802.1AE w/ SCI)', '`+50 B` (IP) / `+32 B` (L2)', '`1550 B`', '`1600 B` (`1604 B` w/ outer 802.1Q)'],
        ['IPv4 + VXLAN-GPO + IPsec AES-GCM (Border/WAN)', '`~106 B`', '`~1606 B`', '`~1624 B` (excl. padding variance)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'OSPF adjacencies between two Fabric switches get stuck in `EXSTART/EXCHANGE` immediately after changing `system mtu 9100`',
        causes: ['One side of the underlay link updated to `MTU 9100` while the peer interface remained at `1500` (or `9000` vs `9100`).'],
        resolution: ['Compare `show interfaces <intf> | include MTU` on both ends; align both interfaces identically to `9100`.', 'Verify with `show ip ospf neighbor` reaching `FULL` without relying permanently on `ip ospf mtu-ignore`.']
      },
      {
        symptom: 'Carrier dark-fiber or Metro-E underlay circuit passes `1500`-byte ping but drops `1550`-byte `df-bit` packets silently',
        causes: ['Provider Ethernet circuit enforces a `1522` or `1548` baby-giant ceiling—too small for `1568 B` SD-Access wire frames!'],
        resolution: ['Binary-search exact ceiling using `ping <peer> source Loopback0 size <X> df-bit` (e.g., `1548`, `1550`, `1560`).', 'Request carrier raise EVC/port L2 MTU to `>= 1600` (ideally `9198`+)—or clamp overlay TCP MSS / reduce inner IP MTU only as a temporary mitigation.']
      }
    ],
    interviewQA: [
      { q: 'Break down the exact 50 bytes of encapsulation overhead added by Cisco SD-Access over an IPv4 underlay.', a: 'B1-B2: Inner Ethernet (14 B) + VXLAN-GPO (8 B) + Outer UDP (8 B) + Outer IPv4 (20 B) = 50 bytes. Senior Detail: Remember the inner Ethernet **4-byte FCS is stripped** before encapsulation (outer frame gets a new FCS). Therefore a `1500 B` inner IP packet needs an outer **IP MTU of `1550 B`** (`1568 B` on the wire including outer Ethernet `14 B` + FCS `4 B`, or `1572 B` with outer `802.1Q`).', difficulty: 'Principal' },
      { q: 'How does switching the SD-Access underlay from IPv4 to IPv6 change your minimum underlay IP MTU?', a: 'B1-B2: It adds 20 extra bytes, raising the minimum IP MTU from 1550 to 1570 bytes. Senior Detail: Outer IPv6 uses a fixed `40 B` header instead of IPv4’s `20 B` header, making encap overhead `14 + 8 + 8 + 40 = 70 B`. Adding an inner 802.1Q tag pushes it to `1574 B` IP MTU (plus outer Ethernet/802.1Q/MACsec on the wire).', difficulty: 'Senior' },
      { q: 'Why does Cisco recommend `system mtu 9100` across SD-Access instead of setting exactly `1550`?', a: 'B1-B2: To leave plenty of headroom for extra headers (IPv6, MACsec, IPsec, inner VLAN tags) and jumbo-frame applications without future outages. Senior Detail: Tightly budgeting `1550` leaves zero margin when you later turn on IPv6 underlay (`+20 B`), inner `dot1q` (`+4 B`), WAN IPsec (`+52–88 B`), or medical/storage jumbo frames. Standardizing `9100` across Catalyst 9000 underlay links eliminates piecemeal MTU chases.', difficulty: 'Senior' },
      { q: 'Does enabling TrustSec inline CMD (`0x8909`) add 8 bytes to every link inside an SD-Access fabric?', a: 'B1-B2: Usually no—because SD-Access carries the SGT inside VXLAN-GPO already, so CMD is not added on underlay links. Senior Detail: CMD (`8 B`: EtherType `0x8909` + Ver + Len + OptType + SGT) is used on **non-VXLAN** TrustSec inline links (e.g., Border-to-Fusion or legacy distribution-to-access hops). Inside the fabric, Bytes 2–3 of VXLAN-GPO carry the 16-bit SGT with zero extra wire overhead.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Complete SD-Access MTU Budget Worksheet',
      objectives: ['Compute IP MTU and wire-frame sizes across 4 security/transport profiles', 'Spot `EXSTART` and carrier baby-giant limits'],
      steps: [
        'Use `sda_mtu_budget()` to verify byte totals for: (a) IPv4 baseline, (b) IPv6 baseline, (c) IPv4 + inner 802.1Q + outer 802.1Q + MACsec, (d) IPv4 + WAN IPsec AES-GCM.',
        'Explain why a carrier quoting "L2 MTU 1550 bytes" is **NOT** actually large enough for a `1500 B` inner IP packet over SD-Access IPv4 (hint: `1568 B`!).',
        'Verify the safest `ping df-bit` test size proving end-to-end compliance for IPv6 underlay + MACsec.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Solution Design Guide (CVD) — Underlay MTU', url: REFS.sdaDesignGuide },
      { label: 'RFC 7348 — VXLAN Encapsulation', url: REFS.rfc7348 },
      { label: 'RFC 8200 — IPv6 Specification (40-byte Header)', url: REFS.rfc8200 },
      { label: 'RFC 791 — IPv4 Specification (20-byte Header)', url: REFS.rfc791 }
    ]
  });

  // 14. Fragmentation & PMTUD Blackholes in SD-Access Overlay
  addTopic(cisco, CAT, SUB_VXLAN, {
    id: 'sda5c4-vxlan-fragmentation-pmtud',
    title: 'Fragmentation & PMTUD Blackholes in SD-Access Overlay (DF-Bit, MSS Clamping & Symptoms)',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Diagnose and eradicate silent Path MTU Discovery (PMTUD) blackholes across SD-Access overlays, WAN borders, and IPsec transit links—applying deterministic `df-bit` tests, ICMP PTB auditing, and safe TCP MSS clamping calculations.',
    tags: ['PMTUD', 'Fragmentation', 'DF-bit', 'TCP MSS', 'ICMP PTB', 'Blackhole', 'VXLAN-GPO', 'RFC 4821'],
    overview: 'PMTUD blackholes are the classic "network is haunted" outage: **ICMP ping succeeds, DNS works, TCP 3-way handshake completes, yet HTTPS pages freeze mid-load, TLS handshakes hang, SMB file copies stall, and RDP disconnects instantly!** In SD-Access, this happens whenever an oversized VXLAN-GPO packet hits a `1500`-byte underlay link, carrier circuit, or IPsec Border tunnel with the **Don’t Fragment (`DF`) bit** set—and the resulting **ICMP Type 3 Code 4 ("Fragmentation Needed")** or **ICMPv6 Type 2 ("Packet Too Big")** message is either dropped by a firewall or misrouted back to the switch RLOC instead of the endpoint.',
    keyConcepts: [
      { term: 'Outer DF-Bit Behavior on VXLAN-GPO Encapsulation', detail: 'Catalyst 9000 VTEP ASICs typically set `DF=1` on the outer IPv4 VXLAN-GPO header (and **IPv6 routers NEVER fragment packets in transit**, RFC 8200!). Consequently, an oversized outer packet (`1550 B`) hitting a `1500 B` underlay link is **dropped immediately**—never fragmented by the underlay router!' },
      { term: 'Why ICMP PTB Fails in Overlays (The Blackhole Trap)', detail: 'Even if the underlay router emits `ICMP Type 3 Code 4` (`Next-Hop MTU = 1500`), that message is addressed to the **Fabric Edge `Loopback0` (RLOC)**—NOT to the original endpoint IP! Endpoints never learn they need to shrink packets, so TCP retransmits the exact same `1500 B` frame until the session times out.' },
      { term: 'TCP MSS Clamping Formula (Emergency/WAN Mitigation)', detail: 'MSS = `Effective Path MTU - IP Header - TCP Header`. For standard `1500 B` inner IPv4 over a broken `1500 B` link carrying `50 B` SD-Access overhead: available inner IP = `1450 B`, minus `20 B` IPv4 - `20 B` TCP = **`MSS 1410`** (or **`1390`** over IPv6 underlay; **`1360`** over IPsec+VXLAN). Note: MSS clamping fixes **TCP ONLY**—it does **NOT** help UDP (QUIC/HTTP3, VoIP DTLS, Kerberos UDP, IPsec)!'},
      { term: 'PLPMTUD / DPLPMTUD (RFC 4821 / RFC 8899)', detail: 'Modern stacks (TLS/QUIC/Linux/Windows) increasingly probe Path MTU using in-band packets (`DPLPMTUD`) rather than trusting blocked ICMP messages. Still, fixing the **underlay MTU to `9100`** is the ONLY permanent fix inside an SD-Access campus.' }
    ],
    architectureDetails: [
      'Signature Symptom Pattern ("Small Packets Pass, Big Packets Die"): Small control frames (DNS ~80B, TCP SYN 60B, TLS ClientHello ~300B, default 100B ping) succeed instantly; **ServerHello + X.509 cert chain (~1450B+)**, SMB reads, and HTTP downloads freeze silently.',
      'Why MSS Clamping Is a Band-Aid, NOT a Cure: Fixing underlay MTU (`9100`) eliminates fragmentation for **TCP, UDP, QUIC (UDP/443!), Kerberos, LDAP, and jumbo NFS**. Relying solely on `ip tcp adjust-mss` leaves HTTP/3 (QUIC) and large RADIUS/TLS/EAP packets completely broken!',
      'Precondition & Risk Warning: Do NOT blindly apply `ip tcp adjust-mss` on Fabric Edge access SVIs unless a carrier WAN/IPsec path genuinely cannot pass `>= 1550 B`. Over-clamping lowers throughput globally and wastes switch punt/rewrite resources on platforms that handle MSS adjustment in software.',
      'Deterministic Rollback: Test `ping <dst> source Loopback0 size 1550 df-bit` (and `1500` inside VRF) first; if `ip tcp adjust-mss` is staged on a Border WAN subinterface, record original subinterface config and remove with `no ip tcp adjust-mss` once the carrier raises L2 MTU.'
    ],
    cliConfigs: [
      {
        title: 'Binary-Search DF-Bit Path MTU Sweep Across Underlay & Overlay (Simulated)',
        label: 'DF-Bit MTU Discovery',
        platform: 'Cisco Catalyst 9300/9500 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! 1. Test UNDERLAY between RLOC loopbacks (must pass >= 1550 IPv4 / 1570 IPv6; goal 9100!)
FE-11# ping 192.0.2.12 source Loopback0 size 1550 df-bit repeat 3
...
FE-11# ping 192.0.2.12 source Loopback0 size 1500 df-bit repeat 3

! 2. Test OVERLAY inside VRF between Anycast SVI / endpoints (1472 + 28 ICMP/IP = 1500!)
FE-11# ping vrf CORP_VN 10.10.30.44 source Vlan1021 size 1500 df-bit repeat 3
Sending 3, 1500-byte ICMP Echos to 10.10.30.44, timeout is 2 seconds:
...   ! <-- 0/3 = MTU blackhole between FE-11 and FE-12!

! 3. Drop size by 50 bytes to confirm exact 50-byte VXLAN-GPO deficit
FE-11# ping vrf CORP_VN 10.10.30.44 source Vlan1021 size 1450 df-bit repeat 3
!!!   ! <-- 3/3 succeeds -> classic 1500-byte underlay choke point!`
      },
      {
        title: 'Border WAN Subinterface — Temporary TCP MSS Clamping (IPsec/Limited WAN) (Simulated)',
        label: 'Border TCP MSS Clamp',
        platform: 'Cisco Catalyst 9500 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Emergency/WAN-edge mitigation ONLY (never substitute for fixing campus underlay MTU!)
interface TenGigabitEthernet1/0/24.4099
 description L3 Handoff CORP_VN over constrained WAN/IPsec
 encapsulation dot1Q 3001
 vrf forwarding CORP_VN
 ip address 198.51.100.1 255.255.255.252
 ip tcp adjust-mss 1360

! Verify ICMP Type 3 Code 4 (Unreachable / Frag Needed) is NOT blocked by ACLs
show access-lists | include unreachable|packet-too-big|fragmentation`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Inside `CORP_VN`, `size 1500 df-bit` drops `0/3` while `size 1450 df-bit` passes `3/3`—pinpointing an exact **50-byte SD-Access VXLAN-GPO deficit** (an underlay link choked at `MTU 1500`). Fixing the underlay link to `MTU 9100` resolves both TCP and UDP/QUIC immediately.',
    comparisonTable: {
      title: 'Quick Diagnostic Signature: PMTUD Blackhole vs Routing/ACL Drop',
      headers: ['Probe / App', 'Routing / ACL Drop', 'SD-Access MTU / PMTUD Blackhole'],
      rows: [
        ['Default Ping (100 B)', 'Fails (`0%`)', '**Passes (`100%`)**'],
        ['`ping size 1500 df-bit`', 'Fails (`0%`)', '**Fails (`0%`)** while `size 1450` **passes**'],
        ['TCP 3-Way Handshake', 'Times out (SYN dropped)', '**Succeeds** immediately!'],
        ['HTTPS / TLS Session', 'Never connects', 'Hangs right after `ClientHello` / cert transfer'],
        ['UDP / QUIC (HTTP/3)', 'Fails completely', 'Fails randomly (MSS clamp does NOT fix!)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Users load lightweight internal text pages and SSH prompts fine, yet SharePoint/HTTPS/Teams downloads stall indefinitely after 1–2 seconds',
        causes: ['Single transit underlay trunk or Metro-E hop capped at `MTU 1500` drops `1550 B` VXLAN-GPO frames with `DF=1`.', 'Firewall blocks `ICMP Type 3 Code 4` or `ICMPv6 Type 2 (Packet Too Big)`.'],
        resolution: ['Run binary-search `ping <remote-rloc> source Loopback0 size 1550 df-bit` hop-by-hop along the traceroute path to isolate the exact choking link.', 'Raise that link/EVC MTU to `9100` (minimum `1550` IPv4 / `1570` IPv6) and verify ICMP Frag-Needed/PTB is permitted.']
      },
      {
        symptom: 'Engineer adds `ip tcp adjust-mss 1360` and HTTPS starts working, yet QUIC (HTTP/3) and Kerberos logins still hang',
        causes: ['TCP MSS clamping manipulates ONLY TCP `SYN`/`SYN-ACK` options; UDP-based protocols ignore it completely!'],
        resolution: ['Fix actual underlay/circuit MTU end-to-end instead of relying on MSS clamping; verify Kerberos/QUIC with `df-bit` UDP tests.']
      }
    ],
    interviewQA: [
      { q: 'Why does a `1500`-byte underlay link break HTTPS in SD-Access even though default pings and SSH logins succeed?', a: 'B1-B2: Default pings and initial TCP packets are tiny, so they fit even after adding the 50-byte VXLAN-GPO header. Full-size HTTPS/TLS packets reach 1550 bytes and get silently dropped. Senior Detail: With `DF=1` on the outer header (and zero in-transit fragmentation in IPv6), the choked `1500 B` hop drops full-size frames. ICMP `Fragmentation Needed` returns to the **Edge RLOC**, not the endpoint—creating a classic PMTUD blackhole after the TCP 3-way handshake completes.', difficulty: 'Senior' },
      { q: 'Explain why `ping vrf CORP_VN <ip> size 1450 df-bit` passing while `size 1500 df-bit` fails is the smoking gun for an SD-Access MTU mismatch.', a: 'B1-B2: Because the exact difference—50 bytes—matches the VXLAN-GPO encapsulation overhead over an IPv4 underlay. Senior Detail: A `1450 B` inner IP packet + `50 B` (`14 Eth + 8 VXLAN-GPO + 8 UDP + 20 outer IPv4`) = exactly **`1500 B`**, squeezing through a misconfigured `1500 B` underlay link! Even `1451 B` fails (`1501 B > 1500 B`). (For IPv6 underlay, the exact cutoff shifts down by 20 bytes to `1430 B`.)', difficulty: 'Principal' },
      { q: 'What are the exact downsides of using `ip tcp adjust-mss` as a permanent fix inside an SD-Access fabric?', a: 'B1-B2: It only fixes TCP traffic—UDP apps still break—and it wastes performance by shrinking packets globally. Senior Detail: Modern enterprise protocols including **QUIC/HTTP-3 (`UDP/443`)**, **Kerberos**, **DTLS/VoIP**, and **large RADIUS/TLS** bypass TCP MSS headers completely. Also, software-assisted MSS rewriting on certain platforms increases punt load; MSS clamping belongs strictly on constrained WAN/IPsec borders, never campus spines.', difficulty: 'Principal' },
      { q: 'Why is ICMPv6 Type 2 ("Packet Too Big") even more critical than IPv4 ICMP Type 3 Code 4 in an IPv6 underlay?', a: 'B1-B2: Because IPv6 routers are forbidden from fragmenting packets in transit—only the sending node can fragment or shrink them. Senior Detail: Per RFC 8200, intermediate IPv6 routers never fragment forwarded packets. Blocking `ICMPv6 Type 2` turns every single MTU constriction along an IPv6 SD-Access underlay into a guaranteed hard blackhole with zero fallback.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Diagnose & Remediate a Silent 50-Byte Blackhole',
      objectives: ['Prove an exact 50-byte IPv4 (or 70-byte IPv6) deficit via `df-bit` sweep', 'Compute safe TCP MSS values for constrained WAN borders'],
      steps: [
        'Given a `1500 B` WAN link carrying VXLAN-GPO + IPv4 IPsec AES-GCM (`56 B` worst-case), calculate the safe inner IP MTU and exact TCP MSS value.',
        'Explain why `ping` from `FE-11` `Loopback0` to `FE-12` `Loopback0` tests underlay MTU cleanly whereas endpoint `ping` adds the 50B encapsulation automatically.',
        'List the 3 ICMP types/codes that firewall teams must NEVER block for IPv4 + IPv6 PMTUD.'
      ]
    },
    references: [
      { label: 'RFC 4821 — Packetization Layer Path MTU Discovery (PLPMTUD)', url: REFS.rfc4821 },
      { label: 'RFC 8899 — Datagram PLPMTUD (DPLPMTUD)', url: REFS.rfc8899 },
      { label: 'RFC 8200 — IPv6 Specification (No In-Transit Fragmentation)', url: REFS.rfc8200 },
      { label: 'Cisco SD-Access Solution Design Guide (CVD)', url: REFS.sdaDesignGuide }
    ]
  });

  // 15. ASIC Hardware Forwarding Pipeline on Catalyst 9000 (UADP / Silicon One)
  addTopic(cisco, CAT, SUB_VXLAN, {
    id: 'sda5c4-vxlan-asic-forwarding-pipeline',
    title: 'ASIC Hardware Forwarding Pipeline on Catalyst 9000 (UADP / Silicon One Encap/Decap & TCAM)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Trace a packet inside Catalyst 9300/9400/9500/9600 hardware—understanding **UADP 2.0/3.0** and **Silicon One (Q200)** VXLAN-GPO encapsulation/decapsulation stages, SDM TCAM templates (`core`/`distribution`/`sda`), and why **recirculation** or **TCAM exhaustion** ruins performance.',
    tags: ['UADP', 'Silicon One', 'Catalyst 9000', 'ASIC', 'TCAM', 'SDM', 'VXLAN-GPO', 'Hardware Forwarding'],
    overview: 'Software-switched VXLAN collapses under campus bandwidth. Cisco Catalyst 9000 switches achieve **line-rate SD-Access forwarding** because programmable ASICs—**UADP 2.0 / 3.0** (Catalyst 9200/9300/9400/9500) and **Cisco Silicon One Q200** (Catalyst 9500X/9600X)—execute VXLAN-GPO encapsulation, decapsulation, L2/L3 LISP lookup, and TrustSec SGACL policing directly in silicon! Understanding the **hardware pipeline** and **SDM TCAM templates** lets Principal Engineers prevent silent software-punt cliffs, optimize `Border` scale, and interpret `show platform hardware fed` accurately.',
    keyConcepts: [
      { term: 'UADP Ingress/Egress Pipeline (Encap Flow)', detail: 'On a **Fabric Edge** receiving a frame from a user port: (1) **Ingress L2/Security**: 802.1X/dACL lookup + derive **Source SGT** (from port/IP-SGT binding); (2) **L2/L3 Forwarding**: lookup inner DMAC (L2 IID) or DIP (L3 IID/VRF `CORP_VN`) in FIB/LISP map-cache; (3) **VXLAN-GPO Encap**: build outer Eth + IP + UDP `4789` (hashed src port) + `8 B` VXLAN-GPO (`G=1, I=1, SGT, VNI`); (4) **Egress Queuing**: copy inner DSCP to outer IP header and transmit toward underlay ECMP next-hop.' },
      { term: 'UADP Decap Pipeline & Egress SGACL Enforcement', detail: 'On the egress **Fabric Edge**: (1) Outer IP/UDP `4789` hits local `Loopback0` VTEP termination; (2) ASIC **decapsulates** VXLAN-GPO, extracts **`VNI`** (selects target VRF/BD) and **`Source SGT`** (carried internally in metadata bus); (3) Inner L2/L3 forwarding identifies egress user port + **Destination SGT**; (4) **Egress SGACL TCAM** evaluates `(Src SGT, Dst SGT, L4 port)` at line rate (unless `A-bit=1` already enforced).' },
      { term: 'Hardware Recirculation (Two-Pass vs Single-Pass)', detail: 'Complex features—such as **Border VRF-Lite handoff after VXLAN decap**, **LISP Extranet cross-VNI**, or certain **NAT/QoS/SPAN** combinations on earlier UADP revisions—require **ASIC loopback/recirculation**, halving effective packet-per-second throughput for recirculated flows! Silicon One Q200 minimizes recirculation bottlenecks at 100G/400G Border scale.' },
      { term: 'SDM Template Allocation (Access vs Border/CP Scale)', detail: 'Switch Database Manager (**SDM**) carves finite on-chip TCAM/SRAM between L2 MACs, L3 routes, SGT/SGACL entries, and ACLs. Using a mismatched SDM template (e.g., default legacy instead of `core` / `distribution` / `sda` / `nat` as required by platform) exhausts host `/32` or SGACL TCAM long before RAM or CPU looks full!' }
    ],
    architectureDetails: [
      'Catalyst 9200 vs 9300 vs 9500X/9600X Platform Reality: **C9200** (UADP Mini) targets smaller access/Fabric Edge scale (verify SD-Access support & SGACL/VN limits carefully per IOS XE matrix). **C9300/C9400** (UADP 2.0/3.0) are the campus Fabric Edge workhorses. **C9500X/C9600X** (Silicon One Q200) excel as ultra-scale Border / Spine / Colocated hubs with massive HBM/table depth.',
      'Software Punt Cliff (The Silent Killer): The instant a hardware table (adjacency, L3 `/32` host, LISP map-cache, or SGACL TCAM) hits **100% full**, new flows either **drop in hardware** or **punt to CPU (`punt-cause`)**, pegging IOS XE CPU and destroying latency for *unrelated* traffic!',
      'Precondition & Risk Warning: Changing **`sdm prefer`** on Catalyst 9000 **requires a full switch reload** to repartition ASIC TCAM banks! Never execute `sdm prefer` blindly on a live core or stack without a maintenance window.',
      'Deterministic Rollback: Record `show sdm prefer` and `show platform hardware fed switch active fwd-asic resource tcam utilization` before onboarding large new VNs or SGACL matrices; maintain hardware utilization alerts at **75% warning / 85% critical**.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9300 — Inspect ASIC TCAM Utilization & SDM Template (Simulated)',
        label: 'UADP TCAM & SDM Audit',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Verify active SDM template & pending reload template
FE-11# show sdm prefer
 The current template is "distribution" template.
 The selected template optimizes the resources in
 the switch to support this level of features for
 8 routed interfaces and 4096 VLANs.

! Inspect live UADP TCAM bank usage (watch L3/SGACL/ACL utilization!)
FE-11# show platform hardware fed switch active fwd-asic resource tcam utilization
Codes: EM - Exact_Match, I - Input, O - Output
Table                       Subtype      Dir      Max     Used    %Used
-------------------------------------------------------------------------
Mac Address Table           EM           I        32768   1842    5.62%
IPv4/IPv6 Unicast LPM       TCAM         I        65536   12490   19.06%
Security ACL / SGACL        TCAM         O        18432   4120    22.35%
Ingress Security ACL        TCAM         I        18432   3890    21.10%`
      },
      {
        title: 'Catalyst 9300 — Verify Hardware-Programmed VXLAN/LISP Object & Stack Info (Simulated)',
        label: 'FED VXLAN Object Check',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Check Forwarding Engine Driver (FED) view of hardware VXLAN tunnels
FE-11# show platform software fed switch active vxlan tunnel
! Check TrustSec SGACL programming status in ASIC hardware
FE-11# show platform software fed switch active cts sgacl
! Confirm ASIC drop/punt overview (zero TCAM exhaustion drops expected)
FE-11# show platform hardware fed switch active fwd-asic drops exceptions | exclude " 0$"`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `show platform hardware fed switch active fwd-asic resource tcam utilization` reports healthy headroom (`19.06%` LPM, `22.35%` egress SGACL), `show sdm prefer` confirms the SD-Access-compatible template, and `fwd-asic drops exceptions` shows zero TCAM-full errors.',
    comparisonTable: {
      title: 'Catalyst 9000 ASIC Families in Cisco SD-Access',
      headers: ['Platform Family', 'ASIC Generation', 'Typical Fabric Role', 'Scale / Architecture Note'],
      rows: [
        ['**Catalyst 9200 / 9200L**', 'UADP Mini / 2.0 Mini', 'Small Branch Fabric Edge', 'Lower VN, SGT, and TCAM scale; check CVD matrix'],
        ['**Catalyst 9300 / 9400**', 'UADP 2.0 / 3.0', 'Standard Campus Fabric Edge', 'Full SD-Access line-rate VXLAN-GPO + SGACL'],
        ['**Catalyst 9500 / 9600**', 'UADP 3.0', 'Core / CP / Border / Spine', 'High-density 10/25/40/100G; StackWise Virtual HA'],
        ['**Catalyst 9500X / 9600X**', 'Silicon One Q200', 'Mega-Border / Spine / Core', 'Deep HBM buffers, 100/400G, huge FIB/LPM scale']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Switch CPU jumps sharply and random new users lose connectivity even though control-plane RAM has 50% free',
        causes: ['Hardware TCAM table (`SGACL`, `LPM`, or `Exact_Match` host table) hit 100%, forcing overflow lookups to CPU software punting or silent drops.'],
        resolution: ['Run `show platform hardware fed switch active fwd-asic resource tcam utilization` immediately.', 'Consolidate redundant SGACL/dACL rules, summarize BGP routes entering Borders, or schedule an `sdm prefer` change / hardware upgrade to Silicon One/UADP 3.0.']
      },
      {
        symptom: 'Throughput on a Border node caps unexpectedly below aggregate port line rate during heavy East-West VXLAN↔VRF-Lite traffic',
        causes: ['ASIC recirculation pass penalty triggered by combined VXLAN decap + policy/NAT/SPAN pipeline features on UADP.'],
        resolution: ['Inspect `show platform hardware fed switch active qos` / recirculation drop counters and offload heavy NGFW/SPAN/NAT off the Border onto dedicated appliances or C9500X/9600X.']
      }
    ],
    interviewQA: [
      { q: 'Why does a Catalyst 9000 switch forward SD-Access VXLAN-GPO traffic at line rate instead of dropping to slow CPU performance?', a: 'B1-B2: Because the switch’s custom ASIC chip (UADP or Silicon One) wraps and unwraps VXLAN-GPO headers and checks SGT policies directly in hardware. Senior Detail: Ingress SGT lookup, L2/L3 LISP FIB match, VXLAN-GPO header insertion (including UDP entropy hashing and DSCP copy), and egress SGACL TCAM enforcement execute in dedicated silicon pipelines at wire speed without punting frames to IOS XE CPU.', difficulty: 'Senior' },
      { q: 'What happens operationally when an SD-Access Border switch hits 100% SGACL or LPM TCAM utilization?', a: 'B1-B2: New routes or security policies cannot fit in fast hardware memory, so traffic either drops or gets pushed to the slow main CPU. Senior Detail: Hardware tables fail silently from a software `show ip route` perspective—the route exists in RIB, yet packets drop or spike CPU via software punt (`punt-cause`). Proactive monitoring of `fwd-asic resource tcam utilization` prevents surprise production brownouts.', difficulty: 'Principal' },
      { q: 'Why does running `sdm prefer` require careful change-control planning?', a: 'B1-B2: Because it only takes effect after a full switch reboot. Senior Detail: SDM templates physically repartition ASIC TCAM/SRAM banks at boot time between MAC, LPM, host, and ACL/SGACL tables. On a production Fabric Edge stack or Border pair, changing SDM induces a full outage window—verify Catalyst Center compatibility and stage across HA peers one at a time.', difficulty: 'Senior' },
      { q: 'How does the `A-bit` optimization interact with UADP ingress vs egress SGACL TCAM?', a: 'B1-B2: If the sending switch already checked the policy, it marks the packet so the receiving switch skips checking it again. Senior Detail: Normally SGACLs are enforced at **egress** (where destination SGT is guaranteed known). When the ingress Fabric Edge already knows the destination SGT (e.g., cached/learned), enforcing inline at ingress and setting `A=1` conserves egress SGACL pipeline cycles and prevents duplicate ACL hits.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: ASIC Pipeline & TCAM Capacity Review',
      objectives: ['Map every encapsulation and decapsulation stage on UADP 2.0/3.0', 'Spot TCAM exhaustion early from `fed` counters'],
      steps: [
        'Draw the 4 hardware pipeline stages for a `CORP_VN` packet entering `FE-11 Gi1/0/12` (`SGT 4`) and exiting `FE-12 Gi1/0/20` (`SGT 10`).',
        'Identify which specific `tcam utilization` rows you alarm on at 75% warning vs 85% critical on a Border node vs a Fabric Edge.',
        'Explain why `C9500X` (Silicon One Q200) is chosen over `C9300` for a 40,000-endpoint campus mega-border.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9300 UADP 2.0 Architecture White Paper', url: REFS.uadpWp },
      { label: 'Cisco SD-Access Solution Design Guide (CVD)', url: REFS.sdaDesignGuide },
      { label: 'Catalyst 9300 IOS XE 17.12 System Management Guide', url: REFS.c9300SysMgmt1712 }
    ]
  });

  // 16. QoS Preservation Across VXLAN-GPO Encapsulation
  addTopic(cisco, CAT, SUB_VXLAN, {
    id: 'sda5c4-vxlan-qos-preservation',
    title: 'QoS Preservation Across VXLAN-GPO Encapsulation (DSCP Trust, Outer Header Copy & Queuing)',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Preserve end-to-end voice, video, and critical application SLAs across SD-Access overlays by mastering **Uniform Mode** DSCP copy on VXLAN-GPO encapsulation, trust boundaries, 1P7Q3T queuing (Catalyst 9000), and wireless-to-wired QoS mapping.',
    tags: ['QoS', 'DSCP', 'VXLAN-GPO', 'Uniform Mode', 'EF', 'AF41', '1P7Q3T', 'Queuing', 'RFC 2983'],
    overview: 'Underlay switches in Cisco SD-Access **never inspect inside VXLAN-GPO payloads**! If the ingress Fabric Edge leaves the outer IP header DSCP set to `0` (`BE` / Best Effort), every single voice call (`EF` / `DSCP 46`) and video stream (`AF41` / `DSCP 34`) gets crushed into the best-effort queue during underlay congestion! By default, Catalyst 9000 SD-Access enforces **RFC 2983 Uniform-style DSCP copy**: the inner IP packet’s **DSCP** value is copied verbatim onto the **outer VXLAN-GPO IP header** upon encapsulation so underlay switches apply identical hardware priority queuing (`PQ`) and WRR scheduling.',
    keyConcepts: [
      { term: 'Outer Header DSCP Copy (Encap & Decap Semantics)', detail: 'At ingress **encapsulation**, the ASIC copies the **post-policy inner DSCP** (after any access-port policing/remarking!) into the outer IPv4 `DSCP` / IPv6 `Traffic Class` byte. At egress **decapsulation**, standard SD-Access restores/preserves the inner DSCP (or remark rules in Uniform mode if transit congested/re-marked the outer header—verify exact IOS XE policy model!).' },
      { term: 'Zero-Trust Access Edge (Classify & Remark Before Encap)', detail: 'Never blindly trust DSCP from unmanaged user laptops or IoT sensors! Apply **ingress QoS policy-maps** (`Catalyst Center Application Policy`) on Fabric Edge access ports to classify Teams/Voice (`EF 46`), Video (`AF41 34`), Signaling (`CS3 24`), and Scavenger (`CS1 8`) **before** VXLAN-GPO encapsulation copies the mark to the underlay.' },
      { term: 'Underlay Queuing Model (Catalyst 9000 `1P7Q3T` / `2P6Q3T`)', detail: 'Every underlay link (Edge uplink ↔ Spine/Core ↔ Border) MUST run symmetric **AutoQoS/Catalyst Center Queuing**—assigning `EF (46)` to strict **Priority Queue 1 (`PQ1`)** with bounded policing so voice cannot starve routing control (`CS6 48` / `CS7 56` for IS-IS, BGP, LISP TCP/4342!).' },
      { term: 'Protecting LISP & Underlay Control Traffic (`CS6`)', detail: 'Never lump `TCP/4342` LISP Pub/Sub, `IS-IS`, `OSPF`, or `BGP` into default `BE (0)`! Catalyst 9000 control-plane frames mark `CS6 (48)` so routing and LISP keepalives survive 100% link saturation bursts.' }
    ],
    architectureDetails: [
      'Wireless-to-Wired Mapping Alignment: On Fabric Wireless APs, client **802.11e WMM User Priority (`UP 6`/`UP 5`)** maps via **RFC 8325** to DSCP (`EF 46` / `AF41 34`) *inside* the VXLAN-GPO outer header emitted by the AP—ensuring Teams/VoIP holds strict priority from wireless airtime across the wired Fabric Edge uplink!',
      'Priority Queue Starvation Warning: Strict priority (`PQ1`) without a policing cap lets rogue `DSCP 46` traffic starve even `CS6` routing keepalives! Always cap `PQ` (typically `10–30%` of link bandwidth) and classify/scavenge untrusted ports.',
      'Precondition & Risk Warning: Applying an asymmetric QoS policy (e.g., remarking `EF → 0` on a single core transit link) silently breaks voice quality across the entire campus with zero link-down alerts!',
      'Deterministic Rollback: Save `show policy-map interface <uplink>` drop counters before adjusting Catalyst Center Application Policy QoS templates; revert immediately if `PQ` or `CS6` queue drops increment during normal traffic load.'
    ],
    cliConfigs: [
      {
        title: 'Fabric Edge — Inspect Access-Port Remarking & Uplink DSCP Queuing (Simulated)',
        label: 'QoS Queue & Drop Verification',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Verify egress priority & DSCP queue drops on Fabric Edge underlay uplink
FE-11# show policy-map interface TenGigabitEthernet1/1/1 output
 TenGigabitEthernet1/1/1
  Service-policy output: AUTOQOS_UNDERLAY_POLICY
    Class-map: VOICE_EF (match-any)
      Match: ip dscp ef (46)
      Queueing: Priority Level 1
      (total drops) 0
      (bytes output) 184220912
    Class-map: CTRL_CS6 (match-any)
      Match: ip dscp cs6 (48)
      Queueing: Bandwidth 5%
      (total drops) 0
    Class-map: class-default (match-any)
      (total drops) 14209`
      },
      {
        title: 'Fabric Edge — Confirm DSCP Value Preserved Inside VXLAN-GPO Test Ping (Simulated)',
        label: 'DSCP Copy Test (EF 46)',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Send extended ping with TOS 184 (DSCP 46 / EF: 46 * 4 = 184) inside VRF
FE-11# ping vrf CORP_VN
Protocol [ip]:
Target IP address: 10.10.30.44
Repeat count [5]: 20
Datagram size [100]: 160
Source address or interface: Vlan1021
Type of service [0]: 184
! Compare packet counter jump on VOICE_EF class-map above!

! Verify platform QoS trust / policy attachment on user access port
FE-11# show policy-map interface GigabitEthernet1/0/12 input`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Sending `20` packets marked `TOS 184 (DSCP EF 46)` increments `VOICE_EF` Priority Level 1 counters on uplink `Te1/1/1` with **`0` drops**, while bulk congestion drops remain strictly isolated inside `class-default` (`14209`).',
    comparisonTable: {
      title: 'Standard Enterprise SD-Access DSCP → Underlay Queue Mapping',
      headers: ['Traffic Class', 'DSCP (Dec / Name)', 'Outer Header Copy?', 'Underlay Queue Role'],
      rows: [
        ['Network Control (LISP/IS-IS/BGP)', '`48 (CS6)`', 'Generated on outer IP', 'Guaranteed BW queue (zero drop)'],
        ['Real-Time Voice (VoIP/Teams)', '`46 (EF)`', 'Copied inner → outer', 'Strict Priority (`PQ1`, capped)'],
        ['Interactive Video', '`34 (AF41)`', 'Copied inner → outer', 'Guaranteed BW / `PQ2` (low jitter)'],
        ['Call Signaling', '`24 (CS3)`', 'Copied inner → outer', 'Protected BW queue'],
        ['Scavenger / Bulk Backup', '`8 (CS1)`', 'Copied inner → outer', 'Minimum BW / drop first under load']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Voice quality degrades (jitter/choppy audio) during large backup transfers even though QoS policies exist on user access ports',
        causes: ['Underlay uplink lacks matching output queuing policy-map, or outer DSCP copy was overwritten to `0` (`BE`) on a transit switch.', 'Wireless AP WMM-to-DSCP map misconfigured, leaving voice marked `BE` before VXLAN-GPO encap.'],
        resolution: ['Run `show policy-map interface <uplink> output` across every hop between `FE-11` and `FE-12`—confirm `VOICE_EF` counters increment and drops stay `0`.', 'Capture outer IP DSCP on an underlay tap to verify `0xB8` (`TOS 184` = `DSCP 46` with `ECN 0`).']
      },
      {
        symptom: 'Access-port user runs torrent/backup tagged manually as `DSCP 46`, causing legitimate voice calls to drop',
        causes: ['Switch blindly trusts client-originated `EF` markings without ingress policing/remarking on the user port.'],
        resolution: ['Apply zero-trust ingress access-port QoS remarking unknown bulk flows to `BE (0)` / `CS1 (8)` before VXLAN-GPO encapsulation.']
      }
    ],
    interviewQA: [
      { q: 'Why must a Fabric Edge copy the inner DSCP value to the outer VXLAN-GPO IP header?', a: 'B1-B2: Because core underlay switches only look at the outer IP header—they do not open the tunnel to read the inner voice/video markings. Senior Detail: Without outer DSCP copy (RFC 2983 Uniform-style), all encapsulated traffic looks like Best Effort (`DSCP 0`) to underlay transit switches. Copying the *post-policy* inner DSCP into the outer IPv4 `DSCP` / IPv6 `Traffic Class` byte preserves strict priority queuing (`EF 46`, `AF41 34`) end to end.', difficulty: 'Senior' },
      { q: 'What is the difference between `TOS 184` in an IOS extended ping and `DSCP 46 (EF)`?', a: 'B1-B2: They represent the exact same priority mark; `TOS` includes the two trailing ECN bits. Senior Detail: The 6-bit DSCP sits in the upper bits of the 8-bit IPv4 Type-of-Service / IPv6 Traffic Class byte. Multiplying `DSCP 46` by `4` (shifting left 2 bits to leave `ECN=00`) yields decimal **`184`** (`0xB8`).', difficulty: 'Senior' },
      { q: 'How do you stop a rogue laptop from marking backup traffic as `DSCP 46` and starving campus VoIP?', a: 'B1-B2: Never trust client DSCP tags on user access ports—re-classify and re-mark traffic before it enters the fabric. Senior Detail: Apply ingress QoS policing/classification on Fabric Edge access ports matching verified voice/video application signatures or trusted IP phone CDP/LLDP trust boundaries; remark unauthorized `EF` traffic to `BE (0)` or `CS1 (8)` *prior* to VXLAN-GPO encapsulation so the outer header carries the sanitized DSCP.', difficulty: 'Senior' },
      { q: 'Why should `TCP/4342` (LISP) and `IS-IS/OSPF` stay isolated in a `CS6` queue rather than sharing `PQ1` with voice?', a: 'B1-B2: Heavy voice traffic could starve control-plane packets, or large routing bursts could add jitter to phone calls. Senior Detail: Voice needs ultra-low latency/jitter (`PQ1` strict priority, capped). Control-plane traffic (`CS6`) needs guaranteed loss-free bandwidth (e.g., 5% minimum BW) so keepalives and LISP Pub/Sub dumps survive congestion without disrupting real-time audio jitter budgets.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: End-to-End VXLAN-GPO QoS Marking Audit',
      objectives: ['Verify `TOS ↔ DSCP` byte math', 'Isolate missing outer queuing on underlay hops'],
      steps: [
        'Compute exact `TOS` hex and decimal values (assuming `ECN=0`) for `EF (46)`, `AF41 (34)`, `CS3 (24)`, `CS6 (48)`, and `CS1 (8)`.',
        'Explain why marking voice `EF` on a `C9300` access port fails to protect audio if the **underlay core switch** runs default FIFO queuing.',
        'Trace where `EF` priority protection breaks first when a `Wi-Fi 6E` client lacks matching `WMM UP → DSCP` mapping.'
      ]
    },
    references: [
      { label: 'RFC 2474 — Differentiated Services Field (DSCP)', url: REFS.rfc2474 },
      { label: 'RFC 2983 — Differentiated Services and Tunnels', url: REFS.rfc2983 },
      { label: 'Catalyst 9300 IOS XE 17.12 QoS Configuration Guide', url: REFS.c9300Qos1712 },
      { label: 'Cisco SD-Access Solution Design Guide (CVD) — QoS', url: REFS.sdaDesignGuide }
    ]
  });

  // 17. VXLAN Underlay ECMP Hashing, Entropy Source Port & Polarization Prevention
  addTopic(cisco, CAT, SUB_VXLAN, {
    id: 'sda5c4-vxlan-ecmp-entropy-hashing',
    title: 'VXLAN Underlay ECMP Hashing, Entropy Source Port & Polarization Prevention',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Eliminate congested single links and underutilized parallel underlay trunks by understanding how SD-Access computes the **VXLAN outer UDP source port** entropy hash and how to prevent **ECMP hash polarization** across multi-tier spine/core topologies.',
    tags: ['ECMP', 'VXLAN-GPO', 'Entropy', 'UDP Source Port', 'Hash Polarization', 'Port-Channel', 'CEF'],
    overview: 'Imagine a spine/core topology with **four equal-cost 100G links**—yet one link sits at 94% saturation dropping packets while the other three sit idle at 8%! That classic failure occurs with tunnels whenever underlay routers hash **only** the outer IP header (`192.0.2.11 → 192.0.2.12`) and fixed destination port (`4789`). Cisco SD-Access solves flow entropy by hashing the **inner packet’s 5-tuple** into the **outer UDP ephemeral source port** (`49152–65535`). However, **ECMP Hash Polarization** can still occur if two consecutive router tiers run the **exact same hash algorithm and seed**!',
    keyConcepts: [
      { term: 'Why Outer-Only Hashing Fails VXLAN', detail: 'Every flow between `FE-11` and `Border-21` shares the **exact same** Outer Src IP (`192.0.2.11`), Outer Dst IP (`192.0.2.21`), Protocol (`UDP 17`), and Outer Dst Port (`4789`). Without varying the **Outer UDP Source Port**, 10,000 user flows look like *one giant elephant flow* to underlay ECMP/LACP!' },
      { term: 'VXLAN UDP Source Port Entropy (RFC 7348 §5)', detail: 'On encapsulation, the ingress Fabric Edge ASIC hashes the **inner packet** (`Src IP, Dst IP, Proto, L4 Src/Dst Port`) into a deterministic ephemeral **outer UDP Source Port** (`49152–65535` per RFC 7348 recommendation). Because the hash is deterministic per flow, all packets of TCP session X receive the **exact same** outer port—avoiding out-of-order delivery while spreading thousands of flows evenly!' },
      { term: 'ECMP & Port-Channel Hash Polarization', detail: 'Suppose Tier-1 (Distribution) and Tier-2 (Core) both configure identical `src-dst-mixed-ip-port` hashing with the **exact same default hash seed**. Every flow steered onto Tier-1 Link `0` shares the same modulo bucket, so Tier-2 hashes them ALL onto Tier-2 Link `0` again! Using **unique per-switch hash seeds** (auto-derived from chassis MAC/universal ID on IOS XE `platform load-balance` / `port-channel load-balance`) breaks polarization!' },
      { term: 'Symmetric Hashing vs Stateful Appliances', detail: 'Forward (`A→B`) and reverse (`B→A`) flows produce different inner hashes and therefore **different** outer UDP source ports—totally fine for stateless underlay routers! Only ensure stateful NGFWs reside *outside* the VXLAN fabric (behind Borders) or enable symmetric session inspection.' }
    ],
    architectureDetails: [
      'Critical Underlay Hashing Rule: Every underlay switch/router (including LACP EtherChannels!) MUST include **Layer 4 ports (`UDP source port`)** in its load-balance algorithm (`src-dst-mixed-ip-port`). If a single core switch falls back to `src-dst-ip` only, **100% of VXLAN-GPO traffic between two loopbacks locks onto one member link**!',
      'Per-Flow Packet Ordering Guarantee: Never use per-packet round-robin load sharing on an SD-Access underlay! Slight latency differences across parallel optics reorder TCP segments, collapsing throughput via duplicate ACKs.',
      'Precondition & Risk Warning: Changing `port-channel load-balance` or CEF hashing policy on a live core briefly shifts active flows onto new member links (possible minor 1-packet reorder jitter). Schedule during a low-traffic window when altering production spines.',
      'Deterministic Rollback: Record `show etherchannel load-balance` and `show interfaces <member> | include rate` across all parallel ECMP/LACP legs before tuning hash methods or enabling unique hash seeds.'
    ],
    cliConfigs: [
      {
        title: 'Underlay Core — Verify L4-Aware ECMP & Port-Channel Hashing (Simulated)',
        label: 'Hash Algorithm Audit',
        platform: 'Cisco Catalyst 9500 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Confirm load-balance includes Layer 4 ports (NOT src-dst-ip only!)
CORE-01# show etherchannel load-balance
EtherChannel Load-Balancing Configuration:
        Global: src-dst-mixed-ip-port
        IPv4:   src-dst-mixed-ip-port
        IPv6:   src-dst-mixed-ip-port

! Verify CEF universal algorithm uses unique switch-specific seed (anti-polarization)
CORE-01# show ip cef exact-route 192.0.2.11 192.0.2.21
192.0.2.11 -> 192.0.2.21 => IP adj out of TenGigabitEthernet1/0/1, addr 10.255.0.2

! Check member utilization balance across Port-Channel10
CORE-01# show interfaces port-channel 10 etherchannel | include 5 minute|Te1/0/`
      },
      {
        title: 'Underlay Core — Configure L4-Aware Hash & Unique Universal Seed (Simulated)',
        label: 'Fix IP-Only Polarization',
        platform: 'Cisco Catalyst 9500 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Ensure underlay distribution & core include L4 ports in hashing
CORE-01(config)# port-channel load-balance src-dst-mixed-ip-port
CORE-01(config)# ip cef load-sharing algorithm include-ports source destination

! Verify unique per-hop seed (modern Catalyst 9000 defaults to universal ID!)
CORE-01# show ip cef summary | include load-sharing
! (Verify "include-ports source destination" and unique hardware seed active)`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `show etherchannel load-balance` confirms `src-dst-mixed-ip-port` (Layer 4 aware), and parallel 10G/100G member links show balanced 5-minute utilization (e.g., within ±10–15% across normal enterprise flow counts) instead of one pegged link.',
    comparisonTable: {
      title: 'Underlay Hashing Configuration Impact on VXLAN-GPO',
      headers: ['Hash Mode on Underlay', 'Sees Outer UDP Src Port?', 'Load Distribution Across 4 Links', 'Verdict'],
      rows: [
        ['`src-dst-mac`', 'No', 'Terrible (all traffic pins to 1 link)', 'Broken for VXLAN'],
        ['`src-dst-ip`', 'No', 'Poor (only varies by Edge↔Border pair)', 'Frequent elephant pinning'],
        ['`src-dst-mixed-ip-port`', '**Yes** (reads entropy port!)', 'Excellent across thousands of flows', '**Recommended**'],
        ['Per-packet round-robin', 'N/A', 'Even, **but reorders TCP segments**', '**Forbidden**']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Single 10G/40G link inside a 4-member LACP bundle runs at 95% with output drops while the other 3 links stay below 5%',
        causes: ['Underlay switch uses `src-dst-ip` or `src-dst-mac` load balancing, ignoring the randomized VXLAN outer UDP source port.', 'Single huge backup flow (one inner 5-tuple) legitimately maps to one link (cannot split a single TCP flow cleanly without reordering).'],
        resolution: ['Run `show etherchannel load-balance` and `show interfaces <member> | include rate`.', 'If IP/MAC-only, switch to `src-dst-mixed-ip-port`; if one elephant flow dominates, tune QoS/backup pacing rather than per-packet hashing.']
      },
      {
        symptom: 'Tier-1 links balance evenly, yet Tier-2 core links only use 2 of 4 equal-cost paths consistently',
        causes: ['Classic **ECMP hash polarization**—identical hash polynomial and seed across consecutive switch layers.'],
        resolution: ['Verify `ip cef load-sharing algorithm include-ports` uses `universal` (unique chassis-derived seed) on both Tier-1 and Tier-2 switches.']
      }
    ],
    interviewQA: [
      { q: 'Why do underlay switches need Layer 4 port hashing (`src-dst-mixed-ip-port`) when carrying VXLAN-GPO?', a: 'B1-B2: Because every tunnel packet between two switches shares the same outer IP addresses and destination port `4789`; only the outer UDP source port changes per flow. Senior Detail: Per RFC 7348 §5, the encapsulating ASIC hashes the inner 5-tuple into the outer UDP ephemeral source port (`49152–65535`). If an underlay switch hashes only `src-dst-ip`, it collapses thousands of inner user flows onto a single ECMP or LACP member link.', difficulty: 'Senior' },
      { q: 'What is ECMP hash polarization and why does it hurt two-tier campus cores?', a: 'B1-B2: It happens when two layers of switches use the exact same math formula to pick links, accidentally pushing all traffic onto just a few paths. Senior Detail: If Distribution and Core share identical hash algorithms and seeds, traffic already filtered into bucket `k` on Tier-1 gets re-hashed straight into bucket `k` on Tier-2—leaving parallel Tier-2 links idle. Enabling unique per-switch seeds (`universal` CEF algorithm) de-correlates consecutive hops.', difficulty: 'Principal' },
      { q: 'Why can’t you use per-packet round-robin load balancing to fix one saturated link inside an SD-Access underlay?', a: 'B1-B2: Because packets in the same TCP connection can arrive out of order, slowing the connection down dramatically. Senior Detail: Tiny latency/queueing differences across parallel optics cause out-of-order TCP segment arrival—triggering triple-duplicate ACKs, false congestion backoff, and severe throughput collapse. Per-flow hashing preserves packet order within each inner flow.', difficulty: 'Senior' },
      { q: 'Why doesn’t a single `10G` backup TCP session get `40G` across four bundled `10G` links in SD-Access?', a: 'B1-B2: Because all packets in that single session share the exact same hash, so they all stick to one single link. Senior Detail: VXLAN entropy port is computed deterministically from the inner 5-tuple. A single TCP backup stream produces one fixed outer UDP source port and therefore traverses one `10G` member link—multi-stream backups or parallel TCP sockets are needed to stripe across all four legs.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Underlay ECMP & Polarization Verification Drill',
      objectives: ['Audit L4 hashing across Edge → Distribution → Core', 'Distinguish single-elephant flow from IP-only hash bug'],
      steps: [
        'Given 500 concurrent HTTPS flows between `FE-11` and `Border-21` pinning 100% to `Te1/0/1` in a 4-link bundle, list the exact command proving `src-dst-ip` is the culprit.',
        'Contrast the fix for (a) 500 flows pinning to 1 link vs (b) 1 single SMB backup flow pinning to 1 link.',
        'Explain why `universal` CEF hashing seeds eliminate two-tier polarization.'
      ]
    },
    references: [
      { label: 'RFC 7348 — VXLAN (Section 5: UDP Source Port Entropy)', url: REFS.rfc7348 },
      { label: 'Cisco SD-Access Solution Design Guide (CVD) — Underlay ECMP', url: REFS.sdaDesignGuide },
      { label: 'Catalyst 9300 UADP 2.0 Architecture White Paper', url: REFS.uadpWp }
    ]
  });

  // 18. MACsec (802.1AE) Combined with SD-Access VXLAN-GPO
  addTopic(cisco, CAT, SUB_VXLAN, {
    id: 'sda5c4-vxlan-macsec-8021ae-combined',
    title: 'MACsec (IEEE 802.1AE) Combined with SD-Access VXLAN-GPO: Underlay vs Endpoint Security',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Layer line-rate **IEEE 802.1AE MACsec** (`GCM-AES-128/256`) cleanly underneath SD-Access VXLAN-GPO—differentiating **switch-to-switch underlay MACsec** from **host-facing EAP-MKA MACsec**, exact overhead/MTU rules, and WAN/Metro-E carrier caveats.',
    tags: ['MACsec', '802.1AE', 'MKA', 'VXLAN-GPO', 'MTU', 'GCM-AES-256', 'Underlay Security', 'SD-Access'],
    overview: 'Remember a crucial security truth: **VXLAN-GPO provides ZERO encryption!** It encapsulates user payloads, tenant VNIs, and TrustSec SGTs in plaintext over the underlay. To defend against fiber taps, dark-fiber eavesdropping, or rogue closet plugs, enterprises combine SD-Access with **IEEE 802.1AE MACsec** (negotiated via **MKA**, IEEE 802.1X-2010) at wire rate in Catalyst 9000 silicon. Because MACsec encrypts **hop-by-hop at Layer 2**—*outside* the VXLAN-GPO + Outer IP header—every link between Edge, Distribution, Core, and Border enjoys full confidentiality and integrity with **zero performance loss** and zero interference with LISP/ECMP/QoS!',
    keyConcepts: [
      { term: 'Underlay Switch-to-Switch MACsec (Static PSK / MKA)', detail: 'Each point-to-point L3 underlay link runs **MKA** (pre-shared CKN/CAK keys rotated automatically via Catalyst Center or CLI). Hardware encrypts the entire outer IP + UDP `4789` + VXLAN-GPO (`SGT` + `VNI`!) + inner packet on egress and decrypts on the next switch hop—preserving full L3 routing, ECMP hashing, and DSCP queuing (when cleartext/outer DSCP configured) inside the core!' },
      { term: 'Endpoint / Host-Facing MACsec (EAP-MKA via ISE)', detail: 'Separate from the underlay! Secured workstations run **802.1X EAP-TLS**, deriving a dynamic MACsec key (`MSK → CAK`) with the Fabric Edge access port. The host link is encrypted from NIC to access port; the Edge decrypts it, applies SGT/SGACL, re-wraps in **VXLAN-GPO**, and sends it over **underlay MACsec** links—two independent hop-by-hop encryption layers.' },
      { term: 'Wire Overhead & Replay Protection (+32 Bytes)', detail: 'GCM-AES-128/256 with **8-byte SCI** adds **`32 bytes`** on the wire (`16 B` SecTAG + `16 B` ICV; `24 B` without SCI). Note: combined with `50 B` VXLAN-GPO IPv4 overhead, minimum wire frame for a `1500 B` inner IP packet is **`1600 bytes`** (`1604 B` w/ outer `802.1Q`)—well inside `system mtu 9100`, though lethal on unconfigured `1500 B` Metro-E links!' },
      { term: 'WAN / Carrier Metro-E MACsec Caveat', detail: 'Switch-to-switch MACsec requires **direct Layer 2 adjacency** (EtherType `0x88E5` / EAPOL `0x888E` transparency)! Standard carrier L3 MPLS/VRF WANs drop MACsec frames; for L3 transit between buildings/sites, use **WAN MACsec** (if carrier passes `0x888E`/`0x88E5` with `>= 1600 B` MTU) OR **IPsec** (`SD-Access IP Transit` / router VPN).' }
    ],
    architectureDetails: [
      'Why MACsec Beats IPsec Inside the Campus Underlay: MACsec runs natively at **full 10G/25G/40G/100G line rate** on Catalyst 9300/9500/9600 ports with **microsecond latency**, zero tunnel-interface sprawl, and zero ECMP degradation (cleartext Outer IP? Actually wait: *encrypted* payload after SecTAG hides outer IP from intermediate *passive taps*—each switch decrypts hop-by-hop to inspect outer IP, QoS, and ECMP normally!).',
      'TrustSec + MACsec Synergy (SGT Protection!): Without MACsec, an attacker tapping an underlay fiber reads every endpoint’s `SGT` and plaintext inner frame inside UDP `4789`. With underlay MACsec, both **VNI** and **SGT** are cryptographically authenticated via GCM ICV—blocking spoofed SGT injection!',
      'Precondition & Risk Warning: Check **license tier** (**Network Advantage** vs **DNA Advantage**) and **hardware SKU** (`C9200` vs `C9200L` vs `C9300` vs `C9300L`—some `-L` / Essentials SKUs lack MACsec 256-bit!). Enabling `macsec` in `must-secure` mode with mismatched CKN/CAK or carrier EAPOL blocking **drops the link immediately**!',
      'Deterministic Rollback: Deploy new MKA links initially in **`should-secure`** mode (verify `show macsec interface` + `show mka sessions` reach `Secured` cleanly before tightening to `must-secure`). Keep out-of-band console/management access available before activating `must-secure` remotely.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9300/9500 — Switch-to-Switch Underlay MACsec (`should-secure` → `must-secure`) (Simulated)',
        label: 'Underlay MACsec Config',
        platform: 'Cisco Catalyst 9300/9500 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Key chain using Type-6 encrypted CAK (never store plaintext keys in repos!)
key chain KC_FABRIC_MKA macsec
 key 01
  cryptographic-algorithm aes-256-cmac
  key-string 6 <REDACTED>

! MKA policy allowing GCM-AES-256 and cleartext QoS/bypass only if required
mka policy MKA_UNDERLAY_256
 macsec-cipher-suite gcm-aes-256
 key-server priority 10
 include-icv-indicator

interface TenGigabitEthernet1/1/1
 description Underlay link to CORE-01 (VXLAN-GPO + MACsec)
 no switchport
 mtu 9100
 ip mtu 9100
 mka policy MKA_UNDERLAY_256
 mka pre-shared-key key-chain KC_FABRIC_MKA
 macsec network-link
! Stage as should-secure first -> tighten to must-secure after validation!
 macsec`
      },
      {
        title: 'Verify MKA Session, Cipher Suite & ICV Integrity Counters (Simulated)',
        label: 'MACsec Health Audit',
        platform: 'Cisco Catalyst 9300/9500 (IOS XE 17.12.x) CLI (Simulated)',
        code: `FE-11# show mka sessions
Interface     Local-TxSCI       Policy-Name       Inherited   Key-Server   Status
----------------------------------------------------------------------------------
Te1/1/1       0050.56ab.0011/1  MKA_UNDERLAY_256  NO          NO           Secured

FE-11# show macsec interface TenGigabitEthernet1/1/1
MACsec is enabled
  Replay protect : enabled (window 0)
  Cipher         : GCM-AES-256
  Confidentiality Offset : 0
  Include SCI    : yes
  Transmit Secure Channel: Packets Encrypted 49201882
  Receive Secure Channel:  Packets Validated 51822901, Decrypted Error 0`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `show mka sessions` reports `Secured` with `GCM-AES-256`, `Packets Encrypted` / `Packets Validated` climb steadily, **`Decrypted Error 0`**, and `Include SCI: yes` confirms `+32 B` wire overhead (comfortably inside `mtu 9100`).',
    comparisonTable: {
      title: 'Security Layers in Cisco SD-Access Compared',
      headers: ['Layer / Mechanism', 'Encrypts Traffic?', 'Protects SGT/VNI?', 'MTU Impact', 'Line Rate?'],
      rows: [
        ['**VXLAN-GPO Alone**', '**No** (plaintext!)', 'No (readable on wire)', '`+50 B` IPv4 / `+70 B` IPv6', 'Yes'],
        ['**Underlay MACsec (802.1AE)**', '**Yes** (hop-by-hop L2)', '**Yes** (encrypted+ICV)', '`+32 B` wire (w/ SCI)', '**Yes** (up to 100G+)'],
        ['**Host-Facing MACsec (EAP-MKA)**', '**Yes** (NIC ↔ Edge port)', 'N/A (access edge)', '`+32 B` wire on host port', 'Yes (host NIC/port)'],
        ['**IPsec (Border / WAN Transit)**', '**Yes** (L3 end-to-end)', 'Yes (inside ESP)', '`~52–88 B` IP overhead', 'Platform-dependent']
      ]
    },
    troubleshooting: [
      {
        symptom: 'MKA session stays `Pending` or link drops immediately after enabling `macsec` over a leased dark-fiber / Metro-E link',
        causes: ['Carrier blocks EAPOL (`0x888E`) multicast destination `0180.c200.0003` needed for MKA key negotiation.', 'Mismatched `key-chain` CKN/CAK, cipher suite (`gcm-aes-128` vs `gcm-aes-256`), or `must-secure` blocking before MKA converged.'],
        resolution: ['Confirm carrier passes `0x888E` and `0x88E5` transparently with `>= 1604 B` L2 MTU.', 'Verify `show mka sessions interface <intf> detail` and temporarily fall back to `should-secure` ONLY if policy allows while correcting key/carrier rules.']
      },
      {
        symptom: 'Underlay routing passes fine over MACsec, yet jumbo SD-Access packets (`9100 B`) drop on one encrypted link',
        causes: ['Link L2 frame ceiling equals `9100` (leaving zero room for `+32 B` SecTAG+ICV) while peer sends full `9100`-byte IP payload!'],
        resolution: ['Confirm physical hardware max frame size (`9198` / `9216`) accommodates `9100 + 14 + 32 + 4 = 9150 B`—or set IP MTU slightly below L2 max (`9000`–`9100`).']
      }
    ],
    interviewQA: [
      { q: 'Does Cisco SD-Access VXLAN-GPO encrypt user data across the campus underlay by default?', a: 'B1-B2: No—VXLAN-GPO is pure encapsulation, not encryption. Everything inside it (including the SGT and payload) is plaintext unless you add MACsec or IPsec. Senior Detail: To protect against passive fiber tapping or rogue SGT spoofing, layer **IEEE 802.1AE MACsec** (`GCM-AES-256`) hop-by-hop across underlay switch links. Every switch decrypts/verifies ICV on ingress, routes/ECMPs/queues normally in hardware, and re-encrypts on egress.', difficulty: 'Senior' },
      { q: 'How many extra wire bytes does MACsec (802.1AE with SCI) add on top of SD-Access VXLAN-GPO?', a: 'B1-B2: 32 extra bytes on the wire (16-byte header + 16-byte integrity check). Senior Detail: Combined with a `1500 B` inner IP payload + `50 B` VXLAN-GPO IPv4 encap + `14 B` outer Eth + `4 B` FCS = **`1600 B` total wire frame** (`1604 B` with outer `802.1Q`). That makes `system mtu 9100` mandatory on encrypted campus underlays.', difficulty: 'Principal' },
      { q: 'What is the difference between underlay switch-to-switch MACsec and host-facing EAP-MKA MACsec?', a: 'B1-B2: Underlay MACsec protects links between switches; host-facing MACsec protects the cable between a user PC and the access switch port. Senior Detail: Underlay MACsec uses static MKA PSKs managed via Catalyst Center (`macsec network-link`). Host-facing MACsec derives dynamic keys per session from ISE 802.1X EAP-TLS (`MSK → CAK`). They operate independently—deploying both provides zero-gap hop-by-hop encryption from laptop NIC to campus Border.', difficulty: 'Senior' },
      { q: 'Why does MACsec break over a normal L3 MPLS WAN circuit between two campus buildings?', a: 'B1-B2: Because MACsec only works directly between two switches sharing a Layer 2 link—MPLS routers strip Layer 2 headers. Senior Detail: MKA negotiates over `EAPOL (0x888E)` and MACsec carries `SecTAG (0x88E5)` strictly on Ethernet Layer 2 hops. Across routed WAN/MPLS circuits where you lack Layer 2 transparency, switch to **IPsec** (e.g., SD-Access IP Transit or WAN router VPN) instead.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Underlay MACsec Readiness & MTU Audit',
      objectives: ['Differentiate hardware/license requirements for GCM-AES-256', 'Stage zero-downtime `should-secure` → `must-secure` rollout'],
      steps: [
        'Write a 4-step maintenance checklist to turn up `GCM-AES-256` MACsec on an existing live `Te1/1/1` SD-Access uplink without blackholing management access.',
        'Compute exact wire frame size for a `1500 B` inner IPv4 packet over `IPv6 Underlay + VXLAN-GPO + outer 802.1Q + MACsec w/ SCI + FCS`.',
        'Explain why `C9300` MACsec `must-secure` fails over a Metro-E carrier that strips `0180.c200.0003` frames.'
      ]
    },
    references: [
      { label: 'Catalyst 9300 IOS XE 17.12 MACsec Configuration Guide', url: REFS.c9300Macsec1712 },
      { label: 'Cisco SD-Access Solution Design Guide (CVD) — Security & MACsec', url: REFS.sdaDesignGuide },
      { label: 'RFC 7348 — VXLAN', url: REFS.rfc7348 }
    ]
  });

  // 19. Capture & Wireshark Analysis of VXLAN-GPO + LISP Packets
  addTopic(cisco, CAT, SUB_VXLAN, {
    id: 'sda5c4-vxlan-wireshark-pcap-analysis',
    title: 'Capture & Wireshark Analysis of VXLAN-GPO + LISP Packets (EPC, Display Filters & Header Decoding)',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Capture live SD-Access control-plane (`TCP/UDP 4342`) and data-plane (`UDP 4789`) traffic safely on Catalyst 9000 switches using **Embedded Packet Capture (EPC)**, and dissect exact `VNI`, `SGT`, `G-bit`, `LISP` messages, and inner payload anomalies with surgical Wireshark display filters.',
    tags: ['Wireshark', 'PCAP', 'EPC', 'Display Filter', 'VXLAN-GPO', 'LISP', 'UDP 4789', 'UDP 4342'],
    overview: 'When CLI counters contradict user tickets ("ISE says `SGT 4`, CP says `RLOC 192.0.2.12`, yet pings still die!"), **packets never lie**. Modern Catalyst 9000 switches let you capture both underlay control plane and VXLAN-GPO data plane directly onboard with **Embedded Packet Capture (`monitor capture`)**—exporting a `.pcap` file straight to Wireshark with zero external taps! Knowing exact **Wireshark display filters** (`vxlan.flags.gbp`, `vxlan.vni`, `lisp.type`, `ip.src` inside outer vs inner IP!) turns a chaotic 200 MB trace into root-cause clarity in under 30 seconds.',
    keyConcepts: [
      { term: 'Double-IP Filter Gotcha in Wireshark (`ip.addr` Matches Both!)', detail: 'In an encapsulated VXLAN-GPO frame, Wireshark dissects **two IP headers** (Outer RLOC IP + Inner Endpoint IP). A simple filter like `ip.addr == 10.10.20.15` works fine for inner hosts, while `udp.port == 4789` isolates VXLAN-GPO—AND `vxlan.vni == 4099` isolates one specific Virtual Network immediately!' },
      { term: 'Essential VXLAN-GPO Wireshark Filters', detail: 'Verify GPO flag set: `vxlan.flags.gbp == 1` (Byte 0 `0x88`). Verify SGT value: `vxlan.group_policy == 4` (check exact field name in your Wireshark version—older builds show `vxlan.gbp`!). Isolate `SGT 0` bugs: `vxlan.vni == 4099 && vxlan.group_policy == 0`. Check inner TCP resets: `vxlan && tcp.flags.reset == 1`.' },
      { term: 'Essential LISP Control-Plane Wireshark Filters', detail: 'Isolate all LISP control traffic: `lisp` (or `tcp.port == 4342 || udp.port == 4342`). Filter specific message types: `lisp.type == 1` (Map-Request), `lisp.type == 2` (Map-Reply), `lisp.type == 3` (Map-Register), `lisp.type == 4` (Map-Notify), `lisp.type == 8` (ECM). Catch negative replies quickly: `lisp.type == 2 && lisp.record.count > 0 && lisp.locator.count == 0`.' },
      { term: 'Catalyst 9000 EPC Rate & Direction Limits', detail: 'Always apply a **strict IP/port ACL filter** to `monitor capture` and set a **buffer size limit** (`buffer size 100`, linear mode—NOT circular unless intentionally chasing rare drops!) and **stop the capture promptly**. Remember: ASIC-forwarded packets on some platforms capture cleanly in the `IN`/`OUT` directions only—verify `control-plane` vs `interface both`!' }
    ],
    architectureDetails: [
      'MACsec Blindness Caveat: If underlay MACsec is enabled on `Te1/1/1`, an external passive fiber tap sees only **encrypted `0x88E5` ciphertext**! Run **onboard EPC** on the Catalyst 9000 CPU/ASIC interface (post-decrypt / pre-encrypt) to inspect readable VXLAN-GPO headers.',
      'Checking DSCP & Fragmentation Visually: Expand **Outer IPv4** header to confirm `Differentiated Services Field: CS6/EF/AF41` (matches inner!) and `Flags: Don’t fragment (DF=1)`. Expand **Inner TCP** to spot `TCP Retransmission` or large `TLS ServerHello` stops (classic PMTUD blackhole!).',
      'Precondition & Risk Warning: Unfiltered `monitor capture` on a busy 10G/40G Fabric Border uplink copies gigabytes of packets through CPU buffer memory—degrading switch control plane! Always attach an ACL filter (`match ipv4 ...`) and explicit duration (`limit duration 30`).',
      'Deterministic Rollback: Stop and clean up temporary captures immediately via `monitor capture CAP_SDA stop` and `no monitor capture CAP_SDA`, and delete large temporary `.pcap` files from `flash:` so IOS XE upgrades retain free disk space.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9300 — Production-Safe Onboard EPC Capture of VXLAN-GPO & LISP (Simulated)',
        label: 'Safe EPC Capture',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Strictly scope EPC capture with an ACL (UDP 4789 + TCP/UDP 4342 between loopbacks)
FE-11# monitor capture CAP_SDA clear
FE-11# monitor capture CAP_SDA interface TenGigabitEthernet1/1/1 both
FE-11# monitor capture CAP_SDA match ipv4 host 192.0.2.11 host 192.0.2.12
FE-11# monitor capture CAP_SDA buffer size 50
FE-11# monitor capture CAP_SDA limit duration 30 packet-len 128
FE-11# monitor capture CAP_SDA file location flash:sda_tshoot.pcap
FE-11# monitor capture CAP_SDA start

! After 30 seconds, verify, stop, and inspect summary before exporting
FE-11# show monitor capture CAP_SDA buffer brief
FE-11# monitor capture CAP_SDA stop
FE-11# no monitor capture CAP_SDA`
      },
      {
        title: 'Wireshark Display Filters Reference Cheat Sheet (Simulated)',
        label: 'Wireshark Filter Set',
        platform: 'Wireshark 4.x Display Filters (Simulated)',
        code: `# 1. All VXLAN-GPO traffic inside CORP_VN (VNI 4099)
vxlan.vni == 4099

# 2. Catch packets arriving with SGT=0 (Unknown) — TrustSec stripping / ISE miss
vxlan.flags.gbp == 1 && vxlan.vni == 4099 && vxlan.gbp == 0

# 3. Specific endpoint inside VXLAN-GPO experiencing TCP resets
vxlan && ip.addr == 10.10.20.15 && tcp.flags.reset == 1

# 4. LISP Map-Register / Map-Notify / Pub-Sub (port 4342)
tcp.port == 4342 || udp.port == 4342

# 5. Filter LISP Negative Map-Replies (Locator Count == 0)
lisp.type == 2 && lisp.locator.count == 0

# 6. Underlay ICMP Fragmentation Needed / IPv6 Packet Too Big (PMTUD triage!)
(icmp.type == 3 && icmp.code == 4) || icmpv6.type == 2`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. EPC writes a bounded 30-second trace (`flash:sda_tshoot.pcap`, `packet-len 128` capturing outer + VXLAN-GPO + inner IP/TCP headers without storing bulk payloads), and Wireshark display filters cleanly isolate `VNI 4099`, `SGT`, `lisp.type`, and PMTUD ICMP errors.',
    comparisonTable: {
      title: 'Quick Packet Capture Field Checklist (What to Inspect First)',
      headers: ['Protocol Layer', 'Field to Check', 'Healthy Value', 'Failure Clue'],
      rows: [
        ['**Outer IPv4/IPv6**', '`Src / Dst IP`, `DSCP`, `DF`', 'RLOCs, copied DSCP, `DF=1`', 'DSCP `0` (QoS dropped) or wrong RLOC'],
        ['**Outer UDP**', '`Src Port / Dst Port`', 'Hashed ephemeral → `4789`', 'Static Src Port = broken ECMP entropy'],
        ['**VXLAN-GPO**', '`Flags`, `GBP/SGT`, `VNI`', '`0x88`, expected SGT, IID', '`0x08` or `SGT 0` = stripped/missing tag'],
        ['**Inner Packet**', '`IP`, `TCP`, `ICMP`', 'Clean SYN→SYN-ACK→data', 'Stall after `ClientHello` = PMTUD issue'],
        ['**LISP (4342)**', '`Type`, `Locator Count`', 'Type `3/4` or `1/2`, Loc `>=1`', '`Loc=0` = Negative Reply (`drop`/native)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'External passive fiber tap captures unreadable `EtherType 0x88E5` packets instead of VXLAN-GPO',
        causes: ['Underlay switch-to-switch **MACsec (802.1AE)** is encrypting the wire hop-by-hop.'],
        resolution: ['Use onboard **Catalyst 9000 EPC (`monitor capture`)** on the switch interface/control-plane (post-decrypt / pre-encrypt) instead of a passive physical splitter tap.']
      },
      {
        symptom: 'EPC buffer fills up in 0.5 seconds and misses the actual test ping',
        causes: ['Capture lacks a `match` ACL filter and runs in `linear` mode across a busy 10G/40G uplink.'],
        resolution: ['Always narrow `match ipv4 host <RLOC-A> host <RLOC-B>` (or `packet-len 128` to capture headers only) and start right before reproducing the issue.']
      }
    ],
    interviewQA: [
      { q: 'Why do engineers set `packet-len 128` when running onboard EPC captures for VXLAN-GPO troubleshooting?', a: 'B1-B2: It saves only the packet headers, so the capture buffer lasts much longer and stays small and safe for privacy. Senior Detail: Outer Eth (`14 B`) + Outer IPv4 (`20 B`) + UDP (`8 B`) + VXLAN-GPO (`8 B`) + Inner Eth (`14 B`) + Inner IPv4 (`20 B`) + Inner TCP (`20 B`) totals **`104 bytes`** (`124 bytes` for IPv6 underlay). Capturing `128–160 bytes` preserves every single routing, VNI, SGT, QoS, and TCP flag while avoiding bulk payload bloat and protecting sensitive user data.', difficulty: 'Senior' },
      { q: 'How do you spot a TrustSec SGT-stripping firewall inside Wireshark in 5 seconds?', a: 'B1-B2: Filter for `vxlan.vni == <id>` and check whether the `G-bit` is missing or the Group Policy ID turned into `0`. Senior Detail: Compare the **egress** pcap leaving `FE-11` (`Flags 0x88`, `GBP=4`) against the **ingress** pcap arriving at `FE-12` (`Flags 0x08` or `GBP=0`). That side-by-side header diff proves immediately that an intermediate security box normalized or wiped the VXLAN-GPO header.', difficulty: 'Principal' },
      { q: 'What happens to a passive optical fiber tap if MACsec is enabled on your SD-Access underlay?', a: 'B1-B2: The tap only captures encrypted gibberish—you cannot read IP, VXLAN, or SGT fields. Senior Detail: MACsec encrypts everything after `SecTAG (0x88E5)` hop-by-hop on the wire. Engineers must pivot to **onboard Catalyst 9000 EPC** (or SPAN after decryption) to inspect plaintext VXLAN-GPO and LISP headers.', difficulty: 'Senior' },
      { q: 'Why should you always clean up `.pcap` files from `flash:` after finishing a Catalyst 9000 EPC capture?', a: 'B1-B2: Large capture files fill up switch storage and can block software upgrades later. Senior Detail: Catalyst 9300/9500 `flash:` partitions hold active IOS XE install images and rollback bundles; leaving multi-hundred-MB pcaps behind triggers `Insufficient space` failures during Catalyst Center SWIM upgrade waves.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Build a Surgical EPC + Wireshark Triage Kit',
      objectives: ['Size header-only `packet-len` for IPv4 & IPv6 underlays', 'Write exact Wireshark filters for 4 SD-Access incident types'],
      steps: [
        'Calculate minimum `packet-len` to capture through the **inner TCP header** (20B) over: (a) IPv4 underlay, (b) IPv6 underlay.',
        'Draft exact Wireshark display filters for: (1) `SGT 0` in `VNI 4100`, (2) `LISP Map-Notify`, (3) `ICMPv6 Packet Too Big`, (4) `TCP RST` inside `VNI 4099`.',
        'Explain why `no monitor capture` and `delete flash:sda_tshoot.pcap` belong at the end of every troubleshooting SOP.'
      ]
    },
    references: [
      { label: 'Wireshark Display Filter Reference — VXLAN', url: REFS.wsVxlan },
      { label: 'Wireshark Display Filter Reference — LISP', url: REFS.wsLisp },
      { label: 'Catalyst 9300 IOS XE 17.12 System Management / EPC Guide', url: REFS.c9300SysMgmt1712 }
    ]
  });

  // 20. Data Plane Verification & Drop Counters (`show platform hardware fed`, CEF/VXLAN counters)
  addTopic(cisco, CAT, SUB_VXLAN, {
    id: 'sda5c4-vxlan-dataplane-drop-counters',
    title: 'SD-Access Data Plane Verification & Drop Counters (`show platform hardware fed`, CEF & VXLAN)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Isolate silent ASIC drops that never appear in interface `show interfaces` counters—walking **CEF adjacencies**, **FED VXLAN/LISP software objects**, **ASIC exception drop counters**, and **SGACL hit/drop telemetry** on Catalyst 9000 switches.',
    tags: ['FED', 'Drop Counters', 'CEF', 'VXLAN-GPO', 'SGACL', 'Catalyst 9000', 'ASIC', 'Troubleshooting'],
    overview: 'One of the most frustrating enterprise outages is: `show interfaces` shows **`0 input errors, 0 output drops`**, `show lisp` shows **`complete`**, yet packets vanish inside the switch! Why? Because modern Catalyst 9000 ASICs discard packets internally for **policy/header/lookup reasons** (`SGACL deny`, `LISP negative drop`, `MTU exceeded`, `TTL=0`, `RPF check fail`, `missing adjacency`, `non-existent VNI`)—incrementing **internal FED exception drop counters** instead of interface error counters. Knowing how to read **`show platform hardware fed switch active fwd-asic drops exceptions`** turns blind guessing into exact surgical root cause.',
    keyConcepts: [
      { term: 'Three-Layer Data-Plane Truth (CEF → FED Software → ASIC)', detail: 'Walk downward systematically: **(1) Control/CEF**: `show ip cef vrf CORP_VN 10.10.30.44` proves the switch *intends* to encapsulate toward `192.0.2.12`; **(2) FED Software (`show platform software fed`)**: proves IOS XE programmed the tunnel/SGT/adjacency into the forwarding daemon; **(3) FED Hardware (`show platform hardware fed`)**: proves the **physical ASIC** forwards or reveals the exact **drop-reason counter**!' },
      { term: 'Reading `fwd-asic drops exceptions` Safely (Delta Method!)', detail: 'Drop counters are **cumulative since boot**—seeing `48,291` drops next to `TTL Expired` might be from last year! Never clear global counters casually; capture **Snapshot A**, reproduce 20 failed pings, capture **Snapshot B**, and look strictly at **which exact counter incremented by ~20**!' },
      { term: 'Common SD-Access ASIC Drop Signatures', detail: '**`SecurityAclDrop` / `EgressSgaclDrop`**: TrustSec SGACL or dACL deny! **`Ipv4MtuExceeded`**: Outer VXLAN packet exceeded underlay MTU with `DF=1`! **`LispDrop` / `DropAdj`**: Negative Map-Reply `drop` or unresolved glean! **`IpTtlExpired`**: Routing loop (e.g., missing covering `/24` negative drop between Edge & Border)! **`RpfFail`**: Asymmetric/spoofed IP check!' },
      { term: 'SGACL Enforcement & Logging Verification', detail: 'When `EgressSgaclDrop` increments, correlate immediately with **`show cts role-based counters`** (`from SGT → to SGT` denied count!) to prove which exact TrustSec matrix cell blocked the traffic.' }
    ],
    architectureDetails: [
      'StackWise Member Targeting: On a Catalyst 9300/9200 stack, always inspect **`active`** vs the **specific member switch number** (`switch 2`) where the user port or uplink physically terminates! Checking `active` alone misses drops happening on member `2`’s local ASIC.',
      'Packet Trace Onboard (`show platform packet-trace` / `fed`): Newer IOS XE 17.x releases include hardware-assisted forwarding trace / exception stats and `show ip cef exact-route` to pinpoint the exact adjacency and egress port without disrupting live traffic.',
      'Precondition & Risk Warning: Avoid running `clear platform hardware fed ...` in production if other engineers or TAC cases rely on baseline historical boot counters—always take **A/B delta snapshots** instead!',
      'Deterministic Rollback: After confirming the exact dropping layer (e.g., `SGACL`, `MTU`, `CEF`), change only that single offending object (update matrix cell in ISE, raise MTU, or fix LISP registration) and re-run the **exact same 20-ping delta test** proving `+0` new drops.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9300 — 3-Layer Data Plane Audit (CEF → FED → ASIC Drops) (Simulated)',
        label: 'CEF & FED Drop Audit',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! 1. CEF intent: confirm VRF route resolves to LISP/VXLAN next-hop
FE-11# show ip cef vrf CORP_VN 10.10.30.44/32 detail
10.10.30.44/32, epoch 0, flags [rib defined all labels]
  recursive via 192.0.2.12
    attached to Loopback0 / VXLAN-GPO VNI 4099

! 2. Inspect non-zero ASIC exception drop counters (Snapshot A -> repro -> Snapshot B!)
FE-11# show platform hardware fed switch active fwd-asic drops exceptions | exclude " 0$"
ASIC-0 Exception Drops:
  I_IPV4_TTL_EXPIRED            : 14
  I_LISP_DROP                   : 0
  I_MTU_EXCEEDED                : 20     ! <-- Delta jumped +20 during df-bit test!
  E_SGACL_DENY                  : 412    ! <-- Watch delta during app test!`
      },
      {
        title: 'Correlate SGACL Drops & Check Packet Counts per SGT Cell (Simulated)',
        label: 'TrustSec SGACL Counter Check',
        platform: 'Cisco Catalyst 9300 (IOS XE 17.12.x) CLI (Simulated)',
        code: `! Pinpoint exact (Src SGT -> Dst SGT) TrustSec matrix cell dropping packets
FE-11# show cts role-based counters from 4 to 10
Role-based IPv4 counters
From    To      SW-Denied    HW-Denied    SW-Permitted   HW-Permitted
*       *       0            0            0              0
4       10      0            412          0              18902

! Inspect active SGACL rules loaded for cell (4 -> 10)
FE-11# show cts role-based permissions from 4 to 10
IPv4 Role-based permissions from group 4:Employees to group 10:Servers:
  PERMIT_HTTPS_443 (active)
  ! (Any port other than TCP/443 hits implicit/explicit deny -> HW-Denied +1!)

! Remember to check member switch # where port lives on stacks!
FE-11# show platform hardware fed switch 2 fwd-asic drops exceptions | exclude " 0$"`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. CEF confirms VRF `CORP_VN` points via `VXLAN-GPO VNI 4099` toward `192.0.2.12`. Running a 20-packet A/B delta test isolates exact incrementing counters (`I_MTU_EXCEEDED +20` for oversized DF-bit frames or `E_SGACL_DENY +412` correlated directly with TrustSec cell `4 → 10 HW-Denied`).',
    comparisonTable: {
      title: 'Catalyst 9000 FED Drop Counter → Root Cause Lookup',
      headers: ['FED Exception / Counter', 'Immediate Meaning', 'Next Exact Action'],
      rows: [
        ['`I_MTU_EXCEEDED`', 'Packet exceeded egress MTU w/ `DF=1`', 'Check `show interfaces MTU` & `df-bit` test'],
        ['`E_SGACL_DENY` / `I_SGACL_DENY`', 'Blocked by TrustSec SGACL matrix', 'Run `show cts role-based counters from X to Y`'],
        ['`I_LISP_DROP`', 'LISP Negative `drop` or missing binding', 'Check `show lisp instance-id X ipv4 map-cache`'],
        ['`I_IPV4_TTL_EXPIRED`', 'Routing loop (e.g., Edge↔Border bounce)', 'Check covering `/24` negative drop & traceroute'],
        ['`RPF_FAIL` / `I_SIP_ZERO`', 'Spoofed / asymmetric source IP check', 'Inspect port security / VRF handoff symmetry']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Interface shows `0 errors, 0 drops` and `show lisp` looks completely valid, yet an application cannot pass a single packet',
        causes: ['Silent hardware drop inside ASIC (`E_SGACL_DENY`, `I_MTU_EXCEEDED`, or `I_LISP_DROP`) that never increments physical interface error counters.'],
        resolution: ['Execute the 20-packet A/B delta test on `show platform hardware fed switch <member> fwd-asic drops exceptions` to pinpoint the exact dropping reason inside one minute.']
      },
      {
        symptom: 'Engineer inspects `fwd-asic drops` on `switch active` of a 4-switch C9300 stack and sees zero incrementing drops while user on `Gi2/0/14` fails',
        causes: ['Packets dropped locally inside **member switch 2’s** ASIC—never crossing StackWise to `switch active`!'],
        resolution: ['Re-run `show platform hardware fed switch 2 fwd-asic drops exceptions` targeting the exact physical stack member hosting the user port and uplink.']
      }
    ],
    interviewQA: [
      { q: 'Why can a packet disappear completely inside a Catalyst 9300 even when `show interfaces` shows zero errors and zero drops?', a: 'B1-B2: Because interface counters only catch cable/queue errors—they do not show security, MTU, loop, or lookup drops performed silently inside the ASIC. Senior Detail: Logic drops like `E_SGACL_DENY`, `I_MTU_EXCEEDED`, `I_LISP_DROP`, and `I_IPV4_TTL_EXPIRED` occur cleanly inside the UADP forwarding pipeline and appear exclusively in `show platform hardware fed switch <num> fwd-asic drops exceptions` (and `show cts role-based counters`).', difficulty: 'Principal' },
      { q: 'What is the safest way to read cumulative `fwd-asic drops` counters during a live incident?', a: 'B1-B2: Take a "before" snapshot, reproduce the issue with a known number of test pings, and take an "after" snapshot to see which exact counter jumped. Senior Detail: Clearing global hardware counters in production destroys historical evidence for concurrent tickets and TAC investigations. Using an **A/B delta snapshot** cleanly separates ancient boot-time noise (`TTL_EXPIRED: 14`) from the exact active drop cause (`+20`).', difficulty: 'Senior' },
      { q: 'How do you confirm whether a packet drop was caused by a TrustSec SGACL rather than a broken VXLAN tunnel?', a: 'B1-B2: Check `show cts role-based counters from <src-SGT> to <dst-SGT>` and see if `HW-Denied` is climbing. Senior Detail: Pair `E_SGACL_DENY` in FED drops with `show cts role-based permissions from X to Y` to identify the exact blocked cell and rule—remembering SGACLs are stateless, so check both `X → Y` AND `Y → X` directions.', difficulty: 'Senior' },
      { q: 'Why must you specify `switch <member>` instead of always typing `switch active` on a Catalyst 9300 stack?', a: 'B1-B2: Because each physical switch in the stack has its own ASIC chip that counts its own drops. Senior Detail: Traffic entering `Gi2/0/14` and exiting `Te2/1/1` (or dropped on ingress at member 2) hits **member 2’s local UADP ASIC** exclusively—`switch active` counters stay completely flat for those drops!', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Run a Complete 3-Layer Data-Plane Delta Isolation',
      objectives: ['Differentiate CEF vs FED software vs FED hardware drops', 'Correlate ASIC `E_SGACL_DENY` with exact TrustSec matrix cells'],
      steps: [
        'Given `I_MTU_EXCEEDED` jumps `+5` during a 5-packet `df-bit` test, write the next 2 verification commands confirming the exact choking hop.',
        'Explain why clearing FED drop counters before a P1 bridge call is discouraged compared to taking an A/B delta snapshot.',
        'Outline the full end-to-end verification sequence from **LISP Control Plane** (`session` → `site` → `map-cache`) straight through **VXLAN-GPO Data Plane** (`CEF` → `FED` → `SGACL` → `EPC`).'
      ]
    },
    references: [
      { label: 'Catalyst 9300 UADP 2.0 Architecture White Paper', url: REFS.uadpWp },
      { label: 'Cisco SD-Access Segmentation Design Guide (CVD)', url: REFS.sdaSegGuide },
      { label: 'Catalyst 9300 IOS XE 17.12 LISP Configuration Guide', url: REFS.c9300Lisp1712 },
      { label: 'Catalyst 9300 IOS XE 17.12 System Management Guide', url: REFS.c9300SysMgmt1712 }
    ]
  });

})();
