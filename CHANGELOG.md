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

## 2026-12-17 • Master Directive Batch 0 Audit & Batch 1 Expansion (`12` Domains, `553` Topics, Triage Simulator, Python Audit Suites)

- **Technical Audit & Source Verification (`TECHNICAL_CORRECTIONS.md`, `SOURCE_VERIFICATION.md`):** Fixed Desktop Markdown exporter (`export_md.cjs`) `### undefined` roadmap phase headings (`phase.name`), eliminated TCP `SYN/SYN-ACK` RTT & single-point `Zero Window` overclaims in `wireshark-tcp-tls-diagnostics` (`core.js`, `core-uk.js`, `core-pl.js`), updated `pan-expedition-hw-refresh` with January 2025 Expedition EOL guidance, and replaced `55` broken (`404`/`403`) + `8` shallow homepage links with live HTTP-200 verified official documentation URLs.
- **2026 Poland/EU Job Market Research (`JOB_MARKET_ANALYSIS.md`) & Gap Analysis (`CONTENT_GAPS.md`, `LAB_VALIDATION.md`):** Documented live 2026 Polish/EU network engineering demand, compensation boundaries (UoP vs B2B), and executable vs simulated lab verification ledger.
- **12th Engineering Domain & +18 Deep Topics (`gaps: 0` EN/UK/PL):** Added `data/cloudnative.js` (`cloud-native` — Kubernetes, Cilium eBPF, Calico MTU, Network SRE), `data/batch1-core-ipv6-tcp.js` (TCP congestion/QUIC/HTTP3/NAT64/OSPFv3), `data/batch1-pan-progression.js` (PAN-OS progression & enterprise firewall migration), `data/batch1-cloud-aruba-ot.js` (AWS TGW/GWLB, Azure vWAN/ER, Multicloud DNS, Aruba EdgeConnect/Warehouse Wi-Fi, IEC 62443 Purdue), and full `uk`/`pl` overlays in `data/i18n/batch1-i18n.js` (`553 / 553` localized topics, `gaps: 0`).
- **Downloadable Python Suites, Branching Troubleshooting Simulator & Global Role Track:** Added `labs/inventory-compliance/` (`7/7` PASS) and `labs/cert-expiry-audit/` (`4/4` PASS), offline 4-stage branching **Troubleshooting-First Simulator** (`#/academy/tshoot`, `5` scenarios in `data/tshoot-sim.js` + `tshoot-sim.js`), Role Track #9 (`Enterprise Global Infrastructure Engineer`), and 6-scenario triple-register **English Leadership Phrasebook** (`data/batch1-global-roles.js`). Updated `fortinet-test.cjs`, `inventory.cjs`, `validate.cjs`, and `browser-test.cjs` cleanly (all 5 suites green).

## 2026-12-17 • Phase 1 Audit Fixes & Batch 2 Major Expansion (`627` Topics, `15` EN/UK/PL Sims, `5` Python Suites, `#/academy/projects`)

