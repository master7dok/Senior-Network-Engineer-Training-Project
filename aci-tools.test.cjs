'use strict';
/**
 * Comprehensive Unit, Boundary, Negative, Localization & DOM UI Test Suite for aci-tools.js.
 * Covers all 12 EuroForge Cisco ACI engineering tools (>= 220 tests).
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const aci = require('./aci-tools.js');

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
        aciTab: attrs.aciTab,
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
          const tabM = attrStr.match(/\bdata-aci-tab="([^"]+)"/i);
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
            aciTab: tabM ? tabM[1] : undefined,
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
            if (p.startsWith('[data-aci-tab') && ch.dataset.aciTab !== undefined) { out.push(ch); break; }
            if (p.includes('input') && ch.type !== 'select' && ch.type !== 'button' && p.includes(':checked') && ch.checked) { out.push(ch); break; }
            if (p.includes('#aci-ic-form input') && (ch.type === 'radio' || ch.type === 'checkbox')) { out.push(ch); break; }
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
test('0.1 offline hygiene: zero fetch(), eval(), new Function() in aci-tools.js', () => {
  const src = fs.readFileSync('./aci-tools.js', 'utf8');
  assert.ok(!/\bfetch\s*\(/.test(src));
  assert.ok(!/\beval\s*\(/.test(src));
  assert.ok(!/new\s+Function\s*\(/.test(src));
});

test('0.2 UMD exports all 12 tools and required constants', () => {
  const required = [
    'EDUCATIONAL_NOTE', 'UI_STRINGS', 'EUROFORGE_ACI_REF', 'APIC_MIT_OBJECTS',
    'ACI_POLICY_CHALLENGES', 'ACI_PACKET_WALKS', 'ACI_L3OUT_SCENARIOS',
    'APIC_API_STAGES', 'ACI_CONSOLE_MISSIONS', 'ACI_MIGRATION_TYPES', 'ACI_INCIDENT_CASES',
    'designAciFabric', 'renderAciFabricSvg', 'exploreApicMit', 'validateAccessPolicyChain',
    'designTenantModel', 'simulateAciContract', 'simulateEndpointLearning', 'walkAciPacket',
    'simulateL3Out', 'runApicApiWorkshop', 'runAciConsole', 'evaluateAciMigrationPlan',
    'interviewClock', 'scoreAciIncidentCommander', 'renderAciTools'
  ];
  for (const k of required) assert.ok(aci[k] !== undefined, `Missing export ${k}`);
});

test('0.3 UI_STRINGS has identical keys in en/uk/pl; zero Cyrillic in pl; Cyrillic in uk', () => {
  const enK = Object.keys(aci.UI_STRINGS.en).sort();
  assert.deepEqual(Object.keys(aci.UI_STRINGS.uk).sort(), enK);
  assert.deepEqual(Object.keys(aci.UI_STRINGS.pl).sort(), enK);
  const plText = Object.values(aci.UI_STRINGS.pl).join(' ') + ' ' + aci.EDUCATIONAL_NOTE.pl;
  const ukText = Object.values(aci.UI_STRINGS.uk).join(' ') + ' ' + aci.EDUCATIONAL_NOTE.uk;
  assert.ok(!/[\u0400-\u04FF]/.test(plText));
  assert.ok(/[\u0400-\u04FF]/.test(ukText));
});

test('0.4 EDUCATIONAL_NOTE marks outputs as Simulated evidence · Device tested: 0', () => {
  for (const l of ['en', 'uk', 'pl']) {
    assert.ok(aci.EDUCATIONAL_NOTE[l].includes('Simulated evidence'));
    assert.ok(aci.EDUCATIONAL_NOTE[l].includes('Device tested: 0'));
  }
});

test('0.5 EUROFORGE_ACI_REF contains canonical synthetic entities', () => {
  assert.equal(aci.EUROFORGE_ACI_REF.infraVlan, 3967);
  assert.equal(aci.EUROFORGE_ACI_REF.tenant, 'TEN-PRODUCTION');
  assert.equal(aci.EUROFORGE_ACI_REF.vrf, 'VRF-PROD');
  assert.equal(aci.EUROFORGE_ACI_REF.l3out, 'L3OUT-WAN-BGP');
  assert.equal(aci.EUROFORGE_ACI_REF.access.physDom, 'PHYS-DOM-PROD');
});

test('0.6 Threshold checks on challenge/walk/scenario/mission/case counts', () => {
  assert.ok(aci.ACI_POLICY_CHALLENGES.length >= 32);
  assert.ok(aci.ACI_PACKET_WALKS.length >= 30);
  assert.ok(aci.ACI_L3OUT_SCENARIOS.length >= 20);
  assert.ok(aci.ACI_CONSOLE_MISSIONS.length >= 20);
  assert.ok(aci.ACI_INCIDENT_CASES.length >= 6);
});

test('0.7 No proprietary Cisco APIC artwork or real credentials embedded', () => {
  const src = fs.readFileSync('./aci-tools.js', 'utf8');
  assert.ok(!/apic\.cisco\.com/i.test(src));
  assert.ok(!/password\s*[:=]\s*['"][^'"]+['"]/i.test(src));
});

test('0.8 All 12 tab labels present in UI_STRINGS', () => {
  for (let i = 1; i <= 12; i++) {
    assert.ok(aci.UI_STRINGS.en['tab' + i]);
    assert.ok(aci.UI_STRINGS.uk['tab' + i]);
    assert.ok(aci.UI_STRINGS.pl['tab' + i]);
  }
});

// =========================================================================
// 1. TOOL 1: ACI FABRIC DESIGNER (14 tests)
// =========================================================================
test('1.1 Default 1-pod 3-APIC 2-Spine 6-Leaf fabric is HEALTHY', () => {
  const r = aci.designAciFabric();
  assert.equal(r.valid, true);
  assert.equal(r.quorumAlive, true);
  assert.equal(r.dataPlaneForwardingAlive, true);
  assert.equal(r.newPolicyCommitsAllowed, true);
  assert.equal(r.fabricVerdict, 'HEALTHY');
});

test('1.2 Losing 1/3 APICs yields DEGRADED_QUORUM_SURVIVED with commits allowed', () => {
  const r = aci.designAciFabric({ apicCount: 3, disabledDevices: 'APIC-ALPHA-03' });
  assert.equal(r.upApics, 2);
  assert.equal(r.quorumAlive, true);
  assert.equal(r.managementPlaneStatus, 'DEGRADED_QUORUM_SURVIVED');
  assert.equal(r.newPolicyCommitsAllowed, true);
});

test('1.3 Losing 2/3 APICs loses quorum (commits fail) while data-plane forwarding SURVIVES', () => {
  const r = aci.designAciFabric({ apicCount: 3, disabledDevices: 'APIC-ALPHA-02,APIC-ALPHA-03' });
  assert.equal(r.upApics, 1);
  assert.equal(r.quorumAlive, false);
  assert.equal(r.managementPlaneStatus, 'QUORUM_LOST_READ_ONLY');
  assert.equal(r.newPolicyCommitsAllowed, false);
  assert.equal(r.dataPlaneForwardingAlive, true);
  assert.equal(r.fabricVerdict, 'FORWARDING_SURVIVES_POLICY_COMMITS_FAILED');
});

test('1.4 Losing all 3 APICs sets CLUSTER_DOWN while data plane still survives', () => {
  const r = aci.designAciFabric({ apicCount: 3, disabledDevices: 'APIC-ALPHA-01 APIC-ALPHA-02 APIC-ALPHA-03' });
  assert.equal(r.managementPlaneStatus, 'CLUSTER_DOWN');
  assert.equal(r.dataPlaneForwardingAlive, true);
});

test('1.5 Losing all spines isolates data plane even if APIC quorum is alive', () => {
  const r = aci.designAciFabric({ spineCount: 2, disabledDevices: 'ALPHA-SPINE-101 ALPHA-SPINE-102' });
  assert.equal(r.quorumAlive, true);
  assert.equal(r.dataPlaneForwardingAlive, false);
  assert.equal(r.fabricVerdict, 'DATA_PLANE_ISOLATED');
});

test('1.6 Even APIC count triggers split-brain warning', () => {
  const r = aci.designAciFabric({ apicCount: 2 });
  assert.equal(r.valid, true);
  assert.ok(r.warnings.some((w) => w.includes('Even APIC count')));
});

test('1.7 Single APIC triggers zero controller redundancy warning', () => {
  const r = aci.designAciFabric({ apicCount: 1 });
  assert.equal(r.valid, true);
  assert.ok(r.warnings.some((w) => w.includes('zero controller redundancy')));
});

test('1.8 Multi-Pod pods=2 and pods=3 accepted cleanly', () => {
  assert.equal(aci.designAciFabric({ pods: 2 }).pods, 2);
  assert.equal(aci.designAciFabric({ pods: 3 }).pods, 3);
});

test('1.9 Rejects invalid pods count', () => {
  assert.equal(aci.designAciFabric({ pods: 4 }).valid, false);
  assert.equal(aci.designAciFabric({ pods: 0 }).valid, false);
});

test('1.10 Rejects borderLeafCount > leafCount or negative counts', () => {
  assert.equal(aci.designAciFabric({ leafCount: 2, borderLeafCount: 3 }).valid, false);
  assert.equal(aci.designAciFabric({ spineCount: -1 }).valid, false);
  assert.equal(aci.designAciFabric({ apicCount: 0 }).valid, false);
});

test('1.11 Rejects non-positive uplinkCapacityGbps', () => {
  assert.equal(aci.designAciFabric({ uplinkCapacityGbps: 0 }).valid, false);
});

test('1.12 Disabled fabric links reduce upLinks and totalFabricCapacityGbps', () => {
  const full = aci.designAciFabric({ spineCount: 2, leafCount: 2, borderLeafCount: 0, uplinkCapacityGbps: 100 });
  const deg = aci.designAciFabric({ spineCount: 2, leafCount: 2, borderLeafCount: 0, uplinkCapacityGbps: 100, disabledLinks: 'ALPHA-LEAF-101--ALPHA-SPINE-101' });
  assert.equal(full.upLinks, 4);
  assert.equal(deg.upLinks, 3);
  assert.equal(deg.totalFabricCapacityGbps, 300);
});

test('1.13 renderAciFabricSvg produces valid SVG and escapes custom label', () => {
  const d = aci.designAciFabric();
  const svg = aci.renderAciFabricSvg(d, { topologyLbl: '<script>x</script>' });
  assert.ok(svg.includes('<svg'));
  assert.ok(!svg.includes('<script>'));
});

test('1.14 renderAciFabricSvg returns empty string for invalid design', () => {
  assert.equal(aci.renderAciFabricSvg({ valid: false }), '');
});

// =========================================================================
// 2. TOOL 2: APIC MIT EXPLORER (16 tests)
// =========================================================================
for (const cls of Object.keys(aci.APIC_MIT_OBJECTS)) {
  test(`2.x exploreApicMit resolves MIT class ${cls}`, () => {
    const r = aci.exploreApicMit({ objectClass: cls });
    assert.equal(r.valid, true);
    assert.equal(r.objectClass, cls);
    assert.ok(r.dn.length > 0);
    assert.ok(r.rn.length > 0);
    assert.ok(r.jsonRep[cls]);
    assert.ok(r.xmlRep.includes(`<${cls}`));
  });
}

test('2.13 Custom tenantName and objectName update DN and RN cleanly', () => {
  const r = aci.exploreApicMit({ objectClass: 'fvBD', tenantName: 'TEN-CUSTOM', objectName: 'BD-CUSTOM-99' });
  assert.equal(r.valid, true);
  assert.equal(r.dn, 'uni/tn-TEN-CUSTOM/BD-BD-CUSTOM-99');
  assert.equal(r.rn, 'BD-BD-CUSTOM-99');
});

test('2.14 Unknown MIT class fails cleanly', () => {
  const r = aci.exploreApicMit({ objectClass: 'fvDoesNotExist' });
  assert.equal(r.valid, false);
});

test('2.15 XML representation escapes attribute values', () => {
  const r = aci.exploreApicMit({ objectClass: 'fvTenant', objectName: 'BAD"<>' });
  assert.ok(!r.xmlRep.includes('BAD"<>'));
});

test('2.16 moqueryEquivalent returned for valid class', () => {
  const r = aci.exploreApicMit({ objectClass: 'vzBrCP' });
  assert.ok(r.moqueryEquivalent.includes('moquery -c vzBrCP'));
});

// =========================================================================
// 3. TOOL 3: ACCESS POLICY DEPENDENCY DESIGNER (16 tests)
// =========================================================================
const baseAccess = {
  vlanPoolName: 'VP-PHYS-STATIC',
  vlanPoolMode: 'static',
  vlanPoolStart: 101,
  vlanPoolEnd: 120,
  encapVlan: 103,
  domainName: 'PHYS-DOM-PROD',
  domainType: 'physical',
  aepName: 'AEP-PROD-SERVERS',
  ipgName: 'IPG-VPC-SRV-LACP',
  portSelector: 'Node 111-112 Eth1/10'
};

test('3.1 Valid canonical EuroForge static bare-metal chain returns VALID_PROGRAMMED', () => {
  const r = aci.validateAccessPolicyChain(baseAccess);
  assert.equal(r.valid, true);
  assert.equal(r.verdict, 'VALID_PROGRAMMED');
  assert.equal(r.programmedOnLeaf, true);
  assert.equal(r.linkUpTrafficDropped, false);
});

test('3.2 Missing mandatory evidence fails closed with INSUFFICIENT_EVIDENCE', () => {
  const r = aci.validateAccessPolicyChain({ ...baseAccess, vlanPoolName: '   ' });
  assert.equal(r.valid, false);
  assert.equal(r.verdict, 'INSUFFICIENT_EVIDENCE');
  assert.ok(r.missingEvidence.includes('vlanPoolName'));
});

test('3.3 Infra VLAN 3967 overlap in VLAN pool range rejected as CONFLICTING_POLICY', () => {
  const r = aci.validateAccessPolicyChain({ ...baseAccess, vlanPoolStart: 3900, vlanPoolEnd: 4000, encapVlan: 3910 });
  assert.equal(r.valid, false);
  assert.equal(r.verdict, 'CONFLICTING_POLICY');
  assert.ok(r.conflicts.some((c) => c.includes('INFRA_VLAN_CONFLICT')));
});

test('3.4 Encap VLAN 3967 rejected as INFRA_VLAN_CONFLICT', () => {
  const r = aci.validateAccessPolicyChain({ ...baseAccess, encapVlan: 3967 });
  assert.equal(r.verdict, 'CONFLICTING_POLICY');
  assert.ok(r.conflicts.some((c) => c.includes('INFRA_VLAN_CONFLICT')));
});

test('3.5 Encap outside VLAN pool triggers Fault F0467 and CONFLICTING_POLICY', () => {
  const r = aci.validateAccessPolicyChain({ ...baseAccess, encapVlan: 199 });
  assert.equal(r.verdict, 'CONFLICTING_POLICY');
  assert.ok(r.faultCodes.includes('F0467'));
  assert.equal(r.linkUpTrafficDropped, true);
});

test('3.6 Physical domain with dynamic VLAN pool rejected', () => {
  const r = aci.validateAccessPolicyChain({ ...baseAccess, vlanPoolMode: 'dynamic' });
  assert.equal(r.verdict, 'CONFLICTING_POLICY');
});

test('3.7 VMM domain requiring dynamic pool with static pool rejected', () => {
  const r = aci.validateAccessPolicyChain({ ...baseAccess, domainType: 'vmm', vlanPoolMode: 'static', vmmDynamicRequired: true });
  assert.equal(r.verdict, 'CONFLICTING_POLICY');
});

test('3.8 Out-of-bounds VLAN 4095 or 0 rejected', () => {
  assert.equal(aci.validateAccessPolicyChain({ ...baseAccess, vlanPoolEnd: 4095 }).verdict, 'CONFLICTING_POLICY');
  assert.equal(aci.validateAccessPolicyChain({ ...baseAccess, encapVlan: 0 }).verdict, 'CONFLICTING_POLICY');
});

test('3.9 LACP off on vpc-lacp IPG triggers LACP_MISMATCH conflict', () => {
  const r = aci.validateAccessPolicyChain({ ...baseAccess, ipgMode: 'vpc-lacp', lacpMode: 'off' });
  assert.equal(r.verdict, 'CONFLICTING_POLICY');
});

test('3.10 Missing EPG -> Domain association (fvRsDomAtt) yields BROKEN_DEPENDENCY + Fault F0467', () => {
  const r = aci.validateAccessPolicyChain({ ...baseAccess, epgLinkedToDomain: false });
  assert.equal(r.verdict, 'BROKEN_DEPENDENCY');
  assert.ok(r.faultCodes.includes('F0467'));
  assert.equal(r.linkUpTrafficDropped, true);
});

for (const flag of ['domainLinkedToPool', 'aepLinkedToDomain', 'ipgLinkedToAep', 'ifpLinkedToIpg', 'swpLinkedToIfp', 'staticBindingPresent']) {
  test(`3.x Broken chain link ${flag}=false fails closed with BROKEN_DEPENDENCY`, () => {
    const r = aci.validateAccessPolicyChain({ ...baseAccess, [flag]: false });
    assert.equal(r.valid, false);
    assert.equal(r.verdict, 'BROKEN_DEPENDENCY');
    assert.ok(r.brokenLinks.length >= 1);
  });
}

// =========================================================================
// 4. TOOL 4: TENANT, VRF, BD & EPG DESIGNER (12 tests)
// =========================================================================
test('4.1 Valid EuroForge TEN-PRODUCTION model passes', () => {
  const r = aci.designTenantModel({
    tenantName: 'TEN-PRODUCTION',
    vrfName: 'VRF-PROD',
    enforcement: 'enforced',
    bds: [{ name: 'BD-WEB-101', vrf: 'VRF-PROD', unicastRouting: true, subnets: [{ cidr: '10.101.1.1/24', scope: 'public' }] }],
    epgs: [{ name: 'EPG-WEB', bd: 'BD-WEB-101', domainAttached: true, hasContractRelation: true }]
  });
  assert.equal(r.valid, true);
  assert.equal(r.verdict, 'MODEL_VALID');
  assert.ok(r.objectCreationTrafficWarning.includes('does NOT permit traffic'));
});

test('4.2 Blank tenantName or vrfName fails closed', () => {
  assert.equal(aci.designTenantModel({ tenantName: '', vrfName: 'VRF-PROD' }).valid, false);
  assert.equal(aci.designTenantModel({ tenantName: 'TEN-PRODUCTION', vrfName: '  ' }).valid, false);
});

test('4.3 Invalid VRF enforcement rejected', () => {
  assert.equal(aci.designTenantModel({ tenantName: 'TEN-PRODUCTION', vrfName: 'VRF-PROD', enforcement: 'permissive' }).valid, false);
});

test('4.4 Missing BD fvRsCtx link flagged as issue', () => {
  const r = aci.designTenantModel({
    tenantName: 'TEN-PRODUCTION', vrfName: 'VRF-PROD',
    bds: [{ name: 'BD-1', vrf: '', unicastRouting: true, subnets: [{ cidr: '10.1.1.1/24', scope: 'private' }] }]
  });
  assert.equal(r.valid, false);
  assert.ok(r.issues.some((i) => i.includes('fvRsCtx')));
});

test('4.5 unicastRouting=on with zero subnets flagged as missing gateway issue', () => {
  const r = aci.designTenantModel({
    tenantName: 'TEN-PRODUCTION', vrfName: 'VRF-PROD',
    bds: [{ name: 'BD-1', vrf: 'VRF-PROD', unicastRouting: true, subnets: [] }]
  });
  assert.equal(r.valid, false);
});

test('4.6 Private subnet requiring external L3Out reachability flagged as issue', () => {
  const r = aci.designTenantModel({
    tenantName: 'TEN-PRODUCTION', vrfName: 'VRF-PROD',
    bds: [{ name: 'BD-1', vrf: 'VRF-PROD', unicastRouting: true, subnets: [{ cidr: '10.102.1.1/24', scope: 'private', externalReachabilityRequired: true }] }]
  });
  assert.equal(r.valid, false);
  assert.ok(r.issues.some((i) => i.includes('private')));
});

test('4.7 Shared service subnet missing shared scope flagged as issue', () => {
  const r = aci.designTenantModel({
    tenantName: 'TEN-SHARED', vrfName: 'VRF-SHARED',
    bds: [{ name: 'BD-SHARED', vrf: 'VRF-SHARED', unicastRouting: true, subnets: [{ cidr: '10.90.0.1/24', scope: 'public', sharedServiceRequired: true }] }]
  });
  assert.equal(r.valid, false);
});

test('4.8 EPG referencing unknown BD flagged as issue', () => {
  const r = aci.designTenantModel({
    tenantName: 'TEN-PRODUCTION', vrfName: 'VRF-PROD',
    bds: [],
    epgs: [{ name: 'EPG-WEB', bd: 'BD-MISSING', domainAttached: true, hasContractRelation: true }]
  });
  assert.equal(r.valid, false);
});

test('4.9 Enforced VRF EPG without contract produces warning', () => {
  const r = aci.designTenantModel({
    tenantName: 'TEN-PRODUCTION', vrfName: 'VRF-PROD', enforcement: 'enforced',
    bds: [{ name: 'BD-1', vrf: 'VRF-PROD', unicastRouting: true, subnets: [{ cidr: '10.1.1.1/24', scope: 'private' }] }],
    epgs: [{ name: 'EPG-WEB', bd: 'BD-1', domainAttached: true, hasContractRelation: false }]
  });
  assert.equal(r.verdict, 'MODEL_VALID_WITH_WARNINGS');
});

test('4.10 Unenforced VRF adds lateral movement warning', () => {
  const r = aci.designTenantModel({
    tenantName: 'TEN-DEV', vrfName: 'VRF-DEV', enforcement: 'unenforced',
    bds: [{ name: 'BD-DEV', vrf: 'VRF-DEV', unicastRouting: true, subnets: [{ cidr: '10.201.1.1/24', scope: 'private' }] }],
    epgs: [{ name: 'EPG-DEV', bd: 'BD-DEV', domainAttached: true }]
  });
  assert.ok(r.warnings.some((w) => w.includes('UNENFORCED')));
});

test('4.11 L2-only BD (unicastRouting=off) with subnet warns gateway inactive', () => {
  const r = aci.designTenantModel({
    tenantName: 'TEN-PRODUCTION', vrfName: 'VRF-PROD',
    bds: [{ name: 'BD-L2', vrf: 'VRF-PROD', unicastRouting: false, subnets: [{ cidr: '10.1.1.1/24', scope: 'private' }] }]
  });
  assert.ok(r.warnings.some((w) => w.includes('unicastRouting=off')));
});

test('4.12 EPG without domainAttached warns static/dynamic bindings will fail', () => {
  const r = aci.designTenantModel({
    tenantName: 'TEN-PRODUCTION', vrfName: 'VRF-PROD',
    bds: [{ name: 'BD-1', vrf: 'VRF-PROD', unicastRouting: true, subnets: [{ cidr: '10.1.1.1/24', scope: 'private' }] }],
    epgs: [{ name: 'EPG-1', bd: 'BD-1', domainAttached: false, hasContractRelation: true }]
  });
  assert.ok(r.warnings.some((w) => w.includes('fvRsDomAtt')));
});

// =========================================================================
// 5. TOOL 5: CONTRACT & POLICY SIMULATOR (>= 32 CHALLENGES, 40 tests)
// =========================================================================
for (const ch of aci.ACI_POLICY_CHALLENGES) {
  test(`5.challenge.${ch.id} matches expected verdict ${ch.expected}`, () => {
    const r = aci.simulateAciContract({ challengeId: ch.id });
    assert.equal(r.verdict, ch.expected);
    assert.ok(r.ngfwBoundaryWarning.includes('stateless'));
    assert.ok(r.reachabilityNote.includes('NEVER implies end-to-end reachability'));
  });
}

test('5.35 Unknown challengeId fails closed', () => {
  const r = aci.simulateAciContract({ challengeId: 'c999-missing' });
  assert.equal(r.valid, false);
  assert.equal(r.verdict, 'INSUFFICIENT_EVIDENCE');
});

test('5.36 Custom missing srcEpg fails closed with INSUFFICIENT_EVIDENCE', () => {
  const r = aci.simulateAciContract({ srcEpg: '', dstEpg: 'EPG-APP', srcPcTag: 32770, dstPcTag: 32771 });
  assert.equal(r.verdict, 'INSUFFICIENT_EVIDENCE');
  assert.equal(r.policyPermitted, false);
});

test('5.37 Custom L7 deep inspection request returns UNSUPPORTED_COMBINATION', () => {
  const r = aci.simulateAciContract({ srcEpg: 'EPG-WEB', dstEpg: 'EPG-APP', srcPcTag: 32770, dstPcTag: 32771, requireStatefulL7Inspection: true });
  assert.equal(r.verdict, 'UNSUPPORTED_COMBINATION');
});

test('5.38 PBR attached contract marks pbrRedirect=true and zoningRuleSummary redir', () => {
  const r = aci.simulateAciContract({ challengeId: 'c34' });
  assert.equal(r.pbrRedirect, true);
  assert.ok(r.zoningRuleSummary.includes('redir(FW-ALPHA-HA)'));
});

// =========================================================================
// 6. TOOL 6: STATEFUL ENDPOINT LEARNING EXPLORER (10 tests)
// =========================================================================
test('6.1 Normal local learning populates ALPHA-LEAF-101 & ALPHA-SPINE-101 COOP', () => {
  const r = aci.simulateEndpointLearning({ scenario: 'normal-local' });
  assert.equal(r.valid, true);
  assert.equal(r.leaf101Table.length, 1);
  assert.equal(r.coopOracle.length, 1);
  assert.equal(r.trafficOutcome, 'FORWARDED_DIRECTLY');
});

test('6.2 vMotion move creates bounce entry on ALPHA-LEAF-101 and local on ALPHA-LEAF-102', () => {
  const r = aci.simulateEndpointLearning({ scenario: 'vmotion-move' });
  assert.equal(r.leaf101Table[0].type, 'bounce-entry');
  assert.equal(r.leaf102Table[0].type, 'local');
  assert.equal(r.coopOracle[0].bounce, true);
});

test('6.3 Silent host with arpFlooding=false triggers GLEAN_AND_ARP_FROM_BD_SVI', () => {
  const r = aci.simulateEndpointLearning({ scenario: 'silent-host', arpFlooding: false });
  assert.equal(r.trafficOutcome, 'GLEAN_AND_ARP_FROM_BD_SVI');
});

test('6.4 Silent host with arpFlooding=true triggers FLOODED_ARP_DISCOVERY', () => {
  const r = aci.simulateEndpointLearning({ scenario: 'silent-host', arpFlooding: true });
  assert.equal(r.trafficOutcome, 'FLOODED_ARP_DISCOVERY');
});

test('6.5 Aged-out endpoint cleared when elapsedSec >= epRetentionSec', () => {
  const r = aci.simulateEndpointLearning({ scenario: 'aged-out', epRetentionSec: 900, elapsedSec: 950 });
  assert.equal(r.leaf101Table.length, 0);
  assert.equal(r.trafficOutcome, 'AGED_OUT_REQUIRES_ARP_RELEARN');
});

test('6.6 Non-aged endpoint retained when elapsedSec < epRetentionSec', () => {
  const r = aci.simulateEndpointLearning({ scenario: 'aged-out', epRetentionSec: 900, elapsedSec: 100 });
  assert.equal(r.leaf101Table.length, 1);
});

test('6.7 limitIpLearnToSubnet=true blocks out-of-subnet IP learning', () => {
  const r = aci.simulateEndpointLearning({ scenario: 'out-of-subnet-ip', limitIpLearnToSubnet: true });
  assert.equal(r.trafficOutcome, 'IP_LEARNING_SUPPRESSED_BY_LIMIT_TO_SUBNET');
});

test('6.8 limitIpLearnToSubnet=false permits spoofed/out-of-subnet IP learning with warning', () => {
  const r = aci.simulateEndpointLearning({ scenario: 'out-of-subnet-ip', limitIpLearnToSubnet: false });
  assert.equal(r.trafficOutcome, 'SPOOFED_OR_MISCONFIGURED_IP_LEARNED');
});

test('6.9 Rogue EP flap with detection on quarantines Fault F2958', () => {
  const r = aci.simulateEndpointLearning({ scenario: 'rogue-ep-flap', rogueEpDetection: true });
  assert.equal(r.trafficOutcome, 'ROGUE_EP_QUARANTINED_FAULT_F2958');
});

test('6.10 Duplicate IP flags Fault F2797 with conflicting COOP records and vendorCaveat', () => {
  const r = aci.simulateEndpointLearning({ scenario: 'duplicate-ip' });
  assert.equal(r.trafficOutcome, 'DUPLICATE_IP_TRACKING_FAULT_F2797');
  assert.equal(r.coopOracle.length, 2);
  assert.ok(r.vendorCaveat.includes('COOP'));
});

// =========================================================================
// 7. TOOL 7: ACI PACKET WALK EXPLORER (>= 30 WALKS, 36 tests)
// =========================================================================
for (const w of aci.ACI_PACKET_WALKS) {
  test(`7.walk.${w.id} steps cleanly and exposes expectedNextStage`, () => {
    const r = aci.walkAciPacket({ presetId: w.id, currentStepIndex: 0 });
    assert.equal(r.valid, true);
    assert.equal(r.totalStages, w.stages.length);
    assert.equal(r.expectedNextStage, w.stages.length > 1 ? w.stages[1].stageId : 'END_OF_WALK');
  });
}

test('7.32 Same-EPG Same-Leaf walk bypasses Spine', () => {
  const r = aci.walkAciPacket({ presetId: 'pw01-same-epg-same-leaf' });
  assert.equal(r.bypassesSpine, true);
});

test('7.33 Step index clamps to last stage and predicts END_OF_WALK', () => {
  const r = aci.walkAciPacket({ presetId: 'pw01-same-epg-same-leaf', currentStepIndex: 99 });
  assert.equal(r.currentStepIndex, r.totalStages - 1);
  assert.equal(r.expectedNextStage, 'END_OF_WALK');
});

test('7.34 Challenge mode evaluates correct and incorrect predictedNextStage', () => {
  const ok = aci.walkAciPacket({ presetId: 'pw01-same-epg-same-leaf', currentStepIndex: 0, predictedNextStage: 'POLICY_TCAM' });
  const bad = aci.walkAciPacket({ presetId: 'pw01-same-epg-same-leaf', currentStepIndex: 0, predictedNextStage: 'WRONG_STAGE' });
  assert.equal(ok.challengeResult.correct, true);
  assert.equal(bad.challengeResult.correct, false);
});

test('7.35 Unknown packet walk preset fails cleanly', () => {
  assert.equal(aci.walkAciPacket({ presetId: 'no-walk' }).valid, false);
});

// =========================================================================
// 8. TOOL 8: L3OUT ROUTING & POLICY SIMULATOR (>= 20 SCENARIOS, 26 tests)
// =========================================================================
for (const sc of aci.ACI_L3OUT_SCENARIOS) {
  test(`8.l3out.${sc.id} evaluates all pipeline stages cleanly`, () => {
    const r = aci.simulateL3Out({ scenarioId: sc.id });
    assert.equal(r.valid, true);
    assert.equal(typeof r.stages.routeAdjacencyUp, 'boolean');
    assert.equal(typeof r.stages.bidirectionalReachable, 'boolean');
  });
}

test('8.22 Healthy eBGP L3Out reaches BIDIRECTIONAL_REACHABLE', () => {
  const r = aci.simulateL3Out({ scenarioId: 'l3o01-healthy-ebgp' });
  assert.equal(r.verdict, 'BIDIRECTIONAL_REACHABLE');
  assert.equal(r.stages.pcTagAssigned, 16388);
});

test('8.23 Unclassified ExtEPG yields adjacency UP but pcTag 15 drop', () => {
  const r = aci.simulateL3Out({ scenarioId: 'l3o06-extepg-unclassified-pctag15' });
  assert.equal(r.stages.routeAdjacencyUp, true);
  assert.equal(r.stages.pcTagAssigned, 15);
  assert.equal(r.stages.contractEnforcedPermitted, false);
  assert.equal(r.verdict, 'ADJACENCY_UP_TRAFFIC_BLOCKED');
});

test('8.24 BD private subnet blocks prefixExported while adjacency is UP', () => {
  const r = aci.simulateL3Out({ scenarioId: 'l3o08-bd-subnet-private' });
  assert.equal(r.stages.routeAdjacencyUp, true);
  assert.equal(r.stages.prefixExported, false);
  assert.equal(r.stages.bidirectionalReachable, false);
});

test('8.25 Spine MP-BGP RR missing blocks prefixInstalled on compute leaves', () => {
  const r = aci.simulateL3Out({ scenarioId: 'l3o16-bl-mpbgp-rr-missing' });
  assert.equal(r.stages.routeAdjacencyUp, true);
  assert.equal(r.stages.prefixInstalled, false);
});

test('8.26 Unknown L3Out scenario fails cleanly', () => {
  assert.equal(aci.simulateL3Out({ scenarioId: 'l3o-none' }).valid, false);
});

// =========================================================================
// 9. TOOL 9: OFFLINE APIC API WORKSHOP (9 tests)
// =========================================================================
for (const k of Object.keys(aci.APIC_API_STAGES)) {
  test(`9.stage.${k} returns synthetic educational fixture, moquery, and Python snippet`, () => {
    const r = aci.runApicApiWorkshop({ stage: k });
    assert.equal(r.valid, true);
    assert.equal(r.simulatedOnly, true);
    assert.ok(r.endpointClassification.includes('SYNTHETIC EDUCATIONAL FIXTURE'));
    assert.ok(r.moqueryEquivalent.length > 0);
    assert.ok(r.pythonSnippet.length > 0);
  });
}

test('9.8 Unknown API stage rejected cleanly', () => {
  assert.equal(aci.runApicApiWorkshop({ stage: 'bad-stage' }).valid, false);
});

test('9.9 APIC API workshop contains zero real APIC hostnames or credentials', () => {
  const r = aci.runApicApiWorkshop({ stage: 'query-class' });
  assert.ok(!r.endpoint.startsWith('https://'));
});

// =========================================================================
// 10. TOOL 10: ACI TROUBLESHOOTING CONSOLE (>= 20 MISSIONS, 27 tests)
// =========================================================================
for (const m of aci.ACI_CONSOLE_MISSIONS) {
  test(`10.mission.${m.id} locks root cause without valid probe and unlocks with valid probe`, () => {
    const locked = aci.runAciConsole({ missionId: m.id, device: 'APIC-ALPHA-01', probesRun: '', revealRootCause: true });
    assert.equal(locked.valid, true);
    assert.equal(locked.rootCauseRevealed, false);
    assert.equal(locked.revealedRootCause, 'LOCKED_RUN_VALID_PROBE_FIRST');

    const unlocked = aci.runAciConsole({ missionId: m.id, device: 'ALPHA-LEAF-101', probesRun: m.validProbes[0], revealRootCause: true });
    assert.equal(unlocked.rootCauseRevealed, true);
    assert.equal(unlocked.revealedRootCause, m.expectedRootCause);
  });
}

test('10.22 Switches cleanly across all 6 EuroForge ACI devices', () => {
  for (const dev of ['APIC-ALPHA-01', 'ALPHA-LEAF-101', 'ALPHA-LEAF-102', 'ALPHA-SPINE-101', 'ALPHA-BL-105', 'WAN-RTR-01']) {
    const r = aci.runAciConsole({ missionId: 'm01', device: dev });
    assert.equal(r.valid, true);
    assert.equal(r.device, dev);
    assert.ok(Object.keys(r.deviceOutputs).length >= 1);
  }
});

test('10.23 Unknown console device rejected cleanly', () => {
  assert.equal(aci.runAciConsole({ missionId: 'm01', device: 'NON-EXISTENT-BOX' }).valid, false);
});

test('10.24 Unknown console mission rejected cleanly', () => {
  assert.equal(aci.runAciConsole({ missionId: 'm999' }).valid, false);
});

test('10.25 Evaluates submittedRootCause true/false accurately', () => {
  assert.equal(aci.runAciConsole({ missionId: 'm01', submittedRootCause: 'missing-domain-association' }).diagnosisCorrect, true);
  assert.equal(aci.runAciConsole({ missionId: 'm01', submittedRootCause: 'wrong' }).diagnosisCorrect, false);
});

test('10.26 Probe score equals 100 when all valid probes are run', () => {
  const m = aci.ACI_CONSOLE_MISSIONS[0];
  const r = aci.runAciConsole({ missionId: m.id, probesRun: m.validProbes });
  assert.equal(r.probeScore, 100);
});

// =========================================================================
// 11. TOOL 11: ACI MIGRATION & CHANGE PLANNER (15 tests)
// =========================================================================
const validMig = {
  migrationType: 'traditional-vlan-to-aci',
  changeTicket: 'CHG-2026-881',
  targetScope: 'TEN-PRODUCTION/VRF-PROD',
  rollbackPlanText: 'Revert configExportP snapshot & re-enable legacy trunk',
  configExportBackupTaken: true,
  precheckBaselineCaptured: true,
  cabApproved: true,
  rollbackPlanTested: true,
  contractsPreValidated: true,
  extEpgCoverageVerified: true,
  vcenterCompatChecked: true
};

test('11.1 All 8 migration types pass GO when all mandatory & safety gates met', () => {
  for (const mt of aci.ACI_MIGRATION_TYPES) {
    const r = aci.evaluateAciMigrationPlan({ ...validMig, migrationType: mt });
    assert.equal(r.verdict, 'GO', `Expected GO for ${mt}`);
    assert.equal(r.goAllowed, true);
    assert.equal(r.rollbackFeasible, true);
  }
});

test('11.2 Blank changeTicket or whitespace targetScope fails closed (INSUFFICIENT_EVIDENCE)', () => {
  const r1 = aci.evaluateAciMigrationPlan({ ...validMig, changeTicket: '   ' });
  const r2 = aci.evaluateAciMigrationPlan({ ...validMig, targetScope: '' });
  assert.equal(r1.verdict, 'INSUFFICIENT_EVIDENCE');
  assert.equal(r1.goAllowed, false);
  assert.equal(r2.verdict, 'INSUFFICIENT_EVIDENCE');
});

test('11.3 Missing rollbackPlanText fails closed (INSUFFICIENT_EVIDENCE)', () => {
  const r = aci.evaluateAciMigrationPlan({ ...validMig, rollbackPlanText: '   ' });
  assert.equal(r.verdict, 'INSUFFICIENT_EVIDENCE');
  assert.equal(r.goAllowed, false);
});

test('11.4 Unchecked configExportBackupTaken / precheckBaselineCaptured / cabApproved fail closed', () => {
  assert.equal(aci.evaluateAciMigrationPlan({ ...validMig, configExportBackupTaken: false }).verdict, 'INSUFFICIENT_EVIDENCE');
  assert.equal(aci.evaluateAciMigrationPlan({ ...validMig, precheckBaselineCaptured: false }).verdict, 'INSUFFICIENT_EVIDENCE');
  assert.equal(aci.evaluateAciMigrationPlan({ ...validMig, cabApproved: false }).verdict, 'INSUFFICIENT_EVIDENCE');
});

test('11.5 Backup available without tested rollback yields HOLD and rollbackFeasible=false', () => {
  const r = aci.evaluateAciMigrationPlan({ ...validMig, rollbackPlanTested: false });
  assert.equal(r.verdict, 'HOLD');
  assert.equal(r.goAllowed, false);
  assert.equal(r.backupAvailable, true);
  assert.equal(r.rollbackFeasible, false);
});

test('11.6 VRF Enforced cutover without contractsPreValidated yields HOLD', () => {
  const r = aci.evaluateAciMigrationPlan({ ...validMig, migrationType: 'vrf-enforced-cutover', contractsPreValidated: false });
  assert.equal(r.verdict, 'HOLD');
});

test('11.7 L3Out cutover without extEpgCoverageVerified yields HOLD', () => {
  const r = aci.evaluateAciMigrationPlan({ ...validMig, migrationType: 'l3out-bgp-cutover', extEpgCoverageVerified: false });
  assert.equal(r.verdict, 'HOLD');
});

test('11.8 VMware VMM without vcenterCompatChecked yields HOLD', () => {
  const r = aci.evaluateAciMigrationPlan({ ...validMig, migrationType: 'vmware-vmm-integration', vcenterCompatChecked: false });
  assert.equal(r.verdict, 'HOLD');
});

test('11.9 Unhealthy APIC quorum triggers NO_GO', () => {
  const r = aci.evaluateAciMigrationPlan({ ...validMig, apicQuorumHealthy: false });
  assert.equal(r.verdict, 'NO_GO');
  assert.equal(r.goAllowed, false);
});

test('11.10 Active critical faults > 0 triggers NO_GO', () => {
  const r = aci.evaluateAciMigrationPlan({ ...validMig, activeCriticalFaults: 2 });
  assert.equal(r.verdict, 'NO_GO');
});

test('11.11 Simultaneous even/odd maintMaintGrp leaf upgrade triggers NO_GO', () => {
  const r = aci.evaluateAciMigrationPlan({ ...validMig, migrationType: 'apic-fabric-upgrade-maintgrp', upgradeBothFirmwareGroupsSimultaneously: true });
  assert.equal(r.verdict, 'NO_GO');
});

test('11.12 Unsupported migrationType returns UNSUPPORTED_MODEL', () => {
  const r = aci.evaluateAciMigrationPlan({ ...validMig, migrationType: 'unknown-mig' });
  assert.equal(r.verdict, 'UNSUPPORTED_MODEL');
  assert.equal(r.goAllowed, false);
});

// =========================================================================
// 12. TOOL 12: SENIOR ACI INCIDENT COMMANDER (14 tests)
// =========================================================================
for (const c of aci.ACI_INCIDENT_CASES) {
  test(`12.case.${c.id} scores 100 PRINCIPAL_READY with all correct inputs`, () => {
    const r = aci.scoreAciIncidentCommander({
      caseId: c.id,
      timelineStep: c.timelines.find((x) => x.correct).id,
      evidenceUsed: c.probes.filter((p) => p.valid).map((p) => p.id),
      impactPriority: c.impacts.find((x) => x.correct).id,
      escalation: c.escalations.find((x) => x.correct).id,
      recoveryDecision: c.recoveries.find((x) => x.correct).id,
      execComm: c.comms.find((x) => x.correct).id,
      postIncidentRca: c.rcas.find((x) => x.correct).id
    });
    assert.equal(r.totalScore, 100);
    assert.equal(r.grade, 'PRINCIPAL_READY');
  });
}

test('12.7 Zero valid evidence caps score at <= 35', () => {
  const c = aci.ACI_INCIDENT_CASES[0];
  const r = aci.scoreAciIncidentCommander({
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

test('12.8 Duplicate probes deduplicated & unknown probes ignored', () => {
  const c = aci.ACI_INCIDENT_CASES[0];
  const validId = c.probes.find((p) => p.valid).id;
  const r = aci.scoreAciIncidentCommander({ caseId: c.id, evidenceUsed: [validId, validId, 'fake-probe'] });
  assert.equal(r.deduplicatedEvidenceCount, 2);
  assert.equal(r.validEvidenceCount, 1);
  assert.deepEqual(r.ignoredUnknownProbes, ['fake-probe']);
});

test('12.9 Invalid probe & disruptive recovery apply penalties', () => {
  const c = aci.ACI_INCIDENT_CASES[0];
  const r = aci.scoreAciIncidentCommander({
    caseId: c.id,
    evidenceUsed: c.probes.map((p) => p.id),
    recoveryDecision: c.recoveries.find((x) => x.disruptive).id
  });
  assert.equal(r.disruptiveActionsFlagged, true);
  assert.equal(r.breakdown.disruptivePenalty, -30);
});

test('12.10 GUIDED hint penalty applies -5 per hint up to -15', () => {
  const c = aci.ACI_INCIDENT_CASES[0];
  const r = aci.scoreAciIncidentCommander({
    caseId: c.id, mode: 'GUIDED', hintsUsed: 2,
    timelineStep: c.timelines.find((x) => x.correct).id,
    evidenceUsed: c.probes.filter((p) => p.valid).map((p) => p.id)
  });
  assert.equal(r.breakdown.hintPenalty, -10);
});

test('12.11 LEARN mode returns PRACTICE_ONLY and competitiveGrade=false', () => {
  const c = aci.ACI_INCIDENT_CASES[0];
  const r = aci.scoreAciIncidentCommander({ caseId: c.id, mode: 'LEARN' });
  assert.equal(r.competitiveGrade, false);
  assert.equal(r.grade, 'PRACTICE_ONLY');
});

test('12.12 TIMED_INTERVIEW expiration applies -15 timeoutPenalty', () => {
  const c = aci.ACI_INCIDENT_CASES[0];
  const r = aci.scoreAciIncidentCommander({
    caseId: c.id, mode: 'TIMED_INTERVIEW', timeLimitSec: 180, elapsedSec: 180,
    evidenceUsed: c.probes.filter((p) => p.valid).map((p) => p.id)
  });
  assert.equal(r.timedOut, true);
  assert.equal(r.breakdown.timeoutPenalty, -15);
});

test('12.13 Rejects unknown caseId cleanly and interviewClock works', () => {
  assert.equal(aci.scoreAciIncidentCommander({ caseId: 'bad-id' }).valid, false);
  const clk = aci.interviewClock(120);
  const snap = clk();
  assert.ok(snap.remaining <= 120 && snap.remaining >= 0);
});

// =========================================================================
// 13. DOM RENDERING, ALL 12 TABS, FAIL-CLOSED UI, STORAGE & i18n (15 tests)
// =========================================================================
test('13.1 renderAciTools mounts #aci-tools-root and all 12 .aci-tab buttons', () => {
  const { root } = createDomStub();
  aci.renderAciTools(root, { lang: 'en' });
  assert.ok(root.querySelector('#aci-tools-root'));
  assert.equal(root.querySelectorAll('.aci-tab').length, 12);
});

test('13.2 Clicking all 12 tabs renders each tool panel cleanly without throwing', () => {
  const norm = (s) => s.replace(/&amp;/g, '&');
  const { root } = createDomStub();
  aci.renderAciTools(root, { lang: 'en' });
  const tabs = root.querySelectorAll('.aci-tab');
  for (let i = 0; i < tabs.length; i++) {
    tabs[i].onclick();
    const panel = root.querySelector('#aci-panel');
    assert.ok(norm(panel.innerHTML).includes(aci.UI_STRINGS.en['tab' + (i + 1)]), `Tab ${i + 1} missing title`);
  }
});

test('13.3 Tab 1 renders Fabric SVG and escapes injected HTML in disabledDevices', () => {
  const { root } = createDomStub();
  aci.renderAciTools(root, { lang: 'en' });
  const panel = root.querySelector('#aci-panel');
  panel.querySelector('#aci-ddev').value = '<img src=x onerror=alert(1)>';
  panel.querySelector('#aci-go').onclick();
  assert.ok(panel.querySelector('#aci-out').innerHTML.includes('<svg'));
  assert.ok(!panel.querySelector('#aci-out').innerHTML.includes('<img src=x'));
});

test('13.4 Tab 1 shows quorum lost while data plane survives when 2/3 APICs disabled', () => {
  const { root } = createDomStub();
  aci.renderAciTools(root, { lang: 'en' });
  const panel = root.querySelector('#aci-panel');
  panel.querySelector('#aci-ddev').value = 'APIC-ALPHA-02 APIC-ALPHA-03';
  panel.querySelector('#aci-go').onclick();
  assert.ok(panel.querySelector('#aci-out').innerHTML.includes('FORWARDING_SURVIVES_POLICY_COMMITS_FAILED'));
});

test('13.5 Tab 3 unchecking EPG->Domain triggers Fault F0467 BROKEN_DEPENDENCY in DOM', () => {
  const { root } = createDomStub();
  aci.renderAciTools(root, { lang: 'en' });
  root.querySelectorAll('.aci-tab')[2].onclick();
  const panel = root.querySelector('#aci-panel');
  panel.querySelector('#aci-ap-epgdom').checked = false;
  panel.querySelector('#aci-go').onclick();
  assert.ok(panel.querySelector('#aci-out').innerHTML.includes('BROKEN_DEPENDENCY'));
  assert.ok(panel.querySelector('#aci-out').innerHTML.includes('F0467'));
});

test('13.6 Tab 5 renders Policy Simulator challenges in DOM', () => {
  const { root } = createDomStub();
  aci.renderAciTools(root, { lang: 'en' });
  root.querySelectorAll('.aci-tab')[4].onclick();
  const panel = root.querySelector('#aci-panel');
  panel.querySelector('#aci-con-ch').value = 'c05';
  panel.querySelector('#aci-con-ch').onchange();
  assert.ok(panel.querySelector('#aci-out').innerHTML.includes('POLICY_DENIED'));
});

test('13.7 Tab 7 Packet Walk Challenge Mode checks predictedNextStage in DOM', () => {
  const { root } = createDomStub();
  aci.renderAciTools(root, { lang: 'en' });
  root.querySelectorAll('.aci-tab')[6].onclick();
  const panel = root.querySelector('#aci-panel');
  panel.querySelector('#aci-wk-pred').value = 'POLICY_TCAM';
  panel.querySelector('#aci-wk-check').onclick();
  assert.ok(panel.querySelector('#aci-out').innerHTML.includes('Correct: next stage is POLICY_TCAM'));
});

test('13.8 Tab 10 ACI Console switches devices and unlocks root cause with valid probe', () => {
  const { root } = createDomStub();
  aci.renderAciTools(root, { lang: 'en' });
  root.querySelectorAll('.aci-tab')[9].onclick();
  const panel = root.querySelector('#aci-panel');
  panel.querySelector('#aci-con-dev').value = 'ALPHA-LEAF-101';
  panel.querySelector('#aci-con-pr').value = 'apic:moquery-f0467';
  panel.querySelector('#aci-con-rev').checked = true;
  panel.querySelector('#aci-go').onclick();
  assert.ok(panel.querySelector('#aci-out').innerHTML.includes('missing-domain-association'));
});

test('13.9 Tab 11 Migration Planner fails closed initially without checked gates and blank whitespace fails closed', () => {
  const { root } = createDomStub();
  aci.renderAciTools(root, { lang: 'en' });
  root.querySelectorAll('.aci-tab')[10].onclick();
  const panel = root.querySelector('#aci-panel');
  // Initial default must NOT be GO
  assert.ok(panel.querySelector('#aci-out').innerHTML.includes('INSUFFICIENT_EVIDENCE'));
  assert.ok(panel.querySelector('#aci-out').innerHTML.includes('GO Allowed:</strong> false'));

  // Whitespace ticket/scope/rollback still fails closed even if checkboxes are checked
  panel.querySelector('#aci-mig-tkt').value = '   ';
  panel.querySelector('#aci-mig-scp').value = '  ';
  panel.querySelector('#aci-mig-rb').value = '  ';
  panel.querySelector('#aci-mig-bak').checked = true;
  panel.querySelector('#aci-mig-pre').checked = true;
  panel.querySelector('#aci-mig-cab').checked = true;
  panel.querySelector('#aci-mig-rbt').checked = true;
  panel.querySelector('#aci-go').onclick();
  assert.ok(panel.querySelector('#aci-out').innerHTML.includes('INSUFFICIENT_EVIDENCE'));

  // Valid populated fields + checked gates yield GO
  panel.querySelector('#aci-mig-tkt').value = 'CHG-2026-999';
  panel.querySelector('#aci-mig-scp').value = 'TEN-PRODUCTION/VRF-PROD';
  panel.querySelector('#aci-mig-rb').value = 'configExportP rollback';
  panel.querySelector('#aci-go').onclick();
  assert.ok(panel.querySelector('#aci-out').innerHTML.includes('Verdict:</strong> GO'));
});

test('13.10 Tab 12 prevents duplicate submit and isolates aciHistory preserving sdwan/nexus/evpn/multisite histories', () => {
  const { root, store } = createDomStub();
  store.sne_academy_v1 = JSON.stringify({
    sdwanHistory: [{ id: 'sd1' }],
    nexusHistory: [{ id: 'nx1' }],
    evpnHistory: [{ id: 'ev1' }],
    multisiteHistory: [{ id: 'ms1' }]
  });
  aci.renderAciTools(root, { lang: 'en' });
  root.querySelectorAll('.aci-tab')[11].onclick();
  const panel = root.querySelector('#aci-panel');
  const btn = panel.querySelector('#aci-ic-submit');
  btn.onclick();
  btn.onclick();
  const saved = JSON.parse(store.sne_academy_v1);
  assert.equal(saved.sdwanHistory.length, 1);
  assert.equal(saved.nexusHistory.length, 1);
  assert.equal(saved.evpnHistory.length, 1);
  assert.equal(saved.multisiteHistory.length, 1);
  assert.equal(saved.aciHistory.length, 1);
  assert.equal(saved.aciHistory[0].id, aci.ACI_INCIDENT_CASES[0].id);
});

test('13.11 Tab 12 handles localStorage QuotaExceeded gracefully', () => {
  const { root } = createDomStub();
  global.localStorage = {
    getItem() { throw new Error('QuotaExceeded'); },
    setItem() { throw new Error('QuotaExceeded'); }
  };
  aci.renderAciTools(root, { lang: 'en' });
  root.querySelectorAll('.aci-tab')[11].onclick();
  const panel = root.querySelector('#aci-panel');
  panel.querySelector('#aci-ic-submit').onclick();
  assert.ok(panel.querySelector('#aci-out').innerHTML.includes('Score:'));
});

test('13.12 Tab 12 TIMED_INTERVIEW registers hashchange cleanup listener', () => {
  const { root, listeners } = createDomStub();
  aci.renderAciTools(root, { lang: 'en' });
  assert.ok((listeners.hashchange || []).length >= 1);
  root.querySelectorAll('.aci-tab')[11].onclick();
  const panel = root.querySelector('#aci-panel');
  panel.querySelector('#aci-ic-mode').value = 'TIMED_INTERVIEW';
  panel.querySelector('#aci-ic-mode').onchange();
  assert.ok(panel.querySelector('#aci-ic-timer').textContent.includes('Time left:'));
  global.window.dispatchEvent('hashchange');
});

test('13.13 EN / UK / PL DOM rendering switches cleanly with zero Cyrillic in PL and Cyrillic in UK', () => {
  const norm = (s) => s.replace(/&amp;/g, '&');
  for (const lang of ['en', 'uk', 'pl']) {
    const { root } = createDomStub();
    aci.renderAciTools(root, { lang });
    assert.ok(norm(root.innerHTML).includes(aci.UI_STRINGS[lang].title));
    if (lang === 'pl') assert.ok(!/[\u0400-\u04FF]/.test(root.innerHTML), 'Cyrillic found in PL DOM');
    if (lang === 'uk') assert.ok(/[\u0400-\u04FF]/.test(root.innerHTML), 'Cyrillic missing in UK DOM');
  }
});

test('13.14 Custom esc and noteOverride parameters respected by renderAciTools', () => {
  const { root } = createDomStub();
  aci.renderAciTools(root, { lang: 'en' }, undefined, 'CUSTOM_NOTE_CHECK');
  assert.ok(root.innerHTML.includes('CUSTOM_NOTE_CHECK'));
});

test('13.15 Total executed tests meet >= 220 requirement', () => {
  assert.ok(passed >= 220, `Expected >= 220 passing tests so far, got ${passed}`);
});

function runPyTool(scriptRel, inputRel) {
  const py = process.env.PYTHON || 'python';
  const res = spawnSync(py, [path.join(__dirname, scriptRel), '--input', path.join(__dirname, inputRel)], {
    cwd: __dirname,
    encoding: 'utf8',
    env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1' }
  });
  assert.equal(res.error, undefined, `Python spawn error for ${scriptRel}: ${res.error && res.error.message}`);
  assert.ok(res.stdout && res.stdout.trim().startsWith('{'), `Expected JSON stdout from ${scriptRel}, got: ${res.stdout}`);
  return { status: res.status, data: JSON.parse(res.stdout) };
}

test('14.1 JS-vs-Python cross-check: access policy dependency chain parity', () => {
  const pyRes = runPyTool('labs/aci-access-policy-checker/check_access_policies.py', 'labs/aci-access-policy-checker/sample_input.json');
  assert.equal(pyRes.status, 0);
  assert.equal(pyRes.data.verdict, 'pass');
  const erp = pyRes.data.attachments.find((a) => a.attachment_id === 'ERP-DB-VPC');
  assert.ok(erp);
  assert.equal(erp.verdict, 'pass');
  assert.equal(erp.encap_vlan, 103);
  assert.equal(erp.dependency_chain.matched_domain, 'PHYS-DOM-PROD');

  const jsRes = aci.validateAccessPolicyChain({
    vlanPoolName: erp.dependency_chain.vlan_pool,
    domainName: erp.dependency_chain.matched_domain,
    aepName: erp.dependency_chain.aep,
    ipgName: erp.dependency_chain.ipg,
    portSelector: erp.dependency_chain.interface_profiles[0],
    vlanPoolMode: 'static',
    vlanPoolStart: 100,
    vlanPoolEnd: 199,
    encapVlan: erp.encap_vlan,
    domainType: 'physical',
    infraVlan: 3967,
    ipgMode: 'vpc-lacp',
    lacpMode: 'active',
    domainLinkedToPool: true,
    aepLinkedToDomain: true,
    ipgLinkedToAep: true,
    ifpLinkedToIpg: true,
    swpLinkedToIfp: true,
    epgLinkedToDomain: erp.dependency_chain.epg_fvRsDomAtt_ok,
    staticBindingPresent: erp.dependency_chain.epg_fvRsPathAtt_ok
  });
  assert.equal(jsRes.verdict, 'VALID_PROGRAMMED');
  assert.equal(jsRes.programmedOnLeaf, true);
  assert.equal(jsRes.linkUpTrafficDropped, false);
});

test('14.2 JS-vs-Python cross-check: ACI contract matrix scope & direction parity', () => {
  const pyRes = runPyTool('labs/aci-contract-matrix/evaluate_contract_matrix.py', 'labs/aci-contract-matrix/sample_input.json');
  assert.equal(pyRes.status, 2);
  assert.equal(pyRes.data.status, 'FAIL');
  assert.equal(pyRes.data.summary.verdict_counts.POLICY_PERMITTED, 2);
  assert.equal(pyRes.data.summary.verdict_counts.POLICY_DENIED, 2);
  const fwd = pyRes.data.evaluations.find((e) => e.query_id === 'Q-WEB-TO-APP-FWD');
  const scopeDeny = pyRes.data.evaluations.find((e) => e.query_id === 'Q-DEV-TO-APP-CONTEXT-SCOPE-DENIED');
  const extExt = pyRes.data.evaluations.find((e) => e.query_id === 'Q-EXTEPG-TO-EXTEPG-UNSUPPORTED');
  assert.equal(fwd.verdict, 'POLICY_PERMITTED');
  assert.ok(fwd.policy_note.includes('does NOT guarantee end-to-end reachability'));
  assert.equal(scopeDeny.verdict, 'POLICY_DENIED');
  assert.equal(extExt.verdict, 'UNSUPPORTED_COMBINATION');

  const jsFwd = aci.simulateAciContract({
    srcEpg: 'EPG-WEB',
    dstEpg: 'EPG-APP',
    srcPcTag: 16386,
    dstPcTag: 16387,
    srcVrf: 'VRF-PROD',
    dstVrf: 'VRF-PROD',
    vrfMode: 'enforced',
    contractScope: 'context',
    proto: 'tcp',
    dPort: 8443,
    sPort: 'unspecified',
    filterProto: 'tcp',
    filterDPort: 8443,
    filterSFromPort: 'unspecified',
    hasProv: true,
    hasCons: true,
    rolesReversed: false
  });
  assert.equal(jsFwd.verdict, 'POLICY_PERMITTED');
  assert.equal(jsFwd.policyPermitted, true);
  assert.ok(jsFwd.reachabilityNote && jsFwd.reachabilityNote.length > 0);

  const jsScopeDeny = aci.simulateAciContract({
    srcEpg: 'EPG-DEV-APP',
    dstEpg: 'EPG-APP',
    srcPcTag: 16390,
    dstPcTag: 16387,
    srcVrf: 'VRF-DEV',
    dstVrf: 'VRF-PROD',
    vrfMode: 'enforced',
    contractScope: 'context',
    proto: 'tcp',
    dPort: 8443,
    sPort: 'unspecified',
    filterProto: 'tcp',
    filterDPort: 8443,
    filterSFromPort: 'unspecified',
    hasProv: true,
    hasCons: true,
    rolesReversed: false
  });
  assert.equal(jsScopeDeny.verdict, 'POLICY_DENIED');
  assert.equal(jsScopeDeny.policyPermitted, false);
});

test('14.3 JS-vs-Python cross-check: ACI migration readiness NO_GO & rollback fail-closed parity', () => {
  const pyRes = runPyTool('labs/aci-migration-readiness/check_aci_migration.py', 'labs/aci-migration-readiness/sample_input.json');
  assert.equal(pyRes.status, 2);
  assert.equal(pyRes.data.decision, 'NO_GO');
  assert.equal(pyRes.data.safe_to_proceed, false);
  assert.equal(pyRes.data.backup_available, true);
  assert.equal(pyRes.data.rollback_feasible, false);

  const jsRes = aci.evaluateAciMigrationPlan({
    migrationType: 'vmware-vmm-integration',
    changeTicket: pyRes.data.change_scope.change_ticket,
    targetScope: pyRes.data.change_scope.fabric,
    rollbackPlanText: 'Revert DVS portgroups and restore configExportP',
    configExportBackupTaken: true,
    precheckBaselineCaptured: true,
    cabApproved: true,
    apicQuorumHealthy: true,
    activeCriticalFaults: 0,
    rollbackPlanTested: false,
    contractsPreValidated: true,
    extEpgCoverageVerified: true,
    vcenterCompatChecked: true,
    contradictoryFlags: true
  });
  assert.equal(jsRes.verdict, 'NO_GO');
  assert.equal(jsRes.goAllowed, false);
  assert.equal(jsRes.backupAvailable, true);
  assert.equal(jsRes.rollbackFeasible, false);
});

console.log(`aci-tools.test.cjs: ${passed} passed`);
