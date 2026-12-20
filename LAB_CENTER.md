# Lab Center 2.0 Architecture (`LAB_CENTER.md`)

- **Route:** `#/academy/lab-center`
- **Generator:** [generate-lab-registry.cjs](generate-lab-registry.cjs) → [data/lab-registry.js](data/lab-registry.js) (**`141` individual entries**: `12` browser workbenches/exercises + ALL **`122`** real `labs/` directories + `7` planned/emulator/licensed/hardware/doc entries)
- **Module:** [lab-center.js](lab-center.js) + [lab-center.test.cjs](lab-center.test.cjs) (**`33/33` unit tests PASS**, incl. `practical-path.js`)
- **Personalized Learning Path:** `#/academy/practical-path` ([practical-path.js](practical-path.js), `12` weeks, Path A/B/C, `30/60/90/Weekend` sessions)
- **Offline Compatibility:** 100% static client-side (`file://` and `http://`, zero `fetch()`, zero backend dependency).
- **Live Infrastructure State:** **NOT CONNECTED** (`deviceTested: false`). Architecture preparation only — zero Proxmox VE, emulator API, or live network device connections exist.

---

## 1. Standardized Lab Classifications (`11` Types)

| `labType` | Meaning | Typical Runtime |
|---|---|---|
| `THEORY` | Conceptual reading, RFCs, packet headers, architectural tradeoffs | Browser static HTML |
| `GUIDED_EXERCISE` | Self-paced design brief, migration plan, or capstone assignment | Browser + local notes |
| `BROWSER_SIMULATION` | Deterministic JS simulator/calculator/branching incident triage | Local browser JS |
| `OFFLINE_PYTHON` | Standalone Python 3.11+ stdlib analyzer/auditor with `unittest` suite | Local CLI (`PYTHONDONTWRITEBYTECODE=1`) |
| `LOCAL_LINUX` | Local packet/CLI exercises requiring Linux tooling (e.g., `tshark`, namespaces) | Linux / WSL2 |
| `CONTAINERLAB` | Containerized FRR/Linux topology defined via `.clab.yml` | Docker + Containerlab |
| `CISCO_CML` | Licensed Cisco Modeling Labs topology (IOS XE / Catalyst 9000v / etc.) | CML VM (future Proxmox nested host) |
| `EVE_NG` | Multi-vendor emulator topology requiring authorized vendor images | EVE-NG VM (future Proxmox nested host) |
| `VIRTUAL_APPLIANCE` | Standalone vendor firewall/controller/NAC VM (VM-Series, FortiGate-VM, ISE) | KVM/QEMU or ESXi |
| `PHYSICAL_HARDWARE_REQUIRED` | RF site surveys, PoE++, spectrum analysis, optical power, industrial EMI | Physical lab bench only |
| `DOCUMENTATION_ONLY` | Architecture specs, API contracts, and integration roadmaps | Markdown documentation |

---

## 2. Honest Availability Badges (`7` Statuses)

- **`AVAILABLE NOW`** — Executes immediately inside the offline browser or local Python stdlib with verified tests.
- **`LOCAL SETUP REQUIRED`** — Artifacts exist in-repo (`labs/bgp-leak/`, `labs/pcaps/`), but require Docker/WSL2/Linux tools installed locally.
- **`EMULATOR REQUIRED`** — Planned topology requiring Cisco CML or EVE-NG.
- **`LICENSE REQUIRED`** — Requires authorized vendor software license/evaluation account.
- **`HARDWARE REQUIRED`** — Cannot be faithfully emulated in software/Proxmox (e.g., RF physics, PoE++).
- **`PLANNED`** — Design/roadmap stage only; no runnable image or live orchestrator exists yet.
- **`VERIFICATION REQUIRED`** — Must verify official vendor CPU/RAM/SSD/licensing specs prior to provisioning.

> **Anti-Fake-UI Policy:** Labs whose status is not `AVAILABLE NOW` MUST have `route: null` and display **Not Connected (Future Integration)** — never a fake "Launch Lab" button.

---

## 3. Metadata Schema (`LAB_REGISTRY[]`)

Each registry record provides:
- `id`, `title`, `vendor`, `domain`, `difficulty`
- `labType` (`11` allowed values), `status` (`7` allowed values)
- `runtime`, `platform`, `executionTarget`, `licenseNote`
- `estimatedMinutes`, `prerequisites[]`, `artifacts[]`, `route` (`string | null`)
- `deviceTested` (`false`), `simulatedEvidence` (`boolean`), `verificationNote`

## QA2 SD-WAN topology guides

[Fourteen topology guides](SDWAN_LAB_MATRIX.md) are searchable individually by sdwan-topo-01 through sdwan-topo-14. Download README.md and topology.json from each card. All are documentation only. Implementation requires a licensed emulator environment and compatible vendor images. Device behavior, resource requirements and cloud integration remain unverified. The Lab Center test suite passed 33/33 checks including guide discovery, metadata consistency and non-executable status.
