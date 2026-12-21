# Cisco Nexus & Data Center Simulator QA Report (`NEXUS_SIMULATOR_QA_REPORT.md`)

> **Date:** 2026-12-21 · **Module Audited:** `nexus-tools.js` (`#/academy/nexus`, `8` interactive tools) + `nexus-tools.test.cjs` (**`128/128 PASS`**) + `nexus-5d2a.test.cjs` (**`PASS`**)
> **Evidence Honesty Rule:** All device state, console outputs, and optical/vPC behaviors are offline deterministic models (`Device tested: 0`). Timer- and release-dependent vPC outcomes explicitly return `CONDITIONAL` or `UNSUPPORTED`.

## 1. Automated Unit & DOM Integration Coverage (`nexus-tools.test.cjs`: `128/128 PASS`)

| Tool # | Function / Engine | Verified Behaviors & Boundary Guards |
|---:|---|---|
| 1 | `designDcCapacity` | Access vs uplink BW, `48×25G` vs `4×100G` (`3:1` normal, `4:1` N-1), N+1 maintenance, growth+headroom shortfall, single-flow 5-tuple ECMP warning, `NaN`/`Infinity`/negative/zero/invalid enum rejection |
| 2 | `simulateVpcFailure` + `VPC_FAILURE_SCENARIOS` (`26`) | Stateful role/link/port/orphan modeling, `KEEPALIVE_THEN_PEERLINK` dual-active split-brain vs `PEERLINK_THEN_KEEPALIVE` suspended, `TYPE1_GLOBAL`/`TYPE1_VLAN`/`TYPE1_IFACE`/`TYPE2`, `orphanSuspendEnabled`, `CONDITIONAL` & `UNSUPPORTED` verdicts, dynamic SVG topology |
| 3 | `analyzeVpcConsistency` | `TYPE1_GLOBAL` (STP mode/LACP priority), `TYPE1_INTERFACE` (MTU/native VLAN), `TYPE1_VLAN`, `TYPE2_WARNING` (allowed VLANs/peer-gateway), `MISSING_CONFIG`, `UNSUPPORTED` cross-family hardware |
| 4 | `diagnoseLacpBundle` | `active`/`passive`/`on`/Linux `active-backup` negotiation, `minLinks` cutoffs, speed/MTU/VLAN member mismatches, `(I)` individual fallback, illustrative `syntheticHashDistribution` |
| 5 | `calculateOpticalBudget` + `OPTICAL_PROFILES` (`6`) | Accurate negative-dBm arithmetic, sensitivity/overload margins, `PASS`/`WARN_LOW_MARGIN`/`FAIL_ATTENUATION`/`FAIL_OVERLOAD`, rejects `txMin > txMax`, `rxSens >= rxOverload`, negative distance/counts, `NaN`/`Infinity` |
| 6 | `NXOS_CONSOLE_INCIDENTS` (`5`) | 17-command read-only `show` + `help` whitelist, blocks write commands (`READ_ONLY_CONSOLE`), progressive evidence discovery without leaking root cause, reset/retry, diagnostic scoring + zero-evidence cap (`<=35`) |
| 7 | `evaluateNexusMaintenanceReadiness` | Fail-closed `13` mandatory gates + explicit `issuRequested`/`issuEligible` checks (`HOLD_MISSING_EVIDENCE` / `NO_GO`), blocks stale/failed/contradictory gates |
| 8 | `scoreNexusChallenge` + `renderNexusTools` | `6` timed incidents, zero-probe cap (`<=35`), probe deduplication, invalid/disruptive penalties, timeout handling, duplicate submission prevention, `localStorage.sne_academy_v1.nexusHistory`, EN/UK/PL DOM rendering + `0` Cyrillic in `pl` |

## 2. Curriculum & Registry Parity (`nexus-5d2a.test.cjs`: `PASS`)
- Verified `100` `nx5d2a-*` topics across `8` subcategories, `74` `comparisonTable`s, `200` CLI blocks, `400` unique Q&As, `200` troubleshooting records, complete EN/UK/PL parity (`0` `cliConfigs` in i18n, `0` Cyrillic in `pl`), `35` `nexus-sim-*` scenarios, `8` `arch-nexus-*`, `5` `mig-nexus-*`, `10` `nexus-panel-*` (`4` valid topics each), `12` `labs/nexus-*` registry entries, and `NEXUS_8WEEK_TRACK` (`8` weeks).

## 3. Isolated Chromium Browser Verification (`browser-test.cjs`: `40/40 PASS`)
- Verified `20/20` `file://` mobile shards (`390px` -> `390 passed` × 20) and `20/20` `http://` desktop shards (`1440px` -> `1440 passed` × 20) in `5m42s`, exit code `0`.
- Verified `#/academy/nexus` 8-tab switching + initial `PARTIAL_SUSPEND_RISK` (Tab 3) & `HOLD_MISSING_EVIDENCE` (Tab 7) + EN/UK/PL localization switching, `#/academy/tshoot` scenario `nexus-sim-293` across 4 stages, `#/academy/practical-path` optional `nexus8` 8-week track, `nx5d2a-vpc-dual-active-split-brain` EN/UK/PL overlays + unchanged `.cli-pre code`, `154` Lab Center entries (`342` Python download links), and `52` architecture / `19` migration projects alongside existing routes and `sdwan5d1-arch-evolution-vs-mpls` EN/UK/PL checks.
