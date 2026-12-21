// Phase 3 Deep Cisco Systems Topics (IOS-XE 17.15+, Catalyst Center 2.3.7+, C9800, ACI 6.x, Catalyst SD-WAN 20.15+)
(() => {
  const cisco = window.LEARNING_HUB?.vendors?.find(v => v.id === 'cisco');
  if (!cisco) return;

  const ensureSubcategory = (catId, subDef) => {
    const cat = cisco.categories.find(c => c.id === catId);
    if (!cat) return null;
    let sub = cat.subcategories.find(s => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (catId, subDef, topic) => {
    const sub = ensureSubcategory(catId, subDef);
    if (!sub) return;
    if (!sub.topics.some(t => t.id === topic.id)) {
      sub.topics.push(topic);
    }
  };

  // ---------------------------------------------------------------------------
  // 1. Cisco TrustSec SGT, Inline Tagging vs SXP, SGACL Matrix & C9K Limits
  // ---------------------------------------------------------------------------
  addTopic(
    'identity-ise',
    {
      id: 'trustsec-sgt-segmentation',
      name: 'Cisco TrustSec, SGT Propagation & SGACL Enforcement',
      summary: 'Scalable Group Tag (SGT) classification, inline CMD tagging vs SXP transport, SGACL policy matrices, and Catalyst 9000 TCAM limits.'
    },
    {
      id: 'cisco-trustsec-sxp-sgacl',
      title: 'Cisco TrustSec SGT, Inline Tagging vs SXP, SGACL Matrix & C9K Limits',
      level: 'Principal',
      studyTime: '3 hrs',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect 16-bit TrustSec SGT segmentation (0-65535) combining hardware Inline CMD headers, SXPv4/v5 TCP/64999 propagation, egress SGACL matrix compilation, PAC caching survivability, and Catalyst 9200/9300/9500 TCAM limits.',
      tags: ['TrustSec', 'SGT', 'SXP', 'SGACL', 'CMD', 'Catalyst 9000', 'ISE 3.4'],
      overview: 'Cisco TrustSec decouples access control from IP addressing by assigning a 16-bit Scalable Group Tag (SGT) at ingress and enforcing Role-Based Access Control Lists (SGACLs) at egress. Senior architects must understand when to carry SGTs inline via Cisco MetaData (CMD) vs out-of-band via SXP, how Catalyst 9000 UADP ASICs enforce SGACLs, and how PAC/environment-data lifetimes behave during ISE outages.',
      keyConcepts: [
        {
          term: 'Scalable Group Tag (SGT) & CMD Inline Tagging',
          detail: 'A 16-bit security group identifier (0–65535) carried inside an Ethernet L2 Cisco MetaData (CMD, EtherType 0x8909) header between TrustSec-capable switches or inside VXLAN-GPO headers across SD-Access fabrics.'
        },
        {
          term: 'SXP (SGT Exchange Protocol)',
          detail: 'TCP port 64999 control-plane protocol that propagates IP-to-SGT bindings across non-TrustSec-capable L2/L3 hops (e.g., third-party WANs, legacy switches, or firewalls) using Speaker/Listener roles.'
        },
        {
          term: 'SGACL & Egress Enforcement Model',
          detail: 'Security Group ACLs match (Source SGT, Destination SGT, L3/L4 protocol) and are evaluated on the egress switch/interface where both source SGT (from CMD/SXP) and destination SGT (local IP-to-SGT table) are known.'
        },
        {
          term: 'CTS Environment Data & PAC',
          detail: 'Switches authenticate to ISE using a Protected Access Credential (PAC) via RADIUS and download the SGT-to-name table, SGACL policies, and Environment Data TTLs. Cached policies survive ISE unavailability until TTL expiration.'
        },
        {
          term: 'Catalyst 9000 Platform & TCAM Limits',
          detail: 'UADP 2.0/3.0 ASICs store IP-to-SGT bindings and SGACL ACEs in Security ACL TCAM regions; exceeding SGACL cell capacity or SXP binding scale causes software punting or policy installation failures.'
        }
      ],
      architectureDetails: [
        'Inline CMD tagging (manual `cts manual` or dynamic `cts dot1x` with `policy static sgt <id> trusted`) inserts an 8-byte CMD header after the source MAC on dot1q/trunk links. Every switch along the path must support CMD in hardware; otherwise, intermediate non-CTS switches or WAN providers will drop or strip EtherType 0x8909 frames.',
        'Where inline tagging is unsupported, SXP bridges the gap by exporting IP-to-SGT mappings over TCP/64999 to an SXP Listener (such as a distribution switch, Catalyst 9800 WLC, or PAN-OS/FTD firewall). SXPv4/v5 supports loop detection, keepalives, and subnet-binding expansion.',
        'SGACL enforcement is strictly egress-oriented (`cts role-based enforcement` globally and on L3 SVIs/routed ports). If `cts role-based enforcement vlan-list <vlans>` is omitted for L2 intra-VLAN traffic, intra-VLAN hosts bypass SGACL checks even when SGTs are assigned.',
        'Precondition & Risk Warning: Enabling `cts role-based enforcement` without first verifying that all critical infrastructure (DNS, DHCP, AD, ISE) has deterministic SGT assignments and an explicit permit cell in the TrustSec matrix can blackhole management and authentication traffic. Always stage in monitor mode (`cts role-based monitor`) first.',
        'Deterministic Rollback: To revert an unintended SGACL drop immediately, remove `cts role-based enforcement` on the affected VLAN/interface or switch the matrix cell in ISE to `Permit IP` and trigger a CoA/environment-data refresh (`cts refresh environment-data`).'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300/9500 TrustSec Inline Tagging, SXP & Egress SGACL Enforcement',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9000)',
          code: `! Global TrustSec AAA & PAC credentials
aaa authorization network CTS_AUTHZ group ISE_RADIUS
cts authorization list CTS_AUTHZ
cts credentials id SW-DIST-01 password 0 <CTS_PAC_SECRET>
!
! Enable Role-Based Enforcement globally and on specific L2 VLANs
cts role-based enforcement
cts role-based enforcement vlan-list 10,20,30
!
! Inline CMD tagging on TrustSec-capable uplink trunk
interface TwentyFiveGigE1/0/1
 description UPLINK-TO-CORE-CTS
 switchport mode trunk
 cts manual
  policy static sgt 2 trusted
!
! SXP Speaker/Listener for non-CTS peers (TCP/64999)
cts sxp enable
cts sxp default source-ip 10.255.0.11
cts sxp connection peer 10.255.0.50 password default mode local speaker hold-time 120 180`
        },
        {
          title: 'TrustSec SGT, SXP, SGACL & TCAM Verification Commands + Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show cts environment-data
show cts role-based sgt-map all
show cts role-based permissions
show cts role-based counters
show cts sxp connections brief
show platform hardware fed switch active fwd-asic resource tcam utilization
!
! === Simulated IOS-XE TrustSec Output (offline model) ===
! SW-DIST-01# show cts role-based counters
! Role-based IPv4 counters
! From    To      SW-Denied    HW-Denied    SW-Permitted  HW-Permitted
! 10      20      0            184          0             12940`
        }
      ],
      expected:
        'Simulated evidence: `show cts role-based counters` confirms hardware ASIC enforcement (`HW-Denied: 184`, `HW-Permitted: 12940` with zero CPU software punt), and `show cts sxp connections brief` confirms active `SXP v5` mappings across non-CMD hops.',
      comparisonTable: {
        title: 'SGT Propagation: Inline CMD vs SXP vs VXLAN-GPO',
        headers: ['Attribute', 'Inline CMD (0x8909)', 'SXP (TCP/64999)', 'VXLAN-GPO (SD-Access)'],
        rows: [
          ['Transport Plane', 'Data plane (L2 Ethernet header)', 'Control plane (TCP session)', 'Data plane (VXLAN header)'],
          ['Hardware Requirement', 'Every hop must support CMD', 'Only endpoints/reflectors need SXP', 'Fabric Edge & Border nodes only'],
          ['Scale & Convergence', 'Line-rate, zero IP-table bloat', 'Limited by IP-SGT binding table & TCP convergence', 'Line-rate across L3 underlay'],
          ['Best Use Case', 'Campus Catalyst 9K trunk links', 'Legacy L2/L3 hops, WAN, Firewalls', 'Campus SD-Access LISP/VXLAN fabric']
        ]
      },
      troubleshooting: [
        {
          symptom: 'SGACL counters remain 0 and unauthorized traffic passes between SGT 10 (Employees) and SGT 20 (PCI-Servers)',
          causes: [
            'Intra-VLAN traffic is missing `cts role-based enforcement vlan-list <vlan-id>`, or L3 enforcement is disabled globally.',
            'Source SGT was lost across an intermediate non-CMD switch because SXP was not configured to bridge the IP-to-SGT mapping.'
          ],
          resolution: [
            'Check `show cts role-based sgt-map all` on the egress switch to confirm both source and destination IPs resolve to expected SGTs.',
            'Verify `show cts role-based permissions` shows the SGACL downloaded from ISE and check `show cts role-based counters` for hits.',
            'Add missing VLANs to `cts role-based enforcement vlan-list` or deploy an SXP speaker/listener pair across the non-CMD hop.'
          ]
        },
        {
          symptom: 'Switch logs %CTS-3-SXP_CONN_RESET or fails to download updated SGACLs after ISE policy push',
          causes: [
            'Mismatched SXP passwords or asymmetric firewall filtering blocking TCP/64999 between SXP peers.',
            'Expired PAC or unreachable ISE PSN blocking CoA/environment-data refresh.'
          ],
          resolution: [
            'Run `show cts sxp connections brief` and verify TCP/64999 reachability and matching `cts sxp node-id` / password.',
            'Verify PAC status via `show cts pacs` and force a policy refresh with `cts refresh environment-data` and `cts refresh policy sgt <id>`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Cisco TrustSec enforce SGACLs at egress rather than ingress?',
          a: 'At ingress, the switch knows the Source SGT (via 802.1X/MAB or static port tag) but may not know the Destination SGT if the destination host resides on a remote switch. By carrying the Source SGT inline (CMD/VXLAN-GPO) or via SXP to the egress switch, the egress switch has both the Source SGT and the locally learned Destination SGT, enabling a single deterministic SGACL lookup.',
          difficulty: 'Senior'
        },
        {
          q: 'What happens to existing TrustSec SGACL enforcement if all Cisco ISE PSNs become unreachable?',
          a: 'Existing authenticated sessions and downloaded SGACLs/environment data remain cached in switch memory and hardware TCAM until their configured Environment Data TTL expires (typically 24 hours by default, configurable up to several days). During an ISE outage, new endpoints fall back to Critical Auth / Fail-Open VLANs if configured, while existing SGT bindings continue enforcing.',
          difficulty: 'Senior'
        },
        {
          q: 'How do you mitigate TCAM exhaustion when deploying a large TrustSec SGACL matrix on Catalyst 9300?',
          a: 'Keep SGACL ACEs concise and avoid expanding large port ranges or L4 operators that consume multiple TCAM VMR entries. Aggregate roles where possible, monitor `show platform hardware fed switch active fwd-asic resource tcam utilization`, and use ISE default Catch-All rules rather than redundant per-cell ACEs.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate SGT Assignment, Inline Tagging & SGACL Matrix Enforcement',
        objectives: [
          'Assign distinct SGTs (e.g., SGT 10 and SGT 20) via ISE or static port mapping on two Catalyst 9000 switches.',
          'Verify inline CMD propagation across a trunk link and block ICMP while permitting TCP/443 via SGACL.'
        ],
        steps: [
          'Configure `cts manual` with `policy static sgt 2 trusted` on the inter-switch trunk and verify `show cts interface` shows `CTS-capable: YES`.',
          'Assign test hosts to SGT 10 and SGT 20 and confirm `show cts role-based sgt-map all` on the egress switch.',
          'Enable `cts role-based monitor` first to confirm hit counters, then transition to `cts role-based enforcement` and verify ICMP is dropped while HTTPS succeeds.',
          'Practice rollback by running `no cts role-based enforcement vlan-list <vlan>` and confirming immediate restoration.'
        ]
      },
      references: [
        {
          label: 'Cisco TrustSec Configuration Guide — Security Group ACL (SGACL)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/sec-crypto/cts/cisco-trustsec-configuration-guide/security-group-acls.html'
        },
        {
          label: 'Catalyst 9300 IOS-XE 17.15 — Security Configuration Guide',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg.html'
        },
        {
          label: 'Cisco ISE 3.3 Admin Guide — Secure Wired Access & TrustSec',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 2. Catalyst Center Assurance, PnP Onboarding & Streaming Telemetry APIs
  // ---------------------------------------------------------------------------
  addTopic(
    'programmability-telemetry',
    {
      id: 'cat-center-epc-packet-trace',
      name: 'Catalyst Center Assurance, EPC & Packet-Trace Diagnostics',
      summary: 'Catalyst Center Assurance, Plug and Play (PnP) onboarding, and Streaming Telemetry APIs.'
    },
    {
      id: 'cisco-catcenter-assurance',
      title: 'Catalyst Center Assurance, PnP Onboarding & Streaming Telemetry APIs',
      level: 'Senior',
      studyTime: '2.5 hrs',
      designBrief: 'Master Catalyst Center 2.3.7.x / 3.x Zero-Touch PnP onboarding (Option 43 / DNS / SUDI), telemetry subscriptions (SNMPv3, Syslog, NetFlow, gRPC MDT), Assurance health score caveats, and TLS-verified Intent APIs.',
      tags: ['Catalyst Center', 'Assurance', 'PnP', 'Telemetry', 'REST API', 'NETCONF', 'Event Webhook'],
      overview: 'Cisco Catalyst Center (formerly DNA Center) 2.3.7+ unifies Zero-Touch Plug and Play (PnP) provisioning, Assurance health scoring, and Intent APIs/Webhooks. Engineers must understand how PnP discovery (DHCP Option 43 / DNS `pnpserver`), device telemetry subscription (SNMP/Syslog/NetFlow/gRPC MDT), and northbound REST/Webhook APIs work together—and how to isolate failures without breaking production telemetry.',
      keyConcepts: [
        {
          term: 'Plug and Play (PnP) Onboarding Workflow',
          detail: 'Unconfigured Catalyst devices boot with no startup-config, obtain an IP via DHCP, and locate Catalyst Center via DHCP Option 43 (`5A1D;B2;K4;I<IP>;J80`), DNS (`pnpserver.<domain>`), or Cisco Cloud Redirect.'
        },
        {
          term: 'Assurance Health Scores & Issue Correlation',
          detail: 'Aggregates device CPU/memory, interface errors, wireless client onboarding (DHCP/RADIUS/DNS), and Path Trace metrics into 1–10 health scores using streaming telemetry and periodic polling.'
        },
        {
          term: 'Device Controllability & Telemetry Provisioning',
          detail: 'Catalyst Center pushes standardized Syslog, SNMPv3, NetFlow/AVC, and NETCONF/MDT subscriptions to managed devices based on Site Telemetry profiles.'
        },
        {
          term: 'Northbound Intent APIs & Event Webhooks',
          detail: 'RESTful APIs (`/dna/intent/api/v1/...`) and Event Notification webhooks deliver Assurance issues, client health, and compliance drift to ITSM (ServiceNow) or SIEM platforms.'
        },
        {
          term: 'Cluster Split-Brain & Maglev Services',
          detail: '3-node Catalyst Center appliances run Kubernetes/Maglev microservices across Enterprise (northbound/GUI) and Cluster/Management interfaces; VIPs require L2 adjacency and <10ms RTT.'
        }
      ],
      architectureDetails: [
        'During PnP onboarding, the Catalyst switch establishes an HTTPS (TCP/443) or HTTP (TCP/80) session to the Catalyst Center PnP Server using SUDI (Secure Unique Device Identifier) X.509 certificates for mutual identity verification.',
        'If a switch already has a `startup-config` (even a minimal one), the PnP agent will NOT automatically trigger—`write erase` and `delete vlan.dat` (plus `pnpa service reset` if needed) are required before re-attempting Zero-Touch PnP.',
        'Catalyst Center Assurance relies on accurate NTP synchronization across the cluster and all managed switches/WLCs; clock skew >5 seconds causes telemetry correlation gaps and false-positive client onboarding failures.',
        'Precondition & Risk Warning: Pushing a Site Telemetry profile with "Force" or modifying SNMP/Syslog/NETCONF settings globally can overwrite local out-of-band monitoring configs on switches. Always preview the CLI diff in Catalyst Center before deploying telemetry changes.',
        'Deterministic Rollback: If a PnP Day-0 template fails mid-onboarding, use Catalyst Center PnP "Reset" to clear the claim state, or console into the switch, abort PnP (`no pnp profile ...`), and restore the golden baseline config from `flash:`.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE DHCP Option 43 for PnP & NETCONF/Telemetry Readiness',
          platform: 'Cisco IOS-XE 17.15 (DHCP Server / Switch)',
          code: `! DHCP Server Pool with Option 43 pointing to Catalyst Center 10.255.10.50
ip dhcp pool CAMPUS_PNP_MGMT
 network 10.10.100.0 255.255.255.0
 default-router 10.10.100.1
 option 43 ascii "5A1D;B2;K4;I10.255.10.50;J80"
!
! Verify NETCONF-YANG & PnP Agent status on target Catalyst 9300
show pnp profile
show pnp trace
show netconf-yang status
show telemetry ietf subscription all`
        },
        {
          title: 'Catalyst Center Northbound Intent API (Token + Client Health Query)',
          platform: 'REST API / curl (Simulated Example — Always Verify Corp CA in Production)',
          code: `# 1. Obtain X-Auth-Token from Catalyst Center (use --cacert in production; avoid blind -k)
curl --cacert /etc/ssl/certs/corp-ca.pem -X POST https://catcenter.corp.example/dna/system/api/v1/auth/token \
  -u "\${CATC_USER}:\${CATC_PASS}"

# 2. Query Assurance Network Health (using X-Auth-Token)
curl --cacert /etc/ssl/certs/corp-ca.pem -X GET "https://catcenter.corp.example/dna/intent/api/v1/network-health" \
  -H "X-Auth-Token: <JWT_TOKEN>" \
  -H "Accept: application/json"`
        }
      ],
      expected: 'Simulated evidence: `show pnp trace` confirms Option 43 server binding via TCP/443 SUDI mutual auth, `show telemetry ietf subscription all` confirms active gRPC receivers, and green Assurance health scores still require external DNS/firewall/L3 verification before certifying application SLA.',
      troubleshooting: [
        {
          symptom: 'New Catalyst 9300 boots into PnP but never appears in Catalyst Center Unclaimed Devices',
          causes: [
            'DHCP Option 43 string has syntax typo (e.g., wrong `I<IP>` or missing `5A1D;B2;K4;`) or firewall blocks TCP/443/80 to Catalyst Center Enterprise VIP.',
            'Switch already had a non-empty `startup-config` or `pnp-tech-discovery-cfg` leftover from factory testing.'
          ],
          resolution: [
            'Check `show pnp trace` and `show ip interface brief` on the switch console to confirm DHCP lease and Option 43 receipt.',
            'Verify TCP/443 reachability to Catalyst Center VIP, or run `write erase` + `reload` if a residual startup-config prevented PnP trigger.'
          ]
        },
        {
          symptom: 'Catalyst Center Assurance shows "No Data" or stale client health for a site despite devices being Reachable',
          causes: [
            'Assurance telemetry (Syslog, SNMP Traps, NetFlow/IPDT, or gRPC MDT) was not provisioned or is blocked by an ACL toward Catalyst Center.',
            'NTP clock drift between Catalyst Center and managed WLC/switches.'
          ],
          resolution: [
            'Run `show telemetry ietf subscription all` and `show logging` on the managed device to confirm target collector IP and port.',
            'Re-apply Site Telemetry settings in Catalyst Center and verify NTP stratum/offset (`show ntp associations`) matches the cluster.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does a factory-fresh Catalyst 9300 discover Catalyst Center without manual IP configuration?',
          a: 'On boot with no startup-config, the PnP agent requests a DHCP lease on VLAN 1 (or routed port). It parses DHCP Option 43 (`5A1D;...;I<IP>;J80/443`) first; if absent, it queries DNS for `pnpserver.<domain>`, and finally falls back to Cisco Plug and Play Connect in the cloud (`devicehelper.cisco.com`) if internet access is available.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does Catalyst Center Assurance require both periodic polling and streaming telemetry/events?',
          a: 'Periodic SNMP/REST polling captures baseline inventory and interface counters, whereas streaming telemetry (gRPC MDT), Syslog, RADIUS/ISE pxGrid events, and NetFlow provide sub-minute visibility into transient client onboarding failures (e.g., 802.1X timeouts or DHCP NAKs) that 5-minute polling would miss.',
          difficulty: 'Senior'
        },
        {
          q: 'What is the operational impact if Catalyst Center goes offline—does campus switching or SD-Access forwarding stop?',
          a: 'No. Catalyst Center is a management and assurance plane, not an inline data-plane or control-plane device. Existing switches, WLCs, and SD-Access LISP/VXLAN fabrics continue forwarding traffic normally; only GUI visibility, Assurance telemetry collection, SWIM upgrades, and new Day-N provisioning pause until Catalyst Center recovers.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Rehearse Zero-Touch PnP Discovery & API Health Query',
        objectives: [
          'Configure a DHCP server with Option 43 for Catalyst Center PnP discovery on an isolated lab VLAN.',
          'Query Catalyst Center (or a local mock API endpoint) for auth token and network health JSON.'
        ],
        steps: [
          'Erase startup-config on an isolated lab Catalyst switch (`write erase`, `delete flash:vlan.dat`, `reload`).',
          'Verify the switch obtains a DHCP lease and parses Option 43 via `show pnp trace`.',
          'Test northbound REST authentication and `GET /dna/intent/api/v1/network-health` with a read-only API user.',
          'Verify rollback by restoring the switch baseline configuration from `flash:baseline.cfg`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst Assurance User Guide, Release 2.3.7.x',
          url: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/2-3-7/b_cisco_catalyst_assurance_2_3_7_ug.html'
        },
        {
          label: 'Cisco Network Plug and Play Troubleshooting Guide for Catalyst Center',
          url: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/dna-center/tech_notes/pnp-troubleshooting.html'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 3. Catalyst 9800 HA SSO, RRM/CleanAir & Rolling AP Upgrade
  // ---------------------------------------------------------------------------
  addTopic(
    'campus-switching',
    {
      id: 'wireless-c9800-ewlc',
      name: 'Catalyst 9800 Wireless Controller (HA SSO, RRM & Upgrades)',
      summary: 'IOS-XE Catalyst 9800 eWLC High Availability SSO, Radio Resource Management (RRM), CleanAir, and hitless Rolling AP Upgrades.'
    },
    {
      id: 'cisco-c9800-ha-rrm',
      title: 'Catalyst 9800 HA SSO, RRM/CleanAir & Rolling AP Upgrade',
      level: 'Senior',
      studyTime: '3 hrs',
      tags: ['Catalyst 9800', 'HA SSO', 'RMI', 'RRM', 'CleanAir', 'Rolling AP Upgrade', 'IOS-XE 17.15'],
      overview: 'Cisco Catalyst 9800 wireless controllers run full IOS-XE, replacing legacy AireOS with Policy/Site/RF Tags and Stateful Switchover (SSO) High Availability. Senior wireless/network engineers must design Redundancy Management Interface (RMI) + Redundancy Port (RP) failover, tune RRM/DCA/TPC and CleanAir for high-density RF, and execute hitless Rolling AP Upgrades without dropping active voice/video clients.',
      keyConcepts: [
        {
          term: 'C9800 HA SSO & Redundancy Port (RP) + RMI',
          detail: 'Active/Standby-Hot pair synchronized over a dedicated Layer 2 Redundancy Port (RP) for state/config sync and a Layer 3 Redundancy Management Interface (RMI) on the Wireless Management VLAN for gateway/peer health checks.'
        },
        {
          term: 'RMI + RP Split-Brain Prevention',
          detail: 'If RP keepalives fail, both controllers check gateway reachability via RMI (`chassis-1/2` management IPs) before assuming Active role, preventing dual-active CAPWAP tunnel hijacking.'
        },
        {
          term: 'RRM (DCA, TPC & Coverage Hole Detection)',
          detail: 'Dynamic Channel Assignment (DCA), Transmit Power Control (TPC), and Coverage Hole Detection (CHD) continuously optimize 2.4/5/6 GHz channels and Tx power across APs using neighbor RSSI/SNR reports.'
        },
        {
          term: 'CleanAir Spectrum Intelligence',
          detail: 'Dedicated AP silicon detects non-Wi-Fi interference (microwaves, Bluetooth, radar, jammers) and feeds Interference Severity Index (ISI) into RRM Event-Driven RRM (EDRRM) for rapid channel evacuation.'
        },
        {
          term: 'Rolling AP Upgrade (N+1 / Staggered)',
          detail: 'Upgrades APs in staggered waves (e.g., 15–25% at a time, respecting RF neighbor topology) so adjacent APs remain online to absorb roamed clients during reboot.'
        }
      ],
      architectureDetails: [
        'On C9800-40/80 or C9800-CL, the Wireless Management Interface (WMI) SVI/VLAN carries CAPWAP control/data tunnels (UDP 5246/5247). Both HA peers must share the same L2 broadcast domain for WMI/RMI and a dedicated RP link (directly connected or isolated L2 VLAN with <80ms RTT).',
        'RRM operates on a 600-second default interval for DCA/TPC. Never leave 2.4 GHz DCA on 40 MHz channels in enterprise deployments—stick to 20 MHz channels (1, 6, 11) and use 20/40 MHz on 5 GHz and 80 MHz (PSC channels) on 6 GHz depending on client density.',
        'C9800 N+1 / ISSU + Rolling AP Upgrade workflow: first pre-download the AP image (`ap image predownload`), upgrade the controller pair via ISSU (`install add file ... activate issu`), and then trigger `ap image upgrade` with a staggered percentage (`15%`, `25%`) so clients roam via 802.11r/k/v before an AP reboots.',
        'Precondition & Risk Warning: Executing an immediate `ap image swap` + `reset` across all APs simultaneously causes a building-wide wireless blackout. Furthermore, disabling RMI on a C9800 HA pair removes split-brain gateway verification if the RP link is accidentally unplugged.',
        'Deterministic Rollback: If a C9800 ISSU fails before `install commit`, run `install abort issu`. If upgraded APs exhibit client association regressions, execute `ap image swap` to revert APs to their secondary backup image partition in flash.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9800 HA SSO with RMI Configuration',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9800)',
          code: `! Configure Wireless Management Interface & Redundancy Management IPs
interface Vlan100
 description WIRELESS_MGMT_WMI
 ip address 10.100.0.10 255.255.255.0
!
wireless management interface Vlan100
!
! Enable HA SSO with RMI (Run on Primary & Secondary via console)
redun-management interface Vlan100 chassis 1 address 10.100.0.11 chassis 2 address 10.100.0.12
chassis 1 priority 2
chassis 2 priority 1
!
! Pre-download AP image and run staggered Rolling AP Upgrade (25% wave)
ap image predownload
ap image upgrade destination 10.100.0.10 stagger 25`
        },
        {
          title: 'C9800 HA, CAPWAP, RRM & AP Upgrade Verification',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9800)',
          code: `show chassis
show redundancy states
show wireless management trustpoint
show ap summary
show ap image
show ap dot11 5ghz rrm
show ap dot11 5ghz cleanair device all`
        }
      ],
      troubleshooting: [
        {
          symptom: 'C9800 HA pair enters Dual-Active or Standby fails to reach STANDBY HOT state',
          causes: [
            'Redundancy Port (RP) link is down or MTU/VLAN mismatch drops HA keepalives.',
            'RMI gateway ping fails on one chassis, or mismatched IOS-XE versions/licenses between Chassis 1 and Chassis 2.'
          ],
          resolution: [
            'Inspect `show chassis` and `show redundancy states` to confirm RP link status and RMI reachability.',
            'Verify identical IOS-XE Install mode image and `network-advantage` + `dna-advantage` licenses on both chassis; reload the out-of-sync chassis after fixing RP.'
          ]
        },
        {
          symptom: 'APs fail to join C9800 after HA switchover or certificate renewal',
          causes: [
            'Wireless Management Trustpoint (SSC/LSC) expired or not synced, or NTP clock on C9800/AP drifted beyond certificate validity.',
            'CAPWAP UDP 5246/5247 blocked on upstream ACL or WMI SVI missing.'
          ],
          resolution: [
            'Check `show wireless management trustpoint` and `show logging | include CAPWAP` for DTLS handshake errors.',
            'Sync NTP (`show ntp status`) and verify APs can reach the WMI IP on UDP 5246/5247.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What is the role of the Redundancy Management Interface (RMI) in Catalyst 9800 HA SSO?',
          a: 'RMI assigns unique management IPs to Chassis 1 and Chassis 2 on the Wireless Management VLAN. If the dedicated Redundancy Port (RP) fails, both controllers ping the default gateway via RMI to determine which chassis still has network connectivity, preventing a dual-active split-brain where both controllers claim the WMI IP.',
          difficulty: 'Senior'
        },
        {
          q: 'How does Rolling AP Upgrade minimize client disruption compared to a standard AP reboot?',
          a: 'First, APs pre-download the new image in the background while serving clients. Then, the C9800 uses its RRM neighbor graph to select non-adjacent APs (e.g., 15% or 25% per wave), steers clients away using 802.11v BSS Transition Management, reboots that wave, and waits for those APs to rejoin before starting the next wave.',
          difficulty: 'Senior'
        },
        {
          q: 'Why should CleanAir Event-Driven RRM (EDRRM) thresholds be tuned carefully in high-density environments?',
          a: 'If EDRRM sensitivity is too aggressive, transient non-Wi-Fi bursts (like passing Bluetooth or brief radar/microwave noise) trigger frequent channel changes, causing client disconnections and voice jitter. Tuning the Air Quality threshold and persistency interval prevents channel thrashing.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Verify C9800 HA SSO Failover & RRM Channel Plan',
        objectives: [
          'Verify Active/Standby-Hot SSO state and RMI gateway reachability on a C9800-CL HA lab pair.',
          'Simulate a controlled SSO switchover and measure CAPWAP AP and client continuity.'
        ],
        steps: [
          'Confirm `show chassis` shows `Active` and `Standby` with `RP` UP and `RMI` configured.',
          'Verify at least one lab AP is joined (`show ap summary`) and a test client is associated.',
          'Execute `redundancy force-switchover` and time CAPWAP tunnel continuity and client ICMP drops (expect <1–2s control-plane blip).',
          'Inspect `show ap dot11 5ghz rrm` to verify DCA channel assignments and TPC power levels.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9800 High Availability Deployment Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-2/config-guide/b_wl_17_2_cg/high_availability.pdf'
        },
        {
          label: 'Cisco Catalyst 9800 Rolling AP Upgrade & ISSU Guide',
          url: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 4. IOS-XE IPv6 First-Hop Security (FHS)
  // ---------------------------------------------------------------------------
  addTopic(
    'campus-switching',
    {
      id: 'campus-l2-l3-design',
      name: 'Campus L2/L3 Best Practices & Routed Access',
      summary: 'Resilient Spanning Tree (RSTP/MST), port protection, LACP, FHRP with BFD, IPv6 First-Hop Security, and modern L3 Routed Access.'
    },
    {
      id: 'cisco-ipv6-fhs',
      title: 'IOS-XE IPv6 First-Hop Security: RA Guard, DHCPv6 Guard, ND Inspection & Source Guard',
      level: 'Senior',
      studyTime: '2.5 hrs',
      reviewDate: '2026-12-18',
      designBrief: 'Deploy hardware-enforced IOS-XE IPv6 First-Hop Security (RA Guard, DHCPv6 Guard, ND Inspection, and Source Guard backed by `ipv6 snooping` / `device-tracking`) on Catalyst 9000 access VLANs—even in IPv4-only networks vulnerable to mitm6—while sizing UADP binding tables against Privacy Extensions and trusting router uplinks.',
      tags: ['IPv6', 'FHS', 'RA Guard', 'DHCPv6 Guard', 'NDP', 'SAVi', 'IOS-XE 17.15'],
      overview: 'Dual-stack campus networks are vulnerable to Layer 2 IPv6 attacks—such as rogue Router Advertisements (RAs), rogue DHCPv6 servers, Neighbor Discovery (ND) spoofing, and DAD DoS—even when IPv4 DHCP Snooping and DAI are enabled. IOS-XE IPv6 First-Hop Security (FHS) provides hardware-enforced RA Guard, DHCPv6 Guard, ND Inspection, and IPv6 Source Guard backed by a unified Binding Table.',
      keyConcepts: [
        {
          term: 'IPv6 RA Guard (RFC 6105)',
          detail: 'Inspects ICMPv6 Router Advertisement (Type 134) and Redirect (Type 137) packets on untrusted access ports, dropping rogue RAs that attempt to hijack default gateways or inject malicious DNS/prefix options.'
        },
        {
          term: 'DHCPv6 Guard (RFC 7610)',
          detail: 'Blocks unauthorized DHCPv6 Server Advertise/Reply packets (UDP 546/547) from untrusted client ports while allowing legitimate DHCPv6 servers on trusted uplinks.'
        },
        {
          term: 'ND Inspection & Binding Table (SAVi)',
          detail: 'Snoops NDP (NS/NA) and DHCPv6 exchanges to populate the Switch IPv6 Binding Table (`MAC + IPv6 + VLAN + Port`), validating Neighbor Solicitation/Advertisement ownership.'
        },
        {
          term: 'IPv6 Source Guard & Prefix Guard',
          detail: 'Uses the IPv6 Binding Table to enforce data-plane source IPv6 address filtering on access ports, blocking spoofed IPv6 packets before they enter the L2/L3 forwarding pipeline.'
        },
        {
          term: 'Extension Header Evasion Defense',
          detail: 'Attackers fragment or chain IPv6 Extension Headers to push the ICMPv6 RA header past shallow ASIC parsers; IOS-XE RA Guard drops packets with unknown or excessive extension headers on untrusted ports.'
        }
      ],
      architectureDetails: [
        'Unlike IPv4 (where DHCP Snooping and DAI are separate features), IOS-XE IPv6 FHS uses a unified `device-tracking` / `ipv6 snooping` binding database. Enabling `ipv6 nd raguard` alone blocks rogue RAs, while `ipv6 snooping` + `ipv6 nd inspection` + `ipv6 source-guard` provides full SAVi (Source Address Validation Improvement).',
        'Always configure `device-role router` (or `trusted-port`) on uplinks toward legitimate IPv6 default gateways and `device-role server` on DHCPv6 server ports. Forgetting `trusted-port` on trunk uplinks silently drops legitimate RAs and breaks SLAAC/DHCPv6 across the entire VLAN.',
        'On Catalyst 9000 switches, IPv6 FHS policies can be attached per-interface or per-VLAN (`vlan configuration <id>`), making campus-wide deployment consistent across hundreds of access ports.',
        'Preconditions & Operational Risk Warning: Before attaching `ipv6 source-guard` or `ipv6 nd raguard`, inventory every router-facing uplink trunk and DHCPv6 server port to bind `trusted-port` (`device-role router` / `server`), and confirm host OS count per port; enabling `ipv6 source-guard` on ports with hosts using IPv6 Privacy Extensions (RFC 4941) or multiple temporary addresses silently drops traffic if `device-tracking` / `ipv6 snooping` per-port limits remain at small defaults (often 4–10 addresses).',
        'Platform Limits: Catalyst 9200 (`UADP 2.0 Mini`) supports lower `device-tracking` / FHS binding table scale (~2K–4K entries) and fewer security ACL TCAM entries for `ipv6 source-guard` than Catalyst 9300/9500 (`UADP 2.0/3.0`, ~16K–32K+ bindings depending on `sdm prefer`), whereas Catalyst 8300/ASR 1000 (`QFP`) handles router-side L3 NDP cache scaling, DHCPv6 relay guard, and `ipv6 nd raguard` on bridged/BDI interfaces rather than high-density access-port SAVi.',
        'Deterministic Rollback: Export `show ipv6 snooping bindings` and running VLAN/interface FHS attachments before rollout. Detach the FHS policy from the affected VLAN (`no ipv6 nd raguard attach-policy ...` / `no ipv6 source-guard attach-policy ...`) or access interface immediately to restore IPv6 connectivity while preserving IPv4 forwarding.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 IPv6 First-Hop Security (RA Guard, DHCPv6 Guard, Source Guard)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9000)',
          code: `! 1. Define FHS Policies for Untrusted Access vs Trusted Uplinks
ipv6 nd raguard policy FHS_RA_HOST
 device-role host
!
ipv6 nd raguard policy FHS_RA_TRUSTED
 device-role router
 trusted-port
!
ipv6 dhcp guard policy FHS_DHCP_HOST
 device-role client
!
ipv6 dhcp guard policy FHS_DHCP_TRUSTED
 device-role server
 trusted-port
!
ipv6 snooping policy FHS_SNOOP_HOST
 tracking enable
!
ipv6 source-guard policy FHS_SRC_GUARD
 validate address
!
! 2. Apply Host Policies on Access VLAN 20, Trusted Policies on Uplink
vlan configuration 20
 ipv6 nd raguard attach-policy FHS_RA_HOST
 ipv6 dhcp guard attach-policy FHS_DHCP_HOST
 ipv6 snooping attach-policy FHS_SNOOP_HOST
!
interface GigabitEthernet1/0/10
 switchport mode access
 switchport access vlan 20
 ipv6 source-guard attach-policy FHS_SRC_GUARD
!
interface TwentyFiveGigE1/0/1
 description UPLINK-TO-ROUTER-AND-DHCPV6
 switchport mode trunk
 ipv6 nd raguard attach-policy FHS_RA_TRUSTED
 ipv6 dhcp guard attach-policy FHS_DHCP_TRUSTED`
        },
        {
          title: 'IPv6 FHS Binding Table & Drop Verification',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `show ipv6 snooping bindings
show ipv6 nd raguard policy
show ipv6 dhcp guard policy
show ipv6 source-guard policy
show device-tracking database
!
! === Simulated IOS-XE CLI Output (offline model) ===
! IDF1-C9300# show ipv6 snooping bindings
! Binding Table has 2 entries, 2 dynamic (limit 4096)
! Codes: L - Local, S - Static, ND - Neighbor Discovery, DH - DHCP, PKT - Other Packet
! Pref: Preference level, State: INCOMPLETE, REACHABLE, STALE, DOWN, VERIFY, TENTATIVE
!   Network Layer Address                    Link Layer Address  Interface   Vlan  Pref State     Time left
!   FE80::20C:29FF:FE4A:1102                 000c.294a.1102      Gi1/0/10    20    0005 REACHABLE 284 s
!   2001:DB8:20::104                         000c.294a.1102      Gi1/0/10    20    0005 REACHABLE 284 s
!
! IDF1-C9300# show ipv6 nd raguard policy FHS_RA_HOST
! Policy FHS_RA_HOST configuration:
!   device-role host
! Policy FHS_RA_HOST is applied on the following Targets:
! Target               Type  Policy               Feature        Target range
! vlan 20              VLAN  FHS_RA_HOST          RA guard       vlan all
!   Drops: 3 (Rogue RA Type 134 on Gi1/0/12)`
        }
      ],
      expected: 'Simulated evidence: `show ipv6 snooping bindings` confirms `REACHABLE` NDP/DHCPv6 bindings (`FE80::20C:29FF:FE4A:1102` and `2001:DB8:20::104`) on `Gi1/0/10`, while `show ipv6 nd raguard policy FHS_RA_HOST` proves `Drops: 3` on rogue RAs from untrusted host ports without disrupting `FHS_RA_TRUSTED` on `TwentyFiveGigE1/0/1`.',
      comparisonTable: {
        title: 'IOS-XE IPv6 First-Hop Security Mechanisms & Platform Roles',
        headers: ['FHS Control', 'Protected Protocol / Threat', 'Trust Model Required', 'Platform Caveat (Cat9K UADP vs Cat8K QFP)'],
        rows: [
          ['IPv6 RA Guard (RFC 6105)', 'ICMPv6 Type 134/137 Rogue Gateway & DNS Spoofing', '`device-role host` on access; `trusted-port` on router trunks', 'UADP enforces deep extension-header parsing in hardware; Cat8K QFP supports BDI/bridge RA guard'],
          ['DHCPv6 Guard (RFC 7610)', 'Rogue DHCPv6 Server Advertise/Reply (`UDP 546/547`)', '`device-role client` on access; `device-role server` on uplinks', 'Applied per-VLAN or per-port on Catalyst 9000; Cat8K handles DHCPv6 relay guard at L3'],
          ['IPv6 Snooping / ND Inspection', 'NDP (`NS`/`NA`) Spoofing & DAD DoS (`device-tracking`)', 'Populates unified `MAC + IPv6 + VLAN + Port` binding table', 'Tune `limit address-count` on UADP for RFC 4941 Privacy Extensions & multi-MAC ports'],
          ['IPv6 Source Guard / Prefix Guard', 'Data-plane spoofed source IPv6 packets from access ports', 'Requires `ipv6 snooping` binding state on ingress port', 'Consumes ingress ACL TCAM & binding table slots on Catalyst 9200/9300 UADP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dual-stack clients obtain IPv4 addresses but fail to learn an IPv6 default gateway or SLAAC prefix',
          causes: [
            'Uplink port toward the L3 router was not configured with `FHS_RA_TRUSTED` (`device-role router` + `trusted-port`), causing RA Guard to drop legitimate RAs.',
            'Router SVI is missing `ipv6 nd ra suppress` check or IPv6 unicast routing.'
          ],
          resolution: [
            'Run `show ipv6 nd raguard policy` and verify interface attachment on the trunk uplink.',
            'Attach `FHS_RA_TRUSTED` to all router-facing trunks and verify clients receive RAs.'
          ]
        },
        {
          symptom: 'Client with IPv6 Privacy Extensions loses IPv6 connectivity after rotating its temporary address',
          causes: [
            'The `device-tracking` / `ipv6 snooping` binding table reached its per-port address limit before aging out the previous temporary IPv6 address.',
            'Silent host failed to trigger NS/NA renewal before `ipv6 source-guard` blocked the new source address.'
          ],
          resolution: [
            'Inspect `show ipv6 snooping bindings` for the port to see how many IPv6 addresses are bound.',
            'Increase the per-port binding limit in the `ipv6 snooping policy` (`limit address-count 16`) and verify stale entries age out.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can an attacker bypass naive Layer 2 RA filters using IPv6 Extension Headers, and how does IOS-XE RA Guard prevent it?',
          a: 'An attacker can insert multiple Hop-by-Hop or Fragmentation extension headers before the ICMPv6 RA payload so shallow packet filters miss Type 134. IOS-XE RA Guard parses the extension header chain and drops packets with unrecognized or fragmented RA headers on untrusted ports.',
          difficulty: 'Senior'
        },
        {
          q: 'How does IPv6 Source Guard differ from IPv4 IP Source Guard on Catalyst 9000?',
          a: 'IPv4 IPSG relies strictly on the DHCP Snooping binding table. Because IPv6 hosts frequently use SLAAC (no DHCPv6) and Privacy Extensions (multiple temporary addresses), IPv6 Source Guard relies on the `ipv6 snooping` / `device-tracking` database populated by NDP (NS/NA) and DHCPv6 exchanges.',
          difficulty: 'Senior'
        },
        {
          q: 'In a dual-stack campus where IPv6 is not yet deployed on user VLANs, should you still enable IPv6 FHS?',
          a: 'Yes. Modern OSes (Windows, macOS, Linux) have IPv6 enabled by default and listen for RAs even on IPv4-only networks. Without RA Guard, a rogue device can send a fake RA, assign itself as the IPv6 default gateway and DNS server, and intercept dual-stack/DNS traffic (mitm6 attack).',
          difficulty: 'Principal'
        },
        {
          q: 'When deploying `ipv6 snooping` and `ipv6 source-guard` on Catalyst 9300 ports connected to hypervisors or multi-MAC IP-phone daisy-chains, why must you explicitly tune tracking limits and trust policies?',
          a: 'Each VM or IP-phone+workstation daisy-chain generates multiple link-local (`fe80::`), SLAAC, and RFC 4941 temporary IPv6 addresses across multiple MACs on a single switchport. Leaving low default per-port/per-MAC `device-tracking` limits drops new legitimate addresses at the `ipv6 source-guard` filter, and silent endpoints may require `data-glean` recovery or higher `limit address-count` values (while verifying UADP binding table capacity).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Block a Rogue IPv6 Router Advertisement with RA Guard',
        objectives: [
          'Configure `FHS_RA_HOST` on an access VLAN and `FHS_RA_TRUSTED` on the legitimate router uplink.',
          'Simulate a rogue RA from an untrusted host port and verify RA Guard drops it without impacting the legitimate gateway.'
        ],
        steps: [
          'Apply `FHS_RA_HOST` to VLAN 20 and `FHS_RA_TRUSTED` to the uplink trunk.',
          'Verify a test client receives the legitimate prefix from the router.',
          'Inject a simulated RA packet from a second untrusted host port in the lab.',
          'Confirm the client ignores the rogue prefix and verify drop counters on the switch.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 IPv6 First-Hop Security Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ipv6_first_hop_security.html'
        },
        {
          label: 'Catalyst 9500 IOS-XE 17.15 IP Addressing — Enhanced IPv6 ND Cache Management',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip/b_1715_ip_9500_cg/enhanced_ipv6_neighbor_discovery_cache_management.html'
        },
        {
          label: 'Catalyst 9500 IOS-XE 17.15 IP Addressing — IPv6 Client IP Address Learning',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip/b_1715_ip_9500_cg/configuring_ipv6_client_ip_address_learning.html'
        },
        {
          label: 'Catalyst 8000 IOS-XE 17 IPv6 Configuration Guide — Basic IPv6 & FHS Foundations',
          url: 'https://www.cisco.com/c/en/us/td/docs/ios/ipv6/configuration/guide/xe-17/ipv6-xe-17-book-cat8000/m_ip6-addrg-bsc-con.html'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 5. Cisco ACI Multi-Pod, L3Out BGP/OSPF, Endpoint Learning & Loop Prevention
  // ---------------------------------------------------------------------------
  addTopic(
    'datacenter-nxos',
    {
      id: 'aci-multipod-fabric',
      name: 'Cisco ACI Multi-Pod, L3Out & Fabric Forwarding',
      summary: 'Cisco ACI Multi-Pod IPN design, MP-BGP EVPN inter-pod control plane, L3Out BGP/OSPF external routing, Endpoint Learning, and loop prevention.'
    },
    {
      id: 'cisco-aci-multipod-l3out',
      title: 'Cisco ACI Multi-Pod, L3Out BGP/OSPF, Endpoint Learning & Loop Prevention',
      level: 'Principal',
      studyTime: '3.5 hrs',
      tags: ['Cisco ACI', 'Multi-Pod', 'IPN', 'L3Out', 'COOP', 'Endpoint Learning', 'Loop Prevention'],
      designBrief: 'Precondition: validate IPN OSPF area 0 reachability, PIM BiDir RP symmetry, and >=9150-byte MTU before connecting Pod 2 Spines; isolate L3Out security classification (l3extInstP) from BGP/OSPF route export controls. Risk & Rollback: revert unintended Export Route Control flags or MCP Port-Disable changes in APIC before withdrawing IPN links.',
      expected: 'Simulated evidence (Device tested: 0): IPN OSPF/PIM BiDir adjacencies converge across Pods, COOP/EVPN synchronizes inter-pod endpoints cleanly without remote external IP poisoning, and L3Out policies permit only intended prefixes.',
      overview: 'Cisco ACI Multi-Pod stretches a single APIC cluster and policy domain across multiple data center halls or metro sites connected by an Inter-Pod Network (IPN). Principal engineers must master IPN requirements (OSPF, PIM BiDir, MTU >= 9150), MP-BGP EVPN inter-pod route exchange, L3Out BGP/OSPF transit rules, COOP/Endpoint Learning mechanics, and ACI hardware loop-prevention safeguards.',
      keyConcepts: [
        {
          term: 'ACI Multi-Pod & Inter-Pod Network (IPN)',
          detail: 'Multiple Spine-Leaf Pods managed by a single APIC cluster (<50ms RTT). The IPN is an external L3 network running OSPF, PIM Bidirectional (BiDir) multicast for BUM traffic, and DHCP relay for Spine/Leaf TEP discovery.'
        },
        {
          term: 'MP-BGP EVPN & COOP Database',
          detail: 'Within a Pod, Leaves register endpoints to Spines via COOP (Council of Oracle Protocols). Across Pods, Spines exchange reachability using MP-BGP EVPN Type-2/Type-5 routes over the IPN.'
        },
        {
          term: 'L3Out (BGP/OSPF) & Transit Routing',
          detail: 'Connects ACI VRFs to external routers via Routed Interfaces, Sub-interfaces, or SVIs. External EPG (`l3extInstP`) subnets control both security Contracts (`0.0.0.0/0` classification) and route export/import.'
        },
        {
          term: 'Endpoint Learning & Dataplane IP Aging',
          detail: 'ACI learns local endpoints via data-plane traffic and ARP/GARP. Misconfigured L3Out transit or Asymmetric GARP can cause Endpoint IP/MAC flapping unless "Limit IP Learning to Subnet" and "Enforce Subnet Check" are enabled.'
        },
        {
          term: 'ACI Loop Prevention (MCP, Rogue EP & Transit Rules)',
          detail: 'ACI suppresses traditional STP BPDUs by flooding them per EPG/VLAN; MisCabling Protocol (MCP) detects external L2 loops, while BGP/OSPF Route Control prevents ACI from becoming an unintended L3 transit between two L3Outs.'
        }
      ],
      architectureDetails: [
        'IPN Hard Requirements: OSPF area 0 (for Spine-to-Spine TEP reachability), PIM BiDir (for inter-pod BUM multicast GIPo pools, eliminating per-source tree state), and minimum 9150-byte MTU (to carry 9000-byte tenant frames + 50-byte VXLAN/iVXLAN encapsulation + overhead).',
        'In Multi-Pod, APIC nodes should be distributed across Pods (e.g., APIC-1/2 in Pod 1, APIC-3 in Pod 2) to survive a full Pod loss, though quorum requires 2 of 3 APICs alive.',
        'L3Out Golden Rule: Never confuse Security Classification (`0.0.0.0/0` on `l3extInstP` with "External Subnets for the External EPG") with Route Control ("Export Route Control Subnet" / "Import Route Control Subnet"). Putting `0.0.0.0/0` with "Export" enabled can accidentally advertise a default route or cause transit loops.',
        'Enable "Enforce Subnet Check" (`ipAging` + `limitIpLearnToSubnet`) at the Fabric/VRF level so Leaves do not learn remote external IP addresses (from L3Out or NAT) as local Bridge Domain endpoints—preventing silent blackholing across Pods.',
        'Precondition & Risk Warning: Enabling MisCabling Protocol (MCP) in "Port Disable" mode without first verifying external switch STP/VLAN hygiene can err-disable production leaf ports on the first loop detection. Always validate MCP in logging-only mode before enabling port-disable.',
        'Deterministic Rollback: For a faulty L3Out route-map or prefix-list change, revert the specific L3Out External EPG subnet scope or export route-control checkbox in APIC, and verify external BGP/OSPF RIB convergence via `show bgp ipv4 unicast vrf <vrf>` on the Border Leaf.'
      ],
      cliConfigs: [
        {
          title: 'IPN Router Configuration for ACI Multi-Pod (OSPF + PIM BiDir + MTU)',
          platform: 'Cisco NX-OS / IOS-XE (IPN Device)',
          code: `! IPN Interface toward ACI Pod 1 Spine (Sub-interface VLAN 4)
interface Ethernet1/1.4
 description TO-ACI-POD1-SPINE1
 mtu 9150
 encapsulation dot1q 4
 ip address 10.250.1.1/30
 ip ospf network point-to-point
 ip router ospf IPN_UNDERLAY area 0.0.0.0
 ip pim sparse-mode
 ip pim border
!
! PIM BiDir RP for ACI Multi-Pod GIPo Multicast
ip pim rp-address 10.250.255.1 group-list 225.0.0.0/8 bidir
ip pim anycast-rp 10.250.255.1 10.250.255.11`
        },
        {
          title: 'ACI Border Leaf L3Out, COOP & Endpoint Verification (NX-OS / APIC CLI)',
          platform: 'Cisco ACI Leaf/Spine CLI',
          code: `show bgp l2vpn evpn summary vrf overlay-1
show coop internal info repo ep
show endpoint vrf TENANT_PROD:VRF_APP
show ip route vrf TENANT_PROD:VRF_APP
show bgp ipv4 unicast summary vrf TENANT_PROD:VRF_APP
show mcp internal info global`
        }
      ],
      troubleshooting: [
        {
          symptom: 'Inter-Pod East-West VXLAN unicast works, but ARP/BUM broadcast traffic fails between Pod 1 and Pod 2',
          causes: [
            'PIM BiDir is misconfigured on the IPN (missing `bidir` keyword on RP, missing `ip pim sparse-mode` on Spine-facing sub-interfaces, or RP mismatch).',
            'IPN MTU is 1500 instead of >= 9150, dropping large iVXLAN-encapsulated BUM or data frames.'
          ],
          resolution: [
            'Verify `show ip pim rp` and `show ip mroute` on IPN routers for the ACI GIPo multicast group (`225.x.x.x`).',
            'Run `ping <remote-spine-tep> df-bit packet-size 9000` from the IPN/Spine to confirm end-to-end jumbo MTU.'
          ]
        },
        {
          symptom: 'Traffic to an external L3Out destination intermittently blackholes or flaps between local Leaf and Border Leaf',
          causes: [
            'Remote external IP was learned as a local Endpoint inside a Bridge Domain because "Enforce Subnet Check" / "Limit IP Learning to Subnet" was disabled.',
            'Rogue Endpoint Detection was triggered by asymmetric routing or duplicate IP/MAC across Pods.'
          ],
          resolution: [
            'Run `show endpoint ip <target-ip> vrf <tenant>:<vrf>` on the Leaf; if an external IP appears as `local` on a non-L3Out port, clear the stale EP and enable `Limit IP Learning to Subnet` on the BD and `Enforce Subnet Check` on the VRF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does ACI Multi-Pod require PIM Bidirectional (BiDir) on the IPN instead of standard PIM-SM?',
          a: 'In a multi-pod fabric, every Leaf and Spine can act as a VXLAN multicast source for BUM traffic. Standard PIM-SM builds `(S,G)` trees for every VTEP source, scaling poorly. PIM BiDir builds shared `(*,G)` trees rooted at the RP, drastically reducing multicast state on the IPN.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you prevent an ACI fabric with two L3Outs from becoming an accidental transit network between two external networks?',
          a: 'By default, ACI does not redistribute routes learned on one L3Out out to another L3Out unless you explicitly enable "Export Route Control Subnet" on the External EPG (`l3extInstP`) and associate an export route-map/scope. Keep Export Route Control restricted strictly to internal Bridge Domain subnets.',
          difficulty: 'Senior'
        },
        {
          q: 'How does ACI handle Spanning Tree BPDUs from external switches, and how does it prevent L2 loops?',
          a: 'ACI does not participate in STP; it floods incoming BPDUs across the EPG/VLAN (or BD) like multicast. To detect external L2 loops (e.g., two Leaf ports connected to an unmanaged switch), ACI uses MisCabling Protocol (MCP), which injects periodic fabric-tagged frames and err-disables a port if it receives its own MCP frame back.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Trace Multi-Pod VXLAN EVPN & L3Out Route Export',
        objectives: [
          'Verify IPN OSPF adjacency, PIM BiDir RP state, and 9150-byte MTU between two Pods.',
          'Validate L3Out BGP peering and confirm only intended Bridge Domain subnets are advertised.'
        ],
        steps: [
          'On the IPN simulator/router, verify `show ip ospf neighbor` and `show ip pim rp` for the GIPo range.',
          'On the ACI Border Leaf, run `show bgp ipv4 unicast summary vrf <tenant>:<vrf>` and inspect advertised prefixes.',
          'Test `show endpoint vrf <tenant>:<vrf>` to verify local EP learning vs external L3Out routes.',
          'Verify rollback readiness by documenting the L3Out External EPG Export Route Control prefix list.'
        ]
      },
      references: [
        {
          label: 'Cisco ACI Multi-Pod Configuration White Paper',
          url: 'https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-737855.html'
        },
        {
          label: 'Cisco APIC Layer 3 Networking Configuration Guide (L3Out)',
          url: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-60x.html'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 6. Catalyst SD-WAN AppQoE, Cloud OnRamp & Zone-Based Firewall
  // ---------------------------------------------------------------------------
  addTopic(
    'routing-sdwan',
    {
      id: 'catalyst-sdwan',
      name: 'Cisco Catalyst SD-WAN (Manager, Controller, Validator)',
      summary: 'Modern SD-WAN overlay architecture using Catalyst SD-WAN Manager/Controller/Validator, OMP, TLOCs, AppQoE, Cloud OnRamp, and ZBFW.'
    },
    {
      id: 'cisco-sdwan-appqoe-zbfw',
      title: 'Catalyst SD-WAN AppQoE, Cloud OnRamp & Zone-Based Firewall',
      level: 'Senior',
      studyTime: '3 hrs',
      tags: ['Catalyst SD-WAN', 'AppQoE', 'TCP Optimization', 'FEC', 'Cloud OnRamp', 'ZBFW', 'IOS-XE 17.15'],
      overview: 'Beyond basic OMP and Application-Aware Routing (AAR), Catalyst SD-WAN (Manager 20.15 / IOS-XE SD-WAN 17.15) delivers Application Quality of Experience (AppQoE)—combining TCP Optimization, Forward Error Correction (FEC), and Packet Duplication—alongside Cloud OnRamp for SaaS/IaaS and embedded Zone-Based Firewall (ZBFW) segmentation across Service VPNs.',
      keyConcepts: [
        {
          term: 'AppQoE: TCP Optimization, FEC & Packet Duplication',
          detail: 'TCP Optimization terminates and proxies TCP locally at branch/hub WAN Edges (using BBR/cubic congestion control) to mask high-RTT WAN latency; Adaptive FEC recovers lost packets without retransmission; Packet Duplication mirrors critical flows (voice) across two TLOCs.'
        },
        {
          term: 'Cloud OnRamp for SaaS & IaaS',
          detail: 'Continuously probes SaaS endpoints (M365, Salesforce, Webex) over DIA and regional gateways, calculating a SaaS Quality of Experience (vQoE) score to steer traffic via the lowest-loss/latency exit.'
        },
        {
          term: 'Embedded Zone-Based Firewall (ZBFW)',
          detail: 'Stateful L4/L7 Deep Packet Inspection (DPI) NBAR2 policy enforced between Security Zones (grouping Service VPNs or DIA interfaces) on the WAN Edge without external firewall hardware.'
        },
        {
          term: 'Service-Side NAT & DIA Fallback',
          detail: 'Direct Internet Access (DIA) NATs SaaS traffic locally out the WAN transport (`VPN 0`) while retaining SD-WAN overlay fallback if the local ISP degrades.'
        },
        {
          term: 'SD-WAN Hardware/Memory Sizing Constraints',
          detail: 'AppQoE TCP Optimization and ZBFW + IPS/URL-Filtering consume significant dataplane DRAM and QFP CPU on Catalyst 8200/8300; enabling them on undersized platforms triggers memory pressure or throughput throttling.'
        }
      ],
      architectureDetails: [
        'AppQoE TCP Optimization requires the DRE/AppQoE container or service engine (and sufficient DRAM, e.g., >= 8–16 GB on C8300/C8200) and only optimizes flows matching an AppQoE Localized/Centralized Data Policy (`tcp-optimization` action).',
        'Adaptive FEC (`fec adaptive`) activates automatically when BFD/data-plane loss exceeds a threshold (e.g., 1–2%), appending parity packets (4:1 ratio). Packet Duplication (`packet-duplication`) doubles bandwidth consumption for the matched flow, so restrict it strictly to low-bitrate mission-critical traffic (e.g., DSCP EF voice or SCADA).',
        'Cloud OnRamp for SaaS relies on HTTP/HTTPS probe packets sent from the WAN Edge `VPN 0` DIA interface or Cloud Gateway. If local firewall/ISP blocks probe traffic, the vQoE score drops to 0 and traffic falls back to the hub.',
        'In Catalyst SD-WAN ZBFW, traffic within the same Zone (intrazone) is permitted by default unless explicitly denied, whereas traffic between different Zones (interzone, e.g., `VPN 10` -> `VPN 20` or `VPN 10` -> `VPN 0 DIA`) is denied by default (`default-action drop`).',
        'Precondition & Risk Warning: Attaching a ZBFW policy to a production WAN Edge without first permitting control/OMP/BFD or explicit management/DNS flows in the Zone-Pair policy can drop cross-VPN routing or DIA internet access immediately upon template push.',
        'Deterministic Rollback: Catalyst SD-WAN Manager automatically rolls back a template/policy push if the WAN Edge loses control-plane connectivity to the Controller/Manager for the configured rollback timer (default 5–10 minutes). For partial traffic issues, detach the ZBFW/AppQoE policy in the Device Template and re-push.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst SD-WAN ZBFW Zone-Pair & AppQoE Data Policy (IOS-XE SD-WAN)',
          platform: 'Cisco IOS-XE SD-WAN 17.15 (Catalyst 8300)',
          code: `! Zone-Based Firewall (Conceptual SD-WAN CLI rendered by Manager)
zone security Z_CORP_VPN10
 vpn 10
zone security Z_DIA_VPN0
 vpn 0
!
parameter-map type inspect-global
 log dropped-packets
!
class-map type inspect match-any CM_SAAS_WEB
 match protocol ssl
 match protocol http
!
policy-map type inspect PM_CORP_TO_DIA
 class type inspect CM_SAAS_WEB
  inspect
 class class-default
  drop log
!
zone-pair security ZP_CORP_TO_DIA source Z_CORP_VPN10 destination Z_DIA_VPN0
 service-policy type inspect PM_CORP_TO_DIA`
        },
        {
          title: 'AppQoE, ZBFW, Cloud OnRamp & BFD Verification Commands',
          platform: 'Cisco IOS-XE SD-WAN 17.15',
          code: `show sdwan policy data-policy-filter
show sdwan appqoe summary
show sdwan appqoe tcpopt-sessions
show policy-map type inspect zone-pair sessions
show sdwan cloudexpress applications
show sdwan bfd sessions`
        }
      ],
      troubleshooting: [
        {
          symptom: 'Cloud OnRamp for SaaS routes all Microsoft 365 traffic through the Hub instead of local DIA',
          causes: [
            'Cloud OnRamp probe from the branch `VPN 0` DIA interface is blocked or timing out, yielding a lower vQoE score than the Hub path.',
            'DIA NAT (`nat` on `VPN 0` interface) or default route in `VPN 10` (`ip route 0.0.0.0 0.0.0.0 vpn 0`) is missing.'
          ],
          resolution: [
            'Run `show sdwan cloudexpress applications` on the branch WAN Edge to compare local DIA vs Gateway vQoE scores, latency, and loss.',
            'Verify `VPN 0` NAT translation (`show ip nat translations`) and ensure probe traffic can reach the SaaS URL.'
          ]
        },
        {
          symptom: 'Cross-VPN or DIA traffic drops immediately after enabling ZBFW on Catalyst 8200/8300',
          causes: [
            'Interzone `class-default` drops traffic because the required NBAR2 application/protocol or return zone-pair was omitted.',
            'QFP memory/session limit reached when logging or deep inspection is enabled on all traffic.'
          ],
          resolution: [
            'Inspect `show policy-map type inspect zone-pair sessions` and `show logging | include FMAN_FP` for dropped zone-pair hits.',
            'Add the missing application/port class to the inspect policy or revert the ZBFW policy attachment in Catalyst SD-WAN Manager.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does AppQoE TCP Optimization improve throughput over a high-latency, slightly lossy WAN link?',
          a: 'Standard end-to-end TCP reduces its congestion window drastically upon packet loss and takes multiple RTTs to ramp up. AppQoE proxies TCP at both branch and hub WAN Edges, using optimized congestion control (like BBR) over the WAN segment so packet loss or high RTT does not throttle the LAN-side sender.',
          difficulty: 'Senior'
        },
        {
          q: 'When would you choose Packet Duplication over Adaptive FEC in Catalyst SD-WAN?',
          a: 'Adaptive FEC adds ~20–25% bandwidth overhead and introduces slight buffering/decoding delay to reconstruct lost packets, making it ideal for bulk/video streams. Packet Duplication sends identical copies over two independent TLOCs simultaneously for zero-retransmission, sub-second loss immunity—best reserved for ultra-low-bitrate critical flows like VoIP or telemetry.',
          difficulty: 'Senior'
        },
        {
          q: 'How does Catalyst SD-WAN protect against an engineer pushing a broken ZBFW or Data Policy that locks out the WAN Edge?',
          a: 'Every Catalyst SD-WAN device runs a control-plane rollback timer during configuration commits. If the WAN Edge cannot re-establish DTLS/TLS control connections to Catalyst SD-WAN Controller/Manager within the timer window after applying the new config, IOS-XE automatically rolls back to the last known good configuration.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate ZBFW Zone-Pair Inspection & AppQoE Policy Hits',
        objectives: [
          'Configure a Zone-Based Firewall policy permitting HTTPS from `VPN 10` to `VPN 0` DIA while blocking ICMP.',
          'Verify AppQoE data-policy counters and simulated FEC/TCP-Optimization status.'
        ],
        steps: [
          'Define `Z_CORP_VPN10` and `Z_DIA_VPN0` in Catalyst SD-WAN Manager (or lab CLI) with `CM_SAAS_WEB` inspect action.',
          'From a test host in `VPN 10`, send HTTPS and ICMP toward the external test server; confirm HTTPS succeeds and ICMP increments `class-default` drop counters.',
          'Inspect `show policy-map type inspect zone-pair sessions` and `show sdwan policy data-policy-filter`.',
          'Test rollback by detaching the ZBFW policy and confirming ICMP restores cleanly.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst SD-WAN AppQoE Configuration Guide (IOS-XE 17)',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/policies/ios-xe-17/policies-book-xe/application-aware-routing.html'
        },
        {
          label: 'Cisco Catalyst SD-WAN Security (ZBFW) Configuration Guide (IOS-XE 17)',
          url: 'https://www.cisco.com/c/en/us/support/routers/sd-wan/products-installation-and-configuration-guides-list.html'
        }
      ]
    }
  );
})();
