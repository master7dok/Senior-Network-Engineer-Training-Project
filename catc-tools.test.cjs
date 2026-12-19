'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const catc = require('./catc-tools.js');

const results = [];
function test(name, fn) {
  try {
    fn();
    results.push({ name, status: 'PASS' });
  } catch (err) {
    results.push({ name, status: 'FAIL', error: err.message });
    throw err;
  }
}

const inv = catc.generateEnterpriseInventory(20261218);

// =========================================================================
// INVENTORY, FILTERING, EXPORT (Tests 1–6)
// =========================================================================
test('01. Deterministic 50-site / 10-country / 2000-switch / 2000-AP inventory & performance', () => {
  const t0 = Date.now();
  const fresh = catc.generateEnterpriseInventory(20261218);
  const elapsedMs = Date.now() - t0;
  assert.equal(fresh.sites.length, 50);
  assert.equal(new Set(fresh.sites.map((s) => s.country)).size, 10);
  const sum = catc.summarizeInventory(fresh.devices);
  assert.equal(sum.logicalSwitches, 2000);
  assert.equal(sum.logicalAPs, 2000);
  assert.equal(sum.logicalTotal, 4000);
  assert(sum.switchPhysicalChassis > 3000);
  assert(elapsedMs < 1500);
});

test('02. Duplicate serials, duplicate IPs, unassigned & partial collection detection', () => {
  const sum = catc.summarizeInventory(inv.devices);
  assert(sum.duplicateSerials.some((x) => x.serialNumber === 'FOC9999DUPL' && x.count >= 2));
  assert(sum.duplicateIps.some((x) => x.ip === '10.240.0.10' && x.count >= 2));
  assert(sum.unassignedCount >= 6);
  assert(sum.partialOrUnreachable >= 5);
});

test('03. Inventory filters, pagination, and challenge validation (mfg non-compliant)', () => {
  const filter = { siteType: 'manufacturing-plant', deviceCategory: 'Switch', compliance: 'NOT_UPGRADE_READY' };
  const matches = catc.filterInventory(inv.devices, filter);
  assert(matches.length > 0 && matches.every((d) => d.siteType === 'manufacturing-plant' && d.deviceCategory === 'Switch' && !d.upgradeReadinessOk));
  const pg1 = catc.paginateInventory(matches, 1, 25);
  assert.equal(pg1.items.length, Math.min(25, matches.length));
  assert(catc.INVENTORY_CHALLENGES[0].validateFn(inv.devices, filter));
});

test('04. CSV & JSON exports preserve schema and RFC 4180 CSV escaping', () => {
  const subset = inv.devices.slice(0, 5);
  const csv = catc.exportInventoryCSV(subset);
  assert.equal(csv.trim().split('\n').length, 6);
  assert(csv.includes('"FOC'));
  const parsed = JSON.parse(catc.exportInventoryJSON(subset));
  assert.equal(parsed.simulated, true);
  assert.equal(parsed.count, 5);
  assert.equal(parsed.response.length, 5);
});

test('05. Inventory pagination clamps out-of-range page and rejects bad pageSize cleanly', () => {
  const pg = catc.paginateInventory(inv.devices.slice(0, 10), 99, 5);
  assert.equal(pg.page, 2);
  assert.equal(pg.items.length, 5);
  const pgBad = catc.paginateInventory(inv.devices.slice(0, 10), 'abc', NaN);
  assert.equal(pgBad.page, 1);
  assert.equal(pgBad.pageSize, 25);
});

test('06. Unassigned switch challenge validation works', () => {
  assert(catc.INVENTORY_CHALLENGES[1].validateFn(inv.devices, { anomaliesOnly: true, deviceCategory: 'Switch' }));
  assert(!catc.INVENTORY_CHALLENGES[1].validateFn(inv.devices, { anomaliesOnly: false, deviceCategory: 'Switch' }));
});

// =========================================================================
// A1: REST API PAGINATION CORRECTNESS (Tests 7–20)
// =========================================================================
test('07. A1 regression: network-device-list returns FULL 500-item page (no .slice(0, 8) truncation)', () => {
  const res = catc.executeSimulatedApiRequest({ opId: 'network-device-list', scenarioId: 'success', offset: 1, limit: 500 });
  assert.equal(res.httpStatus, 200);
  assert.equal(res.body.response.length, 500);
  assert.equal(res.body._simulatedPageSummary.pageReturnedCount, 500);
  assert.equal(res.body._simulatedPageSummary.hasMore, true);
  assert.equal(res.body._simulatedPageSummary.nextOffset, 501);
});

test('08. A1 regression: site-list returns FULL 50-item page (no .slice(0, 10) truncation)', () => {
  const res = catc.executeSimulatedApiRequest({ opId: 'site-list', scenarioId: 'success', offset: 1, limit: 50 });
  assert.equal(res.httpStatus, 200);
  assert.equal(res.body.response.length, 50);
  assert.equal(res.body._simulatedPageSummary.pageReturnedCount, 50);
  assert.equal(res.body._simulatedPageSummary.hasMore, false);
});

