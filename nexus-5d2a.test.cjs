'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');

global.window = global;
for (const [, file] of fs.readFileSync('index.html', 'utf8').matchAll(/script defer src="(data\/[^"]+)"/g)) {
  require('./' + file);
}

const cisco = LEARNING_HUB.vendors.find((v) => v.id === 'cisco');
const cat = cisco.categories.find((c) => c.id === 'nexus-dc-masterclass');
assert.ok(cat, 'Missing cisco/nexus-dc-masterclass category');
assert.equal(cat.subcategories.length, 8, 'Expected 8 subcategories in nexus-dc-masterclass');

const topics = cat.subcategories.flatMap((s) => s.topics);
assert.equal(topics.length, 100, 'Expected 100 nx5d2a-* topics');
const ids = new Set(topics.map((t) => t.id));
assert.equal(ids.size, 100);

let comparisonTables = 0;
let cliBlocks = 0;
let qaBlocks = 0;
let tshootBlocks = 0;
for (const t of topics) {
  assert.ok(t.id.startsWith('nx5d2a-'), t.id);
  assert.ok(t.designBrief && t.designBrief.trim().length >= 40, t.id);
  assert.ok(t.expected && t.expected.includes('Simulated evidence'), t.id);
  cliBlocks += t.cliConfigs.length;
  qaBlocks += t.interviewQA.length;
  tshootBlocks += t.troubleshooting.length;
  if (t.comparisonTable) comparisonTables++;
}
assert.ok(comparisonTables >= 30, `Expected >=30 comparisonTables, got ${comparisonTables}`);
assert.ok(cliBlocks >= 200, `Expected >=200 CLI blocks, got ${cliBlocks}`);
assert.ok(qaBlocks >= 400, `Expected >=400 Q&As, got ${qaBlocks}`);
assert.ok(tshootBlocks >= 200, `Expected >=200 troubleshooting records, got ${tshootBlocks}`);

const select = (rows, prefix, n) => {
  const found = rows.filter((r) => r.id.startsWith(prefix));
  assert.equal(found.length, n, `Expected ${n} for ${prefix}, got ${found.length}`);
  assert.equal(new Set(found.map((r) => r.id)).size, n, `Duplicate IDs for ${prefix}`);
  return found;
};

const sims = select(TSHOOT_SIM_SCENARIOS, 'nexus-sim-', 35);
const designs = select(ARCHITECTURE_ASSIGNMENTS, 'arch-nexus-', 8);
const migIds = ['mig-nexus-cat-to-nx', 'mig-nexus-legacy-to-n9k', 'mig-nexus-stp-to-vpc', 'mig-nexus-10g-to-25g100g', 'mig-nexus-nxos-upgrade'];
const migrations = migIds.map((id) => {
  const m = MIGRATION_PROJECTS.find((r) => r.id === id);
  assert.ok(m, `Missing migration ${id}`);
  return m;
});
const panels = select(INTERVIEW_PANELS, 'nexus-panel-', 10);

