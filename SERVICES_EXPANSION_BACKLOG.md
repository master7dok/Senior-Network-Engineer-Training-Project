# Enterprise Services & Security Expansion Backlog (`SERVICES_EXPANSION_BACKLOG.md`)

- **Checkpoint Date:** 2026-12-18 (Batch 4.5 Correction & Verification Release)
- **Purpose:** Correct the earlier premature `"100% completed"` completion framing for the Enterprise Services & Security track (`services`), transparently distinguishing **completed Batch 4 work (`108` topics)** from the **remaining multi-batch Services curriculum (~`105` substantive engineering topics across the ~`173`-topic multi-batch expansion target above the original `40` incident-lab baseline)**.

---

## 1. Honest Completion Status Summary

| Category / Metric | Count | Status |
|---|---:|---|
| Legacy Services Incident Labs (`practice-*`) | **40** | Implemented (`MISSING_DESIGN_BRIEF` / baseline depth in 40 topics; requires Batch 5+ architecture enrichment where high-value) |
| Foundation Services Architecture Topics (pre-Batch 4) | **8** | Implemented (`svc-f5-ltm-fullproxy-snat`, `svc-f5-gtm-dns-gslb-failover`, `svc-f5-irules-ssl-offload`, `svc-checkpoint-r82-clusterxl`, `svc-checkpoint-maestro-vsx`, `svc-zscaler-zia-gre-ipsec`, `svc-zscaler-zpa-appconnector`, `svc-infoblox-nios-grid-dnssec`) |
| **Batch 4 Newly Built Engineering Topics** | **60** | Implemented & Batch 4.5 Audited (`8` F5 + `8` Check Point + `8` Zscaler + `8` Infoblox + `5` Cloudflare + `3` Akamai + `4` Netskope + `4` BlueCat + `8` PKI + `4` E2E Scenarios A–D) |
| **Current Total in `services` Domain** | **108** | **Implemented Checkpoint** (Batch 4 checkpoint; NOT 100% of long-term ~213-topic / ~173-expansion target) |
| **Remaining Multi-Batch Services Backlog** | **~105** | **Planned Backlog** across future Batch 5+ / Batch 6 cycles (zero filler allowed) |
| Physical Hardware & Locked Portal Verification | **Deferred** | Arista WAF `406`, Akamai Auth Login `302`, `my.f5.com` Aura SPA shells, and `0` live appliance executions remain `Requires verification` / `Simulated` |

> [!IMPORTANT]
> Only **60** new architectural topics + **4** E2E scenarios were completed in Batch 4 atop the **48** existing Services topics (`108` total). Treating the ~`173`-topic multi-vendor Enterprise Security, ADC, SSE, DDI, CDN, and PKI master vision as 100% complete would overstate remaining gaps. Below is the structured backlog of what remains to be built or upgraded across future releases.

---

## 2. Detailed Remaining Services Curriculum Backlog (~105 Planned Topics)

### Track A — F5 BIG-IP ADC, AWAF, APM & Platform Engineering (+12 Remaining Topics)
- *Current:* 11 engineering (`f5-bigip-ltm-dns` + `f5-enterprise-engineering`) + 11 practice (`ltm-*`, `f5-*`) = 22.
- *Remaining Backlog (~12):*
  1. `svc-f5-viprion-velos-tenants`: F5 VIPRION vCMP vs VELOS F5OS-C/F5OS-A tenant isolation & DAG blade striping.
  2. `svc-f5-gtm-dns-topology-edns0`: BIG-IP DNS (GTM) Topology LBs, EDNS0 Client Subnet, LDNS probes & wide-IP iRules.
  3. `svc-f5-asm-graphql-api-openapi`: BIG-IP Advanced WAF OpenAPI/GraphQL schema enforcement & JSON/JWT validation.
  4. `svc-f5-apm-per-request-oidc-fido2`: BIG-IP APM Per-Request Policies, OIDC Resource Server, FIDO2/WebAuthn & VDI access.
  5. `svc-f5-ssl-orchestrator-sslo`: F5 SSL Orchestrator (SSLO) inline L2/L3/HTTP service chains to NGFW + NDR inspection tools.
  6. `svc-f5-cgnat-pem-lsn-pools`: F5 BIG-IP CGNAT / LSN Deterministic NAT, hairpinning & PCP/ALG sizing.
  7. `svc-f5-ltm-irules-lx-dataplane`: High-performance iRules LX (Node.js sideband) vs native Tcl table memory leaks & CPU watchdog mitigation.
  8. `svc-f5-vcmp-upgrade-live-drain`: BIG-IP vCMP Host + Guest synchronized live upgrades, UCS vs SCF migrations & AVR retention.
  9. `svc-f5-telemetry-streaming-ts`: F5 Telemetry Streaming (TS) to Splunk/Prometheus/OpenTelemetry without impacting TMM management cycles.
  10. `svc-f5-routing-bgp-bfd-tmrouted`: TMOS ZebOS dynamic routing (`imish`), BGP ECMP route injection (`RHI`), and BFD with upstream Nexus/Arista spines.
  11. `svc-f5-nginx-plus-ingress-k8s`: F5 NGINX Ingress / Gateway Fabric integration alongside BIG-IP CIS (Container Ingress Services) BGP/AS3 modes.
  12. `svc-f5-dos-network-hsb-syncookie`: Hardware SYN cookies, AFM Network Firewall DoS vectors & `tmctl` drop-cause attribution.

