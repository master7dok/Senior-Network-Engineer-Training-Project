# Overlay Path MTU, TCP MSS Clamping, PMTUD & OSPF L3 MTU Calculator Lab

**Transport & Encapsulation Engineering Lab · 35 minutes · Offline Python 3.11+ validation**

## Business Objective

Eliminate silent Path MTU Discovery (PMTUD) blackholes, stalled bulk TCP/TLS transfers, VXLAN underlay fragmentation, and stuck OSPF `EXSTART` adjacencies. `audit_mtu_mss.py` computes exact byte encapsulation budgets across `GRE` (`24B` IPv4 / `44B` IPv6), `VXLAN` (`50B` IPv4 / `70B` IPv6), `IPsec AES-GCM` (`56B` IPv4 / `76B` IPv6), and `GRE-over-IPsec` (`76B` IPv4 / `96B` IPv6), audits `ip tcp adjust-mss` clamping headroom (including 12B RFC 7323 TCP options), verifies ICMP Packet-Too-Big reachability, and detects OSPF L3 MTU mismatches and dangerous `ip ospf mtu-ignore` workarounds.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `sys`, `unittest`).
- **Offline Synthetic Data**: All overlay tunnels and OSPF underlay links in `sample_input.json` are synthetic offline lab telemetry.

## File Manifest

| File | Purpose |
| --- | --- |
| `audit_mtu_mss.py` | Encapsulation PMTU calculator, TCP MSS clamping margin auditor, PMTUD validator, and OSPF L3 MTU checker. |
| `sample_input.json` | Offline snapshot with `HEALTHY`, `WARN`, and `CRITICAL` IPv4/IPv6 tunnels and OSPF underlay links. |
| `test_mtu_mss_pmtud.py` | `unittest` suite (8 tests) verifying exact byte math (`24B`/`50B`/`56B`/`76B` + IPv6 `+20B`), MSS margins, VXLAN jumbo rules, and OSPF `mtu-ignore` traps. |
| `README.md` | Lab documentation, usage commands, simulated evidence, exit codes, preconditions, and rollback procedures. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the CLI summary against `sample_input.json` (exits `2` on `CRITICAL` defects):
   ```sh
   python3 -B labs/rt-mtu-mss-pmtud-calc/audit_mtu_mss.py
   ```
   (On Windows with Python 3.15 installed side-by-side, invoke `python3.15 -B labs/rt-mtu-mss-pmtud-calc/audit_mtu_mss.py`.)

2. Export JSON or Markdown audit report:
   ```sh
   python3 -B labs/rt-mtu-mss-pmtud-calc/audit_mtu_mss.py --format json
   python3 -B labs/rt-mtu-mss-pmtud-calc/audit_mtu_mss.py --format md --out /tmp/mtu_mss_audit.md
   ```