for (const lang of ['en', 'uk', 'pl']) {
  const locale = lang === 'en' ? null : LEARNING_I18N[lang];
  if (locale) {
    const ciscoLocale = locale.vendors.cisco;
    assert.ok(ciscoLocale.categories['nexus-dc-masterclass']?.name && ciscoLocale.categories['nexus-dc-masterclass']?.summary, `${lang} category`);
    for (const s of cat.subcategories) {
      assert.ok(ciscoLocale.subcategories[s.id]?.name && ciscoLocale.subcategories[s.id]?.summary, `${lang} subcategory ${s.id}`);
    }
    for (const t of topics) {
      const tr = ciscoLocale.topics[t.id];
      assert.ok(tr, `${lang} missing full overlay ${t.id}`);
      assert.ok(tr.title && tr.title.trim() !== t.title.trim(), `${lang} title ${t.id}`);
      assert.ok(tr.designBrief && tr.designBrief.trim() !== t.designBrief.trim(), `${lang} designBrief ${t.id}`);
      assert.ok(!tr.cliConfigs, `${lang} forbidden cliConfigs ${t.id}`);
      assert.ok(tr.overview && tr.overview.trim() !== t.overview.trim(), `${lang} overview ${t.id}`);
      assert.ok(tr.expected && tr.expected.trim() !== t.expected.trim(), `${lang} expected ${t.id}`);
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
      if (lang === 'uk') assert.match(tr.overview, /[\u0400-\u04ff]/, `uk cyrillic ${t.id}`);
      if (lang === 'pl') assert.doesNotMatch(JSON.stringify(tr), /[\u0400-\u04ff]/, `pl cyrillic ${t.id}`);
    }
  }

  for (const [i, row] of sims.entries()) {
    assert.equal(row.id, 'nexus-sim-' + (259 + i));
    const sim = locale ? locale.tshootSim[row.id] : row;
    assert.ok(sim.title && sim.stage1.ticketSummary && sim.stage1.reportedTopology);
    for (const p of row.stage2Probes) {
      const probe = locale ? sim.stage2Probes[p.id] : p;
      assert.ok(probe.label && probe.analysis);
      if (!locale) assert.ok(probe.simulatedEvidence.includes('Simulated evidence'));
    }
    if (!locale) {
      assert.equal(row.stage3Hypotheses.filter((x) => x.isCorrect).length, 1);
      assert.equal(row.stage4Remediation.actions.filter((x) => x.isSafe).length, 1);
    }
    for (const items of [sim.stage3Hypotheses, sim.stage4Remediation.actions]) {
      assert.ok(Object.values(items).every((x) => x.label && x.feedback));
    }
    assert.ok(sim.stage4Remediation.riskWarning && sim.stage4Remediation.preventionSummary);
    if (!locale) assert.ok(sim.stage4Remediation.rollbackCommands && sim.stage4Remediation.verificationOutput);
  }

  const projects = locale?.academyProjects;
  for (const row of designs) {
    const d = locale ? projects.architectureAssignments[row.id] : row;
    assert.equal(d.gradingRubric.reduce((sum, c) => sum + c.weight, 0), 100);
    assert.ok(d.referenceSolution.hldSummary && d.referenceSolution.validationChecklist);
  }
  for (const row of migrations) {
    const m = locale ? projects.migrationProjects[row.id] : row;
    assert.equal(m.waves.length, 3);
    assert.ok(m.rollbackPlan && m.waves.every((w) => w.steps.length && w.exitCriteria));
  }
  for (const row of panels) {
    const p = locale ? locale.interviewPanels[row.id] : row;
    assert.ok(p.brief && p.answer);
    assert.equal(new Set(p.topics).size, 4);
    for (const id of p.topics) assert.ok(ids.has(id), id);
  }
}

const pyLabs = [
  'nexus-capacity-planner', 'nexus-vpc-consistency', 'nexus-vpc-failure-matrix', 'nexus-lacp-analyzer',
  'nexus-vlan-trunk-auditor', 'nexus-optical-budget', 'nexus-interface-errors', 'nexus-mac-movement',
  'nexus-routing-health', 'nexus-hardware-inventory', 'nexus-upgrade-readiness', 'nexus-config-drift'
];
for (const dir of pyLabs) {
  assert.ok(fs.statSync(`labs/${dir}`).isDirectory(), dir);
  assert.ok(LAB_REGISTRY_DATA.some((e) => e.sourcePath === `labs/${dir}` && e.status === 'AVAILABLE NOW'), `Missing registry entry for ${dir}`);
}
assert.ok(LAB_REGISTRY_DATA.some((e) => e.id === 'sim-nexus-tools' && e.route === '#/academy/nexus'), 'Missing sim-nexus-tools in LAB_REGISTRY_DATA');

const pp = require('./practical-path.js');
assert.equal(pp.NEXUS_8WEEK_TRACK.length, 8);
for (const week of pp.NEXUS_8WEEK_TRACK) {
  assert.ok(week.lesson.startsWith('#/'), week.lesson);
  for (const [dir] of week.task.matchAll(/labs\/nexus-[a-z-]+/g)) {
    assert.ok(fs.statSync(dir).isDirectory(), dir);
  }
}

console.log(JSON.stringify({
  status: 'PASS',
  topics: topics.length,
  subcategories: cat.subcategories.length,
  comparisonTables,
  cliBlocks,
  qaBlocks,
  tshootBlocks,
  sims: sims.length,
  designs: designs.length,
  migrations: migrations.length,
  panels: panels.length,
  pyLabs: pyLabs.length,
  nexus8Weeks: pp.NEXUS_8WEEK_TRACK.length
}));
