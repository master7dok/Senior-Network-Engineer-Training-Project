'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');

global.window = global;
for (const [, file] of fs.readFileSync('index.html', 'utf8').matchAll(/script defer src="(data\/[^"]+)"/g)) {
  require('./' + file);
}
const pp = require('./practical-path.js');

const cisco = LEARNING_HUB.vendors.find((v) => v.id === 'cisco');
const cat = cisco.categories.find((c) => c.id === 'evpn-multisite-dci-ndfc-masterclass');
assert.ok(cat, 'Missing cisco/evpn-multisite-dci-ndfc-masterclass category');
assert.equal(cat.subcategories.length, 8, `Expected 8 subcategories in evpn-multisite-dci-ndfc-masterclass, got ${cat.subcategories.length}`);

const expectedSubs = [
  ['ms-dci-foundations', 10],
  ['ms-evpn-architecture', 14],
  ['ms-border-gateway', 12],
  ['ms-intersite-forwarding', 10],
  ['ms-resilience-dr', 10],
  ['ms-nexus-dashboard-ndfc', 12],
  ['ms-gir-issu-lifecycle', 8],
  ['ms-advanced-operations', 10]
];
for (const [subId, count] of expectedSubs) {
  const s = cat.subcategories.find((x) => x.id === subId);
  assert.ok(s, `Missing subcategory ${subId}`);
  assert.equal(s.topics.length, count, `Subcategory ${subId} expected ${count}, got ${s.topics.length}`);
}

const topics = cat.subcategories.flatMap((s) => s.topics);
assert.equal(topics.length, 86, `Expected 86 ms5d2c-* topics, got ${topics.length}`);
const ids = new Set(topics.map((t) => t.id));
assert.equal(ids.size, 86, 'Duplicate topic IDs inside evpn-multisite-dci-ndfc-masterclass');

let comparisonTables = 0;
let cliBlocks = 0;
let qaBlocks = 0;
let tshootBlocks = 0;
const uniqueQuestions = new Set();
const uniqueOverviews = new Set();
const uniqueBriefs = new Set();
const uniqueAnswers = new Set();
const uniqueSymptoms = new Set();

function tokenSet(str) {
  return new Set(
    String(str || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 4)
  );
}
function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const w of a) if (b.has(w)) inter++;
  return inter / (a.size + b.size - inter);
}

const overviewTokens = [];
for (const t of topics) {
  assert.ok(t.id.startsWith('ms5d2c-'), t.id);
  assert.ok(t.designBrief && t.designBrief.trim().length >= 50, t.id);
  assert.ok(t.overview && t.overview.trim().length >= 180, t.id);
  assert.ok(t.expected && t.expected.includes('Simulated evidence'), t.id);
  assert.ok(!uniqueOverviews.has(t.overview.trim()), `Duplicate overview ${t.id}`);
  uniqueOverviews.add(t.overview.trim());
  assert.ok(!uniqueBriefs.has(t.designBrief.trim()), `Duplicate designBrief ${t.id}`);
  uniqueBriefs.add(t.designBrief.trim());
  overviewTokens.push({ id: t.id, tokens: tokenSet(t.overview) });

  assert.ok(t.cliConfigs.length >= 2, t.id);
  assert.ok(t.interviewQA.length >= 4, t.id);
  assert.ok(t.troubleshooting.length >= 2, t.id);
  cliBlocks += t.cliConfigs.length;
  qaBlocks += t.interviewQA.length;
  tshootBlocks += t.troubleshooting.length;

  for (const q of t.interviewQA) {
    const qk = q.q.trim().toLowerCase();
    const ak = q.a.trim().toLowerCase();
    assert.ok(!uniqueQuestions.has(qk), `Duplicate Q: ${q.q}`);
    assert.ok(!uniqueAnswers.has(ak), `Duplicate A in ${t.id}`);
    uniqueQuestions.add(qk);
    uniqueAnswers.add(ak);
  }
  for (const ts of t.troubleshooting) {
    const sk = ts.symptom.trim().toLowerCase();
    assert.ok(!uniqueSymptoms.has(sk), `Duplicate symptom in ${t.id}: ${ts.symptom}`);
    uniqueSymptoms.add(sk);
  }
  if (t.comparisonTable) comparisonTables++;
}

