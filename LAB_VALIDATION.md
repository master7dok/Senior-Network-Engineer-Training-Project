# Laboratory Validation Ledger (`LAB_VALIDATION.md`)

**Verification Environment:** Windows 11 Workstation · Node.js `v24.19.0` · Python `3.15.3` (`python3.15`) · Headless Chrome  
**Last Audit Date:** 2026-12-18

---

## 1. Downloadable Practical & Automation Lab Packages (`labs/`)

| Package Path | Technology Scope | Host Prerequisites | Execution Status (`2026-12-18`) | Automated Test Hook |
| :--- | :--- | :--- | :--- | :--- |
| `labs/linux/` | Linux netns, `tc tbf`/`netem`, VLAN, VXLAN (`link.sh`) | Linux VM (`iproute2`, `tc`, root/netns) | **Requires Linux VM** (unexecuted on Windows host) | Static reference in `core.js` |
| `labs/frr/` | Dual-AS FRRouting eBGP (`r1.conf`, `r2.conf`) | Docker / FRR / Containerlab | **Emulator config** (config artifact only on Windows) | Static download in `app.js` |
| `labs/ospf-mtu/` | OSPF EXSTART MTU mismatch (`mtu.clab.yml`, `lab.py`) | Containerlab + FRR for clab; Python 3.11+ | **`test_lab.py` Locally executed (6/6 PASS)**; `mtu.clab.yml` pending Linux VM | `labs/ospf-mtu/test_lab.py` |
| `labs/phase3/` | Synthetic Wireshark/TCP triage (`packet_lab.py`, 5 `.pcap`s) | Python 3.11+ (`scapy` optional) | **`test_packet_lab.py` Locally executed (5/5 PASS)** | `labs/phase3/test_packet_lab.py` |
| `labs/bgp-leak/` | 3-Router AS-path / prefix-list leak (`bgp-leak.clab.yml`, `test_bgp_leak.py`) | Containerlab + FRR 10.x; Python 3.11+ | **`test_bgp_leak.py` Locally executed (5/5 PASS)**; clab pending Linux VM | `python-test.cjs` |
| `labs/netdevops/` | NetBox SoT drift & NETCONF confirmed-commit simulator | Python 3.11+ | **`test_netdevops.py` Locally executed (5/5 PASS)** | `python-test.cjs` |
| `labs/pcaps/` | Pure-Python `.pcap` captures (IPsec PMTUD, LACP, BGP Cease) | Python 3.11+ + Wireshark/tshark | **`test_pcaps.py` Locally executed (3/3 PASS)**; visual Wireshark GUI pending | `python-test.cjs` |
| `labs/inventory-compliance/` | Multivendor CDP/LLDP/VLAN/EOL firmware drift compliance validator | Python 3.11+ stdlib | **`test_compliance.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/cert-expiry-audit/` | Enterprise firewall/NAC TLS/PKI certificate expiry & weak-crypto auditor | Python 3.11+ stdlib | **`test_cert_audit.py` Locally executed (4/4 PASS)** | `python-test.cjs` |
| `labs/config-drift-gitops/` | Multi-vendor GitOps intended-vs-observed config drift severity checker | Python 3.11+ stdlib | **`test_drift_gitops.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/pre-post-validation/` | Maintenance change GO/ROLLBACK_ABORT gate (BGP/OSPF/LACP/Optics/STP) | Python 3.11+ stdlib | **`test_validation.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/netbox-reconciliation/` | Paginated mock NetBox API + HTTP `429`/`504` retries + LLDP/serial recon | Python 3.11+ stdlib | **`test_reconciliation.py` Locally executed (6/6 PASS)** | `python-test.cjs` |
| `labs/firmware-lifecycle/` | Multi-wave EoS/PSIRT HA/SVL/VSX firmware scheduler (peer separation invariants) | Python 3.11+ stdlib | **`test_firmware_lifecycle.py` Locally executed (6/6 PASS)** | `python-test.cjs` |
| `labs/health-compliance-reporting/` | Dual-audience health, error-budget burn rate & CIS/NIS2 reporter | Python 3.11+ stdlib | **`test_health_compliance.py` Locally executed (6/6 PASS)** | `python-test.cjs` |
| `labs/interface-health-analyzer/` | DOM/DDM Rx/Tx optical thresholds, CRC/FEC/discards & LACP member health parser | Python 3.11+ stdlib | **`test_interface_health.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/bgp-policy-validator/` | Multi-vendor BGP bogon, private-ASN, RPKI invalid & route-leak policy gate | Python 3.11+ stdlib | **`test_bgp_policy.py` Locally executed (6/6 PASS)** | `python-test.cjs` |
| `labs/evpn-vxlan-consistency/` | Leaf-Spine EVPN-VXLAN MLAG/SVI/VNI/RT/underlay MTU consistency auditor | Python 3.11+ stdlib | **`test_evpn_vxlan.py` Locally executed (5/5 PASS)** | `python-test.cjs` |
| `labs/k8s-connectivity-evidence/` | End-to-end K8s Service/EndpointSlice/CoreDNS/Cilium/Calico/NGFW path triage | Python 3.11+ stdlib | **`test_k8s_evidence.py` Locally executed (5/5 PASS)** | `python-test.cjs` |
| `labs/migration-readiness-assessor/` | Multi-wave Catalyst/NX-OS/FortiOS migration readiness, rollback & CoA/HA gate | Python 3.11+ stdlib | **`test_migration_readiness.py` Locally executed (6/6 PASS)** | `python-test.cjs` |
| `labs/f5-as3-policy-auditor/` | F5 AS3 `/Common` safety, `$::` CMP demotion, ECV `Host:`, and one-arm SNAT auditor | Python 3.11+ stdlib | **`test_as3_auditor.py` Locally executed (6/6 PASS)** | `python-test.cjs` |
| `labs/fw-nat-shadow-analyzer/` | PAN-OS (`Post-NAT Zone`) & Check Point (`Manual Proxy ARP`) NAT/shadow auditor | Python 3.11+ stdlib | **`test_nat_shadow.py` Locally executed (5/5 PASS)** | `python-test.cjs` |
| `labs/ddi-split-dns-consistency/` | Split-Horizon `_msdcs` delegation, external RFC 1918 leak, RFC 1982 SOA & WAPI paging | Python 3.11+ stdlib | **`test_split_dns.py` Locally executed (5/5 PASS)** | `python-test.cjs` |
| `labs/sse-pac-bypass-validator/` | Zscaler `100.64` PAC DIRECT, VPN headend bypass, DoH canary & Split-Exclude auditor | Python 3.11+ stdlib | **`test_pac_sse.py` Locally executed (5/5 PASS)** | `python-test.cjs` |
| `labs/pki-chain-crl-ocsp-auditor/` | X.509 missing Intermediate Sub-CA, CRL `NextUpdate`, `397d` RADIUS & `47d` `<33%` | Python 3.11+ stdlib | **`test_pki_chain.py` Locally executed (6/6 PASS)** | `python-test.cjs` |
| `labs/e2e-packet-path-tracer/` | Multi-hop hybrid & K8s tracer (MSS, TGW Appliance Mode, F5 SNAT, ECMP, `rp_filter`) | Python 3.11+ stdlib | **`test_e2e_tracer.py` Locally executed (5/5 PASS)** | `python-test.cjs` |
| `labs/cdn-waf-origin-verifier/` | Cloudflare `Flexible` loop, origin lock-down, Terraform ruleset & Akamai Cache Key | Python 3.11+ stdlib | **`test_cdn_origin.py` Locally executed (5/5 PASS)** | `python-test.cjs` |
| `labs/ztna-posture-scim-reconciler/` | Entra `>150` SAML overage, disabled-user sessions, Publisher FW & EDR posture audit | Python 3.11+ stdlib | **`test_ztna_scim.py` Locally executed (4/4 PASS)** | `python-test.cjs` |
| `labs/cisco-stack-health-analyzer/` | Catalyst 9200/9300 StackWise priority, ring integrity, V/L-Mismatch & StackPower (`show switch` CLI + JSON) | Python 3.11+ stdlib | **`test_stack_health.py` Locally executed (8/8 PASS)** | `python-test.cjs` |
| `labs/cisco-svl-redundancy-validator/` | Catalyst 9500/9600/9400 SVL links, slot diversity, 1G/SFP-10G-T-X/BFD rejections & Recovery Reload | Python 3.11+ stdlib | **`test_svl_redundancy.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/cisco-etherchannel-analyzer/` | Catalyst/MEC LACP vs `mode on`, `(s)`/`(I)` flags, split Partner System IDs & `src-dst-ip` polarization | Python 3.11+ stdlib | **`test_etherchannel.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/cisco-stp-root-validator/` | CST/RSTP/PVST Root Bridge & Dijkstra Root Path Cost, Edge BPDU Guard, Root/Loop Guard & short/long cost | Python 3.11+ stdlib | **`test_stp_root.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/cisco-optical-budget-calc/` | Multi-hop SMF/MMF dB/dBm link budgets, DOM asymmetry & `10G-ER`/`ZR` RX overload attenuator detection | Python 3.11+ stdlib | **`test_optical_budget.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/cisco-poe-budget-planner/` | Catalyst 9300/X/L/LM `802.3af/at/bt` PoE budgets, `1900W@115V->1500W` derating & StackPower N+1 failover | Python 3.11+ stdlib | **`test_poe_budget.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/cisco-iosxe-upgrade-readiness/` | C9200–C9600 Install/Bundle, `flash:` headroom, `show xfsu eligibility` (802.1D/FPGA), ISSU gate & pre-snapshots | Python 3.11+ stdlib | **`test_upgrade_readiness.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/cisco-hardware-lifecycle-report/` | 50-site / 2,000-switch Catalyst fleet inventory, LDOS alerts, wave prioritization & rollback staffing math | Python 3.11+ stdlib | **`test_lifecycle_report.py` Locally executed (7/7 PASS)** | `python-test.cjs` |

---

## 2. Verification & Classification Integrity Rules

- **`Locally executed`:** All **31** automated Python `unittest` suites inside `python-test.cjs` (**`183`** unit tests total across `31` files) + `37` inline fixture checks (`22` automation + `8` workshop + `4` vendor Python + `3` Node) + `ospf-mtu` (`6/6`) + `phase3` (`5/5`) = **`194` Python unit tests + `37` fixture checks** verified directly on Windows 11 with Python `3.15.3` (`python3.15 -B`), plus **`10/10`** Cisco interactive calculator/drill unit tests (`node cisco-tools.test.cjs`) and **`20/20`** synthetic defect-detection & clean regression checks (`node content-quality-audit.test.cjs`).
- **`Simulated` / `Virtual Appliance` / `Emulator tested`:** Proprietary firewall/switch CLI sessions, Catalyst 9200–9600/F5/Check Point/Zscaler/Infoblox/Cloudflare/Akamai/Netskope/BlueCat/PKI outputs, E2E AWS/K8s traces, and `#/academy/tshoot` `70`-scenario evidence remain explicitly marked **`Simulated evidence`**. Live proprietary appliances and Docker/Containerlab kernel tests were not executed on this Windows workstation (`Device tested: 0`).
