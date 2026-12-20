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
  if (locale) for (const t of topics) {
    const summary = locale.vendors.cisco.topicSummaries[t.id]
    assert.ok(summary.title && summary.title !== t.title,t.id)
    assert.ok(summary.designBrief && summary.designBrief !== t.designBrief,t.id)
    if (lang==='pl') assert.doesNotMatch(JSON.stringify(summary),/[\u0400-\u04ff]/)
  }
}
for (const lab of select(LAB_REGISTRY_DATA,'sdwan-topo-',14)) {
  assert.equal(lab.artifacts.length,2)
  for(const file of lab.artifacts) assert.ok(fs.statSync(file).isFile(),file)
}
console.log('QA2 registry checks passed. Catalog summaries do not count as complete lessons.')
const track = require('./practical-path.js').SDWAN_8WEEK_TRACK
assert.equal(track.length,8)
for (const week of track) {
  assert.equal(week.lesson,'#/academy/sdwan')
  for(const [dir] of week.task.matchAll(/labs\/sdwan-[a-z-]+/g)) assert.ok(fs.statSync(dir).isDirectory(),dir)
}
