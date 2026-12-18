# Curriculum Gap Analysis & Long-Term Roadmap (`CONTENT_GAPS.md`)

**Baseline Before Directive (`a13b8cd`):** `535` Topics across `11` Domains  
**Post-Batch 1 / Batch 2 / Batch 3 Checkpoints:** `553` -> `627` -> `747` Topics across `12` Domains  
**Current Checkpoint (`2026-12-18`, Batch 5A Cisco Enterprise Campus & Lifecycle Expansion — Local Validated):** **`847` Topics** across **`12` Domains** (`151` categories, `254` subcategories, `100%` genuine EN/UK/PL parity / `gaps: 0` / `0` Cyrillic in `pl`, `2,069` topic Q&As, `1,741` CLI blocks, `1,224` troubleshooting playbooks, `391` design briefs, `48` `PHASE_CASES`, `9` `ENGINEERING_ROLES`, `70` EN/UK/PL 4-Stage `TSHOOT_SIM_SCENARIOS`, `45` `INTERVIEW_PANELS`, `15` `PAN_ADVANCED_EXERCISES`, `9` `ARCHITECTURE_ASSIGNMENTS`, `9` `MIGRATION_PROJECTS`, `6` `CONFIG_REVIEWS`, `35` `labs/` directories with `31` `unittest` suites in `python-test.cjs`, `7` interactive calculators in `#/academy/cisco`, `0` `confirmedErrors`, `0` `manualReviewRequired`, `20/20` auditor regression tests)

---

## 1. Domain Volume vs Long-Term Targets

| Domain ID | Baseline (`a13b8cd`) | Batch 2 | Batch 3 | Batch 4/4.5 | Batch 5A Current | Long-Term Target | Next Wave Focus (`Batch 5B+`, Depth Over Filler) |
|---|---:|---:|---:|---:|---:|---:|---|
| `core-engineering` | 60 | 70 | 70 | 70 | **70** | ~120 | SRv6/MPLS L3VPN, Multicast RP/SSM deep labs, deep enterprise capacity economics |
| `cisco` | 79 | 87 | 87 | 87 | **127** | ~160 | **Batch 5A Complete (`+40` Campus HW/SVL/L2/Optics/PoE/OT/Lifecycle/Capstone + `8` Python labs + `7` Calculators)**; **Batch 5B Queued**: Advanced OSPF/BGP/Redistribution/IS-IS/Multicast/VRF-Lite, QoS/IPv6/MACsec, ISE Closed Mode/TrustSec/SD-Access/SD-WAN/C9800, NX-OS EVPN Multi-Site/ACI (`CISCO_5A_PROGRESS.md`) |
| `aruba` | 44 | 54 | 54 | 54 | **54** | ~100 | AOS-CX 6100–10000 specs, ClearPass Onboard/Guest, remaining multi-floor Wi-Fi 7 tuning |
| `palo-alto` | 64 | 83 | 83 | 83 | **83** | ~120 | Multi-VSYS enterprise segmentation, Prisma Access ZTNA connectors, Cortex XSIAM correlation |
| `fortinet` | 98 | 98 | 113 | 113 | **113** | ~130 | NP7 inline IPS hardware edge cases, FortiSASE SWG/ZTNA posture at global scale |
| `juniper` | 35 | 35 | 65 | 65 | **65** | ~70 | Optional MX/PTX Carrier-Grade NAT & Junos Evolved telemetry extensions |
| `arista` | 30 | 30 | 60 | 60 | **60** | ~70 | Optional SONiC/EOS multi-DCI EVPN-VXLAN & AVD CI container runner depth |
| `extreme` | 25 | 25 | 45 | 45 | **45** | ~45 | **Planned topic-count target reached** (Switch Engine EXOS + Fabric Engine SPBM + XIQ + NAC; `Requires verification` on WAF-blocked deep URLs) |
| `cloud` | 30 | 45 | 45 | 45 | **45** | ~120 | GCP Private Service Connect/Shared VPC, AWS Verified Access, Terraform drift governance |
| `services` | 40 | 48 | 48 | 108 | **108** | ~213 | **Batch 4 checkpoint complete (+60 of ~173 expansion vision); ~105 remaining** across F5 VIPRION/SSLO, Check Point MDS/ElasticXL/CloudGuard, Zscaler/Prisma/Netskope, Infoblox/BlueCat lifecycle, PKI HSM/SPIFFE/ARI/PQC & E2E Flows E–H (`SERVICES_EXPANSION_BACKLOG.md`) |
| `automation` | 30 | 42 | 42 | 42 | **42** | ~120 | Additional offline runnable pytest/pyATS projects, custom YANG modules, telemetry simulators |
| `cloud-native` | 0 | 10 | 35 | 35 | **35** | ~60 | Multi-region Gateway API mesh federation & Tetragon kernel-enforced L7 policy patterns |
| **Total** | **535** | **627** | **747** | **807** | **847** | ~1,238 | Depth-first expansion prioritized; no shallow padding |

