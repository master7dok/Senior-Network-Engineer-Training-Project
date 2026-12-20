'use strict';
/**
 * Comprehensive Regression & QA1.1 Test Suite for sdwan-tools.js.
 * Preserves full behavioral coverage of the original 125 tests (from 7619b78)
 * adapted ONLY where unsafe/buggy expectations were intentionally corrected,
 * plus all QA1 & QA1.1 independent regression tests.
 * See SDWAN_REGRESSION_TRACEABILITY.md for full mapping.
 */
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

const allApplicablePass = () => {
  const g = {};
  for (const gate of sdwan.SDWAN_GATES) {
    if (gate.kind === 'MANDATORY' || gate.kind === 'CONDITIONAL') {
      g[gate.id] = { state: 'PASS', applicability: 'APPLICABLE', evidence: 'verified-ref' };
    }
  }
  return g;
};

const allMandatoryPassOnly = () => {
  const g = {};
  for (const gate of sdwan.SDWAN_GATES) {
    if (gate.kind === 'MANDATORY') g[gate.id] = { state: 'PASS', evidence: 'verified-ref' };
  }
  return g;
};

// =========================================================================
// 1. WAN ARCHITECTURE DESIGNER (12 tests — 100% preserved)
// =========================================================================
test('1.1 default 50-site 3-region returns MULTI_REGION_FABRIC', () => {
  const r = sdwan.designWanArchitecture({ sites: 50, regions: 3 });
  assert.equal(r.valid, true);
  assert.equal(r.topology, 'MULTI_REGION_FABRIC');
});
test('1.2 40-site 1-region returns HUB_AND_SPOKE_OR_PARTIAL_MESH', () => {
  assert.equal(sdwan.designWanArchitecture({ sites: 40, regions: 1 }).topology, 'HUB_AND_SPOKE_OR_PARTIAL_MESH');
});
test('1.3 150-site 2-region returns REGIONAL_HUB_AND_SPOKE', () => {
  assert.equal(sdwan.designWanArchitecture({ sites: 150, regions: 2 }).topology, 'REGIONAL_HUB_AND_SPOKE');
});
test('1.4 single transport warns SPOF_TRANSPORT', () => {
  assert.ok(sdwan.designWanArchitecture({ transports: ['mpls'] }).warnings.some((w) => w.startsWith('SPOF_TRANSPORT')));
});
test('1.5 single router warns SPOF_HARDWARE', () => {
  assert.ok(sdwan.designWanArchitecture({ dualRouterSites: false }).warnings.some((w) => w.startsWith('SPOF_HARDWARE')));
});
test('1.6 >500 sites 1 region warns SCALE_MRF', () => {
  assert.ok(sdwan.designWanArchitecture({ sites: 600, regions: 1 }).warnings.some((w) => w.startsWith('SCALE_MRF')));
});
test('1.7 OT without isolation warns OT_SEGMENTATION', () => {
  assert.ok(sdwan.designWanArchitecture({ hasManufacturingOt: true, otVrfIsolation: false }).warnings.some((w) => w.startsWith('OT_SEGMENTATION')));
});
test('1.8 OT with isolation adds VPN 30 and suppresses OT warning', () => {
  const r = sdwan.designWanArchitecture({ hasManufacturingOt: true, otVrfIsolation: true });
  assert.ok(r.serviceVpns.some((v) => v.includes('OT')));
  assert.ok(!r.warnings.some((w) => w.startsWith('OT_SEGMENTATION')));
});
test('1.9 branch <=200M selects C8200', () => {
  assert.match(sdwan.designWanArchitecture({ branchBandwidthMbps: 100 }).branchPlatform, /8200/);
});
test('1.10 branch 500M selects C8300', () => {
  assert.match(sdwan.designWanArchitecture({ branchBandwidthMbps: 500 }).branchPlatform, /8300/);
});
test('1.11 branch 2000M selects C8500', () => {
  assert.match(sdwan.designWanArchitecture({ branchBandwidthMbps: 2000 }).branchPlatform, /8500/);
});
test('1.12 invalid sites throws strict integer error', () => {
  assert.throws(() => sdwan.designWanArchitecture({ sites: 0 }));
  assert.throws(() => sdwan.designWanArchitecture({ sites: '50x' }));
});

// =========================================================================
// 2. CONTROL CONNECTION SIMULATOR (12 tests — 100% preserved)
// =========================================================================
test('2.1 healthy DTLS connects on UDP 12346', () => {
  const r = sdwan.simulateControlConnections({ protocol: 'DTLS' });
  assert.equal(r.connected, true);
  assert.equal(r.port, 12346);
  assert.equal(r.finalState, 'UP');
});
test('2.2 healthy TLS connects on TCP 23456', () => {
  const r = sdwan.simulateControlConnections({ protocol: 'TLS' });
  assert.equal(r.connected, true);
  assert.equal(r.port, 23456);
});
test('2.3 DNS failure stops in CONNECT', () => {
  const r = sdwan.simulateControlConnections({ dnsResolves: false });
  assert.equal(r.connected, false);
  assert.equal(r.finalState, 'CONNECT');
});
test('2.4 Validator unreachable stops in CONNECT', () => {
  const r = sdwan.simulateControlConnections({ validatorReachable: false });
  assert.equal(r.connected, false);
  assert.equal(r.finalState, 'CONNECT');
});
test('2.5 Firewall drop stops in CONNECT', () => {
  const r = sdwan.simulateControlConnections({ firewallPermitsControl: false });
  assert.equal(r.connected, false);
  assert.equal(r.failedStep, 'Firewall / Port Policy');
});
test('2.6 Org name mismatch stops in CHALLENGE_REJECTED', () => {
  assert.equal(sdwan.simulateControlConnections({ orgMatch: false }).finalState, 'CHALLENGE_REJECTED');
});
test('2.7 Invalid cert stops in CERT_INVALID', () => {
  assert.equal(sdwan.simulateControlConnections({ certValid: false }).finalState, 'CERT_INVALID');
});
test('2.8 Missing serial stops in AUTH_FAIL', () => {
  assert.equal(sdwan.simulateControlConnections({ serialAuthorized: false }).finalState, 'AUTH_FAIL');
});
test('2.9 Symmetric NAT warns yet connects to controllers', () => {
  const r = sdwan.simulateControlConnections({ natType: 'SYMMETRIC' });
  assert.equal(r.connected, true);
  assert.ok(r.warning && r.warning.includes('Symmetric NAT'));
});
test('2.10 Full cone NAT has no warning', () => {
  assert.equal(sdwan.simulateControlConnections({ natType: 'FULL_CONE' }).warning, null);
});
test('2.11 Step count full path equals 7', () => {
  assert.equal(sdwan.simulateControlConnections({}).steps.length, 7);
});
test('2.12 Failure short-circuits subsequent checks', () => {
  assert.equal(sdwan.simulateControlConnections({ orgMatch: false }).steps.length, 3);
});

