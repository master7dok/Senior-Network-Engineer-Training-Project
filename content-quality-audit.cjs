#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = __dirname;
global.window = global;

for (const [, file] of fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/script defer src="([^"]+)"/g)) {
  if (file.startsWith('data/')) {
    require(path.join(ROOT, file));
  }
}

const { vendors = [], roadmap = { phases: [] } } = global.LEARNING_HUB || {};
const i18n = global.LEARNING_I18N || { uk: { vendors: {} }, pl: { vendors: {} } };

const findings = {
  confirmedErrors: [],
  potentialInconsistencies: [],
  manualReviewRequired: [],
  missingInformation: [],
  informationalWarnings: [],
};

function addFinding(bucket, code, location, detail, snippet = '') {
  findings[bucket].push({
    code,
    location,
    detail,
    ...(snippet ? { snippet: String(snippet).slice(0, 180) } : {}),
  });
}

const allTopics = [];
const topicMap = new Map();
const routeSet = new Set();

for (const v of vendors) {
  for (const c of v.categories || []) {
    for (const s of c.subcategories || []) {
      for (const t of s.topics || []) {
        const key = `${v.id}/${t.id}`;
        allTopics.push({ v, c, s, t, key });
        topicMap.set(key, { v, c, s, t });
        routeSet.add([v.id, c.id, s.id, t.id].join('/'));
      }
    }
  }
}

// 1. Track duplicates across Q&A prompts, answers, symptoms, designBriefs, overviews
const seenPrompts = new Map();
const seenAnswers = new Map();
const seenSymptoms = new Map();
const seenOverviews = new Map();

const GENERIC_REF_DOMAINS = new Set([
  'https://docs.paloaltonetworks.com/',
  'https://docs.fortinet.com/',
  'https://www.cisco.com/',
  'https://www.arubanetworks.com/',
  'https://www.juniper.net/',
  'https://www.arista.com/',
  'https://docs.cilium.io/',
]);