- **Reproducible Exporter & Phase 1 Quality Fixes (`export-md.cjs`):** Added [export-md.cjs](export-md.cjs) to repo root; refined FortiOS `7.6.0` (2GB model removal) vs `7.6.3` (global SSL VPN tunnel-mode removal + `Agentless VPN`) accuracy; resolved remaining PL literal titles (`identicalTitle: 0` across all `627` topics); upgraded `fortinet.js` portal links to exact HTTP-200 guide/release-note URLs; added `designBrief` to all Batch 1 topics (`+18`).
- **Curriculum Expansion (`+74` Topics: `553 → 627`, `gaps: 0` EN/UK/PL):** Delivered `15` Palo Alto mastery lessons + `15` `PAN_ADVANCED_EXERCISES` (`data/batch2-paloalto-mastery.js`), `12` AWS/Azure + `8` Aruba lessons (`data/batch2-cloud-aruba.js`), `8` Cisco + `8` Enterprise Security/ADC/SASE/DDI (`data/batch2-cisco-services.js`), and `12` Automation + `6` Kubernetes/Cilium/SRE + `5` Core Architecture lessons (`data/batch2-auto-k8s-core.js`), paired with full UK/PL overlays (`data/i18n/batch2-*.js`, `204/204` new URLs HTTP-200 verified).
- **Simulator, Projects & 5 Python Automation Labs:** Expanded `#/academy/tshoot` to `15` branching scenarios with EN/UK/PL overlays (`data/batch2-tshoot-sim-extra.js`, `data/i18n/batch2-tshoot-i18n.js`, `tshoot-sim.js`), added `#/academy/projects` (`3` Architecture Assignments, `3` Migration Projects, `5` Flawed Config Reviews in `data/batch2-academy-projects.js`), and shipped `5` tested stdlib Python suites (`labs/config-drift-gitops/`, `pre-post-validation/`, `netbox-reconciliation/`, `firmware-lifecycle/`, `health-compliance-reporting/`, `32/32` tests PASS). Split `browser-test.cjs` into `8` batches per origin to prevent Chromium synchronous hash throttling (`16/16` passes).


## 2026-12-17 • Batch 3 — Advanced Multivendor Engineering Expansion (`747` Topics, `30` Sims, `8/8/5` Projects, `15` Python Suites)

- **Curriculum Expansion (`+120` Deep Topics: `627 → 747`, `gaps: 0` EN/UK/PL, `0` Cyrillic in `pl`, `1,900` Unique Prompts Across Banks):** Added [data/batch3-juniper-mastery.js](data/batch3-juniper-mastery.js) (`35 → 65`), [data/batch3-arista-mastery.js](data/batch3-arista-mastery.js) (`30 → 60`), [data/batch3-extreme-mastery.js](data/batch3-extreme-mastery.js) (`25 → 45`), [data/batch3-cloudnative-mastery.js](data/batch3-cloudnative-mastery.js) (`10 → 35`), and [data/batch3-fortinet-mastery.js](data/batch3-fortinet-mastery.js) (`98 → 113`), each paired with complete Ukrainian and Polish overlays (`data/i18n/batch3-*-i18n.js`).
- **30-Scenario EN/UK/PL Troubleshooting Simulator & Expanded Academy Projects:** Expanded `#/academy/tshoot` to `30` branching scenarios (`data/batch3-tshoot-sim-extra.js` + `data/i18n/batch3-tshoot-i18n.js`) and expanded `#/academy/projects` to `8` Architecture Assignments, `8` Migration Projects, and `5` Flawed Config Reviews (`data/batch3-projects-extra.js` + `data/i18n/batch3-projects-i18n.js`).
- **Deep UK/PL Academy Localization:** Added [data/i18n/batch3-cases-roles-i18n.js](data/i18n/batch3-cases-roles-i18n.js) localizing all `40` `PHASE_CASES.slice(8)` incident panels and all `9` `ENGINEERING_ROLES` tracks into Ukrainian and Polish while preserving original English prompts and canonical English CLI commands.
- **5 New Stdlib Python Labs & Validation Suites:** Added `labs/interface-health-analyzer/` (`7/7`), `labs/bgp-policy-validator/` (`6/6`), `labs/evpn-vxlan-consistency/` (`5/5`), `labs/k8s-connectivity-evidence/` (`5/5`), and `labs/migration-readiness-assessor/` (`6/6`), wired into `app.js` `#sec-cli`, `academy.js`, `python-test.cjs`, `validate.cjs`, `inventory.cjs`, and `browser-test.cjs` (`20/20` Chromium runs across `10` hash batches per origin).

## 2026-12-18 • Batch 3.5 Technical QA & Batch 4 Enterprise Security & Application Delivery (`807` Topics, `50` Sims, `39` Panels, `23` `python-test.cjs` Suites)

