# Curriculum Gap Analysis & Long-Term Roadmap (`CONTENT_GAPS.md`)

**Baseline Before Directive (`a13b8cd`):** `535` Topics across `11` Domains (`100%` EN/UK/PL parity, `48` `PHASE_CASES`, `8` `ENGINEERING_ROLES`)  
**Post-Batch 1 Checkpoint:** `553` Topics across `12` Domains  
**Current Checkpoint (`2026-12-17`, Post-Batch 2 Multi-Domain Expansion):** **`627` Topics** across **`12` Domains** (`137` categories, `208` subcategories, `100%` genuine EN/UK/PL parity / `gaps: 0` / `0` English-fallback titles or overviews, `1,453` topic Q&As / `1,624` unique prompts across all banks, `169` design briefs, `48` `PHASE_CASES`, `9` `ENGINEERING_ROLES`, `15` EN/UK/PL 4-Stage `TSHOOT_SIM_SCENARIOS`, `15` `PAN_ADVANCED_EXERCISES`, `3` `ARCHITECTURE_ASSIGNMENTS`, `3` `MIGRATION_PROJECTS`, `5` `CONFIG_REVIEWS`, `14` downloadable lab packages)  
**Comparison Targets:** Long-Term Mastery Targets (Directive Sections 7–26) + 2026 European/Polish Job Market Analysis (`JOB_MARKET_ANALYSIS.md`)

---

## 1. Domain Volume vs Long-Term Targets

| Domain ID | Baseline (`a13b8cd`) | Batch 1 | Batch 2 Current | Long-Term Target | Next Wave Focus (Batch 3+, Quality Over Filler) |
|---|---:|---:|---:|---:|---|
| `core-engineering` | 60 | 65 | **70** | ~120 | SRv6/MPLS L3VPN, Multicast RP/SSM deep labs, deep enterprise capacity economics |
| `cisco` | 79 | 79 | **87** | ~150 | Catalyst 9200–9600 hardware limits/ROMMON/ISSU, Catalyst Center SWIM, SD-Access Fusion |
| `aruba` | 44 | 46 | **54** | ~100 | AOS-CX 6100–10000 specs, ClearPass Onboard/Guest, remaining multi-floor Wi-Fi 7 tuning |
| `palo-alto` | 64 | 68 | **83** | ~120 | Multi-VSYS enterprise segmentation, Prisma Access ZTNA connectors, Cortex XSIAM correlation |
| `fortinet` | 98 | 98 | **98** | ~130 | FortiOS 7.6.3+ IKEv2 TCP-443 scale, NP7 inline IPS hardware edge cases, FortiSASE |
| `juniper` | 35 | 35 | **35** | ~70 | EVPN Type-5/CRB/ERB, SRX MNHA/Chassis Cluster, Mist Marvis/Wired/WAN deep-dives |
| `arista` | 30 | 30 | **30** | ~70 | Symmetric IRB/EVPN MH, CloudVision Studios CI/CD, 400G/800G RoCEv2 ECN/PFC AI fabrics |
| `extreme` | 25 | 25 | **25** | ~45 | Switch Engine/EXOS vs Fabric Engine SPB-ISIS, Dual-Persona hardware conversions |
| `cloud` | 30 | 33 | **45** | ~120 | GCP Private Service Connect/Shared VPC, AWS Verified Access, Terraform drift governance |
| `services` | 40 | 40 | **48** | ~100 | F5 AFM/ASM WAF, Check Point R82 CloudGuard, Zscaler ZDX, Infoblox BloxOne Threat Defense |
| `automation` | 30 | 30 | **42** | ~120 | Additional offline runnable pytest projects (`robot/pyATS`, custom YANG modules, telemetry simulators) |
| `cloud-native` | 0 | 4 | **10** | ~60 | Istio ambient vs Cilium service mesh, eBPF XDP DDoS pipelines, bare-metal BGP Anycast Ingress |
| **Total** | **535** | **553** | **627** | ~1,105 | Depth-first expansion prioritized; no shallow padding |

---

## 2. Batch 2 Targets Achieved vs Next Development Queue

1. **Priority 1 — Palo Alto Networks (`68 → 83`, +15 topics + `PAN_ADVANCED_EXERCISES` 31–45):** Complete, progressive architecture/operations curriculum from SP3 ingress/session lifecycle and PBF/VR routing through SSL decryption, OCSP/CRL, GlobalProtect SAML, Active/Active HA, Panorama stacks, RBAC/partial commits, DP buffer triage, RMA/MRT recovery, and post-Expedition EOL cutover.
2. **Priority 2 & 4 — Cloud & Aruba (`cloud` `33 → 45`, `aruba` `46 → 54`, +20 topics):** AWS IPAM/IGW/NATGW/TGW/DX/Network Firewall/Cloud WAN, Azure VNet UDRs/HA NVA ILB/ExpressRoute FastPath/vWAN Routing Intent/PrivateLink, plus AOS-CX VSX live upgrade, VSF MAD, EVPN campus, Central hierarchy, AOS-10 Microbranch, 802.11k/v/r roaming, ClearPass EAP-TLS OCSP/CRL, and UBT.
3. **Priority 3, 7 & 8 — Automation, Cloud-Native & Core (`automation` `30 → 42`, `cloud-native` `4 → 10`, `core-engineering` `65 → 70`, +23 topics):** Production Python `asyncio`/Scrapli, TextFSM/TTP, Nornir, Ansible Check-Mode, Terraform State, NetBox GraphQL/Webhooks, Batfish, pyATS, GitOps CI/CD, gNMI, Vault OIDC, SWIM, K8s NetworkPolicy/ClusterMesh/Gateway API/Tetragon/Multus-SRIOV, Chaos GameDays, and 5 enterprise HLD/DDI/QoS/Rollback topics.
4. **Priority 5 & 6 — Cisco & Enterprise Services (`cisco` `79 → 87`, `services` `40 → 48`, +16 topics):** C9500/C9600 SVL/DAD, IOS-XE EVPN campus, Catalyst UADP CoPP/punts, BGP RPKI/Add-Path, OSPF TI-LFA, ISE PSN/PKI HA & CoA/IoT profiling, SD-WAN TLOC/OMP/BFD, plus F5 LTM/GTM/iRules, Check Point R82 ClusterXL/Maestro, Zscaler ZIA/ZPA, and Infoblox NIOS Grid/DNSSEC.
5. **Simulator, Projects & 5 Python Automation Suites:** Extended `#/academy/tshoot` from `5` to **`15` EN/UK/PL branching scenarios**; delivered `#/academy/projects` with **`3` Architecture Assignments, `3` Migration Projects & `5` Flawed Config Reviews**; and delivered all **5 runnable stdlib Python projects** (`32/32` unit tests PASS on `python3.15`).
6. **Next Queue (Batch 3 Focus):** Deepen Juniper (`35`), Arista (`30`), Extreme (`25`), FortiOS `7.6.3+` migration case studies, and translate `#/academy/projects` deep deliverable checklists + `PHASE_CASES` / `ENGINEERING_ROLES` text cards into `uk`/`pl`.
