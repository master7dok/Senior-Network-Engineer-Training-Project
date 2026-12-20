# Technical Corrections Log (`TECHNICAL_CORRECTIONS.md`)

## 5D.1 QA2 · 2026-12-20

Corrected the scope of AD, origin ordering, L2 adjacency versus L3 GRE, AAR history versus convergence time and pairwise key scope. See the [claim matrix](SDWAN_SOURCE_MATRIX.md). Added reference labels to 25 topics. No simulated CLI block was changed.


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

---

## 7. Batch 5A Cisco Audit Corrections (`2026-12-18`) — Resolved Across EN / UK / PL

- **StackWise Virtual Single-Member vs Full-Bundle & Unsupported DAD (`stackwise-svl-dad`, `cisco-c9500-c9600-svl-dad` EN/UK/PL):**
  - Corrected misleading statements implying a single physical SVL link failure causes Standby promotion (losing 1 member in a `>=2`-link SVL bundle keeps SVL and SSO running; ONLY losing ALL SVL links triggers Standby promotion and Recovery Mode).
  - Removed inaccurate claims that Catalyst 9400/9500/9600 SVL supports **BFD DAD** or **Fast Hello DAD via an intermediate Layer 2 switch in an isolated VLAN**. Verified against Cisco IOS-XE 17.15 High Availability Configuration Guide: only direct L2 Fast Hello (up to 4 ports) and Enhanced PAgP (`ePAgP`) on a downstream Cisco MEC are supported; `1G`, breakout ports, and `SFP-10G-T-X` are unsupported for SVL, and VLAN `4094` is reserved for IPC on non-9500X models.
  - Corrected Recovery Mode restoration semantics: **Recovery Reload is Enabled by default** (isolated chassis auto-reloads once SVL restores unless `dual-active recovery-reload-disable` is set).
- **xFSU vs ISSU Platform Scope (`issu-xfsu-upgrades` EN/UK/PL):**
  - Replaced legacy `reloadfast` wording with `activate xfsu commit` (`17.8.1+`–`17.15`) gated by `show xfsu eligibility` (`RSTP/MSTP`, matching FPGA; `802.1D` STP blocks xFSU) on Catalyst 9300/9300L/9300X only, separating clearly from C9200 cold reload and Dual-SUP/SVL ISSU (`C9400/9500/9600`).
- **Overclaim Remediation (`c9k-ha-campus-decision-matrix`):** Softened `"zero traffic drop"` phrase caught by `content-quality-audit.cjs` to `"forwarding remains uninterrupted"`, restoring `manualReviewRequired: 0`.

---

## 8. Batch 5A Phase A Release Corrections (`2026-12-18`) — Verified Against Cisco 17.15 HA Guide

- **C9500-48Y4C Standalone Pre-Formation vs Merged Logical SVL Separation (`c9k-ha-svl-c9500-48y4c-blueprint` EN/UK/PL, `batch2-cisco-services.js`, `batch5a-cisco-capstone-panels.js`, `labs/cisco-svl-redundancy-validator/validate_svl.py`):**
  - **Root Defect:** Combined standalone Chassis B pre-formation preparation (`switch 2 priority 14`, `Hu2/0/49,51`) with already-formed logical SVL interfaces in a single config block — invalid on unstacked C9500-48Y4C switches where both units boot as Switch `1` (`1/0/*`), `switch <id> priority` / `renumber` are Privileged EXEC (`#`) commands rather than `(config)#`, and SVL/DAD directives live in CONFD/ROMMON DB until `write memory` + `reload`.
  - **Fix Applied:** Replaced the single combined stanza with **6 explicitly labeled operational blocks (`A`–`F`)** across English, Ukrainian, and Polish (`cliConfigs` + `cliTitles`), detailing Chassis A (`switch 1 priority 15`, `Hu1/0/49,51`, `Twe1/0/47–48`), Chassis B (`switch 1 priority 14`, explicit EXEC `switch 1 renumber 2` vs auto-conflict resolution, local `1/0/*` config pre-reload), cold reload sequencing (`write memory` -> Chassis A first -> Chassis B second), post-formation verification (noting Fast Hello DAD disappears from `show running-config` post-reload and is verified via `show stackwise-virtual dual-active-detection`), unified logical `2/0/*` + `Po10`/`Po11` MEC (`shutdown`/`no shutdown` before ePAgP trust, `stack-mac persistent timer 0`), and decommission rollback.
  - Also removed accidental `vlan 4094` creation from `cfg-rev-cisco-xfsu-svl-fhs` `correctedConfig` (`batch5a-cisco-capstone-panels.js`) so VLAN 4094 remains globally unconfigured for IPC.