- **Batch 3.5 Technical QA & Auditor ([content-quality-audit.cjs](content-quality-audit.cjs)):** Remediated Issues A–D (Cilium BGP outbound-only / `cilium.io/v2` GA / OSS BFD accuracy, removed Graceful Restart & ISSU zero-packet-loss claims across Core/Cisco/Arista/Junos, fixed complete Junos SRX Destination NAT + Proxy-ARP + post-DNAT policy in EN/UK/PL) and created automated content quality auditor (`confirmedErrors: 0`, `potentialInconsistencies: 0`).
- **Batch 4 (`+60` Deep Topics in `services`: `48 → 108`, Total: `747 → 807`, `gaps: 0` EN/UK/PL):**
  - Added [data/batch4a-f5-checkpoint.js](data/batch4a-f5-checkpoint.js) (`8` F5 BIG-IP + `8` Check Point R82), [data/batch4b-zscaler-infoblox.js](data/batch4b-zscaler-infoblox.js) (`8` Zscaler SSE + `8` Infoblox DDI), [data/batch4c-cdn-sse-ddi.js](data/batch4c-cdn-sse-ddi.js) (`5` Cloudflare + `3` Akamai + `4` Netskope + `4` BlueCat Integrity), and [data/batch4d-pki-e2e-flows.js](data/batch4d-pki-e2e-flows.js) (`8` Enterprise PKI Lifecycle + `4` End-to-End Packet Flow Scenarios A–D) with complete Ukrainian and Polish overlays (`data/i18n/batch4*.js`, `0` Cyrillic in `pl`).
- **50-Scenario EN/UK/PL Simulator, 39 Interview Panels & 8 New Python Automation Labs:**
  - Expanded `#/academy/tshoot` (`30 → 50` scenarios) and `INTERVIEW_PANELS` (`31 → 39`) via [data/batch4e-tshoot-sim-extra.js](data/batch4e-tshoot-sim-extra.js) and [data/i18n/batch4e-tshoot-sim-i18n.js](data/i18n/batch4e-tshoot-sim-i18n.js).
  - Delivered `8` stdlib-only Python 3.11+ labs under `labs/` (`f5-as3-policy-auditor`, `fw-nat-shadow-analyzer`, `ddi-split-dns-consistency`, `sse-pac-bypass-validator`, `pki-chain-crl-ocsp-auditor`, `e2e-packet-path-tracer`, `cdn-waf-origin-verifier`, `ztna-posture-scim-reconciler` — `41/41` unit tests PASS; `23` `unittest` files / `126` unit tests + `37` fixtures in `python-test.cjs`), wired into `#academy-python-projects` (`54` download links in `browser-test.cjs`).

## 2026-12-18 • Batch 4.5 — Independent Quality Corrections, Auditor Regression Suite & Verified Release Checkpoint

- **CA/B Forum `SC-081v3` & Cilium BGP Corrections:** Updated `svc-pki-short-lived-47day-governance` (exact `200d/200d`, `100d/100d`, `47d/10d` schedule + Private PKI exemptions) and `cn-cilium-bgp-lbipam-tor-integ` + Scenario 50 (`ETP: Local` convergence, ECMP, GR stale routes, OSS GoBGP BFD limits) across EN/UK/PL.
- **Infoblox NIOS 9.0 CLI, Batch 4 URL Ledger & UI `.name` Fix:** Repaired Infoblox CLI commands (`set traffic_capture` / `show status` / `show db_replication`), replaced remaining `404`/generic links across `109` Batch 4 URLs ([SOURCE_VERIFICATION.md](SOURCE_VERIFICATION.md)), fixed missing `.name` on Batch 4A–4D categories/subcategories + defensive fallback in `app.js`, and flagged WAF `406`/login/SPA portals honestly.
- **Content Quality Auditor Tests & 60-Topic Sample Review:** Fixed `INVALID_CIDR`, `INCONSISTENT_IP_ADDRESSING`, and `MISSING_LAB_PREREQUISITES` checks in [content-quality-audit.cjs](content-quality-audit.cjs); added [content-quality-audit.test.cjs](content-quality-audit.test.cjs) (`20/20` PASS); completed [TECHNICAL_SAMPLE_REVIEW.md](TECHNICAL_SAMPLE_REVIEW.md) (`60` topics / `5 × 12` domains, fixing `5` version/URL mismatches).
- **Honest Scope Accounting & Batch 5 Prep:** Updated [CONTENT_GAPS.md](CONTENT_GAPS.md) + created [SERVICES_EXPANSION_BACKLOG.md](SERVICES_EXPANSION_BACKLOG.md) (`108` topics complete vs `~213` long-term target) and [CISCO_EXPERT_BACKLOG.md](CISCO_EXPERT_BACKLOG.md) (Batch 5 roadmap across `32` Cisco competencies).

