# Implementation order (`DEVELOPMENT_PLAN.md`)

1. Preserve baseline routes, `localStorage` keys, `ROLE_DECK` (`100`) / `PAN_PATH` (`30`) / `WEEKS` (`12`) indices, offline `file://` compatibility, and canonical CLI blocks.
2. Maintain parity across `12` engineering domains (`627` topics), `86` roadmap items, `48` `PHASE_CASES`, `9` `ENGINEERING_ROLES`, `15` EN/UK/PL `TSHOOT_SIM_SCENARIOS`, `15` `PAN_ADVANCED_EXERCISES`, `3` `ARCHITECTURE_ASSIGNMENTS`, `3` `MIGRATION_PROJECTS`, `5` `CONFIG_REVIEWS`, and `100%` EN/UK/PL topic localization (`gaps: 0`).
3. Verify every hardware/release-sensitive claim against official vendor documentation in `SOURCE_VERIFICATION.md`, `TECHNICAL_CORRECTIONS.md`, `TECHNICAL_REVIEW.md`, and `technical-verification.json`.
4. Follow `JOB_MARKET_ANALYSIS.md`, `CONTENT_GAPS.md`, and `CAREER_GAP_ANALYSIS.md` priorities for Batch 3+ deep expansion without duplicating existing lessons or weakening validation assertions.

## Completed Checkpoints Through Batch 2 (`2026-12-17`)

- **Phase 1 Audit Fixes & Reproducible Exporter (`export-md.cjs`):** Fixed FortiOS `7.6.0` (2GB model tunnel+web removal) vs `7.6.3` (global tunnel-mode removal + `Agentless VPN`) accuracy, verified NIST SP 800-207 (`HTTP 200`), eliminated the final 2 PL literal title matches (`identicalTitle: 0`), enriched all 18 Batch 1 topics with `designBrief`, moved the Markdown exporter into repo root (`export-md.cjs`), and strengthened `fortinet-test.cjs` baseline vendor assertion.
- **Batch 2 Multi-Domain Curriculum (`+74` Topics: `553 → 627`, `gaps: 0` EN/UK/PL):**
  - Palo Alto (`+15` topics + `PAN_ADVANCED_EXERCISES` `31–45`), Cloud AWS & Azure (`+12`), HPE Aruba (`+8`), Cisco (`+8`), Enterprise Security/ADC/SASE/DDI (`+8`), Network Automation (`+12`), Kubernetes/Cilium/SRE (`+6`), Core Enterprise Architecture (`+5`).
- **Downloadable Offline Python Suites (`+5` Projects, `32/32` PASS), Interactive Simulator (`15` Scenarios in EN/UK/PL) & Academy Projects (`#/academy/projects`):**
  - Delivered `config-drift-gitops`, `pre-post-validation`, `netbox-reconciliation`, `firmware-lifecycle`, `health-compliance-reporting`, localized all `15` branching scenarios in `tshoot-sim.js` + `batch2-tshoot-i18n.js`, and added `3` Architecture Assignments, `3` Migration Projects, and `5` Flawed Config Reviews.

## Active Backlog (Batch 3+ Next Priorities)

1. **Batch 3 — Juniper (`35`), Arista (`30`) & Extreme (`25`) Advanced Engineering:** Expand Junos EVPN Type-5 / SRX MNHA / Mist Marvis, Arista EOS 400G/800G RoCEv2 ECN/PFC & CloudVision Studios, and Extreme Fabric Engine SPB-ISIS conversions.
2. **Batch 3 — Deepen `cloud-native` (`10 → 25+`) & FortiOS `7.6.3+` Operational Runbooks:** Add Istio ambient vs Cilium service mesh, eBPF XDP filtering, and end-to-end FortiGate SSL-VPN -> IKEv2 TCP/443 & ZTNA production migration runbooks.
3. **Batch 4 — Full UK/PL Overlays for Academy Challenge Text Cards:** Translate detailed deliverables/rubrics inside `ARCHITECTURE_ASSIGNMENTS` / `MIGRATION_PROJECTS` / `CONFIG_REVIEWS`, plus `PHASE_CASES` & `ENGINEERING_ROLES` cards (preserving English CLI/HCL blocks).
4. **Batch 5 — Linux VM Containerlab & Screen-Reader Audit:** Execute `mtu.clab.yml`, `bgp-leak.clab.yml`, and `labs/linux/link.sh` on a Docker/Containerlab Linux host and run manual keyboard/screen-reader usability checks alongside `browser-test.cjs`.
