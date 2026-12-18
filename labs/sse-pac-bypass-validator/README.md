# SSE PAC & Split-Tunnel Bypass Validator (`Python 3.11+` Stdlib Only)

Audits Zscaler/Netskope/Cloudflare WARP PAC profiles, ZPA `100.64.0.0/16` handling, DoH canary guards, and Split-Tunnel overlaps offline.

## Checks Enforced
1. **`ZPA_CGNAT_NOT_DIRECT_IN_PAC`:** Ensures `100.64.0.0/16` goes `DIRECT` instead of wrapping into ZIA.
2. **`VPN_HEADEND_MISSING_FROM_BYPASS`:** Ensures legacy VPN gateways remain exempted in Tunnel 2.0/CFW bypass.
3. **`BROWSER_DOH_BYPASS_RISK`:** Validates Chrome/Edge DoH disablement + `use-application-dns.net` `NXDOMAIN`.
4. **`PRIVATE_CIDR_SHADOWED_BY_SPLIT_EXCLUDE`:** Flags `10.0.0.0/8` exclusions swallowing private WARP/ZTNA routes.
5. **`UDP_443_BLOCKED_TLS_FALLBACK` & `OVERLAPPING_ZTNA_WILDCARD_SEGMENT`:** Warns on DTLS degradation and segment precedence collisions.

## Usage
```bash
python3 -B labs/sse-pac-bypass-validator/validate_pac_sse.py --format json
python3 -B labs/sse-pac-bypass-validator/test_pac_sse.py
```