// =========================================================================
// 3. OMP BEST-PATH ENGINE (19 tests: 15 restored/adapted + 4 QA1)
// =========================================================================
test('3.1 empty candidates returns valid=false', () => {
  assert.equal(sdwan.selectOmpBestPath([]).valid, false);
});
test('3.2 unresolved TLOC rejected', () => {
  const r = sdwan.selectOmpBestPath([
    { id: 'down', tlocResolved: false, preference: 500 },
    { id: 'up', tlocResolved: true, preference: 100 }
  ]);
  assert.deepEqual(r.bestPaths, ['up']);
  assert.equal(r.rejected[0].reason, 'UNRESOLVED_TLOC_DOWN');
});
test('3.3 inactive route rejected', () => {
  const r = sdwan.selectOmpBestPath([
    { id: 'bad', activeStatus: false },
    { id: 'ok', activeStatus: true }
  ]);
  assert.deepEqual(r.bestPaths, ['ok']);
  assert.equal(r.rejected[0].reason, 'INACTIVE_OR_INVALID_ROUTE');
});
test('3.4 all rejected returns NO_VALID_PATH', () => {
  const r = sdwan.selectOmpBestPath([{ id: 'a', tlocResolved: false }]);
  assert.equal(r.winningRule, 'NO_VALID_PATH');
  assert.equal(r.bestPaths.length, 0);
});
test('3.5 (UPDATED_BEHAVIOR) LOCAL_SERVICE_RIB compares local adminDistance first', () => {
  const r = sdwan.selectOmpBestPath([
    { id: 'ad251', adminDistance: 251, preference: 500 },
    { id: 'ad20', adminDistance: 20, preference: 0 }
  ], { context: 'LOCAL_SERVICE_RIB' });
  assert.deepEqual(r.bestPaths, ['ad20']);
  assert.equal(r.winningRule, 'LOCAL_ADMIN_DISTANCE');
});
test('3.6 higher OMP preference wins', () => {
  const r = sdwan.selectOmpBestPath([
    { id: 'p100', preference: 100 },
    { id: 'p200', preference: 200 }
  ]);
  assert.deepEqual(r.bestPaths, ['p200']);
  assert.equal(r.winningRule, 'OMP_PREFERENCE');
});
test('3.7 higher TLOC preference wins', () => {
  const r = sdwan.selectOmpBestPath([
    { id: 't50', tlocPreference: 50 },
    { id: 't300', tlocPreference: 300 }
  ]);
  assert.deepEqual(r.bestPaths, ['t300']);
  assert.equal(r.winningRule, 'TLOC_PREFERENCE');
});
test('3.8 origin type connected beats bgp_external', () => {
  const r = sdwan.selectOmpBestPath([
    { id: 'bgp', originType: 'bgp_external' },
    { id: 'conn', originType: 'connected' }
  ]);
  assert.deepEqual(r.bestPaths, ['conn']);
  assert.equal(r.winningRule, 'ORIGIN_TYPE');
});
test('3.9 origin type ospf_intra beats ospf_ext2', () => {
  const r = sdwan.selectOmpBestPath([
    { id: 'e2', originType: 'ospf_ext2' },
    { id: 'o', originType: 'ospf_intra' }
  ]);
  assert.deepEqual(r.bestPaths, ['o']);
  assert.equal(r.winningRule, 'ORIGIN_TYPE');
});
test('3.10 lower origin metric wins when origin tied', () => {
  const r = sdwan.selectOmpBestPath([
    { id: 'm100', originType: 'ospf_intra', originMetric: 100 },
    { id: 'm20', originType: 'ospf_intra', originMetric: 20 }
  ]);
  assert.deepEqual(r.bestPaths, ['m20']);
  assert.equal(r.winningRule, 'ORIGIN_METRIC');
});
test('3.11 ECMP tie selects multiple paths up to ecmpLimit', () => {
  const cands = [1, 2, 3, 4, 5].map((i) => ({ id: `p${i}`, preference: 100, tlocPreference: 100, originType: 'connected', systemIp: `10.0.0.${i}` }));
  const r = sdwan.selectOmpBestPath(cands, { ecmpLimit: 2, sendPathLimit: 2 });
  assert.equal(r.winningRule, 'ECMP_TIE');
  assert.equal(r.bestPaths.length, 2);
  assert.equal(r.backupPaths.length, 2);
});
test('3.12 only eligible path reports ONLY_ELIGIBLE_PATH', () => {
  assert.equal(sdwan.selectOmpBestPath([{ id: 'solo' }]).winningRule, 'ONLY_ELIGIBLE_PATH');
});
test('3.13 unknown origin type ranks after aggregate', () => {
  const r = sdwan.selectOmpBestPath([
    { id: 'unk', originType: 'mystery' },
    { id: 'agg', originType: 'aggregate' }
  ]);
  assert.deepEqual(r.bestPaths, ['agg']);
});
test('3.14 invalid ecmpLimit throws', () => {
  assert.throws(() => sdwan.selectOmpBestPath([{ id: 'a' }], { ecmpLimit: 0 }));
});
test('3.15 trace output includes winningRule', () => {
  const r = sdwan.selectOmpBestPath([{ id: 'a', preference: 10 }, { id: 'b', preference: 50 }]);
  assert.ok(r.trace.some((l) => l.includes('OMP_PREFERENCE')));
});
test('3.16 QA1 CRITICAL: OMP_CONTROLLER ignores local AD across remote Edges', () => {
  const r = sdwan.selectOmpBestPath([
    { id: 'edge-a', adminDistance: 251, preference: 200, originType: 'bgp_external' },
    { id: 'edge-b', adminDistance: 20, preference: 100, originType: 'bgp_external' }
  ], { context: 'OMP_CONTROLLER' });
  assert.equal(r.adUsed, false);
  assert.equal(r.installedInRib, null);
  assert.deepEqual(r.bestPaths, ['edge-a']);
});
test('3.17 QA1: FORWARDING_ELIGIBILITY rejects BFD_DOWN', () => {
  const r = sdwan.selectOmpBestPath([
    { id: 'down', preference: 500, bfdUp: false },
    { id: 'up', preference: 10, bfdUp: true }
  ], { context: 'FORWARDING_ELIGIBILITY' });
  assert.deepEqual(r.bestPaths, ['up']);
  assert.equal(r.rejected[0].reason, 'BFD_DOWN_NOT_FORWARDABLE');
});
test('3.18 QA1: policyRejected candidate excluded', () => {
  const r = sdwan.selectOmpBestPath([{ id: 'rej', policyRejected: true }, { id: 'ok' }]);
  assert.deepEqual(r.bestPaths, ['ok']);
  assert.equal(r.rejected[0].reason, 'POLICY_REJECTED');
});
test('3.19 QA1: invalid context rejected', () => {
  assert.equal(sdwan.selectOmpBestPath([{ id: 'a' }], { context: 'BOGUS' }).valid, false);
});

