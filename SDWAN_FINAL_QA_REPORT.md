# Batch 5D.1 QA2 validation checkpoint

2026-12-21 · feature/batch-5d1-qa · base 2fb67a1 · **125/125 UK/PL OVERLAYS COMPLETED (RELEASE AUDIT OPEN)**

| Inventory | Before | Current |
|---|---:|---:|
| Topics | 1353 | 1353 |
| Registered lesson overlays per language | 1228 | 1353 |
| Missing i18n gaps (`validate.cjs`) | 250 | 0 |
| SD-WAN catalog summaries per language | 0 | 125 |
| Four-stage scenarios | 218 | 258 |
| Architecture assignments | 36 | 44 |
| Migration projects | 9 | 14 |
| Interview panels | 78 | 88 |
| Lab Center entries | 127 | 141 |

All 125 SD-WAN routes and 250 canonical CLI bodies match the base revision. Topic IDs, storage keys and indices are unchanged. Added 10 subcategory-aligned UK/PL overlay files (`data/i18n/batch5d1-sdwan-*-i18n.js`) registering `sdwan-expert-masterclass`, all 10 subcategories, and all 125 `sdwan5d1-*` topics in both Ukrainian and Polish (250 full overlays) while preserving exact `title` and `designBrief` from `data/i18n/batch5d1-sdwan-summaries.js`, exact array parity (`keyConcepts`, `architectureDetails`, `cliTitles`, `comparisonTable`, `troubleshooting`, `labExercise`, `interviewQA`), and zero `cliConfigs` inside overlays. Resolved the 2 EN overclaim findings in `sdwan5d1-arch-design-50site-mfg` and `sdwan5d1-car-design-defense-rubric`. The quality audit (`content-quality-audit.cjs`) now exits 0 with `confirmedErrors: 0`, `potentialInconsistencies: 0`, `manualReviewRequired: 0`, `missingInformation: 555`, and `informationalWarnings: 1158`.

## Executed locally (2026-12-21)

- `node validate.cjs` and `node inventory.cjs` exited 0 (`topics: 1353`, `gaps: 0`, `missing: 0`, `1353 / 1353` PL/UK overlays).
- `node content-quality-audit.cjs` exited 0 (`confirmedErrors: 0`, `potentialInconsistencies: 0`, `manualReviewRequired: 0`). `node content-quality-audit.test.cjs` passed `25/25`.
- `node sdwan-qa2.test.cjs` passed (registry checks + full 125-topic UK/PL overlay parity, category/10 subcategories, 11 comparison tables, zero `cliConfigs`, zero Cyrillic in PL).
- `node sdwan-tools.test.cjs` passed `146/146`.
- `lab-center.test.cjs` (`33/33`), `sda-tools.test.cjs` (`64/64`), `catc-tools.test.cjs` (`66/66`), `nac-tools.test.cjs`, `routing-tools.test.cjs` (`38/38`), and `cisco-tools.test.cjs` (`15/15`) exited 0.
- `wireless-tools.test.cjs` reported `109/110` (`test 14` failed on CRLF line endings `\r\n` vs `\n    pl: {` in `wireless-tools.js` on this portable Windows copy).
- `PYTHONDONTWRITEBYTECODE=1 PYTHON=python node python-test.cjs` exited 0 (`140` PASS entries across `103` `labs/` test suites, including all `15` `labs/sdwan-*`, `623` unittest assertions, `0` `__pycache__`).
- `fortinet-test.cjs --report` could not run in this non-Git portable copy (`fatal: not a git repository` on `git show 6fac746:index.html`); run on the primary Git host before commit/push.
- `node browser-test.cjs` exited 0 (`20/20` `file://` shards at `390px` and `20/20` `http://` shards at `1440px` = `40/40 passed`), including localized `overview`, `comparisonTable`, `cliTitles`, and unchanged `.cli-pre code` on `sdwan5d1-arch-evolution-vs-mpls` in `uk` and `pl`.
- `node export-md.cjs --desktop` and Git operations were intentionally not executed in this portable workspace session (`No Git operations`, `No changes outside the workspace`).

## Remaining work

Use the [source matrix](SDWAN_SOURCE_MATRIX.md) and [125-topic review queue](SDWAN_TECHNICAL_REFERENCE.md) to complete line-by-line Cisco release-specific claim audits for the remaining 120 `open` rows (5 rows remain `partial`; no live Cisco hardware or emulator execution is claimed). The [14 packages](SDWAN_LAB_MATRIX.md) remain `DOCUMENTATION-ONLY` English topology metadata. Optionally expand shared incident/capstone/panel templates if deeper per-case differentiation is desired. On the primary Git host, run `node fortinet-test.cjs --report`, `node export-md.cjs --desktop`, and commit/push on `feature/batch-5d1-qa`.
