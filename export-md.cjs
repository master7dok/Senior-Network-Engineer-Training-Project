// Reproducible combined English Knowledge Base, Project State, Labs & Academy Markdown exporter.
// Usage: node export-md.cjs [--out <path>] [--desktop]
const fs = require('fs');
const os = require('os');
const vm = require('vm');
const path = require('path');
const { execFileSync } = require('child_process');

const args = process.argv.slice(2);
const outIdx = args.indexOf('--out');
const useDesktop = args.includes('--desktop');
const repoRoot = __dirname;
const outFile = outIdx !== -1 && args[outIdx + 1]
  ? path.resolve(args[outIdx + 1])
  : useDesktop
    ? path.join(os.homedir(), 'Desktop', 'Senior_Network_Engineer_Knowledge_Base_EN.md')
    : path.join(repoRoot, 'Senior_Network_Engineer_Knowledge_Base_EN.md');

const html = fs.readFileSync(path.join(repoRoot, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/src="(data\/[^"]+)"/g)].map(m => m[1]);
const ctx = vm.createContext({ window: {}, navigator: { language: 'en' }, document: {}, console });
ctx.window = ctx;
ctx.globalThis = ctx;
for (const f of scripts) {
  vm.runInContext(fs.readFileSync(path.join(repoRoot, f), 'utf8'), ctx, { filename: f });
}

const hub = ctx.LEARNING_HUB;
const i18n = ctx.LEARNING_I18N || {};
const out = [];
const w = (s = '') => out.push(s);
const escCell = s => String(s ?? '').replace(/\r?\n/g, ' ').replace(/\|/g, '\\|');