test('09. A1: extracting all 4000 records across 8 pages yields 4000 unique logical records', () => {
  const seen = new Set();
  const cnt = catc.executeSimulatedApiRequest({ opId: 'network-device-count', scenarioId: 'success' }).body.response;
  assert.equal(cnt, 4000);
  let offset = 1;
  let pages = 0;
  while (offset <= cnt) {
    const res = catc.executeSimulatedApiRequest({ opId: 'network-device-list', scenarioId: 'success', offset, limit: 500 });
    assert.equal(res.httpStatus, 200);
    assert.equal(res.body.response.length, 500);
    for (const d of res.body.response) {
      assert(!seen.has(d.id), `Duplicate ID across pages: ${d.id}`);
      seen.add(d.id);
    }
    pages++;
    offset += 500;
  }
  assert.equal(pages, 8);
  assert.equal(seen.size, 4000);
});

test('10. A1: arbitrary non-boundary offset works accurately', () => {
  const res = catc.executeSimulatedApiRequest({ opId: 'network-device-list', scenarioId: 'success', offset: 17, limit: 13 });
  assert.equal(res.httpStatus, 200);
  assert.equal(res.body.response.length, 13);
  assert.equal(res.body._simulatedPageSummary.nextOffset, 30);
});

test('11. A1: empty dataset returns 200 with empty array and hasMore=false', () => {
  const res = catc.executeSimulatedApiRequest({ opId: 'network-device-list', scenarioId: 'success', dataset: [], offset: 1, limit: 50 });
  assert.equal(res.httpStatus, 200);
  assert.deepEqual(res.body.response, []);
  assert.equal(res.body._simulatedPageSummary.hasMore, false);
  assert.equal(res.body._simulatedPageSummary.totalMatchingAtRequest, 0);
});

test('12. A1: last incomplete page returns exact remainder', () => {
  const res = catc.executeSimulatedApiRequest({ opId: 'network-device-list', scenarioId: 'success', dataset: inv.devices.slice(0, 7), offset: 6, limit: 5 });
  assert.equal(res.body.response.length, 2);
  assert.equal(res.body._simulatedPageSummary.hasMore, false);
  assert.equal(res.body._simulatedPageSummary.nextOffset, null);
});

test('13. A1: exact multiple of page size returns hasMore=false on final page', () => {
  const res = catc.executeSimulatedApiRequest({ opId: 'network-device-list', scenarioId: 'success', dataset: inv.devices.slice(0, 10), offset: 6, limit: 5 });
  assert.equal(res.body.response.length, 5);
  assert.equal(res.body._simulatedPageSummary.hasMore, false);
});

test('14. A1: offset beyond dataset end returns empty array cleanly', () => {
  const res = catc.executeSimulatedApiRequest({ opId: 'network-device-list', scenarioId: 'success', offset: 4001, limit: 500 });
  assert.equal(res.httpStatus, 200);
  assert.deepEqual(res.body.response, []);
  assert.equal(res.body._simulatedPageSummary.pageReturnedCount, 0);
});

test('15. A1 regression: NaN, Infinity, -Infinity, float, zero, negative, and non-numeric pagination rejected with 400', () => {
  const badCases = [
    { offset: NaN, limit: 25 },
    { offset: Infinity, limit: 25 },
    { offset: -Infinity, limit: 25 },
    { offset: 1.5, limit: 25 },
    { offset: 0, limit: 25 },
    { offset: -3, limit: 25 },
    { offset: 1, limit: 0 },
    { offset: 1, limit: 501 },
    { offset: 1, limit: 12.7 },
    { offset: 'abc', limit: 25 },
    { offset: 1, limit: '25.5' },
    { offset: true, limit: 25 }
  ];
  for (const bc of badCases) {
    const res = catc.executeSimulatedApiRequest({ opId: 'network-device-list', scenarioId: 'success', ...bc });
    assert.equal(res.httpStatus, 400, `Expected 400 for ${JSON.stringify(bc)}, got ${res.httpStatus}`);
  }
});

test('16. A1: filtered /count matches filtered pagination total', () => {
  const c = catc.executeSimulatedApiRequest({ opId: 'network-device-count', scenarioId: 'success', country: 'PL' }).body.response;
  const p = catc.executeSimulatedApiRequest({ opId: 'network-device-list', scenarioId: 'success', country: 'PL', offset: 1, limit: 500 });
  assert.equal(c, 400);
  assert.equal(p.body.response.length, 400);
  assert.equal(p.body._simulatedPageSummary.totalMatchingAtRequest, 400);
});