let maxOverviewSimilarity = 0;
let maxSimPair = '';
for (let i = 0; i < overviewTokens.length; i++) {
  for (let j = i + 1; j < overviewTokens.length; j++) {
    const sim = jaccard(overviewTokens[i].tokens, overviewTokens[j].tokens);
    if (sim > maxOverviewSimilarity) {
      maxOverviewSimilarity = Math.round(sim * 1000) / 1000;
      maxSimPair = `${overviewTokens[i].id} <-> ${overviewTokens[j].id}`;
    }
    assert.ok(sim < 0.72, `High near-duplicate overview (${sim}): ${overviewTokens[i].id} <-> ${overviewTokens[j].id}`);
  }
}

assert.ok(comparisonTables >= 35, `Expected >=35 comparisonTables, got ${comparisonTables}`);
assert.ok(cliBlocks >= 172, `Expected >=172 CLI blocks, got ${cliBlocks}`);
assert.ok(qaBlocks >= 344, `Expected >=344 Q&As, got ${qaBlocks}`);
assert.ok(tshootBlocks >= 172, `Expected >=172 troubleshooting records, got ${tshootBlocks}`);

// Verify 24 annotated packet walks (#01..#24) in Module D and 30 failure cases (#01..#30) in Module E
const fwdCorpus = cat.subcategories.find((s) => s.id === 'ms-intersite-forwarding').topics.map((t) => JSON.stringify(t)).join('\n');
let packetWalksCount = 0;
for (let n = 1; n <= 24; n++) {
  const tag = `Multi-Site Packet Walk #${String(n).padStart(2, '0')}`;
  if (fwdCorpus.includes(tag)) packetWalksCount++;
}
assert.equal(packetWalksCount, 24, `Expected 24 numbered packet walks in ms-intersite-forwarding, found ${packetWalksCount}`);

const drCorpus = cat.subcategories.find((s) => s.id === 'ms-resilience-dr').topics.map((t) => JSON.stringify(t)).join('\n');
let failureMatrixCount = 0;
for (let n = 1; n <= 30; n++) {
  const tag = `Multi-Site Failure Case #${String(n).padStart(2, '0')}`;
  if (drCorpus.includes(tag)) failureMatrixCount++;
}
assert.equal(failureMatrixCount, 30, `Expected 30 numbered DR failure cases in ms-resilience-dr, found ${failureMatrixCount}`);

const select = (rows, prefix, n) => {
  const found = rows.filter((r) => r.id.startsWith(prefix));
  assert.equal(found.length, n, `Expected ${n} for ${prefix}, got ${found.length}`);
  assert.equal(new Set(found.map((r) => r.id)).size, n, `Duplicate IDs for ${prefix}`);
  return found;
};

const sims = select(TSHOOT_SIM_SCENARIOS, 'ms-sim-', 40);
const designs = select(ARCHITECTURE_ASSIGNMENTS, 'arch-ms-', 10);
const migIds = [
  'mig-ms-standalone-to-multisite',
  'mig-ms-l2-dci-to-routed-dci',
  'mig-ms-dcnm-to-ndfc-nd',
  'mig-ms-brownfield-nxos-onboard',
  'mig-ms-bgw-hardware-refresh',
  'mig-ms-dci-carrier-migration',
  'mig-ms-nxos-upgrade-campaign',
  'mig-ms-dc-relocation'
];
const migrations = migIds.map((id) => {
  const m = MIGRATION_PROJECTS.find((r) => r.id === id);
  assert.ok(m, `Missing migration ${id}`);
  return m;
});
const panels = select(INTERVIEW_PANELS, 'ms-panel-', 12);

