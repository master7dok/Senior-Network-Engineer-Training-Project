# Batch 5D.2C — Cisco EVPN Multi-Site, DCI, Nexus Dashboard / NDFC & Advanced Operations Expert Masterclass (`CISCO_5D2C_PROGRESS.md`)

> **Checkpoint Date:** 2026-12-21
> **Mode:** Portable Workspace (no `.git`, no GitHub access, cumulative `_transfer/` package atop original `BASELINE_MANIFEST.json` SHA-256 `18d29d63f3e940db09c8ab18c0f3f7c752f174d66986584aa47475cd1023fcfc`)
> **Pre-Batch Manifests Preserved:** `_transfer/PRE_BATCH_5D2A_MANIFEST.json` (`857` files), `_transfer/PRE_BATCH_5D2B_MANIFEST.json` (`934` files), `_transfer/PRE_BATCH_5D2C_MANIFEST.json` (`1,027` files)
> **Scope Boundary:** Exclusively Batch 5D.2C (EVPN Multi-Site, Data Center Interconnect, Nexus Dashboard / NDFC, GIR / ISSU Lifecycle & Advanced Multi-Site Operations + Pre-Flight Wave 0 Independent EVPN QA Review). Cisco ACI (Batch 5D.3) and Batch 5E were intentionally NOT started.

## 1. Pre-Flight Wave 0 Independent EVPN QA Review
- **Workbench Fixes (`evpn-tools.js`, `evpn-tools.test.cjs` `188/188 PASS` incl. tests `13.1`–`13.8`):**
  1. `exploreVxlanEncapsulation`: separated `ipMtuOverheadBytes` (`50B`/`70B`) vs full Ethernet wire frame `wireFrameOverheadBytes` (`64B`/`84B` incl. outer Eth + outer dot1q + FCS).
  2. `simulateRdRtImport`: strict IPv4 octet (`0–255`), `0.0.0.0:0`, and ASN/assigned-number validation; excluded invalid `importRts`; added fail-closed `INSUFFICIENT_EVIDENCE` when `nextHopReachable` / `vniPresent` is `'unknown'`/`null`; flagged `targetVrf` tenant context mismatches.
  3. `simulateMacMobility`: enforced `vni <= 16777215`, rejected non-monotonic timestamps (`INVALID_EVENT_ORDER`), aligned `stale-remote-cache` accurately to `previousLocation`, and rejected contradictory self-stale flags on `currentLocation`.
  4. `evaluateEvpnReachability`: added contradictory state detection (`physicalLink=fail && underlayAdjacency=ok`, etc.) and explicit `missingReturnPathEvidence`.
  5. `EVPN_CONSOLE_MISSIONS`: separated pure Spine RR outputs from VTEP leaf/border outputs (excluded self IP in `show nve peers`) and added cross-device symptom correlation.
- **Audit Warning Reduction (`25` Batch 5D.2B `informationalWarnings` resolved across `24` `evpn5d2b-*` topics EN/UK/PL + enriched legacy `nxos-msite`):** `content-quality-audit.cjs` reduced from `1,183` warnings to exact baseline `1,157` (`confirmedErrors: 0`, `potentialInconsistencies: 0`, `manualReviewRequired: 0`, `missingInformation: 544`, `informationalWarnings: 1157`).

## 2. Curriculum & Legacy Enrichment Delivered

### A. 86 Deep Topics (`cisco` -> `evpn-multisite-dci-ndfc-masterclass`, `8` Subcategories, EN/UK/PL `gaps: 0`)
- `data/batch5d2c-dci-foundations.js` + `i18n`: **10** topics (`ms-dci-foundations`, `10` comparison tables, `40` Q&As, BDP/headroom/failure-capacity math)
- `data/batch5d2c-multisite-architecture.js` + `i18n`: **14** topics (`ms-evpn-architecture`, `14` comparison tables, `56` Q&As, Standards vs Cisco Multi-Site vs Multi-Pod vs ACI Multi-Site)
- `data/batch5d2c-border-gateway.js` + `i18n`: **12** topics (`ms-border-gateway`, `10` comparison tables, Anycast VIP vs PIP, `dci-tracking`, `fabric-tracking`, `dci-advertise-pip`)
- `data/batch5d2c-inter-site-forwarding.js` + `i18n`: **10** topics (`ms-intersite-forwarding`, `10` comparison tables, incl. **`24` numbered `Multi-Site Packet Walk #01..#24`**)
- `data/batch5d2c-resilience-dr.js` + `i18n`: **10** topics (`ms-resilience-dr`, `10` comparison tables, incl. **`30` numbered `Multi-Site Failure Case #01..#30`**)
- `data/batch5d2c-ndfc.js` + `i18n`: **12** topics (`ms-nexus-dashboard-ndfc`, `12` comparison tables, ND 3.x / NDFC 12.x vs legacy DCNM, 5-state intent model)
- `data/batch5d2c-lifecycle.js` + `i18n`: **8** topics (`ms-gir-issu-lifecycle`, `8` comparison tables, GIR, ISSU prerequisites, rollback limits, CAB gating)
- `data/batch5d2c-operations.js` + `i18n`: **10** topics (`ms-advanced-operations`, `10` comparison tables, NTP skew correlation, cross-team escalation, RCA)
- **Totals added in Batch 5D.2C:** **`86` topics** (`1,659` total across `12` domains, `939` in `cisco`), **`344` unique Q&As**, **`172` CLI blocks** (`Simulated evidence`, `Device tested: 0`), **`172` troubleshooting records**, **`84` comparison tables**, and **`86` UK + `86` PL full overlays** (`0` `cliConfigs` in i18n, `0` Cyrillic in `pl`, max pairwise overview Jaccard similarity `0.256`, `0` new audit warnings).
- **Enriched Legacy Multi-Site Lesson:** Added `designBrief` and `expected` (`Simulated evidence (Device tested: 0)`) across EN (`data/resume-cisco.js`) and UK/PL (`data/i18n/phase2-cisco-i18n.js`) for `nxos-msite`.

