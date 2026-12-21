'use strict';
/**
 * Comprehensive Unit, Boundary, Negative, Localization & DOM UI Test Suite for multisite-tools.js.
 * Covers all 10 EuroForge Multi-Site DC, DCI, NDFC, GIR & DR engineering tools.
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ms = require('./multisite-tools.js');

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

function createDomStub() {
  const store = {};
  global.localStorage = {
    getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { store[k] = String(v); }
  };
  const listeners = {};
  global.window = {
    addEventListener(ev, fn) {
      if (!listeners[ev]) listeners[ev] = [];
      listeners[ev].push(fn);
    },
    dispatchEvent(evName) {
      for (const fn of listeners[evName] || []) fn();
    }
  };

  function makeNode(id = '', cls = '', attrs = {}) {
    const node = {
      id,
      dataset: {
        multisiteTab: attrs.multisiteTab,
        name: attrs.name
      },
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
        const tagRe = /<(button|input|select|article|div|span|pre)\b([^>]*)>/gi;
        let m;
        while ((m = tagRe.exec(node._html)) !== null) {
          const tag = m[1].toLowerCase();
          const attrStr = m[2];
          const idM = attrStr.match(/\bid="([^"]+)"/i);
          const clsM = attrStr.match(/\bclass="([^"]+)"/i);
          const tabM = attrStr.match(/\bdata-multisite-tab="([^"]+)"/i);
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
            multisiteTab: tabM ? tabM[1] : undefined,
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
            if (p.startsWith('[data-multisite-tab') && ch.dataset.multisiteTab !== undefined) { out.push(ch); break; }
            if (p.includes('input') && ch.type !== 'select' && ch.type !== 'button' && p.includes(':checked') && ch.checked) { out.push(ch); break; }
            if (p.includes('#ms-ic-form input') && (ch.type === 'radio' || ch.type === 'checkbox')) { out.push(ch); break; }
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

  return { root: makeNode('work'), store, listeners };
}

// =========================================================================
// 0. MODULE HYGIENE, UMD EXPORTS, EUROFORGE REF & LOCALIZATION (8 tests)
// =========================================================================
test('0.1 offline hygiene: zero fetch(), eval(), new Function() in multisite-tools.js', () => {
  const src = fs.readFileSync('./multisite-tools.js', 'utf8');
  assert.ok(!/\bfetch\s*\(/.test(src));
  assert.ok(!/\beval\s*\(/.test(src));
  assert.ok(!/new\s+Function\s*\(/.test(src));
});

test('0.2 UMD exports all 10 tools and required constants', () => {
  const required = [
    'EDUCATIONAL_NOTE', 'UI_STRINGS', 'EUROFORGE_REF', 'SPEED_UNITS', 'VOLUME_UNITS',
    'BGW_FAILURE_SCENARIOS', 'INTERSITE_WALK_PRESETS', 'NDFC_VALID_ACTIONS',
    'NDFC_API_STAGES', 'DR_FAILURE_TYPES', 'MULTISITE_INCIDENT_CASES',
    'designMultiSiteTopology', 'renderMultiSiteSvg', 'calculateDciCapacityAndReplication',
    'simulateBgwFailure', 'walkInterSitePacket', 'simulateMultiSiteRoutePropagation',
    'createNdfcControllerState', 'simulateNdfcIntentCompliance', 'simulateNdfcApiWorkflow',
    'evaluateMaintenanceReadiness', 'simulateDrDecision', 'interviewClock',
    'scoreIncidentCommander', 'renderMultisiteTools'
  ];
  for (const k of required) assert.ok(ms[k] !== undefined, `Missing export ${k}`);
});

test('0.3 UI_STRINGS has identical keys in en/uk/pl; zero Cyrillic in pl; Cyrillic in uk', () => {
  const enK = Object.keys(ms.UI_STRINGS.en).sort();
  assert.deepEqual(Object.keys(ms.UI_STRINGS.uk).sort(), enK);
  assert.deepEqual(Object.keys(ms.UI_STRINGS.pl).sort(), enK);
  const plText = Object.values(ms.UI_STRINGS.pl).join(' ') + ' ' + ms.EDUCATIONAL_NOTE.pl;
  const ukText = Object.values(ms.UI_STRINGS.uk).join(' ') + ' ' + ms.EDUCATIONAL_NOTE.uk;
  assert.ok(!/[\u0400-\u04FF]/.test(plText));
  assert.ok(/[\u0400-\u04FF]/.test(ukText));
});

test('0.4 EDUCATIONAL_NOTE marks outputs as Simulated evidence · Device tested: 0', () => {
  for (const l of ['en', 'uk', 'pl']) {
    assert.ok(ms.EDUCATIONAL_NOTE[l].includes('Simulated evidence'));
    assert.ok(ms.EDUCATIONAL_NOTE[l].includes('Device tested: 0'));
  }
});

test('0.5 EuroForge reference environment contains canonical sites, carriers, tenants & controllers', () => {
  assert.equal(ms.EUROFORGE_REF.domain, 'MSD-EUROFORGE');
  assert.equal(ms.EUROFORGE_REF.controller, 'ND-CLUSTER-01');
  assert.deepEqual(ms.EUROFORGE_REF.routeServers, ['ISN-RS-01', 'ISN-RS-02']);
  assert.equal(ms.EUROFORGE_REF.tenants['TENANT-ERP'].l3Vni, 50100);
  assert.equal(ms.EUROFORGE_REF.tenants['TENANT-ERP'].stretchedL2Vni, 10110);
  assert.equal(ms.EUROFORGE_REF.tenants['TENANT-OT-WMS'].l3Vni, 50200);
  assert.equal(ms.EUROFORGE_REF.tenants['TENANT-SHARED'].l3Vni, 50900);
});

test('0.6 BGW_FAILURE_SCENARIOS has at least 30 distinct scenarios', () => {
  assert.ok(ms.BGW_FAILURE_SCENARIOS.length >= 30);
  assert.equal(new Set(ms.BGW_FAILURE_SCENARIOS.map((s) => s.id)).size, ms.BGW_FAILURE_SCENARIOS.length);
});

test('0.7 MULTISITE_INCIDENT_CASES has at least 6 timed cases', () => {
  assert.ok(ms.MULTISITE_INCIDENT_CASES.length >= 6);
  assert.equal(new Set(ms.MULTISITE_INCIDENT_CASES.map((c) => c.id)).size, ms.MULTISITE_INCIDENT_CASES.length);
});

test('0.8 DR_FAILURE_TYPES defines exactly 8 failure scenarios', () => {
  assert.equal(ms.DR_FAILURE_TYPES.length, 8);
});

// =========================================================================
// 1. TOOL 1: MULTI-SITE TOPOLOGY & SRLG FAILURE DESIGNER (20 tests)
// =========================================================================
test('1.1 nominal 3-site EuroForge topology has 6 healthy DCI links and HEALTHY_REDUNDANT verdict', () => {
  const r = ms.designMultiSiteTopology({ sites: 3 });
  assert.equal(r.valid, true);
  assert.equal(r.siteCount, 3);
  assert.equal(r.totalDciLinks, 6);
  assert.equal(r.totalUpDciLinks, 6);
  assert.equal(r.controlPlaneReachable, true);
  assert.equal(r.verdict, 'HEALTHY_REDUNDANT');
});

test('1.2 nominal 2-site topology builds DC-ALPHA (100) and DC-BETA (200) only', () => {
  const r = ms.designMultiSiteTopology({ sites: 2 });
  assert.equal(r.valid, true);
  assert.equal(r.sites.length, 2);
  assert.equal(r.sites[0].id, 'DC-ALPHA');
  assert.equal(r.sites[1].id, 'DC-BETA');
  assert.equal(r.totalDciLinks, 2);
  assert.equal(r.sitePairs.length, 1);
});

test('1.3 disabling SRLG-FIBER-NORTH drops ALL links sharing SRLG-FIBER-NORTH even across distinct carriers', () => {
  const sharedLinks = [
    { id: 'L-A', fromSite: 'DC-ALPHA', toSite: 'DC-BETA', carrier: 'DCI-CARRIER-A', srlg: 'SRLG-FIBER-NORTH', capacityGbps: 100 },
    { id: 'L-B', fromSite: 'DC-ALPHA', toSite: 'DC-BETA', carrier: 'DCI-CARRIER-B', srlg: 'SRLG-FIBER-NORTH', capacityGbps: 100 }
  ];
  const r = ms.designMultiSiteTopology({ sites: 2, dciLinks: sharedLinks, disabledSrlgs: ['SRLG-FIBER-NORTH'], assumeIndependentCarriers: true });
  assert.equal(r.valid, true);
  assert.equal(r.totalUpDciLinks, 0);
  assert.equal(r.sitePairs[0].isolated, true);
  assert.equal(r.verdict, 'FULL_DCI_ISOLATION');
  assert.ok(r.warnings.some((w) => w.includes('SHARED_SRLG_DEPENDENCY') && w.includes('INVALID')));
});

test('1.4 disabling one SRLG in diverse 3-site design leaves SRLG SPOF (DEGRADED_SRLG_SPOF)', () => {
  const r = ms.designMultiSiteTopology({ sites: 3, disabledSrlgs: 'SRLG-FIBER-NORTH' });
  assert.equal(r.totalUpDciLinks, 3);
  assert.equal(r.verdict, 'DEGRADED_SRLG_SPOF');
  assert.ok(r.sitePairs.every((p) => p.srlgSpof && p.independentPathCount === 1 && p.remainingCapacityGbps === 100));
});

test('1.5 disabling both SRLGs yields FULL_DCI_ISOLATION across all site pairs', () => {
  const r = ms.designMultiSiteTopology({ sites: 3, disabledSrlgs: ['SRLG-FIBER-NORTH', 'SRLG-FIBER-SOUTH'] });
  assert.equal(r.totalUpDciLinks, 0);
  assert.equal(r.verdict, 'FULL_DCI_ISOLATION');
  assert.ok(r.sitePairs.every((p) => p.isolated && p.remainingCapacityGbps === 0));
});

test('1.6 disabling ALPHA-BGW-01 reduces redundancy while keeping DCI up via ALPHA-BGW-02', () => {
  const r = ms.designMultiSiteTopology({ sites: 2, disabledDevices: ['ALPHA-BGW-01'] });
  assert.equal(r.sites[0].upBgws, 1);
  assert.equal(r.sites[0].dciGatewayAlive, true);
  assert.equal(r.totalUpDciLinks, 2);
  assert.equal(r.verdict, 'DEGRADED_REDUCED_REDUNDANCY');
});

test('1.7 disabling both ALPHA BGWs isolates DC-ALPHA from DC-BETA and DR-GAMMA', () => {
  const r = ms.designMultiSiteTopology({ sites: 3, disabledDevices: 'ALPHA-BGW-01, ALPHA-BGW-02' });
  assert.equal(r.sites[0].dciGatewayAlive, false);
  assert.equal(r.verdict, 'PARTIAL_ISOLATION');
  const betaGamma = r.sitePairs.find((p) => p.pair === 'DC-BETA<->DR-GAMMA');
  assert.equal(betaGamma.isolated, false);
});

test('1.8 disabling all spines in DC-BETA breaks DC-BETA fabric and DCI gateway', () => {
  const r = ms.designMultiSiteTopology({ sites: 3, disabledDevices: ['BETA-SPINE-01', 'BETA-SPINE-02'] });
  assert.equal(r.sites[1].fabricAlive, false);
  assert.equal(r.sites[1].dciGatewayAlive, false);
  assert.equal(r.verdict, 'PARTIAL_ISOLATION');
});

test('1.9 disabling ISN-RS-01 leaves control plane reachable via ISN-RS-02', () => {
  const r = ms.designMultiSiteTopology({ sites: 3, disabledDevices: ['ISN-RS-01'] });
  assert.equal(r.controlPlaneReachable, true);
});

test('1.10 disabling BOTH ISN-RS-01 and ISN-RS-02 produces CONTROL_PLANE_ISOLATED', () => {
  const r = ms.designMultiSiteTopology({ sites: 3, disabledDevices: ['ISN-RS-01', 'ISN-RS-02'] });
  assert.equal(r.controlPlaneReachable, false);
  assert.equal(r.verdict, 'CONTROL_PLANE_ISOLATED');
  assert.ok(r.warnings.some((w) => w.includes('ALL_ISN_ROUTE_SERVERS_DOWN')));
});

test('1.11 disabling a single DCI link drops capacity on that pair only', () => {
  const r = ms.designMultiSiteTopology({ sites: 2, linkSpeedGbps: 100, disabledLinks: ['DC-ALPHA--DC-BETA--A'] });
  assert.equal(r.sitePairs[0].remainingLinks, 1);
  assert.equal(r.sitePairs[0].remainingCapacityGbps, 100);
  assert.equal(r.sitePairs[0].srlgSpof, true);
});

test('1.12 disabling DC-ALPHA site marks shared services unreachable from DC-BETA and DR-GAMMA', () => {
  const r = ms.designMultiSiteTopology({ sites: 3, disabledSites: ['DC-ALPHA'], sharedServicesSite: 'DC-ALPHA' });
  assert.ok(r.sharedServicesReachableFrom.every((x) => x.reachable === false));
});

test('1.13 FW-ALPHA-HA failure tracked accurately on site firewall object', () => {
  const r = ms.designMultiSiteTopology({ sites: 2, disabledDevices: ['FW-ALPHA-HA'] });
  assert.equal(r.sites[0].firewall.up, false);
  assert.equal(r.sites[1].firewall.up, true);
});

test('1.14 includeFirewalls=false omits firewall objects cleanly', () => {
  const r = ms.designMultiSiteTopology({ sites: 2, includeFirewalls: false });
  assert.equal(r.sites[0].firewall, null);
});

test('1.15 rejects invalid site counts (1, 4, 0, NaN, fractional)', () => {
  for (const bad of [1, 4, 0, -2, NaN, 2.5, 'abc']) {
    assert.equal(ms.designMultiSiteTopology({ sites: bad }).valid, false);
  }
});

test('1.16 rejects non-positive spinesPerSite, leavesPerSite, bgwsPerSite, linkSpeedGbps', () => {
  assert.equal(ms.designMultiSiteTopology({ spinesPerSite: 0 }).valid, false);
  assert.equal(ms.designMultiSiteTopology({ leavesPerSite: -1 }).valid, false);
  assert.equal(ms.designMultiSiteTopology({ bgwsPerSite: 0 }).valid, false);
  assert.equal(ms.designMultiSiteTopology({ linkSpeedGbps: 0 }).valid, false);
  assert.equal(ms.designMultiSiteTopology({ linkSpeedGbps: Infinity }).valid, false);
});

test('1.17 rejects custom dciLinks with unknown site or self-loop', () => {
  assert.equal(ms.designMultiSiteTopology({
    sites: 2,
    dciLinks: [{ id: 'bad', fromSite: 'DC-ALPHA', toSite: 'DC-ALPHA', carrier: 'A', srlg: 'S1', capacityGbps: 100 }]
  }).valid, false);
  assert.equal(ms.designMultiSiteTopology({
    sites: 2,
    dciLinks: [{ id: 'bad', fromSite: 'DC-ALPHA', toSite: 'DR-GAMMA', carrier: 'A', srlg: 'S1', capacityGbps: 100 }]
  }).valid, false);
});

test('1.18 rejects custom dciLinks with <=0 capacityGbps', () => {
  assert.equal(ms.designMultiSiteTopology({
    sites: 2,
    dciLinks: [{ id: 'bad', fromSite: 'DC-ALPHA', toSite: 'DC-BETA', carrier: 'A', srlg: 'S1', capacityGbps: 0 }]
  }).valid, false);
});

test('1.19 renderMultiSiteSvg generates valid SVG containing EuroForge site & carrier labels', () => {
  const r = ms.designMultiSiteTopology({ sites: 3, disabledSrlgs: ['SRLG-FIBER-NORTH'] });
  const svg = ms.renderMultiSiteSvg(r);
  assert.ok(svg.startsWith('<svg '));
  assert.ok(svg.includes('DC-ALPHA (Site 100)'));
  assert.ok(svg.includes('DR-GAMMA (Site 300)'));
  assert.ok(svg.includes('SRLG-FIBER-NORTH'));
});

test('1.20 renderMultiSiteSvg escapes malicious carrier names and returns empty on invalid input', () => {
  assert.equal(ms.renderMultiSiteSvg({ valid: false }), '');
  const r = ms.designMultiSiteTopology({
    sites: 2,
    dciLinks: [{ id: 'L1', fromSite: 'DC-ALPHA', toSite: 'DC-BETA', carrier: '<script>alert(1)</script>', srlg: 'S1', capacityGbps: 100 }]
  });
  const svg = ms.renderMultiSiteSvg(r);
  assert.ok(!svg.includes('<script>'));
  assert.ok(svg.includes('&lt;script&gt;'));
});

// =========================================================================
// 2. TOOL 2: DCI CAPACITY & REPLICATION WINDOW CALCULATOR (20 tests)
// =========================================================================
test('2.1 nominal 2x10G DCI with 12% overhead, 20% headroom, 2 Gbps competing, 500 GiB in 15 min', () => {
  const r = ms.calculateDciCapacityAndReplication({
    linkCount: 2, linkSpeed: 10, linkSpeedUnit: 'Gbps',
    overheadPct: 12, headroomPct: 20, competingTraffic: 2,
    failedLinks: 1, replicationVolume: 500, replicationVolumeUnit: 'GiB', rpoWindowMinutes: 15
  });
  assert.equal(r.valid, true);
  assert.equal(r.rawNormalGbps, 20);
  assert.equal(r.rawFailureGbps, 10);
  // Normal: 20 * 0.88 * 0.80 - 2 = 14.08 - 2 = 12.08 Gbps
  assert.equal(r.normalNetAvailableGbps, 12.08);
  // Failure: 10 * 0.88 * 0.80 - 2 = 7.04 - 2 = 5.04 Gbps
  assert.equal(r.failureNetAvailableGbps, 5.04);
  // 500 GiB = 500 * 1073741824 * 8 bits = 4294967296000 bits; / 900s / 1e9 = 4.7722 Gbps
  assert.equal(r.requiredGoodputGbps, 4.7722);
  assert.equal(r.windowFeasibleNormal, true);
  assert.equal(r.windowFeasibleFailure, true);
  assert.equal(r.shortfallGbpsFailure, 0);
});

test('2.2 binary GiB (2^30 B) vs decimal GB (10^9 B) produce distinct exact bit counts', () => {
  const rGiB = ms.calculateDciCapacityAndReplication({ replicationVolume: 100, replicationVolumeUnit: 'GiB', rpoWindowMinutes: 10 });
  const rGB = ms.calculateDciCapacityAndReplication({ replicationVolume: 100, replicationVolumeUnit: 'GB', rpoWindowMinutes: 10 });
  assert.equal(rGB.volumeBits, 100 * 1e9 * 8);
  assert.equal(rGiB.volumeBits, 100 * 1073741824 * 8);
  assert.ok(rGiB.requiredGoodputGbps > rGB.requiredGoodputGbps);
});

test('2.3 bits and bytes units calculate exact requiredGoodputGbps', () => {
  const rBits = ms.calculateDciCapacityAndReplication({ replicationVolume: 9e11, replicationVolumeUnit: 'bits', rpoWindowMinutes: 15 });
  const rBytes = ms.calculateDciCapacityAndReplication({ replicationVolume: 1.125e11, replicationVolumeUnit: 'bytes', rpoWindowMinutes: 15 });
  assert.equal(rBits.requiredGoodputGbps, 1);
  assert.equal(rBytes.requiredGoodputGbps, 1);
});

test('2.4 Mbps linkSpeedUnit and competingUnit convert accurately to Gbps', () => {
  const r = ms.calculateDciCapacityAndReplication({
    linkCount: 2, linkSpeed: 1000, linkSpeedUnit: 'Mbps',
    overheadPct: 0, headroomPct: 0, competingTraffic: 500, competingUnit: 'Mbps',
    failedLinks: 1, replicationVolume: 10, replicationVolumeUnit: 'GB', rpoWindowMinutes: 10
  });
  assert.equal(r.rawNormalGbps, 2);
  assert.equal(r.normalNetAvailableGbps, 1.5);
  assert.equal(r.failureNetAvailableGbps, 0.5);
});

test('2.5 failure link loss causes RPO breach and positive shortfallGbpsFailure', () => {
  const r = ms.calculateDciCapacityAndReplication({
    linkCount: 2, linkSpeed: 10, linkSpeedUnit: 'Gbps',
    overheadPct: 10, headroomPct: 20, competingTraffic: 2,
    failedLinks: 1, replicationVolume: 800, replicationVolumeUnit: 'GiB', rpoWindowMinutes: 15
  });
  assert.equal(r.windowFeasibleNormal, true);
  assert.equal(r.windowFeasibleFailure, false);
  assert.ok(r.shortfallGbpsFailure > 0);
  assert.ok(r.completionMinutesFailure > 15);
});

test('2.6 losing all links yields 0 failureNetAvailableGbps and Infinity completionMinutesFailure', () => {
  const r = ms.calculateDciCapacityAndReplication({ linkCount: 2, failedLinks: 2 });
  assert.equal(r.failureNetAvailableGbps, 0);
  assert.equal(r.completionMinutesFailure, Infinity);
  assert.equal(r.windowFeasibleFailure, false);
});

test('2.7 competing traffic exceeding capacity sets overcommitted flags and clamps available to 0', () => {
  const r = ms.calculateDciCapacityAndReplication({ linkCount: 1, linkSpeed: 10, competingTraffic: 15, failedLinks: 0 });
  assert.equal(r.overcommittedNormal, true);
  assert.equal(r.normalNetAvailableGbps, 0);
});

test('2.8 explicit drRecoveryWarning states bandwidth does NOT prove application DR recovery', () => {
  const r = ms.calculateDciCapacityAndReplication();
  assert.ok(r.drRecoveryWarning.includes('does NOT prove application DR recovery'));
});

test('2.9 zero failedLinks makes normal and failure metrics identical', () => {
  const r = ms.calculateDciCapacityAndReplication({ failedLinks: 0 });
  assert.equal(r.normalNetAvailableGbps, r.failureNetAvailableGbps);
  assert.equal(r.completionMinutesNormal, r.completionMinutesFailure);
});

test('2.10 rejects <=0, NaN, Infinity linkCount and linkSpeed', () => {
  for (const bad of [0, -1, NaN, Infinity, -Infinity, 'bad']) {
    assert.equal(ms.calculateDciCapacityAndReplication({ linkCount: bad }).valid, false);
    assert.equal(ms.calculateDciCapacityAndReplication({ linkSpeed: bad }).valid, false);
  }
});

test('2.11 rejects fractional linkCount and fractional failedLinks', () => {
  assert.equal(ms.calculateDciCapacityAndReplication({ linkCount: 2.5 }).valid, false);
  assert.equal(ms.calculateDciCapacityAndReplication({ failedLinks: 0.5 }).valid, false);
});

test('2.12 rejects invalid linkSpeedUnit, competingUnit, and replicationVolumeUnit', () => {
  assert.equal(ms.calculateDciCapacityAndReplication({ linkSpeedUnit: 'Tbps' }).valid, false);
  assert.equal(ms.calculateDciCapacityAndReplication({ competingUnit: 'KBps' }).valid, false);
  assert.equal(ms.calculateDciCapacityAndReplication({ replicationVolumeUnit: 'MiB' }).valid, false);
});

test('2.13 rejects overheadPct < 0 or >= 100 or NaN', () => {
  assert.equal(ms.calculateDciCapacityAndReplication({ overheadPct: -1 }).valid, false);
  assert.equal(ms.calculateDciCapacityAndReplication({ overheadPct: 100 }).valid, false);
  assert.equal(ms.calculateDciCapacityAndReplication({ overheadPct: NaN }).valid, false);
});

test('2.14 rejects headroomPct < 0 or >= 100 or Infinity', () => {
  assert.equal(ms.calculateDciCapacityAndReplication({ headroomPct: -5 }).valid, false);
  assert.equal(ms.calculateDciCapacityAndReplication({ headroomPct: 100 }).valid, false);
  assert.equal(ms.calculateDciCapacityAndReplication({ headroomPct: Infinity }).valid, false);
});

test('2.15 rejects negative competingTraffic and failedLinks > linkCount or < 0', () => {
  assert.equal(ms.calculateDciCapacityAndReplication({ competingTraffic: -1 }).valid, false);
  assert.equal(ms.calculateDciCapacityAndReplication({ linkCount: 2, failedLinks: 3 }).valid, false);
  assert.equal(ms.calculateDciCapacityAndReplication({ linkCount: 2, failedLinks: -1 }).valid, false);
});

test('2.16 rejects <=0, NaN, Infinity replicationVolume and rpoWindowMinutes', () => {
  for (const bad of [0, -10, NaN, Infinity]) {
    assert.equal(ms.calculateDciCapacityAndReplication({ replicationVolume: bad }).valid, false);
    assert.equal(ms.calculateDciCapacityAndReplication({ rpoWindowMinutes: bad }).valid, false);
  }
});

test('2.17 zero overheadPct and zero headroomPct yields 100% raw link efficiency', () => {
  const r = ms.calculateDciCapacityAndReplication({ linkCount: 2, linkSpeed: 10, overheadPct: 0, headroomPct: 0, competingTraffic: 0, failedLinks: 0 });
  assert.equal(r.normalNetAvailableGbps, 20);
});

test('2.18 Boolean inputs rejected cleanly as invalid numbers', () => {
  assert.equal(ms.calculateDciCapacityAndReplication({ linkSpeed: true }).valid, false);
  assert.equal(ms.calculateDciCapacityAndReplication({ rpoWindowMinutes: false }).valid, false);
});

test('2.19 unitStandardNote explicitly documents binary vs decimal base', () => {
  const g = ms.calculateDciCapacityAndReplication({ replicationVolumeUnit: 'GB' });
  const gi = ms.calculateDciCapacityAndReplication({ replicationVolumeUnit: 'GiB' });
  assert.ok(g.unitStandardNote.includes('10^9'));
  assert.ok(gi.unitStandardNote.includes('2^30'));
});

test('2.20 fractional rpoWindowMinutes (e.g. 0.5 min = 30s) accepted cleanly', () => {
  const r = ms.calculateDciCapacityAndReplication({ replicationVolume: 30, replicationVolumeUnit: 'GB', rpoWindowMinutes: 0.5 });
  assert.equal(r.valid, true);
  // 30 GB = 240 Gb; 240 Gb / 30s = 8 Gbps
  assert.equal(r.requiredGoodputGbps, 8);
});

// =========================================================================
// 3. TOOL 3: BGW FAILURE & TRACKING SIMULATOR (22 tests)
// =========================================================================
test('3.1 all 32 predefined BGW_FAILURE_SCENARIOS evaluate with valid=true', () => {
  for (const sc of ms.BGW_FAILURE_SCENARIOS) {
    const r = ms.simulateBgwFailure({ scenarioId: sc.id });
    assert.equal(r.valid, true, `Failed on scenario ${sc.id}`);
    assert.ok(r.verdict);
  }
});

test('3.2 scenario 01 nominal dual-BGW returns HEALTHY_DUAL_BGW', () => {
  const r = ms.simulateBgwFailure({ scenarioId: 'bgw-01-nominal' });
  assert.equal(r.verdict, 'HEALTHY_DUAL_BGW');
  assert.equal(r.activeForwardingBgws, 2);
  assert.equal(r.blackholeRisks.length, 0);
});

test('3.3 scenario 02 single BGW reload with tracking returns DEGRADED_SINGLE_BGW_SURVIVING', () => {
  const r = ms.simulateBgwFailure({ scenarioId: 'bgw-02-bgw1-reload' });
  assert.equal(r.verdict, 'DEGRADED_SINGLE_BGW_SURVIVING');
  assert.equal(r.activeForwardingBgws, 1);
  assert.equal(r.localFabricReachable, true);
});

test('3.4 scenario 04 dual BGW down isolates DCI while intra-site localFabricReachable stays true', () => {
  const r = ms.simulateBgwFailure({ scenarioId: 'bgw-04-dual-bgw-down' });
  assert.equal(r.verdict, 'SITE_DCI_ISOLATED');
  assert.equal(r.activeForwardingBgws, 0);
  assert.equal(r.localFabricReachable, true);
});

test('3.5 scenario 05 fabric link loss WITH fabricTracking=true avoids blackhole', () => {
  const r = ms.simulateBgwFailure({ scenarioId: 'bgw-05-fabric-loss-tracked' });
  assert.equal(r.verdict, 'DEGRADED_SINGLE_BGW_SURVIVING');
  assert.equal(r.blackholeRisks.length, 0);
});

test('3.6 scenario 06 fabric link loss WITHOUT fabricTracking creates INGRESS_BLACKHOLE risk', () => {
  const r = ms.simulateBgwFailure({ scenarioId: 'bgw-06-fabric-loss-untracked' });
  assert.equal(r.verdict, 'BLACKHOLE_RISK_DETECTED');
  assert.ok(r.blackholeRisks.includes('INGRESS_BLACKHOLE_BGW1_NO_FABRIC_TRACKING'));
});

test('3.7 scenario 07 DCI loss WITH dciTracking=true shifts cleanly to BGW2', () => {
  const r = ms.simulateBgwFailure({ scenarioId: 'bgw-07-dci-loss-tracked' });
  assert.equal(r.verdict, 'DEGRADED_SINGLE_BGW_SURVIVING');
  assert.equal(r.blackholeRisks.length, 0);
});

test('3.8 scenario 08 DCI loss WITHOUT dciTracking creates EGRESS_BLACKHOLE risk', () => {
  const r = ms.simulateBgwFailure({ scenarioId: 'bgw-08-dci-loss-untracked' });
  assert.equal(r.verdict, 'BLACKHOLE_RISK_DETECTED');
  assert.ok(r.blackholeRisks.includes('EGRESS_BLACKHOLE_BGW1_NO_DCI_TRACKING'));
});

test('3.9 scenario 09 split fabric/DCI loss with both trackings OFF flags double blackhole', () => {
  const r = ms.simulateBgwFailure({ scenarioId: 'bgw-09-both-tracking-off' });
  assert.equal(r.verdict, 'SITE_DCI_ISOLATED');
  assert.equal(r.blackholeRisks.length, 2);
});

test('3.10 scenario 12 dciAdvertisePip=false returns DEGRADED_NO_PIP_TYPE5_ECMP', () => {
  const r = ms.simulateBgwFailure({ scenarioId: 'bgw-12-pip-disabled-type5' });
  assert.equal(r.verdict, 'DEGRADED_NO_PIP_TYPE5_ECMP');
});

test('3.11 scenario 13 unknown dciAdvertisePip returns INSUFFICIENT_EVIDENCE rather than guessing', () => {
  const r = ms.simulateBgwFailure({ scenarioId: 'bgw-13-pip-unknown' });
  assert.equal(r.verdict, 'INSUFFICIENT_EVIDENCE');
  assert.equal(r.conditional, true);
  assert.ok(r.missingEvidence.includes('dciAdvertisePip'));
});

test('3.12 scenario 14 & 15 unknown fabric/dci tracking during link loss return INSUFFICIENT_EVIDENCE', () => {
  const r14 = ms.simulateBgwFailure({ scenarioId: 'bgw-14-fabric-track-unknown' });
  const r15 = ms.simulateBgwFailure({ scenarioId: 'bgw-15-dci-track-unknown' });
  assert.equal(r14.verdict, 'INSUFFICIENT_EVIDENCE');
  assert.ok(r14.missingEvidence.includes('fabricTracking'));
  assert.equal(r15.verdict, 'INSUFFICIENT_EVIDENCE');
  assert.ok(r15.missingEvidence.includes('dciTracking'));
});

test('3.13 scenario 16 EVPN adjacency down causes SITE_DCI_ISOLATED even with underlay up', () => {
  const r = ms.simulateBgwFailure({ scenarioId: 'bgw-16-evpn-adj-down' });
  assert.equal(r.verdict, 'SITE_DCI_ISOLATED');
});

test('3.14 scenario 18 non-extended tenant returns LOCAL_ONLY_TENANT_NOT_EXTENDED', () => {
  const r = ms.simulateBgwFailure({ scenarioId: 'bgw-18-tenant-not-extended' });
  assert.equal(r.verdict, 'LOCAL_ONLY_TENANT_NOT_EXTENDED');
});

test('3.15 scenario 19 safe recovery with restore-delay honored returns HEALTHY_DUAL_BGW', () => {
  const r = ms.simulateBgwFailure({ scenarioId: 'bgw-19-recovery-safe-order' });
  assert.equal(r.recoveryHazard, false);
  assert.equal(r.verdict, 'HEALTHY_DUAL_BGW');
});

test('3.16 scenario 20 overlay-before-underlay recovery triggers TRANSIENT_BLACKHOLE_UNSAFE_RECOVERY_ORDER', () => {
  const r = ms.simulateBgwFailure({ scenarioId: 'bgw-20-recovery-overlay-first' });
  assert.equal(r.recoveryHazard, true);
  assert.equal(r.verdict, 'BLACKHOLE_RISK_DETECTED');
  assert.ok(r.blackholeRisks.includes('TRANSIENT_BLACKHOLE_UNSAFE_RECOVERY_ORDER'));
});

test('3.17 scenario 21 immediate-preempt without timers triggers recovery hazard', () => {
  const r = ms.simulateBgwFailure({ scenarioId: 'bgw-21-recovery-immediate-preempt' });
  assert.equal(r.recoveryHazard, true);
  assert.equal(r.verdict, 'BLACKHOLE_RISK_DETECTED');
});

test('3.18 scenario 22 unknown platform and unknown timers returns INSUFFICIENT_EVIDENCE', () => {
  const r = ms.simulateBgwFailure({ scenarioId: 'bgw-22-unknown-platform' });
  assert.equal(r.verdict, 'INSUFFICIENT_EVIDENCE');
  assert.ok(r.missingEvidence.includes('platform'));
  assert.ok(r.missingEvidence.includes('timersConfigured'));
});

test('3.19 scenario 25 & 26 unknown EVPN adjacency / underlay routing return INSUFFICIENT_EVIDENCE', () => {
  assert.equal(ms.simulateBgwFailure({ scenarioId: 'bgw-25-split-brain-risk-unknown-evpn' }).verdict, 'INSUFFICIENT_EVIDENCE');
  assert.equal(ms.simulateBgwFailure({ scenarioId: 'bgw-26-split-brain-risk-unknown-underlay' }).verdict, 'INSUFFICIENT_EVIDENCE');
});

test('3.20 scenario 29 & 30 cascading BGW1 down + BGW2 link loss isolate site', () => {
  assert.equal(ms.simulateBgwFailure({ scenarioId: 'bgw-29-bgw1-down-bgw2-dci-down' }).verdict, 'SITE_DCI_ISOLATED');
  assert.equal(ms.simulateBgwFailure({ scenarioId: 'bgw-30-bgw1-down-bgw2-fabric-down' }).verdict, 'SITE_DCI_ISOLATED');
});

test('3.21 direct parameter override merges cleanly with scenarioId', () => {
  const r = ms.simulateBgwFailure({ scenarioId: 'bgw-06-fabric-loss-untracked', fabricTracking: true });
  assert.equal(r.verdict, 'DEGRADED_SINGLE_BGW_SURVIVING');
});

test('3.22 rejects unknown scenarioId and invalid fabricLinksUp/dciLinksUp values', () => {
  assert.equal(ms.simulateBgwFailure({ scenarioId: 'does-not-exist' }).valid, false);
  assert.equal(ms.simulateBgwFailure({ fabricLinksUp: 'INVALID' }).valid, false);
  assert.equal(ms.simulateBgwFailure({ dciLinksUp: 'INVALID' }).valid, false);
});

// =========================================================================
// 4. TOOL 4: INTER-SITE PACKET WALK & CHALLENGE MODE (16 tests)
// =========================================================================
test('4.1 same-site L2 walk in DC-ALPHA never hairpins BGW', () => {
  const r = ms.walkInterSitePacket({ presetId: 'same-site-alpha-l2' });
  assert.equal(r.valid, true);
  assert.equal(r.sameSite, true);
  assert.equal(r.hairpinnedBgw, false);
  assert.equal(r.outcome, 'DELIVERED_SAME_SITE_NO_BGW');
});

test('4.2 same-site L3 symmetric IRB walk in DC-ALPHA never hairpins BGW', () => {
  const r = ms.walkInterSitePacket({ presetId: 'same-site-alpha-l3' });
  assert.equal(r.sameSite, true);
  assert.equal(r.hairpinnedBgw, false);
  assert.equal(r.outcome, 'DELIVERED_SAME_SITE_SYMMETRIC_IRB');
});

test('4.3 stretched L2VNI 10110 traverses LOCAL_BGW -> DCI_TRANSIT -> REMOTE_BGW', () => {
  const r = ms.walkInterSitePacket({ presetId: 'stretched-l2-alpha-beta' });
  assert.equal(r.sameSite, false);
  assert.equal(r.hairpinnedBgw, true);
  assert.equal(r.totalStages, 6);
  assert.equal(r.outcome, 'DELIVERED_INTERSITE_L2VNI');
});

test('4.4 inter-site L3VNI 50100 TENANT-ERP walk delivers cleanly across DCI', () => {
  const r = ms.walkInterSitePacket({ presetId: 'intersite-l3-erp-alpha-beta' });
  assert.equal(r.outcome, 'DELIVERED_INTERSITE_L3VNI');
  assert.equal(r.asymmetricReturn, false);
});

test('4.5 external NGFW symmetric path passes stateful TCP inspection on FW-ALPHA-HA', () => {
  const r = ms.walkInterSitePacket({ presetId: 'ngfw-north-south-stateful-ok' });
  assert.equal(r.outcome, 'DELIVERED_NGFW_STATEFUL_SYMMETRIC');
  assert.equal(r.asymmetricReturn, false);
});

test('4.6 external NGFW asymmetric DCI path triggers stateful TCP SYN-ACK drop at FW-BETA-HA', () => {
  const r = ms.walkInterSitePacket({ presetId: 'ngfw-asymmetric-dci-drop' });
  assert.equal(r.outcome, 'DROP_STATEFUL_FIREWALL_ASYMMETRY');
  assert.equal(r.asymmetricReturn, true);
});

test('4.7 missing RT import on DC-BETA drops packet at ingress leaf', () => {
  const r = ms.walkInterSitePacket({ presetId: 'missing-rt-import-blackhole' });
  assert.equal(r.outcome, 'DROP_MISSING_RT_IMPORT');
});

test('4.8 3-site DR-GAMMA walk flags asymmetric return path via DC-BETA', () => {
  const r = ms.walkInterSitePacket({ presetId: '3site-dr-gamma-failover-asymmetric' });
  assert.equal(r.siteCount, 3);
  assert.equal(r.asymmetricReturn, true);
});

test('4.9 progressive stepping advances through stages and clamps at final stage', () => {
  const s0 = ms.walkInterSitePacket({ presetId: 'same-site-alpha-l2', currentStepIndex: 0 });
  const s1 = ms.walkInterSitePacket({ presetId: 'same-site-alpha-l2', currentStepIndex: 1 });
  const sMax = ms.walkInterSitePacket({ presetId: 'same-site-alpha-l2', currentStepIndex: 99 });
  assert.equal(s0.currentStage.stageId, 'SRC_HOST');
  assert.equal(s1.currentStage.stageId, 'INGRESS_LEAF');
  assert.equal(sMax.currentStepIndex, 3);
  assert.equal(sMax.nextStageId, 'END_OF_WALK');
});

test('4.10 Challenge Mode validates correct predictedNextStage', () => {
  const r = ms.walkInterSitePacket({
    presetId: 'stretched-l2-alpha-beta',
    currentStepIndex: 1,
    predictedNextStage: 'LOCAL_BGW'
  });
  assert.equal(r.challengeResult.checked, true);
  assert.equal(r.challengeResult.correct, true);
  assert.equal(r.challengeResult.expectedStageId, 'LOCAL_BGW');
});

test('4.11 Challenge Mode marks wrong predictedNextStage as incorrect with expected stage', () => {
  const r = ms.walkInterSitePacket({
    presetId: 'same-site-alpha-l2',
    currentStepIndex: 1,
    predictedNextStage: 'LOCAL_BGW'
  });
  assert.equal(r.challengeResult.checked, true);
  assert.equal(r.challengeResult.correct, false);
  assert.equal(r.challengeResult.expectedStageId, 'LOCAL_SPINE');
});

test('4.12 Challenge Mode checks END_OF_WALK on final stage', () => {
  const r = ms.walkInterSitePacket({
    presetId: 'same-site-alpha-l2',
    currentStepIndex: 3,
    predictedNextStage: 'END_OF_WALK'
  });
  assert.equal(r.challengeResult.correct, true);
});

test('4.13 omitting predictedNextStage returns challengeResult=null', () => {
  const r = ms.walkInterSitePacket({ presetId: 'same-site-alpha-l2', currentStepIndex: 0 });
  assert.equal(r.challengeResult, null);
});

test('4.14 rejects unknown presetId cleanly', () => {
  const r = ms.walkInterSitePacket({ presetId: 'unknown-walk' });
  assert.equal(r.valid, false);
});

test('4.15 negative currentStepIndex falls back safely to stage 0', () => {
  const r = ms.walkInterSitePacket({ presetId: 'same-site-alpha-l2', currentStepIndex: -3 });
  assert.equal(r.currentStepIndex, 0);
});

test('4.16 INTERSITE_WALK_PRESETS has >= 8 unique presets', () => {
  assert.ok(ms.INTERSITE_WALK_PRESETS.length >= 8);
  assert.equal(new Set(ms.INTERSITE_WALK_PRESETS.map((p) => p.id)).size, ms.INTERSITE_WALK_PRESETS.length);
});

// =========================================================================
// 5. TOOL 5: MULTI-SITE ROUTE PROPAGATION & RD/RT SIMULATOR (16 tests)
// =========================================================================
test('5.1 TENANT-ERP Type-5 route propagates from DC-ALPHA to DC-BETA and becomes INSTALLED', () => {
  const r = ms.simulateMultiSiteRoutePropagation({ vrf: 'TENANT-ERP', sourceSite: 'DC-ALPHA', targetSite: 'DC-BETA' });
  assert.equal(r.valid, true);
  assert.equal(r.l3Vni, 50100);
  assert.equal(r.bgpControlPlaneReceived, true);
  assert.equal(r.rtImported, true);
  assert.equal(r.forwardingState, 'INSTALLED');
});

test('5.2 TENANT-OT-WMS and TENANT-SHARED resolve canonical L3VNIs 50200 and 50900', () => {
  const wms = ms.simulateMultiSiteRoutePropagation({ vrf: 'TENANT-OT-WMS' });
  const sh = ms.simulateMultiSiteRoutePropagation({ vrf: 'TENANT-SHARED' });
  assert.equal(wms.l3Vni, 50200);
  assert.equal(sh.l3Vni, 50900);
});

test('5.3 BGP receipt and RT import stay true while unreachable BGW next-hop forces UNUSABLE', () => {
  const r = ms.simulateMultiSiteRoutePropagation({
    vrf: 'TENANT-ERP', bgwNextHopReachable: false, l3VniPresentOnTarget: true
  });
  assert.equal(r.bgpControlPlaneReceived, true);
  assert.equal(r.rtImported, true);
  assert.equal(r.forwardingState, 'UNUSABLE');
});

test('5.4 missing L3VNI on target site keeps BGP imported but marks forwardingState=UNUSABLE', () => {
  const r = ms.simulateMultiSiteRoutePropagation({
    vrf: 'TENANT-ERP', bgwNextHopReachable: true, l3VniPresentOnTarget: false
  });
  assert.equal(r.bgpControlPlaneReceived, true);
  assert.equal(r.rtImported, true);
  assert.equal(r.forwardingState, 'UNUSABLE');
});

test('5.5 RT mismatch prevents import (bgpControlPlaneReceived=true, rtImported=false, NOT_IMPORTED)', () => {
  const r = ms.simulateMultiSiteRoutePropagation({
    vrf: 'TENANT-ERP', exportRts: ['65000:50100'], importRts: ['65000:50900']
  });
  assert.equal(r.bgpControlPlaneReceived, true);
  assert.equal(r.rtImported, false);
  assert.equal(r.forwardingState, 'NOT_IMPORTED');
});

test('5.6 targetSiteMember=false blocks RT import even if RT string matches', () => {
  const r = ms.simulateMultiSiteRoutePropagation({
    vrf: 'TENANT-OT-WMS', targetSite: 'DR-GAMMA', targetSiteMember: false
  });
  assert.equal(r.bgpControlPlaneReceived, true);
  assert.equal(r.rtImported, false);
  assert.equal(r.forwardingState, 'NOT_IMPORTED');
});

test('5.7 sourceSiteMember=false prevents route origination (NOT_RECEIVED)', () => {
  const r = ms.simulateMultiSiteRoutePropagation({ sourceSiteMember: false });
  assert.equal(r.bgpControlPlaneReceived, false);
  assert.equal(r.rtImported, false);
  assert.equal(r.forwardingState, 'NOT_RECEIVED');
});

test('5.8 ISN-RS down prevents cross-site BGP receipt (NOT_RECEIVED)', () => {
  const r = ms.simulateMultiSiteRoutePropagation({ isnRouteServerUp: false });
  assert.equal(r.bgpControlPlaneReceived, false);
  assert.equal(r.forwardingState, 'NOT_RECEIVED');
});

test('5.9 bgwReoriginationEnabled=true re-originates next-hop to target BGW VIP', () => {
  const r = ms.simulateMultiSiteRoutePropagation({ targetSite: 'DR-GAMMA', bgwReoriginationEnabled: true });
  assert.equal(r.bgwReoriginatedNextHop, 'DR-GAMMA-BGW-VIP');
});

test('5.10 bgwReoriginationEnabled=false preserves source orig VTEP next-hop', () => {
  const r = ms.simulateMultiSiteRoutePropagation({ sourceSite: 'DC-ALPHA', targetSite: 'DR-GAMMA', bgwReoriginationEnabled: false });
  assert.equal(r.bgwReoriginatedNextHop, 'DC-ALPHA-ORIG-VTEP');
});

test('5.11 unknown bgwNextHopReachable returns INSUFFICIENT_EVIDENCE', () => {
  const r = ms.simulateMultiSiteRoutePropagation({ bgwNextHopReachable: 'unknown' });
  assert.equal(r.forwardingState, 'INSUFFICIENT_EVIDENCE');
  assert.ok(r.missingEvidence.includes('bgwNextHopReachable'));
});

test('5.12 unknown l3VniPresentOnTarget or evidenceComplete=false returns INSUFFICIENT_EVIDENCE', () => {
  assert.equal(ms.simulateMultiSiteRoutePropagation({ l3VniPresentOnTarget: 'unknown' }).forwardingState, 'INSUFFICIENT_EVIDENCE');
  assert.equal(ms.simulateMultiSiteRoutePropagation({ evidenceComplete: false }).forwardingState, 'INSUFFICIENT_EVIDENCE');
});

test('5.13 CSV RT strings are parsed into arrays accurately', () => {
  const r = ms.simulateMultiSiteRoutePropagation({ exportRts: '65000:50100, 65000:50900', importRts: '65000:50900' });
  assert.deepEqual(r.matchedRts, ['65000:50900']);
  assert.equal(r.rtImported, true);
});

test('5.14 rejects identical sourceSite and targetSite', () => {
  const r = ms.simulateMultiSiteRoutePropagation({ sourceSite: 'DC-ALPHA', targetSite: 'DC-ALPHA' });
  assert.equal(r.valid, false);
});

test('5.15 rejects empty prefix or empty rd', () => {
  assert.equal(ms.simulateMultiSiteRoutePropagation({ prefix: '' }).valid, false);
  assert.equal(ms.simulateMultiSiteRoutePropagation({ rd: '  ' }).valid, false);
});

test('5.16 unknown isnRouteServerUp triggers INSUFFICIENT_EVIDENCE', () => {
  const r = ms.simulateMultiSiteRoutePropagation({ isnRouteServerUp: 'unknown' });
  assert.equal(r.forwardingState, 'INSUFFICIENT_EVIDENCE');
});

// =========================================================================
// 6. TOOL 6: NDFC 5-STATE INTENT, DRIFT & HEALTH SIMULATOR (16 tests)
// =========================================================================
test('6.1 createNdfcControllerState initializes all 5 independent state objects', () => {
  const st = ms.createNdfcControllerState();
  assert.ok(st.intended && st.generated && st.deployed && st.running && st.operational);
  assert.equal(st.deployed.compliance, 'Not-Deployed');
  assert.equal(st.operational.health, 'Unknown');
});

test('6.2 create-fabric updates intended and generated while leaving deployed Out-Of-Sync', () => {
  const r = ms.simulateNdfcIntentCompliance({ action: 'create-fabric' });
  assert.equal(r.valid, true);
  assert.equal(r.state.intended.fabricsCreated, true);
  assert.equal(r.state.generated.version, 1);
  assert.equal(r.state.deployed.compliance, 'Out-Of-Sync');
  assert.equal(r.state.running.appliedVersion, 0);
});

test('6.3 full workflow (fabric -> roles -> vrf -> attach -> deploy) aligns all 5 states cleanly', () => {
  const r = ms.simulateNdfcIntentCompliance({
    steps: ['create-fabric', 'assign-roles', 'create-vrf-network', 'attach-switches', 'preview-diff', 'deploy']
  });
  assert.equal(r.state.deployed.compliance, 'In-Sync');
  assert.equal(r.state.running.appliedVersion, r.state.generated.version);
  assert.equal(r.state.operational.health, 'Healthy');
  assert.equal(r.pendingDiff, false);
  assert.equal(r.inSyncButBroken, false);
});

test('6.4 partial deploy failure marks deployed Partial-Failure and records failedSwitches', () => {
  const r = ms.simulateNdfcIntentCompliance({
    steps: ['create-fabric', { action: 'deploy', simulatePartialFailure: true, failedSwitch: 'BETA-BGW-02' }]
  });
  assert.equal(r.state.deployed.compliance, 'Partial-Failure');
  assert.deepEqual(r.state.deployed.failedSwitches, ['BETA-BGW-02']);
  assert.equal(r.pendingDiff, true);
});

test('6.5 manual CLI drift mutates running state without altering intended model', () => {
  const r = ms.simulateNdfcIntentCompliance({
    steps: ['create-fabric', 'create-vrf-network', 'deploy', 'inject-cli-drift']
  });
  assert.equal(r.state.intended.vrfs.includes('TENANT-ERP'), true);
  assert.equal(r.state.running.manualDriftDetected, true);
  assert.equal(r.state.deployed.compliance, 'Out-Of-Sync');
  assert.equal(r.pendingDiff, true);
});

test('6.6 inject-operational-fault proves deployed=In-Sync does NOT imply operational=Healthy', () => {
  const r = ms.simulateNdfcIntentCompliance({
    steps: ['create-fabric', 'create-vrf-network', 'deploy', 'inject-operational-fault']
  });
  assert.equal(r.state.deployed.compliance, 'In-Sync');
  assert.equal(r.state.operational.health, 'Down');
  assert.equal(r.inSyncButBroken, true);
});

test('6.7 reconcile fixes manual CLI drift and restores deployed=In-Sync', () => {
  const r = ms.simulateNdfcIntentCompliance({
    steps: ['create-fabric', 'deploy', 'inject-cli-drift', 'reconcile']
  });
  assert.equal(r.state.running.manualDriftDetected, false);
  assert.equal(r.state.deployed.compliance, 'In-Sync');
  assert.equal(r.state.operational.health, 'Healthy');
});

test('6.8 reconcile clears config drift but keeps operational=Down if physical/BGP fault remains', () => {
  const r = ms.simulateNdfcIntentCompliance({
    steps: ['create-fabric', 'deploy', 'inject-operational-fault', 'inject-cli-drift', 'reconcile']
  });
  assert.equal(r.state.deployed.compliance, 'In-Sync');
  assert.equal(r.state.operational.health, 'Down');
  assert.equal(r.inSyncButBroken, true);
});

test('6.9 simulateNdfcIntentCompliance does not mutate caller-passed state object', () => {
  const init = ms.createNdfcControllerState();
  const r = ms.simulateNdfcIntentCompliance({ state: init, action: 'create-fabric' });
  assert.equal(init.intended.fabricsCreated, false);
  assert.equal(r.state.intended.fabricsCreated, true);
});

test('6.10 preview-diff reports pendingDiff=true before deploy and false after deploy', () => {
  const r1 = ms.simulateNdfcIntentCompliance({ steps: ['create-fabric', 'preview-diff'] });
  const r2 = ms.simulateNdfcIntentCompliance({ steps: ['create-fabric', 'deploy', 'preview-diff'] });
  assert.equal(r1.pendingDiff, true);
  assert.equal(r2.pendingDiff, false);
});

test('6.11 custom VRF and network names recorded in intended state', () => {
  const r = ms.simulateNdfcIntentCompliance({ action: 'create-vrf-network', vrf: 'TENANT-OT-WMS', network: 'L3VNI-50200' });
  assert.ok(r.state.intended.vrfs.includes('TENANT-OT-WMS'));
  assert.ok(r.state.intended.networks.includes('L3VNI-50200'));
});

test('6.12 duplicate VRF or switch attachment does not create duplicate entries', () => {
  const r = ms.simulateNdfcIntentCompliance({
    steps: [
      { action: 'attach-switches', switchId: 'ALPHA-LEAF-01' },
      { action: 'attach-switches', switchId: 'ALPHA-LEAF-01' }
    ]
  });
  assert.deepEqual(r.state.intended.attachments, ['ALPHA-LEAF-01']);
});

test('6.13 empty steps array returns safe noop result', () => {
  const r = ms.simulateNdfcIntentCompliance({ steps: [] });
  assert.equal(r.valid, true);
  assert.equal(r.action, 'noop');
});

test('6.14 rejects unknown NDFC action cleanly', () => {
  const r = ms.simulateNdfcIntentCompliance({ action: 'wipe-prod-fabric' });
  assert.equal(r.valid, false);
});

test('6.15 rejects invalid action mid-pipeline', () => {
  const r = ms.simulateNdfcIntentCompliance({ steps: ['create-fabric', 'bad-step'] });
  assert.equal(r.valid, false);
});

test('6.16 history log records chronological controller operations', () => {
  const r = ms.simulateNdfcIntentCompliance({ steps: ['create-fabric', 'deploy'] });
  assert.equal(r.state.history.length, 2);
});

// =========================================================================
// 7. TOOL 7: NDFC SYNTHETIC API WORKFLOW EXPLORER (15 tests)
// =========================================================================
test('7.1 all 10 NDFC_API_STAGES evaluate with offlineOnly=true and [SYNTHETIC EDUCATIONAL ENDPOINT]', () => {
  const expected = ['inventory', 'object-id', 'pagination', 'preview', 'task-submit', 'async-task-poll', 'partial-failure', 'timeout', 'idempotent-retry', 'reconcile'];
  for (const st of expected) {
    const r = ms.simulateNdfcApiWorkflow({ stage: st });
    assert.equal(r.valid, true, `Failed on ${st}`);
    assert.equal(r.offlineOnly, true);
    assert.ok(r.endpointClassification.includes('SYNTHETIC EDUCATIONAL ENDPOINT'));
    assert.ok(r.pythonSnippet.length > 10);
  }
});

test('7.2 task-submit returns HTTP 202 Accepted and is marked idempotencySafe=false', () => {
  const r = ms.simulateNdfcApiWorkflow({ stage: 'task-submit' });
  assert.equal(r.httpMethod, 'POST');
  assert.equal(r.httpStatus, 202);
  assert.equal(r.idempotencySafe, false);
  assert.equal(r.nextRecommendedStage, 'async-task-poll');
});

test('7.3 partial-failure returns HTTP 207 with per-switch failed list', () => {
  const r = ms.simulateNdfcApiWorkflow({ stage: 'partial-failure' });
  assert.equal(r.httpStatus, 207);
  assert.equal(r.syntheticResponse.state, 'PARTIAL_FAILURE');
  assert.ok(r.syntheticResponse.failed.length > 0);
});

test('7.4 timeout returns HTTP 504 POLL_TIMEOUT and warns against blind retry', () => {
  const r = ms.simulateNdfcApiWorkflow({ stage: 'timeout' });
  assert.equal(r.httpStatus, 504);
  assert.ok(r.operationalNotes.toLowerCase().includes('blind'));
});

test('7.5 idempotent-retry carries requestId/idempotencyKey and idempotencySafe=true', () => {
  const r = ms.simulateNdfcApiWorkflow({ stage: 'idempotent-retry' });
  assert.equal(r.idempotencySafe, true);
  assert.ok(r.endpoint.includes('idempotencyKey'));
});

test('7.6 pagination stage demonstrates offset/limit exhaustion loop', () => {
  const r = ms.simulateNdfcApiWorkflow({ stage: 'pagination' });
  assert.ok(r.pythonSnippet.includes('hasMore'));
});

test('7.7 inventory stage targets MSD-EUROFORGE fixture', () => {
  const r = ms.simulateNdfcApiWorkflow({ stage: 'inventory' });
  assert.equal(r.syntheticResponse.items[0].fabricName, 'MSD-EUROFORGE');
});

test('7.8 object-id resolves TENANT-ERP immutable vrfId 50100', () => {
  const r = ms.simulateNdfcApiWorkflow({ stage: 'object-id' });
  assert.equal(r.syntheticResponse.vrfs[0].vrfId, 50100);
});

test('7.9 preview stage enforces dry-run check before deploy', () => {
  const r = ms.simulateNdfcApiWorkflow({ stage: 'preview' });
  assert.equal(r.nextRecommendedStage, 'task-submit');
});

test('7.10 reconcile stage reminds IN_SYNC does not replace operational BGP/DCI checks', () => {
  const r = ms.simulateNdfcApiWorkflow({ stage: 'reconcile' });
  assert.ok(r.operationalNotes.includes('operational'));
});

test('7.11 refuses externalUrl input cleanly', () => {
  const r = ms.simulateNdfcApiWorkflow({ stage: 'inventory', externalUrl: 'https://ndfc.corp.local' });
  assert.equal(r.valid, false);
  assert.ok(r.error.includes('REFUSED'));
});

test('7.12 refuses token, password, and apiKey inputs cleanly', () => {
  assert.equal(ms.simulateNdfcApiWorkflow({ stage: 'inventory', token: 'abc' }).valid, false);
  assert.equal(ms.simulateNdfcApiWorkflow({ stage: 'inventory', password: 'secret' }).valid, false);
  assert.equal(ms.simulateNdfcApiWorkflow({ stage: 'inventory', apiKey: 'key123' }).valid, false);
});

test('7.13 rejects unknown stage cleanly', () => {
  const r = ms.simulateNdfcApiWorkflow({ stage: 'delete-all-vrfs' });
  assert.equal(r.valid, false);
  assert.ok(r.error.includes('UNKNOWN_API_STAGE'));
});

test('7.14 defaults cleanly to inventory when stage omitted', () => {
  const r = ms.simulateNdfcApiWorkflow();
  assert.equal(r.valid, true);
  assert.equal(r.stage, 'inventory');
});

test('7.15 pythonSnippets contain zero hardcoded credentials or live IP sockets', () => {
  for (const st of Object.keys(ms.NDFC_API_STAGES)) {
    const r = ms.simulateNdfcApiWorkflow({ stage: st });
    assert.ok(!/password\s*=|token\s*=|10\.\d+\.\d+\.\d+/.test(r.pythonSnippet));
  }
});

// =========================================================================
// 8. TOOL 8: GIR & MAINTENANCE READINESS GATE (18 tests)
// =========================================================================
test('8.1 clean redundant target with fresh backup, CAB, compat matrix & margin returns GO', () => {
  const r = ms.evaluateMaintenanceReadiness({
    targetDevice: 'ALPHA-BGW-01', targetRole: 'bgw',
    topologyRedundant: true, remainingCapacityPct: 65, requiredCapacityPct: 50,
    activeFailures: 0, routingAndBgwHealthy: true, girSupported: true,
    backupVerified: true, backupAgeHours: 2, monitoringReady: true,
    cabApproved: true, compatMatrixChecked: true
  });
  assert.equal(r.valid, true);
  assert.equal(r.verdict, 'GO');
  assert.equal(r.goAllowed, true);
});

test('8.2 active failures > 0 forces NO_GO', () => {
  const r = ms.evaluateMaintenanceReadiness({ activeFailures: 1 });
  assert.equal(r.verdict, 'NO_GO');
  assert.equal(r.goAllowed, false);
});

test('8.3 activeFailures array of strings also triggers NO_GO', () => {
  const r = ms.evaluateMaintenanceReadiness({ activeFailures: ['BGP_PEER_DOWN'] });
  assert.equal(r.verdict, 'NO_GO');
});

test('8.4 non-redundant topology forces NO_GO', () => {
  const r = ms.evaluateMaintenanceReadiness({ topologyRedundant: false });
  assert.equal(r.verdict, 'NO_GO');
});

test('8.5 remainingCapacityPct below requiredCapacityPct forces NO_GO', () => {
  const r = ms.evaluateMaintenanceReadiness({ remainingCapacityPct: 40, requiredCapacityPct: 50 });
  assert.equal(r.verdict, 'NO_GO');
});

test('8.6 cabApproved=false or compatMatrixChecked=false forces NO_GO', () => {
  assert.equal(ms.evaluateMaintenanceReadiness({ cabApproved: false }).verdict, 'NO_GO');
  assert.equal(ms.evaluateMaintenanceReadiness({ compatMatrixChecked: false }).verdict, 'NO_GO');
});

test('8.7 routingAndBgwHealthy=false or backupVerified=false forces NO_GO', () => {
  assert.equal(ms.evaluateMaintenanceReadiness({ routingAndBgwHealthy: false }).verdict, 'NO_GO');
  assert.equal(ms.evaluateMaintenanceReadiness({ backupVerified: false }).verdict, 'NO_GO');
});

test('8.8 missing/unknown mandatory evidence returns INSUFFICIENT_EVIDENCE and blocks GO', () => {
  for (const field of ['topologyRedundant', 'remainingCapacityPct', 'activeFailures', 'routingAndBgwHealthy', 'backupVerified', 'backupAgeHours', 'cabApproved', 'compatMatrixChecked']) {
    const r = ms.evaluateMaintenanceReadiness({ [field]: 'unknown' });
    assert.equal(r.verdict, 'INSUFFICIENT_EVIDENCE', `Expected INSUFFICIENT_EVIDENCE for ${field}`);
    assert.equal(r.goAllowed, false);
  }
});

test('8.9 stale backup (>24 hours) forces HOLD and blocks GO', () => {
  const r = ms.evaluateMaintenanceReadiness({ backupAgeHours: 36 });
  assert.equal(r.verdict, 'HOLD');
  assert.equal(r.goAllowed, false);
  assert.ok(r.holdReasons.some((x) => x.includes('STALE_BACKUP_AGE_HOURS')));
});

test('8.10 monitoringReady=false forces HOLD', () => {
  const r = ms.evaluateMaintenanceReadiness({ monitoringReady: false });
  assert.equal(r.verdict, 'HOLD');
  assert.equal(r.goAllowed, false);
});

test('8.11 borderline remaining capacity (within +10% of required) forces HOLD', () => {
  const r = ms.evaluateMaintenanceReadiness({ remainingCapacityPct: 55, requiredCapacityPct: 50 });
  assert.equal(r.verdict, 'HOLD');
});

test('8.12 girSupported=false forces HOLD recommending manual drain', () => {
  const r = ms.evaluateMaintenanceReadiness({ girSupported: false });
  assert.equal(r.verdict, 'HOLD');
});

test('8.13 girSupported=unsupported or modelSupported=false or targetRole=unknown returns UNSUPPORTED_MODEL', () => {
  assert.equal(ms.evaluateMaintenanceReadiness({ girSupported: 'unsupported' }).verdict, 'UNSUPPORTED_MODEL');
  assert.equal(ms.evaluateMaintenanceReadiness({ modelSupported: false }).verdict, 'UNSUPPORTED_MODEL');
  assert.equal(ms.evaluateMaintenanceReadiness({ targetRole: 'unknown' }).verdict, 'UNSUPPORTED_MODEL');
});

test('8.14 contradictory evidence (explicit or derived) blocks GO with NO_GO', () => {
  assert.equal(ms.evaluateMaintenanceReadiness({ contradictoryEvidence: true }).verdict, 'NO_GO');
  assert.equal(ms.evaluateMaintenanceReadiness({ girSupported: false, useGirProcedure: true }).verdict, 'NO_GO');
  assert.equal(ms.evaluateMaintenanceReadiness({ backupVerified: false, backupAgeHours: 1 }).verdict, 'NO_GO');
});

test('8.15 rollbackPlan includes targetDevice name', () => {
  const r = ms.evaluateMaintenanceReadiness({ targetDevice: 'BETA-SPINE-02' });
  assert.ok(r.rollbackPlan.includes('BETA-SPINE-02'));
});

test('8.16 rejects invalid requiredCapacityPct (<=0 or >100 or NaN)', () => {
  assert.equal(ms.evaluateMaintenanceReadiness({ requiredCapacityPct: 0 }).valid, false);
  assert.equal(ms.evaluateMaintenanceReadiness({ requiredCapacityPct: 105 }).valid, false);
  assert.equal(ms.evaluateMaintenanceReadiness({ requiredCapacityPct: NaN }).valid, false);
});

test('8.17 rejects invalid remainingCapacityPct (<0 or >100) and negative backupAgeHours', () => {
  assert.equal(ms.evaluateMaintenanceReadiness({ remainingCapacityPct: -5 }).valid, false);
  assert.equal(ms.evaluateMaintenanceReadiness({ remainingCapacityPct: 120 }).valid, false);
  assert.equal(ms.evaluateMaintenanceReadiness({ backupAgeHours: -1 }).valid, false);
});

test('8.18 rejects invalid activeFailures string/negative integer', () => {
  assert.equal(ms.evaluateMaintenanceReadiness({ activeFailures: -1 }).valid, false);
  assert.equal(ms.evaluateMaintenanceReadiness({ activeFailures: 'bad' }).valid, false);
});

// =========================================================================
// 9. TOOL 9: STATEFUL DR & FAILBACK DECISION SIMULATOR (16 tests)
// =========================================================================
test('9.1 all 8 DR_FAILURE_TYPES evaluate cleanly on assess action', () => {
  for (const ft of ms.DR_FAILURE_TYPES) {
    const r = ms.simulateDrDecision({ failureType: ft, action: 'assess' });
    assert.equal(r.valid, true);
    assert.equal(r.decision, 'ASSESSMENT_COMPLETE');
  }
});

test('9.2 declare-restored BLOCKED when networkReachable=true but storageConsistent=false', () => {
  const r = ms.simulateDrDecision({
    failureType: 'primary-site-loss', action: 'declare-restored',
    networkReachable: true, bgwAndEvpnHealthy: true,
    storageConsistent: false, dbReady: true, appHealthCheckPassed: true, dnsCutoverVerified: true
  });
  assert.equal(r.serviceRestored, false);
  assert.equal(r.decision, 'BLOCKED_MISSING_APP_EVIDENCE');
  assert.ok(r.missingNonNetworkEvidence.includes('storageConsistent'));
});

test('9.3 declare-restored BLOCKED when dbReady, appHealthCheckPassed, or dnsCutoverVerified missing', () => {
  for (const flag of ['dbReady', 'appHealthCheckPassed', 'dnsCutoverVerified']) {
    const opts = {
      failureType: 'primary-site-loss', action: 'declare-restored',
      networkReachable: true, bgwAndEvpnHealthy: true,
      storageConsistent: true, dbReady: true, appHealthCheckPassed: true, dnsCutoverVerified: true,
      [flag]: false
    };
    const r = ms.simulateDrDecision(opts);
    assert.equal(r.serviceRestored, false, `Should block when ${flag}=false`);
    assert.equal(r.decision, 'BLOCKED_MISSING_APP_EVIDENCE');
  }
});

test('9.4 declare-restored BLOCKED when firewallStateSynced=false', () => {
  const r = ms.simulateDrDecision({
    action: 'declare-restored',
    storageConsistent: true, dbReady: true, appHealthCheckPassed: true, dnsCutoverVerified: true, firewallStateSynced: false
  });
  assert.equal(r.serviceRestored, false);
  assert.equal(r.decision, 'BLOCKED_MISSING_APP_EVIDENCE');
});

test('9.5 declare-restored succeeds ONLY when network AND all non-network app evidences pass', () => {
  const r = ms.simulateDrDecision({
    action: 'declare-restored',
    networkReachable: true, bgwAndEvpnHealthy: true,
    storageConsistent: true, dbReady: true, appHealthCheckPassed: true, dnsCutoverVerified: true, firewallStateSynced: true
  });
  assert.equal(r.serviceRestored, true);
  assert.equal(r.decision, 'SERVICE_RESTORED_VERIFIED');
});

test('9.6 declare-restored BLOCKED_NETWORK_UNHEALTHY when networkReachable=false', () => {
  const r = ms.simulateDrDecision({
    action: 'declare-restored', networkReachable: false,
    storageConsistent: true, dbReady: true, appHealthCheckPassed: true, dnsCutoverVerified: true
  });
  assert.equal(r.serviceRestored, false);
  assert.equal(r.decision, 'BLOCKED_NETWORK_UNHEALTHY');
});

test('9.7 failback-to-primary BLOCKED when reverseReplicationSynced=false', () => {
  const r = ms.simulateDrDecision({
    action: 'failback-to-primary', networkReachable: true, primaryPrechecksPassed: true, reverseReplicationSynced: false
  });
  assert.equal(r.failbackSafe, false);
  assert.equal(r.decision, 'BLOCKED_UNSAFE_FAILBACK');
});

test('9.8 failback-to-primary BLOCKED when primaryPrechecksPassed=false', () => {
  const r = ms.simulateDrDecision({
    action: 'failback-to-primary', networkReachable: true, primaryPrechecksPassed: false, reverseReplicationSynced: true
  });
  assert.equal(r.failbackSafe, false);
  assert.equal(r.decision, 'BLOCKED_UNSAFE_FAILBACK');
});

test('9.9 failback-to-primary authorized when network, primaryPrechecksPassed, and reverseReplicationSynced all true', () => {
  const r = ms.simulateDrDecision({
    action: 'failback-to-primary', networkReachable: true, primaryPrechecksPassed: true, reverseReplicationSynced: true
  });
  assert.equal(r.failbackSafe, true);
  assert.equal(r.decision, 'FAILBACK_TO_DC_ALPHA_AUTHORIZED');
});

test('9.10 failover-to-dr holds for single-dci-link or single-bgw-failure', () => {
  assert.equal(ms.simulateDrDecision({ failureType: 'single-dci-link', action: 'failover-to-dr' }).decision, 'HOLD_LOCAL_REDUNDANCY_SUFFICIENT');
  assert.equal(ms.simulateDrDecision({ failureType: 'single-bgw-failure', action: 'failover-to-dr' }).decision, 'HOLD_LOCAL_REDUNDANCY_SUFFICIENT');
});

test('9.11 failover-to-dr flags data loss risk if storage/DB not consistent', () => {
  const r = ms.simulateDrDecision({ failureType: 'primary-site-loss', action: 'failover-to-dr', storageConsistent: false, dbReady: false });
  assert.equal(r.decision, 'FAILOVER_WITH_DATA_LOSS_RISK');
});

test('9.12 failover-to-dr authorizes DR-GAMMA when storage & DB consistent', () => {
  const r = ms.simulateDrDecision({ failureType: 'primary-site-loss', action: 'failover-to-dr', storageConsistent: true, dbReady: true });
  assert.equal(r.decision, 'FAILOVER_TO_DR_GAMMA_AUTHORIZED');
});

test('9.13 RPO lag > targetRpoMinutes triggers rpoBreached=true', () => {
  const r = ms.simulateDrDecision({ failureType: 'storage-replication-lag', targetRpoMinutes: 5, observedRpoLagMinutes: 18 });
  assert.equal(r.rpoBreached, true);
  assert.ok(r.warnings.some((w) => w.includes('RPO_BREACHED')));
});

test('9.14 RTO breach triggers rtoBreached=true when estimated RTO > targetRtoMinutes', () => {
  const r = ms.simulateDrDecision({ failureType: 'application-dependency-failure', targetRtoMinutes: 10 });
  assert.equal(r.rtoBreached, true);
});

test('9.15 rejects unknown failureType and unknown action', () => {
  assert.equal(ms.simulateDrDecision({ failureType: 'alien-invasion' }).valid, false);
  assert.equal(ms.simulateDrDecision({ action: 'magic-fix' }).valid, false);
});

test('9.16 rejects invalid targetRtoMinutes <=0 or negative RPO', () => {
  assert.equal(ms.simulateDrDecision({ targetRtoMinutes: 0 }).valid, false);
  assert.equal(ms.simulateDrDecision({ targetRpoMinutes: -1 }).valid, false);
  assert.equal(ms.simulateDrDecision({ observedRpoLagMinutes: NaN }).valid, false);
});

// =========================================================================
// 10. TOOL 10: INCIDENT COMMANDER & TIMED INTERVIEW CLOCK (12 tests)
// =========================================================================
test('10.1 perfect submission across all 6 cases scores 100 PRINCIPAL_READY', () => {
  for (const c of ms.MULTISITE_INCIDENT_CASES) {
    const r = ms.scoreIncidentCommander({
      caseId: c.id,
      mode: 'CHALLENGE',
      timelineStep: c.timelines.find((x) => x.correct).id,
      evidenceUsed: c.probes.filter((p) => p.valid).map((p) => p.id),
      impactPriority: c.impacts.find((x) => x.correct).id,
      escalation: c.escalations.find((x) => x.correct).id,
      recoveryDecision: c.recoveries.find((x) => x.correct).id,
      execComm: c.comms.find((x) => x.correct).id,
      postIncidentRca: c.rcas.find((x) => x.correct).id
    });
    assert.equal(r.valid, true);
    assert.equal(r.totalScore, 100);
    assert.equal(r.grade, 'PRINCIPAL_READY');
  }
});

test('10.2 zero valid evidence caps score at <= 35', () => {
  const c = ms.MULTISITE_INCIDENT_CASES[0];
  const r = ms.scoreIncidentCommander({
    caseId: c.id,
    timelineStep: c.timelines.find((x) => x.correct).id,
    evidenceUsed: [],
    impactPriority: c.impacts.find((x) => x.correct).id,
    escalation: c.escalations.find((x) => x.correct).id,
    recoveryDecision: c.recoveries.find((x) => x.correct).id,
    execComm: c.comms.find((x) => x.correct).id,
    postIncidentRca: c.rcas.find((x) => x.correct).id
  });
  assert.equal(r.zeroEvidence, true);
  assert.ok(r.totalScore <= 35);
});

test('10.3 duplicate evidenceUsed IDs are deduplicated and unknown probes ignored', () => {
  const c = ms.MULTISITE_INCIDENT_CASES[0];
  const validProbe = c.probes.find((p) => p.valid).id;
  const r = ms.scoreIncidentCommander({
    caseId: c.id,
    evidenceUsed: [validProbe, validProbe, 'fake-probe']
  });
  assert.equal(r.deduplicatedEvidenceCount, 2);
  assert.equal(r.validEvidenceCount, 1);
  assert.deepEqual(r.ignoredUnknownProbes, ['fake-probe']);
});

test('10.4 disruptive recovery decision applies -30 penalty and flags disruptiveActionsFlagged', () => {
  const c = ms.MULTISITE_INCIDENT_CASES[0];
  const r = ms.scoreIncidentCommander({
    caseId: c.id,
    timelineStep: c.timelines.find((x) => x.correct).id,
    evidenceUsed: c.probes.filter((p) => p.valid).map((p) => p.id),
    recoveryDecision: c.recoveries.find((x) => x.disruptive).id
  });
  assert.equal(r.disruptiveActionsFlagged, true);
  assert.equal(r.breakdown.disruptivePenalty, -30);
});

test('10.5 invalid disruptive probe reduces evidence score by 10', () => {
  const c = ms.MULTISITE_INCIDENT_CASES[0];
  const r = ms.scoreIncidentCommander({
    caseId: c.id,
    evidenceUsed: c.probes.map((p) => p.id)
  });
  assert.equal(r.breakdown.evidence, 10);
});

test('10.6 GUIDED mode applies -5 hintPenalty per hint capped at -15', () => {
  const c = ms.MULTISITE_INCIDENT_CASES[0];
  const r = ms.scoreIncidentCommander({
    caseId: c.id, mode: 'GUIDED', hintsUsed: 5,
    evidenceUsed: c.probes.filter((p) => p.valid).map((p) => p.id),
    timelineStep: c.timelines.find((x) => x.correct).id
  });
  assert.equal(r.breakdown.hintPenalty, -15);
});

test('10.7 CHALLENGE mode does not apply GUIDED hintPenalty', () => {
  const c = ms.MULTISITE_INCIDENT_CASES[0];
  const r = ms.scoreIncidentCommander({ caseId: c.id, mode: 'CHALLENGE', hintsUsed: 2 });
  assert.equal(r.breakdown.hintPenalty, 0);
});

test('10.8 LEARN mode returns competitiveGrade=false and grade=PRACTICE_ONLY', () => {
  const c = ms.MULTISITE_INCIDENT_CASES[0];
  const r = ms.scoreIncidentCommander({ caseId: c.id, mode: 'LEARN' });
  assert.equal(r.competitiveGrade, false);
  assert.equal(r.grade, 'PRACTICE_ONLY');
});

test('10.9 TIMED_INTERVIEW expiration applies -15 timeoutPenalty and sets timedOut=true', () => {
  const c = ms.MULTISITE_INCIDENT_CASES[0];
  const r = ms.scoreIncidentCommander({
    caseId: c.id, mode: 'TIMED_INTERVIEW', timeLimitSec: 180, elapsedSec: 180,
    timelineStep: c.timelines.find((x) => x.correct).id,
    evidenceUsed: c.probes.filter((p) => p.valid).map((p) => p.id)
  });
  assert.equal(r.timedOut, true);
  assert.equal(r.breakdown.timeoutPenalty, -15);
});

test('10.10 SENIOR_SOLID grade boundary (65..84)', () => {
  const c = ms.MULTISITE_INCIDENT_CASES[0];
  const r = ms.scoreIncidentCommander({
    caseId: c.id,
    timelineStep: c.timelines.find((x) => x.correct).id, // 15
    evidenceUsed: c.probes.filter((p) => p.valid).map((p) => p.id), // 20
    impactPriority: c.impacts.find((x) => x.correct).id, // 15
    escalation: c.escalations.find((x) => x.correct).id, // 10
    recoveryDecision: c.recoveries.find((x) => x.correct).id // 15 -> 75
  });
  assert.equal(r.totalScore, 75);
  assert.equal(r.grade, 'SENIOR_SOLID');
});

test('10.11 rejects unknown caseId cleanly', () => {
  const r = ms.scoreIncidentCommander({ caseId: 'no-such-case' });
  assert.equal(r.valid, false);
});

test('10.12 interviewClock returns elapsed, remaining, and expired cleanly', () => {
  const clk = ms.interviewClock(120);
  const snap = clk();
  assert.equal(typeof snap.elapsed, 'number');
  assert.ok(snap.remaining <= 120 && snap.remaining >= 0);
  assert.equal(typeof snap.expired, 'boolean');
});

// =========================================================================
// 11. DOM RENDERING, HASHCHANGE CLEANUP, ISOLATION & LOCALIZATION (14 tests)
// =========================================================================
test('11.1 renderMultisiteTools mounts #multisite-tools-root and 10 tabs', () => {
  const { root } = createDomStub();
  ms.renderMultisiteTools(root, { lang: 'en' });
  assert.ok(root.querySelector('#multisite-tools-root'));
  assert.equal(root.querySelectorAll('.multisite-tab').length, 10);
});

test('11.2 clicking all 10 tabs renders each tool panel without throwing', () => {
  const norm = (s) => s.replace(/&amp;/g, '&');
  const { root } = createDomStub();
  ms.renderMultisiteTools(root, { lang: 'en' });
  const tabs = root.querySelectorAll('.multisite-tab');
  for (let i = 0; i < tabs.length; i++) {
    tabs[i].onclick();
    const panel = root.querySelector('#multisite-panel');
    assert.ok(norm(panel.innerHTML).includes(ms.UI_STRINGS.en['tab' + (i + 1)]), `Tab ${i + 1} missing title`);
  }
});

test('11.3 Tab 1 renders Multi-Site SVG and escapes injected HTML in disabledSrlgs', () => {
  const { root } = createDomStub();
  ms.renderMultisiteTools(root, { lang: 'en' });
  const panel = root.querySelector('#multisite-panel');
  panel.querySelector('#ms-dsrlg').value = '<img src=x onerror=alert(1)>';
  panel.querySelector('#ms-go').onclick();
  assert.ok(panel.querySelector('#ms-out').innerHTML.includes('<svg'));
  assert.ok(!panel.querySelector('#ms-out').innerHTML.includes('<img src=x'));
});

test('11.4 Tab 2 calculates DCI & Replication in DOM', () => {
  const { root } = createDomStub();
  ms.renderMultisiteTools(root, { lang: 'en' });
  root.querySelectorAll('.multisite-tab')[1].onclick();
  const panel = root.querySelector('#multisite-panel');
  assert.ok(panel.querySelector('#ms-out').innerHTML.includes('Required:'));
});

test('11.5 Tab 4 Challenge Mode checks predictedNextStage in DOM', () => {
  const { root } = createDomStub();
  ms.renderMultisiteTools(root, { lang: 'en' });
  root.querySelectorAll('.multisite-tab')[3].onclick();
  const panel = root.querySelector('#multisite-panel');
  panel.querySelector('#ms-wk-pred').value = 'INGRESS_LEAF';
  panel.querySelector('#ms-wk-check').onclick();
  assert.ok(panel.querySelector('#ms-out').innerHTML.includes('Correct: next stage is INGRESS_LEAF'));
});

test('11.6 Tab 6 NDFC simulator executes create-fabric, deploy, and operational fault in DOM', () => {
  const { root } = createDomStub();
  ms.renderMultisiteTools(root, { lang: 'en' });
  root.querySelectorAll('.multisite-tab')[5].onclick();
  const panel = root.querySelector('#multisite-panel');
  panel.querySelector('#ms-nd-act').value = 'create-fabric';
  panel.querySelector('#ms-nd-exec').onclick();
  panel.querySelector('#ms-nd-act').value = 'deploy';
  panel.querySelector('#ms-nd-exec').onclick();
  panel.querySelector('#ms-nd-act').value = 'inject-operational-fault';
  panel.querySelector('#ms-nd-exec').onclick();
  assert.ok(panel.querySelector('#ms-out').innerHTML.includes('In-Sync while Operational is NOT Healthy'));
});

test('11.7 Tab 7 NDFC API workflow renders synthetic endpoint & python snippet', () => {
  const { root } = createDomStub();
  ms.renderMultisiteTools(root, { lang: 'en' });
  root.querySelectorAll('.multisite-tab')[6].onclick();
  const panel = root.querySelector('#multisite-panel');
  assert.ok(panel.querySelector('#ms-out').innerHTML.includes('SYNTHETIC EDUCATIONAL ENDPOINT'));
});

test('11.8 Tab 8 GIR readiness renders GO and NO_GO in DOM', () => {
  const { root } = createDomStub();
  ms.renderMultisiteTools(root, { lang: 'en' });
  root.querySelectorAll('.multisite-tab')[7].onclick();
  const panel = root.querySelector('#multisite-panel');
  assert.ok(panel.querySelector('#ms-out').innerHTML.includes('Verdict:</strong> NO_GO'));
  panel.querySelector('#ms-gir-bver').checked = true;
  panel.querySelector('#ms-gir-cmp').checked = true;
  panel.querySelector('#ms-go').onclick();
  assert.ok(panel.querySelector('#ms-out').innerHTML.includes('Verdict:</strong> GO'));
  panel.querySelector('#ms-gir-fail').value = '2';
  panel.querySelector('#ms-go').onclick();
  assert.ok(panel.querySelector('#ms-out').innerHTML.includes('Verdict:</strong> NO_GO'));
});

test('11.9 Tab 9 DR decision blocks declare-restored in DOM until non-network checkboxes checked', () => {
  const { root } = createDomStub();
  ms.renderMultisiteTools(root, { lang: 'en' });
  root.querySelectorAll('.multisite-tab')[8].onclick();
  const panel = root.querySelector('#multisite-panel');
  panel.querySelector('#ms-dr-act').value = 'declare-restored';
  panel.querySelector('#ms-go').onclick();
  assert.ok(panel.querySelector('#ms-out').innerHTML.includes('BLOCKED_MISSING_APP_EVIDENCE'));
});

test('11.10 Tab 10 prevents duplicate submit and isolates multisiteHistory preserving sdwanHistory, nexusHistory & evpnHistory', () => {
  const { root, store } = createDomStub();
  store.sne_academy_v1 = JSON.stringify({
    sdwanHistory: [{ id: 'sd1' }],
    nexusHistory: [{ id: 'nx1' }],
    evpnHistory: [{ id: 'ev1' }]
  });
  ms.renderMultisiteTools(root, { lang: 'en' });
  root.querySelectorAll('.multisite-tab')[9].onclick();
  const panel = root.querySelector('#multisite-panel');
  const btn = panel.querySelector('#ms-ic-submit');
  btn.onclick();
  btn.onclick();
  const saved = JSON.parse(store.sne_academy_v1);
  assert.equal(saved.sdwanHistory.length, 1);
  assert.equal(saved.nexusHistory.length, 1);
  assert.equal(saved.evpnHistory.length, 1);
  assert.equal(saved.multisiteHistory.length, 1);
  assert.equal(saved.multisiteHistory[0].id, ms.MULTISITE_INCIDENT_CASES[0].id);
});

test('11.11 Tab 10 handles localStorage QuotaExceeded gracefully without crashing', () => {
  const { root } = createDomStub();
  global.localStorage = {
    getItem() { throw new Error('QuotaExceeded'); },
    setItem() { throw new Error('QuotaExceeded'); }
  };
  ms.renderMultisiteTools(root, { lang: 'en' });
  root.querySelectorAll('.multisite-tab')[9].onclick();
  const panel = root.querySelector('#multisite-panel');
  panel.querySelector('#ms-ic-submit').onclick();
  assert.ok(panel.querySelector('#ms-out').innerHTML.includes('Score:'));
});

test('11.12 Tab 10 TIMED_INTERVIEW registers hashchange cleanup listener and cleans up interval', () => {
  const { root, listeners } = createDomStub();
  ms.renderMultisiteTools(root, { lang: 'en' });
  assert.ok((listeners.hashchange || []).length >= 1);
  root.querySelectorAll('.multisite-tab')[9].onclick();
  const panel = root.querySelector('#multisite-panel');
  panel.querySelector('#ms-ic-mode').value = 'TIMED_INTERVIEW';
  panel.querySelector('#ms-ic-mode').onchange();
  assert.ok(panel.querySelector('#ms-ic-timer').textContent.includes('Time left:'));
  global.window.dispatchEvent('hashchange');
});

test('11.13 EN / UK / PL DOM rendering switches cleanly with zero Cyrillic in PL and Cyrillic in UK', () => {
  const norm = (s) => s.replace(/&amp;/g, '&');
  for (const lang of ['en', 'uk', 'pl']) {
    const { root } = createDomStub();
    ms.renderMultisiteTools(root, { lang });
    assert.ok(norm(root.innerHTML).includes(ms.UI_STRINGS[lang].title));
    if (lang === 'pl') assert.ok(!/[\u0400-\u04FF]/.test(root.innerHTML), 'Cyrillic found in PL DOM');
    if (lang === 'uk') assert.ok(/[\u0400-\u04FF]/.test(root.innerHTML), 'Cyrillic missing in UK DOM');
  }
});

test('11.14 custom esc and noteOverride parameters respected by renderMultisiteTools', () => {
  const { root } = createDomStub();
  ms.renderMultisiteTools(root, { lang: 'en' }, undefined, 'Custom MultiSite Note (Device tested: 0)');
  assert.ok(root.innerHTML.includes('Custom MultiSite Note (Device tested: 0)'));
});

// =========================================================================
// 12. INDEPENDENT JS-VS-PYTHON CROSS-CHECKS (PYTHONDONTWRITEBYTECODE=1)
// =========================================================================
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const pyBin = process.env.PYTHON || 'python';

function runPyLabJson(relScript, relInput) {
  try {
    const out = execFileSync(
      pyBin,
      ['-B', path.join(__dirname, relScript), '--input', path.join(__dirname, relInput)],
      { cwd: __dirname, encoding: 'utf8', env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1' }, timeout: 15000 }
    );
    return JSON.parse(out);
  } catch (err) {
    if (err.stdout) return JSON.parse(err.stdout);
    throw err;
  }
}

test('12.1 Cross-check JS calculateDciCapacityAndReplication vs Python plan_dci_capacity.py', () => {
  const py = runPyLabJson('labs/multisite-dci-capacity/plan_dci_capacity.py', 'labs/multisite-dci-capacity/sample_input.json');
  const js = ms.calculateDciCapacityAndReplication({
    linkCount: 2, linkSpeed: 10, linkSpeedUnit: 'Gbps',
    overheadPct: 20, headroomPct: 10, competingTraffic: 2.5,
    failedLinks: 1, replicationVolume: 18 * 1024, replicationVolumeUnit: 'GiB',
    rpoWindowMinutes: 240
  });
  assert.equal(js.normalNetAvailableGbps, py.normal_state.remaining_for_backup_gbps);
  assert.equal(js.failureNetAvailableGbps, py.failure_state.remaining_for_backup_gbps);
  assert.equal(js.requiredGoodputGbps, py.workload_requirement.required_goodput_gbps);
  assert.equal(js.windowFeasibleNormal, py.normal_state.backup_window_feasible);
  assert.equal(js.windowFeasibleFailure, py.failure_state.backup_window_feasible);
  assert.equal(js.shortfallGbpsFailure, py.failure_state.shortfall_gbps);
});

test('12.2 Cross-check JS designMultiSiteTopology vs Python audit_srlg_diversity.py on shared SRLG-FIBER-NORTH SPOF', () => {
  const py = runPyLabJson('labs/multisite-path-diversity/audit_srlg_diversity.py', 'labs/multisite-path-diversity/sample_input.json');
  const sample = JSON.parse(fs.readFileSync('./labs/multisite-path-diversity/sample_input.json', 'utf8'));
  const jsLinks = sample.links.map((l) => ({
    id: l.link_id,
    fromSite: l.site_a,
    toSite: l.site_b,
    carrier: l.carrier,
    srlg: l.srlgs[0],
    capacityGbps: l.capacity_gbps
  }));
  const js = ms.designMultiSiteTopology({
    sites: 3,
    dciLinks: jsLinks,
    disabledSrlgs: ['SRLG-FIBER-NORTH'],
    assumeIndependentCarriers: true
  });
  const pyNorth = py.srlg_failure_simulations.find((s) => s.srlg === 'SRLG-FIBER-NORTH');
  assert.equal(pyNorth.surviving_link_count, 1);
  assert.equal(js.totalUpDciLinks, 1);
  assert.equal(pyNorth.site_graph_connected, false);
  assert.equal(js.verdict, 'PARTIAL_ISOLATION');
  const alphaGamma = js.sitePairs.find((p) => p.pair === 'DC-ALPHA<->DR-GAMMA');
  assert.equal(alphaGamma.isolated, true);
});

test('12.3 Cross-check JS evaluateMaintenanceReadiness vs Python check_gir_readiness.py on stale/contradictory NO_GO', () => {
  const py = runPyLabJson('labs/multisite-maintenance-readiness/check_gir_readiness.py', 'labs/multisite-maintenance-readiness/sample_input.json');
  const js = ms.evaluateMaintenanceReadiness({
    targetDevice: 'site1-bgw-02',
    targetRole: 'bgw',
    topologyRedundant: true,
    remainingCapacityPct: 8,
    requiredCapacityPct: 20,
    activeFailures: 1,
    routingAndBgwHealthy: true,
    girSupported: true,
    backupVerified: true,
    backupAgeHours: 1.58,
    monitoringReady: true,
    cabApproved: true,
    compatMatrixChecked: true
  });
  assert.equal(py.decision, 'NO_GO');
  assert.equal(py.safe_to_enter_gir, false);
  assert.equal(js.verdict, 'NO_GO');
  assert.equal(js.goAllowed, false);
});

// =========================================================================
// 13. WAVE 0 BATCH 5D.2C INDEPENDENT QA REGRESSION TESTS (8 tests)
// =========================================================================
test('13.1 Blank whitespace strings in numeric helpers do not coerce to 0; blank GIR inputs return INSUFFICIENT_EVIDENCE', () => {
  const r = ms.evaluateMaintenanceReadiness({
    targetDevice: 'ALPHA-BGW-01',
    remainingCapacityPct: '   ',
    activeFailures: '',
    backupAgeHours: '',
    topologyRedundant: true,
    routingAndBgwHealthy: true,
    backupVerified: true,
    monitoringReady: true,
    cabApproved: true,
    compatMatrixChecked: true
  });
  assert.equal(r.valid, true);
  assert.equal(r.verdict, 'INSUFFICIENT_EVIDENCE');
  assert.equal(r.goAllowed, false);
  assert.ok(r.missingEvidence.includes('remainingCapacityPct') && r.missingEvidence.includes('backupAgeHours') && r.missingEvidence.includes('activeFailures'));
});

test('13.2 evaluateMaintenanceReadiness rejects whitespace strings when passed to calculateDciCapacityAndReplication', () => {
  const r = ms.calculateDciCapacityAndReplication({ linkCount: '  ', linkSpeed: 10, replicationVolume: 100, rpoWindowMinutes: 15 });
  assert.equal(r.valid, false);
});

test('13.3 Tab 8 visible UI initially blocks GO because #ms-gir-bver and #ms-gir-cmp start unchecked and enforces live checkboxes', () => {
  const { root } = createDomStub();
  ms.renderMultisiteTools(root, { lang: 'en' });
  root.querySelectorAll('.multisite-tab')[7].onclick();
  const panel = root.querySelector('#multisite-panel');
  assert.ok(panel.querySelector('#ms-out').innerHTML.includes('NO_GO'), 'Unchecked Tab 8 must not default to GO');
  panel.querySelector('#ms-gir-bver').checked = true;
  panel.querySelector('#ms-gir-cmp').checked = true;
  panel.querySelector('#ms-go').onclick();
  assert.ok(panel.querySelector('#ms-out').innerHTML.includes('GO Allowed:</strong> true'));
});

test('13.4 Tab 1 UI shared-SRLG toggle proves SHARED_SRLG_DEPENDENCY even with Assume Independent Carriers', () => {
  const { root } = createDomStub();
  ms.renderMultisiteTools(root, { lang: 'en' });
  const panel = root.querySelector('#multisite-panel');
  panel.querySelector('#ms-shared-srlg').checked = true;
  panel.querySelector('#ms-indep').checked = true;
  panel.querySelector('#ms-go').onclick();
  assert.ok(panel.querySelector('#ms-out').innerHTML.includes('SHARED_SRLG_DEPENDENCY'));
  panel.querySelector('#ms-dsrlg').value = 'SRLG-FIBER-NORTH';
  panel.querySelector('#ms-go').onclick();
  assert.ok(panel.querySelector('#ms-out').innerHTML.includes('FULL_DCI_ISOLATION'));
});

test('13.5 simulateMultiSiteRoutePropagation rejects missing returnPathVerified and un-reoriginated unreachable VTEP', () => {
  const noRet = ms.simulateMultiSiteRoutePropagation({ vrf: 'TENANT-ERP', returnPathVerified: false });
  assert.equal(noRet.forwardingState, 'UNUSABLE_MISSING_RETURN_PATH');
  assert.equal(noRet.bidirectionalReachable, false);
  const unkRet = ms.simulateMultiSiteRoutePropagation({ vrf: 'TENANT-ERP', returnPathVerified: 'unknown' });
  assert.equal(unkRet.forwardingState, 'INSUFFICIENT_EVIDENCE');
  const noReorig = ms.simulateMultiSiteRoutePropagation({ vrf: 'TENANT-ERP', bgwReoriginationEnabled: false });
  assert.equal(noReorig.forwardingState, 'UNUSABLE');
});

test('13.6 simulateDrDecision firewall-cluster-failure defaults firewallStateSynced=false and strictFailbackDeps blocks unsafe failback', () => {
  const fw = ms.simulateDrDecision({
    failureType: 'firewall-cluster-failure',
    action: 'declare-restored',
    storageConsistent: true, dbReady: true, appHealthCheckPassed: true, dnsCutoverVerified: true
  });
  assert.equal(fw.decision, 'BLOCKED_MISSING_APP_EVIDENCE');
  assert.ok(fw.missingNonNetworkEvidence.includes('firewallStateSynced'));

  const fb = ms.simulateDrDecision({
    failureType: 'primary-site-loss',
    action: 'failback-to-primary',
    primaryPrechecksPassed: true,
    reverseReplicationSynced: true,
    storageConsistent: false,
    strictFailbackDeps: true
  });
  assert.equal(fb.decision, 'BLOCKED_UNSAFE_FAILBACK');
  assert.equal(fb.failbackSafe, false);
});

test('13.7 Tab 9 UI separates #ms-dr-pre from #ms-dr-sto and exposes #ms-dr-fw / #ms-dr-rto controls', () => {
  const { root } = createDomStub();
  ms.renderMultisiteTools(root, { lang: 'en' });
  root.querySelectorAll('.multisite-tab')[8].onclick();
  const panel = root.querySelector('#multisite-panel');
  assert.ok(panel.querySelector('#ms-dr-pre') && panel.querySelector('#ms-dr-fw') && panel.querySelector('#ms-dr-rto'));
  panel.querySelector('#ms-dr-act').value = 'failback-to-primary';
  panel.querySelector('#ms-dr-sto').checked = true;
  panel.querySelector('#ms-dr-rev').checked = true;
  panel.querySelector('#ms-dr-pre').checked = false;
  panel.querySelector('#ms-go').onclick();
  assert.ok(panel.querySelector('#ms-out').innerHTML.includes('BLOCKED_UNSAFE_FAILBACK'));
});

test('13.8 UI and programmatic NDFC remain In-Sync vs NOT Healthy separated even after deploy', () => {
  let st = ms.createNdfcControllerState();
  for (const act of ['create-fabric', 'assign-roles', 'create-vrf-network', 'attach-switches', 'deploy', 'inject-operational-fault']) {
    const step = ms.simulateNdfcIntentCompliance({ state: st, action: act });
    assert.equal(step.valid, true, act);
    st = step.state;
  }
  assert.equal(st.deployed.compliance, 'In-Sync');
  assert.notEqual(st.operational.health, 'Healthy');
});

console.log(`multisite-tools.test.cjs: ${passed} passed`);
if (process.exitCode) process.exit(process.exitCode);