## 2026-12-18 • Batch 5A — Cisco Enterprise Campus, Hardware/ASIC, StackWise/SVL, L2/Optics/PoE, Lifecycle & C9500 Capstone (`847` Topics, `70` Sims, `45` Panels, `31` Python Suites)

- **SVL, DAD & xFSU Accuracy Fixes (EN/UK/PL):** Repaired `stackwise-svl-dad`, `cisco-c9500-c9600-svl-dad`, and `issu-xfsu-upgrades` across EN, UK, and PL overlays (separated 1-member vs all-SVL cuts, removed Cat 9K BFD DAD & intermediate-L2 DAD claims, clarified default Recovery Reload vs `dual-active recovery-reload-disable` and `1G`/breakout/`SFP-10G-T-X` SVL limits, and enforced `activate xfsu commit` / `show xfsu eligibility`).
- **+40 Deep Cisco Topics (`cisco: 87 → 127`, `gaps: 0` EN/UK/PL):** Added [data/batch5a-cisco-hw-internals.js](data/batch5a-cisco-hw-internals.js), [data/batch5a-cisco-stack-svl.js](data/batch5a-cisco-stack-svl.js), [data/batch5a-cisco-l2-phys-poe.js](data/batch5a-cisco-l2-phys-poe.js), and [data/batch5a-cisco-lifecycle-ops.js](data/batch5a-cisco-lifecycle-ops.js) with full UK/PL overlays (`data/i18n/batch5a-*.js`, `+160` Q&As, `+80` fault playbooks, `56/56` live HTTP `200` official docs URLs).
- **Simulator (`50 → 70`), Capstone/Campaign (`9 / 9 / 6`), Panels (`39 → 45`), Calculators & 8 Python Labs:** Added [data/batch5a-cisco-sims.js](data/batch5a-cisco-sims.js), [data/batch5a-cisco-capstone-panels.js](data/batch5a-cisco-capstone-panels.js), [cisco-tools.js](cisco-tools.js) (`#/academy/cisco` Hub + `7` offline calculators + interactive STP drills), and `8` stdlib Python 3.11+ labs under `labs/cisco-*` (`0` `__pycache__`), wired cleanly for publication.
- **Phase A Release Hardening (`c9k-ha-svl-c9500-48y4c-blueprint` & Calculators):** Separated C9500-48Y4C standalone pre-formation setup (`switch 1 priority` / `switch 1 renumber 2` in Privileged EXEC + local `1/0/*` CONFD/ROMMON persistence prior to cold reload) from post-formation merged `2/0/*` MEC/ePAgP (`6` labeled CLI blocks A–F across EN/UK/PL + `cfg-rev-cisco-xfsu-svl-fhs` `vlan 4094` cleanup) and upgraded [cisco-tools.js](cisco-tools.js) + [cisco-tools.test.cjs](cisco-tools.test.cjs) (`15/15` boundary & negative tests PASS).
