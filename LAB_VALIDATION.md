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
| `labs/rt-bgp-bestpath-auditor/` | BGP neighbor hygiene, GTSM/TCP-AO/RPKI & Cisco Steps 0–13 Best-Path simulator | Python 3.11+ stdlib | **`test_bgp_bestpath_auditor.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/rt-ospf-lsdb-analyzer/` | OSPF Dijkstra SPF, Area 0 partition, ref-BW 100 tie, MTU `EXSTART` & Type-5/7 FA checker | Python 3.11+ stdlib | **`test_ospf_lsdb_analyzer.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/rt-redist-loop-detector/` | Multi-ASBR mutual redistribution graph (`EIGRP 170 vs OSPF 110`) tag & AD loop checker | Python 3.11+ stdlib | **`test_redist_loop_detector.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/rt-ipv6-ndp-acl-auditor/` | IPv6 ACL ICMPv6 PTB/NDP simulation, `RA-Guard`, `/127` vs `/64` & ULA leak auditor | Python 3.11+ stdlib | **`test_ipv6_ndp_acl_auditor.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/rt-qos-policy-validator/` | IOS-XE MQC LLQ `<=33%`, `2P6Q3T` vs `HQoS`, serialization delay & WRED/ECN validator | Python 3.11+ stdlib | **`test_qos_policy_validator.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/rt-mcast-rpf-auditor/` | PIM RPF parity, Anycast-RP MSDP `update-source` uniqueness, IGMP querier & SSM validator | Python 3.11+ stdlib | **`test_mcast_rpf_auditor.py` Locally executed (8/8 PASS)** | `python-test.cjs` |
| `labs/rt-bfd-fhrp-convergence/` | Asymmetric RFC 5880 BFD timer math, `C-bit` GR conflict & FHRP preempt delay alignment | Python 3.11+ stdlib | **`test_bfd_fhrp_convergence.py` Locally executed (8/8 PASS)** | `python-test.cjs` |
| `labs/rt-isis-area-leak-checker/` | ISO `NET`/System-ID uniqueness, `metric-style wide`, CLNS MTU, overload & L2->L1 leak checker | Python 3.11+ stdlib | **`test_isis_area_leak_checker.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/rt-vrf-mpls-leak-auditor/` | VRF RD uniqueness, cross-zone RT leak check, PHP `explicit-null` & LDP loopback check | Python 3.11+ stdlib | **`test_vrf_mpls_leak_auditor.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/rt-mtu-mss-pmtud-calc/` | `GRE`/`VXLAN`/`IPsec` encap overhead, TCP MSS clamp margin & OSPF MTU audit | Python 3.11+ stdlib | **`test_mtu_mss_pmtud.py` Locally executed (8/8 PASS)** | `python-test.cjs` |
| `labs/frr-proxmox-routing-labs/` | 3 Containerlab + FRR 10.2 topologies (`ospf-multiarea-nssa`, `bgp-dual-isp-rr-communities`, `redist-two-way-tag-fix`) | Linux VM + Proxmox Containerlab + `frrouting/frr:v10.2.1` | **Requires Linux VM / Proxmox Containerlab (Not Executed on Windows Host)** | Static download in `app.js` |
| `labs/nac-psn-capacity-planner/` | Distributed ISE PSN sizing, reboot-storm TPS, WAN RTT (`100/300ms`) & `N+1` failover planner | Python 3.11+ stdlib | **`test_psn_capacity_planner.py` Locally executed (6/6 PASS)** | `python-test.cjs` |
| `labs/nac-cert-eku-validator/` | EAP-TLS / TEAP SAN (`UPN`/`DNS`), Client/Server Auth EKU (`3.2`/`3.1`), key size & `397d` checker | Python 3.11+ stdlib | **`test_nac_cert_eku_validator.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/nac-policy-consistency-checker/` | ISE authZ rule shadowing (`MAB-CatchAll`), broken dACL refs & `closed` port Critical-Auth gate | Python 3.11+ stdlib | **`test_nac_policy_consistency.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/nac-switch-session-analyzer/` | Catalyst `show access-session` host-mode limits, stuck authc, failed dACL & legacy-vs-C3PL parser | Python 3.11+ stdlib | **`test_nac_switch_session_analyzer.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/nac-radius-attr-mapper/` | Cisco ISE `dACL`/`SGT`/`redirect` vs Aruba ClearPass DUR vs Juniper/Arista RADIUS AVP & CoA `3799`/`1700` mapper | Python 3.11+ stdlib | **`test_nac_radius_attr_mapper.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/nac-ise-auth-trend-analyzer/` | ISE MnT Live Logs triage (`CRL`, `CredGuard PEAP`, `missing 3.2 EKU`, `PSN timeout`, `CoA NAT`) | Python 3.11+ stdlib | **`test_ise_auth_trend_analyzer.py` Locally executed (6/6 PASS)** | `python-test.cjs` |
| `labs/nac-endpoint-inventory-recon/` | ISE Profiling (`certainty`), `LAA` randomized MACs & CMDB/OT exclusion reconciler | Python 3.11+ stdlib | **`test_nac_endpoint_recon.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/nac-radius-acct-analyzer/` | RADIUS `Acct-Interim-Interval`, stale zombie sessions, `UDP 1813` vs `CoA-NAK` NAT mismatch auditor | Python 3.11+ stdlib | **`test_radius_acct_analyzer.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/nac-dyn-vlan-validator/` | Access-switch local VLAN DB, `Voice Domain` CDP/LLDP-MED, `CTS SGT` & `CMD 0x8909` MTU (`>=1526B`) auditor | Python 3.11+ stdlib | **`test_nac_dyn_vlan_validator.py` Locally executed (7/7 PASS)** | `python-test.cjs` |
| `labs/nac-migration-readiness/` | 50-site / 2,000-switch / 40,000-endpoint Monitor -> Low-Impact -> Closed cutover readiness assessor | Python 3.11+ stdlib | **`test_nac_migration_readiness.py` Locally executed (7/7 PASS)** | `python-test.cjs` |