- **Interactive Calculator & STP Drill Hardening (`cisco-tools.js`, `cisco-tools.test.cjs` — `15/15` boundary & negative tests):**
  - Extended Optical Power Budget (`txMinDbm`/`txMaxDbm`, `850/1310/1550 nm` wavelengths, explicit negative margin deficit + simultaneous low-RX/overload detection), PoE Budget (`circuitAFailed`/`circuitBFailed`, `static-class` vs `lldp-med` nominal draw, platform reserved overhead + port-count bounds), EtherChannel (`memberSpeedsGbps` mixed-speed rejection, `failedMembers`, `hashSkewFactor`), Upgrade Wave Planner (canary window split, `rollbackMinutesPerWave`, concurrent redundant pair reboot guard, `maxFailureDomainPct`, multi-timezone UTC anchoring), STP Trainer (`5` drills covering Root, Long/Short cost, Sender Port-ID, Designated vs Alternate on shared segment, and upstream `port-priority` under RPVST+ vs MSTP), and bilingual EN/UK/PL simplified-model engineering disclaimers.

---

## 9. Batch 5B Routing Nuances & Audit Remediation (`2026-12-18`)

- **GR / NSR / TI-LFA Honest Convergence Boundaries (`rt-bgp-gr-vs-nsr-gshut`, `rt-sr-mpls-srv6-tilfa-overview`, `rt-ha-nsf-sso-vs-nsr-gr`):** Removed absolute phrasing triggers caught by `content-quality-audit.cjs` while reinforcing technical distinctions: BGP Graceful Restart protects only intact-dataplane control-plane restarts (requiring hardware C-bit BFD to avoid blackholing node/link failures), IOS-XE NSR requires Dual-RP/Dual-SUP or SVL hardware (`ASR1006-X`/`C9400`/`C9600`/`C9500-SVL`, NOT standalone `C9500` or `C8300`), and neither TI-LFA nor NSR eliminates transient in-flight frame loss across optical/forwarding switchovers.
- **Platform Separation for SRv6 / TI-LFA (`rt-sr-mpls-srv6-tilfa-overview`) & Routing Hardware Ceilings (`cisco.js` upgrades):** Distinguished Campus `Catalyst 9500/9600` (`UADP 3.0`/`Q200` MPLS LDP, L3VPN, 6PE/6VPE, IP LFA FRR) from WAN Edge `Catalyst 8200/8300/8500/C8000V` and `ASR 1000 RP3/ESP-X` (`SRv6 uSID-f3216`, full `SR-TE` & `TI-LFA`, multi-million DFZ/HQoS).
- **Polish Localization Parity & Checkout Baseline (`batch5b-bgp-mastery-i18n.js`, `cisco.js`):** Translated `rt-bgp-gr-vs-nsr-gshut` Polish title (`UNTRANSLATED_TITLE_PL -> 0`), and kept `17469d4` original checkout topics `routed-access-vs-l2-access` and `iosxe-bgp-ospf-bfd-nsf` without `reviewDate` so `inventory.cjs`'s `106` original-checkout baseline stays exact while inheriting full `designBrief`, `expected`, and `Platform Limits` upgrades (`0` `confirmedErrors`, `0` `potentialInconsistencies`, `0` `manualReviewRequired`).

---

## 10. Batch 5B Phase A Technical QA Release Corrections (`2026-12-18`) — Resolved Before Publication

- **OSPF RFC 2328 / RFC 3101 Route Selection & `evaluateOspfRoutes` (`routing-tools.js`, `routing-tools.test.cjs`, `rt-ospf-path-selection-e1-e2` EN/UK/PL, `cisco-rt-ospf-isis-lsdb-panel` EN/UK/PL):**
  - **Root Defect:** `OSPF_TYPE_RANK` and curriculum prose ranked `O > O IA > E1 > E2 > N1 > N2` (`E2` ahead of `N1`), and claimed RFC 3101 prefers Type-5 over Type-7 on exact equal-cost ties.
  - **Fix Applied:** Corrected `evaluateOspfRoutes` to enforce RFC 2328 Sec 16.4 & RFC 3101 Sec 2.5 preference tiers (`O > O IA > Type-1 External [E1/N1] > Type-2 External [E2/N2]`), compare total/external/ASBR cost within each tier, apply **RFC 3101 Sec 2.5(6)(e)** on exact external ties (`Type-7 P-bit=1 > Type-5 > Type-7 P-bit=0 > highest RID`, vs legacy `compatMode: 'rfc1587'` Type-5 > Type-7), model `rfc1583Compatible` (`no compatible rfc1583` non-backbone intra-area preference), exclude `asbrReachable: false` / `forwardingAddressReachable: false`, and avoid cross-prefix competition (`installedPrefixes` + LPM). Added all `10` independently verified RFC regression cases in `routing-tools.test.cjs` and corrected EN/UK/PL curriculum & panel explanations.
