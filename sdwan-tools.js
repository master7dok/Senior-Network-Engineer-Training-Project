/**
 * Cisco Catalyst SD-WAN Expert Engineering Workbench (#/academy/sdwan).
 * 100% offline UMD module (zero fetch calls, browser + Node testable).
 * Implements 10 interactive SD-WAN engineering tools:
 *   1. WAN Architecture Designer
 *   2. Control Connection Simulator (DTLS/TLS/NAT/PKI)
 *   3. OMP Route Selection Engine (Complete Tie-Breaker + ECMP)
 *   4. TLOC & BFD Matrix Simulator
 *   5. AAR Time-Series & Brownout Engine
 *   6. Centralized Policy Simulator (Shadowing + Evaluation Order)
 *   7. QoS, IPsec Overhead, MTU & MSS Calculator
 *   8. End-to-End Packet Walk (5 Flows)
 *   9. Fail-Safe Multi-Site Migration & Change Planner (MANDATORY/CONDITIONAL gates)
 *  10. 4-Mode / 7-Category Senior Incident Challenge Scorer
 *
 * Disclaimer: Simplified educational models — NOT a replacement for live Cisco
 * Catalyst SD-WAN Manager, Controller, Validator, Catalyst 8000 hardware, or CVD validation.
 */
(function (root) {
  'use strict';

  const DEFAULT_ESC = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const EDUCATIONAL_NOTE = {
    en: 'Simplified educational model — does NOT replace live Catalyst SD-WAN Manager (vManage), Controller (vSmart), Validator (vBond), Catalyst 8000 hardware, or Cisco Validated Design verification. All outputs are Simulated evidence (Device tested: 0).',
    uk: 'Спрощена навчальна модель — НЕ замінює перевірку на живому Catalyst SD-WAN Manager (vManage), Controller (vSmart), Validator (vBond), обладнанні Catalyst 8000 або Cisco Validated Design. Усі результати — симуляція (Device tested: 0).',
    pl: 'Uproszczony model edukacyjny — NIE zastępuje walidacji na żywym Catalyst SD-WAN Manager (vManage), Controller (vSmart), Validator (vBond), sprzęcie Catalyst 8000 ani Cisco Validated Design. Wszystkie wyniki to symulacja (Device tested: 0).'
  };

  function parseStrictInt(val, label, { min = -Infinity, max = Infinity, defaultVal } = {}) {
    if (val === undefined && defaultVal !== undefined) return defaultVal;
    if (val === null || val === undefined || typeof val === 'boolean' || typeof val === 'object') {
      throw new Error(`${label} must be an integer`);
    }
    const raw = typeof val === 'string' ? val.trim() : val;
    if (raw === '') throw new Error(`${label} must not be empty`);
    const n = Number(raw);
    if (!Number.isFinite(n) || !Number.isInteger(n)) throw new Error(`${label} must be an integer`);
    if (n < min) throw new Error(`${label} must be >= ${min}`);
    if (n > max) throw new Error(`${label} must be <= ${max}`);
    return n;
  }

  function parseStrictNum(val, label, { min = -Infinity, max = Infinity, defaultVal } = {}) {
    if (val === undefined && defaultVal !== undefined) return defaultVal;
    if (val === null || val === undefined || typeof val === 'boolean' || typeof val === 'object') {
      throw new Error(`${label} must be a number`);
    }
    const raw = typeof val === 'string' ? val.trim() : val;
    if (raw === '') throw new Error(`${label} must not be empty`);
    const n = Number(raw);
    if (!Number.isFinite(n)) throw new Error(`${label} must be a finite number`);
    if (n < min) throw new Error(`${label} must be >= ${min}`);
    if (n > max) throw new Error(`${label} must be <= ${max}`);
    return n;
  }

  // =========================================================================
  // 1. WAN ARCHITECTURE DESIGNER
  // =========================================================================
  function designWanArchitecture(opts = {}) {
    const sites = parseStrictInt(opts.sites, 'sites', { min: 1, max: 10000, defaultVal: 50 });
    const regions = parseStrictInt(opts.regions, 'regions', { min: 1, max: 20, defaultVal: 3 });
    const bandwidthMbps = parseStrictInt(opts.branchBandwidthMbps, 'branchBandwidthMbps', { min: 5, max: 40000, defaultVal: 200 });
    const hasOt = Boolean(opts.hasManufacturingOt);
    const dualRouter = Boolean(opts.dualRouterSites ?? true);
    const transports = Array.isArray(opts.transports) && opts.transports.length
      ? opts.transports
      : ['mpls', 'biz-internet'];

    const warnings = [];
    if (transports.length < 2) warnings.push('SPOF_TRANSPORT: Single WAN transport eliminates AAR failover and exposes sites to carrier outages.');
    if (!dualRouter) warnings.push('SPOF_HARDWARE: Single cEdge per site creates router hardware/upgrade downtime risk (use TLOC Extension with dual routers for zero-SPOF plants).');
    if (sites > 500 && regions < 2) warnings.push('SCALE_MRF: >500 sites in a flat single region increases full-mesh IPsec tunnel count; evaluate Multi-Region Fabric (MRF).');
    if (hasOt && !opts.otVrfIsolation) warnings.push('OT_SEGMENTATION: Enable dedicated Service VPN (VRF) for industrial OT/SCADA traffic and keep SIL/safety interlocks outside SD-WAN overlay.');

    const topology = sites >= 400 || regions >= 3
      ? 'MULTI_REGION_FABRIC'
      : (sites >= 80 ? 'REGIONAL_HUB_AND_SPOKE' : 'HUB_AND_SPOKE_OR_PARTIAL_MESH');

    const branchPlatform = bandwidthMbps <= 200
      ? 'Catalyst 8200 / 8200L (verify encrypted throughput datasheet with UTD/AppQoE)'
      : bandwidthMbps <= 1000
        ? 'Catalyst 8300-1N1S / 8300-2N2S (check IPsec + security service headroom)'
        : 'Catalyst 8500L / 8500 (high-throughput hub/large campus edge)';

    const hubPlatform = sites >= 100 || bandwidthMbps >= 1000
      ? 'Dual Catalyst 8500-12X / 8500-12X4QC per Hub'
      : 'Dual Catalyst 8500L / 8300-2N2S per Hub';

    const estimatedTunnelsPerBranch = topology === 'HUB_AND_SPOKE_OR_PARTIAL_MESH'
      ? Math.min(sites - 1, 8) * transports.length
      : Math.max(2, regions) * transports.length;

    const controllerSizing = sites <= 250
      ? '3-node Manager cluster optional (recommended for prod), 2x Validators, 2x Controllers (geo-redundant)'
      : '3-node (or 6-node) Manager cluster, 2–4x Validators, 2–4x regional Controllers (verify official Cisco scale guide)';

    const serviceVpns = hasOt ? ['VPN 10 (Corp)', 'VPN 20 (Voice)', 'VPN 30 (OT/Plant)', 'VPN 99 (Guest)'] : ['VPN 10 (Corp)', 'VPN 20 (Voice)', 'VPN 99 (Guest)'];

    return {
      valid: true,
      sites,
      regions,
      topology,
      branchPlatform,
      hubPlatform,
      transports,
      dualRouter,
      estimatedTunnelsPerBranch,
      controllerSizing,
      serviceVpns,
      warnings,
      simulated: true
    };
  }

  // =========================================================================
  // 2. CONTROL CONNECTION SIMULATOR (DTLS / TLS / NAT / PKI)
  // =========================================================================
  function simulateControlConnections(opts = {}) {
    const protocol = opts.protocol === 'TLS' ? 'TLS' : 'DTLS';
    const port = protocol === 'TLS' ? 23456 : 12346;
    const natType = String(opts.natType || 'PORT_RESTRICTED').toUpperCase();
    const orgMatch = opts.orgMatch !== false;
    const certValid = opts.certValid !== false;
    const serialAuthorized = opts.serialAuthorized !== false;
    const firewallPermitsControl = opts.firewallPermitsControl !== false;
    const validatorReachable = opts.validatorReachable !== false;
    const dnsResolves = opts.dnsResolves !== false;

    const steps = [];
    const check = (name, ok, passDetail, failState, failDetail) => {
      steps.push({ step: name, status: ok ? 'PASS' : 'FAIL', state: ok ? 'OK' : failState, detail: ok ? passDetail : failDetail });
      return ok;
    };

    if (!check('DNS / Validator Discovery', dnsResolves && validatorReachable,
      `Resolved Validator FQDN and reached UDP/TCP ${port} for initial STUN/orchestration.`,
      'CONNECT',
      !dnsResolves ? 'Validator FQDN failed DNS resolution in VPN 0. Check DNS server/static entry.' : `Validator unreachable over ${protocol}/${port}. Check underlay routing and ISP reachability.`)) {
      return { valid: true, connected: false, protocol, port, finalState: 'CONNECT', failedStep: steps[steps.length - 1].step, steps };
    }

    if (!check('Firewall / Port Policy', firewallPermitsControl,
      `Firewall permits outbound ${protocol} port ${port} (+ port hopping offsets if DTLS).`,
      'CONNECT',
      `Enterprise/ISP firewall drops ${protocol} port ${port}. Permit UDP 12346–12426 (DTLS) or TCP 23456 (TLS).`)) {
      return { valid: true, connected: false, protocol, port, finalState: 'CONNECT', failedStep: steps[steps.length - 1].step, steps };
    }

    if (!check('Organization Name Match', orgMatch,
      'Edge Organization Name matches Validator, Controller, and Manager certificates.',
      'CHALLENGE_REJECTED',
      'Organization Name mismatch causes immediate control rejection during certificate validation.')) {
      return { valid: true, connected: false, protocol, port, finalState: 'CHALLENGE_REJECTED', failedStep: steps[steps.length - 1].step, steps };
    }

    if (!check('PKI Certificate Validity', certValid,
      'Root CA chain trusted and device/controller certificate is within valid NotBefore/NotAfter window.',
      'CERT_INVALID',
      'Certificate expired, revoked, or missing Root CA chain. Sync NTP and verify installed Enterprise/Cisco CA.')) {
      return { valid: true, connected: false, protocol, port, finalState: 'CERT_INVALID', failedStep: steps[steps.length - 1].step, steps };
    }

    if (!check('Authorized Serial Number List', serialAuthorized,
      'Chassis serial + SUDI/token present on Manager and synced to Validator & Controller.',
      'AUTH_FAIL',
      'Serial number not found in authorized whitelist. Upload Smart Account serial file and click Send to Controllers.')) {
      return { valid: true, connected: false, protocol, port, finalState: 'AUTH_FAIL', failedStep: steps[steps.length - 1].step, steps };
    }

    const natNote = natType === 'SYMMETRIC'
      ? 'Symmetric NAT detected: edge-to-edge direct tunnels may fail without carrier port predictability; controller connections succeed via outbound initiation.'
      : `NAT type ${natType}: STUN discovery succeeds and TLOC public/private mapping is advertised.`;

    steps.push({ step: 'NAT / STUN Discovery', status: natType === 'SYMMETRIC' ? 'WARN' : 'PASS', state: 'UP', detail: natNote });
    steps.push({ step: 'OMP & Manager Connections', status: 'PASS', state: 'UP', detail: `Persistent ${protocol} control connections established to Validator (transient), Controller(s), and Manager.` });

    return {
      valid: true,
      connected: true,
      protocol,
      port,
      natType,
      finalState: 'UP',
      warning: natType === 'SYMMETRIC' ? natNote : null,
      steps
    };
  }

  // =========================================================================
  // 3. OMP ROUTE SELECTION ENGINE
  // =========================================================================
  const OMP_ORIGIN_RANK = {
    connected: 1,
    static: 2,
    eigrp_summary: 3,
    ospf_intra: 4,
    ospf_inter: 5,
    isis_l1: 6,
    eigrp_internal: 7,
    ospf_ext1: 8,
    ospf_ext2: 9,
    isis_l2: 10,
    eigrp_ext: 11,
    bgp_internal: 12,
    bgp_external: 13,
    aggregate: 14,
    unknown: 99
  };

  function selectOmpBestPath(candidates = [], opts = {}) {
    if (!Array.isArray(candidates) || !candidates.length) {
      return { valid: false, error: 'At least one OMP candidate route is required.' };
    }
    const ecmpLimit = parseStrictInt(opts.ecmpLimit, 'ecmpLimit', { min: 1, max: 16, defaultVal: 4 });
    const sendPathLimit = parseStrictInt(opts.sendPathLimit, 'sendPathLimit', { min: 1, max: 16, defaultVal: 4 });

    const evaluated = candidates.map((c, idx) => ({
      id: c.id || `path-${idx + 1}`,
      siteId: parseStrictInt(c.siteId, `siteId[${idx}]`, { min: 1, max: 4294967295, defaultVal: 100 }),
      tloc: String(c.tloc || `192.0.2.${idx + 1}/biz-internet/ipsec`),
      tlocResolved: c.tlocResolved !== false,
      activeStatus: c.activeStatus !== false,
      adminDistance: parseStrictInt(c.adminDistance, `adminDistance[${idx}]`, { min: 1, max: 255, defaultVal: 251 }),
      preference: parseStrictInt(c.preference, `preference[${idx}]`, { min: 0, max: 4294967295, defaultVal: 0 }),
      originType: String(c.originType || 'connected').toLowerCase(),
      originRank: OMP_ORIGIN_RANK[String(c.originType || 'connected').toLowerCase()] ?? 99,
      originMetric: parseStrictInt(c.originMetric, `originMetric[${idx}]`, { min: 0, max: 4294967295, defaultVal: 0 }),
      tlocPreference: parseStrictInt(c.tlocPreference, `tlocPreference[${idx}]`, { min: 0, max: 4294967295, defaultVal: 0 }),
      sourceType: String(c.sourceType || 'edge').toLowerCase(), // 'edge' beats 'controller' if tied
      systemIp: String(c.systemIp || '10.0.0.1'),
      color: String(c.color || 'biz-internet'),
      encap: String(c.encap || 'ipsec')
    }));

    const eligible = evaluated.filter((r) => r.activeStatus && r.tlocResolved);
    const rejected = evaluated.filter((r) => !r.activeStatus || !r.tlocResolved).map((r) => ({
      id: r.id,
      reason: !r.activeStatus ? 'INACTIVE_OR_INVALID_ROUTE' : 'UNRESOLVED_TLOC_DOWN'
    }));

    if (!eligible.length) {
      return { valid: true, bestPaths: [], selected: [], backupPaths: [], rejected, winningRule: 'NO_VALID_PATH', trace: ['All candidates failed active/valid or TLOC-resolution checks.'] };
    }

    const compare = (a, b) => {
      if (a.adminDistance !== b.adminDistance) return a.adminDistance - b.adminDistance; // lower AD wins
      if (a.preference !== b.preference) return b.preference - a.preference; // higher OMP pref wins
      if (a.tlocPreference !== b.tlocPreference) return b.tlocPreference - a.tlocPreference; // higher TLOC pref wins
      if (a.originRank !== b.originRank) return a.originRank - b.originRank; // lower rank wins
      if (a.originMetric !== b.originMetric) return a.originMetric - b.originMetric; // lower metric wins
      if (a.sourceType !== b.sourceType) return a.sourceType === 'edge' ? -1 : 1;
      return a.systemIp.localeCompare(b.systemIp);
    };

    const sorted = [...eligible].sort(compare);
    const top = sorted[0];

    const isEcmpTie = (r) =>
      r.adminDistance === top.adminDistance &&
      r.preference === top.preference &&
      r.tlocPreference === top.tlocPreference &&
      r.originRank === top.originRank &&
      r.originMetric === top.originMetric;

    const ecmpCandidates = sorted.filter(isEcmpTie);
    const selected = ecmpCandidates.slice(0, ecmpLimit);
    const backupPaths = sorted.filter((r) => !selected.includes(r)).slice(0, sendPathLimit);

    let winningRule = 'ECMP_TIE';
    if (sorted.length === 1) winningRule = 'ONLY_ELIGIBLE_PATH';
    else if (ecmpCandidates.length === 1) {
      const runner = sorted[1];
      if (top.adminDistance !== runner.adminDistance) winningRule = 'ADMIN_DISTANCE';
      else if (top.preference !== runner.preference) winningRule = 'OMP_PREFERENCE';
      else if (top.tlocPreference !== runner.tlocPreference) winningRule = 'TLOC_PREFERENCE';
      else if (top.originRank !== runner.originRank) winningRule = 'ORIGIN_TYPE';
      else if (top.originMetric !== runner.originMetric) winningRule = 'ORIGIN_METRIC';
      else if (top.sourceType !== runner.sourceType) winningRule = 'SOURCE_TYPE';
      else winningRule = 'SYSTEM_IP_TIEBREAKER';
    }

    return {
      valid: true,
      winningRule,
      ecmpLimit,
      sendPathLimit,
      bestPaths: selected.map((r) => r.id),
      selected,
      backupPaths,
      rejected,
      trace: [
        `Evaluated ${evaluated.length} candidate(s): ${eligible.length} eligible, ${rejected.length} rejected.`,
        `Winning tie-breaker: ${winningRule}. Selected ${selected.length} active path(s) (ECMP limit ${ecmpLimit}).`,
        `Backup paths retained (up to send-path-limit ${sendPathLimit}): ${backupPaths.length}.`
      ]
    };
  }

  // =========================================================================
  // 4. TLOC & BFD MATRIX SIMULATOR
  // =========================================================================
  const PRIVATE_COLORS = new Set(['mpls', 'metro-ethernet', 'private1', 'private2', 'private3', 'private4', 'private5', 'private6']);

  function isPrivateColor(color) {
    return PRIVATE_COLORS.has(String(color || '').toLowerCase());
  }

  function simulateTlocBfd(opts = {}) {
    const localColor = String(opts.localColor || 'mpls').toLowerCase();
    const remoteColor = String(opts.remoteColor || 'mpls').toLowerCase();
    const localRestrict = Boolean(opts.localRestrict);
    const remoteRestrict = Boolean(opts.remoteRestrict);
    const carrierNatOnPrivate = Boolean(opts.carrierNatOnPrivate);
    const helloIntervalMs = parseStrictInt(opts.helloIntervalMs, 'helloIntervalMs', { min: 100, max: 60000, defaultVal: 1000 });
    const multiplier = parseStrictInt(opts.multiplier, 'multiplier', { min: 1, max: 60, defaultVal: 7 });
    const appRouteMultiplier = parseStrictInt(opts.appRouteMultiplier, 'appRouteMultiplier', { min: 1, max: 60, defaultVal: 6 });
    const pollIntervalMs = parseStrictInt(opts.pollIntervalMs, 'pollIntervalMs', { min: 10000, max: 3600000, defaultVal: 600000 });

    const localPriv = isPrivateColor(localColor);
    const remotePriv = isPrivateColor(remoteColor);
    const sameColor = localColor === remoteColor;

    let tunnelAllowed = true;
    let reason = 'Tunnels permitted across compatible TLOC colors.';
    if ((localRestrict || remoteRestrict) && !sameColor) {
      tunnelAllowed = false;
      reason = 'BLOCKED_BY_RESTRICT: At least one side has `restrict` set and TLOC colors differ.';
    } else if (localPriv !== remotePriv && (localRestrict || remoteRestrict)) {
      tunnelAllowed = false;
      reason = 'BLOCKED_CROSS_PUBLIC_PRIVATE: Restricted private/public cross-color pairing disallowed.';
    } else if (localPriv && remotePriv && carrierNatOnPrivate && !opts.privateColorPublicIp) {
      tunnelAllowed = false;
      reason = 'WARNING_PRIVATE_CARRIER_NAT: Private colors assume direct RFC 1918 reachability without NAT unless configured with carrier-nat/public mapping.';
    }

    const bfdDetectionMs = helloIntervalMs * multiplier;
    const aarWindowMin = (pollIntervalMs * appRouteMultiplier) / 60000;

    return {
      valid: true,
      localColor,
      remoteColor,
      localType: localPriv ? 'PRIVATE' : 'PUBLIC',
      remoteType: remotePriv ? 'PRIVATE' : 'PUBLIC',
      sameColor,
      tunnelAllowed,
      reason,
      bfdDetectionMs,
      aarWindowMin: Number(aarWindowMin.toFixed(2)),
      state: tunnelAllowed ? 'UP' : 'DOWN_OR_UNFORMED'
    };
  }

  // =========================================================================
  // 5. AAR TIME-SERIES & BROWNOUT ENGINE
  // =========================================================================
  function evaluateAarTimeSeries(opts = {}) {
    const sla = {
      latencyMs: parseStrictNum(opts.sla?.latencyMs, 'sla.latencyMs', { min: 1, max: 2000, defaultVal: 100 }),
      lossPct: parseStrictNum(opts.sla?.lossPct, 'sla.lossPct', { min: 0, max: 100, defaultVal: 1 }),
      jitterMs: parseStrictNum(opts.sla?.jitterMs, 'sla.jitterMs', { min: 0, max: 1000, defaultVal: 30 })
    };
    const preferred = String(opts.preferredColor || 'mpls').toLowerCase();
    const backup = opts.backupPreferredColor ? String(opts.backupPreferredColor).toLowerCase() : null;
    const strict = Boolean(opts.strict);
    const series = Array.isArray(opts.samples) ? opts.samples : [];
    if (!series.length) return { valid: false, error: 'At least one time-series sample is required.' };

    let switches = 0;
    let prevPath = null;
    const timeline = series.map((s, idx) => {
      const tunnels = s.tunnels || {};
      const entries = Object.entries(tunnels).map(([color, m]) => {
        const lat = Number(m.latencyMs ?? 999);
        const loss = Number(m.lossPct ?? 100);
        const jit = Number(m.jitterMs ?? 999);
        const inSla = lat <= sla.latencyMs && loss <= sla.lossPct && jit <= sla.jitterMs;
        const score = lat + (loss * 100) + (jit * 2);
        return { color: color.toLowerCase(), lat, loss, jit, inSla, score };
      });

      const prefEntry = entries.find((e) => e.color === preferred);
      const backEntry = backup ? entries.find((e) => e.color === backup) : null;
      const inSlaAny = entries.filter((e) => e.inSla).sort((a, b) => a.score - b.score);

      let chosen = 'DROP';
      let reason = 'STRICT_NO_SLA_MATCH';
      if (prefEntry?.inSla) {
        chosen = prefEntry.color;
        reason = 'PREFERRED_IN_SLA';
      } else if (backEntry?.inSla) {
        chosen = backEntry.color;
        reason = 'BACKUP_PREFERRED_IN_SLA';
      } else if (inSlaAny.length) {
        chosen = inSlaAny[0].color;
        reason = 'OTHER_COLOR_IN_SLA';
      } else if (!strict && entries.length) {
        chosen = [...entries].sort((a, b) => a.score - b.score)[0].color;
        reason = 'FALLBACK_BEST_AVAILABLE';
      }

      if (prevPath !== null && prevPath !== chosen) switches++;
      prevPath = chosen;

      return { interval: s.interval ?? (idx + 1), chosen, reason, evaluated: entries };
    });

    const oscillationDetected = switches >= Math.max(2, Math.floor(series.length / 2));
    return {
      valid: true,
      sla,
      preferred,
      backup,
      strict,
      switches,
      oscillationDetected,
      recommendation: oscillationDetected
        ? 'Path oscillation detected! Increase `app-route-multiplier` or `poll-interval` and verify carrier brownout dampening.'
        : 'Path stability within normal bounds.',
      timeline
    };
  }

  // =========================================================================
  // 6. CENTRALIZED POLICY SIMULATOR (WITH SHADOWING DETECTION)
  // =========================================================================
  function simulateCentralPolicy(rules = [], packet = {}) {
    if (!Array.isArray(rules) || !rules.length) {
      return { valid: false, error: 'Provide at least one policy sequence rule.' };
    }
    const pkt = {
      direction: String(packet.direction || 'from-service').toLowerCase(),
      vpn: parseStrictInt(packet.vpn, 'vpn', { min: 0, max: 65535, defaultVal: 10 }),
      app: String(packet.app || 'erp').toLowerCase(),
      srcPrefix: String(packet.srcPrefix || '10.10.1.0/24'),
      dstPrefix: String(packet.dstPrefix || '10.20.1.0/24'),
      dscp: parseStrictInt(packet.dscp, 'dscp', { min: 0, max: 63, defaultVal: 0 })
    };

    const matchesRule = (r, p) => {
      if (r.vpn !== undefined && r.vpn !== 'any' && Number(r.vpn) !== p.vpn) return false;
      if (r.app && r.app !== 'any' && String(r.app).toLowerCase() !== p.app) return false;
      if (r.direction && r.direction !== 'any' && String(r.direction).toLowerCase() !== p.direction) return false;
      if (r.srcPrefix && r.srcPrefix !== 'any' && r.srcPrefix !== p.srcPrefix) return false;
      if (r.dstPrefix && r.dstPrefix !== 'any' && r.dstPrefix !== p.dstPrefix) return false;
      return true;
    };

    const shadows = [];
    for (let i = 0; i < rules.length; i++) {
      const a = rules[i];
      for (let j = i + 1; j < rules.length; j++) {
        const b = rules[j];
        const coversVpn = a.vpn === undefined || a.vpn === 'any' || Number(a.vpn) === Number(b.vpn);
        const coversApp = !a.app || a.app === 'any' || String(a.app).toLowerCase() === String(b.app || '').toLowerCase();
        const coversDir = !a.direction || a.direction === 'any' || String(a.direction).toLowerCase() === String(b.direction || '').toLowerCase();
        const coversSrc = !a.srcPrefix || a.srcPrefix === 'any' || a.srcPrefix === b.srcPrefix;
        const coversDst = !a.dstPrefix || a.dstPrefix === 'any' || a.dstPrefix === b.dstPrefix;
        if (coversVpn && coversApp && coversDir && coversSrc && coversDst) {
          shadows.push({ shadowingSeq: a.seq ?? (i + 1), shadowedSeq: b.seq ?? (j + 1) });
        }
      }
    }

    const hit = rules.find((r) => matchesRule(r, pkt));
    const action = hit ? String(hit.action || 'accept').toLowerCase() : 'default-drop';
    const notes = hit ? (hit.set || {}) : {};
    return {
      valid: true,
      packet: pkt,
      matchedSeq: hit ? (hit.seq ?? null) : null,
      matchedName: hit ? (hit.name || `seq-${hit.seq}`) : 'default-action',
      action,
      setActions: notes,
      shadowedRules: shadows,
      hasShadowing: shadows.length > 0
    };
  }

  // =========================================================================
  // 7. QOS, IPSEC OVERHEAD, MTU & MSS CALCULATOR
  // =========================================================================
  function calculateWanQos(opts = {}) {
    const linkBandwidthMbps = parseStrictNum(opts.linkBandwidthMbps, 'linkBandwidthMbps', { min: 1, max: 100000, defaultVal: 100 });
    const outerMtu = parseStrictInt(opts.outerMtu, 'outerMtu', { min: 576, max: 9216, defaultVal: 1500 });
    const natTraversal = Boolean(opts.natTraversal ?? true);
    const encapOverhead = opts.encap === 'GRE' ? 24 : (natTraversal ? 73 : 65); // illustrative AES-GCM-256 + ESP + IP + UDP(NAT-T)
    const effectiveTunnelMtu = Math.max(576, outerMtu - encapOverhead);
    const recommendedTcpMss = Math.max(536, effectiveTunnelMtu - 40); // 20B IPv4 + 20B TCP

    const qVoice = parseStrictNum(opts.voicePct, 'voicePct', { min: 0, max: 100, defaultVal: 20 });
    const qCritical = parseStrictNum(opts.criticalPct, 'criticalPct', { min: 0, max: 100, defaultVal: 40 });
    const qBusiness = parseStrictNum(opts.businessPct, 'businessPct', { min: 0, max: 100, defaultVal: 25 });
    const qDefault = parseStrictNum(opts.defaultPct, 'defaultPct', { min: 0, max: 100, defaultVal: 15 });
    const totalPct = Number((qVoice + qCritical + qBusiness + qDefault).toFixed(2));
    const overAllocated = totalPct > 100;
    const warnings = [];
    if (overAllocated) warnings.push(`OVER_ALLOCATED: Queue percentages sum to ${totalPct}% (>100%). Reduce CBWFQ allocations before applying policy.`);
    if (qVoice > 33) warnings.push('VOICE_LLQ_HIGH: Priority queue (LLQ) exceeds typical 33% guideline; risk of starving TCP/control-plane traffic during bursts.');
    if (effectiveTunnelMtu < 1400) warnings.push(`LOW_TUNNEL_MTU: Effective tunnel MTU ${effectiveTunnelMtu} B increases fragmentation risk; clamp TCP MSS to ${recommendedTcpMss}.`);

    return {
      valid: true,
      linkBandwidthMbps,
      outerMtu,
      encapOverheadBytes: encapOverhead,
      effectiveTunnelMtu,
      recommendedTcpMss,
      totalAllocatedPct: totalPct,
      overAllocated,
      queues: [
        { name: 'LLQ_VOICE (EF)', pct: qVoice, mbps: Number(((linkBandwidthMbps * qVoice) / 100).toFixed(2)) },
        { name: 'CRITICAL_ERP_SCADA (AF31/AF41)', pct: qCritical, mbps: Number(((linkBandwidthMbps * qCritical) / 100).toFixed(2)) },
        { name: 'BUSINESS_DATA (AF21)', pct: qBusiness, mbps: Number(((linkBandwidthMbps * qBusiness) / 100).toFixed(2)) },
        { name: 'DEFAULT_BEST_EFFORT (BE)', pct: qDefault, mbps: Number(((linkBandwidthMbps * qDefault) / 100).toFixed(2)) }
      ],
      warnings
    };
  }

  // =========================================================================
  // 8. END-TO-END PACKET WALK (5 FLOWS)
  // =========================================================================
  const PACKET_FLOWS = {
    'branch-to-branch': [
      '1. Client sends IPv4 packet inside Service VPN 10 (inner DSCP AF31) to Branch Edge LAN interface.',
      '2. Ingress Localized/Data Policy classifies app (NBAR2/SD-AVC) and checks AAR SLA class.',
      '3. Edge selects active OMP route + best TLOC (e.g., biz-internet/ipsec) with BFD UP.',
      '4. Packet encapsulated in IPsec ESP (+ UDP 4500 if NAT-T), VPN label attached, inner DSCP copied to outer header.',
      '5. Underlay VPN 0 forwards over ISP to remote Branch Edge public TLOC.',
      '6. Remote Edge decrypts IPsec, strips VPN label, performs ZBFW check (if enabled), routes into remote VPN 10 LAN.'
    ],
    'branch-to-dc': [
      '1. Plant/Branch host sends ERP packet toward DC server in Service VPN 10.',
      '2. Branch Edge evaluates OMP route (Hub preference / MPLS preferred color) and sends over MPLS IPsec tunnel.',
      '3. DC Hub Edge (C8500) decrypts packet, strips SD-WAN header, and forwards via service-side eBGP/OSPF to DC core.',
      '4. Stateful DC firewall inspects flow; return path MUST select symmetric Hub TLOC/OMP path to prevent state drops.'
    ],
    'branch-to-dia': [
      '1. Corporate/Guest client requests public SaaS/Web IP in VPN 10/99.',
      '2. Centralized Data Policy `nat vpn 0` steers matching traffic locally out of VPN 0 ISP interface (DIA).',
      '3. NAT overload translates RFC 1918 source to branch ISP public IP; optional ZBFW/UTD Snort IPS inspects session.',
      '4. Return packet hits NAT table in VPN 0, reverses translation, and delivers back to client VPN.'
    ],
    'branch-to-sig': [
      '1. Branch user initiates HTTPS session to uncategorized SaaS URL.',
      '2. Data policy steers traffic into IPsec/GRE SIG tunnel (Cisco Secure Access / Umbrella / Zscaler).',
      '3. Cloud SSE pop terminates TLS (if policy enabled), applies SWG/CASB/DLP inspection, and proxies to internet.',
      '4. If primary SIG tunnel flaps, failover switches to secondary DC PoP or configured fail-open/fail-closed policy.'
    ],
    'branch-to-cloud': [
      '1. Branch host accesses workload VPC in AWS/Azure/GCP over Service VPN 10.',
      '2. SD-WAN Cloud OnRamp steers traffic to C8000V virtual edge inside AWS TGW / Azure vWAN Hub.',
      '3. C8000V decrypts IPsec, propagates BGP route via Transit Gateway Connect / Azure Route Server.',
      '4. Cloud security groups / NSGs inspect ingress; return traffic rides same VPC attachment back to C8000V.'
    ]
  };

  function walkSdwanPacket(flowKey = 'branch-to-branch') {
    const key = String(flowKey || 'branch-to-branch').toLowerCase();
    const hops = PACKET_FLOWS[key];
    if (!hops) return { valid: false, error: `Unknown flow "${flowKey}".` };
    return { valid: true, flowKey: key, availableFlows: Object.keys(PACKET_FLOWS), hops, simulated: true };
  }

  // =========================================================================
  // 9. FAIL-SAFE MULTI-SITE MIGRATION & CHANGE PLANNER
  // =========================================================================
  const SDWAN_GATES = [
    { id: 'designHldApproved', label: 'HLD/LLD & IP/Site-ID plan signed off', kind: 'MANDATORY' },
    { id: 'certAndSerialVerified', label: 'PKI chain, NTP & authorized serial whitelist synced', kind: 'MANDATORY' },
    { id: 'underlayCircuitsTested', label: 'Dual WAN underlay circuits & MTU/NAT type verified', kind: 'MANDATORY' },
    { id: 'controlConnectionsUp', label: 'Manager/Controller/Validator DTLS/TLS connections UP', kind: 'MANDATORY' },
    { id: 'configGroupDryRun', label: 'Configuration Group / template diff reviewed & backed up', kind: 'MANDATORY' },
    { id: 'routingLoopGuards', label: 'OMP↔BGP/OSPF SOO, domain-id & AD loop guards verified', kind: 'MANDATORY' },
    { id: 'securityPolicyPilot', label: 'ZBFW/DIA/NAT/SIG policies validated on pilot host', kind: 'MANDATORY' },
    { id: 'oobRecoveryAccess', label: 'Out-of-band console / LTE rescue access confirmed', kind: 'MANDATORY' },
    { id: 'rollbackTested', label: 'Deterministic rollback script & patch-back steps tested', kind: 'MANDATORY' },
    { id: 'otSafetyExcluded', label: 'Industrial safety PLC/E-stop isolated outside migration', kind: 'CONDITIONAL' },
    { id: 'appQoeBaseline', label: 'AppQoE/FEC baseline captured (if LTE/lossy WAN)', kind: 'CONDITIONAL' },
    { id: 'stakeholderComms', label: 'Plant manager & service desk escalation window booked', kind: 'OPTIONAL' }
  ];

  const VALID_GATE_STATES = new Set(['PASS', 'FAIL', 'NOT_CHECKED', 'NOT_APPLICABLE', 'STALE', 'UNKNOWN', 'REQUIRES_REVIEW']);

  function planSdwanMigration(opts = {}) {
    const sitesCount = parseStrictInt(opts.sitesCount, 'sitesCount', { min: 1, max: 500, defaultVal: 1 });
    const windowMinutes = parseStrictInt(opts.windowMinutes, 'windowMinutes', { min: 30, max: 1440, defaultVal: 240 });
    const minutesPerSite = parseStrictInt(opts.minutesPerSite, 'minutesPerSite', { min: 15, max: 480, defaultVal: 60 });
    const technicians = parseStrictInt(opts.technicians, 'technicians', { min: 1, max: 50, defaultVal: 2 });
    const pilotPassed = Boolean(opts.pilotPassed);
    const activeFailureRollback = Boolean(opts.activeFailureRollback);
    const inputGates = opts.gates && typeof opts.gates === 'object' ? opts.gates : {};

    const evaluated = SDWAN_GATES.map((g) => {
      const raw = inputGates[g.id];
      const state = typeof raw === 'string' ? raw.toUpperCase() : String(raw?.state || 'NOT_CHECKED').toUpperCase();
      const justification = typeof raw === 'object' ? String(raw?.justification || '').trim() : '';
      const evidence = typeof raw === 'object' ? String(raw?.evidence || '').trim() : '';
      const normalized = VALID_GATE_STATES.has(state) ? state : 'UNKNOWN';
      return { ...g, state: normalized, justification, evidence };
    });

    const mandatory = evaluated.filter((g) => g.kind === 'MANDATORY');
    const mandatoryPassed = mandatory.filter((g) => g.state === 'PASS').length;
    const mandatoryFailed = mandatory.filter((g) => g.state === 'FAIL');
    const mandatoryInvalidExempt = mandatory.filter((g) => g.state === 'NOT_APPLICABLE');
    const mandatoryMissing = mandatory.filter((g) => ['NOT_CHECKED', 'UNKNOWN'].includes(g.state));
    const mandatoryReview = mandatory.filter((g) => ['STALE', 'REQUIRES_REVIEW'].includes(g.state));
    const conditionalInvalidExempt = evaluated.filter((g) => g.kind === 'CONDITIONAL' && g.state === 'NOT_APPLICABLE' && g.justification.length < 10);

    const parallelCapacityMin = windowMinutes * technicians;
    const requiredWorkMin = sitesCount * minutesPerSite;
    const windowExceeded = requiredWorkMin > parallelCapacityMin;

    let decision = 'GO_FOR_WAVE';
    const reasons = [];

    if (activeFailureRollback) {
      decision = 'ROLLBACK_REQUIRED';
      reasons.push('Active migration failure flagged — execute deterministic rollback immediately.');
    } else if (mandatoryFailed.length) {
      decision = 'HOLD_FAILED_GATE';
      reasons.push(`Failed mandatory gate(s): ${mandatoryFailed.map((g) => g.id).join(', ')}.`);
    } else if (mandatoryInvalidExempt.length || conditionalInvalidExempt.length) {
      decision = 'HOLD_INVALID_EXEMPTION';
      if (mandatoryInvalidExempt.length) reasons.push(`Mandatory gate(s) cannot be NOT_APPLICABLE: ${mandatoryInvalidExempt.map((g) => g.id).join(', ')}.`);
      if (conditionalInvalidExempt.length) reasons.push(`Conditional exemption needs >=10-char justification: ${conditionalInvalidExempt.map((g) => g.id).join(', ')}.`);
    } else if (mandatoryPassed === 0 || mandatoryMissing.length) {
      decision = 'HOLD_MISSING_EVIDENCE';
      reasons.push(`Missing mandatory evidence (${mandatoryPassed}/${mandatory.length} passed): ${mandatoryMissing.map((g) => g.id).join(', ')}.`);
    } else if (mandatoryReview.length) {
      decision = 'MANUAL_REVIEW_REQUIRED';
      reasons.push(`Stale or review-pending mandatory gate(s): ${mandatoryReview.map((g) => g.id).join(', ')}.`);
    } else if (windowExceeded) {
      decision = 'SPLIT_WAVE_WINDOW';
      reasons.push(`Required effort ${requiredWorkMin} min exceeds capacity ${parallelCapacityMin} min (${technicians} tech × ${windowMinutes} min). Split into smaller waves.`);
    } else if (!pilotPassed) {
      decision = 'GO_FOR_PILOT';
      reasons.push('All mandatory gates passed; run single-site pilot wave before broad rollout.');
    } else {
      reasons.push('All mandatory gates passed, pilot succeeded, and maintenance window fits capacity.');
    }

    return {
      valid: true,
      decision,
      mandatoryPassed,
      mandatoryTotal: mandatory.length,
      requiredWorkMin,
      parallelCapacityMin,
      windowExceeded,
      reasons,
      gates: evaluated
    };
  }

  // =========================================================================
  // 10. 4-MODE / 7-CATEGORY SENIOR INCIDENT CHALLENGE SCORER
  // =========================================================================
  const SDWAN_CHALLENGES = [
    {
      id: 'ctrl-dtls-blocked',
      title: 'Branch DTLS Control Stuck in Connect',
      symptom: 'New C8300 at EU-PLANT-12 shows control connections stuck in `connect` over public ISP.',
      validProbes: ['show sdwan control connections', 'show sdwan control local-properties', 'show ip route vrf global'],
      altProbes: ['show sdwan certificate installed'],
      invalidProbes: ['request platform software sdwan control-reset'],
      rootCause: 'ISP/firewall blocks outbound UDP 12346–12426 DTLS port hopping.',
      safeFix: 'Open UDP 12346–12426 (or switch explicitly to TCP 23456 TLS if policy mandates).',
      disruptiveActions: ['erase startup-config', 'reload']
    },
    {
      id: 'omp-bgp-loop',
      title: 'Dual-Edge DC Mutual Redistribution Loop',
      symptom: 'After adding DC-EDGE-02, ERP routes flap rapidly between BGP and OMP.',
      validProbes: ['show sdwan omp routes', 'show bgp vpnv4 unicast all', 'show sdwan policy from-vsmart'],
      altProbes: ['show ip route vrf 10'],
      invalidProbes: ['clear ip bgp *'],
      rootCause: 'Missing OMP tag / SOO loop guard during mutual BGP↔OMP redistribution on dual DC edges.',
      safeFix: 'Apply consistent `omp-tag` / `site-of-origin` route-map filtering on both DC edges.',
      disruptiveActions: ['shutdown all wan interfaces']
    },
    {
      id: 'aar-brownout-flap',
      title: 'Voice Calls Dropping During ISP Brownout',
      symptom: 'MPLS stays UP (BFD UP) yet jitter spikes to 80 ms and calls drop repeatedly.',
      validProbes: ['show sdwan app-route stats', 'show sdwan bfd sessions', 'show sdwan policy from-vsmart'],
      altProbes: ['show sdwan bfd history'],
      invalidProbes: ['clear sdwan bfd sessions'],
      rootCause: 'AAR `poll-interval` / `multiplier` window too long to switch voice off degraded MPLS before drops.',
      safeFix: 'Tune SLA class thresholds and `app-route-multiplier` with backup preferred color.',
      disruptiveActions: ['disable bfd']
    }
  ];

  function scoreSdwanChallenge(opts = {}) {
    const ch = SDWAN_CHALLENGES.find((c) => c.id === opts.challengeId) || SDWAN_CHALLENGES[0];
    const rawProbes = Array.isArray(opts.selectedProbes) ? opts.selectedProbes : [];
    const uniqueProbes = [...new Set(rawProbes.map((p) => String(p).trim().toLowerCase()).filter(Boolean))];
    const rootCauseCorrect = Boolean(opts.rootCauseCorrect);
    const fixSafe = Boolean(opts.fixSafe);
    const disruptiveSelected = Boolean(opts.disruptiveActionSelected);
    const rollbackStated = Boolean(opts.rollbackStated);

    const validSet = new Set(ch.validProbes.map((p) => p.toLowerCase()));
    const altSet = new Set(ch.altProbes.map((p) => p.toLowerCase()));
    const invalidSet = new Set(ch.invalidProbes.map((p) => p.toLowerCase()));

    const hitValid = uniqueProbes.filter((p) => validSet.has(p)).length;
    const hitAlt = uniqueProbes.filter((p) => altSet.has(p)).length;
    const hitInvalid = uniqueProbes.filter((p) => invalidSet.has(p)).length;

    let probeScore = Math.min(35, (hitValid * 15) + (hitAlt * 8));
    if (hitInvalid > 0) probeScore = Math.max(0, probeScore - (hitInvalid * 10));
    const rootScore = rootCauseCorrect ? 30 : 0;
    const fixScore = fixSafe ? 20 : 0;
    const rollbackScore = rollbackStated ? 15 : 0;
    let total = probeScore + rootScore + fixScore + rollbackScore;
    if (disruptiveSelected) total = Math.max(0, total - 35);

    const zeroProbeGuess = uniqueProbes.length === 0;
    if (zeroProbeGuess) total = Math.min(total, 35);

    return {
      valid: true,
      challengeId: ch.id,
      totalScore: Math.max(0, Math.min(100, total)),
      grade: total >= 85 ? 'PRINCIPAL_READY' : total >= 65 ? 'SENIOR_SOLID' : 'NEEDS_EVIDENCE',
      zeroProbeGuess,
      deduplicatedProbeCount: uniqueProbes.length,
      breakdown: {
        probes: probeScore,
        rootCause: rootScore,
        safeFix: fixScore,
        rollback: rollbackScore,
        disruptivePenalty: disruptiveSelected ? -35 : 0,
        invalidProbePenalty: hitInvalid * -10
      }
    };
  }

  // =========================================================================
  // BROWSER UI RENDERER (#/academy/sdwan)
  // =========================================================================
  function renderSdwanTools(work, state, esc) {
    const safeEsc = typeof esc === 'function' ? esc : DEFAULT_ESC;
    const lang = ['en', 'uk', 'pl'].includes(state?.lang) ? state.lang : 'en';
    const note = EDUCATIONAL_NOTE[lang] || EDUCATIONAL_NOTE.en;

    const L = {
      en: { h: 'Cisco Catalyst SD-WAN Engineering Workbench (10 Tools)', run: 'Run Simulation', tab1: '1. WAN Designer', tab2: '2. Control Plane', tab3: '3. OMP Best-Path', tab4: '4. TLOC & BFD', tab5: '5. AAR Time-Series', tab6: '6. Policy Sim', tab7: '7. QoS & MTU', tab8: '8. Packet Walk', tab9: '9. Migration Planner', tab10: '10. Incident Challenge' },
      uk: { h: 'Інженерний стенд Cisco Catalyst SD-WAN (10 інструментів)', run: 'Запустити модель', tab1: '1. Дизайн WAN', tab2: '2. Control Plane', tab3: '3. OMP Best-Path', tab4: '4. TLOC та BFD', tab5: '5. AAR Time-Series', tab6: '6. Політики', tab7: '7. QoS і MTU', tab8: '8. Шлях пакета', tab9: '9. План міграції', tab10: '10. Інцидент-челендж' },
      pl: { h: 'Stanowisko inżynierskie Cisco Catalyst SD-WAN (10 narzędzi)', run: 'Uruchom symulację', tab1: '1. Projekt WAN', tab2: '2. Control Plane', tab3: '3. OMP Best-Path', tab4: '4. TLOC i BFD', tab5: '5. AAR Time-Series', tab6: '6. Polityki', tab7: '7. QoS i MTU', tab8: '8. Ścieżka pakietu', tab9: '9. Plan migracji', tab10: '10. Incydent' }
    }[lang];

    work.innerHTML = `<div id="sdwan-tools-root" style="display:grid;gap:12px">
      <article>
        <h2>${safeEsc(L.h)}</h2>
        <p><small>${safeEsc(note)}</small></p>
        <div id="sdwan-tabs" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<button type="button" class="sdwan-tab" data-tab="${n}">${safeEsc(L['tab' + n])}</button>`).join('')}
        </div>
      </article>
      <article id="sdwan-panel"></article>
    </div>`;

    const panel = work.querySelector('#sdwan-panel');
    const outBox = (obj) => `<pre style="white-space:pre-wrap;overflow:auto;max-height:340px;padding:10px;border-radius:8px;background:rgba(0,0,0,.22)">${safeEsc(JSON.stringify(obj, null, 2))}</pre>`;

    const drawTab = (tab) => {
      work.querySelectorAll('.sdwan-tab').forEach((b) => b.classList.toggle('active', Number(b.dataset.tab) === tab));
      if (tab === 1) {
        panel.innerHTML = `<h3>${safeEsc(L.tab1)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Sites <input id="sdw-sites" type="number" value="50" min="1" max="10000" style="width:90px"></label>
            <label>Regions <input id="sdw-reg" type="number" value="3" min="1" max="20" style="width:70px"></label>
            <label>Branch Mbps <input id="sdw-bw" type="number" value="200" min="5" max="40000" style="width:90px"></label>
            <label><input id="sdw-ot" type="checkbox" checked> Manufacturing OT</label>
            <button type="button" id="sdw-go">${safeEsc(L.run)}</button>
          </div><div id="sdw-out"></div>`;
        const run = () => {
          panel.querySelector('#sdw-out').innerHTML = outBox(designWanArchitecture({
            sites: Number(panel.querySelector('#sdw-sites').value),
            regions: Number(panel.querySelector('#sdw-reg').value),
            branchBandwidthMbps: Number(panel.querySelector('#sdw-bw').value),
            hasManufacturingOt: panel.querySelector('#sdw-ot').checked,
            otVrfIsolation: true
          }));
        };
        panel.querySelector('#sdw-go').onclick = run; run();
      } else if (tab === 2) {
        panel.innerHTML = `<h3>${safeEsc(L.tab2)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Protocol <select id="sdw-proto"><option value="DTLS">DTLS (UDP 12346)</option><option value="TLS">TLS (TCP 23456)</option></select></label>
            <label>NAT <select id="sdw-nat"><option>PORT_RESTRICTED</option><option>FULL_CONE</option><option>SYMMETRIC</option></select></label>
            <label><input id="sdw-fw" type="checkbox" checked> FW Permits</label>
            <label><input id="sdw-org" type="checkbox" checked> Org Match</label>
            <label><input id="sdw-cert" type="checkbox" checked> Cert Valid</label>
            <label><input id="sdw-ser" type="checkbox" checked> Serial Synced</label>
            <button type="button" id="sdw-go">${safeEsc(L.run)}</button>
          </div><div id="sdw-out"></div>`;
        const run = () => {
          panel.querySelector('#sdw-out').innerHTML = outBox(simulateControlConnections({
            protocol: panel.querySelector('#sdw-proto').value,
            natType: panel.querySelector('#sdw-nat').value,
            firewallPermitsControl: panel.querySelector('#sdw-fw').checked,
            orgMatch: panel.querySelector('#sdw-org').checked,
            certValid: panel.querySelector('#sdw-cert').checked,
            serialAuthorized: panel.querySelector('#sdw-ser').checked
          }));
        };
        panel.querySelector('#sdw-go').onclick = run; run();
      } else if (tab === 3) {
        panel.innerHTML = `<h3>${safeEsc(L.tab3)}</h3><div id="sdw-out"></div>`;
        panel.querySelector('#sdw-out').innerHTML = outBox(selectOmpBestPath([
          { id: 'hub1-mpls', siteId: 100, originType: 'ospf_intra', preference: 100, tlocPreference: 200, systemIp: '10.10.0.1', color: 'mpls' },
          { id: 'hub2-inet', siteId: 200, originType: 'bgp_external', preference: 100, tlocPreference: 100, systemIp: '10.10.0.2', color: 'biz-internet' },
          { id: 'hub1-down', siteId: 100, originType: 'connected', preference: 200, tlocResolved: false, systemIp: '10.10.0.3', color: 'lte' }
        ]));
      } else if (tab === 4) {
        panel.innerHTML = `<h3>${safeEsc(L.tab4)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Local <select id="sdw-lc"><option>mpls</option><option>biz-internet</option><option>public-internet</option><option>lte</option></select></label>
            <label>Remote <select id="sdw-rc"><option>mpls</option><option>biz-internet</option><option>public-internet</option><option>lte</option></select></label>
            <label><input id="sdw-res" type="checkbox"> Restrict</label>
            <label>Hello ms <input id="sdw-h" type="number" value="1000" style="width:80px"></label>
            <label>Mult <input id="sdw-m" type="number" value="7" style="width:60px"></label>
            <button type="button" id="sdw-go">${safeEsc(L.run)}</button>
          </div><div id="sdw-out"></div>`;
        const run = () => {
          panel.querySelector('#sdw-out').innerHTML = outBox(simulateTlocBfd({
            localColor: panel.querySelector('#sdw-lc').value,
            remoteColor: panel.querySelector('#sdw-rc').value,
            localRestrict: panel.querySelector('#sdw-res').checked,
            helloIntervalMs: Number(panel.querySelector('#sdw-h').value),
            multiplier: Number(panel.querySelector('#sdw-m').value)
          }));
        };
        panel.querySelector('#sdw-go').onclick = run; run();
      } else if (tab === 5) {
        panel.innerHTML = `<h3>${safeEsc(L.tab5)}</h3><div id="sdw-out"></div>`;
        panel.querySelector('#sdw-out').innerHTML = outBox(evaluateAarTimeSeries({
          preferredColor: 'mpls',
          backupPreferredColor: 'biz-internet',
          sla: { latencyMs: 80, lossPct: 1, jitterMs: 25 },
          samples: [
            { interval: 1, tunnels: { mpls: { latencyMs: 30, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 45, lossPct: 0, jitterMs: 10 } } },
            { interval: 2, tunnels: { mpls: { latencyMs: 140, lossPct: 2.5, jitterMs: 40 }, 'biz-internet': { latencyMs: 48, lossPct: 0.2, jitterMs: 12 } } },
            { interval: 3, tunnels: { mpls: { latencyMs: 35, lossPct: 0, jitterMs: 6 }, 'biz-internet': { latencyMs: 50, lossPct: 0.1, jitterMs: 11 } } }
          ]
        }));
      } else if (tab === 6) {
        panel.innerHTML = `<h3>${safeEsc(L.tab6)}</h3><div id="sdw-out"></div>`;
        panel.querySelector('#sdw-out').innerHTML = outBox(simulateCentralPolicy([
          { seq: 10, name: 'Voice-Pin-MPLS', vpn: 20, app: 'voice', action: 'accept', set: { preferredColor: 'mpls', dscp: 46 } },
          { seq: 20, name: 'Corp-DIA-SaaS', vpn: 10, app: 'm365', action: 'accept', set: { natVpn0: true } },
          { seq: 30, name: 'Catch-All-VPN10', vpn: 10, app: 'any', action: 'accept' }
        ], { vpn: 10, app: 'm365', direction: 'from-service' }));
      } else if (tab === 7) {
        panel.innerHTML = `<h3>${safeEsc(L.tab7)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>BW Mbps <input id="sdw-qbw" type="number" value="100" style="width:80px"></label>
            <label>Outer MTU <input id="sdw-qmtu" type="number" value="1500" style="width:80px"></label>
            <label>Voice % <input id="sdw-qv" type="number" value="20" style="width:60px"></label>
            <button type="button" id="sdw-go">${safeEsc(L.run)}</button>
          </div><div id="sdw-out"></div>`;
        const run = () => {
          panel.querySelector('#sdw-out').innerHTML = outBox(calculateWanQos({
            linkBandwidthMbps: Number(panel.querySelector('#sdw-qbw').value),
            outerMtu: Number(panel.querySelector('#sdw-qmtu').value),
            voicePct: Number(panel.querySelector('#sdw-qv').value)
          }));
        };
        panel.querySelector('#sdw-go').onclick = run; run();
      } else if (tab === 8) {
        panel.innerHTML = `<h3>${safeEsc(L.tab8)}</h3>
          <select id="sdw-flow">${Object.keys(PACKET_FLOWS).map((k) => `<option value="${k}">${k}</option>`).join('')}</select>
          <div id="sdw-out" style="margin-top:8px"></div>`;
        const run = () => { panel.querySelector('#sdw-out').innerHTML = outBox(walkSdwanPacket(panel.querySelector('#sdw-flow').value)); };
        panel.querySelector('#sdw-flow').onchange = run; run();
      } else if (tab === 9) {
        panel.innerHTML = `<h3>${safeEsc(L.tab9)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Sites <input id="sdw-ms" type="number" value="4" min="1" max="500" style="width:70px"></label>
            <label>Window (m) <input id="sdw-mw" type="number" value="240" min="30" max="1440" style="width:80px"></label>
            <label>All Mandatory <select id="sdw-mg"><option value="NOT_CHECKED">NOT_CHECKED (Fail-Safe)</option><option value="PASS">PASS (Evidence Verified)</option><option value="NOT_APPLICABLE">NOT_APPLICABLE (Invalid)</option></select></label>
            <button type="button" id="sdw-go">${safeEsc(L.run)}</button>
          </div><div id="sdw-out"></div>`;
        const run = () => {
          const val = panel.querySelector('#sdw-mg').value;
          const gates = {};
          SDWAN_GATES.forEach((g) => { gates[g.id] = g.kind === 'MANDATORY' ? val : 'NOT_CHECKED'; });
          panel.querySelector('#sdw-out').innerHTML = outBox(planSdwanMigration({
            sitesCount: Number(panel.querySelector('#sdw-ms').value),
            windowMinutes: Number(panel.querySelector('#sdw-mw').value),
            pilotPassed: true,
            gates
          }));
        };
        panel.querySelector('#sdw-go').onclick = run; run();
      } else {
        panel.innerHTML = `<h3>${safeEsc(L.tab10)}</h3><div id="sdw-out"></div>`;
        panel.querySelector('#sdw-out').innerHTML = outBox(scoreSdwanChallenge({
          challengeId: 'ctrl-dtls-blocked',
          selectedProbes: ['show sdwan control connections', 'show sdwan control local-properties'],
          rootCauseCorrect: true,
          fixSafe: true,
          rollbackStated: true
        }));
      }
    };

    work.querySelectorAll('.sdwan-tab').forEach((b) => { b.onclick = () => drawTab(Number(b.dataset.tab)); });
    drawTab(1);
  }

  const api = {
    SDWAN_GATES,
    SDWAN_CHALLENGES,
    PACKET_FLOWS,
    OMP_ORIGIN_RANK,
    designWanArchitecture,
    simulateControlConnections,
    selectOmpBestPath,
    simulateTlocBfd,
    evaluateAarTimeSeries,
    simulateCentralPolicy,
    calculateWanQos,
    walkSdwanPacket,
    planSdwanMigration,
    scoreSdwanChallenge,
    renderSdwanTools
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root && typeof root === 'object') root.SDWAN_TOOLS = api;
})(typeof window !== 'undefined' ? window : globalThis);