test('17. A1: live dataset change between count snapshot and fetch sets snapshotDriftDetected=true', () => {
  const res = catc.executeSimulatedApiRequest({
    opId: 'network-device-list',
    scenarioId: 'success',
    dataset: inv.devices.slice(0, 12),
    expectedCountSnapshot: 15,
    offset: 1,
    limit: 50
  });
  assert.equal(res.body._simulatedPageSummary.snapshotDriftDetected, true);
  assert(res.fieldNotes.some((n) => n.includes('SNAPSHOT DRIFT')));
});

test('18. A1: deterministic ordering holds across repeated calls', () => {
  const r1 = catc.executeSimulatedApiRequest({ opId: 'network-device-list', scenarioId: 'success', offset: 1, limit: 20 });
  const r2 = catc.executeSimulatedApiRequest({ opId: 'network-device-list', scenarioId: 'success', offset: 1, limit: 20 });
  assert.deepEqual(r1.body.response.map((x) => x.id), r2.body.response.map((x) => x.id));
});

test('19. A1: validatePaginationParams accepts valid integer string from DOM inputs', () => {
  const res = catc.validatePaginationParams('1', '500', { oneBased: true, minOffset: 1, minLimit: 1, maxLimit: 500 });
  assert.equal(res.ok, true);
  assert.equal(res.offset, 1);
  assert.equal(res.limit, 500);
});

test('20. A1: device-health endpoint returns full requested page (no truncation)', () => {
  const res = catc.executeSimulatedApiRequest({ opId: 'device-health', scenarioId: 'success', offset: 1, limit: 200 });
  assert.equal(res.httpStatus, 200);
  assert.equal(res.body.response.length, 200);
  assert(typeof res.body.response[0].overallHealth === 'number');
});

// =========================================================================
// A2: OPERATION-SPECIFIC CONTRACTS & ASYNC LIFECYCLE (Tests 21–31)
// =========================================================================
test('21. A2 regression: unknown opId returns 404 UNSUPPORTED_OPERATION (zero silent fallthrough)', () => {
  const res = catc.executeSimulatedApiRequest({ opId: 'nonexistent-endpoint', scenarioId: 'success' });
  assert.equal(res.httpStatus, 404);
  assert.equal(res.body.response.errorCode, 'UNSUPPORTED_OPERATION');
});

test('22. A2 regression: task-status returns task object, NOT inventory array', () => {
  const res = catc.executeSimulatedApiRequest({ opId: 'task-status', scenarioId: 'success', taskState: 'running' });
  assert.equal(res.httpStatus, 200);
  assert.equal(res.lifecycleState, 'Running');
  assert(!Array.isArray(res.body.response));
  assert.equal(res.body.response.isError, false);
});

test('23. A2 regression: command-runner returns 202 Accepted + taskId, NOT inventory array', () => {
  const res = catc.executeSimulatedApiRequest({ opId: 'command-runner', scenarioId: 'success' });
  assert.equal(res.httpStatus, 202);
  assert(res.body.response.taskId);
});

test('24. A2: task-results returns progress JSON with fileId reference', () => {
  const res = catc.executeSimulatedApiRequest({ opId: 'task-results', scenarioId: 'success' });
  assert.equal(res.httpStatus, 200);
  const prog = JSON.parse(res.body.response.progress);
  assert(prog.fileId);
});

test('25. A2: file-retrieval returns Command Runner SUCCESS/FAILURE/BLACKLISTED schema', () => {
  const res = catc.executeSimulatedApiRequest({ opId: 'file-retrieval', scenarioId: 'success', fileId: 'file-xyz' });
  assert.equal(res.httpStatus, 200);
  assert(Array.isArray(res.body));
  assert(res.body[0].commandResponses.SUCCESS);
});

test('26. A2: client-health returns aggregated scoreDetail array', () => {
  const res = catc.executeSimulatedApiRequest({ opId: 'client-health', scenarioId: 'success' });
  assert.equal(res.httpStatus, 200);
  assert(Array.isArray(res.body.response[0].scoreDetail));
});

test('27. A2: swim-distribution uses modern networkDeviceImages path and notes legacy deprecation', () => {
  const res = catc.executeSimulatedApiRequest({ opId: 'swim-distribution', scenarioId: 'success' });
  assert.equal(res.httpStatus, 202);
  assert(res.endpoint.includes('/networkDeviceImages/distribute/bulk'));
  assert(res.fieldNotes.some((n) => n.includes('sunset')));
});

test('28. A2: swim-activation returns 202 and warns against blind non-idempotent retries', () => {
  const res = catc.executeSimulatedApiRequest({ opId: 'swim-activation', scenarioId: 'success' });
  assert.equal(res.httpStatus, 202);
  assert(res.endpoint.includes('/networkDeviceImages/activate/bulk'));
  assert(res.fieldNotes.some((n) => n.toLowerCase().includes('non-idempotent')));
});

test('29. A2: auth-token returns Token & 3600s TTL without real secret', () => {
  const res = catc.executeSimulatedApiRequest({ opId: 'auth-token', scenarioId: 'success' });
  assert.equal(res.httpStatus, 200);
  assert.equal(res.body.expiresInSeconds, 3600);
  assert(res.body.Token.includes('SIMULATED'));
});

