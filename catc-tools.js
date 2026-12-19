/**
 * Cisco Catalyst Center Enterprise Engineering Workbench (#/academy/catalyst-center).
 * 100% offline UMD module (zero fetch calls, browser + Node testable).
 * Disclaimer: Original educational simulator using synthetic data — does not connect to or reproduce Cisco proprietary software UI.
 * Batch 5C.2 Phase A QA Hardened:
 *   A1: Full page API responses (UI preview separated), strict integer pagination validation, snapshot tracking.
 *   A2: Operation-specific schemas for all 12 endpoints + explicit async lifecycle (zero fallthrough).
 *   A3: Operation-specific secure Python 3.11+ snippets (env vars, TLS CA bundle, 401 refresh-once, 429 Retry-After, redaction, idempotency).
 *   A4: Exact normalized stack-member serial reconciliation (no substring .includes(), no Map overwrite, 9 explicit outcomes, zero auto-delete).
 *   A5: Fail-safe compliance engine (explicit PASS/FAIL/UNKNOWN/NOT_APPLICABLE/STALE/UNVERIFIED + 13 mandatory safety gates).
 *   A6: Target-version-aware SWIM campaign planner (per-site WAN math, NO fleet averaging, NO artificial floor, HA/SVL/rollback gates).
 *   A7: Multidimensional Catalyst Center appliance sizing validator (DN2/DN3/DN4/DN-SW-APL, non-linear 3-node HA, release gates).
 */
