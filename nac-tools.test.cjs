const assert = require('node:assert/strict');
const fs = require('node:fs');
const nac = require('./nac-tools.js');

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log('PASS:', name);
}

test('01. evaluateNacDecision produces 10-step trace and assigns SGT + VLAN + dACL for healthy EAP-TLS', () => {
  const res = nac.evaluateNacDecision({
    authMethod: 'EAP-TLS',
    hostMode: 'multi-domain',
    enforcementMode: 'closed',
    adGroup: 'Domain Computers',
    postureStatus: 'compliant',
    tlsCertValid: true,
    ekuValid: true,
    crlStatus: 'good'
  });
  assert.equal(res.decision, 'Access-Accept');
  assert.equal(res.effectivePortAction, 'PERMIT_AUTHORIZED_ACCESS');
  assert.equal(res.matchedRuleId, 'rule-corp-eaptls');
  assert.equal(res.vlan, 110);
  assert.equal(res.sgt, 12);
  assert.equal(res.traceSteps.length, 10);
});

test('02. movePolicyRule + detectShadowedRules catch broad MAB catching OT PLC rule', () => {
  const enabledRules = nac.DEFAULT_POLICY_RULES.map((r) =>
    r.id === 'rule-broad-mab-catchall' ? { ...r, enabled: true } : r
  );
  const mabIdx = enabledRules.findIndex((r) => r.id === 'rule-broad-mab-catchall');
  const reordered = nac.movePolicyRule(enabledRules, mabIdx, -mabIdx);
  assert.equal(reordered[0].id, 'rule-broad-mab-catchall');

  const shadowed = nac.detectShadowedRules(reordered);
  assert.ok(shadowed.some((s) => s.ruleId === 'rule-ot-plc' && s.shadowedByRuleId === 'rule-broad-mab-catchall'));

  const res = nac.evaluateNacDecision({
    authMethod: 'MAB',
    endpointProfile: 'OT-PLC',
    profilingCertainty: 75,
    enforcementMode: 'closed'
  }, reordered);
  assert.equal(res.matchedRuleId, 'rule-broad-mab-catchall');
  assert.equal(res.vlan, 95);
  assert.ok(res.shadowedRules.length >= 2);
});

test('03. PKI failures (missing EKU 3.2, revoked CRL, unreachable strict CRL) block before AuthZ', () => {
  const noEku = nac.evaluateNacDecision({ authMethod: 'EAP-TLS', ekuValid: false, enforcementMode: 'closed' });
  assert.equal(noEku.decision, 'Access-Reject');
  assert.equal(noEku.authFailureReason, 'MISSING_CLIENT_AUTH_EKU_1_3_6_1_5_5_7_3_2');
  assert.equal(noEku.effectivePortAction, 'TRAFFIC_BLOCKED');

  const revoked = nac.evaluateNacDecision({ authMethod: 'TEAP', crlStatus: 'revoked', enforcementMode: 'closed' });
  assert.equal(revoked.decision, 'Access-Reject');
  assert.equal(revoked.authFailureReason, 'CERTIFICATE_REVOKED_CRL_OCSP');

  const strictFail = nac.evaluateNacDecision({ authMethod: 'EAP-TLS', crlStatus: 'unreachable-strict' });
  assert.equal(strictFail.decision, 'Access-Reject');
  assert.equal(strictFail.authFailureReason, 'CRL_OCSP_UNREACHABLE_STRICT_FAIL');

  const softOk = nac.evaluateNacDecision({ authMethod: 'EAP-TLS', crlStatus: 'unreachable-soft' });
  assert.equal(softOk.decision, 'Access-Accept');
});

test('04. Windows Credential Guard blocks PEAP-MSCHAPv2 while TEAP chaining passes', () => {
  const peapBlocked = nac.evaluateNacDecision({ authMethod: 'PEAP', credentialGuardActive: true, enforcementMode: 'closed' });
  assert.equal(peapBlocked.decision, 'Access-Reject');
  assert.equal(peapBlocked.authFailureReason, 'PEAP_BLOCKED_BY_CREDENTIAL_GUARD');

  const teapOk = nac.evaluateNacDecision({
    authMethod: 'TEAP', credentialGuardActive: true, adGroup: 'Corp-Endpoints', postureStatus: 'compliant', mdmCompliant: true
  });
  assert.equal(teapOk.decision, 'Access-Accept');
  assert.equal(teapOk.matchedRuleId, 'rule-corp-teap-chain');
});

