const assert = require('node:assert/strict');
const tools = require('./cisco-tools.js');

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log('PASS:', name);
}

// 1. Optical budget positive + RX overload + low-RX + invalid input
test('calcOpticalBudget detects RX overload on 50m 10GBASE-ER jumper', () => {
  const res = tools.calcOpticalBudget({
    txPowerDbm: 1.0, rxSensitivityDbm: -15.8, rxOverloadDbm: -1.0,
    distanceKm: 0.05, fiberLossPerKm: 0.25, connectorCount: 2, connectorLossDb: 0.5, spliceCount: 0
  });
  assert.equal(res.status, 'OVERLOAD');
  assert.equal(res.expectedRxDbm, -0.01);
});

test('calcOpticalBudget passes healthy 10GBASE-LR 6km span with margin', () => {
  const res = tools.calcOpticalBudget({
    txPowerDbm: -3.0, rxSensitivityDbm: -14.4, rxOverloadDbm: 0.5,
    distanceKm: 6.0, fiberLossPerKm: 0.35, connectorCount: 4, spliceCount: 4, safetyMarginDb: 3.0
  });
  assert.equal(res.status, 'PASS');
  assert.ok(res.marginDb >= 3.0);
});

test('calcOpticalBudget rejects negative distance', () => {
  assert.throws(() => tools.calcOpticalBudget({
    txPowerDbm: -3, rxSensitivityDbm: -14.4, rxOverloadDbm: 0.5, distanceKm: -1, fiberLossPerKm: 0.35
  }));
});

// 2. PoE budget planner + 115V derating + C9300LM warning + negative port check
test('calcPoeBudget derates 1900W PSU at 115V AC and tracks N+1 survivability', () => {
  const res = tools.calcPoeBudget({
    model: 'C9300-48H', inputVoltage: 115,
    primaryPsuWatts: 1900, secondaryPsuWatts: 1900,
    afPorts: 0, atPorts: 10, upoePorts: 10, bt8Ports: 6
  });
  assert.equal(res.effectivePsu1W, 1500);
  assert.equal(res.maxNPlusOnePoeW, 1222); // 1500 - 278 overhead
  assert.equal(res.status, 'WARN_NO_REDUNDANCY'); // 1440*1.1 = 1584W > 1222W single PSU!
  assert.ok(res.warnings.some((w) => w.includes('1500W')));
});

test('calcPoeBudget warns C9300LM incompatible PSUs & rejects negative ports', () => {
  const res = tools.calcPoeBudget({
    model: 'C9300LM-48U-4Y', inputVoltage: 230, primaryPsuWatts: 1000, secondaryPsuWatts: 1000, atPorts: 12
  });
  assert.equal(res.stackPowerSupported, false);
  assert.ok(res.warnings.some((w) => w.includes('C9300LM')));
  assert.throws(() => tools.calcPoeBudget({ model: 'C9300-48P', primaryPsuWatts: 715, bt8Ports: -2 }));
});

// 3. EtherChannel analyzer
test('calcEtherChannelCapacity flags static mode on + asymmetric MEC + hot-standby', () => {
  const res = tools.calcEtherChannelCapacity({
    switch1Members: 6, switch2Members: 4, memberSpeedGbps: 25, maxBundle: 8, minLinks: 2,
    mode: 'on', hashMode: 'src-dst-ip'
  });
  assert.equal(res.activeMembers, 8);
  assert.equal(res.hotStandbyMembers, 2);
  assert.equal(res.activeCapacityGbps, 200);
  assert.equal(res.singleFlowMaxGbps, 25);
  assert.equal(res.symmetricMec, false);
  assert.equal(res.risks.length, 3);
});

