const assert = require('node:assert/strict');
const fs = require('node:fs');
const tools = require('./routing-tools.js');

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log('PASS:', name);
}

// ============================================================================
// 1. BGP BEST PATH SIMULATOR (Tests 1-9)
// ============================================================================

test('01. compareBgpPaths enforces Step 0 (NH/Loop/RPKI) BEFORE Weight/LP, while keeping RIB-Failure paths eligible', () => {
  const res = tools.compareBgpPaths([
    { id: 'NH-Dead', weight: 999, localPref: 500, nextHopReachable: false },
    { id: 'AS-Loop', weight: 999, localPref: 500, asLoop: true },
    { id: 'RPKI-Bad', weight: 999, localPref: 500, rpkiState: 'invalid' },
    { id: 'RIB-Fail', weight: 999, localPref: 500, ribFailure: true, pathType: 'ebgp', competingProtocol: 'Static', competingAd: 1 },
    { id: 'Clean-Backup', weight: 0, localPref: 100, asPath: '65100 65200 65300', rpkiState: 'valid', nextHopReachable: true }
  ]);
  assert.equal(res.winner.id, 'RIB-Fail');
  assert.equal(res.excludedPaths.length, 3);
  assert.deepEqual(
    res.excludedPaths.map((p) => p.excludedReason),
    ['next-hop-unreachable', 'as-path-loop', 'rpki-invalid']
  );
  assert.equal(res.tieBreakStepNumber, 1); // Weight 999 > 0
  assert.equal(res.ribFailure, true);
  assert.equal(res.ribStatus, 'RIB_FAILURE');
  assert.equal(res.installedRibRoute.protocol, 'Static');
  assert.equal(res.installedRibRoute.ad, 1);
  assert.equal(res.advertisedToPeers, true); // IOS-XE default: r> still advertised unless suppressInactive=true
});

test('01b. compareBgpPaths regression: 192.0.2.0/24 eBGP vs Static AD 1 models RIB-Failure & suppressInactive independently', () => {
  const paths = [
    { id: 'ISP-Primary-eBGP', prefix: '192.0.2.0/24', localPref: 100, asPath: '65100', pathType: 'ebgp', rpkiState: 'valid', nextHopReachable: true },
    { id: 'ISP-Backup-iBGP', prefix: '192.0.2.0/24', localPref: 90, asPath: '65200 65900', pathType: 'ibgp', rpkiState: 'valid', nextHopReachable: true }
  ];
  const competitors = [
    { id: 'Static-Override', prefix: '192.0.2.0/24', protocol: 'Static', ad: 1, nextHop: '198.51.100.1' }
  ];

  const iosDefault = tools.compareBgpPaths(paths, { ribCompetitors: competitors });
  assert.equal(iosDefault.bgpBestPath.id, 'ISP-Primary-eBGP');
  assert.equal(iosDefault.ribFailure, true);
  assert.equal(iosDefault.ribStatus, 'RIB_FAILURE');
  assert.equal(iosDefault.installedRibRoute.id, 'Static-Override');
  assert.equal(iosDefault.installedRibRoute.ad, 1);
  assert.equal(iosDefault.fibForwardingRoute.protocol, 'Static');
  assert.equal(iosDefault.advertisedToPeers, true);

  const suppressed = tools.compareBgpPaths(paths, { ribCompetitors: competitors, suppressInactive: true });
  assert.equal(suppressed.winner.id, 'ISP-Primary-eBGP');
  assert.equal(suppressed.ribFailure, true);
  assert.equal(suppressed.advertisedToPeers, false);
});

test('02. compareBgpPaths allows RPKI invalid path when rovEnforced=false', () => {
  const res = tools.compareBgpPaths([
    { id: 'Invalid-HighLP', localPref: 250, rpkiState: 'invalid', nextHopReachable: true },
    { id: 'Valid-LowLP', localPref: 100, rpkiState: 'valid', nextHopReachable: true }
  ], { rovEnforced: false });
  assert.equal(res.winner.id, 'Invalid-HighLP');
  assert.equal(res.excludedPaths.length, 0);
  assert.equal(res.tieBreakStepNumber, 2);
});

test('03. compareBgpPaths returns winner=null when all candidates fail pre-conditions', () => {
  const res = tools.compareBgpPaths([
    { id: 'P1', nextHopReachable: false },
    { id: 'P2', rpkiState: 'invalid' },
    { id: 'P3', asLoop: true }
  ]);
  assert.equal(res.winner, null);
  assert.equal(res.validPaths.length, 0);
  assert.equal(res.excludedPaths.length, 3);
});

test('04. compareBgpPaths enforces exact Steps 1-6 (Weight > LP > LocalOrig > AIGP > AS_PATH w/ confed/set > Origin)', () => {
  // Step 1: Weight
  assert.equal(
    tools.compareBgpPaths([
      { id: 'W100', weight: 100, localPref: 50 },
      { id: 'LP900', weight: 0, localPref: 900 }
    ]).winner.id,
    'W100'
  );
  // Step 3: Locally originated beats non-local at equal Weight/LP
  assert.equal(
    tools.compareBgpPaths([
      { id: 'Learned', weight: 0, localPref: 100, locallyOriginated: false, asPath: '65100' },
      { id: 'LocalAgg', weight: 0, localPref: 100, locallyOriginated: 'aggregate', asPath: '65100 65200' }
    ]).winner.id,
    'LocalAgg'
  );
  // Step 4: AIGP beats shorter AS_PATH when aigpEnabled=true
  assert.equal(
    tools.compareBgpPaths([
      { id: 'ShortAS-NoAigp', localPref: 100, aigp: 90, asPath: '65100' },
      { id: 'LowAigp-LongAS', localPref: 100, aigp: 20, asPath: '65100 65200 65300' }
    ], { aigpEnabled: true }).winner.id,
    'LowAigp-LongAS'
  );
  // Step 5: Confederation segments excluded and AS_SET counts as 1
  const confedRes = tools.compareBgpPaths([
    { id: 'Confed-Set', asPath: '(65010 65020 65030) 65100 {65200 65300}', origin: '?' },
    { id: 'Three-Hops', asPath: '65400 65500 65600', origin: 'i' }
  ]);
  assert.equal(confedRes.winner.id, 'Confed-Set'); // effective length 2 < 3
  assert.equal(confedRes.tieBreakStepNumber, 5);
  // Step 6: Origin i < e < ?
  assert.equal(
    tools.compareBgpPaths([
      { id: 'Inc', asPath: '65100', origin: '?' },
      { id: 'Egp', asPath: '65100', origin: 'e' },
      { id: 'Igp', asPath: '65100', origin: 'i' }
    ]).winner.id,
    'Igp'
  );
});

test('05. compareBgpPaths asPathIgnore=true skips Step 5 and breaks tie at Step 6 Origin', () => {
  const res = tools.compareBgpPaths([
    { id: 'Short-Inc', asPath: '65100', origin: '?' },
    { id: 'Long-Igp', asPath: '65100 65200 65300 65400', origin: 'i' }
  ], { asPathIgnore: true });
  assert.equal(res.winner.id, 'Long-Igp');
  assert.equal(res.tieBreakStepNumber, 6);
});

test('06. compareBgpPaths Step 7 MED: cross-AS MED skipped by default vs compared with alwaysCompareMed=true', () => {
  const paths = [
    { id: 'AS65100-iBGP-MED10', asPath: '65100 65900', med: 10, pathType: 'ibgp', igpMetric: 5 },
    { id: 'AS65200-eBGP-MED200', asPath: '65200 65900', med: 200, pathType: 'ebgp', igpMetric: 20 }
  ];
  const defRes = tools.compareBgpPaths(paths, { alwaysCompareMed: false, deterministicMed: true });
  assert.equal(defRes.winner.id, 'AS65200-eBGP-MED200');
  assert.equal(defRes.tieBreakStepNumber, 8); // eBGP > iBGP

  const alwaysRes = tools.compareBgpPaths(paths, { alwaysCompareMed: true });
  assert.equal(alwaysRes.winner.id, 'AS65100-iBGP-MED10');
  assert.equal(alwaysRes.tieBreakStepNumber, 7);
});

