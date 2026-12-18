# Batch 5A Progress & Continuity Ledger (`CISCO_5A_PROGRESS.md`)

- **Checkpoint Date:** 2026-12-18 (Batch 5A — Cisco Campus Hardware, StackWise/SVL, L2/Optics/PoE/OT, Lifecycle & C9500 Capstone + Phase A Publication)
- **Git Base Checkpoint:** `839043a` (`main` — external recoverable pre-Batch-5A backup at `<EXTERNAL_BACKUPS>/pre-batch5a-807.tar`, `23,527,936` bytes; pre-Phase-A backup at `<EXTERNAL_BACKUPS>/pre-phaseA-847.tar`)
- **Git Policy for Phase A Publication:** Batch 5A reviewed, hardened (`c9k-ha-svl-c9500-48y4c-blueprint` 6-block A–F separation + `cisco-tools.js` 15/15 boundary/negative tests), validated, and ready for standalone commit & push BEFORE Batch 5B begins.

---

## 1. Existing Cisco Material Reviewed & Audited

1. **Audited all `87` existing Cisco topics**, `data/tshoot-sim.js` (`cisco-svl-lacp-dad`), and `data/phase-cross.js` (`stackwise-svl-dad`) against live **HTTP 200** Cisco IOS-XE 17.15 Configuration Guides & Catalyst Datasheets.
2. **Confirmed Defects Fixed Across EN (`data/cisco.js`, `data/batch2-cisco-services.js`) & UK/PL (`data/i18n/cisco-uk.js`, `data/i18n/cisco-pl.js`, `data/i18n/batch2-cisco-services-i18n.js`):**
   - **Single-Member vs Full-SVL Failure (`stackwise-svl-dad`, `cisco-c9500-c9600-svl-dad`):** Corrected wording that implied losing one physical SVL member in a `>=2`-link bundle triggers Standby promotion; clarified all 10 failure cases (single member down != promotion vs ALL SVL links down -> SSO promotion + Recovery Mode vs DAD down only -> alarm vs SVL+DAD dual cut -> split-brain).
   - **Unsupported DAD Topologies Removed:** Removed claims that Catalyst 9400/9500/9600 SVL supports **BFD-based DAD** or **Fast Hello DAD through an intermediate L2 switch in an isolated VLAN**. Documented the official IOS-XE 17.15 limitation: ONLY **Direct L2 Fast Hello DAD** (up to 4 direct cables, no intermediate switch) and **Enhanced PAgP (`ePAgP`)** on a downstream Cisco MEC are supported; `1G` ports, breakout ports, and `SFP-10G-T-X` are unsupported for SVL; `VLAN 4094` is reserved for IPC on non-9500X models.
   - **Default Recovery Reload Semantics:** Corrected Recovery Mode restoration explanations to state accurately that **Recovery Reload is Enabled by default** (isolated switch automatically reloads once SVL links heal), whereas manual `reload` is needed only when `dual-active recovery-reload-disable` is explicitly configured.
   - **xFSU vs ISSU Platform Accuracy (`issu-xfsu-upgrades` EN/UK/PL):** Replaced outdated `reloadfast` framing with IOS-XE `17.8.1+`–`17.15` `activate xfsu commit` and `show xfsu eligibility` (`RSTP/MSTP` required; `802.1D STP` blocks xFSU; matching FPGA; C9300/L/X only — never C9200 or standalone C9500), contrasting cleanly against C9400/C9600 Dual-SUP and C9500/C9600 SVL ISSU.

---

## 2. Newly Created Batch 5A Curriculum & Tools

