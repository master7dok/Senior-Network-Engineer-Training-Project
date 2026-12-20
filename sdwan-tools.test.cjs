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

// 1. WAN Architecture Designer (12 tests)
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
  const r = sdwan.designWanArchitecture({ transports: ['mpls'] });
  assert.ok(r.warnings.some((w) => w.startsWith('SPOF_TRANSPORT')));
});
test('1.5 single router warns SPOF_HARDWARE', () => {
  const r = sdwan.designWanArchitecture({ dualRouterSites: false });
  assert.ok(r.warnings.some((w) => w.startsWith('SPOF_HARDWARE')));
});
test('1.6 >500 sites 1 region warns SCALE_MRF', () => {
  const r = sdwan.designWanArchitecture({ sites: 600, regions: 1 });
  assert.ok(r.warnings.some((w) => w.startsWith('SCALE_MRF')));
});
test('1.7 OT without isolation warns OT_SEGMENTATION', () => {
  const r = sdwan.designWanArchitecture({ hasManufacturingOt: true, otVrfIsolation: false });
  assert.ok(r.warnings.some((w) => w.startsWith('OT_SEGMENTATION')));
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

// 2. Control Connection Simulator (12 tests)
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
  const r = sdwan.simulateControlConnections({ orgMatch: false });
  assert.equal(r.finalState, 'CHALLENGE_REJECTED');
});
test('2.7 Invalid cert stops in CERT_INVALID', () => {
  const r = sdwan.simulateControlConnections({ certValid: false });
  assert.equal(r.finalState, 'CERT_INVALID');
});
test('2.8 Missing serial stops in AUTH_FAIL', () => {
  const r = sdwan.simulateControlConnections({ serialAuthorized: false });
  assert.equal(r.finalState, 'AUTH_FAIL');
});
test('2.9 Symmetric NAT emits warning yet connects to controllers', () => {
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
  const r = sdwan.simulateControlConnections({ orgMatch: false });
  assert.equal(r.steps.length, 3);
});