test('07. compareBgpPaths deterministicMed=true yields order-independent best path across AS groups', () => {
  const p1 = { id: 'AS1-HighMed-LowIGP', asPath: '65100', med: 100, pathType: 'ibgp', igpMetric: 1, routerId: '10.0.0.1' };
  const p2 = { id: 'AS2-MidMed-MidIGP', asPath: '65200', med: 50, pathType: 'ibgp', igpMetric: 5, routerId: '10.0.0.2' };
  const p3 = { id: 'AS1-LowMed-HighIGP', asPath: '65100', med: 10, pathType: 'ibgp', igpMetric: 10, routerId: '10.0.0.3' };

  const order1 = tools.compareBgpPaths([p1, p2, p3], { deterministicMed: true });
  const order2 = tools.compareBgpPaths([p3, p1, p2], { deterministicMed: true });
  assert.equal(order1.winner.id, 'AS2-MidMed-MidIGP');
  assert.equal(order2.winner.id, 'AS2-MidMed-MidIGP');
});

test('08. compareBgpPaths Steps 8-13: confed-eBGP, IGP, oldest eBGP, RR Originator-ID vs CLUSTER_LIST, Neighbor IP', () => {
  // Step 8: eBGP > confed-eBGP > iBGP
  assert.equal(
    tools.compareBgpPaths([
      { id: 'iBGP', pathType: 'ibgp', igpMetric: 1 },
      { id: 'Confed', pathType: 'confed-ebgp', igpMetric: 50 }
    ]).winner.id,
    'Confed'
  );
  // Step 10: Oldest eBGP path wins when both external
  const ageRes = tools.compareBgpPaths([
    { id: 'Newer-eBGP', pathType: 'ebgp', igpMetric: 10, ageSec: 120, routerId: '1.1.1.1' },
    { id: 'Older-eBGP', pathType: 'ebgp', igpMetric: 10, ageSec: 7200, routerId: '9.9.9.9' }
  ]);
  assert.equal(ageRes.winner.id, 'Older-eBGP');
  assert.equal(ageRes.tieBreakStepNumber, 10);

  // Step 11 (Originator-ID) beats Step 12 (CLUSTER_LIST length)
  const rrRes = tools.compareBgpPaths([
    { id: 'RR-ShortCluster', pathType: 'ibgp', igpMetric: 20, originatorId: '10.0.0.20', clusterList: ['10.1.1.1'] },
    { id: 'RR-LowOrig', pathType: 'ibgp', igpMetric: 20, originatorId: '10.0.0.10', clusterList: ['10.2.2.1', '10.2.2.2', '10.2.2.3'] }
  ]);
  assert.equal(rrRes.winner.id, 'RR-LowOrig');
  assert.equal(rrRes.tieBreakStepNumber, 11);

  // Step 12: Shorter CLUSTER_LIST when Originator-ID ties
  const clRes = tools.compareBgpPaths([
    { id: 'CL-2', pathType: 'ibgp', originatorId: '10.0.0.10', clusterList: ['1.1.1.1', '2.2.2.2'], neighborIp: '10.0.0.1' },
    { id: 'CL-1', pathType: 'ibgp', originatorId: '10.0.0.10', clusterList: ['3.3.3.3'], neighborIp: '10.0.0.9' }
  ]);
  assert.equal(clRes.winner.id, 'CL-1');
  assert.equal(clRes.tieBreakStepNumber, 12);

  // Step 13: Lowest Neighbor IP
  const nipRes = tools.compareBgpPaths([
    { id: 'Peer-B', pathType: 'ibgp', routerId: '10.0.0.1', clusterList: ['1.1.1.1'], neighborIp: '192.168.1.20' },
    { id: 'Peer-A', pathType: 'ibgp', routerId: '10.0.0.1', clusterList: ['1.1.1.1'], neighborIp: '192.168.1.5' }
  ]);
  assert.equal(nipRes.winner.id, 'Peer-A');
  assert.equal(nipRes.tieBreakStepNumber, 13);
});

test('09. gradeBgpChallenge grades all 5 drills accurately and rejects invalid inputs', () => {
  for (const ch of tools.BGP_CHALLENGES) {
    const pass = tools.gradeBgpChallenge(ch.id, ch.answerId);
    assert.equal(pass.passed, true, `Expected ${ch.id} to pass with ${ch.answerId}`);
    const fail = tools.gradeBgpChallenge(ch.id, 'WRONG-ID');
    assert.equal(fail.passed, false);
  }
  assert.throws(() => tools.gradeBgpChallenge('bgp-unknown', 'Path-A'));
  assert.throws(() => tools.compareBgpPaths([]));
  assert.throws(() => tools.compareBgpPaths([{ id: 'BadW', weight: -1 }]));
  assert.throws(() => tools.compareBgpPaths([{ id: 'BadOrigin', origin: 'z' }]));
  assert.throws(() => tools.compareBgpPaths([{ id: 'BadIP', neighborIp: '10.999.0.1' }]));
});

// ============================================================================
// 2. OSPF SPF & PATH-PREFERENCE SIMULATOR (Tests 10-15)
// ============================================================================

test('10. solveOspfTopology computes Dijkstra SPF, ECMP paths & dynamic link-down rerouting', () => {
  const nodes = ['R1', 'R2', 'R3', 'R4'];
  const links = [
    { id: 'R1-R2', from: 'R1', to: 'R2', cost: 10 },
    { id: 'R1-R3', from: 'R1', to: 'R3', cost: 10 },
    { id: 'R2-R4', from: 'R2', to: 'R4', cost: 15 },
    { id: 'R3-R4', from: 'R3', to: 'R4', cost: 15 }
  ];
  const ecmp = tools.solveOspfTopology(nodes, links, 'R1');
  assert.equal(ecmp.distances.R4, 25);
  assert.deepEqual(ecmp.nextHops.R4.sort(), ['R2', 'R3']);
  assert.equal(ecmp.ecmpPaths.R4.length, 2);

  const down = tools.solveOspfTopology(nodes, links, 'R1', { disabledLinks: ['R1-R2'] });
  assert.equal(down.distances.R4, 25);
  assert.deepEqual(down.nextHops.R4, ['R3']);
});

test('11. solveOspfTopology models asymmetric bidirectional link costs accurately', () => {
  const nodes = ['R1', 'R2', 'R3'];
  const links = [
    { from: 'R1', to: 'R2', cost: 5, reverseCost: 100 },
    { from: 'R2', to: 'R3', cost: 5, reverseCost: 100 },
    { from: 'R1', to: 'R3', cost: 50, reverseCost: 10 }
  ];
  const fwd = tools.solveOspfTopology(nodes, links, 'R1');
  assert.equal(fwd.distances.R3, 10); // R1->R2->R3 = 5+5
  assert.deepEqual(fwd.ecmpPaths.R3[0], ['R1', 'R2', 'R3']);

  const rev = tools.solveOspfTopology(nodes, links, 'R3');
  assert.equal(rev.distances.R1, 10); // R3->R1 direct = 10 (beats 100+100)
  assert.deepEqual(rev.ecmpPaths.R1[0], ['R3', 'R1']);
});

