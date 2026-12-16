# AI Agent Governance & Repository Rules (`AGENTS.md`)

This repository is maintained collaboratively by two independent AI environments:
- **Cortex / ChatGPT**: Primary technical engineering development, deep architecture, cross-vendor troubleshooting, and practical laboratories.
- **Antigravity / Gemini**: Independent technical review, source verification, localization (`uk` / `pl`), integration testing, and GitHub release management.

## Mandatory Non-Destructive Rules

1. **Preserve Existing Routes, Keys & Progress:**
   - Never rename or remove existing vendor IDs, topic IDs, `ROLE_DECK` indices, or `localStorage` keys (`sne_hub_*`, `sne_academy_v1`).
   - Preserve all 100% offline `file://` compatibility (`<script defer>` sequential loading; zero `fetch()` calls for local data).
2. **CLI & Technical Terminology Preservation:**
   - Never translate CLI commands, configuration stanzas, code blocks (`cliConfigs[].code`), protocol names, or industry acronyms into Ukrainian or Polish.
   - Maintain `cliConfigs[].code` untouched across `en`, `uk`, and `pl` overlays.
3. **Evidence Honesty & Safety:**
   - Never fabricate command outputs, test passes, or certification claims.
   - Clearly label simulated command excerpts (`Simulated evidence`) separately from executed Python/Containerlab outputs.
   - Always include preconditions, operational risk warnings, and deterministic rollback procedures on disruptive configurations.
4. **Git & Copyright Hygiene:**
   - Never commit or push `Cisco Enterprise Network Core Technologies Course/` (~593 MB local HTML mirror), `*.tar` backup archives, licensed VM images, credentials, or temp browser profiles.
   - Never use destructive Git commands (`reset --hard`, `push --force`).
5. **Single Source of Truth Across Docs:**
   - `DEVELOPMENT_PLAN.md`: Authoritative implementation backlog.
   - `AI_HANDOFF.md`: Current session-to-session handoff state.
   - `INVENTORY.md`: Generated statistics (`node inventory.cjs`).
   - `CHANGELOG.md`: Significant historical changes.
   - `TECHNICAL_REVIEW.md` + `technical-verification.json`: Independent review findings and verification statuses.
6. **Mandatory Validation Before Commit/Push:**
   - `node validate.cjs`
   - `node inventory.cjs`
   - `PYTHON=python3.15 node python-test.cjs`
   - `PYTHON=python3.15 node fortinet-test.cjs --report`
   - `node browser-test.cjs` (isolated Chromium `file://` and `http://` suites)
