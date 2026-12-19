# SD-Access VXLAN-GPO MTU & Encapsulation Overhead Auditor

**Cisco SD-Access Data-Plane Lab · Offline Python 3.11+ stdlib only**

> **Evidence Status**: `Simulated evidence (Device tested: 0)` — synthetic link specifications only.

## Objective

Compute exact byte-by-byte VXLAN-GPO encapsulation overhead and validate SD-Access transit links for:
- Inner Ethernet (`14B`) + optional inner `802.1Q` (`4B`)
- Optional hop-by-hop Cisco MetaData / CMD (`8B`, disabled by default for native VXLAN-GPO)
- VXLAN-GPO (`8B`) + outer UDP port `4789` (`8B`) + outer IPv4 (`20B`) or IPv6 (`40B`)
- Optional IPsec ESP tunnel overhead (defaults: `54B` IPv4, `74B` IPv6, `+8B` NAT-T)
- Outer Ethernet (`14B`) + optional outer `802.1Q` (`4B`) + optional MACsec `802.1AE` (`32B`)
- Safe inner L3 MTU calculation, under-provisioned L3/L2 detection, peer MTU asymmetry, and recommended underlay MTU headroom warnings.

## File Manifest

| File | Purpose |
| --- | --- |
| `audit_vxlan_mtu.py` | Pure stdlib VXLAN-GPO MTU calculator and link auditor CLI (`--input`, `--format text\|json`). |
| `sample_input.json` | Synthetic campus underlay snapshot including jumbo, legacy 1500B, asymmetric, and IPv6+CMD+MACsec+IPsec links. |
| `test_vxlan_mtu.py` | `unittest` suite (7 tests): exact IPv4/IPv6 math, clean exit 0, boundary MTU, sample detections, malformed JSON, missing file, CLI exit code. |
| `README.md` | Lab documentation and overhead formula reference. |

## Usage

```sh
python3.15 -B labs/sda-vxlan-mtu-auditor/audit_vxlan_mtu.py --input labs/sda-vxlan-mtu-auditor/sample_input.json
python3.15 -B labs/sda-vxlan-mtu-auditor/audit_vxlan_mtu.py --input labs/sda-vxlan-mtu-auditor/sample_input.json --format json
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest discover -s labs/sda-vxlan-mtu-auditor -p "test_*.py" -v
```

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — all links satisfy required L3/L2 and recommended MTU with symmetric peers. |
| `1` | `WARN` — links meet minimum required MTU but fall below `recommended_l3_mtu`. |
| `2` | `CRITICAL` — under-provisioned link, asymmetry, missing file, malformed JSON, or invalid schema. |

## References

- [RFC 7348 — Virtual eXtensible Local Area Network (VXLAN)](https://www.rfc-editor.org/rfc/rfc7348)
- [Cisco SD-Access Solution Design Guide](https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html)
- [Cisco Catalyst 9300 Configuring System MTU Guide](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/int_hw/b_1712_int_and_hw_9300_cg/configuring_system_mtu.html)