test('05. IBNS 2.0 Enforcement Modes (Monitor vs Low-Impact vs Closed) & Critical-Auth fallback', () => {
  const monFail = nac.evaluateNacDecision({ authMethod: 'EAP-TLS', tlsCertValid: false, enforcementMode: 'monitor' });
  assert.equal(monFail.decision, 'Access-Reject');
  assert.equal(monFail.effectivePortAction, 'MONITOR_MODE_PERMIT_WITH_ALERT');

  const lowFail = nac.evaluateNacDecision({ authMethod: 'EAP-TLS', tlsCertValid: false, enforcementMode: 'low-impact' });
  assert.equal(lowFail.effectivePortAction, 'LOW_IMPACT_PREAUTH_ACL_ONLY');

  const psnDown = nac.evaluateNacDecision({ psnReachable: false, criticalAuthConfigured: true, criticalVlan: 900 });
  assert.equal(psnDown.decision, 'Critical-Auth-Fallback');
  assert.equal(psnDown.vlan, 900);
  assert.equal(psnDown.effectivePortAction, 'PERMIT_CRITICAL_AUTH_VLAN');

  const psnDownNoCrit = nac.evaluateNacDecision({ psnReachable: false, criticalAuthConfigured: false, enforcementMode: 'closed' });
  assert.equal(psnDownNoCrit.decision, 'Access-Reject');
  assert.equal(psnDownNoCrit.effectivePortAction, 'TRAFFIC_BLOCKED');
});

test('06. IP Phone + PC single-host violation vs multi-domain admission & randomized LAA MAC warning', () => {
  const singleViolation = nac.evaluateNacDecision({ hostMode: 'single-host', phonePlusPcAttached: true });
  assert.equal(singleViolation.decision, 'Access-Reject');
  assert.equal(singleViolation.authFailureReason, 'SINGLE_HOST_PHONE_PC_VIOLATION');

  const multiDomainOk = nac.evaluateNacDecision({ hostMode: 'multi-domain', phonePlusPcAttached: true, authMethod: 'EAP-TLS' });
  assert.equal(multiDomainOk.decision, 'Access-Accept');

  const laaWarn = nac.evaluateNacDecision({ authMethod: 'MAB', endpointProfile: 'Unknown', profilingCertainty: 10, randomizedMacLaa: true });
  assert.ok(laaWarn.troubleshootingHint.includes('LAA'));
});

test('07. Input validation guards reject invalid modes, certainty bounds, and out-of-range moves', () => {
  assert.throws(() => nac.evaluateNacDecision({ hostMode: 'invalid-mode' }));
  assert.throws(() => nac.evaluateNacDecision({ enforcementMode: 'open-bogus' }));
  assert.throws(() => nac.evaluateNacDecision({ authMethod: 'MD5-BAD' }));
  assert.throws(() => nac.evaluateNacDecision({ profilingCertainty: 150 }));
  assert.throws(() => nac.evaluateNacDecision({ profilingCertainty: -5 }));
  assert.throws(() => nac.movePolicyRule(nac.DEFAULT_POLICY_RULES, 99, -1));
});

test('08. All 5 NAC policy drills and all 12 802.1X packet flow scenarios grade cleanly', () => {
  assert.equal(nac.NAC_POLICY_DRILLS.length, 5);
  for (const d of nac.NAC_POLICY_DRILLS) {
    assert.equal(nac.gradePolicyDrill(d.id, d.answerId).passed, true);
    assert.equal(nac.gradePolicyDrill(d.id, 'WRONG').passed, false);
  }
  assert.throws(() => nac.gradePolicyDrill('missing-drill', 'x'));

  assert.equal(nac.PACKET_FLOW_SCENARIOS.length, 12);
  for (const f of nac.PACKET_FLOW_SCENARIOS) {
    assert.ok(f.steps.length >= 4, `Expected >=4 steps in ${f.id}`);
    const lastIdx = f.steps.length - 1;
    assert.equal(nac.gradeFlowStepChallenge(f.id, lastIdx, f.steps[lastIdx].proto).passed, true);
    assert.equal(nac.gradeFlowStepChallenge(f.id, lastIdx, 'BOGUS_PROTO').passed, false);
  }
  assert.throws(() => nac.gradeFlowStepChallenge('bad-flow', 0, 'x'));
  assert.throws(() => nac.gradeFlowStepChallenge(nac.PACKET_FLOW_SCENARIOS[0].id, 99, 'x'));
});

