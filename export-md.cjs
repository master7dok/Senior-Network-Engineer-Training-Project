// Reproducible combined English Knowledge Base & Academy Markdown exporter.
// Usage: node export-md.cjs [--out <path>] [--desktop]
const fs = require('fs');
const os = require('os');
const vm = require('vm');
const path = require('path');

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
const ctx = vm.createContext({ window: {}, navigator: { language: 'en' }, document: {} });
ctx.window = ctx;
for (const f of scripts) {
  vm.runInContext(fs.readFileSync(path.join(repoRoot, f), 'utf8'), ctx, { filename: f });
}

const hub = ctx.LEARNING_HUB;
const out = [];
const w = (s = '') => out.push(s);
const escCell = s => String(s ?? '').replace(/\r?\n/g, ' ').replace(/\|/g, '\\|');

w('# Senior Network Engineer Hub — Complete English Knowledge Base & Academy Reference');
w('');
w(`- **Generated:** ${new Date().toISOString().slice(0, 10)}`);
w(`- **Language:** English (Canonical Source)`);
w(`- **Vendors / Domains:** ${hub.vendors.length}`);

let totalTopics = 0;
for (const v of hub.vendors) for (const c of v.categories) for (const s of c.subcategories) totalTopics += s.topics.length;
w(`- **Total Deep-Dive Topics:** ${totalTopics}`);
w(`- **Cross-Vendor Production Incidents (\`PHASE_CASES\`):** ${(ctx.PHASE_CASES || []).length}`);
w(`- **Role-Based Interview Tracks (\`ENGINEERING_ROLES\`):** ${(ctx.ENGINEERING_ROLES || []).length}`);
w(`- **Role Deck Prompts (\`ROLE_DECK\`):** ${(ctx.ROLE_DECK || []).length}`);
w(`- **Timed Interview Panels (\`INTERVIEW_PANELS\`):** ${(ctx.INTERVIEW_PANELS || []).length}`);
w(`- **Diagnostic Quiz Questions (\`DIAGNOSTICS\`):** ${(ctx.DIAGNOSTICS || []).length}`);
w(`- **4-Stage Troubleshooting-First Simulator (\`TSHOOT_SIM_SCENARIOS\`):** ${(ctx.TSHOOT_SIM_SCENARIOS || []).length}`);
w(`- **PAN-OS Extended Missions (\`PAN_ADVANCED_EXERCISES\`):** ${(ctx.PAN_ADVANCED_EXERCISES || []).length}`);
w(`- **Architecture / Migration / Config Reviews:** ${(ctx.ARCHITECTURE_ASSIGNMENTS || []).length} / ${(ctx.MIGRATION_PROJECTS || []).length} / ${(ctx.CONFIG_REVIEWS || []).length}`);
w(`- **English Leadership Phrasebook Scenarios (\`ENGLISH_LEADERSHIP_PHRASEBOOK\`):** ${(ctx.ENGLISH_LEADERSHIP_PHRASEBOOK || []).length}`);
w('');
w('---');
w('');
w('## Table of Contents');
w('');
w('1. [12-Week Study Roadmap](#part-1--12-week-study-roadmap)');
w(`2. [Vendor & Core Engineering Knowledge Base (All ${hub.vendors.length} Modules / ${totalTopics} Topics)](#part-2--vendor--core-engineering-knowledge-base)`);
for (let i = 0; i < hub.vendors.length; i++) {
  const v = hub.vendors[i];
  const cnt = v.categories.reduce((a, c) => a + c.subcategories.reduce((b, s) => b + s.topics.length, 0), 0);
  w(`   - ${i + 1}. **${v.name}** (\`${v.id}\`, ${cnt} topics)`);
}
w('3. [Academy Practice Tracks, Labs, Quizzes & Assessments (Additional Material)](#part-3--academy-practice-tracks-quizzes--assessments)');
w('   - [Cross-Vendor Technical Glossary](#cross-vendor-technical-glossary)');
w('   - [Cisco ENCOR Simulated Traces](#cisco-encor-simulated-traces)');
w('   - [Evidence Reviews / Field Assessments](#evidence-reviews--field-assessments)');
w(`   - [Timed Interview Panels (${(ctx.INTERVIEW_PANELS || []).length} Panels)](#timed-interview-panels)`);
w(`   - [Diagnostic Quiz Bank (${(ctx.DIAGNOSTICS || []).length} Questions)](#diagnostic-quiz-bank-${(ctx.DIAGNOSTICS || []).length}-questions)`);
w(`   - [Role Deck (${(ctx.ROLE_DECK || []).length} Interview Prompts)](#role-deck-${(ctx.ROLE_DECK || []).length}-interview-prompts)`);
w(`   - [Role-Based Senior & Principal Interview Tracks (${(ctx.ENGINEERING_ROLES || []).length} Tracks)](#role-based-senior--principal-interview-tracks)`);
w('   - [English Technical & Architecture Leadership Phrasebook](#english-technical--architecture-leadership-phrasebook)');
w('   - [Troubleshooting-First Simulator (4-Stage Branching Scenarios)](#troubleshooting-first-simulator-4-stage-branching-scenarios)');
w('   - [PAN-OS 30-Day Practice Sequence](#pan-os-30-day-practice-sequence)');
w('   - [PAN-OS Extended Missions (31–45)](#pan-os-extended-missions-3145)');
w('   - [Enterprise Architecture Assignments, Migration Projects & Config Reviews](#enterprise-architecture-assignments-migration-projects--config-reviews)');
w('   - [12-Week Practical Assignments & Capstones](#12-week-practical-assignments--capstones)');
w('   - [Fortinet Academy Extensions](#fortinet-academy-extensions)');
w(`   - [All ${(ctx.PHASE_CASES || []).length} Cross-Vendor Production Incident Cases (\`PHASE_CASES\`)](#all-${(ctx.PHASE_CASES || []).length}-cross-vendor-production-incident-cases)`);
w('   - [Downloadable Executable Lab Packages (`labs/`)](#downloadable-executable-lab-packages)');
w('   - [Competency Readiness Matrix (14 Domains x 5 Dimensions) & Career Guide](#competency-readiness-matrix--career-guide)');
w('');
w('---');
w('');

