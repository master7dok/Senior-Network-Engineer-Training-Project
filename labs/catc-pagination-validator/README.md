# Inventory Pagination and Partial Response Validator (`labs/catc-pagination-validator`)

Stdlib-only **Python 3.11+** auditor checking Catalyst Center paginated API capture bundles (`pages[]` + `/count`) for silent truncation (`< /count`), off-by-one `offset=0` bugs, `limit > 500` violations, overlapping page UUID duplicates, and incomplete device fields.

> **Offline Simulation Only:** Audits captured API page sequences cleanly without network hardware calls.

## Usage
```bash
python3 -B validate_catc_pagination.py --input sample_input.json
python3 -B -m unittest test_catc_pagination_validator.py
```