test('12. solveOspfTopology flags refBw=100 1G/100G cost=1 tie and resolves at refBw=400000', () => {
  const nodes = ['R1', 'R2', 'R3'];
  const links = [
    { from: 'R1', to: 'R3', bwMbps: 1000 },
    { from: 'R1', to: 'R2', bwMbps: 100000 },
    { from: 'R2', to: 'R3', bwMbps: 100000 }
  ];
  const broken = tools.solveOspfTopology(nodes, links, 'R1', { refBwMbps: 100 });
  assert.equal(broken.hasRefBwCompression, true);
  assert.equal(broken.distances.R3, 1); // Direct 1G wins!
  assert.deepEqual(broken.nextHops.R3, ['R3']);

  const fixed = tools.solveOspfTopology(nodes, links, 'R1', { refBwMbps: 400000 });
  assert.equal(fixed.hasRefBwCompression, false);
  assert.equal(fixed.distances.R3, 8); // 4 + 4 via R2 beats 400 direct 1G!
  assert.deepEqual(fixed.nextHops.R3, ['R2']);
});

test('13. solveOspfTopology detects disconnected graph, partitioned Area 0, and rejects invalid inputs', () => {
  const split = tools.solveOspfTopology(
    [{ id: 'R1', area: '0' }, { id: 'R2', area: '0' }, { id: 'R3', area: '1' }, { id: 'R4', area: '0' }, { id: 'R5', area: '0' }],
    [
      { from: 'R1', to: 'R2', cost: 10, area: '0' },
      { from: 'R2', to: 'R3', cost: 10, area: '1' },
      { from: 'R3', to: 'R4', cost: 10, area: '1' }
    ],
    'R1'
  );
  assert.equal(split.area0Disconnected, true);
  assert.deepEqual(split.unreachableNodes, ['R5']);
  assert.throws(() => tools.solveOspfTopology(['R1'], [], 'UNKNOWN'));
  assert.throws(() => tools.solveOspfTopology(['R1', 'R1'], [], 'R1')); // duplicate node id rejected
  assert.throws(() => tools.solveOspfTopology(['R1', 'R2'], [{ from: 'R1', to: 'R2', bwMbps: -100 }], 'R1'));
});

test('14. evaluateOspfRoutes enforces RFC 2328/3101 tiers O > O IA > Type-1 (E1/N1) > Type-2 (E2/N2) & all 10 independent regression cases', () => {
  // 1. O vs O IA (RFC 2328 Sec 16.4: Intra-Area beats Inter-Area even at higher metric)
  assert.equal(
    tools.evaluateOspfRoutes([
      { id: 'Case1-IA', type: 'O IA', metric: 1 },
      { id: 'Case1-O', type: 'O', metric: 5000 }
    ]).winner.id,
    'Case1-O'
  );

  // 2. O IA vs E1 (RFC 2328 Sec 16.4: Inter-Area beats Type-1 External regardless of cost)
  assert.equal(
    tools.evaluateOspfRoutes([
      { id: 'Case2-E1', type: 'E1', externalMetric: 1, intraCostToAsbr: 1 },
      { id: 'Case2-IA', type: 'O IA', metric: 2000 }
    ]).winner.id,
    'Case2-IA'
  );

  // 3. E1 vs E2 (RFC 2328 Sec 16.4: Type-1 beats Type-2 regardless of cost)
  assert.equal(
    tools.evaluateOspfRoutes([
      { id: 'Case3-E2', type: 'E2', externalMetric: 5, intraCostToAsbr: 1 },
      { id: 'Case3-E1', type: 'E1', externalMetric: 20, intraCostToAsbr: 500 }
    ]).winner.id,
    'Case3-E1'
  );

  // 4. N1 vs E2 (RFC 3101 Sec 2.5: Type-1 External [N1/E1] ALWAYS beats Type-2 External [E2/N2] — never E2 > N1!)
  assert.equal(
    tools.evaluateOspfRoutes([
      { id: 'Case4-E2', type: 'E2', externalMetric: 5, intraCostToAsbr: 1 },
      { id: 'Case4-N1', type: 'N1', externalMetric: 100, intraCostToAsbr: 400 }
    ]).winner.id,
    'Case4-N1'
  );

  // 5. N1 vs N2 (RFC 3101 Sec 2.5: NSSA Type-1 beats NSSA Type-2 regardless of cost)
  assert.equal(
    tools.evaluateOspfRoutes([
      { id: 'Case5-N2', type: 'N2', externalMetric: 1, intraCostToAsbr: 1 },
      { id: 'Case5-N1', type: 'N1', externalMetric: 100, intraCostToAsbr: 100 }
    ]).winner.id,
    'Case5-N1'
  );

  // 6. Equal E2 external metrics with different internal costs to ASBR (RFC 2328 Sec 16.4(6)(b))
  assert.equal(
    tools.evaluateOspfRoutes([
      { id: 'Case6-E2-Far', type: 'E2', externalMetric: 20, intraCostToAsbr: 15 },
      { id: 'Case6-E2-Near', type: 'E2', externalMetric: 20, intraCostToAsbr: 5 }
    ]).winner.id,
    'Case6-E2-Near'
  );

  // 7. Equal-cost Type-5 vs Type-7 under RFC 3101 Sec 2.5(6)(e): Type-7 (P-bit=1) > Type-5 > Type-7 (P-bit=0) > highest RID
  assert.equal(
    tools.evaluateOspfRoutes([
      { id: 'Case7-Type5', type: 'E1', externalMetric: 20, intraCostToAsbr: 10, advertisingRouter: '198.51.100.99' },
      { id: 'Case7-Type7-P1', type: 'N1', externalMetric: 20, intraCostToAsbr: 10, pBit: true, advertisingRouter: '198.51.100.1' }
    ]).winner.id,
    'Case7-Type7-P1'
  );
  assert.equal(
    tools.evaluateOspfRoutes([
      { id: 'Case7-Type7-P0', type: 'N1', externalMetric: 20, intraCostToAsbr: 10, pBit: false, advertisingRouter: '198.51.100.99' },
      { id: 'Case7-Type5-Win', type: 'E1', externalMetric: 20, intraCostToAsbr: 10, advertisingRouter: '198.51.100.1' }
    ]).winner.id,
    'Case7-Type5-Win'
  );
  assert.equal(
    tools.evaluateOspfRoutes([
      { id: 'Case7-N1-LowRID', type: 'N1', externalMetric: 20, intraCostToAsbr: 10, pBit: true, advertisingRouter: '198.51.100.10' },
      { id: 'Case7-N1-HighRID', type: 'N1', externalMetric: 20, intraCostToAsbr: 10, pBit: true, advertisingRouter: '198.51.100.20' }
    ]).winner.id,
    'Case7-N1-HighRID'
  );

  // 8. Unreachable Forwarding Address & unreachable ASBR (RFC 2328 Sec 16.4)
  const faRes = tools.evaluateOspfRoutes([
    { id: 'Case8-BadFA', type: 'E2', externalMetric: 5, forwardingAddressReachable: false },
    { id: 'Case8-BadASBR', type: 'E1', externalMetric: 1, intraCostToAsbr: 1, asbrReachable: false },
    { id: 'Case8-Valid', type: 'E2', externalMetric: 50, forwardingAddressReachable: true, area0Disconnected: true }
  ]);
  assert.equal(faRes.winner.id, 'Case8-Valid');
  assert.equal(faRes.excludedRoutes.length, 2);
  assert.equal(faRes.area0Disconnected, true);

  // 9. Same IP destination with different prefix lengths: non-competing RIB entries, LPM selects /24 E2 over /16 O
  const lpmOspf = tools.evaluateOspfRoutes([
    { id: 'Case9-Summary-O', prefix: '10.50.0.0/16', type: 'O', metric: 5 },
    { id: 'Case9-MoreSpecific-E2', prefix: '10.50.10.0/24', type: 'E2', externalMetric: 100, intraCostToAsbr: 20 }
  ], { destIp: '10.50.10.42' });
  assert.equal(lpmOspf.nonCompetingPrefixes, true);
  assert.equal(lpmOspf.installedPrefixes.length, 2);
  assert.equal(lpmOspf.winner.id, 'Case9-MoreSpecific-E2');

  // 10. Compatibility-mode differences:
  // (a) RFC 3101 (Type-7 P=1 beats Type-5) vs legacy RFC 1587 (Type-5 beats Type-7)
  const equalExt7v5 = [
    { id: 'Type7-P1', type: 'N2', externalMetric: 20, intraCostToAsbr: 10, pBit: true },
    { id: 'Type5-Ext', type: 'E2', externalMetric: 20, intraCostToAsbr: 10 }
  ];
  assert.equal(tools.evaluateOspfRoutes(equalExt7v5, { compatMode: 'rfc3101' }).winner.id, 'Type7-P1');
  assert.equal(tools.evaluateOspfRoutes(equalExt7v5, { compatMode: 'rfc1587' }).winner.id, 'Type5-Ext');

  // (b) Modern IOS-XE default (rfc1583Compatible: false -> RFC 2328 Sec 16.4.1 non-backbone intra-area preferred) vs rfc1583Compatible: true (cost-only)
  const asbrCompat = [
    { id: 'Area0-Cheap', type: 'E1', externalMetric: 20, intraCostToAsbr: 10, asbrViaNonBackboneIntra: false },
    { id: 'NonBackbone-Intra', type: 'E1', externalMetric: 20, intraCostToAsbr: 50, asbrViaNonBackboneIntra: true }
  ];
  assert.equal(tools.evaluateOspfRoutes(asbrCompat, { rfc1583Compatible: false }).winner.id, 'NonBackbone-Intra');
  assert.equal(tools.evaluateOspfRoutes(asbrCompat, { rfc1583Compatible: true }).winner.id, 'Area0-Cheap');
});