// 4. Oversubscription
test('calcOversubscription computes nominal, effective & N-1 uplink loss ratio', () => {
  const res = tools.calcOversubscription({
    accessPorts: 48, accessPortGbps: 2.5, uplinkCount: 2, uplinkSpeedGbps: 25, concurrencyPct: 35
  });
  assert.equal(res.totalAccessGbps, 120);
  assert.equal(res.totalUplinkGbps, 50);
  assert.equal(res.nominalRatio, 2.4);
  assert.equal(res.effectiveDemandGbps, 42);
  assert.equal(res.degradesOnSingleUplinkLoss, true); // 42 > 25!
});

// 5. Subnet plan (normal, /31 RFC3021, invalid)
test('calcSubnetPlan handles /23 VLAN and /31 P2P and rejects bad CIDR', () => {
  const vlan = tools.calcSubnetPlan({ cidr: '10.48.20.75/23', hostsNeeded: 380 });
  assert.equal(vlan.network, '10.48.20.0/23');
  assert.equal(vlan.usableHosts, 510);
  assert.equal(vlan.fitsNeededHosts, true);

  const p2p = tools.calcSubnetPlan({ cidr: '172.16.99.4/31', hostsNeeded: 2 });
  assert.equal(p2p.usableHosts, 2);
  assert.equal(p2p.firstUsable, '172.16.99.4');
  assert.equal(p2p.lastUsable, '172.16.99.5');

  assert.throws(() => tools.calcSubnetPlan({ cidr: '10.999.0.1/24' }));
});

// 6. Upgrade wave planner
test('calcUpgradeWavePlan models 2000-switch campaign cleanly and validates method', () => {
  const res = tools.calcUpgradeWavePlan({
    totalSwitches: 2000, siteCount: 50, parallelPerWindow: 25, windowHours: 4, method: 'c9300-xfsu'
  });
  assert.equal(res.totalWindowsNeeded, 80); // 2000 / 25 = 80 fleet windows (when canaryCount omitted)
  assert.equal(res.maxSwitchesSequentialOneStream, Math.floor((240 - 45 - 25) / 9));

  const resCanary = tools.calcUpgradeWavePlan({
    totalSwitches: 2000, siteCount: 50, parallelPerWindow: 25, canaryCount: 4, windowHours: 4, method: 'c9300-xfsu'
  });
  assert.equal(resCanary.totalWindowsNeeded, 81); // 1 canary window (4) + ceil(1996/25)=80
  assert.throws(() => tools.calcUpgradeWavePlan({ totalSwitches: 100, siteCount: 1, method: 'invalid-method' }));
});

test('calcUpgradeWavePlan flags redundant pair concurrent reboot, failure domain cap, rollback fit & timezone note', () => {
  const res = tools.calcUpgradeWavePlan({
    totalSwitches: 100, siteCount: 10, parallelPerWindow: 20, windowHours: 1,
    rollbackMinutesPerWave: 30, maxFailureDomainPct: 10, redundantPairConcurrent: true, timeZones: 3, method: 'c9500-svl-issu'
  });
  assert.equal(res.exceedsFailureDomain, true);
  assert.equal(res.fitsWindowWithSerialVerification, false);
  assert.equal(res.risks.length, 4);
  assert.throws(() => tools.calcUpgradeWavePlan({ totalSwitches: 0, siteCount: 1 }));
});

