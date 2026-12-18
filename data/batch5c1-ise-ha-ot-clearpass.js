/**
 * Batch 5C.1 Cisco ISE 3.4 Guest CWA, BYOD, Posture, MDM, HA Failure Matrix, 50-Site OT NAC & ClearPass Migration:
 * - Subcategory 7 (ise-guest-byod-posture): 6 topics covering CWA Hotspot/Sponsored Guest flows,
 *   CWA Portal TLS/PKI/DNS/HSTS/CNA engineering, BYOD Dual-SSID vs Single-SSID NSP & MAC randomization,
 *   Secure Client ISE Posture vs Agentless Posture, Intune/Jamf MDM compliance gates, and CWA/Posture/CoA hairpin triage.
 * - Subcategory 8 (ise-ha-ot-clearpass-migration): 12 topics covering PAN failover & witness quorum,
 *   PSN VIP vs native RADIUS/RadSec load balancing, MnT loss & replication/disk survival, branch WAN-outage
 *   Critical Auth & thundering-herd recovery, 50-site/2,000-switch scaling blueprint, OT manufacturing ICS NAC safety,
 *   non-802.1X SCADA/PLC hardening, Port-Security vs IBNS 2.0, zero-surprise NAC cutover playbook,
 *   ISE vs ClearPass policy engines, multivendor LAN coexistence/migration, and post-cutover SLO operations.
 * Preserves 100% offline file:// compatibility (<script defer> sequential loading).
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const cisco = vendors.find(v => v.id === 'cisco');

  const ensureCategory = (vendor, catDef) => {
    if (!vendor) return null;
    let cat = vendor.categories.find(c => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      vendor.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (vendor, catDef, subDef) => {
    const cat = ensureCategory(vendor, catDef);
    if (!cat) return null;
    let sub = cat.subcategories.find(s => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (vendor, catDef, subDef, topic, hours = 3) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some(t => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') {
        vendor.estimatedHours += hours;
      }
    }
  };

  const iseCat = {
    id: 'identity-ise',
    name: 'Identity & Access Control (Cisco ISE 3.3 / 3.4)',
    icon: '🔐',
    summary:
      'Zero Trust Network Access with Cisco ISE 3.3/3.4: IBNS 2.0 (C3PL) on IOS-XE, EAP-TLS & TEAP EAP-Chaining, Guest CWA/BYOD/Posture/MDM, HA survivability, OT/ICS NAC safety, and ClearPass migration.'
  };

  const guestPostureSub = {
    id: 'ise-guest-byod-posture',
    name: 'Guest CWA, BYOD Onboarding, Posture & MDM Compliance',
    summary:
      'Central Web Authentication (Hotspot, Self-Registered & Sponsored Guest) lifecycle, portal TLS SAN/HSTS/CNA engineering, BYOD Native Supplicant Provisioning (NSP) & MAC randomization mitigations, Cisco Secure Client ISE Posture vs Agentless assessment, Intune/Jamf MDM compliance gates, and CWA/Posture CoA hairpin triage.'
  };

  const haOtMigrationSub = {
    id: 'ise-ha-ot-clearpass-migration',
    name: 'ISE HA Failure Matrix, 50-Site OT NAC & ClearPass Migration',
    summary:
      'ISE 3.4 PAN/MnT/PSN failure matrix, L4 VIP vs native RADIUS/RadSec load balancing, branch WAN-outage Critical Auth & thundering-herd recovery, 50-site/2,000-switch scaling blueprint, OT manufacturing ICS/PLC hardening, Port-Security vs IBNS 2.0, zero-surprise cutover waves, ISE vs ClearPass policy engines, multivendor coexistence, and post-cutover SLO governance.'
  };

  // ===========================================================================
  // SUBCATEGORY 7: GUEST CWA, BYOD ONBOARDING, POSTURE & MDM COMPLIANCE
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 1. ise-guest-cwa-hotspot-sponsored-flow
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    guestPostureSub,
    {
      id: 'ise-guest-cwa-hotspot-sponsored-flow',
      title: 'Central Web Authentication (CWA) End-to-End: Hotspot AUP vs Self-Registered vs Sponsored Guest Flows',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect end-to-end Central Web Authentication (CWA) across Catalyst 9300 wired ports and Catalyst 9800 WLCs by pairing MAB redirect authorization (`url-redirect-acl` + `url-redirect`), pre-authentication dACLs, Sponsor approval workflows, `GuestEndpoints` caching, and `RFC 5176` CoA promotion.',
      tags: [
        'ISE 3.4',
        'CWA',
        'Guest Portal',
        'Hotspot AUP',
        'Sponsored Guest',
        'Catalyst 9800',
        'CoA',
        'MAB'
      ],
      overview:
        'Central Web Authentication (CWA) decouples captive-portal hosting from edge switches and wireless controllers by redirecting unauthenticated guests to a central Cisco ISE Policy Service Node (PSN). Unlike Local Web Authentication (LWA), where the switch/WLC terminates credentials directly, CWA starts with an initial MAB `Access-Request` from the Catalyst 9300 or Catalyst 9800 WLC, receives a RADIUS `Access-Accept` carrying both `url-redirect-acl` and a dynamically stamped `url-redirect` URL containing the switch `Audit-Session-ID`, intercepts clear-text browsing for portal authentication (Hotspot AUP, Self-Registered, or Sponsored), and completes via RADIUS CoA (`RFC 5176`) into a bounded guest Internet profile. Mastering the split between redirection exclusion (`url-redirect-acl`), packet filtering (`dACL`/VLAN ACL), and post-portal rule precedence prevents open guest bypasses and infinite redirect loops.',
      keyConcepts: [
        {
          term: 'Two-Phase CWA Authorization Lifecycle (`MAB Redirect` -> `CoA Promotion`)',
          detail:
            'Phase 1 matches `Wireless_MAB` or `Wired_MAB` when the endpoint MAC is absent from `GuestEndpoints` (or lacks an active portal flow), returning `Cisco-AVPair = url-redirect-acl=ACL_CWA_REDIRECT` and `url-redirect=https://guest.corp.example:8443/portal/gateway?sessionId=<SessionID>&portal=<ID>`. Phase 2 fires after portal acceptance: ISE writes the guest MAC into `GuestEndpoints`, sends `CoA-Reauth` (UDP/1700), and the switch re-evaluates MAB against a higher-precedence `GuestEndpoints` rule returning `DACL_GUEST_INTERNET` without any redirect attributes.'
        },
        {
          term: 'Hotspot (AUP) vs Self-Registered vs Sponsored Guest Portals',
          detail:
            'Hotspot portals require only Acceptable Use Policy (AUP) acceptance (or a shared access code) with zero individual identity attribution—ideal for visitor lobbies. Self-Registered portals collect guest metadata (name, email, phone) with optional SMS/SMTP OTP or auto-approval. Sponsored portals enforce corporate accountability: employees inside mapped AD `SponsorGroups` create or approve time-bound accounts (`GuestType`, e.g., 8h Daily vs 7d Contractor) with automated ISE purge policies.'
        },
        {
          term: 'IOS-XE `url-redirect-acl` Syntax vs Pre-Auth Access Control (`dACL`)',
          detail:
            'On Catalyst 9300 and Catalyst 9800 IOS-XE, `url-redirect-acl` strictly governs HTTP/HTTPS interception—NOT packet drop security: `deny` excludes traffic from redirection (allowing DNS UDP/53, DHCP UDP/67-68, and PSN `:8443` directly), while `permit` triggers portal redirection. Because `deny` does not block lateral RFC 1918 traffic, production designs always attach a separate pre-auth `dACL` (or guest VLAN edge ACL) permitting only DHCP, DNS, and PSN `:8443` while denying internal corporate subnets.'
        },
        {
          term: 'Embedded `ip http server` / `ip http secure-server` on Wired & Wireless NADs',
          detail:
            'Even though ISE hosts the actual guest portal HTML/TLS page, the Catalyst 9300 switch or Catalyst 9800 WLC must run its local web-intercept engine (`ip http server` and `ip http secure-server` on wired C9300; `parameter-map type webauth global` on C9800) to spoof the initial `HTTP 302` redirect response containing the `url-redirect` target.'
        },
        {
          term: 'Endpoint MAC Caching (`AUP` / `Device Registration`) & Purge Policies',
          detail:
            'Configuring Guest Portal `Guest Device Registration` or Hotspot `Endpoint Identity Group` caching allows returning guests to bypass repeated portal prompts for `X` hours (`GuestType` maximum access duration). Scheduled ISE Purge Rules (`Administration > Identity Management > Settings > Endpoint Purge`) remove expired `GuestEndpoints` records daily so stale MACs do not inherit permanent bypasses.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: In a CWA policy flow, the `Audit-Session-ID` inside `url-redirect` binds the HTTP portal submission on TCP/8443 directly to the original layer-2 session on the switch/WLC. Once the guest clicks Accept or enters sponsored credentials, the PSN servicing TCP/8443 looks up the session owner in MnT/session-cache and sends a `CoA-Reauth` back to the NAD. Placing the `GuestEndpoints` (or `Guest Flow = Authenticated`) authorization rule ABOVE the initial CWA Redirect rule guarantees the re-authenticated MAB lands on internet-only access instead of looping back to the portal.',
        'Preconditions: Isolate guest traffic into a dedicated Guest VRF or dedicated Guest VLAN with zero direct routing into corporate RFC 1918 servers; deploy DHCP, DNS, and NTP on the guest subnet; verify `ip http server` / `ip http secure-server` (or C9800 `webauth` global parameter-map) is enabled; ensure `aaa server radius dynamic-author` trusts every ISE PSN IP on UDP/1700; and confirm `url-redirect-acl` names match ISE Authorization Profile strings with exact case sensitivity.',
        'Platform Limits: Catalyst 9300 switches support wired web-auth redirection across IBNS 2.0 `MAB` sessions, though high-rate HTTPS-redirect interception consumes control-plane CPU (`HTTP/HTTPS intercept` punts) compared to HTTP-only redirect triggers. Catalyst 9800 WLCs enforce per-client webauth state tables and scale CWA across thousands of concurrent guests when `local-switching` FlexConnect APs still route portal/DNS traffic cleanly to the central PSN or local guest DMZ.',
        'Operational Risk Warning: Never terminate Guest CWA onto a shared corporate SVI without an enforced Guest VRF or restrictive pre-auth/post-auth dACL/firewall—an `url-redirect-acl` `deny ip any host <PSN>` rule only skips redirection, meaning omitting the companion security ACL allows unauthenticated visitors to reach internal hosts directly over non-HTTP ports (SSH, SMB, RDP)!',
        'Deterministic Rollback: If a CWA portal or CoA rollout strands lobby visitors, temporarily disable the faulty CWA Authorization Profile rule or switch the guest WLAN/port policy back to an isolated guest-internet-only ACL while keeping RFC 1918 deny statements intact, then clear stranded sessions via `clear access-session interface <if>` or `wireless client mac-address <mac> deauthenticate`.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 Wired CWA Redirect ACL, Pre-Auth Security & IBNS 2.0 Policy',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 + ISE 3.4)',
          code: `! === 1. Enable IOS-XE HTTP Intercept Engine & CoA ===
ip http server
ip http secure-server
!
aaa server radius dynamic-author
 client 10.200.50.21 server-key 7 <REDACTED>
 client 10.200.50.22 server-key 7 <REDACTED>
!
! === 2. Redirect ACL (deny = bypass redirect, permit = intercept to ISE) ===
ip access-list extended ACL_CWA_REDIRECT
 deny udp any any eq domain
 deny udp any eq domain any
 deny udp any eq bootpc any eq bootps
 deny udp any eq bootps any eq bootpc
 deny ip any host 10.200.50.21
 deny ip any host 10.200.50.22
 permit tcp any any eq www
 permit tcp any any eq 443
!
! === 3. IBNS 2.0 Guest Port Policy (MAB triggers CWA, CoA promotes) ===
policy-map type control subscriber PM_GUEST_CWA
 event session-started match-all
  10 class always do-until-failure
   10 authenticate using mab priority 10
!
interface GigabitEthernet1/0/24
 description LOBBY-GUEST-KIOSK-PORT
 switchport access vlan 400
 switchport mode access
 access-session host-mode multi-auth
 access-session port-control auto
 access-session closed
 mab
 device-tracking attach-policy DT_ACCESS_POLICY
 service-policy type control subscriber PM_GUEST_CWA`
        },
        {
          title: 'Catalyst 9800 WLC CWA WLAN & Verification + Simulated Evidence',
          platform: 'Cisco IOS-XE 17.15 (C9800 WLC / C9300)',
          code: `! === C9800 CWA WLAN & Webauth Parameter-Map ===
parameter-map type webauth global
 virtual-ip ipv4 192.0.2.1
 trustpoint TP_WEBAUTH_LOCAL
!
wlan WLAN_GUEST_CWA 20 Corp-Guest
 mac-filtering ISE_RADIUS_MAB
 security web-auth
 security web-auth parameter-map global
 no shutdown
!
! === Verification Commands ===
show access-session interface GigabitEthernet1/0/24 details
show wireless client mac-address 0050.5689.1a22 detail
show aaa dynamic-author statistics
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-LOBBY-01# show access-session interface GigabitEthernet1/0/24 details
! Interface:  GigabitEthernet1/0/24
! MAC Address: 0050.5689.1a22  IPv4 Address: 10.40.0.55
! Status: Authorized   Domain: DATA   Oper host mode: multi-auth
! Session ID: 0AC8320B0000014A5E912C02
! Method status list:  mab  Authc Success
! Server Policies:
!   ACS ACL: xACSACLx-IP-ACL_CWA_PREAUTH-6712a901
!   URL-Redirect ACL: ACL_CWA_REDIRECT
!   URL-Redirect: https://guest.corp.example:8443/portal/gateway?sessionId=0AC8320B0000014A5E912C02&portal=d1a4...
!
! [After Sponsor/AUP Accept -> CoA-Reauth received from PSN 10.200.50.21]
! C9300-LOBBY-01# show access-session interface GigabitEthernet1/0/24 details
! Server Policies:
!   ACS ACL: xACSACLx-IP-DACL_GUEST_INTERNET-6712b110
!   (No URL-Redirect / URL-Redirect ACL active)`
        }
      ],
      expected:
        'Simulated evidence: Initial `show access-session` output displays `mab Authc Success` paired with `URL-Redirect ACL: ACL_CWA_REDIRECT`, `URL-Redirect: https://guest.corp.example:8443/...sessionId=0AC8320B...`, and a restrictive pre-auth `ACS ACL`; after portal completion, ISE sends `CoA-Reauth` and the refreshed session replaces the redirect with `DACL_GUEST_INTERNET`.',
      comparisonTable: {
        title: 'Cisco ISE 3.4 Guest Portal Types & Operational Trade-Offs',
        headers: ['Portal Mode', 'Identity Verification', 'Operational Overhead', 'Audit & Expiry Behavior'],
        rows: [
          ['Hotspot (AUP / Access Code)', 'None (click-through AUP or shared code)', 'Lowest; zero helpdesk involvement', 'MAC-only attribution; short purge window (4–24h)'],
          ['Self-Registered Guest', 'Email/SMS OTP or auto-approve form', 'Low–Moderate; relies on SMTP/SMS gateway', 'Logs guest-supplied metadata; configurable max days'],
          ['Sponsored Guest', 'Corporate Sponsor (AD/Entra) approval', 'Moderate; requires Sponsor Group RBAC', 'Strongest compliance audit trail (`Sponsor` + `Guest`)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Guest finishes the ISE Hotspot/Sponsored portal and sees "Network access granted", yet subsequent HTTP requests redirect back to the portal',
          causes: [
            'ISE Authorization Policy placed the initial `CWA_Redirect` rule above the `GuestEndpoints` / `Guest Flow` post-portal permit rule.',
            'CoA UDP/1700 from the ISE PSN was dropped or NAKed (`Session Not Found` or missing `dynamic-author` trust), leaving the switch stuck with old `url-redirect` state.'
          ],
          resolution: [
            'Verify ISE Policy Set rule precedence: `GuestEndpoints` (with `PortalUser` / `GuestFlow` condition) must evaluate BEFORE the fallback `MAB_CWA_Redirect` rule.',
            'Run `show aaa dynamic-author statistics` on the Catalyst switch/WLC to check CoA receipts vs `NAK`s, and confirm all PSN IPs exist under `aaa server radius dynamic-author`.'
          ]
        },
        {
          symptom:
            'Wired or wireless guest obtains an IP address via DHCP, but the browser spins indefinitely instead of opening `https://guest.corp.example:8443`',
          causes: [
            '`ACL_CWA_REDIRECT` omitted `deny ip any host <PSN-IP>` or `deny udp any any eq domain`, causing the switch/WLC to redirect portal/DNS packets back into a loop.',
            '`ip http server` / `ip http secure-server` was disabled on the Catalyst 9300 switch, preventing local `HTTP 302` redirect injection.'
          ],
          resolution: [
            'Ensure `ACL_CWA_REDIRECT` starts with explicit `deny` lines for DNS (UDP/53), DHCP, and every ISE PSN IP before `permit tcp any any eq www` / `443`.',
            'Verify `ip http server` and `ip http secure-server` on wired Catalyst switches and test `nslookup guest.corp.example` from the guest VLAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does ISE embed the switch\'s Audit Session ID inside the CWA url-redirect query string, and what breaks if a proxy or NAT alters that parameter?',
          a: 'The `sessionId` token maps the out-of-band HTTPS form submission on TCP/8443 back to the exact NAD IP, port/WLAN, and active L2 session stored in ISE. If an inline reverse proxy strips or rewrites query parameters, or if `Audit-Session-ID` is missing from RADIUS Accounting, the PSN cannot correlate the guest login to a switch session and fails to fire `CoA-Reauth`.',
          difficulty: 'Principal'
        },
        {
          q: 'How do Hotspot AUP, Self-Registered Guest, and Sponsored Guest portals differ in GuestEndpoints identity lifecycle, purge schedules, and audit attribution?',
          a: 'Hotspot records only the endpoint MAC inside `GuestEndpoints` for short AUP caching without individual accountability. Self-Registered portals create a `GuestUser` entry tied to guest-entered email/SMS fields with configurable OTP validation. Sponsored portals enforce corporate accountability by requiring an authenticated AD/Entra employee in a mapped `SponsorGroup` to create or approve the `GuestUser` and assign `GuestType` expiry before ISE purges both the user and cached MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'On a Catalyst 9300 performing wired CWA, why is enabling ip http server (and ip http secure-server) mandatory even though the ISE PSN hosts the actual guest portal?',
          a: 'The Catalyst 9300 switch must intercept the endpoint\'s outbound TCP/80 (or TCP/443) connection in software and synthesize the `HTTP 302 Found` redirect pointing to `https://guest.corp.example:8443/...`. Without IOS-XE\'s embedded HTTP/HTTPS server running, the switch cannot reply to the intercepted TCP socket to deliver the redirect URL.',
          difficulty: 'Senior'
        },
        {
          q: 'Why must an architect pair url-redirect-acl with a separate pre-authentication dACL instead of relying on the redirect ACL alone to isolate unauthenticated guests?',
          a: 'On IOS-XE, `url-redirect-acl` only decides which flows are intercepted vs bypassed—a `deny` entry simply means "forward normally without redirecting," NOT "drop." Without a companion pre-auth `dACL` (or guest firewall policy) blocking RFC 1918 corporate ranges, unauthenticated guests could send SSH, SMB, or ICMP directly to internal servers.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Build Wired/Wireless CWA with Sponsor Approval & Pre-Auth Isolation',
        objectives: [
          'Configure `ACL_CWA_REDIRECT` and a pre-auth `dACL` enforcing strict isolation before portal login.',
          'Validate `MAB -> url-redirect -> CoA-Reauth -> GuestEndpoints` transition in `show access-session` and ISE Live Logs.'
        ],
        steps: [
          'Create `ACL_CWA_REDIRECT` with `deny` statements for DHCP, DNS, and PSN IPs followed by `permit tcp any any eq www` and `eq 443` on a lab Catalyst 9300.',
          'Attach `PM_GUEST_CWA`, verify `ip http server` and `dynamic-author` trust, and connect a test client; confirm `show access-session details` displays `url-redirect` and pre-auth `dACL`.',
          'Attempt an internal RFC 1918 ping (expect dropped by pre-auth `dACL`), load a plain HTTP test page to trigger the portal, complete Sponsored login, and verify `CoA-Reauth` clears `url-redirect` and activates `DACL_GUEST_INTERNET`.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Guest and Secure WiFi',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_guest.html'
        },
        {
          label: 'Catalyst 9300 Security Configuration Guide — Web-Based Authentication (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_web_based_authentication.html'
        },
        {
          label: 'RFC 5176 — Dynamic Authorization Extensions to RADIUS (CoA)',
          url: 'https://www.rfc-editor.org/info/rfc5176'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 2. ise-cwa-portal-tls-cert-dns-hsts
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    guestPostureSub,
    {
      id: 'ise-cwa-portal-tls-cert-dns-hsts',
      title: 'CWA Portal TLS PKI, Public SAN Certificates, Split-Horizon DNS, Port 8443/443 & HSTS / CNA Engineering',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Eliminate HSTS hard-block TLS errors and Captive Network Assistant (CNA) stalls on unmanaged guest devices by deploying Public-CA SAN certificates, Split-Horizon DNS for `guest.corp.example`, dedicated portal IP/Port 443 bindings, and RFC 8910 DHCP Option 114.',
      tags: [
        'ISE 3.4',
        'TLS 1.3',
        'HSTS',
        'Public PKI',
        'Split-Horizon DNS',
        'CNA',
        'RFC 8910',
        'Portal Cert'
      ],
      overview:
        'Modern visitor smartphones and laptops enforce strict TLS validation, Certificate Transparency, and HTTP Strict Transport Security (HSTS) preload lists (`*.corp.example`, `.app`, `.dev`). If an ISE CWA portal presents a self-signed certificate, an internal Enterprise Sub-CA certificate, or an IP-literal URL (`https://10.200.50.21:8443`), unmanaged guest browsers refuse connection with un-bypassable HSTS errors—even before the guest sees an AUP button. Senior architects solve this deterministically with a publicly trusted CA certificate bound specifically to ISE `Portal` usage with wildcard or FQDN `SAN`s, Split-Horizon DNS resolving `guest.corp.example` to the local/regional PSN Guest interface, clean TCP/443 vs TCP/8443 portal interface separation, and RFC 8910 Captive Portal API discovery.',
      keyConcepts: [
        {
          term: 'Public CA Certificate (`Portal` Usage) vs Internal Enterprise PKI (`Admin` / `EAP`)',
          detail:
            'Corporate endpoints trust the internal Enterprise Root CA via GPO/MDM, so `EAP Authentication` and `Admin` certs use internal PKI. Unmanaged guest phones do NOT trust your internal CA: the ISE `Portal` certificate role MUST be signed by a globally trusted Public CA (DigiCert/Sectigo/GlobalSign) with `DNS: guest.corp.example` (or regional `ise-psn01.corp.example` + wildcard `*.guest.corp.example`) in Subject Alternative Name (`SAN`).'
        },
        {
          term: 'HSTS (`Strict-Transport-Security`) Hard-Lock Mechanics',
          detail:
            'When a domain (or parent apex domain with `includeSubDomains`) sets HSTS, browsers prohibit click-through warnings on TLS errors (`NET::ERR_CERT_AUTHORITY_INVALID`, `SAN` mismatch, or expired leaf). Similarly, redirecting directly to an IP address fails RFC 5280 hostname matching and triggers immediate rejection on iOS/Android Captive Network Assistant (CNA).'
        },
        {
          term: 'Split-Horizon DNS & Regional PSN Portal Affinity',
          detail:
            'Guest DHCP scopes distribute internal/DMZ DNS resolvers configured with a Split-Horizon zone where `guest.corp.example` resolves to the nearest ISE PSN Guest VIP/IP (`10.200.50.21`) rather than a public internet IP. In multi-PSN setups without an HTTPS reverse proxy, ISE redirects via the configured `Portal FQDN` (`Certificate Subject/SAN`)—so DNS for each site must resolve `guest.corp.example` to a PSN that holds the live `Audit-Session-ID` or shares session context via PSN node group/LB.'
        },
        {
          term: 'TCP Port `8443` vs Port `443` Portal Binding & Dual-NIC Separation',
          detail:
            'By default, ISE binds Guest Portals to TCP/8443 so they do not collide with the Admin GUI/API on TCP/443 on `GigabitEthernet 0`. To serve Guest Portals on corporate-firewall-friendly TCP/443 (`https://guest.corp.example/portal/...`—avoiding outbound guest-proxy blocks on `:8443`), configure a secondary PSN interface (`GigabitEthernet 1` or virtual NIC IP) dedicated solely to Portal traffic on Port 443 and bind the Guest Portal to that interface.'
        },
        {
          term: 'Captive Network Assistant (CNA) & RFC 8910 DHCP Option 114',
          detail:
            'Apple (`captive.apple.com`), Android (`connectivitycheck.gstatic.com`), and Windows (`www.msftconnecttest.com`) issue lightweight HTTP probes immediately after DHCP to detect captive portals and pop open the CNA sheet. Supporting RFC 8910 (`DHCP Option 114` returning `https://guest.corp.example:8443/...` or API JSON) triggers native OS captive-portal launch even when background HTTPS probes cannot intercept cleanly.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: A guest CWA flow only completes cleanly if the DNS name returned in `url-redirect`, the `SAN` inside the ISE `Portal` certificate, and the PSN IP receiving the HTTPS TCP/443 or TCP/8443 handshake match end-to-end. Crucially, if ISE PSN nodes sit behind a load-balanced HTTPS VIP (`guest.corp.example`), persistence MUST keep the client on the PSN that holds the guest portal session, OR the ISE PSN must sit in a shared `PSN Node Group` (`CoA` / session state coordination) or terminate HTTPS cleanly without breaking `sessionId` routing.',
        'Preconditions: Confirm `guest.corp.example` has a valid Public CA TLS certificate (`Server Authentication` EKU `1.3.6.1.5.5.7.3.1`, validity <= 398 days, full intermediate chain installed in ISE `Trusted Certificates`), verify Guest DHCP DNS resolves `guest.corp.example` to the PSN Guest interface, ensure `ACL_CWA_REDIRECT` denies TCP/UDP 53 and the PSN Guest IP from interception, and verify outbound firewall rules permit CRL/OCSP checks if guests validate revocation.',
        'Platform Limits: Apple iOS/macOS enforces strict `825`-day (and Public CA `398`-day / upcoming `200->47`-day) maximum certificate lifetimes, requires `SHA-256+`, and checks `SAN` exclusively (ignoring legacy `CN`). Additionally, C9800 WLC local `webauth` global trustpoints used for HTTPS redirection (`webauth-http-enable` / HTTPS intercept) cannot spoof arbitrary external HTTPS websites (`https://google.com`) without throwing a certificate mismatch warning—meaning OS CNA plain-HTTP probes (`captive.apple.com`) remain the primary clean trigger.',
        'Operational Risk Warning: NEVER bind a single IP/NIC (`GigabitEthernet 0`) to both Admin GUI TCP/443 and Public Guest Portal TCP/443—doing so exposes ISE administrative endpoints on guest-facing VLANs or breaks admin management access during portal certificate rotation. Also avoid putting `Strict-Transport-Security: max-age=31536000; includeSubDomains` on the apex `corp.example` domain if an internal-CA portal shares `*.corp.example`!',
        'Deterministic Rollback: Keep the previous valid Public CA Portal certificate backed up in ISE (`System Certificates`) and preserve port `8443` portal binding until port `443` (`GigabitEthernet 1`) and Split-Horizon DNS cutover are verified from a non-domain smartphone; revert DNS `A` record and ISE Portal interface/port setting to restore `8443` within 60 seconds.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE Guest DHCP Scope with RFC 8910 Option 114 & Split-DNS Portal Readiness',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300/9500 DHCP & CWA)',
          code: `! === 1. Guest DHCP Scope with Split-Horizon DNS & RFC 8910 Option 114 ===
ip dhcp pool POOL_GUEST_LOBBY
 network 10.40.0.0 255.255.252.0
 default-router 10.40.0.1
 dns-server 10.200.50.53 10.200.51.53
 domain-name guest.corp.example
 lease 0 4 0
 ! Option 114 (RFC 8910 Captive Portal URI)
 option 114 ascii "https://guest.corp.example/portal/gateway?portal=lobby"
!
! === 2. C9800 / C9300 Redirect ACL Permitting Direct PSN Port 443 + 8443 Bypass ===
ip access-list extended ACL_CWA_REDIRECT
 deny udp any any eq domain
 deny udp any eq domain any
 deny udp any eq bootpc any eq bootps
 deny ip any host 10.200.52.21
 deny ip any host 10.200.52.22
 permit tcp any any eq www
!
! === 3. Pre-Auth Security dACL Applied Simultaneously (on ISE Policy) ===
! permit udp any eq bootpc any eq bootps
! permit udp any any eq domain
! permit tcp any host 10.200.52.21 eq 443
! permit tcp any host 10.200.52.21 eq 8443
! deny ip any 10.0.0.0 0.255.255.255
! deny ip any 172.16.0.0 0.15.255.255
! deny ip any 192.168.0.0 0.0.255.255`
        },
        {
          title: 'Portal TLS Chain, SAN & CNA Redirect Verification + Simulated Output',
          platform: 'OpenSSL 3.x / IOS-XE 17.15 / ISE 3.4 CLI (Simulated)',
          code: `# Verify ISE Guest Portal TLS Chain, SAN & Expiry from Guest Subnet
openssl s_client -connect guest.corp.example:443 -servername guest.corp.example </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates -ext subjectAltName
dig +short guest.corp.example @10.200.50.53
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! $ openssl s_client -connect guest.corp.example:443 -servername guest.corp.example
! subject=CN = guest.corp.example
! issuer=C = US, O = Public Trust CA, CN = Public TLS RSA CA G2
! notBefore=Oct 01 00:00:00 2026 GMT
! notAfter=Oct 01 23:59:59 2027 GMT
! X509v3 Subject Alternative Name:
!     DNS:guest.corp.example, DNS:guest-eu.corp.example
! Verify return code: 0 (ok)
!
! $ dig +short guest.corp.example @10.200.50.53
! 10.200.52.21`
        }
      ],
      expected:
        'Simulated evidence: `openssl s_client` confirms `Verify return code: 0 (ok)` with a Public CA issuer, valid 365-day window, and matching `DNS:guest.corp.example` SAN; `dig` confirms Split-Horizon DNS returns the dedicated PSN Guest interface `10.200.52.21` on port `443`.',
      comparisonTable: {
        title: 'ISE Guest Portal Certificate & Binding Design Options',
        headers: ['Design Choice', 'Unmanaged Phone Behavior', 'HSTS / CNA Compatibility', 'Operational Requirement'],
        rows: [
          ['Self-Signed / Internal Sub-CA Cert', 'Blocked (`Untrusted Authority`)', 'Fails hard under HSTS domains', 'Only usable for managed corporate endpoints'],
          ['IP Literal Redirect (`10.200.50.21`)', 'SAN IP mismatch on mobile OS', 'Breaks CNA & modern TLS checks', 'Legacy anti-pattern; avoid in production'],
          ['Public CA SAN + `Gi0` Port `8443`', 'Trusted cleanly by iOS/Android', 'Works unless outbound `:8443` filtered', 'Needs Split-DNS `guest.corp.example` -> PSN'],
          ['Public CA SAN + Dedicated `Gi1` Port `443`', 'Trusted cleanly; zero port friction', 'Optimal CNA + corporate proxy bypass', 'Dedicated Guest NIC/IP isolating Admin GUI']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Guest iPhones open CNA and immediately display "Cannot Verify Server Identity" with no "Trust" bypass button',
          causes: [
            'ISE `Portal` certificate role is bound to the internal Enterprise Sub-CA or self-signed cert instead of a Public CA cert, or an intermediate CA certificate is missing from the ISE certificate chain.',
            'Parent domain `corp.example` pushes HSTS `includeSubDomains`, locking out untrusted `*.corp.example` certs.'
          ],
          resolution: [
            'Install the Public CA intermediate + root into ISE `Trusted Certificates` and bind a Public-CA leaf cert (`SAN = guest.corp.example`) specifically to the `Portal` role (using a separate neutral domain if `corp.example` carries HSTS preload).'
          ]
        },
        {
          symptom:
            'Portal certificate validates cleanly via `openssl`, yet guests receive `404` or `Session Expired` when redirected to `guest.corp.example` across two PSNs',
          causes: [
            'Round-robin DNS returned `PSN-2` (`10.200.52.22`) for `guest.corp.example` while `PSN-1` (`10.200.52.21`) handled the initial MAB `Access-Request` and created the redirect `sessionId`, without a shared PSN Node Group or sticky LB.'
          ],
          resolution: [
            'Configure an ISE `PSN Node Group` (or ensure the switch points to a regional PSN matching the local Split-DNS record / sticky HTTPS VIP persistence) so portal requests hit the PSN owning the active RADIUS session.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does using an internal Enterprise Sub-CA certificate on an ISE Guest CWA Portal cause unrecoverable HSTS browser blocks on visitor smartphones even when guests try to click "Proceed anyway"?',
          a: 'Unmanaged visitor phones lack your Enterprise Root CA in their OS trust store. When `corp.example` (or an HSTS preload domain) advertises `Strict-Transport-Security` with `includeSubDomains`, browsers convert untrusted-issuer errors into fatal TLS stops without a user-override button.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you safely serve an ISE Guest or Sponsor Portal on TCP/443 without colliding with the ISE Admin GUI or exposing ISE management APIs on guest VLANs?',
          a: 'Dedicated interface separation: keep ISE Management/Admin GUI (`TCP/443`) on `GigabitEthernet 0` inside the management VRF/subnet, configure a secondary PSN NIC (`GigabitEthernet 1`) inside a guest/portal DMZ subnet, bind Guest Portals to `Gi1` on TCP/443, and block `Gi0` completely from guest VLANs.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do modern iOS/Android Captive Network Assistant (CNA) mini-browsers fail or hang when a CWA redirect ACL intercepts DNS or allows HTTPS redirect without TLS interception caveats?',
          a: 'Operating systems rely on plain-HTTP canary probes (`captive.apple.com`, `connectivitycheck.gstatic.com`) to trigger CNA. Intercepting DNS breaks resolution of `guest.corp.example`, while intercepting arbitrary HTTPS domains (`google.com`) fails TLS because the switch/WLC cannot hold a valid certificate for third-party domains.',
          difficulty: 'Senior'
        },
        {
          q: 'What role does Split-Horizon DNS play in CWA when guest.corp.example resolves internally for corporate laptops yet must reach the regional ISE PSN portal IP for external visitors?',
          a: 'Split-Horizon DNS ensures guest VLAN resolvers answer `guest.corp.example` with the local/regional ISE PSN Guest IP (`10.200.52.21`) matching the Public CA `SAN`, while public DNS outside the building does not expose private RFC 1918 PSN addresses or misroute external traffic.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Public-SAN Portal Cert, Split-DNS & Port 443 Binding',
        objectives: [
          'Inspect ISE `Portal` certificate `SAN`, intermediate chain, and HSTS header behavior using `openssl`.',
          'Test Split-Horizon DNS affinity and RFC 8910 Option 114 URI discovery from an isolated guest VLAN.'
        ],
        steps: [
          'Verify `dig guest.corp.example` from the guest VLAN returns the dedicated Guest PSN VIP/NIC rather than an unreachable public IP.',
          'Run `openssl s_client -connect guest.corp.example:443 -servername guest.corp.example` and verify `Verify return code: 0 (ok)` plus `DNS:guest.corp.example` in SAN.',
          'Confirm `curl -I http://captive.apple.com` on a pre-auth guest port receives an immediate `HTTP 302` redirect to `https://guest.corp.example/...` without TLS warnings.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Guest and Secure WiFi',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_guest.html'
        },
        {
          label: 'RFC 5280 — Internet X.509 PKI Certificate Profile',
          url: 'https://www.rfc-editor.org/info/rfc5280'
        },
        {
          label: 'RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3',
          url: 'https://www.rfc-editor.org/info/rfc8446/'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 3. ise-byod-native-supplicant-dual-ssid
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    guestPostureSub,
    {
      id: 'ise-byod-native-supplicant-dual-ssid',
      title: 'ISE BYOD Onboarding: Dual-SSID vs Single-SSID Flows, Native Supplicant Provisioning (NSP), SCEP/EST & MAC Randomization',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Design self-service employee BYOD onboarding on ISE 3.4 using Dual-SSID vs Single-SSID transitions, Native Supplicant Provisioning (NSP), SCEP/EST certificate issuance into `RegisteredDevices`, and MAC randomization defenses.',
      tags: [
        'ISE 3.4',
        'BYOD',
        'NSP',
        'Dual-SSID',
        'SCEP',
        'EST',
        'MAC Randomization',
        'EAP-TLS'
      ],
      overview:
        'Enterprise BYOD removes insecure shared Wi-Fi PSKs by provisioning personal iOS, Android, macOS, and Windows devices with individual X.509 `EAP-TLS` certificates via a self-service portal. Cisco ISE 3.4 orchestrates Native Supplicant Provisioning (NSP) through a browser redirect, enrolling certificates either via ISE\'s Internal CA (`EST`/`SCEP`) or proxying `SCEP` (`RFC 8894`) / `EST` (`RFC 7030`) requests to Microsoft AD CS—then placing the device in `RegisteredDevices` and enforcing device-count quotas via the `My Devices` Portal. However, poor SSID architecture (Single-SSID disconnects) and modern OS **MAC Randomization (Private Wi-Fi Address)** silently fracture `RegisteredDevices` identity unless architects bind identity to X.509 SAN attributes and push managed Wi-Fi payloads disabling per-network MAC rotation.',
      keyConcepts: [
        {
          term: 'Dual-SSID (`BYOD-Setup` -> `CORP-802.1X`) vs Single-SSID Onboarding',
          detail:
            'Dual-SSID uses an open/guest-style onboarding SSID (`Corp-Onboarding` with CWA) solely to authenticate the user via AD/Entra, install the NSP Wi-Fi + EAP-TLS profile, and instruct the user/profile to join `Corp-Secure` (`WPA3/WPA2-Enterprise EAP-TLS`). Single-SSID runs `PEAP-MSCHAPv2` first on `Corp-Secure`, launches CWA NSP inside the browser, fires `CoA`, and reprovisions the SAME SSID to `EAP-TLS`—which frequently causes supplicant credential cache races on Windows/macOS.'
        },
        {
          term: 'Native Supplicant Provisioning (NSP) & OS Wizards',
          detail:
            'ISE detects the endpoint OS via HTTP User-Agent and launches platform-specific provisioning: Apple iOS/macOS downloads a signed `.mobileconfig` XML profile (Wi-Fi SSID + `EAP-TLS` cert + trusted RADIUS Root CA); Windows/Android launch Cisco Network Setup Assistant (`SPW`) over HTTPS/TCP `:8905`/`:8443` to generate the RSA/ECDSA keypair locally on the device TPM/Keychain and submit a CSR.'
        },
        {
          term: 'ISE Internal CA vs SCEP (`RFC 8894`) / EST (`RFC 7030`) Proxy to AD CS',
          detail:
            'ISE 3.4 Internal CA issues BYOD certs directly (`EST` over TLS for modern clients, `SCEP` for legacy/iOS) with zero external NDES dependency and automatic OCSP verification inside ISE. Alternatively, configuring ISE as an SCEP/EST proxy to an enterprise Sub-CA (AD CS) centralizes PKI auditing and CRLs in one corporate CA hierarchy—while keeping NDES isolated behind ISE.'
        },
        {
          term: 'MAC Randomization (Private Wi-Fi Address) & X.509 SAN Identity Binding',
          detail:
            'iOS 14+, Android 11+, and Windows 11 enable randomized MAC addresses per SSID by default. If a user onboards on `Corp-Onboarding` with Random MAC `A` and connects to `Corp-Secure` with Random MAC `B`, `RegisteredDevices` MAC checks fail and `My Devices` shows phantom entries! Mitigation: (1) `.mobileconfig` sets `DisableAssociationMACRandomization = true` for `Corp-Secure`, and (2) ISE Authorization checks the certificate\'s `SAN` (`ISE-GUID` / `UserPrincipalName`) + CA Issuer rather than relying purely on `Endpoint Identity Group = RegisteredDevices` MAC lookups.'
        },
        {
          term: '`My Devices Portal` Quotas & Immediate Certificate Revocation',
          detail:
            'Employees manage personal laptops/phones in the ISE `My Devices Portal` (e.g., max 3 active BYOD devices per AD user). Marking a lost phone "Lost/Stolen" in `My Devices` triggers immediate OCSP revocation on ISE Internal CA (`CRL`/OCSP) plus an `ANC` / `CoA-Terminate` drop across all active PSN sessions.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Dual-SSID BYOD remains the gold standard for enterprise stability because the onboarding network (`Corp-Onboarding`) never changes its Layer-2/EAP security settings mid-session: the user authenticates once via browser (`AD`/`SAML`), downloads the EAP-TLS certificate and `.mobileconfig` / NSP profile, and cleanly associates to `Corp-Secure` with mutual TLS. Always validate that the RADIUS server certificate presented on `Corp-Secure` is explicitly bundled in the NSP `.mobileconfig` payload so the BYOD device does not prompt "Trust Unknown RADIUS Certificate?" on first connect.',
        'Preconditions: Install a valid Public CA cert for the BYOD Portal (or ensure corporate MDM pre-trusts internal CA), confirm `EST`/`SCEP` ports (`TCP/8443` and `TCP/8905` for Windows/Android SPW) are permitted in `ACL_BYOD_REDIRECT` and firewall policies, configure `RegisteredDevices` + `LostDevices` policy rule ordering in `Policy Sets`, and ensure ISE Internal CA root/sub-CA chains are synced across all PSNs.',
        'Platform Limits: Android 11+ prohibits silent installation of CA and client certificates via unmanaged browser flows (`KEY_CHAIN` requires explicit user PIN confirmation and manual "Trust/Save" step in Android Wi-Fi settings), while ChromeOS and Linux require manual NSP/CA onboarding docs. Windows/macOS NSP agents require TLS 1.2/1.3 alignment and unobstructed OCSP/CDP reachability if AD CS issues the leaf certificates.',
        'Operational Risk Warning: NEVER mix `BYOD` personal device certificates onto the exact same `Authorization Policy` tier as corporate MDM-managed laptops unless differentiated by `Certificate Template` / `SAN` / `AD Machine Auth` (`TEAP EAP-Chaining`)! Otherwise, an employee can export or reuse an unmanaged BYOD cert to bypass corporate VLAN/SGT restrictions.',
        'Deterministic Rollback: If an NSP upgrade or SCEP proxy failure breaks BYOD onboarding, disable the `BYOD` Portal redirect rule in ISE Policy Sets while leaving existing `EAP-TLS` BYOD certificates functional, and temporarily direct stranded users to the Guest Sponsor portal until `EST`/`SCEP` CSR issuance is restored.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9800 Dual-SSID BYOD Architecture (`Corp-Onboarding` CWA + `Corp-Secure` EAP-TLS)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9800 WLC)',
          code: `! === 1. Onboarding WLAN (Open + MAB CWA Redirect to ISE BYOD Portal) ===
wlan WLAN_BYOD_SETUP 31 Corp-Onboarding
 mac-filtering ISE_RADIUS_MAB
 security web-auth
 security web-auth parameter-map global
 no security wpa
 no shutdown
!
! === 2. Production Secure WLAN (WPA2/WPA3-Enterprise 802.1X EAP-TLS) ===
wlan WLAN_CORP_8021X 32 Corp-Secure
 aaa-override
 nac
 security wpa wpa2 ciphers aes
 security wpa wpa3
 security wpa akm dot1x
 security dot1x authentication-list ISE_RADIUS_DOT1X
 no shutdown
!
! === 3. Redirect ACL for BYOD Onboarding + NSP Agent Ports (8443/8905) ===
ip access-list extended ACL_BYOD_REDIRECT
 deny udp any any eq domain
 deny udp any eq domain any
 deny udp any eq bootpc any eq bootps
 deny ip any host 10.200.52.21
 permit tcp any any eq www
 permit tcp any any eq 443`
        },
        {
          title: 'WLC BYOD Session Verification & NSP/SCEP Diagnostics + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 + ISE CLI (Simulated)',
          code: `show wlan summary
show wireless client mac-address 8a3c.41e2.9011 detail
show aaa servers
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! [Step 1: On Corp-Onboarding -> CWA MAB redirects user to BYOD NSP Portal]
! C9800-WLC-01# show wireless client mac-address 8a3c.41e2.9011 detail
! WLAN Profile Name: WLAN_BYOD_SETUP   Policy State: Run   Auth Method: MAB
! URL-Redirect ACL: ACL_BYOD_REDIRECT
! URL-Redirect: https://byod.corp.example:8443/portal/gateway?portal=byod_portal&sessionId=...
!
! [Step 2: User installs .mobileconfig (DisableMACRandomization=true) -> Joins Corp-Secure]
! C9800-WLC-01# show wireless client mac-address d461.9d02.4410 detail
! WLAN Profile Name: WLAN_CORP_8021X   Policy State: Run   Auth Method: 802.1X (EAP-TLS)
! ISE Identity: jdoe@corp.example (Issuer: ISE-BYOD-SubCA, SAN URI: ise-guid:4f88c210)
! Server Policies: Security-Group-Tag: 15 (BYOD_USERS)  ACS ACL: DACL_BYOD_LIMITED`
        }
      ],
      expected:
        'Simulated evidence: Initial client on `WLAN_BYOD_SETUP` runs `MAB` with `ACL_BYOD_REDIRECT`; after NSP `.mobileconfig` deployment and SCEP/EST certificate issuance, the device joins `WLAN_CORP_8021X` via `EAP-TLS` using `SAN URI: ise-guid:4f88c210` and receives `SGT 15 (BYOD_USERS)` + `DACL_BYOD_LIMITED`.',
      comparisonTable: {
        title: 'BYOD Onboarding Architecture Comparison: Dual-SSID vs Single-SSID',
        headers: ['Design Dimension', 'Dual-SSID (`Onboarding` + `Corp-Secure`)', 'Single-SSID (`Corp-Secure` PEAP -> EAP-TLS)'],
        rows: [
          ['Initial Auth Method', 'Open + MAB -> CWA Portal', '802.1X PEAP-MSCHAPv2 (or PSK) -> CWA'],
          ['OS Supplicant Friction', 'Low; clean switchover from Onboarding to Secure', 'High; Windows/macOS often cache PEAP creds & stall'],
          ['Windows Credential Guard Impact', 'Immune (onboarding uses HTTPS AD/SAML, final uses EAP-TLS)', 'SSO/cached hashes fail if PEAP-MSCHAPv2 used before EAP-TLS!'],
          ['MAC Randomization Sensitivity', 'Moderate (needs `.mobileconfig` + SAN GUID check)', 'High if MAC changes mid-CoA on same SSID']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Windows/Android devices open the BYOD portal cleanly, download the Network Setup Assistant, and then fail at "Certificate Enrollment Failed"',
          causes: [
            'Pre-auth dACL or firewall blocked TCP/8905 (Cisco NSP discovery/provisioning) or SCEP/EST endpoint on the PSN (`8443`).',
            'ISE SCEP proxy could not reach Microsoft AD CS NDES (`HTTP/HTTPS` challenge password mismatch or NDES template failure).'
          ],
          resolution: [
            'Permit TCP/8443 and TCP/8905 toward the PSN IP in both pre-auth dACL and edge firewalls.',
            'Test SCEP/EST health directly inside ISE (`Administration > System > Certificates > SCEP RA Profiles`) and inspect `ise-psc.log` for NDES challenge errors.'
          ]
        },
        {
          symptom:
            'iPhone completes BYOD onboarding cleanly on `Corp-Onboarding`, connects to `Corp-Secure` via EAP-TLS, yet matches `Unknown` / repeated onboarding instead of `BYOD_Users`',
          causes: [
            'iOS used a different randomized Private Wi-Fi Address MAC on `Corp-Secure` than on `Corp-Onboarding`, so `Endpoint Identity Group = RegisteredDevices` (MAC-keyed) failed to match.'
          ],
          resolution: [
            'Enable `DisableAssociationMACRandomization` in the ISE Apple NSP Wi-Fi profile, AND key the ISE BYOD Authorization rule on `Certificate Authentication Profile` + `SAN` / `BYOD Sub-CA Issuer` + `Logical Profile` rather than MAC address alone.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Single-SSID BYOD onboarding frequently confuse Windows/macOS supplicants and cause prolonged Wi-Fi drops compared to Dual-SSID BYOD onboarding?',
          a: 'Single-SSID requires the OS supplicant to first join via PEAP-MSCHAPv2 (whose cached SSO NTLM credentials are blocked under Windows Credential Guard), obtain a CWA browser redirect, download an NSP profile rewriting the *exact same SSID* to `EAP-TLS`, and survive a mid-flight RADIUS CoA. Windows/macOS supplicants frequently hold stale PEAP state or hang during SSID profile overwrite, whereas Dual-SSID keeps onboarding isolated from `Corp-Secure` EAP-TLS.',
          difficulty: 'Senior'
        },
        {
          q: 'How does iOS/Android MAC Address Randomization break ISE BYOD RegisteredDevices tracking and My Devices limits, and how do NSP profiles mitigate it?',
          a: 'OS MAC randomization generates a different MAC per SSID (`Corp-Onboarding` vs `Corp-Secure`). ISE\'s `RegisteredDevices` group tracks MACs—causing the `Corp-Secure` MAC to fail group matching and consume duplicate `My Devices` slots. NSP `.mobileconfig` disables randomization specifically for `Corp-Secure`, while keying Authorization on the client certificate\'s X.509 `SAN` (`ise-guid`) and Issuing CA eliminates MAC dependency.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare using ISE Internal CA vs ISE acting as an SCEP/EST proxy to Microsoft AD CS for BYOD client certificate lifecycle and revocation.',
          a: 'ISE Internal CA issues BYOD certs directly over `EST`/`SCEP` with built-in OCSP (`My Devices` one-click revoke) and zero Windows NDES server management—ideal for isolating unmanaged personal certs from corporate AD PKI. Proxying SCEP/EST to AD CS consolidates PKI governance under your Enterprise CA and CRLs, but introduces NDES/AD CS availability and firewall dependencies.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must a BYOD EAP-TLS authorization policy verify the MyDevices/RegisteredDevices Identity Group or specific SAN OID in addition to trusting the Issuing CA?',
          a: 'If an ISE Authorization Policy checks only `EAP-TLS` + `CA Root Trust`, any corporate laptop or server certificate issued under the same CA hierarchy could impersonate a BYOD policy tier—or a revoked/deleted user still holding an un-expired cert could slip past if OCSP fails soft. Checking the specific `Certificate Template`/BYOD Sub-CA + `RegisteredDevices` / `AD User` status maintains strict role separation.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Provision Dual-SSID BYOD EAP-TLS Onboarding & Revocation Test',
        objectives: [
          'Configure Dual-SSID BYOD (`Corp-Onboarding` CWA -> `Corp-Secure` EAP-TLS) with NSP certificate issuance.',
          'Validate `SAN` GUID authentication and instant `My Devices` revocation via OCSP + CoA.'
        ],
        steps: [
          'Configure `WLAN_BYOD_SETUP` (`MAB` + CWA) and `WLAN_CORP_8021X` (`EAP-TLS`) on a lab controller/AP.',
          'Associate a test client to `Corp-Onboarding`, complete AD login on the BYOD Portal, install the NSP profile/cert, and transition to `Corp-Secure`.',
          'Confirm ISE Live Logs show `EAP-TLS` matching the BYOD Sub-CA/`SAN` profile (`SGT 15`), then mark the device Lost in `My Devices Portal` and verify immediate `CoA-Terminate` disconnect and OCSP rejection.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Bring Your Own Device (BYOD)',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_byod.html'
        },
        {
          label: 'RFC 7030 — Enrollment over Secure Transport (EST)',
          url: 'https://www.rfc-editor.org/info/rfc7030'
        },
        {
          label: 'RFC 8894 — Simple Certificate Enrolment Protocol (SCEP)',
          url: 'https://www.rfc-editor.org/info/rfc8894'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 4. ise-posture-anyconnect-agent-vs-agentless
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    guestPostureSub,
    {
      id: 'ise-posture-anyconnect-agent-vs-agentless',
      title: 'ISE Posture Architecture: Cisco Secure Client (AnyConnect) ISE Posture Module vs Temporary Agent vs Agentless Posture',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Design resilient endpoint posture compliance across ISE 3.4 by contrasting Cisco Secure Client (AnyConnect) ISE Posture Module, Temporary Web Agent, and Agentless Posture (`SSH`/`WinRM`), including PRA redirect ACLs, discovery probes, remediation servers, and Posture Lease caching.',
      tags: [
        'ISE 3.4',
        'Posture',
        'Cisco Secure Client',
        'AnyConnect',
        'Agentless Posture',
        'PRA',
        'CoA',
        'Compliance'
      ],
      overview:
        '802.1X proves who authenticated, while ISE Posture validates whether the endpoint itself is healthy (EDR running, BitLocker/FileVault enabled, OS patches current, USB storage restricted) before granting full production network access. Cisco ISE 3.4 supports three posture engines: the persistent **Cisco Secure Client (AnyConnect) ISE Posture Module** (best for full real-time visibility, remediation UX, and rapid CoA), the **Temporal/Web Agent** (dissolvable client for unmanaged contractors), and **Agentless Posture** (PSN-initiated SSH/WinRM/WMI scans requiring zero endpoint software). Selecting the wrong model—or misconfiguring the Posture Redirect ACL (`PRA`) so it breaks discovery or blocks WSUS/EDR patch servers—leaves compliant corporate laptops trapped permanently in `PostureStatus = Unknown`.',
      keyConcepts: [
        {
          term: 'Secure Client Discovery Probe (`Default Gateway` / `enroll.cisco.com` / `:8905`)',
          detail:
            'After 802.1X `EAP-TLS`/`TEAP` succeeds with `PostureStatus = Unknown`, the switch enforces a Posture Redirect ACL (`PRA`). Secure Client detects a network change and fires HTTP discovery probes toward its Default Gateway IP and `enroll.cisco.com` (TCP/80); the switch intercepts that HTTP probe and injects a `302` redirect containing the PSN IP (`:8443` / `:8905`) and `sessionId`, allowing Secure Client to fetch `Client Provisioning` policies over TLS.'
        },
        {
          term: 'Posture Redirect ACL (`PRA`) + Remediation Server Exemptions',
          detail:
            'The `PRA` must `deny` (bypass redirect for) DHCP, DNS, Active Directory domain controllers, ISE PSN `:8443`/`:8905`, AND remediation targets (WSUS, SCCM, CrowdStrike/Defender cloud updates) while permitting `tcp any any eq www` (or targeted discovery hosts) for interception. Pairing `PRA` with a `DACL_POSTURE_PENDING` ensures `NonCompliant` devices can download patches/AV definitions to self-remediate during the configured `Grace Period`.'
        },
        {
          term: 'Cisco Secure Client ISE Posture vs Temporal Web Agent',
          detail:
            'The persistent Secure Client ISE Posture module silently checks registry keys, services, AV/EDR opswat signatures, and disk encryption immediately upon link-up, pops native toast notifications during `NonCompliant` remediation, and supports VPN + Wired/Wireless unity. The Temporal Agent downloads via browser CWA redirect for contractors/partners, executes a one-time scan without permanent installation, and exits—incurring higher user friction.'
        },
        {
          term: 'ISE 3.4 Agentless Posture (`SSH` / `WinRM` / `Remote Registry`)',
          detail:
            'Agentless Posture pushes assessment directly from the ISE PSN to Linux/macOS (`SSH`) or Windows (`WinRM`/`WMI`) using enterprise admin credentials and a `Cisco ISE Agentless` script—zero client software required! However, it requires inbound firewall reachability from PSNs to endpoints (`TCP/22`, `TCP/5985/5986`), introduces noticeable PSN CPU/socket load at scale, provides no interactive remediation popup, and struggles behind NAT/roaming subnets.'
        },
        {
          term: 'Posture Lease (Compliance Caching) & CoA Transition',
          detail:
            'Once Secure Client passes all Posture Conditions, ISE marks the session `PostureStatus = Compliant`, fires `CoA-Reauth`, and sets a `Posture Lease` (e.g., 1–7 days). During the lease window, roaming across APs or docking into desk switches skips redundant `Unknown -> Redirect -> Scan` loops unless a monitored event (EDR stopped) triggers immediate posture reassessment.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: In a Secure Client ISE Posture flow, **HTTP port 80 discovery (`enroll.cisco.com` / Default Gateway)** is the critical trigger even when all actual posture XML/SW updates run over TLS (`TCP/8443` / `:8905`). If an engineer removes `permit tcp any any eq www` from `ACL_POSTURE_REDIRECT` (thinking "everything is HTTPS now") or enables a host firewall that blocks outbound plain-HTTP discovery probes, Secure Client displays `"No Policy Server Detected"` indefinitely!',
        'Preconditions: Deploy the Cisco Secure Client ISE Posture Module + `ISEPostureCFG.xml` (containing `DiscoveryHost` fallback FQDN if HTTP intercept is restricted) via Intune/SCCM; install Cisco OPSWAT Posture Compliance updates cleanly in ISE (`Work Centers > Posture`); permit `TCP/8443` and `TCP/8905` to PSNs plus DNS/AD/WSUS/EDR update targets in `DACL_POSTURE_UNKNOWN`; and ensure `Device-Tracking` (`SISF`) + `Audit-Session-ID` RADIUS accounting operate cleanly.',
        'Platform Limits: Agentless Posture is bounded per PSN by concurrent SSH/WinRM worker threads and requires direct routable endpoint IPs (unsuitable for NATed remote/VPN endpoints without reverse reachability). On Catalyst 9300/9800, `PRA` HTTP interception cannot cleanly inspect TLS SNI inside HTTPS-only applications—use `DiscoveryHost` (`ise-psn.corp.example`) inside `ISEPostureCFG.xml` for locked-down networks that block port-80 interception.',
        'Operational Risk Warning: NEVER configure `Posture Assessment = Enforce` with a strict `NonCompliant -> Quarantine` rule on Day 1 without enabling **Grace Period Remediation** (e.g., 30–60 minutes) and testing against live AV/EDR updates! An unannounced CrowdStrike/Defender version bump changes OPSWAT signature metadata and can immediately quarantine 10,000 healthy corporate laptops overnight.',
        'Deterministic Rollback: To pause a broken Posture signature check across the fleet in under 2 minutes, set the offending `Posture Policy` Condition action from `Mandatory` to `Optional` (Audit-Only) inside ISE `Work Centers > Posture > Posture Policy`, or temporarily point the `PostureStatus = Unknown` Authorization rule to full corporate `SGT` / `dACL` while retaining `802.1X EAP-TLS` identity enforcement.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 Posture Redirect ACL (`PRA`) & Remediation Pre-Access dACL',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 + ISE 3.4)',
          code: `! === 1. Posture Redirect ACL (Bypass PSN/AD/WSUS/EDR; Intercept HTTP Discovery) ===
ip access-list extended ACL_POSTURE_REDIRECT
 deny udp any any eq domain
 deny udp any eq domain any
 deny udp any eq bootpc any eq bootps
 deny ip any host 10.200.50.21
 deny ip any host 10.200.50.22
 ! Bypass remediation & AD servers from redirect interception
 deny ip any 10.200.10.0 0.0.0.255
 permit tcp any any eq www
!
! === 2. IBNS 2.0 Corporate Port Supporting Posture CoA Transitions ===
interface GigabitEthernet1/0/12
 description CORP-USER-POSTURE-PORT
 switchport access vlan 110
 switchport mode access
 access-session host-mode multi-domain
 access-session port-control auto
 access-session closed
 dot1x pae authenticator
 mab
 device-tracking attach-policy DT_ACCESS_POLICY
 service-policy type control subscriber PM_CAMPUS_IBNS2`
        },
        {
          title: 'Posture Session State Verification (`Unknown -> Compliant`) + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 + ISE CLI (Simulated)',
          code: `show access-session interface GigabitEthernet1/0/12 details
show ip access-lists dynamic
show aaa dynamic-author statistics
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! [Phase A: Initial TEAP/EAP-TLS Auth -> PostureStatus=Unknown]
! C9300-BLDG2# show access-session interface GigabitEthernet1/0/12 details
! Interface:  GigabitEthernet1/0/12   MAC: f44d.3018.88a1   IPv4: 10.110.20.44
! User-Name:  host/LT-ENG-441.corp.example
! Method status list:  dot1x  Authc Success
! Server Policies:
!   ACS ACL: xACSACLx-IP-DACL_POSTURE_REMEDIATE-6712c014
!   URL-Redirect ACL: ACL_POSTURE_REDIRECT
!   URL-Redirect: https://psn01.corp.example:8443/portal/gateway?sessionId=0AC86E0C...
!
! [Phase B: Secure Client Completes Scan -> CoA-Reauth -> PostureStatus=Compliant]
! C9300-BLDG2# show access-session interface GigabitEthernet1/0/12 details
! Server Policies:
!   Security-Group-Tag: 10 (CORP_COMPLIANT)
!   ACS ACL: xACSACLx-IP-PERMIT_CORP_ACCESS-6712c882`
        }
      ],
      expected:
        'Simulated evidence: Initial `TEAP`/`EAP-TLS` authentication attaches `DACL_POSTURE_REMEDIATE` + `ACL_POSTURE_REDIRECT` (`URL-Redirect` on `:8443`); once Secure Client validates EDR/BitLocker compliance, ISE delivers `CoA-Reauth` promoting the session to `SGT 10 (CORP_COMPLIANT)` with `PERMIT_CORP_ACCESS`.',
      comparisonTable: {
        title: 'ISE 3.4 Posture Modes: Secure Client vs Temporal Agent vs Agentless',
        headers: ['Capability', 'Cisco Secure Client ISE Posture', 'Temporal / Web Agent', 'Agentless Posture (ISE 3.4)'],
        rows: [
          ['Endpoint Software Required', 'Persistent module installed', 'Dissolvable browser download', 'None (zero client agent)'],
          ['Discovery / Trigger Mechanism', 'HTTP discovery / `DiscoveryHost` (:8443/:8905)', 'CWA HTTP redirect + browser launch', 'PSN initiates SSH/WinRM post-auth'],
          ['Remediation UX & Grace Period', 'Interactive toast UI, auto-remediation scripts', 'Basic browser status display', 'No local remediation UI; passive audit'],
          ['NAT / VPN / Roaming Support', 'Full (native across Wired/Wi-Fi/VPN)', 'Wired/Wi-Fi via CWA browser', 'Requires direct PSN-to-endpoint L3 reachability'],
          ['Best Production Fit', 'Corporate laptops (Windows/macOS)', 'Contractors / Vendor kiosks', 'Headless Linux servers / restricted desktops']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Corporate laptop passes 802.1X EAP-TLS, receives `ACL_POSTURE_REDIRECT`, yet Cisco Secure Client reports `"No Policy Server Detected"`',
          causes: [
            'Inbound/outbound TCP/80 (`www`) HTTP discovery probe (`enroll.cisco.com` or default gateway) was blocked by Windows Defender Firewall or omitted from `ACL_POSTURE_REDIRECT`.',
            'TCP/8905 (or `:8443`) to the ISE PSN was blocked by an intermediate firewall or omitted from `DACL_POSTURE_REMEDIATE`.'
          ],
          resolution: [
            'Confirm `ACL_POSTURE_REDIRECT` permits `tcp any any eq www` for interception while denying (`bypassing`) DNS and PSN IPs.',
            'Configure `DiscoveryHost` (`psn01.corp.example`) inside `ISEPostureCFG.xml` as a deterministic fallback and permit TCP/8443 + TCP/8905 to all PSNs in `DACL_POSTURE_REMEDIATE`.'
          ]
        },
        {
          symptom:
            'Secure Client scans the endpoint as `Compliant`, but the laptop stays stuck in `NonCompliant` or `Unknown` on the switch',
          causes: [
            'Endpoint IP changed or `SISF device-tracking` failed to bind the client IP into RADIUS Accounting, preventing ISE from matching the `Calling-Station-Id` / IP to send CoA.',
            'CoA UDP/1700 was dropped between PSN and switch.'
          ],
          resolution: [
            'Check `show access-session interface ... details` for a valid `IPv4 Address` learned via `device-tracking` and confirm `show aaa dynamic-author statistics` increments `CoA Request`/`ACK` counters.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Trace how the Cisco Secure Client ISE Posture module discovers the active ISE PSN without hardcoded server IPs, and why discovery fails across asymmetric VPN or proxy paths.',
          a: 'Secure Client listens for network interface up/IP change and sends plain-HTTP GET discovery probes toward the Default Gateway IP and `enroll.cisco.com`. The switch\'s `PRA` intercepts that TCP/80 packet and returns an HTTP `302` containing the active PSN FQDN and `sessionId`. If a corporate HTTP proxy intercepts `enroll.cisco.com` or traffic routes asymmetrically away from the authenticating switch, the `302` injection never reaches Secure Client unless `DiscoveryHost` is configured.',
          difficulty: 'Principal'
        },
        {
          q: 'When should an enterprise deploy ISE 3.4 Agentless Posture over Secure Client ISE Posture, and what operational limitations make Agentless unsuitable for dynamic remediation?',
          a: 'Agentless Posture fits Linux engineering workstations or locked-down appliances where installing Secure Client is prohibited. However, because ISE PSNs initiate outbound SSH/WinRM checks using service credentials, it requires direct routable reachability (breaking behind NAT), offers zero user-facing remediation prompts, and consumes significant PSN polling threads at large scale.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does an ISE Posture Redirect ACL (PRA) on a Catalyst switch fail remediation if it intercepts traffic toward WSUS, SCCM, or EDR update servers alongside general HTTP?',
          a: 'WSUS, SCCM, and EDR agents use HTTP/HTTPS to download missing patches or signatures. If `ACL_POSTURE_REDIRECT` redirects all HTTP/HTTPS traffic indiscriminately without `deny` bypasses for remediation server subnets, an endpoint in `NonCompliant` state gets its own update agent redirected to the ISE captive portal and can never become `Compliant`.',
          difficulty: 'Senior'
        },
        {
          q: 'How does Posture Lease (compliance caching) prevent unnecessary CoA churn across campus switchports and Wi-Fi roaming, and what security risk does an overly long lease introduce?',
          a: 'Posture Lease records the `Compliant` timestamp in ISE for `X` hours/days so roaming across APs or moving desks immediately hits `PostureStatus = Compliant` without repeating the `Redirect -> Scan -> CoA` loop. Setting an overly long lease (e.g., 30 days) creates a compliance blind spot if an employee disables antivirus or misses critical OS patches between re-checks.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Rehearse Secure Client Posture Discovery, Grace Remediation & CoA Promotion',
        objectives: [
          'Verify `ACL_POSTURE_REDIRECT` bypasses DNS/PSN/remediation servers while intercepting HTTP discovery.',
          'Observe `Unknown -> NonCompliant (Grace) -> Compliant` state changes via `show access-session` and ISE Live Logs.'
        ],
        steps: [
          'Apply `ACL_POSTURE_REDIRECT` and `PM_CAMPUS_IBNS2` on a Catalyst 9300 port with `DT_ACCESS_POLICY`.',
          'Connect a test Windows endpoint with Secure Client ISE Posture and an intentionally stopped monitored service; verify `NonCompliant` triggers Grace Period remediation rather than instant disconnect.',
          'Start the monitored service, run a re-scan in Secure Client, and confirm `CoA-Reauth` shifts the port to `SGT 10 (CORP_COMPLIANT)`.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.3 Administrator Guide — Posture & Client Provisioning Architecture',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3.html'
        },
        {
          label: 'Catalyst 9300 Security Configuration Guide — Change of Authorization Support (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/change_of_authorization_support.html'
        },
        {
          label: 'Catalyst 9300 Security Configuration Guide — Web Authentication Redirection to Original URL',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/web_authentication_redirection_to_original_URL.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 5. ise-mdm-intune-jamf-compliance-gates
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    guestPostureSub,
    {
      id: 'ise-mdm-intune-jamf-compliance-gates',
      title: 'External MDM Integration (Microsoft Intune & Jamf Pro): Device GUID Mapping, Graph API Gates & Compliance Lag',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Gate corporate 802.1X access on live Microsoft Intune and Jamf Pro compliance attributes (`Compliant`, `Encryption`, `OSVersion`) while eliminating USB-C dock MAC mismatches via SCEP X.509 `SAN` Device-GUID correlation and resilient Graph API caching.',
      tags: [
        'ISE 3.4',
        'MDM',
        'Microsoft Intune',
        'Jamf Pro',
        'Graph API',
        'SCEP SAN',
        'Device GUID',
        'Compliance'
      ],
      overview:
        'Many enterprises replace heavy endpoint NAC posture agents on laptops and mobile fleets by integrating Cisco ISE 3.4 directly with their Unified Endpoint Management (UEM/MDM) platform—Microsoft Intune via Microsoft Graph API or Jamf Pro via REST/Classic API. During 802.1X `EAP-TLS` authentication, ISE evaluates `MDM:DeviceComplianceStatus == Compliant` and `MDM:DiskEncryptionStatus == true` before granting corporate SGTs or dACLs. In production, however, querying Intune by wireless/wired MAC address routinely breaks when users plug into shared USB-C docking stations or enable Private Wi-Fi MAC randomization. Resolving this cleanly requires encoding the immutable **Intune Device ID / Jamf UDID (`GUID`)** inside the SCEP client certificate\'s Subject Alternative Name (`SAN`), tuning MDM polling intervals against Graph API throttling, and isolating `NonCompliant` devices with remediation URLs back to Intune Company Portal / Jamf Self Service.',
      keyConcepts: [
        {
          term: 'SCEP Certificate `SAN` Device-GUID Correlation (`Intune` / `Jamf`)',
          detail:
            'Intune SCEP profiles (`RFC 8894`) embed `URI=IntuneDeviceId://{{DeviceId}}` or `CN={{AAD_Device_ID}}` (and Jamf embeds `$UDID` in `SAN`) inside the issued `EAP-TLS` certificate. Configuring ISE `Certificate Authentication Profile` + `External MDM Server` (`Use Device GUID` / `Identity from Certificate`) lets ISE query Intune/Jamf using the immutable GUID—succeeding cleanly across Wi-Fi, built-in NIC, and shared hot-desk USB-C docks!'
        },
        {
          term: 'Microsoft Intune Entra App Registration & Graph API Integration',
          detail:
            'ISE 3.4 connects to Microsoft Entra ID / Intune using OAuth 2.0 Client Credentials (`Tenant ID`, `Application/Client ID`, `Client Secret` or Certificate) with `DeviceManagementManagedDevices.Read.All` and `DeviceManagementConfiguration.Read.All` permissions. ISE caches device inventory on a polling interval (`MDM Polling Interval`, e.g., 15–60 min) and executes on-demand API queries when unknown GUIDs authenticate.'
        },
        {
          term: 'MDM Compliance Lag vs Real-Time Posture',
          detail:
            'Unlike Secure Client ISE Posture (which inspects local registry/services within 5 seconds of link-up), Intune and Jamf check-in intervals range from 15 minutes to 8 hours. An employee who just enabled FileVault or updated macOS may fix the device locally yet remain `NonCompliant` in ISE until the MDM agent checks in AND ISE refreshes its MDM API cache or receives an interactive user trigger via the MDM Remediation Portal.'
        },
        {
          term: 'Jamf Pro Classic vs Modern API & MacOS `EAP-TLS` Payload',
          detail:
            'Jamf Pro integrates with ISE via an API service role (`Read Mobile Devices`, `Read Computers`, `Read Smart Groups`). On macOS/iOS, Jamf deploys both the SCEP/AD CS certificate payload and the `802.1X System Mode` + `LoginWindow` Wi-Fi/Ethernet profile, ensuring devices authenticate even at the OS login screen before user login.'
        },
        {
          term: 'MDM Remediation dACL & Portal Flow (`Unregistered` vs `NonCompliant`)',
          detail:
            'ISE distinguishes `MDM:DeviceRegisterStatus = Unregistered` (directs to Intune Company Portal / Jamf enrollment via CWA) from `MDM:DeviceComplianceStatus = NonCompliant` (assigns `DACL_MDM_REMEDIATE` permitting Entra/Intune/APNs/Jamf Cloud check-in FQDNs + remediation portal so the laptop can sync its compliance state and trigger a fresh check!).'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Principal architects evaluate three distinct paths during 802.1X `EAP-TLS`: (1) Certificate valid + `MDM:Compliant == true` -> full corporate `SGT`/`dACL`; (2) Certificate valid + `MDM:NonCompliant` -> Remediation `dACL` + portal notifying user to open Company Portal -> "Check Status"; (3) Certificate valid + `MDM API Unreachable` -> deterministic fail-safe policy! Never map `MDM API timeout` directly into hard quarantine without checking whether Entra/Intune cloud outage or PSN internet proxy failure is occurring.',
        'Preconditions: Configure outbound HTTPS (`TCP/443`) proxy/firewall permissions from **ISE PAN and PSNs** to `login.microsoftonline.com`, `graph.microsoft.com`, and `*.manage.microsoft.com` (or Jamf Cloud URL); verify Intune SCEP profile injects `URI:IntuneDeviceId://{{DeviceId}}` (or `AzureADDeviceId`) into X.509 `SAN`; ensure `NTP` is exact on all ISE nodes (OAuth JWT tokens reject >5 min skew); and configure `External MDM` fail-open vs fail-closed rules explicitly.',
        'Platform Limits: Microsoft Graph API enforces per-tenant and per-app throttling (`HTTP 429 Too Many Requests`); setting ISE MDM polling intervals too aggressively (e.g., every 1–5 minutes) across 80,000 devices triggers Graph API rate limiting, causing intermittent MDM lookup failures across PSNs. Additionally, shared USB-C hubs without MAC pass-through overwrite `Calling-Station-Id` in RADIUS—making X.509 `SAN` GUID extraction mandatory.',
        'Operational Risk Warning: NEVER delete or rotate an Entra ID Client Secret (`Application Secret`) used by ISE External MDM without rotating it cleanly in ISE `Administration > Network Resources > External MDM` BEFORE expiry—an expired Entra secret causes 100% of MDM queries to return `Unregistered`/`Error`, potentially locking out your entire compliant laptop fleet if policy lacks an API-failure safeguard!',
        'Deterministic Rollback: If a Graph API throttling spike, expired Entra secret, or Intune compliance policy push misfires across sites, temporarily bypass the `MDM:DeviceComplianceStatus` condition inside the corporate `EAP-TLS` Authorization rule (relying on `Valid Enterprise EAP-TLS Certificate + AD Machine/User` while alerting SOC), then re-enable the MDM gate once Graph API sync status returns `Connected`.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 MDM Remediation Pre-Auth dACL & IBNS 2.0 Integration',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4 + Intune/Jamf',
          code: `! === 1. Local Fallback / Remediation ACL Template for NonCompliant MDM ===
ip access-list extended ACL_MDM_REMEDIATE_HELPER
 permit udp any eq bootpc any eq bootps
 permit udp any any eq domain
 ! Permit PSN Portal (:8443) for User "Check Compliance" Refresh
 permit tcp any host 10.200.52.21 eq 8443
 ! Permit Internal AD / PKI CRL & Proxy for Intune/Jamf Sync
 permit tcp any 10.200.10.0 0.0.0.255 eq 80
 permit tcp any 10.200.10.0 0.0.0.255 eq 443
 permit tcp any 10.200.20.0 0.0.0.255 eq 8080
 deny ip any 10.0.0.0 0.255.255.255
!
! === 2. Redirect ACL Triggering MDM Self-Remediation Portal ===
ip access-list extended ACL_MDM_REDIRECT
 deny udp any any eq domain
 deny udp any eq domain any
 deny ip any host 10.200.52.21
 deny ip any 10.200.10.0 0.0.0.255
 permit tcp any any eq www`
        },
        {
          title: 'Switch Session & Certificate SAN GUID Correlation Verification + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 + ISE Live Logs (Simulated)',
          code: `show access-session interface GigabitEthernet1/0/8 details
show aaa servers
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! [Laptop plugged into shared Hot-Desk USB-C Dock MAC 00e0.4c68.1109]
! C9300-HOTDESK-02# show access-session interface GigabitEthernet1/0/8 details
! Interface:  GigabitEthernet1/0/8   MAC: 00e0.4c68.1109   IPv4: 10.110.45.88
! Method status list:  dot1x  Authc Success (EAP-TLS)
! ISE Certificate Auth Profile: CAP_INTUNE_GUID
!   Extracted SAN URI: IntuneDeviceId://9e4a120b-7c12-4d30-99fa-112233445566
! ISE External MDM Query (INTUNE_CORP_PROD):
!   Lookup Key: DeviceGUID=9e4a120b-7c12-4d30-99fa-112233445566 -> FOUND
!   MDM:DeviceComplianceStatus = Compliant | MDM:DiskEncryptionStatus = True
! Server Policies:
!   Security-Group-Tag: 10 (CORP_COMPLIANT)  ACS ACL: DACL_CORP_FULL`
        }
      ],
      expected:
        'Simulated evidence: Despite docking via a shared USB-C NIC (`00e0.4c68.1109`), ISE extracts `IntuneDeviceId://9e4a120b-...` from the `EAP-TLS` certificate `SAN`, queries Microsoft Graph API by `GUID`, confirms `MDM:DeviceComplianceStatus = Compliant`, and assigns `SGT 10 (CORP_COMPLIANT)`.',
      comparisonTable: {
        title: 'MDM Compliance Gate vs Cisco Secure Client ISE Posture',
        headers: ['Dimension', 'External MDM Gate (Intune / Jamf)', 'Cisco Secure Client ISE Posture'],
        rows: [
          ['Endpoint Agent Needed', 'None beyond existing Intune/Jamf MDM', 'Requires Secure Client + ISE Posture module'],
          ['Compliance Freshness', 'Eventual (15 min – hours MDM check-in lag)', 'Real-time (seconds after link-up / state change)'],
          ['Hot-Desk Dock MAC Resiliency', 'High if querying by SCEP `SAN` Device GUID', 'Inherent (agent correlates local sessionId)'],
          ['Cloud / API Dependency', 'Requires outbound HTTPS to Graph API / Jamf', '100% on-premises PSN evaluation']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Intune-enrolled Windows/macOS laptops authenticate `EAP-TLS` cleanly on Wi-Fi, yet drop into `MDM_Unregistered` whenever plugged into hot-desk USB-C docks',
          causes: [
            'Intune SCEP template omitted `{{DeviceId}}` / `{{AAD_Device_ID}}` in `SAN`, forcing ISE to query Intune by `Calling-Station-Id` MAC address—which matches the USB-C dongle instead of the laptop\'s registered Wi-Fi MAC.'
          ],
          resolution: [
            'Update the Intune SCEP profile to include `URI = IntuneDeviceId://{{DeviceId}}` in `SAN`, configure ISE `Certificate Authentication Profile` to extract `SAN` URI/GUID, and enable `Use Device GUID` inside ISE `External MDM` settings.'
          ]
        },
        {
          symptom:
            'ISE Live Logs report `MDM Server Connection Error` or `401/429` for all Intune endpoints simultaneously',
          causes: [
            'Entra ID Application Client Secret expired, NTP time drifted >5 minutes breaking OAuth token validation, or aggressive polling hit Microsoft Graph API `429` rate limits.'
          ],
          resolution: [
            'Verify NTP synchronization across PAN/PSNs (`show ntp`), rotate the Entra Client Secret or move to certificate-based Entra auth, and widen MDM full-poll interval to 60 minutes while relying on on-demand cache lookups.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why do Intune-managed laptops plugged into shared USB-C Ethernet docking stations routinely fail ISE MDM compliance checks when ISE queries Intune by Calling-Station-Id MAC address?',
          a: 'Intune typically reports only the laptop\'s built-in Wi-Fi and onboard NIC MAC addresses. Shared hot-desk USB-C hubs present the dock\'s own hardware MAC in `Calling-Station-Id` unless BIOS MAC pass-through is active, causing ISE\'s MAC-based Graph API lookup to return `Unregistered`.',
          difficulty: 'Principal'
        },
        {
          q: 'How do SCEP certificate SAN attributes (such as Intune Device ID or Jamf UDID) paired with ISE Certificate Authentication Profiles eliminate MAC-based MDM lookup failures?',
          a: 'Intune SCEP and Jamf profiles embed the immutable `IntuneDeviceId` or `UDID` inside the `EAP-TLS` client certificate\'s `Subject Alternative Name` (`SAN`). ISE extracts that GUID via its `Certificate Authentication Profile` and queries the MDM API directly by Device GUID—decoupling compliance checks from physical NICs and OS MAC randomization.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can an employee fix BitLocker or OS patch compliance in Microsoft Intune yet remain stuck in ISE NonCompliant quarantine for 15–60 minutes afterwards?',
          a: 'Intune evaluates compliance asynchronously on an MDM check-in cycle rather than instantaneously at link-up, and ISE caches MDM API results according to its configured polling/cache TTL. Unless the user clicks "Check Compliance" in Company Portal (and/or ISE triggers an on-demand query via the Remediation Portal CoA), stale cache holds quarantine.',
          difficulty: 'Senior'
        },
        {
          q: 'What critical destinations must an ISE MDM Remediation dACL permit before redirecting a NonCompliant Windows or macOS endpoint to the self-remediation portal?',
          a: 'The remediation `dACL` must permit DHCP, DNS, ISE PSN `:8443`, internal PKI CRL/AIA endpoints, and the outbound HTTPS proxy or cloud endpoints for Microsoft Entra/Intune (`login.microsoftonline.com`, `*.manage.microsoft.com`, APNs for macOS/iOS, or Jamf Cloud) so the device can actually report its fixed state back to the MDM.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Correlate EAP-TLS Certificate SAN GUID with External MDM Compliance',
        objectives: [
          'Inspect `SAN` GUID extraction in an ISE `Certificate Authentication Profile` simulating a shared dock MAC swap.',
          'Validate `MDM:NonCompliant` remediation `dACL` reachability and CoA re-evaluation.'
        ],
        steps: [
          'Configure an Intune/Jamf SCEP test profile embedding `URI=IntuneDeviceId://<UUID>` (or test cert in lab) and bind `CAP_INTUNE_GUID` in ISE.',
          'Authenticate the endpoint through two different physical MACs (Wi-Fi vs USB-C NIC) and verify ISE Live Logs resolve the identical `DeviceGUID`.',
          'Toggle compliance status to `NonCompliant` in the MDM mock/tenant, trigger reauth, and verify `DACL_MDM_REMEDIATE` restricts corporate RFC 1918 targets while permitting portal refresh.'
        ]
      },
      references: [
        {
          label: 'Microsoft Learn — Configure Infrastructure to Support SCEP Certificate Profiles with Microsoft Intune',
          url: 'https://learn.microsoft.com/en-us/mem/intune/protect/certificates-scep-configure'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Asset Visibility & External MDM Context',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_asset_visibility.html'
        },
        {
          label: 'RFC 8894 — Simple Certificate Enrolment Protocol (SCEP)',
          url: 'https://www.rfc-editor.org/info/rfc8894'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 6. ise-cwa-posture-coa-hairpin-triage
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    guestPostureSub,
    {
      id: 'ise-cwa-posture-coa-hairpin-triage',
      title: 'CWA, Posture & CoA Hairpin Failure Triage: ACL Inversion, Firewall Asymmetry, WLC Session Ownership & Port-Bounce Traps',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Execute deterministic L2-to-L7 troubleshooting for CWA, BYOD, and Posture loops across Catalyst 9300, C9800 WLCs, and firewalls by isolating redirect-ACL inversion, UDP/1700 CoA asymmetry, `Audit-Session-ID` mismatches, and FlexConnect ownership splits.',
      tags: [
        'ISE 3.4',
        'CoA Triage',
        'CWA Hairpin',
        'FlexConnect',
        'Redirect ACL',
        'RFC 5176',
        'Catalyst 9800',
        'Troubleshooting'
      ],
      overview:
        'When Captive Portal, BYOD, or Posture CoA fails in multi-site production networks, engineers commonly waste hours rebooting switches or editing random ISE Policy rules without isolating which plane broke: L2/L3 intercept (`url-redirect-acl`), DNS/TLS portal rendering, PSN session ownership, or asynchronous `CoA` delivery (`UDP/1700`). Complex enterprise paths introduce subtle hairpin traps: migrating from legacy AireOS WLCs flips `permit`/`deny` semantics inside IOS-XE `url-redirect-acl`, placing an L4 load balancer or stateful firewall between PSNs and switches causes `CoA` source-IP drops, and running Catalyst 9800 **FlexConnect Local Switching** without central-auth/local-split awareness sends Posture discovery probes onto local branch gateways that cannot match C9800 intercept state.',
      keyConcepts: [
        {
          term: 'IOS-XE vs Legacy AireOS Redirect ACL Semantics (`deny` vs `permit`)',
          detail:
            'Legacy AireOS WLCs treated `deny` as "redirect" and `permit` as "allow without redirect." Modern IOS-XE (`Catalyst 9300` & `Catalyst 9800`) reverses that logic to align with standard IOS ACLs: `deny` = **bypass redirect** (DNS, DHCP, PSN IPs), `permit` = **intercept and redirect**. Blindly migrating an AireOS redirect ACL onto C9800 redirects ONLY DNS/ISE traffic while passing all web browsing straight to the internet!'
        },
        {
          term: 'CoA (`UDP/1700`) Asymmetric Firewall & VIP Hairpin Failure',
          detail:
            'RADIUS `Access-Request` travels `Switch Loopback0 -> F5 VIP -> PSN-1`, creating stateful NAT/firewall sessions tied to the VIP IP. Later, after Guest/Posture completion, `PSN-1` initiates `CoA` (`UDP/1700`) from its **physical interface IP** directly toward `Switch Loopback0`. Stateful NGFWs drop the unsolicited packet, or the switch returns `CoA NAK (Invalid Source/Key)` unless `aaa server radius dynamic-author` trusts every physical PSN IP and firewalls explicitly permit `PSNs -> Switch Loopbacks UDP/1700`.'
        },
        {
          term: 'FlexConnect Local Switching CWA & Posture Hairpin Trap',
          detail:
            'On a C9800 FlexConnect AP in Local Switching mode (`central-auth` + `local-switching`), RADIUS/CoA flows via the C9800 WLC while user data traffic switches locally at the branch switch onto the local VLAN. The FlexConnect AP itself executes the `url-redirect-acl` intercept locally; if `ACL_CWA_REDIRECT` was pushed by name from ISE but never downloaded/pushed cleanly to the FlexConnect Policy Profile, or if local branch firewalls block `:8443`/`:8905` to the distant DC PSN, redirection or Secure Client discovery silently stalls.'
        },
        {
          term: '`CoA NAK` Reason Decoding (`Session Not Found` vs `Invalid Authenticator`)',
          detail:
            'Inspecting `show aaa dynamic-author statistics` isolates CoA drops in 10 seconds: `Auth Failed / Invalid Key` proves shared-secret mismatch or unconfigured PSN IP in `dynamic-author`; `Session Not Found` indicates the client roamed to a different WLC/switch or `Audit-Session-ID` mismatch (`Calling-Station-Id` formatting); zero `CoA Requests Received` proves an upstream firewall or asymmetric routing dropped `UDP/1700` before reaching the switch.'
        },
        {
          term: '`CoA-Port-Bounce` Hazards on Daisy-Chained Phones & Multi-Domain Ports',
          detail:
            'Triggering `CoA-Port-Bounce` on a port hosting both an IP phone and a PC flaps physical carrier for ~2 seconds—killing active voice calls and forcing the phone to reboot PoE/LLDP negotiation. Use `CoA-Reauth` with single-VLAN `dACL`/`SGT` updates on user/phone ports and reserve `Port-Bounce` strictly for dedicated single-endpoint VLAN transitions.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Triage every CWA/Posture hairpin outage strictly in four sequential checkpoints: (1) **Switch/WLC Redirect State**: verify `show access-session` displays the exact `url-redirect-acl` name and `url-redirect` URL with valid `Audit-Session-ID`; (2) **Pre-Auth Reachability**: test DNS, DHCP, and `TCP/8443`+`8905` from the client subnet while bypassing `url-redirect-acl`; (3) **Portal Session Correlation**: confirm ISE Live Logs show Portal Authentication Success tied to the exact same `Audit-Session-ID`; (4) **CoA Return Path**: verify `show aaa dynamic-author statistics` increments `CoA ACK` rather than `0` packets or `NAK`.',
        'Preconditions: Standardize `ip radius source-interface Loopback0` (or dedicated VRF management SVI) on all Catalyst switches, list EVERY PSN physical IP under `aaa server radius dynamic-author`, permit bidirectional `UDP/1700` across branch/DC firewalls between PSN subnets and NAD Loopbacks, and verify `ACL_CWA_REDIRECT` / `ACL_POSTURE_REDIRECT` names match ISE profiles character-for-character.',
        'Platform Limits: Catalyst 9800 FlexConnect APs support local `url-redirect-acl` up to local AP ACL limits (keep ACLs concise without broad `object-group` nesting); Catalyst 9300 software HTTP intercept drops or throttles excessive concurrent TCP/443 redirect punts under `CoPP` (`system-cpp-police-forus`) during massive lobby storms unless plain-HTTP OS probes handle initial CNA triggers.',
        'Operational Risk Warning: NEVER solve a `CoA NAK (Unknown Client)` behind an L4 load balancer by blindly enabling `SNAT` on CoA traffic without preserving NAD identity, and NEVER globally switch `Profiling CoA` to `Port Bounce` to mask a DHCP lease problem—doing so drops live VoIP calls and multi-domain docks across the building.',
        'Deterministic Rollback: If a newly deployed `url-redirect-acl` or `FlexConnect` policy breaks guest/posture onboarding at a branch, roll back the ISE Policy Set authorization profile from the broken `CWA`/`Posture` profile to a verified `Permit` / `Guest-Internet-Static` profile and issue `clear access-session` on affected test ports while tracing `UDP/1700` and `ACL` hits.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 / C9800 CoA Multi-PSN Trust & Hairpin Debug Commands',
          platform: 'Cisco IOS-XE 17.15',
          code: `! === 1. Trust All PSN Physical IPs (Even When Auth Uses VIP or Primary/DR) ===
aaa server radius dynamic-author
 client 10.200.50.21 server-key 7 <REDACTED>
 client 10.200.50.22 server-key 7 <REDACTED>
 client 10.200.51.21 server-key 7 <REDACTED>
 auth-type any
!
ip radius source-interface Loopback0
!
! === 2. Live CoA & Redirect Hairpin Diagnostic Suite ===
show aaa dynamic-author statistics
show access-session interface GigabitEthernet1/0/18 details
show access-lists ACL_CWA_REDIRECT
! Caution: Run debug conditionally in maintenance/lab or with ACL filter
! debug aaa coa
! debug ip admission all`
        },
        {
          title: 'CoA Statistics & Hairpin Root-Cause Evidence + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 (Simulated)',
          code: `show aaa dynamic-author statistics
show access-session interface GigabitEthernet1/0/18 details
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! [Fault State: PSN-2 sent CoA directly from 10.200.50.22 while switch trusted only LB VIP]
! C9300-BLDG4# show aaa dynamic-author statistics
! Dynamic Authorization Statistics:
!   CoA Requests Received : 0          (Firewall dropped asymmetric UDP/1700)
!   OR after firewall fix before dynamic-author fix:
!   CoA Requests Received : 14
!   CoA ACKs Sent         : 0
!   CoA NAKs Sent         : 14         (Unknown Client / Invalid Server Key)
!
! [Fixed State: All PSN physical IPs added to dynamic-author + UDP/1700 FW rule]
! C9300-BLDG4# show aaa dynamic-author statistics
!   CoA Requests Received : 15
!   CoA ACKs Sent         : 1          (Latest session promoted cleanly)
!   CoA NAKs Sent         : 14`
        }
      ],
      expected:
        'Simulated evidence: `show aaa dynamic-author statistics` immediately separates a firewall drop (`CoA Requests Received: 0`) from an untrusted PSN IP/key (`CoA NAKs Sent: 14`), and adding every physical PSN IP under `aaa server radius dynamic-author` restores `CoA ACKs Sent` and completes the portal transition.',
      comparisonTable: {
        title: 'CWA / Posture Hairpin Failure Fingerprints & Exact Fix',
        headers: ['Observed Symptom', 'Faulty Layer / Component', 'Exact CLI / Log Signature', 'Deterministic Fix'],
        rows: [
          ['Browser spins; portal never loads', 'IOS-XE `url-redirect-acl` inverted', 'AireOS-style `permit ip any host PSN` redirects PSN!', 'Switch PSN/DNS/DHCP lines to `deny` before `permit tcp www`'],
          ['Portal says Success, loops back', 'CoA UDP/1700 blocked or NAKed', '`CoA Requests Received: 0` or `CoA NAKs > 0`', 'Open FW UDP/1700 PSN->NAD & add all PSNs to `dynamic-author`'],
          ['Portal loads via IP, fails by FQDN', 'DNS / Split-Horizon / TLS SAN', '`ERR_NAME_NOT_RESOLVED` or HSTS TLS stop', 'Fix Split-DNS + bind Public CA `SAN` cert to `Portal` role'],
          ['FlexConnect client stalls on Posture', 'Local switching vs AP ACL / GW path', 'Client probe never reaches WLC/PSN `:8905`', 'Push `PRA` to FlexConnect profile + allow PSN `:8443/:8905` from branch']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After migrating a branch WLAN from a legacy AireOS 5520 WLC to Catalyst 9800, Guest CWA lets unauthenticated users browse the internet while blocking the ISE portal',
          causes: [
            'Engineer copied the AireOS redirect ACL verbatim (`permit ip any host PSN` / `deny tcp any any eq www`), which on IOS-XE redirects traffic TO the PSN itself and bypasses general web traffic!'
          ],
          resolution: [
            'Invert the `url-redirect-acl` to IOS-XE syntax: `deny` DNS, DHCP, and every PSN IP; `permit` TCP/80 (`www`) and `443`; and verify a companion pre-auth `dACL` blocks corporate RFC 1918 and non-portal internet destinations.'
          ]
        },
        {
          symptom:
            'CoA from ISE works cleanly on the local headquarters campus yet fails (`0` CoA packets received) across all 49 remote WAN branch switches',
          causes: [
            'Branch switches reach ISE PSNs via an F5 VIP over SD-WAN/MPLS, while PSNs originate CoA (`UDP/1700`) directly from PSN interface IPs—triggering stateful firewall reverse-path/unsolicited-UDP drops at the DC perimeter.'
          ],
          resolution: [
            'Add explicit firewall rules permitting `ISE PSN real IPs -> All NAD Loopbacks UDP/1700` (and return responses), OR remove the unnecessary ADC VIP in favor of native IOS-XE `aaa group server radius` pointing directly to PSN IPs.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does an endpoint complete the ISE Guest or Posture portal with "Success" in the browser yet immediately receive the portal again on the next page load while Catalyst show aaa dynamic-author statistics shows CoANAK?',
          a: 'A `CoA NAK` proves the `UDP/1700` packet reached the switch/WLC, but the NAD rejected it—typically because the CoA shared secret mismatched, the incoming PSN IP was absent from `aaa server radius dynamic-author` (common behind LB VIPs), or the client roamed/aged out so the `Audit-Session-ID` returned `Session Not Found`.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you distinguish an asymmetric firewall drop of CoA UDP/1700 from a shared-secret mismatch or stale Audit-Session-ID in Catalyst 9300 / C9800 CLI telemetry?',
          a: 'Inspect `show aaa dynamic-author statistics`: if `CoA Requests Received` stays `0` while ISE Live Logs report `CoA Timeout`, a firewall or routing mismatch dropped `UDP/1700` in transit. If `CoA Requests Received` increments alongside `CoA NAKs Sent`, the packet arrived—check `debug aaa coa` or RADIUS stats to separate invalid shared-secret/authenticator from unknown session IDs.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can Cisco Secure Client ISE Posture fail silently behind a C9800 FlexConnect Local Switching AP even when Central Web Auth redirects work cleanly?',
          a: 'In FlexConnect Local Switching, the AP intercepts HTTP locally while the user\'s data plane never traverses the central WLC. If the `Posture Redirect ACL` (`PRA`) fails to map to the FlexConnect Policy Profile, or local branch NAT/firewall policies drop Secure Client\'s `:8905` / `:8443` provisioning probes to the central PSN, CWA webauth works while Posture discovery stalls.',
          difficulty: 'Principal'
        },
        {
          q: 'What exact difference in behavior occurs when an engineer puts permit ip any any at the end of a Catalyst 9800/9300 url-redirect-acl instead of restricting interception to HTTP/HTTPS?',
          a: 'Because `permit` in an IOS-XE `url-redirect-acl` triggers redirection, `permit ip any any` forces non-HTTP protocols—including ICMP, NTP, DNS responses, or returning portal packets if `deny PSN` was missed—into the software web-auth intercept engine, saturating CPU and breaking background OS connectivity probes.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Diagnose & Repair Redirect ACL Inversion and Asymmetric CoA Drops',
        objectives: [
          'Observe `CoA Requests Received: 0` vs `CoA NAKs Sent` in `show aaa dynamic-author statistics`.',
          'Correct an inverted AireOS-style redirect ACL on IOS-XE.'
        ],
        steps: [
          'Apply an intentionally inverted `ACL_CWA_REDIRECT` (`permit` on PSN IP, `deny` on `www`) and verify browser traffic bypasses the portal.',
          'Restore proper `deny` on DNS/DHCP/PSN + `permit` on `www`, then omit the secondary PSN IP from `aaa server radius dynamic-author` and observe `CoA NAK` on portal completion.',
          'Add the PSN IP to `dynamic-author`, retest, and verify `CoA ACKs Sent` increments cleanly.'
        ]
      },
      references: [
        {
          label: 'Catalyst 9300 Security Configuration Guide — Change of Authorization Support (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/change_of_authorization_support.html'
        },
        {
          label: 'Catalyst 9300 Security Configuration Guide — Web Authentication Redirection to Original URL',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/web_authentication_redirection_to_original_URL.html'
        },
        {
          label: 'RFC 5176 — Dynamic Authorization Extensions to RADIUS (CoA)',
          url: 'https://www.rfc-editor.org/info/rfc5176'
        }
      ]
    },
    3
  );


  // ===========================================================================
  // SUBCATEGORY 8: ISE HA FAILURE MATRIX, 50-SITE OT NAC & CLEARPASS MIGRATION
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 7. ise-ha-pan-failover-manual-vs-auto
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    haOtMigrationSub,
    {
      id: 'ise-ha-pan-failover-manual-vs-auto',
      title: 'ISE PAN Failover Engineering: Manual Promotion vs Auto-Failover Witness, Split-Brain Quorum & Blast Radius Matrix',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect Cisco ISE 3.4 PAN high availability by weighing Manual Promotion vs Automatic PAN Failover with a third-site Health-Check Witness node, mapping exact PSN/Guest/ERS/pxGrid blast radius during PAN outages, and executing conflict-free PAN failback.',
      tags: [
        'ISE 3.4',
        'PAN Failover',
        'Split-Brain',
        'Witness Node',
        'High Availability',
        'ERS API',
        'Deployment Sync',
        'Quorum'
      ],
      overview:
        'In Cisco ISE 3.3/3.4, the Policy Administration Node (PAN) owns the authoritative read/write Oracle configuration database and replicates policy changes outward to Secondary PAN and all Policy Service Nodes (PSNs). Because PSNs operate from locally synchronized read-only configuration replicas, a Primary PAN crash does NOT stop 802.1X, MAB, or TACACS+ authentication—yet it immediately halts Admin GUI writes, Guest Sponsor approvals, BYOD/Endpoint group updates, and ERS/OpenAPI automation until Secondary PAN is promoted. Choosing between **Manual PAN Promotion** and **Automatic PAN Failover** with a **Health-Check Witness Node** requires strict failure-domain discipline so a brief WAN partition never triggers dual-Primary split-brain database divergence.',
      keyConcepts: [
        {
          term: 'Manual PAN Promotion vs Automatic PAN Failover (Witness Quorum)',
          detail:
            'Manual Promotion keeps Secondary PAN in read-only standby until an administrator explicitly promotes it—zero split-brain risk, ideal when Primary PAN sits in an active DC and brief 15-minute config freezes are acceptable. Automatic PAN Failover pairs Primary PAN, Secondary PAN, and a dedicated **Health-Check Witness Node** (typically an MnT or PSN in a 3rd fault domain): Secondary PAN only promotes if BOTH Secondary PAN and the Witness confirm Primary PAN is unreachable.'
        },
        {
          term: 'Witness Placement & Double-Partition Behavior',
          detail:
            'If the Health-Check Witness node sits in the same DC1 rack/subnet as Primary PAN, a DC1 power or WAN outage blinds BOTH Primary PAN and Witness simultaneously—preventing Secondary PAN in DC2 from achieving quorum to auto-promote! Conversely, if the Witness sits in a 3rd cloud/region and loses contact with BOTH PANs, neither side holds quorum and Secondary PAN safely refuses promotion (preventing dual-Primary split-brain).'
        },
        {
          term: 'PAN Outage Blast Radius: What Survives vs What Stops',
          detail:
            'While BOTH Primary and Secondary PAN are offline (or Primary is down pre-promotion): **Survives indefinitely** -> RADIUS 802.1X/MAB/TEAP/EAP-TLS, TACACS+ Device Admin, existing TrustSec SGACLs/dACLs, cached Profiling, and CoA from healthy PSNs. **Fails immediately** -> Admin GUI policy edits, Guest Portal self-registration/Sponsor account creation, `Endpoint Identity Group` writes, BYOD cert issuance on PAN-hosted CA, and ERS/OpenAPI `POST`/`PUT`/`DELETE` calls.'
        },
        {
          term: 'Active Directory Join, Licensing & System Certificates Across PAN Roles',
          detail:
            'Each PSN maintains its own local AD machine account join and `EAP Authentication` cert independently—so AD auth does not depend on PAN uptime. However, **ISE Smart Licensing** token sync and **Internal CA Root/Sub-CA** governance require an active Primary PAN; Secondary PAN must hold identical `Admin` / `pxGrid` trust certificates and pre-verified DNS/NTP reachability to AD/Smart Licensing before promotion.'
        },
        {
          term: 'Conflict-Free PAN Failback & Replication Recovery',
          detail:
            'When an isolated or failed former Primary PAN recovers after Secondary PAN was promoted and served new Guest/Endpoint/Policy writes, the returning node MUST rejoin as Secondary PAN (never re-asserting Primary role with stale DB changes!) so the authoritative Primary pushes a clean full/incremental DB sync (`Sync Status: In Sync`) before any planned maintenance failback.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Principal architects separate **Data-Plane Authentication Availability** (owned by distributed PSNs) from **Control-Plane Write Availability** (owned by Primary PAN). Because PSNs already possess full local DB caches, panicking and force-promoting a Secondary PAN during a 90-second WAN flap causes far worse damage—creating two writable PANs (`Split-Brain`) that accumulate conflicting `Endpoint` and `GuestUser` IDs, forcing a destructive DB reset/re-register of the demoted node.',
        'Preconditions: Verify `Replication Status: In Sync` across every node in `Administration > System > Deployment` before maintenance; ensure RTT between Primary PAN, Secondary PAN, and Witness stays within ISE latency guidelines (typically `< 300 ms` across WAN, ideally `< 50 ms` for PAN DB sync); verify TCP ports `1521` (Oracle DB), `12001` (JGroups/Messaging), and `443` are open cleanly between PANs and Witness; and take a fresh encrypted Configuration + Operational backup before testing failover.',
        'Platform Limits: Cisco ISE supports at most TWO PANs (1 Primary + 1 Secondary) per deployment—there is NO active-active multi-master PAN write capability. Auto-failover detection timers (`Health Check` polling + failure count) take roughly 3–5 minutes by design to avoid flapping on transient packet loss; Guest and ERS APIs hitting a single PAN FQDN rather than a DNS CNAME/GSLB VIP still require DNS or VIP update after promotion unless automated via VIP health probe (`/ers/config/...` or Admin GUI 443 check).',
        'Operational Risk Warning: NEVER run `Manual Promotion` while the original Primary PAN is actually still online on the network (merely unreachable from your admin laptop)—you will create an immediate Dual-Primary split-brain cluster where PSNs split allegiance! Always verify Primary PAN reachability from at least two PSNs or the out-of-band console before clicking Promote.',
        'Deterministic Rollback: If Secondary PAN auto-promoted falsely due to an asymmetrical Witness glitch, keep ONLY one node as Primary PAN (quarantine/shut down the stale node\'s ISE application via `application stop ise` first), verify policy consistency on the active Primary, re-register or restore the former Primary as Secondary (`Register` + wait for `In Sync`), and execute a scheduled planned promotion back to DC1.'
      ],
      cliConfigs: [
        {
          title: 'ISE PAN CLI Status, Replication Diagnostics & Emergency Safe Demotion',
          platform: 'Cisco ISE 3.4 CLI (SSH / Console)',
          code: `! === 1. Verify Active ISE Personas, Sync & DB Processes on Both PANs ===
show application status ise
show logging application ise-psc.log tail
show logging application deployment.log tail
!
! === 2. Verify PSN Policy Continuity on Catalyst Switch During PAN Outage ===
show aaa servers
show access-session
!
! === 3. Emergency Split-Brain Prevention Before Rejoining Failed Old PPAN ===
! On isolated old Primary PAN via OOB Console BEFORE restoring WAN/NIC:
! application stop ise
! (Restore WAN -> Wait for Secondary PAN in DC2 to serve as sole Primary ->
!  Start ISE and re-register/sync old node as Secondary PAN cleanly)`
        },
        {
          title: 'Simulated ISE PAN Auto-Failover & Witness Health Verification Output',
          platform: 'Cisco ISE 3.4 CLI & Deployment Health (Simulated)',
          code: `! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! [DC1-PPAN-01 unreachable -> Witness Node MNT-REG3 (10.200.53.10) confirms DOWN]
! ISE-DC2-SPAN-01/admin# show application status ise
! ISE PROCESS NAME                       STATE            PROCESS ID
! --------------------------------------------------------------------
! Database Listener                      running          18421
! Database Server                        running          67 PROCESSES
! Application Server                     running          21044
! Identity Mapping Service               running          21990
! ...
!
! [Deployment Status Check via CLI/API after Auto-Promotion]
! Node: ISE-DC2-SPAN-01   Persona: Primary PAN (Promoted)   Sync: Authoritative
! Node: ISE-MNT-REG3      Persona: Health-Check Witness     Quorum: 2/3 (DC2+Witness)
! Node: ISE-PSN-DC1-01    Persona: PSN                      Status: Connected to DC2-SPAN
! Node: ISE-PSN-DC2-01    Persona: PSN                      Status: Connected to DC2-SPAN
! Live Auth Status across 50 sites: 0 RADIUS Auth drops during PAN transition.`
        }
      ],
      expected:
        'Simulated evidence: When `DC1-PPAN-01` fails, the 3rd-site Witness `ISE-MNT-REG3` forms a `2/3` quorum with `ISE-DC2-SPAN-01` to promote Secondary PAN cleanly while all regional PSNs continue serving 802.1X/MAB/TACACS+ authentications with zero RADIUS drops.',
      comparisonTable: {
        title: 'Cisco ISE 3.4 PAN HA Modes & Split-Brain Matrix',
        headers: ['Scenario / Mode', 'Auth Impact (PSNs)', 'Admin/Guest/ERS Impact', 'Split-Brain Risk & Recovery'],
        rows: [
          ['Manual PAN Failover (DC1 PPAN dead)', 'Zero drop (PSNs serve from local cache)', 'Paused until manual promote (5–15 min)', 'Near zero; administrator verifies DC1 down first'],
          ['Auto-Failover + 3rd-Site Witness', 'Zero drop', 'Restored automatically in ~3–5 min', 'Low; requires Witness + SPAN quorum'],
          ['Auto-Failover (Witness in DC1 with PPAN!)', 'Zero drop', 'Fails to auto-failover if DC1 power dies!', 'Design flaw; Witness dies alongside PPAN'],
          ['WAN Partition Without Witness (Forced Promote)', 'PSNs follow reachable PAN', 'Both PANs accept writes!', 'Severe split-brain; requires DB re-sync/re-register']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After a WAN outage between DC1 and DC2 heals, `Administration > System > Deployment` shows `Sync Failed` and Guest accounts created in DC2 are missing on DC1',
          causes: [
            'Both DC1 and DC2 operated as Primary PAN simultaneously during the partition (or returning PPAN was never demoted before WAN reconnected), causing Oracle sequence conflicts.'
          ],
          resolution: [
            'Determine which PAN holds the authoritative latest policies/endpoints, deregister the divergent Secondary PAN, verify clean config/operational backup, and re-register the standby PAN cleanly so full DB replication restores `In Sync`.'
          ]
        },
        {
          symptom:
            'Automatic PAN Failover is enabled, DC1 Primary PAN powered off completely, yet DC2 Secondary PAN remained Standby after 15 minutes',
          causes: [
            'The configured Health-Check Witness node was co-located in DC1 (or blocked on TCP/443/ICMP/Health-Check port from DC2), leaving Secondary PAN unable to confirm quorum.'
          ],
          resolution: [
            'Relocate the Health-Check Witness designation to an MnT/PSN node in a 3rd site/cloud availability zone with independent routing to BOTH DC1 and DC2 PANs, and verify `deployment.log` witness polling status.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'When both Primary PAN and Secondary PAN become completely unreachable across a 50-site enterprise, which network access functions keep operating normally on PSNs and which workflows fail immediately?',
          a: 'PSNs keep executing 802.1X `EAP-TLS`/`TEAP`, MAB, TACACS+ Device Admin, existing dACL/TrustSec SGT enforcement, and local RADIUS accounting indefinitely from their local replicated Oracle DB copies. Workflows requiring PAN read/write DB transactions—Admin GUI edits, Guest Sponsor approvals, new BYOD/Guest endpoint creation, and ERS/OpenAPI writes—fail immediately until a PAN returns.',
          difficulty: 'Principal'
        },
        {
          q: 'What happens inside an ISE PAN Auto-Failover cluster if the dedicated Health-Check Witness node loses reachability to BOTH Primary and Secondary PANs simultaneously, or sits in the same DC failure domain as Primary PAN?',
          a: 'If the Witness loses contact with BOTH PANs (e.g., Witness WAN outage), Secondary PAN never receives confirmation that Primary is down, so promotion safely stalls rather than risking split-brain. If the Witness sits inside the same DC failure domain as Primary PAN and DC1 loses power/WAN, BOTH Primary and Witness vanish together—blocking Secondary PAN from auto-promoting during the exact disaster it was built for.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can promoting a Secondary PAN during a WAN partition cause silent Guest Portal or ERS API write conflicts once the WAN link recovers, and how do you reconcile replication safely?',
          a: 'If Primary PAN stayed alive on the far side of the partition, both nodes issue independent Endpoint/Guest writes and policy changes (`Dual-Primary`). When WAN recovers, replication rejects conflicting sequences. Safe recovery requires choosing one authoritative PAN, stopping/deregistering the divergent node, and re-registering it cleanly as Secondary to receive a full authoritative sync.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the operational difference between Primary PAN failure and Primary MnT failure when evaluating whether to trigger an emergency manual PAN promotion?',
          a: 'Primary PAN failure freezes policy/Guest/API writes but leaves monitoring intact if MnT is healthy; Secondary PAN promotion restores writes. Primary MnT failure only shifts Live Logs and reporting to Secondary MnT (which runs active/active)—meaning PAN promotion is completely unnecessary and harmful during an MnT-only incident.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate PSN Auth Continuity & Controlled PAN Promotion/Failback',
        objectives: [
          'Verify 802.1X/MAB authentications continue with zero loss when Primary PAN is isolated.',
          'Practice clean pre-checks and sync verification (`Sync Status: In Sync`) after Secondary PAN promotion.'
        ],
        steps: [
          'Record baseline `show application status ise` and `Deployment` sync status across PPAN, SPAN, and a regional PSN.',
          'Simulate PPAN isolation (`application stop ise` on lab PPAN) and authenticate new 802.1X and MAB endpoints through the PSN; verify 100% `Access-Accept` while observing GUI write restriction.',
          'Promote SPAN (or observe Witness auto-promotion), confirm Guest/API writes resume, then restart the old node as Secondary and verify `Sync Status: In Sync`.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Deployment of Cisco ISE',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html'
        },
        {
          label: 'Cisco ISE Performance, Scalability, and Best Practices',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/cisco-ise-performance-scalability-and-best-practices.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 8. ise-ha-psn-vip-vs-native-radius
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    haOtMigrationSub,
    {
      id: 'ise-ha-psn-vip-vs-native-radius',
      title: 'PSN Clustering & Traffic Steering: L4 Load-Balancer VIPs vs Native Catalyst Server-Groups & RadSec (TCP/2083)',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Eliminate EAP-TLS fragmentation drops, SNAT NAD-lookup failures, and CoA asymmetries by engineering L4 RADIUS VIP persistence (`Calling-Station-Id` + non-SNAT) vs native IOS-XE `least-outstanding` server-groups and RadSec (`TCP/2083`, `RFC 6614`).',
      tags: [
        'ISE 3.4',
        'PSN Clustering',
        'RADIUS LB',
        'RadSec',
        'RFC 6614',
        'Framed-MTU',
        'CoA',
        'Deadtime'
      ],
      overview:
        'Scaling beyond two ISE Policy Service Nodes (PSNs) forces a pivotal transport design choice: place PSNs behind an L4/L7 Load Balancer VIP (F5 BIG-IP / Citrix ADC), rely on native Catalyst IOS-XE `aaa group server radius` (`load-balance method least-outstanding`), or migrate branches to **RadSec (RADIUS over TLS, TCP/2083, `RFC 6614`)**. Putting UDP RADIUS behind a naive L4 VIP introduces three classic production outages: (1) **Source NAT (`SNAT`)** hides real switch Loopback0 IPs behind the ADC Self-IP, breaking ISE NAD matching and shared secrets; (2) **Missing `Calling-Station-Id` (Attr 31) persistence** spreads multi-round `EAP-TLS`/`TEAP` Access-Challenge fragments across different PSNs, aborting TLS handshakes (`5440 Endpoint abandoned EAP session`); and (3) **CoA (`UDP/1700`)** originates from physical PSN IPs back to switches expecting the VIP.',
      keyConcepts: [
        {
          term: 'Native Catalyst `least-outstanding` Server-Group vs External L4 VIP',
          detail:
            'On wired Catalyst 9000 switches, `aaa group server radius` with `load-balance method least-outstanding batch-size 25` balances sessions directly across 2–6 PSNs while pinning all EAP rounds of a single session to the same PSN—eliminating external ADC failure domains, SNAT breaks, and CoA IP mismatches. L4 ADCs remain valuable primarily for large WLC wireless fleets or VPN concentrators needing single-VIP consolidation.'
        },
        {
          term: 'ADC VIP SNAT Breakage & Persistence (`Calling-Station-Id` + `Framed-MTU`)',
          detail:
            'When an ADC load-balances UDP/1812, enabling SNAT (`AutoMap`) replaces the Catalyst switch\'s `Loopback0` source IP with the F5 Self-IP—causing ISE to evaluate every switch in the enterprise under one generic ADC Network Device entry! Production RADIUS VIPs MUST use **No-SNAT (Direct L3 Routing / nPath DSR)** so ISE sees true NAD IPs, AND enforce **RADIUS Attribute 31 (`Calling-Station-Id`) + Source-IP persistence (`>= 120s`)** so multi-packet EAP-TLS challenges never hit a second PSN.'
        },
        {
          term: '`Framed-MTU` & UDP Fragmentation Across WAN / IPsec Tunnels',
          detail:
            'EAP-TLS and TEAP server certificate chains frequently exceed `1500` bytes across multi-round Access-Challenges. If ISE leaves `Framed-MTU` too large (`1500`+) over an IPsec/GRE WAN with `1400 B` path MTU, fragmented UDP/1812 frames lose fragments or bypass ADC UDP persistence hashes on non-initial fragments! Setting `radius-server attribute 12` / ISE `Allowed Protocols` `Framed-MTU 1300` (or `1200` over VPN) forces smaller unfragmented EAP payloads.'
        },
        {
          term: 'RadSec (`RADIUS over TLS`, TCP/2083, `RFC 6614`) Architecture',
          detail:
            'RadSec encapsulates RADIUS AuthN, Accounting, and Dynamic Authorization (`CoA`) inside a single persistent **mutual-TLS (`mTLS`) TCP/2083** tunnel between the Catalyst switch (`crypto pki trustpoint`) and ISE PSN! This replaces weak cleartext-attribute UDP/1812 MD5 shared secrets with TLS 1.2/1.3 encryption, eliminates UDP fragmentation drops, and routes `CoA` natively inside the established TLS connection—solving firewall UDP/1700 asymmetry.'
        },
        {
          term: 'RadSec TCP Head-of-Line & Keepalive Dead-Detection Caveats',
          detail:
            'Because RadSec uses TCP instead of stateless UDP, a silent dark-fiber brownout can stall TCP retransmission timers longer than UDP `timeout 3 retransmit 2` unless RadSec `dtls`/TCP keepalive (`radsec keepalive` / `deadtime`) is tuned. Additionally, placing RadSec behind a TCP proxy VIP requires TLS pass-through or mutual-cert termination—native IOS-XE server-groups targeting 2+ PSN RadSec peers directly remain simpler and more deterministic.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Principal architects match transport to NAD type: for **2,000 wired Catalyst switches**, native IOS-XE `aaa group server radius` pointing directly to 2 regional Primary PSNs + 2 secondary DR PSNs (`load-balance method least-outstanding batch-size 25`, `automate-tester probe-on`, `deadtime 5`)—or **RadSec TCP/2083** over untrusted WANs—avoids ADC bottlenecks completely. If an ADC VIP is mandated for WLCs/VPNs, prove three gates before sign-off: (1) No-SNAT routing (`ISE sees real WLC IP`), (2) `Calling-Station-Id` iRule/persistence, and (3) every physical PSN IP listed in `aaa server radius dynamic-author`.',
        'Preconditions: For RadSec (`RFC 6614`), enroll every Catalyst switch and ISE PSN (`RadSec` cert usage) under a shared trusted Enterprise Sub-CA, verify `NTP` accuracy (`TLS handshake fails on clock drift`), enable `TLS` RadSec under ISE `Administration > System > Settings > Protocols > RADIUS` and per-NAD `Enable RadSec`, and keep `Framed-MTU <= 1300` on UDP RADIUS EAP-TLS profiles across WANs.',
        'Platform Limits: Catalyst 9300/9500 IOS-XE 17.15 supports RadSec (`port 2083`) natively with `crypto pki trustpoint`, though each switch maintains persistent TLS sockets per configured PSN (`verify platform TLS session budgets`). On ISE 3.4, a single large PSN (`SNS-3755`) supports tens of thousands of active endpoints, while keeping per-PSN `TPS` under 50% sustained load preserves N+1 headroom during a peer PSN failure.',
        'Operational Risk Warning: NEVER enable `SNAT` on an ADC RADIUS VIP without explicit `Radius-Client-IP` / non-SNAT policy verification—and NEVER run `radsec` migration across remote sites before testing `CRL`/`OCSP` reachability on the switch itself (`if switch cannot validate PSN RadSec cert revocation under strict PKI check, TLS tunnel drops and locks out the branch!`).',
        'Deterministic Rollback: Keep classic UDP `1812/1813` RADIUS server definitions pre-staged alongside RadSec (`or retain direct PSN server-group fallback`), so reverting a failing RadSec trustpoint or ADC VIP requires only swapping the `aaa group server radius` membership back to direct UDP PSNs and running `clear aaa servers`.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 Native Least-Outstanding UDP vs RadSec (TCP/2083 RFC 6614) Configuration',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === OPTION A: Native Direct UDP Server-Group (Zero ADC Dependency) ===
radius server ISE-PSN-EU1
 address ipv4 10.200.50.21 auth-port 1812 acct-port 1813
 timeout 3
 retransmit 2
 automate-tester username ise-probe probe-on
 key 7 <REDACTED>
!
radius server ISE-PSN-EU2
 address ipv4 10.200.51.21 auth-port 1812 acct-port 1813
 timeout 3
 retransmit 2
 automate-tester username ise-probe probe-on
 key 7 <REDACTED>
!
aaa group server radius ISE_NATIVE_GRP
 server name ISE-PSN-EU1
 server name ISE-PSN-EU2
 load-balance method least-outstanding batch-size 25
 deadtime 5
!
! === OPTION B: Mutual-TLS RadSec (TCP/2083) Eliminating UDP Frag & Secrets ===
radius server ISE-RADSEC-EU1
 address ipv4 10.200.50.21 auth-port 2083 acct-port 2083
 tls port 2083
 tls connectiontimeout 5
 tls trustpoint client TP_CAT9K_RADSEC
 tls trustpoint server TP_ISE_CA_ROOT
 tls idle-timeout 3600`
        },
        {
          title: 'RADIUS LB, RadSec TLS Socket & Dead-Timer Verification + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 (Simulated)',
          code: `show aaa servers
show radius statistics
show crypto pki certificates TP_CAT9K_RADSEC
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-EU-04# show aaa servers
! RADIUS: id 1, priority 1, host 10.200.50.21, auth-port 2083, acct-port 2083
!      Protocol: TLS (RadSec)  State: current UP, duration 14d06h
!      TLS Connection: Established (TLSv1.3, Cipher TLS_AES_256_GCM_SHA384)
!      Authen: request 48210, timeouts 0, fail 12, success 48198
!      Dynamic-Author (CoA over TLS): received 412, ack 412, nak 0
!
! RADIUS: id 2, priority 2, host 10.200.51.21, auth-port 1812, acct-port 1813
!      State: current UP (automate-tester active, deadtime 5 min)
!      Authen: request 320, timeouts 0, success 320`
        }
      ],
      expected:
        'Simulated evidence: `show aaa servers` verifies `Protocol: TLS (RadSec)` established with `TLSv1.3` (`0` timeouts across `48,210` auths) and `CoA over TLS` (`ack 412, nak 0`), backed by a secondary UDP/1812 server running `automate-tester` and `deadtime 5`.',
      comparisonTable: {
        title: 'RADIUS Transport Steering: ADC VIP vs Native Server-Group vs RadSec',
        headers: ['Architecture Criterion', 'ADC L4 VIP (F5/NetScaler)', 'Native Catalyst Server-Group', 'RadSec (TCP/2083, RFC 6614)'],
        rows: [
          ['EAP Multi-Round Stickiness', 'Needs `Calling-Station-Id` persistence', 'Built-in (`least-outstanding` + `batch-size`)', 'Inherent via persistent TCP/TLS socket'],
          ['CoA (UDP/1700) Symmetry', 'Broken if SNAT or missing PSN IP trust', 'PSNs talk directly to NAD `Loopback0`', 'CoA rides cleanly inside mTLS TCP/2083'],
          ['WAN Fragmentation (`MTU`)', 'High risk without `Framed-MTU 1300`', 'Needs `Framed-MTU 1300` on WAN paths', 'Immune (TCP segments automatically)'],
          ['Transport Security & Secrets', 'Weak MD5 secret; clear EAP attributes', 'Weak MD5 secret; clear EAP attributes', 'Full TLS 1.2/1.3 encryption + mTLS X.509']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After migrating Catalyst switches behind a new F5 RADIUS VIP, all switches fail authentication with `Unknown Network Access Device` in ISE even though Loopback0 IPs are registered',
          causes: [
            'F5 Virtual Server had `Source Address Translation: AutoMap` (`SNAT`) enabled, rewriting the switch source IP to the F5 Self-IP so ISE failed to match the Catalyst NAD entry and shared secret.'
          ],
          resolution: [
            'Disable `SNAT` on the RADIUS Virtual Server (`Direct L3 Return` / DSR or route return traffic through the F5) so ISE sees the authentic switch `Loopback0` IP, OR switch wired Catalyst NADs to native `aaa group server radius`.'
          ]
        },
        {
          symptom:
            'RadSec (`TCP/2083`) tunnel fails to establish between Catalyst 9300 and ISE PSN with `%PKI-3-CERT_VALIDATION_FAIL`',
          causes: [
            'Switch clock drifted (`NTP` unsynchronized) or switch lacked the `TP_ISE_CA_ROOT` issuing chain / CRL reachability for the PSN RadSec certificate.'
          ],
          resolution: [
            'Verify `show clock` / `show ntp status` on the switch, import the complete Root + Sub-CA chain into `TP_ISE_CA_ROOT`, and configure `revocation-check none` (or confirm reachable CDP/OCSP) on the local switch trustpoint if offline branches lack CRL access.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What breaks immediately in Cisco ISE Policy Sets and Shared Secret lookup if an engineer enables Source NAT (SNAT) on an F5/ADC RADIUS VIP in front of ISE PSNs?',
          a: 'ISE identifies Network Access Devices (`NADs`), shared secrets, and `Network Device Groups` (`Location`/`Device Type`) by the UDP packet\'s Layer-3 source IP. Enabling SNAT replaces every switch\'s unique `Loopback0` with the ADC\'s Self-IP—breaking per-site NDG policy rules and rejecting switches whose shared secrets don\'t match a generic ADC NAD entry.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare UDP/1812 RADIUS with dead-criteria against RadSec (TCP/2083, RFC 6614) for authenticating 50 remote WAN sites over untrusted or Internet transport.',
          a: 'Classic UDP/1812 leaves RADIUS attributes unencrypted, hides payloads only via MD5 shared secrets, fragments large EAP-TLS chains across IPsec links, and sends CoA asymmetrically on UDP/1700. RadSec wraps AuthN, Accounting, and CoA inside an encrypted mutual-TLS TCP/2083 tunnel—solving secret rotation, firewall traversal, and MTU fragmentation while requiring PKI lifecycle discipline on switches.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can setting Framed-MTU too high (e.g., 1500) during EAP-TLS/TEAP authentication over a VPN or IPsec WAN cause persistent timeouts behind an L4 RADIUS VIP?',
          a: 'EAP-TLS certificate chains generate Access-Challenge payloads larger than a `1380–1420 B` IPsec/GRE WAN MTU. Fragmented UDP packets often lose trailing fragments over non-PMTUD tunnels or hash differently on an L4 load balancer lacking Layer-4 port headers on fragment 2—stalling the handshake until `Framed-MTU` is lowered to `1200–1300` bytes.',
          difficulty: 'Senior'
        },
        {
          q: 'In IOS-XE aaa group server radius, how does load-balance method least-outstanding batch-size 25 preserve multi-round EAP stickiness without requiring an external load balancer?',
          a: 'IOS-XE assigns all packets of a single 802.1X/EAP session to the PSN chosen at session start, and `batch-size 25` dispatches blocks of 25 new transactions to the PSN with the fewest pending outstanding requests—balancing load fairly across PSNs while ensuring multi-round EAP-TLS challenges never bounce mid-handshake.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Compare Native `least-outstanding` Dead-Criteria vs RadSec `TCP/2083` Failover',
        objectives: [
          'Configure `least-outstanding batch-size 25` + `automate-tester` on Catalyst 9300 and measure PSN failover timing.',
          'Validate mutual-TLS `RadSec` session establishment and CoA delivery over `TCP/2083`.'
        ],
        steps: [
          'Configure `ISE_NATIVE_GRP` with two PSNs, `deadtime 5`, and `automate-tester probe-on`; run `show aaa servers` to verify `UP` state.',
          'Drop UDP/1812 toward PSN-1 and confirm `automate-tester` marks PSN-1 `DEAD` and steers new authentications cleanly to PSN-2.',
          'Enroll a test PKI trustpoint for `RadSec` (`port 2083`), inspect `show aaa servers` for `TLSv1.3` establishment, and trigger a CoA from ISE to confirm `CoA over TLS` ACK increments.'
        ]
      },
      references: [
        {
          label: 'Catalyst 9300 Security Configuration Guide — Configuring RADIUS Server Load Balancing (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/radius_server_load_balancing.html'
        },
        {
          label: 'Catalyst 9300 Security Configuration Guide — Configuring RadSec (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_radsec.html'
        },
        {
          label: 'RFC 6614 — Transport Layer Security (TLS) Encryption for RADIUS',
          url: 'https://www.rfc-editor.org/info/rfc6614'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 9. ise-ha-mnt-loss-replication-queue
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    haOtMigrationSub,
    {
      id: 'ise-ha-mnt-loss-replication-queue',
      title: 'ISE MnT Failure, Active/Active Syslog Replication Queues, Accounting Storms & Disk Exhaustion Survival',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Prevent MnT Oracle DB stalls and `/opt` disk exhaustion across 100,000-endpoint ISE clusters by dissecting Active/Active MnT syslog ingestion, RADIUS Accounting interim storms, pxGrid/ANC session-directory outages, and safe disk-reclamation playbooks.',
      tags: [
        'ISE 3.4',
        'MnT',
        'Syslog Queue',
        'RADIUS Accounting',
        'RFC 2866',
        'Disk Exhaustion',
        'Live Logs',
        'High Availability'
      ],
      overview:
        'Cisco ISE Monitoring & Troubleshooting (MnT) nodes ingest high-volume RADIUS/TACACS+ syslog streams from every PSN, maintain the live Active Sessions directory, and power Live Logs, Compliance Reports, and MnT-triggered CoA/ANC lookups. Unlike PAN (Active/Standby), Primary and Secondary MnT run **Active/Active**—every PSN sends syslog telemetry (`UDP/20514` or TLS `TCP/20514`) simultaneously to both MnTs. While losing one or even BOTH MnT nodes never stops PSNs from authenticating endpoints, MnT outages blind Live Logs, stall MnT-initiated CoA/pxGrid lookups, and often stem from **RADIUS Accounting interim storms** or unchecked local `/opt` tablespace exhaustion.',
      keyConcepts: [
        {
          term: 'Active/Active MnT Syslog Ingestion & Local PSN Buffer Behavior',
          detail:
            'PSNs emit internal syslog records to BOTH Primary and Secondary MnT concurrently. If Primary MnT fails, Secondary MnT already holds live session telemetry and automatically serves Live Logs/Reports from the Admin GUI. If BOTH MnTs vanish, PSNs queue or drop outbound telemetry after local buffer caps—authentication (`802.1X`/`MAB`) continues normally, but Live Logs go dark.'
        },
        {
          term: 'RADIUS Accounting (`RFC 2866`) Interim-Update Storms & `newinfo` Tuning',
          detail:
            'Enabling aggressive `aaa accounting update periodic 5` (every 5 minutes) across 100,000 endpoints generates ~333 accounting packets/sec continuously even when zero users changed state—saturating PSN accounting threads and exploding MnT Oracle DB IOPS! Production Catalyst configs MUST set `aaa accounting update newinfo periodic 1440` (emit updates only when Device-Sensor/IP changes, plus 24-hour keepalive) alongside `aaa accounting suppress null-username`.'
        },
        {
          term: 'MnT Session Directory Impact on CoA, Guest & pxGrid ANC',
          detail:
            'Although PSNs track their own local RADIUS/CoA session state for immediate CWA/Posture flows, cross-node actions—such as Threat-Centric NAC (`pxGrid ANC` quarantine by IP/MAC), Guest Admin disconnects across clusters, or Admin GUI "Force CoA" triggered from Live Logs—query the **MnT Active Session Directory** to discover which PSN owns the endpoint! Losing both MnTs blinds cross-node CoA discovery.'
        },
        {
          term: 'ISE `/opt` Filesystem Exhaustion & Auto-Purge Mechanics',
          detail:
            'ISE stores the Oracle MnT database, local backups, and logs on `/opt`. When `show disks` reaches `>= 80–90%` (often due to disabled MnT Data Purge, oversized `ise-psc.log`/debug logging left enabled, or local `/localdisk` backup bloat), Oracle tablespace freezes or MnT Java processes crash (`Database Server` down)—blocking reporting and risking node instability unless purged gracefully.'
        },
        {
          term: 'External SIEM Offload (`Remote Syslog`) vs Local MnT Retention',
          detail:
            'Rather than retaining 180+ days of detailed auth logs inside MnT Oracle DB (which bloats disk to terabytes and slows upgrades), keep MnT local retention lean (`14–30 days`) and forward structured syslog over TLS/UDP to an external SIEM (Splunk/Sentinel/QRadar) for long-term compliance auditing.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Principal engineers treat MnT sizing as an **IOPS and disk-retention problem**, not just a CPU spec. A single switch misconfigured with `aaa accounting update periodic 1` or left with `DEBUG` syslog severity in ISE can starve MnT Oracle writes across the entire deployment. Decoupling dedicated MnT appliances (`SNS-3655`/`3755`) on fast SSD/NVMe storage—running strictly Active/Active Primary + Secondary MnT with external SIEM forwarding—protects PAN and PSNs from log-storm collateral damage.',
        'Preconditions: Configure `aaa accounting update newinfo periodic 1440` and `aaa accounting suppress null-username` across all 2,000 switches; set ISE MnT `Data Purging` retention (`14–30 days`) and verify automated daily purge schedules; configure an off-box SFTP/NFS repository for backups (never leave multi-GB backups inside `/localdisk` indefinitely!); and configure external SIEM syslog targets alongside SNMP/API disk-utilization alerts (`warning at 70%, critical at 80%`).',
        'Platform Limits: Cisco ISE permits at most TWO MnT nodes (Primary + Secondary) per cluster. Excessive `RADIUS Accounting` CPS or oversized MnT databases directly lengthen ISE upgrade/backup windows from 45 minutes to 6+ hours—and `/opt` hitting 100% halts Oracle DB cleanly only until space is freed, sometimes requiring `application configure ise` MnT DB purge or reset.',
        'Operational Risk Warning: NEVER enable `DEBUG` log level on ISE `Log Categories` (`RADIUS`, `Profiler`, `Runtime-AAA`) across production PSNs and forget to revert to `WARN`/`INFO`—debug logs fill `/opt` within hours and trigger false MnT congestion! Equally, never manually `rm` Oracle `.dbf` database files from root shell; always use Cisco ISE CLI (`application configure ise` / `delete` backup artifacts) or TAC-verified purge procedures.',
        'Deterministic Rollback: If MnT disk utilization crosses `85%` during an accounting storm, immediately raise switch `periodic` accounting intervals (`1440`) via Ansible/Catalyst Center, revert any active ISE `DEBUG` log levels to `WARN`, delete stale local backups/core dumps from `localdisk:/`, shorten MnT retention (`7–14 days`) to trigger immediate purge, and verify `show disks` + `show application status ise` stabilize before restarting `ise` processes on the MnT node.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 Accounting-Storm Prevention & Device-Sensor Update Throttling',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300)',
          code: `! === 1. Prevent Unnecessary Periodic RADIUS Accounting Storms ===
aaa accounting dot1x default start-stop group ISE_PROD_GRP
aaa accounting system default start-stop group ISE_PROD_GRP
! Only send Interim updates on attribute changes + 24h (1440 min) keepalive
aaa accounting update newinfo periodic 1440
aaa accounting suppress null-username
!
! === 2. Throttle Device-Sensor & Disable Unnecessary Accounting Floods ===
device-sensor accounting
device-sensor notify new-tlvs
!
! === 3. Verify Accounting Queue & Server Health ===
show aaa servers
show accounting`
        },
        {
          title: 'ISE MnT Disk Health, Process State & Purge Diagnostics + Simulated Output',
          platform: 'Cisco ISE 3.4 CLI (Simulated)',
          code: `! === ISE CLI Disk & Application Health Checks ===
show disks
show application status ise
dir localdisk:
! Safe interactive MnT DB management menu (when disk pressure persists):
! application configure ise -> [Option: Reset M&T Session Database / Purge M&T]
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! ISE-MNT-DC1/admin# show disks
! temp. space 2% used (421100 of 19842100)
! /storedconfig: 1% used
! /opt: 88% used (510220400 of 579800000)   <-- WARNING: Accounting storm + old debug logs
!
! [After disabling DEBUG logs, deleting 45GB local backups & tuning periodic 1440]
! ISE-MNT-DC1/admin# show disks
! /opt: 41% used (237718000 of 579800000)
! ISE-MNT-DC1/admin# show application status ise
! MnT Log Collector                      running          19012
! MnT Log Processor                      running          19244
! Database Server                        running          67 PROCESSES`
        }
      ],
      expected:
        'Simulated evidence: `show disks` detects `/opt` at `88%` during an accounting/debug storm while PSNs continue authenticating endpoints; removing stale local backups, reverting `DEBUG` logging, and setting `aaa accounting update newinfo periodic 1440` drops `/opt` back to `41%` with `MnT Log Collector/Processor` running cleanly.',
      comparisonTable: {
        title: 'MnT Outage Scenarios & Operational Recovery Actions',
        headers: ['Failure Condition', 'PSN Auth Impact', 'Live Logs / ANC / CoA Impact', 'Primary Remediation'],
        rows: [
          ['Primary MnT Dead; Secondary UP', 'None (0 drops)', 'GUI seamlessly shows Secondary MnT telemetry', 'Repair/replace Primary MnT; re-sync'],
          ['Both Primary & Secondary MnT Dead', 'None (0 drops)', 'Live Logs dark; cross-node GUI/ANC CoA fails', 'Restore at least one MnT; verify PSN buffers'],
          ['Accounting Storm (`periodic 1–5`)', 'High PSN acct queue pressure', 'MnT DB IOPS spike & delayed Live Logs', 'Enforce `aaa accounting update newinfo periodic 1440`'],
          ['`/opt` Partition >= 90% Full', 'Auth ok unless co-located PSN', 'Oracle DB stalls; MnT Collector stops writing', 'Clear `localdisk:` backups, stop `DEBUG`, purge MnT']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'ISE Live Logs lag 20–45 minutes behind real-time 802.1X authentications even though Catalyst switches show immediate `Authc Success`',
          causes: [
            'Catalyst switches were left with `aaa accounting update periodic 1` (or `5`), flooding MnT Collectors with redundant interim updates across tens of thousands of endpoints.',
            'High disk wait (`iowait`) on MnT virtual machine due to shared slow SAN storage or oversized un-purged MnT database.'
          ],
          resolution: [
            'Audit all NADs for `aaa accounting update newinfo periodic 1440`, verify MnT VM meets Cisco SSD/NVMe IOPS specs (`>= 500+ IOPS` sustained), and enforce 14–30 day MnT auto-purge.'
          ]
        },
        {
          symptom:
            'pxGrid Adaptive Network Control (ANC) quarantine from firewall/SIEM fails to disconnect a compromised host even though pxGrid status reads Connected',
          causes: [
            'Both MnT nodes are degraded or MnT Active Session lookup failed to correlate the endpoint IP to its owning PSN, preventing CoA dispatch.'
          ],
          resolution: [
            'Check `show application status ise` on both MnT nodes for `MnT Log Processor` health and confirm `SISF device-tracking` + `RADIUS Accounting Start` actually delivered the endpoint IP to MnT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'When both Primary and Secondary ISE MnT nodes go offline simultaneously, which ISE capabilities fail immediately and why do Catalyst 802.1X/MAB authentications continue succeeding?',
          a: 'Live Logs, MnT Compliance Reports, Active Session lookups, and cross-node CoA/pxGrid ANC triggers fail immediately because telemetry and the global session index live on MnT. Meanwhile, PSNs authenticate 802.1X/MAB directly against their local policy/identity DB replicas and local AD connections without querying MnT—so switchport access stays online.',
          difficulty: 'Principal'
        },
        {
          q: 'How can an aggressive Switch/WLC RADIUS Accounting Interim-Update timer (such as 60 seconds across 80,000 endpoints) cripple ISE MnT performance and fill /opt disk partitions?',
          a: 'Every 60 seconds, 80,000 endpoints generate over `1,330` RADIUS Accounting-Interim packets/sec even while completely idle. PSNs turn every update into syslog messages written to MnT Oracle tables—exhausting disk IOPS, delaying real-time Live Logs by tens of minutes, and rapidly filling `/opt` unless `newinfo periodic 1440` is used.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can ISE CoA actions triggered by pxGrid ANC or MnT Live Logs fail during a Primary MnT outage even when the PSN node serving the switch is completely healthy?',
          a: 'When an external SIEM/pxGrid client or admin invokes ANC quarantine by IP/MAC, ISE queries the MnT Session Directory to determine WHICH PSN owns that endpoint\'s `Audit-Session-ID`. If MnT is down or lagged behind an accounting backlog, ISE cannot locate the owning PSN to dispatch `CoA` (`UDP/1700`).',
          difficulty: 'Senior'
        },
        {
          q: 'What is the safe operational sequence to reclaim an ISE MnT node whose /opt database filesystem has reached 95% without corrupting Oracle DB or dropping PSN authentication?',
          a: 'First disable any left-on `DEBUG` log categories in ISE, clear stale local backups/bundles from `localdisk:`, and throttle switch `aaa accounting` storms; next use ISE Admin GUI `Data Purging` or CLI `application configure ise` (`Purge/Reset M&T DB`) cleanly—never deleting raw Oracle `.dbf` files from root shell.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Rehearse Accounting-Storm Suppression & MnT Failover Verification',
        objectives: [
          'Verify `aaa accounting update newinfo periodic 1440` emits Accounting updates only on TLV/IP changes.',
          'Observe zero 802.1X outage when MnT ingestion is paused.'
        ],
        steps: [
          'Configure `aaa accounting update newinfo periodic 1440` and `suppress null-username` on a lab Catalyst 9300.',
          'Authenticate a client and inspect `show accounting` + ISE MnT Live Logs to confirm immediate `Start` and `IP` binding via `device-tracking`.',
          'Stop the lab MnT service temporarily (`application stop ise` on lab MnT or block `20514`), authenticate a second endpoint on the PSN, and confirm immediate `Access-Accept` with zero delay.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE Performance, Scalability, and Best Practices',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/cisco-ise-performance-scalability-and-best-practices.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Deployment of Cisco ISE',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html'
        },
        {
          label: 'RFC 2866 — RADIUS Accounting',
          url: 'https://www.rfc-editor.org/info/rfc2866'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 10. ise-wan-outage-critical-auth-survivability
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    haOtMigrationSub,
    {
      id: 'ise-wan-outage-critical-auth-survivability',
      title: 'Branch WAN Outage Survivability: IBNS 2.0 Critical Auth, Voice/Data Split, C9800 FlexConnect & Thundering-Herd Recovery',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Ensure remote branches survive multi-hour WAN cuts without locking out desks or dropping existing sessions by engineering IBNS 2.0 `AAA_DOWN` Voice/Data Critical templates, FlexConnect Local Auth fallback, and staggered `aaa-available` recovery preventing PSN thundering-herd storms.',
      tags: [
        'ISE 3.4',
        'Critical Auth',
        'IBNS 2.0',
        'WAN Survivability',
        'FlexConnect',
        'Voice VLAN',
        'Thundering Herd',
        'AAA_DOWN'
      ],
      overview:
        'When a branch office loses its dual WAN links—or a data center outage isolates central ISE PSNs—remote switches and wireless APs must continue admitting employees, VoIP phones, and printers locally while preserving security boundaries. Naive Critical Auth configs fail in three common ways: (1) placing IP phones into the Critical Data VLAN instead of preserving the Voice VLAN (`voice` keyword), (2) letting existing authenticated sessions drop when `reauthentication` timers expire mid-outage, and (3) configuring aggressive instant `event aaa-available -> clear-session` across 2,000 switches simultaneously, triggering a **thundering-herd RADIUS storm** that collapses recovering PSNs!',
      keyConcepts: [
        {
          term: 'Split `CRITICAL_VOICE_TMPL` vs `CRITICAL_DATA_TMPL` (`Voice` Domain Preservation)',
          detail:
            'On a `multi-domain` desk port hosting both a Cisco/Poly IP phone (`VOICE` domain) and a PC (`DATA` domain), matching `AAA_DOWN` with a single `service-template` forces the phone out of its Voice VLAN—breaking SIP/RTP QoS and DHCP Option 150! In IBNS 2.0, add separate `class-map` checks (`match authorization-status` / `voice` vs `data` or `authentication event server dead action authorize voice` + `vlan <DATA_VLAN>`) so phones enter `Voice VLAN` while PCs enter `CRITICAL_DATA_VLAN` + `ACL_CRITICAL_DATA`.'
        },
        {
          term: 'Existing Session Preservation During `reauthentication` (`keep-alive` vs Kick)',
          detail:
            'If a corporate laptop authenticated 3 hours ago (`SGT 10`, `VLAN 110`) and its 4-hour `reauthentication` timer fires during a WAN cut, naive `authentication-failure` handlers reset the port into Critical Auth (changing IP/VLAN and dropping active local/SMB files!). Configure `event authentication-failure` to distinguish `existing session reauth` (`NO` disconnect; maintain current `Authorized` state until `AAA_ALIVE` or `reauth` succeeds) from `brand-new plug-in` (`CRITICAL_DATA_TMPL`).'
        },
        {
          term: 'Inaccessible Auth Bypass (IAB) vs IBNS 2.0 `AAA_DOWN`',
          detail:
            'Legacy IBNS 1.0 relied on `authentication event server dead action authorize vlan <X>` and `Inaccessible Auth Bypass` (`IAB`) per-interface commands. Modern IBNS 2.0 centralizes survivability inside `policy-map type control subscriber`: `class AAA_DOWN` (`match result-type aaa-timeout`) activates `service-template` rules cleanly across all ports while `automate-tester` + `deadtime 5` prevents 15-second timeouts per endpoint.'
        },
        {
          term: 'Catalyst 9800 FlexConnect Local Switching & Survivability Modes',
          detail:
            'Branch APs running FlexConnect Local Switching keep local VLAN traffic flowing if WAN cuts, BUT new Wi-Fi clients cannot reach central PSNs over CAPWAP! Architects deploy either: (a) **FlexConnect Local Auth** (AP acts as local PEAP/EAP-FAST/MAC authenticator during WAN loss—note: cannot verify `EAP-TLS` against central AD CS OCSP without local CA/cache), OR (b) **FlexConnect Survivability / Emergency PSK SSID** pre-staged and disabled until WAN outage (`EAP-TLS` existing clients stay connected via `PMK` caching!).'
        },
        {
          term: 'Thundering-Herd Prevention on `event aaa-available`',
          detail:
            'When a major regional MPLS/SD-WAN hub recovers, 50 sites x 40 switches = 2,000 NADs detect `ISE UP` within the same 5 seconds. Firing `clear-session` on every port simultaneously launches `60,000+` concurrent `EAP-TLS` handshakes at recovering PSNs! Mitigate by either using `reauthenticate` with randomized `reauth` timers (`session-timeout` jitter), `deadtime` staggered `automate-tester` timers, or `aaa-available` targeted ONLY to sessions actually flagged in `CRITICAL_AUTH` (`class CRITICAL_SESSION` instead of `class always clear-session`).'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Survivability has three distinct phases: **Pre-Failure** (proactive `automate-tester` + `deadtime 5` marks dead PSNs in seconds rather than hanging endpoints), **During Outage** (existing authenticated ports stay untouched in their assigned VLAN/SGT, newly plugged phones receive `Voice` critical access, newly plugged PCs hit `CRITICAL_DATA_TMPL` with a bounded local ACL permitting local servers/internet/DHCP/DNS while isolating sensitive DC/PCI ranges), and **Recovery** (`aaa-available` clears ONLY `CRITICAL_AUTH` ports with staggered reauth so healthy sessions avoid redundant drops).',
        'Preconditions: Define `CRITICAL_DATA_VLAN` (or stay on existing access VLAN with `ACL_CRITICAL_DATA` so existing DHCP subnets match!) and `Voice VLAN` on every branch switch; configure `automate-tester username ise-health-probe probe-on` + `deadtime 5`; verify `ACL_CRITICAL_DATA` allows DHCP/DNS/local printers and outbound SASE/Internet if needed while blocking unauthorized admin subnets; and lab-test by dropping UDP/1812 at the branch WAN router.',
        'Platform Limits: Catalyst 9300/9200 IBNS 2.0 holds local `service-template` ACLs in hardware Security ACL TCAM—keep `ACL_CRITICAL_DATA` compact (`< 25 ACEs`). On Catalyst 9800 FlexConnect APs, `PMK` cache survival keeps already-roaming WPA2/WPA3 clients connected during short CAPWAP outages (`Standalone Mode`), whereas brand-new FlexConnect `EAP-TLS` logins cannot complete without a local branch PSN or FlexConnect Local Auth fallback.',
        'Operational Risk Warning: NEVER configure `class always -> clear-session` unconditionally under `event aaa-available` across 2,000 switches—besides causing a thundering-herd PSN DDoS on WAN recovery, it bounces ports of users whose existing sessions NEVER entered Critical Auth, dropping live VoIP/Teams calls across the entire company the instant ISE recovers!',
        'Deterministic Rollback: If a newly pushed Critical Auth `service-template` blocks local branch traffic during an outage or breaks VoIP phones (`missing voice template`), push an emergency `service-template` update widening `ACL_CRITICAL_DATA` or revert `event authentication-failure` to `authorize` on `CRITICAL_VLAN` via out-of-band console/management and run `clear access-session`.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 IBNS 2.0 Branch Survivability (`Voice` + `Data` Critical Auth & Safe Recovery)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300)',
          code: `! === 1. Local Critical ACL & Service Templates ===
ip access-list extended ACL_CRITICAL_DATA
 permit udp any eq bootpc any eq bootps
 permit udp any any eq domain
 permit ip any 10.50.0.0 0.0.255.255
 deny ip any 10.200.0.0 0.0.255.255
 permit ip any any
!
service-template CRITICAL_VOICE_TMPL
 voice vlan
!
service-template CRITICAL_DATA_TMPL
 vlan 110
 access-group ACL_CRITICAL_DATA
!
! === 2. Match AAA_DOWN & Existing Critical Sessions Only ===
class-map type control subscriber match-all AAA_DOWN
 match result-type aaa-timeout
!
class-map type control subscriber match-all IN_CRITICAL_VOICE
 match activated-service-template CRITICAL_VOICE_TMPL
!
class-map type control subscriber match-all IN_CRITICAL_DATA
 match activated-service-template CRITICAL_DATA_TMPL
!
policy-map type control subscriber PM_BRANCH_SURVIVAL
 event session-started match-all
  10 class always do-until-failure
   10 authenticate using dot1x priority 10
   20 authenticate using mab priority 20
 event authentication-failure match-first
  10 class AAA_DOWN do-until-failure
   10 activate service-template CRITICAL_DATA_TMPL
   20 activate service-template CRITICAL_VOICE_TMPL
   30 authorize
 event aaa-available match-first
  10 class IN_CRITICAL_DATA do-until-failure
   10 clear-session
  20 class IN_CRITICAL_VOICE do-until-failure
   10 clear-session`
        },
        {
          title: 'Branch Critical Auth & Recovery Verification + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 (Simulated)',
          code: `show aaa servers
show access-session
show access-session interface GigabitEthernet1/0/5 details
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! [WAN Cut: Both central PSNs marked DEAD by automate-tester]
! C9300-BR14# show aaa servers
! RADIUS: id 1, host 10.200.50.21, State: current DEAD (deadtime left 241s)
! RADIUS: id 2, host 10.200.51.21, State: current DEAD (deadtime left 243s)
!
! [Existing authenticated Gi1/0/4 stays AUTHORIZED on SGT 10; new PC on Gi1/0/5 hits Critical]
! C9300-BR14# show access-session interface GigabitEthernet1/0/5 details
! Interface:  GigabitEthernet1/0/5   MAC: 3c52.8211.09aa   Domain: DATA
! Status: Authorized   Method status list: dot1x No Response / Server Dead
! Local Policies:
!   Service Template: CRITICAL_DATA_TMPL (VLAN 110, ACL_CRITICAL_DATA)
!
! [WAN Restores: aaa-available clears ONLY Gi1/0/5 (IN_CRITICAL_DATA); Gi1/0/4 untouched!]`
        }
      ],
      expected:
        'Simulated evidence: `show aaa servers` shows both PSNs marked `DEAD`, already-authenticated port `Gi1/0/4` remains untouched in `SGT 10`, new endpoint `Gi1/0/5` activates `CRITICAL_DATA_TMPL` (`VLAN 110` + `ACL_CRITICAL_DATA`), and on WAN recovery `aaa-available` clears ONLY `IN_CRITICAL_DATA` without disconnecting existing sessions.',
      comparisonTable: {
        title: 'Branch Survivability Mechanisms During Central ISE WAN Loss',
        headers: ['Scenario', 'Recommended Design', 'Behavior During Outage', 'Recovery Behavior'],
        rows: [
          ['Existing 802.1X Wired User', 'Keep authorized state on `aaa-timeout`', 'Zero interruption; stays on assigned VLAN/SGT', 'Normal periodic reauth resumes silently'],
          ['New Wired PC Plug-In', '`AAA_DOWN` -> `CRITICAL_DATA_TMPL`', 'Admitted on local VLAN + `ACL_CRITICAL_DATA`', '`IN_CRITICAL_DATA` triggers `clear-session`'],
          ['New Wired IP Phone Plug-In', '`CRITICAL_VOICE_TMPL` (`voice vlan`)', 'Phone stays in Voice VLAN with DSCP QoS', '`IN_CRITICAL_VOICE` re-auths cleanly when idle'],
          ['Branch Wi-Fi (FlexConnect)', 'Local Switching + `PMK` / Local Auth', 'Existing clients roam via PMK; local auth option', 'AP re-joins WLC CAPWAP seamlessly']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After a 30-minute branch WAN outage resolves, 100% of active VoIP calls and laptops across all 50 branches drop simultaneously for 60 seconds',
          causes: [
            'IBNS 2.0 `event aaa-available` executed `10 class always -> clear-session` unconditionally, tearing down EVERY healthy authenticated port across 2,000 switches and flooding recovering PSNs simultaneously.'
          ],
          resolution: [
            'Restrict `event aaa-available` to `class IN_CRITICAL_DATA` / `class IN_CRITICAL_VOICE` (`match activated-service-template ...`) so ONLY endpoints sitting in Critical Auth re-authenticate, and stagger switch `automate-tester` / `reauthentication` timers.'
          ]
        },
        {
          symptom:
            'During a simulated WAN cut test, a newly connected IP phone on a branch port drops into the Data VLAN (`110`) instead of Voice VLAN (`210`)',
          causes: [
            '`CRITICAL_DATA_TMPL` ran without `CRITICAL_VOICE_TMPL` (`voice vlan`) or lacked domain-specific matching under `AAA_DOWN`.'
          ],
          resolution: [
            'Configure explicit `service-template CRITICAL_VOICE_TMPL` (`voice vlan`) paired with `CRITICAL_DATA_TMPL` and verify CDP/LLDP `voice vlan` discovery stays active on the access port.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'During a 4-hour branch WAN outage, why must a branch switch\'s Critical Auth policy handle Voice endpoints differently from Data endpoints, and how do you configure it in IBNS 2.0?',
          a: 'Placing an IP phone into `CRITICAL_DATA_VLAN` strips it from Voice QoS trust, DHCP Option 150/TFTP provisioning, and Voice VRF reachability. In IBNS 2.0, you define a separate `service-template CRITICAL_VOICE_TMPL` (`voice vlan`) alongside `CRITICAL_DATA_TMPL` (`vlan <data>` + `access-group`) so phones retain Voice VLAN isolation and QoS.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you prevent already-authenticated users at a branch office from getting disconnected when their 802.1X reauthentication timer fires while central ISE PSNs are unreachable?',
          a: 'Configure IBNS 2.0 `event authentication-failure` / `aaa-timeout` handling alongside `authentication timer reauthenticate` + `server-dead` continuity (or match `authorization-status unauthorized` before applying `CRITICAL_DATA_TMPL`), ensuring already-authorized sessions preserve their active VLAN/dACL/SGT instead of resetting into Critical Auth.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can configuring event aaa-available -> clear-session on 2,000 switches across 50 sites cause a secondary ISE PSN meltdown the moment a core WAN circuit recovers?',
          a: 'Firing `class always clear-session` resets BOTH Critical-Auth ports AND every already-healthy session simultaneously across 2,000 switches—generating tens of thousands of simultaneous `EAP-TLS` TLS handshakes (`Thundering Herd`) that exhaust PSN CPU queues and trigger fresh `deadtime` failovers. Restrict `aaa-available` strictly to `match activated-service-template CRITICAL_*` and stagger timers.',
          difficulty: 'Principal'
        },
        {
          q: 'Contrast Catalyst 9800 FlexConnect Central Auth vs FlexConnect Local Auth (AP-hosted local RADIUS/EAP) when designing branch wireless survival during WAN cuts.',
          a: 'FlexConnect Central Auth caches PMKs on APs so *existing* roaming clients stay online during WAN loss, whereas *new* wireless logins fail until CAPWAP returns. FlexConnect Local Auth lets APs authenticate local PEAP/PSK/MAB lists locally during WAN loss—keeping new users online at the cost of maintaining local AP auth rules and losing `EAP-TLS` CRL checks.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Voice/Data Critical Auth Split & Selective `aaa-available` Recovery',
        objectives: [
          'Prove already-authenticated sessions survive WAN cut without VLAN reset.',
          'Prove `IN_CRITICAL_DATA` clears ONLY Critical-Auth sessions on WAN restore.'
        ],
        steps: [
          'Authenticate PC-A cleanly on `Gi1/0/4`, then block UDP/1812/1813 to all ISE PSNs until `show aaa servers` shows `DEAD`.',
          'Verify PC-A stays `Authorized` on `Gi1/0/4`, then plug PC-B into `Gi1/0/5` and confirm `CRITICAL_DATA_TMPL` activates immediately.',
          'Restore UDP/1812 reachability and verify `Gi1/0/5` clears and promotes via 802.1X while `Gi1/0/4` maintains uninterrupted session uptime.'
        ]
      },
      references: [
        {
          label: 'Catalyst 9300 Security Configuration Guide — Configuring IEEE 802.1x Port-Based Authentication',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html'
        },
        {
          label: 'Catalyst 9300 Security Configuration Guide — Configuring AAA Authorization and Authentication Cache',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_aaa_authorization_and_authentication_cache.html'
        },
        {
          label: 'Catalyst 9300 Security Configuration Guide — Configuring VLAN RADIUS Attributes',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_vlan_radius_attributes.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 11. ise-scale-50sites-2000switches-blueprint
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    haOtMigrationSub,
    {
      id: 'ise-scale-50sites-2000switches-blueprint',
      title: 'Enterprise Scale Blueprint: Sizing Cisco ISE 3.4 for 50 Sites, 2,000 Switches & 100,000+ Endpoints',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect a greenfield 50-site, 2,000-switch (`100,000+` endpoints) Cisco ISE 3.4 deployment with dedicated PAN/MnT/PSN node sizing, regional PSN affinity, APS/TPS burst math, `Network Device Group` hierarchies, and `Essentials`/`Advantage`/`Premier` licensing allocation.',
      tags: [
        'ISE 3.4',
        'Capacity Sizing',
        '50 Sites',
        '2000 Switches',
        'PSN Affinity',
        'NDG Hierarchy',
        'Licensing',
        'Architecture Blueprint'
      ],
      overview:
        'Scaling Cisco ISE from a two-node pilot to a 50-site, 2,000-switch, 100,000-endpoint production fabric requires disciplined persona separation, peak authentications-per-second (APS) budgeting, and hierarchical Network Device Group (NDG) governance. Colocating PAN/MnT/PSN onto two "All-in-One" nodes past ~10,000–20,000 active sessions creates lethal resource contention where MnT disk IOPS or Admin GUI queries degrade live `EAP-TLS` latency. A Principal reference blueprint separates **2 Dedicated PAN**, **2 Dedicated MnT**, **6–8 Dedicated Regional PSNs** (`N+1` per hub), **2 Dedicated pxGrid nodes**, regional RADIUS affinity groups, and explicit `Essentials`/`Advantage`/`Premier` licensing alignment.',
      keyConcepts: [
        {
          term: 'Dedicated Persona Separation (`2 PAN + 2 MnT + N Regional PSNs + 2 pxGrid`)',
          detail:
            'At 100,000+ concurrent endpoints across 2,000 NADs, Cisco ISE Best Practices strictly mandate dedicated PANs (`Primary/Secondary`), dedicated MnTs (`Primary/Secondary` on high-IOPS SSD/NVMe), and dedicated regional PSNs (`SNS-3655`/`SNS-3755` or Large VMs `32 vCPU / 128 GB RAM`). Separating personas guarantees MnT log surges never starve PSN EAP worker threads and PSN auth bursts never stall PAN Oracle DB replication.'
        },
        {
          term: 'Steady-State vs Peak Burst Authentications-Per-Second (`APS` / `TPS`) Math',
          detail:
            'Steady-state load for `100,000` endpoints with an `8-hour (28,800s)` reauth timer equals only `~3.5 APS` (`100,000 / 28,800`)—deceptively low! Real capacity planning sizes for **shift-change / power-recovery bursts** (e.g., 20,000 endpoints connecting in 10 minutes = `~33–50 APS` + accounting + posture scans). Size PSNs so normal utilization stays `< 35%` (`N+1` survival keeps peak `< 70%` if a PSN drops).'
        },
        {
          term: 'Regional PSN Affinity & Cross-Region Failover Server-Groups',
          detail:
            'Grouping 50 sites into regional hubs (`EMEA-Hub`, `AMER-Hub`, `APAC-Hub`) assigns each site\'s 40 switches a primary pair of local-region PSNs (`< 25 ms` RTT for low `EAP-TLS` latency) plus secondary hub PSNs (`DR`) in `aaa group server radius`. Regional affinity prevents trans-oceanic `8-round` EAP-TLS RTT penalties (`8 * 150 ms = 1.2s` auth delay) while preserving global resilience.'
        },
        {
          term: 'Hierarchical `Network Device Groups` (`NDGs`) for 2,000 NADs',
          detail:
            'Never register 2,000 switches flat in ISE! Standardize `NDG` trees (`Location#All Locations#Region#SiteCode#Building` + `Device Type#All Device Types#Campus-Switch#C9300` vs `OT-Switch#IE3400`). Policy Sets then write clean site-independent rules (`Location == EMEA` -> `EMEA-AD`, `Device Type == OT-Switch` -> `OT-Monitor-Policy`) instead of maintaining 2,000 brittle per-IP exceptions.'
        },
        {
          term: 'ISE 3.4 Smart Licensing Tiers (`Essentials`, `Advantage`, `Premier` & `Device Admin`)',
          detail:
            '`Essentials` covers basic `802.1X`, `MAB`, `Guest`, `TACACS+` base rules (`Device Admin` needs separate add-on license per PSN/node!). `Advantage` unlocks **Profiling, BYOD, TrustSec SGTs, pxGrid**, and basic MDMs. `Premier` (formerly Apex) unlocks **Posture compliance & Advanced MDM / Threat-Centric NAC**. Active sessions consume concurrent licenses dynamically (`VM` + `Node` base + endpoint tiers).'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Principal architects build the 50-site ISE topology around **fault isolation and predictable template automation**. Every switch across the 50 sites shares an identical IBNS 2.0 `policy-map`, differing only by two site variables pushed via NetBox/Ansible or Catalyst Center: `Primary_Regional_PSNs` and `Secondary_DR_PSNs`. Meanwhile, ISE Policy Sets match hierarchical `NDG` tags (`Location`, `DeviceType`) so onboarding Site #48 requires adding zero new Authorization Policy lines—only creating the Site `NDG` and registering the 40 switch Loopbacks via ISE ERS/OpenAPI.',
        'Preconditions: Validate regional WAN RTT (`< 100 ms` between local switches and local PSNs, `< 300 ms` for PAN-to-PSN DB replication), confirm dedicated DNS/NTP/AD Domain Controllers exist in each region so local PSNs do not traverse the WAN to query AD for `MSCHAPv2`/machine lookups, size `SNS-3755` / VM reservations (`CPU/RAM 100% reserved`, thick-provisioned NVMe SSDs—never oversubscribe ESXi hypervisors!), and pre-create the full `NDG` tree in PAN via API.',
        'Platform Limits: Cisco ISE 3.4 Large deployments (`500K–2M` active endpoint DB, `500K` concurrent sessions on `SNS-3795` clusters) allow up to `50` PSNs total, strictly `2` PANs, `2` MnTs, and up to `4` pxGrid nodes. Never deploy ISE VMs on slow spinning HDDs or CPU-overcommitted hosts—ISE\'s Oracle DB and JGroups cluster heartbeats drop nodes cleanly when `CPU Ready > 5%` or disk latency `> 10 ms`.',
        'Operational Risk Warning: NEVER set `authentication timer reauthenticate` to aggressive short intervals like `300s` (5 minutes) across 100,000 endpoints—this artificially forces `333+` EAP-TLS authentications/sec continuously, burning PSN CPU, flooding MnT with logs, and causing random Wi-Fi micro-glitches! Keep `reauth` at `14400s–28800s` (`4–8h`) and rely on `CoA` + `Link-Down` for dynamic state changes.',
        'Deterministic Rollback: Onboarding 50 sites in waves (`Pilot -> Regional Wave 1 -> Wave 2...`) ensures a PSN sizing error or regional AD issue impacts at most 1–2 sites; keep `aaa group server radius` configured with fallback DR-Hub PSNs so removing a congested regional PSN from DNS/switch groups shifts traffic seamlessly within `deadtime 5`.'
      ],
      cliConfigs: [
        {
          title: '50-Site Standardized Catalyst Switch Regional PSN Affinity Template (Ansible/NetBox Jinja2 Model)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9200/9300/9500 Fleet)',
          code: `! === Site-Standardized Regional + DR-Hub RADIUS Affinity ===
! Site: SITE-14 (EMEA-Frankfurt) -> Primary: EU-Hub PSNs, Backup: US-DR PSNs
radius server PSN-EU-01
 address ipv4 10.200.50.21 auth-port 1812 acct-port 1813
 timeout 3
 retransmit 2
 automate-tester username ise-health-probe probe-on
 key 7 <REDACTED>
!
radius server PSN-EU-02
 address ipv4 10.200.51.21 auth-port 1812 acct-port 1813
 timeout 3
 retransmit 2
 automate-tester username ise-health-probe probe-on
 key 7 <REDACTED>
!
radius server PSN-DR-01
 address ipv4 10.201.50.21 auth-port 1812 acct-port 1813
 timeout 4
 retransmit 2
 automate-tester username ise-health-probe probe-on
 key 7 <REDACTED>
!
aaa group server radius ISE_REGIONAL_GRP
 server name PSN-EU-01
 server name PSN-EU-02
 server name PSN-DR-01
 load-balance method least-outstanding batch-size 25
 deadtime 5
!
ip radius source-interface Loopback0
! 8-hour reauth interval (28800s) prevents steady-state PSN CPU churn
authentication timer reauthenticate 28800`
        },
        {
          title: 'Cluster Capacity, NDG Hierarchy & Session Headroom Audit + Simulated Output',
          platform: 'Cisco ISE 3.4 Deployment Model (Simulated)',
          code: `! === Fleet-Wide Verification on Representative Access & Distribution Switches ===
show aaa servers
show access-session
show dot1x all summary
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! [ISE 3.4 Cluster Scale Summary - 50 Sites / 2,000 NADs / 104,200 Active Sessions]
! Persona Topology:
!   PPAN / SPAN (Dedicated Large) : ISE-PAN-01 (DC1), ISE-PAN-02 (DC2)
!   PMnT / SMnT (Dedicated Large) : ISE-MNT-01 (DC1), ISE-MNT-02 (DC2) [NVMe 2TB]
!   Witness (Health Check)        : ISE-PXG-01 (Regional Hub 3)
!   Regional PSNs (6x Large)      : EU-PSN-01/02, AMER-PSN-01/02, APAC-PSN-01/02
! Peak Shift-Change Burst (08:00 Local): 44 APS across EU-PSN-01/02 (28% CPU)
! Steady-State Load (28800s Reauth):     3.6 APS cluster-wide (7% CPU)
! License Utilization: 104,200 Advantage + 42,100 Premier (Posture) -> IN COMPLIANCE`
        }
      ],
      expected:
        'Simulated evidence: Dedicated persona clustering (`2 PAN + 2 MnT + 6 Regional PSNs + pxGrid/Witness`) holds `104,200` concurrent endpoints across `2,000` NADs at just `3.6 APS` steady-state (`7%` CPU) and `44 APS` morning burst (`28%` CPU), leaving full `N+1` failover headroom per region.',
      comparisonTable: {
        title: '50-Site ISE 3.4 Persona Sizing & Licensing Allocation',
        headers: ['Persona / Tier', 'Count & Sizing (100K Endpoints)', 'Primary Workload', 'Key Failure Isolation Rule'],
        rows: [
          ['PAN (`Primary` + `Secondary`)', '2x Dedicated Large (`SNS-3755` / 32vCPU)', 'Policy DB, GUI, ERS/OpenAPI, Internal CA', 'Never co-locate with high-TPS PSNs'],
          ['MnT (`Primary` + `Secondary`)', '2x Dedicated Large (`NVMe >= 500 IOPS`)', 'Active/Active Syslog, Live Logs, Reports', 'Keep `14–30d` DB retention + SIEM offload'],
          ['Regional PSNs (`EU`/`AMER`/`APAC`)', '6–8x Dedicated Large (`N+1` per hub)', 'RADIUS, EAP-TLS/TEAP, CoA, Profiling, TACACS+', 'Direct local AD + regional NAD affinity'],
          ['`Witness` + `pxGrid`', '2x Dedicated (`3rd` fault domain)', 'Auto-Failover Quorum + Cyber Vision/NGFW context', 'Independent routing path to both PANs']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Every morning at 08:30 AM across EMEA sites, `EAP-TLS` logins take 8–12 seconds and PSNs report transient `RADIUS Request Timeout` drops despite 15% average daily CPU',
          causes: [
            'Short `reauthentication` timers (`1800s`) combined with morning laptop docking bursts overloaded an under-sized regional PSN, OR regional PSNs lacked a local AD Domain Controller and queued across high-latency WAN links.'
          ],
          resolution: [
            'Raise switch `reauthentication` intervals to `14400–28800s`, deploy local AD DCs in each PSN region, and distribute switches evenly across 2+ regional PSNs using `load-balance method least-outstanding batch-size 25`.'
          ]
        },
        {
          symptom:
            'Onboarding 40 new switches at Site #32 inadvertently matches the wrong corporate policy tier and opens guest/unrestricted ports',
          causes: [
            'Switches were bulk-imported into ISE under `Location#All Locations` root instead of their `Region/Site/Role` `NDG`, causing `Policy Set` location rules to fall through to a permissive catch-all.'
          ],
          resolution: [
            'Enforce mandatory `NDG` attributes (`Location` + `DeviceType`) inside NetBox/Ansible ERS API onboarding scripts, and ensure catch-all Policy Sets default to Deny/Monitor rather than unrestricted access.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'When scaling Cisco ISE 3.4 to 2,000 switches and 100,000 endpoints across 50 sites, why must you separate Dedicated PAN, MnT, and PSN personas instead of deploying two oversized "All-in-One" nodes?',
          a: 'On co-located All-in-One nodes, heavy MnT Oracle log inserts during a shift change or accounting storm compete directly for disk I/O and CPU with PSN EAP-TLS/CoA threads—spiking auth latency and risking cluster timeouts. Dedicated personas isolate DB/GUI writes (PAN), log IOPS (MnT), and real-time RADIUS/TACACS+ auth (PSNs) cleanly.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you calculate peak RADIUS authentications-per-second (APS) for a 100,000-endpoint fleet during morning shift change or power recovery, and how does reauthentication interval tuning halve PSN load?',
          a: 'Steady-state APS equals `Endpoints / Reauth_Seconds` (`100,000 / 28,800s = 3.5 APS`), whereas peak burst models simultaneous morning logins (`20,000 devices / 600s = 33 APS`, plus 2–3x accounting/posture overhead). Increasing short reauth timers (`3600s` -> `28800s`) slashes background reauth CPU by `87.5%`, reserving PSN capacity for real login bursts.',
          difficulty: 'Principal'
        },
        {
          q: 'Explain which capabilities require Cisco ISE Essentials vs Advantage vs Premier licenses across 50 sites—and what breaks operationally if an Advantage/Premier evaluation expires.',
          a: '`Essentials` permits basic 802.1X, MAB, and Guest access (`Device Admin` adds TACACS+). `Advantage` adds Endpoint Profiling, BYOD, TrustSec SGTs, and pxGrid; `Premier` adds ISE Posture and External MDM Compliance gates. When `Advantage`/`Premier` compliance lapses or eval expires past grace, ISE blocks policy features (`Profiling`/`Posture`/`SGT` evaluation fails or enforces violation lockouts depending on enforcement mode).',
          difficulty: 'Senior'
        },
        {
          q: 'Why should Network Device Groups (NDGs) in ISE follow a strict Region -> Site -> DeviceType hierarchy before onboarding 2,000 Catalyst switches?',
          a: 'Hierarchical `NDGs` decouple policy from individual IP addresses (`10.x.x.x`). Writing Policy Sets against `Device Type == Campus-Switch` vs `OT-Switch` and `Location == EMEA` lets teams add Site #49\'s 40 switches via API by tagging `NDG` attributes—with zero Policy Set edits or brittle subnet lists.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Model Regional PSN Affinity, `NDG` Policy Matching & Burst APS Math',
        objectives: [
          'Validate regional PSN ordering (`EU-01`, `EU-02`, `DR-01`) with `least-outstanding` and `28800s` reauth.',
          'Verify `NDG` `Location` + `DeviceType` Policy Set matching without per-IP switch rules.'
        ],
        steps: [
          'Create hierarchical `NDGs` (`Location#All#EMEA#Site14` and `DeviceType#All#Campus#C9300`) and bind a lab switch Loopback IP.',
          'Apply the standardized `ISE_REGIONAL_GRP` and `authentication timer reauthenticate 28800` template to the lab Catalyst switch.',
          'Confirm ISE Live Logs match the `EMEA-Campus` Policy Set via `NDG` tags and fail over seamlessly to `DR-01` when primary regional PSNs are blocked.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE Performance, Scalability, and Best Practices',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/cisco-ise-performance-scalability-and-best-practices.html'
        },
        {
          label: 'Cisco ISE Licensing Guide',
          url: 'https://www.cisco.com/c/en/us/products/collateral/security/identity-services-engine/ise-licensing-guide-og.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Deployment of Cisco ISE',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 12. ise-ot-manufacturing-ics-nac-safety
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    haOtMigrationSub,
    {
      id: 'ise-ot-manufacturing-ics-nac-safety',
      title: 'OT Manufacturing & ICS NAC Safety: Purdue Level 0–3.5 Guardrails, Monitor/Low-Impact Permanence & Cyber Vision pxGrid',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Deploy NAC safely across manufacturing plants (Purdue Levels 0–3.5) without risking PLC line halts by banning Closed Mode and `CoA-Port-Bounce`, running permanent Monitor/Low-Impact MAB + Fail-Open Critical Auth, and ingesting Cisco Cyber Vision asset intelligence over `pxGrid 2.0`.',
      tags: [
        'ISE 3.4',
        'OT NAC',
        'ICS Safety',
        'Purdue Model',
        'Cyber Vision',
        'pxGrid 2.0',
        'Monitor Mode',
        'IE3400'
      ],
      overview:
        'Applying standard corporate IT `Closed Mode` 802.1X onto a factory floor running real-time PROFINET IRT, EtherNet/IP CIP Safety, or Modbus/TCP control loops is an operational disaster waiting to happen. PLC I/O watchdogs trip in `10–100 ms`—meaning a 2-second `CoA-Port-Bounce`, a RADIUS timeout during shift change, or an active Nessus/Nmap/SNMP profiling probe can trigger an emergency physical E-stop across an entire assembly line. Principal OT network architects keep Purdue Level 1–2 cell ports in permanent **Monitor Mode** or **Low-Impact Mode** with **Fail-Open Critical Auth**, prohibit `CoA-Port-Bounce`, and feed **Cisco Cyber Vision** passive DPI context into ISE via **pxGrid 2.0** so manufacturing teams gain full asset visibility and safe SGT/IDMZ conduit governance without ever halting production.',
      keyConcepts: [
        {
          term: 'Why `Closed Mode` & `CoA-Port-Bounce` Are Banned on Purdue Levels 0–2',
          detail:
            'Industrial drives, robots, and safety PLCs exchange cyclic deterministic frames every few milliseconds. `access-session closed` blocks boot frames until RADIUS responds (if PSN lags or an operator swaps an identical replacement PLC spare without pre-registering its MAC, the line refuses to restart!), while `CoA-Port-Bounce` drops physical carrier for ~2 seconds—tripping safety interlocks and ruining work-in-progress batches.'
        },
        {
          term: 'Permanent Monitor Mode vs Low-Impact Mode in OT Cells',
          detail:
            'On high-availability Level 1–2 cell switches (`Catalyst IE3300/IE3400` or plant `C9300`), `Monitor Mode` (`access-session` `authentication open` + permissive ISE profile) provides 100% live visibility, MAB profiling, and SGT tagging with ZERO risk of locking out a hot-swapped PLC spare! `Low-Impact Mode` (`authentication open` + explicit pre-auth/post-auth `dACL`/`SGT`) permits local cell PLC-to-I/O traffic while blocking unauthorized IT protocols (`RDP`, `SMB`, `Internet`) out of the cell.'
        },
        {
          term: 'Cisco Cyber Vision Passive DPI + `pxGrid 2.0` Integration',
          detail:
            'Active SNMP/Nmap probes crash fragile legacy RTUs and VFDs. Instead, passive industrial sensors (embedded on `Catalyst IE3400`/`IC3000` or SPAN mirrors) inspect industrial protocols (`S7comm`, `CIP`, `Modbus`, `OPC UA`) passively and stream vendor, model, firmware, rack/slot, and vulnerability metadata into ISE over **pxGrid 2.0** (`Asset Visibility`)—achieving exact classification with zero packets injected onto the PLC wire!'
        },
        {
          term: 'Purdue Level 3.5 Industrial DMZ (`IDMZ`) & Fail-Open Critical Survival',
          detail:
            'Because corporate ISE PSNs sit above Level 3.5/4 (`IT/IDMZ`), every WAN/IT firewall interruption isolates plant switches from ISE. All OT switchports MUST enforce `Fail-Open` (`authentication open` + `AAA_DOWN` activating `OT_PRODUCTION_VLAN` without bouncing active ports) so physical plant production never depends on IT WAN or AD uptime.'
        },
        {
          term: 'Joint IT-OT Change Governance & Pre-Authorized Spare Pools',
          detail:
            'Every OT NAC rollout requires written sign-off from Controls/Plant Engineering: documented asset inventories, verified `No-Port-Bounce` ISE Profiler global/exception overrides, pre-staged MAB bypass/grace workflows for 3:00 AM maintenance PLC replacements, and testing strictly during planned plant shutdown windows.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Principal OT NAC prioritizes **Safety and Availability first, Integrity/Containment second**—the inverse of a corporate carpeted office! Rather than blocking unknown MACs at the cell switchport (`Closed Mode`), deploy **Low-Impact / Monitor Mode** paired with **Cisco Cyber Vision pxGrid** to assign `SGTs` (`SGT_PLC`, `SGT_HMI`, `SGT_HISTORIAN`) and enforce strict east-west and north-south **Level 3.5 IDMZ NGFW Conduits** (`only Historian/Jump Host speaks from IDMZ into Level 3/2`, zero Level 4 IT laptops allowed directly onto Level 1 PLCs).',
        'Preconditions: Disable active SNMP/HTTP/Nmap ISE profiling probes toward OT VLANs/switches (rely strictly on passive `Device Sensor` + `Cyber Vision pxGrid 2.0`); verify ISE `Profiler CoA Type` is `No CoA` or `Reauth` (NEVER `Port Bounce`) for all OT NDGs; confirm plant `IE3300/IE3400` or `C9300` ports run `authentication open` + `Fail-Open Critical Auth`; and obtain formal Controls Engineering sign-off before applying port templates during a scheduled line outage.',
        'Platform Limits: Cisco `Catalyst IE3400` supports native `IOx` hosting of the Cisco Cyber Vision passive sensor directly inside the rugged switch without external SPAN appliances, whereas `IE3200/IE3300` or legacy switches mirror (`RSPAN`/SPAN) traffic to an external sensor. Note that `IE3x00` hardware TCAM sizes (`ACL`/`SGACL` entries) are smaller than `C9300X`—keep OT `dACLs`/`SGACLs` concise and enforce heavy L7 industrial protocol inspection (`Modbus function-code`, `OPC UA`) on the IDMZ/Cell NGFW.',
        'Operational Risk Warning: NEVER run automated ISE `ANC Quarantine` (`CoA-Terminate` or `CoA-Port-Bounce`) triggered by EDR/SIEM alerts against Purdue Level 0–2 OT ports! A false-positive SOC alert terminating a boiler safety PLC or robotic weld controller switchport creates severe physical safety and financial hazards. Quarantine triggers on OT ports MUST route through human-approved OT incident workflows or block strictly at the north-south IDMZ conduit.',
        'Deterministic Rollback: Because `authentication open` never blocks Layer-2 traffic by default, rolling back an errant OT `dACL` or `SGACL` requires only deleting the `ACS ACL` / switching the ISE OT Authorization Profile to `Permit_IP` (`Monitor Mode`) and sending a non-disruptive `CoA-Reauth` (or removing `service-policy` on the port during safe idle)—zero port bounce needed.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst IE3400 / C9300 OT Cell Safe Low-Impact NAC Template (Zero Bounce, Fail-Open)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst IE3400 / C9300 OT)',
          code: `! === 1. OT Low-Impact / Monitor Mode (NEVER 'access-session closed' on L1/L2) ===
policy-map type control subscriber PM_OT_SAFE_OPEN
 event session-started match-all
  10 class always do-until-failure
   10 authenticate using mab priority 10
 event authentication-failure match-first
  10 class AAA_DOWN do-until-failure
   10 activate service-template OT_FAIL_OPEN_TMPL
   20 authorize
!
service-template OT_FAIL_OPEN_TMPL
 vlan 250
!
! === 2. Passive Device-Sensor Only (Zero Active Probes to PLCs) ===
device-sensor accounting
device-sensor filter-spec lldp include list LLDP_PROF_TLVS
!
interface GigabitEthernet1/0/6
 description PURDUE-L1-CELL-PLC-04
 switchport access vlan 250
 switchport mode access
 access-session host-mode multi-auth
 access-session port-control auto
 ! CRITICAL: Keep port OPEN so PLC I/O cyclic traffic never blocks on boot/RMA
 authentication open
 mab
 device-tracking attach-policy DT_OT_PASSIVE_GLEAN
 service-policy type control subscriber PM_OT_SAFE_OPEN`
        },
        {
          title: 'OT Asset Visibility via Cyber Vision pxGrid & Safe Open-Mode Verification + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4 pxGrid (Simulated)',
          code: `show access-session interface GigabitEthernet1/0/6 details
show cts role-based sgt-map all
show device-tracking database interface GigabitEthernet1/0/6
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! IE3400-CELL4# show access-session interface GigabitEthernet1/0/6 details
! Interface:  GigabitEthernet1/0/6   MAC: 001d.9c44.2108   IPv4: 10.80.250.14
! Status: Authorized   Domain: DATA   Oper host mode: multi-auth
! Open Access: ENABLED (Monitor/Low-Impact Safe Mode)
! Method status list:  mab  Authc Success
!
! [ISE 3.4 Asset Visibility / Cyber Vision pxGrid 2.0 Enrichment]
! Endpoint 001d.9c44.2108 -> CyberVision Context:
!   Vendor: Rockwell Automation | Model: 1756-L83E ControlLogix | FW: 34.011
!   Protocol: EtherNet/IP CIP | Profiling Policy: OT-Rockwell-PLC (CF=95)
!   Assigned SGT: 35 (OT_PLC_CELL) | CoA Mode: NO_PORT_BOUNCE`
        }
      ],
      expected:
        'Simulated evidence: `show access-session` confirms `Open Access: ENABLED` (`mab Authc Success` without closed blocking), while ISE `pxGrid 2.0` enrichment from Cisco Cyber Vision identifies `Rockwell 1756-L83E ControlLogix` (`FW 34.011`, `EtherNet/IP CIP`) and assigns `SGT 35 (OT_PLC_CELL)` with `NO_PORT_BOUNCE`.',
      comparisonTable: {
        title: 'Corporate IT NAC vs OT Manufacturing ICS NAC Guardrails',
        headers: ['Control Dimension', 'Corporate IT Campus (`C9300`)', 'Manufacturing OT Cell (`IE3400`/`C9300`)'],
        rows: [
          ['IBNS 2.0 Port Mode', '`access-session closed` (Closed Mode)', '`authentication open` (Monitor / Low-Impact)'],
          ['Profiling Telemetry', 'Active DHCP + HTTP + SNMP + Radius', 'Passive `Device Sensor` + Cyber Vision `pxGrid 2.0`'],
          ['CoA Enforcement Action', '`CoA-Reauth` / `CoA-Port-Bounce` / `ANC`', 'Strict `No-Port-Bounce`; IDMZ Firewall containment'],
          ['WAN / ISE Outage Fallback', 'Critical Auth VLAN / Restricted ACL', 'Instant Fail-Open to Production OT VLAN (`0` drop)'],
          ['Hardware Spare Replacement', 'User logs in (`EAP-TLS` / `MAB` ticket)', 'Must NEVER block emergency 3 AM PLC spare swap']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'A maintenance technician swaps a failed Siemens/Rockwell PLC at 02:00 AM with a brand-new factory spare, and the assembly line refuses to communicate with the cell HMI',
          causes: [
            'The OT switchport was accidentally configured in `Closed Mode` (`no authentication open`) or strict `Port-Security` (`maximum 1`), blocking the replacement PLC\'s un-enrolled MAC address.'
          ],
          resolution: [
            'Transition all Level 1–2 PLC ports to `authentication open` (Low-Impact/Monitor Mode) with `Unknown_OT_Grace` / passive Cyber Vision visibility so legitimate hardware swaps resume production instantly while alerting OT SOC for verification.'
          ]
        },
        {
          symptom:
            'ISE Profiler shows dozens of plant controllers oscillating between `Unknown` and `Siemens-PLC` while a critical VFD logs watchdog resets',
          causes: [
            'ISE active `SNMP Query` or `NetBIOS/HTTP` profiling probes were left enabled on the global PSN Profiler and actively scanned sensitive OT controllers.'
          ],
          resolution: [
            'Disable active `SNMP`/`Nmap`/`NetBIOS` probing against OT subnets (`Administration > System > Settings > Profiling` or dedicated OT-only passive PSN profile), and ingest asset attributes solely via passive Cyber Vision `pxGrid 2.0` and switch `LLDP` Device Sensor.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why do Principal OT security architects enforce Monitor Mode or Low-Impact Mode indefinitely on Purdue Level 1–2 PLC switchports rather than migrating the entire plant to IBNS 2.0 Closed Mode?',
          a: 'Plant uptime and physical safety override pre-admission blocking on Level 1–2 control loops. `Closed Mode` delays boot frames during RADIUS timeouts and blocks emergency 3:00 AM spare PLC replacements whose MAC addresses aren\'t yet registered—causing multi-hour production halts. Permanent `authentication open` (Monitor/Low-Impact) preserves continuous physical safety while enabling Cyber Vision visibility, SGTs, and IDMZ conduit containment.',
          difficulty: 'Principal'
        },
        {
          q: 'How does integrating Cisco Cyber Vision with ISE over pxGrid 2.0 solve the visibility gap for industrial controllers without risking PLC crashes from active SNMP or Nmap scans?',
          a: 'Cyber Vision sensors sit passively on `IE3400` IOx or SPAN mirrors, decoding industrial frames (`PROFINET`, `CIP`, `Modbus`, `S7comm`) without transmitting a single probe packet toward PLCs. It publishes exact vendor, model, firmware, and serial attributes to ISE via `pxGrid 2.0`, achieving high-certainty profiling and SGT classification safely.',
          difficulty: 'Principal'
        },
        {
          q: 'How do PROFINET IRT / EtherNet/IP CIP Safety cyclic watchdog timers react during a 2-second NAC link bounce or late dACL CoA push on a live manufacturing line?',
          a: 'Deterministic industrial protocols operate on `1–32 ms` cyclic RPI/watchdog intervals (`3x` missed cycles = fault). A `2-second` `CoA-Port-Bounce` drops thousands of cyclic frames—immediately tripping safety interlocks, halting drives, and triggering hard machine E-stops requiring manual line re-homing.',
          difficulty: 'Senior'
        },
        {
          q: 'What contractual safety preconditions and sign-off artifacts must IT Network Security obtain from OT Controls Engineering before deploying even Monitor-Mode MAB on a plant switch?',
          a: 'IT must obtain: (1) a Controls-validated asset inventory & spare-replacement workflow, (2) written confirmation that active profiling (`SNMP`/`Nmap`) and `CoA-Port-Bounce` are disabled on OT NDGs, (3) verified Fail-Open Critical Auth tests, and (4) change-window approval tied strictly to a scheduled plant maintenance shutdown rather than live shift hours.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Rehearse Safe OT Low-Impact Port Template & Passive Asset Enrichment',
        objectives: [
          'Verify `authentication open` preserves uninterrupted L2/L3 connectivity during a simulated spare PLC MAC swap.',
          'Observe passive `Device Sensor` + `pxGrid` attributes assigning `SGT` without triggering `CoA-Port-Bounce`.'
        ],
        steps: [
          'Apply `PM_OT_SAFE_OPEN` (`authentication open` + `OT_FAIL_OPEN_TMPL`) on a lab `IE3400`/`C9300` port.',
          'Connect Test PLC-A, confirm `mab Authc Success` and `Open Access: ENABLED`, then swap to an unregistered Test PLC-B MAC and confirm instant connectivity without Closed-Mode block.',
          'Block all ISE PSNs and verify active PLC-A traffic experiences zero frame drops while `AAA_DOWN` places new connects straight onto VLAN 250.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Cisco pxGrid',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_pxgrid.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Asset Visibility',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_asset_visibility.html'
        },
        {
          label: 'Catalyst 9300 Security Configuration Guide — Configuring IEEE 802.1x Port-Based Authentication',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html'
        }
      ]
    },
    3
  );


  // ---------------------------------------------------------------------------
  // 13. ise-ot-non8021x-scada-plc-hardening
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    haOtMigrationSub,
    {
      id: 'ise-ot-non8021x-scada-plc-hardening',
      title: 'Hardening Non-802.1X OT Endpoints (SCADA, PLCs, HMIs, CNC): Static-IP Tracking, Anti-Spoofing MAB & Conduit Enforcement',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Secure headless SCADA/PLC/CNC endpoints incapable of 802.1X by combining `SISF` ARP/GARP static-IP tracking, `Endpoint Purge` exemptions, unused jack lockdown, `IPSG` + static `DAI` bindings, and TrustSec/NGFW conduit microsegmentation.',
      tags: [
        'ISE 3.4',
        'SCADA',
        'PLC Hardening',
        'MAB',
        'SISF',
        'IPSG',
        'DAI',
        'TrustSec SGACL'
      ],
      overview:
        'Over 85% of manufacturing OT assets—PLCs, CNC controllers, BMS gateways, robot arms, and legacy Windows Embedded HMIs—lack 802.1X supplicants and configure **static IPv4 addresses** with zero DHCP traffic. Because MAB alone validates only a cleartext MAC address printed right on the enclosure label, naive MAB leaves factory floors exposed to trivial MAC spoofing on spare wall jacks. Furthermore, static-IP PLCs emit no DHCP Option 55/60 packets—blinding default ISE DHCP profilers and risking accidental deletion by aggressive `Endpoint Purge` rules when seasonal equipment powers off for weeks. Hardening non-802.1X OT requires a multi-layered stack: passive `SISF` + Cyber Vision profiling, `Endpoint Purge` exceptions, physical port lockdowns, static `IPSG`/`DAI`, and narrow `dACL`/`SGT` conduit policies.',
      keyConcepts: [
        {
          term: 'Static-IP OT Profiling Without DHCP (`SISF` ARP/GARP + `LLDP` + `pxGrid`)',
          detail:
            'Because static-IP PLCs never transmit DHCP Discover/Request packets, ISE `DHCP` probes stay empty. Enabling Catalyst `device-tracking policy` (`security-level glean` + `tracking enable` ARP/GARP) teaches the switch the PLC\'s static IP and exports it inside RADIUS `Accounting-Interim` (`Framed-IP-Address`), while `LLDP` Device Sensor + Cyber Vision `pxGrid 2.0` deliver deterministic vendor/model identification.'
        },
        {
          term: 'ISE `Endpoint Purge` Exceptions for Seasonal & Standby Machinery',
          detail:
            'Default ISE Endpoint Purge jobs delete inactive MAB endpoints after 30 days (`Days Elapsed > 30`). If a backup packaging machine or seasonal CNC unit sits powered off for 45 days during plant retooling, purging its MAC from `OT_Verified_PLCs` causes an immediate failure on startup! Exempt static OT `Endpoint Identity Groups` (`OT_Verified_PLCs`, `OT_SCADA_HMIs`) from automated inactivity purges.'
        },
        {
          term: 'Anti-Spoofing Controls: Unused Port Shutdown & `Profile-Locked` Port Mapping',
          detail:
            'Because MAB authenticates any device cloning a valid MAC, physically shutdown every unused switchport (`shutdown` + `switchport access vlan 999` dead VLAN) across plant cabinets, lock cabinet doors, and pair ISE MAB policies with `Calling-Station-Id` + `NAS-IP-Address` + `NAS-Port-Id` (`Port-Locking` via Endpoint Custom Attributes or static switch bindings) so a PLC MAC plugged into a hallway jack fails immediately.'
        },
        {
          term: 'Static `IP Source Guard` (`IPSG`) & Static `DAI` (`arp access-list`) for Static PLCs',
          detail:
            'Where `DHCP Snooping` cannot build dynamic bindings for static-IP PLCs, configure explicit `ip source binding <MAC> vlan <VID> <IP> interface <IF>` (`ip verify source`) paired with an `arp access-list` (`ip arp inspection filter ... vlan ...`) or `SISF` static bindings—preventing an attacker on a hijacked jack from spoofing the SCADA Historian or Gateway IP.'
        },
        {
          term: 'Conduit Microsegmentation (`SGT` / `dACL` + Industrial NGFW)',
          detail:
            'Even if an attacker compromises a camera or HMI port, narrow `dACL` or TrustSec `SGACL` enforcement restricts `SGT_PLC` strictly to `SGT_HMI` (`TCP/44818 CIP`, `TCP/502 Modbus`, `TCP/102 S7`) and `SGT_ENG_JUMP`, blocking lateral `RDP`/`SMB`/`SSH` across cells and forcing cross-zone traffic through Purdue Level 3.5 IDMZ NGFW inspection.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Principal OT architects answer "MAB is weak because MACs are spoofable" with **layered compensating controls**. Instead of trusting MAB alone to grant broad subnet access, combine four independent gates: (1) **Physical & Port-Location Binding** (unused ports shut down; PLC MAC allowed ONLY on its assigned `Switch/Port` via custom ISE attribute or static binding), (2) **L2/L3 Spoof Defense** (`IPSG` + `DAI` static bindings), (3) **Behavioral Profiling** (Cyber Vision alerts immediately if a PLC MAC suddenly emits HTTP/SMB/SSH traffic!), and (4) **Least-Privilege Conduit Enforcement** (`dACL`/`SGACL` allowing only SCADA/Engineering ports).',
        'Preconditions: Document static IP/MAC/Switch-Port tables in NetBox or OT CMDB before creating `ip source binding` / `arp access-list` entries; verify `SISF device-tracking` is attached BEFORE activating IP-dependent `dACLs`; exclude all OT identity groups from default 30-day `Endpoint Purge` rules; and confirm `arp access-list` is NEVER applied with `static` flag on mixed DHCP+static VLANs without whitelisting DHCP leases!',
        'Platform Limits: Catalyst 9300 and `IE3400` support `ip source binding` (`IPSG`) and `arp access-list` (`DAI`), though maintaining thousands of manual per-port CLI bindings scales poorly without Ansible/NetBox automation; furthermore, `ip arp inspection filter <acl> vlan <X> static` skips DHCP Snooping lookup completely on VLAN `<X>`—always omit the `static` keyword on mixed VLANs so both static ACL entries AND DHCP snooping bindings validate cleanly.',
        'Operational Risk Warning: NEVER apply a restrictive `dACL` or `IPSG`/`DAI` static binding onto a live manufacturing PLC during active production—one typo in the PLC\'s `MAC`, `IP`, or `HMI server` destination IP immediately drops cyclic I/O frames and halts the factory! Stage in `Monitor/Log` mode first (`dACL` audit / Cyber Vision baseline) and enforce during scheduled plant downtime.',
        'Deterministic Rollback: Keep pre-change switch configs saved in `flash:pre-ot-sec.cfg`; to instantly revert a blocking static `IPSG`, `DAI`, or `dACL` on a stalled PLC port, run `no ip verify source`, remove `ip arp inspection filter`, or switch the ISE OT profile back to `Permit_IP` (`Monitor Mode`) and issue `CoA-Reauth` (never `Port-Bounce`).'
      ],
      cliConfigs: [
        {
          title: 'Catalyst IE3400 / C9300 Hardened Static-IP PLC Port (`SISF`, Static `IPSG`/`DAI` & Unused Port Lockdown)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst IE3400 / C9300)',
          code: `! === 1. Static DAI + IPSG Bindings for Static-IP PLC (10.80.250.14) ===
arp access-list ACL_OT_STATIC_ARP
 permit ip host 10.80.250.14 mac host 001d.9c44.2108
!
ip arp inspection vlan 250
! Omit 'static' keyword if VLAN 250 also contains DHCP HMIs!
ip arp inspection filter ACL_OT_STATIC_ARP vlan 250
!
ip source binding 001d.9c44.2108 vlan 250 10.80.250.14 interface GigabitEthernet1/0/6
!
! === 2. Hardened Static-IP PLC Access Port ===
interface GigabitEthernet1/0/6
 description PLC-LINE1-STATIC-CONDUIT
 switchport access vlan 250
 switchport mode access
 ip verify source
 access-session host-mode single-host
 mab
 device-tracking attach-policy DT_OT_PASSIVE_GLEAN
 service-policy type control subscriber PM_OT_MAB_CONDUIT
!
! === 3. Mandatory Unused Cabinet Port Lockdown ===
interface range GigabitEthernet1/0/15 - 24
 description UNUSED-OT-JACK-SHUTDOWN
 switchport access vlan 999
 switchport mode access
 shutdown`
        },
        {
          title: 'OT Static Binding, `SISF` Tracking & Conduit `dACL`/`SGT` Verification + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 (Simulated)',
          code: `show ip source binding
show ip arp inspection vlan 250
show device-tracking database interface GigabitEthernet1/0/6
show access-session interface GigabitEthernet1/0/6 details
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! IE3400-CELL1# show ip source binding
! MacAddress          IpAddress        Lease(sec)  Type           VLAN  Interface
! 001d.9c44.2108      10.80.250.14     infinite    static         250   GigabitEthernet1/0/6
!
! IE3400-CELL1# show access-session interface GigabitEthernet1/0/6 details
! Interface:  GigabitEthernet1/0/6   MAC: 001d.9c44.2108   IPv4: 10.80.250.14
! Status: Authorized   Oper host mode: single-host   Method: mab Authc Success
! Server Policies:
!   Security-Group-Tag: 35 (OT_PLC_CELL)
!   ACS ACL: xACSACLx-IP-DACL_PLC_CONDUIT-6712e901 (permit tcp host 10.80.250.14 10.80.240.0/24 eq 44818; deny ip any any)`
        }
      ],
      expected:
        'Simulated evidence: `show ip source binding` verifies an `infinite static` IPSG lock for `001d.9c44.2108 -> 10.80.250.14` on `Gi1/0/6`, while `show access-session` displays `single-host` MAB authorization binding `SGT 35 (OT_PLC_CELL)` and `DACL_PLC_CONDUIT` permitting solely `TCP/44818` to the cell SCADA/HMI range.',
      comparisonTable: {
        title: 'Layered Defense-in-Depth for Non-802.1X Static-IP OT Devices',
        headers: ['Threat Vector', 'Why Naive MAB Fails', 'Layered Hardening Control'],
        rows: [
          ['Attacker plugs rogue laptop into spare jack', 'Unused port may allow MAB/VLAN access', 'Unused ports `shutdown` + dead `VLAN 999` + lock cabinets'],
          ['MAC cloned from PLC onto rogue device', 'MAB only checks cleartext MAC address', 'ISE `NAS-IP`+`NAS-Port` location lock + Cyber Vision protocol alert'],
          ['IP spoofing of SCADA Historian / Gateway', 'MAB does not inspect L3/ARP packets', '`SISF` + static `IPSG` (`ip source binding`) + `DAI` (`arp access-list`)'],
          ['Lateral ransomware (`SMB`/`RDP`) inside cell', 'Flat VLAN permits all L2/L3 peers', 'Narrow `dACL` / TrustSec `SGACL` permitting only CIP/Modbus to HMI'],
          ['Static PLC missing from DHCP profiling', 'No DHCP Option 55/60 ever sent', '`SISF` ARP glean + `LLDP` + Cyber Vision `pxGrid` + Purge exempt']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After adding `ip arp inspection filter ACL_OT_STATIC_ARP vlan 250 static` for three static-IP PLCs, all DHCP-based operator HMIs on VLAN 250 lose ARP connectivity',
          causes: [
            'The `static` keyword instructs Dynamic ARP Inspection to drop every ARP packet on VLAN 250 that is not listed in `ACL_OT_STATIC_ARP`, bypassing the DHCP Snooping binding table completely!'
          ],
          resolution: [
            'Remove the `static` keyword (`ip arp inspection filter ACL_OT_STATIC_ARP vlan 250`) so Catalyst DAI checks `ACL_OT_STATIC_ARP` first and falls back cleanly to the DHCP Snooping database for DHCP HMIs.'
          ]
        },
        {
          symptom:
            'A backup packaging machine powered off for 6 weeks fails MAB `OT_Verified_PLCs` authorization when switched back on for a production run',
          causes: [
            'ISE\'s global `Endpoint Purge Policy` deleted the inactive MAC record after 30 days of zero RADIUS activity.'
          ],
          resolution: [
            'Restore the endpoint into `OT_Verified_PLCs`, modify ISE `Endpoint Purge` rules to exclude `OT_*` Identity Groups (using `Endpoint Identity Group NOT EQUALS OT_Verified_PLCs`), and document standby OT MACs in CMDB/NetBox.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does standard ISE DHCP-probe profiling leave static-IP PLCs and CNC machines stuck as Unknown endpoints, and which Catalyst and passive telemetry signals replace DHCP?',
          a: 'Static-IP controllers never transmit `DHCP Discover` or `Option 55/60` vendor tags. Replacing DHCP requires enabling Catalyst `SISF device-tracking` (`security-level glean`) so ARP/GARP reveals the PLC IP in RADIUS Accounting, `Device Sensor` for `LLDP` system descriptions, and passive industrial DPI (`Cisco Cyber Vision` over `pxGrid 2.0`) decoding `CIP`/`PROFINET`/`Modbus` signatures.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you design ISE Endpoint Purge Policies so rarely powered-on standby industrial controllers or seasonal test rigs are not deleted from MAB identity groups?',
          a: 'Never apply a blanket `ElapsedDays > 30 -> Purge` rule across all endpoints. Explicitly exclude static OT Identity Groups (`OT_Verified_PLCs`, `OT_SCADA_HMIs`, `OT_CNC`) from purge schedules—or restrict purging strictly to `GuestEndpoints`, `Profiled` volatile workstations, and randomized MACs.',
          difficulty: 'Senior'
        },
        {
          q: 'When a static-IP SCADA PLC authenticated via MAB is unplugged and replaced by a rogue engineering laptop spoofing its MAC, which Catalyst SISF, static DAI/IPSG, and SGT/NGFW conduit controls contain the blast radius?',
          a: 'First, `IPSG` (`ip source binding`) and `DAI` (`arp access-list`) block the laptop if it picks any IP other than the exact PLC IP; second, `DACL_PLC_CONDUIT` / `SGT 35` restricts traffic solely to the SCADA HMI on industrial ports (`TCP/44818`/`502`), blocking internet, SSH, SMB, and corporate IT; third, Cyber Vision detects anomalous OS/TLS/HTTP fingerprints from that MAC and alerts SOC immediately.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is enforcing dACL or TrustSec SGACL conduit rules (PLC <-> SCADA HMI only) more resilient against OT lateral ransomware than placing all plant assets in one flat VLAN?',
          a: 'In a flat VLAN, one infected Windows HMI or contractor laptop can scan and encrypt every neighboring PLC and engineering workstation directly at Layer 2 (`SMB`/`RDP`/`DCOM`). Enforcing `dACL` or `cts role-based enforcement vlan-list` SGACLs blocks unauthorized peer-to-peer protocols right at the switch ASIC—containing propagation inside the single compromised endpoint.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Enforce Static-IP `IPSG`/`DAI` & Conduit `dACL` Without Breaking Mixed DHCP HMIs',
        objectives: [
          'Verify `ip arp inspection filter` without `static` protects both static PLCs and DHCP HMIs.',
          'Observe `DACL_PLC_CONDUIT` dropping lateral SSH/SMB while permitting `TCP/44818` to HMI.'
        ],
        steps: [
          'Configure `ip source binding` and `ACL_OT_STATIC_ARP` for Test PLC `10.80.250.14` alongside a DHCP client on VLAN 250.',
          'Verify `ip arp inspection filter ACL_OT_STATIC_ARP vlan 250` (omitting `static`) allows both devices cleanly; test spoofing a different IP from the PLC port and confirm `IPSG` drops frames.',
          'Apply `DACL_PLC_CONDUIT` via ISE MAB and confirm `TCP/44818` to the test HMI passes while lateral `SMB` (`445`) / `SSH` (`22`) counters drop.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Asset Visibility',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_asset_visibility.html'
        },
        {
          label: 'Cisco TrustSec Configuration Guide — Security Group ACL',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/sec-crypto/cts/cisco-trustsec-configuration-guide/security-group-acls.html'
        },
        {
          label: 'Catalyst 9300 Security Configuration Guide — Configuring Authorization (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_authorization.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 14. ise-port-security-vs-8021x-mab
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    haOtMigrationSub,
    {
      id: 'ise-port-security-vs-8021x-mab',
      title: 'Switch Port-Security vs IBNS 2.0 802.1X/MAB: Coexistence Limits, Host-Mode Contention & Access-Port Selection Matrix',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Eliminate Catalyst 9300 port-lockout conflicts by understanding IOS-XE hardware/CLI restrictions between `switchport port-security` and dynamic `802.1X`/`MAB`, contrasting IBNS 2.0 host-modes (`single-host`, `multi-domain`, `multi-auth`, `multi-host`), and matching each port class cleanly.',
      tags: [
        'IOS-XE 17.15',
        'Port-Security',
        'IBNS 2.0',
        'Host-Mode',
        'multi-domain',
        'multi-auth',
        '802.1X',
        'MAB'
      ],
      overview:
        'Engineers transitioning campuses from legacy Layer-2 hardening to Cisco ISE frequently try to layer `switchport port-security` on top of IBNS 2.0 `802.1X`/`MAB` ports (`access-session`), triggering IOS-XE CLI rejections, erratic MAC table lockouts, or silent Voice VLAN breaks. On Catalyst 9000 IOS-XE, **IBNS 2.0 (`access-session host-mode`) already implements per-MAC admission, host-count ceilings, and security violations**—making redundant `port-security` conflicting whenever dynamic VLANs, `multi-auth`, or `authentication open` are active. Knowing when IBNS 2.0 host-modes replace `port-security`, how `multi-domain` protects Phone + PC desks against unmanaged mini-switches, and when standalone `port-security` (`violation restrict` + `aging`) still fits air-gapped closets prevents painful desk outages.',
      keyConcepts: [
        {
          term: 'IOS-XE Coexistence Contention (`port-security` vs Dynamic `802.1X`/`MAB`)',
          detail:
            'Catalyst 9000 IOS-XE restricts `switchport port-security` alongside IBNS 2.0 dynamic features: dynamic RADIUS VLAN assignment, `authentication open` (Monitor/Low-Impact), and `multi-auth` / `multi-domain` clash with `port-security` MAC accounting or are explicitly rejected by IOS-XE parser (`%Port-security cannot be configured with 802.1X/MAB dynamic mode`). Attempting both leads to stale sticky MACs surviving user unplugs or blocking legitimate IP phone + PC moves.'
        },
        {
          term: 'IBNS 2.0 Host-Modes (`single-host`, `multi-domain`, `multi-auth`, `multi-host`)',
          detail:
            '`single-host` permits strictly 1 MAC total (`printer`/`PLC`). `multi-domain` permits strictly 1 MAC in `VOICE` domain + 1 MAC in `DATA` domain (ideal for VoIP Phone + PC desks—blocks mini-switches!). `multi-auth` authenticates multiple individual MACs in `DATA` (`hypervisors`/`VMware`/`multi-MAC hubs`) plus 1 `VOICE` MAC. `multi-host` (ANTI-PATTERN!) authenticates the FIRST MAC and silently lets any subsequent rogue device piggyback unauthenticated!'
        },
        {
          term: 'Mini-Switch / Daisy-Chain Behavior Under `multi-domain` vs `multi-auth`',
          detail:
            'On a `multi-domain` port (`access-session host-mode multi-domain`), if an employee plugs a 5-port desktop mini-switch behind their IP phone and connects two laptops, the 1st laptop authenticates on `DATA` while the 2nd triggers a **security violation** (`restrict` / `replace` / `shutdown` via `access-session` violation action), keeping unauthorized devices off the port without needing `port-security`.'
        },
        {
          term: 'When Standalone `switchport port-security` Remains Superior',
          detail:
            'In air-gapped military/OT enclaves or micro-closets lacking ANY RADIUS/ISE connectivity (where `802.1X`/`MAB` cannot run), `switchport port-security` with `maximum 2` (1 Data + 1 Voice), `aging time 15 type inactivity`, `violation restrict` (never `protect`—no Syslog/SNMP traps—and rarely `shutdown` on VoIP desks), and `sticky` (only for static fixed machinery, NEVER hot-desks!) provides lightweight L2 MAC capping.'
        },
        {
          term: 'Docking-Station & Hot-Desk MAC Turnover (`violation replace` vs `restrict`)',
          detail:
            'Employees undocking laptop A and immediately docking laptop B via a different USB-C hub before CAM/session aging clears can trip a brief `single-host` violation. Using IBNS 2.0 `access-session` (`multi-domain` + `violation replace` or `restrict` with short link-down clear) avoids persistent `err-disabled` helpdesk tickets.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Principal engineers state a clean rule: **Use IBNS 2.0 `access-session` on all NAC-managed switches; reserve `switchport port-security` strictly for non-NAC / air-gapped ports.** Why? IBNS 2.0 natively handles MAC limits (`single-host`, `multi-domain`, `multi-auth`), domain separation (`DATA` vs `VOICE`), dynamic `dACL`/`SGT` assignment, and violation handling—while avoiding `port-security` sticky-CAM conflicts across Monitor Mode, dynamic VLANs, and Shift-Swap hot-desks.',
        'Preconditions: Before enabling `multi-domain` across corporate cubicles, confirm IP phones negotiate CDP/LLDP-MED `Voice VLAN` cleanly so the phone lands in `VOICE` domain rather than consuming the single `DATA` slot; verify VM/docking-station ports needing >1 DATA MAC use `multi-auth` with `max-hosts` cap (e.g., `4`); and audit existing configs to remove residual `switchport port-security` stanzas before pushing IBNS 2.0 templates.',
        'Platform Limits: Catalyst 9300/9200 supports up to 32+ authenticated sessions per port in `multi-auth` mode (subject to overall switch session/TCAM scale ~2K–32K depending on platform/license). Remember that `port-security aging type inactivity` requires unicast traffic cessation to age out, and `sticky` entries written via `write memory` permanently freeze a hot-desk port to yesterday\'s laptop!',
        'Operational Risk Warning: NEVER deploy `access-session host-mode multi-host` in production! In `multi-host` mode, once a single IP phone or printer passes MAB, ANY attacker unplugging or tapping behind that port bypasses `802.1X` and `MAB` entirely because the switch stops challenging additional MAC addresses on the interface.',
        'Deterministic Rollback: If a port throws `%PM-4-ERR_DISABLE: psecure-violation` or rejects IBNS 2.0 `authentication open` due to leftover `port-security`, clear `no switchport port-security` (and `no switchport port-security mac-address sticky ...`), run `shutdown`/`no shutdown` if `err-disabled`, and verify clean `show access-session interface <if> details` admission.'
      ],
      cliConfigs: [
        {
          title: 'Option A (IBNS 2.0 NAC Desk Port) vs Option B (Non-NAC Air-Gapped Port-Security)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300)',
          code: `! === OPTION A: NAC-Managed Office Desk (IP Phone + 1 PC, No Port-Security!) ===
interface GigabitEthernet1/0/10
 description CORP-DESK-VOIP-PLUS-PC
 switchport access vlan 110
 switchport voice vlan 210
 switchport mode access
 access-session host-mode multi-domain
 access-session port-control auto
 access-session closed
 dot1x pae authenticator
 mab
 spanning-tree portfast
 service-policy type control subscriber PM_CAMPUS_IBNS2
!
! === OPTION B: Isolated Non-NAC OT Closet (No ISE Reachability -> Port-Security) ===
interface GigabitEthernet1/0/22
 description AIRGAPPED-LAB-BENCH-NO-NAC
 switchport access vlan 310
 switchport mode access
 switchport port-security
 switchport port-security maximum 2
 switchport port-security aging time 15
 switchport port-security aging type inactivity
 switchport port-security violation restrict
 spanning-tree portfast`
        },
        {
          title: 'Host-Mode & Port-Security Coexistence Verification + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 (Simulated)',
          code: `show access-session interface GigabitEthernet1/0/10 details
show port-security interface GigabitEthernet1/0/22
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-FL3# show access-session interface GigabitEthernet1/0/10 details
! Interface:  GigabitEthernet1/0/10
! Status: Authorized   Domain: VOICE   Oper host mode: multi-domain
!   MAC: 001b.54aa.1001  Method: mab Authc Success  VLAN: 210
! Status: Authorized   Domain: DATA    Oper host mode: multi-domain
!   MAC: a4bb.6d22.9004  Method: dot1x Authc Success  VLAN: 110  SGT: 10
! [2nd PC behind unauthorized mini-switch -> Blocked by multi-domain DATA limit=1]
!
! C9300-LAB# show port-security interface GigabitEthernet1/0/22
! Port Security              : Enabled
! Port Status                : Secure-up
! Violation Mode             : Restrict
! Aging Time                 : 15 mins (Inactivity)
! Maximum MAC Addresses      : 2   Total MAC Addresses : 1
! Security Violation Count   : 3`
        }
      ],
      expected:
        'Simulated evidence: `show access-session` on `Gi1/0/10` confirms `multi-domain` independently admits `VOICE` (`001b.54aa.1001`, VLAN 210) and `DATA` (`a4bb.6d22.9004`, VLAN 110, SGT 10) while blocking extra mini-switch MACs without `port-security`; `Gi1/0/22` demonstrates standalone `Port-Security` (`Restrict`, `15m Inactivity`) for non-NAC closets.',
      comparisonTable: {
        title: 'Access-Port MAC Admission Selection Matrix (`Port-Security` vs IBNS 2.0)',
        headers: ['Port Profile / Use Case', 'Recommended Mode', 'Key Setting', 'Why Chosen'],
        rows: [
          ['Corporate Desk (Phone + 1 PC)', 'IBNS 2.0 `multi-domain`', '`1 VOICE + 1 DATA` (`closed`)', 'Isolates Phone/PC & blocks mini-switches'],
          ['Single Headless PLC / Printer (NAC)', 'IBNS 2.0 `single-host`', '`1 MAC` total (`MAB`)', 'Cleanest 1:1 port admission with ISE SGT/dACL'],
          ['Hypervisor / Multi-Device Hub (NAC)', 'IBNS 2.0 `multi-auth`', 'Multiple `DATA` MACs each authed', 'Every VM/endpoint gets distinct dACL/SGT'],
          ['Air-Gapped Closet (Zero ISE)', '`switchport port-security`', '`maximum 2`, `aging 15`, `restrict`', 'L2 protection without RADIUS infrastructure'],
          ['ANY Production Port (`multi-host`)', 'NEVER USE', 'Bypasses auth after 1st MAC', 'Severe unauthenticated piggyback vulnerability']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Configuring `dot1x` / `access-session` on a brownfield Catalyst 9300 port fails with `%Port-security is enabled on the interface` or leaves users locked out after docking swaps',
          causes: [
            'Legacy `switchport port-security` (and saved `sticky` MAC entries) was left configured on the port alongside the new IBNS 2.0 dynamic template.'
          ],
          resolution: [
            'Remove `switchport port-security` and any `switchport port-security mac-address sticky` lines from all NAC-managed interfaces before applying IBNS 2.0 `multi-domain` / `single-host` templates.'
          ]
        },
        {
          symptom:
            'On a `multi-domain` desk port, plugging in the Cisco IP Phone works, yet the docked corporate laptop behind the phone fails to receive access',
          causes: [
            'CDP/LLDP failed on the port (or `switchport voice vlan` was missing), causing the phone to land in the `DATA` domain instead of `VOICE`—consuming the single `DATA` slot!'
          ],
          resolution: [
            'Verify `lldp run` and `cdp enable` globally/on interface, verify `switchport voice vlan 210` is configured, and confirm `show access-session` lists the phone under `Domain: VOICE`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Cisco recommend using IBNS 2.0 host-modes (single-host, multi-domain, multi-auth) instead of combining switchport port-security with dynamic 802.1X/MAB VLAN assignment on Catalyst 9300 ports?',
          a: 'IOS-XE prohibits or conflicts when `port-security` is combined with dynamic RADIUS VLANs, `authentication open`, and `multi-domain`/`multi-auth` accounting. IBNS 2.0 host-modes already track per-MAC limits, enforce `DATA` vs `VOICE` separation, and handle violations inside one unified `access-session` state machine.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare multi-host, multi-domain, and multi-auth in IBNS 2.0—what security vulnerability opens immediately if an engineer picks multi-host for an office cubicle with a VoIP phone and PC?',
          a: '`multi-host` authenticates only the FIRST MAC on the port and allows unlimited unauthenticated MACs afterward—so once the IP phone boots via MAB, anyone can plug an unmanaged switch or rogue laptop behind the phone with zero 802.1X/MAB checks. `multi-domain` enforces 1 `VOICE` + 1 `DATA` MAC, while `multi-auth` forces every additional `DATA` MAC to authenticate individually.',
          difficulty: 'Senior'
        },
        {
          q: 'Under what specific enterprise or OT conditions should an architect deploy classic switchport port-security (violation restrict + inactivity aging) instead of ISE MAB?',
          a: 'Use `switchport port-security` on air-gapped industrial enclaves, remote guard shacks, or lab benches that have zero L3 connectivity to RADIUS/ISE (where `AAA` cannot execute), pairing `violation restrict` (syslog/SNMP alert without err-disabling existing traffic) and `inactivity` aging for clean shift turnover.',
          difficulty: 'Senior'
        },
        {
          q: 'What happens on an IBNS 2.0 multi-domain port when an employee plugs an unmanaged 5-port desktop mini-switch behind their desk IP phone?',
          a: 'The IP phone occupies the single `VOICE` domain slot and the first laptop occupies the single `DATA` domain slot. When a second laptop connects to the mini-switch, IOS-XE blocks its MAC as a `multi-domain` violation (`restrict`/`replace` depending on policy) while leaving the IP phone and first laptop running.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate `multi-domain` Voice+Data Isolation & Remove `port-security` Conflicts',
        objectives: [
          'Verify `multi-domain` admits one `VOICE` MAC + one `DATA` MAC and rejects a second `DATA` MAC.',
          'Observe IOS-XE behavior when legacy `port-security` conflicts with IBNS 2.0 dynamic modes.'
        ],
        steps: [
          'Apply `access-session host-mode multi-domain` with `switchport voice vlan 210` on `Gi1/0/10` and confirm Phone + PC both authorize cleanly in `show access-session details`.',
          'Simulate a 2nd `DATA` MAC behind the test port and verify IOS-XE blocks the extra MAC without err-disabling the VoIP phone.',
          'Test a standalone non-NAC `port-security` port (`violation restrict`, `aging 15 inactivity`) on `Gi1/0/22` and verify `Security Violation Count` increments on unauthorized MAC injection.'
        ]
      },
      references: [
        {
          label: 'Catalyst 9300 Security Configuration Guide — Configuring IEEE 802.1x Port-Based Authentication',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html'
        },
        {
          label: 'Catalyst 9300 Security Configuration Guide — Configuring Authentication (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_authentication.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 15. ise-nac-cutover-zero-surprise-playbook
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    haOtMigrationSub,
    {
      id: 'ise-nac-cutover-zero-surprise-playbook',
      title: 'Zero-Surprise 802.1X NAC Cutover Playbook: Monitor-to-Low-Impact-to-Closed Gates, Wave Sequencing & Instant Rollback',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Roll out 802.1X/MAB across 50 sites and 2,000 switches with zero unplanned outages by enforcing quantitative Monitor -> Low-Impact -> Closed exit gates, pre-staging EAP-TLS supplicants, and deploying modular IBNS 2.0 interface templates with 30-second rollback.',
      tags: [
        'ISE 3.4',
        'NAC Cutover',
        'Monitor Mode',
        'Low-Impact Mode',
        'Closed Mode',
        'Interface Template',
        'Change Governance',
        'Rollback'
      ],
      overview:
        'Most enterprise NAC projects stall or get rolled back forever because teams push `access-session closed` onto production closets before fixing supplicant certificates, PXE imaging subnets, and headless printer inventories. A Zero-Surprise Cutover Playbook sequences 50 sites across four deterministic gates: **Stage 0** (pre-deploy `EAP-TLS`/`TEAP` Intune/GPO profiles & register NADs), **Stage 1: Monitor Mode** (`authentication open` logging 100% visibility with zero drops), **Stage 2: Low-Impact Mode** (enforcing `ACL_PREAUTH_LOW_IMPACT` + dynamic `dACL`/`SGT` while retaining pre-auth DHCP/DNS/AD/PXE rescue), and **Stage 3: Closed Mode** (`access-session closed` strictly on qualified IT closets, keeping OT/Special ports in Low-Impact/Monitor). Building modular IOS-XE `source template` profiles lets operators revert a troubled floor in under 30 seconds.',
      keyConcepts: [
        {
          term: 'Stage 0: Supplicant & PKI Pre-Staging While Network Is Passive',
          detail:
            'Before flipping a single switchport to Closed Mode, distribute machine/user `EAP-TLS` or `TEAP` certificates via AD CS/Intune SCEP and enable the wired 802.1X service (`dot3svc`) via GPO/MDM while switches run Monitor Mode. Endpoints authenticate silently in the background, revealing broken certificates, missing Root CAs, or Credential Guard conflicts with zero user impact!'
        },
        {
          term: 'Stage 1 (`Monitor Mode`) Quantitative Exit Gate Criteria',
          detail:
            'Keep Monitor Mode active for `14–30` days per wave until ISE MnT reports confirm: (1) `> 99.5%` of active endpoints match a deterministic `EAP-TLS`/`TEAP` or known `MAB` profile, (2) `Unknown` / `Auth Failed` MACs are triaged down to `0` critical business assets, (3) `Critical Auth` (`AAA_DOWN`) is verified by dropping UDP/1812 on a pilot switch, and (4) `dot3svc` GPO rollout covers 100% of corporate laptops.'
        },
        {
          term: 'Stage 2 (`Low-Impact Mode`) Pre-Auth Rescue for PXE / WoL / GPO',
          detail:
            'Jumping straight from Monitor Mode (no ACL) to Closed Mode routinely breaks **PXE OS imaging** (NIC boots before Windows `dot3svc`), **Wake-on-LAN**, and **pre-logon GPO/AD updates**. Low-Impact Mode keeps `authentication open` paired with a strict `ACL_PREAUTH_LOW_IMPACT` (allowing DHCP, DNS, AD/PKI, and PXE/SCCM boot servers while blocking general corporate access until `802.1X`/`MAB` pushes the full post-auth `dACL`/`SGT`).'
        },
        {
          term: 'Stage 3 (`Closed Mode`) Selective Enforcement & Exception Port Classes',
          detail:
            'Transition qualified office closets to `access-session closed` (`no authentication open`) after a 7–14 day soak in Low-Impact Mode with zero unplanned helpdesk tickets. Keep conference-room AV, PXE staging benches, and manufacturing OT cabinets intentionally in Low-Impact or Monitor Mode—never force `Closed Mode` blindly onto incompatible hardware!'
        },
        {
          term: 'IOS-XE `source template` Architecture for 30-Second Rollback',
          detail:
            'Instead of editing 48 ports one-by-one during a cutover or rollback, bind every access port to `source template TMPL_NAC_PORT` (referencing `PM_MONITOR`, `PM_LOW_IMPACT`, or `PM_CLOSED`). Updating one template block (`authentication open` + `PM_MONITOR`) via Ansible/Catalyst Center reverts an entire building in < 30 seconds while preserving 802.1X logging!'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Principal architects separate **Deployment Progression** (`Monitor -> Low-Impact -> Closed`) from **Wave Blast Radius** (`Wave 0 IT Lab -> Wave 1 Pilot Office -> Wave 2 Regional Offices -> Wave 3 HQ/Executive -> Wave 4 OT Low-Impact`). Crucially, Monitor Mode is NOT "turning NAC off"—it runs the exact production `802.1X` + `MAB` + `RADIUS` + `dACL/SGT` evaluation pipeline and writes real Live Logs, giving teams forensic proof of exactly what would happen on Cutover Night BEFORE enforcement drops a single packet.',
        'Preconditions: Validate ISE `Authorization Policy` catch-all behavior (`in Monitor Mode, catch-all returns Permit_Access`; before Low-Impact/Closed, create explicit rules for every verified profile), test `Pre-Auth ACL` against PXE/SCCM/DHCP/DNS/CRL servers, verify `dot3svc` Windows Wired AutoConfig is set to Automatic via GPO, and capture `show access-session` baseline snapshots per closet before changing templates.',
        'Platform Limits: Catalyst 9300/9200 `source template` updates propagate immediately across bound interfaces, though switching from `authentication open` to `closed` on active ports may require `clear access-session` (or staggered reauth) if you want existing unauthenticated sessions immediately re-evaluated; watch TCAM limits if `ACL_PREAUTH_LOW_IMPACT` expands via large `object-groups` across 48 ports.',
        'Operational Risk Warning: NEVER run `Closed Mode` cutover simultaneously with an IOS-XE upgrade, VLAN renumbering, or switch hardware swap! Multi-variable cutovers obscure root causes (`is the laptop offline because of spanning-tree, DHCP snooping, expired SCEP cert, or IBNS 2.0?`) and double Mean-Time-to-Restore.',
        'Deterministic Rollback: If Wave-2 Closed-Mode cutover produces `> 1%` helpdesk call spike or locks out a critical department, immediately swap the site template back to `TMPL_MONITOR` (`authentication open` + `PM_MONITOR`) via Ansible/Catalyst Center (`< 30s`), verify active access restores cleanly, and inspect ISE MnT `Authentication Failed` logs offline without production pressure.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 Reusable Interface Templates (`Monitor` -> `Low-Impact` -> `Closed`)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300)',
          code: `! === 1. Pre-Auth Low-Impact ACL (Permits DHCP/DNS/AD/PXE Before Auth) ===
ip access-list extended ACL_PREAUTH_LOW_IMPACT
 permit udp any eq bootpc any eq bootps
 permit udp any any eq domain
 permit udp any eq tftp 10.200.10.0 0.0.0.255
 permit tcp any 10.200.10.0 0.0.0.255 eq 443
 deny ip any any
!
! === 2. Reusable Templates for 30-Second Cutover / Rollback ===
template TMPL_NAC_MONITOR
 switchport access vlan 110
 switchport voice vlan 210
 switchport mode access
 access-session host-mode multi-domain
 access-session port-control auto
 authentication open
 dot1x pae authenticator
 mab
 spanning-tree portfast
 service-policy type control subscriber PM_CAMPUS_IBNS2
!
template TMPL_NAC_LOW_IMPACT
 switchport access vlan 110
 switchport voice vlan 210
 switchport mode access
 access-session host-mode multi-domain
 access-session port-control auto
 authentication open
 ip access-group ACL_PREAUTH_LOW_IMPACT in
 dot1x pae authenticator
 mab
 service-policy type control subscriber PM_CAMPUS_IBNS2
!
template TMPL_NAC_CLOSED
 switchport access vlan 110
 switchport voice vlan 210
 switchport mode access
 access-session host-mode multi-domain
 access-session port-control auto
 access-session closed
 dot1x pae authenticator
 mab
 service-policy type control subscriber PM_CAMPUS_IBNS2
!
interface range GigabitEthernet1/0/1 - 48
 source template TMPL_NAC_MONITOR`
        },
        {
          title: 'Pre-Gate Audit Commands & Wave Rollback Verification + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 (Simulated)',
          code: `show access-session
show authentication sessions method dot1x
show dot1x all summary
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! [Stage 1 Monitor Mode Gate Report on Pilot Building C9300-BLDG1]
! Total Active Sessions : 412
!   802.1X EAP-TLS/TEAP : 341 (Authc Success, Authz Success -> SGT 10)
!   MAB Profiled (Known): 69  (Phones/Printers -> SGT 20/25)
!   Unclassified / Fail : 2   (Conference Room AV -> Added to MAB Exception)
! Gate Evaluation: 410/412 -> 99.51% PASS -> Approved for Stage 2 Low-Impact
!
! [Rollback Drill: Swap interface source template back to TMPL_NAC_MONITOR -> 18 seconds]`
        }
      ],
      expected:
        'Simulated evidence: Pre-gate `show access-session` audit confirms `341` `EAP-TLS/TEAP` + `69` profiled `MAB` sessions (`99.51%` classified) while exposing `2` unclassified conference AV units before moving to Low-Impact Mode; `source template` swap demonstrates deterministic `< 30s` rollback.',
      comparisonTable: {
        title: '4-Stage Zero-Surprise NAC Rollout Matrix',
        headers: ['Stage', 'Port Config Mode', 'Traffic Policy', 'Quantitative Exit Gate to Advance'],
        rows: [
          ['Stage 0: Pre-Stage', 'Standard Switchport (`no dot1x`)', 'Unfiltered', '`100%` PKI/GPO `dot3svc` pushed; NADs in ISE'],
          ['Stage 1: Monitor', '`authentication open`', 'Permits all; logs 802.1X/MAB', '`>= 99.5%` devices matched; `Critical Auth` tested'],
          ['Stage 2: Low-Impact', '`open` + `ACL_PREAUTH_LOW_IMPACT`', 'Pre-auth DNS/DHCP/AD/PXE; post-auth `dACL`', '`7–14d` soak with `0` business-blocking ACL drops'],
          ['Stage 3: Closed', '`access-session closed`', 'Only `EAPOL` until Auth succeeds', 'IT offices enforced; OT/PXE stay in Stage 1/2']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After promoting a floor from Monitor Mode to Closed Mode, IT helpdesk cannot PXE-boot new laptops for OS imaging',
          causes: [
            '`Closed Mode` (`access-session closed`) drops all non-EAPOL frames (`DHCP`/`TFTP`) at the NIC BIOS/UEFI stage before Windows boots `dot3svc`.'
          ],
          resolution: [
            'Keep dedicated IT build-bench ports in `TMPL_NAC_LOW_IMPACT` (allowing DHCP/TFTP/PXE inside `ACL_PREAUTH_LOW_IMPACT`) or run `MAB` + `PXE_Imaging` dACL on imaging ports.'
          ]
        },
        {
          symptom:
            'Monitor Mode logs show 40% of corporate Windows laptops hitting `MAB` instead of `802.1X` even though Intune/AD CS deployed valid machine certificates',
          causes: [
            'Windows `Wired AutoConfig (dot3svc)` service remained Stopped (`Manual` default on Windows!), so laptops never transmitted `EAPOL-Start`.'
          ],
          resolution: [
            'Push a GPO / Intune Endpoint Security profile setting `Wired AutoConfig (dot3svc)` startup type to `Automatic` plus wired 802.1X `EAP-TLS`/`TEAP` network settings across the fleet while still in Stage 1 Monitor Mode.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why is pre-deploying Intune/GPO EAP-TLS supplicant profiles and validating certificates while switches are still in Monitor Mode essential before ever switching a single port to Low-Impact or Closed Mode?',
          a: 'Monitor Mode lets every laptop attempt real `802.1X` (`EAP-TLS`/`TEAP`) against ISE without dropping traffic if something fails—immediately surfacing stopped `dot3svc` services, Credential Guard `PEAP` failures, expired certs, or OCSP timeouts in MnT Live Logs while users stay productive.',
          difficulty: 'Senior'
        },
        {
          q: 'How does structuring Catalyst 9300 configurations with reusable IBNS 2.0 source-templates (Monitor vs Low-Impact vs Closed) reduce cutover rollback time from 30 minutes to under 30 seconds?',
          a: 'Binding access interfaces via `source template TMPL_NAC_*` decouples per-port topology (`descriptions`, `shutdown`) from NAC posture. During an outage, swapping a single template block or changing `source template` on the interface range reverts all 48+ ports simultaneously in `< 30 seconds` without losing `802.1X` telemetry.',
          difficulty: 'Principal'
        },
        {
          q: 'What quantitative exit gates must pass in ISE MnT reports before a Wave-1 pilot building is authorized to transition from Monitor Mode to Low-Impact Mode?',
          a: 'Require: (1) `>= 99.5%` active endpoints successfully matching `802.1X` or verified `MAB` rules, (2) zero unclassified critical business servers/printers remaining, (3) `dot3svc` active on `100%` of managed Windows laptops, and (4) live lab/pilot verification of `AAA_DOWN` Critical Auth fallback.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does transitioning directly from Monitor Mode (no ACL) to Closed Mode routinely break PXE imaging, Wake-on-LAN, and pre-logon GPO updates unless Low-Impact or machine-auth rules are validated first?',
          a: '`Closed Mode` drops every non-EAPOL packet (`DHCP`, `TFTP`, `WoL`, `LDAP`) until an 802.1X supplicant authenticates. Pre-OS PXE firmware lacks an 802.1X supplicant, and user-only 802.1X misses pre-logon GPO/machine auth unless validated in `Low-Impact Mode` (`ACL_PREAUTH_LOW_IMPACT`) or `TEAP` machine+user chaining first.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Execute Monitor -> Low-Impact -> Closed Progression & 30s Template Rollback',
        objectives: [
          'Verify `Monitor` logs real `EAP-TLS` and `MAB` outcomes without dropping unconfigured devices.',
          'Validate `Low-Impact` pre-auth isolation and perform a `< 30s` rollback to `TMPL_NAC_MONITOR`.'
        ],
        steps: [
          'Bind `source template TMPL_NAC_MONITOR` to `Gi1/0/1-12` and verify an unregistered test host passes traffic while logging `MAB Failed` in ISE.',
          'Promote `Gi1/0/1-12` to `TMPL_NAC_LOW_IMPACT`, verify unregistered clients retain DHCP/DNS/AD reachability via `ACL_PREAUTH_LOW_IMPACT` while corporate apps block, then promote to `TMPL_NAC_CLOSED`.',
          'Simulate a helpdesk rollback by switching back to `TMPL_NAC_MONITOR` and verify full traffic restoration within seconds.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.3 Administrator Guide — Secure Wired Access Prescriptive Deployment',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html'
        },
        {
          label: 'Catalyst 9300 Security Configuration Guide — Configuring IEEE 802.1x Port-Based Authentication',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 16. ise-vs-clearpass-policy-architecture
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    haOtMigrationSub,
    {
      id: 'ise-vs-clearpass-policy-architecture',
      title: 'Deep Policy Engine Comparison: Cisco ISE 3.4 Policy Sets vs HPE Aruba ClearPass 6.12 Service Pipeline',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Contrast the internal policy evaluation pipelines of Cisco ISE 3.4 (`Policy Sets -> AuthC -> AuthZ -> dACL/SGT`) and HPE Aruba ClearPass 6.12 (`Services -> Role Mapping -> Evaluate-All Enforcement -> DUR`), alongside Endpoint DBs, HA node models, and RFP breaking points.',
      tags: [
        'ISE 3.4',
        'Aruba ClearPass',
        'Policy Sets',
        'Role Mapping',
        'Enforcement Policy',
        'DUR',
        'TrustSec SGT',
        'Architecture'
      ],
      overview:
        'Enterprise architects regularly evaluate or operate both **Cisco ISE 3.4** and **HPE Aruba ClearPass Policy Manager (CPPM 6.12)**. While superficially both speak standard `RADIUS` (`RFC 2865`, `RadSec` `RFC 6614`) and `TACACS+` (`RFC 8907`, whose MD5 XOR body obfuscation and 12-byte cleartext header require IPsec/trusted management paths or `RFC 9887` TLS 1.3), their internal policy evaluation pipelines differ fundamentally: Cisco ISE binds `Policy Sets` -> first-match `Authentication Policy` (`Identity Source Sequences`) -> `Authorization Policy` returning compound `Authorization Profiles` (`dACLs`, `TrustSec SGTs`), whereas ClearPass isolates **Authentication**, **Role Mapping** (`Tips:Role` multi-match tagging), and **Enforcement Policy** (`First Applicable` vs `Evaluate All` returning multiple stacked Enforcement Profiles, such as `VLAN + DUR + Context Action`). Understanding these architectural divergences prevents fragile RFP assumptions and botched policy translations.',
      keyConcepts: [
        {
          term: 'ISE `Policy Sets` (`AuthC` + `AuthZ`) vs ClearPass 4-Stage Service Pipeline',
          detail:
            'ISE matches one `Policy Set` (by `NDG`, `Protocol`, `SSID`), evaluates `Authentication Policy` (`Identity Source Sequence`: AD, Internal, Cert Auth Profile), and then evaluates `Authorization Policy` (`Local Exceptions` + `Global Exceptions` + `Standard Rules`) to select an `Authorization Profile`. ClearPass matches a `Service`, executes `Authentication` (Method + Source), runs **Role Mapping** (assigning arbitrary internal `[Tips:Role]` tags), and finally triggers **Enforcement Policy** returning one or multiple `Enforcement Profiles`.'
        },
        {
          term: 'ClearPass `Evaluate All` Multi-Profile Stacking vs ISE Single Authorization Profile',
          detail:
            'ClearPass Enforcement Policies can run `Evaluate All`, allowing a single login to trigger Rule 1 (`Assign VLAN 110`), Rule 2 (`Push Aruba DUR`), AND Rule 3 (`Trigger CrowdStrike/Webhook HTTP Action`) modularly! Standard ISE Authorization stops at the first matching rule (unless `Multiple Matched Rules` compound setting is carefully configured), requiring all attributes (`VLAN + dACL + SGT + Session-Timeout`) to be bundled inside a single `Authorization Profile`.'
        },
        {
          term: 'TrustSec `SGT` Matrix vs Aruba Downloadable User Roles (`DUR`) & `Filter-Id`',
          detail:
            'ISE enforces microsegmentation natively via 16-bit `SGTs` (`CMD` / `VXLAN-GPO` / `SXP`) and global `SGACL` matrices across Cisco Catalyst/SD-Access/FTD. ClearPass enforces multi-vendor roles via **Downloadable User Roles (`DUR`)** fetched over HTTPS by AOS-CX switches (`Role -> Class -> Policy`), `Aruba-User-Role` VSAs for AOS-10 gateways, or standard `Filter-Id` / `dACL` VSAs for Cisco/Juniper switches.'
        },
        {
          term: 'Endpoint Context Stores (`ISE Profiler + Identity Groups` vs `CPPM Endpoints DB + Insight`)',
          detail:
            'ISE tracks devices inside `Endpoint Identity Groups` enriched by PSN Profiler probes (`Certainty Factor`) and `pxGrid 2.0`. ClearPass maintains a unified SQL `Endpoints` table with custom JSON attributes (`Category`, `OS Family`, `Device Name`, `Conflict` flags) plus `ClearPass Insight` analytics and bi-directional REST `Extension Store` integrations (ServiceNow, CrowdStrike, Intune).'
        },
        {
          term: 'Cluster Topology & Licensing Breaking Points',
          detail:
            'ISE separates **PAN/MnT/PSN/pxGrid** roles (powerful at 500K+ scale, yet needs separate `Device Admin` license for TACACS+ and `Advantage`/`Premier` tiers for Profiling/SGT/Posture). ClearPass deploys homogeneous **Publisher + Subscriber** appliances (Publisher owns DB writes & policy UI; Subscribers run identical auth/guest/TACACS+ services with `Access` + `OnGuard`/`Onboard` licensing where TACACS+ is built into base Access tiers).'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Neither platform is universally "better"—they optimize for opposite operational topologies. Choose **Cisco ISE 3.4** when the enterprise standardizes on Cisco Catalyst 9000, Catalyst 9800, SD-Access (`LISP/VXLAN-GPO`), or Firepower/SGT microsegmentation—where native `TrustSec SGTs`, `IBNS 2.0 dACLs`, and `Cisco Cyber Vision pxGrid` deliver unmatched vertical integration. Choose **Aruba ClearPass 6.12** for **multi-vendor heterogeneous campuses** (Aruba AOS-CX + Cisco Catalyst + Juniper EX), or when an organization wants built-in TACACS+ without separate Device Admin add-ons, modular `Evaluate All` enforcement, and `DUR` role portability.',
        'Preconditions: Before scoring an RFP or designing a dual-platform environment, inventory every switch/AP vendor (`Cisco`, `Aruba`, `Juniper`, `Extreme`), list mandatory enforcement primitives (`SGT` vs `DUR` vs `VLAN`/`ACL`), verify whether `TACACS+` device admin licensing is required across PSNs, and audit existing SIEM/MDM/EDR ecosystem integrations (`pxGrid 2.0` vs `ClearPass Extensions`).',
        'Platform Limits: ClearPass clusters scale cleanly with homogeneous Subscribers up to ~20+ nodes (Publisher single write master, auto-failover standby Publisher requires careful DB quorum/fencing), whereas ISE clusters scale up to 50 PSNs (`500K–2M` endpoints) via strict persona separation. However, ISE requires `Advantage`/`Premier` term subscriptions for capabilities that ClearPass includes cleanly in perpetual/Access bundles, whereas ClearPass lacks native Cisco `CMD` inline `TrustSec` matrix governance.',
        'Operational Risk Warning: NEVER translate a modular ClearPass `Evaluate All` policy blindly into ISE without flattening overlapping combinations! In ClearPass, 4 independent Role Mapping + Enforcement rules combine dynamically (`Corp + Compliant + Contractor + BuildingA`); in ISE First-Match Authorization, placing a generic rule above a specific compound condition silently shadows the deeper attributes.',
        'Deterministic Rollback: During policy translations or dual-engine evaluations, keep switch `aaa group server radius` configured with deterministic failover profiles (`Monitor Mode` fallback on pilot closets) and export full XML/JSON policy backups from both ISE (`Backup`) and ClearPass (`Service Export XML`) before editing live rule order.'
      ],
      cliConfigs: [
        {
          title: 'RADIUS Enforcement Attribute Equivalence: ISE (`dACL`+`SGT`) vs ClearPass (`DUR`+`VSA`)',
          platform: 'Cisco IOS-XE 17.15 / Aruba AOS-CX (Model Comparison)',
          code: `! === 1. Cisco ISE 3.4 Access-Accept Payload to Catalyst 9300 ===
!   User-Name = "host/LT-441.corp.example"
!   Cisco-AVPair = "cts:security-group-tag=000a-00"      (SGT 10: CORP_USERS)
!   Cisco-AVPair = "ACS:CiscoSecure-Defined-ACL=#ACSACL#-IP-DACL_CORP-6712"
!   Tunnel-Type = VLAN (13), Tunnel-Medium-Type = IEEE-802 (6), Tunnel-Private-Group-ID = "110"
!
! === 2. Aruba ClearPass 6.12 Access-Accept Payload ===
!   [Target: Aruba AOS-CX Switch -> DUR Download via HTTPS]
!   HPE-CPPM-Role = "CPPM_CORP_USER_ROLE-3041-2"
!   HPE-CPPM-Secondary-Role = "CORP_BASE_DUR"
!
!   [Target: Cisco Catalyst 9300 Switch -> Standard Multi-Vendor Mode]
!   Tunnel-Private-Group-ID = "110"
!   Filter-Id = "ACL_CORP_LOCAL"   (or Cisco-AVPair = "ip:inacl#1=permit ip any any")`
        },
        {
          title: 'Cross-Platform Live Session Inspection Commands + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 & Aruba AOS-CX (Simulated)',
          code: `! === Cisco Catalyst 9300 Session Inspection ===
show access-session interface GigabitEthernet1/0/12 details
!
! === Aruba AOS-CX Switch Session Inspection ===
! show port-access clients interface 1/1/12 detail
! show port-access role clearpass
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! [Cisco ISE Access-Accept Applied on C9300]
! C9300-BLDG1# show access-session interface GigabitEthernet1/0/12 details
!   Method: dot1x (EAP-TLS) | Authc: Success | Authz: Success
!   ACS ACL: xACSACLx-IP-DACL_CORP-6712   Security-Group-Tag: 10 (CORP_USERS)
!
! [ClearPass Access-Accept Applied on AOS-CX via DUR]
! AOSCX-BLDG2# show port-access clients interface 1/1/12 detail
!   Authentication Method: dot1x (EAP-TLS) | Status: Authenticated
!   Role Applied: CPPM_CORP_USER_ROLE-3041-2 (Source: ClearPass DUR)`
        }
      ],
      expected:
        'Simulated evidence: Comparing live Catalyst 9300 (`Cisco-AVPair` `dACL` + `SGT 10`) against AOS-CX (`HPE-CPPM-Role` `DUR` downloaded via HTTPS) confirms identical user/device authorization parity expressed through each vendor\'s native ASIC enforcement primitive.',
      comparisonTable: {
        title: 'Cisco ISE 3.4 vs HPE Aruba ClearPass 6.12 Internal Architecture',
        headers: ['Architectural Axis', 'Cisco ISE 3.4', 'HPE Aruba ClearPass (CPPM 6.12)'],
        rows: [
          ['Policy Pipeline Structure', '`Policy Set` -> `AuthC` -> `AuthZ` (First-Match default)', '`Service` -> `Auth` -> `Role Mapping` -> `Enforcement` (`Evaluate All`)'],
          ['Switch Enforcement Primitive', 'Inline `dACL`, `TrustSec SGT`/`SGACL`, `VLAN`', '`DUR` (AOS-CX HTTPS pull), `Aruba-User-Role`, `Filter-Id`/`VLAN`'],
          ['Cluster Persona Model', 'Dedicated `PAN` (2), `MnT` (2), `PSN` (up to 50), `pxGrid`', 'Homogeneous `Publisher` + `Subscribers` + `Insight`'],
          ['TACACS+ Device Admin', 'Requires `Device Admin` add-on license', 'Built-in TACACS+ service in standard Access license'],
          ['Multi-Vendor Ecosystem Fit', 'Deepest inside Cisco Catalyst/SD-Access/FTD', 'Strongest vendor-neutral template/Extension ecosystem']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After converting a ClearPass `Evaluate All` policy into Cisco ISE Authorization rules, authenticated laptops receive VLAN 110 cleanly yet silently miss their restrictive `dACL` or `SGT`',
          causes: [
            'The engineer built two separate ISE Authorization rules (one assigning VLAN 110, a second lower rule assigning the `dACL`/`SGT`), and ISE\'s default First-Match evaluation stopped at Rule 1!'
          ],
          resolution: [
            'Combine VLAN, `dACL`, and `SGT` inside a single compound ISE `Authorization Profile` returned by the matched Authorization rule (or explicitly review rule specificity order top-down).'
          ]
        },
        {
          symptom:
            'ClearPass authenticates an AOS-CX switchport via `EAP-TLS` (`Access Tracker: Accept`), yet the switch drops traffic with `Role Download Failed`',
          causes: [
            'AOS-CX could not establish HTTPS (`TCP/443`) back to the ClearPass Publisher/Subscriber using its configured ClearPass credentials/trust cert to fetch the `Downloadable User Role` (`DUR`).'
          ],
          resolution: [
            'Verify `show port-access role clearpass` on AOS-CX, confirm ClearPass HTTPS certificate trust (`crypto pki` / `EST`) and `DUR` download credentials on the switch, and verify TCP/443 is permitted from switch management IP to ClearPass.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does ClearPass\'s multi-profile Enforcement Policy (Evaluate All) differ architecturally from Cisco ISE\'s Policy Set Authorization evaluation model?',
          a: 'ClearPass `Evaluate All` lets multiple independent Enforcement rules fire on one session simultaneously—combining a VLAN profile, a Downloadable User Role (`DUR`), and an external REST/SIEM context update cleanly. ISE `Authorization Policy` defaults to First-Match, requiring architects to either bundle all attributes (`VLAN + dACL + SGT`) into one `Authorization Profile` or order compound rules carefully from most-specific to generic.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare how Cisco ISE\'s Endpoint Identity Groups + Profiler Attributes track device posture and ownership compared to ClearPass\'s Endpoints Repository + Role Mapping tags.',
          a: 'ISE categorizes endpoints into hierarchical `Endpoint Identity Groups` (`Profiled`, `RegisteredDevices`, `OT_PLCs`) using Profiler `Certainty Factor` rules and evaluates them directly in `AuthZ`. ClearPass stores arbitrary key/value attributes in one SQL `Endpoints` repository and translates them dynamically at runtime into internal `[Tips:Role]` tags via `Role Mapping` before reaching Enforcement.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can ClearPass scale TACACS+ and RADIUS across multi-vendor environments with fewer licensing add-ons, whereas Cisco ISE excels inside homogeneous TrustSec / SD-Access fabrics?',
          a: 'ClearPass bundles `TACACS+` Device Admin and vendor-neutral `DUR`/RADIUS dictionaries directly inside its core Access architecture, lowering friction in mixed Aruba/Cisco/Juniper estates. Cisco ISE charges separate `Device Admin` and `Advantage`/`Premier` tiers, but unlocks native `TrustSec SGT` (`CMD`/`VXLAN-GPO`/`SXP`), `SD-Access`, and `Cyber Vision pxGrid` across Cisco ASICs.',
          difficulty: 'Senior'
        },
        {
          q: 'In an architectural RFP evaluation between Cisco ISE 3.4 and Aruba ClearPass 6.12, which specific workload requirements (SGT/SD-Access vs multi-vendor DUR/TACACS+ licensing) break functional parity?',
          a: 'Parity breaks in favor of **Cisco ISE** if the customer requires native inline `TrustSec SGT` propagation (`0x8909` CMD / `SD-Access`), `Cisco Cyber Vision pxGrid` OT asset sync, or native `FTD` SGT enforcement. Parity breaks in favor of **Aruba ClearPass** if the campus mixes `AOS-CX` (`DUR`) + `AOS-10` + `Cisco`/`Juniper` switches with extensive `TACACS+` and multi-vendor SIEM/ServiceNow extensions under tight CAPEX/OPEX.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Map a Dual-Attribute ClearPass Policy to an Equivalent ISE Policy Set',
        objectives: [
          'Convert a modular ClearPass `Role Mapping + Evaluate All` policy into a deterministic First-Match ISE `Policy Set`.',
          'Contrast RADIUS `Access-Accept` VSAs emitted for Catalyst vs AOS-CX.'
        ],
        steps: [
          'Take a sample ClearPass policy returning `VLAN 110` + `DUR` + `Reauth 28800` across two rules and trace what happens if copied naively as two separate ISE rules.',
          'Build a consolidated ISE `Authorization Profile` combining `VLAN 110`, `DACL_CORP`, `SGT 10`, and `Session-Timeout 28800`.',
          'Verify simulated RADIUS Access-Accept payloads against both Catalyst `show access-session` and ClearPass Access Tracker expectations.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Basic Setup',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_basic_setup.html'
        },
        {
          label: 'Cisco ISE Licensing Guide',
          url: 'https://www.cisco.com/c/en/us/products/collateral/security/identity-services-engine/ise-licensing-guide-og.html'
        },
        {
          label: 'HPE Aruba ClearPass 6.11 Policy Manager — Viewing Access Tracker Session Details',
          url: 'https://arubanetworking.hpe.com/techdocs/ClearPass/6.11/PolicyManager/Content/CPPM_UserGuide/Monitoring/session_details.htm'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 17. ise-clearpass-migration-multivendor-lan
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    haOtMigrationSub,
    {
      id: 'ise-clearpass-migration-multivendor-lan',
      title: 'Bidirectional NAC Migration & Coexistence: Cisco ISE <-> Aruba ClearPass Across Multi-Vendor LANs',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Execute zero-outage migrations between Cisco ISE and Aruba ClearPass across multi-vendor LANs by decoupling NAC cutover from switch swaps, preserving EAP-TLS certificates via matching PKI/SAN extraction, maintaining dual-NAC `dynamic-author` coexistence, and translating `dACLs`/`SGTs` <-> `DURs`/`Filter-Id`.',
      tags: [
        'ISE 3.4',
        'ClearPass Migration',
        'Multi-Vendor NAC',
        'EAP-TLS',
        'RADIUS Coexistence',
        'DUR',
        'dACL',
        'CoA'
      ],
      overview:
        'M&A integrations and hardware refreshes frequently mandate migrating thousands of endpoints between **Cisco ISE** and **HPE Aruba ClearPass** across mixed Cisco Catalyst, Aruba AOS-CX, and Juniper EX LANs. Attempting a "Big Bang" weekend swap—ripping out switches AND migrating the NAC platform simultaneously—compounds failure planes until triage becomes impossible. Zero-outage migrations decouple **NAC Policy Cutover** from **Switch Hardware Refresh**, preserve every endpoint\'s existing `EAP-TLS` certificate by importing the identical Enterprise Root/Sub-CA trust chain and matching `SAN`/`UPN` extraction rules on the target NAC, translate Cisco `dACLs`/`SGTs` into ClearPass `DURs` or vendor-neutral `Filter-Id` ACLs, and run dual-NAC coexistence site-by-site.',
      keyConcepts: [
        {
          term: 'Decoupling NAC Platform Migration from Switch Hardware Refresh',
          detail:
            'Migrate switch-by-switch or building-by-building in two isolated maintenance phases: First migrate the existing Catalyst switches\' `aaa group server radius` from ISE -> ClearPass (or vice versa) while physical cabling/VLANs stay frozen; weeks later refresh edge hardware cleanly against an already-proven target NAC! If anything fails on Cutover Night, reverting one `aaa group` line restores the old NAC in 30 seconds.'
        },
        {
          term: 'Zero-Reenrollment `EAP-TLS` Certificate Preservation (`CA Chain` + `SAN`/`UPN`)',
          detail:
            'Endpoints will NEVER need new client certificates if three PKI rules hold on Cutover Night: (1) Both ISE (`Trusted Certificates`) and ClearPass (`Certificate Trust List`) trust the exact same Enterprise Root + Issuing Sub-CA + `CRL`/`OCSP` paths; (2) Both NAC `RADIUS` Server Certificates are trusted by endpoints (issued by the same Enterprise CA, OR covered in the GPO/Intune Trusted RADIUS Server Name list!); and (3) Both platforms extract the identical `SAN` (`UPN` / `DNS` / `GUID`) field to query AD/Entra.'
        },
        {
          term: 'Translating ISE `dACLs` & `SGTs` <-> ClearPass `DURs` & `Filter-Id`',
          detail:
            'ClearPass cannot push proprietary Cisco `TrustSec SGTs` natively (`without manual AVPair workarounds`), and ISE cannot generate AOS-CX `DUR` HTTPS payloads natively. During multi-vendor migrations, standardize enforcement on **Dynamic VLANs + Locally Staged `Filter-Id` ACLs** (or translate ISE `dACLs` -> ClearPass `Cisco-AVPair = ip:inacl#...` for Catalyst switches and `DUR` for AOS-CX switches) before cutting over `RADIUS` server-groups.'
        },
        {
          term: 'Dual-NAC Site-by-Site Coexistence (`dynamic-author` & Shared `Endpoints` Sync)',
          detail:
            'During a 6-month multi-site transition, both ISE and ClearPass operate in parallel: keep BOTH platform IP lists inside `aaa server radius dynamic-author` during cutover windows so CoA never drops mid-transition, synchronize `MAB` known-device lists via nightly Python/REST API sync (`ISE ERS` <-> `ClearPass REST API`), and monitor dual dashboards so helpdesk knows which site owns each building.'
        },
        {
          term: 'Profiling & CoA Dictionary Alignment (`Device Sensor` vs `IP Helper`)',
          detail:
            'Cisco switches feed ISE profiling via `device-sensor` RADIUS accounting TLVs, whereas ClearPass often relies on `ip helper-address` DHCP forwarding (`UDP/67`) + SNMP + `Cisco-AVPair` RADIUS attributes. Enable `ip helper-address <ClearPass-IP>` on SVIs (or verify ClearPass parses `device-sensor` RADIUS accounting attributes) BEFORE flipping buildings so headless printers/cameras do not drop to `Unknown`.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: The #1 hidden outage during ISE <-> ClearPass cutover is **Client Supplicant RADIUS Server Certificate Pinning**! Windows GPO (`Validate server certificate` -> `Connect to these servers: ise-psn*.corp.example`) or Intune Wi-Fi profiles frequently pin the exact FQDN of the old ISE PSN certificates! Before cutting over a single switch to ClearPass (or ISE), ensure the new NAC\'s RADIUS `EAP` certificate carries an `SAN` matching the pinned domain pattern (or update GPO/Intune `Trusted Server Names` 30 days ahead so laptops trust both `*.ise.corp.example` and `*.cppm.corp.example`).',
        'Preconditions: Export and synchronize `MAB` endpoint identity groups (`printers`, `cameras`, `OT`) via REST API between source and target NAC; import the complete Enterprise Root + Sub-CA chain plus identical `OCSP`/`CRL` settings onto the target NAC; add target NAC server IPs to `aaa server radius dynamic-author` and firewalls (`UDP 1812/1813/1700`, `TCP 443` for DUR); and run a 2-week Pilot Building soak in Monitor Mode on the new NAC.',
        'Platform Limits: When ClearPass authenticates a Cisco Catalyst 9300 switch using `Cisco-AVPair` downloadable ACLs (`ip:inacl#1=...`), remember that ClearPass pushes line-by-line ACEs inside RADIUS `Access-Accept` (unlike ISE\'s `ACS:CiscoSecure-Defined-ACL` pre-downloaded `dACL` template)—very large `inacl` lists risk hitting RADIUS 4096-byte packet limits unless `Filter-Id` locally pre-staged ACLs on the Catalyst switch are used instead!',
        'Operational Risk Warning: NEVER cut over `Guest CWA` portals or `RADIUS` VIP DNS names (`guest.corp.example`) on the same night as corporate `802.1X` wired switches without draining existing `GuestEndpoints` sessions—an old switch pointing to ISE cannot process a `CoA` originated by ClearPass (and vice versa), stranding active visitors until their session expires.',
        'Deterministic Rollback: Keep the legacy NAC (`ISE` or `ClearPass`) fully operational and licensed throughout every migration wave; on Catalyst switches, retain both `ISE_PROD_GRP` and `CPPM_PROD_GRP` pre-defined in IOS-XE config so reverting a troubled building requires ONLY flipping the `aaa authentication/authorization` group reference back (`< 30 seconds`) and clearing stranded sessions.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 Dual-NAC Coexistence & 1-Line Cutover/Rollback Template',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300)',
          code: `! === 1. Pre-Stage BOTH ISE & ClearPass Server-Groups During Migration ===
radius server ISE-PSN-01
 address ipv4 10.200.50.21 auth-port 1812 acct-port 1813
 automate-tester username nac-probe probe-on
 key 7 <REDACTED>
!
radius server CPPM-SUB-01
 address ipv4 10.200.60.21 auth-port 1812 acct-port 1813
 automate-tester username nac-probe probe-on
 key 7 <REDACTED>
!
aaa group server radius ISE_PROD_GRP
 server name ISE-PSN-01
 deadtime 5
!
aaa group server radius CPPM_PROD_GRP
 server name CPPM-SUB-01
 deadtime 5
!
! === 2. Trust BOTH Platforms for CoA During Cutover Window ===
aaa server radius dynamic-author
 client 10.200.50.21 server-key 7 <REDACTED>
 client 10.200.60.21 server-key 7 <REDACTED>
!
! === 3. Atomic Site Switchover (Swap Group Reference -> 30s Rollback!) ===
aaa authentication dot1x default group CPPM_PROD_GRP
aaa authorization network default group CPPM_PROD_GRP
aaa accounting dot1x default start-stop group CPPM_PROD_GRP`
        },
        {
          title: 'Post-Cutover Multi-Vendor Access Verification + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 + ClearPass / ISE (Simulated)',
          code: `show aaa servers
show access-session interface GigabitEthernet1/0/14 details
show aaa dynamic-author statistics
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! [Wave 3 Switch Cutover: C9300-BLDG8 flipped from ISE_PROD_GRP -> CPPM_PROD_GRP]
! C9300-BLDG8# show aaa servers
! RADIUS: CPPM-SUB-01 (10.200.60.21) -> State: current UP
!   Authen: request 1284, timeouts 0, fail 3, success 1281 (99.7% pass!)
!
! C9300-BLDG8# show access-session interface GigabitEthernet1/0/14 details
!   MAC: d461.9d11.3302 | Method: dot1x (EAP-TLS) | Status: Authorized
!   Identity: host/LT-FIN-88.corp.example (Existing ADCS Cert Preserved!)
!   Server Policies: Filter-Id = ACL_CORP_DATA | VLAN = 110`
        }
      ],
      expected:
        'Simulated evidence: Pre-staging both `ISE_PROD_GRP` and `CPPM_PROD_GRP` with shared `dynamic-author` entries allows `C9300-BLDG8` to flip to `CPPM-SUB-01` (`10.200.60.21`) cleanly—authenticating existing `EAP-TLS` laptops (`99.7%` pass) using preserved AD CS certificates and enforcing `Filter-Id = ACL_CORP_DATA`.',
      comparisonTable: {
        title: 'ISE <-> ClearPass Policy & Attribute Translation Guide',
        headers: ['Source Primitive (ISE)', 'Target Equivalent (ClearPass)', 'Migration Caveat'],
        rows: [
          ['`dACL` (`CiscoSecure-Defined-ACL`)', '`Filter-Id` (local ACL) or `ip:inacl#` VSA', '`ip:inacl#` hits RADIUS 4KB cap if huge; `Filter-Id` scales cleanly'],
          ['`TrustSec SGT` (`cts:security-group-tag`)', 'AOS-CX `DUR` (`HPE-CPPM-Role`) or VLAN+ACL', 'No native `CMD 0x8909` SGT matrix in ClearPass; redesign as VLAN/VRF/DUR'],
          ['`Certificate Auth Profile` (`SAN` UPN)', '`EAP-TLS` Auth Method + `Certificate` Trust', 'Verify identical `SAN`/`CN` field + `OCSP`/`CRL` strictness'],
          ['`Device Sensor` (`RADIUS Acct` TLVs)', '`ip helper-address` DHCP + SNMP + RADIUS', 'Add `ip helper-address <CPPM>` on SVIs before profiling cutover']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Immediately after cutting over Building 5 switches from ISE to ClearPass, 100% of corporate Windows laptops fail `EAP-TLS` with `"RADIUS Server Certificate Not Trusted"` even though the new ClearPass cert is signed by the same Enterprise CA',
          causes: [
            'Windows Wired/Wireless 802.1X GPO specified explicit `Connect to these servers` (`ise-psn01.corp.example;ise-psn02.corp.example`), rejecting ClearPass\'s new `cppm01.corp.example` SAN hostname.'
          ],
          resolution: [
            'Update the GPO/Intune `Trusted Server Names` list (`*.corp.example` or add `cppm*.corp.example` alongside `ise-psn*.corp.example`) BEFORE cutting over switches, or issue a migration SAN matching the approved wildcard/FQDN.'
          ]
        },
        {
          symptom:
            'IP cameras and badge controllers authenticate via MAB cleanly on ClearPass after cutover, yet fall into `Default_Quarantine` instead of `Camera_VLAN`',
          causes: [
            'Switch SVIs lacked `ip helper-address` forwarding DHCP Option 55/60 to ClearPass, OR MAB Endpoint attributes exported from ISE lacked matching `Endpoint Category` tags inside ClearPass.'
          ],
          resolution: [
            'Synchronize verified MAB MACs + device roles via API into ClearPass `Endpoints` repository ahead of cutover and configure `ip helper-address <CPPM_VIP>` on access SVIs.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How do you structure site-by-site RADIUS server-group cutover waves and shared PKI trust chains when decoupling an ISE <-> ClearPass NAC migration from underlying switch hardware refreshes?',
          a: 'Migrate NAC policy first while switch hardware/VLANs stay frozen: pre-stage both `ISE_PROD_GRP` and `CPPM_PROD_GRP` on the existing switches, list both platforms in `dynamic-author`, align PKI Trust Lists so endpoints accept either server cert, and switch buildings one-by-one by changing just the `aaa group` binding—preserving a 30-second single-line rollback before any future switch swap.',
          difficulty: 'Principal'
        },
        {
          q: 'Which X.509 certificate extraction fields (SAN UPN vs CN, EKU, and CRL/OCSP responder policies) must match identically between ISE Certificate Authentication Profiles and ClearPass Auth Methods to avoid mass 802.1X drops on cutover night?',
          a: 'Verify four exact parities: (1) complete Root + Issuing Sub-CA installed in both trust stores, (2) identical subject extraction (`SAN:PrincipalName` / `SAN:DNS` vs `CN`) matching how AD/Entra looks up machine/user accounts, (3) identical `EKU` handling (`Client Authentication`), and (4) matching `OCSP`/`CRL` soft-fail vs strictness policies plus GPO `Trusted RADIUS Server Name` alignment.',
          difficulty: 'Principal'
        },
        {
          q: 'When migrating a Catalyst 9300 campus from Cisco ISE to Aruba ClearPass, why do TrustSec SGTs and Cisco dACLs require explicit translation before switching RADIUS targets?',
          a: 'ClearPass does not natively manage Cisco TrustSec `SGACL` matrices or ISE\'s proprietary `ACS:CiscoSecure-Defined-ACL` `dACL` download protocol. Before cutover, replace `SGTs` and `dACLs` with standard `Filter-Id` ACLs pre-staged on Catalyst switches, dynamic VLANs, or concise `ip:inacl#` VSAs (and later `DUR` when migrating switches to AOS-CX).',
          difficulty: 'Senior'
        },
        {
          q: 'During a 6-month site-by-site coexistence window with half of buildings on ISE and half on ClearPass, how do you prevent CoA failures and split endpoint profiling data?',
          a: 'Keep all active ISE PSN and ClearPass Subscriber IPs trusted simultaneously under `aaa server radius dynamic-author` on migrating switches, add `ip helper-address` copies toward ClearPass alongside ISE `Device Sensor`, and schedule automated nightly REST API synchronization keeping `MAB` endpoint identity databases consistent across both platforms.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Execute Zero-Reenrollment Dual-NAC Switch Cutover & 30s Rollback',
        objectives: [
          'Verify `EAP-TLS` endpoints authenticate cleanly across both `ISE_PROD_GRP` and `CPPM_PROD_GRP` using one shared Enterprise CA.',
          'Practice atomic 1-line `aaa` server-group cutover and emergency rollback.'
        ],
        steps: [
          'Pre-stage `ISE_PROD_GRP` and `CPPM_PROD_GRP` plus both `dynamic-author` entries on a lab Catalyst 9300; verify GPO/test supplicant trusts both RADIUS server names.',
          'Authenticate a test laptop via `EAP-TLS` on ISE, then flip `aaa authentication/authorization/accounting` to `CPPM_PROD_GRP` and run `clear access-session`.',
          'Confirm seamless re-authentication (`Filter-Id` applied) without touching the laptop certificate, then execute a 30-second rollback back to `ISE_PROD_GRP`.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Deployment of Cisco ISE',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html'
        },
        {
          label: 'Catalyst 9300 Security Configuration Guide — Configuring RADIUS (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_radius.html'
        },
        {
          label: 'HPE Aruba ClearPass 6.11 Policy Manager — Viewing Access Tracker Session Details',
          url: 'https://arubanetworking.hpe.com/techdocs/ClearPass/6.11/PolicyManager/Content/CPPM_UserGuide/Monitoring/session_details.htm'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 18. ise-nac-post-cutover-slo-operations
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    iseCat,
    haOtMigrationSub,
    {
      id: 'ise-nac-post-cutover-slo-operations',
      title: 'Post-Cutover NAC Operations & SLO Governance: Auth Latency SLIs, Dead-PSN Burn Rates, Certificate Expiry & Runbooks',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Operate a 50-site / 2,000-switch Cisco ISE 3.4 estate with SRE discipline by defining auth-latency SLIs, certificate-expiry early warning (`< 45 days`), nightly drift audits for emergency `open` bypasses, Error-Budget rollout freeze gates, and deterministic L1–L3 triage runbooks.',
      tags: [
        'ISE 3.4',
        'SRE SLO',
        'Auth Latency',
        'Drift Audit',
        'Cert Expiry',
        'Error Budget',
        'Runbooks',
        'Operations'
      ],
      overview:
        'Finishing Wave-50 `Closed Mode` deployment is Day 1 of long-term NAC operations—not the finish line. Without explicit Service Level Objectives (SLOs) and automated drift checks, enterprise ISE deployments silently rot over 6–12 months: helpdesk tickets leave dozens of switchports permanently stuck in `authentication open` bypass, unnoticed `EAP` or `Portal` certificates quietly approach expiry, AD clock skew breaks machine auth, and MnT `/opt` partitions creep toward 90%. Governing the 2,000-switch NAC platform through measurable **SLIs** (`p95 EAP-TLS completion latency`, `Non-Rogue Auth Failure Rate`, `Dead-PSN Minutes`), **Error-Budget Change Gates**, and **automated nightly compliance drift audits** keeps NAC rock-solid year after year.',
      keyConcepts: [
        {
          term: 'Meaningful NAC SLIs (`p95 Auth Latency`, `Non-Rogue Auth Fail %`, `Dead-PSN Ratio`)',
          detail:
            'Monitoring only "UDP/1812 port open" misses brownouts where AD latency or OCSP stalls stretch `EAP-TLS` logins to `4.5 seconds`—tripping supplicant timeouts! Track three gold-standard SLIs via ISE MnT/SIEM + switch telemetry: (1) `p95 EAP-TLS Auth Latency < 400 ms`, (2) `MAB Latency < 150 ms`, and (3) `Known-Endpoint Auth Failure Rate < 0.5%` (filtering out unregistered rogue MACs so external noise never masks real AD/PKI failures).'
        },
        {
          term: 'ISE Certificate Expiry Governance (`Admin`, `EAP`, `Portal`, `pxGrid`, `RadSec`)',
          detail:
            'A single expired `EAP Authentication` or `Portal` certificate on one PSN causes an instant regional blackout when laptops reject TLS handshakes! Configure automated ISE System Alarms + external OpenSSL/REST API checks alerting at **60, 45, and 30 days before expiry** across EVERY PSN/PAN/pxGrid cert AND Microsoft AD CS/Intune SCEP templates.'
        },
        {
          term: 'Nightly 2,000-Switch NAC Configuration Drift Audit',
          detail:
            'During midnight helpdesk emergencies, engineers often type `authentication open` or `no access-session closed` on a live port and forget to revert it. Run an automated nightly read-only audit (Netmiko/Scrapli/RESTCONF) flagging: (1) access ports missing `PM_CAMPUS_IBNS2` or left in `open` without an approved OT/AV exception tag, (2) `show aaa dead-clients > 0`, (3) missing `CRITICAL_DATA_TMPL` / `aaa-available`, and (4) `CoA NAK` spikes.'
        },
        {
          term: 'Error-Budget Governance for Multi-Wave Rollouts & ISE Upgrades',
          detail:
            'Tie NAC change velocity directly to a 30-day SLO Error Budget (e.g., `99.95%` availability = `~21.6 minutes` of degraded-auth budget per month). If a PSN patch, Intune graph outage, or PKI hiccup consumes `> 50%` of the monthly error budget, automatically freeze remaining Closed-Mode cutover waves until Root Cause Analysis (`RCA`) completes and stability recovers.'
        },
        {
          term: 'Tier-1 / Tier-2 / Tier-3 Deterministic Triage Runbook',
          detail:
            'Equip L1/L2 Service Desk with read-only MnT Live Log views & a 4-step decision tree (Check `AuthC Success` -> Check `Cert/OCSP` -> Check `MDM/Posture` -> Check `CoA ACK`), preventing premature switch bounces (`shut`/`no shut`) and reserving L3 NetSec escalation strictly for `AAA_DOWN`, `Certificate`/`AD` failures, or `PSN` cluster anomalies.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Principal architects run NAC like a Tier-0 authentication service alongside DNS and Active Directory—because **if ISE fails, desks stop working**. Defining clear quantitative SLOs shifts operations from reactive firefighting ("Wi-Fi feels slow in Building 4") to proactive early-warning detection (alerting when `EAP-TLS p95` climbs from `160 ms` to `650 ms` after an AD DC reboot, or catching an `EAP` certificate 45 days before expiration).',
        'Preconditions: Centralize ISE syslog into SIEM/Prometheus (`ise_auth_latency_ms`, `ise_auth_fail_reason`, `ise_mnt_disk_pct`), enable SNMP/gNMI switch alerts for `aaaDeadServer` and `portSecurity/dot1x` anomalies, build read-only TACACS+ RBAC for automated compliance collectors, and publish a clear L1/L2/L3 escalation matrix with pre-approved rollback authority.',
        'Platform Limits: Cisco ISE 3.4 emits system alarms for certificate expiry (`default 90/60/30 days`), disk usage, and node sync lag—verify SMTP/SIEM forwarding is configured so alarms never sit unread solely inside the ISE Admin GUI banner! Avoid aggressive high-frequency SNMP/SSH polling across 2,000 switches simultaneously; stagger read-only drift checks across regional batches (`100 switches/batch`).',
        'Operational Risk Warning: NEVER renew an `EAP Authentication` or `RadSec` PSN certificate directly over the live production hour without draining or validating `least-outstanding`/`deadtime` failover—replacing the `EAP` cert restarts the ISE Application Server service (`ise` restart ~5–10 min) on that PSN! Always drain/upgrade PSNs one node at a time inside maintenance windows.',
        'Deterministic Rollback: If an ISE PSN upgrade, hotfix, or certificate rotation breaches the SLO latency/error burn rate on the first node (`Canary PSN`), remove that PSN IP from regional switch `aaa group server radius` configs (or mark it offline on the ADC), restore its pre-change snapshot/cert, and halt subsequent PSN waves until root cause is fixed.'
      ],
      cliConfigs: [
        {
          title: 'Automated Post-Cutover Switch Drift Audit & SLO Telemetry Check Commands',
          platform: 'Cisco IOS-XE 17.15 (Fleet Compliance Audit)',
          code: `! === Read-Only Fleet Compliance Audit Checks (Executed per Switch Nightly) ===
show aaa servers
show aaa dead-clients
show aaa dynamic-author statistics
show access-session
show dot1x all statistics
!
! === Required Golden Config Signature Audit (Diff Against Baseline) ===
! - Verify 'aaa group server radius' contains >= 2 healthy regional PSNs
! - Verify 'automate-tester username ... probe-on' & 'deadtime 5' active
! - Verify 'service-policy type control subscriber PM_CAMPUS_IBNS2' on IT access ports
! - Flag any IT port with 'authentication open' lacking 'EXCEPTION-AV/OT' description`
        },
        {
          title: 'Simulated Post-Cutover Fleet SLO Health & Drift Audit Output',
          platform: 'Cisco ISE 3.4 + IOS-XE Telemetry (Simulated)',
          code: `! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! [Nightly 2,000-Switch NAC Compliance & SLO Report - 2026-12-18 02:00 UTC]
! Fleet Reachability    : 2,000 / 2,000 switches audited (0 SSH/API timeouts)
! 802.1X EAP-TLS p95    : 210 ms (SLO Target < 400 ms)   [PASS]
! MAB Latency p95       : 88 ms  (SLO Target < 150 ms)   [PASS]
! Known Auth Fail Rate  : 0.14%  (SLO Target < 0.50%)    [PASS]
! Dead PSN Alarms       : 0 switches reporting DEAD PSNs [PASS]
! ISE Cert Expiry Min   : 112 days (EU-PSN-02 EAP Cert)  [PASS > 45d]
! MnT Disk /opt Peak    : 46% (ISE-MNT-01)               [PASS < 75%]
!
! Config Drift Detected (2 exceptions auto-ticketed):
!   - C9300-BLDG4-SW2 Gi1/0/19: 'authentication open' left active without EXCEPTION tag
!   - C9300-SITE12-SW1: Missing secondary DR PSN in 'aaa group server radius'`
        }
      ],
      expected:
        'Simulated evidence: Nightly telemetry across `2,000` switches validates `EAP-TLS p95 = 210 ms` (`SLO < 400 ms`), `Known Auth Fail = 0.14%`, `0` dead PSNs, minimum certificate life `112 days`, and automatically tickets two real drift regressions (`authentication open` workaround on `Gi1/0/19` and a missing DR PSN entry).',
      comparisonTable: {
        title: 'Enterprise NAC Operational SLIs, Thresholds & Remediation Playbooks',
        headers: ['SLI Metric', 'Production SLO Target', 'Warning Burn Alert', 'Primary Automated / Human Action'],
        rows: [
          ['`EAP-TLS` p95 Auth Latency', '`< 400 ms`', '`> 600 ms` for 10 min', 'Inspect regional PSN CPU, AD DC RTT & OCSP responder latency'],
          ['Known-Endpoint Auth Fail %', '`< 0.5%` (30d)', '`> 1.5%` for 5 min', 'Check recent GPO/Intune cert push, CRL expiry, or ISE rule change'],
          ['PSN `DEAD` Events (`show aaa`)', '`0` unscheduled dead PSNs', '`>= 1` switch flags PSN `DEAD`', 'Verify PSN `show application status ise`, UDP/1812 path, or drain PSN'],
          ['ISE System Cert Remaining Days', '`>= 45 days` all certs', '`< 45 days` (`Admin`/`EAP`/`Portal`)', 'Schedule rolling per-node cert renewal + `ise` service restart'],
          ['Unauthorized `open` Port Drift', '`0` untagged IT ports', '`>= 1` port modified', 'Open ITSM ticket; verify reason or restore `TMPL_NAC_CLOSED`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Helpdesk reports intermittent 5–10 second desktop network delays every morning across EMEA offices, yet ISE dashboards show `100% PSN Green`',
          causes: [
            'ISE GUI up/down health checks only verify process aliveness, masking `EAP-TLS` p95 latency climbing from `180 ms` to `3,800 ms` due to a failing OCSP responder or distant AD Domain Controller.'
          ],
          resolution: [
            'Alert directly on MnT/SIEM `EAP-TLS` processing latency histograms (`p95 > 400 ms`) and isolate whether delay sits inside AD DC lookup (`Authentication Latency`) vs external OCSP/MDM queries.'
          ]
        },
        {
          symptom:
            'Following an unannounced weekend maintenance, `C9300-BLDG4-SW2` stops blocking unauthorized laptops on cubicle port `Gi1/0/19`',
          causes: [
            'An on-call engineer temporarily bypassed Closed Mode with `authentication open` during a late-night printer move and never reverted it.'
          ],
          resolution: [
            'Run automated nightly `running-config` drift audits comparing every non-OT/non-AV interface against `TMPL_NAC_CLOSED`, auto-ticketing unauthorized `authentication open` regressions within 24 hours.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why is raw "RADIUS Ping / Port 1812 Up" a poor SLI for enterprise NAC health compared to measuring p95 EAP-TLS completion latency and Non-Rogue Auth Failure Rate?',
          a: 'Port 1812 remains open even when an OCSP timeout, AD DC stall, or Graph API rate limit stretches multi-round `EAP-TLS` handshakes past Windows/macOS supplicant timeout limits (`3–5 seconds`). Measuring `p95` completion latency and `Known-Endpoint Auth Failure Rate` (excluding random unknown rogues) catches brownouts before desks lock out.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you monitor and prevent silent Cisco ISE EAP Authentication or Portal certificate expiration outages across distributed PSN clusters?',
          a: 'Configure automated ISE System Alarms (`90/60/30` days), forward them to SIEM/PagerDuty (never leave alerts solely in the ISE GUI!), and supplement with an external TLS probe (`openssl s_client` / REST API check) verifying `Portal :8443/:443`, `Admin`, `EAP`, and `pxGrid` cert leaf dates plus `OCSP`/`CRL` health across every node.',
          difficulty: 'Senior'
        },
        {
          q: 'What operational drift checks should run nightly across 2,000 Catalyst switches to catch emergency workarounds that weakened NAC enforcement during helpdesk incidents?',
          a: 'Nightly read-only collectors verify: (1) zero IT access ports left in `authentication open` or `no access-session` without an approved CMDB/description exception, (2) consistent `PM_CAMPUS_IBNS2` + `CRITICAL_DATA_TMPL` + `aaa-available`, (3) `show aaa dead-clients == 0`, and (4) matching `dynamic-author` PSN IP lists.',
          difficulty: 'Principal'
        },
        {
          q: 'How does an Error-Budget policy govern whether a 50-site NAC program proceeds to Wave-5 Closed-Mode rollout or pauses for stabilization?',
          a: 'Define a monthly NAC SLO (`99.95%` availability = `~21.6 min` failure budget). If a prior wave, PKI glitch, or PSN patch consumes `> 50%` of that monthly budget, Error-Budget governance freezes all new `Closed Mode` wave promotions automatically until engineering completes RCA and restores stability headroom.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Build a Post-Cutover NAC SLO Check & Drift Detection Runbook',
        objectives: [
          'Extract `show aaa servers`, `show aaa dead-clients`, and `show access-session` metrics into an auditable baseline.',
          'Detect and remediate an intentional `authentication open` port drift.'
        ],
        steps: [
          'Run `show aaa servers`, `show aaa dead-clients`, and `show access-session` across lab switches and record `p95` auth latency in ISE MnT Reports.',
          'Temporarily inject `authentication open` onto a lab Closed-Mode port (`Gi1/0/19`) without an exception tag and verify your audit diff flags the security regression.',
          'Restore `TMPL_NAC_CLOSED`, verify `show aaa dead-clients` reads zero, and document the Tier-1/Tier-2/Tier-3 escalation checklist.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE Performance, Scalability, and Best Practices',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/cisco-ise-performance-scalability-and-best-practices.html'
        },
        {
          label: 'Release Notes for Cisco Identity Services Engine, Release 3.4',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/release_notes/b_ise_34_RN.html'
        },
        {
          label: 'Catalyst 9300 Security Configuration Guide — Configuring RADIUS (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_radius.html'
        }
      ]
    },
    2.5
  );
})();