// 3. OMP Best-Path Engine (15 tests)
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
test('3.5 lower admin distance wins', () => {
  const r = sdwan.selectOmpBestPath([
    { id: 'ad251', adminDistance: 251, preference: 500 },
    { id: 'ad20', adminDistance: 20, preference: 0 }
  ]);
  assert.deepEqual(r.bestPaths, ['ad20']);
  assert.equal(r.winningRule, 'ADMIN_DISTANCE');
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

// 4. TLOC & BFD Matrix (12 tests)
test('4.1 same private color mpls->mpls allowed', () => {
  const r = sdwan.simulateTlocBfd({ localColor: 'mpls', remoteColor: 'mpls' });
  assert.equal(r.tunnelAllowed, true);
  assert.equal(r.localType, 'PRIVATE');
});
test('4.2 public colors biz-internet->public-internet allowed without restrict', () => {
  const r = sdwan.simulateTlocBfd({ localColor: 'biz-internet', remoteColor: 'public-internet' });
  assert.equal(r.tunnelAllowed, true);
  assert.equal(r.localType, 'PUBLIC');
});
test('4.3 restrict blocks cross-color pairing', () => {
  const r = sdwan.simulateTlocBfd({ localColor: 'mpls', remoteColor: 'biz-internet', localRestrict: true });
  assert.equal(r.tunnelAllowed, false);
  assert.match(r.reason, /BLOCKED_BY_RESTRICT/);
});
test('4.4 remote restrict also blocks cross-color', () => {
  const r = sdwan.simulateTlocBfd({ localColor: 'lte', remoteColor: 'mpls', remoteRestrict: true });
  assert.equal(r.tunnelAllowed, false);
});
test('4.5 restrict permits identical colors', () => {
  const r = sdwan.simulateTlocBfd({ localColor: 'mpls', remoteColor: 'mpls', localRestrict: true, remoteRestrict: true });
  assert.equal(r.tunnelAllowed, true);
});
test('4.6 carrier NAT on private color without mapping warns/blocks', () => {
  const r = sdwan.simulateTlocBfd({ localColor: 'mpls', remoteColor: 'mpls', carrierNatOnPrivate: true });
  assert.equal(r.tunnelAllowed, false);
  assert.match(r.reason, /WARNING_PRIVATE_CARRIER_NAT/);
});
test('4.7 carrier NAT on private color with mapping allowed', () => {
  const r = sdwan.simulateTlocBfd({ localColor: 'mpls', remoteColor: 'mpls', carrierNatOnPrivate: true, privateColorPublicIp: true });
  assert.equal(r.tunnelAllowed, true);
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

// 5. AAR Time-Series Engine (12 tests)
test('5.1 empty samples returns valid=false', () => {
  assert.equal(sdwan.evaluateAarTimeSeries({ samples: [] }).valid, false);
});
test('5.2 selects preferred color when in SLA', () => {
  const r = sdwan.evaluateAarTimeSeries({
    preferredColor: 'mpls',
    sla: { latencyMs: 50, lossPct: 1, jitterMs: 20 },
    samples: [{ interval: 1, tunnels: { mpls: { latencyMs: 20, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 10, lossPct: 0, jitterMs: 2 } } }]
  });
  assert.equal(r.timeline[0].chosen, 'mpls');
  assert.equal(r.timeline[0].reason, 'PREFERRED_IN_SLA');
});
test('5.3 switches to backup preferred when primary breaches SLA', () => {
  const r = sdwan.evaluateAarTimeSeries({
    preferredColor: 'mpls', backupPreferredColor: 'biz-internet',
    sla: { latencyMs: 50, lossPct: 1, jitterMs: 20 },
    samples: [{ interval: 1, tunnels: { mpls: { latencyMs: 120, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 40, lossPct: 0, jitterMs: 5 } } }]
  });
  assert.equal(r.timeline[0].chosen, 'biz-internet');
  assert.equal(r.timeline[0].reason, 'BACKUP_PREFERRED_IN_SLA');
});
test('5.4 switches to other color in SLA when preferred and backup breach', () => {
  const r = sdwan.evaluateAarTimeSeries({
    preferredColor: 'mpls', backupPreferredColor: 'biz-internet',
    sla: { latencyMs: 50, lossPct: 1, jitterMs: 20 },
    samples: [{ interval: 1, tunnels: { mpls: { latencyMs: 120, lossPct: 2, jitterMs: 5 }, 'biz-internet': { latencyMs: 90, lossPct: 0, jitterMs: 5 }, lte: { latencyMs: 45, lossPct: 0, jitterMs: 5 } } }]
  });
  assert.equal(r.timeline[0].chosen, 'lte');
  assert.equal(r.timeline[0].reason, 'OTHER_COLOR_IN_SLA');
});
test('5.5 strict mode drops when zero tunnels meet SLA', () => {
  const r = sdwan.evaluateAarTimeSeries({
    strict: true,
    sla: { latencyMs: 30, lossPct: 0.5, jitterMs: 10 },
    samples: [{ interval: 1, tunnels: { mpls: { latencyMs: 100, lossPct: 2, jitterMs: 30 } } }]
  });
  assert.equal(r.timeline[0].chosen, 'DROP');
  assert.equal(r.timeline[0].reason, 'STRICT_NO_SLA_MATCH');
});
test('5.6 non-strict fallback picks best available tunnel', () => {
  const r = sdwan.evaluateAarTimeSeries({
    strict: false,
    sla: { latencyMs: 30, lossPct: 0.5, jitterMs: 10 },
    samples: [{ interval: 1, tunnels: { mpls: { latencyMs: 100, lossPct: 5, jitterMs: 30 }, 'biz-internet': { latencyMs: 60, lossPct: 1, jitterMs: 20 } } }]
  });
  assert.equal(r.timeline[0].chosen, 'biz-internet');
  assert.equal(r.timeline[0].reason, 'FALLBACK_BEST_AVAILABLE');
});
test('5.7 oscillation detected across alternating brownout series', () => {
  const r = sdwan.evaluateAarTimeSeries({
    preferredColor: 'mpls',
    sla: { latencyMs: 50, lossPct: 1, jitterMs: 20 },
    samples: [
      { tunnels: { mpls: { latencyMs: 20, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 30, lossPct: 0, jitterMs: 5 } } },
      { tunnels: { mpls: { latencyMs: 90, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 30, lossPct: 0, jitterMs: 5 } } },
      { tunnels: { mpls: { latencyMs: 20, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 30, lossPct: 0, jitterMs: 5 } } },
      { tunnels: { mpls: { latencyMs: 90, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 30, lossPct: 0, jitterMs: 5 } } }
    ]
  });
  assert.equal(r.switches, 3);
  assert.equal(r.oscillationDetected, true);
});
test('5.8 stable series has 0 switches', () => {
  const r = sdwan.evaluateAarTimeSeries({
    samples: [
      { tunnels: { mpls: { latencyMs: 20, lossPct: 0, jitterMs: 5 } } },
      { tunnels: { mpls: { latencyMs: 22, lossPct: 0, jitterMs: 6 } } }
    ]
  });
  assert.equal(r.switches, 0);
  assert.equal(r.oscillationDetected, false);
});
test('5.9 jitter breach triggers failover', () => {
  const r = sdwan.evaluateAarTimeSeries({
    sla: { latencyMs: 100, lossPct: 5, jitterMs: 10 },
    samples: [{ tunnels: { mpls: { latencyMs: 20, lossPct: 0, jitterMs: 25 }, 'biz-internet': { latencyMs: 40, lossPct: 0, jitterMs: 5 } } }]
  });
  assert.equal(r.timeline[0].chosen, 'biz-internet');
});
test('5.10 loss breach triggers failover', () => {
  const r = sdwan.evaluateAarTimeSeries({
    sla: { latencyMs: 100, lossPct: 1, jitterMs: 50 },
    samples: [{ tunnels: { mpls: { latencyMs: 20, lossPct: 2, jitterMs: 5 }, 'biz-internet': { latencyMs: 40, lossPct: 0.2, jitterMs: 5 } } }]
  });
  assert.equal(r.timeline[0].chosen, 'biz-internet');
});
test('5.11 exact SLA boundary passes', () => {
  const r = sdwan.evaluateAarTimeSeries({
    sla: { latencyMs: 50, lossPct: 1, jitterMs: 20 },
    samples: [{ tunnels: { mpls: { latencyMs: 50, lossPct: 1, jitterMs: 20 } } }]
  });
  assert.equal(r.timeline[0].chosen, 'mpls');
});
test('5.12 invalid SLA throws', () => {
  assert.throws(() => sdwan.evaluateAarTimeSeries({ sla: { latencyMs: -5 }, samples: [{}] }));
});

// 6. Centralized Policy Simulator (12 tests)
test('6.1 empty rules returns valid=false', () => {
  assert.equal(sdwan.simulateCentralPolicy([], {}).valid, false);
});
test('6.2 matches first rule in sequence order', () => {
  const r = sdwan.simulateCentralPolicy([
    { seq: 10, name: 'first', vpn: 10, app: 'erp', action: 'accept' },
    { seq: 20, name: 'second', vpn: 10, app: 'erp', action: 'drop' }
  ], { vpn: 10, app: 'erp' });
  assert.equal(r.matchedSeq, 10);
  assert.equal(r.action, 'accept');
});
test('6.3 detects shadowed rule accurately', () => {
  const r = sdwan.simulateCentralPolicy([
    { seq: 10, vpn: 10, app: 'any', action: 'accept' },
    { seq: 20, vpn: 10, app: 'erp', action: 'drop' }
  ], { vpn: 10, app: 'erp' });
  assert.equal(r.hasShadowing, true);
  assert.deepEqual(r.shadowedRules[0], { shadowingSeq: 10, shadowedSeq: 20 });
});
test('6.4 non-overlapping rules report no shadowing', () => {
  const r = sdwan.simulateCentralPolicy([
    { seq: 10, vpn: 10, app: 'voice', action: 'accept' },
    { seq: 20, vpn: 20, app: 'erp', action: 'accept' }
  ], { vpn: 20, app: 'erp' });
  assert.equal(r.hasShadowing, false);
});
test('6.5 default-drop when no rule matches', () => {
  const r = sdwan.simulateCentralPolicy([{ seq: 10, vpn: 99, action: 'accept' }], { vpn: 10 });
  assert.equal(r.action, 'default-drop');
  assert.equal(r.matchedSeq, null);
});
test('6.6 direction mismatch skips rule', () => {
  const r = sdwan.simulateCentralPolicy([
    { seq: 10, direction: 'from-tunnel', vpn: 10, action: 'drop' },
    { seq: 20, direction: 'from-service', vpn: 10, action: 'accept' }
  ], { direction: 'from-service', vpn: 10 });
  assert.equal(r.matchedSeq, 20);
});
test('6.7 prefix mismatch skips rule', () => {
  const r = sdwan.simulateCentralPolicy([
    { seq: 10, vpn: 10, srcPrefix: '10.99.0.0/24', action: 'drop' },
    { seq: 20, vpn: 10, srcPrefix: 'any', action: 'accept' }
  ], { vpn: 10, srcPrefix: '10.10.1.0/24' });
  assert.equal(r.matchedSeq, 20);
});
test('6.8 preserves set actions on match', () => {
  const r = sdwan.simulateCentralPolicy([{ seq: 10, vpn: 10, action: 'accept', set: { natVpn0: true, dscp: 46 } }], { vpn: 10 });
  assert.equal(r.setActions.natVpn0, true);
  assert.equal(r.setActions.dscp, 46);
});
test('6.9 wildcard vpn shadows specific vpn', () => {
  const r = sdwan.simulateCentralPolicy([
    { seq: 1, vpn: 'any', app: 'any', action: 'accept' },
    { seq: 2, vpn: 30, app: 'scada', action: 'drop' }
  ], { vpn: 30, app: 'scada' });
  assert.equal(r.hasShadowing, true);
});
test('6.10 case-insensitive app matching works', () => {
  const r = sdwan.simulateCentralPolicy([{ seq: 10, vpn: 10, app: 'M365', action: 'accept' }], { vpn: 10, app: 'm365' });
  assert.equal(r.matchedSeq, 10);
});
test('6.11 dstPrefix check matches exact prefix', () => {
  const r = sdwan.simulateCentralPolicy([{ seq: 10, vpn: 10, dstPrefix: '10.20.1.0/24', action: 'accept' }], { vpn: 10, dstPrefix: '10.20.1.0/24' });
  assert.equal(r.matchedSeq, 10);
});
test('6.12 invalid vpn throws', () => {
  assert.throws(() => sdwan.simulateCentralPolicy([{ seq: 10 }], { vpn: -1 }));
});

// 7. QoS, Overhead, MTU & MSS Calculator (10 tests)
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
  const r = sdwan.calculateWanQos({ voicePct: 40, criticalPct: 40, businessPct: 30, defaultPct: 10 });
  assert.equal(r.overAllocated, true);
  assert.ok(r.warnings.some((w) => w.startsWith('OVER_ALLOCATED')));
});
test('7.5 high LLQ warns VOICE_LLQ_HIGH', () => {
  const r = sdwan.calculateWanQos({ voicePct: 40, criticalPct: 30, businessPct: 20, defaultPct: 10 });
  assert.ok(r.warnings.some((w) => w.startsWith('VOICE_LLQ_HIGH')));
});
test('7.6 low outer MTU warns LOW_TUNNEL_MTU', () => {
  const r = sdwan.calculateWanQos({ outerMtu: 1400 });
  assert.ok(r.warnings.some((w) => w.startsWith('LOW_TUNNEL_MTU')));
});
test('7.7 Mbps allocations sum cleanly', () => {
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

// 8. End-to-End Packet Walk (6 tests)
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

// 9. Fail-Safe Multi-Site Migration Planner (18 tests)
test('9.1 empty gates return HOLD_MISSING_EVIDENCE', () => {
  assert.equal(sdwan.planSdwanMigration({}).decision, 'HOLD_MISSING_EVIDENCE');
});
test('9.2 ALL gates NOT_APPLICABLE NEVER returns GO', () => {
  const g = {};
  sdwan.SDWAN_GATES.forEach((gate) => { g[gate.id] = 'NOT_APPLICABLE'; });
  const r = sdwan.planSdwanMigration({ gates: g, pilotPassed: true });
  assert.equal(r.decision, 'HOLD_INVALID_EXEMPTION');
  assert.notEqual(r.decision, 'GO_FOR_WAVE');
});
test('9.3 single mandatory gate NOT_APPLICABLE returns HOLD_INVALID_EXEMPTION', () => {
  const g = allMandatoryPass();
  g.rollbackTested = 'NOT_APPLICABLE';
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotPassed: true }).decision, 'HOLD_INVALID_EXEMPTION');
});
test('9.4 conditional gate NOT_APPLICABLE without justification blocked', () => {
  const g = allMandatoryPass();
  g.otSafetyExcluded = { state: 'NOT_APPLICABLE', justification: 'no' };
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotPassed: true }).decision, 'HOLD_INVALID_EXEMPTION');
});
test('9.5 conditional gate NOT_APPLICABLE with >=10 char justification passes', () => {
  const g = allMandatoryPass();
  g.otSafetyExcluded = { state: 'NOT_APPLICABLE', justification: 'Pure corporate office site with zero OT PLCs.' };
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotPassed: true }).decision, 'GO_FOR_WAVE');
});
test('9.6 failed mandatory gate returns HOLD_FAILED_GATE', () => {
  const g = allMandatoryPass();
  g.controlConnectionsUp = 'FAIL';
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotPassed: true }).decision, 'HOLD_FAILED_GATE');
});
test('9.7 activeFailureRollback overrides everything to ROLLBACK_REQUIRED', () => {
  assert.equal(sdwan.planSdwanMigration({ gates: allMandatoryPass(), pilotPassed: true, activeFailureRollback: true }).decision, 'ROLLBACK_REQUIRED');
});
test('9.8 stale mandatory gate returns MANUAL_REVIEW_REQUIRED', () => {
  const g = allMandatoryPass();
  g.underlayCircuitsTested = 'STALE';
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotPassed: true }).decision, 'MANUAL_REVIEW_REQUIRED');
});
test('9.9 REQUIRES_REVIEW mandatory gate returns MANUAL_REVIEW_REQUIRED', () => {
  const g = allMandatoryPass();
  g.routingLoopGuards = 'REQUIRES_REVIEW';
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotPassed: true }).decision, 'MANUAL_REVIEW_REQUIRED');
});
test('9.10 missing mandatory gate returns HOLD_MISSING_EVIDENCE', () => {
  const g = allMandatoryPass();
  delete g.oobRecoveryAccess;
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotPassed: true }).decision, 'HOLD_MISSING_EVIDENCE');
});
test('9.11 window exceeded returns SPLIT_WAVE_WINDOW', () => {
  const r = sdwan.planSdwanMigration({ gates: allMandatoryPass(), pilotPassed: true, sitesCount: 20, minutesPerSite: 60, windowMinutes: 240, technicians: 2 });
  assert.equal(r.decision, 'SPLIT_WAVE_WINDOW');
  assert.equal(r.windowExceeded, true);
});
test('9.12 all pass without pilot returns GO_FOR_PILOT', () => {
  assert.equal(sdwan.planSdwanMigration({ gates: allMandatoryPass(), pilotPassed: false }).decision, 'GO_FOR_PILOT');
});
test('9.13 all pass with pilot and window ok returns GO_FOR_WAVE', () => {
  assert.equal(sdwan.planSdwanMigration({ gates: allMandatoryPass(), pilotPassed: true, sitesCount: 4, windowMinutes: 240, technicians: 2 }).decision, 'GO_FOR_WAVE');
});
test('9.14 unknown gate string treated as missing evidence', () => {
  const g = allMandatoryPass();
  g.designHldApproved = 'MAGIC_PASS';
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotPassed: true }).decision, 'HOLD_MISSING_EVIDENCE');
});
test('9.15 zero passed mandatory gates never returns GO', () => {
  assert.notEqual(sdwan.planSdwanMigration({ pilotPassed: true }).decision, 'GO_FOR_WAVE');
});
test('9.16 optional gate unchecked does not block GO_FOR_WAVE', () => {
  const g = allMandatoryPass();
  g.stakeholderComms = 'NOT_CHECKED';
  assert.equal(sdwan.planSdwanMigration({ gates: g, pilotPassed: true }).decision, 'GO_FOR_WAVE');
});
test('9.17 capacity math exact', () => {
  const r = sdwan.planSdwanMigration({ sitesCount: 6, minutesPerSite: 40, windowMinutes: 120, technicians: 2 });
  assert.equal(r.requiredWorkMin, 240);
  assert.equal(r.parallelCapacityMin, 240);
  assert.equal(r.windowExceeded, false);
});
test('9.18 invalid sitesCount throws', () => {
  assert.throws(() => sdwan.planSdwanMigration({ sitesCount: 0 }));
});

