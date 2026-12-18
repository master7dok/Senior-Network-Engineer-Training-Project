# Technical Corrections Log (`TECHNICAL_CORRECTIONS.md`)

**Audit Scope:** Master Development Directive Batch 0 (2026-12-17) across all `535` baseline/Phase 3 topics, roadmap data, Markdown exporter, and `524` reference URLs.

---

## 1. Roadmap Headings Bug (`### undefined`) — Resolved (`5A`)

- **Symptom Observed:** The combined English Markdown export rendered `### undefined` at 4 phase boundaries (one per phase across the 12-week roadmap).
- **Root Cause Located:** All phase objects in [data/roadmap.js](data/roadmap.js) define `.name` (e.g., `'Phase 1: Core L2/L3 Engineering & Physical Optical Layer'`) and `.weeksRange`—not `.title`. The runtime renderer in [app.js](app.js) (`escapeHtml(phase.name)`) already read `.name` properly, whereas the Markdown exporter (`export-md.cjs`) dereferenced `phase.title`.
- **Fix Applied:** Updated `export_md.cjs` to render `phase.name || phase.title || phase.id` along with `phase.weeksRange`, completely eliminating `### undefined` headings without altering canonical roadmap schemas.

---

## 2. TCP Performance & Single-Point Capture Overclaims — Resolved (`5B`)

- **Defect Located in [data/core.js](data/core.js) (`wireshark-tcp-tls-diagnostics`), [data/i18n/core-uk.js](data/i18n/core-uk.js), and [data/i18n/core-pl.js](data/i18n/core-pl.js):**
  - Previously claimed that `"packets never lie"`, that `SYN` → `SYN-ACK` delta shows `"true network RTT"` and `HTTP/SQL Request` → first response proves `"Server Processing Delay"` and `"proves the network is clean"`, and that `TCP Zero Window` unequivocally `"proves the endpoint/application is bottlenecked, NOT the network!"`.
- **Why Technically Misleading:**
  1. **Capture Point & Proxy Blind Spots:** A client-side `SYN` → `SYN-ACK` delta measures only up to the first responding TCP stack; inline SYN proxies, IPS, or full-proxy load balancers terminate TCP locally in `<2 ms` while hiding a slow/congested WAN backend leg. Conversely, a server-side capture shows near-zero `SYN` → `SYN-ACK` (local kernel stack time), requiring `SYN-ACK` → `ACK` analysis for client-side RTT.
  2. **Response Delay Attribution:** Request-to-response time bundles server processing, downstream DB/RPC network dependencies, TLS negotiation, Delayed ACK/Nagle behavior, and in-flight retransmissions.
  3. **Directionality & Clock Skew:** Single-point dumps cannot separate forward vs reverse path congestion on asymmetric routes; NTP/PTP-synchronized dual-point captures are required.
- **Fix Applied:** Rewrote the overview, key concept details, comparison table wording, architecture caveats, and Q&A answer across English (`data/core.js`), Ukrainian (`data/i18n/core-uk.js`), and Polish (`data/i18n/core-pl.js`).

---

## 3. Software Lifecycle & Deprecation Corrections (`5E`)

- **Palo Alto Expedition End of Life (EOL):** [data/phase3-pan-deep.js](data/phase3-pan-deep.js) (`pan-expedition-hw-refresh`) and its UK/PL overlays in [data/i18n/phase3-cisco-pan-i18n.js](data/i18n/phase3-cisco-pan-i18n.js) previously presented Expedition as the active primary migration workflow without noting its retirement. Corrected to document that **Expedition (1.x/2.x) reached EOL in January 2025** (`TAC unsupported`) and updated guidance to native **PAN-OS/Panorama Policy Optimizer**, **Strata Cloud Manager / CLARA** for cloud policy translation, and vetted XML/API normalization.
- **PAN-OS 11.2 vs 12.1 Support Clarity:** Verified against Palo Alto release lifecycle documentation (`PAN-OS 11.2`: released May 2024, Standard Support ends May 2, 2027, Extended Support ends Aug 31, 2027; `PAN-OS 12.1`: released Aug 28, 2025, 4-year support policy through Aug 2029).
- **FortiOS 7.4 vs 7.6.0 / 7.6.3 SSL-VPN Upgrade Caveat:** Documented verified lifecycle distinction (`FortiOS 7.4` Mature through May 2027; `FortiOS 7.6` Mature/Recommended through Jan 2030): in **FortiOS 7.6.0**, BOTH SSL VPN tunnel mode and web mode were removed on models with `<= 2 GB RAM` (`40F/60F/61F` variants); in **FortiOS 7.6.3**, Fortinet globally removed **SSL VPN tunnel mode across ALL FortiGate models** regardless of memory (renaming web mode to **Agentless VPN** where supported) with zero automatic policy migration, requiring IPsec dial-up (`UDP/4500` or `TCP/443`) or ZTNA migration before upgrade. (Also fixed a wrong residual reference to `7.6.1` -> `7.6.0` for 2GB model removal in `data/fortinet.js` & `uk`/`pl` overlays and upgraded generic `/product/fortigate/7.6` links to exact HTTP-200 guide/release-note URLs.)

