# DDI Split-Horizon & SOA Consistency Checker (`Python 3.11+` Stdlib Only)

Audits enterprise DDI cutovers across Infoblox NIOS / BlueCat Integrity / AD DNS boundaries offline.

## Checks Enforced
1. **AD `_msdcs` Delegation (`MISSING_INTERNAL_MSDCS_DELEGATION`):** Prevents Windows login outages during DNS VIP migrations.
2. **External Split-Horizon Leakage (`EXTERNAL_RFC1918_LEAK`, `EXTERNAL_INTERNAL_NAMESPACE_LEAK`):** Blocks RFC 1918 or `_msdcs`/`.internal` leaks into External views.
3. **RFC 1982 SOA Serial Parity (`SOA_MEMBER_DRIFT`, `SOA_HALF_SPACE_UNDEFINED`):** Safely validates wraparound SOA serial equality across members.
4. **API Paging Completeness (`TRUNCATED_API_PAGING_RESULTS`):** Detects unfinished WAPI `_paging` / `next_page_id` reconciliation runs.

## Usage
```bash
python3 -B labs/ddi-split-dns-consistency/check_split_dns.py --format json
python3 -B labs/ddi-split-dns-consistency/test_split_dns.py
```
