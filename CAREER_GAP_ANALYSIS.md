# European Senior Network Engineer Career Gap Analysis (`CAREER_GAP_ANALYSIS.md`)

**Reviewer Persona:** Principal Network Architect / Technical Interviewer hiring Senior Network Engineers & Senior Network Security Engineers across **Poland, DACH, Nordics, and EU Enterprise Markets**  
**Review Baseline:** Post-Phase 3 Repository Checkpoint (`9ccc845`, `519 topics`, `11 domains`, `44 PHASE_CASES`, `8 ENGINEERING_ROLES`)  
**Scope Note:** This analysis evaluates curriculum readiness against typical European enterprise/MSSP/carrier-neutral technical job requirements and public vendor certification blueprints (CCNP ENCOR/ENARSI, PCNSE, NSE 4–7 / FCP–FCX, ACSP/ACDX, JNCIS/JNCIP-ENT). It does not cite private employer hiring rubrics or invent salary/demand statistics.

---

## 1. Executive Verdict

The Senior Network Engineer Hub is **exceptionally strong in Layer 2/Layer 3 fundamentals, cross-vendor firewall troubleshooting (Palo Alto, Fortinet), Cisco campus/DC architectures, and Aruba ClearPass/wireless troubleshooting**. Following Phase 3 (`phase-*.js`), its 44 deep incident investigations and 8 role-based interview tracks (`ENGINEERING_ROLES`) closely mirror how senior panels test incident triage rather than rote trivia.

However, from a European enterprise interviewer's standpoint, **high-value architectural and hands-on execution gaps remain** where strong Senior/Lead candidates separate themselves from mid-level administrators:

| Domain | Current Curriculum Depth | EU Senior/Lead Market Expectation | Primary Gap |
| :--- | :--- | :--- | :--- |
| **Cisco Enterprise & DC** | **High** (73 topics, 100% ENCOR HTML lesson map, C9200–C9600, C9800, Nexus vPC/EVPN, SD-WAN, ACI) | CCNP/CCIE-level troubleshooting + IOS-XE 17.x/26.x / Catalyst Center / ISE HA & pxGrid | Multi-PSN ISE failover/pxGrid integration, Catalyst Center Assurance API automation, deep Catalyst 9800 RF/RRM internals |
| **Palo Alto (PAN-OS / Panorama / SCM)** | **High** (60 topics, 7-day bootcamp, SP3, App-ID, SSL decryption, PBF, HA, Panorama, BGP/OSPF) | PCNSE + production Panorama multi-firewall operations + Strata Cloud Manager (SCM) / Prisma Access SASE | Strata Cloud Manager / Prisma Access deep operational labs (service connections, mobile user ZTNA vs NGFW policy divergence), GlobalProtect HIP checks |
| **Fortinet (FortiOS / FortiManager / SD-WAN)** | **Very High** (96 topics across NGFW, FortiManager, FortiSwitch, FortiAP, OT, SD-WAN/ADVPN) | FCP/FCSS Security & SD-WAN + zero-trust OT/IT segmentation (NIS2 alignment) + FortiGate NPU/SPU internals | Multi-hub ADVPN 2.0 BGP on loopback design, FortiSASE integration, NIS2/IEC 62443 firewall compliance audit templates |
| **HPE Aruba (AOS-CX / ClearPass / Central)** | **High** (40 topics: VSX, VSF, UBT, AOS 8/10, ClearPass CoA/Role Mapping, Wi-Fi 6E/7) | ACSP/ACDX campus & ClearPass NAC replacement of legacy ISE or mixed-vendor switch estates | ClearPass Multi-Master/Publisher-Subscriber replication failures, OnGuard/Posture compliance, Aruba Central New Central UI/API workflows |
| **Routing & Core Transport** | **High** (60 topics + FRR/Linux executable labs + DWDM/CWDM/OT) | Deterministic BGP communities/RPKI/EVPN-VXLAN/MPLS L3VPN + IPv6 dual-stack operations | Production IPv6 Enterprise Migration (SLAAC vs DHCPv6, NAT64/DNS64, RA Guard + First-Hop Security), EVPN Type-5 multi-vendor DCI |
| **Cloud Networking (AWS / Azure / GCP)** | **Medium-High** (30 topics covering TGW, Direct Connect, Azure vWAN, UDR asymmetry, GCP HA VPN) | Terraform/IaC Hub-Spoke landing zone design, Azure vWAN Secured Virtual Hub vs third-party NVAs, BGP over Direct Connect/ExpressRoute | End-to-end executable Terraform / OpenTofu cloud lab state (`plan`/`apply` dry-runs against LocalStack or validated graph plans) and FinOps/egress cost optimization |
| **Network Automation & DevNetOps** | **Medium** (30 conceptual/contract topics + Python validator suite; missing hands-on CI/CD repo lab) | GitOps NetDevOps pipeline (NetBox SoT → Jinja2/Nornir or Ansible → Batfish/pyATS pre-check → Netmiko/NAPALM/NETCONF → gNMI post-check) | Full executable NetBox-to-FRR CI/CD lab repository (`docker compose` or Containerlab + pytest/pyATS assertions) |
| **European Regulatory & Architectural Leadership** | **Emerging** (`change-state`, `change-overlap`, OT conduits, `ENGINEERING_ROLES`) | NIS2 / DORA resilience documentation, HLD/LLD trade-off defense, CAB risk sign-off, RFC/ADR writing | Downloadable HLD/LLD & ADR templates mapped to EU NIS2/DORA technical controls (segmentation, immutable logging, BCDR recovery testing) |

