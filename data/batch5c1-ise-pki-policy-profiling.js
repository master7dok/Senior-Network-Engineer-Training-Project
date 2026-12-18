/**
 * Batch 5C.1 Cisco ISE 3.3 / 3.4 PKI Store Roles, Policy Sets, Authorization Enforcement,
 * Profiling Probes, Active Scanning, MAB Hardening & MAC Randomization Curriculum:
 * - Subcategory 3 (ise-pki-policy-engine): 10 topics covering ISE System vs Trusted Certificate stores,
 *   SCEP/EST/AD CS/BYOD provisioning, CRL/OCSP failure engineering, Policy Set evaluation & rule shadowing,
 *   Allowed Protocols & AuthC matrices, Authorization Profiles (VLANs/dACLs/URL redirect),
 *   dACL vs Named ACL/Filter-ID Catalyst TCAM scale, emergency exception governance,
 *   zero-outage ISE cluster certificate rotation, and MnT Session Directory & CoA tracking.
 * - Subcategory 4 (ise-profiling-mab-inventory): 8 topics covering passive DHCP/HTTP/SNMP/DNS probes,
 *   NMAP & SSH/WMI active scanning safeguards, Certainty Factor tuning & CoA storm prevention,
 *   Static vs Dynamic Endpoint Identity Groups & Purge policies, anti-spoofing MAB hardening,
 *   Randomized MAC handling (Apple/Android/Windows), PassiveID (AD Agent/WMI/Syslog),
 *   and Catalyst IOS-XE Device Sensor (CDP/LLDP/DHCP) RADIUS accounting pipelines.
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

  const identityCat = {
    id: 'identity-ise',
    name: 'Identity & Access Control (Cisco ISE 3.3 / 3.4)',
    icon: '🔐',
    summary:
      'Zero Trust Network Access with Cisco ISE 3.3/3.4: IBNS 2.0 (C3PL) on IOS-XE, EAP-TLS & TEAP EAP-Chaining, Profiling, dACLs, TrustSec SGTs, CoA, TACACS+, and ClearPass comparison.'
  };

  const pkiPolicySub = {
    id: 'ise-pki-policy-engine',
    name: 'ISE PKI Store Roles, Policy Sets & Authorization Enforcement',
    summary:
      'ISE 3.3/3.4 System vs Trusted Certificate stores, CAP SAN/EKU & binary comparison, AD CS/SCEP/EST/BYOD certificate provisioning, CRL/OCSP failure engineering, top-down Policy Set & rule shadowing analysis, Allowed Protocols downgrade defense, Authorization Profiles (VLAN, dACL, URL-redirect), dACL vs Named ACL/Filter-ID TCAM scale, emergency exception policies, zero-outage certificate rotation, and MnT Session Directory CoA tracking.'
  };

  const profMabSub = {
    id: 'ise-profiling-mab-inventory',
    name: 'Profiling Probes, NMAP/Active Scans, MAB Hardening & MAC Randomization',
    summary:
      'Cisco ISE 3.3/3.4 endpoint classification & inventory engineering: passive DHCP/HTTP/SNMP/DNS probes, NMAP & SSH/WMI active scanning safeguards, Certainty Factor & Anomalous Behavior tuning, Static vs Dynamic Endpoint Identity Groups & Purge policies, MAB anti-spoofing containment, Apple/Android/Windows Randomized MAC handling, PassiveID (AD Agent, WMI, Syslog), and Catalyst Device Sensor (CDP/LLDP/DHCP).'
  };

  // ===========================================================================
  // SUBCATEGORY 3: ISE PKI STORE ROLES, POLICY SETS & AUTHORIZATION ENFORCEMENT
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 1. ise-cert-system-trust-store-roles
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    pkiPolicySub,
    {
      id: 'ise-cert-system-trust-store-roles',
      title: 'ISE System Certificates vs Trusted Certificates Store Roles, EKU/SAN Parsing & CAP Binding',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Separate ISE local identity bindings (`System Certificates`: `Admin`, `EAP Authentication`, `RADIUS DTLS`, `Portal`, `pxGrid`, `SAML`) from external CA roots/intermediates (`Trusted Certificates` trust flags) and master `Certificate Authentication Profile (CAP)` SAN/UPN/EKU and AD binary validation.',
      tags: [
        'ISE 3.4',
        'System Certificates',
        'Trusted Certificates',
        'CAP',
        'SAN',
        'EKU',
        'EAP-TLS',
        'Binary Comparison'
      ],
      overview:
        'A disproportionate share of Cisco ISE 802.1X PKI outages stem from confusing what ISE *presents* (`System Certificates`) with what ISE *trusts* (`Trusted Certificates`), or enabling the wrong usage checkboxes on imported CA chains. Inside `Administration > System > Certificates`, every ISE persona binds leaf X.509 certificates to specific daemons (`Admin`, `EAP Authentication`, `RADIUS DTLS`, `Portal`, `pxGrid`, `ISE Messaging Service`), while `Trusted Certificates` governs validation of endpoints, AD DCs (`LDAPS`), syslog targets, and Cisco TrustSec/cloud peers. Downstream, the `Certificate Authentication Profile (CAP)` controls how ISE parses `SAN` vs `Subject CN`, enforces `Extended Key Usage (EKU)` OIDs, and performs optional `Binary Certificate Comparison` against Active Directory `userCertificate` attributes.',
      keyConcepts: [
        {
          term: 'System Certificates (`Local Node Identity`) Role Separation',
          detail:
            'Each ISE node holds per-service bindings: `Admin` (HTTPS UI, ERS/OpenAPI, node-to-node replication), `EAP Authentication` (TLS server cert presented during PEAP/EAP-TLS/TEAP), `RADIUS DTLS` (RadSec TCP 2083 / DTLS UDP 2083), `Portal` (Guest/BYOD/Sponsor HTTPS), `pxGrid` (pxGrid 2.0 WebSocket/REST broker), and `SAML`. Binding a single cert to all roles increases blast radius because replacing `Admin` triggers `ise-psc` restart.'
        },
        {
          term: 'Trusted Certificates Store & Granular Trust Flags',
          detail:
            'Importing a Root or Issuing Sub-CA into `Trusted Certificates` is not enough—ISE enforces explicit purpose flags: `Trust for authentication within ISE` (required for `EAP-TLS` / `TEAP` / `Admin` client certs), `Trust for client authentication and Syslog` (required for Catalyst/WLC RadSec client certs and secure Syslog), and `Trust for authentication of Cisco Services` (feed/pxGrid/ISE Messaging).'
        },
        {
          term: 'Certificate Authentication Profile (`CAP`) Identity Extraction (`SAN` vs `CN`)',
          detail:
            'A `CAP` extracts the lookup principal for AD/LDAP/Internal User stores from X.509 fields—best practice selects `Subject Alternative Name (SAN)` (`Other Name - UPN` for users, `DNS Name` for machines, or `URI` / `RFC822`) rather than `Subject Common Name (CN)`, because modern MDM/Intune and Entra ID certificates frequently omit or randomize `CN` while keeping unique immutable `SAN` identifiers.'
        },
        {
          term: '`Binary Certificate Comparison` vs `Certificate-Only` Lookup',
          detail:
            'Setting `Identity Store` + `Binary Certificate Comparison` forces ISE to pull the published `userCertificate` byte array from Active Directory (`AD` computer/user object) and compare it bit-for-bit against the presented EAP-TLS cert—blocking deleted or pre-reissued certs even before CRL updates, at the cost of extra LDAP traffic and breaking cloud-only/MDM devices whose certs are never written back to AD.'
        },
        {
          term: 'Extended Key Usage (`EKU`) OID Enforcement (`Client Auth` vs `Server Auth`)',
          detail:
            'RFC 5280 `EKU` extensions bind cryptographic intent: ISE `EAP Authentication` and `Portal` certs MUST carry `Server Authentication (1.3.6.1.5.5.7.3.1)`, endpoints presenting `EAP-TLS` MUST carry `Client Authentication (1.3.6.1.5.5.7.3.2)`, and RadSec peers require mutual EKU (`Client` + `Server` or peer-appropriate EKU) plus `SAN` IP/FQDN matching.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Principal architects clearly separate ISE certificate storage into two planes: `System Certificates` (private key + leaf cert per daemon on each PSN/PAN/MnT node) and `Trusted Certificates` (public Root/Sub-CA anchors shared cluster-wide across `PAN` replication). Always highlight why `Trust for authentication within ISE` governs EAP-TLS endpoints whereas `Trust for client authentication and Syslog` governs Catalyst RadSec NADs.',
        'Preconditions: Synchronize NTP identically across `PAN`, `MnT`, `PSN`, AD Domain Controllers, and Issuing Sub-CAs before importing certificates (`notBefore` clock skew silently fails TLS), ensure full CA chains (`Root + Issuing Sub-CA`) exist in `Trusted Certificates` before binding signed leaf certs, and verify AD `LDAP` / `LDAPS` connectivity if `CAP` resolves identity against AD.',
        'Platform Limits: Cisco ISE `CAP` matches only ONE primary identity extraction field per profile unless multiple CAPs are chained inside an `Identity Source Sequence` (for example, `CAP_Machine_DNS` followed by `CAP_User_UPN` under `TEAP`). Also note that enabling `Binary Certificate Comparison` requires the exact leaf cert to reside in AD `userCertificate` (`auto-enrollment` only; fails for Intune SCEP unless explicitly synced).',
        'Operational Risk Warning: Unchecking `Trust for authentication within ISE` on an Issuing Sub-CA—or checking ONLY `Trust for client authentication and Syslog`—causes 100% of `EAP-TLS` and `TEAP` client logins to fail immediately with `12508 EAP-TLS handshake failed: Unknown CA`! Conversely, enabling `Binary Certificate Comparison` on a CAP shared with MDM/Intune devices blocks every macOS/iOS/Entra-only endpoint because AD lacks their `userCertificate` blob.',
        'Deterministic Rollback: Export existing `Trusted Certificates` PEM bundles and node `System Certificates` backups (`Administration > System > Backup & Restore` or cert export with private key) prior to editing CAPs or trust flags. If a new CAP breaks AD resolution, revert the Authentication Policy `Identity Source` back to the prior working `CAP` / `ISS` and verify in `Operations > RADIUS > Live Logs` within 30 seconds.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 RadSec Trustpoint & SAN/EKU Inspection (Simulated Model)',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
! Catalyst 9300 PKI Trustpoint for RadSec (TCP 2083) & ISE Trust Anchor Verification
crypto pki trustpoint TP_CORP_SUBCA
 enrollment url http://scep.corp.example/certsrv/mscep/mscep.dll
 fqdn c9300-bldg1-idf1.corp.example
 subject-name CN=c9300-bldg1-idf1.corp.example
 revocation-check crl none
 eku request client-auth server-auth
!
! RadSec Client Binding Toward ISE PSN (Requires ISE Trust Flag: Client Auth & Syslog)
radius server ISE-PSN1-RADSEC
 address ipv4 10.200.50.21 auth-port 2083 acct-port 2083
 dtls
  trustpoint client TP_CORP_SUBCA
  trustpoint server TP_CORP_SUBCA
!
! === ISE 3.4 GUI Policy Model (Reference Mapping) ===
! Administration > System > Certificates > Certificate Management > Trusted Certificates:
!   - CORP-ROOT-CA:   [x] Trust for authentication within ISE
!   - CORP-ISSUING-1: [x] Trust for authentication within ISE
!                     [x] Trust for client authentication and Syslog (RadSec NADs!)
! Administration > Identity Management > External Identity Sources > Certificate Authentication Profile:
!   - Name: CAP_EAP_TLS_MACHINE
!   - Identity Store: AD_CORP_EXAMPLE
!   - Use Identity From: Subject Alternative Name (SAN) -> DNS Name
!   - Binary Certificate Comparison: [ ] Disabled (supports Intune/Jamf + ADCS)`
        },
        {
          title: 'ISE Certificate Store & CAP Validation Diagnostics + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4 CLI / Live Logs',
          code: `show crypto pki certificates TP_CORP_SUBCA
show aaa servers
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-BLDG1-IDF1# show crypto pki certificates TP_CORP_SUBCA
! Certificate
!   Status: Available
!   Certificate Serial Number (hex): 4A000019E2B104
!   Subject: cn=c9300-bldg1-idf1.corp.example
!   Issuer:  cn=CORP-ISSUING-SUBCA-01,dc=corp,dc=example
!   Subject Alternative Name: DNS Name=c9300-bldg1-idf1.corp.example
!   Extended Key Usage: TLS Web Client Authentication (1.3.6.1.5.5.7.3.2)
!
! ISE-PSN-01/admin# show application status ise
! ISE Application Server           running
! ISE Certificate Authority        running
!
! Simulated ISE Live Log (Operations > RADIUS > Live Logs):
! Event: 5400 Authentication failed | Step 12508: EAP-TLS failed (Unknown CA)
! Root Cause: CORP-ISSUING-SUBCA-01 had 'Trust for authentication within ISE' UNCHECKED`
        }
      ],
      expected:
        'Simulated evidence: `show crypto pki certificates` confirms `Extended Key Usage: TLS Web Client Authentication` and `SAN: DNS Name`, while ISE Live Log step `12508` exposes a missing `Trust for authentication within ISE` checkbox on `CORP-ISSUING-SUBCA-01` inside `Trusted Certificates`.',
      comparisonTable: {
        title: 'Cisco ISE 3.4 Certificate Stores & Trust Role Matrix',
        headers: ['ISE Certificate Store / Flag', 'Who Presents / Uses It', 'Required EKU / SAN', 'Impact If Misconfigured'],
        rows: [
          ['`System: Admin`', 'ISE PAN/MnT/PSN web UI, ERS API, inter-node sync', '`Server Auth` + `Client Auth`, SAN=FQDN+IP', '`ise-psc` restart on change; cluster sync/UI TLS failure'],
          ['`System: EAP Authentication`', 'PSNs terminating PEAP / EAP-TLS / TEAP', '`Server Auth`, SAN=PSN FQDN', 'Supplicants reject ISE server cert; mass 802.1X failure'],
          ['`System: RADIUS DTLS`', 'PSNs terminating Catalyst/WLC RadSec (2083)', '`Server Auth` + `Client Auth`, SAN=PSN FQDN', 'RadSec DTLS/TLS handshake failure between NAD and PSN'],
          ['`Trusted: Auth within ISE`', 'Endpoint EAP-TLS/TEAP Root & Sub-CA chains', 'CA BasicConstraints `CA:TRUE`', 'All 802.1X EAP-TLS logins fail (`Unknown CA`)'],
          ['`Trusted: Client Auth & Syslog`', 'RadSec NAD client CAs & TLS Syslog servers', 'CA chain validating NAD/Syslog leaf certs', 'RadSec switches fail mutual TLS (`bad_certificate`)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'EAP-TLS laptop authentication fails in ISE Live Logs with `12508 EAP-TLS handshake failed` even though `CORP-ISSUING-CA` appears in `Trusted Certificates`',
          causes: [
            'The imported Issuing Sub-CA or Root CA has `Trust for authentication within ISE` unchecked (only `Trust for client authentication and Syslog` was checked).',
            'Or the Issuing Sub-CA was imported without its parent Offline Root CA in `Trusted Certificates`.'
          ],
          resolution: [
            'Navigate to `Administration > System > Certificates > Trusted Certificates`, edit both Root CA and Issuing Sub-CA, and enable `Trust for authentication within ISE`.',
            'Verify full chain integrity (`Root -> Sub-CA -> Leaf`) and ensure ISE PSN clock matches NTP.'
          ]
        },
        {
          symptom:
            'Intune-managed macOS/Windows endpoints pass TLS handshake yet fail AD authorization lookup when `CAP` runs against `AD_CORP_EXAMPLE`',
          causes: [
            '`Binary Certificate Comparison` was enabled in the `CAP`, and Intune SCEP certificates are not populated into the AD `userCertificate` attribute.',
            'Or `Use Identity From` was set to `Common Name` while Intune wrote a GUID in CN and placed the real host/UPN inside `SAN`.'
          ],
          resolution: [
            'Uncheck `Binary Certificate Comparison` in the CAP for MDM/SCEP endpoints and switch `Use Identity From` to `Subject Alternative Name (SAN)` (`UPN` or `DNS Name`).',
            'If devices are Entra-only (non-AD), switch `Identity Store` lookup to `Certificate-Only` or use Intune MDM API / EAP-TLS `Issuer` + `Template` conditions.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can importing an Issuing Sub-CA into Cisco ISE `Trusted Certificates` with only `Trust for client authentication and Syslog` checked still fail 100% of `EAP-TLS` logins?',
          a: 'ISE enforces strict per-purpose trust flags inside `Trusted Certificates`. `Trust for client authentication and Syslog` authorizes RadSec NADs and external Syslog servers, whereas `EAP-TLS` and `TEAP` supplicant certificate chains require the `Trust for authentication within ISE` checkbox on every Root and Issuing CA in the chain.',
          difficulty: 'Senior'
        },
        {
          q: 'How does enabling `Binary Certificate Comparison` inside an ISE `Certificate Authentication Profile` change AD lookups compared to pure `SAN`/`CN` attribute extraction?',
          a: 'Without Binary Comparison, ISE extracts the `SAN`/`CN` string from the validated X.509 cert and queries Active Directory purely to confirm the account exists and fetch group memberships. With Binary Comparison enabled, ISE reads AD\'s `userCertificate` binary attribute and demands an exact byte-for-byte match—blocking deleted/revoked certs even without CRLs, while breaking cloud/MDM SCEP devices not synced to AD.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Cisco ISE require separate System Certificate role assignments (`Admin`, `EAP Authentication`, `RADIUS DTLS`, `Portal`, `pxGrid`) rather than using one wildcard certificate for every daemon?',
          a: 'Separate bindings enforce cryptographic isolation (`EKU` and `SAN` differ across EAP servers, RadSec peers, HTTPS portals, and pxGrid mutual TLS) and contain operational blast radius: rotating an `EAP Authentication` or `Portal` certificate leaves `Admin` running, whereas modifying the `Admin` binding restarts the `ise-psc` application daemon on that node.',
          difficulty: 'Senior'
        },
        {
          q: 'An endpoint presents a valid corporate X.509 certificate signed by the trusted Sub-CA, yet ISE Live Logs fail with an EKU error—what OID check failed and why does it matter for RadSec vs EAP-TLS?',
          a: 'ISE validates `Extended Key Usage (EKU)` OIDs strictly: `EAP-TLS` endpoints must carry `Client Authentication (1.3.6.1.5.5.7.3.2)`—a certificate issued with only `Server Authentication (1.3.6.1.5.5.7.3.1)` or `Code Signing` fails validation. Conversely, ISE\'s own `EAP Authentication` cert needs `Server Authentication`, while RadSec switches (`RADIUS DTLS`) require `Client` (and often `Server`) EKU.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Separate ISE System vs Trusted Certificate Roles & Fix CAP SAN/Binary Mismatch',
        objectives: [
          'Map `Admin`, `EAP Authentication`, `RADIUS DTLS`, and `Portal` roles on an ISE node.',
          'Diagnose a CAP failure caused by `Binary Certificate Comparison` and `CN` vs `SAN` mismatch.'
        ],
        steps: [
          'Inspect `Trusted Certificates` flags for a two-tier CA chain (`Root + Issuing Sub-CA`) and verify `Trust for authentication within ISE` is enabled for `EAP-TLS`.',
          'Configure a `Certificate Authentication Profile` extracting `SAN: DNS Name` without `Binary Certificate Comparison` for Intune-enrolled endpoints, and test against a CAP with `Binary Certificate Comparison` enabled.',
          'Compare ISE `Operations > RADIUS > Live Logs` detail steps (`12508` vs `12520` vs `22056`) to confirm exact failure signatures.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.3 Administrator Guide — Certificate Management & Trust Stores',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Basic Setup & System Certificates',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_basic_setup.html'
        },
        {
          label: 'IETF RFC 5216 — The EAP-TLS Authentication Protocol',
          url: 'https://www.rfc-editor.org/info/rfc5216'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 2. ise-cert-profile-adcs-scep-est-byod
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    pkiPolicySub,
    {
      id: 'ise-cert-profile-adcs-scep-est-byod',
      title: 'ISE Certificate Provisioning: AD CS/NDES SCEP Proxy, Internal CA BYOD Onboarding & EST (RFC 7030)',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect automated endpoint certificate issuance inside Cisco ISE 3.4—comparing ISE Internal CA SCEP RA flows for BYOD, external AD CS + NDES SCEP challenge-password brokering, modern EST (RFC 7030) switch/IoT enrollment, and MDM SCEP API architectures.',
      tags: [
        'ISE 3.4',
        'SCEP',
        'NDES',
        'EST',
        'RFC 7030',
        'BYOD',
        'AD CS',
        'Intune'
      ],
      overview:
        'Deploying `EAP-TLS` at enterprise scale collapses if certificates are distributed manually. Cisco ISE 3.4 provides multiple enrollment integration patterns: (1) an embedded **ISE Internal CA** acting as SCEP Registration Authority (`RA`) during BYOD onboarding (Single-SSID or Dual-SSID); (2) an external **Microsoft AD CS + NDES** `SCEP RA Profile` where ISE fetches one-time SCEP challenge passwords on behalf of authenticated BYOD users without exposing NDES admin credentials; (3) **EST (Enrollment over Secure Transport — RFC 7030)** over HTTPS TLS for Catalyst NADs and modern IoT/OT gateways; and (4) **MDM-native PKCS/SCEP** (Intune/Jamf) paired with ISE MDM compliance APIs for managed corporate endpoints.',
      keyConcepts: [
        {
          term: 'ISE Internal CA & BYOD Single-SSID vs Dual-SSID Onboarding',
          detail:
            'In ISE BYOD, an endpoint connects to corporate Wi-Fi/wired (often via PEAP or Guest-to-Onboarding), hits an ISE `url-redirect` BYOD Portal, authenticates with AD/MFA, and runs the **Network Supplicant Provisioning (NSP)** agent (or native iOS/macOS mobileconfig) to fetch a client certificate via SCEP, after which ISE sends `CoA-Reauth` to transition the device to `EAP-TLS`.'
        },
        {
          term: 'External AD CS + NDES `SCEP RA Profile` Brokering',
          detail:
            'When corporate security forbids running a separate ISE Internal CA for BYOD, configure `Administration > System > Certificates > SCEP RA Profiles` pointing to Windows `NDES` (`mscep_admin` / `mscep.dll`). ISE authenticates to `mscep_admin` using a service account, obtains a single-use SCEP challenge password, injects it into the endpoint NSP payload, and keeps NDES shielded behind ISE.'
        },
        {
          term: 'Enrollment over Secure Transport (`EST`, RFC 7030) in ISE 3.3 / 3.4',
          detail:
            'EST replaces unencrypted HTTP SCEP (`RFC 8894`) with TLS 1.2/1.3-secured `/cacerts`, `/simpleenroll`, and `/simplereenroll` endpoints (`port 8443` or dedicated EST service). Catalyst 9000 switches and industrial gateways use `EST` for zero-touch RadSec/802.1X client certificate renewal using existing device certs (`mTLS`) or initial `LDevID` provisioning.'
        },
        {
          term: 'MDM SCEP/PKCS Offload (`Intune` / `Jamf`) vs ISE Provisioning',
          detail:
            'For managed laptops and smartphones, terminating SCEP directly via Intune Cloud PKI / NDES Connector + Jamf Pro avoids ISE BYOD portal friction entirely. ISE validates the MDM-deployed cert via `Trusted Certificates` + `CAP` (`SAN`), and optionally queries Intune/Jamf over REST/MDM API (`MDM:DeviceCompliant = true`) inside AuthZ policies.'
        },
        {
          term: 'Single-SSID Re-Auth Race Conditions & Supplicant Profile Lock',
          detail:
            'During Single-SSID BYOD (`PEAP` -> `NSP` -> `EAP-TLS`), if the ISE Authorization Policy does not match `Session:PostureStatus` or `Radius:User-Name` / `EAP-TLS` cleanly after `CoA`, or if Windows/macOS caches the old PEAP identity, the device loops back to the BYOD Portal instead of completing EAP-TLS.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Distinguish *managed corporate endpoints* (Intune/AD CS auto-enrollment where ISE is strictly a relying party validating EAP-TLS) from *unmanaged BYOD* (ISE acts as SCEP RA Proxy via NSP) and *network infrastructure / IoT* (`EST` RFC 7030 over TLS). Highlight why NDES `mscep_admin` sits behind ISE PSNs rather than exposed directly to BYOD subnets.',
        'Preconditions: For AD CS NDES integration, verify NDES `mscep.dll` + `mscep_admin` reachability from every PSN, synchronize clock drift (`< 5 min`), confirm `NDES` template `Minimum Key Size` (`>= 2048 RSA` or `ECDSA P-256`) matches ISE `Certificate Provisioning Profile`, and confirm `url-redirect-acl` allows DNS, DHCP, and `mscep` / ISE portal ports.',
        'Platform Limits: Default Windows Server `NDES` caches only 5 concurrent SCEP challenge passwords (`ChallengePasswordMaxCount = 5`) and expires them in 60 minutes—during mass onboarding events (1,000+ students/employees), NDES stalls unless registry limits are raised (`HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Cryptography\\MSCEP`) or ISE Internal CA / Cloud PKI is used. ISE Internal CA (`Root CA` or subordinate to Enterprise Root CA) caps leaf cert throughput based on PAN/PSN CPU cores.',
        'Operational Risk Warning: Never expose the Windows NDES `mscep_admin` challenge-retrieval URL directly on user/guest VLANs—anyone reaching `mscep_admin` with cached credentials can mint arbitrary AD CS client certificates! Also, rotating the ISE Internal CA sub-CA without planning re-enrollment invalidates every existing BYOD `NSP` certificate immediately.',
        'Deterministic Rollback: Keep Dual-SSID BYOD fallback (`SSID-Onboarding` vs `SSID-Corp`) or temporary `PEAP-EAP-TLS` / `Allowed Protocols` compatibility during NSP/NDES cutovers. To abort a broken `Certificate Provisioning Profile`, revert the ISE Authorization Profile from `BYOD_Redirect` back to standard Guest/Corp access and invalidate broken `NDES` challenge caches.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 EST (RFC 7030) Enrollment & ISE NDES SCEP RA Model (Simulated)',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
! Catalyst 9300 EST Client Enrollment Against ISE/Enterprise EST Server (RFC 7030)
crypto pki trustpoint TP_ISE_EST
 enrollment mode ra
 enrollment url https://est.corp.example:8443/.well-known/est
 usage ike ssl-client
 revocation-check crl
 rsakeypair KEY_ISE_EST 2048
!
! === ISE 3.4 BYOD / SCEP RA Architecture Model ===
! 1. Administration > System > Certificates > SCEP RA Profiles > NDES_CORP:
!    - URL: https://scep.corp.example/certsrv/mscep/mscep.dll
!    - Challenge Password URL: https://scep.corp.example/certsrv/mscep_admin/
!    - Auth: AD Service Account (svc-ise-ndes@corp.example)
! 2. Work Centers > BYOD > Portals & Components > Certificate Provisioning Profiles:
!    - Profile: PROF_BYOD_NDES_2048
!    - CA Selection: External SCEP RA (NDES_CORP)
!    - Key Size: 2048 bits | SAN: Email/UPN (%USERNAME%@corp.example)
! 3. AuthZ Rule (BYOD Onboarding):
!    - IF (Wireless_802.1X AND AD-Group = Employees AND NetworkAccess:EapAuthentication != EAP-TLS)
!    - THEN AuthZ Profile: BYOD_Portal_Redirect (url-redirect-acl=ACL_BYOD_REDIRECT)`
        },
        {
          title: 'EST / BYOD Certificate Provisioning Verification + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4 Live Logs',
          code: `show crypto pki trustpoints TP_ISE_EST status
show access-session interface GigabitEthernet1/0/12 details
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-ACC-01# show crypto pki trustpoints TP_ISE_EST status
! Trustpoint TP_ISE_EST:
!   State: Configured, Authenticated, Enrolled (EST RFC 7030 TLS 1.3)
!   Cert Expiration: 2027-12-18 00:00:00 UTC | Auto-Enroll: 80% lifetime
!
! Simulated ISE Live Log (BYOD NDES SCEP Flow):
! [10:14:02] PEAP Auth Success -> AuthZ Profile: BYOD_Portal_Redirect
! [10:14:19] NSP Agent Downloaded -> ISE fetched NDES Challenge Password -> SCEP Enroll OK
! [10:14:22] ISE CoA-Reauth -> Client Switched Supplicant to EAP-TLS (Cert SAN=jdoe@corp.example)
! [10:14:24] EAP-TLS Auth Success -> AuthZ Profile: CORP_BYOD_FULL (SGT 15)`
        }
      ],
      expected:
        'Simulated evidence: `show crypto pki trustpoints` confirms EST RFC 7030 enrollment (`Enrolled`), while ISE Live Logs trace the four-step Single-SSID BYOD transition (`PEAP -> BYOD_Portal_Redirect -> NDES SCEP -> CoA-Reauth -> EAP-TLS`).',
      comparisonTable: {
        title: 'Enterprise ISE Certificate Provisioning Architectures Compared',
        headers: ['Provisioning Pattern', 'Transport & Protocol', 'Best Target Endpoints', 'Key Scaling / Security Caveat'],
        rows: [
          ['`ISE Internal CA (SCEP)`', 'HTTP SCEP via ISE NSP / Portal', 'Small-to-mid BYOD fleets without AD CS', 'ISE PSN acts as CA; limited PKI governance vs AD CS'],
          ['`External AD CS + NDES RA`', 'ISE queries `mscep_admin`, client runs SCEP', 'Enterprise BYOD integrated with corporate PKI', 'Default NDES 5-password cache chokes mass onboarding'],
          ['`EST (RFC 7030)`', 'HTTPS TLS 1.2/1.3 (`/simpleenroll`)', 'Catalyst 9K RadSec switches, Linux/IoT gateways', 'Requires initial bootstrap trust or `mTLS` renewal'],
          ['`MDM PKCS/SCEP (Intune/Jamf)`', 'MDM Cloud PKI / Intune NDES Connector', 'Corporate laptops, iOS, macOS, Android', 'Zero ISE portal interaction; requires MDM compliance API']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'BYOD users fail during the Network Supplicant Provisioning (NSP) certificate enrollment step with `NDES failed to issue challenge password`',
          causes: [
            'More than 5 users hit Windows NDES concurrently within 60 minutes, exhausting the default `ChallengePasswordMaxCount` registry limit.',
            'Or the `svc-ise-ndes` account lost IIS `mscep_admin` read permissions or `NDES` certificate template lacked Enroll rights.'
          ],
          resolution: [
            'Inspect ISE `ise-psc.log` and NDES IIS/Event Viewer logs for HTTP `403`/`500` on `/certsrv/mscep_admin/`.',
            'Increase NDES `ChallengePasswordMaxCount` (e.g., `500`) and ensure `url-redirect-acl` permits DNS + ISE PSN portal ports (`8443`/`8905`).'
          ]
        },
        {
          symptom:
            'Single-SSID BYOD users complete NSP cert download yet reconnect right back into `BYOD_Portal_Redirect` instead of full corporate access',
          causes: [
            'Endpoint wireless/wired profile was not updated to `EAP-TLS` (still authenticating with `PEAP-MSCHAPv2`) OR the AuthZ rule did not check `NetworkAccess:EapAuthentication == EAP-TLS` above the BYOD redirect rule.'
          ],
          resolution: [
            'Verify ISE Live Logs show `EAP-TLS` (not `PEAP`) on the post-CoA session and confirm the `EAP-TLS` AuthZ rule sits higher than the `BYOD_Portal_Redirect` rule.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does AD CS `NDES` SCEP proxy architecture inside ISE BYOD avoid exposing the Issuing CA directly to untrusted guest/BYOD endpoints?',
          a: 'ISE acts as an authenticated Registration Authority (RA) proxy: endpoints first pass user authentication and hit the ISE BYOD portal, after which ISE fetches a short-lived single-use challenge password from NDES `mscep_admin` over an isolated management path—never exposing `mscep_admin` or the Issuing CA RPC/DCOM ports directly to untrusted BYOD VLANs.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare Cisco ISE\'s `EST (RFC 7030)` enrollment workflow with legacy `SCEP` when provisioning 802.1X device certificates onto Catalyst 9000 switches or IoT gateways.',
          a: 'Legacy SCEP (`RFC 8894`) runs over cleartext HTTP relying on shared challenge passwords and PKCS#7 wrapping, making renewal automation clumsy. `EST (RFC 7030)` runs natively over HTTPS TLS 1.2/1.3, supports seamless zero-touch certificate renewal (`/simplereenroll`) authenticated by the device\'s existing mTLS certificate, and cleanly enforces modern cipher suites.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do enterprise architects increasingly avoid terminating BYOD SCEP on ISE Internal CA in favor of Intune/Jamf MDM PKCS/SCEP + ISE MDM API?',
          a: 'ISE Internal CA is bounded to ISE\'s own lifecycle and lacks full enterprise PKI CRL/HSM/template governance, while BYOD NSP portal redirects frequently stumble on modern mobile OS randomized MACs and captive-portal suppression. MDM-native SCEP/PKCS pushes `EAP-TLS` certs silently before the laptop ever hits campus Wi-Fi, leaving ISE strictly to enforce `AuthZ` + MDM compliance.',
          difficulty: 'Senior'
        },
        {
          q: 'In a Single-SSID BYOD onboarding flow, what exact sequence moves a laptop from the initial PEAP/Portal session into `EAP-TLS` without user re-association failures?',
          a: '1) Laptop connects via `PEAP` and hits an AuthZ rule matching `EapAuthentication != EAP-TLS`, returning `url-redirect` to the BYOD Portal; 2) User logs in and downloads `NSP`, which installs the `EAP-TLS` profile and fetches a cert via ISE/NDES SCEP; 3) ISE fires `CoA-Reauth` (`UDP 1700`) and the supplicant switches automatically to `EAP-TLS`, matching the higher-priority `EAP-TLS` AuthZ rule.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Model EST Device Enrollment & Single-SSID BYOD SCEP Transition in ISE',
        objectives: [
          'Configure an IOS-XE `EST` trustpoint (`RFC 7030`) and verify enrollment status.',
          'Trace the Single-SSID BYOD `PEAP -> Redirect -> SCEP -> CoA -> EAP-TLS` rule priority.'
        ],
        steps: [
          'Build `TP_ISE_EST` on a Catalyst 9300 pointing to `https://est.corp.example:8443/.well-known/est` and verify `show crypto pki trustpoints` status.',
          'Order two ISE Authorization rules: Rule 1 (`EapAuthentication == EAP-TLS` -> `Permit_Corp`) above Rule 2 (`AD_Employees` -> `BYOD_Redirect`).',
          'Walk through an offline trace of Live Logs before and after `CoA-Reauth` to verify why Rule 1 intercepts the post-provisioning session.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Bring Your Own Device (BYOD)',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_byod.html'
        },
        {
          label: 'IETF RFC 7030 — Enrollment over Secure Transport (EST)',
          url: 'https://www.rfc-editor.org/info/rfc7030'
        },
        {
          label: 'IETF RFC 8894 — Simple Certificate Enrolment Protocol (SCEP)',
          url: 'https://www.rfc-editor.org/info/rfc8894'
        },
        {
          label: 'Microsoft Intune — Configure Infrastructure to Support SCEP Certificate Profiles',
          url: 'https://learn.microsoft.com/en-us/mem/intune/protect/certificates-scep-configure'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 3. ise-crl-ocsp-revocation-failure-modes
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    pkiPolicySub,
    {
      id: 'ise-crl-ocsp-revocation-failure-modes',
      title: 'ISE CRL Caching, OCSP Responder Validation, AD CS Nonce Traps & Fail-Closed Outage Engineering',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Prevent enterprise-wide 802.1X EAP-TLS lockouts caused by PKI revocation stalls—dissecting ISE CRL download caching, Microsoft AD CS OCSP `Nonce` rejection, `id-kp-OCSPSigning` EKU verification, PSN source-interface routing, and `Never fail if OCSP/CRL unreachable` fail-open vs fail-closed trade-offs.',
      tags: [
        'ISE 3.4',
        'CRL',
        'OCSP',
        'RFC 6960',
        'AD CS',
        'EAP-TLS',
        'Revocation',
        'Live Logs'
      ],
      overview:
        'Certificate revocation checking is the silent killer of production `EAP-TLS` rollouts: an entire campus can authenticate cleanly for six months until an Offline Root CRL `NextUpdate` expires, an AD CS OCSP Responder rejects ISE\'s `Nonce` extension, or a firewall blocks PSN HTTP traffic on `GigabitEthernet0`. Inside Cisco ISE 3.4, revocation policy spans three distinct places: `Trusted Certificates` (`Download CRL` schedule and `CRL Distribution URL`), `OCSP Services` (`Nonce` toggle and responder trust), and each `Certificate Authentication Profile (CAP)` (`Use OCSP`, `Use CRL`, and `Never fail if OCSP/CRL is unreachable`). Understanding how ISE PSN caching, fallback order, and AD CS OCSP validation actually execute on the wire prevents catastrophic Monday-morning 802.1X outages.',
      keyConcepts: [
        {
          term: 'ISE CRL Caching vs `Bypass CRL Cache` & `NextUpdate` Expiry',
          detail:
            'Each ISE PSN downloads CRLs from the CA\'s `CDP` (or overridden URL in `Trusted Certificates`) on a scheduled interval (`Automatic Download` every `N` hours or `Bypass CRL cache` on `NextUpdate`). Crucially, if a Root or Sub-CA CRL\'s `NextUpdate` timestamp passes—for example, an Offline Root CRL with a 6-month validity wasn\'t manually resigned—ISE treats the CRL as stale/invalid and rejects ALL certificates under that CA if strict CRL checking is enforced!'
        },
        {
          term: 'The Microsoft AD CS OCSP `Nonce` Extension Trap',
          detail:
            'By default, Cisco ISE OCSP client requests include a cryptographic `Nonce` extension (`RFC 6960`) to defeat replay attacks, whereas Microsoft AD CS Online Responder disables OCSP Nonce responses by default (to preserve cached OCSP responses for high scale). Unless you uncheck `Include Nonce` in the ISE `OCSP Client Profile` (or explicitly enable Nonce on AD CS), EVERY `EAP-TLS` OCSP validation fails with `OCSP Nonce mismatch`!'
        },
        {
          term: 'OCSP Signing Certificate (`id-kp-OCSPSigning`) & `AIA` Trust Chain',
          detail:
            'ISE PSNs must validate the digital signature on the OCSP response itself: the responder\'s delegated signing certificate must carry the `OCSP Signing (1.3.6.1.5.5.7.3.9)` EKU, be issued by a CA in ISE `Trusted Certificates`, and match `OCSP Services` configuration—otherwise ISE throws `12516 OCSP responder signature verification failed`.'
        },
        {
          term: 'ISE CAP Revocation Order & Fail-Open vs Fail-Closed Policy',
          detail:
            'Inside `Certificate Authentication Profile`, engineers configure `Use OCSP` (checked first via AIA or explicit OCSP Service), fallback `Use CRL`, and the decisive resilience option: `Reject if OCSP/CRL unreachable` (fail-closed, high-security) vs `Never fail if OCSP/CRL is unreachable` (fail-open resilience for campus availability during brief PKI maintenance).'
        },
        {
          term: 'PSN Outbound Interface (`GigabitEthernet0`) & Proxy Bypass',
          detail:
            'Unlike `Admin` web browsing from an administrator\'s laptop, `OCSP` (`HTTP/80`) and `CDP CRL` (`HTTP/80` or `LDAP/389`) fetches originate directly from EVERY **PSN** node\'s `GigabitEthernet0` (or configured static route/proxy). Using `https://` in CDP/AIA URLs creates circular TLS validation loops and routinely fails on PSNs.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Trace ISE\'s exact per-handshake revocation state machine: when `CAP` checks `OCSP` first, the PSN reads the leaf cert\'s `AIA` OCSP URL (or `OCSP Service` override), queries `HTTP/80` (with or without `Nonce`), verifies the OCSP signer\'s `1.3.6.1.5.5.7.3.9` EKU against `Trusted Certificates`, caches the response up to `nextUpdate`, and falls back to `CRL` only if configured. Contrast fail-closed defense/PCI subnets against enterprise campuses using `CRL + OCSP` with graceful unreachable fallback.',
        'Preconditions: Ensure every `CDP` and `AIA` extension in corporate AD CS certificates uses plain `http://` (never `https://`), verify every PSN `GigabitEthernet0` can resolve DNS and reach HTTP/80 to CRL/OCSP VIPs, verify AD CS Online Responder `Nonce` policy matches ISE `OCSP Client Profile`, and monitor Offline Root CRL `NextUpdate` dates via automated calendar/telemetry alerts.',
        'Platform Limits: Microsoft AD CS OCSP Responders typically cap `Nonce` responses cleanly only at lower request rates because Nonce disables OCSP response caching (`100%` CPU per sign); turning `Include Nonce` OFF in ISE lets AD CS serve cached responses at 10,000+ req/sec. ISE PSN CRL cache sizes handle standard enterprise CRLs (`<10–20 MB`), though gigantic multi-million-entry CRLs spike PSN memory and trigger slow CRL parsing stalls—favor Delta CRLs or OCSP at extreme scale.',
        'Operational Risk Warning: Deploying strict `Reject if OCSP/CRL unreachable` WITHOUT redundant HTTP CRL/OCSP endpoints behind a resilient load balancer creates a Tier-0 single point of failure: a 5-minute IIS restart on AD CS locks out every wired and wireless employee across the enterprise simultaneously! Likewise, setting `CRL Automatic Download` interval longer than the CA\'s `CRL NextUpdate` guarantees periodic stale-CRL rejections.',
        'Deterministic Rollback: If a PKI outage triggers `12516 OCSP / CRL check failed` across `Operations > RADIUS > Live Logs`, immediately open the active `Certificate Authentication Profile` (`Administration > Identity Management > External Identity Sources > Certificate Authentication Profile`), temporarily disable strict OCSP or enable `Continue` / `Never fail if OCSP/CRL unreachable` (per incident change approval), and verify recovery in Live Logs within 60 seconds while restoring the CRL/OCSP responder.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 & ISE PSN Revocation Path & AD CS OCSP Profile Model (Simulated)',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
! Catalyst 9300 CRL/OCSP Verification Policy (for RadSec / Switch PKI Peers)
crypto pki trustpoint TP_CORP_SUBCA
 revocation-check ocsp crl none
!
! === ISE 3.4 OCSP & CRL Policy Configuration Model ===
! 1. Administration > System > Certificates > Certificate Management > OCSP Services:
!    - Profile Name: OCSP_ADCS_CORP
!    - OCSP URL: http://ocsp.corp.example/ocsp
!    - [ ] Include Nonce (UNCHECKED for Microsoft AD CS default cached OCSP!)
!    - [x] Validate OCSP Response Signature (Trust Anchor: CORP-ISSUING-SUBCA-01)
! 2. Administration > System > Certificates > Certificate Management > Trusted Certificates:
!    - CORP-ISSUING-SUBCA-01 -> CRL Verification:
!      [x] Download CRL Automatically (Interval: 4 hours; must be < CRL NextUpdate!)
!      CRL Distribution URL: http://crl.corp.example/CertEnroll/CORP-ISSUING-SUBCA-01.crl
! 3. Certificate Authentication Profile (CAP_CORP_EAPTLS):
!    - [x] Use OCSP (Profile: OCSP_ADCS_CORP)
!    - [x] Use CRL (Fallback if OCSP unreachable)
!    - [x] Never fail authentication if OCSP/CRL is unreachable (Campus Availability Mode)`
        },
        {
          title: 'ISE PSN CRL/OCSP Reachability & Live Log Failure Diagnosis + Simulated Output',
          platform: 'Cisco ISE 3.4 CLI + OpenSSL Forensics',
          code: `! === ISE PSN CLI Diagnostics ===
! nslookup ocsp.corp.example
! show logging application ise-psc.log | include OCSP|CRL|12516
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! ISE-PSN-01/admin# show logging application ise-psc.log | include OCSP
! ERROR [OCSPClient] - OCSP response from http://ocsp.corp.example/ocsp missing expected Nonce!
!
! Simulated ISE Live Log Detail (Operations > RADIUS > Live Logs):
! Auth Status: Failed | Reason: 12516 OCSP / CRL check failed
! Step 1: 12508 EAP-TLS Server sending ServerHello/Cert
! Step 2: 12515 Client certificate chain validated against Trusted Store
! Step 3: 12516 OCSP responder rejected request (Nonce mismatch) -> CRL disabled -> REJECT
!
! Fix Applied: Uncheck 'Include Nonce' in OCSP_ADCS_CORP -> Re-test -> Result: 5200 Authentication succeeded`
        }
      ],
      expected:
        'Simulated evidence: `ise-psc.log` and Live Log event `12516` prove an AD CS OCSP `Nonce mismatch` rejection during `EAP-TLS` Step 3, which clears immediately upon unchecking `Include Nonce` in `OCSP_ADCS_CORP` and enabling CRL fallback.',
      comparisonTable: {
        title: 'ISE Revocation Verification Modes & Failure Signatures',
        headers: ['Check Mode in CAP', 'Latency & Network Dependency', 'Security vs Availability', 'Classic Production Failure Mode'],
        rows: [
          ['`OCSP Only` (Strict)', 'Real-time HTTP/80 per uncached session', 'Instant revocation; fails on responder outage', 'AD CS `Nonce` mismatch or missing `id-kp-OCSPSigning` EKU'],
          ['`CRL Only` (`Auto Download`)', 'Local PSN RAM cache (zero per-login RTT)', 'Resilient to brief HTTP hiccups; lag = CRL cycle', 'Offline Root `NextUpdate` expires -> total CA chain rejection'],
          ['`OCSP + CRL Fallback`', 'OCSP first, cached CRL on timeout', 'Balanced speed + survivability', 'PSN firewall blocks HTTP/80 from PSN `Gi0` IP'],
          ['`Ignore / Never Fail`', 'Checks if reachable, permits if down', 'Zero PKI outage blast radius', 'Revoked cert accepted during prolonged OCSP/CRL blackout']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Every `EAP-TLS` login fails immediately after enabling `Use OCSP` in ISE with `12516 OCSP check failed`, even though Windows domain workstations pass OCSP cleanly',
          causes: [
            'ISE sends an OCSP `Nonce` extension by default while Microsoft AD CS Online Responder rejects or omits Nonce in cached mode.',
            'Or the AD CS OCSP signing cert lacks `OCSP Signing (1.3.6.1.5.5.7.3.9)` EKU in the Issuing CA trust chain.'
          ],
          resolution: [
            'Uncheck `Include Nonce` under `Administration > System > Certificates > OCSP Services` for AD CS responders (or configure AD CS array to accept Nonce if scale permits).',
            'Verify the OCSP response certificate chain resolves cleanly to ISE `Trusted Certificates`.'
          ]
        },
        {
          symptom:
            'EAP-TLS logins fail suddenly at midnight across all branches with `12516 CRL expired`, even though no certificates were revoked',
          causes: [
            'The Offline Root CA or Issuing Sub-CA CRL reached its `NextUpdate` timestamp without a fresh CRL published to the HTTP `CDP` URL, or ISE PSN could not reach `http://crl.corp.example/` over `Gi0` to refresh its cache.'
          ],
          resolution: [
            'Verify `NextUpdate` on the published CRL (`openssl crl -in root.crl -inform DER -noout -nextupdate`), republish a valid Root/Sub-CA CRL immediately, and trigger manual `Download CRL` on ISE `Trusted Certificates`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can enabling `OCSP` checking in ISE against a Microsoft AD CS OCSP Responder fail every `EAP-TLS` validation until a single ISE OCSP Profile checkbox (`Nonce`) is unchecked?',
          a: 'Cisco ISE includes an `OCSP Nonce` extension (`RFC 6960`) in queries by default for replay protection, whereas Microsoft AD CS Online Responder disables Nonce support by default so it can cache pre-signed OCSP responses in memory. When ISE receives a cached OCSP response lacking the matching Nonce, it fails validation (`12516`) until `Include Nonce` is disabled in the ISE OCSP profile.',
          difficulty: 'Principal'
        },
        {
          q: 'How does Cisco ISE\'s `CRL Distribution URL` automatic download schedule interact with `Ignore CRL` / `Never fail if OCSP/CRL unreachable` during an internal PKI web server outage?',
          a: 'ISE PSNs cache downloaded CRLs locally in memory/disk until `NextUpdate` expires. If the HTTP CRL server goes down temporarily, PSNs keep validating cleanly using the cached CRL until `NextUpdate` passes; once `NextUpdate` expires, strict mode (`Reject`) denies all logins, whereas `Never fail if OCSP/CRL unreachable` keeps corporate access alive until the CDP server recovers.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can an ISE PSN pass `curl` tests to an internal CRL HTTP endpoint from an admin jump host yet fail CRL fetches inside `ise-psc.log`?',
          a: 'Revocation fetches execute directly from each individual PSN\'s `GigabitEthernet0` (or configured ISE proxy) rather than the PAN GUI or admin jump host. Firewalls frequently permit the admin subnet or PAN IP to HTTP/80 on the CDP/OCSP VIP while silently dropping outbound HTTP/80 or DNS from remote branch/DMZ PSNs.',
          difficulty: 'Senior'
        },
        {
          q: 'When troubleshooting ISE Live Log error `12516`, how do you separate an expired CRL (`NextUpdate` passed) from an untrusted OCSP signing certificate (`id-kp-OCSPSigning`)?',
          a: 'Inspect `ise-psc.log` alongside the `Trusted Certificates > CRL` status column and OpenSSL `ocsp` verification: an expired CRL logs `CRL has expired / NextUpdate in past` (fix: publish fresh CRL from CA), whereas an OCSP signing failure logs `OCSP signer cert untrusted / missing id-kp-OCSPSigning EKU` (fix: enroll proper OCSP Response Signing template and trust its Issuing CA in ISE).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Reproduce AD CS OCSP Nonce Rejection & Verify CRL Fallback in ISE',
        objectives: [
          'Observe `12516` failure behavior when `Include Nonce` mismatches responder behavior.',
          'Validate CRL `NextUpdate` margins and `Never fail if OCSP/CRL unreachable` survivability.'
        ],
        steps: [
          'Configure an ISE `OCSP Service` pointing to an AD CS/OpenSSL OCSP responder with `Include Nonce` enabled against a non-nonce responder; inspect Live Logs step `12516`.',
          'Uncheck `Include Nonce`, add `CRL Verification` (`4-hour` download interval vs `7-day` CRL lifetime) on the Issuing Sub-CA, and re-test `EAP-TLS`.',
          'Block HTTP/80 to the OCSP responder while leaving the cached CRL valid to confirm seamless CRL fallback without dropping active logins.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.3 Administrator Guide — Secure Wired Access & Certificate Validation',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html'
        },
        {
          label: 'IETF RFC 6960 — Online Certificate Status Protocol (OCSP)',
          url: 'https://datatracker.ietf.org/doc/html/rfc6960'
        },
        {
          label: 'IETF RFC 5280 — X.509 PKI Certificate and CRL Profile',
          url: 'https://datatracker.ietf.org/doc/html/rfc5280'
        },
        {
          label: 'Cisco Catalyst 9300 Security Configuration Guide — Certificate Authorization & Revocation',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_authorization_and_revocation_of_certificates_in_a_pki.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 4. ise-policy-sets-eval-order-shadowing
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    pkiPolicySub,
    {
      id: 'ise-policy-sets-eval-order-shadowing',
      title: 'ISE Policy Sets Evaluation Order, Authentication Failure Actions, ISS Flow & Rule Shadowing',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Eliminate policy shadowing and accidental auth lockouts by mastering ISE 3.x Policy Set top-down matching, `Reject` vs `Continue` vs `Drop` Authentication failure branches, `Identity Source Sequence (ISS)` stop conditions, and `Global -> Local -> Standard (First vs Multiple Match)` Authorization precedence.',
      tags: [
        'ISE 3.4',
        'Policy Sets',
        'Rule Shadowing',
        'ISS',
        'AuthC',
        'AuthZ',
        'First Match',
        'Multiple Match'
      ],
      overview:
        'Cisco ISE 3.3/3.4 evaluates Network Access requests through a strict multi-stage pipeline: **Policy Sets** (top-down first-match entry condition) -> **Allowed Protocols** -> **Authentication Policy** (top-down first-match, with `Identity Source Sequence` lookup) -> **Authorization Policy** (`Global Exceptions` -> `Local Exceptions` -> `Standard Rules` -> `Default`). Almost every confusing "valid user got the wrong dACL" or "802.1X fell into MAB denial" incident traces back to **rule shadowing**, overly broad Policy Set conditions (e.g., matching `Wired` without excluding `802.1X` vs `MAB`), misconfigured `If Auth fail -> Reject` preventing fallback, or selecting `Multiple Matched` in Authorization without understanding attribute collision.',
      keyConcepts: [
        {
          term: 'Top-Down Policy Set Entry Criteria & Shadowing',
          detail:
            'ISE evaluates Policy Sets from Rank 1 downward and enters ONLY the **first** Policy Set whose condition evaluates true (`Allowed Protocols` is bound per Policy Set!). If Rank 1 (`Wired_MAB_Only`) matches `Device:Device Type = Campus_Switch` without checking `RADIUS:Service-Type = Call Check` (MAB), it shadows Rank 2 (`Wired_802.1X`) completely and rejects every EAP laptop!'
        },
        {
          term: 'Authentication Policy `Reject` vs `Continue` vs `Drop` Failure Actions',
          detail:
            'Each Authentication rule defines independent actions for `Authentication Failed`, `User Not Found`, and `Process Failed`: `Reject` immediately returns `RADIUS Access-Reject` (stopping evaluation); `Drop` silently discards the packet (used for unknown MACs to prevent RADIUS reject storms? Careful: on IBNS 2.0 `Drop` causes NAD timeout!); `Continue` advances into **Authorization Policy** despite AuthN failure—useful ONLY for MAB `Unknown` endpoints to land on Guest/Profiling/Onboarding portals!'
        },
        {
          term: 'Identity Source Sequence (`ISS`) Stop-vs-Proceed Semantics',
          detail:
            'An `ISS` chains stores (e.g., `CAP_Machine -> AD_Corp -> Internal_Endpoints`). Crucially, the checkbox **`Do not access other stores in the sequence if a selected identity store cannot be accessed`** prevents fallback during AD outages, whereas **`Treat as if the user was not found and proceed`** keeps searching secondary stores (`Internal Users` / `Guest`)—yet can mask an AD lookup failure if misapplied.'
        },
        {
          term: 'Authorization Evaluation Order: `Global` -> `Local` -> `Standard` -> `Default`',
          detail:
            'Inside a Policy Set, ISE checks `Global Exceptions` (shared across all Policy Sets) first, then `Local Exceptions` (scoped to this Policy Set), then `Standard Authorization Rules`, and finally the Policy Set `Default` rule (typically `DenyAccess`).'
        },
        {
          term: 'Authorization `First Matched` vs `Multiple Matched` Trap',
          detail:
            'By default (`First Matched`), the highest-ranking matching Authorization rule wins completely—making narrow conditions (`AD-Group = NetAdmins + Posture = Compliant`) mandatory ABOVE broad rules (`AD-Domain-Users`). In `Multiple Matched` mode, ISE merges non-conflicting profiles from ALL matching rules, yet if two rules return conflicting VLANs or dACLs, unpredictable precedence or silent override breaks segmentation.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Explain ISE Policy Sets as a deterministic three-gate funnel: Gate 1 selects ONE Policy Set via top-down match (binding one `Allowed Protocols` profile); Gate 2 runs ONE Authentication rule (returning `Identity` or `Continue` into AuthZ); Gate 3 walks `Global Exceptions -> Local Exceptions -> Standard Rules -> Default` to emit RADIUS `Access-Accept` AV-pairs.',
        'Preconditions: Standardize `NAD` Device Groups (`Location`, `Device Type`) before writing Policy Sets, separate `Wired_Dot1X` (`RADIUS:NAS-Port-Type = Ethernet` + `Service-Type != Call Check`) from `Wired_MAB` (`Service-Type = Call Check`) explicitly, and document rule ordering conventions (Most Specific / High Privilege at top, Broad / Quarantine at bottom).',
        'Platform Limits: ISE scales cleanly to hundreds of rules, yet sprawling policy sets with `100+` complex regex/AD-attribute conditions per PSN increase AuthZ latency and `MnT` Live Log evaluation overhead. Keep `Policy Sets` clean (`<= 10–15` sets per enterprise) and avoid querying AD LDAP groups inside Policy Set entry conditions—Policy Set conditions are evaluated BEFORE `Identity Source` authentication runs, so user/AD-group attributes do NOT exist yet at Policy Set entry!',
        'Operational Risk Warning: Placing `If User Not Found -> Continue` on a *corporate 802.1X* rule while leaving an overly broad `Default` or bottom `Permit_Fallback` rule in Authorization accidentally grants unauthenticated devices network access! Never place an `AD Group` condition inside a Policy Set top-level entry condition (`Condition` applies pre-AuthC only to RADIUS/NAD/Device/Protocol attributes).',
        'Deterministic Rollback: Duplicate or export Policy Sets (`Policy > Policy Sets > Export`) before editing rule order or exceptions. In ISE 3.3/3.4, use `Disabled` status toggles on newly staged rules so reverting an accidental shadowing rule takes a single click (`Disable` + `Save`) without reconstructing conditions.'
      ],
      cliConfigs: [
        {
          title: 'ISE 3.4 Policy Set Order, Wired 802.1X vs MAB Split & AuthC Branches (Simulated)',
          platform: 'Cisco ISE 3.4 Policy Model',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
! Policy Sets (Evaluated Top-Down — First Match Wins!)
!
! [Rank 1] Policy Set: Wired_802.1X
!   Entry Condition: RADIUS:NAS-Port-Type EQUALS Ethernet
!                    AND RADIUS:Service-Type NOT_EQUALS Call Check (MAB)
!   Allowed Protocols: CORP_WIRED_DOT1X (EAP-TLS, TEAP)
!   AuthC Rules:
!     1. EAP-TLS_Machines: IF NetworkAccess:EapAuthentication == EAP-TLS
!        Use: CAP_CORP_EAPTLS | Fail: Reject | NotFound: Reject | ProcFail: Drop
!   AuthZ Rules (First Matched):
!     1. [Local Exception] Emergency_Quarantine_ANC
!     2. Corp_Domain_Computers: IF AD_Corp:ExternalGroups == Domain Computers -> CORP_FULL (SGT 10)
!     3. Default -> DenyAccess
!
! [Rank 2] Policy Set: Wired_MAB
!   Entry Condition: RADIUS:NAS-Port-Type EQUALS Ethernet
!                    AND RADIUS:Service-Type EQUALS Call Check
!   Allowed Protocols: CORP_MAB_ONLY (Process Host Lookup ONLY)
!   AuthC Rules:
!     1. MAB_Endpoints: IF Wired_MAB -> Use: Internal Endpoints
!        AuthFail: Continue | UserNotFound: Continue | ProcFail: Drop
!        (Note: 'Continue' allows UNKNOWN MACs to enter AuthZ -> Unknown/Profiling VLAN!)
!   AuthZ Rules (First Matched):
!     1. Profiled_IP_Phones: IF EndPointPolicy == Cisco-IP-Phone -> VOICE_VLAN_110 (SGT 20)
!     2. Known_Printers:    IF IdentityGroup == Static-Printers -> PRINTER_DACL (SGT 30)
!     3. Default -> PROFILING_QUARANTINE_VLAN_99`
        },
        {
          title: 'ISE Policy Evaluation Trace Verification + Simulated Live Log Output',
          platform: 'Cisco ISE 3.4 Operations > RADIUS > Live Logs',
          code: `! === Catalyst 9300 Session Check + ISE Live Log Trace ===
show access-session interface GigabitEthernet1/0/14 details
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! Simulated ISE Live Log — Shadowing Bug vs Corrected Policy Set:
! [BEFORE FIX — Shadowed Policy Set]:
!   RADIUS Req: NAS-Port-Type=Ethernet, Service-Type=Framed (802.1X EAP-TLS)
!   15049 Evaluating Policy Set 'Wired_MAB' (Condition: NAS-Port-Type=Ethernet ONLY!) -> MATCHED!
!   15041 Evaluating Allowed Protocols 'CORP_MAB_ONLY' -> EAP-TLS NOT ALLOWED -> REJECT!
!
! [AFTER FIX — Added Service-Type != Call Check to Wired_802.1X Rank 1]:
!   15049 Evaluating Policy Set 'Wired_802.1X' -> MATCHED!
!   15048 Evaluating AuthC 'EAP-TLS_Machines' -> CAP_CORP_EAPTLS -> PASSED
!   15036 Evaluating AuthZ 'Corp_Domain_Computers' -> Result: CORP_FULL (SGT 10)`
        }
      ],
      expected:
        'Simulated evidence: ISE Live Log step `15049` confirms `Wired_MAB` initially shadowed `Wired_802.1X` because `Service-Type = Call Check` was omitted from Policy Set matching; adding `Service-Type != Call Check` routes `EAP-TLS` cleanly to `Corp_Domain_Computers`.',
      comparisonTable: {
        title: 'ISE Policy Set Evaluation Pipeline & Failure Branch Behavior',
        headers: ['Pipeline Stage', 'Evaluation Rule', 'Valid Attribute Scope', 'Common Shadowing / Config Trap'],
        rows: [
          ['`Policy Set Entry`', 'Top-down First Match', 'RADIUS, NAD, Device Type, Protocol ONLY', 'Referencing AD User Groups before AuthC runs -> always false!'],
          ['`Authentication Policy`', 'Top-down First Match', 'EAP type, Protocol, Wired/Wireless condition', 'Setting `Reject` instead of `Continue` on MAB breaks profiling'],
          ['`Identity Source Sequence`', 'Sequential stores (`CAP` / `AD` / `Internal`)', 'Lookup stores after Protocol check', 'Skipping remaining stores on unreachable AD vs masking failures'],
          ['`Authorization Policy`', '`Global Exc -> Local Exc -> Standard -> Default`', 'User/Machine groups, Posture, Profiler, NAD', 'Broad `Domain Users` rule above specific `Admins` / `Posture` rule']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Corporate 802.1X laptops suddenly fail with `EAP type not allowed` in ISE Live Logs right after an engineer creates a new `Wired_MAB` Policy Set',
          causes: [
            'The new `Wired_MAB` Policy Set sits higher in rank than `Wired_802.1X` and uses a broad condition (`Device:Location == Campus` or `NAS-Port-Type == Ethernet`) without specifying `RADIUS:Service-Type == Call Check` (or `NetworkAccess:AuthenticationMethod == Lookup`).'
          ],
          resolution: [
            'Inspect Live Log step `15049` to see which Policy Set matched.',
            'Add `RADIUS:Service-Type EQUALS Call Check` to `Wired_MAB` and move `Wired_802.1X` (`Service-Type != Call Check` or `Wired_802.1X` compound condition) to Rank 1.'
          ]
        },
        {
          symptom:
            'Brand-new IP cameras fail `MAB` with immediate `Access-Reject` instead of landing in the `PROFILING_QUARANTINE` Authorization rule',
          causes: [
            'The MAB Authentication rule has `If User not found` set to `Reject` instead of `Continue`, aborting the pipeline before Authorization Policy (`Default -> PROFILING_QUARANTINE`) is ever evaluated.'
          ],
          resolution: [
            'Under the MAB Authentication Policy options, set `If Auth fail = Continue` and `If User not found = Continue` (keeping `Process fail = Drop`), then verify Live Logs reach `15036 Evaluating Authorization Policy`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does Cisco ISE evaluate `Policy Sets` top-down, and how does placing a broad `Wired_MAB` Policy Set above `Wired_802.1X` break corporate laptops?',
          a: 'ISE scans Policy Sets from Rank 1 downward and locks into the VERY FIRST Policy Set whose entry condition matches—even if its `Allowed Protocols` rejects the client\'s EAP method. If `Wired_MAB` sits above `Wired_802.1X` matching only `NAS-Port-Type = Ethernet`, 802.1X frames enter `Wired_MAB`, hit `MAB-Only` Allowed Protocols, and fail immediately with `EAP not allowed`.',
          difficulty: 'Senior'
        },
        {
          q: 'What is the critical operational difference between setting `If Auth fail -> Reject` versus `Continue` inside an ISE Authentication Policy rule?',
          a: '`Reject` immediately terminates processing and sends `RADIUS Access-Reject` to the switch—ideal for corporate 802.1X where unknown users must fail immediately. `Continue` suppresses the failure and passes the session forward into `Authorization Policy`—essential for MAB so unknown IoT MACs are not locked out before reaching a Profiling/Quarantine Authorization Profile.',
          difficulty: 'Senior'
        },
        {
          q: 'Explain the evaluation precedence inside an ISE Policy Set\'s Authorization section across `Global Exceptions`, `Local Exceptions`, `Standard Rules`, and `Default`, including `First Matched` vs `Multiple Matched`.',
          a: 'ISE evaluates `Global Exceptions` first across every Policy Set, then `Local Exceptions` scoped to the matched Policy Set, then `Standard Authorization Rules`, and finally `Default`. Under `First Matched` (recommended default), the first true rule emits its Authorization Profile and exits; `Multiple Matched` evaluates all rules and attempts profile merging, which causes collisions if two rules specify different VLANs or dACLs.',
          difficulty: 'Principal'
        },
        {
          q: 'How can an `Identity Source Sequence (ISS)` configured with `Treat as if user was not found and proceed` inadvertently mask an AD lockout or certificate mapping failure?',
          a: 'When `ISS` searches `CAP_Machine -> AD_Corp -> Internal_Users` with `Treat as if user was not found and proceed` enabled, an unreachable AD Domain Controller or failed `CAP` lookup does not abort cleanly—ISE silently falls through to `Internal_Users`, logs a generic `User not found` instead of an AD connectivity/CAP error, and can even match a legacy local test account.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Reorder Shadowed Policy Sets & Trace AuthC `Continue` vs `Reject`',
        objectives: [
          'Separate `Wired_802.1X` and `Wired_MAB` Policy Sets deterministically.',
          'Observe Live Log step `15049` and `15036` across `Reject` vs `Continue`.'
        ],
        steps: [
          'Create `Wired_802.1X` (Rank 1, `Wired_802.1X` compound condition) and `Wired_MAB` (Rank 2, `Service-Type == Call Check`).',
          'Set `MAB` Authentication rule `If User Not Found = Reject`, test an unknown MAC, and confirm Live Logs never reach Authorization.',
          'Change `If User Not Found = Continue` on `MAB`, re-test the unknown MAC, and confirm it hits `Authorization Default -> PROFILING_QUARANTINE_VLAN_99`.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.3 Administrator Guide — Policy Sets & Authorization Evaluation',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3.html'
        },
        {
          label: 'Cisco ISE 3.3 Administrator Guide — Secure Wired Access Configuration',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html'
        },
        {
          label: 'Cisco ISE Performance, Scalability, and Best Practices',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/cisco-ise-performance-scalability-and-best-practices.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 5. ise-allowed-protocols-authc-matrix
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    pkiPolicySub,
    {
      id: 'ise-allowed-protocols-authc-matrix',
      title: 'ISE Allowed Protocols Matrix: Hardening EAP-TLS 1.3, TEAP Chaining, PEAP Downgrade & MAB Isolation',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Replace Cisco ISE\'s permissive `Default Network Access` profile with purpose-built `Allowed Protocols Services` per Policy Set—governing `EAP-Response/Nak` negotiation, `TLS 1.3` (`RFC 9190`) vs `TLS 1.2` cipher hygiene, `TEAP` chaining options, and strict elimination of `PAP`/`EAP-MD5`/`MSCHAPv1`.',
      tags: [
        'ISE 3.4',
        'Allowed Protocols',
        'EAP-TLS',
        'TLS 1.3',
        'TEAP',
        'PEAP',
        'MAB',
        'RFC 9190'
      ],
      overview:
        'Cisco ISE ships with a permissive built-in Allowed Protocols service (`Default Network Access`) that leaves weak legacy methods—such as `PAP/ASCII`, `CHAP`, `MS-CHAPv1`, `EAP-MD5`, and `Allow Weak Ciphers`—far too accessible across general policy sets. In production enterprise architectures, each `Policy Set` must reference a narrow custom `Allowed Protocols Service` tailored to its trust boundary: strict `EAP-TLS` + `TEAP` (with TLS 1.2/1.3 strong ciphers) for corporate 802.1X, `Process Host Lookup` ONLY for dedicated MAB sets, and `Allow PAP/ASCII` isolated exclusively to Captive Portal / legacy VPN edge sets.',
      keyConcepts: [
        {
          term: '`Default Network Access` Downgrade Exposure',
          detail:
            'When `Default Network Access` allows `PEAP-MSCHAPv2`, `EAP-MD5`, and `PAP` inside a corporate Policy Set, misconfigured supplicants or rogue access relays can negotiate weaker inner methods or expose NTLM hashes instead of failing closed onto certificate-based `EAP-TLS` / `TEAP`.'
        },
        {
          term: '`EAP-Request` / `EAP-Response/Nak` Protocol Negotiation (`RFC 3748`)',
          detail:
            'ISE proposes its `Preferred EAP Protocol` (set inside Allowed Protocols, e.g., `EAP-TLS` or `TEAP`) right after the client\'s `EAP-Response/Identity`. If the supplicant supports only `PEAP`, it sends `EAP-Response/Nak` listing its desired method; ISE checks whether that method is enabled in the Policy Set\'s Allowed Protocols—if disabled, ISE sends `RADIUS Access-Reject` immediately.'
        },
        {
          term: '`Allow EAP-TLS` + `TLS 1.3` (`RFC 9190`) & `Check Certificate Exists in AD`',
          detail:
            'ISE 3.4 supports `EAP-TLS 1.3` (`RFC 9190`) and `TEAP` over TLS 1.3—eliminating weak RSA key-exchange and CBC ciphers while providing faster 1-RTT handshakes. Enabling `Allow Weak Ciphers` (`RC4`, `3DES`, TLS 1.0/1.1) must remain strictly disabled unless quarantined legacy medical/OT devices have temporary exceptions.'
        },
        {
          term: '`Allow TEAP` (`RFC 9930` / historical `RFC 7170`) Chaining & Inner Method Controls',
          detail:
            'Inside ISE Allowed Protocols, `TEAP` explicitly governs `Allow EAP-TLS` and `Allow EAP-MSCHAPv2` inner methods, `EAP Chaining` (`Machine + User` two-phase inner authentication), and `Allow Anonymous Provisioning` (keep OFF; RFC 9930 [Feb 2026] obsoleted RFC 7170 and removed all PAC mechanisms while ISE 3.4 currently tracks RFC 7170 + RFC 9427 TLS 1.3).'
        },
        {
          term: '`Process Host Lookup` Isolation for MAB vs Guest/VPN `PAP/MSCHAPv2`',
          detail:
            '`Process Host Lookup` is the exact checkbox enabling ISE to answer RADIUS `MAB` (`Service-Type = Call Check`) requests. Separate `AP_CORP_DOT1X` (`EAP-TLS` + `TEAP` ONLY, `Process Host Lookup` OFF), `AP_CORP_MAB` (`Process Host Lookup` ONLY), and `AP_GUEST_CWA` (`Process Host Lookup` + `PAP` for portal authentication).'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Show clearly how Allowed Protocols functions as the **cryptographic admission filter** between Policy Set Selection and Authentication Rule evaluation. Highlight why `Preferred EAP Protocol` reduces EAP round-trips (`Nak` avoidance) and why keeping `Process Host Lookup` disabled inside corporate 802.1X Policy Sets guarantees MAB traffic can never hijack an 802.1X Policy Set.',
        'Preconditions: Inventory OS supplicant readiness across Windows 11, macOS, iOS, Android, and Linux (`wpa_supplicant`) for `TLS 1.2` / `TLS 1.3` and `TEAP` (`RFC 9930` target / `RFC 7170` + `RFC 9427` baseline) before unchecking `PEAP` or legacy TLS versions; verify `EAP-TLS` / `TEAP` server certificates use SHA-256+ and RSA-2048+ / ECDSA P-256+.',
        'Platform Limits: Older embedded Wi-Fi printers, legacy barcode scanners, or Windows 7/CE warehouse handhelds lack `TLS 1.2`/`TLS 1.3` and `TEAP` support—forcing `TLS 1.2` compatibility (`TLS 1.0/1.1` only inside an isolated quarantine/legacy Policy Set!) or hardware replacement. Additionally, enabling `EAP-TLS 1.3` requires supplicants that conform to RFC 9190 key-exporter derivation (`Windows 11 22H2+`, `macOS 13+`, modern `wpa_supplicant 2.10+`).',
        'Operational Risk Warning: Unchecking `Allow PEAP` globally in a live `Default Network Access` profile before verifying that 100% of corporate endpoints have switched to `EAP-TLS`/`TEAP` causes an instant campus-wide Wi-Fi and wired outage! Similarly, enabling `Allow Anonymous Provisioning` on `TEAP` or `EAP-FAST` opens unauthenticated TLS PAC/cert provisioning paths unless strictly gated.',
        'Deterministic Rollback: Clone `Default Network Access` into new dedicated Allowed Protocols objects (`AP_CORP_DOT1X`, `AP_CORP_MAB`) rather than mutating Cisco\'s built-in `Default Network Access`. If `TLS 1.3` or `PEAP` removal breaks a fleet segment, switch the Policy Set dropdown back to the staged compatibility Allowed Protocols service (`AP_TRANSITION_PEAP_TLS`) in under 15 seconds.'
      ],
      cliConfigs: [
        {
          title: 'Hardened ISE 3.4 Per-Policy-Set Allowed Protocols Matrix (Simulated Model)',
          platform: 'Cisco ISE 3.4 Policy Elements',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
! Policy > Policy Elements > Results > Authentication > Allowed Protocols
!
! 1) AP_CORP_DOT1X_STRICT (Bound to Policy Set: Wired_802.1X & Wireless_Corp):
!    [ ] Process Host Lookup (MAB disabled here!)
!    [ ] Allow PAP/ASCII | [ ] Allow CHAP | [ ] Allow MS-CHAPv1 | [ ] Allow MS-CHAPv2
!    [ ] Allow EAP-MD5   | [ ] Allow LEAP | [ ] Allow PEAP      | [ ] Allow EAP-FAST
!    [x] Allow EAP-TLS   (Preferred EAP Protocol: EAP-TLS)
!        [x] Allow TLS 1.3 (RFC 9190) | [ ] Allow Weak Ciphers
!    [x] Allow TEAP (ISE 3.4: RFC 7170 + RFC 9427; RFC 9930 target standard)
!        [x] Allow EAP-TLS (Inner) | [ ] Allow EAP-MSCHAPv2 (Credential Guard SSO-safe!)
!        [x] Enable EAP Chaining
!
! 2) AP_CORP_MAB_ONLY (Bound to Policy Set: Wired_MAB):
!    [x] Process Host Lookup (ONLY method enabled!)
!    [ ] All EAP / PAP / CHAP / MS-CHAP checkboxes UNCHECKED
!
! 3) AP_CWA_GUEST (Bound to Policy Set: Guest_CWA):
!    [x] Process Host Lookup (Initial CWA MAC check)
!    [x] Allow PAP/ASCII (Required for ISE Guest Portal web credentials)`
        },
        {
          title: 'EAP-Response/Nak Negotiation & TLS 1.3 Session Audit + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4 Live Logs',
          code: `show dot1x all details
show access-session interface GigabitEthernet1/0/8 details
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-BLDG2-IDF1# show access-session interface GigabitEthernet1/0/8 details
!   Interface: GigabitEthernet1/0/8 | Method: dot1x | Status: Authz Success
!   User-Name: host/WIN11-FIN-042.corp.example
!   EAP Method: EAP-TLS (TLS 1.3 AEAD-AES256-GCM-SHA384)
!
! Simulated ISE Live Log (Client Offering PEAP against AP_CORP_DOT1X_STRICT):
!   Step 11001: Received RADIUS Access-Request (EAP-Response/Identity)
!   Step 11507: Extracted EAP-Response/Nak requesting PEAP
!   Step 12800: Method PEAP is NOT allowed in Allowed Protocols 'AP_CORP_DOT1X_STRICT' -> REJECT`
        }
      ],
      expected:
        'Simulated evidence: `show access-session` confirms `EAP-TLS` negotiating `TLS 1.3 AEAD-AES256-GCM-SHA384`, while ISE Live Logs (`Step 11507` / `12800`) confirm `EAP-Response/Nak` requesting `PEAP` is cleanly rejected by `AP_CORP_DOT1X_STRICT`.',
      comparisonTable: {
        title: 'Allowed Protocols Method Security & Isolation Matrix',
        headers: ['Method / Option', 'Cryptographic Posture', 'Where Allowed', 'Operational Risk If Over-Permitted'],
        rows: [
          ['`EAP-TLS` (TLS 1.2/1.3)', 'Mutual X.509 certificate auth (Strong)', 'Corporate Wired & Wireless Policy Sets', 'Requires working PKI/MDM & NTP discipline'],
          ['`TEAP` (`EAP-TLS` inner)', 'TLS tunnel + Machine/User EAP Chaining', 'Windows 11 / modern corporate 802.1X', 'Legacy scanners/printers fail TEAP negotiation'],
          ['`PEAP-MSCHAPv2`', 'Server-cert TLS + NTLM inner hash', 'Temporary migration Policy Set only', 'Credential Guard blocks cached SSO hashes; vulnerable if server cert unpinned'],
          ['`Process Host Lookup` (MAB)', 'Cleartext MAC address (Zero crypto)', 'Dedicated `Wired_MAB` / `CWA` sets only', 'Allows spoofing if permitted in corporate 802.1X set'],
          ['`EAP-MD5` / `PAP` / `Weak Ciphers`', 'Deprecated / Cleartext / Weak TLS', '`PAP` ONLY in CWA Portal; `MD5` NEVER', 'Trivial offline cracking & downgrade exposure']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Legacy barcode printers on `Wired_MAB` fail in ISE Live Logs with `11500 MAB protocol not allowed`',
          causes: [
            'The matched Policy Set uses a strict 802.1X Allowed Protocols service where `Process Host Lookup` was unchecked.'
          ],
          resolution: [
            'Verify in Live Logs which Policy Set caught the MAB frame (`Service-Type = Call Check`) and attach `AP_CORP_MAB_ONLY` (`Process Host Lookup` enabled) to the `Wired_MAB` Policy Set.'
          ]
        },
        {
          symptom:
            'Linux Ubuntu/IoT appliances fail `EAP-TLS` right after enabling `Allow TLS 1.3` on ISE 3.4',
          causes: [
            'Older `wpa_supplicant` builds fail TLS 1.3 EAP-TLS key exporter negotiation (`RFC 9190`) or advertise broken TLS 1.3 extensions.'
          ],
          resolution: [
            'Verify whether the client uses `wpa_supplicant < 2.10`, upgrade client supplicant, or place legacy appliances in a separate Policy Set bound to an Allowed Protocols profile enforcing `TLS 1.2` (`TLS 1.3` disabled).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why should production Cisco ISE deployments clone `Default Network Access` into narrow per-Policy-Set `Allowed Protocols Services` instead of sharing one global profile?',
          a: 'Sharing `Default Network Access` exposes `PAP`, `CHAP`, `MS-CHAPv1/v2`, `EAP-MD5`, and `MAB` inside high-security corporate Policy Sets, creating downgrade surfaces and obscuring audit intent. Dedicated profiles restrict `Wired_802.1X` strictly to `EAP-TLS`/`TEAP`, `Wired_MAB` strictly to `Process Host Lookup`, and `Guest_CWA` strictly to `MAB + PAP`.',
          difficulty: 'Senior'
        },
        {
          q: 'Explain how EAP Method Negotiation (`EAP-Response/Nak`) works when a Windows supplicant offers `PEAP` while ISE\'s Allowed Protocols service permits only `EAP-TLS` and `TEAP`.',
          a: 'After receiving `EAP-Response/Identity`, ISE initiates `EAP-Request` with its configured `Preferred EAP Protocol` (`EAP-TLS`). If the Windows supplicant is still configured for `PEAP`, it replies with `EAP-Response/Nak` proposing `PEAP`; ISE validates `PEAP` against the Policy Set\'s Allowed Protocols, finds it unchecked, and immediately terminates with `RADIUS Access-Reject` (`Step 12800`).',
          difficulty: 'Senior'
        },
        {
          q: 'What happens to `MAB` endpoints if an engineer disables `Process Host Lookup` inside the Allowed Protocols service attached to a converged `Wired_Access` Policy Set?',
          a: 'Because `Process Host Lookup` is ISE\'s internal handler for RADIUS `Service-Type = Call Check` (MAB) packets, disabling it inside a converged Policy Set immediately breaks 100% of printers, IP phones, and cameras landing in that Policy Set with `MAB protocol not allowed`, even if their MACs exist in `Internal Endpoints`.',
          difficulty: 'Senior'
        },
        {
          q: 'Why must `Allow EAP-MD5` and `Allow PAP/ASCII` remain unchecked inside corporate wired 802.1X Allowed Protocols profiles?',
          a: '`EAP-MD5` provides zero mutual server authentication, leaks challenge/response digests vulnerable to offline dictionary attacks, and generates no keying material for wireless/MACsec encryption; `PAP` hides `User-Password` (`Attr 2`) only via MD5 XOR with the shared secret in classic UDP RADIUS, bypassing certificate trust and modern Credential Guard SSO protections.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Enforce Strict EAP-TLS 1.3 & Isolate MAB Allowed Protocols Across Policy Sets',
        objectives: [
          'Replace `Default Network Access` with strict `AP_CORP_DOT1X_STRICT` and `AP_CORP_MAB_ONLY`.',
          'Observe `EAP-Response/Nak` rejection when a supplicant tries `PEAP`.'
        ],
        steps: [
          'Create `AP_CORP_DOT1X_STRICT` allowing only `EAP-TLS` (`Preferred`, `TLS 1.3` on) and `TEAP` (`EAP-TLS` inner + `EAP Chaining`).',
          'Test a client supplicant configured for `PEAP-MSCHAPv2` and inspect Live Logs (`11507` / `12800`) to observe immediate `Nak` rejection.',
          'Switch the client supplicant to `EAP-TLS` and confirm `show access-session details` reports `EAP-TLS` with `TLS 1.3`.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.3 Administrator Guide — Secure Wired Access & Allowed Protocols',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html'
        },
        {
          label: 'IETF RFC 3748 — Extensible Authentication Protocol (EAP)',
          url: 'https://www.rfc-editor.org/info/rfc3748'
        },
        {
          label: 'IETF RFC 9930 — Tunnel Extensible Authentication Protocol (TEAP) (Obsoletes RFC 7170, Feb 2026)',
          url: 'https://www.rfc-editor.org/rfc/rfc9930.html'
        },
        {
          label: 'IETF RFC 7170 (Historical) — Tunnel Extensible Authentication Protocol (TEAP) Version 1',
          url: 'https://www.rfc-editor.org/info/rfc7170'
        },
        {
          label: 'IETF RFC 9190 — EAP-TLS 1.3',
          url: 'https://www.rfc-editor.org/info/rfc9190'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 6. ise-authz-profiles-vlans-dacl-url
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    pkiPolicySub,
    {
      id: 'ise-authz-profiles-vlans-dacl-url',
      title: 'ISE Authorization Profiles Deep Dive: RFC 3580 Dynamic VLANs, dACL AV-Pairs, URL Redirect ACLs & Session Timers',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Master the exact RADIUS `Access-Accept` attributes emitted by Cisco ISE Authorization Profiles—covering RFC 3580 dynamic VLAN assignment, two-step `ACS:CiscoSecure-Defined-ACL` dACL download, inverted `url-redirect-acl` syntax (`deny` = bypass!), and `Session-Timeout` reauthentication controls.',
      tags: [
        'ISE 3.4',
        'Authorization Profiles',
        'Dynamic VLAN',
        'dACL',
        'URL Redirect',
        'RADIUS AV-Pair',
        'RFC 2865',
        'IOS-XE 17.15'
      ],
      overview:
        'An ISE Authorization Rule only binds identity to intent; the **Authorization Profile** translates that intent into raw `RADIUS Access-Accept` Attribute-Value Pairs (`AV-Pairs`) understood by Catalyst 9300/9500 IOS-XE switches and C9800 controllers. Misunderstanding the exact wire syntax of `Tunnel-Private-Group-ID` (`Name` vs `VLAN ID`), two-step `dACL` fetching (`ACS:CiscoSecure-Defined-ACL`), inverted `url-redirect-acl` semantics (`deny` bypasses redirect while `permit` triggers interception!), or `Session-Timeout` + `Termination-Action` behavior creates silent session blackholes and captive portal loops.',
      keyConcepts: [
        {
          term: 'RFC 3580 Dynamic VLAN Assignment (`Attributes 64, 65, 81`)',
          detail:
            'ISE emits `Tunnel-Type = VLAN (13)`, `Tunnel-Medium-Type = 802 (6)`, and `Tunnel-Private-Group-ID = <VLAN_ID_or_Name>`. On Catalyst 9000 IOS-XE, if `Tunnel-Private-Group-ID` carries a VLAN **Name** (`CORP_DATA`), the exact case-sensitive VLAN name MUST exist in the switch\'s local VLAN database (and NOT collide across two VLAN IDs!), otherwise IOS-XE rejects authorization (`VLAN Authz Fail`)—numeric VLAN IDs are far safer unless campus VLAN IDs vary per building.'
        },
        {
          term: 'Two-Step `dACL` Download (`ACS:CiscoSecure-Defined-ACL`)',
          detail:
            'ISE does NOT send raw ACE lines inside the primary `Access-Accept`. Instead, Step 1 returns `Cisco-AVPair = "ACS:CiscoSecure-Defined-ACL=#ACSACL#-IP-CORP_WEB-65b012a1"`. Step 2 triggers the Catalyst switch to send a second RADIUS `Access-Request` containing `Cisco-AVPair = "acs:download-acl=#ACSACL#-..."`, receiving ACEs (`ip:inacl#1=permit ...`) back in a second `Access-Accept`—requiring `aaa authorization network default group ISE_RADIUS`!'
        },
        {
          term: 'Inverted `url-redirect-acl` Semantics (`CWA` / `BYOD` / `Posture`)',
          detail:
            'For `url-redirect-acl=ACL_CWA_REDIRECT`, ACEs in the switch-local ACL do NOT drop packets! `deny` means **DO NOT REDIRECT** (essential for DHCP `UDP 67/68`, DNS `UDP 53`, and ISE PSN portal `TCP 8443/8905`!), whereas `permit tcp any any eq www/443` means **INTERCEPT AND REDIRECT** HTTP/HTTPS to ISE\'s `url-redirect` FQDN (`ip http server` / `ip http secure-server` required on Catalyst!).'
        },
        {
          term: 'Voice Domain Authorization (`device-traffic-class=voice`) & `interface-template`',
          detail:
            'For Cisco IP Phones, ISE returns `Cisco-AVPair = "device-traffic-class=voice"` instead of standard VLAN attributes—allowing a single `multi-domain` switchport to place the phone onto its `switchport voice vlan` while placing a daisy-chained laptop onto a separate data VLAN. Alternatively, `interface-template-name` activates a pre-staged local Catalyst `source template`.'
        },
        {
          term: '`Session-Timeout` (`Attr 27`) & `Termination-Action` (`Attr 29`)',
          detail:
            'When `Reauthenticate Connected Clients` (`RADIUS-Request`) is checked inside an ISE Authorization Profile, ISE sends `Session-Timeout = <seconds>` + `Termination-Action = RADIUS-Request (1)`. Note: Catalyst IOS-XE only honors `Session-Timeout` if `authentication timer reauthenticate server` (or IBNS 2.0 `authentication periodic`) is active on the port/template.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Trace the exact RADIUS packet boundary between ISE and IOS-XE for all four enforcement primitives (`Dynamic VLAN`, `dACL`, `URL Redirect`, `Session-Timeout`). Emphasize the two fatal IOS-XE prerequisites: `aaa authorization network default group ...` (required to download dACLs and apply VLANs) and `ip http server` + `ip http secure-server` (required on Catalyst switches for CWA/BYOD HTTP interception).',
        'Preconditions: Pre-create all referenced VLAN IDs/names and local `url-redirect-acl` named ACLs on every Catalyst 9300/9500 access switch before referencing them in ISE Authorization Profiles; ensure `device-tracking policy` (`SISF`) is bound to access ports when applying IP-based `dACL`s or `URL Redirect`, otherwise the switch lacks the client\'s IP address for redirect/dACL binding.',
        'Platform Limits: Catalyst 9300 requires `ip http server` / `ip http secure-server` enabled (hardened via `ip http access-class`) for L3/CWA portal redirection (`url-redirect`), yet redirects only HTTP/HTTPS (`80/443`)—not non-HTTP protocols. For `dACL` downloads, large ACLs span multiple `Access-Accept` chunks (`Cisco-AVPair` fragmentation); ensure MTU/UDP RADIUS timers tolerate multi-packet dACL fetch.',
        'Operational Risk Warning: Placing `permit ip any any` inside a Catalyst `url-redirect-acl` redirects ICMP, DNS, and RADIUS/ISE portal traffic right back into the switch\'s own HTTP interceptor—making DNS and ISE portals 100% unreachable! Likewise, using `Tunnel-Private-Group-ID` with a VLAN Name that differs by one capitalized letter on 2 out of 50 switches causes instant `Authz Fail` port lockouts on those closets.',
        'Deterministic Rollback: Keep fallback Authorization Profiles cleanly versioned (`AP_CORP_VLAN_ONLY` vs `AP_CORP_DACL`), avoid deleting switch-local `ACL_CWA_REDIRECT` while sessions remain active, and revert an offending AV-Pair inside the ISE Authorization Profile + issue `clear access-session interface <if>` on affected test ports.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 CWA Redirect ACL, Voice Domain & dACL Prerequisites (Simulated)',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
aaa authorization network default group ISE_PROD_GRP
ip http server
ip http secure-server
ip http active-session-modules none
ip http secure-active-session-modules none
!
! === CWA / BYOD Redirect ACL (DENY = BYPASS Redirect! PERMIT = REDIRECT!) ===
ip access-list extended ACL_CWA_REDIRECT
 deny udp any any eq bootps
 deny udp any any eq bootpc
 deny udp any any eq domain
 deny ip any host 10.200.50.21
 deny ip any host 10.200.50.22
 permit tcp any any eq www
 permit tcp any any eq 443
!
! === ISE Authorization Profile AV-Pair Output Model ===
! Profile A (CORP_DOT1X_DATA):
!   Tunnel-Type = 13 (VLAN), Tunnel-Medium-Type = 6 (802), Tunnel-Private-Group-ID = 110
!   Cisco-AVPair = "ACS:CiscoSecure-Defined-ACL=#ACSACL#-IP-PERMIT_CORP-65b012a1"
!   Session-Timeout = 28800, Termination-Action = RADIUS-Request (1)
! Profile B (GUEST_CWA_PORTAL):
!   Cisco-AVPair = "url-redirect-acl=ACL_CWA_REDIRECT"
!   Cisco-AVPair = "url-redirect=https://ise.lab.internal:8443/portal/gateway?sessionId=SessionIdValue&portal=..."`
        },
        {
          title: 'Verify dACL Download, Redirect ACL & Dynamic VLAN on IOS-XE + Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show access-session interface GigabitEthernet1/0/15 details
show ip access-lists dynamic
show vlan id 110
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-BLDG1-IDF1# show access-session interface GigabitEthernet1/0/15 details
!   Interface: GigabitEthernet1/0/15 | Domain: DATA | Oper host mode: multi-domain
!   IPv4 Address: 10.110.20.44 | Status: Authz Success
!   Vlan Group: Vlan: 110
!   ACS ACL: xACSACLx-IP-PERMIT_CORP-65b012a1
!   URL Redirect ACL: ACL_CWA_REDIRECT (Inactive on post-auth)
!   Session timeout: 28800s (server), Action: Reauthenticate
!
! C9300-BLDG1-IDF1# show ip access-lists dynamic
! Extended IP access list xACSACLx-IP-PERMIT_CORP-65b012a1
!    10 permit tcp any 10.200.0.0 0.0.255.255 eq 443 (142 matches)
!    20 deny ip any any (3 matches)`
        }
      ],
      expected:
        'Simulated evidence: `show access-session details` displays `Vlan: 110`, downloaded `ACS ACL: xACSACLx-IP-PERMIT_CORP-65b012a1`, and `Session timeout: 28800s (server)`, while `show ip access-lists dynamic` verifies active dACL ACE hit counters.',
      comparisonTable: {
        title: 'ISE Authorization Profile Enforcement Primitives on IOS-XE',
        headers: ['Enforcement Attribute', 'RADIUS Attribute / AV-Pair', 'IOS-XE Prerequisite', 'Typical Failure Pitfall'],
        rows: [
          ['Dynamic VLAN', '`Tunnel-Type=13`, `Medium=6`, `Private-Group-ID`', 'VLAN ID/Name must exist in switch VLAN DB', 'Case-sensitive VLAN Name typo -> `Authz Fail`'],
          ['Downloadable ACL (`dACL`)', '`ACS:CiscoSecure-Defined-ACL` -> `#ACSACL#...`', '`aaa authorization network` + `device-tracking`', 'Missing `aaa authorization network` drops dACL step 2'],
          ['URL Redirect (`CWA`/`BYOD`)', '`url-redirect-acl` + `url-redirect`', '`ip http server` / `secure-server` + local ACL', 'Putting `permit ip any any` loops DNS & ISE portal!'],
          ['IP Phone Voice Domain', '`device-traffic-class=voice`', '`switchport voice vlan <id>` + `multi-domain`', 'Using VLAN attribute instead breaks PC+Phone sharing'],
          ['Server-Driven Reauth', '`Session-Timeout` + `Termination-Action=1`', 'IBNS 2.0 `authentication periodic` / `timer server`', 'Switch ignores `Session-Timeout` if periodic timer missing']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Authenticated endpoint hits `Authz Failed` on Catalyst 9300 with syslog `%AUTHMGR-5-FAIL: Authorization failed` even though ISE Live Logs show `Access-Accept`',
          causes: [
            'ISE returned a VLAN Name (`CORP_DATA`) or VLAN ID (`110`) that does not exist on that switch, OR `dACL` download Step 2 failed because `aaa authorization network default group ...` was missing.'
          ],
          resolution: [
            'Run `show access-session interface <if> details` and `debug aaa authorization` / `debug radius` on a lab port to confirm whether VLAN lookup or dACL download failed.',
            'Standardize VLAN IDs/names across switch templates and verify `aaa authorization network default group ISE_PROD_GRP` exists globally.'
          ]
        },
        {
          symptom:
            'Guest/BYOD endpoint receives `URL Redirect` in `show access-session` yet browser spins forever on `DNS_PROBE_FINISHED_NXDOMAIN` or `ERR_CONNECTION_TIMED_OUT`',
          causes: [
            '`ACL_CWA_REDIRECT` omitted `deny udp any any eq domain` or `deny ip any host <PSN_IP>`, redirecting DNS and portal HTTPS packets back into the switch interceptor.',
            'Or `ip http server` / `ip http secure-server` was disabled globally on the Catalyst switch.'
          ],
          resolution: [
            'Verify `deny` ACEs for DHCP (`67/68`), DNS (`53`), and all ISE PSN portal IPs sit ABOVE `permit tcp any any eq www/443` in `ACL_CWA_REDIRECT`.',
            'Ensure `ip http server` and `ip http secure-server` are enabled (paired with `ip http access-class` for management hardening).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does Cisco ISE deliver a `dACL` (`ACS:CiscoSecure-Defined-ACL`) in two distinct RADIUS round-trips compared to single-packet `Filter-ID` or RFC 3580 dynamic VLAN attributes?',
          a: 'Dynamic VLAN (`Tunnel-Private-Group-ID`) and `Filter-ID` arrive completely inside the initial `RADIUS Access-Accept`. By contrast, a `dACL` sends only a hash pointer (`#ACSACL#-IP-NAME-hash`) in the first `Access-Accept`; the Catalyst switch immediately initiates a second `Access-Request` (`acs:download-acl=...`) if that hash isn\'t cached, and ISE returns the ACE lines in a second `Access-Accept`—requiring `aaa authorization network` to succeed.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does an IOS-XE `url-redirect-acl` for Cisco ISE CWA/BYOD use `deny` ACEs for DNS/DHCP/ISE-PSN traffic and `permit tcp any any eq 80/443` for user browsing?',
          a: 'In a Catalyst redirect ACL, `deny` means "do NOT redirect to the switch HTTP interceptor—forward normally" so DHCP, DNS lookups, and HTTPS traffic to ISE PSNs reach their destinations untouched. `permit` selects packets to intercept and rewrite toward the `url-redirect` portal URL.',
          difficulty: 'Senior'
        },
        {
          q: 'What fails silently on Catalyst 9300 IOS-XE when an ISE Authorization Profile returns a VLAN **Name** (`Tunnel-Private-Group-ID = CORP_DATA`) vs a numeric VLAN **ID** (`110`)?',
          a: 'IOS-XE resolves VLAN names case-sensitively against the switch\'s local VLAN database: any whitespace, capitalization mismatch (`Corp_Data` vs `CORP_DATA`), or missing VLAN triggers an immediate `Authorization Failed` port drop—and if two VLANs somehow share a name across VTP/local drift, binding fails. Numeric VLAN IDs avoid string typos, whereas VLAN names only help when identical role names span varying per-building VLAN IDs.',
          difficulty: 'Senior'
        },
        {
          q: 'How do `Session-Timeout` (`Attribute 27`) and `Termination-Action = RADIUS-Request` (`Attribute 29`) inside an ISE Authorization Profile control periodic switch reauthentication?',
          a: 'Setting `Termination-Action = RADIUS-Request (1)` tells the Catalyst switch NOT to tear down the port when `Session-Timeout` expires, but instead to trigger a clean background reauthentication (`Access-Request`)—provided the switch interface/policy enables `authentication periodic` and `authentication timer reauthenticate server`. Without `Termination-Action=1` (default `0`), expiring `Session-Timeout` drops the session abruptly.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Two-Step dACL Download & Inverted CWA Redirect ACL on Catalyst 9300',
        objectives: [
          'Verify `aaa authorization network` behavior for `#ACSACL#` download.',
          'Validate `ACL_CWA_REDIRECT` `deny` bypass rules for DNS and ISE PSNs.'
        ],
        steps: [
          'Configure `ACL_CWA_REDIRECT` omitting DNS `deny` first and observe browser captive-portal failure; then insert `deny udp any any eq domain` and confirm portal launch.',
          'Bind a corporate Authorization Profile returning `VLAN 110` + `PERMIT_CORP` dACL and inspect `show access-session details` and `show ip access-lists dynamic`.',
          'Add `Session-Timeout = 300` + `Termination-Action = RADIUS-Request` and verify reauthentication executes without dropping port link.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Security Configuration Guide — VLAN RADIUS Attributes',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_vlan_radius_attributes.html'
        },
        {
          label: 'Cisco Catalyst 9300 Security Configuration Guide — Web-Based Authentication & Redirection',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_web_based_authentication.html'
        },
        {
          label: 'IETF RFC 2865 — Remote Authentication Dial In User Service (RADIUS)',
          url: 'https://www.rfc-editor.org/info/rfc2865'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 7. ise-dacl-vs-named-acl-tcam-scale
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    pkiPolicySub,
    {
      id: 'ise-dacl-vs-named-acl-tcam-scale',
      title: 'dACL vs Named ACL (Filter-ID) vs Service-Template: Catalyst 9000 UADP TCAM & AOM Scale Engineering',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Prevent `%ACLMGR-4-OUT_OF_TCAM` and `AOM` download storms on Catalyst 9200/9300 access stacks—quantifying how `dACL`s, `object-group` cross-products, L4 `range` LOU registers, and 500-port power-recovery storms strain UADP hardware vs `Filter-ID` Named ACLs and `service-template`s.',
      tags: [
        'ISE 3.4',
        'dACL',
        'Filter-ID',
        'Named ACL',
        'UADP TCAM',
        'LOU',
        'AOM',
        'Scale'
      ],
      overview:
        'Centralized `dACL`s look deceptively clean in Cisco ISE until an access closet experiences a building power outage or an engineer adds a 30-line dACL containing `object-group`s and TCP port `range` operators across a 384-port Catalyst 9300 StackWise stack. Unlike switch-local `Filter-ID` Named ACLs or `TrustSec` SGTs, `dACL`s trigger extra RADIUS download transactions per unique hash, expand hardware Security ACL TCAM entries per bound interface/label on UADP ASICs (`~5K–6K` default Security ACL ACEs on C9300 UADP 2.0 unless `sdm prefer` is tuned), and consume finite hardware Logical Operation Units (`LOU`s). Knowing when to standardize `Filter-ID` Named ACLs or compact dACLs separates resilient campus design from TCAM collapse.',
      keyConcepts: [
        {
          term: 'Catalyst 9000 Security ACL TCAM Mechanics & `sdm prefer` Limits',
          detail:
            'Every `dACL` attached to an authenticated port programs Security ACL TCAM (`Security Ingress/Egress IPv4/IPv6`). On Catalyst 9300 UADP 2.0 default `sdm prefer`, Security ACL capacity sits near ~5K–6K TCAM entries (`18K` under `sdm prefer custom` / security-focused templates; even smaller on `C9200L`!). Exceeding TCAM triggers `%ACLMGR-4-OUT_OF_TCAM` and drops new 802.1X authorizations into `Authz Failed`!'
        },
        {
          term: '`object-group` Cross-Product & L4 Port `range` (`LOU`) Multiplication',
          detail:
            'A single logical ACE like `permit tcp object-group USERS object-group SERVERS range 8000 8099` expands into `len(USERS) * len(SERVERS)` hardware TCAM masks AND consumes scarce `LOU` (Logical Operation Unit) comparators (`~64–128` LOU registers per ASIC!). Once `LOU`s run out, IOS-XE expands port ranges into dozens of individual ACEs, exploding TCAM consumption overnight.'
        },
        {
          term: 'Unique-Per-Port dACLs vs Shared Hash Caching vs `Filter-ID` (`Attr 11`)',
          detail:
            'On IOS-XE 17.x, identical `#ACSACL#` dACLs reuse cached ACE definitions in IOSd (`show ip access-lists dynamic`) and can share hardware TCAM labels ONLY when identical across ports on the same ASIC—yet `20` different per-team dACLs across 8 stack members rapidly fragment labels. Returning `Filter-ID = ACL_CORP_DATA` points directly to a switch-local pre-compiled Named ACL with zero RADIUS Round-Trip 2!'
        },
        {
          term: '500-Port Building Power-Recovery `AOM` & RADIUS Download Storm',
          detail:
            'When an IDF loses utility power and 384 endpoints boot simultaneously, every switchport running `dACL` triggers two RADIUS round-trips (`Auth` + `dACL fetch`) plus `FED`/`AOM` dynamic TCAM programming concurrently. Pre-compiled `Filter-ID` Named ACLs or `source template` / `SGT` cut RADIUS transactions in half and flatten `AOM` programming latency.'
        },
        {
          term: 'IPv4 vs IPv6 Dual-Stack Double-Wide TCAM Penalty',
          detail:
            'IPv6 ACLs consume **2x** the TCAM entry width of IPv4 ACLs on UADP 2.0/3.0! Deploying both IPv4 and IPv6 dACLs (`ACS:CiscoSecure-Defined-ACL` + IPv6 dACL) per port triples hardware TCAM pressure compared to IPv4-only access.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Frame the choice across three tiers: (1) `dACL` works well for small/mid sites with `< 10` concise (`< 20` ACEs each) shared policies and centralized ISE management; (2) `Filter-ID` Named ACL (`RADIUS attr 11`) pushed via Catalyst Center / Ansible fits large `C9200`/`C9300` stacks needing minimal RADIUS RTT and tight TCAM footprint; (3) `TrustSec SGT + SGACL` eliminates IP-based ingress TCAM bloat completely at enterprise scale.',
        'Preconditions: Measure baseline TCAM occupancy via `show platform hardware fed switch active fwd-asic resource tcam utilization` BEFORE rolling out new dACLs, audit `sdm prefer` consistency across every StackWise member (`show sdm prefer`), and verify local ACLs referenced by `Filter-ID` exist identically on 100% of switches before changing ISE profiles.',
        'Platform Limits: Catalyst 9200/9200L has dramatically tighter TCAM (`~1.5K–3K` security ACL entries depending on SKU) than Catalyst 9300 UADP 2.0 (`~5K` default, up to `18K` tuned) or Catalyst 9300X/9500 (`~18K–32K+`). Additionally, `dACL` does NOT natively support `object-group` references defined only on the switch unless explicitly expanded inside ISE, and `dACL` entries cannot inspect L7 applications.',
        'Operational Risk Warning: Pushing an unreviewed 80-line dACL containing `gt`/`lt`/`range` port conditions onto a live 8-member Catalyst 9200/9300 stack can exhaust UADP `LOU` registers and Security ACL TCAM mid-business day—locking out every subsequent user who plugs in or roams (`Authz Failed`) until TCAM is freed and sessions cleared!',
        'Deterministic Rollback: Keep `Filter-ID` local fallback ACLs pre-staged on switches or maintain a compact emergency `dACL` (`< 10` lines, no L4 `range` operators). If `%ACLMGR-4-OUT_OF_TCAM` fires, immediately swap the ISE Authorization Profile to a concise dACL or `Filter-ID` (zero-range ACEs), issue `clear access-session`, and verify `tcam utilization` drops below `70%`.'
      ],
      cliConfigs: [
        {
          title: 'Compact dACL vs Filter-ID Named ACL & UADP TCAM Check Model (Simulated)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300) + ISE 3.4',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
! Option A: Switch-Local Named ACL Referenced by ISE 'Filter-ID = ACL_IOT_CAMERA'
ip access-list extended ACL_IOT_CAMERA
 permit udp any eq bootpc any eq bootps
 permit tcp any host 10.50.10.20 eq 554
 permit tcp any host 10.50.10.20 eq 443
 deny ip any 10.0.0.0 0.255.255.255
 permit ip any any
!
! === ISE Authorization Profile (Filter-ID Mode — Zero RADIUS Round-Trip 2!) ===
! Policy > Policy Elements > Results > Authorization > Authorization Profiles > AP_IOT_CAM:
!   Common Tasks -> Filter-ID: ACL_IOT_CAMERA  (Emits RADIUS Attribute 11)
!   [ ] DACL Name (Unchecked — saves TCAM & dACL fetch overhead!)
!
! === Audit UADP Security ACL TCAM & AOM Sync ===
show platform hardware fed switch active fwd-asic resource tcam utilization
show platform software fed switch active aom summary`
        },
        {
          title: 'Diagnosing dACL TCAM / LOU Exhaustion on Catalyst 9300 + Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show access-lists summary
show platform hardware fed switch active fwd-asic resource tcam utilization | include Security|LOU
show ip access-lists dynamic
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-BLDG3-IDF2# show platform hardware fed switch active fwd-asic resource tcam utilization
!  Table                        Max Values     Used Values     % Used
!  --------------------------------------------------------------------
!  Security Ingress IPv4        5120           5118            99.9%  <-- CRITICAL!
!  Security Ingress IPv6        2560           1240            48.4%
!  LOU (Port Ranges/Operators)  128            128             100.0% <-- EXHAUSTED!
!
! %ACLMGR-4-OUT_OF_TCAM: Switch 1 R0/0: fed: Failed to allocate TCAM for xACSACLx-IP-BIG_CORP
! %AUTHMGR-5-FAIL: Authorization failed for client 0011.2233.4455 on Gi1/0/41`
        }
      ],
      expected:
        'Simulated evidence: `show platform hardware fed ... tcam utilization` reveals `Security Ingress IPv4` at `99.9%` (`5118/5120`) and `LOU` at `100.0%`, directly explaining `%ACLMGR-4-OUT_OF_TCAM` and `%AUTHMGR-5-FAIL` during dynamic `dACL` download.',
      comparisonTable: {
        title: 'ISE Enforcement Primitives: dACL vs Filter-ID vs Service-Template vs SGT',
        headers: ['Enforcement Method', 'RADIUS Round-Trips', 'UADP TCAM Efficiency', 'Operational Management Model'],
        rows: [
          ['`dACL` (`#ACSACL#`)', '2 (Auth + ACL Download)', 'Medium-Low (expands per-port/IPv6)', '100% centralized in ISE GUI; zero switch ACL sync needed'],
          ['`Filter-ID` (Named ACL)', '1 (Single `Access-Accept`)', 'High (single shared switch ACL)', 'Requires Ansible/CatCenter to keep ACL names synced on NADs'],
          ['`interface-template-name`', '1 (Single `Access-Accept`)', 'High (local port template)', 'Pre-staged macros on switches; ideal for large uniform closets'],
          ['`TrustSec SGT + SGACL`', '1 (`cts:security-group-tag`)', 'Highest (egress SGT matrix only)', 'Completely IP-agnostic; scales to massive enterprise fabrics']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Half of a Catalyst 9300 stack authenticates cleanly while new endpoints plugging into ports `33–48` fail with `Authorization failed` and `%ACLMGR-4-OUT_OF_TCAM`',
          causes: [
            'Per-port `dACL`s containing L4 port `range` operators and dual-stack IPv4/IPv6 rules exhausted Security Ingress TCAM or `LOU` registers on ASIC 1.'
          ],
          resolution: [
            'Run `show platform hardware fed switch active fwd-asic resource tcam utilization` to confirm TCAM/LOU saturation.',
            'Consolidate dACLs (summarize subnets, eliminate port `range` operators), migrate high-volume ports to `Filter-ID` or `TrustSec SGT`, or adjust `sdm prefer` during a maintenance window.'
          ]
        },
        {
          symptom:
            'After switching ISE Authorization Profile from `dACL` to `Filter-ID = ACL_CORP_DATA`, all endpoints fail authorization on two branch closets',
          causes: [
            'Those two branch switches lacked `ip access-list extended ACL_CORP_DATA` locally (or had a case-sensitive typo in the ACL name).'
          ],
          resolution: [
            'Verify `show access-lists ACL_CORP_DATA` on every target switch via automated Ansible/CatCenter compliance checks before switching ISE profiles to `Filter-ID`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What happens inside Catalyst 9300 `UADP 2.0` ASIC hardware when 48 ports download unique or multi-entry `dACL`s compared to referencing one switch-local `Filter-ID` Named ACL?',
          a: 'Unique per-port `dACL`s force `FED`/`AOM` to allocate separate TCAM label masks and expand every ACE against `Security Ingress` TCAM (`~5K` entries default on C9300 UADP 2.0). A shared `Filter-ID` Named ACL compiles once locally on the switch (`zero` second RADIUS fetch) and shares hardware TCAM entries cleanly across ports.',
          difficulty: 'Principal'
        },
        {
          q: 'How do `object-group` expansions and TCP/UDP `range` operators inside ISE dACLs trigger `%ACLMGR-4-OUT_OF_TCAM` or `LOU` exhaustion even when total ACE count looks modest?',
          a: 'Hardware ASICs contain a tiny pool of `LOU` (Logical Operation Unit) registers (`~64–128`) to evaluate TCP/UDP port `range`, `gt`, or `lt` operators in one cycle. Once `LOU`s saturate, IOS-XE expands each port range into binary power-of-two mask ACEs—multiplying by `object-group` cross-products and silently exhausting TCAM.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can a building power recovery across 500 Catalyst access ports cause an `AOM` download storm and multi-minute `AuthZ` timeouts when large dACLs are used instead of `Filter-ID` / `SGT`?',
          a: 'During simultaneous boot, every port triggers a primary `Access-Request` PLUS a secondary `acs:download-acl` request (`2x` RADIUS PPS spike) while `AOM` queues hundreds of dynamic TCAM write transactions concurrently. `Filter-ID` or `SGT` eliminates Step 2 completely and cuts `AOM` dynamic ACL churn dramatically.',
          difficulty: 'Senior'
        },
        {
          q: 'Which exact Catalyst 9300 IOS-XE CLI commands verify whether `dACL` TCAM exhaustion is blocking new 802.1X authorizations?',
          a: 'Run `show platform hardware fed switch active fwd-asic resource tcam utilization` (inspecting `Security Ingress IPv4/IPv6` and `LOU` percentages), `show platform software fed switch active aom summary` (watching for `Pending-issue` or `Failed` objects), and `show ip access-lists dynamic` alongside syslog `%ACLMGR-4-OUT_OF_TCAM`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Compare `dACL` vs `Filter-ID` RADIUS Traffic & Measure UADP TCAM Footprint',
        objectives: [
          'Contrast packet counts between two-step `dACL` and one-step `Filter-ID`.',
          'Audit Catalyst 9300 `Security Ingress` TCAM and `LOU` consumption.'
        ],
        steps: [
          'Capture `show platform hardware fed switch active fwd-asic resource tcam utilization` baseline before binding any dACLs.',
          'Apply a multi-range `dACL` to test ports, inspect `show ip access-lists dynamic`, and record the delta in `Security Ingress IPv4` and `LOU` counters.',
          'Replace the `dACL` with a switch-local `Filter-ID` Named ACL and observe reduced RADIUS round-trips in ISE Live Logs.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Security Configuration Guide — Configuring Authorization',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_authorization.html'
        },
        {
          label: 'Cisco ISE 3.3 Administrator Guide — Secure Wired Access (dACL & Policy Results)',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html'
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
  // 8. ise-exception-policies-emergency-access
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    pkiPolicySub,
    {
      id: 'ise-exception-policies-emergency-access',
      title: 'ISE Emergency Access, Global/Local Exceptions, ANC Quarantine & Auditable Break-Glass Governance',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Design repeatable break-glass and incident-response workflows in Cisco ISE 3.4 using `Global Exceptions`, `Local Exceptions`, `ANC` quarantine policies, time-bounded `Endpoint Identity Group` overrides, and switch-side `open`/`local` recovery without turning temporary bypasses into permanent security debt.',
      tags: [
        'ISE 3.4',
        'Global Exceptions',
        'Local Exceptions',
        'ANC',
        'Break-Glass',
        'Emergency Access',
        'Change Audit',
        'Purge'
      ],
      overview:
        'During an unexpected AD Domain Controller outage, an expired CA certificate, or a critical executive printer deployment before PKI enrollment, engineers under pressure often panic—ripping apart production `Policy Sets` or pushing global `permit any` changes that remain forgotten for years. Cisco ISE 3.4 provides structured, reversible mechanisms specifically for emergency access and containment: **Global Exceptions** and **Local Exceptions** (evaluated cleanly above Standard Authorization Rules without altering core logic), **Adaptive Network Control (ANC)** for rapid SOC quarantine/un-quarantine, **Time-Bounded Endpoint Identity Groups** (`Endpoint Purge` auto-expiring emergency bypass MACs), and **Change Configuration Audit** tracking.',
      keyConcepts: [
        {
          term: '`Global Exceptions` vs `Local Exceptions` in Policy Sets',
          detail:
            '`Global Exceptions` sit at Rank 0 across EVERY Policy Set in ISE—ideal for cluster-wide incident response (e.g., SOC `ANC` Quarantine rule or an emergency `AD_Unreachable_Bypass` during a DC outage). `Local Exceptions` execute immediately after Global Exceptions inside a single Policy Set—preserving normal Policy Set boundaries when isolating one building or SSID.'
        },
        {
          term: 'Adaptive Network Control (`ANC`) Policy Enforcement & Persistence',
          detail:
            'SOC tools (via `pxGrid` or ISE OpenAPI/GUI) apply an `ANC Policy` (`Quarantine`, `Shut Down`, `Port Bounce`) to a specific MAC/IP. Because `ANC` assigns a flag directly onto the endpoint record in the ISE database and triggers an automatic `CoA`, matching `Session:ANCPolicy == Quarantine` inside a `Global Exception` keeps compromised endpoints trapped across reboots and roams until explicitly `Cleared`.'
        },
        {
          term: 'Time-Bounded Emergency Bypass Identity Groups (`Auto-Purge` Governance)',
          detail:
            'When granting emergency MAC bypass to an un-onboarded medical cart or vendor server, place the MAC inside a dedicated `Emergency-MAB-72h` Identity Group paired with an automated `Endpoint Purge Policy` (`ELAPSED_DAYS >= 3 -> PURGE`), forcing automatic expiration rather than eternal manual whitelisting.'
        },
        {
          term: 'Switch-Side Break-Glass (`authentication open` & `local` Auth Fallback)',
          detail:
            'If a remote branch loses both WAN and Critical Auth templates—or a TACACS+ failure threatens CLI access—engineers use targeted interface `access-session open` (temporarily permitting traffic while still authenticating) or `local` AAA console/VTY fallback (`if-authenticated`), strictly gated by change tickets.'
        },
        {
          term: 'Auditability (`Change Configuration Audit` & `REST API` Read-Back)',
          detail:
            'Every emergency rule activation, `ANC` state change, or `Endpoint` override logs to `Operations > Reports > Reports > Audit > Change Configuration Audit` with administrator username, timestamp, and before/after diffs—enabling automated daily SIEM checks that alert whenever an emergency `Global Exception` remains `Enabled` past its TTL.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Contrast permanent policy architecture against the **Break-Glass Overlay Layer**: core Policy Sets remain untouched and locked down, while `Global Exceptions` (Rank 1: `ANC Quarantine`; Rank 2: `Disabled` pre-staged `Emergency_AuthZ_Bypass` toggle) and `Time-Bounded Identity Groups` absorb incidents cleanly and revert atomically.',
        'Preconditions: Pre-stage (in `Disabled` state) a well-tested `Emergency_ReadOnly` / `Critical_Bypass` Local or Global Exception rule with bounded dACL/SGT scope BEFORE an outage occurs, configure `Endpoint Purge` rules for any emergency bypass group, and forward ISE Audit Syslogs (`Change Configuration Audit`) to an external SIEM.',
        'Platform Limits: `ANC` policies bind strictly by MAC address (`Endpoint` record), meaning randomized MACs on iOS/Android phones evade long-term `ANC` quarantine if the user toggles Wi-Fi Private Address—necessitating user-level AD/Entra disablement (`CoA Terminate` + account lock) for user endpoints. Also, ISE `Global Exceptions` execute on every single authorization across the cluster; avoid heavy external LDAP attribute queries inside Rank-0 Global Exceptions.',
        'Operational Risk Warning: Placing a broad `Emergency_Bypass` `Global Exception` ABOVE the `ANC Quarantine` Global Exception allows quarantined infected hosts to escape containment during an emergency! Always rank `ANC Quarantine` at position 1 of `Global Exceptions`, and NEVER use `authentication open` globally on closed-mode switches without a pre-auth ACL.',
        'Deterministic Rollback: Toggle the pre-staged `Emergency_Bypass` Exception rule back to `Disabled` (single edit in ISE Policy Sets) and run `CoA-Reauth` across active sessions on the affected NAD/Location so endpoints immediately re-evaluate Standard Authorization Rules. Clear any temporary `Emergency-MAB` endpoint records manually or let the 72-hour purge remove them.'
      ],
      cliConfigs: [
        {
          title: 'ISE Global Exception Hierarchy, ANC Priority & Time-Bounded Purge Model (Simulated)',
          platform: 'Cisco ISE 3.4 Policy & Identity Model',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
! Policy > Policy Sets > Global Exceptions (Evaluated BEFORE ALL Local/Standard Rules!)
!   [Rank 1 - ENABLED]  ANC_Quarantine_Block:
!       Condition: Session:ANCPolicy EQUALS Quarantine
!       Profile:   ANC_QUARANTINE_DACL (Deny RFC1918, Permit Remediation Server only)
!   [Rank 2 - DISABLED] BreakGlass_PKI_Outage_Bypass (Pre-staged! Enable ONLY under P1 incident):
!       Condition: RADIUS:NAS-IP-Address IN_SUBNET 10.200.0.0/16
!                  AND NetworkAccess:EapAuthentication EQUALS EAP-TLS
!       Profile:   RESTRICTED_BUSINESS_CONTINUITY (VLAN 110 + Corp Core ACL, No Admin/OT)
!
! Administration > Identity Management > Settings > Endpoint Purge:
!   Rule: Purge_Emergency_MAB_72h
!   Condition: EndPointGroup EQUALS Emergency-MAB-72h AND ElapsedDays GREATER_THAN 3
!   Action: PURGE (Automatic Break-Glass Expiration!)`
        },
        {
          title: 'Switch Emergency Per-Port Override & ANC / Audit Verification + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4 Audit',
          code: `! === Targeted Emergency Port Override (Single Port Only — Never Global!) ===
interface GigabitEthernet1/0/24
 description TEMP-EMERGENCY-MED-CART-CHG1042
 no access-session closed
!
show access-session interface GigabitEthernet1/0/24 details
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-MED-01# show access-session interface GigabitEthernet1/0/24 details
!   Interface: GigabitEthernet1/0/24 | Access Mode: Open (Temporary Break-Glass)
!   IPv4 Address: 10.120.44.18 | Status: Authz Success (ANC / Emergency)
!
! Simulated ISE Audit Log (Change Configuration Audit):
!   [14:02:11 UTC] Admin: netsec-oncall | Object: Global Exception 'BreakGlass_PKI_Outage_Bypass'
!   Action: Status changed Disabled -> Enabled (Ticket INC-4821)
!   [15:40:05 UTC] Admin: netsec-oncall | Action: Status reverted Enabled -> Disabled`
        }
      ],
      expected:
        'Simulated evidence: `show access-session details` confirms `Access Mode: Open` during targeted port recovery while ISE `Change Configuration Audit` logs exact `Disabled -> Enabled -> Disabled` timestamps for the pre-staged `Global Exception`.',
      comparisonTable: {
        title: 'Cisco ISE Emergency & Break-Glass Mechanisms Compared',
        headers: ['Mechanism', 'Evaluation Scope', 'Persistence & Expiration', 'Primary Operational Pitfall'],
        rows: [
          ['`Global Exceptions`', 'Rank 0 across ALL Policy Sets', 'Manual toggle (alert via SIEM audit)', 'Placing bypass above `ANC Quarantine` leaks infected hosts'],
          ['`Local Exceptions`', 'Rank 0 within ONE Policy Set', 'Manual toggle per Policy Set', 'Forgetting to disable post-incident shadows local standard rules'],
          ['`ANC Policy` (`CoA`)', 'Per-MAC Endpoint attribute + CoA', 'Persists until cleared (`Clear ANC`)', 'Randomized MACs rotate past MAC-bound ANC entries'],
          ['`Emergency Identity Group + Purge`', 'Matched in MAB AuthZ rules', 'Auto-expires via `Endpoint Purge` TTL', 'Leaving Purge disabled creates permanent unauthenticated MAC debt'],
          ['IOS-XE `no access-session closed`', 'Per-switchport open mode', 'Permanent in switch config until reverted', 'Leaving port in `open` mode disables NAC enforcement indefinitely']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'A compromised workstation assigned to `ANC Quarantine` via pxGrid remains on full corporate VLAN access after re-authenticating',
          causes: [
            'The `Global Exception` rule matching `Session:ANCPolicy == Quarantine` was missing or disabled, OR an emergency `Global Exception` sat above `ANC` in rank.',
            'Or `dynamic-author` (`CoA`) failed, delaying enforcement until the next reauth.'
          ],
          resolution: [
            'Place `Session:ANCPolicy == Quarantine` at Rank 1 of `Global Exceptions` (above all emergency bypasses) and verify `show aaa dynamic-author statistics` on the switch.'
          ]
        },
        {
          symptom:
            'A temporary `Emergency-MAB-72h` printer stopped authenticating after 4 days right in the middle of a hospital audit',
          causes: [
            'The automated `Endpoint Purge` rule purged the emergency MAC as designed after 72 hours (`ElapsedDays > 3`), because the device was never migrated to its permanent profiled/802.1X group.'
          ],
          resolution: [
            'Confirm via `Operations > Reports > Endpoint Purge` audit report, onboard the printer permanently into `Static-Printers` / profiled group with hardened dACL, and retain `72h` purge governance for true break-glass exceptions.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'When an unplanned PKI or AD outage breaks corporate laptops, why should an architect place a scoped `Global Exception` or `Local Exception` in ISE rather than editing core Policy Set rules?',
          a: 'Editing core Policy Set or Standard Authorization rules mid-crisis risks breaking condition ordering, deleting complex AD attribute matches, and losing clean rollback. Pre-staged (normally `Disabled`) `Global` or `Local Exceptions` execute cleanly above Standard Rules, leave core policies intact, appear clearly in Audit logs, and roll back via a single enable/disable toggle.',
          difficulty: 'Principal'
        },
        {
          q: 'Contrast `Adaptive Network Control (ANC)` quarantine policies with a `Static Endpoint Identity Group` emergency bypass—what persists across reboots and CoA?',
          a: 'Both write state onto the ISE `Endpoint` record in the PAN database so policy survives port flaps and switch reboots. However, `ANC` automatically triggers an immediate `CoA` (`Quarantine` / `Bounce` / `Shut`) via MnT/PSN against active sessions and exposes standardized `pxGrid`/REST SOC verbs, whereas moving an endpoint to a Static Identity Group requires a separate CoA or reauth.',
          difficulty: 'Senior'
        },
        {
          q: 'How do you enforce mandatory time-bounding and auditability on emergency MAB/Exception overrides so temporary bypasses never become permanent security debt?',
          a: 'Pair dedicated emergency Identity Groups with automated `Endpoint Purge` rules (`ElapsedDays > 3 -> PURGE`), forward `Change Configuration Audit` logs to SIEM alerting whenever any `BreakGlass` Exception stays enabled `> 4 hours`, and enforce ticket-ID descriptions + weekly scheduled reconciliation checks.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must switch-side `authentication open` (emergency per-port override) NEVER be left enabled without a pre-auth ACL or tracked change ticket?',
          a: 'Removing `access-session closed` (`authentication open`) permits ANY IP/Ethernet traffic before 802.1X or MAB even completes: if no restrictive pre-auth ACL (`Low-Impact Mode`) restricts the port, an attacker unplugging the device gains immediate unrestricted VLAN access without ever authenticating to ISE.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Stage Auditable Break-Glass Exceptions & 72-Hour Emergency Purge Governance',
        objectives: [
          'Rank `ANC Quarantine` safely above pre-staged `Disabled` emergency rules.',
          'Validate automatic endpoint expiration using an `Endpoint Purge` rule.'
        ],
        steps: [
          'Create Rank 1 `Global Exception` for `Session:ANCPolicy == Quarantine` and Rank 2 (`Disabled`) for `BreakGlass_PKI_Outage_Bypass`.',
          'Simulate enabling Rank 2, verify standard `AuthZ` rules are bypassed cleanly while `ANC` still blocks quarantined hosts, then revert Rank 2 to `Disabled`.',
          'Configure an `Endpoint Purge` policy targeting `Emergency-MAB-72h` (`ElapsedDays > 3`) and inspect `Change Configuration Audit` output.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.3 Administrator Guide — Exceptions, ANC & Endpoint Purge',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Basic Setup & Audit Governance',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_basic_setup.html'
        },
        {
          label: 'Cisco Catalyst 9300 Security Configuration Guide — Local Authentication & Fallback',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_local_authentication_and_authorization.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 9. ise-cert-renew-zero-outage-rotation
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    pkiPolicySub,
    {
      id: 'ise-cert-renew-zero-outage-rotation',
      title: 'Zero-Outage Cisco ISE Cluster Certificate Rotation: PAN/MnT/PSN Sequencing, Admin Restart & Client Pinning',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Execute hitless certificate renewals across live distributed Cisco ISE 3.4 clusters (`PAN`, `MnT`, `PSN`, `pxGrid`)—avoiding `ise-psc` `Admin`-cert reload storms, managing Apple/Windows EAP server-cert pinning, and sequencing RadSec/DTLS renewals across PSNs without mass drops.',
      tags: [
        'ISE 3.4',
        'Certificate Rotation',
        'Zero Outage',
        'Admin Restart',
        'EAP Authentication',
        'RadSec',
        'PAN',
        'PSN'
      ],
      overview:
        'Rotating expiring `System Certificates` across a multi-node Cisco ISE cluster is one of the highest-risk routine operations in enterprise NAC. Binding a new **Admin** certificate triggers an automatic application server restart (`ise-psc` down for 5–10 minutes on that node), rotating **EAP Authentication** to a different Issuing Sub-CA can lock out macOS/iOS/Windows clients if supplicant profiles pin the old server CN/SAN or CA, and bulk-rotating **RADIUS DTLS** (`RadSec`) certs across all PSNs simultaneously can tear down every switch tunnel at once. A Principal architect treats ISE certificate rotation as a sequenced multi-phase rollout with pre-trusted anchors and PSN draining.',
      keyConcepts: [
        {
          term: '`Admin` Role Binding Triggers `ise-psc` Application Restart',
          detail:
            'Unlike `EAP Authentication` or `Portal` bindings (which reload quickly in memory/radiusd), replacing the **`Admin`** System Certificate restarts the full ISE Java/Tomcat `Application Server` (`ise-psc`) on that specific node—making that PSN/PAN/MnT unreachable for ~5–10 minutes. Always rotate `Admin` one node at a time (`Secondary PAN` -> `MnTs` -> `PSNs` drained -> `Primary PAN`).'
        },
        {
          term: '`Trusted Certificates` Anchor Pre-Deployment (`New CA` Before `New Leaf`)',
          detail:
            'If the new ISE leaf certificates (`EAP`, `Admin`, `RadSec`) come from a NEW Issuing Sub-CA (or renewed Root CA), import and trust the new CA chain inside ISE `Trusted Certificates`, push it via MDM/GPO (`Trusted Root` + `Intermediate CA`) to ALL endpoints, AND add it to Catalyst `crypto pki trustpoint` pools **weeks before** binding any new ISE leaf certificate!'
        },
        {
          term: 'Supplicant Server-Cert Pinning (`Windows GPO` / `Apple iOS/macOS`)',
          detail:
            'Apple iOS/macOS 802.1X profiles (`PayloadCertificateAnchorUUID` + `TLSTrustedServerNames`) and hardened Windows GPOs (`Validate server certificate` + `Connect to these servers` regex) pin the ISE `EAP Authentication` certificate\'s SAN FQDN and trusted CA! Preserve identical `SAN` FQDNs (`psn01.corp.example`, VIP alias if any) and avoid switching from a public DigiCert CA to an untrusted private CA without updating MDM profiles.'
        },
        {
          term: 'Rolling PSN Drain & `EAP` / `RADIUS DTLS` (RadSec) Replacement',
          detail:
            'Drain half of your PSNs from the RADIUS LB VIP (or let `automate-tester` / Catalyst `server-group` failover steer auths to standby PSNs), bind the renewed `EAP Authentication` + `RADIUS DTLS` certs on drained PSNs, verify `TLS` handshake and RadSec tunnel recovery with a canary test switch, then rotate the remaining PSNs.'
        },
        {
          term: 'Wildcard vs Multi-SAN vs Per-Node CSR Workflow',
          detail:
            'Best practice generates per-node CSRs (`Administration > System > Certificates > Certificate Signing Requests`) matching each node\'s exact FQDN (`SAN=DNS:ise-psn01.corp.example`), avoiding wildcard certs for `pxGrid`/`EAP` (`RFC 5280` / Apple ATS / RadSec strict SAN rules often reject or warn on wildcards) and keeping `Admin`, `EAP`, `Portal`, and `pxGrid` cleanly separated or bound via explicit multi-SANs.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Lay out the 5-step zero-outage sequence clearly: (1) Distribute new CA chain (`Trusted Certificates` + MDM/GPO + Catalyst trustpoints); (2) Generate per-node CSRs on ISE PAN (`Bind to cluster`); (3) Bind `EAP Authentication` + `Portal` + `RADIUS DTLS` on **one PSN at a time** (drained from LB/NAD priority) and validate canary 802.1X + CWA + RadSec; (4) Rotate `pxGrid` nodes; (5) Rotate `Admin` cert one node at a time (`PSNs` -> `MnT` -> `Secondary PAN` -> `Primary PAN` last!) budgeting the 10-minute `ise-psc` restart per node.',
        'Preconditions: Capture an encrypted ISE Configuration + Operational backup (`Administration > System > Backup & Restore`), check node-to-node replication health (`Deployment` page green across every node), confirm `SAN` entries match current MDM `TLSTrustedServerNames` + Windows GPO `Connect to these servers`, and verify `RADIUS` failover timers (`deadtime`, `automate-tester`) on switches.',
        'Platform Limits: Cisco ISE requires `RSA >= 2048` (or `ECDSA`) with SHA-256+ and validity `<= 398` days (or `<= 825` / Apple-compliant <= 398 days for iOS/macOS server trust—Apple iOS 13+ / macOS 10.15+ **rejects** TLS server certificates with validity `> 398 days` or `> 825 days` depending on issuance date, even from an internal private CA if `EAP` TLS validation triggers strict ATS checks; keeping ISE `EAP` / `Portal` certs at `365–397` days eliminates Apple silent drops!). Also note that renewing `Admin` interrupts `PAN` policy saves while `ise-psc` restarts.',
        'Operational Risk Warning: Binding a newly signed `Admin` certificate simultaneously across all cluster nodes triggers concurrent `ise-psc` restarts everywhere—causing a 100% enterprise authentication blackout and risking node-to-node replication desync! Likewise, renewing `EAP Authentication` with a `730-day` (`2-year`) validity breaks modern Apple iOS/macOS Wi-Fi users on the spot (`> 398` / `> 825` day leaf rejection)!',
        'Deterministic Rollback: Never delete the old working `System Certificate` before verifying the new one! Keep the previous `System Certificate` in ISE\'s local store (`Local Certificates`) until all validation passes; if clients reject the new `EAP` or `Portal` cert, re-check the `EAP Authentication` / `Portal` role checkbox on the previous valid certificate (`Bind Services`) and validate immediate recovery in Live Logs.'
      ],
      cliConfigs: [
        {
          title: 'Zero-Outage ISE Certificate Renewal Runbook & Apple 398-Day Compliance Check (Simulated)',
          platform: 'Cisco ISE 3.4 + OpenSSL Audit',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
! Pre-Check OpenSSL Validation Against Apple / MDM / ISE Requirements:
! openssl x509 -in ise-psn01-eap.pem -noout -text | egrep "Not Before|Not After|DNS:|Extended Key|Signature"
!   Signature Algorithm: sha256WithRSAEncryption
!   Validity: 365 days (Strictly <= 398 days for Apple iOS/macOS TLS Compliance!)
!   X509v3 Extended Key Usage: TLS Web Server Authentication (1.3.6.1.5.5.7.3.1)
!   X509v3 Subject Alternative Name: DNS:ise-psn01.corp.example, DNS:ise-radius.corp.example
!
! === Sequenced Node Rotation Order (Drained Canary Model) ===
! Phase 1: Import New Root + Sub-CA into ISE Trusted Certificates + MDM + Catalyst Trustpoints
! Phase 2: Drain PSN-02 -> Bind EAP + Portal + RADIUS DTLS -> Test Canary 802.1X & RadSec -> Undrain
! Phase 3: Drain PSN-01 -> Bind EAP + Portal + RADIUS DTLS -> Test Canary -> Undrain
! Phase 4: Rotate Admin Role ONE node at a time (expect ~8m ise-psc restart per node):
!          PSN-02 -> PSN-01 -> MnT-02 -> MnT-01 -> Secondary PAN -> Primary PAN`
        },
        {
          title: 'Monitor PSN Drain, Application Restart & RadSec Recovery + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4 CLI',
          code: `show aaa servers
show crypto pki certificates
! ise-psn02/admin# show application status ise
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-CANARY-01# show aaa servers
! RADIUS: id 1, priority 1, host 10.200.50.21, auth-port 1812, State: current UP (PSN-01)
! RADIUS: id 2, priority 2, host 10.200.50.22, auth-port 1812, State: current DEAD (Drained!)
!
! ise-psn02/admin# show application status ise
! ISE Application Server           initializing   <-- (~6 mins during Admin cert rebind!)
! ISE Messaging Service            running
! ... (6 minutes later) ...
! ISE Application Server           running
! Simulated Live Log (Canary Test against PSN-02 after rebind):
!   EAP-TLS Server Cert Serial: 61F9A012 | SAN: ise-psn02.corp.example | Result: 5200 Succeeded`
        }
      ],
      expected:
        'Simulated evidence: `show aaa servers` verifies `PSN-02` drained cleanly while `PSN-01` handles live traffic, `show application status ise` logs the expected `Admin`-cert `initializing` window on `PSN-02`, and canary `EAP-TLS` testing confirms `5200 Succeeded` before undraining.',
      comparisonTable: {
        title: 'ISE System Certificate Role Impact During Rotation',
        headers: ['ISE Cert Role', 'Triggers `ise-psc` Restart?', 'Client / NAD Impact If Wrong', 'Recommended Rotation Cadence'],
        rows: [
          ['`EAP Authentication`', 'No (fast radiusd reload)', 'Drops all PEAP/EAP-TLS/TEAP if CA/SAN/398d invalid', 'Drained PSN-by-PSN; `<= 397` days validity'],
          ['`Portal` (Guest/BYOD)', 'No', 'Browser TLS warnings on Captive Portal', 'Drained PSN-by-PSN; public or internal trusted CA'],
          ['`RADIUS DTLS` (RadSec)', 'No (resets RadSec TCP/DTLS)', 'Drops RadSec tunnels for connected NADs', 'Drain PSNs sequentially so switches fail over cleanly'],
          ['`pxGrid`', 'Restarts pxGrid services', 'Breaks FMC/Stealthwatch/SIEM context feeds', 'Verify pxGrid peers trust new CA before rotating'],
          ['`Admin`', 'YES (~5–10 min downtime/node)', 'Breaks UI/API/Deployment sync during restart', 'Strictly ONE node at a time; Primary PAN last']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After rotating ISE `EAP Authentication` certs to a new 2-year internal CA certificate, Windows laptops connect cleanly yet iPhones and MacBooks abruptly drop corporate Wi-Fi',
          causes: [
            'Apple iOS/macOS enforces a strict `398`-day (`<= 825` legacy) maximum validity rule on TLS server certificates, OR the new certificate\'s `SAN` FQDN no longer matches `TLSTrustedServerNames` in the MDM Wi-Fi profile.'
          ],
          resolution: [
            'Re-issue the ISE `EAP Authentication` certificate with `<= 397` days validity (`365` days standard) and verify `SAN` matches MDM `TLSTrustedServerNames` identically.'
          ]
        },
        {
          symptom:
            'Binding a new `Admin` certificate on Secondary PAN hangs node synchronization and prevents PAN failover',
          causes: [
            'Primary PAN does not yet trust the new Issuing Sub-CA used to sign Secondary PAN\'s `Admin` cert, OR `Admin` cert `EKU` lacked `Client Authentication` (needed for mutual node-to-node TLS replication).'
          ],
          resolution: [
            'Verify `Trusted Certificates` contains the full chain with `Trust for authentication within ISE` checked, and verify `Admin` certs carry BOTH `Server Auth` and `Client Auth` EKU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does renewing or rebinding the ISE `Admin` System Certificate restart `ise-psc` application services on that node, whereas rotating `EAP Authentication` does not?',
          a: 'The `Admin` role secures the core Tomcat/Java `ise-psc` application server, ERS/OpenAPI listeners, and inter-node replication channels, which require a full JVM keystore reload (`show application status ise` drops `ISE Application Server` to `initializing` for ~5–10 minutes). `EAP Authentication` only updates the lightweight protocol/RADIUS TLS context without tearing down the main ISE application stack.',
          difficulty: 'Senior'
        },
        {
          q: 'What is the exact safe node-by-node sequence for rotating an expiring `EAP Authentication` certificate across a distributed ISE 3.4 cluster (`PAN`, `MnT`, `PSN`) without dropping live 802.1X endpoints?',
          a: '1) Pre-deploy any new Root/Sub-CA to ISE `Trusted Certificates` and endpoint MDM/GPO stores weeks ahead; 2) Drain one PSN (or subset) via LB monitor/RADIUS group priority; 3) Bind the new `EAP` cert (`<= 397` days, matching SAN) on the drained PSN and validate with a canary client; 4) Undrain and repeat sequentially across remaining PSNs (never simultaneously).',
          difficulty: 'Principal'
        },
        {
          q: 'Why can rotating an ISE `EAP Authentication` certificate signed by a *new* Sub-CA trigger mass `802.1X` disconnects on managed Windows, macOS, and iOS devices even when the new Root CA is trusted?',
          a: 'MDM and GPO 802.1X supplicant profiles routinely pin BOTH specific server `SAN` names (`TLSTrustedServerNames` / `Connect to these servers`) AND explicit intermediate/root anchor certificates (or enforce Apple\'s `<= 398`-day TLS validity cap). If the new Sub-CA isn\'t pushed via MDM, if `SAN` changed, or if validity exceeds `398` days, endpoints fail server validation and refuse to send inner credentials.',
          difficulty: 'Principal'
        },
        {
          q: 'How should you stage `RADIUS DTLS` (`RadSec`, TCP 2083) certificate renewal between Catalyst 9300 switches and ISE PSNs so switches do not drop every RadSec tunnel simultaneously?',
          a: 'First ensure all Catalyst switches have the new CA trustpoint installed alongside existing trustpoints (`Trusted: Client Auth & Syslog` checked on ISE); then rotate `RADIUS DTLS` on PSN-1 while switches hold active redundant RadSec connections to PSN-2, verify PSN-1 RadSec re-establishment in `show aaa servers`, and only then rotate PSN-2.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Zero-Outage PSN Certificate Rotation & Apple 398-Day Pre-Checks',
        objectives: [
          'Inspect `System Certificate` EKU, SAN, and validity constraints before binding.',
          'Simulate drained PSN rotation and verify failover continuity.'
        ],
        steps: [
          'Inspect an X.509 PEM certificate via `openssl x509 -text` confirming `<= 397` days validity, `Server Auth + Client Auth` EKU (for `Admin`/RadSec), and exact `SAN` DNS matching.',
          'Drain `PSN-02` out of active `aaa group server radius` priority, confirm `PSN-01` handles 100% of test logins, and simulate binding the renewed `EAP` cert on `PSN-02`.',
          'Re-enable `PSN-02` for a canary client, verify `5200 Succeeded` in Live Logs, and document the `ise-psc` restart window for the final `Admin` role swap.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Distributed Deployment & Node Personas',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Cisco pxGrid Certificates & Operations',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_pxgrid.html'
        },
        {
          label: 'Cisco Catalyst 9300 Security Configuration Guide — Configuring RadSec',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_radsec.html'
        },
        {
          label: 'IETF RFC 6614 — Transport Layer Security (TLS) Encryption for RADIUS (RadSec)',
          url: 'https://www.rfc-editor.org/info/rfc6614'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 10. ise-session-directory-coa-tracking
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    pkiPolicySub,
    {
      id: 'ise-session-directory-coa-tracking',
      title: 'ISE MnT Session Directory Internals, Audit-Session-ID vs Acct-Session-ID & CoA Routing Forensics',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Diagnose elusive CoA failures (`503 Session Context Not Found` and `CoA-NAK`) by tracing how Cisco ISE\'s MnT `Active Sessions` directory stitches `RADIUS Accounting-Start`, `Audit-Session-ID`, `Acct-Session-ID`, `NAS-IP-Address`, and PSN-to-NAD CoA initiation.',
      tags: [
        'ISE 3.4',
        'MnT',
        'Session Directory',
        'CoA',
        'Audit-Session-ID',
        'Acct-Session-ID',
        'RFC 5176',
        'RFC 2866'
      ],
      overview:
        'When ISE Profiling, Posture Assessment, or SOC `ANC` issues a dynamic **Change of Authorization (CoA)** over UDP port `1700`, the decision begins inside ISE\'s **Monitoring & Troubleshooting (MnT) Session Directory**—not on the Catalyst switch. If `RADIUS Accounting-Start` (`UDP/1813`) never reached MnT, or if the switch\'s `Audit-Session-ID` (`cisco-avpair`), `Acct-Session-ID`, `Calling-Station-ID`, or `NAS-IP-Address` drifted across a switchover or roaming event, ISE either fails to locate the session (`No Active Session Found in MnT`) or sends a CoA that the Catalyst switch rejects with `CoA-NAK (Error-Cause 503: Session Context Not Found)`.',
      keyConcepts: [
        {
          term: '`Acct-Session-ID` (RFC 2866) vs Cisco `Audit-Session-ID`',
          detail:
            '`Acct-Session-ID` is the standard RADIUS attribute tracking accounting flows, whereas Catalyst IOS-XE / C9800 generates a unique 24-character hex **`Audit-Session-ID`** (`cisco-avpair="audit-session-id=0AC8320A000000145FA1B2C3"`) binding AuthC, AuthZ, Acct, and CoA tightly across IBNS 2.0 session transitions (`dot1x` -> `mab` -> `reauth`) on that port.'
        },
        {
          term: 'Why `RADIUS Accounting` (`Start` / `Interim` / `Stop`) Is Mandatory for CoA',
          detail:
            'Authentication (`UDP/1812`) alone does NOT populate MnT\'s `Active Sessions` table with full session state! Only `RADIUS Accounting-Start` (`UDP/1813`) creates/confirms the live MnT session entry (`NAS-IP`, `Port`, `Audit-Session-ID`, `Originating PSN`). Without `aaa accounting dot1x default start-stop`, MnT remains blind and CoA (`Posture`, `Profiling`, `ANC`, `Live Sessions -> CoA`) fails silently!'
        },
        {
          term: 'MnT-to-PSN CoA Routing Pipeline (`CoA Source IP` vs `Originating PSN`)',
          detail:
            'When an administrator clicks `CoA` in Live Sessions or Profiler triggers reclassification, MnT looks up the session in its `Active Sessions` directory, identifies the **originating PSN** (which owns the NAD relationship and shared secret), and instructs that PSN to transmit `UDP/1700` CoA toward the NAD\'s `NAS-IP-Address` (`ip radius source-interface`).'
        },
        {
          term: 'Diagnosing `CoA-ACK` vs `CoA-NAK` Error Codes (`406`, `503`, `401`)',
          detail:
            'On IOS-XE `show aaa dynamic-author statistics` or packet captures: `503 (Session Context Not Found)` means the session disconnected, roamed, or `Audit-Session-ID`/`Calling-Station-ID` mismatched; `406 (Unsupported Extension)` indicates an unsupported AV-pair command; silent timeouts (zero ACK/NAK) point to missing `aaa server radius dynamic-author` client IPs, mismatched shared secret, or firewall blocking UDP `1700`.'
        },
        {
          term: 'MnT Replication Lag, Ghost Sessions & `Interim-Update` Recovery',
          detail:
            'If a switch reloads without sending `Accounting-Stop`, MnT retains stale "Ghost Sessions" until `Session-Timeout` or an MnT purge cycle clears them (`MnT -> Purge`). Configuring `aaa accounting update newinfo periodic 1440` (24h periodic + immediate `newinfo` updates on IP/TLV learn) keeps MnT session IP/username state accurate without saturating PSN accounting queues.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Trace the full `Auth -> Acct -> MnT -> PSN -> CoA` loop: (1) Switch authenticates port (`UDP/1812`) generating `Audit-Session-ID`; (2) Switch sends `Accounting-Start` (`UDP/1813`) to the SAME PSN, which forwards syslog/MnT collector telemetry to Primary/Secondary MnT; (3) MnT records `{MAC, IP, Audit-Session-ID, Originating-PSN, NAD-IP}`; (4) On CoA trigger, MnT routes the command through the Originating PSN over `UDP/1700` referencing `Audit-Session-ID` + `Calling-Station-ID`.',
        'Preconditions: Configure `aaa accounting dot1x default start-stop group <GRP>`, `aaa accounting update newinfo periodic 1440`, `ip radius source-interface Loopback0` (ensuring `NAS-IP-Address` matches ISE NAD IP AND CoA destination!), and `radius-server attribute 6 on-for-login-auth` / `attribute 8` / `attribute 25` / `cisco-avpair audit-session-id` defaults on IOS-XE.',
        'Platform Limits: Sending aggressive `aaa accounting update periodic 5` (every 5 minutes) across 100,000 endpoints blasts `333+` redundant Accounting-Interim packets/sec into PSNs and MnT—saturating MnT Oracle/Log storage! Always use `newinfo periodic 1440` (send immediately on IP/Device-Sensor change, otherwise once per 24h) and verify MnT `Active Sessions` count stays balanced below cluster sizing thresholds.',
        'Operational Risk Warning: Configuring `aaa accounting` to point to a DIFFERENT server group (`GROUP_B`) than `aaa authentication` (`GROUP_A`)—or failing to configure `RADIUS Accounting` on a wireless `WLC` WLAN—causes `Accounting-Start` to land on a different PSN (or nowhere), breaking `Posture`, `BYOD`, and `Profiling` CoAs randomly across the campus!',
        'Deterministic Rollback: Save pre-change Catalyst `aaa accounting` and `dynamic-author` stanzas. If CoA storms or MnT accounting saturation emerge, adjust `periodic 1440` (never disable `newinfo` if Device Sensor relies on it), verify `show aaa dynamic-author statistics` returns `0` invalid/NAK counters, and manually `clear access-session` on ghosted test ports.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 Accounting, Audit-Session-ID & CoA Source Alignment (Simulated)',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
aaa new-model
aaa authentication dot1x default group ISE_PROD_GRP
aaa authorization network default group ISE_PROD_GRP
aaa accounting dot1x default start-stop group ISE_PROD_GRP
!
! Trigger Accounting-Interim immediately on IP/Device-Sensor change; else 24h
aaa accounting update newinfo periodic 1440
!
! Ensure NAS-IP-Address == CoA Destination IP across all auth/acct/dynamic-author
ip radius source-interface Loopback0
!
aaa server radius dynamic-author
 client 10.200.50.21 server-key 7 <REDACTED>
 client 10.200.50.22 server-key 7 <REDACTED>
 auth-type any`
        },
        {
          title: 'Verify Audit-Session-ID, Accounting & CoA NAK Counters + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 + ISE MnT Live Sessions',
          code: `show access-session interface GigabitEthernet1/0/18 details
show aaa dynamic-author statistics
show accounting
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-BLDG1-IDF1# show access-session interface GigabitEthernet1/0/18 details
!   Interface: GigabitEthernet1/0/18 | MAC Address: 0050.56ab.1122
!   Session-ID: 0AC8320A0000019B67401122  <-- Matches ISE Audit-Session-ID!
!   Acct-Session-ID: 0000018E | Status: Authz Success
!
! C9300-BLDG1-IDF1# show aaa dynamic-author statistics
!   CoA Requests Received: 42   | CoA-ACKs Sent: 39   | CoA-NAKs Sent: 3
!   NAK Cause 503 (Session Not Found): 3   Invalid Secret / Unknown Client: 0
!
! Simulated ISE MnT Diagnostics (Operations > RADIUS > Live Sessions):
!   CoA Failure: 11213 CoA failed -> Error-Cause 503 (Client roamed before CoA arrived)`
        }
      ],
      expected:
        'Simulated evidence: `show access-session details` correlates `Session-ID: 0AC8320A0000019B67401122` (`Audit-Session-ID`) with `Acct-Session-ID`, while `show aaa dynamic-author statistics` isolates `3` `CoA-NAKs` caused by `503 Session Not Found` (stale MnT session after roam) with `0` secret mismatches.',
      comparisonTable: {
        title: 'ISE MnT Session Correlation Keys & CoA Failure Causes',
        headers: ['Session Identifier / Symptom', 'Where Generated', 'Role in ISE MnT / CoA', 'Failure Signature If Broken'],
        rows: [
          ['`Audit-Session-ID`', 'Catalyst/WLC on port session start', 'Immutable key tying AuthC + AuthZ + Acct + CoA', 'CoA rejected (`503`) if switch reloaded or session cleared'],
          ['`Acct-Session-ID`', 'NAD RADIUS Accounting (`RFC 2866`)', 'Correlates `Start`/`Interim`/`Stop` packets', 'Missing `aaa accounting` leaves MnT blind (`No CoA`)'],
          ['`NAS-IP-Address`', 'NAD `ip radius source-interface`', 'Target IP where PSN sends `UDP/1700` CoA', 'Asymmetric SVI IP vs `Loopback0` drops CoA packets'],
          ['`Error-Cause 503`', 'NAD CoA response (`CoA-NAK`)', 'NAD could not find matching `Audit-Session-ID`', 'Client roamed/disconnected before CoA arrived; ghost session'],
          ['Silent CoA Timeout', 'Zero `CoA-ACK`/`NAK` received by PSN', 'PSN retries 3x UDP/1700 then logs timeout', 'PSN IP missing in `dynamic-author`, bad secret, or FW block']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'ISE Posture / Profiling `CoA` fails in Live Logs with `No Active Session Found in MnT` even though `show access-session` on the Catalyst switch shows `Authz Success`',
          causes: [
            '`aaa accounting dot1x default start-stop group <GRP>` was missing on the switch (or pointed to a different server group), so MnT never received `Accounting-Start`.'
          ],
          resolution: [
            'Verify `aaa accounting dot1x default start-stop group ISE_PROD_GRP` and `aaa accounting update newinfo periodic 1440` on the switch.',
            'Clear and re-authenticate the test port (`clear access-session interface ...`) and confirm `Accounting-Start` appears in ISE `Operations > RADIUS > Live Logs` and `Active Sessions`.'
          ]
        },
        {
          symptom:
            'ISE `CoA` attempts time out with zero response, and `show aaa dynamic-author statistics` on the Catalyst switch increments `Dropped / Unknown Client`',
          causes: [
            'The switch trusts only an F5/ADC VIP IP in `aaa server radius dynamic-author` instead of every individual PSN physical IP.',
            'Or `ip radius source-interface Loopback0` does not match the `NAS-IP-Address` registered in ISE `Network Devices`.'
          ],
          resolution: [
            'List ALL individual PSN physical IPs under `aaa server radius dynamic-author` with matching shared secrets and confirm `UDP/1700` is permitted bidirectionally between PSNs and `Loopback0`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What distinct roles do `Acct-Session-ID` (`RFC 2866`) and `Audit-Session-ID` (`cisco-avpair`) play inside ISE\'s MnT `Active Sessions` directory during CoA lookup?',
          a: '`Acct-Session-ID` tracks individual RADIUS accounting segments per RFC 2866, whereas `Audit-Session-ID` is a unique Cisco 24-hex identifier generated at session start that ties AuthC, AuthZ, Accounting, and CoA together across IBNS 2.0 state transitions (`MAB` -> `802.1X` -> `Reauth`). ISE includes `Audit-Session-ID` and `Calling-Station-ID` inside `UDP/1700` CoA requests so the switch updates the exact port session.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does an ISE `CoA` fail with `Error-Cause 503 (Session Context Not Found)` when an MnT node lacks up-to-date `RADIUS Accounting-Start` records from the Catalyst switch?',
          a: 'Without `Accounting-Start` (or if `Accounting-Stop` was lost after a roam/switch reload), MnT holds stale or incomplete session keys (`Audit-Session-ID` / `NAS-IP`). ISE either cannot route the CoA at all (`No Active Session Found`) or sends a stale `Audit-Session-ID` to the switch, which responds immediately with `CoA-NAK Error-Cause 503`.',
          difficulty: 'Senior'
        },
        {
          q: 'In a multi-PSN deployment behind a pair of MnT nodes, how does ISE determine which PSN actually transmits the `UDP/1700` CoA packet to the NAD?',
          a: 'MnT stores the `Originating PSN` hostname alongside each session record created by `Accounting-Start`. When Profiling, Posture, or an admin triggers a CoA, MnT instructs that specific `Originating PSN` to send the `UDP/1700` CoA packet to the NAD\'s `NAS-IP-Address`, ensuring the CoA originates from the PSN holding the valid NAD shared secret.',
          difficulty: 'Principal'
        },
        {
          q: 'What happens to MnT Session Directory accuracy and CoA reliability when a Catalyst 9300 port authenticates via `MAB` without `aaa accounting dot1x default start-stop` or `aaa accounting update newinfo`?',
          a: 'Note that IOS-XE `aaa accounting dot1x default start-stop` handles both `802.1X` and `MAB` subscriber accounting! Omitting it starves MnT of `Accounting-Start` (breaking all CoAs and leaving `Active Sessions` empty), while omitting `aaa accounting update newinfo` prevents Catalyst switches from forwarding newly learned client IPs (`SISF`) and `Device Sensor` TLVs until an auth event occurs.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Correlate Audit-Session-ID in MnT & Troubleshoot `CoA-NAK 503`',
        objectives: [
          'Match IOS-XE `Session-ID` (`Audit-Session-ID`) against ISE MnT `Active Sessions`.',
          'Capture `CoA-ACK` vs `CoA-NAK 503` statistics via `show aaa dynamic-author statistics`.'
        ],
        steps: [
          'Verify `aaa accounting dot1x default start-stop` and `aaa accounting update newinfo periodic 1440` on a Catalyst 9300.',
          'Authenticate an endpoint and compare `Session-ID` from `show access-session details` with `Audit-Session-ID` in ISE Live Logs / Active Sessions.',
          'Issue an ISE `CoA-Reauth` and verify `CoA-ACKs Sent` increments in `show aaa dynamic-author statistics`; then clear the session locally (`clear access-session`) and observe how an immediate stale CoA increments `NAK Cause 503`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Security Configuration Guide — Change of Authorization Support',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/change_of_authorization_support.html'
        },
        {
          label: 'IETF RFC 5176 — Dynamic Authorization Extensions to RADIUS (CoA)',
          url: 'https://www.rfc-editor.org/info/rfc5176'
        },
        {
          label: 'IETF RFC 2866 — RADIUS Accounting',
          url: 'https://www.rfc-editor.org/info/rfc2866'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // SUBCATEGORY 4: PROFILING PROBES, NMAP/ACTIVE SCANS, MAB HARDENING & MAC RANDOMIZATION
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 11. ise-profiling-probes-dhcp-http-snmp
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    profMabSub,
    {
      id: 'ise-profiling-probes-dhcp-http-snmp',
      title: 'ISE Profiling Probes Engineering: DHCP Helper vs SPAN, HTTP, SNMP Trap/Query & DNS PTR Pipelines',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect scalable passive/reactive ISE 3.4 profiling telemetry—balancing DHCP `ip helper-address` vs SPAN vs `Device Sensor`, HTTP `User-Agent` extraction, SNMP Trap (`linkUp` / `mac-notification`) + Query MIB polling, and DNS PTR resolution without flooding WAN links or PSNs.',
      tags: [
        'ISE 3.4',
        'Profiling Probes',
        'DHCP',
        'HTTP',
        'SNMP',
        'DNS',
        'pxGrid',
        'Scalability'
      ],
      overview:
        'Before Cisco ISE can distinguish an Axis IP camera from a Windows workstation or a Zebra label printer, its PSNs must ingest raw endpoint fingerprints via **Profiling Probes** (`Administration > System > Deployment > Profiling Configuration`). Each probe carries dramatically different wire, CPU, and scalability footprints: forwarding raw `ip helper-address` DHCP packets from 500 VLANs to four central PSNs multiplies WAN broadcast traffic 4x and forces PSNs to parse redundant `DHCPREQUEST` storms, whereas `SNMP Query` / `Trap` polls switch MIBs (`CDP`/`LLDP`/`ARP`) asynchronously, `HTTP` captures browser `User-Agent` during CWA/SPAN, and `DNS` resolves IP-to-hostname PTRs. Choosing the right probe mix eliminates PSN exhaustion while achieving >98% visibility.',
      keyConcepts: [
        {
          term: 'DHCP Probe (`ip helper-address` vs `DHCP SPAN` vs `Device Sensor`)',
          detail:
            'Captures `Option 12` (Hostname), `Option 55` (Parameter Request List — gold-standard OS fingerprint!), `Option 60` (Vendor Class ID), and `Option 61` (Client ID). Legacy `ip helper-address <PSN_IP>` forwards every DHCP packet across the WAN to PSNs (duplicating traffic per PSN!). Modern Catalyst deployments replace helper-address PSN targets with **`Device Sensor`** over RADIUS Accounting.'
        },
        {
          term: 'HTTP Probe (Portal Redirect vs `SPAN` / `Inline`)',
          detail:
            'Extracts HTTP `User-Agent` headers (`Mozilla/5.0 ... iPhone OS 18`, `Zebra Printer`). When ISE serves a Guest/BYOD/Posture portal (`url-redirect`), the PSN sees `HTTP` headers directly on `8443`/`8905`; passive HTTP SPAN on core uplinks sees ONLY unencrypted port `80` traffic (`HTTPS` encrypts `User-Agent`!) unless paired with an SSL proxy/pxGrid feed.'
        },
        {
          term: 'SNMP Trap (`linkUp` / `mac-notification`) & `SNMP Query` Probe',
          detail:
            'Triggered when a switch sends an SNMP `linkUp` or `MAC Notification` trap (or periodically via polling), an ISE PSN issues SNMPv2c/v3 `GET/WALK` queries against `CISCO-CDP-MIB`, `LLDP-MIB`, `BRIDGE-MIB`, and `IP-MIB` to collect switchport neighbor strings (`System Description`) and IP-to-MAC bindings—useful ONLY on legacy non-Device-Sensor switches.'
        },
        {
          term: 'DNS Probe (PTR Reverse Lookup) & `NetFlow` / `pxGrid` Telemetry',
          detail:
            'Once a PSN learns an endpoint IP via DHCP, RADIUS, or SNMP, the **DNS Probe** executes a reverse PTR lookup (`in-addr.arpa`) to resolve FQDNs (e.g., `prn-floor3-hp02.corp.example`)—critical for static-IP devices that never send DHCP! `NetFlow` and `pxGrid` (from Catalyst Center / Stealthwatch / MDM) enrich profiles without extra switch polling.'
        },
        {
          term: 'PSN Profiler Queue Depth & `Profiler CoA` Propagation',
          detail:
            'Only PSNs enabled for profiling process raw probes and publish updates via **ISE Messaging Service** (`PAN` / `PSN` synchronization). Overloading a single PSN with raw `DHCP SPAN` + `NetFlow` + `SNMP` from 50,000 endpoints saturates Java profiler threads, delaying `CoA` triggers by minutes.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Contrast **Push-on-Auth** (`RADIUS` + `Catalyst Device Sensor` — zero extra WAN helper packets, low PSN CPU, encrypted inside RadSec/RADIUS) against **Out-of-Band Broadcast/Polling Probes** (`DHCP helper-address`, `DHCP SPAN`, `SNMP Query`). Highlight why `DHCP Option 55` + `LLDP/CDP` + `DNS PTR` cover >95% of campus endpoints cleanly without SPAN.',
        'Preconditions: Disable unused probes on every PSN (`NetFlow` and `DHCP SPAN` OFF unless wired to a dedicated collector SPAN!), configure DNS forward/reverse PTR zones for static-IP printer/IoT subnets if relying on the `DNS Probe`, and align `RADIUS` + `Device Sensor` before removing legacy `ip helper-address <PSN>` entries.',
        'Platform Limits: Cisco ISE Best Practices cap raw `DHCP SPAN` / `HTTP SPAN` throughput strictly because deep packet parsing on PSN `eth0/Gi1` consumes massive PSN CPU—never mirror `10G`+ core trunks directly to ISE PSNs! Likewise, SNMPv3 `AuthPriv` polling against 5,000 switches from one PSN creates severe polling lag compared to event-driven `Device Sensor`.',
        'Operational Risk Warning: Pointing `ip helper-address` on 300 campus SVIs to FOUR central ISE PSNs (`4x` UDP/67 broadcast replication across WAN!) alongside two Infoblox DHCP servers (`6x` total copies!) creates massive morning DHCP broadcast storms and can overwhelm remote WAN queues or PSN profiler queues. Additionally, enabling `SNMP Query` with shared RW strings or unauthenticated SNMPv2c across untrusted subnets exposes switch MIBs.',
        'Deterministic Rollback: Export switch SVI `ip helper-address` templates and ISE PSN `Profiling Configuration` checkboxes prior to migrating probes. If `Device Sensor` drops coverage on a legacy switch model, re-enable `ip helper-address <Local_PSN>` on that closet\'s SVI or enable `SNMP Query` strictly scoped to that legacy NAD group.'
      ],
      cliConfigs: [
        {
          title: 'Campus SVI Clean DHCP Helper + SNMP Mac-Notification Trap (Simulated)',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
! Preferred: Send DHCP helpers ONLY to DDI/DHCP Servers; let Catalyst Device Sensor feed ISE!
interface Vlan120
 description IOT_PRINTERS_CAMERAS
 ip address 10.120.0.1 255.255.255.0
 ip helper-address 10.200.10.10
 ip helper-address 10.200.10.11
 ! Legacy-only fallback (AVOID on Catalyst 9000 with Device Sensor):
 ! ip helper-address 10.200.50.21
!
! Legacy Switch Support: Event-Driven SNMPv3 MAC-Notification Traps to ISE PSN
mac address-table notification change
snmp-server group ISE_PROF_V3 v3 priv
snmp-server user ise-prof-user ISE_PROF_V3 v3 auth sha <REDACTED> priv aes 128 <REDACTED>
snmp-server host 10.200.50.21 version 3 priv ise-prof-user mac-notification`
        },
        {
          title: 'ISE PSN Probe Matrix Audit & Profiling Evidence + Simulated Output',
          platform: 'Cisco ISE 3.4 Context Visibility / CLI',
          code: `show mac address-table notification change
show snmp group
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! Simulated ISE PSN Profiling Probe State (Deployment > Profiling Configuration):
!   [x] RADIUS (Includes Catalyst Device Sensor CDP/LLDP/DHCP TLVs) -> 18,420 endpoints
!   [x] DHCP (Legacy SVI helpers ONLY)                                ->    310 endpoints
!   [x] HTTP (CWA/BYOD Portal User-Agent ONLY; SPAN disabled)        ->  1,120 endpoints
!   [x] DNS (Reverse PTR lookup for static-IP IoT)                   ->    890 endpoints
!   [x] SNMP Trap / Query (Legacy non-C9K closets ONLY)              ->    215 endpoints
!   [ ] NetFlow / DHCP SPAN (Disabled to protect PSN CPU!)`
        }
      ],
      expected:
        'Simulated evidence: `Deployment > Profiling Configuration` telemetry confirms `RADIUS` (`Device Sensor`) handles `18,420` endpoints (`94%+`) while `SNMP` and `DHCP` helpers remain tightly bounded to legacy closets and `NetFlow/SPAN` stays disabled.',
      comparisonTable: {
        title: 'Cisco ISE 3.4 Profiling Probes: Transport, Overhead & Best Placement',
        headers: ['ISE Probe', 'Key Attributes Collected', 'PSN / Network Overhead', 'Recommended Production Use'],
        rows: [
          ['`RADIUS` (`Device Sensor`)', 'DHCP Opt 55/60/12, CDP, LLDP, mDNS', 'Lowest (piggybacks on RADIUS Acct)', 'Primary choice for all Catalyst 9000 / C9800 sites'],
          ['`DHCP` (`ip helper-address`)', 'Raw DHCP `Opt 55`, `Opt 60`, `Opt 12`', 'High if pointed to multiple central PSNs', 'Legacy switches lacking `Device Sensor` ONLY'],
          ['`HTTP` (Portal vs `SPAN`)', 'HTTP `User-Agent` OS/browser string', 'Low on Portal; Very High on core SPAN', 'Keep active for Portal CWA/BYOD; avoid core SPAN'],
          ['`SNMP Trap & Query`', '`CDP`/`LLDP`/`ARP` MIBs on `linkUp`/MAC', 'Medium (PSN actively polls switches)', 'Legacy access switches without RADIUS sensor push'],
          ['`DNS` (PTR Reverse)', 'Static-IP hostnames (`in-addr.arpa`)', 'Low (async UDP/53 queries)', 'Essential for static-IP printers, UPS, HVAC controllers']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'PSN CPU spikes above `85%` at 08:30 AM and profiling CoAs lag by `4–6` minutes across campus branches',
          causes: [
            'Every campus SVI still points `ip helper-address` to all 4 central PSNs simultaneously alongside `Device Sensor` and unused `SPAN` probes, quadrupling DHCP packet parsing during morning boot.'
          ],
          resolution: [
            'Confirm Catalyst 9000 closets successfully populate `Device Sensor` attributes via `RADIUS`, then remove redundant PSN `ip helper-address` statements from SVIs and disable unused `SPAN`/`NetFlow` probes.'
          ]
        },
        {
          symptom:
            'Static-IP network printers never send DHCP packets and stay `Unknown` even after `RADIUS` and `SNMP` probes run',
          causes: [
            'Static-IP endpoints emit no DHCP Option 55/60; ISE `DNS` reverse-lookup probe was disabled or internal DNS lacked `PTR` records for the printer subnet.'
          ],
          resolution: [
            'Enable the `DNS` probe on PSNs, populate reverse `PTR` records (`prn-*.corp.example`), and pair with `LLDP`/`CDP` or `NMAP` port probes (`9100`/`161`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can configuring `ip helper-address` pointing to four central ISE PSNs on every campus SVI saturate WAN links and PSN profiling queues during a morning boot storm?',
          a: 'Cisco IOS-XE duplicates every client DHCP broadcast (`Discover`/`Request`/`Inform`) as a separate unicast packet to EVERY configured `ip helper-address`. Across 4 central PSNs plus 2 DHCP servers, every boot triggers `6x` WAN UDP packets—exhausting WAN queues and forcing every PSN to parse identical redundant DHCP frames (`Device Sensor` eliminates this by pushing parsed TLVs once via RADIUS Accounting).',
          difficulty: 'Senior'
        },
        {
          q: 'Compare `DHCP SPAN` probing, `ip helper-address` forwarding, and Catalyst `Device Sensor` RADIUS accounting—when is each justified?',
          a: '`Device Sensor` is the gold standard on Catalyst 9000/IOS-XE because it extracts DHCP, CDP, and LLDP TLVs at the access edge with zero SPAN or helper duplication. `ip helper-address` suits legacy switches lacking Device Sensor where DDI/VLANs are localized. `DHCP SPAN` is a last-resort legacy workaround when third-party switches cannot forward helpers or RADIUS TLVs.',
          difficulty: 'Senior'
        },
        {
          q: 'How do ISE `SNMP Trap` (`linkUp` / `mac-notification`) and `SNMP Query` probes collaborate to identify headless endpoints, and why do modern zero-trust designs minimize SNMPv2c/v3 polling?',
          a: 'When a switch port links up or learns a MAC, it sends an SNMP trap to the PSN, prompting ISE\'s `SNMP Query` probe to walk `BRIDGE-MIB`, `CDP`, `LLDP`, and ARP tables for device identity. Modern designs minimize SNMP polling because polling thousands of switches exposes broad management MIB credentials, adds latency, and is completely superseded by real-time `Device Sensor` + `pxGrid`.',
          difficulty: 'Principal'
        },
        {
          q: 'When does ISE\'s `DNS` reverse-lookup profiling probe provide critical classification value, and when does stale PTR caching cause false profiles?',
          a: 'For static-IP devices (`BMS` controllers, UPS units, network printers) that never issue DHCP `Option 55/60`, a DNS `PTR` query reveals naming conventions (`ups-bldg2.corp.example`) immediately. However, if DHCP leases recycle IPs rapidly without `DDNS` scavenging or PTR updates, reverse lookups return the previous host\'s name—poisoning dynamic profiles unless paired with `DHCP`/`LLDP` checks.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Audit ISE Profiling Probe Footprint & Eliminate Redundant SVI DHCP Helpers',
        objectives: [
          'Compare PSN packet ingestion between SVI `ip helper-address` and `Device Sensor`.',
          'Enable DNS PTR profiling for static-IP devices safely.'
        ],
        steps: [
          'Verify `RADIUS` probe is enabled on ISE PSNs and `Device Sensor` attributes populate in `Context Visibility -> Endpoints`.',
          'Remove test PSN `ip helper-address` entries from a Catalyst SVI while keeping DDI DHCP servers, renew an endpoint lease, and confirm `DHCP Option 55` still arrives via `RADIUS Accounting`.',
          'Test a static-IP endpoint with a valid reverse `PTR` record (`prn-lab01.corp.example`) and confirm the `DNS` probe populates `host-name` in Context Visibility.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Asset Visibility & Profiling Probes',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_asset_visibility.html'
        },
        {
          label: 'Cisco ISE Performance, Scalability, and Best Practices',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/cisco-ise-performance-scalability-and-best-practices.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Cisco pxGrid Context Sharing',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_pxgrid.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 12. ise-active-scanning-nmap-ssh-wmi
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    profMabSub,
    {
      id: 'ise-active-scanning-nmap-ssh-wmi',
      title: 'ISE Active Scanning Engineering: NMAP Scan Actions, SSH/WMI Probes & OT/IPS Safety Guardrails',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Safely deploy active ISE 3.4 `NMAP` (`OS`/`Port`/`SMB`), `SSH`, and `WMI` profiling probes—understanding TCP/IP stack fingerprinting, firewall/IPS alert storms, industrial PLC and medical-device crash hazards, subnet throttling, and deterministic OT exclusion policies.',
      tags: [
        'ISE 3.4',
        'NMAP',
        'Active Scanning',
        'SSH Probe',
        'WMI',
        'OT Safety',
        'Profiling Action',
        'IPS'
      ],
      overview:
        'When passive DHCP, LLDP, and HTTP probes leave a static-IP endpoint stuck in `Unknown`, Cisco ISE 3.4 can launch **Active Scanning** directly from PSNs using **NMAP Scan Actions** (OS fingerprinting, common TCP/UDP port sweeps like `22/80/443/161/445/554/9100`, SMB banner discovery) alongside **Active Directory / WMI / SSH** endpoint queries. However, turning active scans on blindly across an enterprise turns ISE PSNs into internal port scanners—tripping Palo Alto/FortiGate IPS signatures, triggering CrowdStrike/Defender lateral-scan alerts, and dangerously crashing legacy **OT PLCs, SCADA HMIs, and clinical biomedical monitors** whose brittle TCP stacks panic on malformed NMAP OS-detection packets.',
      keyConcepts: [
        {
          term: 'ISE `NMAP` Probe Architecture (`Scan Actions` vs Manual Scans)',
          detail:
            'Unlike continuous passive probes, ISE `NMAP` executes **on-demand** via a Profiling Policy **Exception / Scan Action** (e.g., triggered ONLY when an endpoint hits `Unknown` or `Microsoft-Workstation` needs deeper OS detail) or manually from `Context Visibility`. Common profiles inspect open service ports (`TCP 9100/515` printers, `554` RTSP cameras, `445` SMB) and TCP/IP stack window/TTL/ICMP quirks.'
        },
        {
          term: 'Fragile OT/Medical TCP Stack & IPS/EDR Collision Hazards',
          detail:
            'NMAP OS fingerprinting (`-O`) intentionally sends malformed TCP flag combinations (`FIN/PSH/URG`, `ECN`, invalid options) to fingerprint kernels. Legacy Siemens/Rockwell PLCs, hospital infusion pumps, and old print servers frequently lock up or drop deterministic control loops when probed! Simultaneously, internal NGFWs and EDRs flag the ISE PSN IP as an active port-scanning attacker.'
        },
        {
          term: '`WMI` / `SSH` / `SMB` Credentialed vs Uncredentialed Active Probing',
          detail:
            'Beyond unauthenticated `NMAP` port scans, ISE supports `Active Directory` / `WMI` (resolving Windows OS build/domain membership directly) and `SSH` / `SNMP` active queries. However, `WMI` / `SMB` scanning requires permissive host firewalls (`TCP 135/445` + WMI RPC dynamic ports) that modern Windows endpoint hardening blocks by default.'
        },
        {
          term: 'Blast-Radius Scoping: Quarantine-Only Scans & `Max Concurrent Scans`',
          detail:
            'Safe enterprise deployments restrict `NMAP Scan Actions` strictly to **Onboarding / Unknown Quarantine VLANs** (never scanning live production corporate, data center, or `OT`/`Medical` subnets!), bound `Subnet` scan exclusions (`Exclude OT/PCI`), and throttle `Max Concurrent Scans` per PSN to avoid PSN socket/CPU exhaustion.'
        },
        {
          term: 'Asymmetric Firewall / Pre-Auth ACL Blocking Active Probes',
          detail:
            'Because the ISE PSN initiates TCP SYN probes *inbound* toward the endpoint IP, any switchport `dACL`, `ACL_PREAUTH`, or transit firewall separating the PSN VLAN from the client VLAN that omits `permit tcp host <PSN_IP> any` silently drops NMAP probes—leaving ISE thinking every port is `filtered`!'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Contrast **Passive Profiling** (zero packets injected toward endpoints; zero operational risk) with **Active Scanning** (`NMAP` / `WMI` / `SSH` — PSN initiates inbound TCP/ICMP packets to endpoints). Explain why active `NMAP` belongs ONLY as a conditional fallback action on *Unknown/Staging* policies with explicit OT/Medical subnet exclusions and firewall/IPS coordination.',
        'Preconditions: Obtain explicit SecOps/OT approval before enabling `NMAP` probes, whitelist ISE PSN source IPs on internal IDS/IPS (`IPS` anomaly exceptions for scoped onboarding ranges ONLY), verify PSN-to-Quarantine-VLAN routing + dACL rules permit PSN-initiated scan ports (`TCP 22,80,135,161,443,445,554,9100`), and ensure `SISF` (`device-tracking`) learns the endpoint IP before triggering scan actions.',
        'Platform Limits: Running concurrent `NMAP` OS+Port scans (`-O -sV`) across thousands of simultaneous unknown endpoints consumes significant PSN fork/socket memory and can take `5–30 seconds` per host. Cisco ISE limits concurrent NMAP worker threads per PSN; during mass onboarding, unthrottled NMAP queues back up rapidly and delay profiling classification.',
        'Operational Risk Warning: NEVER bind an `NMAP Scan Action` to a broad root Profiling Policy (`Unknown` or `All Endpoints`) that encompasses `OT Manufacturing`, `Building Automation`, `Healthcare Biomedical`, or `Server` VLANs—sending malformed OS-fingerprint packets (`NMAP -O`) into production SCADA/PLC controllers can halt assembly lines or drop patient telemetry! Also never enable `WMI` scanning broadly without expecting SOC EDR lateral-movement alerts.',
        'Deterministic Rollback: Immediately disable the `NMAP Scan Action` inside the offending Profiling Policy (`Work Centers > Profiler > Profiling Policies`) and toggle off the `NMAP` probe on PSNs (`Administration > System > Deployment > Profiling Configuration`). Abort active queued scans and verify firewall/IPS alerts subside immediately.'
      ],
      cliConfigs: [
        {
          title: 'Safe Quarantine-Scoped NMAP Policy & Pre-Auth dACL Allowance (Simulated)',
          platform: 'Cisco ISE 3.4 + IOS-XE 17.15',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
! Switch dACL on Unknown/Quarantine Staging VLAN 99 (Permits PSN NMAP Probe Inbound ONLY!)
ip access-list extended ACL_PROFILING_STAGING
 permit udp any eq bootpc any eq bootps
 permit udp any any eq domain
 ! Allow ONLY ISE PSN-01/02 to execute scoped NMAP port check into Quarantine VLAN 99
 permit tcp host 10.200.50.21 10.99.0.0 0.0.255.255
 permit icmp host 10.200.50.21 10.99.0.0 0.0.255.255
 deny ip any 10.0.0.0 0.255.255.255
!
! === ISE 3.4 NMAP Scan Action Governance Model ===
! Work Centers > Profiler > Settings > NMAP Subnet Exclusions:
!   EXCLUDE: 10.50.0.0/16 (OT_SCADA_PLC_CELLS), 10.60.0.0/16 (BIOMEDICAL_VLAN)
! Profiling Policy: Unknown_Staging_NMAP_Check
!   Condition: (EndPointPolicy == Unknown AND Session:VLAN == 99)
!   Action: NMAP_SCAN_COMMON_PORTS (Ports: 22,80,443,445,554,9100 | NO aggressive OS probe on OT!)`
        },
        {
          title: 'Diagnose Blocked NMAP Scans & Active Scan Telemetry + Simulated Output',
          platform: 'Cisco ISE 3.4 Profiler Logs & IOS-XE ACL Hits',
          code: `show access-lists ACL_PROFILING_STAGING
show device-tracking database vlan 99
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-STAGING-01# show access-lists ACL_PROFILING_STAGING
!   10 permit udp any eq bootpc any eq bootps (412 matches)
!   30 permit tcp host 10.200.50.21 10.99.0.0 0.0.255.255 (128 matches) <-- PSN NMAP reaching host!
!
! Simulated ISE Context Visibility > Endpoint Attributes (10.99.0.44):
!   Profiled Policy: HP-JetDirect-Printer (CF=65)
!   Matched Conditions: NMAP-OpenPorts contains "9100/tcp", "80/tcp" (+40) + MAC OUI (+25)
!   OT Safety Audit: 10.50.0.0/16 skipped (0 NMAP packets sent to OT VLANs)`
        }
      ],
      expected:
        'Simulated evidence: `show access-lists` verifies PSN `10.200.50.21` NMAP probes hit `VLAN 99` (`128 matches`), allowing ISE Context Visibility to promote `10.99.0.44` to `HP-JetDirect-Printer (CF=65)` via TCP `9100` while OT `10.50.0.0/16` receives `0` probes.',
      comparisonTable: {
        title: 'ISE Active Scanning Probes vs OT/Enterprise Risk Matrix',
        headers: ['Active Probe Type', 'Packets / Ports Sent', 'Classification Gain', 'Primary Hazard & Mitigation'],
        rows: [
          ['`NMAP` Common Ports', 'Targeted TCP SYN (`22,80,443,554,9100`)', 'Identifies headless printers, cameras, VoIP', 'Triggers IDS/IPS; exclude OT/Medical & scope to Staging VLAN'],
          ['`NMAP` OS Fingerprint (`-O`)', 'Malformed TCP flags (`FIN/URG/PSH`) & ICMP', 'Detects Linux/Windows/embedded kernels', 'Crashes legacy PLCs/biomed gear; NEVER run on OT/Medical'],
          ['`SNMP` Query', 'SNMPv2c/v3 `GET` to switch/printer', 'Reads `sysDescr`, MIB-II, switch MAC tables', 'Fails if endpoint blocks SNMP; prefer `Device Sensor` on switches'],
          ['`WMI` / `SMB` Query', 'TCP `135/445` + DCOM RPC / SMB banner', 'Reads Windows OS build & hostname', 'Blocked by host FW; generates EDR lateral-movement alerts']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'ISE Profiler fires `NMAP Scan Action` on a silent printer in Quarantine VLAN `99`, yet `Context Visibility` receives zero open ports and keeps it `Unknown`',
          causes: [
            'The quarantine `dACL` (`ACL_PROFILING_STAGING`) blocked inbound connections FROM the ISE PSN IP (`10.200.50.21`) toward the endpoint, OR the switch lacked `device-tracking` (`SISF`) IP discovery for the endpoint before triggering the scan.'
          ],
          resolution: [
            'Confirm `show device-tracking database` shows a valid IPv4 address for the endpoint MAC and add an explicit `permit tcp host <PSN_IP> <Quarantine_Subnet>` ACE inside the staging dACL/firewall.'
          ]
        },
        {
          symptom:
            'SOC alerts spike for `Internal Port Scanning` from `10.200.50.21` and an industrial SCADA HMI drops off-network during NAC profiling pilot',
          causes: [
            'NMAP active scanning was attached to a global `Unknown` policy without excluding `OT` subnets or coordinating PSN source-IP allowlisting with IPS/SOC.'
          ],
          resolution: [
            'Disable global NMAP scanning immediately, add all `OT` / `Medical` / `Server` CIDRs to explicit exclusion lists, and restrict active `NMAP` strictly to dedicated onboarding VLANs with SecOps approval.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can enabling ISE `NMAP Scan Actions` globally across manufacturing OT or hospital VLANs trigger PLC watchdogs, medical monitor resets, or NGFW IPS blocks?',
          a: 'NMAP OS detection intentionally transmits malformed TCP flag combinations (`FIN/PSH/URG`, non-standard window/TCP options) and rapid SYN sweeps to fingerprint TCP/IP stacks. Brittle real-time embedded stacks in PLCs and clinical devices often crash or stall under malformed probes, while enterprise IPS/EDR platforms flag the PSN\'s source IP as an active internal port scanner.',
          difficulty: 'Principal'
        },
        {
          q: 'What TCP/IP and application fingerprints do ISE `NMAP` and `SSH/WMI` active probes collect when passive DHCP/LLDP profiling leaves an endpoint `Unknown`?',
          a: '`NMAP` discovers open listening ports (`TCP 9100/515` printers, `554` RTSP cameras, `22` SSH, `80/443` web UIs), SMB OS banners, and TCP/IP stack OS fingerprints. `WMI`/`SSH` active probes query Windows OS version/domain attributes (`TCP 135/445`) or SSH banners when host firewalls permit authenticated management access.',
          difficulty: 'Senior'
        },
        {
          q: 'How do you safely architect ISE `NMAP` active scanning using quarantine-subnet scoping, `Max Concurrent Scans` throttling, and IPS/Firewall source exceptions?',
          a: 'Trigger `NMAP` ONLY as a targeted exception action for `Unknown` endpoints residing inside an isolated Staging/Quarantine VLAN (`Session:VLAN == 99`), exclude all `OT/Medical/DC` CIDRs explicitly, disable aggressive OS probes where passive port checks (`9100/554`) suffice, cap `Max Concurrent Scans` to protect PSN CPU, and whitelist PSN IPs strictly for Staging CIDRs on internal IPS.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can an ISE PSN trigger an `NMAP` scan action in Live Logs yet receive zero OS/port data back from an isolated onboarding VLAN?',
          a: 'Two common breaks: (1) the PSN needs the endpoint\'s **IP address** first—if `SISF` (`device-tracking`) or DHCP failed to populate the endpoint IP in ISE, NMAP has no target; (2) the switchport\'s Quarantine `dACL` or transit NGFW drops inbound TCP SYN packets *from* the PSN IP toward the endpoint.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Scope Quarantine-Only ISE NMAP Port Discovery & Verify OT Subnet Exclusion',
        objectives: [
          'Verify `SISF` IP learning precedes ISE NMAP scan execution.',
          'Validate staging dACL permits PSN-to-Quarantine TCP probes while blocking lateral scans.'
        ],
        steps: [
          'Ensure `device-tracking policy` populates the test endpoint\'s IPv4 address on VLAN 99 (`show device-tracking database`).',
          'Permit `tcp host <PSN_IP> 10.99.0.0 0.0.255.255` in `ACL_PROFILING_STAGING` while denying `10.99.0.0/24` to corporate/OT subnets.',
          'Trigger a targeted `NMAP` port-check action (`9100, 80, 443, 554`) and confirm `Context Visibility` classifies the headless printer without touching excluded OT subnets.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Asset Visibility & NMAP Active Scanning',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_asset_visibility.html'
        },
        {
          label: 'Cisco ISE Performance, Scalability, and Best Practices',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/cisco-ise-performance-scalability-and-best-practices.html'
        },
        {
          label: 'Cisco ISE 3.4 Release Notes — Profiler & Asset Visibility Updates',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/release_notes/b_ise_34_RN.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 13. ise-profiling-certainty-factor-tuning
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    profMabSub,
    {
      id: 'ise-profiling-certainty-factor-tuning',
      title: 'ISE Profiling Certainty Factor Math, Parent-Child Hierarchy, CoA Storms & Anomalous Behavior Tuning',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Prevent MAC OUI spoofing, USB-C dongle misclassifications, and continuous profiling `CoA Storms`—engineering cumulative `Certainty Factor (CF)` weights across Parent-Child ISE Profiling Policies, Logical Profiles, and `Anomalous Behavior Detection (ABD)`.',
      tags: [
        'ISE 3.4',
        'Certainty Factor',
        'Profiling Policy',
        'Logical Profile',
        'CoA Storm',
        'Anomalous Behavior',
        'OUI',
        'DHCP Option 55'
      ],
      overview:
        'Out-of-the-box Cisco ISE ships with over 600 built-in Profiling Policies, many of which assign `+10` Certainty Factor (`CF`) for a vendor `MAC OUI` alone alongside a low `Minimum Certainty Factor = 10`! In real enterprises, Dell USB-C docks, Intel Wi-Fi chipsets, and shared Realtek NICs appear inside both corporate laptops and headless facility kiosks—causing naive OUI-only rules to classify an attacker\'s laptop or USB dock as an `Approved-Printer` or `Cisco-IP-Phone`, OR flip an endpoint back and forth between two profiles every few minutes in an endless **`CoA Storm`**. Mastering ISE\'s cumulative CF math, Parent-Child policy inheritance, and `Anomalous Behavior Detection (ABD)` prevents both misclassification and network thrashing.',
      keyConcepts: [
        {
          term: 'Cumulative `Certainty Factor (CF)` vs `Minimum Certainty Factor`',
          detail:
            'Each Profiling Policy specifies `Minimum Certainty Factor` (threshold to match) and a list of weighted Conditions (`MAC OUI` = `+10`, `DHCP Opt 55` = `+20`, `DHCP Opt 60` = `+20`, `CDP/LLDP` = `+30`). An endpoint matches ONLY when the sum of matching condition weights equals or exceeds `Minimum Certainty Factor`—winning the profile with the highest total `CF` (or deepest child).'
        },
        {
          term: 'Parent-Child Profiling Policy Inheritance (`Total CF` Chain)',
          detail:
            'In hierarchies like `Cisco-Device (MinCF 10)` -> `Cisco-IP-Phone (MinCF 20)` -> `Cisco-IP-Phone-8845 (MinCF 30)`, a child policy evaluates ONLY if its parent matched, and **adds** its own matched rule weights onto the parent\'s accumulated `CF`! Thus, an `8845` matching `OUI (+10)` + `CDP Platform (+20)` + `8845 String (+20)` reaches `CF = 50` and wins cleanly over generic `Cisco-Device`.'
        },
        {
          term: 'Why `OUI-Only` (`CF >= 10`) Breaks Modern Docked & Virtualized Workstations',
          detail:
            'Modern USB-C/Thunderbolt docks (`Dell`, `Lenovo`, `HP`) and VMware/Hyper-V virtual adapters share generic vendor OUIs (`Realtek`, `ASIX`, `Intel`) across vastly different device classes. Requiring **multi-attribute corroboration** (`MinCF >= 40`: `OUI +10` + `DHCP Option 55 +20` + `LLDP/DNS/HTTP +20`) prevents an attacker or docked laptop from winning an IoT profile solely by MAC OUI.'
        },
        {
          term: 'Diagnosing & Stopping Profiling `CoA Storms`',
          detail:
            'If Profile A (`CF=40` via `DHCP Opt 55`) and Profile B (`CF=40` via late `HTTP User-Agent` or oscillating `CDP/LLDP`) keep alternating as attributes refresh/expire, ISE fires `CoA-Reauth` or `CoA-Port-Bounce` repeatedly on every attribute update! Fix by raising clear winner margins (`CF=60` vs `CF=40`), filtering noisy probes, or binding `Logical Profiles` to stabilize AuthZ transitions.'
        },
        {
          term: 'Anomalous Behavior Detection (`ABD`) for Spoofed Endpoints',
          detail:
            'When `Anomalous Behavior Detection` is enabled (`Work Centers > Profiler > Settings`), ISE tracks immutable vs changing fingerprint traits (`DHCP Class ID`, `OUI`, `Device Type`). If a MAC already classified as `Axis-IP-Camera` suddenly emits a `Windows 11` `DHCP Option 55` or `HTTP User-Agent`, ISE raises an `Anomalous Endpoint` event—enabling instant `Exception` quarantine via `Endpoint:AnomalousBehavior == true`!'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Explain ISE\'s exact scoring engine: (1) Every matched condition adds its weight to the candidate policy; (2) Child policies inherit parent scores; (3) Highest valid `Total CF >= MinCF` wins `EndPointPolicy`; (4) If the winning `EndPointPolicy` changes (and triggers a *different* `Logical Profile` or `Identity Group` mapped in AuthZ), ISE triggers `Profiler CoA`. Emphasize why `Logical Profiles` (`LogicalProfile = Approved_Printers`) simplify AuthZ rules across dozens of vendor printer sub-profiles.',
        'Preconditions: Clone built-in Cisco Profiling Policies into custom enterprise policies (or adjust custom high-priority rules) rather than blindly accepting `OUI-only` defaults, verify `Device Sensor` sends `DHCP Opt 55/60` + `LLDP/CDP` consistently, and enable `Anomalous Behavior Detection` in `Monitor/Alert` mode before tying it to automatic quarantine.',
        'Platform Limits: Custom Profiling Policies with dozens of regex (`CONTAINS` / `MATCHES`) string evaluations across HTTP/DNS payloads consume substantially more PSN CPU than exact/prefix checks (`STARTS_WITH`, `EQUALS`, `OUI`). Additionally, enabling global `Profiler CoA` when `200+` unstable rules alternate causes rapid `MnT -> PSN` CoA bursts that rate-limit NAD `dynamic-author` queues.',
        'Operational Risk Warning: Lowering `MinCF` to `10` on an `Authorized-IoT` policy (`OUI == Axis` ONLY) lets anyone spoof an Axis MAC (`00:40:8C:...`) on a Linux laptop to bypass 802.1X immediately! Conversely, setting `MinCF = 80` when Catalyst switches only provide `OUI (+10)` + `DHCP Opt 55 (+20)` (`Total = 30`) leaves every valid IoT device trapped permanently in `Unknown`!',
        'Deterministic Rollback: Export custom Profiling Policies via XML (`Work Centers > Profiler > Profiling Policies > Export`) before tuning weights. If a CF threshold change locks valid IoT devices into `Unknown`, revert the policy\'s `Minimum Certainty Factor` to its baseline or switch `Profiler CoA` temporarily to `No CoA` while tuning rules.'
      ],
      cliConfigs: [
        {
          title: 'Multi-Attribute Custom ISE Profiling Policy & ABD Exception Model (Simulated)',
          platform: 'Cisco ISE 3.4 Profiler Model',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
! Work Centers > Profiler > Profiling Policies > CORP-Axis-Camera-Hardened
!   Parent Policy: Axis-Device | Minimum Certainty Factor: 45  (Blocks OUI-Only Spoofing!)
!   Rules:
!     1. MAC_OUI EQUALS "00:40:8C" (Axis Communications)         -> Weight: +15
!     2. DHCP_Opt55 EQUALS "1,3,6,15,28,42" (Embedded Linux)     -> Weight: +20
!     3. LLDP_SysDesc CONTAINS "AXIS" OR HTTP_UA CONTAINS "Axis" -> Weight: +30
!   Logical Profile Membership: LP_CORP_CAMERAS
!   Note: MAC OUI alone = 15 < 45 (REJECTED from Camera AuthZ!). OUI + DHCP + LLDP = 65 >= 45!
!
! === Anomalous Behavior Detection (ABD) Global Exception ===
! Policy Sets > Global Exceptions:
!   Rule: ABD_Spoof_Quarantine
!   Condition: EndPointProfiler:AnomalousBehavior EQUALS true
!   AuthZ Profile: ANC_QUARANTINE_DACL`
        },
        {
          title: 'Inspect Certainty Factor Scoring & Anomalous Flags + Simulated Output',
          platform: 'Cisco ISE 3.4 Context Visibility / Profiler Logs',
          code: `! === ISE CLI / Context Visibility Endpoint Audit ===
! show logging application profiler.log tail
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! Simulated Endpoint Detail (Context Visibility -> Endpoints -> 00:40:8C:AA:11:22):
!   Scenario A (Genuine Axis Camera):
!     Matched Policy: CORP-Axis-Camera-Hardened | Total CF: 65 (MinCF: 45)
!     Matched Rules: MAC_OUI (+15), DHCP_Opt55 (+20), LLDP_SysDesc (+30)
!     Logical Profile: LP_CORP_CAMERAS | AnomalousBehavior: false -> AuthZ: CAM_ACCESS
!
!   Scenario B (Laptop Spoofing Axis MAC 00:40:8C:AA:11:22!):
!     Original Profile: CORP-Axis-Camera-Hardened
!     New Probe Event: DHCP_Opt55 = "1,3,6,15,31,33,43,44,46,47,119,121,249,252" (Windows 11!)
!     Alert: ANOMALOUS BEHAVIOR DETECTED (OS fingerprint changed Axis -> Microsoft) -> CoA Quarantine!`
        }
      ],
      expected:
        'Simulated evidence: Context Visibility proves genuine Axis camera reaches `Total CF: 65 >= MinCF: 45` via 3 independent probes, while a laptop spoofing that MAC triggers `ANOMALOUS BEHAVIOR DETECTED` on conflicting Windows `DHCP Option 55` attributes and receives immediate `CoA Quarantine`.',
      comparisonTable: {
        title: 'ISE Profiling Certainty Factor Design Patterns',
        headers: ['Policy Tuning Pattern', 'Required Signal Count', 'Spoof / Drift Resistance', 'Operational Trade-Off'],
        rows: [
          ['`OUI-Only` (`MinCF = 10`)', '1 (MAC OUI only)', 'Very Low (spoofed in 2 seconds)', 'Unacceptable in secure Zero-Trust campuses'],
          ['`OUI + DHCP Opt 55` (`MinCF = 35`)', '2 (L2 OUI + L3 OS stack)', 'Medium (blocks casual MAC clones)', 'Requires `Device Sensor` or DHCP helper'],
          ['`OUI + DHCP + LLDP/HTTP` (`MinCF = 45+`)', '3 (Multi-layer telemetry)', 'High (hard to fake all 3 simultaneously)', 'Headless devices without LLDP need DNS/NMAP backup'],
          ['`Anomalous Behavior (ABD)`', 'Detects sudden fingerprint flip', 'Very High (catches MAC-swap attacks)', 'Must audit multi-boot laptops / dock swaps first']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'A Dell corporate laptop on a Thunderbolt dock keeps bouncing between `Dell-Workstation` and `Dock-Device` every 10 minutes (`CoA Storm`)',
          causes: [
            'Both profiles hit identical `Total CF` (`40`), and intermittent `LLDP` vs `DHCP` updates keep flipping the winning profile back and forth, triggering `Profiler CoA` repeatedly.'
          ],
          resolution: [
            'Raise the `Workstation` profile `CF` margin (`MinCF=50` via `HTTP/AD/EAP` attributes), ensure `802.1X` AuthZ takes precedence over MAB Profiling CoA, or group both into one `Logical Profile` if AuthZ shouldn\'t change.'
          ]
        },
        {
          symptom:
            'New Xerox network printers stay `Unknown` even after `Device Sensor` delivers `MAC OUI` (`+10`) and `DHCP Hostname` (`+10`)',
          causes: [
            'The custom `Xerox-Printer` policy required `MinCF = 40` (`OUI + DHCP + SNMP/HTTP`), yet SNMP was disabled and the printer never sent HTTP traffic.'
          ],
          resolution: [
            'Inspect `Context Visibility -> Attributes` to see which signals the Xerox actually emits (`DHCP Option 55/60`, `LLDP`, `mDNS`), tune weights accurately (`DHCP Opt 60` + `Opt 55` + `OUI = 45`), or enable `DNS PTR` lookup.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does leaving an ISE Profiling Policy\'s `Minimum Certainty Factor` at `10` triggered solely by `MAC OUI` create severe security and misclassification risks?',
          a: 'A vendor `MAC OUI` is trivially spoofed in software (`ifconfig`/`ip link` or Windows NIC properties) and is frequently shared across completely different product lines (e.g., Dell/Realtek NICs used in both corporate laptops and facility kiosks). Requiring `MinCF >= 35–45` across multi-layer signals (`OUI + DHCP Option 55 + LLDP/HTTP`) prevents single-attribute spoofing.',
          difficulty: 'Senior'
        },
        {
          q: 'Explain how ISE calculates cumulative `Certainty Factor (CF)` across a Parent-Child profiling policy hierarchy (e.g., `Cisco-Device -> Cisco-IP-Phone -> Cisco-IP-Phone-8845`).',
          a: 'ISE evaluates child policies only after their parent policy meets its threshold, and sums matching condition weights downward along the inheritance chain. If `Cisco-Device` scores `+10`, `Cisco-IP-Phone` adds `+20`, and `8845` adds `+25`, the child achieves `Total CF = 55`, automatically overriding the shallower `CF = 30` parent match.',
          difficulty: 'Principal'
        },
        {
          q: 'What causes an ISE `CoA Storm` when an endpoint connects through a docking station or dual-stack NIC whose profiling attributes oscillate across two rules?',
          a: 'Whenever an endpoint\'s winning `EndPointPolicy` flips (or crosses into a different `Identity Group`), ISE Profiling sends a `CoA` to the switch so AuthZ re-evaluates. If a dock advertises `LLDP` intermittently or shares two equally weighted profiles (`CF=40` vs `CF=40`), every probe update toggles the winner and fires repeated `CoA-Reauth`/`Port-Bounce` cycles.',
          difficulty: 'Principal'
        },
        {
          q: 'How does ISE `Anomalous Behavior Detection (ABD)` distinguish a legitimate multi-function endpoint from an attacker spoofing a profiled device\'s MAC address?',
          a: '`ABD` establishes a baseline of correlated immutable/semi-immutable attributes (`OUI`, `DHCP Option 55`, `DHCP Class ID`, `OS family`). When an already-profiled `Axis-Camera` suddenly emits a contradictory `Microsoft Windows` `DHCP Option 55` or `HTTP User-Agent`, ISE sets `AnomalousBehavior = true`, letting a `Global Exception` trigger instant `ANC` quarantine.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Tune Multi-Attribute Certainty Factors & Test Anomalous Behavior Detection',
        objectives: [
          'Prevent OUI-only profile matches by raising `Minimum Certainty Factor` to `45`.',
          'Simulate a MAC spoof mismatch triggering `AnomalousBehavior = true`.'
        ],
        steps: [
          'Configure `CORP-Axis-Camera-Hardened` with `MinCF = 45` (`OUI +15`, `DHCP_Opt55 +20`, `LLDP/HTTP +30`).',
          'Test with an OUI-only frame (`Total CF = 15`) and confirm the device stays `Unknown` rather than matching `CORP-Axis-Camera-Hardened`.',
          'Send full camera TLVs (`CF = 65`) to match cleanly, then inject a conflicting Windows `DHCP Opt 55` packet on the same MAC and verify `ABD` flags the endpoint anomalous.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Asset Visibility & Certainty Factor Policies',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_asset_visibility.html'
        },
        {
          label: 'Cisco ISE 3.3 Administrator Guide — Profiler Policy Hierarchy & Anomalous Detection',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3.html'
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
  // 14. ise-endpoint-identity-groups-static
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    profMabSub,
    {
      id: 'ise-endpoint-identity-groups-static',
      title: 'ISE Endpoint Identity Groups: Static vs Dynamic Precedence, Custom Attributes, ERS API & Purge Policies',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Govern large endpoint inventories in Cisco ISE 3.4—resolving `Static Assignment` vs dynamic Profiler Identity Group precedence, replacing brittle MAC lists with `Endpoint Custom Attributes` and REST ERS automation, and tuning `Endpoint Purge Policies` to protect DB/licensing scale without wiping dormant OT spares.',
      tags: [
        'ISE 3.4',
        'Endpoint Identity Groups',
        'Static Assignment',
        'Endpoint Purge',
        'Custom Attributes',
        'ERS API',
        'Licensing',
        'Inventory'
      ],
      overview:
        'Every MAC address seen by Cisco ISE enters the PAN Endpoint database inside an **Endpoint Identity Group** (`Context Visibility > Endpoints`). Understanding the strict precedence between **Static Assignment** (manual/CSV/REST API placement that locks an endpoint out of automatic dynamic re-grouping) and **Dynamic Profiler Assignment**, modeling **Endpoint Custom Attributes** (`AssetTag`, `OwnerDept`, `ApprovedZone`) via CMDB/ERS automation, and engineering **Endpoint Purge Policies** (`Administration > Identity Management > Settings > Endpoint Purge`) are critical for scale. Without well-tuned Purge rules, randomized Wi-Fi MACs bloat the ISE database and consume Advantage/Premier telemetry resources; with overly aggressive Purge rules, dormant disaster-recovery hardware or seasonal OT equipment vanishes overnight.',
      keyConcepts: [
        {
          term: '`Static Assignment` Flag vs Dynamic Profiler Re-Grouping',
          detail:
            'When an endpoint is added manually, imported via CSV, or updated via ERS API with `staticGroupAssignment = true`, the ISE Profiler can still update its `EndPointPolicy` (profile name), YET **will NOT overwrite its `Identity Group`**! Conversely, unchecking `Static Assignment` lets Profiler move the endpoint dynamically across Identity Groups whenever its profile changes.'
        },
        {
          term: 'Using `EndPointPolicy` / `Logical Profile` vs `IdentityGroup` in AuthZ Rules',
          detail:
            'An ISE Authorization Rule can evaluate `IdentityGroup:Name` (`Static-Approved-Printers`) OR `EndPointPolicy` (`HP-Printer`) / `LogicalProfile`. Best practice reserves `Static Identity Groups` for explicitly approved/registered CMDB hardware (`MAB-Approved-OT`) and uses `Logical Profiles` for dynamic behavioral classification—avoiding confusion when Static Assignment overrides Profiler.'
        },
        {
          term: '`Endpoint Custom Attributes` + CMDB / ServiceNow ERS REST Automation',
          detail:
            'Instead of creating 80 separate `Static Identity Groups` (`Printers-Bldg1`, `Printers-Bldg2`, ...), define `Endpoint Custom Attributes` (`Administration > Identity Management > Settings > Endpoint Custom Attributes`: e.g., `SiteCode`, `DeviceCriticality`, `TicketExpiry`) and populate them via ISE OpenAPI/ERS API from ServiceNow/NetBox—referencing them cleanly inside AuthZ rules!'
        },
        {
          term: '`Endpoint Purge Policies` (`ElapsedDays` vs `InactivityDays`) & DB Bloat',
          detail:
            'ISE defaults (`GuestEndpoints` after `N` days, `Profiled` inactivity rules) must be tuned explicitly! `ElapsedDays` measures absolute time since creation (ideal for temporary `Guest` or `72h Emergency MAB`), whereas `InactivityDays` measures days since last authentication/probe update (ideal for purging stale randomized Wi-Fi MACs after `14–30` days without evicting active devices).'
        },
        {
          term: 'Dormant Spares, Seasonal Equipment & Endpoint Licensing Impact',
          detail:
            'ISE Licensing (`Essentials` / `Advantage` / `Premier`) meters **concurrent active sessions** (`MnT` active endpoints), NOT total stored MAC rows in the PAN endpoint DB—HOWEVER, storing 2+ million stale MAC rows in PAN Oracle/Postgres degrades GUI Context Visibility performance, slows replication/backups, and hits cluster endpoint DB limits (`~1M–2M` depending on deployment sizing).'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Clarify the crucial distinction between **Endpoint Identity Group** (single primary group container with an explicit `Static Assignment` lock bit) and **Endpoint Policy / Logical Profile** (dynamic profiler verdict). Show how combining CMDB-driven `Endpoint Custom Attributes` + `InactivityDays` Purge Policies keeps PAN DB sizes lean while protecting permanently registered OT/facility assets.',
        'Preconditions: Define a formal CMDB-to-ISE lifecycle workflow (onboarding ticket -> ERS API write with `staticGroupAssignment=true` + `AssetTag`), audit default `Endpoint Purge` rules (`Administration > Identity Management > Settings > Endpoint Purge`) before going live, and separate `Static-OT-Exempt` groups from aggressive `14-day` Guest/Random-MAC purges.',
        'Platform Limits: Depending on PAN/PSN VM persona sizing (`SNS-3615/3655/3695` / `37xx`), ISE supports roughly `500K` to `2M` stored endpoints in Context Visibility—beyond cluster sizing limits, PAN backups bloat, Context Visibility UI queries time out, and PSN profiler sync lags. Also note that each endpoint belongs to only ONE `Endpoint Identity Group` at a time (unlike AD where a user can belong to 50 groups!), making `Endpoint Custom Attributes` indispensable for multi-dimensional tagging.',
        'Operational Risk Warning: Applying an `InactivityDays > 30` Purge rule globally across ALL groups (`All Endpoints`) instead of scoping strictly to `GuestEndpoints` / `Unknown` / `Profiled-RandomMAC` silently purges statically whitelisted backup generators, seasonal HVAC controllers, or cold-standby medical carts—causing unexpected outages the next time those devices power up!',
        'Deterministic Rollback: Schedule automated daily/weekly CSV or REST API exports of all `Static-Assigned` Endpoint Identity Groups (`Static-OT-Approved`, `Static-Printers`) into Git/CMDB backups. If an overly broad Purge rule deletes static endpoints, re-import the backed-up CSV/ERS JSON immediately and adjust the Purge rule condition to exclude `Static Assignment == true`.'
      ],
      cliConfigs: [
        {
          title: 'ISE Endpoint Custom Attributes, Static Override & Scoped Purge Policy (Simulated)',
          platform: 'Cisco ISE 3.4 REST ERS / Policy Model',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
! 1) Endpoint Custom Attributes (Identity Management > Settings > Endpoint Custom Attributes):
!    - Attribute: CMDB_Zone (String)     | Example: "OT_CELL_4"
!    - Attribute: Asset_Owner (String)   | Example: "Facilities_Maint"
!    - Attribute: Bypass_Expiry (Date)   | Example: "2027-06-01"
!
! 2) Simulated ISE ERS REST API Payload (Static Identity Group + Custom Attribute):
!    POST https://ise-pan01.corp.example:9060/ers/config/endpoint
!    {
!      "ERSEndPoint": {
!        "mac": "00:1B:1B:44:88:10",
!        "groupId": "grp-static-ot-plc-uuid",
!        "staticGroupAssignment": true,
!        "customAttributes": { "CMDB_Zone": "OT_CELL_4", "Asset_Owner": "Plant_Eng" }
!      }
!    }
!
! 3) Safe Scoped Endpoint Purge Policies:
!    - Rule A (Purge_Random_Unknown):
!        IF (EndPointGroup == Unknown OR EndPointPolicy == Random-MAC)
!        AND (InactivityDays > 14) AND (StaticGroupAssignment == false) -> PURGE
!    - Rule B (Protect Static OT): NEVER match StaticGroupAssignment == true!`
        },
        {
          title: 'Verify Endpoint Static Flag, Purge History & Session Scale + Simulated Output',
          platform: 'Cisco ISE 3.4 Context Visibility / CLI',
          code: `! === ISE CLI & Context Visibility Audit ===
! show application status ise
! Operations > Reports > Reports > Endpoints and Users > Endpoint Purge History
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! Simulated ISE Endpoint Record (00:1B:1B:44:88:10):
!   Endpoint Identity Group: Static-OT-PLC
!   Static Group Assignment: TRUE (Locked — Profiler will NOT overwrite group!)
!   Profiler Verdict (EndPointPolicy): Siemens-S7-PLC (CF=70)
!   Custom Attributes: CMDB_Zone=OT_CELL_4, Asset_Owner=Plant_Eng
!
! Simulated Nightly Endpoint Purge Report (02:00 UTC):
!   Purge_Random_Unknown: Purged 4,812 stale Unknown/Random MACs (InactivityDays > 14)
!   Static-OT-PLC: 0 endpoints purged (Protected by StaticGroupAssignment == true)`
        }
      ],
      expected:
        'Simulated evidence: Endpoint `00:1B:1B:44:88:10` retains `Static-OT-PLC` (`Static Group Assignment: TRUE`) alongside `Siemens-S7-PLC` profiler telemetry and `CMDB_Zone=OT_CELL_4`, while nightly Purge removes `4,812` stale `Unknown/Random` MACs with `0` static OT deletions.',
      comparisonTable: {
        title: 'ISE Endpoint Grouping & Tagging Mechanisms Compared',
        headers: ['Mechanism', 'Cardinality per Endpoint', 'Dynamic vs Manual Control', 'Best Enterprise Use Case'],
        rows: [
          ['`Static Identity Group`', '1 group (`staticGroupAssignment=true`)', 'Admin / ERS API locked', 'CMDB-approved MAB assets exempt from purge'],
          ['`Dynamic Profiler Group`', '1 group (`staticGroupAssignment=false`)', 'Overwritten automatically by Profiler', 'Dynamic `Cisco-IP-Phone` / `Apple-iOS` workflows'],
          ['`EndPointPolicy` / `Logical Profile`', '1 active profile + multi-member Logical Profile', 'Profiler-driven independently of Static flag', 'Cleanly decouples hardware identity from Static Groups'],
          ['`Endpoint Custom Attributes`', 'Multiple key-value fields (`Site`, `Owner`)', 'Populated via ERS API / CSV / GUI', 'Replaces sprawling per-site static MAC group trees']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'An engineer fixes a misclassified printer by changing its Profiler Policy, yet the printer stays locked inside `Unknown` Identity Group in AuthZ logs',
          causes: [
            'The endpoint record had `Static Group Assignment` checked (`true`) inside `Context Visibility > Endpoints` from an earlier manual edit or import, blocking Profiler from moving its Identity Group.'
          ],
          resolution: [
            'Edit the endpoint in `Context Visibility -> Endpoints` (or bulk-update via ERS API) and uncheck `Static Group Assignment` so Profiler can re-group it automatically, OR update its Static Group explicitly.'
          ]
        },
        {
          symptom:
            'ISE Context Visibility grows past `900,000` endpoints and PAN backups slow down dramatically',
          causes: [
            'Default Endpoint Purge rules were disabled or omitted `InactivityDays` purging for `Profiled` / `Unknown` / `Random MAC` guest/BYOD endpoints.'
          ],
          resolution: [
            'Enable scoped `Endpoint Purge` rules filtering `StaticGroupAssignment == false` AND `InactivityDays > 14–30` for `Unknown`, `GuestEndpoints`, and randomized MAC groups, and verify purge execution in `Endpoint Purge History`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'When an endpoint is both matched dynamically by an ISE Profiler Policy (`HP-Printer`) and placed manually into a `Static Assignment` Identity Group (`Approved-Kiosks`), which group wins during AuthZ evaluation?',
          a: 'With `staticGroupAssignment = true` enabled on the endpoint record, the Static Identity Group (`Approved-Kiosks`) wins unconditionally and Profiler is blocked from reassigning its Identity Group—though Profiler still updates the separate `EndPointPolicy` (`HP-Printer`) attribute. AuthZ rules matching `IdentityGroup` see `Approved-Kiosks`, while rules matching `EndPointPolicy` see `HP-Printer`.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can neglecting ISE `Endpoint Purge Policies` exhaust PAN/MnT database limits and Endpoint/Advantage licensing capacity within months on a busy guest/BYOD campus?',
          a: 'While ISE licenses primarily meter *concurrent active* sessions in MnT rather than dormant PAN DB rows, accumulating hundreds of thousands of one-time guest and randomized-MAC phones (`iOS/Android`) bloats the PAN endpoint database—slowing Context Visibility queries, bloating PAN/PSN replication and backups, and risking hard cluster endpoint DB caps (`500K–2M`) that prevent new legitimate endpoints from onboarding.',
          difficulty: 'Senior'
        },
        {
          q: 'What unintended outage occurs if an aggressive `Inactivity Days` purge rule cleans up seasonal OT devices, conference displays, or disaster-recovery spares?',
          a: 'If a purge rule checks `InactivityDays > 30` without excluding `StaticGroupAssignment == true` or approved `OT/Medical` groups, cold-standby DR switches, seasonal HVAC/plant equipment, or rarely powered biomedical devices are deleted from ISE. When powered on during an emergency, they fail MAB AuthZ completely until re-registered.',
          difficulty: 'Senior'
        },
        {
          q: 'How do `Endpoint Custom Attributes` combined with ERS REST API automation replace sprawling lists of static MAC groups?',
          a: 'Because each ISE endpoint can belong to only ONE `Identity Group`, teams without Custom Attributes create dozens of combinatoric groups (`Printers-Bldg1-Finance`, `Printers-Bldg2-HR`). Defining Custom Attributes (`SiteCode`, `Department`, `CMDB_Status`) populated via ERS API from ServiceNow/NetBox keeps one clean Identity Group while letting AuthZ rules match any combination dynamically.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Test Static Assignment Precedence, Custom Attributes & Safe Purge Scoping',
        objectives: [
          'Demonstrate how `Static Group Assignment` locks `IdentityGroup` while `EndPointPolicy` still updates.',
          'Validate Purge rule scoping that removes stale `Unknown` MACs while sparing `Static` assets.'
        ],
        steps: [
          'Assign a test endpoint statically to `Static-OT-PLC` (`staticGroupAssignment = true`) with custom attribute `CMDB_Zone=OT_CELL_4`.',
          'Send `HP Printer` DHCP/LLDP telemetry and observe `EndPointPolicy` changes to `HP-Printer` while `IdentityGroup` remains locked to `Static-OT-PLC`.',
          'Verify an `Endpoint Purge` rule matching `InactivityDays > 14` AND `StaticGroupAssignment == false` preserves `Static-OT-PLC` while cleaning stale `Unknown` records.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Asset Visibility & Endpoint Identity Management',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_asset_visibility.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Basic Setup & Endpoint Purge',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_basic_setup.html'
        },
        {
          label: 'Cisco ISE Licensing Guide',
          url: 'https://www.cisco.com/c/en/us/products/collateral/security/identity-services-engine/ise-licensing-guide-og.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 15. ise-mab-hardening-anti-spoofing-limits
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    profMabSub,
    {
      id: 'ise-mab-hardening-anti-spoofing-limits',
      title: 'Hardening MAB Against MAC Spoofing: Location Binding, Host-Mode Isolation, Port-Security & SISF/ABD',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Contain MAB\'s inherent lack of cryptography—combining ISE switch-location (`NAS-Port-ID` / Location Group) binding, Catalyst `host-mode` boundaries (`single-host` vs `multi-domain` vs `multi-auth`), aging-safe `port-security`, `SISF`/`DAI`/`IPSG`, and ISE `Anomalous Behavior` auto-quarantine.',
      tags: [
        'ISE 3.4',
        'MAB Hardening',
        'MAC Spoofing',
        'Host-Mode',
        'Port-Security',
        'SISF',
        'DAI',
        'IPSG'
      ],
      overview:
        'MAC Authentication Bypass (`MAB`) offers zero cryptographic identity: any device sending a single Ethernet frame with a cloned source MAC satisfies `MAB` at Layer 2. While headless printers, badge controllers, and industrial sensors leave enterprises no choice except MAB, leaving MAB unhardened turns every wall jack in an open lobby or conference room into a free corporate VLAN bridge. A Principal NAC architecture treats MAB purely as **port-admission discovery** bounded by five compensating controls: (1) NAD/Location/Port binding in ISE AuthZ rules; (2) strict IOS-XE `host-mode` (`single-host` or `multi-domain`, NEVER unguarded `multi-host`!); (3) `port-security` with deterministic aging; (4) `SISF` + `DAI` + `IPSG` anti-IP-spoof; and (5) strict micro-segmented `dACL`/`SGT` + `ABD` anomaly quarantine.',
      keyConcepts: [
        {
          term: 'ISE `Switch Location` & `NAS-IP-Address` / `NAS-Port-ID` Binding',
          detail:
            'Do not let a lobby wall jack accept a datacenter UPS MAC! Scope MAB Authorization rules with `Device:Location == Building1-IDF` or `RADIUS:NAS-IP-Address` + `Calling-Station-ID` / `Endpoint Custom Attribute (AssignedSwitch)` so an authorized OT/printer MAC plugged into an unauthorized floor or conference room drops immediately into `DenyAccess`.'
        },
        {
          term: 'IOS-XE `host-mode`: `single-host` vs `multi-domain` vs `multi-auth` vs `multi-host`',
          detail:
            '`multi-host` is an anti-pattern: once ONE device authenticates via MAB, EVERY subsequent MAC plugged into a cheap mini-hub on that port rides free without authenticating! Use `single-host` (`1` MAC max, ideal for cameras/printers), `multi-domain` (`1` Voice + `1` Data MAC max, ideal for Phone+PC), or `multi-auth` (`N` individually authenticated MACs, e.g. Phone+Printer+PC, each requiring its own RADIUS auth).'
        },
        {
          term: '`switchport port-security` (`violation restrict` + `aging`) vs Sticky Traps',
          detail:
            'Pairing MAB with `switchport port-security maximum 1` + `violation restrict` prevents an attacker from plugging an unauthorized hub or dual-homing a laptop alongside a live device. Avoid permanent non-aging `mac-address sticky` unless NetOps owns port swaps—otherwise replacing a dead printer trips `err-disabled` until an admin clears sticky config! Pair `aging time 60 type inactivity` for balanced hygiene.'
        },
        {
          term: '`SISF` (`device-tracking`) + `DAI` + `IPSG` + `DHCP Snooping` Layer 2/3 Binding',
          detail:
            'Even if an attacker unplugs a camera and spoofs its MAC, Catalyst `ip dhcp snooping` + `ip arp inspection` + `ip verify source` (`SISF`) enforce IP-to-MAC-to-Port bindings, blocking ARP poisoning and unauthorized static IP hijacking on the MAB VLAN.'
        },
        {
          term: 'ISE `Anomalous Behavior Detection (ABD)` + Least-Privilege `dACL`/`SGT`',
          detail:
            'If a spoofed laptop boots behind a cloned printer MAC, its OS immediately leaks conflicting `DHCP Option 55`, `HTTP User-Agent`, or `LLDP` frames into `Device Sensor`—tripping ISE `ABD` to fire an instant `ANC Quarantine` `CoA`. Simultaneously, strict `dACL`/`SGACL` limits the port strictly to the printer/NVR server (`TCP 9100`/`554`), blocking all RFC 1918 lateral movement.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Acknowledge upfront that MAB is **not authentication**—it is unauthenticated L2 identification. Defend a 5-layer containment model (`Location/Port Binding` + `single-host/multi-domain` + `aging port-security restrict` + `SISF/DAI/IPSG` + `dACL/SGT + ABD`) so an attacker cloning a MAC gains zero lateral reachability and gets evicted the instant OS telemetry diverges.',
        'Preconditions: Inventory daisy-chained Phone+Printer vs dedicated single-device ports before enforcing `single-host` vs `multi-domain` / `multi-auth`, verify `ip dhcp snooping trust` on all uplinks before enabling `DAI` / `IPSG`, and baseline `Device Sensor` attributes so `ABD` does not false-positive on valid firmware updates.',
        'Platform Limits: Combining `switchport port-security` with IBNS 2.0 on Catalyst 9000 requires IOS-XE validation per port mode—specifically, `port-security` is supported cleanly in `single-host` / `multi-auth` on access ports when configured with `violation restrict` (avoid `shutdown` on conference rooms!), while `multi-host` must never be combined with zero-trust segmentation. Note also `SISF` (`device-tracking`) table limits (~`4K–32K` bindings across stack depending on C9200/C9300 SKU).',
        'Operational Risk Warning: Enabling `switchport port-security mac-address sticky` (without `aging`) OR `violation shutdown` across 2,000 desk/printer ports turns routine facility printer moves into massive `err-disabled` helpdesk outages! Similarly, enabling `ip arp inspection` (`DAI`) on a VLAN containing static-IP IoT controllers without `arp access-list` / `SISF` static bindings drops 100% of static-IP ARP traffic immediately!',
        'Deterministic Rollback: Keep `port-security` violations set to `restrict` (drops offending rogue MACs with syslog alert while keeping the legitimate port operational, rather than `shutdown`), and stage `DAI`/`IPSG` behind `ip dhcp snooping` verification first. To revert an unexpected MAB location-binding denial, temporarily widen the ISE AuthZ Location condition to the site level while correcting the endpoint\'s `AssignedSite` custom attribute.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 5-Layer Hardened MAB Port + ISE Location AuthZ (Simulated)',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
! Global L2 Anti-Spoofing Guardrails (Snooping + DAI + SISF)
ip dhcp snooping vlan 120
ip dhcp snooping
ip arp inspection vlan 120
device-tracking policy DT_MAB_HARDENED
 security-level glean
 limit address-count 2
 tracking enable
!
interface GigabitEthernet1/0/20
 description HARDENED-MAB-PRINTER-BLDG1
 switchport access vlan 120
 switchport mode access
 access-session host-mode single-host
 access-session port-control auto
 access-session closed
 mab
 switchport port-security
 switchport port-security maximum 1
 switchport port-security aging time 60
 switchport port-security aging type inactivity
 switchport port-security violation restrict
 ip dhcp snooping limit rate 15
 ip verify source
 device-tracking attach-policy DT_MAB_HARDENED
 service-policy type control subscriber PM_MAB_HARDENED
!
! === ISE 3.4 AuthZ Rule (Location + Profile + Anti-Anomaly) ===
! IF (Endpoint:AnomalousBehavior != true)
! AND (Device:Location == Campus#Bldg1)
! AND (EndPointPolicy == HP-JetDirect-Printer)
! AND (Endpoint:AssignedSite == Bldg1)
! THEN -> AuthZ Profile: AP_PRINTER_BLDG1_DACL (Permit Print Server 10.200.20.10:9100 ONLY!)`
        },
        {
          title: 'Verify Host-Mode, Port-Security, SISF & Violation Counters + Simulated Output',
          platform: 'Cisco IOS-XE 17.15',
          code: `show access-session interface GigabitEthernet1/0/20 details
show port-security interface GigabitEthernet1/0/20
show device-tracking database interface GigabitEthernet1/0/20
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-BLDG1-IDF1# show port-security interface GigabitEthernet1/0/20
!   Port Security              : Enabled
!   Port Status                : Secure-up
!   Violation Mode             : Restrict
!   Aging Time                 : 60 mins (Inactivity)
!   Maximum MAC Addresses      : 1
!   Total MAC Addresses        : 1 (0011.2233.4455)
!   Security Violation Count   : 2   <-- Rogue mini-hub second MAC dropped cleanly!
!
! C9300-BLDG1-IDF1# show access-session interface GigabitEthernet1/0/20 details
!   Oper host mode: single-host | Method: mab | Status: Authz Success
!   ACS ACL: xACSACLx-IP-PRINTER_9100_ONLY-77c210b4`
        }
      ],
      expected:
        'Simulated evidence: `show port-security` confirms `Violation Mode: Restrict` with `Maximum MAC Addresses: 1` blocked a second rogue MAC (`Security Violation Count: 2`) while keeping `single-host` MAB operational under `xACSACLx-IP-PRINTER_9100_ONLY`.',
      comparisonTable: {
        title: 'IOS-XE IBNS 2.0 `host-mode` & Anti-Spoofing Controls Compared',
        headers: ['Host Mode / Control', 'Max Authenticated MACs', 'Security Boundary', 'Correct Enterprise Fit'],
        rows: [
          ['`single-host`', '1 MAC total on port', 'Strictest (blocks hubs/daisy-chains)', 'Dedicated IP cameras, printers, badge controllers'],
          ['`multi-domain`', '1 Voice MAC + 1 Data MAC', 'Isolates Phone (CDP/LLDP) from PC', 'Desk drops serving IP Phone + single workstation'],
          ['`multi-auth`', 'Multiple MACs, EACH individually authed', 'No free piggybacking; scales per port', 'Phone + PC + secondary IoT on one drop'],
          ['`multi-host`', '1 authed MAC unlocks ALL MACs', 'INSECURE (first MAC opens floodgate)', 'Avoid in zero-trust campuses; legacy emergency only'],
          ['`port-security` + `restrict`', 'Enforces L2 MAC cap + aging', 'Drops 2nd MAC without err-disabling port', 'Prevents silent rogue hub bypasses on MAB drops']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Facilities swaps a dead printer on `Gi1/0/20`, and the brand-new printer cannot get an IP or reach ISE for 60 minutes',
          causes: [
            '`switchport port-security` held the dead printer\'s MAC inside its `60-minute` inactivity aging timer (`maximum 1`), causing `violation restrict` to drop frames from the replacement printer\'s new MAC.'
          ],
          resolution: [
            'Run `clear port-security dynamic interface Gi1/0/20` (or bounce the port cleanly), and confirm `sticky` is NOT permanently hardcoded on facility-replaceable MAB ports.'
          ]
        },
        {
          symptom:
            'A valid printer connected behind a Cisco IP phone (`multi-domain` port) fails to authenticate after the PC was swapped for a printer',
          causes: [
            'In `multi-domain` mode, only 1 Data MAC is allowed. If the previous PC\'s Data session did not age out or clear via link-down (hidden behind the phone\'s integrated switch!), the new Data MAC gets rejected as a domain violation.'
          ],
          resolution: [
            'Inspect `show access-session interface <if>` to see the stale Data MAC behind the phone; configure `multi-auth` or tune `mac-move` / `inactivity` timers appropriately for behind-phone swaps.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does binding `NAS-IP-Address` / `NAS-Port-ID` (or Switch Location Group) inside an ISE MAB Authorization rule limit the blast radius of MAC spoofing across buildings?',
          a: 'Without location/NAD binding, an attacker who reads a printer\'s MAC label in Warehouse B can spoof that MAC from a conference room jack in HQ and inherit Warehouse B\'s MAB Authorization Profile. Binding `Device:Location` or `Endpoint:AssignedSite` inside the AuthZ rule forces the MAC to authenticate ONLY from its designated closet/switch.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare `authentication host-mode single-host` vs `multi-domain` vs `multi-auth` on a Catalyst 9300 port serving an IP phone and a printer or unmanaged hub.',
          a: '`single-host` permits strictly 1 MAC total—breaking a phone+PC drop; `multi-domain` permits strictly 1 Voice-domain MAC plus 1 Data-domain MAC (ideal for Phone+PC, yet blocks 2 Data devices behind a hub); `multi-auth` requires EVERY individual MAC on the port to authenticate separately against ISE—securing Phone+PC+Printer while blocking unauthenticated piggybacking unlike `multi-host`.',
          difficulty: 'Senior'
        },
        {
          q: 'What operational maintenance trap occurs when engineers configure `switchport port-security mac-address sticky` without aging on MAB facility/printer ports?',
          a: '`sticky` writes the first learned MAC permanently into the switch config; when facilities swaps a broken printer or desk phone without alerting NetOps, the replacement MAC violates `maximum 1`, tripping `err-disabled` (`shutdown`) or dropping traffic (`restrict`) until an engineer logs in to erase the old sticky MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'How does pairing Catalyst `SISF` (`device-tracking`), `DAI`, and `IPSG` with ISE `Anomalous Behavior Detection` block lateral pivoting even if an attacker clones a valid printer MAC?',
          a: '`SISF + DAI + IPSG` bind the cloned MAC strictly to its authorized DHCP IP and block ARP spoofing or static-IP impersonation on the VLAN. Simultaneously, the attacker\'s OS leaks Windows/Linux `DHCP Option 55` or `HTTP User-Agent` mismatches via `Device Sensor`, causing ISE `ABD` to fire `ANC Quarantine` `CoA` while strict `dACL` blocks RFC 1918 lateral hops.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Harden MAB Access Port with `single-host`, Aging `port-security` & Location Binding',
        objectives: [
          'Verify `violation restrict` drops unauthorized second MACs without shutting down the port.',
          'Validate ISE AuthZ rejection when a MAB MAC moves to an unauthorized switch location.'
        ],
        steps: [
          'Configure `Gi1/0/20` with `single-host`, `port-security maximum 1`, `aging time 60 type inactivity`, and `violation restrict`.',
          'Connect two MACs behind a test mini-hub and verify `show port-security interface Gi1/0/20` increments `Security Violation Count` while keeping the primary MAC online.',
          'Add `Device:Location == Campus#Bldg1` to the printer AuthZ rule in ISE, move the MAC to a simulated `Bldg2` switch, and verify fallback to `DenyAccess`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Security Configuration Guide — IEEE 802.1X & Host-Mode Controls',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Asset Visibility & Anomalous Behavior',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_asset_visibility.html'
        },
        {
          label: 'Cisco ISE 3.3 Administrator Guide — Secure Wired Access',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 16. ise-randomized-mac-apple-android-win
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    profMabSub,
    {
      id: 'ise-randomized-mac-apple-android-win',
      title: 'Randomized MAC Addresses in Cisco ISE 3.4: iOS/macOS/Android/Windows LAA Detection, Guest Caching & EAP-TLS',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Prevent BYOD portal loops, Guest MAC Caching amnesia, and PAN DB bloat caused by Apple iOS/macOS (`Fixed` vs `Rotating`), Android 10+, and Windows 11 MAC randomization—leveraging LAA bit math, ISE `isRandomMAC` detection, MDM Wi-Fi profiles, and short-TTL Purge policies.',
      tags: [
        'ISE 3.4',
        'Randomized MAC',
        'LAA Bit',
        'iOS',
        'macOS',
        'Android',
        'Guest Portal',
        'BYOD'
      ],
      overview:
        'Modern client operating systems—Apple iOS 14–18+ and macOS Sequoia (`Private Wi-Fi Address` with `Off`, `Fixed`, and `Rotating` modes!), Android 10–15+, and Windows 11 (`Random Hardware Addresses`)—default to generating **Locally Administered Addresses (LAAs)** per SSID or on a periodic rotation schedule (`24h`–`14d`). Any NAC workflow that assumes `Calling-Station-ID` (the client MAC) is an immutable hardware fingerprint—such as **Guest MAC Caching**, **ISE BYOD Portal Device Registration**, **Static MAC Whitelisting**, or **MAC-bound ANC Quarantine**—breaks repeatedly. Cisco ISE 3.3/3.4 natively flags randomized MACs via the IEEE LAA bit, enabling targeted policy redirects, short-TTL purges, and clean migration to identity-anchored `EAP-TLS` / `TEAP`.',
      keyConcepts: [
        {
          term: 'IEEE 802.3 LAA Bit Math (`x2`, `x6`, `xA`, `xE` Second Hex Digit)',
          detail:
            'In the first octet of a MAC address (`b7 b6 ... b1 b0`), bit `b0` (`0x01`) is Unicast (`0`) vs Multicast (`1`), while bit `b1` (`0x02`) is **UAA (`0`, burned-in OUI)** vs **LAA (`1`, locally administered/randomized)**! Therefore, ANY unicast MAC whose second hex character is **`2`, `6`, `A`, or `E`** (e.g., `DA:19:...`, `02:44:...`, `96:81:...`) is mathematically an LAA (`(octet0 & 0x02) == 2`).'
        },
        {
          term: 'Apple iOS 18 / macOS Sequoia `Off` vs `Fixed` vs `Rotating` Modes',
          detail:
            'iOS 18 / macOS Sequoia replaced simple on/off Private Wi-Fi Address with three behaviors: `Off` (real hardware MAC), `Fixed` (stable per-SSID LAA), and **`Rotating`** (rotates to a brand-new LAA every ~2 weeks or after disconnect—specifically triggered on Open/PSK Guest SSIDs!). Under `Rotating`, even 30-day Guest MAC Caching breaks mid-month.'
        },
        {
          term: 'Why `Guest MAC Caching`, `BYOD My Devices`, and `MAC-ANC` Fail Under Randomization',
          detail:
            'Guest Sponsored/Hotspot portals register the client\'s current MAC into `GuestEndpoints` so returning visitors bypass the Captive Portal for 7–30 days. The moment iOS/Android rotates its LAA MAC, ISE sees an unrecognized MAC (`Unknown`), forces the user back through Captive Portal login, and leaves orphaned stale MACs consuming `GuestEndpoints` DB space (while evading MAC-bound `ANC` quarantine!).'
        },
        {
          term: 'ISE Native `isRandomMAC` Detection & `Random MAC` Profiling/AuthZ Hooks',
          detail:
            'Cisco ISE 3.x inspects bit-1 of the first MAC octet automatically (`EndPoint:isRandomMAC == true` / `Random MAC` badge in Context Visibility). Architects can route randomized MACs on corporate onboarding portals to an informative instruction page ("Disable Private Wi-Fi Address for BYOD registration") OR enforce reduced Guest session TTLs while preventing LAA MACs from ever matching `Static MAB` rules.'
        },
        {
          term: 'Defeating Randomization Cleanly: `MDM Wi-Fi Profiles` + `EAP-TLS`/`TEAP`',
          detail:
            'Managed corporate devices (`Intune`/`Jamf`) receive an MDM Wi-Fi payload explicitly setting `DisableAssociationMACRandomization = true` (`Apple`) / `RandomizedMAC = Disabled` (`Windows/Android`). Even better, **`EAP-TLS`** authenticates the immutable X.509 certificate `SAN` rather than the MAC—meaning an iPhone with `EAP-TLS` keeps working seamlessly even if a user manually toggles Private Address back ON!'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Explain the LAA bit math (`second hex nibble in {2,6,A,E}`) clearly and contrast how `EAP-TLS` decouples identity from L2 MACs while `MAB` and `Guest MAC Caching` remain tightly coupled to MAC persistence. Highlight Apple\'s `Fixed` vs `Rotating` Private Address model and why `Guest` SSIDs should accept randomization gracefully with short Purge windows while `Corporate` SSIDs rely on `MDM` + `EAP-TLS`.',
        'Preconditions: Push `DisableAssociationMACRandomization` inside corporate MDM Wi-Fi payloads for `EAP-TLS` / `BYOD` SSIDs, verify ISE `Endpoint Purge` includes a dedicated short-TTL (`7–14 days`) rule for `isRandomMAC == true` endpoints, and test iOS 18 / Android 14+ behavior on both Open/OWE Guest and WPA3-Enterprise SSIDs before finalizing MAC Caching lifetimes.',
        'Platform Limits: Note a subtle edge case: a small fraction of legitimate virtualized NICs, Hyper-V/Docker interfaces, and custom locally-administered enterprise MACs ALSO set the LAA bit (`x2/x6/xA/xE`)! Never drop `isRandomMAC == true` blindly on wired server/hypervisor ports—scope random-MAC blocks strictly to wireless Guest/BYOD/MAB corporate rules rather than `EAP-TLS` or virtualization trunks.',
        'Operational Risk Warning: Allowing `Randomized MAC` endpoints to sit unpurged inside `GuestEndpoints` or `RegisteredDevices` across a large hospital, university, or retail venue generates tens of thousands of dead MAC records per month—bloating PAN DB replication and hitting per-user `Max Devices` limits (`e.g., 5 devices per BYOD user`) so employees get locked out of registering a new laptop after iOS rotates their phone MAC three times!',
        'Deterministic Rollback: Keep `isRandomMAC` instructional portals or Guest TTL reductions isolated to dedicated Wireless `Guest`/`BYOD` Policy Sets. If legitimate `VM` or `Docker` MACs on wired ports trigger false random-MAC denials, immediately restrict the `isRandomMAC` AuthZ condition strictly to `Wireless_802.1X` / `Wireless_MAB` (`RADIUS:NAS-Port-Type == Wireless - IEEE 802.11`).'
      ],
      cliConfigs: [
        {
          title: 'ISE Random-MAC AuthZ Guardrails, BYOD Max-Device Protection & Purge Model (Simulated)',
          platform: 'Cisco ISE 3.4 Policy & Profiler Model',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
! 1) Wireless_BYOD Policy Set — Warn Users Before Consuming Max-Devices Quota:
!    Rule: Block_RandomMAC_BYOD_Registration
!    Condition: RADIUS:NAS-Port-Type == Wireless - IEEE 802.11
!               AND Endpoint:isRandomMAC EQUALS true
!               AND Session:PostureStatus != Compliant
!    AuthZ Profile: BYOD_DISABLE_PRIVATE_MAC_PORTAL (Instructions to set Private Wi-Fi -> Fixed/Off)
!
! 2) Wireless_Guest Policy Set — Accept Random MACs Gracefully with Short TTL:
!    Rule: Guest_Short_Cache_RandomMAC
!    Condition: Endpoint:isRandomMAC EQUALS true AND IdentityGroup == GuestEndpoints
!    AuthZ Profile: GUEST_INTERNET_ONLY (Session-Timeout=14400 / 4h; No MAC Cache > 24h)
!
! 3) Endpoint Purge Rule (Prevents PAN DB Bloat & BYOD Quota Exhaustion):
!    Rule: Purge_Stale_RandomMACs_7d
!    Condition: Endpoint:isRandomMAC EQUALS true AND InactivityDays GREATER_THAN 7
!               AND StaticGroupAssignment == false
!    Action: PURGE`
        },
        {
          title: 'Verify LAA Bit Detection & C9800/ISE Random MAC Telemetry + Simulated Output',
          platform: 'Cisco IOS-XE WLC / ISE 3.4 Live Logs',
          code: `show wireless client mac-address da19.44aa.8821 detail
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9800-WLC-01# show wireless client mac-address da19.44aa.8821 detail
!   Client MAC Address: da19.44aa.8821  (First octet 0xDA = 1101_1010 -> Bit 1 = 1 -> LAA!)
!   SSID: CORP-BYOD | Policy State: Run | Auth: EAP-TLS (SAN: jdoe@corp.example)
!
! Simulated ISE Context Visibility / Live Log:
!   Endpoint MAC: DA:19:44:AA:88:21 | Random MAC: TRUE | OUI: Unknown (Randomized)
!   Case 1 (Corporate EAP-TLS): Auth Succeeded via X.509 SAN 'jdoe@corp.example' (Mac Ignored!)
!   Case 2 (Guest/BYOD Portal): Matched 'Block_RandomMAC_BYOD_Registration' -> Portal Prompt`
        }
      ],
      expected:
        'Simulated evidence: First octet `0xDA` (`b1 = 1`, second hex nibble `A`) flags `Random MAC: TRUE` in ISE Context Visibility; `EAP-TLS` authenticates seamlessly via X.509 `SAN`, while un-onboarded BYOD registration traps rotating LAAs before exhausting user device quotas.',
      comparisonTable: {
        title: 'OS MAC Randomization Behavior & Cisco ISE Survival Strategy',
        headers: ['OS / Mode', 'MAC Behavior', 'Breaks What in ISE?', 'Architect Mitigation'],
        rows: [
          ['iOS 18 / macOS Sequoia (`Fixed`)', 'Single LAA per SSID', 'MAB allowlists if MAC copied from label', 'Use `EAP-TLS` + MDM `DisableAssociationMACRandomization`'],
          ['iOS 18 / macOS Sequoia (`Rotating`)', 'New LAA every ~2 weeks / open SSID', 'Guest MAC Caching & BYOD `Max Devices` quota', 'Short Guest TTL + `7-day` Random-MAC Purge + `isRandomMAC` prompt'],
          ['Android 10–15+ (`Per-SSID`)', 'Random LAA per SSID (non-persistent in open)', 'Guest Portal persistence & MAC-bound `ANC`', 'Enforce `EAP-TLS` via MDM; use AD account disable over MAC-ANC'],
          ['Windows 11 (`Random Hardware`)', 'Random per SSID or daily on Open Wi-Fi', 'Legacy PEAP/MAB device tracking if un-MDM\'d', 'Push Intune Wi-Fi payload disabling randomization + `TEAP`/`EAP-TLS`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Employees hit `Maximum Registered Devices (5/5) Exceeded` on the ISE BYOD Portal even though they only own one iPhone and one iPad',
          causes: [
            'Users connected to the `BYOD` SSID with iOS `Rotating` Private Wi-Fi Address enabled, creating 5 different LAA MAC entries tied to their AD username in `RegisteredDevices` without purging.'
          ],
          resolution: [
            'Enable `isRandomMAC == true` detection on the BYOD Portal AuthZ rule to redirect users with clear instructions to switch Private Address to `Off`/`Fixed` (or disable via MDM), and schedule a `7-day` Purge on un-enrolled/inactive LAA endpoints.'
          ]
        },
        {
          symptom:
            'Hyper-V/Docker Linux servers on wired Catalyst ports suddenly get trapped in a `Random-MAC` block rule',
          causes: [
            'Virtual vNICs (`02:...`, `06:...`, `DA:...`) legitimately use Locally Administered Addresses (`LAA bit = 1`), and the `isRandomMAC` blocking rule lacked a `Wireless - IEEE 802.11` condition.'
          ],
          resolution: [
            'Scope `isRandomMAC` portal warnings/restrictions strictly to `Wireless` Guest/BYOD Policy Sets, never applying LAA rejection globally across wired servers or `EAP-TLS`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How can Cisco ISE and Catalyst 9800/9300 identify a `Locally Administered (Randomized) MAC` address mathematically from the first octet in hex?',
          a: 'Inspect the second-least-significant bit (`bit 1`, value `0x02`) of the first MAC octet (`U/L` bit). When `U/L = 1` on a unicast MAC (`bit 0 = 0`), the MAC is locally administered rather than vendor-burned OUI—meaning any unicast MAC whose second hex digit is **`2`, `6`, `A`, or `E`** (such as `DA:19:...` or `02:44:...`) is flagged automatically as an LAA / randomized MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Why do iOS/macOS `Rotating` Private Wi-Fi Addresses (`Fixed` vs `Rotating` mode) break both ISE Guest MAC Caching and BYOD portal persistence?',
          a: '`Fixed` mode holds one LAA per SSID across reconnects, whereas `Rotating` mode (default on Open/Guest SSIDs in iOS 18+/macOS Sequoia) generates a brand-new random MAC periodically (~every 2 weeks). Every MAC rotation erases Guest MAC Cache hits—forcing captive-portal re-login—and registers duplicate device entries under a user\'s BYOD `Max Devices` quota.',
          difficulty: 'Principal'
        },
        {
          q: 'How does deploying `EAP-TLS` / `TEAP` via MDM (`Intune`/`Jamf`) eliminate MAC randomization failures completely, even if a user toggles Private Address back on?',
          a: 'MDM Wi-Fi profiles explicitly pass `DisableAssociationMACRandomization = true` to suppress randomization on the corporate SSID; furthermore, even if a user overrides the OS toggle manually, `EAP-TLS` / `TEAP` authorizes identity strictly from the X.509 certificate `SAN` + AD/MDM compliance rather than `Calling-Station-ID` (the MAC address).',
          difficulty: 'Senior'
        },
        {
          q: 'Why should ISE administrators pair `Random MAC` detection with a short-TTL `Endpoint Purge Policy` (e.g., 7–14 days) on Guest/Open SSIDs?',
          a: 'Because rotating randomized MACs never authenticate twice after their rotation interval expires, leaving them unpurged accumulates hundreds of thousands of permanent orphan MAC rows in the PAN database—slowing backups, Context Visibility searches, and exhausting `BYOD` per-user registration limits. A scoped `7–14 day` `InactivityDays` purge targeting `isRandomMAC == true` keeps the DB lean.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Detect LAA Randomized MACs & Enforce Scoped Wireless Random-MAC Governance',
        objectives: [
          'Decode LAA MACs (`x2/x6/xA/xE`) and verify ISE `isRandomMAC` flag behavior.',
          'Keep `EAP-TLS` functional under LAA while guarding BYOD device quotas.'
        ],
        steps: [
          'Test an `EAP-TLS` wireless client using an LAA MAC (`DA:19:44:AA:88:21`) and confirm `AuthZ` succeeds via certificate `SAN` without relying on OUI.',
          'Connect a test client to a `BYOD` / `Guest` Policy Set using an LAA MAC and observe `Block_RandomMAC_BYOD_Registration` trigger instructional portal redirect.',
          'Verify `Purge_Stale_RandomMACs_7d` targets `isRandomMAC == true` with `StaticGroupAssignment == false` so wired Hyper-V/static devices remain untouched.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Guest & Secure WiFi (Randomized MAC Handling)',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_guest.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Bring Your Own Device (BYOD)',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_byod.html'
        },
        {
          label: 'Cisco ISE 3.4 Release Notes — Asset Visibility & Random MAC Features',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/release_notes/b_ise_34_RN.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 17. ise-passive-id-wmi-ad-agent-syslog
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    profMabSub,
    {
      id: 'ise-passive-id-wmi-ad-agent-syslog',
      title: 'Cisco ISE PassiveID Architecture: AD Agent vs WMI Polling, Syslog Parsers, Endpoint Probe & pxGrid 2.0',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Deliver user-to-IP firewall visibility without deploying 802.1X everywhere—engineering Cisco ISE 3.4 `PassiveID` (`AD Agent` vs `WMI` post-KB5004442 DCOM hardening vs `Syslog` vs `Endpoint Probe` stale-IP verification) feeding NGFWs and SNA over `pxGrid 2.0`.',
      tags: [
        'ISE 3.4',
        'PassiveID',
        'AD Agent',
        'WMI',
        'Syslog',
        'pxGrid 2.0',
        'EasyConnect',
        'Stale IP'
      ],
      overview:
        'Many enterprises require user-aware firewalling (`Firepower`/`FTD`, `Palo Alto`, `Stealthwatch/SNA`) across legacy switches, VDI environments, or phased brownfield sites months before full `802.1X` deployment finishes. **Cisco ISE PassiveID** (`Work Centers > PassiveID`) harvests real-time Windows logon and Kerberos events (`4624`, `4768`, `4769`, `4770`) alongside VPN/DHCP/Wi-Fi `Syslog` feeds to construct an authoritative live `IP-to-User-to-AD-Group` table—publishing context over **`pxGrid 2.0`** or driving ISE **`EasyConnect`** policies. Choosing between `WMI` polling, `AD Agent`, and `Syslog` while eliminating stale DHCP IP-to-user drift is the crux of PassiveID engineering.',
      keyConcepts: [
        {
          term: '`AD Agent` vs Agentless `WMI` Polling (DCOM `KB5004442` Impact)',
          detail:
            'Agentless `WMI` polls Windows Domain Controllers over `TCP/135` + dynamic RPC ports (`49152–65535`)—simple for small labs, yet vulnerable to firewall port sprawl, DC CPU load, and Microsoft DCOM RPC signing hardening (`KB5004442`, requiring `Packet Privacy`!). Deploying the lightweight **ISE AD Agent** on dedicated Windows member servers reads DC Security Event Logs efficiently over hardened channels with far higher EPS scale.'
        },
        {
          term: '`Syslog` Listeners & `Terminal Services / Citrix` Multi-User Traps',
          detail:
            'PassiveID `Syslog` parsers ingest login events from third-party VPN concentrators, wireless controllers, and Linux/Kerberos gateways—bridging non-AD logins. Caution: on shared **Citrix/RDS Terminal Servers**, 50 users share ONE server IP (`10.50.80.10`), causing single-IP PassiveID mappings to overwrite each other (`last logon wins`) unless dedicated Terminal Server agents or firewall exclusion rules are applied!'
        },
        {
          term: '`Endpoint Probe` (`Active Verification`) Against Stale IP-to-User Drift',
          detail:
            'Windows laptops rarely log a clean `Logoff` (`4634`) event when closed and moved between Wi-Fi and wired docks—leaving old IP-to-User mappings lingering after DHCP reassigns that IP to another user! ISE\'s **Endpoint Probe** actively queries the workstation (`WMI` / `DNS` reverse check / `NetBIOS`) whenever a duplicate IP login occurs or periodically before aging, confirming who is *actually* logged into that IP.'
        },
        {
          term: 'Publishing PassiveID Context via `pxGrid 2.0` (`WebSocket` + `REST`)',
          detail:
            'ISE PSNs/pxGrid nodes stream `Session Directory` (`802.1X` + `PassiveID` combined!) over `pxGrid 2.0` (`TCP/8910` WebSockets + REST) to Cisco Secure Firewall Management Center (`FMC`), Stealthwatch (`SNA`), or third-party SIEM/NGFW consumers—keeping `Active 802.1X` priority strictly higher than `PassiveID` whenever both exist for the same IP.'
        },
        {
          term: 'ISE `EasyConnect` (PassiveID AuthZ) Boundaries',
          detail:
            'In `EasyConnect`, a Catalyst switch authenticates a PC via `MAB` first, and ISE checks `PassiveID` (`User` already logged into AD from that IP) to push a user-aware `dACL`/`SGT` via `CoA`—useful ONLY as a short-term migration bridge because any user who logs in before AD sync or behind NAT misses PassiveID.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Trace the PassiveID dataflow clearly: `Domain Controller Security Logs (4624/4768/4769) -> AD Agent / WMI -> ISE PSN PassiveID Provider -> MnT Session Directory -> pxGrid 2.0 Subscribers (FMC/SNA)`. Highlight why **AD Agent** supersedes WMI at enterprise scale (`KB5004442` DCOM hardening + high-EPS DC pools) and how `802.1X` ALWAYS outranks `PassiveID` in session precedence.',
        'Preconditions: Enable Windows `Audit Logon` (`4624`) and `Audit Kerberos Authentication Service` (`4768/4769/4770`) via GPO across ALL Domain Controllers (not just DC01!), verify `TCP/445` or `TCP/135` reachability from AD Agent / ISE PSN, confirm strict NTP sync across DCs and ISE nodes, and configure `PassiveID` subnet inclusions/exclusions (never monitor NAT/Citrix Terminal Server pools as single-user IPs!).',
        'Platform Limits: Agentless `WMI` monitoring degrades rapidly past `~10–15` Domain Controllers or `> 1,000` logins/minute, and fails immediately if Windows DCs enforce `RequireIntegrityActivationAuthenticationLevel` (`KB5004442`) without matching ISE 3.3/3.4 DCOM security patches/config. Even with `AD Agent`, shared NAT gateways and multi-user VDI/RDS hosts break 1:1 IP-to-User mapping natively.',
        'Operational Risk Warning: Allowing `PassiveID` to drive *blocking* firewall rules (`FMC` User-Identity Deny) over a busy corporate Wi-Fi DHCP pool WITHOUT `Endpoint Probe` verification or `802.1X` precedence risks locking out User B when User B receives an IP recently vacated by User A (who belonged to a restricted contractor group)! Also avoid installing `AD Agent` directly onto primary Domain Controllers where security/change teams forbid third-party services—install on dedicated Windows member servers polling DCs remotely.',
        'Deterministic Rollback: Toggle PassiveID Providers (`WMI`/`AD Agent`/`Syslog`) off in `Work Centers > PassiveID > Settings` or pause `pxGrid 2.0` PassiveID session publishing without affecting live `802.1X`/`MAB` RADIUS authentication. Clear stale PassiveID sessions cleanly from `Operations > RADIUS > Live Sessions`.'
      ],
      cliConfigs: [
        {
          title: 'ISE 3.4 PassiveID AD Agent + Endpoint Probe & pxGrid 2.0 Model (Simulated)',
          platform: 'Cisco ISE 3.4 PassiveID / pxGrid 2.0',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
! Work Centers > PassiveID > Providers > Active Directory:
!   Primary Mode: ISE AD Agent (Installed on Member Servers AD-AGENT-01/02)
!   Monitored DCs: DC01.corp.example, DC02.corp.example, DC03.corp.example
!   Monitored Events: 4624 (Logon), 4768 (TGT), 4769 (Service Ticket), 4770 (Renew)
!   WMI Fallback: Enabled with Packet Privacy (KB5004442 compliant) ONLY if AD Agent offline
!
! Endpoint Probe (Stale IP Mitigation):
!   [x] Enable Endpoint Probe (Interval: 15 min | On-Conflict Verification: WMI + DNS PTR)
!   Excluded Subnets: 10.50.80.0/24 (Citrix/RDS Multi-User Farm — prevents IP overwrite!)
!
! Administration > pxGrid Services > Client Management:
!   Subscriber: fmc-prod01.corp.example (Status: Approved, Capability: SessionDirectory)`
        },
        {
          title: 'Verify PassiveID Providers, Active Logon Cache & pxGrid Stream + Simulated Output',
          platform: 'Cisco ISE 3.4 CLI & PassiveID Live Sessions',
          code: `! === ISE CLI / PassiveID Verification ===
! show application status ise | include pxGrid|PassiveID
! show logging application passiveid.log tail
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! ISE-PSN-01/admin# show application status ise | include pxGrid|PassiveID
! pxGrid Infrastructure Service    running
! pxGrid Publisher Subscriber Ser  running
! PassiveID Service                running
!
! Simulated PassiveID Session Directory & pxGrid 2.0 Feed:
!   IP: 10.110.45.22 | User: jdoe@corp.example | AD Groups: Finance-Users
!   Provider: AD_Agent (DC02 Event 4768) | Verified: Endpoint_Probe (WMI OK)
!   Published via pxGrid 2.0 -> FMC User-ID Table (Priority: 802.1X > PassiveID)`
        }
      ],
      expected:
        'Simulated evidence: `show application status ise` confirms `PassiveID Service` and `pxGrid` services running, while PassiveID maps `10.110.45.22 -> jdoe@corp.example` from `DC02 Event 4768`, verifies via `Endpoint_Probe`, and excludes `10.50.80.0/24` Citrix hosts.',
      comparisonTable: {
        title: 'Cisco ISE PassiveID Collection Providers Compared',
        headers: ['PassiveID Source', 'Transport & Auth', 'Scale & DCOM Resilience', 'Blind Spots / Limitations'],
        rows: [
          ['`AD Agent` (Member Server)', 'Event Log collector -> PSN over TLS', 'Highest EPS scale; avoids DC RPC sprawl', 'Requires Windows member VM maintenance'],
          ['`WMI Polling` (Agentless)', 'PSN -> DC `TCP 135` + Dynamic RPC', 'Medium-low scale; fragile under `KB5004442`', 'Blocked by strict DC RPC/DCOM firewalls'],
          ['`Syslog Listener`', 'VPN/WLC/FW UDP/TLS Syslog -> PSN', 'High; captures non-AD VPN/Wi-Fi logins', 'Requires custom regex parser per third-party vendor'],
          ['`802.1X` (`RADIUS` Session)', 'Direct switch/WLC RADIUS auth', 'Cryptographically tied to port/cert', 'Requires 802.1X rollout; highest precedence over PassiveID']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'ISE PassiveID suddenly stops receiving AD logon mappings across all Domain Controllers right after monthly Windows Patch Tuesday updates',
          causes: [
            'Microsoft DCOM hardening (`KB5004442`) enforced `RPC_C_AUTHN_LEVEL_PKT_PRIVACY`, breaking legacy unencrypted WMI polling from older ISE configs or service accounts.'
          ],
          resolution: [
            'Migrate PassiveID collection to the latest **ISE AD Agent** (or verify ISE 3.3/3.4 WMI `Packet Privacy` patch & `DCOM` permissions) and confirm `Event 4624/4768` resumes in `passiveid.log`.'
          ]
        },
        {
          symptom:
            'Cisco FMC firewall policies randomly match the wrong AD username for users sitting on a single `10.50.80.x` jump host or busy DHCP Wi-Fi pool',
          causes: [
            'Multi-user RDS/Citrix jump hosts emit multiple simultaneous `4624` events from one IP (last user overwrites previous users), OR DHCP Wi-Fi IP turnover leaves stale PassiveID entries without `Endpoint Probe` verification.'
          ],
          resolution: [
            'Exclude shared RDS/Citrix subnets from PassiveID (`Excluded Subnets`), enable `Endpoint Probe` active verification on DHCP pools, and transition Wi-Fi/wired access to native `802.1X` (which overrides PassiveID deterministically).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Compare ISE `PassiveID AD Agent` versus agentless `WMI Polling` for harvesting Active Directory Security Events (`4624/4768/4769`)—why did Microsoft DCOM hardening (`KB5004442`) accelerate migration to AD Agent?',
          a: 'Agentless `WMI` requires opening `TCP/135` plus wide dynamic DCOM RPC ports (`49152–65535`) directly from PSNs to every Domain Controller and struggled with Microsoft\'s mandatory `KB5004442` `Packet Privacy` DCOM enforcement. The `ISE AD Agent` sits on a dedicated Windows member server, efficiently pulls DC security events locally/over standard Windows RPC, and streams consolidated updates to ISE over a clean TLS channel.',
          difficulty: 'Principal'
        },
        {
          q: 'How does ISE `PassiveID` share authenticated user-to-IP context across `pxGrid 2.0` to Firepower/NGFWs without forcing 802.1X or captive portals on legacy segments?',
          a: 'ISE PassiveID correlates DC `4624/4768` logons into `Session Directory` alongside AD group memberships and publishes real-time updates over `pxGrid 2.0` (`TCP/8910` WebSocket + REST). Subscribed NGFWs (`FMC`/`FTD`) update their local Identity tables automatically—allowing User-ID firewall rules without touching switchports (`802.1X` automatically overrides PassiveID if a port later upgrades).',
          difficulty: 'Senior'
        },
        {
          q: 'Why does `Stale IP-to-User Mapping` occur in PassiveID over high-turnover DHCP Wi-Fi or VDI pools, and how does ISE `Endpoint Probe` (`Active Verification`) prevent wrong-user firewall enforcement?',
          a: 'Windows hosts rarely emit reliable logoff events when laptops sleep or switch networks, so if DHCP assigns `10.10.5.42` to User B before User A\'s PassiveID TTL expires, firewalls risk enforcing User A\'s policy on User B. Enabling `Endpoint Probe` prompts ISE to actively query `10.10.5.42` via `WMI`/`DNS` to verify the active logged-in user and evict stale bindings.',
          difficulty: 'Principal'
        },
        {
          q: 'When should an enterprise supplement PassiveID AD monitoring with `Syslog` parsers (VPN/DHCP/Firewall) versus relying purely on Domain Controller logs?',
          a: 'Domain Controller logs miss Linux/macOS endpoints, non-domain VPN logins (`SAML`/MFA), and local RADIUS guest logins. Configuring `PassiveID Syslog` listeners to ingest authenticated session syslogs from remote-access VPN gateways, WLCs, or DHCP servers fills those identity blind spots inside the same `pxGrid 2.0` feed.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate PassiveID AD Event Correlation, Endpoint Probe & Citrix Subnet Exclusion',
        objectives: [
          'Observe `PassiveID` user-to-IP population in ISE and `pxGrid 2.0` publishing.',
          'Exclude multi-user Citrix/RDS subnets to prevent last-writer-wins user flips.'
        ],
        steps: [
          'Configure a simulated `AD Agent` provider monitoring `DC01/DC02` events `4624/4768` and enable `Endpoint Probe`.',
          'Add `10.50.80.0/24` (Citrix/RDS) to PassiveID `Excluded Subnets` and confirm RDS server logins do not overwrite user-to-IP tables.',
          'Verify `show application status ise` displays `PassiveID Service` and `pxGrid` services running and inspect a simulated `10.110.45.22 -> jdoe@corp.example` session entry.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Cisco pxGrid & Context Sharing',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_pxgrid.html'
        },
        {
          label: 'Cisco ISE 3.3 Administrator Guide — PassiveID Configuration & Providers',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Asset Visibility',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_asset_visibility.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 18. ise-device-sensor-iosxe-cdp-lldp-dhcp
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    identityCat,
    profMabSub,
    {
      id: 'ise-device-sensor-iosxe-cdp-lldp-dhcp',
      title: 'Catalyst 9000 Device Sensor Internals: CDP/LLDP/DHCP/mDNS Filter-Lists, RADIUS Accounting & MTU Guardrails',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Master Catalyst 9000 IOS-XE `Device Sensor` telemetry extraction—tuning explicit `filter-list`/`filter-spec include` policies for CDP, LLDP, DHCP, and mDNS, avoiding RADIUS UDP packet fragmentation past 1500B, choosing `notify all-changes` vs `new-tlvs`, and verifying `Accounting-Interim` delivery to ISE PSNs.',
      tags: [
        'IOS-XE 17.15',
        'Device Sensor',
        'CDP',
        'LLDP',
        'DHCP',
        'mDNS',
        'RADIUS Accounting',
        'ISE 3.4'
      ],
      overview:
        'On Cisco Catalyst 9200/9300/9400/9500 switches running IOS-XE 17.x, **Device Sensor** replaces legacy `ip helper-address` DHCP forwarding and noisy `SNMP` polling by inspecting control frames (`CDP`, `LLDP`, `DHCP`, `mDNS`) right at the access port and embedding selected TLVs as `Cisco-AVPair` attributes inside **RADIUS Accounting** (`Start` / `Interim-Update`) messages sent to ISE PSNs. However, enabling Device Sensor without explicit **`filter-list`** / **`filter-spec include list`** rules dumps giant unfiltered raw TLVs (`CDP` capabilities, multi-record `mDNS`, full DHCP option blobs) into RADIUS UDP packets—triggering UDP IP fragmentation past `1500` bytes across WAN links and starving PSNs unless tuned carefully.',
      keyConcepts: [
        {
          term: 'Device Sensor Architecture (`CDP` / `LLDP` / `DHCP` / `mDNS` -> `RADIUS Acct`)',
          detail:
            'When an endpoint sends DHCP, CDP, LLDP, or mDNS on an access port, IOS-XE caches parsed TLVs inside the local **Device Sensor Cache** (`show device-sensor cache`) and pushes them into ISE inside `RADIUS Accounting` packets as `Cisco-AVPair` (`dhcp-option=...`, `lldp-tlv=...`, `cdp-tlv=...`). Notice: Device Sensor requires **zero** `SPAN` ports, **zero** `SNMP` polling credentials, and **zero** duplicate `ip helper-address` WAN copies!'
        },
        {
          term: '`filter-list` + `filter-spec ... include list` vs Unfiltered Bloat',
          detail:
            'Never leave Device Sensor unfiltered! Create tight `device-sensor filter-list` stanzas capturing ONLY high-signal fields (`dhcp`: `host-name`, `class-identifier`, `parameter-request-list`; `lldp`: `system-name`, `system-description`, `capabilities`; `cdp`: `device-name`, `platform-type`, `capabilities`) and bind them via `device-sensor filter-spec <proto> include list <LIST>`—cutting RADIUS packet size by `60–80%` and preventing IP fragmentation over WAN/VPN links.'
        },
        {
          term: '`device-sensor notify all-changes` vs Default (`new-tlvs`)',
          detail:
            'By default (`new-tlvs`), Catalyst sends a RADIUS Accounting update ONLY when a brand-new TLV type appears (`Option 55` seen for the first time)—missing hostname or IP changes if the same TLV type updates later (`Windows` boot -> rename, or `DHCP` renewal after PXE!). Setting **`device-sensor notify all-changes`** sends an update whenever a tracked TLV *value* changes as well!'
        },
        {
          term: 'Mandatory Switch Prerequisites (`device-sensor accounting` & `newinfo`)',
          detail:
            'Collecting TLVs in `show device-sensor cache` does NOTHING for ISE unless two commands are present: (1) **`device-sensor accounting`** (global IOS-XE command on Cat9K enabling TLV injection into RADIUS accounting!), and (2) **`aaa accounting dot1x default start-stop group <GRP>`** + **`aaa accounting update newinfo periodic 1440`**!'
        },
        {
          term: 'IPv4/IPv6 RADIUS UDP Fragmentation Risk (`MTU 1500` / `RadSec` Relief)',
          detail:
            'If unfiltered `mDNS` + `LLDP` + `DHCP` TLVs push a `RADIUS Accounting-Interim` UDP packet over `1472` bytes payload (`1500` IP MTU) across a WAN or IPSec GRE tunnel (`1400` MTU), intermediate firewalls dropping UDP fragments silently discard the accounting update—making endpoints vanish in ISE Context Visibility! Filtering TLVs (or migrating to TCP/TLS `RadSec`) eliminates UDP fragmentation.'
        }
      ],
      architectureDetails: [
        'Architecture & Interview Explanation: Trace the exact three-stage Catalyst pipeline: (1) Port snoops `DHCP`/`LLDP`/`CDP` control packets into `device-sensor cache` (filtered by `filter-spec ... include list`); (2) `device-sensor accounting` + `device-sensor notify all-changes` triggers `aaa accounting update newinfo`; (3) Switch wraps TLVs as `Cisco-AVPair` inside `RADIUS Accounting-Interim` (`UDP/1813` or `RadSec TCP/2083`) directly to the session\'s owning ISE PSN.',
        'Preconditions: Enable `cdp run` and `lldp run` globally (or per access port as required by policy), verify `aaa accounting dot1x default start-stop` points to the exact same `ISE_PROD_GRP` as `aaa authentication dot1x`, and confirm `show device-sensor cache` populates cleanly before removing legacy `ip helper-address <PSN>` entries.',
        'Platform Limits: Catalyst 9200/9300 caches a bounded number of TLVs per MAC/interface; enabling raw unfiltered `mDNS` (`device-sensor filter-spec mdns` with no narrow include list) on noisy Apple/Chromecast consumer VLANs can fill accounting buffers and exceed `1500B` UDP RADIUS MTUs rapidly. Keep `mDNS` disabled or tightly filtered unless profiling consumer media streamers (`AppleTV`/`Sonos`).',
        'Operational Risk Warning: Forgetting `device-sensor accounting` globally (or omitting `aaa accounting update newinfo`) leaves `show device-sensor cache` looking completely populated on the switch CLI while ISE Context Visibility receives ZERO TLVs—tricking engineers into assuming ISE\'s Profiler engine is broken! Conversely, blasting unfiltered TLVs over `UDP/1813` across low-MTU SD-WAN/GRE tunnels drops `Accounting-Interim` packets via silent UDP fragmentation.',
        'Deterministic Rollback: Export `device-sensor` and `aaa accounting` config blocks before rolling out to a closet. If excessive accounting updates or UDP fragmentation appear, revert `device-sensor notify all-changes` to `new-tlvs` or narrow the `filter-list` entries (`no option name ...`), leaving `aaa accounting dot1x default start-stop` active so MnT Session Directory tracking stays intact.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 Production Device Sensor Filter-Lists, Notify & Accounting (Simulated)',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === Simulated IOS-XE / ISE Configuration Model (offline) ===
cdp run
lldp run
!
! 1) Narrow High-Signal Filter Lists (Prevents UDP/1813 >1500B Fragmentation!)
device-sensor filter-list dhcp list FL_DHCP_ISE
 option name host-name
 option name class-identifier
 option name parameter-request-list
!
device-sensor filter-list lldp list FL_LLDP_ISE
 tlv name system-name
 tlv name system-description
 tlv name capabilities
!
device-sensor filter-list cdp list FL_CDP_ISE
 tlv name device-name
 tlv name platform-type
 tlv name capabilities-tlv
!
! 2) Bind Include Specs + Push Value Updates + Enable RADIUS Injection
device-sensor filter-spec dhcp include list FL_DHCP_ISE
device-sensor filter-spec lldp include list FL_LLDP_ISE
device-sensor filter-spec cdp include list FL_CDP_ISE
device-sensor notify all-changes
device-sensor accounting
!
aaa accounting dot1x default start-stop group ISE_PROD_GRP
aaa accounting update newinfo periodic 1440`
        },
        {
          title: 'Inspect Device Sensor Cache & RADIUS TLV Delivery + Simulated Output',
          platform: 'Cisco IOS-XE 17.15 + ISE Live Logs',
          code: `show device-sensor cache interface GigabitEthernet1/0/15
show device-sensor statistics
show accounting
!
! === Simulated IOS-XE / ISE CLI Output (offline model) ===
! C9300-BLDG1-IDF1# show device-sensor cache interface GigabitEthernet1/0/15
! Device: 001b.1b44.8810 on port GigabitEthernet1/0/15
! ------------------------------------------------------------------
! Proto: LLDP | Name: system-name        | Len: 14 | Value: AXIS-CAM-DOCK2
! Proto: LLDP | Name: system-description | Len: 28 | Value: AXIS P3265-LV Network Camera
! Proto: DHCP | Name: parameter-req-list | Len: 9  | Value: 1,3,6,15,28,42
! Proto: DHCP | Name: host-name          | Len: 14 | Value: axis-001b1b4488
!
! Simulated ISE RADIUS Accounting-Interim Packet (UDP/1813 -> 812 bytes total!):
!   Cisco-AVPair = "lldp-tlv=0005000E41584953..."
!   Cisco-AVPair = "dhcp-option=37090103060f1c2a"`
        }
      ],
      expected:
        'Simulated evidence: `show device-sensor cache` displays tightly filtered `LLDP` (`system-description`, `system-name`) and `DHCP` (`parameter-request-list`, `host-name`) TLVs kept under `812` bytes inside `RADIUS Accounting-Interim`, eliminating UDP fragmentation.',
      comparisonTable: {
        title: 'Catalyst Device Sensor vs Legacy Profiling Collection',
        headers: ['Telemetry Design', 'Switch Config Complexity', 'RADIUS / WAN Packet Footprint', 'Classification Completeness'],
        rows: [
          ['`Device Sensor` (Filtered `include`)', 'Global 15-line template once per switch', 'Compact (`~600–900B`) single `Acct-Interim`', 'Captures DHCP + CDP + LLDP natively at edge'],
          ['`Device Sensor` (Unfiltered)', 'Minimal (`device-sensor accounting` only)', 'Bloated (`>1500B` if `mDNS` active -> fragments!)', 'High risk of dropped packets across WAN/VPN'],
          ['`notify new-tlvs` (Default)', 'Default IOS-XE setting', 'Lowest Accounting packet rate', 'Misses post-PXE hostname or OS value changes'],
          ['`notify all-changes`', '1 global line (`notify all-changes`)', 'Moderate (sends update when values change)', 'Catches PXE->Windows OS transitions immediately']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show device-sensor cache interface Gi1/0/15` shows full DHCP and LLDP TLVs on the Catalyst 9300, yet ISE Context Visibility shows ZERO `dhcp-option` or `lldp-tlv` attributes',
          causes: [
            'The global command `device-sensor accounting` was omitted, OR `aaa accounting dot1x default start-stop` / `aaa accounting update newinfo` was not configured on the switch.'
          ],
          resolution: [
            'Add `device-sensor accounting`, `aaa accounting dot1x default start-stop group ISE_PROD_GRP`, and `aaa accounting update newinfo periodic 1440` globally, then clear/reauth the test port.'
          ]
        },
        {
          symptom:
            'PXE-booted Windows workstations stay stuck with a Linux/PXE profile in ISE even after Windows finishes booting and gets a full DHCP lease',
          causes: [
            'Switch used default `device-sensor notify new-tlvs`: PXE already triggered the `DHCP Option 55` TLV type once, so when Windows sent a *new value* for `Option 55` minutes later, the switch suppressed the update!'
          ],
          resolution: [
            'Configure **`device-sensor notify all-changes`** globally on Catalyst switches so value changes inside previously seen TLV types immediately emit `Accounting-Interim` to ISE.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must Catalyst 9000 engineers configure explicit `device-sensor filter-list` and `filter-spec ... include list` policies instead of forwarding all raw CDP/LLDP/DHCP TLVs into RADIUS Accounting?',
          a: 'Unfiltered `Device Sensor` captures bloated LLDP/CDP strings, noisy `mDNS` broadcasts, and unused DHCP options—pushing `RADIUS Accounting-Interim` UDP packets above `1500` bytes (`1400` over SD-WAN/GRE). Intermediate firewalls dropping IP fragments silently discard those oversized accounting packets, blinding ISE Profiler.',
          difficulty: 'Senior'
        },
        {
          q: 'What is the behavioral difference between `device-sensor notify all-changes` and `device-sensor notify new-tlvs` when an endpoint renews DHCP or updates its LLDP system name?',
          a: '`new-tlvs` (default) triggers a RADIUS Accounting update ONLY when a completely new TLV *type* appears on the port. If an endpoint changes a TLV\'s *value* (for example, PXE boot followed by Windows OS `DHCP Option 55`, or an AP updating its LLDP `system-name`), `new-tlvs` stays silent whereas `all-changes` immediately emits an `Accounting-Interim` update.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does enabling `Catalyst Device Sensor` with `aaa accounting update newinfo` eliminate the need for redundant `ip helper-address <PSN>` DHCP flooding across campus SVIs?',
          a: '`ip helper-address` pointing to multiple central PSNs replicates every campus DHCP broadcast `N` times across the WAN and forces PSNs to parse raw DHCP frames out-of-band. `Device Sensor` parses DHCP, CDP, and LLDP once at the access switch and rides inside the single encrypted/authenticated `RADIUS Accounting` stream directly to the owning PSN.',
          difficulty: 'Principal'
        },
        {
          q: 'If `show device-sensor cache interface Gi1/0/10` displays full LLDP and DHCP TLVs on the Catalyst 9300, yet ISE Context Visibility remains empty, which two switch/RADIUS settings failed?',
          a: 'Caching happens independently of RADIUS export! Almost always either (1) global **`device-sensor accounting`** was omitted (so cached TLVs are never injected into RADIUS packets), OR (2) **`aaa accounting dot1x default start-stop`** + **`aaa accounting update newinfo`** was missing (or mis-grouped), preventing `Accounting-Interim` transmission.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Tune Catalyst Device Sensor Filter-Lists & Observe `notify all-changes` Export',
        objectives: [
          'Inspect `show device-sensor cache` before and after binding narrow `include` filter-lists.',
          'Verify `device-sensor accounting` + `notify all-changes` injects `dhcp-option` and `lldp-tlv` into `Accounting-Interim`.'
        ],
        steps: [
          'Create `FL_DHCP_ISE` (`host-name`, `class-identifier`, `parameter-request-list`) and `FL_LLDP_ISE` (`system-name`, `system-description`, `capabilities`) and attach via `filter-spec ... include list`.',
          'Enable `device-sensor accounting`, `device-sensor notify all-changes`, and `aaa accounting update newinfo periodic 1440`.',
          'Boot a test endpoint, inspect `show device-sensor cache interface ...`, and confirm ISE Live Logs receive `cisco-avpair` `dhcp-option` and `lldp-tlv` inside a compact `<1000B` `Accounting-Interim` packet.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Security Configuration Guide — Configuring RADIUS & Accounting',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_radius.html'
        },
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Asset Visibility & Device Sensor Integration',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_asset_visibility.html'
        },
        {
          label: 'Cisco ISE Performance, Scalability, and Best Practices',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/cisco-ise-performance-scalability-and-best-practices.html'
        },
        {
          label: 'IETF RFC 2866 — RADIUS Accounting',
          url: 'https://www.rfc-editor.org/info/rfc2866'
        }
      ]
    },
    2.5
  );
})();
