# Laboratory Validation Ledger (`LAB_VALIDATION.md`)

**Verification Environment:** Windows 11 Workstation · Node.js `v24.19.0` · Python `3.15.3` (`python3.15`) · Headless Chrome  
**Last Audit Date:** 2026-12-17

---

## 1. Downloadable Practical & Automation Lab Packages (`labs/`)

| Package Path | Technology Scope | Host Prerequisites | Execution Status (`2026-12-17`) | Automated Test Hook |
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

---

## 2. Verification & Classification Integrity Rules

- **`Locally executed`:** All 10 automated Python lab test suites inside `python-test.cjs` (56 tests total across 10 files) + 37 inline fixture checks + `ospf-mtu` (6/6) + `phase3` (5/5) ran directly on Windows 11 with Python `3.15.3` and passed.
- **`Simulated` / `Virtual Appliance` / `Emulator tested`:** Proprietary firewall/switch CLI sessions, PAN-OS GUI walkthroughs, AWS/Azure telemetry outputs, and `#/academy/tshoot` 15-scenario evidence traces remain explicitly marked **`Simulated evidence`**. Live proprietary appliances and Docker/Containerlab kernel tests were not executed on this Windows workstation.
