// Phase 3 Deep Aruba Topics (4 Principal/Senior Engineering Modules)
// Appends into existing window.LEARNING_HUB.vendors.find(v => v.id === 'aruba').
(() => {
  const aruba = (window.LEARNING_HUB && window.LEARNING_HUB.vendors || []).find(v => v.id === 'aruba');
  if (!aruba) return;

  const ensureSub = (catId, subId, subName, subSummary) => {
    const cat = aruba.categories.find(c => c.id === catId);
    if (!cat) return null;
    let sub = cat.subcategories.find(s => s.id === subId);
    if (!sub) {
      sub = { id: subId, name: subName, summary: subSummary, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  // 1. Aruba Central Configuration Groups, Variables Templates & Firmware Compliance
  const centralSub = ensureSub(
    'aruba-monitoring',
    'central-vs-airwave',
    'Aruba Central & AirWave Operations',
    'Cloud-native Aruba Central management, configuration groups, templates, firmware compliance, and AirWave comparison.'
  );
  if (centralSub && !centralSub.topics.some(t => t.id === 'aruba-central-groups-templates')) {
    centralSub.topics.push({
      id: 'aruba-central-groups-templates',
      title: 'Aruba Central Configuration Groups, Variables Templates & Firmware Compliance',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-16',
      tags: ['Aruba Central', 'UI Groups', 'Template Groups', 'Variables JSON', 'Firmware Compliance', 'AOS-CX', 'AOS-10'],
      overview: 'Aruba Central separates fleet-wide intent from per-device parameters using UI Groups (guided workflows for APs, Gateways, and AOS-CX) and Template Groups (CLI-text Jinja-like `%variable%` templates with per-serial JSON/CSV variable files). Mastering group inheritance, device-level overrides, firmware compliance baselines, and API-driven variable validation prevents accidental mass outages during multi-site rollouts.',
      keyConcepts: [
        {
          term: 'UI Groups vs Template Groups',
          detail: 'UI Groups provide structured Central GUI/API configuration with automatic syntax validation and MultiEdit for AOS-CX. Template Groups push raw CLI text merged with per-device `%variable%` values—ideal for brownfield or complex CLI stanzas, but a single syntax error or missing variable blocks push.'
        },
        {
          term: 'Group vs Device-Level Overrides',
          detail: 'In UI Groups, per-device overrides (such as static IP, hostname, or local port access) take precedence over group defaults. Uncontrolled overrides create hidden drift; audit overrides before cloning or migrating groups.'
        },
        {
          term: 'Variables File (CSV / JSON) & Conditional Logic',
          detail: 'Template Groups support `%if% / %else% / %endif%` conditionals keyed off `_sys_serial`, `_sys_lan_mac`, or custom keys (`%uplink_vlan%`, `%site_id%`). Missing or null variables leave devices in "Configuration Error" or "Not in Sync".'
        },
        {
          term: 'Firmware Compliance & Auto-Upgrade Windows',
          detail: 'Firmware compliance policies pin exact target versions per device type (AP, CX Switch, Gateway) and maintenance window. Devices added to a compliant group outside the window hold until the next scheduled window unless manually overridden.'
        }
      ],
      architectureDetails: [
        'Group architecture best practice: separate AP/Gateway UI Groups by RF/forwarding persona (e.g., `CAMPUS-AOS10-TUNNELED`, `BRANCH-BRIDGE`) and AOS-CX switches by role (`CX-ACCESS-TEMPLATE`, `CX-CORE-UI`) rather than creating one group per building.',
        'Configuration push pipeline: Central renders the group intent + device variables -> sends delta over HTTPS/WebSocket (gRPC/REST) to the device -> AOS-CX validates against OVSDB schema. If OVSDB rejects one line in a Template Group, the entire template commit fails and rolls back to the last known good checkpoint.',
        'Before moving a live switch into a Template Group, always export its running config, parameterize site-specific values (`%mgmt_ip%`, `%ntp_server%`, `%snmp_loc%`), upload the variables CSV/JSON first, and test on a single canary serial in a staging group.'
      ],
      cliConfigs: [
        {
          title: 'AOS-CX Template Group Snippet with Conditional Variables',
          platform: 'Aruba Central Template Group (AOS-CX 10.13+)',
          code: `! Aruba Central Template for AOS-CX Access Switch
hostname %_sys_hostname%
ntp server %ntp_primary% minpoll 4 maxpoll 4 iburst
ntp server %ntp_secondary% minpoll 4 maxpoll 4 iburst
ntp enable

%if is_vsf_stack=true%
vsf member 1
    type %vsf_m1_part%
    link 1 1/1/49
    link 2 1/1/50
%endif%

vlan %mgmt_vlan%
    name MGMT
vlan %user_vlan%
    name CORP_USERS

interface vlan %mgmt_vlan%
    ip address %mgmt_ip%/%mgmt_mask%
ip route 0.0.0.0/0 %default_gw%`
        },
        {
          title: 'Verify Central Sync, Template Status & Device Variables via API/CLI',
          platform: 'AOS-CX CLI & Central REST API',
          code: `# On AOS-CX switch: verify Aruba Central cloud connection & config sync state
show aruba-central
show system resource-utilization
show checkpoint diff running-config startup-config

# Aruba Central REST API: fetch template variables for a specific switch serial
curl -s -X GET "https://apigw-prod2.central.arubanetworks.com/configuration/v1/devices/CN12345678/template_variables" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"

# Aruba Central REST API: check firmware compliance status for group
curl -s -X GET "https://apigw-prod2.central.arubanetworks.com/firmware/v2/upgrade/compliance_version?device_type=HP&group=CX-ACCESS-TEMPLATE" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"`
        }
      ],
      expected: 'Simulated verification: `show aruba-central` reports `Central admin state: Enabled`, `Connection status: Connected`, and `Configuration status: In Sync`. Central API returns HTTP 200 with all required `%variable%` keys populated and zero syntax errors.',
      troubleshooting: [
        {
          symptom: 'AOS-CX switch shows "Configuration Error" in Aruba Central after a Template Group edit and stops receiving new pushes.',
          causes: [
            'A newly added CLI command is unsupported on the switch hardware model or firmware version (e.g., VSX command pushed to a 6200F VSF switch).',
            'A `%variable%` referenced in the template is missing or empty in the device variables JSON/CSV.',
            'OVSDB rejected an interface/VLAN dependency because the parent VLAN was not declared before the SVI.'
          ],
          resolution: [
            'Inspect the exact failed line in Aruba Central -> Devices -> Config Status -> Audit Logs / Error Details.',
            'Check `show aruba-central` on the switch console and compare against `show running-config`.',
            'Fix the missing variable or wrap model-specific stanzas in `%if%` conditionals, then re-push to a single canary switch before applying to the group.'
          ]
        },
        {
          symptom: 'Newly onboarded APs upgrade firmware unexpectedly during business hours.',
          causes: [
            'The target group has an active Firmware Compliance policy without a restricted maintenance window, or the AP was placed in a default group with auto-upgrade enabled.'
          ],
          resolution: [
            'Configure explicit maintenance windows on the Firmware Compliance policy and pre-stage new devices in a staging group before moving them to production groups.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'When should you choose an Aruba Central Template Group over a UI Group for AOS-CX switches?',
          a: 'Use UI Groups (with MultiEdit) when you want guided validation, per-switch visual port/VLAN management, and lower risk of syntax errors. Choose Template Groups when migrating brownfield CLI standards, enforcing strict Jinja-style conditional blocks (`%if%`), or managing uniform large-scale branch deployments via automated CSV/JSON variable pipelines.',
          difficulty: 'Principal'
        },
        {
          q: 'What happens if an Aruba Central Template push contains one invalid CLI line for a specific AOS-CX model?',
          a: 'AOS-CX validates the rendered template transactionally against OVSDB. If any line fails validation, the switch rejects the entire commit, preserves its last valid running configuration, and reports "Configuration Error" back to Central.',
          difficulty: 'Senior'
        },
        {
          q: 'How do you prevent a device move between Central groups from causing a production outage?',
          a: 'Verify firmware compliance alignment between source and target groups first, audit any device-level overrides, pre-populate all `%variable%` keys in the target group, and test the move on a single canary device with an out-of-band console or rollback checkpoint.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Parameterize an AOS-CX Template & Validate Variable Completeness',
        objectives: [
          'Convert a static AOS-CX access switch config into an Aruba Central Template with `%variable%` placeholders and conditional VSF logic.',
          'Verify sync status and rollback behavior using `show aruba-central` and OVSDB checkpoints.'
        ],
        steps: [
          'Export a baseline AOS-CX 6200/6300 running configuration and identify site-unique parameters (hostname, management IP/mask, gateway, NTP, VSF member count).',
          'Create a staging Template Group in Central (or dry-run validator script), upload a JSON/CSV variable file for one test serial, and verify zero missing keys.',
          'Intentionally omit one variable on a test serial to observe the transactional OVSDB rejection and confirm the switch retains its prior working config.'
        ]
      },
      references: [
        { label: 'Aruba Central Managing Configuration Groups', url: 'https://arubanetworking.hpe.com/techdocs/central/latest/content/nms/groups/managing-groups.htm' },
        { label: 'Aruba Central Template Groups for AOS-CX', url: 'https://arubanetworking.hpe.com/techdocs/central/latest/content/switches/aos-cx/cfg-template/cfg-switches-template.htm' }
      ]
    });
  }

  // 2. ClearPass Publisher/Subscriber HA Replication & OnGuard Posture Assessment
  const cppSub = ensureSub(
    'aruba-clearpass',
    'clearpass-policy-engine',
    'ClearPass Policy Manager Architecture',
    'Role mapping, enforcement policies, Insight analytics, Publisher/Subscriber HA replication, and OnGuard posture.'
  );
  if (cppSub && !cppSub.topics.some(t => t.id === 'aruba-clearpass-ha-onguard')) {
    cppSub.topics.push({
      id: 'aruba-clearpass-ha-onguard',
      title: 'ClearPass Publisher/Subscriber HA Replication & OnGuard Posture Assessment',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-16',
      tags: ['ClearPass', 'CPPM', 'Publisher', 'Subscriber', 'OnGuard', 'Posture', 'CoA', 'HA'],
      overview: 'ClearPass Policy Manager (CPPM) uses a single-Publisher, multi-Subscriber cluster architecture where configuration and Endpoint Repository writes flow from Publisher to Subscribers, while RADIUS/TACACS+ authentication scales horizontally across Subscribers. Pairing HA clusters with ClearPass OnGuard adds continuous endpoint posture assessment (AV, disk encryption, OS patch, firewall state) enforced via RADIUS CoA and dynamic role quarantine.',
      keyConcepts: [
        {
          term: 'Publisher vs Subscriber Replication',
          detail: 'The Publisher is the single read-write authority for policy, services, and cluster-wide configuration. Subscribers pull DB replication over HTTPS/PostgreSQL (TCP 443/5432/etc.) and handle live RADIUS/TACACS+ AAA.'
        },
        {
          term: 'Subscriber Promotion & Split-Brain Risk',
          detail: 'If the Publisher fails, Subscribers continue authenticating against their local read-only DB replica, but policy edits and new OnGuard/Guest writes pause unless a Standby Publisher is promoted (manually or via automated failover with strict quorum/VIP rules).'
        },
        {
          term: 'OnGuard Persistent vs Dissolvable Agent',
          detail: 'The Persistent Agent runs as a background service performing periodic health checks over HTTPS/WebSocket (TCP 443/6658) and triggers RADIUS CoA when posture degrades. The Dissolvable Agent runs once at captive-portal/onboarding without permanent installation.'
        },
        {
          term: 'Posture Token & CoA Bounce',
          detail: 'OnGuard reports client health to CPPM, updating the endpoint attribute (`System Posture Token`: HEALTHY, QUARANTINE, UNKNOWN). When posture changes from HEALTHY to QUARANTINE, CPPM sends a RADIUS CoA (UDP 3799) to the NAD/Gateway to re-evaluate the session.'
        }
      ],
      architectureDetails: [
        'Cluster sizing & VIP design: Dedicated Policy Manager VIP (L2-adjacent or routed Anycast/DNS-weighted) fronts Subscribers for RADIUS/TACACS+, while NADs list Primary and Secondary Subscribers explicitly for deterministic failover without relying solely on VIP convergence.',
        'Replication health depends on low-latency, lossless reachability and strict NTP synchronization across Publisher and all Subscribers. Clock skew >5 seconds breaks DB replication tokens, Kerberos AD binds, and SAML/OnGuard session timestamps.',
        'OnGuard Agent-to-CPPM flow: Endpoint authenticates via 802.1X -> NAD places client in initial `Posture-Check` or `Healthy` cached role -> OnGuard agent contacts CPPM VIP on TCP 443/6658 -> CPPM WebAuth service evaluates Posture Policies -> if non-compliant, CPPM writes `QUARANTINE` posture token and fires RADIUS CoA (`Bounce-Host-Port` or `Apply-Quarantine-Role`) to the switch/gateway.'
      ],
      cliConfigs: [
        {
          title: 'ClearPass CLI: Verify Cluster Replication, NTP & Services',
          platform: 'ClearPass Policy Manager CLI (6.11 / 6.12)',
          code: `# Check cluster node status, Publisher/Subscriber roles & replication lag
cluster status
show version
show ntp

# Verify ClearPass services (RADIUS, Policy Server, Async Netd, DB)
service status all

# Test AD domain join & DNS resolution from Subscriber
ad netjoin-check
network dns lookup -h dc01.corp.example

# Verify RADIUS CoA & NAD reachability from CPPM CLI
network ping 10.10.20.5`
        },
        {
          title: 'AOS-CX Switch: CoA & Posture Quarantine Role Enforcement',
          platform: 'AOS-CX 10.13+ (NAD facing ClearPass)',
          code: `! Enable RADIUS Dynamic Authorization (CoA) from both ClearPass Subscribers
radius-server host 10.10.100.11 key ciphertext <SECRET>
radius-server host 10.10.100.12 key ciphertext <SECRET>
radius-server host 10.10.100.11 dyn-authorization
radius-server host 10.10.100.12 dyn-authorization

! Quarantine role permitting only Remediation & ClearPass OnGuard servers
port-access role QUARANTINE_POSTURE
    vlan access name REMEDIATION_VLAN
    associate policy QUARANTINE_ACL

! Verify live CoA counters and active posture role on port
show port-access clients interface 1/1/12 detail
show radius dyn-authorization`
        }
      ],
      expected: 'Simulated verification: `cluster status` shows Publisher and all Subscribers `Synced` with NTP offset <10 ms. `show port-access clients` displays `QUARANTINE_POSTURE` immediately after OnGuard reports a disabled host firewall and CPPM transmits a RADIUS CoA ACK.',
      troubleshooting: [
        {
          symptom: 'ClearPass Subscriber shows "Out of Sync" or replication lag after a WAN blip or certificate renewal.',
          causes: [
            'NTP drift exceeded tolerance between Publisher and Subscriber.',
            'HTTPS/Database replication certificate expired or mismatched after replacing the Publisher HTTPS certificate without re-establishing cluster trust.',
            'Firewall between Publisher and Subscriber blocked PostgreSQL/replication ports.'
          ],
          resolution: [
            'Run `show ntp` and `cluster status` on both Publisher and Subscriber.',
            'Verify bidirectional reachability on required cluster ports (HTTPS 443, DB 5432, cluster sync ports).',
            'If trust broke after cert renewal, re-synchronize or drop and re-add the Subscriber from the Publisher CLI/UI.'
          ]
        },
        {
          symptom: 'OnGuard marks a laptop as UNHEALTHY in Access Tracker, but the user keeps full corporate network access.',
          causes: [
            'RADIUS CoA (UDP 3799) is blocked by a firewall between ClearPass and the switch/gateway, or `dyn-authorization` is missing on the NAD.',
            'The NAD only trusts the Publisher IP for CoA instead of the Subscriber IP that actually sends the CoA.',
            'Enforcement profile sends a generic `Accept` instead of a specific `QUARANTINE` role/dACL.'
          ],
          resolution: [
            'Check `show radius dyn-authorization` on the NAD and Access Tracker -> Output -> CoA status on CPPM.',
            'Ensure every Subscriber IP is configured with `dyn-authorization` and identical shared secret on every NAD.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What happens to live 802.1X authentications if the ClearPass Publisher goes offline?',
          a: 'Existing Subscribers continue processing RADIUS/TACACS+ authentications and enforcing cached policies from their local read-only database replica. However, administrative configuration changes, new Guest/Onboard DB writes, and Endpoint Repository updates are paused until the Publisher returns or a Standby Publisher is promoted.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is Standby Publisher automatic failover dangerous without strict quorum/fencing?',
          a: 'If a WAN partition isolates the Publisher rather than killing it, automatic promotion creates a split-brain scenario with two active Publishers accepting conflicting writes. Always require verified out-of-band confirmation or quorum before promoting a Standby Publisher.',
          difficulty: 'Principal'
        },
        {
          q: 'How does ClearPass OnGuard transition an already-authenticated endpoint into quarantine when its antivirus stops?',
          a: 'The OnGuard Persistent Agent detects the AV state change and sends a posture update to ClearPass over HTTPS/WebSocket. ClearPass updates the endpoint posture token to QUARANTINE and triggers a RADIUS CoA (`Change of Authorization`) to the NAD, forcing a role change or port bounce into the quarantine role.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Simulate ClearPass CoA Posture Quarantine & Cluster Sync Check',
        objectives: [
          'Verify Publisher/Subscriber replication health and NTP alignment.',
          'Observe RADIUS CoA transition from HEALTHY to QUARANTINE role on an AOS-CX access port.'
        ],
        steps: [
          'Run `cluster status` and `show ntp` on a lab Publisher/Subscriber pair to confirm baseline sync.',
          'Authenticate a test workstation with OnGuard Persistent Agent into `CORP_ROLE`.',
          'Disable the test host firewall or trigger a posture failure policy, then inspect CPPM Access Tracker CoA logs and `show port-access clients` on the switch.'
        ]
      },
      references: [
        { label: 'ClearPass Policy Manager High Availability & Clustering', url: 'https://arubanetworking.hpe.com/techdocs/ClearPass/6.12/PolicyManager/Content/CPPM_UserGuide/Admin/Cluster_HighAvailability.htm' },
        { label: 'ClearPass OnGuard Posture & Agent Deployment', url: 'https://arubanetworking.hpe.com/techdocs/ClearPass/6.12/PolicyManager/Content/CPPM_UserGuide/OnGuard/OnGuard_Overview.htm' }
      ]
    });
  }

  // 3. Cisco Catalyst + ISE to HPE Aruba AOS-CX + ClearPass Migration Playbook
  const migSub = ensureSub(
    'aruba-clearpass',
    'clearpass-vs-ise',
    'ClearPass vs Cisco ISE & Migration',
    'Architectural mapping, coexistence, and cutover playbooks from Cisco Catalyst + ISE to HPE Aruba AOS-CX + ClearPass.'
  );
  if (migSub && !migSub.topics.some(t => t.id === 'aruba-cisco-migration-playbook')) {
    migSub.topics.push({
      id: 'aruba-cisco-migration-playbook',
      title: 'Cisco Catalyst + ISE to HPE Aruba AOS-CX + ClearPass Migration Playbook',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-16',
      tags: ['Migration', 'Catalyst', 'ISE', 'AOS-CX', 'ClearPass', 'Downloadable User Roles', 'dACL', 'Coexistence'],
      overview: 'Migrating an enterprise campus from Cisco Catalyst + ISE to HPE Aruba AOS-CX + ClearPass requires translating identity constructs (ISE dACLs/SGTs -> ClearPass Downloadable User Roles / Local User Roles), switching fabric (StackWise/VSS -> VSF/VSX), and phased RADIUS coexistence so access closets can migrate floor-by-floor without breaking 802.1X or MAB.',
      keyConcepts: [
        {
          term: 'Cisco ISE dACL/SGT vs ClearPass Downloadable User Role (DUR)',
          detail: 'ISE pushes downloadable ACLs (`cisco-av-pair=ip:inacl#...`) or TrustSec SGTs. AOS-CX consumes ClearPass Downloadable User Roles (DUR) over HTTPS/RADIUS, bundling VLAN, ACL/policy, QoS, and captive portal into one atomic role.'
        },
        {
          term: 'Coexistence Phase: Dual-RADIUS & NAD Grouping',
          detail: 'During migration, ClearPass can act as the unified NAC for both remaining Catalyst switches (returning Cisco dACLs/VLANs via Cisco Enforcement Profiles) and newly cutover AOS-CX switches (returning Aruba DURs), or ISE and ClearPass can run in parallel per closet.'
        },
        {
          term: 'IBNS 2.0 Policy Maps vs AOS-CX Port-Access',
          detail: 'Cisco IBNS 2.0 (`policy-map type control subscriber`) maps to AOS-CX `port-access` (`auth-mode`, `auth-precedence dot1x mac-auth`, `client-limit`, `critical-role`). Critical Auth / Fail-Open behavior must be explicitly matched before cutover.'
        },
        {
          term: 'Certificate & PKI Continuity',
          detail: 'Re-issuing 10,000+ endpoint certificates is rarely needed: import the existing Enterprise Root/SubCA into ClearPass Trust List and deploy the ClearPass RADIUS server certificate signed by the same trusted Enterprise CA so supplicants validate seamlessly.'
        }
      ],
      architectureDetails: [
        'Recommended 4-phase cutover sequence: Phase 1 — Deploy ClearPass cluster and import AD/PKI trust + NAD inventory; Phase 2 — Cutover Catalyst switches to point RADIUS to ClearPass (using Cisco-compatible Enforcement Profiles) to decouple NAC migration from hardware swap; Phase 3 — Swap Catalyst access closets to AOS-CX (VSF) using ClearPass Aruba DUR Enforcement Profiles; Phase 4 — Decommission ISE.',
        'Watch out for **RADIUS Accounting & Profiler parity**: Cisco ISE relies on `ip dhcp snooping` / IPDT / RADIUS Accounting for profiling. On AOS-CX, enable `port-access accounting`, `ip dhcp snooping`, and ClearPass OnConnect/SNMP/DHCP helper feeds so device profiling remains accurate.',
        'Always validate **MAB (MAC Authentication Bypass) & Critical VLAN** parity: Cisco `authentication event server dead action authorize vlan X` translates to AOS-CX `aaa authentication port-access critical-role <ROLE>`. Test an isolated RADIUS-unreachable scenario before moving production closets.'
      ],
      cliConfigs: [
        {
          title: 'AOS-CX Port-Access Equivalent of Cisco IBNS 2.0 (802.1X + MAB + Critical Role)',
          platform: 'AOS-CX 10.13+ (Migrated Access Port)',
          code: `! Define Critical Fallback Role when ClearPass is unreachable
port-access role CRITICAL_DATA
    vlan access name CORP_DATA

! Global ClearPass DUR & RADIUS configuration
aaa authentication port-access dot1x authenticator
    enable
aaa authentication port-access mac-auth
    enable
radius-server host 10.10.100.11 key ciphertext <SECRET> clearpass
radius-server host 10.10.100.12 key ciphertext <SECRET> clearpass
aaa group server radius CPPM_GROUP
    server 10.10.100.11
    server 10.10.100.12

! Interface template matching Catalyst IBNS 2.0 multi-auth + dot1x->mab precedence
interface 1/1/1-1/1/48
    aaa authentication port-access auth-mode multi-domain
    aaa authentication port-access auth-precedence dot1x mac-auth
    aaa authentication port-access critical-role CRITICAL_DATA
    aaa authentication port-access dot1x authenticator
        enable
    aaa authentication port-access mac-auth
        enable`
        },
        {
          title: 'Verify ClearPass DUR Download & Fallback State on AOS-CX',
          platform: 'AOS-CX CLI Verification',
          code: `# Check downloaded User Roles from ClearPass (DUR)
show port-access role clearpass
show port-access clients
show port-access clients interface 1/1/5 detail

# Check RADIUS server reachability & dead-time state
show radius-server
show aaa server-group CPPM_GROUP`
        }
      ],
      expected: 'Simulated verification: `show port-access role clearpass` lists downloaded DURs with `Status: Ready`, and `show port-access clients` shows 802.1X laptops and MAB printers authenticated in their respective roles with zero critical-role fallback under normal operation.',
      troubleshooting: [
        {
          symptom: 'AOS-CX switch authenticates the user in ClearPass Access Tracker, but the port drops traffic with "DUR download failed".',
          causes: [
            'AOS-CX cannot reach ClearPass on HTTPS (TCP 443) to fetch the Downloadable User Role body after receiving the role name in RADIUS Access-Accept.',
            'The ClearPass HTTPS server certificate is untrusted by AOS-CX or `clearpass` keyword/credentials are missing on the `radius-server` or `aaa authentication port-access` config.',
            'The DUR references a VLAN name or policy syntax unsupported on the AOS-CX switch software version.'
          ],
          resolution: [
            'Run `show port-access role clearpass` on AOS-CX to see the exact download error.',
            'Verify TCP 443 reachability from the switch management/source IP to ClearPass VIP and confirm the ClearPass HTTPS CA certificate is installed in the AOS-CX trust anchor (`crypto pki ta-profile`).'
          ]
        },
        {
          symptom: 'IP phones fail voice VLAN assignment after swapping a Catalyst switch to AOS-CX.',
          causes: [
            'Cisco switches use CDP/LLDP-MED + `switchport voice vlan`, whereas AOS-CX requires `lldp` + `auth-mode multi-domain` and a ClearPass role with `vlan trunk` / `voice` attribute or LLDP-MED profile.'
          ],
          resolution: [
            'Verify `show lldp neighbor-info` on the AOS-CX port and confirm the ClearPass Enforcement Profile returns the `Aruba-Port-Bounce` or `device-traffic-class voice` / `vlan access` / `vlan trunk` attributes.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why is it safer to migrate NAC (ISE -> ClearPass) before swapping switching hardware (Catalyst -> AOS-CX), or vice versa, rather than both in one night?',
          a: 'Decoupling NAC migration from hardware replacement isolates variables. If ClearPass is brought online first to serve existing Catalyst switches (or AOS-CX switches are introduced against existing ISE), any 802.1X/MAB failure can be attributed immediately to either switch port-access syntax or NAC policy without guessing.',
          difficulty: 'Principal'
        },
        {
          q: 'What extra network requirement does ClearPass Downloadable User Role (DUR) have compared to standard Cisco dACL?',
          a: 'Cisco dACLs are delivered inline inside RADIUS Access-Accept attributes, whereas AOS-CX fetches ClearPass DUR definitions over HTTPS (TCP 443) using the role name returned in RADIUS. Therefore, AOS-CX switches must have HTTPS reachability and PKI trust to ClearPass, not just UDP 1812/1813.',
          difficulty: 'Senior'
        },
        {
          q: 'How do you preserve existing endpoint 802.1X certificates when migrating from ISE to ClearPass?',
          a: 'Do not replace client certificates. Import the existing Enterprise Root/SubCA into ClearPass Trust List, issue ClearPass a RADIUS server certificate from that same trusted Enterprise CA, and match the SAN/CN validation rules in the ClearPass EAP-TLS method.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Translate an ISE IBNS 2.0 Port Template to AOS-CX + ClearPass DUR',
        objectives: [
          'Map Cisco `multi-domain`, `dot1x -> mab` precedence, and `critical vlan` to AOS-CX `port-access`.',
          'Validate ClearPass DUR download and RADIUS unreachable fallback.'
        ],
        steps: [
          'Configure an AOS-CX lab port with `auth-mode multi-domain`, `auth-precedence dot1x mac-auth`, and `critical-role CRITICAL_DATA`.',
          'Authenticate a test client via ClearPass and verify `show port-access role clearpass` shows the downloaded role.',
          'Block UDP 1812/1813 to ClearPass in the lab and confirm a new client falls back cleanly to `CRITICAL_DATA`.'
        ]
      },
      references: [
        { label: 'AOS-CX Security Guide: ClearPass Downloadable User Roles', url: 'https://arubanetworking.hpe.com/techdocs/AOS-CX/10.13/HTML/security/Content/Chp_Port_Acc/dur.htm' },
        { label: 'ClearPass Policy Manager Enforcement Profiles & DUR', url: 'https://arubanetworking.hpe.com/techdocs/ClearPass/6.12/PolicyManager/Content/CPPM_UserGuide/Enforce/Enf_Dur.htm' }
      ]
    });
  }

  // 4. AOS-10 Gateway Cluster Failover, Tunneled vs Bridge SSID & Mixed Campus
  const aos10Sub = ensureSub(
    'aruba-wireless',
    'aos8-vs-aos10-central',
    'AOS-8 vs AOS-10 & Gateway Clusters',
    'AOS-10 cloud-native architecture, Gateway cluster failover, Tunneled vs Bridge SSIDs, and mixed campus migrations.'
  );
  if (aos10Sub && !aos10Sub.topics.some(t => t.id === 'aruba-aos10-gw-cluster')) {
    aos10Sub.topics.push({
      id: 'aruba-aos10-gw-cluster',
      title: 'AOS-10 Gateway Cluster Failover, Tunneled vs Bridge SSID & Mixed Campus',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-16',
      tags: ['AOS-10', 'Gateway Cluster', 'Tunneled SSID', 'Bridge SSID', 'Mixed Mode', 'Aruba Central', 'VXLAN'],
      overview: 'In AOS-10, Aruba Central replaces the AOS-8 Mobility Conductor as the control plane, while Gateways become optional data-plane anchors for Tunneled/Mixed SSIDs and SD-Branch. Understanding Gateway Cluster load balancing (user-based vs AP-based buckets), active/standby tunnel failover, and L2/L3 roaming boundaries between Tunneled and Bridge SSIDs is critical for zero-drop campus wireless.',
      keyConcepts: [
        {
          term: 'AOS-10 Control Plane vs Data Plane',
          detail: 'Aruba Central manages AP/Gateway configuration, AirMatch, and ClientMatch. Gateways are NOT required for Bridge-mode SSIDs (APs terminate traffic locally on the switch VLAN), but ARE required for Tunneled/Mixed SSIDs.'
        },
        {
          term: 'Gateway Cluster & Bucketmap Failover',
          detail: 'An AOS-10 Gateway Cluster (up to 12 nodes, typically 2–4 in campus) forms an active-active cluster. Each AP builds a primary and standby GRE/IPsec tunnel to different cluster members; user-VLANs and client sessions are distributed via a deterministic bucketmap.'
        },
        {
          term: 'Tunneled vs Bridge vs Mixed Mode SSID',
          detail: 'Bridge mode drops client traffic onto the AP switch port VLAN. Tunneled mode encapsulates all client traffic to the Gateway cluster (preserving one L2 domain across routed buildings). Mixed mode bridges corporate VLANs locally while tunneling Guest/IoT.'
        },
        {
          term: 'Heartbeat & Failover Convergence',
          detail: 'APs monitor Gateway cluster peers via keepalives. If the Active Gateway for an AP/client fails, the AP promotes its pre-established Standby Gateway tunnel and replays/re-anchors sessions within sub-second to ~1–2s depending on heartbeat timers.'
        }
      ],
      architectureDetails: [
        'In a Tunneled AOS-10 campus, the AP management VLAN only needs L3 IP reachability to the Gateway cluster (and Central). User VLANs (`VLAN 120-129`) exist ONLY on the Gateway uplinks, eliminating campus-wide VLAN sprawl on access switches.',
        'Cluster L2 adjacency requirement: All Gateways in an AOS-10 Gateway Cluster must share L2 adjacency for cluster heartbeat/VRRP/state sync and have identical user VLAN trunks to the campus core.',
        'Mixed campus migration pitfall: Running AOS-8 and AOS-10 APs simultaneously on the same SSID across adjacent floors breaks seamless L2/L3 roaming (no shared Mobility Controller PMK cache between AOS-8 MC and AOS-10 Central). Migrate building-by-building or floor-by-floor with clean RF separation.'
      ],
      cliConfigs: [
        {
          title: 'Inspect AOS-10 Gateway Cluster State, Buckets & AP Tunnels',
          platform: 'ArubaOS 10.x Gateway CLI (via Central Remote Console / SSH)',
          code: `# Verify Gateway Cluster membership, leader & node health
show lc-cluster group-membership
show lc-cluster load-distribution ap
show lc-cluster load-distribution user

# Verify active/standby AP tunnels terminated on this Gateway
show datapath tunnel-table
show ap database

# Check client session anchor & Standby Gateway assignment
show user-table verbose`
        },
        {
          title: 'Verify AOS-10 AP Tunnel Failover & Uplink Forwarding Mode',
          platform: 'ArubaOS 10.x AP CLI',
          code: `# On AOS-10 AP: verify Central connection & Gateway tunnel endpoints
show aruba-central
show ap tunnel-status
show datapath bridge-table

# Verify SSID forwarding mode (Bridge vs Tunneled) on AP
show wlan ssid-profile`
        }
      ],
      expected: 'Simulated verification: `show lc-cluster group-membership` reports all cluster Gateways `CONNECTED` with balanced AP/user buckets, and `show ap tunnel-status` on each AP displays both an `Active` and `Standby` Gateway tunnel.',
      troubleshooting: [
        {
          symptom: 'Tunneled SSID clients lose connectivity for 30+ seconds during a single Gateway reboot in an AOS-10 cluster.',
          causes: [
            'Standby Gateway tunnels were not pre-established because the cluster peer IP was unreachable from the AP subnet.',
            'Upstream core switch failed to update MAC/ARP tables for client VLANs on the new Active Gateway port-channel.',
            'Asymmetric L2 VLAN trunking: the Standby Gateway lacked one of the user VLANs on its uplink.'
          ],
          resolution: [
            'Verify `show ap tunnel-status` on sample APs shows both Active and Standby tunnels UP before maintenance.',
            'Compare allowed VLAN lists on all Gateway uplinks to the core switch.',
            'Verify GARP/gratuitous ARP handling and cluster heartbeat health via `show lc-cluster group-membership`.'
          ]
        },
        {
          symptom: 'Clients on a Bridge-mode SSID fail to roam seamlessly between two buildings while Tunneled SSID clients roam fine.',
          causes: [
            'Bridge-mode SSIDs drop frames onto each building’s local access switch VLAN; if Building A and Building B have separate L3 subnets for the same VLAN ID, roaming forces a DHCP renewal and breaks active TCP sessions.'
          ],
          resolution: [
            'Switch that SSID to Tunneled mode anchored on the campus Gateway cluster so the client subnet remains uniform across buildings, or document L3 reacquisition as expected.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does AOS-10 Gateway Cluster failover differ from legacy AOS-8 active/standby controller failover?',
          a: 'In AOS-10, Gateways operate in an active-active cluster coordinated by Aruba Central. Each AP pre-builds both an Active and a Standby tunnel to different cluster members, and clients are balanced via a cluster bucketmap. On single-node failure, only the affected APs/users promote their pre-built Standby tunnel rather than failing over an entire monolithic controller pair.',
          difficulty: 'Principal'
        },
        {
          q: 'When should you use Mixed Mode (Bridge + Tunnel) on an AOS-10 campus?',
          a: 'Use Mixed Mode when you want high-bandwidth corporate employee traffic bridged locally at the access switch to avoid hairpining through Gateways, while simultaneously tunneling Guest, IoT, or contractor traffic to a central Gateway cluster in a DMZ.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can’t an AOS-8 AP and an AOS-10 AP share seamless 802.11r/OKC roaming during a phased campus migration?',
          a: 'AOS-8 Mobility Controllers and AOS-10 Gateways/Central maintain separate PMK key caches and tunneling domains. Roaming between an AOS-8 AP and an AOS-10 AP triggers a full re-authentication (and potentially an IP change if bridging differs), so migrations should be bounded by building or RF isolation.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate AOS-10 Gateway Cluster Tunnel Redundancy & Bucket Rebalance',
        objectives: [
          'Verify Active/Standby AP tunnel pairs on an AOS-10 Gateway cluster.',
          'Observe user session promotion during a controlled Gateway node shutdown.'
        ],
        steps: [
          'Run `show lc-cluster group-membership` and `show ap tunnel-status` to confirm every test AP has an Active and Standby Gateway.',
          'Connect a test client to a Tunneled SSID and record its Active Gateway (`show user-table verbose`).',
          'Gracefully shut down the Active Gateway uplink in the lab and measure ping loss while the Standby Gateway promotes the tunnel.'
        ]
      },
      references: [
        { label: 'AOS-10 Architecture & Gateway Cluster Overview', url: 'https://arubanetworking.hpe.com/techdocs/central/latest/content/aos10x/aos10x-overview/aos10-arch.htm' },
        { label: 'AOS-10 Tunneled vs Bridge Forwarding Modes', url: 'https://arubanetworking.hpe.com/techdocs/central/latest/content/aos10x/aos10x-overview/aos10-bridgemode.htm' }
      ]
    });
  }
})();
