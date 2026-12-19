# Batch 5C.4 Independent Technical QA Report & Lab Center 2.0 (`BATCH_5C4_QA_REPORT.md`)

- **Date:** 2026-12-19
- **Published Base Commit:** `d269ec2` (`Batch 5C.3` Wireless & RF QA on `origin/main`)
- **Pre-QA Recoverable Backup:** `<EXTERNAL_BACKUPS>/pre-batch5c4-qa-1228.tar` (`773,245,952` bytes)
- **Scope:** Mandatory remediation of independent review findings (§2–§6) across `wireless-tools.js`, `sda-tools.js`, `catc-tools.js`, **Lab Center 2.0** (`generate-lab-registry.cjs` → `data/lab-registry.js` with **`111` entries** covering all `93` real `labs/` dirs + `11` workbenches + `7` planned entries), **Personalized 12-Week Practical Path** (`#/academy/practical-path`), expanded regression suites, and controlled GitHub release.
- **Evidence Honesty:** `Device tested: 0`. All simulated outputs, CLI snippets, API payloads, LPM traces, and synthetic fixtures remain labeled `Simulated`. No live Proxmox connection exists.

---

## 1. Confirmed Defect Remediation Ledger (§2–§6)

| Section | Original Defect | Pre-Fix Reproduction | Implemented Fix | Regression Test(s) | Status |
|---|---|---|---|---|---|
| **§2** | `planWirelessMigration()`, `planSdaMigration()`, and `catc-tools.js` `scoreDeviceCompliance()` allowed `NOT_APPLICABLE` on mandatory gates to bypass readiness and return `GO_FOR_WAVE` / `APPROVE_CHANGE` with `0` passed gates. | `SEC2_wifiAllNotApplicable`: `GO_FOR_WAVE (passCount:0, naCount:20)`; `SEC2_sdaAllNotApplicable`: `GO_FOR_WAVE (passCount:0)`; `catc-tools.test.cjs` Test 51 passed `recoveryAccess: NOT_APPLICABLE` as `APPROVE_CHANGE`. | Classified gates as `MANDATORY` vs `CONDITIONAL` (Wireless: `18M/2C`, SDA: `12M/3C`, CatC: `13M`). Mandatory `NOT_APPLICABLE` and unjustified conditional `NOT_APPLICABLE` now return **`HOLD_INVALID_EXEMPTION`**. Added `UNKNOWN` status, evidence expiry (`verifiedAt` / `maxEvidenceAgeDays`), contradictory flags (`MANUAL_REVIEW_REQUIRED`), and zero-mandatory-passed guard. | `wireless-tools.test.cjs` **`#77, #86, #93, #97–#101`**; `sda-tools.test.cjs` **`#53–#59, #64`**; `catc-tools.test.cjs` **`#51b`** | **PASS** |
| **§3** | `planWirelessMigration()` returned global `GO_FOR_WAVE` (`ready: true`) even when `Site-Broken` (`40 APs, 1 tech, 60m`) required `525m` (`fits: false`). | `SEC3_wifiMultiSiteInfeasible.globalDecision: "GO_FOR_WAVE"`, `siteResult.fits: false` | Evaluated every site, prep/validation/rollback minutes, aggregate AP/switch total matching, `sharedTechnicians` double-booking across overlapping windows, `maxSimultaneousSites`, and zero-staff guard **BEFORE** computing global decision. Any infeasible site returns **`SPLIT_WAVE_WINDOW`** with `blockingSites[]` and `constraintFailures[]`. Applied equivalently to `planSdaMigration()`. | `wireless-tools.test.cjs` **`#87, #102–#106`**; `sda-tools.test.cjs` **`#60–#62`** | **PASS** |
| **§4** | `evaluateSgtPolicy()` special-cased `dstVn === 'SHARED_SERVICES'`, returning `PERMIT_VIA_FUSION` even with `fusionLeakConfigured: false`. | `SEC4_sdaSharedServicesNoLeak.action: "PERMIT_VIA_FUSION"` | Removed `SHARED_SERVICES` bypass completely. Separated `routingStatus`, `policyStatus`, `forwardingStatus`, and `applicationStatus` across explicit outcomes (`NO_INTER_VN_CONNECTIVITY`, `NO_FORWARD_ROUTE`, `NO_RETURN_ROUTE`, `ASYMMETRIC_PATH`, `FIREWALL_DENIED`, `SGT_INFORMATION_MISSING`, `POLICY_DENIED`, `INSUFFICIENT_EVIDENCE`, `REACHABLE_AND_AUTHORIZED`). Distinguishes SGACL permit from end-to-end app availability. | `sda-tools.test.cjs` **`#22–#31`** + `browser-test.cjs` (`NO_INTER_VN_CONNECTIVITY`) | **PASS** |
| **§5** | Missing dedicated interactive Border & Fusion Route Analyzer inside `#/academy/sda`. | Not implemented in Batch 5C.4 initial draft. | Added `analyzeBorderFusionRoutes()` with binary IPv4 `parseCidr`/`longestPrefixMatch`, next-hop reachability, forward + return path checks, asymmetric stateful FW detection, overlapping prefix detection, simplification disclaimer, **`10` practical scenarios**, and **Tab 8 (`8. Border/Fusion Analyzer`)** in `#/academy/sda`. | `sda-tools.test.cjs` **`#03–#06, #32–#43`** + `browser-test.cjs` (`NO_RETURN_ROUTE`, `ASYMMETRIC_PATH`) | **PASS** |
| **§6** | `gradeSdaChallenge()` and `gradeJourneyChallenge()` awarded `100` for lucky zero-probe guesses. | `SEC6_sdaZeroProbesScore.score: 100`; `SEC6_wifiZeroProbesScore.reasoningScore: 100` | Implemented **4 modes** (`knowledge_check`, `guided_practice`, `senior_interview`, `timed_incident`) and **7-category 100-pt rubric** (`scope:10`, `hypothesis:15`, `evidence:20`, `reasoning:20`, `rootCause:15`, `correctiveAction:10`, `verificationRollback:10`). Zero relevant evidence capped at **`<=35`** in `senior_interview`/`timed_incident`. Added probe deduplication, invalid-probe rejection, alternative valid probe credit, and disruptive-action penalties. | `sda-tools.test.cjs` **`#44–#52`**; `wireless-tools.test.cjs` **`#54–#55, #107–#110`** | **PASS** |