### B. Interactive Multi-Site Engineering Workbench (`#/academy/multisite`, `multisite-tools.js`, `multisite-tools.test.cjs`)
- **10 Offline Stateful Tools (`196/196 PASS`, incl. 3 independent JS-vs-Python cross-checks `12.1`–`12.3`, EN/UK/PL UI, `0` `fetch()`, `0` `eval()`):**
  1. Multi-Site Topology & SRLG Failure Designer (`designMultiSiteTopology` + live SVG topology)
  2. DCI Capacity & Replication Window Calculator (`calculateDciCapacityAndReplication` — exact bits/bytes/decimal `GB`/binary `GiB`/Mbps/Gbps)
  3. BGW Failure & Tracking Simulator (`simulateBgwFailure` across `32` scenarios in `BGW_FAILURE_SCENARIOS`)
  4. Inter-Site Packet Walk & Challenge (`walkInterSitePacket`, `8` presets, Challenge Mode prediction grading)
  5. Multi-Site Route Propagation & RD/RT Simulator (`simulateMultiSiteRoutePropagation` — separates BGP receipt from RT import & FIB install)
  6. NDFC 5-State Intent & Drift Simulator (`simulateNdfcIntentCompliance` — `intended`/`generated`/`deployed`/`running`/`operational`)
  7. NDFC Synthetic API Workflow Explorer (`simulateNdfcApiWorkflow` — 10 offline synthetic stages, no external hosts/secrets)
  8. GIR & Maintenance Readiness Gate (`evaluateMaintenanceReadiness` — `GO`/`HOLD`/`NO_GO`/`INSUFFICIENT_EVIDENCE`/`UNSUPPORTED_MODEL`)
  9. Stateful DR & Failback Decision Simulator (`simulateDrDecision` — blocks cutover/restore without storage/DB/DNS/app proof)
  10. Senior Multi-Site Incident Commander (`scoreIncidentCommander` + `6` timed incidents + `localStorage.sne_academy_v1.multisiteHistory`)

### C. Scenarios, Capstones, Migrations, Panels, Python Labs & 8-Week Track
- **`data/batch5d2c-multisite-sims.js`:** **+40** 4-stage scenarios (`ms-sim-334..373`, EN/UK/PL) -> `373` total `TSHOOT_SIM_SCENARIOS`.
- **`data/batch5d2c-multisite-projects.js`:** **+10** `ARCHITECTURE_ASSIGNMENTS` (`arch-ms-*`, total `72`), **+8** `MIGRATION_PROJECTS` (`mig-ms-*`, total `32`), **+12** `INTERVIEW_PANELS` (`ms-panel-111..122`, total `122`) in EN/UK/PL.
- **15 Offline Python 3.11+ Stdlib Labs (`labs/multisite-*`, `121/121` unit tests, `0` `__pycache__`):** Wired into `python-test.cjs`, `academy.js` (`462` downloads), and `data/lab-registry.js` (`186` Lab Center entries).
- **`practical-path.js`:** Added optional **8-Week EVPN Multi-Site, DCI & NDFC Track** (`MULTISITE_8WEEK_TRACK`, `multisite8`, weeks `401..408`), preserving `core12`, `sdwan8`, `nexus8`, and `evpn10`.

### D. Batch 5D.2C Engineering Documentation Set
- `MULTISITE_REFERENCE_ENVIRONMENT.md`, `MULTISITE_SOURCE_MATRIX.md`, `MULTISITE_TECHNICAL_REFERENCE.md` (`86` rows: `docPrimary: 64`, `docRelDep: 22`, `simValidated: 86`, `Emulator tested: 0`, `Device tested: 0`), `MULTISITE_PACKET_WALK_GUIDE.md` (`24` walks), `MULTISITE_FAILURE_MATRIX.md` (`30` cases), `MULTISITE_LAB_MATRIX.md` (`15` Python labs, `121` tests), `MULTISITE_INTERVIEW_GUIDE.md` (`12` panels), `MULTISITE_SIMULATOR_QA_REPORT.md`, and `CISCO_5D2C_PROGRESS.md`.

## 3. Preserved Unresolved Backlog (Do Not Falsely Mark Closed)
- **Batch 5D.1 SD-WAN:** `120` open + `5` partial rows in `SDWAN_TECHNICAL_REFERENCE.md`; `DOCUMENTATION-ONLY` `sdwan-topo-01..14`.
- **Batch 5D.2A Nexus:** `71` `PARTIALLY_VERIFIED` + `29` `RELEASE_DEPENDENT` rows in `NEXUS_TECHNICAL_REFERENCE.md`.
- **Batch 5D.2B EVPN:** `24` `DOC_RELEASE_DEPENDENT` rows in `EVPN_TECHNICAL_REFERENCE.md`; `Emulator tested: 0`, `Device tested: 0`.
- **Batch 5D.2C Multi-Site:** `22` `DOC_RELEASE_DEPENDENT` rows in `MULTISITE_TECHNICAL_REFERENCE.md`; `Emulator tested: 0`, `Device tested: 0`.
- **Quality Audit Historical Baseline:** `missingInformation: 544`, `informationalWarnings: 1157` (zero new findings introduced by 5D.2C).
- **Primary-Host-Only Gates:** `fortinet-test.cjs --report` (requires `.git` `6fac746`), `export-md.cjs --desktop`, live Cisco NX-OS / Nexus Dashboard hardware or CML/Containerlab validation, and Git commit/push.
