# NAC Certificate EKU, KeyUsage & ISE CAP Validator Lab

**Enterprise PKI & EAP-TLS / TEAP Engineering Lab · 30 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent mass EAP-TLS and TEAP (`RFC 9930` / historical `RFC 7170`) authentication rejections caused by inverted Extended Key Usage (`1.3.6.1.5.5.7.3.2` Client Auth vs `1.3.6.1.5.5.7.3.1` Server Auth), missing `digitalSignature` / incompatible ECC `keyEncipherment` KeyUsage bits, SAN `UPN`/`DNS` extraction mismatches in Cisco ISE Certificate Authentication Profiles (CAP), and incomplete TEAP machine+user pairs. (Complements expiry/CRL labs `cert-expiry-audit` and `pki-chain-crl-ocsp-auditor`.)

## Execution Status & Offline Notice

- **Runtime:** Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `sys`, `unittest`).
- **Synthetic Data Notice (`Device tested: 0`):** All certificate metadata in `sample_input.json` are offline synthetic fixtures (`Simulated evidence`).

## File Manifest

| File | Purpose |
| --- | --- |
| `validate_nac_cert_eku.py` | Offline EKU (`3.2`/`3.1`), KeyUsage, ISE CAP SAN, and TEAP pair validator (`--input`, `--json-out`, `--md-out`). |
| `sample_input.json` | Offline fixture modeling ISE EAP server certs, TEAP pairs, legacy CN extraction, and SCEP EKU faults. |
| `test_nac_cert_eku_validator.py` | `unittest` suite (7 tests) verifying EKU inversion, KeyUsage bits, AD Binary Comparison, TEAP pairing, and CLI output. |
| `README.md` | Lab guide, simulated evidence summary, exit codes, risk warnings, and deterministic rollback. |

## Usage Commands

```sh
python3.15 -B labs/nac-cert-eku-validator/validate_nac_cert_eku.py --input labs/nac-cert-eku-validator/sample_input.json
python3.15 -B labs/nac-cert-eku-validator/validate_nac_cert_eku.py --input labs/nac-cert-eku-validator/sample_input.json --json-out /tmp/eku.json --md-out /tmp/eku.md
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest labs/nac-cert-eku-validator/test_nac_cert_eku_validator.py -v
```

### Expected Output Summary (`Simulated evidence`)

- `ise-psn-01-eap`, `teap-host-win11-01`, `teap-user-alice`: `HEALTHY` (matching `3.1`/`3.2` EKU, SAN `dNSName`/`UPN`, valid TEAP pair).
- `legacy-cn-warn-01`: `WARN` (`CAP_LEGACY_SUBJECT_CN_EXTRACTION`, `INCOMPATIBLE_ECDSA_KEY_ENCIPHERMENT`).
- `scep-wrong-eku-fault`: `CRITICAL` (`MISSING_CLIENT_AUTH_EKU` — has `3.1` ServerAuth only, `MISSING_KEY_USAGE_DIGITAL_SIGNATURE`, `ISE_BINARY_COMPARISON_IDENTITY_MISMATCH`).
- `teap-orphan-machine`: `CRITICAL` (`INCOMPLETE_TEAP_CHAIN_PAIR` missing `teap_user`).

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — Compliant `3.2`/`3.1` EKU, KeyUsage, SAN CAP mapping, and complete TEAP pairs. |
| `1` | `WARN` — `anyExtendedKeyUsage`, missing RSA `keyEncipherment`, ECDSA `keyEncipherment`, or legacy `subject_cn` CAP rule. |
| `2` | `CRITICAL` / Error — Missing Client/Server Auth EKU, missing `digitalSignature`, leaf `keyCertSign`, AD Binary Comparison mismatch, incomplete TEAP pair, or invalid JSON. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — ISE CAP Change Impact:** Changing Certificate Authentication Profile `Principal Username` extraction (`SAN:UPN` vs `Subject CN`) or enabling `Binary Comparison` without verifying issued endpoint certificates causes immediate `12514` / `22056` AD lookup failures across EAP-TLS endpoints.

1. **Preconditions:** Inspect live endpoint certificate SANs and EKUs using this validator and test a canary CAP bound to a pilot Authorization Rule before modifying the global CAP.
2. **Deterministic Rollback:** Revert the ISE Certificate Authentication Profile `Identity Store` / `Use Identity From` selector back to the pre-change backup profile and disable `Binary Comparison` if AD lookup errors spike.

## References

- [Cisco ISE 3.4 Administrator Guide — Distributed Deployment & High Availability](https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html)
- [Cisco Catalyst 9300 IEEE 802.1X & IBNS 2.0 Configuration Guide (IOS-XE 17.15)](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html)
