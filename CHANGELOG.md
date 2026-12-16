# 2026-12-15

- Added Academy navigation and separate English practice tracks. Preserved original vendor, roadmap and drill URLs.
- Added 100 role-specific predicted questions, timed rounds, self-assessment, review scheduling, readiness breakdown and English career rehearsal.
- Added weekly practical assignments with two linked capstones and selectable time allocations.
- Added personal notes, JSON progress transfer, registry checks and isolated browser smoke tests.
- Corrected skip-link behavior to focus main content without changing the route.
- Added a 30-day PAN-OS case sequence paired with the original 15 lessons.

## 2026-12-15 • Incident curriculum

- Added incident tracks in every original domain and dedicated cloud, automation and application service domains. Included 30 whiteboard briefs, searchable case navigation and an English override in Interview Drill.
- Added runnable offline Python exercises, two FRRouting starter configurations and configuration recovery guidance.
- Corrected partial progress imports after quota failure. Added browser tests for success, failure and restoration. Split browser routing tests into batches to avoid Chrome hash throttling.
- Added source review inventory and explicit English fallback tracking. The original course materials and progress keys remain intact.

- Added scheduled exercise links, 20 timed interview panels, a 40-question diagnostic exam, recent history and paginated global search including Academy plans.
- Added localized category navigation, Catalyst lifecycle, AOS-CX handover, PAN branch operations, Linux forwarding labs and in-page downloads. Corrected executable fixture headers and verified import recovery after a failed storage write.

- Expanded FortiManager change control with six cases covering drift, mappings, scope and restore decisions. Added seven Fabric Engine service migration cases. Increased route test partitioning to three batches per environment.

## 2026-12-16 • Cisco ENCOR Principal Expansion & Repo Hygiene

- Added 5 Principal-level Cisco ENCOR topics (3 new subcategories) to `data/cisco.js` (`estimatedHours: 58`, now 5 categories / 14 subcategories / 22 base topics): `cisco-cef-cam-tcam-paths`, `cisco-enterprise-arch-intervlan`, `cisco-iosxe-qos-mqc`, `cisco-eigrp-dual-wide-metrics`, and `cisco-pbr-fhrp-nsf-sso`, plus full Ukrainian (`data/i18n/cisco-uk.js`) and Polish (`data/i18n/cisco-pl.js`) translations.
- Integrated all 5 new Cisco ENCOR topics into Weeks 2, 3, and 4 of `data/roadmap.js` (now 86 mapped study items) with matching `uk` and `pl` overlays (`data/i18n/roadmap-uk.js`, `data/i18n/roadmap-pl.js`).
- Updated `.gitignore` to exclude `Cisco Enterprise Network Core Technologies Course/`, `*.tar`, `node_modules/`, and `.DS_Store`.
- Updated `inventory.cjs` baseline assertion (`106` → `111`) and regenerated `INVENTORY.md` (511 total topics, 1,122 topic interview Q&As, 1,069 config/CLI blocks, 560 troubleshooting playbooks, 511 labs, 71 design briefs).

## 2026-12-16 • Cisco review and multilingual incident practice

Added six scored evidence reviews, linked five multilingual ENCOR trace exercises to incidents, repaired Cisco references and enabled thirteen more localized lessons per language. Corrected the inventory baseline and distinguished written exercises from device runs.

## 2026-12-16 • Phase 3 Technical Audit, Incident Integration & Governance

- Completed independent technical audit of Cortex ENCOR/Phase 3 changes (`TECHNICAL_REVIEW.md`, `ENCOR_COVERAGE.md`, `technical-verification.json` covering 338 URLs and 60 ENCOR lessons across 8 modules).
- Wired the 5 unwired Phase 3 modules (`phase-fortinet.js`, `phase-cross.js`, `phase-identity.js`, `phase-fabric.js`, `phase-roles.js`) into `index.html`, rendered all 36 `PHASE_CASES.slice(8)` incident investigations with collapsed root-cause reveals on topic pages (`#sec-phase-incidents`), added lab classification badges (`Executable`, `Virtual appliance`, `Hardware-dependent`, `Simulated`, `Architecture worksheet`), and rendered all 8 `ENGINEERING_ROLES` tracks in `#/academy/career`.
- Extended `validate.cjs` and `browser-test.cjs` to enforce schema, route, and DOM checks for all 44 `PHASE_CASES` and 8 `ENGINEERING_ROLES`.
- Added persistent AI collaboration governance (`AGENTS.md`, `AI_HANDOFF.md`) and published checkpoint `9ccc845`.

## 2026-12-16 • 100% EN/UK/PL Topic Localization, Cross-Vendor Glossary & Career Gap Analysis

- Added 13 verified `data/i18n/phase2-*.js` modules translating all `387` remaining topics into professional Ukrainian (`uk`) and Polish (`pl`) while preserving canonical English CLI, code, protocol names, and acronyms (`774 → 0` translation gaps across all `519` topics / `11` domains).
- Added `data/glossary.js` (`30` cross-vendor terms in EN/UK/PL with direct topic links) wired into `#/academy/library/glossary` (`library.js`), plus automatic `#sec-related` prerequisite and cross-vendor topic navigation in `app.js`.
- Added `CAREER_GAP_ANALYSIS.md` for European Senior Network Engineer & Network Security Engineer hiring readiness and synchronized `DEVELOPMENT_PLAN.md`, `AI_HANDOFF.md`, `PROGRESS.md`, `INVENTORY.md`, and `README.md`.

## 2026-12-16 • Phase 3 100% Completion (`535` Topics, `48` Incidents, 3 New Labs & Competency Matrix)

- Added `16` missing deep vendor topics (`data/phase3-cisco-deep.js`, `phase3-pan-deep.js`, `phase3-aruba-deep.js`, `phase3-fortinet-deep.js`) plus full Ukrainian and Polish overlays (`data/i18n/phase3-cisco-pan-i18n.js`, `phase3-aruba-forti-i18n.js`), maintaining `gaps: 0` across all `535` topics.
- Expanded `data/phase-cross.js` to `48` `PHASE_CASES` and built 3 downloadable executable lab bundles (`labs/bgp-leak/`, `labs/netdevops/`, `labs/pcaps/`) verified by `python-test.cjs`.
- Added the interactive `14 × 5` Competency Readiness Matrix (`#competency-readiness-matrix` in `career.js`) with portable JSON export/import validation in `academy.js`.
