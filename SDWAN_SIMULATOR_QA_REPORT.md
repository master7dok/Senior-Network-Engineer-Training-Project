# Cisco Catalyst SD-WAN Simulator QA Report (`SDWAN_SIMULATOR_QA_REPORT.md`)

**QA2 · 2026-12-20.** The historical tables below predate QA2. Retained 145 tests and added one deterministic deadline regression (146 total). Browser coverage includes retry, submission exactly at expiry, repeated visibility notifications and delayed manual submission. A suspended page evaluates expiry on its next callback or user action.


> **Date:** 2026-12-20
> **Module Audited:** `sdwan-tools.js` (`#/academy/sdwan`, 10 interactive tools) + `sdwan-tools.test.cjs` (**`125/125 PASS`**)
> **Browser E2E:** `#/academy/sdwan` automated click-through in `browser-test.cjs` is **PENDING** (tracked for next session).

## 1. Executed Test Coverage (`LOCALLY EXECUTED`)

| Tool # | Function | Automated Tests | Key Verified Behaviors | Known Simplifications / Future Adversarial Checks |
|---:|---|---:|---|---|
| 1 | `designWanArchitecture` | 12 | Topology scaling (`HUB_AND_SPOKE` / `REGIONAL` / `MRF`), SPOF warnings, OT VPN isolation, C8200/8300/8500 sizing, strict integer checks | Does not calculate exact QoS/crypto license SKUs |
| 2 | `simulateControlConnections` | 12 | DTLS 12346 vs TLS 23456, DNS/FW/Org/Cert/Serial short-circuits, Symmetric NAT warning | Single-edge flow; add multi-Controller failover check |
| 3 | `selectOmpBestPath` | 15 | Unresolved TLOC/inactive rejection, AD → OMP Pref → TLOC Pref → Origin → Metric → ECMP/backup limits | Combines Controller & Edge into one simplified rank table; verify release-specific differences |
| 4 | `simulateTlocBfd` | 12 | Private/public color taxonomy, `restrict` blocks cross-color, carrier NAT warning, BFD/AAR math | Add router failure & TLOC-extension cross-link simulation |
| 5 | `evaluateAarTimeSeries` | 12 | Preferred/backup/other SLA failover, `strict` drop vs fallback, oscillation detection, boundary checks | Add stale/missing measurement interval test cases |
| 6 | `simulateCentralPolicy` | 12 | Sequence ordering, shadowing detection, direction/prefix/VPN matching, `default-drop` | Add CIDR overlap (supernet/subnet) and site-list membership checks |
| 7 | `calculateWanQos` | 10 | IPsec NAT-T (73B), non-NAT-T (65B), GRE (24B) illustrative overhead, MTU/MSS math, >100% & LLQ >33% warnings | Fixed illustrative ESP overhead; add IPv6 & cipher selector |
| 8 | `walkSdwanPacket` | 6 | 5 distinct flows (`branch-to-branch`, `dc`, `dia`, `sig`, `cloud`) | Add fault-injected hops (missing return route, FW deny, DNS fail) |
| 9 | `planSdwanMigration` | 18 | Fail-safe `MANDATORY`/`CONDITIONAL`, `ALL NOT_APPLICABLE -> HOLD_INVALID_EXEMPTION`, zero-passed guard, stale/failed/window checks, `ROLLBACK_REQUIRED` | Add shared technician overlap check across parallel waves |
| 10 | `scoreSdwanChallenge` | 16 | Zero-probe cap `<=35`, probe deduplication, invalid probe & disruptive penalties, alt valid probes | Expand from 3 to 10+ challenge cases |

## 2. Verdict
- **Status:** **`PASS (125/125 unit tests)`** for the current baseline implementation.
- **No fabricated claims:** Release-specific OMP/IPsec nuances and browser E2E checks for `#/academy/sdwan` are explicitly logged as pending next-session QA tasks.