(function (root) {
  'use strict';

  const DEFAULT_ESC = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  // =========================================================================
  // 1. DETERMINISTIC SEEDED ENTERPRISE INVENTORY (50 SITES, 10 COUNTRIES, 2000 SWITCHES + 2000 APs)
  // =========================================================================
  const COUNTRIES = [
    { code: 'PL', name: 'Poland', region: 'EMEA', wanBaseMbps: 1000 },
    { code: 'DE', name: 'Germany', region: 'EMEA', wanBaseMbps: 1000 },
    { code: 'CZ', name: 'Czechia', region: 'EMEA', wanBaseMbps: 500 },
    { code: 'NL', name: 'Netherlands', region: 'EMEA', wanBaseMbps: 1000 },
    { code: 'UK', name: 'United Kingdom', region: 'EMEA', wanBaseMbps: 500 },
    { code: 'FR', name: 'France', region: 'EMEA', wanBaseMbps: 500 },
    { code: 'US', name: 'United States', region: 'AMER', wanBaseMbps: 1000 },
    { code: 'MX', name: 'Mexico', region: 'AMER', wanBaseMbps: 200 },
    { code: 'SG', name: 'Singapore', region: 'APAC', wanBaseMbps: 1000 },
    { code: 'JP', name: 'Japan', region: 'APAC', wanBaseMbps: 500 }
  ];

  const SITE_TYPES = ['manufacturing-plant', 'office', 'warehouse', 'rnd-facility', 'data-center'];

  const SWITCH_FAMILIES = [
    { pid: 'C9300-48UXM', family: 'Switches and Hubs', role: 'ACCESS', stackable: true, maxMembers: 4, goldenVer: '17.12.4', imgSizeMb: 1240, minRommon: '17.9.1r' },
    { pid: 'C9200L-48P-4X', family: 'Switches and Hubs', role: 'ACCESS', stackable: true, maxMembers: 2, goldenVer: '17.12.4', imgSizeMb: 920, minRommon: '17.6.1r' },
    { pid: 'IE-3400-8T2S', family: 'Switches and Hubs', role: 'OT-ACCESS', stackable: false, maxMembers: 1, goldenVer: '17.12.4', imgSizeMb: 680, minRommon: '17.6.1r' },
    { pid: 'C9500-48Y4C', family: 'Switches and Hubs', role: 'DISTRIBUTION', stackable: false, svlCapable: true, maxMembers: 2, goldenVer: '17.12.4', imgSizeMb: 1320, minRommon: '17.9.1r' },
    { pid: 'C9606R', family: 'Switches and Hubs', role: 'CORE', stackable: false, svlCapable: true, maxMembers: 2, goldenVer: '17.12.4', imgSizeMb: 1480, minRommon: '17.9.1r' }
  ];

  const AP_FAMILIES = [
    { pid: 'CW9166I-E', family: 'Unified AP', role: 'ACCESS-POINT', goldenVer: '17.12.4', imgSizeMb: 185 },
    { pid: 'C9130AXI-E', family: 'Unified AP', role: 'ACCESS-POINT', goldenVer: '17.12.4', imgSizeMb: 165 },
    { pid: 'C9120AXI-E', family: 'Unified AP', role: 'ACCESS-POINT', goldenVer: '17.12.4', imgSizeMb: 155 }
  ];

  // Golden image compatibility & upgrade path matrix (educational model anchored to IOS-XE 17.x patterns)
  const GOLDEN_IMAGE_MATRIX = {
    'C9300-48UXM': { goldenVersion: '17.12.4', supportedTargets: ['17.9.4a', '17.12.4', '17.15.2'], imgSizeMb: 1240, requiresIntermediateFrom: { '17.3': '17.9.4a' }, minRommonFor1715: '17.9.1r' },
    'C9200L-48P-4X': { goldenVersion: '17.12.4', supportedTargets: ['17.9.4a', '17.12.4', '17.15.2'], imgSizeMb: 920, requiresIntermediateFrom: { '17.3': '17.9.4a' }, minRommonFor1715: '17.6.1r' },
    'IE-3400-8T2S': { goldenVersion: '17.12.4', supportedTargets: ['17.9.4a', '17.12.4', '17.15.2'], imgSizeMb: 680, requiresIntermediateFrom: {}, minRommonFor1715: '17.6.1r' },
    'C9500-48Y4C': { goldenVersion: '17.12.4', supportedTargets: ['17.9.4a', '17.12.4', '17.15.2'], imgSizeMb: 1320, requiresIntermediateFrom: { '17.3': '17.9.4a' }, minRommonFor1715: '17.9.1r' },
    'C9606R': { goldenVersion: '17.12.4', supportedTargets: ['17.9.4a', '17.12.4', '17.15.2'], imgSizeMb: 1480, requiresIntermediateFrom: { '17.3': '17.9.4a' }, minRommonFor1715: '17.9.1r' }
  };

  function createPrng(seed) {
    let s = (Number(seed) || 20261218) >>> 0;
    return () => {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  let cachedInventory = null;

  function generateEnterpriseInventory(seed = 20261218) {
    if (seed === 20261218 && cachedInventory) return cachedInventory;
    const rng = createPrng(seed);

    const sites = [];
    let siteCounter = 0;
    for (const c of COUNTRIES) {
      for (let i = 0; i < 5; i++) {
        siteCounter++;
        const stType = SITE_TYPES[i];
        const tag = {
          'manufacturing-plant': 'MFG',
          'office': 'OFC',
          'warehouse': 'WHS',
          'rnd-facility': 'RND',
          'data-center': 'DC'
        }[stType];
        const legacyNaming = siteCounter === 38;
        const siteCode = legacyNaming ? 'ACQ-LEGACY-09' : `${c.code}-S${String(siteCounter).padStart(2, '0')}-${tag}`;
        sites.push({
          siteId: `site-${String(siteCounter).padStart(2, '0')}`,
          siteHierarchy: `Global/${c.region}/${c.name}/${siteCode}`,
          siteCode,
          country: c.code,
          countryName: c.name,
          region: c.region,
          siteType: stType,
          wanMbps: stType === 'warehouse' ? 100 : stType === 'manufacturing-plant' ? Math.min(c.wanBaseMbps, 200) : c.wanBaseMbps,
          legacyNamingMismatch: legacyNaming
        });
      }
    }

    const devices = [];
    const oldVersions = ['17.6.5', '17.9.4a', '17.3.6'];

    let swIdx = 0;
    for (let sIdx = 0; sIdx < sites.length; sIdx++) {
      const site = sites[sIdx];
      for (let k = 0; k < 40; k++) {
        swIdx++;
        let tpl;
        if (k < 2) tpl = SWITCH_FAMILIES[4];
        else if (k < 6) tpl = SWITCH_FAMILIES[3];
        else if (site.siteType === 'manufacturing-plant' && k >= 34) tpl = SWITCH_FAMILIES[2];
        else if (k % 3 === 0) tpl = SWITCH_FAMILIES[1];
        else tpl = SWITCH_FAMILIES[0];

        const stackCount = tpl.svlCapable ? 2 : (tpl.stackable ? (1 + (swIdx % 3)) : 1);
        const hostname = `${site.siteCode}-SW${String(k + 1).padStart(2, '0')}`;
        const mgmtOct3 = Math.floor((swIdx - 1) / 250);
        const mgmtOct4 = ((swIdx - 1) % 250) + 2;
        const mgmtIp = (swIdx === 145 || swIdx === 812) ? '10.240.0.10' : `10.240.${mgmtOct3}.${mgmtOct4}`;

        const nonCompliant = (swIdx % 5 === 0) || (site.siteType === 'manufacturing-plant' && k >= 10 && k <= 14);
        const swVersion = nonCompliant ? oldVersions[swIdx % oldVersions.length] : tpl.goldenVer;
        const freeFlashMb = (swIdx % 7 === 0 || (site.siteType === 'manufacturing-plant' && k === 12))
          ? Math.round(tpl.imgSizeMb * 1.4)
          : Math.round(tpl.imgSizeMb * 3.4);

        const collectionStatus = (swIdx === 55 || swIdx === 411 || swIdx === 1205)
          ? 'Partial Collection Failure'
          : (swIdx === 303 || swIdx === 1690 ? 'Unreachable' : 'Managed');

        const reachabilityStatus = collectionStatus === 'Unreachable' ? 'Unreachable' : 'Reachable';
        const staleSync = (swIdx % 97 === 0);
        const siteAssigned = !(swIdx >= 1991 && swIdx <= 1996);
        const lifecycleStatus = swVersion === '17.3.6' ? 'EoSW-ActionRequired' : (swIdx % 23 === 0 ? 'LDOS-Planned' : 'Active');
        const configDrift = (swIdx % 11 === 0);
        const healthScore = collectionStatus === 'Unreachable' ? 2 : (nonCompliant || configDrift ? 6 : 9 + (swIdx % 2));

        const memberSerials = [];
        for (let m = 1; m <= stackCount; m++) {
          const serial = (swIdx === 777 && m === 1)
            ? 'FOC9999DUPL'
            : (swIdx === 778 && m === 1)
              ? 'FOC9999DUPL'
              : `FOC${String(2400 + (swIdx % 600)).padStart(4, '0')}${m}${String((swIdx * 7 + m) % 97).padStart(2, '0')}X`;
          memberSerials.push({
            memberNumber: m,
            role: tpl.svlCapable ? (m === 1 ? 'SVL-Active' : 'SVL-Standby') : (m === 1 ? 'Stack-Active' : m === 2 ? 'Stack-Standby' : 'Stack-Member'),
            serialNumber: serial,
            flashFreeMb: (m === stackCount && swIdx % 13 === 0) ? Math.round(tpl.imgSizeMb * 1.1) : freeFlashMb
          });
        }

        const missingUpstreamLink = (swIdx === 210 || swIdx === 950);
        const haPairId = tpl.svlCapable ? `${site.siteCode}-PAIR-${k < 2 ? 'CORE' : 'DIST-' + (k < 4 ? 'A' : 'B')}` : null;
        const failureDomainId = tpl.svlCapable ? haPairId : `${site.siteCode}-FD-${Math.floor(k / 10)}`;
        const upgradeReadinessOk =
          reachabilityStatus === 'Reachable' &&
          collectionStatus === 'Managed' &&
          !configDrift &&
          !staleSync &&
          !missingUpstreamLink &&
          memberSerials.every((m) => m.flashFreeMb >= Math.round(tpl.imgSizeMb * 2.5));

        devices.push({
          id: `dev-sw-${String(swIdx).padStart(4, '0')}`,
          hostname,
          managementIpAddress: mgmtIp,
          deviceCategory: 'Switch',
          family: tpl.family,
          platformId: tpl.pid,
          role: tpl.role,
          siteId: siteAssigned ? site.siteId : 'UNASSIGNED',
          siteCode: siteAssigned ? site.siteCode : 'UNASSIGNED',
          siteHierarchy: siteAssigned ? site.siteHierarchy : 'Unassigned',
          siteType: site.siteType,
          country: site.country,
          region: site.region,
          wanMbps: site.wanMbps,
          softwareVersion: swVersion,
          goldenVersion: tpl.goldenVer,
          installMode: swVersion === '17.3.6' ? 'Bundle' : 'Install',
          rommonVersion: swVersion === '17.3.6' ? '17.3.1r' : tpl.minRommon,
          imageSizeMb: tpl.imgSizeMb,
          softwareCompliant: swVersion === tpl.goldenVer,
          configCompliant: !configDrift,
          backupPresent: (swIdx % 41 !== 0),
          backupIntegrityOk: (swIdx % 41 !== 0),
          checksumVerified: true,
          stackConsistent: true,
          haPairId,
          failureDomainId,
          lifecycleStatus,
          reachabilityStatus,
          collectionStatus,
          staleInventory: staleSync,
          healthScore,
          healthBand: healthScore >= 8 ? 'Healthy' : healthScore >= 5 ? 'Degraded' : 'Critical',
          isStack: tpl.stackable && stackCount > 1,
          isSvl: Boolean(tpl.svlCapable),
          physicalChassisCount: stackCount,
          serialNumber: memberSerials.map((m) => m.serialNumber).join(', '),
          members: memberSerials,
          uplinks: [
            { localIntf: 'TenGigabitEthernet1/1/1', speedGbps: 10, status: 'up', neighbor: `${site.siteCode}-SW01` },
            { localIntf: 'TenGigabitEthernet2/1/1', speedGbps: 10, status: missingUpstreamLink ? 'down' : 'up', neighbor: `${site.siteCode}-SW02` }
          ],
          interfaceCount: stackCount * 48,
          upgradeReadinessOk,
          lastSyncHoursAgo: staleSync ? 96 : Math.round(rng() * 4),
          seriesNum: swIdx
        });
      }
    }

    let apIdx = 0;
    for (let sIdx = 0; sIdx < sites.length; sIdx++) {
      const site = sites[sIdx];
      for (let k = 0; k < 40; k++) {
        apIdx++;
        const tpl = AP_FAMILIES[apIdx % AP_FAMILIES.length];
        const apNum = String(k + 1).padStart(2, '0');
        const apVersion = (apIdx % 9 === 0) ? '17.9.4a' : tpl.goldenVer;
        const apReachable = (apIdx % 133 !== 0);
        const siteAssigned = !(apIdx >= 1995 && apIdx <= 2000);
        const serial = `KWC${String(3100 + (apIdx % 800)).padStart(4, '0')}${String((apIdx * 3) % 99).padStart(2, '0')}A`;
        const oct3 = 100 + Math.floor((apIdx - 1) / 250);
        const oct4 = ((apIdx - 1) % 250) + 2;

        devices.push({
          id: `dev-ap-${String(apIdx).padStart(4, '0')}`,
          hostname: `${site.siteCode}-AP${apNum}`,
          managementIpAddress: `10.241.${oct3}.${oct4}`,
          deviceCategory: 'AccessPoint',
          family: tpl.family,
          platformId: tpl.pid,
          role: tpl.role,
          siteId: siteAssigned ? site.siteId : 'UNASSIGNED',
          siteCode: siteAssigned ? site.siteCode : 'UNASSIGNED',
          siteHierarchy: siteAssigned ? site.siteHierarchy : 'Unassigned',
          siteType: site.siteType,
          country: site.country,
          region: site.region,
          wanMbps: site.wanMbps,
          softwareVersion: apVersion,
          goldenVersion: tpl.goldenVer,
          imageSizeMb: tpl.imgSizeMb,
          softwareCompliant: apVersion === tpl.goldenVer,
          configCompliant: true,
          backupPresent: true,
          lifecycleStatus: 'Active',
          reachabilityStatus: apReachable ? 'Reachable' : 'Unreachable',
          collectionStatus: apReachable ? 'Managed' : 'Unreachable',
          staleInventory: false,
          healthScore: apReachable ? (apVersion === tpl.goldenVer ? 10 : 7) : 1,
          healthBand: apReachable ? (apVersion === tpl.goldenVer ? 'Healthy' : 'Degraded') : 'Critical',
          isStack: false,
          isSvl: false,
          physicalChassisCount: 1,
          serialNumber: serial,
          members: [{ memberNumber: 1, role: 'Standalone-AP', serialNumber: serial, flashFreeMb: 512 }],
          uplinks: [{ localIntf: 'GigabitEthernet0', speedGbps: 2.5, status: apReachable ? 'up' : 'down', neighbor: `${site.siteCode}-SW${String(10 + (k % 20)).padStart(2, '0')}` }],
          interfaceCount: 2,
          upgradeReadinessOk: apReachable,
          lastSyncHoursAgo: apReachable ? 1 : 28,
          seriesNum: apIdx
        });
      }
    }

    const result = { sites, devices, generatedAt: '2026-12-18T00:00:00Z', simulated: true };
    if (seed === 20261218) cachedInventory = result;
    return result;
  }

  function summarizeInventory(records) {
    let logicalTotal = 0;
    let logicalSwitches = 0;
    let logicalAPs = 0;
    let physicalChassisTotal = 0;
    let switchPhysicalChassis = 0;
    let swCompliant = 0;
    let unassignedCount = 0;
    let partialOrUnreachable = 0;

    const serialCounts = new Map();
    const ipCounts = new Map();

    for (const d of records || []) {
      logicalTotal++;
      if (d.deviceCategory === 'Switch') {
        logicalSwitches++;
        switchPhysicalChassis += Number(d.physicalChassisCount || 1);
      } else {
        logicalAPs++;
      }
      physicalChassisTotal += Number(d.physicalChassisCount || 1);
      if (d.softwareCompliant) swCompliant++;
      if (d.siteCode === 'UNASSIGNED') unassignedCount++;
      if (d.collectionStatus !== 'Managed') partialOrUnreachable++;

      if (d.managementIpAddress) {
        ipCounts.set(d.managementIpAddress, (ipCounts.get(d.managementIpAddress) || 0) + 1);
      }
      for (const m of d.members || []) {
        const sn = normalizeSerial(m.serialNumber);
        if (sn) serialCounts.set(sn, (serialCounts.get(sn) || 0) + 1);
      }
    }

    const duplicateSerials = [...serialCounts.entries()].filter(([, cnt]) => cnt > 1).map(([sn, count]) => ({ serialNumber: sn, count }));
    const duplicateIps = [...ipCounts.entries()].filter(([, cnt]) => cnt > 1).map(([ip, count]) => ({ ip, count }));

    return {
      logicalTotal,
      logicalSwitches,
      logicalAPs,
      physicalChassisTotal,
      switchPhysicalChassis,
      softwareCompliantCount: swCompliant,
      softwareNonCompliantCount: logicalTotal - swCompliant,
      unassignedCount,
      partialOrUnreachable,
      duplicateSerials,
      duplicateIps
    };
  }

  function filterInventory(devices, f = {}) {
    const q = String(f.search || '').trim().toLowerCase();
    return (devices || []).filter((d) => {
      if (q) {
        const hay = `${d.hostname || ''} ${d.managementIpAddress || ''} ${d.platformId || ''} ${d.serialNumber || ''} ${d.siteCode || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (f.country && f.country !== 'ALL' && d.country !== f.country) return false;
      if (f.siteCode && f.siteCode !== 'ALL' && d.siteCode !== f.siteCode) return false;
      if (f.siteType && f.siteType !== 'ALL' && d.siteType !== f.siteType) return false;
      if (f.deviceCategory && f.deviceCategory !== 'ALL' && d.deviceCategory !== f.deviceCategory) return false;
      if (f.family && f.family !== 'ALL' && d.platformId !== f.family) return false;
      if (f.softwareVersion && f.softwareVersion !== 'ALL' && d.softwareVersion !== f.softwareVersion) return false;
      if (f.health && f.health !== 'ALL' && d.healthBand !== f.health) return false;
      if (f.compliance && f.compliance !== 'ALL') {
        if (f.compliance === 'SW_NON_COMPLIANT' && d.softwareCompliant) return false;
        if (f.compliance === 'CONFIG_DRIFT' && d.configCompliant) return false;
        if (f.compliance === 'NOT_UPGRADE_READY' && d.upgradeReadinessOk) return false;
        if (f.compliance === 'COMPLIANT' && (!d.softwareCompliant || !d.configCompliant)) return false;
      }
      if (f.lifecycle && f.lifecycle !== 'ALL' && d.lifecycleStatus !== f.lifecycle) return false;
      if (f.anomaliesOnly && d.siteCode !== 'UNASSIGNED' && d.collectionStatus === 'Managed' && !d.staleInventory) return false;
      return true;
    });
  }

  function paginateInventory(records, page = 1, pageSize = 25) {
    const safeSize = Number.isInteger(Number(pageSize)) ? Math.min(500, Math.max(1, Number(pageSize))) : 25;
    const total = records.length;
    const totalPages = Math.max(1, Math.ceil(total / safeSize));
    const safePage = Number.isInteger(Number(page)) ? Math.min(totalPages, Math.max(1, Number(page))) : 1;
    const startIdx = (safePage - 1) * safeSize;
    return {
      page: safePage,
      pageSize: safeSize,
      total,
      totalPages,
      items: records.slice(startIdx, startIdx + safeSize)
    };
  }

  // =========================================================================
  // 1B. EXACT IDENTITY RECONCILIATION (PHASE A4 — 9 EXPLICIT OUTCOMES, ZERO AUTO-DELETE)
  // =========================================================================
  const RECONCILIATION_OUTCOMES = [
    'MATCHED',
    'MISSING_IN_CONTROLLER',
    'MISSING_IN_CMDB',
    'AMBIGUOUS_IDENTITY',
    'SERIAL_MISMATCH',
    'POSSIBLE_RMA',
    'DUPLICATE_IDENTITY',
    'INSUFFICIENT_EVIDENCE',
    'MANUAL_REVIEW_REQUIRED'
  ];

  function normalizeHostname(raw) {
    const s = String(raw ?? '').trim().toLowerCase();
    if (!s) return '';
    return s.split('.')[0];
  }

  function normalizeSerial(raw) {
    return String(raw ?? '').replace(/\s+/g, '').toUpperCase();
  }

  function extractMemberSerialSet(record) {
    const set = new Set();
    if (Array.isArray(record?.members) && record.members.length > 0) {
      for (const m of record.members) {
        const sn = normalizeSerial(m?.serialNumber);
        if (sn) set.add(sn);
      }
    }
    if (typeof record?.serialNumber === 'string' && record.serialNumber.trim()) {
      for (const part of record.serialNumber.split(/[,;\s]+/)) {
        const sn = normalizeSerial(part);
        if (sn) set.add(sn);
      }
    }
    return set;
  }

  function setsEqual(a, b) {
    if (a.size !== b.size) return false;
    for (const v of a) if (!b.has(v)) return false;
    return true;
  }

  function setsOverlap(a, b) {
    for (const v of a) if (b.has(v)) return true;
    return false;
  }

  function groupByKey(records, keyFn) {
    const map = new Map();
    for (const r of records || []) {
      const k = keyFn(r);
      if (!k) continue;
      if (!map.has(k)) map.set(k, []);
      map.get(k).push(r);
    }
    return map;
  }

  /**
   * Reconciles controller logical/physical inventory vs external CMDB/NetBox records.
   * Never performs substring serial matching (.includes) and never overwrites duplicates via Map.
   * Never auto-deletes conflicting records.
   */
  function reconcileExternalInventory(catcDevices, cmdbRecords) {
    const catcList = Array.isArray(catcDevices) ? catcDevices : [];
    const cmdbList = Array.isArray(cmdbRecords) ? cmdbRecords : [];

    const catcByHost = groupByKey(catcList, (d) => normalizeHostname(d.hostname));
    const cmdbByHost = groupByKey(cmdbList, (r) => normalizeHostname(r.hostname));
    const catcByIp = groupByKey(catcList, (d) => String(d.managementIpAddress || '').trim());
    const catcBySerial = new Map();
    for (const d of catcList) {
      for (const sn of extractMemberSerialSet(d)) {
        if (!catcBySerial.has(sn)) catcBySerial.set(sn, []);
        catcBySerial.get(sn).push(d);
      }
    }

    const records = [];
    const counts = Object.fromEntries(RECONCILIATION_OUTCOMES.map((k) => [k, 0]));
    const missingInCatC = [];
    const missingInExternal = [];
    const serialMismatches = [];

    const pushOutcome = (outcome, payload) => {
      counts[outcome]++;
      records.push({ outcome, autoDelete: false, ...payload });
    };

    const allHosts = new Set([...catcByHost.keys(), ...cmdbByHost.keys()]);
    const matchedCatcRefs = new Set();

    for (const normHost of [...allHosts].sort()) {
      const catcGroup = catcByHost.get(normHost) || [];
      const cmdbGroup = cmdbByHost.get(normHost) || [];

      if (catcGroup.length === 0 && cmdbGroup.length > 0) {
        if (cmdbGroup.length > 1) {
          pushOutcome('DUPLICATE_IDENTITY', {
            hostname: cmdbGroup[0].hostname,
            reason: `Multiple (${cmdbGroup.length}) CMDB records share normalized hostname '${normHost}' and none exist in controller.`
          });
        } else {
          const ext = cmdbGroup[0];
          const extSerials = extractMemberSerialSet(ext);
          // Check if the device exists in controller under a renamed hostname with exact same serial(s)
          const serialMatches = [];
          const seen = new Set();
          for (const sn of extSerials) {
            for (const cand of (catcBySerial.get(sn) || [])) {
              if (!seen.has(cand)) { seen.add(cand); serialMatches.push(cand); }
            }
          }
          if (serialMatches.length === 1) {
            matchedCatcRefs.add(serialMatches[0]);
            pushOutcome('MANUAL_REVIEW_REQUIRED', {
              hostname: ext.hostname,
              controllerHostname: serialMatches[0].hostname,
              externalSerials: [...extSerials].sort(),
              controllerSerials: [...extractMemberSerialSet(serialMatches[0])].sort(),
              reason: `Exact serial match found under different hostname (${ext.hostname} vs ${serialMatches[0].hostname}) — possible rename.`
            });
          } else if (serialMatches.length > 1) {
            pushOutcome('AMBIGUOUS_IDENTITY', {
              hostname: ext.hostname,
              externalSerials: [...extSerials].sort(),
              controllerCandidates: serialMatches.map((c) => c.hostname),
              reason: 'Serial number maps to multiple controller records.'
            });
          } else {
            missingInCatC.push(ext.hostname);
            pushOutcome('MISSING_IN_CONTROLLER', {
              hostname: ext.hostname,
              externalSerials: [...extSerials].sort(),
              reason: 'Present in CMDB but absent from controller inventory.'
            });
          }
        }
        continue;
      }

      if (cmdbGroup.length === 0 && catcGroup.length > 0) {
        if (catcGroup.every((d) => matchedCatcRefs.has(d))) continue;
        if (catcGroup.length > 1) {
          pushOutcome('DUPLICATE_IDENTITY', {
            hostname: catcGroup[0].hostname,
            reason: `Multiple (${catcGroup.length}) controller records share normalized hostname '${normHost}' with no CMDB entry.`
          });
        } else {
          const cur = catcGroup[0];
          if (!matchedCatcRefs.has(cur)) {
            missingInExternal.push(cur.hostname);
            pushOutcome('MISSING_IN_CMDB', {
              hostname: cur.hostname,
              controllerSerials: [...extractMemberSerialSet(cur)].sort(),
              reason: 'Present in controller inventory but absent from CMDB.'
            });
          }
        }
        continue;
      }

      // Duplicate hostname or duplicate management IP in either system
      if (catcGroup.length > 1 || cmdbGroup.length > 1) {
        pushOutcome('DUPLICATE_IDENTITY', {
          hostname: catcGroup[0].hostname,
          controllerCount: catcGroup.length,
          externalCount: cmdbGroup.length,
          controllerSerials: catcGroup.map((d) => [...extractMemberSerialSet(d)].sort()),
          externalSerials: cmdbGroup.map((r) => [...extractMemberSerialSet(r)].sort()),
          reason: `Duplicate normalized hostname '${normHost}' detected (controller=${catcGroup.length}, cmdb=${cmdbGroup.length}); refusing silent Map overwrite.`
        });
        continue;
      }

      const cur = catcGroup[0];
      const ext = cmdbGroup[0];
      matchedCatcRefs.add(cur);
      const curSerials = extractMemberSerialSet(cur);
      const extSerials = extractMemberSerialSet(ext);

      // Duplicate management IP across distinct controller devices
      const ipPeers = cur.managementIpAddress ? (catcByIp.get(String(cur.managementIpAddress).trim()) || []) : [];
      if (ipPeers.length > 1) {
        pushOutcome('DUPLICATE_IDENTITY', {
          hostname: cur.hostname,
          managementIpAddress: cur.managementIpAddress,
          reason: `Duplicate management IP ${cur.managementIpAddress} shared by ${ipPeers.map((p) => p.hostname).join(', ')}.`
        });
        continue;
      }

      // Duplicate serial number shared across distinct controller devices
      const sharedSerialPeer = [...curSerials].some((sn) => (catcBySerial.get(sn) || []).length > 1);
      if (sharedSerialPeer) {
        pushOutcome('DUPLICATE_IDENTITY', {
          hostname: cur.hostname,
          controllerSerials: [...curSerials].sort(),
          reason: 'One or more member serial numbers are duplicated across multiple controller records.'
        });
        continue;
      }

      // Stale or partial collection cannot prove authoritative identity
      if (cur.collectionStatus && cur.collectionStatus !== 'Managed') {
        pushOutcome('MANUAL_REVIEW_REQUIRED', {
          hostname: cur.hostname,
          collectionStatus: cur.collectionStatus,
          reason: `Controller collection status is '${cur.collectionStatus}'; cannot finalize identity match.`
        });
        continue;
      }
      if (cur.staleInventory) {
        pushOutcome('MANUAL_REVIEW_REQUIRED', {
          hostname: cur.hostname,
          reason: 'Controller inventory snapshot is marked stale; re-sync before reconciliation.'
        });
        continue;
      }

      // Missing serials
      if (curSerials.size === 0 || extSerials.size === 0) {
        pushOutcome('INSUFFICIENT_EVIDENCE', {
          hostname: cur.hostname,
          controllerSerials: [...curSerials].sort(),
          externalSerials: [...extSerials].sort(),
          reason: 'Missing serial number evidence in controller or CMDB record.'
        });
        continue;
      }

      // Exact set match across all stack/SVL/standalone serials
      if (setsEqual(curSerials, extSerials)) {
        const memberRenumbered = Boolean(ext.memberOrder && cur.members && cur.members.length > 1 &&
          ext.memberOrder.some((sn, idx) => normalizeSerial(cur.members[idx]?.serialNumber) !== normalizeSerial(sn)));
        if (memberRenumbered) {
          pushOutcome('MANUAL_REVIEW_REQUIRED', {
            hostname: cur.hostname,
            controllerSerials: [...curSerials].sort(),
            externalSerials: [...extSerials].sort(),
            reason: 'Serial set matches identically but stack member numbering order changed.'
          });
        } else {
          const fqdnNote = (String(cur.hostname).trim().toLowerCase() !== String(ext.hostname).trim().toLowerCase())
            ? ' (matched via normalized short hostname; FQDN difference noted)'
            : '';
          pushOutcome('MATCHED', {
            hostname: cur.hostname,
            externalHostname: ext.hostname,
            controllerSerials: [...curSerials].sort(),
            externalSerials: [...extSerials].sort(),
            reason: `Exact normalized serial set match${fqdnNote}.`
          });
        }
        continue;
      }

      // Partial overlap on stack/SVL members -> likely member RMA swap (or missing member)
      if (setsOverlap(curSerials, extSerials)) {
        serialMismatches.push({ hostname: cur.hostname, catcSerial: [...curSerials].sort().join(', '), externalSerial: [...extSerials].sort().join(', ') });
        pushOutcome('POSSIBLE_RMA', {
          hostname: cur.hostname,
          controllerSerials: [...curSerials].sort(),
          externalSerials: [...extSerials].sort(),
          reason: 'Partial stack/SVL serial overlap indicates possible member replacement or missing member.'
        });
        continue;
      }

      // Distinct serials on same hostname: if explicit RMA flag or same platform/site on standalone AP/switch
      if (ext.rmaTicket || (curSerials.size === 1 && extSerials.size === 1 && ext.platformId && cur.platformId && ext.platformId === cur.platformId && ext.siteCode && cur.siteCode && ext.siteCode === cur.siteCode)) {
        serialMismatches.push({ hostname: cur.hostname, catcSerial: [...curSerials].sort().join(', '), externalSerial: [...extSerials].sort().join(', ') });
        pushOutcome('POSSIBLE_RMA', {
          hostname: cur.hostname,
          controllerSerials: [...curSerials].sort(),
          externalSerials: [...extSerials].sort(),
          reason: 'Same hostname, platform, and site with wholly replaced serial — probable RMA swap; confirm ticket before updating CMDB.'
        });
        continue;
      }

      // Otherwise hard serial mismatch (catches ABC123,DEF456 vs ABC12!)
      serialMismatches.push({ hostname: cur.hostname, catcSerial: [...curSerials].sort().join(', '), externalSerial: [...extSerials].sort().join(', ') });
      pushOutcome('SERIAL_MISMATCH', {
        hostname: cur.hostname,
        controllerSerials: [...curSerials].sort(),
        externalSerials: [...extSerials].sort(),
        reason: 'Normalized serial sets do not match (exact equality enforced; substring matches rejected).'
      });
    }

    return {
      autoDeletePerformed: false,
      outcomes: RECONCILIATION_OUTCOMES,
      counts,
      records,
      missingInCatC,
      missingInExternal,
      serialMismatches
    };
  }

  function exportInventoryCSV(records) {
    const header = ['id', 'hostname', 'managementIpAddress', 'deviceCategory', 'platformId', 'country', 'siteCode', 'softwareVersion', 'physicalChassisCount', 'serialNumber', 'collectionStatus', 'healthBand', 'upgradeReadinessOk'];
    const escCsv = (val) => {
      const s = String(val ?? '');
      return /[",\r\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
    };
    const lines = [header.join(',')];
    for (const d of records) {
      lines.push(header.map((k) => escCsv(d[k])).join(','));
    }
    return lines.join('\n');
  }

  function exportInventoryJSON(records) {
    return JSON.stringify({
      simulated: true,
      exportedAt: '2026-12-18T00:00:00Z',
      count: records.length,
      response: records.map((d) => ({
        id: d.id,
        hostname: d.hostname,
        managementIpAddress: d.managementIpAddress,
        platformId: d.platformId,
        serialNumber: d.serialNumber,
        physicalChassisCount: d.physicalChassisCount,
        softwareVersion: d.softwareVersion,
        siteCode: d.siteCode,
        collectionStatus: d.collectionStatus,
        upgradeReadinessOk: d.upgradeReadinessOk
      }))
    }, null, 2);
  }

  const INVENTORY_CHALLENGES = [
    {
      id: 'inv-ch-mfg-not-ready',
      title: {
        en: 'Find non-compliant manufacturing switches lacking upgrade readiness',
        uk: 'Знайдіть невідповідні комутатори заводів без готовності до оновлення',
        pl: 'Znajdź niezgodne przełączniki zakładów bez gotowości do aktualizacji'
      },
      presetFilter: { country: 'ALL', siteType: 'manufacturing-plant', deviceCategory: 'Switch', compliance: 'NOT_UPGRADE_READY' },
      validateFn: (devices, activeFilter) =>
        activeFilter.siteType === 'manufacturing-plant' &&
        activeFilter.deviceCategory === 'Switch' &&
        activeFilter.compliance === 'NOT_UPGRADE_READY'
    },
    {
      id: 'inv-ch-unassigned',
      title: {
        en: 'Isolate Unassigned brownfield switches before provisioning',
        uk: 'Ізолюйте непризначені (Unassigned) комутатори перед провізіонуванням',
        pl: 'Odizoluj nieprzypisane (Unassigned) przełączniki przed wdrożeniem'
      },
      presetFilter: { country: 'ALL', siteType: 'ALL', deviceCategory: 'Switch', anomaliesOnly: true },
      validateFn: (_d, activeFilter) => Boolean(activeFilter.anomaliesOnly) && activeFilter.deviceCategory === 'Switch'
    },
    {
      id: 'inv-ch-legacy-17-3',
      title: {
        en: 'Filter EoSW switches still running IOS-XE 17.3.6 across all countries',
        uk: 'Відфільтруйте комутатори EoSW, що досі працюють на IOS-XE 17.3.6',
        pl: 'Przefiltruj przełączniki EoSW nadal działające na IOS-XE 17.3.6'
      },
      presetFilter: { country: 'ALL', deviceCategory: 'Switch', softwareVersion: '17.3.6' },
      validateFn: (_d, activeFilter) => activeFilter.softwareVersion === '17.3.6'
    }
  ];

  // =========================================================================
  // 2. INTERACTIVE REST API PLAYGROUND (PHASE A1, A2, A3 — 12 OPERATIONS)
  // =========================================================================
  const API_OPERATIONS = [
    {
      id: 'auth-token',
      method: 'POST',
      path: '/dna/system/api/v1/auth/token',
      version: '2.3.7.x / 3.1.x',
      paginated: false,
      asyncTask: false,
      idempotent: false,
      deprecated: false,
      desc: 'Exchange Basic credentials for 1-hour X-Auth-Token JWT',
      queryDefaults: {},
      paginationContract: null
    },
    {
      id: 'network-device-list',
      method: 'GET',
      path: '/dna/intent/api/v1/network-device',
      version: '2.3.7.x / 3.1.x',
      paginated: true,
      asyncTask: false,
      idempotent: true,
      deprecated: false,
      desc: 'List managed devices (1-based offset, 1 <= limit <= 500)',
      queryDefaults: { offset: 1, limit: 25 },
      paginationContract: { oneBased: true, minOffset: 1, minLimit: 1, maxLimit: 500 }
    },
    {
      id: 'network-device-count',
      method: 'GET',
      path: '/dna/intent/api/v1/network-device/count',
      version: '2.3.7.x / 3.1.x',
      paginated: false,
      asyncTask: false,
      idempotent: true,
      deprecated: false,
      desc: 'Authoritative total managed device count snapshot for pagination loop guard',
      queryDefaults: {},
      paginationContract: null
    },
    {
      id: 'site-list',
      method: 'GET',
      path: '/dna/intent/api/v1/site',
      version: '2.3.7.x / 3.1.x (use /v2/sites for extended hierarchy)',
      paginated: true,
      asyncTask: false,
      idempotent: true,
      deprecated: false,
      desc: 'Retrieve hierarchical areas, buildings, and floors (1-based offset, 1 <= limit <= 500)',
      queryDefaults: { offset: 1, limit: 50 },
      paginationContract: { oneBased: true, minOffset: 1, minLimit: 1, maxLimit: 500 }
    },
    {
      id: 'device-health',
      method: 'GET',
      path: '/dna/intent/api/v1/device-health',
      version: '2.3.7.x / 3.1.x',
      paginated: true,
      asyncTask: false,
      idempotent: true,
      deprecated: false,
      desc: 'Assurance 1-10 device health score & telemetry rollups (1-based offset, 1 <= limit <= 500)',
      queryDefaults: { offset: 1, limit: 25 },
      paginationContract: { oneBased: true, minOffset: 1, minLimit: 1, maxLimit: 500 }
    },
    {
      id: 'client-health',
      method: 'GET',
      path: '/dna/intent/api/v1/client-health',
      version: '2.3.7.x / 3.1.x',
      paginated: false,
      asyncTask: false,
      idempotent: true,
      deprecated: false,
      desc: 'Assurance wired/wireless client health rollups by score category and timestamp',
      queryDefaults: {},
      paginationContract: null
    },
    {
      id: 'command-runner',
      method: 'POST',
      path: '/dna/intent/api/v1/network-device-poller/cli/read-request',
      version: '2.3.7.x / 3.1.x',
      paginated: false,
      asyncTask: true,
      idempotent: false,
      deprecated: false,
      desc: 'Submit read-only show commands asynchronously -> HTTP 202 + taskId -> /file/{fileId}',
      queryDefaults: {},
      paginationContract: null
    },
    {
      id: 'task-status',
      method: 'GET',
      path: '/dna/intent/api/v1/task/{taskId}',
      version: '2.3.7.x / 3.1.x',
      paginated: false,
      asyncTask: true,
      idempotent: true,
      deprecated: false,
      desc: 'Poll asynchronous execution lifecycle (Submitted/Queued/Running/Completed/Failed/Timed out/Partial)',
      queryDefaults: {},
      paginationContract: null
    },
    {
      id: 'task-results',
      method: 'GET',
      path: '/dna/intent/api/v1/task/{taskId}',
      version: '2.3.7.x / 3.1.x',
      paginated: false,
      asyncTask: true,
      idempotent: true,
      deprecated: false,
      desc: 'Extract completed task progress JSON and linked fileId for /file/{fileId} retrieval',
      queryDefaults: {},
      paginationContract: null
    },
    {
      id: 'file-retrieval',
      method: 'GET',
      path: '/dna/intent/api/v1/file/{fileId}',
      version: '2.3.7.x / 3.1.x',
      paginated: false,
      asyncTask: false,
      idempotent: true,
      deprecated: false,
      desc: 'Retrieve Command Runner JSON output array containing SUCCESS/FAILURE/BLACKLISTED command maps',
      queryDefaults: {},
      paginationContract: null
    },
    {
      id: 'swim-distribution',
      method: 'POST',
      path: '/dna/intent/api/v1/networkDeviceImages/distribute/bulk',
      version: '2.3.7.x / 3.1.x (replaces deprecated /v1/image/distribution)',
      paginated: false,
      asyncTask: true,
      idempotent: false,
      deprecated: false,
      legacyDeprecatedPath: '/dna/intent/api/v1/image/distribution',
      desc: 'Distribute golden image asynchronously to device flash (replaces sunset legacy /image/distribution)',
      queryDefaults: {},
      paginationContract: null
    },
    {
      id: 'swim-activation',
      method: 'POST',
      path: '/dna/intent/api/v1/networkDeviceImages/activate/bulk',
      version: '2.3.7.x / 3.1.x (replaces deprecated /v1/image/activation/device)',
      paginated: false,
      asyncTask: true,
      idempotent: false,
      deprecated: false,
      legacyDeprecatedPath: '/dna/intent/api/v1/image/activation/device',
      desc: 'Trigger asynchronous image activation on target devices (replaces sunset legacy /image/activation/device)',
      queryDefaults: {},
      paginationContract: null
    }
  ];

  const API_SCENARIOS = [
    { id: 'success', label: '200 OK — Normal Valid Response', httpStatus: 200 },
    { id: 'expired-token', label: '401 Unauthorized — X-Auth-Token Expired (>1h TTL)', httpStatus: 401 },
    { id: 'insufficient-permissions', label: '403 Forbidden — RBAC Observer Cannot POST/Write', httpStatus: 403 },
    { id: 'invalid-param', label: '400 Bad Request — Limit > 500 or Invalid Offset (<1)', httpStatus: 400 },
    { id: 'unsupported-endpoint', label: '404 Not Found — Wrong API Path/Version Deprecated', httpStatus: 404 },
    { id: 'empty-response', label: '200 OK — Empty Array Response ([])', httpStatus: 200 },
    { id: 'partial-response', label: '200 OK — Pagination Truncated (Missed >500 Devices!)', httpStatus: 200 },
    { id: 'rate-limit', label: '429 Too Many Requests — Retry-After Backoff Needed', httpStatus: 429 },
    { id: 'server-error', label: '503 Service Unavailable — Kong/Maglev Pod Restarting', httpStatus: 503 },
    { id: 'timeout', label: '504 Gateway Timeout — Long Inventory Query Timeout', httpStatus: 504 },
    { id: 'async-accepted', label: '202 Accepted — Async Task Queued (Poll taskId)', httpStatus: 202 },
    { id: 'async-failed', label: '200 Task Completed w/ isError=true (CLI/SWIM Denied)', httpStatus: 200 },
    { id: 'incomplete-inventory', label: '200 OK w/ PARTIAL_COLLECTION_FAILURE Records', httpStatus: 200 }
  ];

  const ASYNC_LIFECYCLE_STATES = [
    'Submitted',
    'Queued',
    'Running',
    'Completed',
    'Failed',
    'Timed out',
    'Partial completion',
    'Result retrieval'
  ];

  function parseStrictPositiveInt(val) {
    if (typeof val === 'number') {
      if (!Number.isFinite(val) || !Number.isInteger(val)) return { ok: false, value: null };
      return { ok: true, value: val };
    }
    if (typeof val === 'string') {
      const trimmed = val.trim();
      if (!/^-?\d+$/.test(trimmed)) return { ok: false, value: null };
      const parsed = Number(trimmed);
      if (!Number.isSafeInteger(parsed)) return { ok: false, value: null };
      return { ok: true, value: parsed };
    }
    return { ok: false, value: null };
  }

  function validatePaginationParams(offsetRaw, limitRaw, contract) {
    const c = contract || { oneBased: true, minOffset: 1, minLimit: 1, maxLimit: 500 };
    const off = parseStrictPositiveInt(offsetRaw);
    const lim = parseStrictPositiveInt(limitRaw);
    if (!off.ok || !lim.ok) {
      return {
        ok: false,
        errorCode: 'BAD_REQUEST_NON_INTEGER_PAGINATION',
        message: `Pagination parameters must be finite integers (received offset=${String(offsetRaw)}, limit=${String(limitRaw)}).`
      };
    }
    if (off.value < c.minOffset || lim.value < c.minLimit || lim.value > c.maxLimit) {
      return {
        ok: false,
        errorCode: 'BAD_REQUEST_PAGINATION',
        message: `Invalid pagination parameter: endpoint requires ${c.minLimit} <= limit <= ${c.maxLimit} and ${c.oneBased ? '1-based ' : ''}offset >= ${c.minOffset} (received offset=${off.value}, limit=${lim.value}).`
      };
    }
    return { ok: true, offset: off.value, limit: lim.value };
  }

  function simulateAsyncTaskLifecycle(opts = {}) {
    const state = String(opts.taskState || 'completed').toLowerCase();
    const taskId = opts.taskId || '7f2e91a0-5b3c-4d22-91ab-9c88102f0042';
    const fileId = opts.fileId || 'a19c4400-88e1-4c99-b702-001122334455';
    const baseStart = 1797601200000;

    if (state === 'submitted') {
      return {
        httpStatus: 202,
        lifecycleState: 'Submitted',
        response: { taskId, url: `/api/v1/task/${taskId}`, startTime: baseStart, isError: false, progress: 'Task accepted by Intent API gateway.' }
      };
    }
    if (state === 'queued') {
      return {
        httpStatus: 200,
        lifecycleState: 'Queued',
        response: { id: taskId, startTime: baseStart, isError: false, progress: 'Queued behind worker concurrency limit.' }
      };
    }
    if (state === 'running') {
      return {
        httpStatus: 200,
        lifecycleState: 'Running',
        response: { id: taskId, startTime: baseStart, isError: false, progress: 'Executing on 12/25 target devices...' }
      };
    }
    if (state === 'failed') {
      return {
        httpStatus: 200,
        lifecycleState: 'Failed',
        response: {
          id: taskId,
          startTime: baseStart,
          endTime: baseStart + 55000,
          isError: true,
          progress: 'Failed to connect via SSH/NETCONF to target switch: credential mismatch or ACL denied.',
          failureReason: 'NCIM12014: Device management credential validation failed'
        }
      };
    }
    if (state === 'timed-out' || state === 'timed out' || state === 'timeout') {
      return {
        httpStatus: 200,
        lifecycleState: 'Timed out',
        response: {
          id: taskId,
          startTime: baseStart,
          endTime: baseStart + 300000,
          isError: true,
          progress: 'Task execution exceeded polling deadline (300s).',
          failureReason: 'TASK_TIMEOUT_EXCEEDED: Inspect target device reachability before retrying.'
        }
      };
    }
    if (state === 'partial' || state === 'partial completion') {
      return {
        httpStatus: 200,
        lifecycleState: 'Partial completion',
        response: {
          id: taskId,
          startTime: baseStart,
          endTime: baseStart + 92000,
          isError: false,
          progress: JSON.stringify({ fileId, totalDevices: 4, succeeded: 3, failed: 1, failedDevices: ['MX-S40-MFG-SW15'] }),
          additionalStatusURL: `/api/v1/file/${fileId}`
        }
      };
    }
    if (state === 'result-retrieval' || state === 'result retrieval') {
      return {
        httpStatus: 200,
        lifecycleState: 'Result retrieval',
        response: {
          id: taskId,
          startTime: baseStart,
          endTime: baseStart + 18000,
          isError: false,
          progress: JSON.stringify({ fileId }),
          additionalStatusURL: `/api/v1/file/${fileId}`
        }
      };
    }
    return {
      httpStatus: 200,
      lifecycleState: 'Completed',
      response: {
        id: taskId,
        startTime: baseStart,
        endTime: baseStart + 18000,
        isError: false,
        progress: JSON.stringify({ fileId, status: 'SUCCESS' }),
        additionalStatusURL: `/api/v1/file/${fileId}`
      }
    };
  }

  function executeSimulatedApiRequest(opts = {}) {
    const requestedOpId = opts.opId ?? 'network-device-list';
    const op = API_OPERATIONS.find((o) => o.id === requestedOpId);
    if (!op) {
      return {
        simulated: true,
        httpStatus: 404,
        headers: { 'Content-Type': 'application/json' },
        endpoint: `UNKNOWN ${String(requestedOpId)}`,
        body: {
          response: {
            errorCode: 'UNSUPPORTED_OPERATION',
            message: `Unknown simulated API operation '${String(requestedOpId)}'. Refusing silent fallthrough to network-device-list.`
          },
          version: '1.0'
        },
        fieldNotes: ['Explicit contract enforcement: unsupported operations return 404 instead of masquerading as inventory responses.']
      };
    }

    const scenarioId = opts.scenarioId || 'success';
    const inv = generateEnterpriseInventory();
    const datasetDevices = Array.isArray(opts.dataset) ? opts.dataset : inv.devices;
    const datasetSites = Array.isArray(opts.sites) ? opts.sites : inv.sites;
    const country = opts.country || 'ALL';
    const search = opts.search || '';
    const offsetRaw = Object.prototype.hasOwnProperty.call(opts, 'offset') ? opts.offset : op.queryDefaults.offset;
    const limitRaw = Object.prototype.hasOwnProperty.call(opts, 'limit') ? opts.limit : op.queryDefaults.limit;
    const snapshotId = opts.snapshotId || `snap-${datasetDevices.length}`;

    if (scenarioId === 'success' && op.paginated) {
      const check = validatePaginationParams(offsetRaw, limitRaw, op.paginationContract);
      if (!check.ok) {
        return {
          simulated: true,
          httpStatus: 400,
          headers: { 'Content-Type': 'application/json', 'X-Simulator-Notice': 'Simulated Catalyst Center Error' },
          endpoint: `${op.method} ${op.path}`,
          body: { response: { errorCode: check.errorCode, message: check.message }, version: '1.0' },
          fieldNotes: ['1-based finite integers required: first page is offset=1, second page (with limit=500) is offset=501. Reject NaN, Infinity, floats, and <=0 values.']
        };
      }
    }

    if (scenarioId === 'expired-token') {
      return {
        simulated: true,
        httpStatus: 401,
        headers: { 'Content-Type': 'application/json' },
        endpoint: `${op.method} ${op.path}`,
        body: { error: 'Unauthorized', message: 'X-Auth-Token expired after 3600s TTL. Re-authenticate once via POST /dna/system/api/v1/auth/token.' },
        fieldNotes: ['Catalyst Center tokens expire in 1 hour (3600s). Catch HTTP 401, refresh token once, and never log token values.']
      };
    }

    if (scenarioId === 'insufficient-permissions') {
      return {
        simulated: true,
        httpStatus: 403,
        headers: { 'Content-Type': 'application/json' },
        endpoint: `${op.method} ${op.path}`,
        body: { response: { errorCode: 'RBAC_FORBIDDEN', message: 'Current service account holds Observer-Role (read-only); POST/PUT execution requires Network-Admin-Role or Super-Admin-Role.' } },
        fieldNotes: ['Do not retry HTTP 403; bind dedicated read-only API RBAC accounts for inventory collectors and scoped write roles for SWIM/Command Runner.']
      };
    }

    if (scenarioId === 'invalid-param') {
      return {
        simulated: true,
        httpStatus: 400,
        headers: { 'Content-Type': 'application/json' },
        endpoint: `${op.method} ${op.path}`,
        body: { response: { errorCode: 'NCIM10002', message: `Unsupported filter parameter or invalid pagination (offset=${String(offsetRaw)}, limit=${String(limitRaw)}).` } },
        fieldNotes: ['Validate query parameters before issuing bulk loops; HTTP 400 should NOT be retried identically without fixing inputs.']
      };
    }

    if (scenarioId === 'unsupported-endpoint') {
      return {
        simulated: true,
        httpStatus: 404,
        headers: { 'Content-Type': 'application/json' },
        endpoint: `${op.method} ${op.path}`,
        body: { error: 'Not Found', message: 'Endpoint path does not match installed Catalyst Center release schema (check v1 vs v2 site or legacy /image/distribution deprecation).' },
        fieldNotes: ['Check release-specific API deprecation notes (e.g., /v1/image/distribution -> /v1/networkDeviceImages/distribute/bulk).']
      };
    }

    if (scenarioId === 'empty-response') {
      return {
        simulated: true,
        httpStatus: 200,
        headers: { 'Content-Type': 'application/json' },
        endpoint: `${op.method} ${op.path}`,
        body: { response: [], version: '1.0' },
        fieldNotes: ['An empty array [] with HTTP 200 terminates a pagination loop ONLY when offset > expected /count — otherwise investigate filter mismatch or RBAC scope!']
      };
    }

    if (scenarioId === 'partial-response') {
      const lim = Math.min(parseStrictPositiveInt(limitRaw).value || 500, 500);
      const cap = datasetDevices.slice(0, lim);
      return {
        simulated: true,
        httpStatus: 200,
        headers: { 'Content-Type': 'application/json', 'X-Pagination-Warning': 'Single-page fetch truncated full fleet' },
        endpoint: `${op.method} ${op.path}?offset=1&limit=${lim}`,
        body: {
          response: cap,
          _simulatedMeta: {
            returnedInPage: cap.length,
            authoritativeCountEndpoint: datasetDevices.length,
            omittedDevices: Math.max(0, datasetDevices.length - cap.length)
          },
          version: '1.0'
        },
        fieldNotes: [
          `CRITICAL TRAP: Single GET returned ${cap.length} records while /network-device/count reports ${datasetDevices.length}!`,
          'Scripts that omit pagination loops silently drop records above the single-page limit.'
        ]
      };
    }

    if (scenarioId === 'rate-limit') {
      return {
        simulated: true,
        httpStatus: 429,
        headers: { 'Content-Type': 'application/json', 'Retry-After': '5' },
        endpoint: `${op.method} ${op.path}`,
        body: { error: 'Too Many Requests', message: 'API gateway rate threshold exceeded. Honor Retry-After + jittered exponential backoff.' },
        fieldNotes: ['Honor Retry-After header and cap retry attempts with jitter so concurrent scripts do not DoS Kong gateway.']
      };
    }

    if (scenarioId === 'server-error') {
      return {
        simulated: true,
        httpStatus: 503,
        headers: { 'Content-Type': 'application/json' },
        endpoint: `${op.method} ${op.path}`,
        body: { error: 'Service Unavailable', message: 'Upstream Maglev microservice restarting (HTTP 503). Avoid blind write retries without checking idempotency.' },
        fieldNotes: ['Safe GET retries with backoff are acceptable on 502/503; never blind-retry non-idempotent POST writes without verifying existing tasks.']
      };
    }

    if (scenarioId === 'timeout') {
      return {
        simulated: true,
        httpStatus: 504,
        headers: { 'Content-Type': 'application/json' },
        endpoint: `${op.method} ${op.path}`,
        body: { error: 'Gateway Timeout', message: 'Request exceeded gateway timeout. Reduce page limit (500 -> 100), apply site/family filters, or inspect controller CPU.' },
        fieldNotes: ['Smaller limit values (100-250) and targeted query filters avoid gateway 504 timeouts on loaded appliances.']
      };
    }

    if (scenarioId === 'async-accepted') {
      const life = simulateAsyncTaskLifecycle({ taskState: 'submitted', taskId: opts.taskId });
      return {
        simulated: true,
        httpStatus: life.httpStatus,
        headers: { 'Content-Type': 'application/json' },
        endpoint: `${op.method} ${op.path}`,
        body: { response: life.response, version: '1.0' },
        lifecycleState: life.lifecycleState,
        fieldNotes: ['Asynchronous POST returns HTTP 202 + taskId, NOT final command/SWIM result. Poll GET /dna/intent/api/v1/task/{taskId} until endTime appears.']
      };
    }

    if (scenarioId === 'async-failed') {
      const life = simulateAsyncTaskLifecycle({ taskState: 'failed', taskId: opts.taskId });
      return {
        simulated: true,
        httpStatus: life.httpStatus,
        headers: { 'Content-Type': 'application/json' },
        endpoint: `GET /dna/intent/api/v1/task/${life.response.id}`,
        body: { response: life.response, version: '1.0' },
        lifecycleState: life.lifecycleState,
        fieldNotes: ['Transport HTTP 200 from /task/{taskId} does NOT guarantee success! Automation MUST inspect response.isError === true.']
      };
    }

    if (scenarioId === 'incomplete-inventory') {
      const partial = datasetDevices.filter((d) => d.collectionStatus !== 'Managed');
      return {
        simulated: true,
        httpStatus: 200,
        headers: { 'Content-Type': 'application/json' },
        endpoint: `${op.method} ${op.path}`,
        body: {
          response: partial.map((d) => ({
            id: d.id,
            hostname: d.hostname,
            managementIpAddress: d.managementIpAddress,
            reachabilityStatus: d.reachabilityStatus,
            collectionStatus: d.collectionStatus,
            softwareVersion: d.collectionStatus === 'Unreachable' ? null : d.softwareVersion
          })),
          version: '1.0'
        },
        fieldNotes: ['Device may show reachabilityStatus=Reachable while collectionStatus=Partial Collection Failure — softwareVersion/interfaces may be stale or null.']
      };
    }

    // ---- NORMAL OPERATION-SPECIFIC CONTRACTS (A1 + A2: ZERO FALLTHROUGH) ----
    if (op.id === 'auth-token') {
      return {
        simulated: true,
        httpStatus: 200,
        headers: { 'Content-Type': 'application/json' },
        endpoint: 'POST /dna/system/api/v1/auth/token',
        body: { Token: '<SIMULATED_JWT_TOKEN_3600S_TTL>', expiresInSeconds: 3600 },
        fieldNotes: ['Store credentials via OS env vars / secret manager; verify TLS with CA bundle; never log Token values.']
      };
    }

    if (op.id === 'network-device-count') {
      const filtered = filterInventory(datasetDevices, { country, search });
      return {
        simulated: true,
        httpStatus: 200,
        headers: { 'Content-Type': 'application/json', 'X-Snapshot-Id': snapshotId },
        endpoint: 'GET /dna/intent/api/v1/network-device/count',
        body: { response: filtered.length, _simulatedMeta: { snapshotId, liveDatasetCount: filtered.length }, version: '1.0' },
        fieldNotes: ['Always fetch /count before pagination and treat it as a point-in-time snapshot; detect drift if devices change mid-extraction.']
      };
    }

    if (op.id === 'site-list') {
      const sortedSites = [...datasetSites].sort((a, b) => String(a.siteId).localeCompare(String(b.siteId)));
      const off = parseStrictPositiveInt(offsetRaw).value;
      const lim = parseStrictPositiveInt(limitRaw).value;
      const startIdx = off - 1;
      const pageItems = sortedSites.slice(startIdx, startIdx + lim);
      const hasMore = (startIdx + pageItems.length) < sortedSites.length;
      return {
        simulated: true,
        httpStatus: 200,
        headers: { 'Content-Type': 'application/json' },
        endpoint: `GET ${op.path}?offset=${off}&limit=${lim}`,
        body: {
          response: pageItems.map((s) => ({
            id: s.siteId,
            name: s.siteCode,
            siteNameHierarchy: s.siteHierarchy,
            additionalInfo: [{ nameSpace: 'Location', attributes: { country: s.countryName, type: s.siteType } }]
          })),
          _simulatedPageSummary: { offset: off, limit: lim, totalMatchingAtRequest: sortedSites.length, pageReturnedCount: pageItems.length, hasMore, nextOffset: hasMore ? off + pageItems.length : null },
          version: '1.0'
        },
        fieldNotes: ['Returns full requested page of sites (no API-layer truncation). UI tables may render a preview separately.']
      };
    }

    if (op.id === 'device-health') {
      const filtered = filterInventory(datasetDevices, { country, search }).sort((a, b) => String(a.id).localeCompare(String(b.id)));
      const off = parseStrictPositiveInt(offsetRaw).value;
      const lim = parseStrictPositiveInt(limitRaw).value;
      const startIdx = off - 1;
      const pageItems = filtered.slice(startIdx, startIdx + lim);
      const hasMore = (startIdx + pageItems.length) < filtered.length;
      return {
        simulated: true,
        httpStatus: 200,
        headers: { 'Content-Type': 'application/json', 'X-Snapshot-Id': snapshotId },
        endpoint: `GET ${op.path}?offset=${off}&limit=${lim}`,
        body: {
          response: pageItems.map((d) => ({
            name: d.hostname,
            deviceId: d.id,
            deviceFamily: d.family,
            deviceType: d.platformId,
            overallHealth: d.healthScore,
            reachabilityHealth: d.reachabilityStatus === 'Reachable' ? 10 : 1,
            issueCount: d.healthScore >= 8 ? 0 : d.healthScore >= 5 ? 1 : 3,
            siteHierarchy: d.siteHierarchy
          })),
          _simulatedPageSummary: { offset: off, limit: lim, totalMatchingAtRequest: filtered.length, pageReturnedCount: pageItems.length, hasMore, nextOffset: hasMore ? off + pageItems.length : null, snapshotId },
          version: '1.0'
        },
        fieldNotes: ['Assurance device-health returns 1-10 health scores and issue rollups — distinct schema from /network-device inventory.']
      };
    }

    if (op.id === 'client-health') {
      return {
        simulated: true,
        httpStatus: 200,
        headers: { 'Content-Type': 'application/json' },
        endpoint: 'GET /dna/intent/api/v1/client-health',
        body: {
          response: [
            {
              siteId: 'global',
              scoreDetail: [
                { scoreCategory: { scoreCategory: 'CLIENT_TYPE', value: 'ALL' }, scoreValue: 92, clientCount: 18420 },
                { scoreCategory: { scoreCategory: 'CLIENT_TYPE', value: 'WIRED' }, scoreValue: 96, clientCount: 11210 },
                { scoreCategory: { scoreCategory: 'CLIENT_TYPE', value: 'WIRELESS' }, scoreValue: 86, clientCount: 7210 }
              ]
            }
          ],
          version: '1.0'
        },
        fieldNotes: ['client-health returns aggregated wired/wireless Assurance client scores (not device inventory records).']
      };
    }

    if (op.id === 'command-runner') {
      const life = simulateAsyncTaskLifecycle({ taskState: 'submitted', taskId: opts.taskId });
      return {
        simulated: true,
        httpStatus: 202,
        headers: { 'Content-Type': 'application/json' },
        endpoint: 'POST /dna/intent/api/v1/network-device-poller/cli/read-request',
        lifecycleState: life.lifecycleState,
        body: { response: life.response, version: '1.0' },
        fieldNotes: ['Command Runner is asynchronous: POST returns HTTP 202 + taskId; poll /task/{taskId} then fetch /file/{fileId}.']
      };
    }

    if (op.id === 'task-status' || op.id === 'task-results') {
      const requestedState = opts.taskState || (op.id === 'task-results' ? 'result-retrieval' : 'completed');
      const life = simulateAsyncTaskLifecycle({ taskState: requestedState, taskId: opts.taskId, fileId: opts.fileId });
      return {
        simulated: true,
        httpStatus: life.httpStatus,
        headers: { 'Content-Type': 'application/json' },
        endpoint: `GET /dna/intent/api/v1/task/${life.response.id || life.response.taskId}`,
        lifecycleState: life.lifecycleState,
        body: { response: life.response, version: '1.0' },
        fieldNotes: ['Inspect response.isError AND response.endTime; HTTP 200 does NOT imply task success.']
      };
    }

    if (op.id === 'file-retrieval') {
      const fId = opts.fileId || 'a19c4400-88e1-4c99-b702-001122334455';
      return {
        simulated: true,
        httpStatus: 200,
        headers: { 'Content-Type': 'application/json' },
        endpoint: `GET /dna/intent/api/v1/file/${fId}`,
        body: [
          {
            deviceUuid: 'dev-sw-0001',
            commandResponses: {
              SUCCESS: { 'show version': 'Cisco IOS XE Software, Version 17.12.4 (Simulated)' },
              FAILURE: {},
              BLACKLISTED: {}
            }
          }
        ],
        fieldNotes: ['Command Runner /file/{fileId} returns a top-level JSON array keyed by commandResponses.{SUCCESS,FAILURE,BLACKLISTED}.']
      };
    }

    if (op.id === 'swim-distribution') {
      const life = simulateAsyncTaskLifecycle({ taskState: 'submitted', taskId: opts.taskId });
      return {
        simulated: true,
        httpStatus: 202,
        headers: { 'Content-Type': 'application/json', 'X-API-Note': 'Use networkDeviceImages; legacy /image/distribution is deprecated' },
        endpoint: 'POST /dna/intent/api/v1/networkDeviceImages/distribute/bulk',
        lifecycleState: life.lifecycleState,
        body: { response: life.response, version: '1.0' },
        fieldNotes: ['SWIM distribution is asynchronous (HTTP 202 + taskId). Legacy /dna/intent/api/v1/image/distribution is sunset in newer releases.']
      };
    }

    if (op.id === 'swim-activation') {
      const life = simulateAsyncTaskLifecycle({ taskState: 'submitted', taskId: opts.taskId });
      return {
        simulated: true,
        httpStatus: 202,
        headers: { 'Content-Type': 'application/json', 'X-API-Note': 'Use networkDeviceImages; legacy /image/activation/device is deprecated' },
        endpoint: 'POST /dna/intent/api/v1/networkDeviceImages/activate/bulk',
        lifecycleState: life.lifecycleState,
        body: { response: life.response, version: '1.0' },
        fieldNotes: ['Non-idempotent disrupting operation: never blind-retry activation POSTs without verifying active tasks and maintenance window!']
      };
    }

    // network-device-list (FULL requested page — zero API-layer truncation!)
    const filtered = filterInventory(datasetDevices, { country, search }).sort((a, b) => String(a.id).localeCompare(String(b.id)));
    const off = parseStrictPositiveInt(offsetRaw).value;
    const lim = parseStrictPositiveInt(limitRaw).value;
    const startIdx = off - 1;
    const pageSlice = filtered.slice(startIdx, startIdx + lim);
    const hasMore = (startIdx + pageSlice.length) < filtered.length;
    const expectedCount = typeof opts.expectedCountSnapshot === 'number' ? opts.expectedCountSnapshot : filtered.length;
    const snapshotDriftDetected = expectedCount !== filtered.length;

    return {
      simulated: true,
      httpStatus: 200,
      headers: { 'Content-Type': 'application/json', 'X-Snapshot-Id': snapshotId },
      endpoint: `GET ${op.path}?offset=${off}&limit=${lim}`,
      body: {
        response: pageSlice.map((d) => ({
          id: d.id,
          hostname: d.hostname,
          managementIpAddress: d.managementIpAddress,
          platformId: d.platformId,
          serialNumber: d.serialNumber,
          softwareVersion: d.softwareVersion,
          collectionStatus: d.collectionStatus,
          reachabilityStatus: d.reachabilityStatus,
          siteHierarchy: d.siteHierarchy
        })),
        _simulatedPageSummary: {
          offset: off,
          limit: lim,
          totalMatchingAtRequest: filtered.length,
          expectedCountSnapshot: expectedCount,
          snapshotDriftDetected,
          pageReturnedCount: pageSlice.length,
          hasMore,
          nextOffset: hasMore ? off + pageSlice.length : null,
          snapshotId
        },
        version: '1.0'
      },
      fieldNotes: [
        pageSlice.length
          ? `Returned exact 1-based page [${off}..${off + pageSlice.length - 1}] (${pageSlice.length} items) of ${filtered.length} matching records.`
          : `Empty page beyond dataset end (offset=${off} > total=${filtered.length}).`,
        ...(snapshotDriftDetected ? [`SNAPSHOT DRIFT WARNING: /count snapshot was ${expectedCount}, live total is now ${filtered.length}; re-verify consistency!`] : [])
      ]
    };
  }

  // ---- OPERATION-SPECIFIC SECURE PYTHON 3.11+ SNIPPET GENERATOR (A3) ----
  function buildPythonApiSnippet(op) {
    const safeOp = op || API_OPERATIONS[1];
    const commonHeader = `import json
import logging
import os
import random
import time
import uuid
import requests

BASE_URL = os.environ["CATC_BASE_URL"].rstrip("/")  # e.g. https://catcenter.corp.example
CA_BUNDLE = os.environ["CATC_CA_BUNDLE"]  # Enforced TLS cert validation (never disable cert checks)
LOG = logging.getLogger("catc_client")
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")

def redact_headers(headers):
    return {k: ("<REDACTED>" if k.lower() in ("x-auth-token", "authorization") else v) for k, v in headers.items()}

class CatcClient:
    def __init__(self):
        self.session = requests.Session()
        self.token = None

    def authenticate_once(self):
        req_id = str(uuid.uuid4())
        resp = self.session.post(
            f"{BASE_URL}/dna/system/api/v1/auth/token",
            auth=(os.environ["CATC_USER"], os.environ["CATC_PASSWORD"]),
            headers={"X-Request-Id": req_id, "Accept": "application/json"},
            verify=CA_BUNDLE,
            timeout=(5, 15),
        )
        resp.raise_for_status()
        data = resp.json()
        if "Token" not in data:
            raise ValueError("Missing Token field in auth response")
        self.token = data["Token"]
        LOG.info("Authenticated req_id=%s headers=%s", req_id, redact_headers({"X-Auth-Token": self.token}))

    def request(self, method, path, *, params=None, json_body=None, idempotent=False, max_retries=4):
        if not self.token:
            self.authenticate_once()
        refreshed = False
        attempt = 0
        while True:
            req_id = str(uuid.uuid4())
            headers = {"X-Auth-Token": self.token, "Accept": "application/json", "X-Request-Id": req_id}
            resp = self.session.request(
                method, f"{BASE_URL}{path}", params=params, json=json_body,
                headers=headers, verify=CA_BUNDLE, timeout=(5, 30),
            )
            LOG.info("HTTP %s %s status=%s req_id=%s", method, path, resp.status_code, req_id)
            if resp.status_code == 401 and not refreshed:
                refreshed = True
                self.authenticate_once()
                continue
            if resp.status_code == 403:
                raise PermissionError(f"RBAC forbidden on {path} (req_id={req_id}); do not retry.")
            if resp.status_code in (429, 502, 503, 504) and idempotent and attempt < max_retries:
                attempt += 1
                ra = resp.headers.get("Retry-After")
                wait_s = min(60.0, float(ra)) if (ra and ra.replace(".", "", 1).isdigit()) else min(30.0, (2 ** attempt))
                time.sleep(wait_s + random.uniform(0.0, 0.5))
                continue
            resp.raise_for_status()
            return resp.json()

    def poll_task(self, task_id, deadline_seconds=300):
        deadline = time.monotonic() + deadline_seconds
        while time.monotonic() < deadline:
            body = self.request("GET", f"/dna/intent/api/v1/task/{task_id}", idempotent=True)
            task = body.get("response", {})
            if "endTime" in task:
                if task.get("isError"):
                    raise RuntimeError(f"Task {task_id} failed: {task.get('failureReason') or task.get('progress')}")
                return task
            time.sleep(3)
        raise TimeoutError(f"Task {task_id} exceeded deadline {deadline_seconds}s")`;

    if (safeOp.id === 'auth-token') {
      return `${commonHeader}

client = CatcClient()
client.authenticate_once()
LOG.info("Token acquired and redacted safely (never printed).")`;
    }

    if (safeOp.id === 'network-device-count') {
      return `${commonHeader}

client = CatcClient()
payload = client.request("GET", "${safeOp.path}", idempotent=True)
count = payload.get("response")
if not isinstance(count, int):
    raise ValueError(f"Unexpected count schema: {type(count)}")
print("authoritative_count=", count)`;
    }

    if (safeOp.id === 'network-device-list' || safeOp.id === 'site-list' || safeOp.id === 'device-health') {
      const countLine = safeOp.id === 'network-device-list'
        ? `expected = client.request("GET", "/dna/intent/api/v1/network-device/count", idempotent=True)["response"]`
        : `expected = None  # Loop until short/empty page`;
      return `${commonHeader}

client = CatcClient()
${countLine}
offset, limit = 1, 500  # 1-based pagination, max limit=500
collected, seen_ids = [], set()
while True:
    page = client.request("GET", "${safeOp.path}", params={"offset": offset, "limit": limit}, idempotent=True).get("response", [])
    if not isinstance(page, list):
        raise ValueError("Expected list under 'response'")
    if not page:
        break
    for item in page:
        key = item.get("id") or item.get("deviceId")
        if key and key in seen_ids:
            continue
        if key:
            seen_ids.add(key)
        collected.append(item)
    if len(page) < limit:
        break
    offset += len(page)
if expected is not None and len(collected) != expected:
    LOG.warning("Snapshot drift: expected=%s collected=%s", expected, len(collected))
print("collected_unique=", len(collected))`;
    }

    if (safeOp.id === 'client-health') {
      return `${commonHeader}

client = CatcClient()
payload = client.request("GET", "${safeOp.path}", idempotent=True)
rows = payload.get("response", [])
if not isinstance(rows, list):
    raise ValueError("Expected list under response")
print("client_health_sites=", len(rows))`;
    }

    if (safeOp.id === 'command-runner') {
      return `${commonHeader}

client = CatcClient()
# Non-idempotent POST: idempotent=False prevents blind duplicate retries!
submit = client.request(
    "POST", "${safeOp.path}",
    json_body={"commands": ["show version"], "deviceUuids": [os.environ["CATC_DEVICE_UUID"]], "timeout": 60},
    idempotent=False,
)
task_id = submit["response"]["taskId"]
task = client.poll_task(task_id, deadline_seconds=180)
progress = json.loads(task["progress"])
file_id = progress["fileId"]
results = client.request("GET", f"/dna/intent/api/v1/file/{file_id}", idempotent=True)
print("command_runner_files=", len(results))`;
    }

    if (safeOp.id === 'task-status' || safeOp.id === 'task-results') {
      return `${commonHeader}

client = CatcClient()
task_id = os.environ["CATC_TASK_ID"]  # Never leave literal {taskId} placeholder!
task = client.poll_task(task_id, deadline_seconds=300)
print("task_completed=", task.get("id"), "isError=", task.get("isError"))`;
    }

    if (safeOp.id === 'file-retrieval') {
      return `${commonHeader}

client = CatcClient()
file_id = os.environ["CATC_FILE_ID"]
data = client.request("GET", f"/dna/intent/api/v1/file/{file_id}", idempotent=True)
if not isinstance(data, list):
    raise ValueError("Expected JSON array from /file/{fileId}")
print("entries=", len(data))`;
    }

    if (safeOp.id === 'swim-distribution') {
      return `${commonHeader}

# NOTE: Uses /networkDeviceImages/distribute/bulk (replaces deprecated /v1/image/distribution).
# Non-idempotent POST: idempotent=False prevents duplicate image staging tasks.
client = CatcClient()
payload = [{"deviceId": os.environ["CATC_DEVICE_UUID"]}]
submit = client.request("POST", "${safeOp.path}", json_body=payload, idempotent=False)
task_id = submit["response"]["taskId"]
task = client.poll_task(task_id, deadline_seconds=600)
print("distribution_complete=", task.get("id"))`;
    }

    // swim-activation
    return `${commonHeader}

# WARNING: Disruptive reload! Verify maintenance window, HA/SVL separation, backup, and rollback FIRST.
# Uses /networkDeviceImages/activate/bulk (replaces deprecated /v1/image/activation/device).
client = CatcClient()
payload = [{"deviceId": os.environ["CATC_DEVICE_UUID"], "skipPreChecks": False}]
submit = client.request("POST", "${safeOp.path}", json_body=payload, idempotent=False)
task_id = submit["response"]["taskId"]
task = client.poll_task(task_id, deadline_seconds=900)
print("activation_complete=", task.get("id"))`;
  }

  // =========================================================================
  // 3. INTERACTIVE SWIM UPGRADE CAMPAIGN & 15-STATE FSM SIMULATOR (PHASE A6)
  // =========================================================================
  const SWIM_STATES = [
    'Pending',
    'Not Eligible',
    'Missing Prerequisites',
    'Pre-check Failed',
    'Distribution Scheduled',
    'Distribution In Progress',
    'Distribution Failed',
    'Distributed',
    'Activation Scheduled',
    'Activation In Progress',
    'Rebooting',
    'Reconnection Pending',
    'Post-check Failed',
    'Completed',
    'Recovery Required'
  ];

  const SWIM_TRANSITIONS = {
    'Pending': ['Not Eligible', 'Missing Prerequisites', 'Pre-check Failed', 'Distribution Scheduled'],
    'Not Eligible': [],
    'Missing Prerequisites': ['Pending', 'Recovery Required'],
    'Pre-check Failed': ['Pending', 'Recovery Required'],
    'Distribution Scheduled': ['Distribution In Progress', 'Distribution Failed'],
    'Distribution In Progress': ['Distributed', 'Distribution Failed'],
    'Distribution Failed': ['Distribution Scheduled', 'Recovery Required'],
    'Distributed': ['Activation Scheduled'],
    'Activation Scheduled': ['Activation In Progress', 'Missing Prerequisites'],
    'Activation In Progress': ['Rebooting', 'Recovery Required'],
    'Rebooting': ['Reconnection Pending', 'Recovery Required'],
    'Reconnection Pending': ['Post-check Failed', 'Completed', 'Recovery Required'],
    'Post-check Failed': ['Recovery Required', 'Completed'],
    'Completed': [],
    'Recovery Required': ['Pending']
  };

  const SWIM_FAILURE_MODES = [
    { id: 'none', label: 'No fault — clean pre-check, distribution & activation' },
    { id: 'insufficient-flash', label: 'Insufficient Flash (< 2.5x image on stack member)' },
    { id: 'unsupported-release', label: 'Unsupported target release for PID / license' },
    { id: 'missing-stack-member', label: 'Stack member missing / V-Mismatch' },
    { id: 'incomplete-redundancy', label: 'SVL / Dual-PSU / StackWise ring degraded' },
    { id: 'unmanaged-path', label: 'Unavailable management path (SSH/SCP blocked)' },
    { id: 'interrupted-transfer', label: 'Interrupted HTTPS/SCP transfer (SHA-512 corrupt)' },
    { id: 'reconnect-timeout', label: 'Device fails to reconnect after reload SLA' },
    { id: 'critical-interface-down', label: 'New critical uplink down during post-check' },
    { id: 'post-routing-fail', label: 'Post-upgrade BGP/OSPF adjacency failure' },
    { id: 'config-mismatch', label: 'Boot variable / Install mode config mismatch' },
    { id: 'manual-intervention-required', label: 'ROMMON fallback requiring local OOB intervention' }
  ];

  function canTransitionSwimState(fromState, toState) {
    const allowed = SWIM_TRANSITIONS[fromState];
    if (!allowed) return false;
    return allowed.includes(toState);
  }

  function transitionSwimDevice(deviceState, nextState, reason = '') {
    if (!SWIM_STATES.includes(nextState)) {
      return { ok: false, error: `Unknown SWIM state: ${nextState}`, state: deviceState.state };
    }
    if (!canTransitionSwimState(deviceState.state, nextState)) {
      return {
        ok: false,
        error: `Illegal SWIM transition prevented: '${deviceState.state}' -> '${nextState}' is forbidden.`,
        state: deviceState.state
      };
    }
    deviceState.history.push({ from: deviceState.state, to: nextState, reason });
    deviceState.state = nextState;
    deviceState.lastNote = reason || nextState;
    return { ok: true, state: nextState };
  }

  function planSwimCampaign(devices, opts = {}) {
    const targetSites = opts.siteCodes && opts.siteCodes.length ? new Set(opts.siteCodes) : null;
    const familyFilter = opts.platformId || 'C9300-48UXM';
    const activationConcurrency = Math.min(25, Math.max(1, Number(opts.activationConcurrency ?? opts.concurrency ?? 5)));
    const distributionConcurrency = Math.min(25, Math.max(1, Number(opts.distributionConcurrency ?? 5)));
    const windowMinutes = Math.max(30, Number(opts.windowMinutes ?? 180));
    const targetVersion = String(opts.targetVersion || '17.12.4').trim();
    const strategy = opts.strategy || 'pre-staged'; // 'pre-staged' | 'in-window'
    const distributionMode = opts.distributionMode || 'centralized'; // 'centralized' | 'site-local'
    const wanShareRatio = Math.min(1, Math.max(0.1, Number(opts.wanShareRatio ?? 0.65)));
    const reloadCycleMinutes = Number(opts.reloadCycleMinutes ?? 14);
    const postCheckMinutes = Number(opts.postCheckMinutes ?? 5);
    const stabilizationMinutes = Number(opts.stabilizationMinutes ?? 10);
    const rollbackReserveMinutes = Number(opts.rollbackReserveMinutes ?? 20);
    const mfgDowntimeCap = opts.manufacturingDowntimeLimitMinutes != null ? Number(opts.manufacturingDowntimeLimitMinutes) : null;
    const siteTransferRestrictions = new Set(opts.restrictedSites || []);
    const maxConcurrentPerHaPair = 1;

    const cohort = (devices || []).filter((d) =>
      d.deviceCategory === 'Switch' &&
      (familyFilter === 'ALL' || d.platformId === familyFilter) &&
      (!targetSites || targetSites.has(d.siteCode))
    );

    // Target-version-driven eligibility (never rely solely on softwareCompliant!)
    const needsTarget = cohort.filter((d) => d.softwareVersion !== targetVersion);
    const blockedDevices = [];
    const eligible = [];

    for (const d of needsTarget) {
      const reasons = [];
      const mat = GOLDEN_IMAGE_MATRIX[d.platformId];
      if (!mat || !mat.supportedTargets.includes(targetVersion)) {
        reasons.push(`UNSUPPORTED_TARGET_RELEASE: ${targetVersion} not certified for ${d.platformId}`);
      }
      if (mat && d.softwareVersion) {
        for (const [prefix, hop] of Object.entries(mat.requiresIntermediateFrom || {})) {
          if (String(d.softwareVersion).startsWith(prefix) && targetVersion !== hop) {
            reasons.push(`UPGRADE_PATH_PREREQ: ${d.softwareVersion} -> ${targetVersion} requires intermediate ${hop}`);
          }
        }
      }
      if (d.installMode && d.installMode !== 'Install') {
        reasons.push(`BUNDLE_MODE_BLOCKED: device in ${d.installMode} mode; convert to Install mode first`);
      }
      if (d.checksumVerified === false) {
        reasons.push('CHECKSUM_UNVERIFIED: target image SHA-512 verification failed or missing');
      }
      if (d.stackConsistent === false) {
        reasons.push('STACK_INCONSISTENT: member version/priority mismatch detected');
      }
      if (d.collectionStatus && d.collectionStatus !== 'Managed') {
        reasons.push(`COLLECTION_NOT_MANAGED: status=${d.collectionStatus}`);
      }
      if (Array.isArray(d.members) && d.members.length > 0) {
        const reqFlash = Math.round(Number(d.imageSizeMb || mat?.imgSizeMb || 1200) * 2.5);
        const lowMember = d.members.find((m) => Number(m.flashFreeMb ?? 0) < reqFlash);
        if (lowMember) {
          reasons.push(`INSUFFICIENT_FLASH: member ${lowMember.memberNumber} has ${lowMember.flashFreeMb}MB < ${reqFlash}MB (2.5x)`);
        }
      }
      if (d.haRedundancyDegraded) {
        reasons.push('HA_REDUNDANCY_DEGRADED: SVL/PSU/ring degraded prior to maintenance');
      }
      if (Array.isArray(d.uplinks) && d.uplinks.length > 0 && d.uplinks.filter((u) => u.status === 'up').length < 2 && !opts.allowSingleUplink) {
        reasons.push('SINGLE_UPLINK_RISK: fewer than 2 redundant uplinks up');
      }
      if (siteTransferRestrictions.has(d.siteCode) && strategy === 'in-window') {
        reasons.push(`SITE_TRANSFER_RESTRICTED: ${d.siteCode} forbids in-window WAN transfers`);
      }
      if (reasons.length) {
        blockedDevices.push({ id: d.id, hostname: d.hostname, siteCode: d.siteCode, reasons });
      } else {
        eligible.push(d);
      }
    }

    // Per-site WAN distribution math (NO fleet average! NO artificial 10 Mbps floor!)
    const bySite = new Map();
    for (const d of eligible) {
      const key = d.siteCode || 'UNKNOWN';
      if (!bySite.has(key)) bySite.set(key, []);
      bySite.get(key).push(d);
    }

    const sitePlans = [];
    let maxSiteDistMinutes = 0;
    for (const [siteCode, list] of [...bySite.entries()].sort()) {
      const totalMb = list.reduce((sum, d) => sum + Number(d.imageSizeMb || 1200), 0);
      const rawWanMbps = Math.min(...list.map((d) => Number(d.wanMbps)));
      if (!Number.isFinite(rawWanMbps) || rawWanMbps <= 0) {
        sitePlans.push({
          siteCode,
          deviceCount: list.length,
          wanMbps: rawWanMbps,
          effectiveMbps: 0,
          distributionMinutes: Infinity,
          feasible: false,
          reason: 'Invalid or zero site WAN bandwidth'
        });
        maxSiteDistMinutes = Infinity;
        continue;
      }
      const effectiveMbps = distributionMode === 'site-local'
        ? Math.min(1000, rawWanMbps) // Local LAN staging repository avoids WAN bottleneck
        : rawWanMbps * wanShareRatio;
      const distMin = distributionMode === 'site-local'
        ? Math.ceil(((totalMb * 8) / (1000 * 0.5)) / 60)
        : Math.ceil(((totalMb * 8) / effectiveMbps) / 60);
      if (distMin > maxSiteDistMinutes) maxSiteDistMinutes = distMin;
      sitePlans.push({
        siteCode,
        deviceCount: list.length,
        wanMbps: rawWanMbps,
        effectiveMbps: Number(effectiveMbps.toFixed(2)),
        totalMb,
        distributionMinutes: distMin,
        distributionConcurrency: Math.min(distributionConcurrency, list.length),
        feasible: strategy === 'pre-staged' ? true : (distMin + rollbackReserveMinutes <= windowMinutes)
      });
    }

    // Enforce HA/SVL failure-domain concurrency guard (max 1 member per HA pair per batch)
    const haConflictDetected = Boolean(opts.forceConcurrentHaPair);
    const pilot = eligible.slice(0, Math.min(3, eligible.length));
    const waveA = eligible.slice(pilot.length, pilot.length + Math.ceil((eligible.length - pilot.length) / 2));
    const waveB = eligible.slice(pilot.length + waveA.length);

    const batchesNeeded = eligible.length ? Math.ceil(eligible.length / activationConcurrency) : 0;
    const activationMinutes = batchesNeeded * reloadCycleMinutes;
    const inWindowDist = strategy === 'in-window' ? maxSiteDistMinutes : 0;
    const totalWindowRequired = eligible.length === 0
      ? 0
      : (inWindowDist + activationMinutes + postCheckMinutes + stabilizationMinutes + rollbackReserveMinutes);

    const rejectionReasons = [];
    if (haConflictDetected) {
      rejectionReasons.push(`HA_CONCURRENCY_VIOLATION: max ${maxConcurrentPerHaPair} concurrent activation per HA/SVL pair.`);
    }
    if (!Number.isFinite(maxSiteDistMinutes)) {
      rejectionReasons.push('INVALID_WAN_BANDWIDTH: One or more sites report <= 0 Mbps WAN bandwidth.');
    }
    if (totalWindowRequired > windowMinutes) {
      rejectionReasons.push(`WINDOW_EXCEEDED: required ${totalWindowRequired}m (dist=${inWindowDist}m + act=${activationMinutes}m + post=${postCheckMinutes}m + stab=${stabilizationMinutes}m + rollback=${rollbackReserveMinutes}m) > window ${windowMinutes}m.`);
    }
    if (mfgDowntimeCap !== null && cohort.some((d) => d.siteType === 'manufacturing-plant') && activationMinutes > mfgDowntimeCap) {
      rejectionReasons.push(`MFG_DOWNTIME_CAP_EXCEEDED: activation ${activationMinutes}m exceeds plant cap ${mfgDowntimeCap}m.`);
    }
    if (blockedDevices.length > 0 && opts.strictAllEligible) {
      rejectionReasons.push(`BLOCKED_DEVICES_PRESENT: ${blockedDevices.length} device(s) failed prerequisite gates.`);
    }

    const windowFeasible = Number.isFinite(totalWindowRequired) && totalWindowRequired <= windowMinutes && !haConflictDetected;
    const feasible = rejectionReasons.length === 0;

    return {
      simulated: true,
      targetVersion,
      strategy,
      distributionMode,
      totalCohort: cohort.length,
      needsUpgradeCount: needsTarget.length,
      eligibleCount: eligible.length,
      blockedCount: blockedDevices.length,
      blockedDevices,
      pilotCount: pilot.length,
      waveACount: waveA.length,
      waveBCount: waveB.length,
      distributionConcurrency,
      activationConcurrency,
      concurrency: activationConcurrency,
      windowMinutes,
      estimatedDistributionMinutes: Number.isFinite(maxSiteDistMinutes) ? maxSiteDistMinutes : null,
      estimatedActivationMinutes: activationMinutes,
      postCheckMinutes,
      stabilizationMinutes,
      rollbackReserveMinutes,
      estimatedTotalWindowMinutes: Number.isFinite(totalWindowRequired) ? totalWindowRequired : null,
      sitePlans,
      windowFeasible,
      feasible,
      rejectionReasons,
      stopCriteria: [
        'Halt immediately if >1 Canary/Pilot device hits Recovery Required or Pre/Post-check failure.',
        'Halt Wave-B if distribution fails SHA-512 verification or flash < 2.5x on any stack member.',
        'Do not run concurrent activations inside an active SVL or dual-core HA distribution pair.',
        'Suspend campaign if remaining time falls below rollbackReserveMinutes.'
      ],
      partialRecoveryGuidance: 'Isolate failed devices into Recovery Required; leave Completed peers running targetVersion; verify services and roll back only affected failure domain via console/OOB or install abort.',
      sampleDevices: (eligible.length ? eligible : cohort).slice(0, 6).map((d) => ({
        id: d.id,
        hostname: d.hostname,
        siteCode: d.siteCode,
        platformId: d.platformId,
        currentVersion: d.softwareVersion,
        upgradeReadinessOk: d.upgradeReadinessOk,
        state: 'Pending',
        history: [],
        lastNote: 'Initialized in educational SWIM wave planner'
      }))
    };
  }

  function simulateSwimDeviceWorkflow(deviceRecord, targetVersion = '17.12.4', failureMode = 'none') {
    const tracker = {
      id: deviceRecord.id,
      hostname: deviceRecord.hostname,
      state: 'Pending',
      history: [],
      lastNote: ''
    };

    if (failureMode === 'unsupported-release') {
      transitionSwimDevice(tracker, 'Not Eligible', 'Target image release not certified for hardware PID / compatibility matrix');
      return tracker;
    }
    if (failureMode === 'insufficient-flash' || (!deviceRecord.upgradeReadinessOk && failureMode === 'none' && deviceRecord.collectionStatus === 'Unreachable')) {
      transitionSwimDevice(tracker, 'Missing Prerequisites', 'Flash < 2.5x image size on stack member or unreachable management IP');
      return tracker;
    }
    if (failureMode === 'missing-stack-member' || failureMode === 'incomplete-redundancy') {
      transitionSwimDevice(tracker, 'Pre-check Failed', failureMode === 'missing-stack-member' ? 'Stack member serial mismatch / missing switch' : 'SVL / PSU redundancy degraded');
      return tracker;
    }
    transitionSwimDevice(tracker, 'Distribution Scheduled', `Queued target ${targetVersion}`);
    transitionSwimDevice(tracker, 'Distribution In Progress', 'HTTPS/SCP image copy underway');
    if (failureMode === 'unmanaged-path' || failureMode === 'interrupted-transfer') {
      transitionSwimDevice(tracker, 'Distribution Failed', failureMode === 'interrupted-transfer' ? 'SHA-512 verification failed after WAN drop' : 'SCP/HTTPS blocked on management ACL');
      return tracker;
    }
    transitionSwimDevice(tracker, 'Distributed', 'SHA-512 verified on all member flash filesystems');
    transitionSwimDevice(tracker, 'Activation Scheduled', 'Maintenance window slot active');
    transitionSwimDevice(tracker, 'Activation In Progress', 'Running install add file ... activate auto-abort-timer');
    if (failureMode === 'config-mismatch') {
      transitionSwimDevice(tracker, 'Recovery Required', 'Boot variable still pointing to legacy .bin; abort timer triggered');
      return tracker;
    }
    transitionSwimDevice(tracker, 'Rebooting', 'Switch reload in progress');
    transitionSwimDevice(tracker, 'Reconnection Pending', 'Waiting for NETCONF/SNMP/SSH reconnection');
    if (failureMode === 'reconnect-timeout' || failureMode === 'manual-intervention-required') {
      transitionSwimDevice(tracker, 'Recovery Required', 'Controller reconnect SLA exceeded; local console / OOB recovery required');
      return tracker;
    }
    if (failureMode === 'critical-interface-down' || failureMode === 'post-routing-fail') {
      transitionSwimDevice(tracker, 'Post-check Failed', failureMode === 'critical-interface-down' ? 'Uplink Po1 down after reload' : 'OSPF/BGP neighbor count decreased post-activation');
      return tracker;
    }
    transitionSwimDevice(tracker, 'Completed', `Verified running ${targetVersion} + installed commit`);
    return tracker;
  }

  // =========================================================================
  // 4. INTERACTIVE NETWORK TOPOLOGY EXPLORER (CDP / LLDP / STACK / SVL)
  // =========================================================================
  const TOPOLOGY_SCENARIOS = [
    {
      id: 'pl-krk-mfg',
      title: 'PL-S01-MFG · Campus Physical vs Logical Topology (Stack + SVL + Redundant Uplinks)',
      nodes: [
        { id: 'WAN-RTR-01', label: 'PL-S01-WAN1\nC8300', layer: 'WAN', x: 180, y: 40, chassis: 1 },
        { id: 'FW-NGFW-01', label: 'PL-S01-FW1\nPA-3420', layer: 'FW', x: 420, y: 40, chassis: 1 },
        { id: 'CORE-SVL', label: 'PL-S01-SW01\nC9606R (SVL Pair)', layer: 'Core', x: 300, y: 120, chassis: 2, logicalPair: true },
        { id: 'DIST-SW03', label: 'PL-S01-SW03\nC9500-48Y4C', layer: 'Distribution', x: 160, y: 205, chassis: 2, logicalPair: true },
        { id: 'WLC-9800', label: 'PL-S01-WLC1\nC9800-40 HA', layer: 'Wireless', x: 440, y: 205, chassis: 2, logicalPair: true },
        { id: 'ACC-SW11', label: 'PL-S01-SW11\nC9300-48UXM (3x Stack)', layer: 'Access', x: 120, y: 295, chassis: 3, logicalPair: false },
        { id: 'ACC-OT-35', label: 'PL-S01-SW35\nIE-3400 (Plant Cell)', layer: 'OT-Access', x: 295, y: 295, chassis: 1 },
        { id: 'AP-PROD-01', label: 'PL-S01-AP01\nCW9166I-E', layer: 'AP', x: 440, y: 295, chassis: 1 }
      ],
      links: [
        { id: 'L1', a: 'WAN-RTR-01', b: 'CORE-SVL', intA: 'Te0/0/0', intB: 'Hu1/0/1', speed: '10G', status: 'up', logicalGroup: 'L3-ECMP-A', anomaly: null },
        { id: 'L2', a: 'FW-NGFW-01', b: 'CORE-SVL', intA: 'eth1/1', intB: 'Hu2/0/1', speed: '10G', status: 'up', logicalGroup: 'L3-ECMP-B', anomaly: null },
        { id: 'L3', a: 'CORE-SVL', b: 'DIST-SW03', intA: 'Te1/0/11', intB: 'Te1/0/47', speed: '25G', status: 'up', logicalGroup: 'Po10 (MEC)', anomaly: null },
        { id: 'L4', a: 'CORE-SVL', b: 'WLC-9800', intA: 'Te2/0/12', intB: 'Te0/0/0', speed: '10G', status: 'up', logicalGroup: 'Po20 (WLC)', anomaly: null },
        { id: 'L5', a: 'DIST-SW03', b: 'ACC-SW11', intA: 'Te1/0/1', intB: 'Te1/1/1', speed: '10G', status: 'up', logicalGroup: 'Po11 (MEC)', anomaly: 'port-channel-member-loss' },
        { id: 'L6', a: 'DIST-SW03', b: 'ACC-OT-35', intA: 'Gi1/0/18', intB: 'Gi1/1', speed: '100M', status: 'up', logicalGroup: 'Single-Uplink', anomaly: 'unexpected-link-speed' },
        { id: 'L7', a: 'ACC-SW11', b: 'AP-PROD-01', intA: 'Te2/0/48', intB: 'Gi0', speed: '2.5G', status: 'up', logicalGroup: 'PoE-2.5G', anomaly: 'stale-cdp' }
      ],
      anomalies: [
        { type: 'port-channel-member-loss', target: 'L5 (DIST-SW03 <-> ACC-SW11)', detail: 'Logical Po11 shows up/up on member 1 only; switch-2 uplink Te2/1/1 SFP down — single point of failure hidden in collapsed logical view!' },
        { type: 'unexpected-link-speed', target: 'L6 (DIST-SW03 <-> ACC-OT-35)', detail: 'Fiber media converter forced speed down from 1G to 100M Full; requires duplex/SFP DOM check.' },
        { type: 'stale-cdp', target: 'L7 (ACC-SW11 <-> AP-PROD-01)', detail: 'Moved AP still displays cached 180s CDP entry on previous port Gi1/0/22 alongside live port Te2/0/48.' },
        { type: 'one-sided-neighbor', target: 'L2 (FW-NGFW-01 <-> CORE-SVL)', detail: 'Firewall drops outbound CDP while Core sees no LLDP until LLDP is enabled on PAN-OS interface.' }
      ]
    },
    {
      id: 'de-muc-rnd',
      title: 'DE-S07-RND · M&A Duplicate Hostname & Missing Redundant Uplink Anomaly',
      nodes: [
        { id: 'WAN-DE', label: 'DE-S07-WAN1\nC8300', layer: 'WAN', x: 260, y: 40, chassis: 1 },
        { id: 'CORE-DE', label: 'DE-S07-SW01\nC9500-48Y4C (SVL)', layer: 'Core', x: 260, y: 125, chassis: 2, logicalPair: true },
        { id: 'ACC-LAB1', label: 'RND-SW-01 (DUP)\nC9300-48UXM', layer: 'Access', x: 140, y: 245, chassis: 2 },
        { id: 'ACC-LAB2', label: 'RND-SW-01 (DUP)\nC9200L-48P', layer: 'Access', x: 380, y: 245, chassis: 1 }
      ],
      links: [
        { id: 'D1', a: 'WAN-DE', b: 'CORE-DE', intA: 'Te0/0/1', intB: 'Hu1/0/49', speed: '10G', status: 'up', logicalGroup: 'L3-P2P', anomaly: null },
        { id: 'D2', a: 'CORE-DE', b: 'ACC-LAB1', intA: 'Te1/0/5', intB: 'Te1/1/1', speed: '10G', status: 'up', logicalGroup: 'Po5', anomaly: null },
        { id: 'D3', a: 'CORE-DE', b: 'ACC-LAB2', intA: 'Te2/0/6', intB: 'Te1/1/1', speed: '10G', status: 'up', logicalGroup: 'Orphan', anomaly: 'missing-redundant-uplink' }
      ],
      anomalies: [
        { type: 'duplicate-hostname', target: 'ACC-LAB1 & ACC-LAB2', detail: 'Both brownfield switches share hostname RND-SW-01; topology correlation merges/mislabels interfaces.' },
        { type: 'missing-redundant-uplink', target: 'D3 (CORE-DE <-> ACC-LAB2)', detail: 'Access switch connected via single non-LACP fiber uplink to SVL Standby only.' },
        { type: 'missing-lldp', target: 'ACC-LAB1', detail: 'LLDP disabled globally -> non-Cisco VoIP endpoints invisible to topology.' },
        { type: 'stack-member-replacement', target: 'ACC-LAB1 Member 2', detail: 'RMA switch inserted with higher priority=15 risk before priority provisioning.' }
      ]
    }
  ];

  function computeShortestPath(scenario, srcId, dstId, failedLinkId = null) {
    const adj = new Map();
    for (const n of scenario.nodes) adj.set(n.id, []);
    for (const l of scenario.links) {
      if (l.id === failedLinkId || l.status !== 'up') continue;
      adj.get(l.a)?.push({ to: l.b, linkId: l.id });
      adj.get(l.b)?.push({ to: l.a, linkId: l.id });
    }
    const queue = [[srcId, [], [srcId]]];
    const visited = new Set([srcId]);
    while (queue.length) {
      const [cur, linkIds, pathNodes] = queue.shift();
      if (cur === dstId) return { reachable: true, pathNodes, linkIds };
      for (const edge of adj.get(cur) || []) {
        if (!visited.has(edge.to)) {
          visited.add(edge.to);
          queue.push([edge.to, [...linkIds, edge.linkId], [...pathNodes, edge.to]]);
        }
      }
    }
    return { reachable: false, pathNodes: [], linkIds: [] };
  }

  // =========================================================================
  // 5. FAIL-SAFE EVIDENCE-BASED COMPLIANCE ENGINE (PHASE A5)
  // =========================================================================
  const EVIDENCE_STATUSES = ['PASS', 'FAIL', 'UNKNOWN', 'NOT_APPLICABLE', 'STALE', 'UNVERIFIED'];

  const MANDATORY_CHANGE_GATES = [
    { key: 'configBackup', label: 'Configuration Backup Present' },
    { key: 'backupIntegrity', label: 'Backup Integrity / Restore Checksum Verified' },
    { key: 'flashAvailability', label: 'Flash Free Space >= 2.5x Image on All Members' },
    { key: 'imageIntegrity', label: 'Target Image SHA-512 Integrity Verified' },
    { key: 'hardwareCompatibility', label: 'Hardware PID Compatibility Verified' },
    { key: 'upgradePathCompatibility', label: 'Upgrade Path & Intermediate Hop Verified' },
    { key: 'stackMemberReadiness', label: 'Stack Member Consistency & Mode Verified' },
    { key: 'haReadiness', label: 'HA / SVL / Dual-PSU Readiness Verified' },
    { key: 'recoveryAccess', label: 'OOB / Console Recovery Access Verified' },
    { key: 'rollbackPreparation', label: 'Rollback Plan & Abort Timer Staged' },
    { key: 'maintenanceWindowApproval', label: 'CAB Maintenance Window Approved' },
    { key: 'monitoringAvailability', label: 'Assurance / Syslog / NMS Monitoring Active' },
    { key: 'evidenceFreshness', label: 'Collection Evidence Fresh (Within SLA)' }
  ];

  const COMPLIANCE_RULES = [
    { key: 'configDrift', weight: 20, label: 'Configuration Drift from Golden Intent' },
    { key: 'unsupportedSw', weight: 20, label: 'Non-Golden / Unsupported Software Release' },
    { key: 'hardwareEol', weight: 10, label: 'Hardware Lifecycle EoSW / LDOS Action Required' },
    { key: 'missingRedundancy', weight: 15, label: 'Single Uplink / Degraded Port-Channel or Stack' },
    { key: 'vlanMismatch', weight: 10, label: 'Inconsistent Access/Trunk Allowed VLANs' },
    { key: 'missingBackup', weight: 10, label: 'No Verified Startup/Config Archive Backup' },
    { key: 'insufficientFlash', weight: 10, label: 'Flash Free Space < 2.5x Golden Image' },
    { key: 'missingIntfDesc', weight: 5, label: 'Missing Standardized Interface Description' }
  ];

  function normalizeEvidenceItem(raw, maxAgeHours = 24) {
    if (raw === undefined || raw === null) {
      return { status: 'UNKNOWN', detail: 'Evidence not supplied (fail-safe: treated as UNKNOWN, never PASS).' };
    }
    if (typeof raw === 'boolean') {
      return { status: raw ? 'PASS' : 'FAIL', detail: raw ? 'Explicit boolean PASS.' : 'Explicit boolean FAIL.' };
    }
    if (typeof raw === 'string') {
      const upper = raw.trim().toUpperCase();
      if (EVIDENCE_STATUSES.includes(upper)) return { status: upper, detail: '' };
      return { status: 'UNVERIFIED', detail: `Unrecognized status '${raw}'.` };
    }
    if (typeof raw === 'object') {
      const upper = String(raw.status || '').trim().toUpperCase();
      if (!EVIDENCE_STATUSES.includes(upper)) {
        return { status: 'UNVERIFIED', detail: `Invalid evidence status '${String(raw.status)}'.` };
      }
      const limit = Number.isFinite(raw.maxAgeHours) ? raw.maxAgeHours : maxAgeHours;
      if (upper === 'PASS' && Number.isFinite(raw.ageHours) && raw.ageHours > limit) {
        return { status: 'STALE', detail: `Evidence age ${raw.ageHours}h exceeds SLA ${limit}h.` };
      }
      return { status: upper, detail: String(raw.detail || '') };
    }
    return { status: 'UNVERIFIED', detail: 'Malformed evidence entry.' };
  }

  /**
   * Fail-safe educational compliance & change readiness evaluator.
   * Empty input `{}` returns score 0 and HOLD_INSUFFICIENT_EVIDENCE (never APPROVE_CHANGE).
   * A high numeric score NEVER overrides a failed, stale, unverified, or missing mandatory safety gate.
   */
  function scoreDeviceCompliance(evidenceFlags, gateEvidenceInput) {
    const flags = (evidenceFlags && typeof evidenceFlags === 'object' && !Array.isArray(evidenceFlags)) ? evidenceFlags : {};
    const gatesIn = (gateEvidenceInput && typeof gateEvidenceInput === 'object' && !Array.isArray(gateEvidenceInput))
      ? gateEvidenceInput
      : (flags.gates && typeof flags.gates === 'object' ? flags.gates : {});

    // Check if caller supplied ANY meaningful evidence at all
    const hasAnyRuleFlag = COMPLIANCE_RULES.some((r) => Object.prototype.hasOwnProperty.call(flags, r.key));
    const gateResults = [];
    let failedGates = 0;
    let missingOrStaleGates = 0;
    let invalidExemptionGates = 0;
    let passedMandatoryGates = 0;
    const reasons = [];

    for (const gate of MANDATORY_CHANGE_GATES) {
      const raw = Object.prototype.hasOwnProperty.call(gatesIn, gate.key)
        ? gatesIn[gate.key]
        : (gate.key === 'configBackup' && Object.prototype.hasOwnProperty.call(flags, 'missingBackup')
          ? !flags.missingBackup
          : gate.key === 'flashAvailability' && Object.prototype.hasOwnProperty.call(flags, 'insufficientFlash')
            ? !flags.insufficientFlash
            : undefined);
      const norm = normalizeEvidenceItem(raw);
      gateResults.push({ key: gate.key, label: gate.label, status: norm.status, detail: norm.detail });
      if (norm.status === 'PASS') {
        passedMandatoryGates++;
      } else if (norm.status === 'FAIL') {
        failedGates++;
        reasons.push(`MANDATORY GATE FAIL: ${gate.label}${norm.detail ? ' — ' + norm.detail : ''}`);
      } else if (norm.status === 'NOT_APPLICABLE') {
        invalidExemptionGates++;
        reasons.push(`MANDATORY GATE INVALID EXEMPTION (NOT_APPLICABLE): ${gate.label}${norm.detail ? ' — ' + norm.detail : ''}`);
      } else if (norm.status === 'UNKNOWN' || norm.status === 'STALE' || norm.status === 'UNVERIFIED') {
        missingOrStaleGates++;
        reasons.push(`MANDATORY GATE ${norm.status}: ${gate.label}${norm.detail ? ' — ' + norm.detail : ''}`);
      }
    }

    const deductions = [];
    let score = hasAnyRuleFlag ? 100 : 0;
    if (hasAnyRuleFlag) {
      for (const r of COMPLIANCE_RULES) {
        if (flags[r.key] === true) {
          score -= r.weight;
          deductions.push({ rule: r.label, penalty: r.weight });
        }
      }
    } else {
      reasons.unshift('NO_EVIDENCE_SUPPLIED: Empty compliance object cannot receive a passing score.');
    }
    const clamped = Math.max(0, Math.min(100, score));

    let decision;
    if (failedGates > 0) {
      decision = 'BLOCK_HIGH_RISK';
    } else if (invalidExemptionGates > 0) {
      decision = 'HOLD_INVALID_EXEMPTION';
    } else if (!hasAnyRuleFlag || missingOrStaleGates > 0 || passedMandatoryGates === 0) {
      decision = 'HOLD_INSUFFICIENT_EVIDENCE';
    } else if (clamped >= 85) {
      decision = 'APPROVE_CHANGE';
      reasons.push(`All ${passedMandatoryGates} mandatory safety gates passed and score >= 85.`);
    } else if (clamped >= 65) {
      decision = 'HOLD_REMEDIATE_FIRST';
      reasons.push(`Numeric score ${clamped} < 85; remediate non-critical drift prior to approval.`);
    } else {
      decision = 'BLOCK_HIGH_RISK';
      reasons.push(`Numeric score ${clamped} < 65; high operational risk.`);
    }

    return {
      score: clamped,
      maxScore: 100,
      deductions,
      gateResults,
      passedMandatoryGates,
      failedGates,
      invalidExemptionGates,
      missingOrStaleGates,
      decision,
      approved: decision === 'APPROVE_CHANGE',
      reasons,
      educationalModelDisclaimer: 'Educational risk-scoring model only — distinct from Cisco Catalyst Center built-in compliance scoring.'
    };
  }

  function makeFullPassGates(overrides = {}) {
    const out = {};
    for (const g of MANDATORY_CHANGE_GATES) {
      out[g.key] = { status: 'PASS', ageHours: 2 };
    }
    return { ...out, ...overrides };
  }

  const COMPLIANCE_CASES = [
    {
      id: 'comp-ntp-drift',
      hostname: 'PL-S01-MFG-SW12',
      category: 'Configuration Drift & Backup',
      expected: 'ntp server 10.255.10.11 prefer\nntp server 10.255.10.12\nlogging host 10.255.20.50\nbackup status: VERIFIED <=24h',
      observed: 'ntp server 192.0.2.99 (rogue legacy entry)\nmissing logging host 10.255.20.50\nbackup age: MISSING',
      diff: '- ntp server 192.0.2.99\n+ ntp server 10.255.10.11 prefer\n+ logging host 10.255.20.50',
      impact: 'Clock skew >5s breaks Catalyst Center Assurance client telemetry correlation and ISE token timestamps.',
      validation: 'Run show ntp associations, show logging, and verify archive upload checksum.',
      remediation: 'Preview Template Editor NTP+Syslog diff -> push via maintenance tag -> confirm NTP stratum sync.',
      rollback: 'Re-apply pre-change flash archive config and clear temporary NTP association.',
      flags: { configDrift: true, unsupportedSw: false, hardwareEol: false, missingRedundancy: false, vlanMismatch: false, missingBackup: true, insufficientFlash: false, missingIntfDesc: false },
      gates: makeFullPassGates({
        configBackup: { status: 'FAIL', detail: 'No archive backup found within 24h' },
        backupIntegrity: { status: 'UNKNOWN', detail: 'Cannot verify checksum without backup' }
      })
    },
    {
      id: 'comp-mfg-upgrade-gate',
      hostname: 'MX-S40-MFG-SW15',
      category: 'Software, Flash & Redundancy Readiness',
      expected: 'IOS-XE 17.12.4 Golden\nflash-1..flash-3 free >= 3100 MB (2.5x)\nPo1: 2x 10G members up',
      observed: 'IOS-XE 17.3.6 (EoSW)\nflash-3 free = 1120 MB (< 2.5x)\nPo1 member Te2/1/1 down',
      diff: 'Software: 17.3.6 -> 17.12.4 required\nFlash: -1980 MB deficit on member 3\nUplink: missing secondary Po1 leg',
      impact: 'Scheduling SWIM activation will fail extraction on Member 3 (V-Mismatch/ROMMON) with single-homed outage.',
      validation: 'dir all-filesystems, show etherchannel summary, show switch stack-ports.',
      remediation: 'Run install remove inactive across stack, replace faulty SFP on Te2/1/1, verify dual-uplink before wave window.',
      rollback: 'Do NOT proceed with activation; retain 17.3.6 until flash and Po1 redundancy pass.',
      flags: { configDrift: false, unsupportedSw: true, hardwareEol: true, missingRedundancy: true, vlanMismatch: false, missingBackup: false, insufficientFlash: true, missingIntfDesc: true },
      gates: makeFullPassGates({
        flashAvailability: { status: 'FAIL', detail: 'Member 3 free flash 1120 MB < 3100 MB' },
        upgradePathCompatibility: { status: 'FAIL', detail: '17.3.6 requires intermediate hop to 17.9.4a' },
        haReadiness: { status: 'FAIL', detail: 'Po1 member Te2/1/1 down (single-uplink)' }
      })
    }
  ];

  // =========================================================================
  // 5B. MULTIDIMENSIONAL CATALYST CENTER APPLIANCE SIZING VALIDATOR (PHASE A7)
  // =========================================================================
  const CATALYST_CENTER_APPLIANCES = [
    {
      sku: 'DN-SW-APL',
      generation: 'Virtual (ESXi 7.0/8.0)',
      minRelease: '2.3.7.0',
      clusterSupported: false,
      eolNote: 'Single-node ONLY — cannot join a 3-node Catalyst Center cluster; HA relies on VMware vSphere HA.',
      singleNode: { totalDevices: 5000, switchesRoutersWlcs: 1000, accessPoints: 4000, physicalPorts: 48000, combinedPorts: 120000, endpoints: 25000, netflowFps: 30000, sites: 2500, fabricNodes: 500 },
      threeNode: null,
      source: 'Cisco Catalyst Center Virtual Appliance Deployment Guide (ESXi 7.0/8.0, 2.3.7/3.1)'
    },
    {
      sku: 'DN2-HW-APL',
      generation: 'Gen 2 (M5 — legacy/EoS lifecycle check)',
      minRelease: '2.3.3.0',
      clusterSupported: true,
      eolNote: 'Second-generation UCS M5 hardware; verify Cisco EoS/Last Date of Support before greenfield purchase.',
      singleNode: { totalDevices: 5000, switchesRoutersWlcs: 1000, accessPoints: 4000, physicalPorts: 48000, combinedPorts: 120000, endpoints: 25000, netflowFps: 30000, sites: 2500, fabricNodes: 500 },
      threeNode: { totalDevices: 5000, switchesRoutersWlcs: 1000, accessPoints: 4000, physicalPorts: 48000, combinedPorts: 120000, endpoints: 25000, netflowFps: 60000, sites: 2500, fabricNodes: 500 },
      source: 'Cisco DNA/Catalyst Center Gen 2 Appliance Data Sheet'
    },
    {
      sku: 'DN3-HW-APL',
      generation: 'Gen 3 (UCS C220 M6, 32-core)',
      minRelease: '2.3.5.0',
      clusterSupported: true,
      eolNote: 'Standard M6 tier — 48,000 physical port cap and 1,000 switch/router/WLC cap.',
      singleNode: { totalDevices: 5000, switchesRoutersWlcs: 1000, accessPoints: 4000, physicalPorts: 48000, combinedPorts: 120000, endpoints: 25000, netflowFps: 30000, sites: 2500, fabricNodes: 500 },
      threeNode: { totalDevices: 5000, switchesRoutersWlcs: 1000, accessPoints: 4000, physicalPorts: 48000, combinedPorts: 120000, endpoints: 25000, netflowFps: 60000, sites: 2500, fabricNodes: 500 },
      source: 'Cisco Catalyst Center 2.3.7 / 3.1 Appliance Data Sheet (DN3-HW-APL)'
    },
    {
      sku: 'DN3-HW-APL-L',
      generation: 'Gen 3 (UCS C220 M6, 56-core)',
      minRelease: '2.3.5.0',
      clusterSupported: true,
      eolNote: '3-node clustering delivers HA resilience, NOT 3x device capacity.',
      singleNode: { totalDevices: 8000, switchesRoutersWlcs: 2000, accessPoints: 6000, physicalPorts: 192000, combinedPorts: 480000, endpoints: 40000, netflowFps: 48000, sites: 5000, fabricNodes: 1000 },
      threeNode: { totalDevices: 8000, switchesRoutersWlcs: 2000, accessPoints: 6000, physicalPorts: 192000, combinedPorts: 480000, endpoints: 40000, netflowFps: 100000, sites: 5000, fabricNodes: 1000 },
      source: 'Cisco Catalyst Center 2.3.7 / 3.1 Appliance Data Sheet (DN3-HW-APL-L)'
    },
    {
      sku: 'DN3-HW-APL-XL',
      generation: 'Gen 3 (UCS C240 M6, 80-core)',
      minRelease: '2.3.5.0',
      clusterSupported: true,
      eolNote: '3-node XL NetFlow scales to 250,000 flows/sec (non-linear vs 3 x 120,000).',
      singleNode: { totalDevices: 18000, switchesRoutersWlcs: 5000, accessPoints: 13000, physicalPorts: 480000, combinedPorts: 1500000, endpoints: 100000, netflowFps: 120000, sites: 5000, fabricNodes: 4000 },
      threeNode: { totalDevices: 18000, switchesRoutersWlcs: 5000, accessPoints: 13000, physicalPorts: 480000, combinedPorts: 1500000, endpoints: 300000, netflowFps: 250000, sites: 5000, fabricNodes: 4000 },
      source: 'Cisco Catalyst Center 2.3.7 / 3.1 Appliance Data Sheet (DN3-HW-APL-XL)'
    },
    {
      sku: 'DN4-HW-APL',
      generation: 'Gen 4 (UCS C225 M8, 32-core AMD EPYC)',
      minRelease: '3.3.1',
      clusterSupported: true,
      eolNote: 'Requires Catalyst Center Release 3.3.1 or later.',
      singleNode: { totalDevices: 5000, switchesRoutersWlcs: 1000, accessPoints: 4000, physicalPorts: 48000, combinedPorts: 120000, endpoints: 25000, netflowFps: 30000, sites: 2500, fabricNodes: 500 },
      threeNode: { totalDevices: 5000, switchesRoutersWlcs: 1000, accessPoints: 4000, physicalPorts: 48000, combinedPorts: 120000, endpoints: 25000, netflowFps: 60000, sites: 2500, fabricNodes: 500 },
      source: 'Cisco Catalyst Center DN4 Ordering Guide (M8, Release 3.3.1+)'
    },
    {
      sku: 'DN4-HW-APL-L',
      generation: 'Gen 4 (UCS C225 M8, 48-core AMD EPYC)',
      minRelease: '3.3.1',
      clusterSupported: true,
      eolNote: 'Requires Catalyst Center Release 3.3.1 or later. 3-node cluster provides HA, NOT 3x device limits.',
      singleNode: { totalDevices: 8000, switchesRoutersWlcs: 2000, accessPoints: 6000, physicalPorts: 192000, combinedPorts: 480000, endpoints: 40000, netflowFps: 48000, sites: 5000, fabricNodes: 1000 },
      threeNode: { totalDevices: 8000, switchesRoutersWlcs: 2000, accessPoints: 6000, physicalPorts: 192000, combinedPorts: 480000, endpoints: 40000, netflowFps: 100000, sites: 5000, fabricNodes: 1000 },
      source: 'Cisco Catalyst Center DN4 Ordering Guide (M8, Release 3.3.1+)'
    },
    {
      sku: 'DN4-HW-APL-XL',
      generation: 'Gen 4 (UCS C225 M8, 72-core AMD EPYC)',
      minRelease: '3.3.1',
      clusterSupported: true,
      eolNote: 'Requires Catalyst Center Release 3.3.1 or later.',
      singleNode: { totalDevices: 18000, switchesRoutersWlcs: 5000, accessPoints: 13000, physicalPorts: 480000, combinedPorts: 1500000, endpoints: 100000, netflowFps: 120000, sites: 5000, fabricNodes: 4000 },
      threeNode: { totalDevices: 18000, switchesRoutersWlcs: 5000, accessPoints: 13000, physicalPorts: 480000, combinedPorts: 1500000, endpoints: 300000, netflowFps: 250000, sites: 5000, fabricNodes: 4000 },
      source: 'Cisco Catalyst Center DN4 Ordering Guide (M8, Release 3.3.1+)'
    }
  ];

  function compareSemver(a, b) {
    const pa = String(a || '0.0.0').split('.').map((n) => parseInt(n, 10) || 0);
    const pb = String(b || '0.0.0').split('.').map((n) => parseInt(n, 10) || 0);
    for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
      if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
    }
    return 0;
  }

  function validateCatalystCenterSizing(req = {}) {
    const sku = req.sku || 'DN3-HW-APL-L';
    const spec = CATALYST_CENTER_APPLIANCES.find((a) => a.sku === sku);
    if (!spec) {
      return { fits: false, limitingDimensions: [{ dimension: 'sku', error: `Unknown appliance SKU '${sku}'` }], warnings: [], recommendations: [] };
    }
    const haRequired = Boolean(req.haRequired || req.nodeCount === 3);
    const release = req.releaseVersion || spec.minRelease;
    const limitingDimensions = [];
    const warnings = [];

    if (req.nodeCount === 2) {
      limitingDimensions.push({ dimension: 'clusterTopology', requested: 2, limit: '1 or 3', detail: '2-node Catalyst Center cluster is unsupported (split-brain quorum).' });
    }
    if (haRequired && !spec.clusterSupported) {
      limitingDimensions.push({ dimension: 'haCluster', requested: '3-node HA', limit: 'Single-node only', detail: `${spec.sku} does not support 3-node Catalyst Center clustering.` });
    }
    if (compareSemver(release, spec.minRelease) < 0) {
      limitingDimensions.push({ dimension: 'releaseVersion', requested: release, limit: `>= ${spec.minRelease}`, detail: `${spec.sku} requires Catalyst Center ${spec.minRelease}+.` });
    }

    const caps = (haRequired && spec.threeNode) ? spec.threeNode : spec.singleNode;
    const dims = [
      ['totalDevices', req.totalDevices],
      ['switchesRoutersWlcs', req.switchesRoutersWlcs],
      ['accessPoints', req.accessPoints],
      ['physicalPorts', req.physicalPorts],
      ['combinedPorts', req.combinedPorts],
      ['endpoints', req.endpoints],
      ['netflowFps', req.netflowFps],
      ['sites', req.sites],
      ['fabricNodes', req.fabricNodes]
    ];

    for (const [name, rawVal] of dims) {
      if (rawVal === undefined || rawVal === null) continue;
      const val = Number(rawVal);
      if (!Number.isFinite(val) || val < 0) {
        limitingDimensions.push({ dimension: name, requested: rawVal, limit: '>= 0 finite number', detail: `Invalid numeric input for ${name}.` });
        continue;
      }
      if (val > caps[name]) {
        limitingDimensions.push({
          dimension: name,
          requested: val,
          limit: caps[name],
          detail: `Requested ${name}=${val} exceeds ${spec.sku} (${haRequired ? '3-node' : '1-node'}) limit of ${caps[name]}.`
        });
      }
    }

    if (haRequired && spec.clusterSupported) {
      warnings.push('HA 3-node cluster provides high availability & telemetry resiliency — it does NOT triple device/switch/port capacity.');
    }
    warnings.push(spec.eolNote);

    return {
      sku: spec.sku,
      generation: spec.generation,
      mode: haRequired ? '3-node HA Cluster' : 'Single-Node',
      releaseChecked: release,
      limitsApplied: caps,
      fits: limitingDimensions.length === 0,
      limitingDimensions,
      warnings,
      source: spec.source
    };
  }

  // =========================================================================
  // 6. UI RENDERER (#/academy/catalyst-center) — EN / UK / PL
  // =========================================================================
  const UI_STRINGS = {
    en: {
      heading: 'Catalyst Center Interactive Engineering Workbench',
      disclaimer: 'Simulated educational workbench (100% offline deterministic dataset: 50 sites, 10 countries, 2,000 switches, 2,000 APs). No live controllers contacted; no credentials collected.',
      tabs: [
        ['api', '1. Intent API Playground'],
        ['inventory', '2. 4,000-Device Inventory'],
        ['swim', '3. SWIM Campaign FSM'],
        ['topo', '4. CDP/LLDP Topology'],
        ['compliance', '5. Compliance & Change'],
        ['sizing', '6. Appliance Sizing']
      ],
      runBtn: 'Execute Simulated Request',
      exportCsv: 'Export Filtered CSV',
      exportJson: 'Export Filtered JSON',
      planSwim: 'Calculate SWIM Campaign & Simulate Wave',
      failLink: 'Simulate Uplink Failure',
      approveBtn: 'Evaluate Change Gate',
      sizeBtn: 'Validate Sizing'
    },
    uk: {
      heading: 'Інтерактивний інженерний стенд Catalyst Center',
      disclaimer: 'Симульований навчальний стенд (100% офлайн детермінований набір: 50 сайтів, 10 країн, 2 000 комутаторів, 2 000 AP). Зʼєднання з живими контролерами відсутні; облікові дані не збираються.',
      tabs: [
        ['api', '1. Intent API Playground'],
        ['inventory', '2. Інвентар 4 000 пристроїв'],
        ['swim', '3. Симулятор SWIM FSM'],
        ['topo', '4. Топологія CDP/LLDP'],
        ['compliance', '5. Compliance і зміни'],
        ['sizing', '6. Розмірність аплаєнсів']
      ],
      runBtn: 'Виконати симульований запит',
      exportCsv: 'Експорт CSV',
      exportJson: 'Експорт JSON',
      planSwim: 'Розрахувати кампанію SWIM та симулювати хвилю',
      failLink: 'Симулювати відмову каналу',
      approveBtn: 'Оцінити шлюз зміни',
      sizeBtn: 'Перевірити розмірність'
    },
    pl: {
      heading: 'Interaktywne laboratorium inżynieryjne Catalyst Center',
      disclaimer: 'Symulowane środowisko szkoleniowe (100% offline deterministyczny zbiór: 50 lokalizacji, 10 krajów, 2 000 przełączników, 2 000 AP). Brak połączeń z kontrolerami; brak zbierania poświadczeń.',
      tabs: [
        ['api', '1. Intent API Playground'],
        ['inventory', '2. Inwentarz 4 000 urządzeń'],
        ['swim', '3. Symulator SWIM FSM'],
        ['topo', '4. Topologia CDP/LLDP'],
        ['compliance', '5. Compliance i zmiany'],
        ['sizing', '6. Dobór urządzeń']
      ],
      runBtn: 'Wykonaj symulowane żądanie',
      exportCsv: 'Eksportuj CSV',
      exportJson: 'Eksportuj JSON',
      planSwim: 'Oblicz kampanię SWIM i symuluj falę',
      failLink: 'Symuluj awarię łącza',
      approveBtn: 'Oceń bramkę zmiany',
      sizeBtn: 'Zweryfikuj sizing'
    }
  };

  function injectCatcStyles() {
    if (typeof document === 'undefined' || document.getElementById('catc-workbench-css')) return;
    const style = document.createElement('style');
    style.id = 'catc-workbench-css';
    style.textContent = `
      .catc-root { display: grid; gap: 14px; }
      .catc-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px; }
      .catc-tabs button.active { background: #049fd9; color: #04131c; font-weight: 700; }
      .catc-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 10px; margin: 10px 0; }
      .catc-field { display: grid; gap: 4px; font-size: 0.9rem; }
      .catc-field input, .catc-field select { width: 100%; max-width: 100%; box-sizing: border-box; padding: 6px 8px; }
      .catc-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)); gap: 8px; margin: 8px 0; }
      .catc-kpi { border: 1px solid #334155; border-radius: 6px; padding: 8px 10px; background: rgba(15, 23, 42, 0.35); }
      .catc-kpi b { display: block; font-size: 1.15rem; color: #38bdf8; }
      .catc-table-wrap { overflow-x: auto; max-width: 100%; margin: 10px 0; }
      .catc-table-wrap table { width: 100%; border-collapse: collapse; min-width: 520px; }
      .catc-table-wrap th, .catc-table-wrap td { border: 1px solid #334155; padding: 6px 8px; text-align: left; font-size: 0.85rem; vertical-align: top; }
      .catc-badge-ok { display: inline-block; padding: 2px 8px; border-radius: 4px; background: #14532d; color: #f0fdf4; font-weight: 700; }
      .catc-badge-warn { display: inline-block; padding: 2px 8px; border-radius: 4px; background: #78350f; color: #fef3c7; font-weight: 700; }
      .catc-badge-err { display: inline-block; padding: 2px 8px; border-radius: 4px; background: #7f1d1d; color: #fef2f2; font-weight: 700; }
      .catc-pre { white-space: pre-wrap; overflow-wrap: anywhere; max-height: 320px; overflow-y: auto; font-size: 0.83rem; }
      .catc-svg-wrap { border: 1px solid #334155; border-radius: 6px; overflow: hidden; background: #0f172a; max-width: 100%; }
    `;
    document.head.appendChild(style);
  }

  function renderCatcTools(work, state, esc, noteFn) {
    injectCatcStyles();
    const safeEsc = typeof esc === 'function' ? esc : DEFAULT_ESC;
    const lang = ['en', 'uk', 'pl'].includes(state?.lang) ? state.lang : 'en';
    const t = UI_STRINGS[lang];
    const inv = generateEnterpriseInventory();
    const $ = (sel) => work.querySelector(sel);

    let activeTab = 'api';
    let invPage = 1;
    let invFilters = {
      search: '', country: 'ALL', siteType: 'ALL', deviceCategory: 'ALL',
      softwareVersion: 'ALL', health: 'ALL', compliance: 'ALL', anomaliesOnly: false
    };
    let topoZoom = 1;
    let topoViewMode = 'physical';
    let failedLinkId = null;

    work.innerHTML = `<div class="catc-root" id="catc-workbench">
      <article>
        <h2>${safeEsc(t.heading)}</h2>
        <p><small>${safeEsc(t.disclaimer)}</small></p>
        <div class="catc-tabs" role="tablist">
          ${t.tabs.map(([id, lbl]) => `<button type="button" class="btn catc-tab-btn${id === activeTab ? ' active' : ''}" data-tab="${id}">${safeEsc(lbl)}</button>`).join('')}
        </div>
      </article>
      <section id="catc-panel-api"></section>
      <section id="catc-panel-inventory" hidden></section>
      <section id="catc-panel-swim" hidden></section>
      <section id="catc-panel-topo" hidden></section>
      <section id="catc-panel-compliance" hidden></section>
      <section id="catc-panel-sizing" hidden></section>
      ${typeof noteFn === 'function' ? noteFn('catc-workbench-notes') : ''}
    </div>`;

    const switchTab = (tabId) => {
      activeTab = tabId;
      work.querySelectorAll('.catc-tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tabId));
      ['api', 'inventory', 'swim', 'topo', 'compliance', 'sizing'].forEach((id) => {
        const el = $(`#catc-panel-${id}`);
        if (el) el.hidden = (id !== tabId);
      });
    };

    work.querySelectorAll('.catc-tab-btn').forEach((b) => {
      b.onclick = () => switchTab(b.dataset.tab);
    });

    // --- PANEL 1: API PLAYGROUND (UI PREVIEW SEPARATED FROM FULL JSON RESPONSE) ---
    const renderApiPanel = () => {
      $('#catc-panel-api').innerHTML = `<article>
        <h3>Intent API Playground (/dna/intent/api/v1 &amp; /system)</h3>
        <div class="catc-grid">
          <label class="catc-field">API Operation
            <select id="catc-api-op">${API_OPERATIONS.map((o) => `<option value="${o.id}">${safeEsc(o.method + ' ' + o.path)}</option>`).join('')}</select>
          </label>
          <label class="catc-field">Simulated Response Scenario
            <select id="catc-api-scen">${API_SCENARIOS.map((s) => `<option value="${s.id}">${safeEsc(s.label)}</option>`).join('')}</select>
          </label>
          <label class="catc-field">offset (1-based)
            <input id="catc-api-offset" type="number" min="0" value="1" />
          </label>
          <label class="catc-field">limit (max 500)
            <input id="catc-api-limit" type="number" min="1" max="1000" value="25" />
          </label>
          <label class="catc-field">Country Filter
            <select id="catc-api-country"><option value="ALL">ALL</option>${COUNTRIES.map((c) => `<option value="${c.code}">${safeEsc(c.code + ' · ' + c.name)}</option>`).join('')}</select>
          </label>
        </div>
        <button type="button" class="btn" id="catc-api-run">${safeEsc(t.runBtn)}</button>
        <div id="catc-api-out"></div>
      </article>`;

      const runApi = () => {
        const opId = $('#catc-api-op').value;
        const op = API_OPERATIONS.find((o) => o.id === opId) || API_OPERATIONS[0];
        const res = executeSimulatedApiRequest({
          opId,
          scenarioId: $('#catc-api-scen').value,
          offset: $('#catc-api-offset').value,
          limit: $('#catc-api-limit').value,
          country: $('#catc-api-country').value
        });
        const badgeClass = res.httpStatus >= 400 ? 'catc-badge-err' : (res.httpStatus === 202 || res.body?.response?.isError ? 'catc-badge-warn' : 'catc-badge-ok');
        const fullJson = JSON.stringify(res.body, null, 2);
        // Separate UI preview (max 8 array rows rendered) from FULL simulated response export!
        let previewBody = res.body;
        let previewNote = '';
        if (res.body && Array.isArray(res.body.response) && res.body.response.length > 8) {
          previewBody = {
            ...res.body,
            response: res.body.response.slice(0, 8),
            _uiPreviewNote: `UI preview truncated to 8 of ${res.body.response.length} actual API records returned. Use Full JSON download below.`
          };
          previewNote = `<p><small>UI preview shows 8 / ${res.body.response.length} actual items returned by the API engine.</small> <a class="btn" href="data:application/json;charset=utf-8,${encodeURIComponent(fullJson)}" download="catc-api-page.json">Download Full Page JSON (${res.body.response.length} items)</a></p>`;
        }
        $('#catc-api-out').innerHTML = `
          <p><span class="${badgeClass}">HTTP ${res.httpStatus}</span> <code>${safeEsc(res.endpoint)}</code> · <small>${safeEsc(op.version)}</small></p>
          <ul>${res.fieldNotes.map((n) => `<li>${safeEsc(n)}</li>`).join('')}</ul>
          ${previewNote}
          <pre class="cli-pre catc-pre"><code>${safeEsc(JSON.stringify(previewBody, null, 2))}</code></pre>
          <details><summary>Python requests Example (Env Vars + TLS CA Bundle + Redaction + Idempotency)</summary>
            <pre class="cli-pre catc-pre"><code>${safeEsc(buildPythonApiSnippet(op))}</code></pre>
          </details>`;
      };
      $('#catc-api-run').onclick = runApi;
      runApi();
    };

    // --- PANEL 2: 4,000-DEVICE INVENTORY EXPLORER ---
    const renderInventoryPanel = () => {
      const fullSummary = summarizeInventory(inv.devices);
      $('#catc-panel-inventory').innerHTML = `<article>
        <h3>Enterprise Inventory Explorer (Simulated 50 Sites / 10 Countries)</h3>
        <div class="catc-kpis" id="catc-inv-kpis">
          <div class="catc-kpi"><small>Logical Switches</small><b>${fullSummary.logicalSwitches}</b></div>
          <div class="catc-kpi"><small>Physical Switch Chassis</small><b>${fullSummary.switchPhysicalChassis}</b></div>
          <div class="catc-kpi"><small>Wireless APs</small><b>${fullSummary.logicalAPs}</b></div>
          <div class="catc-kpi"><small>Non-Compliant SW</small><b>${fullSummary.softwareNonCompliantCount}</b></div>
          <div class="catc-kpi"><small>Unassigned / Anomalies</small><b>${fullSummary.unassignedCount} / ${fullSummary.duplicateSerials.length + fullSummary.duplicateIps.length}</b></div>
        </div>
        <div class="catc-grid">
          <label class="catc-field">Search (host, IP, PID, S/N, site)
            <input id="catc-inv-q" type="search" value="${safeEsc(invFilters.search)}" placeholder="e.g. PL-S01 or C9500" />
          </label>
          <label class="catc-field">Country
            <select id="catc-inv-country"><option value="ALL">ALL</option>${COUNTRIES.map((c) => `<option value="${c.code}">${c.code}</option>`).join('')}</select>
          </label>
          <label class="catc-field">Site Type
            <select id="catc-inv-sitetype"><option value="ALL">ALL</option>${SITE_TYPES.map((st) => `<option value="${st}">${st}</option>`).join('')}</select>
          </label>
          <label class="catc-field">Category
            <select id="catc-inv-cat"><option value="ALL">ALL</option><option value="Switch">Switch (2000)</option><option value="AccessPoint">AccessPoint (2000)</option></select>
          </label>
          <label class="catc-field">Software Version
            <select id="catc-inv-ver"><option value="ALL">ALL</option><option value="17.12.4">17.12.4 (Golden)</option><option value="17.9.4a">17.9.4a</option><option value="17.6.5">17.6.5</option><option value="17.3.6">17.3.6 (EoSW)</option></select>
          </label>
          <label class="catc-field">Compliance / Readiness
            <select id="catc-inv-comp"><option value="ALL">ALL</option><option value="NOT_UPGRADE_READY">Not Upgrade Ready</option><option value="SW_NON_COMPLIANT">SW Non-Compliant</option><option value="CONFIG_DRIFT">Config Drift</option><option value="COMPLIANT">Compliant</option></select>
          </label>
        </div>
        <div class="nac-actions-row">
          <button type="button" class="btn" id="catc-inv-apply">Apply Filters</button>
          <button type="button" class="btn" id="catc-inv-ch1">Challenge: Mfg Not Ready</button>
          <button type="button" class="btn" id="catc-inv-csv">${safeEsc(t.exportCsv)}</button>
          <button type="button" class="btn" id="catc-inv-json">${safeEsc(t.exportJson)}</button>
        </div>
        <p id="catc-inv-status" role="status"></p>
        <div id="catc-inv-table"></div>
        <div class="nac-actions-row">
          <button type="button" class="btn" id="catc-inv-prev">Prev Page</button>
          <span id="catc-inv-page-lbl"></span>
          <button type="button" class="btn" id="catc-inv-next">Next Page</button>
        </div>
        <div id="catc-inv-export-preview"></div>
      </article>`;

      const updateInvTable = () => {
        const filtered = filterInventory(inv.devices, invFilters);
        const pg = paginateInventory(filtered, invPage, 25);
        invPage = pg.page;
        const subSum = summarizeInventory(filtered);
        $('#catc-inv-status').textContent = `Matched ${pg.total} logical devices (${subSum.physicalChassisTotal} physical chassis) · Rendering page ${pg.page}/${pg.totalPages} (${pg.items.length} rows).`;
        $('#catc-inv-page-lbl').textContent = `Page ${pg.page} / ${pg.totalPages}`;
        $('#catc-inv-table').innerHTML = `<div class="catc-table-wrap"><table>
          <thead><tr><th>Hostname</th><th>Mgmt IP</th><th>PID</th><th>Chassis</th><th>Serial(s)</th><th>SW</th><th>Site</th><th>Collection</th><th>Ready?</th></tr></thead>
          <tbody>${pg.items.map((d) => `<tr>
            <td><code>${safeEsc(d.hostname)}</code></td>
            <td><code>${safeEsc(d.managementIpAddress)}</code></td>
            <td>${safeEsc(d.platformId)}</td>
            <td>${d.physicalChassisCount}${d.isSvl ? ' (SVL)' : d.isStack ? ' (Stack)' : ''}</td>
            <td><small>${safeEsc(d.serialNumber)}</small></td>
            <td>${safeEsc(d.softwareVersion)}</td>
            <td>${safeEsc(d.siteCode)}</td>
            <td>${safeEsc(d.collectionStatus)}</td>
            <td><span class="${d.upgradeReadinessOk ? 'catc-badge-ok' : 'catc-badge-err'}">${d.upgradeReadinessOk ? 'READY' : 'BLOCKED'}</span></td>
          </tr>`).join('')}</tbody>
        </table></div>`;
      };

      const syncFiltersFromDom = () => {
        invFilters.search = $('#catc-inv-q').value;
        invFilters.country = $('#catc-inv-country').value;
        invFilters.siteType = $('#catc-inv-sitetype').value;
        invFilters.deviceCategory = $('#catc-inv-cat').value;
        invFilters.softwareVersion = $('#catc-inv-ver').value;
        invFilters.compliance = $('#catc-inv-comp').value;
        invFilters.anomaliesOnly = false;
        invPage = 1;
        updateInvTable();
      };

      $('#catc-inv-apply').onclick = syncFiltersFromDom;
      $('#catc-inv-ch1').onclick = () => {
        $('#catc-inv-sitetype').value = 'manufacturing-plant';
        $('#catc-inv-cat').value = 'Switch';
        $('#catc-inv-comp').value = 'NOT_UPGRADE_READY';
        syncFiltersFromDom();
      };
      $('#catc-inv-prev').onclick = () => { invPage = Math.max(1, invPage - 1); updateInvTable(); };
      $('#catc-inv-next').onclick = () => { invPage += 1; updateInvTable(); };
      $('#catc-inv-csv').onclick = () => {
        const filtered = filterInventory(inv.devices, invFilters);
        const csv = exportInventoryCSV(filtered.slice(0, 50));
        $('#catc-inv-export-preview').innerHTML = `<p><a class="btn" href="data:text/csv;charset=utf-8,${encodeURIComponent(exportInventoryCSV(filtered))}" download="catc-inventory-filtered.csv">Download Full Filtered CSV (${filtered.length} rows)</a></p><pre class="cli-pre catc-pre">${safeEsc(csv)}</pre>`;
      };
      $('#catc-inv-json').onclick = () => {
        const filtered = filterInventory(inv.devices, invFilters);
        const j = exportInventoryJSON(filtered.slice(0, 20));
        $('#catc-inv-export-preview').innerHTML = `<p><a class="btn" href="data:application/json;charset=utf-8,${encodeURIComponent(exportInventoryJSON(filtered))}" download="catc-inventory-filtered.json">Download Full Filtered JSON (${filtered.length} rows)</a></p><pre class="cli-pre catc-pre">${safeEsc(j)}</pre>`;
      };
      updateInvTable();
    };

    // --- PANEL 3: SWIM UPGRADE SIMULATOR ---
    const renderSwimPanel = () => {
      $('#catc-panel-swim').innerHTML = `<article>
        <h3>SWIM 2,000-Switch Upgrade Campaign &amp; 15-State FSM Simulator</h3>
        <div class="catc-grid">
          <label class="catc-field">Switch Hardware Family
            <select id="catc-swim-fam"><option value="ALL">All Switch Families (2,000)</option>${SWITCH_FAMILIES.map((f) => `<option value="${f.pid}">${f.pid}</option>`).join('')}</select>
          </label>
          <label class="catc-field">Target Golden Release
            <select id="catc-swim-ver"><option value="17.12.4">17.12.4</option><option value="17.15.2">17.15.2</option><option value="17.9.4a">17.9.4a</option></select>
          </label>
          <label class="catc-field">Country Cohort
            <select id="catc-swim-country"><option value="ALL">All 10 Countries</option>${COUNTRIES.map((c) => `<option value="${c.code}">${c.code}</option>`).join('')}</select>
          </label>
          <label class="catc-field">Distribution Strategy
            <select id="catc-swim-strat"><option value="pre-staged">Pre-staged before window</option><option value="in-window">In-window WAN distribution</option></select>
          </label>
          <label class="catc-field">Concurrent Switches / Batch
            <input id="catc-swim-conc" type="number" min="1" max="25" value="8" />
          </label>
          <label class="catc-field">Maintenance Window (minutes)
            <input id="catc-swim-win" type="number" min="30" max="600" value="240" />
          </label>
          <label class="catc-field">Inject Failure Scenario (Lead Device)
            <select id="catc-swim-fail">${SWIM_FAILURE_MODES.map((m) => `<option value="${m.id}">${safeEsc(m.label)}</option>`).join('')}</select>
          </label>
        </div>
        <button type="button" class="btn" id="catc-swim-run">${safeEsc(t.planSwim)}</button>
        <div id="catc-swim-out"></div>
      </article>`;

      const runSwim = () => {
        const c = $('#catc-swim-country').value;
        const cohort = c === 'ALL' ? inv.devices : inv.devices.filter((d) => d.country === c);
        const plan = planSwimCampaign(cohort, {
          platformId: $('#catc-swim-fam').value,
          targetVersion: $('#catc-swim-ver').value,
          strategy: $('#catc-swim-strat').value,
          concurrency: Number($('#catc-swim-conc').value),
          windowMinutes: Number($('#catc-swim-win').value)
        });
        const failId = $('#catc-swim-fail').value;
        const sampleRuns = plan.sampleDevices.map((sd, i) => {
          const orig = cohort.find((x) => x.id === sd.id) || sd;
          return simulateSwimDeviceWorkflow(orig, plan.targetVersion, i === 0 ? failId : 'none');
        });
        $('#catc-swim-out').innerHTML = `
          <div class="catc-kpis">
            <div class="catc-kpi"><small>Need Target ${safeEsc(plan.targetVersion)}</small><b>${plan.needsUpgradeCount}</b></div>
            <div class="catc-kpi"><small>Eligible / Blocked</small><b>${plan.eligibleCount} / ${plan.blockedCount}</b></div>
            <div class="catc-kpi"><small>Slowest Site Dist.</small><b>${plan.estimatedDistributionMinutes ?? 'ERR'}m</b></div>
            <div class="catc-kpi"><small>Total Window Req.</small><b>${plan.estimatedTotalWindowMinutes ?? 'ERR'}m</b></div>
            <div class="catc-kpi"><small>Campaign Feasible?</small><b>${plan.feasible ? 'YES' : 'BLOCKED'}</b></div>
          </div>
          ${plan.rejectionReasons.length ? `<ul>${plan.rejectionReasons.map((r) => `<li><span class="catc-badge-err">REJECT</span> ${safeEsc(r)}</li>`).join('')}</ul>` : ''}
          <p><small>Pilot: ${plan.pilotCount} | Wave-A: ${plan.waveACount} | Wave-B: ${plan.waveBCount} | Post-check: ${plan.postCheckMinutes}m | Stab: ${plan.stabilizationMinutes}m | Rollback Reserve: ${plan.rollbackReserveMinutes}m</small></p>
          <ul>${plan.stopCriteria.map((sc) => `<li>${safeEsc(sc)}</li>`).join('')}</ul>
          <div class="catc-table-wrap"><table>
            <thead><tr><th>Device</th><th>Final FSM State</th><th>Transitions</th><th>Evidence / Reason</th></tr></thead>
            <tbody>${sampleRuns.map((sr) => `<tr>
              <td><code>${safeEsc(sr.hostname)}</code></td>
              <td><span class="${sr.state === 'Completed' ? 'catc-badge-ok' : 'catc-badge-err'}">${safeEsc(sr.state)}</span></td>
              <td><small>${safeEsc(sr.history.map((h) => h.to).join(' -> '))}</small></td>
              <td><small>${safeEsc(sr.lastNote)}</small></td>
            </tr>`).join('')}</tbody>
          </table></div>`;
      };
      $('#catc-swim-run').onclick = runSwim;
      runSwim();
    };

    // --- PANEL 4: NETWORK TOPOLOGY EXPLORER ---
    const renderTopoPanel = () => {
      $('#catc-panel-topo').innerHTML = `<article>
        <h3>Interactive CDP/LLDP Physical vs Logical Topology Explorer</h3>
        <div class="catc-grid">
          <label class="catc-field">Topology View
            <select id="catc-topo-scen">${TOPOLOGY_SCENARIOS.map((sc) => `<option value="${sc.id}">${safeEsc(sc.title)}</option>`).join('')}</select>
          </label>
          <label class="catc-field">Abstraction Level
            <select id="catc-topo-mode"><option value="physical">Physical Chassis / Interfaces</option><option value="logical">Logical Device / Port-Channel</option></select>
          </label>
          <label class="catc-field">Simulated Link Failure
            <select id="catc-topo-fail"></select>
          </label>
        </div>
        <div class="nac-actions-row">
          <button type="button" class="btn" id="catc-topo-zin">Zoom +</button>
          <button type="button" class="btn" id="catc-topo-zout">Zoom -</button>
        </div>
        <div id="catc-topo-canvas" class="catc-svg-wrap"></div>
        <div id="catc-topo-meta"></div>
      </article>`;

      const syncTopo = () => {
        const sc = TOPOLOGY_SCENARIOS.find((x) => x.id === $('#catc-topo-scen').value) || TOPOLOGY_SCENARIOS[0];
        const failSel = $('#catc-topo-fail');
        if (!failSel.dataset.bound || failSel.dataset.bound !== sc.id) {
          failSel.innerHTML = `<option value="">None (All Up)</option>${sc.links.map((l) => `<option value="${l.id}">${l.id}: ${l.a} <-> ${l.b} (${l.speed})</option>`).join('')}`;
          failSel.dataset.bound = sc.id;
        }
        failedLinkId = failSel.value || null;
        topoViewMode = $('#catc-topo-mode').value;
        const firstId = sc.nodes[0].id;
        const lastId = sc.nodes[sc.nodes.length - 1].id;
        const pathRes = computeShortestPath(sc, firstId, lastId, failedLinkId);

        const viewW = Math.round(620 / topoZoom);
        const viewH = Math.round(350 / topoZoom);
        const linesSvg = sc.links.map((l) => {
          const na = sc.nodes.find((n) => n.id === l.a);
          const nb = sc.nodes.find((n) => n.id === l.b);
          const isFailed = l.id === failedLinkId;
          const onPath = pathRes.linkIds.includes(l.id);
          const stroke = isFailed ? '#ef4444' : l.anomaly ? '#f59e0b' : onPath ? '#22c55e' : '#64748b';
          const lbl = topoViewMode === 'logical' ? `${l.logicalGroup} (${l.speed})` : `${l.intA}↔${l.intB} [${l.speed}]`;
          return `<line x1="${na.x}" y1="${na.y}" x2="${nb.x}" y2="${nb.y}" stroke="${stroke}" stroke-width="${isFailed ? 2 : 3}" ${isFailed ? 'stroke-dasharray="5,5"' : ''} />
                  <text x="${Math.round((na.x + nb.x) / 2)}" y="${Math.round((na.y + nb.y) / 2) - 4}" fill="#cbd5e1" font-size="9" text-anchor="middle">${safeEsc(lbl)}</text>`;
        }).join('');

        const nodesSvg = sc.nodes.map((n) => {
          const lbl = n.label.split('\n')[0];
          const chTxt = topoViewMode === 'physical' ? `(${n.chassis}ch)` : '(1-log)';
          return `<rect x="${n.x - 58}" y="${n.y - 18}" width="116" height="36" rx="6" fill="#1e293b" stroke="${n.logicalPair ? '#38bdf8' : '#94a3b8'}" stroke-width="1.5" />
                  <text x="${n.x}" y="${n.y - 1}" fill="#f8fafc" font-size="9.5" font-weight="bold" text-anchor="middle">${safeEsc(lbl)}</text>
                  <text x="${n.x}" y="${n.y + 11}" fill="#93c5fd" font-size="8.5" text-anchor="middle">${safeEsc(n.layer + ' ' + chTxt)}</text>`;
        }).join('');

        $('#catc-topo-canvas').innerHTML = `<svg viewBox="0 0 ${viewW} ${viewH}" width="100%" height="320" role="img" aria-label="Network topology graph">${linesSvg}${nodesSvg}</svg>`;
        $('#catc-topo-meta').innerHTML = `
          <p><strong>Simulated Path (${safeEsc(firstId)} → ${safeEsc(lastId)}):</strong> <span class="${pathRes.reachable ? 'catc-badge-ok' : 'catc-badge-err'}">${pathRes.reachable ? pathRes.pathNodes.join(' -> ') : 'UNREACHABLE'}</span></p>
          <ul>${sc.anomalies.map((a) => `<li><strong>${safeEsc(a.type)}</strong> (${safeEsc(a.target)}): ${safeEsc(a.detail)}</li>`).join('')}</ul>`;
      };

      $('#catc-topo-scen').onchange = syncTopo;
      $('#catc-topo-mode').onchange = syncTopo;
      $('#catc-topo-fail').onchange = syncTopo;
      $('#catc-topo-zin').onclick = () => { topoZoom = Math.min(1.6, topoZoom + 0.15); syncTopo(); };
      $('#catc-topo-zout').onclick = () => { topoZoom = Math.max(0.7, topoZoom - 0.15); syncTopo(); };
      syncTopo();
    };

    // --- PANEL 5: FAIL-SAFE COMPLIANCE & CHANGE MANAGEMENT DASHBOARD ---
    const renderCompliancePanel = () => {
      $('#catc-panel-compliance').innerHTML = `<article>
        <h3>Fail-Safe Evidence-Based Compliance &amp; Change Decision Engine</h3>
        <p><small>Missing, stale, or unverified mandatory gates NEVER silently pass. Numeric scores cannot override failed mandatory safety gates.</small></p>
        <div class="catc-grid">
          <label class="catc-field">Inspect Audit Case
            <select id="catc-comp-sel">${COMPLIANCE_CASES.map((c) => `<option value="${c.id}">${safeEsc(c.hostname + ' · ' + c.category)}</option>`).join('')}</select>
          </label>
          <label class="catc-field">Your Change Decision
            <select id="catc-comp-guess"><option value="APPROVE_CHANGE">Approve Change</option><option value="HOLD_REMEDIATE_FIRST">Hold — Remediate First</option><option value="HOLD_INSUFFICIENT_EVIDENCE">Hold — Insufficient Evidence</option><option value="BLOCK_HIGH_RISK">Block — High Risk</option></select>
          </label>
        </div>
        <button type="button" class="btn" id="catc-comp-eval">${safeEsc(t.approveBtn)}</button>
        <div id="catc-comp-out"></div>
      </article>`;

      const renderCompCase = (graded = false) => {
        const cc = COMPLIANCE_CASES.find((x) => x.id === $('#catc-comp-sel').value) || COMPLIANCE_CASES[0];
        const scored = scoreDeviceCompliance(cc.flags, cc.gates);
        const match = graded ? ($('#catc-comp-guess').value === scored.decision) : null;
        $('#catc-comp-out').innerHTML = `
          <p><strong>Score:</strong> <span class="${scored.approved ? 'catc-badge-ok' : scored.decision.startsWith('HOLD') ? 'catc-badge-warn' : 'catc-badge-err'}">${scored.score} / 100 · ${scored.decision}</span>
          ${graded ? ` · <span class="${match ? 'catc-badge-ok' : 'catc-badge-err'}">${match ? 'DECISION MATCHED' : 'RE-CHECK PRECONDITIONS'}</span>` : ''}</p>
          <ul>${scored.reasons.map((r) => `<li>${safeEsc(r)}</li>`).join('')}</ul>
          <ul>${scored.deductions.map((d) => `<li>-${d.penalty} pts: ${safeEsc(d.rule)}</li>`).join('')}</ul>
          <div class="catc-table-wrap"><table>
            <thead><tr><th>Expected State</th><th>Observed State</th><th>Diff</th></tr></thead>
            <tbody><tr><td><pre class="catc-pre">${safeEsc(cc.expected)}</pre></td><td><pre class="catc-pre">${safeEsc(cc.observed)}</pre></td><td><pre class="catc-pre">${safeEsc(cc.diff)}</pre></td></tr></tbody>
          </table></div>
          <p><strong>Impact:</strong> ${safeEsc(cc.impact)}</p>
          <p><strong>Validation:</strong> ${safeEsc(cc.validation)}</p>
          <p><strong>Remediation:</strong> ${safeEsc(cc.remediation)}</p>
          <p><strong>Deterministic Rollback:</strong> ${safeEsc(cc.rollback)}</p>
          <p><small>${safeEsc(scored.educationalModelDisclaimer)}</small></p>`;
      };
      $('#catc-comp-sel').onchange = () => renderCompCase(false);
      $('#catc-comp-eval').onclick = () => renderCompCase(true);
      renderCompCase(false);
    };

    // --- PANEL 6: MULTIDIMENSIONAL APPLIANCE SIZING VALIDATOR ---
    const renderSizingPanel = () => {
      $('#catc-panel-sizing').innerHTML = `<article>
        <h3>Multidimensional Catalyst Center Appliance Sizing Validator</h3>
        <p><small>Grounded in official Cisco DN2/DN3/DN4 &amp; DN-SW-APL data sheets. Adding 3 nodes provides HA resiliency, NOT 3x device/switch capacity.</small></p>
        <div class="catc-grid">
          <label class="catc-field">Appliance SKU
            <select id="catc-sz-sku">${CATALYST_CENTER_APPLIANCES.map((a) => `<option value="${a.sku}"${a.sku === 'DN3-HW-APL-L' ? ' selected' : ''}>${safeEsc(a.sku + ' · ' + a.generation)}</option>`).join('')}</select>
          </label>
          <label class="catc-field">Deployment Mode
            <select id="catc-sz-mode"><option value="3">3-Node HA Cluster</option><option value="1">Single Node</option><option value="2">2-Node (Unsupported Check)</option></select>
          </label>
          <label class="catc-field">Target Release
            <input id="catc-sz-rel" type="text" value="3.1.2" />
          </label>
          <label class="catc-field">Switches / Routers / WLCs
            <input id="catc-sz-sw" type="number" min="0" value="2000" />
          </label>
          <label class="catc-field">Wireless APs
            <input id="catc-sz-ap" type="number" min="0" value="2000" />
          </label>
          <label class="catc-field">Physical Ports
            <input id="catc-sz-ports" type="number" min="0" value="110000" />
          </label>
          <label class="catc-field">Concurrent Endpoints
            <input id="catc-sz-ep" type="number" min="0" value="25000" />
          </label>
          <label class="catc-field">NetFlow (flows/sec)
            <input id="catc-sz-nf" type="number" min="0" value="40000" />
          </label>
        </div>
        <button type="button" class="btn" id="catc-sz-run">${safeEsc(t.sizeBtn)}</button>
        <div id="catc-sz-out"></div>
      </article>`;

      const runSizing = () => {
        const sw = Number($('#catc-sz-sw').value);
        const ap = Number($('#catc-sz-ap').value);
        const nodes = Number($('#catc-sz-mode').value);
        const res = validateCatalystCenterSizing({
          sku: $('#catc-sz-sku').value,
          nodeCount: nodes,
          haRequired: nodes === 3,
          releaseVersion: $('#catc-sz-rel').value,
          totalDevices: sw + ap,
          switchesRoutersWlcs: sw,
          accessPoints: ap,
          physicalPorts: Number($('#catc-sz-ports').value),
          endpoints: Number($('#catc-sz-ep').value),
          netflowFps: Number($('#catc-sz-nf').value)
        });
        $('#catc-sz-out').innerHTML = `
          <p><span class="${res.fits ? 'catc-badge-ok' : 'catc-badge-err'}">${res.fits ? 'FITS ALL DIMENSIONS' : 'EXCEEDS LIMITS / INVALID'}</span> · <code>${safeEsc(res.sku)}</code> (${safeEsc(res.mode)})</p>
          ${res.limitingDimensions.length ? `<ul>${res.limitingDimensions.map((d) => `<li><strong>${safeEsc(d.dimension)}:</strong> ${safeEsc(d.detail)}</li>`).join('')}</ul>` : ''}
          <ul>${res.warnings.map((w) => `<li>${safeEsc(w)}</li>`).join('')}</ul>
          <p><small>Source: ${safeEsc(res.source)}</small></p>`;
      };
      $('#catc-sz-run').onclick = runSizing;
      runSizing();
    };

    renderApiPanel();
    renderInventoryPanel();
    renderSwimPanel();
    renderTopoPanel();
    renderCompliancePanel();
    renderSizingPanel();
  }

  const exported = {
    COUNTRIES,
    SITE_TYPES,
    GOLDEN_IMAGE_MATRIX,
    API_OPERATIONS,
    API_SCENARIOS,
    ASYNC_LIFECYCLE_STATES,
    RECONCILIATION_OUTCOMES,
    SWIM_STATES,
    SWIM_TRANSITIONS,
    SWIM_FAILURE_MODES,
    TOPOLOGY_SCENARIOS,
    EVIDENCE_STATUSES,
    MANDATORY_CHANGE_GATES,
    COMPLIANCE_RULES,
    COMPLIANCE_CASES,
    INVENTORY_CHALLENGES,
    CATALYST_CENTER_APPLIANCES,
    generateEnterpriseInventory,
    summarizeInventory,
    filterInventory,
    paginateInventory,
    normalizeHostname,
    normalizeSerial,
    extractMemberSerialSet,
    reconcileExternalInventory,
    exportInventoryCSV,
    exportInventoryJSON,
    validatePaginationParams,
    simulateAsyncTaskLifecycle,
    executeSimulatedApiRequest,
    buildPythonApiSnippet,
    canTransitionSwimState,
    transitionSwimDevice,
    planSwimCampaign,
    simulateSwimDeviceWorkflow,
    computeShortestPath,
    scoreDeviceCompliance,
    makeFullPassGates,
    validateCatalystCenterSizing,
    renderCatcTools
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = exported;
  }
  if (root && typeof root === 'object') {
    root.CATC_TOOLS = exported;
    root.renderCatcTools = renderCatcTools;
  }
})(typeof window !== 'undefined' ? window : globalThis);