---

## 4. Reference URL Audit & Link Replacement (`5D`)

- Executed live HTTP checks across **524 unique reference URLs** spanning all 11 vendor modules:
  - Fixed **52 broken (`404` / `403`)** URLs and **8 shallow homepage-only** URLs across `core.js`, `cisco.js`, `aruba.js`, `paloalto.js`, `juniper.js`, `arista.js`, `extreme.js`, `phase3-cisco-deep.js`, `phase3-pan-deep.js`, and `phase3-aruba-deep.js`.
  - Replaced retired PAN-OS `/pan-os/11-2/` / `/expedition` / `/globalprotect/10-1/` subpaths, moved Juniper `/juniper.net/...` broken subpaths, broken Cisco `/17-15/` release-note slugs, and forbidden `/techdocs/AOS-CX/` / `/techdocs/ClearPass/` directory indexes with verified live **HTTP 200** specific technical documentation URLs.

---

## 5. Batch 3.5 Mandatory Corrections (`2026-12-18`) — Resolved Across EN / UK / PL

- **Issue A & Issue D — Cilium BGP Control Plane (`cn-cilium-bgp-lbipam-tor-integ`, `k8s-cilium-ebpf-bgp-hubble`):**
  - Replaced the invalid `"differing local ASNs prevented Rack 2 workers from installing Rack 1 PodCIDR routes"` scenario with valid **ToR EVPN Type-5 / Linux FIB / `rp_filter=2`** troubleshooting. Explicitly documented that Cilium GoBGP is **outbound-only** (`advertises PodCIDR & LoadBalancer VIPs to ToR; never installs received BGP routes into Linux kernel routing tables`), clarified `cilium.io/v2alpha1` (Cilium `1.16`) -> `cilium.io/v2` GA (`CiliumBGPClusterConfig` / `PeerConfig` / `Advertisement` in Cilium `1.17+` while `CiliumLoadBalancerIPPool` stays `v2alpha1`), and clarified OSS GoBGP lacks native BFD (`Isovalent Enterprise` only).
- **Issue B — Graceful Restart & ISSU Overclaims (`core.js`, `cisco.js`, `batch2-cisco-services.js`, `batch3-arista-mastery.js`, `batch3-juniper-mastery.js` + UK/PL overlays):**
  - Removed misleading `"zero packet loss"` claims around BGP Graceful Restart and ISSU. Explicitly separated intact-datapath control-plane restarts from hardware/link/node crashes (`blackholing stale routes`, ECMP asymmetry, Restart Timer expiration, C-bit BFD coordination, and RFC 8326 planned `graceful-shutdown`) and framed ISSU as control-plane hitless SSO (`<200 ms` where supported, bounded by platform constraints).
- **Issue C — Juniper SRX NAT Example (`junos-srx-nat-source-dest-static` EN/UK/PL):**
  - Completed missing Destination NAT stanza (`security nat destination pool ... address 172.16.50.10/32 port 8443`, `rule-set`, `proxy-arp`, custom `APP-TCP-8443`, and **post-DNAT `UNTRUST -> DMZ`** Security Policy + verification commands & simulated evidence) matching the documented `203.0.113.50:443 -> 172.16.50.10:8443` scenario.
- **Automated Quality Auditor (`content-quality-audit.cjs`):** Built repeatable static/heuristic auditor checking all `807` topics + Desktop MD export parity, verifying **`confirmedErrors: 0, potentialInconsistencies: 0, manualReviewRequired: 0`**.