| Deliverable Group | Files Added | Scope & Counts | Localization |
| :--- | :--- | :--- | :--- |
| **Hardware & ASIC Internals** | `data/batch5a-cisco-hw-internals.js` + `data/i18n/batch5a-cisco-hw-internals-i18n.js` | **10 topics** (`cisco-hw-forwarding` -> `cat9k-hardware-models`, `cat9k-forwarding-cpu`): C9200/L/CX, C9300/L/X/LM, C9400 SUP-1..2XL, C9500 UADP 3.0 vs C9500X Silicon One Q200, C9600 SUP-1/2, UADP pipeline, CAM/TCAM/FIB/SDM, Buffers/VoQ, CPU/CoPP, HW vs Routing isolation (**40 Q&As**, **20 fault cases**, **20 CLI blocks**) | Full EN / UK / PL (`0` PL Cyrillic) |
| **StackWise, SVL & STP/LACP Mastery** | `data/batch5a-cisco-stack-svl.js` + `data/i18n/batch5a-cisco-stack-svl-i18n.js` | **10 topics** (`4` in `stackwise-svl-upgrades` + `6` in new `stp-etherchannel-mastery`): Physical StackWise ring/election, StackWise lifecycle/RMA/StackPower, `2x C9500-48Y4C` SVL Blueprint, 7-way Campus HA Matrix + 10 SVL fault modes, PVST/RSTP/STP timers, MSTP regions/MD5 digests, LACP state machine, Hash polarization, Unidirectional fiber/UDLD/Bridge Assurance, Worked STP/LACP Calculation Workbook (**40 Q&As**, **20 fault cases**, **20 CLI blocks**) | Full EN / UK / PL (`0` PL Cyrillic) |
| **L2 Security, Physical Fiber, PoE & OT** | `data/batch5a-cisco-l2-phys-poe.js` + `data/i18n/batch5a-cisco-l2-phys-poe-i18n.js` | **10 topics** (`cisco-physical-poe-l2sec` -> `campus-l2-sec-ot`, `campus-optics-poe-power`): VLAN/PVLAN/QinQ/VTPv3, DHCP Snooping/Opt82/DAI/IPSG + PLC exceptions, Port-Security/Storm Control/MAC flaps, L1 vs buffer drops, OT Catalyst IE/REP/MRP, Copper/mGig/TDR, SFP+/SFP28/QSFP28/RS-FEC Cl91 vs Cl108, dB/dBm Link Budgets & RX Overload, 802.3af/at/bt/LLDP/Perpetual PoE, C9300 PSU 115V/230V derating & StackPower N+1 (**40 Q&As**, **20 fault cases**, **20 CLI blocks**) | Full EN / UK / PL (`0` PL Cyrillic) |
| **IOS-XE Lifecycle & C9500 Capstone** | `data/batch5a-cisco-lifecycle-ops.js` + `data/i18n/batch5a-cisco-lifecycle-i18n.js` | **10 topics** (`cisco-lifecycle-capstone` -> `iosxe-upgrade-recovery`, `enterprise-campaign-capstone`): Install vs Bundle/Flash/FPGA, Truthful C9200–C9600 Upgrade Matrix, SMU/Auto-Abort Rollback, ROMMON 5-crash boot/RMA recovery, Production Upgrade MOP & Stop Criteria, 50-Site 2,000-Switch International Firmware Campaign, C9500-48Y4C HLD + Routed L3 alternative, C9500 LLD/Fiber/Cutover, CML/EVE-NG vs Physical ASIC limits, Python Fleet Preflight Auditing (**40 Q&As**, **20 fault cases**, **20 CLI blocks**) | Full EN / UK / PL (`0` PL Cyrillic) |
| **20 Interactive Triage Scenarios** | `data/batch5a-cisco-sims.js` + `data/i18n/batch5a-cisco-sims-i18n.js` | **Scenarios 51–70 (`50 → 70`)** covering single-member SVL cut, indirect DAD split-brain, StackWise priority/mismatch, StackPower 115V collapse, static `mode on` loop, LACP hash polarization, MSTP MD5 digest split, UDLD one-way fiber, PVLAN SVI mapping, DAI blocking PLCs, Port-Security dock violation, Asymmetric unknown-unicast flood, `25G` RS-FEC `cl108` vs dirty fiber, `10G-ER` RX overload, `802.3bt` degraded AP, CoPP IP-Options CPU flood, C9200L TCAM exhaustion, `100G->10G` microburst tail-drops, xFSU `802.1D` cold fallback, and ROMMON 5-crash boot-loop | Full EN / UK / PL (`0` PL Cyrillic) |
| **Capstone, Campaign, Review & Panels** | `data/batch5a-cisco-capstone-panels.js` + `data/i18n/batch5a-cisco-capstone-i18n.js` | `ARCHITECTURE_ASSIGNMENTS` **#9** (`2x C9500-48Y4C SVL` Modernization w/ Routed L3 ECMP Option), `MIGRATION_PROJECTS` **#9** (`50-Site / 2,000-Switch` Lifecycle Wave Plan), `CONFIG_REVIEWS` **#6** (6-defect SVL/xFSU/FHS IOS-XE Audit), and **+6 Timed Cisco Expert `INTERVIEW_PANELS`** (`39 → 45`) | Full EN / UK / PL (`0` PL Cyrillic) |
| **Interactive Calculators & Cisco Hub** | `cisco-tools.js`, `cisco-tools.test.cjs`, `academy.js` (`#/academy/cisco`) | **7 offline validated engineering calculators** (Optical Budget, C9300 PoE 115V/230V/N+1, EtherChannel Capacity, Oversubscription, IPv4/P2P `/31` Subnet, 2,000-Switch Wave Estimator, Interactive 3-Scenario STP Root/Cost/Port-ID Drill Grader) + Cisco study path hub (`10/10` Node tests PASS) | EN / UK / PL UI |
| **8 Offline Python 3.11+ Stdlib Projects** | `labs/cisco-stack-health-analyzer/`, `cisco-svl-redundancy-validator/`, `cisco-etherchannel-analyzer/`, `cisco-stp-root-validator/`, `cisco-optical-budget-calc/`, `cisco-poe-budget-planner/`, `cisco-iosxe-upgrade-readiness/`, `cisco-hardware-lifecycle-report/` | Pure Python 3.11+ standard library tools parsing JSON, CSV, and raw IOS-XE CLI fixtures with exit codes `0/1/2`, JSON & Markdown outputs, READMEs, and **57 new `unittest` test cases** (`0` `__pycache__`), wired into `app.js` `#sec-cli`, `academy.js` `#academy-python-projects`, and `python-test.cjs` | English CLI / Docs |

