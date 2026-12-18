# Development Handover Ledger (`HANDOVER.md`)

Structured continuation ledger per **Master Development Directive**.

- **Active Phase / Batch:** `Batch 5B (Cisco Enterprise Routing Masterclass — Forwarding/CEF, OSPF, BGP, EIGRP/IS-IS, Redistribution, MPLS/SR, Multicast, QoS, IPv6 & Routing HA)` — **Local Uncommitted Checkpoint (`NO` Git commit/push executed)**
- **Queued Continuation Batches:** `Batch 5C` (**Remaining Cisco Identity/MACsec/ISE/SD-Access/SD-WAN UX2.0/C9800/NX-OS EVPN/ACI**, scoped in `CISCO_5B_PROGRESS.md` Section 4 & `CISCO_EXPERT_BACKLOG.md`), followed by `Batch 6+` remaining Services/PKI tracks (`SERVICES_EXPANSION_BACKLOG.md`) and Linux VM / Containerlab lab execution (`labs/linux/`, `labs/frr/`, `labs/frr-proxmox-routing-labs/`, `labs/ospf-mtu/mtu.clab.yml`, `labs/bgp-leak/bgp-leak.clab.yml`).
- **Published Git Base Checkpoints:** `0242f5a` (Batch 2), `bd17a9d` (Batch 3 + 3.5 + 4), `839043a` (Batch 4.5), **`985d7e0` (Batch 5A — Phase A Published)**; external pre-Batch-5B backup `<EXTERNAL_BACKUPS>/pre-batch5b-847.tar`.
- **Last Completed Tasks (`2026-12-18` — Phase A Publish `985d7e0` + Batch 5B Routing Masterclass, `847 → 912` Topics, `cisco: 127 → 192`):**
  - **Phase A Published (`985d7e0`):** Separated `c9k-ha-svl-c9500-48y4c-blueprint` pre-formation standalone vs logical SVL config (`A`–`F`), hardened all `7` interactive calculators in `cisco-tools.js` (`15/15` boundary & negative tests), validated & pushed Batch 5A cleanly to `origin/main`.
  - **Batch 5B Local Expansion (`+65` Topics + `6` Upgraded Routing Topics):** Added [data/batch5b-routing-core-ospf.js](data/batch5b-routing-core-ospf.js) (`16`), [data/batch5b-bgp-mastery.js](data/batch5b-bgp-mastery.js) (`16`), [data/batch5b-igp-redist-mpls.js](data/batch5b-igp-redist-mpls.js) (`16`), and [data/batch5b-mcast-qos-ipv6-ha.js](data/batch5b-mcast-qos-ipv6-ha.js) (`17`) + full UK/PL overlays (`192/192` Cisco parity, `+260` new unique Q&As, `149` verified `https://` docs URLs) + upgraded `6` existing routing topics.
  - **Routing Simulators, Sims, Capstones & 10 Python + FRR Labs:** Added `routing-tools.js` (`#/academy/routing`, `8` pure engines + `15` challenges, `37/37` Node tests PASS), `+25` Routing Simulator scenarios (`70 → 95`), `ARCH #10–#14` (`9 → 14`), `+6` Panels (`45 → 51`), `10` stdlib Python 3.11+ labs under `labs/rt-*` (`72` unit tests PASS; `41` `python-test.cjs` unittest suites), and `labs/frr-proxmox-routing-labs/` (`3` FRR 10.2 / Containerlab topologies explicitly marked `Requires Linux VM / Proxmox Containerlab`).
- **Exact Next Continuation Point (`Batch 5C`):**
  1. Independently review & publish Batch 5B checkpoint (`CISCO_5B_PROGRESS.md`), then begin **Batch 5C** covering MACsec, ISE Closed Mode, TrustSec SXP/SGACL, Catalyst Center SWIM/DR, SD-Access, SD-WAN UX 2.0 Config Groups, C9800 Wireless, and NX-OS EVPN Multi-Site/ACI (`192 → ~225`).
  2. Verify `node routing-tools.test.cjs`, `node cisco-tools.test.cjs`, `node validate.cjs`, `node inventory.cjs`, `node content-quality-audit.cjs`, `node content-quality-audit.test.cjs`, `node python-test.cjs`, `node fortinet-test.cjs --report`, and `node browser-test.cjs`.
- **Mandatory Validation Commands (Windows PowerShell):**
  ```powershell
  node routing-tools.test.cjs
  node cisco-tools.test.cjs
  node validate.cjs
  node inventory.cjs
  node content-quality-audit.cjs
  node content-quality-audit.test.cjs
  $env:PYTHONDONTWRITEBYTECODE='1'; $env:PYTHON='python3.15'; node python-test.cjs
  $env:PYTHON='python3.15'; node fortinet-test.cjs --report
  node browser-test.cjs
  node export-md.cjs --desktop
  ```