### Track B — Check Point R82 / Quantum / CloudGuard / Harmony (+14 Remaining Topics)
- *Current:* 10 engineering + 10 practice (`cp-*`) = 20.
- *Remaining Backlog (~14):*
  1. `svc-cp-mds-cma-global-policies`: Check Point Multi-Domain Security Management (MDS/MDSM), Global Domains & CMA database migrations.
  2. `svc-cp-elasticxl-vsx-nextgen`: Check Point ElasticXL vs Legacy ClusterXL & VSNext container virtualization on R82.
  3. `svc-cp-clusterxl-ccp-pnotes`: ClusterXL CCP (Broadcast vs Multicast vs Unicast), `cphaprob` critical device pnotes & split-brain election races.
  4. `svc-cp-threat-extraction-emulation`: Threat Emulation (SandBlast), Threat Extraction, Anti-Bot/Anti-Virus blade RAM budgets & bypasses.
  5. `svc-cp-cloudguard-azure-aws-cgns`: Check Point CloudGuard Network Security with AWS GWLB (Geneve) & Azure vWAN NVA autoscaling.
  6. `svc-cp-harmony-connect-sase`: Harmony SASE (Perimeter 81) mesh/branch IPsec tunnels vs R82 on-prem gateway interoperability.
  7. `svc-cp-iot-protect-segmentation`: IoT Protect discovery integration (ISE/ClearPass/Medigate) & automated IoT policy layer generation.
  8. `svc-cp-uppak-https-offload`: R82 UPPAK (User-Mode) acceleration vs kernel SecureXL, TLS 1.3 cipher downgrades & SNI probe edge cases.
  9. `svc-cp-dscp-qos-sdwan-steering`: Check Point R82 Quantum SD-WAN link quality probing, application steering & SaaS direct breakout.
  10. `svc-cp-mgmt-api-terraform-gitops`: Check Point Terraform provider & Ansible `check_point.mgmt` atomic session publish/discard pipelines.
  11. `svc-cp-audit-compliance-smartevent`: SmartEvent Log Server sizing, indexer shard health & syslog/CEF SIEM offload without management stalls.
  12. `svc-cp-bgp-vti-ospf-ecmp-clusterxl`: Routed ClusterXL (`routed` Daemon) OSPF graceful restart + VTI IPsec ECMP failover timing.
  13. `svc-cp-legacy-upgrade-cpu-se-migrate`: R80.40/R81.10 -> R82 Advanced Upgrade (`migrate_server export` -> Clean Install -> `import`) & MDS cutover rollback.
  14. `svc-cp-forensics-fw-ctl-zdebug-lab`: Deep `fw ctl zdebug` buffer sizing, `fw monitor -F` asymmetric NAT filters & `sim_pkt` capture triage.