// =========================================================================
// 4. TLOC & BFD MATRIX (13 tests: 12 preserved + 1 QA1)
// =========================================================================
test('4.1 same private color mpls->mpls allowed', () => {
  const r = sdwan.simulateTlocBfd({ localColor: 'mpls', remoteColor: 'mpls' });
  assert.equal(r.tunnelAllowed, true);
  assert.equal(r.localType, 'PRIVATE');
});
test('4.2 public colors allowed without restrict', () => {
  assert.equal(sdwan.simulateTlocBfd({ localColor: 'biz-internet', remoteColor: 'public-internet' }).tunnelAllowed, true);
});
test('4.3 restrict blocks cross-color pairing', () => {
  const r = sdwan.simulateTlocBfd({ localColor: 'mpls', remoteColor: 'biz-internet', localRestrict: true });
  assert.equal(r.tunnelAllowed, false);
  assert.match(r.reason, /BLOCKED_BY_RESTRICT/);
});
test('4.4 remote restrict also blocks cross-color', () => {
  assert.equal(sdwan.simulateTlocBfd({ localColor: 'lte', remoteColor: 'mpls', remoteRestrict: true }).tunnelAllowed, false);
});
test('4.5 restrict permits identical colors', () => {
  assert.equal(sdwan.simulateTlocBfd({ localColor: 'mpls', remoteColor: 'mpls', localRestrict: true, remoteRestrict: true }).tunnelAllowed, true);
});
test('4.6 carrier NAT on private color without mapping warns/blocks', () => {
  assert.match(sdwan.simulateTlocBfd({ localColor: 'mpls', remoteColor: 'mpls', carrierNatOnPrivate: true }).reason, /WARNING_PRIVATE_CARRIER_NAT/);
});
test('4.7 carrier NAT on private color with mapping allowed', () => {
  assert.equal(sdwan.simulateTlocBfd({ localColor: 'mpls', remoteColor: 'mpls', carrierNatOnPrivate: true, privateColorPublicIp: true }).tunnelAllowed, true);
});
test('4.8 BFD detection time math exact (1000 * 7 = 7000)', () => {
  assert.equal(sdwan.simulateTlocBfd({ helloIntervalMs: 1000, multiplier: 7 }).bfdDetectionMs, 7000);
});
test('4.9 BFD fast timer (250 * 3 = 750)', () => {
  assert.equal(sdwan.simulateTlocBfd({ helloIntervalMs: 250, multiplier: 3 }).bfdDetectionMs, 750);
});
test('4.10 AAR window math exact (600000 * 6 = 60 min)', () => {
  assert.equal(sdwan.simulateTlocBfd({ pollIntervalMs: 600000, appRouteMultiplier: 6 }).aarWindowMin, 60);
});
test('4.11 private1..private6 recognized as PRIVATE', () => {
  for (let i = 1; i <= 6; i++) assert.equal(sdwan.simulateTlocBfd({ localColor: `private${i}` }).localType, 'PRIVATE');
});
test('4.12 invalid hello interval throws', () => {
  assert.throws(() => sdwan.simulateTlocBfd({ helloIntervalMs: 50 }));
});
test('4.13 QA1: routerDown & tlocExtLinkDown block tunnel formation', () => {
  assert.equal(sdwan.simulateTlocBfd({ routerDown: true }).tunnelAllowed, false);
  assert.equal(sdwan.simulateTlocBfd({ tlocExtLinkDown: true }).tunnelAllowed, false);
});

