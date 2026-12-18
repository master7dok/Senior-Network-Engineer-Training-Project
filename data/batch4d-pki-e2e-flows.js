/**
 * Batch 4D — Enterprise PKI Lifecycle & End-to-End Multi-Vendor Packet Flow Masterclasses:
 * - Part 1: 8 Enterprise PKI & Certificate Lifecycle Topics (Two-Tier Root/Sub-CA, X.509/SAN/EKU,
 *           CRL/OCSP/Stapling, SCEP/EST/ACME, EAP-TLS/Intune/ISE, TLS Proxy Sub-CA, Short-Lived 47d, IR)
 * - Part 2: 4 End-to-End Enterprise Packet Flow Scenarios A–D (Branch->AWS->RDS, SSE->ZTNA->DC,
 *           Campus->ISE->Infoblox->F5->CheckPoint->SaaS, K8s->Cilium->BGP->EVPN->NGFW->Core)
 * Preserves 100% offline file:// compatibility (<script defer> sequential loading).
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const services = vendors.find((v) => v.id === 'services');
  if (!services) return;

  const ensureCategory = (catDef) => {
    let cat = services.categories.find((c) => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      services.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (catDef, subDef) => {
    const cat = ensureCategory(catDef);
    let sub = cat.subcategories.find((s) => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (catDef, subDef, topic, hours = 3) => {
    const sub = ensureSubcategory(catDef, subDef);
    if (!sub.topics.some((t) => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof services.estimatedHours === 'number') {
        services.estimatedHours += hours;
      }
    }
  };

  const catPKI = {
    id: 'enterprise-pki-certificates',
    name: 'Enterprise PKI, Certificate Lifecycle & Enrollment Automation',
    icon: '🔐',
    summary: 'Two-Tier Offline Root + Sub-CA, X.509/SAN/EKU forensics, CRL/OCSP deprecation, SCEP/NDES/EST/ACME, 802.1X EAP-TLS, TLS Proxy Sub-CA, 47-day SC-081v3 governance & Sub-CA emergency recovery.'
  };
  const subPKI = {
    id: 'pki-ca-enrollment-revocation',
    name: 'Two-Tier CA, X.509/SAN, CRL/OCSP, SCEP/EST/ACME, EAP-TLS & Short-Lived Governance'
  };

  const catE2E = {
    id: 'e2e-enterprise-packet-flows',
    name: 'End-to-End Enterprise Packet Flow Scenarios (A–D)',
    icon: '🔁',
    summary: 'Hop-by-hop L2/L3/DNS/NAT/TLS/HA traces across Enterprise Campus, NGFW, SSE/Zscaler, AWS TGW/GWLB, Check Point R82, and Kubernetes Cilium BGP + EVPN.'
  };
  const subE2E = {
    id: 'e2e-multi-vendor-packet-flows',
    name: 'Hop-by-Hop L2/L3/DNS/NAT/TLS/HA Traces Across Campus, NGFW, SSE, Cloud & Kubernetes'
  };

  // =========================================================================
  // PART 1: 8 ENTERPRISE PKI & CERTIFICATE LIFECYCLE TOPICS
  // =========================================================================

  addTopic(catPKI, subPKI, {
    id: 'svc-pki-two-tier-offline-root-subca',
    title: 'Two-Tier Enterprise PKI: Air-Gapped Offline Root CA, AD CS Issuing Sub-CA, HSM Keys & `CAPolicy.inf`',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['PKI', 'AD CS', 'Offline Root CA', 'Sub-CA', 'HSM', 'CAPolicy.inf'],
    designBrief: 'Architect an enterprise Two-Tier PKI separating an air-gapped Offline Root CA from online Issuing Sub-CAs, lock non-routable LDAP defaults out of CAPolicy.inf, and size CRL/AIA publication intervals cleanly.',
    overview: 'Installing a single online Enterprise Root CA creates an existential single point of failure: domain compromise exposes the Root private key permanently across every laptop and server! Production architectures mandate a **Two-Tier PKI**: a non-domain-joined, powered-off **Offline Root CA (`Tier 1`)** storing its key on a FIPS 140-2/3 HSM (or isolated hardware vault) strictly to sign **Enterprise Subordinate Issuing CAs (`Tier 2`)** and periodic Root CRLs. The #1 architectural mistake occurs when engineers install AD CS *before* writing **`C:\\Windows\\CAPolicy.inf`** and stripping default local **`file://` / `ldap://` CDP/AIA extensions**, baking unreachable AD-only URLs into every issued certificate for Linux switches, firewalls, and remote endpoints!',
    keyConcepts: [
      {
        term: 'Air-Gapped Offline Root CA (`20-Year`) vs Online Issuing Sub-CA (`5–10-Year`)',
        detail: 'Tier 1 Root CA stays powered off and disconnected from the network (`CRL Validity: 6–12 months`), strictly signing Sub-CA requests and Root CRL updates. Tier 2 Issuing Sub-CAs (`HSM-backed` where mandated) sign daily 1-year machine/server certs (`CRL Validity: 7 days + Delta CRLs`).'
      },
      {
        term: '`CAPolicy.inf` Before Role Installation (`Root` & `Sub-CA`)',
        detail: 'AD CS reads `C:\\Windows\\CAPolicy.inf` **only during CA installation and Sub-CA renewal**! It enforces key usage, path-length constraints (`BasicConstraints` on Root if desired), empty default CRLs on Root (`CRLPeriod` alignment), and clean `Internal` vs `Public` CPS policies.'
      },
      {
        term: 'HTTP `CDP` & `AIA` Extensions vs Default `ldap://` Breakage',
        detail: 'Default Windows AD CS templates embed `ldap:///CN=...` first in **CDP** (`CRL Distribution Point`) and **AIA** (`Authority Information Access`). Non-Windows switches (IOS-XE, AOS-CX, PAN-OS), external DMZ appliances, and remote ZTNA laptops **cannot query internal LDAP port 389**, causing TLS/802.1X delays or hard failures unless redundant **`http://pki.corp.example/pki/...`** IIS/CDN paths are configured cleanly!'
      },
      {
        term: 'CA Certificate Lifetime vs Issued Leaf Validity (`Max Validity Trap`)',
        detail: 'An Issuing CA can **never sign a leaf certificate expiring AFTER the Issuing Sub-CA’s own `NotAfter` date** (`validity truncation`)! Always renew Issuing Sub-CAs at `50%` lifetime (`2.5–3 years` before Sub-CA expiry) so newly enrolled 1–2 year server/802.1X certs do not suddenly get truncated.'
      }
    ],
    architectureDetails: [
      'Two-Tier Operational Hygiene (The "Root Ceremony" Cadence): Schedule a repeatable semi-annual ceremony to power on the Offline Root CA, import/check time sync, publish a fresh long-lived Root CRL + Delta/Base CRL onto the redundant HTTP `pki.corp.example` virtual directory (`never expose Root CA on LAN!`), and verify cryptographic checksums before shutting it down.',
      'Why Multiple Issuing Sub-CAs Beat One Monolithic Sub-CA: Large global enterprises optionally split Issuing Sub-CAs by blast radius (`SubCA-Identity-Users` vs `SubCA-Infra-Network-TLS`), allowing rapid replacement of one Sub-CA without forcing re-enrollment of all campus Wi-Fi switches.',
      'Preconditions & Operational Risk Warning: Never install AD CS on a Domain Controller (breaks security isolation & makes backup/migration dangerous!), never bind `https://` inside CDP/AIA URLs (creates a circular TLS validation dependency when fetching the CRL needed to verify TLS!), and verify `CAPolicy.inf` **prior** to running `Install-AdcsCertificationAuthority`.',
      'Deterministic Rollback: Take cold VM snapshots + full **`certutil -backup`** (private key + DB + registry) before renewing any Sub-CA or editing CA Extensions; if an extension edit injects broken URLs into newly issued certs, restore CA extension registry config cleanly and revoke only the mis-issued batch.'
    ],
    cliConfigs: [
      {
        title: 'Offline Root `CAPolicy.inf` & Clean HTTP AIA/CDP Publishing Commands (AD CS)',
        platform: 'Windows Server Offline Root CA + Enterprise Sub-CA (PowerShell / CAPolicy)',
        code: `# C:\Windows\CAPolicy.inf on Offline Root CA (create BEFORE installing AD CS role!):
# [Version]
# Signature="$Windows NT$"
# [PolicyStatementExtension]
# Policies=InternalPolicy
# [InternalPolicy]
# OID=1.3.6.1.4.1.55555.1.1
# [Certsrv_Server]
# RenewalKeyLength=4096
# RenewalValidityPeriod=Years
# RenewalValidityPeriodUnits=20
# CRLPeriod=Months
# CRLPeriodUnits=6
# AlternateSignatureAlgorithm=0

# Post-install Root CA CDP/AIA hygiene (remove unreachable C:\ and ldap:// defaults; publish HTTP!):
certutil -setreg CA\CRLPublicationURLs "1:C:\Windows\System32\CertSrv\CertEnroll\%3%8.crl\n2:http://pki.corp.example/pki/%3%8.crl"
certutil -setreg CA\CACertPublicationURLs "1:C:\Windows\System32\CertSrv\CertEnroll\%1_%3%4.crt\n2:http://pki.corp.example/pki/%1_%3%4.crt"
Restart-Service certsvc
certutil -crl`
      },
      {
        title: 'Audit Issued Certificate CDP/AIA Paths & Sub-CA Validity Window (`openssl` Read-Only)',
        platform: 'Linux/macOS Diagnostics (`openssl` + `curl`)',
        code: `# 1. Inspect embedded AIA & CDP extensions in an issued leaf or Sub-CA PEM certificate:
openssl x509 -in server-leaf.pem -noout -text | grep -A 8 -E "X509v3 CRL Distribution|Authority Information Access|Validity"

# 2. Prove unauthenticated plain HTTP (never HTTPS!) reachability of CRL & AIA certs:
curl -sI http://pki.corp.example/pki/Corp-Root-CA.crl | grep -iE "HTTP/|Content-Length|Last-Modified"`
      }
    ],
    expected: 'Simulated evidence: `openssl x509 -text` shows clean `URI:http://pki.corp.example/pki/...` for both AIA (`CA Issuers`) and CDP (`CRL`), zero broken `ldap://` or `file://` links, and `curl -I` confirms `HTTP/1.1 200 OK` without TLS circularity.',
    comparisonTable: {
      title: 'Enterprise PKI Tier Sizing & Validity Design',
      headers: ['PKI Component', 'Network State', 'Typical Lifetime / CRL Cadence', 'Key Operational Guardrail'],
      rows: [
        ['**Tier 1: Offline Root CA**', 'Powered Off / Air-Gapped', '`20 yrs` cert / `6–12 mo` Root CRL', 'Signs ONLY Sub-CA certs & Root CRLs; zero AD join'],
        ['**Tier 2: Enterprise Issuing Sub-CA**', 'Online (Domain-Joined Member)', '`5–10 yrs` cert / `7d` Base + `1d` Delta CRL', 'Renew Sub-CA at 50% life so leaf certs never truncate'],
        ['**HTTP `CDP`/`AIA` Web Hosts**', 'Load-Balanced Anycast / Multi-AZ IIS', 'Plain **HTTP (`80`)** always reachable internally + DMZ', 'Never put `https://` in AIA/CDP (TLS dependency loop!)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Linux servers, Cisco switches, and Palo Alto firewalls hang 15–30 seconds on EAP-TLS/TLS validation despite healthy Issuing CA',
        causes: [
          'Issued certificates list an unreachable internal **`ldap:///CN=...`** URL as their primary CDP/AIA extension before timing out onto `http://pki.corp.example/`.'
        ],
        resolution: [
          'Remove `ldap://` URLs from active HTTP-capable non-AD templates/CA Extensions (or order plain `http://pki.corp.example/pki/` first), republish CRL, and re-issue affected network device certs.'
        ]
      },
      {
        symptom: 'Newly enrolled 2-year EAP-TLS laptop certificates suddenly expire in only 4 months',
        causes: [
          'The Issuing **Sub-CA certificate** expires in 4 months, forcing AD CS to clamp (`truncate`) all newly issued leaf certificates at the Sub-CA `NotAfter` timestamp.'
        ],
        resolution: [
          'Generate and sign a **Sub-CA Renewal** (either same key or clean new key pair for seamless rollover) on the Offline Root CA immediately.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why must **CDP (CRL)** and **AIA (CA Issuers)** URLs use plain **`http://`** instead of `https://`?',
        a: 'If a client or firewall needs to download a CRL or intermediate CA cert over `https://` in order to validate the TLS certificate of the HTTPS session itself, it enters a circular validation deadlock (plus extra TLS overhead). Plain HTTP is authenticated by the cryptographic signature of the CRL/certificate itself.',
        difficulty: 'Principal'
      },
      {
        q: 'What happens operationally when an Enterprise Issuing Sub-CA approaches `6 months` before its own expiration?',
        a: 'Because a CA cannot issue a certificate valid beyond its own expiration date, every newly issued 1-year or 2-year leaf certificate gets silently truncated to the Sub-CA’s remaining months—creating a clustered expiration cliff unless the Sub-CA is renewed well ahead of time.',
        difficulty: 'Senior'
      },
      {
        q: 'Why should AD CS never be installed on an Active Directory Domain Controller, and why must `CAPolicy.inf` exist BEFORE role install?',
        a: 'Installing AD CS on a DC couples Identity Tier-0 blast radius with PKI, complicates OS upgrades/renames, and prevents clean key separation. `CAPolicy.inf` is only parsed during CA setup and renewal to lock key lengths, CPS policies, and clean CRL limits before the CA self-signs.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Audit `CAPolicy.inf`, HTTP CDP/AIA Reachability & Sub-CA Truncation Risks',
      objectives: ['Inspect `openssl x509 -text` output for hidden `ldap://` or `https://` CDP traps.', 'Calculate Sub-CA renewal cutoff dates to avoid leaf truncation.'],
      steps: [
        'Inspect a sample leaf cert extension block and verify plain HTTP access (`curl -I`) on AIA/CDP paths.',
        'Compute the mandatory Sub-CA renewal trigger date given `NotAfter = 2028-06-01` and `2-year` leaf templates.'
      ]
    },
    references: [
      { label: 'Microsoft AD CS Two-Tier PKI & CAPolicy.inf Design', url: 'https://learn.microsoft.com/en-us/windows-server/networking/core-network-guide/cncg/server-certs/server-certificate-deployment' },
      { label: 'AD CS CDP & AIA Extension Best Practices', url: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-R2-and-2012/hh831348(v=ws.11)' }
    ]
  });

  addTopic(catPKI, subPKI, {
    id: 'svc-pki-x509-chain-san-eku-openssl',
    title: 'X.509 Trust Chain Building: `SAN` vs Legacy CN, `EKU` Failures, Missing Intermediates & `openssl` Forensics',
    level: 'Senior',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['PKI', 'X.509', 'SAN', 'EKU', 'OpenSSL', 'Intermediate CA'],
    designBrief: 'Diagnose TLS chain failures rapidly using openssl s_client, eliminate missing intermediate CA and legacy CN-without-SAN bugs, and align Extended Key Usage (EKU) for EAP-TLS and mTLS.',
    overview: 'Even with a perfectly healthy Two-Tier CA, 70% of real-world TLS/mTLS breakages come from malformed **leaf + bundle deployments** on Linux/F5/Ingress servers: (1) omitting the **Intermediate Sub-CA** in the server’s `fullchain.pem` (`curl`/Java/Python fail while desktop browsers happen to pass via AIA caching!), (2) issuing internal certs with **`CN=app.corp.example` but NO `Subject Alternative Name (SAN)`** (rejected unconditionally by RFC 2818 / Chrome / modern Go & OpenSSL!), or (3) missing **Extended Key Usage (`EKU`)** (`serverAuth 1.3.6.1.5.5.7.3.1` vs `clientAuth 1.3.6.1.5.5.7.3.2`) breaking dual-role ISE/ClearPass/gRPC mutual TLS.',
    keyConcepts: [
      {
        term: 'Incomplete Chain (`Missing Intermediate CA`) vs Browser Masking',
        detail: 'When a server presents *only* its leaf cert (`depth=0`) without the Issuing Sub-CA (`depth=1`), Chrome/Edge often silently chase the HTTP `AIA` link or reuse cached intermediates—hiding the bug until **Python `requests`, `curl`, Go, iOS/Android, or API callers fail with `unable to verify the first certificate`!**'
      },
      {
        term: '`Subject Alternative Name (SAN)` Mandatory Over Deprecated `Common Name (CN)`',
        detail: 'Modern TLS stacks (Chrome since v58, Go `1.15+`, OpenSSL strict verify) **completely ignore the `Subject CN`** for hostname matching! Both exact FQDNs and IP literals (if connecting by IP) MUST appear explicitly inside **`X509v3 Subject Alternative Name`** (`DNS:..., IP:...`).'
      },
      {
        term: 'Extended Key Usage (`EKU`): `serverAuth` vs `clientAuth` vs `Smart Card`',
        detail: 'Mutual TLS (`mTLS`) and **802.1X EAP-TLS** check exact OIDs: servers must advertise `TLS Web Server Authentication` (`1.3.6.1.5.5.7.3.1`), while client/machine certs need `TLS Web Client Authentication` (`1.3.6.1.5.5.7.3.2`). Radius servers missing `serverAuth` or clients missing `clientAuth` abort handshakes immediately even when trusted by Root CA!'
      },
      {
        term: 'Chain Ordering & Excluding Root CA (`Leaf -> Sub-CA(s)`, Never Root)',
        detail: 'Serve `fullchain.pem` ordered cleanly bottom-up (`Leaf` first, followed by each `Issuing/Intermediate CA` signing it). Including the self-signed **Root CA** wastes TLS handshake bytes (`~1.5 KB` bloat per SYN-ACK/ServerHello!) since clients already must pin the Root locally.'
      }
    ],
    architectureDetails: [
      'Wildcard SAN Matching Boundaries: `*.corp.example` covers ONLY one subdomain label (`app.corp.example`)—it NEVER matches `v2.app.corp.example` (`second-level`) or the bare apex `corp.example` unless `DNS:corp.example` is added alongside `DNS:*.corp.example`!',
      'RSA `2048/4096` vs ECDSA `P-256` (`secp256r1`) Compatibility: ECDSA P-256 handshakes are significantly faster on load balancers/F5/PAN-OS; legacy embedded industrial OT controllers (`2012`-era) still require RSA-2048 fallback profiles.',
      'Preconditions & Operational Risk Warning: Before deploying any certificate onto F5 LTM, Nginx, Kubernetes Ingress, or PAN-OS, always validate the **key modulus/pubkey match**, exact **SAN DNS entries**, **`EKU` OIDs**, and **`Verify return code: 0 (ok)`** via `openssl s_client` from a clean host containing ONLY the Root CA in trust!',
      'Deterministic Rollback: Keep the prior `cert + key + intermediate` pair staged as an alternate SSL profile/Secret (`app-cert-v1` vs `app-cert-v2`); rolling back an Ingress/F5 TLS profile on chain mismatch takes seconds.'
    ],
    cliConfigs: [
      {
        title: 'Complete X.509 Chain, Missing-Intermediate, SAN & Key-Match Verification (`openssl`)',
        platform: 'OpenSSL CLI Diagnostics (Linux/macOS Workstation)',
        code: `# 1. Inspect presented TLS chain order and verify against a clean Root-only trust file (catches missing intermediates!):
openssl s_client -connect app.corp.example:443 -servername app.corp.example -CAfile corp-root-only.pem -showcerts </dev/null

# Look at bottom output:
# Verify return code: 0 (ok)               <- PASS
# Verify return code: 21 (unable to verify the first certificate) <- MISSING INTERMEDIATE SUB-CA!

# 2. Audit SAN, Key Usage, and EKU inside a certificate before uploading to load balancer:
openssl x509 -in server.crt -noout -text | grep -A 3 -E "Subject Alternative Name|Key Usage|Extended Key Usage"

# 3. Verify private key matches leaf certificate (output SHA-256 hashes MUST be identical):
openssl x509 -in server.crt -pubkey -noout | openssl sha256
openssl pkey -in server.key -pubout | openssl sha256`
      },
      {
        title: 'OpenSSL Config for Dual-EKU + Multi-SAN CSR Generation (Synthetic Internal Service)',
        platform: 'OpenSSL CSR Request Config (`san-csr.cnf`)',
        code: `[req]
distinguished_name = dn
req_extensions     = v3_req
prompt             = no
[dn]
CN = api.corp.example
[v3_req]
keyUsage         = critical, digitalSignature, keyEncipherment
extendedKeyUsage = serverAuth, clientAuth
subjectAltName   = @alt_names
[alt_names]
DNS.1 = api.corp.example
DNS.2 = api-internal.corp.example
IP.1  = 10.20.30.40`
      }
    ],
    expected: 'Simulated evidence: `openssl s_client -CAfile corp-root-only.pem` fails with `Verify return code: 21` when the intermediate Sub-CA is missing from `fullchain.pem` and flips to `Verify return code: 0 (ok)` once `Leaf + Intermediate` order is deployed; pubkey hashes match bit-for-bit.',
    comparisonTable: {
      title: 'Common X.509 Chain & Extension Failure Signatures',
      headers: ['Symptom / Error Code', 'Root Cause', 'Why Browsers Sometimes Hide It', 'Exact Fix'],
      rows: [
        ['`Verify return code: 21` (`unable to verify first cert`)', 'Server omitted **Intermediate Sub-CA** in chain bundle', 'Desktop browsers cache intermediates or fetch `AIA`', 'Build `fullchain.pem = Leaf + Sub-CA` (correct top-down chain)'],
        ['`NET::ERR_CERT_COMMON_NAME_INVALID`', 'Cert has `CN=host` only; **`SAN` missing** or missing second subdomain label', 'Never hidden on modern browsers', 'Re-issue CSR with explicit `DNS:` / `IP:` under `subjectAltName`'],
        ['`unsupported certificate purpose` (Code `26`)', 'Missing **`serverAuth`** or **`clientAuth`** in `EKU`', 'Fails immediately during mTLS / 802.1X EAP-TLS', 'Re-issue using CA template containing required `EKU` OIDs'],
        ['`Verify return code: 19` (`self signed cert in chain`)', 'Client does not trust the **Root CA** itself', 'Unenrolled BYOD or missing internal Root CA', 'Push Root CA via MDM / OS store (`certifi` bundle for Python)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Web app loads fine with green padlock in Chrome, yet Python CI script and iOS mobile app fail with `unable to verify local issuer certificate`',
        causes: [
          'The Nginx/F5 SSL configuration points only to `leaf.crt` instead of `fullchain.pem` (`leaf + Intermediate Sub-CA`), which Chrome patched invisibly via AIA fetch or cache while `curl`/Python rejected (`code 21`).'
        ],
        resolution: [
          'Run `openssl s_client -CAfile root-only.pem` to confirm `depth=1` intermediate is absent, append the Issuing Sub-CA PEM immediately below `leaf.crt`, and reload.'
        ]
      },
      {
        symptom: 'Service-to-service mTLS fails with `unsupported certificate purpose` despite valid SAN and trusted Root CA',
        causes: [
          'Client service presented a standard web-server cert having `EKU = serverAuth` only—lacking **`clientAuth (1.3.6.1.5.5.7.3.2)`**.'
        ],
        resolution: [
          'Inspect `Extended Key Usage` with `openssl x509 -text` and re-issue from a template granting `clientAuth` (or dual `serverAuth + clientAuth` for mesh peers).'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why can a broken TLS deployment missing its **Intermediate CA** look completely healthy in Chrome yet crash Python `requests`, Go services, and mobile apps?',
        a: 'Desktop browsers frequently perform out-of-band **AIA chasing** (fetching the missing intermediate URL embedded in the leaf cert) or pull it from cached sessions; non-browser libraries (`OpenSSL`, `curl`, Python, Go) do not chase AIA and immediately abort with `verify code 21`.',
        difficulty: 'Principal'
      },
      {
        q: 'Why does `*.corp.example` fail on `app.eu.corp.example` and `corp.example`?',
        a: 'Per RFC 6125, a wildcard `*` matches **exactly one** leftmost DNS label; matching `app.eu.corp.example` requires `*.eu.corp.example`, and matching the bare apex requires an explicit `DNS:corp.example` SAN entry.',
        difficulty: 'Senior'
      },
      {
        q: 'How do you catch a private-key mismatch or missing intermediate BEFORE cutting over TLS on F5 or Ingress?',
        a: 'Compare SHA-256 public keys (`openssl x509 -pubkey` vs `openssl pkey -pubout`) AND run `openssl s_client -CAfile root-only.pem` against staging confirming `Verify return code: 0 (ok)` with `depth=1` printed cleanly.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Catching Missing Intermediates & Dual-EKU Mistakes with OpenSSL',
      objectives: ['Use `-CAfile root-only.pem` to expose hidden missing-intermediate bugs.', 'Build a compliant SAN + dual-EKU CSR configuration.'],
      steps: [
        'Run `openssl x509 -pubkey` vs `openssl pkey -pubout` verification checks on synthetic files.',
        'Modify `san-csr.cnf` cleanly to include `DNS.1`, `DNS.2`, `IP.1`, and `serverAuth, clientAuth`.'
      ]
    },
    references: [
      { label: 'OpenSSL X509 & s_client Verification Manual', url: 'https://docs.openssl.org/master/man1/openssl-s_client/' },
      { label: 'RFC 5280 Internet X.509 PKI Extensions (SAN & EKU)', url: 'https://datatracker.ietf.org/doc/html/rfc5280' }
    ]
  });

  addTopic(catPKI, subPKI, {
    id: 'svc-pki-crl-ocsp-stapling-deprecation',
    title: 'Revocation Mechanics: `CDP`/CRL, OCSP vs OCSP Stapling, Public OCSP Deprecation & Air-Gapped Failure Modes',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['PKI', 'CRL', 'OCSP', 'OCSP Stapling', 'LetsEncrypt', 'Revocation'],
    designBrief: 'Distinguish CRLs from OCSP and OCSP Stapling cleanly, adapt server configs for public CA OCSP shutdowns, and prevent strict-revocation outages in air-gapped or proxy-filtered enterprise zones.',
    overview: 'Certificates expire naturally, yet emergency revocation (**compromised key, fired employee, retired switch**) relies on **CRLs (`CRL Distribution Points`)** or **OCSP (`Online Certificate Status Protocol`)**. Crucially, **public Web PKI shifted sharply away from OCSP**: Let’s Encrypt **shut down OCSP responders in 2025** (moving to CRLs + ultra-short-lived certs) due to OCSP privacy leaks, soft-fail bypasses, and Must-Staple fragility! Meanwhile, inside **enterprise private PKIs (802.1X ISE/ClearPass, VPN, NGFW)**, OCSP + CRL remain essential—where unreachable `http://pki.corp.example/` behind strict air-gapped OT zones or stale OCSP caches triggers silent fail-open holes or sudden mass EAP-TLS authentication outages!',
    keyConcepts: [
      {
        term: 'Base CRL + Delta CRL vs Real-Time OCSP Responder',
        detail: '**CRL** is a signed list of revoked serial numbers downloaded periodically (`e.g. Base 7d + Delta 1d`); large enterprises risk multi-megabyte CRL downloads if not pruned. **OCSP** answers single-serial status queries (`Good`/`Revoked`/`Unknown`) in milliseconds via compact signed assertions.'
      },
      {
        term: 'OCSP Stapling (`TLS Status Request` Extension)',
        detail: 'Instead of thousands of browsers calling the CA’s OCSP server directly (leaking browsing history & risking OCSP rate limits), **the web server fetches and caches its own signed OCSP response**, stapling it directly into the `TLS ServerHello/CertificateStatus` handshake!'
      },
      {
        term: 'Public Web PKI Shift: Let’s Encrypt OCSP Shutdown & `Must-Staple` Trap',
        detail: 'Let’s Encrypt **deprecated and shut down OCSP** and removed OCSP AIA pointers + `OCSP Must-Staple` support in 2025, relying exclusively on **CRLs** and browser-side aggregated feeds (`CRLite`). Leaving `ssl_stapling on;` or requesting `Must-Staple` against modern Let’s Encrypt certs causes Nginx warnings or total client rejection!'
      },
      {
        term: '`Soft-Fail` vs `Hard-Fail` Revocation Policy on Firewalls / NAC',
        detail: 'Browsers historically **soft-fail** (`allow if OCSP/CRL server times out`—making OCSP easy to DDoS bypass!). Enterprise VPN/ISE/Zero-Trust gateways configured for **Strict (`Hard-Fail`) CRL/OCSP checks** immediately lock out EVERY legitimate user if the internal IIS CDP/OCSP responder goes down or its CRL `NextUpdate` expires!'
      }
    ],
    architectureDetails: [
      'Why Expired `NextUpdate` on an Offline Root CRL Silently Kills Issuing Sub-CAs: Even when the Sub-CA certificate has 8 years left, if your semi-annual Offline Root CRL hits its `NextUpdate` timestamp without being refreshed on `http://pki.corp.example/`, **strict Windows/ISE/PAN-OS clients mark the entire Sub-CA chain as `RevocationOffline` and break every workstation auth!** Always set proactive **30-day advance monitoring** on ALL CRL `NextUpdate` timestamps (`not just leaf cert expiry`!).',
      'Air-Gapped OT / DMZ VLAN CRL Access: Isolated OT/ICS firewalls inspecting mTLS or NAC certs either need narrow read-only HTTP proxy access (`TCP/80`) to redundant CDP/CRL mirrors or manual pre-staged CRL bundles.',
      'Preconditions & Operational Risk Warning: Never deploy **`OCSP Must-Staple`** on internal or ACME certs without confirming every CDN/LB proxy reliably refreshes stapled responses BEFORE expiration—and NEVER request `Must-Staple` on Let’s Encrypt profiles! Monitor both **CRL `NextUpdate`** AND **OCSP Signing Certificate expiry**.',
      'Deterministic Rollback: If strict CRL checking triggers a mass outage due to an expired CRL or unreachable IIS VIP, update the CRL immediately (`certutil -crl` + copy to web servers); as a controlled emergency mitigation only under CISO approval, temporarily step NAC/Gateway from `Hard-Fail` to `Best-Effort` while restoring CDP availability.'
    ],
    cliConfigs: [
      {
        title: 'Inspect Live CRL Expiry (`NextUpdate`) & OCSP Stapling Response (`openssl`)',
        platform: 'Revocation Health & Stapling Audit CLI (Read-Only)',
        code: `# 1. Download HTTP CRL (DER or PEM) and verify issuer signature + NextUpdate deadline:
curl -s http://pki.corp.example/pki/Corp-Root-CA.crl -o root.crl
openssl crl -inform DER -in root.crl -noout -lastupdate -nextupdate
# CRITICAL: Alert if NextUpdate is < 14 days away (Root CRL expiry kills Sub-CA validation!)

# 2. Verify whether a public/internal web server actually sends an OCSP Stapled response:
openssl s_client -connect app.corp.example:443 -servername app.corp.example -status </dev/null 2>/dev/null | grep -A 6 "OCSP Response Status"
# (Expect "OCSP Response Status: successful (0x0)" where OCSP is still active; "no response sent" on OCSP-less CRL-only certs)`
      },
      {
        title: 'Query Internal Private PKI OCSP Responder Explicitly (Read-Only)',
        platform: 'OpenSSL OCSP Responder Diagnostic',
        code: `# Verify Enterprise OCSP Responder directly with leaf + issuer PEM:
openssl ocsp -issuer subca.pem -cert server-leaf.pem -url http://ocsp.corp.example/ocsp -resp_text | grep -E "Cert Status|This Update|Next Update"`
      }
    ],
    expected: 'Simulated evidence: `openssl crl -noout -lastupdate -nextupdate` prints `Next Update` safely weeks ahead, while `openssl ocsp` returns `Cert Status: good` (and `Cert Status: revoked` immediately after revoking a compromised leaf serial in AD CS).',
    comparisonTable: {
      title: 'Certificate Revocation Mechanisms Compared (2026–2027 Reality)',
      headers: ['Mechanism', 'Client Traffic Pattern', 'Privacy & Availability Risk', 'Current Enterprise / Web Status'],
      rows: [
        ['**Base + Delta CRL (`HTTP`)**', 'Client downloads periodic list', 'Zero client browsing leak; watch large file sizes & `NextUpdate` expiry', '**Primary Web PKI fallback** + mandatory baseline in Private PKI'],
        ['**Direct OCSP**', 'Client queries CA per TLS session', 'Leaks visited domain IP to CA; fails on air-gapped VLANs', '**Deprecated on Let’s Encrypt**; still used in Private AD CS / ISE'],
        ['**OCSP Stapling**', 'Server attaches signed response', 'Breaks site completely if `Must-Staple` set & responder offline', 'Disabling on Let’s Encrypt origins; optional on commercial CAs'],
        ['**Short-Lived Certs (`<= 7–47d`)**', 'No revocation check needed (`6–10d`)', 'Requires rock-solid 100% automated ACME renewal', 'Modern Web PKI standard direction']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Every Windows workstation and Cisco 802.1X client fails EAP-TLS authentication simultaneously Monday at 00:01 across all sites',
        causes: [
          'The **Offline Root CA’s 6-month CRL expired (`NextUpdate` passed)** over the weekend because nobody powered on the Root CA to resign and upload a fresh CRL to `http://pki.corp.example/`!'
        ],
        resolution: [
          'Power on Offline Root CA immediately, run `certutil -crl`, copy the signed `.crl` to all HTTP CDP servers, verify `openssl crl -noout -nextupdate`, and add `NextUpdate` expiry monitoring.'
        ]
      },
      {
        symptom: 'Nginx error logs flood with `OCSP responder not specified` / stapling warnings after renewing Let’s Encrypt certs',
        causes: [
          'Let’s Encrypt removed OCSP URLs from issued certificates as part of its 2025 OCSP shutdown, while legacy Nginx `ssl_stapling on;` config expected an AIA OCSP URI.'
        ],
        resolution: [
          'Remove `ssl_stapling on;` / `ssl_stapling_verify on;` on Let’s Encrypt vhosts and confirm no `OCSP Must-Staple` flags remain in Certbot/acme.sh flags.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why did Let’s Encrypt deprecate and shut down **OCSP** in favor of **CRLs + short-lived certificates**, and how does that affect Nginx configs?',
        a: 'Real-time OCSP leaks user IP + visited domains to the CA, suffers availability bottlenecks, and causes fragile `Must-Staple` failures. Let’s Encrypt removed OCSP AIA URIs completely—so `ssl_stapling on` and `Must-Staple` must be removed from ACME vhosts in favor of CRLs / short-lived profiles.',
        difficulty: 'Principal'
      },
      {
        q: 'Explain why an expired **Offline Root CRL (`NextUpdate`)** breaks every machine certificate even if the Sub-CA and leaf certificates still have years of validity left.',
        a: 'Strict revocation verification requires proving *every* link in the chain (including the Issuing Sub-CA!) is unrevoked; when the Root CRL passes `NextUpdate`, clients can no longer trust the Sub-CA’s revocation state and reject the entire chain.',
        difficulty: 'Principal'
      },
      {
        q: 'What is the trade-off between **Soft-Fail** and **Hard-Fail** CRL/OCSP checking on an enterprise VPN or NAC appliance?',
        a: '`Hard-Fail` prevents compromised/revoked certs from authenticating during a responder outage—but turns any internal HTTP CDP/OCSP outage into a company-wide login outage. `Soft-Fail` preserves uptime during PKI hiccups at the cost of allowing revoked certs if an attacker blocks CRL fetches.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Monitoring CRL `NextUpdate` Cliffs & Auditing OCSP Stapling',
      objectives: ['Parse Base/Root CRL expiration dates automatically with `openssl crl`.', 'Detect stale OCSP stapling or removed OCSP AIA extensions.'],
      steps: [
        'Run `openssl crl -noout -lastupdate -nextupdate` and compute remaining hours before expiration.',
        'Use `openssl s_client -status` to distinguish stapled OCSP responses from CRL-only certificates.'
      ]
    },
    references: [
      { label: 'Let’s Encrypt: Ending OCSP Service & Short-Lived Certs', url: 'https://letsencrypt.org/2024/12/05/ending-ocsp/' },
      { label: 'IETF RFC 6960 — X.509 Online Certificate Status Protocol (OCSP)', url: 'https://datatracker.ietf.org/doc/html/rfc6960' }
    ]
  });

  addTopic(catPKI, subPKI, {
    id: 'svc-pki-scep-ndes-est-acme-automation',
    title: 'Automated Certificate Enrollment Protocols: `SCEP`/`NDES` vs `EST` (RFC 7030) vs `ACME` (RFC 8555)',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['PKI', 'SCEP', 'NDES', 'EST', 'ACME', 'RFC 8555', 'RFC 7030'],
    designBrief: 'Choose the right enrollment protocol per fleet (MDM Intune/Jamf, Cisco IOS-XE, Linux/Kubernetes), understand ACME HTTP-01 vs DNS-01 vs TLS-ALPN-01 constraints, and replace legacy NDES safely.',
    overview: 'Manual CSR pasting into web forms guarantees midnight certificate expirations! Modern networks automate enrollment across three distinct protocol families: (1) **`SCEP` / Microsoft `NDES`** (legacy HTTP-based polling still widely used by Intune/Jamf MDM and older Catalyst IOS switches via one-time challenge passwords), (2) **`EST` (Enrollment over Secure Transport — RFC 7030)** (TLS-secured modern replacement using native HTTPS client auth/basic auth + automatic renewal for Catalyst 9800/SD-WAN/IoT!), and (3) **`ACME` (RFC 8555)** (`Certbot`, `cert-manager`, `Step-CA`, AD CS ACME gateways) automating both public and internal enterprise servers via **`HTTP-01`**, **`DNS-01`**, or **`TLS-ALPN-01`** challenges.',
    keyConcepts: [
      {
        term: '`SCEP` / `NDES` (Legacy Workhorse with Static/Time-Limited Passwords)',
        detail: 'Built over plain HTTP (payloads CMS-wrapped), relying on shared challenge passwords (`NDES` Policy Module bridges Intune SCEP profiles to AD CS!). Weaknesses: single-purpose template restriction inside NDES (`IIS AppPool` often needs tuning), no native TLS client-cert renewal semantics compared to EST.'
      },
      {
        term: '`EST` (`RFC 7030` — Modern Network/IoT Successor to SCEP)',
        detail: 'Runs directly over **HTTPS (`/.well-known/est/...`)** using TLS 1.2+, supports seamless **`simplereenroll`** (renewing via existing device cert `mTLS`!), server-side keygen, and strong hardware-anchored onboarding (`Cisco Catalyst 9000 / SD-WAN / ClearPass EST`).'
      },
      {
        term: '`ACME` (`RFC 8555`) Challenge Matrix: `HTTP-01` vs `DNS-01` vs `TLS-ALPN-01`',
        detail: '**`HTTP-01`**: CA fetches `http://<domain>:80/.well-known/acme-challenge/...` (requires public port `80` open, NO wildcards!). **`DNS-01`**: Client writes `TXT _acme-challenge.<domain>` via DNS API (`Infoblox/BlueCat/Route53/Cloudflare`) — **mandatory for Wildcards (`*.corp.example`) and internal firewalled servers**! **`TLS-ALPN-01` (`RFC 8737`)**: proves control inside TLS `443` ALPN (`acme-tls/1`) when port `80` is blocked.'
      },
      {
        term: 'Internal Enterprise `ACME` (`step-ca` / Venafi / DigiCert / AD CS Gateways)',
        detail: 'Don’t limit ACME to Let’s Encrypt! Running internal **Smallstep `step-ca`**, **HashiCorp Vault PKI ACME**, or **AD CS ACME** gives Kubernetes (`cert-manager`) and Linux Nginx servers native 30–90 day zero-touch private TLS certs.'
      }
    ],
    architectureDetails: [
      'Least-Privilege DNS-01 Security Pattern: Never give a web server full write access to your entire corporate DNS zone (`corp.example`) just to solve `DNS-01`! Instead, create a static **`CNAME _acme-challenge.app.corp.example -> app-challenge.acme-sandbox.corp.example`**, restricting the ACME API token strictly to the isolated `acme-sandbox` zone!',
      'NDES / Intune Connector Split-DMZ Security: Never expose the AD CS server directly to the Internet for BYOD/remote MDM laptops; run the **Microsoft Intune Certificate Connector / NDES** strictly outbound-polled via Azure Application Proxy or Intune Connector (`0` inbound ports)!',
      'Preconditions & Operational Risk Warning: Before deploying `HTTP-01` behind a WAF/CDN/SSO proxy (like Cloudflare Access or F5 APM), verify `/.well-known/acme-challenge/` is exempted from SAML redirects (`302` to Okta breaks HTTP-01 validation instantly!). For `DNS-01`, confirm authoritative DNS propagation sleep (`propagation_seconds`) matches Infoblox/Route53/Cloudflare sync latency.',
      'Deterministic Rollback: Renewals via ACME/EST write atomic staging files and test `nginx -t` / Kubernetes Secret swap before reloading; if an automated renewal fails, alerts fire at **`33%` remaining validity (`~30 days` on a 90d cert)** leaving ample manual/fallback recovery time.'
    ],
    cliConfigs: [
      {
        title: 'ACME `DNS-01` Safe CNAME Delegation Verification & Certbot Dry-Run (Read-Only / Staging)',
        platform: 'ACME CLI (`certbot` + `dig`) on Linux Host',
        code: `# 1. Verify CNAME delegation redirecting _acme-challenge into isolated DNS sandbox zone:
dig +short _acme-challenge.api.corp.example TXT

# 2. Always test renewal logic against Staging ACME endpoint BEFORE hitting production rate limits!
certbot certonly --dry-run --dns-route53 -d api.corp.example -d "*.api.corp.example"

# 3. Inspect ACME timer / systemd auto-renewal status & post-deploy reload hook:
systemctl list-timers | grep certbot
certbot certificates`
      },
      {
        title: 'Cisco IOS-XE Trustpoint Enrollment Pattern via EST (`RFC 7030`) vs SCEP',
        platform: 'Cisco IOS-XE PKI Trustpoint Reference (Catalyst 9300/9500)',
        code: `crypto pki trustpoint CORP-EST-CA
 enrollment mode ra
 enrollment url https://est.corp.example:443/.well-known/est
 subject-name CN=cat9300-core-01.corp.example
 revocation-check crl
 rsakeypair CAT9300-KEY 2048
! Automatically re-enrolls at ~80% lifetime using existing mTLS device certificate:
 auto-enroll 80`
      }
    ],
    expected: 'Simulated evidence: `certbot certonly --dry-run` validates TXT ownership in the delegated `acme-sandbox` zone cleanly without wildcard zone permissions; IOS-XE `show crypto pki certificates` displays `CORP-EST-CA` with `auto-enroll 80` active.',
    comparisonTable: {
      title: 'Certificate Automation Protocols Compared',
      headers: ['Protocol', 'Transport Security', 'Wildcards (`*.domain`) / Air-Gapped?', 'Primary Enterprise Ecosystem'],
      rows: [
        ['**`SCEP` / `NDES`**', 'HTTP + CMS envelope (challenge password)', 'Internal MDM/switches via NDES', 'Intune MDM, Jamf, legacy Catalyst IOS'],
        ['**`EST` (`RFC 7030`)**', '**HTTPS (`TLS 1.2+` + `mTLS` re-enroll)**', 'Internal infrastructure & IoT', 'Modern Cisco Catalyst/SD-WAN, Aruba, OT/IoT gateways'],
        ['**`ACME HTTP-01`**', 'ACME HTTPS + plain port `80` HTTP check', '**No wildcards**; needs public `:80`', 'Public web servers directly facing Internet'],
        ['**`ACME DNS-01`**', 'ACME HTTPS + DNS `TXT` API update', '**Yes (Wildcards + Internal)**', 'Private K8s `cert-manager`, Infoblox/Route53/Cloudflare automation']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ACME `HTTP-01` renewal fails every 60 days on a web portal fronted by Cloudflare Access or F5 APM SSO',
        causes: [
          'The SSO / Zero-Trust gateway intercepted `GET /.well-known/acme-challenge/<token>` and returned `302 Redirect -> IdP Login Page` instead of letting the challenge token reach the origin.'
        ],
        resolution: [
          'Switch to **`ACME DNS-01`** (with delegated `_acme-challenge` CNAME) OR add an explicit bypass policy strictly for `/.well-known/acme-challenge/*`.'
        ]
      },
      {
        symptom: 'New Windows laptops fail SCEP certificate enrollment via Intune NDES after adding a multi-template config',
        causes: [
          'Standard NDES IIS server accepts only a single static enrollment template unless extended via Intune SCEP Policy Module or dedicated NDES instances.'
        ],
        resolution: [
          'Audit NDES Event Viewer (`Microsoft-Windows-NetworkDeviceEnrollmentService`) + `MSCEP` registry template permissions (`User`/`Machine` matching Intune profile).'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why is **`EST (RFC 7030)`** architecturally superior to **`SCEP`** for modern Cisco Catalyst / SD-WAN / IoT fleets?',
        a: 'EST runs natively over HTTPS (`TLS 1.2+`), eliminates plain HTTP polling + clunky challenge password hacks during renewal by leveraging `mTLS` with the expiring device certificate (`simplereenroll`), and supports server-side key generation and ECC seamlessly.',
        difficulty: 'Principal'
      },
      {
        q: 'How do you allow **`ACME DNS-01`** automation on 50 web servers **without giving web servers write API keys to your main corporate DNS zone**?',
        a: 'Delegate **`_acme-challenge.app.corp.example CNAME -> app.acme-sandbox.corp.example`**, storing only TXT records inside the isolated `acme-sandbox` zone so compromised web app credentials can never alter `A`/`MX`/`NS` records in `corp.example`!',
        difficulty: 'Principal'
      },
      {
        q: 'When must you choose **`DNS-01`** instead of **`HTTP-01`** or **`TLS-ALPN-01`**?',
        a: 'Whenever issuing wildcard certificates (`*.corp.example`), issuing certs to internal servers behind firewalls unreachable on ports `80/443`, or behind SSO/Zero Trust proxies that intercept HTTP paths.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Least-Privilege ACME `DNS-01` CNAME Design & EST Auto-Enroll Audit',
      objectives: ['Eliminate full-zone DNS write tokens via `_acme-challenge` CNAME delegation.', 'Verify staging dry-run safety before public ACME runs.'],
      steps: [
        'Trace `dig _acme-challenge.api.corp.example TXT` across a CNAME into `acme-sandbox.corp.example`.',
        'Verify `auto-enroll 80` and `revocation-check` parameters on a Catalyst IOS-XE EST trustpoint.'
      ]
    },
    references: [
      { label: 'Let’s Encrypt ACME Challenge Types (RFC 8555)', url: 'https://letsencrypt.org/docs/challenge-types/' },
      { label: 'RFC 7030 Enrollment over Secure Transport (EST)', url: 'https://datatracker.ietf.org/doc/html/rfc7030' }
    ]
  });

  addTopic(catPKI, subPKI, {
    id: 'svc-pki-eap-tls-adcs-intune-nac',
    title: 'Enterprise NAC PKI: AD CS + Intune/Jamf Device Certs for `802.1X EAP-TLS` (Cisco ISE & Aruba ClearPass)',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['PKI', '802.1X', 'EAP-TLS', 'Cisco ISE', 'Aruba ClearPass', 'Intune'],
    designBrief: 'Connect corporate PKI cleanly to 802.1X EAP-TLS NAC (ISE & ClearPass), preserve AD/Entra Strong Certificate Mapping (KB5014754 SID), and avoid silent Wi-Fi/wired auth outages.',
    overview: 'Passwordless **802.1X `EAP-TLS`** (mutual certificate authentication between endpoint and RADIUS PSN/CPPM) is the gold standard for enterprise campus NAC and WPA3 Enterprise Wi-Fi—immune to password changes and NTLM theft! Yet `EAP-TLS` fails abruptly across large organizations due to three PKI pitfalls: (1) **RADIUS server cert missing Intermediate CA or `serverAuth` EKU** (`iOS/macOS/Android` abort instantly unless MDM trusts the Root + Server CN!), (2) **Intune SCEP/PKCS certs failing Microsoft Strong Certificate Mapping (`KB5014754` SID URI extension)** after Entra-joined Windows hardening, and (3) **ClearPass/ISE missing the Offline Root CRL** during strict OCSP/CRL checks!',
    keyConcepts: [
      {
        term: 'Mutual Chain Validation: Supplicant Checks RADIUS vs RADIUS Checks Supplicant',
        detail: '**Phase A**: Endpoint validates Cisco ISE / ClearPass `EAP Authentication` cert against its MDM-pushed **Trusted Root** + **SAN matching RADIUS FQDN** (`ise-psn01.corp.example`). **Phase B**: ISE/ClearPass validates the endpoint’s Machine Cert against its **Trusted Certificates Store** (Root + Sub-CA) + `CRL/OCSP` + `clientAuth` EKU!'
      },
      {
        term: 'Microsoft Strong Certificate Mapping (`KB5014754` — ObjectSID URI SAN)',
        detail: 'For Entra-hybrid or AD domain-joined laptops performing Kerberos/AD attribute lookup, Windows enforces **Strong Mapping** (an explicit `URI:tag:microsoft.com,2022-09-14:sid:<S-1-5-21-...>` SAN extension inside SCEP/AD CS certs) before AD trusts the cert cleanly!'
      },
      {
        term: 'Cisco ISE / Aruba ClearPass Dual-Cert Split & Renewal Zero-Drop',
        detail: 'Maintain dedicated **EAP-TLS RADIUS certs** separate from Admin Portal GUI certs! When renewing ISE/ClearPass EAP certs, keep the Root CA trust untouched on endpoints via MDM so new ISE SAN certs signed by the same trusted Sub-CA seamlessly rotate without touching 10,000 laptops.'
      },
      {
        term: 'Machine (`Computer`) vs User Certificate Auth & Pre-Logon (`TEAP`/`Chaining`)',
        detail: 'Deploying **Machine Certificates** lets laptops join Wi-Fi/wired VLANs *before* user Windows login (`GPO/Intune sync`), whereas **`TEAP` (`EAP-Chaining`)** validates *both* Machine Cert + User Cert inside one TLS tunnel for strict BYOD vs Corp enforcement.'
      }
    ],
    architectureDetails: [
      'Why Suppressing `"Validate Server Certificate"` on Windows Supplicants Invites Rogue AP Credential Theft: Never disable server certificate verification in Intune/GPO Wi-Fi profiles—always pin the exact **Root CA** AND explicit **`ise*.corp.example` / `cppm*.corp.example` RADIUS Server Name list** so a rogue Evil-Twin AP presenting a valid Let’s Encrypt cert for `evil.com` is rejected immediately!',
      'Non-AD Intune Cloud-Only (`Entra-Joined`) Devices on ISE/ClearPass: Since Entra-joined laptops do NOT have a local Active Directory computer account for `AD Lookup`, configure ISE/ClearPass to evaluate **`Certificate SAN / Subject` + `Intune/Jamf MDM API`** posture lookup rather than failing AD computer lookup!',
      'Preconditions & Operational Risk Warning: Never revoke or replace an Issuing Sub-CA used by 802.1X endpoints before pushing the new Root/Sub-CA via MDM to **99%+ of fleet** (`GPO` + `Intune` + `Jamf`), and never enforce **`Hard-Fail` CRL/OCSP** on ISE/ClearPass without verifying HTTP CRL auto-download succeeds across every PSN/Publisher node!',
      'Deterministic Rollback: Keep an emergency **PSK / MAB onboarding VLAN** or secondary RADIUS EAP certificate profile staged during ISE/ClearPass cert rotation; on Intune Wi-Fi profile rollouts, pilot strictly on an IT Test AD/Entra group before enterprise-wide assignment.'
    ],
    cliConfigs: [
      {
        title: 'Inspect Machine `EAP-TLS` Certificate Extensions, EKU & KB5014754 SID Mapping',
        platform: 'Windows Client (`certutil`) & OpenSSL Audit (Read-Only)',
        code: `# 1. Inspect Local Computer Machine Certificate used by Windows 802.1X Supplicant:
certutil -store My

# 2. Verify clientAuth EKU, SAN DNS/UPN, and Microsoft Strong Mapping SID URI via OpenSSL:
openssl x509 -in laptop-machine.pem -noout -text | grep -A 8 -E "Subject Alternative Name|Extended Key Usage|CRL Distribution"
# Expected for AD Strong Mapping:
#   X509v3 Extended Key Usage: TLS Web Client Authentication
#   URI:tag:microsoft.com,2022-09-14:sid:S-1-5-21-...`
      },
      {
        title: 'Verify Cisco ISE / ClearPass RADIUS EAP Chain Presented on Wire (Read-Only Probe)',
        platform: 'Linux Workstation (`eapol_test` / `openssl` Simulation)',
        code: `# Test ClearPass / ISE EAP-TLS RADIUS certificate chain reachability & HTTP CRL download directly from NAC node context:
curl -sI http://pki.corp.example/pki/Corp-Issuing-SubCA.crl | head -n 5
# Confirm HTTP 200 OK with no proxy redirect so ISE/CPPM CRL background downloader succeeds!`
      }
    ],
    expected: 'Simulated evidence: `certutil -store My` confirms a valid Machine Cert carrying `Client Authentication (1.3.6.1.5.5.7.3.2)` and KB5014754 SID URI, while ISE/ClearPass Live Logs report `Authentication Succeeded (EAP-TLS)` after downloading the Sub-CA CRL cleanly over plain HTTP.',
    comparisonTable: {
      title: '802.1X `EAP-TLS` Failure Matrix (Supplicant vs NAC/PKI)',
      headers: ['Failure Stage', 'Observed Symptom', 'Root PKI Cause', 'Resolution'],
      rows: [
        ['**Client Rejects RADIUS**', 'Windows/macOS prompts `"Trust certificate?"` or drops instantly', 'RADIUS cert missing Sub-CA, wrong SAN, or MDM lacks Root/CN pin', 'Deploy Root CA + explicit RADIUS SANs via Intune/Jamf; check `fullchain`'],
        ['**NAC Rejects Client Cert**', 'ISE/ClearPass logs `Unknown CA` or `CRL Download Failed`', 'NAC Trust Store lacks Sub-CA or cannot reach HTTP `CDP` URL', 'Import Root + Sub-CA to ISE/CPPM Trusted Certs & allow HTTP `:80` to CDP'],
        ['**Strong Mapping Failure (`KB5014754`)**', 'AD lookup rejects valid SCEP Machine Cert', 'SCEP cert lacks `URI:tag:microsoft.com,2022-09-14:sid:...` SAN', 'Update Intune SCEP template to embed `{{User/Device SID}}` URI'],
        ['**Cloud-Only Entra Device**', '`EAP-TLS` succeeds TLS, then `Authorization Denied`', 'ISE/CPPM attempted AD `SamAccountName` lookup for Entra-only PC', 'Route Entra-joined certs via **MDM API / Certificate SAN** AuthZ rule']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Windows laptops stop connecting to corporate `EAP-TLS` Wi-Fi silently right after Domain Controllers install Microsoft Strong Mapping enforcement',
        causes: [
          'Legacy Intune/NDES SCEP device certificates lack the **`URI:tag:microsoft.com,2022-09-14:sid:<ObjectSID>`** extension required by `KB5014754`.'
        ],
        resolution: [
          'Update the Intune SCEP Wi-Fi/Trusted profile to inject the AD ObjectSID URI SAN cleanly and trigger MDM cert renewal.'
        ]
      },
      {
        symptom: 'macOS & iOS endpoints accept new ISE PSN certs in Lab, yet drop `EAP-TLS` in production while Windows keeps working',
        causes: [
          'Apple TLS enforces stricter checks: missing Intermediate CA on ISE, `> 825`-day (now `398`-day) server leaf validity, or missing server FQDN inside MDM `Trusted Server Certificate Names`!'
        ],
        resolution: [
          'Ensure ISE EAP cert validity `<= 397 days`, `SAN` matches FQDN, full Intermediate chain is bound on ISE, and iOS/macOS MDM profile explicitly lists ISE FQDNs.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why must an Intune/Jamf `802.1X EAP-TLS` profile **pin BOTH the Trusted Root CA AND explicit RADIUS Server Names**?',
        a: 'Pinning only a public Root CA (or leaving `"Validate Server Certificate"` unchecked) allows an attacker’s Evil-Twin AP to present any trusted cert (`evil.com`) and hijack enterprise EAP negotiations or user trust.',
        difficulty: 'Principal'
      },
      {
        q: 'What breaks `EAP-TLS` on **Entra-ID Cloud-Only (`non-AD`)** laptops when connecting to legacy Cisco ISE or Aruba ClearPass policies?',
        a: 'ISE/ClearPass frequently succeeds the TLS handshake (`EAP-TLS` cert valid) and then fails **Identity Lookup** if its policy looks up the cert’s `SAN`/`CN` strictly inside on-prem Active Directory—cloud-only devices need MDM API (`Intune`/`Jamf`) integration or pure certificate SAN role mapping.',
        difficulty: 'Principal'
      },
      {
        q: 'How do Apple iOS/macOS strict TLS requirements catch engineers off guard during Cisco ISE or Aruba ClearPass certificate renewal?',
        a: 'Apple silently drops server certs issued after 2020 exceeding **`398 days` validity**, missing `DNS:` SAN matching, or missing `serverAuth` EKU—even when Windows supplicants tolerate them.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Audit Endpoint `EAP-TLS` Certs & NAC CRL Reachability',
      objectives: ['Validate `clientAuth` EKU, SID URI SAN, and CDP HTTP downloadability.', 'Ensure `<= 397`-day RADIUS server cert compliance for macOS/iOS fleets.'],
      steps: [
        'Inspect a sample machine cert extension block for `TLS Web Client Authentication` and `URI:...sid:...`.',
        'Test plain HTTP CDP reachability from the NAC subnet without proxy interference.'
      ]
    },
    references: [
      { label: 'Microsoft KB5014754 Strong Certificate Mapping on AD CS', url: 'https://support.microsoft.com/en-us/topic/kb5014754-certificate-based-authentication-changes-on-windows-domain-controllers-ad2c23b0-15d8-4340-a468-4d4f3b188f16' },
      { label: 'Cisco ISE 3.3 Admin Guide — Secure Wired Access & EAP-TLS', url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html' }
    ]
  });

  addTopic(catPKI, subPKI, {
    id: 'svc-pki-tls-proxy-subca-pinning-rotation',
    title: 'TLS Inspection Proxy PKI: Dedicated Issuing Sub-CA, Certificate Pinning Failures & Zero-Drop Rotation',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['PKI', 'TLS Inspection', 'Proxy Sub-CA', 'Palo Alto', 'Zscaler', 'Pinning'],
    designBrief: 'Sign enterprise TLS inspection (PAN-OS, FortiGate, Zscaler, Netskope) safely with a dedicated pathlen-constrained Sub-CA, resolve CLI/pinning errors cleanly, and rotate Sub-CAs without breaking traffic.',
    overview: 'Every NGFW or SSE TLS proxy (`Palo Alto Forward Trust`, `FortiGate Deep Inspection`, `Zscaler Custom Root`, `Netskope Intermediate`) performs dynamic on-the-fly **Sub-CA leaf minting**—signing synthetic certs matching each destination website in microseconds! Signing that proxy Sub-CA directly off your **Production Enterprise Issuing CA without path-length/NameConstraints guards**, skipping deployment of the **Untrust CA** (on PAN-OS!), or rotating an expiring proxy Sub-CA without staggered MDM trust pre-distribution triggers instant company-wide `SEC_ERROR_UNKNOWN_ISSUER` blackouts!',
    keyConcepts: [
      {
        term: 'Dedicated TLS-Proxy Sub-CA (`BasicConstraints: CA=TRUE, pathlen:0`)',
        detail: 'Always issue a dedicated **`pathlen:0` Sub-CA** chained to your trusted **Enterprise Root CA** strictly for firewall/SSE decryption (`never let a firewall mint further Sub-CAs!`). Because endpoints ALREADY trust your Enterprise Root CA via GPO/MDM, **zero extra Root CA push is needed** as long as the firewall serves `[Synthetic Leaf + Proxy Sub-CA]`!'
      },
      {
        term: 'PAN-OS Dual-CA Split (`Forward Trust` vs `Forward Untrust`)',
        detail: 'Palo Alto requires **TWO separate CA certs**: **Forward Trust** (signed by your trusted Enterprise Root—given to endpoints for valid public certs) and **Forward Untrust** (intentionally **untrusted** self-signed CA used strictly when the real upstream website’s cert is expired/self-signed/untrusted, preserving browser red warnings!).'
      },
      {
        term: 'CLI Runtime Trust Stores (`certifi`, Java `cacerts`, Node, Docker, Git)',
        detail: 'OS trust stores (`Windows CertMgr`, `macOS Keychain`) cover Chrome/Edge/Safari, whereas **Python `pip/requests` (`certifi`), Node.js (`NODE_EXTRA_CA_CERTS`), Java (`keytool`), Docker, and `wsl2`** use private CA bundles—failing TLS inspection immediately unless provisioned automatically via MDM scripts.'
      },
      {
        term: 'Certificate Pinning vs mTLS Breakage Under Decryption',
        detail: 'Two hard technical limits to SSL MITM: (1) **Hardcoded Public-Key Pinning** (`banking updaters`, `Zoom/Apple`, some SaaS CLI tools), and (2) **Outbound Client `mTLS`** (because proxy MITM terminates TCP/TLS and cannot forward the user’s client private key!). Both MUST be added to `Do-Not-Decrypt` lists!'
      }
    ],
    architectureDetails: [
      'Why Importing Only a Firewall Sub-CA Without the Untrust CA Creates Security Negligence: If you use the same trusted Forward CA to sign forged certs for **expired or self-signed malicious external sites**, employees’ browsers show a clean green padlock on invalid sites—turning the firewall into a blind trust washer!',
      'Seamless Proxy Sub-CA Rotation Workflow: Generate the **New Sub-CA-v2** off the same trusted Root CA (`which endpoints already trust!`), ensure the firewall sends the intermediate chain in TLS `ServerHello`, pilot on a test firewall/SSE group confirming `Verify return code: 0`, then cut over—never cut over to a brand-new **Root CA** on rotation day without 30+ days of prior MDM Root rollout!',
      'Preconditions & Operational Risk Warning: Never push a firewall/SSE TLS inspection key lacking `BasicConstraints: CA=TRUE` (every forged site cert immediately fails chain validation!), never forget to reserve **`Forward Untrust`**, and document all `Do-Not-Decrypt` exclusions for mTLS partner sites, Privacy/Banking categories, and pinned OS updaters.',
      'Deterministic Rollback: Keep the previous `Forward Trust Sub-CA` certificate + key archived securely on the firewall/Panorama/SSE portal; rolling back a broken new Sub-CA activation takes one commit/profile revert.'
    ],
    cliConfigs: [
      {
        title: 'Verify Proxy Forward-Trust Sub-CA `pathlen:0`, Chain & Runtime Stores (`openssl`)',
        platform: 'Workstation & Firewall SSL Inspection Verification (Read-Only)',
        code: `# 1. Inspect firewall/SSE-signed synthetic cert presented to workstation (must show pathlen:0 Proxy Sub-CA in chain!):
openssl s_client -connect example.com:443 -servername example.com -showcerts </dev/null 2>/dev/null | grep -E "s:|i:|Verify return code"

# 2. Verify Proxy Sub-CA certificate has Basic Constraints CA=TRUE, pathlen=0 BEFORE deploying to NGFW/SSE:
openssl x509 -in fw-forward-trust-subca.pem -noout -text | grep -A 3 -E "Basic Constraints|Key Usage"
# Expected: X509v3 Basic Constraints: critical, CA:TRUE, pathlen:0 | Key Usage: Certificate Sign, CRL Sign

# 3. Inject Enterprise Root CA cleanly into developer CLI environments (Linux/macOS/Windows):
export REQUESTS_CA_BUNDLE=/etc/ssl/certs/corp-root-bundle.pem
export NODE_EXTRA_CA_CERTS=/etc/ssl/certs/corp-root-bundle.pem
git config --global http.sslCAInfo /etc/ssl/certs/corp-root-bundle.pem`
      },
      {
        title: 'Java `cacerts` Keytool Injection for Internal JDK Tools Behind TLS Proxy',
        platform: 'Enterprise Java Truststore Provisioning (Synthetic Example)',
        code: `keytool -importcert -noprompt -trustcacerts -alias corp-enterprise-root \
  -file /etc/ssl/certs/corp-root.pem \
  -keystore "$JAVA_HOME/lib/security/cacerts" -storepass changeit`
      }
    ],
    expected: 'Simulated evidence: `openssl x509` confirms `CA:TRUE, pathlen:0` and `Certificate Sign` on the firewall Sub-CA, `openssl s_client` shows browsers + Python (`REQUESTS_CA_BUNDLE`) returning `Verify return code: 0 (ok)` seamlessly across rotated Sub-CAs without pushing a new Root CA.',
    comparisonTable: {
      title: 'TLS Proxy Failure Patterns & Engineering Fixes',
      headers: ['Failure Pattern', 'Error Signal on Endpoint', 'Exact Root Cause', 'Clean Resolution'],
      rows: [
        ['**Missing `CA:TRUE` on Proxy Cert**', 'Every HTTPS site fails `MOZILLA_PKIX_ERROR_CA_CERT_USED_AS_END_ENTITY` / invalid CA', 'Imported a standard server cert instead of Sub-CA (`Certificate Sign`) to NGFW', 'Issue dedicated `CA:TRUE, pathlen:0, keyCertSign` Sub-CA'],
        ['**Outbound Client `mTLS` Broken**', 'Partner API returns `400 No required SSL certificate sent`', 'Proxy intercepted TLS and stripped/could not replay endpoint private key', 'Add partner mTLS destination FQDN to **Do-Not-Decrypt**'],
        ['**Browser OK, `pip`/`npm`/`git` Fail**', '`CERTIFICATE_VERIFY_FAILED` in terminal', 'Runtime ships private Mozilla CA bundle ignoring OS store', 'Push Root CA via MDM env vars (`REQUESTS_CA_BUNDLE`, `NODE_EXTRA_CA_CERTS`)'],
        ['**No `Untrust` CA Configured**', 'Expired phishing sites get valid green padlock!', 'Proxy used `Forward Trust` CA to re-sign untrusted upstream certs', 'Bind separate **Forward Untrust CA** strictly for invalid upstream certs']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Partner B2B SFTP/API portal requiring client `mTLS` stops authenticating immediately after enabling SSL Decryption',
        causes: [
          'TLS forward proxy terminated the TLS connection to inspect HTTP payload, preventing the endpoint’s client `mTLS` proof-of-possession signature from reaching the partner server.'
        ],
        resolution: [
          'Exempt all endpoints requiring **client-side `mTLS`** (`partner-mtls.example.com`) cleanly via a top-priority **SSL No-Decrypt** policy.'
        ]
      },
      {
        symptom: 'Browser shows green trust on a deliberately invalid `expired.badssl.com` test page through the firewall',
        causes: [
          'Firewall lacks an explicit **Forward Untrust** CA (or misconfigured decryption profile allowing invalid upstream certs to be signed by `Forward Trust`).'
        ],
        resolution: [
          'Generate an isolated self-signed `Forward Untrust` CA (NEVER pushed to OS trust!) and assign it strictly to untrusted/expired upstream responses.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why must a firewall/SSE TLS inspection engine **never inspect outbound client `mTLS`** sessions?',
        a: 'In mutual TLS, the external server requests a cryptographic signature produced by the endpoint’s private key over the exact handshake transcript; an inline MITM proxy terminates the outer TLS session and cannot forge the client’s private-key proof, breaking authentication unless bypassed via No-Decrypt.',
        difficulty: 'Principal'
      },
      {
        q: 'Explain the purpose of **`pathlen:0`** on a firewall Proxy Sub-CA and why a separate **Forward Untrust CA** is mandatory on Palo Alto.',
        a: '`CA:TRUE, pathlen:0` lets the firewall mint leaf server certs without allowing it to sign rogue intermediate CAs (`blast-radius cap`). The **Forward Untrust CA** ensures expired/rogue upstream server certs remain visibly untrusted in the browser instead of washing them with the trusted enterprise cert!',
        difficulty: 'Principal'
      },
      {
        q: 'If your firewall’s `Forward Trust Sub-CA` expires next month, why does chaining it from a stable **Enterprise Root CA** prevent a desktop outage during rotation?',
        a: 'Because laptops already trust the Enterprise Root CA (`20-year` validity), rotating to `Forward-Trust-SubCA-v2` signed by that same Root requires zero MDM root updates—assuming the firewall presents the new Sub-CA intermediate cleanly in `ServerHello`.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Auditing Firewall Sub-CA Constraints & `badssl.com` Untrust Validation',
      objectives: ['Confirm `BasicConstraints CA:TRUE, pathlen:0` on proxy signing CAs.', 'Verify Python/Node/Java trust injection and `mTLS` no-decrypt exclusions.'],
      steps: [
        'Run `openssl x509 -noout -text` on a synthetic Sub-CA verifying `pathlen:0` and `Certificate Sign`.',
        'Design a validation matrix checking `badssl.com` (`expired`, `self-signed`, `pinning`) before approving decryption rollout.'
      ]
    },
    references: [
      { label: 'Palo Alto PAN-OS SSL Forward Proxy Keys & Forward Untrust CA', url: 'https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/decryption/configure-ssl-forward-proxy' },
      { label: 'Zscaler SSL Inspection & Custom Intermediate CA Guide', url: 'https://help.zscaler.com/zia/about-ssl-inspection' }
    ]
  });

  addTopic(catPKI, subPKI, {
    id: 'svc-pki-short-lived-47day-governance',
    title: 'Private vs Public PKI Governance, CA/B Forum `SC-081v3` (`200 -> 100 -> 47`-Day) & Short-Lived Readiness',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['PKI', 'CLM', 'SC-081v3', '47-Day Certificates', 'Governance', 'Automation', 'ACME'],
    designBrief: 'Prepare enterprise web and security teams for CA/Browser Forum Ballot SC-081v3 (200d -> 100d -> 47d public TLS lifetimes and 10-day domain/IP validation reuse by 2029-03-15), separate public vs private PKI scopes cleanly, and replace manual renewals with automated CLM + live serial checks.',
    overview: 'Under **CA/Browser Forum Ballot SC-081v3** (Sections `4.2.1` and `6.3.2` of the Baseline Requirements), publicly trusted TLS server certificates shrink on a fixed statutory schedule: **`200 days` (`2026-03-15`) -> `100 days` (`2027-03-15`) -> `47 days` (`2029-03-15`)**, while Domain/IP validation data reuse tightens to **`200d -> 100d -> 10 days`**! Note the strict separation: `SC-081v3` binds **publicly trusted CAs only** (NOT internal Private PKI), while recommended renewal timing (`e.g., ~2/3 lifetime or ACME Renewal Information / ARI`) and short-lived profiles (`e.g., 6-day ACME`) are **operational or CA-specific policies**, not uniform industry mandates. Manual ServiceNow ticket renewals cannot survive 47-day public lifecycles—requiring automated `ACME`/CLM, separate **Private PKI** (`no public Certificate Transparency leakage`), percentage alerting (`< 33%`), and live RAM-vs-disk serial verification.',
    keyConcepts: [
      {
        term: 'CA/B Forum Ballot `SC-081v3` Statutory Schedule (`Sections 4.2.1 & 6.3.2`)',
        detail: 'Exact maximum limits for **publicly trusted TLS server certs**: pre-`2026-03-15`: `398d` validity / `398d` Domain/IP reuse; **`2026-03-15`**: `200d` validity / `200d` Domain/IP reuse; **`2027-03-15`**: `100d` validity / `100d` Domain/IP reuse; **`2029-03-15`**: **`47d` maximum validity** / **`10d` maximum Domain/IP validation reuse**. By 2029, automated HTTP-01/DNS-01 re-validation is required continuously (~8+ cycles/yr) because cached DCV expires in `10` days.'
      },
      {
        term: 'Validity vs Domain Reuse vs OV/EV Identity Reuse vs Renewal Targets',
        detail: 'Keep four clocks distinct: (1) **Max Certificate Validity** (`BR 6.3.2`, drops `398->200->100->47d`); (2) **Domain/IP Validation Reuse (`DCV`)** (`BR 4.2.1`, drops `398->200->100->10d`); (3) **Subject Identity Validation Reuse (`OV/EV org details`)** (`BR 4.2.1`, remains up to `398d`, separate from DCV); and (4) **Recommended Renewal Interval** (`~2/3 lifetime` / ACME `ARI` RFC 9773)—an operational retry safety buffer or CA policy, **not** an industry-wide mandatory rule.'
      },
      {
        term: 'Public PKI (`CT` Mandatory) vs Private PKI (`SC-081v3` Exempt)',
        detail: 'CA/B Forum `SC-081v3` and browser **Certificate Transparency (`CT`)** root programs (`crt.sh`) apply strictly to **publicly trusted Web PKI**. **Private Internal PKI** (`AD CS`, `Vault`, `step-ca`) is NOT governed by `SC-081v3`, avoids leaking `.internal` hostnames into public CT logs, and remains governed by enterprise policy + OS client constraints (e.g., Apple `397/398d` TLS leaf cap) and CA-specific operational baselines.'
      },
      {
        term: 'Zero-Spreadsheets Discovery + Percentage CLM (`< 33%` / `< 15%`)',
        detail: 'Track certificates continuously via passive TLS network scanners, cloud APIs (`ACM`, `Key Vault`), and CA-specific rate/ARI monitors checking **both TLS sockets in RAM AND stored K8s/F5/firewall bundles**, alerting by **remaining lifetime percentage (`< 33%` warn, `< 15%` crit)** rather than flat `30 days`.'
      }
    ],
    architectureDetails: [
      'Why `"Flat 30-Day Expiry Alerting"` Breaks on `47`-Day or Short-Lived Certs: A static `"Alert when <= 30 days left"` rule pages SOC immediately when short-lived public certs (`e.g., 47d` or `6d–10d` CA short-lived profiles) or SPIFFE `1h` certs renew! Switch monitoring thresholds to **percentage-of-lifetime (`< 33%` remaining -> warning; `< 15%` -> critical)**.',
      'Domain Validation (`DCV`) Automation & CA-Specific Operational Policies: With `10-day` DCV reuse starting `2029-03-15`, manually approving domain validation emails breaks even **on-demand emergency re-issuance**. Automate `DNS-01` (scoped least-privilege DNS API tokens) or `HTTP-01` challenges alongside **ACME Renewal Information (`ARI`)**—while checking individual CA rate limits and default validity profiles (some CAs offer shorter lifetimes than BR maximums).',
      'Appliances Without Native ACME (`Legacy Firewalls / Appliances`): Front legacy appliances behind **automated Load Balancers / Cloud Edge (`F5 AS3`, `Cloudflare`, `AWS ACM`)** or push certs via **Ansible/REST API (`PAN-OS XML`, `F5 iControl`, `FortiOS API`)** triggered by a central ACME runner (`step`/`certbot` -> Vault -> API deploy)!',
      'Preconditions & Operational Risk Warning: Never cut a production wildcard/LB certificate over to automated renewal without proving the **automated reload hook (`systemctl reload nginx` / `F5 iControl transaction` / `K8s ingress sync`)** updates the live socket in memory—many outages happen when Certbot renewed the file on disk cleanly yet Nginx kept serving the old expired cert in RAM! Deterministic Rollback: Keep pre-renewal certificates in versioned vault/backup secrets alongside automated canary `openssl s_client` serial equality checks immediately after reload.'
    ],
    cliConfigs: [
      {
        title: 'Detect Live-in-RAM vs On-Disk Expired Cert Mismatch & CT Leakage Check',
        platform: 'CLM Audit & Post-Renewal Verification CLI (Read-Only)',
        code: `# 1. Verify on-disk cert serial equals LIVE TLS socket serial in RAM (catches forgotten daemon reloads!):
DISK_SERIAL=$(openssl x509 -in /etc/letsencrypt/live/app.corp.example/cert.pem -noout -serial)
LIVE_SERIAL=$(openssl s_client -connect 127.0.0.1:443 -servername app.corp.example </dev/null 2>/dev/null | openssl x509 -noout -serial)
echo "Disk: $DISK_SERIAL | Live RAM: $LIVE_SERIAL"

# 2. Check proportional remaining lifetime percentage (works cleanly across 200d, 100d, 47d, and 7d tiers!):
openssl x509 -in /etc/letsencrypt/live/app.corp.example/cert.pem -noout -dates`
      },
      {
        title: 'Audit Public Certificate Transparency (`CT`) Exposure for Domain Hygiene (Read-Only)',
        platform: 'CT Log Reconnaissance Hygiene Verification',
        code: `# Security/NetOps teams routinely audit crt.sh JSON API to detect accidental public cert issuance for internal hosts:
# curl -s "https://crt.sh/?q=%25.corp.example&output=json" | jq -r '.[].common_name' | sort -u`
      }
    ],
    expected: 'Simulated evidence: `DISK_SERIAL == LIVE_SERIAL` proves daemon reload pushed the newly renewed certificate into RAM, proportional `< 33%` expiry checks avoid false alarms under `200d`/`100d`/`47d` schedules, and CT log audit shows zero `.internal` leaks.',
    comparisonTable: {
      title: 'CA/B Forum `SC-081v3` Milestones, Public PKI vs Private PKI & Operational Boundaries',
      headers: ['Rule / Milestone', 'Max Public TLS Validity (`BR 6.3.2`)', 'Max Domain/IP Reuse (`BR 4.2.1`)', 'OV/EV Identity Reuse / Notes'],
      rows: [
        ['**Pre-`2026-03-15` (Baseline)**', '`398` days', '`398` days', 'Identity reuse `398` days (`OV/EV`); `CT` logging mandatory for public CAs'],
        ['**`2026-03-15` (Phase 1)**', '**`200` days**', '**`200` days**', 'Identity reuse stays separate (`up to 398d`); renew timing remains guidance (`~2/3` or `ARI`)'],
        ['**`2027-03-15` (Phase 2)**', '**`100` days**', '**`100` days**', 'Manual spreadsheet/ITSM workflows hit operational breaking point without `ACME`/`CLM`'],
        ['**`2029-03-15` (Phase 3)**', '**`47` days**', '**`10` days** (`strict DCV`)', 'Cached DCV expires after `10d`; **Internal Private PKI exempt** from `SC-081v3` and public `CT`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Monitoring pages `"Cert expires in 2 hours"` even though `/etc/letsencrypt/live/.../cert.pem` shows a newly renewed certificate on disk',
        causes: [
          'Certbot/acme.sh renewed the file on disk cleanly, yet lacked a **`--deploy-hook "systemctl reload nginx"`** (or Apache/HAProxy reload failed silently), leaving the old expired cert pinned in RAM!'
        ],
        resolution: [
          'Verify `DISK_SERIAL` vs `LIVE_SERIAL` via `openssl s_client`, reload the TLS daemon cleanly, and enforce serial-comparison verification inside every automated deploy hook.'
        ]
      },
      {
        symptom: 'Red-team assessment maps 120 internal staging & database FQDNs without scanning the internal LAN',
        causes: [
          'DevOps used public Let’s Encrypt (`DNS-01`) for internal `.corp.example` hosts, logging every internal hostname permanently into public **Certificate Transparency (`CT`)** logs.'
        ],
        resolution: [
          'Migrate internal-only services onto Private Enterprise ACME (`step-ca` / AD CS / Vault) chained to Private Root CA—keeping internal FQDNs outside public CT logs and exempt from `SC-081v3`.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'What are the exact effective dates and limits in CA/Browser Forum **Ballot `SC-081v3`** for TLS validity vs Domain/IP validation reuse?',
        a: 'From **`2026-03-15`**: max validity `200d` / Domain-IP reuse `200d`; **`2027-03-15`**: `100d` validity / `100d` reuse; **`2029-03-15`**: **`47d` maximum public TLS validity** and **`10d` maximum Domain/IP validation reuse** (`BR 6.3.2 & 4.2.1`). OV/EV organization identity reuse (`up to 398d`) and recommended renewal intervals (`~2/3` lifetime or `ARI`—operational guidance, not a mandatory rule) stay separate from DCV.',
        difficulty: 'Principal'
      },
      {
        q: 'Does **Ballot `SC-081v3`** require enterprises to shorten internal Active Directory / `802.1X` private PKI leaf certificates to `47` days?',
        a: '**No.** `SC-081v3` and browser **Certificate Transparency (`CT`)** policies govern **publicly trusted Web PKI certificates only**. Private internal CAs remain governed by internal risk policy and endpoint OS caps (such as Apple’s `397/398`-day TLS limit), while automating public TLS via ACME.',
        difficulty: 'Principal'
      },
      {
        q: 'How can a certificate file on Linux show a freshly renewed expiration date while external users still hit `ERR_CERT_DATE_INVALID`?',
        a: 'Because TLS servers load certificates into **memory (RAM)** at startup/reload—if the ACME client lacks a working `--deploy-hook` to reload Nginx/HAProxy/F5 cleanly, the daemon continues serving the old cached cert in RAM until reloaded.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: RAM-vs-Disk Serial Audit & `SC-081v3` Percentage Alert Rule Design',
      objectives: ['Detect un-reloaded daemons with `DISK_SERIAL == LIVE_SERIAL` verification.', 'Audit domain CT exposure and classify public (`SC-081v3`) vs private PKI scopes.'],
      steps: [
        'Write a shell check comparing on-disk PEM serial vs `openssl s_client` socket serial.',
        'Recalculate monitoring alert thresholds (`Warn < 33%`, `Crit < 15%`) across `200d`, `100d`, `47d`, and `7d` certificate profiles without relying on static `30d` alerts.'
      ]
    },
    references: [
      { label: 'CA/Browser Forum Ballot SC-081v3 (Schedule of Reducing Validity & Data Reuse)', url: 'https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/' },
      { label: 'CA/Browser Forum TLS Baseline Requirements (Sections 4.2.1 & 6.3.2)', url: 'https://cabforum.org/working-groups/server/baseline-requirements/requirements/' },
      { label: 'Let’s Encrypt Certificate Transparency (CT) Logs Reference', url: 'https://letsencrypt.org/docs/ct-logs/' }
    ]
  });

  addTopic(catPKI, subPKI, {
    id: 'svc-pki-emergency-subca-revocation-recovery',
    title: 'PKI Incident Response: Issuing Sub-CA Compromise, Emergency Revocation, Side-by-Side Cutover & Recovery',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['PKI', 'Incident Response', 'Sub-CA Revocation', 'Root CRL', 'Recovery'],
    designBrief: 'Contain a compromised Issuing Sub-CA without revoking the entire Offline Root CA, stand up a clean replacement Sub-CA v2 side-by-side, and sequence emergency re-issuance before revoking Sub-CA v1.',
    overview: 'Imagine an Issuing Sub-CA VM snapshot is stolen or a TLS Proxy Sub-CA private key leaks in Git. Panic-revoking `Sub-CA v1` on the Offline Root CA **before** standing up `Sub-CA v2` and re-issuing critical identity/VPN/802.1X certificates causes an immediate company-wide bricking of every server and laptop—leaving admins locked out of the tools needed to fix it! Surviving a **Sub-CA compromise** demands an ordered PKI Incident Response runbook: isolate compromised key, stand up clean **Sub-CA v2** off the **uncompromised Offline Root CA**, bulk re-enroll critical infra/endpoints first, and *then* publish the Root CRL revoking `Sub-CA v1`.',
    keyConcepts: [
      {
        term: 'Why Two-Tier PKI Saves Your Company (`Revoke Sub-CA`, Root Intact)',
        detail: 'Because the Tier-1 Root CA stayed powered-off and uncompromised, laptops/servers **never need a new Root CA pushed**! You simply build a fresh `Sub-CA v2` signed by the existing Offline Root CA, re-enroll certs, and revoke `Sub-CA v1` inside the Root CRL.'
      },
      {
        term: 'Sequencing Blast Radius: Migrate -> Re-Issue -> Revoke `Sub-CA v1`',
        detail: 'Except during active hostile adversary forging (`immediate emergency kill`), operational continuity dictates: (1) Stop new issuance on `Sub-CA v1` & isolate compromised host, (2) Deploy hardened `Sub-CA v2` + publish templates/NDES/ACME, (3) Re-issue gateways/VPN/MDM/switches onto `Sub-CA v2`, (4) Boot Offline Root CA to revoke `Sub-CA v1` & publish fresh **Root CRL**.'
      },
      {
        term: 'Emergency Short-CRL Propagation & Cache Flush Latency',
        detail: 'Clients caching the *old* 6-month Root CRL won’t discover `Sub-CA v1` is revoked until their local CRL cache expires—or unless you shorten Root CRL overlap/NextUpdate during recovery and trigger MDM/GPO CRL cache purges (`certutil -setreg chain\\ChainCacheResyncFiletime @now`).'
      },
      {
        term: 'HSM Key Non-Exportability Prevention',
        detail: 'Keeping Sub-CA private keys inside **FIPS 140-2/3 HSMs** (marked non-exportable) ensures even a full VM/disk backup leak cannot compromise the Sub-CA key without physical HSM theft!'
      }
    ],
    architectureDetails: [
      'Prioritized Re-Enrollment Order During Incident Recovery: (1) Identity & PKI Web Infra (`ADFS`/`Entra Connectors`/`CDP IIS`), (2) Remote Access & NAC (`VPN`/`ISE`/`ClearPass`/`Firewalls`), (3) Server/API Load Balancers (`F5`/`Ingress`), (4) Automated Endpoint Fleet (`Intune`/`Jamf`/`GPO` auto-enroll).',
      'Why You Must Never Re-Usecompromised Hostnames/Keys: Always create clean new keys (`Sub-CA-v2`) with distinct cert serial numbers and CN (`Corp Issuing CA G2`) so old cached chains never collide with the new Sub-CA.',
      'Preconditions & Operational Risk Warning: Never boot and expose the **Offline Root CA** onto an infected corporate LAN during incident response—transfer the `Sub-CA v2` `.req` and exported `Root CRL` via strictly scanned removable media inside an air-gapped clean room! Verify `Sub-CA v2` CDP/AIA paths point cleanly to healthy HTTP servers before issuing leaf certs.',
      'Deterministic Rollback / Fallback Access: Maintain break-glass local console / out-of-band SSH-key access (`never 100% EAP-TLS-only without local OOB console!`) on core switches, firewalls, and NAC appliances so revoking `Sub-CA v1` never locks engineers out of the management plane.'
    ],
    cliConfigs: [
      {
        title: 'Offline Root CA: Revoke Compromised Sub-CA v1 & Publish Updated Root CRL',
        platform: 'Windows Server Offline Root CA (Air-Gapped Incident Response)',
        code: `# 1. Inspect compromised Sub-CA v1 certificate serial number cleanly:
certutil -dump Corp-Issuing-SubCA-v1.crt | findstr /I "Serial Number"

# 2. Revoke Sub-CA v1 with CRLReason 'keyCompromise' (code 1) and publish fresh Root CRL:
certutil -revoke <SUBCA_V1_HEX_SERIAL> 1
certutil -crl

# 3. Copy newly signed Root .crl to HTTP CDP web servers & verify revoked serial appears:
# openssl crl -inform DER -in Corp-Root-CA.crl -noout -text | grep -A 3 "Revoked Certificates"`
      },
      {
        title: 'Force Windows Endpoints to Flush Stale Cached Root CRLs (`certutil`)',
        platform: 'Windows Endpoint / GPO Remediation Script (Synthetic Example)',
        code: `# Purge stale cached Base/Root CRLs on Windows hosts immediately post-revocation:
certutil -urlcache * delete
certutil -setreg chain\ChainCacheResyncFiletime @now`
      }
    ],
    expected: 'Simulated evidence: `openssl crl -text` confirms `Sub-CA v1` serial listed under `Revoked Certificates` with `CRL Reason: Key Compromise`, while endpoints holding `Sub-CA v2` certs authenticate cleanly against the intact Offline Root CA.',
    comparisonTable: {
      title: 'Sub-CA Compromise Response vs Monolithic Root Compromise',
      headers: ['Scenario', 'Blast Radius', 'Requires Re-Pushing Root CA to All Endpoints?', 'Recovery Complexity'],
      rows: [
        ['**Two-Tier Issuing Sub-CA Compromise**', 'Contained to Sub-CA v1 leaves', '**No** (Offline Root stays clean & trusted)', 'Medium — stand up `Sub-CA v2`, re-enroll, revoke `v1` in Root CRL'],
        ['**Single-Tier Online Root Compromise**', '**Total Enterprise Collapse**', '**Yes** (every endpoint, OT switch & server must untrust old Root)', 'Catastrophic — multi-month rebuild + physical device resets']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Compromised `Sub-CA v1` certs still validate cleanly on workstations 3 days after revoking on Offline Root CA',
        causes: [
          'Clients cached the previous 6-month Root CRL locally until its `NextUpdate` expires (and did not re-fetch the newly published Root CRL yet).'
        ],
        resolution: [
          'Push `certutil -setreg chain\\ChainCacheResyncFiletime @now` / `-urlcache * delete` via MDM/Intune script across enterprise Windows hosts and restart critical NAC/firewall CRL caches.'
        ]
      },
      {
        symptom: 'Engineers are locked out of Data Center switch/firewall GUI during emergency Sub-CA revocation',
        causes: [
          'Management access relied exclusively on `Sub-CA v1` admin certs (`EAP-TLS` / `TLS client auth`) without break-glass SSH-key / TACACS+ local emergency accounts.'
        ],
        resolution: [
          'Use documented break-glass OOB console/bastion SSH keys to install `Sub-CA v2` certs onto network infrastructure BEFORE revoking `v1`.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why does a **Two-Tier PKI** make surviving an Issuing Sub-CA key leak dramatically easier than a Single-Tier Root CA compromise?',
        a: 'Because endpoints pin the **Offline Root CA** (which stayed powered off and safe), you can spin up a brand-new `Sub-CA v2` signed by the existing Root CA, automatically migrate clients/servers to `v2`, and revoke `v1` via a Root CRL—without having to rip and replace Root trust stores on thousands of devices!',
        difficulty: 'Principal'
      },
      {
        q: 'Why do clients still accept certificates chained to a revoked `Sub-CA v1` immediately after publishing an emergency Root CRL?',
        a: 'Clients and gateways cache CRLs until the prior CRL’s `NextUpdate` timestamp expires unless caches are flushed explicitly (`certutil -setreg chain\\ChainCacheResyncFiletime @now`) or OCSP is consulted with short `NextUpdate`.',
        difficulty: 'Principal'
      },
      {
        q: 'Why must critical network infrastructure (`firewalls`, `ISE`, `switches`) ALWAYS be re-enrolled onto `Sub-CA v2` before `Sub-CA v1` is revoked (when containment permits)?',
        a: 'Revoking `Sub-CA v1` prematurely breaks 802.1X NAC, VPN tunnels, and management plane TLS simultaneously—potentially cutting off the exact MDM/network links needed to distribute replacement `Sub-CA v2` certificates!',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Sub-CA Compromise Recovery Runbook & CRL Cache Purge Simulation',
      objectives: ['Sequence `Isolate -> Build v2 -> Re-Enroll Critical Infra -> Revoke v1 -> Flush CRL Cache`.', 'Verify `Revoked Certificates` entries inside DER CRLs.'],
      steps: [
        'Inspect a simulated Root CRL output before and after revoking a Sub-CA serial with reason code `1 (keyCompromise)`.',
        'Build an ordered priority matrix distinguishing Tier-0 Infra vs User Endpoints during emergency re-issuance.'
      ]
    },
    references: [
      { label: 'Microsoft PKI Disaster Recovery & CRL Revocation Procedures', url: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-R2-and-2012/dn786443(v=ws.11)' },
      { label: 'NIST SP 800-57 Key Management & Compromise Recovery', url: 'https://csrc.nist.gov/publications/detail/sp/800-57-part-1/rev-5/final' }
    ]
  });

  // =========================================================================
  // PART 2: 4 END-TO-END ENTERPRISE PACKET FLOW MASTERCLASSES (A–D)
  // =========================================================================

  addTopic(catE2E, subE2E, {
    id: 'svc-e2e-flow-branch-sdwan-ngfw-aws-k8s',
    title: 'End-to-End Scenario A: Branch User -> Catalyst Switch -> SD-WAN/ISP -> NGFW -> AWS TGW -> ALB/NGFW -> ECS/K8s -> RDS',
    level: 'Principal',
    studyTime: '4h',
    reviewDate: '2026-12-18',
    tags: ['Packet Flow', 'SD-WAN', 'Palo Alto', 'FortiGate', 'AWS TGW', 'ALB', 'Kubernetes', 'RDS'],
    designBrief: 'Trace every packet header, MTU reduction, NAT rewrite, Security Zone lookup, and routing table from a European branch switch through SD-WAN/NGFW into AWS Transit Gateway, ALB, and EKS/RDS.',
    overview: 'At Principal interviews, whiteboarding isolated boxes fails—architects expect **complete hop-by-hop packet, NAT, MTU, DNS, and stateful symmetry forensics** across enterprise hybrid paths! **Scenario A** traces a branch workstation (`10.50.10.25`) opening HTTPS to `orders.cloud.corp.example` hosted inside AWS EKS (`10.120.4.80`) backed by RDS (`10.120.20.15`): walking through **Catalyst 9300 L2 (`802.1X`/SVI)** -> **SD-WAN OMP/IPsec (`MTU 1400 / MSS 1360`)** -> **Regional Hub NGFW (`PAN-OS`/`FortiGate` Zone+App-ID)** -> **Direct Connect / TGW (`Inspection VPC Appliance Mode!`)** -> **Internal ALB (TLS Termination + Target Group)** -> **EKS Pod CNI** -> **RDS SG + DNS Private Hosted Zone**.',
    keyConcepts: [
      {
        term: 'Hop 1–3 (Branch Campus -> SD-WAN Overlay -> Regional Hub NGFW)',
        detail: 'PC `10.50.10.25` resolves `orders.cloud.corp.example` -> `10.120.2.50` via Infoblox conditional forwarder pointing to AWS Route 53 Inbound Resolver! Switch forwards frame on `Vlan10` to `SVI 10.50.10.1` -> SD-WAN edge encapsulates into **IPsec (`OMP` route to AWS Hub)**, clamping **TCP MSS to `1360B`** so AWS transit never blackholes large TLS payloads.'
      },
      {
        term: 'Hop 4–5 (Hub NGFW Inspection & AWS Transit Gateway `Appliance Mode`)',
        detail: 'Hub Palo Alto / FortiGate receives packet on `SDWAN_ZONE -> AWS_TGW_ZONE`, verifies **Pre-NAT/Post-NAT** (no NAT for RFC1918 hybrid!), App-ID (`ssl` -> `web-browsing`), and forwards over Direct Connect / IPsec to **AWS Transit Gateway**. **CRITICAL**: If AWS centralizes east-west/north-south inspection inside an **Inspection VPC (GWLB + PAN-OS/FortiGate)**, **`Appliance Mode` MUST be enabled on the Inspection VPC TGW attachment**, otherwise TGW hashes return packets to a *different AZ firewall* -> **asymmetric stateful drop!**'
      },
      {
        term: 'Hop 6–8 (Internal ALB -> EKS CNI Pod -> RDS Security Group & Route Table)',
        detail: 'Internal **ALB** (`10.120.2.50`) terminates TLS (`ACM Private/Public`), inserts `X-Forwarded-For: 10.50.10.25`, and opens a fresh backend TCP/HTTPS or HTTP leg (`source = ALB ENI IP 10.120.2.x`) to EKS **Pod IP (`10.120.4.80`, AWS VPC CNI IP-target)**! Pod connects to **RDS (`10.120.20.15:5432`)**, requiring SG `eks-pods-sg` allowed on RDS SG + `RDS Subnet Route Table` pointing `10.50.0.0/16` (if accessed directly) or local VPC CIDR cleanly.'
      },
      {
        term: 'Return Path & Failure Isolation Checkpoints',
        detail: 'Any missing return route in **TGW Route Table** (`Association` vs `Propagation`), **ALB Target Group Health Check** mismatch (`/healthz` vs `/` 404), **NGFW asymmetric ECMP across AZs**, or **SD-WAN un-clamped MSS `1460`** kills the flow at an exact deterministic hop!'
      }
    ],
    architectureDetails: [
      'Why `"Ping Works, HTTPS Hangs"` Happens Right at Hop 2–5: ICMP echo (`64B`) crosses SD-WAN + Direct Connect VPN (`MTU ~1390–1420`) cleanly, while TLS `ServerHello` carrying a multi-KB certificate chain (`1480B+` `DF=1`) silently drops if SD-WAN/VPN routers dropped ICMP `Fragmentation Needed` and missed TCP MSS `1360` clamping!',
      'Why AWS TGW Cross-AZ Asymmetry Breaks Stateful Firewalls Silently: Without `Appliance Mode = enable` on the TGW Inspection Attachment, flow `AZ-a -> AZ-b` visits `NGFW-A` on ingress while `ALB in AZ-b -> Branch` returns via `NGFW-B` (which has zero session state -> silent SYN-ACK drop!).',
      'Preconditions & Operational Risk Warning: Before deploying any multi-hop hybrid path into production, verify (1) Infoblox/AD DNS forwards `cloud.corp.example` deterministically to Route 53 Inbound Resolver ENIs, (2) `Appliance Mode` is enabled on AWS TGW Inspection VPC attachments, and (3) `tcp adjust-mss 1360` is enforced on every SD-WAN/VPN tunnel edge.',
      'Deterministic Rollback: Keep dual redundant Direct Connect/VPN BGP metrics (`AS-PATH` prepending / `Local-Preference`) plus weighted Route 53 / GSLB records so shifting traffic off a degraded AZ or regional hub takes one BGP route-map or TG shift.'
    ],
    cliConfigs: [
      {
        title: 'Multi-Hop Diagnostic Command Sequence (Branch -> NGFW -> AWS -> EKS)',
        platform: 'Cross-Vendor Hybrid Diagnostic Suite (Read-Only)',
        code: `# Hop 1-2 (Branch Switch / SD-WAN): Verify DNS, MSS & SD-WAN tunnel path:
dig @10.50.0.53 orders.cloud.corp.example +short
show sdwan ipsec inbound-connections | include 10.120
# Verify MSS clamp / PMTUD along path:
ping 10.120.2.50 size 1350 df-bit

# Hop 4 (PAN-OS Hub NGFW): Verify session state, zone & return byte counters:
show session all filter destination 10.120.2.50
show counter global filter delta yes packet-filter yes

# Hop 5 (AWS CLI): Confirm TGW Appliance Mode = enable on Inspection VPC attachment:
aws ec2 describe-transit-gateway-vpc-attachments --filters Name=vpc-id,Values=vpc-0inspect123 \
  --query "TransitGatewayVpcAttachments[].Options.ApplianceModeSupport"

# Hop 7 (EKS): Verify ALB TargetGroup IP endpoints match live Pod IPs:
kubectl get endpointslices -n orders -l kubernetes.io/service-name=orders-svc`
      },
      {
        title: 'Verify Symmetric Return Routing Across TGW Route Tables (`aws ec2`)',
        platform: 'AWS Transit Gateway Route Audit (Read-Only)',
        code: `# Confirm Spoke TGW RT sends branch 10.50.0.0/16 through Inspection Attachment (NOT bypassing straight to DX!):
aws ec2 search-transit-gateway-routes --transit-gateway-route-table-id tgw-rtb-spoke \
  --filters "Name=type,Values=static,propagated"`
      }
    ],
    expected: 'Simulated evidence: `dig` returns internal ALB `10.120.2.50`; PAN-OS `show session all` confirms non-zero `c2s` AND `s2c` byte counters in matching zones; AWS TGW confirms `ApplianceModeSupport: "enable"`; and `orders-svc` EndpointSlices point straight to Ready Pod IPs connecting to RDS `5432`.',
    comparisonTable: {
      title: 'Scenario A Hop-by-Hop Isolation Matrix',
      headers: ['Hop', 'Device / Component', 'Header Transformation', 'Classic Outage Signature'],
      rows: [
        ['**1–2**', 'Branch Switch + SD-WAN', '802.1Q stripped -> IPsec/OMP outer IP + **`MSS 1360`**', 'TLS freezes on large ServerHello (missing MSS clamp)'],
        ['**4**', 'Regional Hub NGFW', 'Inspects `L3-L7` (`c2s/s2c` session state)', 'Asymmetric return bypasses firewall -> dropped SYN-ACK'],
        ['**5**', 'AWS Transit Gateway + GWLB', 'Hashes across AZs (requires **`Appliance Mode`**)', '50% intermittent failures when primary Pod sits in AZ-b'],
        ['**6–8**', 'Internal ALB -> EKS Pod -> RDS', 'ALB terminates TLS (`src IP = ALB ENI`), Pod queries RDS `5432`', 'TargetGroup `502` or Pod->RDS timeout due to SG mismatch']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Exactly 50% of requests from Branch to AWS EKS ALB time out after deploying multi-AZ GWLB/NGFW inspection',
        causes: [
          'AWS Transit Gateway Inspection VPC attachment left **`ApplianceModeSupport: disable`** (default!), hashing return packets from `AZ-b` through `AZ-b` NGFW instead of the stateful `AZ-a` NGFW.'
        ],
        resolution: [
          'Run `aws ec2 modify-transit-gateway-vpc-attachment --options ApplianceModeSupport=enable` so TGW pins both directions of each 5-tuple to the exact same inspection AZ.'
        ]
      },
      {
        symptom: 'Branch switches reach AWS ALB `/healthz` via `curl` (`small payload`), yet full application login hangs mid-TLS',
        causes: [
          'Branch SD-WAN/IPsec tunnel lacked TCP MSS clamping (`1360`), causing oversized TLS certificate responses (`1450B+ DF=1`) to drop inside the underlay.'
        ],
        resolution: [
          'Configure `ip tcp adjust-mss 1360` across SD-WAN / IPsec WAN interfaces and verify with `ping ... size 1350 df-bit`.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'In Scenario A (`Branch -> SD-WAN -> AWS TGW -> Inspection VPC -> ALB -> EKS`), why does **50% random timeout** occur unless **TGW `Appliance Mode`** is enabled?',
        a: 'By default, AWS TGW routes traffic to the same AZ whenever possible—meaning `Branch (DX in AZ-a) -> Inspection NGFW AZ-a -> ALB in AZ-b` succeeds forward, yet `ALB AZ-b -> Inspection AZ-b -> DX AZ-a` hits `NGFW-B`, which has zero session entry and drops return packets asymmetrically. `Appliance Mode` forces bidirectional 5-tuple flow affinity to the exact same AZ firewall.',
        difficulty: 'Principal'
      },
      {
        q: 'Walk through the exact source IP visible at **EKS Pod** and **RDS**, and why it differs from the Branch User IP (`10.50.10.25`).',
        a: 'Because the AWS Internal ALB is an L7 reverse proxy, it terminates the branch user’s TCP/TLS connection (putting `10.50.10.25` into `X-Forwarded-For`) and initiates a *brand-new* TCP connection from an **ALB ENI IP** (`10.120.2.x`) to the Pod (`10.120.4.80`), which in turn opens its own connection from `10.120.4.80` to RDS (`10.120.20.15:5432`).',
        difficulty: 'Senior'
      },
      {
        q: 'How do you prove in 60 seconds whether a Branch-to-AWS failure is **DNS**, **SD-WAN MTU**, **Firewall Policy**, or **ALB Target Health**?',
        a: 'Follow the packet sequentially: (1) `dig` confirms R53 Resolver returned ALB IP, (2) `ping ... size 1350 df-bit` checks tunnel MTU/routing, (3) hub/AWS firewall `show session all` confirms bidirectional `c2s/s2c` hits, and (4) ALB Target Health (`kubectl get endpointslices`) separates proxy vs Pod readiness.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: End-to-End Hybrid Trace Checklist (Branch SD-WAN -> AWS TGW -> EKS -> RDS)',
      objectives: ['Pinpoint exact Hop 1–8 failure signatures from telemetry.', 'Audit TGW `ApplianceModeSupport` and `X-Forwarded-For` boundaries.'],
      steps: [
        'Trace every IP address change (`10.50.10.25 -> ALB ENI -> Pod IP -> RDS`) along Scenario A.',
        'Match three symptoms (`50% AZ fail`, `small curl ok / TLS hangs`, `502 Bad Gateway`) to the exact broken hop.'
      ]
    },
    references: [
      { label: 'AWS Transit Gateway Appliance Mode & Inspection VPC Architecture', url: 'https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html#vpc-attachment-options' },
      { label: 'Palo Alto AWS Gateway Load Balancer Reference Architecture', url: 'https://docs.paloaltonetworks.com/vm-series/11-1/vm-series-deployment/set-up-the-vm-series-firewall-on-aws/vm-series-integration-with-gateway-load-balancer' }
    ]
  });

  addTopic(catE2E, subE2E, {
    id: 'svc-e2e-flow-remote-sse-zia-zpa-datacenter',
    title: 'End-to-End Scenario B: Remote Laptop (`ZCC`/`WARP`) -> ZIA/Cloudflare SSE TLS Decrypt -> ZPA/`cloudflared` -> Campus Core -> Private Server',
    level: 'Principal',
    studyTime: '4h',
    reviewDate: '2026-12-18',
    tags: ['Packet Flow', 'Zscaler', 'Cloudflare', 'SSE', 'ZTNA', 'ZPA', 'cloudflared'],
    designBrief: 'Trace full dual-plane remote laptop packets across SSE Internet Decryption vs ZTNA Private App synthetic routing, outbound App Connectors/cloudflared, and campus firewall/core return paths.',
    overview: '**Scenario B** contrasts the **two parallel data planes** running simultaneously on a remote laptop (`Home Wi-Fi`) equipped with **ZCC (`ZIA + ZPA`)** or **Cloudflare WARP (`Gateway + cloudflared`)**: (Plane 1) outbound SaaS request to `drive.saas.example` traversing **Z-Tunnel 2.0 (`DTLS UDP/443`) -> Closest SSE PoP -> Inline SSL Decrypt -> CASB/DLP -> Public SaaS**, AND (Plane 2) internal request to `erp.corp.internal` hitting **ZPA DNS Hijack (`100.64.x.y`) / Local Domain Fallback -> ZPA PSE / Cloudflare Edge -> Outbound App Connector / `cloudflared` (`TCP/443`) -> Datacenter Core Switch -> Internal Firewall -> Server (`10.20.50.10`)**.',
    keyConcepts: [
      {
        term: 'Plane 1 Split: Client DNS -> SSE PoP (`Z-Tunnel 2.0` / `WARP`) -> Inline SSL Decrypt',
        detail: 'For public SaaS, laptop resolves real public IP (or ZIA/Gateway intercepts DNS), packet enters **DTLS `UDP/443`**, hits nearest PoP (`WAW`/`FRA`), undergoes **SSL MITM (`Enterprise Sub-CA` forged cert)**, passes CASB/DLP/URL policy, and egresses to SaaS from SSE PoP NAT IP.'
      },
      {
        term: 'Plane 2 Split: Private ZTNA DNS Interception (`100.64.x.y` or Fallback) -> Service Edge',
        detail: 'For `erp.corp.internal`, **ZCC ZPA intercepts DNS locally** returning synthetic `100.64.12.34` (while Cloudflare WARP sends query via **Local Domain Fallback** if excluded out of RFC1918!), steering the packet over TLS to **ZPA Public/Private Service Edge** (or Cloudflare Access).'
      },
      {
        term: 'Hop 4–6 (Outbound Connector / `cloudflared` -> Campus Firewall -> Backend Server)',
        detail: 'Edge stitches the authenticated user stream down an **already-established outbound TLS `TCP/443` (`ZPA App Connector`) or QUIC `UDP/7844` (`cloudflared`)** tunnel! The App Connector itself resolves `erp.corp.internal -> 10.20.50.10` via Datacenter DNS and opens a **brand-new LAN TCP connection (`src = Connector IP 10.20.1.50`)** through internal firewalls to the server.'
      },
      {
        term: 'Where Logs & Source IPs Transform Along Scenario B',
        detail: 'Notice that the backend server `10.20.50.10` NEVER sees the employee’s home ISP IP—it sees **`10.20.1.50` (`App Connector` / `cloudflared` / `Publisher` IP)**! Application teams requiring real user audit identity must inspect **Access/IdP JWT assertions (`X-Forwarded-For` / `Cf-Access-Jwt-Assertion`)** or ZPA Browser/App logs.'
      }
    ],
    architectureDetails: [
      'Why Browser DoH (`DNS-over-HTTPS`) Silently Breaks Plane 2 ZPA Resolution: If Chrome sends encrypted DNS directly to `dns.google` inside HTTPS port 443 *before* ZPA intercepts `erp.corp.internal`, Chrome receives `NXDOMAIN` (public Internet!) and never gets `100.64.x.y`—disable/block DoH canaries (`use-application-dns.net`) and force OS DNS through ZCC/WARP!',
      'Why Internal Firewalls Must Trust the **Connector Subnet**, NOT Laptop VPN Pools: With legacy VPN, security teams wrote rules from `10.99.0.0/16 (VPN Pool) -> ERP Server`. With ZPA / NPA / `cloudflared`, **ONLY the App Connector/Publisher subnet (`10.20.1.0/24`)** initiates TCP to `10.20.50.10`—while user-to-app authorization lives inside ZTNA Identity/Posture policies!',
      'Preconditions & Operational Risk Warning: Before routing remote laptops through Scenario B, ensure (1) `100.64.0.0/16` goes `DIRECT` in any ZIA PAC file, (2) home/hotel Wi-Fi `UDP/443` fallbacks (`DTLS -> TLS`) are verified, and (3) App Connectors sit in redundant active-active pairs with internal DNS + backend firewall permits validated via `dig` and `nc`.',
      'Deterministic Rollback: Toggle problematic internal FQDNs out of the ZPA App Segment / Cloudflare Access ingress (or revert pilot laptop forwarding group cleanly) while retaining legacy VPN groups in parallel during phased rollout.'
    ],
    cliConfigs: [
      {
        title: 'Scenario B Laptop Endpoint Check (`DTLS`, `100.64.x.y`, DoH & Sub-CA Verification)',
        platform: 'Windows / macOS Remote Endpoint Forensics (Read-Only)',
        code: `# 1. Plane 1 (Public SaaS via SSE): Verify TLS issuer is Enterprise/Zscaler/Netskope Proxy Sub-CA:
openssl s_client -connect drive.saas.example:443 -servername drive.saas.example </dev/null 2>/dev/null | grep -E "s:|i:"

# 2. Plane 2 (Private App via ZPA): Confirm synthetic 100.64.x.y allocation:
nslookup erp.corp.internal
# Expected ZPA output: Name: erp.corp.internal | Address: 100.64.12.34

# 3. Check for Chrome/Firefox DoH bypass canary domain:
nslookup use-application-dns.net`
      },
      {
        title: 'Datacenter App Connector / `cloudflared` Internal LAN Verification (Read-Only)',
        platform: 'DC Connector Host (`ss` + `dig` + `nc`)',
        code: `# Verify outbound tunnel to SSE/ZTNA edge AND internal resolution/reachability to backend:
ss -tnp | grep -E "443|7844"
dig +short erp.corp.internal
nc -zv 10.20.50.10 443`
      }
    ],
    expected: 'Simulated evidence: Public SaaS shows Proxy Sub-CA issuer (`Plane 1`) cleanly passing DLP; `erp.corp.internal` resolves to `100.64.12.34` (`Plane 2`), traversing the outbound Connector (`ss -tnp ESTABLISHED`) to reach `10.20.50.10:443` sourced from Connector IP `10.20.1.50`.',
    comparisonTable: {
      title: 'Scenario B Plane 1 (Internet SSE) vs Plane 2 (Private ZTNA) Forensics',
      headers: ['Checkpoint', 'Plane 1: Public SaaS (`ZIA`/`Gateway`)', 'Plane 2: Private App (`ZPA`/`cloudflared`)', 'Common Breakage'],
      rows: [
        ['**Client DNS Resolution**', 'Public IP or Cloud VIP', 'Synthetic `100.64.x.y` (ZPA) or Private IP via Fallback', 'Browser **DoH** leaks query -> `NXDOMAIN`'],
        ['**Agent-to-Edge Tunnel**', 'DTLS `UDP/443` (fallback TLS `TCP/443`)', 'TLS/QUIC to Service Edge / Access PoP', 'Blocked `UDP/443` drops to slower TLS TCP fallback'],
        ['**Edge Processing**', 'SSL Decrypt + URL/CASB/DLP scan', 'SAML/OIDC + Posture Auth -> Stitch to Connector', 'Missing IdP group claim or failed EDR posture check'],
        ['**Last-Hop Src IP at Target**', 'SSE Public PoP NAT IP', '**Internal Connector / `cloudflared` LAN IP**', 'DC firewall still expects legacy VPN IP instead of Connector IP!']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Employee opens `https://erp.corp.internal` in Chrome and immediately gets `DNS_PROBE_FINISHED_NXDOMAIN`, while `nslookup` works fine in cmd',
        causes: [
          'Chrome had **Secure DNS (DoH)** enabled, sending queries to `dns.google` inside HTTPS port `443` and bypassing ZPA/ZCC’s OS DNS interception (`100.64.x.y`).'
        ],
        resolution: [
          'Disable browser DoH via GPO/MDM, ensure `use-application-dns.net` returns `NXDOMAIN` per RFC 9462 canary guidance, and block known public DoH provider domains in ZIA/Gateway.'
        ]
      },
      {
        symptom: 'App owner says `erp.corp.internal` logs show only `10.20.1.50` for all 2,000 remote engineers instead of real client IPs',
        causes: [
          'ZTNA Connectors (`ZPA`, `NPA Publisher`, `cloudflared`) proxy connections **outbound from the Connector LAN IP (`10.20.1.50`)** rather than routing raw laptop IPs!'
        ],
        resolution: [
          'Correlate user identity via ZTNA/Access audit logs or browser-proxy JWT/`X-Forwarded-For` headers (or enable **SIPA / Dedicated Egress** where external IP correlation is mandated).'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'In Scenario B, why do `nslookup erp.corp.internal` (`100.64.12.34`) and the backend server’s firewall logs (`10.20.1.50`) show **two completely different RFC/CGNAT IPs**?',
        a: '`100.64.12.34` is a **synthetic local endpoint stub** allocated on the laptop solely to pull packets into the ZPA driver; at the datacenter edge, the outbound **App Connector** resolves `erp.corp.internal` via real internal DNS (`10.20.50.10`) and originates a proxied LAN TCP connection using its own IP (`10.20.1.50`).',
        difficulty: 'Principal'
      },
      {
        q: 'How does **Browser DNS-over-HTTPS (DoH)** break ZTNA (`ZPA`/`NPA`), and how do you defeat it across an enterprise fleet?',
        a: 'DoH wraps DNS inside encrypted HTTPS port `443` straight to `1.1.1.1`/`8.8.8.8`, hiding `erp.corp.internal` from the local OS/ZPA DNS hook so public resolvers return `NXDOMAIN`. Defeat it via GPO/Intune disabling browser DoH, returning `NXDOMAIN` on `use-application-dns.net`, and blocking external DoH endpoints in SWG/Gateway.',
        difficulty: 'Principal'
      },
      {
        q: 'What firewall rule change must datacenter NetOps apply before cutting over an app from Cisco AnyConnect VPN to **ZPA / `cloudflared` / Netskope NPA**?',
        a: 'Replace legacy VPN client IP pools (`10.99.0.0/16`) on internal firewall destination rules with the **App Connector / `cloudflared` / Publisher subnet (`10.20.1.0/24`)** and grant UDP/TCP DNS queries from the Connectors to internal DNS.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Scenario B Dual-Plane Packet Audit (`ZIA/WARP` vs `ZPA/cloudflared`)',
      objectives: ['Separate browser DoH DNS bypasses from Connector->Backend firewall drops.', 'Verify `100.64.x.y` handling and Connector source NAT transformation.'],
      steps: [
        'Compare `openssl s_client` vs `nslookup` outputs across Plane 1 (SaaS) and Plane 2 (Private ZTNA).',
        'Sketch exact IP/Port tuples for every leg: `Laptop (192.168.1.5) -> ZPA Stub (100.64.12.34) -> Edge -> Connector (10.20.1.50) -> App (10.20.50.10)`.'
      ]
    },
    references: [
      { label: 'Zscaler ZPA Architecture & Synthetic IP DNS Processing', url: 'https://help.zscaler.com/zpa/about-zscaler-private-access-architecture' },
      { label: 'Cloudflare Zero Trust WARP + cloudflared Packet Architecture', url: 'https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/' }
    ]
  });

  addTopic(catE2E, subE2E, {
    id: 'svc-e2e-flow-campus-ise-infoblox-f5-checkpoint',
    title: 'End-to-End Scenario C: Campus `802.1X` ISE -> Infoblox Anycast DNS -> F5 BIG-IP SNAT -> Check Point `SecureXL` -> External SaaS',
    level: 'Principal',
    studyTime: '4h',
    reviewDate: '2026-12-18',
    tags: ['Packet Flow', 'Cisco ISE', 'Infoblox', 'F5 BIG-IP', 'Check Point', 'SecureXL'],
    designBrief: 'Trace a campus endpoint flow from Catalyst 9300 802.1X/ISE onboarding through Infoblox Anycast DNS, F5 BIG-IP AutoMap SNAT, Check Point R82 Pre-NAT/SecureXL evaluation, and return symmetry.',
    overview: '**Scenario C** unites the core enterprise campus-to-perimeter stack in real production order: (1) Endpoint connects to **Catalyst 9300**, completes **EAP-TLS with Cisco ISE** -> dynamically receives **`VLAN 120` + `dACL`** + **`DHCP` from Infoblox** (Option `006 = 10.255.53.53` Anycast); (2) Endpoint queries **Infoblox BGP Anycast VIP (`10.255.53.53`)** hitting nearest ECMP member without per-packet TCP break; (3) Endpoint hits internal **F5 BIG-IP LTM Virtual Server (`10.30.10.100:443`)**, where **TMM** terminates TLS and applies **`SNAT AutoMap`** (`src = F5 Self-IP 10.30.20.5`) to reach pool member `10.30.20.21:8443`; (4) Outbound API calls leave through **Check Point R82 Gateway** (`SecureXL` template match -> NAT -> ISP), where asymmetric return or missing Proxy-ARP breaks traffic silently!',
    keyConcepts: [
      {
        term: 'Step 1 (Catalyst 9300 + ISE `EAP-TLS` + `dACL` + Option 82 Hygiene)',
        detail: 'Switch blocks non-EAPOL frames pre-auth; ISE verifies Machine Cert (`CRL` clean!) and pushes `VLAN 120` + **`dACL PERMIT_CORP`**. PC broadcasts `DHCPDISCOVER` -> Switch relays to dual Infoblox helpers (watch `Option 82 giaddr=0`!), pulling IP `10.120.0.45` + Anycast DNS `10.255.53.53`.'
      },
      {
        term: 'Step 2 (Infoblox Anycast `/32` BGP RHI + Per-Flow ECMP)',
        detail: 'Core switches maintain ECMP paths toward two regional Infoblox members advertising `10.255.53.53/32` over BGP/OSPF. **CRITICAL**: L3 switches MUST use **`L3+L4 (Src/Dst IP + Port)`** ECMP hashing—never round-robin per-packet—otherwise **`TCP/53`** large DNS/AD answers split mid-handshake across two Infoblox servers and drop!'
      },
      {
        term: 'Step 3 (F5 BIG-IP TMM Clientside/Serverside Split + `SNAT AutoMap`)',
        detail: 'TMM (`DAG CMP`) owns both TCP stacks independently: Client `10.120.0.45 -> 10.30.10.100:443` terminates TLS on F5, which injects `X-Forwarded-For: 10.120.0.45` and opens **`10.30.20.5 (Floating Self-IP SNAT) -> 10.30.20.21:8443`** so pool servers send replies straight back through F5 instead of bypassing to their default gateway (`triangle asymmetric drop`)!'
      },
      {
        term: 'Step 4 (Check Point R82 `fw ctl chain` + `SecureXL` + Proxy ARP)',
        detail: 'Packet hits Check Point ingress interface, traverses **Inbound `SecureXL` (`KPPAK`/`UPPAK`)** -> **Routing / Pre-NAT Security Policy (`Src=Original -> Dst=External SaaS`)** -> **Hide NAT (`ISP VIP`)** -> ISP! First packet creates `Connections Table` + `SecureXL` template; remaining 99.9% packets fast-path at wire speed unless a Time-Object/Log rule knocks the flow `F2F` (`Slowpath`)!'
      }
    ],
    architectureDetails: [
      'Trace Why F5 `tcpdump -ni 0.0:nnnp` Unmasks Split-Side Failures Immediately: Seeing `SYN` arrive on clientside (`10.120.0.45 -> 10.30.10.100`) and `RST` exit `10.30.20.5 -> 10.30.20.21` accompanied by `f5ethtrailer` RST cause (`Pool member monitor down` or `TLS cipher mismatch`) isolates the failing hop without guessing.',
      'Check Point Pre-NAT vs Post-NAT Evaluation Reminder: Unlike Palo Alto (which evaluates Security Policy on **Pre-NAT IP** + **Post-NAT Zone**), Check Point R82 evaluates Security Policy **strictly BEFORE NAT** (matching original internal RFC 1918 source against external destination), then executes NAT + outbound Proxy-ARP check!',
      'Preconditions & Operational Risk Warning: Before deploying this chain end-to-end, verify (1) Catalyst `show authentication sessions` confirms `dACL` + `DHCP` clean, (2) core ECMP uses `L3+L4` hash (no per-packet split on Infoblox `TCP/53`), (3) F5 pools have valid `SNAT` (unless F5 IS the servers’ default gateway!), and (4) Check Point `local.arp` / Automatic ARP covers all external Manual NAT VIPs.',
      'Deterministic Rollback: Keep ISE `Monitor Mode` / fallback ACLs tested during NAC rollout, use F5 `iApp/AS3` revisioned tenant deployments (`disabled VS` toggle), and keep Check Point policy DB revisions (`Publish -> Install Policy` history rollback) ready.'
    ],
    cliConfigs: [
      {
        title: 'Scenario C Multi-Vendor Hop Check (`ISE Auth` -> `Infoblox Anycast` -> `F5 tcpdump` -> `Check Point`)',
        platform: 'Cisco IOS-XE + Linux dig + F5 TMOS + Check Point Gaia (Read-Only)',
        code: `# Hop 1 (Catalyst 9300): Verify 802.1X EAP-TLS, VLAN 120 & downloaded dACL:
show authentication sessions interface Gi1/0/12 details

# Hop 2 (Client/Switch): Verify Anycast TCP/53 & UDP/53 stability across ECMP:
dig +tcp @10.255.53.53 portal.corp.example A +short

# Hop 3 (F5 BIG-IP): Capture correlated clientside & serverside flows + RST cause:
tcpdump -s 0 -ni 0.0:nnnp host 10.30.10.100 or host 10.30.20.21 -c 40

# Hop 4 (Check Point R82): Inspect SecureXL acceleration rate & kernel drop reasons:
fwaccel stats -s
fw ctl zdebug + drop`
      },
      {
        title: 'F5 SNAT / X-Forwarded-For & Check Point Proxy ARP (`local.arp`) Verification',
        platform: 'F5 BIG-IP tmsh & Check Point Gaia Verification (Read-Only)',
        code: `# 1. F5 BIG-IP: Confirm SNAT AutoMap and HTTP X-Forwarded-For insertion on Virtual Server:
tmsh list ltm virtual vs_corp_portal_443 source-address-translation profiles

# 2. Check Point R82 Gaia: Verify Manual NAT Proxy ARP bindings & Pre-NAT connection tracking:
cat $FWDIR/conf/local.arp
fw tab -t connections -s`
      }
    ],
    expected: 'Simulated evidence: Catalyst reports `Authc Success (EAP-TLS)` + `dACL` applied; `dig +tcp` completes without reset against `10.255.53.53`; F5 `0.0:nnnp` links inbound client VIP `10.30.10.100` to SNATted server leg `10.30.20.5 -> 10.30.20.21`; and Check Point `fwaccel stats -s` shows `> 90%` Accelerated traffic with `0` anti-spoofing/NAT drops.',
    comparisonTable: {
      title: 'Scenario C Hop-by-Hop Control & Data-Plane Checkpoints',
      headers: ['Hop', 'Device', 'State Created / Verified', 'Critical Failure Trap'],
      rows: [
        ['**1**', 'Catalyst 9300 + ISE', '`802.1X EAP-TLS`, `dACL`, `DHCP Snooping`', 'Option 82 `giaddr=0` drops DHCP or stale CRL fails `EAP-TLS`'],
        ['**2**', 'Infoblox Anycast (`10.255.53.53`)', 'BGP RHI `/32` + ECMP `L3+L4`', 'Per-packet ECMP breaks `TCP/53` DNS answers!'],
        ['**3**', 'F5 BIG-IP LTM', 'Dual TCP stack + `SNAT AutoMap` + `XFF`', 'Missing SNAT causes asymmetric server reply straight to gateway'],
        ['**4**', 'Check Point R82', '`SecureXL` template + Pre-NAT Policy + Hide NAT', 'Missing Manual NAT `local.arp` breaks inbound VIP replies; Time objects force `F2F`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Clients on VLAN 120 resolve small DNS `A` queries cleanly, yet large DNS/TCP (`TXT`, `AD SRV`) responses intermittently fail with connection reset',
        causes: [
          'Core distribution router used per-packet ECMP (or stateless asymmetric change) toward Infoblox Anycast `10.255.53.53/32`, routing the second `TCP/53` segment to a different Infoblox node!'
        ],
        resolution: [
          'Enforce **`L3+L4` flow-based ECMP hashing** (`ip cef load-sharing algorithm include-ports source destination`) across core switches.'
        ]
      },
      {
        symptom: 'F5 `tcpdump -ni 0.0:nnnp` shows F5 forwarding `SYN` to backend `10.30.20.21:8443`, yet zero `SYN-ACK` ever returns to F5',
        causes: [
          'Virtual Server lacks **`SNAT AutoMap`** while pool member `10.30.20.21` has its default gateway pointing to the Check Point/core router—causing `10.30.20.21` to send `SYN-ACK` directly back to `10.120.0.45` bypassing F5!'
        ],
        resolution: [
          'Enable **`SNAT AutoMap`** (or a dedicated SNAT Pool + `X-Forwarded-For`) on the Virtual Server so server return traffic always flows symmetrically back through F5.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'In Scenario C, trace **both source and destination IPs** before and after passing through F5 BIG-IP (`SNAT AutoMap`) and Check Point Hide NAT.',
        a: 'Endpoint->F5: `10.120.0.45 -> 10.30.10.100:443`. F5->Pool: `10.30.20.5 (F5 Floating Self-IP) -> 10.30.20.21:8443` (with `X-Forwarded-For: 10.120.0.45`). Campus->Check Point->SaaS: pre-NAT `10.120.0.45 -> SaaS_IP`, post-Hide-NAT `CheckPoint_Ext_VIP -> SaaS_IP`.',
        difficulty: 'Principal'
      },
      {
        q: 'Why does F5 BIG-IP require `tcpdump -ni 0.0:nnnp` flags (`:nnnp`) instead of standard Linux `tcpdump -i eth0`?',
        a: 'Interface `0.0` captures across all TMM switch-fabric lanes simultaneously, `:nnn` injects rich **`f5ethtrailer`** metadata (Virtual Server name, RST cause, VLAN/TMM ID), and `:p` correlates the ingress clientside flow automatically with its paired egress serverside peer flow!',
        difficulty: 'Principal'
      },
      {
        q: 'Why can enabling a `Time Object` inside a Check Point R82 firewall rule drop throughput and spike `fwk` CPU on the perimeter gateway?',
        a: 'Time-bounded rules require dynamic time checks on active sessions (`F2F` / Slowpath handling in `fwk`), preventing **SecureXL** from keeping traffic offloaded in hardware/KPPAK acceleration.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Scenario C Full 4-Vendor Packet Header & NAT Trace',
      objectives: ['Correlate F5 clientside/serverside peer legs (`0.0:nnnp`) and SNAT.', 'Diagnose Infoblox `TCP/53` ECMP split vs Check Point `F2F` bottlenecks.'],
      steps: [
        'Draw the exact 5-tuple transformation across `Endpoint -> F5 -> Check Point -> SaaS`.',
        'Explain why removing `SNAT AutoMap` breaks the server response whenever F5 is deployed in one-arm mode.'
      ]
    },
    references: [
      { label: 'F5 K13637: Capturing Internal TMM Information with tcpdump (:nnnp)', url: 'https://my.f5.com/manage/s/article/K13637' },
      { label: 'Check Point R82 Performance Tuning — SecureXL Commands and Debug', url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_PerformanceTuning_AdminGuide/Content/Topics-PTG/CLI/SecureXL-Commands-and-Debug.htm' }
    ]
  });

  addTopic(catE2E, subE2E, {
    id: 'svc-e2e-flow-k8s-cilium-bgp-evpn-ngfw-core',
    title: 'End-to-End Scenario D: K8s Gateway API -> Cilium eBPF Socket-LB -> `CiliumBGPAdvertisement` ToR Leaf -> EVPN Spine/Border -> NGFW -> Enterprise Core',
    level: 'Principal',
    studyTime: '4h',
    reviewDate: '2026-12-18',
    tags: ['Packet Flow', 'Kubernetes', 'Cilium', 'eBPF', 'BGP', 'EVPN-VXLAN', 'NGFW'],
    designBrief: 'Trace ingress and east-west packets across Kubernetes Gateway API, Cilium eBPF host routing, Cilium BGP Control Plane outbound Anycast advertisements onto Arista/Juniper EVPN-VXLAN leaves, and Border Leaf NGFW inspection.',
    overview: '**Scenario D** bridges Data Center Fabric networking (`Arista EOS / Juniper QFX EVPN-VXLAN`) with Cloud-Native Kubernetes (`Cilium eBPF` + `Gateway API`): (1) Campus client calls `payments-gw.corp.example` -> resolved to `CiliumLoadBalancerIPPool` VIP **`10.240.80.10`**; (2) **Border Leaf (`L3VNI`)** routes traffic through **Perimeter NGFW** into **VRF `CORP_K8S`** across **EVPN-VXLAN Spine (`Type 5 IP Prefix`)** down to **ToR Leaf pairs (`MLAG / ESI-LAG`)**; (3) ToR leaves receive `/32` BGP ECMP routes announced by **Cilium BGP Control Plane (`cilium.io/v2`)** strictly from worker nodes hosting active Pods (**`externalTrafficPolicy: Local`**); (4) **Cilium eBPF (`bpf_sock` + `bpf_lxc`)** bypasses iptables completely, forwarding straight into the Envoy/Gateway pod -> target App Pod (`10.244.x.x`).',
    keyConcepts: [
      {
        term: 'Step 1 (Border Leaf EVPN `Type 5` -> NGFW Inspection -> Spine/Leaf VRF)',
        detail: 'Enterprise traffic from Core/Branch enters **Border Leaf VRF `CORP_CORE`**, crosses the **NGFW** (`L3-L7` Policy + Threat Inspection) into VRF `CORP_K8S`, and enters VXLAN **Type 5 EVPN** across the Spine toward the ToR Leaves serving the Kubernetes bare-metal rack.'
      },
      {
        term: 'Step 2 (Cilium BGP Control Plane Outbound Advertisement to ToR Leaf)',
        detail: 'Worker nodes peer over eBGP with ToR Leaves. **Reminder**: Cilium’s GoBGP control plane **ONLY advertises** `PodCIDR` and `LoadBalancer` VIP `/32`s (`CiliumBGPAdvertisement`) **outbound**—it NEVER programs the Linux kernel routing table from received BGP routes! Rack-to-rack Pod routing depends on the **underlay/ToR Leaf L3 table (`Linux default route -> ToR VIP`)**!'
      },
      {
        term: 'Step 3 (`externalTrafficPolicy: Local` vs `Cluster` & ECMP Health)',
        detail: 'With **`externalTrafficPolicy: Local`** (`Cilium 1.16 v2alpha1` / `1.17+ v2`), ONLY nodes running at least one Ready backend Pod advertise `10.240.80.10/32` via GoBGP—skipping cross-node SNAT hops on direct K8s ingress. **Bounded exceptions:** BGP withdrawal (`EndpointSlice -> ToR/Spine FIB`) is never instantaneous (hundreds of ms to seconds; use `preStop` drain sleep), empty nodes drop packets without fallback during convergence, hard node/dataplane crashes blackhole if GR timers outlive link-down (OSS GoBGP lacks BFD), and upstream L4/L7 SNAT proxies (`F5`/NGFW) still mask client IPs unless `PROXY`/`XFF` is configured.'
      },
      {
        term: 'Step 4 (Cilium eBPF Datapath: `XDP`/`tc` + `bpf_sock` + WireGuard/Native MTU)',
        detail: 'Packet hits Node NIC, enters eBPF directly (`skipping netfilter/iptables chains completely!`), hits **Gateway API (`Envoy` / Cilium Ingress)** -> eBPF `Socket-LB` translates Service VIP straight to Pod IP without conntrack NAT loops -> reaches backend Pod inside `encap` (`VXLAN/Geneve`) or **`native-routing`** with MTU matched cleanly (`1500` vs `9000` underlay jumbo!).'
      }
    ],
    architectureDetails: [
      'Why Rack-1 Node -> Rack-2 Pod Fails Even When ToR BGP Shows Both `PodCIDRs` Healthy: Because Cilium BGP does NOT inject peer BGP routes into Linux `ip route`, each worker node relies on its **default gateway (`ToR Anycast VIP` in VRF `CORP_K8S`)** to reach remote racks—if `rp_filter=1 (strict)` on worker NICs clashes with asymmetric LACP/VXLAN returns or ToR misses the `Type 5` VRF import, inter-rack Pod traffic drops silently!',
      'Underlay Jumbo MTU (`9000–9216B`) vs Overlay Encapsulation Budget: Inside an EVPN-VXLAN DC (`+50B` VXLAN header) carrying Cilium VXLAN/Geneve (`+50B`) or WireGuard (`+60B–80B`), leaving worker NICs at `MTU 1500` without inner Pod MTU tuning triggers immediate cross-node large-payload stalls!',
      'Preconditions & Operational Risk Warning: Before deploying Cilium BGP + EVPN-VXLAN in production, confirm (1) Cilium version supports `cilium.io/v2` GA BGP CRDs (`1.17+`; `v2alpha1` only in `1.16`), (2) `sysctl net.ipv4.conf.all.rp_filter=2 (loose)` or disabled where native multi-NIC exists, (3) ToR BGP `maximum-paths` allows ECMP across all hosting worker nodes, and (4) NGFW `CORP_CORE <-> CORP_K8S` stays symmetric across Border Leaf pairs.',
      'Deterministic Rollback: Keep `CiliumLoadBalancerIPPool` scoped cleanly per non-overlapping `/24` VIP range (`10.240.80.0/24`); rolling back a problematic `CiliumBGPAdvertisement` or `Gateway/HTTPRoute` canary shift takes one `kubectl apply` or `weight: 100 -> 0` traffic split without touching leaf BGP neighbor configs.'
    ],
    cliConfigs: [
      {
        title: 'Scenario D Cross-Layer Verification: Arista/Juniper ToR Leaf + Linux + Cilium + Hubble',
        platform: 'ToR EVPN Leaf & Kubernetes Worker Node Diagnostics (Read-Only)',
        code: `# 1. On ToR Leaf (e.g., Arista EOS): Verify /32 LB VIP advertised ONLY by active hosting nodes (ECMP!):
show bgp vrf CORP_K8S 10.240.80.10/32
show ip route vrf CORP_K8S 10.240.80.10/32

# 2. On Kubernetes / Cilium CLI: Inspect Cilium v2 BGP peer state & advertised VIPs:
cilium bgp peers
cilium bgp routes advertised ipv4 unicast

# 3. Inspect real-time eBPF packet flow & drop reason cleanly via Hubble:
hubble observe --to-ip 10.244.2.15 --verdict DROPPED -f`
      },
      {
        title: 'Linux Kernel `rp_filter` & MTU Check on Worker Nodes (Read-Only)',
        platform: 'Kubernetes Worker Node Network Validation',
        code: `sysctl net.ipv4.conf.all.rp_filter net.ipv4.conf.default.rp_filter
ip link show | grep -E "mtu|cilium_host|eth0"`
      }
    ],
    expected: 'Simulated evidence: ToR Leaf `show bgp vrf CORP_K8S` lists `/32` ECMP next-hops exclusively for nodes hosting Ready Pods (`externalTrafficPolicy: Local`); `cilium bgp peers` reports `Established`; `hubble observe` traces `FORWARDED` eBPF packets cleanly without `POLICY_DENIED` or MTU drops.',
    comparisonTable: {
      title: 'Scenario D Packet Transformation & Failure Map',
      headers: ['Layer / Hop', 'Mechanism', 'Source / Dest IP State', 'Top Production Failure'],
      rows: [
        ['**1. Border Leaf + NGFW**', 'EVPN `Type 5` <-> NGFW Zone Policy', 'Core `10.50.x.x -> 10.240.80.10`', 'Asymmetric return across Border Leaf pairs bypasses NGFW'],
        ['**2. Spine -> ToR Leaf**', 'VXLAN L3VNI + ToR eBGP ECMP', 'VTEP outer IP wraps inner packet', 'Missing VRF `route-target` import or ToR `maximum-paths 1` kills ECMP'],
        ['**3. Cilium BGP CP**', 'Outbound-only GoBGP (`v2` GA in `1.17+`)', 'Advertises `/32` VIP + PodCIDR outbound', 'Expecting Cilium GoBGP to install *inbound* Linux FIB routes!'],
        ['**4. Worker eBPF (`bpf_sock`/Hubble)**', 'eBPF Socket-LB / Native vs Overlay', 'Gateway/Pod preserves real `10.50.x.x` (`Local`)', '`rp_filter=1` drop or nested VXLAN MTU mismatch']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Clients intermittently hit `Connection Refused / Timeout` after scaling `payments-gw` from 3 replicas down to 1',
        causes: [
          'Service used **`externalTrafficPolicy: Cluster`** alongside static BGP or slow health-check withdrawal, OR ToR Leaf cached stale ECMP next-hop after Pod termination.'
        ],
        resolution: [
          'Use **`externalTrafficPolicy: Local`** with `CiliumBGPAdvertisement` + short BGP hold timers (`e.g. 3/9s`) and `preStop` Envoy drain hooks so terminating nodes withdraw `/32` cleanly before dropping sockets.'
        ]
      },
      {
        symptom: 'Cross-rack Pod-to-Pod traffic fails `hubble` / `tcpdump` despite both ToR leaves receiving `PodCIDR` routes in BGP',
        causes: [
          'Strict **`net.ipv4.conf.*.rp_filter = 1`** on worker nodes dropped encapsulated/asymmetric packets returning via alternate bond/VLAN, OR ToR lacked inter-rack `Type 5` EVPN export.'
        ],
        resolution: [
          'Verify `show bgp evpn route-type ip-prefix` on Spine/ToR leaves AND set worker `rp_filter=2` (`loose` / disabled as required by Cilium).'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'In Scenario D, why does switching the Kubernetes Service from `externalTrafficPolicy: Cluster` to **`Local`** solve both **real client IP logging** AND eliminate extra inter-node hops?',
        a: 'With `Cluster`, ToR leaves send traffic to *any* worker node, forcing an extra cross-node SNAT (`hiding client IP!`) to reach a node hosting the Pod. With **`Local`**, Cilium BGP advertises `10.240.80.10/32` only from nodes holding a Ready Pod, avoiding cross-node SNAT on direct traffic—provided upstream firewalls/F5 do not SNAT first, `preStop` drain outlasts ToR BGP `WITHDRAW` convergence, and ECMP/GR timers do not leave stale routes on node crashes.',
        difficulty: 'Principal'
      },
      {
        q: 'If Rack-2 worker nodes cannot reach Rack-1 Pods in native routing mode, why is modifying **Cilium GoBGP ASN** the *wrong* fix—and where do you actually look?',
        a: 'Cilium BGP Control Plane is **outbound-only** and does NOT install inbound BGP routes into Linux kernel FIB! Worker nodes reach remote racks through their **ToR Leaf Anycast Gateway + EVPN-VXLAN Spine (`Type 5`)**, so you troubleshoot ToR/EVPN VRF routing and worker `rp_filter` rather than Cilium’s ASN.',
        difficulty: 'Principal'
      },
      {
        q: 'How does **Hubble (`hubble observe --verdict DROPPED`)** isolate eBPF policy vs network drops faster than raw `tcpdump`?',
        a: 'Hubble reads identity-enriched eBPF ring-buffer events directly from Cilium datapath hooks, tagging the exact source/dest Pod labels, Service name, and L3/L4/L7 verdict (`POLICY_DENIED`, `CT_MAP_INSERT_FAILED`, `STALE_OR_UNROUTABLE_IP`) in real time.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Scenario D Cross-Fabric Trace (`EVPN Border -> ToR BGP -> Cilium Hubble`)',
      objectives: ['Correlate ToR Leaf ECMP next-hops with `cilium bgp routes advertised`.', 'Diagnose `rp_filter`, nested VXLAN MTU, and `externalTrafficPolicy: Local` transitions.'],
      steps: [
        'Compare ToR `show bgp vrf CORP_K8S` next-hops against nodes hosting Ready Pods.',
        'Trace every packet boundary from `Client -> Border Leaf -> NGFW -> Spine -> ToR -> eBPF Socket-LB -> Pod`.'
      ]
    },
    references: [
      { label: 'Cilium BGP Control Plane (v2 GA) Documentation', url: 'https://docs.cilium.io/en/stable/network/bgp-control-plane/bgp-control-plane/' },
      { label: 'Arista EOS EVPN-VXLAN Design & Route Types', url: 'https://www.arista.com/en/um-eos/eos-evpn-vxlan' }
    ]
  });
})();
