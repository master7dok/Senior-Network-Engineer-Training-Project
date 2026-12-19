'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const sda = require('./sda-tools.js');

const results = [];
function test(name, fn) {
  try {
    fn();
    results.push({ name, status: 'PASS' });
  } catch (err) {
    results.push({ name, status: 'FAIL', error: err.message });
    console.error(`FAIL: ${name}\n  ${err.message}`);
    process.exitCode = 1;
  }
}

const allPass = () => Object.fromEntries(sda.SDA_MIGRATION_GATES.map((g) => [g.id, { status: 'PASS' }]));
const allNa = () => Object.fromEntries(sda.SDA_MIGRATION_GATES.map((g) => [g.id, { status: 'NOT_APPLICABLE', comment: 'Attempted blanket exemption' }]));

// 1-8: Primitives & CIDR / LPM
test('01. isValidIpv4 validates RFC1918/5737 and rejects malformed', () => {
  assert.equal(sda.isValidIpv4('10.200.10.21'), true);
  assert.equal(sda.isValidIpv4('192.0.2.1'), true);
  assert.equal(sda.isValidIpv4('10.01.2.3'), false);
  assert.equal(sda.isValidIpv4('999.1.1.1'), false);
  assert.equal(sda.isValidIpv4(''), false);
});
test('02. parseStrictInt rejects empty, float, bool, NaN, Infinity', () => {
  assert.throws(() => sda.parseStrictInt('', 'x'));
  assert.throws(() => sda.parseStrictInt(1.5, 'x'));
  assert.throws(() => sda.parseStrictInt(true, 'x'));
  assert.throws(() => sda.parseStrictInt(NaN, 'x'));
  assert.throws(() => sda.parseStrictInt(Infinity, 'x'));
});
test('03. parseCidr handles /0, /24, /32 and rejects /33', () => {
  assert.equal(sda.parseCidr('0.0.0.0/0').prefixLen, 0);
  assert.equal(sda.parseCidr('10.200.10.0/24').prefixLen, 24);
  assert.equal(sda.parseCidr('10.200.10.1/32').prefixLen, 32);
  assert.equal(sda.parseCidr('10.200.10.0/33'), null);
});
test('04. ipMatchesCidr matches subnet membership accurately', () => {
  assert(sda.ipMatchesCidr('10.200.10.42', '10.200.10.0/24'));
  assert.equal(sda.ipMatchesCidr('10.200.11.42', '10.200.10.0/24'), null);
  assert(sda.ipMatchesCidr('203.0.113.8', '0.0.0.0/0'));
});
test('05. longestPrefixMatch selects /25 over /24 over /0', () => {
  const routes = [
    { prefix: '0.0.0.0/0', via: 'DEFAULT' },
    { prefix: '10.200.10.0/24', via: 'SLASH24' },
    { prefix: '10.200.10.128/25', via: 'SLASH25' }
  ];
  assert.equal(sda.longestPrefixMatch('10.200.10.200', routes).via, 'SLASH25');
  assert.equal(sda.longestPrefixMatch('10.200.10.5', routes).via, 'SLASH24');
  assert.equal(sda.longestPrefixMatch('198.51.100.1', routes).via, 'DEFAULT');
});
test('06. longestPrefixMatch returns null when no route matches', () => {
  assert.equal(sda.longestPrefixMatch('10.9.9.9', [{ prefix: '10.1.0.0/16' }]), null);
});
test('07. UI_STRINGS contains 8 tabs across EN/UK/PL', () => {
  for (const l of ['en', 'uk', 'pl']) assert.equal(sda.UI_STRINGS[l].tabs.length, 8);
});
test('08. Offline hygiene: zero fetch(), zero Cyrillic in PL UI & gate labels', () => {
  const src = fs.readFileSync('./sda-tools.js', 'utf8');
  assert(!/\bfetch\s*\(/.test(src));
  const plStart = src.indexOf('\n    pl: {');
  const plEnd = src.indexOf('\n  };\n\n  const PACKET_FLOWS');
  assert(!/[\u0400-\u04FF]/.test(src.slice(plStart, plEnd)));
  for (const g of sda.SDA_MIGRATION_GATES) assert(!/[\u0400-\u04FF]/.test(g.label.pl));
});

// 9-13: LISP Lookup
test('09. LISP lookup hit returns VXLAN-GPO encap and mobility note', () => {
  const r = sda.simulateLispLookup({ eid: '10.200.10.22', vn: 'CORP_VN', sourceRole: 'EDGE-01', controlMode: 'PUB_SUB' });
  assert.equal(r.hit, true);
  assert.equal(r.rloc, '192.0.2.12');
  assert.equal(r.action, 'VXLAN_GPO_ENCAP_TO_RLOC');
  assert(r.steps.some((s) => s.includes('Host Mobility')));
});
test('10. LISP lookup local host skips VXLAN encap', () => {
  assert.equal(sda.simulateLispLookup({ eid: '10.200.10.21', vn: 'CORP_VN', sourceRole: 'EDGE-01', controlMode: 'PUB_SUB' }).action, 'LOCAL_SW_L3_SWITCHING');
});
test('11. LISP lookup miss returns NEGATIVE_MAP_REPLY_FORWARD_NATIVE', () => {
  assert.equal(sda.simulateLispLookup({ eid: '198.51.100.77', vn: 'CORP_VN', controlMode: 'MAP_REQUEST_REPLY' }).action, 'NEGATIVE_MAP_REPLY_FORWARD_NATIVE');
});
test('12. LISP lookup silent host returns DROP_OR_ARP_PROBE', () => {
  assert.equal(sda.simulateLispLookup({ eid: '10.200.10.99', vn: 'CORP_VN', controlMode: 'PUB_SUB' }).action, 'DROP_OR_ARP_PROBE');
});
test('13. LISP lookup rejects invalid IPv4 & controlMode', () => {
  assert.equal(sda.simulateLispLookup({ eid: 'bad', controlMode: 'PUB_SUB' }).valid, false);
  assert.equal(sda.simulateLispLookup({ eid: '10.200.10.21', controlMode: 'BAD' }).valid, false);
});

// 14-18: VXLAN-GPO MTU
test('14. VXLAN-GPO MTU IPv4 requires 1554 B inside 9100 B', () => {
  const r = sda.calcVxlanMtu({ innerMtu: 1500, outerIpVersion: 'ipv4', underlayMtu: 9100 });
  assert.equal(r.requiredL3UnderlayMtu, 1554);
  assert.equal(r.fits, true);
});
test('15. VXLAN-GPO MTU flags blackhole on 1500 B underlay', () => {
  assert.equal(sda.calcVxlanMtu({ innerMtu: 1500, underlayMtu: 1500 }).status, 'MTU_BLACKHOLE_RISK');
});
test('16. VXLAN-GPO MTU sums IPv6 + CMD + MACsec + IPsec accurately', () => {
  assert.equal(sda.calcVxlanMtu({ innerMtu: 1500, outerIpVersion: 'ipv6', trustsecCmd: true, macsec: true, ipsecWan: true }).requiredL3UnderlayMtu, 1688);
});
test('17. VXLAN-GPO MTU computes maxSafeInnerMtu on 1500 B underlay', () => {
  assert.equal(sda.calcVxlanMtu({ innerMtu: 1500, underlayMtu: 1500, outerIpVersion: 'ipv4' }).maxSafeInnerMtu, 1446);
});
test('18. VXLAN-GPO MTU rejects bad outerIpVersion & fractional MTU', () => {
  assert.throws(() => sda.calcVxlanMtu({ outerIpVersion: 'ipv5' }));
  assert.throws(() => sda.calcVxlanMtu({ innerMtu: 1499.5 }));
});

// 19-21: Fabric Roles
test('19. Fabric Role Matrix checks C9200/C9300/C9500/IE-3400', () => {
  assert.equal(sda.checkFabricRole({ platform: 'C9200-48P', role: 'edge' }).eligible, true);
  assert.equal(sda.checkFabricRole({ platform: 'C9200-48P', role: 'cp' }).eligible, false);
  assert.equal(sda.checkFabricRole({ platform: 'C9500-48Y4C', role: 'border' }).eligible, true);
  assert.equal(sda.checkFabricRole({ platform: 'IE-3400-8T2S', role: 'extended' }).eligible, true);
  assert.equal(sda.checkFabricRole({ platform: 'IE-3400-8T2S', role: 'edge' }).eligible, false);
});
test('20. Fabric Role Matrix warns on single CP SPOF', () => {
  assert(sda.checkFabricRole({ platform: 'C9500-48Y4C', role: 'cp', redundantPair: false }).warnings.length >= 1);
});
test('21. Fabric Role Matrix rejects unknown platform or role', () => {
  assert.equal(sda.checkFabricRole({ platform: 'BOGUS', role: 'edge' }).valid, false);
  assert.equal(sda.checkFabricRole({ platform: 'C9300-48UXM', role: 'bogus' }).valid, false);
});

// 22-31: §4 SHARED SERVICES EVIDENCE-BASED POLICY (NO BYPASS!)
test('22. SEC4 REGRESSION: SHARED_SERVICES with fusionLeakConfigured=false returns NO_INTER_VN_CONNECTIVITY', () => {
  const r = sda.evaluateSgtPolicy({ srcVn: 'CORP_VN', srcSgt: 4, dstVn: 'SHARED_SERVICES', dstSgt: 2, fusionLeakConfigured: false });
  assert.equal(r.outcome, 'NO_INTER_VN_CONNECTIVITY');
  assert.equal(r.routingStatus, 'NO_INTER_VN_MECHANISM');
});
test('23. SHARED_SERVICES with FUSION_ROUTER but UNKNOWN route/SGT returns INSUFFICIENT_EVIDENCE', () => {
  const r = sda.evaluateSgtPolicy({ srcVn: 'CORP_VN', srcSgt: 4, dstVn: 'SHARED_SERVICES', dstSgt: 2, interVnMechanism: 'FUSION_ROUTER' });
  assert.equal(r.outcome, 'INSUFFICIENT_EVIDENCE');
});
test('24. Missing forward route returns NO_FORWARD_ROUTE', () => {
  const r = sda.evaluateSgtPolicy({ srcVn: 'CORP_VN', srcSgt: 4, dstVn: 'SHARED_SERVICES', dstSgt: 2, interVnMechanism: 'FUSION_ROUTER', forwardRoutePresent: false, returnRoutePresent: true });
  assert.equal(r.outcome, 'NO_FORWARD_ROUTE');
});
test('25. Missing return route returns NO_RETURN_ROUTE', () => {
  const r = sda.evaluateSgtPolicy({ srcVn: 'CORP_VN', srcSgt: 4, dstVn: 'SHARED_SERVICES', dstSgt: 2, interVnMechanism: 'LISP_EXTRANET', forwardRoutePresent: true, returnRoutePresent: false });
  assert.equal(r.outcome, 'NO_RETURN_ROUTE');
});
test('26. Asymmetric dual-border path returns ASYMMETRIC_PATH', () => {
  const r = sda.evaluateSgtPolicy({ srcVn: 'CORP_VN', srcSgt: 4, dstVn: 'OT_VN', dstSgt: 12, interVnMechanism: 'FUSION_FIREWALL', forwardRoutePresent: true, returnRoutePresent: true, asymmetricPath: true });
  assert.equal(r.outcome, 'ASYMMETRIC_PATH');
});
test('27. Firewall deny returns FIREWALL_DENIED', () => {
  const r = sda.evaluateSgtPolicy({ srcVn: 'CORP_VN', srcSgt: 4, dstVn: 'SHARED_SERVICES', dstSgt: 2, interVnMechanism: 'FUSION_FIREWALL', forwardRoutePresent: true, returnRoutePresent: true, firewallAction: 'DENY' });
  assert.equal(r.outcome, 'FIREWALL_DENIED');
});
test('28. Missing SGT propagation returns SGT_INFORMATION_MISSING', () => {
  const r = sda.evaluateSgtPolicy({ srcVn: 'CORP_VN', srcSgt: 4, dstVn: 'SHARED_SERVICES', dstSgt: 2, interVnMechanism: 'FUSION_ROUTER', forwardRoutePresent: true, returnRoutePresent: true, sgtPropagation: 'MISSING' });
  assert.equal(r.outcome, 'SGT_INFORMATION_MISSING');
});
test('29. Intra-VN SGACL deny returns POLICY_DENIED', () => {
  assert.equal(sda.evaluateSgtPolicy({ srcVn: 'CORP_VN', srcSgt: 4, dstVn: 'CORP_VN', dstSgt: 12 }).outcome, 'POLICY_DENIED');
});
test('30. Complete proven evidence returns REACHABLE_AND_AUTHORIZED (distinguishing app down)', () => {
  const ok = sda.evaluateSgtPolicy({ srcVn: 'CORP_VN', srcSgt: 4, dstVn: 'SHARED_SERVICES', dstSgt: 2, interVnMechanism: 'LISP_EXTRANET', forwardRoutePresent: true, returnRoutePresent: true, sgtPropagation: 'INLINE_VXLAN_GPO', firewallAction: 'NOT_IN_PATH', serviceAvailable: true });
  assert.equal(ok.outcome, 'REACHABLE_AND_AUTHORIZED');
  assert.equal(ok.applicationStatus, 'AVAILABLE');
  const appDown = sda.evaluateSgtPolicy({ srcVn: 'CORP_VN', srcSgt: 4, dstVn: 'SHARED_SERVICES', dstSgt: 2, interVnMechanism: 'LISP_EXTRANET', forwardRoutePresent: true, returnRoutePresent: true, sgtPropagation: 'INLINE_VXLAN_GPO', serviceAvailable: false });
  assert.equal(appDown.applicationStatus, 'SERVICE_DOWN');
});
test('31. Invalid interVnMechanism & out-of-range SGT throw', () => {
  assert.throws(() => sda.evaluateSgtPolicy({ interVnMechanism: 'MAGIC' }));
  assert.throws(() => sda.evaluateSgtPolicy({ srcSgt: -1 }));
  assert.throws(() => sda.evaluateSgtPolicy({ dstSgt: 70000 }));
});

// 32-43: §5 BORDER & FUSION ROUTE ANALYZER (10 SCENARIOS)
test('32. Border/Fusion registry has >=10 practical scenarios', () => {
  assert(sda.BORDER_FUSION_SCENARIOS.length >= 10);
});
for (let i = 0; i < sda.BORDER_FUSION_SCENARIOS.length; i++) {
  const sc = sda.BORDER_FUSION_SCENARIOS[i];
  test(`${33 + i}. Border/Fusion scenario "${sc.id}" resolves to ${sc.expectedOutcome}`, () => {
    const r = sda.analyzeBorderFusionRoutes(sc.id);
    assert.equal(r.valid, true);
    assert.equal(r.outcome, sc.expectedOutcome);
    assert(r.journey.length === 4);
    assert(r.verificationCmd.length > 5);
  });
}
test('43. Border/Fusion rejects unknown scenario and invalid IPv4', () => {
  assert.equal(sda.analyzeBorderFusionRoutes('does-not-exist').valid, false);
  assert.equal(sda.analyzeBorderFusionRoutes({ srcIp: 'bad', dstIp: '10.0.0.1' }).valid, false);
});

// 44-52: §6 EVIDENCE-BASED CHALLENGE SCORING
test('44. SEC6 REGRESSION: zero diagnostic probes in senior_interview NEVER scores 100 (capped <=35)', () => {
  const r = sda.gradeSdaChallenge('sda-mtu-drop', 'UNDERLAY_MTU', []);
  assert.equal(r.correct, true);
  assert.equal(r.breakdown.evidence, 0);
  assert.equal(r.breakdown.reasoning, 0);
  assert(r.score <= 35, `Expected <=35, got ${r.score}`);
});
test('45. timed_incident also blocks lucky zero-probe full score', () => {
  const r = sda.gradeSdaChallenge('sda-mtu-drop', 'UNDERLAY_MTU', [], { mode: 'timed_incident' });
  assert(r.score <= 35);
});
test('46. knowledge_check accepts direct correct answer for 100', () => {
  assert.equal(sda.gradeSdaChallenge('sda-mtu-drop', 'UNDERLAY_MTU', [], { mode: 'knowledge_check' }).score, 100);
});
test('47. Relevant probe + correct root cause scores 100 across 7 categories', () => {
  const r = sda.gradeSdaChallenge('sda-mtu-drop', 'UNDERLAY_MTU', ['mtu'], { mode: 'senior_interview' });
  assert.equal(r.score, 100);
  assert.equal(Object.keys(r.breakdown).length, 7);
});
test('48. Alternative valid diagnostic probe (border DF=1 ping) earns full credit', () => {
  const r = sda.gradeSdaChallenge('sda-mtu-drop', 'UNDERLAY_MTU', ['border'], { mode: 'senior_interview' });
  assert.equal(r.score, 100);
});
test('49. Duplicate probes give zero extra credit and are reported', () => {
  const r = sda.gradeSdaChallenge('sda-mtu-drop', 'UNDERLAY_MTU', ['isis', 'isis', 'isis']);
  assert.equal(r.probesUsed, 1);
  assert.deepEqual(r.duplicateProbes, ['isis', 'isis']);
});
test('50. Invalid probe IDs are caught and excluded', () => {
  const r = sda.gradeSdaChallenge('sda-mtu-drop', 'UNDERLAY_MTU', ['bogus-probe', 'mtu']);
  assert.deepEqual(r.invalidProbes, ['bogus-probe']);
  assert.equal(r.probesUsed, 1);
});
test('51. Disruptive actions deduct 10 points each', () => {
  const r = sda.gradeSdaChallenge('sda-mtu-drop', 'UNDERLAY_MTU', ['mtu'], { disruptiveActions: ['reload-core'] });
  assert.equal(r.score, 90);
});
test('52. Unknown scenario returns ok=false', () => {
  assert.equal(sda.gradeSdaChallenge('missing', 'UNDERLAY_MTU').ok, false);
});

// 53-62: §2 & §3 MIGRATION READINESS BYPASS & MULTI-SITE
test('53. SEC2 REGRESSION: All 15 gates NOT_APPLICABLE returns HOLD_INVALID_EXEMPTION (NOT GO)', () => {
  const r = sda.planSdaMigration({ totalSwitches: 4, windowMinutes: 240, gates: allNa() });
  assert.equal(r.ready, false);
  assert.equal(r.decision, 'HOLD_INVALID_EXEMPTION');
  assert.equal(r.mandatoryPassCount, 0);
});
test('54. Mandatory gate NOT_APPLICABLE triggers HOLD_INVALID_EXEMPTION', () => {
  const g = allPass();
  g.underlayMtu = { status: 'NOT_APPLICABLE', comment: 'Trying to skip MTU' };
  assert.equal(sda.planSdaMigration({ totalSwitches: 4, gates: g }).decision, 'HOLD_INVALID_EXEMPTION');
});
test('55. Conditional gate NOT_APPLICABLE allowed ONLY with condition=false + justification >=8 chars', () => {
  const g = allPass();
  g.extendedNodeAudit = { status: 'NOT_APPLICABLE', comment: 'Office campus has zero IE-3400 switches' };
  assert.equal(sda.planSdaMigration({ totalSwitches: 4, gates: g, conditions: { hasExtendedNodes: false } }).decision, 'GO_FOR_WAVE');
  assert.equal(sda.planSdaMigration({ totalSwitches: 4, gates: g, conditions: { hasExtendedNodes: true } }).decision, 'HOLD_INVALID_EXEMPTION');
});
test('56. Expired evidence auto-marks STALE -> MANUAL_REVIEW_REQUIRED', () => {
  const g = allPass();
  g.underlayMtu = { status: 'PASS', verifiedAt: '2025-01-01T00:00:00Z' };
  const r = sda.planSdaMigration({ totalSwitches: 4, gates: g, now: '2026-12-19T00:00:00Z' });
  assert.equal(r.decision, 'MANUAL_REVIEW_REQUIRED');
  assert.deepEqual(r.expiredGates, ['underlayMtu']);
});
test('57. Contradictory evidence triggers MANUAL_REVIEW_REQUIRED', () => {
  const g = allPass();
  g.iseIntegration = { status: 'PASS', contradictory: true };
  assert.equal(sda.planSdaMigration({ totalSwitches: 4, gates: g }).decision, 'MANUAL_REVIEW_REQUIRED');
});
test('58. Empty gates default all 15 to NOT_CHECKED -> HOLD_MISSING_EVIDENCE', () => {
  const r = sda.planSdaMigration({ totalSwitches: 4, gates: {} });
  assert.equal(r.decision, 'HOLD_MISSING_EVIDENCE');
  assert.equal(r.missingGates.length, 15);
});
test('59. FAIL, STALE, ROLLBACK, SPLIT, PILOT, GO decisions all behave deterministically', () => {
  const failG = allPass(); failG.underlayMtu = { status: 'FAIL' };
  assert.equal(sda.planSdaMigration({ totalSwitches: 4, gates: failG }).decision, 'HOLD_FAILED_GATE');
  const staleG = allPass(); staleG.iseIntegration = { status: 'STALE' };
  assert.equal(sda.planSdaMigration({ totalSwitches: 4, gates: staleG }).decision, 'MANUAL_REVIEW_REQUIRED');
  assert.equal(sda.planSdaMigration({ totalSwitches: 4, gates: allPass(), postCutoverIssue: true }).decision, 'ROLLBACK_REQUIRED');
  assert.equal(sda.planSdaMigration({ totalSwitches: 100, windowMinutes: 120, gates: allPass() }).decision, 'SPLIT_WAVE_WINDOW');
  assert.equal(sda.planSdaMigration({ totalSwitches: 4, windowMinutes: 240, pilotWave: true, gates: allPass() }).decision, 'GO_FOR_PILOT');
  assert.equal(sda.planSdaMigration({ totalSwitches: 4, windowMinutes: 240, gates: allPass() }).decision, 'GO_FOR_WAVE');
});
test('60. Infeasible individual site blocks global GO_FOR_WAVE', () => {
  const r = sda.planSdaMigration({
    totalSwitches: 10, windowMinutes: 300, concurrency: 2, gates: allPass(),
    sites: [{ name: 'Plant-A', switches: 10, windowMinutes: 90, concurrency: 1 }]
  });
  assert.equal(r.ready, false);
  assert.equal(r.decision, 'SPLIT_WAVE_WINDOW');
  assert.deepEqual(r.blockingSites, ['Plant-A']);
});
test('61. Aggregate switch count mismatch blocks global GO', () => {
  const r = sda.planSdaMigration({
    totalSwitches: 4, windowMinutes: 300, gates: allPass(),
    sites: [{ name: 'Site-1', switches: 6, windowMinutes: 300, concurrency: 2 }]
  });
  assert.equal(r.ready, false);
  assert(r.constraintFailures.some((x) => x.includes('SWITCH_TOTAL_MISMATCH')));
});
test('62. Fractional switches/concurrency rejected', () => {
  assert.throws(() => sda.planSdaMigration({ totalSwitches: 4.5 }));
  assert.throws(() => sda.planSdaMigration({ concurrency: 1.2 }));
});
test('63. PACKET_FLOWS has 4 flows with >=4 hops each', () => {
  assert.equal(Object.keys(sda.PACKET_FLOWS).length, 4);
  for (const f of Object.values(sda.PACKET_FLOWS)) assert(f.hops.length >= 4);
});
test('64. All 15 gate tiers match 12 MANDATORY + 3 CONDITIONAL', () => {
  assert.equal(sda.SDA_MIGRATION_GATES.filter((g) => g.tier === 'MANDATORY').length, 12);
  assert.equal(sda.SDA_MIGRATION_GATES.filter((g) => g.tier === 'CONDITIONAL').length, 3);
});

const passed = results.filter((r) => r.status === 'PASS').length;
console.log(JSON.stringify({ total: results.length, passed, failed: results.length - passed }, null, 2));
if (passed !== results.length) process.exit(1);
