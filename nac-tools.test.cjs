const assert = require('node:assert/strict');
const fs = require('node:fs');
const nac = require('./nac-tools.js');

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log('PASS:', name);
}

// =============================================================================
// Positive, Negative & Boundary Scenario Suite (32 Tests covering 30+ cases)
// =============================================================================

test('01. Healthy EAP-TLS produces 10-step trace and assigns SGT + VLAN + dACL', () => {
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
  assert.equal(res.radiusResponse, 'Access-Accept');
  assert.equal(res.authcPassed, true);
  assert.equal(res.authzMatched, true);
  assert.equal(res.effectivePortAction, 'PERMIT_AUTHORIZED_ACCESS');
  assert.equal(res.connectivityStatus, 'APP_PATH_ELIGIBLE');
  assert.equal(res.matchedRuleId, 'rule-corp-eaptls');
  assert.equal(res.vlan, 110);
  assert.equal(res.sgt, 12);
  assert.equal(res.traceSteps.length, 10);
});

test('02. movePolicyRule + detectShadowedRules catch broad MAB shadowing OT PLC rule', () => {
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

test('03. PKI missing Client Auth EKU (1.3.6.1.5.5.7.3.2) blocks before AuthZ', () => {
  const noEku = nac.evaluateNacDecision({ authMethod: 'EAP-TLS', ekuValid: false, enforcementMode: 'closed' });
  assert.equal(noEku.decision, 'Access-Reject');
  assert.equal(noEku.radiusResponse, 'Access-Reject');
  assert.equal(noEku.authcPassed, false);
  assert.equal(noEku.authzMatched, false);
  assert.equal(noEku.authFailureReason, 'MISSING_CLIENT_AUTH_EKU_1_3_6_1_5_5_7_3_2');
  assert.equal(noEku.effectivePortAction, 'TRAFFIC_BLOCKED');
});

test('04. Revoked client certificate fails AuthC cleanly across TEAP and EAP-TLS', () => {
  const revokedTeap = nac.evaluateNacDecision({ authMethod: 'TEAP', crlStatus: 'revoked', enforcementMode: 'closed' });
  assert.equal(revokedTeap.decision, 'Access-Reject');
  assert.equal(revokedTeap.authFailureReason, 'CERTIFICATE_REVOKED_CRL_OCSP');

  const revokedTls = nac.evaluateNacDecision({ authMethod: 'EAP-TLS', crlStatus: 'revoked', enforcementMode: 'closed' });
  assert.equal(revokedTls.authFailureReason, 'CERTIFICATE_REVOKED_CRL_OCSP');
});

test('05. CRL/OCSP unreachable strict-fail rejects while soft-fail grace window admits', () => {
  const strictFail = nac.evaluateNacDecision({ authMethod: 'EAP-TLS', crlStatus: 'unreachable-strict' });
  assert.equal(strictFail.decision, 'Access-Reject');
  assert.equal(strictFail.authFailureReason, 'CRL_OCSP_UNREACHABLE_STRICT_FAIL');

  const softOk = nac.evaluateNacDecision({ authMethod: 'EAP-TLS', crlStatus: 'unreachable-soft' });
  assert.equal(softOk.decision, 'Access-Accept');
  assert.equal(softOk.effectivePortAction, 'PERMIT_AUTHORIZED_ACCESS');
});

test('06. Untrusted/expired TLS certificate or CA chain fails AuthC prior to rule evaluation', () => {
  const badTls = nac.evaluateNacDecision({ authMethod: 'EAP-TLS', tlsCertValid: false, enforcementMode: 'closed' });
  assert.equal(badTls.decision, 'Access-Reject');
  assert.equal(badTls.radiusResponse, 'Access-Reject');
  assert.equal(badTls.authFailureReason, 'TLS_CERTIFICATE_INVALID_OR_UNTRUSTED');
  assert.equal(badTls.matchedRuleId, null);
});

test('07. Windows Credential Guard blocks PEAP-MSCHAPv2 SSO while TEAP dual-cert chaining passes', () => {
  const peapBlocked = nac.evaluateNacDecision({ authMethod: 'PEAP', credentialGuardActive: true, enforcementMode: 'closed' });
  assert.equal(peapBlocked.decision, 'Access-Reject');
  assert.equal(peapBlocked.radiusResponse, 'Access-Reject');
  assert.equal(peapBlocked.authFailureReason, 'PEAP_BLOCKED_BY_CREDENTIAL_GUARD');
  assert.ok(peapBlocked.troubleshootingHint.includes('Credential Guard'));

  const teapOk = nac.evaluateNacDecision({
    authMethod: 'TEAP',
    credentialGuardActive: true,
    adGroup: 'Corp-Endpoints',
    postureStatus: 'compliant',
    mdmCompliant: true
  });
  assert.equal(teapOk.decision, 'Access-Accept');
  assert.equal(teapOk.matchedRuleId, 'rule-corp-teap-chain');
  assert.equal(teapOk.sgt, 10);
});

test('08. PEAP succeeds when Credential Guard is disabled and endpoint belongs to authorized rule', () => {
  const customRules = [
    ...nac.DEFAULT_POLICY_RULES.slice(0, -1),
    {
      id: 'rule-legacy-peap',
      name: 'Legacy PEAP Fallback',
      enabled: true,
      authMethod: 'PEAP',
      endpointProfile: null,
      minCertainty: 0,
      adGroup: 'Domain Computers',
      postureRequired: 'compliant',
      mdmRequired: false,
      decision: 'Access-Accept',
      vlan: 115,
      dacl: 'DACL_LEGACY_PEAP',
      sgt: 18,
      redirectUrl: null
    },
    nac.DEFAULT_POLICY_RULES[nac.DEFAULT_POLICY_RULES.length - 1]
  ];
  const peapOk = nac.evaluateNacDecision({ authMethod: 'PEAP', credentialGuardActive: false, adGroup: 'Domain Computers', postureStatus: 'compliant' }, customRules);
  assert.equal(peapOk.decision, 'Access-Accept');
  assert.equal(peapOk.vlan, 115);
});

test('09. TEAP requires MDM compliance in rule-corp-teap-chain; non-MDM falls through cleanly', () => {
  const nonMdmTeap = nac.evaluateNacDecision({
    authMethod: 'TEAP',
    adGroup: 'Corp-Endpoints',
    postureStatus: 'compliant',
    mdmCompliant: false
  });
  assert.equal(nonMdmTeap.authcPassed, true);
  assert.equal(nonMdmTeap.decision, 'Access-Reject');
  assert.equal(nonMdmTeap.matchedRuleId, 'rule-default-deny');
});

test('10. Non-compliant endpoint posture triggers Remediation VLAN 99 and portal URL across EAP methods', () => {
  const nonComp = nac.evaluateNacDecision({
    authMethod: 'EAP-TLS',
    adGroup: 'Domain Computers',
    postureStatus: 'non-compliant'
  });
  assert.equal(nonComp.decision, 'Access-Accept');
  assert.equal(nonComp.matchedRuleId, 'rule-posture-quarantine');
  assert.equal(nonComp.vlan, 99);
  assert.equal(nonComp.sgt, 99);
  assert.equal(nonComp.effectivePortAction, 'REDIRECT_PORTAL_LIMITED');
  assert.equal(nonComp.connectivityStatus, 'PORTAL_WALLED_GARDEN');
  assert.equal(nonComp.coaStatus, 'COA_REQUIRED_POST_AUTH');
});

test('11. Guest Central WebAuth matches rule-cwa-guest redirect walled garden', () => {
  const guest = nac.evaluateNacDecision({
    authMethod: 'WebAuth',
    adGroup: 'None',
    endpointProfile: 'Unknown',
    postureStatus: 'unknown'
  });
  assert.equal(guest.decision, 'Access-Accept');
  assert.equal(guest.matchedRuleId, 'rule-cwa-guest');
  assert.equal(guest.vlan, 250);
  assert.equal(guest.effectivePortAction, 'REDIRECT_PORTAL_LIMITED');
  assert.equal(guest.connectivityStatus, 'PORTAL_WALLED_GARDEN');
});

test('12. Monitor Mode permits live traffic with alert despite Access-Reject from ISE', () => {
  const monFail = nac.evaluateNacDecision({ authMethod: 'EAP-TLS', tlsCertValid: false, enforcementMode: 'monitor' });
  assert.equal(monFail.decision, 'Access-Reject');
  assert.equal(monFail.radiusResponse, 'Access-Reject');
  assert.equal(monFail.effectivePortAction, 'MONITOR_MODE_PERMIT_WITH_ALERT');
  assert.equal(monFail.connectivityStatus, 'APP_PATH_ELIGIBLE');
});

test('13. Low-Impact Mode restricts rejected session to Pre-Auth ACL infrastructure traffic', () => {
  const lowFail = nac.evaluateNacDecision({ authMethod: 'EAP-TLS', tlsCertValid: false, enforcementMode: 'low-impact' });
  assert.equal(lowFail.decision, 'Access-Reject');
  assert.equal(lowFail.effectivePortAction, 'LOW_IMPACT_PREAUTH_ACL_ONLY');
  assert.equal(lowFail.connectivityStatus, 'PREAUTH_INFRA_ONLY');
});

test('14. Closed Mode blocks non-EAPoL traffic when ISE returns Access-Reject', () => {
  const closedFail = nac.evaluateNacDecision({ authMethod: 'EAP-TLS', tlsCertValid: false, enforcementMode: 'closed' });
  assert.equal(closedFail.decision, 'Access-Reject');
  assert.equal(closedFail.effectivePortAction, 'TRAFFIC_BLOCKED');
  assert.equal(closedFail.connectivityStatus, 'BLOCKED_AT_PORT');
});

test('15. Separates no RADIUS response (PSN timeout) from Access-Reject and Critical-Auth fallback', () => {
  const psnCrit = nac.evaluateNacDecision({ psnReachable: false, criticalAuthConfigured: true, criticalVlan: 900 });
  assert.equal(psnCrit.radiusResponse, 'NO_RESPONSE_TIMEOUT');
  assert.equal(psnCrit.decision, 'Critical-Auth-Fallback');
  assert.equal(psnCrit.authFailureReason, 'PSN_UNREACHABLE_CRITICAL_AUTH');
  assert.equal(psnCrit.vlan, 900);
  assert.equal(psnCrit.effectivePortAction, 'PERMIT_CRITICAL_AUTH_VLAN');

  const psnDrop = nac.evaluateNacDecision({ psnReachable: false, criticalAuthConfigured: false, enforcementMode: 'closed' });
  assert.equal(psnDrop.radiusResponse, 'NO_RESPONSE_TIMEOUT');
  assert.equal(psnDrop.decision, 'Access-Reject');
  assert.equal(psnDrop.authFailureReason, 'PSN_UNREACHABLE_PORT_DROP');
  assert.equal(psnDrop.effectivePortAction, 'TRAFFIC_BLOCKED');
});

test('16. Separates ISE Access-Accept from missing switch VLAN (AUTH_OK_VLAN_MISSING_DROP)', () => {
  const noVlan = nac.evaluateNacDecision({
    authMethod: 'EAP-TLS',
    adGroup: 'Domain Computers',
    postureStatus: 'compliant',
    switchVlanPresent: false
  });
  assert.equal(noVlan.decision, 'Access-Accept');
  assert.equal(noVlan.authzMatched, true);
  assert.equal(noVlan.vlan, 110);
  assert.equal(noVlan.effectivePortAction, 'AUTH_OK_VLAN_MISSING_DROP');
  assert.equal(noVlan.connectivityStatus, 'NO_L2_VLAN_CONFIGURED');
  assert.ok(noVlan.troubleshootingHint.includes('VLAN 110'));
});

test('17. Separates Critical-Auth-Fallback from missing Critical VLAN on switch', () => {
  const critMissingVlan = nac.evaluateNacDecision({
    psnReachable: false,
    criticalAuthConfigured: true,
    criticalVlan: 900,
    switchVlanPresent: false
  });
  assert.equal(critMissingVlan.decision, 'Critical-Auth-Fallback');
  assert.equal(critMissingVlan.effectivePortAction, 'AUTH_OK_VLAN_MISSING_DROP');
  assert.equal(critMissingVlan.connectivityStatus, 'NO_L2_VLAN_CONFIGURED');
});

test('18. Separates Authorized L2 Port from DHCP / Application Unreachability', () => {
  const noDhcp = nac.evaluateNacDecision({
    authMethod: 'EAP-TLS',
    adGroup: 'Domain Computers',
    postureStatus: 'compliant',
    dhcpAvailable: false
  });
  assert.equal(noDhcp.decision, 'Access-Accept');
  assert.equal(noDhcp.effectivePortAction, 'PERMIT_AUTHORIZED_ACCESS');
  assert.equal(noDhcp.connectivityStatus, 'L2_PORT_UP_NO_DHCP_IP');
  assert.ok(noDhcp.troubleshootingHint.includes('DHCP'));
});

test('19. CoA channel blocked / SNAT drop surfaces COA_UNREACHABLE_BLOCKED warning despite valid AuthC', () => {
  const noCoa = nac.evaluateNacDecision({
    authMethod: 'EAP-TLS',
    adGroup: 'Domain Computers',
    postureStatus: 'compliant',
    coaChannelReachable: false
  });
  assert.equal(noCoa.decision, 'Access-Accept');
  assert.equal(noCoa.coaStatus, 'COA_UNREACHABLE_BLOCKED');
  assert.ok(noCoa.troubleshootingHint.includes('CoA'));
});

test('20. Missing Device-Sensor / DHCP identity attributes prevent MAB rule match even with high raw slider value', () => {
  const incompleteMab = nac.evaluateNacDecision({
    authMethod: 'MAB',
    endpointProfile: 'OT-PLC',
    profilingCertainty: 80,
    identityAttributesComplete: false
  });
  assert.equal(incompleteMab.authcPassed, true);
  assert.equal(incompleteMab.decision, 'Access-Reject');
  assert.equal(incompleteMab.matchedRuleId, 'rule-default-deny');
  assert.ok(incompleteMab.troubleshootingHint.includes('profiling attributes'));
});

test('21. IP Phone + PC triggers single-host violation vs multi-domain and multi-auth admission', () => {
  const singleViolation = nac.evaluateNacDecision({ hostMode: 'single-host', phonePlusPcAttached: true });
  assert.equal(singleViolation.decision, 'Access-Reject');
  assert.equal(singleViolation.authFailureReason, 'SINGLE_HOST_PHONE_PC_VIOLATION');
  assert.equal(singleViolation.matchedRuleId, null);

  const multiDomainOk = nac.evaluateNacDecision({ hostMode: 'multi-domain', phonePlusPcAttached: true, voiceVlan: 220, authMethod: 'EAP-TLS' });
  assert.equal(multiDomainOk.decision, 'Access-Accept');
  assert.ok(multiDomainOk.traceSteps[1].detail.includes('VLAN 220'));

  const multiAuthOk = nac.evaluateNacDecision({ hostMode: 'multi-auth', phonePlusPcAttached: true, authMethod: 'EAP-TLS' });
  assert.equal(multiAuthOk.decision, 'Access-Accept');
});

test('22. Randomized LAA MAC under MAB triggers explicit troubleshooting guidance', () => {
  const laaWarn = nac.evaluateNacDecision({ authMethod: 'MAB', endpointProfile: 'Unknown', profilingCertainty: 10, randomizedMacLaa: true });
  assert.equal(laaWarn.decision, 'Access-Reject');
  assert.ok(laaWarn.troubleshootingHint.includes('LAA'));
});

test('23. Profiling certainty exact boundary conditions (39 vs 40 for OT-PLC, 29 vs 30 for Printer)', () => {
  const otFail = nac.evaluateNacDecision({ authMethod: 'MAB', endpointProfile: 'OT-PLC', profilingCertainty: 39 });
  assert.equal(otFail.matchedRuleId, 'rule-default-deny');
  const otPass = nac.evaluateNacDecision({ authMethod: 'MAB', endpointProfile: 'OT-PLC', profilingCertainty: 40 });
  assert.equal(otPass.matchedRuleId, 'rule-ot-plc');

  const prnFail = nac.evaluateNacDecision({ authMethod: 'MAB', endpointProfile: 'Enterprise-Printer', profilingCertainty: 29 });
  assert.equal(prnFail.matchedRuleId, 'rule-default-deny');
  const prnPass = nac.evaluateNacDecision({ authMethod: 'MAB', endpointProfile: 'Enterprise-Printer', profilingCertainty: 30 });
  assert.equal(prnPass.matchedRuleId, 'rule-printer-mab');
});

test('24. AD group mismatch for EAP-TLS (Domain Computers vs None) fails rule-corp-eaptls cleanly', () => {
  const noAdGroup = nac.evaluateNacDecision({
    authMethod: 'EAP-TLS',
    adGroup: 'None',
    postureStatus: 'compliant'
  });
  assert.equal(noAdGroup.authcPassed, true);
  assert.equal(noAdGroup.authzMatched, false);
  assert.equal(noAdGroup.matchedRuleId, 'rule-default-deny');
  assert.equal(noAdGroup.decision, 'Access-Reject');
});

test('25. Rule enable/disable toggling and movePolicyRule boundary clamping behave deterministically', () => {
  const atTop = nac.movePolicyRule(nac.DEFAULT_POLICY_RULES, 0, -1);
  assert.equal(atTop[0].id, nac.DEFAULT_POLICY_RULES[0].id);
  const lastIdx = nac.DEFAULT_POLICY_RULES.length - 1;
  const atBottom = nac.movePolicyRule(nac.DEFAULT_POLICY_RULES, lastIdx, 1);
  assert.equal(atBottom[lastIdx].id, nac.DEFAULT_POLICY_RULES[lastIdx].id);

  const disabledTls = nac.DEFAULT_POLICY_RULES.map((r) => (r.id === 'rule-corp-eaptls' ? { ...r, enabled: false } : r));
  const res = nac.evaluateNacDecision({ authMethod: 'EAP-TLS', adGroup: 'Domain Computers', postureStatus: 'compliant' }, disabledTls);
  assert.equal(res.matchedRuleId, 'rule-default-deny');
});

test('26. Wildcard rule at Rank #0 shadows every enabled rule below it', () => {
  const rulesWithWildcardFirst = nac.movePolicyRule(nac.DEFAULT_POLICY_RULES, nac.DEFAULT_POLICY_RULES.length - 1, -7);
  assert.equal(rulesWithWildcardFirst[0].wildcard, true);
  const shadows = nac.detectShadowedRules(rulesWithWildcardFirst);
  assert.ok(shadows.length >= 5);
  assert.ok(shadows.every((s) => s.shadowedByRuleId === 'rule-default-deny'));
});

test('27. Model boundary metadata always present and input validation rejects invalid inputs', () => {
  const res = nac.evaluateNacDecision({ profilingCertainty: 0 });
  assert.equal(res.modelBoundaries.isEducationalModel, true);
  assert.equal(res.modelBoundaries.separatesRadiusResponseFromFallback, true);
  assert.equal(res.modelBoundaries.separatesAuthFromVlanAndDhcp, true);

  const maxRes = nac.evaluateNacDecision({ profilingCertainty: 100 });
  assert.equal(maxRes.decision, 'Access-Accept');

  assert.throws(() => nac.evaluateNacDecision(null));
  assert.throws(() => nac.evaluateNacDecision({ hostMode: 'invalid-mode' }));
  assert.throws(() => nac.evaluateNacDecision({ enforcementMode: 'open-bogus' }));
  assert.throws(() => nac.evaluateNacDecision({ authMethod: 'MD5-BAD' }));
  assert.throws(() => nac.evaluateNacDecision({ crlStatus: 'unknown-crl' }));
  assert.throws(() => nac.evaluateNacDecision({ postureStatus: 'infected' }));
  assert.throws(() => nac.evaluateNacDecision({ profilingCertainty: 150 }));
  assert.throws(() => nac.evaluateNacDecision({ profilingCertainty: -5 }));
  assert.throws(() => nac.evaluateNacDecision({ profilingCertainty: 'not-a-num' }));
  assert.throws(() => nac.movePolicyRule(nac.DEFAULT_POLICY_RULES, 99, -1));
});

test('28. All 5 NAC policy drills grade deterministically across correct and incorrect predictions', () => {
  assert.equal(nac.NAC_POLICY_DRILLS.length, 5);
  for (const d of nac.NAC_POLICY_DRILLS) {
    assert.equal(nac.gradePolicyDrill(d.id, d.answerId).passed, true);
    assert.equal(nac.gradePolicyDrill(d.id, 'WRONG').passed, false);
  }
  assert.throws(() => nac.gradePolicyDrill('missing-drill', 'x'));
});

test('29. Packet Flow Challenge Mode returns 3 shuffled options (not always index 0) and grades every step cleanly', () => {
  assert.equal(nac.PACKET_FLOW_SCENARIOS.length, 12);
  const answerIndices = new Set();
  for (const f of nac.PACKET_FLOW_SCENARIOS) {
    assert.ok(f.steps.length >= 4, `Expected >=4 steps in ${f.id}`);
    for (let idx = 0; idx < f.steps.length; idx += 1) {
      const opts = nac.getFlowStepChallengeOptions(f.id, idx);
      assert.equal(opts.length, 3);
      const uniqueProtos = new Set(opts.map((o) => o.proto));
      assert.equal(uniqueProtos.size, 3, `Duplicate option protos in ${f.id} step ${idx}`);
      const ansIdx = opts.findIndex((o) => o.proto === f.steps[idx].proto);
      assert.notEqual(ansIdx, -1, `Missing expected step in options for ${f.id} step ${idx}`);
      answerIndices.add(ansIdx);

      const passProto = nac.gradeFlowStepChallenge(f.id, idx, f.steps[idx].proto);
      assert.equal(passProto.passed, true);
      const passFull = nac.gradeFlowStepChallenge(f.id, idx, `${f.steps[idx].proto} — ${f.steps[idx].summary}`);
      assert.equal(passFull.passed, true);
      const wrongOpt = opts.find((o) => o.proto !== f.steps[idx].proto);
      assert.equal(nac.gradeFlowStepChallenge(f.id, idx, wrongOpt.proto).passed, false);
    }
  }
  assert.ok(answerIndices.size >= 2, 'Challenge Mode options must vary position instead of always index 0');
  assert.throws(() => nac.getFlowStepChallengeOptions('bad-flow', 0));
  assert.throws(() => nac.gradeFlowStepChallenge('bad-flow', 0, 'x'));
  assert.throws(() => nac.gradeFlowStepChallenge(nac.PACKET_FLOW_SCENARIOS[0].id, 99, 'x'));
});

test('30. CRLF/Control strings or Low-Impact + DHCP down separation (Pre-Auth DHCP blocked)', () => {
  const lowNoDhcp = nac.evaluateNacDecision({
    authMethod: 'EAP-TLS',
    tlsCertValid: false,
    enforcementMode: 'low-impact',
    dhcpAvailable: false
  });
  assert.equal(lowNoDhcp.effectivePortAction, 'LOW_IMPACT_PREAUTH_ACL_ONLY');
  assert.equal(lowNoDhcp.connectivityStatus, 'L2_PORT_UP_NO_DHCP_IP');
});

test('31. EN/UK/PL UI localization & zero Cyrillic in PL + zero fetch() in nac-tools.js', () => {
  const src = fs.readFileSync(require.resolve('./nac-tools.js'), 'utf8');
  assert.equal(/\bfetch\s*\(/.test(src), false);
  assert.ok(src.includes('RFC 9930'));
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

test('32. renderNacTools mounts across EN/UK/PL, toggles Challenge Mode, handles rule moves & error boundary', () => {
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
    assert.ok(els.get('nac-policy-out').innerHTML.includes('APP_PATH_ELIGIBLE'));
    els.get('nac-drill-grade').onclick();
    assert.ok(els.get('nac-drill-res').innerHTML.includes('nac-badge-pass'));
    els.get('nac-flow-next').onclick();
    assert.ok(els.get('nac-flow-out').innerHTML.includes('2 / 7'));

    // Toggle Challenge Mode ON and verify step grading works interactively
    els.get('nac-flow-mode').onclick();
    assert.ok(els.get('nac-flow-out').innerHTML.includes('nac-flow-guess'));
    els.get('nac-flow-guess').value = nac.PACKET_FLOW_SCENARIOS[0].steps[2].proto;
    els.get('nac-flow-check').onclick();
    assert.ok(els.get('nac-flow-guess-res').innerHTML.includes('nac-badge-pass'));

    // Error boundary on out-of-range certainty renders clean validation message
    els.get('nac-certainty').value = '999';
    els.get('nac-eval-run').onclick();
    assert.ok(els.get('nac-policy-out').innerHTML.includes('nac-badge-fail'));

    if (lang === 'pl') {
      assert.equal(/[\u0400-\u04FF]/.test(work.innerHTML), false);
    }
  }
});

console.log(`\nALL ${passed} nac-tools unit tests PASSED.`);
