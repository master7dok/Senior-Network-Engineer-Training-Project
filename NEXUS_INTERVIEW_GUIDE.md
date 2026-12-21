# Cisco Nexus & Data Center Senior Interview Guide (`NEXUS_INTERVIEW_GUIDE.md`)

> **Date:** 2026-12-21 · **Panels:** `10` (`nexus-panel-89` through `nexus-panel-98` in `data/batch5d2a-nexus-projects.js`) · **Languages:** EN, UK, PL
> **Coaching Rule:** Answers follow a conversational `B1–B2` baseline plus `Senior Detail` follow-ups designed for engineers transitioning from Cisco Catalyst 9000 / StackWise Virtual into Nexus NX-OS Data Center environments. Never claim unverified live production experience where knowledge comes from study or simulations.

## 1. Interview Panel Map (`nexus-panel-89` .. `nexus-panel-98`)

| Panel ID | Focus Area | Linked `nx5d2a-*` Topics | Core Decision / Failure Tested |
|---|---|---|---|
| `nexus-panel-89` | NX-OS Administration | `nx5d2a-nxos-cli-arch-fundamentals`, `nx5d2a-nxos-vs-ios-iosxe`, `nx5d2a-nxos-config-checkpoints`, `nx5d2a-nxos-rollback-recovery` | Feature activation, `vrf management`, `checkpoint`/`rollback` vs Catalyst IOS-XE |
| `nexus-panel-90` | Catalyst vs Nexus | `nx5d2a-arch-campus-vs-dc`, `nx5d2a-hw-nexus-family-orientation`, `nx5d2a-vpc-vs-svl`, `nx5d2a-vpc-vs-physical-stack` | Independent NX-OS control planes (`vPC`) vs merged SVL/stacking, Cloud Scale ASICs |
| `nexus-panel-91` | vPC Architecture | `nx5d2a-vpc-domain-architecture`, `nx5d2a-vpc-primary-secondary-roles`, `nx5d2a-vpc-peer-link-arch`, `nx5d2a-vpc-peer-keepalive-arch` | Why Primary != sole forwarder; why Peer-Keepalive must stay out-of-band |
| `nexus-panel-92` | Advanced vPC Failure Behavior | `nx5d2a-vpc-type1-vs-type2`, `nx5d2a-vpc-peer-link-failure`, `nx5d2a-vpc-dual-active-split-brain`, `nx5d2a-vpc-auto-recovery` | Failure-order divergence (`KA->PL` split-brain vs `PL->KA`), Type-2 silent blackhole |
| `nexus-panel-93` | Layer 2 & LACP Troubleshooting | `nx5d2a-l2-native-allowed-mismatch`, `nx5d2a-l2-lacp-port-channel`, `nx5d2a-l2-port-channel-hashing`, `nx5d2a-l2-mac-learning-movement` | Port-channel `UP` with server packet drops, `(I)` vs `(s)`, hash polarization |
| `nexus-panel-94` | Data Center Routing | `nx5d2a-l3-svi-architecture`, `nx5d2a-l3-ospf-nxos`, `nx5d2a-l3-ecmp-forwarding`, `nx5d2a-l3-fhrp-in-vpc` | RIB vs FIB parity, HSRP active/active forwarding with `peer-gateway`, `layer3 peer-router` |
| `nexus-panel-95` | Hardware, Optics & Performance | `nx5d2a-hw-buffers-microbursts-afd`, `nx5d2a-opt-power-budgets`, `nx5d2a-opt-fec-rs-fc`, `nx5d2a-opt-l1-troubleshooting` | Separating L1/DOM/RS-FEC CRC drops from microburst tail-drops at low average utilization |
| `nexus-panel-96` | Production Incident Management | `nx5d2a-ops-prod-health-checks`, `nx5d2a-ops-upgrade-planning`, `nx5d2a-ops-vpc-maint-gir`, `nx5d2a-ops-incident-rca` | Pre-change gates (`show install all impact`, GIR drain), abort criteria, blameless RCA |
| `nexus-panel-97` | Architecture Whiteboarding | `nx5d2a-arch-spine-leaf-clos`, `nx5d2a-arch-oversubscription-math`, `nx5d2a-arch-redundancy-failure-domains`, `nx5d2a-arch-enterprise-sizing` | Defending `3:1` normal / `4:1` N-1 oversubscription, single-flow ECMP limits, 2-DC sizing |
| `nexus-panel-98` | Senior Data Center Engineer Final | `nx5d2a-vpc-maintenance-tshoot`, `nx5d2a-l3-tshoot-underlay`, `nx5d2a-ops-issu-eligibility`, `nx5d2a-ops-backup-downgrade-diff` | Cross-layer triage, why ISSU is never assumed universal, rollback vs downgrade limits |

## 2. Evaluation Criteria Across Every Panel

1. **Catalyst -> Nexus Precision:** Distinguishes independent NX-OS vPC control planes from Catalyst StackWise Virtual without conflating failure domains.
2. **Failure-Order & Scope Reasoning:** Explains why `Keepalive -> Peer-Link` differs from `Peer-Link -> Keepalive`, and why `Type-2` allowed-VLAN drift is stealthier than `Type-1`.
3. **Evidence Discipline:** Names the exact read-only `show` command (`show vpc consistency-parameters`, `show lacp neighbor`, `show interface transceiver details`, `show forwarding ipv4 route`) and states what output would falsify the hypothesis.
4. **Risk & Rollback Ownership:** Always pairs maintenance actions with preconditions, abort triggers, and verified rollback (`checkpoint` vs software downgrade vs hardware RMA).
