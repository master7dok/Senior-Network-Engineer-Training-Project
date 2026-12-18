# Implementation order (`DEVELOPMENT_PLAN.md`)

1. Preserve baseline routes, `localStorage` keys, `ROLE_DECK` (`100`) / `PAN_PATH` (`30`) / `WEEKS` (`12`) indices, offline `file://` compatibility, and canonical CLI blocks.
2. Maintain parity across `12` engineering domains (`807` topics), `86` roadmap items, `48` `PHASE_CASES`, `9` `ENGINEERING_ROLES`, `50` EN/UK/PL `TSHOOT_SIM_SCENARIOS`, `39` `INTERVIEW_PANELS`, `15` `PAN_ADVANCED_EXERCISES`, `8` `ARCHITECTURE_ASSIGNMENTS`, `8` `MIGRATION_PROJECTS`, `5` `CONFIG_REVIEWS`, and `100%` EN/UK/PL localization (`gaps: 0`, `cyrillicPl: 0`).
3. Verify every hardware/release-sensitive claim against official vendor documentation in `SOURCE_VERIFICATION.md`, `TECHNICAL_CORRECTIONS.md`, `CONTENT_QUALITY_REPORT.md`, `TECHNICAL_REVIEW.md`, and `technical-verification.json`.
4. Enforce automated QA (`node validate.cjs` + `node content-quality-audit.cjs` + `node python-test.cjs` + `node fortinet-test.cjs --report` + `node browser-test.cjs`) prior to committing Batch 4+ updates.

## Completed Checkpoints Through Batch 3.5 + Batch 4 (`2026-12-18`)

- **Phase 1 Audit Fixes & Reproducible Exporter (`export-md.cjs`):** Fixed FortiOS `7.6.0` (2GB model removal) vs `7.6.3` (global tunnel-mode removal + `Agentless VPN`), verified NIST SP 800-207 (`HTTP 200`), eliminated PL literal title matches (`identicalTitle: 0`), enriched Batch 1 `designBrief`, moved Markdown exporter into repo root (`export-md.cjs`), and strengthened `fortinet-test.cjs`.
- **Batch 2 (`+74` Topics: `553 → 627`):** Palo Alto (`+15` + `PAN_ADVANCED_EXERCISES`), Cloud AWS/Azure (`+12`), Aruba (`+8`), Cisco (`+8`), Services (`+8`), Automation (`+12`), Cloud-Native (`+6`), Core (`+5`), `15` sims, `3/3/5` academy projects, and `5` Python automation suites (`32/32` PASS).
- **Batch 3 (`+120` Topics: `627 → 747`):** Juniper (`35 → 65`), Arista (`30 → 60`), Extreme (`25 → 45`), Cloud-Native (`10 → 35`), Fortinet (`98 → 113`), `30` EN/UK/PL sims, `8/8/5` academy projects, UK/PL `PHASE_CASES`/`ENGINEERING_ROLES`, and `5` offline stdlib Python suites (`29/29` PASS).
- **Batch 3.5 Technical QA & Automated Auditor (`content-quality-audit.cjs`):** Remediated Cilium BGP outbound-only / `v2` GA / OSS GoBGP BFD nuances, removed Graceful Restart / ISSU absolute zero-drop claims, fixed Junos SRX complete Destination NAT + Proxy-ARP + post-DNAT policy (`junos-srx-nat-source-dest-static`), and verified `0` `confirmedErrors` / `0` `potentialInconsistencies` across all topics.
- **Batch 4 Enterprise Security & Application Delivery (`+60` Topics in `services`: `48 → 108`, Total: `747 → 807`):**
  - `F5 BIG-IP` (`+8`), `Check Point R82` (`+8`), `Zscaler / SSE` (`+8`), `Infoblox NIOS / Universal DDI` (`+8`), `Cloudflare` (`+5`), `Akamai` (`+3`), `Netskope` (`+4`), `BlueCat Integrity` (`+4`), `Enterprise PKI Lifecycle` (`+8`), and `End-to-End Packet Flow Scenarios A–D` (`+4`), all with EN/UK/PL overlays (`gaps: 0`).
  - Expanded `#/academy/tshoot` (`30 → 50` EN/UK/PL scenarios), `INTERVIEW_PANELS` (`31 → 39`), and added `8` stdlib-only Python 3.11+ suites (`41/41` unit tests PASS; `23` suites / `126` unit tests in `python-test.cjs`).

## Active Backlog (Batch 5+ Next Priorities)

1. **Linux VM Containerlab & Hardware Validation:** Execute `labs/ospf-mtu/mtu.clab.yml`, `labs/bgp-leak/bgp-leak.clab.yml`, and `labs/linux/link.sh` on a Docker/Containerlab Linux host alongside optional licensed hardware appliance checks.
2. **Depth-First Expansion for Remaining Domains (`CONTENT_GAPS.md`):** Deepen `cisco`, `palo-alto`, `aruba`, `core-engineering`, `cloud`, and `automation` toward long-term mastery targets without shallow padding.