// 10. Incident Challenge Scorer (16 tests)
test('10.1 zero-probe lucky guess capped <=35', () => {
  const r = sdwan.scoreSdwanChallenge({ challengeId: 'ctrl-dtls-blocked', selectedProbes: [], rootCauseCorrect: true, fixSafe: true, rollbackStated: true });
  assert.equal(r.zeroProbeGuess, true);
  assert.ok(r.totalScore <= 35);
});
test('10.2 perfect evidence-backed response scores >=95', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'ctrl-dtls-blocked',
    selectedProbes: ['show sdwan control connections', 'show sdwan control local-properties', 'show ip route vrf global'],
    rootCauseCorrect: true, fixSafe: true, rollbackStated: true
  });
  assert.equal(r.totalScore, 100);
  assert.equal(r.grade, 'PRINCIPAL_READY');
});
test('10.3 duplicate probes are deduplicated', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'ctrl-dtls-blocked',
    selectedProbes: ['show sdwan control connections', 'SHOW SDWAN CONTROL CONNECTIONS'],
    rootCauseCorrect: true
  });
  assert.equal(r.deduplicatedProbeCount, 1);
  assert.equal(r.breakdown.probes, 15);
});
test('10.4 invalid probe deducts points', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'ctrl-dtls-blocked',
    selectedProbes: ['show sdwan control connections', 'request platform software sdwan control-reset']
  });
  assert.equal(r.breakdown.invalidProbePenalty, -10);
  assert.equal(r.breakdown.probes, 5);
});
test('10.5 alternative valid probe gives partial credit', () => {
  const r = sdwan.scoreSdwanChallenge({ challengeId: 'ctrl-dtls-blocked', selectedProbes: ['show sdwan certificate installed'] });
  assert.equal(r.breakdown.probes, 8);
});
test('10.6 disruptive action applies -35 penalty', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'omp-bgp-loop',
    selectedProbes: ['show sdwan omp routes', 'show bgp vpnv4 unicast all', 'show sdwan policy from-vsmart'],
    rootCauseCorrect: true, fixSafe: true, rollbackStated: true, disruptiveActionSelected: true
  });
  assert.equal(r.breakdown.disruptivePenalty, -35);
  assert.equal(r.totalScore, 65);
});
test('10.7 omp-bgp-loop perfect score', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'omp-bgp-loop',
    selectedProbes: ['show sdwan omp routes', 'show bgp vpnv4 unicast all', 'show sdwan policy from-vsmart'],
    rootCauseCorrect: true, fixSafe: true, rollbackStated: true
  });
  assert.equal(r.totalScore, 100);
});
test('10.8 aar-brownout-flap perfect score', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'aar-brownout-flap',
    selectedProbes: ['show sdwan app-route stats', 'show sdwan bfd sessions', 'show sdwan policy from-vsmart'],
    rootCauseCorrect: true, fixSafe: true, rollbackStated: true
  });
  assert.equal(r.totalScore, 100);
});
test('10.9 score never goes negative', () => {
  const r = sdwan.scoreSdwanChallenge({ challengeId: 'ctrl-dtls-blocked', selectedProbes: ['request platform software sdwan control-reset'], disruptiveActionSelected: true });
  assert.equal(r.totalScore, 0);
});
test('10.10 wrong root cause yields 0 rootCause points', () => {
  const r = sdwan.scoreSdwanChallenge({ challengeId: 'ctrl-dtls-blocked', selectedProbes: ['show sdwan control connections'], rootCauseCorrect: false });
  assert.equal(r.breakdown.rootCause, 0);
});
test('10.11 unsafe fix yields 0 fix points', () => {
  const r = sdwan.scoreSdwanChallenge({ challengeId: 'ctrl-dtls-blocked', selectedProbes: ['show sdwan control connections'], fixSafe: false });
  assert.equal(r.breakdown.safeFix, 0);
});
test('10.12 missing rollback yields 0 rollback points', () => {
  const r = sdwan.scoreSdwanChallenge({ challengeId: 'ctrl-dtls-blocked', selectedProbes: ['show sdwan control connections'], rollbackStated: false });
  assert.equal(r.breakdown.rollback, 0);
});
test('10.13 grade SENIOR_SOLID between 65 and 84', () => {
  const r = sdwan.scoreSdwanChallenge({
    challengeId: 'ctrl-dtls-blocked',
    selectedProbes: ['show sdwan control connections', 'show sdwan control local-properties'],
    rootCauseCorrect: true, fixSafe: false, rollbackStated: true
  });
  assert.equal(r.totalScore, 75);
  assert.equal(r.grade, 'SENIOR_SOLID');
});
test('10.14 grade NEEDS_EVIDENCE below 65', () => {
  const r = sdwan.scoreSdwanChallenge({ challengeId: 'ctrl-dtls-blocked', selectedProbes: ['show sdwan control connections'] });
  assert.equal(r.grade, 'NEEDS_EVIDENCE');
});
test('10.15 unknown challenge falls back cleanly', () => {
  const r = sdwan.scoreSdwanChallenge({ challengeId: 'nonexistent', selectedProbes: [] });
  assert.equal(r.valid, true);
  assert.equal(r.challengeId, 'ctrl-dtls-blocked');
});
test('10.16 at least 3 built-in challenges defined', () => {
  assert.ok(sdwan.SDWAN_CHALLENGES.length >= 3);
});

if (process.exitCode) {
  console.error(`SD-WAN tests FAILED after ${passed} passed.`);
} else {
  console.log(`sdwan-tools.test.cjs: ${passed}/${passed} PASS`);
}