// =========================================================================
// 5. AAR TIME-SERIES ENGINE (17 tests: 12 preserved + 5 QA1)
// =========================================================================
test('5.1 empty samples returns valid=false', () => {
  assert.equal(sdwan.evaluateAarTimeSeries({ samples: [] }).valid, false);
});
test('5.2 selects preferred color when in SLA', () => {
  const r = sdwan.evaluateAarTimeSeries({
    preferredColor: 'mpls', sla: { latencyMs: 50, lossPct: 1, jitterMs: 20 },
    samples: [{ interval: 1, tunnels: { mpls: { latencyMs: 20, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 10, lossPct: 0, jitterMs: 2 } } }]
  });
  assert.equal(r.timeline[0].chosen, 'mpls');
  assert.equal(r.timeline[0].reason, 'PREFERRED_IN_SLA');
});
test('5.3 switches to backup preferred when primary breaches SLA', () => {
  const r = sdwan.evaluateAarTimeSeries({
    preferredColor: 'mpls', backupPreferredColor: 'biz-internet', sla: { latencyMs: 50, lossPct: 1, jitterMs: 20 },
    samples: [{ interval: 1, tunnels: { mpls: { latencyMs: 120, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 40, lossPct: 0, jitterMs: 5 } } }]
  });
  assert.equal(r.timeline[0].chosen, 'biz-internet');
});
test('5.4 switches to other color in SLA when preferred and backup breach', () => {
  const r = sdwan.evaluateAarTimeSeries({
    preferredColor: 'mpls', backupPreferredColor: 'biz-internet', sla: { latencyMs: 50, lossPct: 1, jitterMs: 20 },
    samples: [{ interval: 1, tunnels: { mpls: { latencyMs: 120, lossPct: 2, jitterMs: 5 }, 'biz-internet': { latencyMs: 90, lossPct: 0, jitterMs: 5 }, lte: { latencyMs: 45, lossPct: 0, jitterMs: 5 } } }]
  });
  assert.equal(r.timeline[0].chosen, 'lte');
});
test('5.5 strict mode drops when zero tunnels meet SLA', () => {
  const r = sdwan.evaluateAarTimeSeries({
    strict: true, sla: { latencyMs: 30, lossPct: 0.5, jitterMs: 10 },
    samples: [{ interval: 1, tunnels: { mpls: { latencyMs: 100, lossPct: 2, jitterMs: 30 } } }]
  });
  assert.equal(r.timeline[0].chosen, 'DROP');
});
test('5.6 non-strict fallback picks best available tunnel', () => {
  const r = sdwan.evaluateAarTimeSeries({
    strict: false, sla: { latencyMs: 30, lossPct: 0.5, jitterMs: 10 },
    samples: [{ interval: 1, tunnels: { mpls: { latencyMs: 100, lossPct: 5, jitterMs: 30 }, 'biz-internet': { latencyMs: 60, lossPct: 1, jitterMs: 20 } } }]
  });
  assert.equal(r.timeline[0].chosen, 'biz-internet');
});
test('5.7 oscillation detected across alternating brownout series', () => {
  const r = sdwan.evaluateAarTimeSeries({
    preferredColor: 'mpls', sla: { latencyMs: 50, lossPct: 1, jitterMs: 20 },
    samples: [
      { interval: 1, tunnels: { mpls: { latencyMs: 20, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 30, lossPct: 0, jitterMs: 5 } } },
      { interval: 2, tunnels: { mpls: { latencyMs: 90, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 30, lossPct: 0, jitterMs: 5 } } },
      { interval: 3, tunnels: { mpls: { latencyMs: 20, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 30, lossPct: 0, jitterMs: 5 } } },
      { interval: 4, tunnels: { mpls: { latencyMs: 90, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 30, lossPct: 0, jitterMs: 5 } } }
    ]
  });
  assert.equal(r.oscillationDetected, true);
});
test('5.8 stable series has 0 switches', () => {
  const r = sdwan.evaluateAarTimeSeries({
    samples: [
      { interval: 1, tunnels: { mpls: { latencyMs: 20, lossPct: 0, jitterMs: 5 } } },
      { interval: 2, tunnels: { mpls: { latencyMs: 22, lossPct: 0, jitterMs: 6 } } }
    ]
  });
  assert.equal(r.switches, 0);
});
test('5.9 jitter breach triggers failover', () => {
  const r = sdwan.evaluateAarTimeSeries({
    sla: { latencyMs: 100, lossPct: 5, jitterMs: 10 },
    samples: [{ interval: 1, tunnels: { mpls: { latencyMs: 20, lossPct: 0, jitterMs: 25 }, 'biz-internet': { latencyMs: 40, lossPct: 0, jitterMs: 5 } } }]
  });
  assert.equal(r.timeline[0].chosen, 'biz-internet');
});
test('5.10 loss breach triggers failover', () => {
  const r = sdwan.evaluateAarTimeSeries({
    sla: { latencyMs: 100, lossPct: 1, jitterMs: 50 },
    samples: [{ interval: 1, tunnels: { mpls: { latencyMs: 20, lossPct: 2, jitterMs: 5 }, 'biz-internet': { latencyMs: 40, lossPct: 0.2, jitterMs: 5 } } }]
  });
  assert.equal(r.timeline[0].chosen, 'biz-internet');
});
test('5.11 exact SLA boundary passes', () => {
  const r = sdwan.evaluateAarTimeSeries({
    sla: { latencyMs: 50, lossPct: 1, jitterMs: 20 },
    samples: [{ interval: 1, tunnels: { mpls: { latencyMs: 50, lossPct: 1, jitterMs: 20 } } }]
  });
  assert.equal(r.timeline[0].chosen, 'mpls');
});
test('5.12 invalid SLA throws', () => {
  assert.throws(() => sdwan.evaluateAarTimeSeries({ sla: { latencyMs: -5 }, samples: [{}] }));
});
test('5.13 QA1 CRITICAL: negative latency/loss/jitter rejected', () => {
  assert.equal(sdwan.evaluateAarTimeSeries({ samples: [{ interval: 1, tunnels: { mpls: { latencyMs: -1, lossPct: -1, jitterMs: -1 } } }] }).valid, false);
});
test('5.14 QA1: loss > 100, NaN, Infinity rejected', () => {
  assert.equal(sdwan.evaluateAarTimeSeries({ samples: [{ interval: 1, tunnels: { mpls: { latencyMs: 10, lossPct: 101, jitterMs: 2 } } }] }).valid, false);
  assert.equal(sdwan.evaluateAarTimeSeries({ samples: [{ interval: 1, tunnels: { mpls: { latencyMs: NaN, lossPct: 0, jitterMs: 2 } } }] }).valid, false);
  assert.equal(sdwan.evaluateAarTimeSeries({ samples: [{ interval: 1, tunnels: { mpls: { latencyMs: Infinity, lossPct: 0, jitterMs: 2 } } }] }).valid, false);
});
test('5.15 QA1: duplicate interval rejected', () => {
  assert.equal(sdwan.evaluateAarTimeSeries({
    samples: [
      { interval: 1, tunnels: { mpls: { latencyMs: 10, lossPct: 0, jitterMs: 2 } } },
      { interval: 1, tunnels: { mpls: { latencyMs: 12, lossPct: 0, jitterMs: 2 } } }
    ]
  }).valid, false);
});
test('5.16 QA1: out-of-order interval emits warning', () => {
  const r = sdwan.evaluateAarTimeSeries({
    samples: [
      { interval: 3, tunnels: { mpls: { latencyMs: 10, lossPct: 0, jitterMs: 2 } } },
      { interval: 1, tunnels: { mpls: { latencyMs: 12, lossPct: 0, jitterMs: 2 } } }
    ]
  });
  assert.ok(r.warnings.some((w) => w.includes('OUT_OF_ORDER')));
});
test('5.17 QA1: stale/missing/down never treated as healthy', () => {
  const r = sdwan.evaluateAarTimeSeries({
    samples: [
      { interval: 1, tunnels: { mpls: { stale: true } } },
      { interval: 2, tunnels: {} },
      { interval: 3, tunnels: { mpls: { available: false } } }
    ]
  });
  assert.equal(r.timeline[0].healthState, 'STALE');
  assert.equal(r.timeline[1].healthState, 'INSUFFICIENT_EVIDENCE');
  assert.equal(r.timeline[2].healthState, 'DOWN');
});

