# Asymmetric BFD (RFC 5880) & HSRPv2/VRRPv3 Convergence Auditor Lab

**High-Availability Convergence Lab · 35 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent false-positive routing flaps, broken Graceful Restart / xFSU switchovers, and post-reboot FHRP traffic blackholes. `audit_bfd_fhrp.py` computes exact RFC 5880 asymmetric BFD transmit intervals and detection timers (`max(tx, rx) * detect_mult`), verifies hardware offload Control-Plane Independent `C-bit` flags for GR/xFSU, blocks dangerous `<50ms` BFD timers on software-punted CPUs, and ensures `HSRPv2` / `VRRPv3` `preempt delay minimum` exceeds underlying IGP/BGP convergence times.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `sys`, `unittest`).
- **Offline Synthetic Data**: All BFD sessions and FHRP groups in `sample_input.json` are synthetic offline lab telemetry.

## File Manifest

| File | Purpose |
| --- | --- |
| `audit_bfd_fhrp.py` | RFC 5880 asymmetric BFD math, C-bit GR/xFSU safety, software-punt timer, and FHRP preempt delay validator. |
| `sample_input.json` | Offline snapshot with `HEALTHY`, `WARN`, and `CRITICAL` BFD sessions and FHRP gateway groups. |
| `test_bfd_fhrp_convergence.py` | `unittest` suite (7 tests) validating asymmetric math, C-bit GR failures, `<50ms` software-punt rejection, preempt margins, and CLI reports. |
| `README.md` | Lab guide, simulated evidence, exit codes, operational guardrails, and rollback workflow. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the CLI summary against `sample_input.json` (exits `2` on `CRITICAL` defects):
   ```sh
   python3 -B labs/rt-bfd-fhrp-convergence/audit_bfd_fhrp.py
   ```
   (On Windows with Python 3.15 installed side-by-side, invoke `python3.15 -B labs/rt-bfd-fhrp-convergence/audit_bfd_fhrp.py`.)

2. Generate JSON or Markdown convergence reports:
   ```sh
   python3 -B labs/rt-bfd-fhrp-convergence/audit_bfd_fhrp.py --format json
   python3 -B labs/rt-bfd-fhrp-convergence/audit_bfd_fhrp.py --format md --out /tmp/bfd_fhrp.md
   ```

3. Run the unit test suite cleanly:
   ```sh
   PYTHONDONTWRITEBYTECODE=1 python3 -B labs/rt-bfd-fhrp-convergence/test_bfd_fhrp_convergence.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `wan-core-a-to-b` (`ASR1002-HX`, `hardware_offload`): `HEALTHY` (`l_det=150ms`, `r_det=150ms`, `c_bit=True/True`).
- `branch-c8k-asym` (`C8500-12X`, `software_punted`): `WARN` (`BFD_SUB_100MS_ON_SOFTWARE_PLATFORM`, `BFD_ASYMMETRIC_DETECTION_SKEW`, `l2r=75ms`, `r2l=250ms`, `local_detect=1000ms`, `remote_detect=225ms`).
- `c9300-svi-sub50ms-fault` (`C9300-48P`, `software_punted`): `CRITICAL` (`BFD_AGGRESSIVE_TIMER_ON_SOFTWARE_PUNT` at `15ms`, `BFD_MISSING_C_BIT_BREAKS_GR_XFSU` with `gr_xfsu=True`).
- `dist-01:Vlan100#100` (`HSRPv2`): `HEALTHY` (`preempt delay 180s >= 45s` convergence).
- `dist-02:Vlan200#200` (`VRRPv3`): `WARN` (`FHRP_PREEMPT_DELAY_MARGIN_TIGHT` `50s` vs `45s`).
- `edge-gw-03-faulty:Vlan300#300` (`HSRPv2`): `CRITICAL` (`FHRP_PREEMPT_DELAY_SHORTER_THAN_ROUTING_CONVERGENCE` `10s < 60s`), `WARN` (`FHRP_NO_UPLINK_OBJECT_TRACKING`).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Healthy (`HEALTHY`): valid hardware/software BFD timers, `C-bit=1` when GR/xFSU active, FHRP preempt delay >= 1.5x routing convergence. |
| `1` | Warning (`WARN`): tight FHRP preempt margin (`1.0x–1.5x`), software BFD `<100ms`, asymmetric detection skew `>=3x`, or missing uplink tracking. |
| `2` | Critical / Invalid (`CRITICAL`): `<50ms` BFD on software-punted CPU, missing `C-bit` under GR/xFSU, FHRP preempt delay `<` routing convergence, legacy FHRP on IPv6, or invalid JSON input. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Expect Hitless BFD Failover Without Hardware `C-bit=1`:** Under IOS-XE ISSU / xFSU or BGP Graceful Restart, software-punted BFD (`C=0`) signals peers to drop BFD immediately on control-plane switchover, causing sub-second routing teardowns despite GR configuration.

1. **Preconditions before tuning BFD or FHRP timers:**
   - Capture `show bfd neighbors details`, `show standby all` / `show vrrp all`, `show track`, and `copy running-config flash:pre-bfd-fhrp.cfg`.
   - Measure actual BGP/OSPF cold-boot convergence time before lowering `preempt delay minimum`.
2. **Deterministic Rollback Procedure:**
   - Restore conservative BFD interval (`bfd interval 150 min_rx 150 multiplier 3`) if CPU punt drops appear in `show platform hardware qfp active feature bfd` or CoPP counters.
   - Restore `standby <grp> preempt delay minimum 180` (or `vrrp <grp> preempt delay minimum 180`) immediately if post-reload blackholing occurs.

## Practical Assignment

1. Run `audit_bfd_fhrp.py --format json` and inspect asymmetric `local_detect_ms` vs `remote_detect_ms`.
2. Fix `c9300-svi-sub50ms-fault` and `edge-gw-03-faulty` in a copy of `sample_input.json` to reach exit `1`.
3. Remediate remaining `WARN` items (`branch-c8k-asym`, `dist-02`) to achieve `HEALTHY` (exit `0`).

## References

- [IOS-XE 17 Configuring Bidirectional Forwarding Detection](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_bidirectional_forwarding_detection.html)
- [IOS-XE 17 Configuring HSRP on Catalyst 9500](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip/b_1715_ip_9500_cg/configuring___hsrp.html)
- [IOS-XE 17 VRRPv3 Protocol Support](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip/b_1715_ip_9500_cg/vrrpv3_protocol___support.html)
- [FRRouting BFD Documentation](https://docs.frrouting.org/en/latest/bfd.html)
- [RFC 5880 — Bidirectional Forwarding Detection (BFD)](https://www.rfc-editor.org/info/rfc5880/)