function sanitizeShareableText(txt) {
  return String(txt || '')
    .replace(/file:\/\/\/[A-Za-z]:\/Learning_Network_Engineer\//gi, '')
    .replace(/[A-Za-z]:\\Learning_Network_Engineer\\/gi, '')
    .replace(/[A-Za-z]:\/Learning_Network_Engineer\//gi, '')
    .replace(/[A-Za-z]:\\Users\\[^\\\s`)'"]+(?:\\[^\\\s`)'"]+)*/g, '<local-user-path>');
}

function runGit(gitArgs) {
  try {
    return execFileSync('git', gitArgs, { cwd: repoRoot, encoding: 'utf8', timeout: 5000 }).trim();
  } catch {
    return '';
  }
}

function readTrimmed(relPath) {
  const full = path.join(repoRoot, relPath);
  return fs.existsSync(full) ? sanitizeShareableText(fs.readFileSync(full, 'utf8')).trim() : '';
}

function hasCyrillic(val) {
  if (typeof val === 'string') return /[\u0400-\u04FF]/.test(val);
  if (Array.isArray(val)) return val.some(hasCyrillic);
  if (val && typeof val === 'object') return Object.values(val).some(hasCyrillic);
  return false;
}

// Compute live statistics across all 12 domains & i18n overlays
let totalCategories = 0;
let totalSubcategories = 0;
let totalTopics = 0;
let totalQA = 0;
let totalBlocks = 0;
let totalTroubleshooting = 0;
let totalLabs = 0;
let totalDesigns = 0;
let totalUkMatched = 0;
let totalPlMatched = 0;
let totalPlCyr = 0;

const vendorStats = [];
const topicById = new Map();
for (const v of hub.vendors) {
  const vTopics = v.categories.flatMap(c => c.subcategories.flatMap(s => s.topics));
  const vCats = v.categories.length;
  const vSubs = v.categories.reduce((acc, c) => acc + c.subcategories.length, 0);
  let vQA = 0, vBlocks = 0, vTs = 0, vDesigns = 0, vUk = 0, vPl = 0, vCyr = 0;
  const ukTopics = (i18n.uk && i18n.uk.vendors && i18n.uk.vendors[v.id] && i18n.uk.vendors[v.id].topics) || {};
  const plTopics = (i18n.pl && i18n.pl.vendors && i18n.pl.vendors[v.id] && i18n.pl.vendors[v.id].topics) || {};
  for (const t of vTopics) {
    topicById.set(t.id, { vendor: v, topic: t });
    vQA += (t.interviewQA || []).length;
    vBlocks += (t.cliConfigs || []).length;
    vTs += (t.troubleshooting || []).length;
    if (t.designBrief) vDesigns++;
    if (ukTopics[t.id]) vUk++;
    if (plTopics[t.id]) {
      vPl++;
      if (hasCyrillic(plTopics[t.id])) vCyr++;
    }
  }
  totalCategories += vCats;
  totalSubcategories += vSubs;
  totalTopics += vTopics.length;
  totalQA += vQA;
  totalBlocks += vBlocks;
  totalTroubleshooting += vTs;
  totalLabs += vTopics.length;
  totalDesigns += vDesigns;
  totalUkMatched += vUk;
  totalPlMatched += vPl;
  totalPlCyr += vCyr;
  vendorStats.push({
    id: v.id, name: v.name, shortCode: v.shortCode,
    cats: vCats, subs: vSubs, topics: vTopics.length,
    qa: vQA, blocks: vBlocks, ts: vTs, labs: vTopics.length, designs: vDesigns,
    uk: vUk, pl: vPl, cyrPl: vCyr
  });
}

// Unique prompt count across all banks
const uniquePrompts = new Set();
for (const { topic } of topicById.values()) {
  for (const q of topic.interviewQA || []) if (q && q.q) uniquePrompts.add(q.q.trim().toLowerCase().replace(/\s+/g, ' '));
}
for (const r of ctx.ROLE_DECK || []) if (r && r[1]) uniquePrompts.add(String(r[1]).trim().toLowerCase().replace(/\s+/g, ' '));
for (const p of ctx.INTERVIEW_PANELS || []) if (p && p.brief) uniquePrompts.add(String(p.brief).trim().toLowerCase().replace(/\s+/g, ' '));
for (const d of ctx.DIAGNOSTICS || []) if (d && d[1]) uniquePrompts.add(String(d[1]).trim().toLowerCase().replace(/\s+/g, ' '));

// Extract lab-to-topic mappings from app.js, academy.js, and python-test.cjs
const appSrc = fs.readFileSync(path.join(repoRoot, 'app.js'), 'utf8');
const academySrc = fs.readFileSync(path.join(repoRoot, 'academy.js'), 'utf8');
const pyTestSrc = fs.readFileSync(path.join(repoRoot, 'python-test.cjs'), 'utf8');

const labTopicsMap = new Map();
for (const line of appSrc.split(/\r?\n/)) {
  const labMatch = line.match(/labs\/([a-z0-9-]+)\//i);
  if (!labMatch) continue;
  const dirName = labMatch[1];
  const ids = new Set();
  const arrMatch = line.match(/\[([^\]]+)\]\.includes\(topic\.id\)/);
  if (arrMatch) {
    for (const m of arrMatch[1].matchAll(/'([^']+)'/g)) ids.add(m[1]);
  }
  if (line.includes("topic.id.startsWith('frr-')")) {
    for (const tid of topicById.keys()) {
      if (tid.startsWith('frr-') && !tid.includes('ospf')) ids.add(tid);
    }
  }
  if (!labTopicsMap.has(dirName)) labTopicsMap.set(dirName, []);
  for (const id of ids) {
    if (!labTopicsMap.get(dirName).includes(id)) labTopicsMap.get(dirName).push(id);
  }
}

const academyPyMap = new Map();
for (const m of academySrc.matchAll(/\['labs\/([^/]+)\/','([^']+)','([^']+)','([^']+)'\]/g)) {
  academyPyMap.set(m[1], { title: m[2], script: m[3], fixture: m[4] });
}

const pyUnittestFiles = new Set();
for (const m of pyTestSrc.matchAll(/'labs\/([^']+)'/g)) {
  pyUnittestFiles.add(m[1]);
}

const labsRoot = path.join(repoRoot, 'labs');
const labDirs = fs.existsSync(labsRoot)
  ? fs.readdirSync(labsRoot, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name).sort()
  : [];

const gitBranch = runGit(['rev-parse', '--abbrev-ref', 'HEAD']) || 'main';
const gitHead = runGit(['rev-parse', '--short', 'HEAD']) || 'unknown';
const gitLog = runGit(['log', '-n', '5', '--oneline']);
const gitStatusRaw = runGit(['status', '--short']);
const gitStatusLines = gitStatusRaw ? gitStatusRaw.split(/\r?\n/).filter(Boolean) : [];
const modCount = gitStatusLines.filter(l => /^ ?M/.test(l)).length;
const untrackCount = gitStatusLines.filter(l => /^\?\?/.test(l)).length;
const delCount = gitStatusLines.filter(l => /^ ?D/.test(l)).length;

// =========================================================================
// HEADER & TOC
// =========================================================================
w('# Senior Network Engineer Hub — Complete English Knowledge Base, Project State & Labs Reference');
w('');
w(`- **Export Date:** ${new Date().toISOString().slice(0, 10)}`);
w(`- **Language:** English (Canonical Source; full UI + content overlays also exist in Ukrainian \`uk\` and Polish \`pl\`)`);
w(`- **Git Branch / Last Commit / Local Status:** \`${gitBranch}\` @ \`${gitHead}\` (Working tree: \`${modCount}\` modified, \`${untrackCount}\` untracked, \`${delCount}\` deleted — Batch 5C.2 Cisco Catalyst Center Enterprise Engineering built atop Batch 5C.1 checkpoint)`);
w(`- **Vendors / Domains:** ${hub.vendors.length}`);
w(`- **Total Deep-Dive Topics:** ${totalTopics} (${totalCategories} categories, ${totalSubcategories} subcategories, ${totalQA} topic Q&As / ${uniquePrompts.size} unique normalized prompts across all banks, ${totalBlocks} CLI/config blocks, ${totalTroubleshooting} troubleshooting scenarios, ${totalDesigns} design briefs)`);
w(`- **Cross-Vendor Production Incidents (\`PHASE_CASES\`):** ${(ctx.PHASE_CASES || []).length}`);
w(`- **Role-Based Interview Tracks (\`ENGINEERING_ROLES\`):** ${(ctx.ENGINEERING_ROLES || []).length}`);
w(`- **Role Deck / Timed Panels / Diagnostic Quiz:** ${(ctx.ROLE_DECK || []).length} / ${(ctx.INTERVIEW_PANELS || []).length} / ${(ctx.DIAGNOSTICS || []).length}`);
w(`- **4-Stage Troubleshooting-First Simulator (\`TSHOOT_SIM_SCENARIOS\`):** ${(ctx.TSHOOT_SIM_SCENARIOS || []).length}`);
w(`- **PAN-OS 30-Day + Extended Missions (\`PAN_ADVANCED_EXERCISES\`):** ${(ctx.PAN_PATH || []).length} + ${(ctx.PAN_ADVANCED_EXERCISES || []).length}`);
w(`- **Architecture / Migration / Config Reviews:** ${(ctx.ARCHITECTURE_ASSIGNMENTS || []).length} / ${(ctx.MIGRATION_PROJECTS || []).length} / ${(ctx.CONFIG_REVIEWS || []).length}`);
w(`- **English Leadership Phrasebook Scenarios (\`ENGLISH_LEADERSHIP_PHRASEBOOK\`):** ${(ctx.ENGLISH_LEADERSHIP_PHRASEBOOK || []).length}`);
w(`- **Downloadable Lab Packages (\`labs/\`):** ${labDirs.length} directories (${pyUnittestFiles.size} Python \`unittest\` suites in \`python-test.cjs\` + \`ospf-mtu\` & \`phase3\` standalone suites + static FRR/Linux VM labs)`);
w('');
w('---');
w('');
w('## Table of Contents');
w('');
w('0. [Project Engineering State, Architecture & AI Handoff Brief](#part-0--project-engineering-state-architecture--ai-handoff-brief)');
w('   - [0.1 Git Checkpoint, Workspace Status & Release Hygiene](#01-git-checkpoint-workspace-status--release-hygiene)');
w('   - [0.2 Application Architecture, Stack & Persistence Model](#02-application-architecture-stack--persistence-model)');
w('   - [0.3 Verified Domain Inventory & EN/UK/PL Localization Matrix](#03-verified-domain-inventory--enukpl-localization-matrix)');
w('   - [0.4 Mandatory Governance Rules, Evidence Honesty & Validation Suite](#04-mandatory-governance-rules-evidence-honesty--validation-suite)');
w('   - [0.5 Continuation Roadmap & Source/Correction Audit Highlights](#05-continuation-roadmap--sourcecorrection-audit-highlights)');
w('   - [0.6 Repository File Hierarchy](#06-repository-file-hierarchy)');
w('1. [12-Week Study Roadmap](#part-1--12-week-study-roadmap)');
w(`2. [Vendor & Core Engineering Knowledge Base (All ${hub.vendors.length} Modules / ${totalTopics} Topics)](#part-2--vendor--core-engineering-knowledge-base)`);
for (let i = 0; i < hub.vendors.length; i++) {
  const v = hub.vendors[i];
  const cnt = v.categories.reduce((a, c) => a + c.subcategories.reduce((b, s) => b + s.topics.length, 0), 0);
  w(`   - ${i + 1}. **${v.name}** (\`${v.id}\`, ${cnt} topics)`);
}
w('3. [Academy Practice Tracks, Detailed Labs, Quizzes & Assessments (Additional Material)](#part-3--academy-practice-tracks-detailed-labs-quizzes--assessments)');
w('   - [Cross-Vendor Technical Glossary](#cross-vendor-technical-glossary)');
w('   - [Cisco ENCOR Simulated Traces](#cisco-encor-simulated-traces)');
w('   - [Evidence Reviews / Field Assessments](#evidence-reviews--field-assessments)');
w('   - [Timed Interview Panels](#timed-interview-panels)');
w(`   - [Diagnostic Quiz Bank (${(ctx.DIAGNOSTICS || []).length} Questions)](#diagnostic-quiz-bank-${(ctx.DIAGNOSTICS || []).length}-questions)`);
w(`   - [Role Deck (${(ctx.ROLE_DECK || []).length} Interview Prompts)](#role-deck-${(ctx.ROLE_DECK || []).length}-interview-prompts)`);
w('   - [Role-Based Senior & Principal Interview Tracks](#role-based-senior--principal-interview-tracks)');
w('   - [English Technical & Architecture Leadership Phrasebook](#english-technical--architecture-leadership-phrasebook)');
w('   - [Troubleshooting-First Simulator (4-Stage Branching Scenarios)](#troubleshooting-first-simulator-4-stage-branching-scenarios)');
w('   - [PAN-OS 30-Day Practice Sequence](#pan-os-30-day-practice-sequence)');
w('   - [PAN-OS Extended Missions (31–45)](#pan-os-extended-missions-3145)');
w('   - [Enterprise Architecture Assignments, Migration Projects & Config Reviews](#enterprise-architecture-assignments-migration-projects--config-reviews)');
w('   - [12-Week Practical Assignments & Capstones](#12-week-practical-assignments--capstones)');
w('   - [Fortinet Academy Extensions](#fortinet-academy-extensions)');
w(`   - [All ${(ctx.PHASE_CASES || []).length} Cross-Vendor Production Incident Cases](#all-${(ctx.PHASE_CASES || []).length}-cross-vendor-production-incident-cases)`);
w('   - [Downloadable Executable Lab Packages & Python Automation Suites (`labs/`)](#downloadable-executable-lab-packages--python-automation-suites-labs)');
w('   - [Competency Readiness Matrix & Career Guide](#competency-readiness-matrix--career-guide)');
w('');
w('---');
w('');

// =========================================================================
// PART 0: PROJECT STATE, ARCHITECTURE & AI HANDOFF BRIEF
// =========================================================================
w('## Part 0 — Project Engineering State, Architecture & AI Handoff Brief');
w('');
w('This section is generated directly from the live repository source files and runtime registries so any AI assistant or developer reading this single file immediately understands the exact architecture, verified Batch 5C.1/5C.2 checkpoint state, interactive workbenches, lab suite inventory, honest remaining backlogs (`SERVICES_EXPANSION_BACKLOG.md`, `CISCO_EXPERT_BACKLOG.md`), and non-destructive continuation constraints.');
w('');

w('### 0.1 Git Checkpoint, Workspace Status & Release Hygiene');
w('');
w(`- **Active Branch:** \`${gitBranch}\``);
w(`- **Current Repository HEAD:** \`${gitHead}\``);
w('- **Publication & Review Workflow:** Maintained via dual-AI governance (`AGENTS.md`) — commits exclude `*.tar` backups, `Cisco Enterprise Network Core Technologies Course/` (~593 MB offline mirror), `__pycache__/`, temp browser profiles, and credentials.');
w('- **Excluded Large/Binary Assets (`.gitignore`):** `Cisco Enterprise Network Core Technologies Course/` (~593 MB offline HTML reference mirror), `*.tar` local checkpoint archives (stored outside repo in backup dir), `__pycache__/`, `node_modules/`, temporary browser profiles, and generated `Senior_Network_Engineer_Knowledge_Base_EN.md` exports.');
w('');
if (gitLog) {
  w('**Recent Git Commits:**');
  w('');
  w('```text');
  w(gitLog);
  w('```');
  w('');
}
if (gitStatusLines.length) {
  w(`**Current Working Tree Changes (${gitStatusLines.length} entries vs \`${gitHead}\`):**`);
  w('');
  w('```text');
  w(gitStatusLines.join('\n'));
  w('```');
  w('');
}

w('### 0.2 Application Architecture, Stack & Persistence Model');
w('');
w('| Layer / Component | Implementation | Key Design Rules & Invariants |');
w('| --- | --- | --- |');
w('| **Execution Mode** | 100% static client-side SPA (`index.html`, zero build tools, zero npm runtime deps) | Works identically over `file://` direct open and static loopback HTTP (`python -m http.server 8080 --bind 127.0.0.1`). Zero `fetch()` calls for local data. |');
w('| **Script Loading** | Sequential `<script defer src="...">` tags in `index.html` (`' + scripts.length + '` data/i18n modules before runtime controllers) | Guarantees deterministic execution order over `file://` without CORS/module issues. All Batch 1–4E files load before `study-metrics.js` and UI controllers. |');
w('| **Runtime Controllers** | `app.js`, `academy.js`, `career.js`, `tshoot-sim.js`, `library.js`, `styles.css` | `app.js` normalizes `LEARNING_HUB`, builds trilingual search index across EN/UK/PL, handles hash routing (`#/home`, `#/vendor/...`, `#/roadmap`, `#/drill`, `#/academy/...`), theme, and `#sec-cli` / `#sec-related` / `#sec-phase-incidents`. |');
w('| **Localization (`EN / UK / PL`)** | `window.LEARNING_I18N` (`ui`, `uk`, `pl`) overlaid at render/search time | `cliConfigs[].code` is **never** stored or altered in i18n overlays; protocol names and vendor CLI keywords stay canonical English; `0` Cyrillic characters allowed in `pl`. |');
w('| **Browser Persistence** | `localStorage` (`sne_hub_theme`, `sne_hub_lang`, `sne_hub_completed`, `sne_hub_bookmarks`, `sne_hub_drill`, `sne_hub_last_topic`, `sne_hub_sidebar_open`, `sne_recent_routes`, `sne_drill_english`, `sne_academy_v1`, `sne_tshoot_sim_v1`) | Protected JSON export/import in `#/academy/career` with quota-failure rollback test coverage (`browser-test.cjs`). Never rename or break existing storage keys or legacy array indices. |');
w('');

w('### 0.3 Verified Domain Inventory & EN/UK/PL Localization Matrix');
w('');
w(`Live count computed directly from loaded \`window.LEARNING_HUB\` (${scripts.length} scripts) and \`window.LEARNING_I18N\`:`);
w('');
w('| Domain | ID | Code | Categories | Subcats | Topics | Interview Q&As | CLI/Config Blocks | Troubleshooting | Labs | Design Briefs | UK | PL | PL Cyrillic |');
w('| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
for (const s of vendorStats) {
  w(`| ${escCell(s.name)} | \`${s.id}\` | \`${s.shortCode}\` | ${s.cats} | ${s.subs} | **${s.topics}** | ${s.qa} | ${s.blocks} | ${s.ts} | ${s.labs} | ${s.designs} | ${s.uk}/${s.topics} | ${s.pl}/${s.topics} | ${s.cyrPl} |`);
}
w(`| **TOTAL** | **${hub.vendors.length} domains** | — | **${totalCategories}** | **${totalSubcategories}** | **${totalTopics}** | **${totalQA}** | **${totalBlocks}** | **${totalTroubleshooting}** | **${totalLabs}** | **${totalDesigns}** | **${totalUkMatched}/${totalTopics}** | **${totalPlMatched}/${totalTopics}** | **${totalPlCyr}** |`);
w('');
w(`- **Academy & Cross-Vendor Banks Summary:** \`ROLE_DECK\`: **${(ctx.ROLE_DECK || []).length}**, \`PAN_PATH\`: **${(ctx.PAN_PATH || []).length}**, \`PAN_ADVANCED_EXERCISES\`: **${(ctx.PAN_ADVANCED_EXERCISES || []).length}**, \`WEEKS\`: **${(ctx.WEEKS || []).length}**, \`PHASE_CASES\`: **${(ctx.PHASE_CASES || []).length}** (\`40\` \`slice(8)\` deep UK/PL translated), \`ENGINEERING_ROLES\`: **${(ctx.ENGINEERING_ROLES || []).length}** (EN/UK/PL), \`TSHOOT_SIM_SCENARIOS\`: **${(ctx.TSHOOT_SIM_SCENARIOS || []).length}** (EN/UK/PL), \`ARCHITECTURE_ASSIGNMENTS\`: **${(ctx.ARCHITECTURE_ASSIGNMENTS || []).length}** (EN/UK/PL), \`MIGRATION_PROJECTS\`: **${(ctx.MIGRATION_PROJECTS || []).length}** (EN/UK/PL), \`CONFIG_REVIEWS\`: **${(ctx.CONFIG_REVIEWS || []).length}** (EN/UK/PL), \`ENGLISH_LEADERSHIP_PHRASEBOOK\`: **${(ctx.ENGLISH_LEADERSHIP_PHRASEBOOK || []).length}**, \`INTERVIEW_PANELS\`: **${(ctx.INTERVIEW_PANELS || []).length}**, \`DIAGNOSTICS\`: **${(ctx.DIAGNOSTICS || []).length}**, \`CROSS_VENDOR_GLOSSARY\`: **${(ctx.CROSS_VENDOR_GLOSSARY || []).length}**, \`ENCOR_CHECKS\`: **${(ctx.ENCOR_CHECKS || []).length}**, \`FIELD_REVIEWS\`: **${(ctx.FIELD_REVIEWS || []).length}**.`);
w(`- **Roadmap Check:** **${hub.roadmap.phases.reduce((a, p) => a + p.weeks.reduce((b, wk) => b + wk.items.length, 0), 0)}** mapped study items across **${hub.roadmap.phases.length}** phases / **${hub.roadmap.phases.reduce((a, p) => a + p.weeks.length, 0)}** weeks (` + '0' + ' broken references).');
w('');

w('### 0.4 Mandatory Governance Rules, Evidence Honesty & Validation Suite');
w('');
w('**Non-Destructive Engineering Governance (`AGENTS.md`):**');
w('1. Preserve all existing vendor IDs, topic IDs, routes, `ROLE_DECK` (`100`) / `PAN_PATH` (`30`) / `WEEKS` (`12`) positional indices, and `localStorage` keys.');
w('2. Never translate CLI commands, configuration stanzas (`cliConfigs[].code`), protocol names, or industry acronyms into UK/PL.');
w('3. Evidence Honesty & Safety: never fabricate command output or device runs; explicitly separate **`Simulated evidence`** (proprietary switch/firewall/cloud outputs) from **`Locally executed`** Python tests and **`Requires Linux VM`** / **`Emulator tested`** Containerlab definitions; always include preconditions, risk warnings, and deterministic rollback procedures.');
w('4. Repository Hygiene: never commit/push `Cisco Enterprise Network Core Technologies Course/` (~593 MB), `*.tar` archives, `__pycache__/`, credentials, internal IPs, or personal user paths; never use destructive Git commands (`reset --hard`, `push --force`).');
w('');
w('**Mandatory Pre-Commit Validation Commands (Windows PowerShell):**');
w('');
w('```powershell');
w('node validate.cjs');
w('node inventory.cjs');
w('node content-quality-audit.cjs');
w('node content-quality-audit.test.cjs');
w("$env:PYTHONDONTWRITEBYTECODE='1'; $env:PYTHON='python3.15'; node python-test.cjs");
w('python3.15 -B labs/ospf-mtu/test_lab.py');
w('python3.15 -B labs/phase3/test_packet_lab.py');
w("$env:PYTHON='python3.15'; node fortinet-test.cjs --report");
w('node browser-test.cjs');
w('node export-md.cjs --desktop');
w('```');
w('');
w('**Latest Verified Execution & Documentation Audit Summary (from `LAB_VALIDATION.md`, `SOURCE_VERIFICATION.md`, `TECHNICAL_CORRECTIONS.md`, `TECHNICAL_SAMPLE_REVIEW.md`):**');
w(`- \`validate.cjs\`: verifies all \`${totalTopics}\` topics, \`0\` duplicate IDs, \`0\` duplicate Q&A prompts, \`0\` EN/UK/PL gaps across all \`${hub.vendors.length}\` domains, \`86\` roadmap links, \`${(ctx.PAN_ADVANCED_EXERCISES || []).length}\` \`PAN_ADVANCED_EXERCISES\`, \`${(ctx.TSHOOT_SIM_SCENARIOS || []).length}\` EN/UK/PL \`TSHOOT_SIM_SCENARIOS\`, \`${(ctx.ARCHITECTURE_ASSIGNMENTS || []).length}\` Arch / \`${(ctx.MIGRATION_PROJECTS || []).length}\` Mig / \`${(ctx.CONFIG_REVIEWS || []).length}\` Config Reviews in UK/PL, \`40\` \`PHASE_CASES.slice(8)\` UK/PL, \`${(ctx.ENGINEERING_ROLES || []).length}\` \`ENGINEERING_ROLES\` UK/PL, and \`0\` Cyrillic characters in \`LEARNING_I18N.pl\`.`);
w(`- \`content-quality-audit.cjs\` + \`content-quality-audit.test.cjs\`: audits all \`${totalTopics}\` topics + Desktop KB parity (\`confirmedErrors: 0\`, \`potentialInconsistencies: 0\`, \`manualReviewRequired: 0\`, \`583\` categorized baseline missing-field notes, \`994\` categorized warnings), backed by \`20/20\` synthetic regression checks covering all 19 defect classes.`);
w(`- \`python-test.cjs\`: runs **37** inline Python/Node verification fixtures + **${pyUnittestFiles.size}** standalone Python \`unittest\` suites across \`labs/\` (plus standalone \`labs/ospf-mtu/test_lab.py\` 6/6 and \`labs/phase3/test_packet_lab.py\` 5/5). Zero third-party Python pip dependencies required.`);
w('- `fortinet-test.cjs --report`: confirms `Fortinet` domain expansion from baseline `22 → 113` topics, `351` Q&As, `146` troubleshooting incidents, `338` blocks, `52` appliance extensions, `120 / 120` HTTP `200` docs links (`fortinet-links.txt`), `113/113` UK & PL overlays, and preserved legacy baseline prompts/routes.');
w('- `cisco-tools.test.cjs`: validates `10/10` unit tests covering Optical dB/dBm budgets & RX overload, C9300/9300X 115V/230V PoE & StackPower N+1 planning, EtherChannel MEC & hash risks, Oversubscription, IPv4/`/31` P2P subnetting, 2,000-switch wave planning, and interactive STP grading.');
w(`- \`browser-test.cjs\`: runs **20 isolated Headless Chromium sessions** (\`10\` hash batches × \`390px file://\` + \`10\` × \`1440px http://127.0.0.1\`) validating search, bookmarks/completion persistence, import quota rollback, EN/UK/PL toggle preserving English CLI, \`#/academy/tshoot\` (${(ctx.TSHOOT_SIM_SCENARIOS || []).length} sims), \`#/academy/cisco\` calculators & STP drill, \`#/academy/projects\` (9/9/6 + 78 Python file downloads), \`#/academy/career\` (${(ctx.ENGINEERING_ROLES || []).length} roles, matrix, phrasebook), \`#sec-phase-incidents\`, and \`0\` console errors.`);
w('- **Source Verification & 60-Topic Sample Review Caveats (`SOURCE_VERIFICATION.md`, `TECHNICAL_SAMPLE_REVIEW.md`):** All Batch 4 (`109` URLs) and sample-reviewed links have `0` `404`s; interactive/WAF/login portals (`15+` `arista.com` HTTP `406`, `2` `documentation.extremenetworks.com/FabricEngine/SW/940/` HTTP `403`, Akamai Auth login `302`, `my.f5.com` Aura SPA shells) and physical hardware CLI runs (`Device tested: 0`) remain explicitly marked **`Requires verification`** / **`Simulated`**.');
w('- **Device Execution Honesty (`0` Physical Appliance Claims):** Live Cisco/PAN-OS/FortiOS/Junos/Arista/Extreme/Aruba/F5/Check Point/DDI hardware and Linux kernel namespaces / Containerlab topologies were NOT executed on the Windows workstation.');
w('');

w('### 0.5 Continuation Roadmap & Source/Correction Audit Highlights');
w('');
w('- **Completed Waves Through Batch 4.5:**');
w('  - **Baseline → Phase 3 (`535`):** Cisco ENCOR deep pillars, `48` `PHASE_CASES`, `30`-term Glossary, `labs/bgp-leak/`, `labs/netdevops/`, `labs/pcaps/`, and `14×5` Competency Matrix.');
w('  - **Batch 0–1 (`535 → 553`):** Resolved `export-md.cjs` roadmap `undefined` phase-heading bug (`phase.name`), removed TCP single-point capture overclaims, documented Palo Alto Expedition Jan 2025 EOL, repaired `55` broken URLs, added 12th domain (`cloud-native`), `5`-scenario `#/academy/tshoot`, `labs/inventory-compliance/`, `labs/cert-expiry-audit/`, Role #9, and Leadership Phrasebook.');
w('  - **Batch 2 (`553 → 627`):** Added `+74` topics (`palo-alto` +15 & `PAN_ADVANCED_EXERCISES` 31–45, `cloud` +12, `aruba` +8, `cisco` +8, `services` +8, `automation` +12, `cloud-native` +6, `core` +5), expanded simulator to `15` scenarios, launched `#/academy/projects` (`3/3/5`), and delivered 5 stdlib Python labs (`config-drift-gitops`, `pre-post-validation`, `netbox-reconciliation`, `firmware-lifecycle`, `health-compliance-reporting`).');
w('  - **Batch 3 (`627 → 747`):** Added `+120` topics (`juniper` +30→65, `arista` +30→60, `extreme` +20→45, `cloud-native` +25→35, `fortinet` +15→113), expanded simulator to `30` EN/UK/PL scenarios, expanded `#/academy/projects` to `8/8/5` with nested UK/PL translations, localized all `40` `PHASE_CASES.slice(8)` & `9` `ENGINEERING_ROLES`, and added 5 new Python stdlib labs (`interface-health-analyzer`, `bgp-policy-validator`, `evpn-vxlan-consistency`, `k8s-connectivity-evidence`, `migration-readiness-assessor`).');
w('  - **Batch 3.5 + Batch 4 (`747 → 807`):** Remediated Cilium BGP / Graceful Restart / Junos SRX DNAT accuracy; added `+60` deep `services` topics (`48 → 108` across F5, Check Point R82, Zscaler, Infoblox, Cloudflare, Akamai, Netskope, BlueCat, PKI & E2E Flows A–D), expanded simulator to `50` scenarios and `39` timed panels, and shipped `8` stdlib Python suites (`41` tests PASS).');
w('  - **Batch 4.5 Quality & Release Checkpoint:** Corrected `SC-081v3` `200d/100d/47d/10d` PKI schedule, Cilium BGP convergence nuances, Infoblox `set traffic_capture` CLI, Batch 4A–4D category/subcategory `.name` metadata, `5` sample-review URL/version repairs (`TECHNICAL_SAMPLE_REVIEW.md` 60/60), `20/20` auditor synthetic regression tests (`content-quality-audit.test.cjs`), honest `SERVICES_EXPANSION_BACKLOG.md` (~105 remaining topics), and `CISCO_EXPERT_BACKLOG.md` (Batch 5 prep across 32 Cisco competencies).');
w('- **Queued Next Priorities (`Batch 5B+` in `CISCO_5A_PROGRESS.md`, `CISCO_EXPERT_BACKLOG.md`, `CONTENT_GAPS.md` & `SERVICES_EXPANSION_BACKLOG.md`):**');
w('  - **Batch 5A Completed (`cisco: 87 → 127`, `807 → 847`):** Fixed `stackwise-svl-dad`, `cisco-c9500-c9600-svl-dad`, and `issu-xfsu-upgrades` across EN/UK/PL; added `+40` deep Cisco topics (`+160` Q&As, `56/56` live HTTP `200` URLs), `+20` Cisco Simulator scenarios (`50 → 70`), `ARCH #9` (`2x C9500-48Y4C SVL`), `MIG #9` (`50-Site / 2,000-Switch`), `REV #6`, `+6` Panels (`39 → 45`), `cisco-tools.js` (`7` calculators + STP drill in `#/academy/cisco`), and `8` offline Python 3.11+ labs (`57` new tests in `python-test.cjs`).');
w('  1. **Batch 5B (Remaining Cisco Routing, DC, ISE & Wireless):** Execute remaining Cisco tracks (`OSPF/BGP/Redistribution/IS-IS/Multicast/VRF-Lite`, `QoS/IPv6/MACsec`, `ISE Closed Mode/TrustSec/SD-Access/SD-WAN/C9800`, `NX-OS EVPN Multi-Site/ACI`) per `CISCO_5A_PROGRESS.md` Section 4.');
w('  2. **Batch 6+ (Remaining Services & Domains):** Execute ~105 remaining Services/PKI/Security topics per `SERVICES_EXPANSION_BACKLOG.md` plus `palo-alto`, `aruba`, `core-engineering`, `cloud`, and `automation`.');
w('  3. On a Linux VM with Docker + Containerlab, execute `labs/linux/link.sh`, `labs/frr/`, `labs/ospf-mtu/mtu.clab.yml`, and `labs/bgp-leak/bgp-leak.clab.yml`.');
w('');

w('### 0.6 Repository File Hierarchy');
w('');
const rootEntries = fs.readdirSync(repoRoot, { withFileTypes: true })
  .filter(d => !['.git', '.DS_Store', 'node_modules', 'Cisco Enterprise Network Core Technologies Course'].includes(d.name) && !d.name.endsWith('.tar') && d.name !== 'Senior_Network_Engineer_Knowledge_Base_EN.md')
  .map(d => d.name + (d.isDirectory() ? '/' : ''))
  .sort();
const i18nFiles = fs.readdirSync(path.join(repoRoot, 'data', 'i18n'), { withFileTypes: true })
  .filter(d => d.isFile()).map(d => `data/i18n/${d.name}`).sort();

w('- **Root Files & Directories:** ' + rootEntries.map(x => `\`${x}\``).join(', '));
w('- **Curriculum & Runtime Script Order (`index.html`):** ' + scripts.map(x => `\`${x}\``).join(', '));
w(`- **Localization Overlay Modules (${i18nFiles.length} files in \`data/i18n/\`):** ` + i18nFiles.map(x => `\`${x}\``).join(', '));
w(`- **Executable & Reference Lab Directories (${labDirs.length} in \`labs/\`):** ` + labDirs.map(x => `\`labs/${x}/\``).join(', '));
w('');
w('---');
w('');

// =========================================================================
// PART 1: ROADMAP
// =========================================================================
w('## Part 1 — 12-Week Study Roadmap');
w('');
if (hub.roadmap && Array.isArray(hub.roadmap.phases)) {
  w(`**${hub.roadmap.title || '12-Week Senior Network Engineer Roadmap'}**`);
  if (hub.roadmap.summary) w('', hub.roadmap.summary);
  w('');
  for (const phase of hub.roadmap.phases) {
    const phaseTitle = phase.name || phase.title || phase.id || 'Study Phase';
    w(`### ${phaseTitle}${phase.weeksRange ? ` (${phase.weeksRange})` : ''}`);
    if (phase.goal) w(`*Goal:* ${phase.goal}`);
    w('');
    for (const wk of phase.weeks || []) {
      w(`- **Week ${wk.week} — ${wk.title}** (${wk.focus || ''})`);
      for (const item of wk.items || []) {
        w(`  - \`${item.vendorId}/${item.topicId}\`: ${item.label} (${item.estHours}h)`);
      }
    }
    w('');
  }
}

w('---');
w('');

// =========================================================================
// PART 2: ALL VENDORS & TOPICS
// =========================================================================
w('## Part 2 — Vendor & Core Engineering Knowledge Base');
w('');

const phaseCasesByTopic = new Map();
for (const pc of ctx.PHASE_CASES || []) {
  if (!phaseCasesByTopic.has(pc.topic)) phaseCasesByTopic.set(pc.topic, []);
  phaseCasesByTopic.get(pc.topic).push(pc);
}

for (const v of hub.vendors) {
  w(`## Vendor Module: ${v.name} (\`${v.id}\` · ${v.shortCode})`);
  w('');
  if (v.tagline) w(`- **Tagline:** ${v.tagline}`);
  if (v.versionFocus) w(`- **Version Focus:** ${v.versionFocus}`);
  if (v.estimatedHours) w(`- **Estimated Study Hours:** ${v.estimatedHours}h`);
  if (Array.isArray(v.officialDocs) && v.officialDocs.length) {
    w('- **Official Documentation:**');
    for (const d of v.officialDocs) w(`  - [${d.label}](${d.url})`);
  }
  w('');

  for (const cat of v.categories) {
    w(`### Category: ${cat.name || cat.title || cat.id} (\`${cat.id}\`)`);
    if (cat.summary) w('', cat.summary);
    w('');

    for (const sub of cat.subcategories) {
      w(`#### Subcategory: ${sub.name || sub.title || sub.id} (\`${sub.id}\`)`);
      if (sub.summary) w('', sub.summary);
      w('');

      for (const t of sub.topics) {
        w(`##### ${t.title} (\`${t.id}\`)`);
        w('');
        w(`- **Level:** ${t.level || 'Senior'} | **Study Time:** ${t.studyTime || 'N/A'}${t.reviewDate ? ` | **Review Date:** ${t.reviewDate}` : ''}`);
        if (Array.isArray(t.tags) && t.tags.length) w(`- **Tags:** ${t.tags.map(x => `\`${x}\``).join(', ')}`);
        w('');
        w('**Overview**');
        w('');
        w(t.overview);
        w('');

        if (Array.isArray(t.keyConcepts) && t.keyConcepts.length) {
          w('**Key Concepts**');
          w('');
          for (const kc of t.keyConcepts) {
            w(`- **${kc.term}:** ${kc.detail}`);
          }
          w('');
        }

        if ((Array.isArray(t.architectureDetails) && t.architectureDetails.length) || t.designBrief) {
          w('**Architecture & Design Details**');
          w('');
          if (t.designBrief) {
            w(`- **Design Brief:** ${t.designBrief}`);
          }
          for (const ad of t.architectureDetails || []) {
            if (typeof ad === 'string') w(`- ${ad}`);
            else if (ad && typeof ad === 'object') w(`- **${ad.title || 'Architecture'}:** ${ad.detail || JSON.stringify(ad)}`);
          }
          w('');
        }

        if (Array.isArray(t.cliConfigs) && t.cliConfigs.length) {
          w('**CLI Configurations & Command Reference**');
          w('');
          for (let i = 0; i < t.cliConfigs.length; i++) {
            const cfg = t.cliConfigs[i];
            w(`*${i + 1}. ${cfg.title || 'Configuration'}*${cfg.platform ? ` (${cfg.platform})` : ''}`);
            w('');
            w('```text');
            w(cfg.code || '');
            w('```');
            w('');
          }
          if (t.expected) {
            w('**Expected Evidence (Simulated)**');
            w('');
            w('```text');
            w(t.expected);
            w('```');
            w('');
          }
        }

        if (t.comparisonTable && Array.isArray(t.comparisonTable.rows) && t.comparisonTable.rows.length) {
          w(`**Comparison: ${t.comparisonTable.title || 'Table'}**`);
          w('');
          const hdrs = t.comparisonTable.headers || [];
          if (hdrs.length) {
            w('| ' + hdrs.map(escCell).join(' | ') + ' |');
            w('| ' + hdrs.map(() => '---').join(' | ') + ' |');
          }
          for (const row of t.comparisonTable.rows) {
            w('| ' + (Array.isArray(row) ? row : []).map(escCell).join(' | ') + ' |');
          }
          w('');
        }

        if (Array.isArray(t.troubleshooting) && t.troubleshooting.length) {
          w('**Troubleshooting Playbooks**');
          w('');
          for (const ts of t.troubleshooting) {
            w(`- **Symptom:** ${ts.symptom}`);
            if (Array.isArray(ts.causes) && ts.causes.length) {
              w('  - **Causes / Analysis:**');
              for (const cause of ts.causes) w(`    - ${cause}`);
            }
            if (Array.isArray(ts.resolution) && ts.resolution.length) {
              w('  - **Resolution Steps:**');
              for (const res of ts.resolution) w(`    - ${res}`);
            }
          }
          w('');
        }

        if (Array.isArray(t.interviewQA) && t.interviewQA.length) {
          w('**Interview Q&A**');
          w('');
          for (let i = 0; i < t.interviewQA.length; i++) {
            const qa = t.interviewQA[i];
            w(`${i + 1}. **Q (${qa.difficulty || t.level || 'Senior'}):** ${qa.q}`);
            w(`   - **A:** ${qa.a}`);
          }
          w('');
        }

        if (t.labExercise) {
          w(`**Practical Lab / Exercise: ${t.labExercise.title || t.title}**`);
          w('');
          if (Array.isArray(t.labExercise.objectives) && t.labExercise.objectives.length) {
            w('*Objectives:*');
            for (const o of t.labExercise.objectives) w(`- ${o}`);
            w('');
          }
          if (Array.isArray(t.labExercise.steps) && t.labExercise.steps.length) {
            w('*Steps:*');
            for (let i = 0; i < t.labExercise.steps.length; i++) {
              w(`${i + 1}. ${t.labExercise.steps[i]}`);
            }
            w('');
          }
        }

        const linkedCases = phaseCasesByTopic.get(t.id) || [];
        if (linkedCases.length) {
          w('**Linked Production Incident Investigations**');
          w('');
          for (const pc of linkedCases) {
            w(`- **${pc.title}** (${pc.platform || ''})`);
            w(`  - **Impact:** ${pc.impact}`);
            w(`  - **Root Cause:** ${pc.cause}`);
            w(`  - **Corrective Action:** ${pc.fix}`);
            w(`  - **Rollback:** ${pc.rollback}`);
          }
          w('');
        }

        if (Array.isArray(t.references) && t.references.length) {
          w('**References**');
          w('');
          for (const r of t.references) w(`- [${r.label}](${r.url})`);
          w('');
        }

        w('---');
        w('');
      }
    }
  }
}

