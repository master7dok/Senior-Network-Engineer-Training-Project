# Multi-Site, DCI & NDFC Offline Python Laboratory Matrix (`MULTISITE_LAB_MATRIX.md`)

> **Date:** 2026-12-21 · **Runtime:** Python 3.11+ Standard Library Only (`PYTHONDONTWRITEBYTECODE=1`, `0` third-party packages, `0` `__pycache__`)
> **Evidence Honesty Rule:** All 15 labs run against local synthetic EuroForge fixtures (`DC-ALPHA` / `DC-BETA` / `DR-GAMMA` / `ND-CLUSTER-01` / `MSD-EUROFORGE`) — **zero** real Cisco NX-OS or live NDFC API connections (`Device tested: 0`, `Emulator tested: 0`).

## 1. Laboratory Suite Summary (`15` Labs · `121` Unit Tests · `15/15 PASS`)

| # | Directory | Script | Test Suite | Tests | JS Cross-Check Link |
|---:|---|---|---|---:|---|
| 1 | `labs/multisite-dci-capacity/` | `plan_dci_capacity.py` | `test_dci_capacity.py` | 8/8 PASS | `multisite-tools.js` Tool 2 (`12.1`) |
| 2 | `labs/multisite-replication-window/` | `calc_replication_window.py` | `test_replication_window.py` | 8/8 PASS | — |
| 3 | `labs/multisite-path-diversity/` | `audit_srlg_diversity.py` | `test_srlg_diversity.py` | 8/8 PASS | `multisite-tools.js` Tool 1 (`12.2`) |
| 4 | `labs/multisite-bgw-health/` | `check_bgw_health.py` | `test_bgw_health.py` | 8/8 PASS | — |
| 5 | `labs/multisite-fabric-tracking/` | `evaluate_bgw_tracking.py` | `test_bgw_tracking.py` | 9/9 PASS | `multisite-tools.js` Tool 3 |
| 6 | `labs/multisite-route-propagation/` | `trace_multisite_routes.py` | `test_multisite_routes.py` | 8/8 PASS | `multisite-tools.js` Tool 5 |
| 7 | `labs/multisite-tenant-extension/` | `audit_tenant_extension.py` | `test_tenant_extension.py` | 8/8 PASS | — |
| 8 | `labs/multisite-return-path/` | `verify_return_path.py` | `test_return_path.py` | 8/8 PASS | `multisite-tools.js` Tool 4 |
| 9 | `labs/multisite-ndfc-inventory/` | `audit_ndfc_inventory.py` | `test_ndfc_inventory.py` | 8/8 PASS | — |
| 10 | `labs/multisite-ndfc-drift/` | `detect_ndfc_drift.py` | `test_ndfc_drift.py` | 8/8 PASS | `multisite-tools.js` Tool 6 |
| 11 | `labs/multisite-ndfc-task-monitor/` | `monitor_ndfc_tasks.py` | `test_ndfc_tasks.py` | 8/8 PASS | `multisite-tools.js` Tool 7 |
| 12 | `labs/multisite-maintenance-readiness/` | `check_gir_readiness.py` | `test_gir_readiness.py` | 8/8 PASS | `multisite-tools.js` Tool 8 (`12.3`) |
| 13 | `labs/multisite-dr-dependencies/` | `evaluate_dr_dependencies.py` | `test_dr_dependencies.py` | 8/8 PASS | `multisite-tools.js` Tool 9 |
| 14 | `labs/multisite-rto-rpo/` | `calc_rto_rpo.py` | `test_rto_rpo.py` | 8/8 PASS | `multisite-tools.js` Tool 9 |
| 15 | `labs/multisite-incident-timeline/` | `correlate_incident_timeline.py` | `test_incident_timeline.py` | 8/8 PASS | `multisite-tools.js` Tool 10 |

## 2. Verification & Download Integration
- Integrated into `python-test.cjs` (`145` total `unittest` suites across repository + `37` inline fixture checks, `PYCACHE=0`).
- Integrated into `academy.js` Academy Python project downloads (all 4 files per lab directory verified: `README.md`, main `.py`, `sample_input.json`, `test_*.py`).
- Integrated into `data/lab-registry.js` (`186` total Lab Center entries via `node generate-lab-registry.cjs`, verified by `lab-center.test.cjs` `33/33 PASS`).
