# SD-Access Industrial IE-3400 Extended Node Auditor

**Cisco SD-Access Industrial OT Lab · Offline Python 3.11+ stdlib only**

> **Evidence Status**: `Simulated evidence (Device tested: 0)` — synthetic industrial OT plant inventory fixtures.

## Objective

Audit Cisco Catalyst IE-3400 Extended Node deployments attached to Fabric Edge nodes to verify:
- Uplink trunk VLAN consistency against parent Fabric Edge `permitted_vlans` (`EXTENDED_NODE_TRUNK_VLAN_MISMATCH`).
- Parent Fabric Edge bidirectional binding (`EXTENDED_NODE_MISSING_PARENT_BINDING`).
- REP ring membership integrity: closed state (`REP_RING_OPEN`), valid segment ID (`REP_SEGMENT_INVALID`), single ALT blocking port (`REP_NO_ALT_PORT`, `REP_MULTIPLE_ALT_PORTS`), and multi-parent warnings (`REP_MULTI_PARENT_SEGMENT`).
- PoE power budget enforcement (`EXTENDED_NODE_POE_OVER_BUDGET`, `EXTENDED_NODE_POE_HIGH_UTIL`).
- Safety-PLC wired-only OT policy compliance (`SAFETY_PLC_WIRED_POLICY_VIOLATION`) plus IOS-XE Install mode and model checks.

## File Manifest

| File | Purpose |
| --- | --- |
| `audit_extended_nodes.py` | Pure stdlib IE-3400 Extended Node auditor CLI (`--input`, `--format text\|json`). |
| `sample_input.json` | Synthetic plant snapshot triggering trunk, binding, REP, PoE, Install mode, and safety-PLC violations. |
| `test_extended_nodes.py` | `unittest` suite (8 tests): clean ring, sample detections, PoE WARN exit 1, multiple ALT ports, safety-PLC VLAN violation, malformed JSON, missing file, CLI exit code. |
| `README.md` | Lab guide, usage, exit codes, and references. |

## Usage

```sh
python3.15 -B labs/sda-extended-node-auditor/audit_extended_nodes.py --input labs/sda-extended-node-auditor/sample_input.json
python3.15 -B labs/sda-extended-node-auditor/audit_extended_nodes.py --input labs/sda-extended-node-auditor/sample_input.json --format json
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest discover -s labs/sda-extended-node-auditor -p "test_*.py" -v
```

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — no warnings or critical findings. |
| `1` | `WARN` — warning findings only (PoE high utilization, Bundle mode, multi-parent REP). |
| `2` | `CRITICAL` — critical Extended Node / REP / safety-PLC anomaly, missing file, malformed JSON, or invalid schema. |

## References

- [Cisco SD-Access for Industrial Networks (CVD)](https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html)
- [Cisco Catalyst IE3400 Rugged Series Configuration Guide](https://www.cisco.com/c/en/us/support/switches/catalyst-ie3400-rugged-series/series.html)
