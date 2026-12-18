# EVPN-VXLAN Fabric Configuration Consistency Checker Lab

**Data Center Fabric Architecture Lab · 45 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent silent VXLAN data-plane blackholes, EVPN Type-2/Type-5 route suppression, BUM traffic loops, MTU fragmentation drops, and MLAG split-brain failures across multi-vendor **Arista EOS**, **Juniper Junos**, and **Cisco NX-OS** leaf-spine fabrics by validating VTEP loopback reachability, L2VNI/L3VNI symmetry, RD/RT uniqueness, Anycast Gateway virtual-MAC alignment, underlay-vs-overlay MTU headroom, and MLAG/ESI multihoming hygiene (`fabric_state.json`).

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `ipaddress`, `json`, `logging`, `pathlib`, `re`, `sys`, `unittest`). Zero third-party packages and zero live device API calls.
- **Offline Synthetic Data**: Uses RFC 5737 TEST-NET VTEP loopbacks (`192.0.2.11/32`–`192.0.2.14/32`), RFC 1918 tenant SVIs (`10.10.10.1/24`, `10.10.20.1/24`), and private ASN `65100`.

## File Manifest

| File | Purpose |
| --- | --- |
| `check_evpn_vxlan.py` | Multi-vendor EVPN-VXLAN consistency engine with `stderr` logging, JSON/Markdown output, and severity exit gating. |
| `fabric_state.json` | Synthetic 6-node spine/leaf/border fabric (`waw-dc1-evpn-vxlan`) with clean baseline nodes plus realistic multi-vendor EVPN anomalies. |
| `test_evpn_vxlan.py` | `unittest` suite testing compliant fabric pass, individual EVPN/MTU/MLAG/ESI faults, malformed JSON/IP handling, and CLI subprocess runs. |
| `README.md` | Lab guide, usage commands, expected output summary, exit codes, rollback safety, and extension exercises. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the Markdown consistency audit against `fabric_state.json` (exits `2` due to `CRITICAL` fabric faults):
   ```sh
   python3 labs/evpn-vxlan-consistency/check_evpn_vxlan.py
   ```
   (On Windows with multiple Python installs, invoke `python3.15 -B labs/evpn-vxlan-consistency/check_evpn_vxlan.py`.)

2. Emit pure JSON on `stdout` or export a Markdown report with `--out`:
   ```sh
   python3 labs/evpn-vxlan-consistency/check_evpn_vxlan.py --format json
   python3 labs/evpn-vxlan-consistency/check_evpn_vxlan.py --format md --fail-on none --out /tmp/evpn_report.md
   ```

3. Run unit tests:
   ```sh
   python3 labs/evpn-vxlan-consistency/test_evpn_vxlan.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `waw-leaf-02` (`arista_eos`): `CRITICAL` Anycast virtual-MAC divergence (`02:00:00:00:99:99` vs `02:00:00:00:01:00`), RT asymmetry on L2VNI `10020` (exports `65100:10099`), ESI LACP system-id & DF mode mismatch against `waw-leaf-01`, plus `WARN` MLAG dual-primary detection disabled and orphan port `Ethernet12`.
- `waw-leaf-03` (`juniper_junos`): `CRITICAL` L2VNI-to-VLAN mismatch (VLAN `20` mapped to `10025` instead of `10020`), underlay MTU `1500` causing `LINK_MTU_MISMATCH` and `UNDERLAY_MTU_BLACKHOLE` against `waw-spine-01`, plus single-homed orphan ESI `00:aa:bb:cc:dd:ee:ff:00:00:20`.
- `waw-border-01` (`cisco_nxos`): `CRITICAL` duplicate RD `192.0.2.11:50001` colliding with `waw-leaf-01` on VRF `PROD-APP`, and missing underlay route to VTEP `192.0.2.13/32`.

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Fabric fully consistent, or findings strictly below `--fail-on` threshold (or `--fail-on none`). |
| `1` | Unreadable file, malformed JSON, invalid IP/MAC format, unsupported vendor/role, or schema violation. |
| `2` | Consistency violation meets or exceeds `--fail-on` threshold (`critical` default, `warn`, or `info`). |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Modifying Underlay MTU, Anycast MAC, or VNI Mappings In-Flight:** Changing MTU on an active OSPF/IS-IS link drops adjacencies immediately if interface MTU mismatch detection (`mtu-ignore` off) triggers, and altering an SVI Anycast MAC requires host ARP/ND cache refresh.

1. **Preconditions before applying EVPN-VXLAN fixes:**
   - Drain leaf traffic using BGP maintenance mode (`router bgp <asn> -> bgp maintenance` on EOS / graceful shutdown on NX-OS) before modifying VNI-to-VLAN, RD, or Anycast MAC settings.
   - Verify `show bgp evpn summary`, `show vxlan vtep`, and `show mlag` / `show vpc` health before & after each leaf change.
2. **Deterministic Rollback Procedure:**
   - **Arista EOS:** Stage changes via `configure session evpn-fix` and use `abort` if EVPN Type-2/5 routes fail to re-converge; roll back via `configure replace flash:pre-evpn-fix.cfg`.
   - **Juniper Junos:** Apply with `commit confirmed 5` so MTU/VNI regressions automatically revert within 5 minutes.
   - **Cisco NX-OS:** Create `checkpoint pre-evpn-fix` prior to NVE/VRF changes and revert deterministically via `rollback running-config checkpoint pre-evpn-fix`.

## Practical Assignment (Step-by-Step)

1. Run `check_evpn_vxlan.py --format json` and inspect `counts_by_category`.
2. Copy `fabric_state.json` to a temporary file and fix all `CRITICAL` faults (`waw-leaf-02` Anycast MAC/RT/ESI, `waw-leaf-03` L2VNI/MTU/ESI, `waw-border-01` RD/underlay RIB).
3. Re-run with `--fabric <your_copy.json>` and confirm status transitions to `WARN` (`MLAG_NO_DUAL_PRIMARY_DETECTION` + `MLAG_ORPHAN_PORT_EXPOSED` on `waw-leaf-02`).
4. Enable `dual_primary_detection_enabled: true` and dual-home/clear `orphan_ports` to verify `status == "CONSISTENT"` (exit code `0`).

## Extension Exercises

1. **Underlay IPv6 / Geneve Overhead Calculation:** Update `_check_underlay_mtu` to calculate `70` bytes for IPv6 VXLAN underlay or `58` bytes for Geneve based on `metadata.encap_type`.
2. **Symmetric IRB VRF-to-SBD Check:** Add validation verifying that every leaf hosting an L2VNI inside tenant `PROD-APP` also instantiates L3VNI `50001` for symmetric IRB routing.
