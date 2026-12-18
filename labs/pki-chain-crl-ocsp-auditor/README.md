# Enterprise PKI Chain, CRL `NextUpdate` & 47-Day Auditor (`Python 3.11+` Stdlib Only)

Audits X.509 chains, SAN/EKU compliance, RADIUS validity boundaries, and proportional expiry thresholds offline.

## Checks Enforced
1. **`MISSING_INTERMEDIATE_SUBCA`:** Detects leaf-only server bundles causing OpenSSL/Python/iOS `code 21`.
2. **`CRL_EXPIRED` / `CIRCULAR_HTTPS_CDP_AIA_URL`:** Catches expired Offline Root `NextUpdate` timestamps and `https://` loops.
3. **`APPLE_397_DAY_RADIUS_VIOLATION` & `UNSAFE_PROXY_SUBCA_CONSTRAINTS`:** Enforces `<=397d` macOS/iOS RADIUS limits and `CA:TRUE, pathlen:0` on proxy Sub-CAs.
4. **Proportional 47-Day Alerting (`CERT_LIFETIME_BELOW_33_PCT`):** Uses `<33%`/`<15%` remaining validity so 47-day certificates never false-alarm at issuance.

## Usage
```bash
python3 -B labs/pki-chain-crl-ocsp-auditor/audit_pki_chain.py --format json
python3 -B labs/pki-chain-crl-ocsp-auditor/test_pki_chain.py
```
