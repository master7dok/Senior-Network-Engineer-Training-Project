# Source Verification Registry (`SOURCE_VERIFICATION.md`)

**Verification Date:** 2026-12-17  
**Verification Policy:** No HTTP-only assumption. Live HTTP checks paired with official vendor version verification and execution classification. Unexecuted hardware or Linux-VM features remain honestly labeled (`Simulated`, `Requires verification`, `Locally executed`).

---

## 1. Validation Status Taxonomy

| Status | Meaning |
| :--- | :--- |
| `Locally executed` | Executed directly on this Windows workstation (Node/Python 3.15/headless Chromium) after final edits with 0 errors. |
| `Documentation verified` | Live HTTP `200` confirmed on 2026-12-17 AND technical claim cross-checked against retrieved documentation/RFC text. |
| `Simulated` | Representative CLI outputs, packet traces, or incident logs constructed for training—never presented as live appliance output. |
| `Emulator tested` | Requires Linux VM + Docker/Containerlab (`labs/ospf-mtu/mtu.clab.yml`, `labs/bgp-leak/bgp-leak.clab.yml`) or EVE-NG/CML; Python validation logic passed offline, container runtime pending Linux host. |
| `Device tested` | `0` topics claim physical appliance execution (live Cisco/PAN-OS/FortiOS/Aruba hardware unavailable on workstation). |
| `Requires verification` | External portal timeouts (e.g., `csrc.nist.gov`) or newly drafted vendor release notes pending manual operator verification against specific hardware serial/entitlements. |

---

## 2. Verified High-Priority Sources (Accessed 2026-12-17)

