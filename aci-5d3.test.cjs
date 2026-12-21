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
const cat = cisco.categories.find((c) => c.id === 'aci-expert-masterclass');
assert.ok(cat, 'Missing cisco/aci-expert-masterclass category');
assert.equal(cat.subcategories.length, 10, `Expected 10 subcategories in aci-expert-masterclass, got ${cat.subcategories.length}`);

const expectedSubs = [
  ['aci-architecture-fabric', 12],
  ['aci-apic-management', 12],
  ['aci-fabric-access-policies', 14],
  ['aci-tenants-vrf-bd-epg', 15],
  ['aci-contracts-microseg', 15],
  ['aci-endpoints-forwarding', 14],
  ['aci-l3out-external', 15],
  ['aci-vmm-firewalls-services', 10],
  ['aci-multipod-multisite', 10],
  ['aci-ops-automation-lifecycle', 13]
];
for (const [subId, count] of expectedSubs) {
  const s = cat.subcategories.find((x) => x.id === subId);
  assert.ok(s, `Missing subcategory ${subId}`);
  assert.equal(s.topics.length, count, `Subcategory ${subId} expected ${count}, got ${s.topics.length}`);
}

const topics = cat.subcategories.flatMap((s) => s.topics);
assert.equal(topics.length, 130, `Expected 130 aci5d3-* topics, got ${topics.length}`);
const ids = new Set(topics.map((t) => t.id));
assert.equal(ids.size, 130, 'Duplicate topic IDs inside aci-expert-masterclass');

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
  assert.ok(t.id.startsWith('aci5d3-'), t.id);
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

assert.equal(comparisonTables, 130, `Expected 130 comparisonTables, got ${comparisonTables}`);
assert.ok(cliBlocks >= 260, `Expected >=260 CLI blocks, got ${cliBlocks}`);
assert.equal(qaBlocks, 520, `Expected 520 unique Q&As, got ${qaBlocks}`);
assert.equal(tshootBlocks, 260, `Expected 260 unique tshoot symptoms, got ${tshootBlocks}`);

const countTagged = (subId, prefix, target) => {
  const corpus = cat.subcategories.find((s) => s.id === subId).topics.map((t) => JSON.stringify(t)).join('\n');
  let count = 0;
  for (let n = 1; n <= target; n++) {
    const tag = `${prefix} #${String(n).padStart(2, '0')}`;
    if (corpus.includes(tag)) count++;
  }
  assert.equal(count, target, `Expected ${target} ${prefix} in ${subId}, found ${count}`);
  return count;
};

const connectionWorkflows = countTagged('aci-fabric-access-policies', 'ACI Connection Workflow', 15);
const contractExercises = countTagged('aci-contracts-microseg', 'ACI Contract Policy Exercise', 25);
const packetWalks = countTagged('aci-endpoints-forwarding', 'ACI Packet Walk', 30);
const l3outBlueprints = countTagged('aci-l3out-external', 'ACI L3Out Blueprint', 10);

const select = (rows, prefix, n) => {
  const found = rows.filter((r) => r.id.startsWith(prefix));
  assert.equal(found.length, n, `Expected ${n} for ${prefix}, got ${found.length}`);
  assert.equal(new Set(found.map((r) => r.id)).size, n, `Duplicate IDs for ${prefix}`);
  return found;
};

const sims = select(TSHOOT_SIM_SCENARIOS, 'aci-sim-', 50);
for (let idNum = 374; idNum <= 423; idNum++) {
  assert.ok(sims.some((s) => s.id === `aci-sim-${idNum}`), `Missing aci-sim-${idNum}`);
}
const designs = select(ARCHITECTURE_ASSIGNMENTS, 'arch-aci-', 12);
const migIds = [
  'mig-aci-campus-vlans-to-aci',
  'mig-aci-nexus-vpc-to-aci',
  'mig-aci-nxos-vxlan-to-aci',
  'mig-aci-vmware-brownfield',
  'mig-aci-firewall-pbr-cutover',
  'mig-aci-external-bgp-to-l3out',
  'mig-aci-vlancentric-to-appcentric',
  'mig-aci-hw-sw-lifecycle-refresh'
];
const migrations = migIds.map((id) => {
  const m = MIGRATION_PROJECTS.find((r) => r.id === id);
  assert.ok(m, `Missing migration ${id}`);
  return m;
});
const panels = select(INTERVIEW_PANELS, 'aci-panel-', 15);
for (let pNum = 123; pNum <= 137; pNum++) {
  assert.ok(panels.some((p) => p.id.startsWith(`aci-panel-${pNum}`)), `Missing aci-panel-${pNum}`);
}