---

## 6. Batch 4.5 Independent Quality Corrections (`2026-12-18`) — Resolved Across EN / UK / PL

- **Enterprise PKI `SC-081v3` Schedule (`svc-pki-short-lived-47day-governance` EN/UK/PL):**
  - Replaced generic `"10–15 days"` DCV reuse prose and root homepage links (`cabforum.org/`, `letsencrypt.org/docs/`) with the exact **CA/Browser Forum Ballot `SC-081v3`** dated schedule (`< 2026-03-15: 398d/398d`, `2026-03-15: 200d/200d`, `2027-03-15: 100d/100d`, `2029-03-15: 47d max validity / 10d DCV reuse`), separating OV/EV Identity validation reuse (`398d`), ARI / ~2/3 renewal guidance, Internal Private PKI exemptions (not subject to SC-081v3 or public CT), and direct Ballot `SC-081v3` / TLS Baseline Requirements URLs.
- **Cilium BGP Convergence & `ETP: Local` Nuances (`cn-cilium-bgp-lbipam-tor-integ`, `svc-e2e-flow-k8s-cilium-bgp-evpn-ngfw-core`, Scenario 50):**
  - Eliminated wording implying BGP `WITHDRAW` guarantees instantaneous or zero-drop inbound pinning strictly to live Pod nodes. Documented finite control-plane propagation (`kubelet` readiness -> `EndpointSlice` -> GoBGP `WITHDRAW` -> ToR/Spine FIB reprogramming), ECMP hash reshuffling vs active flows, `externalTrafficPolicy: Local` blackholes when all local pods terminate without `preStop` drains, upstream SNAT proxy exceptions (`PROXY`/`XFF`), and hard node-crash stale GR route risks.
- **Infoblox NIOS 9.0 CLI Verification (`svc-infoblox-tshoot-dig-grid-sync`, `core.js` + EN/UK/PL):**
  - Checking live NIOS 9.0 docs (`docs.infoblox.com/space/nios90/280920695` & `280822323`) proved non-existent commands `set capture interface LAN1` and `show grid_status`; replaced with documentation-verified **`set traffic_capture on port lan1 duration 120`**, **`show traffic_capture_status`**, **`set traffic_capture off`**, **`show status`**, and **`show db_replication`**.
- **Batch 4 Category & Subcategory `.name` UI Defect (`batch4a–4d` + `app.js` + `content-quality-audit.cjs`):**
  - Batch 4A–4D previously defined `title:` instead of `name:` on 5 new categories and 10 subcategories, causing `app.js` (`normalizeCategory` / `normalizeSubcategory`) to render generic `"Category"` / `"Subcategory"` in English UI and exports. Fixed `.name` (and icons/summaries) across `batch4a–4d`, added `c.name || c.title` defensive fallback in `app.js`, and added `MISSING_CATEGORY_NAME` / `MISSING_SUBCATEGORY_NAME` checks to `content-quality-audit.cjs`.
- **Batch 4 URL Verification & 60-Topic Manual Sample Review (`SOURCE_VERIFICATION.md`, `TECHNICAL_SAMPLE_REVIEW.md`):**
  - Fixed all `404`s and generic root links across 109 Batch 4 URLs, plus **5 additional version/URL mismatches** caught in our 60-topic manual sample (`issu-xfsu-upgrades` 17-12 label alignment, `vxlan-evpn-underlay-control-plane` NX-OS 10.4x URL, `aruba-vsx-vs-vsf` AOS-CX 10.15 `vsx.pdf`+`vsf.pdf`, `aws-azure-directconnect-expressroute` `virtual-wan-about`, `vr-bgp-ospf-asymmetric` `ngfw/networking/bgp`).
- **Auditor Regex Fixes & 20-Case Synthetic Regression Suite (`content-quality-audit.test.cjs`):**
  - Fixed `INVALID_CIDR` false positives on FortiOS dotted masks (`/255.255.255.255`) and Junos `flowd` `IP/port;proto` session lines, fixed dead `\1` backreference in `INCONSISTENT_IP_ADDRESSING`, fixed self-matching `lab`/`containerlab` token in `MISSING_LAB_PREREQUISITES`, and verified `20/20` automated synthetic regression tests.
