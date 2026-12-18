window.LEARNING_HUB = window.LEARNING_HUB || { vendors: [], roadmap: null };

window.LEARNING_HUB.vendors.push({
  id: 'palo-alto',
  name: 'Palo Alto Networks',
  shortCode: 'PAN-OS',
  icon: '🛡️',
  accentColor: '#fa582d',
  tagline: 'SP3 Architecture, App-ID/User-ID, SSL Decryption, NAT, Route-Based IPsec, HA & Strata Cloud Manager',
  versionFocus: 'PAN-OS 11.2 · PAN-OS 12.1 · Panorama · Strata Cloud Manager (2026–2027)',
  estimatedHours: 42,
  officialDocs: [
    { label: 'Palo Alto Networks TechDocs Portal', url: 'https://knowledgebase.paloaltonetworks.com/KCSArticleDetail?id=kA10g000000ClVHCA0' },
    { label: 'PAN-OS 11.2 Networking: NAT Configuration Guide', url: 'https://docs.paloaltonetworks.com/ngfw/networking/nat/nat-policy-rules' },
    { label: 'PAN-OS 11.2 IPsec Site-to-Site VPN Configuration', url: 'https://docs.paloaltonetworks.com/network-security/ipsec-vpn/administration/troubleshooting' },
    { label: 'PAN-OS 11.2 Active/Passive HA Configuration', url: 'https://docs.paloaltonetworks.com/ngfw/administration/high-availability/set-up-activepassive-ha' },
    { label: 'VM-Series Evaluation & Deployment Guide', url: 'https://docs.paloaltonetworks.com/vm-series' },
    { label: 'Strata Cloud Manager Documentation', url: 'https://docs.paloaltonetworks.com/strata-cloud-manager' },
    { label: 'PAN-OS 12.1 Administrator Documentation', url: 'https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-upgrade' }
  ],
  categories: [
    {
      id: 'panos-7day-bootcamp',
      name: '7-Day PAN-OS Intensive Bootcamp',
      icon: '🗓️',
      summary: 'Structured 7-day intensive sprint (19 hours total) taking you from PAN-OS fundamentals and policies through NAT, VPNs, HA, Panorama/SCM, and full English senior interview readiness.',
      subcategories: [
        {
          id: 'bootcamp-days-1-2',
          name: 'Days 1–2: Fundamentals & Security Policies',
          summary: 'Management plane vs dataplane basics, zones, virtual routers, commits, App-ID, and Security Profiles.',
          topics: [
            {
              id: 'day1-panos-fundamentals',
              title: 'Day 1: PAN-OS Fundamentals (2h)',
              level: 'Senior',
              studyTime: '2 hours',
              tags: ['Bootcamp', 'Management Plane', 'Zones', 'Virtual Router', 'Commit', 'PAN-OS 11.2'],
              overview: 'Master the foundational building blocks of Palo Alto Networks NGFWs: separating Management Plane (Control Plane) from Dataplane, configuring the Management (MGT) interface, creating Layer 3 Interfaces, Security Zones, and Virtual Routers, and managing Candidate vs Running configurations with safe commit and backup workflows.',
              keyConcepts: [
                { term: 'Management Plane vs Dataplane', detail: 'Out-of-band management CPU runs the Web UI, CLI, logging, and dynamic updates; dedicated dataplane processors (DP) handle packet forwarding, App-ID, Content-ID, and encryption.' },
                { term: 'Candidate vs Running Config', detail: 'Changes made in GUI/CLI modify only the Candidate Configuration in RAM until an explicit commit validates and pushes them to the Running Configuration.' },
                { term: 'Security Zones', detail: 'Logical boundaries grouping interfaces (Layer 3, Layer 2, Virtual Wire, Tap, Tunnel). Security policies strictly govern traffic between zones (interzone) or within a zone (intrazone).' },
                { term: 'Virtual Router (VR) / Logical Router', detail: 'Provides independent routing tables (static, OSPF, BGP) per tenant or VRF boundary. PAN-OS 11+ also introduces Advanced Routing Engine (ARE) Logical Routers.' },
                { term: 'Config Audit & Backup', detail: 'Save named snapshots (`save config to <name>.xml`), export device state (includes private keys/certs + config), and compare revisions with `show config diff`.' }
              ],
              architectureDetails: [
                'The MGT port resides in its own dedicated management routing table (isolated from dataplane Virtual Routers) and uses Service Routes when management services (DNS, NTP, LDAP, Panorama, WildFire) must exit a dataplane interface instead of MGT.',
                'Interface types cannot be mixed arbitrarily inside a single Security Zone—every interface bound to a Zone must share the same type (e.g., all Layer 3 or all Virtual Wire).',
                'A PAN-OS commit runs schema validation, policy overlap warnings, and compiles policies into dataplane lookup tables; `commit validate` verifies syntax and logic without activating changes.',
                'On VM-Series evaluation labs (ESXi/KVM/EVE-NG), ensure CPU supports AES-NI, minimum 2–4 vCPUs and 6.5–9 GB RAM for PAN-OS 11.x, and enable promiscuous mode / MAC spoofing only where required for HA or VWire.'
              ],
              cliConfigs: [
                {
                  title: 'Initial Management, Zone, Layer 3 Interface & Virtual Router Setup',
                  platform: 'PAN-OS CLI (Configure Mode)',
                  code: `configure
set deviceconfig system hostname FW-CORE-01
set deviceconfig system ip-address 10.250.1.10 netmask 255.255.255.0 default-gateway 10.250.1.1
set deviceconfig system dns-setting servers primary 10.250.1.53 secondary 1.1.1.1
set deviceconfig system ntp-servers primary-ntp-server ntp-server-address 10.250.1.123

# Configure Layer 3 Interfaces
set network interface ethernet ethernet1/1 layer3 ip 192.168.10.1/24
set network interface ethernet ethernet1/2 layer3 ip 203.0.113.2/30

# Bind Interfaces to Security Zones & Virtual Router
set zone TRUST network layer3 ethernet1/1
set zone UNTRUST network layer3 ethernet1/2
set network virtual-router VR-MAIN interface [ ethernet1/1 ethernet1/2 ]
set network virtual-router VR-MAIN routing-table ip static-route DEFAULT-OUT destination 0.0.0.0/0 nexthop ip-address 203.0.113.1

commit validate
commit description "Day 1 baseline MGT, Zones, L3 interfaces and VR"
exit`
                },
                {
                  title: 'Configuration Backup, Diff & Operational Verification',
                  platform: 'PAN-OS CLI (Operational Mode)',
                  code: `show system info
show interface logical
show routing route
show config diff
save config to pre-change-backup.xml
tftp export configuration from running-config.xml to 10.250.1.50`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Firewall cannot reach DNS, NTP, or Palo Alto update servers after initial deployment.',
                  causes: [
                    'MGT interface lacks a default gateway or DNS server configured.',
                    'MGT port has no internet egress and Service Routes were not redirected to a dataplane interface.'
                  ],
                  resolution: [
                    'Check `show system info` and ping from MGT: `ping source 10.250.1.10 host 8.8.8.8`.',
                    'If management must egress a dataplane interface, configure `Device > Setup > Services > Service Route Configuration`.'
                  ]
                },
                {
                  symptom: 'Traffic fails to pass between two Layer 3 interfaces even with an Allow All rule.',
                  causes: [
                    'Interfaces were added to Security Zones but omitted from the Virtual Router.',
                    'Interface Management Profile lacks ping/response or interfaces show `down`.'
                  ],
                  resolution: [
                    'Run `show interface all` and `show routing fib` to verify interfaces belong to the same VR and routes exist.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Explain the separation between Management Plane and Dataplane in PAN-OS and why it matters during an outage or DDoS.',
                  a: 'The Management Plane runs on a dedicated CPU/memory domain handling SSH/HTTPS GUI, Panorama/SCM connectivity, logging, and dynamic updates. The Dataplane uses separate processors/FPGAs for packet forwarding, session lookup, App-ID, and Threat inspection. During a dataplane CPU spike or DDoS flood, administrators can still SSH/GUI into the firewall via MGT to inspect logs, push mitigation rules, or perform failovers without contention.',
                  difficulty: 'Senior'
                },
                {
                  q: 'What is the difference between saving a named configuration snapshot and exporting Device State?',
                  a: 'Saving or exporting `running-config.xml` exports the XML configuration only. Exporting `Device State` bundles the configuration XML plus critical local state such as Panorama/SCM certificates, GlobalProtect/decryption private keys, and Master Key-encrypted secrets, which is essential for bare-metal RMA replacement.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab 1: Bootstrap PAN-OS VM-Series Baseline',
                objectives: [
                  'Configure MGT IP, DNS, NTP, and admin password.',
                  'Create TRUST and UNTRUST zones, assign ethernet1/1 and ethernet1/2, attach to VR-MAIN, and save a config snapshot.'
                ],
                steps: [
                  'Deploy VM-Series evaluation image and set MGT static IP via CLI (`set deviceconfig system ...`).',
                  'Log in to Web UI, configure `ethernet1/1` (TRUST) and `ethernet1/2` (UNTRUST) as Layer 3 interfaces with an Interface Management Profile allowing Ping.',
                  'Add both interfaces to `VR-MAIN` with a default static route pointing to the upstream gateway.',
                  'Run `commit` and export both `running-config.xml` and `Device State`.'
                ]
              },
              references: [
                { label: 'VM-Series Evaluation & Deployment Guide', url: 'https://docs.paloaltonetworks.com/vm-series' },
                { label: 'PAN-OS 11.2 Getting Started & Interfaces', url: 'https://docs.paloaltonetworks.com/ngfw/networking/networking' }
              ]
            },
            {
              id: 'day2-security-policies',
              title: 'Day 2: Security Policies & Profiles (3h)',
              level: 'Senior',
              studyTime: '3 hours',
              tags: ['Bootcamp', 'Security Policy', 'App-ID', 'Security Profiles', 'Traffic Logs'],
              overview: 'Build least-privilege Zone-Based Security Policies combining Address/Service objects, App-ID (`application-default`), Security Profile Groups (Antivirus, Anti-Spyware, Vulnerability Protection, URL Filtering, WildFire), and structured Traffic Logging.',
              keyConcepts: [
                { term: 'Top-Down First-Match Evaluation', detail: 'Security rules are evaluated sequentially from top to bottom; the first matching rule executes its action (Allow, Deny, Drop, Reset) and stops evaluation.' },
                { term: 'Default Interzone vs Intrazone Rules', detail: '`intrazone-default` allows traffic within the same zone by default; `interzone-default` denies traffic across different zones by default. Both have logging disabled by default—always override to log denies.' },
                { term: 'Application-Default Service', detail: 'Enforces that an identified App-ID is only permitted over its standard IANA/vendor ports (e.g., `ssl` on TCP/443), preventing port-evasion attacks.' },
                { term: 'Security Profile Group', detail: 'Bundles AV, Anti-Spyware (DNS Sinkholing), Vulnerability Protection, URL Filtering, File Blocking, and WildFire Analysis to attach consistently across Allow rules.' },
                { term: 'Tagging & Rule Grouping', detail: 'Color-coded policy tags visually group inbound, outbound, DMZ, and infra rules for clean operations and auditability.' }
              ],
              architectureDetails: [
                'During the initial TCP 3-way handshake, PAN-OS cannot yet inspect Layer 7 payload, so it evaluates the Security Policy based on 5-tuple (Zones, IPs, Port) assuming any potential App-ID on that port could match.',
                'Once Layer 7 bytes arrive, App-ID identifies the true application (e.g., `web-browsing` -> `slack-base`) and re-evaluates the Security Policy table. If the final App-ID or service violates `application-default` or matches a lower Deny rule, the session is immediately terminated.',
                'Enable `Log at Session End` (never `Log at Session Start` in normal production unless auditing long-lived drops) to halve log volume while capturing byte counts, elapsed time, and final App-ID.'
              ],
              cliConfigs: [
                {
                  title: 'Address Objects, Security Profile Group & App-ID Policy Rule',
                  platform: 'PAN-OS CLI (Configure Mode)',
                  code: `configure
set address CORP-LAN-10 ip-netmask 10.10.0.0/16
set address-group RFC1918-INTERNAL static [ CORP-LAN-10 ]

# Create Security Policy using App-ID and application-default
set rulebase security rules ALLOW-CORP-WEB from TRUST
set rulebase security rules ALLOW-CORP-WEB to UNTRUST
set rulebase security rules ALLOW-CORP-WEB source CORP-LAN-10
set rulebase security rules ALLOW-CORP-WEB destination any
set rulebase security rules ALLOW-CORP-WEB application [ web-browsing ssl dns ]
set rulebase security rules ALLOW-CORP-WEB service application-default
set rulebase security rules ALLOW-CORP-WEB action allow
set rulebase security rules ALLOW-CORP-WEB profile-setting group CORP-STRICT-SEC-GROUP
set rulebase security rules ALLOW-CORP-WEB log-end yes

# Override interzone-default to enable logging for denied cross-zone traffic
set rulebase default-security-rules rules interzone-default action deny
set rulebase default-security-rules rules interzone-default log-end yes

commit`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Traffic matches an Allow rule during handshake, then gets dropped (`aged-out` or `policy-deny`) after a few packets.',
                  causes: [
                    'Rule permits `web-browsing` or `ssl`, but App-ID shifts mid-session to a sub-app (e.g., `youtube-base`, `ms-teams`) not included in the rule.',
                    'Service is set to `application-default`, and the application runs on a non-standard port (e.g., SSL on TCP/8443).'
                  ],
                  resolution: [
                    'Inspect Traffic Logs (`Monitor > Logs > Traffic`) for the `Application` column and `Session End Reason`.',
                    'Add the shifted App-ID or create a custom Service object (`tcp/8443`) when legitimate non-standard ports are required.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why should you choose `application-default` instead of `any` for the Service column in PAN-OS Security Policies?',
                  a: 'Setting Service to `any` permits an application (such as `ssh` or `ssl`) to run on any TCP/UDP port, allowing attackers or shadow IT tools to evade port-based controls (e.g., SSH over TCP/443). `application-default` enforces both Layer 7 App-ID verification and standard port bindings.',
                  difficulty: 'Senior'
                },
                {
                  q: 'What is the difference between `Deny`, `Drop`, and `Reset` actions in PAN-OS Security Policies?',
                  a: '`Deny` uses the application’s default block behavior (e.g., TCP RST for web, silent drop for others); `Drop` silently discards packets without notifying the sender (best for untrusted external scans); `Reset Client/Server/Both` sends explicit TCP RST packets so internal applications fail fast instead of hanging until timeout.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab 2: Build Least-Privilege Outbound Policy with App-ID',
                objectives: [
                  'Create Address Objects, a Security Profile Group, an outbound App-ID rule, and verify Traffic Logs.'
                ],
                steps: [
                  'Create Address Object `CORP-NET` (`192.168.10.0/24`).',
                  'Clone default Security Profiles into `CORP-STRICT-GROUP` (AV, Anti-Spyware, Vulnerability, URL Filtering).',
                  'Configure rule `ALLOW-OUTBOUND-WEB` permitting `dns`, `web-browsing`, `ssl`, `ping` with `application-default` and `Log at Session End`.',
                  'Override `interzone-default` to log denied traffic, test allowed/blocked flows, and verify `test security-policy-match`.'
                ]
              },
              references: [
                { label: 'PAN-OS 11.2 Security Policy Overview', url: 'https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/policy/security-policy' }
              ]
            }
          ]
        },
        {
          id: 'bootcamp-days-3-5',
          name: 'Days 3–5: NAT, VPN & High Availability',
          summary: 'Source/Destination/U-Turn NAT, Route-Based IPsec VPNs & GlobalProtect, and Active/Passive HA failover.',
          topics: [
            {
              id: 'day3-nat-bootcamp',
              title: 'Day 3: NAT Architecture & Troubleshooting (3h)',
              level: 'Senior',
              studyTime: '3 hours',
              tags: ['Bootcamp', 'NAT', 'DIPP', 'Destination NAT', 'U-Turn NAT'],
              overview: 'Implement Source NAT (Dynamic IP and Port / DIPP), Static 1:1 Bidirectional NAT, Destination NAT for inbound DMZ publishing, and U-Turn NAT for internal clients accessing internal servers via public FQDNs.',
              keyConcepts: [
                { term: 'Dynamic IP and Port (DIPP)', detail: 'Many-to-one or many-to-few PAT translating thousands of internal sessions onto a single egress interface IP or IP pool using ephemeral source ports.' },
                { term: 'Destination NAT (DNAT)', detail: 'Translates a public destination IP/port to an internal DMZ server IP. Requires an explicit Security Policy matching pre-NAT IP and post-NAT Destination Zone.' },
                { term: 'U-Turn NAT', detail: 'Solves hairpinning when an internal TRUST client resolves an internal DMZ server to its public VIP—requiring both DNAT (VIP -> DMZ IP) and SNAT (Client -> Firewall IP) so return traffic does not bypass the firewall asymmetrically.' },
                { term: 'NAT Oversubscription', detail: 'PAN-OS supports configurable DIPP oversubscription (`1x`, `2x`, `4x`, `8x`) to reuse source ports across distinct destination IP/port tuples on high-density egress NAT gateways.' }
              ],
              architectureDetails: [
                'PAN-OS evaluates NAT Policy rules before Security Policy rules during the slow-path session setup, using the original (pre-NAT) zones and IPs for rule lookup, then determines the post-NAT destination zone via a second route lookup.',
                'Security Policies ALWAYS reference the **pre-NAT Source IP**, **pre-NAT Destination IP**, **pre-NAT Source Zone**, and **post-NAT Destination Zone**.',
                'For Static/Destination NAT IPs that do not match the firewall’s physical interface IP, PAN-OS automatically answers ARP (Proxy ARP) only if the translated public IP belongs to the connected subnet of the egress interface—or when static ARP / loopbacks are advertised.'
              ],
              cliConfigs: [
                {
                  title: 'Outbound DIPP SNAT, Inbound DNAT & U-Turn NAT',
                  platform: 'PAN-OS CLI (Configure Mode)',
                  code: `configure
set address DMZ-WEB-PRIV ip-netmask 172.16.10.20/32
set address DMZ-WEB-PUB ip-netmask 203.0.113.20/32

# 1. Outbound Source NAT (DIPP on egress interface ethernet1/2)
set rulebase nat rules SNAT-OUTBOUND from TRUST
set rulebase nat rules SNAT-OUTBOUND to UNTRUST
set rulebase nat rules SNAT-OUTBOUND source 192.168.10.0/24
set rulebase nat rules SNAT-OUTBOUND destination any
set rulebase nat rules SNAT-OUTBOUND source-translation dynamic-ip-and-port interface-address interface ethernet1/2

# 2. Inbound Destination NAT (UNTRUST -> UNTRUST packet destined to Public VIP -> DMZ Server)
set rulebase nat rules DNAT-WEB-INBOUND from UNTRUST
set rulebase nat rules DNAT-WEB-INBOUND to UNTRUST
set rulebase nat rules DNAT-WEB-INBOUND source any
set rulebase nat rules DNAT-WEB-INBOUND destination DMZ-WEB-PUB
set rulebase nat rules DNAT-WEB-INBOUND destination-translation translated-address DMZ-WEB-PRIV

# 3. U-Turn NAT (TRUST -> UNTRUST destination Public VIP -> DMZ Server + SNAT to keep symmetry)
set rulebase nat rules UTURN-WEB from TRUST
set rulebase nat rules UTURN-WEB to UNTRUST
set rulebase nat rules UTURN-WEB source 192.168.10.0/24
set rulebase nat rules UTURN-WEB destination DMZ-WEB-PUB
set rulebase nat rules UTURN-WEB destination-translation translated-address DMZ-WEB-PRIV
set rulebase nat rules UTURN-WEB source-translation dynamic-ip-and-port interface-address interface ethernet1/3

commit`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Inbound Destination NAT rule matches, but traffic is dropped by Security Policy.',
                  causes: [
                    'Security Policy specified the post-NAT private DMZ IP instead of the pre-NAT public VIP.',
                    'Security Policy specified `UNTRUST` as the Destination Zone instead of the post-NAT zone (`DMZ`).'
                  ],
                  resolution: [
                    'Update the Security Policy: `Source Zone: UNTRUST`, `Destination Zone: DMZ`, `Destination Address: <Pre-NAT Public VIP>`.',
                    'Verify with `test nat-policy-match` and `test security-policy-match`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'When configuring Destination NAT from Untrust to a DMZ server, what IP and Zone do you put in the Security Policy?',
                  a: 'You MUST configure the **pre-NAT destination IP** (the public VIP) and the **post-NAT destination zone** (the DMZ zone where the private server resides). PAN-OS evaluates NAT policy first to determine the translated zone via route lookup, but evaluates the Security Policy against the original packet IP headers before performing packet rewrite at egress.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab 3: Configure DIPP SNAT, Inbound DNAT & U-Turn NAT',
                objectives: ['Validate pre-NAT IP / post-NAT zone policy semantics using CLI `test` commands.'],
                steps: [
                  'Add `ethernet1/3` in zone `DMZ` (`172.16.10.1/24`) with test web server `172.16.10.20`.',
                  'Configure outbound DIPP SNAT, inbound DNAT, and matching Security Policy (`UNTRUST -> DMZ`, dest `203.0.113.20`).',
                  'Run `test nat-policy-match` and `test security-policy-match` and verify live session translation with `show session all filter destination 203.0.113.20`.'
                ]
              },
              references: [
                { label: 'PAN-OS 11.2 NAT Configuration Guide', url: 'https://docs.paloaltonetworks.com/ngfw/networking/nat/nat-policy-rules' }
              ]
            },
            {
              id: 'day4-vpn-bootcamp',
              title: 'Day 4: IPsec Site-to-Site & GlobalProtect VPN (3h)',
              level: 'Senior',
              studyTime: '3 hours',
              tags: ['Bootcamp', 'IPsec', 'IKEv2', 'Tunnel Interface', 'GlobalProtect'],
              overview: 'Build Route-Based IPsec Site-to-Site VPNs using IKE Phase 1 (IKEv2), IPsec Phase 2 crypto profiles, logical `tunnel` interfaces, Proxy IDs vs dynamic routing, and GlobalProtect remote access fundamentals.',
              keyConcepts: [
                { term: 'Route-Based VPN (`tunnel.X`)', detail: 'PAN-OS only supports Route-Based IPsec VPNs using logical `tunnel` interfaces bound to a Virtual Router and Security Zone, enabling static routes, OSPF, or BGP over the tunnel.' },
                { term: 'IKE Phase 1 (IKE Crypto & Gateway)', detail: 'Establishes the encrypted control channel (IKEv2 preferred: AES-256-GCM or AES-256-CBC + SHA256/SHA384 + DH Group 19/20/14) and authenticates peers via PSK or Certificates.' },
                { term: 'IPsec Phase 2 (IPsec Crypto & Proxy IDs)', detail: 'Negotiates child SAs for bulk data encryption (`esp-aes-256-gcm` / `sha256` + PFS). Proxy IDs default to `0.0.0.0/0` for Palo-to-Palo/Cisco VTI, or explicit local/remote CIDRs for Policy-Based peers.' },
                { term: 'GlobalProtect Portal & Gateway', detail: 'Portal distributes client configuration, gateway list, and root CAs; Gateway terminates the SSL/IPsec remote-access tunnel, enforces HIP (Host Information Profile) checks, and assigns client IP pools.' }
              ],
              architectureDetails: [
                'Always assign the `tunnel.X` interface to a dedicated VPN Security Zone (e.g., `VPN-S2S`) rather than `TRUST` or `UNTRUST`, allowing granular inspection and logging of tunneled traffic.',
                'If either peer sits behind a NAT device, enable NAT-Traversal (NAT-T, UDP/4500) on the IKE Gateway; otherwise ESP (IP Protocol 50) will break across PAT devices.',
                'GlobalProtect attempts IPsec (UDP/4501) first for optimal performance and falls back automatically to TLS/SSL (TCP/443) when hotel/airport firewalls block UDP.'
              ],
              cliConfigs: [
                {
                  title: 'IKEv2 Route-Based IPsec Site-to-Site VPN & Diagnostics',
                  platform: 'PAN-OS CLI (Configure & Operational Mode)',
                  code: `configure
set network interface tunnel units tunnel.10 ip 169.254.10.1/30
set zone VPN-S2S network layer3 tunnel.10
set network virtual-router VR-MAIN interface tunnel.10

# IKEv2 Crypto Profile & Gateway
set network ike crypto-profiles ike-crypto-profiles IKEV2-STRONG encryption aes-256-cbc hash sha256 dh-group group19 lifetime hours 8
set network ike crypto-profiles ipsec-crypto-profiles IPSEC-STRONG esp encryption aes-256-gcm dh-group group19 lifetime hours 1
set network ike gateway GW-BRANCH1 protocol version ikev2
set network ike gateway GW-BRANCH1 protocol ikev2 ike-crypto-profile IKEV2-STRONG
set network ike gateway GW-BRANCH1 local-address interface ethernet1/2 ip 203.0.113.2/30
set network ike gateway GW-BRANCH1 peer-address ip 198.51.100.2
set network ike gateway GW-BRANCH1 authentication pre-shared-key key "<STRONG-PSK>"

# IPsec Tunnel & Static Route
set network tunnel ipsec TUN-BRANCH1 auto-key ike-gateway GW-BRANCH1
set network tunnel ipsec TUN-BRANCH1 auto-key ipsec-crypto-profile IPSEC-STRONG
set network tunnel ipsec TUN-BRANCH1 tunnel-interface tunnel.10
set network virtual-router VR-MAIN routing-table ip static-route TO-BRANCH1 destination 10.20.0.0/16 interface tunnel.10 nexthop ip-address 169.254.10.2

commit
exit

# Operational Verification
show vpn ike-sa gateway GW-BRANCH1
show vpn ipsec-sa tunnel TUN-BRANCH1
test vpn ike-sa gateway GW-BRANCH1
test vpn ipsec-sa tunnel TUN-BRANCH1`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'IKE Phase 1 establishes (`show vpn ike-sa` shows active), but Phase 2 fails (`no ipsec-sa`).',
                  causes: [
                    'Proxy ID mismatch when peering with a Policy-Based firewall (Cisco ASA / Fortinet Policy VPN).',
                    'PFS (Perfect Forward Secrecy) DH group mismatch or IPsec lifetime/crypto mismatch.'
                  ],
                  resolution: [
                    'Inspect `less mp-log ikemgr.log` or System Logs (`subtype eq vpn`) for exact `NO_PROPOSAL_CHOSEN` or `TS_UNACCEPTABLE` errors.',
                    'Explicitly configure Proxy IDs matching the remote peer’s encryption domain.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How does PAN-OS handle a Policy-Based IPsec peer when PAN-OS itself is strictly Route-Based?',
                  a: 'You configure a Route-Based `tunnel.X` interface and static routes as normal, and inside the IPsec Tunnel configuration you define explicit **Proxy IDs** (Local IP/Subnet and Remote IP/Subnet). PAN-OS negotiates separate Phase 2 Child SAs per Proxy ID to satisfy the remote Policy-Based peer while still routing packets via the VR.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab 4: Bring Up IKEv2 Site-to-Site Tunnel & Verify SA',
                objectives: ['Establish IKEv2 Phase 1 & Phase 2 SAs between two PAN-OS firewalls and pass BGP/static traffic.'],
                steps: [
                  'Create `tunnel.10` in zone `VPN-S2S` and attach to `VR-MAIN`.',
                  'Configure IKEv2 Crypto Profile, IKE Gateway, IPsec Crypto Profile, and IPsec Tunnel with Tunnel Monitor enabled.',
                  'Add security policy `TRUST <-> VPN-S2S`, test ping across tunnel, and verify `show vpn flow name TUN-BRANCH1`.'
                ]
              },
              references: [
                { label: 'PAN-OS 11.2 IPsec Site-to-Site VPN Configuration', url: 'https://docs.paloaltonetworks.com/network-security/ipsec-vpn/administration/troubleshooting' },
                { label: 'GlobalProtect Administrator Guide', url: 'https://docs.paloaltonetworks.com/globalprotect' }
              ]
            },
            {
              id: 'day5-ha-bootcamp',
              title: 'Day 5: High Availability (Active/Passive) (3h)',
              level: 'Senior',
              studyTime: '3 hours',
              tags: ['Bootcamp', 'High Availability', 'HA1', 'HA2', 'Session Sync', 'Failover'],
              overview: 'Deploy and validate Active/Passive High Availability: HA1 control/config sync, HA2 dataplane session & IPsec SA synchronization, Link/Path Monitoring, Preemption hygiene, and live failover testing.',
              keyConcepts: [
                { term: 'HA1 (Control Link)', detail: 'Layer 3 link exchanging heartbeats, hello packets, configuration synchronization, and HA state machine messages (TCP/28769 & 28260). Always configure an HA1 Backup link (often MGT).' },
                { term: 'HA2 (Data Link)', detail: 'Layer 2 (EtherType `0x7261`) or IP/UDP link synchronizing active session tables, forwarding/ARP/MAC tables, and IPsec Security Associations (SAs) from Active to Passive.' },
                { term: 'Session Synchronization', detail: 'Keeps TCP/UDP flows alive across failover without dropping user sessions; Passive firewall holds mirrored state in its dataplane.' },
                { term: 'Link & Path Monitoring', detail: 'Triggers deterministic failover if critical dataplane interfaces go down (Link Monitoring) or upstream gateway/next-hop pings fail (Path Monitoring).' },
                { term: 'Preemption Best Practice', detail: 'Keep `Preemptive` **disabled** in production to prevent an unstable flapping unit from stealing back the Active role repeatedly before root-cause remediation.' }
              ],
              architectureDetails: [
                'Both HA peers MUST run the exact same hardware/VM model, exact PAN-OS major/minor/maintenance version, and identical dynamic Threat/App-ID content versions and active licenses.',
                'When failover occurs, the newly Active firewall immediately sends Gratuitous ARPs (GARPs) using the shared virtual MAC addresses (`00:1b:17:00:xx:yy`) so upstream switches update CAM tables within sub-seconds.',
                'Always enable `HA2 State Synchronization` and `HA2 Keepalive` (with action `log-only` or `split-datapath` depending on design) so silent HA2 cable failures do not leave the Passive peer with stale sessions.'
              ],
              cliConfigs: [
                {
                  title: 'Active/Passive HA Configuration & Failover Testing',
                  platform: 'PAN-OS CLI (Configure & Operational Mode)',
                  code: `configure
set deviceconfig high-availability enabled yes
set deviceconfig high-availability group group-id 10
set deviceconfig high-availability group mode active-passive
set deviceconfig high-availability group peer-ip 10.255.1.2
set deviceconfig high-availability group election-option device-priority 100
set deviceconfig high-availability group election-option preemptive no
set deviceconfig high-availability group state-synchronization enabled yes

set deviceconfig high-availability interface ha1 ip-address 10.255.1.1 netmask 255.255.255.252
set deviceconfig high-availability interface ha1-backup ip-address 10.250.1.10 netmask 255.255.255.0
set deviceconfig high-availability interface ha2 port ethernet1/8

commit
exit

# Verification & Controlled Failover
show high-availability all
show high-availability state
show high-availability state-synchronization
request high-availability state suspend   # Trigger graceful failover on Active`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'HA peers remain in `Non-functional` or `Config Sync: Out of Sync`.',
                  causes: [
                    'Mismatched PAN-OS software version or Threat/App-ID content version between peers.',
                    'HA1 backup missing or NTP clock skew causing certificate validation failure on HA1.'
                  ],
                  resolution: [
                    'Verify `show high-availability all` for exact mismatch reason.',
                    'Run `request high-availability sync-to-remote running-config` from Active once versions match.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why do production PAN-OS engineers disable Preemption in Active/Passive HA pairs?',
                  a: 'With Preemption enabled, a rebooted or flapping primary firewall will immediately reclaim the Active role as soon as it recovers—potentially causing a second traffic disruption or a failover loop if the underlying fault (e.g., intermittent optics) persists. Keeping Preemption disabled ensures a single clean failover and controlled manual failback during a maintenance window.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab 5: Configure A/P HA & Measure Session Failover',
                objectives: ['Verify HA1/HA2 sync, active session mirroring, and zero-drop SSH/ping failover.'],
                steps: [
                  'Pair FW-01 (priority 100) and FW-02 (priority 200) in Active/Passive HA with HA1, HA1-backup, and HA2.',
                  'Start a continuous SSH session and ping across the firewall; verify mirrored session on Passive (`show session all`).',
                  'Execute `request high-availability state suspend` on FW-01, verify GARP failover and uninterrupted SSH session.'
                ]
              },
              references: [
                { label: 'PAN-OS 11.2 Active/Passive HA Configuration', url: 'https://docs.paloaltonetworks.com/ngfw/administration/high-availability/set-up-activepassive-ha' }
              ]
            }
          ]
        },
        {
          id: 'bootcamp-days-6-7',
          name: 'Days 6–7: Centralized Management & Interview Capstone',
          summary: 'Panorama Device Groups/Templates, Strata Cloud Manager (SCM) transition, dataplane logs/pcaps, and full senior interview drill.',
          topics: [
            {
              id: 'day6-panorama-scm',
              title: 'Day 6: Panorama & Strata Cloud Manager (2h)',
              level: 'Senior',
              studyTime: '2 hours',
              tags: ['Bootcamp', 'Panorama', 'Strata Cloud Manager', 'Device Groups', 'Templates'],
              overview: 'Scale enterprise operations across dozens or thousands of NGFWs using Panorama (Device Groups, Templates, Template Stacks, Variables) and understand the modern 2026–2027 transition to Palo Alto Networks **Strata Cloud Manager (SCM)** for unified NGFW + Prisma SASE management.',
              keyConcepts: [
                { term: 'Device Groups (Policies & Objects)', detail: 'Hierarchical containers managing `Pre-Rules`, `Post-Rules`, Objects, and Security Profiles. Child DGs inherit from parent DGs (`Shared` -> `Region` -> `Site`).' },
                { term: 'Templates & Template Stacks', detail: 'Manage `Network` and `Device` tab configs (interfaces, zones, VRs, HA, syslog). Stacks combine multiple Templates with strict top-down priority; variables (`$wan-ip`) parameterize per-firewall values.' },
                { term: 'Policy Evaluation Order (Panorama)', detail: '1. Panorama Pre-Rules (top-down) -> 2. Local Firewall Rules -> 3. Panorama Post-Rules -> 4. Default Rules (`intrazone-default` / `interzone-default`).' },
                { term: 'Strata Cloud Manager (SCM)', detail: 'Cloud-native, AI-powered unified management plane replacing/coexisting with Panorama, providing unified policy across hardware/VM NGFWs (PAN-OS 11.2/12.1) and Prisma Access SASE, AIOps health monitoring, and Best Practice Assessment (BPA).' }
              ],
              architectureDetails: [
                'Panorama requires a two-step change workflow: `Commit to Panorama` saves changes to Panorama’s database, followed by `Push to Devices` (`Commit and Push`) to compile and send config bundles to managed firewalls.',
                'In Template Stacks, the **highest** Template in the stack list wins if two Templates define the exact same parameter (e.g., NTP server or interface MTU). Local firewall overrides take precedence over Template values—recognizable by the green/orange gear icon.',
                'In PAN-OS 11.2.8+ and 12.1.2+, Device Telemetry for Strata Cloud Manager is enabled by default on newly onboarded firewalls, enabling AI-driven predictive capacity alerts, automated software/content upgrade grouping rules, and unified SASE/NGFW policy posture.'
              ],
              cliConfigs: [
                {
                  title: 'Verify Panorama / SCM Connectivity & Push Status on Firewall',
                  platform: 'PAN-OS CLI (Operational Mode)',
                  code: `show panorama-status
show system setting panorama
request panorama-connectivity-check

# View pushed vs local configuration origin
show config pushed-shared-policy
show config merged
show jobs all`
                }
              ],
              comparisonTable: {
                title: 'Panorama vs Strata Cloud Manager (SCM) — 2026/2027 Operations',
                headers: ['Dimension', 'Panorama (On-Prem / VM)', 'Strata Cloud Manager (SCM SaaS)'],
                rows: [
                  ['Deployment Model', 'Dedicated appliance/VM managed by customer (HA + Log Collectors)', 'Cloud-native SaaS hosted by Palo Alto Networks'],
                  ['Managed Estate', 'Hardware PA-Series, VM-Series, CN-Series', 'Unified NGFWs (PAN-OS 11.2/12.1) + Prisma Access / SD-WAN'],
                  ['Policy Hierarchy', 'Shared -> Parent DG -> Child DG (Pre/Post Rules)', 'Folder Hierarchy + Snippets with unified SASE/NGFW security rules'],
                  ['Telemetry & AIOps', 'Requires separate Telemetry/AIOps integration', 'Built-in AIOps, Command Center, ADEM & automated BPA'],
                  ['Air-Gapped Support', 'Full support for air-gapped/classified networks', 'Requires outbound cloud connectivity to SCM tenant']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Firewall shows `Connected: No` to Panorama or configuration push fails.',
                  causes: [
                    'Expired Panorama device certificate or custom authentication key mismatch.',
                    'Template Stack has conflicting VR/Zone names referencing non-existent local interfaces.'
                  ],
                  resolution: [
                    'Check `show panorama-status` and `less mp-log ms.log`.',
                    'Ensure firewall MGT or Service Route allows TCP/3978 (Panorama) and TCP/28443 (Telemetry/SCM).'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'In Panorama, what is the exact evaluation order of Pre-Rules, Local Firewall Rules, and Post-Rules?',
                  a: 'Firewalls evaluate rules strictly from top to bottom in this order: 1) Shared/Parent/Child Device Group **Pre-Rules**, 2) **Local** firewall rules configured directly on the NGFW, 3) Child/Parent/Shared Device Group **Post-Rules**, and 4) **Default** intrazone/interzone rules. Global blocklists belong in Pre-Rules; shared catch-all logging/denies belong in Post-Rules.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab 6: Template Stack & Device Group Policy Inheritance',
                objectives: ['Build a modular Template Stack with variables and verify Pre/Post rule inheritance.'],
                steps: [
                  'Create a Base Template (DNS/NTP/Syslog) and Regional Template (Zone/VR) and combine them in a Template Stack.',
                  'Create a Parent Device Group (`CORP-GLOBAL`) with a `Pre-Rule` blocking known bad feeds and a Child DG (`BRANCH-NYC`) with local allow rules.',
                  'Commit to Panorama, Push to firewall, and verify merged policy order via `show config merged`.'
                ]
              },
              references: [
                { label: 'Strata Cloud Manager Documentation', url: 'https://docs.paloaltonetworks.com/strata-cloud-manager' },
                { label: 'Panorama Administrator Guide 11.2', url: 'https://docs.paloaltonetworks.com/panorama/getting-started/panorama-overview' }
              ]
            },
            {
              id: 'day7-troubleshooting-mock-interview',
              title: 'Day 7: Troubleshooting & English Mock Interview (3h)',
              level: 'Senior',
              studyTime: '3 hours',
              tags: ['Bootcamp', 'Troubleshooting', 'Packet Capture', 'Mock Interview', 'Session Browser'],
              overview: 'Synthesize everything from Days 1–6 in a capstone troubleshooting and English mock interview session: Traffic/System/Threat logs, Session Browser, Packet Captures (Receive/Firewall/Transmit/Drop stages), global dataplane counters, and timed verbal whiteboard explanations.',
              keyConcepts: [
                { term: '4-Stage Packet Capture', detail: 'PAN-OS dataplane captures packets at four stages: `receive` (wire ingress before processing), `firewall` (post-lookup/session processing), `transmit` (egress wire), and `drop` (exact dropped packet).' },
                { term: 'Global Dataplane Counters', detail: '`show counter global filter packet-filter yes delta yes` isolates hardware/software drops (e.g., `flow_policy_deny`, `flow_tcp_non_syn_drop`, `flow_nat_no_nat_ip`) strictly for your filtered test traffic.' },
                { term: 'Session Browser & `show session`', detail: 'Displays c2s (client-to-server) and s2c (server-to-client) 5-tuple flows, NAT translations, matched Security/NAT rule names, App-ID state, and offload flag.' },
                { term: 'Policy Simulation (`test` CLI)', detail: '`test security-policy-match`, `test nat-policy-match`, and `test routing fib-lookup` validate policy/routing logic immediately without generating live traffic.' }
              ],
              architectureDetails: [
                'Always run packet captures with a tight 5-tuple packet filter (`debug dataplane packet-diag set filter`) and clear counters/filters immediately afterward to avoid dataplane CPU overhead on high-throughput chassis.',
                'When a packet appears in `receive` and `drop` stages (never `transmit`), pair the capture with `delta yes` global counters—the counter incrementing by the exact packet count tells you the precise module that dropped the frame.',
                'For English Senior Network Security Engineer interviews, structure answers using the **CARL** framework (Context -> Architecture Mechanism -> Risk/Edge-Case -> Live CLI Verification Command).'
              ],
              cliConfigs: [
                {
                  title: 'End-to-End 4-Stage Packet Capture & Global Drop Counter Workflow',
                  platform: 'PAN-OS CLI (Operational Mode)',
                  code: `# 1. Clear old filters and set tight filter
debug dataplane packet-diag clear all
debug dataplane packet-diag set filter match source 10.10.1.50 destination 172.16.10.20 destination-port 443 protocol 6
debug dataplane packet-diag set filter on

# 2. Enable capture at all 4 stages
debug dataplane packet-diag set capture stage receive file rx.pcap
debug dataplane packet-diag set capture stage firewall file fw.pcap
debug dataplane packet-diag set capture stage transmit file tx.pcap
debug dataplane packet-diag set capture stage drop file drop.pcap
debug dataplane packet-diag set capture on

# 3. Reproduce issue & check delta counters matching the filter
show counter global filter packet-filter yes delta yes

# 4. Turn OFF capture immediately and inspect pcaps
debug dataplane packet-diag set capture off
debug dataplane packet-diag set filter off
view-pcap filter-pcap drop.pcap`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Traffic arrives on `receive` stage, shows `tcp_drop_packet` or `flow_tcp_non_syn_drop`, and never reaches `transmit`.',
                  causes: [
                    'Asymmetric routing: initial SYN went via another firewall/router, and SYN-ACK or PSH/ACK arrived at this firewall without an existing session.',
                    'Upstream switch/router ECMP hashing split forward and return paths across two independent firewalls.'
                  ],
                  resolution: [
                    'Fix asymmetric routing at the L3/ECMP topology level (or use Active/Active HA / BGP MED/AS-prepend symmetry).',
                    'Verify with `show session all filter source <ip>` and `show counter global filter packet-filter yes delta yes`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Walk me through your exact troubleshooting sequence when a user reports they cannot reach an internal HTTPS server behind a Palo Alto firewall.',
                  a: 'First, verify routing and policy expectations without touching live flows using `test routing fib-lookup`, `test nat-policy-match`, and `test security-policy-match`. Second, search Traffic Logs (`Monitor > Logs > Traffic`) or run `show session all filter destination <server-ip>` to see if a session is created, which rule it matched, and its `session-end-reason` (e.g., `policy-deny`, `tcp-rst-from-server`, `aged-out`). Third, if no log appears, enable a tight `debug dataplane packet-diag` filter across `receive`, `firewall`, `transmit`, and `drop` stages alongside `show counter global filter packet-filter yes delta yes` to pinpoint asymmetric routing, non-SYN drops, or decryption failures.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab 7: Break-Fix Drill & Timed Mock Interview',
                objectives: ['Diagnose three injected faults (bad DNAT zone, asymmetric drop, broken TLS) in under 20 minutes using CLI only.'],
                steps: [
                  'Use `test` commands and `show session` to identify why DNAT traffic hits `interzone-default`.',
                  'Use `debug dataplane packet-diag` and `show counter global` to prove a `flow_tcp_non_syn_drop` fault.',
                  'Deliver a 3-minute spoken English explanation of SP3 packet flow and NAT/Security policy order.'
                ]
              },
              references: [
                { label: 'Palo Alto Networks Packet Capture & Dataplane Diagnostics', url: 'https://knowledgebase.paloaltonetworks.com/KCSArticleDetail?id=kA10g000000ClVHCA0' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'panos-security-architecture',
      name: 'Deep-Dive Security Architecture & Decryption',
      icon: '🔬',
      summary: 'SP3 Single-Pass Parallel Processing packet flow, pre-NAT/post-NAT evaluation order, App-ID/User-ID/Content-ID pipelines, and SSL/TLS Decryption engineering.',
      subcategories: [
        {
          id: 'sp3-packet-flow-appid',
          name: 'SP3 Packet Flow, App-ID, User-ID & Content-ID',
          summary: 'Internal dataplane pipeline, Zone/NAT/Policy lookup sequence, and dynamic Layer 7 identity engines.',
          topics: [
            {
              id: 'sp3-packet-flow-eval-order',
              title: 'SP3 Architecture, Packet Flow & Policy Evaluation Order',
              level: 'Principal',
              studyTime: '2.5 hours',
              tags: ['SP3', 'Packet Flow', 'Slow Path', 'Fast Path', 'Pre-NAT', 'Post-NAT'],
              overview: 'Understand Palo Alto Networks Single-Pass Parallel Processing (SP3) architecture and the exact step-by-step packet lifecycle—especially how Security Policy evaluation interacts with NAT Policy evaluation (pre-NAT IP, pre-NAT Source Zone, post-NAT Destination Zone) and Interzone vs Intrazone defaults.',
              keyConcepts: [
                { term: 'Single-Pass Parallel Processing (SP3)', detail: 'Performs networking, policy lookup, App-ID, User-ID, and Content-ID (AV/IPS/URL/WildFire) in a single stream-based pass rather than chaining separate proxy daemons.' },
                { term: 'Slow Path (Session Setup)', detail: 'First packet of a new flow undergoes L2/L3 ingress parse, Route Lookup, Zone Protection, NAT Rule Evaluation, Security Policy Lookup, and Session Allocation.' },
                { term: 'Fast Path (Established Session)', detail: 'Subsequent packets match the existing session table entry directly, bypassing rule lookups and heading straight to App-ID/Content-ID/Encapsulation/Egress.' },
                { term: 'Pre-NAT IP / Post-NAT Zone Rule', detail: 'NAT rules are evaluated BEFORE Security Policy in Slow Path solely to discover the post-NAT destination zone; Security Policy still matches the **pre-NAT IP addresses**!' },
                { term: 'Interzone vs Intrazone Traffic', detail: 'Same-zone traffic hits `intrazone-default` (Action: Allow); cross-zone traffic hits `interzone-default` (Action: Deny). Explicit rules override both.' }
              ],
              architectureDetails: [
                'Exact Slow Path sequence: 1) Ingress Interface & L2/L3 Validation -> 2) Ingress Zone Protection / DoS -> 3) Route Lookup (determines egress interface & pre-NAT egress zone) -> 4) NAT Policy Evaluation (determines if Dest/Src NAT applies; if DNAT changes the destination IP, a second Route Lookup discovers the **post-NAT destination zone**) -> 5) Security Policy Lookup (matches Pre-NAT Src Zone, Post-NAT Dest Zone, Pre-NAT Src IP, Pre-NAT Dest IP) -> 6) Session Installation -> 7) App-ID / SSL Decrypt / Content-ID -> 8) Actual Packet Header Translation (NAT rewrite) occurs right before Egress L2 encapsulation.',
                'Because actual IP header translation happens at egress (step 8), packet captures at the `receive` stage show pre-NAT headers, while `transmit` stage shows post-NAT headers.',
                'Hardware offload (available on mid/high-end PA-Series FPGAs/ASICs) can offload established eligible flows once App-ID reaches a final steady state and no further L7 Content-ID inspection is required.'
              ],
              cliConfigs: [
                {
                  title: 'Verify Exact Policy & NAT Evaluation via CLI',
                  platform: 'PAN-OS CLI (Operational Mode)',
                  code: `# Simulate Route Lookup in Virtual Router
test routing fib-lookup virtual-router VR-MAIN ip 203.0.113.20

# Simulate NAT Policy Match
test nat-policy-match source 198.51.100.50 destination 203.0.113.20 destination-port 443 protocol 6 from UNTRUST to UNTRUST

# Simulate Security Policy Match (Note: uses PRE-NAT Dest IP and POST-NAT Dest Zone!)
test security-policy-match from UNTRUST to DMZ source 198.51.100.50 destination 203.0.113.20 destination-port 443 protocol 6 application ssl`
                }
              ],
              comparisonTable: {
                title: 'PAN-OS Packet Evaluation Matrix (NAT vs Security Policy)',
                headers: ['Policy Type', 'Source Zone', 'Destination Zone', 'Source IP', 'Destination IP'],
                rows: [
                  ['NAT Policy Rule', 'Pre-NAT Ingress Zone', 'Pre-NAT Egress Zone (from 1st Route Lookup)', 'Pre-NAT Source IP', 'Pre-NAT Destination IP'],
                  ['Security Policy Rule', 'Pre-NAT Source Zone', 'Post-NAT Destination Zone (from 2nd Route Lookup if DNAT)', 'Pre-NAT Source IP', 'Pre-NAT Destination IP'],
                  ['Egress Packet on Wire', 'N/A', 'Egress Zone Interface', 'Post-NAT Source IP (if SNAT)', 'Post-NAT Destination IP (if DNAT)']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Traffic hits `intrazone-default` unexpectedly when traversing two interfaces.',
                  causes: [
                    'Both interfaces were accidentally placed into the same Security Zone.',
                    'Intrazone traffic is allowed by default unless an explicit rule or overridden `intrazone-default` denies it.'
                  ],
                  resolution: [
                    'Verify zone bindings with `show interface logical` and separate distinct security tiers into separate zones.',
                    'Override `intrazone-default` to log or deny if strict microsegmentation is required.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Trace a packet through PAN-OS SP3 architecture when inbound Destination NAT is configured. Why does Security Policy use the pre-NAT IP and post-NAT zone?',
                  a: 'In Slow Path, PAN-OS performs an initial route lookup on the public VIP, matches the NAT Policy (`UNTRUST -> UNTRUST`), sees that DNAT translates the VIP to a private DMZ IP, and runs a second route lookup on the private IP to learn the **post-NAT destination zone (`DMZ`)**. Next, it evaluates the Security Policy using that **post-NAT zone (`DMZ`)** alongside the **pre-NAT IP** (because actual packet header rewriting hasn’t occurred yet—NAT rewrite happens at egress). This allows administrators to write clean zone-to-zone policies (`UNTRUST -> DMZ`) while referencing the external VIP.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Prove Slow Path vs Fast Path & NAT/Security Order',
                objectives: ['Use `test` commands and `show session id` to observe Pre-NAT vs Post-NAT fields.'],
                steps: [
                  'Run `test nat-policy-match` and `test security-policy-match` for an inbound DNAT flow.',
                  'Initiate a live HTTPS request and inspect `show session id <id>` showing both c2s (pre-NAT) and s2c (post-NAT) tuples.'
                ]
              },
              references: [
                { label: 'PAN-OS Packet Flow Sequence (Official TechDocs)', url: 'https://knowledgebase.paloaltonetworks.com/KCSArticleDetail?id=kA10g000000ClVHCA0' }
              ]
            },
            {
              id: 'appid-userid-contentid',
              title: 'App-ID, User-ID (LDAP/WMI/Syslog/CIE) & Content-ID',
              level: 'Senior',
              studyTime: '2.5 hours',
              tags: ['App-ID', 'User-ID', 'Content-ID', 'CIE', 'Syslog', 'WildFire'],
              overview: 'Master the three identity pillars of Palo Alto Networks NGFWs: App-ID (protocol/decoder/behavioral L7 classification), User-ID (mapping IP addresses to AD/Entra/Okta usernames across LDAP, WMI, Syslog, XML API, GlobalProtect, and Cloud Identity Engine), and Content-ID (stream-based threat prevention).',
              keyConcepts: [
                { term: 'App-ID Lifecycle', detail: 'Progresses from TCP handshake (`incomplete`) -> initial bytes (`insufficient-data` or `unknown-tcp`) -> base app (`ssl`/`web-browsing`) -> specific app (`ms-teams`, `github-base`).' },
                { term: 'User-ID Mapping Sources', detail: 'PAN-OS learns IP-to-User mappings via **Cloud Identity Engine (CIE)**, AD Domain Controller WMI/WinRM security log polling, Syslog listeners (ISE/ClearPass/NAC), GlobalProtect Agent, Captive Portal, or XML API.' },
                { term: 'Cloud Identity Engine (CIE)', detail: 'Modern 2026–2027 cloud service synchronizing users/groups from Entra ID (Azure AD), Okta, Ping, and on-prem AD seamlessly across NGFWs, Panorama, SCM, and Prisma Access without brittle WMI polling.' },
                { term: 'Content-ID Engine', detail: 'Uniform signature engine scanning decrypted/plaintext streams in real time for Antivirus, Anti-Spyware (C2/DNS Security), Vulnerability Protection (IPS), File Blocking, Data Filtering, and WildFire inline ML/sandbox.' }
              ],
              architectureDetails: [
                'WinRM (over HTTPS/HTTP) has largely replaced legacy DCOM/WMI polling on modern Windows Server 2019/2022/2025 Domain Controllers, while **Cloud Identity Engine (CIE)** is Palo Alto’s strategic standard for hybrid Entra ID / Okta environments.',
                'Always pair User-ID Group Mapping (`LDAP` or `CIE`) with strict timeout settings (`User Identification Timeout`, e.g., 45–60 min) and exclude service/jump-host subnets (`User-ID Ignore User List` or WMI client probing disabled) so multi-user RDS/Citrix servers don’t overwrite mappings constantly (use Terminal Services Agent there).',
                'In Security Policies, `incomplete` means TCP 3-way handshake never completed (often routing/firewall block upstream); `insufficient-data` means handshake completed but the session closed before enough L7 bytes arrived to classify.'
              ],
              cliConfigs: [
                {
                  title: 'Verify User-ID Mappings, Group Lists & App-ID Signatures',
                  platform: 'PAN-OS CLI (Operational Mode)',
                  code: `# Verify IP-to-User mappings and CIE/Agent status
show user ip-user-mapping all
show user ip-user-mapping ip 10.10.5.42
show user user-id-agent state all
show user group list
show user group name "cn=sec-admins,ou=groups,dc=corp,dc=local"

# Verify App-ID & Content-ID engine versions
show system info | match app-version
request content upgrade check`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Traffic logs show `unknown-tcp` or `insufficient-data` instead of expected App-ID.',
                  causes: [
                    '`incomplete`: SYN sent, no SYN-ACK received (routing or upstream block).',
                    '`insufficient-data`: Handshake succeeded, <2–3 data packets exchanged before FIN/RST.',
                    '`unknown-tcp`: Encrypted/proprietary custom protocol not matching any signature (often needs Custom App-ID or Decryption).'
                  ],
                  resolution: [
                    'Check whether TLS decryption is enabled for HTTPS-wrapped apps; without SSL decryption, proprietary apps inside TLS may show only `ssl`.',
                    'If an internal proprietary app consistently shows `unknown-tcp`, create a Custom Application Signature (`Objects > Applications`).'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'What is the difference between `incomplete`, `insufficient-data`, and `unknown-tcp` in PAN-OS Traffic Logs?',
                  a: '`incomplete` means the TCP 3-way handshake never finished (e.g., SYN sent, no SYN-ACK—routing/upstream block or port closed). `insufficient-data` means the handshake finished, but the connection ended before enough payload bytes arrived for App-ID classification. `unknown-tcp` means full data was exchanged on a TCP flow that matched zero built-in App-ID decoders or signatures.',
                  difficulty: 'Senior'
                },
                {
                  q: 'How do you handle User-ID on multi-user Citrix/RDS jump hosts vs modern Entra ID (cloud) users?',
                  a: 'Standard DC event-log User-ID maps one user per IP, so the last login overwrites previous users on a multi-session server. On RDS/Citrix hosts, deploy the **PAN-OS Terminal Services Agent**, which assigns unique source-port ranges per logged-in user. For cloud identities (Entra ID/Okta), use **Cloud Identity Engine (CIE)** to sync groups and map GlobalProtect/Prisma/SAML users cleanly.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: Configure Syslog User-ID Parsing & Terminal/CIE Validation',
                objectives: ['Ingest an external NAC/ISE syslog login event to populate IP-to-User mapping and enforce a user-based Security Policy.'],
                steps: [
                  'Configure a Syslog Parse Profile (`Device > User Identification > User Mapping > Palo Alto Networks User-ID Agent Setup > Syslog Filters`).',
                  'Inject a test syslog message mapping `10.10.5.42` to `corp\\jdoe` and confirm via `show user ip-user-mapping ip 10.10.5.42`.',
                  'Create a Security Rule permitting `corp\\sec-admins` only and verify allow/deny logs.'
                ]
              },
              references: [
                { label: 'PAN-OS 11.2 App-ID & User-ID Documentation', url: 'https://docs.paloaltonetworks.com/ngfw/administration/user-id' }
              ]
            }
          ]
        },
        {
          id: 'ssl-tls-decryption',
          name: 'SSL/TLS Decryption Engineering',
          summary: 'Forward Proxy, Inbound Inspection, PKI certificate architecture, Post-Quantum/TLS 1.3 handling, exclusions, and troubleshooting broken apps.',
          topics: [
            {
              id: 'ssl-tls-decryption-deep-dive',
              title: 'SSL/TLS Decryption: Forward Proxy, Inbound & Troubleshooting',
              level: 'Principal',
              studyTime: '3 hours',
              tags: ['SSL Decryption', 'Forward Proxy', 'Inbound Inspection', 'PKI', 'Certificate Pinning', 'TLS 1.3', 'PQC'],
              overview: 'Design and operate enterprise SSL/TLS Decryption without breaking business applications: SSL Forward Proxy (outbound inspection), SSL Inbound Inspection (protecting internal servers), Subordinate CA PKI trust, TLS 1.3 / Post-Quantum Cryptography (PQC) support in PAN-OS 11.2/12.1, No-Decrypt exclusions, and diagnosing certificate pinning.',
              keyConcepts: [
                { term: 'SSL Forward Proxy (Outbound)', detail: 'Firewall acts as a trusted MitM: terminates the client TLS handshake using an enterprise-trusted Subordinate CA (`Forward Trust`), connects to the origin server, validates the server cert, and re-signs dynamically. Uses `Forward Untrust` cert to trigger browser warnings when the upstream server cert is invalid/expired.' },
                { term: 'SSL Inbound Inspection', detail: 'Protects internal servers (DMZ/VIPs) by importing the server’s actual leaf certificate + private key onto the firewall so the firewall decrypts inbound client TLS and runs IPS/Threat inspection before forwarding.' },
                { term: 'Forward Trust vs Forward Untrust Certs', detail: '`Forward Trust` must be signed by your internal Enterprise Root CA and trusted by endpoints via GPO/MDM. `Forward Untrust` MUST be an untrusted self-signed CA so endpoints still warn users if the real internet site has an untrusted/revoked certificate!' },
                { term: 'Certificate Pinning & HSTS', detail: 'Native apps (banking, mobile apps, Windows Update, Zoom/Slack updaters, Python `pip`/`curl` with hardcoded CA bundles) reject MitM re-signed certs because they pin the exact server/issuer public key.' },
                { term: 'PAN-OS 12.1 TLS & PQC Readiness', detail: 'PAN-OS 11.2/12.1 introduces TLS 1.3 hardware-accelerated decryption enhancements and Post-Quantum Cryptography (PQC) visibility/control options in Decryption Profiles.' }
              ],
              architectureDetails: [
                'Always deploy two separate certificates for SSL Forward Proxy: 1) `FWD-TRUST-CA` (Subordinate CA issued by Enterprise PKI, pushed to OS & Firefox/Java/Python trust stores), and 2) `FWD-UNTRUST-CA` (self-signed CA on firewall, NEVER pushed to endpoints).',
                'Create an ordered Decryption Policy stack: Top rules = `No-Decrypt` for regulated URL categories (`health-and-medicine`, `financial-services`, `government`) + Palo Alto Predefined/Custom SSL Decryption Exclusion EDL (`panw-high-risk` vs pinned SaaS apps); Bottom rule = `Decrypt` (`SSL Forward Proxy`) for everything else.',
                'Never blindly disable decryption for an entire subnet when one app breaks—use `Monitor > Logs > Decryption` (available since PAN-OS 10.0+) to identify the exact SNI/FQDN failing with `cert-validation-failure` or `client-cert-requested` (mTLS) and add only that FQDN/Custom URL Category to `No-Decrypt`.'
              ],
              cliConfigs: [
                {
                  title: 'Decryption Policy, Exclusion Profile & CLI Diagnostics',
                  platform: 'PAN-OS CLI (Configure & Operational Mode)',
                  code: `configure
# Configure Decryption Profile enforcing TLS 1.2+ and blocking weak ciphers
set profiles decryption DEC-STRICT-PROFILE ssl-protocol-settings min-version tls1-2 max-version max
set profiles decryption DEC-STRICT-PROFILE ssl-forward-proxy block-expired-certificate yes
set profiles decryption DEC-STRICT-PROFILE ssl-forward-proxy block-untrusted-issuer yes
set profiles decryption DEC-STRICT-PROFILE ssl-forward-proxy block-unsupported-cipher yes

# Top No-Decrypt rule for Financial/Healthcare & Pinned Apps
set rulebase decryption rules NO-DECRYPT-SENSITIVE from TRUST to UNTRUST category [ financial-services health-and-medicine ] action no-decrypt
set rulebase decryption rules DECRYPT-OUTBOUND from TRUST to UNTRUST category any action decrypt type ssl-forward-proxy profile DEC-STRICT-PROFILE
commit
exit

# Live SSL Decryption Troubleshooting
show system setting ssl-decrypt setting
show system setting ssl-decrypt exclude-cache
show counter global filter category proxy delta yes
debug dataplane show ssl-decrypt memory`
                }
              ],
              comparisonTable: {
                title: 'SSL Forward Proxy vs SSL Inbound Inspection',
                headers: ['Attribute', 'SSL Forward Proxy', 'SSL Inbound Inspection'],
                rows: [
                  ['Traffic Direction', 'Internal users -> External Internet/SaaS', 'External/Internal clients -> Internal DMZ Servers'],
                  ['Certificates Needed', 'Enterprise Sub-CA (Forward Trust) + Self-Signed (Forward Untrust)', 'Copy of the Internal Server Leaf Cert + Private Key'],
                  ['Endpoint Trust Requirement', 'Endpoints MUST trust the Forward Trust Sub-CA', 'No extra client trust needed (firewall presents server’s real cert)'],
                  ['Main Failure Mode', 'Certificate pinning, mTLS client certs, missing Firefox/CLI CA store', 'Expired server cert not re-imported on firewall, PFS/ECDHE key mismatch']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'A specific desktop app or CLI tool (`git`, `python pip`, banking app) fails TLS handshake after enabling SSL Forward Proxy.',
                  causes: [
                    'Application uses its own bundled CA store (ignoring Windows/macOS system store) or enforces Certificate Pinning.',
                    'Remote server requests Mutual TLS (mTLS client certificate), which breaks when proxied.'
                  ],
                  resolution: [
                    'Inspect `Monitor > Logs > Decryption` and `show system setting ssl-decrypt exclude-cache`.',
                    'For internal developer CLI tools (`pip`, `node`, `git`), inject the Enterprise Root CA via `SSL_CERT_FILE` / `NODE_EXTRA_CA_CERTS`.',
                    'For true pinned apps or mTLS SaaS endpoints, add the exact SNI/FQDN to a `No-Decrypt` rule or SSL Exclusion List.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why do you need BOTH a Forward Trust certificate and a Forward Untrust certificate for SSL Forward Proxy?',
                  a: 'The firewall uses the **Forward Trust** certificate (signed by your Enterprise CA and trusted by client endpoints) only when the upstream server presents a valid, trusted certificate. If the upstream server presents an expired, self-signed, or revoked certificate, the firewall re-signs it with the **Forward Untrust** certificate (which endpoints intentionally do NOT trust) so the user’s browser still displays a security warning instead of silently trusting a compromised site.',
                  difficulty: 'Senior'
                },
                {
                  q: 'How do you troubleshoot an application that stops working when SSL Forward Proxy is enabled, without disabling decryption globally?',
                  a: 'First, check `Monitor > Logs > Decryption` for the client IP to see the exact failure reason (`unknown-ca`, `client-auth-req`, `unsupported-cipher`, or handshake reset immediately after ServerHello). Second, inspect `show counter global filter category proxy delta yes` and `show system setting ssl-decrypt exclude-cache`. Third, determine whether the app simply ignores the OS trust store (fixable by importing the Enterprise Root CA into the app’s store) or uses strict Certificate Pinning / mTLS (add only that specific FQDN/SNI to a top-level `No-Decrypt` policy).',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Deploy SSL Forward Proxy with Selective No-Decrypt',
                objectives: ['Generate Forward Trust/Untrust CAs, verify TLS 1.3 decryption in Traffic Logs, and exclude a pinned domain.'],
                steps: [
                  'Generate a Subordinate CA (`FWD-TRUST`) and self-signed CA (`FWD-UNTRUST`) under `Device > Certificate Management` and import `FWD-TRUST` into test client browser.',
                  'Create a Decryption Profile enforcing TLS 1.2+ and blocking expired/untrusted certs.',
                  'Add `NO-DECRYPT-SENSITIVE` above `DECRYPT-ALL` and verify `Decrypted: Yes` in `Monitor > Logs > Traffic`.'
                ]
              },
              references: [
                { label: 'PAN-OS 11.2 Decryption Guide', url: 'https://docs.paloaltonetworks.com/network-security/decryption/administration/decryption-overview' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'panos-networking-ha',
      name: 'Routing, NAT, VPN & High Availability Mastery',
      icon: '🌐',
      summary: 'Enterprise routing with Virtual Routers, BGP/OSPF/BFD, asymmetric routing prevention, advanced NAT topologies, Route-Based IPsec/GlobalProtect, and Active/Passive vs Active/Active HA.',
      subcategories: [
        {
          id: 'vr-routing-asymmetry',
          name: 'Virtual Routers, Dynamic Routing & Asymmetric Routing',
          summary: 'BGP/OSPF/BFD tuning, ECMP symmetric return, Policy-Based Forwarding, and resolving asymmetric flows.',
          topics: [
            {
              id: 'vr-bgp-ospf-asymmetric',
              title: 'Virtual Routers, BGP/OSPF/BFD & Asymmetric Routing',
              level: 'Principal',
              studyTime: '2.5 hours',
              tags: ['Virtual Router', 'BGP', 'OSPF', 'BFD', 'Asymmetric Routing', 'ECMP'],
              overview: 'Architect resilient dynamic routing on PAN-OS Virtual Routers (and PAN-OS 11+ Advanced Routing Engine Logical Routers) using BGP, OSPF, and BFD for sub-second failover, ECMP Symmetric Return, and identifying/eliminating asymmetric routing drops.',
              keyConcepts: [
                { term: 'Virtual Router vs Logical Router', detail: 'Classic Virtual Routers run per-VR routing processes; PAN-OS 11+ Advanced Routing Engine (ARE) introduces Logical Routers (FRR-based) with richer BGP/OSPF filtering, BFD scalability, and route-map parity.' },
                { term: 'BFD (Bidirectional Forwarding Detection)', detail: 'Provides sub-second (e.g., 3x 100ms = 300ms) link/path failure detection for BGP/OSPF/Static routes across L2 switches or WAN circuits where physical link stays up.' },
                { term: 'ECMP & Symmetric Return', detail: 'Allows up to 4 (or 8 on higher platforms) equal-cost paths; enabling `Symmetric Return` forces return packets back out the exact same MAC/interface they arrived on, preventing upstream asymmetric drops.' },
                { term: 'Asymmetric Routing Failure', detail: 'Occurs when forward SYN hits Firewall A (creating a session) and return SYN-ACK or data hits Firewall B (which has no session, dropping packets via `tcp-reject-non-syn` / `flow_tcp_non_syn_drop`).' }
              ],
              architectureDetails: [
                'By default, PAN-OS enforces strict stateful TCP inspection (`tcp-reject-non-syn = yes` and `asymmetric-path = drop`). Disabling `reject-non-syn` is NEVER a recommended fix—it degrades security and fails as soon as NAT or App-ID is required. Always fix the routing topology instead.',
                'When dual-homing to two ISPs or two core switches with BGP, use `AS-Path Prepending` + `Local Preference` (or `MED`) symmetrically so inbound and outbound traffic always traverse the same active firewall.',
                'Policy-Based Forwarding (PBF) overrides Virtual Router FIB lookups for traffic matching source/app/user criteria (e.g., guest Wi-Fi egressing secondary ISP) and supports `Monitor` next-hop health checks with `Symmetric Return`.'
              ],
              cliConfigs: [
                {
                  title: 'Configure BGP with BFD & ECMP Symmetric Return',
                  platform: 'PAN-OS CLI (Configure & Operational Mode)',
                  code: `configure
set network virtual-router VR-MAIN ecmp enable yes max-path 4 symmetric-return yes
set network profiles bfd-profile BFD-FAST min-tx-interval 100 min-rx-interval 100 multiplier 3

set network virtual-router VR-MAIN protocol bgp enable yes router-id 10.250.250.1 local-as 65100
set network virtual-router VR-MAIN protocol bgp peer-group CORE-PEERS peer CORE-SW1 peer-address ip 10.10.255.2
set network virtual-router VR-MAIN protocol bgp peer-group CORE-PEERS peer CORE-SW1 peer-as 65001
set network virtual-router VR-MAIN protocol bgp peer-group CORE-PEERS peer CORE-SW1 bfd profile BFD-FAST
commit
exit

show routing protocol bgp summary
show routing protocol bgp rib-out
show routing bfd active-profile`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'BGP session drops intermittently or takes 90–180 seconds to fail over.',
                  causes: [
                    'BFD not enabled or BFD timers too aggressive for software/VM dataplane jitter.',
                    'Default BGP hold-time (90s) waiting without link-down signal across intermediate L2 switch.'
                  ],
                  resolution: [
                    'Enable BFD (`100ms x 3` on hardware PA-Series, `300ms x 3` on VM-Series) and verify with `show routing bfd summary`.',
                    'Check BGP dampening and `show counter global filter category bfd`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why does asymmetric routing break a stateful firewall like PAN-OS, and why is disabling `reject-non-syn` a bad workaround?',
                  a: 'If SYN enters Firewall A and SYN-ACK returns through Firewall B, Firewall B has no matching session in its dataplane table and drops the non-SYN packet (`flow_tcp_non_syn_drop`) to block TCP state-evasion attacks. Even if you temporarily disable `tcp-reject-non-syn`, Firewall B still lacks the full TCP handshake options (Window Scaling), breaks Source/Destination NAT state, and breaks App-ID/SSL decryption because it only sees half the bidirectional stream. The real fix is symmetric L3 routing (BGP Local-Pref/AS-Prepend, OSPF cost, PBF Symmetric Return, or Active/Active HA3 forwarding).',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: BGP + BFD Failover & ECMP Symmetric Return',
                objectives: ['Observe sub-second BGP convergence with BFD and verify ECMP symmetric return.'],
                steps: [
                  'Establish eBGP peering between PAN-OS `VR-MAIN` and a core router with BFD `100ms x 3`.',
                  'Enable ECMP with `Symmetric Return` across two equal-cost uplinks.',
                  'Disconnect one uplink indirectly via intermediate switch port shutdown and measure convergence via `show routing bfd`.'
                ]
              },
              references: [
                { label: 'PAN-OS 11.2 Virtual Routers & Dynamic Routing', url: 'https://docs.paloaltonetworks.com/ngfw/networking/networking' }
              ]
            }
          ]
        },
        {
          id: 'advanced-nat-vpn-ha',
          name: 'Advanced NAT, IPsec/GlobalProtect & Active/Active HA',
          summary: 'Bidirectional/U-Turn NAT, Route-Based IPsec & GlobalProtect HIP, and A/P vs A/A HA split-brain prevention.',
          topics: [
            {
              id: 'advanced-nat-patterns',
              title: 'Advanced NAT: Bidirectional, U-Turn & Dual-ISP NAT',
              level: 'Senior',
              studyTime: '2 hours',
              tags: ['NAT', 'Bidirectional NAT', 'U-Turn NAT', 'Proxy ARP', 'DNS Rewrite'],
              overview: 'Master complex enterprise NAT architectures: Static 1:1 Bidirectional NAT (with careful security caveats), U-Turn NAT with DNS Rewrite vs Hairpin SNAT, and Multi-ISP Source NAT ordering.',
              keyConcepts: [
                { term: 'Bidirectional 1:1 Static NAT', detail: 'Automatically generates an implicit reverse SNAT rule alongside a Static DNAT rule. Warning: the auto-generated reverse rule matches `any` destination zone unless scoped properly—always verify `test nat-policy-match`!' },
                { term: 'U-Turn NAT vs Split-Horizon DNS', detail: 'Split-Horizon DNS returns the private IP internally (avoiding hairpinning); U-Turn NAT translates both Destination (Public VIP -> DMZ Private IP) and Source (Client IP -> Firewall DMZ IP) when internal clients cannot use Split DNS.' },
                { term: 'DNS Rewrite (DNAT Option)', detail: 'Modifies DNS A-record responses passing through the firewall from Public VIP to Private IP so internal clients connect directly to the DMZ server without U-Turn SNAT.' },
                { term: 'NAT Rule Ordering & Shadowing', detail: 'More specific rules (e.g., No-NAT for IPsec VPN or U-Turn NAT) MUST sit above broad catch-all `TRUST -> UNTRUST` DIPP SNAT rules.' }
              ],
              architectureDetails: [
                'Whenever you configure Static 1:1 NAT with Bidirectional checked, PAN-OS creates a hidden outbound SNAT rule for `Any -> Any` (or scoped destination zone). If that server also accesses an IPsec tunnel, a broad Bidirectional NAT rule can accidentally NAT VPN traffic unless a higher-priority `No-NAT` rule is placed above it.',
                'When using U-Turn NAT, translating the source IP to the firewall’s DMZ interface IP masks the true internal client IP from the DMZ web server logs—use `X-Forwarded-For` header insertion (on a load balancer) or Split-Horizon DNS if backend auditing requires original client IPs.'
              ],
              cliConfigs: [
                {
                  title: 'No-NAT Override for IPsec VPN + Static 1:1 NAT',
                  platform: 'PAN-OS CLI (Configure Mode)',
                  code: `configure
# Place No-NAT rule ABOVE outbound SNAT rules so VPN traffic stays un-NATted
set rulebase nat rules NO-NAT-IPSEC from TRUST to VPN-S2S source 10.10.0.0/16 destination 10.20.0.0/16
set rulebase nat rules NO-NAT-IPSEC source-translation none

# Static 1:1 NAT for DMZ Mail Relay (without blind bidirectional wildcard)
set rulebase nat rules SNAT-MAIL-OUT from DMZ to UNTRUST source 172.16.10.25 destination any source-translation static-ip translated-address 203.0.113.25
set rulebase nat rules DNAT-MAIL-IN from UNTRUST to UNTRUST source any destination 203.0.113.25 destination-translation translated-address 172.16.10.25
commit`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Traffic over an IPsec VPN fails to match remote Proxy IDs even though routes are correct.',
                  causes: [
                    'A broad `Dynamic IP and Port` or `Bidirectional` NAT rule translated the local subnet IP before entering the tunnel.'
                  ],
                  resolution: [
                    'Verify with `test nat-policy-match` for `from TRUST to VPN-S2S`; add an explicit `No-NAT` rule above other NAT rules or restrict outbound SNAT strictly to `to UNTRUST`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Explain U-Turn NAT in Palo Alto Networks and why both Destination AND Source NAT are required.',
                  a: 'When an internal TRUST user accesses an internal DMZ server via its Public VIP, the packet enters TRUST and routes toward UNTRUST. First, Destination NAT translates the Public VIP to the DMZ private IP (`172.16.10.20`). Without Source NAT, the DMZ server would see the internal client’s real IP (`192.168.10.50`) and reply directly or asymmetrically (or if on the same subnet, reply at Layer 2 bypassing the firewall, causing the client to drop a reply coming from `172.16.10.20` when it sent to `203.0.113.20`!). Adding Source NAT (translating source to the firewall’s DMZ interface IP) forces the DMZ server’s reply back through the firewall so PAN-OS un-NATs both headers symmetrically.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: Test U-Turn NAT & No-NAT Precedence',
                objectives: ['Demonstrate NAT shadowing with `No-NAT` vs `DIPP` and verify U-Turn bidirectional translation.'],
                steps: [
                  'Place a `No-NAT` rule below a broad DIPP rule, run `test nat-policy-match`, observe unwanted translation, then move `No-NAT` to the top.',
                  'Test U-Turn access from TRUST to DMZ VIP and inspect both c2s and s2c NAT translations in `show session all`.'
                ]
              },
              references: [
                { label: 'PAN-OS 11.2 NAT Policy & U-Turn NAT Guide', url: 'https://docs.paloaltonetworks.com/ngfw/networking/nat/nat-policy-rules' }
              ]
            },
            {
              id: 'ha-ap-vs-aa-split-brain',
              title: 'Active/Passive vs Active/Active HA & Split-Brain Prevention',
              level: 'Principal',
              studyTime: '2.5 hours',
              tags: ['HA', 'Active/Passive', 'Active/Active', 'HA1', 'HA2', 'HA3', 'Split-Brain'],
              overview: 'Compare Active/Passive and Active/Active High Availability architectures on PAN-OS, detailing HA1/HA2/HA3 links, virtual MACs vs floating IPs, asymmetric forwarding over HA3, and preventing/recovering from Split-Brain.',
              keyConcepts: [
                { term: 'Active/Passive HA', detail: 'One unit handles 100% of dataplane traffic while the Passive peer maintains synced config (HA1) and live session/IPsec SA state (HA2). Simple, deterministic, and Palo Alto’s recommended design for 95%+ of deployments.' },
                { term: 'Active/Active HA', detail: 'Both firewalls actively process sessions simultaneously using Virtual Addresses / ARP Load-Sharing or Floating IPs + L3 ECMP. Requires an **HA3 link** to forward packets between peers when session owner != packet receiver.' },
                { term: 'HA3 (Packet Forwarding Link)', detail: 'Layer 2 link (MAC-in-MAC encapsulation, EtherType `0x7262`) used exclusively in Active/Active HA to forward asymmetric packets from the receiving firewall to the Session Owner firewall.' },
                { term: 'Split-Brain Scenario', detail: 'Occurs when both HA1 and HA1-Backup links fail simultaneously—each firewall assumes the peer is dead and promotes itself to Active, causing duplicate IP/MAC conflicts across the network.' }
              ],
              architectureDetails: [
                'Active/Active HA does NOT double firewall throughput for L7 inspection—if a primary unit fails, the surviving unit must still carry 100% of production traffic (sizing rule: never run >45% CPU per unit in A/A). Use Active/Passive unless you specifically must handle asymmetric routing at the Layer 3 edge that cannot be fixed upstream.',
                'To eliminate Split-Brain: 1) Always deploy dedicated HA1 + separate HA1-Backup (e.g., MGT via an out-of-band switch), 2) Enable **Heartbeat Backup** on HA1, 3) Configure **HA2 Keepalive** (`Action: split-datapath` or `log-only`), and 4) Configure **Link Monitoring** (`Any` vs `All`) + **Path Monitoring**.'
              ],
              cliConfigs: [
                {
                  title: 'HA Split-Brain Diagnostics & Preemption / Priority Inspection',
                  platform: 'PAN-OS CLI (Operational Mode)',
                  code: `show high-availability all
show high-availability control-link statistics
show high-availability data-link statistics
show high-availability link-monitoring all
show high-availability path-monitoring all
less mp-log ha_agent.log`
                }
              ],
              comparisonTable: {
                title: 'PAN-OS Active/Passive vs Active/Active HA',
                headers: ['Feature', 'Active/Passive HA', 'Active/Active HA'],
                rows: [
                  ['Required HA Links', 'HA1 (+ HA1 Backup) + HA2', 'HA1 (+ HA1 Backup) + HA2 + HA3 (Packet Forwarding)'],
                  ['Traffic Processing', 'Active handles all traffic; Passive is hot standby', 'Both units forward traffic; Session Owner runs L7 inspection'],
                  ['Asymmetric Routing Tolerance', 'Drops asymmetric return if split across units', 'Tolerated via HA3 forwarding from non-owner to Session Owner'],
                  ['Operational Complexity', 'Low (Recommended Default)', 'High (Floating IPs, Device-ID 0/1 NAT pools, HA3 latency)'],
                  ['Throughput Scaling', 'Single chassis capacity (full failover headroom)', 'Shared capacity (still capped at 1 unit during failure!)']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Network outage with intermittent packet loss; both firewalls report `State: active`.',
                  causes: [
                    'Split-Brain: HA1 and HA1-Backup both lost connectivity while dataplane interfaces stayed up.',
                    'Both units claim identical Virtual MACs / Floating IPs, flapping upstream switch CAM tables.'
                  ],
                  resolution: [
                    'Immediately suspend one unit (`request high-availability state suspend`) via out-of-band console/MGT to restore single active ownership.',
                    'Restore physical HA1 + HA1-Backup redundancy on independent switches/transceivers and verify `show high-availability control-link statistics`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Explain the roles of HA1, HA2, and HA3 links in Palo Alto HA, and when would you actually choose Active/Active over Active/Passive?',
                  a: 'HA1 is the Layer 3 Control link for heartbeats, hello messages, and configuration synchronization. HA2 is the Data link (L2/UDP) synchronizing live sessions, ARP/routing tables, and IPsec SAs. HA3 exists only in Active/Active HA to forward asymmetric packets to the Session Owner firewall via MAC-in-MAC encapsulation. I recommend **Active/Passive** for almost all enterprises because it is simpler, avoids split-NAT/HA3 complexity, and guarantees one surviving box can handle 100% load. Only choose **Active/Active** when upstream L3 ECMP/BGP asymmetry across dual data-center edges cannot be resolved and both boxes must accept asymmetric return flows.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Simulate & Recover from HA1 Split-Brain Prevention',
                objectives: ['Verify Heartbeat Backup behavior when HA1 drops and test Link Monitoring failover.'],
                steps: [
                  'Configure A/P HA with HA1, HA1-Backup (MGT), and HA2 Keepalive.',
                  'Disable HA1 port and confirm `show high-availability all` keeps normal state via HA1-Backup without Split-Brain.',
                  'Re-enable HA1, unplug a monitored dataplane uplink, and verify deterministic failover.'
                ]
              },
              references: [
                { label: 'PAN-OS 11.2 High Availability Reference', url: 'https://docs.paloaltonetworks.com/ngfw/administration/high-availability' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'panos-troubleshooting-interview',
      name: 'Troubleshooting & Senior Interview Prep',
      icon: '🎯',
      summary: 'Production dataplane diagnostics (`test`, `show session`, `debug dataplane packet-diag`) and deep-dive answers to the top 9+ Senior PAN-OS Interview questions.',
      subcategories: [
        {
          id: 'cli-diagnostics-interview-qa',
          name: 'Dataplane CLI Playbook & Senior Interview Masterclass',
          summary: 'Master every critical CLI diagnostic command and ace real-world senior network security interviews.',
          topics: [
            {
              id: 'panos-cli-diagnostics-mastery',
              title: 'Dataplane CLI Mastery: Policy Test, Session Inspection & Packet-Diag',
              level: 'Senior',
              studyTime: '2 hours',
              tags: ['CLI', 'test security-policy-match', 'test nat-policy-match', 'show session', 'packet-diag'],
              overview: 'Rapidly isolate routing, NAT, policy, App-ID, and hardware drop faults on PAN-OS using the exact CLI diagnostic suite expected of a Senior Network Security Engineer.',
              keyConcepts: [
                { term: '`test security-policy-match`', detail: 'Evaluates candidate/running Security Policy for a hypothetical 6-tuple (`from`, `to`, `source`, `destination`, `protocol`, `destination-port`, `application`).' },
                { term: '`test nat-policy-match`', detail: 'Simulates NAT rule hit and displays exact translated source/destination IP and port.' },
                { term: '`show session all filter ...`', detail: 'Lists active dataplane sessions filtered by source/dest IP, port, zone, application, or rule name, returning Session IDs for deep inspection.' },
                { term: '`show session id <ID>`', detail: 'Displays full session state: c2s & s2c flows, ingress/egress interfaces, NAT flags, App-ID, decryption flag, Security Policy rule, and end-reason counters.' },
                { term: '`debug dataplane packet-diag`', detail: 'Captures live dataplane packets across `receive`, `firewall`, `transmit`, and `drop` stages while pairing with `show counter global filter packet-filter yes delta yes`.' }
              ],
              architectureDetails: [
                'Always pair `show counter global filter packet-filter yes delta yes` (run twice: once before test traffic to zero out delta, once immediately after) with `packet-diag` filters—otherwise global counters reflect total chassis traffic across all interfaces.',
                'When troubleshooting high dataplane CPU (`show running resource-monitor minute last 15`), check `show session info` for session utilization, CPS (connections per second), and top heavy sessions (`show session all filter min-kb 100000`).'
              ],
              cliConfigs: [
                {
                  title: 'Essential Senior PAN-OS Troubleshooting Command Reference',
                  platform: 'PAN-OS CLI (Operational Mode)',
                  code: `# 1. Policy & Routing Simulation
test routing fib-lookup virtual-router VR-MAIN ip 10.20.30.40
test nat-policy-match from TRUST to UNTRUST source 192.168.10.50 destination 8.8.8.8 destination-port 443 protocol 6
test security-policy-match from TRUST to UNTRUST source 192.168.10.50 destination 8.8.8.8 destination-port 443 protocol 6 application ssl

# 2. Live Session Inspection
show session info
show session all filter source 192.168.10.50 destination 8.8.8.8
show session id 48291
clear session id 48291

# 3. Dataplane Resource & Drop Counters
show running resource-monitor
show counter global filter packet-filter yes delta yes
show counter global filter severity drop delta yes`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Dataplane CPU spikes to 95%+ intermittently causing packet latency.',
                  causes: [
                    'Large elephant flows (backups/replication) undergoing L7/SSL inspection without hardware offload or QoS.',
                    'Log/packet-diag capture left enabled in production.'
                  ],
                  resolution: [
                    'Verify `debug dataplane packet-diag show setting`—disable any forgotten captures immediately.',
                    'Run `show running resource-monitor` and `show session all filter` to isolate top elephant flows.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How do `show counter global filter packet-filter yes delta yes` and `debug dataplane packet-diag` work together?',
                  a: 'First you configure a narrow 5-tuple packet filter under `debug dataplane packet-diag set filter`. Enabling `packet-filter yes` tells `show counter global` to count ONLY packets matching that filter, and `delta yes` shows the increment since the previous command execution. If you send 5 ping packets and see `flow_policy_deny` increment by 5 while the `drop` stage pcap captures those exact 5 ICMP packets, you have 100% mathematical proof of why and where the packet died.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: CLI-Only Fault Isolation Exercise',
                objectives: ['Diagnose a blocked flow using zero GUI clicks—only CLI `test`, `show session`, and `packet-diag`.'],
                steps: [
                  'Run `test routing fib-lookup`, `test nat-policy-match`, and `test security-policy-match` on a failing destination.',
                  'Capture a 5-second `packet-diag` trace and inspect `drop.pcap` via `view-pcap`.'
                ]
              },
              references: [
                { label: 'PAN-OS CLI Troubleshooting Reference', url: 'https://knowledgebase.paloaltonetworks.com/KCSArticleDetail?id=kA10g000000ClVHCA0' }
              ]
            },
            {
              id: 'panos-senior-interview-masterclass',
              title: 'Senior PAN-OS Interview Masterclass (9 Core Scenarios)',
              level: 'Principal',
              studyTime: '2.5 hours',
              tags: ['Interview Prep', 'SP3', 'NAT Order', 'App-ID', 'HA', 'Decryption', 'Panorama', 'SCM'],
              overview: 'Comprehensive model answers for the 9 highest-frequency Senior Palo Alto Networks Security Engineer interview scenarios—covering architecture, edge cases, CLI proof, and 2026–2027 operational best practices.',
              keyConcepts: [
                { term: 'SP3 Single-Pass Pipeline & NAT/Zone Timing', detail: 'SP3 inspects L7 App-ID, User-ID, and Content-ID in one parallel pass. Slow Path resolves **Pre-NAT Source/Destination IP** paired with the **Post-NAT Destination Zone** inside Security Policy evaluation.' },
                { term: 'App-ID Shift, Dependencies & Application Default', detail: 'Sessions open provisionally (`incomplete` / `insufficient-data`) then shift as payload arrives (`ssl` -> `web-browsing` -> `slack-base`). Enforcing `application-default` blocks non-standard port tunneling safely.' },
                { term: 'SSL Forward Proxy, HA Split-Brain & Panorama/SCM', detail: 'Dual-CA signing (Forward Trust + Untrust) preserves invalid-cert browser warnings. Active/Passive HA uses HA1 (control) + HA2 (session state), while Panorama Pre/Local/Post policies and Strata Cloud Manager standardize multi-firewall governance.' }
              ],
              architectureDetails: [
                'Interviewers at senior/principal tiers test depth beyond GUI checkboxes: expect follow-ups on packet rewrite timing, why App-ID shifts mid-session, how HA2 syncs IPsec SAs, and why SSL decryption fails on pinned apps.',
                'Demonstrate modern 2026–2027 awareness by referencing Cloud Identity Engine (CIE) over legacy WMI polling, IKEv2 Route-Based VPNs over legacy IKEv1/Policy VPNs, and Strata Cloud Manager (SCM) adoption alongside Panorama.'
              ],
              cliConfigs: [
                {
                  title: 'Quick Interview Verification Commands Cheat Sheet',
                  platform: 'PAN-OS CLI',
                  code: `test security-policy-match from UNTRUST to DMZ source 1.2.3.4 destination 203.0.113.20 destination-port 443 protocol 6
test nat-policy-match from TRUST to UNTRUST source 10.10.1.5 destination 203.0.113.20 destination-port 443 protocol 6
show session id <id>
show high-availability state
show vpn flow all
show system setting ssl-decrypt exclude-cache
show panorama-status`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Candidate struggles to explain why an allowed session drops mid-stream after App-ID shifts.',
                  causes: [
                    'Confusing 5-tuple stateful firewalling with dynamic L7 App-ID re-evaluation.'
                  ],
                  resolution: [
                    'Explain clearly: Initial SYN creates the session tentatively; once payload identifies `ssl` -> `slack-base`, PAN-OS re-evaluates the Security Policy table. If `slack-base` isn’t allowed (or violates `application-default`), the dataplane terminates the session immediately.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: '1. What makes Palo Alto’s SP3 architecture fundamentally different from legacy UTM firewalls?',
                  a: 'Legacy UTM appliances chain separate proxy/inspection daemons (firewall -> AV proxy -> IPS daemon -> URL filter), decrypting and reassembling packets multiple times with severe latency overhead. PAN-OS SP3 scans packets in a single stream-based pass using shared memory and uniform signature matching across App-ID, User-ID, and Content-ID simultaneously.',
                  difficulty: 'Senior'
                },
                {
                  q: '2. Why does a PAN-OS Security Policy match Pre-NAT IPs and Post-NAT Zones?',
                  a: 'In Slow Path, PAN-OS runs an initial route lookup, checks the NAT Policy, and if Destination NAT translates the destination IP, performs a second route lookup on the translated private IP solely to discover the **Post-NAT Destination Zone**. However, actual packet header translation happens at egress—so during Security Policy evaluation, the packet still carries its **Pre-NAT Source and Destination IPs**.',
                  difficulty: 'Principal'
                },
                {
                  q: '3. Explain the App-ID shift lifecycle and `incomplete` vs `insufficient-data` in Traffic Logs.',
                  a: 'PAN-OS permits the initial TCP handshake tentatively if any rule matches the 5-tuple, then inspects L7 bytes to refine App-ID (e.g., `incomplete` -> `insufficient-data` -> `ssl` -> `ms-teams`) and re-evaluates policy. `incomplete` means the TCP handshake never completed (no SYN-ACK); `insufficient-data` means the handshake finished but closed before enough L7 payload arrived to classify.',
                  difficulty: 'Senior'
                },
                {
                  q: '4. Why must SSL Forward Proxy use two distinct CAs (Forward Trust and Forward Untrust)?',
                  a: 'Forward Trust (signed by your Enterprise CA and trusted by endpoints) re-signs valid upstream server certs transparently. Forward Untrust (intentionally untrusted self-signed CA) re-signs invalid, expired, or untrusted upstream server certs so user browsers still display a security warning rather than blindly trusting a compromised endpoint.',
                  difficulty: 'Senior'
                },
                {
                  q: '5. How do you design U-Turn NAT when an internal client hits a DMZ server’s public IP?',
                  a: 'Apply BOTH Destination NAT (Public VIP -> DMZ Private IP) and Source NAT (Internal Client IP -> Firewall DMZ Interface IP) on the `TRUST -> UNTRUST` NAT rule. Without Source NAT, the DMZ server replies directly to the internal client IP (bypassing the firewall or arriving from the private IP while the client expects the public VIP), causing asymmetric session failure.',
                  difficulty: 'Senior'
                },
                {
                  q: '6. Compare Active/Passive vs Active/Active HA and how you prevent Split-Brain.',
                  a: 'Active/Passive uses HA1 (control/config) and HA2 (session/IPsec SA sync) with one active unit—simple, deterministic, and preferred. Active/Active adds HA3 (MAC-in-MAC packet forwarding) so either peer can forward asymmetric traffic to the Session Owner. Prevent Split-Brain by deploying dedicated HA1 + out-of-band HA1-Backup (Heartbeat Backup enabled), HA2 Keepalives, and disabling Preemption.',
                  difficulty: 'Principal'
                },
                {
                  q: '7. How do Panorama Device Groups, Templates, and Strata Cloud Manager (SCM) structure enterprise policy?',
                  a: 'Panorama separates Policies/Objects (Device Groups: Pre-Rules -> Local Rules -> Post-Rules -> Defaults) from Network/Device settings (Templates & Template Stacks, where highest template wins). Strata Cloud Manager (SCM) unifies NGFW (PAN-OS 11.2/12.1) and Prisma SASE management in SaaS with shared folders/snippets, automated upgrades, and built-in AIOps.',
                  difficulty: 'Senior'
                },
                {
                  q: '8. Why does asymmetric routing break PAN-OS, and how do you prove it in 60 seconds?',
                  a: 'PAN-OS requires bidirectional state (`flow_tcp_non_syn_drop` discards non-SYN packets lacking a session). Prove it in 60 seconds by setting a 5-tuple `debug dataplane packet-diag` filter, enabling `receive` and `drop` captures, and running `show counter global filter packet-filter yes delta yes` to observe `flow_tcp_non_syn_drop` incrementing.',
                  difficulty: 'Principal'
                },
                {
                  q: '9. How do you migrate a legacy Policy-Based IPsec VPN to a PAN-OS Route-Based IKEv2 VPN?',
                  a: 'Create a logical `tunnel.X` interface in a dedicated `VPN-S2S` zone bound to the Virtual Router, configure IKEv2 + IPsec crypto profiles (AES-256-GCM / SHA256 / DH19), enable NAT-T if behind NAT, place a `No-NAT` rule above outbound SNAT, and define explicit Proxy IDs in the IPsec Tunnel configuration matching the remote Policy-Based encryption domain (or `0.0.0.0/0` if migrating both sides to BGP over IPsec).',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: Full 30-Minute Mock Interview & Live CLI Defense',
                objectives: ['Answer all 9 scenarios concisely using CARL structure and demonstrate live CLI verification commands.'],
                steps: [
                  'Explain SP3 packet flow and NAT/Security evaluation order on a whiteboard diagram.',
                  'Demonstrate `test security-policy-match`, `test nat-policy-match`, `show session id`, and `packet-diag` drop isolation on a lab firewall.'
                ]
              },
              references: [
                { label: 'Palo Alto Networks TechDocs Portal', url: 'https://knowledgebase.paloaltonetworks.com/KCSArticleDetail?id=kA10g000000ClVHCA0' }
              ]
            }
          ]
        }
      ]
    }
  ]
});