test('09. EN/UK/PL UI localization & zero Cyrillic in PL + zero fetch()', () => {
  const src = fs.readFileSync(require.resolve('./nac-tools.js'), 'utf8');
  assert.equal(/\bfetch\s*\(/.test(src), false);
  const plIdx = src.indexOf('\n    pl: {');
  const plEnd = src.indexOf('\n  };', plIdx);
  assert.ok(plIdx !== -1 && plEnd > plIdx);
  assert.equal(/[\u0400-\u04FF]/.test(src.slice(plIdx, plEnd)), false, 'Cyrillic found in I18N.pl');

  for (const d of nac.NAC_POLICY_DRILLS) {
    assert.equal(/[\u0400-\u04FF]/.test(d.title.pl + d.prompt.pl + d.explanation.pl), false);
  }
  for (const f of nac.PACKET_FLOW_SCENARIOS) {
    assert.equal(/[\u0400-\u04FF]/.test(f.title.pl), false);
  }
});

test('10. renderNacTools mounts across EN/UK/PL and supports interactive rule move & flow navigation', () => {
  const els = new Map();
  const qsaMap = new Map();
  const makeEl = (id) => {
    const el = {
      id: id || '',
      value: '',
      checked: false,
      open: true,
      dataset: {},
      _innerHTML: '',
      scrollIntoView: () => {},
      querySelector: (s) => (s.startsWith('#') ? els.get(s.slice(1)) || makeEl(s.slice(1)) : null),
      querySelectorAll: () => []
    };
    Object.defineProperty(el, 'innerHTML', {
      get() { return el._innerHTML; },
      set(v) { el._innerHTML = String(v); }
    });
    if (id) els.set(id, el);
    return el;
  };

  for (const lang of ['en', 'uk', 'pl']) {
    els.clear();
    const defaults = {
      'nac-preset': 'healthy-eaptls',
      'nac-auth-method': 'EAP-TLS',
      'nac-host-mode': 'multi-domain',
      'nac-enf-mode': 'closed',
      'nac-ad-group': 'Domain Computers',
      'nac-profile': 'Workstation-Windows11',
      'nac-certainty': '90',
      'nac-posture': 'compliant',
      'nac-crl': 'good',
      'nac-drill-sel': 'nac-drill-shadow-mab',
      'nac-drill-choice': 'rule-broad-mab-catchall',
      'nac-flow-sel': 'flow-eaptls-dacl-sgt',
      'nac-flow-guess': 'RADIUS Access-Request'
    };
    [
      ...Object.keys(defaults),
      'nac-tls-ok', 'nac-eku-ok', 'nac-cred-guard', 'nac-mdm-ok', 'nac-psn-up',
      'nac-crit-auth', 'nac-phone-pc', 'nac-rand-mac', 'nac-eval-run', 'nac-rules-reset',
      'nac-policy-out', 'nac-rules-table', 'nac-drill-prompt', 'nac-drill-grade', 'nac-drill-res',
      'nac-flow-prev', 'nac-flow-next', 'nac-flow-mode', 'nac-flow-out', 'nac-flow-check', 'nac-flow-guess-res'
    ].forEach((id) => {
      const el = makeEl(id);
      if (id in defaults) el.value = defaults[id];
    });
    ['nac-tls-ok', 'nac-eku-ok', 'nac-mdm-ok', 'nac-psn-up', 'nac-crit-auth'].forEach((id) => {
      els.get(id).checked = true;
    });

    const work = {
      innerHTML: '',
      querySelector: (s) => (s.startsWith('#') ? els.get(s.slice(1)) || makeEl(s.slice(1)) : null),
      querySelectorAll: () => qsaMap.get(lang) || []
    };

    nac.renderNacTools(work, { lang });
    assert.ok(work.innerHTML.includes('id="nac-policy-sim"'));
    assert.ok(els.get('nac-policy-out').innerHTML.includes('PERMIT_AUTHORIZED_ACCESS'));
    els.get('nac-drill-grade').onclick();
    assert.ok(els.get('nac-drill-res').innerHTML.includes('nac-badge-pass'));
    els.get('nac-flow-next').onclick();
    assert.ok(els.get('nac-flow-out').innerHTML.includes('2 / 7'));
    if (lang === 'pl') {
      assert.equal(/[\u0400-\u04FF]/.test(work.innerHTML), false);
    }
  }
});

console.log(`\nALL ${passed} nac-tools unit tests PASSED.`);
