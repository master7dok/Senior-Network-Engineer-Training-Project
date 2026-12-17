# AI Session Handoff (`AI_HANDOFF.md`)

- **Current Git Branch:** `main` (`origin/main` left untouched — **NO `git push` executed** per user directive)
- **Starting Checkpoint:** `a13b8cd` (External non-repo backups: `<EXTERNAL_BACKUP_DIR>/pre-batch2-553-checkpoint.tar` and `pre-directive-a13b8cd.tar`)
- **Active Environment:** Antigravity / Gemini — Phase 1 Checkpoint Audit + Phase 2 Backup + **Batch 2 Major Multi-Domain Curriculum, Simulator, Projects & Python Automation Expansion**
- **Companion Summary:** See [HANDOVER.md](HANDOVER.md) for the exact next task and continuation rules.

## 1. Content & Features Completed Through Batch 2 (`2026-12-17`)

- **Phase 1 Audit Fixes & Reproducible Exporter ([export-md.cjs](export-md.cjs)):**
  - Moved Markdown exporter into repo root (`export-md.cjs` with `--out` / `--desktop`, `Senior_Network_Engineer_Knowledge_Base_EN.md` gitignored); regenerated Desktop knowledge base (`54,748` lines, `4.64` MB, `627/627` topics, `0` `### undefined`).
  - Corrected FortiOS SSL-VPN timeline (`7.6.0` removed tunnel + web mode on `<=2 GB` RAM models; `7.6.3` removed tunnel mode globally across all models + renamed web mode to `Agentless VPN`) across `fortinet.js`, `fortinet-uk.js`, `fortinet-pl.js`, `TECHNICAL_CORRECTIONS.md`, and `SOURCE_VERIFICATION.md`.
  - Replaced generic `/product/...` portal links in `fortinet.js` with exact HTTP-200 guide/release-note URLs in `fortinet-links.txt`, confirmed `https://csrc.nist.gov/publications/detail/sp/800-207/final` returns HTTP `200`, fixed the remaining 2 literal PL titles (`identicalTitle: 0`), enriched all 18 Batch 1 topics with `designBrief`, and tightened `fortinet-test.cjs` baseline vendor assertions.
- **Batch 2 Curriculum Expansion (`+74` Topics: `553 → 627`, `gaps: 0` EN/UK/PL):**
  - [data/batch2-paloalto-mastery.js](data/batch2-paloalto-mastery.js) + [data/i18n/batch2-pan-i18n.js](data/i18n/batch2-pan-i18n.js): **15 PAN-OS topics** (`pan-sp3-session-lifecycle` … `pan-branch-ngfw-lifecycle-project`) + **`15` `PAN_ADVANCED_EXERCISES` (`31–45`)** rendered in `#/academy/pan`; `45/45` live HTTP 200 URLs.
  - [data/batch2-cloud-aruba.js](data/batch2-cloud-aruba.js) + [data/i18n/batch2-cloud-aruba-i18n.js](data/i18n/batch2-cloud-aruba-i18n.js): **12 AWS & Azure topics** + **8 HPE Aruba topics** (`VSX`, `VSF`, `EVPN`, `Central`, `AOS-10`, `802.11k/v/r`, `ClearPass EAP-TLS/UBT`); `53/53` live HTTP 200 URLs.
  - [data/batch2-cisco-services.js](data/batch2-cisco-services.js) + [data/i18n/batch2-cisco-services-i18n.js](data/i18n/batch2-cisco-services-i18n.js): **8 Cisco topics** (`SVL`, `EVPN`, `CoPP`, `RPKI`, `TI-LFA`, `ISE PSN/CoA`, `SD-WAN`) + **8 Services topics** (`F5 LTM/GTM/iRules`, `Check Point R82 ClusterXL/Maestro`, `Zscaler ZIA/ZPA`, `Infoblox NIOS/DNSSEC`); `39/39` live HTTP 200 URLs.
  - [data/batch2-auto-k8s-core.js](data/batch2-auto-k8s-core.js) + [data/i18n/batch2-auto-k8s-core-i18n.js](data/i18n/batch2-auto-k8s-core-i18n.js): **12 Automation topics** + **6 K8s/Cilium/SRE topics** + **5 Core Architecture topics**; `67/67` live HTTP 200 URLs.
- **5 Downloadable Offline Python Projects (`32/32` Python `3.15` PASS), 15-Scenario EN/UK/PL Simulator & `#/academy/projects`:**
  - `labs/config-drift-gitops/` (`7/7`), `labs/pre-post-validation/` (`7/7`), `labs/netbox-reconciliation/` (`6/6`), `labs/firmware-lifecycle/` (`6/6`), `labs/health-compliance-reporting/` (`6/6`).
  - [data/batch2-tshoot-sim-extra.js](data/batch2-tshoot-sim-extra.js) + [data/i18n/batch2-tshoot-i18n.js](data/i18n/batch2-tshoot-i18n.js) + [tshoot-sim.js](tshoot-sim.js): `15` EN/UK/PL branching scenarios in `#/academy/tshoot`.
  - [data/batch2-academy-projects.js](data/batch2-academy-projects.js) + `#/academy/projects` in [academy.js](academy.js): `3` `ARCHITECTURE_ASSIGNMENTS`, `3` `MIGRATION_PROJECTS`, and `5` `CONFIG_REVIEWS`.

## 2. Current Verified Inventory (`validate.cjs` / `inventory.cjs`)

- **Domains / Topics:** `12` domains, `137` categories, `208` subcategories, **`627 / 627`** topics genuinely translated across EN, UK, and PL (`gaps: 0`, `identicalTitle: 0`, `identicalOverview: 0`, `cyrillicPl: 0`, `missing: 0`).
- **Content Totals:** `1,301` CLI/config blocks, `1,453` topic interview Q&As (`1,624 / 1,624` unique prompts across all banks), `627` labs/exercises, `784` troubleshooting playbooks, `169` design briefs, `48` `PHASE_CASES`, `9` `ENGINEERING_ROLES`, `15` `TSHOOT_SIM_SCENARIOS`, `15` `PAN_ADVANCED_EXERCISES`, `3` `ARCHITECTURE_ASSIGNMENTS`, `3` `MIGRATION_PROJECTS`, `5` `CONFIG_REVIEWS`, `6` `ENGLISH_LEADERSHIP_PHRASEBOOK` items, `86/86` roadmap items, `14` lab directories.

## 3. Exact Next Continuation Point (Batch 3)

- **Next Queue Item (Batch 3):** Expand under-represented vendors (`juniper`, `arista`, `extreme` EVPN Type-5 / RoCEv2 ECN/PFC / SPB-ISIS), add FortiOS `7.6.3+` SSL-VPN -> IKEv2/ZTNA enterprise migration casebooks, expand `cloud-native` (`10 → 25+`), and translate deep checklist items in `ARCHITECTURE_ASSIGNMENTS` / `MIGRATION_PROJECTS` / `PHASE_CASES` / `ENGINEERING_ROLES` into `uk`/`pl`.
- **Environmental Limitations:** Live vendor hardware and Docker/Containerlab Linux kernel namespaces cannot run directly on Windows 11 (`labs/linux/`, `labs/frr/`, `labs/ospf-mtu/mtu.clab.yml`, `labs/bgp-leak/bgp-leak.clab.yml`); all CLI/GUI/simulator outputs remain clearly labeled `Simulated evidence` unless locally executed in Python `3.15`.
