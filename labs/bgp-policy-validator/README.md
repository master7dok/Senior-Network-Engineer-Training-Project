# Multi-Vendor BGP Routing Policy & Prefix Validation Lab

**Core Routing Security Lab · 40 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent global BGP route leaks, RFC 1918/bogon leaks, unguarded default-route injections, traffic-engineering inversions, unbounded peer table floods, and broken Route-Reflector (`RR`) redundancy across **Cisco IOS-XE**, **Juniper Junos**, **Arista EOS**, and **FRR** routers by enforcing a declarative security contract (`bgp_intended.json`) against live peering snapshots (`bgp_live.json`).

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `ipaddress`, `json`, `logging`, `pathlib`, `sys`, `unittest`). Zero pip packages and zero network calls.
- **Offline Synthetic Data**: Uses RFC 5737 TEST-NET prefixes (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`), RFC 3849 IPv6 (`2001:db8:100::/48`), RFC 5398 documentation ASNs (`64496`), and private RFC 6996 ASNs (`65100`–`65534`, `4200001001`).

## File Manifest

| File | Purpose |
| --- | --- |
| `validate_bgp_policy.py` | Multi-vendor BGP policy & prefix security validator with `ipaddress` bogon detection, RR cluster checks, `stderr` logging, and JSON/Markdown output. |
| `bgp_intended.json` | Declarative BGP security contract for 6 synthetic edge, border, and RR nodes. |
| `bgp_live.json` | Operational snapshot containing 2 clean nodes (`waw-edge-01`, `waw-rr-01`) and 4 routers with seeded BGP routing policy faults. |
| `test_bgp_policy.py` | `unittest` suite verifying clean runs, bogon/default leaks, RR cluster mismatch, malformed inputs, and CLI subprocess exit codes. |
| `README.md` | Lab documentation, commands, expected findings, failure modes, rollback safety, and exercises. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the Markdown policy validation report against the bundled fixtures (exits `2` on `CRITICAL` violations):
   ```sh
   python3 labs/bgp-policy-validator/validate_bgp_policy.py
   ```
   (On Windows with multiple Python installs, invoke `python3.15 -B labs/bgp-policy-validator/validate_bgp_policy.py`.)

2. Output pure JSON to `stdout` or export a Markdown file with `--out`:
   ```sh
   python3 labs/bgp-policy-validator/validate_bgp_policy.py --format json
   python3 labs/bgp-policy-validator/validate_bgp_policy.py --format md --fail-on none --out /tmp/bgp_report.md
   ```

3. Run unit tests:
   ```sh
   python3 labs/bgp-policy-validator/test_bgp_policy.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `waw-edge-01` (`cisco_iosxe`) & `waw-rr-01` (`arista_eos`): `COMPLIANT` (`0` violations).
- `fra-edge-01` (`juniper_junos`): `CRITICAL` missing outbound export policy (`export_policy: null`), RFC 1918 bogon leak (`10.20.0.0/16`), unauthorized prefix leak (`198.51.100.0/24`), leaked private ASN `65500` in received AS-path, and missing `maximum-prefix`.
- `fra-edge-02` (`cisco_iosxe`): `CRITICAL` unauthorized & unguarded `default-originate` plus backup-transit `local_pref` inversion (`250` vs intended `90`).
- `ams-rr-02` (`arista_eos`): `CRITICAL` Route-Reflector `cluster_id` mismatch (`192.0.2.254` vs `192.0.2.250`, splitting `eu-central-cluster`) plus `AS_PATH_PREPEND_ANOMALY` (`3` prepends on primary transit).
- `ber-br-01` (`frr`): `CRITICAL` missing inbound eBGP policy (RFC 8212 violation) plus `WARN` oversized `maximum-prefix` (`500000` vs `1000`) with `warning_only` action.

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | All policies compliant, or findings strictly below `--fail-on` threshold (or `--fail-on none`). |
| `1` | Unreadable file, malformed JSON, invalid CIDR/IP address, unsupported vendor, or schema error. |
| `2` | Detected BGP policy violation meets or exceeds `--fail-on` threshold (`critical` default, `warn`, or `info`). |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Apply BGP Export Filters or Lower `maximum-prefix` Without Pre-Check:** Applying a restrictive prefix-list or lowering `maximum-prefix` below active received prefix count immediately tears down the BGP peering or drops production customer traffic.

1. **Preconditions before applying policy remediation:**
   - Run `show bgp ipv4 unicast neighbors <ip> advertised-routes` / `show bgp ipv4 unicast neighbors <ip> received-routes` (or Junos `show route advertising-protocol bgp <ip>`) to confirm exact route impact.
   - Verify active prefix count is comfortably below the target `maximum-prefix` limit (`< 75%`).
   - Confirm out-of-band console or secondary transit path is healthy before clearing BGP sessions (`clear bgp ... soft out` preferred over hard reset).
2. **Deterministic Rollback Procedure:**
   - **Cisco IOS-XE / Arista EOS:** Stage policy edits via `configure terminal revert timer 5` or `configure session` (`abort` on unexpected neighbor drop).
   - **Juniper Junos:** Commit with `commit confirmed 5` and validate `show bgp summary` before issuing final `commit`.
   - **FRR:** Save `cp /etc/frr/frr.conf /etc/frr/frr.conf.bak` and restore via `vtysh -f /etc/frr/frr.conf.bak` or `frr-reload.py` if routes fail to converge.

## Practical Assignment (Step-by-Step)

1. Run `validate_bgp_policy.py --format json` and examine `counts_by_category`.
2. Copy `bgp_live.json` to a temporary file and resolve all `CRITICAL` faults on `fra-edge-01`, `fra-edge-02`, `ams-rr-02`, and `ber-br-01`.
3. Re-run `validate_bgp_policy.py --live <your_copy.json>` and verify `status` changes to `WARN` (only `ber-br-01` oversized/warning-only `maximum_prefix` remains), exiting `0` under `--fail-on critical` and `2` under `--fail-on warn`.
4. Tighten `ber-br-01` `maximum_prefix` to `1000` with `teardown` and verify `status == "COMPLIANT"`.

## Extension Exercises

1. **RPKI ROV & ASPA Enforcement:** Extend `bgp_intended.json` with a mandatory `require_rpki_rov` boolean and verify live peers filter `invalid` announcements on both IPv4 and IPv6 AFIs.
2. **Multi-Cluster RR Audit:** Add a second redundant RR cluster (`eu-west-cluster`) to `bgp_intended.json` and test that intentional cluster-id collision detection triggers `RR_CLUSTER_ID_COLLISION`.