// =========================================================================
// 6. CENTRALIZED POLICY SIMULATOR (17 tests: 12 preserved + 5 QA1)
// =========================================================================
test('6.1 empty rules returns valid=false', () => {
  assert.equal(sdwan.simulateCentralPolicy([], {}).valid, false);
});
test('6.2 matches first rule in sequence order', () => {
  const r = sdwan.simulateCentralPolicy([
    { seq: 10, name: 'first', vpn: 10, app: 'erp', action: 'accept' },
    { seq: 20, name: 'second', vpn: 10, app: 'erp', action: 'drop' }
  ], { vpn: 10, app: 'erp' });
  assert.equal(r.matchedSeq, 10);
});
test('6.3 detects shadowed rule accurately', () => {
  const r = sdwan.simulateCentralPolicy([
    { seq: 10, vpn: 10, app: 'any', action: 'accept' },
    { seq: 20, vpn: 10, app: 'erp', action: 'drop' }
  ], { vpn: 10, app: 'erp' });
  assert.equal(r.hasShadowing, true);
});
test('6.4 non-overlapping rules report no shadowing', () => {
  assert.equal(sdwan.simulateCentralPolicy([
    { seq: 10, vpn: 10, app: 'voice', action: 'accept' },
    { seq: 20, vpn: 20, app: 'erp', action: 'accept' }
  ], { vpn: 20, app: 'erp' }).hasShadowing, false);
});
test('6.5 default-drop when no rule matches', () => {
  assert.equal(sdwan.simulateCentralPolicy([{ seq: 10, vpn: 99, action: 'accept' }], { vpn: 10 }).action, 'default-drop');
});
test('6.6 direction mismatch skips rule', () => {
  assert.equal(sdwan.simulateCentralPolicy([
    { seq: 10, direction: 'from-tunnel', vpn: 10, action: 'drop' },
    { seq: 20, direction: 'from-service', vpn: 10, action: 'accept' }
  ], { direction: 'from-service', vpn: 10 }).matchedSeq, 20);
});
test('6.7 prefix mismatch skips rule', () => {
  assert.equal(sdwan.simulateCentralPolicy([
    { seq: 10, vpn: 10, srcPrefix: '10.99.0.0/24', action: 'drop' },
    { seq: 20, vpn: 10, srcPrefix: 'any', action: 'accept' }
  ], { vpn: 10, srcPrefix: '10.10.1.1/32' }).matchedSeq, 20);
});
test('6.8 preserves set actions on match', () => {
  const r = sdwan.simulateCentralPolicy([{ seq: 10, vpn: 10, action: 'accept', set: { natVpn0: true, dscp: 46 } }], { vpn: 10 });
  assert.equal(r.setActions.natVpn0, true);
  assert.equal(r.setActions.dscp, 46);
});
test('6.9 wildcard vpn shadows specific vpn', () => {
  assert.equal(sdwan.simulateCentralPolicy([
    { seq: 1, vpn: 'any', app: 'any', action: 'accept' },
    { seq: 2, vpn: 30, app: 'scada', action: 'drop' }
  ], { vpn: 30, app: 'scada' }).hasShadowing, true);
});
test('6.10 case-insensitive app matching works', () => {
  assert.equal(sdwan.simulateCentralPolicy([{ seq: 10, vpn: 10, app: 'M365', action: 'accept' }], { vpn: 10, app: 'm365' }).matchedSeq, 10);
});
test('6.11 dstPrefix check matches exact prefix', () => {
  assert.equal(sdwan.simulateCentralPolicy([{ seq: 10, vpn: 10, dstPrefix: '10.20.1.0/24', action: 'accept' }], { vpn: 10, dstPrefix: '10.20.1.0/24' }).matchedSeq, 10);
});
test('6.12 invalid vpn throws', () => {
  assert.throws(() => sdwan.simulateCentralPolicy([{ seq: 10 }], { vpn: -1 }));
});
test('6.13 QA1 CRITICAL: 10.1.1.1/32 contained in 10.0.0.0/8 (DROP seq 10)', () => {
  const r = sdwan.simulateCentralPolicy([
    { seq: 10, dstPrefix: '10.0.0.0/8', action: 'drop' },
    { seq: 20, action: 'accept' }
  ], { dstPrefix: '10.1.1.1/32' });
  assert.equal(r.matchedSeq, 10);
  assert.equal(r.action, 'drop');
});
test('6.14 QA1: CIDR boundaries /0, /30, /31, /32', () => {
  assert.equal(sdwan.simulateCentralPolicy([{ seq: 10, dstPrefix: '0.0.0.0/0', action: 'accept' }], { dstPrefix: '203.0.113.5/32' }).action, 'accept');
  assert.equal(sdwan.simulateCentralPolicy([{ seq: 10, dstPrefix: '192.168.1.0/30', action: 'drop' }], { dstPrefix: '192.168.1.3/32' }).action, 'drop');
  assert.equal(sdwan.simulateCentralPolicy([{ seq: 10, dstPrefix: '192.168.1.0/30', action: 'drop' }], { dstPrefix: '192.168.1.4/32' }).action, 'default-drop');
  assert.equal(sdwan.simulateCentralPolicy([{ seq: 10, dstPrefix: '192.168.1.0/31', action: 'accept' }], { dstPrefix: '192.168.1.1/32' }).action, 'accept');
});
test('6.15 QA1: malformed IPv4 & IPv6 rejected explicitly', () => {
  assert.equal(sdwan.simulateCentralPolicy([{ seq: 10, dstPrefix: '999.0.0.1/24' }], { dstPrefix: '10.0.0.1/32' }).valid, false);
  assert.equal(sdwan.simulateCentralPolicy([{ seq: 10, dstPrefix: '2001:db8::/32' }], { dstPrefix: '10.0.0.1/32' }).error.includes('UNSUPPORTED_IPV6'), true);
});
test('6.16 QA1: CIDR supernet shadows subnet', () => {
  assert.equal(sdwan.simulateCentralPolicy([
    { seq: 10, vpn: 10, dstPrefix: '10.0.0.0/8', action: 'drop' },
    { seq: 20, vpn: 10, dstPrefix: '10.1.0.0/16', action: 'accept' }
  ], { vpn: 10, dstPrefix: '10.1.1.1/32' }).hasShadowing, true);
});
test('6.17 QA1: disabled rule skipped & DSCP matching enforced', () => {
  assert.equal(sdwan.simulateCentralPolicy([
    { seq: 10, enabled: false, dstPrefix: '10.0.0.0/8', action: 'drop' },
    { seq: 20, dscp: 46, dstPrefix: '10.0.0.0/8', action: 'accept' }
  ], { dstPrefix: '10.1.1.1/32', dscp: 46 }).matchedSeq, 20);
});