---

## 2. Ranked Career Gaps by Market Value (Poland & EU Enterprise / Consulting)

### Rank 1 (Highest Immediate Payoff): Executable Multi-Router & Security Lab Packaging (Containerlab + FRR + Wireshark PCAPs)
- **Why interviewers care:** European senior interviews almost always include a live whiteboard or screen-share scenario ("Walk me through why BGP/OSPF/ECMP/MTU broke here"). Currently, `labs/frr/`, `labs/linux/`, `labs/ospf-mtu/`, and `labs/phase3/` cover small Linux/FRR and packet-processing units, whereas **400+ hardware/virtual-appliance labs remain read/study exercises**.
- **Gap:** Need multi-node Containerlab topologies (e.g., 2-spine / 4-leaf EVPN-VXLAN FRR lab, OSPF multi-area stub/NSSA redistribution loop lab, WireGuard/strongSwan IPsec MTU-blackhole lab) PLUS downloadable sanitized `.pcapng` trace files so learners on Windows without Linux VMs can still open real packet captures in Wireshark to solve incidents.

### Rank 2: Enterprise NetDevOps GitOps Pipeline (Source of Truth → Validation → Deployment)
- **Why interviewers care:** Senior Infrastructure & Network Automation postings in Warsaw, Kraków, Wrocław, Munich, and Amsterdam increasingly expect CI/CD-driven network changes rather than manual CLI copy-paste.
- **Gap:** While `automation` covers API contracts (`netbox-page-integrity`, `tf-plan-exit`, `netconf-confirm-window`), learners lack an integrated end-to-end workflow showing how **NetBox inventory → Ansible/Nornir/Python YAML diff → Containerlab/pyATS pre-flight → NETCONF confirmed-commit → Prometheus/gNMI post-check** works together cleanly.

### Rank 3: NIS2 / IEC 62443 Industrial & Critical Infrastructure Resilience (OT + Firewalls + NAC)
- **Why interviewers care:** Across Poland and Central Europe (manufacturing, energy, logistics, banking DORA), senior engineers with industrial/campus backgrounds are uniquely positioned when they connect **L2/OT protocols (MRP, PRP, PROFINET, VLAN isolation)** directly to **NIS2/IEC 62443 zone & conduit governance, Immutable Syslog/SIEM evidence, and Zero Trust Firewalling (FortiGate/Palo Alto + ClearPass/ISE)**.
- **Gap:** OT switching topics exist in `core-engineering` and `fortinet`, and `technical-verification.json` tracks source proofs, but dedicated NIS2/DORA incident response & firewall audit checklists (identifying flat IT/OT risk, jump-host MFA, backup immutability tests) are missing.