test('15. gradeOspfChallenge grades all 5 drills accurately and rejects unknown inputs', () => {
  for (const ch of tools.OSPF_CHALLENGES) {
    assert.equal(tools.gradeOspfChallenge(ch.id, ch.answerId).passed, true);
    assert.equal(tools.gradeOspfChallenge(ch.id, 'NOPE').passed, false);
  }
  assert.throws(() => tools.gradeOspfChallenge('ospf-missing', 'Route-A'));
  assert.throws(() => tools.evaluateOspfRoutes([{ id: 'bad', type: 'BGP' }]));
});

// ============================================================================
// 3. LPM / AD / RECURSIVE FORWARDING TRAINER (Tests 16-20)
// ============================================================================

test('16. resolvePacketLookup enforces Longest Prefix Match BEFORE Administrative Distance', () => {
  const res = tools.resolvePacketLookup([
    { id: 'Static-16', prefix: '10.50.0.0/16', ad: 1, metric: 0, nextHop: '192.0.2.1' },
    { id: 'OSPF-24', prefix: '10.50.10.0/24', ad: 110, metric: 20, nextHop: '192.0.2.2' }
  ], { '192.0.2.1': true, '192.0.2.2': true }, '10.50.10.42');
  assert.equal(res.matchedPrefix, '10.50.10.0/24');
  assert.equal(res.ecmpPaths[0].id, 'OSPF-24');
  assert.equal(res.forwardingAction, 'FORWARD');
});

test('17. resolvePacketLookup handles 0.0.0.0/0 default route boundary and NO_ROUTE miss', () => {
  const defRes = tools.resolvePacketLookup([
    { id: 'Default', prefix: '0.0.0.0/0', ad: 1, metric: 0, nextHop: '192.0.2.1' },
    { id: 'Other', prefix: '10.0.0.0/8', ad: 110, metric: 10, nextHop: '192.0.2.2' }
  ], { '192.0.2.1': true }, '8.8.8.8');
  assert.equal(defRes.matchedPrefix, '0.0.0.0/0');
  assert.equal(defRes.forwardingAction, 'FORWARD');

  const missRes = tools.resolvePacketLookup([
    { id: 'Specific', prefix: '10.0.0.0/8', ad: 110, metric: 10, nextHop: '192.0.2.2' }
  ], {}, '8.8.8.8');
  assert.equal(missRes.forwardingAction, 'NO_ROUTE');
  assert.equal(missRes.unresolved, true);
});

test('18. resolvePacketLookup builds ECMP array on equal prefix+AD+metric and rejects higher AD regardless of metric', () => {
  const res = tools.resolvePacketLookup([
    { id: 'OSPF-1', prefix: '10.10.20.0/24', ad: 110, metric: 20, nextHop: '10.0.0.1' },
    { id: 'OSPF-2', prefix: '10.10.20.0/24', ad: 110, metric: 20, nextHop: '10.0.0.2' },
    { id: 'RIP-LowMetric', prefix: '10.10.20.0/24', ad: 120, metric: 1, nextHop: '10.0.0.3' }
  ], { '10.0.0.1': true, '10.0.0.2': true, '10.0.0.3': true }, '10.10.20.99');
  assert.equal(res.forwardingAction, 'ECMP_FORWARD');
  assert.equal(res.ecmpPaths.length, 2);
  assert.deepEqual(res.ecmpPaths.map((p) => p.id), ['OSPF-1', 'OSPF-2']);
});

test('19. resolvePacketLookup distinguishes Null0 blackhole drop vs unresolved recursive next-hop', () => {
  const nullRes = tools.resolvePacketLookup([
    { id: 'NullSummary', prefix: '172.16.0.0/16', ad: 5, metric: 0, nextHop: 'Null0' },
    { id: 'Default', prefix: '0.0.0.0/0', ad: 1, metric: 0, nextHop: '192.0.2.1' }
  ], { '192.0.2.1': true }, '172.16.44.5');
  assert.equal(nullRes.forwardingAction, 'DROP_NULL0');
  assert.equal(nullRes.blackhole, true);
  assert.equal(nullRes.unresolved, false);

  const unres = tools.resolvePacketLookup([
    { id: 'BGP-BadNH', prefix: '198.51.100.0/24', ad: 200, metric: 0, nextHop: '203.0.113.99' }
  ], { '203.0.113.99': false }, '198.51.100.1');
  assert.equal(unres.forwardingAction, 'UNRESOLVED');
  assert.equal(unres.unresolved, true);
  assert.equal(unres.blackhole, false);

  // Missing recursive RIB match with empty nhMap MUST return UNRESOLVED (never FORWARD)
  const unresEmptyMap = tools.resolvePacketLookup([
    { id: 'Static-Orphan', prefix: '198.51.100.0/24', ad: 1, metric: 0, nextHop: '203.0.113.77' }
  ], {}, '198.51.100.5');
  assert.equal(unresEmptyMap.forwardingAction, 'UNRESOLVED');
  assert.equal(unresEmptyMap.unresolved, true);

  // Recursive next-hop resolving to explicit blackhole:true entry triggers DROP_NULL0
  const recBlackhole = tools.resolvePacketLookup([
    { id: 'BGP-Rec', prefix: '198.51.100.0/24', ad: 200, metric: 0, nextHop: '172.16.9.9' },
    { id: 'NH-Blackhole', prefix: '172.16.9.0/24', ad: 1, metric: 0, nextHop: 'Discard', blackhole: true }
  ], {}, '198.51.100.5');
  assert.equal(recBlackhole.forwardingAction, 'DROP_NULL0');
  assert.equal(recBlackhole.blackhole, true);
});