test('30. A2: simulateAsyncTaskLifecycle covers all 8 lifecycle states & distinguishes HTTP 200 vs isError=true', () => {
  assert.equal(catc.ASYNC_LIFECYCLE_STATES.length, 8);
  const f = catc.simulateAsyncTaskLifecycle({ taskState: 'failed' });
  assert.equal(f.httpStatus, 200);
  assert.equal(f.response.isError, true);
  const t = catc.simulateAsyncTaskLifecycle({ taskState: 'timed-out' });
  assert.equal(t.httpStatus, 200);
  assert.equal(t.response.isError, true);
  const p = catc.simulateAsyncTaskLifecycle({ taskState: 'partial' });
  assert.equal(p.lifecycleState, 'Partial completion');
  assert.equal(JSON.parse(p.response.progress).failed, 1);
});

test('31. A2: all 13 API error/edge scenarios return expected HTTP statuses', () => {
  const map = {
    'expired-token': 401, 'insufficient-permissions': 403, 'invalid-param': 400,
    'unsupported-endpoint': 404, 'empty-response': 200, 'partial-response': 200,
    'rate-limit': 429, 'server-error': 503, 'timeout': 504,
    'async-accepted': 202, 'async-failed': 200, 'incomplete-inventory': 200
  };
  for (const [sc, status] of Object.entries(map)) {
    const res = catc.executeSimulatedApiRequest({ opId: 'network-device-list', scenarioId: sc, limit: 500, offset: 1 });
    assert.equal(res.httpStatus, status, sc);
  }
});

// =========================================================================
// A3: PYTHON SNIPPET GENERATOR (Tests 32–36)
// =========================================================================
test('32. A3: zero hardcoded creds, zero verify=False, redacts tokens, uses CA bundle & timeouts', () => {
  for (const op of catc.API_OPERATIONS) {
    const s = catc.buildPythonApiSnippet(op);
    assert(s.includes('verify=CA_BUNDLE'), op.id);
    assert(!s.includes('verify=False'), op.id);
    assert(s.includes('redact_headers'), op.id);
    assert(s.includes('Retry-After'), op.id);
    assert(s.includes('X-Request-Id'), op.id);
    assert(s.includes('timeout=(5,'), op.id);
  }
});

test('33. A3 regression: command-runner snippet sends JSON POST payload, idempotent=False, polls task & fetches file', () => {
  const s = catc.buildPythonApiSnippet(catc.API_OPERATIONS.find((o) => o.id === 'command-runner'));
  assert(s.includes('json_body='));
  assert(s.includes('idempotent=False'));
  assert(s.includes('poll_task('));
  assert(s.includes('/dna/intent/api/v1/file/'));
});

test('34. A3 regression: task-status snippet uses CATC_TASK_ID env var (no literal {taskId} placeholder)', () => {
  const s = catc.buildPythonApiSnippet(catc.API_OPERATIONS.find((o) => o.id === 'task-status'));
  assert(!s.includes('"{taskId}"') && !s.includes('/task/{taskId}'));
  assert(s.includes('CATC_TASK_ID'));
});

test('35. A3: paginated list snippet includes /count check, offset loop & duplicate seen_ids guard', () => {
  const s = catc.buildPythonApiSnippet(catc.API_OPERATIONS.find((o) => o.id === 'network-device-list'));
  assert(s.includes('while True:'));
  assert(s.includes('seen_ids'));
  assert(s.includes('/network-device/count'));
});

test('36. A3: SWIM distribution/activation snippets set idempotent=False (no blind POST retry)', () => {
  for (const id of ['swim-distribution', 'swim-activation']) {
    const s = catc.buildPythonApiSnippet(catc.API_OPERATIONS.find((o) => o.id === id));
    assert(s.includes('idempotent=False'), id);
    assert(s.includes('networkDeviceImages'), id);
  }
});

// =========================================================================
// A4: EXACT IDENTITY RECONCILIATION (Tests 37–46)
// =========================================================================
test('37. A4 regression: substring serial ABC123,DEF456 vs ABC12 is SERIAL_MISMATCH (NOT match!)', () => {
  const diff = catc.reconcileExternalInventory(
    [{ hostname: 'SW-A', serialNumber: 'ABC123, DEF456', members: [{ serialNumber: 'ABC123' }, { serialNumber: 'DEF456' }] }],
    [{ hostname: 'SW-A', serialNumber: 'ABC12' }]
  );
  assert.equal(diff.autoDeletePerformed, false);
  assert.equal(diff.counts.SERIAL_MISMATCH, 1);
  assert.equal(diff.counts.MATCHED, 0);
  assert.equal(diff.serialMismatches.length, 1);
});

