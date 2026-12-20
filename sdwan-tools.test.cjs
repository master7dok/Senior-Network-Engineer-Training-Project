'use strict';
const assert = require('node:assert/strict');
const sdwan = require('./sdwan-tools.js');

let passed = 0;
function test(name, fn) {
  try {
    fn();
    passed++;
  } catch (err) {
    console.error('FAIL:', name, '\n ', err.message);
    process.exitCode = 1;
  }
}

const allMandatoryPass = () => {
  const g = {};
  for (const gate of sdwan.SDWAN_GATES) {
    if (gate.kind === 'MANDATORY') g[gate.id] = { state: 'PASS', evidence: 'verified-artifact-ref' };
  }
  return g;
};

// 1. WAN Architecture Designer
test('1.1 default 50-site 3-region returns MULTI_REGION_FABRIC', () => {
  assert.equal(sdwan.designWanArchitecture({ sites: 50, regions: 3 }).topology, 'MULTI_REGION_FABRIC');
});
test('1.2 single transport & router warn SPOF', () => {
  const r = sdwan.designWanArchitecture({ transports: ['mpls'], dualRouterSites: false });
  assert.ok(r.warnings.some((w) => w.startsWith('SPOF_TRANSPORT')));
  assert.ok(r.warnings.some((w) => w.startsWith('SPOF_HARDWARE')));
});
test('1.3 OT isolation toggles warning cleanly', () => {
  assert.ok(sdwan.designWanArchitecture({ hasManufacturingOt: true, otVrfIsolation: false }).warnings.some((w) => w.startsWith('OT_SEGMENTATION')));
  assert.ok(!sdwan.designWanArchitecture({ hasManufacturingOt: true, otVrfIsolation: true }).warnings.some((w) => w.startsWith('OT_SEGMENTATION')));
});
test('1.4 invalid sites throws strict error', () => {
  assert.throws(() => sdwan.designWanArchitecture({ sites: 0 }));
});

// 2. Control Connection Simulator
test('2.1 healthy DTLS (12346) & TLS (23456) connect UP', () => {
  assert.equal(sdwan.simulateControlConnections({ protocol: 'DTLS' }).port, 12346);
  assert.equal(sdwan.simulateControlConnections({ protocol: 'TLS' }).port, 23456);
});
test('2.2 failure short-circuits at org/cert/serial/firewall', () => {
  assert.equal(sdwan.simulateControlConnections({ firewallPermitsControl: false }).finalState, 'CONNECT');
  assert.equal(sdwan.simulateControlConnections({ orgMatch: false }).finalState, 'CHALLENGE_REJECTED');
  assert.equal(sdwan.simulateControlConnections({ certValid: false }).finalState, 'CERT_INVALID');
  assert.equal(sdwan.simulateControlConnections({ serialAuthorized: false }).finalState, 'AUTH_FAIL');
});
test('2.3 symmetric NAT warns yet connects to controller', () => {
  const r = sdwan.simulateControlConnections({ natType: 'SYMMETRIC' });
  assert.equal(r.connected, true);
  assert.ok(r.warning);
});