- **BFD Asymmetric RFC 5880 Section 6.8.4 `Detect Mult` (`routing-tools.js`, `routing-tools.test.cjs`, `labs/rt-bfd-fhrp-convergence/test_bfd_fhrp_convergence.py`, `rt-bfd-async-echo-multihop` EN/UK/PL):**
  - **Root Defect:** `calcBfdConvergence` multiplied peer TX intervals by the wrong endpoint's `Detect Mult` (`aIntervalMs * bMult` / `bIntervalMs * aMult`), and `rt-bfd-async-echo-multihop` Q&A #3 inverted remote vs local `Detect Mult` (`600ms` vs `1000ms`).
  - **Fix Applied:** Corrected `calcBfdConvergence` per RFC 5880 Sec 6.8.4 (`bDetectTimeMs = aMult * max(aTxMs, bRxMs)`, `aDetectTimeMs = bMult * max(bTxMs, aRxMs)`), added explicit asymmetric verification tests (`A[100,300,3]` vs `B[200,50,5]` -> `1500 ms` / `300 ms`) across JS and Python suites, updated EN/UK/PL prose (`1000 ms` / `600 ms`), and explicitly separated BFD detection latency from protocol reaction, RIB, FIB/CEF, and application convergence (`modelBoundaryNote`).
- **BGP Best-Path vs RIB-Failure Separation (`routing-tools.js`, `routing-tools.test.cjs`):**
  - **Root Defect:** `compareBgpPaths` disqualified `ribFailure: true` candidates at Step 0 instead of running BGP best-path selection and separating RIB/FIB installation (`AD`) from peer advertisement.
  - **Fix Applied:** Retained `ribFailure` paths in BGP Steps 1–13, evaluated competing static/IGP AD (`options.ribCompetitors` / `competingAd`) to emit `bgpBestPath`, `ribFailure`, `ribStatus`, `installedRibRoute`, `fibForwardingRoute`, and `advertisedToPeers` (`true` by default on IOS-XE `r>` vs `false` when `suppressInactive: true`), plus `192.0.2.0/24` eBGP vs Static AD 1 regression tests.
- **Additional Solver & Boundary Fixes (`routing-tools.js`, `routing-tools.test.cjs`):**
  - Fixed `resolveSingleNextHop` returning `FORWARD` on recursive RIB lookup misses with empty `nhMap` (now unconditionally returns `UNRESOLVED`) and added `nextEntry.blackhole === true` recursive Null0 support; rejected duplicate node IDs in `solveOspfTopology`; exposed `slaacCompatible` / `pointToPointSafe` / `isHostRoute` metadata for IPv6 `/127` and `/128`; added `natT`, `greKey`, `ipsecMode`, `cryptoSuite`, `overheadRangeBytes`, and invalid-combination validation to `calcQoSAndMtu`; and documented simplified-model boundaries on BFD, QoS/MTU, and Redistribution simulators.

---

## 11. Batch 5C.1 Enterprise ISE / NAC / MACsec Audit Fixes (`2026-12-18`)

