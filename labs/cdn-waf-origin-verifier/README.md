# CDN & WAF Origin Verifier (`Python 3.11+` Stdlib Only)

Audits Cloudflare and Akamai Edge configurations for TLS downgrade loops, unprotected origins, Terraform ruleset wipes, and Cache Key fragmentation offline.

## Checks Enforced
1. **`CLOUDFLARE_FLEXIBLE_301_LOOP`:** Prevents `Flexible` mode HTTP/80 loops behind HTTPS origins.
2. **`UNPROTECTED_ORIGIN_WAF_BYPASS`:** Enforces origin firewall lock-down or mTLS Authenticated Origin Pulls.
3. **`NON_HTTP_PROXIED_DROP` & `TERRAFORM_RULESET_WIPE_RISK`:** Protects SSH/SFTP/VPN records and catches unimported brownfield WAF rules.
4. **`AKAMAI_CACHE_KEY_FRAGMENTATION` & `AKAMAI_NO_ORIGIN_SHIELD`:** Flags `utm_*`/`fbclid` cache fragmentation and missing Origin Shield.

## Usage
```bash
python3 -B labs/cdn-waf-origin-verifier/verify_cdn_origin.py --format json
python3 -B labs/cdn-waf-origin-verifier/test_cdn_origin.py
```