3. Run the unit test suite cleanly:
   ```sh
   PYTHONDONTWRITEBYTECODE=1 python3 -B labs/rt-mtu-mss-pmtud-calc/test_mtu_mss_pmtud.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `wan-gre-ipsec-v4` (`GRE_OVER_IPSEC`, `v4->v4`): `HEALTHY` (`underlay=1500`, `ovh=76`, `pmtu=1424`, `max_mss=1384`, `cfg_mss=1360`, margin `24B`).
- `dc-vxlan-jumbo-v4` (`VXLAN`, `v4->v4`): `HEALTHY` (`underlay=9000`, `ovh=50`, `pmtu=8950`, `max_mss=8910`, `cfg_mss=1460`).
- `branch-gre-tight-mss` (`GRE`, `v4->v4`): `WARN` (`TCP_MSS_CLAMP_MARGIN_TIGHT` `1436 == max_mss`, `0B` margin for TCP timestamps).
- `ipv6-ipsec-faulty` (`IPSEC_AES_GCM`, `v6->v6`): `CRITICAL` (`TUNNEL_MTU_EXCEEDS_UNDERLAY_CAPACITY` `1444 > 1424`, `TCP_MSS_EXCEEDS_PATH_MTU_BLACKHOLE` `1380 > 1364`, `ICMP_PTB_BLOCKED_BREAKS_PMTUD`).
- `dc-vxlan-1500-underlay` (`VXLAN`, `v4->v4`): `CRITICAL` (`VXLAN_UNDERLAY_BELOW_JUMBO_MINIMUM` `1500 < 1550`).
- `core-r1-to-r2-faulty` OSPF: `CRITICAL` (`OSPF_L3_MTU_MISMATCH_EXSTART_STALL` `9000 vs 1500`).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Healthy (`HEALTHY`): tunnel IP MTU <= calculated PMTU, TCP MSS <= `max_safe_mss - 12B`, ICMP PTB open, VXLAN jumbo >= 1600B, OSPF L3 MTU symmetric. |
| `1` | Warning (`WARN`): tight TCP MSS margin (`<12B`), missing `ip tcp adjust-mss` on encapsulated path, VXLAN underlay `<1600B`, or unnecessary `ip ospf mtu-ignore`. |
| `2` | Critical / Invalid (`CRITICAL`): MSS or tunnel MTU exceeds capacity, blocked ICMP PTB on DF=1 path, VXLAN `<1550B`/`1570B`, OSPF MTU mismatch (`EXSTART` or `mtu-ignore` mask), or invalid JSON. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Use `ip ospf mtu-ignore` to "Fix" a Stuck `EXSTART` Adjacency:** Forcing OSPF to `FULL` over mismatched L3 MTUs lets control-plane hello/DBD succeed while large LSA updates, MPLS jumbo frames, or VXLAN packets drop silently on the wire.

1. **Preconditions before altering L3/tunnel MTU or TCP MSS clamping:**
   - Verify end-to-end physical/port-channel MTU with `ping <peer> size 8972 df-bit` (or `1472 df-bit`), inspect `show interface <intf> | include MTU`, `show ip ospf neighbor`, and save `copy running-config flash:pre-mtu-change.cfg`.
2. **Deterministic Rollback Procedure:**
   - On WAN tunnels causing blackholes, immediately lower `ip tcp adjust-mss 1360` and `ip mtu 1400` (`tunnel path-mtu-discovery`), then verify TLS/HTTPS transfers recover.
   - If raising interface L3 MTU on a live link causes OSPF `EXSTART`, immediately revert `mtu` / `ip mtu` to the matching baseline value (`1500` or `9000`) on the modified side and confirm `show ip ospf neighbor` returns to `FULL`.

## Practical Assignment

1. Run `audit_mtu_mss.py --format json` and verify every `encap_overhead_bytes` and `max_safe_tcp_mss` value manually.
2. Copy `sample_input.json`, fix `ipv6-ipsec-faulty` (`tunnel_ip_mtu: 1424`, `configured_tcp_mss: 1340`, `icmp_ptb_blocked: false`), `dc-vxlan-1500-underlay` (`9000`), and `core-r1-to-r2-faulty` (`9000`, `FULL`) to reach exit `1`.
3. Remediate `branch-gre-tight-mss` (`1420`) and `spine-2-to-leaf-2` (`a_mtu_ignore: false`) to achieve exit `0`.

## References

- [IOS-XE 17 Configuring TCP MSS Adjustment on Catalyst 9500](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip/b_1715_ip_9500_cg/configuring_tcp_mss_adjustment.html)
- [IOS-XE 17 Configuring IPv6 over IPv4 GRE Tunnels](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip/b_1715_ip_9500_cg/configuring_ipv6_over_ipv4_gre_tunnels.html)
- [IOS-XE 17 GRE IPv6 Tunnels on Routers](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ir-gre-ipv6-tunls-xe.html)
- [RFC 8200 — Internet Protocol, Version 6 (IPv6) Specification](https://www.rfc-editor.org/info/rfc8200/)
