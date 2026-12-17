// Batch 1 Deep Palo Alto Networks Progression (PAN-OS 11.1 / 11.2 / 12.1)
// Appends 4 progressive engineering modules into existing window.LEARNING_HUB.vendors.find(v => v.id === 'palo-alto').
(() => {
  const pan = (window.LEARNING_HUB && window.LEARNING_HUB.vendors || []).find(v => v.id === 'palo-alto');
  if (!pan) return;

  const ensureSubcategory = (catId, subDef) => {
    const cat = pan.categories.find(c => c.id === catId);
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
  // 1. PAN-OS Policy Evaluation Order, Pre-NAT IP / Post-NAT Zone & NAT Progression
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-security-architecture',
    {
      id: 'policy-zone-nat-progression',
      name: 'Policy Evaluation, Zone Design & NAT Progression',
      summary: 'Intermediate-to-senior PAN-OS policy lookup order, Pre-NAT IP / Post-NAT Destination Zone semantics, and Source/Destination/Bidirectional/U-Turn NAT.'
    },
    {
      id: 'pan-policy-zone-nat-deep',
      title: 'PAN-OS Policy Evaluation Order, Pre-NAT IP / Post-NAT Zone & NAT Matrix',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Apply PAN-OS slowpath lookup sequencing cleanly (pre-NAT IP + post-NAT zone), design scoped DIPP/DNAT/Bidirectional/U-Turn NAT with hairpin SNAT, and verify exact match paths before commit.',
      tags: ['PAN-OS', 'Policy Order', 'Pre-NAT IP', 'Post-NAT Zone', 'Source NAT', 'Destination NAT', 'Bidirectional NAT', 'U-Turn NAT'],
      overview: 'Misreading the order in which PAN-OS evaluates routing, NAT policies, and Security Policies causes the majority of firewall publishing outages. During slowpath session setup, PAN-OS performs an initial route lookup, evaluates top-down NAT rules using pre-NAT addresses and zones, resolves the post-NAT Destination Zone if DNAT occurs, and then evaluates Security Policies against Pre-NAT IP addresses paired with the Post-NAT Destination Zone.',
      keyConcepts: [
        {
          term: 'PAN-OS Slowpath Packet Evaluation Sequence',
          detail: 'For the first packet of a new flow (SYN): (1) Ingress interface & Zone Protection / DoS check -> (2) PBF or Virtual Router FIB route lookup -> (3) NAT Policy top-down evaluation -> (4) Route re-lookup if Destination NAT changed the target IP to identify Post-NAT Destination Zone -> (5) Security Policy top-down evaluation -> (6) Session installation & App-ID/Content-ID -> (7) Actual IP/port NAT packet rewrite at egress.'
        },
        {
          term: 'Pre-NAT IP + Post-NAT Destination Zone Rule Semantics',
          detail: 'Security Policies inspect packets BEFORE packet-header translation occurs at egress, but AFTER PAN-OS determines which zone the translated packet will exit into. Therefore, an inbound web publishing rule uses Source IP = client public/any, Destination IP = Public VIP (Pre-NAT), Source Zone = UNTRUST, and Destination Zone = DMZ (Post-NAT).'
        },
        {
          term: 'Source NAT (DIPP vs Dynamic IP vs Static IP)',
          detail: 'DIPP (Dynamic IP and Port) translates many internal hosts onto one or more egress IPs with ephemeral port multiplexing. Dynamic IP maps 1:1 from a pool without port translation (useful for protocols sensitive to PAT). Static IP locks an exact 1:1 mapping for predictable outbound identity.'
        },
        {
          term: 'Destination NAT (Static vs Dynamic Load-Balanced)',
          detail: 'Static DNAT translates a public VIP (and optional port) to an internal server. Dynamic IP DNAT distributes inbound flows across an address pool using round-robin or session-distribution hash for lightweight server pools.'
        },
        {
          term: 'Bi-Directional Static NAT vs Scoped Unidirectional Rules',
          detail: 'Checking Bi-Directional on a 1:1 Static NAT rule auto-generates an implicit reverse SNAT rule whose destination zone is effectively `any`. Unless a higher-priority No-NAT rule precedes it, traffic destined for IPsec VPN tunnels or secondary DMZs gets unexpectedly translated. Explicitly writing separate scoped DNAT and SNAT rules prevents implicit zone leakage.'
        },
        {
          term: 'U-Turn NAT (Hairpinning) vs DNS Rewrite',
          detail: 'When internal TRUST clients resolve an internal DMZ server FQDN to its Public VIP (203.0.113.50), the packet routes TRUST -> UNTRUST. U-Turn NAT applies BOTH DNAT (VIP -> 172.16.20.50) and SNAT (client IP -> firewall DMZ IP) so the DMZ server replies back through the firewall instead of asymmetrically or at L2. Split-Horizon DNS or NAT DNS Rewrite avoids hairpin SNAT and preserves client source IP.'
        }
      ],
      architectureDetails: [
        'NAT Rule Zone Selection Trap: Both Source NAT and Destination NAT policies match the PRE-NAT Source Zone and PRE-NAT Destination Zone derived from the initial route lookup! For an internet client hitting Public VIP 203.0.113.50 (routed on UNTRUST), the NAT policy must specify `from UNTRUST to UNTRUST` even though the translated server sits in `DMZ`. Only the Security Policy specifies `from UNTRUST to DMZ`.',
        'Proxy ARP Requirement for Non-Interface VIPs: When a Public VIP (e.g., 203.0.113.50/32) is on the connected ISP subnet of ethernet1/2 (203.0.113.2/24) rather than the interface primary IP itself, PAN-OS automatically answers ARP for the VIP once the NAT rule is committed—provided the VIP falls within the connected interface subnet or an upstream static route points to the firewall.',
        'Precondition Before Any Production NAT Edit: Save a named XML configuration snapshot (`save config to pre-nat-progression.xml`), verify that no existing NAT pool overlaps connected interface IPs (`show running ippool`), and dry-run both `test nat-policy-match` and `test security-policy-match` on the target tuple before committing.',
        'Operational Risk Warning: Reordering a catch-all DIPP SNAT rule above a specific `No-NAT` (IPsec VPN) or `U-Turn` rule, or enabling `bi-directional yes` on a production VIP without an upper `No-NAT` rule, immediately breaks VPN traffic selectors and outbound partner allow-lists. Note also that PAN-OS NAT changes apply to NEW sessions; existing active sessions retain their original NAT tuple until cleared or expired.',
        'Deterministic Rollback Procedure: (1) Load the pre-change XML snapshot (`load config from pre-nat-progression.xml`) or move/disable only the newly inserted NAT/Security rule; (2) Execute `commit`; (3) Verify expected policy hits with `test nat-policy-match` and `test security-policy-match`; (4) If stale translated sessions linger in the session table for the affected VIP, selectively clear only the impacted destination/source (`clear session all filter destination 203.0.113.50`) after confirming impact.'
      ],
      cliConfigs: [
        {
          title: 'Explicit Scoped DNAT, Outbound SNAT, No-NAT Precedence & U-Turn NAT',
          platform: 'PAN-OS 11.1 / 11.2 / 12.1 (Configure Mode)',
          code: `configure
set address OBJ-DMZ-APP-PRIV ip-netmask 172.16.20.50/32
set address OBJ-DMZ-APP-PUB ip-netmask 203.0.113.50/32
set address OBJ-CORP-NET ip-netmask 10.10.0.0/16
set address OBJ-BRANCH-VPN ip-netmask 10.20.0.0/16

# Rule 1 (Top Priority): Explicit No-NAT for site-to-site IPsec VPN traffic
set rulebase nat rules NO-NAT-VPN from TRUST
set rulebase nat rules NO-NAT-VPN to VPN-S2S
set rulebase nat rules NO-NAT-VPN source OBJ-CORP-NET
set rulebase nat rules NO-NAT-VPN destination OBJ-BRANCH-VPN
set rulebase nat rules NO-NAT-VPN source-translation none

# Rule 2: U-Turn NAT (TRUST -> UNTRUST VIP -> DMZ Server + SNAT on DMZ egress)
set rulebase nat rules NAT-UTURN-APP from TRUST
set rulebase nat rules NAT-UTURN-APP to UNTRUST
set rulebase nat rules NAT-UTURN-APP source OBJ-CORP-NET
set rulebase nat rules NAT-UTURN-APP destination OBJ-DMZ-APP-PUB
set rulebase nat rules NAT-UTURN-APP destination-translation translated-address OBJ-DMZ-APP-PRIV
set rulebase nat rules NAT-UTURN-APP source-translation dynamic-ip-and-port interface-address interface ethernet1/3

# Rule 3: Inbound Destination NAT (UNTRUST -> UNTRUST VIP -> DMZ Server)
set rulebase nat rules DNAT-INBOUND-APP from UNTRUST
set rulebase nat rules DNAT-INBOUND-APP to UNTRUST
set rulebase nat rules DNAT-INBOUND-APP source any
set rulebase nat rules DNAT-INBOUND-APP destination OBJ-DMZ-APP-PUB
set rulebase nat rules DNAT-INBOUND-APP destination-translation translated-address OBJ-DMZ-APP-PRIV

# Rule 4: Scoped Outbound 1:1 SNAT for DMZ server (replaces unsafe bidirectional checkbox)
set rulebase nat rules SNAT-OUTBOUND-APP from DMZ
set rulebase nat rules SNAT-OUTBOUND-APP to UNTRUST
set rulebase nat rules SNAT-OUTBOUND-APP source OBJ-DMZ-APP-PRIV
set rulebase nat rules SNAT-OUTBOUND-APP destination any
set rulebase nat rules SNAT-OUTBOUND-APP source-translation static-ip translated-address OBJ-DMZ-APP-PUB

# Security Policy: Pre-NAT Destination IP (203.0.113.50) + Post-NAT Destination Zone (DMZ)
set rulebase security rules ALLOW-INBOUND-APP from UNTRUST
set rulebase security rules ALLOW-INBOUND-APP to DMZ
set rulebase security rules ALLOW-INBOUND-APP source any
set rulebase security rules ALLOW-INBOUND-APP destination OBJ-DMZ-APP-PUB
set rulebase security rules ALLOW-INBOUND-APP application [ ssl web-browsing ]
set rulebase security rules ALLOW-INBOUND-APP service application-default
set rulebase security rules ALLOW-INBOUND-APP action allow
set rulebase security rules ALLOW-INBOUND-APP log-end yes

set rulebase security rules ALLOW-UTURN-APP from TRUST
set rulebase security rules ALLOW-UTURN-APP to DMZ
set rulebase security rules ALLOW-UTURN-APP source OBJ-CORP-NET
set rulebase security rules ALLOW-UTURN-APP destination OBJ-DMZ-APP-PUB
set rulebase security rules ALLOW-UTURN-APP application [ ssl web-browsing ]
set rulebase security rules ALLOW-UTURN-APP service application-default
set rulebase security rules ALLOW-UTURN-APP action allow
set rulebase security rules ALLOW-UTURN-APP log-end yes

commit validate
commit`
        },
        {
          title: 'Policy Match Verification & Live NAT Session Inspection',
          platform: 'PAN-OS Operational CLI (Read-Only)',
          code: `# Verify NAT evaluation order and Security Policy match before and after cutover
test nat-policy-match from UNTRUST to UNTRUST source 198.51.100.45 destination 203.0.113.50 protocol 6 destination-port 443
test security-policy-match from UNTRUST to DMZ source 198.51.100.45 destination 203.0.113.50 protocol 6 destination-port 443

# Verify U-Turn NAT match for internal client
test nat-policy-match from TRUST to UNTRUST source 10.10.5.25 destination 203.0.113.50 protocol 6 destination-port 443
test security-policy-match from TRUST to DMZ source 10.10.5.25 destination 203.0.113.50 protocol 6 destination-port 443

# Inspect active NAT rule hit counts and live translated c2s/s2c session flows
show running nat-policy
show session all filter destination 203.0.113.50`
        }
      ],
      expected: 'Simulated evidence (no live appliance executed): `test nat-policy-match` for 198.51.100.45 -> 203.0.113.50 hits rule `DNAT-INBOUND-APP` translating dst to 172.16.20.50. `test security-policy-match` from UNTRUST to DMZ matches `ALLOW-INBOUND-APP`. For internal client 10.10.5.25, `test nat-policy-match` hits `NAT-UTURN-APP` (c2s dst -> 172.16.20.50, src -> ethernet1/3 DMZ IP), and `show session all filter destination 203.0.113.50` displays matching c2s/s2c translation tuples with state `ACTIVE`.',
      comparisonTable: {
        title: 'PAN-OS NAT & Policy Matching Matrix',
        headers: ['NAT Pattern', 'NAT Rule Zones (From -> To)', 'Security Rule Zones (From -> To)', 'Security Rule Dst IP', 'Primary Pitfall'],
        rows: [
          ['Outbound DIPP SNAT', 'TRUST -> UNTRUST', 'TRUST -> UNTRUST', 'Public Internet / Any', 'Placed above No-NAT breaks VPN traffic'],
          ['Inbound Static DNAT', 'UNTRUST -> UNTRUST', 'UNTRUST -> DMZ', 'Pre-NAT Public VIP', 'Using Post-NAT DMZ IP or UNTRUST dst zone in Security rule'],
          ['Bi-Directional 1:1 NAT', 'UNTRUST -> UNTRUST (explicit) + implicit Any', 'UNTRUST -> DMZ & DMZ -> UNTRUST', 'Pre-NAT VIP (in) / Private IP (out)', 'Implicit reverse SNAT applies to VPN/DMZ zones unless blocked by No-NAT'],
          ['U-Turn NAT (Hairpin)', 'TRUST -> UNTRUST', 'TRUST -> DMZ', 'Pre-NAT Public VIP', 'Omitting SNAT causes DMZ server to reply directly to TRUST IP (asymmetric drop)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'External users cannot reach published DMZ VIP; `test nat-policy-match` matches DNAT, but Traffic Logs show `interzone-default` deny or zero session hits.',
          causes: [
            'Security Policy used the translated private IP (172.16.20.50) instead of the pre-NAT Public VIP (203.0.113.50), or used `UNTRUST` as destination zone instead of `DMZ`.',
            'If zero hits appear even in `interzone-default`, upstream ISP router lacks ARP/route for the VIP or Proxy ARP failed because the VIP is outside the UNTRUST connected subnet.'
          ],
          resolution: [
            'Run `test security-policy-match from UNTRUST to DMZ source 198.51.100.45 destination 203.0.113.50 protocol 6 destination-port 443` and fix the rule to use Pre-NAT IP and Post-NAT Zone.',
            'Confirm VIP ARP resolution on the upstream router and verify `show counter global filter delta yes` for `flow_policy_deny` vs `flow_arp_pkt_dropped`.'
          ]
        },
        {
          symptom: 'Internal TRUST users time out connecting to the DMZ server via its public FQDN while external internet users succeed.',
          causes: [
            'U-Turn NAT rule only configured `destination-translation` without `source-translation`, causing the DMZ server to send SYN-ACK directly to the TRUST client (which rejects a reply from 172.16.20.50 when it sent SYN to 203.0.113.50).',
            'Security Policy omitted `from TRUST to DMZ` allowing `OBJ-DMZ-APP-PUB`.'
          ],
          resolution: [
            'Add `source-translation dynamic-ip-and-port interface-address` (DMZ interface) to `NAT-UTURN-APP` and verify `ALLOW-UTURN-APP` permits `TRUST -> DMZ` for the Public VIP.',
            'Alternatively, implement Split-Horizon DNS returning 172.16.20.50 internally so traffic goes `TRUST -> DMZ` directly without NAT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Walk through the exact PAN-OS evaluation order from packet ingress to egress when an external client hits a DNAT VIP.',
          a: 'On the first packet (SYN), PAN-OS parses L2-L4 headers, checks Zone Protection/DoS profiles, performs a Virtual Router route lookup (determining the pre-NAT destination zone is UNTRUST), evaluates NAT policies top-down to match the DNAT rule, performs a second route lookup on the translated DMZ IP to resolve the Post-NAT Destination Zone (DMZ), evaluates Security Policy top-down using Pre-NAT Source/Destination IP + Pre-NAT Source Zone + Post-NAT Destination Zone (DMZ), installs the session, and rewrites the packet destination IP at egress.',
          difficulty: 'Senior'
        },
        {
          q: 'Why is checking the "Bi-Directional" option on a 1:1 Static NAT rule dangerous in multi-zone or VPN topologies?',
          a: 'Checking Bi-Directional auto-generates an implicit reverse Source NAT rule matching `from <DstZone> to any` (broad destination scope). If that server initiates traffic over an IPsec VPN tunnel or to an internal management zone, the implicit reverse rule translates its source IP to the public VIP unless a more specific No-NAT rule is positioned higher in the NAT rulebase. Writing two explicit unidirectional NAT rules scoped strictly to UNTRUST eliminates that risk.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare U-Turn NAT with DNS Rewrite and Split-Horizon DNS for internal clients accessing a DMZ service by public FQDN.',
          a: 'U-Turn NAT works without changing DNS servers by applying both DNAT and SNAT on the firewall, but it hairpins traffic through UNTRUST route lookup and masks the client IP behind the firewall DMZ interface IP in server logs. Split-Horizon DNS resolves the FQDN directly to the private IP internally (zero NAT, true client IP visible in DMZ logs). DNS Rewrite rewrites A-records inside DNS responses crossing the firewall, achieving direct private routing when Split-Horizon DNS cannot be modified.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Pre-NAT / Post-NAT Policy Matrix & Hairpin Symmetry',
        objectives: [
          'Verify PAN-OS NAT vs Security Policy zone and IP requirements using `test nat-policy-match` and `test security-policy-match`.',
          'Prove asymmetric failure when U-Turn SNAT is omitted vs symmetric flow when U-Turn SNAT is enabled.'
        ],
        steps: [
          'In an isolated PAN-OS lab topology (TRUST 10.10.0.0/16, UNTRUST 203.0.113.0/24, DMZ 172.16.20.0/24), save `baseline.xml` first.',
          'Configure `DNAT-INBOUND-APP` (`UNTRUST -> UNTRUST`) and `ALLOW-INBOUND-APP` (`UNTRUST -> DMZ` matching pre-NAT VIP 203.0.113.50). Test with `test nat-policy-match` and `test security-policy-match`.',
          'Configure `NAT-UTURN-APP` first WITHOUT `source-translation`, observe asymmetric SYN/SYN-ACK mismatch on a lab packet capture, then add DMZ interface DIPP `source-translation` and verify bidirectional session completion.',
          'Verify rollback by loading `baseline.xml` and committing.'
        ]
      },
      references: [
        {
          label: 'Palo Alto Networks KB: Packet Flow Sequence in PAN-OS',
          url: 'https://knowledgebase.paloaltonetworks.com/KCSArticleDetail?id=kA10g000000ClVHCA0'
        },
        {
          label: 'PAN-OS NAT Policy Rules Documentation',
          url: 'https://docs.paloaltonetworks.com/ngfw/networking/nat/nat-policy-rules'
        },
        {
          label: 'PAN-OS Source & Destination NAT Configuration Reference',
          url: 'https://docs.paloaltonetworks.com/ngfw/networking/nat/destination-nat'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 2. Security Profile Groups, Threat Prevention, DNS Security & WildFire
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-security-architecture',
    {
      id: 'threat-dns-wildfire',
      name: 'Security Profile Groups, DNS Security & WildFire',
      summary: 'Content-ID profile architecture, Threat Prevention actions, DNS Security sinkholing, WildFire verdicts, and strict false-positive exception governance.'
    },
    {
      id: 'pan-wildfire-dns-security',
      title: 'Security Profile Groups, Threat Prevention, DNS Security Sinkholing & WildFire Triage',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Standardize Security Profile Groups across interzone rules, enforce internal DNS sinkhole attribution ahead of external NAT resolvers, and govern Threat/WildFire exceptions safely with strict scope.',
      tags: ['Security Profile Group', 'Threat Prevention', 'DNS Security', 'Sinkhole', 'WildFire', 'False Positive', 'Content-ID'],
      overview: 'An Allow Security Policy without an attached Security Profile Group operates as a legacy Layer 4 stateful filter blind to exploits, malware payloads, and C2 beacons. Enterprise PAN-OS architectures standardize Security Profile Groups across zones, combine Threat Prevention with cloud DNS Security sinkholing to catch compromised internal hosts behind NAT/AD resolvers, and govern WildFire verdicts through a strict, scoped false-positive exception workflow.',
      keyConcepts: [
        {
          term: 'Security Profile Groups (SPG)',
          detail: 'Reusable bundles attaching Antivirus, Anti-Spyware, Vulnerability Protection, URL Filtering, File Blocking, WildFire Analysis, and Data Filtering to Security rules in one reference—eliminating per-rule configuration drift.'
        },
        {
          term: 'Threat Prevention Actions (Reset-Both vs Drop vs Alert)',
          detail: 'Vulnerability Protection and Anti-Spyware profiles map threat severities (Critical, High, Medium, Low, Informational) to actions. `reset-both` immediately tears down TCP client and server sockets (preventing browser/app hang retries); `drop` silently drops UDP/non-TCP packets; `alert` logs only for baseline observation.'
        },
        {
          term: 'DNS Security & Sinkhole Architecture',
          detail: 'Evaluated inside the Anti-Spyware profile, Palo Alto DNS Security uses inline cloud analytics to detect DGA, DNS tunneling, and newly registered C2 domains. Setting the action to `sinkhole` returns a forged sinkhole IP (e.g., internal RFC 5737/1918 trap IP like 192.0.2.254) instead of the malicious C2 IP.'
        },
        {
          term: 'Identifying Infected Hosts Behind Internal DNS Resolvers',
          detail: 'When internal endpoints query an internal AD/Infoblox DNS server, the firewall only sees the DNS server IP on outbound UDP/53 queries. Sinkholing forces the infected client itself to initiate a TCP/443 or HTTP session to the sinkhole IP—exposing the true infected endpoint IP in Traffic/Threat logs when a dedicated Sinkhole Security Policy intercepts that destination.'
        },
        {
          term: 'WildFire Verdicts & Inline ML',
          detail: 'Files crossing matching rules forward to Advanced WildFire (cloud or WF-500 appliance) for dynamic sandboxing and inline ML classification (`benign`, `grayware`, `malware`, `phishing`). Note that TLS-encrypted payloads require Forward Proxy / Inbound SSL Decryption for WildFire and Threat Prevention to inspect file bytes.'
        },
        {
          term: 'Strict False-Positive Exception Workflow',
          detail: 'Never disable an entire Antivirus, Vulnerability, or Anti-Spyware profile for a reported block. Instead: validate the Threat ID/SHA-256 and packet capture -> add a scoped Threat Exception (exact Threat ID + specific Source/Destination IPs + `alert` action + ticket expiry) -> submit a verdict/signature dispute to Palo Alto -> remove the exception once resolved.'
        }
      ],
      architectureDetails: [
        'DNS Sinkhole Placement & Policy Trap: Configure a custom non-routable sinkhole IP (e.g., 192.0.2.254 or 10.255.255.254) in Anti-Spyware DNS Security instead of relying solely on default external sinkhole IPs if your internal DNS clients have no direct route, OR ensure traffic toward the sinkhole IP crosses the firewall so a top-priority Security rule (`DENY-LOG-DNS-SINKHOLE`, destination = sinkhole IP, action = deny/drop, log-start/end = yes) catches and logs the infected internal client IP.',
        'Pre-Enforcement Staging Rule: Before switching a new Security Profile Group from `alert` to `reset-both` on legacy production segments, run a 7-to-14-day `monitor/alert` baseline using Policy Optimizer and Threat Logs to verify zero false-positive hits against custom ERP/OT applications.',
        'Precondition Before Modifying Profiles: Save a pre-change XML snapshot (`save config to pre-spg-change.xml`), verify active Threat Prevention, DNS Security, and WildFire licenses (`request license info`), and confirm Apps & Threats + Antivirus dynamic content schedules are synchronized (`request content upgrade check`).',
        'Operational Risk Warning: Switching Critical/High Vulnerability Protection or File Blocking rules straight to `block`/`reset-both` without a prior `alert` audit—or broadly exempting `0.0.0.0/0` in Threat Exceptions—either breaks legitimate business software updates or opens an unmonitored blind spot across the entire enterprise.',
        'Deterministic Rollback Procedure: (1) If a newly added Threat Prevention or File Blocking profile disrupts critical business traffic, do NOT delete the whole Security Profile Group; revert ONLY the impacted rule profile assignment (`set rulebase security rules <RULE> profile-setting ...`) or set the specific confirmed Threat ID exception to `alert` scoped solely to the affected server IP; (2) Commit and verify session recovery (`show log threat direction equal backward`); (3) To perform a full rollback, execute `load config from pre-spg-change.xml` and `commit`.'
      ],
      cliConfigs: [
        {
          title: 'Hardened Security Profile Group with DNS Sinkhole & Scoped Threat Exception',
          platform: 'PAN-OS 11.1 / 11.2 / 12.1 (Configure Mode)',
          code: `configure
# 1. Anti-Spyware profile with DNS Security Sinkhole (custom sinkhole IP 192.0.2.254)
set profiles spyware AS-CORP-STRICT botnet-domains sinkhole ipv4-address 192.0.2.254
set profiles spyware AS-CORP-STRICT botnet-domains sinkhole ipv6-address ::1
set profiles spyware AS-CORP-STRICT botnet-domains lists default-paloalto-dns packet-capture disable
set profiles spyware AS-CORP-STRICT rules CRIT-HIGH-RESET severity [ critical high ] action reset-both
set profiles spyware AS-CORP-STRICT rules MED-RESET severity [ medium ] action reset-both

# 2. Vulnerability Protection profile with a strictly SCOPED false-positive exception
# Example: Threat ID 38105 temporarily set to alert ONLY for ERP server 172.16.20.50 (Ticket CHG-4412)
set profiles vulnerability VP-CORP-STRICT rules CRIT-HIGH-RESET severity [ critical high ] action reset-both packet-capture single-packet
set profiles vulnerability VP-CORP-STRICT threat-exception 38105 action alert
set profiles vulnerability VP-CORP-STRICT threat-exception 38105 exempt-ip 172.16.20.50

# 3. WildFire Analysis profile (forward all eligible file types over any app)
set profiles wildfire-analysis WF-CORP-ALL rules WF-FORWARD application any
set profiles wildfire-analysis WF-CORP-ALL rules WF-FORWARD file-type any
set profiles wildfire-analysis WF-CORP-ALL rules WF-FORWARD direction both
set profiles wildfire-analysis WF-CORP-ALL rules WF-FORWARD analysis public-cloud

# 4. Bundle into a standardized Security Profile Group
set profile-group SPG-CORP-OUTBOUND virus default
set profile-group SPG-CORP-OUTBOUND spyware AS-CORP-STRICT
set profile-group SPG-CORP-OUTBOUND vulnerability VP-CORP-STRICT
set profile-group SPG-CORP-OUTBOUND wildfire-analysis WF-CORP-ALL

# 5. Sinkhole Interceptor Security Rule (Top of rulebase to catch infected hosts behind AD DNS)
set address OBJ-DNS-SINKHOLE ip-netmask 192.0.2.254/32
set rulebase security rules DENY-LOG-DNS-SINKHOLE from TRUST to UNTRUST source any destination OBJ-DNS-SINKHOLE application any service any action deny log-end yes
set rulebase security rules ALLOW-CORP-WEB profile-setting group SPG-CORP-OUTBOUND

commit validate
commit`
        },
        {
          title: 'WildFire, DNS Security & Threat Log Verification Commands',
          platform: 'PAN-OS Operational CLI (Read-Only)',
          code: `# Verify WildFire cloud connection, forwarding stats & content age
show wildfire status
show wildfire cloud-info

# Verify active Threat/Antivirus/WildFire license and dynamic update versions
request license info
show system info

# Inspect recent Threat logs and Sinkhole hits (backward = newest first)
show log threat direction equal backward
show log wildfire direction equal backward`
        }
      ],
      expected: 'Simulated evidence (no live appliance executed): `show wildfire status` reports `Connection status: Connected` to the assigned WildFire cloud region with `Forwarding: enabled` and recent signature timestamps. `show log threat direction equal backward` shows DNS Security `sinkhole` entries on UDP/53 from the internal resolver followed immediately by `DENY-LOG-DNS-SINKHOLE` Traffic/Threat hits identifying the true internal infected client IP (e.g., 10.10.22.47 -> 192.0.2.254) for SOC isolation.',
      comparisonTable: {
        title: 'Content-ID Action & Exception Governance Comparison',
        headers: ['Control / Action', 'Wire Behavior', 'Logging & Forensics', 'Recommended Usage'],
        rows: [
          ['Alert', 'Permits packet/session unchanged', 'Logs Threat event; optional single-packet PCAP', '7-14 day new profile baseline or scoped FP exception'],
          ['Reset-Both', 'Sends TCP RST to client and server', 'Logs Threat event; stops immediate retransmission hang', 'Critical/High/Medium TCP threats in production'],
          ['Drop', 'Silently discards packet', 'Logs Threat event', 'UDP/ICMP threats or untrusted inbound scans'],
          ['DNS Sinkhole', 'Forges DNS answer to Sinkhole IP', 'Logs DNS query + forces host TCP hit to sinkhole rule', 'Identifying infected endpoints behind internal DNS servers'],
          ['WildFire Malware Verdict', 'Generates real-time AV/DNS/WildFire signature', 'Logs SHA-256, verdict, process tree, C2 indicators', 'Automated zero-day block across firewall estate']
        ]
      },
      troubleshooting: [
        {
          symptom: 'DNS Security triggers a `sinkhole` event, but SOC only sees the Active Directory Domain Controller IP (10.10.1.10) in Threat Logs and cannot find the infected workstation.',
          causes: [
            'Internal endpoints send DNS queries to the internal AD DNS server, which forwards recursion outbound across the firewall—so the firewall sees the DC on UDP/53.',
            'No dedicated Security Policy intercepts the subsequent client TCP/HTTPS connection to the sinkhole IP (or the sinkhole IP routes locally without hitting the firewall).'
          ],
          resolution: [
            'Configure a custom sinkhole IP routed toward an external/blackhole zone (e.g., UNTRUST) across the firewall, and place `DENY-LOG-DNS-SINKHOLE` at the top of the Security Policy.',
            'When the DC caches and returns the sinkhole IP to the infected workstation, the workstation opens TCP/443 to that sinkhole IP, hitting `DENY-LOG-DNS-SINKHOLE` and revealing the true client IP.'
          ]
        },
        {
          symptom: 'A newly deployed Vulnerability Protection profile blocks a legitimate internal ERP binary download or API payload.',
          causes: [
            'Custom unstandardized HTTP/API encoding matched a generic IPS heuristic or legacy protocol anomaly signature.',
            'Operator bypassed baseline `alert` testing or did not scope Threat Exceptions.'
          ],
          resolution: [
            'Inspect `Monitor > Logs > Threat` (enable temporary `single-packet` capture on the specific profile rule if needed) to record exact Threat ID, source, destination, and SHA-256.',
            'Create a Threat Exception strictly for that `Threat ID` + `exempt-ip` of the verified server with action `alert`, submit a False Positive ticket via Palo Alto Customer Support/WildFire Portal, and remove the exception once the corrected content update is verified.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does DNS Security sinkholing reveal an infected workstation when all endpoints query an internal Windows DNS server rather than querying the internet directly?',
          a: 'On the outbound DNS query (UDP/53), the firewall only sees the internal DNS server IP, so it forges the response with the configured sinkhole IP. The internal DNS server passes that sinkhole IP back to the requesting client. When the malware on the client then tries to establish TCP/443 or HTTP C2 to the sinkhole IP, that connection hits a top-priority Sinkhole Security Policy on the firewall—logging the actual compromised endpoint IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Describe the safe, auditable workflow when an application owner claims a Vulnerability Protection or WildFire block is a false positive.',
          a: 'First, collect independent evidence: Threat ID, SHA-256 hash, WildFire sandbox report, and packet capture. Never disable the entire Security Profile or profile group. Second, if legitimate business impact is confirmed, add a tightly scoped Threat Exception matching ONLY that exact Threat ID and the specific source/destination IPs, set the exception action to `alert` (not `allow`), and record a ticket expiry date. Third, submit a False Positive dispute to Palo Alto Threat Research/WildFire, and remove the exception once the updated content package resolves the false positive.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does a firewall with a full Threat Prevention and WildFire Security Profile Group still miss malware delivered over HTTPS?',
          a: 'Content-ID engines (Vulnerability Protection, Anti-Spyware, Antivirus, WildFire file forwarding) require cleartext visibility into L7 payloads. Without SSL Forward Proxy decryption (for outbound HTTPS) or SSL Inbound Inspection (for DMZ servers), PAN-OS only sees TLS handshake metadata and cannot inspect or extract files inside encrypted streams.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Configure Security Profile Group, Sinkhole Policy & Threat Exception Audit',
        objectives: [
          'Build a standardized Security Profile Group with DNS Security sinkholing and a top-level Sinkhole interceptor rule.',
          'Rehearse a scoped Threat Exception (`alert` + `exempt-ip`) without weakening global Threat Prevention.'
        ],
        steps: [
          'Save `pre-spg-lab.xml` on an isolated lab firewall with active content/licenses (or review syntax offline).',
          'Configure `AS-CORP-STRICT` with sinkhole IP `192.0.2.254` and add `DENY-LOG-DNS-SINKHOLE` at the top of the Security Policy.',
          'Verify `show wildfire status` and `request license info` in Operational CLI.',
          'Simulate a Threat Exception entry for a single Threat ID scoped to one server IP with `alert`, verify `commit validate`, and roll back cleanly to `pre-spg-lab.xml`.'
        ]
      },
      references: [
        {
          label: 'PAN-OS Security Profile Groups Configuration Guide',
          url: 'https://docs.paloaltonetworks.com/network-security/security-policy/administration/security-profiles/security-profile-groups'
        },
        {
          label: 'Palo Alto Networks DNS Security Documentation',
          url: 'https://docs.paloaltonetworks.com/dns-security/getting-started/about-dns-security'
        },
        {
          label: 'Palo Alto Networks Advanced WildFire Overview',
          url: 'https://docs.paloaltonetworks.com/advanced-wildfire'
        },
        {
          label: 'Advanced Threat Prevention Inline Cloud Analysis Guide',
          url: 'https://docs.paloaltonetworks.com/advanced-threat-prevention/administration/configure-threat-prevention/configure-inline-cloud-analysis'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 3. Route-Based IPsec VPN (tunnel.x), IKEv2, Proxy-IDs & BGP/ECMP Failover
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-networking-ha',
    {
      id: 'advanced-nat-vpn-ha',
      name: 'Advanced NAT, IPsec/GlobalProtect & Active/Active HA',
      summary: 'NAT oversubscription, route-based IPsec, GlobalProtect HIP/SAML/Split-DNS engineering, and Active/Active HA.'
    },
    {
      id: 'pan-ipsec-ikev2-routebased',
      title: 'Route-Based IPsec VPN (tunnel.x), IKEv2, Proxy-ID Caveats & BGP/ECMP Failover',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Build Route-Based IKEv2 IPsec overlays across tunnel.x interfaces with Proxy-ID alignment for ASA/FortiGate peers, asymmetric ECMP/VR protection, and MSS clamping at <=1380 bytes.',
      tags: ['IPsec', 'IKEv2', 'tunnel.x', 'Proxy-ID', 'Tunnel Monitor', 'BGP', 'ECMP', 'ASA', 'FortiGate'],
      overview: 'PAN-OS is strictly Route-Based for IPsec VPNs—meaning forwarding relies on a logical `tunnel.x` interface bound to a Virtual Router and Security Zone. However, interconnecting PAN-OS with Cisco ASA crypto-map peers or FortiGate policy-based/multi-selector peers introduces strict Proxy-ID (Traffic Selector) caveats, MTU/MSS fragmentation traps, Tunnel Monitor blackholing pitfalls, and BGP vs ECMP symmetric-return requirements across dual-ISP tunnels.',
      keyConcepts: [
        {
          term: 'Logical Tunnel Interface (`tunnel.x`) Architecture',
          detail: 'Every PAN-OS IPsec tunnel binds to a `tunnel.x` L3 subinterface assigned to a dedicated VPN Security Zone (e.g., `VPN-S2S`) and Virtual Router. Assigning a `/30` or `/31` transit IP (169.254.x.x) on `tunnel.x` enables eBGP/OSPF peering and deterministic Tunnel Monitoring.'
        },
        {
          term: 'IKEv2 Profiles, PFS & NAT-T (UDP/4500)',
          detail: 'IKEv2 replaces legacy IKEv1 Aggressive/Main modes with streamlined 4-packet SA exchange, asymmetric authentication support, and built-in dead peer detection (Liveness Check). Use AES-256-GCM + DH Group 19/20 + PFS; enable NAT-T if either peer sits behind a NAT/PAT gateway.'
        },
        {
          term: 'Proxy-ID Caveats with Cisco ASA & FortiGate Peers',
          detail: 'Palo-to-Palo or Cisco VTI peers use wildcard `0.0.0.0/0 <-> 0.0.0.0/0` Proxy IDs so routing solely dictates tunnel traffic. Policy-Based peers (Cisco ASA crypto maps, legacy FortiGate policy VPNs, or FortiGate route-based tunnels with explicit Phase 2 selectors) reject `0.0.0.0/0` with `TS_UNACCEPTABLE` unless explicit Proxy IDs matching each local/remote subnet pair are defined on PAN-OS (creating one Child SA per Proxy ID).'
        },
        {
          term: 'Tunnel Monitor vs BGP/BFD Liveness',
          detail: 'Tunnel Monitor pings a remote tunnel IP across the IPsec SA; on `fail-over` action, PAN-OS withdraws routes referencing `tunnel.x` (Wait-Recover waits silently). Trap: if you rely on BGP over `tunnel.x`, DO NOT let aggressive Tunnel Monitor timers flap the underlying `tunnel.x` interface faster than BGP hold/BFD unless coordinated—or use BGP with BFD / Tunnel Monitor `wait-recover` so BGP cleanly shifts paths.'
        },
        {
          term: 'Dual-Tunnel ECMP & Symmetric Return',
          detail: 'Running active/active dual IPsec tunnels (`tunnel.11` ISP-A and `tunnel.12` ISP-B) via BGP Multipath or equal-cost static routes requires enabling ECMP AND `Symmetric Return` on the Virtual Router (`max-path 2`, `symmetric-return yes`) so return traffic leaves via the exact tunnel interface it entered—preventing asymmetric state drops on upstream peers.'
        }
      ],
      architectureDetails: [
        'MTU & TCP MSS Clamping Engineering: IPsec ESP + IKE NAT-T overhead shrinks effective payload MTU (~1400–1420 bytes depending on AES-GCM vs AES-CBC+SHA256). Set `tunnel.x` MTU to `1420` (or `1400`) and enable TCP MSS adjustment (`set deviceconfig setting tcp asymmetric-path` / `adjust-tcp-mss` on interface or global VPN TCP MSS ~1360 bytes) so Path MTU Discovery blackholes do not hang HTTPS/SMB transfers.',
        'FortiGate & Cisco ASA Interoperability Checklist: On FortiGate Route-Based VPNs (`phase2-interface`), either set FortiGate Phase 2 selectors to `0.0.0.0/0 <-> 0.0.0.0/0` (recommended for BGP) OR explicitly mirror every FortiGate Phase 2 selector as a PAN-OS Proxy ID (remembering each Proxy ID counts toward the platform tunnel SA limit!). On Cisco ASA crypto maps, disable IKEv2 `set pfs` mismatch and verify identical Proxy-ID subnet masks; avoid ASA `any` summary mismatches where IKEv1 rejects narrowing.',
        'Precondition Before VPN Cutover or Modification: Save `pre-vpn-change.xml`, confirm UDP/500, UDP/4500, and IP Protocol 50 (ESP) are permitted by `UNTRUST` Zone Protection / upstream ISP ACLs, and confirm a `No-NAT` rule sits above outbound DIPP NAT for all tunneled prefixes.',
        'Operational Risk Warning: Editing an active IKE Gateway Crypto Profile, Peer IP, or Proxy-ID list immediately tears down Phase 1/Phase 2 SAs and drops all live tunnel sessions during renegotiation. Furthermore, enabling Tunnel Monitor pointing to a remote host IP that blocks ICMP (`ping`) will falsely mark a healthy tunnel DOWN and pull all static routes.',
        'Deterministic Rollback Procedure: (1) Keep the previous IKE Gateway / IPsec Tunnel configuration intact under a backup name or saved XML snapshot (`pre-vpn-change.xml`); (2) If Phase 2 fails or BGP fails to establish during cutover, revert the modified IKE/IPsec tunnel object (`load config from pre-vpn-change.xml` + `commit`) or administratively shift BGP Local-Preference back to the legacy tunnel; (3) Confirm SA re-establishment with `show vpn ike-sa` and `show vpn ipsec-sa`.'
      ],
      cliConfigs: [
        {
          title: 'Dual-ISP Route-Based IKEv2 VPN with BGP, ECMP Symmetric Return & ASA Proxy-ID Example',
          platform: 'PAN-OS 11.1 / 11.2 / 12.1 (Configure Mode)',
          code: `configure
# 1. Tunnel interfaces (Primary ISP-A tunnel.11, Secondary ISP-B tunnel.12)
set network interface tunnel units tunnel.11 ip 169.254.11.1/30
set network interface tunnel units tunnel.11 mtu 1420
set network interface tunnel units tunnel.12 ip 169.254.12.1/30
set network interface tunnel units tunnel.12 mtu 1420
set zone VPN-S2S network layer3 [ tunnel.11 tunnel.12 ]

# 2. Virtual Router with ECMP Symmetric Return & BGP Peer Group
set network virtual-router VR-CORP interface [ tunnel.11 tunnel.12 ]
set network virtual-router VR-CORP ecmp enable yes
set network virtual-router VR-CORP ecmp symmetric-return yes
set network virtual-router VR-CORP ecmp max-path 2

# 3. IKEv2 & IPsec Crypto Profiles (AES-256-GCM + DH Group 19)
set network ike crypto-profiles ike-crypto-profiles IKEV2-GCM256 encryption aes-256-cbc hash sha256 dh-group group19 lifetime hours 8
set network ike crypto-profiles ipsec-crypto-profiles IPSEC-GCM256 esp encryption aes-256-gcm dh-group group19 lifetime hours 1

# 4. Tunnel Monitor Profile (ICMP every 3s, threshold 5 -> 15s failover)
set network profiles monitor-profile MON-VPN-15S interval 3 threshold 5 action fail-over

# 5. Primary IKEv2 Gateway & Route-Based IPsec Tunnel (with BGP peer over tunnel.11)
set network ike gateway GW-DC-ISP1 protocol version ikev2
set network ike gateway GW-DC-ISP1 protocol ikev2 ike-crypto-profile IKEV2-GCM256
set network ike gateway GW-DC-ISP1 protocol ikev2 dpd enable yes interval 5 retry 3
set network ike gateway GW-DC-ISP1 local-address interface ethernet1/2 ip 203.0.113.2/30
set network ike gateway GW-DC-ISP1 peer-address ip 198.51.100.10
set network ike gateway GW-DC-ISP1 authentication pre-shared-key key "<REPLACE-IN-LAB>"

set network tunnel ipsec TUN-DC-ISP1 auto-key ike-gateway GW-DC-ISP1
set network tunnel ipsec TUN-DC-ISP1 auto-key ipsec-crypto-profile IPSEC-GCM256
set network tunnel ipsec TUN-DC-ISP1 tunnel-interface tunnel.11
set network tunnel ipsec TUN-DC-ISP1 tunnel-monitor enable yes
set network tunnel ipsec TUN-DC-ISP1 tunnel-monitor destination-ip 169.254.11.2
set network tunnel ipsec TUN-DC-ISP1 tunnel-monitor tunnel-monitor-profile MON-VPN-15S

# 6. Example Explicit Proxy-ID (ONLY needed for Policy-Based ASA / FortiGate selector peers)
set network tunnel ipsec TUN-ASA-LEGACY auto-key proxy-id PID-CORP-TO-PLANT local 10.10.0.0/16 remote 10.40.0.0/16 protocol any

# 7. eBGP over tunnel.11 & tunnel.12
set network virtual-router VR-CORP protocol bgp enable yes
set network virtual-router VR-CORP protocol bgp peer-group PG-VPN type ebgp
set network virtual-router VR-CORP protocol bgp peer-group PG-VPN peer DC-ISP1 peer-as 65100
set network virtual-router VR-CORP protocol bgp peer-group PG-VPN peer DC-ISP1 local-address interface tunnel.11 ip 169.254.11.1/30
set network virtual-router VR-CORP protocol bgp peer-group PG-VPN peer DC-ISP1 peer-address ip 169.254.11.2

commit validate
commit`
        },
        {
          title: 'IKEv2, Proxy-ID, Tunnel Monitor & BGP Verification CLI',
          platform: 'PAN-OS Operational CLI (Read-Only)',
          code: `# Verify Phase 1 IKEv2 SA and Phase 2 IPsec SAs (including Proxy-IDs & SPIs)
show vpn ike-sa gateway GW-DC-ISP1
show vpn ipsec-sa tunnel TUN-DC-ISP1
show vpn flow name TUN-DC-ISP1

# Verify Tunnel Monitor state & BGP peer routing
show vpn tunnel
show routing protocol bgp peer
show routing fib virtual-router VR-CORP

# Inspect recent VPN control-plane negotiation events if an SA fails
show log system subtype equal vpn direction equal backward`
        }
      ],
      expected: 'Simulated evidence (no live appliance executed): `show vpn ike-sa gateway GW-DC-ISP1` displays IKEv2 state `Established` with AES256/SHA256. `show vpn ipsec-sa tunnel TUN-DC-ISP1` lists an active inbound/outbound SPI pair (`encap`/`decap` counters incrementing), `show vpn flow name TUN-DC-ISP1` confirms `Tunnel Monitor: Up`, and `show routing protocol bgp peer` reports `DC-ISP1` `Established` over `tunnel.11` with ECMP routes populated in `show routing fib`.',
      comparisonTable: {
        title: 'PAN-OS Interoperability & Tunnel Failover Modes',
        headers: ['Remote Peer Type', 'Phase 2 / Proxy-ID Design', 'Recommended Routing & Failover', 'Common Failure Signature'],
        rows: [
          ['PAN-OS / Cisco IOS-XE VTI', 'Default 0.0.0.0/0 <-> 0.0.0.0/0', 'eBGP / OSPF over tunnel.x + ECMP Symmetric Return', 'Asymmetric drop if VR ECMP Symmetric Return disabled'],
          ['FortiGate Route-Based', '0.0.0.0/0 (preferred) or mirrored Proxy IDs', 'BGP over tunnel IP (or mirrored Phase 2 selectors)', 'TS_UNACCEPTABLE when FortiGate uses subnet selectors vs PAN 0.0.0.0/0'],
          ['Cisco ASA Policy-Based (Crypto Map)', 'Mandatory explicit Proxy IDs per subnet pair', 'Static routes + Tunnel Monitor (fail-over)', 'Only first subnet works because ASA drops non-matching Proxy IDs'],
          ['Cloud VPN (AWS TGW / Azure VPN GW)', '0.0.0.0/0 (Route-Based) + BGP over APIPA /30', 'Dual tunnels + eBGP AS-Path / MED + TCP MSS 1360', 'Large HTTPS/SMB stalls due to missing MTU 1420 / MSS clamping']
        ]
      },
      troubleshooting: [
        {
          symptom: 'IKEv2 Phase 1 succeeds (`show vpn ike-sa` Established), but Phase 2 fails immediately with `TS_UNACCEPTABLE` or `NO_PROPOSAL_CHOSEN` against a Cisco ASA or FortiGate peer.',
          causes: [
            'Remote peer expects explicit subnet Traffic Selectors (Proxy IDs) while PAN-OS is advertising default `0.0.0.0/0 <-> 0.0.0.0/0` (or subnet masks differ on one side).',
            'PFS DH-group or IPsec ESP encryption/authentication profile differs between PAN-OS and the peer.'
          ],
          resolution: [
            'Run `show log system subtype equal vpn direction equal backward` (or inspect `less mp-log ikemgr.log`) to see the exact rejected Traffic Selector or proposal.',
            'Add matching explicit Proxy IDs under `TUN-ASA-LEGACY` matching the peer crypto-map/Phase 2 selectors 1:1 (ensuring no supernet summarization mismatch under IKEv1) and align PFS DH groups.'
          ]
        },
        {
          symptom: 'IPsec SAs are UP and counters increment on transmit (`encap`), yet traffic silently drops when both `tunnel.11` and `tunnel.12` carry equal-cost BGP/static routes.',
          causes: [
            'Virtual Router ECMP is enabled without `symmetric-return yes`, causing packets arriving on `tunnel.11` to return via `tunnel.12` (dropped by the peer or stateful inspection).',
            'A Tunnel Monitor destination IP (`169.254.11.2`) blocks ICMP or belongs to the wrong interface, causing PAN-OS to pull routes off `tunnel.11`.'
          ],
          resolution: [
            'Verify `set network virtual-router VR-CORP ecmp symmetric-return yes` is committed and inspect `show routing fib` for ECMP flags.',
            'Verify ICMP reachability of the Tunnel Monitor target across the tunnel and confirm `show vpn flow name <TUNNEL>` shows `Monitor: Up`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can a PAN-OS Route-Based IPsec tunnel pass traffic for Subnet A but drop Subnet B when peering with a Cisco ASA crypto map?',
          a: 'Cisco ASA crypto maps are Policy-Based and negotiate a separate Phase 2 Child SA for each ACL entry (Traffic Selector). If PAN-OS only defines Proxy ID A (or sends `0.0.0.0/0` where the ASA expects explicit selectors), the ASA refuses Phase 2 for Subnet B with `TS_UNACCEPTABLE`. You must add an explicit Proxy ID entry in the PAN-OS IPsec Tunnel for each local/remote subnet pair defined on the ASA.',
          difficulty: 'Senior'
        },
        {
          q: 'What happens if you enable Tunnel Monitor with `fail-over` on a BGP-enabled `tunnel.x` interface and the remote peer blocks ICMP to its tunnel IP?',
          a: 'Because Tunnel Monitor relies on ICMP echo probes to the configured `destination-ip`, blocked ICMP causes Tunnel Monitor to declare the tunnel DOWN after the threshold expires. PAN-OS then brings down the tunnel logical forwarding state and removes routes pointing to `tunnel.x`—blackholing valid traffic even though ESP encryption and BGP could otherwise pass.',
          difficulty: 'Senior'
        },
        {
          q: 'Explain why Virtual Router ECMP `symmetric-return` is mandatory when load-balancing across dual active/active IPsec tunnels.',
          a: 'Without `symmetric-return`, PAN-OS routes return packets according to its FIB/ECMP hash, which may select `tunnel.12` for a session whose inbound SYN arrived on `tunnel.11`. If the remote peer uses stateful per-tunnel tracking, strict uRPF, or separate regional gateways, returning on the opposite tunnel causes silent drops. `symmetric-return` pins return frames for an existing session back onto the ingress tunnel interface.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Dual-Tunnel Route-Based IPsec, Proxy-ID Matching & Failover Drill',
        objectives: [
          'Configure two Route-Based IKEv2 `tunnel.x` interfaces (`tunnel.11`, `tunnel.12`) with BGP and ECMP Symmetric Return.',
          'Diagnose a simulated `TS_UNACCEPTABLE` Proxy-ID mismatch and verify Tunnel Monitor failover.'
        ],
        steps: [
          'Create `tunnel.11` and `tunnel.12` in zone `VPN-S2S`, bind to `VR-CORP`, and enable ECMP with `symmetric-return yes`.',
          'Configure `GW-DC-ISP1` (IKEv2, AES-256-GCM, DH19) and `TUN-DC-ISP1` with `MON-VPN-15S` monitoring `169.254.11.2`.',
          'Verify `show vpn ike-sa`, `show vpn ipsec-sa`, and `show vpn flow name TUN-DC-ISP1` in a two-firewall virtual lab.',
          'Simulate ISP-A loss by shutting down the primary underlay path and verify sub-15s failover onto `tunnel.12`, then restore and verify deterministic fallback.'
        ]
      },
      references: [
        {
          label: 'PAN-OS Site-to-Site IPsec VPN with Static and Dynamic Routing',
          url: 'https://docs.paloaltonetworks.com/network-security/ipsec-vpn/administration/site-to-site-vpn-quick-configs/site-to-site-vpn-with-static-and-dynamic-routing'
        },
        {
          label: 'PAN-OS IPsec Tunnel Monitoring Configuration Guide',
          url: 'https://docs.paloaltonetworks.com/network-security/ipsec-vpn/administration/set-up-tunnel-monitoring'
        },
        {
          label: 'PAN-OS IPsec VPN Troubleshooting Guide',
          url: 'https://docs.paloaltonetworks.com/network-security/ipsec-vpn/administration/troubleshooting'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 4. Enterprise Migration Capstone: Multi-Wave FortiGate / ASA to PAN-OS
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-networking-ha',
    {
      id: 'migration-hw-refresh',
      name: 'PAN-OS Expedition Migration & Hardware Refresh Engineering',
      summary: 'Cross-vendor and hardware refresh migrations, App-ID/NAT validation, licensing parity, and deterministic rollback.'
    },
    {
      id: 'pan-enterprise-firewall-migration',
      title: 'Enterprise Firewall Migration Capstone: Multi-Wave FortiGate / ASA to PAN-OS (Post-Expedition EOL)',
      level: 'Principal',
      studyTime: '4h',
      reviewDate: '2026-12-17',
      designBrief: 'Execute phased FortiGate/ASA-to-PAN-OS migrations post-Expedition EOL using Python/API normalization, pre-staged L2/L3 wave cutovers, Policy Optimizer App-ID conversion, and a 15-minute rollback gate.',
      tags: ['Capstone', 'Migration', 'Expedition EOL', 'FortiGate', 'Cisco ASA', 'Policy Optimizer', 'NAT Inventory', 'Rollback'],
      overview: 'Migrating a multi-VRF/multi-VDOM enterprise perimeter from Cisco ASA or FortiGate to Palo Alto Networks NGFWs in 2026–2027 requires strict architectural discipline—especially because Palo Alto Expedition (1.x/2.x) reached End of Life (EOL) in January 2025. This capstone covers end-to-end execution across Wave 0 discovery and hit-count pruning, cross-vendor NAT translation inventory, object deduplication via API/XML pipelines, staged port-based cutover, post-cutover Policy Optimizer App-ID hardening, and a deterministic 15-minute rollback.',
      keyConcepts: [
        {
          term: 'Post-Expedition EOL (Jan 2025) Migration Tooling',
          detail: 'Palo Alto Expedition 1.x/2.x reached End of Life in January 2025 and is no longer TAC-supported. Modern migrations parse legacy FortiGate/ASA configs using validated Python/XML/PAN-OS REST API pipelines (or Palo Alto Professional Services / Strata Cloud Manager migration utilities) paired with native PAN-OS/Panorama Policy Optimizer.'
        },
        {
          term: 'Wave 0 Discovery & Dead-Rule Pruning',
          detail: 'Never migrate 100% of legacy tech debt. Collect 90 days of rule hit-counts, unused objects, and active routing tables (OSPF/BGP/static/VRF/VDOM). Archive zero-hit rules with business sign-off before object translation—typically shrinking migrated rulebases by 30–50%.'
        },
        {
          term: 'Cross-Vendor NAT Inventory (ASA & FortiGate -> PAN-OS)',
          detail: 'Cisco ASA separates Auto/Object NAT from Manual Twice-NAT (Before/After Auto); FortiGate separates Policy-Embedded NAT from Central SNAT/VIP tables. Every legacy NAT entry must be normalized into PAN-OS top-down first-match NAT rules (No-NAT -> U-Turn -> Specific DNAT -> Specific SNAT -> Catch-all DIPP) before touching Security rules.'
        },
        {
          term: 'Object Deduplication & Shadowed Rule Hygiene',
          detail: 'Automated parsing exposes duplicate IP/subnet objects (`HOST_10.1.1.5` vs `SVR_APP01`), inconsistent service objects (`TCP_8443` vs `svc-8443`), and shadowed rules. Deduplicate against a canonical NetBox/IPAM naming standard and run `commit validate` in a Panorama staging Device Group before cutover.'
        },
        {
          term: 'Native Policy Optimizer App-ID Transition',
          detail: 'Cut over initially with clean Zone-based Port/Service rules (`application: any`, `service: <port>`) plus attached Security Profile Groups. Over weeks 1–4 post-cutover, use PAN-OS/Panorama Policy Optimizer (`Apps Seen`) to safely convert verified rules to strict App-ID (`application-default`) without blind cutover outages.'
        },
        {
          term: '15-Minute Deterministic Cutover & Rollback Gate',
          detail: 'Stage the new PAN-OS HA pair in parallel with dedicated switch/core port-channels shut down (or passive VLANs). Cutover flips L2/L3 switch ports + clears ARP/BGP; if acceptance probes fail by T+15 min, re-enable legacy ports, disable PAN-OS switch ports, and clear core ARP/MAC tables.'
        }
      ],
      architectureDetails: [
        'Multi-Wave Enterprise Migration Roadmap: Wave 0 (Read-Only Discovery, 90-day hit-counts, NAT & BGP/OSPF inventory, Master Key alignment) -> Wave 1 (Python/XML normalization, object deduplication, Panorama Template Stack & Device Group staging, bench `commit validate`) -> Wave 2 (Non-production/Lab branch pilot cutover + synthetic validation) -> Wave 3 (Core/DC maintenance window cutover with 15-min rollback gate) -> Wave 4 (14–30 day Policy Optimizer App-ID conversion & legacy hardware retirement).',
        'ASA & FortiGate Semantic Traps: (1) Cisco ASA permits return traffic and same-security-level rules differently than PAN-OS strict Zone boundaries (`interzone-default` deny); (2) FortiGate zones allow multiple interfaces with optional intra-zone block, whereas PAN-OS permits `intrazone-default` unless explicitly overridden to `deny`; (3) ASA Object NAT evaluates specific subnets before Auto-NAT, requiring explicit rule ordering when converted to PAN-OS top-down NAT.',
        'Preconditions for Wave 3 Production Cutover: (a) Apps & Threats, Antivirus, and WildFire content on new PAN-OS HA pair matches or exceeds Panorama baseline; (b) Master Key parity verified (`request system master-key-set`) if importing encrypted secrets; (c) Legacy firewall remains powered on, synced, and cabled with switch-side ports administratively `shutdown` (not physically unplugged); (d) Out-of-band console/management access verified for both old and new pairs.',
        'Operational Risk Warning: Attempting to migrate legacy ASA/FortiGate rules AND convert all rules to strict App-ID (`application-default`) AND upgrade PAN-OS major releases during the same cutover window creates compound failure ambiguity—making root-cause triage impossible within a 15-minute rollback SLA.',
        'Deterministic 15-Minute Rollback Runbook: At T+15 min if any P1 acceptance check (BGP Established, IPsec SAs, critical app TCP/HTTPS probes, DNS/LDAP reachability) fails and cannot be resolved immediately: (1) Freeze changes on PAN-OS; (2) On the adjacent core/distribution switches, `shutdown` the port-channels facing the PAN-OS HA pair; (3) `no shutdown` the port-channels facing the legacy ASA/FortiGate pair; (4) Clear core ARP (`clear ip arp`) and MAC tables on transit VLANs and verify BGP/static traffic restoration on legacy firewall within 3–5 minutes; (5) Post-mortem offline using preserved PAN-OS Traffic/System logs.'
      ],
      cliConfigs: [
        {
          title: 'Wave 1 & 2 Staging Validation: Content Parity, Rule Ordering & Commit Gate',
          platform: 'PAN-OS / Panorama Staging CLI (Configure & Operational)',
          code: `# 1. Verify software, dynamic content, and HA readiness on staged PAN-OS HA pair
show system info
show high-availability state
request content upgrade check

# 2. Enforce strict intrazone & interzone default logging prior to cutover
configure
set rulebase default-security-rules rules intrazone-default action allow log-end yes
set rulebase default-security-rules rules interzone-default action deny log-end yes

# 3. Validate migrated candidate config and check for shadow/duplicate warnings
commit validate
exit

# 4. Save golden pre-cutover rollback snapshot locally and off-box
save config to wave3-pre-cutover-golden.xml`
        },
        {
          title: 'Wave 3 Cutover Acceptance & Wave 4 Policy Optimizer Verification',
          platform: 'PAN-OS Operational CLI (Read-Only Acceptance)',
          code: `# Cutover T+0 to T+10 Acceptance Checks
show high-availability state
show routing protocol bgp peer
show routing route
show vpn ike-sa
show vpn ipsec-sa

# Verify migrated rule matching & Policy Optimizer App-ID visibility
test nat-policy-match from TRUST to UNTRUST source 10.10.10.50 destination 198.51.100.25 protocol 6 destination-port 443
test security-policy-match from TRUST to UNTRUST source 10.10.10.50 destination 198.51.100.25 protocol 6 destination-port 443
show running security-policy | match application`
        }
      ],
      expected: 'Simulated evidence (no live appliance executed): Pre-cutover `commit validate` returns zero schema/object errors; `show high-availability state` reports `active` / `passive` synchronized. During Wave 3 acceptance, `show routing protocol bgp peer` reports all core/WAN peers `Established`, `show vpn ipsec-sa` confirms migrated tunnels UP, and Wave 4 Policy Optimizer logs populate exact `Apps Seen` (e.g., `ms-office365`, `ssl`, `ldap`) before rules are converted from port-based to `application-default`.',
      comparisonTable: {
        title: 'FortiGate & Cisco ASA to PAN-OS Migration Mapping Matrix',
        headers: ['Legacy Construct', 'Cisco ASA / FortiGate Behavior', 'PAN-OS Equivalent & Caveat', 'Migration Action'],
        rows: [
          ['Interface / Zone Grouping', 'ASA Security Levels; FortiGate VDOM/Zone', 'PAN-OS Security Zones (explicit interzone deny)', 'Map every VRF/VDOM interface to explicit Zone + VR'],
          ['NAT Precedence', 'ASA Manual/Auto/After-Auto; FortiGate Policy/Central NAT', 'Single top-down first-match NAT rulebase', 'Normalize order: No-NAT -> U-Turn -> DNAT -> SNAT'],
          ['Policy Matching', 'Port/Protocol ACLs or FortiGate Service objects', 'Port-based initially -> Policy Optimizer App-ID', 'Keep port-based at cutover; optimize via Apps Seen post-cutover'],
          ['Migration Automation', 'Legacy Expedition 1.x/2.x (EOL Jan 2025)', 'Python/API/XML parser + Panorama / SCM / Policy Optimizer', 'Retire Expedition; deduplicate objects via API before commit']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Migrated port-based Security Policy passes connectivity tests, yet specific legacy client-server apps fail after Policy Optimizer converts rules to `application-default`.',
          causes: [
            'The application uses a non-standard TCP/UDP port (e.g., `web-browsing` on TCP/8080 or custom ERP on TCP/8443) that `application-default` rejects.',
            'Policy Optimizer observation window (e.g., 3 days) missed monthly/batch sub-applications (`ms-rpc`, `ftp`, `snmp`).'
          ],
          resolution: [
            'Check Traffic Logs filtered by `action eq deny` and `rule eq <OPTIMIZED_RULE>` to identify the exact blocked App-ID or port.',
            'Clone/revert the specific rule service back to explicit `TCP/8080` or add the missing observed App-ID rather than rolling back the entire firewall wave.'
          ]
        },
        {
          symptom: 'During Wave 3 cutover, core BGP peers reach `Established` on the new PAN-OS firewall, yet external NAT VIPs and site-to-site VPNs fail until manual intervention.',
          causes: [
            'Upstream ISP / core switches cached the legacy ASA/FortiGate MAC address in ARP tables for VIPs and transit IPs.',
            'Master Key mismatch during XML import corrupted IPsec PSKs or RADIUS secrets.'
          ],
          resolution: [
            'Verify ARP on upstream core/ISP routers or send gratuitous ARP (`test arp gratuitous ...`); if BGP/VPN still fail by T+15 min, execute the deterministic switch-port rollback to the legacy firewall immediately.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Palo Alto Expedition reached End of Life in January 2025. How do you architect an enterprise FortiGate or ASA-to-PAN-OS migration today without Expedition?',
          a: 'Replace Expedition with a deterministic multi-stage pipeline: (1) Export legacy config and 90-day hit-counts; (2) Use structured Python/XML/REST API normalization scripts (or Palo Alto PS / Strata Cloud Manager migration tooling) to prune zero-hit rules, deduplicate address/service objects, and translate ASA Twice-NAT/Object-NAT or FortiGate Central/Policy NAT into PAN-OS top-down NAT order; (3) Validate candidate XML in a Panorama staging Device Group using `commit validate`; and (4) Use native PAN-OS/Panorama Policy Optimizer post-cutover to transition safely from port-based rules to App-ID.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must ASA Twice-NAT and Object-NAT rules be carefully re-ordered when converted into PAN-OS NAT policy?',
          a: 'Cisco ASA evaluates NAT across three distinct ordered sections (Section 1 Manual/Twice-NAT, Section 2 Auto/Object NAT sorted by subnet specificity, Section 3 Manual After-Auto), whereas PAN-OS uses a single top-down first-match NAT table. Blindly appending converted rules places broad outbound SNAT above specific No-NAT or U-Turn/DNAT entries, breaking VPNs and DMZ publishing.',
          difficulty: 'Senior'
        },
        {
          q: 'What makes a firewall cutover rollback "deterministic within 15 minutes" rather than an improvised rollback?',
          a: 'Keeping the legacy HA firewall powered on, configuration-frozen, and physically cabled into pre-tested switch port-channels that are simply placed in `shutdown` during cutover. Rollback requires zero config re-import or recabling: shut down the new PAN-OS switch port-channels, `no shutdown` the legacy switch port-channels, clear transit ARP/MAC caches, and confirm BGP/VIP restoration.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Capstone Lab: Multi-Wave NAT Normalization, Policy Optimizer & Rollback Rehearsal',
        objectives: [
          'Inventory and normalize sample ASA/FortiGate NAT and security rules into PAN-OS top-down order with zero object duplication.',
          'Validate staged XML via `commit validate`, inspect Policy Optimizer workflow, and rehearse a 15-minute rollback checklist.'
        ],
        steps: [
          'Take a synthetic inventory of 10 legacy ASA/FortiGate rules (including 2 zero-hit rules, 1 duplicate host object, 1 IPsec No-NAT exemption, 1 DMZ VIP, and 1 outbound DIPP SNAT).',
          'Prune the 2 zero-hit rules, deduplicate the host object, and order PAN-OS NAT rules top-down (`No-NAT` -> `DNAT` -> `SNAT`).',
          'Stage the PAN-OS XML in a lab VM-Series or Panorama staging group, run `commit validate`, and verify `test nat-policy-match` + `test security-policy-match`.',
          'Document the exact switch-port `shutdown`/`no shutdown` rollback commands and T+5/T+10/T+15 Go/No-Go decision gates.'
        ]
      },
      references: [
        {
          label: 'PAN-OS Policy Optimizer & App-ID Rule Optimization Guide',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/app-id/security-policy-rule-optimization'
        },
        {
          label: 'PAN-OS Upgrade & Hardware Migration Guide',
          url: 'https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-upgrade'
        },
        {
          label: 'Palo Alto Networks Strata Cloud Manager Documentation',
          url: 'https://docs.paloaltonetworks.com/strata-cloud-manager'
        }
      ]
    }
  );
})();
