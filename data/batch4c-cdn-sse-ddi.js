/**
 * Batch 4C — Enterprise Edge, SSE & DDI Deep Curriculum:
 * - Part 1: 5 Cloudflare Topics (Anycast/Proxy, SSL Strict/mTLS, cloudflared/WARP, Magic WAN, WAF/Terraform)
 * - Part 2: 3 Akamai Topics (Property Manager/Origin Shield/SureRoute, GTM/Edge DNS, App & API Protector)
 * - Part 3: 4 Netskope Topics (NewEdge Steering, CASB Instance Detection, DLP/SSL Bypass, NPA Publishers)
 * - Part 4: 4 BlueCat Topics (BAM/BDDS xHA, DHCP Failover & Deployment Queues, REST v2 API, DDI Comparison)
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

  const catEdge = {
    id: 'cdn-edge-cloudflare-akamai',
    name: 'Edge Security, CDN & Anycast WAN (Cloudflare & Akamai)',
    icon: '🌐',
    summary: 'Cloudflare Anycast Proxy, SSL Strict/mTLS, cloudflared/WARP, Magic WAN GRE/IPsec 1360B MSS, WAF GitOps, Akamai Property Manager, Origin Shield, SureRoute, GTM & App & API Protector.'
  };
  const subCF = {
    id: 'cloudflare-edge-wan',
    name: 'Cloudflare Proxy, SSL/mTLS, cloudflared, Magic WAN & WAF GitOps'
  };
  const subAkamai = {
    id: 'akamai-edge-gtm-waf',
    name: 'Akamai Property Manager, Origin Shield, GTM & App & API Protector'
  };

  const catNetskope = {
    id: 'sse-casb-netskope',
    name: 'Cloud Security & CASB / SSE (Netskope NewEdge)',
    icon: '🛡️',
    summary: 'Netskope NewEdge IPSec/GRE steering, inline & API CASB instance detection, Unified DLP/SSL bypass troubleshooting, and NPA Private Access Publishers.'
  };
  const subNetskope = {
    id: 'netskope-newedge-casb-npa',
    name: 'NewEdge Steering, Inline/API CASB, Unified DLP & NPA Publishers'
  };

  const catBlueCat = {
    id: 'ddi-bluecat-enterprise',
    name: 'Enterprise DDI & BlueCat Integrity (BAM / BDDS)',
    icon: '🗂️',
    summary: 'BlueCat Integrity BAM/BDDS xHA architecture, DHCP failover & deployment queues, RESTful v2 API Python automation, and Infoblox/AD DDI migrations.'
  };
  const subBlueCat = {
    id: 'bluecat-bam-bdds-automation',
    name: 'BAM/BDDS xHA Architecture, DHCP Failover, REST v2 API & DDI Migration'
  };

  // =========================================================================
  // PART 1: 5 CLOUDFLARE ENTERPRISE TOPICS
  // =========================================================================

  addTopic(catEdge, subCF, {
    id: 'svc-cf-anycast-dns-proxy-architecture',
    title: 'Cloudflare Anycast BGP, Orange-Cloud Proxy Modes, CNAME Flattening & Edge Routing',
    level: 'Senior',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['Cloudflare', 'Anycast', 'DNS', 'CNAME Flattening', 'CDN', 'Reverse Proxy'],
    designBrief: 'Distinguish authoritative DNS-only (Grey Cloud) from reverse-proxied (Orange Cloud) records, prevent accidental proxy breaks on non-HTTP SRV/SSH ports, and debug Anycast colocation routing.',
    overview: 'Every Cloudflare zone operates **Anycast BGP (`1.1.1.x`, enterprise edge VIPs)** across global PoPs, meaning a DNS lookup resolves to Cloudflare edge IPs (`104.x` / `172.64.x` or Bring-Your-Own-IP) whenever **Orange-Cloud (`Proxied`)** is enabled. Switching an `A` or `CNAME` record from **Grey-Cloud (`DNS-only`)** to Orange-Cloud automatically terminates TLS, caches static assets, enforces WAF, and hides origin IPs—but **immediately drops arbitrary non-HTTP TCP/UDP ports** (`SSH 22`, `RDP 3389`, `SMTP 25`) unless Cloudflare Spectrum or `cloudflared` is licensed and configured!',
    keyConcepts: [
      {
        term: 'Orange-Cloud (`Proxied`) vs Grey-Cloud (`DNS-only`)',
        detail: '**Grey-Cloud** makes Cloudflare act strictly as a fast Anycast authoritative DNS server returning your raw origin IP directly. **Orange-Cloud** substitutes Cloudflare edge Anycast IPs in DNS responses and proxies HTTP/HTTPS (`80/443` plus selected HTTP ports like `8080/8443`) through Cloudflare WAF, caching, and DDoS scrubbing.'
      },
      {
        term: 'Apex CNAME Flattening (`@` Zone Apex)',
        detail: 'RFC 1034/1912 prohibits `CNAME` records coexisting with `SOA`/`NS` at the zone apex (`corp.example`). Cloudflare resolves the target CNAME behind the scenes at the edge and synthesizes `A`/`AAAA` answers for apex queries (**CNAME Flattening**), enabling `corp.example -> lb.elb.amazonaws.com` cleanly without breaking MX or TXT records.'
      },
      {
        term: 'Origin Header Preservation (`CF-Connecting-IP` & `True-Client-IP`)',
        detail: 'Because origin servers now see Cloudflare edge egress IPs as the TCP source, web logs lose real client IPs unless Nginx/ALB/Apache extracts **`CF-Connecting-IP`** (or **`X-Forwarded-For`**) and strictly trusts only published Cloudflare IP ranges (`https://www.cloudflare.com/ips/`).'
      },
      {
        term: 'Anycast Colocation Inspection (`/cdn-cgi/trace`)',
        detail: 'Every Orange-Cloud hostname serves `https://<host>/cdn-cgi/trace`, returning the exact terminating airport PoP code (`colo=WAW` or `FRA`), observed client IP, TLS version, HTTP/3 state, and WARP status—essential for proving whether traffic took an unintended overseas PoP due to ISP peering.'
      }
    ],
    architectureDetails: [
      'Origin Lock-Down Strategy: Putting a domain behind Orange-Cloud without blocking direct-to-origin HTTP/HTTPS on your perimeter firewall (Palo Alto/AWS SG) allows attackers who discover legacy DNS history IPs to bypass Cloudflare WAF completely! Restrict origin port `443` strictly to Cloudflare edge prefixes (or use **Authenticated Origin Pulls** + **`cloudflared`**).',
      'Hairpin/Subdomain Trap with Non-HTTP Protocols: Never Orange-Cloud `vpn.corp.example`, `sftp.corp.example`, or `mail.corp.example`—standard Cloudflare proxy strips non-HTTP protocols, breaking IPsec/SFTP/SMTP instantly.',
      'Preconditions & Operational Risk Warning: Before flipping an existing Grey-Cloud production API record to Orange-Cloud, confirm origin firewall allows Cloudflare egress prefixes, upload matching Origin/Edge TLS certificates, verify payload sizes do not exceed plan upload limits (`100 MB` Free/Pro/Business, `500 MB` Enterprise default before streaming), and confirm WebSocket/gRPC flags are enabled.',
      'Deterministic Rollback: Toggling a DNS record from Orange-Cloud (`proxied: true`) back to Grey-Cloud (`proxied: false`) with a low `60s`–`120s` TTL restores direct origin routing within minutes if an unexpected WAF block or upload limit disrupts production.'
    ],
    cliConfigs: [
      {
        title: 'Anycast PoP Verification, Edge Trace & Origin Header Diagnostics (Read-Only)',
        platform: 'curl & dig Edge Inspection (Linux/macOS Workstation)',
        code: `# 1. Inspect authoritative DNS response (Orange-Cloud returns Cloudflare Anycast IPs)
dig +short app.corp.example A

# 2. Query terminating Cloudflare Anycast colo & TLS/HTTP protocol metadata
curl -s https://app.corp.example/cdn-cgi/trace
# Expected fields: colo=WAW, http=http/3, tls=TLSv1.3, ip=198.51.100.25

# 3. Verify origin cache status & Ray ID returned in HTTP response headers
curl -sI https://app.corp.example/assets/app.js | grep -iE "cf-ray|cf-cache-status|server"
# Example: cf-ray: 8f12ab34cd567890-WAW | cf-cache-status: HIT`
      },
      {
        title: 'Nginx Real-IP Restoration & Cloudflare Edge Lock-Down Stanza',
        platform: 'Nginx Origin Server Behind Cloudflare Proxy (Synthetic Example)',
        code: `# /etc/nginx/conf.d/cloudflare-realip.conf
# Trust ONLY documented Cloudflare Anycast egress ranges before reading CF-Connecting-IP:
set_real_ip_from 173.245.48.0/20;
set_real_ip_from 103.21.244.0/22;
set_real_ip_from 104.16.0.0/13;
set_real_ip_from 172.64.0.0/13;
real_ip_header CF-Connecting-IP;`
      }
    ],
    expected: 'Simulated evidence: `dig app.corp.example` returns Cloudflare Anycast IPs, `/cdn-cgi/trace` confirms `colo=WAW` (`TLSv1.3`), headers include `cf-ray: ...-WAW` and `cf-cache-status: HIT`, and origin Nginx access logs accurately show client IP `198.51.100.25` via `CF-Connecting-IP` instead of `172.68.x.x`.',
    comparisonTable: {
      title: 'Cloudflare Proxy Mode Selection Matrix',
      headers: ['Mode', 'DNS Answer IP', 'Supported Protocols', 'WAF / DDoS / Caching', 'Typical Breakage if Misused'],
      rows: [
        ['Grey-Cloud (`DNS-only`)', 'Raw Origin Public IP', 'All IP/TCP/UDP ports', 'None (Authoritative DNS only)', 'Exposes origin IP; no L7 protection'],
        ['Orange-Cloud (`Proxied`)', 'Cloudflare Anycast VIP', 'HTTP/HTTPS (`80/443`, WebSocket, gRPC)', 'Full L7 WAF, Cache, SSL Edge', 'Breaks SSH/SFTP/SMTP/IPsec on same FQDN'],
        ['Spectrum (Enterprise)', 'Cloudflare Anycast VIP', 'Arbitrary TCP/UDP + PROXY Protocol', 'L4 DDoS + TLS termination', 'Requires Enterprise entitlement']
      ]
    },
    troubleshooting: [
      {
        symptom: 'CI/CD SSH or SFTP pipelines to `git.corp.example` time out immediately after onboarding domain to Cloudflare Proxy',
        causes: [
          'The `A`/`CNAME` record for `git.corp.example` was left Orange-Cloud (`Proxied`), dropping TCP port `22` at the edge.'
        ],
        resolution: [
          'Switch `git.corp.example` DNS to Grey-Cloud (or migrate SSH behind **`cloudflared`** Access SSH / Spectrum if Enterprise), separating web hostname from SSH/SFTP hostnames.'
        ]
      },
      {
        symptom: 'Enterprise incident reports client rate-limiter banned Cloudflare itself, blocking 5,000 legitimate users simultaneously',
        causes: [
          'Origin web app / WAF rate-limited source IP without reading **`CF-Connecting-IP`**, causing all traffic arriving from a single Cloudflare PoP egress IP to share one rate counter.'
        ],
        resolution: [
          'Configure `real_ip_header CF-Connecting-IP` (or ALB/NGFW XFF inspection) restricted strictly to Cloudflare IP blocks.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why does Cloudflare use **CNAME Flattening** at the zone apex (`corp.example`), and what RFC problem does it solve?',
        a: 'RFC 1034 forbids placing a `CNAME` at the same node as `SOA` and `NS` (the zone apex), which would otherwise break domain resolution and `MX`/`TXT` mail records. Cloudflare resolves the external target (such as an AWS ELB DNS name) internally and returns synthesized `A`/`AAAA` records directly at the apex.',
        difficulty: 'Senior'
      },
      {
        q: 'If you enable Orange-Cloud on `api.corp.example`, how can an attacker still bypass Cloudflare WAF, and how do you close that hole?',
        a: 'By connecting directly to the raw origin IP (discovered via historical DNS databases or shared certs) on TCP/443. You close it by blocking all public internet ingress at the origin firewall except Cloudflare IP feeds, enabling **Authenticated Origin Pulls (mTLS)**, or terminating origin connectivity via outbound **`cloudflared`** tunnels.',
        difficulty: 'Principal'
      },
      {
        q: 'How do you prove to an ISP or application team whether high latency originates on the client->Cloudflare path versus Cloudflare->Origin?',
        a: 'Pull `https://<host>/cdn-cgi/trace` to confirm the Anycast `colo=` airport code (verifying the user is not hairpinned to a distant continent), then compare `cf-cache-status` (`HIT` vs `DYNAMIC`/`MISS`) and origin server TTFB headers (`cf-ray` correlation) directly.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Edge Anycast Path & Header Forensics Across Proxied Subdomains',
      objectives: ['Differentiate proxied vs DNS-only host behavior using `dig` and `curl`.', 'Design safe firewall allow-lists using Cloudflare IP ranges and `CF-Connecting-IP`.'],
      steps: [
        'Compare `dig +short` answers and HTTP headers (`CF-Ray`, `CF-Cache-Status`) on an Orange-Cloud host vs Grey-Cloud host.',
        'Inspect `/cdn-cgi/trace` output and document why non-HTTP subdomains (`vpn.`, `sftp.`) require DNS-only or Spectrum/Tunnel separation.'
      ]
    },
    references: [
      { label: 'Cloudflare Proxy Status (Orange vs Grey Cloud)', url: 'https://developers.cloudflare.com/dns/manage-dns-records/reference/proxied-dns-records/' },
      { label: 'Cloudflare CNAME Flattening & Edge IPs', url: 'https://developers.cloudflare.com/dns/cname-flattening/' }
    ]
  });

  addTopic(catEdge, subCF, {
    id: 'svc-cf-ssl-strict-authenticated-origin-pulls',
    title: 'Cloudflare SSL/TLS Modes (Flexible 301 Redirect Loop vs Full Strict) & Authenticated Origin Pulls (mTLS)',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['Cloudflare', 'TLS', 'Flexible SSL', 'Full Strict', 'mTLS', 'Origin CA'],
    designBrief: 'Eliminate ERR_TOO_MANY_REDIRECTS caused by Flexible SSL mode, enforce end-to-end TLS verification with Full (Strict), and deploy Authenticated Origin Pulls using mutual TLS certificates.',
    overview: 'One of the highest-frequency production outages during Cloudflare onboarding happens when an admin leaves zone encryption set to **`Flexible`**: Cloudflare terminates HTTPS from the browser on port `443`, then downgrades its backend leg to **cleartext HTTP on port `80`**! If the origin web server (Nginx, IIS, ALB) enforces an `HTTP -> HTTPS 301` redirect, every request bounces endlessly (`ERR_TOO_MANY_REDIRECTS`), while sensitive traffic silently crosses the backbone unencrypted. Switching to **`Full (Strict)`** paired with **Cloudflare Origin CA** or public CA certificates plus **Authenticated Origin Pulls (mTLS)** enforces strict TLS verification and eliminates cleartext HTTP downgrade on the Cloudflare-to-origin leg.',
    keyConcepts: [
      {
        term: '`Flexible` Mode Downgrade & `301` Infinite Redirect Loop',
        detail: 'Client sends `HTTPS -> Cloudflare`; Cloudflare sends `HTTP/80 -> Origin`; Origin sees `port 80` and replies `301 https://...`; Client requests `HTTPS -> Cloudflare` again until the browser aborts with `ERR_TOO_MANY_REDIRECTS`.'
      },
      {
        term: '`Full` vs `Full (Strict)` Certificate Validation',
        detail: '`Full` sends HTTPS to origin on port `443` but **blindly accepts expired, self-signed, or mismatched origin certificates** (vulnerable to MITM between edge and origin!). **`Full (Strict)`** enforces cryptographic validation against a trusted public CA or a **Cloudflare Origin CA** certificate signed up to 15 years.'
      },
      {
        term: 'Cloudflare Origin CA vs Public Let’s Encrypt on Origin',
        detail: 'A **Cloudflare Origin CA certificate** is signed by Cloudflare’s internal root, strictly trusted ONLY by Cloudflare edge proxies (browsers show untrusted if hit directly!), making it ideal for origin servers locked behind Cloudflare—eliminating 90-day ACME renewals on closed backends.'
      },
      {
        term: 'Authenticated Origin Pulls (Mutual TLS Edge -> Origin)',
        detail: 'Even with origin IP allow-lists, multi-tenant Cloudflare edge servers could forward traffic from someone else’s zone pointing at your IP! Enabling **Authenticated Origin Pulls** presents a Cloudflare client cert (`mTLS`) verified by your origin (`ssl_verify_client on`) using Cloudflare CA or your custom enterprise client CA.'
      }
    ],
    architectureDetails: [
      'Why Per-Page / Per-Hostname Override Order Matters: A global `Full (Strict)` zone can still contain legacy HTTP-only origin subdomains if explicitly overridden via **Configuration Rules** (`SSL = Full` or `Flexible` per hostname), avoiding breaking an entire zone for one legacy backend.',
      'Minimum TLS Version & Cipher Policy: Standardize on `Minimum TLS Version = TLS 1.2` (`TLS 1.3` preferred) and disable legacy `TLS 1.0/1.1` ciphers to maintain PCI-DSS / ISO 27001 compliance at the edge.',
      'Preconditions & Operational Risk Warning: Never flip a zone directly from `Flexible` to `Full (Strict)` before confirming port `443` is open to Cloudflare AND a valid matching SAN certificate (public CA or Cloudflare Origin CA) is installed on the origin—otherwise Cloudflare immediately throws **`HTTP 525 (SSL Handshake Failed)`** or **`HTTP 526 (Invalid SSL Certificate)`** globally!',
      'Deterministic Rollback: Keep `SSL/TLS` mode documented in Terraform/audit logs; if switching to `Full (Strict)` triggers `526 Invalid Certificate` on an overlooked legacy hostname, step temporarily to `Full` (never `Flexible` if origin does 301 HTTPS!) or add a scoped Configuration Rule for that single hostname while repairing its origin cert.'
    ],
    cliConfigs: [
      {
        title: 'Diagnose `Flexible` Redirect Loops & Origin TLS Verification (`openssl` + `curl`)',
        platform: 'Endpoint & Origin Verification CLI (Read-Only)',
        code: `# 1. Reproduce Flexible 301 loop safely (watch Location bounce back to same HTTPS URL):
curl -sI https://app.corp.example/ | grep -iE "HTTP/|location:|cf-ray"

# 2. Bypass Cloudflare using --resolve to inspect what origin port 443 actually presents:
curl -vkI --resolve app.corp.example:443:203.0.113.40 https://app.corp.example/
openssl s_client -connect 203.0.113.40:443 -servername app.corp.example </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates -ext subjectAltName`
      },
      {
        title: 'Nginx Origin Mutual TLS (`Authenticated Origin Pulls`) Configuration',
        platform: 'Nginx Origin TLS Terminating Config (Synthetic Example)',
        code: `server {
  listen 443 ssl http2;
  server_name app.corp.example;

  # Cloudflare Origin CA or valid Let's Encrypt cert + key:
  ssl_certificate     /etc/ssl/certs/corp-origin.pem;
  ssl_certificate_key /etc/ssl/private/corp-origin.key;

  # Require Cloudflare Edge mTLS Client Cert (prevents spoofing from other zones!):
  ssl_client_certificate /etc/ssl/certs/cloudflare-origin-pull-ca.pem;
  ssl_verify_client on;
}`
      }
    ],
    expected: 'Simulated evidence: Before fix, `curl -I` repeats `HTTP/2 301` -> `location: https://app.corp.example/` indefinitely. After installing a valid Origin CA cert + enabling `Full (Strict)` and `ssl_verify_client on`, direct bypass hits fail TLS client cert handshake (`400 No required SSL certificate was sent`), while proxied requests through Cloudflare return `HTTP/2 200`.',
    comparisonTable: {
      title: 'Cloudflare SSL/TLS Encryption Modes & Failure Signatures',
      headers: ['Mode', 'Client -> Edge', 'Edge -> Origin', 'Validates Origin Cert?', 'Classic Failure Signature'],
      rows: [
        ['`Off`', 'HTTP (redirects HTTPS->HTTP)', 'HTTP (`80`)', 'No', 'Cleartext credentials; modern HSTS browsers fail'],
        ['`Flexible`', 'HTTPS (`443`)', 'HTTP (`80`) **cleartext!**', 'No', '`ERR_TOO_MANY_REDIRECTS` when origin redirects 80->443'],
        ['`Full`', 'HTTPS (`443`)', 'HTTPS (`443`)', 'No (accepts self-signed)', 'Vulnerable to MITM or silently hides expired origin certs'],
        ['`Full (Strict)`', 'HTTPS (`443`)', 'HTTPS (`443`)', '**Yes** (Public/Origin CA + SAN)', 'Returns **`526`** if SAN mismatches or cert expired; **`525`** if handshake fails']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Site immediately returns `ERR_TOO_MANY_REDIRECTS` right after flipping DNS record to Orange-Cloud',
        causes: [
          'Zone SSL mode defaulted to **`Flexible`**, sending HTTP/80 to an origin ALB/Nginx configured with `return 301 https://$host$request_uri;`.'
        ],
        resolution: [
          'Verify origin port `443` has a valid SAN certificate, then switch Cloudflare SSL/TLS encryption mode immediately to **`Full (Strict)`**.'
        ]
      },
      {
        symptom: 'Switching zone to `Full (Strict)` triggers `HTTP 526 Invalid SSL Certificate` across one microservice',
        causes: [
          'That subdomain’s origin still presents an expired cert, self-signed lab cert, or SAN missing the hostname.'
        ],
        resolution: [
          'Test directly with `curl --resolve ...:443:<origin_ip>` to read the exact cert CN/SAN/expiry, then deploy a Cloudflare Origin CA or valid ACME cert on the origin.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Explain packet-by-packet why Cloudflare **`Flexible` SSL** causes `ERR_TOO_MANY_REDIRECTS` when added in front of an existing HTTPS origin.',
        a: 'The browser connects to Cloudflare via HTTPS, so `Strict` HSTS works on the front leg, but `Flexible` makes Cloudflare connect to the origin over plain HTTP port `80`. The origin sees an unencrypted request, obeys its redirect rule, and sends `301 https://...` back to the client—creating an infinite redirect loop.',
        difficulty: 'Senior'
      },
      {
        q: 'Why is IP allow-listing Cloudflare prefixes on your firewall still insufficient without **Authenticated Origin Pulls (mTLS)**?',
        a: 'Cloudflare’s Anycast egress IPs are shared across millions of customer zones; a malicious tenant could configure their own zone origin pointing to your public IP and trick your firewall’s IP filter unless the origin validates a custom/dedicated mTLS client certificate.',
        difficulty: 'Principal'
      },
      {
        q: 'What is the exact operational difference between **`HTTP 525`** and **`HTTP 526`** in Cloudflare?',
        a: '`525` means the TCP connection succeeded on port 443, but the TLS handshake failed (protocol/cipher mismatch, firewall SNI reset, or non-TLS listener on 443). `526` specifically occurs in `Full (Strict)` mode when TLS handshake completes, yet the origin certificate fails validation (expired, untrusted issuer, or wrong hostname SAN).',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Reproduce `Flexible` 301 Loop vs `Full (Strict)` + Origin mTLS Verification',
      objectives: ['Detect origin certificate SAN mismatches before flipping `Full (Strict)`.', 'Validate `ssl_verify_client` behavior against direct origin probing.'],
      steps: [
        'Run `openssl s_client` directly against your origin VIP with `-servername` matching the proxied hostname.',
        'Confirm direct `curl --resolve` receives a client-certificate rejection once `Authenticated Origin Pulls` mTLS is enabled.'
      ]
    },
    references: [
      { label: 'Cloudflare Encryption Modes (Full Strict vs Flexible)', url: 'https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/' },
      { label: 'Cloudflare Authenticated Origin Pulls (mTLS)', url: 'https://developers.cloudflare.com/ssl/origin-configuration/authenticated-origin-pull/' }
    ]
  });

  addTopic(catEdge, subCF, {
    id: 'svc-cf-tunnel-cloudflared-warp-ztna',
    title: 'Cloudflare Zero Trust: `cloudflared` Outbound Tunnels, WARP Enrollment & Access Policies',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['Cloudflare', 'cloudflared', 'WARP', 'Zero Trust', 'ZTNA', 'Access'],
    designBrief: 'Replace inbound DMZ NAT/firewall rules with outbound-only `cloudflared` tunnels, connect private RFC 1918 CIDRs for WARP users, and enforce IdP + device posture via Cloudflare Access.',
    overview: '**Cloudflare Tunnel (`cloudflared`)** runs as a stateless lightweight daemon inside your datacenter, Kubernetes cluster, or AWS VPC that opens **4 redundant outbound connections** (QUIC `UDP/7844` primary, HTTP/2 `TCP/7844` fallback across two edge PoPs) to Cloudflare—zero public IPs or inbound firewall openings required! Combined with **Cloudflare Access** (OIDC/SAML + service tokens) and **WARP Client** (`Split Tunnel Include/Exclude` + Private Network CIDR routing), enterprises publish internal web apps, SSH/RDP, and private subnets identically whether workloads sit on-prem or in multi-cloud.',
    keyConcepts: [
      {
        term: '`cloudflared` 4-Edge Outbound Tunnel Architecture (`UDP/TCP 7844`)',
        detail: 'Each `cloudflared` replica maintains 4 concurrent QUIC (or `http2`) streams to two geographically separate Cloudflare edge datacenters (`region1/region2`). Running 2+ replicas per site ensures active-active zero-port-forwarding HA during OS patching.'
      },
      {
        term: 'Public Hostname Ingress vs Private Network CIDR Routing',
        detail: '**Public Hostnames** map external FQDNs (`jira.corp.example`) directly to `http://10.20.30.10:8080` through Cloudflare Access (browser clientless!). **Private Network Routing** advertises whole RFC 1918 prefixes (`10.20.0.0/16`) across `cloudflared` so endpoints running the **WARP Client** reach non-HTTP internal servers natively by IP/FQDN.'
      },
      {
        term: 'Split Tunnel Precedence (`Exclude` vs `Include`) & Local Domain Fallback',
        detail: 'Out-of-the-box, WARP **excludes** `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, and `100.64.0.0/10`! If you advertise private CIDR `10.20.0.0/16` via `cloudflared`, **private network access silently fails** until you remove `10.0.0.0/8` (or split `10.20.0.0/16` out of Exclude / add to Include) AND configure **Local Domain Fallback** pointing `*.corp.example` to internal Infoblox/AD DNS!'
      },
      {
        term: 'Cloudflare Access Policies & Service Tokens (`CF-Access-Client-Id`)',
        detail: 'Access enforces pre-auth identity (Okta/Entra SAML/OIDC), mTLS, Warp posture, and country rules at Cloudflare’s edge **before a single unauthenticated packet ever crosses `cloudflared` into your LAN**; automated API callers authenticate non-interactively with `CF-Access-Client-Id` / `CF-Access-Client-Secret` headers.'
      }
    ],
    architectureDetails: [
      'Why Leaving Default Split Tunnels Breaks Every First-Time WARP ZTNA Rollout: Cloudflare’s default Exclude list protects home LAN IPs by bypassing all RFC 1918 ranges. An engineer adds `10.50.0.0/16` to `cloudflared --routes`, tests from WARP, and watches packets exit the laptop’s Wi-Fi interface instead of WARP because `10.0.0.0/8` remained in Split Tunnel Exclusions!',
      'Browser SSH/VNC vs WARP Private SSH: Access supports clientless browser-rendered SSH (short-lived ephemeral SSH certs signed by Cloudflare CA!) alongside full WARP-routed native SSH clients.',
      'Preconditions & Operational Risk Warning: Before putting `cloudflared` in production, open outbound `UDP/7844` and `TCP/7844` to `region1.v2.argotunnel.com` and `region2.v2.argotunnel.com` on egress firewalls (do NOT let IPS block QUIC `7844` silently without `http2` fallback), deploy at least 2 HA `cloudflared` containers/VMs per site, and validate Local Domain Fallback IPs are reachable over the tunnel.',
      'Deterministic Rollback: For public web apps, keep legacy reverse-proxy DNS records documented at `60s` TTL (`Grey-Cloud`) or pre-staged `cloudflared` replica pools; rolling back simply removes the Access/Tunnel CNAME route or switches `config.yml` back to an older ingress revision.'
    ],
    cliConfigs: [
      {
        title: '`cloudflared` Declarative Tunnel Ingress + Private Network Routing (`config.yml`)',
        platform: 'cloudflared Daemon Configuration & Verification (Linux)',
        code: `# /etc/cloudflared/config.yml (Token/Named Tunnel HA Ingress Spec)
tunnel: a1b2c3d4-e5f6-7890-abcd-ef1234567890
credentials-file: /etc/cloudflared/a1b2c3d4.json
protocol: quic   # QUIC UDP/7844 primary; falls back to http2 TCP/7844 if 'auto'

warp-routing:
  enabled: true

ingress:
  - hostname: app.corp.example
    service: https://10.20.30.10:8443
    originRequest:
      originServerName: app.corp.example
      noTLSVerify: false
  - hostname: ssh.corp.example
    service: ssh://10.20.30.20:22
  - service: http_status:404

# Add Private CIDR route & verify active tunnel edge connections:
# cloudflared tunnel route ip add 10.20.0.0/16 corp-dc1-tunnel
# cloudflared tunnel info corp-dc1-tunnel
# cloudflared tunnel diag   # captures local metrics/conns`
      },
      {
        title: 'WARP Endpoint Verification (`warp-cli`) & Split-Tunnel Inspection',
        platform: 'Cloudflare WARP Client CLI (Linux/macOS/Windows)',
        code: `# 1. Verify Zero Trust org enrollment, tunnel mode & Gateway DNS status:
warp-cli status
warp-cli settings

# 2. Check active virtual routes pushed by Split Tunnel Include/Exclude profile:
warp-cli network-information

# 3. Run built-in connectivity & QUIC/7844 reachability test:
warp-cli registration show
curl -sI -H "CF-Access-Client-Id: $SVC_ID" -H "CF-Access-Client-Secret: $SVC_SEC" https://api.corp.example/health`
      }
    ],
    expected: 'Simulated evidence: `cloudflared tunnel info corp-dc1-tunnel` lists `2` replicas x `4` active QUIC edge connections (`WAW01`, `FRA02`); `warp-cli status` reports `Connected` in `Gateway with WARP` mode; and `dig` against `internal.corp.example` traverses Local Domain Fallback through the tunnel to `10.20.0.53`.',
    comparisonTable: {
      title: 'Cloudflare ZTNA Connectivity Patterns Compared',
      headers: ['Pattern', 'Endpoint Agent Required?', 'Protocols Supported', 'Typical Use Case'],
      rows: [
        ['`cloudflared` + Access Public Hostname', 'No (clientless browser)', 'HTTP/HTTPS, WebSocket, Browser SSH/RDP', 'Contractors, SaaS-style internal web apps, zero endpoint footprint'],
        ['`cloudflared` + WARP Private Routing', 'Yes (WARP client)', 'Any TCP/UDP/ICMP inside advertised CIDR', 'Full corporate laptops needing native SSH, DB, SMB, ERP clients'],
        ['Cloudflare Mesh / WARP Connector', 'Headless Linux node', 'Bidirectional VPC/Subnet routing', 'Site-to-site / server-to-server mesh without hardware IPsec']
      ]
    },
    troubleshooting: [
      {
        symptom: 'WARP connects cleanly and filters Internet DNS, yet all internal `10.20.x.x` traffic times out silently',
        causes: [
          'Default Cloudflare WARP Split Tunnel **Exclude list still includes `10.0.0.0/8`**, bypassing private network traffic directly to local Wi-Fi instead of entering WARP!'
        ],
        resolution: [
          'Carve `10.20.0.0/16` out of the Split Tunnel Exclude list (or move to **Include Mode**), and add **`corp.example`** under Local Domain Fallback pointing to internal DNS servers.'
        ]
      },
      {
        symptom: '`cloudflared` logs `failed to dial edge with quic: timeout` and drops intermittently behind strict corporate firewall',
        causes: [
          'Perimeter firewall inspects or drops outbound **`UDP/7844`** (`QUIC`) to `region1/2.v2.argotunnel.com` while `protocol: quic` was hardcoded instead of `auto`.'
        ],
        resolution: [
          'Permit outbound `UDP/7844` and `TCP/7844` to documented Cloudflare Tunnel hosts, or set `protocol: http2` (`TCP/7844`) where UDP QUIC cannot traverse.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why can `cloudflared` expose private enterprise applications safely with zero inbound firewall ports opened?',
        a: 'The `cloudflared` daemon initiates 4 persistent outbound QUIC/HTTP2 connections from inside the private network to two Cloudflare edge PoPs; external user requests hit Cloudflare Access first and flow back down those established outbound streams.',
        difficulty: 'Senior'
      },
      {
        q: 'What are the two mandatory WARP configurations that most engineers forget when enabling Private Network (`10.20.0.0/16`) access via `cloudflared`?',
        a: '(1) Removing overlapping RFC 1918 ranges (such as `10.0.0.0/8`) from WARP’s default Split Tunnel **Exclude** list (otherwise packets never enter the WARP tunnel), and (2) adding internal domains under **Local Domain Fallback** pointing to internal resolvers.',
        difficulty: 'Principal'
      },
      {
        q: 'How does Cloudflare Access protect an unpatched internal admin app differently from a traditional perimeter firewall?',
        a: 'Traditional perimeter firewalls pass TCP/TLS straight to the backend app’s HTTP parser before auth; Cloudflare Access terminates TLS and enforces IdP/MFA + device posture **at the edge** before sending a single packet over `cloudflared`, and injects signed JWTs (`Cf-Access-Jwt-Assertion`) for zero-trust origin verification.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Audit `cloudflared` HA Ingress & WARP Split-Tunnel Route Steering',
      objectives: ['Design an HA `config.yml` separating public HTTP Access apps from private CIDR routes.', 'Verify QUIC/HTTP2 fallback behavior and Local Domain Fallback resolution.'],
      steps: [
        'Write a 2-replica `cloudflared` ingress spec for `app.corp.example` and private `10.20.0.0/16`, including explicit `originServerName`.',
        'Trace what happens to a lookup for `db.corp.example` when `10.0.0.0/8` remains in Split Tunnel Exclude vs carved out.'
      ]
    },
    references: [
      { label: 'Cloudflare Tunnel (cloudflared) Architecture & Ports', url: 'https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/' },
      { label: 'Cloudflare WARP Split Tunnels & Private Routing', url: 'https://developers.cloudflare.com/cloudflare-one/connections/connect-devices/warp/configure-warp/route-traffic/split-tunnels/' }
    ]
  });

  addTopic(catEdge, subCF, {
    id: 'svc-cf-magic-wan-gre-ipsec-mss',
    title: 'Cloudflare Magic WAN: Anycast GRE/IPsec Tunnels, Bidirectional Health Checks & 1360-Byte MSS Clamping',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['Cloudflare', 'Magic WAN', 'Anycast', 'GRE', 'IPsec', 'MSS'],
    designBrief: 'Connect branch/DC routers to Cloudflare Anycast via redundant GRE/IPsec tunnels, configure asymmetric/bidirectional ICMP health probes accurately, and clamp TCP MSS to prevent PMTUD blackholes.',
    overview: '**Cloudflare Magic WAN** turns Cloudflare’s global Anycast network into a cloud-delivered WAN backbone with L3/L4 Magic Firewall, NAT, and ZIA/Gateway chaining—**without dynamic IGP/BGP over every GRE/IPsec tunnel**! Instead, routers build dual static GRE or IPsec tunnels toward two distinct **Cloudflare Anycast VIPs** (one per ISP circuit), relying on **Cloudflare Edge ICMP Tunnel Health Checks** (`low`/`mid`/`high` rate) to withdraw failed static routes globally in seconds. Failing to clamp TCP MSS (`1436` for GRE, **`1360` for IPsec**) or blocking asymmetric ICMP replies behind stateful branch firewalls causes catastrophic silent HTTP/TLS hangs.',
    keyConcepts: [
      {
        term: 'Anycast Tunnel Termination & Dual-ISP Static Route Redundancy',
        detail: 'Every Cloudflare edge server globally announces your dedicated Magic WAN Anycast tunnel IP. By pairing ISP-1 WAN IP with Cloudflare Anycast VIP-A and ISP-2 WAN IP with Anycast VIP-B (`priority` weights `100`/`200`), branches connect to the physically closest PoP automatically without manual regional hub pinning.'
      },
      {
        term: 'Tunnel Health Checks (`Request` vs `Reply` & Stateful Firewall Traps)',
        detail: 'Cloudflare servers inject ICMP Echo packets inside the GRE/ESP tunnel toward your router’s tunnel interface (`162.159.x.x -> 10.255.x.2`). If your branch firewall drops inbound unsolicited ICMP over `tunnel0` (or uses `Reply` mode across symmetric firewalls inaccurately), **every PoP marks the tunnel down and blackholes branch return traffic!**'
      },
      {
        term: 'TCP MSS Clamping (`1436` GRE vs `1360` IPsec / ESP)',
        detail: 'Standard `1500B` Ethernet minus `20B` outer IP + `4B` GRE = `1476B` MTU -> **`1436B` TCP MSS max** (`1476 - 40B IP/TCP`). For **IPsec (ESP)**, header/IV/HMAC/padding overhead shrinks safe MSS down to **`<= 1360 bytes`**—mandatory to configure on branch router ingress/tunnel interfaces so TLS handshakes (`ClientHello`/cert chains) never stall on broken PMTUD ISPs.'
      },
      {
        term: 'CNI (Cloudflare Network Interconnect) vs Over-the-Internet Tunnels',
        detail: 'Magic WAN supports physical PNI/Equinix Fabric interconnects (**CNI**) alongside internet GRE/IPsec, enabling deterministic BGP peering for datacenter hubs while remote branches use IPsec.'
      }
    ],
    architectureDetails: [
      'Why Multiple Cloudflare Anycast VIPs Prevent Shared-Fate Failure: Because all edge PoPs share an Anycast VIP, using two distinct Cloudflare Anycast VIPs across two physical ISPs (never tying both ISPs to the exact same VIP without policy routing!) keeps asymmetric return flows deterministic per tunnel pair.',
      'Asymmetric Ingress vs Egress Behind Anycast: A branch router sends outbound packets to the closest edge PoP over ISP-1, while Cloudflare PoPs globally evaluate tunnel health probes independently—remember that `health_check` failures at a single PoP trigger local route rerouting only via healthy alternate tunnels or prioritized backup paths.',
      'Preconditions & Operational Risk Warning: Never cut default route `0.0.0.0/0` into Magic WAN GRE/IPsec before proving (1) ICMP health checks return `UP` (`>= 99%`) from Cloudflare dashboard/API, (2) branch router excludes the outer public peer VIPs from being routed recursively through the tunnel itself, and (3) `ip tcp adjust-mss 1360` is applied.',
      'Deterministic Rollback: Stage Magic WAN static routes with higher administrative distance or dedicated test VRFs (`vrf MAGIC_PILOT`) before migrating production VRFs; removing the pilot VRF or adjusting static route preference restores direct ISP breakout immediately.'
    ],
    cliConfigs: [
      {
        title: 'Cisco IOS-XE Branch IPsec Tunnel + `1360` MSS Clamp for Magic WAN (Synthetic Example)',
        platform: 'Cisco IOS-XE Edge Router -> Cloudflare Magic WAN',
        code: `! 1. Ensure underlay route to Cloudflare Anycast VIP stays in global table (no recursion!)
ip route 162.159.240.10 255.255.255.255 198.51.100.1 name CF_MAGIC_WAN_VIP1

! 2. IKEv2 Policy & Profile matching Cloudflare Magic WAN recommendations (AES-256-GCM / SHA-256)
crypto ikev2 proposal CF-PROPOSAL
 encryption aes-gcm-256
 prf sha256
 group 14
!
crypto ikev2 profile CF-IKEV2
 match identity remote address 162.159.240.10 255.255.255.255
 authentication local pre-share key <SYNTHETIC_ENV_PSK>
 authentication remote pre-share key <SYNTHETIC_ENV_PSK>
 dpd 10 3 periodic

interface Tunnel100
 description Magic WAN Primary IPsec Tunnel
 ip address 172.16.254.2 255.255.255.254
 ip mtu 1380
 ip tcp adjust-mss 1360
 tunnel source GigabitEthernet0/0/0
 tunnel mode ipsec ipv4
 tunnel destination 162.159.240.10
 tunnel protection ipsec profile CF-IPSEC-PROFILE`
      },
      {
        title: 'Verify Cloudflare Tunnel Health Probes & MSS Behavior (Read-Only)',
        platform: 'IOS-XE CLI & Cloudflare Magic API Diagnostic Commands',
        code: `show crypto ikev2 sa detailed
show crypto ipsec sa interface Tunnel100
show interfaces Tunnel100 | include MTU|packets
! Verify bidirectional ICMP health probe reachability from Tunnel100:
ping 172.16.254.1 source Tunnel100 repeat 10 size 1350 df-bit`
      }
    ],
    expected: 'Simulated evidence: `show crypto ipsec sa` shows active `AES-GCM-256` encaps/decaps counters climbing smoothly alongside Cloudflare health-check ICMP packets; `ping ... size 1350 df-bit` passes 10/10; and large HTTPS downloads show SYN/SYN-ACK negotiated MSS clamped to `1360`.',
    comparisonTable: {
      title: 'Cloudflare Magic WAN Tunnel Types & MTU/MSS Budgets',
      headers: ['Tunnel Protocol', 'Recommended Interface MTU', 'Required TCP MSS Clamp', 'Encryption & Key Operational Trade-Off'],
      rows: [
        ['Magic WAN **GRE**', '`1476` bytes', '**`1436` bytes**', 'Unencrypted (24B header); low CPU; requires static public branch IP'],
        ['Magic WAN **IPsec (ESP)**', '`1380`–`1400` bytes', '**`1360` bytes**', 'Encrypted (`AES-GCM`); handles NAT-T (`UDP/4500`); strict MSS needed to avoid fragmentation'],
        ['**CNI** (Direct Cross-Connect)', '`1500`+ bytes', '`1460` bytes', 'Dedicated private BGP circuit at Equinix/CoreSite; highest throughput & SLA']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Magic WAN dashboard flags IPsec tunnel `DOWN` or flapping despite `show crypto ipsec sa` showing healthy phase 2 SAs',
        causes: [
          'Branch firewall or router ACL blocks inbound ICMP Echo requests inside `Tunnel100` sourced from Cloudflare’s Anycast health-check probing IPs, OR tunnel health direction mode (`Reply` vs `Request`) mismatches stateful inspection.'
        ],
        resolution: [
          'Permit `ICMP Echo` between the Magic WAN tunnel /31 endpoints and Cloudflare probe source space, and confirm Cloudflare Health Check mode (`Reply` vs `Request`) matches your firewall policy.'
        ]
      },
      {
        symptom: 'Small pings and DNS succeed over Magic WAN, yet HTTPS websites and large API POSTs freeze after TCP handshake',
        causes: [
          'Classic **PMTUD Blackhole**: inner payload plus ESP encryption exceeds ISP `1500B` MTU while `DF=1` ICMP `Fragmentation Needed` packets are filtered upstream without TCP MSS clamping.'
        ],
        resolution: [
          'Enforce **`ip tcp adjust-mss 1360`** on IPsec tunnel interfaces (`1436` for GRE) and validate with `ping ... size 1350 df-bit`.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why does Cloudflare Magic WAN recommend **`1360` bytes** TCP MSS clamping on IPsec tunnels vs **`1436` bytes** on GRE tunnels?',
        a: 'GRE adds a fixed `24`-byte header (`20B` IP + `4B` GRE) leaving `1476B` MTU (`1436B` MSS), whereas IPsec ESP adds outer IP, UDP NAT-T (if present), ESP header, IV, trailer padding, and ICV—pushing safe unfragmented TCP MSS down to `1360` bytes across `1500B` internet paths.',
        difficulty: 'Principal'
      },
      {
        q: 'How do Cloudflare edge PoPs execute failover in Magic WAN without running OSPF or BGP across branch IPsec tunnels?',
        a: 'Cloudflare uses **Tunnel Health Checks**—every edge PoP injects periodic ICMP probes down the tunnel (`Request` or `Reply` modes) and dynamically lowers priority or stops steering traffic onto tunnels falling below SLO thresholds, routing over higher-priority healthy backups instead.',
        difficulty: 'Senior'
      },
      {
        q: 'What causes a recursive routing meltdown when setting a default route into a Cloudflare GRE/IPsec tunnel, and how do you prevent it?',
        a: 'If `0.0.0.0/0` routes through `Tunnel100`, the router attempts to send the encapsulated outer ESP/GRE packets destined for Cloudflare Anycast VIP `162.159.240.10` back inside `Tunnel100` itself—collapsing the tunnel. You must anchor a `/32` host route (or dedicated underlay VRF) for the Cloudflare Anycast VIP directly toward the physical ISP next hop.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Magic WAN Underlay Safety & IPsec `1360`-Byte MSS Sizing',
      objectives: ['Configure non-recursive Anycast underlay routing on a branch edge router.', 'Validate ICMP DF sweeps and MSS clamping values under ESP overhead.'],
      steps: [
        'Write an IOS-XE underlay static `/32` route + IKEv2 `Tunnel100` stanza with `ip tcp adjust-mss 1360`.',
        'Verify with `ping ... df-bit` sweeps why `1472`-byte pings succeed locally yet fail inside ESP.'
      ]
    },
    references: [
      { label: 'Cloudflare Magic WAN MTU & MSS Clamping Guide', url: 'https://developers.cloudflare.com/magic-wan/reference/mtu-mss/' },
      { label: 'Cloudflare Magic WAN Tunnel Health Checks', url: 'https://developers.cloudflare.com/magic-wan/reference/tunnel-health-checks/' }
    ]
  });

  addTopic(catEdge, subCF, {
    id: 'svc-cf-waf-gateway-terraform-gitops',
    title: 'Cloudflare WAF Custom Rules, Zero Trust Gateway DNS/HTTP Policies & Terraform Provider GitOps',
    level: 'Senior',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['Cloudflare', 'WAF', 'Rulesets Engine', 'Gateway', 'Terraform', 'GitOps'],
    designBrief: 'Operate the Cloudflare Rulesets Engine evaluation order cleanly, combine Gateway DNS/HTTP filtering with WARP, and manage WAF/DNS state declaratively via Terraform without click-ops drift.',
    overview: 'Modern Cloudflare security runs on the unified **Rulesets Engine** (replacing legacy Page Rules and Firewall Rules) alongside **Zero Trust Gateway** (DNS/L4/HTTP filtering for outbound WARP and branch GRE/IPsec traffic). Unchecked manual GUI edits create dangerous drift—or worse, deploying a Terraform `cloudflare_ruleset` with `phase = http_request_firewall_custom` **overwrites ALL existing custom WAF rules in that zone** unless existing rules were imported first! Enterprise teams therefore manage Cloudflare zones, WAF rulesets, and Gateway lists purely via **Terraform GitOps + CI `terraform plan` gates**.',
    keyConcepts: [
      {
        term: 'Rulesets Engine Evaluation Order (`WAF Custom` -> `Rate Limit` -> `Managed WAF`)',
        detail: 'Cloudflare executes L7 security phases sequentially: `IP Access Rules` -> `WAF Custom Rules` (`skip`/`block`/`managed_challenge`) -> `Rate Limiting` -> `Cloudflare Managed Ruleset` / `OWASP`. A `Skip` action in Custom Rules bypasses remaining managed rules strictly for trusted webhooks/SCIM callbacks.'
      },
      {
        term: 'Cloudflare Gateway Three-Layer Pipeline (`DNS` -> `Network L4` -> `HTTP L7`)',
        detail: 'Outbound traffic from WARP or branch tunnels hits **DNS Policies** first (fast sinkholing of malware/C2/categories), then **Network Policies** (non-HTTP IP/port blocking), then **HTTP Policies** (full TLS decryption, CASB tenant restrictions, and AV/DLP inspection).'
      },
      {
        term: 'Terraform `cloudflare_ruleset` Full-Phase Ownership Trap',
        detail: 'In Cloudflare’s Rulesets API, a zone phase (`http_request_firewall_custom`) holds **one authoritative ruleset**. Applying Terraform against a zone that already has manual GUI rules **wipes out manual rules permanently** unless imported via `cf-terraforming` / `import` blocks before `apply`!'
      },
      {
        term: 'Security Event Forensics (`RayID` + `RuleID` + `Source`)',
        detail: 'Every false-positive block exposes a `CF-Ray` ID; querying Cloudflare Security Events by `RayID` reveals the exact **Action**, **Rule ID**, and **Matched Payload Expression**, enabling surgical `Skip` exceptions rather than disabling OWASP globally.'
      }
    ],
    architectureDetails: [
      'Why Surgical WAF Exclusions Beat Disabling Managed Rules: Turning off Cloudflare Managed Ruleset globally to unblock one CRM webhook opens the entire application to SQLi/RCE. Always build a scoped Custom WAF Rule (`http.request.uri.path eq "/api/webhook" and ip.src in $partner_ips -> Skip Managed Ruleset`).',
      'Terraform Drift Prevention Pattern: Use `cf-terraforming generate` / `import` on brownfield zones, separate `DNS` vs `WAF` vs `Gateway` workspaces, and enforce PR review on `terraform plan` diffs.',
      'Preconditions & Operational Risk Warning: Never deploy a new WAF Managed Ruleset or blocking Custom Rule straight to **`Block`** on high-traffic APIs—always run **`Log` (Enterprise) or `Managed Challenge` (browser traffic)** for 48–72 hours first to quantify false positives on legitimate JSON/GraphQL payloads!',
      'Deterministic Rollback: Keep every WAF rule and DNS zone committed in Git; reverting a bad WAF expression or Gateway HTTP block is a single `git revert` + Terraform apply (`< 30s` edge propagation globally).'
    ],
    cliConfigs: [
      {
        title: 'Declarative Cloudflare WAF Custom Ruleset (Terraform HCL Synthetic Example)',
        platform: 'Terraform Cloudflare Provider v4/v5 HCL',
        code: `resource "cloudflare_ruleset" "zone_waf_custom" {
  zone_id     = var.cloudflare_zone_id
  name        = "enterprise-waf-custom"
  description = "Managed by GitOps - DO NOT EDIT IN DASHBOARD"
  kind        = "zone"
  phase       = "http_request_firewall_custom"

  rules {
    action      = "skip"
    expression  = "(http.request.uri.path eq \"/api/v1/scim\" and ip.src in $trusted_idp_egress)"
    description = "Allow trusted IdP SCIM callbacks past OWASP paranoia checks"
    enabled     = true
    action_parameters {
      ruleset = "current"
    }
  }

  rules {
    action      = "block"
    expression  = "(http.request.uri.path contains \"/admin\" and not ip.src in $corp_nat_ips)"
    description = "Block external access to /admin outside Zero Trust egress"
    enabled     = true
  }
}`
      },
      {
        title: 'Brownfield Import & Pre-Apply Drift Inspection (`cf-terraforming` + `terraform`)',
        platform: 'GitOps CI Pipeline Verification Commands',
        code: `# 1. Export existing manual Cloudflare ruleset into HCL before taking Terraform ownership:
cf-terraforming generate --zone "$ZONE_ID" --resource-type "cloudflare_ruleset" > imported_waf.tf

# 2. Verify zero unintended rule deletion before merging PR:
terraform plan -out=tfplan | grep -E "Plan:|destroy|replace"`
      }
    ],
    expected: 'Simulated evidence: `cf-terraforming` captures pre-existing dashboard rules so `terraform plan` outputs `0 to destroy`, and blocked requests log exact `RuleID` + `CF-Ray` headers without dropping legitimate IdP SCIM callbacks.',
    comparisonTable: {
      title: 'Cloudflare Ruleset & Gateway Enforcement Layers',
      headers: ['Layer / Phase', 'Inspects TLS Payload?', 'Best Action for Pilot Testing', 'Common Operational Pitfall'],
      rows: [
        ['Gateway **DNS** Policy', 'No (SNI/FQDN only)', 'Audit / Log first', 'Forgetting encrypted DoH browsers bypass DNS unless WARP enforces HTTP policy'],
        ['WAF **Custom Rules**', 'Yes (HTTP/TLS edge)', '`Log` or `Managed Challenge`', 'Applying Terraform `cloudflare_ruleset` overwrites unimported GUI rules'],
        ['WAF **Managed Ruleset**', 'Yes (OWASP/signatures)', 'Log mode -> Block per signature', 'Blocking large JSON/XML APIs cleanly requires targeted rule exclusions, not global off']
      ]
    },
    troubleshooting: [
      {
        symptom: 'First `terraform apply` on Cloudflare WAF silently erased 14 manually created dashboard firewall rules',
        causes: [
          'Cloudflare’s `http_request_firewall_custom` phase treats the ruleset as a **single atomic array**—applying a fresh `cloudflare_ruleset` resource replaced the entire phase rather than appending.'
        ],
        resolution: [
          'Restore previous ruleset version from Cloudflare Audit Log (`PUT /rulesets` revision history) immediately, then run `cf-terraforming generate` + `terraform import` before re-applying.'
        ]
      },
      {
        symptom: 'Legitimate GraphQL / JSON ERP API calls fail with `403 Forbidden` right after enabling OWASP Managed Ruleset',
        causes: [
          'JSON keys containing SQL keywords or special punctuation tripped high-sensitivity OWASP anomaly scoring.'
        ],
        resolution: [
          'Search Cloudflare Security Events by the user’s `CF-Ray` ID, identify the exact triggering OWASP rule ID or anomaly threshold, and write a narrow Custom Rule `Skip` scoped to that API path + schema condition.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why can applying a brand-new `cloudflare_ruleset` resource in Terraform cause a sudden security outage on an existing zone?',
        a: 'Cloudflare phases like `http_request_firewall_custom` hold one complete ruleset list per zone; applying a new Terraform-managed ruleset replaces every existing dashboard rule unless imported first (`cf-terraforming` / `terraform import`).',
        difficulty: 'Principal'
      },
      {
        q: 'What is the safest rollout sequence for enabling Cloudflare WAF Managed Rules on an established production API?',
        a: 'Start with **Cloudflare Managed Rules** in `Log` (or non-disruptive) mode for 48–72 hours, correlate Security Events by `RuleID` and `CF-Ray` to create narrow path-based exclusions for legitimate payloads, and only then flip verified rule groups to `Block`.',
        difficulty: 'Senior'
      },
      {
        q: 'If a client complains Cloudflare Gateway DNS filtering is enabled yet they still access a blocked site in Chrome, what is the first thing to inspect?',
        a: 'Check whether **DNS-over-HTTPS (DoH)** or **QUIC** inside the browser bypassed standard UDP/53 interception—requiring WARP Tunnel 2.0 + Gateway HTTP filtering (or DoH canary blocking) rather than DNS-only rules.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Safe Cloudflare WAF Exclusion Rule & Ruleset Drift Prevention',
      objectives: ['Construct a path+IP scoped `skip` expression inside `http_request_firewall_custom`.', 'Audit `terraform plan` output against simulated brownfield WAF rules.'],
      steps: [
        'Write a Terraform HCL rule skipping Managed Rules strictly for `/api/v1/scim` from `$trusted_idp_egress` while blocking external `/admin`.',
        'Document the rollback command sequence using Cloudflare Audit Log revision IDs if an unimported rule was accidentally overwritten.'
      ]
    },
    references: [
      { label: 'Cloudflare Rulesets Engine & Evaluation Phases', url: 'https://developers.cloudflare.com/ruleset-engine/' },
      { label: 'Cloudflare Zero Trust Gateway Policies', url: 'https://developers.cloudflare.com/cloudflare-one/policies/gateway/' }
    ]
  });

  // =========================================================================
  // PART 2: 3 AKAMAI INTELLIGENT EDGE TOPICS
  // =========================================================================

  addTopic(catEdge, subAkamai, {
    id: 'svc-akamai-property-manager-caching-origin-shield',
    title: 'Akamai Property Manager (PAPI), Cache Keys, Origin Shield (Tiered Distribution) & SureRoute',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['Akamai', 'Property Manager', 'PAPI', 'Origin Shield', 'SureRoute', 'CDN'],
    designBrief: 'Structure Akamai Property Manager rule trees cleanly via PAPI, protect backend origins with Tiered Distribution (Origin Shield) + SureRoute, and prevent cache poisoning or cache stampedes.',
    overview: 'At global enterprise scale, **Akamai Property Manager (`PAPI`)** compiles a hierarchical JSON rule tree into edge configuration metadata executed across Akamai’s Intelligent Edge Platform. Unlike simple reverse proxies, Akamai separates **Edge PoPs** (closest to end users) from **Tiered Distribution (`Origin Shield`)** parents that coalesce global cache misses into a tiny trickle of connections toward your datacenter—while **SureRoute** continuously probes real-time internet paths to bypass BGP brownouts for uncacheable dynamic APIs. Misconfigured `Cache Key` rules, unnormalized `Vary` headers, or missing `Prefetch`/Parent shield settings cause devastating **Origin Stampedes** during traffic bursts.',
    keyConcepts: [
      {
        term: 'Property Manager Rule Tree & Staging vs Production Activation',
        detail: 'Akamai evaluates rules top-to-bottom (`last-match-wins` for behaviors like Caching!). Always activate and validate new PAPI versions on **Akamai Staging** (`X-Akamai-Staging` / host spoof to `*.edgesuite-staging.net`) using **`Pragma: akamai-x-*` debug headers** before promoting to **Production**.'
      },
      {
        term: 'Tiered Distribution (Origin Shield) & Stampede Absorption',
        detail: 'Without Tiered Distribution, 2,000 global edge servers encountering a cache miss (`TTL=0` or purged asset) hit your origin simultaneously. Adding an **Origin Shield / Parent Map** routes misses through designated parent PoPs near your origin, collapsing 2,000 concurrent fetches into a single parent request.'
      },
      {
        term: 'SureRoute Dynamic Internet Path Optimization',
        detail: 'For dynamic uncacheable paths (`POST /checkout`, API reads), SureRoute downloads a small test object (`sureroute-test-object.html`) over multiple internet transit paths continuously, dynamically steering edge-to-origin requests around packet-loss-ridden Tier-1 BGP links.'
      },
      {
        term: 'Cache Key Normalization & `CP Code` Visibility',
        detail: 'Everything included in the **Cache Key** fragments cache hit ratio (`query strings`, `cookies`, `User-Agent`, `Vary`). Including marketing query strings (`?utm_source=...`) inside the default Cache Key destroys hit ratios unless stripped via **Cache ID Modification**; assigning separate **`CP Codes`** per microservice isolates billing & telemetry!'
      }
    ],
    architectureDetails: [
      'Origin Protection with Site Shield: Never rely solely on obscurity for origin IPs behind Akamai—deploy **Akamai Site Shield** (a predictable compact IP CIDR map of shield parents) so your edge Palo Alto/AWS security groups accept HTTPS solely from those shield IPs rather than 100+ worldwide edge PoPs!',
      'Akamai Pragma Debug Headers (`akamai-x-cache-on`, `akamai-x-get-cache-key`, `akamai-x-check-cacheable`): Adding specific `Pragma:` request headers reveals exact edge server cache state (`TCP_HIT`, `TCP_MISS`, `TCP_MEM_HIT`), computed Cache Key, TTL remaining, and True-Client-IP—invaluable for root-causing cache misses in 10 seconds.',
      'Preconditions & Operational Risk Warning: Never push an untested Property Manager rule change directly to **Akamai Production** (`fast activation` still takes ~5–10 minutes to propagate/rollback!). Always test on **Staging** first with hosts-file/curl `--resolve`, verify `Cache-Control` semantics, and never cache responses carrying `Set-Cookie` unless explicitly stripped!',
      'Deterministic Rollback: Akamai keeps every numbered Property version immutable (`v42`, `v43`). If `v44` breaks Production caching or routing, reactivate known-good `v43` cleanly in Property Manager or PAPI (`POST /papi/v1/properties/{id}/activations`).'
    ],
    cliConfigs: [
      {
        title: 'Inspect Akamai Cache State, Cache Key & Staging Validation (`curl` + `Pragma` Headers)',
        platform: 'Edge Cache Forensics & Staging Verification CLI (Read-Only)',
        code: `# 1. Query Akamai Production or Staging edge with full cache debug headers:
curl -sI -H "Pragma: akamai-x-cache-on, akamai-x-cache-remote-on, akamai-x-check-cacheable, akamai-x-get-cache-key, akamai-x-get-true-cache-key, akamai-x-get-request-id" https://shop.corp.example/assets/logo.png

# Expected diagnostic headers in response:
# X-Cache: TCP_HIT from a198-51-100-10.deploy.akamaitechnologies.com (AkamaiGHost/...)
# X-Cache-Remote: TCP_HIT from a203-0-113-50.deploy.akamaitechnologies.com (Origin Shield Parent!)
# X-Check-Cacheable: YES
# X-Cache-Key: /L/12345/98765/1h/origin.corp.example/assets/logo.png

# 2. Test unactivated Property change against Akamai Staging BEFORE Production rollout:
curl -sI --resolve shop.corp.example:443:<STAGING_EDGE_IP> -H "Pragma: akamai-x-cache-on" https://shop.corp.example/`
      },
      {
        title: 'Property Manager API (PAPI) Version Check & Rollback Activation Workflow (Read-Only / CI)',
        platform: 'Akamai CLI (`akamai property-manager`)',
        code: `# Inspect active versions on STAGING vs PRODUCTION before changing anything:
akamai property-manager list-activations --property shop-corp-example

# Deterministic rollback example (reactivate verified Production version 43):
# akamai property-manager activate --property shop-corp-example --propver 43 --network PRODUCTION --note "Rollback v44 cache key regression"`
      }
    ],
    expected: 'Simulated evidence: `curl -I` with `Pragma` headers confirms `X-Cache: TCP_HIT` at the edge and `X-Cache-Remote: TCP_HIT` on the Tiered Distribution parent shield, while `X-Cache-Key` strips tracking parameters (`?utm_source=`) to maintain `> 92%` offload.',
    comparisonTable: {
      title: 'Akamai Delivery & Offload Mechanisms',
      headers: ['Component', 'Primary Problem Solved', 'Key Failure if Omitted', 'Verification Signal'],
      rows: [
        ['**Tiered Distribution (Origin Shield)**', 'Consolidates global cache misses to parent PoPs', 'Origin overloaded by thousands of concurrent edge fetches on cold cache/purge', '`X-Cache-Remote` header present'],
        ['**SureRoute**', 'Bypasses degraded transit paths for dynamic origin traffic', 'Origin RTT spikes during Tier-1 ISP peering congestion', 'Requires lightweight `sureroute-test-object` reachable on origin'],
        ['**Site Shield**', 'Restricts origin inbound firewall to compact parent CIDR map', 'Origin firewall exposed or forced to track thousands of edge IPs', 'Origin FW only accepts Site Shield IPs'],
        ['**Cache ID / Query Whitelist**', 'Prevents marketing params (`utm_*`, `fbclid`) from fragmenting cache', 'Hit ratio drops near `0%` (`TCP_MISS` per query variant)', 'Clean `X-Cache-Key` without arbitrary query strings']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Origin CPU saturates to 100% every time marketing launches an email campaign with `?utm_campaign=` links',
        causes: [
          'Akamai default **Cache Key** includes full query string, turning every unique campaign click parameter into a fresh cache miss that hits the origin.'
        ],
        resolution: [
          'Add a **Cache ID Modification** behavior in Property Manager ignoring `utm_*` / tracking query parameters (or whitelist only functional query parameters), test on Staging with `akamai-x-get-cache-key`, then activate on Production.'
        ]
      },
      {
        symptom: 'Edge logs show `X-Check-Cacheable: NO` despite `Cache-Control: max-age=3600` rule configured',
        causes: [
          'Origin injected a `Set-Cookie` header or `Pragma: no-cache` / `Cache-Control: private` downstream, OR a lower rule in Property Manager’s `last-match-wins` tree matched `no-store`.'
        ],
        resolution: [
          'Inspect origin headers directly and trace rule matches using `Pragma: akamai-x-get-extracted-values`; strip `Set-Cookie` on static cache rules explicitly.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why does Akamai recommend pairing **Tiered Distribution (Origin Shield)** with **Site Shield** in enterprise datacenters?',
        a: 'Tiered Distribution collapses worldwide cache misses through regional parent PoPs to slash origin RPS/connections, while Site Shield narrows the parent egress set to a small fixed CIDR map so perimeter firewalls can strictly lock down origin port `443`.',
        difficulty: 'Principal'
      },
      {
        q: 'How do you prove whether a static object missed cache due to origin `Set-Cookie`, marketing query strings, or rule ordering?',
        a: 'Send `Pragma: akamai-x-cache-on, akamai-x-check-cacheable, akamai-x-get-cache-key` to inspect `X-Check-Cacheable` (`YES` vs `NO`), compare `X-Cache-Key` for unstripped parameters, and check `X-Cache` / `X-Cache-Remote`.',
        difficulty: 'Senior'
      },
      {
        q: 'What is the operational purpose of **SureRoute**, and what single missing asset breaks it silently?',
        a: 'SureRoute probes multiple transit paths between edge and origin continuously to pick the fastest dynamic route during internet brownouts; it stops optimizing if the configured `sureroute-test-object` on the origin returns 404 or times out.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Akamai Cache Key Audit & Staging Activation Discipline',
      objectives: ['Interpret `akamai-x-cache-*` headers across Edge vs Remote Shield tiers.', 'Prevent cache fragmentation from arbitrary query parameters.'],
      steps: [
        'Inspect simulated `Pragma` response headers to trace why `?v=1&utm_source=mail` generated a `TCP_MISS`.',
        'Design a PAPI Staging validation checklist plus Production rollback command.'
      ]
    },
    references: [
      { label: 'Akamai Property Manager — Understand the Request Flow & Origin Tiering', url: 'https://techdocs.akamai.com/property-mgr/docs/understand-the-request-flow' },
      { label: 'Akamai Property Manager — Prepare Your Origin Server & TLS', url: 'https://techdocs.akamai.com/property-mgr/docs/prepare-your-origin-server' }
    ]
  });

  addTopic(catEdge, subAkamai, {
    id: 'svc-akamai-gtm-edge-dns-failover',
    title: 'Akamai Global Traffic Management (GTM), Liveness Tests, CNAME Chaining & DNS Failover',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['Akamai', 'GTM', 'Edge DNS', 'GSLB', 'DNS Failover', 'CNAME'],
    designBrief: 'Architect active-active and active-standby multi-region DNS load balancing using Akamai GTM, align liveness agent probes with backend health, and avoid recursive CNAME or TTL failover stalls.',
    overview: '**Akamai Global Traffic Management (GTM)** provides resilient, Anycast **Global Server Load Balancing (GSLB)** at the DNS layer—steering users to the healthiest or lowest-latency datacenter, AWS/Azure region, or CDN edge property based on weighted round-robin, geographic load-feedback, and real-time **Liveness Tests**. Because DNS clients and intermediate ISP resolvers cache answers aggressively, GTM design succeeds or fails on three critical details: short GTM TTL (`30s`–`60s`), clean **`CNAME -> *.akadns.net`** delegation (never placing an A-record directly where CNAME belongs or breaking zone apex), and ensuring **Akamai Liveness Probe IPs** test the true application dependency rather than a fake 200-OK stub.',
    keyConcepts: [
      {
        term: 'Edge DNS vs GTM (`*.akadns.net` Delegation & Zone Apex `ALIAS`/`A`)',
        detail: '**Edge DNS** serves authoritative static records (`A`, `AAAA`, `MX`, `TXT`) over Akamai Anycast, while **GTM** returns dynamic computed answers inside `.akadns.net` domains (`app.corp.akadns.net`). Subdomains delegate cleanly via `CNAME app.corp.example -> app.corp.akadns.net`; zone apex routing uses Akamai **Zone Apex Mapping (`ALIAS`)**.'
      },
      {
        term: 'Liveness Tests (Distributed Probe Agents vs Firewall Drop)',
        detail: 'GTM deploys distributed probe agents worldwide testing origin VIPs over HTTP/HTTPS/TCP. If your datacenter Palo Alto/Check Point blocks Akamai’s GTM probe IP list (or rate-limits them via IPS!), **GTM declares BOTH datacenters dead and triggers Failover-of-Last-Resort**!'
      },
      {
        term: 'Weighted, Failover & Performance-Based (Load Feedback) Modes',
        detail: '**Failover** uses `DC-Primary (weight 100)` + `DC-DR (weight 0)` so zero production traffic touches DR until primary liveness fails. **Geographic / Load-Feedback** balances EU users to Frankfurt and US users to Virginia while dynamically shifting weight when datacenter CPU/bandwidth feedback rises.'
      },
      {
        term: 'Resolver EDNS Client Subnet (`ECS`) vs Recursive Cache Skew',
        detail: 'GTM determines user geography from the querying DNS resolver—or user subnet if the resolver forwards **EDNS0 Client Subnet (`ECS`)**. Corporate internal resolvers forwarding everything through one central US proxy fool geographic GTM into routing Frankfurt campus users to Virginia!'
      }
    ],
    architectureDetails: [
      'CDN + GTM Chaining Order (Who Goes Front?): In classic enterprise designs, users hit **Akamai Edge CDN (`Property`)**, whose **Origin Hostname** points to a **GTM domain (`origin-gtm.corp.akadns.net`)**! That lets CDN cache static hits globally while GTM seamlessly fails over dynamic origin fetches between EU and US datacenters without the browser ever waiting on client DNS TTL!',
      'Graceful Maintenance Draining (`Static` Weight Zero vs Unhealthy): Never crash an origin firewall to force GTM failover—set the datacenter’s target weight to `0` (`Enabled = true`) in GTM first and let active client/TTL connections drain cleanly for `5x TTL` before shutting down servers.',
      'Preconditions & Operational Risk Warning: Never set GTM failover TTLs to `3600s` (1 hour outage during DC crash!), and NEVER forget to configure a **`Static IP` / Maintenance Sorry-Page** backup target so total failure does not return NXDOMAIN/SERVFAIL. Confirm your perimeter firewall strictly permits all Akamai GTM Liveness Agent CIDR ranges.',
      'Deterministic Rollback: Keep GTM Domain properties versioned via Terraform/Akamai EdgeGrid API; if a weight or geographic map change routes users onto an overloaded region, revert the datacenter weight ratio or target `enabled` flag (`~30s` propagation across GTM nameservers).'
    ],
    cliConfigs: [
      {
        title: 'Inspect GTM Delegation Chain, TTL & Regional Resolver Behavior (`dig` + `+trace`)',
        platform: 'Authoritative DNS & GTM Diagnostic Commands (Read-Only)',
        code: `# 1. Trace CNAME -> *.akadns.net resolution and verify short GTM TTL (e.g., 30s-60s):
dig app.corp.example +noall +answer +authority
# Expected:
# app.corp.example.      300 IN CNAME app.corp.akadns.net.
# app.corp.akadns.net.    30 IN A     198.51.100.10

# 2. Query Akamai GTM authoritative nameserver directly bypassing ISP caches:
dig @a1-64.akadns.net app.corp.akadns.net A +short

# 3. Verify EDNS Client Subnet (ECS) behavior when simulating Frankfurt vs Ashburn users:
dig @8.8.8.8 app.corp.akadns.net +subnet=198.51.100.0/24 +short`
      },
      {
        title: 'Origin Liveness Endpoint Design & Akamai GTM Health-Check Expectations',
        platform: 'Origin Load Balancer / Application Liveness Check Pattern',
        code: `# Origin /healthz/gtm must verify real downstream DB/dependency state—NOT a hardcoded nginx 200!
# Liveness probe headers/status validated by Akamai GTM agents:
# - HTTP GET /healthz/gtm Host: origin-gtm.corp.example
# - Expected Status: 200 OK AND response string match "STATUS:OK"
# - Timeout: 5s | Test Interval: 30s | Timeout/Error triggers DC weight drain`
      }
    ],
    expected: 'Simulated evidence: `dig app.corp.example` shows the `CNAME -> app.corp.akadns.net` hop resolving with a `30s` TTL (`198.51.100.10` EU DC for Frankfurt ECS subnet, `203.0.113.10` US DC for Virginia ECS subnet), while shutting down `/healthz/gtm` shifts answers to the DR VIP within ~`60s`.',
    comparisonTable: {
      title: 'Akamai GTM Routing Topologies & Operational Risks',
      headers: ['Topology Mode', 'Traffic Split Behavior', 'Best Application Fit', 'Primary Trap'],
      rows: [
        ['**Failover (`100` / `0`)**', '100% Primary; DR receives `0` until Primary probe fails', 'Stateful ERP/DB with active-passive replication', 'Untested DR VIP fails when needed if not exercised in quarterly DR tests'],
        ['**Geographic Mapping**', 'Maps user continent/country to nearest DC', 'Global SaaS & multi-region APIs', 'Centralized corporate DNS egress skews user geo toward HQ'],
        ['**CDN + Origin GTM Chain**', 'Edge CDN caches globally; GTM steers Edge->Origin misses', 'E-commerce & global web portals', 'CDN edge caches health status briefly if `Failover` inside PAPI is not aligned with GTM']
      ]
    },
    troubleshooting: [
      {
        symptom: 'GTM fails over traffic to DR even though primary datacenter servers show 0 errors locally',
        causes: [
          'Perimeter IPS or DDoS policy blocked **Akamai GTM Liveness Agent probe IPs** due to periodic `/healthz/gtm` hits from distributed agents globally, causing all agents to mark Primary `DOWN`.'
        ],
        resolution: [
          'Extract the current Akamai GTM Probe Agent IP feed and exempt those sources from rate-limiting/IPS blocks toward `/healthz/gtm`.'
        ]
      },
      {
        symptom: 'Failover occurred in GTM dashboard, yet 40% of remote users still hit the dead primary DC for 30 minutes',
        causes: [
          'An intermediate recursive DNS server or corporate CNAME record carried a `1800s`–`3600s` TTL, or browser/Java JVM DNS caching ignored the `30s` GTM TTL.'
        ],
        resolution: [
          'Lower both the outer `CNAME` TTL (`<= 300s`) and `.akadns.net` dynamic TTL (`30s`–`60s`), and front public web apps with Akamai Edge CDN (`CDN -> Origin GTM`) so failover happens between Edge and Origin immediately without waiting on client DNS.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why is chaining **Akamai Edge CDN -> GTM Origin (`*.akadns.net`)** superior to direct client GTM during a datacenter outage?',
        a: 'Client browsers and recursive ISP DNS resolvers frequently ignore or clamp short TTLs, leaving users pinned to a dead IP for minutes. When Akamai Edge CDN owns the user-facing VIP and queries GTM only on the Edge-to-Origin leg, edge PoPs shift origin fetches cleanly without waiting on legacy client DNS caches.',
        difficulty: 'Principal'
      },
      {
        q: 'What happens if a firewall team enables strict Geo-IP or ICMP/HTTP rate-limiting without allow-listing Akamai GTM probe agents?',
        a: 'All distributed GTM health probes fail simultaneously, causing GTM to falsely mark every active datacenter down and fall back to static last-resort/sorry answers.',
        difficulty: 'Senior'
      },
      {
        q: 'How can a corporate split-tunnel/full-tunnel VPN fool GTM Geographic Mapping into routing European employees to US datacenters?',
        a: 'GTM maps geography from the **recursive resolver IP** (absent EDNS0 Client Subnet `ECS`); if European users send DNS queries through a centralized US proxy/resolver, GTM sees a US resolver IP and pins EU traffic across the Atlantic.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: GTM CNAME Delegation, TTL Budgets & Firewall Probe Allow-Listing',
      objectives: ['Trace multi-level CNAME resolution toward `.akadns.net` using `dig`.', 'Verify why health endpoints must check downstream dependencies before returning HTTP 200.'],
      steps: [
        'Run `dig` against a GTM-style CNAME chain and document the effective TTL seen by recursive resolvers.',
        'Draft a pre-DR-drill checklist covering GTM probe IP allow-listing, target weight draining (`100 -> 0`), and rollback.'
      ]
    },
    references: [
      { label: 'Akamai Global Traffic Management (GTM) Documentation', url: 'https://techdocs.akamai.com/gtm/docs' },
      { label: 'Akamai Edge DNS Documentation', url: 'https://techdocs.akamai.com/edge-dns/docs' }
    ]
  });

  addTopic(catEdge, subAkamai, {
    id: 'svc-akamai-app-api-protector-bot-waf',
    title: 'Akamai App & API Protector: ASE/Kona WAF Tuning, Rate Controls, API Discovery & Bot Manager',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['Akamai', 'WAF', 'App & API Protector', 'Bot Manager', 'Rate Limiting', 'API Security'],
    designBrief: 'Operate Akamai App & API Protector safely across staging/alert modes, read Attack Group false-positive telemetry without blinding SQLi/XSS rules, and combine Rate Controls with Bot Manager.',
    overview: '**Akamai App & API Protector** unifies Edge WAF, DDoS defense, API request schema validation, and Bot mitigation directly inside Akamai edge PoPs before malicious requests ever traverse Origin Shield. Unlike naive regex firewalls, App & API Protector uses **Adaptive Security Engine (ASE)** scoring and attack groups (`SQLi`, `XSS`, `CMD Injection`, `LFI/RFI`) alongside **Rate Controls** and **Bot Manager** (`Akamai-BM` telemetry). Turning newly onboarded policies straight to `Deny` without running **`Alert` mode (`Evaluation Mode`)** or scoping exceptions to exact `parameter name + path` breaks mobile apps, rich-text CMS forms, and partner JSON APIs instantly.',
    keyConcepts: [
      {
        term: 'Evaluation / `Alert` Mode vs Enforcement `Deny` Mode',
        detail: 'Always launch every new Security Policy and ASE rule update in **`Alert`** (non-blocking logging) or **Evaluation Mode** for 7–14 days, reviewing **Web Security Analytics** by `Rule ID`, `Attack Group`, and triggering `Parameter` before switching to `Deny`.'
      },
      {
        term: 'Surgical Rule Exceptions (`Path + Parameter`) vs Attack Group Disablement',
        detail: 'If a rich-text marketing CMS field `body_html` triggers XSS rule `950004`, **never disable the entire `XSS` Attack Group globally**! Add an exception exclusively scoping `Rule 950004` on `POST /cms/articles` for `ARG:body_html` while keeping XSS protection active everywhere else.'
      },
      {
        term: 'Rate Controls & NAT Proxy Aggregation Risk',
        detail: 'Akamai Rate Controls count requests by client IP, `True-Client-IP`, or API token/header over sliding windows (`burst` + `average`). Corporate offices sitting behind a single office NAT IP share one IP bucket—so tune thresholds carefully or combine **`Action = Alert`** first before dropping enterprise office traffic!'
      },
      {
        term: 'Bot Manager (`Akamai-BM` Telemetry) & Mobile SDK Checks',
        detail: 'Distinguishes headless Chrome/Selenium scrapers (`credential stuffing`, inventory hoarding) from legitimate Googlebot/partner integrations via JavaScript/SDK behavioral challenges, cryptographic client signals, and **Slow-Down / Alternate Action (Tarpit/Serve Fake 200)** instead of obvious `403` blocks that alert attackers.'
      }
    ],
    architectureDetails: [
      'API Request Constraints (Positive Security Model): Importing an OpenAPI / Swagger spec lets App & API Protector enforce strict HTTP methods, expected Content-Types (`application/json`), and parameter types—rejecting undocumented shadow endpoints or malformed payloads at the edge before backend parsers touch them.',
      'Preconditions & Operational Risk Warning: Never toggle an entire Attack Group (`SQLi`, `XSS`) from `Alert` to `Deny` without auditing top false-positive URLs in Web Security Analytics, and never create aggressive per-IP Rate Controls without checking whether B2B partners or corporate VPN NAT pools sit behind a single shared public IP!',
      'Deterministic Rollback: Security Configurations in Akamai App & API Protector maintain independent versions in **Staging** and **Production**. Flipping an errant Attack Group back from `Deny -> Alert` (or reactivating version `N-1`) immediately restores blocked API traffic within ~5 minutes while preserving surgical logging.'
    ],
    cliConfigs: [
      {
        title: 'Inspect Blocked `403` Security Incident Reference ID & Edge Diagnostics (`curl`)',
        platform: 'Edge WAF Triage & Header Verification (Read-Only)',
        code: `# 1. Reproduce 403 block safely and capture exact Akamai Security Reference ID (from error body or headers):
curl -i -X POST https://api.corp.example/v1/search -H "Content-Type: application/json" -d '{"q":"select * from items"}'

# Typical Akamai 403 response body excerpt:
# Access Denied — Reference #18.2a1b3c4d.1734500000.9f8e7d6c
# Use Reference #18.2a1b3c4d... in Akamai Security Events -> Log Search to isolate Rule ID & Parameter!

# 2. Verify Staging WAF policy safely before Production activation:
curl -i --resolve api.corp.example:443:<AKAMAI_STAGING_IP> -H "Pragma: akamai-x-get-request-id" https://api.corp.example/v1/health`
      },
      {
        title: 'Akamai CLI Application Security Export & Rule Audit (Read-Only)',
        platform: 'Akamai CLI (`akamai appsec`)',
        code: `# List security configuration versions & Staging/Production activation status:
akamai appsec configs
akamai appsec version --config-id 12345 --version 18

# Export full policy JSON cleanly for GitOps peer review & diffing:
akamai appsec export --config-id 12345 --version 18 > akamai-appsec-v18.json`
      }
    ],
    expected: 'Simulated evidence: Simulated attack payload returns `HTTP 403` with traceable `Reference #18.2a1b3c4d...`, Web Security Analytics maps that Reference ID to the exact ASE Attack Group and parameter, and scoping an exception on Staging turns legitimate traffic `HTTP 200` while preserving enforcement elsewhere.',
    comparisonTable: {
      title: 'Akamai App & API Protector Defensive Controls',
      headers: ['Control Layer', 'Primary Threat Mitigated', 'Safe Rollout Strategy', 'Classic False-Positive Trap'],
      rows: [
        ['**ASE / Kona WAF Rules**', 'SQLi, XSS, Command Injection, Path Traversal', '`Alert` -> Path+Param Exceptions -> `Deny`', 'Disabling full Attack Group instead of scoping specific parameter'],
        ['**API Security (OpenAPI)**', 'Shadow APIs, schema abuse, parameter tampering', 'Discovery Alert -> Enforce strict JSON types', 'Undocumented mobile app update triggers `403` after strict schema push'],
        ['**Rate Controls**', 'L7 floods, brute-force logins, scraping', 'Log baseline behind NAT pools before `Deny`', 'Shared corporate office NAT IP hits per-IP rate limit and blocks whole branch'],
        ['**Bot Manager**', 'Credential stuffing, headless automation', 'Monitor -> Crypto/JS challenge -> `Deny`/Slow', 'Blocking legitimate partner headless QA bots missing SDK/Allow-list']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Partner company behind a single corporate VPN egress IP suddenly receives `HTTP 403` every Monday morning at 09:00',
        causes: [
          'Akamai **Rate Control** triggered per-source-IP burst thresholds when 300 partner employees logged in behind one NAT IP simultaneously.'
        ],
        resolution: [
          'Search Security Events by `Reference #` to confirm Rate Control (`RC`) vs WAF rule; increase threshold or key rate limit on API token/cookie, or allow-list partner egress under a dedicated Rate Policy.'
        ]
      },
      {
        symptom: 'Developers cannot save HTML templates in internal CMS after WAF policy moved from `Alert` to `Deny`',
        causes: [
          'CMS payload contains `<script>` / event-handler tags inside a `content` POST field, firing XSS attack group rules.'
        ],
        resolution: [
          'Inspect the exact triggering `Rule ID` and `Parameter Name` from the user’s `#18.x` Reference ID, then add a narrow `Path + Parameter` exception (preserving XSS inspection on all other fields).'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'When an Akamai `403 Access Denied` displays `Reference #18.2a1b3c4d...`, what exact steps do you take to resolve a false positive safely?',
        a: 'Look up the Reference ID in **Web Security Analytics / Security Events** to identify the exact triggered Rule ID, Attack Group, URL path, and parameter name; validate whether the input truly belongs to business logic; and create a surgical exception scoped strictly to `path + parameter` rather than disabling the rule globally.',
        difficulty: 'Senior'
      },
      {
        q: 'Why can Bot Manager `Alternate Action` (e.g., serving synthetic delay/challenge) outperform immediate `403` drops against sophisticated scrapers?',
        a: 'Instant `403` errors signal scrapers immediately to rotate residential proxies and reverse-engineer your fingerprint checks; stealth mitigation (`Slow Down`, challenge, or tarpit) wastes attacker compute and disrupts automated retry loops cleanly.',
        difficulty: 'Principal'
      },
      {
        q: 'What is the biggest hazard when enforcing strict OpenAPI schema validation in App & API Protector without CI coordination?',
        a: 'If backend developers ship a new API field or endpoint before updating the OpenAPI schema synced to Akamai Edge, legitimate client upgrades are immediately dropped with `403` at the WAF.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Akamai Security Reference Forensics & Surgical Exception Scoping',
      objectives: ['Map an Access Denied `#Reference` string to exact Attack Group/Parameter.', 'Design a safe staged transition from `Alert` to `Deny` with GitOps JSON exports.'],
      steps: [
        'Compare a global Attack Group disablement against a `Path + Parameter` exception in JSON policy design.',
        'Export and diff two App & API Protector policy versions to confirm zero unintended rule removals.'
      ]
    },
    references: [
      { label: 'Akamai App & API Protector Documentation', url: 'https://techdocs.akamai.com/app-api-protector/docs' },
      { label: 'Akamai Bot Manager Operational Guide', url: 'https://techdocs.akamai.com/bot-manager/docs' }
    ]
  });

  // =========================================================================
  // PART 3: 4 NETSKOPE NEWEDGE / CASB / SSE TOPICS
  // =========================================================================

  addTopic(catNetskope, subNetskope, {
    id: 'svc-netskope-newedge-steering-gre-ipsec',
    title: 'Netskope NewEdge Architecture: NSClient Steering vs Branch IPsec/GRE & Direct SaaS Peering',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['Netskope', 'NewEdge', 'SSE', 'Steering', 'NSClient', 'IPsec', 'GRE'],
    designBrief: 'Evaluate Netskope NewEdge single-pass inline PoPs, select between NSClient L3/L4 steering and branch IPsec/GRE tunnels cleanly, and avoid steering latency pitfalls.',
    overview: '**Netskope NewEdge** is a carrier-grade private cloud fabric where every compute PoP natively runs full inline SWG, Next-Gen CASB, Cloud Firewall, DLP, and NPA (**zero traffic hairpinned via public cloud transit!**), backed by direct peering with Microsoft 365, Google Workspace, and major CDNs. Roughly 90% of endpoints steer via **Netskope Client (`NSClient`)**—carrying embedded user identity and device posture automatically—while unmanaged IoT/guest/branch subnets steer via **IPsec** or **GRE** tunnels to dedicated NewEdge VIPs. Misconfigured Dynamic Steering exceptions (`VPN` + `Certificate-Pinned` + `VoIP` real-time bypasses) or asymmetric NAT inside branch GRE/IPsec break calls rapidly.',
    keyConcepts: [
      {
        term: 'NewEdge Full-Mesh PoPs vs Public Cloud Proxy Chaining',
        detail: 'Every NewEdge data center hosts the entire inline security stack directly alongside direct Microsoft/Google peerings—meaning traffic inspects once in the closest metro PoP instead of backhauling to regional AWS/GCP inspection hubs.'
      },
      {
        term: 'Netskope Client (`NSClient`) Identity-First Steering',
        detail: '`NSClient` acts as a lightweight local kernel packet/proxy interceptor rather than running heavy on-device AV/DLP scans; it steers selected traffic (Web, Cloud Firewall `All Traffic`, NPA Private Apps) to the nearest NewEdge PoP while stamping authenticated user identity and EDR posture cleanly.'
      },
      {
        term: 'Dynamic Steering Exceptions (`Certificate Pinned`, `Bypass`, `Local`)',
        detail: 'Certain thick desktop apps (`Teams`, `Zoom` RTP media, Apple/Windows update pinning, corporate VPN concentrators) fail inline TLS proxy unless explicitly categorized under **Steering Exception -> Bypass** (let go direct) vs **Tunnel without Decrypt** (inspect L4/SNI only without MITM).'
      },
      {
        term: 'Branch IPsec vs GRE Steering Trade-Offs',
        detail: 'Branch firewalls send unencrypted **GRE** (`400`+ Mbps simple throughput, static public IP required, optional NAT/router redundancy) or **IPsec (`AES-GCM`)** (for dynamic WAN IPs behind ISP NAT or compliance requiring WAN tunnel encryption) toward primary + secondary NewEdge VIPs.'
      }
    ],
    architectureDetails: [
      'Why Steering Microsoft Teams / Zoom Real-Time Media Directly Saves Call Quality: Even with NewEdge low-latency peering, wrapping jitter-sensitive UDP/3478–3481 media inside a proxy tunnel adds unnecessary encapsulation overhead; use Netskope’s predefined **Optimized SaaS Bypass** for real-time audio/video while still inspecting web auth & chat uploads!',
      'Dual-VIP Branch GRE/IPsec HA: Always provision Primary + Secondary tunnels terminating in two distinct geographically close NewEdge PoPs (`Primary PoP` / `Backup PoP`) with ICMP/DPD liveness monitoring and `1360`–`1400` byte MSS clamping.',
      'Preconditions & Operational Risk Warning: Before enabling **All Traffic Steering (Cloud Firewall)** on `NSClient`, validate **Steering Bypass** entries for all third-party IPsec/SSL VPN gateways, internal RFC 1918 printer subnets, and local EDR cloud telemetry—otherwise enrolling a remote laptop breaks its corporate VPN connection mid-call!',
      'Deterministic Rollback: Assign **Steering Configurations** per AD/IdP Pilot Group (`Pilot -> Wave 1 -> Global`); switching a troubled Steering Profile back to `Web Traffic Only` or disabling steering (`nsdiag`) takes effect immediately upon policy sync without uninstalling `NSClient`.'
    ],
    cliConfigs: [
      {
        title: 'Netskope Client (`nsdiag`) Real-Time Steering, PoP & Bypass Diagnostics (Read-Only)',
        platform: 'Netskope Client CLI (`nsdiag` on Windows/macOS)',
        code: `# 1. Inspect current NewEdge Gateway PoP, user identity, tunnel protocol & steering config:
nsdiag -s
# Expected: Connected to NewEdge PoP (e.g., WAW1/FRA1), Steering Mode: Dynamic / All Traffic

# 2. Force immediate Steering Profile & cert/bypass refresh during triage:
nsdiag -u

# 3. Verify whether a specific domain or IP is Steered vs Bypassed vs Blocked:
nsdiag -f https://login.microsoftonline.com
nsdiag -t app.pinned-bank.example`
      },
      {
        title: 'Branch Router Dual-VIP GRE Tunnel Reference to NewEdge (Synthetic Example)',
        platform: 'Cisco IOS-XE Branch GRE Steering Toward Netskope NewEdge',
        code: `interface Tunnel200
 description Netskope NewEdge Primary Steering GRE
 ip address 169.254.10.2 255.255.255.252
 ip mtu 1476
 ip tcp adjust-mss 1436
 tunnel source GigabitEthernet0/0/0
 tunnel destination 163.116.200.10
 keepalive 5 3`
      }
    ],
    expected: 'Simulated evidence: `nsdiag -s` reports `Tunnel Status: Connected` to lowest-RTT European NewEdge PoP (`< 15ms`), `nsdiag -t` shows pinned endpoints cleanly hitting `Bypass`, and dual branch GRE tunnels hold `keepalive` uptime with `1436B` MSS.',
    comparisonTable: {
      title: 'Netskope NewEdge On-Ramp Comparison',
      headers: ['On-Ramp Method', 'Carries User Identity?', 'Handles Non-Web L4?', 'Ideal Enterprise Placement'],
      rows: [
        ['`NSClient` (`All Traffic` / CFW)', '**Yes (native IdP + Posture)**', '**Yes (TCP/UDP/DNS)**', 'Managed Windows/macOS laptops on & off corporate LAN'],
        ['Branch **IPsec** (IKEv2)', 'No (IP/Location only unless SAML captive)', 'Yes (via Cloud Firewall)', 'Sites behind dynamic ISP IPs or requiring encrypted WAN links'],
        ['Branch **GRE**', 'No (IP/Location only)', 'Yes (via Cloud Firewall)', 'High-throughput campus hubs with static public IPs & low router CPU']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Developers report `pip install` or `git clone` fails with `SSL: CERTIFICATE_VERIFY_FAILED` after `NSClient` rollout',
        causes: [
          'Python, Node, and Git bundles ship their own Mozilla CA trust store rather than reading the Windows/macOS System Root Store where the **Netskope Tenant CA** was pushed.'
        ],
        resolution: [
          'Inject the combined **Root+Intermediate Netskope CA bundle** into `REQUESTS_CA_BUNDLE` / `NODE_EXTRA_CA_CERTS` / `git config http.sslCAInfo`, or apply strict Certificate-Pinned Process Bypass if sanctioned.'
        ]
      },
      {
        symptom: 'Remote laptops drop legacy AnyConnect VPN instantly when `NSClient` switches from `Web` to `All Traffic` mode',
        causes: [
          '`NSClient` Cloud Firewall captured the VPN’s `UDP/443` / `UDP/4500` tunnel packets and attempted to send them inside NewEdge.'
        ],
        resolution: [
          'Add the VPN gateway public IP and client binary process under **Steering Configuration -> Exceptions -> Bypass** and push `nsdiag -u`.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'How does **Netskope NewEdge** differ architecturally from proxies hosted inside AWS/GCP regions?',
        a: 'NewEdge operates dedicated private cloud compute PoPs directly interconnected with Microsoft 365, Google, and CDNs—running SWG, CASB, DLP, and ZTNA inline in one pass without backhauling user packets across third-party public cloud transit paths.',
        difficulty: 'Principal'
      },
      {
        q: 'If `curl` and browsers trust Netskope SSL decryption cleanly on a corporate Mac, why does Python `pip` or `awscli` still throw `CERTIFICATE_VERIFY_FAILED`?',
        a: 'CLI runtimes (`Python requests`, `certifi`, `Node.js`, `Java cacerts`) rely on bundled private CA stores rather than OS system trust; you must append the Netskope Tenant Root/Intermediate PEM to `REQUESTS_CA_BUNDLE` / `SSL_CERT_FILE` or govern process-based bypasses.',
        difficulty: 'Senior'
      },
      {
        q: 'When configuring **Branch GRE** toward NewEdge, why must you never rely on just one tunnel VIP?',
        a: 'Maintenance or fiber cuts impacting one NewEdge PoP or ISP path will blackhole all branch web/cloud egress; deploying Primary + Secondary GRE/IPsec tunnels to two distinct PoPs with DPD/keepalive + MSS clamping guarantees uninterrupted sub-second failover.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: `nsdiag` Steering Verification & CLI Custom CA Store Integration',
      objectives: ['Trace active steering mode & PoP location using `nsdiag`.', 'Resolve Python/Git/Docker trust failures behind inline SSE decryption without blindly disabling inspection.'],
      steps: [
        'Document `nsdiag -s` and `nsdiag -f` troubleshooting workflow for a pinned partner API.',
        'Build an automated MDM environment-variable fix (`REQUESTS_CA_BUNDLE`, `NODE_EXTRA_CA_CERTS`) for developer laptops.'
      ]
    },
    references: [
      { label: 'Netskope NewEdge Architecture & Peering', url: 'https://docs.netskope.com/en/netskope-help/netskope-security-cloud-architecture/newedge/' },
      { label: 'Netskope Client Steering & Diagnostics (`nsdiag`)', url: 'https://docs.netskope.com/en/netskope-help/traffic-steering/netskope-client/' }
    ]
  });

  addTopic(catNetskope, subNetskope, {
    id: 'svc-netskope-casb-instance-detection-headers',
    title: 'Netskope CASB Instance Detection, Cloud Confidence Index (CCI) & Corporate Tenant Header Insertion',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['Netskope', 'CASB', 'Instance Detection', 'CCI', 'Tenant Restrictions', 'SaaS Security'],
    designBrief: 'Distinguish corporate SaaS tenants from personal accounts using Netskope Inline CASB Instance Detection, inject Tenant Restriction headers cleanly, and eliminate Shadow IT uploads via CCI scoring.',
    overview: 'Blocking `"Dropbox"` or `"Google Drive"` completely breaks modern business productivity, yet leaving `"Microsoft 365"` or `"Google Workspace"` wide open allows any employee to upload confidential source code straight into their **personal `@gmail.com` or `Live.com` OneDrive**! Netskope’s core differentiator is deep **Inline CASB JSON/API Transaction Decoding + Instance Detection** paired with the **Cloud Confidence Index (`CCI`)** and **HTTP Header Insertion**: NewEdge parses `instance_id` inside OAuth tokens, multipart uploads, and `Upload/Share` API calls in real time—allowing uploads to `Corp-Tenant-A` while blocking `Personal-Tenant` or injecting `Restrict-Access-To-Tenants` headers cleanly.',
    keyConcepts: [
      {
        term: 'Inline CASB Instance Detection (`Corporate` vs `Personal` SaaS)',
        detail: 'Requires **SSL Decryption** enabled for the target SaaS app! NewEdge inspects HTTPS payload parameters (tenant GUIDs, workspace subdomains, OAuth `tid` claims) to tag each session with a granular **`Instance ID`**, letting policy permit `M365 - Corp` while blocking `Upload` to `M365 - Personal / Other`.'
      },
      {
        term: 'Tenant Restriction HTTP Header Insertion (`M365` / `Google`)',
        detail: 'As a secondary hard enforcement layer enforced at Microsoft/Google login endpoints (`login.microsoftonline.com`, `accounts.google.com`), NewEdge injects **`Restrict-Access-To-Tenants: corp.onmicrosoft.com`** and **`X-GoogApps-Allowed-Domains: corp.example`** headers—forcing the SaaS provider itself to reject personal logins even before app APIs fire!'
      },
      {
        term: 'Cloud Confidence Index (`CCI`) Risk Tiers (`0`–`100`)',
        detail: 'Evaluates thousands of SaaS apps across encryption, SOC2/ISO compliance, GDPR, breach history, and admin controls—enabling dynamic policies like `"Block Upload to any Storage App with CCI < 60"` rather than chasing static domain blacklists daily.'
      },
      {
        term: 'API-Enabled Protection (OAuth Apps & Out-of-Band Scanning)',
        detail: 'Inline CASB catches real-time browser transfers from managed laptops; **API Data Protection** connects via read/remediate APIs straight into M365/Google/Salesforce to detect already-shared external public links or risky third-party OAuth app grants (`"Consent Phishing"`) even from unmanaged phones!'
      }
    ],
    architectureDetails: [
      'Why Activity-Level Control Beats Coarse Domain Blocking: Instead of blocking `github.com` entirely (enraging engineers), Netskope CASB policy matches `App = GitHub` + `Activity = Upload / Commit` + `Instance != Corp-Enterprise-Org` -> **`Block with Coaching Justification`** (`"Use Corporate GitHub Enterprise Org only"`), while leaving public OSS `View/Download` allowed!',
      'Header Insertion Prerequisite for Federated M365: Remember that **Microsoft Entra Tenant Restrictions v1** breaks Windows/macOS Intune Autopilot or Microsoft consumer store services unless you properly allow the tenant’s directory GUID alongside `Restrict-Access-Context`—and requires decrypting `login.microsoftonline.com` (check Microsoft certificate-pinning exceptions carefully in Windows Autopilot flows!).',
      'Preconditions & Operational Risk Warning: Never turn **`Block Unsanctioned Personal SaaS`** straight on for executive/finance groups without first running **`Alert / User Notification`** for 2 weeks—employees often run critical vendor collaboration inside external guest SharePoint tenants (`Partner-Tenant`) that must be allow-listed explicitly!',
      'Deterministic Rollback: Toggle Real-Time Protection policy rules from `Block` back to `Alert` (preserving Skope IT telemetry) or deactivate a broken Header Insertion profile cleanly inside Policies -> HTTP Header Profiles.'
    ],
    cliConfigs: [
      {
        title: 'Netskope Policy & Tenant Header Injection Verification Logic (`curl` Inspection)',
        platform: 'Synthetic Validation of Inline Header Enforcement & Skope IT Audit',
        code: `# Verify SaaS instance headers expected by Microsoft Entra & Google Workspace when proxied:
# Note: Only visible to upstream login endpoint AFTER SSL decryption by NewEdge!
# Microsoft Entra v1 Tenant Restriction injected headers:
#   Restrict-Access-To-Tenants: 11111111-2222-3333-4444-555555555555,corp.onmicrosoft.com
#   Restrict-Access-Context:    11111111-2222-3333-4444-555555555555
#
# Google Workspace allowed domains header:
#   X-GoogApps-Allowed-Domains: corp.example

# Verify partner guest tenant exception readiness via DNS / Entra OIDC metadata lookup (Read-Only):
curl -s https://login.microsoftonline.com/partner.example/.well-known/openid-configuration | grep -oE '"issuer":"[^"]+"'
# Extracts exact partner Tenant GUID for explicit CASB Instance Allow-List!`
      },
      {
        title: 'Netskope REST API v2 Synthetic Skope IT Event Query (Read-Only Audit)',
        platform: 'Netskope REST API v2 (`/api/v2/events/data/application`)',
        code: `curl -s -X GET "https://tenant.goskope.com/api/v2/events/data/application?query=activity%20eq%20'Upload'%20and%20cci%20lt%2060&limit=25" -H "Netskope-Api-Token: <SYNTHETIC_READ_TOKEN>"`
      }
    ],
    expected: 'Simulated evidence: Accessing `login.microsoftonline.com` with a personal Outlook account fails at Entra ID with `AADSTS500021` (rejected by injected `Restrict-Access-To-Tenants`), while accessing `corp.onmicrosoft.com` or an explicitly allow-listed partner tenant GUID succeeds; Skope IT logs distinct `app_instance_name` tags.',
    comparisonTable: {
      title: 'Inline CASB vs API CASB vs Header Insertion',
      headers: ['Control Mechanism', 'Needs Inline Proxy (`NSClient`/Tunnel)?', 'Catches Mobile / BYOD?', 'Key Operational Strength'],
      rows: [
        ['**Inline CASB (`Activity` + `Instance`)**', 'Yes (plus SSL Decrypt)', 'Only if steered via Proxy/Client', 'Blocks `Upload`/`Share` in real time mid-transaction'],
        ['**HTTP Header Insertion**', 'Yes (`login.*` decrypted)', 'Only if steered', 'Enforces login-level rejection at Google/Microsoft directly (`AADSTS500021`)'],
        ['**Out-of-Band API CASB**', '**No (Cloud API)**', '**Yes (all devices/locations)**', 'Retroactively audits existing shares, external links & risky OAuth app grants']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Partner B2B collaboration broke across SharePoint/Teams the morning after enabling `Block Non-Corp M365 Instances`',
        causes: [
          'The policy blocked **all** non-corporate tenant IDs indiscriminately (`Block All Other Instances`), trapping invited B2B external partner SharePoint tenants (`partner.onmicrosoft.com`).'
        ],
        resolution: [
          'Query the partner domain’s OIDC metadata (`/.well-known/openid-configuration`) to get their exact Tenant GUID, add it as an **`Allowed Partner Instance Group`**, and scope allow rules strictly above the catch-all personal block.'
        ]
      },
      {
        symptom: 'Skope IT shows `App = Google Drive` yet `Instance = Unknown` and personal Gmail uploads still bypass block rule',
        causes: [
          'An upstream Steering Exception or SSL Bypass policy inadvertently skipped TLS decryption on `*.google.com` or `accounts.google.com`!'
        ],
        resolution: [
          'Inspect `SSL Decryption` policy hit order to verify Google auth and drive domains are decrypted (`Decrypt`) rather than caught by a broad `Health/Banking/Education` Do-Not-Decrypt exception.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why does **CASB Instance Detection** completely fail if SSL Decryption is disabled for `*.sharepoint.com` or `*.googleapis.com`?',
        a: 'Instance names, tenant GUIDs, and activity distinctions (`Download` vs `Upload` vs `Login`) are buried inside encrypted HTTPS URL paths, headers, JSON payloads, and OAuth tokens—without TLS inspection, NewEdge only sees the outer SNI domain and cannot separate corporate from personal tenants.',
        difficulty: 'Senior'
      },
      {
        q: 'Explain why combining **Inline CASB (`Activity` rules)** with **Out-of-Band API Data Protection** is mandatory even when 100% of laptops run `NSClient`.',
        a: 'Inline CASB only governs traffic passing through NewEdge from managed/steered endpoints, whereas Out-of-Band API Protection catches unauthorized public links created earlier, BYOD/mobile sharing outside the proxy, and malicious OAuth consent grants made directly inside SaaS.',
        difficulty: 'Principal'
      },
      {
        q: 'What exact failure happens to external vendor SharePoint portals if you deploy Microsoft **Tenant Restrictions** (`Restrict-Access-To-Tenants`) globally without exception planning?',
        a: 'Users clicking external partner SharePoint/Teams links are blocked at Entra login (`AADSTS500021`) unless partner Tenant GUIDs (or B2B cross-tenant patterns) are explicitly appended to the allowed list.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Discover Partner OIDC Tenant GUIDs & Audit Shadow-IT Uploads via Skope IT',
      objectives: ['Safely separate Corporate, Approved-Partner, and Personal SaaS tenants.', 'Query Skope IT application events for low-CCI uploads.'],
      steps: [
        'Use `curl` against a domain’s `.well-known/openid-configuration` pattern to extract a partner Tenant GUID cleanly.',
        'Draft a 3-tier Netskope policy stack: (1) Corp Instance Allow, (2) Partner Instance Allow with DLP scan, (3) Personal Instance Upload Block + Coaching.'
      ]
    },
    references: [
      { label: 'Netskope Inline CASB Instance Detection & CCI', url: 'https://docs.netskope.com/en/netskope-help/data-security/real-time-protection/' },
      { label: 'Netskope HTTP Header Insertion for Tenant Restrictions', url: 'https://docs.netskope.com/en/netskope-help/policies/http-header-insertion/' }
    ]
  });

  addTopic(catNetskope, subNetskope, {
    id: 'svc-netskope-dlp-ssl-bypass-diagnostics',
    title: 'Netskope Unified DLP (Exact Match / Fingerprint), SSL Decryption Exceptions & False-Positive Governance',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['Netskope', 'DLP', 'Exact Data Match', 'SSL Decryption', 'Certificate Pinning', 'Governance'],
    designBrief: 'Minimize DLP false positives with Exact Data Match and Document Fingerprinting, govern SSL Do-Not-Decrypt lists safely without blinding threat protection, and run DLP incident triage.',
    overview: 'Enterprise DLP programs fail politically when regex-only credit-card or IBAN detectors flood SOC queues with thousands of false positives (`order IDs`, test spreadsheets, CSS hashes) and get turned off! Netskope’s **Unified DLP** runs identically across **Inline SWG/CASB**, **Out-of-Band SaaS APIs**, and **Endpoint DLP** using **Exact Data Match (`EDM`)**, **Document Fingerprinting**, OCR, and ML classifiers—while **SSL Decryption Policies** decide which traffic undergoes TLS MITM vs certificate-pinned bypass. Crucially, overly broad `Do-Not-Decrypt` exceptions blind DLP and Malware inspection simultaneously.',
    keyConcepts: [
      {
        term: 'Regex Patterns vs Exact Data Match (`EDM`) & Document Fingerprinting',
        detail: 'Plain regex (`\\d{16}`) flags meaningless mock numbers; **`EDM`** hashes real customer/HR database columns (SSN + LastName + DOB co-occurring within proximity) on-prem before uploading salted hashes to Netskope—eliminating false positives almost to zero!'
      },
      {
        term: 'SSL Policy Governance (`Category Bypass` vs `Pinned Error Engine`)',
        detail: 'Never decrypt regulated **Healthcare/Finance/Banking** categories where privacy laws forbid MITM, and gracefully bypass strictly certificate-pinned updaters/banking apps. Use Netskope **Dynamic SSL Pinning Logs (`Pinned App Errors`)** to detect broken pinned domains systematically rather than adding whole `.com` wildcards!'
      },
      {
        term: 'Coaching (`User Alert`) Before Hard `Block` + Forensic Storage',
        detail: 'Start DLP rules in **`Alert + User Notification` (`"Confirm business justification"`)** so employees self-correct risky shares while security validates rule accuracy, storing masked/encrypted **Forensic Snapshots** strictly inside customer-controlled cloud storage (`S3`/`Azure Blob`) rather than Netskope UI.'
      },
      {
        term: 'Endpoint DLP vs Inline Network DLP Scope',
        detail: 'Inline DLP catches uploads over HTTP/HTTPS/Cloud; **Endpoint DLP** (`NSClient` add-on) guards local **USB mass storage**, network shares, and clipboard/print exports when laptops sit offline or transfer via SMB.'
      }
    ],
    architectureDetails: [
      'Proximity & Threshold Tuning in Unified DLP: Always combine a sensitive regex/entity with **Proximity Keywords** (e.g., `IBAN` within `50` characters of `Salary` / `Beneficiary`) and a **Minimum Unique Match Threshold (`>= 5` distinct records)** so a single expense invoice never triggers bulk customer-exfiltration alerts!',
      'Why Over-Broad SSL Exclusions Kill CASB Visibility: Bypassing SSL on `*.microsoft.com` or `*.amazonaws.com` to "fix one Windows Update quirk" silently exempts SharePoint uploads, S3 buckets, and malicious C2 hosted inside Azure/AWS from all inspection! Always match the exact narrow FQDN (`*.update.microsoft.com`, `sls.update.microsoft.com`).',
      'Preconditions & Operational Risk Warning: Never upload raw customer PII files directly to SaaS DLP—only run the **Netskope EDM Docker/CLI Indexer** locally inside your hardened zone so only salted cryptographic hashes leave your network! Always exclude `Privacy/Medical/Financial` categories per local Works Council / GDPR approval before turning on TLS decryption.',
      'Deterministic Rollback: Switch any noisy DLP Real-Time rule from `Block` back to `Alert` immediately in Policies -> Real-Time Protection, and revert overly broad SSL Decrypt exclusions back to specific host FQDNs.'
    ],
    cliConfigs: [
      {
        title: 'Diagnose Certificate Pinning vs Decryption State (`openssl` & `nsdiag`)',
        platform: 'SSL Decryption Triage CLI (Read-Only)',
        code: `# 1. Inspect presented issuer chain through NSClient (decrypted traffic presents Netskope Intermediate CA):
openssl s_client -connect api.corp-bank.example:443 -servername api.corp-bank.example </dev/null 2>/dev/null | grep -E "s:|i:"

# 2. If decrypted unexpectedly or failing pinning, verify Netskope Client SSL Bypass status:
nsdiag -t https://api.corp-bank.example

# 3. Inspect local endpoint SSL errors via NSClient diagnostics logs:
# Look in nsssl.log / nsdebuglog.log for:
# "SSL_ERROR_SSL" / "certificate_unknown" / "unknown_ca" (client rejected Netskope MITM cert!)`
      },
      {
        title: 'EDM Salted Hash Generation Workflow Overview (On-Prem Linux Indexer Pattern)',
        platform: 'Netskope EDM Indexer (Synthetic Reference Command)',
        code: `# Run on hardened internal host so raw PII NEVER leaves your enterprise perimeter:
# 1. Validate CSV schema & salt seed locally (dry-run before uploading hashes):
# netskope-edm-indexer --schema customer_pii.schema --input exports/customers.csv --validate-only
# 2. Generate salted Bloom/hash index and transmit ONLY hashes to Netskope cloud`
      }
    ],
    expected: 'Simulated evidence: `openssl s_client` shows `Issuer: Netskope Intermediate CA` for normal SaaS inspection and `Issuer: DigiCert` (untouched) for Do-Not-Decrypt banking/pinned hosts; `nsdebuglog.log` pinpoints exact `certificate_unknown` FQDNs during pilot without wildcards.',
    comparisonTable: {
      title: 'DLP Detection Methods & Operational Accuracy',
      headers: ['Method', 'False-Positive Rate', 'Setup Complexity', 'Best Enterprise Use Case'],
      rows: [
        ['**Regex / Built-in Identifiers**', 'Medium–High without thresholds', 'Low', 'Generic PCI/PII baselines paired with proximity keywords + match count `>= 5`'],
        ['**Exact Data Match (`EDM`)**', '**Near Zero**', 'Medium (on-prem indexer)', 'Customer databases, HR employee rosters, real SSN/IBAN exports'],
        ['**Document Fingerprinting (`IDM`)**', 'Very Low', 'Low–Medium', 'Source code repos, M&A contracts, proprietary CAD/PDF templates'],
        ['**ML / Image OCR**', 'Low–Medium', 'Low', 'Screenshots of dashboards, scanned passports, un-copyable PDFs']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Banking client or desktop ERP updater crashes with `SSL peer rejected` despite valid Netskope Root CA in OS store',
        causes: [
          'The desktop application implements hardcoded **TLS Certificate / Public-Key Pinning** and dropped the handshake upon seeing Netskope’s intermediate signing cert (`unknown_ca` in `nsssl.log`).'
        ],
        resolution: [
          'Inspect `nsdebuglog.log` / NewEdge SSL Error Reports for the exact failing SNI FQDN, then add that narrow FQDN (and process name if needed) to **SSL Decryption -> Do Not Decrypt**.'
        ]
      },
      {
        symptom: 'SOC receives 1,500 DLP alerts overnight after enabling a Credit Card rule on Confluence/GitHub',
        causes: [
          'Threshold was left at `>= 1` match without proximity keywords, flagging random 16-digit CI build/tracking IDs that passed Luhn checksums.'
        ],
        resolution: [
          'Require **`>= 5` unique matches**, add strict proximity context (`cvv`, `exp`, `cardholder`), or migrate customer ID matching to **EDM**.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'How does **Netskope Exact Data Match (EDM)** inspect sensitive PII/HR tables in the cloud **without uploading cleartext company records**?',
        a: 'You run the EDM Indexer locally inside your internal network; it extracts normalized rows, applies a private cryptographic salt, and uploads only salted hashes to NewEdge—catching exact multi-column matches inline with near-zero false positives.',
        difficulty: 'Principal'
      },
      {
        q: 'What is the operational difference between adding an app to **Steering Bypass** vs **SSL Do-Not-Decrypt** in Netskope?',
        a: '**Steering Bypass** skips Netskope entirely (traffic goes direct out the user’s ISP with zero Cloud Firewall or URL logging). **SSL Do-Not-Decrypt** still routes traffic through NewEdge, applying L4 Cloud Firewall, DNS/SNI URL filtering, and flow logs, while leaving the TLS encrypted payload untouched.',
        difficulty: 'Principal'
      },
      {
        q: 'Why must European Works Councils / InfoSec teams verify GDPR category exclusions BEFORE enabling TLS decryption globally?',
        a: 'Decrypting personal healthcare, banking, or personal email traffic exposes protected special-category PII inside proxy logs; standard best practice adds legal `Finance/Health/Government` Do-Not-Decrypt categories and keeps decrypted DLP forensic payloads in customer-owned regional buckets.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Certificate-Pinning Forensics & False-Positive-Resistant DLP Rule Design',
      objectives: ['Differentiate Steering Bypass vs SSL Do-Not-Decrypt via `openssl` & `nsdiag`.', 'Design proximity + threshold + EDM safeguards on a DLP policy.'],
      steps: [
        'Inspect simulated `nsssl.log` `unknown_ca` entries and craft a surgical FQDN-only Do-Not-Decrypt rule.',
        'Upgrade a noisy `regex >= 1` DLP rule specification to `proximity + count >= 5` or `EDM` matching.'
      ]
    },
    references: [
      { label: 'Netskope Unified DLP & Exact Data Match (EDM)', url: 'https://docs.netskope.com/en/netskope-help/data-security/netskope-dlp/' },
      { label: 'Netskope SSL Decryption & Pinning Exclusions', url: 'https://docs.netskope.com/en/netskope-help/policies/ssl-decryption/' }
    ]
  });

  addTopic(catNetskope, subNetskope, {
    id: 'svc-netskope-npa-publisher-ztna-comparison',
    title: 'Netskope Private Access (NPA): Outbound Publishers, Real-Time Latency Routing vs Zscaler ZPA',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['Netskope', 'NPA', 'ZTNA', 'Publisher', 'ZPA', 'SIPA'],
    designBrief: 'Deploy outbound-only Netskope Publishers in active-active datacenter pools, troubleshoot internal DNS/firewall Hairpin traps, and compare NPA directly against Zscaler ZPA across real enterprise trade-offs.',
    overview: '**Netskope Private Access (NPA)** provides identity-based ZTNA replacing legacy IPsec remote-access VPNs by placing lightweight **Netskope Publishers** inside datacenters and cloud VPCs. Like Zscaler App Connectors (`ZPA`), Publishers dial **outbound only over TLS `TCP/443`** to NewEdge **Publisher Stitchers/Gateways**—requiring zero inbound DMZ holes! Yet NPA has unique architectural strengths and pitfalls: **automatic real-time latency Publisher selection** (`lowest RTT wins`), unified **Cloud Firewall + SWG + NPA inside one single `NSClient` tunnel**, plus crucial traps around **UDP/ICMP server-initiated callbacks** and **Publisher internal DNS lookup accuracy**.',
    keyConcepts: [
      {
        term: 'Outbound Publisher -> NewEdge Stitcher Control & Data Plane',
        detail: 'Publishers connect outbound (`TCP/443`) to NewEdge control/stitcher planes using single-use registration tokens + mutual TLS certs. When `NSClient` requests `erp.corp.internal`, NewEdge authenticates user/posture, looks up matching Publisher pools, and bridges client <-> Publisher streams inside NewEdge.'
      },
      {
        term: 'Dynamic Latency-Based Publisher Selection',
        detail: 'If two Publishers serve the same Private App across redundant DCs or multi-AZ VPCs, NewEdge measures active RTT from the user’s terminating NewEdge PoP to each healthy Publisher—automatically preferring the lowest-latency Publisher without manual Geo-GSLB DNS configs.'
      },
      {
        term: 'Single-Tunnel Unification (`NPA` + `SWG`) vs `ZCC` Dual-Tunneling',
        detail: 'Unlike older ZPA deployments using separate ZIA/ZPA service edges or synthetic `100.64.x.x` DNS hijacking conflicts when poorly excluded, NPA runs cleanly inside the unified `NSClient` -> NewEdge engine (though **`NSClient` also intercepts internal private DNS queries** inside its tunnel driver!).'
      },
      {
        term: 'NPA Limitations: Active FTP / Server-Initiated Connections & VoIP',
        detail: 'Pure client-to-server TCP/UDP flows (`SSH`, `RDP`, `HTTPS`, `SMB`, `DNS`) work seamlessly; however, **server-initiated connections** (Active Directory GPO pushes or SCCM reaching *back* to a remote laptop IP!) are unsupported over basic client-initiated ZTNA unless full-mesh/bi-directional overlays are designed.'
      }
    ],
    architectureDetails: [
      'The #1 NPA Publisher Outage (Internal DNS & Egress Firewall): Because the **Publisher itself resolves the private app FQDN (`erp.corp.internal`)** against its own configured `/etc/resolv.conf` / datacenter DNS and originates the LAN TCP session to the app server, any internal firewall blocking `Publisher_IP -> App_Server_IP` or wrong DNS suffix on the Publisher VM breaks NPA instantly—even though the Publisher status looks `Connected / Green` in the Netskope UI!',
      'NPA High Availability & Rolling Upgrades: Always deploy at least **2 Publishers per site** on separate ESXi hosts/AZs inside the same Publisher Group. Schedule auto-upgrades during off-peak windows (`Staggered`) so Publisher-A drains while Publisher-B carries active connections.',
      'Preconditions & Operational Risk Warning: Never decommission legacy remote-access VPN until proving (1) every internal application protocol is client-initiated (no VoIP PBX callbacks or SCCM wake-on-LAN / server-initiated push depending on client IP reachability!), (2) Publishers resolve all AD/internal DNS zones cleanly, and (3) internal firewalls whitelist Publisher IPs to target server subnets.',
      'Deterministic Rollback: Keep legacy VPN concentrator access groups intact in parallel during phased department migrations; if an undocumented server-initiated admin tool breaks under NPA, exclude that narrow app or reassign the pilot user back to the legacy VPN AD group (`0` firewall rework required).'
    ],
    cliConfigs: [
      {
        title: 'Netskope Publisher Appliance Diagnostics & Backend Reachability Verification',
        platform: 'Netskope Publisher CLI / SSH Shell (Ubuntu OVA / AMI)',
        code: `# 1. Verify Publisher registration, NewEdge Stitcher connection & software health:
# (From Publisher interactive TUI -> "Troubleshoot" or SSH diagnostic commands)
sudo systemctl status npa_publisher
ss -tnp | grep 443   # Confirm outbound TLS connections to NewEdge Stitchers ESTABLISHED

# 2. Prove the Publisher itself can resolve & reach target internal app (most common hidden fault!):
dig +short erp.corp.internal
nc -zv erp.corp.internal 8443`
      },
      {
        title: 'Endpoint NPA Verification (`nsdiag` Private App Tunnel Check)',
        platform: 'Netskope Client (`nsdiag`) on User Laptop',
        code: `# Confirm NPA tunnel connected & inspect resolved Private App steering rules:
nsdiag -s
nsdiag -f tcp://erp.corp.internal:8443`
      }
    ],
    expected: 'Simulated evidence: `ss -tnp | grep 443` on both DC Publishers confirms steady `ESTABLISHED` links to NewEdge Stitchers, `nc -zv erp.corp.internal 8443` returns `succeeded`, and `nsdiag -f` shows private app traffic entering the unified NewEdge NPA tunnel cleanly.',
    comparisonTable: {
      title: 'Enterprise ZTNA & SSE Architecture Comparison: Netskope NPA vs Zscaler ZPA',
      headers: ['Capability / Attribute', 'Netskope Private Access (NPA)', 'Zscaler Private Access (ZPA)', 'Engineering Implication'],
      rows: [
        ['**Connector / Gateway Naming**', 'NPA **Publisher** -> NewEdge Stitcher', 'ZPA **App Connector** -> Private Service Edge (`PSE`)', 'Both use outbound `TCP/443` mTLS; zero inbound DMZ NAT'],
        ['**Client Architecture**', 'Unified **`NSClient`** + NewEdge single-pass engine', 'Unified `ZCC` routing ZIA (`DTLS/TLS`) + ZPA (`100.64.x.x`)', 'Watch `100.64.0.0/16` overlaps in ZPA; check NPA DNS suffixes'],
        ['**Connector Selection**', 'Real-time **lowest latency** from PoP to Publisher', 'App Connector Group health + proximity / PSE affinity', 'Improves multi-region active-active DC responsiveness'],
        ['**DLP / CASB Integration**', 'Unified inline DLP engine shared across SWG/CASB/NPA', 'ZPA Inspection (AppProtection WAF) + ZIA DLP', 'Check whether you need inline DLP across private web portals']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Netskope UI shows both Publishers `Connected (Green)` yet all users get `Connection Timed Out` on `gitlab.corp.internal:22`',
        causes: [
          'Internal firewall between the **Publisher subnet** and the **GitLab server subnet** blocks port `22`, OR the Publisher’s own `/etc/resolv.conf` cannot resolve `*.corp.internal`!'
        ],
        resolution: [
          'Run `dig` and `nc -zv gitlab.corp.internal 22` **directly from inside the Publisher appliance**, opening internal FW policy strictly from Publisher IPs to the destination app.'
        ]
      },
      {
        symptom: 'Endpoint can reach `https://erp.corp.internal` cleanly via NPA, yet internal Active Directory password change / GPO push fails over ZTNA',
        causes: [
          'Traditional AD server-initiated management pushes or specific Kerberos/RPC dynamic ephemeral ports were omitted from the Private App definition, or depend on server-to-client reachability.'
        ],
        resolution: [
          'Inspect `App Discovery` logs to capture every required TCP/UDP port (`88/389/445/464`), and keep server-initiated endpoint push tools separated (e.g., Intune/Cloud management or IPSec admin exception).'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why can a Netskope Publisher show `Connected / Green` in the Netskope console while every user accessing a Private App still fails?',
        a: '`Connected / Green` only validates the **outbound TLS link from Publisher to NewEdge Stitcher**. If the Publisher’s internal DNS fails to resolve the app FQDN, or an internal LAN firewall drops `Publisher_IP -> Backend_Server_IP`, the user session fails behind the Publisher.',
        difficulty: 'Senior'
      },
      {
        q: 'Why is **Application Discovery** essential before deactivating legacy VPN in favor of ZTNA (NPA or ZPA)?',
        a: 'Users rarely know every hidden FQDN, hardcoded IP, non-standard port, or server-initiated protocol their apps rely on; running Discovery in `Allow All Private Subnets -> Monitor` uncovers exact flows cleanly before locking down least-privilege App Segments.',
        difficulty: 'Principal'
      },
      {
        q: 'Compare **Netskope NPA** and **Zscaler ZPA** on how private DNS and inline data security are handled.',
        a: 'ZPA intercepts internal FQDNs on the endpoint via synthetic `100.64.x.y` CGNAT mappings steered by ZCC, while NPA intercepts targeted domains inside unified `NSClient` -> NewEdge single-pass architecture—sharing one common DLP/CASB engine natively with SWG.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Publisher DNS/Firewall Split-Plane Triage & App Discovery Audit',
      objectives: ['Separate Publisher->NewEdge Stitcher health from Publisher->Backend LAN reachability.', 'Plan a phased VPN-to-ZTNA cutover without breaking AD/management flows.'],
      steps: [
        'Run simulated diagnostics separating Stitcher (`ss -tnp`) from backend DNS/port (`dig` + `nc -zv`).',
        'Document three non-ZTNA protocols (VoIP callbacks, Wake-on-LAN, server-initiated SCCM) requiring Intune/VPN fallback.'
      ]
    },
    references: [
      { label: 'Netskope Private Access (NPA) Publishers & Architecture', url: 'https://docs.netskope.com/en/netskope-help/netskope-private-access/' },
      { label: 'Netskope Publisher Troubleshooting & Ports', url: 'https://docs.netskope.com/en/netskope-help/netskope-private-access/publishers/' }
    ]
  });

  // =========================================================================
  // PART 4: 4 BLUECAT INTEGRITY / BAM / BDDS DDI TOPICS
  // =========================================================================

  addTopic(catBlueCat, subBlueCat, {
    id: 'svc-bluecat-bam-bdds-xha-architecture',
    title: 'BlueCat Integrity Architecture: Address Manager (BAM) Control Plane, BDDS Data Plane & xHA Failover',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['BlueCat', 'BAM', 'BDDS', 'xHA', 'DDI', 'Architecture'],
    designBrief: 'Separate BlueCat BAM management/database state from BDDS runtime DNS/DHCP servers cleanly, architect xHA active/passive failover safely, and keep DDI resilient during WAN splits.',
    overview: 'Unlike **Infoblox NIOS**—where Grid Master and Members synchronize continuously inside one distributed real-time database (`PAPI`/Grid DB)—**BlueCat Integrity** enforces a strict **Control Plane (`BAM` — BlueCat Address Manager)** vs **Data Plane (`BDDS` — BlueCat DNS/DHCP Server)** separation! **BAM** stores the authoritative IPAM/DNS/DHCP relational PostgreSQL database, GUI, and REST v2 API (`never directly answering client DNS/DHCP packets!`), pushing compiled BIND9/ISC/Kea configurations out to **BDDS** appliances during explicit **`Deploy`** jobs. If BAM goes completely offline, **all BDDS appliances continue serving DNS/DHCP indefinitely**—provided **xHA (`Active/Passive` HA)** and split-brain fencing are configured cleanly!',
    keyConcepts: [
      {
        term: 'BAM Control Plane vs BDDS Data Plane Isolation',
        detail: '**BAM** (`Address Manager`) owns database truth, RBAC, IPAM blocks, and API state; **BDDS** servers run hardened BIND (DNS) and DHCP services in datacenters/branches. Because BDDS runs autonomously from its deployed local config files, BAM maintenance or reboot creates **zero DNS/DHCP packet interruption**.'
      },
      {
        term: 'xHA (`Active/Passive`) High Availability & Split-Brain Risks',
        detail: 'Both BAM pairs and BDDS pairs support **xHA** (sharing a floating service VIP + heartbeat over crossover/dedicated link + PostgreSQL/config replication). If WAN/switch failure cuts the xHA heartbeat while both nodes stay powered on, **both passive and active nodes can claim the floating VIP (`Split-Brain`)** unless **Dead-Man / Witness / Fencing** checks pass cleanly!'
      },
      {
        term: 'BlueCat Edge (Hybrid DNS Firewall & Zero-Day Resolver Security)',
        detail: 'Sits as lightweight forwarder/service points close to branches or cloud VPCs, enforcing RPZ-style threat blocking, domain analytics, and query visibility before forwarding external queries upstream.'
      },
      {
        term: 'Deployment Model Trade-Off vs Infoblox Grid',
        detail: 'Because BAM pushes changes on **`Deploy`** (full or selective), bad edits in BAM sit safely staged in DB before reaching DNS/DHCP—yet forgetting to click `Deploy` (or leaving an API script without `deploy` trigger!) leaves automation teams baffled why an API-created `A` record fails `dig`!'
      }
    ],
    architectureDetails: [
      'Why BAM-to-BDDS Out-of-Sync State Happens: If a frantic engineer edits `/etc/named.conf` directly via root SSH on a BDDS instead of inside BAM, the **next BAM Deploy overwrites that manual fix completely**! Enforce strict configuration immutability through BAM/REST v2 only.',
      'Preconditions & Operational Risk Warning: Never reboot or fail over an xHA BAM pair before checking **`xHA Replication Status = In Sync`** inside Admin UI / CLI—otherwise a stale Passive BAM promoted to Active rolls back recent IPAM/DNS allocations! Always test split-brain heartbeat VLAN/link redundancy across independent physical switches.',
      'Deterministic Rollback: BlueCat BAM supports automated **PostgreSQL Backup / Snapshot Export** prior to Integrity upgrades (`9.5 -> 9.6 -> 25.1`). If a BAM upgrade or large batch Deployment corrupts zones, restore the pre-change BAM snapshot and execute a **Full Deploy** cleanly down to BDDS appliances.'
    ],
    cliConfigs: [
      {
        title: 'Inspect BlueCat BAM / BDDS xHA Status & Running Data-Plane Services (Read-Only)',
        platform: 'BlueCat BDDS / BAM Protean CLI (`Adonis` / SSH Appliance Shell)',
        code: `# Verify xHA Cluster Role (Active vs Passive) & Replication health:
# (From BAM/BDDS CLI prompt)
show ha-status
show version
show system status

# Inspect live BIND DNS & DHCP listener health on BDDS directly:
ps aux | grep -E "named|dhcpd|kea"
dig @127.0.0.1 corp.example SOA +norecurse`
      },
      {
        title: 'Verify Whether BAM Pending Records Have Been Deployed to BDDS (`dig` Parity Check)',
        platform: 'Authoritative BDDS Data-Plane Verification (Linux)',
        code: `# Compare authoritative SOA serial across BDDS-1 and BDDS-2 after BAM Deploy:
dig @10.10.53.11 corp.example SOA +short
dig @10.10.53.12 corp.example SOA +short
# Identical SOA serial proves both BDDS instances received the latest BAM deployment cleanly.`
      }
    ],
    expected: 'Simulated evidence: `show ha-status` returns `State: ACTIVE, Peer: PASSIVE, Replication: SYNCHRONIZED`; both `BDDS-1` and `BDDS-2` report identical incremented `SOA` serial numbers after BAM `Deploy`, while stopping BAM confirms BDDS continues answering `dig` with `0` dropped queries.',
    comparisonTable: {
      title: 'BlueCat Integrity Architectural Plane Split',
      headers: ['Component', 'Plane', 'Answers Client `53`/`67` Traffic?', 'Failure Impact'],
      rows: [
        ['**BAM (Address Manager)**', 'Control & IPAM DB Plane', '**No**', 'Blocks GUI/API edits and new deployments; existing DNS/DHCP keeps running 100%'],
        ['**BDDS (DNS/DHCP Server)**', 'Data Plane (BIND / DHCP)', '**Yes (`UDP/TCP 53`, `UDP 67`)**', 'Breaks local DNS/DHCP unless backed by xHA/Anycast/DHCP Failover'],
        ['**BlueCat xHA Pair**', 'Active/Passive HA', 'Active node holds VIP', 'Split heartbeat without witness risks dual-VIP ARP collision']
      ]
    },
    troubleshooting: [
      {
        symptom: 'CI/CD automation got `HTTP 201 Created` for a new DNS `A` record via BAM API, yet `dig` returns `NXDOMAIN` 10 minutes later',
        causes: [
          'BAM updated its **Control-Plane PostgreSQL database**, yet the script forgot to invoke the **BDDS Deployment** endpoint (`Server Deployment`), leaving the record sitting undeployed inside BAM.'
        ],
        resolution: [
          'Inspect BAM **Server Deployment Status**, trigger a selective/quick DNS deployment to the target BDDS role, and verify SOA serial parity across primary/secondary BDDS nodes.'
        ]
      },
      {
        symptom: 'Site loses intermittent DNS connectivity after fiber flap; ARP cache switches rapidly between two MAC addresses for the BDDS VIP',
        causes: [
          'xHA heartbeat link dropped between Primary and Secondary BDDS while both nodes remained reachable on the client VLAN (**Split-Brain Active/Active VIP collision**).'
        ],
        resolution: [
          'Shutdown/demote the secondary node cleanly via CLI (`set ha-mode`), repair dedicated heartbeat path redundancy (`diverse physical paths`), and verify `Replication: SYNCHRONIZED` before re-enabling xHA.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'If your **BlueCat Address Manager (BAM)** VM crashes for 4 hours during maintenance, do corporate offices lose DNS resolution or DHCP renewals?',
        a: 'No—because BlueCat cleanly decouples Control Plane (`BAM`) from Data Plane (`BDDS`), all deployed BDDS servers run independent local BIND/DHCP daemons and continue answering DNS queries and issuing/renewing DHCP leases indefinitely; only new IPAM edits and deployments pause.',
        difficulty: 'Senior'
      },
      {
        q: 'Why can manual SSH hotfixes to `named.conf` on a BlueCat BDDS cause a hidden time-bomb outage days later?',
        a: 'BAM owns the authoritative declarative configuration; the very next routine IPAM change + `Deploy` from BAM overwrites local BDDS files completely, silently reverting the manual SSH fix.',
        difficulty: 'Principal'
      },
      {
        q: 'Compare how BlueCat xHA differs from multi-node Infoblox Grid Anycast for high availability.',
        a: 'BlueCat xHA uses an Active/Passive floating VIP + heartbeat replication per pair (requiring careful heartbeat diversity against split-brain), whereas BGP Anycast (`BDDS` or `NIOS` advertising `/32` VIPs) runs active-active stateless/L3 ECMP redundancy across independent nodes without shared L2 heartbeat state.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Validate BAM-to-BDDS Deployment Propagation & SOA Parity',
      objectives: ['Prove Control-Plane (`BAM`) vs Data-Plane (`BDDS`) isolation.', 'Detect undeployed IPAM changes via SOA serial comparison.'],
      steps: [
        'Compare `dig @bdds1 SOA` vs `dig @bdds2 SOA` before and after triggering a BAM Deployment.',
        'Draft an xHA split-brain recovery runbook verifying `show ha-status` replication sync before promoting standby.'
      ]
    },
    references: [
      { label: 'BlueCat Address Manager Administration Guide (v26.1.0)', url: 'https://docs.bluecatnetworks.com/r/en-US/Address-Manager-Administration-Guide/26.1.0' },
      { label: 'BlueCat Integrity Failover Package Administration Guide (v26.3.1)', url: 'https://docs.bluecatnetworks.com/r/en-US/Failover-Package-Administration-Guide/26.3.1' }
    ]
  });

  addTopic(catBlueCat, subBlueCat, {
    id: 'svc-bluecat-dhcp-failover-dns-deployment',
    title: 'BlueCat DHCP Failover Pairing, Selective Deployment Queues & Campus Option 82 Relay Triage',
    level: 'Senior',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['BlueCat', 'DHCP Failover', 'Deployment', 'BDDS', 'Option 82', 'IOS-XE'],
    designBrief: 'Configure resilient BlueCat BDDS DHCP Failover pairs across campus hubs, choose Selective vs Full DNS/DHCP deployments safely, and troubleshoot Cisco Catalyst Option 82 giaddr drops.',
    overview: 'BlueCat provides high-availability DHCP across two distinct models: **xHA** (Active/Passive sharing one IP) and **RFC-style DHCP Failover** (two independent BDDS servers sharing a `Load Balance` / `Hot Standby` relationship with `MCLT` lease exchange). Crucially, DHCP Failover uses two *different* BDDS unicast IPs requiring dual **`ip helper-address`** entries on every campus SVI! Operational outages occur when engineers run **Full Deploy** on DHCP mid-day (restarting DHCP services needlessly across branches), overlook expired `MCLT` state (`Partner Down`), or enable Cisco `ip dhcp snooping` injecting **`Option 82` with `giaddr 0.0.0.0`** that BlueCat DHCP drops silently.',
    keyConcepts: [
      {
        term: 'Dual `ip helper-address` & DHCP Failover Peer Synchronization (`MCLT`)',
        detail: 'In DHCP Failover (unlike single-VIP xHA), BDDS-1 and BDDS-2 have distinct service IPs; campus SVIs MUST carry **both `ip helper-address`** lines! `MCLT` (`Maximum Client Lead Time`, e.g., `1800s`–`3600s`) governs how long a surviving peer waits before assuming control of the crashed peer’s entire IP pool (`Partner Down`).'
      },
      {
        term: 'Selective Deploy vs Full Service Restart (`DHCP` vs `Dynamic DNS`)',
        detail: '**Quick / Dynamic Deploy** pushes incremental DNS/host changes cleanly via `nsupdate`/RNDC without restarting BIND/DHCP, whereas **Full DHCP Deployment** pushes complete subnet configuration rewrites and restarts `dhcpd`/`kea`—risking transient NAKs/timeouts if queued indiscriminately!'
      },
      {
        term: 'Cisco Catalyst Option 82 (`giaddr 0.0.0.0`) Blackhole',
        detail: 'IOS-XE switches with `ip dhcp snooping` enabled (default!) insert **Option 82** (`Circuit ID`) into client L2 `DHCPDISCOVER` packets while leaving `giaddr = 0.0.0.0`. Strict RFC-3046 servers (BlueCat/Infoblox unless explicitly told to trust `giaddr=0` + Option 82!) drop those packets on arrival!'
      },
      {
        term: 'Deployment Roles (`Primary` vs `Stealth Primary` vs `Secondary`)',
        detail: 'Assign **`Master` (Primary)** and **`Secondary`** roles inside BAM DNS Views properly so Secondary BDDS appliances pull zone transfers (`AXFR/IXFR`) cleanly alongside `Notify` lists without breaking internal AD DNS conditional forwarders.'
      }
    ],
    architectureDetails: [
      'Why Setting `MCLT = 30s` Destroys Failover Integrity: Engineers tempted to shorten `MCLT` to 30 seconds cause constant lease-sync chatter and risk **duplicate IP assignments** during temporary WAN micro-bursts! Keep `MCLT = 1800s`–`3600s` and deploy **sufficient free scope headroom (`>= 30%`)** on subnets so either surviving peer can immediately assign its `50%` split pool while `COMMUNICATIONS-INTERRUPTED`.',
      'Preconditions & Operational Risk Warning: Never force **`Partner Down`** state manually on a surviving BDDS while the peer is merely isolated behind a flapping WAN firewall (`Split-Brain`), as both peers will simultaneously lease the same IP ranges! Always verify `ip dhcp snooping information option` alignment across Cisco Catalyst 9200/9300 stacks.',
      'Deterministic Rollback: If a Full DHCP Deployment introduces a broken Option (`Option 150/43` Wi-Fi WLC or IP phone regression), restore the prior DHCP Deployment Option values in BAM and run an immediate **Selective DHCP Deploy** scoped solely to the affected BDDS pair.'
    ],
    cliConfigs: [
      {
        title: 'Campus Switch Dual Helper & Option 82 Safety Config (Cisco IOS-XE)',
        platform: 'Cisco Catalyst 9300/9500 Distribution + Access Stack',
        code: `! 1. Distribution L3 SVI — MUST configure BOTH BDDS Failover Peer IPs:
interface Vlan120
 description Corp_Workstations_VLAN120
 ip address 10.120.0.1 255.255.254.0
 ip helper-address 10.10.67.11
 ip helper-address 10.10.67.12

! 2. Access Switch — Avoid dropping packets on giaddr=0.0.0.0 via Snooping Option 82:
no ip dhcp snooping information option
! (Or keep Option 82 enabled ONLY if BOTH distribution relay 'ip dhcp relay information trusted'
!  AND BlueCat DHCP Policy 'allow option-82 with zero giaddr' are intentionally aligned!)`
      },
      {
        title: 'BDDS DHCP Failover Log & Packet Sniffing Verification (Read-Only)',
        platform: 'BlueCat BDDS CLI / Packet Capture Diagnostics',
        code: `# Verify live DHCPDISCOVER / DHCPOFFER / Option 82 giaddr arrival on BDDS eth0:
tcpdump -nvi eth0 port 67 or port 68 -c 30

# Check Failover peer state transitions & MCLT lease synchronization logs:
grep -iE "failover|partner|MCLT|option 82|no free leases" /var/log/messages | tail -n 30`
      }
    ],
    expected: 'Simulated evidence: `tcpdump` captures incoming unicast-relayed `DHCPDISCOVER` with `Gateway-IP 10.120.0.1` (`giaddr != 0`) arriving symmetrically at both `10.10.67.11` and `10.10.67.12`, while logs confirm `failover peer: state normal - normal` with zero `Option 82` drops.',
    comparisonTable: {
      title: 'BlueCat DHCP High-Availability & Deployment Modes',
      headers: ['Pattern', 'Service IPs Needed in `ip helper-address`', 'Bandwidth / Lease Behavior', 'Primary Risk'],
      rows: [
        ['**DHCP Failover (`Load Balance 50/50`)**', '**2 IPs** (Peer A + Peer B)', 'Active-Active split; peers share lease DB via TCP `647`', 'Missing second `ip helper-address` loses 50% pools or fails silently during outage'],
        ['**BDDS xHA (`Active/Passive`)**', '**1 Floating VIP**', 'Passive stays hot standby via xHA replication', 'Heartbeat loss risks dual-VIP ARP split-brain'],
        ['**Selective vs Full Deploy**', 'N/A (Control->Data push)', 'Selective restarts target scopes only; Full rewrites entire daemon config', 'Triggering Full Deploy globally risks multi-site DHCP latency spike']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly deployed Catalyst 9300 access switch users fail to pull DHCP even though `ip helper-address` on core SVI is unchanged',
        causes: [
          'Default **`ip dhcp snooping information option`** injected Option 82 with `giaddr 0.0.0.0`; both the distribution relay (`unless relay information trusted`) and BlueCat BDDS rejected the relay packet!'
        ],
        resolution: [
          'Either disable Option 82 injection on access (`no ip dhcp snooping information option` unless NAC/tracking requires Circuit-ID) OR explicitly enable `ip dhcp relay information trusted` on the L3 SVI + allow zero-giaddr Option 82 on BDDS.'
        ]
      },
      {
        symptom: 'Campus subnet hits `no free leases` at 55% total utilization even though BAM UI still shows unused IP addresses',
        causes: [
          'DHCP Failover peers lost heartbeat (`COMMUNICATIONS-INTERRUPTED`), leaving each surviving peer restricted solely to its `50%` split pool while `MCLT` prevented reclaiming partner addresses.'
        ],
        resolution: [
          'Restore TCP `647` reachability between BDDS-1 and BDDS-2 immediately; only invoke **`Partner Down`** after proving the peer is physically powered off.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why can a campus VLAN run out of DHCP addresses at 55% utilization during a **DHCP Failover** outage?',
        a: 'In 50/50 load-balanced DHCP Failover, each peer owns half the free pool; while communication is interrupted (before `Partner Down` is entered safely), the surviving peer cannot allocate the offline peer’s unused 50%—requiring capacity headroom (`<= 70%` utilization) or timely failover recovery.',
        difficulty: 'Principal'
      },
      {
        q: 'What happens operationally when Cisco `ip dhcp snooping` inserts **Option 82** at L2 without `relay information trusted` or BDDS compatibility?',
        a: 'The access switch forwards `DHCPDISCOVER` containing Option 82 with `giaddr = 0.0.0.0`; both IOS-XE distribution relays and strict RFC 3046 DHCP servers like BlueCat/Infoblox discard the packet silently.',
        difficulty: 'Senior'
      },
      {
        q: 'How should engineers sequence **BlueCat Selective Deploy vs Full Deploy** during peak business hours?',
        a: 'Use **Selective / Dynamic Deploy** for single-zone DNS/host record updates so running daemons apply changes cleanly without resetting DHCP/BIND state; reserve **Full Deploy** on core DHCP clusters for scheduled maintenance windows.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Campus Option 82 Packet Audit & Dual-Peer DHCP Failover SVI Verification',
      objectives: ['Detect Option 82 `giaddr 0.0.0.0` relay drops with `tcpdump`.', 'Verify dual `ip helper-address` + `MCLT` failover sizing.'],
      steps: [
        'Inspect a simulated `tcpdump port 67` trace comparing non-trusted Option 82 drops vs valid `giaddr 10.120.0.1` relaying.',
        'Calculate maximum safe subnet utilization under `50/50` BlueCat DHCP Failover.'
      ]
    },
    references: [
      { label: 'BlueCat Failover Package Administration Guide (DHCP Failover, v26.3.1)', url: 'https://docs.bluecatnetworks.com/r/en-US/Failover-Package-Administration-Guide/26.3.1' },
      { label: 'BlueCat Address Manager Administration Guide (BDDS Deployment, v26.1.0)', url: 'https://docs.bluecatnetworks.com/r/en-US/Address-Manager-Administration-Guide/26.1.0' }
    ]
  });

  addTopic(catBlueCat, subBlueCat, {
    id: 'svc-bluecat-rest-v2-api-python-workflow',
    title: 'BlueCat BAM RESTful v2 API (`POST /api/v2/sessions`, `nextAvailableAddress`), OpenAPI Spec & Automation',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['BlueCat', 'REST v2 API', 'OpenAPI', 'Python', 'IPAM Automation', 'Swagger'],
    designBrief: 'Migrate brittle BlueCat v1 RPC/SOAP scripts onto the modern BAM RESTful v2 API (`9.5+` / `25.1+`), allocate atomic next-available IPs idempotently, and trigger clean selective deployments.',
    overview: 'Legacy BlueCat integrations struggled with stateful v1 SOAP/RPC endpoints (`/Services/REST/v1/...`), flat string properties (`name=value|`), and query-string tokens. Beginning in **Address Manager `v9.5.0`** (and standard in `v9.6+` / `v25.1+`), BlueCat shipped the modern **RESTful v2 API** complete with native OpenAPI (`https://<bam>/api/openapi.json`), Swagger UI (`/api/docs`), JSON payloads, bearer session tokens (`POST /api/v2/sessions`), atomic `/networks/{id}/nextAvailableAddress`, and built-in filtering (`filter=name:eq("...")`). Forgetting to pass the `Bearer` token, neglecting **idempotency checks** before calling `nextAvailableAddress`, or skipping the explicit **`deployments`** POST leaves automation half-finished!',
    keyConcepts: [
      {
        term: 'Session Authentication (`POST /api/v2/sessions`) & Token Lifetime',
        detail: 'Authenticate once via JSON `{ "username": "...", "password": "..." }` to `POST /api/v2/sessions`, receiving `{ "apiToken": "..." }` passed cleanly in `Authorization: Bearer <token>` (or `Basic` only if explicitly permitted); close cleanly with `DELETE /api/v2/sessions/current` so session pools do not exhaust BAM limits!'
      },
      {
        term: 'RESTful v2 Query Filtering & Built-In OpenAPI (`/api/docs`)',
        detail: 'Instead of pulling 50,000 IP objects client-side, v2 supports server-side RSQL-style filtering (`?filter=range:eq("10.20.30.0/24")&limit=50`) and exposes live **OpenAPI schema (`GET /api/openapi.json`)** for generating strongly typed Python clients.'
      },
      {
        term: 'Idempotent IP Reservation (`GET` Before `POST nextAvailableAddress`)',
        detail: 'A naive CI Terraform/Ansible retry calling `POST /api/v2/networks/{id}/nextAvailableAddress` twice leaks **two distinct IP addresses** for the same VM! Always query existing addresses by `macAddress` / `name` first (`GET /addresses?filter=name:eq(...)`), only reserving a fresh IP if absent.'
      },
      {
        term: 'Two-Step Commit: DB Mutation -> Selective `deployments` Trigger',
        detail: 'Adding a Host/Resource Record in v2 persists cleanly inside BAM’s database immediately—yet **does not become live DNS on BDDS** until your script triggers `POST /api/v2/deployments` (or waits for a scheduled incremental deploy job)!'
      }
    ],
    architectureDetails: [
      'Concurrency Safety on Automated IPAM Allocations: When 20 Terraform pipelines provision servers concurrently inside the same `/24`, atomic `nextAvailableAddress` inside BAM prevents duplicate IP assignment—unlike local static CSV files or unlocked lookups (`get_free_ip` followed by separate `assign_ip` race conditions)!',
      'Migrating Legacy v1 Integrations Cleanly: Audit existing Ansible/Python repos for `/Services/REST/v1/login` and `getEntityByName`; replace session auth, nested property strings (`comments=...`), and manual pagination loops incrementally with native `/api/v2/` JSON objects.',
      'Preconditions & Operational Risk Warning: Never grant `Admin` / global `FULL` API roles to CI service accounts—scope RBAC strictly to specific **IPv4 Blocks + DNS Views**, enforce TLS verification against enterprise CA (`verify=True`, never `verify=False` in production!), and always `DELETE /api/v2/sessions/current` in `try...finally` blocks.',
      'Deterministic Rollback: Wrap automated record creation in clean rollback handlers (`DELETE /api/v2/resourceRecords/{id}` + `DELETE /api/v2/addresses/{id}` if server provisioning fails mid-pipeline) and never trigger blanket Full Deployments inside tight per-host CI loops.'
    ],
    cliConfigs: [
      {
        title: 'BlueCat RESTful v2 API Session, Query & Idempotent Allocation Flow (`curl` Synthetic Example)',
        platform: 'BlueCat Address Manager v9.5+ / v25.1+ (`/api/v2/`)',
        code: `# 1. Authenticate and extract short-lived Bearer apiToken (credentials via env vars only!):
TOKEN=$(curl -s -X POST "https://bam.corp.example/api/v2/sessions" \
  -H "Content-Type: application/json" \
  -d '{"username":"svc-netops","password":"<ENV_SECRET>"}' | jq -r '.apiToken')

# 2. Idempotency check — look up existing network & host record BEFORE allocating new IP:
NET_ID=$(curl -s "https://bam.corp.example/api/v2/networks?filter=range:eq('10.20.30.0/24')" \
  -H "Authorization: Bearer $TOKEN" | jq -r '.data[0].id')

# 3. Atomic Next-Available IPv4 allocation inside network {NET_ID}:
curl -s -X POST "https://bam.corp.example/api/v2/networks/\${NET_ID}/nextAvailableAddresses" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"count":1}'

# 4. Trigger Selective Deployment to BDDS DNS/DHCP plane & close session cleanly:
curl -s -X DELETE "https://bam.corp.example/api/v2/sessions/current" -H "Authorization: Bearer $TOKEN"`
      },
      {
        title: 'Inspect Live BAM OpenAPI Specification & Test Filtering (Read-Only)',
        platform: 'OpenAPI Introspection (`curl` + `jq`)',
        code: `# Fetch BAM's authoritative OpenAPI schema directly from appliance:
curl -s "https://bam.corp.example/api/openapi.json" | jq '.info.version, (.paths | keys | length)'`
      }
    ],
    expected: 'Simulated evidence: `POST /api/v2/sessions` returns a Bearer `apiToken`, `networks?filter=...` isolates `NET_ID` without scanning the whole enterprise IPAM tree, `nextAvailableAddresses` reserves a collision-free IP atomically, and `DELETE /api/v2/sessions/current` frees the API session cleanly.',
    comparisonTable: {
      title: 'BlueCat BAM Legacy v1 API vs Modern RESTful v2 API',
      headers: ['Dimension', 'Legacy v1 API (`/Services/REST/v1/`)', 'Modern v2 API (`/api/v2/`)', 'Engineering Benefit'],
      rows: [
        ['**Authentication**', 'RPC token in query/header string (`BAMAuthToken`)', 'JSON `POST /api/v2/sessions` -> `Bearer` token', 'Standard OAuth-style Bearer handling + clean cleanup'],
        ['**Payload Format**', 'Pipe-delimited key-value strings (`prop=val|`)', 'Strongly typed **JSON + OpenAPI** (`/api/docs`)', 'Eliminates brittle string splitting & escaping bugs'],
        ['**Filtering & Scale**', 'Manual multi-step `getEntities` loops', 'Server-side `?filter=` + pagination (`limit`/`offset`)', 'Cuts script runtime & BAM DB load dramatically']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Ansible/Terraform provisioning throws `HTTP 401` / `Max Concurrent API Sessions Reached` intermittently under CI bursts',
        causes: [
          'Scripts called `POST /api/v2/sessions` repeatedly without calling `DELETE /api/v2/sessions/current` in `finally`, exhausting BAM session slots until idle timeouts purge them.'
        ],
        resolution: [
          'Refactor Python context managers (`with BlueCatSession(...) as s:`) to guarantee `DELETE /api/v2/sessions/current` on every exit path, success or exception.'
        ]
      },
      {
        symptom: 'Retried Terraform `apply` created duplicate IPs (`10.20.30.15` and `10.20.30.16`) for the exact same Kubernetes node',
        causes: [
          'Pipeline called `nextAvailableAddresses` unconditionally on retry instead of performing a `GET` lookup by hostname/MAC first.'
        ],
        resolution: [
          'Enforce `GET` lookup idempotency (`filter=name:eq(...)`) prior to `POST nextAvailableAddresses`, and store allocated state persistently inside Terraform state.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why does calling **`nextAvailableAddresses`** atomically inside BAM API v2 prevent race conditions during parallel VM provisioning?',
        a: 'BAM serializes and locks the allocation inside its transactional PostgreSQL database, guaranteeing two concurrent threads requesting the next IP in `10.20.30.0/24` receive distinct sequential addresses—avoiding the classic `read-free -> reserve` race condition.',
        difficulty: 'Principal'
      },
      {
        q: 'What are the two silent operational bugs seen most often in new BlueCat REST v2 Python scripts?',
        a: '(1) Leaking API session slots by forgetting `DELETE /api/v2/sessions/current` inside `finally`, and (2) skipping the explicit deployment step (`deployments`), leaving newly added DNS records sitting in BAM UI without reaching BDDS resolvers.',
        difficulty: 'Senior'
      },
      {
        q: 'How do you make a BlueCat IP allocation script safely **idempotent** across CI/CD retries?',
        a: 'Perform a `GET` query filtered by hostname/MAC or resource record before issuing `POST nextAvailableAddresses`; if an active reservation already matches, return that existing IP instead of burning a second address.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Idempotent BlueCat v2 IPAM Session Wrapper & OpenAPI Audit',
      objectives: ['Implement safe Bearer session teardown (`DELETE /sessions/current`).', 'Verify `/api/openapi.json` paths and `filter=` query syntax before deployment.'],
      steps: [
        'Write a Python context-manager skeleton authenticating to `/api/v2/sessions` and guaranteeing session cleanup on error.',
        'Trace the exact 4-step workflow: `Auth -> GET Idempotency Check -> POST nextAvailableAddresses -> Selective Deploy -> Logout`.'
      ]
    },
    references: [
      { label: 'BlueCat Address Manager RESTful v2 API Guide (v26.1.0)', url: 'https://docs.bluecatnetworks.com/r/en-US/Address-Manager-RESTful-v2-API-Guide/26.1.0' },
      { label: 'BlueCat Integrity REST v2 OpenAPI Reference', url: 'https://github.com/bluecatlabs' }
    ]
  });

  addTopic(catBlueCat, subBlueCat, {
    id: 'svc-ddi-infoblox-bluecat-ad-migration',
    title: 'Enterprise DDI Architecture Comparison & Migration: Infoblox NIOS vs BlueCat Integrity vs AD DNS',
    level: 'Principal',
    studyTime: '3h',
    reviewDate: '2026-12-18',
    tags: ['DDI', 'Infoblox', 'BlueCat', 'Active Directory DNS', 'Migration', 'Anycast'],
    designBrief: 'Compare Infoblox NIOS Grid, BlueCat BAM/BDDS, and Microsoft AD-Integrated DNS accurately without false equivalence, and execute zero-downtime DDI migrations.',
    overview: 'Large enterprises rarely replace DDI overnight—they inherit **Microsoft Active Directory-Integrated DNS (`AD DNS`)**, **Infoblox NIOS Grids**, or **BlueCat Integrity (`BAM/BDDS`)** across acquisitions. Treating these platforms as interchangeable copies leads to severe AD authentication breakages (`_msdcs` SRV disappearance!), stale dynamic PTR records, or IPAM split-brain! Choosing between **NIOS** (tight Grid real-time DB + BGP Anycast RHI built-in), **BlueCat** (clean Control/Data isolation + PostgreSQL REST v2), and keeping **`_msdcs`/AD zones delegated cleanly on Domain Controllers** determines DNS uptime across every campus and cloud VPC.',
    keyConcepts: [
      {
        term: 'State Sync Model: Infoblox Grid DB vs BlueCat BAM->Deploy vs AD Multimaster',
        detail: '**Infoblox NIOS** maintains one continuous replicated Grid Database (`real-time member propagation`). **BlueCat** isolates the authoritative DB inside **BAM** and pushes compiled BIND/DHCP configs to **BDDS** via Deployments. **AD DNS** stores zone data inside Active Directory partitions with multimaster DC replication—optimized for Windows dynamic Kerberos updates (`GSS-TSIG`), weak on IPAM/Linux automation/BGP Anycast!'
      },
      {
        term: 'Active Directory `_msdcs` Delegation Boundary (Never Break DCs!)',
        detail: 'Enterprise best practice keeps Domain Controllers authoritative ONLY for AD-specific sub-zones (**`_msdcs.<forest>`**, `_sites`, `_tcp`, `_udp`)—while DDI (`Infoblox` or `BlueCat`) owns the parent corporate namespace and recursive Anycast VIPs, forwarding AD sub-zones down to local DCs!'
      },
      {
        term: 'Pre-Migration DHCP Lease Reconciliation & Parallel Dual-Stack Cutover',
        detail: 'Migrating DHCP scopes (`AD DHCP -> Infoblox/BlueCat`) without **importing active lease tables** causes the new DDI server to assign already-in-use IPs (**massive duplicate-IP ARP storms across campuses!**). Lower lease times (`8d -> 2h`) 10 days pre-cutover, import active leases cleanly, and migrate SVI `ip helper-address` building by building!'
      },
      {
        term: 'TTL Lowering & Serial Synchronization Pre-Cutover',
        detail: 'Drop authoritative zone `TTL` (`3600s -> 60s–300s`) and DHCP `lease time` (`7d -> 4h`) days **ahead** of any DDI platform cutover so client/resolver caches turn over rapidly during the maintenance window.'
      }
    ],
    architectureDetails: [
      'Why Migrating Every Zone into AD DNS Is an Anti-Pattern at Senior Scale: AD DNS lacks native BGP Anycast, automated RPZ threat feeds, multi-cloud IPAM conflict tracking, and full WAPI/RESTv2 orchestration—while running external/DMZ zones on DCs violates network-vs-identity blast-radius separation.',
      'Infoblox-to-BlueCat (or Reverse) IPAM Export Hygiene: Never export raw CSVs blindly; validate overlapping RFC 1918 acquisitions across subsidiaries using VRF/Network Views BEFORE importing into the target DDI!',
      'Preconditions & Operational Risk Warning: Never point campus clients straight at new DDI Anycast IPs or change NS delegations before verifying **100% recursive resolution of `_msdcs.<corp>`**, internal cloud private DNS forwarders (`169.254.169.253` / Azure `168.63.129.16`), and reverse PTR zones! Always freeze dynamic AD DNS updates cleanly or transfer lease CSVs right at switchover.',
      'Deterministic Rollback: Keep old authoritative DNS servers online and synchronized (`read-only`/shadow) for 7 days post-cutover, and migrate campus SVIs using reversible `ip helper-address` swaps (with shortened 2-hour leases) so reverting one problem VLAN restores service within minutes.'
    ],
    cliConfigs: [
      {
        title: 'Pre-Cutover DNS & AD `_msdcs` Parity Verification Across Old vs New DDI VIPs (Read-Only)',
        platform: 'Cross-Platform DDI Validation Commands (Linux/macOS)',
        code: `# 1. Verify Old DDI vs New DDI return identical A, NS, MX and _msdcs SRV records:
for rec in "corp.example SOA" "_ldap._tcp.dc._msdcs.corp.example SRV" "erp.corp.example A"; do
  set -- $rec
  echo "=== $1 ($2) ==="
  diff <(dig @10.10.53.10 "$1" "$2" +short | sort) <(dig @10.10.53.20 "$1" "$2" +short | sort)
done

# 2. Verify Reverse PTR & Cloud Private Resolver forwarding before switching campus DNS VIPs:
dig @10.10.53.20 -x 10.20.30.40 +short
dig @10.10.53.20 internal-db.privatelink.database.windows.net +short`
      },
      {
        title: 'Staged Campus Cutover Checklist: Lower DHCP Lease + SVI Helper Switchover (IOS-XE)',
        platform: 'Cisco IOS-XE Core Switch SVI Cutover Pattern',
        code: `# Wave N Campus VLAN Cutover (execute only after active DHCP lease import!):
interface Vlan140
 no ip helper-address 10.10.67.50   ! Old AD/Legacy DHCP
 ip helper-address 10.10.67.11      ! New DDI Peer 1
 ip helper-address 10.10.67.12      ! New DDI Peer 2`
      }
    ],
    expected: 'Simulated evidence: `diff <(dig @old ...) <(dig @new ...)` produces zero unexpected discrepancies across `SOA`, `SRV _msdcs`, `A`, and `PTR` records; Wave-by-Wave campus DHCP migration finishes with zero `IP Address Conflict` syslog events.',
    comparisonTable: {
      title: 'Enterprise DDI Platforms Compared Honestly',
      headers: ['Dimension', 'Infoblox NIOS Grid', 'BlueCat Integrity (`BAM`+`BDDS`)', 'Microsoft AD-Integrated DNS/DHCP'],
      rows: [
        ['**DB / Sync Model**', 'Distributed Grid Master + continuous Member DB sync', 'Centralized **`BAM`** PostgreSQL + staged **`Deploy`** to **`BDDS`**', 'AD multi-master replication (`NTDS.dit`)'],
        ['**BGP Anycast**', '**Native RHI (FRR/Quagga)** built into NIOS members', '**Native BGP/OSPF Anycast** supported on BDDS', 'Requires external L4/LB or third-party scripts (fragile)'],
        ['**API & Automation**', '**WAPI** (`_paging`, REST/JSON, Terraform provider)', '**RESTful v2 API** (`v9.5+`, OpenAPI, Bearer tokens)', 'PowerShell `DnsServer`/`DhcpServer` (Windows/WinRM coupled)'],
        ['**Sweet Spot**', 'Turnkey HA + Threat Insight + deep NetOps ecosystem', 'Strict DB/Data isolation + clean JSON v2 + multi-VRF IPAM', 'Strictly internal AD **`_msdcs`** / Kerberos GSS-TSIG sub-zones']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Windows laptops fail to join domain or hang for 3 minutes on login immediately after cutting campus DNS VIPs over to Infoblox/BlueCat',
        causes: [
          'The new DDI forwarders lacked delegation/conditional forwarding for **`_msdcs.<forest>`** (or blocked dynamic SRV discovery toward DCs), breaking Domain Controller Locator (`NlGetDcName`).'
        ],
        resolution: [
          'Validate `dig @<new_ddi> _ldap._tcp.dc._msdcs.corp.example SRV` returns all regional Domain Controllers with `NOERROR` before moving a single user VLAN.'
        ]
      },
      {
        symptom: 'Massive `Duplicate IP detected` warnings erupt across a branch subnet 20 minutes after switching `ip helper-address` to new DDI',
        causes: [
          'DHCP leases were NOT imported from the old DHCP server before activating the scope on the new DDI, causing it to offer `.10`–`.50` to newly booting PCs while active desktops still held those IPs!'
        ],
        resolution: [
          'Ping-probe (`DHCP Conflict Detection`) is NOT enough on silent/firewalled hosts—always export and import active lease tables (`MAC -> IP -> Expiry`) cleanly during the short-lease cutover window!'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Why must you lower DHCP lease times (e.g., `8 days -> 2 hours`) days BEFORE migrating DHCP from AD/Legacy to Infoblox or BlueCat—AND still import active leases?',
        a: 'Lowering lease times days ahead ensures existing clients renew quickly on the new DDI after switchover so manual rollback/rebalance takes hours instead of a week—while importing active MAC-to-IP leases prevents the new server from reassigning still-active IPs to new clients (which ICMP conflict checks miss on host-firewalled endpoints).',
        difficulty: 'Principal'
      },
      {
        q: 'Why is delegating **`_msdcs.<corp>`** to Domain Controllers while keeping DDI (`Infoblox`/`BlueCat`) authoritative for general corporate DNS considered the gold-standard enterprise pattern?',
        a: 'Domain Controllers retain seamless `GSS-TSIG` secure dynamic SRV registration required by Active Directory, while enterprise DDI delivers Anycast resilience, RPZ security, cloud conditional forwarding, and strict IPAM separation without exposing DCs as general network resolvers.',
        difficulty: 'Principal'
      },
      {
        q: 'How do you prove zero DNS drift prior to swinging campus DHCP Option 006 DNS servers to a brand-new DDI cluster?',
        a: 'Run automated `dig` parity diffs (`SOA`, `NS`, `MX`, `A`, `PTR`, `_msdcs` `SRV`, and Azure/AWS private-link conditional forwarders) side-by-side against old and new DDI VIPs using reduced `60s`–`300s` TTLs prior to cutover.',
        difficulty: 'Senior'
      }
    ],
    labExercise: {
      title: 'Lab: Pre-Cutover Automated `dig` Parity Script & Safe DHCP Cutover Runbook',
      objectives: ['Automate record-by-record validation between legacy DDI and target Anycast DDI.', 'Sequence TTL lowering, active lease export, and reversible VLAN helper swaps.'],
      steps: [
        'Write a shell/Python `dig` diff verification matrix covering `_msdcs` SRV, PTR, and cloud Private Link conditional forwarders.',
        'Build a timed 7-day pre-cutover -> cutover -> post-cutover verification timeline with clear rollback gates.'
      ]
    },
    references: [
      { label: 'Infoblox NIOS 9.0 — Managing Microsoft DNS Services', url: 'https://docs.infoblox.com/space/nios90/280401233/Managing+Microsoft+DNS+Services' },
      { label: 'BlueCat Address Manager Administration Guide (v26.1.0)', url: 'https://docs.bluecatnetworks.com/r/en-US/Address-Manager-Administration-Guide/26.1.0' }
    ]
  });
})();