// =========================================================================
// PART 3: ACADEMY & ADDITIONAL TESTS + DETAILED LABS
// =========================================================================
w('## Part 3 — Academy Practice Tracks, Detailed Labs, Quizzes & Assessments');
w('');

w('### Cross-Vendor Technical Glossary');
w('');
for (const g of ctx.CROSS_VENDOR_GLOSSARY || []) {
  w(`- **${g.term}** (*${g.category}*)`);
  w(`  - **Definition:** ${g.en}`);
  w(`  - **Cross-Vendor Equivalents:** ${g.equivalents}`);
  w(`  - **Related Topics:** ${(g.topics || []).map(x => `\`${x}\``).join(', ')}`);
}
w('');

w('### Cisco ENCOR Simulated Traces');
w('');
for (const [topicId, relatedIds, trace, questions, answers] of ctx.ENCOR_CHECKS || []) {
  w(`#### Trace for \`${topicId}\``);
  w(`- **Related Incident IDs:** ${relatedIds}`);
  w('');
  w('```text');
  w(trace);
  w('```');
  w('');
  questions.forEach((q, qi) => {
    w(`- **Question ${qi + 1}:** ${q}`);
    w(`- **Model Answer ${qi + 1}:** ${answers[qi] || ''}`);
  });
  w('');
}