test('20. gradeLpmChallenge grades all 5 drills accurately and rejects bad IP/CIDR', () => {
  for (const ch of tools.LPM_CHALLENGES) {
    assert.equal(tools.gradeLpmChallenge(ch.id, ch.answer).passed, true);
    assert.equal(tools.gradeLpmChallenge(ch.id, 'WRONG').passed, false);
  }
  assert.throws(() => tools.gradeLpmChallenge('lpm-none', 'x'));
  assert.throws(() => tools.resolvePacketLookup([], {}, '999.1.1.1'));
  assert.throws(() => tools.resolvePacketLookup([{ prefix: '10.0.0.0/33' }], {}, '10.0.0.1'));
});

// ============================================================================
// 4. IPv4 / IPv6 SUBNETTING, WILDCARD & SUMMARIZATION (Tests 21-25)
// ============================================================================

test('21. calcSubnetAndSummary computes IPv4 /23 VLAN, wildcard, RFC1918 & RFC6598 classification', () => {
  const res = tools.calcSubnetAndSummary({ cidr: '10.48.20.75/23' });
  assert.equal(res.ipv4.network, '10.48.20.0/23');
  assert.equal(res.ipv4.broadcast, '10.48.21.255');
  assert.equal(res.ipv4.firstUsable, '10.48.20.1');
  assert.equal(res.ipv4.lastUsable, '10.48.21.254');
  assert.equal(res.ipv4.usableHosts, 510);
  assert.equal(res.ipv4.netmask, '255.255.254.0');
  assert.equal(res.ipv4.wildcard, '0.0.1.255');
  assert.ok(res.ipv4.classification.includes('RFC 1918'));

  const cgnat = tools.calcSubnetAndSummary({ cidr: '100.64.10.5/24' });
  assert.ok(cgnat.ipv4.classification.includes('RFC 6598'));
});

test('22. calcSubnetAndSummary handles /31 RFC 3021, /32 host, and 0.0.0.0/0 boundaries', () => {
  const p31 = tools.calcSubnetAndSummary({ cidr: '172.16.99.4/31' }).ipv4;
  assert.equal(p31.usableHosts, 2);
  assert.equal(p31.firstUsable, '172.16.99.4');
  assert.equal(p31.lastUsable, '172.16.99.5');

  const p32 = tools.calcSubnetAndSummary({ cidr: '10.255.255.1/32' }).ipv4;
  assert.equal(p32.usableHosts, 1);
  assert.equal(p32.firstUsable, '10.255.255.1');
  assert.equal(p32.lastUsable, '10.255.255.1');

  const p0 = tools.calcSubnetAndSummary({ cidr: '0.0.0.0/0' }).ipv4;
  assert.equal(p0.network, '0.0.0.0/0');
  assert.equal(p0.totalAddresses, 4294967296);
  assert.equal(p0.usableHosts, 4294967294);
  assert.equal(p0.wildcard, '255.255.255.255');
});

test('23. calcSubnetAndSummary computes exact binary summary CIDR and coversUnadvertisedSpace flag', () => {
  const tight = tools.calcSubnetAndSummary({ prefixes: ['10.10.0.0/24', '10.10.1.0/24'] }).summary;
  assert.equal(tight.summaryCidr, '10.10.0.0/23');
  assert.equal(tight.coversUnadvertisedSpace, false);
  assert.equal(tight.unadvertisedAddresses, 0);

  const gapped = tools.calcSubnetAndSummary({ prefixes: ['10.10.0.0/24', '10.10.2.0/24'] }).summary;
  assert.equal(gapped.summaryCidr, '10.10.0.0/22');
  assert.equal(gapped.coversUnadvertisedSpace, true);
  assert.equal(gapped.unadvertisedAddresses, 512);

  const defSum = tools.calcSubnetAndSummary({ prefixes: ['10.0.0.0/8', '192.168.1.0/24'] }).summary;
  assert.equal(defSum.summaryCidr, '0.0.0.0/0');
  assert.equal(defSum.isDefaultSummary, true);
  assert.equal(defSum.coversUnadvertisedSpace, true);
});

test('24. calcSubnetAndSummary parses IPv6 /127 RFC 6164, /64 SLAAC, and RFC 5952 compression', () => {
  const p127 = tools.calcSubnetAndSummary({ cidr: '2001:0db8:0000:0000:0000:0000:0000:0001/127' }).ipv6;
  assert.equal(p127.networkCidr, '2001:db8::/127');
  assert.equal(p127.firstAddress, '2001:db8::');
  assert.equal(p127.lastAddress, '2001:db8::1');
  assert.equal(p127.pointToPointSafe, true);
  assert.equal(p127.slaacCompatible, false);
  assert.equal(p127.rfcReference, 'RFC 6164');
  assert.ok(p127.roleGuidance.includes('RFC 6164'));

  const p128 = tools.calcSubnetAndSummary({ cidr: '2001:db8::1/128' }).ipv6;
  assert.equal(p128.isHostRoute, true);
  assert.equal(p128.slaacCompatible, false);
  assert.equal(p128.firstAddress, '2001:db8::1');

  const p64 = tools.calcSubnetAndSummary({ cidr: '2001:db8:abcd:12::42/64' }).ipv6;
  assert.equal(p64.networkCidr, '2001:db8:abcd:12::/64');
  assert.equal(p64.slaacCompatible, true);
  assert.ok(p64.roleGuidance.includes('SLAAC'));
});

test('25. calcSubnetAndSummary rejects empty summary list (/0 empty summary error), bad CIDRs & leading zeros', () => {
  assert.throws(() => tools.calcSubnetAndSummary({ prefixes: [] }));
  assert.throws(() => tools.calcSubnetAndSummary({ prefixes: '   ' }));
  assert.throws(() => tools.calcSubnetAndSummary({}));
  assert.throws(() => tools.calcSubnetAndSummary({
    prefixes: ['10.0.0.0/8', '192.168.0.0/16'],
    options: { rejectDefaultSummary: true }
  }));
  assert.throws(() => tools.calcSubnetAndSummary({ cidr: '10.01.0.1/24' }));
  assert.throws(() => tools.calcSubnetAndSummary({ cidr: '10.0.0.1/33' }));
  assert.throws(() => tools.calcSubnetAndSummary({ cidr: '2001:::1/64' }));
});

// ============================================================================
// 5. OSPF REFERENCE-BW & COST CALCULATOR (Tests 26-28)
// ============================================================================

test('26. calcOspfCost enforces floor(refBw/bw) and detects 1G/10G/100G cost=1 compression at refBw=100', () => {
  const res100 = tools.calcOspfCost({ bandwidthMbps: 10000, refBwMbps: 100 });
  assert.equal(res100.cost, 1);
  assert.equal(res100.costEqualCompressionWarning, true);
  assert.ok(res100.compressedHighSpeedMbps.includes(1000));
  assert.ok(res100.compressedHighSpeedMbps.includes(100000));

  const res400g = tools.calcOspfCost({ bandwidthMbps: 25000, refBwMbps: 400000 });
  assert.equal(res400g.cost, 16);
  assert.equal(res400g.costEqualCompressionWarning, false);
});

test('27. calcOspfCost detects 16-bit metric saturation (>65535) and neighbor refBw asymmetry', () => {
  const res = tools.calcOspfCost({ bandwidthMbps: 10, refBwMbps: 1000000, neighborRefBwMbps: 100 });
  assert.equal(res.cost, 100000);
  assert.equal(res.effectiveIosCost, 65535);
  assert.equal(res.metricSaturated, true);
  assert.equal(res.asymmetricRefBw, true);
  assert.equal(res.neighborCost, 10);
});