const POLISH_DIACRITIC_RE = /[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/;

// Verify UK and PL full parity + zero cliConfigs + zero Cyrillic in PL
for (const lang of ['uk', 'pl']) {
  const locale = LEARNING_I18N[lang];
  const ciscoLocale = locale.vendors.cisco;
  assert.ok(ciscoLocale.categories['aci-expert-masterclass']?.name && ciscoLocale.categories['aci-expert-masterclass']?.summary, `${lang} category`);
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
    if (lang === 'pl') {
      assert.doesNotMatch(JSON.stringify(tr), /[\u0400-\u04ff]/, `pl cyrillic leak ${t.id}`);
      assert.match(tr.overview, POLISH_DIACRITIC_RE, `pl diacritics missing ${t.id}`);
    }
  }
  for (const sc of sims) {
    const tr = locale.tshootSim[sc.id];
    assert.ok(tr && tr.title && tr.stage1?.ticketSummary, `${lang} sim ${sc.id}`);
    if (lang === 'uk') assert.match(tr.title + tr.stage1.ticketSummary, /[\u0400-\u04ff]/, `uk sim cyrillic ${sc.id}`);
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
  for (const p of panels) {
    const tr = locale.interviewPanels?.[p.id];
    assert.ok(tr && tr.title && tr.brief && tr.answer, `${lang} panel ${p.id}`);
    if (lang === 'pl') assert.doesNotMatch(JSON.stringify(tr), /[\u0400-\u04ff]/, `pl panel cyrillic ${p.id}`);
  }
}

const allHubIds = new Set(LEARNING_HUB.vendors.flatMap((v) => v.categories).flatMap((c) => c.subcategories).flatMap((s) => s.topics).map((t) => t.id));
for (const p of panels) {
  assert.equal(new Set(p.topics).size, 4, `panel unique topics ${p.id}`);
  for (const tid of p.topics) assert.ok(allHubIds.has(tid), `panel ${p.id} topic ${tid} missing in LEARNING_HUB topics`);
}

// Verify 4 enriched legacy ACI lessons
for (const legacyId of ['cisco-aci-multipod-l3out', 'aci-arp', 'aci-contract', 'aci-l3out']) {
  const lt = cisco.categories.flatMap((c) => c.subcategories).flatMap((s) => s.topics).find((t) => t.id === legacyId);
  assert.ok(lt && lt.designBrief && lt.expected && lt.expected.includes('Simulated evidence'), `legacy ${legacyId} enriched`);
  for (const lang of ['uk', 'pl']) {
    const tr = LEARNING_I18N[lang].vendors.cisco.topics[legacyId];
    assert.ok(tr && tr.designBrief && tr.expected && !tr.cliConfigs, `${lang} legacy ${legacyId}`);
  }
}

// Verify 18 Python labs + workbench in LAB_REGISTRY_DATA (205 total)
const reg = LAB_REGISTRY_DATA;
assert.equal(reg.length, 205, `Expected 205 entries in LAB_REGISTRY_DATA, got ${reg.length}`);
const pyLabs = [
  'aci-fabric-inventory', 'aci-apic-cluster-health', 'aci-managed-object-parser',
  'aci-dn-relationship-validator', 'aci-vlan-pool-auditor', 'aci-access-policy-checker',
  'aci-epg-binding-validator', 'aci-tenant-dependency-map', 'aci-bd-subnet-auditor',
  'aci-contract-matrix', 'aci-filter-validator', 'aci-endpoint-reconciliation',
  'aci-mac-movement', 'aci-l3out-routing', 'aci-external-epg-classifier',
  'aci-config-drift', 'aci-migration-readiness', 'aci-fault-timeline'
];
for (const dir of pyLabs) {
  const entry = reg.find((e) => e.id === `lab-${dir}` || e.sourcePath === `labs/${dir}`);
  assert.ok(entry && entry.vendor === 'cisco' && entry.technology === 'Cisco ACI', `lab registry ${dir}`);
}
assert.ok(reg.some((e) => e.id === 'sim-aci-tools' && e.route === '#/academy/aci'), 'Missing sim-aci-tools in LAB_REGISTRY_DATA');

assert.equal(pp.ACI_10WEEK_TRACK.length, 10, 'ACI_10WEEK_TRACK expected 10 weeks');
for (const w of pp.ACI_10WEEK_TRACK) {
  assert.ok(w.week >= 501 && w.week <= 510 && w.lesson && w.task && w.followUp, `ACI week ${w.week}`);
}
// Preserve legacy tracks unchanged
assert.equal(pp.PRACTICAL_WEEKS.length, 12);
assert.equal(pp.SDWAN_8WEEK_TRACK.length, 8);
assert.equal(pp.NEXUS_8WEEK_TRACK.length, 8);
assert.equal(pp.EVPN_10WEEK_TRACK.length, 10);
assert.equal(pp.MULTISITE_8WEEK_TRACK.length, 8);

const pyOut = execFileSync(process.env.PYTHON || 'python', ['-B', '-c', 'import json,sys; print(sys.version_info[:2])'], {
  encoding: 'utf8',
  env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1' }
});
assert.ok(pyOut);

console.log(JSON.stringify({
  status: 'PASS',
  topics: topics.length,
  subcategories: cat.subcategories.length,
  comparisonTables,
  cliBlocks,
  qaBlocks,
  tshootBlocks,
  connectionWorkflows,
  contractExercises,
  packetWalks,
  l3outBlueprints,
  maxOverviewSimilarity,
  maxSimPair,
  sims: sims.length,
  designs: designs.length,
  migrations: migrations.length,
  panels: panels.length,
  pyLabs: pyLabs.length,
  labRegistryTotal: reg.length,
  aci10Weeks: pp.ACI_10WEEK_TRACK.length
}));