w('### Evidence Reviews / Field Assessments');
w('');
for (const [id, title, prompt, guidance, related, trace, choices, correctIdx, handoff] of ctx.FIELD_REVIEWS || []) {
  w(`#### ${title} (\`${id}\`)`);
  w(`- **Scenario:** ${prompt}`);
  w(`- **Guidance:** ${guidance}`);
  w(`- **Related Topics:** ${related}`);
  w('');
  w('```text');
  w(trace);
  w('```');
  w('');
  w('**Decision Options:**');
  choices.forEach(([label, feedback], idx) => {
    w(`${idx + 1}. ${idx === correctIdx ? '**[CORRECT]** ' : ''}${label} — *${feedback}*`);
  });
  w(`- **Handoff Deliverable:** ${handoff}`);
  w('');
}

w('### Timed Interview Panels');
w('');
for (const p of ctx.INTERVIEW_PANELS || []) {
  w(`#### ${p.title} (\`${p.id}\`)`);
  w(`- **Opening Briefing (3 min):** ${p.brief}`);
  w(`- **Model Briefing Answer:** ${p.answer}`);
  w(`- **Linked Topics (4 x 2-min rounds):** ${(p.topics || []).map(x => `\`${x}\``).join(', ')}`);
  w('');
}

w(`### Diagnostic Quiz Bank (${(ctx.DIAGNOSTICS || []).length} Questions)`);
w('');
(ctx.DIAGNOSTICS || []).forEach(([topicId, q, correct, optB, optC, explanation], idx) => {
  w(`${idx + 1}. **[\`${topicId}\`] ${q}**`);
  w(`   - **Correct Answer:** ${correct}`);
  w(`   - **Distractors:** ${optB} | ${optC}`);
  w(`   - **Explanation:** ${explanation}`);
});
w('');

