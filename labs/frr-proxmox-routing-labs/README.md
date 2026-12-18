> **Environment Notice:** Requires Linux VM / Proxmox Containerlab (Not Executed on Windows Host)

# FRRouting 10.2 Proxmox & Containerlab Routing Engineering Suite

**Enterprise IGP, BGP & Redistribution Labs · Linux / Proxmox VE / Containerlab (`frrouting/frr:v10.2.1`)**

## Overview

This directory contains three multi-router, isolated lab topologies designed for **Containerlab** running `frrouting/frr:v10.2.1` on a Linux host or Proxmox VE KVM guest (or manual deployment across Ubuntu 24.04 / Debian 12 KVM guests with FRR 10.2). None of these topologies were executed on the Windows authoring host; every configuration should be deployed, verified, and failure-tested inside an isolated, non-internet Linux lab environment.

## Lab Scenarios

| Scenario | Nodes | Core Routing Concepts |
| --- | --- | --- |
| [`ospf-multiarea-nssa/`](ospf-multiarea-nssa/README.md) | `r1-abr`, `r2-asbr-nssa`, `r3-stub` | Multi-area OSPFv2 (Area 0 backbone loopback, Area 10 NSSA Type-7 -> Type-5 translation, Area 20 Totally Stubby `stub no-summary`). |
| [`bgp-dual-isp-rr-communities/`](bgp-dual-isp-rr-communities/README.md) | `isp1`, `isp2`, `edge1`, `edge2`, `rr1` | Dual-homed enterprise AS `65100` with iBGP Route Reflector (`cluster-id`, `send-community both`), Local-Pref + AS-Path prepend + community policy, BFD profiles, and RFC 8326 `bgp graceful-shutdown`. |
| [`redist-two-way-tag-fix/`](redist-two-way-tag-fix/README.md) | `domain-a`, `domain-b`, `asbr1`, `asbr2` | Two-way mutual redistribution between OSPFv2 (AD 110) and IS-IS Level-2 (AD 115) with dual-ASBR route-tag loop prevention (`tag 110` / `tag 115`) and `distance ospf external 150` anti-feedback protection. |

## Proxmox VE & Containerlab Prerequisites

1. **Linux Host / Proxmox KVM Guest Requirements:**
   - Ubuntu 24.04 LTS or Debian 12 VM with nested virtualization/container support, Docker CE, and Containerlab (`>= 0.59`).
   - Pull the FRRouting container image locally before disconnecting or isolating the lab network:
     ```sh
     docker pull frrouting/frr:v10.2.1
     ```
2. **Isolated Non-Internet Lab Bridge Setup (Proxmox VE):**
   - If deploying across separate Proxmox KVM guests instead of Containerlab `veth` pairs, create an isolated Linux bridge (`vmbr99`) in `/etc/network/interfaces` with **no** `bridge-ports` physical NIC and **no** default gateway:
     ```text
     auto vmbr99
     iface vmbr99 inet manual
         bridge-ports none
         bridge-stp off
         bridge-fd 0
         # Isolated FRR lab transit bridge (no physical uplink)
     ```
   - Assign separate point-to-point VLAN tags (`vlan 101`, `102`, ...) on `vmbr99` per link and keep Proxmox/SSH management on a dedicated isolated management interface (`eth0`), never injecting default routes from management into FRR.
3. **Kernel Forwarding Prerequisites (KVM Guests):**
   ```sh
   sudo sysctl -w net.ipv4.ip_forward=1
   sudo sysctl -w net.ipv4.conf.all.rp_filter=0
   ```
   (Containerlab topologies under this directory configure `net.ipv4.ip_forward: 1` automatically per node.)

## Synthetic Addressing Policy

All topologies strictly use RFC 1918 lab transit (`10.0.0.0/8`), RFC 5737 documentation prefixes (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`), private BGP ASNs (`65011`, `65022`, `65100`), and private ISO NSAP area `49.0002`. Zero production, employer, or public customer IP addresses or credentials are used.

## Standard Lifecycle Commands

1. **Pre-Flight Snapshot / Baseline:**
   - On Proxmox VMs: take a clean snapshot (`qm snapshot <vmid> pre-frr-lab`) before applying configurations.
   - On Containerlab: verify no conflicting lab name exists (`containerlab inspect --all`).
2. **Deploy a Scenario:**
   ```sh
   cd labs/frr-proxmox-routing-labs/ospf-multiarea-nssa
   sudo containerlab deploy -t ospf-multiarea-nssa.clab.yml
   ```
3. **Attach to FRR `vtysh`:**
   ```sh
   docker exec -it clab-ospf-multiarea-nssa-r1-abr vtysh
   ```
4. **Deterministic Teardown / Rollback:**
   ```sh
   sudo containerlab destroy -t ospf-multiarea-nssa.clab.yml --cleanup
   ```
   Remove stale `/tmp` captures or restore Proxmox VM snapshots (`qm rollback <vmid> pre-frr-lab`) and detach any temporary `vmbr99` tap interfaces after testing.

## Verified References

- [FRRouting OSPFv2 (`ospfd`) Documentation](https://docs.frrouting.org/en/latest/ospfd.html)
- [FRRouting BGP (`bgpd`) Documentation](https://docs.frrouting.org/en/latest/bgp.html)
- [FRRouting IS-IS (`isisd`) Documentation](https://docs.frrouting.org/en/latest/isisd.html)
- [FRRouting BFD (`bfdd`) Documentation](https://docs.frrouting.org/en/latest/bfd.html)
- [RFC 2328 — OSPF Version 2](https://www.rfc-editor.org/info/rfc2328/)
- [RFC 3101 — The OSPF Not-So-Stubby Area (NSSA) Option](https://www.rfc-editor.org/info/rfc3101/)
- [RFC 4271 — Border Gateway Protocol 4 (BGP-4)](https://www.rfc-editor.org/info/rfc4271/)
- [RFC 4456 — BGP Route Reflection](https://www.rfc-editor.org/info/rfc4456/)
- [RFC 8326 — Graceful BGP Session Shutdown](https://www.rfc-editor.org/info/rfc8326/)
