# Job Market Analysis — Poland, European Union & International Remote (`JOB_MARKET_ANALYSIS.md`)

- **Research Date:** 2026-12-17
- **Target Geography:** Poland (Warsaw, Kraków, Wrocław, Katowice), European Union (DACH / Benelux / Nordics), International Remote
- **Target Seniority:** Senior Network Engineer, Network Security Engineer, Cloud Network Engineer, Network Automation Engineer, Network Architect

---

## 1. Methodology, Sample Scope & Limitations

- **Method:** Live web search across public Polish & European tech job boards and aggregator summaries (No Fluff Jobs, Just Join IT, Randstad Poland, SmartWays, Infolet, eFinancialCareers EU, PaymetricLabs, Smenode, Schuberg Philis) conducted on **2026-12-17**.
- **Scope:** Representative qualitative scan of ~25 distinct Senior/Security/Cloud/Automation/Architect role summaries and compensation bands published for 2026 across Polish cities and EU remote teams.
- **Limitations (Honest Disclosure):**
  - Search engine summaries aggregate multiple job postings rather than returning raw ATS structured exports; therefore **no market-wide percentages** are fabricated or claimed from this sample.
  - Employment-contract salaries (*Umowa o Pracę*, UoP gross PLN/month) and B2B contractor rates (net + VAT PLN/month or PLN/hour) are reported separately.
  - Specific confidential employer rubrics or interview bank leaks are never implied.

---

## 2. Role-by-Role Competency Synthesis

### A. Senior Network Engineer (Warsaw, Kraków, Wrocław, Katowice / Hybrid)
- **Mandatory Core Requirements Observed:**
  - Enterprise routing & switching: **BGP**, **OSPF**, **EIGRP**, MPLS, VXLAN/EVPN Spine-Leaf (`Cisco Catalyst`, `Nexus`, `ISR/ASR`).
  - Next-Gen Firewall depth: **Palo Alto Networks (`PAN-OS`, `Panorama`)** or secondary `Fortinet FortiGate` / Cisco FTD.
  - Campus & wireless + NAC: **HPE Aruba (`AOS-CX`, `AirWave`, `Aruba Central`, `ClearPass`)** alongside `Cisco ISE`.
  - L2/L1 troubleshooting: STP/LACP/VLANs, dark fiber / optical budgets, Wireshark packet analysis.
  - English B2/C1 required for international change boards and multi-country operations.
- **Preferred / Differentiator Requirements:**
  - Python & Ansible automation; AWS Transit Gateway / Azure vWAN hybrid exposure; CCNP Enterprise/Security, CCIE, PCNSE, or Aruba ACSP/ACDX.
- **Observed 2026 Poland Compensation Benchmarks (Distinct Contract Models):**
  - *B2B (Net + VAT):* roughly **PLN 22,000 – 35,000+ / month** (~PLN 130 – 190+ / hour).
  - *UoP Employment Contract (Gross):* roughly **PLN 18,000 – 26,000+ / month** (total annual packages often PLN 250,000 – 340,000+ with bonuses/on-call depending on city tier; Warsaw typically 10–15% higher than Kraków/Wrocław).

### B. Senior Network Security Engineer & Cloud Security Engineer
- **Mandatory Requirements:**
  - Perimeter & SASE: Palo Alto (`App-ID`, `User-ID`, `GlobalProtect`, `WildFire`, `Prisma Access`), Fortinet (`FortiGate`, `FortiManager`, `FortiAnalyzer`, `SD-WAN`), **Zscaler (`ZIA` / `ZPA`)** SSL inspection & ZTNA.
  - Public Cloud Security: AWS (`VPC`, `TGW`, `Security Groups`, `Network ACLs`, `AWS Network Firewall`), Azure (`VNets`, `NSGs`, `UDRs`, `Azure Firewall`, `vWAN`, `ExpressRoute`).
  - EU Compliance literacy: **NIS2 / Polish KSC**, ISO 27001, segmentation evidence, immutable logs.
  - English B2/C1 mandatory; German B1/B2 frequent bonus for DACH enterprise support.

### C. Network Automation Engineer & Enterprise Network Architect (EU Remote)
- **Mandatory Requirements:**
  - Production Python (not just copy-paste snippets): `Netmiko`, `NAPALM`, `Scrapli`, `asyncio`, REST/NETCONF/YANG/gNMI API handling with pagination, backoff, retries, and unit tests (`pytest`).
  - Orchestration & Source of Truth: **Ansible**, **Terraform / OpenTofu** (Network-as-Code), **NetBox / Nautobot** webhook-to-CI/CD reconciliation (GitLab CI / GitHub Actions / Batfish).
  - Cloud-Native Networking: **Kubernetes (`CNI`, `kube-proxy`, `NetworkPolicy`, `Ingress`/`Gateway API`)** and **Cilium (`eBPF`, `Hubble`, `BGP Control Plane`)**.
  - Observability: Streaming telemetry (`gNMI`), `Prometheus`, `Grafana`, SLA/SLO reliability metrics.

---

## 3. Curriculum Alignment & Priority Gaps Identified

| Market Requirement (2026 EU/Poland) | Current Academy Coverage | Gap Severity & Immediate Action |
|---|---|---|
| **Palo Alto Operational Progression** (`PAN-OS 11.1`, App-ID, NAT, Policy Optimizer, SCM, Prisma Access, IPsec, HA) | 64 topics + 30-day PAN path (`Expedition` EOL notice added) | **High** → Deepen foundational-to-migration wave (pre/post-NAT, WildFire/DNS Security, Route-Based IPsec BGP, full FortiGate/ASA-to-PAN migration capstone). |
| **Kubernetes & Cilium eBPF Cloud-Native Networking** | Linux namespaces/VXLAN present in Core, **0 K8s/Cilium domain** | **Critical** → Create dedicated `cloud-native` domain (`Pods/Services/CNI/kube-proxy`, `Cilium eBPF + Hubble + BGP`, `Calico/NetworkPolicy`) with local `kind`/`k3d` design + offline Python validator. |
| **Network Reliability Engineering (SRE)** | Telemetry & change overlap covered across modules | **High** → Add dedicated SRE/Observability domain (`SLI/SLO/Error Budgets`, `Blameless RCA`, distinguishing symptom vs trigger vs root cause). |
| **Industrial / OT Networking (Purdue / IEC 62443 / MRP/PRP/PROFINET)** | 8 OT topics inside `core-engineering` + `forti-ot-iec62443-nis2` | **Medium-High** → Consolidate and expand OT defense, NAC manufacturing caveats, AGV/warehouse Wi-Fi, vendor remote access governance. |
| **TCP State, QUIC/HTTP/3, Single- vs Dual-Point Captures** | Covered in `wireshark-tcp-tls-diagnostics` (had single-point RTT fallacy) | **Immediate** → Correct single-point RTT/Zero Window overclaims and expand deep TCP congestion control, SACK, Window Scaling & QUIC/HTTP/3. |
| **Downloadable Python Automation & GitOps Projects** | `automation` 30 topics + `labs/netdevops/` | **High** → Add runnable offline multi-vendor inventory/compliance validator (`labs/inventory-compliance/`) and PKI certificate expiry auditor (`labs/cert-expiry-audit/`). |
| **Troubleshooting-First Interactive Mode & Global Enterprise Mock Track** | Static Q&A/incident reveal + 8 role tracks | **High** → Build step-by-step interactive symptom-to-root-cause troubleshooting simulator in UI + personalized English Communication & Global Role track. |
