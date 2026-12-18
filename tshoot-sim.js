// Offline 4-stage branching Troubleshooting-First Diagnosis Engine.
// Relies only on window.TSHOOT_SIM_SCENARIOS; zero network/fetch calls (100% file:// compatible).
window.renderTshootSim = function (root, state, esc) {
  if (!root) return;

  const safeEsc = typeof esc === 'function'
    ? esc
    : v => String(v ?? '').replace(/[&<>"']/g, ch => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[ch]));

  const scenarios = Array.isArray(window.TSHOOT_SIM_SCENARIOS) ? window.TSHOOT_SIM_SCENARIOS : [];
  if (!scenarios.length) {
    root.innerHTML = '<article><p id="notice" role="status">No troubleshooting scenarios loaded.</p></article>';
    return;
  }

  const lang = (state && (state.lang === 'uk' || state.lang === 'pl')) ? state.lang : 'en';
  const uiBundle = window.LEARNING_I18N && window.LEARNING_I18N.tshootUi;
  const uiStrings = Object.assign(
    {
      selectLabel: 'Troubleshooting Incident',
      resetBtn: 'Reset Scenario',
      storageUnavailable: 'Local storage unavailable; progress kept for current session.',
      defaultNotice: 'Stage 1: Read only the incomplete symptom below before choosing diagnostic probes.',
      stage1Title: 'Stage 1 · Incomplete Incident Symptom',
      incidentLabel: 'Incident:',
      severityLabel: 'Severity:',
      domainLabel: 'Domain:',
      reportedSymptomLabel: 'Reported Symptom:',
      reportedTopologyLabel: 'Known Topology & Scope:',
      constraintsLabel: 'Operational Constraints:',
      startStage2Btn: 'Start Stage 2: Select Diagnostic Probes',
      stage2Title: 'Stage 2 · Branching Diagnostic Probes (Simulated Evidence)',
      triageClockLabel: 'Simulated Triage Clock:',
      elapsedMinLabel: 'min elapsed',
      probesRunLabel: 'Probes Run:',
      unhelpfulProbesLabel: 'MTTR-Wasting Probes:',
      highSignalSummary: 'High-Signal Evidence',
      lowSignalSummary: 'Unhelpful / MTTR-Wasting Probe (+{min} min)',
      commandExecutedLabel: 'Command Executed:',
      observedOutputLabel: 'Observed Output (Simulated evidence):',
      diagnosticAnalysisLabel: 'Diagnostic Analysis:',
      emptyProbesHint: 'Select at least one discriminating diagnostic probe above to collect simulated evidence.',
      startStage3Btn: 'Advance to Stage 3: Select Root Cause Hypothesis',
      stage3Title: 'Stage 3 · Root Cause Hypothesis Selection',
      stage3Prompt: 'Compare the Stage 2 simulated evidence against each candidate root cause before authorizing remediation.',
      confirmedRootCause: 'Confirmed Root Cause',
      rejectedHypothesis: 'Rejected Hypothesis',
      stage4Title: 'Stage 4 · Safe Corrective Action, Verification & Prevention',
      stage4Prompt: 'Select the safe corrective engineering action honoring all preconditions and production constraints:',
      approvedSafeAction: 'Approved Safe Action',
      riskyIncompleteAction: 'Risky / Incomplete Action',
      runbookSummary: 'Preconditions, Safe Configuration, Rollback & Prevention Runbook',
      preconditionsHeading: 'Preconditions',
      riskWarningLabel: 'Operational Risk Warning:',
      fixHeading: 'Corrective Configuration / Procedure',
      rollbackHeading: 'Deterministic Rollback Procedure',
      verificationHeading: 'Post-Change Verification (Simulated evidence)',
      preventionHeading: 'Prevention & Architecture Hardening',
      debriefLabel: 'Incident Triage Debrief:',
      totalMttrLabel: 'Total Simulated MTTR',
      unhelpfulCountLabel: 'Unhelpful Probes',
      hypAttemptsLabel: 'Hypothesis Attempts',
      fixAttemptsLabel: 'Safe Fix Attempts',
      noticeStage2Unlocked: 'Stage 2 unlocked: Choose discriminating probes while avoiding MTTR-wasting guesses.',
      noticeLowSignal: 'Low-signal probe (+{min} min MTTR): review why it failed to isolate the fault, then pick a discriminating probe.',
      noticeHighSignal: 'High-signal evidence collected (+{min} min). Review the simulated output before advancing to Stage 3.',
      noticeEvidenceGate: 'Evidence gate: Run at least one high-signal diagnostic probe before locking a root cause hypothesis.',
      noticeStage3Unlocked: 'Stage 3 unlocked: Select the root cause hypothesis strictly supported by your Stage 2 evidence.',
      noticeHypConfirmed: 'Root cause confirmed! Stage 4 unlocked: select the safe corrective action and review rollback/prevention.',
      noticeHypRejected: 'Hypothesis contradicts Stage 2 evidence (+4 min MTTR). Inspect the rejection note and re-evaluate.',
      noticeComplete: 'Scenario complete: Safe remediation, deterministic rollback, verification, and prevention runbook unlocked.',
      noticeUnsafeAction: 'Unsafe or incomplete action rejected (+5 min MTTR). Review operational risk feedback.'
    },
    (uiBundle && uiBundle.en) || {},
    (uiBundle && uiBundle[lang]) || {}
  );
  const trUi = (key, vars) => {
    let txt = uiStrings[key] || key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        txt = txt.replaceAll('{' + k + '}', String(v));
      }
    }
    return txt;
  };
  const simOverlayMap = (window.LEARNING_I18N && window.LEARNING_I18N[lang] && window.LEARNING_I18N[lang].tshootSim) || {};
  const localizeScenario = sc => {
    const ov = lang === 'en' ? null : simOverlayMap[sc.id];
    if (!ov) return sc;
    return {
      ...sc,
      title: ov.title || sc.title,
      severity: ov.severity || sc.severity,
      stage1: {
        ...sc.stage1,
        ticketSummary: (ov.stage1 && ov.stage1.ticketSummary) || sc.stage1.ticketSummary,
        reportedTopology: (ov.stage1 && ov.stage1.reportedTopology) || sc.stage1.reportedTopology,
        initialConstraints: (ov.stage1 && ov.stage1.initialConstraints) || sc.stage1.initialConstraints
      },
      stage2Probes: sc.stage2Probes.map(p => {
        const po = ov.stage2Probes && ov.stage2Probes[p.id];
        return po ? { ...p, label: po.label || p.label, analysis: po.analysis || p.analysis } : p;
      }),
      stage3Hypotheses: sc.stage3Hypotheses.map(h => {
        const ho = ov.stage3Hypotheses && ov.stage3Hypotheses[h.id];
        return ho ? { ...h, label: ho.label || h.label, feedback: ho.feedback || h.feedback } : h;
      }),
      stage4Remediation: {
        ...sc.stage4Remediation,
        actions: sc.stage4Remediation.actions.map(a => {
          const ao = ov.stage4Remediation && ov.stage4Remediation.actions && ov.stage4Remediation.actions[a.id];
          return ao ? { ...a, label: ao.label || a.label, feedback: ao.feedback || a.feedback } : a;
        }),
        preconditions: (ov.stage4Remediation && Array.isArray(ov.stage4Remediation.preconditions) && ov.stage4Remediation.preconditions.length)
          ? ov.stage4Remediation.preconditions
          : sc.stage4Remediation.preconditions,
        riskWarning: (ov.stage4Remediation && ov.stage4Remediation.riskWarning) || sc.stage4Remediation.riskWarning,
        preventionSummary: (ov.stage4Remediation && ov.stage4Remediation.preventionSummary) || sc.stage4Remediation.preventionSummary || (ov.stage4Remediation && ov.stage4Remediation.riskWarning) || sc.stage4Remediation.riskWarning || ''
      }
    };
  };

  const STORAGE_KEY = 'sne_tshoot_sim_v1';
  let store = { selectedId: scenarios[0].id, runs: {} };
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (parsed && typeof parsed === 'object') {
      store = {
        selectedId: typeof parsed.selectedId === 'string' ? parsed.selectedId : scenarios[0].id,
        runs: parsed.runs && typeof parsed.runs === 'object' ? parsed.runs : {}
      };
    }
  } catch {
    // Continue with in-memory progress if storage is restricted.
  }

  const routeItem = state && state.route && state.route.item;
  if (routeItem && scenarios.some(s => s.id === routeItem)) {
    store.selectedId = routeItem;
  }
  if (!scenarios.some(s => s.id === store.selectedId)) {
    store.selectedId = scenarios[0].id;
  }

  const saveStore = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      const noticeEl = root.querySelector('#notice');
      if (noticeEl) noticeEl.textContent = trUi('storageUnavailable');
    }
  };

  const defaultRun = () => ({
    stage: 1,
    probesRun: [],
    mttrMinutes: 0,
    unhelpfulCount: 0,
    hypothesisAttempts: [],
    solvedHypothesis: false,
    actionAttempts: [],
    solvedAction: false,
    noticeKey: 'defaultNotice',
    noticeVars: null,
    notice: trUi('defaultNotice')
  });

  const getRun = id => {
    if (!store.runs[id] || typeof store.runs[id] !== 'object') {
      store.runs[id] = defaultRun();
    }
    return store.runs[id];
  };

  const render = () => {
    const rawScenario = scenarios.find(s => s.id === store.selectedId) || scenarios[0];
    const scenario = localizeScenario(rawScenario);
    const run = getRun(scenario.id);
    const probesById = new Map(scenario.stage2Probes.map(p => [p.id, p]));
    const executedProbes = run.probesRun.map(id => probesById.get(id)).filter(Boolean);
    const hasHighSignal = executedProbes.some(p => p.signal === 'high');

    const scenarioOptions = scenarios.map(raw => {
      const s = localizeScenario(raw);
      const done = Boolean(getRun(s.id).solvedAction);
      return `<option value="${safeEsc(s.id)}" ${s.id === scenario.id ? 'selected' : ''}>${done ? '✓ ' : ''}${safeEsc(s.title)} (${safeEsc(s.vendorDomain)})</option>`;
    }).join('');

    const scenarioChips = scenarios.map((raw, idx) => {
      const s = localizeScenario(raw);
      const done = Boolean(getRun(s.id).solvedAction);
      const active = s.id === scenario.id;
      return `<button type="button" class="btn ${active ? 'btn-primary' : ''} ${done ? 'btn-success active' : ''}" data-select-scenario="${safeEsc(s.id)}">${idx + 1}. ${done ? '✓ ' : ''}${safeEsc(s.vendorDomain)}</button>`;
    }).join('');

    const stage1Html = `
      <article>
        <h2>${safeEsc(trUi('stage1Title'))}</h2>
        <p><strong>${safeEsc(trUi('incidentLabel'))}</strong> ${safeEsc(scenario.title)} · <strong>${safeEsc(trUi('severityLabel'))}</strong> ${safeEsc(scenario.severity)} · <strong>${safeEsc(trUi('domainLabel'))}</strong> ${safeEsc(scenario.vendorDomain)}</p>
        <p><strong>${safeEsc(trUi('reportedSymptomLabel'))}</strong> ${safeEsc(scenario.stage1.ticketSummary)}</p>
        <p><strong>${safeEsc(trUi('reportedTopologyLabel'))}</strong> ${safeEsc(scenario.stage1.reportedTopology)}</p>
        <p><strong>${safeEsc(trUi('constraintsLabel'))}</strong> ${safeEsc(scenario.stage1.initialConstraints)}</p>
        ${run.stage === 1
          ? `<p><button type="button" class="btn btn-primary" data-action="start-stage2">${safeEsc(trUi('startStage2Btn'))}</button></p>`
          : ''}
      </article>
    `;

    const probeButtonsHtml = scenario.stage2Probes.map(probe => {
      const alreadyRun = run.probesRun.includes(probe.id);
      let cls = 'btn';
      if (alreadyRun) {
        cls += probe.signal === 'high' ? ' btn-success active' : ' btn-warning active';
      }
      return `<button type="button" class="${cls}" data-probe-id="${safeEsc(probe.id)}">${alreadyRun ? (probe.signal === 'high' ? '✓ ' : '! ') : ''}${safeEsc(probe.label)}</button>`;
    }).join('');

    const probeEvidenceHtml = executedProbes.length
      ? executedProbes.map(probe => `
          <details open>
            <summary>${safeEsc(probe.signal === 'high' ? trUi('highSignalSummary') : trUi('lowSignalSummary', { min: probe.mttrDeltaMin }))} · ${safeEsc(probe.label)}</summary>
            <p><strong>${safeEsc(trUi('commandExecutedLabel'))}</strong></p>
            <pre class="cli-pre" style="white-space:pre-wrap;overflow-wrap:anywhere"><code>${safeEsc(probe.command)}</code></pre>
            <p><strong>${safeEsc(trUi('observedOutputLabel'))}</strong></p>
            <pre class="cli-pre" style="white-space:pre-wrap;overflow-wrap:anywhere"><code>${safeEsc(probe.simulatedEvidence)}</code></pre>
            <p><strong>${safeEsc(trUi('diagnosticAnalysisLabel'))}</strong> ${safeEsc(probe.analysis)}</p>
          </details>
        `).join('')
      : `<p>${safeEsc(trUi('emptyProbesHint'))}</p>`;

    const stage2Html = run.stage >= 2 ? `
      <article>
        <h2>${safeEsc(trUi('stage2Title'))}</h2>
        <p><strong>${safeEsc(trUi('triageClockLabel'))}</strong> ${safeEsc(run.mttrMinutes)} ${safeEsc(trUi('elapsedMinLabel'))} · <strong>${safeEsc(trUi('probesRunLabel'))}</strong> ${safeEsc(executedProbes.length)} · <strong>${safeEsc(trUi('unhelpfulProbesLabel'))}</strong> ${safeEsc(run.unhelpfulCount)}</p>
        <div>${probeButtonsHtml}</div>
        <div>${probeEvidenceHtml}</div>
        ${run.stage === 2
          ? `<p><button type="button" class="btn btn-primary" data-action="start-stage3" ${hasHighSignal ? '' : 'data-needs-evidence="1"'}>${safeEsc(trUi('startStage3Btn'))}</button></p>`
          : ''}
      </article>
    ` : '';

    const hypButtonsHtml = scenario.stage3Hypotheses.map(h => {
      const tried = run.hypothesisAttempts.includes(h.id);
      let cls = 'btn';
      if (tried) {
        cls += h.isCorrect ? ' btn-success active' : ' btn-warning active';
      }
      return `<button type="button" class="${cls}" data-hyp-id="${safeEsc(h.id)}" ${run.solvedHypothesis && !h.isCorrect ? 'disabled' : ''}>${safeEsc(h.label)}</button>`;
    }).join('');

    const hypFeedbackHtml = run.hypothesisAttempts.map(hid => {
      const hyp = scenario.stage3Hypotheses.find(h => h.id === hid);
      if (!hyp) return '';
      return `<p><strong>${safeEsc(hyp.isCorrect ? trUi('confirmedRootCause') : trUi('rejectedHypothesis'))}:</strong> ${safeEsc(hyp.feedback)}</p>`;
    }).join('');

    const stage3Html = run.stage >= 3 ? `
      <article>
        <h2>${safeEsc(trUi('stage3Title'))}</h2>
        <p>${safeEsc(trUi('stage3Prompt'))}</p>
        <div>${hypButtonsHtml}</div>
        <div>${hypFeedbackHtml}</div>
      </article>
    ` : '';

    const rem = scenario.stage4Remediation;
    const actionButtonsHtml = rem.actions.map(act => {
      const tried = run.actionAttempts.includes(act.id);
      let cls = 'btn';
      if (tried) {
        cls += act.isSafe ? ' btn-success active' : ' btn-warning active';
      }
      return `<button type="button" class="${cls}" data-rem-id="${safeEsc(act.id)}" ${run.solvedAction && !act.isSafe ? 'disabled' : ''}>${safeEsc(act.label)}</button>`;
    }).join('');

    const actionFeedbackHtml = run.actionAttempts.map(aid => {
      const act = rem.actions.find(a => a.id === aid);
      if (!act) return '';
      return `<p><strong>${safeEsc(act.isSafe ? trUi('approvedSafeAction') : trUi('riskyIncompleteAction'))}:</strong> ${safeEsc(act.feedback)}</p>`;
    }).join('');

    const runbookHtml = run.solvedAction ? `
      <details open>
        <summary>${safeEsc(trUi('runbookSummary'))}</summary>
        <h3>${safeEsc(trUi('preconditionsHeading'))}</h3>
        <ul>${rem.preconditions.map(item => `<li>${safeEsc(item)}</li>`).join('')}</ul>
        <p><strong>${safeEsc(trUi('riskWarningLabel'))}</strong> ${safeEsc(rem.riskWarning)}</p>
        <h3>${safeEsc(trUi('fixHeading'))}</h3>
        <pre class="cli-pre" style="white-space:pre-wrap;overflow-wrap:anywhere"><code>${safeEsc(rem.fixCommands)}</code></pre>
        <h3>${safeEsc(trUi('rollbackHeading'))}</h3>
        <pre class="cli-pre" style="white-space:pre-wrap;overflow-wrap:anywhere"><code>${safeEsc(rem.rollbackCommands)}</code></pre>
        <h3>${safeEsc(trUi('verificationHeading'))}</h3>
        <pre class="cli-pre" style="white-space:pre-wrap;overflow-wrap:anywhere"><code>${safeEsc(rem.verificationOutput)}</code></pre>
        <h3>${safeEsc(trUi('preventionHeading'))}</h3>
        <p>${safeEsc(rem.preventionSummary)}</p>
        <p><strong>${safeEsc(trUi('debriefLabel'))}</strong> ${safeEsc(trUi('totalMttrLabel'))} = ${safeEsc(run.mttrMinutes)} min · ${safeEsc(trUi('unhelpfulCountLabel'))} = ${safeEsc(run.unhelpfulCount)} · ${safeEsc(trUi('hypAttemptsLabel'))} = ${safeEsc(run.hypothesisAttempts.length)} · ${safeEsc(trUi('fixAttemptsLabel'))} = ${safeEsc(run.actionAttempts.length)}</p>
      </details>
    ` : '';

    const stage4Html = run.stage >= 4 ? `
      <article>
        <h2>${safeEsc(trUi('stage4Title'))}</h2>
        <p>${safeEsc(trUi('stage4Prompt'))}</p>
        <div>${actionButtonsHtml}</div>
        <div>${actionFeedbackHtml}</div>
        ${runbookHtml}
      </article>
    ` : '';

    const liveNotice = run.noticeKey ? trUi(run.noticeKey, run.noticeVars) : run.notice;

    root.innerHTML = `
      <section class="academy">
        <article>
          <label>${safeEsc(trUi('selectLabel'))}
            <select id="tshoot-scenario-select">${scenarioOptions}</select>
          </label>
          <button type="button" class="btn" data-action="reset-scenario">${safeEsc(trUi('resetBtn'))}</button>
          <div>${scenarioChips}</div>
          <p id="notice" role="status">${safeEsc(liveNotice)}</p>
        </article>
        ${stage1Html}
        ${stage2Html}
        ${stage3Html}
        ${stage4Html}
      </section>
    `;

    const selectEl = root.querySelector('#tshoot-scenario-select');
    if (selectEl) {
      selectEl.onchange = e => {
        store.selectedId = e.target.value;
        saveStore();
        render();
      };
    }

    root.querySelectorAll('[data-select-scenario]').forEach(btn => {
      btn.onclick = () => {
        store.selectedId = btn.dataset.selectScenario;
        saveStore();
        render();
      };
    });

    const resetBtn = root.querySelector('[data-action="reset-scenario"]');
    if (resetBtn) {
      resetBtn.onclick = () => {
        store.runs[scenario.id] = defaultRun();
        saveStore();
        render();
      };
    }

    const startStage2Btn = root.querySelector('[data-action="start-stage2"]');
    if (startStage2Btn) {
      startStage2Btn.onclick = () => {
        run.stage = 2;
        run.noticeKey = 'noticeStage2Unlocked';
        run.noticeVars = null;
        run.notice = trUi('noticeStage2Unlocked');
        saveStore();
        render();
      };
    }

    root.querySelectorAll('[data-probe-id]').forEach(btn => {
      btn.onclick = () => {
        const probe = probesById.get(btn.dataset.probeId);
        if (!probe) return;
        if (!run.probesRun.includes(probe.id)) {
          run.probesRun.push(probe.id);
          run.mttrMinutes += Number(probe.mttrDeltaMin || 0);
          run.noticeVars = { min: probe.mttrDeltaMin };
          if (probe.signal !== 'high') {
            run.unhelpfulCount += 1;
            run.noticeKey = 'noticeLowSignal';
          } else {
            run.noticeKey = 'noticeHighSignal';
          }
          run.notice = trUi(run.noticeKey, run.noticeVars);
          saveStore();
          render();
        }
      };
    });

    const startStage3Btn = root.querySelector('[data-action="start-stage3"]');
    if (startStage3Btn) {
      startStage3Btn.onclick = () => {
        if (!hasHighSignal) {
          run.noticeKey = 'noticeEvidenceGate';
          run.noticeVars = null;
          run.notice = trUi('noticeEvidenceGate');
          saveStore();
          const noticeEl = root.querySelector('#notice');
          if (noticeEl) noticeEl.textContent = run.notice;
          return;
        }
        run.stage = 3;
        run.noticeKey = 'noticeStage3Unlocked';
        run.noticeVars = null;
        run.notice = trUi('noticeStage3Unlocked');
        saveStore();
        render();
      };
    }

    root.querySelectorAll('[data-hyp-id]').forEach(btn => {
      btn.onclick = () => {
        const hyp = scenario.stage3Hypotheses.find(h => h.id === btn.dataset.hypId);
        if (!hyp) return;
        if (!run.hypothesisAttempts.includes(hyp.id)) {
          run.hypothesisAttempts.push(hyp.id);
        }
        run.noticeVars = null;
        if (hyp.isCorrect) {
          run.solvedHypothesis = true;
          run.stage = 4;
          run.noticeKey = 'noticeHypConfirmed';
        } else {
          run.mttrMinutes += 4;
          run.noticeKey = 'noticeHypRejected';
        }
        run.notice = trUi(run.noticeKey);
        saveStore();
        render();
      };
    });

    root.querySelectorAll('[data-rem-id]').forEach(btn => {
      btn.onclick = () => {
        const act = rem.actions.find(a => a.id === btn.dataset.remId);
        if (!act) return;
        if (!run.actionAttempts.includes(act.id)) {
          run.actionAttempts.push(act.id);
        }
        run.noticeVars = null;
        if (act.isSafe) {
          run.solvedAction = true;
          run.noticeKey = 'noticeComplete';
        } else {
          run.mttrMinutes += 5;
          run.noticeKey = 'noticeUnsafeAction';
        }
        run.notice = trUi(run.noticeKey);
        saveStore();
        render();
      };
    });
  };

  render();
};