// =========================================================================
// 7. QOS & MTU CALCULATOR (10 tests — 100% preserved)
// =========================================================================
test('7.1 default 1500B IPsec NAT-T gives 73B overhead & 1427 MTU', () => {
  const r = sdwan.calculateWanQos({ outerMtu: 1500, natTraversal: true });
  assert.equal(r.encapOverheadBytes, 73);
  assert.equal(r.effectiveTunnelMtu, 1427);
  assert.equal(r.recommendedTcpMss, 1387);
});
test('7.2 IPsec non-NAT-T gives 65B overhead', () => {
  assert.equal(sdwan.calculateWanQos({ outerMtu: 1500, natTraversal: false }).encapOverheadBytes, 65);
});
test('7.3 GRE encap gives 24B overhead', () => {
  assert.equal(sdwan.calculateWanQos({ outerMtu: 1500, encap: 'GRE' }).encapOverheadBytes, 24);
});
test('7.4 over-allocated queues flagged', () => {
  assert.equal(sdwan.calculateWanQos({ voicePct: 40, criticalPct: 40, businessPct: 30, defaultPct: 10 }).overAllocated, true);
});
test('7.5 high LLQ warns VOICE_LLQ_HIGH', () => {
  assert.ok(sdwan.calculateWanQos({ voicePct: 40, criticalPct: 30, businessPct: 20, defaultPct: 10 }).warnings.some((w) => w.startsWith('VOICE_LLQ_HIGH')));
});
test('7.6 low outer MTU warns LOW_TUNNEL_MTU', () => {
  assert.ok(sdwan.calculateWanQos({ outerMtu: 1400 }).warnings.some((w) => w.startsWith('LOW_TUNNEL_MTU')));
});
test('7.7 Mbps allocations exact', () => {
  const r = sdwan.calculateWanQos({ linkBandwidthMbps: 200, voicePct: 20, criticalPct: 40, businessPct: 25, defaultPct: 15 });
  assert.equal(r.queues[0].mbps, 40);
  assert.equal(r.queues[1].mbps, 80);
});
test('7.8 jumbo 9000 MTU yields >8900 effective MTU', () => {
  assert.ok(sdwan.calculateWanQos({ outerMtu: 9000 }).effectiveTunnelMtu > 8900);
});
test('7.9 invalid outer MTU throws', () => {
  assert.throws(() => sdwan.calculateWanQos({ outerMtu: 300 }));
});
test('7.10 default queues sum to 100%', () => {
  assert.equal(sdwan.calculateWanQos({}).totalAllocatedPct, 100);
});

// =========================================================================
// 8. END-TO-END PACKET WALK (8 tests: 6 preserved + 2 QA1)
// =========================================================================
for (const flow of ['branch-to-branch', 'branch-to-dc', 'branch-to-dia', 'branch-to-sig', 'branch-to-cloud']) {
  test(`8.x packet walk ${flow} returns >=4 hops`, () => {
    const r = sdwan.walkSdwanPacket(flow);
    assert.equal(r.valid, true);
    assert.ok(r.hops.length >= 4);
  });
}
test('8.6 unknown flow returns valid=false', () => {
  assert.equal(sdwan.walkSdwanPacket('mars-to-moon').valid, false);
});
test('8.7 QA1: BFD fail / missing return route reports FAILED + firstFailure', () => {
  const r = sdwan.walkSdwanPacket({ flowKey: 'branch-to-dc', bfdUp: 'FAIL', returnRoute: 'FAIL' });
  assert.equal(r.outcome, 'FAILED');
  assert.equal(r.firstFailure.key, 'bfdUp');
});
test('8.8 QA1: UNKNOWN dependency reports INCOMPLETE_EVIDENCE', () => {
  const r = sdwan.walkSdwanPacket({ flowKey: 'branch-to-cloud', securityInspection: 'UNKNOWN' });
  assert.equal(r.outcome, 'INCOMPLETE_EVIDENCE');
  assert.deepEqual(r.missingEvidence, ['securityInspection']);
});