const OVERCLAIM_RULES = [
  { id: 'ZERO_PACKET_LOSS', re: /\bzero\s+packet\s+loss\b/i, severity: 'potentialInconsistencies', exemptRe: /\bnot\b.*\bzero\s+packet\s+loss\b|\bno\s+guarantee.*\bzero\s+packet\s+loss\b|\bnever\b.*\bzero\s+packet\s+loss\b|\b(does|doesn['’]t)\b.*\bzero\s+packet\s+loss\b/i },
  { id: 'ZERO_DOWNTIME', re: /\bzero\s+downtime\b|\bzero\s+traffic\s+drop\b/i, severity: 'manualReviewRequired', exemptRe: /\bnot\b.*\bzero\b|\bno\b.*\bzero\s+downtime\b/i },
  { id: 'GUARANTEED_CLAIM', re: /\bguaranteed\s+(to|zero|uptime|delivery|failover|hitless)\b|\bguarantees\s+zero\b/i, severity: 'potentialInconsistencies', exemptRe: /\bnot\b|\bnever\b|\bno\s+guarante/i },
  { id: 'ALL_PLATFORMS', re: /\b(all\s+platforms|every\s+platform|all\s+models)\s+(support|behave|work|use)\b/i, severity: 'manualReviewRequired', exemptRe: /\bnot\s+all\b/i },
  { id: 'PROVES_HEALTHY', re: /\bproves\s+(the\s+)?network\s+is\s+healthy\b/i, severity: 'potentialInconsistencies' },
  { id: 'AUTO_RESOLVES', re: /\bautomatically\s+resolves\s+(all|any|the\s+outage)\b/i, severity: 'manualReviewRequired' },
  { id: 'IMPOSSIBLE_CLAIM', re: /\b(impossible\s+to\s+(fail|loop|drop|break))\b/i, severity: 'potentialInconsistencies', exemptRe: /\bvirtually\s+impossible\b/i },
  { id: 'ALWAYS_NEVER_ABS', re: /\b(always\s+guarantees|never\s+drops\s+a\s+packet|never\s+fails)\b/i, severity: 'potentialInconsistencies' },
];

const CYRILLIC_RE = /[\u0400-\u04FF]/;

for (const { v, c, s, t, key } of allTopics) {
  const loc = `${v.id}/${c.id}/${s.id}/${t.id}`;

  // Empty / thin overview
  if (!t.overview || t.overview.trim().length < 60) {
    addFinding('confirmedErrors', 'EMPTY_OR_THIN_OVERVIEW', loc, 'Topic overview is missing or under 60 chars.');
  } else {
    const ovNorm = t.overview.trim().toLowerCase().slice(0, 160);
    if (seenOverviews.has(ovNorm)) {
      addFinding('potentialInconsistencies', 'NEAR_DUPLICATE_OVERVIEW', loc, `Overview prefix duplicates ${seenOverviews.get(ovNorm)}`);
    } else {
      seenOverviews.set(ovNorm, key);
    }
  }

  // Design brief check
  if (!t.designBrief || t.designBrief.trim().length < 20) {
    addFinding('missingInformation', 'MISSING_DESIGN_BRIEF', loc, 'Topic has no structured designBrief.');
  }

  // Key concepts & architectureDetails
  if (!Array.isArray(t.keyConcepts) || t.keyConcepts.length < 2) {
    addFinding('missingInformation', 'THIN_KEY_CONCEPTS', loc, `Only ${(t.keyConcepts || []).length} keyConcepts entries.`);
  }
  const archTexts = (t.architectureDetails || []).map((x) => (typeof x === 'string' ? x : x?.detail || ''));
  const combinedArch = archTexts.join(' ').toLowerCase();
  if (archTexts.length === 0) {
    addFinding('missingInformation', 'MISSING_ARCH_DETAILS', loc, 'Topic lacks architectureDetails.');
  } else {
    const hasRiskOrPrereq = /(precondition|prerequisite|risk|warning|caveat|limitation|avoid|never\s|caution|impact)/.test(combinedArch);
    const hasRollback = /(rollback|revert|backout|restore|undo|commit confirmed|rollback\s+0|no\s+)/.test(combinedArch + ' ' + JSON.stringify(t.cliConfigs || []).toLowerCase() + ' ' + JSON.stringify(t.labExercise || {}).toLowerCase());
    if (!hasRiskOrPrereq) {
      addFinding('informationalWarnings', 'MISSING_RISK_OR_PREREQ', loc, 'No explicit preconditions or operational risk warning detected in architectureDetails.');
    }
    if ((t.cliConfigs || []).length > 0 && !hasRollback) {
      addFinding('informationalWarnings', 'MISSING_ROLLBACK_NOTE', loc, 'Configuration examples lack explicit rollback guidance.');
    }
  }

  // CLI / configuration blocks checks
  for (let idx = 0; idx < (t.cliConfigs || []).length; idx++) {
    const b = t.cliConfigs[idx];
    if (!b.platform || b.platform.trim().length < 3) {
      addFinding('missingInformation', 'MISSING_CLI_PLATFORM', `${loc}#cli[${idx}]`, `CLI block "${b.title}" lacks platform/version context.`);
    } else if (!/\d|ios|junos|pan-os|fortios|eos|aruba|linux|k8s|cilium|aws|azure|f5|tmsh|gaia|zscaler|infoblox|cloudflare|openssl|python|ansible|terraform/i.test(b.platform)) {
      addFinding('informationalWarnings', 'VAGUE_CLI_PLATFORM', `${loc}#cli[${idx}]`, `Platform "${b.platform}" lacks clear OS/tool identifier.`);
    }

    const bTitle = (b.title || '').toLowerCase();
    const bCode = (b.code || '').toLowerCase();
    // Title vs code consistency heuristics
    if ((bTitle.includes('dest nat') || bTitle.includes('destination nat') || bTitle.includes('dnat')) && /srx|junos/i.test(b.platform || '')) {
      if (!bCode.includes('nat destination')) {
        addFinding('confirmedErrors', 'TITLE_CODE_MISMATCH_DNAT', `${loc}#cli[${idx}]`, `Title "${b.title}" mentions Destination NAT but Junos snippet lacks "nat destination".`);
      }
    }
    if (bTitle.includes('static 1:1') && /srx|junos/i.test(b.platform || '') && !bCode.includes('nat static')) {
      addFinding('confirmedErrors', 'TITLE_CODE_MISMATCH_STATIC_NAT', `${loc}#cli[${idx}]`, `Title "${b.title}" mentions Static NAT but Junos snippet lacks "nat static".`);
    }
    if (/\bcilium\.io\/v2alpha1\b/.test(bCode) && /CiliumBGP(ClusterConfig|PeerConfig|Advertisement)/.test(b.code || '') && !/v2alpha1.*1\.16|Cilium 1\.16/i.test((b.platform || '') + ' ' + (b.code || ''))) {
      addFinding('manualReviewRequired', 'CILIUM_V2ALPHA1_CHECK', `${loc}#cli[${idx}]`, 'Cilium BGP CRD uses v2alpha1 without clarifying 1.16 vs 1.17+ cilium.io/v2 GA compatibility.');
    }
  }

  // Expected result check
  if ((t.cliConfigs || []).length > 0 && (!t.expected || t.expected.trim().length < 20)) {
    addFinding('missingInformation', 'MISSING_EXPECTED_OUTPUT', loc, 'Topic has CLI configurations but lacks expected verification summary.');
  }

  // References check
  if (!Array.isArray(t.references) || t.references.length === 0) {
    addFinding('missingInformation', 'MISSING_REFERENCES', loc, 'Topic has no external documentation references.');
  } else {
    for (const r of t.references) {
      if (GENERIC_REF_DOMAINS.has((r.url || '').trim())) {
        addFinding('informationalWarnings', 'GENERIC_REFERENCE_URL', loc, `Reference "${r.label}" points to generic root domain: ${r.url}`);
      }
    }
  }

  // Troubleshooting checks
  for (let i = 0; i < (t.troubleshooting || []).length; i++) {
    const ts = t.troubleshooting[i];
    const symNorm = (ts.symptom || '').trim().toLowerCase();
    if (!symNorm || !Array.isArray(ts.causes) || !ts.causes.length || !Array.isArray(ts.resolution) || !ts.resolution.length) {
      addFinding('confirmedErrors', 'INCOMPLETE_TROUBLESHOOTING', `${loc}#ts[${i}]`, 'Troubleshooting entry missing symptom, causes, or resolution.');
    } else {
      if (seenSymptoms.has(symNorm)) {
        addFinding('potentialInconsistencies', 'DUPLICATE_TS_SYMPTOM', `${loc}#ts[${i}]`, `Troubleshooting symptom duplicates ${seenSymptoms.get(symNorm)}`, ts.symptom);
      } else {
        seenSymptoms.set(symNorm, key);
      }
    }
  }

  // Interview Q&A checks
  for (let i = 0; i < (t.interviewQA || []).length; i++) {
    const qa = t.interviewQA[i];
    const qNorm = (qa.q || '').trim().toLowerCase();
    const aNorm = (qa.a || '').trim().toLowerCase();
    if (seenPrompts.has(qNorm)) {
      addFinding('confirmedErrors', 'DUPLICATE_QA_PROMPT', `${loc}#qa[${i}]`, `Duplicate prompt already seen in ${seenPrompts.get(qNorm)}`, qa.q);
    } else {
      seenPrompts.set(qNorm, key);
    }
    if (aNorm.length < 35) {
      addFinding('missingInformation', 'THIN_QA_ANSWER', `${loc}#qa[${i}]`, 'Interview answer is shorter than 35 chars.', qa.a);
    }
    if (seenAnswers.has(aNorm)) {
      addFinding('potentialInconsistencies', 'DUPLICATE_QA_ANSWER', `${loc}#qa[${i}]`, `Repeated identical answer text across topics (${seenAnswers.get(aNorm)}).`, qa.a);
    } else {
      seenAnswers.set(aNorm, key);
    }
  }

  // Excessive claim heuristic scan across prose
  const proseFields = [
    ['overview', t.overview],
    ['expected', t.expected],
    ...(t.keyConcepts || []).map((k, idx) => [`keyConcepts[${idx}]`, k.detail]),
    ...archTexts.map((d, idx) => [`architectureDetails[${idx}]`, d]),
    ...(t.interviewQA || []).map((q, idx) => [`interviewQA[${idx}]`, `${q.q} ${q.a}`]),
  ];
  for (const [field, txt] of proseFields) {
    if (!txt) continue;
    for (const rule of OVERCLAIM_RULES) {
      if (rule.re.test(txt) && !(rule.exemptRe && rule.exemptRe.test(txt))) {
        addFinding(rule.severity, `OVERCLAIM_${rule.id}`, `${loc}.${field}`, 'Absolute or overly broad engineering claim requires nuance/boundary conditions.', txt);
      }
    }
  }

  // Localization parity & Cyrillic/untranslated checks
  for (const lang of ['uk', 'pl']) {
    const tr = i18n[lang]?.vendors?.[v.id]?.topics?.[t.id];
    if (!tr) {
      addFinding('confirmedErrors', `MISSING_I18N_${lang.toUpperCase()}`, loc, `Missing ${lang} translation entry.`);
      continue;
    }
    if (tr.cliConfigs) {
      addFinding('confirmedErrors', `I18N_HAS_CLICONFIGS_${lang.toUpperCase()}`, loc, `${lang} translation must use cliTitles instead of cliConfigs.`);
    }
    if (tr.title && tr.title.trim() === t.title.trim() && t.title.trim().split(/\s+/).length > 4) {
      addFinding('manualReviewRequired', `UNTRANSLATED_TITLE_${lang.toUpperCase()}`, loc, `${lang} title matches English title verbatim.`, tr.title);
    }
    if (tr.overview && tr.overview.trim() === t.overview.trim()) {
      addFinding('confirmedErrors', `UNTRANSLATED_OVERVIEW_${lang.toUpperCase()}`, loc, `${lang} overview matches English verbatim.`);
    }
    if (lang === 'pl') {
      const serialized = JSON.stringify(tr);
      if (CYRILLIC_RE.test(serialized)) {
        addFinding('confirmedErrors', 'PL_CYRILLIC_LEAK', loc, 'Polish translation object contains Cyrillic characters.');
      }
    }
  }
}

// 2. Check Simulator scenarios if loaded
if (Array.isArray(global.TSHOOT_SIM_SCENARIOS)) {
  const simIds = new Set();
  for (const sc of global.TSHOOT_SIM_SCENARIOS) {
    if (simIds.has(sc.id)) {
      addFinding('confirmedErrors', 'DUPLICATE_SIM_ID', sc.id, 'Duplicate troubleshooting simulator scenario ID.');
    }
    simIds.add(sc.id);
    if (sc.topicRef && !topicMap.has(sc.topicRef)) {
      addFinding('confirmedErrors', 'BROKEN_SIM_TOPIC_REF', sc.id, `Simulator references unknown topic "${sc.topicRef}".`);
    }
  }
}

// 3. Check Roadmap references
for (const w of (roadmap.phases || []).flatMap((p) => p.weeks || [])) {
  for (const item of w.items || []) {
    const r = [item.vendorId, item.categoryId, item.subcategoryId, item.topicId].join('/');
    if (!routeSet.has(r)) {
      addFinding('confirmedErrors', 'BROKEN_ROADMAP_ROUTE', `week-${w.week}`, `Roadmap item references missing route: ${r}`);
    }
  }
}

// 4. Check Desktop Knowledge Base export coverage if present
const desktopMdPath = path.join(process.env.USERPROFILE || 'C:\\Users\\maste', 'Desktop', 'Senior_Network_Engineer_Knowledge_Base_EN.md');
let desktopStats = null;
if (fs.existsSync(desktopMdPath)) {
  const md = fs.readFileSync(desktopMdPath, 'utf8');
  const missingIds = allTopics.filter(({ t }) => !md.includes(`\`${t.id}\``) && !md.includes(t.title)).map(({ key }) => key);
  const hasUndefined = /\bundefined\b/.test(md.replace(/undefined\s+behavior|undefined\s+variable|if\s+undefined/gi, ''));
  desktopStats = {
    exists: true,
    bytes: fs.statSync(desktopMdPath).size,
    missingTopicsCount: missingIds.length,
    missingSample: missingIds.slice(0, 10),
    suspiciousUndefined: hasUndefined,
  };
  if (missingIds.length > 0) {
    addFinding('potentialInconsistencies', 'DESKTOP_MD_STALE_TOPICS', 'Desktop/Senior_Network_Engineer_Knowledge_Base_EN.md', `${missingIds.length} topics missing from Desktop export (run node export-md.cjs --desktop after updates).`);
  }
}

const summary = {
  generatedAt: new Date().toISOString(),
  topicsAudited: allTopics.length,
  vendorsAudited: vendors.length,
  counts: {
    confirmedErrors: findings.confirmedErrors.length,
    potentialInconsistencies: findings.potentialInconsistencies.length,
    manualReviewRequired: findings.manualReviewRequired.length,
    missingInformation: findings.missingInformation.length,
    informationalWarnings: findings.informationalWarnings.length,
  },
  desktopExportCheck: desktopStats,
  findings,
};

fs.writeFileSync(path.join(ROOT, 'CONTENT_QUALITY_REPORT.json'), JSON.stringify(summary, null, 2), 'utf8');

const mdLines = [
  '# Content Quality Audit Report (`CONTENT_QUALITY_REPORT.md`)',
  '',
  `- Generated: ${summary.generatedAt}`,
  `- Topics Audited: **${summary.topicsAudited}** across **${summary.vendorsAudited}** domains`,
  `- **Confirmed Errors:** ${summary.counts.confirmedErrors}`,
  `- **Potential Inconsistencies:** ${summary.counts.potentialInconsistencies}`,
  `- **Manual Review Required:** ${summary.counts.manualReviewRequired}`,
  `- **Missing Information:** ${summary.counts.missingInformation}`,
  `- **Informational Warnings:** ${summary.counts.informationalWarnings}`,
  '',
];

if (desktopStats) {
  mdLines.push(`- Desktop EN Knowledge Base Export: \`${desktopStats.bytes.toLocaleString()} bytes\`, Missing topics: **${desktopStats.missingTopicsCount}**`, '');
}

const sections = [
  ['confirmedErrors', '1. Confirmed Errors (Must Fix Before Release)'],
  ['potentialInconsistencies', '2. Potential Inconsistencies'],
  ['manualReviewRequired', '3. Manual Review Required'],
  ['missingInformation', '4. Missing Information'],
  ['informationalWarnings', '5. Informational Warnings (Summary Sample)'],
];

for (const [key, title] of sections) {
  const list = findings[key];
  mdLines.push(`## ${title} (${list.length})`, '');
  if (!list.length) {
    mdLines.push('_None detected._', '');
    continue;
  }
  const maxShow = key === 'informationalWarnings' || key === 'missingInformation' ? 35 : 80;
  for (const item of list.slice(0, maxShow)) {
    mdLines.push(`- **[${item.code}]** \`${item.location}\`: ${item.detail}${item.snippet ? ` — _"${item.snippet.replace(/\r?\n/g, ' ')}"_` : ''}`);
  }
  if (list.length > maxShow) {
    mdLines.push(`- ... plus ${list.length - maxShow} more in \`CONTENT_QUALITY_REPORT.json\`.`);
  }
  mdLines.push('');
}

fs.writeFileSync(path.join(ROOT, 'CONTENT_QUALITY_REPORT.md'), mdLines.join('\n'), 'utf8');

console.log(JSON.stringify(summary.counts, null, 2));
if (findings.confirmedErrors.length > 0) {
  console.error('Confirmed errors found:', findings.confirmedErrors.slice(0, 10));
  process.exit(1);
}
