# Cisco ACI Engineering Workbench & Multi-Site Wave 0 QA Report (`ACI_SIMULATOR_QA_REPORT.md`)

> **Date:** 2026-12-21 · **Batch:** `5D.3 — Cisco ACI Expert Masterclass`
> **Workbenches Audited:**
> - **Pre-Flight Wave 0 (`multisite-tools.js`):** `multisite-tools.test.cjs` (**`204/204 PASS`**, exit `0`)
> - **New Batch 5D.3 (`aci-tools.js` `#/academy/aci`, 12 tools):** `aci-tools.test.cjs` (**`253/253 PASS`**, exit `0`, incl. `3` live JS-vs-Python cross-checks)
> - **Curriculum & Artifacts (`aci-5d3.test.cjs`):** **PASS** (exit `0`)
> - **Chromium 4-Mode Offline Suite (`browser-test.cjs`):** **`42/42 PASS`** (`6m14s`, exit `0`)
> **Evidence Honesty Rule:** All APIC/NX-OS `moquery`, `acidiag`, `show zoning-rule`, `show system internal actrl prefix`, `ftriage`, ELAM, and REST payloads are synthetic educational data (`Simulated evidence`, `Device tested: 0`, `Emulator tested: 0`). Neither controller `200 OK` nor green contract `POLICY_PERMITTED` proves end-to-end data-plane reachability.

---

## 1. Pre-Flight Wave 0 Independent QA Review of `multisite-tools.js` (`196/196` -> `204/204 PASS`)

Before implementing Cisco ACI tooling, an independent defect scan of `multisite-tools.js` reproduced and resolved 5 concrete UI/engine consistency defects and added regression tests `13.1`–`13.8` in `multisite-tools.test.cjs`:

1. **Blank/Whitespace Numeric Input Coercion (`toNum`):** Whitespace strings (`'   '`) coerced via `Number()` to `0`, bypassing missing-input guards in DCI/GIR/DR functions. Fixed `toNum` to check `.trim() === ''` and return `NaN`, forcing blank GIR readiness timers to fail closed as `INSUFFICIENT_EVIDENCE`.
2. **Tab 8 GIR UI Controls (`#ms-gir-rt`, `#ms-gir-bver`, `#ms-gir-mon`, `#ms-gir-cmp`):** UI omitted 4 mandatory verification gates so defaults allowed unverified `GO`. Added explicit checkboxes defaulting `false` (fail-closed until verified).
3. **Tab 9 DR UI & Failback Guards:** `primaryPrechecksPassed` previously read `#ms-dr-sto`, `#ms-dr-fw`/`#ms-dr-net`/RTO/RPO inputs were missing from DOM, `firewallStateSynced` defaulted `true` during `firewall-cluster-failure`, and strict failback dependency checks (`strictFailbackDeps`) were added.
4. **Tool 5 `simulateMultiSiteRoutePropagation`:** Added explicit `returnPathVerified` guard and ensured `bgwReoriginationEnabled: false` cannot report `INSTALLED`.
5. **Tab 1 Shared-SRLG Correlation Toggle (`#ms-shared-srlg`):** Exposed cross-carrier shared-SRLG selection in DOM so UI operators test non-independent failure domains directly.

---

## 2. Interactive Cisco ACI Workbench Coverage (`aci-tools.js`, `253/253 PASS`)

All 12 tools are 100% offline vanilla ES6+ UMD (`zero fetch`, `zero eval`, `zero external dependencies`, safe DOM escaping across `EN`/`UK`/`PL`):

