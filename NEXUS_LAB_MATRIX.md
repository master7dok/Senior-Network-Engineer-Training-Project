# Cisco Nexus Practical Laboratory Matrix (`NEXUS_LAB_MATRIX.md`)

> **Date:** 2026-12-21 · **Offline Execution Status:** `12` Python 3.11+ stdlib labs (`86/86` unit tests PASS, `0` `__pycache__`) + `#/academy/nexus` (`8` interactive tools, `128/128` Node tests PASS).
> **Evidence Honesty Constraint:** `Device tested: 0`, `Emulator tested: 0`. All Python fixtures and NX-OS console outputs are synthetic offline engineering evidence and do **not** use live SSH, SNMP, REST/NX-API polling, or proprietary Cisco VM images.

## 1. Executable Offline Python 3.11+ Stdlib Laboratories (`12` Packages, `86` Unit Tests)

| # | Lab Directory | Main Script | Test Suite (`unittest`) | Tests | Sample Input | Capabilities & Engineering Interpretation |
|---:|---|---|---|---:|---|---|
| 1 | [`labs/nexus-capacity-planner`](labs/nexus-capacity-planner/README.md) | `plan_dc_capacity.py` | `test_capacity_planner.py` | 7 | `sample_input.json` | Rack/spine oversubscription, N-1 uplink loss, N+1 maintenance capacity, growth+headroom shortfalls, 5-tuple ECMP single-flow ceiling |
| 2 | [`labs/nexus-vpc-consistency`](labs/nexus-vpc-consistency/README.md) | `audit_vpc_consistency.py` | `test_vpc_consistency.py` | 8 | `sample_input.json` | Peer-A vs Peer-B `TYPE1_GLOBAL`, `TYPE1_INTERFACE`, `TYPE1_VLAN`, `TYPE2_WARNING`, and `MISSING_CONFIG` detection |
| 3 | [`labs/nexus-vpc-failure-matrix`](labs/nexus-vpc-failure-matrix/README.md) | `evaluate_vpc_failures.py` | `test_vpc_failures.py` | 7 | `sample_input.json` | Stateful vPC failure-order evaluation (`KEEPALIVE_THEN_PEERLINK` split-brain vs `PEERLINK_THEN_KEEPALIVE`), orphan suspend, `auto-recovery`, `delay restore` |
| 4 | [`labs/nexus-lacp-analyzer`](labs/nexus-lacp-analyzer/README.md) | `analyze_lacp_bundles.py` | `test_lacp_analyzer.py` | 7 | `sample_input.json` | LACP `active`/`passive`/`on`/Linux `active-backup` mismatches, `min-links`, `(I)` vs `(s)` states, RBH skew & illustrative flow distribution |
| 5 | [`labs/nexus-vlan-trunk-auditor`](labs/nexus-vlan-trunk-auditor/README.md) | `audit_vlan_trunks.py` | `test_vlan_trunks.py` | 8 | `sample_input.json` | Trunk allowed VLANs vs local VLAN DB, peer native VLAN symmetry, STP port type (`edge`/`network`/`normal`), L2 MTU consistency |
| 6 | [`labs/nexus-optical-budget`](labs/nexus-optical-budget/README.md) | `calc_optical_budget.py` | `test_optical_budget.py` | 7 | `sample_input.json` | Negative-dBm link budget math (`tx_min/max`, `rx_sensitivity/overload`, attenuation, connectors/splices, margin), overload & sensitivity alerts |
| 7 | [`labs/nexus-interface-errors`](labs/nexus-interface-errors/README.md) | `analyze_interface_errors.py` | `test_interface_errors.py` | 7 | `sample_input.json` | Separates `L1_OPTICAL_CABLING_FAULT` (`CRC`/`FCS`, Rx DOM, uncorrected FEC) from `MICROBURST_CONGESTION` (discards/pause frames) |
| 8 | [`labs/nexus-mac-movement`](labs/nexus-mac-movement/README.md) | `detect_mac_movement.py` | `test_mac_movement.py` | 8 | `sample_input.json` | Classifies `L2_SWITCHING_LOOP`, `ROGUE_NIC_TEAMING_NO_LACP`, `FLAPPING_HOST`, `VM_VMOTION`, and `STABLE` from NX-OS `mac-move` logs |
| 9 | [`labs/nexus-routing-health`](labs/nexus-routing-health/README.md) | `check_routing_health.py` | `test_routing_health.py` | 7 | `sample_input.json` | Audits RIB-to-FIB parity, OSPF/BGP neighbor states, HSRP + vPC `peer-gateway`, ECMP symmetry, and BFD liveness |
| 10 | [`labs/nexus-hardware-inventory`](labs/nexus-hardware-inventory/README.md) | `audit_nexus_inventory.py` | `test_nexus_inventory.py` | 7 | `sample_input.json` | Audits Nexus 9300/9500 SKU/line-card mixing, `PSI`/`PSE` airflow mismatches, N+1 PSU/fan redundancy, EoL, and TCAM thresholds |
| 11 | [`labs/nexus-upgrade-readiness`](labs/nexus-upgrade-readiness/README.md) | `check_upgrade_readiness.py` | `test_upgrade_readiness.py` | 7 | `sample_input.json` | Fail-closed NX-OS 64-bit (`nxos64-cs` vs `nxos64-msll`) gate engine (`bootflash:`, SHA-512, `show incompatibility`, vPC health, rollback, explicit ISSU check) |
| 12 | [`labs/nexus-config-drift`](labs/nexus-config-drift/README.md) | `detect_nxos_drift.py` | `test_nxos_drift.py` | 6 | `sample_input.json` | Golden NX-OS drift detector (`features`, `vpc_domain`, `ntp_servers`, `syslog_servers`, `snmp_rbac`, `interfaces`, `vlans`) with rollback guidance |

## 2. Standard Execution Commands (Offline)

- **Windows PowerShell (Zero `__pycache__`):**
  ```powershell
  $env:PYTHONDONTWRITEBYTECODE='1'
  python -B -m unittest discover -s labs/nexus-vpc-failure-matrix -v
  python -B labs/nexus-vpc-failure-matrix/evaluate_vpc_failures.py --input labs/nexus-vpc-failure-matrix/sample_input.json
  ```
- **Linux / macOS:**
  ```bash
  PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/nexus-vpc-failure-matrix -v
  PYTHONDONTWRITEBYTECODE=1 python3 -B labs/nexus-vpc-failure-matrix/evaluate_vpc_failures.py --input labs/nexus-vpc-failure-matrix/sample_input.json
  ```

All 12 packages are registered in `data/lab-registry.js` (`154` total Lab Center entries), wired into `#academy-python-projects` in `academy.js` (4 downloadable files per Nexus lab: `README.md`, `.py`, `sample_input.json`, and `test_*.py`), and executed by `python-test.cjs`.