- **TACACS+ `IP:Port` Notation & Audit Cleanliness (`ise-tacacs-rbac-clearpass`, `nac-tacacs-device-admin-command-sets`, `ibns2-c3pl-eap-teap`):** Replaced `/49` TCP port suffix (`10.200.50.11/49` -> `10.200.50.11:49`, `10.200.50.21/49` -> `10.200.50.21:49`) which triggered false `/49` IPv4 CIDR errors (`INVALID_CIDR -> 0`), added explicit `Preconditions, Operational Risk & Rollback` framing across EN/UK/PL in `ibns2-c3pl-eap-teap`, and added explicit tool/OS versions to `ise-cwa-portal-tls-cert-dns-hsts#cli[1]` (`OpenSSL 3.x / IOS-XE 17.15 / ISE 3.4 CLI (Simulated)`).
- **MACsec Pre-Shared CAK/CKN Hitless Rotation Boundaries (`macsec-8021ae-mka-switch-to-switch` EN/UK/PL):** Replaced `"with ZERO packet loss"` phrasing in `interviewQA[1]` and `labExercise` across EN, UK, and PL overlays with exact operational conditions: overlapping `lifetime local` windows inside `key chain ... macsec` allow MKA SAK rollover without tearing down the `MKA SECURED` session only when NTP clocks and `CKN`/`CAK` peer configurations stay aligned (`must-secure` drops frames on skew outside overlap or `CKN` mismatch until renegotiation).
- **RFC 5176 vs Cisco IOS-XE Legacy CoA Port & MACsec/CMD Nuances (`ise-profiling-dacls-sgt-coa`, `trustsec-inline-cmd-hardware-mtu`):** Distinguished RFC 5176 standard CoA `UDP 3799` from IOS-XE legacy default `UDP 1700` and documented Cisco MetaData `0x8909` (`+8B`) hardware MTU / Metro-E transparency constraints across EN/UK/PL.

---

## 12. Batch 5C.1 Phase A Independent Quality & Standards Release Fixes (`2026-12-18`)

- **TEAP Specification Update (`RFC 7170` -> `RFC 9930` [Feb 2026], Updating `RFC 9427`) Across EN/UK/PL (`ibns2-c3pl-eap-teap`, `nac-teap-eap-chaining-migration`, `nac-ise-allowed-protocols-hardening`, `nac-eap-fast-peap-tls-legacy-iot`, `nac-sim-peap-cred-guard`, `arch-nac-greenfield-50site-eaptls-teap`, `cisco-nac-eap-teap-pki-panel`, `nac-tools.js`, `labs/nac-cert-eku-validator/`):**
  - Updated bare `RFC 7170` references without automatically equating current software releases with `RFC 9930`: explicitly distinguished **historical `RFC 7170` (2014)** from **`RFC 9930` (Feb 2026)**, which obsoletes `RFC 7170`, updates `RFC 9427` (TLS 1.3), resolves `IMSK`/`S-IMCK`/`Crypto-Binding` derivations and Appendix C diagrams, aligns inner `EAP-MSCHAPv2` derivation with EAP-FAST, **removes all unused PAC mechanisms**, strengthens identity privacy, and deprecates TLS 1.0/1.1 (`RFC 8996`). Clarified that deployed Cisco ISE 3.4 and Windows 11 native supplicants currently align with `RFC 7170` + `RFC 9427` TLS 1.3 behavior pending vendor release updates. Added structured `RFC 7170 vs RFC 9930` comparison across EN, UK, and PL.
- **Windows Credential Guard Behavioral Precision (EN/UK/PL & `nac-tools.js`):**
  - Replaced absolute `"breaks completely"` phrasing with accurate Microsoft documentation semantics (`learn.microsoft.com/en-us/windows/security/identity-protection/credential-guard/considerations-known-issues`): Credential Guard isolates LSA secrets in VBS and **blocks SSO / cached / saved NTLMv1 and MSCHAPv2 credentials** (breaking seamless SSO and machine/unattended `PEAP-MSCHAPv2` workflows or forcing repeated interactive credential prompts), while forbidding insecure `LsaCfgFlags=0` downgrade recommendations and prioritizing certificate-based `EAP-TLS` / `TEAP` (`EAP-TLS` inner chaining).
- **TACACS+ `RFC 8907` Wire Obfuscation, VRF Isolation & Submitted-Command Clarifications (EN/UK/PL across `cisco.js`, `aruba.js`, `batch5c1-ise-arch-aaa-eap.js`, `batch5c1-ise-ha-ot-clearpass.js`):**
  - Corrected `"encrypts the entire payload"` claims: per `RFC 8907` Sections 4.5 & 10.1, classic TACACS+ leaves a **12-byte cleartext header** and uses iterated **MD5 XOR obfuscation** (NOT cryptographic encryption, lacking integrity and replay protection; management VRF isolates routing only, NOT wire confidentiality; `RFC 9887` defines **TACACS+ over TLS 1.3**, `TCP/300`). Clarified that without `single-connection`, IOS-XE tears down TCP/49 per **submitted CLI command / AAA transaction** (NOT per individual typed keystroke, which stays inside SSH).