| Tool # | Function / Engine | Verified Capabilities, Fail-Closed Logic & Cross-Checks |
|---:|---|---|
| 1 | `designAciFabric` + SVG (`renderAciFabricSvg`) | EuroForge Pod/Spine/Leaf/APIC quorum modeling (`APIC-ALPHA-01..03`, `TEP 10.0.0.0/16`, `Infra VLAN 3967`), separates minority read-only APIC quorum from active Leaf/Spine data-plane forwarding; renders interactive inline SVG diagram |
| 2 | `exploreApicMit` (`APIC_MIT_OBJECTS`) | Navigates `fvTenant`, `fvCtx`, `fvBD`, `fvAp`, `fvAEPg`, `vzBrCP`, `vzSubj`, `vzFilter`, `vzEntry`, `l3extOut` with DN/RN hierarchy, GUI-to-MIT mapping, and operational vs configuration state distinction |
| 3 | `validateAccessPolicyChain` | Audits `SwitchProfile -> InterfaceProfile -> IPG -> AAEP -> Domain -> VLAN Pool` + `fvRsDomAtt`/`fvRsPathAtt`; distinguishes `VALID_PROGRAMMED`, `BROKEN_DEPENDENCY`, `CONFLICTING_POLICY`, `INSUFFICIENT_EVIDENCE` (detects Fault `F0467`, infra VLAN `3967` overlap); **cross-checked** vs `check_access_policies.py` (`14.1`) |
| 4 | `designTenantModel` | Evaluates `VRF`, `Bridge Domain` (`unicastRoute`, `arpFlood`, `unkMacUcastAct`), `EPG`, and `Subnet` (`private`/`public`/`shared`) topology correctness (`Tenant != VRF`, `EPG != VLAN`, `BD != 1 VLAN`) |
| 5 | `simulateAciContract` (`ACI_POLICY_CHALLENGES`, `34` challenges) | Evaluates `pcTag`, `vzBrCP` scope (`application-profile`/`context`/`tenant`/`global`), VRF `pcEnfPref`, filter reverse/bidirectional rules, and non-NGFW stateless caveats; **cross-checked** vs `evaluate_contract_matrix.py` (`14.2`) |
| 6 | `simulateEndpointLearning` | Models `normal-local`, `vmotion-move` (bounce), `silent-host`, `aged-out` (`900s`/`300s`), `out-of-subnet-ip` (`limitIpLearnToSubnet`), `rogue-ep-flap` (`F2958`), `duplicate-ip` (`F2797`), COOP Oracle synchronization |
| 7 | `walkAciPacket` (`ACI_PACKET_WALKS`, `31` walks) | Step-by-step interactive hop inspector (`bypassesSpine`, L2 local vs Spine COOP Proxy, L3Out, Service Graph PBR, Multi-Pod/Multi-Site) + Challenge Mode next-stage grading |
| 8 | `simulateL3Out` (`ACI_L3OUT_SCENARIOS`, `21` scenarios) | Separates BGP/OSPF route adjacency (`enforceRtctrl`) from `External EPG` `import-security` `pcTag` assignment and bidirectional `zoning-rule` / return-route verification |
| 9 | `runApicApiWorkshop` (`APIC_API_STAGES`) | Interactive offline synthetic `moquery` <-> APIC REST POST/GET JSON & Python stdlib templates marked offline synthetic (no live credentials/APIC hosts) |
| 10 | `runAciConsole` (`ACI_CONSOLE_MISSIONS`, `21` missions) | Target-scoped simulated APIC & NX-OS switch CLI console (`APIC-ALPHA-01`, `ALPHA-LEAF-101/102`, `ALPHA-SPINE-101`, `ALPHA-BL-105`, `WAN-RTR-01`) with diagnostic probe scoring and root-cause reveal |
| 11 | `evaluateAciMigrationPlan` (`ACI_MIGRATION_TYPES`) | Change-readiness gate (`GO`, `HOLD`, `NO_GO`, `INSUFFICIENT_EVIDENCE`, `UNSUPPORTED_MODEL`), enforces `configExportP` backup + tested rollback + APIC quorum + even/odd `maintMaintGrp` guard; `contradictoryFlags` cleanly preserves `backupAvailable` while failing closed on `rollbackFeasible`; **cross-checked** vs `check_aci_migration.py` (`14.3`) |
| 12 | `scoreAciIncidentCommander` (`ACI_INCIDENT_CASES`, `6` cases) + UI | Timed 7-dimension senior incident command engine (`Challenge`, `Guided`, `Learn`, `Timed Interview`), caps zero-evidence score `<= 35`, locks duplicate submit, persists to `localStorage.sne_academy_v1.aciHistory`, full `EN`/`UK`/`PL` DOM (`0` Cyrillic in `pl`) |

---

## 3. Curriculum, Python Labs & Chromium 4-Mode Browser Verification

- **`aci-5d3.test.cjs` (PASS, exit `0`):** Verified `130` `aci5d3-*` topics across `10` subcategories (`12,12,14,15,15,14,15,10,10,13`), `130` comparison tables, `263` CLI blocks, `520` unique Q&As, `260` unique troubleshooting symptoms, `15` `ACI Connection Workflow #01..#15`, `25` `ACI Contract Policy Exercise #01..#25`, `30` `ACI Packet Walk #01..#30`, `10` `ACI L3Out Blueprint #01..#10`, max pairwise overview Jaccard `0.236`, `50` sims (`aci-sim-374..423`), `12` arch capstones (`arch-aci-*`), `8` migrations (`mig-aci-*`), `15` interview panels (`aci-panel-123..137`), `4` enriched legacy ACI lessons (`cisco-aci-multipod-l3out`, `aci-arp`, `aci-contract`, `aci-l3out`), `18` `labs/aci-*` + `sim-aci-tools` in `data/lab-registry.js` (`205` total), `10` `ACI_10WEEK_TRACK` weeks (`501..510`), and full `EN`/`UK`/`PL` parity (`0` `cliConfigs` in i18n, `0` Cyrillic in `pl`).
- **`python-test.cjs` (`PYTHONDONTWRITEBYTECODE=1`, exit `0`, `0` `__pycache__`):** `163` `unittest` suites (`1,111` total tests) + `37` inline checks = `200` `PASS` entries (including all `18` new `labs/aci-*` suites: `159` observed unit tests PASS).
- **`browser-test.cjs` (`42/42 PASS`, `6m14s`, exit `0`):** `1440 file-desktop passed`, `390 http-mobile passed`, `20` × `390 passed` (`file://`), `20` × `1440 passed` (`http://`). Explicitly tested: `#/academy/tshoot` (`423` scenarios + `aci-sim-423` full pass), `#/academy/projects` (`84` arch + `40` mig + `534` download links incl. `labs/aci-*`), `aci5d3-arch-principles-traditional-vs-aci` `EN`/`UK`/`PL` + untouched CLI, `#/academy/aci` (`#aci-tools-root`, SVG in Tab 1, tabs `2..12`, `/100` Tab 12 submit, `uk`/`pl` with `0` Cyrillic in `pl`), `#/academy/lab-center` (`205` entries), and `#/academy/practical-path` (`aci10` = `10` weeks).