test('38. A4 regression: duplicate hostnames yield DUPLICATE_IDENTITY (no silent Map overwrite)', () => {
  const diff = catc.reconcileExternalInventory(
    [{ hostname: 'DUP-SW', serialNumber: 'AAA111' }, { hostname: 'DUP-SW', serialNumber: 'BBB222' }],
    [{ hostname: 'DUP-SW', serialNumber: 'AAA111' }]
  );
  assert.equal(diff.counts.DUPLICATE_IDENTITY, 1);
  assert.equal(diff.counts.MATCHED, 0);
});

test('39. A4: FQDN vs short hostname + whitespace/case normalization yields MATCHED', () => {
  const diff = catc.reconcileExternalInventory(
    [{ hostname: 'PL-S01-SW01.corp.example', serialNumber: ' foc111 , foc222 ' }],
    [{ hostname: 'pl-s01-sw01', serialNumber: 'FOC222, FOC111' }]
  );
  assert.equal(diff.counts.MATCHED, 1);
});

test('40. A4: missing in controller & missing in CMDB classified accurately', () => {
  const diff = catc.reconcileExternalInventory(
    [{ hostname: 'ONLY-CATC', serialNumber: 'SN1' }],
    [{ hostname: 'ONLY-CMDB', serialNumber: 'SN2' }]
  );
  assert.equal(diff.counts.MISSING_IN_CMDB, 1);
  assert.equal(diff.counts.MISSING_IN_CONTROLLER, 1);
});

test('41. A4: stack member partial serial overlap triggers POSSIBLE_RMA', () => {
  const diff = catc.reconcileExternalInventory(
    [{ hostname: 'STK-01', members: [{ serialNumber: 'MEM1' }, { serialNumber: 'MEM2-NEW' }] }],
    [{ hostname: 'STK-01', members: [{ serialNumber: 'MEM1' }, { serialNumber: 'MEM2-OLD' }] }]
  );
  assert.equal(diff.counts.POSSIBLE_RMA, 1);
});

test('42. A4: standalone same hostname/platform/site swapped serial triggers POSSIBLE_RMA', () => {
  const diff = catc.reconcileExternalInventory(
    [{ hostname: 'AP-01', platformId: 'CW9166I-E', siteCode: 'PL-01', serialNumber: 'NEW-AP-SN' }],
    [{ hostname: 'AP-01', platformId: 'CW9166I-E', siteCode: 'PL-01', serialNumber: 'OLD-AP-SN' }]
  );
  assert.equal(diff.counts.POSSIBLE_RMA, 1);
});

test('43. A4: missing serial number yields INSUFFICIENT_EVIDENCE', () => {
  const diff = catc.reconcileExternalInventory(
    [{ hostname: 'SW-NOSN', serialNumber: '' }],
    [{ hostname: 'SW-NOSN', serialNumber: 'SN1' }]
  );
  assert.equal(diff.counts.INSUFFICIENT_EVIDENCE, 1);
});

test('44. A4: stale or partial collection triggers MANUAL_REVIEW_REQUIRED', () => {
  const diff1 = catc.reconcileExternalInventory(
    [{ hostname: 'SW-STALE', serialNumber: 'SN1', staleInventory: true }],
    [{ hostname: 'SW-STALE', serialNumber: 'SN1' }]
  );
  assert.equal(diff1.counts.MANUAL_REVIEW_REQUIRED, 1);
  const diff2 = catc.reconcileExternalInventory(
    [{ hostname: 'SW-PART', serialNumber: 'SN1', collectionStatus: 'Partial Collection Failure' }],
    [{ hostname: 'SW-PART', serialNumber: 'SN1' }]
  );
  assert.equal(diff2.counts.MANUAL_REVIEW_REQUIRED, 1);
});

test('45. A4: renamed hostname with exact unique serial triggers MANUAL_REVIEW_REQUIRED; ambiguous serial triggers AMBIGUOUS_IDENTITY', () => {
  const ren = catc.reconcileExternalInventory(
    [{ hostname: 'NEW-NAME', serialNumber: 'UNIQ99' }],
    [{ hostname: 'OLD-NAME', serialNumber: 'UNIQ99' }]
  );
  assert.equal(ren.counts.MANUAL_REVIEW_REQUIRED, 1);
  const amb = catc.reconcileExternalInventory(
    [{ hostname: 'SW-1', serialNumber: 'DUP99' }, { hostname: 'SW-2', serialNumber: 'DUP99' }],
    [{ hostname: 'CMDB-X', serialNumber: 'DUP99' }]
  );
  assert.equal(amb.counts.AMBIGUOUS_IDENTITY, 1);
});

test('46. A4: duplicate management IP flags DUPLICATE_IDENTITY', () => {
  const diff = catc.reconcileExternalInventory(
    [{ hostname: 'SW-A', managementIpAddress: '10.240.0.10', serialNumber: 'A1' }, { hostname: 'SW-B', managementIpAddress: '10.240.0.10', serialNumber: 'B1' }],
    [{ hostname: 'SW-A', serialNumber: 'A1' }]
  );
  assert.equal(diff.counts.DUPLICATE_IDENTITY, 1);
});

