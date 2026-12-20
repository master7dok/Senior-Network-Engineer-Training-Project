# Cisco Catalyst SD-WAN Source Verification Matrix (`SDWAN_SOURCE_MATRIX.md`)

> **Date:** 2026-12-20
> **Governance Rule:** Valid HTTPS URL formatting and HTTP 200 status codes do **not** equal technical claim verification. Claims that have not yet been line-by-line audited against the exact Cisco IOS-XE / Catalyst SD-WAN release guide remain honestly marked **`PENDING_CLAIM_AUDIT`**.

| Domain / High-Risk Claim Area | Primary Authoritative Reference | Applicable Release Family | Status | Known Limitations / Follow-Up |
|---|---|---|---|---|
| Modern vs legacy Viptela terminology (Manager/Controller/Validator) | Cisco Catalyst SD-WAN Getting Started / Release Notes (`cisco.com`) | 20.12+ / IOS-XE 17.12+ | `REFERENCE_ASSIGNED` (`PENDING_CLAIM_AUDIT`) | Verify UI label transitions in 20.15+/20.16+. |
| Control connections (DTLS UDP 12346, TLS TCP 23456, port hopping) | Cisco Catalyst SD-WAN Systems & Interfaces Guide | 20.x / IOS-XE 17.x | `REFERENCE_ASSIGNED` (`PENDING_CLAIM_AUDIT`) | Confirm exact port-offset range per deployment/NAT config. |
| OMP best-path selection tie-breaker order & AD 250/251 | Cisco Catalyst SD-WAN Routing Configuration Guide | 20.x / IOS-XE 17.x | `REQUIRES_RELEASE_CHECK` | Verify exact Controller vs Edge differences and `ecmp-limit` defaults. |
| TLOC colors (public vs private), `restrict`, TLOC Extension | Cisco Catalyst SD-WAN Systems & Interfaces / CVD | 20.x / IOS-XE 17.x | `REFERENCE_ASSIGNED` (`PENDING_CLAIM_AUDIT`) | Carrier NAT edge cases vary by platform/ISP. |
| BFD timers, `app-route-multiplier`, `poll-interval` | Cisco Catalyst SD-WAN Policies Configuration Guide | 20.x / IOS-XE 17.x | `REFERENCE_ASSIGNED` (`PENDING_CLAIM_AUDIT`) | Default timers differ by transport class/release. |
| Configuration Groups & Feature Profiles (UX 2.0) | Cisco Catalyst SD-WAN Manager UX 2.0 Guide | 20.12+ | `REQUIRES_RELEASE_CHECK` | Feature parity with legacy templates changes per minor release. |
| Multi-Region Fabric (MRF) | Cisco Catalyst SD-WAN Multi-Region Fabric Book | IOS-XE 17.9+ / 20.9+ | `REFERENCE_ASSIGNED` (`PENDING_CLAIM_AUDIT`) | Confirm supported scale limits per region/border role. |
| IPsec / NAT-T / GRE overhead & TCP MSS | RFC 4303 / RFC 3948 / Cisco CVD | Platform-dependent | `SIMPLIFIED_MODEL` | Exact ESP overhead depends on cipher suite (AES-GCM vs AES-CBC+HMAC), IPv4 vs IPv6, and GRE wrapping. |
| Cloud OnRamp (AWS TGW Connect, Azure vWAN, GCP NCC) | Cisco Cloud OnRamp Guide + AWS/Azure/GCP docs | IOS-XE 17.x | `REFERENCE_ASSIGNED` (`PENDING_CLAIM_AUDIT`) | Cloud provider pricing and throughput quotas evolve frequently. |
| Hardware compatibility & upgrade ordering | Cisco Catalyst SD-WAN Compatibility Matrix | 20.x / IOS-XE 17.x | `REQUIRES_RELEASE_CHECK` | Always verify live matrix before any production upgrade. |

**Next Verification Action:** Complete line-by-line claim checks against the exact target Cisco Catalyst SD-WAN release train during the Batch 5D.1 QA pass alongside UK/PL translation creation.

## QA2 claim checks · 2026-12-20

Scope is limited to the following statements. The previous table is a queue of leads. No hardware evidence was collected.

| Topic suffix | Source and section | Applicability and result |
|---|---|---|
| omp-bestpath-order-full, omp-origin-codes-protocol | [Cisco 222045](https://www.cisco.com/c/en/us/support/docs/routers/sd-wan/222045-troubleshoot-performance-and-design-appl.html), OMP Best-Path Algorithm and Loop Avoidance, steps 3–10 | Generic IOS XE SD-WAN example. AD is local. Corrected origin order including EIGRP summary, IS-IS and external OSPF subtypes. Private IP tie example applies to vEdge. No exact build listed. Check 17.15 and MRF separately. |
| aar-probe-math-timers | [Policies 17.x](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/policies/ios-xe-17/policies-book-xe/application-aware-routing.html), Application-Aware Routing, BFD polling and SLA calculation | Conventional IOS XE 17.x AAR has a sliding history with reevaluation at poll boundaries. A 60-minute history does not predict switching time. Enhanced AAR and the minimum accepted timer values remain open. |
| tloc-extension-l2-l3 | [Cisco CVD](https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html), TLOC Extension Types, figure 58 and [Systems and Interfaces 17.x](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/17-x/systems-interfaces/systems-interfaces-guide-17-x/tloc-extension.html), Layer 3 Connectivity and Control connection persistence | Shared subnet in the worksheet is L2 adjacency. Routed extension uses GRE on IOS XE. IPv6 support from 17.11.1a / Manager 20.11.1 excludes L3. CLI remains simulated. |
| sec-pairwise-ipsec-keys | [Security 17.x](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/security/ios-xe-17/security-book-xe/ipsec-pairways-keys.html), Secure Communication Using Pairwise IPsec Keys and [NIST SP 800-38D](https://csrc.nist.gov/pubs/sp/800/38/d/final), GCM | Feature history lists IOS XE 16.12.1b. Directional keys per TLOC pair and public DH material via Controllers. GCM provides authenticated encryption. Cipher availability per platform requires verification. |

Five lessons received targeted edits. No lesson has complete release-specific verification. Use the per-topic queue in [SDWAN_TECHNICAL_REFERENCE.md](SDWAN_TECHNICAL_REFERENCE.md).