test('28. calcOspfCost rejects non-positive bandwidth and reference bandwidth', () => {
  assert.throws(() => tools.calcOspfCost({ bandwidthMbps: 0, refBwMbps: 100 }));
  assert.throws(() => tools.calcOspfCost({ bandwidthMbps: -100, refBwMbps: 100 }));
  assert.throws(() => tools.calcOspfCost({ bandwidthMbps: 1000, refBwMbps: 0 }));
  assert.throws(() => tools.calcOspfCost({ bandwidthMbps: 1000, refBwMbps: 100, neighborRefBwMbps: -5 }));
});

// ============================================================================
// 6. ASYMMETRIC BFD CONVERGENCE & FHRP CALCULATOR (Tests 29-30)
// ============================================================================

test('29. calcBfdConvergence enforces RFC 5880 Sec 6.8.4 (local DetectMult detects peer? NO: peer DetectMult!) + asymmetric test', () => {
  const res = tools.calcBfdConvergence({
    aTxMs: 50, aRxMs: 100, aMult: 3,
    bTxMs: 30, bRxMs: 150, bMult: 4,
    dampThresholdMs: 2000, fhrpHoldMs: 10000
  });
  // RFC 5880 Sec 6.8.4:
  // B detects A = A.detectMult * max(A.desiredMinTx, B.requiredMinRx) = 3 * max(50, 150) = 450ms
  // A detects B = B.detectMult * max(B.desiredMinTx, A.requiredMinRx) = 4 * max(30, 100) = 400ms
  assert.equal(res.aIntervalMs, 150);
  assert.equal(res.bDetectTimeMs, 450);
  assert.equal(res.bIntervalMs, 100);
  assert.equal(res.aDetectTimeMs, 400);
  assert.equal(res.isAsymmetric, true);
  assert.equal(res.aggressiveTimerRisk, false);
  assert.equal(res.timerLayerStatus, 'FHRP_LAGS_BFD');

  // Exact asymmetric RFC 5880 Sec 6.8.4 verification case:
  // A(tx=100, rx=300, mult=3), B(tx=200, rx=50, mult=5)
  // A detects B = B.mult * max(A.rx, B.tx) = 5 * max(300, 200) = 5 * 300 = 1500 ms
  // B detects A = A.mult * max(B.rx, A.tx) = 3 * max(50, 100) = 3 * 100 = 300 ms
  const asym = tools.calcBfdConvergence({
    aTxMs: 100, aRxMs: 300, aMult: 3,
    bTxMs: 200, bRxMs: 50, bMult: 5
  });
  assert.equal(asym.aIntervalMs, 100);
  assert.equal(asym.bDetectTimeMs, 300);
  assert.equal(asym.bIntervalMs, 300);
  assert.equal(asym.aDetectTimeMs, 1500);
  assert.ok(asym.modelBoundaryNote.includes('zero packet loss'));

  const fast = tools.calcBfdConvergence({
    aTxMs: 10, aRxMs: 10, aMult: 3,
    bTxMs: 10, bRxMs: 10, bMult: 3,
    fhrpHoldMs: 20
  });
  assert.equal(fast.aggressiveTimerRisk, true);
  assert.equal(fast.timerLayerStatus, 'TIMER_INVERSION_RISK');
});

test('30. calcBfdConvergence rejects zero/negative timers and invalid multipliers', () => {
  assert.throws(() => tools.calcBfdConvergence({ aTxMs: 0, aRxMs: 50, aMult: 3, bTxMs: 50, bRxMs: 50, bMult: 3 }));
  assert.throws(() => tools.calcBfdConvergence({ aTxMs: 50, aRxMs: -5, aMult: 3, bTxMs: 50, bRxMs: 50, bMult: 3 }));
  assert.throws(() => tools.calcBfdConvergence({ aTxMs: 50, aRxMs: 50, aMult: 0, bTxMs: 50, bRxMs: 50, bMult: 3 }));
  assert.throws(() => tools.calcBfdConvergence({ aTxMs: 50, aRxMs: 50, aMult: 2.5, bTxMs: 50, bRxMs: 50, bMult: 3 }));
});

// ============================================================================
// 7. QoS SERIALIZATION / LLQ & TUNNEL MTU / MSS (Tests 31-33)
// ============================================================================

test('31. calcQoSAndMtu computes serialization delay, G.711 vs G.729 LLQ, and >33% strict-priority guard', () => {
  const g711 = tools.calcQoSAndMtu({
    linkKbps: 1536, frameBytes: 1500, codec: 'G.711', calls: 8, tunnelMode: 'None', outerIpVersion: 4
  });
  assert.equal(g711.serializationDelayMs, 7.8125); // (1500*8)/1536
  assert.equal(g711.perCallKbps, 87.2);
  assert.equal(g711.llqTotalKbps, 697.6);
  assert.equal(g711.llqPctOfLink, 45.42);
  assert.equal(g711.llqOversubscribed, true);

  const g729 = tools.calcQoSAndMtu({
    linkKbps: 1536, frameBytes: 1500, codec: 'G.729', calls: 8, tunnelMode: 'None', outerIpVersion: 4
  });
  assert.equal(g729.perCallKbps, 31.2);
  assert.equal(g729.llqTotalKbps, 249.6);
  assert.equal(g729.llqOversubscribed, false);
});

test('32. calcQoSAndMtu computes exact GRE/VXLAN/IPsec-AES-GCM/GRE-over-IPsec overheads for IPv4 & IPv6', () => {
  const expectedV4 = [
    ['None', 0, 1500, 1460],
    ['GRE', 24, 1476, 1436],
    ['VXLAN', 50, 1450, 1410],
    ['IPsec-AES-GCM', 56, 1444, 1404],
    ['GRE-over-IPsec', 76, 1424, 1384]
  ];
  for (const [mode, oh, mtu, mss] of expectedV4) {
    const r4 = tools.calcQoSAndMtu({ linkKbps: 100000, tunnelMode: mode, outerIpVersion: 4 });
    assert.equal(r4.tunnelOverheadBytes, oh);
    assert.equal(r4.maxInnerIpMtu, mtu);
    assert.equal(r4.tcpMss, mss);

    const r6 = tools.calcQoSAndMtu({ linkKbps: 100000, tunnelMode: mode, outerIpVersion: 6 });
    const oh6 = mode === 'None' ? 0 : oh + 20;
    assert.equal(r6.tunnelOverheadBytes, oh6);
    assert.equal(r6.maxInnerIpMtu, 1500 - oh6);
    assert.equal(r6.tcpMss, 1500 - oh6 - 40);
  }

  // Optional GRE/IPsec overhead variability + unsupported combinations
  const nattGreKey = tools.calcQoSAndMtu({
    linkKbps: 100000, tunnelMode: 'GRE-over-IPsec', outerIpVersion: 4,
    natT: true, greKey: true, ipsecMode: 'transport', cryptoSuite: 'aes-cbc-sha256'
  });
  // 76 - 20(transport) + 4(greKey) + 8(natT) + 12(CBC) = 80
  assert.equal(nattGreKey.tunnelOverheadBytes, 80);
  assert.equal(nattGreKey.maxInnerIpMtu, 1420);
  assert.ok(nattGreKey.overheadRangeBytes.min < nattGreKey.overheadRangeBytes.max);
});

