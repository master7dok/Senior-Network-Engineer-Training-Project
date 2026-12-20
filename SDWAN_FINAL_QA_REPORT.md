# Batch 5D.1 QA2 validation checkpoint

2026-12-20 · feature/batch-5d1-qa · base 2fb67a1 · **INCOMPLETE**

| Inventory | Before | Current |
|---|---:|---:|
| Topics | 1353 | 1353 |
| Registered lesson overlays per language | 1228 | 1228 |
| SD-WAN catalog summaries per language | 0 | 125 |
| Four-stage scenarios | 218 | 258 |
| Architecture assignments | 36 | 44 |
| Migration projects | 9 | 14 |
| Interview panels | 78 | 88 |
| Lab Center entries | 127 | 141 |

All 125 SD-WAN routes and 250 canonical CLI bodies matched the base revision. Topic IDs, storage keys and indices are unchanged. The summaries cover titles and design briefs. The remaining educational fields use English fallback. The quality audit correctly exits 1 with 125 missing UK and 125 missing PL lesson overlays. Its additional categories include one potential inconsistency, one manual review, 555 missing-information findings and 1158 informational warnings.

## Executed locally

- validate.cjs and inventory.cjs completed. The 86 roadmap references resolve. content-quality-audit.test.cjs passed.
- sdwan-tools.test.cjs passed 146/146. sdwan-qa2.test.cjs checked the catalog, EN/UK/PL scenario and project registries, 40 panel references, eight track weeks and 28 local package files.
- wireless-tools, sda-tools, lab-center (33/33), catc-tools, nac-tools, routing-tools and cisco-tools test commands exited 0.
- python-test.cjs with Python 3.15 reported 140 passing test files, including 13 migration readiness cases. fortinet-test.cjs --report exited 0.
- browser-test.cjs passed 20 file:// shards at 390px and 20 HTTP shards at 1440px. Added scenario 258, translated summary rendering, lab downloads, retry, repeated expiry and delayed submission checks. Inactive time was simulated by controlling the clock and dispatching visibility events. A frozen browser processes expiry once it resumes. The subsequent reference label fix was checked by Node validation and Markdown export.
- export-md.cjs --desktop produced the English knowledge base with all 14 topology descriptions. The export scan found no undefined link labels or object placeholders.

## Remaining work

Use the [source matrix](SDWAN_SOURCE_MATRIX.md) and [125-topic review queue](SDWAN_TECHNICAL_REFERENCE.md). Five lessons have targeted technical corrections. No full release audit or live Cisco execution is claimed. Complete and review the 250 overlays including tables, evidence, interview answers and rollback steps. Check every translated array and preserve CLI bytes. Expand shared incident templates, case-specific rubrics and panel answers. Review remaining UI text and technical evidence strings in each language. The [14 packages](SDWAN_LAB_MATRIX.md) are English documentation and topology metadata. No emulation or hardware validation was performed. Repeat all gates after completing the overlays.