---

## 3. Verification Status & Honest Evidence Boundaries

- **Locally executed (Windows Workstation):**
  - `node cisco-tools.test.cjs` (`10/10` calculator & STP drill unit tests PASS)
  - `node validate.cjs` (`847` topics, `127` Cisco, `2,069` Q&As, `70` sims, `9/9/6` projects, `45` panels, `0` gaps, `0` PL Cyrillic)
  - `node content-quality-audit.cjs` + `node content-quality-audit.test.cjs` (`0` `confirmedErrors`, `0` `manualReviewRequired`, `0` `potentialInconsistencies` after Markdown export, `20/20` synthetic auditor checks)
  - `python-test.cjs` (`31` standalone Python `unittest` suites + `37` inline checks, `57` new Cisco tests PASS, `0` `__pycache__`)
  - `node fortinet-test.cjs --report` + `labs/ospf-mtu/test_lab.py` + `labs/phase3/test_packet_lab.py` + `node browser-test.cjs` (isolated headless Chromium `file://` & `http://`)
- **Documentation verified:** All **`56 / 56`** unique new `https://www.cisco.com/...` and `https://developer.cisco.com/...` URLs checked via live HTTP `GET` returned **`HTTP 200`** (`0` `404`s, `0` generic homepages).
- **Simulated / Emulator tested / Device tested:** **`Device tested = 0`**. No physical Catalyst 9200/9300/9400/9500/9600 switches, UADP/Silicon One Q200 ASICs, StackWise cables, SVL links, live PoE PSE, or optical SFP28/QSFP28 optics were executed in this environment. All IOS-XE CLI configuration examples and troubleshooting outputs remain **Simulated evidence**.

---

## 4. Remaining Work Queued for Batch 5B (`Cisco` Routing, Security, Data Center & Wireless)

Batch 5A covers **Cisco Campus Hardware, Silicon/TCAM/CoPP, StackWise/SVL, L2/STP/LACP, First-Hop Security, Physical/Optical Media, PoE/StackPower, OT Switching, IOS-XE Lifecycle, and C9500 Modernization**. It does **NOT** complete all long-term Cisco objectives. **Batch 5B** remains queued for:
1. **Advanced Enterprise Routing & MPLS:** Deep OSPF (NSSA P-bit, Virtual-Links, Sham-Links, TI-LFA), Advanced BGP (Large Communities, Update-Groups, PIC Edge, Route-Refresh vs Soft-Reconfig), Mutual Redistribution AD-Loop & Tagging Lab, IS-IS (NET, DIS, L1/L2 leaking, SR-MPLS), and VRF-Lite / PE-CE MPLS L3VPN (`#8`, `#9`, `#10`, `#12`, `#13` in `CISCO_EXPERT_BACKLOG.md`).
2. **Enterprise Multicast, QoS & Dual-Stack IPv6:** IGMPv2/v3, PIM-SM/SSM/BiDir, Anycast-RP + MSDP, Catalyst 9K MQC vs C8300 HQoS shaping, and IPv6/OSPFv3/MP-BGP deployment (`#14`, `#15`, `#16`).
3. **Zero-Trust Identity & Wireless:** 802.1AE MACsec MKA, Cisco ISE 3.3/3.4 Monitor->Low-Impact->Closed Mode rollout, TrustSec SXP/SGACL firewall integration, Catalyst Center SWIM/Templates/DR, SD-Access Border/Silent Hosts, SD-WAN UX 2.0 Config Groups, and Catalyst 9800 Wireless Tags & `ra-trace` depth (`#17`–`#23`).
4. **Cisco Data Center & Automation:** Nexus 9000 CloudScale TCAM/GIR/L3-over-vPC, NX-OS EVPN Multi-Site BGW & TRM, ACI COOP/Rogue EP/vzAny contracts, and IOS-XE Guest Shell + pyATS/Genie automation (`#24`–`#27`, `#32`).
