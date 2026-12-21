# Multi-Site, DCI & NDFC Senior Interview Guide (`MULTISITE_INTERVIEW_GUIDE.md`)

> **Date:** 2026-12-21 · **Source:** `data/batch5d2c-multisite-projects.js` (`INTERVIEW_PANELS`: `ms-panel-111` through `ms-panel-122`, full EN/UK/PL overlays)
> **Interview Honesty Standard:** Answers combine natural English explanations (with concise B1–B2 alternatives for non-native technical interviews) and **strictly prohibit fabricating employer production experience** not actually held by the candidate.

## 1. Specialized Multi-Site Interview Panels (`12` Panels · `48` Linked Topics)

| Panel ID | Panel Title | Route Link | Core Focus Areas |
|---|---|---|---|
| `ms-panel-111` | Panel 111 · Data Center Interconnect (DCI) Engineering, MTU & SRLG Diversity | `#/academy/panels/ms-panel-111` | L2 vs L3 DCI, optical/IP transport, SRLG separation, encryption/MTU overhead, replication BDP |
| `ms-panel-112` | Panel 112 · Layer-2 Extension Decisions, Application Truth & Bounded Mobility | `#/academy/panels/ms-panel-112` | Refusing unnecessary VLAN stretch, flood-domain boundaries, ERP/WMS L3-first segmentation |
| `ms-panel-113` | Panel 113 · EVPN Multi-Site Architecture (BGW + ISN vs Single-Fabric Stretch) | `#/academy/panels/ms-panel-113` | Site-local iBGP vs inter-site eBGP, ISN route servers, site-id isolation |
| `ms-panel-114` | Panel 114 · Border Gateway (BGW) Engineering: Anycast VIP, PIP & Tracking | `#/academy/panels/ms-panel-114` | Anycast VIP vs PIP (`dci-advertise-pip`), `fabric-tracking`, `dci-tracking`, split-brain avoidance |
| `ms-panel-115` | Panel 115 · Multi-Site EVPN Route Propagation: Type-2/3/4/5, Next-Hop & RT Rewriting | `#/academy/panels/ms-panel-115` | Route re-origination, Type-1/4 site isolation vs Type-2/3/5 propagation, BGP receipt vs FIB |
| `ms-panel-116` | Panel 116 · Inter-Site Data-Plane Forwarding: Decap/Re-Encap, RMAC & L3VNI | `#/academy/panels/ms-panel-116` | Intra-site bypass vs BGW decap/re-encap, Symmetric L3VNI, firewall symmetry |
| `ms-panel-117` | Panel 117 · Multi-Site Failure Domains: DCI Cut, Spine Loss, Split-Brain & Witness Quorum | `#/academy/panels/ms-panel-117` | DCI/SRLG cuts, partial BGW isolation, non-synchronized firewall failure domains |
| `ms-panel-118` | Panel 118 · Nexus Dashboard (ND) & NDFC Multi-Site Domain (MSD) Governance | `#/academy/panels/ms-panel-118` | DCNM -> NDFC 12.x -> unified ND 4.1+, `Sites` -> `Fabrics`, MSD inheritance, cluster backup |
| `ms-panel-119` | Panel 119 · Configuration Drift, Brownfield Onboarding & Safe Automation Gates | `#/academy/panels/ms-panel-119` | 6 operational states, brownfield seed discovery, stale inventory traps, idempotent API workflows |
| `ms-panel-120` | Panel 120 · Graceful Insertion & Removal (GIR) & Multi-Site Lifecycle Upgrades | `#/academy/panels/ms-panel-120` | GIR snapshots/isolation, ISSU eligibility limits, config rollback vs NX-OS downgrade, CAB gates |
| `ms-panel-121` | Panel 121 · Disaster Recovery, Business Continuity & Network vs Storage Reality | `#/academy/panels/ms-panel-121` | RTO vs RPO boundaries, network UP != app DR ready, DB/DNS/GSLB/firewall dependencies |
| `ms-panel-122` | Panel 122 · Principal Multi-Site Architect Board: Cross-Domain Triage, Trade-Offs & Honest Defense | `#/academy/panels/ms-panel-122` | Multi-layer outage triage, executive comms, architecture defense, strict zero-fabrication rule |

## 2. Capstone Architecture (`10`) & Migration (`8`) Pairings
- **Architecture Assignments:** `arch-ms-two-site-dc`, `arch-ms-mfg-business-continuity`, `arch-ms-active-standby`, `arch-ms-active-active-app`, `arch-ms-regional-dr-facility`, `arch-ms-dci-capacity-diversity`, `arch-ms-multi-tenant-shared-svc`, `arch-ms-stateful-fw-integration`, `arch-ms-ndfc-managed-fabric`, `arch-ms-senior-defense-capstone`.
- **Migration Projects:** `mig-ms-standalone-to-multisite`, `mig-ms-l2-dci-to-routed-dci`, `mig-ms-dcnm-to-ndfc-nd`, `mig-ms-brownfield-nxos-onboard`, `mig-ms-bgw-hardware-refresh`, `mig-ms-dci-carrier-migration`, `mig-ms-nxos-upgrade-campaign`, `mig-ms-dc-relocation`.
