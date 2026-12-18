# Cisco ISE <-> ClearPass RADIUS Attribute Mapper & Linter Lab

**Multi-Vendor NAC Architecture Lab · 25 minutes · Offline Python 3.11+ validation**

## Business Objective

Eliminate syntax-driven `AuthZ Failed` errors during Cisco ISE authorization profile authoring and cross-vendor migrations between Cisco ISE and HPE Aruba ClearPass. `map_radius_attrs.py` lints Cisco ISE `dACL` source syntax (requiring `any` source and prohibiting direction tokens), validates `Cisco-AVPair` (`cts:security-group-tag`, `ip:inacl#N`, `url-redirect-acl`/`url-redirect`), checks ClearPass Downloadable User Role (`DUR`), `Aruba-User-Role`, and `Filter-ID` rules, and generates deterministic cross-vendor profile translations.

## Execution Status & Offline Notice

- **Runtime:** Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `re`, `sys`, `unittest`).
- **Synthetic Data Notice (`Device tested: 0`):** All ISE and ClearPass profiles in `sample_input.json` are offline synthetic fixtures (`Simulated evidence`).

## File Manifest

| File | Purpose |
| --- | --- |
| `map_radius_attrs.py` | Offline ISE <-> ClearPass RADIUS attribute linter and cross-vendor translator (`--input`, `--json-out`, `--md-out`). |
| `sample_input.json` | Offline fixture containing `HEALTHY`, `WARN`, and `CRITICAL` ISE and ClearPass enforcement profiles. |
| `test_nac_radius_attr_mapper.py` | `unittest` suite (7 tests) verifying dACL source rules, SGT/redirect AVPairs, ClearPass DUR, and CLI flags. |
| `README.md` | Lab guide, simulated evidence summary, exit codes, risk warnings, and deterministic rollback. |

## Usage Commands

```sh
python3.15 -B labs/nac-radius-attr-mapper/map_radius_attrs.py --input labs/nac-radius-attr-mapper/sample_input.json
python3.15 -B labs/nac-radius-attr-mapper/map_radius_attrs.py --input labs/nac-radius-attr-mapper/sample_input.json --json-out /tmp/mapper.json --md-out /tmp/mapper.md
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest labs/nac-radius-attr-mapper/test_nac_radius_attr_mapper.py -v
```

### Expected Output Summary (`Simulated evidence`)

- `Corp_Workstation_SGT10` & `CPPM_Printer_DUR_OK`: `HEALTHY` (valid `any`-source dACL, valid `000a-01` SGT AVPair, valid DUR rules).
- `Guest_CWA_Warn` & `CPPM_Legacy_Filter_Warn`: `WARN` (`INSECURE_HTTP_URL_REDIRECT`, `DACL_UNSCOPED_PERMIT_ANY`, `STATIC_FILTER_ID_FALLBACK_WARNING`, `CLEARPASS_ROLE_VLAN_CONFLICT`).
- `Broken_dACL_Fault` & `CPPM_Empty_DUR_Fault`: `CRITICAL` (`DACL_NON_ANY_SOURCE_SYNTAX_ERROR`, `DACL_DIRECTION_KEYWORD_UNSUPPORTED`, `INVALID_CTS_SGT_AVPAIR`, `INCOMPLETE_URL_REDIRECT_PAIR`, `EMPTY_DUR_CLASS_RULES`).

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — Clean ISE dACL/AVPair/SGT syntax and valid ClearPass DUR/Role definitions. |
| `1` | `WARN` — Unscoped `permit ip any any`, cleartext `http://` CWA redirect, static `Filter-ID`, or Role+VLAN conflict. |
| `2` | `CRITICAL` / Error — Non-`any` dACL source, direction keyword, malformed SGT AVPair, incomplete redirect pair, empty DUR rules, or invalid JSON. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Live dACL Rejection Risk:** Pushing an ISE dACL with an explicit source IP or trailing `in` keyword causes Catalyst switches to fail dACL parsing and drop authenticated users into `Authc/AuthZ Failed` until corrected.

1. **Preconditions:** Validate every new dACL with ISE's built-in syntax check and test against a canary switch port (`show access-session interface ... details`) before broad assignment.
2. **Deterministic Rollback:** Rebind the Authorization Rule back to the previous verified Authorization Profile or DUR name and send CoA reauth to impacted test ports.

## References

- [Cisco ISE 3.4 Administrator Guide — Distributed Deployment & High Availability](https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html)
- [HPE Aruba ClearPass Policy Manager 6.11 Documentation](https://arubanetworking.hpe.com/techdocs/ClearPass/6.11/PolicyManager/Content/CPPM_UserGuide/Monitor/Monitor_AccessTracker.htm)