// =========================================================================
// A5: FAIL-SAFE COMPLIANCE ENGINE (Tests 47–53)
// =========================================================================
test('47. A5 regression: scoreDeviceCompliance({}) returns score=0 & HOLD_INSUFFICIENT_EVIDENCE (NOT 100/APPROVE)', () => {
  const c0 = catc.scoreDeviceCompliance({});
  assert.equal(c0.score, 0);
  assert.equal(c0.decision, 'HOLD_INSUFFICIENT_EVIDENCE');
  assert.equal(c0.approved, false);
  assert(c0.missingOrStaleGates === 13);
});

test('48. A5: high numeric score NEVER overrides a failed mandatory safety gate', () => {
  const res = catc.scoreDeviceCompliance(
    { configDrift: false, unsupportedSw: false, hardwareEol: false, missingRedundancy: false, vlanMismatch: false, missingBackup: false, insufficientFlash: false, missingIntfDesc: false },
    catc.makeFullPassGates({ backupIntegrity: { status: 'FAIL', detail: 'Corrupted archive checksum' } })
  );
  assert.equal(res.score, 100);
  assert.equal(res.decision, 'BLOCK_HIGH_RISK');
  assert.equal(res.approved, false);
});

test('49. A5: stale evidence beyond SLA downgrades PASS to STALE -> HOLD_INSUFFICIENT_EVIDENCE', () => {
  const res = catc.scoreDeviceCompliance(
    { configDrift: false },
    catc.makeFullPassGates({ evidenceFreshness: { status: 'PASS', ageHours: 72, maxAgeHours: 24 } })
  );
  assert.equal(res.decision, 'HOLD_INSUFFICIENT_EVIDENCE');
  assert(res.gateResults.find((g) => g.key === 'evidenceFreshness').status === 'STALE');
});

test('50. A5: UNVERIFIED and UNKNOWN gate statuses never approve change', () => {
  const res = catc.scoreDeviceCompliance({ configDrift: false }, catc.makeFullPassGates({ rollbackPreparation: 'UNVERIFIED' }));
  assert.equal(res.decision, 'HOLD_INSUFFICIENT_EVIDENCE');
  assert.equal(res.approved, false);
});

test('51. A5: clean all-PASS gates + minor desc missing (score 95) approves change', () => {
  const res = catc.scoreDeviceCompliance(
    { configDrift: false, missingIntfDesc: true },
    catc.makeFullPassGates()
  );
  assert.equal(res.score, 95);
  assert.equal(res.decision, 'APPROVE_CHANGE');
  assert.equal(res.approved, true);
});
test('51b. SEC2 REGRESSION: NOT_APPLICABLE on mandatory gate returns HOLD_INVALID_EXEMPTION', () => {
  const res = catc.scoreDeviceCompliance(
    { configDrift: false },
    catc.makeFullPassGates({ recoveryAccess: { status: 'NOT_APPLICABLE', detail: 'Attempted skip' } })
  );
  assert.equal(res.decision, 'HOLD_INVALID_EXEMPTION');
  assert.equal(res.approved, false);
});

test('52. A5: COMPLIANCE_CASES[0] and [1] block high risk properly', () => {
  assert.equal(catc.scoreDeviceCompliance(catc.COMPLIANCE_CASES[0].flags, catc.COMPLIANCE_CASES[0].gates).decision, 'BLOCK_HIGH_RISK');
  assert.equal(catc.scoreDeviceCompliance(catc.COMPLIANCE_CASES[1].flags, catc.COMPLIANCE_CASES[1].gates).decision, 'BLOCK_HIGH_RISK');
});

test('53. A5: educational disclaimer present on every compliance result', () => {
  const res = catc.scoreDeviceCompliance({});
  assert(res.educationalModelDisclaimer.includes('Educational'));
});

// =========================================================================
// A6: SWIM CAMPAIGN & FSM ENGINE (Tests 54–59)
// =========================================================================
test('54. A6: 15-state FSM blocks illegal transitions cleanly', () => {
  assert.equal(catc.SWIM_STATES.length, 15);
  const tracker = { id: 'dev-1', hostname: 'TEST-SW01', state: 'Pending', history: [], lastNote: '' };
  assert.equal(catc.transitionSwimDevice(tracker, 'Completed').ok, false);
  assert.equal(catc.transitionSwimDevice(tracker, 'Distribution Scheduled').ok, true);
  assert.equal(catc.transitionSwimDevice(tracker, 'Distribution In Progress').ok, true);
  assert.equal(catc.transitionSwimDevice(tracker, 'Distribution Failed', 'CRC').ok, true);
  assert.equal(catc.transitionSwimDevice(tracker, 'Activation Scheduled').ok, false);
  assert.equal(catc.transitionSwimDevice(tracker, 'Completed').ok, false);
});