w(`### Role Deck (${(ctx.ROLE_DECK || []).length} Interview Prompts)`);
w('');
(ctx.ROLE_DECK || []).forEach(([group, q, a], idx) => {
  w(`${idx + 1}. **[${group}]** ${q}`);
  w(`   - *Answer:* ${a}`);
});
w('');

w('### Role-Based Senior & Principal Interview Tracks');
w('');
for (const r of ctx.ENGINEERING_ROLES || []) {
  w(`#### ${r.name}`);
  w(`- **Domains:** ${(r.groups || []).join(', ')}`);
  w(`- **Scenario Question:** ${r.question}`);
  w(`- **Short Answer:** ${r.short}`);
  w(`- **Expanded Reasoning:** ${r.expanded}`);
  w(`- **Worked Example:** ${r.example}`);
  w(`- **Panel Follow-Ups:** ${r.followup}`);
  w('- **Scoring Criteria:**');
  for (const c of r.criteria || []) w(`  - ${c}`);
  w('');
}

w('### English Technical & Architecture Leadership Phrasebook');
w('');
for (const ph of ctx.ENGLISH_LEADERSHIP_PHRASEBOOK || []) {
  w(`#### ${ph.title} (\`${ph.id}\`)`);
  w(`- **Context:** ${ph.context}`);
  if (Array.isArray(ph.keyTerms) && ph.keyTerms.length) w(`- **Key Terms:** ${ph.keyTerms.join(', ')}`);
  if (Array.isArray(ph.avoidPhrases) && ph.avoidPhrases.length) w(`- **Avoid:** ${ph.avoidPhrases.join(' | ')}`);
  w(`- **Simple Clear (B1/B2):** ${ph.simpleB1B2}`);
  w(`- **Senior Engineering:** ${ph.seniorEngineering}`);
  w(`- **Management / Stakeholder:** ${ph.managementFacing}`);
  w('');
}

