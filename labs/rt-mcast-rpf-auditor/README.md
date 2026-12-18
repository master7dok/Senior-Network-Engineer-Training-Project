# Multicast PIM RPF, Anycast-RP MSDP, IGMP Querier & SSM Auditor Lab

**Enterprise Multicast Routing Lab · 35 minutes · Offline Python 3.11+ validation**

## Business Objective

Eliminate silent multicast blackholes, split-brain Anycast-RP source state, and rogue L2 IGMP querier hijacks before deployment. `audit_mcast_rpf.py` enforces IOS-XE and RFC multicast invariants: PIM RPF interface/neighbor parity against the active unicast or MBGP SAFI-2 RIB, unique non-shared `connect-source` loopbacks for Anycast-RP MSDP peering, lowest-IP deterministic IGMP querier election across L2 snooping VLANs, and strict RFC 4607 `232.0.0.0/8` SSM + IGMPv3 compliance.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `ipaddress`, `json`, `logging`, `pathlib`, `sys`, `unittest`).
- **Offline Synthetic Data**: All routers (`core-rp-01`, `dist-rtr-02`, `core-rp-02-faulty`), VLANs (`110`, `120`, `130`), and multicast prefixes in `sample_input.json` are synthetic offline snapshots.

## File Manifest

| File | Purpose |
| --- | --- |
| `audit_mcast_rpf.py` | PIM RPF, Anycast-RP MSDP, IGMP querier, and SSM `232.0.0.0/8` validator with CLI/JSON/Markdown output. |
| `sample_input.json` | Offline multicast snapshot containing `HEALTHY`, `WARN`, and `CRITICAL` routers and IGMP segments. |
| `test_mcast_rpf_auditor.py` | `unittest` suite (8 tests) covering clean compliance, MSDP shared/duplicate source rejection, RPF/MBGP mismatch, IGMP lowest-IP checks, SSM validation, and malformed inputs. |
| `README.md` | Lab guide, usage commands, simulated evidence, exit codes, preconditions, and rollback procedures. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the CLI summary against `sample_input.json` (exits `2` due to `CRITICAL` defects):
   ```sh
   python3 -B labs/rt-mcast-rpf-auditor/audit_mcast_rpf.py
   ```
   (On Windows with Python 3.15 installed side-by-side, invoke `python3.15 -B labs/rt-mcast-rpf-auditor/audit_mcast_rpf.py`.)

2. Export machine-readable JSON or Markdown audit report:
   ```sh
   python3 -B labs/rt-mcast-rpf-auditor/audit_mcast_rpf.py --format json
   python3 -B labs/rt-mcast-rpf-auditor/audit_mcast_rpf.py --format md --out /tmp/mcast_audit.md
   ```

3. Run the unit test suite without generating `__pycache__`:
   ```sh
   PYTHONDONTWRITEBYTECODE=1 python3 -B labs/rt-mcast-rpf-auditor/test_mcast_rpf_auditor.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `core-rp-01`: `HEALTHY` (`rpf=1`, `mismatches=0`, `msdp_peers=1` via unique `Loopback1` `10.255.0.1`, `ssm_ok=True`).
- `dist-rtr-02`: `WARN` (`STATIC_MROUTE_RPF_OVERRIDE`, `PIM_ECMP_MULTIPATH_DISABLED`).
- `core-rp-02-faulty`: `CRITICAL` (`MSDP_SOURCE_USES_SHARED_ANYCAST_RP` using `10.255.255.1`, `MSDP_PEER_NOT_ESTABLISHED`, `MSDP_MESH_GROUP_MISSING`, `PIM_RPF_INTERFACE_MISMATCH`, `PIM_MISSING_ON_RPF_INTERFACE`, `SSM_GROUP_OUTSIDE_232_8`, `ASM_TREE_INSIDE_SSM_RANGE`, `SSM_REQUIRES_IGMPV3_OR_SSM_MAP`).
- `VLAN-110`: `HEALTHY` (`observed=10.110.0.2 == lowest=10.110.0.2`, `IGMPv3`).
- `VLAN-120`: `WARN` (`IGMP_QUERIER_NON_DETERMINISTIC_ASSIGNMENT`, `IGMP_VERSION_BELOW_V3`).
- `VLAN-130`: `CRITICAL` (`IGMP_QUERIER_NOT_LOWEST_IP` observed `10.130.0.1 != 10.130.0.2`, `IGMP_QUERIER_FLAPPING`).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Healthy (`HEALTHY`): RPF parity matches RIB, unique MSDP sources, deterministic lowest-IP IGMP queriers, valid `232.0.0.0/8` SSM. |
| `1` | Warning (`WARN`): unjustified `ip mroute`, disabled multicast ECMP multipath, non-deterministic primary querier expectation, or IGMPv2 on SSM VLAN. |
| `2` | Critical / Invalid (`CRITICAL`): RPF interface mismatch, missing PIM on RPF interface, MSDP sourced from shared Anycast RP IP, duplicate MSDP source IP, non-232/8 SSM, rogue IGMP querier, or malformed input. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Alter `ip pim ssm` or MSDP `connect-source` Live Without Maintenance Window:** Changing SSM ACLs or resetting MSDP peering tears down active `(S,G)` mroute state and drops live multicast streams until PIM Joins and SA caches reconverge.

1. **Preconditions before remediating multicast state:**
   - Capture `show ip rpf <source>`, `show ip mroute count`, `show ip pim neighbor`, `show ip msdp peer`, `show ip igmp snooping querier`, and save `copy running-config flash:pre-mcast-baseline.cfg`.
2. **Deterministic Rollback Procedure:**
   - Restore prior `ip msdp peer <peer> connect-source <intf>` and remove faulty static `ip mroute` entries (`no ip mroute <src> <mask> <nh>`).
   - If a rogue L2 snooping querier hijacked a VLAN, run `no ip igmp snooping querier` on the non-router access switch and verify `show ip igmp snooping querier` returns to the lowest SVI IP.

## Practical Assignment

1. Run `audit_mcast_rpf.py --format json` and inspect `findings` sorted by severity.
2. Copy `sample_input.json`, fix `core-rp-02-faulty` and `VLAN-130` `CRITICAL` defects, and verify the exit code changes from `2` to `1`.
3. Remediate remaining `WARN` items (`dist-rtr-02` and `VLAN-120`) to reach `HEALTHY` (exit `0`).

## References

- [Catalyst 9500 IOS-XE 17.15 IP Multicast Routing Guide](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9500_cg/configuring_pim.html)
- [Configuring MSDP on IOS-XE 17.15](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9500_cg/configuring___msdp.html)
- [Configuring SSM on IOS-XE 17.15](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9500_cg/configuring_ssm.html)
- [RFC 4607 — Source-Specific Multicast for IP](https://www.rfc-editor.org/info/rfc4607/)
- [RFC 4610 — Anycast-RP Using PIM](https://www.rfc-editor.org/info/rfc4610/)
