# VXLAN & BGP EVPN Simulator QA Report (`EVPN_SIMULATOR_QA_REPORT.md`)

> **Date:** 2026-12-21 · **Module Audited:** `evpn-tools.js` (`#/academy/evpn`, `10` interactive tools) + `evpn-tools.test.cjs` (**`180/180 PASS`**) + `evpn-5d2b.test.cjs` (**`PASS`**)
> **Evidence Honesty Rule:** All device tables, Wireshark/NX-OS console captures, and mobility timers are synthetic offline models (`Device tested: 0`, `Emulator tested: 0`). Vendor-dependent timers (such as NX-OS MAC duplication freeze thresholds) and incomplete evidence inputs explicitly return conditional or insufficient-evidence warnings.

## 1. Automated Unit, Cross-Check & DOM Integration Coverage (`evpn-tools.test.cjs`: `180/180 PASS`)

| Tool # | Engine / Function | Verified Behaviors, Edge Cases & JS-vs-Python Cross-Checks |
|---:|---|---|
| 1 | `designEvpnFabric` | Live SVG topology, disabled spines/leaves/links ECMP recalculation, normal vs worst-case oversubscription, 5-tuple single-flow warning, `NaN`/`Infinity`/zero/odd-leaf-vPC validation; **cross-checked** vs `labs/evpn-fabric-capacity/plan_evpn_fabric.py` (`9600`/`6400` Gbps, `1.5:1`) |
| 2 | `exploreVxlanEncapsulation` | IPv4 (`50B` base) vs IPv6 (`70B` base) + outer/inner 802.1Q (`+4B`), FCS (`+4B`), extra tunnels, stage-by-stage L2 bridging vs Symmetric IRB diffs, invalid VLAN/VNI rejection; **cross-checked** vs `labs/evpn-mtu-calculator/calc_vxlan_mtu.py` |
| 3 | `interpretEvpnRoute` | `12` EVPN Type 1–5 records including `INCOMPLETE_MISSING_RT`, `INCOMPLETE_MISSING_NH`, `CONTRADICTORY_RT_CONFLICT`, `CONTRADICTORY_INVALID_RD`; cleanly separates BGP receipt != import != FIB usability |
| 4 | `simulateRdRtImport` | Strictly enforces RD equality NEVER triggers import; detects `UNINTENDED_LEAK_WARNING`, `RIB_FAILURE_NH_UNREACHABLE`, `DROP_MISSING_L3VNI`; **cross-checked** vs `labs/evpn-rt-import-matrix/evaluate_rt_import.py` |
| 5 | `walkIrbPacket` | Identical topology under Symmetric vs Asymmetric IRB across 6 presets, interactive step advancement, `BLACKHOLE_MISSING_REMOTE_VLAN` under Asymmetric IRB when remote Leaf lacks destination VLAN |
| 6 | `simulateBumAndArp` | `ingress-replication` vs `multicast-underlay`, local ARP suppression (`0` flooded frames) vs glean flood, non-ARP broadcast never suppressed, missing Type-3 IMET warning |
| 7 | `simulateMacMobility` | Sequence increments, GARP updates, `STALE_REMOTE_CACHE`, `DELAYED_CP_CONVERGENCE`, `DUPLICATE_MAC_FREEZE` (`vendorDependent: true` caveats) |
| 8 | `evaluateEvpnReachability` | Fail-closed 13-layer reachability evaluation (`CONFIRMED_FAILURE`, `INSUFFICIENT_EVIDENCE`, `UNSUPPORTED_MODEL`, `VERIFIED_SYNTHETIC_REACHABILITY`) |
| 9 | `runEvpnConsoleCommand` + `EVPN_CONSOLE_MISSIONS` (`15`) | `15` mutually consistent incidents across `8` devices (`Spine-01`..`Border-202`), `16` read-only commands, `READ_ONLY_CONSOLE` write guard, progressive evidence, reset |
| 10 | `scoreEvpnChallenge` + `renderEvpnTools` | `6` timed incidents, `<= 35` zero-evidence cap, duplicate-submit lock, `timedOut` grading, `sne_academy_v1.evpnHistory` isolation, EN/UK/PL DOM rendering + `0` Cyrillic in `pl`, `QuotaExceeded` guard |

## 2. Curriculum, Duplicate Analysis & Registry Parity (`evpn-5d2b.test.cjs`: `PASS`)
- Verified `120` `evpn5d2b-*` topics across `10` subcategories, `109` `comparisonTable`s, `240` CLI blocks, `480` unique Q&As, `240` unique troubleshooting symptoms, `20` numbered packet walks (`#01–#20`), `25` redundancy failure cases (`#01–#25`), max pairwise overview Jaccard similarity `0.363` (`< 0.72` threshold — zero template cloning), full EN/UK/PL parity (`0` `cliConfigs` in i18n, `0` Cyrillic in `pl`), `40` `evpn-sim-*` (`294..333`), `10` `arch-evpn-*`, `5` `mig-evpn-*`, `12` `evpn-panel-*` (`99..110`), `15` `labs/evpn-*` registry entries, `3` enriched legacy lessons, and `EVPN_10WEEK_TRACK` (`10` weeks).
- **Browser 4-Mode Verification (`browser-test.cjs`):** **42/42 PASS** (exit `0`, duration `7m7s`).

## 3. Isolated Chromium Browser Verification (`node browser-test.cjs`: `42/42 PASS`)

Executed all four offline and local HTTP rendering modes cleanly with isolated profiles (`0` console errors, `0` failed requests, `0` layout overflow):
1. `file://` Desktop (`1440px`): **`1440 file-desktop passed`** (`1/1`)
2. `http://` Mobile (`390px`): **`390 http-mobile passed`** (`1/1`)
3. `file://` Mobile (`390px`, 20 sharded topic/workbench sweeps): **`390 passed`** × `20` (`20/20`)
4. `http://` Desktop (`1440px`, 20 sharded topic/workbench sweeps): **`1440 passed`** × `20` (`20/20`)