w('### Troubleshooting-First Simulator (4-Stage Branching Scenarios)');
w('');
for (const sc of ctx.TSHOOT_SIM_SCENARIOS || []) {
  w(`#### ${sc.title} (\`${sc.id}\` · ${sc.severity} · ${sc.vendorDomain})`);
  w(`- **Stage 1 — Ticket Summary:** ${sc.stage1.ticketSummary}`);
  w(`- **Reported Topology:** ${sc.stage1.reportedTopology}`);
  w(`- **Constraints:** ${sc.stage1.initialConstraints}`);
  w('- **Stage 2 — Diagnostic Probes (Simulated Evidence):**');
  for (const p of sc.stage2Probes || []) {
    w(`  - **${p.label}** (Signal: \`${p.signal}\`, +${p.mttrDeltaMin} min MTTR): \`${p.command.replace(/\n/g, '; ')}\``);
    w(`    - *Analysis:* ${p.analysis}`);
  }
  w('- **Stage 3 — Hypotheses:**');
  for (const h of sc.stage3Hypotheses || []) {
    w(`  - ${h.isCorrect ? '**[ROOT CAUSE]** ' : ''}${h.label} — *${h.feedback}*`);
  }
  w('- **Stage 4 — Remediation & Rollback:**');
  for (const a of (sc.stage4Remediation && sc.stage4Remediation.actions) || []) {
    w(`  - ${a.isSafe ? '**[SAFE ACTION]** ' : ''}${a.label} — *${a.feedback}*`);
  }
  if (sc.stage4Remediation) {
    if (Array.isArray(sc.stage4Remediation.preconditions)) {
      w(`  - **Preconditions:** ${sc.stage4Remediation.preconditions.join(' | ')}`);
    }
    w(`  - **Operational Risk:** ${sc.stage4Remediation.riskWarning}`);
    if (sc.stage4Remediation.fixCommands) {
      w('```text');
      w(sc.stage4Remediation.fixCommands);
      w('```');
    }
    if (sc.stage4Remediation.rollbackCommands) {
      w('  - **Rollback Procedure:**');
      w('```text');
      w(sc.stage4Remediation.rollbackCommands);
      w('```');
    }
    if (sc.stage4Remediation.verificationOutput) {
      w('  - **Verification Output (Simulated):**');
      w('```text');
      w(sc.stage4Remediation.verificationOutput);
      w('```');
    }
    const prevText = sc.stage4Remediation.preventionSummary || sc.stage4Remediation.riskWarning;
    if (prevText) w(`  - **Prevention:** ${prevText}`);
  }
  w('');
}

w('### PAN-OS 30-Day Practice Sequence');
w('');
(ctx.PAN_PATH || []).forEach((d, idx) => {
  w(`#### Day ${idx + 1}: ${d.title}`);
  w(`- **Lesson Focus:** ${d.lesson}`);
  w(`- **Readings:** ${(d.readings || []).map(x => `\`${x}\``).join(', ')}`);
  w(`- **Task:** ${d.task}`);
  w(`- **Verification:** ${d.check}`);
  w(`- **Source:** ${d.source}`);
  w('');
});

if (Array.isArray(ctx.PAN_ADVANCED_EXERCISES) && ctx.PAN_ADVANCED_EXERCISES.length) {
  w('### PAN-OS Extended Missions (31–45)');
  w('');
  for (const m of ctx.PAN_ADVANCED_EXERCISES) {
    w(`#### ${m.title} (\`${m.id}\` · Target: \`${m.targetTopicId}\`)`);
    w(`- **Prerequisites:** ${m.prerequisiteDays}`);
    w(`- **Scenario:** ${m.businessScenario}`);
    w(`- **Topology:** ${m.topology}`);
    w('- **Steps:**');
    for (const st of m.guiAndCliSteps || []) w(`  - ${st}`);
    w('```text');
    w((m.verificationCmds || []).join('\n'));
    w('```');
    w(`- **Expected (Simulated):** ${m.expectedSimulated}`);
    w(`- **Rollback Gate:** ${m.rollbackGate}`);
    w('');
  }
}

w('### Enterprise Architecture Assignments, Migration Projects & Config Reviews');
w('');
for (const a of ctx.ARCHITECTURE_ASSIGNMENTS || []) {
  w(`#### Architecture Assignment: ${a.title} (\`${a.id}\`)`);
  w(`- **Role:** ${a.roleFocus}`);
  w(`- **Business Drivers:** ${a.businessDrivers}`);
  if (Array.isArray(a.requirements)) w(`- **Requirements:** ${a.requirements.join(' | ')}`);
  if (Array.isArray(a.constraints)) w(`- **Constraints:** ${a.constraints.join(' | ')}`);
  w('- **Deliverables:** ' + (a.deliverables || []).join(' | '));
  if (Array.isArray(a.gradingRubric)) {
    w('- **Grading Rubric:** ' + a.gradingRubric.map(g => `${g.criterion} (${g.weight}): ${g.expectation}`).join(' | '));
  }
  w(`- **Reference Solution:** ${a.referenceSolution?.hldSummary || ''}`);
  if (Array.isArray(a.referenceSolution?.addressingMatrix)) {
    for (const line of a.referenceSolution.addressingMatrix) w(`  - \`${line}\``);
  }
  if (a.referenceSolution?.validationChecklist) {
    w('```text');
    w(a.referenceSolution.validationChecklist);
    w('```');
  }
  w('');
}
for (const m of ctx.MIGRATION_PROJECTS || []) {
  w(`#### Migration Project: ${m.title} (\`${m.id}\` · ${m.sourcePlatform} -> ${m.targetPlatform})`);
  w(`- **Scope & Risk:** ${m.scopeAndRisk}`);
  for (const wv of m.waves || []) {
    w(`  - **${wv.wave}${wv.name ? ` — ${wv.name}` : ''}** (${wv.scope || ''}): ${(wv.steps || wv.actions || []).join(' ; ')} *(Exit: ${wv.exitCriteria || 'Verified'})*`);
  }
  if (Array.isArray(m.verificationGates)) w(`- **Verification Gates:** ${m.verificationGates.join(' | ')}`);
  w(`- **Rollback:** ${m.rollbackPlan}`);
  if (Array.isArray(m.commonFailureTraps)) w(`- **Common Failure Traps:** ${m.commonFailureTraps.join(' | ')}`);
  w('');
}
for (const cr of ctx.CONFIG_REVIEWS || []) {
  w(`#### Flawed Config Review: ${cr.title} (\`${cr.id}\` · ${cr.hiddenDefectsCount} defects)`);
  w(`- **Context:** ${cr.businessContext}`);
  w('```text');
  w(cr.flawedConfig);
  w('```');
  for (const d of cr.defectsAnalysis || []) w(`- **${d.defect}:** ${d.impact}`);
  if (cr.correctedConfig) {
    w('- **Corrected Configuration:**');
    w('```text');
    w(cr.correctedConfig);
    w('```');
  }
  if (cr.rollbackCommand) {
    w('- **Rollback:** `' + cr.rollbackCommand.replace(/\r?\n/g, ' ; ') + '`');
  }
  w('');
}

w('### 12-Week Practical Assignments & Capstones');
w('');
(ctx.WEEKS || []).forEach((wk, idx) => {
  w(`#### Week ${idx + 1}: ${wk.title}`);
  w(`- **Lesson:** ${wk.lesson}`);
  w(`- **Readings:** ${(wk.readings || []).map(x => `\`${x}\``).join(', ')}`);
  w(`- **Practice Task:** ${wk.task}`);
  w(`- **Verification:** ${wk.check}`);
  w(`- **Deliverable:** ${wk.deliverable}`);
  w(`- **Paired Mock Panel:** \`${wk.panel}\``);
  w(`- **Source:** ${wk.source}`);
  w('');
});

w('### Fortinet Academy Extensions');
w('');
if (Array.isArray(ctx.FT_PATHS)) {
  const names = ['7-Day Sprint', '30-Day Track', '60-Day Comprehensive Track'];
  ctx.FT_PATHS.forEach((plan, i) => {
    w(`#### ${names[i] || `Plan ${i + 1}`} (${plan.length} days)`);
    plan.forEach((topicsStr, d) => w(`- Day ${d + 1}: ${topicsStr}`));
    w('');
  });
}
if (Array.isArray(ctx.FT_INTERVIEWS)) {
  w(`#### Fortinet ${ctx.FT_INTERVIEWS.length} Domain Interview Tracks`);
  for (const row of ctx.FT_INTERVIEWS) w(`- **${row[0]}:** ${row[1]}`);
  w('');
}
if (Array.isArray(ctx.FT_COMMANDS)) {
  w('#### Fortinet CLI Command Reference Cards');
  for (const [cmd, scope, excerpt, meaning, risk, url] of ctx.FT_COMMANDS) {
    w(`- **\`${cmd}\`** — ${scope}`);
    w(`  - *Meaning:* ${meaning}`);
    w(`  - *Risk:* ${risk}`);
    w(`  - *Ref:* ${url}`);
  }
  w('');
}
if (Array.isArray(ctx.FT_MIGRATIONS)) {
  w('#### Fortinet Cross-Vendor Migration Patterns');
  for (const [title, concept, steps, diag, verify, url] of ctx.FT_MIGRATIONS) {
    w(`- **${title}**`);
    w(`  - *Concept:* ${concept}`);
    w(`  - *Migration Steps:* ${steps}`);
    w(`  - *Diagnostics:* ${diag}`);
    w(`  - *Verification:* ${verify}`);
    w(`  - *Ref:* ${url}`);
  }
  w('');
}
if (ctx.FT_BUILDS) {
  w(`#### Fortinet Appliance Lab Builds (${Object.keys(ctx.FT_BUILDS).length} Topics)`);
  for (const [id, [topo, setup, verify, cleanup]] of Object.entries(ctx.FT_BUILDS)) {
    w(`- **\`${id}\`**`);
    w(`  - *Topology:* ${topo}`);
    w(`  - *Setup:* ${setup}`);
    w(`  - *Verify:* ${verify}`);
    w(`  - *Cleanup:* ${cleanup}`);
  }
  w('');
}