### Track C — Zscaler ZIA, ZPA, ZDX, ZTW & Branch Appliances (+10 Remaining Topics)
- *Current:* 10 engineering + 9 practice (`zpa-*`, `zia-*`) = 19.
- *Remaining Backlog (~10):*
  1. `svc-zscaler-nss-nanolog-siem`: NSS Cloud vs On-Prem OVA architecture, TLS feed buffering & DLP incident log recovery.
  2. `svc-zscaler-zia-browser-isolation`: Cloud Browser Isolation (CBI) pixel-streaming latency, clipboard DLP policies & ZPA app isolation.
  3. `svc-zscaler-zpa-app-segments-wildcard`: ZPA wildcard `*.corp.internal` overlapping segments, double-encryption pitfalls & PRA (Privileged Remote Access).
  4. `svc-zscaler-workload-comms-microseg`: Zscaler Zero Trust Workload Segmentation & Cloud Connector in AWS/Azure transit hubs.
  5. `svc-zscaler-deception-decoy-feeds`: Zscaler Deception active AD/network decoys and automated ZIA/ZPA risk-score quarantine triggers.
  6. `svc-zscaler-firewall-ips-dns-ctrl`: ZIA Cloud Firewall stateful rules, Cloud IPS signatures & DNS tunneling control exceptions.
  7. `svc-zscaler-ztna-vdi-citrix-avd`: ZCC over Citrix Virtual Apps / Azure Virtual Desktop (AVD) multi-session user context separation.
  8. `svc-zscaler-dedicated-ip-egress`: ZIA Source IP Anchoring (SIPA) into ZPA / Dedicated Cloud Proxy IPs for SaaS IP allowlisting.
  9. `svc-zscaler-pac-wpad-cve-hardening`: Eliminating legacy WPAD DNS/DHCP poisoning, split-DNS loopback traps & explicit proxy fallback timeouts.
  10. `svc-zscaler-terraform-zia-zpa-provider`: Zscaler `zpa` & `zia` Terraform providers for drift-free App Segment, Server Group, and URL category GitOps.

### Track D — Netskope, SSE/CASB & Prisma/Multi-SSE (+10 Remaining Topics)
- *Current:* 4 engineering topics (`netskope-*`).
- *Remaining Backlog (~10):*
  1. `svc-netskope-api-enabled-protection`: Out-of-band API introspection (M365, Google Workspace, Slack, Salesforce) OAuth token rate limits & quarantine.
  2. `svc-netskope-rbi-sspm-csmp`: Netskope Remote Browser Isolation & SaaS Security Posture Management (SSPM) drift remediation.
  3. `svc-netskope-dlp-edm-idm-fingerprinting`: Exact Data Match (EDM) & Indexed Document Match (IDM) hashing workflows + false-positive tuning.
  4. `svc-netskope-npa-publisher-ha-aws-azure`: NPA Publisher multi-AZ AWS/Azure placement, DNS SRV split-resolution & UDP real-time traffic caveats.
  5. `svc-netskope-cloud-firewall-sdwan`: Netskope Borderless SD-WAN IPSec onboarding from Palo Alto / Aruba / Cisco ISR branches.
  6. `svc-prisma-access-architecture`: Palo Alto Prisma Access Service Connections, Mobile Users GlobalProtect cloud vs RN (Remote Networks) BGP ECMP.
  7. `svc-prisma-access-strata-cloud-ops`: Strata Cloud Manager ADEM digital experience monitoring & Panorama-managed vs Cloud-managed Prisma migration.
  8. `svc-sse-cloudflare-zero-trust-compare`: Architectural parity comparison: Netskope NewEdge vs Zscaler ZIA/ZPA vs Cloudflare One vs Prisma Access.
  9. `svc-sse-cert-pinning-catalog`: Enterprise strategy for mobile/IDE/CLI certificate-pinned apps (`npm`, `pip`, `git`, macOS/Windows MDM payloads).
  10. `svc-sse-multi-region-failopen`: Inline SSE failover patterns (fail-open direct vs regional POP backup) for banking/manufacturing SLA plants.

