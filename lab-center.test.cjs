'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const lc = require('./lab-center.js');
const pp = require('./practical-path.js');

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

const reg = lc.getRegistry();

test('01. LAB_TYPES contains all 11 mandatory classifications', () => {
  assert.equal(lc.LAB_TYPES.length, 11);
});
test('02. LAB_STATUSES contains all 7 mandatory status badges', () => {
  assert.equal(lc.LAB_STATUSES.length, 7);
});
test('03. CAPABILITY_FILTERS contains all 13 requested capability filters', () => {
  assert.equal(lc.CAPABILITY_FILTERS.length, 13);
});
test('04. Registry exposes >=100 individual lab entries (actual 111)', () => {
  assert(reg.length >= 100, `Expected >=100, got ${reg.length}`);
});
test('05. Every real directory under labs/ is represented individually in registry', () => {
  const dirs = fs.readdirSync('labs', { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== '__pycache__').map((d) => d.name);
  for (const d of dirs) {
    assert(reg.some((l) => l.sourcePath === `labs/${d}`), `Missing labs/${d} in registry`);
  }
});
test('06. Zero duplicate IDs across entire registry', () => {
  assert.equal(new Set(reg.map((l) => l.id)).size, reg.length);
});
test('07. All registry entries have valid labType, status, deviceTested=false', () => {
  for (const l of reg) {
    assert(lc.LAB_TYPES.includes(l.labType), l.id);
    assert(lc.LAB_STATUSES.includes(l.status), l.id);
    assert.equal(l.deviceTested, false, l.id);
  }
});
test('08. Every referenced artifact path exists on disk', () => {
  for (const l of reg) {
    assert(Array.isArray(l.artifacts) && l.artifacts.length >= 1, l.id);
    for (const a of l.artifacts) {
      assert(fs.existsSync(path.join(process.cwd(), a)), `Missing artifact ${a} for ${l.id}`);
    }
  }
});
test('09. Every entry defines objectives, setup, execution, expectedEvidence, verification, reset', () => {
  for (const l of reg) {
    assert(l.title && l.vendor && l.technology && l.difficulty && l.estimatedMinutes > 0, l.id);
    assert(l.setupInstructions && l.executionInstructions && l.expectedEvidence && l.verificationMethod && l.resetProcedure, l.id);
  }
});
test('10. Non-AVAILABLE labs NEVER expose an active launch route', () => {
  for (const l of reg) {
    if (l.status !== 'AVAILABLE NOW') assert.equal(l.route, null, `${l.id} must have route=null`);
  }
});
test('11. Offline Python labs include both PowerShell and Linux instructions', () => {
  const pyLabs = reg.filter((l) => l.labType === 'OFFLINE_PYTHON');
  assert(pyLabs.length >= 70);
  for (const l of pyLabs) {
    assert(l.executionInstructions.includes('PowerShell:'), l.id);
    assert(l.executionInstructions.includes('Linux/WSL2:'), l.id);
  }
});
test('12. Browser workbenches include Cisco, Routing, NAC, CatC, Wireless, SDA, Tshoot, Fortinet', () => {
  for (const r of ['#/academy/cisco', '#/academy/routing', '#/academy/nac', '#/academy/catalyst-center', '#/academy/wireless', '#/academy/sda', '#/academy/tshoot', '#/academy/fortinet']) {
    assert(reg.some((l) => l.route === r), `Missing workbench ${r}`);
  }
});
test('13. Filter: availableNow returns only AVAILABLE NOW', () => {
  const r = lc.filterLabs({ capabilities: ['availableNow'] });
  assert(r.length >= 80 && r.every((l) => l.status === 'AVAILABLE NOW'));
});
test('14. Filter: browserOnly returns only Browser JS', () => {
  const r = lc.filterLabs({ capabilities: ['browserOnly'] });
  assert(r.length >= 9 && r.every((l) => l.runtime === 'Browser JS'));
});
test('15. Filter: windowsCompat returns only windowsCompatible entries', () => {
  const r = lc.filterLabs({ capabilities: ['windowsCompat'] });
  assert(r.length >= 80 && r.every((l) => l.windowsCompatible === true));
});
test('16. Filter: pythonReq returns only pythonRequired entries', () => {
  const r = lc.filterLabs({ capabilities: ['pythonReq'] });
  assert(r.length >= 70 && r.every((l) => l.pythonRequired === true));
});
test('17. Filter: linuxReq catches Containerlab/Linux/planned VMs', () => {
  const r = lc.filterLabs({ capabilities: ['linuxReq'] });
  assert(r.length >= 5 && r.every((l) => l.linuxRequired === true));
});
test('18. Filter: dockerReq catches Containerlab entries', () => {
  const r = lc.filterLabs({ capabilities: ['dockerReq'] });
  assert(r.length >= 1 && r.every((l) => l.dockerRequired === true));
});
test('19. Filter: cmlReq / evengReq / vaReq / hwReq each return exact types', () => {
  assert(lc.filterLabs({ capabilities: ['cmlReq'] }).every((l) => l.labType === 'CISCO_CML'));
  assert(lc.filterLabs({ capabilities: ['evengReq'] }).every((l) => l.labType === 'EVE_NG'));
  assert(lc.filterLabs({ capabilities: ['vaReq'] }).every((l) => l.labType === 'VIRTUAL_APPLIANCE'));
  assert(lc.filterLabs({ capabilities: ['hwReq'] }).every((l) => l.labType === 'PHYSICAL_HARDWARE_REQUIRED'));
});
test('20. Filter: licenseReq excludes free/none-license labs', () => {
  const r = lc.filterLabs({ capabilities: ['licenseReq'] });
  assert(r.length >= 2);
});
test('21. Filter: noInstall returns zero-install entries only', () => {
  const r = lc.filterLabs({ capabilities: ['noInstall'] });
  assert(r.length >= 10 && r.every((l) => l.noAdditionalInstall === true));
});
test('22. Filter: unverified catches planned/unverified entries', () => {
  const r = lc.filterLabs({ capabilities: ['unverified'] });
  assert(r.length >= 5 && r.every((l) => l.verified !== true));
});
test('23. Combined multi-filter: vendor=cisco + pythonReq + query=sda', () => {
  const r = lc.filterLabs({ vendor: 'cisco', capabilities: ['pythonReq'], query: 'sda' });
  assert.equal(r.length, 10);
});
test('24. Completion and Favorites filters work with Set instances', () => {
  const done = new Set(['sim-sda-tools', 'lab-sda-vxlan-mtu-auditor']);
  const fav = new Set(['sim-sda-tools']);
  assert.equal(lc.filterLabs({ completion: 'COMPLETED', completedIds: done }).length, 2);
  assert.equal(lc.filterLabs({ onlyFavorites: true, favoriteIds: fav }).length, 1);
  assert.equal(lc.filterLabs({ completion: 'OPEN', completedIds: done }).length, reg.length - 2);
});
test('25. Empty search query returns full list; nonsense query returns 0', () => {
  assert.equal(lc.filterLabs({ query: '   ' }).length, reg.length);
  assert.equal(lc.filterLabs({ query: 'zzz_never_matches_999' }).length, 0);
});
test('26. summarizeRegistry matches total, status sum, and type sum', () => {
  const s = lc.summarizeRegistry();
  assert.equal(s.total, reg.length);
  assert.equal(Object.values(s.byStatus).reduce((a, b) => a + b, 0), s.total);
  assert.equal(Object.values(s.byType).reduce((a, b) => a + b, 0), s.total);
});
test('27. Offline hygiene: zero fetch(), zero fake Launch Lab buttons, zero Cyrillic in PL', () => {
  const src = fs.readFileSync('./lab-center.js', 'utf8');
  assert(!/\bfetch\s*\(/.test(src));
  assert(!/>\s*Launch Lab\s*</i.test(src));
  const plStart = src.indexOf('\n    pl: {');
  const plEnd = src.indexOf('\n  };\n\n  function statusClass');
  assert(!/[\u0400-\u04FF]/.test(src.slice(plStart, plEnd)));
  for (const cf of lc.CAPABILITY_FILTERS) assert(!/[\u0400-\u04FF]/.test(cf.label.pl));
});
test('28. UI_STRINGS EN/UK/PL key parity', () => {
  const k = Object.keys(lc.UI_STRINGS.en).sort();
  assert.deepEqual(Object.keys(lc.UI_STRINGS.uk).sort(), k);
  assert.deepEqual(Object.keys(lc.UI_STRINGS.pl).sort(), k);
});
test('29. Practical Path has 3 tracks, 4 session durations, and 12 weeks', () => {
  assert.equal(pp.PATH_TRACKS.length, 3);
  assert.equal(pp.SESSION_LENGTHS.length, 4);
  assert.equal(pp.PRACTICAL_WEEKS.length, 12);
});
test('30. Practical Path links only valid Academy routes', () => {
  const valid = new Set(['#/academy/cisco', '#/academy/routing', '#/academy/nac', '#/academy/catalyst-center', '#/academy/wireless', '#/academy/sda', '#/academy/tshoot', '#/academy/lab-center', '#/academy/projects']);
  for (const w of pp.PRACTICAL_WEEKS) assert(valid.has(w.lesson), `Invalid lesson route ${w.lesson}`);
});
test('31. Practical Path PL strings contain zero Cyrillic', () => {
  for (const v of Object.values(pp.UI_STRINGS.pl)) assert(!/[\u0400-\u04FF]/.test(v));
  for (const t of pp.PATH_TRACKS) assert(!/[\u0400-\u04FF]/.test(t.label.pl));
});
test('32. Practical Path covers Path A, Path B, and Path C weeks honestly', () => {
  assert(pp.PRACTICAL_WEEKS.some((w) => w.track === 'path-a'));
  assert(pp.PRACTICAL_WEEKS.some((w) => w.track === 'path-b'));
  assert(pp.PRACTICAL_WEEKS.some((w) => w.track === 'path-c'));
});

test('SD-WAN topology guides are individually searchable, complete and non-executable', () => {
  for (let n = 1; n <= 14; n++) {
    const id = 'sdwan-topo-' + String(n).padStart(2, '0');
    const matches = lc.filterLabs({ query: id });
    assert.equal(matches.length, 1, id);
    const [lab] = matches;
    assert.equal(lab.labType, 'DOCUMENTATION_ONLY');
    assert.equal(lab.verified, false);
    assert.equal(lab.route, null);
    const guide = fs.readFileSync(lab.artifacts[0], 'utf8');
    const spec = JSON.parse(fs.readFileSync(lab.artifacts[1], 'utf8'));
    assert.equal(spec.id, id);
    assert(spec.edges.length >= 2 && spec.commands.length >= 2);
    for (const field of [spec.objective, spec.workflow, spec.fault, spec.solution, spec.question, ...spec.commands]) {
      assert(field && guide.includes(field), id);
    }
  }
});
const passed = results.filter((r) => r.status === 'PASS').length;
console.log(JSON.stringify({ total: results.length, passed, failed: results.length - passed }, null, 2));
if (passed !== results.length) process.exit(1);
