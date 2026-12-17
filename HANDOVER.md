# Development Handover Ledger (`HANDOVER.md`)

Structured continuation ledger per **Master Development Directive**.

- **Active Phase / Batch:** `Phase 1 Audit + Phase 2 Backup + Batch 2 Major Curriculum, Simulator, Projects & Python Automation Expansion` — **Complete (Validated Locally; NOT pushed to GitHub)**
- **Queued Continuation Batches:** `Batch 3+` (Juniper/Arista/Extreme depth, `cloud-native` `10 → 25+`, FortiOS `7.6.3+` IPsec-TCP-443/ZTNA migration runbooks, deep UK/PL overlays on `PHASE_CASES` & `ARCHITECTURE_ASSIGNMENTS` detail lists)
- **Git Base Checkpoint:** `a13b8cd` (External non-repo backups stored outside repository: `<EXTERNAL_BACKUP_DIR>/pre-directive-a13b8cd.tar`, `pre-batch2-553-checkpoint.tar`, `pre-release-627-checkpoint.tar`)
- **Last Completed Task:**
  - Verified Phase 1 checkpoint audit & resolved all findings (reproducible `export-md.cjs`, FortiOS `7.6.0` vs `7.6.3` accuracy, NIST SP 800-207 HTTP `200`, `identicalTitle: 0` across all topics, Batch 1 `designBrief` completion, strengthened `fortinet-test.cjs`).
  - Added **`+74` deep enterprise lessons** (`553 → 627` topics, `1,453` topic Q&As / `+213` new prompts, `169` design briefs, `204/204` new URLs HTTP-200 verified, `gaps: 0` EN/UK/PL): PAN-OS (`+15` + `15` `PAN_ADVANCED_EXERCISES` in `#/academy/pan`), AWS/Azure (`+12`), Aruba (`+8`), Cisco (`+8`), Services F5/CheckPoint/Zscaler/Infoblox (`+8`), Automation (`+12`), K8s/Cilium/SRE (`+6`), Core Architecture (`+5`).
  - Delivered **`5` downloadable stdlib Python automation suites** (`labs/config-drift-gitops/`, `pre-post-validation/`, `netbox-reconciliation/`, `firmware-lifecycle/`, `health-compliance-reporting/`, `32/32` unit tests PASS on `python3.15`).
  - Expanded `#/academy/tshoot` from `5` to **`15` branching scenarios** with full EN/UK/PL translations (`tshoot-sim.js` + `batch2-tshoot-i18n.js`).
  - Delivered `#/academy/projects` (`batch2-academy-projects.js`) containing **`3` Architecture Assignments, `3` Migration Projects, and `5` Flawed Config Reviews**.
  - Regenerated Desktop Markdown (`~/Desktop/Senior_Network_Engineer_Knowledge_Base_EN.md`, `54,748` lines, `4.64` MB, `627/627` topics, `0` `### undefined`).
- **Exact Next Continuation Point (Batch 3):**
  1. Expand `juniper` (`35 -> 50`), `arista` (`30 -> 45`), `extreme` (`25 -> 35`), and `cloud-native` (`10 -> 25`) with genuine deep architectural and troubleshooting topics (`gaps: 0` EN/UK/PL).
  2. Add dedicated end-to-end FortiOS `7.6.3+` SSL-VPN-to-IKEv2-TCP-443/ZTNA migration runbooks and offline Python validation scripts.
  3. Extend full `uk`/`pl` localization to nested arrays inside `ARCHITECTURE_ASSIGNMENTS`, `MIGRATION_PROJECTS`, `CONFIG_REVIEWS`, `PHASE_CASES`, and `ENGINEERING_ROLES`.
- **Preservation Constraints (Mandatory):**
  - Never rename or remove existing vendor IDs, topic IDs, `ROLE_DECK` (`100`) / `PAN_PATH` (`30`) / `WEEKS` (`12`) indices, or `localStorage` keys (`sne_hub_*`, `sne_academy_v1`, `sne_tshoot_sim_v1`).
  - Never alter legacy baseline `interviewQA[].q` prompts asserted by `fortinet-test.cjs` against `6fac746`.
  - Keep `cliConfigs[].code` strictly untouched in English across all language overlays (`en`, `uk`, `pl`) and preserve 100% offline `file://` `<script defer>` loading with zero `fetch()` calls.
  - Explicitly separate simulated command/PCAP outputs from live device/executed Python results.
  - **Do not push to GitHub** unless the user explicitly requests publication; never commit `Cisco Enterprise Network Core Technologies Course/` or `*.tar`.
- **Mandatory Validation Commands (Windows PowerShell):**
  ```powershell
  node validate.cjs
  node inventory.cjs
  $env:PYTHON='python3.15'; node python-test.cjs
  $env:PYTHON='python3.15'; node fortinet-test.cjs --report
  node browser-test.cjs
  ```