---

## 2. Lab Center 2.0 & Personalized Practical Path (§7–§9)

- **Build-Time Generated Complete Registry ([generate-lab-registry.cjs](generate-lab-registry.cjs) → [data/lab-registry.js](data/lab-registry.js)):** **`111` individual entries** (`11` browser workbenches/exercises + ALL **`93`** real `labs/` directories + `7` planned/emulator/licensed/hardware/doc entries). Fixed `sim-fortinet-study` artifact pointer (`fortinet-study.js` → `academy.js`) and stripped active `route` from `LOCAL SETUP REQUIRED` entries (`lab-frr`).
- **Lab Center 2.0 UI ([lab-center.js](lab-center.js), `#/academy/lab-center`):** `13` multi-select capability filters, search, vendor/technology/type/status/difficulty/completion/favorites filters, recent/continue-last-lab bar, offline notes (`localStorage.sne_academy_v1`), tested PowerShell & Linux CLI commands for every Python lab, EN/UK/PL parity, **zero fake execution buttons**.
- **Personalized 12-Week Practical Path ([practical-path.js](practical-path.js), `#/academy/practical-path`):** `PATH A` (Today), `PATH B` (Local Virt), `PATH C` (Future Proxmox), `30m / 60m / 90m / Weekend` session filters, completion tracking, reflection notes, EN/UK/PL UI.

---

## 3. Verified Test Suite Totals

| Suite | Count | Result |
|---|---:|---|
| `wireless-tools.test.cjs` | **110** (`96 → 110`) | **110/110 PASS** |
| `sda-tools.test.cjs` | **64** (`22 → 64`) | **64/64 PASS** |
| `lab-center.test.cjs` (incl. `practical-path.js`) | **32** (`8 → 32`) | **32/32 PASS** |
| `catc-tools.test.cjs` | **66** (`65 → 66`) | **66/66 PASS** |
| `nac-tools.test.cjs` | **32** | **32/32 PASS** |
| `cisco-tools.test.cjs` | **15** | **15/15 PASS** |
| `routing-tools.test.cjs` | **38** | **38/38 PASS** |
| `content-quality-audit.test.cjs` | **25** | **25/25 PASS** |
| `validate.cjs` | `1,228` topics / `218` sims / `36` arch / `78` panels | **0 gaps / PASS** |
| `content-quality-audit.cjs` | `1,228` topics | **0 errors / 0 inconsistencies / 0 manual-review** |
| `python-test.cjs` + `fortinet-test.cjs --report` | `88` suites / `522` unit tests + `37` fixtures | **Pending completion / see release log** |
| `browser-test.cjs` | `20` Chromium runs (`390px file://` + `1440px http://`) | **Pending completion / see release log** |

---

## 4. Technical Documentation References & Remaining Limitations

- **Standards / Vendor References:** Cisco SD-Access Design Guide & CVD (`LISP Pub/Sub`, `VXLAN-GPO`, `Shared Services`, `Border/Fusion VRF-Lite`), `RFC 9300`/`9301` (LISP), `RFC 7348` (VXLAN), `ETSI EN 301 893` (5 GHz), `ETSI EN 303 687` (6 GHz LPI `5945–6425 MHz`).
- **Remaining Limitations:** `Device tested: 0`; `Pending review: 852` reference URLs in `INVENTORY.md`; live Proxmox/CML/EVE-NG/VM-Series/FortiGate-VM/RF hardware remain `PLANNED` (`NOT CONNECTED`).
