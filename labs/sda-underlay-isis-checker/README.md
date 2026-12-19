# SD-Access IS-IS Underlay Checker

**Cisco SD-Access Underlay Routing Lab · Offline Python 3.11+ stdlib only**

> **Evidence Status**: `Simulated evidence (Device tested: 0)` — synthetic RFC 1918 Loopback0 addresses and IS-IS NETs.

## Objective

Validate an SD-Access IS-IS underlay snapshot before overlay fabric provisioning:
- NET syntax and `.00` NSEL enforcement (`ISIS_NET_MALFORMED`, `ISIS_NET_INVALID_NSEL`, `ISIS_DUPLICATE_NET`).
- System-ID uniqueness across all routers (`ISIS_DUPLICATE_SYSTEM_ID`).
- Loopback0 IPv4 `/32` format and uniqueness (`ISIS_LOOPBACK0_NOT_SLASH32`, `ISIS_DUPLICATE_LOOPBACK0`, `ISIS_LOOPBACK0_NOT_PASSIVE`).
- `metric-style wide` enforcement (`ISIS_MISSING_WIDE_METRIC`, `ISIS_METRIC_STYLE_TRANSITION`).
- P2P link MTU symmetry, minimum jumbo underlay MTU, adjacency state (`Up`), `point-to-point` mode, and BFD enablement.

## File Manifest

| File | Purpose |
| --- | --- |
| `check_isis_underlay.py` | Pure stdlib IS-IS underlay validator CLI (`--input`, `--format text\|json`). |
| `sample_input.json` | Synthetic 4-router campus underlay snapshot exhibiting duplicate System-ID/Lo0, narrow metrics, MTU asymmetry, Init adjacency, and missing BFD. |
| `test_isis_underlay.py` | `unittest` suite (7 tests): clean exit 0, sample detections, warn-only exit 1, NET/NSEL checks, malformed JSON, missing file, CLI exit code. |
| `README.md` | Lab guide, usage, and exit codes. |

## Usage

```sh
python3.15 -B labs/sda-underlay-isis-checker/check_isis_underlay.py --input labs/sda-underlay-isis-checker/sample_input.json
python3.15 -B labs/sda-underlay-isis-checker/check_isis_underlay.py --input labs/sda-underlay-isis-checker/sample_input.json --format json
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest discover -s labs/sda-underlay-isis-checker -p "test_*.py" -v
```

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — all IS-IS underlay checks pass. |
| `1` | `WARN` — non-critical issues only (e.g., BFD disabled, `metric-style transition`, broadcast link). |
| `2` | `CRITICAL` — duplicate System-ID/Lo0, narrow metrics, MTU mismatch, down adjacency, malformed JSON, or missing file. |

## References

- [IOS-XE 17 Configuring IS-IS Routing on Catalyst 9500](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_is_is_routing.html)
- [RFC 5305 — IS-IS Extensions for Traffic Engineering (Wide Metrics)](https://www.rfc-editor.org/rfc/rfc5305)
- [Cisco SD-Access Solution Design Guide](https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html)
