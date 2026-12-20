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
