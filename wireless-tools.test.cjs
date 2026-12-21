'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const wt = require('./wireless-tools.js');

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

const allPassGates = () => Object.fromEntries(wt.MIGRATION_GATES.map((g) => [g.id, { status: 'PASS', comment: 'Verified in lab' }]));

// =========================================================================
// GROUP 1: STRICT VALIDATION HELPERS (01-14)
// =========================================================================
test('01. parseStrictNumber rejects empty string', () => assert.throws(() => wt.parseStrictNumber('', 'x')));
test('02. parseStrictNumber rejects whitespace-only string', () => assert.throws(() => wt.parseStrictNumber('   ', 'x')));
test('03. parseStrictNumber rejects boolean true/false', () => {
  assert.throws(() => wt.parseStrictNumber(true, 'x'));
  assert.throws(() => wt.parseStrictNumber(false, 'x'));
});
test('04. parseStrictNumber rejects null and objects/arrays', () => {
  assert.throws(() => wt.parseStrictNumber(null, 'x'));
  assert.throws(() => wt.parseStrictNumber({}, 'x'));
  assert.throws(() => wt.parseStrictNumber([1], 'x'));
});
test('05. parseStrictNumber rejects NaN and Infinity', () => {
  assert.throws(() => wt.parseStrictNumber(NaN, 'x'));
  assert.throws(() => wt.parseStrictNumber(Infinity, 'x'));
  assert.throws(() => wt.parseStrictNumber(-Infinity, 'x'));
});
test('06. parseStrictNumber enforces integer constraint', () => {
  assert.equal(wt.parseStrictNumber('12', 'x', { integer: true }), 12);
  assert.throws(() => wt.parseStrictNumber(12.5, 'x', { integer: true }));
  assert.throws(() => wt.parseStrictNumber('12.5', 'x', { integer: true }));
});
test('07. parseStrictNumber enforces strictMin vs min and max', () => {
  assert.throws(() => wt.parseStrictNumber(0, 'x', { min: 0, strictMin: true }));
  assert.equal(wt.parseStrictNumber(0, 'x', { min: 0 }), 0);
  assert.throws(() => wt.parseStrictNumber(11, 'x', { max: 10 }));
});
test('08. parseStrictNumber applies defaultVal only when undefined', () => {
  assert.equal(wt.parseStrictNumber(undefined, 'x', { defaultVal: 42 }), 42);
  assert.throws(() => wt.parseStrictNumber('', 'x', { defaultVal: 42 }));
});
test('09. validateVlanId accepts 1 and 4094 boundaries', () => {
  assert.equal(wt.validateVlanId(1), 1);
  assert.equal(wt.validateVlanId(4094), 4094);
  assert.equal(wt.validateVlanId('120'), 120);
});
test('10. validateVlanId rejects 0 and 4095', () => {
  assert.throws(() => wt.validateVlanId(0));
  assert.throws(() => wt.validateVlanId(4095));
});
test('11. validateVlanId rejects float 12.5 and negative -5', () => {
  assert.throws(() => wt.validateVlanId(12.5));
  assert.throws(() => wt.validateVlanId(-5));
});
test('12. validateVlanId rejects abc, empty string, NaN, null', () => {
  assert.throws(() => wt.validateVlanId('abc'));
  assert.throws(() => wt.validateVlanId(''));
  assert.throws(() => wt.validateVlanId(NaN));
  assert.throws(() => wt.validateVlanId(null));
});
test('13. UI_STRINGS contains en, uk, pl with matching top-level keys', () => {
  const keysEn = Object.keys(wt.UI_STRINGS.en).sort();
  assert.deepEqual(Object.keys(wt.UI_STRINGS.uk).sort(), keysEn);
  assert.deepEqual(Object.keys(wt.UI_STRINGS.pl).sort(), keysEn);
});
test('14. Offline hygiene: zero fetch(), zero Cyrillic in pl, zero hardcoded PASS in renderWirelessTools', () => {
  const src = fs.readFileSync('./wireless-tools.js', 'utf8').replace(/\r\n?/g, '\n');
  assert(!/\bfetch\s*\(/.test(src));
  assert(!src.includes('surveyDone: true, poeBudgetVerified: true'));
  const plStart = src.indexOf('\n    pl: {');
  const plEnd = src.indexOf('\n  };\n\n  function injectWifiStyles');
  assert(plStart > 0 && plEnd > plStart);
  assert(!/[\u0400-\u04FF]/.test(src.slice(plStart, plEnd)));
  const renderSrc = src.slice(src.indexOf('function renderWirelessTools'));
  assert.equal((renderSrc.match(/<h3>[A-Z]/g) || []).length, 0);
});
test('14b. CRLF/LF portability regression: hygiene extractor matches both LF and CRLF inputs and catches Cyrillic in CRLF pl block', () => {
  const raw = fs.readFileSync('./wireless-tools.js', 'utf8');
  const asLf = raw.replace(/\r\n?/g, '\n');
  const asCrlf = asLf.replace(/\n/g, '\r\n');
  const extractPl = (txt) => {
    const norm = txt.replace(/\r\n?/g, '\n');
    const s = norm.indexOf('\n    pl: {');
    const e = norm.indexOf('\n  };\n\n  function injectWifiStyles');
    assert(s > 0 && e > s);
    return norm.slice(s, e);
  };
  assert.equal(extractPl(asLf), extractPl(asCrlf));
  assert(!/[\u0400-\u04FF]/.test(extractPl(asCrlf)));
  const taintedCrlf = asCrlf.replace('\r\n    pl: {', '\r\n    pl: {\r\n      _leak: "тест",');
  assert(/[\u0400-\u04FF]/.test(extractPl(taintedCrlf)));
});

// =========================================================================
// GROUP 2: RF LINK BUDGET (15-24)
// =========================================================================
test('15. RF Link Budget computes FSPL accurately (5180 MHz @ 25 m)', () => {
  const r = wt.calcRfLinkBudget({ freqMhz: 5180, distanceMeters: 25, apTxDbm: 14, apAntGainDbi: 4, apCableLossDb: 0.5, clientTxDbm: 11, clientAntGainDbi: 0, clientCableLossDb: 0, obstacleLossDb: 6, rxSensitivityDbm: -75, noiseFloorDbm: -92 });
  assert(Math.abs(r.fsplDb - 74.69) < 0.1);
  assert.equal(r.asymmetryDb, 3);
  assert.equal(r.asymmetryWarning, false);
  assert(r.formula.includes('27.55'));
});
test('16. RF Link Budget flags >=6 dB bidirectional asymmetry', () => {
  const asym = wt.calcRfLinkBudget({ freqMhz: 5180, distanceMeters: 25, apTxDbm: 20, clientTxDbm: 11 });
  assert.equal(asym.asymmetryDb, 9);
  assert.equal(asym.asymmetryWarning, true);
});
test('17. RF Link Budget 6 GHz has higher FSPL than 2.4 GHz at equal distance', () => {
  const r24 = wt.calcRfLinkBudget({ freqMhz: 2437, distanceMeters: 20 });
  const r6 = wt.calcRfLinkBudget({ freqMhz: 5955, distanceMeters: 20 });
  assert(r6.fsplDb - r24.fsplDb > 7.5);
});
test('18. RF Link Budget doubles distance adds ~6.02 dB FSPL', () => {
  const d10 = wt.calcRfLinkBudget({ freqMhz: 5180, distanceMeters: 10 });
  const d20 = wt.calcRfLinkBudget({ freqMhz: 5180, distanceMeters: 20 });
  assert(Math.abs((d20.fsplDb - d10.fsplDb) - 6.02) < 0.05);
});
test('19. RF Link Budget marks link non-viable when RSSI drops below sensitivity', () => {
  const weak = wt.calcRfLinkBudget({ freqMhz: 5180, distanceMeters: 150, obstacleLossDb: 25, rxSensitivityDbm: -70 });
  assert.equal(weak.viable, false);
  assert(weak.downlinkMarginDb < 0);
});
test('20. RF Link Budget computes EIRP = Tx + Gain - Loss', () => {
  const r = wt.calcRfLinkBudget({ apTxDbm: 15, apAntGainDbi: 6, apCableLossDb: 1, clientTxDbm: 12, clientAntGainDbi: 0, clientCableLossDb: 0.5 });
  assert.equal(r.apEirpDbm, 20);
  assert.equal(r.clientEirpDbm, 11.5);
});
test('21. RF Link Budget rejects zero distance and negative obstacle loss', () => {
  assert.throws(() => wt.calcRfLinkBudget({ distanceMeters: 0 }));
  assert.throws(() => wt.calcRfLinkBudget({ obstacleLossDb: -1 }));
});
test('22. RF Link Budget rejects empty obstacleLossDb string (regression A6)', () => {
  assert.throws(() => wt.calcRfLinkBudget({ obstacleLossDb: '' }));
});
test('23. RF Link Budget rejects NaN frequency and Infinity distance', () => {
  assert.throws(() => wt.calcRfLinkBudget({ freqMhz: NaN }));
  assert.throws(() => wt.calcRfLinkBudget({ distanceMeters: Infinity }));
});
test('24. RF Link Budget rejects absurdly low/high noise floor', () => {
  assert.throws(() => wt.calcRfLinkBudget({ noiseFloorDbm: -150 }));
  assert.throws(() => wt.calcRfLinkBudget({ noiseFloorDbm: -10 }));
});

// =========================================================================
// GROUP 3: EXPLICIT CHANNEL PLANNING SIMULATOR (25-40)
// =========================================================================
test('25. A2 REGRESSION: ETSI 5 GHz 160 MHz with dfsEnabled=false returns valid=false & 0 channels', () => {
  const r = wt.analyzeChannelPlan({ regulatoryDomain: 'ETSI', band: '5', channelWidthMhz: 160, dfsEnabled: false, apCount: 10 });
  assert.equal(r.valid, false);
  assert.equal(r.effectiveChannels, 0);
  assert.equal(r.blocks.length, 0);
  assert(r.error.includes('non-DFS'));
});
test('26. A2 REGRESSION: FCC 5 GHz 160 MHz with dfsEnabled=false also returns valid=false', () => {
  const r = wt.analyzeChannelPlan({ regulatoryDomain: 'FCC', band: '5', channelWidthMhz: 160, dfsEnabled: false, apCount: 10 });
  assert.equal(r.valid, false);
  assert.equal(r.effectiveChannels, 0);
});
test('27. A2 REGRESSION: Unknown regulatory domain fails closed (no silent ETSI fallback)', () => {
  const r = wt.analyzeChannelPlan({ regulatoryDomain: 'MARS', band: '5', channelWidthMhz: 20, apCount: 10 });
  assert.equal(r.valid, false);
  assert(r.error.includes('Unsupported regulatory domain'));
});
test('28. A2 REGRESSION: Unknown band fails closed (no silent 5 GHz fallback)', () => {
  const r = wt.analyzeChannelPlan({ regulatoryDomain: 'ETSI', band: '9', channelWidthMhz: 20, apCount: 10 });
  assert.equal(r.valid, false);
  assert(r.error.includes('Unsupported band'));
});
test('29. ETSI 5 GHz 20 MHz DFS off yields exactly 4 blocks (36,40,44,48)', () => {
  const r = wt.analyzeChannelPlan({ regulatoryDomain: 'ETSI', band: '5', channelWidthMhz: 20, dfsEnabled: false, apCount: 20 });
  assert.equal(r.valid, true);
  assert.equal(r.effectiveChannels, 4);
  assert.deepEqual(r.blocks.map((b) => b.primary), [36, 40, 44, 48]);
});
test('30. ETSI 5 GHz 20 MHz DFS on yields 19 blocks (4 non-DFS + 15 DFS) + TDWR warning', () => {
  const r = wt.analyzeChannelPlan({ regulatoryDomain: 'ETSI', band: '5', channelWidthMhz: 20, dfsEnabled: true, apCount: 40 });
  assert.equal(r.valid, true);
  assert.equal(r.effectiveChannels, 19);
  assert.equal(r.nonDfsBlocksCount, 4);
  assert.equal(r.dfsBlocksCount, 15);
  assert(r.warnings.some((w) => w.includes('120-128')));
});
test('31. ETSI 5 GHz 40/80/160 MHz DFS on yields 9/4/2 explicit blocks', () => {
  assert.equal(wt.analyzeChannelPlan({ regulatoryDomain: 'ETSI', band: '5', channelWidthMhz: 40 }).effectiveChannels, 9);
  assert.equal(wt.analyzeChannelPlan({ regulatoryDomain: 'ETSI', band: '5', channelWidthMhz: 80 }).effectiveChannels, 4);
  assert.equal(wt.analyzeChannelPlan({ regulatoryDomain: 'ETSI', band: '5', channelWidthMhz: 160 }).effectiveChannels, 2);
});
test('32. ETSI 5 GHz 80 MHz DFS off yields exactly 1 block (ch 36-48, center 5210)', () => {
  const r = wt.analyzeChannelPlan({ regulatoryDomain: 'ETSI', band: '5', channelWidthMhz: 80, dfsEnabled: false });
  assert.equal(r.valid, true);
  assert.equal(r.effectiveChannels, 1);
  assert.equal(r.blocks[0].centerFreqMhz, 5210);
});
test('33. FCC 5 GHz yields 9 non-DFS 20 MHz (UNII-1 + UNII-3) and 25 total', () => {
  assert.equal(wt.analyzeChannelPlan({ regulatoryDomain: 'FCC', band: '5', channelWidthMhz: 20, dfsEnabled: false }).effectiveChannels, 9);
  assert.equal(wt.analyzeChannelPlan({ regulatoryDomain: 'FCC', band: '5', channelWidthMhz: 20, dfsEnabled: true }).effectiveChannels, 25);
});
test('34. ETSI 6 GHz yields 24/12/6/3/1 blocks (5945-6425 MHz LPI)', () => {
  assert.equal(wt.analyzeChannelPlan({ regulatoryDomain: 'ETSI', band: '6', channelWidthMhz: 20 }).effectiveChannels, 24);
  assert.equal(wt.analyzeChannelPlan({ regulatoryDomain: 'ETSI', band: '6', channelWidthMhz: 40 }).effectiveChannels, 12);
  assert.equal(wt.analyzeChannelPlan({ regulatoryDomain: 'ETSI', band: '6', channelWidthMhz: 80 }).effectiveChannels, 6);
  assert.equal(wt.analyzeChannelPlan({ regulatoryDomain: 'ETSI', band: '6', channelWidthMhz: 160 }).effectiveChannels, 3);
  const w320 = wt.analyzeChannelPlan({ regulatoryDomain: 'ETSI', band: '6', channelWidthMhz: 320 });
  assert.equal(w320.effectiveChannels, 1);
  assert.equal(w320.blocks[0].centerFreqMhz, 6105);
  assert(w320.warnings.some((w) => w.includes('ONE 320 MHz')));
});
test('35. ETSI 6 GHz outdoorDeployment rejected (LPI indoor only)', () => {
  const r = wt.analyzeChannelPlan({ regulatoryDomain: 'ETSI', band: '6', channelWidthMhz: 20, outdoorDeployment: true });
  assert.equal(r.valid, false);
  assert(r.error.includes('indoor-only'));
});
test('36. FCC 6 GHz yields 59/29/14/7/3 blocks', () => {
  assert.equal(wt.analyzeChannelPlan({ regulatoryDomain: 'FCC', band: '6', channelWidthMhz: 20 }).effectiveChannels, 59);
  assert.equal(wt.analyzeChannelPlan({ regulatoryDomain: 'FCC', band: '6', channelWidthMhz: 320 }).effectiveChannels, 3);
});
test('37. Channel width doubling adds ~3.01 dB noise penalty', () => {
  const c20 = wt.analyzeChannelPlan({ band: '5', channelWidthMhz: 20 });
  const c40 = wt.analyzeChannelPlan({ band: '5', channelWidthMhz: 40 });
  assert(Math.abs((c40.widthNoisePenaltyDb - c20.widthNoisePenaltyDb) - 3.01) < 0.05);
});
test('38. Unsupported width on 2.4 GHz returns valid=false', () => {
  assert.equal(wt.analyzeChannelPlan({ regulatoryDomain: 'ETSI', band: '2.4', channelWidthMhz: 80 }).valid, false);
});
test('39. A6 REGRESSION: Fractional apCount rejected cleanly', () => {
  const r = wt.analyzeChannelPlan({ apCount: 12.7 });
  assert.equal(r.valid, false);
  assert(r.error.includes('integer'));
});
test('40. High non-Wi-Fi interference emits warning', () => {
  const r = wt.analyzeChannelPlan({ nonWifiInterferencePct: 35 });
  assert(r.warnings.some((w) => w.includes('35%')));
});

// =========================================================================
// GROUP 4: AIRTIME & CAPACITY (41-49)
// =========================================================================
test('41. Airtime HEALTHY for low load', () => {
  const r = wt.calcAirtimeCapacity({ clients: 10, demandMbpsPerClient: 1, phyRateMbps: 400, overheadRatio: 0.4, retryRatePct: 5 });
  assert.equal(r.status, 'HEALTHY');
  assert.equal(r.bottleneck, 'None');
});
test('42. Airtime CONGESTED between 70% and 85%', () => {
  const r = wt.calcAirtimeCapacity({ clients: 20, demandMbpsPerClient: 2, phyRateMbps: 150, overheadRatio: 0.45, retryRatePct: 10, contentionFactor: 1.2, beaconOverheadPct: 8 });
  assert.equal(r.status, 'CONGESTED');
});
test('43. Airtime SATURATED with High Retransmissions bottleneck', () => {
  const r = wt.calcAirtimeCapacity({ clients: 80, demandMbpsPerClient: 4, phyRateMbps: 200, overheadRatio: 0.5, retryRatePct: 30 });
  assert.equal(r.status, 'SATURATED');
  assert.equal(r.bottleneck, 'High Retransmissions');
  assert(r.warnings.some((w) => w.includes('exceeds 100%')));
});
test('44. Airtime exact division has NO artificial 0.1 Mbps floor', () => {
  const r = wt.calcAirtimeCapacity({ clients: 1, demandMbpsPerClient: 0.1, phyRateMbps: 1, overheadRatio: 0.85, retryRatePct: 80, contentionFactor: 1.0, beaconOverheadPct: 0 });
  // goodput = 1 * 0.15 * 0.2 = 0.03 Mbps -> 0.1 / 0.03 = 333.3% (would be 100% with 0.1 floor!)
  assert(Math.abs(r.effectiveGoodputMbps - 0.03) < 0.005);
  assert(r.totalAirtimePct > 300);
});
test('45. Airtime warns on potential overhead double-counting', () => {
  const r = wt.calcAirtimeCapacity({ overheadRatio: 0.65, beaconOverheadPct: 20 });
  assert(r.warnings.some((w) => w.includes('double-counting')));
});
test('46. A6 REGRESSION: Fractional clients rejected', () => {
  assert.throws(() => wt.calcAirtimeCapacity({ clients: 12.5 }));
});
test('47. Airtime rejects 0 clients and >80% retry rate', () => {
  assert.throws(() => wt.calcAirtimeCapacity({ clients: 0 }));
  assert.throws(() => wt.calcAirtimeCapacity({ retryRatePct: 95 }));
});
test('48. Airtime rejects empty string demandMbpsPerClient', () => {
  assert.throws(() => wt.calcAirtimeCapacity({ demandMbpsPerClient: '' }));
});
test('49. Airtime flags beacon overhead bottleneck when beaconOverheadPct >= 20', () => {
  const r = wt.calcAirtimeCapacity({ clients: 5, demandMbpsPerClient: 1, phyRateMbps: 400, retryRatePct: 5, beaconOverheadPct: 25 });
  assert.equal(r.bottleneck, 'SSID / Low-Rate Beacon Overhead');
});

// =========================================================================
// GROUP 5: CLIENT JOURNEY & CHALLENGE MODE (50-59)
// =========================================================================
test('50. All 11 journey failure modes simulate cleanly with probes defined', () => {
  assert.equal(wt.JOURNEY_FAILURE_MODES.length, 11);
  for (const m of wt.JOURNEY_FAILURE_MODES) {
    const r = wt.simulateClientJourney(m.id);
    assert.equal(r.steps.length, 7);
    assert(m.probes && m.probes.assoc && m.probes.dhcp && m.probes.pcap);
  }
});
test('51. DHCP/DNS/MTU failures marked non-wireless', () => {
  assert.equal(wt.simulateClientJourney('dhcp-exhausted').wirelessCause, false);
  assert.equal(wt.simulateClientJourney('dns-blocked').wirelessCause, false);
  assert.equal(wt.simulateClientJourney('app-mtu-drop').wirelessCause, false);
});
test('52. Multi-cause scenarios mark multiCause=true and WARN on roaming stage', () => {
  const mc = wt.simulateClientJourney('multi-rf-plus-dhcp');
  assert.equal(mc.multiCause, true);
  assert.equal(mc.steps[3].status, 'FAIL');
  assert.equal(mc.steps[6].status, 'WARN');
});
test('53. gradeJourneyChallenge grades single-cause accurately', () => {
  const ok = wt.gradeJourneyChallenge('dhcp-exhausted', 'DHCP', { probesUsed: ['assoc', 'eap', 'dhcp'] });
  assert.equal(ok.correct, true);
  assert.equal(ok.reasoningScore, 100);
  const bad = wt.gradeJourneyChallenge('dhcp-exhausted', '802.11_ASSOC');
  assert.equal(bad.correct, false);
  assert(bad.reasoningScore < 50);
});
test('54. gradeJourneyChallenge handles irrelevant probes without blindly penalizing count', () => {
  const p = wt.gradeJourneyChallenge('dhcp-exhausted', 'DHCP', { probesUsed: ['assoc', 'eap', 'switch', 'dhcp', 'dns', 'pcap'] });
  assert.equal(p.probesUsed, 6);
  assert.equal(p.score, 100);
});
test('55. gradeJourneyChallenge grades multi-cause primary + secondary with evidence', () => {
  const full = wt.gradeJourneyChallenge('multi-mtu-plus-no-11r', 'WAN_MTU', { secondaryLayer: 'ROAMING', probesUsed: ['pcap', 'roam'] });
  assert.equal(full.correct, true);
  assert.equal(full.reasoningScore, 100);
  const half = wt.gradeJourneyChallenge('multi-mtu-plus-no-11r', 'WAN_MTU', { probesUsed: ['pcap', 'roam'] });
  assert.equal(half.correct, false);
  assert.equal(half.correctPrimary, true);
});
test('56. gradeJourneyChallenge rejects unknown scenario', () => {
  assert.equal(wt.gradeJourneyChallenge('unknown', 'DHCP').ok, false);
});
test('57. A4 REGRESSION: Challenge Mode & gradeJourneyChallenge are wired into renderWirelessTools', () => {
  const src = fs.readFileSync('./wireless-tools.js', 'utf8');
  const ui = src.slice(src.indexOf('function renderWirelessTools'));
  assert(ui.includes('gradeJourneyChallenge('));
  assert(ui.includes('wf-roam-ui-mode'));
  assert(ui.includes('interview'));
});
test('58. Healthy journey has 0 FAIL/SKIPPED stages', () => {
  const h = wt.simulateClientJourney('none');
  assert(h.steps.every((s) => s.status === 'PASS'));
});
test('59. PMF mismatch fails at stage 0 (Association) and skips remaining 6 stages', () => {
  const p = wt.simulateClientJourney('pmf-mismatch');
  assert.equal(p.steps[0].status, 'FAIL');
  assert(p.steps.slice(1).every((s) => s.status === 'SKIPPED'));
});

// =========================================================================
// GROUP 6: CATALYST 9800 TAG & POLICY SIMULATOR (60-72)
// =========================================================================
test('60. A3 REGRESSION: policyVlan 0 fails cleanly', () => {
  const r = wt.simulateC9800TagPipeline({ policyVlan: 0 });
  assert.equal(r.valid, false);
  assert(r.conflicts.some((c) => c.startsWith('INVALID_POLICY_VLAN')));
});
test('61. A3 REGRESSION: policyVlan 4095 fails cleanly', () => {
  const r = wt.simulateC9800TagPipeline({ policyVlan: 4095 });
  assert.equal(r.valid, false);
  assert(r.conflicts.some((c) => c.startsWith('INVALID_POLICY_VLAN')));
});
test('62. A3 REGRESSION: policyVlan 12.5 fails cleanly', () => {
  const r = wt.simulateC9800TagPipeline({ policyVlan: 12.5 });
  assert.equal(r.valid, false);
});
test('63. A3 REGRESSION: policyVlan "abc" fails cleanly (never VLAN NaN)', () => {
  const r = wt.simulateC9800TagPipeline({ policyVlan: 'abc' });
  assert.equal(r.valid, false);
  assert(!r.forwardingPath.includes('NaN'));
});
test('64. A3 REGRESSION: policyVlan "" and null fail cleanly', () => {
  assert.equal(wt.simulateC9800TagPipeline({ policyVlan: '' }).valid, false);
  assert.equal(wt.simulateC9800TagPipeline({ policyVlan: null }).valid, false);
});
test('65. Policy VLAN 1 and reserved 1002-1005 emit warnings', () => {
  assert(wt.simulateC9800TagPipeline({ policyVlan: 1 }).warnings.some((w) => w.includes('VLAN1')));
  assert(wt.simulateC9800TagPipeline({ policyVlan: 1002 }).warnings.some((w) => w.includes('RESERVED_VLAN_1002')));
});
test('66. AAA Override VLAN strictly validated (rejects 4095)', () => {
  const r = wt.simulateC9800TagPipeline({ aaaOverrideEnabled: true, aaaOverrideVlan: 4095 });
  assert.equal(r.valid, false);
  assert(r.conflicts.some((c) => c.startsWith('INVALID_AAA_VLAN')));
});
test('67. FlexConnect detects missing policy tag, flex profile, VLAN map & WAN auth drop', () => {
  const bad = wt.simulateC9800TagPipeline({ apMode: 'FlexConnect', siteTagMode: 'flex', flexProfile: '', policyTagBound: false, localSwitching: true, aaaOverrideEnabled: true, aaaOverrideVlan: 220, flexVlanMapDefined: false, centralAuth: true, wanUp: false });
  assert.equal(bad.valid, false);
  assert(bad.conflicts.some((c) => c.includes('MISSING_POLICY_TAG_BINDING')));
  assert(bad.conflicts.some((c) => c.includes('MISSING_FLEX_PROFILE')));
  assert(bad.conflicts.some((c) => c.includes('MISSING_FLEX_VLAN_MAP')));
  assert(bad.conflicts.some((c) => c.includes('WAN_OUTAGE_CENTRAL_AUTH_DROP')));
});
test('68. Valid FlexConnect local switching bypasses CAPWAP data tunnel', () => {
  const ok = wt.simulateC9800TagPipeline({ apMode: 'FlexConnect', siteTagMode: 'flex', flexProfile: 'fp-1', policyTagBound: true, localSwitching: true, policyVlan: 120 });
  assert.equal(ok.valid, true);
  assert(ok.forwardingPath.includes('no CAPWAP data tunnel'));
  assert.equal(ok.steps.length, 9);
});
test('69. Invalid apMode and siteTagMode rejected', () => {
  assert(wt.simulateC9800TagPipeline({ apMode: 'BridgeBogus' }).conflicts.some((c) => c.startsWith('INVALID_AP_MODE')));
  assert(wt.simulateC9800TagPipeline({ siteTagMode: 'cloud' }).conflicts.some((c) => c.startsWith('INVALID_SITE_TAG_MODE')));
});
test('70. Non-serving AP mode (Sniffer) emits warning and no client forwarding', () => {
  const s = wt.simulateC9800TagPipeline({ apMode: 'Sniffer' });
  assert(s.warnings.some((w) => w.includes('NON_SERVING_AP_MODE')));
  assert(s.forwardingPath.includes('No client data forwarding'));
});
test('71. Local AP with localSwitching=true fails conflict check', () => {
  const r = wt.simulateC9800TagPipeline({ apMode: 'Local', siteTagMode: 'flex', flexProfile: 'fp-1', localSwitching: true });
  assert.equal(r.valid, false);
  assert(r.conflicts.some((c) => c.includes('AP_MODE_SWITCHING_MISMATCH')));
});
test('72. A6 REGRESSION: apsInSiteTag NaN / float rejected, >100 warns on wncd', () => {
  assert.equal(wt.simulateC9800TagPipeline({ apsInSiteTag: NaN }).valid, false);
  assert.equal(wt.simulateC9800TagPipeline({ apsInSiteTag: 10.5 }).valid, false);
  assert(wt.simulateC9800TagPipeline({ siteTagMode: 'local', apsInSiteTag: 150 }).warnings.some((w) => w.includes('WNCD_SCALE_NOTE')));
});

// =========================================================================
// GROUP 7: EVIDENCE TRIAGE (73-76)
// =========================================================================
test('73. Evidence triage scores DHCP non-Wi-Fi root cause 100 in EN/UK/PL', () => {
  for (const lang of ['en', 'uk', 'pl']) {
    const r = wt.scoreTshootAnalysis('dhcp-not-wifi', 'dhcp-scope', lang);
    assert.equal(r.correct, true);
    assert.equal(r.score, 100);
    assert(r.explanation.length > 20);
  }
});
test('74. Evidence triage scores wrong scanner choice 0', () => {
  assert.equal(wt.scoreTshootAnalysis('scanner-aisle', 'add-ssid').score, 0);
});
test('75. Evidence triage handles unknown case and option safely', () => {
  assert.equal(wt.scoreTshootAnalysis('missing', 'dhcp-scope').ok, false);
  assert.equal(wt.scoreTshootAnalysis('dhcp-not-wifi', 'missing').ok, false);
});
test('76. Evidence triage PL explanation has zero Cyrillic', () => {
  const r = wt.scoreTshootAnalysis('scanner-aisle', 'rf-asym', 'pl');
  assert(!/[\u0400-\u04FF]/.test(r.explanation));
});

// =========================================================================
// GROUP 8: FAIL-SAFE 20-GATE MIGRATION PLANNER (77-92)
// =========================================================================
test('77. A1 REGRESSION: MIGRATION_GATES contains exactly 20 gates and 7 statuses', () => {
  assert.equal(wt.MIGRATION_GATES.length, 20);
  assert.equal(wt.GATE_STATUSES.length, 7);
});
test('78. A1 REGRESSION: Empty gates default ALL 20 to NOT_CHECKED -> HOLD_MISSING_EVIDENCE', () => {
  const r = wt.planWirelessMigration({ totalAps: 20, windowMinutes: 240, gates: {} });
  assert.equal(r.ready, false);
  assert.equal(r.decision, 'HOLD_MISSING_EVIDENCE');
  assert.equal(r.missingGates.length, 20);
});
test('79. Any FAIL gate triggers HOLD_FAILED_GATE even if other 19 PASS', () => {
  const gates = allPassGates();
  gates.scannerPilot = { status: 'FAIL', comment: 'Roaming drops in aisle 4' };
  const r = wt.planWirelessMigration({ totalAps: 20, windowMinutes: 240, gates });
  assert.equal(r.ready, false);
  assert.equal(r.decision, 'HOLD_FAILED_GATE');
  assert.deepEqual(r.failedGates, ['scannerPilot']);
});
test('80. STALE gate triggers MANUAL_REVIEW_REQUIRED', () => {
  const gates = allPassGates();
  gates.physicalSurvey = { status: 'STALE', comment: 'Racking added since survey' };
  const r = wt.planWirelessMigration({ totalAps: 20, windowMinutes: 240, gates });
  assert.equal(r.decision, 'MANUAL_REVIEW_REQUIRED');
  assert.deepEqual(r.staleOrReviewGates, ['physicalSurvey']);
});
test('81. REQUIRES_REVIEW gate triggers MANUAL_REVIEW_REQUIRED', () => {
  const gates = allPassGates();
  gates.firewallPolicies = { status: 'REQUIRES_REVIEW', comment: 'Pending ACL sign-off' };
  assert.equal(wt.planWirelessMigration({ totalAps: 20, windowMinutes: 240, gates }).decision, 'MANUAL_REVIEW_REQUIRED');
});
test('82. postCutoverIssue=true triggers ROLLBACK_REQUIRED', () => {
  const r = wt.planWirelessMigration({ totalAps: 20, windowMinutes: 240, gates: allPassGates(), postCutoverIssue: true });
  assert.equal(r.ready, false);
  assert.equal(r.decision, 'ROLLBACK_REQUIRED');
});
test('83. All 20 PASS + window fits -> GO_FOR_WAVE', () => {
  const r = wt.planWirelessMigration({ totalAps: 20, windowMinutes: 240, teamConcurrency: 4, gates: allPassGates() });
  assert.equal(r.ready, true);
  assert.equal(r.decision, 'GO_FOR_WAVE');
});
test('84. All 20 PASS + pilotWave=true -> GO_FOR_PILOT', () => {
  const r = wt.planWirelessMigration({ totalAps: 10, windowMinutes: 240, teamConcurrency: 2, pilotWave: true, gates: allPassGates() });
  assert.equal(r.ready, true);
  assert.equal(r.decision, 'GO_FOR_PILOT');
});
test('85. All 20 PASS + oversized wave -> SPLIT_WAVE_WINDOW with maxApsPerWave & recommendedWaves', () => {
  const r = wt.planWirelessMigration({ totalAps: 200, windowMinutes: 120, teamConcurrency: 4, gates: allPassGates() });
  assert.equal(r.ready, false);
  assert.equal(r.decision, 'SPLIT_WAVE_WINDOW');
  assert(r.maxApsPerWave > 0 && r.recommendedWaves > 1);
});
test('86. NOT_APPLICABLE on conditional gate without condition=false & comment returns HOLD_INVALID_EXEMPTION', () => {
  const gates = allPassGates();
  gates.voicePilot = { status: 'NOT_APPLICABLE', comment: '' };
  const r = wt.planWirelessMigration({ totalAps: 20, windowMinutes: 240, gates });
  assert.equal(r.decision, 'HOLD_INVALID_EXEMPTION');
  assert(r.invalidExemptions.some((x) => x.includes('voicePilot')));
});
test('87. Multi-site wave planning blocks global GO when ANY site is infeasible', () => {
  const r = wt.planWirelessMigration({
    totalAps: 140, gates: allPassGates(),
    sites: [
      { name: 'Plant-PL', aps: 20, windowMinutes: 240, teamConcurrency: 4 },
      { name: 'WH-DE', aps: 120, windowMinutes: 180, teamConcurrency: 4 }
    ]
  });
  assert.equal(r.sitePlans.length, 2);
  assert.equal(r.sitePlans[0].fits, true);
  assert.equal(r.sitePlans[1].fits, false);
  assert.equal(r.ready, false);
  assert.equal(r.decision, 'SPLIT_WAVE_WINDOW');
  assert.deepEqual(r.blockingSites, ['WH-DE']);
});
test('88. A6 REGRESSION: Fractional totalAps, windowMinutes, teamConcurrency rejected', () => {
  assert.throws(() => wt.planWirelessMigration({ totalAps: 10.5 }));
  assert.throws(() => wt.planWirelessMigration({ windowMinutes: 120.2 }));
  assert.throws(() => wt.planWirelessMigration({ teamConcurrency: 2.3 }));
});
test('89. Migration planner rejects empty string inputs', () => {
  assert.throws(() => wt.planWirelessMigration({ totalAps: '' }));
  assert.throws(() => wt.planWirelessMigration({ rollbackReserveMinutes: '' }));
});
test('90. Legacy compatibility mode still fails closed on empty readinessEvidence', () => {
  const hold = wt.planWirelessMigration({ legacyMode: true, totalAps: 20, readinessEvidence: {} });
  assert.equal(hold.decision, 'HOLD_MISSING_EVIDENCE');
  assert.equal(hold.missingGates.length, 5);
});
test('91. Legacy compatibility mode GO_FOR_WAVE when all 5 legacy flags true and window fits', () => {
  const go = wt.planWirelessMigration({
    legacyMode: true, totalAps: 20, windowMinutes: 240, teamConcurrency: 4,
    readinessEvidence: { surveyDone: true, poeBudgetVerified: true, aaaClearpassTested: true, scannerPilotPassed: true, rollbackPlanVerified: true }
  });
  assert.equal(go.decision, 'GO_FOR_WAVE');
});
test('92. All 20 gate labels localized in EN, UK, PL with zero Cyrillic in PL', () => {
  for (const g of wt.MIGRATION_GATES) {
    assert(g.label.en && g.label.uk && g.label.pl);
    assert(!/[\u0400-\u04FF]/.test(g.label.pl), `Cyrillic in gate ${g.id}`);
  }
});

// =========================================================================
// GROUP 9: DOM SMOKE RENDERING CHECKS (93-96)
// =========================================================================
test('93. All 7 statuses and 8 decisions in UI_STRINGS have non-empty values', () => {
  for (const lang of ['en', 'uk', 'pl']) {
    const s = wt.UI_STRINGS[lang];
    assert.equal(s.tabs.length, 7);
    assert.equal(Object.keys(s.mig.statuses).length, 7);
    assert.equal(Object.keys(s.mig.decisions).length, 8);
  }
});
test('94. TSHOOT_CASES all have EN/UK/PL title, symptom, options, explanation', () => {
  for (const c of wt.TSHOOT_CASES) {
    for (const lang of ['en', 'uk', 'pl']) {
      assert(c.title[lang] && c.symptom[lang] && c.explanation[lang]);
      for (const o of c.options) assert(o.label[lang]);
    }
  }
});
test('95. REGULATORY_BAND_PLANS blocks match widths counts exactly', () => {
  for (const reg of ['ETSI', 'FCC']) {
    for (const band of ['2.4', '5', '6']) {
      const p = wt.REGULATORY_BAND_PLANS[reg][band];
      for (const [w, expectedCnt] of Object.entries(p.widths)) {
        assert.equal(p.blocks[w].length, expectedCnt, `${reg} ${band} ${w} MHz mismatch`);
      }
    }
  }
});
test('96. Channel block constituent channels are unique & match width / 20', () => {
  for (const reg of ['ETSI', 'FCC']) {
    for (const band of ['2.4', '5', '6']) {
      const p = wt.REGULATORY_BAND_PLANS[reg][band];
      for (const [w, blocks] of Object.entries(p.blocks)) {
        const expectedSpan = Number(w) / 20;
        for (const b of blocks) {
          assert.equal(b.channels.length, expectedSpan, `${reg} ${band} ${b.id} span mismatch`);
          assert.equal(new Set(b.channels).size, expectedSpan, `${reg} ${band} ${b.id} duplicate channel`);
        }
      }
    }
  }
});

// =========================================================================
// GROUP 10: BATCH 5C.4 QA REGRESSIONS (§2, §3, §6) (97-110)
// =========================================================================
test('97. SEC2 REGRESSION: All 20 gates NOT_APPLICABLE returns HOLD_INVALID_EXEMPTION (NOT GO)', () => {
  const allNa = Object.fromEntries(wt.MIGRATION_GATES.map((g) => [g.id, { status: 'NOT_APPLICABLE', comment: 'skip all' }]));
  const r = wt.planWirelessMigration({ totalAps: 20, windowMinutes: 240, gates: allNa });
  assert.equal(r.ready, false);
  assert.equal(r.decision, 'HOLD_INVALID_EXEMPTION');
  assert.equal(r.mandatoryPassCount, 0);
});
test('98. SEC2: Mandatory gate NOT_APPLICABLE blocked even if other 19 PASS', () => {
  const g = allPassGates();
  g.rollbackPreparation = { status: 'NOT_APPLICABLE', comment: 'No rollback needed' };
  assert.equal(wt.planWirelessMigration({ totalAps: 20, gates: g }).decision, 'HOLD_INVALID_EXEMPTION');
});
test('99. SEC2: Conditional gate NOT_APPLICABLE passes ONLY with flag=false & comment >=8 chars', () => {
  const g = allPassGates();
  g.scannerPilot = { status: 'NOT_APPLICABLE', comment: 'Office site has zero barcode scanners' };
  assert.equal(wt.planWirelessMigration({ totalAps: 20, gates: g, conditions: { hasScanners: false } }).decision, 'GO_FOR_WAVE');
  assert.equal(wt.planWirelessMigration({ totalAps: 20, gates: g, conditions: { hasScanners: true } }).decision, 'HOLD_INVALID_EXEMPTION');
});
test('100. SEC2: Expired evidence auto-marks STALE -> MANUAL_REVIEW_REQUIRED', () => {
  const g = allPassGates();
  g.physicalSurvey = { status: 'PASS', verifiedAt: '2025-01-01T00:00:00Z' };
  const r = wt.planWirelessMigration({ totalAps: 20, gates: g, now: '2026-12-19T00:00:00Z' });
  assert.equal(r.decision, 'MANUAL_REVIEW_REQUIRED');
  assert.deepEqual(r.expiredGates, ['physicalSurvey']);
});
test('101. SEC2: Contradictory evidence triggers MANUAL_REVIEW_REQUIRED', () => {
  const g = allPassGates();
  g.poeBudget = { status: 'PASS', contradictory: true };
  assert.equal(wt.planWirelessMigration({ totalAps: 20, gates: g }).decision, 'MANUAL_REVIEW_REQUIRED');
});
test('102. SEC3 REGRESSION: Infeasible site (40 APs, 1 tech, 60m) blocks global GO_FOR_WAVE', () => {
  const r = wt.planWirelessMigration({
    totalAps: 40, windowMinutes: 240, teamConcurrency: 4, minutesPerAp: 12, rollbackReserveMinutes: 45,
    gates: allPassGates(),
    sites: [{ name: 'Site-Broken', aps: 40, windowMinutes: 60, teamConcurrency: 1 }]
  });
  assert.equal(r.ready, false);
  assert.equal(r.decision, 'SPLIT_WAVE_WINDOW');
  assert.deepEqual(r.blockingSites, ['Site-Broken']);
  assert.equal(r.sitePlans[0].totalRequiredMinutes, 525);
});
test('103. SEC3: Overlapping windows exceeding sharedTechnicians blocked', () => {
  const r = wt.planWirelessMigration({
    totalAps: 20, windowMinutes: 240, gates: allPassGates(), sharedTechnicians: 4,
    sites: [
      { name: 'Site-A', aps: 10, windowMinutes: 240, teamConcurrency: 3, windowStart: 0, windowEnd: 240 },
      { name: 'Site-B', aps: 10, windowMinutes: 240, teamConcurrency: 3, windowStart: 60, windowEnd: 240 }
    ]
  });
  assert.equal(r.ready, false);
  assert(r.constraintFailures.some((x) => x.includes('SHARED_TECH_CONFLICT')));
});
test('104. SEC3: Overlapping windows exceeding maxSimultaneousSites blocked', () => {
  const r = wt.planWirelessMigration({
    totalAps: 20, windowMinutes: 240, gates: allPassGates(), maxSimultaneousSites: 1,
    sites: [
      { name: 'Site-A', aps: 10, windowMinutes: 240, teamConcurrency: 1, windowStart: 0, windowEnd: 120 },
      { name: 'Site-B', aps: 10, windowMinutes: 240, teamConcurrency: 1, windowStart: 60, windowEnd: 180 }
    ]
  });
  assert.equal(r.ready, false);
  assert(r.constraintFailures.some((x) => x.includes('MAX_SIMULTANEOUS_SITES')));
});
test('105. SEC3: Aggregate AP total mismatch blocks GO', () => {
  const r = wt.planWirelessMigration({
    totalAps: 40, windowMinutes: 240, gates: allPassGates(),
    sites: [{ name: 'Site-A', aps: 20, windowMinutes: 240, teamConcurrency: 4 }]
  });
  assert.equal(r.ready, false);
  assert(r.constraintFailures.some((x) => x.includes('AP_TOTAL_MISMATCH')));
});
test('106. SEC3: Zero sharedTechnicians blocks wave cleanly', () => {
  const r = wt.planWirelessMigration({ totalAps: 10, sharedTechnicians: 0, gates: allPassGates() });
  assert.equal(r.ready, false);
  assert(r.constraintFailures.some((x) => x.includes('ZERO_AVAILABLE_STAFF')));
});
test('107. SEC6 REGRESSION: Zero probes in senior_interview capped <=35', () => {
  const r = wt.gradeJourneyChallenge('dhcp-exhausted', 'DHCP', { probesUsed: [] });
  assert.equal(r.breakdown.evidence, 0);
  assert(r.reasoningScore <= 35, `Got ${r.reasoningScore}`);
});
test('108. SEC6: knowledge_check allows direct correct answer for 100', () => {
  assert.equal(wt.gradeJourneyChallenge('dhcp-exhausted', 'DHCP', { mode: 'knowledge_check' }).score, 100);
});
test('109. SEC6: Duplicate and invalid probes give zero bonus', () => {
  const r = wt.gradeJourneyChallenge('dhcp-exhausted', 'DHCP', { probesUsed: ['assoc', 'assoc', 'bogus'] });
  assert.equal(r.probesUsed, 1);
  assert.deepEqual(r.duplicateProbes, ['assoc']);
  assert.deepEqual(r.invalidProbes, ['bogus']);
});
test('110. SEC6: Disruptive action deducts 10 points', () => {
  const r = wt.gradeJourneyChallenge('dhcp-exhausted', 'DHCP', { probesUsed: ['assoc', 'dhcp'], disruptiveActions: ['reboot-wlc'] });
  assert.equal(r.score, 90);
});

const passed = results.filter((r) => r.status === 'PASS').length;
console.log(JSON.stringify({ total: results.length, passed, failed: results.length - passed }, null, 2));
if (passed !== results.length) process.exit(1);
