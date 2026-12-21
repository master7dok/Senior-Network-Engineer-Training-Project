# Batch 5D.2B — Cisco Nexus VXLAN & BGP EVPN Expert Masterclass (`CISCO_5D2B_PROGRESS.md`)

> **Checkpoint Date:** 2026-12-21
> **Mode:** Portable Workspace (no `.git`, no GitHub access, cumulative `_transfer/` package atop original `BASELINE_MANIFEST.json` SHA-256 `18d29d63f3e940db09c8ab18c0f3f7c752f174d66986584aa47475cd1023fcfc`)
> **Pre-Batch Manifests Preserved:** `_transfer/PRE_BATCH_5D2A_MANIFEST.json` (`857` files), `_transfer/PRE_BATCH_5D2B_MANIFEST.json` (`934` files)
> **Scope Boundary:** Exclusively Batch 5D.2B (VXLAN & BGP EVPN). Batch 5D.2C (Multi-Site/DCI/NDFC/GIR orchestration) and Batch 5D.3 (Cisco ACI) were intentionally NOT started.

## 1. Curriculum & Legacy Enrichment Delivered

### A. 120 Deep Topics (`cisco` -> `evpn-vxlan-masterclass`, `10` Subcategories, EN/UK/PL `gaps: 0`)
- `data/batch5d2b-evpn-architecture.js` + `i18n`: **12** topics (`evpn-fabric-architecture`)
- `data/batch5d2b-evpn-underlay.js` + `i18n`: **12** topics (`evpn-underlay-engineering`)
- `data/batch5d2b-evpn-dataplane.js` + `i18n`: **12** topics (`evpn-vxlan-dataplane`)
- `data/batch5d2b-evpn-controlplane.js` + `i18n`: **14** topics (`evpn-bgp-controlplane`)
- `data/batch5d2b-evpn-routes.js` + `i18n`: **15** topics (`evpn-route-types`)
- `data/batch5d2b-evpn-irb.js` + `i18n`: **15** topics (`evpn-tenant-irb`, incl. **20** numbered annotated packet walks `#01–#20`)
- `data/batch5d2b-evpn-bum-mobility.js` + `i18n`: **12** topics (`evpn-bum-arp-mobility`)
- `data/batch5d2b-evpn-redundancy.js` + `i18n`: **10** topics (`evpn-vpc-multihoming`, incl. **25** failure cases `#01–#25` + 12-row capability matrix)
- `data/batch5d2b-evpn-border.js` + `i18n`: **8** topics (`evpn-border-external`)
- `data/batch5d2b-evpn-troubleshooting.js` + `i18n`: **10** topics (`evpn-ops-troubleshooting`)
- **Totals added in Batch 5D.2B:** **`120` topics** (`1,573` total across `12` domains, `853` in `cisco`), **`480` unique Q&As**, **`240` CLI blocks** (`Simulated evidence`, `Device tested: 0`), **`240` troubleshooting records**, **`109` comparison tables**, and **`120` UK + `120` PL full overlays** (`0` `cliConfigs` in i18n, `0` Cyrillic in `pl`, max pairwise token similarity `0.363`).
- **Enriched Legacy EVPN / SD-Access Lessons:** Added `designBrief` and `expected` (`Simulated evidence (Device tested: 0)`) across EN (`data/cisco.js`), UK (`data/i18n/cisco-uk.js`), and PL (`data/i18n/cisco-pl.js`) for `sda-lisp-vxlan-architecture`, `vxlan-evpn-underlay-control-plane`, and `vpc-anycast-vtep-border`.

### B. Interactive VXLAN & BGP EVPN Workbench (`#/academy/evpn`, `evpn-tools.js`, `evpn-tools.test.cjs`)
- **10 Offline Stateful Tools (`180/180 PASS`, incl. 3 independent JS-vs-Python cross-check tests, EN/UK/PL UI, `0` `fetch()`, `0` `eval()`):**
  1. Interactive Spine-Leaf Fabric Designer (`designEvpnFabric` + live SVG topology)
  2. VXLAN Packet Encapsulation Explorer (`exploreVxlanEncapsulation` — IPv4 `50B` vs IPv6 `70B` + dot1q/FCS/extra tunnels)
  3. BGP EVPN Route Interpreter (`interpretEvpnRoute`, `12` Type 1–5 records)
  4. RD/RT & Tenant Import Simulator (`simulateRdRtImport` — strictly separates RD uniqueness from RT import & FIB usability)
  5. Symmetric vs Asymmetric IRB Packet Walk (`walkIrbPacket`, `6` presets on identical topology)
  6. BUM Replication & ARP Suppression Simulator (`simulateBumAndArp`)
  7. Stateful MAC Mobility & Endpoint Tracker (`simulateMacMobility`)
  8. Fail-Closed EVPN Failure & Reachability Simulator (`evaluateEvpnReachability`, `13` layers)
  9. Offline NX-OS EVPN Console (`EVPN_CONSOLE_MISSIONS`, `15` missions across `8` consistent synthetic devices)
  10. Senior EVPN Interview & Incident Challenge (`scoreEvpnChallenge`, `6` timed cases, `localStorage.sne_academy_v1.evpnHistory`)

### C. Scenarios, Capstones, Migrations, Panels, Python Labs & 10-Week Track
- **`data/batch5d2b-evpn-sims.js`:** **+40** 4-stage scenarios (`evpn-sim-294..333`, EN/UK/PL) -> `333` total `TSHOOT_SIM_SCENARIOS`.
- **`data/batch5d2b-evpn-projects.js`:** **+10** `ARCHITECTURE_ASSIGNMENTS` (`arch-evpn-*`, total `62`), **+5** `MIGRATION_PROJECTS` (`mig-evpn-*`, total `24`), **+12** `INTERVIEW_PANELS` (`evpn-panel-99..110`, total `110`) in EN/UK/PL.
- **15 Offline Python 3.11+ Stdlib Labs (`labs/evpn-*`, `122/122` unit tests, `0` `__pycache__`):** Wired into `python-test.cjs` (`130` `unittest` suites / `831` tests + `37` fixtures), `academy.js` (`402` downloads), and `data/lab-registry.js` (`170` Lab Center entries).
- **`practical-path.js`:** Added optional **10-Week VXLAN & BGP EVPN Track** (`EVPN_10WEEK_TRACK`, `evpn10`, weeks `301..310`), preserving `core12`, `sdwan8`, and `nexus8`.

## 2. Preserved Unresolved Backlog (Not Falsely Closed)
- **Batch 5D.1 SD-WAN:** `120` open + `5` partial rows in `SDWAN_TECHNICAL_REFERENCE.md`, `DOCUMENTATION-ONLY` `sdwan-topo-01..14`.
- **Batch 5D.2A Nexus:** `71` `PARTIALLY_VERIFIED` + `29` `RELEASE_DEPENDENT` rows in `NEXUS_TECHNICAL_REFERENCE.md`.
- **Primary-Host-Only Gates:** `fortinet-test.cjs --report` (requires `.git` `6fac746`), `export-md.cjs --desktop`, and live Cisco NX-OS hardware / CML validation (`Device tested: 0`, `Emulator tested: 0`).
