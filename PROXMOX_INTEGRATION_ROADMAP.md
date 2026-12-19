# Future Proxmox VE Lab Integration Roadmap (`PROXMOX_INTEGRATION_ROADMAP.md`)

- **Status:** **PLANNED — ARCHITECTURE ONLY** (no Proxmox host deployed, no API calls, no credentials stored in this repository).
- **Guiding Constraint:** The Senior Network Engineer Hub remains **100% functional offline** (`file://` and static `http://`) even if no Proxmox backend is ever installed. Any future Proxmox orchestrator is strictly an **optional external companion service**.

---

## 1. Phased Rollout Strategy

| Phase | Scope | Prerequisite / Gate | Current State |
|---|---|---|---|
| **Phase 0 — Static Registry (Done)** | Standardized `LAB_TYPES`, `LAB_STATUSES`, `#/academy/lab-center` UI, API contract docs. | None (offline). | **Implemented locally** |
| **Phase 1 — Hardware & License Audit** | Inventory target server CPU/VT-x/nested-virt, RAM, NVMe, NICs; verify vendor licenses (CML, EVE-NG, PAN-OS VM-Series, FortiGate-VM, Cisco ISE, Aruba AOS-CX). | Official vendor datasheets checked before procurement or VM creation — do **NOT** guess RAM/CPU budgets. | **PLANNED** |
| **Phase 2 — Isolated Lab Network Design** | Design dedicated management bridge, isolated lab VLANs (`Q-in-Q` or Linux bridges/SDN), strict egress firewall blocking access to production/corporate LANs. | Written network isolation & snapshot rollback policy. | **PLANNED** |
| **Phase 3 — Companion Orchestrator API** | Optional authenticated local service implementing [FUTURE_LAB_API_CONTRACT.md](FUTURE_LAB_API_CONTRACT.md) behind RBAC + least-privilege Proxmox API token (stored in vault/env, **never** in Git/frontend). | Security review, rate limits, automatic lab TTL shutdown. | **PLANNED** |
| **Phase 4 — Containerlab & Small Virtual Labs** | First automated runs: FRR/Containerlab BGP leak labs, lightweight Linux routing namespaces, and small multi-vendor topologies. | Verified resource headroom & automated teardown. | **PLANNED** |
| **Phase 5 — Enterprise Vendor Labs** | On-demand licensed CML SD-Access, EVE-NG Aruba CX, PAN-OS HA, FortiGate HA/ADVPN snapshots. | Verified licensing, clean golden snapshots, backup/restore tests. | **PLANNED** |

---

## 2. Security & Safety Boundaries (Mandatory Before Connecting Proxmox)

1. **Zero secrets in static assets:** The HTML/JS frontend MUST never hold Proxmox API tokens, passwords, or SSH keys.
2. **Hard network isolation:** Lab VMs/containers run in isolated virtual bridges without routed access to corporate/employer networks or production devices.
3. **Least-privilege tokens & RBAC:** Future orchestrator uses scoped Proxmox roles (clone/start/stop/rollback on a dedicated `labs` pool only — no root admin token).
4. **Snapshot & TTL discipline:** Every lab instance starts from a clean golden snapshot and expires automatically after a configured idle timeout.
5. **Audit trail:** Every start/stop/reset/console request logs authenticated user, lab ID, timestamp, and outcome (never raw secrets).
6. **Evidence honesty:** Labs validated on virtual images must clearly distinguish virtualized control-plane behavior from hardware ASIC behavior (`Cat9K UADP`, `Silicon One`, `FortiASIC NP7`, `PAN-OS SP3`, RF physics).

---

## 3. Non-Emulable Physical Competencies

The following must stay marked `HARDWARE REQUIRED` and cannot be replaced by Proxmox VMs:
- Real RF propagation, multipath, antenna polarization, welding/EMI spectrum capture, and DFS radar testing.
- Physical PoE/PoE++/mGig thermal derating and power draw validation.
- Hardware optical DOM power measurements, SMF/MMF fiber loss, and dirty connector diagnostics.
- ASIC-specific TCAM exhaustion and wire-rate line-card throughput benchmarks.