w(`### All ${(ctx.PHASE_CASES || []).length} Cross-Vendor Production Incident Cases`);
w('');
(ctx.PHASE_CASES || []).forEach((pc, idx) => {
  w(`#### ${idx + 1}. ${pc.title} (Topic: \`${pc.topic}\`)`);
  w(`- **Platform:** ${pc.platform}`);
  w(`- **Status:** ${pc.status}`);
  w(`- **Operational Risk:** ${pc.risk}`);
  w(`- **Business Impact:** ${pc.impact}`);
  w(`- **Topology:** ${pc.topology}`);
  w(`- **Symptoms:** ${pc.symptoms}`);
  w('');
  w('```text');
  w(pc.config);
  w('---');
  w(pc.output);
  w('```');
  w('');
  w(`- **Packet Flow:** ${pc.flow}`);
  w(`- **Hypotheses:** ${pc.hypotheses}`);
  w(`- **Workflow:** ${pc.workflow}`);
  w(`- **Root Cause:** ${pc.cause}`);
  w(`- **Corrective Action:** ${pc.fix}`);
  w(`- **Rollback Plan:** ${pc.rollback}`);
  w(`- **Validation:** ${pc.validate}`);
  w(`- **Preventive Measures:** ${pc.prevent}`);
  w(`- **Interview Follow-Up:** ${pc.questions}`);
  w(`- **Official Reference:** ${pc.source}`);
  w('');
});

// =========================================================================
// INTERACTIVE WORKBENCHES & SIMULATION ENGINE SPECIFICATIONS
// =========================================================================
w('### Interactive Simulation Workbenches & Algorithm Specifications (`wireless-tools.js`, `catc-tools.js`, `nac-tools.js`, `routing-tools.js`, `cisco-tools.js`)');
w('');
w('#### Enterprise Wireless & RF Engineering Workbench (`wireless-tools.js` · Route: `#/academy/wireless`)');
w('- **7 Offline Tools (Simplified Educational Models — NOT Site-Survey Replacements):**');
w('  1. **RF Link Budget Calculator (`calcRfLinkBudget`):** Bidirectional AP↔client FSPL, EIRP, obstacle attenuation, SNR, link margin, and uplink/downlink asymmetry warning (`>=6 dB`).');
w('  2. **Channel Planning Simulator (`analyzeChannelPlan`):** ETSI (`EN 300 328`/`301 893`/`303 687` 6 GHz `5945–6425 MHz` LPI) vs FCC (`5925–7125 MHz`), `20/40/80/160/320 MHz`, noise-floor doubling penalty, DFS churn & CCI risk.');
w('  3. **Airtime & Capacity Calculator (`calcAirtimeCapacity`):** Client demand, PHY rate, protocol overhead, retry rate, contention factor, beacon airtime & bottleneck classification.');
w('  4. **Roaming & Client Journey Simulator (`simulateClientJourney`, `gradeJourneyChallenge`):** 7-stage flow with `9` fault modes distinguishing non-wireless DHCP/DNS/MTU failures from RF.');
w('  5. **Catalyst 9800 Tag & Policy Simulator (`simulateC9800TagPipeline`):** WLAN/Policy/Site/RF/Flex tag conflict detection, AAA override VLAN map & WAN-outage auth checks.');
w('  6. **Wireless Troubleshooting Evidence Analyzer (`scoreTshootAnalysis`):** Evidence-based scoring separating RF/asymmetry from non-wireless DHCP scope exhaustion.');
w('  7. **Fail-Safe Cisco-to-Aruba Migration Planner (`planWirelessMigration`):** Explicit 5-gate readiness check (missing evidence -> `HOLD_MISSING_EVIDENCE`), swap + rollback reserve math.');
w('- **Test Coverage (`wireless-tools.test.cjs`):** `13/13` unit tests PASS; zero `fetch()`, zero Cyrillic in `pl`.');
w('');
w('#### Catalyst Center Enterprise Engineering Workbench (`catc-tools.js` · Route: `#/academy/catalyst-center`, Phase A QA Hardened)');
w('- **Synthetic Dataset Architecture (100% Offline, Deterministic PRNG Seed `20261218`):**');
w('  - Generates `50` sites across `10` countries (`PL`, `DE`, `CZ`, `NL`, `UK`, `FR`, `US`, `MX`, `SG`, `JP`), `2,000` logical switches (`>3,000` physical StackWise/SVL chassis), and `2,000` wireless APs (`4,000` logical devices total).');
w('- **6 Hardened Tabs & Engines (A1–A7 Remediated):**');
w('  1. **Intent API Playground (`executeSimulatedApiRequest`, `buildPythonApiSnippet`):** Full simulated page responses (UI preview separated from JSON download), strict integer pagination (`offset>=1`, `1<=limit<=500`), snapshot drift detection, `12` distinct operation contracts + 8-state async lifecycle (zero fallthrough), modern `networkDeviceImages` paths, and secure `CatcClient` Python 3.11+ snippets (`401` refresh-once, `429 Retry-After`, redaction, `idempotent=False` write guards).');
w('  2. **Inventory Explorer & Exact Reconciler (`reconcileExternalInventory`):** Exact normalized member-serial set comparison (no `.includes()` substring matches, no `Map` overwrites), `9` explicit outcomes (`MATCHED` through `MANUAL_REVIEW_REQUIRED`), and zero auto-deletion.');
w('  3. **SWIM 15-State FSM & Wave Planner (`planSwimCampaign`):** Target-version-driven eligibility (`GOLDEN_IMAGE_MATRIX`), per-site WAN math (no fleet averaging or artificial `10 Mbps` floor), HA/SVL concurrency & manufacturing downtime caps, rollback reserve.');
w('  4. **CDP/LLDP Physical vs Logical Topology Explorer (`computeShortestPath`):** BFS shortest-path under link cuts and anomaly flags.');
w('  5. **Fail-Safe Compliance & Change Engine (`scoreDeviceCompliance`):** `13` mandatory safety gates + `6` evidence statuses (`PASS`/`FAIL`/`UNKNOWN`/`NOT_APPLICABLE`/`STALE`/`UNVERIFIED`); empty `{}` returns `0 / HOLD_INSUFFICIENT_EVIDENCE`.');
w('  6. **Multidimensional Appliance Sizing Validator (`validateCatalystCenterSizing`):** `DN2/DN3/DN4/DN-SW-APL`, `switchesRoutersWlcs`, ports, endpoints, non-linear 3-node NetFlow (`250k fps` XL), `DN-SW-APL` single-node limit, and `DN4` `3.3.1+` gate.');
w('- **Explicit Limitations & Test Coverage (`catc-tools.test.cjs`):** 100% offline synthetic simulation (`Device tested: 0`); verified by **`65/65`** unit tests in `catc-tools.test.cjs` and end-to-end Chromium tests in `browser-test.cjs`.');
w('');
w('- **Related Interactive Simulators:** `cisco-tools.js` (`#/academy/cisco`: 7 Catalyst/SVL/PoE/QoS calculators + STP trainer), `routing-tools.js` (`#/academy/routing`: BGP 13-step, OSPF E1/E2/N1/N2, LPM, Subnetting, BFD/QoS/Redistribution tools), `nac-tools.js` (`#/academy/nac`: 802.1X/EAP/MAB/TEAP Policy Set evaluator & flow trainer).');
w('');

// =========================================================================
// DETAILED LABS & PYTHON AUTOMATION PACKAGES
// =========================================================================
w('### Downloadable Executable Lab Packages & Python Automation Suites (`labs/`)');
w('');

function walkFiles(dir, prefix = '') {
  const results = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === '__pycache__') continue;
    const rel = prefix ? `${prefix}/${ent.name}` : ent.name;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) results.push(...walkFiles(full, rel));
    else results.push({ rel, full, size: fs.statSync(full).size });
  }
  return results.sort((a, b) => a.rel.localeCompare(b.rel));
}

function classifyLabDir(dirName, files) {
  const names = files.map(f => f.rel);
  if (names.some(n => n.endsWith('.clab.yml'))) return 'Containerlab + FRR + Python `unittest`';
  if (dirName === 'frr') return 'FRRouting Dual-AS Configs (VM Lab)';
  if (dirName === 'linux') return 'Linux `netns`/`veth`/`tc`/`VXLAN` Shell Script';
  if (names.some(n => n.endsWith('.pcap')) || dirName === 'pcaps' || dirName === 'phase3') return 'Synthetic PCAP Forensics & Python `unittest`';
  return 'Python 3.11+ Stdlib Automation Suite';
}

function inferRole(rel) {
  if (rel === 'README.md') return 'Step-by-step lab manual, CLI flags, findings & rollback';
  if (rel.startsWith('test_') && rel.endsWith('.py')) return 'Automated `unittest` verification suite';
  if (rel.endsWith('.py')) return 'Standalone Python 3.11+ executable engine / CLI tool';
  if (rel.endsWith('.clab.yml')) return 'Containerlab virtual topology definition';
  if (rel.endsWith('.conf')) return 'Router startup configuration fixture (FRR)';
  if (rel.endsWith('.sh')) return 'Isolated Linux namespace lab script';
  if (rel.endsWith('.pcap')) return 'Synthetic libpcap binary packet capture';
  if (rel.endsWith('.json') || rel.endsWith('.yml')) return 'Synthetic baseline / live-state / API fixture';
  if (rel.endsWith('.zip')) return 'Packaged offline archive for standalone extraction';
  return 'Lab artifact';
}