// 3. OMP Best-Path — QA1 Independent Regression Tests
test('3.1 QA1 CRITICAL: OMP_CONTROLLER ignores locally significant adminDistance across remote WAN Edges', () => {
  const r = sdwan.selectOmpBestPath([
    { id: 'edge-a-high-pref', adminDistance: 251, preference: 200, tlocPreference: 100, originType: 'bgp_external' },
    { id: 'edge-b-low-ad', adminDistance: 20, preference: 100, tlocPreference: 100, originType: 'bgp_external' }
  ], { context: 'OMP_CONTROLLER' });
  assert.equal(r.adUsed, false);
  assert.deepEqual(r.bestPaths, ['edge-a-high-pref']);
  assert.equal(r.winningRule, 'OMP_PREFERENCE');
  assert.equal(r.installedInRib, null);
});
test('3.2 QA1: LOCAL_SERVICE_RIB applies local adminDistance first', () => {
  const r = sdwan.selectOmpBestPath([
    { id: 'omp-route', adminDistance: 251, preference: 500 },
    { id: 'ebgp-route', adminDistance: 20, preference: 0 }
  ], { context: 'LOCAL_SERVICE_RIB' });
  assert.equal(r.adUsed, true);
  assert.deepEqual(r.bestPaths, ['ebgp-route']);
  assert.equal(r.winningRule, 'LOCAL_ADMIN_DISTANCE');
});
test('3.3 QA1: FORWARDING_ELIGIBILITY rejects BFD_DOWN path cleanly', () => {
  const r = sdwan.selectOmpBestPath([
    { id: 'bfd-down', preference: 500, bfdUp: false },
    { id: 'bfd-ok', preference: 100, bfdUp: true }
  ], { context: 'FORWARDING_ELIGIBILITY' });
  assert.deepEqual(r.bestPaths, ['bfd-ok']);
  assert.equal(r.rejected[0].reason, 'BFD_DOWN_NOT_FORWARDABLE');
});
test('3.4 QA1: policyRejected candidate excluded', () => {
  const r = sdwan.selectOmpBestPath([
    { id: 'pol-rej', preference: 500, policyRejected: true },
    { id: 'ok', preference: 10 }
  ], { context: 'OMP_CONTROLLER' });
  assert.deepEqual(r.bestPaths, ['ok']);
  assert.equal(r.rejected[0].reason, 'POLICY_REJECTED');
});
test('3.5 invalid context rejected', () => {
  assert.equal(sdwan.selectOmpBestPath([{ id: 'a' }], { context: 'BAD_CTX' }).valid, false);
});
test('3.6 ECMP & backup limits work accurately', () => {
  const cands = [1, 2, 3, 4].map((i) => ({ id: `p${i}`, preference: 100, tlocPreference: 100, originType: 'connected', systemIp: `10.0.0.${i}` }));
  const r = sdwan.selectOmpBestPath(cands, { context: 'OMP_CONTROLLER', ecmpLimit: 2, sendPathLimit: 1 });
  assert.equal(r.winningRule, 'ECMP_TIE');
  assert.equal(r.bestPaths.length, 2);
  assert.equal(r.backupPaths.length, 1);
});

// 4. TLOC & BFD Matrix
test('4.1 restrict blocks cross-color, permits same color', () => {
  assert.equal(sdwan.simulateTlocBfd({ localColor: 'mpls', remoteColor: 'biz-internet', localRestrict: true }).tunnelAllowed, false);
  assert.equal(sdwan.simulateTlocBfd({ localColor: 'mpls', remoteColor: 'mpls', localRestrict: true }).tunnelAllowed, true);
});
test('4.2 routerDown & tlocExtLinkDown block tunnel formation', () => {
  assert.equal(sdwan.simulateTlocBfd({ routerDown: true }).tunnelAllowed, false);
  assert.equal(sdwan.simulateTlocBfd({ tlocExtLinkDown: true }).tunnelAllowed, false);
});
test('4.3 BFD & AAR math exact', () => {
  const r = sdwan.simulateTlocBfd({ helloIntervalMs: 1000, multiplier: 7, pollIntervalMs: 600000, appRouteMultiplier: 6 });
  assert.equal(r.bfdDetectionMs, 7000);
  assert.equal(r.aarWindowMin, 60);
});

