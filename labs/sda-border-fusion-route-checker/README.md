# SD-Access Border & Fusion VRF-Lite / eBGP Route Checker

**Cisco SD-Access Border/Fusion Lab · Offline Python 3.11+ stdlib only**

> **Evidence Status**: `Simulated evidence (Device tested: 0)` — all IP addresses use RFC 1918 (`10.0.0.0/8`) and RFC 5737 (`198.51.100.0/24`, `203.0.113.0/24`) synthetic fixtures.

## Objective

Audit Cisco SD-Access Fabric Border and Fusion VRF-Lite / eBGP route tables to detect:
- Missing `0.0.0.0/0` default route exports from Fusion to Fabric Borders (`MISSING_DEFAULT_EXPORT`).
- Asymmetric dual-border return paths comparing Border egress best-path vs. Fusion ingress return path (`ASYMMETRIC_DUAL_BORDER_PATH`: `CRITICAL` when `stateful_firewall: true`, `WARN` otherwise).
- eBGP peers stuck in `Idle` (`BGP_PEER_IDLE`) or non-`Established` states (`BGP_PEER_NOT_ESTABLISHED`).
- One-way Shared Services VRF leaks (`ONE_WAY_SHARED_SERVICES_LEAK`) and missing bidirectional leaks (`MISSING_SHARED_SERVICES_LEAK`).
- Missing Fusion return summary routes (`MISSING_RETURN_SUMMARY`).

## File Manifest

| File | Purpose |
| --- | --- |
| `check_border_fusion.py` | Pure stdlib Border/Fusion VRF-Lite & eBGP auditor CLI (`--input`, `--format text\|json`). |
| `sample_input.json` | Synthetic dual-border (`BDR-01`, `BDR-02`) + Fusion (`FUS-01`) snapshot triggering all 4 core anomalies. |
| `test_border_fusion.py` | `unittest` suite (8 tests): healthy topology, sample detections, WARN-only asymmetry, Active peer, missing default/reverse leak, malformed JSON, missing file, CLI exit codes. |
| `README.md` | Lab guide, usage, exit codes, and references. |

## Usage

```sh
python3.15 -B labs/sda-border-fusion-route-checker/check_border_fusion.py --input labs/sda-border-fusion-route-checker/sample_input.json
python3.15 -B labs/sda-border-fusion-route-checker/check_border_fusion.py --input labs/sda-border-fusion-route-checker/sample_input.json --format json
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest discover -s labs/sda-border-fusion-route-checker -p "test_*.py" -v
```

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — no warnings or critical findings. |
| `1` | `WARN` — warning findings only. |
| `2` | `CRITICAL` — critical Border/Fusion anomaly, missing file, malformed JSON, or invalid schema. |

## References

- [Cisco SD-Access Solution Design Guide](https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html)
- [RFC 4271 — A Border Gateway Protocol 4 (BGP-4)](https://www.rfc-editor.org/rfc/rfc4271)
- [RFC 9301 — LISP Control Plane](https://www.rfc-editor.org/rfc/rfc9301)