---

## 2. Batch 3.5, Batch 4 & Batch 4.5 Achieved Summary

1. **Batch 3.5 Technical QA:** Resolved Issues A–D (`Cilium BGP v2` / `v2alpha1`, removed Graceful Restart & ISSU absolute zero-drop claims, fixed Junos SRX complete DNAT+Proxy-ARP) and built [content-quality-audit.cjs](content-quality-audit.cjs) (`confirmedErrors: 0`, `potentialInconsistencies: 0`).
2. **Batch 4 Enterprise Security & Application Delivery Checkpoint (`48 -> 108` Topics in `services`, `+60` new):** Delivered `8` F5 BIG-IP, `8` Check Point R82, `8` Zscaler/SSE, `8` Infoblox/DDI, `5` Cloudflare, `3` Akamai, `4` Netskope, `4` BlueCat, `8` Enterprise PKI, and `4` End-to-End Packet Flow Scenarios A–D with full UK/PL translations — plus Batch 4E `20` interactive triage scenarios (`30 → 50`), `8` Interview Panels (`31 → 39`), and `8` Python 3.11+ suites.
3. **Batch 4.5 Quality Corrections & Audit Hardening:** Corrected CA/B Forum `SC-081v3` `200d/100d/47d/10d` schedule (`svc-pki-short-lived-47day-governance`), refined `cn-cilium-bgp-lbipam-tor-integ` & Scenario 50 `ETP: Local` / BGP convergence bounds, verified Infoblox NIOS 9.0 `set traffic_capture` & `show db_replication`, repaired Batch 4C/4D missing category/subcategory `.name` fields, replaced all remaining Batch 4 `404`/generic URLs (`SOURCE_VERIFICATION.md`), completed a **60-topic manual technical sample review** (`TECHNICAL_SAMPLE_REVIEW.md` — repairing 5 additional URL/version mismatches), proved auditor detection across **20 synthetic tests** (`content-quality-audit.test.cjs`), and documented remaining work honestly in `SERVICES_EXPANSION_BACKLOG.md` (~105 remaining Services topics) and `CISCO_EXPERT_BACKLOG.md` (Batch 5 roadmap).
4. **Batch 5A Cisco Campus, Hardware/ASIC, StackWise/SVL, L2/Optics/PoE & Lifecycle Checkpoint (`cisco: 87 → 127`, `807 → 847`):** Fixed SVL/DAD/xFSU accuracy across EN/UK/PL; added `+40` deep Cisco topics (`56/56` `HTTP 200` official docs), `+20` Cisco Simulator scenarios (`50 → 70`), `ARCH #9` (`2x C9500-48Y4C SVL`), `MIG #9` (`50-Site / 2,000-Switch`), `REV #6`, `+6` Panels (`39 → 45`), `cisco-tools.js` (`7` calculators + STP drill), and `8` offline Python 3.11+ labs (`57` new tests). **No commit/push executed.**
5. **Next Queue (`Batch 5B+`):** Complete **Batch 5B** remaining Cisco Routing/MPLS/IS-IS/Multicast/ISE/SD-Access/NX-OS/ACI tracks (`CISCO_5A_PROGRESS.md` Section 4), continue Wave 6/7 `SERVICES_EXPANSION_BACKLOG.md` (~105 remaining Services topics), and run Containerlab / Linux VM topologies on a Docker/Linux host.
