# SD-Access Anycast Gateway SVI Consistency Checker

**Cisco SD-Access Data-Plane Lab · Offline Python 3.11+ stdlib only**

> **Evidence Status**: `Simulated evidence (Device tested: 0)` — all IP addresses use RFC 1918 (`10.0.0.0/8`) synthetic fixtures.

## Objective

Verify Anycast Gateway SVI consistency across Fabric Edge nodes, normalizing both Cisco dotted (`0000.0c9f.f001`) and colon-separated (`00:00:0c:9f:f0:01`) MAC addresses to detect:
- Gateway IP or subnet mask mismatches on the same VLAN (`ANYCAST_GATEWAY_IP_MISMATCH`).
- Virtual MAC mismatches across Edge nodes (`ANYCAST_VIRTUAL_MAC_MISMATCH`).
- Conflicting VN/VRF bindings for the same VLAN (`ANYCAST_VRF_MAPPING_MISMATCH`).
- Same IP subnet mapped to conflicting VLAN IDs (`ANYCAST_VLAN_ID_MISMATCH`).
- Duplicate or overlapping subnets across VLANs/VNs (`DUPLICATE_SUBNET_OVERLAP`).
- DHCP relay list inconsistencies (`ANYCAST_DHCP_RELAY_MISMATCH`), missing relays (`ANYCAST_DHCP_RELAY_MISSING`), and SVI MTU drift (`ANYCAST_SVI_MTU_MISMATCH`).

## File Manifest

| File | Purpose |
| --- | --- |
| `check_anycast_gw.py` | Pure stdlib Anycast GW SVI auditor CLI (`--input`, `--format text\|json`). |
| `sample_input.json` | Synthetic 3-Edge campus snapshot triggering all mismatch & overlap detections. |
| `test_anycast_gw.py` | `unittest` suite (8 tests): clean normalized fabric, sample detections, DHCP WARN exit 1, subnet overlap, invalid MAC, malformed JSON, missing file, CLI exit code. |
| `README.md` | Lab guide, usage, exit codes, and references. |

## Usage

```sh
python3.15 -B labs/sda-anycast-gw-consistency/check_anycast_gw.py --input labs/sda-anycast-gw-consistency/sample_input.json
python3.15 -B labs/sda-anycast-gw-consistency/check_anycast_gw.py --input labs/sda-anycast-gw-consistency/sample_input.json --format json
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest discover -s labs/sda-anycast-gw-consistency -p "test_*.py" -v
```

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — no warnings or critical findings. |
| `1` | `WARN` — warning findings only (DHCP relay / MTU drift). |
| `2` | `CRITICAL` — critical Anycast GW anomaly, missing file, malformed JSON, or invalid schema. |

## References

- [Cisco SD-Access Solution Design Guide](https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html)
- [RFC 7348 — VXLAN](https://www.rfc-editor.org/rfc/rfc7348)
- [RFC 2131 — DHCP](https://www.rfc-editor.org/rfc/rfc2131)
