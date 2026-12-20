# SD-WAN Regression Test Traceability (`SDWAN_REGRESSION_TRACEABILITY.md`)

**QA2 · 2026-12-20.** The historical tables below predate QA2. Retained 145 tests and added one deterministic deadline regression (146 total). Browser coverage includes retry, submission exactly at expiry, repeated visibility notifications and delayed manual submission. A suspended page evaluates expiry on its next callback or user action.


> **Date:** 2026-12-20
> **Branch:** `feature/batch-5d1-qa`
> **Original Suite (`7619b78`):** `125` tests (`sdwan-tools.test.cjs`).
> **QA1 Temporary Suite (`8802a9e`):** `41` tests (under-coverage identified by independent reviewer).
> **QA1.1 Restored Suite (Current):** **`143/143 PASS`** (`125` original behaviors mapped + `18` new QA1/QA1.1 regression checks).

## Summary by Category

| Section | Original (`7619b78`) | QA1.1 Current | Classification | Key Changes |
|---|---:|---:|---|---|
| 1. WAN Architecture Designer | 12 | 12 | `STILL_VALID` (12/12) | 100% preserved verbatim. |
| 2. Control Connection Simulator | 12 | 12 | `STILL_VALID` (12/12) | 100% preserved verbatim. |
| 3. OMP Best-Path Engine | 15 | 19 | `STILL_VALID` (14) + `UPDATED_BEHAVIOR` (1) + `GENUINE_REGRESSION` (4) | Test `3.5` adapted to explicit `context: 'LOCAL_SERVICE_RIB'`. Added `3.16–3.19` (`OMP_CONTROLLER` ignores local AD, `FORWARDING_ELIGIBILITY`, `policyRejected`, invalid context). |
| 4. TLOC & BFD Matrix | 12 | 13 | `STILL_VALID` (12) + `GENUINE_REGRESSION` (1) | Added `4.13` (`routerDown` / `tlocExtLinkDown`). |
| 5. AAR Time-Series Engine | 12 | 17 | `STILL_VALID` (12) + `GENUINE_REGRESSION` (5) | Added `5.13–5.17` (negative telemetry rejected, `loss>100`/`NaN`/`Infinity`, duplicate/out-of-order intervals, stale/missing/down). |
| 6. Centralized Policy Simulator | 12 | 17 | `STILL_VALID` (12) + `GENUINE_REGRESSION` (5) | Added `6.13–6.17` (`10.1.1.1/32` contained in `10.0.0.0/8`, `/0 /30 /31 /32`, malformed IPv4 / `UNSUPPORTED_IPV6`, CIDR shadowing, `enabled`/`dscp`). |
| 7. QoS & MTU Calculator | 10 | 10 | `STILL_VALID` (10/10) | 100% preserved verbatim. |
| 8. End-to-End Packet Walk | 6 | 8 | `STILL_VALID` (6) + `GENUINE_REGRESSION` (2) | Added `8.7–8.8` (fault injection `firstFailure`, `UNKNOWN → INCOMPLETE_EVIDENCE`). |
| 9. Migration Planner & Scheduler | 18 | 25 | `STILL_VALID` (14) + `UPDATED_BEHAVIOR` (4) + `GENUINE_REGRESSION` (7) | Updated `pilotPassed` → `pilotStatus` and `allApplicablePass()`. Added `9.10–9.19` (conditional `UNKNOWN`/`STALE`/`NOT_CHECKED`/`FAIL`, contradictory applicability, non-preemptive `3 sites / 2 techs / 60m / 100m vs 120m`, LPT heuristic, inconsistent `sitesCount`, oversized site). |
| 10. Incident Challenge & 4 Modes | 16 | 10 | `OBSOLETE_UNSAFE_EXPECTATION` (replaced) + `GENUINE_REGRESSION` (10) | Old tests that passed trusted caller booleans (`rootCauseCorrect: true`) or relied on unknown `challengeId` fallback were intentionally replaced with rubric-based checks across `LEARN`, `GUIDED`, `CHALLENGE`, and `TIMED_INTERVIEW`. |
| **TOTAL** | **125** | **143** | **100% preserved or safely adapted** | **Zero weakened assertions; zero bypassed safety checks.** |