### Track E — Infoblox NIOS / Universal DDI & BlueCat Integrity (+12 Remaining Topics)
- *Current:* 9 Infoblox engineering + 10 Infoblox practice (`nios-*`, `ddi-*`) + 4 BlueCat = 23.
- *Remaining Backlog (~12):*
  1. `svc-infoblox-threat-insight-dga`: NIOS Threat Insight DNS exfiltration / DGA detection vs false-positive SaaS telemetry exceptions.
  2. `svc-infoblox-discovery-netmri`: Infoblox Network Insight / NetMRI switch/port/MAC reconciliation & rogue device IPAM tagging.
  3. `svc-infoblox-cdc-reporting-splunk`: NIOS Reporting Server vs External Splunk/Elastic via Cloud Data Connector (CDC) & disk sizing.
  4. `svc-infoblox-ddi-cloud-discovery`: vDiscovery AWS/Azure/GCP VPC IPAM sync, conflicting RFC1918 Space/Network Views & Route53 sync.
  5. `svc-infoblox-nios-upgrade-grid-sequence`: Multi-member NIOS upgrade sequencing (`Grid Master -> Candidates -> Reporting -> Members -> DHCP Failover delay`).
  6. `svc-infoblox-dhcp-option43-ztp-pxe`: Complex DHCP Option 43/60/66/150 vendor-class conditional matching for Catalyst 9K PnP, Aruba APs & PXE.
  7. `svc-bluecat-micetro-overlay-ddi`: BlueCat Micetro (Men&Mice) multi-cloud DDI overlay spanning AD DNS, BIND, Route53 & NIOS.
  8. `svc-bluecat-edge-dns-security`: BlueCat DNS Edge service point placement, namespace policies & encrypted DoH/DoT visibility.
  9. `svc-bluecat-bam-migration-backup`: BlueCat BAM PostgreSQL upgrade, `xHA` split-brain recovery & BDDS selective deployment recovery.
  10. `svc-ddi-ipv6-dhcpv6-pd-ula-gua`: Enterprise IPv6 IPAM governance, SLAAC vs stateful DHCPv6 DUID stability & DNS64/NAT64 dual-stack transition.
  11. `svc-ddi-bind-named-hardening`: BIND 9 underlying `named` tuning inside appliances (recursive views, `rate-limit`, `max-cache-size`, EDNS buffer `1232`).
  12. `svc-ddi-gitops-terraform-pipeline`: End-to-end Terraform Infoblox/BlueCat PR validation (reverse PTR sync, CIDR overlap gate, SOA audit).

### Track F — Cloudflare Edge, Akamai CDN/WAAP & Enterprise PKI / Email Auth (+19 Remaining Topics)
- *Current:* 5 Cloudflare + 3 Akamai + 8 PKI = 16.
- *Remaining Backlog (~19):*
  1. `svc-cf-spectrum-l4-tcp-udp-proxy`: Cloudflare Spectrum arbitrary TCP/UDP proxying, Proxy Protocol v2 & non-HTTP legacy app onboarding.
  2. `svc-cf-magic-transit-bgp-anycast`: Cloudflare Magic Transit L3 DDoS scrubbing, BGP route advertisements (`>= /24`) & GRE return paths.
  3. `svc-cf-warp-device-posture-dex`: WARP Client Posture checks (CrowdStrike/SentinelOne/Intune) + Cloudflare DEX synthetic monitoring.
  4. `svc-cf-bot-management-turnstile`: Bot Management JA3/JA4 TLS fingerprinting nuances vs legitimate mobile/API clients.
  5. `svc-akamai-eaa-ztna-connectors`: Akamai Enterprise Application Access (EAA) IdP-proxy Zero Trust replacement for legacy client VPNs.
  6. `svc-akamai-guardicore-segmentation`: Akamai Guardicore agent-based micro-segmentation & ring-fencing legacy Windows/Linux servers.
  7. `svc-akamai-edgeworkers-failover-logic`: EdgeWorkers serverless header/Geo routing & EdgeKV stale-while-revalidate outage survival.
  8. `svc-pki-hsm-fips-140-3-cnk`: AD CS / EJBCA integration with Network HSMs (Luna/Entrust nShield), FIPS 140-3 CNG key storage providers & quorum backup.
  9. `svc-pki-spiffe-spire-workload-mtls`: SPIFFE/SPIRE zero-secret short-lived X.509 SVID workload identity in Kubernetes & Envoy/Cilium mTLS.
  10. `svc-pki-vault-pki-dynamic-certs`: HashiCorp Vault Enterprise PKI Engine intermediate CA chaining, role constraints & ACME/Kubernetes cert-manager.
  11. `svc-pki-acme-ari-renewal-automation`: RFC 9773 ACME Renewal Information (ARI) automated revocation-aware renewal & 47-day/10-day DCV stress readiness.
  12. `svc-pki-code-signing-ev-timestamp`: Code signing HSM/cloud token requirements (`CA/B Forum` private-key protection), RFC 3161 TSA & binary verification.
  13. `svc-pki-smime-email-auth-dmarc-dane`: S/MIME certificates alongside SPF/DKIM/DMARC, MTA-STS, TLS-RPT & DNSSEC-pinned DANE for SMTP edges.
  14. `svc-pki-pq-hybrid-mldsa-tls13`: Post-Quantum Cryptography (PQC) hybrid key exchange (`X25519MLKEM768`) & ML-DSA cert sizing impacts on MTU/fragmentation.
  15. `svc-tls13-encrypted-client-hello-ech`: TLS 1.3 ECH (Encrypted Client Hello) impacts on enterprise SNI/L7 firewalls & DNS HTTPS RR dependencies.
  16. `svc-saml-oidc-oauth2-netops-sso`: Troubleshooting enterprise SSO (`SAML 2.0`, `OIDC`, `OAuth 2.0`) across network management GUIs, ISE, ClearPass & VPNs.
  17. `svc-ntlm-kerberos-spn-ldap-s-upgrade`: Securing AD auth for network infrastructure (LDAPS Channel Binding `KB4520412`, Kerberos RC4 deprecation & NTLM phaseout).
  18. `svc-ndr-zeek-suricata-span-tap`: Network Detection & Response (Zeek/Suricata) optical TAP vs ERSPAN placement & encrypted TLS JA4 metadata analytics.
  19. `svc-legacy-practice-40-enrichment`: Architectural deep-dive upgrades (`designBrief`, explicit rollback & versioned CLI verification notes) across the initial `40` `practice-*` topics where needed (without altering IDs or routes).

