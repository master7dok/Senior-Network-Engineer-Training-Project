# F5 BIG-IP AS3 Policy Auditor (`Python 3.11+` Stdlib Only)

Audits synthetic F5 BIG-IP AS3 declarations prior to CI/CD deployment without touching live devices.

## Checks Enforced
1. **Partition Safety (`COMMON_PARTITION_OVERWRITE`):** Blocks declarations targeting `/Common`.
2. **CMP Multi-Core Hygiene (`CMP_GLOBAL_VAR_DEMOTION`):** Detects `$::` global Tcl variables inside `iRule` definitions that pin `vs` traffic onto `tmm0`.
3. **One-Arm Return Symmetry (`ONEARM_MISSING_SNAT`):** Flags `topology: one-arm` Virtual Servers missing SNAT AutoMap/Pool.
4. **RFC 7230 HTTP/1.1 Monitor Integrity (`HTTP11_MONITOR_MISSING_HOST`):** Flags HTTP/1.1 `send` strings lacking `Host:` header.
5. **Pool Monitor & TLS Hygiene:** Detects unmonitored pools, weak ICMP-only monitors, and cleartext HTTP services lacking redirects.

## Usage
```bash
python3 -B labs/f5-as3-policy-auditor/audit_as3.py --format json
python3 -B labs/f5-as3-policy-auditor/test_as3_auditor.py
```

## Exit Codes
- `0`: All checks passed cleanly.
- `1`: Warnings detected (`CLEARTEXT_HTTP_SERVICE`, `WEAK_ICMP_MONITOR`).
- `2`: Critical AS3 deployment defects found.