// =========================================================================
// 9. MIGRATION PLANNER & NON-PREEMPTIVE SCHEDULER (25 tests)
// =========================================================================
test('9.1 empty gates return HOLD_MISSING_EVIDENCE', () => {
  assert.equal(sdwan.planSdwanMigration({}).decision, 'HOLD_MISSING_EVIDENCE');
});
test('9.2 ALL gates NOT_APPLICABLE never returns GO', () => {
  const g = {};
  sdwan.SDWAN_GATES.forEach((gate) => { g[gate.id] = 'NOT_APPLICABLE'; });
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotStatus: 'PASS' }).decision, 'HOLD_INVALID_EXEMPTION');
});
test('9.3 single mandatory gate NOT_APPLICABLE returns HOLD_INVALID_EXEMPTION', () => {
  const g = allApplicablePass();
  g.rollbackTested = 'NOT_APPLICABLE';
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotStatus: 'PASS' }).decision, 'HOLD_INVALID_EXEMPTION');
});
test('9.4 conditional gate NOT_APPLICABLE without justification blocked', () => {
  const g = allApplicablePass();
  g.otSafetyExcluded = { state: 'NOT_APPLICABLE', applicability: 'NOT_APPLICABLE', justification: 'no' };
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotStatus: 'PASS' }).decision, 'HOLD_INVALID_EXEMPTION');
});
test('9.5 conditional gate NOT_APPLICABLE with >=10 char justification passes', () => {
  const g = allApplicablePass();
  g.otSafetyExcluded = { state: 'NOT_APPLICABLE', applicability: 'NOT_APPLICABLE', justification: 'Pure corporate office site with zero OT PLCs.' };
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotStatus: 'PASS' }).decision, 'GO_FOR_WAVE');
});
test('9.6 failed mandatory gate returns HOLD_FAILED_GATE', () => {
  const g = allApplicablePass();
  g.controlConnectionsUp = 'FAIL';
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotStatus: 'PASS' }).decision, 'HOLD_FAILED_GATE');
});
test('9.7 activeFailureRollback overrides to ROLLBACK_REQUIRED', () => {
  assert.equal(sdwan.planSdwanMigration({ gates: allApplicablePass(), pilotStatus: 'PASS', activeFailureRollback: true }).decision, 'ROLLBACK_REQUIRED');
});
test('9.8 stale mandatory gate returns MANUAL_REVIEW_REQUIRED', () => {
  const g = allApplicablePass();
  g.underlayCircuitsTested = 'STALE';
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotStatus: 'PASS' }).decision, 'MANUAL_REVIEW_REQUIRED');
});
test('9.9 REQUIRES_REVIEW mandatory gate returns MANUAL_REVIEW_REQUIRED', () => {
  const g = allApplicablePass();
  g.routingLoopGuards = 'REQUIRES_REVIEW';
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotStatus: 'PASS' }).decision, 'MANUAL_REVIEW_REQUIRED');
});
test('9.10 QA1.1 CRITICAL: applicable CONDITIONAL gate UNKNOWN returns HOLD_MISSING_EVIDENCE', () => {
  const g = allMandatoryPassOnly();
  g.otSafetyExcluded = { applicability: 'APPLICABLE', state: 'UNKNOWN' };
  g.appQoeBaseline = { applicability: 'APPLICABLE', state: 'UNKNOWN' };
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotStatus: 'PASS' }).decision, 'HOLD_MISSING_EVIDENCE');
});
test('9.11 QA1.1 CRITICAL: applicable CONDITIONAL gate STALE returns MANUAL_REVIEW_REQUIRED', () => {
  const g = allApplicablePass();
  g.otSafetyExcluded = { applicability: 'APPLICABLE', state: 'STALE' };
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotStatus: 'PASS' }).decision, 'MANUAL_REVIEW_REQUIRED');
});
test('9.12 QA1.1: applicable CONDITIONAL gate NOT_CHECKED returns HOLD_MISSING_EVIDENCE', () => {
  const g = allApplicablePass();
  g.appQoeBaseline = { applicability: 'APPLICABLE', state: 'NOT_CHECKED' };
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotStatus: 'PASS' }).decision, 'HOLD_MISSING_EVIDENCE');
});
test('9.13 QA1.1: applicable CONDITIONAL gate FAIL returns HOLD_FAILED_GATE', () => {
  const g = allApplicablePass();
  g.otSafetyExcluded = { applicability: 'APPLICABLE', state: 'FAIL' };
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotStatus: 'PASS' }).decision, 'HOLD_FAILED_GATE');
});
test('9.14 QA1.1: contradictory applicability=APPLICABLE + state=NOT_APPLICABLE blocked', () => {
  const g = allApplicablePass();
  g.otSafetyExcluded = { applicability: 'APPLICABLE', state: 'NOT_APPLICABLE', justification: 'valid length justification' };
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotStatus: 'PASS' }).decision, 'HOLD_INVALID_EXEMPTION');
});
test('9.15 QA1.1 CRITICAL: 3 sites, 2 techs, 60m, 100m window => SPLIT_WAVE_WINDOW (makespan 120m)', () => {
  const r = sdwan.planSdwanMigration({
    gates: allApplicablePass(), pilotStatus: 'PASS',
    sitesCount: 3, technicians: 2, minutesPerSite: 60, windowMinutes: 100,
    prepMinutes: 0, validationMinutes: 0, rollbackReserveMinutes: 0
  });
  assert.equal(r.makespanMin, 120);
  assert.equal(r.scheduleOptimality, 'EXACT_OPTIMAL_IDENTICAL_TASKS');
  assert.equal(r.decision, 'SPLIT_WAVE_WINDOW');
});
test('9.16 QA1.1: 3 sites, 2 techs, 60m, 120m window => GO_FOR_WAVE', () => {
  const r = sdwan.planSdwanMigration({
    gates: allApplicablePass(), pilotStatus: 'PASS',
    sitesCount: 3, technicians: 2, minutesPerSite: 60, windowMinutes: 120,
    prepMinutes: 0, validationMinutes: 0, rollbackReserveMinutes: 0
  });
  assert.equal(r.makespanMin, 120);
  assert.equal(r.decision, 'GO_FOR_WAVE');
});
test('9.17 QA1.1: heterogeneous durations use LPT heuristic without overlapping assignments', () => {
  const r = sdwan.planSdwanMigration({
    gates: allApplicablePass(), pilotStatus: 'PASS', technicians: 2, windowMinutes: 240,
    sites: [
      { name: 'A', workMinutes: 90, prepMinutes: 0, validationMinutes: 0, rollbackReserveMinutes: 0, windowMinutes: 240 },
      { name: 'B', workMinutes: 60, prepMinutes: 0, validationMinutes: 0, rollbackReserveMinutes: 0, windowMinutes: 240 },
      { name: 'C', workMinutes: 45, prepMinutes: 0, validationMinutes: 0, rollbackReserveMinutes: 0, windowMinutes: 240 }
    ]
  });
  assert.equal(r.scheduleOptimality, 'HEURISTIC_LPT_FEASIBLE_CHECK');
  assert.equal(r.decision, 'GO_FOR_WAVE');
  assert.equal(r.makespanMin, 105);
});
test('9.18 QA1.1: inconsistent sitesCount vs sites.length rejected', () => {
  const r = sdwan.planSdwanMigration({
    sitesCount: 5,
    sites: [{ name: 'ONLY-ONE', workMinutes: 60, windowMinutes: 240 }]
  });
  assert.equal(r.valid, false);
  assert.match(r.error, /INCONSISTENT_SITE_COUNT/);
});
test('9.19 QA1.1: one oversized site blocks campaign', () => {
  const r = sdwan.planSdwanMigration({
    gates: allApplicablePass(), pilotStatus: 'PASS', technicians: 4, windowMinutes: 480,
    sites: [{ name: 'HUGE-PLANT', workMinutes: 120, prepMinutes: 30, validationMinutes: 30, rollbackReserveMinutes: 30, windowMinutes: 150, mandatory: true }]
  });
  assert.equal(r.decision, 'SPLIT_WAVE_WINDOW');
  assert.equal(r.blockingSites[0].name, 'HUGE-PLANT');
});
test('9.20 all pass without pilot returns GO_FOR_PILOT', () => {
  assert.equal(sdwan.planSdwanMigration({ gates: allApplicablePass(), pilotStatus: 'NOT_RUN' }).decision, 'GO_FOR_PILOT');
});
test('9.21 pilotStatus FAIL returns HOLD_PILOT_FAILURE', () => {
  assert.equal(sdwan.planSdwanMigration({ gates: allApplicablePass(), pilotStatus: 'FAIL' }).decision, 'HOLD_PILOT_FAILURE');
});
test('9.22 unknown gate string treated as missing evidence', () => {
  const g = allApplicablePass();
  g.designHldApproved = 'MAGIC_PASS';
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotStatus: 'PASS' }).decision, 'HOLD_MISSING_EVIDENCE');
});
test('9.23 optional gate unchecked does not block GO_FOR_WAVE', () => {
  const g = allApplicablePass();
  g.stakeholderComms = 'NOT_CHECKED';
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotStatus: 'PASS' }).decision, 'GO_FOR_WAVE');
});
test('9.24 invalid sitesCount throws', () => {
  assert.throws(() => sdwan.planSdwanMigration({ sitesCount: 0 }));
});
test('9.25 zero passed mandatory gates never returns GO', () => {
  assert.notEqual(sdwan.planSdwanMigration({ pilotStatus: 'PASS' }).decision, 'GO_FOR_WAVE');
});

