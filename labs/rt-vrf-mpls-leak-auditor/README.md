# MPLS L3VPN VRF Route-Target Leak, RD, PHP EXP QoS & LDP Auditor Lab

**MPLS & Segmentation Engineering Lab · 35 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent unintended cross-tenant VRF route leakage (e.g., `GUEST` or `IOT` importing `PCI` or `CORP`), catch Route Distinguisher collisions that break MP-BGP RR path diversity, enforce MPLS `explicit-null` label `0` where DiffServ Pipe/Short-Pipe EXP QoS must survive penultimate-hop popping, and catch non-`/32` IGP loopback summaries that silently blackhole LDP FEC bindings.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `ipaddress`, `json`, `logging`, `pathlib`, `re`, `sys`, `unittest`).
- **Offline Synthetic Data**: All PE routers, VRFs (`PCI-PROD`, `CORP-LAN`, `GUEST-WIFI`, `IOT-CAMERAS`), RDs, RTs, and LDP sessions in `sample_input.json` are synthetic offline snapshots.

## File Manifest

| File | Purpose |
| --- | --- |
| `audit_vrf_mpls_leak.py` | VRF RD uniqueness, cross-zone RT leak, MPLS PHP QoS EXP, and LDP/IGP `/32` parity auditor with CLI/JSON/Markdown output. |
| `sample_input.json` | Offline PE/MPLS snapshot containing healthy (`PCI-PROD`), warning (`CORP-LAN`, `pe-02<->pe-04`), and critical (`GUEST-WIFI`, `IOT-CAMERAS`, `pe-03-faulty`) defects. |
| `test_vrf_mpls_leak_auditor.py` | `unittest` suite (7 tests) verifying cross-zone RT leaks, RD collisions, implicit-null EXP breaks, non-`/32` LDP blackholes, and CLI formats. |
| `README.md` | Lab documentation, usage commands, simulated evidence, exit codes, preconditions, and rollback workflow. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the CLI summary against `sample_input.json` (exits `2` on `CRITICAL` violations):
   ```sh
   python3 -B labs/rt-vrf-mpls-leak-auditor/audit_vrf_mpls_leak.py
   ```
   (On Windows with Python 3.15 installed side-by-side, invoke `python3.15 -B labs/rt-vrf-mpls-leak-auditor/audit_vrf_mpls_leak.py`.)

2. Export JSON or Markdown audit report:
   ```sh
   python3 -B labs/rt-vrf-mpls-leak-auditor/audit_vrf_mpls_leak.py --format json
   python3 -B labs/rt-vrf-mpls-leak-auditor/audit_vrf_mpls_leak.py --format md --out /tmp/vrf_mpls_audit.md
   ```

3. Run the unit test suite cleanly:
   ```sh
   PYTHONDONTWRITEBYTECODE=1 python3 -B labs/rt-vrf-mpls-leak-auditor/test_vrf_mpls_leak_auditor.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `pe-03-faulty:GUEST-WIFI`: `CRITICAL` (`PROHIBITED_VRF_RT_CROSS_ZONE_LEAK` importing `65100:101` from `PCI`, `VRF_DUPLICATE_RD_ON_PE` + `VRF_RD_COLLISION_ACROSS_DIFFERENT_VRFS` for `10.255.0.3:300`).
- `pe-03-faulty` PHP QoS: `CRITICAL` (`MPLS_IMPLICIT_NULL_PHP_BREAKS_EXP_QOS`).
- `pe-01<->pe-03-faulty` LDP: `CRITICAL` (`LDP_IGP_LOOPBACK_NOT_SLASH_32` learning `10.255.0.0/24`, `LDP_SESSION_DOWN`).
- `vrf-CORP-LAN` & `pe-02<->pe-04`: `WARN` (`VRF_SHARED_RD_HIDES_MULTIPATH_PATHS`, `VRF_MAXIMUM_ROUTES_NEAR_LIMIT` 88%, `LDP_IGP_SYNC_DISABLED_BLACKHOLE_RISK`).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Healthy (`HEALTHY`): unique per-PE RDs, clean zone isolation, `explicit-null` where EXP QoS required, operational LDP with `/32` IGP parity. |
| `1` | Warning (`WARN`): shared RD hiding RR backup paths, VRF `>=85%` max-routes, unfiltered approved leak, or missing `mpls ldp sync`. |
| `2` | Critical / Invalid (`CRITICAL`): cross-zone RT leak, duplicate RD on PE/different VRFs, `implicit-null` breaking EXP QoS, non-`/32` IGP loopback, down LDP, or invalid JSON. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Edit `rd` Live Without Re-Originating VPNv4 State:** Changing a VRF's `rd` tears down and withdraws all VPNv4 NLRIs for that PE/VRF until MP-BGP reconverges; always verify `show bgp vpnv4 unicast all` and apply `mpls ldp explicit-null` inside a maintenance window because LDP restarts/re-advertises label bindings.

1. **Preconditions before remediating VRF/MPLS state:**
   - Capture `show vrf detail`, `show bgp vpnv4 unicast vrf <name>`, `show mpls ldp neighbor`, `show mpls forwarding-table`, and save `copy running-config flash:pre-mpls-vrf.cfg`.
2. **Deterministic Rollback Procedure:**
   - Immediately remove leaked RTs (`no route-target import <rt>`) and run `clear bgp vpnv4 unicast * soft in` if unwanted cross-zone routes appear.
   - Restore `no mpls ldp explicit-null` if legacy P/PE hardware rejects label `0` EXP handling, and revert any Loopback summarization (`area <x> range` or `network` mask) so `/32` host routes return to the IGP RIB.

## Practical Assignment

1. Run `audit_vrf_mpls_leak.py --format json` and inspect `vrf_summaries`, `ldp_summaries`, and `findings`.
2. Copy `sample_input.json`, fix all `CRITICAL` findings (`GUEST-WIFI` RT `65100:101`, `IOT-CAMERAS` RD, `pe-03-faulty` `explicit-null`, and `/32` IGP + Operational LDP) to reach exit `1`.
3. Remediate shared RD on `CORP-LAN`, raise `max_routes`, and enable `ldp_igp_sync_enabled` to reach exit `0`.

## References

- [IOS-XE 17 Configuring MPLS Layer 3 VPNs](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/mpls/b_1715_mpls_9500_cg/configuring_mpls_layer_3_vpn.html)
- [IOS-XE 17 Configuring MPLS QoS](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/mpls/b_1715_mpls_9500_cg/configuring_mpls_qos.html)
- [IOS-XE 17 Configuring VRF-Lite](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_vrf_lite.html)
- [IOS-XE 17 Troubleshooting MPLS](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/mpls/b_1715_mpls_9500_cg/troubleshooting_for_multiprotocol_label_switching.html)