test('33. calcQoSAndMtu rejects non-positive linkKbps, bad MTU/frameBytes, negative calls, and invalid tunnel/codec/crypto combinations', () => {
  assert.throws(() => tools.calcQoSAndMtu({ linkKbps: 0 }));
  assert.throws(() => tools.calcQoSAndMtu({ linkKbps: -100 }));
  assert.throws(() => tools.calcQoSAndMtu({ linkKbps: 1000, physicalMtu: 0 }));
  assert.throws(() => tools.calcQoSAndMtu({ linkKbps: 1000, frameBytes: 0 }));
  assert.throws(() => tools.calcQoSAndMtu({ linkKbps: 1000, calls: -1 }));
  assert.throws(() => tools.calcQoSAndMtu({ linkKbps: 1000, codec: 'OPUS' }));
  assert.throws(() => tools.calcQoSAndMtu({ linkKbps: 1000, tunnelMode: 'L2TP-BOGUS' }));
  assert.throws(() => tools.calcQoSAndMtu({ linkKbps: 1000, outerIpVersion: 5 }));
  assert.throws(() => tools.calcQoSAndMtu({ linkKbps: 1000, tunnelMode: 'GRE', natT: true }));
  assert.throws(() => tools.calcQoSAndMtu({ linkKbps: 1000, tunnelMode: 'VXLAN', greKey: true }));
  assert.throws(() => tools.calcQoSAndMtu({ linkKbps: 1000, tunnelMode: 'None', ipsecMode: 'transport' }));
  assert.throws(() => tools.calcQoSAndMtu({ linkKbps: 1000, tunnelMode: 'IPsec-AES-GCM', cryptoSuite: '3des-md5' }));
});

// ============================================================================
// 8. REDISTRIBUTION LOOP, LOCALIZATION & UI WORKBENCH (Tests 34-36)
// ============================================================================

test('34. simulateRedistribution detects EIGRP<->OSPF 110 vs 170 feedback loop and verifies tag+AD remediation', () => {
  const loop = tools.simulateRedistribution({
    scenario: 'eigrp-ext-to-ospf', useTags: false, useAdFilter: false, primaryAsbrFailed: true
  });
  assert.equal(loop.verdict, 'LOOP DETECTED');
  assert.equal(loop.tableStates['ASBR-1'].ad, 110);
  assert.equal(loop.tableStates['ASBR-1'].reInjectedToEigrp, true);

  const clean = tools.simulateRedistribution({
    scenario: 'eigrp-ext-to-ospf', useTags: true, useAdFilter: true, primaryAsbrFailed: true
  });
  assert.equal(clean.verdict, 'LOOP PREVENTED');
  assert.equal(clean.suboptimalRoutingRisk, false);
  assert.equal(clean.tableStates['ASBR-1'].ad, 175);
  assert.equal(clean.tableStates['ASBR-1'].reInjectedToEigrp, false);
  assert.ok(clean.remediationCli.includes('distance ospf external 175'));

  assert.throws(() => tools.simulateRedistribution({ scenario: 'bad-proto' }));
});