// Boundary & Negative Suite across Optical, PoE, EtherChannel, Oversubscription, Subnet
test('Optical budget boundary: Tx Min/Max range, 850/1310/1550nm wavelengths & negative margin deficit', () => {
  assert.equal(tools.OPTICAL_PRESETS['10GBASE-SR'].wavelengthNm, 850);
  assert.equal(tools.OPTICAL_PRESETS['10GBASE-LR'].wavelengthNm, 1310);
  assert.equal(tools.OPTICAL_PRESETS['10GBASE-ER'].wavelengthNm, 1550);

  const failLow = tools.calcOpticalBudget({
    wavelengthNm: 1310, txMinDbm: -8.2, txMaxDbm: 0.5, rxSensitivityDbm: -14.4, rxOverloadDbm: 0.5,
    distanceKm: 18.0, fiberLossPerKm: 0.35, connectorCount: 4, spliceCount: 4, safetyMarginDb: 3.0
  });
  // Loss = 18*0.35 + 4*0.5 + 4*0.1 = 6.3 + 2.0 + 0.4 = 8.7 dB -> Expected Min RX = -8.2 - 8.7 = -16.9 dBm -> margin -2.5 dB
  assert.equal(failLow.totalPathLossDb, 8.7);
  assert.equal(failLow.expectedRxDbm, -16.9);
  assert.equal(failLow.marginDb, -2.5);
  assert.equal(failLow.negativeMarginDeficitDb, 2.5);
  assert.equal(failLow.status, 'FAIL_LOW_RX');

  // High Tx Max causes overload even if Tx Min is clean:
  const maxOverload = tools.calcOpticalBudget({
    wavelengthNm: 1550, txMinDbm: -4.7, txMaxDbm: 4.0, rxSensitivityDbm: -15.8, rxOverloadDbm: -1.0,
    distanceKm: 0.1, fiberLossPerKm: 0.25, connectorCount: 2
  });
  assert.equal(maxOverload.status, 'OVERLOAD');
  assert.ok(maxOverload.expectedRxMaxDbm > -1.0);

  assert.throws(() => tools.calcOpticalBudget({ txMinDbm: 2.0, txMaxDbm: -1.0, rxSensitivityDbm: -14, rxOverloadDbm: 0, distanceKm: 1, fiberLossPerKm: 0.3 }));
  assert.throws(() => tools.calcOpticalBudget({ txPowerDbm: 'bad', rxSensitivityDbm: -14, rxOverloadDbm: 0, distanceKm: 1, fiberLossPerKm: 0.3 }));
});

test('PoE budget boundary: UPS circuit failure, LLDP vs Static Class, and chassis port bounds', () => {
  const circuitOut = tools.calcPoeBudget({
    model: 'C9300-48U', inputVoltage: 230, primaryPsuWatts: 1100, secondaryPsuWatts: 1100,
    circuitAFailed: true, atPorts: 30, powerNegotiation: 'static-class'
  });
  // PSU1=0, PSU2=1100 -> combined 1100 - 278 = 822W; demand 30*30*1.1 = 990W > 822W -> FAIL_OVER_BUDGET
  assert.equal(circuitOut.availablePoeBudgetW, 822);
  assert.equal(circuitOut.maxNPlusOnePoeW, 0);
  assert.equal(circuitOut.status, 'FAIL_OVER_BUDGET');

  const bothOut = tools.calcPoeBudget({
    model: 'C9300-48P', inputVoltage: 230, primaryPsuWatts: 715, secondaryPsuWatts: 715,
    circuitAFailed: true, circuitBFailed: true, afPorts: 24
  });
  assert.equal(bothOut.status, 'FAIL_TOTAL_AC_LOSS');

  const lldpMode = tools.calcPoeBudget({
    model: 'C9300-48U', inputVoltage: 230, primaryPsuWatts: 1100, secondaryPsuWatts: 1100,
    atPorts: 30, powerNegotiation: 'lldp-med', nominalDutyPct: 60
  });
  assert.equal(lldpMode.maxClassDemandW, 900);
  assert.equal(lldpMode.nominalDemandW, 540);
  assert.equal(lldpMode.status, 'PASS');

  assert.throws(() => tools.calcPoeBudget({ model: 'C9200-48P', primaryPsuWatts: 600, atPorts: 49 }));
  assert.throws(() => tools.calcPoeBudget({ model: 'UNKNOWN-999', primaryPsuWatts: 1100 }));
});