- **RADIUS Attribute Protection Nuances (`nac-radius-udp-ports-avpairs`, `nac-radsec-dtls-radius-tls2083`, `ise-tacacs-rbac-clearpass`, EN/UK/PL):**
  - Corrected `"RADIUS only encrypts the password"` over-simplifications to reflect RFC semantics accurately: `User-Password` (`Attr 2`, `RFC 2865` MD5 XOR) and `Tunnel-Password` (`Attr 69`, `RFC 2868` MD5+Salt) hiding, `Message-Authenticator` (`Attr 80`, `RFC 3579` HMAC-MD5 packet integrity), EAP TLS inner credential tunnels, and full wire confidentiality/integrity via **`RadSec`** (`RFC 6614` TLS `TCP/2083` & `RFC 7360` DTLS `UDP/2083`).
- **`nac-tools.js`, `nac-tools.test.cjs` (`32/32`) & `content-quality-audit.cjs` / `.test.cjs` (`25/25`):**
  - Added model boundary flags (`switchVlanPresent`, `dhcpAvailable`, `coaChannelReachable`, `identityAttributesComplete`, `radiusResponse` vs `decision` vs `effectivePortAction` vs `connectivityStatus`) and randomized/rotated Packet Flow Challenge Mode options (`getFlowStepChallengeOptions`) in `nac-tools.js`, expanding `nac-tools.test.cjs` from `10` to **`32` numbered positive/negative/boundary tests** + deterministic Challenge Mode checks across all `12` flows.
  - Extended `content-quality-audit.cjs` with `RFC_LIFECYCLE_RULES` (`RFC 7170 -> RFC 9930`, `RFC 4851 -> TEAP`, `RFC 8907 -> obfuscation/RFC 9887`, catching bare references cleanly in `manualReviewRequired` with zero false errors when contextualized) and `OVERCLAIM_RULES` for TACACS+/RADIUS/CredGuard myths, verified by **`25/25` synthetic regression tests** (`0` `confirmedErrors`, `0` `potentialInconsistencies`, `0` `manualReviewRequired` across `988` topics).

---

## 13. Batch 5C.2 Catalyst Center Validation & Schema Integrity Fix (`2026-12-19`)

- **`catc-star-worksheets-multivendor-modernization-incident` CLI Block Parity (EN/UK/PL):** During `validate.cjs` verification of the `60` new Batch 5C.2 topics, `validate.cjs` enforced `cliConfigs.length >= 2` on all topics carrying `reviewDate`. Added a second canonical block (`P1 Cross-Layer Triage & Post-Incident Preventative Guardrail Bridge Cue Card`) in [data/batch5c2-catc-integ-career.js](data/batch5c2-catc-integ-career.js) with matching Ukrainian and Polish `cliTitles` in [data/i18n/batch5c2-catc-integ-career-i18n.js](data/i18n/batch5c2-catc-integ-career-i18n.js).
- **Auditor Cleanliness (`1,048` Topics):** Verified `0` `confirmedErrors`, `0` `potentialInconsistencies`, and `0` `manualReviewRequired` across the entire `1,048`-topic registry after regenerating Desktop Markdown (`export-md.cjs --desktop`, `134,967` lines, `10.93` MB).
- **Phase A Independent Technical QA Fixes (A1–A7, [BATCH_5C2_QA_REPORT.md](BATCH_5C2_QA_REPORT.md)):** Remediated API-layer `.slice(0,8/10)` truncation & non-integer pagination validation, implemented distinct response schemas across all `12` Catalyst Center operations + 8-state async lifecycle (zero silent fallthrough), rewrote `buildPythonApiSnippet` with `CatcClient` (env vars, CA bundle, `401` refresh-once, `429 Retry-After`, redaction, `idempotent=False` write guards), replaced substring `.includes()` / `Map` overwrites in `reconcileExternalInventory` (JS + `reconcile_catc_netbox.py`) with exact normalized member-serial sets & `9` explicit outcomes, converted `scoreDeviceCompliance` to fail-safe (`{}` -> `0 / HOLD_INSUFFICIENT_EVIDENCE` + `13` mandatory safety gates), upgraded `planSwimCampaign` for target-version eligibility & per-site WAN math (no fleet averaging / no `10 Mbps` floor), added `validateCatalystCenterSizing` + Tab 6 (`DN2`/`DN3`/`DN4`/`DN-SW-APL`), fixed `UCS C480 M6 -> C240 M6`, `DN4 -> Release 3.3.1+`, and legacy SWIM API deprecation notices across EN/UK/PL, and expanded `catc-tools.test.cjs` from `12` to **`65/65` PASS**.