test('55. A6 regression: targetVersion drives eligibility (17.12.4 switch NEEDS upgrade to 17.15.2!)', () => {
  const plan = catc.planSwimCampaign(
    [
      { id: '1', hostname: 'SW1', deviceCategory: 'Switch', platformId: 'C9300-48UXM', siteCode: 'S1', softwareVersion: '17.12.4', softwareCompliant: true, installMode: 'Install', imageSizeMb: 1240, wanMbps: 100, collectionStatus: 'Managed', members: [{ memberNumber: 1, flashFreeMb: 4000 }], uplinks: [{ status: 'up' }, { status: 'up' }] },
      { id: '2', hostname: 'SW2', deviceCategory: 'Switch', platformId: 'C9300-48UXM', siteCode: 'S2', softwareVersion: '17.9.4a', softwareCompliant: false, installMode: 'Install', imageSizeMb: 1240, wanMbps: 1000, collectionStatus: 'Managed', members: [{ memberNumber: 1, flashFreeMb: 4000 }], uplinks: [{ status: 'up' }, { status: 'up' }] }
    ],
    { platformId: 'C9300-48UXM', targetVersion: '17.15.2', concurrency: 2, windowMinutes: 180 }
  );
  assert.equal(plan.needsUpgradeCount, 2);
  assert.equal(plan.eligibleCount, 2);
});

test('56. A6 regression: slow 1 Mbps site WAN is NOT averaged away or floored to 10 Mbps', () => {
  const plan = catc.planSwimCampaign(
    [
      { id: '1', hostname: 'SLOW', deviceCategory: 'Switch', platformId: 'C9300-48UXM', siteCode: 'SLOW-01', softwareVersion: '17.9.4a', installMode: 'Install', imageSizeMb: 1240, wanMbps: 1, collectionStatus: 'Managed', members: [{ memberNumber: 1, flashFreeMb: 4000 }], uplinks: [{ status: 'up' }, { status: 'up' }] },
      { id: '2', hostname: 'FAST', deviceCategory: 'Switch', platformId: 'C9300-48UXM', siteCode: 'FAST-01', softwareVersion: '17.9.4a', installMode: 'Install', imageSizeMb: 1240, wanMbps: 1000, collectionStatus: 'Managed', members: [{ memberNumber: 1, flashFreeMb: 4000 }], uplinks: [{ status: 'up' }, { status: 'up' }] }
    ],
    { platformId: 'C9300-48UXM', targetVersion: '17.12.4', strategy: 'in-window', windowMinutes: 180 }
  );
  assert(plan.estimatedDistributionMinutes > 200, `Expected >200 min on 1 Mbps link, got ${plan.estimatedDistributionMinutes}`);
  assert.equal(plan.feasible, false);
  assert(plan.rejectionReasons.some((r) => r.includes('WINDOW_EXCEEDED')));
});

test('57. A6: Bundle mode, intermediate hop 17.3->17.15, low flash, checksum fail, and single uplink block device', () => {
  const plan = catc.planSwimCampaign(
    [{
      id: 'bad-1', hostname: 'BAD-SW', deviceCategory: 'Switch', platformId: 'C9300-48UXM', siteCode: 'S1',
      softwareVersion: '17.3.6', installMode: 'Bundle', checksumVerified: false, stackConsistent: false,
      imageSizeMb: 1240, wanMbps: 100, collectionStatus: 'Managed',
      members: [{ memberNumber: 1, flashFreeMb: 1000 }], uplinks: [{ status: 'up' }]
    }],
    { platformId: 'C9300-48UXM', targetVersion: '17.15.2', strictAllEligible: true }
  );
  assert.equal(plan.blockedCount, 1);
  assert.equal(plan.feasible, false);
  const r = plan.blockedDevices[0].reasons.join(' | ');
  assert(r.includes('UPGRADE_PATH_PREREQ'));
  assert(r.includes('BUNDLE_MODE_BLOCKED'));
  assert(r.includes('CHECKSUM_UNVERIFIED'));
  assert(r.includes('STACK_INCONSISTENT'));
  assert(r.includes('INSUFFICIENT_FLASH'));
  assert(r.includes('SINGLE_UPLINK_RISK'));
});

test('58. A6: HA concurrency violation and manufacturing downtime cap reject campaign', () => {
  const d = { id: 'm1', hostname: 'MFG1', deviceCategory: 'Switch', platformId: 'C9300-48UXM', siteCode: 'P1', siteType: 'manufacturing-plant', softwareVersion: '17.9.4a', installMode: 'Install', imageSizeMb: 1240, wanMbps: 200, collectionStatus: 'Managed', members: [{ memberNumber: 1, flashFreeMb: 4000 }], uplinks: [{ status: 'up' }, { status: 'up' }] };
  const plan = catc.planSwimCampaign([d], { platformId: 'C9300-48UXM', targetVersion: '17.12.4', forceConcurrentHaPair: true, manufacturingDowntimeLimitMinutes: 5 });
  assert.equal(plan.feasible, false);
  assert(plan.rejectionReasons.some((r) => r.includes('HA_CONCURRENCY_VIOLATION')));
  assert(plan.rejectionReasons.some((r) => r.includes('MFG_DOWNTIME_CAP_EXCEEDED')));
});

