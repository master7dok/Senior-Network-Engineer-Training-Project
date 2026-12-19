/**
 * Batch 5C.4 Cisco SD-Access Enterprise Fabric Masterclass — Policy Plane & Border/Fusion (20 Topics):
 * - Subcategory 1: sda-policy-vn-sgt-ise (10 topics: sda5c4-policy-*)
 * - Subcategory 2: sda-border-fusion-shared (10 topics: sda5c4-border-*)
 *
 * Governance notes:
 * - All CLI outputs, counters, JSON payloads, and packet traces are marked Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 synthetic ranges only.
 * - Zero employer info, zero real secrets, zero credentials.
 * - Distinct IDs from Batch 5C.1 (trustsec-*) and existing fabric topics.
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
    icon: '🏗️',
    summary: 'Principal-level Cisco SD-Access engineering: Catalyst Center & ISE TrustSec policy plane, VN/SGT macro- and micro-segmentation, border/fusion routing, shared services, multi-site transit, DC/SD-WAN integration, and production troubleshooting.'
  };

  const SUB_POLICY = {
    id: 'sda-policy-vn-sgt-ise',
    name: 'Policy Plane: VN, SGT, ISE pxGrid & TrustSec Enforcement',
    summary: 'Catalyst Center–ISE pxGrid/ERS sync, fabric auth templates, VXLAN-GPO vs SXP boundaries, egress SGACL enforcement, unknown-SGT fallback, VN+SGT patterns, IP-SGT precedence, phased matrix rollout, Catalyst 9000 TCAM scale, cross-domain NGFW consistency, and troubleshooting.'
  };

  const SUB_BORDER = {
    id: 'sda-border-fusion-shared',
    name: 'Border Nodes, Fusion Routing, Shared Services & Transit',
    summary: 'Internal/External/Anywhere border semantics, automated vs manual L3 hand-off, fusion router vs firewall, shared services VRF leaking, dual-border ECMP asymmetry, summarization & route-maps, IP vs SD-Access transit, ACI/EVPN & SD-WAN integration, and border troubleshooting.'
  };

  const REFS = {
    sdaDesign: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html',
    sdaDeploy: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-deployment-guide.html',
    sdaSeg: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-segmentation-design-guide.html',
    catcAdmin: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/admin_guide/b_cisco_catalyst_center_admin_guide_2_3_7.html',
    catcSeg: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_2_3_7_ug/b_cisco_catalyst_center_2_3_7_ug_chapter_01000.html',
    isePxgrid: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_pxgrid.html',
    iseTrustsec: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_trustsec.html',
    iosxeCts: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sec/b_1712_sec_9300_cg/cisco_trustsec.html',
    iosxeLisp: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/lisp/b_1712_lisp_9300_cg.html',
    rfc6830: 'https://www.rfc-editor.org/rfc/rfc6830',
    rfc7348: 'https://www.rfc-editor.org/rfc/rfc7348',
    rfc9300: 'https://www.rfc-editor.org/rfc/rfc9300',
    rfc9301: 'https://www.rfc-editor.org/rfc/rfc9301',
    rfc8910: 'https://www.rfc-editor.org/rfc/rfc8910',
    sxpDraft: 'https://www.rfc-editor.org/rfc/rfc7348',
    fmcSxp: 'https://www.cisco.com/c/en/us/td/docs/security/firepower/740/configuration/guide/fpmc-config-guide-v74/cisco_trustsec_integration.html',
    panIse: 'https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/user-id/map-ip-addresses-to-users/configure-user-id-to-monitor-syslog-senders-for-user-mapping'
  };

  // =========================================================================
  // SUBCATEGORY 1: sda-policy-vn-sgt-ise (10 Topics)
  // =========================================================================

  // 1. Catalyst Center + Cisco ISE pxGrid & TrustSec Synchronization Lifecycle
  addTopic(cisco, CAT, SUB_POLICY, {
    id: 'sda5c4-policy-ise-pxgrid-sync',
    title: 'Catalyst Center + Cisco ISE pxGrid & TrustSec Synchronization Lifecycle',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect resilient control-plane synchronization between Cisco Catalyst Center and Cisco ISE across ERS REST APIs, pxGrid 2.0 WebSockets, RADIUS/CoA, and Group-Based Policy (GBP) provisioning so Virtual Networks, Scalable Groups, and SGACLs stay strictly consistent.',
    tags: ['SD-Access', 'Catalyst Center', 'Cisco ISE', 'pxGrid', 'ERS', 'TrustSec', 'Sync'],
    overview: 'In Cisco SD-Access, **Cisco ISE is the policy author and runtime Identity/TrustSec engine**, while **Cisco Catalyst Center is the fabric orchestrator**. They communicate over **two distinct control channels**: (1) **ERS (External RESTful Services, TCP 9060)** for CRUD operations on Security Groups (SGTs), SGACLs, Policy Matrix cells, and Network Devices, and (2) **pxGrid 2.0 (TCP 8910, STOMP over WebSockets + REST)** for real-time session events, SGT/SGACL change notifications, and telemetry streaming to Assurance. Breaking either channel causes silent policy drift—fabric switches can enforce stale rules even while the Catalyst Center UI appears healthy.',
    keyConcepts: [
      { term: 'Dual-Channel Authority (ERS vs pxGrid 2.0)', detail: 'ERS (TCP 9060) executes synchronous API pushes/pulls between Catalyst Center and the ISE Primary Administration Node (PAN). pxGrid 2.0 (TCP 8910) delivers asynchronous pub/sub notifications (`com.cisco.ise.config.trustsec`, `com.cisco.ise.session`) from the ISE pxGrid/MnT nodes to Catalyst Center. Certificate trust (SAN/EKU matching FQDN) is mandatory for both.' },
      { term: 'Authoritative Source & Ownership Rules', detail: 'In Cisco SD-Access, **ISE owns SGT definitions, SGACLs, and the TrustSec Matrix**. Catalyst Center pushes Group-Based Access Control (GBAC) edits via ERS into ISE, waits for ISE commit, then receives the updated generation ID over pxGrid/ERS before deploying fabric-level changes. Direct out-of-band edits in ISE without syncing back create reconciliation conflicts.' },
      { term: 'Group-Based Policy (GBP) Distribution vs RADIUS Download', detail: 'Virtual Networks (VNs) and IP-Pool-to-VN bindings are pushed by Catalyst Center via NETCONF/CLI to fabric nodes. Conversely, **SGTs, SGACLs, and Environment Data** are pulled directly by Fabric Edge/Border nodes from **ISE PSNs over RADIUS (UDP 1812/1813 + CoA UDP 1700)** using PAC/shared-secret authenticated CTS downloads—NOT via Catalyst Center!' }
    ],
    architectureDetails: [
      'Certificate Lifecycle Pitfall: pxGrid 2.0 uses mutual TLS (mTLS) or certificate + client credentials on TCP 8910. Both Catalyst Center and ISE pxGrid node certificates require the `Client Authentication` and `Server Authentication` Extended Key Usage (EKU) flags plus matching FQDN/SAN entries. Expired CA chains silently break real-time matrix sync.',
      'Deployment Topology: Always dedicate at least two ISE pxGrid personas (Active + Standby) in distributed deployments (`>= 5,000` endpoints) and ensure firewalls allow TCP 8910 (pxGrid 2.0), TCP 9060 (ERS), TCP 443 (OpenAPI), UDP 1812/1813 (RADIUS), and UDP 1700 (CoA) bidirectionally across Catalyst Center VIPs, PANs, and fabric nodes.',
      'Precondition & Risk Warning: Never toggle "Force Resync" or regenerate the Catalyst Center–ISE pxGrid certificate during peak authentication hours; tearing down the pxGrid session briefly suspends Endpoint Analytics ingestion, Assurance identity context, and TrustSec delta propagation.',
      'Deterministic Rollback: Export ISE TrustSec configuration (SGTs/SGACLs/Matrix JSON backup) and record the current `cts environment-data` generation ID and Catalyst Center ISE integration status before renewing certificates or migrating PAN/pxGrid personas; restore previous cert trust chain if `ACTIVE` state fails to return within 5 minutes.'
    ],
    cliConfigs: [
      {
        title: 'Fabric Edge (IOS XE 17.12) — Verify ISE TrustSec Environment Data & CoA Readiness (Simulated)',
        platform: 'Cisco Catalyst 9300 Fabric Edge (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show cts environment-data
! Expected excerpt:
!   CTS Environment Data
!   ====================
!   Current state = COMPLETE
!   Last status = Successful
!   Local Device SGT:
!     SGT tag = 2:TrustSec_Devices
!   Security Group Name Table:
!     0-01:Unknown   2-01:TrustSec_Devices   4-01:Employees   10-01:Contractors
!   Environment Data Lifetime = 86400 secs
!   Last update time = 09:14:22 UTC Sat Dec 19 2026

show cts refresh stats
show cts role-based permissions
show aaa servers | include RADIUS|192.0.2.`
      },
      {
        title: 'Catalyst Center ERS / pxGrid Integration Verification Check (Simulated cURL)',
        platform: 'Linux Admin Jump Host (Simulated — RFC 5737 IPs)',
        code: `# Simulated evidence (Device tested: 0) — uses RFC 5737 docs IPs & placeholder token
# 1. Verify TCP reachability to ISE PAN (ERS 9060) and pxGrid node (8910)
nc -vz 192.0.2.10 9060   # Connection to 192.0.2.10 9060 port [tcp/*] succeeded!
nc -vz 192.0.2.11 8910   # Connection to 192.0.2.11 8910 port [tcp/*] succeeded!

# 2. Validate ISE TrustSec Security Groups via ERS OpenAPI (TLS cert verification REQUIRED)
curl --cacert /etc/pki/ca-trust/source/anchors/corp-root-ca.pem \\
  -H "Accept: application/json" \\
  -u "ers-ro-user:PLACEHOLDER_PROMPT" \\
  "https://192.0.2.10:9060/ers/config/sgt"

# 3. Inspect Catalyst Center TrustSec / ISE sync health via Intent API
curl --cacert /etc/pki/ca-trust/source/anchors/corp-root-ca.pem \\
  -H "X-Auth-Token: <CATC_SESSION_TOKEN>" \\
  "https://192.0.2.20/dna/intent/api/v1/ise-integration-status"`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `show cts environment-data` reports `Current state = COMPLETE` and `Last status = Successful` with populated Security Group Name Table. Reachability checks succeed on TCP 9060 (ERS) and TCP 8910 (pxGrid 2.0), and Catalyst Center reports ISE integration state `ACTIVE` with zero pending matrix conflicts.',
    comparisonTable: {
      title: 'Catalyst Center ↔ ISE ↔ Fabric Node Control-Plane Channels',
      headers: ['Channel / Protocol', 'Port', 'Endpoints', 'Primary Function', 'Failure Impact'],
      rows: [
        ['ERS REST API', '`TCP 9060`', 'Catalyst Center ↔ ISE PAN', 'CRUD for SGTs, SGACLs, Matrix, NADs', 'Cannot push/pull GBAC edits; UI sync errors'],
        ['pxGrid 2.0 (WebSocket/REST)', '`TCP 8910`', 'Catalyst Center ↔ ISE pxGrid', 'Pub/sub session, ANC, TrustSec change events', 'Stale Assurance identity; missed delta syncs'],
        ['ISE OpenAPI', '`TCP 443`', 'Catalyst Center ↔ ISE PAN', 'Bulk TrustSec & system health queries', 'Incomplete inventory / onboarding sync'],
        ['RADIUS + CTS Download', '`UDP 1812/1813`', 'Fabric Edge/Border ↔ ISE PSN', 'Endpoint AuthN/Z, env-data, SGACL pull', 'Switches fail to refresh SGACLs / PACs'],
        ['RADIUS CoA', '`UDP 1700`', 'ISE PSN → Fabric Edge', 'Matrix change push, SGT/SGACL re-eval, bounce', 'Stale policy persists until periodic timer']
      ]
    },
    troubleshooting: [
      {
        symptom: 'New SGT or GBAC contract created in Catalyst Center appears stuck in "Pending Sync" and never arrives on Fabric Edge nodes',
        causes: ['ISE ERS service disabled on PAN or API user lacks ERS Admin permissions.', 'pxGrid 2.0 certificate expired, missing `Client Authentication` EKU, or SAN mismatch.', 'Firewall silently dropping `TCP 8910` or `TCP 9060` between Catalyst Center VIP and ISE node.'],
        resolution: ['Verify ISE PAN ERS/pxGrid services and certificate EKU/expiry in ISE Administration > System > Certificates.', 'Run TCP socket checks on 9060/8910 from Catalyst Center shell and confirm exact NTP alignment (`< 2s` drift).', 'Trigger manual TrustSec resync in Catalyst Center System > Settings > Authentication and Policy Servers and verify CoA generation counter increments.']
      },
      {
        symptom: 'Catalyst Center and ISE both show updated SGACL, but a Fabric Edge switch keeps enforcing the old rule',
        causes: ['ISE PSN CoA (`UDP 1700`) blocked or rate-limited toward the switch loopback.', 'Switch CTS environment-data refresh failed because RADIUS shared secret / PAC expired.', 'Policy download suppressed because switch is missing `cts role-based enforcement` for that SGT pair.'],
        resolution: ['Inspect `show cts refresh stats` and `show aaa servers` on the Fabric Edge switch.', 'Run `cts refresh policy` or `cts refresh environment-data` (low-risk pull) and verify `Last status = Successful`.', 'Confirm firewall permits `UDP 1700` from every ISE PSN to Fabric Edge underlays (`Loopback0`).']
      }
    ],
    interviewQA: [
      { q: 'Why does SD-Access require both ERS (TCP 9060) and pxGrid 2.0 (TCP 8910) between Catalyst Center and Cisco ISE?', a: 'B1-B2: ERS is used for configuration changes, and pxGrid streams live notifications and session data. Senior Detail: ERS is synchronous REST CRUD against the ISE PAN for creating/updating SGTs, SGACLs, Matrix cells, and Network Devices. pxGrid 2.0 uses STOMP over WebSockets plus REST against pxGrid nodes for asynchronous change notifications (`config.trustsec`), session directory updates, and Endpoint Analytics telemetry. Losing ERS breaks provisioning; losing pxGrid causes stale state and blind Assurance.', difficulty: 'Principal' },
      { q: 'Does Catalyst Center directly push SGACL ACEs down to every Fabric Edge switch over NETCONF?', a: 'B1-B2: No—switches pull SGACLs directly from Cisco ISE over RADIUS. Senior Detail: Catalyst Center orchestrates Virtual Networks, LISP, VXLAN, and auth templates via NETCONF/CLI, and writes TrustSec policy objects into ISE via ERS. Once ISE commits the policy, ISE sends a RADIUS CoA (`UDP 1700`) notifying switches of a new policy generation ID; each switch then pulls the needed environment data and relevant SGACLs over RADIUS (`UDP 1812`) from its PSN.', difficulty: 'Senior' },
      { q: 'What happens to existing fabric endpoints if the pxGrid link between Catalyst Center and ISE drops for two hours?', a: 'B1-B2: Existing data-plane traffic and RADIUS authentications keep working normally. Senior Detail: Because endpoint auth and SGT/SGACL downloads run directly between switches and ISE PSNs over RADIUS, forwarding continues uninterrupted. However, Catalyst Center stops receiving real-time session context, SGT change notifications, and ANC updates, creating UI/Assurance blind spots and delaying GBAC matrix propagation from Catalyst Center.', difficulty: 'Senior' },
      { q: 'Which certificate fields most commonly break pxGrid 2.0 integration after a PKI renewal?', a: 'B1-B2: Wrong FQDN in SAN, expired CA chain, or missing EKU flags. Senior Detail: pxGrid 2.0 mTLS requires both `TLS Web Server Authentication` and `TLS Web Client Authentication` EKUs on node certificates, strict FQDN matching in SAN (reverse DNS optional but recommended), and the full intermediate/root CA chain trusted on both Catalyst Center and ISE Trust Stores—plus NTP skew under a few seconds.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Trace a TrustSec Matrix Edit End-to-End Across ERS, pxGrid & CoA',
      objectives: ['Map every control-plane message triggered by adding one SGACL cell', 'Identify which failure breaks provisioning vs live enforcement'],
      steps: [
        'Draw the message sequence from Catalyst Center UI → ERS (`TCP 9060`) → ISE PAN → pxGrid (`TCP 8910`) → ISE PSN → RADIUS CoA (`UDP 1700`) → Fabric Edge `UDP 1812` SGACL pull.',
        'Record baseline output of `show cts environment-data` and `show cts role-based permissions` (simulated worksheet).',
        'Simulate blocking `UDP 1700` while allowing `TCP 9060/8910` and predict when the Fabric Edge switch eventually converges (default refresh timer vs manual `cts refresh policy`).'
      ]
    },
    references: [
      { label: 'Cisco ISE 3.3 pxGrid Administrator Guide', url: REFS.isePxgrid },
      { label: 'Cisco ISE 3.3 TrustSec Administrator Guide', url: REFS.iseTrustsec },
      { label: 'Catalyst Center 2.3.7 Administration Guide', url: REFS.catcAdmin }
    ]
  });

  // 2. Policy Architecture: Authentication Templates (Open/Closed/Low Impact/Easy Connect) in Fabric
  addTopic(cisco, CAT, SUB_POLICY, {
    id: 'sda5c4-policy-auth-templates',
    title: 'Policy Architecture: Authentication Templates (Open/Closed/Low Impact/Easy Connect) in Fabric',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Select and engineer the right IBNS 2.0 host authentication template—Open, Closed, Low Impact, or Easy Connect—for each SD-Access Edge port profile while avoiding lockouts of headless OT/medical endpoints and preserving pre-auth DHCP/DNS reachability.',
    tags: ['SD-Access', 'Authentication Templates', 'IBNS 2.0', 'Open', 'Closed', 'Low Impact', 'Easy Connect', '802.1X', 'MAB'],
    overview: 'Every SD-Access Fabric Edge access port executes an **IBNS 2.0 `policy-map type control subscriber`** deployed by Catalyst Center from one of four standard templates: **Open Auth**, **Closed Auth**, **Low Impact**, or **Easy Connect** (No Auth / passive). Choosing the wrong template is a leading cause of Day-1 outages during campus migrations: deploying **Closed Auth** before supplicants and profiling are ready drops printers, badge readers, and PXE builds; leaving **Open Auth** permanently bypasses NAC gating and relies purely on visibility/CoA.',
    keyConcepts: [
      { term: 'Open Authentication (Visibility-First)', detail: 'Sets `authentication open` on the port, forwarding ALL IP traffic immediately (subject to default/fallback SGT or ACL) while running 802.1X/MAB in the background. Ideal for brownfield migrations and profiling sweeps before enforcement; insecure as a permanent posture because unauthenticated devices still talk until CoA/dACL lands.' },
      { term: 'Closed Authentication (Zero-Trust Gate)', detail: 'Drops all non-EAPoL traffic until ISE returns `Access-Accept` with a VLAN/VN, SGT, or dACL. On fail/timeout, applies **Critical Auth** (fail-open VLAN/VN/SGT) or drops traffic. Mandatory for high-security corporate/defense zones, **but** breaks legacy PXE/WOL/static devices lacking MAB or EAP supplicants.' },
      { term: 'Low Impact & Easy Connect (Pragmatic Middle Ground)', detail: '**Low Impact** applies a restrictive pre-auth interface ACL (allowing DHCP, DNS, PXE, AD/SCCM, and EAPoL only) plus `authentication open` until ISE grants full access—ideal for imaging/branch staging. **Easy Connect** (`No Authentication` template in Catalyst Center) skips 802.1X/MAB entirely and statically assigns an IP Pool/VN + default SGT (for dumb OT/building sensors with static profiling).' }
    ],
    architectureDetails: [
      'Host Modes in Fabric: SD-Access standardizes on **`multi-auth`** (supports 1 voice domain device + multiple data domain endpoints, each individually authenticated and assigned its own SGT) for access ports with IP phones/daisy-chained PCs, or **`multi-domain`** (1 voice + 1 data). Avoid `single-host` behind IP phones.',
      'Pre-Auth IPv4/IPv6 Trap in Low Impact: Forgetting `permit udp any eq bootps any eq bootpc` or IPv6 SLAAC/DHCPv6 (`UDP 546/547`, ICMPv6 NS/NA/RS/RA) in the Low Impact pre-auth ACL causes endpoints to stall before ISE even receives a MAB trigger.',
      'Precondition & Risk Warning: Switching an active building floor from `Open` to `Closed` inside Catalyst Center triggers port-level IBNS policy replacement; any endpoint without a matching ISE authorization rule or valid certificate loses network connectivity immediately.',
      'Deterministic Rollback: Keep a site-scoped `Open Auth` template assigned to an alternate port group and capture `show access-session brief` counts before changing templates; roll back by re-assigning `Open Authentication` in Catalyst Center Host Onboarding > Port Assignment and running Deploy.'
    ],
    cliConfigs: [
      {
        title: 'Fabric Edge (IOS XE 17.12) — Inspect Deployed IBNS 2.0 Low Impact Template (Simulated)',
        platform: 'Cisco Catalyst 9300 Fabric Edge (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show running-config interface GigabitEthernet1/0/12
! interface GigabitEthernet1/0/12
!  description SDA_ACCESS_LOW_IMPACT
!  switchport mode access
!  device-tracking attach-policy IPDT_MAX_10
!  ip access-group ACL-PREAUTH-LOW-IMPACT in
!  authentication periodic
!  authentication timer reauthenticate server
!  access-session host-mode multi-auth
!  access-session port-control auto
!  mab
!  dot1x pae authenticator
!  dot1x timeout tx-period 7
!  service-policy type control subscriber PMAP_DefaultLowImpactAuth_SDA

show access-session interface GigabitEthernet1/0/12 details
! Expected: Method=dot1x, Status=Authz Success, Server Policies:
!   SGT Value: 4 (Employees), Vlan Group: VlanName=1022, IP-Address=10.20.22.45`
      },
      {
        title: 'Fabric Edge (IOS XE 17.12) — Minimal Pre-Auth ACL for Low Impact Mode (Simulated)',
        platform: 'Cisco Catalyst 9300 Fabric Edge (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0) — RFC 1918 lab addresses
ip access-list extended ACL-PREAUTH-LOW-IMPACT
 10 remark Allow DHCPv4 & DNS before ISE AuthN completes
 10 permit udp any eq bootpc any eq bootps
 20 permit udp any host 10.10.50.10 eq domain
 30 permit udp any host 10.10.50.11 eq domain
 40 remark Allow ISE WebAuth / Posture Redirect Portal (RFC 5737 example)
 40 permit tcp any host 192.0.2.15 eq 8443
 50 remark Deny all other unicast until ISE returns dACL/SGT
 50 deny ip any any log`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `show access-session interface Gi1/0/12 details` confirms `dot1x` succeeded with `Authz Success`, assigned VN-mapped VLAN `1022`, and bound SGT `4` (`Employees`). Unauthenticated ports in Low Impact mode can obtain DHCP and reach DNS/ISE redirect while blocking lateral SMB/SSH/RDP.',
    comparisonTable: {
      title: 'SD-Access Authentication Template Comparison Matrix',
      headers: ['Template', 'Pre-Auth Traffic', '802.1X / MAB Order', 'Critical Auth Behavior', 'Best Fit Deployment Stage'],
      rows: [
        ['**Open Auth**', 'All traffic permitted', '802.1X then MAB (configurable)', 'Traffic stays open; logs unauth', 'Brownfield discovery & profiling phase'],
        ['**Low Impact**', 'Pre-auth ACL only (DHCP/DNS/PXE)', '802.1X then MAB', 'Drops to Critical VLAN/SGT or ACL', 'Staged corporate migration / PC imaging'],
        ['**Closed Auth**', 'EAPoL only (all IP blocked)', '802.1X then MAB', 'Requires explicit Critical Auth SGT/VN', 'Mature zero-trust campus / secure zones'],
        ['**Easy Connect** (`No Auth`)', 'Immediate full access to assigned VN', 'None (static port VN/SGT)', 'N/A (no RADIUS dependency)', 'Isolated OT/BMS/legacy sensors with static SGT']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Endpoints connected to Closed Auth ports fail to receive DHCP addresses during PXE boot or OS imaging',
        causes: ['PXE NIC lacks 802.1X supplicant and MAB fails because MAC is not yet registered in ISE Endpoint Identity Group.', 'Port lacks Low Impact pre-auth ACL exception for DHCP/TFTP/PXE server subnets.'],
        resolution: ['Temporarily place imaging bench ports into **Low Impact** template with DHCP/TFTP/SCCM allowances or dedicate a staged MAB profiling group in ISE.', 'Verify `show access-session interface Gi1/0/x details` shows `mab` attempt hitting ISE and returning the staging SGT/VN.']
      },
      {
        symptom: 'IP phone registers, but the PC daisy-chained behind it is rejected with `authz fail`',
        causes: ['Access port mistakenly set to `single-host` or `multi-host` instead of `multi-auth`.', 'Switch `device-tracking` table hit `IPDT_MAX` entry limit on that port due to VMs/docking stations.'],
        resolution: ['Confirm `access-session host-mode multi-auth` on the access interface.', 'Inspect `show device-tracking database interface Gi1/0/x` and increase binding limit policy if legitimate hypervisors/docks sit behind the port.']
      }
    ],
    interviewQA: [
      { q: 'Why do experienced SD-Access architects often deploy Low Impact instead of jumping directly to Closed Auth on Day 1?', a: 'B1-B2: Low Impact limits pre-auth exposure while preventing surprise outages for unprofiled devices. Senior Detail: Closed Auth blocks DHCP, ARP/IP discovery, and PXE until EAP/MAB finishes, which immediately breaks undocumented printers, badge readers, and Windows Autopilot/SCCM builds. Low Impact keeps DHCP/DNS/SCCM alive via a narrow pre-auth ACL so profiling and discovery succeed safely before flipping to Closed Auth.', difficulty: 'Senior' },
      { q: 'In SD-Access, what is the operational difference between `multi-domain` and `multi-auth` host mode?', a: 'B1-B2: `multi-domain` allows one voice device and one data device; `multi-auth` allows one voice device and multiple data devices. Senior Detail: Under `multi-auth`, each downstream MAC (e.g., laptop + USB dock + test VM) undergoes its own independent 802.1X/MAB session and can receive a distinct SGT and VN-VLAN—crucial for labs and hot-desk docks sharing one switchport.', difficulty: 'Senior' },
      { q: 'How does SD-Access handle authentication when all ISE PSNs become unreachable across the WAN?', a: 'B1-B2: The switch uses Critical Authentication (fail-open) to keep users connected in a predefined VN/SGT. Senior Detail: IBNS 2.0 templates include `event agent-found` / `event authentication-failure` and `AAA_SERVER_DEAD` triggers. On dead server detection, already-authenticated sessions remain active while new sessions land in the configured Critical Auth VLAN/VN (and optional `service-template DEFAULT_CRITICAL_VOICE_TEMPLATE` for phones) until PSNs recover, when `cts refresh` and reauth kick in.', difficulty: 'Principal' },
      { q: 'When is the Easy Connect (`No Authentication`) template acceptable in an enterprise SD-Access fabric?', a: 'B1-B2: Only for dumb devices that cannot do 802.1X or MAB reliably, placed in a tightly isolated VN. Senior Detail: Easy Connect skips RADIUS entirely and maps the port statically to a dedicated VN + SGT. Acceptable only for physically locked-down OT/HVAC/sensor closets with strict egress SGACLs and NGFW inspection—never on open hallway wall jacks.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Staged Migration From Open Auth → Low Impact → Closed Auth',
      objectives: ['Design a zero-outage 3-phase port template cutover', 'Verify DHCP/DNS/EAPoL allowances in a Low Impact pre-auth ACL'],
      steps: [
        'Write a Low Impact pre-auth ACL permitting DHCPv4, DHCPv6, DNS, and an ISE posture portal (`192.0.2.15:8443`) while denying RFC 1918 lateral traffic.',
        'Map 3 device classes (Corporate Laptop, IP Phone + PC, Unmanaged HVAC Sensor) to host-mode and IBNS template choices.',
        'Define exact exit criteria (`<1%` unauthenticated sessions over 14 days, Critical Auth tested) before flipping a closet to Closed Auth.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Segmentation Design Guide', url: REFS.sdaSeg },
      { label: 'Cisco IOS XE 17.12 TrustSec & IBNS 2.0 Configuration Guide', url: REFS.iosxeCts },
      { label: 'Cisco SD-Access Design Guide (CVD)', url: REFS.sdaDesign }
    ]
  });

  // 3. Inline SGT Propagation via VXLAN-GPO vs SXP v4/v5 Peering Boundaries
  addTopic(cisco, CAT, SUB_POLICY, {
    id: 'sda5c4-policy-vxlan-gpo-vs-sxp',
    title: 'Inline SGT Propagation via VXLAN-GPO vs SXP v4/v5 Peering Boundaries',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Preserve Scalable Group Tag (SGT) identity end-to-end by carrying tags inline inside the SD-Access VXLAN-GPO header across the fabric and selectively placing SXP v4/v5 peering boundaries only where non-CTS hops, firewalls, or legacy WAN links strip the CMD/GPO tag.',
    tags: ['SD-Access', 'VXLAN-GPO', 'Inline SGT', 'CMD', 'SXP v4', 'SXP v5', 'Encapsulation'],
    overview: 'Inside an SD-Access fabric, **SGTs NEVER depend on SXP** between Fabric Edge and Fabric Border nodes. Instead, the ingress switch inserts the 16-bit SGT directly into the **VXLAN Group Policy Option (VXLAN-GPO)** header (`G-bit = 1`, `Group Policy ID` field), leaving the underlay completely unaware of TrustSec. **SXP (SGT Exchange Protocol, TCP 64999)** enters only at **fabric boundaries**—for example, exporting IP-to-SGT bindings from an SD-Access Border or ISE PSN to a Firepower/PAN-OS NGFW, non-CTS fusion router, or legacy campus switch that cannot read CMD or VXLAN-GPO tags.',
    keyConcepts: [
      { term: 'VXLAN-GPO (Inline Fabric Tagging)', detail: 'RFC 7348 VXLAN header reserves 32 bits in flags/reserved fields. Cisco SD-Access sets the **G-bit** (`0x08` in flags byte 0) and writes the 16-bit **SGT** into the Group Policy ID (bytes 2–3), plus the 24-bit **VNID (LISP Instance ID)** in bytes 4–6. Zero extra bytes over standard 50-byte VXLAN overhead, line-rate ASIC forwarding.' },
      { term: 'IEEE 802.1AE CMD (Inline Hop-by-Hop Tagging)', detail: 'Outside the VXLAN tunnel (e.g., Border → Fusion Catalyst 9500 over routed L3 hand-off), Cisco Metadata (**CMD**, EtherType `0x8909`, 8-byte shim) carries the SGT inline inside the Ethernet frame. Requires CTS-capable hardware on **every hop**—a single dumb L2/L3 transit switch or MPLS PE strips CMD.' },
      { term: 'SXP v4 vs v5 (Out-of-Band Control-Plane Reflection)', detail: 'SXP (`TCP 64999`) runs as a Speaker/Listener/Both session transmitting IP-to-SGT bindings across non-CTS devices. **SXP v4** adds loop detection, hold timers, and keepalives (recommended baseline). **SXP v5** adds **SGT filtering** and **domain/subnet scoping** so a Border or ISE PSN avoids blasting 50,000 irrelevant bindings to a small branch firewall.' }
    ],
    architectureDetails: [
      'Double-Encapsulation Boundary Rule: On Fabric Border egress to a **non-CTS** fusion router, VXLAN-GPO is decapsulated and the SGT is **lost on the wire**. You must terminate policy at the Border (egress SGACL), switch to CMD (`cts manual` on the hand-off sub-interface), OR export IP-SGT bindings via **SXP v4/v5** (or pxGrid) to the downstream firewall/router.',
      'MTU Reality Check: Standard SD-Access VXLAN-GPO adds **50 bytes** (14B outer Eth + 20B outer IPv4 + 8B UDP 4789 + 8B VXLAN-GPO), pushing a 1500B inner frame to **1550B** (or **1570B** with outer IPv6, plus up to 8B more if CMD/MACsec rides the underlay). Always design underlay MTU **≥ 9100B** (Catalyst 9000 jumbo).',
      'Precondition & Risk Warning: Enabling SXP peering across **every** edge switch directly to ISE exhausts TCP connections and CPU memory; terminate fabric-wide SXP strictly on dedicated **ISE SXP Personas** or **Border/Control-Plane** nodes—never build full-mesh SXP across access closets.',
      'Deterministic Rollback: Remove faulty SXP peers with `no cts sxp connection peer <IP>` and verify `show cts sxp connections` shows zero stale `On` peers; inline VXLAN-GPO continues operating independently inside the fabric.'
    ],
    cliConfigs: [
      {
        title: 'Fabric Border (IOS XE 17.12) — Inline CMD Hand-Off Subinterface (Simulated)',
        platform: 'Cisco Catalyst 9500 Fabric Border (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0) — Border-to-Fusion CTS hand-off
interface TenGigabitEthernet1/0/1.100
 description TO_FUSION_CORP_VN_INLINE_CMD
 encapsulation dot1Q 100
 vrf forwarding CORP_VN
 ip address 10.255.10.1 255.255.255.252
 cts manual
  policy static sgt 2 trusted
  no propagate sgt   ! Use 'propagate sgt' ONLY when peer ASIC supports CMD 0x8909
! Verify inline tag counters on the link
show cts interface TenGigabitEthernet1/0/1.100
! Simulated: CTS enabled, mode=MANUAL, propagate=TRUE, rx_sgt_valid=482104`
      },
      {
        title: 'ISE / Border SXP v4/v5 Speaker-Listener Configuration (Simulated)',
        platform: 'Cisco Catalyst 9500 / Router SXP Peer (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0) — RFC 5737 peer IP
cts sxp enable
cts sxp default source-ip 10.255.0.2
cts sxp connection peer 192.0.2.50 source 10.255.0.2 password default mode local speaker version 4
cts sxp connection peer 192.0.2.60 source 10.255.0.2 password default mode local both version 5

! Verification commands
show cts sxp connections brief
! Peer IP       Source IP     Conn Status  Version  Role      Duration
! 192.0.2.50    10.255.0.2    On           4        Speaker   4d12h18m
! 192.0.2.60    10.255.0.2    On           5        Both      1d08h04m
show cts role-based sgt-map vrf CORP_VN all | count`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Inside the fabric, VXLAN-GPO frames carry `G-bit=1` and the 16-bit SGT natively without any SXP sessions. At the Border, `show cts sxp connections brief` confirms `On` state with `Version 4/5` toward non-CTS NGFW/WAN peers (`192.0.2.50/60`), and `show cts interface` verifies CMD propagation where supported.',
    comparisonTable: {
      title: 'SGT Propagation Mechanisms Compared',
      headers: ['Mechanism', 'Plane', 'Encapsulation / Port', 'Scale & Latency', 'Where to Use'],
      rows: [
        ['**VXLAN-GPO**', 'Data plane (inline)', 'UDP `4789`, G-bit + 16-bit GP-ID', 'Wire-speed ASIC; zero control chatter', 'Inside SD-Access fabric (Edge ↔ Border ↔ Wireless)'],
        ['**CMD** (`0x8909`)', 'Data plane (inline)', '8-byte L2 shim (or MACsec)', 'Wire-speed ASIC; breaks on non-CTS hops', 'Border ↔ Fusion C9500, direct TrustSec links'],
        ['**SXP v4**', 'Control plane (TCP)', '`TCP 64999` (IP↔SGT table)', 'CPU/memory bound; ~50k–200k bindings', 'Crossing non-CTS WAN, routers, or legacy switches'],
        ['**SXP v5**', 'Control plane (TCP)', '`TCP 64999` + subnet/SGT filters', 'Reduced memory via scoped domains', 'Multi-region borders, firewalls, selective exchange'],
        ['**pxGrid 2.0**', 'Control plane (API)', '`TCP 8910` (WebSocket/REST)', 'Pub/sub push; high-scale identity feeds', 'ISE ↔ Firepower FMC / PAN-OS / Catalyst Center']
      ]
    },
    troubleshooting: [
      {
        symptom: 'SXP connection stays stuck in `Pending On` or `Off` between SD-Access Border and downstream Firewall',
        causes: ['Firewall/ACL blocking `TCP 64999` or source-IP mismatch vs configured peer IP.', 'SXP password mismatch or incompatible SXP version negotiation disabled.', 'VRF mismatch: SXP session configured in Global Routing Table instead of matching transport VRF.'],
        resolution: ['Verify `TCP 64999` reachability from exact `source-ip` to peer IP.', 'Match `password` and confirm version fallback (`version 4` / `5`) on both sides.', 'Inspect `show cts sxp connections` and verify VRF context if peering inside a non-global VRF.']
      },
      {
        symptom: 'Packets arriving at Fusion Catalyst 9500 carry SGT `0 (Unknown)` despite working VXLAN-GPO inside the fabric',
        causes: ['Border hand-off interface configured with `no propagate sgt` or missing `cts manual`.', 'An intermediate L2 transit switch or optical converter without CTS support stripped the `0x8909` CMD header.'],
        resolution: ['Verify `show cts interface` on both Border egress and Fusion ingress shows `CTS enabled` and `propagate sgt`.', 'Check physical/L2 path for non-CTS devices; if unavoidable, replace inline CMD with SXP v4/v5 or pxGrid toward the enforcement node.']
      }
    ],
    interviewQA: [
      { q: 'Does an SD-Access fabric use SXP between Fabric Edge and Fabric Border switches to exchange SGTs?', a: 'B1-B2: No—inside the SD-Access fabric, SGTs ride inline inside the VXLAN-GPO header. Senior Detail: Setting the VXLAN G-bit (`0x08`) places the 16-bit SGT in the Group Policy ID alongside the 24-bit VNID/Instance ID. Underlay routers simply forward UDP 4789 packets and need zero TrustSec or SXP configuration. SXP is only needed at boundaries where non-CTS devices strip inline tags.', difficulty: 'Senior' },
      { q: 'What problem does SXP v5 solve compared to SXP v4?', a: 'B1-B2: SXP v5 adds filtering and domain scoping so peers do not receive unnecessary IP-to-SGT bindings. Senior Detail: In large campuses with 100k+ endpoints, SXP v4 sends the entire database unless manually filtered via ACLs/VRFs on the speaker. SXP v5 introduces native SGT-domain/filter advertisements to keep binding tables within small-platform TCAM/RAM limits.', difficulty: 'Principal' },
      { q: 'Why does inline CMD propagation fail silently across many standard MPLS or Ethernet Carrier circuits?', a: 'B1-B2: Non-CTS switches and routers do not understand EtherType `0x8909` and drop or strip the header. Senior Detail: CMD inserts an 8-byte shim right after the source MAC address (or inside the MACsec header). Any intermediate ASIC lacking CTS parsing treats it as malformed/unknown EtherType or drops frames exceeding MTU. Across third-party WANs, either encapsulate in VXLAN-GPO/SD-WAN/IPsec or use SXP/pxGrid.', difficulty: 'Senior' },
      { q: 'Between a Catalyst 9500 Border and a Palo Alto/Firepower NGFW, should you deploy SXP or pxGrid?', a: 'B1-B2: Prefer pxGrid 2.0 when available for scalable real-time context, and use SXP only when legacy/static mappings or specific VRF bindings require it. Senior Detail: pxGrid streams rich session metadata (username, AD group, posture, SGT, IP) directly from ISE over REST/WebSockets without choking Border switch CPU. SXP remains valuable for static subnet-to-SGT mappings or devices that only consume `TCP 64999` speakers.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Design SGT Propagation Across a Hybrid Fabric + Legacy WAN + NGFW Topology',
      objectives: ['Choose inline VXLAN-GPO, inline CMD, SXP v4/v5, or pxGrid for every link segment', 'Budget MTU accurately across encapsulation boundaries'],
      steps: [
        'Given: Edge C9300 → Underlay Spine C9500 → Border C9500 → Fusion C9500 → NGFW → Legacy Branch Router. Assign the optimal SGT transport mechanism to each of the 5 hops.',
        'Compute exact frame byte overhead on the VXLAN-GPO underlay hop (outer IPv4 vs IPv6, with and without MACsec).',
        'Document the SXP v5 listener filter policy so the NGFW only stores SGTs relevant to corporate/contractor VRFs.'
      ]
    },
    references: [
      { label: 'RFC 7348 — VXLAN Encapsulation Format', url: REFS.rfc7348 },
      { label: 'Cisco IOS XE 17.12 TrustSec & SXP Configuration Guide', url: REFS.iosxeCts },
      { label: 'Cisco SD-Access Segmentation Design Guide', url: REFS.sdaSeg }
    ]
  });

  // 4. Egress SGACL Enforcement on Fabric Edge Nodes & Unknown-SGT Fallback Behavior
  addTopic(cisco, CAT, SUB_POLICY, {
    id: 'sda5c4-policy-egress-sgacl-unknown-sgt',
    title: 'Egress SGACL Enforcement on Fabric Edge Nodes & Unknown-SGT Fallback Behavior',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Apply Cisco TrustSec SGACL enforcement consistently at the egress Fabric Edge ASIC (never unnecessarily on intermediate hops), understand exact source-SGT lookup precedence, and prevent silent allow-all or blackhole outages caused by Unknown SGT (`0`) handling.',
    tags: ['SD-Access', 'SGACL', 'Egress Enforcement', 'Unknown SGT', 'SGT 0', 'Default Cell', 'ASIC'],
    overview: 'TrustSec enforces **source-SGT → destination-SGT** contracts at **egress**—meaning the destination Fabric Edge switch inspects the packet arriving from VXLAN-GPO (carrying the source SGT), looks up the destination endpoint’s local SGT, and applies the matching SGACL in hardware. **Egress enforcement is mandatory** for two reasons: (1) the ingress switch may not know the destination SGT for an unknown/first-packet flow, and (2) it guarantees uniform policy regardless of which border, AP, or edge switch injected the traffic. Where SGACL hits fall through to **`SGT 0 (Unknown)`**, an unreviewed default matrix cell (`Unknown → Any = Permit` vs `Deny`) becomes a massive security or outage lever.',
    keyConcepts: [
      { term: 'Why Egress Enforcement Wins', detail: 'Every destination Fabric Edge owns the authoritative local authentication record (`dSGT`) for directly attached wired/wireless hosts. Because the source switch embeds `sSGT` into VXLAN-GPO, the egress ASIC always possesses **both** `{sSGT, dSGT}` before forwarding the frame onto the host port.' },
      { term: 'Exception: Ingress Drop / Wireless & Border Cases', detail: 'When a **Border** sends traffic toward an external non-CTS domain (whose `dSGT` is a subnet-mapped static SGT or `Unknown 0`), the Border acts as the *last CTS-capable node* and performs egress enforcement on the hand-off interface! Similarly, in SD-Access Wireless, the Fabric Edge (FE) connected to the AP enforces SGACLs for wired-to-wireless and wireless-to-wired flows.' },
      { term: 'Unknown SGT (`0`) Semantics & Fallback Order', detail: 'Packet receives `sSGT = 0` when: (a) source host failed AuthN / is unauthenticated on Open Auth, (b) IP-to-SGT binding missing on external Border ingress, or (c) non-CTS hop stripped CMD. **Default cell (`Any → Any` / `Unknown → Any`)** governs unmatched pairs: `Permit` = open fail-safe risk; `Deny` = immediate outage for unmapped NTP/DNS/monitoring servers!' }
    ],
    architectureDetails: [
      'Hardware Lookup Precedence on Catalyst 9300/9500: (1) Exact `{sSGT, dSGT}` SGACL cell in RBACL TCAM, (2) If no specific cell exists, falls back to the TrustSec **Default Policy** cell (`Unknown/Any`), (3) Only applies if `cts role-based enforcement` is enabled globally AND on the destination SVI/interface (or L3 VLAN).',
      'Local-Switch Intra-VLAN (Edge-to-Edge Same Port Group): On SD-Access Anycast Gateway SVIs, `cts role-based enforcement` must be enabled on **every** SVI in the VN (Catalyst Center enables this automatically on provisioned fabric SVIs). If omitted on a manually added SVI, intra-fabric traffic bypasses SGACLs silently!',
      'Precondition & Risk Warning: Changing the ISE Matrix **Default** cell from `Permit IP` to `Deny IP` in a live campus immediately drops all traffic from any unmapped external server, printer, or SNMP poller classified as `SGT 0 (Unknown)`. Never flip Default to Deny without weeks of Monitor Mode counter hits proving zero legitimate `SGT 0` traffic.',
      'Deterministic Rollback: Restore the ISE Matrix Default cell to `Permit IP` and execute CoA push (`Deploy` in ISE) or disable enforcement temporarily on an impacted SVI with `no cts role-based enforcement` during an emergency outage (re-enable post-RCA!).'
    ],
    cliConfigs: [
      {
        title: 'Fabric Edge (IOS XE 17.12) — Verify Egress SGACL Bindings & Unknown SGT Hits (Simulated)',
        platform: 'Cisco Catalyst 9300 Fabric Edge (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show cts role-based permissions from 10 to 20
! IPv4 Role-based permissions from group 10:Contractors to group 20:PCI_Servers:
!   Deny_All_Except_HTTPS-01
! RBACL Monitor All for Dynamic Policies : FALSE

show cts role-based permissions from 0 to 20
! IPv4 Role-based permissions from group 0:Unknown to group 20:PCI_Servers:
!   Deny_IP-00

show cts role-based counters | exclude 0$
! From    To      SW-Denied  HW-Denied  SW-Permitted  HW-Permitted
! 0       20      0          1428       0             0
! 4       10      0          0          0             983241
! 10      20      0          312        0             4412`
      },
      {
        title: 'Verify Global & SVI Enforcement Flags on Anycast Gateway (Simulated)',
        platform: 'Cisco Catalyst 9300 Fabric Edge (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show run | include ^cts role-based enforcement
! cts role-based enforcement
! cts role-based enforcement vlan-list 1021-1035

show interface Vlan1022 | include line protocol|Internet
show run interface Vlan1022 | include cts|vrf|ip address
! interface Vlan1022
!  vrf forwarding CORP_VN
!  ip address 10.20.22.1 255.255.255.0
!  cts role-based enforcement`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `show cts role-based counters` displays non-zero `HW-Denied` counters strictly matching hardware-enforced drops (e.g., `10 -> 20: 312` and `0 -> 20: 1428`), proving ASIC enforcement rather than CPU punting (`SW-Denied = 0`). Anycast SVIs report `cts role-based enforcement` active.',
    comparisonTable: {
      title: 'Where TrustSec Policy Enforcement Actually Happens',
      headers: ['Traffic Flow', 'Source SGT Assigned By', 'Dest SGT Known By', 'Enforcing Node (Egress)', 'Common Blind Spot'],
      rows: [
        ['Wired Host A → Wired Host B (same fabric)', 'Ingress Edge (`A`) via ISE AuthZ', 'Egress Edge (`B`) via local session', 'Egress Edge (`B`)', 'SVI missing `cts role-based enforcement`'],
        ['Wired Host → External DC Server', 'Ingress Edge via VXLAN-GPO', 'Border via static subnet/SXP map', 'Fabric Border hand-off', 'External subnet unmapped → `dSGT 0`'],
        ['External Server → Wired Host', 'Border via subnet/SXP map', 'Egress Edge via local session', 'Egress Edge (host port)', 'Missing Border SGT map → `sSGT 0`'],
        ['Wireless Client → Wired Host', 'Ingress Edge (AP port) via ISE', 'Egress Edge via local session', 'Egress Edge (wired host)', 'Old flex/central WLC bypassing FE'],
        ['Host A → Host B (same Edge switch)', 'Local session (`A`)', 'Local session (`B`)', 'Local Edge ASIC (egress)', '`vlan-list` enforcement omitted']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Expected SGACL drop between `Contractors (10)` and `PCI_Servers (20)` is NOT occurring (`HW-Denied = 0`)',
        causes: ['Global `cts role-based enforcement` or SVI/VLAN-list enforcement disabled on the destination Fabric Edge.', 'Traffic originates with `sSGT = 0` (e.g., missing VXLAN-GPO or Border mapping) and hits `0 -> 20: Permit IP` default rule.', 'Matrix cell downloaded in **Monitor Mode** (`RBACL Monitor All = TRUE`).'],
        resolution: ['Verify `show cts role-based enforcement` and `show run interface VlanX` on the **destination** Fabric Edge.', 'Inspect `show cts role-based permissions from 10 to 20` and confirm Monitor flag is `FALSE`.', 'Check packet source SGT binding on ingress switch (`show cts role-based sgt-map`) and Border hand-off.']
      },
      {
        symptom: 'Legitimate monitoring/DNS/NTP traffic suddenly stops after hardening the TrustSec Default matrix cell',
        causes: ['Infrastructure servers outside the fabric lack static IP-to-SGT subnet mappings on Borders/ISE and therefore enter the fabric tagged `SGT 0 (Unknown)`.'],
        resolution: ['Inspect `show cts role-based counters | include ^0 ` on Borders and Edges to identify dropped `0 -> X` pairs.', 'Assign explicit IP-to-SGT subnet mappings (`10.10.50.0/24 -> Shared_Services`) in ISE and deploy scoped permit rules before tightening Default back to Deny.']
      }
    ],
    interviewQA: [
      { q: 'Why does Cisco TrustSec enforce SGACLs at the egress switch instead of the ingress switch?', a: 'B1-B2: The egress switch always knows the destination endpoint’s exact SGT, while the ingress switch carries the source SGT inside VXLAN-GPO. Senior Detail: On first-packet flows or external ingress, the ingress switch may lack a destination IP-to-SGT mapping; waiting until egress lets the authoritative switch owning the destination port pair `{sSGT, dSGT}` reliably in ASIC hardware—preventing inconsistent filtering and saving ingress TCAM.', difficulty: 'Principal' },
      { q: 'What happens if a Fabric Edge receives a packet with `sSGT = 0 (Unknown)` and no explicit `Unknown -> Dest` cell exists?', a: 'B1-B2: It falls back to the TrustSec Matrix Default cell (`Any -> Any` / `Default`). Senior Detail: Out of the box, ISE ships with Default set to `Permit IP`, meaning unmapped `SGT 0` traffic silently bypasses micro-segmentation! Best practice is to add explicit mappings for all shared/external subnets, audit `0 -> X` counters in Monitor Mode, and only then flip the Default cell to Deny.', difficulty: 'Senior' },
      { q: 'On `show cts role-based counters`, what is the difference between `SW-Denied` and `HW-Denied`?', a: 'B1-B2: `HW-Denied` counts packets dropped in the switch ASIC at line rate; `SW-Denied` counts packets punted to the CPU and dropped in software. Senior Detail: High `HW-Denied` is expected during normal SGACL enforcement. Non-zero `SW-Denied` or `SW-Permitted` indicates TCAM exhaustion, unsupported ACE options, or CPU-punted control/exception packets that should be investigated immediately.', difficulty: 'Senior' },
      { q: 'For traffic flowing from a campus user inside SD-Access to a legacy server behind a non-CTS router, which device must enforce the SGACL?', a: 'B1-B2: The SD-Access Fabric Border node enforces it on egress toward the non-CTS hand-off. Senior Detail: Because the downstream router cannot interpret CMD or VXLAN-GPO, the Border is the last TrustSec-aware hop. It maps the destination server subnet to a static/SXP `dSGT`, matches `{sSGT, dSGT}`, and drops denied flows before decapsulating onto the external hand-off.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Egress Enforcement & Unknown-SGT Hardening Audit',
      objectives: ['Trace `{sSGT, dSGT}` lookup across intra-fabric and Border flows', 'Eliminate `SGT 0` blind spots before switching Default to Deny'],
      steps: [
        'Trace a packet from `Employees (4)` on Edge-1 to `PCI_Servers (20)` on Edge-2 and pinpoint the exact ASIC that executes the SGACL lookup.',
        'Simulate an unmapped NTP server (`10.10.50.123`) replying to `Employees (4)`; trace why `0 -> 4` drops if Default = Deny.',
        'Create a verification checklist of `show cts role-based counters`, `show cts role-based enforcement`, and `show cts role-based permissions` outputs required before a Change Freeze approval.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Segmentation Design Guide', url: REFS.sdaSeg },
      { label: 'Cisco IOS XE 17.12 TrustSec RBACL Configuration Guide', url: REFS.iosxeCts },
      { label: 'Cisco ISE 3.3 TrustSec Policy Matrix Guide', url: REFS.iseTrustsec }
    ]
  });

  // 5. VN-Level Macro-Segmentation Combined with SGT Micro-Segmentation Design Patterns
  addTopic(cisco, CAT, SUB_POLICY, {
    id: 'sda5c4-policy-vn-macro-sgt-micro',
    title: 'VN-Level Macro-Segmentation Combined with SGT Micro-Segmentation Design Patterns',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Avoid VN sprawl and policy matrix explosion by combining Virtual Networks (VRFs/VNIDs) strictly for hard L3 isolation and firewall-inspection boundaries while placing role-based lateral controls inside Scalable Groups (SGTs) within each VN.',
    tags: ['SD-Access', 'Virtual Network', 'VRF', 'Macro-Segmentation', 'Micro-Segmentation', 'SGT', 'Design Pattern'],
    overview: 'SD-Access gives architects **two orthogonal segmentation planes**: **Macro-Segmentation via Virtual Networks (VNs / VRFs / LISP Instance IDs)** and **Micro-Segmentation via Scalable Groups (SGTs)**. The classic beginner anti-pattern is creating **50 VNs** (one per department: HR, Finance, Sales, Engineering…)—which forces 50 BGP VRF-Lite hand-offs per Border, 50 Fusion firewall zones, and painful route-leaking spaghetti! Principal engineers keep **VNs lean (typically 3–8 per site)** for true compliance/trust isolation and express granular role policies via **SGTs inside each VN**.',
    keyConcepts: [
      { term: 'VN = Routing Table & Compliance Boundary (Macro)', detail: 'Each VN maps 1:1 to a VRF on Borders/Edges and a 24-bit LISP Instance ID / VXLAN VNID. Hosts in different VNs **cannot reach each other directly inside the fabric**—cross-VN traffic MUST exit through a Border to a Fusion Firewall or Router. Perfect for `CORP`, `GUEST`, `OT_BMS`, `PCI`, and `INFRA_VN`.' },
      { term: 'SGT = Role Policy Inside a VN (Micro)', detail: 'SGTs share the same VRF routing table, meaning zero extra BGP peerings, zero extra L3 hand-off SVIs, and zero Fusion firewall hairpinning! `Employees`, `Contractors`, `Printers`, `VoIP`, and `Cameras` all coexist in `CORP_VN` while SGACLs enforce east-west denial natively at the Edge ASIC.' },
      { term: 'The Extranet / Shared-Services Boundary Rule', detail: 'Every user VN needs Shared Services (`DNS`, `DHCP`, `AD`, `ISE`, `NTP`). Rather than creating VNs that need mesh leaking to one another, route shared services centrally in the **Fusion Firewall / Global Routing Table** (or dedicated `SHARED_SERVICES` VRF) and enforce SGT contracts on who can talk to AD/DNS/SCCM.' }
    ],
    architectureDetails: [
      'Quantified VN Explosion Risk: Every extra VN consumes: (1) a VRF instance + Anycast Gateway SVIs on every Fabric Edge, (2) a dedicated L3 VLAN + eBGP VRF-Lite session on every Fabric Border (times 2 borders!), (3) an interface/zone + routing policy on every Fusion Firewall, and (4) extra TCAM/RIB memory. Keep VNs to **≤ 8–12** in most global enterprises.',
      'INFRA_VN Special Role: Catalyst Center reserves **`INFRA_VN`** (mapped to the Global Routing Table / underlay transport) specifically for **Access Points** and **Extended Node switches** so management traffic reaches WLCs/Catalyst Center without leaking into user VRFs.',
      'When a New VN IS Justified: (a) Legal/regulatory isolation (PCI DSS, HIPAA, OT Purdue separation) demanding **stateful firewall inspection** between zones, (b) Completely separate Internet egress/NAT path (e.g., Guest DMZ direct breakout), or (c) Overlapping IP address spaces between M&A subsidiaries.',
      'Precondition & Risk Warning: Moving a subnet/pool from `CORP_VN` to a newly created `OT_VN` changes its LISP Instance ID, Border hand-off VRF, DHCP relay context, and routing path—plan a maintenance window and migrate per-pool rather than bulk-editing live sites.'
    ],
    cliConfigs: [
      {
        title: 'Fabric Border (IOS XE 17.12) — Lean 4-VN Architecture Overview (Simulated)',
        platform: 'Cisco Catalyst 9500 Fabric Border (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show vrf brief
! Name              Default RD          Protocols   Interfaces
! CORP_VN           10.255.0.2:101      ipv4,ipv6   Vl1021,Vl1022,Te1/0/1.101
! GUEST_VN          10.255.0.2:102      ipv4        Vl1031,Te1/0/1.102
! OT_BMS_VN         10.255.0.2:103      ipv4        Vl1041,Te1/0/1.103
! PCI_VN            10.255.0.2:104      ipv4        Vl1051,Te1/0/1.104

show lisp instance-id * summary
! Instance ID  VRF Name      Eid-Table     Map-Server
! 4099         CORP_VN       ipv4/ipv6     10.255.0.1
! 4100         GUEST_VN      ipv4          10.255.0.1
! 4101         OT_BMS_VN     ipv4          10.255.0.1
! 4102         PCI_VN        ipv4          10.255.0.1`
      },
      {
        title: 'Verify Same-VN Micro-Segmentation SGTs Sharing One VRF (Simulated)',
        platform: 'Cisco Catalyst 9300 Fabric Edge (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show cts role-based sgt-map vrf CORP_VN all
! IP Address        SGT   Source
! 10.20.22.15       4     LOCAL      (Employees)
! 10.20.22.18       10    LOCAL      (Contractors)
! 10.20.22.24       12    LOCAL      (Printers)
! 10.20.22.31       15    LOCAL      (IP_Phones)
! All 4 roles share CORP_VN (VNID 4099) — zero extra BGP VRF-Lite sessions!`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Only 4 user VNs (`CORP_VN`, `GUEST_VN`, `OT_BMS_VN`, `PCI_VN`) appear in `show vrf brief` and `show lisp instance-id * summary`, keeping Border VRF-Lite peering clean while 4+ distinct SGTs enforce micro-segmentation inside `CORP_VN` with zero extra VRFs.',
    comparisonTable: {
      title: 'Macro-Segmentation (VN) vs Micro-Segmentation (SGT) Decision Matrix',
      headers: ['Requirement', 'Use New VN (Macro)?', 'Use New SGT (Micro)?', 'Architectural Reason'],
      rows: [
        ['Isolate Guest Wi-Fi to separate Internet DMZ', '**YES**', 'Optional', 'Hard L3 route separation + separate egress FW'],
        ['Block Contractors from HR file shares inside Campus', 'No', '**YES**', 'Same trust zone & routing; east-west SGACL at Edge'],
        ['PCI DSS CDE demanding stateful IDS/IPS inspection', '**YES**', 'YES (inside PCI)', 'Cross-VN traffic forced through Fusion NGFW'],
        ['Prevent Printers/Cameras from talking peer-to-peer', 'No', '**YES**', 'Intra-VN `Printer -> Printer: Deny` SGACL'],
        ['Separate M&A subsidiary with overlapping `10.10.0.0/16`', '**YES**', 'No', 'SGTs cannot resolve overlapping IP routing'],
        ['Protect OT/SCADA HVAC PLCs from Corporate PCs', '**YES** (`OT_VN`)', 'YES (per device class)', 'Purdue boundary + stateful industrial DPI']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Department created as a dedicated VN (`HR_VN`) breaks access to printers, VoIP, and internal apps in `CORP_VN`',
        causes: ['Separate VNs cannot route directly to each other inside the SD-Access fabric; Fusion router/firewall lacks inter-VN leak/NAT policy or rules blocking `HR_VN -> CORP_VN`.'],
        resolution: ['Consolidate `HR` back into `CORP_VN` and assign an `HR_Users` SGT with SGACL permissions to internal apps/printers.', 'If compliance truly forces a separate VN, explicitly permit required ports across the Fusion Firewall (with symmetric routing!).']
      },
      {
        symptom: 'Catalyst Border runs slow/unstable or hits VRF-Lite peering scale warning after adding 25+ VNs',
        causes: ['Over-segmentation created a VN per business unit instead of per security/routing domain, multiplying BGP sessions, BFD timers, and Fusion sub-interfaces.'],
        resolution: ['Run a VN rationalization audit: merge VNs that share identical routing tables, egress firewalls, and compliance scopes into a single VN with granular SGTs.']
      }
    ],
    interviewQA: [
      { q: 'Why is creating one Virtual Network (VN) per corporate department considered an SD-Access anti-pattern?', a: 'B1-B2: Too many VNs multiply VRFs, Border BGP sessions, and firewall policies without adding real value. Senior Detail: Each VN creates a separate VRF/VNID across every Edge, a dedicated L3 VRF-Lite hand-off + eBGP session per Border, and forces all inter-department traffic to hairpin through the Fusion firewall. Best practice is 3–8 VNs for hard L3/compliance boundaries and SGTs for departmental micro-segmentation.', difficulty: 'Principal' },
      { q: 'Can two hosts in the same subnet (`10.20.22.0/24`) inside `CORP_VN` be blocked from talking to each other in SD-Access?', a: 'B1-B2: Yes—using SGT micro-segmentation (e.g., `Contractors -> Contractors: Deny`) on the Anycast Gateway / Edge ASIC. Senior Detail: SD-Access enables `cts role-based enforcement` across intra-VN SVIs and applies L2/L3 SGACLs in hardware even for same-subnet east-west traffic (`Intra-VN` micro-segmentation), eliminating the need for legacy PVLANs in most designs.', difficulty: 'Senior' },
      { q: 'What is the special purpose of `INFRA_VN` in Cisco SD-Access?', a: 'B1-B2: `INFRA_VN` isolates fabric infrastructure devices like Access Points and Extended Nodes from user VRFs. Senior Detail: It maps to the underlay Global Routing Table (VNID `4097` / default overlay) so APs reach Catalyst Center, WLCs, NTP, and CAPWAP/control-plane services securely without exposing fabric management IPs inside `CORP_VN` or `GUEST_VN`.', difficulty: 'Senior' },
      { q: 'When is a separate VN mandatory even if SGTs already exist?', a: 'B1-B2: When you need overlapping IP support, a separate routing/Internet exit, or mandatory stateful firewall inspection between zones. Senior Detail: SGACLs are stateless L3/L4 ACLs enforced on switches—they cannot perform IPS/App-ID/TLS decryption or separate overlapping RFC 1918 spaces. Compliance boundaries like PCI, OT/Purdue, or Guest DMZ demand separate VNs.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Rationalize an Over-Segmented 22-VN Campus Proposal Into a Lean Design',
      objectives: ['Separate macro-segmentation requirements from micro-segmentation rules', 'Minimize Fusion Firewall interfaces and BGP VRF-Lite sessions'],
      steps: [
        'Given 22 proposed VNs (HR, Legal, Sales, Dev, QA, Guest, PCI, CCTV, HVAC, Badges, Printers, VoIP, etc.), collapse them into 4–5 VNs + 12 SGTs.',
        'Count Border eBGP sessions saved (assuming dual Borders: `2 × (22 - 5) = 34` fewer BGP neighbors!).',
        'Flag which 2 cross-boundary flows still require stateful Fusion Firewall inspection.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Segmentation Design Guide', url: REFS.sdaSeg },
      { label: 'Cisco SD-Access Design Guide (CVD)', url: REFS.sdaDesign },
      { label: 'RFC 6830 — LISP Protocol Specification', url: REFS.rfc6830 }
    ]
  });

  // 6. Dynamic IP-to-SGT Bindings, Static SGT Mappings & Priority Precedence
  addTopic(cisco, CAT, SUB_POLICY, {
    id: 'sda5c4-policy-ip-sgt-bindings-precedence',
    title: 'Dynamic IP-to-SGT Bindings, Static SGT Mappings & Priority Precedence',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Control deterministic IP-to-SGT classification when multiple sources compete for the same IP address (ISE dynamic auth, CLI static host, subnet mapping, VLAN mapping, SXP, LISP/Cached) using Cisco TrustSec binding precedence rules.',
    tags: ['SD-Access', 'IP-SGT', 'Precedence', 'Static Mapping', 'Subnet Mapping', 'SISF', 'Device Tracking'],
    overview: 'A Catalyst 9000 Fabric Edge or Border switch can learn an IP-to-SGT binding from **six different sources simultaneously**: static host config (`CLI`), dynamic host authentication (`LOCAL` via 802.1X/MAB + SISF Device Tracking), `VLAN` mapping, `SXP`, `LISP` (remote fabric endpoint), or static `SUBNET` mapping. If an engineer unknowingly adds a broad `subnet` mapping or forgets that **`CLI` overrides `LOCAL`**, traffic gets classified under the wrong SGT—causing maddening, non-obvious SGACL drops.',
    keyConcepts: [
      { term: 'Exact Source Priority Order (IOS XE TrustSec)', detail: 'Highest to lowest priority on Catalyst 9000 (IOS XE 17.x): **`INTERNAL` (self/loopback)** > **`LOCAL` (802.1X/MAB dynamic host)** > **`CLI` (static host `/32`)** — *verify per IOS XE release! On some platforms/modes `CLI` host `/32` beats `LOCAL` vs `SXP`* > **`VLAN`** > **`SXP`** > **`SUBNET` (prefix `< /32`)** > **`UNKNOWN` (`0`)**. Always verify active precedence via `show cts role-based sgt-map all`!' },
      { term: 'Longest-Prefix Match + Source Tie-Break', detail: 'A `/32` host mapping always beats a `/24` subnet mapping regardless of lower-tier source. Only when prefix lengths match does source priority decide the winner (e.g., `/32 LOCAL` beats `/32 SXP`).' },
      { term: 'Device Tracking (SISF) Dependency for Dynamic Bindings', detail: '802.1X/MAB authenticates a **MAC address**, NOT an IP! SD-Access relies on **SISF (Switch Integrated Security Features / Device Tracking)** sniffing ARP/DHCP/ND to attach the endpoint’s IPv4/IPv6 address to its authenticated SGT and publish it to LISP + ISE.' }
    ],
    architectureDetails: [
      'Silent Precedence Trap on Border Nodes: Adding a broad `cts role-based sgt-map 10.0.0.0/8 sgt 50` catches unauthenticated external IPs—good as a fallback—**unless** a specific `/32` mapping via SXP fails to arrive, silently reclassifying a critical PCI server as SGT 50!',
      'IPv6 Privacy Extensions & Multi-IP Hosts: A single laptop may hold a link-local IPv6, SLAAC temporary IPv6, DHCPv6 address, and IPv4 address simultaneously. SISF Device Tracking policy (`IPDT_MAX_10`) must be sized high enough so secondary IPs do not get dropped from the SGT table.',
      'Precondition & Risk Warning: Avoid hard-coding `cts role-based sgt-map` static host entries directly on Fabric Edge CLI—Catalyst Center treats CLI overrides as out-of-band drift and will overwrite or conflict with dynamic ISE authorization.',
      'Deterministic Rollback: Remove conflicting static CLI entries with `no cts role-based sgt-map vrf <VN> <prefix> sgt <tag>` and confirm the expected `LOCAL` or `SXP` source reappears cleanly in `show cts role-based sgt-map all`.'
    ],
    cliConfigs: [
      {
        title: 'Fabric Border (IOS XE 17.12) — Inspect Competing IP-to-SGT Bindings & Sources (Simulated)',
        platform: 'Cisco Catalyst 9500 Fabric Border (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show cts role-based sgt-map vrf CORP_VN all
! IP Address            SGT   Source
! 10.10.50.0/24         50    CLI        (Shared Services subnet fallback)
! 10.10.50.10/32        52    SXP        (Exact /32 Active Directory SGT from ISE!)
! 10.20.22.45/32        4     LOCAL      (Dynamic 802.1X employee binding)
! 10.20.30.19/32        10    LISP       (Remote Edge contractor binding)

! Verify which SGT wins for a specific IP lookup
show cts role-based sgt-map vrf CORP_VN 10.10.50.10
! IPv4 address: 10.10.50.10, SGT: 52 (Active Directory), Source: SXP`
      },
      {
        title: 'Fabric Edge — Inspect SISF Device Tracking Link to IP-SGT (Simulated)',
        platform: 'Cisco Catalyst 9300 Fabric Edge (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show device-tracking database interface GigabitEthernet1/0/12
! Network Layer Address   Link Layer Address  Interface   vlan   prlvl  age   state    Time left
! 10.20.22.45             0050.56aa.1122      Gi1/0/12    1022   0005   12m   REACHABLE 288 s
! 2001:db8:20:22::45      0050.56aa.1122      Gi1/0/12    1022   0005   12m   REACHABLE 288 s

! Confirm exact hardware forwarding ASIC mapping (FED)
show platform software fed switch active cts role-based sgt-map ipv4 vrf CORP_VN 10.20.22.45`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `show cts role-based sgt-map vrf CORP_VN 10.10.50.10` resolves to `SGT 52 (SXP)` via longest-prefix match over the broader `10.10.50.0/24 -> 50 (CLI)` subnet rule. Device Tracking displays `REACHABLE` IPv4 and IPv6 bindings tied to MAC `0050.56aa.1122`.',
    comparisonTable: {
      title: 'Typical Cisco IOS XE IP-to-SGT Binding Sources',
      headers: ['Source Tag', 'How Learned', 'Prefix Granularity', 'Typical Priority / Role', 'Key Operational Caveat'],
      rows: [
        ['`INTERNAL`', 'Switch own IP / loopback', '`/32` or `/128`', 'Highest (local device SGT)', 'Assigned via CTS env-data / device SGT'],
        ['`LOCAL`', '802.1X / MAB / WebAuth + SISF', '`/32` or `/128`', 'Authoritative for access ports', 'Requires working ARP/DHCP/ND snooping'],
        ['`CLI` (Host)', 'Manual static `/32` entry', '`/32` or `/128`', 'Overrides SXP; check vs LOCAL per release', 'Causes drift if not managed in ISE/CatC'],
        ['`SXP`', 'Received from SXP Speaker (`TCP 64999`)', '`/32` or subnet', 'Below `LOCAL`; above broad CLI subnet', 'Watch stale entries after abrupt link loss'],
        ['`LISP`', 'Learned from Control-Plane Node', '`/32` or `/128`', 'Remote fabric host identity', 'Requires clean LISP EID registration'],
        ['`SUBNET` (CLI/ISE)', 'Static prefix mapping (`< /32`)', '`/8`–`/31`', 'Lowest non-zero fallback', 'Broad prefixes mask unmapped `SGT 0` hosts']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Host authenticates successfully via 802.1X (`Authz Success`) on ISE, yet `show cts role-based sgt-map` shows NO entry for its IP',
        causes: ['SISF Device Tracking (`device-tracking attach-policy`) missing or `IPDT_MAX` entry limit exceeded on the port.', 'Host has a static IP and hasn’t emitted ARP/gARP/DHCP since authentication finished.'],
        resolution: ['Inspect `show device-tracking database interface Gi1/0/x` to verify IP-to-MAC state is `REACHABLE`.', 'Confirm the Catalyst Center `IPDT_MAX_10` policy is attached and ping the host from the Anycast Gateway to trigger ARP discovery.']
      },
      {
        symptom: 'External AD server receives wrong SGT `50` instead of `52` after Border reload',
        causes: ['SXP peering to ISE was still reconnecting, so the broader static `/24` fallback rule (`50`) matched until `/32` SXP entries downloaded.'],
        resolution: ['Verify `show cts sxp connections brief` is `On` and inspect `show cts role-based sgt-map vrf CORP_VN <IP>` to confirm `/32 SXP` overwrote the `/24` fallback.']
      }
    ],
    interviewQA: [
      { q: 'Why does a `/32` SXP binding win over a `/24` CLI subnet binding on an SD-Access Border?', a: 'B1-B2: TrustSec performs longest-prefix match first before checking binding source priority. Senior Detail: Just like IP routing RIB lookup, a more specific `/32` host entry always beats a `/24` aggregate prefix regardless of whether the `/24` came from static CLI. This lets architects deploy coarse subnet fallbacks safely while overriding individual servers with `/32` SXP bindings.', difficulty: 'Senior' },
      { q: 'Why does SISF Device Tracking break IP-to-SGT mapping if misconfigured on a Fabric Edge port?', a: 'B1-B2: 802.1X/MAB authenticates the Layer 2 MAC address, not the IP address. Senior Detail: SISF snoops DHCP, ARP, and IPv6 Neighbor Discovery to correlate each MAC’s active IPv4/IPv6 addresses. Without that IP-MAC record, the switch cannot publish an IP-SGT binding into LISP/TrustSec or tag routed packets correctly.', difficulty: 'Senior' },
      { q: 'Why should architects check both the IOS XE control-plane `sgt-map` AND `platform software fed` hardware table during strange drops?', a: 'B1-B2: Sometimes the CPU software table shows the right SGT while the ASIC hardware table is stale or failed to program. Senior Detail: Programming mismatches between IOSd and FED (Forwarding Engine Driver) occur under TCAM exhaustion or rare IOS XE defects. Comparing `show cts role-based sgt-map` against `show platform software fed switch active cts ...` immediately isolates software vs ASIC desynchronization.', difficulty: 'Principal' },
      { q: 'What is the danger of using `cts role-based sgt-map 0.0.0.0/0 sgt X` on a Border node?', a: 'B1-B2: It masks every unauthenticated or unknown external IP under a trusted SGT, bypassing `SGT 0` controls. Senior Detail: Mapping the default route to a non-zero SGT effectively turns unknown Internet/partner traffic into a known group, breaking least-privilege SGACLs and destroying visibility into unmapped internal subnets during Audit/Monitor rollouts.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Resolve Multi-Source IP-to-SGT Precedence Conflicts',
      objectives: ['Predict winning SGT for 5 overlapping prefix/source combinations', 'Verify SISF Device Tracking dual-stack (IPv4 + IPv6) bindings'],
      steps: [
        'Given `10.10.50.0/24 (CLI -> 50)`, `10.10.50.10/32 (SXP -> 52)`, and `10.10.50.10/32 (LOCAL -> 54)`, determine the winner on a Fabric Edge and explain why.',
        'Trace what happens if a Windows laptop enables IPv6 temporary addresses on a port configured with `IPDT_MAX_2`.',
        'Document the exact CLI commands to compare control-plane vs FED ASIC bindings.'
      ]
    },
    references: [
      { label: 'Cisco IOS XE 17.12 TrustSec SGT-Map & Precedence Guide', url: REFS.iosxeCts },
      { label: 'Cisco SD-Access Segmentation Design Guide', url: REFS.sdaSeg },
      { label: 'Cisco ISE 3.3 TrustSec Bindings Guide', url: REFS.iseTrustsec }
    ]
  });

  // 7. Cisco TrustSec Policy Matrix Rollout: Monitor Mode, Audit, Selective Enforce, Full Enforce
  addTopic(cisco, CAT, SUB_POLICY, {
    id: 'sda5c4-policy-matrix-rollout-modes',
    title: 'Cisco TrustSec Policy Matrix Rollout: Monitor Mode, Audit, Selective Enforce, Full Enforce',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'De-risk enterprise TrustSec SGACL enforcement using a disciplined 4-stage rollout—Monitor Mode, Counter/Flow Audit, Selective Cell Enforcement, and Full Enforcement—with measurable zero-outage exit gates and instant per-cell rollback.',
    tags: ['SD-Access', 'TrustSec Matrix', 'Monitor Mode', 'Selective Enforce', 'Full Enforce', 'Zero Trust', 'Rollout'],
    overview: 'Turning on **Full Enforcement (`Deny`)** across a 10,000-user campus in one maintenance window is career-limiting. Production SD-Access deployments adopt a **4-stage phased rollout** in Cisco ISE / Catalyst Center: (1) **Monitor Mode (`monitor` flag per SGACL or Matrix cell)** logs what *would* be denied without dropping a single packet, (2) **Audit & Tuning** analyzes flow logs/counters to uncover shadow apps (legacy SNMP, print spoolers, SCCM ports), (3) **Selective Enforce** enforces low-risk/high-value cells first (e.g., `Guest -> Corp`, `IoT -> PCI`, `Contractors -> Prod`), and (4) **Full Enforce** locks down the remaining east-west cells and finally hardens `Unknown (0)` Default.',
    keyConcepts: [
      { term: 'Monitor Mode vs Permit-Log Mechanics', detail: 'In ISE/IOS XE, a **Monitor Mode** SGACL contains real `deny` ACEs with the **monitor flag enabled**: hardware ASIC matches the ACE, increments the `Monitored` / `HW-Permitted` counter, **and still forwards the packet**. Warning: Do NOT confuse `deny ... log` (which punts packets to the switch CPU and kills throughput!) with **TrustSec Monitor Mode** (hardware counters, zero punt!).' },
      { term: 'High-Value First (Selective Enforce Order)', detail: 'Enforce in descending risk-to-blast-radius ratio: (1) `Unauthenticated / Quarantine -> Any`, (2) `Contractors / IoT / Cameras / Printers -> Corp Servers & Peer-to-Peer`, (3) `Employees -> PCI / Admin / OT`, and (4) `Unknown (0) -> Any` **last**.' },
      { term: 'Dual-Matrix / Defensible Change Windows', detail: 'Every SGACL cell switches independently between Monitor and Enforce via RADIUS CoA—if enforcement breaks a hidden finance macro app, you flip **only that one cell** back to Monitor in < 30 seconds without disabling TrustSec campus-wide.' }
    ],
    architectureDetails: [
      'Hardware Counter Reset Discipline: Always record baseline timestamps and clear counters (`clear cts role-based counters`) immediately after entering Monitor Mode, then observe **at least one full business cycle** (including month-end backups, patch Tuesday, and quarterly audits!) before enforcing high-impact server cells.',
      'CPU Punt Warning (`log` keyword): Adding `log` to high-volume ACEs in Catalyst 9300/9500 SGACLs forces matched flows to punt to control-plane CPU (`IOSd`). Use **ASIC hardware counters** (`show cts role-based counters`) or **Flexible NetFlow / Encrypted Traffic Analytics** exported to Stealthwatch/SIEM for visibility instead of `log`!',
      'Precondition & Risk Warning: Never toggle ISE’s global `RBACL Monitor All` knob off unexpectedly—if dozens of legacy SGACLs were written defensively assuming Monitor All was active, disabling it enforces **all** of them simultaneously across every switch.',
      'Deterministic Rollback: Toggle an offending cell back to `Monitor` in ISE TrustSec Matrix (or Catalyst Center Group-Based Access Control) and push `Deploy`; CoA restores packet forwarding within seconds while preserving counter visibility for RCA.'
    ],
    cliConfigs: [
      {
        title: 'Fabric Edge (IOS XE 17.12) — Inspect Monitor Mode Counters Without Dropping Traffic (Simulated)',
        platform: 'Cisco Catalyst 9300 Fabric Edge (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show cts role-based permissions from 12 to 4
! IPv4 Role-based permissions from group 12:Printers to group 4:Employees:
!   Deny_Printer_Lateral-00 (MONITOR)
! RBACL Monitor All for Dynamic Policies : FALSE

show cts role-based counters | include ^12
! From    To      SW-Denied  HW-Denied  SW-Permitted  HW-Permitted  SW-Monitor  HW-Monitor
! 12      4       0          0          0             12054         0           842
! Note: 842 flows hit DENY ACEs in ASIC hardware (HW-Monitor) — zero packets dropped!
! Action: Pull NetFlow/telemetry for 12->4 to identify those 842 hits before enforcing.`
      },
      {
        title: 'Operational Rollout Check — Verify Global Monitor Override Is OFF Before Selective Enforce (Simulated)',
        platform: 'Cisco Catalyst 9500 / 9300 (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show cts role-based permissions default
! Ensure RBACL Monitor All is FALSE before promoting individual cells to Enforce!
show run | include cts role-based monitor
! (Empty output confirms no global CLI override masking enforced cells)

! Safe counter baseline reset before a 14-day Audit window (non-disruptive)
clear cts role-based counters`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `show cts role-based counters` displays non-zero `HW-Monitor` hits (`842`) with `HW-Denied = 0` for `Printers (12) -> Employees (4)`, proving Monitor Mode tracks would-be drops in ASIC hardware with zero production outage and zero CPU punt.',
    comparisonTable: {
      title: '4-Stage Cisco TrustSec Policy Matrix Rollout Plan',
      headers: ['Stage', 'Duration (Typical)', 'Drop Behavior', 'Primary Tooling', 'Exit Gate to Advance'],
      rows: [
        ['**1. Monitor Mode**', '2–4 weeks', 'Zero drops (tracks `HW-Monitor`)', 'ISE Matrix + `show cts role-based counters` + NetFlow', 'All top talkers & shadow apps mapped to SGTs'],
        ['**2. Audit & Tune**', '2–4 weeks (1 month-end)', 'Zero drops (ACE refinement)', 'SIEM/SNA/Catalyst Center GBAC Analytics', '`HW-Monitor` hits = 0 or confirmed malicious'],
        ['**3. Selective Enforce**', '4–8 weeks (wave-based)', 'Drops ONLY chosen cells', 'Per-cell Enforce toggle via CoA', 'Zero Sev-1/Sev-2 tickets per wave'],
        ['**4. Full Enforce**', 'Ongoing BAUs', 'All cells + `Unknown (0)` hardened', 'Quarterly matrix review + automated CI/CD check', '100% policy coverage & documented exceptions']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A cell was promoted from Monitor to Enforce in ISE, yet switches keep forwarding denied traffic and incrementing `HW-Monitor`',
        causes: ['Local CLI `cts role-based monitor` override (`RBACL Monitor All = TRUE`) still active on the Fabric Edge switch.', 'CoA refresh missed the switch due to `UDP 1700` firewall drop.'],
        resolution: ['Run `show cts role-based permissions from X to Y` and check `RBACL Monitor All`.', 'Remove global monitor CLI override only after verifying all other cells are intentionally ready, then execute `cts refresh policy`.']
      },
      {
        symptom: 'Fabric Edge CPU spikes to 85% immediately after enabling a detailed SGACL audit policy',
        causes: ['Engineer added the `log` keyword to high-volume `permit`/`deny` ACEs instead of using hardware TrustSec Monitor Mode or NetFlow.'],
        resolution: ['Remove `log` keyword from SGACL ACEs immediately via ISE and rely on `HW-Monitor` / `HW-Denied` counters plus hardware NetFlow/Stealthwatch export.']
      }
    ],
    interviewQA: [
      { q: 'What is the difference between TrustSec Monitor Mode and adding the `log` keyword to an SGACL ACE?', a: 'B1-B2: Monitor Mode counts would-be drops safely in hardware; `log` punts matched packets to the switch CPU and can cripple performance. Senior Detail: In Monitor Mode, the ASIC matches ACEs and increments `HW-Monitor` counters while forwarding packets at line rate. Adding `log` on busy flows forces punt-to-CPU for every matched packet (throttled and CPU-spiking), making it unsafe for campus-wide auditing.', difficulty: 'Senior' },
      { q: 'Why should an audit window cover at least one full month-end cycle before moving server SGACLs to Full Enforce?', a: 'B1-B2: Rare scheduled jobs (backups, billing, patching, compliance scans) only run monthly and can be missed in a 48-hour test. Senior Detail: A 72-hour Monitor Mode sweep routinely misses monthly backup agents, patch Tuesday SCCM traffic, and quarterly finance exports. Running at least 30 days—ideally paired with NetFlow to map specific destination ports—eliminates surprise Sev-1 outages.', difficulty: 'Senior' },
      { q: 'In what order should you selectively enforce cells in a greenfield/brownfield campus?', a: 'B1-B2: Start with low-blast-radius, high-risk groups (IoT, Printers, Cameras, Contractors, Quarantine), leaving Core Infrastructure and `Unknown (0)` for last. Senior Detail: Locking down `Printers -> Printers` or `Cameras -> Corp` immediately reduces lateral attack surface while carrying minimal business risk. Hardening `Unknown (0) -> Any` is strictly the final step once every external subnet and server has an audited SGT mapping.', difficulty: 'Principal' },
      { q: 'If enforcing `Employees -> Finance_Servers` breaks a critical legacy app at 10:00 AM, what is the fastest surgical rollback?', a: 'B1-B2: Flip only that single matrix cell back to Monitor Mode in ISE/Catalyst Center and deploy. Senior Detail: ISE sends a CoA (`UDP 1700`) affecting only the `{Employees, Finance_Servers}` cell, restoring connectivity in under 30 seconds while leaving all other enforced SGACLs intact and capturing `HW-Monitor` counters to identify the exact missing TCP/UDP port.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Build a 4-Wave Selective Enforcement Schedule & Rollback Playbook',
      objectives: ['Sequence 10 matrix cells by security gain vs blast radius', 'Define quantitative Monitor-to-Enforce promotion criteria'],
      steps: [
        'Rank 10 SGT pairs (e.g., `Guest -> Corp`, `Cameras -> Servers`, `Contractors -> Prod`, `Employees -> PCI`, `Unknown -> Any`) into Waves 1–4.',
        'Specify exact `show cts role-based counters` and NetFlow verification steps to execute 24 hours before and 1 hour after each wave.',
        'Write a 3-step surgical rollback procedure if Wave 3 causes an app timeout (without disabling `cts role-based enforcement` globally!).'
      ]
    },
    references: [
      { label: 'Cisco ISE 3.3 TrustSec Policy Rollout & Monitor Mode', url: REFS.iseTrustsec },
      { label: 'Cisco SD-Access Segmentation Design Guide', url: REFS.sdaSeg },
      { label: 'Cisco IOS XE 17.12 RBACL Hardware Counters', url: REFS.iosxeCts }
    ]
  });

  // 8. TCAM Resource Consumption for SGACLs & Matrix Scale Limits on Catalyst 9200/9300/9500
  addTopic(cisco, CAT, SUB_POLICY, {
    id: 'sda5c4-policy-tcam-scale-c9k',
    title: 'TCAM Resource Consumption for SGACLs & Matrix Scale Limits on Catalyst 9200/9300/9500',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Size TrustSec SGACL deployments accurately against UADP ASIC TCAM budgets on Catalyst 9200, 9300, and 9500 platforms to prevent silent software-punt fallbacks, `TCAM_FULL` errors, and asymmetric policy drops as SGT counts grow.',
    tags: ['SD-Access', 'TCAM', 'UADP', 'Catalyst 9200', 'Catalyst 9300', 'Catalyst 9500', 'SGACL Scale', 'SDMS'],
    overview: 'Even though Cisco TrustSec scales **orders of magnitude better** than IP-based ACLs (grouping 10,000 IPs under 1 SGT), **TCAM memory on Catalyst 9200, 9300, and 9500 switches is still finite**! A Fabric Edge switch downloads **only the SGACLs relevant to SGTs locally present (source/dest) on that switch**—so **unique `(sSGT, dSGT) × ACE` expansion** drives hardware usage. Pushing a sprawling 50×50 matrix filled with 40-line SGACLs plus dACLs, PBR, and QoS onto a compact Catalyst 9200/9300 can overflow the **Security ACL / SGACL TCAM slice**, triggering hardware programming failures or CPU punting!',
    keyConcepts: [
      { term: 'Relevant-Policy Download (Huge Scale Advantage)', detail: 'A Fabric Edge does **not** store the entire enterprise TrustSec matrix! It only downloads SGACLs matching SGTs currently authenticated locally (as `dSGT`) and their permitted/denied `sSGT` peers. Note: A **Border node** sees traffic across ALL VRFs/SGTs and therefore bears the heaviest TCAM pressure.' },
      { term: 'Cartesian Multiplication & L4 Port-Range Expansion (LOUs)', detail: 'Using `gt`, `lt`, `neq`, or `range` TCP/UDP operators consumes **Logical Operation Units (LOUs)**; once LOUs saturate, the ASIC explodes a single ACE into multiple TCAM entries! Worse, applying one 30-line SGACL to 20 `(sSGT, dSGT)` cells multiplies TCAM entries (`20 × 30 = 600` entries) if not deduplicated cleanly by the platform.' },
      { term: 'SDM Template Selection (Catalyst 9200 vs 9300 vs 9500)', detail: 'UADP 2.0/3.0 ASICs divide TCAM among L2/L3 forwarding, QoS, Security ACLs (RACL/PACL/dACL/SGACL), and NetFlow. Catalyst 9200 has far smaller ACL/SGACL scale than 9300/9300X/9500—always check the **Cisco Verified Scale / SDM Datasheet** for the exact SKU and IOS XE train before deploying large matrices!' }
    ],
    architectureDetails: [
      'Illustrative Scale Orientation (Always verify exact Cisco release notes for your PID!): Catalyst 9200/9200L (UADP Mini) targets smaller access closets (`~1–2K` security ACL/SGACL entries depending on SDM); Catalyst 9300/9300X (UADP 2.0/2.0-XL) handles substantially higher access/policy scale (`~5K–18K` ACL/SGACL entries via SDM `access`/`distribution`); Catalyst 9500/9500H (UADP 3.0 / Silicon One) scales much further for Borders/Aggregation.',
      'Dual-Stack IPv4 + IPv6 Multiplier: Every dual-stack SGACL consumes **2× to 4× more TCAM width** for IPv6 entries (128-bit addresses vs 32-bit IPv4) on many UADP ASIC generations. A compact IPv4-only policy can silently overflow TCAM the day IPv6 is enabled across VNs.',
      'Precondition & Risk Warning: Changing the Switch Database Manager (`sdm prefer`) template **requires a full switch/stack reload**! Never alter SDM templates during business hours, and never combine large per-user **dACLs** + large **SGACLs** on the same Catalyst 9200/9300 closet without auditing `show platform hardware fed ... tcam utilization`.',
      'Deterministic Rollback: Record the pre-change `sdm prefer` setting and full TCAM snapshot before resizing; if an SGACL push causes `RBACL TCAM full` syslog alerts, immediately simplify redundant SGACLs to `Permit/Deny IP` aggregates or move non-critical enforcement to the Border/NGFW, then reload back to the prior SDM template if altered.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9300 Fabric Edge (IOS XE 17.12) — Audit Security / SGACL TCAM Utilization (Simulated)',
        platform: 'Cisco Catalyst 9300 Fabric Edge (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show platform hardware fed switch active fwd-asic resource tcam utilization
! Table                                         Subtype   Dir  Max   Used  %Used  V4    V6
! Security ACL IPv4/IPv6 (SGACL/RACL/dACL)      TCAM      IN   5120  1842  35.9%  1410  432
! Security ACL IPv4/IPv6 (SGACL/RACL/dACL)      TCAM      OUT  5120  3890  75.9%  2950  940  <-- Egress SGACL pressure!
! LOU Operators                                 REG       --   256   184   71.8%  --    --

show sdm prefer
! The current template is "access" template (check exact PID/release notes).
show cts role-based permissions | count lines`
      },
      {
        title: 'Inspect Policy Matrix Cell Count & Detect Hardware Programming Errors (Simulated)',
        platform: 'Cisco Catalyst 9500 Fabric Border (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show logging | include TCAM|RBACL|CTS|FED.*ERR
! %FED_ACL-3-TCAM_FULL: Security ACL OUT TCAM exhausted for RBACL region (illustrative)

! Count active downloaded SGACLs and compare SW vs HW programmed cells
show cts role-based permissions summary
show platform software fed switch active cts role-based counters | exclude 0$
! Non-zero SW-Denied / SW-Permitted alerts indicate TCAM overflow or unsupported ACE!`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `fwd-asic resource tcam utilization` shows `Security ACL OUT` at `75.9%` (`3890 / 5120`), highlighting egress SGACL pressure and `LOU Operators` at `71.8%` before a full outage occurs. Zero `TCAM_FULL` syslogs appear under steady state.',
    comparisonTable: {
      title: 'Illustrative Catalyst 9000 TrustSec TCAM & Scale Factors (Verify Exact Release Notes)',
      headers: ['Platform Family', 'ASIC Family', 'Typical Fabric Role', 'Relative SGACL/TCAM Headroom', 'Primary Scaling Bottleneck'],
      rows: [
        ['**Catalyst 9200 / 9200L**', 'UADP Mini', 'Small branch Edge (limited SDA features)', 'Low (check exact PID limits)', 'Small Security ACL slice; avoid large dACL+SGACL mix'],
        ['**Catalyst 9300 / 9300L**', 'UADP 2.0', 'Standard Campus Fabric Edge', 'Moderate (`access`/`security` SDM)', 'Egress `OUT` Security TCAM + IPv6 double-width + LOUs'],
        ['**Catalyst 9300X**', 'UADP 2.0-XL', 'High-density Edge / Small Border', 'High (expanded TCAM/MACsec)', 'Large multi-VN + IPv6 SGACL matrices'],
        ['**Catalyst 9500 / 9500H**', 'UADP 3.0 / Silicon One', 'Fabric Border / Control-Plane / Spine', 'Very High (verify Silicon One model)', 'Sees ALL SGTs/VRFs; LOU/ACE explosion at scale']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Switch logs `%FED_ACL-3-TCAM_FULL` and traffic between newly authenticated SGTs either drops or punts to CPU with massive latency',
        causes: ['Egress `Security ACL OUT` TCAM slice exhausted by overlapping dACLs + overly verbose SGACLs + dual-stack IPv6 ACEs.', 'Too many `gt`/`lt`/`range` operators exhausted LOU registers, triggering TCAM ACE expansion.'],
        resolution: ['Eliminate redundant **dACLs** where SGT/SGACL already covers the policy (don’t enforce twice!).', 'Consolidate fine-grained port ranges into fewer SGACL templates or move complex L4 inspection to the Fusion NGFW.', 'Evaluate reloading into a higher-ACL `sdm prefer` template during a maintenance window or upgrading overloaded Borders to 9300X/9500H.']
      },
      {
        symptom: 'Adding 10 IPv6 subnets causes `OUT` Security ACL TCAM utilization to jump by 40% overnight',
        causes: ['Each IPv6 ACE occupies 2×–4× wider TCAM entries than an IPv4 ACE on UADP ASICs.'],
        resolution: ['Re-run `fwd-asic resource tcam utilization` specifically inspecting `V4` vs `V6` columns.', 'Budget IPv6 SGACLs explicitly and test worst-case matrix size in lab hardware before enabling dual-stack TrustSec campus-wide.']
      }
    ],
    interviewQA: [
      { q: 'Why does a Fabric Edge switch rarely need to hold the entire enterprise TrustSec Matrix in TCAM?', a: 'B1-B2: It downloads only SGACLs relevant to SGTs currently present on that switch. Senior Detail: Because TrustSec uses relevant-policy download triggered by local authentications, an access switch with only `Employees`, `Printers`, and `VoIP` skips all `OT`/`PCI`/`Lab` SGACLs. In contrast, a **Fabric Border** carries traffic for every VN and SGT, making Border TCAM utilization the true campus ceiling.', difficulty: 'Principal' },
      { q: 'Why can combining `range` / `neq` port operators inside SGACLs suddenly explode TCAM usage?', a: 'B1-B2: The switch ASIC runs out of LOU (Logical Operation Unit) registers and splits one line into many TCAM entries. Senior Detail: ASICs accelerate port comparisons (`range`, `gt`, `lt`, `neq`) using a small pool of LOU hardware registers (~128–256 depending on platform). Once depleted, every range rule expands into multiple binary mask ACEs, rapidly consuming the `OUT` Security ACL TCAM slice.', difficulty: 'Principal' },
      { q: 'Why is combining large dynamic ACLs (dACLs) AND SGACLs on the same Catalyst 9300 port risky for TCAM?', a: 'B1-B2: Both share the same finite Security ACL TCAM resource on the switch ASIC. Senior Detail: dACLs consume per-endpoint/per-port unique entries (scaling with endpoints!), defeating TrustSec’s role-aggregation benefit. Use SGACLs for steady-state segmentation and reserve dACLs strictly for narrow pre-auth/posture/quarantine exceptions.', difficulty: 'Senior' },
      { q: 'Why should architects audit `Security ACL OUT` specifically on SD-Access switches?', a: 'B1-B2: Because TrustSec SGACLs are enforced on egress, consuming the `OUT` TCAM slice heavily. Senior Detail: Engineers often inspect only ingress ACL utilization and assume 70% headroom remains, while egress `OUT` TCAM quietly hits 99% from SGACL enforcement and triggers `TCAM_FULL` on the next ISE CoA push.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Estimate SGACL TCAM Footprint & Refactor an Exploding Matrix',
      objectives: ['Detect LOU/IPv6/dACL multipliers using simulated FED output', 'Refactor per-user dACLs + bloated SGACLs into a lean role matrix'],
      steps: [
        'Given `OUT` TCAM at `75.9%` (`3890/5120`) and `LOUs` at `71.8%` (`184/256`), identify 3 immediate changes that cut TCAM entries by `> 40%` without weakening security.',
        'Calculate the projected impact of enabling dual-stack IPv6 across all 25 existing IPv4 SGACLs (assume 2× width multiplier).',
        'Document a safe reload checklist for changing `sdm prefer` on a dual-member Catalyst 9300 stack.'
      ]
    },
    references: [
      { label: 'Cisco IOS XE 17.12 TrustSec TCAM & Scale Configuration Guide', url: REFS.iosxeCts },
      { label: 'Cisco SD-Access Segmentation Design Guide', url: REFS.sdaSeg },
      { label: 'Cisco SD-Access Deployment Guide (CVD)', url: REFS.sdaDeploy }
    ]
  });

  // 9. Cross-Domain Policy Consistency: SD-Access Edge to NGFW (Firepower/PAN-OS) & Data Center
  addTopic(cisco, CAT, SUB_POLICY, {
    id: 'sda5c4-policy-cross-domain-ngfw-dc',
    title: 'Cross-Domain Policy Consistency: SD-Access Edge to NGFW (Firepower/PAN-OS) & Data Center',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Maintain unified identity-based policy from the SD-Access campus edge through Cisco Firepower (FTD/FMC) or Palo Alto Networks (PAN-OS) NGFWs into Data Center fabrics (ACI EPGs / NX-OS EVPN) without losing SGT identity across routing boundaries or duplicating fragile IP address lists.',
    tags: ['SD-Access', 'Cross-Domain', 'Firepower', 'FMC', 'PAN-OS', 'NGFW', 'ACI', 'pxGrid', 'SXP'],
    overview: 'Campus SGTs are pointless if identity evaporates at the Data Center firewall! **Cross-domain policy consistency** carries the campus user’s role (`SGT`, AD group, posture) from **SD-Access Edge → Border → NGFW (Firepower/PAN-OS) → Data Center (ACI EPG / VXLAN EVPN)** so firewall rules match **`Contractors → PCI_Web_EPG`** instead of brittle `10.20.22.0/24 → 10.100.40.0/24`. Integration differs cleanly by vendor: **Cisco Firepower (FMC)** consumes SGTs natively via **pxGrid 2.0** (and optionally inline CMD/SXP), while **Palo Alto PAN-OS** consumes **ISE identity/SGT metadata via pxGrid/syslog/User-ID or Dynamic Address Groups (DAGs)**—and **Cisco ACI** exchanges SGT↔EPG contracts via **ISE/Multi-Domain integration**!',
    keyConcepts: [
      { term: 'Cisco Firepower (FMC / FTD) + ISE pxGrid', detail: 'FMC subscribes to ISE **pxGrid 2.0** (or optional SXP/CMD) to pull real-time IP→SGT mappings, Security Group Names, AD users, and posture status. FTD Access Control Policies then match **`ISE Attributes > SGT`** alongside App-ID, IPS, and TLS decryption—no manual subnet edits when campus users roam!' },
      { term: 'Palo Alto PAN-OS + ISE (User-ID / Dynamic Address Groups)', detail: 'PAN-OS does **not** parse Cisco CMD (`0x8909`) inline on the wire! Instead, architects feed ISE **session/SGT attributes** into PAN-OS via **pxGrid/Panorama plugin, API/XML User-ID, or ISE Syslog Listener** populating **Dynamic Address Groups (DAGs)** (`tag: sgt_Contractors`). Policy rules match DAG + User-ID + App-ID.' },
      { term: 'Campus SGT ↔ Data Center ACI EPG Contract Translation', detail: 'Across an SD-Access Border ↔ ACI Border Leaf boundary, **SGTs map to ACI EPGs/pcTags** via **ISE-ACI Integration (sx/pxGrid/SXP)** or static external-EPG subnet bindings. Never run two competing authorities editing the same contract—define one source of truth (ISE for identity roles, ACI for DC app tiers).' }
    ],
    architectureDetails: [
      'Split Responsibility Best Practice: Let **SD-Access Edge SGACLs** stop fast east-west L3/L4 lateral movement inside the campus (`Printer -> Laptop: Deny`). Let **Fusion NGFWs** enforce stateful L7 inspection, App-ID, IPS, URL filtering, and TLS decryption at **cross-VN / Campus-to-DC / Internet** boundaries.',
      'NAT & Proxy Blind Spot: If a Fusion router or branch firewall performs **Source NAT (SNAT)** before traffic reaches the NGFW, the NGFW sees the **translated IP**, breaking pxGrid/SXP IP-to-SGT lookup! Always place identity-aware NGFWs **before** outbound SNAT (or propagate identity inside HTTP/XFF/proxy logs).',
      'Precondition & Risk Warning: Switching NGFW policies from IP-subnet rules to SGT/DAG rules before validating pxGrid/User-ID ingestion lag leaves roaming Wi-Fi users temporarily unmatched (`unknown` user/tag → dropped by strict rules!). Run parallel shadow/hit-count logging first.',
      'Deterministic Rollback: Keep legacy IP-prefix firewall rules disabled directly below new SGT/DAG rules during cutover; if pxGrid/DAG sync lags or fails, re-enable the subnet fallback rule cleanly while troubleshooting the telemetry feed.'
    ],
    cliConfigs: [
      {
        title: 'Cisco FTD / FMC — Verify pxGrid IP-to-SGT Mapping Cache (Simulated)',
        platform: 'Cisco Secure Firewall FTD 7.4 CLI (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show user-identity sgt all
! Total SGT mappings received from ISE pxGrid: 14,820
! IP Address        SGT ID  SGT Name        User            VRF/Realm
! 10.20.22.45       4       Employees       j.smith@corp    CORP_AD
! 10.20.22.88       10      Contractors     c.lee@vendor    CONTRACTOR_AD

! Verify real-time session lookup in FTD LINA/Snort ADI engine
show adi users ip 10.20.22.45
show user-identity active-sessions count`
      },
      {
        title: 'Palo Alto PAN-OS 11.1 — Verify Dynamic Address Group (DAG) Fed by ISE (Simulated)',
        platform: 'Palo Alto Networks PAN-OS 11.1 CLI (Simulated)',
        code: `# Simulated evidence (Device tested: 0) — RFC 1918 lab IPs
show object registered-ip tag sgt_Contractors
# registered IP       tags               source
# 10.20.22.88         sgt_Contractors    ise-pxgrid-sync
# 10.20.22.91         sgt_Contractors    ise-pxgrid-sync

show user ip-user-mapping ip 10.20.22.45
# IP              Vsys   From    User                    IdleTimeout(s)
# 10.20.22.45     vsys1  XMLAPI  corp\\j.smith            2698

test security-policy-match from CORP_VN to DC_PCI source 10.20.22.88 destination 10.100.40.15 protocol 6 destination-port 443`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Cisco FTD displays `14,820` live pxGrid IP-to-SGT mappings in `show user-identity sgt all`. PAN-OS displays `10.20.22.88` dynamically registered inside `sgt_Contractors` via `ise-pxgrid-sync`, matching the intended App-ID/DAG policy without manual IP address-group updates.',
    comparisonTable: {
      title: 'Cross-Domain Identity Handoff Options (SD-Access → NGFW / DC)',
      headers: ['Target Platform', 'Reads Inline CMD?', 'Recommended Identity Feed', 'Policy Match Object', 'Latency / Caveat'],
      rows: [
        ['**Cisco FTD / FMC**', 'No (CMD stripped; use pxGrid/SXP)', '**pxGrid 2.0** (primary) / SXP', 'ISE Attribute (`SGT` + User + Posture)', 'Near-real-time; verify ADI sync health'],
        ['**Palo Alto PAN-OS**', 'No (`0x8909` unsupported)', '**pxGrid / Panorama / XML User-ID / Syslog**', 'Dynamic Address Group (`sgt_*`) + User-ID', 'Watch roaming IP churn & API rate limits'],
        ['**Cisco ACI (DC Fabric)**', 'Border Leaf translates via ISE/SXP', '**ISE–ACI Integration** (SXP/pxGrid)', 'EPG / External EPG (`pcTag`) Contracts', 'Avoid overlapping SGT↔EPG authorities'],
        ['**NX-OS VXLAN EVPN**', 'Hardware-dependent (select Cloud Scale)', 'Inline SGT or SXP/pxGrid to DC FW', 'DCI NGFW or VRF/SGACL (where supported)', 'Confirm exact Nexus 9300/9500 SKU matrix']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Campus user roams to a new VLAN/IP and is temporarily blocked by PAN-OS/FTD rule matching `sgt_Employees`',
        causes: ['pxGrid/User-ID ingestion lag (or missed accounting update) left the firewall matching the user’s previous IP address.', 'DHCP lease renewed faster than stale IP-to-SGT mapping purged, causing two users to collide on one IP mapping.'],
        resolution: ['Inspect `show user-identity sgt` (FTD) or `show object registered-ip` (PAN-OS) for timestamp freshness.', 'Ensure ISE sends Accounting-Start/Interim updates cleanly, tighten User-ID/pxGrid timeouts, and check for duplicate IPs across DHCP scopes.']
      },
      {
        symptom: 'FTD rule referencing `SGT = Contractors` shows zero hits even though pxGrid status is `Connected`',
        causes: ['Source NAT on an upstream router rewrote `10.20.22.88` to a NAT pool IP before packets hit FTD.', 'Virtual System / Realm mismatch prevented ADI from mapping the IP to the policy zone.'],
        resolution: ['Verify packet source IP on FTD capture matches the real campus IP listed in `show user-identity sgt`.', 'Move SNAT downstream of FTD or verify VRF/Realm mapping inside FMC ISE integration settings.']
      }
    ],
    interviewQA: [
      { q: 'Does Palo Alto PAN-OS natively parse Cisco TrustSec inline CMD (`0x8909`) tags on Ethernet frames?', a: 'B1-B2: No—PAN-OS does not consume inline Cisco CMD tags directly on data-plane interfaces. Senior Detail: To preserve SD-Access SGT identity on Palo Alto firewalls, architects ingest ISE session/SGT telemetry via pxGrid/Panorama plugin, XML API User-ID, or syslog parsers into Dynamic Address Groups (DAGs), then match DAG + User-ID + App-ID in security policy—while disabling upstream SNAT.', difficulty: 'Principal' },
      { q: 'Why should you keep L7 inspection (App-ID/IPS/TLS) on the NGFW instead of trying to replicate everything in switch SGACLs?', a: 'B1-B2: Switch SGACLs are stateless Layer 3/4 ACLs—they cannot inspect application payloads, signatures, or encrypted flows. Senior Detail: Catalyst ASICs enforce fast, line-rate east-west L3/L4 isolation inside a VN. Stateful L7 controls belong at the cross-VN / Campus-to-DC / Internet choke point on dedicated NGFWs fed by pxGrid identity.', difficulty: 'Senior' },
      { q: 'What breaks pxGrid-based firewall matching immediately if inserted between SD-Access Border and the NGFW?', a: 'B1-B2: Source NAT (SNAT) hides the real endpoint IP that ISE mapped to the SGT. Senior Detail: pxGrid/SXP correlate `{IP -> SGT}`. If an intermediate router/LB translates client IPs into a shared pool before the firewall inspects the flow, the NGFW lookup misses completely (or matches the wrong user!). Keep traffic un-NATted until after the NGFW.', difficulty: 'Senior' },
      { q: 'How do Campus SGTs align cleanly with Cisco ACI EPGs across a Campus-to-DC border?', a: 'B1-B2: Keep ISE as the user-role authority and ACI as the DC application-tier authority, translating via ISE–ACI integration or SXP/L3Out. Senior Detail: Map campus SGTs (`Employees`, `Contractors`) into external/translated EPG contracts via pxGrid/SXP or a Fusion NGFW sitting between the SD-Access Border and ACI Border Leaf. Avoid maintaining duplicate conflicting subnet tables manually on both controllers.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: End-to-End Policy Translation Architecture (Campus → NGFW → ACI)',
      objectives: ['Design unified role naming across ISE, FTD/PAN-OS, and ACI', 'Prevent SNAT and User-ID lag blind spots'],
      steps: [
        'Trace a Contractor (`10.20.22.88`, `SGT 10`) opening HTTPS to a PCI web server (`10.100.40.15`, ACI `Web_EPG`). Show every identity lookup at Edge, Border, NGFW, and ACI.',
        'Identify where placing SNAT would break policy and move it to the exact safe hop.',
        'Define a fallback operational runbook if the pxGrid link to FMC/Panorama fails for 30 minutes.'
      ]
    },
    references: [
      { label: 'Cisco Secure Firewall 7.4 TrustSec & pxGrid Integration', url: REFS.fmcSxp },
      { label: 'Palo Alto PAN-OS 11.1 User-ID / Dynamic Mapping Docs', url: REFS.panIse },
      { label: 'Cisco SD-Access Segmentation Design Guide', url: REFS.sdaSeg }
    ]
  });

  // 10. Policy Plane Troubleshooting: Stale SGTs, ISE Sync Failures, show cts role-based counters
  addTopic(cisco, CAT, SUB_POLICY, {
    id: 'sda5c4-policy-tshoot-stale-sgt-sync',
    title: 'Policy Plane Troubleshooting: Stale SGTs, ISE Sync Failures & Role-Based Counters',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Apply a systematic, evidence-driven 6-step troubleshooting workflow to isolate SD-Access policy plane failures—stale IP-to-SGT bindings, dead CoA updates, missing VXLAN-GPO tags, SGACL counter mismatches, and silent ISE/Catalyst Center sync divergence.',
    tags: ['SD-Access', 'Troubleshooting', 'Stale SGT', 'CoA', 'show cts role-based counters', 'ISE Sync', 'FED'],
    overview: 'When a user reports **"my app worked yesterday, fails today after moving desks or a policy update"**, random config resets waste hours. Principal engineers dissect the SD-Access policy plane **strictly in packet order**: (1) **Identity / AuthZ** on Ingress Edge (`access-session` + SISF), (2) **IP→SGT Binding** (`sgt-map` + LISP EID registration), (3) **Inline Transport** (`VXLAN-GPO` / `CMD` / `SXP`), (4) **ISE Sync & Policy Download** (`environment-data` + `permissions`), (5) **Egress ASIC Programming** (`FED` + `TCAM` + `SVI enforcement`), and (6) **Counter Proof** (`HW-Denied` vs `SW-Denied` vs `HW-Monitor`).',
    keyConcepts: [
      { term: 'Stale IP-to-SGT Binding Symptoms', detail: 'Occurs after rapid DHCP reuse, ungraceful Wi-Fi/wired roam, silent link flap, or broken SXP delete withdrawal. The old user’s SGT lingers on the IP, causing mysterious intermittent access denials or privilege leakage until `device-tracking` aging or LISP mobility timeout clears it.' },
      { term: '3-Layer Desync Trap (ISE UI vs Switch IOSd vs FED ASIC)', detail: 'A policy can look green in Catalyst Center/ISE (Layer 1) while IOSd on the switch holds an old generation ID (Layer 2 — missed CoA), OR IOSd holds the new rule while the hardware ASIC (Layer 3 — FED) failed to program due to `TCAM_FULL`. Always verify all three!' },
      { term: 'Counter Triage Delta Method', detail: 'Run `show cts role-based counters`, wait 10 seconds while reproducing the failing ping/TCP SYN, and rerun—only a **delta increment** in `HW-Denied` or `SW-Denied` for the exact `{sSGT, dSGT}` pair proves TrustSec actually dropped the packet (rather than routing, firewall, or LISP!).' }
    ],
    architectureDetails: [
      'Fastest False-Positive Eliminator: If `{sSGT, dSGT}` `HW-Denied` does **NOT** increment while reproducing the failure, **stop blaming TrustSec immediately**! Check LISP `RLOC` resolution, routing table / default route on Border, or Fusion Firewall logs instead.',
      'Mobility Stale SGT Signature: When a laptop unplugs from Edge-1 and plugs into Edge-2 within seconds, Edge-2 must register the new `MAC/IP + SGT` to the **Control-Plane Node** (LISP mobility sequence bump). If Edge-1 keeps holding an active `access-session` (e.g., long reauth/inactivity timer behind a hub/dock), check `show lisp instance-id X ipv4 server` for conflicting registrations.',
      'Precondition & Risk Warning: Avoid running `clear cts environment-data` or `clear access-session` globally during live incidents—use **targeted** `cts refresh policy` (pull-only, safe) or per-interface `clear access-session interface Gi1/0/x` to limit blast radius.',
      'Deterministic Rollback: Save full pre-incident diagnostic snapshots (`show tech-support cts`, `show cts role-based counters`, `show access-session`) before issuing any `clear` or `refresh` command so Cisco TAC/RCA retains the exact stale state evidence.'
    ],
    cliConfigs: [
      {
        title: '6-Step Policy Plane Triage Script — Fabric Edge (IOS XE 17.12) (Simulated)',
        platform: 'Cisco Catalyst 9300 Fabric Edge (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0) — Run on EGRESS & INGRESS Edge
! 1. Verify AuthZ & SGT on endpoint port
show access-session interface GigabitEthernet1/0/12 details | include MAC|Method|Status|SGT|Vlan
! 2. Verify SISF IP-to-MAC binding
show device-tracking database interface GigabitEthernet1/0/12
! 3. Verify Control-Plane IP-to-SGT table & source
show cts role-based sgt-map vrf CORP_VN 10.20.22.45
! 4. Verify downloaded policy & Monitor state for exact pair (sSGT 4 -> dSGT 20)
show cts role-based permissions from 4 to 20
! 5. Verify live ASIC hardware drop delta (reproduce traffic between runs!)
show cts role-based counters from 4 to 20
! 6. Compare IOSd vs FED hardware table for silent desync
show platform software fed switch active cts role-based permissions from 4 to 20`
      },
      {
        title: 'Safe Non-Disruptive Refresh & Stale SGT Cleanup (Simulated)',
        platform: 'Cisco Catalyst 9300 / 9500 (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
! Pull fresh environment-data / SGACLs directly from ISE PSN (non-disruptive)
cts refresh environment-data
cts refresh policy

! Inspect exact LISP registration state on Control-Plane Node for roaming conflict
show lisp instance-id 4099 ipv4 server 10.20.22.45/32
! Confirm RLOC points to CURRENT Edge loopback (e.g., 10.255.0.12), not old Edge-1!

! Targeted single-port re-authentication (confirm user impact first!)
clear access-session interface GigabitEthernet1/0/12`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Comparing `show cts role-based counters from 4 to 20` before and after reproduction isolates whether `HW-Denied` incremented (`+5` drops on SYN retries). Comparing IOSd vs `platform software fed` confirms whether policy is synced cleanly into ASIC hardware.',
    comparisonTable: {
      title: 'SD-Access Policy Failure Signature Quick-Lookup',
      headers: ['Observable Symptom', 'Most Likely Root Cause', 'Decisive Verification Command', 'Targeted Fix'],
      rows: [
        ['`HW-Denied` increments on repro', 'Intentional or mis-scoped SGACL cell', '`show cts role-based permissions from X to Y`', 'Fix ACE in ISE → CoA push'],
        ['`SW-Denied` > 0 & high CPU', 'TCAM overflow or `log` keyword on ACE', '`show platform hardware fed ... tcam utilization`', 'Remove `log`; trim/consolidate SGACLs'],
        ['`sgt-map` shows wrong old user SGT', 'Stale DHCP/SISF/SXP binding after roam', '`show device-tracking database` + `show lisp ... server`', 'Clear single port session / check SXP delete'],
        ['ISE shows new rule; switch shows old', 'Blocked CoA (`UDP 1700`) or secret mismatch', '`show cts refresh stats` + `show aaa servers`', 'Allow `UDP 1700`; run `cts refresh policy`'],
        ['Traffic works despite `Deny` cell', 'SVI missing enforcement or Monitor Mode ON', '`show run int VlanX` + `permissions default`', 'Enable `cts role-based enforcement`; unset Monitor']
      ]
    },
    troubleshooting: [
      {
        symptom: 'User moved from Building A to Building B gets `Access Denied` to internal servers, while Building A user is fine',
        causes: ['Building B Edge switch failed to refresh SGACLs / environment-data from ISE PSN (`UDP 1812/1700` issue).', 'Control-Plane Node still holds stale RLOC/SGT mapping from Building A (slow LISP mobility update).'],
        resolution: ['Compare `show cts environment-data` and `show cts role-based permissions from X to Y` on Edge-A vs Edge-B.', 'Verify `show lisp instance-id <ID> ipv4 server <IP>/32` points to Edge-B loopback with the updated SGT.']
      },
      {
        symptom: 'App owner reports TrustSec blocked their app, but `show cts role-based counters` shows zero delta on `HW-Denied` and `SW-Denied`',
        causes: ['Packet is NOT being dropped by SGACL—more likely LISP RLOC miss, Border default route loss, Fusion Firewall drop, or server local firewall.'],
        resolution: ['Prove zero counter delta during live TCP SYN retry, then pivot immediately to `ping vrf`, `show lisp ... map-cache`, and Fusion NGFW drop logs.']
      }
    ],
    interviewQA: [
      { q: 'What is the single fastest way to prove or disprove whether TrustSec SGACL is dropping a failing flow?', a: 'B1-B2: Check `show cts role-based counters from <sSGT> to <dSGT>` before and after reproducing the traffic. Senior Detail: Only a positive counter delta in `HW-Denied` or `SW-Denied` for that exact pair during the test proves a TrustSec drop. If counters stay flat, immediately pivot to LISP map-cache, routing, or stateful firewall inspection instead of wasting time editing SGACLs.', difficulty: 'Senior' },
      { q: 'Why can Catalyst Center UI show a green "Synced" checkmark while a Fabric Edge switch still enforces yesterday’s SGACL?', a: 'B1-B2: Catalyst Center verifies sync with ISE—NOT individual switch RADIUS CoA delivery on every edge switch. Senior Detail: If `UDP 1700` CoA is blocked toward one switch loopback or its RADIUS secret drifted, ISE committed the new generation ID cleanly (green in CatC) while that single switch stays stuck on stale rules until `cts refresh policy` or periodic refresh.', difficulty: 'Principal' },
      { q: 'Why should you avoid blindly running `clear cts environment-data` during a live P1 outage?', a: 'B1-B2: It wipes the local SGT name table and policy context globally, widening the outage if ISE is unreachable. Senior Detail: If the root cause happens to be a RADIUS/ISE reachability issue, clearing environment data discards cached working state across every port on the switch. Always save outputs first and run non-disruptive `cts refresh policy` or targeted single-port resets.', difficulty: 'Senior' },
      { q: 'What causes IOSd (`show cts role-based permissions`) and the FED ASIC table to disagree on a Catalyst 9300?', a: 'B1-B2: Hardware TCAM exhaustion, unsupported ACE syntax, or a rare software-to-ASIC programming defect. Senior Detail: Checking both `show cts role-based permissions` and `show platform software fed switch active cts role-based permissions` exposes desync immediately; inspect `%FED_ACL-3-TCAM_FULL` logs and `fwd-asic resource tcam utilization` before escalating to TAC.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Execute a 6-Step RCA on a Simulated Stale-SGT & Missed-CoA Incident',
      objectives: ['Differentiate Layer 1 (ISE), Layer 2 (IOSd), and Layer 3 (FED ASIC) failures', 'Capture defensible TAC-ready evidence before remediation'],
      steps: [
        'Given 3 clues: (a) CatC shows green, (b) Edge-2 `show cts role-based permissions from 10 to 20` shows old rule `v3` while ISE shows `v4`, (c) `HW-Denied` increments on repro. Identify the broken layer and exact port to check.',
        'Trace a roaming laptop leaving stale SGT `4` on `10.20.22.45` after a contractor leases the same IP 5 minutes later; list the exact commands to prove the collision.',
        'Write a 4-line non-disruptive verification script confirming fix completion post-`cts refresh policy`.'
      ]
    },
    references: [
      { label: 'Cisco IOS XE 17.12 TrustSec Troubleshooting & Verification', url: REFS.iosxeCts },
      { label: 'Cisco ISE 3.3 TrustSec Operations & CoA', url: REFS.iseTrustsec },
      { label: 'Cisco SD-Access Deployment Guide (CVD)', url: REFS.sdaDeploy }
    ]
  });


  // =========================================================================
  // SUBCATEGORY 2: sda-border-fusion-shared (10 Topics)
  // =========================================================================

  // 11. Internal vs External vs Anywhere Border Nodes (Exact Route Import/Export Semantics)
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'sda5c4-border-internal-external-anywhere',
    title: 'Internal vs External vs Anywhere Border Nodes: Exact Route Import/Export Semantics',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Choose the exact SD-Access Border role—Internal, External, or Anywhere (Internal+External)—by mastering how LISP Proxy-ETR/ITR, BGP-to-LISP route import, and `0.0.0.0/0` unknown-destination attraction work across campus, data center, and Internet boundaries.',
    tags: ['SD-Access', 'Border Node', 'Internal Border', 'External Border', 'Anywhere Border', 'LISP', 'PxTR', 'Route Import'],
    overview: 'Not all SD-Access Border nodes behave the same in the LISP control plane! Selecting **Internal**, **External**, or **Anywhere** determines **two critical routing behaviors**: (1) **whether the Border advertises a `0.0.0.0/0` default route (PxTR)** to attract *unknown* traffic out of the fabric, and (2) **whether specific external BGP prefixes are imported into the LISP Map-Server database**. Getting this choice wrong silently blackholes Internet egress or causes campus traffic to hairpin across the wrong data center link!',
    keyConcepts: [
      { term: 'Internal Border (Known Prefixes ONLY — No Default)', detail: 'Used for **known internal company destinations** (Data Center subnets, private WAN branches, MPLS VPNs). It **imports specific BGP prefixes** (`redistribute`/`network` learned via eBGP VRF-Lite) **into LISP**, and does **NOT** register as the default `0.0.0.0/0` Proxy-ETR (`use-petr` / unknown-destination sink). If a prefix is missing from its BGP table, traffic will NOT exit via the Internal Border!' },
      { term: 'External Border (Default `0.0.0.0/0` — Unknown Destinations)', detail: 'Used for **Internet / untrusted / catch-all external egress**. It registers as the **LISP Proxy-ETR (PxTR)** for **unknown destinations (`0.0.0.0/0`)** without dumping 900,000 Internet prefixes into the LISP Map-Server! Fabric Edge switches forward any destination absent from the LISP Map-Server to the External Border.' },
      { term: 'Anywhere Border (Rest of the World — Combined Role)', detail: 'Cisco’s modern default recommendation (formerly labeled *External Border* in early DNA Center): serves **both** known internal routes (imported into LISP or reachable via default `0.0.0.0/0`) **and** unknown external/Internet destinations. Ideal for single-pair campus cores where one Fusion Router/Firewall handles DC + WAN + Internet.' }
    ],
    architectureDetails: [
      'Classic Split-Border Design: Place **Internal Borders** connecting to private DC/MPLS (e.g., `10.100.0.0/16` imported into LISP) AND **External Borders** connecting to local Internet Breakout firewalls (`0.0.0.0/0` default). Fabric Edge performs **longest-prefix LISP match**: DC traffic hits Internal Border, Internet traffic misses Map-Server and routes to External Border!',
      'Internal Border Summary Trap: If you enable **auto-summarization** or inject `0.0.0.0/0` into an **Internal Border** accidentally, it violates its split-routing intent and pulls Internet traffic into the DC/WAN path.',
      'Export Direction (Fabric → External): Both Internal and External Borders **export fabric IP Pool summary prefixes** from LISP (`lisp` → `route-target`/BGP `network` or `aggregate-address`) out to Fusion eBGP peers—NOT individual host `/32`s! This keeps external BGP tables clean and prevents churn when laptops roam between Fabric Edges.',
      'Precondition & Risk Warning: Switching a live Border role in Catalyst Center (e.g., Internal → Anywhere) re-provisions LISP `map-cache`/`proxy-etr`/BGP export stanzas and briefly drops active border sessions; always confirm route tables before changing roles.'
    ],
    cliConfigs: [
      {
        title: 'Fabric Border (IOS XE 17.12) — Verify LISP PxTR vs BGP-to-LISP Route Import (Simulated)',
        platform: 'Cisco Catalyst 9500 Fabric Border (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show lisp instance-id 4099 ipv4
! Expected excerpt on EXTERNAL / ANYWHERE Border:
!   Locator-table: default
!   Map-cache limit: 10000
!   Proxy ETR: enabled   <-- attracts unknown destinations (0.0.0.0/0)!
!   Route-import: bgp 65001 (active on Internal / Anywhere Border)

show lisp instance-id 4099 ipv4 database | include 0.0.0.0|10.100.
! (Internal Border imports specific prefixes like 10.100.0.0/16 into LISP!)

show ip bgp vpnv4 vrf CORP_VN summary
! Neighbor        V    AS   MsgRcvd MsgSent  Up/Down   State/PfxRcd
! 10.255.10.2     4  65100   41220   41288   14d06h    184`
      },
      {
        title: 'Fabric Edge — Inspect LISP Default Map-Cache Pointing to External/Anywhere Border (Simulated)',
        platform: 'Cisco Catalyst 9300 Fabric Edge (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show lisp instance-id 4099 ipv4 map-cache 0.0.0.0/0
! 0.0.0.0/0, uptime: 14d06h, expires: never, via static-send-map-request
!   Sources: static-send-map-request
!   State: forward-native / Proxy-ETR RLOCs:
!     10.255.0.2  (Border-1, priority 1, weight 50)
!     10.255.0.3  (Border-2, priority 1, weight 50)

show lisp instance-id 4099 ipv4 map-cache 10.100.40.15
! (Matches specific DC prefix 10.100.0.0/16 pointing to Internal Border RLOCs!)`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. On the Anywhere/External Border, `show lisp instance-id 4099 ipv4` confirms `Proxy ETR: enabled`. Fabric Edge `map-cache 0.0.0.0/0` load-shares unknown destinations across Border-1 (`10.255.0.2`) and Border-2 (`10.255.0.3`), while specific DC prefixes (`10.100.0.0/16`) resolve via Internal Border registrations.',
    comparisonTable: {
      title: 'SD-Access Border Types: Control-Plane Semantics',
      headers: ['Border Type', 'Imports BGP Prefixes to LISP?', 'Registers `0.0.0.0/0` (Default/PxTR)?', 'Exports Fabric Pools to BGP?', 'Primary Use Case'],
      rows: [
        ['**Internal Border**', '**YES** (specific internal prefixes)', 'No (known routes only)', '**YES** (aggregate pools)', 'Dedicated private DC / MPLS WAN exit'],
        ['**External Border**', 'No (no full table in LISP!)', '**YES** (attracts unknown / Internet)', '**YES** (aggregate pools)', 'Dedicated Internet / DMZ breakout'],
        ['**Anywhere Border**', 'Optional / via default (`0.0.0.0/0`)', '**YES** (attracts all external)', '**YES** (aggregate pools)', 'Most modern campuses (single Fusion pair)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Campus users can reach Data Center servers (`10.100.0.0/16`), but Internet traffic (`198.51.100.10`) fails immediately with destination unreachable',
        causes: ['Only **Internal Border** nodes exist in the fabric (zero External/Anywhere Border advertising `0.0.0.0/0` PxTR).', 'External Border lost upstream eBGP `0.0.0.0/0` and withdrew its default capability.'],
        resolution: ['Inspect `show lisp instance-id 4099 ipv4 map-cache 0.0.0.0/0` on a Fabric Edge—verify valid reachable Border RLOCs.', 'Ensure at least one redundant pair of Borders is configured as **External** or **Anywhere** (with valid upstream default route).']
      },
      {
        symptom: 'Data Center prefixes (`10.100.0.0/16`) wrongly exit via the local Internet firewall (External Border) instead of the Internal Border',
        causes: ['BGP route import on the Internal Border dropped or lacked `10.100.0.0/16`, so Edge switches fell through to `0.0.0.0/0` on the External Border.'],
        resolution: ['Check `show ip bgp vpnv4 vrf CORP_VN` and `show lisp instance-id 4099 ipv4 database` on the Internal Border.', 'Restore missing BGP prefix advertisement from Fusion/DC core so specific prefix wins over `0.0.0.0/0`.']
      }
    ],
    interviewQA: [
      { q: 'Why must an External Border NEVER import the full Internet BGP table into the SD-Access LISP Map-Server?', a: 'B1-B2: Campus switch memory and LISP control-plane tables would immediately overflow trying to hold ~950,000 Internet routes. Senior Detail: Instead, the External Border advertises `0.0.0.0/0` as a Proxy-ETR (PxTR). Fabric Edge switches cache only local/active internal destinations and simply punt unknown external destinations toward the External Border RLOCs.', difficulty: 'Principal' },
      { q: 'What is the difference between an Internal Border and an Anywhere Border in Catalyst Center?', a: 'B1-B2: An Internal Border only handles known internal prefixes imported into LISP; an Anywhere Border handles both known internal and unknown external/default destinations. Senior Detail: Split designs use Internal Borders for private DC/WAN prefixes and External Borders for `0.0.0.0/0` Internet breakout. Most enterprises simplify to redundant **Anywhere Borders** connected to Fusion Routers/Firewalls that own the full routing decision.', difficulty: 'Senior' },
      { q: 'Does a Fabric Border advertise individual `/32` roaming laptop routes outward to Fusion eBGP peers?', a: 'B1-B2: No—it exports summarized campus IP Pool subnets (e.g., `/22` or `/24`) to keep external BGP stable. Senior Detail: Exporting host `/32`s would trigger constant BGP update churn every time a Wi-Fi client roams or sleeps. Summarized IP Pool prefixes point cleanly at the Border nodes, which use LISP locally to reach the exact current Edge RLOC.', difficulty: 'Senior' },
      { q: 'When a Fabric Edge has BOTH an Internal Border importing `10.100.0.0/16` and an External Border serving `0.0.0.0/0`, how does it choose the exit for `10.100.40.15`?', a: 'B1-B2: Longest-prefix match picks the Internal Border’s `/16` over the External Border’s `/0`. Senior Detail: Edge queries the Control-Plane Map-Server; the `/16` registration resolves to the Internal Border RLOCs, whereas an Internet IP hits negative/default cache (`0.0.0.0/0`) and tunnels to the External Border RLOCs.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Split Border vs Anywhere Border Routing Decision Simulator',
      objectives: ['Trace LISP lookup for 3 destination classes across Internal and External Borders', 'Predict failover when BGP drops on one Border'],
      steps: [
        'Given `CORP_VN` (VNID 4099) with Internal Border-A (`10.100.0.0/16` imported) and External Border-B (`0.0.0.0/0` PxTR), trace traffic to `10.20.22.99` (campus), `10.100.40.15` (DC), and `203.0.113.50` (Internet).',
        'Simulate losing `10.100.0.0/16` from Border-A’s BGP peer—explain exactly where `10.100.40.15` traffic goes next and why.',
        'Decide whether a 1,500-user branch campus with one dual-firewall pair should use Split Borders or Anywhere Borders.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide (Border Roles)', url: REFS.sdaDesign },
      { label: 'RFC 9300 — LISP Protocol Specification', url: REFS.rfc9300 },
      { label: 'Cisco IOS XE 17.12 LISP Configuration Guide', url: REFS.iosxeLisp }
    ]
  });

  // 12. Border Hand-Off Automation (L3 VRF-Lite/eBGP) vs Manual Border Configuration
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'sda5c4-border-handoff-auto-vs-manual',
    title: 'Border Hand-Off Automation (L3 VRF-Lite/eBGP) vs Manual Border Configuration',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Decide cleanly when to use Catalyst Center’s automated Layer 3 Border Hand-Off (auto-carving VLANs, `/30` or `/31` transit IPs, VRF-Lite sub-interfaces, and eBGP peers) versus manual border configuration for custom route-maps, BFD tuning, or legacy core integration.',
    tags: ['SD-Access', 'Border Hand-Off', 'L3 Hand-Off', 'VRF-Lite', 'eBGP', 'Automation', 'Manual Border'],
    overview: 'Catalyst Center’s **Layer 3 Border Hand-Off Automation** dramatically reduces human typo risk: pick a transit IP Pool (e.g., `10.255.10.0/24`), enter the Fusion router’s ASN (e.g., `65100`), choose your VNs, and Catalyst Center **automatically provisions dot1Q sub-interfaces, `/30` point-to-point links, VRF bindings, eBGP neighbors, and LISP-to-BGP redistribution** on the Border switch. However, **automation stops at the Border switch edge** (unless peer device is managed/discovered)—and custom enterprise requirements like **inbound route-maps, AS-prepend, BFD, non-standard VLAN IDs, or multi-hop eBGP** require careful understanding of when to override or go manual!',
    keyConcepts: [
      { term: 'What Catalyst Center Automates on the Border', detail: 'For each selected VN + hand-off interface, Catalyst Center reserves a unique **dot1Q VLAN ID** (starting from a configured range, e.g., `3000+`), carves a **`/30` IPv4 subnet** (and `/126` if IPv6 enabled) from the Border Hand-Off IP Pool, creates `interface Vlan/Gig.X` in the matching VRF, enables eBGP toward the Fusion IP (`neighbor ... remote-as`), and redistributes LISP fabric pools.' },
      { term: 'Peer-Side Responsibility (Fusion Router / Firewall)', detail: 'In brownfield/third-party Fusion environments (e.g., Palo Alto, Fortinet, NX-OS, Catalyst unmanaged), **you MUST manually mirror** the exact VLAN IDs, `/30` IPs, VRFs/virtual-routers, and eBGP neighbor ASNs on the Fusion side—one mismatched VLAN tag leaves BGP stuck in `Active/Idle`!' },
      { term: 'Automated Hand-Off vs Manual Template Overrides', detail: 'Even with Automated Hand-Off, you **must** avoid editing Catalyst Center-owned CLI stanzas directly (next Deploy overwrites them!). Use **CLI Day-N Templates** (carefully scoped) for additive knobs like **BFD**, `maximum-paths`, or **route-maps**—or choose **Manual Border Hand-Off** only for highly non-standard brownfield cores that cannot tolerate auto-carved VLANs/IPs.' }
    ],
    architectureDetails: [
      'IP Pool Exhaustion Math: Each VN on each Border link burns **1× `/30` (4 IPs)** (some newer releases support `/31`). With `2 Borders × 2 uplinks × 8 VNs = 32 subnets × 4 = 128 IPs`! Always size the Border Hand-Off pool as a **`/23` or `/24`** (never a tight `/27`!).',
      'VLAN ID Collision Warning: Automated L3 Hand-Off allocates VLAN IDs dynamically starting from the Catalyst Center VLAN range; check existing Fusion trunks **before** clicking Deploy to prevent clashing with legacy user or management VLANs (e.g., VLAN `3000` already in use for DMZ!).',
      'Precondition & Risk Warning: Deleting and recreating a Border Hand-Off inside Catalyst Center drops **every eBGP VRF-Lite session** on that interface simultaneously and may **re-allocate different VLAN IDs / `/30` IPs**, breaking the Fusion side completely until updated!',
      'Deterministic Rollback: Export the exact Border-to-Fusion CSV mapping (`VN | VLAN ID | Border IP | Fusion IP | Local ASN | Remote ASN`) and running-config backup **before** modifying hand-offs so manual Fusion peers can be restored immediately if needed.'
    ],
    cliConfigs: [
      {
        title: 'Fabric Border (IOS XE 17.12) — Example Automated L3 VRF-Lite Hand-Off Stanza (Simulated)',
        platform: 'Cisco Catalyst 9500 Fabric Border (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0) — Catalyst Center generated pattern
interface TenGigabitEthernet1/0/1.3001
 description AUTO_L3_HANDOFF_CORP_VN
 encapsulation dot1Q 3001
 vrf forwarding CORP_VN
 ip address 10.255.10.1 255.255.255.252
!
router bgp 65001
 address-family ipv4 vrf CORP_VN
  neighbor 10.255.10.2 remote-as 65100
  neighbor 10.255.10.2 activate
  neighbor 10.255.10.2 send-community both
  network 10.20.22.0 mask 255.255.255.0   ! Summarized Fabric IP Pool
 exit-address-family`
      },
      {
        title: 'Matching Fusion Side Configuration (Manual Peer Example) (Simulated)',
        platform: 'Cisco Catalyst 9500 / ASR Fusion Router (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0) — MUST mirror exact VLAN, /30 & ASN
interface TenGigabitEthernet1/0/1.3001
 description FROM_SDA_BORDER1_CORP_VN
 encapsulation dot1Q 3001
 vrf forwarding CORP_VN
 ip address 10.255.10.2 255.255.255.252
 bfd interval 250 min_rx 250 multiplier 3   ! Fast failure detection
!
router bgp 65100
 address-family ipv4 vrf CORP_VN
  neighbor 10.255.10.1 remote-as 65001
  neighbor 10.255.10.1 fall-over bfd
  neighbor 10.255.10.1 activate
  default-information originate
 exit-address-family`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Matching VLAN `3001`, subnet `10.255.10.0/30`, and ASNs (`65001 ↔ 65100`) bring eBGP `CORP_VN` to `Established`, advertising summarized campus pool `10.20.22.0/24` outbound and learning `0.0.0.0/0` inbound.',
    comparisonTable: {
      title: 'Automated L3 Border Hand-Off vs Manual Border Configuration',
      headers: ['Dimension', 'Catalyst Center Automated Hand-Off', 'Manual Border Configuration'],
      rows: [
        ['**Provisioning Speed & Typo Safety**', 'Fast, repeatable across dozens of VNs', 'Slow, error-prone across dual Borders'],
        ['**VLAN & `/30` Allocation**', 'Auto-carved from pool (track CSV!)', 'Fully custom legacy VLANs / `/31`s allowed'],
        ['**Drift / Overwrite Risk**', 'Manual CLI edits overwritten on Re-Deploy', 'No automation overwrite (manual ownership)'],
        ['**Custom Route-Maps / BFD / Tuning**', 'Needs additive Day-N templates', 'Native direct CLI flexibility'],
        ['**Recommended Default**', '**YES** (standard greenfield/brownfield)', 'Only rare legacy/custom brownfield exceptions']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Automated Border Hand-Off deployed cleanly in Catalyst Center, yet Fusion eBGP stays stuck in `Active`',
        causes: ['Mismatched dot1Q VLAN ID or `/30` IP between Catalyst Center auto-allocation and manual Fusion peer config.', 'Wrong remote ASN configured on one side (e.g., `65001` vs `65000`).'],
        resolution: ['Verify exact VLAN/IP/ASN assigned in Catalyst Center **Host Onboarding > Hand-Off** table.', 'Run `ping vrf CORP_VN 10.255.10.2` from Border; if ping fails, check L1/dot1Q encapsulation first before touching BGP.']
      },
      {
        symptom: 'Custom inbound `route-map` or `bfd` command vanished from a Border after a routine VN onboarding deploy',
        causes: ['Engineer typed manual CLI inside Catalyst Center-managed sub-interface/BGP stanza instead of using an additive Day-N template.'],
        resolution: ['Move additive knobs (BFD, timers, route-maps) into **Catalyst Center Configuration Templates** attached to the Border device profile so future deploys preserve them.']
      }
    ],
    interviewQA: [
      { q: 'What exact objects does Catalyst Center automatically provision during an Automated L3 Border Hand-Off?', a: 'B1-B2: It creates per-VN dot1Q sub-interfaces (or SVIs), `/30` point-to-point IPs, VRF bindings, eBGP neighbor sessions, and fabric route exports on the Border switch. Senior Detail: It carves VLAN IDs and `/30` subnets from a dedicated hand-off pool, ties each VN to its matching VRF, and configures BGP/LISP import-export. Crucially, if the Fusion router/firewall isn’t automated by Catalyst Center, engineers must mirror those exact VLANs, IPs, and ASNs manually on the peer.', difficulty: 'Senior' },
      { q: 'Why should you NEVER hand-edit BGP commands directly on an automated Border switch CLI?', a: 'B1-B2: The next Catalyst Center provision/deploy run can overwrite or conflict with manual edits. Senior Detail: Catalyst Center owns the intent of automated hand-off stanzas. Customizations like BFD, route-maps, or AS-override should be applied through version-controlled Catalyst Center Day-N templates (or tested carefully outside automated blocks).', difficulty: 'Senior' },
      { q: 'How should you size the Border Hand-Off IP Pool before deploying a multi-VN campus?', a: 'B1-B2: At least a `/24` (or `/23` for large campuses) to cover every VN across dual Borders and multiple uplinks. Senior Detail: Each VN-per-Border-link consumes a `/30` (4 IPs): 2 Borders × 2 Fusion links × 10 VNs = 40 `/30`s = 160 IPs already! Running out of pool space mid-project forces disruptive pool expansion.', difficulty: 'Senior' },
      { q: 'Why is recreating an Automated Border Hand-Off in Catalyst Center dangerous during production hours?', a: 'B1-B2: It tears down all VN BGP sessions simultaneously and may assign new VLAN IDs or `/30` IPs. Senior Detail: Removing and re-adding the hand-off invalidates the peer Fusion router’s static VLAN/IP mappings unless manually pre-staged, causing a complete campus egress outage until both sides match again.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Plan & Verify a Dual-Border 6-VN Automated L3 Hand-Off Mapping',
      objectives: ['Size the IPv4 hand-off pool accurately', 'Generate a zero-typo Border↔Fusion peering matrix'],
      steps: [
        'Allocate `/30` subnets from `10.255.10.0/24` and VLANs `3001–3012` for 6 VNs across Border-1 and Border-2 connecting to a Fusion Firewall pair.',
        'Add BFD (`250ms × 3`) to the Fusion side stanza and verify why `/30` sizing leaves room for 52 more future VN-links.',
        'Write a 3-command pre-flight check verifying L2/L3 dot1Q reachability before checking BGP state.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Deployment Guide (Border Hand-Off)', url: REFS.sdaDeploy },
      { label: 'Cisco Catalyst Center 2.3.7 Fabric Border Docs', url: REFS.catcSeg },
      { label: 'Cisco SD-Access Design Guide (CVD)', url: REFS.sdaDesign }
    ]
  });

  // 13. Fusion Router vs Fusion Firewall Architecture (Symmetric Routing, Statefulness & HA)
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'sda5c4-border-fusion-router-vs-firewall',
    title: 'Fusion Router vs Fusion Firewall Architecture: Symmetric Routing, Statefulness & HA',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Choose between a stateless Fusion Router (high-throughput line-rate VRF-Lite/MPLS core) and a stateful Fusion Firewall (NGFW enforcing inter-VN inspection and shared-services security), engineering active/standby vs active/active HA with guaranteed flow symmetry.',
    tags: ['SD-Access', 'Fusion Router', 'Fusion Firewall', 'Stateful', 'Symmetric Routing', 'HA', 'Cross-VN'],
    overview: 'Every packet exiting an SD-Access Virtual Network hits the **Fusion layer**—the external routing/security tier that connects VNs to each other, to Shared Services (`DNS/DHCP/AD/ISE`), to the Data Center, and to the Internet. You face a fundamental architectural fork: a **Fusion Router** (stateless Catalyst 9500/ASR providing wire-speed BGP VRF-Lite & route leaking—fast, cheap, tolerant of ECMP asymmetry) vs a **Fusion Firewall** (stateful Firepower/PAN-OS/FortiGate NGFW inspecting every cross-VN and shared-service flow—strong security, strict **flow symmetry** requirement!).',
    keyConcepts: [
      { term: 'Fusion Router (Stateless Speed & Simplicity)', detail: 'Usually a pair of **Catalyst 9500 / ASR** switches terminating VRF-Lite eBGP from Borders. Performs line-rate inter-VRF leaking (via BGP RT import/export) for Shared Services and hands traffic off to core/DC/firewalls. **Immune to asymmetric ECMP drops**—ideal for high-bandwidth (`100G–400G`) campus cores where inter-VN traffic is sent onward to a dedicated firewall anyway.' },
      { term: 'Fusion Firewall (Stateful Inter-VN Inspection)', detail: 'Terminates **each VN in its own Firewall Security Zone / VRF** directly from the Borders. Every cross-VN packet (`CORP → OT`, `GUEST → Shared_Services`) undergoes L7 App-ID, IPS, and session-table enforcement. Demands **guaranteed forward+return flow symmetry** (Active/Passive HA pair or strict BGP preference/ECMP hashing).' },
      { term: 'Active/Passive HA vs Dual-Independent Active Firewalls', detail: '**Active/Passive (recommended default)** keeps one unified state table mirrored in real time—so Border-1 and Border-2 **both** route cleanly to the Active VIP/node with zero state split! Dual independent active firewalls without session-sync/clustering suffer **catastrophic TCP RST drops** the instant return traffic lands on the other firewall.' }
    ],
    architectureDetails: [
      'Throughput Bottleneck Check: Placing a 20 Gbps Fusion Firewall directly underneath two 100G Borders handling heavy campus-to-DC backup traffic turns the firewall into an immediate bottleneck! Separate high-speed **east-west DC flows** onto a Fusion Router or right-size NGFW chassis throughput *with Threat/IPS/TLS enabled* (never datasheet raw firewall speed!).',
      'Shared Services Hairpin Trade-Off: With a Fusion Firewall, **every** campus DNS query, AD Kerberos ticket, DHCP relay, and ISE RADIUS packet passes through stateful firewall sessions—size **connections-per-second (CPS)** and concurrent sessions generously, or exempt trusted infrastructure flows carefully.',
      'Precondition & Risk Warning: Connecting two SD-Access Borders to **two independent (unclustered) Fusion Firewalls** with equal BGP MED/AS-Path immediately creates asymmetric return drops for stateful TCP sessions!',
      'Deterministic Rollback: When migrating from a Fusion Router to a Fusion Firewall, maintain parallel BGP links with worse `local-pref` / `AS-path prepend` on the new firewall path; shift one low-risk VN (`GUEST_VN` or `OT_VN`) first and verify zero TCP drops before moving `CORP_VN`.'
    ],
    cliConfigs: [
      {
        title: 'Fabric Border — Deterministic Primary/Secondary Path Toward Active/Passive Fusion Firewall (Simulated)',
        platform: 'Cisco Catalyst 9500 Fabric Border (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0) — Active/Passive FW Cluster HA
! Both Borders peer with ACTIVE Firewall VIP/interface (zero split-brain!)
router bgp 65001
 address-family ipv4 vrf CORP_VN
  neighbor 10.255.10.2 remote-as 65100   ! Fusion FW Active/HA Pair
  neighbor 10.255.10.2 description FUSION_FW_HA_ACTIVE
  neighbor 10.255.10.2 route-map RM-FUSION-IN in
  neighbor 10.255.10.2 fall-over bfd
  maximum-paths 2
 exit-address-family

! Verify symmetric next-hop convergence on Fusion FW / Border
show ip route vrf CORP_VN 0.0.0.0
! Expected: Single HA VIP/Active peer (10.255.10.2) — no unclustered split ECMP!`
      },
      {
        title: 'Fusion Router (C9500) — Stateless VRF-Lite Interconnect to Downstream NGFW (Simulated)',
        platform: 'Cisco Catalyst 9500 Fusion Router (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0) — Hybrid Fusion Router + Firewall
! Fusion Router terminates Border VRF-Lite at 100G, forwards cross-VN via NGFW
ip route vrf CORP_VN 0.0.0.0 0.0.0.0 10.255.99.2   ! To NGFW CORP zone
ip route vrf GUEST_VN 0.0.0.0 0.0.0.0 10.255.98.2  ! To NGFW GUEST zone
ip route vrf OT_BMS_VN 0.0.0.0 0.0.0.0 10.255.97.2 ! To NGFW OT zone

show ip bgp vpnv4 all summary | include Neighbor|10.255.`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. In Active/Passive HA, both Borders forward toward the unified HA state owner (`10.255.10.2`), guaranteeing symmetric return inspection. In Hybrid Fusion Router mode, each VRF hands off cleanly at 100G to dedicated NGFW security zones.',
    comparisonTable: {
      title: 'Fusion Router vs Fusion Firewall vs Hybrid Architecture',
      headers: ['Criteria', 'Fusion Router (C9500/ASR)', 'Fusion Firewall (Active/Passive NGFW)', 'Hybrid (Router + NGFW)'],
      rows: [
        ['**Forwarding Throughput**', 'Wire-speed (`100G–400G+`)', 'Lower (IPS/TLS caps Gbps & CPS)', 'High on intra-zone; inspected cross-VN'],
        ['**Cross-VN Security**', 'Stateless ACL / VRF-only', '**Full stateful L7 / App-ID / IPS**', 'Full L7 where routed via NGFW'],
        ['**Asymmetric ECMP Tolerance**', '**High (stateless)**', 'Low (drops mid-flow TCP!)', 'Depends on NGFW peering design'],
        ['**Shared Services Hairpin**', 'Fast BGP RT leaking', 'Stateful session table pressure (size CPS)', 'Fast / selectable per service'],
        ['**Best Enterprise Fit**', 'Huge campuses w/ separate DC FW', 'Small/mid campuses, strict compliance', 'Large 10k+ user zero-trust campuses']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Cross-VN TCP connections (`CORP → OT`) hang immediately after SYN-ACK when traversing dual Fusion Firewalls',
        causes: ['Active/Active unclustered firewalls without synchronized state table; forward SYN hit FW-1 while return SYN-ACK arrived via FW-2 (`no matching session -> drop`).'],
        resolution: ['Convert to **Active/Passive HA** (or vendor-supported active clustering with state sync), OR steer all prefixes deterministically via BGP `local-pref` / `MED` so forward and return use the exact same firewall node.']
      },
      {
        symptom: 'Campus DNS/AD latency spikes intermittently during 8:30 AM login rush behind Fusion Firewall',
        causes: ['Firewall **connections-per-second (CPS)** or logging buffer exhausted by tens of thousands of simultaneous DHCP/DNS/Kerberos/ISE sessions.'],
        resolution: ['Inspect firewall session rate & CPU (`show session info` / `show asp drop`).', 'Reduce unnecessary DPI/TLS logging on trusted internal DNS/NTP flows or scale firewall throughput/HA pair.']
      }
    ],
    interviewQA: [
      { q: 'What is the biggest operational advantage of a Fusion Router over a Fusion Firewall?', a: 'B1-B2: Line-rate throughput and tolerance for asymmetric ECMP routing without dropping TCP sessions. Senior Detail: Stateless Catalyst 9500/ASR Fusion Routers forward 100G–400G across VRF-Lite with zero session-state bottlenecks or CPS exhaustion. However, they cannot provide stateful L7 App-ID or IPS between VNs—so regulated zones still require a firewall.', difficulty: 'Senior' },
      { q: 'Why do architects generally prefer Active/Passive HA over two independent Active Fusion Firewalls directly behind dual SD-Access Borders?', a: 'B1-B2: Active/Passive HA shares one active state table, eliminating asymmetric TCP drops when dual Borders split traffic. Senior Detail: Dual independent active firewalls lack real-time session ownership sync; BGP ECMP easily sends outbound SYN to FW-1 and return SYN-ACK to FW-2, causing instant state-table drops unless complex clustering or asymmetric-steering policies are engineered.', difficulty: 'Principal' },
      { q: 'When sizing a Fusion Firewall for SD-Access, why is datasheet "Firewall Throughput" dangerously misleading?', a: 'B1-B2: Datasheet headline numbers measure stateless/large-packet traffic without IPS, App-ID, logging, or TLS inspection. Senior Detail: Campus-to-Shared-Services traffic consists heavily of small-packet DNS, Kerberos, RADIUS, and HTTPS flows—meaning **connections-per-second (CPS)** and **Threat Prevention throughput** govern real capacity (often 3×–5× lower than headline throughput).', difficulty: 'Principal' },
      { q: 'How can a large campus get both 100G line-rate routing AND stateful inter-VN firewall enforcement?', a: 'B1-B2: Use a Hybrid design: Catalyst 9500 Fusion Routers terminate Border VRF-Lite and forward cross-VN/external traffic into an HA Fusion NGFW. Senior Detail: This offloads high-speed BGP peering, BFD, and SGT/CMD termination from the firewall while ensuring every cross-VN boundary (`CORP ↔ PCI ↔ OT ↔ GUEST`) traverses unified stateful L7 inspection.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Select & Size the Fusion Layer for a 12,000-User Campus',
      objectives: ['Evaluate Fusion Router vs Firewall vs Hybrid against throughput, CPS, and compliance', 'Prevent Active/Active asymmetry'],
      steps: [
        'Given 12,000 users, 5 VNs (incl. PCI & OT), 40 Gbps peak DC backups, and mandatory L7 inspection between VNs, choose Router, Firewall, or Hybrid and defend your choice.',
        'Draw the HA BGP peering diagram preventing asymmetric return drops across Border-1, Border-2, and the NGFW pair.',
        'List the 3 metrics to verify on the firewall during a morning login storm (`8:00–9:00 AM`).'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide (Fusion Layer)', url: REFS.sdaDesign },
      { label: 'Cisco SD-Access Deployment Guide (CVD)', url: REFS.sdaDeploy },
      { label: 'Cisco SD-Access Segmentation Design Guide', url: REFS.sdaSeg }
    ]
  });

  // 14. Shared Services VRF Connectivity & Route Leaking Pitfalls (DNS, DHCP, AD, ISE, NTP)
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'sda5c4-border-shared-services-vrf-leaking',
    title: 'Shared Services VRF Connectivity & Route Leaking Pitfalls (DNS, DHCP, AD, ISE, NTP)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Connect every SD-Access Virtual Network cleanly to centralized Shared Services (`DNS`, `DHCP`, `Active Directory`, `ISE`, `NTP`, `SCCM`, `WLC`) without leaking unintended user-to-user routes across VNs or triggering asymmetric/DHCP-relay failures.',
    tags: ['SD-Access', 'Shared Services', 'VRF Leaking', 'Route Targets', 'DHCP Relay', 'DNS', 'ISE', 'NTP'],
    overview: 'Even the most isolated Virtual Network (`GUEST_VN`, `OT_BMS_VN`, `CORP_VN`) still needs **core Shared Services**—DHCP, DNS, NTP, Active Directory, Cisco ISE, and monitoring! In SD-Access, **Shared Services live OUTSIDE the fabric VNs** (typically in a dedicated `SHARED_SERVICES` VRF or Global Routing Table behind the Fusion Router/Firewall). **The fatal trap** of MP-BGP route-target leaking (`import`/`export`) is leaking `0.0.0.0/0` or overly broad `/16` supernets between user VNs—accidentally **collapsing macro-segmentation** so `GUEST_VN` can suddenly ping `PCI_VN`!',
    keyConcepts: [
      { term: 'Exact `/32` or Narrow Prefix Leaking Rule', detail: 'When using BGP Route-Target (RT) import/export on a **Fusion Router**, leak **ONLY specific Shared Service subnets/hosts** (e.g., `10.10.50.10/32` DNS, `10.10.50.11/32` DHCP, `10.10.50.20/32` ISE)—**NEVER** broad user summaries or `0.0.0.0/0`! Enforce `import map` / `export map` with prefix-lists strictly.' },
      { term: 'Reverse Return Route Requirement (Two-Way Leak!)', detail: 'Shared Services (`10.10.50.0/24`) need **return routes to ALL campus IP pools** inside every VN (`CORP`, `GUEST`, `OT`)! Forgetting the reverse leak makes packets reach DNS/DHCP but return replies silently die inside the `SHARED_SERVICES` VRF.' },
      { term: 'DHCP Relay (`Option 82` + `giaddr`) Across VRF Boundaries', detail: 'SD-Access Anycast Gateway acts as a **VRF-aware DHCP Relay** forwarding requests with `giaddr` set to the campus subnet gateway (`10.20.22.1`) plus Option 82 circuit-id/VRF info toward the central DHCP server. The DHCP server MUST have a valid reverse route back to `10.20.22.1` and matching scope pool—otherwise clients stay stuck on `169.254.x.x` APIPA!' }
    ],
    architectureDetails: [
      'Security Isolation Guarantee: If `CORP_VN` and `GUEST_VN` both leak to `SHARED_SERVICES`, verify **NO transit occurs through `SHARED_SERVICES` or the Fusion Router** (`CORP → SHARED → GUEST`). In BGP VRF leaking, only export the Shared Service prefix itself—never re-export imported routes from one user VN into another!',
      'Guest Network Exception: For `GUEST_VN`, prefer **local/DMZ DHCP + public DNS** (or tightly firewalled internal DNS forwarding only) rather than leaking `GUEST_VN` straight into your corporate Active Directory/ISE management subnet!',
      'Precondition & Risk Warning: Changing BGP `route-target import` or `export map` on a live Fusion Router immediately recalculates VPNv4 RIB entries across all VNs; an unguarded `permit any` export map merges VRFs instantly!',
      'Deterministic Rollback: Back up `show run vrf` and `show ip bgp vpnv4 all` snapshots before modifying import/export maps; immediately remove erroneous `route-target import` statements and verify `show ip route vrf GUEST_VN` contains **zero** `CORP_VN` or `PCI_VN` prefixes.'
    ],
    cliConfigs: [
      {
        title: 'Fusion Router (IOS XE 17.12) — Strict `/32` Shared Services VRF Leak Policy (Simulated)',
        platform: 'Cisco Catalyst 9500 Fusion Router (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0) — STRICT prefix-list leak (NO user-to-user leak!)
ip prefix-list PL-SHARED-SVC-ONLY seq 10 permit 10.10.50.10/32   ! DNS
ip prefix-list PL-SHARED-SVC-ONLY seq 20 permit 10.10.50.11/32   ! DHCP
ip prefix-list PL-SHARED-SVC-ONLY seq 30 permit 10.10.50.123/32  ! NTP
ip prefix-list PL-SHARED-SVC-ONLY seq 99 deny 0.0.0.0/0 le 32

route-map RM-EXPORT-SHARED permit 10
 match ip address prefix-list PL-SHARED-SVC-ONLY

vrf definition SHARED_SVC
 rd 65100:500
 address-family ipv4
  route-target export 65100:500
  export map RM-EXPORT-SHARED
  route-target import 65100:101   ! Return pools from CORP_VN
  route-target import 65100:103   ! Return pools from OT_BMS_VN
 exit-address-family

vrf definition CORP_VN
 rd 65100:101
 address-family ipv4
  route-target export 65100:101
  route-target import 65100:500   ! Imports ONLY 10.10.50.{10,11,123}/32!
 exit-address-family`
      },
      {
        title: 'Verify Zero Cross-VN Leakage & Clean DHCP Relay Return Path (Simulated)',
        platform: 'Cisco Catalyst 9500 Fusion Router (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show ip route vrf GUEST_VN | include 10.20.|10.100.
! (MUST be empty — zero CORP/PCI/DC prefixes leaked into GUEST_VN!)

show ip route vrf SHARED_SVC 10.20.22.0
! Routing entry for 10.20.22.0/24 — Known via "bgp 65100", imported from CORP_VN

! On Fabric Edge, confirm DHCP helper relays toward central server inside VRF
show run interface Vlan1022 | include ip helper-address`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `show ip route vrf CORP_VN` learns ONLY the three `/32` Shared Service hosts (`10.10.50.10/11/123`), `show ip route vrf SHARED_SVC` holds valid return routes to campus pools (`10.20.22.0/24`), and `GUEST_VN` contains **zero** cross-VN user or DC prefixes.',
    comparisonTable: {
      title: 'Shared Services Placement & Access Control Matrix',
      headers: ['Service', 'Needed By VNs', 'Recommended Placement', 'Common SD-Access Pitfall'],
      rows: [
        ['**DHCP** (`UDP 67/68`)', 'All user VNs (`CORP`, `OT`, `GUEST`)', 'Central Infoblox/MS in `SHARED_SVC` (DMZ for Guest)', 'Missing reverse route to `giaddr` (`10.20.22.1`)'],
        ['**DNS** (`UDP/TCP 53`)', 'All user VNs', 'Split: Internal AD DNS for Corp; DMZ/Public for Guest', 'Leaking AD zone accidentally to `GUEST_VN`'],
        ['**Active Directory**', '`CORP_VN` (rarely OT)', '`SHARED_SVC` behind Firewall/SGACL', 'Over-permissive `/16` leak exposing DCs to Guest'],
        ['**Cisco ISE (PSNs)**', 'Fabric Infra (`GRT`) + Guest CWA', '`GRT` / Mgmt VRF + Guest redirect port `8443` only', 'Forgetting `UDP 1812/1700` vs `TCP 8443` split'],
        ['**NTP** (`UDP 123`)', 'Infra + all endpoints', 'Internal stratum servers (`10.10.50.123`)', 'Clock drift breaks Kerberos, 802.1X certs & pxGrid']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Clients in newly onboarded `OT_BMS_VN` stall on `169.254.x.x` (APIPA) while `CORP_VN` DHCP works fine',
        causes: ['Missing reverse route inside `SHARED_SVC` VRF back to the new `OT_BMS_VN` IP Pool (`giaddr`), OR missing `ip helper-address` on Edge Anycast SVI.', 'DHCP server lacks scope or firewall drops `UDP 67/68` from the new `OT_BMS_VN` zone.'],
        resolution: ['Verify `show ip route vrf SHARED_SVC <OT_POOL>` exists on Fusion Router.', 'Confirm `show run interface VlanX` on Edge has the `ip helper-address`, and verify DHCP Offer reaches the Anycast Gateway.']
      },
      {
        symptom: 'Security audit discovers `GUEST_VN` can reach internal `CORP_VN` workstations after a VRF leak edit',
        causes: ['Missing `export map` / `import map` prefix-list restriction caused `SHARED_SVC` or `CORP_VN` route-targets to leak broad `10.0.0.0/8` prefixes into `GUEST_VN`.'],
        resolution: ['Inspect `show ip route vrf GUEST_VN` immediately, remove overly broad RT import statements, and lock exports down to exact `/32` infrastructure hosts with explicit trailing `deny 0.0.0.0/0 le 32`.']
      }
    ],
    interviewQA: [
      { q: 'Why is an unguarded `route-target export/import` between `CORP_VN`, `GUEST_VN`, and `SHARED_SVC` dangerous?', a: 'B1-B2: Without strict `export map`/`import map` prefix filtering, unintended user or Data Center routes leak straight between isolated VNs. Senior Detail: BGP RT leaking copies *every* route tagged with the matching RT. An engineer trying to expose DNS (`10.10.50.10/32`) without a strict prefix-list can accidentally leak the entire `10.0.0.0/8` routing table into `GUEST_VN`, silently destroying macro-segmentation.', difficulty: 'Principal' },
      { q: 'Why does leaking `10.10.50.10/32` into `CORP_VN` still fail if you forget the reverse configuration?', a: 'B1-B2: Routing is bidirectional—the DNS server needs a route back to the campus client subnet in `CORP_VN`. Senior Detail: Without importing `CORP_VN`’s campus IP Pool summary into `SHARED_SVC` (or pointing a default/summary route back through the Fusion Firewall), queries reach DNS but replies are dropped with no matching route.', difficulty: 'Senior' },
      { q: 'How does an SD-Access Edge Anycast Gateway support centralized DHCP across VRFs?', a: 'B1-B2: It acts as a VRF-aware DHCP relay sending the client’s gateway IP (`giaddr`) and Option 82 metadata to the central server. Senior Detail: Because every Edge shares the same Anycast IP (`10.20.22.1`), Cisco SD-Access inserts Option 82 sub-option **Link Selection / Server ID / VRF name** so the central DHCP server replies reliably back to the specific Fabric Edge `Loopback0`/RLOC that originated the Discover.', difficulty: 'Principal' },
      { q: 'Should `GUEST_VN` query your internal corporate Active Directory DNS servers directly via VRF leaking?', a: 'B1-B2: No—isolate Guest DNS to public resolvers or a hardened DMZ DNS forwarder whenever possible. Senior Detail: Exposing AD DNS directly gives untrusted guests reachability into the core identity subnet and enables internal DNS zone reconnaissance. Keep Guest DHCP/DNS segregated outside corporate `SHARED_SVC`.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Build a Zero-Leakage Shared Services Route-Target Policy',
      objectives: ['Restrict leaked routes strictly to `/32` DNS/DHCP/NTP hosts', 'Verify bidirectional return routes without cross-VN transit'],
      steps: [
        'Write exact IOS XE `ip prefix-list`, `route-map`, and `vrf definition` stanzas sharing `10.10.50.10/32` and `10.10.50.11/32` with `CORP_VN` and `OT_BMS_VN` while keeping `CORP_VN ↔ OT_BMS_VN` completely isolated.',
        'Prove mathematically why `GUEST_VN` cannot reach `10.20.22.45` even if someone misconfigures a host static route.',
        'Verify DHCP Option 82 return path requirements from a central DHCP server (`10.10.50.11`) back to a specific Fabric Edge switch.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Segmentation Design Guide (Shared Services)', url: REFS.sdaSeg },
      { label: 'Cisco SD-Access Design Guide (CVD)', url: REFS.sdaDesign },
      { label: 'Cisco SD-Access Deployment Guide (DHCP Option 82)', url: REFS.sdaDeploy }
    ]
  });

  // 15. Dual-Border ECMP, Asymmetric Return Paths & Stateful Firewall Drops
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'sda5c4-border-dual-ecmp-asymmetry-drops',
    title: 'Dual-Border ECMP, Asymmetric Return Paths & Stateful Firewall Drops',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Eliminate intermittent, maddening TCP resets and half-open timeouts across redundant dual-Border SD-Access topologies by diagnosing LISP RLOC ECMP hashing, BGP best-path divergence, and stateful firewall symmetry traps.',
    tags: ['SD-Access', 'Dual Border', 'ECMP', 'Asymmetric Routing', 'Stateful Firewall', 'LISP', 'TCP Drop'],
    overview: 'Dual-Border redundancy is mandatory in enterprise SD-Access—but when a **stateful firewall** sits anywhere in the Border/Fusion/WAN path without unified state synchronization, **outbound and inbound flows split across Border-1 and Border-2!** On the outbound path, a Fabric Edge hashes Flow A to **Border-1 (via LISP PxTR priority 1 / weight 50)**; on the return path, the external core hashes Flow A’s reply to **Border-2 (via BGP ECMP)**! If Border-1 and Border-2 feed **different stateful devices**, the return SYN-ACK hits a cold firewall with zero session state and gets silently dropped.',
    keyConcepts: [
      { term: 'Why Outbound & Inbound Split Automatically', detail: 'Outbound (Edge → Border) uses **LISP hash across equal priority/weight RLOCs** (`Border-1: p1/w50`, `Border-2: p1/w50`). Inbound (Core/Fusion → Border) uses **BGP ECMP or IGP hash**. The two hash algorithms and seed tuples differ—so ~50% of flows are **guaranteed asymmetric** unless both Borders converge onto the same stateful state owner!' },
      { term: 'Safe vs Unsafe Dual-Border Topologies', detail: '**SAFE**: Dual Borders → **Stateless Fusion Routers** (no session state!) OR Dual Borders → **Active/Passive HA Firewall** (single shared state table!). **UNSAFE**: Border-1 → standalone FW-1 AND Border-2 → standalone FW-2 with equal BGP/LISP metrics and zero state sync!' },
      { term: 'Active/Standby Border Steering (Emergency/Legacy Fix)', detail: 'If unclustered independent firewalls are unavoidable temporarily, force **deterministic Active/Standby symmetry** using: (1) **LISP Border Priority** (`Border-1 priority 1`, `Border-2 priority 2` — outbound), AND (2) **BGP `local-pref` / `AS-path prepend` / `MED`** (inbound). Both directions MUST prefer Border-1!' }
    ],
    architectureDetails: [
      'Silent Diagnostic Signature: ICMP ping often **works intermittently** (or completely if stateless/NATless), SSH connects then freezes after banner exchange, and HTTPS fails ~50% of the time depending on source ephemeral port hash! Seeing **"works on retry with new port"** screams ECMP asymmetry.',
      'Dual-Border Inter-Border Link / iBGP Mesh: When Borders connect to Fusion Routers with cross-links (`Border-1 ↔ Fusion-1/2`, `Border-2 ↔ Fusion-1/2`), ensure BGP `maximum-paths` and **loop-free** AS-Path/community tagging prevent routing loops during single-uplink failures.',
      'Precondition & Risk Warning: Changing LISP Border priority (`1` vs `2`) or BGP `AS-path prepend` halves aggregate active border bandwidth and shifts 100% of campus egress onto Border-1; verify Border-1 interface/CPU/firewall utilization stays `< 60%` before cutting over.',
      'Deterministic Rollback: Keep pre-change BGP route-maps and LISP locator-set priorities archived; restore equal priority/weight (`1 / 50`) immediately once the downstream firewall pair is upgraded to true Active/Passive HA or clustering.'
    ],
    cliConfigs: [
      {
        title: 'Fabric Border — Deterministic Inbound BGP Steering (AS-Path Prepend on Standby Border-2) (Simulated)',
        platform: 'Cisco Catalyst 9500 Border-2 (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0) — Applied ONLY on STANDBY Border-2
route-map RM-OUT-STANDBY-PREPEND permit 10
 description Make Border-2 less preferred inbound to match LISP priority 2 outbound
 set as-path prepend 65001 65001 65001

router bgp 65001
 address-family ipv4 vrf CORP_VN
  neighbor 10.255.10.6 remote-as 65100
  neighbor 10.255.10.6 route-map RM-OUT-STANDBY-PREPEND out
 exit-address-family

! Verify outbound LISP priority matches (Border-1 = 1, Border-2 = 2)
show lisp instance-id 4099 ipv4 map-cache 0.0.0.0/0`
      },
      {
        title: 'Diagnose 50% Asymmetric Flow Drops Across Borders (Simulated Packet/Counter Check)',
        platform: 'Cisco Catalyst 9500 Border-1 & Border-2 (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
! Compare BGP best path & ECMP flags on Fusion / External Core
show ip route vrf CORP_VN 10.20.22.0
! Routing entry for 10.20.22.0/24
!   * 10.255.10.1 (Border-1), metric 0
!     10.255.10.5 (Border-2), metric 0   <-- ECMP splitting return path!

! On Firewall-2, check out-of-state TCP SYN-ACK / mid-stream drops
show asp drop | include tcp-not-syn|first-packet
! Simulated PAN-OS equivalent:
! show counter global filter delta yes severity drop | match tcp_state`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Before remediation, Fusion splits return traffic (`10.255.10.1` & `10.255.10.5`) while Firewall-2 logs `tcp-not-syn` drops (~50% failure rate). After steering Border-2 to `priority 2` (outbound) and `AS-path prepend ×3` (inbound), 100% of flows traverse Border-1 symmetrically with zero cold-state drops.',
    comparisonTable: {
      title: 'Dual-Border Symmetry Risk Assessment',
      headers: ['Downstream Topology', 'ECMP Active/Active Safe?', 'Risk Without Steering', 'Recommended Fix'],
      rows: [
        ['**Stateless Fusion Routers (C9500/ASR)**', '**YES**', 'None (stateless)', 'Run full ECMP (`p1/w50` + BGP ECMP)'],
        ['**Active/Passive HA Firewall Pair**', '**YES** (both → Active)', 'None (single state owner)', 'Point both Borders to HA Active VIP/node'],
        ['**Two Unclustered Standalone Firewalls**', '**NO**', '**~50% TCP drops (`tcp-not-syn`)**', 'Match LISP priority + BGP prepend (Active/Standby)'],
        ['**Active/Active Clustered NGFWs (Synced)**', 'Conditional (vendor design)', 'Minor latency if state lookup hairpins', 'Follow exact vendor session-owner doc']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Users complain HTTPS apps fail roughly half the time, succeeding immediately when they hit Refresh',
        causes: ['Refreshing opens a new client ephemeral source port, re-hashing outbound traffic onto the firewall node that matches the inbound ECMP hash.'],
        resolution: ['Capture simultaneously on FW-1 and FW-2 for the failing host IP: SYN appears on FW-1 while SYN-ACK appears on FW-2 (confirmed asymmetry!).', 'Verify Firewall `tcp-not-syn` / out-of-state drop counter increments, then enforce Active/Passive HA or matched LISP+BGP Active/Standby steering.']
      },
      {
        symptom: 'Failover test of Border-1 shifts outbound traffic cleanly to Border-2, yet return traffic stays blackholed toward dead Border-1',
        causes: ['BGP hold-timer (`180s`) too slow without BFD, OR static return route on Fusion pointed solely at Border-1 without IP SLA tracking.'],
        resolution: ['Enable **BFD** (`250ms × 3`) on every Border↔Fusion eBGP session and replace static routes with dynamic eBGP exchange.']
      }
    ],
    interviewQA: [
      { q: 'Why does an active/active dual-Border design fail ~50% of HTTPS connections when wired directly to two independent firewalls?', a: 'B1-B2: Outbound LISP hashing and inbound BGP ECMP hashing send forward and return packets to different firewalls lacking shared session state. Senior Detail: On TCP SYN, FW-1 creates the session entry. On return SYN-ACK, the external router hashes to FW-2, which sees a mid-stream packet with no matching state and drops it (`tcp-not-syn`). Changing ephemeral port on browser refresh randomly aligns both hashes, creating confusing intermittent symptoms.', difficulty: 'Principal' },
      { q: 'Why is setting LISP `priority 1 / 2` alone NOT enough to eliminate asymmetric routing across dual Borders?', a: 'B1-B2: LISP priority controls only *outbound* traffic leaving the fabric; you must also steer *inbound* traffic using BGP attributes. Senior Detail: Unless inbound BGP (`AS-path prepend`, `MED`, or `local-pref` on Fusion) also prefers Border-1 over Border-2, return traffic continues arriving at Border-2 while outbound leaves Border-1—creating **100% asymmetry** instead of 50%!', difficulty: 'Principal' },
      { q: 'If both Borders connect to a stateless Catalyst 9500 Fusion Router pair (no firewall inline), is Active/Active dual-Border ECMP safe?', a: 'B1-B2: Yes—stateless routers maintain zero per-flow TCP session tables, so asymmetric paths forward packets cleanly. Senior Detail: Both Borders can run equal LISP priority/weight (`1/50`) and BGP ECMP simultaneously for full active/active throughput and fast sub-second BFD failover.', difficulty: 'Senior' },
      { q: 'How do you prove ECMP asymmetry decisively in under 2 minutes?', a: 'B1-B2: Check firewall `tcp-not-syn` / `first-packet` drop counters while running parallel packet captures on Border-1 and Border-2. Senior Detail: Observing client `SYN` solely on Border-1/FW-1 and server `SYN-ACK` solely on Border-2/FW-2 for the exact same 5-tuple is irrefutable proof of split-path asymmetry.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Eliminate 50% TCP Drops in a Dual-Border Unclustered Firewall Topology',
      objectives: ['Align outbound LISP priority and inbound BGP path selection', 'Validate zero `tcp-not-syn` drops during normal operation and Border-1 failure'],
      steps: [
        'Given Border-1 (`10.255.0.2`) and Border-2 (`10.255.0.3`) each wired to standalone FW-1 and FW-2, write the exact LISP priority + BGP `AS-path prepend` configs to make Border-1 active for both directions.',
        'Predict what happens if you forget the inbound BGP prepend (100% asymmetry!).',
        'Verify failover convergence time with default BGP hold timer (`180s`) vs BFD (`250ms × 3 = 750ms`).'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide (Dual Border & HA)', url: REFS.sdaDesign },
      { label: 'Cisco SD-Access Deployment Guide (CVD)', url: REFS.sdaDeploy },
      { label: 'RFC 9300 — LISP Locator Priority & Weight', url: REFS.rfc9300 }
    ]
  });

  // 16. External Routing Policy, Summarization & Route-Map Filtering at Fabric Borders
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'sda5c4-border-routing-policy-summarization',
    title: 'External Routing Policy, Summarization & Route-Map Filtering at Fabric Borders',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Protect the SD-Access fabric and external WAN/DC core from route leaks, routing table bloat, and accidental hijacks by applying strict prefix-lists, BGP communities, aggregate summarization, and `maximum-prefix` guardrails at Border eBGP peers.',
    tags: ['SD-Access', 'BGP', 'Summarization', 'Route-Map', 'Prefix-List', 'Maximum-Prefix', 'Communities', 'Filtering'],
    overview: 'A single misconfigured Fusion router or branch peer redistributing **10,000 stray OSPF `/32`s or an unintended `0.0.0.0/0`** into an SD-Access Border can overwhelm LISP Map-Server memory and hijack an entire site’s traffic! Principal engineers treat every Border eBGP peering like an **untrusted enterprise demarcation point**: filter inbound prefixes strictly, enforce **`maximum-prefix` thresholds**, tag campus aggregates with **BGP communities** for deterministic WAN/DC handling, and export **only summarized IP Pool aggregates** outbound (never host `/32`s!).',
    keyConcepts: [
      { term: 'Outbound Summarization (IP Pool Aggregates Only)', detail: 'Campus Fabric IP Pools should be allocated contiguously per site (e.g., `10.20.0.0/16` covering VLAN pools `10.20.20.0/24`–`10.20.39.0/24`). Export clean summaries (`aggregate-address ... summary-only`) to the Fusion/WAN—minimizing global BGP churn during campus expansions and suppressing LISP `/32` host leakage!' },
      { term: 'Inbound `prefix-list` + `maximum-prefix` Guardrails', detail: 'Never trust an external neighbor blindly! On **Internal Borders**, permit only expected private RFC 1918 DC/branch prefixes (deny `0.0.0.0/0`, bogons, and **deny your own campus pools** to prevent reflection loops!). Set `maximum-prefix <N> 80 warning-only` (or teardown with restart timer) to protect LISP/RIB memory.' },
      { term: 'BGP Communities (`no-export`, Region/Site Tags)', detail: 'Tag outbound campus aggregates with structured communities (e.g., `65001:100` = EU Campus, `65001:4099` = `CORP_VN`) so Fusion, MPLS, and SD-WAN hubs apply uniform path policy without brittle IP-prefix lists everywhere.' }
    ],
    architectureDetails: [
      'Self-Prefix Reflection Guard: Always **deny your own local campus summary** (`10.20.0.0/16`) on Border **inbound** route-maps—if a misconfigured Fusion peer or MPLS hub reflects it back with lower metric/AD, the Border can silently loop packets back out into the Fusion!',
      'IPv4/IPv6 Dual-Stack Parity: Don’t harden IPv4 eBGP while leaving IPv6 `address-family ipv6 vrf` wide open with zero prefix-lists or `maximum-prefix` guards.',
      'Precondition & Risk Warning: Applying `maximum-prefix` **without `warning-only`** tears down the live BGP session immediately if the neighbor exceeds the limit (e.g., during a valid DC subnet rollout); baseline current counts (`show ip bgp ... summary`) and set limit with **2×–3× headroom**.',
      'Deterministic Rollback: Apply `route-map` changes safely and run `clear ip bgp vrf CORP_VN 10.255.10.2 soft in` (soft reconfiguration) rather than hard-clearing BGP; detach offending route-map via `no neighbor ... route-map` if legitimate prefixes are inadvertently filtered.'
    ],
    cliConfigs: [
      {
        title: 'Fabric Border (IOS XE 17.12) — Hardened Inbound/Outbound BGP Policy & Communities (Simulated)',
        platform: 'Cisco Catalyst 9500 Fabric Border (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
ip prefix-list PL-LOCAL-CAMPUS seq 10 permit 10.20.0.0/16
ip prefix-list PL-LOCAL-CAMPUS seq 20 permit 10.20.0.0/16 le 24

ip prefix-list PL-ALLOW-IN-INTERNAL seq 5 deny 10.20.0.0/16 le 32  ! Prevent reflection!
ip prefix-list PL-ALLOW-IN-INTERNAL seq 10 permit 10.100.0.0/16 le 24
ip prefix-list PL-ALLOW-IN-INTERNAL seq 20 permit 10.10.50.0/24 le 32
ip prefix-list PL-ALLOW-IN-INTERNAL seq 99 deny 0.0.0.0/0 le 32

route-map RM-BORDER-IN permit 10
 match ip address prefix-list PL-ALLOW-IN-INTERNAL

route-map RM-BORDER-OUT permit 10
 match ip address prefix-list PL-LOCAL-CAMPUS
 set community 65001:100 65001:4099 additive

router bgp 65001
 address-family ipv4 vrf CORP_VN
  aggregate-address 10.20.0.0 255.255.0.0 summary-only
  neighbor 10.255.10.2 route-map RM-BORDER-IN in
  neighbor 10.255.10.2 route-map RM-BORDER-OUT out
  neighbor 10.255.10.2 maximum-prefix 500 80 warning-only
  neighbor 10.255.10.2 send-community both
 exit-address-family`
      },
      {
        title: 'Verify Filtered Prefixes & Community Tagging Without Dropping BGP (Simulated)',
        platform: 'Cisco Catalyst 9500 Fabric Border (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show ip bgp vpnv4 vrf CORP_VN neighbors 10.255.10.2 advertised-routes
! Expect ONLY aggregate 10.20.0.0/16 (zero /32 host prefixes!)

show ip bgp vpnv4 vrf CORP_VN 10.20.0.0/16
! Verify Community: 65001:100 65001:4099

clear ip bgp vpnv4 vrf CORP_VN 10.255.10.2 soft in`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `advertised-routes` shows strictly the single `10.20.0.0/16` summary tagged with `65001:100 65001:4099` (zero `/32` host churn). Inbound filtering rejects self-reflected `10.20.x.x` prefixes while capping total accepted routes safely with `maximum-prefix 500 80 warning-only`.',
    comparisonTable: {
      title: 'Border eBGP Hardening Controls & Failure Prevented',
      headers: ['Control', 'Direction', 'Risk / Incident Prevented', 'Recommended Setting'],
      rows: [
        ['`aggregate-address summary-only`', 'Outbound', 'BGP table bloat from /24 pools or /32 hosts', 'One contiguous `/16`–`/19` per site VN'],
        ['Self-prefix `deny` in `prefix-list`', 'Inbound', 'Fusion/WAN reflecting campus routes into loop', 'Deny own site supernet `le 32`'],
        ['`maximum-prefix <N> 80`', 'Inbound', 'Misconfigured peer blowing up LISP/RIB RAM', '2×–3× baseline; `warning-only` first'],
        ['BGP Communities', 'Outbound', 'Brittle remote IP ACLs across MPLS/DC', '`ASN:Region` + `ASN:VNID`'],
        ['`soft` BGP refresh', 'Operations', 'Unnecessary outage during policy edits', 'Use Route Refresh (`soft in/out`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Campus site summary `10.20.0.0/16` disappears from Fusion router immediately after adding `aggregate-address summary-only`',
        causes: ['BGP requires **at least one contributing component subnet** (`10.20.22.0/24`) already present in the BGP table before originating the aggregate!'],
        resolution: ['Verify `show ip bgp vpnv4 vrf CORP_VN` lists at least one specific `10.20.x.x` prefix inside `CORP_VN`; add a valid `network` statement or check LISP-to-BGP export.']
      },
      {
        symptom: 'Newly deployed remote DC subnet (`10.101.5.0/24`) is unreachable from campus even though Fusion advertises it',
        causes: ['Border inbound `PL-ALLOW-IN-INTERNAL` prefix-list did not include `10.101.0.0/16` and dropped it at the trailing implicit/explicit deny.'],
        resolution: ['Run `show ip bgp vpnv4 vrf CORP_VN neighbors 10.255.10.2 received-routes` (if soft-reconfig enabled) or check Fusion `advertised-routes`, update `PL-ALLOW-IN-INTERNAL`, and run `soft in`.']
      }
    ],
    interviewQA: [
      { q: 'Why must a Border’s inbound `prefix-list` explicitly deny the local campus’s own summary prefix?', a: 'B1-B2: To stop a misconfigured Fusion router or WAN hub from reflecting campus routes back into the Border and creating a forwarding loop. Senior Detail: Even though BGP loop prevention (`AS_PATH`) blocks same-AS loops, redistribution or `allowas-in`/`as-override` setups on WAN/Fusion cores can strip AS history—explicitly denying local campus prefixes inbound closes that hole completely.', difficulty: 'Senior' },
      { q: 'Why does `aggregate-address 10.20.0.0 255.255.0.0 summary-only` silently fail to advertise anything if no child route is in BGP?', a: 'B1-B2: BGP only advertises an aggregate route when at least one more-specific contributing prefix exists inside the local BGP table. Senior Detail: If LISP-to-BGP export didn’t inject any component `/24` pool (e.g., empty VN or missing `network`), the Border suppresses the summary cleanly—preventing blackhole advertisements for unbuilt subnets.', difficulty: 'Senior' },
      { q: 'Why should you use `warning-only` initially when deploying BGP `maximum-prefix` on a live SD-Access Border?', a: 'B1-B2: Without `warning-only`, hitting the limit tears down the entire eBGP peering and drops all campus egress traffic instantly. Senior Detail: Baseline normal prefix counts across all VNs, set `maximum-prefix` to ~2×–3× peak expected growth, alert NOC at `80%` threshold, and only promote to hard teardown (with `restart`) on untrusted external/partner peers.', difficulty: 'Principal' },
      { q: 'How do structured BGP communities simplify multi-site SD-Access routing policies at the core/WAN?', a: 'B1-B2: Communities tag routes with metadata (site region, VN, active/backup role) so downstream routers apply consistent policy without editing hundreds of prefix-lists. Senior Detail: Tagging `65001:4099` (`CORP_VN`) and `65001:100` (primary region) lets Fusion/MPLS/SD-WAN hubs set `local-pref`, leak rules, and filtering uniformly across every site automatically.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Harden an Internal Border eBGP Session Against Route Leaks & Reflection',
      objectives: ['Author bidirectional prefix-lists, summary-only aggregation, communities, and `maximum-prefix` guards', 'Validate zero outage via soft reconfiguration'],
      steps: [
        'Write inbound/outbound route-maps for a site using `10.20.0.0/16`, learning only DC `10.100.0.0/16` and Shared Services `10.10.50.0/24`.',
        'Verify your inbound filter blocks `0.0.0.0/0`, `10.20.22.0/24` (self-reflection), and bogon `192.0.2.0/24`.',
        'Document the exact `show ip bgp` commands proving `10.20.0.0/16` carries community `65001:4099` and zero `/32` host routes leak.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide (External Routing)', url: REFS.sdaDesign },
      { label: 'Cisco IOS XE 17.12 LISP & BGP Configuration Guide', url: REFS.iosxeLisp },
      { label: 'Cisco SD-Access Deployment Guide (CVD)', url: REFS.sdaDeploy }
    ]
  });

  // 17. SD-Access Multi-Site Transit (IP Transit vs SD-Access Transit with Transit CP Nodes)
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'sda5c4-border-multisite-ip-vs-sda-transit',
    title: 'SD-Access Multi-Site Transit: IP Transit vs SD-Access Transit with Transit CP Nodes',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Connect multiple geographically distributed SD-Access fabric sites by choosing accurately between **IP Transit** (universal, BGP/VRF-Lite over any WAN, SXP needed for SGT) and **SD-Access Transit** (end-to-end VXLAN-GPO + inline SGTs + Transit Control Plane Node across dark fiber / high-speed metro Ethernet).',
    tags: ['SD-Access', 'Multi-Site', 'IP Transit', 'SD-Access Transit', 'Transit Control Plane', 'TCPN', 'VXLAN-GPO'],
    overview: 'When an enterprise operates **multiple SD-Access Fabric Sites** (e.g., HQ, Campus-B, Branch-C), they must interconnect through a **Transit** type orchestrated by Catalyst Center. The choice between **IP Transit** and **SD-Access Transit** hinges on three hard realities: (1) **underlying WAN transport / MTU** (can it pass jumbo UDP 4789 VXLAN-GPO?), (2) **end-to-end VN & SGT preservation**, and (3) **failure-domain isolation** (a bad Transit Control Plane Node affects all sites attached to an SD-Access Transit!).',
    keyConcepts: [
      { term: 'IP Transit (Universal L3 VRF-Lite / WAN)', detail: 'Sites terminate VXLAN-GPO at their local **Fabric Border**, hand off plain IP packets per VN via **eBGP VRF-Lite** over MPLS, SD-WAN, DMVPN, or dark fiber. **Pros**: Works over **any WAN**, standard `1500B` MTU, full routing/firewall control between sites, strong blast-radius isolation. **Cons**: **Strips inline SGTs!** Preserving SGTs requires **SXP v4/v5**, **pxGrid**, or CMD-capable hardware across the WAN.' },
      { term: 'SD-Access Transit (End-to-End Fabric Overlay)', detail: 'Extends **VXLAN-GPO + LISP** directly from Site-A Border → Site-B Border over a high-speed IP underlay (`≥ 1550B+ MTU` required, typically **dark fiber / DWDM / metro L3**). A dedicated **Transit Control Plane Node (TCPN)** aggregates summarized Fabric Site IP Pool prefixes (NOT `/32` host routes!) across sites. **Preserves VNs + SGTs inline natively** with zero SXP!' },
      { term: 'Transit Control Plane Node (TCPN) Scale Role', detail: 'Crucially, the TCPN **does NOT store every laptop `/32` from every site**—it stores **site-level IP Pool summaries** pointing to each site’s Border RLOCs! Site-A Edge resolves `Site-B Pool -> Site-B Border` via TCPN, tunnels VXLAN-GPO across the transit, and Site-B Border looks up the exact local Edge RLOC inside Site-B.' }
    ],
    architectureDetails: [
      'Latency & Firewall Constraint: **Never** stretch **SD-Access Transit** across high-latency trans-oceanic MPLS/Internet circuits or sites demanding **mandatory stateful firewalls** between every building pair! SD-Access Transit assumes a trusted, low-latency, jumbo-MTU IP underlay without inline NAT/fragmentation.',
      'TCPN Redundancy Rule: Always deploy **at least two dedicated Transit Control Plane Nodes (TCPNs)** placed in geographically/electrically diverse core hubs (NOT overloaded onto a small branch switch!). Losing all TCPNs prevents *new* cross-site prefix lookups.',
      'Can a Site Join Both? YES—a campus can use **SD-Access Transit** to interconnect two sister buildings across dark fiber (native SGT preservation!) while simultaneously using **IP Transit** to connect to global MPLS/SD-WAN branches and Data Centers.',
      'Precondition & Risk Warning: Enabling SD-Access Transit across a WAN circuit limited to `1500B` IP MTU silently **fragments or drops** `1550B` VXLAN-GPO frames (large TLS/SMB packets hang while small pings succeed!). Always verify end-to-end **DF-bit jumbo ping (`>= 1550B` / `1600B`)** *before* configuring!'
    ],
    cliConfigs: [
      {
        title: 'Verify Jumbo MTU Path Before Deploying SD-Access Transit (Simulated)',
        platform: 'Cisco Catalyst 9500 Border-A → Border-B (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0) — Underlay IP reachability check
! VXLAN-GPO adds 50B (IPv4) / 70B (IPv6) — test DF-bit >= 1600B!
ping 10.255.1.2 size 1600 df-bit repeat 5
! Success rate is 100 percent (5/5), round-trip min/avg/max = 2/2/3 ms

! Inspect Transit Control Plane Node (TCPN) registered site summaries
show lisp site
! Site Name       EID-Prefix          Border RLOCs
! SITE_HQ         10.20.0.0/16        10.255.0.2, 10.255.0.3
! SITE_CAMPUS_B   10.30.0.0/16        10.255.1.2, 10.255.1.3`
      },
      {
        title: 'Verify Cross-Site SD-Access Transit LISP Resolution (Site-A Border) (Simulated)',
        platform: 'Cisco Catalyst 9500 Border-A (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show lisp instance-id 4099 ipv4 map-cache 10.30.22.15
! 10.30.0.0/16, uptime: 12d04h, via map-reply (from TCPN 10.255.250.1)
!   RLOC: 10.255.1.2  (Site-B Border-1, prio 1, wt 50)
!   RLOC: 10.255.1.3  (Site-B Border-2, prio 1, wt 50)
! VXLAN-GPO carries VNID 4099 + SGT inline — zero SXP required!`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Underlay `ping size 1600 df-bit` passes 100% (`2 ms` RTT), confirming jumbo MTU across the transit. `show lisp site` on the TCPN tracks strictly site summaries (`10.20.0.0/16`, `10.30.0.0/16`), and Site-A Border caches `10.30.0.0/16` pointing to Site-B Borders carrying VNs and SGTs inline.',
    comparisonTable: {
      title: 'IP Transit vs SD-Access Transit Architectural Comparison',
      headers: ['Dimension', 'IP Transit', 'SD-Access Transit (with TCPN)'],
      rows: [
        ['**SGT Propagation**', 'Lost on wire (needs SXP/pxGrid/CMD)', '**Native inline VXLAN-GPO** (zero SXP!)'],
        ['**VN Propagation**', 'Per-VN BGP VRF-Lite hand-offs', '**Native VNID inside VXLAN-GPO**'],
        ['**WAN MTU Requirement**', 'Standard `1500B` works', '**Jumbo (`≥ 1550–1600B+`) mandatory**'],
        ['**Underlay Compatibility**', 'Any MPLS, SD-WAN, ISP, FW, NAT', 'Dark fiber / metro L3 / trusted IP core only'],
        ['**Blast Radius / Coupling**', 'Fully decoupled per site', 'Shared TCPN & LISP control plane'],
        ['**Inter-Site Firewalling**', 'Easy (native L3 hand-off)', 'Complex (requires hairpin / IP Transit)'],
        ['**Ideal Deployment**', 'Global WAN, MPLS, branches, DC', 'Metro multi-campus dark fiber / ring']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After enabling SD-Access Transit between HQ and Campus-B, small pings succeed while HTTPS/SMB file transfers hang',
        causes: ['An intermediate transit circuit or optical switch dropped `1550B+` VXLAN-GPO frames due to `1500B` MTU limit (classic MTU blackhole).'],
        resolution: ['Run `ping <remote-border-rloc> size 1600 df-bit` across the transit path and increase MTU to `>= 9100B` on every transit hop—or switch to **IP Transit** if the carrier caps MTU at `1500B`.']
      },
      {
        symptom: 'New Fabric Site-C cannot reach Site-A or Site-B pools over SD-Access Transit despite healthy underlay IGP',
        causes: ['TCPN (`Transit Control Plane Node`) missing Site-C Border authentication key/EID registration, OR Site-C Edge points at wrong TCPN RLOC.'],
        resolution: ['Run `show lisp site` on both TCPNs to verify Site-C’s summary prefix appears as `yes` (registered).', 'Check `UDP 4342` (LISP control) reachability between Site-C Border loopbacks and TCPN loopbacks.']
      }
    ],
    interviewQA: [
      { q: 'Does a Transit Control Plane Node (TCPN) store every individual `/32` endpoint route from all fabric sites?', a: 'B1-B2: No—it stores summarized IP Pool prefixes mapped to each site’s Border RLOCs, keeping global scale compact. Senior Detail: Local site Control-Plane Nodes hold `/32` host EIDs inside their site. The TCPN only maps `10.30.0.0/16 -> Site-B Borders`, enabling hierarchical LISP resolution across dozens of campuses without blowing up control-plane memory.', difficulty: 'Principal' },
      { q: 'What is the #1 physical reason SD-Access Transit fails on carrier Ethernet or third-party WAN circuits?', a: 'B1-B2: Insufficient MTU to carry the extra 50–70 bytes of VXLAN-GPO encapsulation without fragmentation or drops. Senior Detail: Standard `1500B` customer frames become `1550B` (IPv4 outer) or `1570B` (IPv6 outer)—plus extra if MACsec is enabled. Always prove `size 1600 df-bit` passes across every hop before deploying SD-Access Transit, or choose IP Transit instead.', difficulty: 'Senior' },
      { q: 'When should you explicitly choose **IP Transit** over **SD-Access Transit**?', a: 'B1-B2: Whenever connecting across MPLS/Internet/SD-WAN, enforcing stateful firewalls between sites, or isolating site failure domains. Senior Detail: IP Transit uses standard VRF-Lite/eBGP hand-offs over `1500B` MTU and decouples site control planes cleanly—you simply carry SGTs across non-CTS WAN hops using SXP v4/v5 or pxGrid where needed.', difficulty: 'Senior' },
      { q: 'Can a single HQ SD-Access site participate in BOTH SD-Access Transit and IP Transit simultaneously?', a: 'B1-B2: Yes—a common hybrid design uses SD-Access Transit between close metro buildings and IP Transit to global branches/DC. Senior Detail: The HQ Border joins the TCPN for sister-building inline SGT/VN reachability while running standard VRF-Lite eBGP IP Transit toward MPLS/SD-WAN hubs and Data Center cores.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Choose Transit Architecture for a 4-Site Regional Enterprise',
      objectives: ['Match IP Transit vs SD-Access Transit to MTU, latency, and security needs', 'Verify hierarchical TCPN prefix resolution'],
      steps: [
        'Site Matrix: HQ ↔ Building-2 (2 km dark fiber, 9100B MTU), HQ ↔ Branch-Berlin (MPLS 1500B MTU, firewall required), HQ ↔ Cloud-DC (Direct Connect). Assign the optimal Transit type and SGT transport to each link.',
        'Trace the two-step LISP lookup for an HQ user pinging `10.30.22.15` in Building-2 over SD-Access Transit.',
        'Design TCPN redundancy (node count, placement, underlay protocol) preventing single-point transit failure.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide (Multi-Site Transit)', url: REFS.sdaDesign },
      { label: 'RFC 9301 — LISP Control-Plane Specification', url: REFS.rfc9301 },
      { label: 'Cisco SD-Access Deployment Guide (CVD)', url: REFS.sdaDeploy }
    ]
  });

  // 18. Integrating Data Center Fabrics (ACI / NX-OS EVPN) with SD-Access Borders
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'sda5c4-border-dc-integration-aci-evpn',
    title: 'Integrating Data Center Fabrics (ACI / NX-OS EVPN) with SD-Access Borders',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Interconnect Cisco SD-Access campus fabrics cleanly with Data Center fabrics (**Cisco ACI** or **NX-OS VXLAN EVPN**) across L3Out / Border Leaf hand-offs—preserving VRF segmentation, summarizing routes strictly, and aligning SGT↔EPG policy without stitching fragile L2 stretches!',
    tags: ['SD-Access', 'Data Center', 'Cisco ACI', 'NX-OS EVPN', 'L3Out', 'SGT', 'EPG', 'Integration'],
    overview: 'Campus SD-Access (`LISP + VXLAN-GPO`) and Data Center fabrics (**Cisco ACI** or **NX-OS BGP EVPN**) are **separate overlay domains**—**never** merge their control planes or stretch raw Layer 2 VLANs between them! The battle-tested integration pattern is a clean **Layer 3 IP demarcation**: **SD-Access Border Node ↔ (Optional Fusion Firewall) ↔ ACI Border Leaf (L3Out) / EVPN Border Leaf**, exchanging **summarized VRF-Lite eBGP prefixes** per VN/VRF and translating **Campus SGTs ↔ DC EPGs/VRFs** through **ISE** (`pxGrid`/SXP) or stateful NGFW inspection.',
    keyConcepts: [
      { term: 'Never Merge Overlays (L3 Demarcation Rule)', detail: 'Campus optimizes for **roaming user mobility, 802.1X/ISE, and dynamic `/32` endpoints** (LISP + VXLAN-GPO). DC optimizes for **server clusters, load balancers, and east-west bare-metal/K8s scale** (ACI/EVPN). Connecting them via **routed L3 VRF-Lite eBGP** contains BUM storms, STP, and control-plane bugs strictly inside each domain.' },
      { term: 'ACI L3Out / EVPN Border Leaf Mapping', detail: 'Each SD-Access VN (`CORP_VN`, `PCI_VN`, `OT_VN`) maps to a matching **ACI VRF** (via dedicated **L3Out** sub-interface) or **NX-OS EVPN L3 VRF** on Border Leaves—optionally separated by a **Data Center Firewall** enforcing contract inspection between campus user VNs and DC app tiers.' },
      { term: 'Policy Translation: SGT ↔ ACI EPG (`pcTag`)', detail: 'Using **ISE–ACI Integration** (or SXP/pxGrid on the DC Firewall), campus SGTs (`Employees`, `Contractors`) map directly into **ACI External EPGs / `pcTag` contracts**—letting DC teams grant `Employees -> ERP_App_EPG: HTTPS` without hardcoding campus IP pools that change across branches!' }
    ],
    architectureDetails: [
      'Route Summarization Contract: Campus Borders send **aggregated site summaries** (`10.20.0.0/16`) into DC L3Out. DC Border Leaves send **aggregated DC app supernets** (`10.100.0.0/16`, NOT thousands of K8s pod `/32`s or vMotion host routes!) back to Campus Internal/Anywhere Borders.',
      'ACI Common-VRF / Shared-Services Caution: If ACI hosts shared services (`DNS/AD/NTP`) inside a **Shared Tenant (`common`)**, ensure L3Out **vzAny / contract scope** matches exact campus subnets AND return routes prevent unintentional cross-VRF transit (`CORP → ACI common → GUEST`).',
      'Precondition & Risk Warning: Enabling **direct VXLAN/L2 DCI** between campus switches and DC leaves spreads broadcast storms, ARP flooding, and LISP/EVPN mobility conflicts across both buildings! Always insist on L3 routed demarcation.',
      'Deterministic Rollback: Stage the new DC L3Out / EVPN Border Leaf eBGP peering inside a test VRF (`LAB_VN`) first with strict `maximum-prefix` and `route-map` filters; verify ACI contracts / hit counts before cutting over `CORP_VN` traffic from legacy core links.'
    ],
    cliConfigs: [
      {
        title: 'SD-Access Border ↔ NX-OS VXLAN EVPN Border Leaf Hand-Off (Simulated)',
        platform: 'Cisco Nexus 9300-FX3 Border Leaf (NX-OS 10.3) (Simulated)',
        code: `! Simulated evidence (Device tested: 0) — NX-OS EVPN Border Leaf side
vrf context CORP_VN
  rd auto
  address-family ipv4 unicast
    route-target both auto
    route-target both auto evpn

interface Ethernet1/51.3001
  description FROM_SDA_BORDER1_CORP_VN
  encapsulation dot1q 3001
  vrf member CORP_VN
  ip address 10.255.20.2/30
  no shutdown

router bgp 65200
  vrf CORP_VN
    neighbor 10.255.20.1
      remote-as 65001
      address-family ipv4 unicast
        prefix-list PL-FROM-SDA-CAMPUS in
        prefix-list PL-TO-SDA-CAMPUS out`
      },
      {
        title: 'Verify Cross-Fabric Summarized eBGP & ACI/EVPN Reachability (Simulated)',
        platform: 'Cisco Catalyst 9500 Fabric Border (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show ip bgp vpnv4 vrf CORP_VN neighbors 10.255.20.2 summary
! Neighbor 10.255.20.2 (AS 65200) State/PfxRcd: 42 (clean summaries!)

! Verify DC prefix imported into LISP database on Internal Border
show lisp instance-id 4099 ipv4 database | include 10.100.
! Check ACI External EPG contract / hit counters on APIC (GUI/CLI check)
! show zoning-rule scope <VRF_VNID> | include <src_pcTag>`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. SD-Access Border (`AS 65001`) peers cleanly via L3 VRF-Lite eBGP with NX-OS EVPN Border Leaf (`AS 65200`), exchanging `42` summarized DC prefixes (zero pod/host `/32` noise!) inside `CORP_VN` with full fault-domain separation.',
    comparisonTable: {
      title: 'Campus SD-Access ↔ Data Center Integration Comparison',
      headers: ['DC Fabric Type', 'Demarcation Protocol', 'Policy Translation', 'Avoid This Anti-Pattern'],
      rows: [
        ['**Cisco ACI**', 'eBGP VRF-Lite to **ACI L3Out**', 'ISE–ACI Integration (SGT ↔ EPG/ExtEPG) or NGFW', 'Stretching L2 EPG bridge domains to campus'],
        ['**NX-OS VXLAN EVPN**', 'eBGP VRF-Lite to **Border Leaf**', 'DC NGFW via pxGrid/SXP (or inline if SKU supports)', 'Direct EVPN Type-2 `/32` leak into campus LISP'],
        ['**Legacy 3-Tier DC**', 'eBGP VRF-Lite via Fusion/FW', 'Static subnet SGT map + pxGrid NGFW', 'Flat VLAN trunk into campus core']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Campus `CORP_VN` learns DC prefixes via ACI L3Out, yet traffic to ACI `App_EPG` is silently dropped inside ACI',
        causes: ['Missing **ACI Contract** between the Campus L3Out External EPG and `App_EPG`, OR missing `External Subnets for External EPG` (`0.0.0.0/0` / `10.20.0.0/16`) classification!'],
        resolution: ['Verify exact `prefix` matches in ACI L3Out ExtEPG classification and check APIC contract drop counters (`show zoning-rule` / ACI Endpoint Tracker).', 'Confirm **no duplicate/overlapping subnet** matches two competing ExtEPGs in the same VRF.']
      },
      {
        symptom: 'SD-Access Border CPU spikes after interconnecting with NX-OS EVPN Border Leaf',
        causes: ['EVPN Border Leaf accidentally exported thousands of `/32` **Type-2 MAC-IP host routes** instead of summarized **Type-5 IP Prefix** aggregates!'],
        resolution: ['Restrict NX-OS EVPN outbound `prefix-list` strictly to summarized `/16`–`/24` DC prefixes (`le 24`) and set `maximum-prefix` on the SD-Access Border immediately.']
      }
    ],
    interviewQA: [
      { q: 'Why should you NEVER stretch a Layer 2 VLAN or merge VXLAN overlays directly between SD-Access and ACI/EVPN?', a: 'B1-B2: Keeping an L3 routed demarcation isolates failures, prevents broadcast storms, and lets each fabric evolve independently. Senior Detail: SD-Access uses LISP+VXLAN-GPO tuned for dynamic user roaming and 802.1X, whereas ACI/EVPN uses MP-BGP EVPN or COOP tuned for DC compute mobility. Terminating both at a routed eBGP VRF-Lite hand-off (plus optional NGFW) prevents control-plane bugs or BUM floods from crossing domains.', difficulty: 'Principal' },
      { q: 'Why must an NX-OS EVPN Border Leaf filter out Type-2 `/32` host routes before exporting to an SD-Access Border?', a: 'B1-B2: Exporting thousands of server/VM `/32` host routes floods campus LISP tables and triggers constant churn during vMotion. Senior Detail: Advertise only summarized IP Prefix routes (Type-5 / aggregate `/16`–`/24`) across the Campus-to-DC boundary—the DC fabric handles exact host-location lookup internally.', difficulty: 'Senior' },
      { q: 'What are the two most common reasons traffic dies inside Cisco ACI even when the SD-Access Border shows valid eBGP routes?', a: 'B1-B2: Missing ACI Contract permitting the flow, or missing subnet classification on the L3Out External EPG. Senior Detail: ACI is whitelist-only between EPGs (unless `vzAny` allows it). Even with healthy eBGP routes, an unclassified campus source prefix (`pcTag` miss) or absent provider/consumer contract drops packets inside the leaf ASIC silently.', difficulty: 'Senior' },
      { q: 'How can campus user roles (`Employees`, `Contractors`) stay meaningful inside Cisco ACI without rewriting contracts for every new branch subnet?', a: 'B1-B2: Integrate ISE with ACI (via pxGrid/SXP) so SGTs map dynamically to ACI EPGs/contracts. Senior Detail: ISE propagates `{IP -> SGT}` identity context to ACI or a mediating NGFW, keeping campus role definitions unified across branches while DC teams manage app-tier contracts natively.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Design a Clean L3Out Demarcation Between SD-Access & Cisco ACI / EVPN',
      objectives: ['Map 3 campus VNs cleanly to DC VRFs and summarize routes strictly', 'Translate 3 campus SGTs into DC contracts without L2 stretch'],
      steps: [
        'Draw `CORP_VN`, `PCI_VN`, and `OT_VN` hand-offs from dual SD-Access Borders → HA NGFW → ACI Border Leaves (`L3Out`) or NX-OS EVPN Border Leaves.',
        'Specify exact prefix summaries (`10.20.0.0/16` northbound, `10.100.0.0/16` southbound) and verify Type-2 `/32` routes are blocked.',
        'Map `Employees`, `Contractors`, and `IT_Admins` SGTs to `Web_EPG` and `DB_EPG` contracts via ISE/NGFW.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide (Data Center Integration)', url: REFS.sdaDesign },
      { label: 'Cisco SD-Access Segmentation Design Guide', url: REFS.sdaSeg },
      { label: 'Cisco SD-Access Deployment Guide (CVD)', url: REFS.sdaDeploy }
    ]
  });

  // 19. SD-Access + WAN / SD-WAN Border Integration (End-to-End Segmentation Preservation)
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'sda5c4-border-wan-sdwan-segmentation',
    title: 'SD-Access + WAN / SD-WAN Border Integration: End-to-End Segmentation Preservation',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Connect SD-Access campuses and branches over **Cisco Catalyst SD-WAN** (or third-party SD-WAN) with **end-to-end VN/VPN segmentation preservation**, **inline SGT propagation** (or SXP/pxGrid), and **Application-Aware Routing (AAR)**—avoiding double-NAT, route redistribution loops, and MTU fragmentation.',
    tags: ['SD-Access', 'SD-WAN', 'Catalyst SD-WAN', 'VPN Mapping', 'SGT', 'OMP', 'AAR', 'Border Integration'],
    overview: 'Modern enterprises pair **SD-Access** (campus/branch LAN fabric) with **Catalyst SD-WAN** (WAN transport overlay across MPLS/DIA/5G). Integrating them cleanly means **every SD-Access VN maps 1:1 to a matching SD-WAN Service VPN** (e.g., `CORP_VN ↔ VPN 10`, `GUEST_VN ↔ VPN 20`, `OT_VN ↔ VPN 30`)—keeping **macro-segmentation intact across every branch in the world**! On Cisco **Catalyst 8000 / ISR** SD-WAN edges running IOS XE, **SGTs can travel inline inside IPsec/SD-WAN headers** (or via **SXP v4/v5** when traversing third-party SD-WAN appliances).',
    keyConcepts: [
      { term: '1:1 VN ↔ SD-WAN Service VPN Mapping', detail: 'SD-Access Border hands off each VN via **L3 VRF-Lite eBGP** to the colocated SD-WAN Edge router’s matching **Service VPN (`vrf`)**. SD-WAN advertises those summarized pools into **OMP (Overlay Management Protocol)** inside the matching VPN ID—so `GUEST_VN` traffic stays isolated inside `VPN 20` all the way to the regional DMZ or cloud SSE (`Zscaler`/`Umbrella`).' },
      { term: 'End-to-End SGT Preservation Over SD-WAN', detail: 'With **Cisco Catalyst SD-WAN + TrustSec Integration** (Cisco-to-Cisco **Inline SGT in SD-WAN IPsec**), the Border sends **CMD** (or SXP) to the Catalyst 8000 Edge, which **embeds the 16-bit SGT natively inside the encrypted IPsec/SD-WAN data-plane header** across DIA/MPLS—and decodes it at the remote HQ Border! For non-Cisco SD-WAN, fall back to **SXP v4/v5** or **pxGrid** at hub firewalls.' },
      { term: 'Mutual Redistribution Loop Prevention (eBGP ↔ OMP)', detail: 'At **dual-router HQ sites** (2 Borders × 2 SD-WAN Edges), **OMP ↔ BGP mutual redistribution** creates classic routing loops unless **OMP Tagging / BGP `soO` (Site-of-Origin) / AS-Path filtering** marks prefixes originated by the local site so they never bounce right back across the WAN!' }
    ],
    architectureDetails: [
      'IPsec + VXLAN Double-Encap MTU Math: Campus endpoints inside SD-Access carry `50B` VXLAN-GPO; once decapsulated at the Border hand-off to SD-WAN, SD-WAN adds **IPsec/NAT-T/ESP overhead (`~60–90B` + extra if inline SGT/TLS!)** over `1500B` ISP DIA! Configure **TCP MSS clamping (`ip tcp adjust-mss 1360`–`1380`)** on the SD-WAN service/tunnel interface to prevent silent SaaS/TLS stalls.',
      'Direct Internet Access (DIA) Breakout Caveat: If `GUEST_VN (VPN 20)` breaks out directly to the Internet on the local SD-WAN Edge with **NAT**, ensure `CORP_VN (VPN 10)` SaaS traffic keeps expected identity/SSE headers (e.g., GRE/IPsec tunnel to Cloud SSE) rather than leaking straight out raw DIA.',
      'Precondition & Risk Warning: Changing **BGP-to-OMP redistribution** on a live dual-SD-WAN-Edge HQ site without `Site-of-Origin` / `OMP route tag` can immediately bounce campus summaries back into OMP and oscillate routes across every remote branch!',
      'Deterministic Rollback: Keep SD-WAN **centralized control policy** snapshots and Border `route-map` backups archived before onboarding a new VN/VPN mapping; detach the new `VPN` service route-map if loops or blackholes occur.'
    ],
    cliConfigs: [
      {
        title: 'SD-Access Border ↔ Catalyst 8000 SD-WAN Edge — VRF-to-VPN + Inline CMD + SoO (Simulated)',
        platform: 'Cisco Catalyst 8300 SD-WAN Edge (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0) — Service VPN 10 (maps to CORP_VN)
vrf definition 10
 description SDWAN_VPN10_CORP_VN
 rd 1:10
 address-family ipv4
 exit-address-family

interface GigabitEthernet0/0/1.3001
 encapsulation dot1Q 3001
 vrf forwarding 10
 ip address 10.255.30.2 255.255.255.252
 ip tcp adjust-mss 1360
 cts manual
  policy static sgt 2 trusted
  propagate sgt   ! Inline CMD from Border into SD-WAN IPsec!

router bgp 65300
 address-family ipv4 vrf 10
  neighbor 10.255.30.1 remote-as 65001
  neighbor 10.255.30.1 soo 65300:10   ! Loop prevention at dual-Edge HQ!
  redistribute omp
 exit-address-family`
      },
      {
        title: 'Verify OMP ↔ BGP Route Mapping & Inline SGT Counter on SD-WAN Edge (Simulated)',
        platform: 'Cisco Catalyst 8300 SD-WAN Edge (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show sdwan omp routes vpn 10 10.20.0.0/16
! Expected: status=C,I,R | originator=HQ-C8300-1 | tag=65300

show sdwan security-app-policy stats   ! Verify inline SGT/App inspection hits
show cts interface GigabitEthernet0/0/1.3001 | include CTS|propagate|rx_sgt`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `CORP_VN` maps 1:1 to SD-WAN `VPN 10`, `soo 65300:10` blocks dual-Edge HQ route reflection, `adjust-mss 1360` prevents ISP DIA fragmentation, and `show cts interface` verifies inline SGT tags entering the encrypted SD-WAN tunnel.',
    comparisonTable: {
      title: 'SD-Access + SD-WAN Integration Patterns',
      headers: ['Pattern', 'VN Preservation', 'SGT Preservation', 'Best Fit Scenario'],
      rows: [
        ['**SDA Border ↔ Cisco Catalyst SD-WAN**', '1:1 (`VN ↔ Service VPN`)', '**Native inline SGT in IPsec** (or SXP)', 'Standard all-Cisco enterprise WAN'],
        ['**SDA Border ↔ 3rd-Party SD-WAN (e.g., Fortinet/SilverPeak)**', '1:1 (`VRF-Lite ↔ VRF`)', 'No inline CMD → use **SXP/pxGrid** to hub FW', 'Multi-vendor SD-WAN estates'],
        ['**SD-Access Embedded Branch** (small site)', 'Single-box integration', 'Native local + IPsec SGT', 'Tiny 20–100 user branches (watch SKU matrix)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Remote branch users reach HQ servers over MPLS SD-WAN path, but routes oscillate every 30 seconds at a dual-Edge HQ site',
        causes: ['Missing **OMP tag / BGP `Site-of-Origin (SoO)`** during mutual redistribution between eBGP (Border) and OMP (SD-WAN Edge).'],
        resolution: ['Apply unique `soo <ASN>:<SITE_ID>` and matching OMP `route-tag` policies identically on **both** HQ SD-WAN Edges so learned site prefixes never redistribute back into the originating site.']
      },
      {
        symptom: 'Branch Office 365 / HTTPS sessions stall after moving traffic onto SD-WAN DIA while pings succeed',
        causes: ['SD-WAN IPsec/NAT-T overhead (~60–90B) exceeded `1500B` ISP MTU and Path MTU Discovery ICMP packets were dropped.'],
        resolution: ['Apply `ip tcp adjust-mss 1360` (test exact overhead if IPv6 or GRE-to-SSE is stacked!) on the SD-WAN service/tunnel interface.']
      }
    ],
    interviewQA: [
      { q: 'How are Virtual Networks preserved end-to-end when connecting SD-Access campuses across Catalyst SD-WAN?', a: 'B1-B2: Each SD-Access VN maps 1:1 via L3 VRF-Lite eBGP to a matching SD-WAN Service VPN (e.g., `CORP_VN ↔ VPN 10`). Senior Detail: SD-WAN carries VPN labels natively inside its IPsec/OMP overlay, preventing cross-VN route mixing anywhere across MPLS/DIA/5G transports while allowing separate exit policies per VPN (e.g., `GUEST` DIA breakout vs `CORP` hub/SSE).', difficulty: 'Senior' },
      { q: 'Why do dual-router HQ sites frequently suffer routing loops between SD-Access Borders and SD-WAN Edges?', a: 'B1-B2: Mutual redistribution between eBGP and OMP reflects prefixes back into the same site unless tagged with `SoO` or OMP tags. Senior Detail: Edge-1 learns HQ’s `10.20.0.0/16` via eBGP → advertises to OMP → Edge-2 learns it from OMP → redistributes back into eBGP toward the Border! Enforcing **BGP `Site-of-Origin (SoO)`** and **OMP route-tags** breaks the reflection loop deterministically.', difficulty: 'Principal' },
      { q: 'Can SGTs traverse an encrypted Cisco Catalyst SD-WAN IPsec tunnel without deploying SXP across every branch?', a: 'B1-B2: Yes—Cisco Catalyst SD-WAN supports inline SGT propagation inside IPsec headers between compatible Cisco SD-WAN Edges. Senior Detail: When integrating with third-party SD-WAN vendors that strip Cisco CMD (`0x8909`), revert to out-of-band SXP v4/v5 or pxGrid feeds at the hub firewalls/ISE.', difficulty: 'Senior' },
      { q: 'Why is `ip tcp adjust-mss 1360` often mandatory on the SD-Access-to-SD-WAN hand-off?', a: 'B1-B2: ISP Internet links cap MTU at `1500B`, and IPsec/NAT-T/inline-SGT encapsulation eats ~60–90+ bytes. Senior Detail: Without MSS clamping (and when ICMP Fragmentation Needed is dropped by firewalls), large TLS ServerHello/SMB frames silently blackhole while small ICMP pings pass cleanly.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: End-to-End SD-Access + Catalyst SD-WAN Integration Blueprint',
      objectives: ['Map 4 VNs to SD-WAN Service VPNs with loop prevention', 'Budget ISP IPsec MTU and TCP MSS clamping'],
      steps: [
        'Build a mapping table: `CORP_VN (VPN 10)`, `GUEST_VN (VPN 20)`, `OT_VN (VPN 30)`, `PCI_VN (VPN 40)` specifying DIA vs Hub vs SSE egress policy per VPN.',
        'Add `soo 65300:10` and `adjust-mss 1360` to the dual-Edge HQ BGP↔OMP hand-off and trace why HQ-Border prefixes cannot bounce back via Edge-2.',
        'Compare inline IPsec SGT vs SXP v5 when one European acquisition uses a non-Cisco SD-WAN box.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide (SD-WAN Integration)', url: REFS.sdaDesign },
      { label: 'Cisco SD-Access Segmentation Design Guide', url: REFS.sdaSeg },
      { label: 'Cisco IOS XE 17.12 TrustSec & CMD Guide', url: REFS.iosxeCts }
    ]
  });

  // 20. Border & Fusion Troubleshooting: Missing Default Route, BGP Idle, VRF Leak Loops
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'sda5c4-border-tshoot-default-bgp-leak-loops',
    title: 'Border & Fusion Troubleshooting: Missing Default Route, BGP Idle & VRF Leak Loops',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Resolve P1 SD-Access Border and Fusion outages rapidly using a layered triage playbook covering **missing `0.0.0.0/0` default/PxTR**, **eBGP stuck in `Idle`/`Active`**, **LISP-to-BGP export gaps**, and **VRF route-leak loops (`TTL expired`)**.',
    tags: ['SD-Access', 'Border Troubleshooting', 'Missing Default Route', 'BGP Idle', 'VRF Leak Loop', 'LISP', 'P1 Runbook'],
    overview: 'When an **entire SD-Access campus loses external access**, guessing wastes critical SLA minutes. Principal engineers execute a **5-layer bottom-up isolation** from **Edge → Border → Fusion → External Core**: (1) **Edge LISP Map-Cache** (does `0.0.0.0/0` point to live Border RLOCs?), (2) **L1/dot1Q L3 Hand-Off** (can Border ping Fusion inside the exact VRF?), (3) **eBGP Session State** (`Idle` vs `Active` vs `Established` — prefix count > 0!), (4) **Border Route Table & Export** (receiving `0.0.0.0/0` inbound AND advertising campus pools outbound?), and (5) **Traceroute Loop Check** (bouncing hop pair = VRF leak / self-reflection loop!).',
    keyConcepts: [
      { term: 'BGP `Idle` vs `Active` Diagnostic Meaning', detail: '**`Idle`**: BGP cannot even initiate TCP 179 (no route to neighbor, admin shutdown, `maximum-prefix` exceeded teardown, or wrong interface/VRF). **`Active`**: BGP is actively sending TCP 179 SYNs and getting NO completed session (dot1Q VLAN mismatch, wrong neighbor IP, firewall/ACL dropping `TCP 179`, wrong remote-AS, or `ebgp-multihop` missing!).' },
      { term: 'Missing Default Route (Two Separate Places!)', detail: 'Check **BOTH**: (a) **Edge side**: `show lisp instance-id X ipv4 map-cache 0.0.0.0/0` (is Border registered as PxTR?), AND (b) **Border side**: `show ip route vrf X 0.0.0.0` (did Fusion actually send `0.0.0.0/0` via BGP?). One broken link drops the whole VN even while intra-campus traffic keeps working!' },
      { term: 'VRF Leak Loop Signature (`TTL expired in transit`)', detail: 'A `traceroute vrf CORP_VN` alternating identically between Border (`10.255.10.1`) and Fusion (`10.255.10.2`) until hop 30 proves a **classic routing loop**: Border exported a summary or default back, Fusion leaked/reflected it to the wrong VRF/next-hop, and packets ping-pong until TTL hits zero!' }
    ],
    architectureDetails: [
      'Fast Intra-Campus vs External Split: Before touching the Border, run a quick ping between **two campus users on different Edge switches** inside `CORP_VN`. If **intra-campus works** and **external fails**, immediately isolate to Border/Fusion (skip ISE, LISP Edge, and access switches!).',
      'Asymmetric One-Way Blackhole Check: If the Border shows `0.0.0.0/0` inbound (`OK!`), **also** verify the Fusion Router shows the **campus IP Pool aggregate (`10.20.0.0/16`)**! Missing outbound advertisement causes outbound packets to reach Internet/DC while return packets die silently at the core.',
      'Precondition & Risk Warning: Never run `clear ip bgp *` globally on a multi-VN Border during a single-VN outage! Scope troubleshooting and soft resets strictly to the **impacted VRF and neighbor IP** (`clear ip bgp vpnv4 vrf <VN> <IP> soft`).',
      'Deterministic Rollback: Capture `show ip bgp vpnv4 vrf <VN> summary`, `show ip route vrf <VN> 0.0.0.0`, `show lisp instance-id <ID> ipv4`, and `traceroute vrf <VN>` output before making any live routing change so rollback targets the exact modified stanza.'
    ],
    cliConfigs: [
      {
        title: '5-Layer P1 Border & Fusion Triage Script (IOS XE 17.12) (Simulated)',
        platform: 'Cisco Catalyst 9500 Fabric Border (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0) — Run in strict sequence!
! Layer 1 (Edge check): Verify Edge has PxTR RLOCs for 0.0.0.0/0
show lisp instance-id 4099 ipv4 map-cache 0.0.0.0/0

! Layer 2 (L1/L2/L3 Hand-Off): Ping Fusion inside EXACT VRF
ping vrf CORP_VN 10.255.10.2 repeat 5

! Layer 3 (eBGP State & Prefix Counts)
show ip bgp vpnv4 vrf CORP_VN summary
! Inspect State/PfxRcd: Idle / Active / Established (0 prefixes = filter issue!)

! Layer 4 (Both Directions: Default In + Summary Out!)
show ip route vrf CORP_VN 0.0.0.0
show ip bgp vpnv4 vrf CORP_VN neighbors 10.255.10.2 advertised-routes

! Layer 5 (Detect Ping-Pong VRF Leak Loop)
traceroute vrf CORP_VN 10.100.40.15 source 10.20.22.1 numeric`
      },
      {
        title: 'Decode Common BGP Error Messages & Scoped Soft Recovery (Simulated)',
        platform: 'Cisco Catalyst 9500 Fabric Border (IOS XE 17.12.x) (Simulated)',
        code: `! Simulated evidence (Device tested: 0)
show ip bgp vpnv4 vrf CORP_VN neighbors 10.255.10.2 | include BGP state|Last reset|Notification
! Example 1: "Last reset 00:04:12, due to BGP Notification received, bad peer AS"
! Example 2: "Last reset 00:01:05, due to Maximum-Prefix limit reached"

show logging | include %BGP-|%BFD-|%LISP-
! Safe scoped soft reset after fixing prefix-list/route-map (zero flap!)
clear ip bgp vpnv4 vrf CORP_VN 10.255.10.2 soft`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. The 5-layer triage immediately flags the exact broken layer—e.g., `BGP Notification: bad peer AS` (`Active`), `0 prefixes` received due to inbound `prefix-list`, missing `0.0.0.0/0`, or alternating `10.255.10.1 <-> 10.255.10.2` hop pair proving a VRF leak loop.',
    comparisonTable: {
      title: 'Border & Fusion P1 Failure Signature Matrix',
      headers: ['Symptom / State', 'Root Cause', 'Fastest Proving Output', 'Immediate Fix'],
      rows: [
        ['BGP **`Idle`**', 'No L3 route, shutdown, or `maximum-prefix` teardown', '`show ip bgp ... neighbors` (`Last reset`)', 'Check `ping vrf` / reset `max-prefix` threshold'],
        ['BGP **`Active`**', 'dot1Q VLAN mismatch, wrong ASN, `TCP 179` blocked', '`ping vrf` fails or `bad peer AS` log', 'Match VLAN ID, `/30`, ASN & firewall `TCP 179`'],
        ['BGP **`Established` (0 PfxRcd)**', 'Fusion didn’t originate default / Border `prefix-list` dropped', '`default-information originate` / `RM-BORDER-IN`', 'Fix inbound `prefix-list` + `soft in`'],
        ['Edge drops external; Border has `0/0`', 'Border role is Internal (no PxTR) or Control-Plane dead', '`show lisp ... map-cache 0.0.0.0/0`', 'Configure External/Anywhere Border + check TCP/UDP 4342'],
        ['`traceroute` bounces `A ↔ B` 30 hops', 'Self-reflection / VRF leak loop', '`traceroute vrf <VN> numeric`', 'Deny local campus prefix inbound / fix VRF RT export']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Whole `CORP_VN` campus loses Internet/DC after a Fusion maintenance window, while intra-campus VoIP calls keep working',
        causes: ['Fusion eBGP stopped advertising `0.0.0.0/0` (`default-information originate` removed or conditional track failed), OR Border-to-Fusion VLAN tag drifted.'],
        resolution: ['Run Layer 2–4 checks on Border: confirm `ping vrf CORP_VN 10.255.10.2` works, verify BGP `Established`, then check `show ip route vrf CORP_VN 0.0.0.0` (add `default-information originate` back on Fusion if missing).']
      },
      {
        symptom: 'Users experience 100% packet loss to a remote DC subnet (`10.100.40.15`) and Border CPU rises steadily during `traceroute`',
        causes: ['Border and Fusion are bouncing packets back and forth in a VRF-leak / static-route loop until TTL expires.'],
        resolution: ['Run `traceroute vrf CORP_VN 10.100.40.15 numeric` to capture the bouncing pair, check `show ip route vrf CORP_VN 10.100.40.15` on **both** devices, and remove the erroneous leaked/reflected route immediately.']
      }
    ],
    interviewQA: [
      { q: 'During a P1 outage where an entire campus cannot reach the Internet, why should you test intra-campus ping first?', a: 'B1-B2: It instantly cuts the fault tree in half—if campus-to-campus works, the issue is strictly at the Border/Fusion/WAN boundary. Senior Detail: Working intra-campus traffic proves ISE, access ports, Anycast Gateways, underlay IS-IS, VXLAN-GPO, and local LISP Control-Plane are healthy—saving crucial minutes by focusing directly on Border PxTR, hand-off dot1Q, and eBGP.', difficulty: 'Senior' },
      { q: 'What is the practical troubleshooting difference between BGP stuck in `Idle` vs stuck in `Active` on an SD-Access Border?', a: 'B1-B2: `Idle` means BGP isn’t even trying to connect; `Active` means BGP is sending TCP 179 SYNs and failing to complete the session. Senior Detail: `Idle` typically signals missing route to peer, admin shutdown, or `maximum-prefix` teardown. `Active` signals Layer 2/3 mismatch (`dot1Q` VLAN typo, IP mismatch), blocked `TCP 179`, wrong remote ASN, or missing `ebgp-multihop`.', difficulty: 'Senior' },
      { q: 'Why can `show ip bgp vpnv4 vrf CORP_VN summary` show `Established` with `150` prefixes received and STILL blackhole all traffic?', a: 'B1-B2: Either `0.0.0.0/0` is missing, OR the Border failed to advertise the campus summary back out (one-way return blackhole!). Senior Detail: Always verify *both* directions: `show ip route vrf CORP_VN 0.0.0.0` (inbound) AND `advertised-routes` / Fusion routing table (outbound return route to `10.20.0.0/16`).', difficulty: 'Principal' },
      { q: 'How do you identify a VRF leak loop between a Border and a Fusion router in under 15 seconds?', a: 'B1-B2: Run `traceroute vrf <VN> <dest> numeric` and look for two IPs repeating back and forth until TTL expires. Senior Detail: Alternating hops (`10.255.10.1 → 10.255.10.2 → 10.255.10.1`) prove bidirectional route reflection or bad RT leaking between VRFs—fix immediately by comparing exact longest-match routes on both devices and blocking self-reflected prefixes inbound.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Execute the 5-Layer P1 Runbook on 3 Simulated Border Outages',
      objectives: ['Differentiate BGP `Idle`, `Active`, `Established (0 pfx)`, and VRF-leak loops', 'Scope recovery commands safely to one VRF'],
      steps: [
        'Case A: `ping vrf CORP_VN 10.255.10.2` fails, BGP `Active`. List exact L1/dot1Q/IP items to fix.',
        'Case B: BGP `Established`, `PfxRcd = 1` (`10.100.0.0/16`), DC works, Internet dead. Identify the exact missing command/config.',
        'Case C: `traceroute vrf CORP_VN 10.100.40.15` bounces `10.255.10.1 ↔ 10.255.10.2` 30 times. Write the inbound `prefix-list` fix and scoped soft refresh command.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Deployment Guide (Border Verification)', url: REFS.sdaDeploy },
      { label: 'Cisco SD-Access Design Guide (CVD)', url: REFS.sdaDesign },
      { label: 'Cisco IOS XE 17.12 LISP Troubleshooting Guide', url: REFS.iosxeLisp }
    ]
  });

})();