// =========================================================================
// 10. INCIDENT CHALLENGE & 4 MODES (10 tests)
// =========================================================================
test('10.1 unknown challengeId rejected', () => {
  assert.equal(sdwan.scoreSdwanChallenge({ challengeId: 'bad' }).valid, false);
});
test('10.2 trusted caller booleans ignored & unknown probes ignored', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'ctrl-dtls-blocked', selectedProbes: ['bogus-probe'],
    rootCauseCorrect: true, fixSafe: true, rollbackStated: true
  });
  assert.equal(r.totalScore, 0);
  assert.equal(r.zeroEvidence, true);
  assert.deepEqual(r.ignoredUnknownProbes, ['bogus-probe']);
});
test('10.3 full legitimate submission scores 100 PRINCIPAL_READY', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'ctrl-dtls-blocked', mode: 'CHALLENGE',
    selectedScope: 'underlay-wan', selectedHypothesis: 'fw-dtls',
    selectedProbes: ['show sdwan control connections', 'show sdwan control local-properties', 'show ip route vrf global'],
    selectedRootCause: 'udp-12346-blocked', selectedFix: 'permit-dtls', selectedVerification: 'verify-ctrl-up'
  });
  assert.equal(r.totalScore, 100);
  assert.equal(r.grade, 'PRINCIPAL_READY');
  assert.equal(r.answerKey, null);
});
test('10.4 LEARN mode returns PRACTICE_ONLY + answerKey', () => {
  const r = sdwan.scoreSdwanChallenge({ challengeId: 'ctrl-dtls-blocked', mode: 'LEARN' });
  assert.equal(r.competitiveGrade, false);
  assert.equal(r.grade, 'PRACTICE_ONLY');
  assert.ok(r.answerKey && r.answerKey.rootCause === 'udp-12346-blocked');
});
test('10.5 GUIDED mode applies hint penalty', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'ctrl-dtls-blocked', mode: 'GUIDED', hintsUsed: 2,
    selectedScope: 'underlay-wan', selectedHypothesis: 'fw-dtls',
    selectedProbes: ['show sdwan control connections', 'show sdwan control local-properties', 'show ip route vrf global'],
    selectedRootCause: 'udp-12346-blocked', selectedFix: 'permit-dtls', selectedVerification: 'verify-ctrl-up'
  });
  assert.equal(r.breakdown.hintPenalty, -10);
  assert.equal(r.totalScore, 90);
});
test('10.6 TIMED_INTERVIEW flags timeout & deducts penalty', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'ctrl-dtls-blocked', mode: 'TIMED_INTERVIEW', timeLimitSec: 120, elapsedSec: 150,
    selectedScope: 'underlay-wan', selectedHypothesis: 'fw-dtls',
    selectedProbes: ['show sdwan control connections', 'show sdwan control local-properties', 'show ip route vrf global'],
    selectedRootCause: 'udp-12346-blocked', selectedFix: 'permit-dtls', selectedVerification: 'verify-ctrl-up'
  });
  assert.equal(r.timedOut, true);
  assert.equal(r.breakdown.timeoutPenalty, -15);
  assert.equal(r.totalScore, 85);
});
test('10.7 duplicate probes deduplicated', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'ctrl-dtls-blocked',
    selectedProbes: ['show sdwan control connections', 'SHOW SDWAN CONTROL CONNECTIONS']
  });
  assert.equal(r.deduplicatedProbeCount, 1);
});
test('10.8 disruptive fix deducts -30', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'ctrl-dtls-blocked',
    selectedScope: 'underlay-wan', selectedProbes: ['show sdwan control connections', 'show sdwan control local-properties'],
    selectedFix: 'disable-fw'
  });
  assert.equal(r.breakdown.disruptivePenalty, -30);
});
test('10.9 zero-evidence guess capped <=35', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'ctrl-dtls-blocked', selectedScope: 'underlay-wan', selectedHypothesis: 'fw-dtls',
    selectedProbes: [], selectedRootCause: 'udp-12346-blocked', selectedFix: 'permit-dtls', selectedVerification: 'verify-ctrl-up'
  });
  assert.equal(r.zeroEvidence, true);
  assert.ok(r.totalScore <= 35);
});
test('10.10 at least 3 built-in challenges defined', () => {
  assert.ok(sdwan.SDWAN_CHALLENGES.length >= 3);
});
test('QA2 deadline survives throttled callbacks and expires on equality', () => {
  let ms = 123;
  const read = sdwan.interviewClock(180, () => ms);
  ms += 179999;
  assert.equal(read().remaining, 1);
  assert.equal(read().expired, false);
  ms++;
  assert.equal(read().expired, true);
  assert.equal(sdwan.scoreSdwanChallenge({ challengeId: 'ctrl-dtls-blocked', mode: 'TIMED_INTERVIEW', timeLimitSec: 180, elapsedSec: read().elapsed }).timedOut, true);
  ms += 42000;
  assert.equal(read().elapsed, 222);
  assert.equal(read().remaining, 0);
});
test('10.11 QA1.1f: selectable time limits 3m/5m/10m/15m evaluate deterministically', () => {
  for (const lim of [180, 300, 600, 900]) {
    const ok = sdwan.scoreSdwanChallenge({ challengeId: 'ctrl-dtls-blocked', mode: 'TIMED_INTERVIEW', timeLimitSec: lim, elapsedSec: lim - 5 });
    const expired = sdwan.scoreSdwanChallenge({ challengeId: 'ctrl-dtls-blocked', mode: 'TIMED_INTERVIEW', timeLimitSec: lim, elapsedSec: lim + 1 });
    assert.equal(ok.timedOut, false);
    assert.equal(expired.timedOut, true);
    assert.equal(expired.timeLimitSec, lim);
  }
});
test('10.12 QA1.1f: rendered UK and PL labels contain zero Cyrillic in PL', () => {
  const defaults = { '#sdw-sites': '50', '#sdw-reg': '3', '#sdw-bw': '200' };
  const mkWork = () => {
    const els = {};
    const makeEl = (sel) => ({ innerHTML: '', textContent: '', value: defaults[sel] || '', checked: false, classList: { toggle() {} }, querySelector: (s) => (els[s] ||= makeEl(s)), querySelectorAll: () => [] });
    return makeEl('');
  };
  const work = mkWork();
  sdwan.renderSdwanTools(work, { lang: 'pl' });
  assert.ok(work.innerHTML.includes('Stanowisko inżynierskie'));
  assert.ok(!/[\u0400-\u04FF]/.test(work.innerHTML));
  const workUk = mkWork();
  sdwan.renderSdwanTools(workUk, { lang: 'uk' });
  assert.ok(workUk.innerHTML.includes('Інженерний стенд'));
});

if (process.exitCode) {
  console.error(`SD-WAN QA1.1 tests FAILED after ${passed} passed.`);
} else {
  console.log(`sdwan-tools.test.cjs: ${passed}/${passed} PASS`);
}
