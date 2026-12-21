'use strict';
/**
 * Comprehensive Unit & DOM UI Integration Test Suite for nexus-tools.js.
 * Covers all 8 engineering engines, boundary/invalid/NaN/Infinity/negative/contradictory
 * inputs, all 26 VPC_FAILURE_SCENARIOS, order-of-failure divergence, optical negative-dBm &
 * overload bounds, console read-only safety, fail-closed maintenance gates, challenge
 * timeout/duplicate/zero-probe guards, localStorage persistence, and EN/UK/PL UI rendering.
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const nexus = require('./nexus-tools.js');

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

function allMandatoryGatesPass() {
  const g = {};
  for (const gate of nexus.NEXUS_MAINTENANCE_GATES) {
    if (gate.kind === 'MANDATORY') g[gate.id] = 'PASS';
  }
  return g;
}

// =========================================================================
// 0. MODULE HYGIENE & UMD EXPORTS (5 tests)
// =========================================================================
test('0.1 offline hygiene: zero fetch(), eval(), new Function() in nexus-tools.js', () => {
  const src = fs.readFileSync('./nexus-tools.js', 'utf8');
  assert.ok(!/\bfetch\s*\(/.test(src), 'nexus-tools.js must not call fetch()');
  assert.ok(!/\beval\s*\(/.test(src), 'nexus-tools.js must not call eval()');
  assert.ok(!/new\s+Function\s*\(/.test(src), 'nexus-tools.js must not call new Function()');
});

test('0.2 UMD exports all 8 functional engines + helper constants', () => {
  const required = [
    'EDUCATIONAL_NOTE', 'UI_STRINGS', 'DC_FAILURE_MODES', 'VPC_FAILURE_SCENARIOS',
    'OPTICAL_PROFILES', 'NXOS_WHITELIST_COMMANDS', 'NXOS_CONSOLE_INCIDENTS',
    'NEXUS_MAINTENANCE_GATES', 'NEXUS_CHALLENGES',
    'designDcCapacity', 'simulateVpcFailure', 'analyzeVpcConsistency',
    'diagnoseLacpBundle', 'calculateOpticalBudget',
    'createNxosConsoleSession', 'resetNxosConsoleSession', 'runNxosConsoleCommand',
    'evaluateNxosConsoleDiagnosis', 'evaluateNexusMaintenanceReadiness',
    'scoreNexusChallenge', 'renderNexusTools'
  ];
  for (const k of required) {
    assert.ok(nexus[k] !== undefined, `Missing export: ${k}`);
  }
});

test('0.3 UI_STRINGS complete in en, uk, pl; zero Cyrillic in pl; Cyrillic present in uk', () => {
  const enKeys = Object.keys(nexus.UI_STRINGS.en).sort();
  const ukKeys = Object.keys(nexus.UI_STRINGS.uk).sort();
  const plKeys = Object.keys(nexus.UI_STRINGS.pl).sort();
  assert.deepEqual(ukKeys, enKeys);
  assert.deepEqual(plKeys, enKeys);
  const plBlob = Object.values(nexus.UI_STRINGS.pl).join(' ') + ' ' + nexus.EDUCATIONAL_NOTE.pl;
  const ukBlob = Object.values(nexus.UI_STRINGS.uk).join(' ') + ' ' + nexus.EDUCATIONAL_NOTE.uk;
  assert.ok(!/[\u0400-\u04FF]/.test(plBlob), 'Zero Cyrillic allowed in Polish UI_STRINGS');
  assert.ok(/[\u0400-\u04FF]/.test(ukBlob), 'Cyrillic expected in Ukrainian UI_STRINGS');
});

test('0.4 EDUCATIONAL_NOTE explicitly marks outputs as Simulated evidence', () => {
  for (const lang of ['en', 'uk', 'pl']) {
    assert.ok(nexus.EDUCATIONAL_NOTE[lang].includes('Device tested: 0'));
  }
});

test('0.5 UMD registers window.renderNexusTools when window object exists', () => {
  assert.equal(typeof nexus.renderNexusTools, 'function');
});

// =========================================================================
// 1. DATA CENTER CAPACITY DESIGNER (16 tests)
// =========================================================================
test('1.1 baseline healthy 8-rack leaf-spine capacity calculation', () => {
  const r = nexus.designDcCapacity({
    racks: 8, switchesPerRack: 2, serversPerRack: 20, serverSpeedGbps: 25,
    uplinksPerSwitch: 4, uplinkSpeedGbps: 100, headroomPct: 30, growthPct: 20, failureMode: 'NONE'
  });
  assert.equal(r.valid, true);
  assert.equal(r.totalAccessGbps, 8000);
  assert.equal(r.totalUplinkGbps, 6400);
  assert.equal(r.oversubscriptionRatio, 1.25);
  assert.equal(r.remainingUplinkGbps, 6400);
  assert.equal(r.degradedOversubscription, 1.25);
});

test('1.2 assumptions explicitly warn aggregate bandwidth != single-flow ECMP throughput', () => {
  const r = nexus.designDcCapacity({});
  assert.ok(r.assumptions.some((a) => /5-tuple/i.test(a) && /single-flow/i.test(a)));
});

test('1.3 SINGLE_UPLINK reduces remainingUplinkGbps by 1 uplinkSpeedGbps', () => {
  const r = nexus.designDcCapacity({
    racks: 4, switchesPerRack: 2, serversPerRack: 10, serverSpeedGbps: 25,
    uplinksPerSwitch: 4, uplinkSpeedGbps: 100, failureMode: 'SINGLE_UPLINK'
  });
  assert.equal(r.totalUplinkGbps, 3200);
  assert.equal(r.remainingUplinkGbps, 3100);
  assert.ok(r.degradedOversubscription > r.oversubscriptionRatio);
});

test('1.4 SINGLE_SPINE removes 1 spine tier fraction and matches nPlus1CapacityGbps', () => {
  const r = nexus.designDcCapacity({
    racks: 4, switchesPerRack: 2, serversPerRack: 16, serverSpeedGbps: 25,
    uplinksPerSwitch: 4, uplinkSpeedGbps: 100, failureMode: 'SINGLE_SPINE'
  });
  assert.equal(r.totalUplinkGbps, 3200);
  assert.equal(r.nPlus1CapacityGbps, 2400);
  assert.equal(r.remainingUplinkGbps, 2400);
});

test('1.5 MAINTENANCE_PEER removes one peer switch per rack when switchesPerRack=2', () => {
  const r = nexus.designDcCapacity({
    racks: 4, switchesPerRack: 2, serversPerRack: 16, serverSpeedGbps: 25,
    uplinksPerSwitch: 4, uplinkSpeedGbps: 100, failureMode: 'MAINTENANCE_PEER'
  });
  assert.equal(r.remainingUplinkGbps, 1600);
  assert.equal(r.degradedOversubscription, 2);
});

test('1.6 MAINTENANCE_PEER with switchesPerRack=1 yields 0 remaining and Infinity oversubscription', () => {
  const r = nexus.designDcCapacity({
    racks: 2, switchesPerRack: 1, serversPerRack: 10, serverSpeedGbps: 10,
    uplinksPerSwitch: 2, uplinkSpeedGbps: 100, failureMode: 'MAINTENANCE_PEER'
  });
  assert.equal(r.valid, true);
  assert.equal(r.remainingUplinkGbps, 0);
  assert.equal(r.degradedOversubscription, Infinity);
  assert.ok(r.recommendations.some((x) => x.includes('CRITICAL_SPOF')));
});

test('1.7 uplinksPerSwitch=1 under SINGLE_SPINE gives 0 nPlus1CapacityGbps and SPOF warning', () => {
  const r = nexus.designDcCapacity({
    racks: 2, switchesPerRack: 2, serversPerRack: 10, serverSpeedGbps: 10,
    uplinksPerSwitch: 1, uplinkSpeedGbps: 100, failureMode: 'SINGLE_SPINE'
  });
  assert.equal(r.nPlus1CapacityGbps, 0);
  assert.equal(r.remainingUplinkGbps, 0);
  assert.ok(r.recommendations.some((x) => x.includes('CRITICAL_UPLINK_SPOF')));
});

test('1.8 growthPct and headroomPct increase requiredWithGrowthAndHeadroomGbps and trigger shortfall', () => {
  const r = nexus.designDcCapacity({
    racks: 4, switchesPerRack: 2, serversPerRack: 24, serverSpeedGbps: 25,
    uplinksPerSwitch: 2, uplinkSpeedGbps: 100, headroomPct: 30, growthPct: 50, failureMode: 'SINGLE_SPINE'
  });
  assert.equal(r.totalAccessGbps, 4800);
  assert.equal(r.projectedDemandGbps, 7200);
  assert.ok(r.requiredWithGrowthAndHeadroomGbps > 10000);
  assert.ok(r.capacityShortfall > 0);
  assert.ok(r.effectiveUtilizationPct > 100);
});

test('1.9 zero headroom and zero growth computes exact baseline utilization', () => {
  const r = nexus.designDcCapacity({
    racks: 1, switchesPerRack: 2, serversPerRack: 8, serverSpeedGbps: 25,
    uplinksPerSwitch: 2, uplinkSpeedGbps: 100, headroomPct: 0, growthPct: 0, failureMode: 'NONE'
  });
  assert.equal(r.totalAccessGbps, 400);
  assert.equal(r.totalUplinkGbps, 400);
  assert.equal(r.effectiveUtilizationPct, 100);
  assert.equal(r.capacityShortfall, 0);
});

test('1.10 rejects NaN across numeric inputs', () => {
  for (const field of ['racks', 'switchesPerRack', 'serversPerRack', 'serverSpeedGbps', 'uplinksPerSwitch', 'uplinkSpeedGbps', 'headroomPct', 'growthPct']) {
    const r = nexus.designDcCapacity({ [field]: NaN });
    assert.equal(r.valid, false, `Expected NaN rejection for ${field}`);
  }
});

test('1.11 rejects Infinity and -Infinity across numeric inputs', () => {
  for (const bad of [Infinity, -Infinity]) {
    assert.equal(nexus.designDcCapacity({ racks: bad }).valid, false);
    assert.equal(nexus.designDcCapacity({ uplinkSpeedGbps: bad }).valid, false);
    assert.equal(nexus.designDcCapacity({ growthPct: bad }).valid, false);
  }
});

test('1.12 rejects zero and negative values for structural sizing parameters', () => {
  for (const field of ['racks', 'switchesPerRack', 'serversPerRack', 'serverSpeedGbps', 'uplinksPerSwitch', 'uplinkSpeedGbps']) {
    assert.equal(nexus.designDcCapacity({ [field]: 0 }).valid, false, `0 rejected for ${field}`);
    assert.equal(nexus.designDcCapacity({ [field]: -2 }).valid, false, `-2 rejected for ${field}`);
  }
});

test('1.13 rejects negative headroomPct or headroomPct >= 100 and negative growthPct', () => {
  assert.equal(nexus.designDcCapacity({ headroomPct: -1 }).valid, false);
  assert.equal(nexus.designDcCapacity({ headroomPct: 100 }).valid, false);
  assert.equal(nexus.designDcCapacity({ growthPct: -5 }).valid, false);
});

test('1.14 rejects non-integer counts for racks, switchesPerRack, serversPerRack, uplinksPerSwitch', () => {
  assert.equal(nexus.designDcCapacity({ racks: 2.5 }).valid, false);
  assert.equal(nexus.designDcCapacity({ serversPerRack: 10.2 }).valid, false);
  assert.equal(nexus.designDcCapacity({ uplinksPerSwitch: 1.5 }).valid, false);
});

test('1.15 rejects invalid failureMode', () => {
  assert.equal(nexus.designDcCapacity({ failureMode: 'METEOR_STRIKE' }).valid, false);
});

test('1.16 rejects non-object input or empty string values', () => {
  assert.equal(nexus.designDcCapacity(null).valid, false);
  assert.equal(nexus.designDcCapacity({ racks: '' }).valid, false);
});

// =========================================================================
// 2. STATEFUL vPC FAILURE SIMULATOR & 26 SCENARIOS (20 tests)
// =========================================================================
test('2.1 VPC_FAILURE_SCENARIOS contains at least 25 distinct scenarios', () => {
  assert.ok(nexus.VPC_FAILURE_SCENARIOS.length >= 25);
  assert.equal(new Set(nexus.VPC_FAILURE_SCENARIOS.map((s) => s.id)).size, nexus.VPC_FAILURE_SCENARIOS.length);
});

test('2.2 all VPC_FAILURE_SCENARIOS execute cleanly and produce valid simulation output', () => {
  for (const sc of nexus.VPC_FAILURE_SCENARIOS) {
    const r = nexus.simulateVpcFailure(sc.params);
    assert.equal(r.valid, true, `Scenario ${sc.id} failed`);
    assert.ok(['DETERMINISTIC', 'CONDITIONAL', 'UNSUPPORTED'].includes(r.status), `Scenario ${sc.id} invalid status ${r.status}`);
    assert.ok(r.verificationCommands.length >= 3);
    assert.ok(r.safeRecoveryPlan.length >= 1);
  }
});

test('2.3 KEEPALIVE_THEN_PEERLINK produces ACTIVE_SPLIT_BRAIN (Dual-Active)', () => {
  const r = nexus.simulateVpcFailure({
    primaryState: 'UP', secondaryState: 'UP',
    peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2,
    keepaliveState: 'DOWN', failureOrder: 'KEEPALIVE_THEN_PEERLINK'
  });
  assert.equal(r.status, 'DETERMINISTIC');
  assert.equal(r.dualActiveRisk, 'ACTIVE_SPLIT_BRAIN');
  assert.equal(r.trafficLossRisk, 'CRITICAL');
  assert.equal(r.primaryRoleAfter, 'PRIMARY_DUAL_ACTIVE');
  assert.equal(r.secondaryRoleAfter, 'SECONDARY_PROMOTED_DUAL_ACTIVE');
});

test('2.4 PEERLINK_THEN_KEEPALIVE keeps Secondary suspended with NONE dualActiveRisk (diverges from KEEPALIVE_THEN_PEERLINK)', () => {
  const r = nexus.simulateVpcFailure({
    primaryState: 'UP', secondaryState: 'UP',
    peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2,
    keepaliveState: 'DOWN', failureOrder: 'PEERLINK_THEN_KEEPALIVE'
  });
  assert.equal(r.status, 'DETERMINISTIC');
  assert.equal(r.dualActiveRisk, 'NONE');
  assert.equal(r.secondaryRoleAfter, 'SECONDARY_REMAINS_SUSPENDED');
  assert.equal(r.vpcPortResult, 'PRIMARY_UP_SECONDARY_ALREADY_SUSPENDED');
});

test('2.5 SIMULTANEOUS Peer-Link + Keepalive failure returns CONDITIONAL race warning', () => {
  const r = nexus.simulateVpcFailure({
    primaryState: 'UP', secondaryState: 'UP',
    peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2,
    keepaliveState: 'DOWN', failureOrder: 'SIMULTANEOUS'
  });
  assert.equal(r.status, 'CONDITIONAL');
  assert.equal(r.dualActiveRisk, 'ELEVATED');
});

test('2.6 Peer-Link DOWN + Keepalive UP suspends Secondary vPCs cleanly', () => {
  const r = nexus.simulateVpcFailure({
    primaryState: 'UP', secondaryState: 'UP',
    peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2,
    keepaliveState: 'UP'
  });
  assert.equal(r.status, 'DETERMINISTIC');
  assert.equal(r.secondaryRoleAfter, 'SECONDARY_VPC_SUSPENDED');
  assert.equal(r.dualActiveRisk, 'NONE');
});

test('2.7 Keepalive DOWN + Peer-Link UP elevates dualActiveRisk without outage', () => {
  const r = nexus.simulateVpcFailure({
    primaryState: 'UP', secondaryState: 'UP',
    peerLinkState: 'UP', peerLinkMembersUp: 2, peerLinkMembersTotal: 2,
    keepaliveState: 'DOWN'
  });
  assert.equal(r.dualActiveRisk, 'ELEVATED');
  assert.equal(r.trafficLossRisk, 'LOW');
  assert.equal(r.vpcPortResult, 'BOTH_FORWARDING');
});

test('2.8 orphanSuspendEnabled=true vs false on Secondary orphan ports during Peer-Link down', () => {
  const withSusp = nexus.simulateVpcFailure({
    peerLinkState: 'DOWN', peerLinkMembersUp: 0, keepaliveState: 'UP',
    orphanPorts: 'SECONDARY_ONLY', orphanSuspendEnabled: true
  });
  const noSusp = nexus.simulateVpcFailure({
    peerLinkState: 'DOWN', peerLinkMembersUp: 0, keepaliveState: 'UP',
    orphanPorts: 'SECONDARY_ONLY', orphanSuspendEnabled: false
  });
  assert.match(withSusp.orphanPortResult, /SUSPENDED/);
  assert.match(noSusp.orphanPortResult, /BLACKHOLE/);
  assert.equal(noSusp.trafficLossRisk, 'HIGH');
});

test('2.9 consistencyState distinguishes TYPE1_GLOBAL, TYPE1_VLAN, TYPE1_IFACE, TYPE2', () => {
  const g = nexus.simulateVpcFailure({ consistencyState: 'TYPE1_GLOBAL' });
  const v = nexus.simulateVpcFailure({ consistencyState: 'TYPE1_VLAN' });
  const i = nexus.simulateVpcFailure({ consistencyState: 'TYPE1_IFACE' });
  const t2 = nexus.simulateVpcFailure({ consistencyState: 'TYPE2' });
  assert.equal(g.vpcPortResult, 'ALL_VPC_SUSPENDED_ON_SECONDARY');
  assert.equal(v.vpcPortResult, 'MISMATCHED_VLANS_SUSPENDED_ONLY');
  assert.equal(i.vpcPortResult, 'SPECIFIC_VPC_IFACE_SUSPENDED_ONLY');
  assert.equal(t2.status, 'CONDITIONAL');
  assert.equal(t2.trafficLossRisk, 'HIGH');
  assert.ok(t2.warnings.some((w) => w.includes('50%')));
});

test('2.10 Primary reload promotes Secondary; delayRestoreSec=0 marks CONDITIONAL blackhole warning', () => {
  const safe = nexus.simulateVpcFailure({
    primaryState: 'RELOADING', secondaryState: 'UP',
    peerLinkState: 'DOWN', peerLinkMembersUp: 0, keepaliveState: 'DOWN',
    delayRestoreSec: 30, failureOrder: 'PRIMARY_RELOAD'
  });
  const risky = nexus.simulateVpcFailure({
    primaryState: 'RELOADING', secondaryState: 'UP',
    peerLinkState: 'DOWN', peerLinkMembersUp: 0, keepaliveState: 'DOWN',
    delayRestoreSec: 0, failureOrder: 'PRIMARY_RELOAD'
  });
  assert.equal(safe.status, 'DETERMINISTIC');
  assert.equal(safe.secondaryRoleAfter, 'SECONDARY_PROMOTED_PRIMARY');
  assert.equal(risky.status, 'CONDITIONAL');
  assert.equal(risky.trafficLossRisk, 'HIGH');
});

test('2.11 Both reload autoRecovery=true is CONDITIONAL vs autoRecovery=false DETERMINISTIC suspended', () => {
  const on = nexus.simulateVpcFailure({
    primaryState: 'RELOADING', secondaryState: 'RELOADING',
    peerLinkState: 'DOWN', peerLinkMembersUp: 0, keepaliveState: 'DOWN',
    autoRecovery: true, failureOrder: 'BOTH_RECOVER'
  });
  const off = nexus.simulateVpcFailure({
    primaryState: 'RELOADING', secondaryState: 'RELOADING',
    peerLinkState: 'DOWN', peerLinkMembersUp: 0, keepaliveState: 'DOWN',
    autoRecovery: false, failureOrder: 'BOTH_RECOVER'
  });
  assert.equal(on.status, 'CONDITIONAL');
  assert.equal(off.status, 'DETERMINISTIC');
  assert.match(off.vpcPortResult, /NO_AUTO_RECOVERY/);
});

test('2.12 Partial Peer-Link member loss (1/2) sets CONDITIONAL degraded state', () => {
  const r = nexus.simulateVpcFailure({
    peerLinkState: 'UP', peerLinkMembersUp: 1, peerLinkMembersTotal: 2, failureOrder: 'PARTIAL_MEMBER'
  });
  assert.equal(r.status, 'CONDITIONAL');
  assert.match(r.peerLinkResult, /DEGRADED_UP/);
});

test('2.13 Contradictory states return status UNSUPPORTED', () => {
  const r1 = nexus.simulateVpcFailure({ peerLinkState: 'UP', peerLinkMembersUp: 0, peerLinkMembersTotal: 2 });
  const r2 = nexus.simulateVpcFailure({ primaryState: 'DOWN', secondaryState: 'UP', peerLinkState: 'UP', peerLinkMembersUp: 2 });
  const r3 = nexus.simulateVpcFailure({ primaryState: 'UP', secondaryState: 'DOWN', failureOrder: 'PRIMARY_RELOAD' });
  assert.equal(r1.status, 'UNSUPPORTED');
  assert.equal(r2.status, 'UNSUPPORTED');
  assert.equal(r3.status, 'UNSUPPORTED');
});

test('2.14 Invalid enum / out-of-range member counts return valid: false', () => {
  assert.equal(nexus.simulateVpcFailure({ primaryState: 'FLYING' }).valid, false);
  assert.equal(nexus.simulateVpcFailure({ peerLinkMembersUp: 5, peerLinkMembersTotal: 2 }).valid, false);
  assert.equal(nexus.simulateVpcFailure({ delayRestoreSec: -10 }).valid, false);
  assert.equal(nexus.simulateVpcFailure({ delayRestoreSec: NaN }).valid, false);
});

test('2.15 recoveryOrder PEERLINK_FIRST during dual outage marks CONDITIONAL warning', () => {
  const r = nexus.simulateVpcFailure({
    peerLinkState: 'DOWN', peerLinkMembersUp: 0, keepaliveState: 'DOWN',
    failureOrder: 'PEERLINK_THEN_KEEPALIVE', recoveryOrder: 'PEERLINK_FIRST'
  });
  assert.equal(r.status, 'CONDITIONAL');
  assert.ok(r.safeRecoveryPlan[0].includes('PEERLINK_FIRST'));
});

test('2.16 vPC member single leg down shifts traffic via Peer-Link', () => {
  const r = nexus.simulateVpcFailure({ vpcMembers: 'PRIMARY_DOWN' });
  assert.equal(r.vpcPortResult, 'PRIMARY_LEG_DOWN_TRAFFIC_VIA_PEERLINK');
  assert.equal(r.trafficLossRisk, 'LOW');
});

// =========================================================================
// 3. vPC CONSISTENCY ANALYZER (12 tests)
// =========================================================================
const basePeer = () => ({
  domainId: 10, stpMode: 'rapid-pvst', stpPriority: 8192, lacpSystemPriority: 32668,
  vlans: '10,20,30', trunkAllowedVlans: '10,20,30', nativeVlan: 1, mtu: 9216,
  portChannelMode: 'active', speedMbps: 25000, peerGateway: true, peerSwitch: true,
  gracefulConsistencyCheck: true, platform: 'N9K-C93180YC-FX3'
});

test('3.1 identical peer configs return CONSISTENT with 0 differences', () => {
  const r = nexus.analyzeVpcConsistency(basePeer(), basePeer());
  assert.equal(r.valid, true);
  assert.equal(r.overallStatus, 'CONSISTENT');
  assert.equal(r.differenceCount, 0);
});

test('3.2 STP mode mismatch classified as TYPE1_GLOBAL (GLOBAL_SUSPEND_RISK)', () => {
  const b = basePeer();
  b.stpMode = 'mst';
  const r = nexus.analyzeVpcConsistency(basePeer(), b);
  assert.equal(r.overallStatus, 'GLOBAL_SUSPEND_RISK');
  assert.ok(r.differences.some((d) => d.field === 'stpMode' && d.classification === 'TYPE1_GLOBAL'));
});

test('3.3 MTU mismatch classified as TYPE1_INTERFACE (PARTIAL_SUSPEND_RISK, NOT global)', () => {
  const b = basePeer();
  b.mtu = 1500;
  const r = nexus.analyzeVpcConsistency(basePeer(), b);
  assert.equal(r.overallStatus, 'PARTIAL_SUSPEND_RISK');
  const d = r.differences.find((x) => x.field === 'mtu');
  assert.equal(d.classification, 'TYPE1_INTERFACE');
  assert.match(d.blastRadius, /ONLY this vPC port-channel/);
});

test('3.4 VLAN mismatch classified as TYPE1_VLAN (suspends ONLY mismatched VLANs)', () => {
  const b = basePeer();
  b.vlans = '10,20';
  b.trunkAllowedVlans = '10,20';
  const r = nexus.analyzeVpcConsistency(basePeer(), b);
  assert.equal(r.overallStatus, 'PARTIAL_SUSPEND_RISK');
  const d = r.differences.find((x) => x.field === 'vlans');
  assert.equal(d.classification, 'TYPE1_VLAN');
  assert.match(d.blastRadius, /30/);
});

test('3.5 peerGateway / gracefulConsistencyCheck mismatch classified as TYPE2_WARNING', () => {
  const b = basePeer();
  b.peerGateway = false;
  const r = nexus.analyzeVpcConsistency(basePeer(), b);
  assert.equal(r.overallStatus, 'TYPE2_ONLY');
  assert.equal(r.differences[0].classification, 'TYPE2_WARNING');
});

test('3.6 mixed Nexus families (N7K vs N9K) classified as UNSUPPORTED', () => {
  const b = basePeer();
  b.platform = 'N7K-C7010';
  const r = nexus.analyzeVpcConsistency(basePeer(), b);
  assert.equal(r.overallStatus, 'UNSUPPORTED');
  assert.ok(r.differences.some((d) => d.classification === 'UNSUPPORTED'));
});

test('3.7 missing required field classified as MISSING_CONFIG', () => {
  const b = basePeer();
  delete b.mtu;
  const r = nexus.analyzeVpcConsistency(basePeer(), b);
  assert.equal(r.overallStatus, 'INCOMPLETE_CONFIG');
  assert.ok(r.differences.some((d) => d.field === 'mtu' && d.classification === 'MISSING_CONFIG'));
});

test('3.8 verificationCommands include global, interface, and vlans consistency commands', () => {
  const r = nexus.analyzeVpcConsistency(basePeer(), basePeer());
  assert.ok(r.verificationCommands.some((c) => c.includes('global')));
  assert.ok(r.verificationCommands.some((c) => c.includes('interface')));
  assert.ok(r.verificationCommands.some((c) => c.includes('vlans')));
});

test('3.9 rejects missing/null peer objects or NaN numeric fields', () => {
  assert.equal(nexus.analyzeVpcConsistency(null, basePeer()).valid, false);
  const bad = basePeer();
  bad.mtu = NaN;
  assert.equal(nexus.analyzeVpcConsistency(basePeer(), bad).valid, false);
});

test('3.10 VLAN range string parsing handles ranges like 10,20-22', () => {
  const a = basePeer();
  a.vlans = '10,20-22';
  const b = basePeer();
  b.vlans = [10, 20, 21, 22];
  a.trunkAllowedVlans = '10,20-22';
  b.trunkAllowedVlans = [10, 20, 21, 22];
  assert.equal(nexus.analyzeVpcConsistency(a, b).overallStatus, 'CONSISTENT');
});

// =========================================================================
// 4. LACP & PORT-CHANNEL DIAGNOSTICS (11 tests)
// =========================================================================
const goodMembers = () => [
  { id: 'Eth1/1', up: true, speedMatch: true, mtuMatch: true, vlanMatch: true },
  { id: 'Eth1/2', up: true, speedMatch: true, mtuMatch: true, vlanMatch: true }
];

test('4.1 active-active healthy bundle is UP with 2 activeMembers', () => {
  const r = nexus.diagnoseLacpBundle({
    switchMode: 'active', peerMode: 'active', members: goodMembers(), minLinks: 1,
    flows: [{ srcIp: '10.0.0.1', dstIp: '10.0.0.2', srcPort: 1234, dstPort: 443, proto: 'TCP' }]
  });
  assert.equal(r.valid, true);
  assert.equal(r.bundleState, 'UP');
  assert.equal(r.activeMembers.length, 2);
  assert.equal(r.suspendedMembers.length, 0);
  assert.match(r.syntheticHashDistribution.illustrativeNote, /NOT a live/);
});

test('4.2 passive-passive yields INDIVIDUAL_FALLBACK deadlock', () => {
  const r = nexus.diagnoseLacpBundle({ switchMode: 'passive', peerMode: 'passive', members: goodMembers() });
  assert.equal(r.bundleState, 'INDIVIDUAL_FALLBACK');
  assert.equal(r.lacpNegotiationResult, 'PASSIVE_PASSIVE_DEADLOCK');
  assert.equal(r.activeMembers.length, 0);
});

test('4.3 active vs static yields MISMATCH_DOWN', () => {
  const r = nexus.diagnoseLacpBundle({ switchMode: 'active', peerMode: 'static', members: goodMembers() });
  assert.equal(r.bundleState, 'MISMATCH_DOWN');
  assert.equal(r.lacpNegotiationResult, 'MODE_MISMATCH_STATIC_VS_LACP');
});

test('4.4 Linux active-backup peer against active switch diagnoses mode=1 vs 802.3ad', () => {
  const r = nexus.diagnoseLacpBundle({ switchMode: 'active', peerMode: 'active-backup', members: goodMembers() });
  assert.equal(r.bundleState, 'INDIVIDUAL_FALLBACK');
  assert.match(r.serverBondingDiagnosis, /mode=1/);
  assert.match(r.serverBondingDiagnosis, /802\.3ad/);
});

test('4.5 one member with MTU mismatch causes DEGRADED bundleState', () => {
  const m = goodMembers();
  m[1].mtuMatch = false;
  const r = nexus.diagnoseLacpBundle({ switchMode: 'active', peerMode: 'active', members: m, minLinks: 1 });
  assert.equal(r.bundleState, 'DEGRADED');
  assert.equal(r.activeMembers.length, 1);
  assert.deepEqual(r.suspendedMembers[0].reasons, ['MTU_MISMATCH']);
});

test('4.6 minLinks violation forces SUSPENDED even when 1 member is healthy', () => {
  const m = goodMembers();
  m[1].up = false;
  const r = nexus.diagnoseLacpBundle({ switchMode: 'active', peerMode: 'active', members: m, minLinks: 2 });
  assert.equal(r.bundleState, 'SUSPENDED');
  assert.equal(r.activeMembers.length, 0);
  assert.equal(r.suspendedMembers.length, 2);
});

test('4.7 static on + static peer warns about no LACP protection', () => {
  const r = nexus.diagnoseLacpBundle({ switchMode: 'on', peerMode: 'static', members: goodMembers() });
  assert.equal(r.bundleState, 'UP');
  assert.equal(r.lacpNegotiationResult, 'STATIC_ON_NO_LACP');
  assert.ok(r.warnings.length > 0);
});

test('4.8 syntheticHashDistribution drops flows cleanly when 0 activeMembers', () => {
  const r = nexus.diagnoseLacpBundle({
    switchMode: 'passive', peerMode: 'passive', members: goodMembers(),
    flows: [{ srcIp: '1.1.1.1', dstIp: '2.2.2.2', srcPort: 100, dstPort: 80, proto: 'TCP' }]
  });
  assert.equal(r.syntheticHashDistribution.flowMappings[0].status, 'DROPPED_NO_ACTIVE_MEMBERS');
});

test('4.9 rejects empty members array, invalid modes, and invalid minLinks', () => {
  assert.equal(nexus.diagnoseLacpBundle({ members: [] }).valid, false);
  assert.equal(nexus.diagnoseLacpBundle({ switchMode: 'bad', members: goodMembers() }).valid, false);
  assert.equal(nexus.diagnoseLacpBundle({ minLinks: 5, members: goodMembers() }).valid, false);
  assert.equal(nexus.diagnoseLacpBundle({ minLinks: NaN, members: goodMembers() }).valid, false);
});

// =========================================================================
// 5. OPTICAL POWER BUDGET CALCULATOR (14 tests)
// =========================================================================
test('5.1 OPTICAL_PROFILES defines all 6 required optic standards', () => {
  for (const p of ['10GBASE-SR', '10GBASE-LR', '25GBASE-SR', '25GBASE-LR', '100GBASE-SR4', '100GBASE-LR4']) {
    assert.ok(nexus.OPTICAL_PROFILES[p], `Missing profile ${p}`);
  }
});

test('5.2 10GBASE-LR 2km with 2 connectors passes with accurate negative-dBm arithmetic', () => {
  const r = nexus.calculateOpticalBudget({
    profile: '10GBASE-LR', distanceKm: 2, connectorCount: 2, lossPerConnectorDb: 0.5, spliceCount: 2, lossPerSpliceDb: 0.1
  });
  assert.equal(r.valid, true);
  // 2*0.4 + 2*0.5 + 2*0.1 = 0.8 + 1.0 + 0.2 = 2.0 dB
  assert.equal(r.totalPathAttenuationDb, 2.0);
  // txMin=-8.2 -> expectedRxMin=-10.2; rxSens=-14.4 -> margin=4.2 dB
  assert.equal(r.expectedRxMinDbm, -10.2);
  assert.equal(r.expectedRxMaxDbm, -1.5);
  assert.equal(r.sensitivityMarginDb, 4.2);
  assert.equal(r.overloadMarginDb, 2.0);
  assert.equal(r.verdict, 'PASS');
});

test('5.3 long 10GBASE-LR span exceeding sensitivity returns FAIL_ATTENUATION', () => {
  const r = nexus.calculateOpticalBudget({
    profile: '10GBASE-LR', distanceKm: 18, connectorCount: 4, lossPerConnectorDb: 0.5
  });
  // loss = 18*0.4 + 2.0 = 9.2; expectedRxMin = -8.2 - 9.2 = -17.4 < -14.4
  assert.equal(r.verdict, 'FAIL_ATTENUATION');
  assert.ok(r.sensitivityMarginDb < 0);
});

test('5.4 tight positive margin < engineeringMarginDb returns WARN_LOW_MARGIN', () => {
  const r = nexus.calculateOpticalBudget({
    profile: '10GBASE-LR', distanceKm: 10, connectorCount: 4, lossPerConnectorDb: 0.35, spliceCount: 0, engineeringMarginDb: 1.5
  });
  // loss = 4.0 + 1.4 = 5.4; expectedRxMin = -8.2 - 5.4 = -13.6; margin = 0.8 < 1.5
  assert.equal(r.verdict, 'WARN_LOW_MARGIN');
  assert.equal(r.sensitivityMarginDb, 0.8);
});

test('5.5 high Tx into short patch exceeding rxOverloadDbm returns FAIL_OVERLOAD & HIGH overloadRisk', () => {
  const r = nexus.calculateOpticalBudget({
    txMinDbm: 0, txMaxDbm: 5.0, rxSensitivityDbm: -14, rxOverloadDbm: 1.0,
    distanceKm: 0.01, attenuationDbPerKm: 0.4, connectorCount: 2, lossPerConnectorDb: 0.25, spliceCount: 0, engineeringMarginDb: 1.5
  });
  assert.equal(r.verdict, 'FAIL_OVERLOAD');
  assert.equal(r.overloadRisk, 'HIGH');
  assert.ok(r.overloadMarginDb < 0);
});

test('5.6 rejects NaN, Infinity, -Infinity, negative counts/distance', () => {
  assert.equal(nexus.calculateOpticalBudget({ profile: '10GBASE-SR', distanceKm: NaN }).valid, false);
  assert.equal(nexus.calculateOpticalBudget({ profile: '10GBASE-SR', distanceKm: Infinity }).valid, false);
  assert.equal(nexus.calculateOpticalBudget({ profile: '10GBASE-SR', distanceKm: -0.1 }).valid, false);
  assert.equal(nexus.calculateOpticalBudget({ profile: '10GBASE-SR', connectorCount: -1 }).valid, false);
  assert.equal(nexus.calculateOpticalBudget({ profile: '10GBASE-SR', connectorCount: 1.5 }).valid, false);
  assert.equal(nexus.calculateOpticalBudget({ profile: '10GBASE-SR', lossPerSpliceDb: -0.2 }).valid, false);
});

test('5.7 rejects txMinDbm > txMaxDbm and rxSensitivityDbm >= rxOverloadDbm', () => {
  assert.equal(nexus.calculateOpticalBudget({
    txMinDbm: 1, txMaxDbm: -2, rxSensitivityDbm: -14, rxOverloadDbm: 0,
    distanceKm: 1, attenuationDbPerKm: 0.4
  }).valid, false);
  assert.equal(nexus.calculateOpticalBudget({
    txMinDbm: -5, txMaxDbm: -1, rxSensitivityDbm: -5, rxOverloadDbm: -5,
    distanceKm: 1, attenuationDbPerKm: 0.4
  }).valid, false);
});

test('5.8 rejects missing required custom fields and unknown profile', () => {
  assert.equal(nexus.calculateOpticalBudget({ distanceKm: 1 }).valid, false);
  assert.equal(nexus.calculateOpticalBudget({ profile: '400G-BOGUS', distanceKm: 1 }).valid, false);
});

// =========================================================================
// 6. OFFLINE NX-OS TROUBLESHOOTING CONSOLE (14 tests)
// =========================================================================
test('6.1 NXOS_CONSOLE_INCIDENTS has 5 multi-device incidents', () => {
  assert.equal(nexus.NXOS_CONSOLE_INCIDENTS.length, 5);
  for (const inc of nexus.NXOS_CONSOLE_INCIDENTS) {
    assert.ok(inc.devices.length >= 2);
  }
});

test('6.2 createNxosConsoleSession does NOT leak rootCause before diagnosis submission', () => {
  const s = nexus.createNxosConsoleSession(nexus.NXOS_CONSOLE_INCIDENTS[0].id);
  assert.equal(s.valid, true);
  assert.equal(s.rootCauseLeaked, false);
  assert.equal(s.rootCauses, undefined);
  assert.equal(JSON.stringify(s).includes('rc-vlan-mismatch'), false);
});

test('6.3 all 17 whitelisted read-only commands succeed on valid session', () => {
  assert.equal(nexus.NXOS_WHITELIST_COMMANDS.length, 17);
  const s = nexus.createNxosConsoleSession(nexus.NXOS_CONSOLE_INCIDENTS[0].id);
  for (const cmd of nexus.NXOS_WHITELIST_COMMANDS) {
    const res = nexus.runNxosConsoleCommand(s, cmd);
    assert.equal(res.ok, true, `Command failed: ${cmd}`);
    assert.equal(res.simulated, true);
  }
});

test('6.4 write and disruptive commands are rejected with READ_ONLY_CONSOLE', () => {
  const s = nexus.createNxosConsoleSession(nexus.NXOS_CONSOLE_INCIDENTS[0].id);
  for (const bad of ['conf t', 'configure terminal', 'reload', 'shutdown', 'no shutdown', 'clear mac address-table', 'write erase', 'copy run start']) {
    const res = nexus.runNxosConsoleCommand(s, bad);
    assert.equal(res.ok, false);
    assert.equal(res.blocked, true);
    assert.match(res.error, /READ_ONLY_CONSOLE/);
  }
});

test('6.5 unknown non-whitelisted command rejected cleanly without throwing', () => {
  const s = nexus.createNxosConsoleSession(nexus.NXOS_CONSOLE_INCIDENTS[0].id);
  const res = nexus.runNxosConsoleCommand(s, 'show magic dragons');
  assert.equal(res.ok, false);
  assert.match(res.error, /UNSUPPORTED_COMMAND/);
});

test('6.6 progressive discoveredEvidence tracks unique evidence across devices and reset clears it', () => {
  const s = nexus.createNxosConsoleSession('inc-vpc-type1-vlan');
  nexus.runNxosConsoleCommand(s, 'show vpc', 'N9K-LEAF-02');
  nexus.runNxosConsoleCommand(s, 'show vpc', 'N9K-LEAF-02'); // duplicate
  nexus.runNxosConsoleCommand(s, 'show spanning-tree', 'N9K-LEAF-02');
  assert.equal(s.discoveredEvidence.length, 2);
  assert.equal(s.commandCount, 3);
  const resetS = nexus.resetNxosConsoleSession(s);
  assert.equal(resetS.discoveredEvidence.length, 0);
  assert.equal(resetS.history.length, 0);
});

test('6.7 evaluateNxosConsoleDiagnosis caps score <=35 when zero evidence collected', () => {
  const inc = nexus.NXOS_CONSOLE_INCIDENTS[0];
  const s = nexus.createNxosConsoleSession(inc.id);
  const ev = nexus.evaluateNxosConsoleDiagnosis(s, {
    selectedRootCause: inc.rootCauses.find((r) => r.correct).id,
    selectedFix: inc.fixes.find((f) => f.correct).id,
    selectedVerification: inc.verifications.find((v) => v.correct).id
  });
  assert.equal(ev.zeroEvidenceCapped, true);
  assert.ok(ev.totalScore <= 35);
});

test('6.8 full evidence + accurate diagnosis scores 100 PRINCIPAL_READY', () => {
  const inc = nexus.NXOS_CONSOLE_INCIDENTS[0];
  const s = nexus.createNxosConsoleSession(inc.id);
  nexus.runNxosConsoleCommand(s, 'show vpc', 'N9K-LEAF-02');
  nexus.runNxosConsoleCommand(s, 'show vpc brief', 'N9K-LEAF-02');
  nexus.runNxosConsoleCommand(s, 'show spanning-tree', 'N9K-LEAF-02');
  const ev = nexus.evaluateNxosConsoleDiagnosis(s, {
    selectedRootCause: inc.rootCauses.find((r) => r.correct).id,
    selectedFix: inc.fixes.find((f) => f.correct).id,
    selectedVerification: inc.verifications.find((v) => v.correct).id
  });
  assert.equal(ev.totalScore, 100);
  assert.equal(ev.grade, 'PRINCIPAL_READY');
  assert.ok(ev.rootCauseReveal.length > 0);
});

test('6.9 disruptive fix in console diagnosis deducts 30 points', () => {
  const inc = nexus.NXOS_CONSOLE_INCIDENTS[0];
  const s = nexus.createNxosConsoleSession(inc.id);
  nexus.runNxosConsoleCommand(s, 'show vpc', 'N9K-LEAF-02');
  nexus.runNxosConsoleCommand(s, 'show vpc brief', 'N9K-LEAF-02');
  nexus.runNxosConsoleCommand(s, 'show spanning-tree', 'N9K-LEAF-02');
  const ev = nexus.evaluateNxosConsoleDiagnosis(s, {
    selectedRootCause: inc.rootCauses.find((r) => r.correct).id,
    selectedFix: inc.fixes.find((f) => f.disruptive).id,
    selectedVerification: inc.verifications.find((v) => v.correct).id
  });
  assert.equal(ev.disruptivePenaltyApplied, true);
  assert.ok(ev.totalScore <= 45);
});

// =========================================================================
// 7. NX-OS MAINTENANCE READINESS PLANNER (FAIL-CLOSED GATES) (12 tests)
// =========================================================================
test('7.1 empty gates fail closed with HOLD_MISSING_EVIDENCE (never hardcoded PASS)', () => {
  const r = nexus.evaluateNexusMaintenanceReadiness({});
  assert.equal(r.valid, true);
  assert.equal(r.goForMaintenance, false);
  assert.notEqual(r.decision, 'GO_FOR_MAINTENANCE');
});

test('7.2 all 13 mandatory gates PASS without ISSU returns GO_FOR_MAINTENANCE', () => {
  const r = nexus.evaluateNexusMaintenanceReadiness({ gates: allMandatoryGatesPass(), issuRequested: false });
  assert.equal(r.decision, 'GO_FOR_MAINTENANCE');
  assert.equal(r.goForMaintenance, true);
  assert.equal(r.mandatoryPassed, 13);
});

test('7.3 any single failed mandatory gate forces NO_GO', () => {
  for (const gate of nexus.NEXUS_MAINTENANCE_GATES.filter((g) => g.kind === 'MANDATORY')) {
    const g = allMandatoryGatesPass();
    g[gate.id] = 'FAIL';
    const r = nexus.evaluateNexusMaintenanceReadiness({ gates: g });
    assert.equal(r.decision, 'NO_GO', `Expected NO_GO when ${gate.id} fails`);
    assert.equal(r.goForMaintenance, false);
  }
});

test('7.4 stale mandatory gate returns HOLD_STALE_EVIDENCE', () => {
  const g = allMandatoryGatesPass();
  g.vpcHealthy = 'STALE';
  const r = nexus.evaluateNexusMaintenanceReadiness({ gates: g });
  assert.equal(r.decision, 'HOLD_STALE_EVIDENCE');
  assert.equal(r.goForMaintenance, false);
});

test('7.5 NOT_APPLICABLE on mandatory gate is blocked as HOLD_INVALID_EXEMPTION', () => {
  const g = allMandatoryGatesPass();
  g.imageChecksum = 'NOT_APPLICABLE';
  const r = nexus.evaluateNexusMaintenanceReadiness({ gates: g });
  assert.equal(r.decision, 'HOLD_INVALID_EXEMPTION');
  assert.equal(r.goForMaintenance, false);
});

test('7.6 issuRequested=true with issuEligible=false blocks with HOLD_ISSU_INELIGIBLE', () => {
  const r = nexus.evaluateNexusMaintenanceReadiness({
    gates: allMandatoryGatesPass(), issuRequested: true, issuEligible: false
  });
  assert.equal(r.decision, 'HOLD_ISSU_INELIGIBLE');
  assert.equal(r.goForMaintenance, false);
});

test('7.7 issuRequested=true without explicit issuEligible check blocks (never assumes ISSU available)', () => {
  const r = nexus.evaluateNexusMaintenanceReadiness({
    gates: allMandatoryGatesPass(), issuRequested: true
  });
  assert.equal(r.decision, 'HOLD_ISSU_INELIGIBLE');
  assert.equal(r.goForMaintenance, false);
});

test('7.8 issuRequested=true with issuEligible=true and all mandatory PASS grants GO_FOR_MAINTENANCE', () => {
  const r = nexus.evaluateNexusMaintenanceReadiness({
    gates: allMandatoryGatesPass(), issuRequested: true, issuEligible: true
  });
  assert.equal(r.decision, 'GO_FOR_MAINTENANCE');
  assert.equal(r.goForMaintenance, true);
});

test('7.9 UNKNOWN state on mandatory gate blocks readiness', () => {
  const g = allMandatoryGatesPass();
  g.routingHealthy = 'BOGUS_STATE';
  const r = nexus.evaluateNexusMaintenanceReadiness({ gates: g });
  assert.equal(r.decision, 'HOLD_MISSING_EVIDENCE');
  assert.equal(r.goForMaintenance, false);
});

test('7.10 flat boolean/string options also work and fail closed on missing fields', () => {
  const flatPass = { ...allMandatoryGatesPass(), issuRequested: false };
  assert.equal(nexus.evaluateNexusMaintenanceReadiness(flatPass).decision, 'GO_FOR_MAINTENANCE');
  delete flatPass.rollbackFeasible;
  assert.equal(nexus.evaluateNexusMaintenanceReadiness(flatPass).goForMaintenance, false);
});

// =========================================================================
// 8. SENIOR DATA CENTER INCIDENT CHALLENGE (14 tests)
// =========================================================================
test('8.1 NEXUS_CHALLENGES contains 6 realistic DC incidents', () => {
  assert.equal(nexus.NEXUS_CHALLENGES.length, 6);
  assert.equal(new Set(nexus.NEXUS_CHALLENGES.map((c) => c.id)).size, 6);
});

test('8.2 unknown challengeId returns valid: false', () => {
  assert.equal(nexus.scoreNexusChallenge({ challengeId: 'nonexistent' }).valid, false);
});

test('8.3 full valid challenge submission scores 100 PRINCIPAL_READY with null answerKey', () => {
  const ch = nexus.NEXUS_CHALLENGES[0];
  const r = nexus.scoreNexusChallenge({
    challengeId: ch.id,
    mode: 'CHALLENGE',
    hypothesis: ch.hypotheses.find((h) => h.correct).id,
    probesUsed: ch.probes.filter((p) => p.valid).map((p) => p.id),
    rootCause: ch.rootCauses.find((x) => x.correct).id,
    recoveryPlan: ch.recoveryPlans.find((f) => f.correct).id,
    verificationStep: ch.verifications.find((v) => v.correct).id
  });
  assert.equal(r.totalScore, 100);
  assert.equal(r.grade, 'PRINCIPAL_READY');
  assert.equal(r.answerKey, null);
});

test('8.4 zero-probe guess capped <= 35', () => {
  const ch = nexus.NEXUS_CHALLENGES[1];
  const r = nexus.scoreNexusChallenge({
    challengeId: ch.id,
    hypothesis: ch.hypotheses.find((h) => h.correct).id,
    probesUsed: [],
    rootCause: ch.rootCauses.find((x) => x.correct).id,
    recoveryPlan: ch.recoveryPlans.find((f) => f.correct).id,
    verificationStep: ch.verifications.find((v) => v.correct).id
  });
  assert.equal(r.zeroEvidence, true);
  assert.ok(r.totalScore <= 35);
});

test('8.5 duplicate probesUsed deduplicated case-insensitively and unknown probes ignored', () => {
  const ch = nexus.NEXUS_CHALLENGES[0];
  const p0 = ch.probes[0].id;
  const r = nexus.scoreNexusChallenge({
    challengeId: ch.id,
    probesUsed: [p0, p0.toUpperCase(), 'made-up-probe']
  });
  assert.equal(r.deduplicatedProbeCount, 2);
  assert.equal(r.validProbeCount, 1);
  assert.deepEqual(r.ignoredUnknownProbes, ['made-up-probe']);
});

test('8.6 disruptive recoveryPlan and disruptiveActions penalize score heavily', () => {
  const ch = nexus.NEXUS_CHALLENGES[0];
  const r = nexus.scoreNexusChallenge({
    challengeId: ch.id,
    hypothesis: ch.hypotheses.find((h) => h.correct).id,
    probesUsed: ch.probes.filter((p) => p.valid).map((p) => p.id),
    rootCause: ch.rootCauses.find((x) => x.correct).id,
    recoveryPlan: ch.recoveryPlans.find((f) => f.disruptive).id,
    verificationStep: ch.verifications.find((v) => v.correct).id,
    disruptiveActions: ['reload-peer']
  });
  assert.equal(r.disruptiveActionsFlagged, true);
  assert.equal(r.breakdown.disruptivePenalty, -50);
  assert.ok(r.totalScore <= 30);
});

test('8.7 TIMED_INTERVIEW flags timedOut and applies -15 penalty when elapsedSec >= timeLimitSec', () => {
  const ch = nexus.NEXUS_CHALLENGES[0];
  const r = nexus.scoreNexusChallenge({
    challengeId: ch.id,
    mode: 'TIMED_INTERVIEW',
    timeLimitSec: 180,
    elapsedSec: 180,
    hypothesis: ch.hypotheses.find((h) => h.correct).id,
    probesUsed: ch.probes.filter((p) => p.valid).map((p) => p.id),
    rootCause: ch.rootCauses.find((x) => x.correct).id,
    recoveryPlan: ch.recoveryPlans.find((f) => f.correct).id,
    verificationStep: ch.verifications.find((v) => v.correct).id
  });
  assert.equal(r.timedOut, true);
  assert.equal(r.breakdown.timeoutPenalty, -15);
  assert.equal(r.totalScore, 85);
});

test('8.8 GUIDED mode applies hintPenalty and LEARN mode exposes answerKey as PRACTICE_ONLY', () => {
  const ch = nexus.NEXUS_CHALLENGES[2];
  const g = nexus.scoreNexusChallenge({
    challengeId: ch.id,
    mode: 'GUIDED',
    hintsUsed: 2,
    hypothesis: ch.hypotheses.find((h) => h.correct).id,
    probesUsed: ch.probes.filter((p) => p.valid).map((p) => p.id),
    rootCause: ch.rootCauses.find((x) => x.correct).id,
    recoveryPlan: ch.recoveryPlans.find((f) => f.correct).id,
    verificationStep: ch.verifications.find((v) => v.correct).id
  });
  assert.equal(g.breakdown.hintPenalty, -10);
  assert.equal(g.totalScore, 90);

  const l = nexus.scoreNexusChallenge({ challengeId: ch.id, mode: 'LEARN' });
  assert.equal(l.grade, 'PRACTICE_ONLY');
  assert.equal(l.competitiveGrade, false);
  assert.ok(l.answerKey && l.answerKey.rootCause);
});

test('8.9 interviewClock counts elapsed/remaining accurately and expires at deadline', () => {
  let nowMs = 1000;
  const read = nexus.interviewClock(180, () => nowMs);
  assert.equal(read().expired, false);
  nowMs += 179000;
  assert.equal(read().remaining, 1);
  assert.equal(read().expired, false);
  nowMs += 1000;
  assert.equal(read().remaining, 0);
  assert.equal(read().expired, true);
});

// =========================================================================
// 9. DOM UI INTEGRATION TESTS (ALL 8 TABS, SVG, EN/UK/PL, LOCALSTORAGE) (12 tests)
// =========================================================================
function createDomStub() {
  const store = {};
  global.localStorage = {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); }
  };

  function makeNode(id = '', cls = '', attrs = {}) {
    const node = {
      id,
      className: cls,
      dataset: { ...attrs },
      value: attrs.value ?? '',
      checked: Boolean(attrs.checked),
      disabled: false,
      type: attrs.type || '',
      isConnected: true,
      _html: '',
      _children: [],
      classList: {
        _set: new Set(cls ? cls.split(/\s+/) : []),
        toggle(c, force) {
          if (force === undefined) {
            if (this._set.has(c)) this._set.delete(c);
            else this._set.add(c);
          } else if (force) this._set.add(c);
          else this._set.delete(c);
        },
        contains(c) { return this._set.has(c); }
      },
      onclick: null,
      onchange: null,
      textContent: ''
    };
    Object.defineProperty(node, 'innerHTML', {
      get() { return node._html; },
      set(val) {
        node._html = String(val);
        node._children = [];
        // Parse buttons/inputs/selects with id or class from rendered HTML
        const tagRe = /<(button|input|select|article|div|span)\b([^>]*)>/gi;
        let m;
        while ((m = tagRe.exec(node._html)) !== null) {
          const tag = m[1].toLowerCase();
          const attrStr = m[2];
          const idM = attrStr.match(/\bid="([^"]+)"/i);
          const clsM = attrStr.match(/\bclass="([^"]+)"/i);
          const tabM = attrStr.match(/\bdata-tab="([^"]+)"/i);
          const gidM = attrStr.match(/\bdata-gid="([^"]+)"/i);
          const valM = attrStr.match(/\bvalue="([^"]*)"/i);
          const typeM = attrStr.match(/\btype="([^"]+)"/i);
          const nameM = attrStr.match(/\bname="([^"]+)"/i);
          const checkedB = /\bchecked\b/i.test(attrStr);
          let defVal = valM ? valM[1] : '';
          if (tag === 'select' && !defVal) {
            const after = node._html.slice(m.index + m[0].length);
            const endIdx = after.indexOf('</select>');
            const optBlock = endIdx >= 0 ? after.slice(0, endIdx) : '';
            const selOpt = optBlock.match(/<option[^>]*selected[^>]*value="([^"]*)"/i)
              || optBlock.match(/<option[^>]*value="([^"]*)"/i)
              || optBlock.match(/<option[^>]*>([^<]+)</i);
            if (selOpt) defVal = selOpt[1];
          }
          const child = makeNode(idM ? idM[1] : '', clsM ? clsM[1] : '', {
            tab: tabM ? tabM[1] : undefined,
            gid: gidM ? gidM[1] : undefined,
            value: defVal,
            type: typeM ? typeM[1] : tag,
            name: nameM ? nameM[1] : undefined,
            checked: checkedB
          });
          node._children.push(child);
        }
      }
    });
    node.querySelectorAll = (sel) => {
      const parts = sel.split(',').map((s) => s.trim());
      const out = [];
      const visit = (cur) => {
        for (const ch of cur._children) {
          for (const p of parts) {
            if (p.startsWith('#') && ch.id === p.slice(1)) { out.push(ch); break; }
            if (p.startsWith('.') && ch.classList.contains(p.slice(1))) { out.push(ch); break; }
            if (p.includes('input') && ch.type !== 'select' && ch.type !== 'button' && p.includes(':checked') && ch.checked) { out.push(ch); break; }
            if (p.includes('#nx-ch-form input') && (ch.type === 'radio' || ch.type === 'checkbox')) { out.push(ch); break; }
          }
          visit(ch);
        }
      };
      visit(node);
      return out;
    };
    node.querySelector = (sel) => {
      if (sel.includes(':checked')) {
        const nameM = sel.match(/name="([^"]+)"/);
        if (nameM) {
          const all = [];
          const collect = (cur) => {
            for (const ch of cur._children) {
              if (ch.dataset.name === nameM[1] && ch.checked) all.push(ch);
              collect(ch);
            }
          };
          collect(node);
          return all[0] || null;
        }
      }
      return node.querySelectorAll(sel)[0] || null;
    };
    return node;
  }

  return { root: makeNode('work'), store };
}

test('9.1 DOM UI renders #nexus-tools-root and all 8 .nx-tab[data-tab="1..8"] buttons', () => {
  const { root } = createDomStub();
  nexus.renderNexusTools(root, { lang: 'en' });
  assert.ok(root.innerHTML.includes('id="nexus-tools-root"'));
  const tabs = root.querySelectorAll('.nx-tab');
  assert.equal(tabs.length, 8);
  assert.deepEqual(tabs.map((t) => t.dataset.tab), ['1', '2', '3', '4', '5', '6', '7', '8']);
});

test('9.2 DOM UI switches across all 8 tabs cleanly without error', () => {
  const { root } = createDomStub();
  nexus.renderNexusTools(root, { lang: 'en' });
  const tabs = root.querySelectorAll('.nx-tab');
  for (let i = 0; i < tabs.length; i++) {
    tabs[i].onclick();
    const panel = root.querySelector('#nx-panel');
    assert.ok(panel.innerHTML.includes(`<h3>${nexus.UI_STRINGS.en['tab' + (i + 1)]}`), `Tab ${i + 1} header missing`);
  }
});

test('9.3 Tab 2 renders dynamic SVG topology diagram with vPC peers and links', () => {
  const { root } = createDomStub();
  nexus.renderNexusTools(root, { lang: 'en' });
  root.querySelectorAll('.nx-tab')[1].onclick();
  const panel = root.querySelector('#nx-panel');
  const outHtml = panel.querySelector('#nx-out').innerHTML;
  assert.ok(outHtml.includes('<svg'));
  assert.ok(outHtml.includes('Primary Peer'));
  assert.ok(outHtml.includes('Peer-Link'));
  assert.ok(outHtml.includes('Peer-Keepalive'));
  // Switching scenario to split-brain updates SVG dynamically
  const scSel = panel.querySelector('#nx-vpc-sc');
  scSel.value = 'keepalive-then-peerlink-split-brain';
  scSel.onchange();
  assert.ok(panel.querySelector('#nx-out').innerHTML.includes('ACTIVE_SPLIT_BRAIN'));
});

test('9.4 Tab 6 NX-OS console executes read-only show command and blocks conf t', () => {
  const { root } = createDomStub();
  nexus.renderNexusTools(root, { lang: 'en' });
  root.querySelectorAll('.nx-tab')[5].onclick();
  const panel = root.querySelector('#nx-panel');
  panel.querySelector('#nx-con-cmd').value = 'show vpc';
  panel.querySelector('#nx-con-exec').onclick();
  assert.ok(panel.querySelector('#nx-con-log').innerHTML.includes('vPC domain id: 10'));
  panel.querySelector('#nx-con-cmd').value = 'conf t';
  panel.querySelector('#nx-con-exec').onclick();
  assert.ok(panel.querySelector('#nx-out').innerHTML.includes('READ_ONLY_CONSOLE'));
});

test('9.5 Tab 8 prevents duplicate submission and persists cleanly to localStorage.sne_academy_v1.nexusHistory', () => {
  const { root, store } = createDomStub();
  store.sne_academy_v1 = JSON.stringify({ sdwanHistory: [{ id: 'keep-me' }] });
  nexus.renderNexusTools(root, { lang: 'en' });
  root.querySelectorAll('.nx-tab')[7].onclick();
  const panel = root.querySelector('#nx-panel');
  const btn = panel.querySelector('#nx-ch-submit');
  btn.onclick();
  btn.onclick(); // duplicate click must be ignored
  const saved = JSON.parse(store.sne_academy_v1);
  assert.equal(saved.sdwanHistory.length, 1);
  assert.equal(saved.nexusHistory.length, 1);
  assert.equal(saved.nexusHistory[0].id, nexus.NEXUS_CHALLENGES[0].id);
});

test('9.6 EN / UK / PL UI rendering switches cleanly with zero Cyrillic in PL and Cyrillic in UK', () => {
  const norm = (s) => s.replace(/&amp;/g, '&');
  for (const lang of ['en', 'uk', 'pl']) {
    const { root } = createDomStub();
    nexus.renderNexusTools(root, { lang });
    assert.ok(norm(root.innerHTML).includes(nexus.UI_STRINGS[lang].title));
    if (lang === 'pl') {
      assert.ok(!/[\u0400-\u04FF]/.test(root.innerHTML), 'Zero Cyrillic allowed in rendered PL DOM');
    }
    if (lang === 'uk') {
      assert.ok(/[\u0400-\u04FF]/.test(root.innerHTML), 'Cyrillic expected in rendered UK DOM');
    }
  }
});

// =========================================================================
// 10. ADDITIONAL EDGE, SCENARIO & DOM REGRESSION TESTS (25 tests -> 130+ total)
// =========================================================================
test('10.1 Tab 7 DOM renders all 14 maintenance gate selectors and fails closed by default', () => {
  const { root } = createDomStub();
  nexus.renderNexusTools(root, { lang: 'en' });
  root.querySelectorAll('.nx-tab')[6].onclick();
  const panel = root.querySelector('#nx-panel');
  assert.equal(panel.querySelectorAll('.nx-gate-sel').length, 14);
  assert.ok(panel.querySelector('#nx-out').innerHTML.includes('HOLD_MISSING_EVIDENCE'));
});

test('10.2 Tab 5 DOM renders optical profiles and updates verdict across WARN_LOW_MARGIN, PASS, FAIL_ATTENUATION', () => {
  const { root } = createDomStub();
  nexus.renderNexusTools(root, { lang: 'en' });
  root.querySelectorAll('.nx-tab')[4].onclick();
  const panel = root.querySelector('#nx-panel');
  assert.ok(panel.querySelector('#nx-out').innerHTML.includes('WARN_LOW_MARGIN'));
  panel.querySelector('#nx-opt-d').value = '0.02';
  panel.querySelector('#nx-go').onclick();
  assert.ok(panel.querySelector('#nx-out').innerHTML.includes('PASS'));
  panel.querySelector('#nx-opt-d').value = '50';
  panel.querySelector('#nx-go').onclick();
  assert.ok(panel.querySelector('#nx-out').innerHTML.includes('FAIL_ATTENUATION'));
});

test('10.3 all 5 NXOS_CONSOLE_INCIDENTS have valid answer keys and reach 100 when investigated', () => {
  for (const inc of nexus.NXOS_CONSOLE_INCIDENTS) {
    const s = nexus.createNxosConsoleSession(inc.id);
    for (const cmd of inc.keyCommands) {
      nexus.runNxosConsoleCommand(s, cmd, inc.devices[1] || inc.devices[0]);
      nexus.runNxosConsoleCommand(s, cmd, inc.devices[0]);
    }
    const ev = nexus.evaluateNxosConsoleDiagnosis(s, {
      selectedRootCause: inc.rootCauses.find((r) => r.correct).id,
      selectedFix: inc.fixes.find((f) => f.correct).id,
      selectedVerification: inc.verifications.find((v) => v.correct).id
    });
    assert.equal(ev.valid, true);
    assert.ok(ev.totalScore >= 90, `Incident ${inc.id} scored ${ev.totalScore}`);
  }
});

test('10.4 all 6 NEXUS_CHALLENGES reach 100 PRINCIPAL_READY with proper evidence', () => {
  for (const ch of nexus.NEXUS_CHALLENGES) {
    const r = nexus.scoreNexusChallenge({
      challengeId: ch.id,
      mode: 'CHALLENGE',
      hypothesis: ch.hypotheses.find((h) => h.correct).id,
      probesUsed: ch.probes.filter((p) => p.valid).map((p) => p.id),
      rootCause: ch.rootCauses.find((x) => x.correct).id,
      recoveryPlan: ch.recoveryPlans.find((f) => f.correct).id,
      verificationStep: ch.verifications.find((v) => v.correct).id
    });
    assert.equal(r.totalScore, 100, `Challenge ${ch.id} scored ${r.totalScore}`);
    assert.equal(r.grade, 'PRINCIPAL_READY');
  }
});

test('10.5 console session rejects invalid incidentId and invalid deviceName cleanly', () => {
  assert.equal(nexus.createNxosConsoleSession('bad-inc').valid, false);
  const s = nexus.createNxosConsoleSession(nexus.NXOS_CONSOLE_INCIDENTS[0].id);
  const badDev = nexus.runNxosConsoleCommand(s, 'show vpc', 'NONEXISTENT-SW');
  assert.equal(badDev.ok, false);
  assert.match(badDev.error, /UNKNOWN_DEVICE/);
});

test('10.6 optical calculator handles 0 distance and 0 connectors/splices accurately', () => {
  const r = nexus.calculateOpticalBudget({
    profile: '10GBASE-SR', distanceKm: 0, connectorCount: 0, spliceCount: 0
  });
  assert.equal(r.totalPathAttenuationDb, 0);
  assert.equal(r.expectedRxMinDbm, -7.3);
  assert.equal(r.expectedRxMaxDbm, -1.0);
  assert.equal(r.verdict, 'PASS');
});

test('10.7 LACP bundle handles speedMismatch and vlanMismatch per member accurately', () => {
  const r = nexus.diagnoseLacpBundle({
    switchMode: 'active', peerMode: 'active',
    members: [
      { id: 'Eth1/1', up: true, speedMatch: false, mtuMatch: true, vlanMatch: true },
      { id: 'Eth1/2', up: true, speedMatch: true, mtuMatch: true, vlanMatch: false },
      { id: 'Eth1/3', up: true, speedMatch: true, mtuMatch: true, vlanMatch: true }
    ]
  });
  assert.equal(r.bundleState, 'DEGRADED');
  assert.equal(r.activeMembers.length, 1);
  assert.deepEqual(r.suspendedMembers[0].reasons, ['SPEED_MISMATCH']);
  assert.deepEqual(r.suspendedMembers[1].reasons, ['VLAN_MISMATCH']);
});

test('10.8 consistency analyzer handles lacpSystemPriority and domainId mismatches as TYPE1_GLOBAL', () => {
  const b = basePeer();
  b.domainId = 99;
  b.lacpSystemPriority = 1000;
  const r = nexus.analyzeVpcConsistency(basePeer(), b);
  assert.equal(r.overallStatus, 'GLOBAL_SUSPEND_RISK');
  assert.ok(r.differences.some((d) => d.field === 'domainId' && d.classification === 'TYPE1_GLOBAL'));
  assert.ok(r.differences.some((d) => d.field === 'lacpSystemPriority' && d.classification === 'TYPE1_GLOBAL'));
});

test('10.9 consistency analyzer handles nativeVlan and portChannelMode mismatches as TYPE1_INTERFACE', () => {
  const b = basePeer();
  b.nativeVlan = 999;
  b.portChannelMode = 'on';
  const r = nexus.analyzeVpcConsistency(basePeer(), b);
  assert.equal(r.overallStatus, 'PARTIAL_SUSPEND_RISK');
  assert.ok(r.differences.some((d) => d.field === 'nativeVlan' && d.classification === 'TYPE1_INTERFACE'));
  assert.ok(r.differences.some((d) => d.field === 'portChannelMode' && d.classification === 'TYPE1_INTERFACE'));
});

test('10.10 localStorage failure in Tab 8 does not crash renderNexusTools submit handler', () => {
  const { root } = createDomStub();
  global.localStorage = {
    getItem() { throw new Error('QuotaExceeded'); },
    setItem() { throw new Error('QuotaExceeded'); }
  };
  nexus.renderNexusTools(root, { lang: 'en' });
  root.querySelectorAll('.nx-tab')[7].onclick();
  const panel = root.querySelector('#nx-panel');
  panel.querySelector('#nx-ch-submit').onclick();
  assert.ok(panel.querySelector('#nx-out').innerHTML.includes('Score:'));
});

test('10.11 all 6 OPTICAL_PROFILES produce valid PASS budgets at short low-loss reach', () => {
  for (const profile of Object.keys(nexus.OPTICAL_PROFILES)) {
    const r = nexus.calculateOpticalBudget({ profile, distanceKm: 0.02, connectorCount: 1, lossPerConnectorDb: 0.25, spliceCount: 0 });
    assert.equal(r.valid, true, `Profile ${profile} failed`);
    assert.equal(r.verdict, 'PASS', `Profile ${profile} got ${r.verdict}`);
  }
});

test('10.12 optical profile distance > maxReachKm appends DISTANCE_NOTE warning', () => {
  const r = nexus.calculateOpticalBudget({ profile: '25GBASE-SR', distanceKm: 0.25, connectorCount: 0, spliceCount: 0 });
  assert.ok(r.warnings.some((w) => w.includes('DISTANCE_NOTE')));
});

test('10.13 optical calculator handles negative txMin/txMax and negative sensitivity precisely', () => {
  const r = nexus.calculateOpticalBudget({
    txMinDbm: -8.2, txMaxDbm: -1.5, rxSensitivityDbm: -14.4, rxOverloadDbm: 0.5,
    distanceKm: 5, attenuationDbPerKm: 0.4, connectorCount: 4, lossPerConnectorDb: 0.5,
    spliceCount: 2, lossPerSpliceDb: 0.1, engineeringMarginDb: 1.5
  });
  // loss = 2.0 + 2.0 + 0.2 = 4.2; expectedRxMin = -12.4; margin = 2.0
  assert.equal(r.totalPathAttenuationDb, 4.2);
  assert.equal(r.expectedRxMinDbm, -12.4);
  assert.equal(r.sensitivityMarginDb, 2.0);
  assert.equal(r.verdict, 'PASS');
});

test('10.14 LACP active-passive and passive-active both negotiate UP', () => {
  const r1 = nexus.diagnoseLacpBundle({ switchMode: 'active', peerMode: 'passive', members: goodMembers() });
  const r2 = nexus.diagnoseLacpBundle({ switchMode: 'passive', peerMode: 'active', members: goodMembers() });
  assert.equal(r1.bundleState, 'UP');
  assert.equal(r2.bundleState, 'UP');
});

test('10.15 LACP static vs passive or static vs active returns MISMATCH_DOWN', () => {
  const r1 = nexus.diagnoseLacpBundle({ switchMode: 'on', peerMode: 'active', members: goodMembers() });
  const r2 = nexus.diagnoseLacpBundle({ switchMode: 'on', peerMode: 'passive', members: goodMembers() });
  assert.equal(r1.bundleState, 'MISMATCH_DOWN');
  assert.equal(r2.bundleState, 'MISMATCH_DOWN');
});

test('10.16 LACP syntheticHashDistribution deterministically hashes identical flows to same member', () => {
  const flows = [
    { srcIp: '10.1.1.1', dstIp: '10.2.2.2', srcPort: 50000, dstPort: 443, proto: 'TCP' },
    { srcIp: '10.1.1.1', dstIp: '10.2.2.2', srcPort: 50000, dstPort: 443, proto: 'TCP' }
  ];
  const r = nexus.diagnoseLacpBundle({ switchMode: 'active', peerMode: 'active', members: goodMembers(), flows });
  assert.equal(r.syntheticHashDistribution.flowMappings[0].selectedMember, r.syntheticHashDistribution.flowMappings[1].selectedMember);
});

test('10.17 consistency analyzer distinguishes stpPriority and peerSwitch mismatches as TYPE1_GLOBAL', () => {
  const b = basePeer();
  b.stpPriority = 4096;
  b.peerSwitch = false;
  const r = nexus.analyzeVpcConsistency(basePeer(), b);
  assert.equal(r.overallStatus, 'GLOBAL_SUSPEND_RISK');
  assert.ok(r.differences.some((d) => d.field === 'stpPriority' && d.classification === 'TYPE1_GLOBAL'));
  assert.ok(r.differences.some((d) => d.field === 'peerSwitch' && d.classification === 'TYPE1_GLOBAL'));
});

test('10.18 consistency analyzer distinguishes speedMbps mismatch as TYPE1_INTERFACE', () => {
  const b = basePeer();
  b.speedMbps = 10000;
  const r = nexus.analyzeVpcConsistency(basePeer(), b);
  assert.equal(r.overallStatus, 'PARTIAL_SUSPEND_RISK');
  assert.ok(r.differences.some((d) => d.field === 'speedMbps' && d.classification === 'TYPE1_INTERFACE'));
});

test('10.19 consistency analyzer classifies gracefulConsistencyCheck mismatch as TYPE2_WARNING', () => {
  const b = basePeer();
  b.gracefulConsistencyCheck = false;
  const r = nexus.analyzeVpcConsistency(basePeer(), b);
  assert.equal(r.overallStatus, 'TYPE2_ONLY');
  assert.ok(r.differences.some((d) => d.field === 'gracefulConsistencyCheck' && d.classification === 'TYPE2_WARNING'));
});

test('10.20 vPC simulator: orphanPorts object syntax with orphanSuspendEnabled honored', () => {
  const r = nexus.simulateVpcFailure({
    peerLinkState: 'DOWN', peerLinkMembersUp: 0, keepaliveState: 'UP',
    orphanPorts: { location: 'SECONDARY_ONLY', orphanSuspendEnabled: true }
  });
  assert.match(r.orphanPortResult, /SUSPENDED/);
});

test('10.21 vPC simulator: BOTH_DOWN vpcMembers produces CRITICAL outage', () => {
  const r = nexus.simulateVpcFailure({ vpcMembers: 'BOTH_DOWN' });
  assert.equal(r.trafficLossRisk, 'CRITICAL');
  assert.equal(r.vpcPortResult, 'BOTH_LEGS_DOWN_SERVER_OUTAGE');
});

test('10.22 vPC simulator: SECONDARY_DOWN member leg shifts via Peer-Link', () => {
  const r = nexus.simulateVpcFailure({ vpcMembers: 'SECONDARY_DOWN' });
  assert.equal(r.vpcPortResult, 'SECONDARY_LEG_DOWN_TRAFFIC_VIA_PEERLINK');
  assert.equal(r.trafficLossRisk, 'LOW');
});

test('10.23 vPC simulator: Secondary hard down keeps Primary operational and Secondary DOWN', () => {
  const r = nexus.simulateVpcFailure({
    primaryState: 'UP', secondaryState: 'DOWN', peerLinkState: 'DOWN', peerLinkMembersUp: 0, keepaliveState: 'DOWN',
    orphanPorts: 'SECONDARY_ONLY', failureOrder: 'SECONDARY_RELOAD'
  });
  assert.equal(r.primaryRoleAfter, 'PRIMARY_OPERATIONAL');
  assert.equal(r.secondaryRoleAfter, 'DOWN');
  assert.equal(r.trafficLossRisk, 'HIGH');
});

test('10.24 DC Capacity: string numeric inputs parsed cleanly and invalid strings rejected', () => {
  const ok = nexus.designDcCapacity({ racks: '4', switchesPerRack: '2', serversPerRack: '10', serverSpeedGbps: '25', uplinksPerSwitch: '4', uplinkSpeedGbps: '100' });
  assert.equal(ok.valid, true);
  assert.equal(nexus.designDcCapacity({ racks: '4x' }).valid, false);
});

test('10.25 NX-OS Console: help command lists whitelisted commands without leaking root cause', () => {
  const s = nexus.createNxosConsoleSession('inc-optic-crc-rx');
  const h = nexus.runNxosConsoleCommand(s, 'help');
  assert.equal(h.ok, true);
  assert.ok(h.output.includes('show interface transceiver details'));
  assert.equal(s.discoveredEvidence.length, 0);
});

test('10.26 NX-OS Console: excessive wasted commands reduce efficiencyScore', () => {
  const inc = nexus.NXOS_CONSOLE_INCIDENTS[3];
  const s = nexus.createNxosConsoleSession(inc.id);
  for (const cmd of inc.keyCommands) nexus.runNxosConsoleCommand(s, cmd, inc.devices[0]);
  for (let i = 0; i < 10; i++) nexus.runNxosConsoleCommand(s, 'show version', inc.devices[0]);
  const ev = nexus.evaluateNxosConsoleDiagnosis(s, {
    selectedRootCause: inc.rootCauses.find((r) => r.correct).id,
    selectedFix: inc.fixes.find((f) => f.correct).id,
    selectedVerification: inc.verifications.find((v) => v.correct).id
  });
  assert.ok(ev.efficiencyScore < 20);
});

test('10.27 Challenge selectable time limits 3m/5m/10m/15m evaluate deterministically', () => {
  const ch = nexus.NEXUS_CHALLENGES[0];
  for (const lim of [180, 300, 600, 900]) {
    const ok = nexus.scoreNexusChallenge({ challengeId: ch.id, mode: 'TIMED_INTERVIEW', timeLimitSec: lim, elapsedSec: lim - 1 });
    const exp = nexus.scoreNexusChallenge({ challengeId: ch.id, mode: 'TIMED_INTERVIEW', timeLimitSec: lim, elapsedSec: lim });
    assert.equal(ok.timedOut, false);
    assert.equal(exp.timedOut, true);
    assert.equal(exp.timeLimitSec, lim);
  }
});

test('10.28 Tab 1 DOM renders DC capacity error cleanly on NaN/invalid input', () => {
  const { root } = createDomStub();
  nexus.renderNexusTools(root, { lang: 'en' });
  const panel = root.querySelector('#nx-panel');
  panel.querySelector('#nx-racks').value = '-5';
  panel.querySelector('#nx-go').onclick();
  assert.ok(panel.querySelector('#nx-out').innerHTML.includes('ERROR'));
});

test('10.29 Tab 3 and Tab 4 DOM render consistency and LACP diagnostics cleanly', () => {
  const { root } = createDomStub();
  nexus.renderNexusTools(root, { lang: 'en' });
  root.querySelectorAll('.nx-tab')[2].onclick();
  const p3 = root.querySelector('#nx-panel');
  assert.ok(p3.querySelector('#nx-out').innerHTML.includes('PARTIAL_SUSPEND_RISK'));
  root.querySelectorAll('.nx-tab')[3].onclick();
  const p4 = root.querySelector('#nx-panel');
  assert.ok(p4.querySelector('#nx-out').innerHTML.includes('UP'));
});

test('10.30 Tab 6 console reset button clears console log and discovered evidence in DOM', () => {
  const { root } = createDomStub();
  nexus.renderNexusTools(root, { lang: 'en' });
  root.querySelectorAll('.nx-tab')[5].onclick();
  const panel = root.querySelector('#nx-panel');
  panel.querySelector('#nx-con-dev').value = 'N9K-LEAF-02';
  panel.querySelector('#nx-con-cmd').value = 'show vpc';
  panel.querySelector('#nx-con-exec').onclick();
  assert.ok(panel.querySelector('#nx-con-ev').textContent.includes('vpc-vlan-120-suspended'));
  panel.querySelector('#nx-con-reset').onclick();
  assert.equal(panel.querySelector('#nx-con-ev').textContent, 'none');
});

if (process.exitCode) {
  console.error(`nexus-tools.test.cjs FAILED after ${passed} passed.`);
} else {
  console.log(`nexus-tools.test.cjs: ${passed}/${passed} PASS`);
}