test('EtherChannel boundary: mixed member speeds rejection, min-links cutoff, failed members & uneven hash skew', () => {
  assert.throws(() => tools.calcEtherChannelCapacity({
    switch1Members: 2, switch2Members: 2, memberSpeedsGbps: [25, 25, 10, 25]
  }), /Mixed member speeds/);

  const minDrop = tools.calcEtherChannelCapacity({
    switch1Members: 2, switch2Members: 2, failedMembers: 3, memberSpeedGbps: 25, minLinks: 2, hashSkewFactor: 1.5, offeredLoadGbps: 30
  });
  assert.equal(minDrop.minLinksMet, false);
  assert.equal(minDrop.activeCapacityGbps, 0);

  const skewed = tools.calcEtherChannelCapacity({
    switch1Members: 2, switch2Members: 2, failedMembers: 1, memberSpeedGbps: 25, minLinks: 2, hashSkewFactor: 1.5, offeredLoadGbps: 60
  });
  assert.equal(skewed.activeMembers, 3);
  assert.equal(skewed.activeCapacityGbps, 75);
  assert.equal(skewed.effectiveSkewedThroughputGbps, 50); // 75 / 1.5
  assert.equal(skewed.singleMemberOversubscribed, true); // (60/3)*1.5 = 30 > 25
});

test('Subnet & Oversubscription negative/boundary guards (/32, leading zeros, invalid concurrency)', () => {
  const host32 = tools.calcSubnetPlan({ cidr: '10.250.0.1/32', hostsNeeded: 1 });
  assert.equal(host32.usableHosts, 1);
  assert.equal(host32.firstUsable, '10.250.0.1');
  assert.equal(host32.fitsNeededHosts, true);

  assert.throws(() => tools.calcSubnetPlan({ cidr: '10.01.0.1/24' })); // ambiguous leading zero octet rejected
  assert.throws(() => tools.calcSubnetPlan({ cidr: '10.0.0.1/33' }));
  assert.throws(() => tools.calcOversubscription({ accessPorts: 48, accessPortGbps: 1, uplinkCount: 2, uplinkSpeedGbps: 10, concurrencyPct: 105 }));
});

// 7. Interactive STP drill grader (all 5 drills + negative paths)
test('gradeStpScenario grades all 5 STP drills accurately and rejects unknown drill', () => {
  const pass1 = tools.gradeStpScenario({
    scenarioId: 'stp-priority-sysid',
    chosenRootId: 'SW-A',
    chosenRpPort: 'Port to SW-A (Core1)',
    alternatePort: 'Port to SW-B (Core2)'
  });
  assert.equal(pass1.passed, true);

  const fail3 = tools.gradeStpScenario({
    scenarioId: 'stp-sender-portid-tie',
    chosenRootId: 'SW-Root',
    chosenRpPort: 'Tw1/0/47 (receives higher Sender PortID 128.20)',
    alternatePort: 'Tw1/0/48 (receives lower Sender PortID 128.5)'
  });
  assert.equal(fail3.passed, false);
  assert.equal(fail3.rpMatch, false);

  const pass4 = tools.gradeStpScenario({
    scenarioId: 'stp-designated-port-segment',
    chosenRootId: 'SW-Root',
    chosenRpPort: 'Uplinks to SW-Root (RPC 800) on SW-D1 & SW-D2; SW-D1 Gi1/0/10 is Designated',
    alternatePort: 'SW-D2 Gi1/0/2 (loses tie on Sender BID MAC -> Alternate/Discarding)'
  });
  assert.equal(pass4.passed, true);

  const pass5 = tools.gradeStpScenario({
    scenarioId: 'stp-port-priority-mst-assumption',
    chosenRootId: 'SW-Root',
    chosenRpPort: 'SW-A Gi1/0/2 (Upstream Sender PortID 64.2 beats 128.1); RPVST+ only — MSTP uses `spanning-tree mst <inst> port-priority`',
    alternatePort: 'SW-A Gi1/0/1 (Sender PortID 128.1 -> Alternate/Discarding)'
  });
  assert.equal(pass5.passed, true);

  assert.throws(() => tools.gradeStpScenario({ scenarioId: 'stp-does-not-exist' }));
});

console.log(`\nALL ${passed} cisco-tools unit tests PASSED.`);