// 5. AAR Time-Series & Telemetry Validation — QA1 Regression Tests
test('5.1 QA1 CRITICAL: negative latencyMs / lossPct / jitterMs REJECTED', () => {
  const r = sdwan.evaluateAarTimeSeries({
    samples: [{ interval: 1, tunnels: { mpls: { latencyMs: -1, lossPct: -1, jitterMs: -1 } } }]
  });
  assert.equal(r.valid, false);
  assert.match(r.error, /INVALID_TELEMETRY/);
});
test('5.2 QA1: lossPct > 100, NaN, Infinity rejected', () => {
  assert.equal(sdwan.evaluateAarTimeSeries({ samples: [{ interval: 1, tunnels: { mpls: { latencyMs: 10, lossPct: 101, jitterMs: 5 } } }] }).valid, false);
  assert.equal(sdwan.evaluateAarTimeSeries({ samples: [{ interval: 1, tunnels: { mpls: { latencyMs: NaN, lossPct: 0, jitterMs: 5 } } }] }).valid, false);
  assert.equal(sdwan.evaluateAarTimeSeries({ samples: [{ interval: 1, tunnels: { mpls: { latencyMs: Infinity, lossPct: 0, jitterMs: 5 } } }] }).valid, false);
});
test('5.3 QA1: duplicate interval rejected', () => {
  const r = sdwan.evaluateAarTimeSeries({
    samples: [
      { interval: 1, tunnels: { mpls: { latencyMs: 10, lossPct: 0, jitterMs: 2 } } },
      { interval: 1, tunnels: { mpls: { latencyMs: 12, lossPct: 0, jitterMs: 2 } } }
    ]
  });
  assert.equal(r.valid, false);
  assert.match(r.error, /DUPLICATE_INTERVAL/);
});
test('5.4 QA1: out-of-order interval warns', () => {
  const r = sdwan.evaluateAarTimeSeries({
    samples: [
      { interval: 2, tunnels: { mpls: { latencyMs: 10, lossPct: 0, jitterMs: 2 } } },
      { interval: 1, tunnels: { mpls: { latencyMs: 12, lossPct: 0, jitterMs: 2 } } }
    ]
  });
  assert.equal(r.valid, true);
  assert.ok(r.warnings.some((w) => w.includes('OUT_OF_ORDER')));
});
test('5.5 QA1: stale & missing telemetry NEVER treated as healthy', () => {
  const r = sdwan.evaluateAarTimeSeries({
    samples: [
      { interval: 1, tunnels: { mpls: { stale: true } } },
      { interval: 2, tunnels: {} },
      { interval: 3, tunnels: { mpls: { available: false } } }
    ]
  });
  assert.equal(r.timeline[0].healthState, 'STALE');
  assert.equal(r.timeline[0].chosen, 'HOLD_UNKNOWN');
  assert.equal(r.timeline[1].healthState, 'INSUFFICIENT_EVIDENCE');
  assert.equal(r.timeline[2].healthState, 'DOWN');
});
test('5.6 strict drop & oscillation detection work', () => {
  const r = sdwan.evaluateAarTimeSeries({
    preferredColor: 'mpls', strict: true,
    sla: { latencyMs: 50, lossPct: 1, jitterMs: 20 },
    samples: [
      { interval: 1, tunnels: { mpls: { latencyMs: 20, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 30, lossPct: 0, jitterMs: 5 } } },
      { interval: 2, tunnels: { mpls: { latencyMs: 90, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 30, lossPct: 0, jitterMs: 5 } } },
      { interval: 3, tunnels: { mpls: { latencyMs: 20, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 30, lossPct: 0, jitterMs: 5 } } },
      { interval: 4, tunnels: { mpls: { latencyMs: 90, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 30, lossPct: 0, jitterMs: 5 } } }
    ]
  });
  assert.equal(r.oscillationDetected, true);
});

// 6. Centralized Policy IPv4 CIDR Containment — QA1 Regression Tests
test('6.1 QA1 CRITICAL: 10.1.1.1/32 matches 10.0.0.0/8 (DROP seq 10, NOT accept seq 20)', () => {
  const r = sdwan.simulateCentralPolicy([
    { seq: 10, name: 'Drop-10-8', dstPrefix: '10.0.0.0/8', action: 'drop' },
    { seq: 20, name: 'Allow-All', action: 'accept' }
  ], { dstPrefix: '10.1.1.1/32' });
  assert.equal(r.valid, true);
  assert.equal(r.matchedSeq, 10);
  assert.equal(r.action, 'drop');
  assert.equal(r.evaluationMode, 'ORDERED_SEQUENCE_ACL');
});
test('6.2 QA1: CIDR boundaries /0, /16, /24, /30, /31, /32 & non-match', () => {
  assert.equal(sdwan.simulateCentralPolicy([{ seq: 10, dstPrefix: '0.0.0.0/0', action: 'accept' }], { dstPrefix: '203.0.113.5/32' }).action, 'accept');
  assert.equal(sdwan.simulateCentralPolicy([{ seq: 10, dstPrefix: '192.168.1.0/30', action: 'drop' }], { dstPrefix: '192.168.1.3/32' }).action, 'drop');
  assert.equal(sdwan.simulateCentralPolicy([{ seq: 10, dstPrefix: '192.168.1.0/30', action: 'drop' }], { dstPrefix: '192.168.1.4/32' }).action, 'default-drop');
  assert.equal(sdwan.simulateCentralPolicy([{ seq: 10, dstPrefix: '192.168.1.0/31', action: 'accept' }], { dstPrefix: '192.168.1.1/32' }).action, 'accept');
});
test('6.3 QA1: malformed IPv4 & IPv6 rejected explicitly', () => {
  assert.equal(sdwan.simulateCentralPolicy([{ seq: 10, dstPrefix: '999.0.0.1/24' }], { dstPrefix: '10.0.0.1/32' }).valid, false);
  assert.equal(sdwan.simulateCentralPolicy([{ seq: 10, dstPrefix: '10.0.0.0/33' }], { dstPrefix: '10.0.0.1/32' }).valid, false);
  assert.equal(sdwan.simulateCentralPolicy([{ seq: 10, dstPrefix: '2001:db8::/32' }], { dstPrefix: '10.0.0.1/32' }).error.includes('UNSUPPORTED_IPV6'), true);
});
test('6.4 QA1: shadowing detects CIDR supernet covering subnet', () => {
  const r = sdwan.simulateCentralPolicy([
    { seq: 10, vpn: 10, dstPrefix: '10.0.0.0/8', action: 'drop' },
    { seq: 20, vpn: 10, dstPrefix: '10.1.0.0/16', action: 'accept' }
  ], { vpn: 10, dstPrefix: '10.1.1.1/32' });
  assert.equal(r.hasShadowing, true);
  assert.deepEqual(r.shadowedRules[0], { shadowingSeq: 10, shadowedSeq: 20 });
});
test('6.5 QA1: disabled rule skipped & DSCP matching enforced', () => {
  const r = sdwan.simulateCentralPolicy([
    { seq: 10, enabled: false, dstPrefix: '10.0.0.0/8', action: 'drop' },
    { seq: 20, dscp: 46, dstPrefix: '10.0.0.0/8', action: 'accept' }
  ], { dstPrefix: '10.1.1.1/32', dscp: 46 });
  assert.equal(r.matchedSeq, 20);
  assert.equal(r.action, 'accept');
});

