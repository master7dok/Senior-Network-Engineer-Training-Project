# Multi-Site, DCI & NDFC Simulator QA Report (`MULTISITE_SIMULATOR_QA_REPORT.md`)

> **Date:** 2026-12-21 · **Workbenches Audited:** `multisite-tools.js` (`#/academy/multisite`, `10` tools) + `multisite-tools.test.cjs` (**`204/204 PASS`** after Wave 0 Batch 5D.3 QA remediation) & Batch 5D.2C Wave 0 review of `evpn-tools.js` (`evpn-tools.test.cjs` **`188/188 PASS`**)
> **Evidence Honesty Rule:** All device topologies, NDFC 5-state objects, REST API payloads, BGW tracking matrices, and DR dependency models are offline synthetic simulations (`Device tested: 0`, `Emulator tested: 0`). Never treats BGP receipt or NDFC compliance as proof of end-to-end data-plane health.

## 0. Batch 5D.3 Pre-Flight Wave 0 Remediation (`multisite-tools.js`: `196/196` -> `204/204 PASS`)
Confirmed and resolved 5 subtle defects in `multisite-tools.js` UI/engine parity + added regression tests `13.1`–`13.8`:
1. **`toNum` whitespace coercion:** Empty or whitespace-only numeric inputs (`'   '`) coerced via `Number()` to `0`, bypassing missing-input validation in GIR/DCI/Dr evaluators; fixed to return `NaN` on blank strings so blank GIR timers cleanly fail closed (`INSUFFICIENT_EVIDENCE`).
2. **Tab 8 GIR UI gating:** `#ms-gir-rt`, `#ms-gir-bver`, `#ms-gir-mon`, and `#ms-gir-cmp` were omitted from the DOM panel, causing unverified defaults to yield `GO`; exposed explicit verification checkboxes defaulting `false` (fail-closed until verified).
3. **Tab 9 DR UI & failback guards:** `primaryPrechecksPassed` was wired to `#ms-dr-sto` instead of an explicit `#ms-dr-pre` input, `#ms-dr-fw`/`#ms-dr-net`/RTO/RPO inputs were missing, `firewallStateSynced` defaulted `true` during `firewall-cluster-failure`, and strict failback dependency validation was added (`strictFailbackDeps`).
4. **Tool 5 `simulateMultiSiteRoutePropagation`:** Added `returnPathVerified` verification gate and ensured `bgwReoriginationEnabled: false` cannot report `INSTALLED`.
5. **Tab 1 shared-SRLG UI:** Added `#ms-shared-srlg` correlation toggle across Carriers A and B so UI users can test non-independent physical failure domains directly.

## 1. Pre-Flight Wave 0 Independent EVPN QA Review (`evpn-tools.js`: `188/188 PASS`)
Resolved 5 confirmed technical/simulator defects from Batch 5D.2B plus regression tests (`13.1`–`13.8`):
1. `exploreVxlanEncapsulation`: explicitly separated `ipMtuOverheadBytes` (`50B`/`70B` IP MTU basis) from `wireFrameOverheadBytes` (`64B`/`84B` full Ethernet wire frame incl. outer Eth + outer dot1q + FCS).
2. `simulateRdRtImport`: strict IPv4 octet (`0–255`), `0.0.0.0:0`, and ASN/assigned-number range checks; excluded invalid `importRts`; added fail-closed `INSUFFICIENT_EVIDENCE` when `nextHopReachable`/`vniPresent` is `'unknown'`/`null`; flagged `targetVrf` tenant context mismatches.
3. `simulateMacMobility`: enforced `vni <= 16777215`, rejected non-monotonic event timestamps (`INVALID_EVENT_ORDER`), pointed `stale-remote-cache` accurately to `previousLocation`, and rejected contradictory self-stale caching on `currentLocation`.
4. `evaluateEvpnReachability`: added contradictory state detection (`physicalLink=fail && underlayAdjacency=ok`, etc.) and explicit `missingReturnPathEvidence`.
5. `EVPN_CONSOLE_MISSIONS`: separated pure Spine RR outputs (no NVE/VLAN MAC table) from VTEP leaves/borders (excluded self IP from `show nve peers`) and added cross-device symptom correlation.
- Also fixed all `25` Batch 5D.2B `informationalWarnings` (`1,183` -> `1,157`) and enriched `nxos-msite`.

## 2. Interactive Multi-Site Workbench Coverage (`multisite-tools.test.cjs`: `196/196 PASS`)