| Vendor / Standard | Document Title & URL | Version / Context | Claim Supported | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Palo Alto Networks** | [Packet Flow Sequence in PAN-OS (KB kA10g000000ClVHCA0)](https://knowledgebase.paloaltonetworks.com/KCSArticleDetail?id=kA10g000000ClVHCA0) | PAN-OS 10.x–12.1 | Ingress parsing, Slow-Path zone/NAT/policy evaluation order, App-ID/Content-ID Fast Path, egress NAT | `Documentation verified` |
| **Palo Alto Networks** | [Take Packet Captures](https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/monitoring/take-packet-captures) | PAN-OS 11.1+ | `drop`, `receive`, `transmit`, `firewall` pcap stages & filter scoping | `Documentation verified` |
| **Palo Alto Networks** | [Set Up Active/Passive HA](https://docs.paloaltonetworks.com/ngfw/administration/high-availability/set-up-activepassive-ha) | PAN-OS 11.x / NGFW | HA1/HA2 control & session sync, link/path monitoring | `Documentation verified` |
| **Palo Alto Networks** | [PAN-OS 11.1 Security Policy](https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/policy/security-policy) & [NAT Policy Rules](https://docs.paloaltonetworks.com/ngfw/networking/nat/nat-policy-rules) | PAN-OS 11.1+ | Pre-NAT IP + post-NAT destination zone Security rule matching | `Documentation verified` |
| **Palo Alto Networks** | [Strata Cloud Manager](https://docs.paloaltonetworks.com/strata-cloud-manager) & [PAN-OS 11.1 Upgrade](https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-upgrade) | 2025–2026 Lifecycle | Expedition Jan 2025 EOL, Policy Optimizer transition, PAN-OS 11.2 (Aug 2027 EoS) & 12.1 (Aug 2029 4-yr EoS) | `Documentation verified` |
| **Cisco Systems** | [Catalyst 9500 StackWise Virtual](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_cisco_stackwise_virtual.html) | IOS-XE 17.15 | SVL & DAD requirements across C9500/C9600 | `Documentation verified` |
| **Cisco Systems** | [Catalyst 9300 L2 Config Guide 17.15](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg.html) & [IPv6 FHS](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ipv6_first_hop_security.html) | IOS-XE 17.15 | STP/LACP/L2 resilience, RA Guard, DHCPv6 Guard | `Documentation verified` |
| **Cisco Systems** | [Catalyst SD-WAN AAR](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/policies/ios-xe-17/policies-book-xe/application-aware-routing.html) | IOS-XE 17 / SD-WAN | BFD SLA classes, latency/loss/jitter app steering | `Documentation verified` |
| **Cisco Systems** | [Catalyst 9800 Best Practices](https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html) & [HA Guide](https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-2/config-guide/b_wl_17_2_cg/high_availability.pdf) | IOS-XE 17.x | C9800 SSO failover, AP join troubleshooting, RRM profiles | `Documentation verified` |
| **HPE Aruba** | [AOS-CX 10.13 VSX Guide](https://www.arubanetworks.com/techdocs/AOS-CX/10.13/PDF/vsx.pdf) & [Central Home](https://arubanetworking.hpe.com/techdocs/central/latest/content/home.htm) | AOS-CX 10.13 / Central | VSX ISL/keepalive, Active Gateway, AOS-10 bridging/clusters | `Documentation verified` |
| **HPE Aruba** | [ClearPass Session Details](https://arubanetworking.hpe.com/techdocs/ClearPass/6.11/PolicyManager/Content/CPPM_UserGuide/Monitoring/session_details.htm) & [Role Mapping](https://arubanetworking.hpe.com/techdocs/ClearPass/6.10/PolicyManager/Content/CPPM_UserGuide/identity/ConfiguringRoleMapping.html) | ClearPass 6.10–6.12 | RADIUS CoA, Enforcement Profiles, Role Mapping | `Documentation verified` |
| **Fortinet** | [FortiOS 7.6.3 SSL VPN Tunnel Mode Removed Release Notes](https://docs.fortinet.com/document/fortigate/7.6.3/fortios-release-notes/173430/ssl-vpn-tunnel-mode-no-longer-supported) & [ADVPN 2.0](https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/519904/advpn-2-0) | FortiOS 7.4 / 7.6.0 / 7.6.3 | 7.6.0 2GB-model SSL VPN removal vs 7.6.3 global SSL VPN tunnel removal & Agentless VPN rename; ADVPN 2.0 edge telemetry | `Documentation verified` |
| **Juniper / Arista / Extreme** | [Junos EVPN](https://www.juniper.net/documentation/us/en/software/junos/evpn/index.html), [Arista AVD 5.0](https://avd.arista.com/5.0/index.html), [Extreme Switch Engine 32.7.1](https://www.extremenetworks.com/support/documentation/switch-engine-32-7-1) | Junos / EOS / EXOS 32.7 | EVPN-VXLAN multihoming, AVD L3LS automation, EXOS-to-Switch-Engine naming | `Documentation verified` |
| **Automation & Standards** | [Nornir Tutorial](https://nornir.readthedocs.io/en/latest/tutorial/index.html), [NetBox Docs](https://netboxlabs.com/docs/netbox/), [RFC 4271 (BGP-4)](https://www.rfc-editor.org/rfc/rfc4271.txt), [NIST SP 800-207](https://csrc.nist.gov/publications/detail/sp/800-207/final) | Nornir 3.6 / NetBox / IETF / NIST | Parallel inventory tasks, SoT REST/GraphQL, BGP finite state machine, Zero Trust Architecture (browser-UA HTTP 200 confirmed) | `Documentation verified` |

---

## 3. Link Health Audit Summary (`2026-12-17`)

- Audited **524 unique reference URLs** across all 11 baseline modules + all Batch 1 URLs using live HTTP `fetch()`:
  - Fixed **55 broken (`404`/`403`)** URLs (`52` topic refs + `3` vendor `officialDocs` entries) and upgraded shallow portal URLs in `fortinet.js` and other modules to exact HTTP-200 guide/release-note URLs.
  - Verified `https://csrc.nist.gov/publications/detail/sp/800-207/final` returns HTTP `200` (`SP 800-207, Zero Trust Architecture | CSRC`) with standard browser `User-Agent` headers and 12s timeout.
- Audited all **204 unique `https://` reference URLs** added in Batch 2 via live HTTP `fetch()`:
  - `data/batch2-paloalto-mastery.js`: `45 / 45` HTTP 200 OK
  - `data/batch2-cloud-aruba.js`: `53 / 53` HTTP 200 OK
  - `data/batch2-cisco-services.js`: `39 / 39` HTTP 200 OK
  - `data/batch2-auto-k8s-core.js`: `67 / 67` HTTP 200 OK
  - **Combined Batch 2 Live URLs:** `204 / 204` (`100%` HTTP 200/3xx; vendor appliances & container runtimes explicitly marked `Simulated` / `Requires verification` / `Locally executed`).
- Audited **Batch 3 reference & `officialDocs` URLs** (`184` distinct `url` entries across the 5 `data/batch3-*-mastery.js` modules; `181` initial unique URLs checked + replacements verified, `0` remaining `404`s):
  - `fortinet`: `120 / 120` HTTP `200` confirmed via `fortinet-test.cjs --report` (`fortinet-links.txt`).
  - `juniper`, `cloud-native`: live HTTP `200` confirmed across checked links; official Juniper, Kubernetes, Cilium, and Linux kernel docs verified.
  - `arista`: replaced 2 `404` URLs with verified URLs (`https://aristanetworks.github.io/cloudvision-apis/` HTTP `200`, `https://labguides.testdrive.arista.com/` HTTP `200`, `https://www.arista.com/en/um-eos/eos-border-gateway-protocol-bgp` HTTP `406` WAF); `15` `arista.com/en/um-eos/*` URLs return HTTP `406` automated-client WAF challenges (`Requires verification` in interactive browser).
  - `extreme`: `2` `documentation.extremenetworks.com/FabricEngine/SW/940/` URLs return HTTP `403` Cloudflare bot challenges (`Requires verification` in interactive browser); Switch Engine / XIQ portal URLs verified HTTP `200`.

---

## 4. Batch 3.5 & Batch 4 Verified Documentation Sources (`2026-12-18`)

| Vendor / Standard | Verified Topic Scope | Documentation Basis | Status |
| :--- | :--- | :--- | :--- |
| **Cilium / Isovalent** | BGP Control Plane (`v2alpha1` 1.16 vs `v2` 1.17+ GA), outbound-only route advertisement, OSS GoBGP BFD absence | `docs.cilium.io/en/stable/network/bgp-control-plane/` | `Documentation verified` |
| **Juniper SRX** | Pre-route/pre-policy Destination NAT, Proxy-ARP & post-DNAT security policies | `juniper.net/documentation/` (`security nat destination`) | `Documentation verified` |
| **F5 BIG-IP** | `tcpdump -s 0 -ni 0.0:nnnp` (`f5ethtrailer`, `tm.rstcause`), TMM CMP & AS3 partitions | `my.f5.com/manage/s/article/K13637` | `Documentation verified` |
| **Check Point R82** | `SecureXL` (`KPPAK`/`UPPAK`, `F2F`), `CoreXL` (`SND`/`fwk`), `fw ctl chain`, Pre-NAT Policy | `sc1.checkpoint.com/documents/R82/` | `Documentation verified` |
| **Zscaler / Netskope** | Z-Tunnel 2.0 `DTLS UDP/443`, `100.64.0.0/16` ZPA, NewEdge Steering, Instance Detection & NPA Publishers | `help.zscaler.com`, `docs.netskope.com` | `Documentation verified` |
| **Infoblox / BlueCat** | WAPI `_paging`/`next_page_id`, BlueCat BAM `REST v2` (`/api/v2/sessions`, `nextAvailableAddresses`, OpenAPI) | `docs.infoblox.com`, `docs.bluecatnetworks.com` | `Documentation verified` |
| **Cloudflare / Akamai** | Magic WAN GRE (`1436B`)/IPsec (`1360B`) MSS, `cloudflared`, Akamai PAPI Origin Shield, SureRoute, GTM, AAP WAF | `developers.cloudflare.com`, `techdocs.akamai.com` | `Documentation verified` |
| **PKI / AD CS / Let’s Encrypt** | Two-Tier `CAPolicy.inf`, `KB5014754` SID, Let’s Encrypt OCSP shutdown -> CRLs, ACME RFC 8555 / EST RFC 7030, `47d` schedule | `learn.microsoft.com`, `letsencrypt.org`, `cabforum.org` | `Documentation verified` |