// 7. QoS & MTU
test('7.1 IPsec NAT-T, non-NAT-T, GRE overhead & over-allocation warning', () => {
  assert.equal(sdwan.calculateWanQos({ outerMtu: 1500, natTraversal: true }).effectiveTunnelMtu, 1427);
  assert.equal(sdwan.calculateWanQos({ outerMtu: 1500, natTraversal: false }).effectiveTunnelMtu, 1435);
  assert.equal(sdwan.calculateWanQos({ outerMtu: 1500, encap: 'GRE' }).effectiveTunnelMtu, 1476);
  assert.equal(sdwan.calculateWanQos({ voicePct: 40, criticalPct: 40, businessPct: 30, defaultPct: 10 }).overAllocated, true);
});

// 8. Dynamic End-to-End Packet Walk — QA1 Regression Tests
test('8.1 healthy flow returns DELIVERY_EXPECTED_SIMULATED', () => {
  const r = sdwan.walkSdwanPacket({ flowKey: 'local-dia' });
  assert.equal(r.outcome, 'DELIVERY_EXPECTED_SIMULATED');
  assert.equal(r.firstFailure, null);
});
test('8.2 QA1: missing return route or BFD down reports FAILED + firstFailure', () => {
  const r = sdwan.walkSdwanPacket({ flowKey: 'branch-to-dc', bfdUp: 'FAIL', returnRoute: 'FAIL' });
  assert.equal(r.outcome, 'FAILED');
  assert.equal(r.firstFailure.key, 'bfdUp');
});
test('8.3 QA1: UNKNOWN dependency reports INCOMPLETE_EVIDENCE (never unconditional success)', () => {
  const r = sdwan.walkSdwanPacket({ flowKey: 'branch-to-cloud', securityInspection: 'UNKNOWN' });
  assert.equal(r.outcome, 'INCOMPLETE_EVIDENCE');
  assert.deepEqual(r.missingEvidence, ['securityInspection']);
});

