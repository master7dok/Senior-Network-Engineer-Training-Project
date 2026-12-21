const fs = require('node:fs')
const assert = require('node:assert/strict')
global.window = global
for (const [, file] of fs.readFileSync('index.html','utf8').matchAll(/script defer src="(data\/[^"]+)"/g)) require('./'+file)
const topics = LEARNING_HUB.vendors.find(v=>v.id==='cisco').categories
  .flatMap(c=>c.subcategories.flatMap(s=>s.topics)).filter(t=>t.id.startsWith('sdwan5d1-'))
const ids = new Set(topics.map(t=>t.id))
assert.equal(ids.size,125)
const select = (rows,prefix,n) => {
  const found = rows.filter(r=>r.id.startsWith(prefix))
  assert.equal(found.length,n)
  assert.equal(new Set(found.map(r=>r.id)).size,n)
  return found
}
const sims = select(TSHOOT_SIM_SCENARIOS,'sdwan-sim-',40)
const designs = select(ARCHITECTURE_ASSIGNMENTS,'arch-sdwan-',8)
const migrations = select(MIGRATION_PROJECTS,'mig-sdwan-',5)
const panels = select(INTERVIEW_PANELS,'sdwan-panel-',10)
for (const lang of ['en','uk','pl']) {
  const locale = lang==='en' ? null : LEARNING_I18N[lang]
  const projects = locale?.academyProjects
  for (const [i,row] of sims.entries()) {
    assert.equal(row.id,'sdwan-sim-'+(219+i))
    const sim = locale ? locale.tshootSim[row.id] : row
    assert.ok(sim.title && sim.stage1.ticketSummary && sim.stage1.reportedTopology)
    for (const p of row.stage2Probes) {
      const probe = locale ? sim.stage2Probes[p.id] : p
      assert.ok(probe.label && probe.analysis && probe.simulatedEvidence.includes('Simulated evidence'))
    }
    for (const [items,prop] of [[sim.stage3Hypotheses,'isCorrect'],[sim.stage4Remediation.actions,'isSafe']]) {
      assert.equal(Object.values(items).filter(x=>x[prop]).length,1)
      assert.ok(Object.values(items).every(x=>x.label && x.feedback))
    }
    assert.ok(sim.stage4Remediation.rollbackCommands && sim.stage4Remediation.verificationOutput)
  }
  for (const row of designs) {
    const d = locale ? projects.architectureAssignments[row.id] : row
    assert.equal(d.gradingRubric.reduce((sum,c)=>sum+c.weight,0),100)
    assert.ok(d.referenceSolution.hldSummary && d.referenceSolution.validationChecklist)
  }
  for (const row of migrations) {
    const m = locale ? projects.migrationProjects[row.id] : row
    assert.equal(m.waves.length,3)
    assert.ok(m.rollbackPlan && m.waves.every(w=>w.steps.length && w.exitCriteria))
  }
  for (const row of panels) {
    const p = locale ? locale.interviewPanels[row.id] : row
    assert.ok(p.brief && p.answer)
    assert.equal(new Set(p.topics).size,4)
    for (const id of p.topics) assert.ok(ids.has(id),id)
  }
  if (locale) {
    const ciscoLocale = locale.vendors.cisco
    const cat = LEARNING_HUB.vendors.find(v => v.id === 'cisco').categories.find(x => x.id === 'sdwan-expert-masterclass')
    assert.ok(ciscoLocale.categories['sdwan-expert-masterclass']?.name && ciscoLocale.categories['sdwan-expert-masterclass']?.summary, lang + ' category')
    for (const s of cat.subcategories) {
      assert.ok(ciscoLocale.subcategories[s.id]?.name && ciscoLocale.subcategories[s.id]?.summary, lang + ' subcategory ' + s.id)
    }
    for (const t of topics) {
      const summary = ciscoLocale.topicSummaries[t.id]
      assert.ok(summary.title && summary.title !== t.title, t.id)
      assert.ok(summary.designBrief && summary.designBrief !== t.designBrief, t.id)
      const tr = ciscoLocale.topics[t.id]
      assert.ok(tr, lang + ' missing full overlay ' + t.id)
      assert.equal(tr.title, summary.title, lang + ' title vs summary ' + t.id)
      assert.equal(tr.designBrief, summary.designBrief, lang + ' designBrief vs summary ' + t.id)
      assert.ok(!tr.cliConfigs, lang + ' forbidden cliConfigs ' + t.id)
      assert.ok(tr.overview && tr.overview.trim() !== t.overview.trim(), lang + ' overview ' + t.id)
      assert.ok(tr.expected && tr.expected.trim() !== t.expected.trim(), lang + ' expected ' + t.id)
      assert.equal(tr.keyConcepts?.length, t.keyConcepts.length, lang + ' keyConcepts ' + t.id)
      assert.equal(tr.architectureDetails?.length, t.architectureDetails.length, lang + ' archDetails ' + t.id)
      assert.equal(tr.cliTitles?.length, t.cliConfigs.length, lang + ' cliTitles ' + t.id)
      assert.equal(tr.troubleshooting?.length, t.troubleshooting.length, lang + ' tshoot ' + t.id)
      tr.troubleshooting.forEach((ts, idx) => {
        assert.equal(ts.causes?.length, t.troubleshooting[idx].causes.length, lang + ' tshoot causes ' + t.id)
        assert.equal(ts.resolution?.length, t.troubleshooting[idx].resolution.length, lang + ' tshoot res ' + t.id)
      })
      assert.equal(tr.labExercise?.objectives?.length, t.labExercise.objectives.length, lang + ' lab obj ' + t.id)
      assert.equal(tr.labExercise?.steps?.length, t.labExercise.steps.length, lang + ' lab steps ' + t.id)
      assert.equal(tr.interviewQA?.length, t.interviewQA.length, lang + ' interviewQA ' + t.id)
      if (t.comparisonTable) {
        assert.equal(tr.comparisonTable?.headers?.length, t.comparisonTable.headers.length, lang + ' table headers ' + t.id)
        assert.equal(tr.comparisonTable?.rows?.length, t.comparisonTable.rows.length, lang + ' table rows ' + t.id)
      }
      if (lang === 'uk') assert.match(tr.overview, /[\u0400-\u04ff]/, 'uk cyrillic ' + t.id)
      if (lang === 'pl') assert.doesNotMatch(JSON.stringify({ summary, tr }), /[\u0400-\u04ff]/, 'pl cyrillic ' + t.id)
    }
  }
}
for (const lab of select(LAB_REGISTRY_DATA,'sdwan-topo-',14)) {
  assert.equal(lab.artifacts.length,2)
  for(const file of lab.artifacts) assert.ok(fs.statSync(file).isFile(),file)
}
console.log('QA2 registry and 125-topic UK/PL overlay checks passed.')
const track = require('./practical-path.js').SDWAN_8WEEK_TRACK
assert.equal(track.length,8)
for (const week of track) {
  assert.equal(week.lesson,'#/academy/sdwan')
  for(const [dir] of week.task.matchAll(/labs\/sdwan-[a-z-]+/g)) assert.ok(fs.statSync(dir).isDirectory(),dir)
}