### Track G — Cross-Vendor End-to-End Scenarios, Security Ops & Cisco Firepower Parity (+28 Remaining Topics)
- *Remaining Backlog (~28):*
  1. `svc-e2e-flow-e-sase-hybrid-multi-cloud` .. `H` (4 additional multi-vendor packet flows: Azure vWAN -> Check Point CloudGuard -> AKS; Zscaler ZPA + Private DNS -> AWS GWLB; Multi-Region Cloudflare Magic WAN -> F5 GTM/LTM -> K8s; Cross-Continental Campus 802.1X EAP-TLS -> Catalyst Center/ISE -> PAN-OS HA -> SD-WAN).
  2. Cisco Secure Firewall (FTD) & FMC parity deep dives (6 topics covering Snort 3 inspection, FlexConfig, FTD HA/Cluster, Lina vs Snort datapath trace `system support trace`, VPN & FMC REST automation beyond existing 3 practice items).
  3. Imperva / AWS WAF / Azure Front Door WAF comparison & false-positive tuning playbooks (4 topics).
  4. RADIUS / RadSec (`RFC 6614`) / TACACS+ (`RFC 8907` / TLS draft) security hardening & accounting loss forensics (4 topics).
  5. Anycast DNS L3/BGP DDoS resilience, RRL (Response Rate Limiting), NXDOMAIN water-torture defense & Root-Hint/DNS Flag Day hygiene (4 topics).
  6. Multivendor DDoS Scrubbing & FlowSpec (`RFC 8955/8956`) incident containment (3 topics).
  7. Enterprise Change Management & Disaster Recovery War-Game Tabletops (3 topics covering Root/Sub-CA compromise, BGP RPKI invalid outage & Global AD/DNS outage).

---

## 3. Prioritized Execution Waves (Post-Release Guidance)
1. **Batch 5 Priority (Cisco Mastery first per user directive):** Execute `CISCO_EXPERT_BACKLOG.md` before returning to Services.
2. **Batch 6 Services Wave 1:** Complete Track A (F5 AWAF/APM/VIPRION/SSLO), Track B (Check Point MDS/ElasticXL/CloudGuard), and Track E (Infoblox/BlueCat lifecycle & GitOps).
3. **Batch 7 Services Wave 2:** Complete Track C/D (Zscaler NSS/workload, Prisma Access, Netskope API/EDM), Track F (HSM PKI, SPIFFE, ACME ARI, PQC hybrid TLS, ECH), and Track G (E2E Flows E–H + FTD/FMC parity).