// Verify UK and PL full parity + zero cliConfigs + zero Cyrillic in PL
for (const lang of ['uk', 'pl']) {
  const locale = LEARNING_I18N[lang];
  const ciscoLocale = locale.vendors.cisco;
  assert.ok(ciscoLocale.categories['evpn-multisite-dci-ndfc-masterclass']?.name && ciscoLocale.categories['evpn-multisite-dci-ndfc-masterclass']?.summary, `${lang} category`);
  for (const s of cat.subcategories) {
    assert.ok(ciscoLocale.subcategories[s.id]?.name && ciscoLocale.subcategories[s.id]?.summary, `${lang} subcategory ${s.id}`);
  }
  for (const t of topics) {
    const tr = ciscoLocale.topics[t.id];
    assert.ok(tr, `${lang} missing full overlay ${t.id}`);
    assert.ok(tr.title && tr.title.trim() !== t.title.trim(), `${lang} title fallback ${t.id}`);
    assert.ok(tr.designBrief && tr.designBrief.trim() !== t.designBrief.trim(), `${lang} designBrief fallback ${t.id}`);
    assert.ok(!tr.cliConfigs, `${lang} forbidden cliConfigs ${t.id}`);
    assert.ok(tr.overview && tr.overview.trim() !== t.overview.trim(), `${lang} overview fallback ${t.id}`);
    assert.ok(tr.expected && tr.expected.trim() !== t.expected.trim(), `${lang} expected fallback ${t.id}`);
    assert.equal(tr.keyConcepts?.length, t.keyConcepts.length, `${lang} keyConcepts ${t.id}`);
    assert.equal(tr.architectureDetails?.length, t.architectureDetails.length, `${lang} archDetails ${t.id}`);
    assert.equal(tr.cliTitles?.length, t.cliConfigs.length, `${lang} cliTitles ${t.id}`);
    assert.equal(tr.troubleshooting?.length, t.troubleshooting.length, `${lang} tshoot ${t.id}`);
    tr.troubleshooting.forEach((ts, idx) => {
      assert.equal(ts.causes?.length, t.troubleshooting[idx].causes.length, `${lang} tshoot causes ${t.id}`);
      assert.equal(ts.resolution?.length, t.troubleshooting[idx].resolution.length, `${lang} tshoot res ${t.id}`);
    });
    assert.equal(tr.labExercise?.objectives?.length, t.labExercise.objectives.length, `${lang} lab obj ${t.id}`);
    assert.equal(tr.labExercise?.steps?.length, t.labExercise.steps.length, `${lang} lab steps ${t.id}`);
    assert.equal(tr.interviewQA?.length, t.interviewQA.length, `${lang} interviewQA ${t.id}`);
    if (t.comparisonTable) {
      assert.equal(tr.comparisonTable?.headers?.length, t.comparisonTable.headers.length, `${lang} table headers ${t.id}`);
      assert.equal(tr.comparisonTable?.rows?.length, t.comparisonTable.rows.length, `${lang} table rows ${t.id}`);
    }
    if (lang === 'uk') assert.match(tr.overview, /[\u0400-\u04ff]/, `uk cyrillic missing ${t.id}`);
    if (lang === 'pl') assert.doesNotMatch(JSON.stringify(tr), /[\u0400-\u04ff]/, `pl cyrillic leak ${t.id}`);
  }
  for (const sc of sims) {
    const tr = locale.tshootSim[sc.id];
    assert.ok(tr && tr.title && tr.stage1?.ticketSummary, `${lang} sim ${sc.id}`);
    if (lang === 'pl') assert.doesNotMatch(JSON.stringify(tr), /[\u0400-\u04ff]/, `pl sim cyrillic ${sc.id}`);
  }
  for (const d of designs) {
    const tr = locale.academyProjects.architectureAssignments[d.id];
    assert.ok(tr && tr.title && tr.requirements?.length === d.requirements.length, `${lang} arch ${d.id}`);
    if (lang === 'pl') assert.doesNotMatch(JSON.stringify(tr), /[\u0400-\u04ff]/, `pl arch cyrillic ${d.id}`);
  }
  for (const m of migrations) {
    const tr = locale.academyProjects.migrationProjects[m.id];
    assert.ok(tr && tr.title, `${lang} mig ${m.id}`);
    if (lang === 'pl') assert.doesNotMatch(JSON.stringify(tr), /[\u0400-\u04ff]/, `pl mig cyrillic ${m.id}`);
  }
}

