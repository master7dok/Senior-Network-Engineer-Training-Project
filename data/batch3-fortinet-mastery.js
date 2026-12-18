// Batch 3 Deep Fortinet Enterprise Operations & Lifecycle Mastery (FortiOS 7.4/7.6, FMG 7.6, FAZ 7.6, EMS 7.4)
// Safely adds 15 high-depth operational topics (prefix 'forti-b3-') across Fortinet categories.
// Never uses ft-, ftw-, or ftc- prefixes so data/ft-study.js does not mutate Batch 3 records.
(() => {
  'use strict';

  const forti = (window.LEARNING_HUB && window.LEARNING_HUB.vendors || []).find(v => v.id === 'fortinet');
  if (!forti) return;

  const ensureCategory = catDef => {
    let cat = forti.categories.find(c => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      forti.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (catDef, subDef) => {
    const cat = ensureCategory(catDef);
    if (!cat) return null;
    let sub = cat.subcategories.find(s => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (catDef, subDef, topic) => {
    const sub = ensureSubcategory(catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some(t => t.id === topic.id)) {
      sub.topics.push(topic);
    }
  };

  // Existing categories referenced by ID + 1 new lifecycle operations category
  const CAT_ARCH = { id: 'fortios-architecture-security' };
  const CAT_SDWAN_VPN = { id: 'fortinet-sdwan-vpn' };
  const CAT_HA_MGMT = { id: 'fortinet-ha-management-cli' };
  const CAT_LIFECYCLE = {
    id: 'fortinet-lifecycle-operations',
    name: 'FortiManager & FortiAnalyzer Fleet Lifecycle Operations',
    icon: '🏭',
    summary: 'Mixed-version ADOM upgrade sequencing, Workspace locking governance, revision drift recovery, FortiAnalyzer storage/OFTPS queueing, and SOC automation.'
  };

  const SUB_REMOTE_MIGRATION = {
    id: 'forti-b3-remote-access-migration',
    name: 'FortiOS 7.6 Remote Access Migration & EMS Rollout',
    summary: 'SSL VPN tunnel mode removal in 7.6.3+, Dial-up IKEv2 over TCP/443, SAML port consolidation, and FortiClient 7.4.4+ EMS deployment rings.'
  };

  const SUB_INSPECTION_LIMITS = {
    id: 'forti-b3-inspection-ztna-limits',
    name: 'Platform Inspection Modes, 2GB Limits & ZTNA Architecture',
    summary: 'ZTNA Access Proxy vs Agentless VPN vs IKEv2 TCP/443 decisions, Flow vs Proxy memory budgets, 2GB RAM deprecations, and NP7 offload telemetry.'
  };

  const SUB_HA_OPERATIONS = {
    id: 'forti-b3-ha-resilience-operations',
    name: 'FGCP Lifecycle, Split-Brain Debug & FGSP/Virtual Clustering',
    summary: 'Uninterruptible HA upgrades, ha-mgmt-status out-of-band control, split-brain virtual-MAC triage, and FGSP vs Virtual Clustering inspection traps.'
  };

  const SUB_SDWAN_OPS = {
    id: 'forti-b3-sdwan-advpn-operations',
    name: 'SD-WAN SLA Hysteresis, App Steering & ADVPN 2.0 Brownouts',
    summary: 'Active/passive SLA probes, preserve-session-route stickiness, ISDB/App-ID first-packet warm-up, and ADVPN 2.0 asymmetric brownout recovery.'
  };

  const SUB_FMG_LIFECYCLE = {
    id: 'forti-b3-fmg-lifecycle-governance',
    name: 'FortiManager 7.6 ADOM Matrix, Workspace Locking & Drift Recovery',
    summary: 'FMG-first upgrade order, ADOM Readiness Checks, per-ADOM vs per-policy workspace locks, install preview validation, and revision vs local restore recovery.'
  };

  const SUB_FAZ_SOC = {
    id: 'forti-b3-faz-soc-operations',
    name: 'FortiAnalyzer 7.6 Storage Sizing, OFTPS Queueing & SOC Automation',
    summary: 'GB/day analytics vs archive sizing, RAID/quota saturation, WAN-outage OFTPS spooling, Event Handlers, and Playbook/SIEM log forwarding.'
  };

  // ===========================================================================
  // TOPIC 1: forti-b3-sslvpn-ikev2-tcp443-migration
  // ===========================================================================
  addTopic(
    CAT_SDWAN_VPN,
    SUB_REMOTE_MIGRATION,
    {
      id: 'forti-b3-sslvpn-ikev2-tcp443-migration',
      title: 'FortiOS 7.6.3+ SSL VPN Tunnel Mode Removal & Dial-Up IKEv2 over TCP/443 Migration',
      level: 'Principal',
      studyTime: '60 min',
      tags: ['FortiOS 7.6.3', 'SSL VPN Removal', 'IKEv2', 'TCP 443', 'SAML', 'Dial-Up IPsec', 'Migration'],
      reviewDate: '2026-12-17',
      designBrief: 'Replace legacy SSL VPN tunnel mode before upgrading to FortiOS 7.6.3+ using IKEv2 Dial-Up IPsec with TCP/443 transport encapsulation and SAML/EAP authentication without breaking admin HTTPS listeners.',
      overview: 'Starting in FortiOS 7.6.0 on 2 GB RAM models and across ALL FortiGate platforms in FortiOS 7.6.3, Fortinet permanently removed SSL VPN tunnel mode (`vpn ssl settings` tunnel features) and renamed browser-only portal mode to Agentless VPN. Crucially, the firmware upgrade script does NOT auto-convert SSL VPN portals, IP pools, split-tunnel routes, or firewall policies into IPsec equivalents—upgrading directly silently deletes remote access. Production networks must build a parallel IKEv2 Dial-Up IPsec gateway capable of UDP/4500 with TCP/443 fallback (`set transport tcp`, `set ike-tcp-port 443`) while resolving GUI/VIP port conflicts before the upgrade gate.',
      keyConcepts: [
        {
          term: 'Non-Migrating Upgrade Boundary (7.6.0 vs 7.6.3)',
          detail: 'FortiOS 7.6.0 removed SSL VPN tunnel and web modes on <=2 GB RAM units (40F/60F/61F). FortiOS 7.6.3 removed SSL VPN tunnel mode on every FortiGate SKU. Upgrade validation (`diagnose debug config-error-log read`) logs dropped `ssl.root` policies after reboot—no automatic translation to `phase1-interface` exists.'
        },
        {
          term: 'IPsec-over-TCP Mechanics (`set transport tcp` & `ike-tcp-port`)',
          detail: 'Unlike TLS/DTLS SSL VPN (which terminated user-space TLS in `sslvpnd` and encapsulated PPP/IP frames), IKEv2 over TCP encapsulates RFC 7296 IKEv2 and ESP packets inside a TCP stream (`ike-tcp-port`, configurable to `443`). Once `ike-tcp-port` is configured under `config system settings`, changing it bounces active TCP-encapsulated tunnels.'
        },
        {
          term: 'TCP/443 Listener Conflict (`admin-sport` vs `ike-tcp-port` vs VIP)',
          detail: 'Setting `ike-tcp-port 443` fails or collides if WAN interfaces expose FortiGate HTTPS GUI management (`admin-sport 443` with `allowaccess https`) or host an external VIP listening on TCP/443 on the same IP. Always relocate `admin-sport` (e.g., 8443/OOB) or bind Dial-Up IKEv2 to a dedicated WAN secondary/loopback IP.'
        },
        {
          term: 'TLS/DTLS SSL VPN vs IPsec UDP/4500 & IPsec TCP/443 Trade-Offs',
          detail: 'UDP/4500 IPsec delivers full NP7/CP9 hardware offload and avoids TCP-over-TCP meltdown, whereas TCP/443 IPsec guarantees traversal through strict hotel/airport proxies at the cost of TCP head-of-line blocking under packet loss. FortiClient 7.4.1+ `Auto` mode (`<transport_mode>2</transport_mode>`) tries UDP first and falls back to TCP.'
        }
      ],
      architectureDetails: [
        'Topology & Addressing: Enterprise Gateway `FW-EDGE-01` (FortiOS 7.6.3+, dual WAN `wan1` `198.51.100.10/29` for VPN ingress, `port10` OOB management `10.250.0.10/24`) bridges remote FortiClient 7.4.4+ endpoints (`10.212.40.10–10.212.40.250`, gateway `10.212.40.1`) to internal Corp ERP (`10.20.10.0/24`) and DNS (`10.20.5.53`). SAML IdP (`Entra/Okta`) redirects to `https://vpn.example.invalid:9443/remote/saml/login` (or consolidated `443` on dedicated loopback/WAN2 IP).',
        'GUI & CLI Inspection Surfaces: Inspect global TCP port and SAML listener bindings in CLI (`show system settings`, `show system global`) and `VPN > IPsec Tunnels` / `System > Settings` in GUI. Monitor live tunnel negotiation with `diagnose vpn ike gateway list name RA-IKEV2-TCP`, `diagnose vpn tunnel list`, and `diagnose debug application samld -1`.',
        'Version & Hardware Applicability: `set transport tcp` requires FortiOS 7.4.2+/7.6.x on FortiGate (7.6.3+ supports custom TCP 443 dial-up cleanly alongside updated `auth-ike-saml-port`) and FortiClient 7.4.1+ (7.4.4+ enforces IKEv2-only). Note that TCP-encapsulated ESP cannot bypass CPU TCP stack into pure NP7 UDP fastpath, so size branch/HQ CPUs for ~20–30% higher overhead on TCP fallback users.',
        'Preconditions & Operational Risk Warning: Never change `set ike-tcp-port` or `set admin-sport` over an active WAN SSH/HTTPS session without OOB console or secondary management interface access (`mgmt`). Modifying `ike-tcp-port` resets existing IPsec-over-TCP gateways, and removing `allowaccess https` on WAN without relocating admins locks out remote GUI recovery.',
        'Deterministic Rollback Procedure: (1) Keep legacy `ssl.root` untouched during pre-7.6.3 parallel staging; (2) If Dial-Up IKEv2 TCP/443 disrupts existing VIPs or admin access, revert `set admin-sport 443` and remove `set ike-tcp-port` (`unset ike-tcp-port`) via `mgmt` OOB; (3) Disable the new dial-up firewall policies and revert pilot users to the pre-upgrade SSL VPN profile (only possible prior to upgrading past 7.6.2).'
      ],
      cliConfigs: [
        {
          title: 'FortiOS 7.6.3+ Dial-Up IKEv2 over TCP/443 with SAML Auth & Dedicated WAN Ingress',
          platform: 'FortiOS CLI (7.6.3+ · Requires OOB Mgmt & Dedicated VPN WAN IP)',
          code: `# Step 1: Move admin HTTPS off TCP/443 globally to prevent port collision
config system global
  set admin-sport 8443
  set auth-ike-saml-port 9443
end

# Step 2: Set global IPsec TCP transport port to 443 (bounces active TCP IPsec tunnels)
config system settings
  set ike-tcp-port 443
end

# Step 3: Bind SAML server to ingress WAN interface
config user saml
  edit "ENTRA-IPSEC-SAML"
    set entity-id "https://vpn.example.invalid:9443/remote/saml/metadata"
    set single-sign-on-url "https://vpn.example.invalid:9443/remote/saml/login"
    set single-logout-url "https://vpn.example.invalid:9443/remote/saml/logout"
    set idp-entity-id "https://sts.windows.net/00000000-0000-0000-0000-000000000001/"
    set idp-single-sign-on-url "https://login.microsoftonline.com/00000000-0000-0000-0000-000000000001/saml2"
    set idp-cert "REMOTE_IdP_Cert"
    set user-name "username"
    set group-name "group"
  next
end

config system interface
  edit "wan1"
    set ike-saml-server "ENTRA-IPSEC-SAML"
  next
end

config user group
  edit "VPN-CORP-SAML"
    set member "ENTRA-IPSEC-SAML"
  next
end

# Step 4: Configure Dial-Up IKEv2 Phase 1 (TCP Transport) + Phase 2 + Mode-Cfg Pool
config vpn ipsec phase1-interface
  edit "RA-IKEV2-TCP"
    set type dynamic
    set interface "wan1"
    set ike-version 2
    set peertype any
    set net-device disable
    set mode-cfg enable
    set ipv4-dns-server1 10.20.5.53
    set proposal aes256gcm-prfsha256 aes256-sha256
    set dhgrp 19 14
    set transport tcp
    set eap enable
    set eap-identity send-request
    set authusrgrp "VPN-CORP-SAML"
    set ipv4-start-ip 10.212.40.10
    set ipv4-end-ip 10.212.40.250
    set ipv4-netmask 255.255.255.0
    set ipv4-split-include "CORP-INTERNAL-SUMMARIES"
    set psksecret "<STRONG-GATEWAY-PSK>"
    set dpd on-idle
    set dpd-retryinterval 5
  next
end

config vpn ipsec phase2-interface
  edit "RA-IKEV2-TCP-P2"
    set phase1name "RA-IKEV2-TCP"
    set proposal aes256gcm aes256-sha256
    set dhgrp 19
    set keylifeseconds 3600
  next
end

config firewall policy
  edit 110
    set name "RA-IKEV2-TO-ERP"
    set srcintf "RA-IKEV2-TCP"
    set dstintf "LAN"
    set srcaddr "all"
    set dstaddr "CORP-INTERNAL-SUMMARIES"
    set action accept
    set schedule "always"
    set service "ALL"
    set groups "VPN-CORP-SAML"
    set logtraffic all
  next
end`
        },
        {
          title: 'Pre-Upgrade Audit, IKEv2 TCP/443 Verification & Deterministic Rollback',
          platform: 'FortiOS Operational CLI (7.4 / 7.6.3+)',
          code: `# 1. Audit residual SSL VPN policies and check post-upgrade parse errors
show vpn ssl settings
show firewall policy | grep -f ssl.root
diagnose debug config-error-log read

# 2. Verify TCP/443 and SAML listener bindings (Local-In sockets)
diagnose sys tcpsock | grep -E "443|9443|8443"
get system settings | grep ike-tcp-port
get system global | grep -E "admin-sport|auth-ike-saml-port"

# 3. Inspect live Dial-Up IKEv2 TCP gateway, Mode-Cfg pool & traffic counters
diagnose vpn ike gateway list name RA-IKEV2-TCP
diagnose vpn tunnel list name RA-IKEV2-TCP
diagnose debug application ike -1
diagnose debug application samld -1
diagnose debug enable
# (Stop immediately after test:)
diagnose debug disable
diagnose debug reset

# 4. Deterministic Rollback (if TCP/443 collides with VIP/GUI prior to 7.6.3 cutover)
config firewall policy
  edit 110
    set status disable
  next
end
config system settings
  unset ike-tcp-port
end
config system global
  set admin-sport 443
end`
        }
      ],
      expected: 'Simulated evidence: `diagnose sys tcpsock` shows IKE TCP daemon bound to `0.0.0.0:443`, `samld` bound to `:9443`, and admin HTTPS moved to `:8443`. `diagnose vpn ike gateway list name RA-IKEV2-TCP` reports `version: 2`, `transport: tcp/443`, `mode-cfg IP: 10.212.40.10`, `EAP user: j.doe@example.invalid`, and incrementing `enc`/`dec` packet counters.',
      comparisonTable: {
        title: 'Remote Access Transport Comparison (FortiOS 7.4 -> 7.6.3+)',
        headers: ['Transport Architecture', 'FortiOS 7.6.3+ Status', 'Firewall Traversal', 'Hardware Offload & Throughput Risk'],
        rows: [
          ['SSL VPN Tunnel Mode (TLS/DTLS)', 'Removed across all models', 'TCP/443 & UDP/443', 'User-space `sslvpnd` bottleneck; zero auto-migration on upgrade'],
          ['IKEv2 IPsec (UDP 500/4500)', 'Primary Recommended Default', 'Requires UDP 500/4500', 'Full NP7/CP9 hardware offload; no TCP-over-TCP meltdown'],
          ['IKEv2 IPsec over TCP/443', 'Recommended Fallback (7.6.3+)', 'Passes strict TCP/443-only proxies', 'CPU TCP framing overhead; collides if VIP/GUI uses same IP:443'],
          ['Agentless VPN (formerly Web Mode)', 'Supported on >2GB RAM models', 'HTTPS browser reverse proxy', 'Clientless HTTP/RDP/SSH bookmarking only; no FAT client apps']
        ]
      },
      troubleshooting: [
        {
          symptom: 'FortiGate rejects `set ike-tcp-port 443` or remote clients receive HTTP admin login screen / TLS reset when dialing VPN on TCP/443.',
          causes: [
            'WAN interface `allowaccess` includes `https` while global `admin-sport` is still `443`, or a DNAT VIP maps `wan1:443` to an internal reverse proxy.',
            'Simulated evidence: `diagnose sys tcpsock` shows `httpsd` owning `0.0.0.0:443` instead of the IKE TCP listener.'
          ],
          resolution: [
            'Move management off WAN (`set allowaccess ping` only) and change `set admin-sport 8443`, or assign a dedicated secondary WAN IP / Loopback VIP solely for IKEv2 TCP/443.',
            'Verify socket ownership with `diagnose sys tcpsock | grep :443` and confirm `ike` holds the socket before retrying FortiClient.'
          ]
        },
        {
          symptom: 'Upgrade from FortiOS 7.4.8 to 7.6.3 completed cleanly, but every remote worker fails to connect and `ssl.root` rules vanished.',
          causes: [
            'SSL VPN tunnel mode was stripped during 7.6.3 boot without converting `vpn ssl` settings or `ssl.root` firewall policies.',
            'Simulated evidence: `diagnose debug config-error-log read` shows `parse error: ssl.root interface not found` across legacy policy IDs 12–19.'
          ],
          resolution: [
            'Immediate mitigation: Deploy the pre-staged `RA-IKEV2-TCP` Phase 1/2 and firewall policies referencing the identical `VPN-CORP-SAML` user group and `10.212.40.0/24` split-include routes.',
            'If emergency rollback is required and hardware supports 7.4, restore the pre-upgrade encrypted config backup onto the downgraded 7.4.8 partition via console.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'An enterprise running FortiOS 7.4.8 plans an in-place upgrade to 7.6.3 next weekend and expects existing SSL VPN policies to keep working until they deploy IPsec next quarter. What actually happens and how do you architect the cutover?',
          a: 'Direct Answer: Upgrading to FortiOS 7.6.3 immediately deletes SSL VPN tunnel mode functionality and drops `ssl.root` tunnel-mode policies with zero automatic migration, causing a total remote-access outage.\n\nArchitectural Mechanics & Example: In FortiOS 7.6.3, `sslvpnd` tunnel mode is removed across all models (web mode remains only as Agentless VPN on supported >2GB models). You must stage a parallel `RA-IKEV2-TCP` dial-up gateway (e.g., on `wan1` secondary IP `198.51.100.11` with `set ike-version 2`, `set transport tcp`, `set ike-tcp-port 443`, `set auth-ike-saml-port 9443`), push dual-profile FortiClient 7.4.4+ configurations via EMS, migrate 100% of active users while still on 7.4.x, and enforce a pre-upgrade `show firewall policy | grep ssl.root` zero-hit gate.\n\nCommon Mistake & Follow-up: Setting `ike-tcp-port 443` without checking `admin-sport` or external HTTPS VIPs causes a silent port collision on TCP/443.\n\nScoring Criteria: Candidate identifies non-migrating 7.6.3 removal, parallel staging on 7.4.x, TCP/443 listener collision prevention, and EMS client rollout ahead of firmware change.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does IPsec-over-TCP/443 experience throughput degradation on lossy hotel Wi-Fi compared to UDP/4500 IPsec, and how do you configure FortiClient + FortiGate to get the best of both?',
          a: 'Direct Answer: IPsec-over-TCP introduces TCP-over-TCP head-of-line blocking when inner TCP applications retransmit simultaneously with the outer TCP encapsulation tunnel, and TCP-framed ESP bypasses pure UDP NPU fastpath offload.\n\nMechanics & Configuration: Configure FortiGate with dual-mode or dedicated Phase 1 gateways—or run FortiClient 7.4.1+ in `Auto` transport mode (`<transport_mode>2</transport_mode>`) so endpoints negotiate hardware-accelerated UDP/4500 by default and automatically fall back to TCP/443 only behind restrictive captive portals/proxies. Keep `tcp-mss` tuned (`1350–1360` on VPN policy) to prevent outer fragmentation.\n\nCommon Mistake: Forcing all users permanently onto `transport_mode = 1` (TCP-only), doubling HQ CPU load unnecessarily.\n\nScoring Criteria: Explains TCP-over-TCP congestion interaction, NP7 UDP vs CPU TCP offload difference, and FortiClient Auto transport fallback.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Pre-7.6.3 Parallel Cutover from SSL VPN to Dial-Up IKEv2 over TCP/443',
        objectives: [
          'Relocate FortiGate HTTPS admin port and verify socket bindings without losing OOB access.',
          'Configure IKEv2 Dial-Up IPsec over TCP/443 with Mode-Cfg split tunneling and EAP/SAML.',
          'Inject a TCP/443 port conflict and execute deterministic rollback.'
        ],
        steps: [
          'Verify OOB access via `mgmt` (`10.250.0.10/24`), then move `admin-sport` to `8443` and set `ike-tcp-port 443`.',
          'Create `RA-IKEV2-TCP` on `wan1` (`198.51.100.10`) assigning pool `10.212.40.10–250` with split-include `10.20.10.0/24`.',
          'Verify `diagnose sys tcpsock | grep :443` confirms IKE holds port 443 and test a FortiClient 7.4.4+ session.',
          'Failure injection: Temporarily add a test VIP mapping `198.51.100.10:443` or restore `admin-sport 443`, observe handshake failure in `diagnose debug application ike -1`, and execute the rollback commands to restore baseline.'
        ]
      },
      references: [
        { label: 'FortiOS 7.6.3 New Features: SSL VPN Tunnel Mode Replaced with IPsec VPN', url: 'https://docs.fortinet.com/document/fortigate/7.6.3/new-features/105995/ssl-vpn-tunnel-mode-replaced-with-ipsec-vpn' },
        { label: 'FortiOS 7.6.3 Dialup IPsec VPN Using Custom TCP Port', url: 'https://docs.fortinet.com/document/fortigate/7.6.3/administration-guide/567401/dialup-ipsec-vpn-using-custom-tcp-port' },
        { label: 'FortiOS 7.6.3 Release Notes: SSL VPN Tunnel Mode No Longer Supported', url: 'https://docs.fortinet.com/document/fortigate/7.6.3/fortios-release-notes/173430/ssl-vpn-tunnel-mode-no-longer-supported' }
      ]
    }
  );

  // ===========================================================================
  // TOPIC 2: forti-b3-forticlient-ems-ikev2-rollout
  // ===========================================================================
  addTopic(
    CAT_SDWAN_VPN,
    SUB_REMOTE_MIGRATION,
    {
      id: 'forti-b3-forticlient-ems-ikev2-rollout',
      title: 'FortiClient 7.4.4+ & EMS Rollout: IKEv1 Removal, Entra/Okta SAML + Cert Auth & Ring Rollback',
      level: 'Principal',
      studyTime: '75 min',
      tags: ['FortiClient 7.4.4', 'FortiClient EMS', 'IKEv1 Removal', 'SAML', 'Entra ID', 'MFA', 'Rollout Rings'],
      reviewDate: '2026-12-17',
      designBrief: 'Orchestrate an enterprise FortiClient EMS upgrade from legacy SSL VPN / IKEv1 to FortiClient 7.4.4+ IKEv2 SAML + machine certificate posture across phased rings with deterministic client/profile rollback.',
      overview: 'Migrating the FortiGate gateway is only half of the 7.6.3 remote-access transition: endpoint software compatibility and IdP timing determine whether thousands of laptops stay connected. FortiClient 7.4.1 introduced IPsec over TCP (`<transport_mode>1</transport_mode>` or `2`), while FortiClient 7.4.4+ completely removed IPsec IKEv1 support. Furthermore, pairing Entra ID / Okta SAML browser-based MFA with IKEv2 EAP/XAuth introduces strict IKE timeout windows and browser-redirect dependencies that must be tested across staggered EMS Deployment Rings with pre-cached offline fallback installers.',
      keyConcepts: [
        {
          term: 'FortiClient 7.4.4+ IKEv1 Removal',
          detail: 'Any legacy site-to-client or dial-up IPsec profile still using `<version>1</version>` (IKEv1 Aggressive/Main Mode) immediately breaks when endpoints auto-upgrade to FortiClient 7.4.4+. Audit every EMS Remote Access XML profile for `<version>2</version>` prior to client binary push.'
        },
        {
          term: 'EMS XML Schema for IKEv2 + TCP/443 + SAML',
          detail: 'In FortiClient EMS, IPsec SAML still requires `<xauth><enabled>1</enabled></xauth>` alongside `<version>2</version>`, `<transport_mode>2</transport_mode>` (Auto: UDP first, TCP/443 fallback), `<tcp_port>443</tcp_port>`, and `<sso_enabled>1</sso_enabled>` so the client triggers the external/embedded IdP browser flow inside IKE_AUTH.'
        },
        {
          term: 'SAML MFA Timing & `remoteauth-timeout` Trap',
          detail: 'During Entra ID / Okta SAML + FIDO2/Push MFA, users often take 25–60 seconds to approve a prompt. Default FortiGate `remoteauth-timeout` (5 seconds) or `ike` handshake timers prematurely drop the IKE_AUTH session unless tuned (`set remoteauth-timeout 60` under `config system global`) and matched with EMS SAML timeout.'
        },
        {
          term: 'EMS Deployment Ring Strategy & Dual-Profile Coexistence',
          detail: 'Assign Ring 0 (IT/NetOps, 2%), Ring 1 (Early Adopters, 10%), Ring 2 (Corporate Waves), and Ring 3 (Travelers/Field/Plants). Push the new `CORP-IKEV2-AUTO` profile alongside the legacy SSL VPN profile BEFORE removing SSL VPN or upgrading FortiGate to 7.6.3, and pin EMS installers to a verified 7.4.x golden package.'
        }
      ],
      architectureDetails: [
        'Topology & Identity Flow: Managed endpoint (FortiClient 7.4.4+, Windows/macOS, enrolled in EMS `10.250.20.30`) -> initiates IKEv2 `IKE_SA_INIT` to `vpn.example.invalid` (`198.51.100.10`, UDP/4500 or TCP/443 fallback) -> receives EAP/SAML auth request -> opens Entra/Okta IdP session via `:9443/remote/saml/login` -> IdP returns signed SAML Assertion + Entra group SIDs -> `samld` passes group membership to `iked` -> FortiGate assigns `10.212.40.x` IP and checks EMS ZTNA Telemetry Tag (`Corp-Domain-Compliant`) on firewall policy.',
        'GUI & CLI Inspection Surfaces: On EMS (`Endpoint Profiles > Remote Access`), verify XML preview shows `<version>2</version>`, `<transport_mode>2</transport_mode>`, `<tcp_port>443</tcp_port>`, and Deployment Package version `7.4.x`. On FortiGate, inspect `get system global | grep remoteauth`, `diagnose debug application samld -1`, and `diagnose vpn ike gateway list` for EAP identity and SAML group match.',
        'Dual-Factor Machine Cert + User SAML Pattern: Where policy forbids shared static PSKs in client profiles, use PKI machine certificates (`set authmethod signature` + `set peertype dialup` / peer certificate validation) OR SAML user auth + EMS ZTNA device tag enforcement on the tunnel-to-LAN policy so stolen credentials on an unmanaged laptop still fail.',
        'Preconditions & Operational Risk Warning: Never push a FortiClient 7.4.4+ upgrade via EMS before verifying zero active IKEv1 profiles remain (`<version>1</version>`). Never run an unattended forced reboot during working hours on Ring 2/3 without explicit MDM/Intune deferral windows (`reboot_prompt` enabled), and never set SAML `external_browser` without confirming OS default browser policies allow `localhost`/custom port callback.',
        'Deterministic Rollback Procedure: (1) If Ring 1 reports SAML MFA timeouts or split-tunnel failure, reassign Ring 1 EMS policy back to the legacy SSL VPN + IKEv2-optional baseline within 5 minutes (no reboot needed for XML profile rollback); (2) If a 7.4.x binary bug breaks NIC drivers, switch EMS Deployment Policy back to the cached N-1 `7.4.x` installer with `Allow Downgrade` enabled (or push Intune Win32 uninstall/reinstall script); (3) Verify pilot endpoint `Get-NetRoute` and corporate ERP reachability.'
      ],
      cliConfigs: [
        {
          title: 'FortiClient EMS IPsec IKEv2 Auto-Transport (UDP/TCP 443) + SAML XML Profile',
          platform: 'FortiClient EMS 7.4.1 / 7.4.4+ XML Profile Snippet',
          code: `<forticlient_configuration>
  <vpn>
    <enabled>1</enabled>
    <ipsecvpn>
      <options>
        <enabled>1</enabled>
        <disable_connect_disconnect>0</disable_connect_disconnect>
      </options>
      <connections>
        <connection>
          <name>CORP-IKEV2-AUTO-443</name>
          <description>Primary IKEv2 VPN (UDP 4500 / TCP 443 Fallback + SAML)</description>
          <type>manual</type>
          <ike_settings>
            <server>vpn.example.invalid</server>
            <authentication_method>Preshared Key</authentication_method>
            <auth_data>
              <preshared_key>Enc <ENCRYPTED-EMS-PSK-BLOB></preshared_key>
            </auth_data>
            <!-- FortiClient 7.4.4+ requires IKEv2 (version 2); IKEv1 is unsupported -->
            <version>2</version>
            <!-- transport_mode: 0=UDP, 1=TCP, 2=Auto (UDP first, TCP fallback) -->
            <transport_mode>2</transport_mode>
            <udp_port>500</udp_port>
            <tcp_port>443</tcp_port>
            <ike_port>4500</ike_port>
            <sso_enabled>1</sso_enabled>
            <ike_saml_port>9443</ike_saml_port>
            <use_external_browser>1</use_external_browser>
            <xauth>
              <enabled>1</enabled>
              <prompt_username>0</prompt_username>
            </xauth>
            <dhgroup>19</dhgroup>
            <key_life>28800</key_life>
          </ike_settings>
          <ipsec_settings>
            <proposals>
              <proposal>AES256-GCM|</proposal>
              <proposal>AES256|SHA256</proposal>
            </proposals>
            <pfs>1</pfs>
            <dhgroup>19</dhgroup>
          </ipsec_settings>
        </connection>
      </connections>
    </ipsecvpn>
  </vpn>
</forticlient_configuration>`
        },
        {
          title: 'FortiGate SAML Timeout Tuning, Endpoint Diagnostics & Rollback Commands',
          platform: 'FortiOS 7.4/7.6 CLI + Windows PowerShell Verification',
          code: `# 1. Prevent MFA timeout drops during Entra/Okta push/FIDO2 prompts
config system global
  set remoteauth-timeout 60
  set auth-ike-saml-port 9443
end

# 2. Enforce EMS ZTNA Device Posture Tag on IPsec remote-access policy
config firewall policy
  edit 110
    set ztna-status enable
    set ztna-ems-tag "EMS_ALL_Corp_Compliant"
    set groups "VPN-CORP-SAML"
  next
end

# 3. Verify live SAML assertion + EMS tag sync on FortiGate
diagnose firewall dynamic list
diagnose endpoint fctems test-connectivity 1
diagnose debug application samld -1
diagnose debug enable
# ... complete one SAML login, then:
diagnose debug disable
diagnose debug reset

# 4. Windows Endpoint Verification (PowerShell)
# Get-NetRoute -AddressFamily IPv4 | Where-Object {$_.NextHop -eq '10.212.40.1' -or $_.DestinationPrefix -like '10.20.*'}
# Resolve-DnsName erp.example.invalid -Server 10.20.5.53

# 5. Deterministic FortiGate Rollback of MFA timer & ZTNA gate (if Ring 1 stalls)
config firewall policy
  edit 110
    set ztna-status disable
  next
end
config system global
  set remoteauth-timeout 5
end`
        }
      ],
      expected: 'Simulated evidence: `diagnose endpoint fctems test-connectivity 1` returns `Connection test succeeded`, `diagnose firewall dynamic list` resolves client IP `10.212.40.12` tagged `EMS_ALL_Corp_Compliant`, and Windows `Get-NetRoute` shows `10.20.0.0/16` routed via interface `CORP-IKEV2-AUTO-443` with DNS queries reaching `10.20.5.53`.',
      troubleshooting: [
        {
          symptom: 'User completes Entra ID MFA in browser, browser displays "Authentication Successful", yet FortiClient stays at 45% and fails with "Credential or SSLVPN/IKE timeout".',
          causes: [
            'FortiGate `remoteauth-timeout` is still at default 5 seconds while SAML + MFA took 28 seconds.',
            'Endpoint firewall/proxy blocks callback to `vpn.example.invalid:9443` or `ike-saml-port` differs between FortiGate (`config system global`) and EMS XML (`<ike_saml_port>`).',
            'Simulated evidence: `diagnose debug application samld -1` shows `samld_process_req: no matching pending session or expired`.'
          ],
          resolution: [
            'Set `set remoteauth-timeout 60` under `config system global` on FortiGate.',
            'Verify exact TCP port alignment between `get system global | grep auth-ike-saml-port` and `<ike_saml_port>` in EMS XML, plus Local-In Policy allowance for TCP/9443.'
          ]
        },
        {
          symptom: 'After EMS pushes FortiClient 7.4.4 to Ring 1, legacy branch dial-up users receive "IKEv1 is not supported".',
          causes: [
            'Legacy EMS profile retained `<version>1</version>` (IKEv1) from pre-7.4 templates; FortiClient 7.4.4+ dropped IKEv1 support.',
            'Simulated evidence: FortiClient `ike.log` records `IKEv1 protocol deprecated in current client version; connection aborted`.'
          ],
          resolution: [
            'Roll back Ring 1 EMS profile or switch the EMS connection XML to `<version>2</version>` matched to a FortiGate `set ike-version 2` Phase 1 gateway.',
            'Never promote Ring 2 until an automated EMS XML audit confirms zero `<version>1</version>` profiles remain.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must SAML + MFA timeouts be tuned on FortiGate when moving from local RADIUS/LDAP to Entra ID SAML over IKEv2, and what breaks if they are left at defaults?',
          a: 'Direct Answer: Default FortiGate `remoteauth-timeout` (5 seconds) expires while the user completes browser-based Entra/Okta Conditional Access and MFA challenges, causing `samld` and `iked` to discard the pending IKE_AUTH context before the SAML assertion returns.\n\nMechanics & Example: Set `set remoteauth-timeout 60` under `config system global` and match `<ike_saml_port>` in EMS XML (`9443` or consolidated `443` on 7.6.1+) with `auth-ike-saml-port`. Also ensure `use_external_browser` is `1` for FIDO2/Passkey hardware tokens.\n\nCommon Mistake: Blaming Entra ID claims or PSK mismatch when the user actually just took 15 seconds to approve MFA.\n\nScoring Criteria: Connects `remoteauth-timeout` to `samld`/`iked` state lifetime, identifies `use_external_browser` for FIDO2/SSO reuse, and gives verification command `diagnose debug application samld -1`.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you design an EMS deployment ring rollout for 2,500 endpoints so a broken FortiClient 7.4.4+ push never strands remote workers?',
          a: 'Direct Answer: Decouple profile delivery from binary upgrades, stage dual profiles (legacy SSL VPN + new IKEv2 Auto) while FortiGate still runs 7.4.x, and progress through 4 telemetry-gated rings with pre-cached N-1 rollback installers.\n\nMechanics & Example: Ring 0 (25 NetOps engineers) validates IKEv2 UDP/4500, TCP/443 proxy fallback, SAML MFA, and `Get-NetRoute` split-DNS; Ring 1 (200 mixed OS/remote staff) runs for 5 business days before Ring 2/3 waves. Never push FortiClient 7.4.4+ while any XML connection contains `<version>1</version>` (IKEv1).\n\nCommon Mistake: Upgrading FortiGate to 7.6.3 and FortiClient to 7.4.4 in the same maintenance weekend, leaving no working fallback if SAML or TCP/443 breaks.\n\nScoring Criteria: Separates gateway vs endpoint binary vs XML profile risk, mandates IKEv1 audit, and specifies deterministic N-1 rollback.',
          difficulty: 'Architect'
        }
      ],
      labExercise: {
        title: 'Lab: Stage EMS Dual-Profile Ring & Tune IKEv2 SAML MFA Timing',
        objectives: [
          'Audit an EMS XML profile for IKEv1 deprecation compliance and Auto transport fallback.',
          'Configure FortiGate `remoteauth-timeout` and EMS ZTNA posture tag checks on the IPsec policy.',
          'Simulate an MFA timeout failure and execute profile rollback.'
        ],
        steps: [
          'Inspect `<version>2</version>`, `<transport_mode>2</transport_mode>`, `<tcp_port>443</tcp_port>`, and `<ike_saml_port>9443</ike_saml_port>` in the EMS XML profile.',
          'Set `remoteauth-timeout 60` on FortiGate and enable `ztna-ems-tag "EMS_ALL_Corp_Compliant"` on policy 110.',
          'Verify `diagnose endpoint fctems test-connectivity 1` and `diagnose firewall dynamic list`.',
          'Failure injection: Temporarily set `remoteauth-timeout 2` during a simulated 10-second MFA approval to observe `samld` expiration, then restore `60` (or revert policy ZTNA tag check) to verify clean recovery.'
        ]
      },
      references: [
        { label: 'FortiOS 7.6.3 New Features: SSL VPN Tunnel Mode Replaced with IPsec VPN', url: 'https://docs.fortinet.com/document/fortigate/7.6.3/new-features/105995/ssl-vpn-tunnel-mode-replaced-with-ipsec-vpn' },
        { label: 'FortiOS 7.6.3 Dialup IPsec VPN Using Custom TCP Port', url: 'https://docs.fortinet.com/document/fortigate/7.6.3/administration-guide/567401/dialup-ipsec-vpn-using-custom-tcp-port' },
        { label: 'FortiOS 7.6.4 Configuration Backups and Reset', url: 'https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/702257/configuration-backups-and-reset' }
      ]
    }
  );

  // ===========================================================================
  // TOPIC 3: forti-b3-ztna-agentless-vs-ikev2
  // ===========================================================================
  addTopic(
    CAT_ARCH,
    SUB_INSPECTION_LIMITS,
    {
      id: 'forti-b3-ztna-agentless-vs-ikev2',
      title: 'Remote Access Architecture Matrix: IKEv2 TCP/443 vs ZTNA Access Proxy vs Agentless VPN vs FortiSASE',
      level: 'Architect',
      studyTime: '75 min',
      tags: ['ZTNA', 'Access Proxy', 'Agentless VPN', 'IKEv2 TCP 443', 'FortiSASE', '2GB RAM', 'Architecture'],
      reviewDate: '2026-12-17',
      designBrief: 'Select and integrate the optimal Fortinet remote-access architecture across SaaS, SSH/RDP, browser apps, and legacy fat-client workloads while honoring FortiOS 7.4/7.6 2 GB RAM hardware exclusions.',
      overview: 'Eliminating SSL VPN tunnel mode forces architects to stop treating every remote workflow as a monolithic Layer-3 tunnel. Fortinet offers four distinct mechanisms: IKEv2 Dial-Up IPsec (UDP/4500 or TCP/443), FortiGate ZTNA Access Proxy (HTTPS reverse proxy + TCP forwarding via `access-proxy` VIP), Agentless VPN (formerly SSL VPN web mode), and cloud-delivered FortiSASE Private Access (SPA). Each imposes fundamentally different requirements on endpoint certificates, EMS posture tagging, UDP/bidirectional fat-client protocols, WAD memory budgets, and 2 GB RAM platform support.',
      keyConcepts: [
        {
          term: 'ZTNA Access Proxy (HTTPS vs TCP Forwarding `access-proxy`)',
          detail: 'Terminates client TLS in the `wad` proxy daemon on an `access-proxy` VIP, validates a per-endpoint FortiClient EMS certificate + SAML identity + ZTNA Security Tag on EVERY new session, and proxies internal HTTP/S natively or encapsulates arbitrary TCP ports (SSH 22, RDP 3389, SMB 445) inside HTTPS.'
        },
        {
          term: 'Hard Limits of ZTNA Access Proxy vs IKEv2 IPsec',
          detail: 'ZTNA TCP Forwarding does NOT transport UDP protocols (VoIP SIP/RTP, SMB over QUIC, legacy UDP discovery, Kerberos UDP unless forced to TCP), server-initiated callbacks (active FTP, SCCM/WinRM push from HQ to laptop), or multi-port dynamic RPC fat clients cleanly. Those workloads require IKEv2 IPsec or FortiSASE.'
        },
        {
          term: 'Agentless VPN (Formerly SSL VPN Web Mode)',
          detail: 'Available on FortiGates with >2 GB RAM for unmanaged contractors needing browser-only HTML5 RDP/SSH/HTTP bookmark access without installing FortiClient. Completely removed on <=2 GB RAM models in 7.6.0+ and lacks client-side FAT app tunneling.'
        },
        {
          term: '2 GB RAM ZTNA Deprecation & FortiSASE SPA Alternative',
          detail: 'Because FortiOS 7.4.4+ stripped proxy-mode features and ZTNA Access Proxy from <=2 GB RAM appliances (40F/60F/80E), small branches cannot host local ZTNA VIPs. Use FortiSASE Cloud PoPs (steering via SPA BGP/IPsec tunnels to HQ FortiGate hubs) or Hub-hosted ZTNA on >=4 GB models.'
        }
      ],
      architectureDetails: [
        'Workload Mapping & Addressing: An enterprise has 4 user personas connecting over internet to HQ (`203.0.113.50`): (1) Managed laptops accessing internal Git/ERP HTTPS (`10.30.10.20`) and Bastion SSH/RDP (`10.30.20.15`) -> ZTNA Access Proxy (`ztna.example.invalid:443` -> VIP `203.0.113.51`); (2) Engineers running bidirectional VoIP softphones & legacy thick-client CAD/RPC (`10.30.40.0/24`) -> IKEv2 Dial-Up IPsec (`vpn.example.invalid`, `10.212.40.0/24`); (3) Third-party contractors on BYOD -> Agentless VPN or isolated ZTNA HTTPS portal; (4) Global roaming sales -> FortiSASE SPA.',
        'GUI & CLI Inspection Surfaces: Configure ZTNA VIPs (`type access-proxy`), `firewall access-proxy` (API gateways / TCP-forwarding virtual hosts), and `config firewall proxy-policy` (`type access-proxy`) under `Policy & Objects > ZTNA`. Inspect live ZTNA sessions via `diagnose wad debug`, `diagnose firewall dynamic list`, and `diagnose endpoint ztna-tag list`.',
        'Coexistence Trap (Same Public IP Port 443): You CANNOT run IKEv2-over-TCP (`ike-tcp-port 443`), ZTNA Access Proxy (`extport 443`), and FortiGate HTTPS GUI (`admin-sport 443`) on the exact same WAN IP address. Allocate distinct public `/32` VIP/secondary IPs per service (`203.0.113.50` for IKEv2, `203.0.113.51` for ZTNA VIP, `8443`/OOB for GUI) or run ZTNA on port `8443` behind an external load balancer.',
        'Preconditions & Operational Risk Warning: ZTNA Access Proxy relies heavily on `wad` user-space memory and requires valid FortiClient EMS PKI client-certificate distribution (`set client-cert enable`). Enabling `client-cert enable` before EMS enrolls device certs breaks 100% of ZTNA users with TLS handshake failures; verify `diagnose sys cert` and EMS sync first.',
        'Deterministic Rollback Procedure: (1) If ZTNA TCP forwarding stalls legacy ERP fat clients or triggers `wad` conserve mode, keep `RA-IKEV2-TCP` firewall policies active as fallback; (2) Temporarily move affected TCP apps off ZTNA DNS override (`ztna.example.invalid`) back to direct IKEv2 split-include routes; (3) Disable the `proxy-policy` ID (`set status disable`) without deleting EMS tags so troubleshooting artifacts remain intact.'
      ],
      cliConfigs: [
        {
          title: 'ZTNA Access Proxy (HTTPS + TCP Forwarding) Coexisting with Dedicated IKEv2 WAN IP',
          platform: 'FortiOS CLI (7.4 / 7.6 · >=4 GB RAM Models Only)',
          code: `# ZTNA Access Proxy VIP on dedicated secondary WAN IP (203.0.113.51:443)
# Keeps 203.0.113.50:443 free for IKEv2-over-TCP if needed
config firewall vip
  edit "ZTNA-ACCESS-PROXY-VIP"
    set type access-proxy
    set extip 203.0.113.51
    set extintf "wan1"
    set server-type https
    set extport 443
    set ssl-certificate "ZTNA_Wildcard_Cert"
    set client-cert enable
  next
end

# ZTNA Server: Reverse Proxy for Internal Web ERP + TCP Forwarding for SSH/RDP
config firewall access-proxy
  edit "ZTNA-ACCESS-PROXY-VIP"
    set vip "ZTNA-ACCESS-PROXY-VIP"
    set client-cert enable
    config api-gateway
      edit 1
        set url-map "/erp"
        set service http
        config realservers
          edit 1
            set ip 10.30.10.20
            set port 8443
          next
        end
      next
      edit 2
        set url-map "/tcp-ssh-rdp"
        set service tcp-forwarding
        config realservers
          edit 1
            set address "CORP-BASTION-10.30.20.15"
            set mappedport 22 3389
          next
        end
      next
    end
  next
end

# ZTNA Proxy Policy enforcing EMS Posture Tag + User Auth
config firewall proxy-policy
  edit 1
    set name "ZTNA-CORP-ACCESS"
    set proxy access-proxy
    set access-proxy "ZTNA-ACCESS-PROXY-VIP"
    set srcintf "wan1"
    set srcaddr "all"
    set dstaddr "all"
    set ztna-ems-tag "EMS_Device_Compliant"
    set action accept
    set schedule "always"
    set logtraffic all
  next
end`
        },
        {
          title: 'ZTNA Proxy Verification, WAD Diagnostics & Fallback to IKEv2',
          platform: 'FortiOS Diagnostic CLI (>=4 GB RAM Models)',
          code: `# 1. Verify RAM eligibility (must be >2 GB for ZTNA Access Proxy in 7.4.4+/7.6)
diagnose hardware sysinfo conserve | grep -i memory

# 2. Verify ZTNA VIP, Access Proxy realserver health & EMS tags
diagnose firewall access-proxy list
diagnose firewall dynamic list
diagnose endpoint fctems test-connectivity 1
diagnose wad stats memory

# 3. Real-time WAD trace for ZTNA TLS client-cert or posture rejection
diagnose wad debug enable category ztna
diagnose wad debug enable level verbose
diagnose debug enable
# (Stop cleanly:)
diagnose debug disable
diagnose wad debug clear

# 4. Deterministic Rollback (disable ZTNA proxy-policy & shift users to IKEv2 split-tunnel)
config firewall proxy-policy
  edit 1
    set status disable
  next
end`
        }
      ],
      expected: 'Simulated evidence: `diagnose firewall access-proxy list` reports realservers `10.30.10.20:8443` and `10.30.20.15:22,3389` `ALIVE`, `diagnose firewall dynamic list` resolves client certificate UID to tag `EMS_Device_Compliant`, and `diagnose wad stats memory` stays below 35% without conserve-mode entry.',
      comparisonTable: {
        title: 'Fortinet Remote Access Decision Matrix (2026 Standard)',
        headers: ['Requirement / Workload', 'IKEv2 Dial-Up (UDP/TCP 443)', 'ZTNA Access Proxy', 'Agentless VPN / FortiSASE'],
        rows: [
          ['Internal Web/SaaS + SSH/RDP (Managed)', 'Works (L3 tunnel)', 'Best Fit (Per-session auth + posture)', 'FortiSASE SPA if global roaming'],
          ['UDP VoIP / Legacy Multi-Port RPC / Server Push', 'Required (Full L3 bidirectional)', 'Unsupported (TCP/HTTPS proxy only)', 'FortiSASE Full Agent Tunnel'],
          ['Unmanaged Contractor Browser-Only Access', 'Unsuitable (needs client/cert)', 'Unsuitable (needs EMS client cert)', 'Agentless VPN (>2GB RAM) / SASE SWG'],
          ['<=2 GB RAM FortiGate (40F/60F) on 7.4.4+/7.6', 'Supported (NP6XLite offload UDP)', 'Unsupported (Removed in 7.4.4+)', 'Removed on <=2GB; use FortiSASE PoP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Managed laptop fails ZTNA connection with `TLS handshake alert: bad certificate` or `403 Forbidden: Missing EMS Tag` even though FortiClient is connected to EMS.',
          causes: [
            'EMS has not issued or synced the FortiClient ZTNA device certificate to FortiGate, or the client clock/CA chain fails `client-cert enable` validation.',
            'Device failed an EMS compliance rule (e.g., Windows Defender disabled), shifting its dynamic tag away from `EMS_Device_Compliant`.',
            'Simulated evidence: `diagnose wad debug` prints `ztna_policy_check: no matching ems tag for uid <uuid>`.'
          ],
          resolution: [
            'Run `diagnose endpoint fctems test-connectivity 1` and `diagnose firewall dynamic list` on FortiGate to verify real-time EMS tag telemetry.',
            'Verify `FortiClient Zero Trust Telemetry` status on endpoint and confirm `ZTNA_Device_Cert` exists in Windows Personal certificate store.'
          ]
        },
        {
          symptom: 'Engineering team migrates an internal ERP thick client to ZTNA TCP forwarding, and logins succeed initially before hanging during report printing.',
          causes: [
            'The ERP thick client spawns secondary UDP callbacks or server-initiated SMB/RPC connections back toward the client IP—ZTNA TCP forwarding only supports client-initiated TCP streams.',
            'Simulated evidence: `diagnose sniffer packet` on ERP server shows outbound TCP/445 or UDP/138 connection attempts dropped toward proxy interface.'
          ],
          resolution: [
            'Move bidirectional/UDP/callback fat-client applications to `RA-IKEV2-TCP` (L3 Dial-Up IPsec) while keeping HTTPS/SSH/RDP flows on ZTNA Access Proxy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can you NOT deploy ZTNA Access Proxy or Agentless VPN on a FortiGate 60F running FortiOS 7.6.3, and what are your two supported architectural alternatives?',
          a: 'Direct Answer: FortiOS 7.4.4+ removed proxy-based features (including ZTNA Access Proxy and proxy inspection) on <=2 GB RAM appliances, and FortiOS 7.6.0+ stripped SSL VPN (including web/Agentless mode) on <=2 GB RAM models like the 60F.\n\nMechanics & Alternatives: Alternative 1: Use **Dial-Up IKEv2 IPsec** (UDP/4500 or TCP/443) directly on the 60F paired with FortiClient EMS ZTNA tags enforced via L3 firewall policies (`ztna-status enable`—note that policy-level EMS tag matching works without running the local `wad` access-proxy listener!). Alternative 2: Terminate remote endpoints in **FortiSASE** cloud PoPs and steer private traffic via SPA IPsec/BGP tunnels back to the 60F/HQ hub.\n\nCommon Mistake: Specifying a 40F/60F branch firewall as a ZTNA Access Proxy node in an RFP without checking the 2 GB RAM feature matrix.\n\nScoring Criteria: Accurately cites 2 GB RAM proxy/SSL removal, differentiates L3 `ztna-ems-tag` policy matching from `wad` Access Proxy, and proposes FortiSASE SPA or >=4 GB hub placement.',
          difficulty: 'Architect'
        },
        {
          q: 'When designing zero-trust access for SSH/RDP, internal web apps, and a legacy multi-port Windows ERP client, why is a hybrid IKEv2 + ZTNA model superior to forcing 100% of apps into ZTNA TCP forwarding?',
          a: 'Direct Answer: ZTNA TCP forwarding proxies only client-initiated TCP sockets over HTTPS, whereas legacy fat clients relying on UDP, dynamic RPC port ranges, or server-to-client callbacks fail unless carried over a Layer-3 IKEv2 IPsec tunnel.\n\nMechanics & Example: Put browser-based Git/Jira and Bastion SSH/RDP behind ZTNA Access Proxy (zero network exposure, per-request posture revalidation), and bind the legacy ERP subnet (`10.30.40.0/24`) strictly to a narrow IKEv2 split-tunnel policy gated by SAML + `ztna-ems-tag`.\n\nCommon Mistake: Assuming ZTNA TCP forwarding is a universal drop-in L3 VPN replacement for every protocol.\n\nScoring Criteria: Distinguishes L4 TCP-forwarding proxy limits from L3 IPsec tunneling and enforces least-privilege posture across both.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Build Hybrid ZTNA Access Proxy + IKEv2 Segregation Blueprint',
        objectives: [
          'Verify RAM capacity and non-colliding WAN IP/port bindings for ZTNA VIP and IKEv2 TCP/443.',
          'Configure an `access-proxy` VIP for HTTPS `/erp` and TCP forwarding `/tcp-ssh-rdp` gated by an EMS tag.',
          'Validate fallback from ZTNA proxy policy to IKEv2 split-tunnel without dropping user productivity.'
        ],
        steps: [
          'Confirm >=4 GB RAM via `diagnose hardware sysinfo conserve` on lab VM/appliance.',
          'Configure `ZTNA-ACCESS-PROXY-VIP` on secondary IP `203.0.113.51:443` while keeping `203.0.113.50:443` dedicated to IKEv2 TCP.',
          'Test HTTPS access to `10.30.10.20:8443` and SSH forwarding to `10.30.20.15:22`, capturing `diagnose firewall access-proxy list` output.',
          'Failure injection: Disable EMS connectivity or remove device tag to observe `wad` denial, then execute deterministic rollback by disabling proxy-policy 1 and verifying ERP reachability over IKEv2.'
        ]
      },
      references: [
        { label: 'FortiOS Zero Trust Network Access Introduction', url: 'https://docs.fortinet.com/document/fortigate/latest/administration-guide/855420/zero-trust-network-access-introduction' },
        { label: 'FortiSASE Private Access (SPA) Architecture', url: 'https://docs.fortinet.com/document/fortisase/latest/concept-guide/890870/spa' },
        { label: 'FortiOS 7.6.3 New Features: SSL VPN Tunnel Mode Replaced with IPsec VPN', url: 'https://docs.fortinet.com/document/fortigate/7.6.3/new-features/105995/ssl-vpn-tunnel-mode-replaced-with-ipsec-vpn' }
      ]
    }
  );

  // ===========================================================================
  // TOPIC 4: forti-b3-fgcp-upgrade-maintenance-deep
  // ===========================================================================
  addTopic(
    CAT_HA_MGMT,
    SUB_HA_OPERATIONS,
    {
      id: 'forti-b3-fgcp-upgrade-maintenance-deep',
      title: 'FGCP HA Uninterruptible Firmware Upgrades: Sequence, Session Pickup, OOB Mgmt & Abort Timing',
      level: 'Principal',
      studyTime: '75 min',
      tags: ['FGCP', 'HA Upgrade', 'uninterruptible', 'ha-mgmt-status', 'session-pickup-connectionless', 'Rollback'],
      reviewDate: '2026-12-17',
      designBrief: 'Execute an uninterruptible FGCP Active-Passive or Active-Active firmware upgrade with dedicated out-of-band management, connectionless session sync, pre-hop abort gates, and deterministic recovery.',
      overview: 'An FGCP `uninterruptible` cluster upgrade coordinates members sequentially so traffic drops only briefly during the Primary-to-Secondary failover rather than taking a full reboot outage. However, blindly clicking Upgrade in the GUI without verifying `ha-mgmt-status`, `upgrade-mode uninterruptible`, `session-pickup-connectionless`, switch LACP/GARP convergence, and intermediate Upgrade Path hops routinely causes mid-upgrade split clusters, dropped UDP/SIP/VPN sessions, or permanent loss of management if the Secondary hangs on reboot.',
      keyConcepts: [
        {
          term: 'Uninterruptible Upgrade Sequence (`set upgrade-mode uninterruptible`)',
          detail: 'In FortiOS 7.4.1–7.6+, `set upgrade-mode uninterruptible` replaces legacy `set uninterruptible-upgrade enable`. Sequence: 1) Primary pushes image to Secondary; 2) Secondary reboots on target firmware; 3) Once Secondary rejoins cluster, Primary transfers Primary role to Secondary (triggering GARPs/session pickup) and reboots; 4) If `override disable`, upgraded former-Primary stays Secondary!'
        },
        {
          term: 'Dedicated Out-of-Band HA Management (`ha-mgmt-status enable`)',
          detail: 'Configures unit-specific management IP/gateway (distinct from shared cluster VIP) on `mgmt` interfaces (`ha-mgmt-interfaces`). Allows operators to SSH directly into the Secondary unit BEFORE, DURING, and AFTER its reboot—essential when a Secondary hangs in boot/config-error state.'
        },
        {
          term: 'Session Pickup Limits (`session-pickup-connectionless` & `session-pickup-expectation`)',
          detail: 'Default `session-pickup enable` syncs only TCP and IPsec SAs (waiting `session-pickup-delay` ~30s optionally). Enabling `session-pickup-connectionless` syncs UDP/ICMP (critical for DNS/QUIC/RTP), while `session-pickup-expectation` syncs session-helper pinholes (SIP/FTP), at higher heartbeat bandwidth cost.'
        },
        {
          term: 'Upgrade Path & Abort Decision Gate',
          detail: 'Every multi-hop upgrade (e.g., 7.2.8 -> 7.4.6 -> 7.6.4) executes two full sequential Secondary-then-Primary cycles. You MUST calculate exact per-hop time plus 30-minute cold-restore margin; if Hop 1 Secondary fails config-sync or drops monitored traffic, abort BEFORE uploading Hop 2.'
        }
      ],
      architectureDetails: [
        'Topology & Addressing: Enterprise Core HA pair `FW-DC-A` (Priority 200) and `FW-DC-B` (Priority 100) in FGCP `a-p` mode (`group-id 12`). Production trunks on `lag-core` (`port1`/`port2`, LACP active, `lacp-ha-secondary enable` on switch-facing aggregate), dual heartbeats on `ha1`/`ha2`, and dedicated OOB management `mgmt` (`10.250.10.11/24` on A, `10.250.10.12/24` on B, GW `10.250.10.1`).',
        'GUI & CLI Inspection Surfaces: Inspect HA readiness under `System > HA` or via `get system ha status`, `diagnose sys ha checksum show`, `diagnose sys ha dump-by group`, and `diagnose debug config-error-log read`. Jump directly from Primary CLI to Secondary via `execute ha manage <index> <admin>`.',
        'Switch LACP & GARP Failover Gotcha: Because FGCP Passive unit ports normally stay link-down or block LACP until promotion, set `lacp-mode active` and verify upstream switch `lacp-ha-secondary` / port-fast convergence. Tune `set link-failed-signal enable` (or `set arps 5` / `arp-interval 8`) so upstream Core switches flush virtual MACs immediately on failover.',
        'Preconditions & Operational Risk Warning: NEVER start an HA upgrade while `diagnose sys ha checksum show` reports `out-of-sync`, while FortiManager has uncommitted package locks, or without encrypted backups of BOTH nodes AND matching current-version `.out` firmware binaries staged locally on a TFTP/SFTP jump host. Never run `upgrade-mode simultaneous` in production unless a full outage window is approved.',
        'Deterministic Rollback Procedure: (1) Abort Gate after Secondary Hop 1 reboot: if Secondary exhibits `config-error-log` critical drops or fails health checks, do NOT upgrade Primary—disconnect Secondary, boot Secondary from alternate flash partition (`execute set-next-reboot secondary`), or restore matching pre-upgrade config via `mgmt` OOB; (2) If Primary has already upgraded and traffic breaks, fail back via `diagnose sys ha reset-uptime` ONLY if an unaffected downgraded unit still holds the older build, otherwise execute dual-unit partition revert (`execute set-next-reboot`) + pre-upgrade config restore.'
      ],
      cliConfigs: [
        {
          title: 'FortiOS 7.4/7.6 Hardened FGCP HA Profile for Uninterruptible Upgrades',
          platform: 'FortiOS CLI (7.4.1+ / 7.6 · Active-Passive Cluster)',
          code: `config system ha
  set group-id 12
  set group-name "DC-CORE-FGCP"
  set mode a-p
  set password "<HA-CLUSTER-SECRET>"
  set hbdev "ha1" 50 "ha2" 50
  set hb-interval 2
  set hb-lost-threshold 6
  set upgrade-mode uninterruptible
  set session-pickup enable
  set session-pickup-connectionless enable
  set session-pickup-expectation enable
  set override disable
  set priority 200
  set monitor "lag-core" "wan1"
  set arps 5
  set arps-interval 8
  set ha-mgmt-status enable
  config ha-mgmt-interfaces
    edit 1
      set interface "mgmt"
      set gateway 10.250.10.1
    next
  end
end`
        },
        {
          title: 'Pre-Flight Sync Check, Staged Upgrade Commands & Post-Hop Validation / Abort',
          platform: 'FortiOS Operational CLI (7.4 / 7.6)',
          code: `# 1. Pre-flight verification BEFORE uploading firmware
get system ha status
diagnose sys ha checksum show
diagnose sys ha dump-by group
diagnose sys ha history read

# 2. Backup exact running state before Hop 1
execute backup config ftp fw-dc-pre76.conf 10.250.10.50 <user> <password>

# 3. Verify flash partitions on BOTH units before rebooting Secondary
diagnose sys flash list
execute ha manage 1 admin
# (On Secondary CLI:) diagnose sys flash list

# 4. Post-Secondary-Upgrade Check (before Primary upgrades or after full cycle)
diagnose debug config-error-log read
diagnose sys session stat
get router info bgp summary
diagnose vpn ike gateway list

# 5. Deterministic Partition Rollback (on OOB console/mgmt if new build breaks policy/ASIC)
diagnose sys flash list
execute set-next-reboot primary   # or secondary depending on prior working partition
execute reboot
# After reboot on N-1 partition, restore pre-upgrade backup:
# execute restore config ftp fw-dc-pre76.conf 10.250.10.50 <user> <password>`
        }
      ],
      expected: 'Simulated evidence: `get system ha status` confirms `Configuration Status: synchronized`, `HA Health Status: OK`, both `ha1`/`ha2` heartbeats `alive`, and `diagnose sys flash list` shows Boot Image `FGT-7.4.8` in primary and `FGT-7.6.4` staged cleanly. Following Secondary upgrade and Primary transfer, active TCP and UDP (`session-pickup-connectionless`) counts remain synchronized within 1–2 seconds.',
      troubleshooting: [
        {
          symptom: 'During an `uninterruptible` upgrade, Secondary finishes rebooting on 7.6.4, takes Primary role, and 40% of QUIC/VoIP/UDP sessions drop for 15 seconds while TCP flows recover.',
          causes: [
            '`session-pickup-connectionless` was left disabled (`disable` by default), so UDP/ICMP flows were never replicated to the Secondary prior to failover.',
            'Upstream switch LACP took several seconds to reconverge because Secondary port LACP PDUs were suspended until role promotion.',
            'Simulated evidence: `show system ha | grep session-pickup` returns only `set session-pickup enable` without `connectionless`.'
          ],
          resolution: [
            'Enable `set session-pickup-connectionless enable` before future maintenance windows (verify heartbeat link bandwidth headroom first).',
            'Ensure `lacp-ha-secondary enable` (default in modern FortiOS) and rapid GARP (`set arps 5`) are configured on aggregate trunks.'
          ]
        },
        {
          symptom: 'Primary upgrades Secondary, Secondary reboots into 7.6.4, but Primary refuses to fail over and stalls the cluster upgrade in mixed-version state.',
          causes: [
            'Secondary lost a monitored interface (`monitor "lag-core"`) or failed HA checksum sync due to a broken config conversion (`config-error-log`) on the new firmware.',
            'Simulated evidence: `diagnose sys ha dump-by vcluster` shows Secondary `vcluster 1` health weight lower than Primary due to down monitored port.'
          ],
          resolution: [
            'Connect directly to Secondary via its `ha-mgmt-interfaces` IP (`10.250.10.12`) and run `diagnose debug config-error-log read` and `get system interface physical`.',
            'Fix the port/LACP issue or abort by booting Secondary back to its N-1 flash partition (`execute set-next-reboot ...` + `execute reboot`) so cluster symmetry returns.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Fortinet recommend `override disable` during an FGCP uninterruptible upgrade, and which unit ends up as Primary when the maintenance completes?',
          a: 'Direct Answer: With `override disable`, HA Uptime outranks Priority, ensuring the cluster upgrades with only ONE role failover instead of two.\n\nMechanics & Example: Secondary (FW-B) upgrades first and reboots (uptime resets to 0). When FW-B rejoins healthy, FW-A hands over Primary to FW-B (Failover #1) and FW-A reboots to upgrade. When FW-A returns, FW-B has >5 minutes more HA uptime, so because `override` is disabled, FW-A stays Secondary and avoids a second disruptive preemption.\n\nCommon Mistake: Enabling `override enable` globally, triggering a second failover minutes later when FW-A finishes booting—often before BGP/IPsec or dynamic routes have stabilized.\n\nScoring Criteria: Traces the exact 1-failover sequence, explains the 5-minute HA uptime window, and identifies `diagnose sys ha reset-uptime` if an intentional manual failback is needed later.',
          difficulty: 'Principal'
        },
        {
          q: 'You have an encrypted backup from FortiOS 7.4.8 and an HA pair running 7.6.4 that hit a severe bug. Can you simply upload the 7.4.8 config onto 7.6.4, and how does `ha-mgmt-interfaces` save you during partition rollback?',
          a: 'Direct Answer: Never restore a 7.4.8 config file directly onto a 7.6.4 image—CLI schema changes will fail parsing. Always boot the matching N-1 flash partition (`execute set-next-reboot`) first, then restore the matching 7.4.8 backup.\n\nMechanics & Example: Because `ha-mgmt-status enable` gives each unit an independent management IP (`10.250.10.11` / `.12`), you can isolate, inspect `diagnose sys flash list`, switch boot partitions, and restore configs on each member out-of-band even while HA heartbeats are broken by a version mismatch.\n\nCommon Mistake: Restoring an old config backup before downgrading the firmware partition, corrupting interfaces and firewall policies.\n\nScoring Criteria: Enforces firmware-partition-first downgrade rule, matching backup version rule, and out-of-band per-node recovery.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Rehearse Uninterruptible FGCP Upgrade Readiness & Partition Rollback',
        objectives: [
          'Configure `upgrade-mode uninterruptible`, `ha-mgmt-interfaces`, and `session-pickup-connectionless`.',
          'Audit flash partitions, HA checksums, and `diagnose sys ha dump-by group` pre-flight.',
          'Simulate a Secondary post-reboot port failure and execute OOB partition revert.'
        ],
        steps: [
          'Configure `FW-DC-A` (Priority 200) and `FW-DC-B` (Priority 100) with `ha1`/`ha2` heartbeats and `mgmt` OOB IPs `10.250.10.11` / `.12`.',
          'Verify `get system ha status` reports `synchronized` and record `diagnose sys flash list` on both units via `execute ha manage`.',
          'Enable `session-pickup-connectionless` and generate a stateful UDP test stream across the cluster.',
          'Failure injection: Simulate a broken monitored link on `FW-DC-B` (`port2` down) to observe why Primary refuses to cede ownership, inspect `diagnose sys ha dump-by vcluster`, and practice `execute set-next-reboot` partition selection.'
        ]
      },
      references: [
        { label: 'FortiOS 7.6.0 High Availability Administration Guide', url: 'https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/955245/high-availability' },
        { label: 'FortiOS 7.4.0 Upgrading FortiGates in an HA Cluster', url: 'https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/247944/upgrading-fortigates-in-an-ha-cluster' },
        { label: 'FortiOS 7.4.10 Session Pickup Guide', url: 'https://docs.fortinet.com/document/fortigate/7.4.10/administration-guide/955521/session-pickup' },
        { label: 'FortiOS 7.6.4 Out-of-Band Management with Reserved Interfaces', url: 'https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/313152/out-of-band-management-with-reserved-management-interfaces' }
      ]
    }
  );

  // ===========================================================================
  // TOPIC 5: forti-b3-fgcp-splitbrain-debug
  // ===========================================================================
  addTopic(
    CAT_HA_MGMT,
    SUB_HA_OPERATIONS,
    {
      id: 'forti-b3-fgcp-splitbrain-debug',
      title: 'FGCP Split-Brain Triage: Heartbeat Loss, Override Flapping, Virtual-MAC Storms & `dump-by` Debug',
      level: 'Principal',
      studyTime: '60 min',
      tags: ['FGCP', 'Split-Brain', 'Virtual MAC', 'Override Flapping', 'diagnose sys ha dump-by', 'GARP'],
      reviewDate: '2026-12-17',
      designBrief: 'Diagnose and contain an active-active split-brain FGCP cluster where both nodes assume Primary, triggering duplicate Virtual MAC flapping across upstream switches.',
      overview: 'FGCP split-brain occurs when heartbeat links (`hbdev`) fail or drop below `hb-lost-threshold` while both FortiGate appliances remain powered on and connected to production networks. Both units independently elect themselves Primary (`work` state) and advertise identical FGCP Virtual MACs (`00:09:0f:09:xx:yy`) via Gratuitous ARP, causing severe L2 MAC flapping, asymmetric TCP drops, and duplicate IPsec/BGP peering resets. Equally insidious is "override flapping", where `override enable` combined with an intermittently flapping monitored port causes continuous Primary ping-pong.',
      keyConcepts: [
        {
          term: 'FGCP Virtual MAC Collision (`00:09:0f:09:<group>:<vcluster>`)',
          detail: 'In FGCP, the Virtual MAC encodes the cluster `group-id` and interface index. Two clusters sharing the same `group-id` in the same L2 broadcast domain—or a split-brain cluster where both nodes claim Primary—flood identical source MACs from two distinct switch ports, saturating switch CAM/MAC-move logs.'
        },
        {
          term: 'Heartbeat Sensitivity (`hb-interval` & `hb-lost-threshold`)',
          detail: 'Default `hb-interval` is 2 (200ms) and `hb-lost-threshold` is 6 (~1.2s). Routing heartbeats over congested production trunks or a single shared patch panel risks false split-brain during micro-bursts. Always use >=2 physically diverse dedicated cables (or a separate `hbdev-second-fail` backup path over an isolated VLAN).'
        },
        {
          term: 'Override + Link-Monitor Oscillation ("Flapping Primary")',
          detail: 'When `override enable` is paired with `monitor` on an unstable WAN optic, each flap triggers immediate preemption; when `pingserver-monitor-interface` or `ha-direct` fails repeatedly, `set pingserver-flip-timeout` (default 60s–1800s) prevents rapid continuous re-election.'
        },
        {
          term: '`diagnose sys ha dump-by` Forensics',
          detail: '`diagnose sys ha dump-by group` reveals each member’s serial, live `override`, `priority`, `ha_uptime`, `mondev` weight, and `hb_packet_rx/tx` counters; `diagnose sys ha dump-by vcluster` isolates why a member lost election or failed to receive peer heartbeats.'
        }
      ],
      architectureDetails: [
        'Topology & Addressing: Dual FortiGate 600F units (`FW-A`, `FW-B`, `group-id 24`) bridged into upstream redundant Core Switches (`SW-CORE-1`/`SW-CORE-2` MLAG/vPC). Inside VLAN 100 (`10.100.0.1/24`), outside VLAN 200 (`198.51.100.1/29`), OOB management `10.250.10.11` / `.12`, heartbeats `ha1`/`ha2` (UDP/Ethernet `0x8890` / `0x8893` over dedicated fiber/DAC).',
        'GUI & CLI Inspection Surfaces: On BOTH nodes via independent `ha-mgmt-interfaces`, run `get system ha status`, `diagnose sys ha dump-by group`, `diagnose sys ha dump-by vcluster`, `diagnose sys ha history read`, and `diagnose hardware nic ha1` (checks SFP RX/TX errors and CRC drops on heartbeat links).',
        'L2 Switch & Multiple-Cluster Trap: If two separate FGCP clusters (`PROD` and `DMZ`) plug into the same flat switch VLAN with default `group-id 0`, both derive identical Virtual MACs (`00:09:0f:09:00:xx`), creating a phantom split-brain even with healthy heartbeats. Always enforce unique `group-id` per cluster (`1–255`, or `vcluster` distinct IDs).',
        'Preconditions & Operational Risk Warning: NEVER pull cables blindly from both nodes or reboot the active node before verifying via OOB `mgmt` which unit actually holds live BGP/IPsec/ARP stability and clean `ha1`/`ha2` counters. Issuing `diagnose sys ha reset-uptime` on an unstable cluster during active split-brain accelerates MAC storms.',
        'Deterministic Containment & Rollback Procedure: (1) Confirm dual-Primary split-brain via OOB on both nodes (`get system ha status` shows both claiming `Primary`) and switch `show mac address-table` flapping; (2) Immediately quarantine the degraded Secondary (`FW-B`) by shutting down its production/aggregate data ports via OOB CLI (`config system interface -> set status down`) OR powering down `FW-B` cleanly, leaving `FW-A` sole Primary; (3) Repair/replace failed `ha1`/`ha2` link and verify `hb_rx` increments before re-enabling `FW-B` ports; (4) Confirm zero CAM moves on Core switches.'
      ],
      cliConfigs: [
        {
          title: 'Split-Brain Prevention: Dual Diverse Heartbeats, Unique Group-ID & Flip-Timeout',
          platform: 'FortiOS CLI (7.4 / 7.6 · `config system ha`)',
          code: `config system ha
  # Unique group-id prevents Virtual MAC collision with adjacent clusters in same L2 domain
  set group-id 24
  set group-name "EDGE-CLUSTER-24"
  set mode a-p
  set password "<HA-SECRET>"
  # Primary + Secondary dedicated heartbeat links (equal priority, physically diverse paths)
  set hbdev "ha1" 50 "ha2" 50
  # Protect against micro-burst false split-brain (300ms x 10 = 3.0s tolerance)
  set hb-interval 3
  set hb-lost-threshold 10
  # Prevent continuous failback oscillation on flapping WAN/link-monitor
  set override disable
  set pingserver-flip-timeout 300
  set monitor "port1" "port2"
  set ha-mgmt-status enable
  config ha-mgmt-interfaces
    edit 1
      set interface "mgmt"
      set gateway 10.250.10.1
    next
  end
end`
        },
        {
          title: 'OOB Split-Brain Triage, `dump-by` Diagnostics & Deterministic Node Quarantine',
          platform: 'FortiOS Operational CLI (Execute via `ha-mgmt-interfaces` OOB IP)',
          code: `# 1. Run on BOTH FW-A (10.250.10.11) and FW-B (10.250.10.12) independently
get system ha status
diagnose sys ha dump-by group
diagnose sys ha dump-by vcluster
diagnose sys ha history read

# 2. Inspect physical & packet-level heartbeat health
diagnose hardware deviceinfo nic ha1
diagnose hardware deviceinfo nic ha2
diagnose sniffer packet ha1 "ether proto 0x8890 or ether proto 0x8893" 4 10 l

# 3. Verify Virtual MAC assignment (check for duplicate group-id collisions)
diagnose hardware deviceinfo nic port1 | grep -i -E "Current_HWaddr|Permanent_HWaddr"

# 4. Containment: Isolate degraded Secondary (FW-B) data interfaces via OOB CLI
config system interface
  edit "port1"
    set status down
  next
  edit "port2"
    set status down
  next
end

# 5. Deterministic Recovery (ONLY after ha1/ha2 physical links pass clean RX/TX check)
config system interface
  edit "port1"
    set status up
  next
  edit "port2"
    set status up
  next
end
# Confirm FW-B rejoins as Secondary: get system ha status`
        }
      ],
      expected: 'Simulated evidence: Before containment, `diagnose sys ha dump-by group` on FW-A lists only `FW-A` (`seq=0, state=work`) while FW-B lists only `FW-B` (`seq=0, state=work`) with `hb1 rx_err` incrementing. After isolating FW-B data ports and replacing the faulted `ha1` transceiver, both nodes show `FW-A (work)` and `FW-B (standby)` in `dump-by group` and identical `00:09:0f:09:18:xx` Virtual MAC stability on Core switches.',
      troubleshooting: [
        {
          symptom: 'Core switches log continuous `%MAC_MOVE` flaps for `00:09:0f:09:00:01` every 500ms, yet `get system ha status` on Cluster 1 reports BOTH members healthy and synchronized!',
          causes: [
            'A second independent FGCP cluster (e.g., DMZ firewall pair) was provisioned in the same switch VLAN/L2 fabric using the same `group-id 0`, generating an identical Virtual MAC `00:09:0f:09:00:xx`.',
            'Simulated evidence: `diagnose hardware deviceinfo nic port1` on both clusters displays identical `Current_HWaddr 00:09:0f:09:00:01`.'
          ],
          resolution: [
            'Assign a unique `set group-id` (e.g., `24` vs `25`) to each cluster in the shared L2 domain during a brief maintenance window (note: changing `group-id` changes the Virtual MAC and triggers GARP).'
          ]
        },
        {
          symptom: 'BGP and HTTPS traffic drop every 90 seconds as Primary role bounces endlessly between FW-A and FW-B.',
          causes: [
            '`override enable` is configured alongside an intermittently bouncing `monitor` port or `pingserver-monitor-interface` with low `pingserver-flip-timeout`.',
            'Simulated evidence: `diagnose sys ha history read` logs alternating `HA state change: standby -> work` and `work -> standby` entries every 90 seconds.'
          ],
          resolution: [
            'Set `set override disable` under `config system ha` (or raise `pingserver-flip-timeout` to `600`+) and resolve the flaky physical optic or link-monitor target before re-arming.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'If both FortiGates in an FGCP cluster show `Primary (work)` simultaneously, why is checking SNMP/HTTPS on the production VIP useless, and what is your exact 3-step containment sequence?',
          a: 'Direct Answer: When both units claim Primary, the shared VIP Virtual MAC flaps between switch ports, so management over the VIP randomly hits one node or drops entirely; you must triage via independent `ha-mgmt-interfaces` OOB IPs.\n\nContainment Sequence: 1) SSH via OOB IPs to both units and compare `get system ha status`, `diagnose sys ha dump-by group`, and `diagnose hardware deviceinfo nic ha1/ha2`; 2) Determine which unit has intact upstream links/BGP/sessions, then cleanly disable production data interfaces (or shut down) the degraded node via OOB to stop MAC flapping immediately; 3) Repair the broken `hbdev` path (check SFP/VLAN trunking for EtherType `0x8890`/`0x8893`), restore the quarantined node, and verify single-Primary sync.\n\nCommon Mistake: Rebooting the node you happened to reach over the VIP, which often kills the healthier unit or triggers a dual-failover storm.\n\nScoring Criteria: Mandates OOB per-node inspection, explains Virtual MAC CAM collision, and gives deterministic non-destructive containment.',
          difficulty: 'Principal'
        },
        {
          q: 'What does `diagnose sys ha dump-by group` reveal that `get system ha status` summarizes away, and why can two healthy clusters still cause a Virtual MAC flap?',
          a: 'Direct Answer: `diagnose sys ha dump-by group` exposes exact per-member tie-breaker weights (`mondev`, `ha_uptime`, `priority`, `serial`, `override` flag) and raw heartbeat sequence state, whereas `get system ha status` gives only high-level health. Two healthy clusters flap Virtual MACs if they share the same `group-id` in the same Layer-2 broadcast domain.\n\nMechanics & Example: FGCP encodes `group-id` into Virtual MAC `00:09:0f:09:<group-hex>:<intf>`. Assigning `group-id 24` to Cluster A and `group-id 25` to Cluster B guarantees globally distinct L2 Virtual MACs even on shared ISP or DMZ switches.\n\nCommon Mistake: Leaving `group-id 0` on multiple pairs plugged into the same carrier/DMZ switch.\n\nScoring Criteria: Explains `dump-by group` internal tie-breakers and `00:09:0f:09` Virtual MAC derivation from `group-id`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Reproduce Heartbeat Split-Brain, Inspect `dump-by` & Quarantine Safely',
        objectives: [
          'Inspect Virtual MAC assignment (`00:09:0f:09:<group-id>`) and `diagnose sys ha dump-by` outputs.',
          'Simulate heartbeat isolation without disrupting OOB management (`ha-mgmt-interfaces`).',
          'Execute deterministic node containment and verify clean re-election recovery.'
        ],
        steps: [
          'Configure `FW-A` and `FW-B` with `group-id 24`, `hbdev "ha1" 50 "ha2" 50`, and `mgmt` OOB interfaces `10.250.10.11` / `.12`.',
          'Capture baseline `diagnose sys ha dump-by group` and `diagnose hardware deviceinfo nic port1` Virtual MACs.',
          'Failure injection: Disconnect both `ha1` and `ha2` in the isolated lab while keeping `mgmt` up; observe both units enter `work` state in `dump-by group` and verify `diagnose sniffer packet ha1` goes silent.',
          'Quarantine `FW-B` data ports via OOB CLI, restore `ha1`/`ha2`, verify RX/TX frames on `0x8890`/`0x8893`, re-enable `FW-B` ports, and confirm `FW-B` settles cleanly into `standby`.'
        ]
      },
      references: [
        { label: 'FortiOS 7.6.4 CLI Reference: config system ha', url: 'https://docs.fortinet.com/document/fortigate/7.6.4/cli-reference/857448677/config-system-ha' },
        { label: 'FortiOS 7.6.4 HA Primary Unit Selection Criteria', url: 'https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/996846/ha-primary-unit-selection-criteria' },
        { label: 'FortiOS HA Best Practices Guide', url: 'https://docs.fortinet.com/document/fortigate/latest/administration-guide/593267/best-practices' }
      ]
    }
  );

  // ===========================================================================
  // TOPIC 6: forti-b3-fgsp-vs-virtual-clustering
  // ===========================================================================
  addTopic(
    CAT_HA_MGMT,
    SUB_HA_OPERATIONS,
    {
      id: 'forti-b3-fgsp-vs-virtual-clustering',
      title: 'FGSP Session Sync Across Routed DCs vs Virtual Clustering Multi-VDOM Load Sharing',
      level: 'Architect',
      studyTime: '75 min',
      tags: ['FGSP', 'Virtual Clustering', 'vcluster', 'Multi-VDOM', 'Asymmetric Routing', 'L7 Inspection', 'ECMP'],
      reviewDate: '2026-12-17',
      designBrief: 'Select between FGSP Layer-3 session synchronization across independent firewalls/DCs and FGCP Virtual Clustering per-VDOM load sharing while avoiding L7 proxy/NAT asymmetric traps.',
      overview: 'Organizations scaling beyond a single Active-Passive box often confuse Active-Active FGCP, Virtual Clustering (`vcluster`), and FortiGate Session Life Support Protocol (FGSP). Virtual Clustering splits multi-VDOM workloads across two FGCP cluster members (`vcluster 1` Primary on FW-A, `vcluster 2` Primary on FW-B) sharing heartbeat/sync inside one L2/rack domain. By contrast, FGSP synchronizes session tables over IP/UDP (`UDP/708`) between up to 16 completely standalone FortiGates (or FGCP clusters) situated across L3-routed fabrics or separate Data Centers behind ECMP/BGP load balancers—requiring strict awareness of NAT pools, L7 WAD inspection, and asymmetric return handling.',
      keyConcepts: [
        {
          term: 'FGCP Virtual Clustering (`config vcluster`)',
          detail: 'Requires Multi-VDOM mode (`set vdom-mode multi-vdom`). Defines two virtual clusters (`vcluster 1` and `vcluster 2`) with opposing priorities so FW-A acts as Primary for Production VDOMs while FW-B acts as Primary for DMZ/Partner VDOMs. Note: `vcluster-id 1` always handles `root` and cluster management.'
        },
        {
          term: 'FGSP (`config system cluster-sync`) Architecture',
          detail: 'FGSP has NO Primary election, NO config sync (manage via FortiManager/Ansible!), and NO Virtual MACs. Standalone peers (or dual FGCP pairs in DC1 and DC2) sync TCP/UDP/NAT/expectation sessions via `peerip` (`UDP/708`) so if ECMP or BGP shifts asymmetric return packets to Peer B, Peer B forwards the established flow without dropping it.'
        },
        {
          term: 'Asymmetric L7 Inspection & Proxy Traps in FGSP',
          detail: 'Synced FGSP sessions work seamlessly for stateful L4 forwarding and NPU fastpath, but **Proxy-based inspection (`wad`)**, **Deep SSL Inspection**, and **NAT port overlap** break on asymmetric split paths because TLS session state and `wad` TCP termination buffers live on Peer A. Enable `session-sync-filter` carefully and avoid `wad` proxy or overlapping SNAT pools on asymmetric FGSP links.'
        },
        {
          term: 'Inter-VDOM Link Trap in Virtual Clustering',
          detail: 'If `VDOM-PROD` (`vcluster 1` on FW-A) sends traffic across a `vdom-link` to `VDOM-DMZ` (`vcluster 2` on FW-B), packets cross the FGCP HA backplane/fabric between FW-A and FW-B on every packet, adding latency and consuming heartbeat fabric bandwidth—keep tightly coupled VDOMs in the same `vcluster`!'
        }
      ],
      architectureDetails: [
        'Topology & Addressing: Option A (Single-DC Multi-VDOM Virtual Cluster): FW-A (`priority 200` in `vcluster 1` owning `root`/`PROD-VDOM`, `priority 100` in `vcluster 2`) and FW-B (`priority 100` in `vcluster 1`, `priority 200` in `vcluster 2` owning `PARTNER-VDOM`). Option B (Dual-DC Routed ECMP FGSP): `FW-DC1` (`10.254.1.1/30`) and `FW-DC2` (`10.254.1.2/30`) exchange BGP ECMP prefixes (`10.40.0.0/16`) and sync sessions over dedicated `sync-l3` (`UDP/708`, RTT <10 ms) with distinct SNAT pools (`198.51.100.64/27` on DC1 vs `.96/27` on DC2).',
        'GUI & CLI Inspection Surfaces: For Virtual Clustering, run `get system ha status`, `diagnose sys ha dump-by vcluster`, and `config global -> config system ha -> config vcluster`. For FGSP, inspect `show system cluster-sync`, `diagnose sys cluster-sync list`, and `diagnose sys session list` (check `synced` flag).',
        'Dedicated FGSP Sync Link & `standalone-config-sync`: While FGSP does not enforce FGCP config sync, FortiOS supports optional `set standalone-config-sync enable` (with `group-id` + `hbdev` or L3 `cluster-sync`)—for production multi-DC FGSP, FortiManager shared Policy Packages remain cleaner because `standalone-config-sync` requires identical port/interface naming across sites.',
        'Preconditions & Operational Risk Warning: Never size either FGSP peers or Virtual Clustering members for only 50% capacity—a single unit failure moves 100% of VDOMs or ECMP flows onto the surviving unit. Never assign overlapping SNAT IP pools across FGSP peers unless `nat-source-vip` / deterministic port partitioning prevents return traffic from landing on the wrong peer.',
        'Deterministic Rollback Procedure: (1) In Virtual Clustering, if `vcluster 2` on FW-B shows CPU/vdom-link saturation, raise `FW-A` priority in `vcluster 2` (`set priority 250`) or consolidate both VDOMs into `vcluster 1` cleanly; (2) In FGSP, if asymmetric L7 inspection drops flows across DC1/DC2, withdraw ECMP or add BGP `AS-PATH` prepend / `MED` preference on DC2 to force symmetric transit through DC1 while disabling `sync-l3` only after traffic stabilizes.'
      ],
      cliConfigs: [
        {
          title: 'FGCP Virtual Clustering (`vcluster 1` + `vcluster 2`) vs FGSP L3 Session Sync (`cluster-sync`)',
          platform: 'FortiOS CLI (7.4 / 7.6 · Global Context)',
          code: `# --- PATTERN A: FGCP Virtual Clustering (Multi-VDOM Load Sharing) ---
config global
  config system ha
    set group-id 30
    set mode a-p
    set hbdev "ha1" 50 "ha2" 50
    set session-pickup enable
    set vcluster-status enable
    config vcluster
      edit 1
        set override disable
        set priority 200          # FW-A prefers Primary for root & PROD-VDOM
        set monitor "port1"
        set vdom "root" "PROD-VDOM"
      next
      edit 2
        set override disable
        set priority 100          # FW-B set to priority 200 to own PARTNER-VDOM
        set monitor "port2"
        set vdom "PARTNER-VDOM"
      next
    end
  end
end

# --- PATTERN B: FGSP L3 Session Sync across Routed DCs (on FW-DC1) ---
config system standalone-cluster
  set standalone-group-id 41
  set group-member-id 1
  config cluster-peer
    edit 1
      set peerip 10.254.1.2
      set syncvd "root"
      set peertype any
      set ipsec-tunnel-sync enable
      set session-sync-filter
    next
  end
end
# Note: Ensure L3 route & Local-In policy allow UDP/708 + TCP/708 between 10.254.1.1 & 10.254.1.2`
        },
        {
          title: 'Verify Virtual Cluster Ownership, FGSP Synced Sessions & Rollback Controls',
          platform: 'FortiOS Operational CLI (7.4 / 7.6)',
          code: `# 1. Virtual Clustering Checks
get system ha status
diagnose sys ha dump-by vcluster
diagnose sys ha checksum show

# 2. FGSP Session Sync & Peer Reachability Checks
diagnose sys cluster-sync list
diagnose sys session filter dst 10.40.10.50
diagnose sys session list    # Look for 'sync' / 'synced' state flag on peer B
diagnose sniffer packet sync-l3 "port 708" 4 10 l

# 3. Deterministic Rollback (Virtual Clustering -> Consolidate both VDOMs onto vcluster 1)
config global
  config system ha
    config vcluster
      edit 1
        set vdom "root" "PROD-VDOM" "PARTNER-VDOM"
      next
      delete 2
    end
  end
end`
        }
      ],
      expected: 'Simulated evidence: `diagnose sys ha dump-by vcluster` confirms `vcluster 1` (`PROD-VDOM`) active on FW-A and `vcluster 2` (`PARTNER-VDOM`) active on FW-B. On the FGSP lab, `diagnose sys cluster-sync list` reports `peer 10.254.1.2 UP` with incrementing `sync_tx`/`sync_rx`, and `diagnose sys session list` on `FW-DC2` displays the `synced` TCP flow from `FW-DC1` ready for asymmetric return.',
      comparisonTable: {
        title: 'FortiGate Clustering & Scaling Models Compared',
        headers: ['Feature / Constraint', 'FGCP Active-Passive', 'FGCP Virtual Clustering', 'FGSP (L3 Session Sync)'],
        rows: [
          ['Primary / Routing Ownership', 'Single Primary forwards all VDOMs', 'Split per VDOM (`vcluster 1` vs `2`)', 'Active/Active ECMP via BGP/SLB'],
          ['L2 Dependency / Geographic Span', 'Same L2 domain / DC rack', 'Same L2 domain / DC rack', 'Layer-3 routed across racks or DCs'],
          ['Config Synchronization', 'Built-in FGCP checksum sync', 'Built-in FGCP checksum sync', 'External (FortiManager / IaC recommended)'],
          ['Asymmetric L7 Proxy / Deep SSL', 'N/A (Single Primary handles both legs)', 'Safe if coupled VDOMs share vcluster', 'Fails on asymmetric L7 `wad`/TLS; use L4/Flow']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Two Data Center firewalls configured with FGSP session sync (`UDP/708`) drop asymmetric HTTPS flows whenever Deep SSL Inspection or Proxy Web Filter is enabled.',
          causes: [
            'FGSP synchronizes L4 session tuples, NAT bindings, and IPsec SAs—it cannot replicate live user-space `wad` TCP proxy buffers or TLS handshake state keys between DC1 and DC2.',
            'Simulated evidence: `diagnose debug flow` on DC2 prints `reverse path / proxy state missing, drop` when server SYN-ACK or HTTP payload arrives asymmetrically at DC2.'
          ],
          resolution: [
            'Eliminate asymmetric L7 paths: enforce symmetric BGP routing (AS-path/community affinity per flow) or restrict FGSP asymmetric segments to stateless/L4 flow-only rules without `wad` proxy or Deep SSL inspection.'
          ]
        },
        {
          symptom: 'After enabling Virtual Clustering across `PROD-VDOM` (vcluster 1) and `DMZ-VDOM` (vcluster 2), throughput over the inter-VDOM link halves and heartbeat link utilization spikes to 80%.',
          causes: [
            'Traffic entering `DMZ-VDOM` on FW-B traverses `vdom-link` into `PROD-VDOM` on FW-A across the HA chassis fabric/heartbeat interconnect on every packet.',
            'Simulated evidence: `diagnose hardware deviceinfo nic ha1` shows high TX/RX saturation correlating with `vdom-link` traffic volume.'
          ],
          resolution: [
            'Place tightly coupled VDOMs that communicate over `vdom-link` inside the same `vcluster`, reserving `vcluster 2` strictly for isolated tenants that exit independently.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does FGSP break when paired with Proxy-based UTM or Deep SSL Inspection under asymmetric routing, and how do you architect dual-DC active-active FortiGates safely?',
          a: 'Direct Answer: FGSP syncs Layer-4 session state and NAT tuples over UDP/708, not user-space `wad` proxy TCP buffers or dynamic TLS MitM session keys—so if a Deep-Inspected flow crosses DC1 outbound and returns via DC2, DC2 cannot decrypt or reassemble the stream.\n\nArchitectural Fix: Use BGP `local-preference` / `MED` + distinct SNAT pools (`198.51.100.64/27` at DC1, `.96/27` at DC2) for outbound internet so replies return symmetrically to the originating DC, while reserving FGSP asymmetric sync strictly for L4 internal East-West transit (or pair each DC with local FGCP HA + FortiManager config consistency).\n\nCommon Mistake: Sharing one SNAT IP pool across two FGSP DCs behind ECMP with Deep SSL enabled.\n\nScoring Criteria: Explains L4 session sync vs L7 TLS/WAD state limits, identifies distinct SNAT pools for internet symmetry, and pairs FGSP with FortiManager.',
          difficulty: 'Architect'
        },
        {
          q: 'When should you choose FGCP Virtual Clustering instead of Active-Active FGCP mode?',
          a: 'Direct Answer: Choose Virtual Clustering when you run multiple independent VDOMs and want deterministic control over which physical box forwards each VDOM, whereas Active-Active FGCP keeps all routing on one Primary and only offloads L7 UTM CPU work to the Secondary.\n\nMechanics & Example: In Virtual Clustering (`vcluster 1` owning `root` + `PROD`, `vcluster 2` owning `PARTNER`), both units actively route and NP7-offload their respective VDOMs at line rate. However, avoid splitting two VDOMs connected by high-rate `vdom-link` across different vclusters, and size both boxes to survive 100% load.\n\nCommon Mistake: Assuming Virtual Clustering doubles aggregate survival capacity beyond a single chassis.\n\nScoring Criteria: Contrasts A/A UTM CPU offload vs Virtual Clustering per-VDOM NPU routing, cites `vdom-link` backplane hairpins, and enforces N+1 sizing.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Compare Virtual Clustering Ownership & FGSP L3 Session Sync',
        objectives: [
          'Configure `vcluster 1` and `vcluster 2` priorities across two VDOMs and inspect `diagnose sys ha dump-by vcluster`.',
          'Configure FGSP `cluster-peer` over an L3 `/30` interconnect and verify `synced` flag in `diagnose sys session list`.',
          'Demonstrate distinct SNAT pool symmetry vs overlapping SNAT failure.'
        ],
        steps: [
          'In Multi-VDOM lab pair, assign `root` + `PROD-VDOM` to `vcluster 1` (FW-A priority 200) and `PARTNER-VDOM` to `vcluster 2` (FW-B priority 200).',
          'Verify `diagnose sys ha dump-by vcluster` confirms split active ownership.',
          'On standalone FGSP pair (`10.254.1.1` / `.2`), configure `cluster-peer` and verify UDP/708 session synchronization (`diagnose sys cluster-sync list`).',
          'Failure injection: Enable Deep SSL Inspection on an asymmetric FGSP test flow to observe drop behavior, then execute deterministic rollback by pinning symmetric DC preference via distinct SNAT pools.'
        ]
      },
      references: [
        { label: 'FortiOS 7.4.2 FGSP Session Synchronization Guide', url: 'https://docs.fortinet.com/document/fortigate/7.4.2/administration-guide/668583/fgsp' },
        { label: 'FortiOS 7.6.0 High Availability Administration Guide', url: 'https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/955245/high-availability' },
        { label: 'FortiOS 7.6.2 VDOM Overview', url: 'https://docs.fortinet.com/document/fortigate/7.6.2/administration-guide/597696/vdom-overview' }
      ]
    }
  );

  // ===========================================================================
  // TOPIC 7: forti-b3-sdwan-active-passive-sla
  // ===========================================================================
  addTopic(
    CAT_SDWAN_VPN,
    SUB_SDWAN_OPS,
    {
      id: 'forti-b3-sdwan-active-passive-sla',
      title: 'SD-WAN Performance SLA Engineering: Active vs Passive Probes, Hysteresis, `sla-fail-log-period` & `preserve-session-route`',
      level: 'Principal',
      studyTime: '60 min',
      tags: ['SD-WAN', 'Performance SLA', 'Passive Probe', 'Hysteresis', 'sla-fail-log-period', 'preserve-session-route'],
      reviewDate: '2026-12-17',
      designBrief: 'Eliminate SD-WAN failover oscillation and silent stale TCP stickiness by tuning active/passive SLA probes, fail/recovery thresholds, SLA event logging, and `preserve-session-route`.',
      overview: 'SD-WAN outages rarely come from completely dead circuits; they stem from chronic ISP brownouts where latency or packet loss hovers right near SLA thresholds, causing continuous path flapping, or from stale TCP sessions refusing to move off a degraded ISP. Mastering FortiOS Performance SLA mechanics—specifically Active vs Passive vs Prefer-Passive probing, asymmetric `failtime` vs `recoverytime` hysteresis, `sla-fail-log-period` telemetry for FortiAnalyzer, and interface-level `preserve-session-route` behavior—gives engineers deterministic control over both new and active sessions.',
      keyConcepts: [
        {
          term: 'Active vs Passive vs Prefer-Passive Probes (`probe-type` / `detect-mode`)',
          detail: 'Active mode sends synthetic ICMP/HTTP/DNS/TWAMP probes continuously. Passive mode (`detect-mode passive`) inspects real TCP traffic SYN/SYN-ACK RTT and retransmissions with zero synthetic probe traffic (requiring `set passive-wan-health-measurement enable` on firewall policy!). Prefer-Passive uses passive metrics while traffic flows and falls back to active probes during idle periods.'
        },
        {
          term: 'Asymmetric Failover Hysteresis (`interval`, `failtime`, `recoverytime`)',
          detail: 'Setting `interval 500` ms, `failtime 4` (fail in 2.0s), and `recoverytime 12` (require 6.0s of clean probes before restoring) prevents rapid flap oscillation on jittery broadband links. Also tune `sla-fail-log-period 30` and `sla-pass-log-period 300` so FortiAnalyzer captures sustained SLA breaches without flooding disk.'
        },
        {
          term: '`preserve-session-route` vs Dirty Session Re-Evaluation',
          detail: 'By default (`preserve-session-route disable`), when an SD-WAN member fails SLA or route priority shifts, FortiGate marks matching active sessions dirty and re-evaluates forwarding (killing broken flows or shifting non-NATed IPsec overlays cleanly). Enabling `preserve-session-route enable` on a WAN interface pins existing NAT sessions to that ISP as long as a valid route exists, preventing mid-call IP changes while blocking failback until sessions close.'
        },
        {
          term: 'Hold-Down & `tie-break` Determinism',
          detail: 'In SD-WAN rules (`config service`), `set tie-break cfg` preserves configured `priority-members` order whereas `fib-best-match` defers to dynamic BGP/OSPF route selection (essential on overlay zones). Pair with `set hold-down-time` so a freshly recovered member stabilizes before accepting flows.'
        }
      ],
      architectureDetails: [
        'Topology & Addressing: Branch FortiGate `BR-04` (`10.40.10.0/24` LAN) connects to `ISP1` Fiber (`wan1`, `198.51.100.2/30`, primary cost 10) and `ISP2` LTE/Broadband (`wan2`, `203.0.113.2/30`, metered cost 50). Performance SLA `SLA-SAAS-PROBE` tests `192.0.2.10` (synthetic regional probe responder) using `http` or `twamp` (`latency 80ms`, `jitter 20ms`, `packetloss 2%`) alongside `prefer-passive` measurement on `POLICY-CORP-OUT`.',
        'GUI & CLI Inspection Surfaces: View real-time SLA metrics under `Network > SD-WAN > Performance SLAs` and CLI `diagnose sys sdwan health-check`, `diagnose sys sdwan sla-log SLA-SAAS-PROBE` (10-minute volatile RAM log), `diagnose sys sdwan service4`, and `diagnose sys session list` (check `dirty` / `may_dirty` / interface index).',
        'SNAT Caveat on `preserve-session-route`: If a long-lived TLS backup session uses `wan1` SNAT (`198.51.100.2`) and `wan1` merely degrades (not link-down), disabling `preserve-session-route` forces the session onto `wan2` (`203.0.113.2`)—which resets the TCP connection at the remote SaaS server because the public source IP changed! For NATed internet links, `preserve-session-route enable` (or explicit `snat-hairpin` / `kill-session` on SLA fail) avoids half-dead silent sockets; for private un-NATed overlays, `disable` lets sessions shift seamlessly.',
        'Preconditions & Operational Risk Warning: Passive SLA measurement only sees TCP flows matching firewall policies with `set passive-wan-health-measurement enable` AND NO NP7 full offload blocking passive stats—verify supported hardware/build notes before relying on `passive` alone for UDP-heavy voice links. Never set `sla-fail-log-period 1` on 500 branches or FortiAnalyzer log ingestion will spike massively.',
        'Deterministic Rollback Procedure: (1) If aggressive `failtime` causes WAN flapping, immediately raise `recoverytime` (e.g., to `20`) and `hold-down-time 30` on the SD-WAN rule; (2) If `preserve-session-route enable` leaves stale SaaS sessions stuck on a brownout circuit, unset it (`set preserve-session-route disable` on `wan1`) or clear only affected destination sessions (`diagnose sys session filter dst ...` -> `diagnose sys session clear`); (3) Confirm `diagnose sys sdwan service4` reflects expected priority member.'
      ],
      cliConfigs: [
        {
          title: 'SD-WAN Performance SLA Hysteresis, SLA Log Periods & Interface Route Stickiness',
          platform: 'FortiOS CLI (7.4.4+ / 7.6 · `config system sdwan`)',
          code: `config system interface
  edit "wan1"
    # Keep active NATed TCP sessions pinned while wan1 route stays valid; new flows shift
    set preserve-session-route enable
  next
  edit "OVERLAY-HUB1"
    # Private un-NATed overlay: allow immediate failover on route/SLA shift
    set preserve-session-route disable
  next
end

config system sdwan
  set status enable
  config health-check
    edit "SLA-SAAS-PROBE"
      set server "192.0.2.10"
      set protocol twamp
      set detect-mode prefer-passive
      set interval 500
      set failtime 4
      set recoverytime 12
      set sla-fail-log-period 30
      set sla-pass-log-period 300
      set members 1 2
      config sla
        edit 1
          set latency-threshold 80
          set jitter-threshold 20
          set packetloss-threshold 2
        next
      end
    next
  end
  config service
    edit 10
      set name "SAAS-LOWEST-COST-SLA"
      set mode sla
      set hold-down-time 30
      set tie-break cfg
      set src "CORP-LAN"
      set dst "all"
      config sla
        edit "SLA-SAAS-PROBE"
          set id 1
        next
      end
      set priority-members 1 2
    next
  end
end

# Enable passive measurement on the matching outbound firewall policy
config firewall policy
  edit 20
    set passive-wan-health-measurement enable
  next
end`
        },
        {
          title: 'Inspect SLA Hysteresis, 10-Minute Volatile SLA Log & Stale Session Triage',
          platform: 'FortiOS Operational CLI (7.4.4+ / 7.6)',
          code: `# 1. Live Performance SLA state, jitter, latency & packet loss
diagnose sys sdwan health-check SLA-SAAS-PROBE
diagnose sys sdwan sla-log SLA-SAAS-PROBE
diagnose sys sdwan service4 10

# 2. Check SD-WAN SLA failure event logs written to memory/FAZ (logid 0113022925)
execute log filter category 1
execute log filter field subtype sdwan
execute log display

# 3. Inspect active sessions pinned to member 1 (wan1) during brownout
diagnose sys session filter clear
diagnose sys session filter dst 192.0.2.50
diagnose sys session list

# 4. Deterministic Rollback / Flush ONLY degraded destination sessions after SLA failover
diagnose sys session filter clear
diagnose sys session filter dst 192.0.2.50
diagnose sys session filter oif wan1
diagnose sys session clear
# Revert preserve-session-route if needed:
# config system interface -> edit "wan1" -> set preserve-session-route disable`
        }
      ],
      expected: 'Simulated evidence: `diagnose sys sdwan health-check SLA-SAAS-PROBE` displays `Member(1): state(dead/out-of-sla), packet-loss(4.0%), latency(92.4ms)` and `Member(2): state(alive), SLA(0x1)`. `diagnose sys sdwan sla-log SLA-SAAS-PROBE` shows 30-second failure intervals logged (`logid 0113022925`), while `diagnose sys sdwan service4 10` routes new connections via Member 2 (`wan2`) and holds recovery for 6 seconds (`recoverytime 12` * 500ms) + `hold-down-time 30`s.',
      troubleshooting: [
        {
          symptom: 'Branch firewall switches to LTE backup (`wan2`), but existing Microsoft Teams / HTTPS API clients remain frozen for 3+ minutes while brand-new browser tabs load fast over `wan2`.',
          causes: [
            '`set preserve-session-route enable` is configured on `wan1`, AND `wan1` did not physically go link-down (only missed Performance SLA due to upstream ISP congestion), so `wan1` route stayed in the FIB and pinned existing sessions.',
            'Simulated evidence: `diagnose sys session list` shows older flows retaining `oif=wan1` while new flows show `oif=wan2`.'
          ],
          resolution: [
            'For NATed internet circuits experiencing brownouts, either flush specific destination sessions via automation stitch on SLA-fail (`logid 0113022925`) or disable `preserve-session-route` on `wan1` so FortiOS marks stale NATed flows dirty (`session-reroute`), forcing clients to reconnect immediately over `wan2`.'
          ]
        },
        {
          symptom: 'Performance SLA configured in `detect-mode passive` shows 0% packet loss and `--` latency all afternoon even while users complain about slow web apps.',
          causes: [
            'Matching firewall policy lacks `set passive-wan-health-measurement enable`, OR traffic is non-TCP (UDP/QUIC) which passive TCP RTT inspection ignores.',
            'Simulated evidence: `diagnose sys sdwan health-check` displays `passive(0)` samples and `show firewall policy` lacks `passive-wan-health-measurement`.'
          ],
          resolution: [
            'Enable `set passive-wan-health-measurement enable` on the policy AND switch SLA to `prefer-passive` (paired with active TWAMP/HTTP probe) so idle windows and UDP traffic always retain live active telemetry.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Explain the exact interaction between `preserve-session-route enable`, SNAT, and an SD-WAN Performance SLA soft brownout (link stays physically UP).',
          a: 'Direct Answer: When an ISP experiences a soft brownout (SLA fails, link and default route remain UP), `preserve-session-route enable` keeps existing established sessions pinned to the degraded WAN interface; only new sessions steer to the healthy backup link.\n\nTrade-off & Example: On a NATed internet link (`wan1` vs `wan2`), disabling `preserve-session-route` marks existing sessions dirty and flips packets out `wan2`—which immediately changes the public SNAT IP mid-TCP stream, causing remote servers to send TCP RSTs anyway. Enabling `preserve-session-route` avoids breaking unaffected sessions during brief glitches, whereas on un-NATed private overlays (`OVERLAY-HUB1`), disabling it lets TCP flows move seamlessly without source-IP mismatch.\n\nCommon Mistake: Leaving `preserve-session-route enable` on overlay IPsec tunnels, trapping long-lived ERP sessions on a lossy circuit.\n\nScoring Criteria: Distinguishes link-down route withdrawal vs soft SLA brownout, contrasts NATed public IP change vs un-NATed overlay session migration.',
          difficulty: 'Principal'
        },
        {
          q: 'How do `interval`, `failtime`, `recoverytime`, and `sla-fail-log-period` prevent SD-WAN flap storms and FortiAnalyzer log saturation across 300 branches?',
          a: 'Direct Answer: Asymmetric hysteresis (`failtime` shorter than `recoverytime`) fails over quickly on sustained loss while demanding longer stability before failing back, and `sla-fail-log-period` throttles repetitive health-check log emission.\n\nMechanics & Example: `interval 500` + `failtime 4` triggers failover in 2.0s; `recoverytime 12` (6.0s) + `hold-down-time 30` ensures the ISP stays clean before accepting traffic again. Setting `sla-fail-log-period 30` emits one FAZ SLA summary log every 30s during an outage instead of logging every 500ms probe failure.\n\nCommon Mistake: Setting equal `failtime 2` and `recoverytime 2` (1s/1s), oscillating traffic on every minor ISP jitter spike.\n\nScoring Criteria: Calculates exact failover/recovery timing, integrates `hold-down-time`, and connects `sla-fail-log-period` to FAZ ingestion volume.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Tune SD-WAN SLA Hysteresis & Compare `preserve-session-route` Behavior',
        objectives: [
          'Configure `prefer-passive` TWAMP/HTTP Performance SLA with asymmetric fail/recovery hysteresis and `sla-fail-log-period`.',
          'Observe active vs new session behavior under 5% injected packet loss with `preserve-session-route` toggled.'
        ],
        steps: [
          'Configure `SLA-SAAS-PROBE` (`interval 500`, `failtime 4`, `recoverytime 12`, `sla-fail-log-period 30`) across `wan1` (cost 10) and `wan2` (cost 50).',
          'Start one persistent TCP stream and periodic short HTTPS probes toward `192.0.2.50`.',
          'Inject 5% packet loss on `wan1`; record `diagnose sys sdwan health-check` and `diagnose sys sdwan sla-log SLA-SAAS-PROBE` showing failover after 2s.',
          'Toggle `set preserve-session-route` (`enable` vs `disable`) on `wan1` to compare `diagnose sys session list` interface stickiness, then revert `wan1` loss and verify 6s+30s damped failback.'
        ]
      },
      references: [
        { label: 'FortiOS 7.4.0 Performance SLA Administration Guide', url: 'https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/584396/performance-sla' },
        { label: 'FortiOS 7.6.0 SD-WAN Rules Administration Guide', url: 'https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/341414/sd-wan-rules' },
        { label: 'FortiOS 7.4.0 SD-WAN Related Diagnose Commands', url: 'https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/818746/sd-wan-related-diagnose-commands' }
      ]
    }
  );

  // ===========================================================================
  // TOPIC 8: forti-b3-sdwan-app-steering-dns-isdb
  // ===========================================================================
  addTopic(
    CAT_SDWAN_VPN,
    SUB_SDWAN_OPS,
    {
      id: 'forti-b3-sdwan-app-steering-dns-isdb',
      title: 'SD-WAN Application & ISDB Steering: First-Packet `app-id` Cache, DNS Snooping & Implicit Rule Fallback',
      level: 'Principal',
      studyTime: '60 min',
      tags: ['SD-WAN', 'ISDB', 'Application Control', 'app-id', 'DNS Snooping', '3-Tuple Cache', 'Implicit Rule'],
      reviewDate: '2026-12-17',
      designBrief: 'Guarantee first-packet SD-WAN steering accuracy for SaaS/UCaaS using ISDB and Application Control (`internet-service-app-ctrl`) cache warming while diagnosing unintended implicit rule fallback.',
      overview: 'Deep L7 Application Control signatures (`internet-service-app-ctrl`) cannot identify an application on the initial TCP SYN packet because no TLS SNI or HTTP payload has arrived yet. Without understanding FortiOS’s 3-tuple SD-WAN application cache (`dstip/dport/proto -> app-id`), DNS snooping, and ISDB vs custom SaaS matching, engineers watch initial collaboration flows fall through to the `implicit` SD-WAN rule (`wan2` broadband instead of `wan1` fiber) or break mid-session when TCP SNAT cannot switch interfaces seamlessly.',
      keyConcepts: [
        {
          term: 'The First-Packet Paradox (`app-id` vs ISDB)',
          detail: 'ISDB objects (`Microsoft-Office365`, `Zoom`) populate FortiGate’s kernel IP/port database from FortiGuard BEFORE traffic arrives, enabling deterministic **first-packet** SD-WAN rule matching on SYN. Conversely, `internet-service-app-ctrl` (App Control ID) relies on `ipsengine` inspecting Packet 3–5 (ClientHello SNI); Packet 1 initially hits a fallback/implicit rule, then learns the 3-tuple `(dst-ip, dst-port, proto)` into the SD-WAN App-ID cache for SUBSEQUENT sessions.'
        },
        {
          term: 'App-ID 3-Tuple Cache & `app-ctrl` Warm-Up Requirement',
          detail: 'Once `ipsengine` classifies `198.51.100.80:443/tcp` as `Microsoft.Teams`, it populates the kernel SD-WAN cache (`diagnose sys sdwan internet-service-app-ctrl-list`). The first connection stays on the fallback link (unless re-routed, breaking NAT!), while Connection #2+ steers accurately on SYN—until the cache TTL expires or a CDN rotates IPs.'
        },
        {
          term: 'DNS Snooping (`dns-match-ip` / FQDN) Pitfalls',
          detail: 'Using wildcard FQDN objects or DNS snooping in SD-WAN rules fails if endpoints use DoH/DoT (`8.8.8.8:443` / browser DoH) bypassing FortiGate DNS inspection, or if client-side DNS caches persist longer than FortiGate’s DNS TTL table (`diagnose firewall fqdn list`).'
        },
        {
          term: 'Implicit SD-WAN Rule Fallback Trap',
          detail: 'If an SD-WAN service rule references an Application Control ID but the firewall policy matching that traffic lacks an active **Application Control** sensor (or `utm-status enable`), FortiGate NEVER populates the app cache—100% of sessions silently fall down to the bottom `implicit` SD-WAN rule (`load-balance-mode`).'
        }
      ],
      architectureDetails: [
        'Topology & Addressing: Branch `BR-08` steers `Microsoft-Office365` & `Teams` (`198.51.100.0/24` simulated SaaS VIPs) over `wan1` (Fiber) and bulk traffic over `wan2` (Broadband) via the implicit rule. Internal DNS (`10.80.5.53`) forwards through FortiGate (`wan1`/`wan2`), and outbound firewall policy `30` attaches `application-list "CORP-APP-MONITOR"` plus `ssl-ssh-profile "certificate-inspection"`.',
        'GUI & CLI Inspection Surfaces: Inspect ISDB resolution with `diagnose internet-service id <id>` and `diagnose firewall internet-service match <vdom> <ip> <mask>`, inspect the live learned SD-WAN app cache via `diagnose sys sdwan internet-service-app-ctrl-list`, and verify matched SD-WAN rule IDs in `diagnose sys sdwan service4` and `diagnose sys session list` (`sdwan_mbr_seq`, `service_id`).',
        'Why Certificate Inspection (Min) Is Required for App Steering: TLS 1.3 encrypted extensions or obfuscated SaaS traffic still expose Server Name Indication (SNI) in ClientHello—attaching at least `certificate-inspection` alongside an `application-list` (in Flow mode) guarantees `ipsengine` extracts SNI cleanly without needing full MitM Deep Inspection just for SD-WAN steering.',
        'Preconditions & Operational Risk Warning: Never place an App-ID SD-WAN rule above an ISDB/subnet rule without verifying that `application-list` is attached to EVERY outbound policy covering that zone—otherwise the rule never matches. Watch out for browser Encrypted Client Hello (ECH) or DoH bypassing SNI/DNS detection; enforce DNS blocking of DoH (`Firefox/Chrome canary`) when relying on FQDN/App steering.',
        'Deterministic Rollback Procedure: (1) If App-ID steering misses new SaaS flows due to CDN IP churn or missing sensor, switch critical SaaS rules back to curated **ISDB** entries (`set internet-service-enable enable`, `set internet-service-name "Microsoft-Teams"`) which match Packet 1 without cache warm-up; (2) Flush stale SD-WAN app cache entries if misclassified (`diagnose sys sdwan internet-service-app-ctrl-flush`); (3) Confirm `diagnose sys sdwan service4` hit counters climb.'
      ],
      cliConfigs: [
        {
          title: 'SD-WAN ISDB Rule + App-ID Steering Rule with Required UTM Policy Binding',
          platform: 'FortiOS CLI (7.4 / 7.6)',
          code: `# 1. SD-WAN Rules: Prefer deterministic ISDB first, then App-Control for long-tail SaaS
config system sdwan
  config service
    edit 1
      set name "ISDB-M365-FIRST-PACKET"
      set mode priority
      set src "CORP-LAN"
      set internet-service enable
      set internet-service-name "Microsoft-Office365"
      set priority-members 1 2
      config sla
        edit "SLA-SAAS-PROBE"
          set id 1
        next
      end
    next
    edit 2
      set name "APPCTRL-ZOOM-STEER"
      set mode sla
      set src "CORP-LAN"
      set internet-service enable
      # App-Control ID example (Zoom.Meeting = 41468; verify ID via CLI on target release)
      set internet-service-app-ctrl 41468
      set priority-members 1 2
    next
  end
end

# 2. CRITICAL: Matching Firewall Policy MUST attach Application Control + Cert Inspection
config firewall policy
  edit 30
    set name "OUTBOUND-SDWAN-APP-AWARE"
    set srcintf "LAN"
    set dstintf "virtual-wan-link"
    set srcaddr "CORP-LAN"
    set dstaddr "all"
    set action accept
    set schedule "always"
    set service "ALL"
    set utm-status enable
    set inspection-mode flow
    set application-list "CORP-APP-MONITOR"
    set ssl-ssh-profile "certificate-inspection"
    set nat enable
  next
end`
        },
        {
          title: 'Inspect ISDB Match, App-ID Cache Warm-Up & Implicit Rule Fallback Diagnostics',
          platform: 'FortiOS Operational CLI (7.4 / 7.6)',
          code: `# 1. Check whether target SaaS IP belongs to an ISDB entry
diagnose firewall internet-service match root 198.51.100.80 255.255.255.255

# 2. Verify SD-WAN Application Control 3-tuple cache (populates ONLY after first session)
diagnose sys sdwan internet-service-app-ctrl-list
diagnose sys sdwan internet-service-app-ctrl-db | grep -i zoom

# 3. Inspect SD-WAN rule selection & hit counters (use service4 on 7.4.4+/7.6)
diagnose sys sdwan service4
diagnose sys session filter dst 198.51.100.80
diagnose sys session list    # Check 'sdwan_service_id' (0 = implicit rule!)

# 4. Deterministic Cache Flush & Rollback to ISDB-only
diagnose sys sdwan internet-service-app-ctrl-flush
# If App-ID steering misroutes, disable rule 2:
config system sdwan
  config service
    edit 2
      set status disable
    next
  end
end`
        }
      ],
      expected: 'Simulated evidence: `diagnose firewall internet-service match` hits `Microsoft-Office365` on Packet 1 (`service_id=1`). For App-Control rule 2 (`Zoom.Meeting`), Session 1 lands on `service_id=0` (implicit) while populating `diagnose sys sdwan internet-service-app-ctrl-list` (`198.51.100.90:443/6 -> app 41468`), and Session 2+ matches `service_id=2` immediately on SYN.',
      troubleshooting: [
        {
          symptom: 'SD-WAN rule `APPCTRL-ZOOM-STEER` shows zero hits all week while Zoom traffic spills onto metered LTE `wan2` via the implicit rule.',
          causes: [
            'Outbound firewall policy 30 has `utm-status disable` or lacks `application-list` / `certificate-inspection`, so `ipsengine` never classifies L7 App-IDs and the 3-tuple cache remains empty.',
            'Endpoints use browser DoH (`port 443`) or custom QUIC disabling TLS SNI parsing where UDP/443 isn’t scanned.',
            'Simulated evidence: `diagnose sys sdwan internet-service-app-ctrl-list` outputs zero rows and `diagnose sys session list` shows `service_id=0`.'
          ],
          resolution: [
            'Attach `application-list "CORP-APP-MONITOR"` and `ssl-ssh-profile "certificate-inspection"` in Flow mode to policy 30.',
            'Verify FortiGuard ISDB/AppDB license validity (`diagnose autoupdate versions`) and confirm `internet-service-app-ctrl-list` begins populating after 1–2 test connections.'
          ]
        },
        {
          symptom: 'FQDN-based SD-WAN steering rule for `*.saas.example.invalid` works for Windows laptops using corporate DNS, but fails for Macs using iCloud Private Relay / browser DoH.',
          causes: [
            'Endpoints resolve SaaS A-records inside encrypted DoH/MASQUE tunnels bypassing FortiGate DNS snooping (`dns-session-helper` / `dnsfilter`), leaving the wildcard FQDN IP cache empty for those destinations.',
            'Simulated evidence: `diagnose firewall fqdn list` lacks the resolved CDN IP observed in `diagnose sys session list`.'
          ],
          resolution: [
            'Replace wildcard FQDN steering with FortiGuard **ISDB** objects (`internet-service-name`) where available, or block DoH (`DoH` App-Control / QUIC `UDP/443` fallback control) so endpoints use corporate DNS visible to FortiGate.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does an Application-Control-based SD-WAN rule fail to steer the VERY FIRST TCP connection to a brand-new SaaS IP, whereas an ISDB rule steers Packet 1?',
          a: 'Direct Answer: FortiOS cannot know an L7 Application ID on Packet 1 (TCP SYN) because TLS SNI and HTTP payloads haven’t arrived yet—so Connection 1 falls to a lower/implicit rule while populating a 3-tuple `(IP, port, proto)` cache for Connection 2+, whereas ISDB pre-loads IP/port mappings from FortiGuard.\n\nMechanics & Example: `ipsengine` inspects ClientHello SNI on Packet 3–4 (requiring an `application-list` + `certificate-inspection` on the firewall policy!) and writes `(198.51.100.90, 443, TCP) -> AppID 41468` into `diagnose sys sdwan internet-service-app-ctrl-list`. Subsequent flows match Rule 2 on SYN.\n\nCommon Mistake: Forgetting to enable `application-list` on the firewall policy, causing 100% of connections—not just the first—to hit the implicit rule.\n\nScoring Criteria: Clearly contrasts ISDB pre-populated L3/L4 tables vs L7 `ipsengine` 3-tuple cache warm-up, and names the policy UTM sensor prerequisite.',
          difficulty: 'Principal'
        },
        {
          q: 'How can `diagnose sys session list` confirm within 10 seconds whether traffic hit an explicit SD-WAN service rule vs the implicit load-balancing rule?',
          a: 'Direct Answer: Check the `sdwan_service_id` (or `service_id`) and `sdwan_mbr_seq` fields in `diagnose sys session list`—`service_id=0` proves the session fell through to the implicit rule.\n\nMechanics & Example: Cross-reference `service_id` with `diagnose sys sdwan service4` (`Service(1)` etc.). If `service_id=0`, check source/destination address objects, ISDB match (`diagnose firewall internet-service match`), SLA compliance (`sla(0x1)`), and rule ordering.\n\nCommon Mistake: Assuming an enabled SD-WAN rule matched just because the packet left via `wan1` (which might simply be the implicit rule picking `wan1` by source-IP hash!).\n\nScoring Criteria: Identifies `service_id=0` diagnostic signature and explains why egress interface alone cannot prove explicit rule match.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Prove First-Packet ISDB vs App-Control Cache Warm-Up & Implicit Fallback',
        objectives: [
          'Observe Session 1 fallback vs Session 2+ steering using `diagnose sys sdwan internet-service-app-ctrl-list`.',
          'Prove how omitting `application-list` on a firewall policy breaks App-ID SD-WAN steering.'
        ],
        steps: [
          'Configure SD-WAN Rule 1 (`ISDB`) and Rule 2 (`internet-service-app-ctrl`), plus Policy 30 with `application-list` + `certificate-inspection`.',
          'Flush cache (`diagnose sys sdwan internet-service-app-ctrl-flush`) and initiate two sequential HTTPS connections to a test SaaS endpoint.',
          'Check `diagnose sys session list` on Connection 1 (`service_id=0`) vs Connection 2 (`service_id=2`), verifying the 3-tuple entry in `internet-service-app-ctrl-list`.',
          'Failure injection: Remove `application-list` from Policy 30, flush cache, and observe both sessions fall permanently to `service_id=0`; restore `application-list` to complete rollback.'
        ]
      },
      references: [
        { label: 'FortiOS 7.6.0 SD-WAN Rules Administration Guide', url: 'https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/341414/sd-wan-rules' },
        { label: 'FortiOS 7.6.6 Internet Services (ISDB) Guide', url: 'https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/849970/internet-services' },
        { label: 'FortiOS 7.6.6 DNS Session Helpers', url: 'https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/143041/dns-session-helpers' }
      ]
    }
  );

  // ===========================================================================
  // TOPIC 9: forti-b3-advpn2-brownout-asymmetry
  // ===========================================================================
  addTopic(
    CAT_SDWAN_VPN,
    SUB_SDWAN_OPS,
    {
      id: 'forti-b3-advpn2-brownout-asymmetry',
      title: 'ADVPN 2.0 Brownout Convergence, BGP Community Pinning & Asymmetric Return Recovery',
      level: 'Architect',
      studyTime: '75 min',
      tags: ['ADVPN 2.0', 'SD-WAN', 'BGP Route-Map', 'route-map-out-preferable', 'route-tag', 'Asymmetric Return', 'Brownout'],
      reviewDate: '2026-12-17',
      designBrief: 'Synchronize ADVPN 2.0 edge shortcut telemetry with Hub BGP community route-tagging (`route-map-out-preferable` + `route-tag`) so degraded overlays drop symmetrically on both spoke egress and hub/remote return.',
      overview: 'During a dark brownout (high jitter or 4% packet loss without BGP TCP teardown or tunnel down), a spoke FortiGate quickly steers outbound traffic off Overlay 1 onto Overlay 2 via local SD-WAN Performance SLAs. However, without SD-WAN self-healing BGP (`config neighbor` SLA tracking + `route-map-out-preferable`) and ADVPN 2.0 path-management probing (`advpn-version 2`), the Hub or remote spoke keeps forwarding return packets back down the impaired Overlay 1—causing severe asymmetric voice/database stalls. Even worse, once Overlay 1 recovers, stale shortcuts or missing BGP community re-advertisement leave traffic pinned asymmetrically until sessions reset.',
      keyConcepts: [
        {
          term: 'ADVPN 2.0 Edge Discovery vs ADVPN 1.0 Shortcut Trigger',
          detail: 'ADVPN 1.0 triggered dynamic shortcuts blindly via Hub ICMP/traffic detection without knowing end-to-end underlay SLA quality across ISP1 vs ISP2. ADVPN 2.0 (`set advpn-version 2` in FortiOS 7.4.2+/7.6) embeds continuous edge-to-edge path-management probes across shortcut links so spokes select and switch shortcuts dynamically based on direct SLA telemetry.'
        },
        {
          term: 'SD-WAN Self-Healing BGP (`route-map-out-preferable` & `route-tag`)',
          detail: 'On the spoke, `config system sdwan -> config neighbor` binds each BGP peer (`10.255.1.1` on ISP1, `10.255.2.1` on ISP2) to a Performance SLA (`sla-id 1`). When ISP1 meets SLA, BGP advertises branch LAN prefixes with `route-map-out-preferable` (`community 65100:101`); when ISP1 fails SLA, BGP swaps to `route-map-out` (`community 65100:999`)—without tearing down the BGP TCP session!'
        },
        {
          term: 'Hub Return Steering via `route-tag` + SD-WAN Rules',
          detail: 'On the Hub, an inbound `route-map-in` converts community `65100:101` -> `set set-route-tag 101` and `65100:999` -> `set set-route-tag 999`. Hub SD-WAN rules match `set route-tag` or `tie-break fib-best-match` + Hub BGP route preference so return flows immediately mirror the spoke’s healthy overlay.'
        },
        {
          term: 'Shortcut Teardown & Re-Establishment on Brownout',
          detail: 'If an existing ADVPN 2.0 direct shortcut over ISP1 enters brownout, both `preserve-session-route disable` on overlay tunnels and `net-device disable` + `tie-break fib-best-match` ensure traffic transitions onto the ISP2 shortcut (or temporarily back via Hub) instead of hanging on the degraded Child SA.'
        }
      ],
      architectureDetails: [
        'Topology & Addressing: Dual-ISP ADVPN 2.0 enterprise (`AS 65100`): Hub `HUB1` terminates `H1-ISP1` (`10.255.1.1/24` dial-up) and `H1-ISP2` (`10.255.2.1/24`). Spokes (`BR-01` `10.101.0.0/24`, `BR-02` `10.102.0.0/24`) run iBGP over both overlays (Hub is Route Reflector with `next-hop-unchanged` / default iBGP RR behavior!). Performance SLA `HUB-OVERLAY-HC` probes `10.255.255.1` (Hub Loopback) across both tunnels.',
        'GUI & CLI Inspection Surfaces: Inspect ADVPN 2.0 edge paths and shortcut tunnels via `diagnose vpn ike gateway list`, `get vpn ipsec tunnel summary`, `diagnose sys sdwan health-check HUB-OVERLAY-HC`, `get router info bgp neighbors 10.255.1.1 advertised-routes`, and `get router info routing-table 10.102.0.0/24` (check `route tag` on Hub).',
        'Route-Reflector `next-hop-self` Killer Trap: Never set `set next-hop-self enable` on the Hub Route Reflector for spoke-to-spoke iBGP prefixes! Doing so rewrites `BR-02`’s next-hop to Hub’s tunnel IP, forcing all spoke-to-spoke traffic to hairpin through the Hub even after ADVPN 2.0 negotiates a shortcut. Only advertise Hub’s own prefixes (or loopback summary) with Hub next-hop.',
        'Preconditions & Operational Risk Warning: Changing `advpn-version` or `net-device disable` on live Hub dial-up gateways disconnects all attached branches simultaneously. Always test `route-map-out-preferable` community transitions on a canary branch first, and verify `set soft-reconfiguration enable` on BGP peers so policy refreshes do not reset BGP TCP sessions (`Established`).',
        'Deterministic Rollback Procedure: (1) If community flapping causes Hub BGP oscillation during ISP brownouts, increase Performance SLA `recoverytime` (`12–20`) and `hold-down-time` (`30`s) on `config system sdwan -> config health-check`; (2) If `route-tag` SD-WAN rules missteer Hub return traffic, remove `route-map-out-preferable` from the canary spoke BGP neighbor and run `execute router clear bgp ip 10.255.1.1 soft out`; (3) Confirm symmetrical `enc`/`dec` tunnel counters on `H1-ISP2`.'
      ],
      cliConfigs: [
        {
          title: 'Spoke ADVPN 2.0 Self-Healing BGP Community Pinning (`route-map-out-preferable`)',
          platform: 'FortiOS CLI (7.4.4+ / 7.6 · Spoke BR-01)',
          code: `# 1. Spoke SD-WAN SLA + BGP Neighbor Binding
config system sdwan
  config health-check
    edit "HUB-OVERLAY-HC"
      set server "10.255.255.1"
      set protocol twamp
      set interval 500
      set failtime 4
      set recoverytime 12
      set members 1 2
      config sla
        edit 1
          set latency-threshold 90
          set jitter-threshold 25
          set packetloss-threshold 2
        next
      end
    next
  end
  config neighbor
    edit "10.255.1.1"
      set member 1
      set health-check "HUB-OVERLAY-HC"
      set sla-id 1
    next
    edit "10.255.2.1"
      set member 2
      set health-check "HUB-OVERLAY-HC"
      set sla-id 1
    next
  end
end

# 2. BGP Route-Maps tagging In-SLA (65100:101) vs Out-of-SLA (65100:999)
config router route-map
  edit "ISP1-IN-SLA"
    config rule
      edit 1
        set set-community "65100:101"
      next
    end
  next
  edit "OUT-OF-SLA"
    config rule
      edit 1
        set set-community "65100:999"
        set set-local-preference 50
      next
    end
  next
end

config router bgp
  set as 65100
  set router-id 10.101.0.1
  config neighbor
    edit "10.255.1.1"
      set remote-as 65100
      set soft-reconfiguration enable
      set route-map-out "OUT-OF-SLA"
      set route-map-out-preferable "ISP1-IN-SLA"
    next
  end
end`
        },
        {
          title: 'Hub `route-tag` Community Match, ADVPN 2.0 Convergence Audit & Rollback',
          platform: 'FortiOS CLI (7.4.4+ / 7.6 · Hub + Diagnostics)',
          code: `# 1. Hub Inbound Community -> Route-Tag + Local-Pref Conversion
config router community-list
  edit "COMM-SLA-FAIL"
    config rule
      edit 1
        set action permit
        set match "65100:999"
      next
    end
  next
end

config router route-map
  edit "HUB-FROM-SPOKE"
    config rule
      edit 1
        set match-community "COMM-SLA-FAIL"
        set set-local-preference 50
        set set-route-tag 999
      next
      edit 2
        set set-local-preference 200
        set set-route-tag 101
      next
    end
  next
end

# 2. Verify Dynamic BGP Community Flip & ADVPN 2.0 Shortcuts During Brownout
diagnose sys sdwan health-check HUB-OVERLAY-HC
get router info bgp neighbors 10.255.1.1 advertised-routes
get router info bgp network 10.101.0.0/24
get vpn ipsec tunnel summary
diagnose vpn tunnel list name H1-ISP2

# 3. Deterministic Rollback (Revert Spoke neighbor to static route-map without resetting BGP)
config router bgp
  config neighbor
    edit "10.255.1.1"
      unset route-map-out-preferable
    next
  end
end
execute router clear bgp ip 10.255.1.1 soft out`
        }
      ],
      expected: 'Simulated evidence: Injecting 4% loss on `ISP1` keeps BGP `Established` while `get router info bgp neighbors 10.255.1.1 advertised-routes` flips `10.101.0.0/24` community from `65100:101` to `65100:999` within 2.0s. On the Hub, `get router info bgp network 10.101.0.0/24` immediately prefers `10.255.2.x` (`localpref 200`, `route tag 101`), restoring symmetric bidirectional traffic over `ISP2` shortcuts.',
      troubleshooting: [
        {
          symptom: 'During ISP1 packet loss, Spoke sends VoIP out `H1-ISP2` cleanly, yet remote Hub replies keep arriving asymmetrically over lossy `H1-ISP1` causing one-way audio.',
          causes: [
            'Spoke `config system sdwan -> config neighbor` was omitted or referenced the wrong `sla-id`, so BGP never switched from `route-map-out-preferable` to `route-map-out` during the brownout.',
            'Hub `route-map-in` lacked `set-local-preference 50` on `65100:999` (or Hub SD-WAN rule lacked `route-tag 101` matching), leaving Hub RIB pointing to `H1-ISP1`.',
            'Simulated evidence: `get router info bgp network 10.101.0.0/24` on Hub still displays `65100:101` and `best` next-hop over `H1-ISP1`.'
          ],
          resolution: [
            'Verify exact BGP neighbor IP matches `config system sdwan -> config neighbor` (`edit "10.255.1.1"`) and `sla-id 1`.',
            'Confirm Hub inbound route-map downgrades `65100:999` local-preference below healthy `ISP2` (`50 < 200`) and sets distinct `route-tag` values.'
          ]
        },
        {
          symptom: 'Spoke-to-spoke ADVPN 2.0 shortcuts establish (`get vpn ipsec tunnel summary` shows `H1-ISP2_0` UP), yet ping/RDP between `BR-01` and `BR-02` continues traversing the Hub.',
          causes: [
            'Hub BGP Route Reflector `neighbor-group` has `set next-hop-self enable`, rewriting `BR-02`’s next-hop to the Hub IP instead of preserving `BR-02`’s overlay IP.',
            'Simulated evidence: On `BR-01`, `get router info bgp network 10.102.0.0/24` shows `next-hop 10.255.2.1` (Hub) instead of `10.255.2.102` (`BR-02`).'
          ],
          resolution: [
            'Disable `next-hop-self` on the Hub RR spoke-to-spoke neighbor-group (use `set next-hop-self disable` or `route-reflector-client` preserving original spoke next-hop) and run `execute router clear bgp all soft`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does SD-WAN self-healing BGP (`route-map-out-preferable`) resolve asymmetric brownout traffic between a Spoke and Hub WITHOUT bouncing BGP sessions?',
          a: 'Direct Answer: It couples local SD-WAN Performance SLA state (`config neighbor -> sla-id`) directly to BGP outbound route-map selection, dynamically swapping communities (`65100:101` -> `65100:999`) via soft BGP updates while keeping TCP/BGP Established.\n\nMechanics & Example: When `ISP1` exceeds 2% loss for `failtime 4`, the spoke swaps `route-map-out-preferable` to `route-map-out` (`65100:999`). The Hub’s inbound route-map lowers `local-preference` (`200 -> 50`) and updates `route-tag`, forcing Hub return routing and SD-WAN rules onto `ISP2` within ~2 seconds—zero BGP hold-timer wait or session teardown.\n\nCommon Mistake: Trying to shorten BGP hold timers to 3 seconds instead, which risks CPU-driven BGP flaps across hundreds of spokes.\n\nScoring Criteria: Explains `route-map-out-preferable` vs `route-map-out`, Hub `route-tag`/`local-preference` symmetry, and why BGP TCP stays up.',
          difficulty: 'Architect'
        },
        {
          q: 'What breaks ADVPN 2.0 shortcut forwarding if a Hub Route Reflector runs `set next-hop-self enable` toward spoke peers?',
          a: 'Direct Answer: `next-hop-self` overwrites Spoke B’s overlay next-hop IP with the Hub’s IP, causing Spoke A’s FIB to route packets back through the Hub even if the dynamic IPsec shortcut SA is established.\n\nMechanics & Example: For ADVPN shortcuts to attract traffic, `get router info bgp network <Spoke-B-LAN>` on Spoke A must show Spoke B’s tunnel/loopback IP as BGP next-hop so IKE shortcut resolution binds the route to the new dynamic `H1-ISP2_0` interface.\n\nCommon Mistake: Copy-pasting generic MPLS PE `next-hop-self` templates onto an ADVPN Route Reflector.\n\nScoring Criteria: Identifies BGP next-hop preservation rule for ADVPN RR and gives exact `get router info bgp network` proof command.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Enforce Bidirectional Symmetry During an ADVPN 2.0 Brownout',
        objectives: [
          'Bind spoke Performance SLA `HUB-OVERLAY-HC` to BGP peers via `config system sdwan -> config neighbor`.',
          'Configure `route-map-out-preferable` (`65100:101`) vs `route-map-out` (`65100:999`) and Hub `route-tag` conversion.',
          'Inject 4% loss on `ISP1` and prove symmetric shift to `ISP2` without BGP flap.'
        ],
        steps: [
          'Establish Hub + 2 Spokes with dual ISP overlays (`10.255.1.0/24`, `10.255.2.0/24`) and verify `advpn-version 2` shortcuts form.',
          'Configure `route-map-out-preferable` on `BR-01` and `HUB-FROM-SPOKE` community match on Hub.',
          'Failure injection: Apply 4% packet loss on `ISP1`; confirm `BR-01` BGP stays Established (`get router info bgp summary`) while Hub `get router info bgp network 10.101.0.0/24` shifts preference to `10.255.2.101` (`tag 101`).',
          'Remove loss, verify damped recovery after `recoverytime 12`, and test rollback via `unset route-map-out-preferable` + `soft out`.'
        ]
      },
      references: [
        { label: 'FortiOS 7.6.0 ADVPN 2.0 Administration Guide', url: 'https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/519904/advpn-2-0' },
        { label: 'FortiOS 7.4.10 ADVPN 2.0 Edge Discovery & Path Management', url: 'https://docs.fortinet.com/document/fortigate/7.4.10/administration-guide/637049/advpn-2-0-edge-discovery-and-path-management' },
        { label: 'FortiOS 7.4.0 SD-WAN Architecture for Enterprise', url: 'https://docs.fortinet.com/document/fortigate/7.4.0/sd-wan-architecture-for-enterprise/181301/introduction' },
        { label: 'FortiOS 7.6.4 BGP Community Lists Guide', url: 'https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/597174/community-lists' }
      ]
    }
  );

  // ===========================================================================
  // TOPIC 10: forti-b3-fmg-adom-upgrade-matrix
  // ===========================================================================
  addTopic(
    CAT_LIFECYCLE,
    SUB_FMG_LIFECYCLE,
    {
      id: 'forti-b3-fmg-adom-upgrade-matrix',
      title: 'FortiManager 7.6 ADOM Upgrade Matrix: Mixed 7.0–7.6 Versions, Upgrade Order & Parse Readiness',
      level: 'Principal',
      studyTime: '60 min',
      tags: ['FortiManager 7.6', 'ADOM Matrix', 'Upgrade Order', 'ADOM Upgrade Readiness', 'pm2 check-integrity', 'FGFM'],
      reviewDate: '2026-12-17',
      designBrief: 'Manage heterogeneous FortiOS 7.0/7.2/7.4/7.6 fleets under FortiManager 7.6 using strict FMG-first upgrade sequencing, ADOM Upgrade Readiness checks, and database integrity verification.',
      overview: 'Upgrading FortiGate firewalls ahead of FortiManager—or attempting to install a 7.4 ADOM policy package to a newly upgraded 7.6 FortiGate—breaks FGFM management synchronization and corrupts policy installs due to CLI syntax deprecation (such as SSL VPN tunnel removal in 7.6.3 or `uninterruptible-upgrade` syntax shifts). FortiManager 7.6 supports managing multiple backward-compatible ADOM versions simultaneously (typically 7.0, 7.2, 7.4, and 7.6 depending on exact minor matrix), allowing operations teams to upgrade FortiManager FIRST, keep branch ADOMs at 7.4 while piloting 7.6 ADOMs, and validate every deprecated CLI object using `ADOM Upgrade Readiness` before committing ADOM version promotions.',
      keyConcepts: [
        {
          term: 'Mandatory Upgrade Order (FAZ -> FMG -> FortiGate -> ADOM)',
          detail: 'Always upgrade **FortiAnalyzer first**, **FortiManager second**, **FortiGate appliances third** (in staggered waves, using ADOMs or per-device Firmware Manager), and **ADOM version LAST** once 100% of devices inside that ADOM run the target major/minor FortiOS release.'
        },
        {
          term: 'FortiManager 7.6 Mixed-ADOM Compatibility Window',
          detail: 'A FortiManager running 7.6.x can simultaneously govern a `7.2` ADOM, a `7.4` ADOM, and a `7.6` ADOM—subject to the exact Fortinet ADOM Version Support Matrix (for example, 7.0 ADOM support sunsets in later 7.6 maintenance releases!). Always consult the exact 7.6.x Release Notes & ADOM Version Matrix before upgrading FMG.'
        },
        {
          term: 'Pre-Upgrade Database Integrity Checks (`pm2`, `dvm`, `cdb`)',
          detail: 'Before upgrading FortiManager firmware OR upgrading an ADOM from 7.4 to 7.6, run `diagnose pm2 check-integrity all`, `diagnose dvm check-integrity`, and `diagnose cdb check adom-integrity` via FMG CLI. Orphaned objects or corrupted policy references must be resolved BEFORE upgrade or the FMG database schema upgrade will abort.'
        },
        {
          term: 'ADOM Upgrade Readiness Tool & Workspace Lock Prerequisite',
          detail: 'In FortiManager 7.6, Workspace-enabled ADOMs MUST be explicitly **locked** before running `ADOM Upgrade Readiness` (`System Settings > ADOMs > More > ADOM Upgrade Readiness`). Readiness scans policy packages and CLI templates for deprecated 7.6 syntax (e.g., 2GB proxy policies, legacy SSL VPN commands) without mutating production devices.'
        }
      ],
      architectureDetails: [
        'Topology & Addressing: Central FortiManager 7.6 (`FMG-01`, `10.250.5.20/24`) paired with FortiAnalyzer 7.6 (`FAZ-01`, `10.250.5.21/24`) manages 120 FortiGates split into three ADOMs: `ADOM-RETAIL-72` (FortiOS 7.2.x), `ADOM-CORP-74` (FortiOS 7.4.x), and `ADOM-PILOT-76` (FortiOS 7.6.x). FGFM management uses TCP/541 over isolated OOB/overlay.',
        'GUI & CLI Inspection Surfaces: Inspect ADOM versions and device firmware mismatches in `Device Manager` and `System Settings > All ADOMs`. On FMG CLI, verify database health and supported ADOM versions with `get system status`, `diagnose dvm adom list`, `diagnose pm2 check-integrity all`, `diagnose dvm check-integrity`, and `diagnose cdb check adom-integrity`.',
        'Irreversible ADOM Promotion Trap: Upgrading an ADOM from `7.4` to `7.6` is ONE-WAY—there is NO downgrade button for an ADOM database! If you upgrade `ADOM-CORP-74` to `7.6` while 60 branches still run FortiOS `7.4.8`, Policy Package installs to those 7.4 branches fail with CLI syntax mismatches (`set upgrade-mode` / SSL VPN / inspection schema errors). Move upgraded devices into a pre-created `7.6` pilot ADOM OR upgrade the last branch in the ADOM before promoting the ADOM itself.',
        'Preconditions & Operational Risk Warning: Always take BOTH a full FortiManager encrypted backup (`execute backup all-settings`) AND a hypervisor snapshot (if VM-hosted, with FMG cleanly halted or quiesced) prior to FMG upgrade or ADOM promotion. Never upgrade FortiManager when any ADOM has unapproved Workflow sessions or uncommitted Workspace locks.',
        'Deterministic Rollback Procedure: (1) If `diagnose pm2 check-integrity` reports corruption before upgrade, fix or restore clean backup BEFORE upgrading; (2) If an ADOM upgrade to `7.6` reveals unexpected CLI template parse failures across production packages, do NOT push installs—restore the pre-promotion FortiManager config backup (`execute restore all-settings`) OR roll back the VM snapshot and move pilot 7.6 FortiGates into a separate `ADOM-PILOT-76` while keeping `ADOM-CORP-74` untouched.'
      ],
      cliConfigs: [
        {
          title: 'FortiManager 7.6 Pre-Upgrade Integrity Audit & ADOM Inventory Verification',
          platform: 'FortiManager 7.6 CLI',
          code: `# 1. Verify FMG build, ADOM mode & active Workspace locks
get system status
get system global | grep -E "adom-mode|workspace-mode"
diagnose dvm adom list
diagnose dvm device list

# 2. MANDATORY pre-upgrade & pre-ADOM-promotion database integrity checks
diagnose pm2 check-integrity all
diagnose dvm check-integrity
diagnose cdb check adom-integrity

# 3. Inspect FGFM management daemon & version negotiation status
diagnose fgfm session-list
diagnose debug application fgfmd 255
# (Disable immediately after check:)
diagnose debug disable`
        },
        {
          title: 'Encrypted FMG Backup, ADOM Upgrade Readiness Validation & Deterministic Restore',
          platform: 'FortiManager 7.6 Operational CLI',
          code: `# 1. Backup full FMG database & ADOM settings prior to upgrade/promotion
execute backup all-settings sftp 10.250.5.50 fmg-pre76-backup.dat <user> <password> <crypt_pass>

# 2. Verify specific ADOM revision & object consistency before locking for Readiness Check
diagnose cdb check adom-upgrade ADOM-CORP-74
diagnose cdb check policy-packages ADOM-CORP-74

# 3. If upgrading FortiGate pilot device via separate 7.6 ADOM:
#    Move device from ADOM-CORP-74 -> ADOM-PILOT-76 ONLY after FortiGate boots 7.6.x
#    Verify install preview shows 0 unexpected CLI parse errors before fleet wave.

# 4. Deterministic Rollback (if ADOM promotion breaks package install syntax)
# Note: ADOM upgrade is one-way; restore pre-promotion FMG backup:
execute restore all-settings sftp 10.250.5.50 fmg-pre76-backup.dat <user> <password> <crypt_pass>`
        }
      ],
      expected: 'Simulated evidence: `diagnose pm2 check-integrity all`, `diagnose dvm check-integrity`, and `diagnose cdb check adom-integrity` all return `0 errors`. `diagnose dvm adom list` confirms `ADOM-CORP-74` (`version=7.4`) coexists with `ADOM-PILOT-76` (`version=7.6`), and `ADOM Upgrade Readiness` flags deprecated `ssl.root` policies cleanly prior to migration.',
      comparisonTable: {
        title: 'Fortinet Management Upgrade & Compatibility Sequence',
        headers: ['Step', 'Component', 'Critical Pre-Check / Gate', 'Failure Mode if Out-of-Order'],
        rows: [
          ['1', 'FortiAnalyzer (FAZ)', 'ADOM storage & RAID healthy; backup taken', 'Older FAZ rejects 7.6 FortiGate OFTP log schemas'],
          ['2', 'FortiManager (FMG)', '`pm2`/`dvm`/`cdb check-integrity`; verify oldest ADOM still supported', 'Older FMG refuses FGFM connection from 7.6 FortiGate'],
          ['3', 'FortiGate Fleet Waves', 'Upgrade Path Tool + 2GB/SSL-VPN audit + spare test', 'Upgrading FGT before FMG breaks policy installs'],
          ['4', 'ADOM Promotion (7.4 -> 7.6)', 'Lock ADOM; run `ADOM Upgrade Readiness`; 100% FGTs on 7.6', 'One-way promotion breaks installs to remaining 7.4 FGTs']
        ]
      },
      troubleshooting: [
        {
          symptom: 'In FortiManager 7.6 Workspace mode, the `ADOM Upgrade` and `ADOM Upgrade Readiness` menu options are greyed out or fail immediately.',
          causes: [
            'The target ADOM is unlocked—FortiManager 7.6 requires explicitly locking an ADOM in Workspace mode before running Readiness or ADOM Upgrade.',
            'Another administrator holds a device/policy lock or an unapproved Workflow session inside that ADOM.',
            'Simulated evidence: `diagnose dvm adom list` or GUI Workspace lock icon shows `Unlocked` or active lock owned by another user.'
          ],
          resolution: [
            'Close/approve pending Workflow sessions, navigate to `System Settings > All ADOMs`, explicitly **Lock** the ADOM, then run `More > ADOM Upgrade Readiness`.'
          ]
        },
        {
          symptom: 'After upgrading 10 branch FortiGates to 7.6.4 while leaving the ADOM at 7.4, Policy Package Install fails with `invalid command` on `set upgrade-mode` / `ssl` stanzas.',
          causes: [
            'FortiManager 7.4 ADOM generates FortiOS 7.4 CLI syntax that was deprecated or removed in FortiOS 7.6.x.',
            'Simulated evidence: FMG Install Log reports `copy failed: node_check_object fail! for ssl.root` or `command parse error before uninterruptible-upgrade`.'
          ],
          resolution: [
            'Move the 7.6.4 pilot FortiGates into a dedicated `7.6` ADOM (`ADOM-PILOT-76`) after backing up and cloning required policy packages, keeping `ADOM-CORP-74` intact for un-upgraded 7.4 devices until the entire cohort upgrades.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must you NOT promote an ADOM from 7.4 to 7.6 right after upgrading FortiManager to 7.6 if half your branches still run FortiOS 7.4?',
          a: 'Direct Answer: ADOM promotion is irreversible (one-way) and switches FortiManager’s syntax generator to 7.6 CLI—which breaks policy installs to remaining 7.4 FortiGates, whereas FortiManager 7.6 can natively keep managing the 7.4 ADOM untouched until all devices inside it are upgraded.\n\nMechanics & Strategy: Follow FAZ -> FMG -> FortiGates -> ADOM order. Either create a separate `7.6` pilot ADOM and move upgraded branches across, OR upgrade 100% of branches in the `7.4` ADOM to 7.6 first, lock the ADOM, run `ADOM Upgrade Readiness`, and only then promote the ADOM.\n\nCommon Mistake: Promoting the ADOM immediately after FMG upgrade because the GUI version number looked mismatched.\n\nScoring Criteria: Explains one-way ADOM promotion risk, multi-ADOM version coexistence on FMG 7.6, and exact FAZ -> FMG -> FGT -> ADOM ordering.',
          difficulty: 'Principal'
        },
        {
          q: 'What three FortiManager CLI integrity commands must pass cleanly before upgrading FortiManager or promoting an ADOM, and why does `ADOM Upgrade Readiness` fail in Workspace mode?',
          a: 'Direct Answer: Run `diagnose pm2 check-integrity all`, `diagnose dvm check-integrity`, and `diagnose cdb check adom-integrity` to catch corrupted database pointers before schema conversion; in Workspace mode, `ADOM Upgrade Readiness` stays disabled unless the ADOM is explicitly locked first.\n\nMechanics & Example: These `diagnose` commands are read-only checks; any database anomaly discovered after upgrade can halt the FMG upgrade mid-conversion, requiring full `.dat` backup restore.\n\nCommon Mistake: Skipping `pm2` integrity checks and relying purely on hypervisor snapshots without testing clean DB consistency.\n\nScoring Criteria: Recalls `pm2`/`dvm`/`cdb` integrity checks and Workspace lock prerequisite for Readiness checks.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Pre-Flight FMG 7.6 Integrity Audit & Mixed-ADOM Migration Staging',
        objectives: [
          'Execute `pm2`, `dvm`, and `cdb` integrity checks and encrypted FMG backup.',
          'Lock a `7.4` ADOM in Workspace mode and interpret `ADOM Upgrade Readiness` parse findings.',
          'Stage a separate `7.6` pilot ADOM without breaking `7.4` branch installs.'
        ],
        steps: [
          'Run `diagnose pm2 check-integrity all`, `diagnose dvm check-integrity`, and `diagnose cdb check adom-integrity` on FMG CLI and confirm zero errors.',
          'Take encrypted backup via `execute backup all-settings sftp ...`.',
          'Lock `ADOM-CORP-74` and execute `ADOM Upgrade Readiness` targeting 7.6; record any flagged deprecated `ssl.root` or `2GB proxy` rules.',
          'Failure injection: Attempt to push a 7.4 package containing `ssl.root` to a 7.6.3 test VM to observe CLI parse rejection in Install Log, then move the 7.6.3 VM to `ADOM-PILOT-76` to validate clean Install Preview.'
        ]
      },
      references: [
        { label: 'FortiManager 7.6.0 ADOM Version Support Matrix', url: 'https://docs.fortinet.com/document/fortimanager/7.6.0/administration-guide/203775/adom-version-support-matrix' },
        { label: 'FortiManager 7.4.9 Managing ADOMs', url: 'https://docs.fortinet.com/document/fortimanager/7.4.9/administration-guide/731405/managing-adoms' },
        { label: 'FortiManager 7.6 Documentation Library', url: 'https://docs.fortinet.com/product/fortimanager/7.6' }
      ]
    }
  );

  // ===========================================================================
  // TOPIC 11: forti-b3-fmg-workspace-locking-install
  // ===========================================================================
  addTopic(
    CAT_LIFECYCLE,
    SUB_FMG_LIFECYCLE,
    {
      id: 'forti-b3-fmg-workspace-locking-install',
      title: 'FortiManager Workspace Locking, Install Preview Diffs & Policy Package Validation Gates',
      level: 'Principal',
      studyTime: '60 min',
      tags: ['FortiManager', 'Workspace Mode', 'Per-ADOM', 'Per-Policy', 'Workflow', 'Install Preview', 'Policy Check'],
      reviewDate: '2026-12-17',
      designBrief: 'Choose between Per-ADOM, Per-Policy, and Workflow Workspace locking modes while enforcing mandatory Policy Consistency Checks and Install Preview diff gates before device installation.',
      overview: 'In multi-engineer FortiManager environments, concurrent edits without Workspace locking silently overwrite colleagues’ Policy Packages or Device Manager changes. Choosing the right Workspace granularity—Per-ADOM (`normal`), Per-Policy/Object (`per-policy`), or peer-reviewed `workflow` mode—balances release velocity against shared-object contention. Equally critical is separating database `Save` from `Install Wizard`, executing `Policy Consistency Check`, and gating every push on per-device `Install Preview` CLI diffs so an unintended interface mapping or `Install Device Settings (only)` error never deletes routes or access rules.',
      keyConcepts: [
        {
          term: 'Workspace Mode Granularity (`normal` vs `per-policy` vs `workflow`)',
          detail: '`workspace-mode normal` locks an entire ADOM to one admin at a time (simple, high contention in large teams). `per-policy` (enabled via `set workspace-mode per-policy` or Per-ADOM lock overrides) lets Admin A lock Policy Package X while Admin B edits Device Manager or Package Y—though editing shared ADOM Objects still blocks conflicting writes. `workflow` adds mandatory session diff capture and Approver sign-off before committing to the ADOM DB.'
        },
        {
          term: 'Shared ADOM Objects vs Package Contention',
          detail: 'Even in `per-policy` workspace mode, modifying a shared `Firewall Address` or `Normalized Interface` referenced across 20 regional packages creates cross-team dependency locks; standardize dedicated per-region object prefixes (`BR04_LAN`) vs global read-only objects (`CORP_DNS`).'
        },
        {
          term: 'Install Preview vs Policy Check (`Policy Consistency Check`)',
          detail: '`Policy Consistency Check` analyzes shadowed rules, duplicate addresses, and missing UTM objects inside FMG’s DB. **Install Preview** renders the exact delta CLI lines FortiManager will push over FGFM to EACH target device—catching missing per-device dynamic mappings or unexpected `delete` statements before a single packet changes.'
        },
        {
          term: 'Device Settings vs Policy Package Install Scope',
          detail: 'Running `Install Device Settings (only)` pushes ONLY Device Manager edits (static routes, BGP, interface IPs), leaving ADOM Policy Package edits queued (`Modified`); running `Install Policy Package & Device Settings` pushes both. Never mix pending routing edits from another engineer into an unrelated policy push without inspecting the Device Preview diff.'
        }
      ],
      architectureDetails: [
        'Topology & Operational Workflow: A 6-engineer SecOps/NetOps team manages 80 branch firewalls across two regional Policy Packages (`PKG-EMEA`, `PKG-AMER`) inside `ADOM-CORP-76` with `workspace-mode workflow` (or `per-policy`). Engineer A creates a session, edits `PKG-EMEA`, saves, runs `Policy Consistency Check`, submits for approval, and executes `Install Wizard -> Install Preview` on a single canary branch (`BR-01`) before regional rollout.',
        'GUI & CLI Inspection Surfaces: Configure workspace mode globally (`config system global -> set workspace-mode {disabled | normal | workflow | per-adom}`) or inspect active locks via GUI (`ADOM Lock` / `Session List > View Diff`) and CLI (`diagnose system admin-session list`, `diagnose cdb lock list`, `diagnose dvm device list`).',
        'Force-Unlock Danger: Breaking another admin’s lock (`Unlock` override by Super_User) discards ALL their unsaved workspace edits immediately without merging! Always identify the lock owner (`diagnose system admin-session list`), contact them to save/commit or export diffs, and reserve force-unlock strictly for crashed/abandoned sessions.',
        'Preconditions & Operational Risk Warning: Never select `Install Wizard > Install Now` blindly without opening **Install Preview** for at least the pilot/canary unit AND verifying zero unexpected `unset`, `delete`, or management-interface (`port1`/`mgmt`) mutations. If a preview attempts to delete dozens of active rules, STOP—that signals an out-of-sync device import or overwritten package assignment.',
        'Deterministic Rollback Procedure: (1) If an engineer discovers an unintended shared object change BEFORE installing, click `Revert` (unlock without saving in Workspace mode) or reject the pending Workflow session; (2) If a bad Policy Package install already completed on `BR-01`, open `Device Manager > Revision History`, revert the Package/ADOM revision OR select the previous device revision in `Revision Diff -> Revert` and re-install ONLY to `BR-01` after verifying clean Install Preview.'
      ],
      cliConfigs: [
        {
          title: 'Configure FortiManager Workspace Mode & Inspect Active Locks / Admin Sessions',
          platform: 'FortiManager 7.6 CLI (`config system global`)',
          code: `# 1. Inspect current workspace & ADOM locking settings
get system global | grep -E "workspace-mode|adom-mode"

# Enable Workspace mode (normal = per-ADOM lock; workflow = lock + approval sessions)
config system global
  set workspace-mode workflow
  # Optional: increase idle lock timeout cautiously (default 15 min)
  set admin-lock-timeout 30
end

# 2. Check who currently holds ADOM / Policy Package / Device locks
diagnose cdb lock list
diagnose system admin-session list

# 3. Verify package assignments & pending install status across devices
diagnose dvm device list
diagnose pm2 check-integrity ADOM-CORP-76`
        },
        {
          title: 'Verify Install Task Execution via FMG JSON-RPC API & Emergency Lock Cleanup',
          platform: 'FortiManager JSON-RPC Pattern (Read-Only Gate) + Rollback CLI',
          code: `# Example JSON-RPC payload to inspect lock & task status via /jsonrpc (use <TOKEN>, HTTPS only)
# {
#   "method": "get",
#   "params": [{ "url": "/dvmdb/adom/ADOM-CORP-76/workspace/lockinfo" }],
#   "session": "<FMG-SESSION-TOKEN>",
#   "id": 1
# }
# {
#   "method": "exec",
#   "params": [{
#     "url": "/securityconsole/install/preview",
#     "data": {
#       "adom": "ADOM-CORP-76",
#       "scope": [{ "name": "BR-01", "vdom": "root" }],
#       "flags": ["preview"]
#     }
#   }],
#   "session": "<FMG-SESSION-TOKEN>",
#   "id": 2
# }

# Deterministic CLI Check of Recent Install Tasks & Errors
diagnose debug task list
diagnose debug task detail <task-id>

# Emergency Rollback of Workspace Lock (ONLY after confirming owner saved/abandoned work)
# execute system admin-session kill <session-id>`
        }
      ],
      expected: 'Simulated evidence: `diagnose cdb lock list` shows Engineer A holding a lock solely on `PKG-EMEA` while `PKG-AMER` remains editable (`per-policy` / separate ADOM). Install Preview JSON-RPC / GUI output for `BR-01` renders exactly `+ edit 42` (`allow HTTPS to 10.40.10.20`) and zero `delete` commands on management or routing stanzas.',
      troubleshooting: [
        {
          symptom: 'Engineer B clicks Install Wizard to push an urgent firewall rule to `BR-12`, and Install Preview unexpectedly includes a deleted BGP neighbor and altered `wan1` static route.',
          causes: [
            'Engineer A had earlier modified `BR-12` in Device Manager without installing (`Device DB: Modified`); choosing `Install Policy Package & Device Settings` bundles ALL pending Device Manager changes on `BR-12`, not just Engineer B’s policy rule.',
            'Simulated evidence: Install Preview CLI diff shows `- config router bgp` lines outside Engineer B’s change ticket scope.'
          ],
          resolution: [
            'Cancel the Install Wizard immediately (`Cancel`). Inspect Device Manager revision diff on `BR-12` to identify Engineer A’s pending device-level edit, either revert/separate it or obtain Engineer A’s sign-off before running `Install Policy Package (only)` or full combined push.'
          ]
        },
        {
          symptom: 'CI/CD Ansible or Terraform pipeline fails against FortiManager with `adom is locked by another user` during an urgent outage.',
          causes: [
            'A GUI engineer opened `ADOM-CORP-76` in Workspace mode, acquired the lock, and went offline without unlocking, leaving `diagnose cdb lock list` held until `admin-lock-timeout` expires.',
            'Simulated evidence: FMG JSON-RPC returns error `-10134: Workspace lock failed` and `diagnose cdb lock list` shows active session held by `admin_gui`.'
          ],
          resolution: [
            'Confirm with `admin_gui` whether uncommitted changes exist; if unsaved work can be discarded or exported, save/commit or run `execute system admin-session kill <id>` to release the lock cleanly, and structure CI/CD pipelines to acquire/commit/unlock atomically with `finally` blocks.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can `Install Policy Package & Device Settings` push changes you never touched, and what two checks in FortiManager catch that before a branch goes offline?',
          a: 'Direct Answer: FortiManager separates the Device Manager DB (routes, interfaces, BGP) from the ADOM Policy Package DB; installing to a device deploys ALL pending queued deltas in BOTH databases unless scoped explicitly.\n\nPrevention Checks: 1) Check `Device Manager > Config Status` (`Modified` vs `Synchronized`) before starting; 2) Always run **Install Preview** for the target device and inspect every generated CLI stanza (`+`, `-`, `config router`, `config system interface`)—never blindly trust `Policy Consistency Check` alone.\n\nCommon Mistake: Thinking `Policy Consistency Check` validates per-device CLI deletions or pending Device Manager routing changes.\n\nScoring Criteria: Separates Device DB vs Policy Package DB, explains Install Preview vs Policy Check, and identifies `Modified` device status.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the operational difference between breaking a Workspace lock (`Unlock` override) and rejecting a Workflow session, and how should automation pipelines interact with Workspace mode?',
          a: 'Direct Answer: Force-unlocking a Workspace discards unsaved RAM edits of the lock owner instantaneously without an audit diff, whereas Workflow mode stores discrete named sessions whose diffs can be reviewed, rejected, or reordered safely. Automation pipelines must explicitly lock, execute, save/commit, and unlock inside a `try/finally` block.\n\nMechanics & Example: In Workflow mode, wait until dependency chains (e.g., Session 42 referencing an object created in Session 41) are resolved before discarding Session 41, or Session 42 will also drop.\n\nCommon Mistake: Enabling `workspace-mode normal` without updating Terraform/Ansible providers to lock/unlock around runs.\n\nScoring Criteria: Contrasts raw lock vs Workflow session auditability and explains automation lock/commit/unlock lifecycle.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Enforce Workspace Locking, Catch Hidden Device DB Deltas in Install Preview',
        objectives: [
          'Enable `workspace-mode workflow` and inspect live locks with `diagnose cdb lock list`.',
          'Stage a competing Device Manager edit vs Policy Package edit and catch the unintended delta in Install Preview.'
        ],
        steps: [
          'Enable `workspace-mode workflow` on lab FortiManager and open Session 1 (`BR-01` static route edit in Device Manager, saved but NOT installed).',
          'Open Session 2, add Policy Rule 55 to `PKG-EMEA`, and launch Install Wizard targeting `BR-01`.',
          'Inspect **Install Preview** and verify the static route change from Session 1 appears alongside Rule 55.',
          'Failure injection: Test a missing Normalized Interface mapping for `BR-01` to observe validation failure, then cancel Install, revert the unwanted Device DB delta, and complete clean preview & install.'
        ]
      },
      references: [
        { label: 'FortiManager 7.6.4 Workspace Guide', url: 'https://docs.fortinet.com/document/fortimanager/7.6.4/administration-guide/233813/workspace' },
        { label: 'FortiManager 7.4.9 Workflow Mode', url: 'https://docs.fortinet.com/document/fortimanager/7.4.9/administration-guide/424502/workflow-mode' },
        { label: 'FortiManager 7.4.9 Installing Policy Packages & Device Settings', url: 'https://docs.fortinet.com/document/fortimanager/7.4.9/administration-guide/153046/installing-policy-packages-and-device-settings' },
        { label: 'FortiManager 7.4.9 Sequence of Operations for Installation', url: 'https://docs.fortinet.com/document/fortimanager/7.4.9/administration-guide/680244/sequence-of-operations-for-installation-to-managed-devices' }
      ]
    }
  );

  // ===========================================================================
  // TOPIC 12: forti-b3-fmg-drift-revision-recovery
  // ===========================================================================
  addTopic(
    CAT_LIFECYCLE,
    SUB_FMG_LIFECYCLE,
    {
      id: 'forti-b3-fmg-drift-revision-recovery',
      title: 'FortiManager Configuration Drift & Recovery: Retrieve vs Auto-Update, ADOM Revision Revert vs Local Restore',
      level: 'Architect',
      studyTime: '60 min',
      tags: ['FortiManager', 'Config Drift', 'Auto-Update', 'Retrieve Config', 'ADOM Revision', 'Recovery', 'FGFM'],
      reviewDate: '2026-12-17',
      designBrief: 'Reconcile local emergency FortiGate edits without wiping production rules and pick the exact recovery mechanism—Retrieve/Import, ADOM Revision Revert, or emergency FortiGate config restore—based on blast radius.',
      overview: 'When an on-call engineer logs into a FortiGate GUI directly during a 02:00 outage to add a policy or fix BGP, FortiManager flags the appliance `Modified` (`Out-of-Sync`). Understanding the three-way split between **Auto-Update** (which automatically syncs local Device DB revisions on FMG), **Retrieve Config** (manual pull), **Policy Package Import** (updating the shared ADOM Policy DB), **ADOM Revision Revert**, and direct **`execute restore config`** on the FortiGate prevents the most common catastrophic FortiManager incident: blindly hitting Re-Install and deleting emergency fixes, or blindly reverting an ADOM revision and erasing 20 other branches’ approved changes.',
      keyConcepts: [
        {
          term: 'Auto-Update vs Manual Retrieve vs Policy Package Sync',
          detail: 'By default (`auto-update enable` via FGFM), when a FortiGate is edited locally, FMG automatically pulls a new Device Manager Revision (`R+1`) so `Device Settings` show `Synchronized`—HOWEVER, the **Policy Package Status** turns `Modified` (`Out-of-Sync`)! Auto-Update NEVER updates the ADOM Policy Package automatically; without **Import Policy** or manual package editing, the next FMG push STILL deletes the local firewall rule.'
        },
        {
          term: 'Retrieve Config (`Retrieve`) Danger on Shared Objects',
          detail: 'Running `Retrieve Config` in Device Manager updates FMG’s Device DB to match the live FortiGate, while running `Import Policy` pulls live rules into the ADOM Policy & Objects DB—which can overwrite or rename shared ADOM objects (`CORP_WEB`) if the local admin altered an existing object instead of creating a new scoped one.'
        },
        {
          term: 'ADOM Database Revision Revert vs Device Revision Revert',
          detail: 'Reverting an **ADOM Revision** rolls back the ENTIRE ADOM’s Policy & Objects DB (`ALL` policy packages and shared objects in that ADOM) to an earlier timestamp, destroying newer approved edits made for other sites! Reverting a **Single-Device Revision** (`Device Manager > Revision History > Revert`) rolls back only that one device’s Device DB—and still requires an Install task to change the live appliance.'
        },
        {
          term: 'Emergency `execute restore config` When FMG Is Unreachable',
          detail: 'If a bad FMG push severs FGFM TCP/541 reachability to a remote FortiGate (`status: offline` in FMG), FMG cannot push a rollback! Operators must log into the FortiGate via OOB/console (`execute restore config` from pre-change backup) and then run `Retrieve Config` in FMG once FGFM reconnects so FMG doesn’t immediately re-push the broken revision.'
        }
      ],
      architectureDetails: [
        'Three-Way State Model: State 1 = Live FortiGate running config (`show firewall policy`); State 2 = FMG Device Manager DB (`Revision R14`); State 3 = FMG ADOM Policy & Objects DB (`PKG-BRANCH-CORP v12`). Drift reconciliation ALWAYS compares all three states (`View Diff` between `R13` baseline, `R14` emergency live edit, and `PKG-BRANCH-CORP v12`) before deciding whether to import, replicate manually, or overwrite.',
        'GUI & CLI Inspection Surfaces: Inspect device sync (`Synchronized` vs `Modified` vs `Conflict`) and package sync (`Installed` vs `Modified`) in `Device Manager > Managed Devices`. On FortiManager CLI, inspect revision history and object diffs with `diagnose dvm device list`, `diagnose fgfm session-list`, and FortiGate `get system central-management` / `diagnose fdsm central-mgmt-status`.',
        'Why Manual Replication Often Beats `Import Policy`: When only 1–2 emergency firewall policies were added locally on a FortiGate, inspecting the `Revision Diff` in Device Manager and manually adding those exact rules cleanly into the ADOM Policy Package (with approved corporate naming & per-device mappings) is far safer than running `Import Policy`, which risks importing duplicate address objects or altering rule UUIDs across shared packages.',
        'Preconditions & Operational Risk Warning: NEVER enable `Read-Write` local changes on FortiManager-managed FortiGates without a documented emergency SOP; set `config system central-management -> set mode backup` ONLY if FMG is purely an archive/read-only observer (`normal` mode is standard for active management). Never run `ADOM Revision Revert` to undo a single-site mistake in a multi-tenant/multi-branch ADOM.',
        'Deterministic Rollback Procedure: (1) If an unwanted local edit occurred on `BR-09`, inspect `Device Manager > Revision Diff` (`R13` vs `R14`); if unauthorized, run `Install Policy Package` ONLY to `BR-09` after confirming Install Preview shows solely removing the unauthorized delta; (2) If an emergency FMG push knocked `BR-09` offline from FGFM, restore `BR-09` locally via OOB/console (`execute restore config ...`), wait for FGFM `UP`, execute **Retrieve Config** in FMG so Device DB matches recovered state, and reconcile the Policy Package cleanly before any future push.'
      ],
      cliConfigs: [
        {
          title: 'FortiGate & FortiManager Central-Mgmt Sync Mode & Drift Inspection Commands',
          platform: 'FortiOS CLI + FortiManager CLI (7.4 / 7.6)',
          code: `# --- ON MANAGED FORTIGATE ---
# Verify FGFM tunnel state, FMG serial ownership & management mode
get system central-management
diagnose fdsm central-mgmt-status
# Note: 'mode normal' = FMG manages; 'mode backup' = FGT manages locally, FMG logs revisions only

# Save pre-change local recovery baseline on FortiGate before risky FMG pushes
execute backup config tftp br09-pre-change.conf 10.250.5.50

# --- ON FORTIMANAGER ---
# Inspect FGFM connectivity & device/config sync flags
diagnose fgfm session-list
diagnose dvm device list | grep -A 5 "BR-09"
diagnose cdb check policy-packages ADOM-CORP-76`
        },
        {
          title: 'Emergency Local FortiGate Restore + Post-Recovery FMG Reconciliation Flow',
          platform: 'FortiOS OOB Recovery CLI (When FGFM TCP/541 Is Severed)',
          code: `# 1. On BR-09 via OOB/Console after a bad FMG push broke WAN/FGFM routing:
execute restore config tftp br09-pre-change.conf 10.250.5.50
# Confirm reboot & restored connectivity:
get router info routing-table all
diagnose fdsm central-mgmt-status    # Wait for FGFM status: Connected / Registered

# 2. IMMEDIATELY on FortiManager BEFORE pushing any new packages:
#    Device Manager -> BR-09 -> Revision History -> Retrieve Config (syncs FMG Device DB to BR-09)
#    Compare Policy Package Diff -> fix the broken rule/route in FMG ADOM DB first!
#    Run Install Preview on BR-09 -> verify 0 route/WAN deletions before re-syncing Policy Status.`
        }
      ],
      expected: 'Simulated evidence: On `BR-09`, `diagnose fdsm central-mgmt-status` transitions from `Disconnected` back to `Registered / Connected` following OOB `execute restore config`. After running **Retrieve Config** in FortiManager Device Manager, `BR-09` displays `Config Status: Synchronized` while `Policy Package Status` cleanly flags `Modified`, highlighting the exact single-policy diff prior to manual package reconciliation.',
      troubleshooting: [
        {
          symptom: 'An on-call engineer added emergency Firewall Policy `91` directly on `BR-09` GUI at 02:00. FortiManager shows Device Config `Synchronized`, so another engineer assumes FMG absorbed the rule and pushes an unrelated rule at 09:00—wiping out Policy `91`!',
          causes: [
            'FMG `Auto-Update` silently created a new Device Manager Revision containing Policy `91` (making Device Config Status read `Synchronized`), while `Policy Package Status` turned `Out-of-Sync` / `Modified`. Pushing from ADOM Policy Package overwrote the live firewall with the ADOM DB lacking Policy `91`.',
            'Simulated evidence: FMG `Install Log` for the 09:00 job shows `- delete 91` inside `config firewall policy`.'
          ],
          resolution: [
            'Immediately open `BR-09 > Revision History` in FMG Device Manager, view the Auto-Update revision `R+1` prior to the 09:00 overwrite, copy exact Policy `91` specs into the shared ADOM Policy Package (or restore the pre-09:00 revision temporarily if urgent), verify Install Preview `+ edit 91`, and install to `BR-09`.'
          ]
        },
        {
          symptom: 'To undo one mistaken object edit on `BR-05`, an admin restores yesterday’s ADOM Revision, and 30 other branches suddenly show `Modified` with missing rules approved yesterday afternoon.',
          causes: [
            'An ADOM Revision snapshot captures the ENTIRE ADOM Policy & Objects database; reverting it resets every policy package and object across all devices in that ADOM.',
            'Simulated evidence: `ADOM Revisions` audit log shows `Revert ADOM revision to Rev-18`, dropping Rev-19 and Rev-20 commits across unrelated packages.'
          ],
          resolution: [
            'Immediately locate the latest pre-revert ADOM revision (`Rev-20`) in `ADOM Revisions` (FMG retains historical snapshots!), restore `Rev-20` to recover the 30 branches’ approved intent, and then apply ONLY a targeted manual compensating fix to `BR-05`’s package/object.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can FortiManager show `Config Status: Synchronized` right after an engineer edits a firewall policy locally on a FortiGate—and why does the next Install still delete that emergency rule?',
          a: 'Direct Answer: Because FortiManager’s `Auto-Update` pulls local changes into the **Device Manager Revision DB** (making Device Config Status `Synchronized`), NOT into the **ADOM Policy & Objects Package DB** (which goes `Out-of-Sync`), so the next Policy Package Install overwrites the FortiGate back to the ADOM Package.\n\nMechanics & Fix: Check **Policy Package Status** separately from Device Config Status. Inspect the Auto-Update `Revision Diff` in Device Manager, manually recreate the approved rule (or run scoped `Import Policy`) inside the ADOM Policy Package, verify Install Preview preserves it, and push.\n\nCommon Mistake: Seeing `Synchronized` in Device Manager and assuming FMG automatically imported the local firewall policy into the ADOM Policy Package.\n\nScoring Criteria: Clearly distinguishes Auto-Update Device DB sync vs ADOM Policy Package DB ownership.',
          difficulty: 'Principal'
        },
        {
          q: 'When a bad FortiManager push breaks management connectivity (`FGFM TCP/541`) to a branch FortiGate, what happens if you restore the FortiGate backup locally via console without updating FortiManager afterwards?',
          a: 'Direct Answer: Restoring the local backup restores FGFM connectivity, after which FortiManager sees the FortiGate checksum mismatch (`Out-of-Sync`) and—if an admin clicks Install—re-pushes the exact same broken config.\n\nRecovery Sequence: 1) Execute `execute restore config` on the FortiGate via OOB/console; 2) Wait for `diagnose fdsm central-mgmt-status` to reconnect; 3) Immediately run **Retrieve Config** on FMG Device Manager and fix/revert the broken rule in the ADOM Policy Package FIRST before previewing and installing again.\n\nCommon Mistake: Fixing the device locally and forgetting to retrieve/correct the toxic delta inside FMG’s Policy DB.\n\nScoring Criteria: Connects local OOB restore -> FGFM reconnection -> mandatory FMG Retrieve + Package correction before next push.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Reconcile Local Drift (`Auto-Update` Trap) & Simulate OOB Restore Sync',
        objectives: [
          'Distinguish `Device Config Status` vs `Policy Package Status` after a local FortiGate GUI edit.',
          'Compare `View Diff` on an Auto-Update revision and reconcile into the ADOM Policy Package without object collisions.'
        ],
        steps: [
          'Ensure `BR-09` is `Synchronized` with FMG (`PKG-BRANCH` installed).',
          'Log directly into `BR-09` CLI/GUI and add Policy `91` permitting `10.90.0.0/24 -> 10.20.5.53` UDP/53.',
          'Observe FMG `Auto-Update` sync Device Config Status while `Policy Package Status` becomes `Modified`. Inspect `Install Preview` and confirm FMG proposes `delete 91`!',
          'Cancel Install, inspect `Revision Diff` to copy Policy `91` into `PKG-BRANCH`, re-run `Install Preview` confirming zero deletions, and verify clean installation.'
        ]
      },
      references: [
        { label: 'FortiManager 7.6.6 Viewing Configuration Status', url: 'https://docs.fortinet.com/document/fortimanager/7.6.6/administration-guide/804314/viewing-configuration-status' },
        { label: 'FortiManager 7.6.3 ADOM Revisions Guide', url: 'https://docs.fortinet.com/document/fortimanager/7.6.3/administration-guide/54616/adom-revisions' },
        { label: 'FortiOS 7.6.4 Configuration Backups and Reset', url: 'https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/702257/configuration-backups-and-reset' }
      ]
    }
  );

  // ===========================================================================
  // TOPIC 13: forti-b3-faz-ingestion-retention-sizing
  // ===========================================================================
  addTopic(
    CAT_LIFECYCLE,
    SUB_FAZ_SOC,
    {
      id: 'forti-b3-faz-ingestion-retention-sizing',
      title: 'FortiAnalyzer 7.6 Log Ingestion Sizing, Analytics vs Archive Curves & WAN-Outage OFTPS Queueing',
      level: 'Principal',
      studyTime: '60 min',
      tags: ['FortiAnalyzer 7.6', 'Storage Sizing', 'Analytics vs Archive', 'OFTP', 'miglogd', 'oftpd', 'RAID', 'Retention'],
      reviewDate: '2026-12-17',
      designBrief: 'Size FortiAnalyzer analytics (SQL) vs archive storage independently per ADOM, prevent RAID/disk quota saturation from noisy firewalls, and manage FortiGate `miglogd` disk spooling vs `oftpd` ingest bursts after WAN outages.',
      overview: 'FortiAnalyzer storage failures rarely result from raw disk failure; they happen when engineers size storage using marketing averages rather than separating **Analytics (indexed SQL)** from **Archive (compressed flat logs)**, leave one noisy ADOM uncapped until it starves sibling tenants, or neglect how FortiGate `miglogd` local disk buffering floods FortiAnalyzer `oftpd` when 100 branches recover from a regional WAN outage simultaneously.',
      keyConcepts: [
        {
          term: 'Analytics (Indexed SQL) vs Archive (Compressed) Storage Split',
          detail: 'Archive logs sit compressed on disk (often 5:1–10:1 depending on log type) for long-term compliance (e.g., 180–365 days), whereas Analytics logs are parsed into indexed PostgreSQL/ClickHouse-like SQL tables (typically 1.5x–3x larger than raw compressed archive!) for instant Log View queries and FortiView dashboards (typically 30–60 days). Setting both to 365 days explodes disk and SQL IOPS requirements.'
        },
        {
          term: 'ADOM Disk Quota & High-Watermark Purge Policies',
          detail: 'Under `System Settings > Storage Info` / `ADOM Log Storage Policy`, assign explicit per-ADOM GB quotas and distinct Analytics vs Archive ratios (`analytics-max-days`, `archive-max-days`, `disk-space`). When an ADOM hits its purge threshold (typically 80–90% full), FortiAnalyzer deletes oldest logs FIFO—if `Allocate` quotas aren’t isolated, one firewall logging `accept` on every DNS packet can flush another tenant’s security audit trail.'
        },
        {
          term: 'FortiGate `miglogd` Buffering & Post-Outage OFTPS Burst',
          detail: 'When the WAN link to FortiAnalyzer drops, FortiGates with local SSD/flash (`log-disk enable` + `upload-option store-and-upload` or `realtime`) spool unsent logs locally in `/var/log` queue. When WAN recovers, all 100 branches blast buffered logs over OFTP (TCP/514 TLS) into FortiAnalyzer `oftpd`, spiking disk I/O and log-insert delay (`sqlplugind`).'
        },
        {
          term: 'Log-Insert Lag vs Ingestion Capacity (Logs/Sec & GB/Day)',
          detail: 'Peak logs-per-second (LPS) during a DDoS/scan or post-WAN burst can overwhelm SQL indexing (`sqlplugind`) even when plenty of disk TB remain. Separate **ingest receive rate (`oftpd`)** from **SQL indexing queue (`diagnose sql status sqlplugind`)**.'
        }
      ],
      architectureDetails: [
        'Capacity Sizing Formula & Addressing: 80 branches generate 18 GB/day raw logs combined (measured via `diagnose log device` on FAZ `10.250.5.21`). Requirement: 30 days fast SQL Analytics + 180 days Archive + 25% growth/burst headroom + RAID-6/10 overhead. Analytics footprint: 18 GB * 30 * 1.8 (SQL index expansion factor—verify actual observed ratio in `System Settings > Storage`) = ~972 GB; Archive footprint (compressed ~0.25x raw or measured GB/day post-compression): verify actual `Data` vs `Archive` bytes in FAZ Storage Info BEFORE purchasing disks, never guess!',
        'GUI & CLI Inspection Surfaces: On FortiAnalyzer, inspect per-device/per-ADOM disk consumption, oldest available Analytics/Archive dates, and RAID status via `get system status`, `diagnose system raid status`, `diagnose log device`, `diagnose test application oftpd 3`, and `diagnose sql status sqlplugind`. On FortiGate, check `diagnose test application miglogd 4` and `diagnose log fortianalyzer queue`.',
        'Noisy-Log Suppression at Policy Layer: Before buying terabytes of FAZ storage, audit top talkers (`diagnose log device` sorted by MB/day): switching internal benign DNS/NTP allow rules from `set logtraffic all` to `set logtraffic utm` (or removing redundant session-start logging where `logtraffic-start` isn’t required) often cuts raw GB/day by 40–60% without losing security visibility.',
        'Preconditions & Operational Risk Warning: NEVER expand an ADOM’s Analytics retention window backwards (`Rebuilding SQL DB`) on a busy production FAZ during business hours—`sql-rebuild` hammers disk IOPS and can delay live SOC alerting by hours. Always maintain >=15–20% unallocated system reserve across the FAZ disk pool.',
        'Deterministic Rollback & Saturation Containment: (1) If one noisy firewall saturates FAZ disk or SQL queue during an incident, temporarily throttle or drop non-security `traffic` logs for that noisy policy on the FortiGate (`set logtraffic utm`), or adjust `ADOM Storage Policy` to tighten Analytics days (`30 -> 14`) while preserving Archive days (`180`); (2) If `oftpd` stalls after a massive multi-branch burst, inspect `diagnose sql status sqlplugind` before considering `diagnose test application oftpd 99` (which restarts OFTP connections cleanly).'
      ],
      cliConfigs: [
        {
          title: 'FortiAnalyzer 7.6 ADOM Log Storage Policy, Quota Isolation & FortiGate Queue Tuning',
          platform: 'FortiAnalyzer 7.6 CLI + FortiOS 7.6 CLI',
          code: `# --- ON FORTIANALYZER 7.6 ---
# Configure separate Analytics vs Archive retention & quota per ADOM
config system log-storage policy
  edit "ADOM-CORP-76"
    set log-interval 0
    set analytics-max-days 30
    set archive-max-days 180
    set disk-space 2048000     # 2 TB strict ceiling in MB to isolate from sibling ADOMs
    set data-policy-usage 85   # Warn/purge oldest FIFO at 85%
  next
end

# --- ON FORTIGATE 7.6 ---
# Reliable TLS OFTP upload + local disk spooling during WAN outages
config log fortianalyzer setting
  set status enable
  set server "10.250.5.21"
  set upload-option realtime
  set reliable enable
  set enc-algorithm high
end`
        },
        {
          title: 'FortiAnalyzer Ingestion, SQL Lag, RAID Health & FortiGate Spool Diagnostics',
          platform: 'FortiAnalyzer 7.6 CLI + FortiOS Diagnostic CLI',
          code: `# --- ON FORTIANALYZER ---
# 1. Inspect ADOM disk usage, per-device GB/day rate & oldest indexed dates
diagnose log device
diagnose system logdisk usage
diagnose system raid status

# 2. Inspect connected FortiGates (OFTP TCP/514 sessions & RX packet counts)
diagnose test application oftpd 3

# 3. Check SQL insertion lag (if analytics dashboards lag behind live events)
diagnose sql status sqlplugind
diagnose test application sqlplugind 2

# --- ON FORTIGATE ---
# 4. Inspect local buffered log queue waiting to flush to FAZ after WAN recovery
diagnose test application miglogd 4
execute log fortianalyzer test-connectivity`
        }
      ],
      expected: 'Simulated evidence: `diagnose log device` reports `BR-01` ingesting `0.35 GB/day`, `Analytics oldest: 30 days`, `Archive oldest: 180 days`. `diagnose test application oftpd 3` displays all 80 FortiGates `Connected` over TLS, and `diagnose sql status sqlplugind` shows `queue: 0` (zero SQL insertion backlog). On FortiGate after WAN recovery, `diagnose test application miglogd 4` shows buffered disk logs draining steadily to `0 pending`.',
      troubleshooting: [
        {
          symptom: 'Compliance auditor asks for a 90-day Log View traffic report, and FortiAnalyzer returns zero rows beyond Day 30 even though `System Settings > Storage` shows 180 days of logs stored.',
          causes: [
            'The ADOM Storage Policy keeps Analytics (SQL-indexed, directly queryable in Log View) for 30 days while compressing Days 31–180 strictly in Archive storage.',
            'Simulated evidence: `diagnose log device` confirms `Analytics range: 30 days`, `Archive range: 180 days`.'
          ],
          resolution: [
            'Do NOT blindly expand Analytics on production without disk headroom; instead, retrieve/import the specific compressed Archive log window for the target device (`Log View > Log Browse > Download/Import` or query on a dedicated historical analysis ADOM/VM) and adjust future ADOM Analytics days only after sizing extra storage.'
          ]
        },
        {
          symptom: 'Following a 4-hour regional MPLS outage across 40 branches, WAN recovers cleanly yet FortiAnalyzer FortiView and SOC alerts lag 50 minutes behind real time.',
          causes: [
            'All 40 branches spooled logs locally in `miglogd` disk queues and flushed 4 hours of buffered traffic simultaneously into `oftpd`, creating a multi-million-row SQL insertion backlog in `sqlplugind`.',
            'Simulated evidence: `diagnose test application oftpd 3` shows high RX rates while `diagnose sql status sqlplugind` displays a massive pending insert queue.'
          ],
          resolution: [
            'Verify Disk IOPS & CPU (`diagnose system top` / `diagnose system raid status`) are healthy and allow `sqlplugind` to drain the queue without restarting FAZ (which drops in-memory buffers). Long-term, tune noisy `logtraffic all` rules on branches to `utm` and stagger upload bandwidth limits if supported.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does sizing FortiAnalyzer strictly by "10 GB/day * 180 days = 1.8 TB" fail in production, and what three factors must you calculate separately?',
          a: 'Direct Answer: Analytics (SQL-indexed) and Archive (compressed) have completely different byte expansion ratios, disk IOPS profiles, and retention windows—plus you must budget ADOM isolation quotas and RAID/headroom reserve.\n\nCalculation Breakdown: 1) Measure representative Analytics GB/day (indexed SQL typically expands compressed logs) for your interactive query window (e.g., 30–60 days); 2) Separately calculate compressed Archive GB/day for long-term compliance (e.g., 180–365 days); 3) Add 20–30% burst/growth reserve and verify RAID-6/10 usable TB and sustained LPS IOPS.\n\nCommon Mistake: Assuming Archive compression applies to searchable Analytics SQL tables.\n\nScoring Criteria: Separates Analytics SQL vs compressed Archive sizing, accounts for burst LPS/IOPS, and includes ADOM quota isolation.',
          difficulty: 'Principal'
        },
        {
          q: 'During a FortiAnalyzer WAN outage, where do FortiGate logs go, and how do you distinguish an OFTP transport failure from a SQL indexing backlog once connectivity restores?',
          a: 'Direct Answer: FortiGates with local disk spool unsent logs in `miglogd` (`store-and-upload` / `realtime` queue); after recovery, compare `diagnose test application oftpd 3` (transport receipt) against `diagnose sql status sqlplugind` (SQL indexing queue).\n\nDiagnostics: If `oftpd 3` shows active TCP/514 connections and incrementing received packets while dashboards stay empty, `oftpd` is working and `sqlplugind` is backlogged draining the post-outage burst. If `oftpd 3` shows the device disconnected, debug FortiGate `miglogd 4` and certificate/NAT reachability.\n\nCommon Mistake: Restarting `oftpd` (`oftpd 99`) when the bottleneck is actually `sqlplugind` SQL insertion.\n\nScoring Criteria: Separates `miglogd` spool -> `oftpd` receipt -> `sqlplugind` SQL indexing with exact CLI checks.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Model ADOM Storage Quotas & Trace `miglogd` -> `oftpd` -> `sqlplugind` Pipeline',
        objectives: [
          'Configure isolated Analytics (30d) vs Archive (180d) retention and strict `disk-space` cap per ADOM.',
          'Simulate a FortiAnalyzer reachability outage and observe `miglogd` local spool drain into `oftpd`.'
        ],
        steps: [
          'Apply `config system log-storage policy` on FAZ ADOM with 30-day Analytics, 180-day Archive, and explicit `disk-space` quota.',
          'Verify live FortiGate OFTP session via `diagnose test application oftpd 3` and `execute log fortianalyzer test-connectivity`.',
          'Failure injection: Block TCP/514 temporarily toward FAZ, generate 200 synthetic traffic/UTM hits on FortiGate, and observe pending spool growth via `diagnose test application miglogd 4`.',
          'Remove the TCP/514 block, watch `miglogd` drain to `0`, and verify `diagnose sql status sqlplugind` + `diagnose log device` ingest totals.'
        ]
      },
      references: [
        { label: 'FortiAnalyzer 7.6.0 Configuring Log Storage', url: 'https://docs.fortinet.com/document/fortianalyzer/7.6.0/administration-guide/857726/configuring-log-storage' },
        { label: 'FortiAnalyzer 7.6.6 Configuring Log Storage Policy', url: 'https://docs.fortinet.com/document/fortianalyzer/7.6.6/administration-guide/743670/configuring-log-storage-policy' },
        { label: 'FortiAnalyzer 7.4.5 Analytics and Archive Logs', url: 'https://docs.fortinet.com/document/fortianalyzer/7.4.5/administration-guide/761825/analytics-and-archive-logs' }
      ]
    }
  );

  // ===========================================================================
  // TOPIC 14: forti-b3-faz-event-handlers-siem-soc
  // ===========================================================================
  addTopic(
    CAT_LIFECYCLE,
    SUB_FAZ_SOC,
    {
      id: 'forti-b3-faz-event-handlers-siem-soc',
      title: 'FortiAnalyzer 7.6 SOC Event Handlers, Correlation Filters, Playbooks & SIEM Syslog/CEF Forwarding',
      level: 'Principal',
      studyTime: '60 min',
      tags: ['FortiAnalyzer 7.6', 'Event Handlers', 'FortiSoC', 'Playbooks', 'SIEM', 'Syslog', 'CEF', 'logfwd'],
      reviewDate: '2026-12-17',
      designBrief: 'Build noise-resistant FortiAnalyzer SOC Event Handlers and automated Playbook webhooks while engineering reliable TCP/TLS log forwarding (`logfwd`) to Microsoft Sentinel or Splunk SIEM.',
      overview: 'Collecting gigabytes of FortiGate telemetry in FortiAnalyzer delivers zero security value if SOC teams drown in ungrouped single-packet alerts or lose logs along the SIEM forwarding pipeline. FortiAnalyzer 7.6 separates real-time Event Handler correlation (Basic Filter vs Data Selector SQL correlation with `group-by` aggregation and suppression), FortiSoC Playbook connectors (automated Slack/Teams/Webhook or FortiGate IP quarantine via FortiAnalyzer), and outbound `config system log-forward` (`syslog` / `cef` over reliable TCP/TLS). Mastering all three layers—plus diagnosing `logfwd` pipeline drops—ensures deterministic SOC MTTD/MTTR.',
      keyConcepts: [
        {
          term: 'Event Handler Types: Basic Filter vs Correlation (Data Selector)',
          detail: 'Basic Event Handlers match single log attributes (`logid==0100032001` or `severity>=high`) and aggregate via `Group By` (`srcip`, `devid`) over a sliding time window (`threshold` occurrences in `N` minutes) to suppress alert floods. Correlation Handlers link multi-log patterns (e.g., failed admin logins followed by successful admin login from a new country within 10 minutes).'
        },
        {
          term: 'FortiSoC Playbook Triggers & Guardrails',
          detail: 'Playbooks bind to Event Handler triggers (`ON_EVENT`) to enrich IOCs, send webhook/SIEM tickets, or invoke FortiGate Quarantine connectors. Always include **deduplication**, **allowlist exclusions** (management jump hosts/NAT gateways), and **approval gates** on automated block playbooks so a misconfigured scanner cannot self-quarantine your FortiManager or Core router.'
        },
        {
          term: 'Reliable SIEM Log Forwarding (`config system log-forward`)',
          detail: 'Using `set fwd-server-type syslog` (or `cef`), `set fwd-reliable enable` (switches UDP/514 to reliable TCP/TLS), `set fwd-max-delay realtime`, and `set fwd-log-source-ip original_ip` vs `faz_ip` controls how Splunk/Sentinel collectors attribute logs—`original_ip` preserves branch IP headers when collectors lack firewall NAT, while `faz_ip` avoids spoofing drops across routed firewalls.'
        },
        {
          term: 'Forwarding Filter Scoping (Log Volume Cost Control)',
          detail: 'Forwarding 100% of `traffic` logs to Sentinel/Splunk explodes SIEM ingestion licensing costs. Apply `log-filter` rules inside `config system log-forward` to stream `utm` (IPS/AV/Web/App), `event` (admin/HA/VPN/SD-WAN), and high-severity `anomaly` logs to SIEM while keeping bulk `traffic` telemetry searchable inside FortiAnalyzer.'
        }
      ],
      architectureDetails: [
        'Topology & Data Pipeline: Branch FortiGates -> OFTP TLS (`TCP/514`) -> FortiAnalyzer `10.250.5.21` (`oftpd` -> `sqlplugind` Analytics DB + `logfwd` egress queue) -> (1) FortiSoC Event Handler `SOC-BRUTE-FORCE-ADMIN` triggers Playbook webhook (`https://soar.example.invalid/webhook`); (2) `log-forward` profile `SIEM-SPLUNK-TLS` streams filtered `utm` + `event` logs in CEF/Syslog over reliable TCP (`port 6514`) to SIEM collector `10.250.30.50`.',
        'GUI & CLI Inspection Surfaces: Manage Event Handlers and Playbooks under `Incidents & Events > Event Monitor > Event Handler List` and `SOAR > Playbooks`. Inspect SIEM forwarding configuration and live daemon queue metrics on FAZ CLI via `get system log-forward`, `diagnose test application logfwd 2` (stats), `diagnose test application logfwd 3` (connection status), `diagnose test application logfwd 4` (filter metrics), and `diagnose test application logfwd 7`.',
        'Original-IP Spoofing Trap (`fwd-log-source-ip`): When `set fwd-log-source-ip original_ip` is set, FortiAnalyzer crafts packets with the remote branch FortiGate’s source IP (`10.101.0.1`)! Any stateful firewall or uRPF check between FAZ (`10.250.5.21`) and the SIEM collector (`10.250.30.50`) drops spoofed packets immediately—always use `set fwd-log-source-ip faz_ip` across routed boundaries (relying on `devname`/`devid` inside the syslog payload for attribution).',
        'Preconditions & Operational Risk Warning: Never attach an unthrottled Event Handler without `Group By` (`srcip`, `devid`) + `Notification Suppression` to an automated Playbook quarantine action—a noisy vulnerability scan can trigger thousands of concurrent API quarantine calls to FortiGate. Always test SIEM filters in a dedicated test ADOM or non-blocking webhook sandbox first.',
        'Deterministic Rollback Procedure: (1) If an Event Handler or Playbook fires false-positive quarantines, immediately disable the Playbook (`SOAR > Playbooks > Disable`) and Event Handler, then clear erroneous quarantined entries on FortiGate (`diagnose user banned-ip clear`); (2) If `logfwd` overwhelms SIEM ingestion or stalls FAZ buffers, toggle `config system log-forward -> edit 1 -> set mode disable` (or tighten `log-filter` to `event` + `utm` only) and verify `diagnose test application logfwd 3` clears.'
      ],
      cliConfigs: [
        {
          title: 'FortiAnalyzer 7.6 Reliable Syslog/CEF SIEM Log Forwarding with Volume Filters',
          platform: 'FortiAnalyzer 7.6 CLI (`config system log-forward`)',
          code: `config system log-forward
  edit 1
    set mode forwarding
    set server-name "SIEM-SPLUNK-COLLECTOR"
    set server-addr "10.250.30.50"
    set fwd-server-type syslog
    set server-port 6514
    set fwd-reliable enable
    set fwd-secure enable
    set fwd-max-delay realtime
    set fwd-facility local7
    # Preserve FAZ source IP across routed/uRPF firewalls; use devid/devname inside payload
    set fwd-log-source-ip faz_ip
    set fwd-syslog-decode-b64 enable
    set fwd-archive-log disable
    # Filter to high-value Security (UTM) + System/Admin Events (exclude noisy bulk traffic)
    set log-filter-status enable
    set log-filter-logic and
    config log-filter
      edit 1
        set field type
        set oper =
        set value "utm" "event"
      next
      edit 2
        set field level
        set oper >=
        set value "notice"
      next
    end
  next
end`
        },
        {
          title: 'Event Handler Filter Pattern, `logfwd` Daemon Verification & Deterministic Rollback',
          platform: 'FortiAnalyzer 7.6 Diagnostic CLI + Event Filter Reference',
          code: `# Reference Event Handler Correlation Logic (UI: Incidents & Events > Event Handler List):
# Rule 1 (Admin Brute-Force + Success Correlation):
#   Filter A: type=="event" AND subtype=="system" AND action=="login" AND status=="failed" (>=5 in 5m, group-by srcip,devid)
#   Filter B: type=="event" AND subtype=="system" AND action=="login" AND status=="success" (group-by srcip,devid)
#   Exclusion: srcip NOT IN ["10.250.10.20"] (Bastion jump host allowlist)

# 1. Inspect configured forwarding targets & live TCP/TLS SIEM socket health
get system log-forward
diagnose test application logfwd 2
diagnose test application logfwd 3
diagnose test application logfwd 4
diagnose test application logfwd 7

# 2. Check FortiGate local quarantine list if a Playbook connector acted erroneously
# (On FortiGate:) diagnose user banned-ip list

# 3. Deterministic Rollback (Stop SIEM flood or disable runaway forwarding immediately)
config system log-forward
  edit 1
    set mode disable
  next
end
# On FortiGate (if Playbook quarantined a management host):
# diagnose user banned-ip delete src4 10.250.10.20`
        }
      ],
      expected: 'Simulated evidence: `diagnose test application logfwd 3` shows `SIEM-SPLUNK-COLLECTOR (10.250.30.50:6514)` `Connected (TLS/reliable)`, `logfwd 2` shows incrementing `sent` counters matching filtered `utm`/`event` logs with zero `dropped` queue overflows, and the Event Handler emits a single grouped alert per `srcip` after 5 failed logins rather than 50 individual tickets.',
      troubleshooting: [
        {
          symptom: 'SIEM (`10.250.30.50`) receives zero syslog events from FortiAnalyzer even though `get system log-forward` is enabled and FortiAnalyzer GUI Log View shows thousands of live logs.',
          causes: [
            '`fwd-log-source-ip` was set to `original_ip` (UDP mode) across a routed core firewall enforcing strict RPF/anti-spoofing, dropping every packet sourced with remote branch IPs.',
            'OR `fwd-reliable enable` / TLS port `6514` is blocked by an intermediate firewall or TLS cert trust mismatch.',
            'Simulated evidence: `diagnose test application logfwd 3` displays `Connecting / Disconnected` and `logfwd 2` shows rising `queue_drop` or `retry` counts.'
          ],
          resolution: [
            'Set `set fwd-log-source-ip faz_ip` and verify TCP/6514 reachability from FAZ CLI (`execute ping 10.250.30.50`, `diagnose sniffer` on FAZ interface) and SIEM collector TLS settings.'
          ]
        },
        {
          symptom: 'Automated SOAR Playbook connected to `SOC-IPS-HIGH` Event Handler bans the corporate penetration-testing scanner and core management jump host during a scheduled audit.',
          causes: [
            'Event Handler lacked an exclusion filter (`srcip != <bastion/scanner>`) and Playbook ran automated FortiGate IP-ban (`banned-ip`) without an analyst approval step.',
            'Simulated evidence: FortiGate `diagnose user banned-ip list` includes `10.250.10.20` (`cause: FortiAnalyzer-Playbook`).'
          ],
          resolution: [
            'Pause the automated Playbook action immediately, delete the banned IP on FortiGate (`diagnose user banned-ip delete src4 10.250.10.20`), and add an explicit allowlist exclusion group + human-approval step to the Playbook before re-enabling.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can `set fwd-log-source-ip original_ip` in FortiAnalyzer `config system log-forward` cause 100% silent SIEM log loss even when `ping` from FAZ to the SIEM works?',
          a: 'Direct Answer: `original_ip` spoofs the source IP of forwarded syslog packets to match the originating remote FortiGate, causing intermediate firewalls or routers with uRPF (`reverse path check`) to drop the packets while pings sourced from FAZ’s own IP succeed.\n\nFix & Verification: Set `set fwd-log-source-ip faz_ip` alongside `set fwd-reliable enable` (TCP/TLS) so every packet carries FAZ’s legitimate routed IP while `devid`/`devname` inside the syslog/CEF payload identifies the original branch. Verify delivery via `diagnose test application logfwd 3`.\n\nCommon Mistake: Testing reachability only with `execute ping` from FAZ CLI and missing that `original_ip` breaks uRPF/stateful transit.\n\nScoring Criteria: Explains `original_ip` spoofing + uRPF drop mechanics, cites `faz_ip` fix, and names `logfwd 3`.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you cut Splunk/Sentinel ingestion costs by 70% using FortiAnalyzer without blinding SOC threat correlation?',
          a: 'Direct Answer: Retain 100% of raw `traffic` logs inside FortiAnalyzer (for fast SQL/Archive investigations without per-GB SIEM licensing penalties) while scoping `config system log-forward` filters strictly to `utm` (IPS/AV/Web/App), `event` (admin/VPN/HA/config), and `anomaly` logs.\n\nMechanics & Example: Combine `log-filter` (`type = utm event`) with FortiAnalyzer Event Handlers (`Group By srcip,devid` + correlation thresholds) so the SIEM receives high-signal security telemetry and grouped SOC incidents rather than millions of permitted TCP port-443 flow teardown lines.\n\nCommon Mistake: Forwarding unfiltered `traffic` logs globally to a cloud SIEM.\n\nScoring Criteria: Articulates tiered retention (FAZ bulk traffic vs SIEM high-signal `utm`/`event`), `log-filter` mechanics, and `Group By` alert suppression.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Engineer Filtered Reliable SIEM Forwarding & Suppression Event Handler',
        objectives: [
          'Configure `config system log-forward` with `faz_ip`, reliable TCP, and `utm`/`event` log filters.',
          'Validate `logfwd` pipeline counters and construct a grouped failed-login Event Handler with jump-host exclusion.'
        ],
        steps: [
          'Configure `log-forward` ID 1 toward isolated syslog listener `10.250.30.50:6514` with `fwd-reliable enable`, `fwd-log-source-ip faz_ip`, and `type = utm event`.',
          'Run `diagnose test application logfwd 2` and `3` to verify active connection and confirm `traffic` logs are filtered out while synthetic `event` logs arrive.',
          'Failure injection: Temporarily switch `fwd-log-source-ip` to `original_ip` in a simulated uRPF path (or stop listener `10.250.30.50`) to observe `logfwd 3` queue/retry alarms, then revert to `faz_ip` and test clean disable rollback (`set mode disable`).'
        ]
      },
      references: [
        { label: 'FortiAnalyzer 7.4.0 Configuring Log Forwarding', url: 'https://docs.fortinet.com/document/fortianalyzer/7.4.0/administration-guide/19991/configuring-log-forwarding' },
        { label: 'FortiAnalyzer 7.4.8 Filtering Messages Guide', url: 'https://docs.fortinet.com/document/fortianalyzer/7.4.8/administration-guide/368629/filtering-messages' },
        { label: 'FortiAnalyzer 7.6 Documentation Library', url: 'https://docs.fortinet.com/product/fortianalyzer/7.6' }
      ]
    }
  );

  // ===========================================================================
  // TOPIC 15: forti-b3-np7-proxy-flow-2gb-limits
  // ===========================================================================
  addTopic(
    CAT_ARCH,
    SUB_INSPECTION_LIMITS,
    {
      id: 'forti-b3-np7-proxy-flow-2gb-limits',
      title: 'FortiOS 7.4/7.6 Flow vs Proxy Inspection Matrix, 2 GB RAM Deprecations & NP7 Offload Counters',
      level: 'Principal',
      studyTime: '75 min',
      tags: ['NP7', 'Flow vs Proxy', '2GB RAM Limits', 'FortiOS 7.4.4', 'WAD', 'IPSengine', 'diagnose npu np7', 'TLS Inspection'],
      reviewDate: '2026-12-17',
      designBrief: 'Select Flow vs Proxy inspection accurately under FortiOS 7.4.4+/7.6 2 GB RAM hardware restrictions while proving NP7 SPU fastpath offload and isolating `ssl-exempt` TLS inspection bottlenecks.',
      overview: 'Starting in FortiOS 7.4.4 and carried forward into 7.6.x, Fortinet permanently removed proxy-related features from FortiGate models with <=2 GB RAM (40F, 60E, 60F, 80E, 90E variants)—automatically converting existing proxy policies to Flow-based inspection and stripping ZTNA, WAF, ICAP, Explicit Proxy, and L7 Virtual Servers upon upgrade. Simultaneously on high-end NP7 platforms, misconfigured Deep TLS Inspection, `ssl-exempt` gaps, or unnecessary Proxy mode traps streams inside `wad` user-space instead of `ipsengine`/NP7 hardware acceleration. Engineers must master the exact Flow/Proxy matrix, 2 GB RAM verification, and `diagnose npu np7` counters.',
      keyConcepts: [
        {
          term: '2 GB RAM Proxy Feature Deprecation (FortiOS 7.4.4+ / 7.6)',
          detail: 'Physical units with <2,000 MB RAM (`diagnose hardware sysinfo conserve`) no longer support `inspection-mode proxy`, ZTNA Access Proxy, Explicit/Transparent Web Proxy, L7 Virtual Servers, WAF, ICAP, Video Filter, Inline CASB, SSH Filter, or DoT/DoH proxy inspection (note: FortiOS 7.6.5 restored narrow email proxy support on specific builds—always verify target release notes!). Existing proxy policies convert silently to Flow mode on upgrade.'
        },
        {
          term: 'Flow-Based (`ipsengine` + CP9/NP7) vs Proxy-Based (`wad`) Pipeline',
          detail: 'Flow mode streams packets inline via `ipsengine` + CP9 crypto assist and retains partial/post-inspect NP7 acceleration (`auto-asic-offload enable`). Proxy mode terminates client and server TCP sockets separately in user-space `wad` for full payload buffering, HTTP header rewrite, ICAP, and ZTNA—completely bypassing NP7 fastpath.'
        },
        {
          term: 'NP7 Telemetry & Drop Counters (`diagnose npu np7`)',
          detail: 'Inspect `diagnose npu np7 session-stats` (active offloaded sessions vs dropped), `diagnose npu np7 pmon all 1` (EIF queue saturation), `diagnose npu np7 dce-all 0` (hardware drop/error counters), and `diagnose npu np7 port-list` (confirming physical ports map to the same NP7 via Internal Switch Fabric without cross-NP bottlenecks).'
        },
        {
          term: 'Surgical `ssl-exempt` & Deep Inspection Offload Discipline',
          detail: 'High-bandwidth trusted backups, OS updates (`Microsoft.Update`), certificate-pinned banking/healthcare APIs, and encrypted video streams should be bypassed selectively via `config firewall ssl-ssh-profile -> config ssl-exempt` (exact FQDN/ISDB/category), preserving CP9/WAD capacity for actual untrusted web/SaaS inspection.'
        }
      ],
      architectureDetails: [
        'Platform & Policy Matrix: On DC Edge (`FortiGate 1800F`, dual NP7, 64 GB RAM): Policy 10 (`CORP-WEB-OUT`) uses Flow mode + Deep Inspection (`ssl-ssh-profile "CORP-DEEP"`, `ips-sensor`, `webfilter`, `ssl-exempt` for pinned apps/OS updates) maximizing CP9 + `ipsengine` scale; Policy 12 (`ZTNA-OR-ICAP`) uses Proxy mode (`wad`) solely for explicit DLP/ICAP inspection. On Branch (`FortiGate 60F`, 2 GB RAM, SoC4, FortiOS 7.6.4): strictly Flow mode (`inspection-mode flow`) + `certificate-inspection` / selective Flow Deep Inspection.',
        'GUI & CLI Inspection Surfaces: Confirm RAM eligibility via `diagnose hardware sysinfo conserve` and `get system status`. Verify inspection mode per policy via `show firewall policy <id>` (`set inspection-mode flow | proxy`). Inspect hardware offload via `diagnose sys session list` (`npu_state`, `ofld-orig`/`ofld-reply`, `may_dirty`, `redir=1` when `wad`-terminated) and `diagnose npu np7 session-stats` / `pmon` / `dce-all 0`.',
        'Why `diagnose sys session list` Exposes Hidden Proxy Traps: A session handled by `wad` (Proxy mode or proxy-only UTM profile) shows `redir=1` / `proto_state` flags without `ofld-orig`/`ofld-reply`, proving traffic never reached NP7 fastpath. On 2 GB models upgrading from 7.2 to 7.4.4+/7.6, policies referencing proxy-only profiles (like ICAP or WAF) lose those functions cleanly or fail config parse checks (`diagnose debug config-error-log read`).',
        'Preconditions & Operational Risk Warning: Never enable Deep SSL Inspection on a 2 GB RAM branch FortiGate without load-testing memory headroom (`diagnose hardware sysinfo conserve`, green/red conserve thresholds) under peak morning SaaS logins. Never switch a busy 10G policy from `flow` to `proxy` mid-day—forcing thousands of flows into `wad` spikes CPU and can trigger immediate conserve mode.',
        'Deterministic Rollback Procedure: (1) If `wad` CPU/RAM spikes after adding Proxy inspection or Deep SSL, immediately revert that single policy ID back to `set inspection-mode flow` and `certificate-inspection` (or add the heavy SaaS ISDB/FQDN to `ssl-exempt`); (2) Verify `diagnose sys top 2 20` `wad` usage drops below 15% and conserve mode clears (`diagnose hardware sysinfo conserve`); (3) If NP7 packet drops appear in `diagnose npu np7 dce-all 0`, check `auto-asic-offload` or MTU/fragmentation settings (`set honor-df` / `tcp-mss`) before disabling offload selectively for capture.'
      ],
      cliConfigs: [
        {
          title: 'Flow Policy with Selective Deep SSL Exemptions (`ssl-exempt`) vs Targeted Proxy Policy',
          platform: 'FortiOS CLI (7.4.4+ / 7.6 · Check RAM via `conserve` Before Using Proxy)',
          code: `# 1. Configure Deep SSL Profile with Surgical Pinning & Bandwidth Exemptions
config firewall ssl-ssh-profile
  edit "CORP-DEEP-TUNED"
    config https
      set ports 443
      set status deep-inspection
      set min-allowed-ssl-version tls-1.2
    end
    set caname "Corp_Enterprise_SubCA"
    config ssl-exempt
      edit 1
        set type fortiguard-category
        set fortiguard-category 87    # Finance/Banking privacy exemption
      next
      edit 2
        set type address
        set address "ISDB-MS-UPDATE-OR-PINNED-API"
      next
    end
  next
end

# 2. High-Throughput Flow Policy (Works on ALL models including 2 GB RAM; uses ipsengine+CP9)
config firewall policy
  edit 10
    set name "CORP-FLOW-DEEP-SSL"
    set srcintf "LAN"
    set dstintf "wan1"
    set srcaddr "CORP_NET"
    set dstaddr "all"
    set action accept
    set schedule "always"
    set service "ALL"
    set inspection-mode flow
    set utm-status enable
    set ssl-ssh-profile "CORP-DEEP-TUNED"
    set ips-sensor "CORP-IPS-BALANCED"
    set av-profile "default"
    set auto-asic-offload enable
    set nat enable
  next
end`
        },
        {
          title: '2 GB RAM Verification, NP7 Offload Telemetry (`diagnose npu np7`) & Rollback',
          platform: 'FortiOS Diagnostic CLI (7.4.4+ / 7.6)',
          code: `# 1. Verify Physical RAM & Conserve Mode Thresholds (<2000 MB = 2 GB Proxy-Restricted SKU)
diagnose hardware sysinfo conserve
diagnose debug config-error-log read

# 2. Inspect NP7 Offload Sessions, Queue Load & Hardware Drop Counters
diagnose npu np7 port-list
diagnose npu np7 session-stats
diagnose npu np7 pmon all 1
diagnose npu np7 dce-all 0

# 3. Verify Flow vs WAD Proxy Redirection on a Live Session
diagnose sys session filter clear
diagnose sys session filter dst 198.51.100.40
diagnose sys session list
# Look for 'ofld-orig'/'ofld-reply' (NP7) vs 'redir=1' (WAD proxy CPU)

# 4. Inspect WAD & IPSengine Memory/CPU Load
diagnose sys top 2 15
diagnose wad stats memory

# 5. Deterministic Rollback (If Deep SSL or Proxy pushes WAD/IPS into Conserve Mode)
config firewall policy
  edit 10
    set ssl-ssh-profile "certificate-inspection"
    set inspection-mode flow
  next
end`
        }
      ],
      expected: 'Simulated evidence: On a 1800F (64 GB RAM, NP7), `diagnose hardware sysinfo conserve` reports `total RAM: 65536 MB`, `conserve mode: off`; `diagnose npu np7 session-stats` confirms `42,100` offloaded hardware flows with zero drops in `dce-all 0`, and `diagnose sys session list` shows `ofld-orig` for exempt backups while `wad` remains idle on Flow policies.',
      comparisonTable: {
        title: 'FortiOS 7.4.4+ / 7.6 Inspection & Hardware Acceleration Matrix',
        headers: ['Feature / Mode', '2 GB RAM SKUs (40F/60F/80E)', '>=4 GB RAM / VM SKUs', 'NP7 Fastpath Offload Status'],
        rows: [
          ['Firewall L4 + `auto-asic-offload`', 'Fully Supported (SoC4/NP6XLite)', 'Fully Supported (NP7 line-rate)', '100% Offloaded after SYN'],
          ['Flow-Based UTM (`ipsengine` + CP9)', 'Supported (watch RAM headroom)', 'Fully Supported (high scale)', 'CP9 crypto/pattern + partial NP7'],
          ['Proxy-Based UTM (`wad` / ICAP / DLP)', 'REMOVED in 7.4.4+ (converted to Flow)', 'Supported (`wad` user-space)', 'NO NP7 fastpath (`redir=1` CPU)'],
          ['ZTNA Access Proxy / WAF / Explicit Proxy', 'REMOVED in 7.4.4+', 'Supported (`wad` daemon)', 'NO NP7 fastpath (`wad` terminated)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'After upgrading a FortiGate 60F from 7.2.8 to 7.4.8 (or 7.6.4), Explicit Web Proxy and ZTNA rules vanish completely and remaining policies suddenly switch to Flow mode.',
          causes: [
            'FortiGate 60F has 2 GB RAM (`<2000 MB`); FortiOS 7.4.4+ removed all proxy-related features (`wad` explicit proxy, ZTNA, WAF, ICAP, proxy inspection) on 2 GB RAM units and auto-converted eligible policies to Flow.',
            'Simulated evidence: `diagnose hardware sysinfo conserve` displays `memory total: 1850 MB` and `diagnose debug config-error-log read` logs removed `web-proxy` / `access-proxy` nodes.'
          ],
          resolution: [
            'Verify RAM budget before fleet upgrade using `diagnose hardware sysinfo conserve`. Migrate explicit proxy/ZTNA workloads off 2 GB branch boxes onto FortiSASE cloud PoPs or >=4 GB HQ/regional hub firewalls before upgrading.'
          ]
        },
        {
          symptom: 'Enterprise DC FortiGate with NP7 chips enters Conserve Mode every morning at 09:00 while interface bandwidth stays at only 15% of 40G capacity.',
          causes: [
            'High-volume OS software updates and cloud backup streams are hitting a Proxy-mode policy with Deep SSL Inspection (`wad` daemon consuming 85%+ RAM/CPU, bypassing NP7 fastpath).',
            'Simulated evidence: `diagnose sys top` shows 8 `wad` workers at 95% CPU and `diagnose npu np7 session-stats` shows low offloaded flow ratio alongside `redir=1` in `diagnose sys session list`.'
          ],
          resolution: [
            'Switch general egress rules from `proxy` to `flow` inspection unless ICAP/DLP/ZTNA is explicitly required, and add OS-update / cloud-backup ISDB destinations into `ssl-exempt` so NP7 fastpath offloads bulk streams cleanly.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can upgrading a FortiGate 60F directly to FortiOS 7.4.4+ or 7.6 break Explicit Web Proxy, ZTNA Access Proxy, and WAF rules—and what single CLI command reveals hardware eligibility ahead of time?',
          a: 'Direct Answer: FortiOS 7.4.4+ stripped proxy-based inspection, ZTNA Access Proxy, Explicit Proxy, WAF, ICAP, and L7 Virtual Servers from all models with <=2 GB RAM (such as 40F/60F/80E); run `diagnose hardware sysinfo conserve` before upgrading to verify whether total RAM exceeds 2,000 MB.\n\nMechanics & Remediation: On affected 2 GB SKUs, existing proxy policies convert automatically to Flow mode while proxy-only objects are deleted on boot (`diagnose debug config-error-log read`). Before upgrading, offload ZTNA/Explicit Proxy duties to FortiSASE or >=4 GB models.\n\nCommon Mistake: Checking only the FortiOS Upgrade Path Tool without checking the 2 GB RAM feature-removal release notes.\n\nScoring Criteria: Names `diagnose hardware sysinfo conserve` (<2000 MB), lists removed proxy features, and proposes FortiSASE or >=4 GB hub migration.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you prove from FortiOS CLI that a high-bandwidth HTTPS flow is bypassing NP7 hardware offload due to `wad` proxy termination vs `ipsengine` flow inspection?',
          a: 'Direct Answer: Inspect `diagnose sys session list` for `ofld-orig`/`ofld-reply` (NP7 offloaded) versus `redir=1` / missing `npu` offload flags (`wad` CPU proxy termination), and correlate with `diagnose npu np7 session-stats` and `diagnose sys top`.\n\nMechanics & Remediation: Flow mode (`ipsengine`) + `ssl-exempt` retains hardware acceleration for non-inspected/exempt bulk transfers and CP9 crypto acceleration for inspected streams, whereas `inspection-mode proxy` forces full TCP termination in `wad` user-space, capping throughput at main CPU limits.\n\nCommon Mistake: Raising firewall policy `auto-asic-offload enable` and thinking it overrides `inspection-mode proxy` (it cannot—proxy mode always bypasses NP7 fastpath).\n\nScoring Criteria: Contrasts `ofld-orig`/`ofld-reply` vs `redir=1`, cites `diagnose npu np7 session-stats`, and explains `wad` non-offload behavior.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Audit 2 GB RAM Eligibility, Compare Flow vs Proxy Session Offload & Tune `ssl-exempt`',
        objectives: [
          'Check RAM capacity via `diagnose hardware sysinfo conserve` and audit policies for proxy dependencies.',
          'Compare `diagnose sys session list` offload/redirect flags across Flow vs Proxy policies and verify `ssl-exempt` bypass.'
        ],
        steps: [
          'Run `diagnose hardware sysinfo conserve` and `show firewall policy | grep -f "inspection-mode proxy"` to inventory proxy rules.',
          'On a >=4 GB lab appliance, test Policy 10 in `flow` mode vs `proxy` mode (`wad` active) while capturing `diagnose sys session list` and `diagnose wad stats memory`.',
          'Add a synthetic high-rate backup destination to `ssl-exempt` in `CORP-DEEP-TUNED` and confirm TLS issuer remains original server cert (bypassed) while unrelated HTTPS stays Deep-Inspected.',
          'Failure injection: Temporarily switch Policy 10 to `proxy` without `ssl-exempt` under burst load to observe `wad` CPU/memory growth, then execute rollback to `flow` + `certificate-inspection`.'
        ]
      },
      references: [
        { label: 'FortiOS Hardware Acceleration Guide (NP7/CP9)', url: 'https://docs.fortinet.com/document/fortigate/7.6.0/hardware-acceleration/448300/hardware-acceleration' },
        { label: 'Proxy Features No Longer Supported on 2 GB RAM Models (7.4.4+)', url: 'https://docs.fortinet.com/document/fortigate/7.4.0/new-features/519079/proxy-related-features-no-longer-supported-on-fortigate-2-gb-ram-models-7-4-4' },
        { label: 'FortiOS 7.6.6 SSL/SSH Inspection Guide', url: 'https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/929997/ssl-ssh-inspection' },
        { label: 'FortiOS 7.6.4 Security Profiles Guide', url: 'https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/680955/security-profiles' }
      ]
    }
  );

  // Keep fortinet vendor estimatedHours aligned with ft-study.js formula
  const allTopics = forti.categories.flatMap(c => c.subcategories.flatMap(s => s.topics));
  forti.estimatedHours = Math.round(
    allTopics.reduce((n, t) => n + parseFloat(t.studyTime) * (/hour/.test(t.studyTime) ? 60 : 1), 0) / 60
  );
})();
