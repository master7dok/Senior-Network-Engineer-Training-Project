# Batch 5D.1-QA1 — Independent Technical Corrections Report (`SDWAN_5D1_INDEPENDENT_QA.md`)

> **Date:** 2026-12-20
> **Branch:** `feature/batch-5d1-qa` (branched from `main` at `7619b7838b728c5179c3eecbb6f793f0d464128e`)
> **Scope:** Quality-first remediation of critical defects found by independent review in `sdwan-tools.js`, `academy.js`, `labs/sdwan-migration-readiness/check_readiness.py`, and `browser-test.cjs`.

## 1. Confirmed Defects Remediated

| # | Area | Original Defect & Reproduction | Correction Implemented | Regression Test | Result |
|---:|---|---|---|---|---|
| 1 | **OMP Best-Path (`selectOmpBestPath`)** | Compared locally significant `adminDistance` universally across remote WAN Edges. | Separated contexts (`OMP_CONTROLLER`, `OMP_WAN_EDGE`, `LOCAL_SERVICE_RIB`, `RIB_INSTALLATION`, `FORWARDING_ELIGIBILITY`). `OMP_CONTROLLER` disables local AD comparison (`adUsed: false`) and returns `installedInRib: null`. Added `policyRejected` & `bfdUp` filtering + interactive Tab 3 route table editor. | `sdwan-tools.test.cjs` `3.1–3.6` | **PASS** |
| 2 | **Policy Prefix Matching (`simulateCentralPolicy`)** | String equality failed containment (`10.1.1.1/32` missed `10.0.0.0/8` DROP and hit `seq 20` ACCEPT). | Implemented strict unsigned 32-bit `parseIpv4CidrStrict()` + `cidrContains()`. Rejects malformed IPv4/masks and explicitly flags IPv6 (`UNSUPPORTED_IPV6`). Updated shadowing detection to use CIDR containment, added `enabled` & `dscp` matching, and built interactive Tab 6 policy editor. | `sdwan-tools.test.cjs` `6.1–6.5` | **PASS** |
| 3 | **Incident Challenge (`scoreSdwanChallenge` & Tab 10)** | UI hardcoded `rootCauseCorrect: true`, `fixSafe: true`, `rollbackStated: true`. `challengeId: "bad"` returned `65 SENIOR_SOLID`. | Rejected unknown `challengeId` (`UNKNOWN_CHALLENGE`). Ignored unknown probes (`ignoredUnknownProbes`). Removed trusted caller booleans; scoring derives strictly from submitted rubric option IDs across 7 categories totaling 100 (`scope/hyp/evidence/reasoning/rootCause/remediation/verifyAndRollback`). Zero evidence strictly caps score `<= 35`. Rebuilt Tab 10 with real radio/checkbox inputs and 4 modes (`LEARN`, `GUIDED`, `CHALLENGE`, `TIMED_INTERVIEW`). | `sdwan-tools.test.cjs` `10.1–10.5` | **PASS** |
| 4 | **Migration Planner (`planSdwanMigration` & Tab 9 + Python)** | Applicable `CONDITIONAL` gates marked `FAIL` bypassed to `GO_FOR_WAVE`. UI hardcoded `pilotPassed: true` and used one bulk dropdown. Python allowed `mandatory=True` + `NOT_APPLICABLE` if not all gates were N/A. | Applicable `CONDITIONAL` `FAIL` now blocks with `HOLD_FAILED_GATE`. Added `pilotStatus` (`PASS`/`FAIL`/`NOT_RUN` → `HOLD_PILOT_FAILURE` / `GO_FOR_PILOT`). Added per-site schedule feasibility (`sites[]` with prep/work/val/rollback vs window → `SPLIT_WAVE_WINDOW`). Built individual dropdowns for every gate in Tab 9. Aligned `labs/sdwan-migration-readiness/check_readiness.py`. | `sdwan-tools.test.cjs` `9.1–9.5` + `test_readiness.py` `9/9 OK` | **PASS** |
| 5 | **AAR Telemetry Validation (`evaluateAarTimeSeries`)** | Negative `latencyMs: -1, lossPct: -1, jitterMs: -1` returned `PREFERRED_IN_SLA`. | Rejected negative/out-of-bounds/`NaN`/`Infinity` metrics (`INVALID_TELEMETRY`), rejected duplicate intervals (`DUPLICATE_INTERVAL`), warned on out-of-order samples, and distinguished `HEALTHY`/`DEGRADED`/`DOWN`/`STALE`/`UNKNOWN`/`INSUFFICIENT_EVIDENCE`. Never treats missing/stale data as healthy. | `sdwan-tools.test.cjs` `5.1–5.6` | **PASS** |
| 6 | **Packet Walk (`walkSdwanPacket`)** | Returned static flow strings regardless of forwarding faults. | Added dynamic dependency evaluation (`localRoute`, `ompRoute`, `tlocResolved`, `bfdUp`, `policyDecision`, `mtuOk`, `natState`, `securityInspection`, `returnRoute`, `appAvailable`) reporting `outcome`, `firstFailure`, and `missingEvidence` separately. Added Tab 8 interactive fault selectors. | `sdwan-tools.test.cjs` `8.1–8.3` | **PASS** |
| 7 | **Route Registration (`academy.js` + `sdwan-tools.js`)** | Real Chromium test caught `#/academy/sdwan` silently falling back because `tracks.sdwan` and `window.renderSdwanTools` were missing. | Added `sdwan` entry to `academy.js` `tracks` and attached `root.renderSdwanTools = renderSdwanTools` in `sdwan-tools.js`. Verified all 10 tabs + EN/UK/PL + zero Cyrillic in PL in headless Chromium (`browser-test.cjs`). | `browser-test.cjs` `#/academy/sdwan` | **PASS** |

