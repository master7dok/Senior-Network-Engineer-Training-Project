# SD-Access TrustSec SGT Matrix Auditor

**Cisco SD-Access Micro-Segmentation Lab · Offline Python 3.11+ stdlib only**

> **Evidence Status**: `Simulated evidence (Device tested: 0)` — synthetic SGT policy matrix and TCAM budgets.

## Objective

Audit Cisco TrustSec / SD-Access SGACL policy matrices before switching from monitor to enforce mode:
- Missing cells across the full `N × N` SGT matrix (`SGT_MISSING_MATRIX_CELL`: `CRITICAL` without `default_cell_action`, `WARN` with default).
- Unknown SGT (`0`) permit violations (`SGT_UNKNOWN_PERMIT`).
- Accidental Corp/User/Guest -> OT broad permits (`SGT_CORP_TO_OT_PERMIT`).
- Hardware TCAM ACE rule budget checks (`SGT_TCAM_HIGH_UTILIZATION` at `>=80%`, `SGT_TCAM_OVERFLOW` at `>100%`).
- Monitor-vs-enforce readiness (`SGT_CELL_STILL_MONITOR`, `SGT_ENFORCE_UNVERIFIED`).

## File Manifest

| File | Purpose |
| --- | --- |
| `audit_sgt_matrix.py` | Pure stdlib TrustSec SGACL matrix auditor CLI (`--input`, `--format text\|json`). |
| `sample_input.json` | Synthetic 3-SGT matrix (Unknown, Corp, OT) with TCAM warning/overflow and monitor-mode findings. |
| `test_sgt_matrix.py` | `unittest` suite (7 tests): clean exit 0, sample detections, TCAM boundaries, default-action warning, malformed JSON, missing file, CLI exit code. |
| `README.md` | Lab guide, usage, and exit codes. |

## Usage

```sh
python3.15 -B labs/sda-sgt-matrix-auditor/audit_sgt_matrix.py --input labs/sda-sgt-matrix-auditor/sample_input.json
python3.15 -B labs/sda-sgt-matrix-auditor/audit_sgt_matrix.py --input labs/sda-sgt-matrix-auditor/sample_input.json --format json
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest discover -s labs/sda-sgt-matrix-auditor -p "test_*.py" -v
```

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — complete, safe, within TCAM budget, and enforce-ready. |
| `1` | `WARN` — TCAM 80–100%, cells still in monitor mode, or unverified enforce cells. |
| `2` | `CRITICAL` — Unknown SGT permit, Corp->OT permit, missing cell without default, TCAM overflow, malformed JSON, or missing file. |

## References

- [Cisco SD-Access Segmentation & TrustSec Guide](https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html)
- [Cisco Catalyst Center Security Group-Based Policy](https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_ug_2-3-7/m_group-based_access_control.html)