// PART 1: ROADMAP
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

// PART 2: ALL VENDORS & TOPICS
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
    w(`### Category: ${cat.name} (\`${cat.id}\`)`);
    if (cat.summary) w('', cat.summary);
    w('');

    for (const sub of cat.subcategories) {
      w(`#### Subcategory: ${sub.name} (\`${sub.id}\`)`);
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

// PART 3: ACADEMY & ADDITIONAL TESTS
w('## Part 3 — Academy Practice Tracks, Quizzes & Assessments');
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
    w(`  - **Prevention:** ${sc.stage4Remediation.preventionSummary}`);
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
  w('- **Deliverables:** ' + (a.deliverables || []).join(' | '));
  w(`- **Reference Solution:** ${a.referenceSolution?.hldSummary || ''}`);
  w('');
}
for (const m of ctx.MIGRATION_PROJECTS || []) {
  w(`#### Migration Project: ${m.title} (\`${m.id}\` · ${m.sourcePlatform} -> ${m.targetPlatform})`);
  w(`- **Scope & Risk:** ${m.scopeAndRisk}`);
  w(`- **Rollback:** ${m.rollbackPlan}`);
  w('');
}
for (const cr of ctx.CONFIG_REVIEWS || []) {
  w(`#### Flawed Config Review: ${cr.title} (\`${cr.id}\` · ${cr.hiddenDefectsCount} defects)`);
  w(`- **Context:** ${cr.businessContext}`);
  w('```text');
  w(cr.flawedConfig);
  w('```');
  for (const d of cr.defectsAnalysis || []) w(`- **${d.defect}:** ${d.impact}`);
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

w('### Downloadable Executable Lab Packages');
w('');
const labsRoot = path.join(repoRoot, 'labs');
if (fs.existsSync(labsRoot)) {
  const labDirs = fs.readdirSync(labsRoot, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name)
    .sort();
  for (const dir of labDirs) {
    const readmePath = path.join(labsRoot, dir, 'README.md');
    if (fs.existsSync(readmePath)) {
      w(`#### Lab Package: \`labs/${dir}/\``);
      w('');
      w(fs.readFileSync(readmePath, 'utf8').trim());
      w('');
      w('---');
      w('');
    }
  }
}

w('### Competency Readiness Matrix & Career Guide');
w('');
w('**14 Domains x 5 Competence Dimensions** (marking a topic complete never auto-awards competence):');
w('- **Domains:** Enterprise Networking, Routing & Switching, Firewall Engineering, Palo Alto, Fortinet, Aruba, Network Security, Cloud Networking, Data Center Networking, Automation, Industrial Networking, Technical Leadership, Architecture Design, English Technical Communication.');
w('- **Dimensions:** Theoretical | Configuration | Troubleshooting | Architecture | Production Proof.');
w('');

fs.writeFileSync(outFile, out.join('\n'), 'utf8');
const stats = fs.statSync(outFile);
console.log('EXPORTED:', outFile, 'lines=' + out.length, 'sizeMB=' + (stats.size / (1024 * 1024)).toFixed(2));