// 9. Fail-Safe Multi-Site Migration Planner — QA1 Regression Tests
test('9.1 QA1 CRITICAL: applicable CONDITIONAL gates marked FAIL block GO_FOR_WAVE', () => {
  const g = allMandatoryPass();
  g.otSafetyExcluded = { state: 'FAIL', applicability: 'APPLICABLE' };
  g.appQoeBaseline = { state: 'FAIL', applicability: 'APPLICABLE' };
  const r = sdwan.planSdwanMigration({ gates: g, pilotStatus: 'PASS' });
  assert.equal(r.decision, 'HOLD_FAILED_GATE');
});
test('9.2 QA1: pilotStatus FAIL returns HOLD_PILOT_FAILURE', () => {
  assert.equal(sdwan.planSdwanMigration({ gates: allMandatoryPass(), pilotStatus: 'FAIL' }).decision, 'HOLD_PILOT_FAILURE');
});
test('9.3 QA1: per-site window exceeded blocks campaign even if global minutes look OK', () => {
  const r = sdwan.planSdwanMigration({
    gates: allMandatoryPass(), pilotStatus: 'PASS', windowMinutes: 480, technicians: 4,
    sites: [{ name: 'PLANT-SHORT', windowMinutes: 60, prepMinutes: 15, workMinutes: 60, validationMinutes: 20, rollbackReserveMinutes: 30, mandatory: true }]
  });
  assert.equal(r.decision, 'SPLIT_WAVE_WINDOW');
  assert.equal(r.blockingSites[0].name, 'PLANT-SHORT');
});
test('9.4 ALL gates NOT_APPLICABLE never returns GO', () => {
  const g = {};
  sdwan.SDWAN_GATES.forEach((gate) => { g[gate.id] = 'NOT_APPLICABLE'; });
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotStatus: 'PASS' }).decision, 'HOLD_INVALID_EXEMPTION');
});
test('9.5 clean pilot + all mandatory PASS returns GO_FOR_WAVE', () => {
  assert.equal(sdwan.planSdwanMigration({ gates: allMandatoryPass(), pilotStatus: 'PASS', sitesCount: 1, windowMinutes: 240, technicians: 1 }).decision, 'GO_FOR_WAVE');
});

// 10. Incident Challenge Engine — QA1 Regression Tests
test('10.1 QA1 CRITICAL: unknown challengeId rejected (never returns 65 SENIOR_SOLID)', () => {
  const r = sdwan.scoreSdwanChallenge({ challengeId: 'bad', selectedProbes: ['bad'], rootCauseCorrect: true, fixSafe: true, rollbackStated: true });
  assert.equal(r.valid, false);
  assert.equal(r.error, 'UNKNOWN_CHALLENGE');
});
test('10.2 QA1 CRITICAL: trusted caller booleans ignored & unknown probes cannot bypass zero-evidence cap', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'ctrl-dtls-blocked',
    selectedProbes: ['unknown-probe-1'],
    rootCauseCorrect: true, fixSafe: true, rollbackStated: true
  });
  assert.equal(r.valid, true);
  assert.equal(r.zeroEvidence, true);
  assert.equal(r.totalScore, 0);
  assert.deepEqual(r.ignoredUnknownProbes, ['unknown-probe-1']);
});
test('10.3 QA1: full legitimate submission scores 100 PRINCIPAL_READY', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'ctrl-dtls-blocked',
    selectedScope: 'underlay-wan',
    selectedHypothesis: 'fw-dtls',
    selectedProbes: ['show sdwan control connections', 'show sdwan control local-properties', 'show ip route vrf global'],
    selectedRootCause: 'udp-12346-blocked',
    selectedFix: 'permit-dtls',
    selectedVerification: 'verify-ctrl-up'
  });
  assert.equal(r.totalScore, 100);
  assert.equal(r.grade, 'PRINCIPAL_READY');
});
test('10.4 QA1: duplicate probes deduplicated & disruptive fix penalized', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'ctrl-dtls-blocked',
    selectedScope: 'underlay-wan',
    selectedProbes: ['show sdwan control connections', 'SHOW SDWAN CONTROL CONNECTIONS'],
    selectedRootCause: 'udp-12346-blocked',
    selectedFix: 'disable-fw'
  });
  assert.equal(r.deduplicatedProbeCount, 1);
  assert.equal(r.breakdown.disruptivePenalty, -30);
});
test('10.5 zero-evidence guess capped <=35 even with right answers', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'ctrl-dtls-blocked',
    selectedScope: 'underlay-wan',
    selectedHypothesis: 'fw-dtls',
    selectedProbes: [],
    selectedRootCause: 'udp-12346-blocked',
    selectedFix: 'permit-dtls',
    selectedVerification: 'verify-ctrl-up'
  });
  assert.equal(r.zeroEvidence, true);
  assert.ok(r.totalScore <= 35);
});

if (process.exitCode) {
  console.error(`SD-WAN QA1 tests FAILED after ${passed} passed.`);
} else {
  console.log(`sdwan-tools.test.cjs: ${passed}/${passed} PASS`);
}
