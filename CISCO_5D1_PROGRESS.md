# Batch 5D.1 — Cisco Catalyst SD-WAN Expert Masterclass (`CISCO_5D1_PROGRESS.md`)

## 2026-12-20 · Batch 5D.1 QA2 in progress

Current development branch `feature/batch-5d1-qa` started this checkpoint at `2fb67a1`. Earlier notes below are historical. See [QA2 status and validation](SDWAN_FINAL_QA_REPORT.md).
Resume with the source matrix and full lesson overlays. The 125 UK and 125 PL catalog summaries in `data/i18n/batch5d1-sdwan-summaries.js` contain titles and design briefs. Reuse these fields when completing each standard overlay. Keep CLI identical, use cliTitles, compare array lengths and verify every translated field. The 40 incidents, eight designs, five migrations, ten panels and fourteen topology packages already exist. Review them in place. Stay on 5D.1.


> **Checkpoint Date:** 2026-12-20
> **Base Published Commit (`origin/main`):** `72bf939` (`72bf93992b6b0e15286075c72d01059de126b32e` — Batch 5C.4 QA + Lab Center 2.0 + 12-Week Practical Path).
> **External Backup Created:** `C:\Users\maste\Learning_Network_Engineer_backups\pre-batch5d1-1228.tar` (`773,620,736` bytes).
> **Git State:** `main` is at `7619b78` (initial Batch 5D.1 EN + 15 Python labs). **Batch 5D.1-QA1 critical fixes** are committed and pushed ONLY on branch **`feature/batch-5d1-qa`** (see [SDWAN_5D1_INDEPENDENT_QA.md](SDWAN_5D1_INDEPENDENT_QA.md)). Do NOT merge into `main` until remaining UK/PL & simulator QA tasks finish.

## Completed & Verified Components

### 1. Core English Curriculum (`125` New Topics, `500` Unique Q&As)
All 5 modular files under `cisco` → `sdwan-expert-masterclass` passed syntax, uniqueness (ID, title, lowercase Q&A), `reviewDate: '2026-12-19'`, `Simulated evidence (Device tested: 0)`, and `https://` reference URL validation (`BAD_REFS: 0`, `dupCount: 0`, `missingFields: []`):

| Module | Topics | Q&As | CLI Blocks | Troubleshooting |
|---|---:|---:|---:|---:|
| `data/batch5d1-sdwan-arch-components.js` | 25 | 100 | 50 | 50 |
| `data/batch5d1-sdwan-vpn-tloc-omp.js` | 25 | 100 | 50 | 50 |
| `data/batch5d1-sdwan-routing-policy.js` | 25 | 100 | 50 | 50 |
| `data/batch5d1-sdwan-aar-qos-sec.js` | 25 | 100 | 50 | 50 |
| `data/batch5d1-sdwan-mrf-cloud-ops.js` | 25 | 100 | 50 | 50 |
| **Batch 5D.1 EN Total** | **125** | **500** | **250** | **250** |

Repository totals after EN integration: **`1,353` topics** (`cisco`: **`633`**).

### 2. Interactive Engineering Workbench (`#/academy/sdwan`)
- **`sdwan-tools.js`**: 10 deterministic offline tools (EN/UK/PL UI):
  1. WAN Architecture Designer
  2. Control Connection Simulator (DTLS/TLS/NAT/PKI)
  3. OMP Route Selection Engine (Tie-Breaker + ECMP)
  4. TLOC & BFD Matrix Simulator
  5. AAR Time-Series & Brownout Oscillation Engine
  6. Centralized Policy Simulator (Rule Shadowing Detection)
  7. QoS, IPsec Overhead, MTU & TCP MSS Calculator
  8. End-to-End Packet Walk (5 flows)
  9. Fail-Safe Multi-Site Migration & Change Planner (`MANDATORY`/`CONDITIONAL`, `HOLD_INVALID_EXEMPTION`, zero-mandatory-passed guard)
  10. Senior Incident Challenge Scorer (zero-probe guess capped `<=35`, deduplication, invalid probe & disruptive penalties)
- **`sdwan-tools.test.cjs`**: **`125/125 PASS`** (`LOCALLY EXECUTED`).

### 3. Executable Offline Python 3.11+ Stdlib Labs (`15` Directories, `97/97` Tests PASS)
All 15 labs under `labs/sdwan-*` include `README.md`, main `.py`, `sample_input.json`, and `test_*.py` (`PYCACHE=0`, `VERIFY_FALSE=0`):
- `sdwan-device-inventory` (`7/7`), `sdwan-control-connections` (`6/6`), `sdwan-cert-expiry` (`6/6`), `sdwan-omp-reconciler` (`6/6`), `sdwan-tloc-consistency` (`5/5`), `sdwan-bfd-analyzer` (`6/6`), `sdwan-sla-monitor` (`6/6`), `sdwan-aar-selector` (`6/6`)
- `sdwan-loop-prevention` (`7/7`), `sdwan-policy-consistency` (`7/7`), `sdwan-vpn-segmentation` (`7/7`), `sdwan-qos-planner` (`7/7`), `sdwan-wan-cost-optimizer` (`6/6`), `sdwan-migration-readiness` (`9/9`, fail-closed `ALL NOT_APPLICABLE -> NO_GO`), `sdwan-config-drift` (`6/6`)

### 4. Integration & Practical Path
- **`practical-path.js`**: Added optional **8-week Catalyst SD-WAN track** (`SDWAN_8WEEK_TRACK`, preserving the 12-week track). `lab-center.test.cjs`: **`32/32 PASS`**.
- **`data/lab-registry.js`**: Regenerated via `node generate-lab-registry.cjs` → **`127` entries** (`12` workbenches + `108` real `labs/` dirs + `7` planned).
- Wired into `index.html`, `academy.js` (`#/academy/sdwan` + 15 Python download triplets), `app.js` (topic CTA link), and `python-test.cjs`.

## Remaining Work to Finalize Batch 5D.1 (Paused Due to Low Quota: 7%)
1. **EN → UK/PL i18n overlays** for all 125 `sdwan5d1-*` topics (`data/i18n/batch5d1-sdwan-*-i18n.js`, `0` gaps, `0` Cyrillic in `pl`, zero `cliConfigs` inside overlays).
2. **40 branching 4-stage `TSHOOT_SIM_SCENARIOS`** (`data/batch5d1-sdwan-sims.js` + UK/PL overlays).
3. **8 Architecture Capstones + 5 Migration Projects + 10 Interview Panels** (`data/batch5d1-sdwan-capstone-panels.js` + UK/PL overlays).
4. **Add `#/academy/sdwan` assertion in `browser-test.cjs`**, bump counts in `validate.cjs`, then run full QA suite: `validate.cjs`, `inventory.cjs`, `content-quality-audit.cjs`, `python-test.cjs`, `fortinet-test.cjs --report`, `browser-test.cjs`.
5. **Generate remaining docs & bundles**: `SDWAN_TECHNICAL_REFERENCE.md`, `SDWAN_SOURCE_MATRIX.md`, `SDWAN_LAB_MATRIX.md`, `SDWAN_SIMULATOR_QA_REPORT.md`, update governance docs, regenerate Desktop `Senior_Network_Engineer_Knowledge_Base_EN.md`, build SHA-256 verified `FULL_VERIFICATION_BUNDLE_Batch_5D1.md`.