---

## 2. Verification & Classification Integrity Rules

- **`Locally executed`:** All **51** automated Python `unittest` suites inside `python-test.cjs` (**`324`** unit tests total across `51` files: `256` baseline/Batch 1–5B + `68` Batch 5C.1 NAC) + `37` inline fixture checks (`22` automation + `8` workshop + `4` vendor Python + `3` Node) + `ospf-mtu` (`6/6`) + `phase3` (`5/5`) = **`335` Python unit tests + `37` fixture checks** verified directly on Windows 11 with Python `3.15.3` (`python3.15 -B`), plus **`15/15`** Cisco calculator/drill unit tests (`node cisco-tools.test.cjs`), **`38/38`** interactive routing simulator/calculator unit tests (`node routing-tools.test.cjs`), **`10/10`** interactive NAC policy/802.1X unit tests (`node nac-tools.test.cjs`), and **`20/20`** synthetic defect-detection & clean regression checks (`node content-quality-audit.test.cjs`).
- **`Simulated` / `Virtual Appliance` / `Emulator tested`:** Proprietary firewall/switch/router/ISE/ClearPass CLI and Live Log sessions, Catalyst 9200–9600/8300/ASR1K/ISE 3.4/F5/Check Point/Zscaler/Infoblox/Cloudflare/Akamai/Netskope/BlueCat/PKI outputs, E2E AWS/K8s traces, `#/academy/routing` solvers, `#/academy/nac` simulators, and `#/academy/tshoot` `125`-scenario evidence remain explicitly marked **`Simulated evidence`**. Live proprietary appliances and Docker/Containerlab FRR kernel tests (`labs/frr-proxmox-routing-labs/`, `labs/ospf-mtu/`, `labs/bgp-leak/`) were not executed on this Windows workstation (`Device tested: 0`).