| Tool # | Engine / Function | Verified Behaviors, Fail-Closed Logic & Cross-Checks |
|---:|---|---|
| 1 | `designMultiSiteTopology` + SVG | 2/3-site EuroForge modeling, shared-SRLG correlation (`SRLG-FIBER-NORTH/SOUTH`), carrier-independence warning when sharing SRLG, link/BGW/site/ISN-RS outage isolation; **cross-checked** vs `audit_srlg_diversity.py` (`12.2`) |
| 2 | `calculateDciCapacityAndReplication` | Exact `bits`, `bytes`, decimal `GB` (`10^9`), binary `GiB` (`2^30`), `Mbps`, `Gbps` math; overhead, headroom, competing traffic, failure shortfall, explicit `drRecoveryWarning`; **cross-checked** vs `plan_dci_capacity.py` (`12.1`) |
| 3 | `simulateBgwFailure` + `BGW_FAILURE_SCENARIOS` (`32`) | Stateful evaluation of fabric/DCI tracking, `dciAdvertisePip`, peer BGW health, failure & recovery order hazards, explicit `INSUFFICIENT_EVIDENCE` when config/timers unspecified |
| 4 | `walkInterSitePacket` (`8` presets) | Same-site flows bypass BGW; stretched L2VNI vs Symmetric L3VNI; stateful NGFW asymmetric drop; Challenge Mode `predictedNextStage` grading |
| 5 | `simulateMultiSiteRoutePropagation` | Separates `bgpControlPlaneReceived` & `rtImported` from `INSTALLED` / `UNUSABLE` / `INSUFFICIENT_EVIDENCE` |
| 6 | `simulateNdfcIntentCompliance` | Maintains 5 separate objects (`intended`, `generated`, `deployed`, `running`, `operational`); partial fail, CLI drift, reconcile; proves `In-Sync` != `Healthy` |
| 7 | `simulateNdfcApiWorkflow` | 10 offline synthetic REST workflow stages marked `[SYNTHETIC EDUCATIONAL ENDPOINT]`, refuses external hosts/secrets |
| 8 | `evaluateMaintenanceReadiness` | GIR gate returning `GO`, `HOLD`, `NO_GO`, `INSUFFICIENT_EVIDENCE`, `UNSUPPORTED_MODEL`; stale/missing/contradictory evidence blocks `GO`; **cross-checked** vs `check_gir_readiness.py` (`12.3`) |
| 9 | `simulateDrDecision` | Models `8` `DR_FAILURE_TYPES`, RTO/RPO, blocks `declare-restored` without storage/DB/DNS/app/firewall proof |
| 10 | `scoreIncidentCommander` + UI | `6` timed incidents, `<= 35` zero-evidence cap, duplicate lock, EN/UK/PL DOM rendering (`0` Cyrillic in `pl`), XSS escaping, `localStorage.sne_academy_v1.multisiteHistory` isolation |

## 3. Curriculum & Browser 4-Mode Verification
- **`multisite-5d2c.test.cjs`:** **PASS** (exit `0`): `86` topics across `8` subcategories, `84` comparison tables, `172` CLI blocks, `344` unique Q&As, `172` unique tshoot symptoms, `24` packet walks (`#01..#24`), `30` DR failure cases (`#01..#30`), max pairwise overview Jaccard similarity `0.256`, `40` sims (`ms-sim-334..373`), `10` arch designs, `8` migrations, `12` interview panels (`ms-panel-111..122`), full EN/UK/PL parity (`0` `cliConfigs` in i18n, `0` Cyrillic in `pl`), enriched `nxos-msite`, `15` Python labs (`labs/multisite-*`) + `#/academy/multisite` in `data/lab-registry.js`, and `8` `MULTISITE_8WEEK_TRACK` weeks.
- **`browser-test.cjs` (4 modes):** **PASS (`42/42`, `6m30s`)** — `1440 file-desktop passed`, `390 http-mobile passed`, `20` × `390 passed` (`file://`), and `20` × `1440 passed` (`http://`). Explicitly verifies `#/academy/multisite` (all 10 tabs, SVG SRLG topology, `/100` Incident Commander score, EN/UK/PL localization with `0` Cyrillic in `pl`), `ms5d2c-bgw-architecture-roles` EN/UK/PL + untouched CLI, `ms-sim-373` flow in `#/academy/tshoot` (`373` options), `72` arch + `32` mig + `462` download links in `#/academy/projects`, `186` cards in `#/academy/lab-center`, and `multisite8` (`8` weeks) in `#/academy/practical-path`.