const allHubIds = new Set(LEARNING_HUB.vendors.flatMap((v) => v.categories).flatMap((c) => c.subcategories).flatMap((s) => s.topics).map((t) => t.id));
for (const p of panels) {
  assert.equal(new Set(p.topics).size, 4, `panel unique topics ${p.id}`);
  for (const tid of p.topics) assert.ok(allHubIds.has(tid), `panel ${p.id} topic ${tid} missing in LEARNING_HUB topics`);
}

// Verify enriched legacy nxos-msite lesson
{
  const lt = cisco.categories.flatMap((c) => c.subcategories).flatMap((s) => s.topics).find((t) => t.id === 'nxos-msite');
  assert.ok(lt && lt.designBrief && lt.expected && lt.expected.includes('Simulated evidence'), 'legacy nxos-msite enriched');
  for (const lang of ['uk', 'pl']) {
    const tr = LEARNING_I18N[lang].vendors.cisco.topics['nxos-msite'];
    assert.ok(tr && tr.designBrief && tr.expected, `${lang} legacy nxos-msite`);
  }
}

// Verify 15 Python labs + workbench in LAB_REGISTRY_DATA
const reg = LAB_REGISTRY_DATA;
const pyLabs = [
  'multisite-dci-capacity', 'multisite-replication-window', 'multisite-path-diversity',
  'multisite-bgw-health', 'multisite-fabric-tracking', 'multisite-route-propagation',
  'multisite-tenant-extension', 'multisite-return-path', 'multisite-ndfc-inventory',
  'multisite-ndfc-drift', 'multisite-ndfc-task-monitor', 'multisite-maintenance-readiness',
  'multisite-dr-dependencies', 'multisite-rto-rpo', 'multisite-incident-timeline'
];
for (const dir of pyLabs) {
  const entry = reg.find((e) => e.id === `lab-${dir}` || e.sourcePath === `labs/${dir}`);
  assert.ok(entry && entry.vendor === 'cisco' && entry.technology === 'EVPN Multi-Site, DCI & NDFC', `lab registry ${dir}`);
}
assert.ok(reg.some((e) => e.id === 'sim-multisite-tools' && e.route === '#/academy/multisite'), 'Missing sim-multisite-tools in LAB_REGISTRY_DATA');

assert.equal(pp.MULTISITE_8WEEK_TRACK.length, 8, 'MULTISITE_8WEEK_TRACK expected 8 weeks');
for (const w of pp.MULTISITE_8WEEK_TRACK) {
  assert.ok(w.week >= 401 && w.week <= 408 && w.lesson && w.task && w.followUp, `Multi-Site week ${w.week}`);
}
// Preserve legacy tracks
assert.equal(pp.PRACTICAL_WEEKS.length, 12);
assert.equal(pp.SDWAN_8WEEK_TRACK.length, 8);
assert.equal(pp.NEXUS_8WEEK_TRACK.length, 8);
assert.equal(pp.EVPN_10WEEK_TRACK.length, 10);

const pyOut = execFileSync(process.env.PYTHON || 'python', ['-c', 'import json,sys; print(sys.version_info[:2])'], { encoding: 'utf8' });
assert.ok(pyOut);

console.log(JSON.stringify({
  status: 'PASS',
  topics: topics.length,
  subcategories: cat.subcategories.length,
  comparisonTables,
  cliBlocks,
  qaBlocks,
  tshootBlocks,
  packetWalks: packetWalksCount,
  failureMatrixCases: failureMatrixCount,
  maxOverviewSimilarity,
  maxSimPair,
  sims: sims.length,
  designs: designs.length,
  migrations: migrations.length,
  panels: panels.length,
  pyLabs: pyLabs.length,
  multisite8Weeks: pp.MULTISITE_8WEEK_TRACK.length
}));