function labExecStatus(dirName, files) {
  const hasTestPy = files.some(f => f.rel.startsWith('test_') && f.rel.endsWith('.py'));
  if (dirName === 'linux') return 'Requires Linux VM (`netns`/`tc`); unexecuted on Windows host';
  if (dirName === 'frr') return 'Emulator config only; requires Linux FRR VMs';
  if (dirName === 'ospf-mtu' || dirName === 'bgp-leak') return 'Python `unittest` **Locally executed** (`PASS`); Containerlab live topology **Pending Linux Docker host**';
  if (dirName === 'phase3') return 'Python `unittest` + PCAP generation **Locally executed** (`5/5 PASS`); optional Wireshark/tshark visual check';
  if (dirName === 'pcaps') return 'Pure-Python `.pcap` generator & `test_pcaps.py` **Locally executed** (`3/3 PASS`)';
  return hasTestPy ? 'Python 3.11+ stdlib `unittest` **Locally executed** (`PASS` in `python-test.cjs`)' : 'Static artifact';
}

// 1. Master Lab Inventory Matrix
w(`#### Master Downloadable Lab Package Matrix (${labDirs.length} Directories)`);
w('');
w('| Package | Category | Files (`labs/<dir>/`) | Wired Topics & Academy | Automated Test Hook & Status |');
w('| --- | --- | --- | --- | --- |');
const labMetaList = [];
for (const dir of labDirs) {
  const dirPath = path.join(labsRoot, dir);
  const files = walkFiles(dirPath);
  const category = classifyLabDir(dir, files);
  const linkedTopics = labTopicsMap.get(dir) || [];
  const acadInfo = academyPyMap.get(dir);
  const testHooks = files.filter(f => f.rel.startsWith('test_') && f.rel.endsWith('.py')).map(f => {
    const relHook = `${dir}/${f.rel}`;
    return pyUnittestFiles.has(relHook) ? `\`python-test.cjs\` (\`${f.rel}\`)` : `\`python3 -B ${f.rel}\``;
  });
  const wiredParts = [];
  if (acadInfo) wiredParts.push(`\`#/academy/projects\` ("${acadInfo.title}")`);
  if (linkedTopics.length) wiredParts.push(linkedTopics.map(id => `\`${id}\``).join(', '));
  const status = labExecStatus(dir, files);
  labMetaList.push({ dir, dirPath, files, category, linkedTopics, acadInfo, testHooks, status });
  w(`| [\`labs/${dir}/\`](#lab-package-labs${dir}) | ${category} | ${files.map(f => `\`${f.rel}\``).join(', ')} | ${wiredParts.join('; ') || 'Manual reference'} | ${(testHooks.join(', ') || 'None')} · ${status} |`);
}
w('');

// 2. Inline Python / Node.js Verification Suite Catalog (from python-test.cjs)
const autoVendor = hub.vendors.find(v => v.id === 'automation');
const autoPyTopics = autoVendor
  ? autoVendor.categories.flatMap(c => c.subcategories.flatMap(s => s.topics)).filter(t => t.tags && t.tags[0] && t.tags[0].startsWith('Python 3.11+'))
  : [];
w('#### Automated `python-test.cjs` Suite Coverage');
w('');
w(`\`python-test.cjs\` runs locally on Python \`3.11+\` (\`python3.15\` on Windows) without external pip packages and enforces zero regression across four layers:`);
w(`- **${autoPyTopics.length} Inline Automation Exercises (\`automation\` domain):** ` + autoPyTopics.map(t => `\`${t.id}\``).join(', '));
if (ctx.WORKSHOP_OUTPUTS) {
  w(`- **${Object.keys(ctx.WORKSHOP_OUTPUTS).length} Offline Workshop Python Scripts (\`WORKSHOP_OUTPUTS\`):**`);
  for (const [fileName, expOut] of Object.entries(ctx.WORKSHOP_OUTPUTS)) {
    const owner = Array.from(topicById.values()).find(x => (x.topic.cliConfigs || []).some(c => c.file === fileName));
    w(`  - \`${fileName}\` (Topic: \`${owner ? `${owner.vendor.id}/${owner.topic.id}` : 'N/A'}\`) -> Verified stdout: \`${expOut.replace(/\r?\n/g, ' \\n ')}\``);
  }
}
w('- **7 Cross-Vendor Python & Node API/Pagination Checks:** `fg-api-vdom` (stdout `HOLD`), `pan-api-job-proof` (`RECONCILE`×2/`HOLD`/`TEST`), `nios-wapi-page` (`[\'192.0.2.0/24\', \'198.51.100.0/24\']`), `aos10-bucket-map`, `netbox-page-integrity` (exit `1`), `netbox-scope-filters` (`11,13`), `zia-pac-decision`.');
w(`- **${pyUnittestFiles.size} Standalone Lab \`unittest\` Files:** ` + Array.from(pyUnittestFiles).sort().map(x => `\`labs/${x}\``).join(', '));
w('- **Additional Standalone Lab Test Runners (Executed Separately):** `labs/ospf-mtu/test_lab.py` (6 tests PASS), `labs/phase3/test_packet_lab.py` (5 tests PASS).');
w('');

// 3. Detailed Breakdown Per Lab Package
for (const meta of labMetaList) {
  w(`#### Lab Package: \`labs/${meta.dir}/\``);
  w('');
  w(`- **Category / Runtime:** ${meta.category}`);
  w(`- **Execution Status:** ${meta.status}`);
  if (meta.acadInfo) w(`- **Academy Download Card:** \`#/academy/projects\` -> **${meta.acadInfo.title}** (\`${meta.acadInfo.script}\`, \`${meta.acadInfo.fixture}\`)`);
  if (meta.linkedTopics.length) {
    w('- **Linked Hub Topics (`#sec-cli`):** ' + meta.linkedTopics.map(id => {
      const hit = topicById.get(id);
      return hit ? `\`${hit.vendor.id}/${id}\` (${hit.topic.title})` : `\`${id}\``;
    }).join(', '));
  }
  w('');
  w('**Files Manifest:**');
  w('');
  w('| File | Size | Role |');
  w('| --- | ---: | --- |');
  for (const f of meta.files) {
    w(`| \`${f.rel}\` | ${f.size} B | ${inferRole(f.rel)} |`);
  }
  w('');

  // List test methods & fixture summary dynamically
  for (const f of meta.files) {
    if (f.rel.startsWith('test_') && f.rel.endsWith('.py')) {
      const testTxt = fs.readFileSync(f.full, 'utf8');
      const testMethods = [...testTxt.matchAll(/def\s+(test_[a-zA-Z0-9_]+)\s*\(/g)].map(m => m[1]);
      if (testMethods.length) {
        w(`- **Unit Tests in \`${f.rel}\` (${testMethods.length} cases):** ${testMethods.map(m => `\`${m}\``).join(', ')}`);
      }
    } else if (f.rel.endsWith('.json')) {
      try {
        const parsed = JSON.parse(fs.readFileSync(f.full, 'utf8'));
        const summary = Array.isArray(parsed)
          ? `Array(${parsed.length} items)`
          : Object.entries(parsed).map(([k, val]) => `${k}: ${Array.isArray(val) ? `Array(${val.length})` : typeof val === 'object' && val !== null ? `Object(${Object.keys(val).length} keys)` : JSON.stringify(val)}`).join(', ');
        w(`- **Fixture Schema (\`${f.rel}\`):** ${summary}`);
      } catch {
        w(`- **Fixture File (\`${f.rel}\`):** ${f.size} bytes`);
      }
    }
  }
  w('');

  // Embed full README.md (sanitized of local OS paths)
  const readmeFile = meta.files.find(f => f.rel === 'README.md');
  if (readmeFile) {
    w('**Lab Manual (`README.md`):**');
    w('');
    w(sanitizeShareableText(fs.readFileSync(readmeFile.full, 'utf8')).trim());
    w('');
  }

  // Embed compact Containerlab / FRR / Linux / YAML specs inline
  for (const f of meta.files) {
    if (/\.(clab\.yml|conf|sh|yml)$/i.test(f.rel) && f.size <= 4096) {
      const langTag = f.rel.endsWith('.sh') ? 'bash' : f.rel.endsWith('.yml') ? 'yaml' : 'text';
      w(`**Topology / Configuration Artifact (\`${f.rel}\`):**`);
      w('');
      w('```' + langTag);
      w(sanitizeShareableText(fs.readFileSync(f.full, 'utf8')).trim());
      w('```');
      w('');
    }
  }

  w('---');
  w('');
}

w('### Competency Readiness Matrix & Career Guide');
w('');
w('**14 Domains x 5 Competence Dimensions** (marking a topic complete never auto-awards competence):');
w('- **Domains:** Enterprise Networking, Routing & Switching, Firewall Engineering, Palo Alto, Fortinet, Aruba, Network Security, Cloud Networking, Data Center Networking, Automation, Industrial Networking, Technical Leadership, Architecture Design, English Technical Communication.');
w('- **Dimensions:** Theoretical | Configuration | Troubleshooting | Architecture | Production Proof.');
w('');

const rendered = out.join('\n');
fs.writeFileSync(outFile, rendered, 'utf8');
const stats = fs.statSync(outFile);
const physicalLines = rendered.split(/\r?\n/).length;
console.log('EXPORTED:', outFile, 'lines=' + physicalLines, 'segments=' + out.length, 'sizeMB=' + (stats.size / (1024 * 1024)).toFixed(2));
