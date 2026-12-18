# Curriculum Gap Analysis & Long-Term Roadmap (`CONTENT_GAPS.md`)

**Baseline Before Directive (`a13b8cd`):** `535` Topics across `11` Domains  
**Post-Batch 1 / Batch 2 / Batch 3 Checkpoints:** `553` -> `627` -> `747` Topics across `12` Domains  
**Current Checkpoint (`2026-12-18`, Post-Batch 3.5 + Batch 4):** **`807` Topics** across **`12` Domains** (`148` categories, `247` subcategories, `100%` genuine EN/UK/PL parity / `gaps: 0` / `0` Cyrillic in `pl`, `1,909` topic Q&As, `1,661` CLI blocks, `1,144` troubleshooting playbooks, `349` design briefs, `48` `PHASE_CASES`, `9` `ENGINEERING_ROLES`, `50` EN/UK/PL 4-Stage `TSHOOT_SIM_SCENARIOS`, `39` `INTERVIEW_PANELS`, `15` `PAN_ADVANCED_EXERCISES`, `8` `ARCHITECTURE_ASSIGNMENTS`, `8` `MIGRATION_PROJECTS`, `5` `CONFIG_REVIEWS`, `27` `labs/` directories with `25` executable Python suites, `0` `confirmedErrors`, `0` `potentialInconsistencies`)

---

## 1. Domain Volume vs Long-Term Targets

| Domain ID | Baseline (`a13b8cd`) | Batch 2 | Batch 3 | Batch 4 Current | Long-Term Target | Next Wave Focus (Batch 5+, Depth Over Filler) |
|---|---:|---:|---:|---:|---:|---|
| `core-engineering` | 60 | 70 | 70 | **70** | ~120 | SRv6/MPLS L3VPN, Multicast RP/SSM deep labs, deep enterprise capacity economics |
| `cisco` | 79 | 87 | 87 | **87** | ~150 | Catalyst 9200–9600 hardware limits/ROMMON/ISSU, Catalyst Center SWIM, SD-Access Fusion |
| `aruba` | 44 | 54 | 54 | **54** | ~100 | AOS-CX 6100–10000 specs, ClearPass Onboard/Guest, remaining multi-floor Wi-Fi 7 tuning |
| `palo-alto` | 64 | 83 | 83 | **83** | ~120 | Multi-VSYS enterprise segmentation, Prisma Access ZTNA connectors, Cortex XSIAM correlation |
| `fortinet` | 98 | 98 | 113 | **113** | ~130 | NP7 inline IPS hardware edge cases, FortiSASE SWG/ZTNA posture at global scale |
| `juniper` | 35 | 35 | 65 | **65** | ~70 | Optional MX/PTX Carrier-Grade NAT & Junos Evolved telemetry extensions |
| `arista` | 30 | 30 | 60 | **60** | ~70 | Optional SONiC/EOS multi-DCI EVPN-VXLAN & AVD CI container runner depth |
| `extreme` | 25 | 25 | 45 | **45** | ~45 | **Long-term target reached** (Switch Engine EXOS + Fabric Engine SPBM + XIQ + NAC) |
| `cloud` | 30 | 45 | 45 | **45** | ~120 | GCP Private Service Connect/Shared VPC, AWS Verified Access, Terraform drift governance |
| `services` | 40 | 48 | 48 | **108** | ~108 | **Long-term target reached** (`F5 BIG-IP`, `Check Point R82`, `Zscaler/Netskope SSE`, `Infoblox/BlueCat DDI`, `Cloudflare/Akamai Edge`, `Enterprise PKI`, `E2E Scenarios A–D`) |
| `automation` | 30 | 42 | 42 | **42** | ~120 | Additional offline runnable pytest/pyATS projects, custom YANG modules, telemetry simulators |
| `cloud-native` | 0 | 10 | 35 | **35** | ~60 | Multi-region Gateway API mesh federation & Tetragon kernel-enforced L7 policy patterns |
| **Total** | **535** | **627** | **747** | **807** | ~1,113 | Depth-first expansion prioritized; no shallow padding |

---

## 2. Batch 3.5 & Batch 4 Achieved Summary

1. **Batch 3.5 Technical QA:** Resolved Issues A–D (`Cilium BGP v2` / `v2alpha1`, removed Graceful Restart & ISSU absolute zero-drop claims, fixed Junos SRX complete DNAT+Proxy-ARP) and built [content-quality-audit.cjs](content-quality-audit.cjs) (`confirmedErrors: 0`, `potentialInconsistencies: 0`).
2. **Batch 4 Enterprise Security & Application Delivery (`48 -> 108` Topics in `services`):** Delivered `8` F5 BIG-IP, `8` Check Point R82, `8` Zscaler/SSE, `8` Infoblox/DDI, `5` Cloudflare, `3` Akamai, `4` Netskope, `4` BlueCat, `8` Enterprise PKI, and `4` End-to-End Packet Flow Scenarios A–D with full UK/PL translations.
3. **Batch 4E Troubleshooting, Labs & Interviews:** Added `20` 4-stage interactive troubleshooting scenarios (`30 → 50`), `8` Interview Panels (`31 → 39`), and `8` offline stdlib-only Python 3.11+ security/DDI/PKI/E2E automation labs (`41/41` new unit tests PASS).
4. **Next Queue (`Batch 5+`):** Execute Containerlab / Linux VM topologies on Docker/Linux host and continue depth-first additions in `cisco`, `palo-alto`, `aruba`, `core-engineering`, `cloud`, and `automation`.
