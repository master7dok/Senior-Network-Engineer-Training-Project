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
const cat = cisco.categories.find((c) => c.id === 'evpn-vxlan-masterclass');
assert.ok(cat, 'Missing cisco/evpn-vxlan-masterclass category');
assert.equal(cat.subcategories.length, 10, `Expected 10 subcategories in evpn-vxlan-masterclass, got ${cat.subcategories.length}`);

const topics = cat.subcategories.flatMap((s) => s.topics);
assert.equal(topics.length, 120, `Expected 120 evpn5d2b-* topics, got ${topics.length}`);
const ids = new Set(topics.map((t) => t.id));
assert.equal(ids.size, 120, 'Duplicate topic IDs inside evpn-vxlan-masterclass');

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
  assert.ok(t.id.startsWith('evpn5d2b-'), t.id);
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

// Near-duplicate check across the 120 overviews (fail if >= 0.72 similarity indicates copy-paste boilerplate)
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

assert.ok(comparisonTables >= 40, `Expected >=40 comparisonTables, got ${comparisonTables}`);
assert.ok(cliBlocks >= 240, `Expected >=240 CLI blocks, got ${cliBlocks}`);
assert.ok(qaBlocks >= 480, `Expected >=480 Q&As, got ${qaBlocks}`);
assert.ok(tshootBlocks >= 240, `Expected >=240 troubleshooting records, got ${tshootBlocks}`);

// Verify 20 annotated packet walks (#01..#20) in Module F and 25 failure cases (#01..#25) in Module H
const irbCorpus = cat.subcategories.find((s) => s.id === 'evpn-tenant-irb').topics.map((t) => JSON.stringify(t)).join('\n');
let packetWalksCount = 0;
for (let n = 1; n <= 20; n++) {
  const tag = `Packet Walk #${String(n).padStart(2, '0')}`;
  if (irbCorpus.includes(tag)) packetWalksCount++;
}
assert.equal(packetWalksCount, 20, `Expected 20 numbered packet walks in evpn-tenant-irb, found ${packetWalksCount}`);

const redCorpus = cat.subcategories.find((s) => s.id === 'evpn-vpc-multihoming').topics.map((t) => JSON.stringify(t)).join('\n');
let failureMatrixCount = 0;
for (let n = 1; n <= 25; n++) {
  const tag = `#${String(n).padStart(2, '0')}`;
  if (redCorpus.includes(tag)) failureMatrixCount++;
}
assert.equal(failureMatrixCount, 25, `Expected 25 numbered redundancy failure cases in evpn-vpc-multihoming, found ${failureMatrixCount}`);

// Verify sims, designs, migrations, panels
const select = (rows, prefix, n) => {
  const found = rows.filter((r) => r.id.startsWith(prefix));
  assert.equal(found.length, n, `Expected ${n} for ${prefix}, got ${found.length}`);
  assert.equal(new Set(found.map((r) => r.id)).size, n, `Duplicate IDs for ${prefix}`);
  return found;
};

const sims = select(TSHOOT_SIM_SCENARIOS, 'evpn-sim-', 40);
const designs = select(ARCHITECTURE_ASSIGNMENTS, 'arch-evpn-', 10);
const migIds = [
  'mig-evpn-l2-to-clos',
  'mig-evpn-vlan-to-vxlan',
  'mig-evpn-floodlearn-to-evpn',
  'mig-evpn-centralized-to-dist-gw',
  'mig-evpn-brownfield-dc-fabric'
];
const migrations = migIds.map((id) => {
  const m = MIGRATION_PROJECTS.find((r) => r.id === id);
  assert.ok(m, `Missing migration ${id}`);
  return m;
});
const panels = select(INTERVIEW_PANELS, 'evpn-panel-', 12);

// Verify UK and PL full parity + zero cliConfigs + zero Cyrillic in PL
for (const lang of ['uk', 'pl']) {
  const locale = LEARNING_I18N[lang];
  const ciscoLocale = locale.vendors.cisco;
  assert.ok(ciscoLocale.categories['evpn-vxlan-masterclass']?.name && ciscoLocale.categories['evpn-vxlan-masterclass']?.summary, `${lang} category`);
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

for (const p of panels) {
  assert.equal(new Set(p.topics).size, 4, `panel unique topics ${p.id}`);
  for (const tid of p.topics) assert.ok(ids.has(tid), `panel ${p.id} topic ${tid} missing in evpn5d2b-*`);
}

// Verify 3 enriched legacy EVPN lessons
for (const legId of ['vxlan-evpn-underlay-control-plane', 'vpc-anycast-vtep-border', 'sda-lisp-vxlan-architecture']) {
  const lt = cisco.categories.flatMap((c) => c.subcategories).flatMap((s) => s.topics).find((t) => t.id === legId);
  assert.ok(lt && lt.designBrief && lt.expected && lt.expected.includes('Simulated evidence'), `legacy EVPN ${legId}`);
  for (const lang of ['uk', 'pl']) {
    const tr = LEARNING_I18N[lang].vendors.cisco.topics[legId];
    assert.ok(tr && tr.designBrief && tr.expected, `${lang} legacy ${legId}`);
  }
}

// Verify 15 Python labs in LAB_CENTER_REGISTRY
const reg = LAB_REGISTRY_DATA;
const pyLabs = [
  'evpn-fabric-capacity', 'evpn-underlay-reachability', 'evpn-vtep-inventory',
  'evpn-vlan-vni-auditor', 'evpn-route-interpreter', 'evpn-rt-import-matrix',
  'evpn-tenant-isolation', 'evpn-mac-mobility', 'evpn-bum-replication',
  'evpn-arp-consistency', 'evpn-irb-packet-walk', 'evpn-mtu-calculator',
  'evpn-ecmp-health', 'evpn-overlay-health', 'evpn-migration-readiness'
];
for (const dir of pyLabs) {
  const entry = reg.find((e) => e.id === `lab-${dir}` || e.sourcePath === `labs/${dir}`);
  assert.ok(entry && entry.vendor === 'cisco' && entry.technology === 'VXLAN & BGP EVPN', `lab registry ${dir}`);
}
assert.ok(reg.some((e) => e.id === 'sim-evpn-tools' && e.route === '#/academy/evpn'), 'Missing sim-evpn-tools in LAB_REGISTRY_DATA');
assert.equal(pp.EVPN_10WEEK_TRACK.length, 10, 'EVPN_10WEEK_TRACK expected 10 weeks');
for (const w of pp.EVPN_10WEEK_TRACK) {
  assert.ok(w.week >= 301 && w.week <= 310 && w.lesson && w.task && w.followUp, `EVPN week ${w.week}`);
}
// Preserve legacy core12, sdwan8, nexus8
assert.equal(pp.PRACTICAL_WEEKS.length, 12);
assert.equal(pp.SDWAN_8WEEK_TRACK.length, 8);
assert.equal(pp.NEXUS_8WEEK_TRACK.length, 8);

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
  evpn10Weeks: pp.EVPN_10WEEK_TRACK.length
}));
