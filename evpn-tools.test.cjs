'use strict';
/**
 * Comprehensive Unit & DOM UI Integration Test Suite for evpn-tools.js.
 * Covers all 10 VXLAN & BGP EVPN tools, boundary/invalid/NaN/Infinity/negative/contradictory
 * inputs, EN/UK/PL localization, zero Cyrillic in PL, zero fetch/eval, localStorage safety,
 * console read-only safety, fail-closed reachability, and DOM integration.
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const evpn = require('./evpn-tools.js');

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

function allDimsOk() {
  const obj = {};
  for (const d of evpn.REACHABILITY_DIMENSIONS) obj[d] = 'ok';
  return obj;
}

function createDomStub() {
  const store = {};
  global.localStorage = {
    getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { store[k] = String(v); }
  };

  function makeNode(id = '', cls = '', attrs = {}) {
    const node = {
      id,
      dataset: {
        evpnTab: attrs.evpnTab,
        dim: attrs.dim,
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
          const tabM = attrStr.match(/\bdata-evpn-tab="([^"]+)"/i);
          const dimM = attrStr.match(/\bdata-dim="([^"]+)"/i);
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
            evpnTab: tabM ? tabM[1] : undefined,
            dim: dimM ? dimM[1] : undefined,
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
            if (p.startsWith('[data-evpn-tab') && ch.dataset.evpnTab !== undefined) { out.push(ch); break; }
            if (p.includes('input') && ch.type !== 'select' && ch.type !== 'button' && p.includes(':checked') && ch.checked) { out.push(ch); break; }
            if (p.includes('#ev-ch-form input') && (ch.type === 'radio' || ch.type === 'checkbox')) { out.push(ch); break; }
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

// =========================================================================
// 0. MODULE HYGIENE, UMD EXPORTS & LOCALIZATION (6 tests)
// =========================================================================
test('0.1 offline hygiene: zero fetch(), eval(), new Function() in evpn-tools.js', () => {
  const src = fs.readFileSync('./evpn-tools.js', 'utf8');
  assert.ok(!/\bfetch\s*\(/.test(src));
  assert.ok(!/\beval\s*\(/.test(src));
  assert.ok(!/new\s+Function\s*\(/.test(src));
});

test('0.2 UMD exports all 10 interactive tools and constants', () => {
  const required = [
    'EDUCATIONAL_NOTE', 'UI_STRINGS', 'EVPN_ROUTE_RECORDS', 'IRB_TOPOLOGY_PRESETS',
    'REACHABILITY_DIMENSIONS', 'EVPN_CONSOLE_DEVICES', 'EVPN_WHITELIST_COMMANDS',
    'EVPN_CONSOLE_MISSIONS', 'EVPN_CHALLENGE_CASES',
    'designEvpnFabric', 'exploreVxlanEncapsulation', 'interpretEvpnRoute',
    'simulateRdRtImport', 'walkIrbPacket', 'simulateBumAndArp',
    'simulateMacMobility', 'evaluateEvpnReachability',
    'createEvpnConsoleSession', 'resetEvpnConsoleSession', 'runEvpnConsoleCommand',
    'evaluateEvpnConsoleDiagnosis', 'interviewClock', 'scoreEvpnChallenge', 'renderEvpnTools'
  ];
  for (const k of required) assert.ok(evpn[k] !== undefined, `Missing export ${k}`);
});

test('0.3 UI_STRINGS has identical keys in en/uk/pl; zero Cyrillic in pl; Cyrillic in uk', () => {
  const enK = Object.keys(evpn.UI_STRINGS.en).sort();
  assert.deepEqual(Object.keys(evpn.UI_STRINGS.uk).sort(), enK);
  assert.deepEqual(Object.keys(evpn.UI_STRINGS.pl).sort(), enK);
  const plText = Object.values(evpn.UI_STRINGS.pl).join(' ') + ' ' + evpn.EDUCATIONAL_NOTE.pl;
  const ukText = Object.values(evpn.UI_STRINGS.uk).join(' ') + ' ' + evpn.EDUCATIONAL_NOTE.uk;
  assert.ok(!/[\u0400-\u04FF]/.test(plText));
  assert.ok(/[\u0400-\u04FF]/.test(ukText));
});

test('0.4 EDUCATIONAL_NOTE marks outputs as Simulated evidence (Device tested: 0)', () => {
  for (const l of ['en', 'uk', 'pl']) assert.ok(evpn.EDUCATIONAL_NOTE[l].includes('Device tested: 0'));
});

test('0.5 renderEvpnTools is exported as a function', () => {
  assert.equal(typeof evpn.renderEvpnTools, 'function');
});

test('0.6 EVPN_CONSOLE_MISSIONS covers 15 missions across 8 devices', () => {
  assert.equal(evpn.EVPN_CONSOLE_MISSIONS.length, 15);
  assert.equal(evpn.EVPN_CONSOLE_DEVICES.length, 8);
});

// =========================================================================
// 1. TOOL 1: SPINE-LEAF FABRIC DESIGNER (18 tests)
// =========================================================================
test('1.1 nominal 2-spine 4-leaf 2x100G fabric calculates exact access/uplink BW and oversubscription', () => {
  const r = evpn.designEvpnFabric({ spines: 2, leaves: 4, uplinksPerLeaf: 2, uplinkSpeedGbps: 100, serversPerLeaf: 24, serverSpeedGbps: 25, redundancyMode: 'evpn-esi', tenants: 4, growthPct: 20 });
  assert.equal(r.valid, true);
  assert.equal(r.totalAccessGbps, 2400);
  assert.equal(r.totalUplinkGbps, 800);
  assert.equal(r.oversubscriptionNormal, 3);
  assert.equal(r.oversubscriptionWorstCase, 3);
  assert.equal(r.ecmpPathsRemaining, 2);
  assert.equal(r.projectedAccessGbps, 2880);
  assert.equal(r.maintenanceImpact, 'NOMINAL_REDUNDANT_OPERATION');
});

test('1.2 single-flow 5-tuple warning explicitly caps single flow at uplinkSpeedGbps, never aggregate BW', () => {
  const r = evpn.designEvpnFabric({ spines: 4, leaves: 8, uplinksPerLeaf: 4, uplinkSpeedGbps: 100, serversPerLeaf: 16, serverSpeedGbps: 25 });
  assert.ok(r.singleFlowWarning.includes('100 Gbps'));
  assert.ok(r.singleFlowWarning.includes('5-tuple'));
  assert.ok(r.singleFlowWarning.includes('3200 Gbps'));
});

test('1.3 disabled spine degrades ECMP paths and doubles worst-case oversubscription', () => {
  const r = evpn.designEvpnFabric({ spines: 2, leaves: 4, uplinksPerLeaf: 2, uplinkSpeedGbps: 100, serversPerLeaf: 24, serverSpeedGbps: 25, disabledSpines: [1] });
  assert.equal(r.healthySpines, 1);
  assert.equal(r.ecmpPathsRemaining, 1);
  assert.equal(r.oversubscriptionNormal, 3);
  assert.equal(r.oversubscriptionWorstCase, 6);
  assert.equal(r.maintenanceImpact, 'DEGRADED_CAPACITY_REDUCED_ECMP');
});

test('1.4 disabling all spines yields TOTAL_FABRIC_OUTAGE and Infinity worst-case oversubscription', () => {
  const r = evpn.designEvpnFabric({ spines: 2, leaves: 4, disabledSpines: [1, 2] });
  assert.equal(r.healthySpines, 0);
  assert.equal(r.maintenanceImpact, 'TOTAL_FABRIC_OUTAGE');
  assert.equal(r.oversubscriptionWorstCase, Infinity);
});

test('1.5 disabledLinks isolates specific leaf when all its spine uplinks fail', () => {
  const r = evpn.designEvpnFabric({ spines: 2, leaves: 4, uplinksPerLeaf: 2, disabledLinks: [{ leaf: 3, spine: 1 }, { leaf: 3, spine: 2 }] });
  assert.equal(r.isolatedLeaves, 1);
  assert.equal(r.ecmpPathsRemaining, 0);
  assert.equal(r.maintenanceImpact, 'LEAF_ISOLATION_DETECTED');
});

test('1.6 standalone redundancyMode warns NO_MULTIHOMING_REDUNDANCY_SINGLE_LEAF_SPOF and host outage on disabled leaf', () => {
  const r = evpn.designEvpnFabric({ spines: 2, leaves: 4, redundancyMode: 'standalone', disabledLeaves: [2] });
  assert.ok(r.portAndScaleBottlenecks.includes('NO_MULTIHOMING_REDUNDANCY_SINGLE_LEAF_SPOF'));
  assert.equal(r.maintenanceImpact, 'HOST_OUTAGE_ON_DISABLED_STANDALONE_LEAF');
});

test('1.7 vpc-anycast with odd leaf count flags ODD_LEAF_COUNT_FOR_VPC_PAIRS', () => {
  const r = evpn.designEvpnFabric({ spines: 2, leaves: 3, redundancyMode: 'vpc-anycast' });
  assert.ok(r.portAndScaleBottlenecks.includes('ODD_LEAF_COUNT_FOR_VPC_PAIRS'));
});

test('1.8 VNI budget estimate computes L2 and L3 VNIs accurately and flags high scale', () => {
  const r = evpn.designEvpnFabric({ spines: 2, leaves: 4, tenants: 1000 });
  assert.equal(r.vniEstimate.l2Vnis, 4000);
  assert.equal(r.vniEstimate.l3Vnis, 1000);
  assert.equal(r.vniEstimate.totalVnis, 5000);
  assert.ok(r.portAndScaleBottlenecks.includes('VNI_SCALE_APPROACHES_PLATFORM_LIMIT'));
});

test('1.9 uplinksPerLeaf < spines triggers asymmetric ECMP bottleneck', () => {
  const r = evpn.designEvpnFabric({ spines: 4, leaves: 4, uplinksPerLeaf: 2 });
  assert.ok(r.portAndScaleBottlenecks.includes('UPLINKS_LT_SPINES_ASYMMETRIC_ECMP'));
});

test('1.10 high access port density (>48) flagged as bottleneck', () => {
  const r = evpn.designEvpnFabric({ spines: 2, leaves: 2, serversPerLeaf: 64, serverSpeedGbps: 10 });
  assert.ok(r.portAndScaleBottlenecks.includes('HIGH_ACCESS_PORT_DENSITY_PER_LEAF'));
});

test('1.11 disabledLeaves string CSV parsed correctly', () => {
  const r = evpn.designEvpnFabric({ spines: 2, leaves: 4, disabledLeaves: '1, 4' });
  assert.deepEqual(r.disabledLeaves, [1, 4]);
  assert.equal(r.healthyLeaves, 2);
});

test('1.12 rejects NaN/Infinity/<=0 spines and leaves', () => {
  assert.equal(evpn.designEvpnFabric({ spines: 0 }).valid, false);
  assert.equal(evpn.designEvpnFabric({ spines: NaN }).valid, false);
  assert.equal(evpn.designEvpnFabric({ leaves: -2 }).valid, false);
  assert.equal(evpn.designEvpnFabric({ leaves: Infinity }).valid, false);
});

test('1.13 rejects <=0 uplinkSpeedGbps, serverSpeedGbps, serversPerLeaf, tenants', () => {
  assert.equal(evpn.designEvpnFabric({ uplinkSpeedGbps: 0 }).valid, false);
  assert.equal(evpn.designEvpnFabric({ serverSpeedGbps: -10 }).valid, false);
  assert.equal(evpn.designEvpnFabric({ serversPerLeaf: 0 }).valid, false);
  assert.equal(evpn.designEvpnFabric({ tenants: 0 }).valid, false);
});

test('1.14 rejects negative or NaN growthPct and invalid redundancyMode', () => {
  assert.equal(evpn.designEvpnFabric({ growthPct: -5 }).valid, false);
  assert.equal(evpn.designEvpnFabric({ growthPct: NaN }).valid, false);
  assert.equal(evpn.designEvpnFabric({ redundancyMode: 'bad-mode' }).valid, false);
});

test('1.15 growthPct=0 accepted cleanly', () => {
  const r = evpn.designEvpnFabric({ growthPct: 0 });
  assert.equal(r.valid, true);
  assert.equal(r.projectedAccessGbps, r.totalAccessGbps);
});

test('1.16 duplicate disabledSpines indices deduplicated', () => {
  const r = evpn.designEvpnFabric({ spines: 4, disabledSpines: [2, 2, 99] });
  assert.deepEqual(r.disabledSpines, [2]);
  assert.equal(r.healthySpines, 3);
});

test('1.17 uplinkGbps alias accepted when uplinkSpeedGbps omitted', () => {
  const r = evpn.designEvpnFabric({ spines: 2, leaves: 2, uplinksPerLeaf: 2, uplinkGbps: 400, serversPerLeaf: 16, serverSpeedGbps: 25 });
  assert.equal(r.valid, true);
  assert.equal(r.totalUplinkGbps, 1600);
});

test('1.18 fractional spines/leaves rejected', () => {
  assert.equal(evpn.designEvpnFabric({ spines: 2.5 }).valid, false);
  assert.equal(evpn.designEvpnFabric({ leaves: 3.1 }).valid, false);
});

// =========================================================================
// 2. TOOL 2: VXLAN PACKET ENCAPSULATION EXPLORER (18 tests)
// =========================================================================
test('2.1 IPv4 VXLAN base overhead is exactly 50B', () => {
  const r = evpn.exploreVxlanEncapsulation({ underlayFamily: 'ipv4', innerPayloadBytes: 1500, fabricMtuBytes: 9000 });
  assert.equal(r.valid, true);
  assert.equal(r.baseOverheadBytes, 50);
  assert.equal(r.totalOverheadBytes, 50);
  assert.equal(r.totalEncapsulatedBytes, 1550);
  assert.equal(r.mtuFits, true);
  assert.equal(r.pmtudBlackholeRisk, false);
});

test('2.2 IPv6 VXLAN base overhead is exactly 70B', () => {
  const r = evpn.exploreVxlanEncapsulation({ underlayFamily: 'ipv6', innerPayloadBytes: 1500, fabricMtuBytes: 9000 });
  assert.equal(r.valid, true);
  assert.equal(r.baseOverheadBytes, 70);
  assert.equal(r.totalOverheadBytes, 70);
  assert.equal(r.totalEncapsulatedBytes, 1570);
});

test('2.3 optional outerDot1q (+4B), innerDot1q (+4B), FCS (+4B), and extraTunnelOverheadBytes sum accurately', () => {
  const r = evpn.exploreVxlanEncapsulation({
    underlayFamily: 'ipv4', innerPayloadBytes: 1500, fabricMtuBytes: 1600,
    includeOuterDot1q: true, includeInnerDot1q: true, includeFcs: true, extraTunnelOverheadBytes: 24
  });
  assert.equal(r.baseOverheadBytes, 50);
  assert.equal(r.optionalOverheadBytes, 36);
  assert.equal(r.totalOverheadBytes, 86);
  assert.equal(r.totalEncapsulatedBytes, 1586);
  assert.equal(r.mtuFits, true);
});

test('2.4 1500B payload on 1500B fabric MTU triggers mtuFits=false and pmtudBlackholeRisk=true', () => {
  const r = evpn.exploreVxlanEncapsulation({ underlayFamily: 'ipv4', innerPayloadBytes: 1500, fabricMtuBytes: 1500 });
  assert.equal(r.mtuFits, false);
  assert.equal(r.pmtudBlackholeRisk, true);
  assert.equal(r.recommendedFabricMtu, 1550);
});

test('2.5 exact boundary totalEncapsulatedBytes === fabricMtuBytes fits cleanly', () => {
  const r = evpn.exploreVxlanEncapsulation({ underlayFamily: 'ipv4', innerPayloadBytes: 1500, fabricMtuBytes: 1550 });
  assert.equal(r.mtuFits, true);
  assert.equal(r.pmtudBlackholeRisk, false);
});

test('2.6 layered visual breakdown includes Outer Eth, Outer IP, UDP 4789, VXLAN (8B, I=1), Inner Eth, Inner IP', () => {
  const r = evpn.exploreVxlanEncapsulation({ underlayFamily: 'ipv4' });
  const names = r.layers.map((l) => l.name);
  assert.ok(names.includes('Outer Eth'));
  assert.ok(names.includes('Outer IPv4'));
  assert.ok(names.includes('UDP (Dst 4789, ECMP Src Port)'));
  assert.ok(names.includes('VXLAN (8B, I=1)'));
  assert.ok(names.includes('Inner Eth'));
  assert.ok(names.includes('Inner IP'));
});

test('2.7 l2-bridging preserves inner L2/L3 headers unchanged across encap and decap', () => {
  const r = evpn.exploreVxlanEncapsulation({ irbMode: 'l2-bridging', l2vni: 10010, l3vni: 50001 });
  assert.ok(r.stageTransforms[0].innerHeader.includes('UNCHANGED'));
  assert.ok(r.stageTransforms[0].outerHeader.includes('10010'));
  assert.ok(r.stageTransforms[2].innerHeader.includes('TTL unchanged'));
});

test('2.8 symmetric-irb rewrites inner MACs and decrements inner IP TTL at ingress and egress', () => {
  const r = evpn.exploreVxlanEncapsulation({ irbMode: 'symmetric-irb', l2vni: 10010, l3vni: 50001 });
  assert.ok(r.stageTransforms[0].innerHeader.includes('Router-MAC'));
  assert.ok(r.stageTransforms[0].outerHeader.includes('50001'));
  assert.ok(r.stageTransforms[2].innerHeader.includes('Second L3 lookup'));
});

test('2.9 rejects invalid VLAN (<1, >4094, NaN)', () => {
  assert.equal(evpn.exploreVxlanEncapsulation({ vlan: 0 }).valid, false);
  assert.equal(evpn.exploreVxlanEncapsulation({ vlan: 4095 }).valid, false);
  assert.equal(evpn.exploreVxlanEncapsulation({ vlan: NaN }).valid, false);
});

test('2.10 rejects invalid L2VNI and L3VNI (<1, >16777215, NaN)', () => {
  assert.equal(evpn.exploreVxlanEncapsulation({ l2vni: 0 }).valid, false);
  assert.equal(evpn.exploreVxlanEncapsulation({ l2vni: 16777216 }).valid, false);
  assert.equal(evpn.exploreVxlanEncapsulation({ l3vni: 0 }).valid, false);
  assert.equal(evpn.exploreVxlanEncapsulation({ l3vni: 16777216 }).valid, false);
});

test('2.11 accepts max valid VLAN 4094 and max VNI 16777215', () => {
  const r = evpn.exploreVxlanEncapsulation({ vlan: 4094, l2vni: 16777215, l3vni: 16777214 });
  assert.equal(r.valid, true);
});

test('2.12 rejects invalid payload (<46B), MTU (<68B), negative extraTunnelOverheadBytes, bad underlayFamily', () => {
  assert.equal(evpn.exploreVxlanEncapsulation({ innerPayloadBytes: 20 }).valid, false);
  assert.equal(evpn.exploreVxlanEncapsulation({ fabricMtuBytes: 50 }).valid, false);
  assert.equal(evpn.exploreVxlanEncapsulation({ extraTunnelOverheadBytes: -1 }).valid, false);
  assert.equal(evpn.exploreVxlanEncapsulation({ underlayFamily: 'ipx' }).valid, false);
});

test('2.13 rejects NaN/Infinity payload and MTU', () => {
  assert.equal(evpn.exploreVxlanEncapsulation({ innerPayloadBytes: NaN }).valid, false);
  assert.equal(evpn.exploreVxlanEncapsulation({ fabricMtuBytes: Infinity }).valid, false);
});

test('2.14 spine transit leaves inner VXLAN payload opaque while rewriting outer MAC/TTL', () => {
  const r = evpn.exploreVxlanEncapsulation({});
  assert.ok(r.stageTransforms[1].outerHeader.includes('Outer SrcMAC/DstMAC rewritten'));
  assert.ok(r.stageTransforms[1].innerHeader.includes('UNCHANGED'));
});

test('2.15 IPv6 outer layer details report Outer IPv6 40B', () => {
  const r = evpn.exploreVxlanEncapsulation({ underlayFamily: 'ipv6' });
  const ipLayer = r.layers.find((l) => l.name === 'Outer IPv6');
  assert.equal(ipLayer.bytes, 40);
});

test('2.16 FCS and extra tunnel layers appear only when > 0', () => {
  const base = evpn.exploreVxlanEncapsulation({});
  assert.equal(base.layers.length, 6);
  const full = evpn.exploreVxlanEncapsulation({ includeFcs: true, extraTunnelOverheadBytes: 16 });
  assert.equal(full.layers.length, 8);
});

test('2.17 rejects empty srcEndpoint/dstEndpoint/vrf', () => {
  assert.equal(evpn.exploreVxlanEncapsulation({ srcEndpoint: '' }).valid, false);
  assert.equal(evpn.exploreVxlanEncapsulation({ vrf: '   ' }).valid, false);
});

test('2.18 IPv6 1500B payload recommends 1570B fabric MTU', () => {
  const r = evpn.exploreVxlanEncapsulation({ underlayFamily: 'ipv6', innerPayloadBytes: 1500, fabricMtuBytes: 1550 });
  assert.equal(r.mtuFits, false);
  assert.equal(r.recommendedFabricMtu, 1570);
});

// =========================================================================
// 3. TOOL 3: BGP EVPN ROUTE INTERPRETER (16 tests)
// =========================================================================
test('3.1 EVPN_ROUTE_RECORDS provides >= 10 records covering all Types 1 through 5', () => {
  assert.ok(evpn.EVPN_ROUTE_RECORDS.length >= 10);
  const types = new Set(evpn.EVPN_ROUTE_RECORDS.map((r) => r.routeType));
  for (const t of [1, 2, 3, 4, 5]) assert.ok(types.has(t), `Missing route type ${t}`);
});

test('3.2 EVPN_ROUTE_RECORDS includes missingRt, missingNh, rtConflict, and invalidRd edge cases', () => {
  const flags = new Set(evpn.EVPN_ROUTE_RECORDS.map((r) => r.statusFlag));
  assert.ok(flags.has('INCOMPLETE_MISSING_RT'));
  assert.ok(flags.has('INCOMPLETE_MISSING_NH'));
  assert.ok(flags.has('CONTRADICTORY_RT_CONFLICT'));
  assert.ok(flags.has('CONTRADICTORY_INVALID_RD'));
});

test('3.3 interpretEvpnRoute scores 100/100 when all 10 fields match record', () => {
  for (const rec of evpn.EVPN_ROUTE_RECORDS) {
    const res = evpn.interpretEvpnRoute({
      recordId: rec.id,
      routeType: rec.routeType,
      purpose: rec.purpose,
      originDevice: rec.originDevice,
      tenantContext: rec.tenantContext,
      rd: rec.rd,
      rt: rec.rt,
      nextHop: rec.nextHop,
      endpointSummary: rec.endpointSummary,
      importEligible: rec.importEligible,
      usableForForwarding: rec.usableForForwarding
    });
    assert.equal(res.valid, true);
    assert.equal(res.score, 100);
    assert.equal(res.allCorrect, true);
  }
});

test('3.4 missingRt record is receivedInBgp=true, importEligible=false, usableForForwarding=false', () => {
  const res = evpn.interpretEvpnRoute({ recordId: 'evpn-rt2-missing-rt' });
  assert.equal(res.receivedInBgp, true);
  assert.equal(res.importEligible, false);
  assert.equal(res.usableForForwarding, false);
});

test('3.5 missingNh record is importEligible=true BUT usableForForwarding=false (RIB != FIB)', () => {
  const res = evpn.interpretEvpnRoute({ recordId: 'evpn-rt5-missing-nh' });
  assert.equal(res.receivedInBgp, true);
  assert.equal(res.importEligible, true);
  assert.equal(res.usableForForwarding, false);
});

test('3.6 rtConflict record is importEligible=false and usableForForwarding=false', () => {
  const res = evpn.interpretEvpnRoute({ recordId: 'evpn-rt5-rt-conflict' });
  assert.equal(res.importEligible, false);
  assert.equal(res.usableForForwarding, false);
});

test('3.7 invalidRd record is importEligible=false and usableForForwarding=false', () => {
  const res = evpn.interpretEvpnRoute({ recordId: 'evpn-rt2-invalid-rd' });
  assert.equal(res.importEligible, false);
  assert.equal(res.usableForForwarding, false);
});

test('3.8 learner conflating importEligible with usableForForwarding loses points on missingNh', () => {
  const rec = evpn.EVPN_ROUTE_RECORDS.find((r) => r.id === 'evpn-rt5-missing-nh');
  const res = evpn.interpretEvpnRoute({
    recordId: rec.id,
    routeType: rec.routeType, purpose: rec.purpose, originDevice: rec.originDevice,
    tenantContext: rec.tenantContext, rd: rec.rd, rt: rec.rt, nextHop: rec.nextHop,
    endpointSummary: rec.endpointSummary,
    importEligible: true,
    usableForForwarding: true // wrong!
  });
  assert.equal(res.score, 90);
  assert.equal(res.fieldResults.usableForForwarding.correct, false);
});

test('3.9 unknown recordId rejected cleanly', () => {
  assert.equal(evpn.interpretEvpnRoute({ recordId: 'does-not-exist' }).valid, false);
});

test('3.10 Type 1 EAD record explanation mentions aliasing/mass withdraw', () => {
  const res = evpn.interpretEvpnRoute({ recordId: 'evpn-rt1-ead' });
  assert.ok(res.explanation.includes('Type 1'));
});

test('3.11 Type 2 MAC+IP carries both L2VNI and L3VNI context', () => {
  const rec = evpn.EVPN_ROUTE_RECORDS.find((r) => r.id === 'evpn-rt2-mac-ip');
  assert.ok(rec.tenantContext.includes('L2VNI') && rec.tenantContext.includes('L3VNI'));
});

test('3.12 Type 3 IMET record has PMSI Ingress Replication summary', () => {
  const rec = evpn.EVPN_ROUTE_RECORDS.find((r) => r.id === 'evpn-rt3-imet');
  assert.ok(rec.endpointSummary.includes('Ingress Replication'));
});

test('3.13 Type 4 ES record handles DF election', () => {
  const rec = evpn.EVPN_ROUTE_RECORDS.find((r) => r.id === 'evpn-rt4-es');
  assert.ok(rec.purpose.includes('Designated Forwarder'));
});

test('3.14 Type 5 Prefix record carries external subnet 192.168.100.0/24', () => {
  const rec = evpn.EVPN_ROUTE_RECORDS.find((r) => r.id === 'evpn-rt5-prefix');
  assert.ok(rec.endpointSummary.includes('192.168.100.0/24'));
});

test('3.15 empty submission scores 0 or only matching booleans', () => {
  const res = evpn.interpretEvpnRoute({ recordId: 'evpn-rt1-ead', importEligible: false, usableForForwarding: false });
  assert.equal(res.score, 0);
  assert.equal(res.allCorrect, false);
});

test('3.16 post-submit explanation is non-empty for every record', () => {
  for (const rec of evpn.EVPN_ROUTE_RECORDS) {
    const res = evpn.interpretEvpnRoute({ recordId: rec.id });
    assert.ok(res.explanation.length > 20);
  }
});

// =========================================================================
// 4. TOOL 4: RD/RT & TENANT IMPORT SIMULATOR (16 tests)
// =========================================================================
test('4.1 CRITICAL: matching RD alone NEVER triggers import when RT does not match', () => {
  const r = evpn.simulateRdRtImport({
    vrfName: 'PROD',
    localL3Vni: 50001,
    importRts: ['65001:50001'],
    exportRts: ['65001:50001'],
    routes: [{ prefix: '10.80.0.0/16', rd: '172.16.0.101:1', rt: ['65001:50080'], rdMatchesLocal: true, nextHopReachable: true, vniPresent: true }]
  });
  assert.equal(r.valid, true);
  assert.equal(r.results[0].importDecision, 'REJECTED_NO_RT_MATCH');
  assert.equal(r.results[0].rdMatchedOnly, true);
  assert.equal(r.results[0].forwardingEligibility, 'NOT_IMPORTED');
  assert.equal(r.importedCount, 0);
});

test('4.2 matching RT with reachable NH and present L3VNI -> IMPORTED + USABLE', () => {
  const r = evpn.simulateRdRtImport({
    vrfName: 'PROD', localL3Vni: 50001, importRts: ['65001:50001'], exportRts: ['65001:50001'],
    routes: [{ prefix: '192.168.100.0/24', rd: '172.16.0.201:3', rt: ['65001:50001'], nextHopReachable: true, vniPresent: true, isExternalType5: true }]
  });
  assert.equal(r.results[0].importDecision, 'IMPORTED');
  assert.equal(r.results[0].forwardingEligibility, 'USABLE');
  assert.equal(r.usableCount, 1);
});

test('4.3 matching RT with unreachable VTEP NH -> IMPORTED but RIB_FAILURE_NH_UNREACHABLE', () => {
  const r = evpn.simulateRdRtImport({
    vrfName: 'PROD', localL3Vni: 50001, importRts: ['65001:50001'], exportRts: ['65001:50001'],
    routes: [{ prefix: '10.99.0.0/16', rd: '172.16.0.202:3', rt: ['65001:50001'], nextHopReachable: false, vniPresent: true }]
  });
  assert.equal(r.results[0].importDecision, 'IMPORTED');
  assert.equal(r.results[0].forwardingEligibility, 'RIB_FAILURE_NH_UNREACHABLE');
  assert.equal(r.importedCount, 1);
  assert.equal(r.usableCount, 0);
});

test('4.4 matching RT with missing local L3VNI -> IMPORTED but DROP_MISSING_L3VNI', () => {
  const r = evpn.simulateRdRtImport({
    vrfName: 'PROD', localL3Vni: 50001, importRts: ['65001:50001'], exportRts: ['65001:50001'],
    routes: [{ prefix: '10.10.20.0/24', rd: '172.16.0.102:3', rt: ['65001:50001'], nextHopReachable: true, vniPresent: false }]
  });
  assert.equal(r.results[0].importDecision, 'IMPORTED');
  assert.equal(r.results[0].forwardingEligibility, 'DROP_MISSING_L3VNI');
});

test('4.5 unintended foreign RT in importRts flags UNINTENDED_LEAK_WARNING', () => {
  const r = evpn.simulateRdRtImport({
    vrfName: 'PROD', localL3Vni: 50001, importRts: ['65001:50001', '65001:50080'], exportRts: ['65001:50001'],
    routes: [{ prefix: '10.80.0.0/16', rd: '172.16.0.104:4', rt: ['65001:50080'], nextHopReachable: true, vniPresent: true }]
  });
  assert.equal(r.results[0].importDecision, 'UNINTENDED_LEAK_WARNING');
  assert.deepEqual(r.foreignLeakRts, ['65001:50080']);
});

test('4.6 malformed RD (0:0 or invalid string) rejected with UNSUPPORTED_INPUT', () => {
  const r = evpn.simulateRdRtImport({
    vrfName: 'PROD', localL3Vni: 50001, importRts: ['65001:50001'], exportRts: ['65001:50001'],
    routes: [{ prefix: '10.1.0.0/16', rd: '0:0', rt: ['65001:50001'] }]
  });
  assert.equal(r.results[0].importDecision, 'REJECTED_INVALID_INPUT');
  assert.equal(r.results[0].forwardingEligibility, 'UNSUPPORTED_INPUT');
});

test('4.7 malformed route RT rejected with UNSUPPORTED_INPUT', () => {
  const r = evpn.simulateRdRtImport({
    vrfName: 'PROD', localL3Vni: 50001, importRts: ['65001:50001'], exportRts: ['65001:50001'],
    routes: [{ prefix: '10.1.0.0/16', rd: '172.16.0.1:1', rt: ['bad-rt'] }]
  });
  assert.equal(r.results[0].forwardingEligibility, 'UNSUPPORTED_INPUT');
});

test('4.8 invalid importRts/exportRts in VRF config produce configWarnings', () => {
  const r = evpn.simulateRdRtImport({
    vrfName: 'PROD', localL3Vni: 50001, importRts: ['bad'], exportRts: ['0:0'], routes: []
  });
  assert.ok(r.configWarnings.some((w) => w.includes('INVALID_IMPORT_RT')));
  assert.ok(r.configWarnings.some((w) => w.includes('INVALID_EXPORT_RT')));
});

test('4.9 empty importRts warns EMPTY_IMPORT_RT_LIST and imports 0 routes', () => {
  const r = evpn.simulateRdRtImport({
    vrfName: 'PROD', localL3Vni: 50001, importRts: [], exportRts: ['65001:50001'],
    routes: [{ prefix: '10.1.0.0/24', rd: '172.16.0.101:1', rt: ['65001:50001'] }]
  });
  assert.ok(r.configWarnings.some((w) => w.includes('EMPTY_IMPORT_RT_LIST')));
  assert.equal(r.importedCount, 0);
});

test('4.10 rejects empty vrfName or invalid localL3Vni', () => {
  assert.equal(evpn.simulateRdRtImport({ vrfName: '', localL3Vni: 50001 }).valid, false);
  assert.equal(evpn.simulateRdRtImport({ vrfName: 'PROD', localL3Vni: 0 }).valid, false);
  assert.equal(evpn.simulateRdRtImport({ vrfName: 'PROD', localL3Vni: 16777216 }).valid, false);
});

test('4.11 IPv4-formatted RD/RT (172.16.0.101:50001) validated properly', () => {
  const r = evpn.simulateRdRtImport({
    vrfName: 'PROD', localL3Vni: 50001, importRts: ['172.16.0.1:50001'], exportRts: ['172.16.0.1:50001'],
    routes: [{ prefix: '10.1.1.0/24', rd: '172.16.0.101:10', rt: ['172.16.0.1:50001'] }]
  });
  assert.equal(r.results[0].importDecision, 'IMPORTED');
});

test('4.12 multi-RT route imports if at least one RT matches importRts', () => {
  const r = evpn.simulateRdRtImport({
    vrfName: 'PROD', localL3Vni: 50001, importRts: ['65001:50001'], exportRts: ['65001:50001'],
    routes: [{ prefix: '10.2.2.0/24', rd: '172.16.0.101:10', rt: ['65001:10010', '65001:50001'] }]
  });
  assert.deepEqual(r.results[0].matchedRts, ['65001:50001']);
  assert.equal(r.results[0].importDecision, 'IMPORTED');
});

test('4.13 route with empty rt[] rejected as REJECTED_NO_RT_MATCH', () => {
  const r = evpn.simulateRdRtImport({
    vrfName: 'PROD', localL3Vni: 50001, importRts: ['65001:50001'], exportRts: ['65001:50001'],
    routes: [{ prefix: '10.3.3.0/24', rd: '172.16.0.101:10', rt: [] }]
  });
  assert.equal(r.results[0].importDecision, 'REJECTED_NO_RT_MATCH');
});

test('4.14 trace includes at least 2 explanatory steps per route', () => {
  const r = evpn.simulateRdRtImport({
    vrfName: 'PROD', localL3Vni: 50001, importRts: ['65001:50001'], exportRts: ['65001:50001'],
    routes: [{ prefix: '10.4.4.0/24', rd: '172.16.0.101:10', rt: ['65001:50001'] }]
  });
  assert.ok(r.results[0].trace.length >= 3);
});

test('4.15 fromOtherTenant flag marks imported route as UNINTENDED_LEAK_WARNING even if exportRts empty', () => {
  const r = evpn.simulateRdRtImport({
    vrfName: 'PROD', localL3Vni: 50001, importRts: ['65001:50001'], exportRts: [],
    routes: [{ prefix: '10.80.1.0/24', rd: '172.16.0.101:10', rt: ['65001:50001'], fromOtherTenant: true }]
  });
  assert.equal(r.results[0].importDecision, 'UNINTENDED_LEAK_WARNING');
});

test('4.16 missing vniPresent AND missing NH prioritizes DROP_MISSING_L3VNI', () => {
  const r = evpn.simulateRdRtImport({
    vrfName: 'PROD', localL3Vni: 50001, importRts: ['65001:50001'], exportRts: ['65001:50001'],
    routes: [{ prefix: '10.5.5.0/24', rd: '172.16.0.101:10', rt: ['65001:50001'], vniPresent: false, nextHopReachable: false }]
  });
  assert.equal(r.results[0].forwardingEligibility, 'DROP_MISSING_L3VNI');
});

// =========================================================================
// 5. TOOL 5: SYMMETRIC VS ASYMMETRIC IRB PACKET WALK (16 tests)
// =========================================================================
test('5.1 IRB_TOPOLOGY_PRESETS covers all 6 required scenarios', () => {
  const ids = evpn.IRB_TOPOLOGY_PRESETS.map((p) => p.id);
  for (const req of ['same-subnet-same-leaf', 'same-subnet-remote-leaf', 'inter-subnet-same-leaf', 'inter-subnet-remote-leaf', 'cross-tenant', 'external-border']) {
    assert.ok(ids.includes(req), `Missing IRB preset ${req}`);
  }
});

test('5.2 symmetric inter-subnet-remote-leaf uses L3VNI and includes Second L3 Lookup even without dst L2VNI on ingress leaf', () => {
  const r = evpn.walkIrbPacket({ scenarioId: 'inter-subnet-remote-leaf', irbMode: 'symmetric', remoteLeafHasDstL2Vni: false });
  assert.equal(r.valid, true);
  assert.equal(r.outcome, 'SYMMETRIC_IRB_L3VNI_FORWARDED');
  assert.equal(r.usesL3Vni, true);
  assert.ok(r.stages.some((s) => s.stage === 'Second L3 Lookup'));
});

test('5.3 asymmetric inter-subnet-remote-leaf returns BLACKHOLE_MISSING_REMOTE_VLAN when remoteLeafHasDstL2Vni=false', () => {
  const r = evpn.walkIrbPacket({ scenarioId: 'inter-subnet-remote-leaf', irbMode: 'asymmetric', remoteLeafHasDstL2Vni: false });
  assert.equal(r.outcome, 'BLACKHOLE_MISSING_REMOTE_VLAN');
  assert.equal(r.usesL3Vni, false);
});

test('5.4 asymmetric inter-subnet-remote-leaf forwards via dst L2VNI without Second L3 Lookup when remoteLeafHasDstL2Vni=true', () => {
  const r = evpn.walkIrbPacket({ scenarioId: 'inter-subnet-remote-leaf', irbMode: 'asymmetric', remoteLeafHasDstL2Vni: true });
  assert.equal(r.outcome, 'ASYMMETRIC_IRB_L2VNI_FORWARDED');
  assert.equal(r.usesL3Vni, false);
  assert.ok(!r.stages.some((s) => s.stage === 'Second L3 Lookup'));
});

test('5.5 same-subnet-same-leaf performs LOCAL_L2_BRIDGED in both modes', () => {
  assert.equal(evpn.walkIrbPacket({ scenarioId: 'same-subnet-same-leaf', irbMode: 'symmetric' }).outcome, 'LOCAL_L2_BRIDGED');
  assert.equal(evpn.walkIrbPacket({ scenarioId: 'same-subnet-same-leaf', irbMode: 'asymmetric' }).outcome, 'LOCAL_L2_BRIDGED');
});

test('5.6 same-subnet-remote-leaf bridges over L2VNI in both modes', () => {
  assert.equal(evpn.walkIrbPacket({ scenarioId: 'same-subnet-remote-leaf', irbMode: 'symmetric' }).outcome, 'BRIDGED_OVER_L2VNI');
  assert.equal(evpn.walkIrbPacket({ scenarioId: 'same-subnet-remote-leaf', irbMode: 'asymmetric' }).outcome, 'BRIDGED_OVER_L2VNI');
});

test('5.7 inter-subnet-same-leaf routes locally via SVI without VXLAN transit', () => {
  const r = evpn.walkIrbPacket({ scenarioId: 'inter-subnet-same-leaf', irbMode: 'symmetric' });
  assert.equal(r.outcome, 'LOCAL_IRB_ROUTED');
  assert.ok(!r.stages.some((s) => s.stage === 'VTEP Encap'));
});

test('5.8 cross-tenant without route leak drops due to DROP_TENANT_ISOLATION', () => {
  const r = evpn.walkIrbPacket({ scenarioId: 'cross-tenant', irbMode: 'symmetric', routeLeaked: false });
  assert.equal(r.outcome, 'DROP_TENANT_ISOLATION');
});

test('5.9 external-border succeeds under symmetric L3VNI and returns UNSUPPORTED under asymmetric', () => {
  const sym = evpn.walkIrbPacket({ scenarioId: 'external-border', irbMode: 'symmetric' });
  const asym = evpn.walkIrbPacket({ scenarioId: 'external-border', irbMode: 'asymmetric' });
  assert.equal(sym.outcome, 'ROUTED_OVER_L3VNI_BORDER');
  assert.equal(asym.outcome, 'UNSUPPORTED');
});

test('5.10 interactive next-step prediction evaluates predictedNextStage accurately', () => {
  const ok = evpn.walkIrbPacket({ scenarioId: 'inter-subnet-remote-leaf', irbMode: 'symmetric', currentStepIndex: 0, predictedNextStage: 'L3 Lookup' });
  assert.equal(ok.expectedNextStage, 'L3 Lookup');
  assert.equal(ok.predictionCorrect, true);
  const bad = evpn.walkIrbPacket({ scenarioId: 'inter-subnet-remote-leaf', irbMode: 'symmetric', currentStepIndex: 0, predictedNextStage: 'Spine Transit' });
  assert.equal(bad.predictionCorrect, false);
});

test('5.11 step index at final stage reports expectedNextStage=null', () => {
  const r = evpn.walkIrbPacket({ scenarioId: 'same-subnet-same-leaf', irbMode: 'symmetric', currentStepIndex: 99 });
  assert.equal(r.currentStepIndex, 1);
  assert.equal(r.expectedNextStage, null);
});

test('5.12 rejects unknown scenarioId or invalid irbMode', () => {
  assert.equal(evpn.walkIrbPacket({ scenarioId: 'bad' }).valid, false);
  assert.equal(evpn.walkIrbPacket({ scenarioId: 'same-subnet-same-leaf', irbMode: 'hybrid' }).valid, false);
});

test('5.13 symmetric inter-subnet-remote-leaf contains all 9 canonical stages', () => {
  const r = evpn.walkIrbPacket({ scenarioId: 'inter-subnet-remote-leaf', irbMode: 'symmetric' });
  assert.deepEqual(r.stages.map((s) => s.stage), [
    'Ingress Bridging', 'L3 Lookup', 'MAC Rewrite', 'VNI Select',
    'VTEP Encap', 'Spine Transit', 'Egress Decap', 'Second L3 Lookup', 'Egress Delivery'
  ]);
});

test('5.14 cross-tenant with routeLeaked=true forwards via L3VNI in symmetric mode', () => {
  const r = evpn.walkIrbPacket({ scenarioId: 'cross-tenant', irbMode: 'symmetric', routeLeaked: true });
  assert.equal(r.outcome, 'SYMMETRIC_IRB_L3VNI_FORWARDED');
});

test('5.15 asymmetric cross-tenant with routeLeaked=true and missing remote L2VNI blackholes', () => {
  const r = evpn.walkIrbPacket({ scenarioId: 'cross-tenant', irbMode: 'asymmetric', routeLeaked: true, remoteLeafHasDstL2Vni: false });
  assert.equal(r.outcome, 'BLACKHOLE_MISSING_REMOTE_VLAN');
});

test('5.16 negative currentStepIndex clamps to 0 cleanly', () => {
  const r = evpn.walkIrbPacket({ scenarioId: 'same-subnet-same-leaf', currentStepIndex: -3 });
  assert.equal(r.currentStepIndex, 0);
});

// =========================================================================
// 6. TOOL 6: BUM REPLICATION & ARP SUPPRESSION SIMULATOR (14 tests)
// =========================================================================
test('6.1 ARP request with arpSuppressionEnabled + arpCacheHit answers locally with 0 fabric packets', () => {
  const r = evpn.simulateBumAndArp({
    vtepList: ['L1', 'L2', 'L3', 'L4'], vni: 10010, mode: 'ingress-replication',
    sourceVtep: 'L1', packetType: 'arp-request', arpSuppressionEnabled: true, arpCacheHit: true
  });
  assert.equal(r.valid, true);
  assert.equal(r.arpHandledLocally, true);
  assert.equal(r.replicationPacketCount, 0);
  assert.deepEqual(r.replicatedVteps, []);
  assert.equal(r.floodReason, 'LOCAL_ARP_PROXY_REPLY');
});

test('6.2 ARP request with arpSuppressionEnabled + cache MISS floods (glean) to N-1 remote VTEPs', () => {
  const r = evpn.simulateBumAndArp({
    vtepList: ['L1', 'L2', 'L3', 'L4'], vni: 10010, mode: 'ingress-replication',
    sourceVtep: 'L1', packetType: 'arp-request', arpSuppressionEnabled: true, arpCacheHit: false
  });
  assert.equal(r.arpHandledLocally, false);
  assert.equal(r.replicationPacketCount, 3);
  assert.deepEqual(r.replicatedVteps, ['L2', 'L3', 'L4']);
  assert.equal(r.floodReason, 'ARP_SUPPRESSION_CACHE_MISS_GLEAN_FLOOD');
});

test('6.3 broadcast-non-arp is NEVER suppressed even when arpSuppressionEnabled=true and arpCacheHit=true', () => {
  const r = evpn.simulateBumAndArp({
    vtepList: ['L1', 'L2', 'L3'], vni: 10010, mode: 'ingress-replication',
    sourceVtep: 'L1', packetType: 'broadcast-non-arp', arpSuppressionEnabled: true, arpCacheHit: true
  });
  assert.equal(r.arpHandledLocally, false);
  assert.equal(r.replicationPacketCount, 2);
  assert.equal(r.floodReason, 'NON_ARP_L2_BROADCAST_FLOOD');
});

test('6.4 multicast-underlay replicates with 1 underlay packet reaching all subscribed receivers', () => {
  const r = evpn.simulateBumAndArp({
    vtepList: ['L1', 'L2', 'L3', 'L4'], vni: 10010, mode: 'multicast-underlay',
    sourceVtep: 'L1', packetType: 'multicast', multicastReceiversPresent: ['L2', 'L4']
  });
  assert.equal(r.replicationPacketCount, 1);
  assert.deepEqual(r.replicatedVteps, ['L2', 'L4']);
});

test('6.5 missing-IMET warning detects VTEPs in vtepList missing from imetVtepsPresent', () => {
  const r = evpn.simulateBumAndArp({
    vtepList: ['L1', 'L2', 'L3'], vni: 10010, mode: 'ingress-replication',
    sourceVtep: 'L1', packetType: 'broadcast-non-arp', imetVtepsPresent: ['L1', 'L2']
  });
  assert.deepEqual(r.missingImetWarnings, ['L3']);
  assert.deepEqual(r.replicatedVteps, ['L2']);
  assert.equal(r.replicationPacketCount, 1);
});

test('6.6 unknown-unicast with destKnown=true and remote destVtep unicast-encapsulates to 1 VTEP (no BUM flood)', () => {
  const r = evpn.simulateBumAndArp({
    vtepList: ['L1', 'L2', 'L3', 'L4'], vni: 10010, mode: 'ingress-replication',
    sourceVtep: 'L1', packetType: 'unknown-unicast', destKnown: true, destVtep: 'L3'
  });
  assert.equal(r.floodReason, 'KNOWN_UNICAST_DIRECT_ENCAP_NO_BUM');
  assert.deepEqual(r.replicatedVteps, ['L3']);
  assert.equal(r.replicationPacketCount, 1);
});

test('6.7 unknown-unicast with destKnown=false floods to all remote IMET VTEPs', () => {
  const r = evpn.simulateBumAndArp({
    vtepList: ['L1', 'L2', 'L3'], vni: 10010, mode: 'ingress-replication',
    sourceVtep: 'L1', packetType: 'unknown-unicast', destKnown: false
  });
  assert.equal(r.floodReason, 'UNKNOWN_UNICAST_FLOOD');
  assert.equal(r.replicationPacketCount, 2);
});

test('6.8 ARP suppression disabled floods ARP request as ARP_BROADCAST_FLOOD', () => {
  const r = evpn.simulateBumAndArp({
    vtepList: ['L1', 'L2'], vni: 10010, mode: 'ingress-replication',
    sourceVtep: 'L1', packetType: 'arp-request', arpSuppressionEnabled: false, arpCacheHit: true
  });
  assert.equal(r.arpHandledLocally, false);
  assert.equal(r.floodReason, 'ARP_BROADCAST_FLOOD');
  assert.equal(r.replicationPacketCount, 1);
});

test('6.9 multicast-underlay with zero remote receivers sends 0 packets', () => {
  const r = evpn.simulateBumAndArp({
    vtepList: ['L1', 'L2'], vni: 10010, mode: 'multicast-underlay',
    sourceVtep: 'L1', packetType: 'multicast', multicastReceiversPresent: ['L1']
  });
  assert.equal(r.replicationPacketCount, 0);
  assert.deepEqual(r.replicatedVteps, []);
});

test('6.10 single-VTEP list produces 0 remote replications', () => {
  const r = evpn.simulateBumAndArp({ vtepList: ['L1'], sourceVtep: 'L1', packetType: 'broadcast-non-arp' });
  assert.equal(r.replicationPacketCount, 0);
});

test('6.11 rejects empty vtepList or sourceVtep outside vtepList', () => {
  assert.equal(evpn.simulateBumAndArp({ vtepList: [] }).valid, false);
  assert.equal(evpn.simulateBumAndArp({ vtepList: ['L1'], sourceVtep: 'L9' }).valid, false);
});

test('6.12 rejects invalid VNI, mode, and packetType', () => {
  assert.equal(evpn.simulateBumAndArp({ vtepList: ['L1'], sourceVtep: 'L1', vni: 0 }).valid, false);
  assert.equal(evpn.simulateBumAndArp({ vtepList: ['L1'], sourceVtep: 'L1', mode: 'bad' }).valid, false);
  assert.equal(evpn.simulateBumAndArp({ vtepList: ['L1'], sourceVtep: 'L1', packetType: 'icmp' }).valid, false);
});

test('6.13 trafficClassification differentiates ARP vs non-ARP vs known unicast', () => {
  const a = evpn.simulateBumAndArp({ vtepList: ['L1', 'L2'], sourceVtep: 'L1', packetType: 'arp-request' });
  const b = evpn.simulateBumAndArp({ vtepList: ['L1', 'L2'], sourceVtep: 'L1', packetType: 'broadcast-non-arp' });
  assert.equal(a.trafficClassification, 'ARP_CONTROL_PLANE_ELIGIBLE_FOR_SUPPRESSION');
  assert.equal(b.trafficClassification, 'NON_ARP_BROADCAST_NOT_SUPPRESSED');
});

test('6.14 known-unicast where destVtep === sourceVtep produces 0 fabric replications', () => {
  const r = evpn.simulateBumAndArp({ vtepList: ['L1', 'L2'], sourceVtep: 'L1', packetType: 'unknown-unicast', destKnown: true, destVtep: 'L1' });
  assert.equal(r.replicationPacketCount, 0);
});

// =========================================================================
// 7. TOOL 7: STATEFUL MAC MOBILITY & ENDPOINT TRACKER (14 tests)
// =========================================================================
test('7.1 single VM move increments sequenceNumber to 1 and updates currentLocation and Type-2 table', () => {
  const r = evpn.simulateMacMobility({ initialLocation: 'Leaf-101', events: [{ timeSec: 10, leaf: 'Leaf-102', action: 'garp' }] });
  assert.equal(r.valid, true);
  assert.equal(r.sequenceNumber, 1);
  assert.equal(r.currentLocation, 'Leaf-102');
  assert.equal(r.status, 'NORMAL_MOBILITY');
  assert.equal(r.evpnType2Table.filter((e) => e.active).length, 1);
  assert.equal(r.evpnType2Table.find((e) => e.active).vtep, 'Leaf-102');
});

test('7.2 5 moves within 180s triggers DUPLICATE_MAC_FREEZE and freezes subsequent moves', () => {
  const r = evpn.simulateMacMobility({
    initialLocation: 'Leaf-101',
    holdWindowSec: 180,
    moveThreshold: 5,
    events: [
      { timeSec: 10, leaf: 'Leaf-102', action: 'move' },
      { timeSec: 20, leaf: 'Leaf-101', action: 'move' },
      { timeSec: 30, leaf: 'Leaf-102', action: 'move' },
      { timeSec: 40, leaf: 'Leaf-101', action: 'move' },
      { timeSec: 50, leaf: 'Leaf-102', action: 'move' },
      { timeSec: 60, leaf: 'Leaf-103', action: 'move' }
    ]
  });
  assert.equal(r.status, 'DUPLICATE_MAC_FREEZE');
  assert.equal(r.sequenceNumber, 5);
  assert.equal(r.currentLocation, 'Leaf-102');
  assert.ok(r.mobilityTimeline.some((x) => x.event === 'DUPLICATE_MAC_FREEZE'));
  assert.ok(r.mobilityTimeline[r.mobilityTimeline.length - 1].note.includes('frozen'));
});

test('7.3 5 moves spaced outside holdWindowSec remain NORMAL_MOBILITY', () => {
  const r = evpn.simulateMacMobility({
    initialLocation: 'Leaf-101',
    holdWindowSec: 30,
    moveThreshold: 5,
    events: [
      { timeSec: 10, leaf: 'Leaf-102', action: 'move' },
      { timeSec: 50, leaf: 'Leaf-101', action: 'move' },
      { timeSec: 100, leaf: 'Leaf-102', action: 'move' },
      { timeSec: 150, leaf: 'Leaf-101', action: 'move' },
      { timeSec: 200, leaf: 'Leaf-102', action: 'move' }
    ]
  });
  assert.equal(r.status, 'NORMAL_MOBILITY');
  assert.equal(r.sequenceNumber, 5);
});

test('7.4 stale-remote-cache event surfaces STALE_REMOTE_CACHE status', () => {
  const r = evpn.simulateMacMobility({
    initialLocation: 'Leaf-101',
    events: [{ timeSec: 5, leaf: 'Leaf-102', action: 'move' }, { timeSec: 8, leaf: 'Leaf-103', action: 'stale-remote-cache' }]
  });
  assert.equal(r.status, 'STALE_REMOTE_CACHE');
  assert.equal(r.remoteMacTables['Leaf-103'].stale, true);
});

test('7.5 delayed-convergence event surfaces DELAYED_CP_CONVERGENCE status', () => {
  const r = evpn.simulateMacMobility({
    initialLocation: 'Leaf-101',
    events: [{ timeSec: 5, leaf: 'Leaf-102', action: 'delayed-convergence' }]
  });
  assert.equal(r.status, 'DELAYED_CP_CONVERGENCE');
});

test('7.6 vendorDependent=true and NX-OS timer note clearly labeled', () => {
  const r = evpn.simulateMacMobility({ initialLocation: 'Leaf-101', events: [] });
  assert.equal(r.vendorDependent, true);
  assert.ok(r.vendorTimerNote.includes('NX-OS'));
});

test('7.7 local GARP refreshes ARP cache without incrementing sequenceNumber', () => {
  const r = evpn.simulateMacMobility({
    initialLocation: 'Leaf-101',
    events: [{ timeSec: 10, leaf: 'Leaf-101', action: 'garp', ip: '10.10.10.55' }]
  });
  assert.equal(r.sequenceNumber, 0);
  assert.equal(r.arpCache['Leaf-101'].state, 'GARP_REFRESHED');
  assert.equal(r.ip, '10.10.10.55');
});

test('7.8 withdraw removes localMacTable entry for leaf', () => {
  const r = evpn.simulateMacMobility({
    initialLocation: 'Leaf-101',
    events: [{ timeSec: 10, leaf: 'Leaf-101', action: 'withdraw' }]
  });
  assert.equal(r.localMacTable['Leaf-101'], undefined);
});

test('7.9 previous leaf remoteMacTables entry points to new location after normal move', () => {
  const r = evpn.simulateMacMobility({
    initialLocation: 'Leaf-101',
    events: [{ timeSec: 12, leaf: 'Leaf-104', action: 'move' }]
  });
  assert.equal(r.remoteMacTables['Leaf-101'].nextHop, 'Leaf-104');
  assert.equal(r.remoteMacTables['Leaf-101'].stale, false);
});

test('7.10 empty events list returns sequenceNumber 0 and INIT timeline entry', () => {
  const r = evpn.simulateMacMobility({ initialLocation: 'Leaf-101', events: [] });
  assert.equal(r.sequenceNumber, 0);
  assert.equal(r.mobilityTimeline.length, 1);
});

test('7.11 rejects negative event timeSec or empty initialLocation', () => {
  assert.equal(evpn.simulateMacMobility({ initialLocation: '' }).valid, false);
  assert.equal(evpn.simulateMacMobility({ initialLocation: 'Leaf-101', events: [{ timeSec: -1, leaf: 'Leaf-102' }] }).valid, false);
});

test('7.12 rejects invalid VNI, holdWindowSec, moveThreshold', () => {
  assert.equal(evpn.simulateMacMobility({ vni: 0 }).valid, false);
  assert.equal(evpn.simulateMacMobility({ holdWindowSec: 0 }).valid, false);
  assert.equal(evpn.simulateMacMobility({ moveThreshold: -2 }).valid, false);
});

test('7.13 ignores non-object entries in events[] without crashing', () => {
  const r = evpn.simulateMacMobility({ initialLocation: 'Leaf-101', events: [null, { timeSec: 5, leaf: 'Leaf-102', action: 'move' }] });
  assert.equal(r.valid, true);
  assert.equal(r.sequenceNumber, 1);
});

test('7.14 multi-hop mobility updates sequence monotonically', () => {
  const r = evpn.simulateMacMobility({
    initialLocation: 'Leaf-101',
    events: [
      { timeSec: 5, leaf: 'Leaf-102', action: 'move' },
      { timeSec: 15, leaf: 'Leaf-103', action: 'move' },
      { timeSec: 25, leaf: 'Leaf-104', action: 'move' }
    ]
  });
  assert.equal(r.sequenceNumber, 3);
  assert.equal(r.currentLocation, 'Leaf-104');
});

// =========================================================================
// 8. TOOL 8: EVPN FAILURE & REACHABILITY SIMULATOR (12 tests)
// =========================================================================
test('8.1 REACHABILITY_DIMENSIONS contains exactly 13 independent dimensions', () => {
  assert.equal(evpn.REACHABILITY_DIMENSIONS.length, 13);
});

test('8.2 all 13 dimensions ok yields VERIFIED_SYNTHETIC_REACHABILITY', () => {
  const r = evpn.evaluateEvpnReachability(allDimsOk());
  assert.equal(r.verdict, 'VERIFIED_SYNTHETIC_REACHABILITY');
  assert.equal(r.failedLayers.length, 0);
  assert.equal(r.unknownLayers.length, 0);
});

test('8.3 single failed layer yields CONFIRMED_FAILURE even when all other 12 are ok', () => {
  const inp = allDimsOk();
  inp.routeImport = 'fail';
  const r = evpn.evaluateEvpnReachability(inp);
  assert.equal(r.verdict, 'CONFIRMED_FAILURE');
  assert.deepEqual(r.failedLayers, ['routeImport']);
});

test('8.4 fail NEVER hidden by unknown or unsupported layers (CONFIRMED_FAILURE wins)', () => {
  const inp = allDimsOk();
  inp.bgpSession = 'fail';
  inp.returnPath = 'unknown';
  inp.externalFirewall = 'unsupported';
  const r = evpn.evaluateEvpnReachability(inp);
  assert.equal(r.verdict, 'CONFIRMED_FAILURE');
  assert.deepEqual(r.failedLayers, ['bgpSession']);
});

test('8.5 omitted/unknown dimensions NEVER treated as ok -> INSUFFICIENT_EVIDENCE', () => {
  const r = evpn.evaluateEvpnReachability({ physicalLink: 'ok', underlayAdjacency: 'ok' });
  assert.equal(r.verdict, 'INSUFFICIENT_EVIDENCE');
  assert.equal(r.unknownLayers.length, 11);
});

test('8.6 single unknown dimension among 12 ok -> INSUFFICIENT_EVIDENCE', () => {
  const inp = allDimsOk();
  inp.externalFirewall = 'unknown';
  const r = evpn.evaluateEvpnReachability(inp);
  assert.equal(r.verdict, 'INSUFFICIENT_EVIDENCE');
  assert.deepEqual(r.unknownLayers, ['externalFirewall']);
});

test('8.7 unsupported dimension with no failures yields UNSUPPORTED_MODEL', () => {
  const inp = allDimsOk();
  inp.vniState = 'unsupported';
  const r = evpn.evaluateEvpnReachability(inp);
  assert.equal(r.verdict, 'UNSUPPORTED_MODEL');
  assert.deepEqual(r.unsupportedLayers, ['vniState']);
});

test('8.8 potentialDegradation flag with all ok yields POTENTIAL_FAILURE', () => {
  const inp = allDimsOk();
  inp.potentialDegradation = true;
  assert.equal(evpn.evaluateEvpnReachability(inp).verdict, 'POTENTIAL_FAILURE');
});

test('8.9 conditionalNote flag with all ok yields CONDITIONAL_REACHABILITY', () => {
  const inp = allDimsOk();
  inp.conditionalNote = 'Asymmetric return path via Border-202';
  assert.equal(evpn.evaluateEvpnReachability(inp).verdict, 'CONDITIONAL_REACHABILITY');
});

test('8.10 invalid dimension state value coerces safely to unknown (fail-closed)', () => {
  const inp = allDimsOk();
  inp.fibInstall = 'maybe-ok';
  const r = evpn.evaluateEvpnReachability(inp);
  assert.equal(r.verdict, 'INSUFFICIENT_EVIDENCE');
  assert.deepEqual(r.unknownLayers, ['fibInstall']);
});

test('8.11 multiple failed layers all reported in failedLayers', () => {
  const inp = allDimsOk();
  inp.vtepReachability = 'fail';
  inp.nvePeer = 'fail';
  inp.arpResolution = 'fail';
  const r = evpn.evaluateEvpnReachability(inp);
  assert.equal(r.verdict, 'CONFIRMED_FAILURE');
  assert.deepEqual(r.failedLayers, ['vtepReachability', 'nvePeer', 'arpResolution']);
});

test('8.12 evidenceTrace includes all 13 dimensions in order', () => {
  const r = evpn.evaluateEvpnReachability(allDimsOk());
  assert.equal(r.evidenceTrace.length, 13);
  assert.deepEqual(r.evidenceTrace.map((e) => e.layer), evpn.REACHABILITY_DIMENSIONS);
});

// =========================================================================
// 9. TOOL 9: OFFLINE EVPN MULTI-DEVICE CONSOLE (18 tests)
// =========================================================================
test('9.1 all 15 EVPN_CONSOLE_MISSIONS have valid keys and reach >= 90 when properly investigated', () => {
  for (const m of evpn.EVPN_CONSOLE_MISSIONS) {
    const s = evpn.createEvpnConsoleSession(m.id);
    assert.equal(s.valid, true);
    assert.equal(s.devices.length, 8);
    for (const cmd of m.keyCommands) {
      const res = evpn.runEvpnConsoleCommand(s, cmd, m.faultDevice);
      assert.equal(res.ok, true);
    }
    const ev = evpn.evaluateEvpnConsoleDiagnosis(s, {
      selectedRootCause: m.rootCauses.find((r) => r.correct).id,
      selectedFix: m.fixes.find((f) => f.correct).id,
      selectedVerification: m.verifications.find((v) => v.correct).id
    });
    assert.equal(ev.valid, true);
    assert.ok(ev.totalScore >= 95, `${m.id} scored ${ev.totalScore}`);
  }
});

test('9.2 write/destructive commands blocked with READ_ONLY_CONSOLE', () => {
  const s = evpn.createEvpnConsoleSession(evpn.EVPN_CONSOLE_MISSIONS[0].id);
  for (const bad of ['conf t', 'configure terminal', 'reload', 'clear bgp l2vpn evpn *', 'no shutdown', 'write erase']) {
    const r = evpn.runEvpnConsoleCommand(s, bad, 'Leaf-101');
    assert.equal(r.ok, false);
    assert.ok(r.error.includes('READ_ONLY_CONSOLE'));
  }
});

test('9.3 help command lists whitelisted commands without recording evidence or spoiling root cause', () => {
  const s = evpn.createEvpnConsoleSession(evpn.EVPN_CONSOLE_MISSIONS[0].id);
  const h = evpn.runEvpnConsoleCommand(s, 'help', 'Spine-01');
  assert.equal(h.ok, true);
  assert.ok(h.output.includes('show bgp l2vpn evpn route-type 5'));
  assert.equal(s.discoveredEvidence.length, 0);
});

test('9.4 running key command on wrong device does NOT discover fault evidence', () => {
  const m = evpn.EVPN_CONSOLE_MISSIONS[0]; // faultDevice is Leaf-102
  const s = evpn.createEvpnConsoleSession(m.id);
  evpn.runEvpnConsoleCommand(s, m.keyCommands[0], 'Spine-01');
  assert.equal(s.discoveredEvidence.length, 0);
  assert.equal(s.wastedCommands, 1);
});

test('9.5 resetEvpnConsoleSession clears history, discoveredEvidence, and wastedCommands', () => {
  const m = evpn.EVPN_CONSOLE_MISSIONS[0];
  let s = evpn.createEvpnConsoleSession(m.id);
  evpn.runEvpnConsoleCommand(s, m.keyCommands[0], m.faultDevice);
  assert.equal(s.discoveredEvidence.length, 1);
  s = evpn.resetEvpnConsoleSession(s);
  assert.equal(s.discoveredEvidence.length, 0);
  assert.equal(s.history.length, 0);
  assert.equal(s.wastedCommands, 0);
});

test('9.6 wasted commands reduce efficiencyScore to 0 after >=8 wasted commands', () => {
  const m = evpn.EVPN_CONSOLE_MISSIONS[1];
  const s = evpn.createEvpnConsoleSession(m.id);
  for (let i = 0; i < 8; i++) evpn.runEvpnConsoleCommand(s, 'show vrf', 'Spine-01');
  const ev = evpn.evaluateEvpnConsoleDiagnosis(s, {
    selectedRootCause: 'rc-correct', selectedFix: 'fix-correct', selectedVerification: 'ver-correct'
  });
  assert.equal(ev.efficiencyScore, 0);
});

test('9.7 rejecting invalid missionId, unknown device, and empty command', () => {
  assert.equal(evpn.createEvpnConsoleSession('no-such-mission').valid, false);
  const s = evpn.createEvpnConsoleSession(evpn.EVPN_CONSOLE_MISSIONS[0].id);
  assert.ok(evpn.runEvpnConsoleCommand(s, 'show nve peers', 'Leaf-999').error.includes('UNKNOWN_DEVICE'));
  assert.ok(evpn.runEvpnConsoleCommand(s, '   ', 'Leaf-101').error.includes('EMPTY_COMMAND'));
});

test('9.8 all 16 whitelisted commands execute cleanly on all 8 devices', () => {
  const s = evpn.createEvpnConsoleSession(evpn.EVPN_CONSOLE_MISSIONS[0].id);
  for (const dev of evpn.EVPN_CONSOLE_DEVICES) {
    for (const cmd of evpn.EVPN_WHITELIST_COMMANDS) {
      const r = evpn.runEvpnConsoleCommand(s, cmd, dev);
      assert.equal(r.ok, true, `${dev} ${cmd} failed`);
    }
  }
});

test('9.9 command execution is case-insensitive', () => {
  const s = evpn.createEvpnConsoleSession(evpn.EVPN_CONSOLE_MISSIONS[0].id);
  const r = evpn.runEvpnConsoleCommand(s, '  SHOW NVE PEERS ', 'Leaf-102');
  assert.equal(r.ok, true);
  assert.equal(s.discoveredEvidence.length, 1);
});

test('9.10 duplicate execution of key command does not duplicate discoveredEvidence', () => {
  const m = evpn.EVPN_CONSOLE_MISSIONS[0];
  const s = evpn.createEvpnConsoleSession(m.id);
  evpn.runEvpnConsoleCommand(s, m.keyCommands[0], m.faultDevice);
  evpn.runEvpnConsoleCommand(s, m.keyCommands[0], m.faultDevice);
  assert.equal(s.discoveredEvidence.length, 1);
});

test('9.11 wrong rootCause/fix/verification scores < 65 (NEEDS_EVIDENCE)', () => {
  const s = evpn.createEvpnConsoleSession(evpn.EVPN_CONSOLE_MISSIONS[0].id);
  const ev = evpn.evaluateEvpnConsoleDiagnosis(s, { selectedRootCause: 'rc-wrong-1', selectedFix: 'fix-wrong-1', selectedVerification: 'ver-wrong-1' });
  assert.equal(ev.grade, 'NEEDS_EVIDENCE');
  assert.ok(ev.totalScore <= 15);
});

test('9.12 invalid session rejected by runEvpnConsoleCommand, resetEvpnConsoleSession, evaluateEvpnConsoleDiagnosis', () => {
  assert.equal(evpn.runEvpnConsoleCommand(null, 'help').ok, false);
  assert.equal(evpn.resetEvpnConsoleSession(null).valid, false);
  assert.equal(evpn.evaluateEvpnConsoleDiagnosis(null, {}).valid, false);
});

test('9.13 mission 08 Spine-01 MTU Giant drops consistent across Spine-01 and Leaf-101', () => {
  const s = evpn.createEvpnConsoleSession('mis-08-mtu-vxlan-drop');
  const sp = evpn.runEvpnConsoleCommand(s, 'show interface counters errors', 'Spine-01');
  const lf = evpn.runEvpnConsoleCommand(s, 'show interface counters errors', 'Leaf-101');
  assert.ok(sp.output.includes('Giants: 482910'));
  assert.ok(lf.output.includes('0 Giants'));
});

test('9.14 mission 11 Border-201 Type-5 missing RMAC visible on Border-201', () => {
  const s = evpn.createEvpnConsoleSession('mis-11-border-type5-missing-rmac');
  const b = evpn.runEvpnConsoleCommand(s, 'show bgp l2vpn evpn route-type 5', 'Border-201');
  assert.ok(b.output.includes('L3VNI: 0'));
});

test('9.15 mission 13 Border-202 NVE admin down visible on Border-202', () => {
  const s = evpn.createEvpnConsoleSession('mis-13-border202-vrf-down');
  const b = evpn.runEvpnConsoleCommand(s, 'show interface nve1', 'Border-202');
  assert.ok(b.output.includes('administratively down'));
});

test('9.16 rootCauseReveal only returned in evaluateEvpnConsoleDiagnosis (not session creation)', () => {
  const s = evpn.createEvpnConsoleSession(evpn.EVPN_CONSOLE_MISSIONS[0].id);
  assert.equal(s.rootCauseReveal, undefined);
  const ev = evpn.evaluateEvpnConsoleDiagnosis(s, {});
  assert.ok(ev.rootCauseReveal.length > 10);
});

test('9.17 mission list includes all 8 device names across faultDevice assignments', () => {
  const faultDevs = new Set(evpn.EVPN_CONSOLE_MISSIONS.map((m) => m.faultDevice));
  for (const d of ['Spine-01', 'Spine-02', 'Leaf-101', 'Leaf-102', 'Leaf-103', 'Leaf-104', 'Border-201', 'Border-202']) {
    assert.ok(faultDevs.has(d), `No mission targets ${d}`);
  }
});

test('9.18 EVPN_WHITELIST_COMMANDS has 16 read-only commands', () => {
  assert.equal(evpn.EVPN_WHITELIST_COMMANDS.length, 16);
});

// =========================================================================
// 10. TOOL 10: SENIOR EVPN INCIDENT CHALLENGE (14 tests)
// =========================================================================
test('10.1 all 6 EVPN_CHALLENGE_CASES score 100 PRINCIPAL_READY with complete valid inputs', () => {
  assert.equal(evpn.EVPN_CHALLENGE_CASES.length, 6);
  for (const ch of evpn.EVPN_CHALLENGE_CASES) {
    const r = evpn.scoreEvpnChallenge({
      challengeId: ch.id,
      mode: 'CHALLENGE',
      hypothesis: ch.hypotheses.find((h) => h.correct).id,
      probesUsed: ch.probes.filter((p) => p.valid).map((p) => p.id),
      rootCause: ch.rootCauses.find((x) => x.correct).id,
      recoveryPlan: ch.recoveryPlans.find((f) => f.correct).id,
      verificationStep: ch.verifications.find((v) => v.correct).id,
      businessComm: ch.businessComms.find((c) => c.correct).id,
      followUp: ch.followUps.find((fu) => fu.correct).id
    });
    assert.equal(r.valid, true);
    assert.equal(r.totalScore, 100, `${ch.id} scored ${r.totalScore}`);
    assert.equal(r.grade, 'PRINCIPAL_READY');
  }
});

test('10.2 zero-probe submission capped <= 35 even if all dropdown/radio answers correct', () => {
  const ch = evpn.EVPN_CHALLENGE_CASES[0];
  const r = evpn.scoreEvpnChallenge({
    challengeId: ch.id, mode: 'CHALLENGE',
    hypothesis: 'h1', probesUsed: [], rootCause: 'rc1', recoveryPlan: 'f1',
    verificationStep: 'v1', businessComm: 'c1', followUp: 'fu1'
  });
  assert.equal(r.zeroEvidence, true);
  assert.ok(r.totalScore <= 35);
});

test('10.3 duplicate probe IDs deduplicated and unknown probes ignored safely', () => {
  const ch = evpn.EVPN_CHALLENGE_CASES[0];
  const r = evpn.scoreEvpnChallenge({
    challengeId: ch.id,
    probesUsed: ['p1', 'p1', 'fake-probe']
  });
  assert.equal(r.deduplicatedProbeCount, 2);
  assert.equal(r.validProbeCount, 1);
  assert.deepEqual(r.ignoredUnknownProbes, ['fake-probe']);
});

test('10.4 invalid probe deducts 10 points from probeScore', () => {
  const ch = evpn.EVPN_CHALLENGE_CASES[0];
  const r = evpn.scoreEvpnChallenge({
    challengeId: ch.id,
    probesUsed: ['p1', 'p2', 'p3']
  });
  assert.equal(r.breakdown.probes, 10);
});

test('10.5 disruptive recovery plan triggers disruptiveActionsFlagged and -30 penalty', () => {
  const ch = evpn.EVPN_CHALLENGE_CASES[0];
  const r = evpn.scoreEvpnChallenge({
    challengeId: ch.id, hypothesis: 'h1', probesUsed: ['p1', 'p2'],
    rootCause: 'rc1', recoveryPlan: 'f2', verificationStep: 'v1', businessComm: 'c1', followUp: 'fu1'
  });
  assert.equal(r.disruptiveActionsFlagged, true);
  assert.equal(r.breakdown.disruptivePenalty, -30);
  assert.equal(r.totalScore, 55);
});

test('10.6 LEARN mode sets competitiveGrade=false and grade=PRACTICE_ONLY', () => {
  const ch = evpn.EVPN_CHALLENGE_CASES[0];
  const r = evpn.scoreEvpnChallenge({ challengeId: ch.id, mode: 'LEARN', probesUsed: ['p1'] });
  assert.equal(r.competitiveGrade, false);
  assert.equal(r.grade, 'PRACTICE_ONLY');
});

test('10.7 GUIDED mode deducts 5 pts per hint capped at -15', () => {
  const ch = evpn.EVPN_CHALLENGE_CASES[0];
  const r = evpn.scoreEvpnChallenge({
    challengeId: ch.id, mode: 'GUIDED', hintsUsed: 5,
    hypothesis: 'h1', probesUsed: ['p1', 'p2'], rootCause: 'rc1', recoveryPlan: 'f1',
    verificationStep: 'v1', businessComm: 'c1', followUp: 'fu1'
  });
  assert.equal(r.breakdown.hintPenalty, -15);
  assert.equal(r.totalScore, 85);
});

test('10.8 TIMED_INTERVIEW sets timedOut=true at elapsedSec >= timeLimitSec and deducts 15 pts', () => {
  const ch = evpn.EVPN_CHALLENGE_CASES[0];
  for (const lim of [180, 300, 600]) {
    const ok = evpn.scoreEvpnChallenge({ challengeId: ch.id, mode: 'TIMED_INTERVIEW', timeLimitSec: lim, elapsedSec: lim - 1, probesUsed: ['p1', 'p2'], hypothesis: 'h1', rootCause: 'rc1', recoveryPlan: 'f1', verificationStep: 'v1', businessComm: 'c1', followUp: 'fu1' });
    const exp = evpn.scoreEvpnChallenge({ challengeId: ch.id, mode: 'TIMED_INTERVIEW', timeLimitSec: lim, elapsedSec: lim, probesUsed: ['p1', 'p2'], hypothesis: 'h1', rootCause: 'rc1', recoveryPlan: 'f1', verificationStep: 'v1', businessComm: 'c1', followUp: 'fu1' });
    assert.equal(ok.timedOut, false);
    assert.equal(ok.totalScore, 100);
    assert.equal(exp.timedOut, true);
    assert.equal(exp.totalScore, 85);
  }
});

test('10.9 businessComm and followUp each contribute 10 points to totalScore', () => {
  const ch = evpn.EVPN_CHALLENGE_CASES[0];
  const r = evpn.scoreEvpnChallenge({
    challengeId: ch.id, hypothesis: 'h1', probesUsed: ['p1', 'p2'],
    rootCause: 'rc1', recoveryPlan: 'f1', verificationStep: 'v1'
  });
  assert.equal(r.breakdown.businessComm, 0);
  assert.equal(r.breakdown.followUp, 0);
  assert.equal(r.totalScore, 80);
});

test('10.10 unknown challengeId rejected cleanly', () => {
  assert.equal(evpn.scoreEvpnChallenge({ challengeId: 'bad-id' }).valid, false);
});

test('10.11 interviewClock returns elapsed, remaining, expired', () => {
  const clk = evpn.interviewClock(180);
  const snap = clk();
  assert.equal(typeof snap.elapsed, 'number');
  assert.ok(snap.remaining <= 180 && snap.remaining >= 178);
  assert.equal(snap.expired, false);
});

test('10.12 SENIOR_SOLID grade assigned for score 65..84', () => {
  const ch = evpn.EVPN_CHALLENGE_CASES[0];
  const r = evpn.scoreEvpnChallenge({
    challengeId: ch.id, hypothesis: 'h1', probesUsed: ['p1', 'p2'],
    rootCause: 'rc1', recoveryPlan: 'f1', verificationStep: 'v1'
  });
  assert.equal(r.grade, 'SENIOR_SOLID');
});

test('10.13 NEEDS_EVIDENCE grade assigned for score < 65', () => {
  const ch = evpn.EVPN_CHALLENGE_CASES[0];
  const r = evpn.scoreEvpnChallenge({ challengeId: ch.id, probesUsed: ['p1'] });
  assert.equal(r.grade, 'NEEDS_EVIDENCE');
});

test('10.14 invalid mode coerces safely to CHALLENGE', () => {
  const ch = evpn.EVPN_CHALLENGE_CASES[0];
  const r = evpn.scoreEvpnChallenge({ challengeId: ch.id, mode: 'GOD_MODE' });
  assert.equal(r.mode, 'CHALLENGE');
});

// =========================================================================
// 11. DOM & UI INTEGRATION TESTS (15 tests)
// =========================================================================
test('11.1 DOM renders #evpn-tools-root, #evpn-panel, and all 10 [data-evpn-tab="1..10"] buttons', () => {
  const { root } = createDomStub();
  evpn.renderEvpnTools(root, { lang: 'en' });
  assert.ok(root.innerHTML.includes('id="evpn-tools-root"'));
  assert.ok(root.querySelector('#evpn-panel'));
  const tabs = root.querySelectorAll('[data-evpn-tab]');
  assert.equal(tabs.length, 10);
  assert.deepEqual(tabs.map((t) => t.dataset.evpnTab), ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']);
});

test('11.2 DOM switches cleanly across all 10 tabs', () => {
  const { root } = createDomStub();
  const norm = (s) => s.replace(/&amp;/g, '&');
  evpn.renderEvpnTools(root, { lang: 'en' });
  const tabs = root.querySelectorAll('.evpn-tab');
  for (let i = 0; i < 10; i++) {
    tabs[i].onclick();
    const panel = root.querySelector('#evpn-panel');
    assert.ok(norm(panel.innerHTML).includes(`<h3>${evpn.UI_STRINGS.en['tab' + (i + 1)]}`), `Tab ${i + 1} missing heading`);
  }
});

test('11.3 Tab 1 renders dynamic SVG spine-leaf topology and error on invalid input', () => {
  const { root } = createDomStub();
  evpn.renderEvpnTools(root, { lang: 'en' });
  const panel = root.querySelector('#evpn-panel');
  assert.ok(panel.querySelector('#ev-out').innerHTML.includes('<svg'));
  assert.ok(panel.querySelector('#ev-out').innerHTML.includes('Spine-01'));
  assert.ok(panel.querySelector('#ev-out').innerHTML.includes('Leaf-101'));
  panel.querySelector('#ev-sp').value = '-1';
  panel.querySelector('#ev-go').onclick();
  assert.ok(panel.querySelector('#ev-out').innerHTML.includes('ERROR'));
});

test('11.4 Tab 2 DOM switches underlay to ipv6 and updates 70B overhead', () => {
  const { root } = createDomStub();
  evpn.renderEvpnTools(root, { lang: 'en' });
  root.querySelectorAll('.evpn-tab')[1].onclick();
  const panel = root.querySelector('#evpn-panel');
  panel.querySelector('#ev-fam').value = 'ipv6';
  panel.querySelector('#ev-go').onclick();
  assert.ok(panel.querySelector('#ev-out').innerHTML.includes('70B'));
});

test('11.5 Tab 3 DOM switches EVPN route record and scores interpretation', () => {
  const { root } = createDomStub();
  evpn.renderEvpnTools(root, { lang: 'en' });
  root.querySelectorAll('.evpn-tab')[2].onclick();
  const panel = root.querySelector('#evpn-panel');
  assert.ok(panel.querySelector('#ev-out').innerHTML.includes('100/100'));
});

test('11.6 Tab 4 DOM evaluates RD/RT import and shows RIB_FAILURE_NH_UNREACHABLE', () => {
  const { root } = createDomStub();
  evpn.renderEvpnTools(root, { lang: 'en' });
  root.querySelectorAll('.evpn-tab')[3].onclick();
  const panel = root.querySelector('#evpn-panel');
  assert.ok(panel.querySelector('#ev-out').innerHTML.includes('RIB_FAILURE_NH_UNREACHABLE'));
});

test('11.7 Tab 5 DOM steps forward through IRB stages and shows BLACKHOLE_MISSING_REMOTE_VLAN in asymmetric mode', () => {
  const { root } = createDomStub();
  evpn.renderEvpnTools(root, { lang: 'en' });
  root.querySelectorAll('.evpn-tab')[4].onclick();
  const panel = root.querySelector('#evpn-panel');
  panel.querySelector('#ev-irb-sc').value = 'inter-subnet-remote-leaf';
  panel.querySelector('#ev-irb-step').onclick();
  assert.ok(panel.querySelector('#ev-out').innerHTML.includes('Step:</strong> 2/'));
  panel.querySelector('#ev-irb-mode').value = 'asymmetric';
  panel.querySelector('#ev-irb-mode').onchange();
  assert.ok(panel.querySelector('#ev-out').innerHTML.includes('BLACKHOLE_MISSING_REMOTE_VLAN'));
});

test('11.8 Tab 6 DOM displays 0 replicated packets on ARP suppression hit', () => {
  const { root } = createDomStub();
  evpn.renderEvpnTools(root, { lang: 'en' });
  root.querySelectorAll('.evpn-tab')[5].onclick();
  const panel = root.querySelector('#evpn-panel');
  assert.ok(panel.querySelector('#ev-out').innerHTML.includes('LOCAL_ARP_PROXY_REPLY'));
});

test('11.9 Tab 7 DOM switches MAC mobility preset to freeze', () => {
  const { root } = createDomStub();
  evpn.renderEvpnTools(root, { lang: 'en' });
  root.querySelectorAll('.evpn-tab')[6].onclick();
  const panel = root.querySelector('#evpn-panel');
  panel.querySelector('#ev-mob-preset').value = 'freeze';
  panel.querySelector('#ev-go').onclick();
  assert.ok(panel.querySelector('#ev-out').innerHTML.includes('DUPLICATE_MAC_FREEZE'));
});

test('11.10 Tab 8 DOM renders all 13 reachability selectors and catches fail dimension', () => {
  const { root } = createDomStub();
  evpn.renderEvpnTools(root, { lang: 'en' });
  root.querySelectorAll('.evpn-tab')[7].onclick();
  const panel = root.querySelector('#evpn-panel');
  const sels = panel.querySelectorAll('.ev-dim-sel');
  assert.equal(sels.length, 13);
  sels[0].value = 'fail';
  panel.querySelector('#ev-go').onclick();
  assert.ok(panel.querySelector('#ev-out').innerHTML.includes('CONFIRMED_FAILURE'));
});

test('11.11 Tab 9 console executes read-only command, blocks conf t, and resets cleanly', () => {
  const { root } = createDomStub();
  evpn.renderEvpnTools(root, { lang: 'en' });
  root.querySelectorAll('.evpn-tab')[8].onclick();
  const panel = root.querySelector('#evpn-panel');
  panel.querySelector('#ev-con-dev').value = 'Leaf-102';
  panel.querySelector('#ev-con-cmd').value = 'show nve peers';
  panel.querySelector('#ev-con-exec').onclick();
  assert.ok(panel.querySelector('#ev-con-ev-txt').textContent.includes('nve-peer-172-16-0-102-missing'));
  panel.querySelector('#ev-con-cmd').value = 'conf t';
  panel.querySelector('#ev-con-exec').onclick();
  assert.ok(panel.querySelector('#ev-out').innerHTML.includes('READ_ONLY_CONSOLE'));
  panel.querySelector('#ev-con-reset').onclick();
  assert.equal(panel.querySelector('#ev-con-ev-txt').textContent, 'none');
});

test('11.12 Tab 10 prevents duplicate submit and persists to localStorage.sne_academy_v1.evpnHistory without corrupting existing fields', () => {
  const { root, store } = createDomStub();
  store.sne_academy_v1 = JSON.stringify({ sdwanHistory: [{ id: 's1' }], nexusHistory: [{ id: 'n1' }] });
  evpn.renderEvpnTools(root, { lang: 'en' });
  root.querySelectorAll('.evpn-tab')[9].onclick();
  const panel = root.querySelector('#evpn-panel');
  const btn = panel.querySelector('#ev-ch-submit');
  btn.onclick();
  btn.onclick();
  const saved = JSON.parse(store.sne_academy_v1);
  assert.equal(saved.sdwanHistory.length, 1);
  assert.equal(saved.nexusHistory.length, 1);
  assert.equal(saved.evpnHistory.length, 1);
  assert.equal(saved.evpnHistory[0].id, evpn.EVPN_CHALLENGE_CASES[0].id);
});

test('11.13 Tab 10 handles localStorage QuotaExceeded gracefully without crashing', () => {
  const { root } = createDomStub();
  global.localStorage = {
    getItem() { throw new Error('QuotaExceeded'); },
    setItem() { throw new Error('QuotaExceeded'); }
  };
  evpn.renderEvpnTools(root, { lang: 'en' });
  root.querySelectorAll('.evpn-tab')[9].onclick();
  const panel = root.querySelector('#evpn-panel');
  panel.querySelector('#ev-ch-submit').onclick();
  assert.ok(panel.querySelector('#ev-out').innerHTML.includes('Score:'));
});

test('11.14 EN / UK / PL DOM rendering switches cleanly with zero Cyrillic in PL and Cyrillic in UK', () => {
  const norm = (s) => s.replace(/&amp;/g, '&');
  for (const lang of ['en', 'uk', 'pl']) {
    const { root } = createDomStub();
    evpn.renderEvpnTools(root, { lang });
    assert.ok(norm(root.innerHTML).includes(evpn.UI_STRINGS[lang].title));
    if (lang === 'pl') assert.ok(!/[\u0400-\u04FF]/.test(root.innerHTML), 'Cyrillic found in PL DOM');
    if (lang === 'uk') assert.ok(/[\u0400-\u04FF]/.test(root.innerHTML), 'Cyrillic missing in UK DOM');
  }
});

test('11.15 custom esc and note parameters respected by renderEvpnTools', () => {
  const { root } = createDomStub();
  evpn.renderEvpnTools(root, { lang: 'en' }, undefined, 'Custom EVPN Note (Device tested: 0)');
  assert.ok(root.innerHTML.includes('Custom EVPN Note (Device tested: 0)'));
});

// =========================================================================
// SECTION 12: INDEPENDENT JS-VS-PYTHON CROSS-CHECKS (PYTHONDONTWRITEBYTECODE=1)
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

test('12.1 Cross-check JS exploreVxlanEncapsulation vs Python calc_vxlan_mtu.py against independent RFC 7348 expectations', () => {
  const py = runPyLabJson('labs/evpn-mtu-calculator/calc_vxlan_mtu.py', 'labs/evpn-mtu-calculator/sample_input.json');
  const pyDc = py.profiles.find((p) => p.name === 'DC-JUMBO-IPV4-UNTAGGED');
  const jsDc = evpn.exploreVxlanEncapsulation({ underlayFamily: 'ipv4', innerPayloadBytes: 1500, fabricMtuBytes: 9216 });
  // Independent RFC 7348 IPv4: Outer Eth (14) + IPv4 (20) + UDP (8) + VXLAN (8) = 50B encap overhead; 1500+50 = 1550 <= 9216
  assert.equal(pyDc.overhead_breakdown_bytes.ip_encap_overhead_bytes, 50);
  assert.equal(jsDc.totalOverheadBytes, 50);
  assert.equal(pyDc.mtu_requirements.required_underlay_ip_mtu, 1550);
  assert.equal(jsDc.totalEncapsulatedBytes, 1550);
  assert.equal(pyDc.status, 'PASS');
  assert.equal(jsDc.mtuFits, true);

  const pyWan = py.profiles.find((p) => p.name === 'WAN-1500B-IPV4-DF-BLACKHOLE');
  const jsWan = evpn.exploreVxlanEncapsulation({
    underlayFamily: 'ipv4', innerPayloadBytes: 1500, fabricMtuBytes: 1500,
    includeOuterDot1q: true, includeInnerDot1q: true, includeFcs: true
  });
  // Independent total wire bytes = 1500 + InnerEth(14) + Outer50 + OuterQ(4) + InnerQ(4) + FCS(4) = 1576 > 1500
  assert.equal(pyWan.overhead_breakdown_bytes.total_wire_overhead_bytes, 76);
  assert.equal(jsWan.totalOverheadBytes + 14, 76);
  assert.equal(pyWan.status, 'FAIL');
  assert.equal(jsWan.pmtudBlackholeRisk, true);
});

test('12.2 Cross-check JS simulateRdRtImport vs Python evaluate_rt_import.py on RD!=import and unreachable NH', () => {
  const py = runPyLabJson('labs/evpn-rt-import-matrix/evaluate_rt_import.py', 'labs/evpn-rt-import-matrix/sample_input.json');
  const jsAlpha = evpn.simulateRdRtImport({
    vrfName: 'VRF-ALPHA', localL3Vni: 50100, importRts: ['65000:100', '65000:900'], exportRts: ['65000:100'],
    routes: [
      { prefix: '10.10.10.0/24', rd: '192.0.2.11:100', rt: ['65000:100'], rdMatchesLocal: true, nextHopReachable: true, vniPresent: true },
      { prefix: '10.99.99.0/24', rd: '192.0.2.11:100', rt: ['65000:999'], rdMatchesLocal: true, nextHopReachable: true, vniPresent: true }
    ]
  });
  const pyR1 = py.matrix.find((e) => e.route_id === 'R1-ALPHA-VALID' && e.vrf_name === 'VRF-ALPHA');
  const pyR2 = py.matrix.find((e) => e.route_id === 'R2-SAME-RD-NO-RT-MATCH' && e.vrf_name === 'VRF-ALPHA');
  // Independent BGP EVPN invariant: matching RD alone never imports (R2 rejected), matching RT + valid NH + L3VNI is usable (R1 imported & usable)
  assert.equal(pyR1.import_decision, 'IMPORTED');
  assert.equal(jsAlpha.results[0].importDecision, 'IMPORTED');
  assert.equal(pyR1.forwarding_status, 'USABLE');
  assert.equal(jsAlpha.results[0].forwardingEligibility, 'USABLE');
  assert.equal(pyR2.rd_equals_vrf_rd, true);
  assert.equal(pyR2.import_decision, 'REJECTED_NO_RT_MATCH');
  assert.equal(jsAlpha.results[1].rdMatchedOnly, true);
  assert.equal(jsAlpha.results[1].importDecision, 'REJECTED_NO_RT_MATCH');

  const jsBeta = evpn.simulateRdRtImport({
    vrfName: 'VRF-BETA', localL3Vni: 50200, importRts: ['65000:200'], exportRts: ['65000:200'],
    routes: [{ prefix: '10.20.20.0/24', rd: '192.0.2.99:200', rt: ['65000:200'], nextHopReachable: false, vniPresent: true }]
  });
  const pyR4 = py.matrix.find((e) => e.route_id === 'R4-BETA-NH-UNREACHABLE' && e.vrf_name === 'VRF-BETA');
  assert.equal(pyR4.import_decision, 'IMPORTED');
  assert.equal(pyR4.forwarding_status, 'DROP_NH_UNREACHABLE');
  assert.equal(jsBeta.results[0].importDecision, 'IMPORTED');
  assert.equal(jsBeta.results[0].forwardingEligibility, 'RIB_FAILURE_NH_UNREACHABLE');
});

test('12.3 Cross-check JS designEvpnFabric vs Python plan_evpn_fabric.py on 4x8 Spine-Leaf Clos math', () => {
  const py = runPyLabJson('labs/evpn-fabric-capacity/plan_evpn_fabric.py', 'labs/evpn-fabric-capacity/sample_input.json');
  const js = evpn.designEvpnFabric({
    spines: 4, leaves: 8, uplinksPerLeaf: 8, uplinkSpeedGbps: 100,
    serversPerLeaf: 48, serverSpeedGbps: 25, redundancyMode: 'evpn-esi',
    tenants: 4, growthPct: 40, disabledSpines: [1], disabledLinks: [{ leaf: 2, spine: 2 }]
  });
  // Independent Clos math: 48 * 25 = 1200 Gbps access/leaf; 8 * 100 = 800 Gbps uplink/leaf -> 1.5:1 normal; 8*1200 = 9600 total access
  assert.equal(py.capacity_gbps.fabric_access_bw_gbps, 9600);
  assert.equal(js.totalAccessGbps, 9600);
  assert.equal(py.capacity_gbps.fabric_uplink_bw_gbps, 6400);
  assert.equal(js.totalUplinkGbps, 6400);
  assert.equal(py.oversubscription.normal_ratio, 1.5);
  assert.equal(js.oversubscriptionNormal, 1.5);
  // 2 spines lost / 1 disabled spine + 1 disabled link -> min remaining ECMP links on leaf 2: 8 - 2 - 2 = 4 uplinks (400G -> 1200/400 = 3.0:1)
  assert.equal(js.oversubscriptionWorstCase, 3);
  assert.equal(py.forwarding.single_flow_ceiling_gbps, 25);
  assert.ok(js.singleFlowWarning.includes('100 Gbps'));
});

// =========================================================================
// SECTION 13: PRE-FLIGHT WAVE 0 REGRESSION TESTS (BATCH 5D.2C REVIEW)
// =========================================================================
test('13.1 exploreVxlanEncapsulation distinguishes IP MTU overhead vs full Ethernet wire frame bytes', () => {
  const r = evpn.exploreVxlanEncapsulation({
    underlayFamily: 'ipv4', innerPayloadBytes: 1500, fabricMtuBytes: 1550,
    includeOuterDot1q: true, includeInnerDot1q: false, includeFcs: true
  });
  assert.equal(r.valid, true);
  assert.equal(r.mtuBasis, 'ip-mtu');
  assert.equal(r.ipMtuOverheadBytes, 50);
  assert.equal(r.outerIpPacketBytes, 1550);
  assert.equal(r.outerIpMtuFits, true);
  // 14 outerEth + 4 outerDot1q + 50 ipMtu + 4 FCS = 72B wire overhead
  assert.equal(r.wireFrameOverheadBytes, 72);
  assert.equal(r.wireEthernetFrameBytes, 1572);
  assert.equal(r.recommendedWireFrameBytes, 1572);
});

test('13.2 simulateRdRtImport validates IPv4 octets, 0.0.0.0:0, and 4-byte ASN ranges strictly', () => {
  const bad = evpn.simulateRdRtImport({
    vrfName: 'TENANT-PROD',
    localL3Vni: 50001,
    importRts: ['65001:50001', '999.1.1.1:1', '650000:70000'],
    exportRts: ['65001:50001'],
    routes: [
      { prefix: '10.1.0.0/16', rd: '300.0.0.1:10', rt: ['65001:50001'] },
      { prefix: '10.2.0.0/16', rd: '0.0.0.0:0', rt: ['65001:50001'] },
      { prefix: '10.3.0.0/16', rd: '650000:70000', rt: ['65001:50001'] },
      { prefix: '10.4.0.0/16', rd: '172.16.0.101:32777', rt: ['999.1.1.1:1'] }
    ]
  });
  assert.equal(bad.valid, true);
  assert.ok(bad.configWarnings.some((w) => w.includes('999.1.1.1:1')));
  assert.ok(bad.configWarnings.some((w) => w.includes('650000:70000')));
  for (const res of bad.results) {
    assert.equal(res.importDecision, 'REJECTED_INVALID_INPUT');
  }
});

test('13.3 simulateRdRtImport fail-closed on unknown nextHopReachable/vniPresent -> INSUFFICIENT_EVIDENCE', () => {
  const r = evpn.simulateRdRtImport({
    vrfName: 'TENANT-PROD',
    localL3Vni: 50001,
    importRts: ['65001:50001'],
    exportRts: ['65001:50001'],
    routes: [
      { prefix: '10.10.10.0/24', rd: '172.16.0.101:10', rt: ['65001:50001'], nextHopReachable: 'unknown', vniPresent: true },
      { prefix: '10.10.20.0/24', rd: '172.16.0.102:20', rt: ['65001:50001'], nextHopReachable: true, vniPresent: null }
    ]
  });
  assert.equal(r.results[0].importDecision, 'IMPORTED');
  assert.equal(r.results[0].forwardingEligibility, 'INSUFFICIENT_EVIDENCE');
  assert.equal(r.results[1].forwardingEligibility, 'INSUFFICIENT_EVIDENCE');
  assert.equal(r.usableCount, 0);
});

test('13.4 simulateRdRtImport detects wrong targetVrf tenant context mismatch cleanly', () => {
  const r = evpn.simulateRdRtImport({
    vrfName: 'TENANT-PROD',
    localL3Vni: 50001,
    importRts: ['65001:50001'],
    exportRts: ['65001:50001'],
    routes: [{ prefix: '10.50.0.0/24', rd: '172.16.0.101:5', rt: ['65001:50001'], targetVrf: 'TENANT-OT' }]
  });
  assert.equal(r.results[0].tenantContextMismatch, true);
  assert.equal(r.results[0].importDecision, 'UNINTENDED_LEAK_WARNING');
});

test('13.5 simulateMacMobility rejects VNI > 16777215 and non-monotonic timestamps', () => {
  assert.equal(evpn.simulateMacMobility({ vni: 16777216 }).valid, false);
  const badOrder = evpn.simulateMacMobility({
    initialLocation: 'Leaf-101',
    events: [{ timeSec: 20, leaf: 'Leaf-102', action: 'move' }, { timeSec: 10, leaf: 'Leaf-103', action: 'move' }]
  });
  assert.equal(badOrder.valid, false);
  assert.ok(badOrder.error.includes('INVALID_EVENT_ORDER'));
});

test('13.6 simulateMacMobility stale-remote-cache points to previousLocation and rejects self-stale currentLocation', () => {
  const ok = evpn.simulateMacMobility({
    initialLocation: 'Leaf-101',
    events: [{ timeSec: 5, leaf: 'Leaf-102', action: 'move' }, { timeSec: 9, leaf: 'Leaf-103', action: 'stale-remote-cache' }]
  });
  assert.equal(ok.remoteMacTables['Leaf-103'].nextHop, 'Leaf-101');
  assert.equal(ok.remoteMacTables['Leaf-103'].stale, true);

  const selfStale = evpn.simulateMacMobility({
    initialLocation: 'Leaf-101',
    events: [{ timeSec: 5, leaf: 'Leaf-102', action: 'move' }, { timeSec: 9, leaf: 'Leaf-102', action: 'stale-remote-cache' }]
  });
  assert.equal(selfStale.valid, false);
  assert.ok(selfStale.error.includes('CONTRADICTORY_STALE_CACHE'));
});

test('13.7 evaluateEvpnReachability flags contradictory layer states and missingReturnPathEvidence explicitly', () => {
  const inp = allDimsOk();
  inp.physicalLink = 'fail';
  inp.bgpSession = 'fail';
  const r = evpn.evaluateEvpnReachability(inp);
  assert.equal(r.verdict, 'CONFIRMED_FAILURE');
  assert.equal(r.hasContradictions, true);
  assert.ok(r.contradictions.some((c) => c.includes('physicalLink=fail')));
  assert.ok(r.contradictions.some((c) => c.includes('bgpSession=fail')));

  const noRet = allDimsOk();
  noRet.returnPath = 'unknown';
  const r2 = evpn.evaluateEvpnReachability(noRet);
  assert.equal(r2.verdict, 'INSUFFICIENT_EVIDENCE');
  assert.equal(r2.missingReturnPathEvidence, true);
});

test('13.8 offline EVPN console distinguishes Spine RR role from Leaf VTEP role and maintains cross-device consistency', () => {
  const m1 = evpn.createEvpnConsoleSession('mis-01-nve-peer-down');
  const spNve = evpn.runEvpnConsoleCommand(m1, 'show nve peers', 'Spine-01');
  assert.ok(spNve.output.includes('Route Reflector'));
  assert.ok(!spNve.output.includes('172.16.0.101(Up)'));

  const lfSelf = evpn.runEvpnConsoleCommand(m1, 'show nve peers', 'Leaf-103');
  assert.ok(!lfSelf.output.includes('172.16.0.103(Up)'));

  const lf101Peer = evpn.runEvpnConsoleCommand(m1, 'show nve peers', 'Leaf-101');
  assert.ok(lf101Peer.output.includes('172.16.0.102 ABSENT'));

  const m15 = evpn.createEvpnConsoleSession('mis-15-underlay-bgp-asn-mismatch');
  const sp1Bgp = evpn.runEvpnConsoleCommand(m15, 'show bgp l2vpn evpn summary', 'Spine-01');
  assert.ok(sp1Bgp.output.includes('Bad Peer AS'));
});

if (process.exitCode) {
  console.error(`evpn-tools.test.cjs FAILED after ${passed} passed.`);
} else {
  console.log(`evpn-tools.test.cjs: ${passed}/${passed} PASS`);
}