test('35. Localization check: ZERO Cyrillic in Polish strings across I18N.pl and all 15 challenges', () => {
  const src = fs.readFileSync(require.resolve('./routing-tools.js'), 'utf8');
  // Verify no fetch() calls exist for offline file:// compatibility
  assert.equal(/\bfetch\s*\(/.test(src), false, 'routing-tools.js must not call fetch()');

  // Check I18N.pl section directly from source
  const plI18nIdx = src.indexOf('\n    pl: {');
  assert.ok(plI18nIdx !== -1, 'Expected I18N.pl block');
  const plI18nEnd = src.indexOf('\n  };', plI18nIdx);
  const plI18nBlock = src.slice(plI18nIdx, plI18nEnd);
  assert.equal(/[\u0400-\u04FF]/.test(plI18nBlock), false, 'Cyrillic leaked into I18N.pl');

  // Check all 15 challenges' Polish strings directly
  const allChallenges = [...tools.BGP_CHALLENGES, ...tools.OSPF_CHALLENGES, ...tools.LPM_CHALLENGES];
  assert.equal(allChallenges.length, 15);
  for (const ch of allChallenges) {
    for (const field of [ch.title.pl, ch.prompt.pl, ch.explanation.pl]) {
      assert.ok(typeof field === 'string' && field.length > 5, `Missing PL text on ${ch.id}`);
      assert.equal(/[\u0400-\u04FF]/.test(field), false, `Cyrillic leaked into PL challenge ${ch.id}: ${field}`);
    }
  }
});

test('36. renderRoutingTools populates all 8 required #rt-* panels cleanly across EN/UK/PL', () => {
  const elements = new Map();
  const makeEl = (id) => {
    const el = {
      id: id || '',
      value: '',
      checked: false,
      open: true,
      dataset: {},
      _innerHTML: '',
      _textContent: '',
      scrollIntoView: () => {},
      querySelector: (sel) => {
        if (sel.startsWith('#')) return elements.get(sel.slice(1)) || makeEl(sel.slice(1));
        return null;
      },
      querySelectorAll: () => []
    };
    Object.defineProperty(el, 'innerHTML', {
      get() { return el._innerHTML; },
      set(v) { el._innerHTML = String(v); }
    });
    Object.defineProperty(el, 'textContent', {
      get() { return el._textContent; },
      set(v) { el._textContent = String(v); }
    });
    if (id) elements.set(id, el);
    return el;
  };

  // Pre-seed minimal DOM elements for renderRoutingTools interactive binding
  const requiredPanels = [
    'rt-bgp-sim', 'rt-ospf-sim', 'rt-lpm-trainer', 'rt-subnet-calc',
    'rt-ospf-cost-calc', 'rt-bfd-calc', 'rt-qos-mtu-calc', 'rt-redist-sim'
  ];
  const presetValues = {
    'rt-bgp-preset': 'med-tie', 'rt-bgp-lp': '100', 'rt-bgp-w': '0', 'rt-bgp-med': '10',
    'rt-bgp-ch-sel': 'bgp-med-diff-as', 'rt-bgp-ch-choice': 'Path-B',
    'rt-ospf-preset': 'core-triangle', 'rt-ospf-refbw': '100', 'rt-ospf-down': 'none',
    'rt-ospf-ch-sel': 'ospf-intra-vs-inter', 'rt-ospf-ch-choice': 'Route-A',
    'rt-lpm-preset': 'lpm-vs-ad', 'rt-lpm-ip': '10.50.10.42',
    'rt-lpm-ch-sel': 'lpm-ad-trap', 'rt-lpm-ch-choice': 'OSPF-/24',
    'rt-sub-cidr': '10.48.20.75/23', 'rt-sub-sum': '10.10.0.0/24, 10.10.2.0/24',
    'rt-ocost-bw': '10000', 'rt-ocost-ref': '100', 'rt-ocost-nref': '100000',
    'rt-bfd-atx': '50', 'rt-bfd-arx': '100', 'rt-bfd-am': '3',
    'rt-bfd-btx': '30', 'rt-bfd-brx': '150', 'rt-bfd-bm': '4',
    'rt-bfd-damp': '2000', 'rt-bfd-fhrp': '10000',
    'rt-qos-kbps': '1536', 'rt-qos-bytes': '1500', 'rt-qos-codec': 'G.711',
    'rt-qos-calls': '8', 'rt-qos-tun': 'IPsec-AES-GCM', 'rt-qos-ip': '4', 'rt-qos-mtu': '1500',
    'rt-red-scen': 'eigrp-ext-to-ospf'
  };

  for (const lang of ['en', 'uk', 'pl']) {
    elements.clear();
    const allIds = [
      ...requiredPanels,
      ...Object.keys(presetValues),
      'rt-expand-all', 'rt-collapse-all',
      'rt-bgp-rov', 'rt-bgp-always-med', 'rt-bgp-det-med', 'rt-bgp-as-ignore', 'rt-bgp-aigp',
      'rt-bgp-run', 'rt-bgp-out', 'rt-bgp-ch-prompt', 'rt-bgp-ch-grade', 'rt-bgp-ch-res',
      'rt-ospf-run', 'rt-ospf-out', 'rt-ospf-ch-prompt', 'rt-ospf-ch-grade', 'rt-ospf-ch-res',
      'rt-lpm-run', 'rt-lpm-out', 'rt-lpm-ch-prompt', 'rt-lpm-ch-grade', 'rt-lpm-ch-res',
      'rt-sub-run', 'rt-sub-out',
      'rt-ocost-run', 'rt-ocost-out',
      'rt-bfd-run', 'rt-bfd-out',
      'rt-qos-run', 'rt-qos-out',
      'rt-red-tags', 'rt-red-ad', 'rt-red-fail', 'rt-red-run', 'rt-red-out'
    ];
    for (const id of allIds) {
      const e = makeEl(id);
      if (id in presetValues) e.value = presetValues[id];
    }
    elements.get('rt-bgp-rov').checked = true;
    elements.get('rt-bgp-det-med').checked = true;
    elements.get('rt-red-fail').checked = true;

    const work = {
      innerHTML: '',
      querySelector: (sel) => (sel.startsWith('#') ? elements.get(sel.slice(1)) : null),
      querySelectorAll: () => []
    };
    tools.renderRoutingTools(work, { lang });
    for (const pid of requiredPanels) {
      assert.ok(work.innerHTML.includes(`id="${pid}"`), `Missing panel #${pid} for lang=${lang}`);
    }
    assert.equal(work.innerHTML.includes('undefined'), false, `Unexpected undefined string in UI for lang=${lang}`);
    assert.ok(elements.get('rt-bgp-out').innerHTML.includes('ISP-B (eBGP)'));
    assert.ok(elements.get('rt-sub-out').textContent.includes('10.10.0.0/22'));
    assert.ok(elements.get('rt-bfd-out').textContent.includes('"bDetectTimeMs": 450'));
    assert.ok(elements.get('rt-bfd-out').textContent.includes('"aDetectTimeMs": 400'));
    assert.ok(elements.get('rt-qos-out').textContent.includes('"maxInnerIpMtu": 1444'));
    assert.ok(elements.get('rt-red-out').innerHTML.includes('LOOP DETECTED'));
    if (lang === 'pl') {
      assert.equal(/[\u0400-\u04FF]/.test(work.innerHTML), false, 'Cyrillic leaked into rendered PL HTML');
    }

    // Trigger challenge grading buttons inside rendered UI
    elements.get('rt-bgp-ch-grade').onclick();
    assert.ok(elements.get('rt-bgp-ch-res').innerHTML.includes('rt-verdict-pass'));
    elements.get('rt-ospf-ch-grade').onclick();
    assert.ok(elements.get('rt-ospf-ch-res').innerHTML.includes('rt-verdict-pass'));
    elements.get('rt-lpm-ch-grade').onclick();
    assert.ok(elements.get('rt-lpm-ch-res').innerHTML.includes('rt-verdict-pass'));

    // Trigger collapse/expand all buttons
    elements.get('rt-collapse-all').onclick();
    assert.equal(elements.get('rt-bgp-sim').open, false);
    elements.get('rt-expand-all').onclick();
    assert.equal(elements.get('rt-bgp-sim').open, true);
  }
});

test('37. renderRoutingTools falls back to document.documentElement.lang and localStorage.sne_hub_lang', () => {
  const prevDoc = globalThis.document;
  const prevStorage = globalThis.localStorage;
  try {
    const els = new Map();
    const mk = (id) => {
      const o = { id, value: '', checked: false, open: true, innerHTML: '', textContent: '', dataset: {} };
      els.set(id, o);
      return o;
    };
    const vals = {
      'rt-bgp-preset': 'med-tie', 'rt-bgp-lp': '100', 'rt-bgp-w': '0', 'rt-bgp-med': '10',
      'rt-bgp-ch-sel': 'bgp-med-diff-as', 'rt-bgp-ch-choice': 'Path-B',
      'rt-ospf-preset': 'core-triangle', 'rt-ospf-refbw': '100', 'rt-ospf-down': 'none',
      'rt-ospf-ch-sel': 'ospf-intra-vs-inter', 'rt-ospf-ch-choice': 'Route-A',
      'rt-lpm-preset': 'lpm-vs-ad', 'rt-lpm-ip': '10.50.10.42',
      'rt-lpm-ch-sel': 'lpm-ad-trap', 'rt-lpm-ch-choice': 'OSPF-/24',
      'rt-sub-cidr': '10.48.20.75/23', 'rt-sub-sum': '10.10.0.0/24',
      'rt-ocost-bw': '1000', 'rt-ocost-ref': '100', 'rt-ocost-nref': '100',
      'rt-bfd-atx': '50', 'rt-bfd-arx': '50', 'rt-bfd-am': '3',
      'rt-bfd-btx': '50', 'rt-bfd-brx': '50', 'rt-bfd-bm': '3',
      'rt-bfd-damp': '2000', 'rt-bfd-fhrp': '3000',
      'rt-qos-kbps': '10000', 'rt-qos-bytes': '1500', 'rt-qos-codec': 'G.711',
      'rt-qos-calls': '2', 'rt-qos-tun': 'GRE', 'rt-qos-ip': '4', 'rt-qos-mtu': '1500',
      'rt-red-scen': 'eigrp-ext-to-ospf'
    };
    const reset = () => {
      els.clear();
      [
        'rt-bgp-sim', 'rt-ospf-sim', 'rt-lpm-trainer', 'rt-subnet-calc',
        'rt-ospf-cost-calc', 'rt-bfd-calc', 'rt-qos-mtu-calc', 'rt-redist-sim',
        'rt-expand-all', 'rt-collapse-all',
        'rt-bgp-rov', 'rt-bgp-always-med', 'rt-bgp-det-med', 'rt-bgp-as-ignore', 'rt-bgp-aigp',
        'rt-bgp-run', 'rt-bgp-out', 'rt-bgp-ch-prompt', 'rt-bgp-ch-grade', 'rt-bgp-ch-res',
        'rt-ospf-run', 'rt-ospf-out', 'rt-ospf-ch-prompt', 'rt-ospf-ch-grade', 'rt-ospf-ch-res',
        'rt-lpm-run', 'rt-lpm-out', 'rt-lpm-ch-prompt', 'rt-lpm-ch-grade', 'rt-lpm-ch-res',
        'rt-sub-run', 'rt-sub-out', 'rt-ocost-run', 'rt-ocost-out',
        'rt-bfd-run', 'rt-bfd-out', 'rt-qos-run', 'rt-qos-out',
        'rt-red-tags', 'rt-red-ad', 'rt-red-fail', 'rt-red-run', 'rt-red-out',
        ...Object.keys(vals)
      ].forEach((id) => {
        const e = els.get(id) || mk(id);
        if (id in vals) e.value = vals[id];
      });
    };

    globalThis.document = {
      documentElement: { lang: 'uk' },
      getElementById: () => ({ id: 'rt-scoped-styles' }),
      createElement: () => ({}),
      head: { appendChild: () => {} }
    };
    const workUk = { innerHTML: '', querySelector: (s) => els.get(s.slice(1)) || mk(s.slice(1)), querySelectorAll: () => [] };
    reset();
    tools.renderRoutingTools(workUk, {});
    assert.ok(workUk.innerHTML.includes('Інженерна панель маршрутизації'));

    globalThis.document.documentElement.lang = '';
    globalThis.localStorage = { getItem: (k) => (k === 'sne_hub_lang' ? 'pl' : null) };
    const workPl = { innerHTML: '', querySelector: (s) => els.get(s.slice(1)) || mk(s.slice(1)), querySelectorAll: () => [] };
    reset();
    tools.renderRoutingTools(workPl, {});
    assert.ok(workPl.innerHTML.includes('Inżynierski Warsztat Routingu'));
  } finally {
    globalThis.document = prevDoc;
    globalThis.localStorage = prevStorage;
  }
});

console.log(`\nALL ${passed} routing-tools unit tests PASSED.`);