test('59. A6: simulateSwimDeviceWorkflow executes interrupted-transfer & clean completion', () => {
  const failRun = catc.simulateSwimDeviceWorkflow(inv.devices[0], '17.12.4', 'interrupted-transfer');
  assert.equal(failRun.state, 'Distribution Failed');
  const okRun = catc.simulateSwimDeviceWorkflow({ ...inv.devices[0], upgradeReadinessOk: true, collectionStatus: 'Managed' }, '17.12.4', 'none');
  assert.equal(okRun.state, 'Completed');
});

// =========================================================================
// A7: MULTIDIMENSIONAL APPLIANCE SIZING & TOPOLOGY / HYGIENE (Tests 60–65)
// =========================================================================
test('60. A7: DN3-HW-APL rejects 2,000 switches even though totalDevices=4,000 < 5,000', () => {
  const res = catc.validateCatalystCenterSizing({ sku: 'DN3-HW-APL', totalDevices: 4000, switchesRoutersWlcs: 2000, accessPoints: 2000, physicalPorts: 100000 });
  assert.equal(res.fits, false);
  assert(res.limitingDimensions.some((d) => d.dimension === 'switchesRoutersWlcs'));
  assert(res.limitingDimensions.some((d) => d.dimension === 'physicalPorts'));
});

test('61. A7: DN-SW-APL virtual appliance rejects 3-node HA clustering', () => {
  const res = catc.validateCatalystCenterSizing({ sku: 'DN-SW-APL', nodeCount: 3, haRequired: true, totalDevices: 1000 });
  assert.equal(res.fits, false);
  assert(res.limitingDimensions.some((d) => d.dimension === 'haCluster'));
});

test('62. A7: DN4-HW-APL requires Catalyst Center 3.3.1+ and rejects 2.3.7.x', () => {
  const bad = catc.validateCatalystCenterSizing({ sku: 'DN4-HW-APL-L', releaseVersion: '2.3.7.9', totalDevices: 4000 });
  assert.equal(bad.fits, false);
  assert(bad.limitingDimensions.some((d) => d.dimension === 'releaseVersion'));
  const ok = catc.validateCatalystCenterSizing({ sku: 'DN4-HW-APL-L', releaseVersion: '3.3.1', totalDevices: 4000, switchesRoutersWlcs: 2000, accessPoints: 2000, physicalPorts: 120000, nodeCount: 3 });
  assert.equal(ok.fits, true);
});

test('63. A7: 3-node XL NetFlow cap is 250,000 (non-linear; NOT 3x120k=360k) & 2-node cluster rejected', () => {
  const nfOver = catc.validateCatalystCenterSizing({ sku: 'DN3-HW-APL-XL', nodeCount: 3, netflowFps: 300000 });
  assert.equal(nfOver.fits, false);
  assert(nfOver.limitingDimensions.some((d) => d.dimension === 'netflowFps'));
  const twoNode = catc.validateCatalystCenterSizing({ sku: 'DN3-HW-APL-L', nodeCount: 2 });
  assert.equal(twoNode.fits, false);
  assert(twoNode.limitingDimensions.some((d) => d.dimension === 'clusterTopology'));
});

test('64. Topology Explorer shortest-path impact & anomaly inspection', () => {
  const sc = catc.TOPOLOGY_SCENARIOS[1];
  assert.equal(catc.computeShortestPath(sc, 'WAN-DE', 'ACC-LAB2', null).reachable, true);
  assert.equal(catc.computeShortestPath(sc, 'WAN-DE', 'ACC-LAB2', 'D3').reachable, false);
  assert(sc.anomalies.some((a) => a.type === 'duplicate-hostname'));
});

test('65. Offline hygiene: zero fetch(), zero verify=False, zero Cyrillic in Polish strings in catc-tools.js', () => {
  const src = fs.readFileSync('./catc-tools.js', 'utf8');
  assert(!/\bfetch\s*\(/.test(src), 'catc-tools.js must not call fetch()');
  assert(!/verify\s*=\s*False/.test(src.replace(/never verify=False/g, '')), 'catc-tools.js must not emit verify=False code');
  const plBlock = src.match(/pl:\s*\{[\s\S]*?\n\s{4}\}/);
  assert(plBlock, 'pl UI_STRINGS block must exist');
  assert(!/[\u0400-\u04FF]/.test(plBlock[0]), 'Zero Cyrillic allowed in Polish UI strings');
});

console.log(JSON.stringify({ total: results.length, passed: results.length, tests: results }, null, 2));
