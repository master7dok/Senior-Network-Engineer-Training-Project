# IPv6 ICMPv6 ACL, RA Guard, /127 vs /64 Mask & ULA Leakage Auditor Lab

**Enterprise Dual-Stack Edge & Campus Access Lab · 35 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent silent IPv6 PMTUD blackholes, NDP/SLAAC outages, rogue Router Advertisement (`RA`) Layer-2 hijacks, and RFC 4193 `fc00::/7` ULA leaks across edge routers and Catalyst access switches. `audit_ipv6_ndp_acl.py` runs ordered first-match ACL packet simulation for RFC 4890 critical `ICMPv6` types (`2 PTB`, `128/129`, `133–136 RS/RA/NS/NA`) and shadowed permit detection, enforces Catalyst `ipv6 nd raguard` host vs `device-role router` trunk assignments, checks RFC 4862 `/64` SLAAC vs RFC 6164 `/127` P2P prefix masks, and detects `fc00::/7` ULA / bogon leakage to eBGP peers.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `ipaddress`, `json`, `logging`, `pathlib`, `sys`, `unittest`).
- **Offline Synthetic Data**: Uses RFC 3849 IPv6 documentation space (`2001:db8::/32`), RFC 4193 ULA (`fd00::/8`), link-local (`fe80::/10`), and synthetic ASNs (`64496–64498`).

## File Manifest

| File | Purpose |
| --- | --- |
| `audit_ipv6_ndp_acl.py` | IPv6 ordered ACL simulator, RA Guard role validator, `/127` vs `/64` mask auditor, and eBGP ULA leak checker. |
| `sample_input.json` | 3-device snapshot (`edge-v6-clean`, `dist-v6-warn`, `access-fw-critical`). |
| `test_ipv6_ndp_acl_auditor.py` | `unittest` suite (7 tests) verifying ICMPv6 ACL evaluation, shadowed rules, RA Guard roles, `/127` vs `/64` rules, ULA leaks, and CLI exit codes. |
| `README.md` | Lab documentation, usage commands, expected evidence, exit codes, preconditions, and rollback procedures. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the terminal CLI summary against `sample_input.json` (exits `2` on `CRITICAL` violations):
   ```sh
   python3 -B labs/rt-ipv6-ndp-acl-auditor/audit_ipv6_ndp_acl.py
   ```
   (On Windows with Python 3.15 installed side-by-side, invoke `python3.15 -B labs/rt-ipv6-ndp-acl-auditor/audit_ipv6_ndp_acl.py`.)

2. Render structured JSON or export a Markdown report:
   ```sh
   python3 -B labs/rt-ipv6-ndp-acl-auditor/audit_ipv6_ndp_acl.py --format json
   python3 -B labs/rt-ipv6-ndp-acl-auditor/audit_ipv6_ndp_acl.py --format md --out /tmp/ipv6_audit_report.md
   ```

3. Run the unit test suite:
   ```sh
   PYTHONDONTWRITEBYTECODE=1 python3 -B labs/rt-ipv6-ndp-acl-auditor/test_ipv6_ndp_acl_auditor.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `edge-v6-clean`: `HEALTHY` (permits ICMPv6 `2`, `128/129`, `133–136`, `/127` P2P link with `ra suppress all`, `/64` SLAAC gateway, and `2001:db8:100::/48` eBGP export with `fc00::/7` deny filter).
- `dist-v6-warn`: `WARN` (drops ICMPv6 `128/129` Echo, `/64` on P2P link without `ra suppress all`, and missing explicit `fc00::/7` outbound filter on eBGP).
- `access-fw-critical`: `CRITICAL` (`deny icmpv6 any any` shadows permit rule and blocks `2 PTB` and `133–136`, missing RA Guard on access port `Gi1/0/10`, uplink trunk `Te1/1/1` wrongly assigned `raguard_role=host`, `/120` on SLAAC `Vlan200`, and `fd00:dead:beef::/48` ULA leaked to `ISP-C-V6`).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Healthy (`HEALTHY`): RFC 4890 ICMPv6 intact, RA Guard host/router roles accurate, `/64` SLAAC & `/127` P2P masks valid, zero ULA leaks. |
| `1` | Warning / Degraded (`WARN`): ICMPv6 Echo blocked, `/64` on P2P link without RA suppression, missing DHCPv6 Guard, or missing explicit ULA filter. |
| `2` | Critical / Invalid (`CRITICAL`): ICMPv6 PTB/NDP dropped, shadowed ACL rule, missing/inverted RA Guard role, non-`/64` SLAAC mask, ULA/bogon eBGP leak, or corrupt JSON. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Attaching `ipv6 nd raguard` to Uplink Trunks Without `device-role router` Drops All Legitimate Gateway RAs Immediately:** Always verify switchport trunk classification and `device-role router` policy attachment BEFORE enabling RA Guard on downstream access ports or VLANs.

1. **Preconditions before applying IPv6 ACL or RA Guard changes:**
   - Capture `show ipv6 neighbors`, `show ipv6 nd raguard policy`, `show ipv6 access-lists`, `show bgp ipv6 unicast neighbors <ip> advertised-routes`, and `copy running-config flash:pre-v6-audit.cfg`.
   - When migrating P2P `/64` links to `/127`, confirm both sides transition within the same maintenance step to avoid BGP/OSPFv3 neighbor drop.
2. **Deterministic Rollback Procedure:**
   - Apply IPv6 interface ACLs and prefix changes under `configure terminal revert timer 5`.
   - If legitimate IPv6 gateways disappear or BGPv6 neighbors drop, remove the ACL (`no ipv6 traffic-filter ...`) or switch trunk RA Guard to `device-role router` immediately, or let `revert timer` restore `pre-v6-audit.cfg`.

## Practical Assignment (Step-by-Step)

1. Run `audit_ipv6_ndp_acl.py --format json` and review all `CRITICAL` findings on `access-fw-critical`.
2. Copy `sample_input.json`, reorder `ACL-V6-BROKEN-EDGE` permits above deny (`2, 128, 129, 133-136`), set `raguard_role: "host"` on `Gi1/0/10` (`raguard_enabled: true`), `raguard_role: "router"` on `Te1/1/1`, change `Vlan200` to `/64`, and remove `fd00:dead:beef::/48` from `ISP-C-V6`.
3. Re-run `audit_ipv6_ndp_acl.py --input <copy.json>` and verify `access-fw-critical` transitions to `WARN` (missing DHCPv6 Guard / ULA filter) and overall exit drops from `2` to `1`.

## Extension Exercises

1. **DAD Unspecified Source (`::/128`) Audit:** Extend `_audit_acls()` to probe Duplicate Address Detection Neighbor Solicitation packets sourced from `::` (`::/128`) toward `ff02::1:ff00:0/104` so overly narrow `fe80::/10`-only ACLs are flagged on host gateways.
2. **RFC 6104 DHCPv6 Guard Role Audit:** Add server-facing trusted-port validation (`device-role server`) for DHCPv6 relay uplinks mirroring RA Guard's `router` role check.
