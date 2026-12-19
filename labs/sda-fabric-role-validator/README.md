# SD-Access Fabric Role & Platform Validator

**Cisco SD-Access Design & Compatibility Lab · Offline Python 3.11+ stdlib only**

> **Evidence Status**: `Simulated evidence (Device tested: 0)` — synthetic fabric node inventory. The embedded platform matrix is a lab abstraction modeled after Cisco SD-Access compatibility concepts; always verify live releases against Cisco's official compatibility matrix.

## Objective

Validate SD-Access node hardware platforms against assigned fabric roles (`edge`, `control_plane`, `border`, `fiab`, `ewlc`, `extended_node`) and site-level resiliency:
- Unsupported Catalyst 9200 / IE-3400 roles (`ROLE_UNSUPPORTED_PLATFORM`).
- Single Control Plane SPOF (`ROLE_SINGLE_CP_SPOF`, `ROLE_NO_CONTROL_PLANE`).
- Missing Border redundancy (`ROLE_MISSING_BORDER_REDUNDANCY`, `ROLE_NO_BORDER`).
- Duplicate hostnames (`ROLE_DUPLICATE_HOSTNAME`) and invalid role names (`ROLE_UNKNOWN_NAME`).
- Unknown platforms (`ROLE_UNKNOWN_PLATFORM`), FIAB scale advisories (`>1000` endpoints), and single-eWLC HA advisories (`>=200` APs).

## File Manifest

| File | Purpose |
| --- | --- |
| `validate_fabric_roles.py` | Pure stdlib SD-Access platform/role & redundancy validator CLI (`--input`, `--format text\|json`). |
| `sample_input.json` | Synthetic multi-site inventory demonstrating C9200 CP misuse, IE-3400 Edge misuse, legacy C3850, FIAB scale warning, and eWLC HA warning. |
| `test_fabric_roles.py` | `unittest` suite (7 tests): clean exit 0, C9200/IE-3400 checks, SPOF detection, FIAB opt-in, malformed JSON, missing file, CLI exit code. |
| `README.md` | Lab guide, usage, and exit codes. |

## Usage

```sh
python3.15 -B labs/sda-fabric-role-validator/validate_fabric_roles.py --input labs/sda-fabric-role-validator/sample_input.json
python3.15 -B labs/sda-fabric-role-validator/validate_fabric_roles.py --input labs/sda-fabric-role-validator/sample_input.json --format json
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest discover -s labs/sda-fabric-role-validator -p "test_*.py" -v
```

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — all roles supported and CP/Border redundancy satisfied. |
| `1` | `WARN` — unknown platform, FIAB scale advisory, or eWLC HA advisory only. |
| `2` | `CRITICAL` — unsupported role, single-CP/Border SPOF, duplicate hostname, malformed JSON, or missing file. |

## References

- [Cisco SD-Access Hardware and Software Compatibility Matrix](https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/compatibility_matrix/b_cisco_catalyst_center_compatibility_matrix.html)
- [Cisco SD-Access Solution Design Guide](https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html)
