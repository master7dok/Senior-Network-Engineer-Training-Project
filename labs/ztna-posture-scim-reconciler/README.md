# ZTNA Posture & SCIM Reconciler (`Python 3.11+` Stdlib Only)

Audits Entra ID/Okta SAML group limits, SCIM deprovisioning drift, DC Publisher firewall/DNS reachability, and EDR posture rules offline.

## Checks Enforced
1. **`SAML_GROUP_OVERAGE_TRUNCATION`:** Flags `>150` Entra SAML groups lacking app-scoped group filtering.
2. **`STALE_DISABLED_USER_SESSION`:** Flags active ZTNA sessions tied to disabled/deleted IdP identities.
3. **`PUBLISHER_BACKEND_FW_MISSING` & `PUBLISHER_DNS_UNREACHABLE`:** Separates Green cloud tunnel status from broken DC LAN reachability.
4. **`MISSING_EDR_POSTURE_ON_PROD`:** Warns when production apps omit endpoint EDR posture checks.

## Usage
```bash
python3 -B labs/ztna-posture-scim-reconciler/reconcile_ztna_scim.py --format json
python3 -B labs/ztna-posture-scim-reconciler/test_ztna_scim.py
```