## 2. Validation Summary (Updated Batch 5D.1-QA1.1)
- `node sdwan-tools.test.cjs`: **`143/143 PASS`** (restored full original 125-test coverage + QA1/QA1.1 regressions; see [SDWAN_REGRESSION_TRACEABILITY.md](SDWAN_REGRESSION_TRACEABILITY.md)).
- `python3.15 -B -m unittest discover -s labs/sdwan-migration-readiness -v`: **`9/9 OK`** (aligned applicable conditional `UNKNOWN` → `NO_GO`).
- `node validate.cjs`: **PASS** (`1,353` topics, `missing: 0`, `gaps: 250`).
- **QA1.1 fixes added on `feature/batch-5d1-qa`:**
  - Conditional gates marked `APPLICABLE` with `NOT_CHECKED`/`UNKNOWN`/`STALE`/`REQUIRES_REVIEW`/`FAIL` now strictly block `GO_FOR_WAVE`.
  - Contradictory `applicability`/`state` pairs return `HOLD_INVALID_EXEMPTION`.
  - Deterministic non-preemptive LPT per-technician scheduler (`scheduleNonPreemptiveSites`): `3 sites × 60m / 2 techs` yields `makespanMin: 120` → `SPLIT_WAVE_WINDOW` at 100m, `GO_FOR_WAVE` at 120m.
  - Real 4 challenge modes (`LEARN`, `GUIDED`, `CHALLENGE`, `TIMED_INTERVIEW`) with single-timer cleanup, hint penalty, timeout flag, and `localStorage.sne_academy_v1` attempt history.

## 3. Remaining Tasks (Not Started Due to Quota Limit ~9%)
- Full EN→UK/PL translation wave for the 125 `sdwan5d1-*` topics (`gaps: 250`).
- 40 branching 4-stage `TSHOOT_SIM_SCENARIOS`, 8 architecture capstones, 5 migration projects, 10 interview panels.
- Line-by-line claim audit against live Cisco release guides in `SDWAN_SOURCE_MATRIX.md`.
- Deepen `browser-test.cjs` shard-0 check investigation.