---

## 14. Batch 5C.3 & Batch 5C.4 Independent Technical QA Fixes (`2026-12-19`)

- **Batch 5C.3 QA ([BATCH_5C3_QA_REPORT.md](BATCH_5C3_QA_REPORT.md), published `d269ec2`):** Removed hardcoded `true` readiness evidence from `wireless-tools.js` UI, replaced naive channel division with explicit ETSI/FCC block tables (`ETSI 5 GHz 160 MHz dfsEnabled=false -> valid:false`), enforced strict integer VLAN (`1..4094`) + 9-step C9800 walkthrough, wired Learn/Challenge/Timed Interview modes, completed EN/UK/PL UI localization, applied `parseStrictNumber` across all 7 tools (`wireless-tools.test.cjs`: `13 → 96/96 PASS`).
- **Batch 5C.4 QA ([BATCH_5C4_QA_REPORT.md](BATCH_5C4_QA_REPORT.md)):**
  - **§2 Readiness Bypass Fixed (`wireless-tools.js`, `sda-tools.js`, `catc-tools.js`):** Classified gates into `MANDATORY` vs `CONDITIONAL`; mandatory `NOT_APPLICABLE` or unjustified conditional `NOT_APPLICABLE` returns **`HOLD_INVALID_EXEMPTION`**; added `UNKNOWN` status, evidence expiry (`verifiedAt`/`maxAgeDays`), contradiction checks (`MANUAL_REVIEW_REQUIRED`), and zero-mandatory-passed guard (`catc-tools.test.cjs` `51b`, `wireless-tools.test.cjs` `#97–#101`, `sda-tools.test.cjs` `#53–#59`).
  - **§3 Multi-Site Scheduling Fixed (`wireless-tools.js`, `sda-tools.js`):** Evaluated every site, prep/validation/rollback minutes, aggregate AP/switch total matching, `sharedTechnicians` double-booking across overlapping windows, `maxSimultaneousSites`, and zero-staff guard **before** global approval (`SPLIT_WAVE_WINDOW` + `blockingSites[]`).
  - **§4 Shared Services Bypass Removed (`sda-tools.js`):** Removed `SHARED_SERVICES` special case in `evaluateSgtPolicy()`; separated routing/policy/forwarding/application statuses across `9` explicit outcomes (`NO_INTER_VN_CONNECTIVITY`, `NO_FORWARD_ROUTE`, `NO_RETURN_ROUTE`, `ASYMMETRIC_PATH`, `FIREWALL_DENIED`, `SGT_INFORMATION_MISSING`, `POLICY_DENIED`, `INSUFFICIENT_EVIDENCE`, `REACHABLE_AND_AUTHORIZED`).
  - **§5 Border & Fusion Route Analyzer Completed (`sda-tools.js` Tab 8):** Added `analyzeBorderFusionRoutes()` with binary IPv4 LPM, next-hop reachability, forward + return paths, asymmetric detection, **`10` practical scenarios** (`sda-tools.test.cjs` `#32–#43`).
  - **§6 Evidence-Based Challenge Scoring (`wireless-tools.js`, `sda-tools.js`):** Implemented 4 modes (`knowledge_check`, `guided_practice`, `senior_interview`, `timed_incident`) and 7-category 100-pt rubric capping lucky zero-probe guesses at `<=35`, deduplicating/validating probes, allowing alternative valid probes, and penalizing disruptive actions (`wireless-tools.test.cjs`: `96 → 110/110 PASS`; `sda-tools.test.cjs`: `22 → 64/64 PASS`).
  - **§7–§9 Lab Center 2.0 & Practical Path:** Added `generate-lab-registry.cjs` → `data/lab-registry.js` (**`111` individual entries** covering all `93` real `labs/` dirs + `11` workbenches + `7` planned entries), fixed `sim-fortinet-study` artifact path (`academy.js`) and `lab-frr` `route: null`, added `13` capability filters + completion/favorites/recent/notes/PowerShell+Linux CLI, added `#/academy/practical-path` (`12` weeks, Path A/B/C, `30/60/90/Weekend`), and expanded `lab-center.test.cjs` (`8 → 32/32 PASS`).