### Rank 4: Modern SASE / SSE + Zero Trust Remote Access Architecture (Prisma Access, Zscaler ZPA/ZIA, FortiSASE)
- **Why interviewers care:** Legacy MPLS backhauling + hardware VPN concentrators are actively being replaced across multi-site EU companies. Interviewers drill split-tunnel DNS, SAML IdP token lifetimes, Private App Connector placement, and SSL decryption exceptions for pinned apps.
- **Gap:** `services` covers Zscaler ZIA/ZPA (`zpa-group-path`, `zia-pac-decision`) and Palo Alto covers `GlobalProtect`, while **Prisma Access / Strata Cloud Manager** operational architecture and **Zscaler vs GlobalProtect vs FortiSASE** side-by-side design trade-offs need deeper lab/architecture coverage.

### Rank 5: IPv6 Dual-Stack Enterprise Rollout & Carrier-Neutral Peering
- **Why interviewers care:** Cloud providers (AWS/Azure/GCP), telecom backbones, and modern Kubernetes/service estates increasingly require IPv6 literacy beyond exam basics (`fe80::` next-hops, OSPFv3/MP-BGP IPv6 unicast, RA Guard, DHCPv6 Prefix Delegation vs SLAAC, DNS64/NAT64 troubleshooting).
- **Gap:** `ipv6-ptb` and `ra-forwarding` + `xe-vrrp-families` cover specific faults, whereas a cohesive **Enterprise IPv6 Migration Playbook** (addressing plan `/48 → /56 → /64`, FHRP dual-stack, firewall dual-stack security policy parity) is absent.

### Rank 6: System Design / Whiteboarding Practice (HLD + LLD Trade-Off Defense in English)
- **Why interviewers care:** Principal/Architect rounds in international companies evaluate structured English communication: clarifying constraints, proposing two valid options (e.g., L3 Routed Access vs EVPN-VXLAN vs SD-Access), quantifying failure domains, and stating exact rollback criteria.
- **Gap:** `ENGINEERING_ROLES` and `week-leadership` test this partially, but adding 4–6 **Full 45-Minute Architecture Case Studies** (with requirements brief, capacity math, HLD/LLD review rubric, and annotated bad vs. Principal-grade spoken English responses) will directly bridge senior-to-architect interviews.

---

## 3. Recommended Prioritized Backlog for Next Cortex / Antigravity Sessions

### Next Cortex Session (Recommended Engineering Priorities)
1. **Executable Containerlab + Downloadable PCAP Bundle (`labs/containerlab/` + `labs/pcaps/`):**
   - Build 3 self-contained open-source FRR/Linux Containerlab topologies (`bgp-ebgp-community-leak`, `ospf-area-redistribution-loop`, `ipsec-pmtud-mss`) plus Python-generated synthetic `.pcap` captures downloadable straight from topic pages (`app.js`).
   - Add automated CI/local validation scripts (`python-test.cjs`) verifying packet parsing and FRR route-policy logic cleanly.
2. **NetDevOps GitOps End-to-End Lab (`labs/netdevops/`):**
   - Add a reproducible Python/Nornir/YAML-schema validation + `NETCONF confirmed-commit` + drift-detection exercise and connect it to `netbox-page-integrity`, `policy-diff`, `ansible-peer-assert`, and `netconf-confirm-window`.
3. **SASE / Prisma Access / Strata Cloud Manager & ADVPN 2.0 Deepening:**
   - Upgrade 3–4 Palo Alto cloud/SCM topics (`day6-panorama-scm`, ZTNA service-connection routing, GP HIP policy) and add an Fortinet ADVPN 2.0 on-loopback + BGP-per-overlay reference topic.
4. **NIS2 / IEC 62443 + Enterprise IPv6 Migration Architecture Playbook:**
   - Add structured HLD/LLD decision worksheets for EU NIS2/DORA infrastructure resilience and dual-stack IPv6 rollout (`slaac` vs `dhcpv6`, `ra-guard`, firewall parity).

### Next Antigravity Session (Recommended Review & Release Priorities)
1. Independently execute/verify any new `labs/containerlab/` and `.pcap` Python validators added by Cortex.
2. Audit newly added technical accuracy against RFCs, PAN-OS / FortiOS / AOS-CX docs, and update `technical-verification.json` + `TECHNICAL_REVIEW.md`.
3. Translate any newly created Cortex topics immediately into Ukrainian (`uk`) and Polish (`pl`) to maintain zero localization regressions (`gaps: 0` target).
4. Execute full 5-command validation suite + headless browser regression checks and publish signed/verified GitHub release.
