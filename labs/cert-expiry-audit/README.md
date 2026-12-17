# X.509 Certificate Lifecycle & Cryptography Audit Lab

**Security Operations & PKI Automation Lab · 25 minutes · Offline Python 3.11+ validation**

Classify enterprise X.509 certificate metadata across Palo Alto `PAN-OS` GlobalProtect, `Panorama` management/Log Collectors, `Cisco ISE` EAP-TLS, and `HPE Aruba ClearPass` RADIUS/HTTPS portals into `EXPIRED`, `CRITICAL (<14d)`, `WARNING (<45d)`, `WEAK_CRYPTO`, and `OK`, exiting non-zero on critical findings for CI/CD or cron alerting gates.

## Execution Status

- **Offline Classifier & Unit Tests (`audit_certs.py`, `test_cert_audit.py`)**: Verified on Python 3.15 (`stdlib` only; zero external PKI packages required).
- **Live Appliance Connections**: None. All records in `sample_certs.json` are synthetic offline fixtures (`Simulated evidence`).

## Prerequisites & Licensing

- **Software**: Python `3.11+` standard library (`argparse`, `dataclasses`, `datetime`, `json`, `pathlib`, `unittest`).
- **License**: Pure Python offline script; no live Panorama, ISE, or ClearPass licenses required.

## Classification Rules

Primary status precedence is `EXPIRED > CRITICAL > WEAK_CRYPTO > WARNING > OK`, while `flags` retains all co-occurring risk markers:

| Status | Rule | Default CLI Exit Code |
| --- | --- | --- |
| `EXPIRED` | `not_after <= reference_date` (`days_remaining <= 0`) | `2` (Non-zero) |
| `CRITICAL` | `0 < days_remaining < 14` | `2` (Non-zero) |
| `WEAK_CRYPTO` | Signature contains `SHA-1`/`MD5`, `RSA < 2048` bits, `ECDSA < 256` bits, or `DSA` | `0` (`2` with `--fail-on-weak`) |
| `WARNING` | `14 <= days_remaining < 45` | `0` |
| `OK` | `days_remaining >= 45` and compliant cryptography | `0` |

## Preconditions & Operational Risk Warnings

> **Warning — Mass Authentication Outage Risk:** Replacing an active `Cisco ISE` EAP-TLS server certificate, `Aruba ClearPass` RADIUS certificate, or `PAN-OS` GlobalProtect portal certificate before endpoints trust the issuing CA immediately locks out remote VPN and wired/wireless `802.1X` clients.

1. **Preconditions before certificate replacement:**
   - Verify full intermediate and root CA trust distribution via GPO / MDM (`Intune`, `Jamf`) on corporate endpoints before swapping server certs.
   - Validate Subject Alternative Names (`SAN`), Extended Key Usage (`serverAuth` / `clientAuth`), and private key export permissions.
   - Retain the previous certificate under a dated backup object/alias (for example, `ise-eap-prev-202612`) rather than overwriting or deleting it in place.
2. **Operational risks:**
   - Dropping `SHA-1` or `RSA-1024` certificates without auditing legacy embedded printers/scanners or old OT supplicants can cause silent TLS handshake rejections; stage a dual-SSID or canary node test first.

## Lab Tasks

1. Audit the synthetic multi-vendor certificate inventory in Markdown table format (returns exit code `2` due to `EXPIRED` and `CRITICAL` certs):
   ```sh
   python3.15 labs/cert-expiry-audit/audit_certs.py labs/cert-expiry-audit/sample_certs.json
   ```
2. Audit with JSON output and strict weak-crypto enforcement:
   ```sh
   python3.15 labs/cert-expiry-audit/audit_certs.py labs/cert-expiry-audit/sample_certs.json --format json --fail-on-weak
   ```
3. Run the `unittest` suite checking boundary timestamps, weak cryptography rules, and exit codes:
   ```sh
   python3.15 labs/cert-expiry-audit/test_cert_audit.py -v
   ```

## Expected Output (`Simulated evidence`)

Against `sample_certs.json` at reference UTC `2026-12-17T00:00:00Z`:
- `EXPIRED`: `CERT-ISE-001` (`ise-psn-01.corp.example.test`, `-5.0` days)
- `CRITICAL`: `CERT-PAN-GP-001` (`gp-eu.example.test`, `7.0` days)
- `WEAK_CRYPTO`: `CERT-CPPM-RAD-001` (`sha1WithRSAEncryption`, `RSA-1024`) and `CERT-PAN-LC-001` (`sha1WithRSAEncryption`, `RSA-2048`)
- `WARNING`: `CERT-PAN-MGT-001` (`25.0` days) and `CERT-ISE-002` (`30.0` days)
- `OK`: `CERT-CPPM-HTTPS-001` (`180.0` days) and `CERT-PAN-GP-002` (`210.0` days, `ECDSA-256`)

## Deterministic Rollback Procedure

- **PAN-OS / GlobalProtect & Panorama:** Switch the SSL/TLS Service Profile back to the retained previous certificate object (`<cert-name>-backup`) and issue `commit` (or `load config version <prior-id>`).
- **Cisco ISE:** Rebind the `EAP Authentication` / `Admin` certificate usage flag back to the retained standby certificate entry in `Administration > System > Certificates > System Certificates`.
- **Aruba ClearPass:** Re-assign the preserved prior RADIUS/HTTPS certificate slot via `Administration > Certificates > Certificate Store` and confirm an `802.1X` test client authenticates in Access Tracker.
